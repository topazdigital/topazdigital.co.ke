import { applicationsApi, ordersApi } from "./api";
import { readLocalOrders } from "./cart";

export type LocalApplication = {
  ref: string;
  serviceSlug: string;
  serviceTitle: string;
  name: string;
  phone: string;
  status: string;
  createdAt: string;
  local?: boolean;
};

export type TrackResult = {
  kind: "application" | "order";
  ref: string;
  title: string;
  name?: string;
  status: string;
  note?: string;
  total?: number;
  items?: { title: string; qty: number; price: number }[];
  createdAt: string;
  local?: boolean;
  currency?: "KES" | "USD";
  service?: "domain" | "hosting";
};

const KEY = "topaz_applications";

export const APP_STATUSES = ["received", "in_progress", "ready", "collected"];
export const ORDER_STATUSES = ["pending", "paid", "processing", "delivered"];

export const statusLabels: Record<string, string> = {
  received: "Received",
  in_progress: "In progress",
  ready: "Ready for collection",
  collected: "Collected",
  pending: "Pending payment",
  paid: "Paid",
  processing: "Processing",
  delivered: "Delivered",
  provisioning: "Setting up",
  active: "Active",
  provisioning_failed: "Paid — setup in progress",
  cancelled: "Cancelled",
  payment_failed: "Payment failed",
};

export const statusLabel = (status: string) => statusLabels[status] || status.replace(/_/g, " ");

export function readApplications(): LocalApplication[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveApplication(app: LocalApplication) {
  const saved = readApplications().filter((a) => a.ref !== app.ref);
  saved.unshift(app);
  try {
    localStorage.setItem(KEY, JSON.stringify(saved.slice(0, 30)));
  } catch {
    // ignore storage errors
  }
}

export async function createApplication(input: {
  service_slug: string;
  service_title: string;
  customer_name: string;
  customer_phone: string;
}): Promise<LocalApplication> {
  try {
    const d: any = await applicationsApi.create(input);
    const app: LocalApplication = {
      ref: d.ref,
      serviceSlug: input.service_slug,
      serviceTitle: input.service_title,
      name: input.customer_name,
      phone: input.customer_phone,
      status: d.status || "received",
      createdAt: new Date().toISOString(),
    };
    saveApplication(app);
    return app;
  } catch {
    const ref = "TZA-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const app: LocalApplication = {
      ref,
      serviceSlug: input.service_slug,
      serviceTitle: input.service_title,
      name: input.customer_name,
      phone: input.customer_phone,
      status: "received",
      createdAt: new Date().toISOString(),
      local: true,
    };
    saveApplication(app);
    return app;
  }
}

export async function trackReference(raw: string): Promise<TrackResult | null> {
  const ref = raw.trim().toUpperCase();
  if (!ref) return null;

  // Check locally saved items first so tracking also works offline.
  const localApp = readApplications().find((a) => a.ref === ref);
  if (localApp) {
    return {
      kind: "application",
      ref: localApp.ref,
      title: localApp.serviceTitle,
      name: localApp.name,
      status: localApp.status,
      createdAt: localApp.createdAt,
      local: true,
    };
  }
  const localOrder = readLocalOrders().find((o) => o.ref === ref);
  if (localOrder) {
    return {
      kind: "order",
      ref: localOrder.ref,
      title: `${localOrder.items.length} product${localOrder.items.length === 1 ? "" : "s"}`,
      name: localOrder.name,
      status: localOrder.status,
      total: localOrder.total,
      items: localOrder.items,
      createdAt: localOrder.createdAt,
      local: true,
    };
  }

  // Then ask the server.
  try {
    const a: any = await applicationsApi.track(ref);
    return {
      kind: "application",
      ref: a.ref,
      title: a.service,
      name: a.name,
      status: a.status,
      note: a.note || "",
      createdAt: a.created_at,
    };
  } catch (e: any) {
    if (e?.response?.status !== 404) {
      // Try orders anyway (for example when applications endpoint is unreachable).
    }
  }
  try {
    const o: any = await ordersApi.track(ref);
    const isService = o.kind === "domain" || o.kind === "hosting";
    return {
      kind: "order",
      ref: o.ref,
      title: isService
        ? o.items?.[0]?.title || (o.kind === "domain" ? "Domain order" : "Hosting order")
        : `${(o.items || []).length} product${(o.items || []).length === 1 ? "" : "s"}`,
      name: o.customer_name,
      status: o.status,
      total: o.total,
      items: o.items,
      currency: o.currency || "USD",
      service: isService ? o.kind : undefined,
      createdAt: o.created_at,
    };
  } catch {
    return null;
  }
}
