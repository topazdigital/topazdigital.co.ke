import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";
import { getFallbackService, getFallbackCyberService, getFallbackProduct } from "@/lib/fallback";
import { getBlogPost } from "@/lib/content";

/** Floating WhatsApp chat button with a page-aware pre-filled message. */
export default function WhatsAppFloat() {
  const { pathname } = useLocation();

  const message = useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts[0] === "services" && parts[1]) {
      const s = getFallbackService(parts[1]);
      return `Hi Topaz Digital! I'd like a quote for ${s?.title || "a service"}.`;
    }
    if (parts[0] === "cyber" && parts[1]) {
      const c = getFallbackCyberService(parts[1]);
      return `Hi Topaz Digital! I need help with ${c?.title || "a cyber service"}.`;
    }
    if (parts[0] === "shop" && parts[1]) {
      const p = getFallbackProduct(parts[1]);
      const title = p?.title ? String(p.title).slice(0, 80) : "a product";
      return `Hi Topaz Digital! I have a question about ${title} in your shop.`;
    }
    if (parts[0] === "cyber") return "Hi Topaz Digital! I need help with a cyber service.";
    if (parts[0] === "hosting") return "Hi Topaz Digital! I need help choosing a hosting plan.";
    if (parts[0] === "domains") return "Hi Topaz Digital! I want to register a domain name.";
    if (parts[0] === "services") return "Hi Topaz Digital! I'd like a quote for a digital service.";
    if (parts[0] === "shop") return "Hi Topaz Digital! I'm browsing your shop and need some help.";
    if (parts[0] === "blog" && parts[1]) {
      const post = getBlogPost(parts[1]);
      return `Hi Topaz Digital! I read your guide "${post?.title || "on your website"}" and I have a question.`;
    }
    if (parts[0] === "track") return "Hi Topaz Digital! I need help with my application or order status.";
    if (parts[0] === "reviews") return "Hi Topaz Digital! I'd like to share feedback about your service.";
    return "Hi Topaz Digital! I'm on your website and I'd like some help.";
  }, [pathname]);

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Topaz Digital on WhatsApp"
      className="group fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fb958] sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" aria-hidden="true" />
      <MessageCircle size={24} />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-extrabold transition-all duration-300 group-hover:max-w-[9rem] group-hover:pr-2 sm:inline-block">
        Chat with us
      </span>
    </a>
  );
}
