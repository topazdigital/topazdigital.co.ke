type Rule = { phrase: string; url: string };

const rules: Rule[] = [
  { phrase: "KRA PIN certificate", url: "/blog/how-to-reprint-kra-pin-certificate" },
  { phrase: "M-Pesa statement", url: "/blog/how-to-request-mpesa-statement" },
  { phrase: "Tax Compliance Certificate", url: "/blog/how-to-apply-kra-tax-compliance-certificate" },
  { phrase: "WhatsApp Business", url: "/blog/how-to-set-up-whatsapp-business" },
  { phrase: "Google Business Profile", url: "/blog/how-to-set-up-google-business-profile" },
  { phrase: "county business permit", url: "/blog/how-to-apply-county-business-permit" },
  { phrase: "M-Pesa PIN", url: "/blog/how-to-change-mpesa-pin" },
  { phrase: "M-Pesa app", url: "/blog/how-to-use-mpesa-app" },
  { phrase: "Buy Goods", url: "/blog/how-to-use-mpesa-buy-goods" },
  { phrase: "annual returns", url: "/blog/how-to-file-company-annual-returns-kenya" },
  { phrase: "business permit", url: "/blog/how-to-apply-county-business-permit" },
  { phrase: "business name", url: "/blog/how-to-register-business-name-kenya" },
  { phrase: "police abstract", url: "/blog/how-to-get-police-abstract" },
  { phrase: "birth certificate", url: "/blog/how-to-get-birth-certificate-kenya" },
  { phrase: "burial permit", url: "/blog/how-to-get-burial-permit-kenya" },
  { phrase: "good conduct", url: "/blog/how-to-apply-certificate-of-good-conduct" },
  { phrase: "driving licence", url: "/blog/how-to-renew-driving-licence-kenya" },
  { phrase: "driving test", url: "/blog/how-to-book-driving-test-ntsa" },
  { phrase: "vehicle inspection", url: "/blog/how-to-book-ntsa-vehicle-inspection" },
  { phrase: "Huduma Centre", url: "/blog/how-to-book-huduma-appointment" },
  { phrase: "SSL certificate", url: "/blog/how-to-check-website-ssl-security" },
  { phrase: "web hosting", url: "/blog/how-to-choose-web-hosting-kenya" },
  { phrase: "tax refund", url: "/blog/how-to-claim-kra-tax-refund" },
  { phrase: "nil return", url: "/blog/how-to-file-kra-nil-return" },
  { phrase: "P3 form", url: "/blog/how-to-fill-p3-form" },
  { phrase: "eCitizen", url: "/blog/how-to-register-ecitizen-account" },
  { phrase: "Ardhisasa", url: "/blog/how-to-do-land-search-ardhisasa" },
  { phrase: "Paybill", url: "/blog/how-to-pay-paybill-mpesa" },
  { phrase: "logbook", url: "/blog/how-to-transfer-motor-vehicle-ownership" },
  { phrase: "KRA PIN", url: "/blog/how-to-get-kra-pin" },
  { phrase: "affidavit", url: "/blog/how-to-make-affidavit-kenya" },
  { phrase: "trademark", url: "/blog/how-to-register-trademark-kenya" },
  { phrase: "WordPress", url: "/blog/how-to-secure-wordpress-website" },
  { phrase: "KCSE", url: "/blog/how-to-check-kcse-results-online" },
  { phrase: "iTax", url: "/blog/how-to-update-kra-itax-details" },
  { phrase: "eTIMS", url: "/blog/how-to-register-etims-small-business" },
  { phrase: "NSSF", url: "/blog/how-to-check-nssf-balance" },
  { phrase: "HELB", url: "/blog/how-to-apply-helb-loan" },
  { phrase: "KUCCPS", url: "/blog/how-to-apply-kuccps" },
  { phrase: "TVET", url: "/blog/how-to-apply-for-tvet-course" },
  { phrase: "CR12", url: "/blog/how-to-get-cr12-company" },
  { phrase: "VAT", url: "/blog/how-to-file-vat-return-itax" },
  { phrase: "PAYE", url: "/blog/how-to-file-paye-return-itax" },
  { phrase: "CRB", url: "/blog/how-to-check-crb-status-kenya" },
  { phrase: "NCA", url: "/blog/how-to-register-contractor-nca" },
  { phrase: "SHA", url: "/blog/how-to-check-sha-status" },
];

const markdownLinkRe = /^\[[^\]]+\]\([^)\s]+\)$/;
const splitRe = /(\[[^\]]+\]\([^)\s]+\))/g;

const escapeRe = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function linkPlain(text: string, used: Set<string>, budget: { n: number }): string {
  let out = text;
  for (const rule of rules) {
    if (budget.n <= 0) break;
    if (used.has(rule.url)) continue;
    const re = new RegExp(`(^|[^A-Za-z0-9])(${escapeRe(rule.phrase)})(?![A-Za-z0-9])`, "i");
    const match = out.match(re);
    if (!match || match.index === undefined) continue;
    const phrase = match[2];
    const start = match.index + match[1].length;
    out = out.slice(0, start) + `[${phrase}](${rule.url})` + out.slice(start + phrase.length);
    used.add(rule.url);
    budget.n -= 1;
  }
  return out;
}

/**
 * Adds a few contextual internal links to plain text.
 * Existing markdown links are left unchanged. Each URL is used once per article.
 */
export function autoLink(text: string, used: Set<string>, budget: { n: number }): string {
  return text
    .split(splitRe)
    .map((part) => {
      if (!part) return part;
      if (markdownLinkRe.test(part)) return part;
      return linkPlain(part, used, budget);
    })
    .join("");
}
