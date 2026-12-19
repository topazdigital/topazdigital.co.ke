import { AlertTriangle, Download, ExternalLink, FileText, MessageCircle, Printer } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { waLink } from "@/lib/site";
import downloads from "@/data/downloads.json";

type DownloadItem = {
  name: string;
  agency: string;
  what: string;
  url: string;
  tag?: string;
  note?: string;
};

type Section = {
  slug: string;
  title: string;
  intro: string;
  warning?: string;
  items: DownloadItem[];
};

const sections = downloads as Section[];

function SectionIcon({ slug }: { slug: string }) {
  if (slug === "printer-reset-tools") return <Printer size={20} />;
  return <FileText size={20} />;
}

export default function Downloads() {
  return (
    <>
      <SEO
        title="Free Downloads — Government Forms, Printer Reset Tools & Agreements | Topaz Digital"
        description="Download the P3 form, police abstract, NTSA transfer links, KRA forms, land forms, court forms, WicReset and printer adjustment tools. Official links in one place."
        keywords="P3 form download, police abstract, NTSA transfer, motor vehicle sale agreement, WicReset, Epson adjustment program, KRA forms, Kenya government forms"
      />

      <PageHero
        eyebrow="Free Downloads"
        crumbs={[{ label: "Downloads" }]}
        title="Forms, tools and links you need."
        description="Official Kenyan government forms, printer reset tools and useful agreements. All links open the official or original source in a new tab."
      />

      <section className="section bg-white">
        <div className="container-x space-y-14">
          {sections.map((s) => (
            <div key={s.slug} id={s.slug} className="scroll-mt-28">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <SectionIcon slug={s.slug} />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">{s.title}</h2>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-navy-600">{s.intro}</p>
                </div>
              </div>

              {s.warning && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-xs leading-relaxed text-navy-800">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0 text-topaz-600" />
                  <span>{s.warning}</span>
                </div>
              )}

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {s.items.map((it) => (
                  <a
                    key={it.name}
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card card-hover group flex flex-col p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-extrabold leading-snug text-navy-950 group-hover:text-brand-700">{it.name}</h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white">
                        <ExternalLink size={15} />
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-topaz-600">{it.agency}</p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-navy-600">{it.what}</p>
                    {it.note && (
                      <p className="mt-3 rounded-xl bg-[#f8faff] px-3 py-2 text-[11px] leading-relaxed text-navy-700">{it.note}</p>
                    )}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-extrabold text-navy-700">
                        <Download size={11} /> {it.tag || "Open link"}
                      </span>
                      <span className="text-[11px] font-extrabold text-brand-700 group-hover:text-topaz-600">Open</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-[2rem] border border-navy-100 bg-[#f8faff] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">Need help with a form?</h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-navy-600">
                  We can fill forms for you, type a sale agreement, print and scan documents, and help you apply on eCitizen, NTSA, KRA, BRS or Ardhisasa.
                </p>
              </div>
              <a href={waLink("Hi Topaz Digital! I need help with a form from your downloads page.")} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
                <MessageCircle size={16} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want Us to Handle the Whole Application?"
        text="From NTSA transfer to KRA returns and business registration, our cyber team handles it for you."
        primaryLabel="Get Help"
      />
    </>
  );
}
