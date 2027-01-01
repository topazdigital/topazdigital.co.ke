export type Faq = { q: string; a: string };

export const servicesFaqs: Faq[] = [
  {
    q: "How much does a website cost in Kenya?",
    a: "It depends on what you need. A simple landing page starts from around KES 25,000, a business website from KES 60,000 and an online store from KES 120,000. Use our instant estimate page for a guide, then we confirm the exact price after a short chat.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page takes about 3 to 5 days. A full business website takes 1 to 2 weeks. Online stores and custom systems take 2 to 8 weeks. We agree the timeline before we start and keep you updated.",
  },
  {
    q: "Do I pay the full amount upfront?",
    a: "No. Most projects start with a deposit of 50%. You pay the balance when you are happy with the work, before we launch. For monthly services like SEO and hosting, you pay each month.",
  },
  {
    q: "Will I own my website and my domain?",
    a: "Yes. The domain is registered in your name, and you own your website files, content and accounts. If you ever want to move, we help you transfer everything.",
  },
  {
    q: "Can you host my website and manage it?",
    a: "Yes. Our hosting plans include SSL security, daily backups and local support. We also offer care plans for updates, small changes and monitoring.",
  },
  {
    q: "Do you work with businesses outside Nairobi?",
    a: "Yes. We work with clients across Kenya and beyond. Most of our work happens over phone, WhatsApp, email and video calls, so location is not a problem.",
  },
];

export const cyberFaqs: Faq[] = [
  {
    q: "How do I request a cyber service?",
    a: "Pick the service you need, then click Request This Service or start an application on our Track page. We confirm the requirements, quote and timeline on WhatsApp or phone before we begin.",
  },
  {
    q: "Are government fees included in your price?",
    a: "No. Our price covers our service fee. Government portal fees (for example passport, NTSA or KRA fees) are paid separately. We always tell you the full amount before you commit.",
  },
  {
    q: "How fast are cyber services completed?",
    a: "Many services are done the same day, including KRA returns, eCitizen applications and TSC services. Some services depend on government processing times. Each service page shows the expected turnaround.",
  },
  {
    q: "What documents do I need to send?",
    a: "Each service page lists what is needed. In most cases it is your ID or passport, KRA PIN and a phone number. Send clear photos or PDFs on WhatsApp and we will check them before submitting.",
  },
  {
    q: "Is my personal information safe?",
    a: "Yes. We only ask for what is needed for the service. Your documents are used only for your application, and we never share them with anyone else.",
  },
  {
    q: "Can I check the status of my application?",
    a: "Yes. When you start an application with us, you get a tracking reference like TZA-XXXXXX. Use it on our Track page to see the latest status, or ask us on WhatsApp.",
  },
];

export const hostingFaqs: Faq[] = [
  {
    q: "Can you move my existing website to Topaz hosting?",
    a: "Yes. Free migration is included with the web hosting plans. We move your files, database and email, then check everything works before switching.",
  },
  {
    q: "Do I need a domain name as well?",
    a: "Yes. If you do not have one, we can register it for you from KES 1,000 a year. If you already own a domain, we will help you connect it.",
  },
  {
    q: "What is the difference between shared hosting and VPS?",
    a: "Shared hosting is perfect for most websites and small online stores. VPS gives you more power, memory and root access for busy sites or custom applications.",
  },
  {
    q: "How do I pay?",
    a: "Pay by M-Pesa at checkout. You can pay for 1 month or 12 months. The 12-month price is lower than paying monthly for a full year.",
  },
  {
    q: "Do you help set up my website?",
    a: "Yes. We can install WordPress, set up your email and build your site for you. Ask for a quote.",
  },
];

export type BlogSection = { heading?: string; paragraphs?: string[]; list?: string[] };
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image?: string;
  accent: string;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-renew-kra-pin-kenya",
    title: "How to Renew Your KRA PIN in Kenya (Step by Step)",
    excerpt: "Your KRA PIN does not expire, but many services need an updated iTax profile. Here is how renewal works and what can go wrong.",
    category: "KRA & Tax",
    date: "2026-11-18",
    readTime: "5 min read",
    image: "/images/hero-woman.webp",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Does a KRA PIN expire?",
        paragraphs: [
          "Strictly speaking, your KRA PIN does not expire. What many people call “renewing” a PIN is actually updating your iTax details so they match your current ID, phone number and email address.",
          "Banks, employers and county offices often ask for a recent KRA PIN certificate or a valid tax compliance certificate. If your details are outdated, those requests can fail.",
        ],
      },
      {
        heading: "What you need before you start",
        list: [
          "Your KRA PIN and iTax password",
          "A valid national ID or passport",
          "A phone number and email you can access",
          "Your latest payslips or business records if you are filing a return",
        ],
      },
      {
        heading: "Simple steps to update your PIN",
        list: [
          "Log in to the iTax portal with your PIN and password.",
          "Open Registration and choose the update option for your details.",
          "Correct your email, phone number or address and submit the changes.",
          "Download a fresh PIN certificate and keep a PDF copy.",
          "If you are filing a return, complete the return and pay any tax due.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "The most common problem is a wrong or inactive email address. If you cannot receive the iTax verification code, resetting your password becomes harder.",
          "Another common issue is missing a nil return. Even when you earned nothing, you may still need to file. Late filing can attract penalties.",
          "If you get stuck, do not share your iTax password with strangers online. Bring your details to a trusted cyber service or contact us on WhatsApp and we will help you sort it out.",
        ],
      },
    ],
  },
  {
    slug: "ecitizen-passport-application-guide",
    title: "eCitizen Passport Application: What You Need to Know",
    excerpt: "Applying for a Kenyan passport starts on eCitizen. Here is a simple guide to the steps, documents and common delays.",
    category: "eCitizen",
    date: "2026-11-04",
    readTime: "6 min read",
    image: "/images/skyline.webp",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "Create or open your eCitizen account",
        paragraphs: [
          "Every government application in Kenya now starts on eCitizen. Make sure your account uses a phone number and email you can access. If you forgot your password, reset it before you start.",
        ],
      },
      {
        heading: "Documents you normally need",
        list: [
          "Original national ID or birth certificate",
          "Passport photos that meet the stated size and background rules",
          "Your old passport, if you are renewing",
          "Parent or guardian details for a child's first passport",
        ],
      },
      {
        heading: "The application steps",
        list: [
          "Log in to eCitizen and open the Immigration Services section.",
          "Choose the passport type you need and fill in the form carefully.",
          "Pay the government fee on eCitizen using the payment instructions shown.",
          "Download and print the application form and payment receipt.",
          "Book an appointment and visit the immigration office with your documents.",
        ],
      },
      {
        heading: "Why applications get delayed",
        paragraphs: [
          "Most delays come from small mistakes: names that do not match the ID, unclear photos, missing parent details or unpaid fees.",
          "Check every field before you submit. If you need help, send us a message. We can guide you through the portal and check your details before you pay.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-a-website-cost-kenya",
    title: "How Much Does a Website Cost in Kenya?",
    excerpt: "Prices vary a lot, so here is a simple breakdown of what affects website cost and what to ask before you pay anyone.",
    category: "Web & Business",
    date: "2026-10-21",
    readTime: "6 min read",
    image: "/images/workspace.webp",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What you are really paying for",
        paragraphs: [
          "A website price is made up of design, development, content, domain registration, hosting and support. A cheap quote often leaves out hosting, a domain or basic SEO.",
          "Ask what is included, how many rounds of changes you get, and what happens after launch.",
        ],
      },
      {
        heading: "Typical price ranges in Kenya",
        list: [
          "Landing page (one page): from around KES 25,000",
          "Business website (5 to 8 pages): from around KES 60,000",
          "Online store with payments: from around KES 120,000",
          "Custom system or portal: from around KES 180,000",
          "Domain name: from KES 1,000 per year",
          "Hosting: from a few hundred shillings per month",
        ],
      },
      {
        heading: "Questions to ask before you pay",
        list: [
          "Will the domain be registered in my name?",
          "Is hosting included, and for how long?",
          "Will the site work well on phones?",
          "Can I update content myself?",
          "What support do I get after launch?",
        ],
      },
      {
        heading: "How to keep costs down",
        paragraphs: [
          "Prepare your content early: your logo, photos, services and contact details. Every hour a developer spends waiting or rewriting your text adds to the cost.",
          "Start with a clear, focused website and add features later. A simple site that brings in customers is worth more than a big site that launches late.",
        ],
      },
    ],
  },
  {
    slug: "why-your-business-needs-co-ke-domain",
    title: "Why Your Kenyan Business Needs a .co.ke Domain",
    excerpt: "A .co.ke domain signals that you are local and serious. Here is why it matters and how to choose a good name.",
    category: "Domains & Hosting",
    date: "2026-10-02",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Local trust",
        paragraphs: [
          "Customers in Kenya look for .co.ke when they want to confirm a business is registered and local. It also tells Google which country you serve, which helps your local search rankings.",
          "A .com name can still work, especially for international clients. Many businesses buy both and point them to the same website.",
        ],
      },
      {
        heading: "How to choose a good domain",
        list: [
          "Keep it short and easy to say over the phone.",
          "Use your business name or what you do.",
          "Avoid hyphens, numbers and clever spellings that people will mistype.",
          "Check social media handles before you commit.",
        ],
      },
      {
        heading: "Register it in your own name",
        paragraphs: [
          "This is important. Make sure the domain records show your name or your company's name and an email you control. If your web person registers it for you, ask for the login details.",
          "Remember to renew on time. Once a domain expires, someone else can buy it, and getting it back can be expensive.",
        ],
      },
    ],
  },
  {
    slug: "tsc-number-application-guide",
    title: "TSC Number Application: A Simple Guide for Teachers",
    excerpt: "New teachers need a TSC number before they can be posted or hired. Here is what to prepare and how the process works.",
    category: "TSC & Education",
    date: "2026-09-15",
    readTime: "5 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Who needs a TSC number?",
        paragraphs: [
          "Anyone who wants to teach in a public school in Kenya must be registered with the Teachers Service Commission. You need the number before posting, replacement or contract work.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "Your KCSE and university or college certificates",
          "National ID and passport photo",
          "KRA PIN",
          "Details of your next of kin",
          "Bank details, if requested",
        ],
      },
      {
        heading: "How the process works",
        paragraphs: [
          "Applications are made on the TSC online portal. You create an account, fill in your details and upload clear scans of your documents. After you submit, you receive an application reference.",
          "Keep checking the portal for updates and respond quickly if TSC asks for more information. Some applicants experience delays because documents are blurry or names do not match.",
        ],
      },
      {
        heading: "We can help",
        paragraphs: [
          "If you are not sure whether your documents are ready, send us a message on WhatsApp. We help teachers with TSC applications, uploads and status checks every week.",
        ],
      },
    ],
  },
  {
    slug: "how-to-request-mpesa-statement",
    title: "How to Request Your M-Pesa Statement (Free, 2026 Steps)",
    excerpt: "Get a full M-Pesa statement by email in minutes using the app or *334#. Here are the exact steps, the periods you can request and how to open the PDF.",
    category: "M-Pesa & Money",
    date: "2026-12-19",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Two free ways to get your statement",
        paragraphs: [
          "Safaricom gives you a full M-Pesa statement for free. You can request it from the M-Pesa app or by dialling *334#. The statement is sent to your email as a PDF, usually within a few minutes.",
          "You can ask for the last 1, 3, 6 or 12 months, the last 2 years, or a specific date range. For a loan, visa or rental application, most offices ask for the last 6 or 12 months.",
        ],
      },
      {
        heading: "Steps on *334# (works on any phone)",
        list: [
          "Dial *334# on the Safaricom line registered for M-Pesa.",
          "Choose My Account, then M-Pesa Statement.",
          "Choose Request Statement, then pick Full Statement and the period you need.",
          "Enter the email address twice and confirm with your M-Pesa PIN.",
          "Wait for the SMS with the code to open the statement. The PDF arrives by email.",
        ],
      },
      {
        heading: "Steps in the M-Pesa app",
        list: [
          "Open the M-Pesa app (or My OneApp) and log in with your M-Pesa PIN or fingerprint.",
          "On the home page tap M-Pesa Statements, then See All or Export Statements.",
          "Choose the start and end dates, then tap Generate Statement.",
          "The PDF downloads to your phone. You can also share it straight from the app.",
        ],
      },
      {
        heading: "Opening the PDF and fixing problems",
        paragraphs: [
          "The PDF is protected. Use your national ID number as the password, unless you set a different statement password. If the file will not open, check that you typed the ID number without spaces.",
          "If the email does not arrive, check spam and confirm you typed the address correctly. You can request again with a different email. Printed copies at a Safaricom shop cost about KES 10 per page, but the emailed statement is free.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-ecitizen-account",
    title: "How to Create an eCitizen Account (Step by Step)",
    excerpt: "eCitizen is the login for passports, NTSA, KRA, DCI and most government services. Here is how to register, verify your phone and keep the account safe.",
    category: "eCitizen",
    date: "2026-12-18",
    readTime: "5 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What you need before you start",
        list: [
          "Your national ID number (or passport for foreigners).",
          "Your first name exactly as it appears on your ID.",
          "Your year of birth.",
          "A phone number that can receive SMS right now.",
          "An email address you can open.",
          "A strong password you will remember.",
        ],
      },
      {
        heading: "Create the account",
        list: [
          "Open accounts.ecitizen.go.ke/register on a phone or computer.",
          "Choose Register and pick Kenyan Citizen, Resident or Foreigner.",
          "Enter your ID number, first name and year of birth to verify your details.",
          "Add your phone number and email address, then enter the codes sent to them.",
          "Create a strong password, accept the terms and submit.",
          "Sign in with your ID number and password. Turn on two-step verification if asked.",
        ],
      },
      {
        heading: "Using one account for all services",
        paragraphs: [
          "Once you are in, your eCitizen dashboard lists every government service: Immigration for passports, NTSA for vehicles and licences, DCI for police clearance, BRS for business registration, and more. Each service shows its own fee and payment options.",
          "Keep one account only. eCitizen rules do not allow the same person to create several accounts.",
        ],
      },
      {
        heading: "Common problems",
        paragraphs: [
          "If your details do not match the ID record, check the spelling of your first name and your year of birth. If you forgot your password, use Forgot Password and the code sent to your phone or email.",
          "Never share your eCitizen password or SMS codes with anyone. No government officer needs them. If you need help with an application, ask us on WhatsApp and we will guide you.",
        ],
      },
    ],
  },
  {
    slug: "how-to-book-ntsa-vehicle-inspection",
    title: "How to Book an NTSA Vehicle Inspection Online",
    excerpt: "Book and pay for your motor vehicle inspection on eCitizen, pick a centre and date, then carry the right papers on inspection day.",
    category: "NTSA & Vehicles",
    date: "2026-12-17",
    readTime: "5 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "Who needs an inspection?",
        paragraphs: [
          "NTSA inspects public service vehicles (PSVs), commercial vehicles and trailers. Inspections also apply to changed vehicles, re-inspections and accidents. Private cars may be inspected when needed, for example for compliance or before a transfer.",
          "The inspection fee shown on NTSA is KES 1,050 for motor vehicles. Motorcycles and three-wheelers pay less. Always pay the amount shown on your own invoice in the portal.",
        ],
      },
      {
        heading: "Book on eCitizen (TIMS)",
        list: [
          "Log in to your eCitizen account and open NTSA Service Portal (New).",
          "Go to Motor Vehicle, select your vehicle, then open Motor Vehicle Services.",
          "Choose Inspection and pick the correct inspection type (for example annual, PSV, re-inspection or change of ownership).",
          "Confirm the vehicle details and submit, then pay the invoice on eCitizen.",
          "After payment, click Book Now and choose your preferred inspection centre and date.",
          "Complete the booking, then download and print the booking slip and receipt from Application History.",
        ],
      },
      {
        heading: "What to carry on inspection day",
        list: [
          "The booking slip and payment receipt.",
          "The original logbook or a copy.",
          "Your national ID.",
          "Valid insurance certificate (third party is the minimum).",
          "Speed limiter certificate for PSVs and commercial vehicles, if required.",
          "A clean vehicle, working lights, good tyres, spare wheel, jack, triangle, first aid kit and fire extinguisher.",
        ],
      },
      {
        heading: "After the inspection",
        paragraphs: [
          "If the vehicle passes, you get a sticker or certificate. If it fails, the inspector lists the defects. You fix them and book a re-inspection on the portal. Keep your booking slip until the result is recorded in the system.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-certificate-of-good-conduct",
    title: "How to Apply for a Certificate of Good Conduct (DCI)",
    excerpt: "Apply for a police clearance certificate on eCitizen, pay KES 1,050, give fingerprints at a Huduma Centre or DCI office, then download the result.",
    category: "DCI & Police",
    date: "2026-12-16",
    readTime: "5 min read",
    accent: "from-navy-900 to-brand-800",
    sections: [
      {
        heading: "What it is and who needs it",
        paragraphs: [
          "A Certificate of Good Conduct, also called a Police Clearance Certificate, is issued by the Directorate of Criminal Investigations (DCI). Employers, visa offices and some licences ask for it.",
        ],
      },
      {
        heading: "Apply on eCitizen",
        list: [
          "Open dci.ecitizen.go.ke and log in with your eCitizen account.",
          "Choose Police Clearance Certificate, then Adult Application (or the child option for under 18).",
          "Read the instructions, fill in the form and choose your fingerprinting location.",
          "Submit, then pay the fee (KES 1,050, which is KES 1,000 plus KES 50 convenience fee).",
          "Download and print two copies of the invoice and one C24 form, printed on both sides of one A4 sheet.",
        ],
      },
      {
        heading: "Give fingerprints in person",
        paragraphs: [
          "Go to the fingerprinting centre you chose, such as a Huduma Centre or DCI headquarters. Carry the printed invoice copies, the C24 form, your original national ID and a photocopy. Applicants under 18 bring a birth certificate and a parent's ID.",
          "You must appear in person. The fingerprints cannot be taken by someone else.",
        ],
      },
      {
        heading: "Get your certificate",
        paragraphs: [
          "DCI sends an SMS when the certificate is ready. Log in to eCitizen and download it. You or an employer can check it is genuine at dci.ecitizen.go.ke/verify. Processing is often about 24 hours after fingerprinting, but allow a few working days if you are in a hurry.",
        ],
      },
    ],
  },
  {
    slug: "how-to-renew-driving-licence-kenya",
    title: "How to Renew Your Smart Driving Licence on eCitizen",
    excerpt: "Renew your smart driving licence for 3 years at KES 3,050 on eCitizen. Here are the steps, what to check and how to collect your card.",
    category: "NTSA & Vehicles",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Before you start",
        list: [
          "An eCitizen account in your own name.",
          "Access to the phone number or email on the account for codes.",
          "Your current driving licence details and classes.",
          "M-Pesa or another payment method shown at checkout.",
        ],
      },
      {
        heading: "Renewal steps",
        list: [
          "Log in to eCitizen and open National Transport and Safety Authority (NTSA) (New).",
          "Open the Driving Licence section and choose Driving Licence Renewal.",
          "Select Smart DL (3 years), check your details and classes, then click Renew.",
          "Pay the fee shown. NTSA quotes KES 3,050 for a 3-year smart licence.",
          "Keep the receipt. You get an SMS when the card is ready for collection.",
        ],
      },
      {
        heading: "Collecting the card",
        paragraphs: [
          "Collect the card from the NTSA office or Huduma Centre you chose, with your original national ID. If the expiry date on your portal record has not moved forward after a day, contact NTSA with your payment receipt.",
          "An old red booklet licence is a different product. It renews for 1 year and the fee is different. Check which licence you hold before you pay.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-business-name-kenya",
    title: "How to Register a Business Name in Kenya on eCitizen",
    excerpt: "Register a business name with BRS on eCitizen for KES 950. What you need, the exact steps, and what to do after you get the certificate.",
    category: "Business",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Business name or company?",
        paragraphs: [
          "A business name is the simplest form. It is owned by you as a person and you are personally responsible for its debts. It costs KES 950.",
          "A private limited company is separate from you. It costs KES 10,650 and takes a few days. If you plan to have partners or investors, ask about the company route.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "An eCitizen account and your KRA PIN.",
          "Three to five name choices, in order of preference.",
          "A short description of the business, physical address and postal address.",
          "Partners' IDs and KRA PINs, if you are registering a partnership.",
          "M-Pesa or a card to pay KES 950.",
        ],
      },
      {
        heading: "Register step by step",
        list: [
          "Log in to eCitizen and open Business Registration Service (BRS).",
          "Choose Companies Registry Services, then Make Application.",
          "Choose Registration of a Business Name and click apply.",
          "Enter your preferred names and fill in the BN2 details.",
          "Download the generated form, sign it, scan it and upload it.",
          "Submit and pay KES 950. The certificate is usually ready within one working day.",
        ],
      },
      {
        heading: "After registration",
        paragraphs: [
          "Download your Certificate of Registration. Next you need a county single business permit, and any licences your type of trade requires. If you will sell goods or services, check whether you need an eTIMS onboard on iTax.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-kra-pin",
    title: "How to Register for a KRA PIN on iTax (Free)",
    excerpt: "A KRA PIN is free and many services need it. Here is how individuals register on iTax and download the PIN certificate.",
    category: "KRA & Tax",
    date: "2026-12-13",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Who needs a KRA PIN?",
        paragraphs: [
          "You need a PIN to file tax returns, buy or sell land, register a business, get some jobs and apply for several government services. KRA does not charge for PIN registration.",
        ],
      },
      {
        heading: "Steps for an individual",
        list: [
          "Open itax.kra.go.ke on a phone or computer and choose New PIN Registration.",
          "Select Individual as the taxpayer type and Online Form as the mode.",
          "Fill in your basic information (Section A), including your ID, name, date of birth and contact details.",
          "Complete the obligation details (Section B) and your source of income (Section C).",
          "Submit the form. You get an acknowledgment receipt with a reference number.",
          "Download and print your PIN certificate. For most residents it is issued quickly.",
        ],
      },
      {
        heading: "Keep your details correct",
        paragraphs: [
          "Use an email and phone number you can access. If you change your number or email later, update it on iTax so you can reset your password and file returns. Keep your PIN certificate safe and do not share your iTax password.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-kra-nil-return",
    title: "How to File a KRA Nil Return on iTax",
    excerpt: "Even with no income you may need to file a nil return to avoid penalties. Follow these iTax steps before the deadline.",
    category: "KRA & Tax",
    date: "2026-12-12",
    readTime: "4 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "What is a nil return?",
        paragraphs: [
          "A nil return tells KRA that you had no income or tax due in that year. Many people need it because banks, employers and passport or TCC applications check that returns are up to date. Missing returns can attract penalties.",
        ],
      },
      {
        heading: "File it on iTax",
        list: [
          "Log in to itax.kra.go.ke with your PIN and password.",
          "Open Returns, then File Return.",
          "Choose Income Tax - Resident Individual and the year you want to file.",
          "Select Yes when asked if you are filing a nil return.",
          "Confirm your details and submit. Download the acknowledgment receipt.",
        ],
      },
      {
        heading: "Deadlines and fixes",
        paragraphs: [
          "Individual returns are normally due by 30 June for the previous calendar year. If you missed a year, file the oldest missing return first, then work forward.",
          "If you had income, do not file a nil return. Fill in the correct income and deduct allowable expenses. If you are not sure which option fits you, ask us on WhatsApp before you submit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-kra-tax-compliance-certificate",
    title: "How to Apply for a KRA Tax Compliance Certificate (TCC)",
    excerpt: "A TCC proves you have filed and paid your taxes. It is free on iTax, valid for 12 months, and these are the steps to get it.",
    category: "KRA & Tax",
    date: "2026-12-11",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Before you apply",
        list: [
          "All your tax returns for applicable years are filed on time.",
          "Any tax due, penalties or interest are paid, or you have an approved payment plan.",
          "If you earn business income, you are registered on eTIMS/TIMS where required.",
          "Your iTax contact details are current.",
        ],
      },
      {
        heading: "Apply on iTax",
        list: [
          "Log in to itax.kra.go.ke with your PIN and password.",
          "Open the Certificates menu and choose Apply for Tax Compliance Certificate (TCC).",
          "Enter the reason for the application, for example a job, tender or bank loan.",
          "Submit and check your email and iTax for the certificate.",
        ],
      },
      {
        heading: "Validity and rejection",
        paragraphs: [
          "A TCC is valid for 12 months. If your application is rejected, open the notification on iTax to see the missing return or unpaid amount. Clear it, then apply again. If you have a payment plan, attach the approval details when applying.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-sha",
    title: "How to Register for SHA (Social Health Authority)",
    excerpt: "SHA replaced NHIF. Register free by dialling *147# or on the SHA website, add your family and check how contributions work.",
    category: "Health & SHA",
    date: "2026-12-10",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-700",
    sections: [
      {
        heading: "What you need",
        list: [
          "Your national ID card and a phone that can receive SMS.",
          "A four-digit PIN you choose during registration.",
          "Your county, sub-county, employment or income details.",
          "Birth certificate numbers for your children, and your spouse's ID if you add them.",
          "KRA PIN for adults, where asked.",
        ],
      },
      {
        heading: "Register by phone (*147#)",
        list: [
          "Dial *147# and accept the SHA terms.",
          "Enter your ID number and first name to verify your details.",
          "Confirm your details and answer the questions about your county and income.",
          "Choose a 4-digit PIN and finish. You get a confirmation SMS.",
        ],
      },
      {
        heading: "Register online",
        list: [
          "Open sha.go.ke/register or afyayangu.go.ke and click Register.",
          "Enter your ID number, phone number and the code sent to you.",
          "Fill in your profile and add your dependants.",
          "Complete the income or means test if you are not salaried, then check the contribution shown.",
        ],
      },
      {
        heading: "Contributions and help",
        paragraphs: [
          "Registration is free. Salaried workers contribute 2.75% of gross pay through their employer. Others pay according to a means test, with a minimum of KES 300 a month. Pay through the official channel shown in your account or via Paybill 200222 with your ID number as the account.",
          "If you have no phone or need help, visit a Huduma Centre, an SHA office or a community health promoter with your ID. Confirm current rates on the official SHA channels.",
        ],
      },
    ],
  },
  {
    slug: "how-to-transfer-motor-vehicle-ownership",
    title: "How to Transfer Motor Vehicle Ownership on NTSA",
    excerpt: "Buying or selling a car in Kenya? The seller starts the transfer on NTSA, the buyer accepts, then the e-logbook comes in the new owner's name.",
    category: "NTSA & Vehicles",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "How the transfer works",
        paragraphs: [
          "NTSA no longer uses the old paper Form C. Both sides use the NTSA portal on eCitizen. The seller starts the transfer, the buyer accepts it, and NTSA issues the e-logbook in the buyer's name.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "eCitizen accounts and KRA PINs for both seller and buyer.",
          "The vehicle registration number and logbook details.",
          "The agreed sale price and a written sale agreement.",
          "A valid inspection where NTSA requires one.",
          "Both parties must check that the buyer details match the buyer's ID exactly.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "The seller logs in to eCitizen, opens NTSA services, chooses Transfer of Ownership and fills in the buyer's details.",
          "The seller submits and pays the transfer fee shown on the portal.",
          "The buyer logs in to their own eCitizen account and accepts the transfer.",
          "The buyer checks the vehicle details, pays any amount shown and books an inspection if required.",
          "After approval, NTSA issues the new e-logbook. Download it and check the details.",
        ],
      },
      {
        heading: "Safety tips",
        paragraphs: [
          "Write a sale agreement showing the price, date, make, model, chassis and engine numbers, both IDs and KRA PINs, and both signatures. Do not hand over the car before the buyer's details are confirmed. Use the official NTSA portal only and keep your receipts.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-police-abstract",
    title: "How to Get a Police Abstract in Kenya",
    excerpt: "A police abstract is needed for insurance claims, lost documents and ID replacement. Here is where to get one and what to carry.",
    category: "DCI & Police",
    date: "2026-12-08",
    readTime: "3 min read",
    accent: "from-navy-900 to-brand-700",
    sections: [
      {
        heading: "What a police abstract is",
        paragraphs: [
          "An abstract is a short certified extract of a police report. It proves that you reported an incident, such as a lost ID, a stolen phone, a car accident or a burglary. Insurance companies ask for it after accidents, and the National Registration Bureau asks for it when you replace a lost ID.",
        ],
      },
      {
        heading: "How to get it",
        list: [
          "Report the incident at the nearest police station and get an OB (occurrence book) number.",
          "Ask the station for an abstract of the report and pay the small fee if required.",
          "Carry your national ID and any documents about the incident, such as the vehicle logbook or insurance certificate.",
          "Check that all names, dates, numbers and the OB number are correct before you leave.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "For a lost ID, report at any police station and get the abstract and a copy of the report. For an accident, get the abstract as soon as you can because insurance has reporting deadlines. Keep two or three certified copies.",
        ],
      },
    ],
  },
  {
    slug: "how-to-fill-p3-form",
    title: "How to Fill a P3 Form (Police Medical Report)",
    excerpt: "A P3 form records injuries for a criminal case. Learn where to get it, who fills which part, and the mistakes that delay cases.",
    category: "DCI & Police",
    date: "2026-12-07",
    readTime: "3 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "What the P3 form is for",
        paragraphs: [
          "A P3 is the medical examination report used in criminal cases, for example assault. The police issue it, a doctor fills in the medical findings, and the form goes back to the police and the court.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Report the incident at a police station and ask for a P3 form. It is free at the station.",
          "The police fill in their part with the OB number and stamp. Check that your name and the case details are correct.",
          "Go to a public hospital or any registered doctor with the form. A doctor examines you and writes the findings.",
          "The doctor stamps and signs the form. Return it to the police station that issued it.",
          "Keep a copy or the police contact so you can follow up on the case.",
        ],
      },
      {
        heading: "Important tips",
        paragraphs: [
          "Go for the examination as soon as possible after the injury. If treatment is needed first, get it, then have the doctor fill the form. Never fill or change the medical part yourself, and never use an old form with a date that does not match the incident.",
        ],
      },
    ],
  },
  {
    slug: "how-to-replace-lost-national-id",
    title: "How to Replace a Lost National ID in Kenya",
    excerpt: "Lost your national ID? Report it, apply for a duplicate on eCitizen, then collect the new card. Here are the steps and what it costs.",
    category: "eCitizen",
    date: "2026-12-06",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "First report the loss",
        paragraphs: [
          "Report the lost ID at the nearest police station and get a police abstract. The abstract helps if your ID is used for fraud and is needed for the replacement application.",
        ],
      },
      {
        heading: "Apply for a duplicate on eCitizen",
        list: [
          "Log in to eCitizen and open the National Registration Bureau service.",
          "Choose Apply for Duplicate National ID.",
          "Fill in your details, using your birth certificate or previous ID records if asked.",
          "Upload the police abstract and the required documents.",
          "Pay the fee shown on the portal and note the application reference.",
          "Book an appointment if the system asks, then wait for the SMS to collect the card.",
        ],
      },
      {
        heading: "While you wait",
        paragraphs: [
          "Keep the receipt and the abstract safe. If an employer or bank asks for ID, show the receipt and the abstract with a photocopy of your old ID. If someone uses your lost ID for fraud, report it to the police and keep a record of the OB number.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-birth-certificate-kenya",
    title: "How to Get a Birth Certificate in Kenya",
    excerpt: "Register a birth and get your child's birth certificate. What to do at the hospital, how to apply on eCitizen, and what to do if the birth was not registered.",
    category: "eCitizen",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Register the birth early",
        paragraphs: [
          "Births are registered by the Civil Registration Services. Most hospitals help with the first notification after the baby is born. Ask at the hospital before you leave so you have the correct records.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "The baby's name and date of birth.",
          "Both parents' national IDs (or one parent's ID and a supporting document).",
          "Parent's KRA PIN or eCitizen account.",
          "Hospital notification, discharge summary or immunisation card, where asked.",
          "A marriage certificate if the parents are married and it is requested.",
        ],
      },
      {
        heading: "Apply and pay on eCitizen",
        list: [
          "Log in to eCitizen and open the Civil Registration Services (Usajili) service.",
          "Choose Birth Certificate, then the registration or replacement option you need.",
          "Fill in the child's and parents' details and upload the documents.",
          "Pay the fee shown and follow the status on the portal or by SMS.",
          "Collect the certificate when notified, or download it where the portal offers it.",
        ],
      },
      {
        heading: "Late registration",
        paragraphs: [
          "If the birth was not registered at the hospital, you can still register at a civil registration office or Huduma Centre. For older children or adults, the office may ask for extra proof such as school records, a health card or a statutory declaration. Fees differ for late and current registration, so check the amount shown on eCitizen.",
        ],
      },
    ],
  },
  {
    slug: "how-to-buy-kplc-tokens-mpesa",
    title: "How to Buy Kenya Power (KPLC) Tokens via M-Pesa",
    excerpt: "Buy prepaid electricity tokens from your phone using Paybill 888880, or dial *977#. Here are the steps and the common mistakes to avoid.",
    category: "M-Pesa & Money",
    date: "2026-12-04",
    readTime: "3 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Two ways to buy tokens",
        paragraphs: [
          "Kenya Power prepaid tokens use M-Pesa Paybill 888880. Your prepaid meter number is the account number. Do not use 888888 for tokens, because that paybill is for postpaid bills.",
        ],
      },
      {
        heading: "Steps with M-Pesa Paybill",
        list: [
          "Open the M-Pesa menu or app, choose Lipa na M-Pesa, then Pay Bill.",
          "Enter 888880 as the business number and your meter number as the account number.",
          "Enter the amount you want to spend and check the name shown on the screen.",
          "Enter your M-Pesa PIN. You get an M-Pesa SMS and a Kenya Power SMS with the 20-digit token.",
          "Key the token into your meter and press Enter. Keep the SMS until the units show on the meter.",
        ],
      },
      {
        heading: "Steps with *977#",
        paragraphs: [
          "Dial *977#, choose prepaid services, then buy token. Enter your meter number and amount, then confirm with your M-Pesa PIN. The same menu can send your last three tokens if you lose a message. If no token arrives, check the M-Pesa message and contact Kenya Power with the reference; never pay a random number.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-crb-status-kenya",
    title: "How to Check Your CRB Status in Kenya for Free",
    excerpt: "See what credit bureaus hold about you before you apply for a loan. The law gives you one free report a year from each licensed bureau.",
    category: "M-Pesa & Money",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "The three licensed bureaus",
        paragraphs: [
          "Only three credit reference bureaus are licensed by the Central Bank of Kenya: TransUnion, Metropol and Creditinfo. Each must give you one free credit report every year. Ignore anyone who offers to clear your name for a fee.",
        ],
      },
      {
        heading: "How to check with each one",
        list: [
          "TransUnion: SMS your full name to 21272 or use the TransUnion Nipashe app.",
          "Metropol: dial *433# on Safaricom or use the Crystobol app.",
          "Creditinfo: apply on creditinfo.co.ke under Individual Solutions.",
        ],
      },
      {
        heading: "What to check on your report",
        paragraphs: [
          "Read the report for accounts in default, amounts you do not recognise and loans you never took. If you find an error, raise a dispute with that bureau directly. A clearance certificate shows that you have no current defaults. Check all three bureaus because a lender may report to only one of them.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-kuccps",
    title: "How to Apply for KUCCPS Placement (University and TVET)",
    excerpt: "Apply for government-sponsored university, college or TVET placement on the KUCCPS student portal. What you need and how the steps work.",
    category: "Education & Funding",
    date: "2026-12-02",
    readTime: "5 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "When and where to apply",
        paragraphs: [
          "KUCCPS placement runs in cycles after KCSE results are released. Apply only when KUCCPS announces that the application window is open. The portal is students.kuccps.net.",
        ],
      },
      {
        heading: "Login and application steps",
        list: [
          "Open students.kuccps.net and log in with your KCSE index number, exam year and password (usually your KCPE index number or birth certificate number).",
          "Download the programme lists and check the minimum requirements and previous cut-off points.",
          "Choose your programme codes in order of preference. Degree applicants normally pick up to 6 choices, and TVET applicants up to 4.",
          "Review your choices carefully, then submit and pay the application fee shown on the portal.",
          "Save the confirmation slip and check the portal for placement results later.",
        ],
      },
      {
        heading: "Important tips",
        paragraphs: [
          "Use the official portal only and never pay an agent to submit for you. Meet the subject requirements for each course, not just the overall grade. When the window for revision opens, you can change your choices on the same portal.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-helb-loan",
    title: "How to Apply for a HELB Loan and Scholarship (HEF Portal)",
    excerpt: "First-year students apply for government loans and scholarships on the Higher Education Financing portal. Here is what to prepare and the steps.",
    category: "Education & Funding",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What you need",
        list: [
          "Your university or TVET admission letter.",
          "Your national ID (or KCSE index number if you are under 18).",
          "An email address and a phone number registered in your name.",
          "Details of two guarantors, such as a parent or guardian, with their ID and phone numbers.",
          "Your bank or M-Pesa details, where requested.",
        ],
      },
      {
        heading: "Apply on the HEF portal",
        list: [
          "Go to portal.hef.co.ke and click Register. Applying is free.",
          "Enter your ID number or KCSE index number, email and password, then activate the account from your email.",
          "Complete your profile: personal details, residence, education, institution and parents. Upload the documents asked for.",
          "Open the HELB menu, choose Loan Application, then the first-time undergraduate or TVET option.",
          "Add your guarantors and payment details, accept the terms and submit.",
          "Download the PDF copy and keep your application number.",
        ],
      },
      {
        heading: "After you apply",
        paragraphs: [
          "Check your status on the portal and respond fast if HELB asks for more documents. Continuing students apply for subsequent loans using their existing account. HELB and government funding rules change, so confirm details on hef.co.ke.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reset-itax-password",
    title: "How to Reset Your KRA iTax Password",
    excerpt: "Forgot your iTax password? Use the official reset option on iTax, or recover your account when the email or phone number is outdated.",
    category: "KRA & Tax",
    date: "2026-11-30",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Reset it yourself on iTax",
        list: [
          "Open itax.kra.go.ke and click Forgot Password.",
          "Enter your KRA PIN and the email address registered on iTax.",
          "Follow the link or code KRA sends to your email.",
          "Create a new strong password and log in.",
        ],
      },
      {
        heading: "If you cannot receive the code",
        paragraphs: [
          "The reset fails when your old email or phone number is no longer active. In that case, contact KRA through the iTax support channels or visit a KRA service centre or Huduma Centre with your original national ID. Ask them to update your contact details, then try the reset again.",
        ],
      },
      {
        heading: "Keep your account safe",
        paragraphs: [
          "Use an email you can open, not a cyber café's shared address. Never give your iTax password to an agent or stranger on WhatsApp. If someone helps you file returns, let them do it with you present and change the password afterwards.",
        ],
      },
    ],
  },
  {
    slug: "how-to-pay-kra-via-mpesa",
    title: "How to Pay KRA Tax via M-Pesa (Paybill 222222)",
    excerpt: "Pay your KRA tax or iTax bill using M-Pesa Paybill 222222. The account number is your KRA PIN. Check the steps and the common mistakes.",
    category: "KRA & Tax",
    date: "2026-11-29",
    readTime: "3 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "Before you pay",
        paragraphs: [
          "Generate a payment slip on iTax first so you know the exact amount and the correct tax head. You need your KRA PIN and money in your M-Pesa wallet.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Open M-Pesa, choose Lipa na M-Pesa, then Pay Bill.",
          "Enter 222222 as the business number and your KRA PIN as the account number.",
          "Enter the amount shown on your iTax payment slip.",
          "Check the name displayed is Kenya Revenue Authority, then enter your M-Pesa PIN.",
          "Keep the M-Pesa message. Check on iTax after a short wait that the payment reflects and download the receipt.",
        ],
      },
      {
        heading: "If the payment is not showing",
        paragraphs: [
          "Most payments reflect within minutes, but sometimes they take hours. Do not pay twice. Keep the M-Pesa code and raise a ticket on iTax or call KRA with the payment details. If the money went to a wrong PIN or account number, contact KRA and Safaricom right away.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-company-kenya",
    title: "How to Register a Private Limited Company in Kenya",
    excerpt: "Register a company with BRS on eCitizen. Here are the steps, the documents and the current fee so you can avoid delays.",
    category: "Business",
    date: "2026-11-28",
    readTime: "5 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "What you need",
        list: [
          "eCitizen accounts, national IDs and KRA PINs for all directors and shareholders.",
          "Three to five proposed company names in order of preference.",
          "The company's physical address, email and phone number.",
          "Details of shareholding: who owns how many shares and the nominal value.",
          "Details of the company secretary and registered office address, where required.",
        ],
      },
      {
        heading: "Steps on BRS",
        list: [
          "Log in to eCitizen and open Business Registration Service (BRS).",
          "Choose Companies Registry Services, then Make Application, then Private Limited Company.",
          "Enter your proposed names and search whether they are available.",
          "Fill in the CR1, CR2 and related forms: directors, shareholders, capital, secretary and registered address.",
          "Download the generated forms, sign where needed, scan and upload them.",
          "Submit and pay the fee shown. BRS lists KES 10,650 for a private limited company.",
        ],
      },
      {
        heading: "After incorporation",
        paragraphs: [
          "Download your Certificate of Incorporation. Apply for a company KRA PIN if you do not have one, get a county single business permit, and register for eTIMS if your business sells goods or services. Keep the company records and annual returns up to date.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-duplicate-logbook",
    title: "How to Apply for a Duplicate e-Logbook on NTSA",
    excerpt: "Lost or damaged your vehicle logbook? Apply for a duplicate e-logbook on the NTSA portal, pay the fee and download the new one.",
    category: "NTSA & Vehicles",
    date: "2026-11-27",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Before you apply",
        paragraphs: [
          "Report the loss at a police station and get a police abstract. You will also need your national ID, the vehicle registration number and your eCitizen account. Check that the vehicle is linked to your account.",
        ],
      },
      {
        heading: "Steps on the NTSA portal",
        list: [
          "Log in to eCitizen and open the NTSA Service Portal (New).",
          "Go to Motor Vehicle Services and choose Duplicate Logbook (duplicate e-logbook).",
          "Select the vehicle and confirm its details.",
          "Attach the police abstract and any other document asked for.",
          "Pay the fee shown, submit and keep the application reference.",
          "Download the new e-logbook from Application History after approval.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "If the vehicle is still under a bank loan or has another registered interest, NTSA may ask for a clearance from the lender. Print a copy of the new logbook and keep the digital one safe. Report any wrong details to NTSA before you use the document.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-vehicle-particulars-ntsa",
    title: "How to Change Motor Vehicle Particulars on NTSA",
    excerpt: "Changed your car engine, colour or body type? Apply for change of particulars on NTSA, book inspection and get an updated logbook.",
    category: "NTSA & Vehicles",
    date: "2026-11-26",
    readTime: "4 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "When you need this",
        paragraphs: [
          "Apply for change of particulars when a vehicle's engine, chassis, colour, body type or seating capacity changes, or when a conversion is done. NTSA usually requires an inspection before it updates the logbook.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Log in to eCitizen and open the NTSA Service Portal (New).",
          "Go to Motor Vehicle Services, choose Change of Particulars and select the vehicle.",
          "Fill in the new details and upload supporting documents, for example the new engine's records or a garage invoice.",
          "Pay the fee shown and book an inspection if the portal asks for one.",
          "Take the vehicle for inspection with the booking slip, logbook, ID and the documents.",
          "After approval, download the updated e-logbook and check the changes.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Do not fit an engine or change the colour before you check what NTSA requires, because you may need proof of where the new parts came from. Keep all receipts. If the change makes your vehicle different from the insurance records, tell your insurer too.",
        ],
      },
    ],
  },
  {
    slug: "how-to-book-driving-test-ntsa",
    title: "How to Book a Driving Test on eCitizen (NTSA)",
    excerpt: "Book your driving test, pay the fee and know what to carry on the test day. A simple guide for learner drivers in Kenya.",
    category: "NTSA & Vehicles",
    date: "2026-11-25",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What you need",
        list: [
          "An eCitizen account linked to your national ID.",
          "A driving school registered with NTSA, which usually helps you book.",
          "Your learner's licence or driving school records, if you already have them.",
          "The test fee shown on the portal.",
        ],
      },
      {
        heading: "Booking steps",
        list: [
          "Log in to eCitizen and open the NTSA Service Portal (New).",
          "Go to Driving Licence services and choose Driving Test Application.",
          "Pick the licence class you are testing for and fill in your details.",
          "Pay the fee shown and book a date and test centre.",
          "Download the booking slip and confirm the date with your driving school.",
        ],
      },
      {
        heading: "On test day",
        paragraphs: [
          "Carry your original national ID, the booking slip and payment receipt. Arrive early at the test centre. If you fail, the portal allows you to book another test after the waiting period shown. When you pass, apply for your smart driving licence on the same portal.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-first-smart-driving-licence",
    title: "How to Apply for a Smart Driving Licence After Passing",
    excerpt: "Passed your driving test? Apply for your smart driving licence on eCitizen, give biometrics and collect the card when NTSA sends an SMS.",
    category: "NTSA & Vehicles",
    date: "2026-11-24",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Steps after you pass",
        list: [
          "Log in to eCitizen and open the NTSA Service Portal (New).",
          "Choose Driving Licence, then Application for a Smart Driving Licence.",
          "Confirm the class you passed and fill in the form.",
          "Submit and pay the fee shown. NTSA lists KES 3,050 for the smart licence.",
          "Visit the NTSA office or Huduma Centre indicated for biometrics and card processing, if asked.",
          "Wait for the SMS and collect your card with your original national ID.",
        ],
      },
      {
        heading: "Documents to carry",
        paragraphs: [
          "Carry your national ID and the payment receipt. If you tested through a driving school, the school can confirm your test result is in the system. Check the details on the portal before you pay, because a wrong name or ID number causes long delays.",
        ],
      },
    ],
  },
  {
    slug: "how-to-renew-passport-kenya",
    title: "How to Renew Your Kenyan Passport on eCitizen",
    excerpt: "Renew an expired or nearly full passport through eCitizen Immigration Services. What to prepare, the steps, and how to book your appointment.",
    category: "eCitizen",
    date: "2026-11-23",
    readTime: "4 min read",
    accent: "from-navy-900 to-brand-800",
    sections: [
      {
        heading: "What to prepare",
        list: [
          "Your current or old passport.",
          "Your national ID and a copy.",
          "Your birth certificate, where required.",
          "Passport photos that meet the size and background rules.",
          "Your eCitizen account and a payment method.",
        ],
      },
      {
        heading: "Apply and book",
        list: [
          "Log in to eCitizen and open Immigration Services.",
          "Choose Passport Application and select renewal or replacement.",
          "Fill in the form exactly as on your ID and old passport.",
          "Upload the photo and documents, then pay the fee shown.",
          "Download the application form and receipt, then book an appointment at an immigration office.",
        ],
      },
      {
        heading: "Appointment day and delays",
        paragraphs: [
          "Take the originals of your ID, old passport, birth certificate if needed, the printed form and the receipt. You will give fingerprints and a photo. Most delays come from name differences, unclear photos or unpaid fees. Track the application on eCitizen and wait for the collection SMS.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-child-passport-kenya",
    title: "How to Apply for a Child's Passport in Kenya",
    excerpt: "A child's passport is applied for through a parent's or guardian's eCitizen account. Here are the documents and steps you need.",
    category: "eCitizen",
    date: "2026-11-22",
    readTime: "3 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Who applies",
        paragraphs: [
          "A parent or legal guardian applies for a child under 18 using their own eCitizen account. The child must be present when fingerprints and photos are taken if the child is old enough.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "The child's birth certificate.",
          "The parent's or guardian's national ID and passport, if they have one.",
          "The other parent's ID and consent, or a document explaining why they cannot consent.",
          "Passport photos of the child that meet the stated rules.",
          "Proof of guardianship if the applicant is not the parent.",
        ],
      },
      {
        heading: "Steps",
        paragraphs: [
          "Log in to eCitizen, open Immigration Services, choose Passport Application and the child option. Fill in the child's details as on the birth certificate, upload the documents and photos, pay the fee shown, then book an appointment. Carry all original documents to the immigration office. If the parents' names differ between the birth certificate and the IDs, fix that first.",
        ],
      },
    ],
  },
  {
    slug: "how-to-do-land-search-ardhisasa",
    title: "How to Do an Official Land Search on Ardhisasa",
    excerpt: "Before you buy land, check who owns it. Apply for an official land search on Ardhisasa and read the result. Here are the steps.",
    category: "Business",
    date: "2026-11-21",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why do a land search",
        paragraphs: [
          "A land search shows the registered owner, the title number, any charges or loans on the land and any cautions. Do it before you pay a deposit or sign an agreement. For some areas, searches are done on Ardhisasa; for others, use the Lands office or the online lands portal.",
        ],
      },
      {
        heading: "Steps on Ardhisasa",
        list: [
          "Open ardhisasa.lands.go.ke and create an account using your ID and phone number.",
          "Verify your account with the code sent to you.",
          "Open the land search service and enter the title number or parcel details.",
          "Pay the search fee shown and submit the application.",
          "Download the official search result when it is ready. Keep the PDF and check the date.",
        ],
      },
      {
        heading: "Read the result carefully",
        paragraphs: [
          "Confirm the owner's name matches the seller's ID. Look for charges, cautions or court orders. A search does not prove the seller's signature or that the land is free of family disputes. For a major purchase, ask a lawyer to review the search and the sale agreement.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-vehicle-sale-agreement",
    title: "How to Write a Motor Vehicle Sale Agreement in Kenya",
    excerpt: "NTSA does not provide a sale agreement template. Here is what your contract must include to protect both buyer and seller.",
    category: "NTSA & Vehicles",
    date: "2026-11-20",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What to include",
        list: [
          "Date of the agreement and the agreed sale price.",
          "Vehicle details: registration number, make, model, year, colour, chassis number and engine number.",
          "Full names, ID numbers, phone numbers and KRA PINs of buyer and seller.",
          "Payment terms: deposit, balance and the date it is due.",
          "When the vehicle and logbook will be handed over.",
          "Who pays the NTSA transfer and inspection fees.",
          "A statement that the seller owns the vehicle and that it has no loan or dispute.",
          "Signatures of both parties and a witness for each.",
        ],
      },
      {
        heading: "What to do after signing",
        paragraphs: [
          "Make two original copies for buyer and seller. The seller starts the transfer on the NTSA portal and the buyer accepts it. Give the buyer the logbook only when the transfer is done. Keep the receipt and a copy of the agreement safe.",
        ],
      },
      {
        heading: "Need one typed for you?",
        paragraphs: [
          "Send us a WhatsApp message with the vehicle and buyer details and we can prepare a clean sale agreement, print it, and help you start the NTSA transfer. A lawyer can also review it for large purchases.",
        ],
      },
    ],
  },
  {
    slug: "how-to-book-huduma-appointment",
    title: "How to Book a Huduma Centre Appointment Online",
    excerpt: "Skip the long queue. Book a Huduma Centre appointment online for the service you need and arrive prepared.",
    category: "eCitizen",
    date: "2026-11-19",
    readTime: "3 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "How to book",
        list: [
          "Open appointment.hudumakenya.go.ke on your phone or computer.",
          "Choose the service you need, for example ID replacement, passport or police clearance.",
          "Pick your nearest Huduma Centre and an available date and time.",
          "Enter your name, ID number and phone number, then confirm the booking.",
          "Save or print the confirmation message and take it with you.",
        ],
      },
      {
        heading: "What to carry",
        paragraphs: [
          "Carry your original ID, the booking confirmation, the relevant documents and the payment receipt if you already paid online. Arrive about 15 minutes early. Some services allow walk-ins, but booked clients are served ahead of the queue.",
        ],
      },
      {
        heading: "If slots are full",
        paragraphs: [
          "Check again later or try another nearby Huduma Centre. For simple services like KRA returns or copies, our cyber team can help you online without a visit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-county-business-permit",
    title: "How to Apply for a County Single Business Permit",
    excerpt: "Every business in Kenya needs a county single business permit. Here is how to apply, what to carry and what happens after you pay.",
    category: "Business",
    date: "2026-11-18",
    readTime: "4 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "When you need one",
        paragraphs: [
          "Every county requires a person or company running a business in its area to have a single business permit. You apply to the county government where the business is located, not where you live.",
        ],
      },
      {
        heading: "Common steps",
        list: [
          "Find your county's revenue portal or e-payment system.",
          "Create an account and enter the business name, registration details and physical address.",
          "Describe the type of business, its size and the number of employees, because the fee depends on these.",
          "Upload your business registration certificate, KRA PIN, ID and the lease or ownership proof for the premises.",
          "Pay the assessment on the county payment channel shown.",
          "Download the permit and print it for display in your premises.",
        ],
      },
      {
        heading: "Important tips",
        paragraphs: [
          "Fees, portal links and requirements differ from county to county, and permits are usually renewed every year. Payments should go only to the official county paybill or portal. Ask for a receipt, and check whether your trade needs extra licences such as health, liquor or fire certificates.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-mpesa-mini-statement",
    title: "How to Get an M-Pesa Mini Statement by SMS",
    excerpt: "Need your last few M-Pesa transactions fast? Use the mini statement service and get the details by SMS. Here is how.",
    category: "M-Pesa & Money",
    date: "2026-11-17",
    readTime: "3 min read",
    accent: "from-emerald-600 to-brand-700",
    sections: [
      {
        heading: "Mini statement or full statement?",
        paragraphs: [
          "A mini statement shows only your recent transactions and comes by SMS. A full statement shows a longer period as a PDF sent to your email. For a bank loan or visa, ask for the full statement.",
        ],
      },
      {
        heading: "Get the mini statement",
        list: [
          "Open the M-Pesa menu on your Safaricom line.",
          "Choose My Account, then M-Pesa Statement (or Mini Statement).",
          "Select Mini Statement.",
          "Enter your M-Pesa PIN and confirm. The last transactions arrive by SMS.",
        ],
      },
      {
        heading: "For a full statement",
        paragraphs: [
          "Dial *334#, choose My Account, M-Pesa Statement, Request Statement. Pick the period, enter the email twice and use your M-Pesa PIN. The PDF is emailed with a code. See our separate guide on how to request an M-Pesa statement for full details.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-etims-small-business",
    title: "How to Register for eTIMS as a Small Business",
    excerpt: "KRA requires many businesses to issue electronic tax invoices with eTIMS. Here is what eTIMS is and how to get started on iTax.",
    category: "KRA & Tax",
    date: "2026-11-16",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What is eTIMS?",
        paragraphs: [
          "eTIMS is KRA's electronic Tax Invoice Management System. It lets a business create and send invoices that are recorded with KRA. It is part of the move to stop fake invoices and to make tax filing simpler.",
        ],
      },
      {
        heading: "Who should onboard",
        paragraphs: [
          "Businesses that invoice for goods and services are expected to onboard under KRA rules, and many need eTIMS compliance to get a Tax Compliance Certificate. Small businesses can use the free Online Portal or the mobile app, while larger businesses may link their billing system.",
        ],
      },
      {
        heading: "General steps",
        list: [
          "Log in to your business iTax account with your PIN and password.",
          "Open the eTIMS section and choose the onboarding option that fits your business.",
          "Confirm your business details, location and contact information.",
          "Choose the eTIMS channel: online portal, mobile app or integrated system.",
          "Log in to the eTIMS portal or app and create your first invoice to test it.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Keep your PIN, password and eTIMS login safe. Train whoever does your billing so every sale is invoiced. KRA updates eTIMS rules and deadlines, so confirm the current requirements on kra.go.ke or ask us for help.",
        ],
      },
    ],
  },
  {
    slug: "how-to-make-affidavit-kenya",
    title: "How to Make an Affidavit in Kenya",
    excerpt: "An affidavit is a written statement you swear is true. Learn what it is used for, what to write, and where to sign it in front of a Commissioner for Oaths.",
    category: "DCI & Police",
    date: "2026-11-15",
    readTime: "3 min read",
    accent: "from-navy-900 to-brand-700",
    sections: [
      {
        heading: "What an affidavit is used for",
        paragraphs: [
          "People use affidavits for name differences on certificates, lost documents, change of name, consent for a child to travel, and confirming facts in a legal matter. The statement is signed in front of a Commissioner for Oaths or a magistrate, so it has legal weight.",
        ],
      },
      {
        heading: "How to make one",
        list: [
          "Write the facts clearly, in short numbered paragraphs. Use full names, dates, ID numbers and places.",
          "Give the affidavit a title, for example Affidavit of Name Variation, and state who you are and your ID number.",
          "Include a declaration that the facts are true to the best of your knowledge.",
          "Print it and take it, with your original national ID, to a Commissioner for Oaths (usually a lawyer), a magistrate or another authorised officer.",
          "Sign it in their presence. They stamp and sign it. Keep a certified copy or two.",
        ],
      },
      {
        heading: "Important warnings",
        paragraphs: [
          "Never swear to something you know is false; that is a criminal offence. Do not sign before you reach the Commissioner for Oaths. If a bank, school or government office asked for the affidavit, ask them the exact wording they need before you print it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reprint-kra-pin-certificate",
    title: "How to Reprint Your KRA PIN Certificate on iTax",
    excerpt: "Lost your KRA PIN certificate? Download a fresh copy from iTax in a few clicks. Here is how.",
    category: "KRA & Tax",
    date: "2026-11-14",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Get a new copy on iTax",
        list: [
          "Log in to itax.kra.go.ke with your KRA PIN and password.",
          "Open the Services menu or your dashboard and choose Download PIN Certificate (Reprint).",
          "Choose the certificate and click download. The PDF saves to your phone or computer.",
          "Print it or send the PDF to the office that asked for it.",
        ],
      },
      {
        heading: "If the certificate shows old details",
        paragraphs: [
          "A reprinted certificate shows the details on your iTax profile. If your email, phone number, address or name is outdated, update your iTax details first, then download a new certificate. If the names differ from your national ID, contact KRA with your ID for a correction.",
        ],
      },
    ],
  },
  {
    slug: "how-to-update-kra-itax-details",
    title: "How to Update Your Email, Phone or Address on iTax",
    excerpt: "Changed your phone number or email? Update it on iTax so you keep receiving KRA codes and notices.",
    category: "KRA & Tax",
    date: "2026-11-13",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Steps on iTax",
        list: [
          "Log in to itax.kra.go.ke with your PIN and password.",
          "Open Registration, then Amend PIN Details (or Update Registration Details).",
          "Choose the details you want to change, such as email, phone number or address.",
          "Enter the new values, attach the document asked for if any, and submit.",
          "Check the new email or phone for a code and confirm the change.",
        ],
      },
      {
        heading: "If you cannot log in",
        paragraphs: [
          "When the old email or phone is dead, you cannot receive the codes. Visit a KRA service centre or Huduma Centre with your original national ID and KRA PIN. Staff will help you update the contact details.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-for-vat-kenya",
    title: "How to Register for VAT on iTax",
    excerpt: "Does your business need VAT registration? Here is who should register and how the application works on iTax.",
    category: "KRA & Tax",
    date: "2026-11-12",
    readTime: "3 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "Who should register",
        paragraphs: [
          "Businesses whose taxable sales pass the threshold set by KRA must register for VAT, and some businesses can register voluntarily. VAT registration adds duties: charge VAT on taxable sales, issue invoices, and file VAT returns every month, even when you made no sales. Check the current threshold on KRA before you apply.",
        ],
      },
      {
        heading: "Apply on iTax",
        list: [
          "Log in to iTax with your business PIN and password.",
          "Open Registration and choose Amend PIN Details to add VAT as an obligation.",
          "Select VAT registration and fill in the business details, turnover, bank details and premises information.",
          "Upload the documents asked for, such as bank statements, business registration certificate or lease.",
          "Submit and check the status. KRA may ask for more documents or an inspection.",
        ],
      },
      {
        heading: "After registration",
        paragraphs: [
          "Set up your invoicing on eTIMS and file your first VAT return by the 20th of the next month. Keep all receipts. If you are not sure your business is ready for the record keeping, ask us or a tax professional before you register.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-paye-return-itax",
    title: "How to File a PAYE Return on iTax",
    excerpt: "Employers must file a PAYE return every month. Here is how the return works on iTax and the mistakes to avoid.",
    category: "KRA & Tax",
    date: "2026-11-11",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What is PAYE?",
        paragraphs: [
          "PAYE (Pay As You Earn) is the tax employers deduct from employees' pay and send to KRA. Employers must file a monthly return by the 9th day of the following month, even in months when no salary was paid.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "The employer's KRA PIN and iTax password.",
          "Payroll records for the month showing each employee's gross pay, deductions and net pay.",
          "Each employee's KRA PIN.",
          "The PAYE return form for the period, generated on iTax.",
        ],
      },
      {
        heading: "File and pay",
        list: [
          "Log in to iTax, open Returns and choose PAYE.",
          "Choose the return period, generate the return form and fill in the payroll details accurately.",
          "Submit the return and pay the tax shown or use the payment slip to pay via the KRA Paybill.",
          "Download and keep the acknowledgment receipt for each month.",
        ],
      },
    ],
  },
  {
    slug: "how-to-request-kra-payment-plan",
    title: "How to Request a KRA Payment Plan When You Cannot Pay",
    excerpt: "Got a KRA demand and cannot pay at once? Learn the options for an installment plan, and what to do before you ask.",
    category: "KRA & Tax",
    date: "2026-11-10",
    readTime: "3 min read",
    accent: "from-navy-900 to-brand-800",
    sections: [
      {
        heading: "First, check what you owe",
        paragraphs: [
          "Log in to iTax and check your ledger and returns. Confirm the principal tax, penalties and interest. File any missing returns first, because KRA will not agree a plan while returns are outstanding.",
        ],
      },
      {
        heading: "Ask for a plan",
        list: [
          "Raise a request on iTax or contact KRA detailing the amount you owe and the reason you cannot pay it at once.",
          "Propose a realistic monthly amount that you can pay on time.",
          "Attach supporting documents such as bank statements or a cash flow plan if asked.",
          "If the plan is approved, keep the approval letter and pay every installment on time.",
        ],
      },
      {
        heading: "Avoid more penalties",
        paragraphs: [
          "Do not ignore KRA letters, because penalties and interest continue and enforcement can follow. Pay something if you can and show good faith. A tax consultant can help you present the request.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-tcc-validity",
    title: "How to Check if a KRA Tax Compliance Certificate Is Valid",
    excerpt: "Before you accept a TCC from a supplier or employer, verify it is genuine on KRA's certificate checker.",
    category: "KRA & Tax",
    date: "2026-11-09",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check it online",
        list: [
          "Open the KRA iTax portal and look for the Certificate Checker link.",
          "Enter the TCC number and the PIN or details requested.",
          "Check that the name and PIN match the organisation or person you are dealing with.",
          "Check the issue date and expiry. A TCC is valid for 12 months.",
        ],
      },
      {
        heading: "If it does not show as valid",
        paragraphs: [
          "Ask the holder for a fresh certificate or contact KRA. A certificate that is expired or cancelled should not be accepted. For tenders, keep a printout or PDF of the check for your records.",
        ],
      },
    ],
  },
  {
    slug: "how-to-replace-lost-driving-licence",
    title: "How to Replace a Lost or Damaged Driving Licence on NTSA",
    excerpt: "Lost your smart driving licence? Apply for a duplicate on the NTSA portal, pay the fee and collect a new card.",
    category: "NTSA & Vehicles",
    date: "2026-11-08",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Report the loss",
        paragraphs: [
          "Report the loss at a police station and get a police abstract. It helps if someone uses your licence details. Keep the abstract and your ID number safe.",
        ],
      },
      {
        heading: "Apply for a duplicate",
        list: [
          "Log in to eCitizen and open the NTSA Service Portal (New).",
          "Go to Driving Licence services and choose Duplicate Driving Licence.",
          "Confirm your details, classes and the reason for the application.",
          "Pay the fee shown and keep the receipt.",
          "Wait for the SMS and collect the new card from the centre with your original national ID.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-lost-phone-kenya",
    title: "How to Report a Lost or Stolen Phone in Kenya",
    excerpt: "Stolen phone? Act fast: block your SIM, report to police, protect your M-Pesa and bank apps. Here is the checklist.",
    category: "M-Pesa & Money",
    date: "2026-11-07",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Step 1: Block your SIM and M-Pesa",
        paragraphs: [
          "Call your mobile operator at once and ask for the SIM to be blocked and replaced. For Safaricom, call 100 or visit a Safaricom shop with your ID. Ask for M-Pesa to be frozen on the line until you get a new SIM. If you use M-Pesa app, log out on all devices or change your M-Pesa PIN.",
        ],
      },
      {
        heading: "Step 2: Report to the police",
        list: [
          "Go to the nearest police station and report the loss or theft.",
          "Get the OB number and a police abstract for your records and insurance.",
          "If you know the phone's IMEI number, give it to the police. The box or a previous dial code may have it.",
        ],
      },
      {
        heading: "Step 3: Protect your accounts",
        paragraphs: [
          "Change passwords for email, banking and social media from a new device. Turn on two-factor authentication. Ask your bank to freeze or watch your account if mobile banking was on the phone. Tell family and friends on WhatsApp if someone may use your old number.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-burial-permit-kenya",
    title: "How to Get a Burial Permit in Kenya",
    excerpt: "A burial permit is needed before burial or cremation. Here is who issues it, what to carry and what to do if a death happens at home.",
    category: "eCitizen",
    date: "2026-11-06",
    readTime: "3 min read",
    accent: "from-navy-900 to-brand-700",
    sections: [
      {
        heading: "Who issues a burial permit",
        paragraphs: [
          "A burial permit is issued by a medical officer of health or a registrar in the area where the death happened. Hospitals issue the permit or the notification when a death occurs there. For a death at home, a medical officer or health worker confirms the death, and the permit is issued by the health office or assistant county commissioner.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "The deceased's national ID and birth certificate if available.",
          "A medical report or hospital discharge record showing the cause of death.",
          "The applicant's national ID and proof of relationship.",
          "For a death by accident or violence, the police and post-mortem documents.",
        ],
      },
      {
        heading: "After a burial",
        paragraphs: [
          "Apply for the death certificate on eCitizen using the burial permit and medical documents. Keep several certified copies of the death certificate for the estate and insurance processes.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-marriage-certificate-kenya",
    title: "How to Register a Civil Marriage and Get a Certificate",
    excerpt: "Getting married at the Registrar's office? Here is how the notice, ceremony and certificate work, and the documents you need.",
    category: "eCitizen",
    date: "2026-11-05",
    readTime: "4 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Before the wedding",
        paragraphs: [
          "A civil marriage is conducted by the Registrar of Marriages. You give notice to the registrar in the district where you will marry, usually at least 21 days before the wedding. Both parties must be 21 years or older, or have parental consent if younger under the rules.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "National IDs, birth certificates and passport photos for both parties.",
          "Death certificate or divorce decree for anyone previously married.",
          "Two witnesses with their national IDs.",
          "The notice fee and ceremony fee shown at the registrar's office.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Visit the Registrar of Marriages office with your partner and give notice.",
          "Pay the fee and book the ceremony date after the notice period.",
          "Attend the ceremony with two witnesses before the Registrar.",
          "Sign the marriage register and collect your marriage certificate.",
        ],
      },
      {
        heading: "After the wedding",
        paragraphs: [
          "Many couples apply for a certified copy at the registrar later. If you change your name, an affidavit plus the marriage certificate helps update your ID, passport, KRA and bank records. Requirements differ for Christian, Islamic, customary and Hindu marriages.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-co-ke-domain",
    title: "How to Register a .co.ke Domain Name in Kenya",
    excerpt: "A .co.ke domain tells customers you are local. Here is how domain registration works, what it costs and what to check before you buy.",
    category: "Business",
    date: "2026-11-04",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "How .co.ke domains work",
        paragraphs: [
          "The .ke registry is managed by KeNIC. You buy a domain through an accredited registrar, not directly from KeNIC. For .co.ke, you usually need a business registration certificate or ID and KRA PIN, depending on the registrar. Prices start from around KES 1,000 a year.",
        ],
      },
      {
        heading: "Steps to register",
        list: [
          "Choose a short name that is easy to say and type. Avoid hyphens and numbers.",
          "Check availability on a registrar's website.",
          "Create an account in the name of the business owner or company. Use an email you control.",
          "Enter the registration details and upload the documents asked for.",
          "Pay the annual fee and confirm the domain is active in the WHOIS records.",
        ],
      },
      {
        heading: "Keep control of it",
        paragraphs: [
          "Make sure the domain is registered in your name or your company's name, with your email. Keep the registrar login details. Renew before it expires, because someone else can buy it the moment it lapses. Topaz Digital can register and renew .co.ke domains for you and connect them to your website.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-web-hosting-kenya",
    title: "How to Choose Web Hosting for a Kenyan Business",
    excerpt: "Cheap hosting can cost you customers. Learn what to check: speed, backups, SSL, support and the total yearly cost.",
    category: "Business",
    date: "2026-11-03",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What hosting does",
        paragraphs: [
          "Hosting is the space and server where your website files live. A slow or unreliable host makes your website load slowly, which can lose customers and hurt your Google ranking.",
        ],
      },
      {
        heading: "What to check before you pay",
        list: [
          "Free SSL certificate so your site runs on https and shows the padlock.",
          "Daily or weekly backups, and how easy it is to restore them.",
          "Server speed and location, and whether the plan fits your traffic.",
          "Email accounts and whether the host sets up SPF and DKIM.",
          "Storage and monthly bandwidth limits. Watch for low prices that double on renewal.",
          "Local support you can reach by phone or WhatsApp when the site is down.",
        ],
      },
      {
        heading: "Shared hosting or VPS",
        paragraphs: [
          "Most small business sites run well on shared hosting. Choose VPS when your site is busy, runs an online store or needs custom software. Ask for the total yearly cost, including the domain and SSL, before you pay.",
        ],
      },
    ],
  },
  {
    slug: "how-to-spot-mpesa-scam",
    title: "How to Spot an M-Pesa Scam (and Protect Your Money)",
    excerpt: "Never share your PIN, never approve a prompt you did not expect, and check the name on Lipa na M-Pesa. Learn the common tricks.",
    category: "M-Pesa & Money",
    date: "2026-11-02",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "The rules that protect you",
        list: [
          "Your M-Pesa PIN is secret. No Safaricom agent, police officer or buyer needs it.",
          "Read any M-Pesa prompt on your phone before you enter your PIN. If you did not expect it, cancel it.",
          "A payment confirmation SMS is not the same as money in your account. Check your M-Pesa balance or statement.",
          "For Lipa na M-Pesa, check the business name shown on the screen before you pay.",
        ],
      },
      {
        heading: "Common tricks",
        paragraphs: [
          "A buyer who claims they sent money and sends you a fake SMS or screenshot. A caller who says you won a prize or have a refund and asks you to dial a code. A seller who asks you to send money to a personal number instead of the official Paybill. A person who asks to 'confirm' your line and sends a prompt to your phone.",
        ],
      },
      {
        heading: "If you fall victim",
        paragraphs: [
          "Call Safaricom on 100 as fast as you can, change your PIN and ask about a reversal. Report the case at the nearest police station and keep the messages, numbers and transaction codes. Reporting fast gives the best chance of stopping the money.",
        ],
      },
    ],
  },
  {
    slug: "how-to-accept-mpesa-on-website",
    title: "How to Accept M-Pesa Payments on Your Website",
    excerpt: "Want customers to pay with M-Pesa on your site? Compare STK push, Paybill and manual till payments, and learn what you need to set up.",
    category: "Business",
    date: "2026-11-01",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What your customer sees",
        paragraphs: [
          "The best checkout sends an M-Pesa prompt straight to the customer's phone after they place an order. The customer enters the PIN, and your site confirms the payment and order automatically. This is called an STK push, and it is what the Topaz Digital shop uses.",
        ],
      },
      {
        heading: "What you need to set up",
        list: [
          "A business till or paybill, or an account with a payment provider that gives you one.",
          "A payment provider account such as PayHero, which connects your till to the website.",
          "API credentials (username, password and channel ID) stored on your server, never in the website code customers can see.",
          "A callback URL on your site so the provider can tell you when a payment succeeds.",
          "A server that checks the payment status with the provider before marking an order as paid.",
        ],
      },
      {
        heading: "Keeping it safe",
        paragraphs: [
          "Do not mark orders as paid from a callback alone. Always confirm the final status and the M-Pesa receipt with the provider. Use HTTPS on your site. Test with small amounts before launch, and keep the payment credentials out of the public code. We build M-Pesa checkout for our clients and can set it up on your store.",
        ],
      },
    ],
  },
  {
    slug: "how-to-recover-hacked-facebook-account",
    title: "How to Recover a Hacked Facebook or Instagram Account",
    excerpt: "Locked out of your business page? Follow the official recovery steps, gather proof and secure your email before you try again.",
    category: "Business",
    date: "2026-10-31",
    readTime: "4 min read",
    accent: "from-navy-900 to-brand-800",
    sections: [
      {
        heading: "First secure your email",
        paragraphs: [
          "Most account takeovers start with the email. Change your email password from a device you trust, turn on two-factor authentication and check that no unknown phone number or forwarding rule was added. If you cannot get into the email, recover it first.",
        ],
      },
      {
        heading: "Use the official recovery route",
        list: [
          "On the login screen, tap Forgot password and choose the email or phone that was on the account.",
          "If the hacker changed them, choose Try another way or No longer have access to these.",
          "Follow the identity check and upload your ID when asked.",
          "Use the Facebook or Instagram help centre to report a hacked account or hacked business page.",
          "Ask friends to report the fake posts or messages sent from the account.",
        ],
      },
      {
        heading: "After you get back in",
        paragraphs: [
          "Remove unknown devices, change the password again, turn on two-factor authentication and check the page admins. Do not pay random people on WhatsApp who promise to hack the account back, because many of them are scammers too.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-google-business-profile",
    title: "How to Set Up a Google Business Profile for Your Shop",
    excerpt: "Help local customers find your shop on Google Maps and Search. Here is how to create, verify and improve your business profile.",
    category: "Business",
    date: "2026-10-30",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "When someone searches for a service near me, Google shows a map with local businesses. A complete Google Business Profile can bring calls, direction requests and shop visits without paying for ads.",
        ],
      },
      {
        heading: "Create your profile",
        list: [
          "Open business.google.com and sign in with a Google account you own.",
          "Enter your business name exactly as customers know it, then choose the category that fits best.",
          "Add your location, or set a service area if you go to customers.",
          "Enter your phone number, website and opening hours.",
          "Verify the business using the method Google offers, such as a video or postcard.",
        ],
      },
      {
        heading: "Make it work",
        paragraphs: [
          "Add real photos of your shop, team and work. Ask happy customers for reviews and reply to every review politely. Post updates and keep your hours correct on holidays. Do not stuff keywords into your business name, because Google may suspend the profile.",
        ],
      },
    ],
  },
  {
    slug: "how-to-back-up-business-data",
    title: "How to Back Up Your Business Data (Simple 3-2-1 Rule)",
    excerpt: "Lost phone or stolen laptop can wipe your customer records and accounts. Use a simple backup plan so one failure does not close your business.",
    category: "Business",
    date: "2026-10-29",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "The 3-2-1 rule",
        paragraphs: [
          "Keep at least three copies of important data, on two different types of storage, and one copy off-site or in the cloud. For a small shop that can mean your laptop, an external drive and cloud storage.",
        ],
      },
      {
        heading: "What to back up",
        list: [
          "Customer and supplier records, invoices and receipts.",
          "Accounting files and M-Pesa statements.",
          "Business registration, KRA and licence documents.",
          "Photos, product lists and website files or database.",
          "Contacts and important emails.",
        ],
      },
      {
        heading: "Make it a habit",
        paragraphs: [
          "Put backups on a weekly schedule and check once a month that you can open a restored file. Use a strong password and two-factor authentication on the cloud account. For a website, ask your host about automatic daily backups and keep an off-site copy too. We help businesses set up website backups and care plans.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-first-national-id-kenya",
    title: "How to Apply for Your First National ID in Kenya",
    excerpt: "Turning 18 means you can now apply for a national ID. Here is what to prepare and how the eCitizen process works.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Who can apply",
        paragraphs: [
          "Any Kenyan citizen who is at least 18 years old can apply for a first national ID. The card is issued by the National Registration Bureau under the Ministry of Interior. You must apply in your own name and use your own documents. Do not pay anyone to fast-track the application.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "Your original birth certificate or a birth notification.",
          "Copies of your parents' national IDs or other proof of their citizenship.",
          "A phone number registered in your own name.",
          "Your parents or a guardian may be asked to confirm your details.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to your eCitizen account at ecitizen.go.ke.",
          "Open the National Registration Bureau service and choose the first ID application.",
          "Fill in your personal details exactly as they appear on your birth certificate.",
          "Choose a registration office or Huduma Centre near you and book an appointment.",
          "Pay the fee shown, if any, and download the appointment slip.",
        ],
      },
      {
        heading: "At the registration office",
        paragraphs: [
          "Carry your original documents and the appointment slip. Officers will take your fingerprints and photo and check your details. Keep the waiting slip they give you. You will get an SMS when the ID is ready, then you collect it at the office you chose with the waiting slip and your birth certificate.",
        ],
      },
      {
        heading: "If your details are wrong",
        paragraphs: [
          "Check the spelling of your name and your date of birth on the waiting slip before you leave. If something is wrong, tell the officer at once. Fixing an error later takes longer and may need a sworn affidavit. We help with eCitizen applications and affidavit drafting at our cyber desk.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-duplicate-birth-certificate-kenya",
    title: "How to Replace a Lost or Damaged Birth Certificate in Kenya",
    excerpt: "A lost birth certificate can block school admission, ID application and passport services. Here is how to get a duplicate.",
    category: "eCitizen",
    date: "2026-12-18",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "When to apply for a duplicate",
        paragraphs: [
          "The Civil Registration Services office issues birth certificates. Apply for a duplicate if your certificate is lost, stolen, torn or unreadable. If the birth was never registered at all, you need late registration instead, which needs more proof.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to your eCitizen account and open Civil Registration Services.",
          "Choose the service for a duplicate or replacement birth certificate.",
          "Enter the details of the person named on the certificate, including the entry number if you know it.",
          "Pay the fee shown and book an appointment at a registrar or Huduma Centre.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "The appointment slip and proof of payment.",
          "Your national ID, or the parent's ID if the certificate is for a child.",
          "A police abstract if the certificate was stolen or lost.",
          "Any old copy, photo or record that shows the entry number.",
        ],
      },
      {
        heading: "Late registration",
        paragraphs: [
          "If there is no record of the birth at all, the office will ask for proof such as a birth notification, a baptism card, school records, a clinic card or affidavits from relatives. Each case is reviewed before the birth is entered in the register. Start early because late registration can take time.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-dependants-sha",
    title: "How to Add Dependants to Your SHA Account",
    excerpt: "Your spouse and children need their own cover under the Social Health Authority. Here is how to declare them on SHA.",
    category: "Health & SHA",
    date: "2026-12-17",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why dependants matter",
        paragraphs: [
          "The Social Health Authority (SHA) replaced NHIF. Your household is covered when you register and declare your dependants. A dependant who is not declared may be asked to pay or register separately when they visit a hospital.",
        ],
      },
      {
        heading: "Who you can declare",
        list: [
          "A spouse or spouses, as allowed under the law.",
          "Children below 18 years.",
          "Children above 18 who are in school or have a disability, with supporting documents.",
          "Other dependants as allowed by SHA rules, with proof of dependency.",
        ],
      },
      {
        heading: "Steps to add a dependant",
        list: [
          "Log in to your SHA account at sha.go.ke or use the USSD service shown on the SHA website.",
          "Open the dependants section and choose to add a dependant.",
          "Enter the dependant's name, ID or birth certificate number and date of birth.",
          "Upload the birth certificate or marriage certificate and any other proof asked for.",
          "Submit and check later that the dependant shows as active.",
        ],
      },
      {
        heading: "Keep contributions current",
        paragraphs: [
          "Cover depends on your contributions being up to date. Employees pay through their employer. Self-employed and informal sector members pay through the SHA payment channels shown on the portal. Keep your payment receipts and check your statement if a hospital says your cover is not active.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-rental-income-tax-kenya",
    title: "How to Declare Rental Income Tax on iTax",
    excerpt: "Renting out a house or shop in Kenya is taxable income. Here is how landlords register and file rental income returns.",
    category: "KRA & Tax",
    date: "2026-12-16",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Who pays rental income tax",
        paragraphs: [
          "If you earn rent from a house, apartment, shop, office or land, you must declare that income to KRA. Residential rental income is taxed at a flat rate on the gross rent up to the yearly limit set by KRA. Rent above that limit and commercial rent are taxed as normal business income. Check the current rates on the KRA website before you file.",
        ],
      },
      {
        heading: "Register the rental income on iTax",
        list: [
          "Log in to iTax with your KRA PIN and password.",
          "Add the rental income business activity under your PIN if it is not there.",
          "Keep a simple record of rent received each month and the tenant's name.",
          "Keep receipts for expenses you are allowed to claim, such as repairs and levies.",
        ],
      },
      {
        heading: "File and pay",
        list: [
          "Open the rental income return on iTax and select the correct period.",
          "Enter the gross rent received and any allowed deductions.",
          "Submit the return and generate the payment slip.",
          "Pay through the iTax Paybill or the bank channel shown on the slip before the due date.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not confuse rental income with the nil return. If you earn rent, a nil return is wrong and can lead to penalties later. Keep the E-slips and payment receipts in a folder for at least five years. If you also have a salary or business, declare all your income sources in the same PIN.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-with-nssf-employer",
    title: "How to Register as an Employer with NSSF and Remit Contributions",
    excerpt: "If you employ staff in Kenya, NSSF registration is the law. Here is how to register your business and your employees.",
    category: "Business",
    date: "2026-12-15",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Who must register",
        paragraphs: [
          "Every employer in Kenya must register with the National Social Security Fund (NSSF). This includes shops, salons, restaurants, schools, NGOs, companies and households that employ workers on a permanent basis. You register the business as an employer, then each employee is registered under your employer number.",
        ],
      },
      {
        heading: "Register the employer",
        list: [
          "Go to the NSSF website and create an employer account.",
          "Fill in the business details and attach your certificate of registration or business permit.",
          "Add your KRA PIN and contact details.",
          "Submit and keep the employer number NSSF gives you.",
        ],
      },
      {
        heading: "Register your employees",
        list: [
          "Collect each employee's national ID, KRA PIN and phone number.",
          "Add each employee to your NSSF employer portal.",
          "Deduct the employee share from wages and add the employer share as set by the current NSSF rates.",
          "File the monthly contribution schedule and pay through the NSSF payment channels by the due date.",
        ],
      },
      {
        heading: "Stay compliant",
        paragraphs: [
          "Late or missing NSSF payments attract penalties. Keep payslips and payment receipts, because KRA and NSSF may ask for them during audits. An employer who fails to register or remit can be prosecuted. If your staff numbers grow, update the records so every worker is covered.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-company-annual-returns-kenya",
    title: "How to File Company Annual Returns in Kenya",
    excerpt: "Every registered company must file annual returns with the Registrar of Companies. Here is the process on eCitizen.",
    category: "Business",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What an annual return is",
        paragraphs: [
          "An annual return is a short update to the Registrar of Companies about the state of your company, such as directors, shareholders and share capital. It is not the same as a KRA tax return. Both are required, and missing annual returns can lead to penalties and problems when you apply for tenders or loans.",
        ],
      },
      {
        heading: "When to file",
        paragraphs: [
          "A private company files one return each year, within the period allowed after its incorporation anniversary. The exact due date is shown on the Business Registration Service portal. File early and keep the acknowledgement slip so you can prove compliance.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Choose the annual return service and select your company.",
          "Check the directors, shareholders and share capital shown and correct anything that is out of date.",
          "Submit the return and pay the fee shown.",
          "Download the acknowledgement and the updated CR12 where available.",
        ],
      },
      {
        heading: "If changes happened during the year",
        paragraphs: [
          "If a director resigned, a new shareholder joined or the company moved, file the change of particulars first, then file the annual return with the new details. Asking someone to file on your behalf is fine, but keep your eCitizen login private and never share the OTP code.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-company-directors-kenya",
    title: "How to Change Company Directors or Shareholders in Kenya",
    excerpt: "Adding or removing a director is a formal process. Learn how to update your company records on the Business Registration Service.",
    category: "Business",
    date: "2026-12-13",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "When you must file a change",
        paragraphs: [
          "Any change of directors, company secretary or shareholders must be reported to the Registrar of Companies. The company should file the change within the time allowed by law, which is usually 14 days after the change. Filing late can attract penalties and may delay bank or tender applications.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "The new director's national ID, KRA PIN and passport photo.",
          "A signed consent letter from the new director to act.",
          "Minutes of the board or members' meeting approving the change.",
          "Updated share transfer documents if shares also changed hands.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Open the change of company particulars service for your company.",
          "Select the change of directors or shareholders and fill in the new details.",
          "Upload the supporting documents and pay the fee shown.",
          "Download the updated CR12 and keep it with your company records.",
        ],
      },
      {
        heading: "Watch out for this",
        paragraphs: [
          "Share transfers may require stamp duty at KRA before they are accepted. Keep the updated register of members and the CR12 in the company file. Banks and county offices often ask for a CR12 that is less than six months old, so file changes right away instead of waiting.",
        ],
      },
    ],
  },
  {
    slug: "how-to-close-company-kenya",
    title: "How to Close or Deregister a Company in Kenya",
    excerpt: "A company that has stopped trading still has legal duties. Here is how to close it properly so penalties do not follow you.",
    category: "Business",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Do not just walk away",
        paragraphs: [
          "A company exists in law until the Registrar removes it from the register. If you stop trading and do nothing, annual returns and tax filings keep piling up, and the directors can be listed for penalties. Closing properly protects the directors.",
        ],
      },
      {
        heading: "Conditions before you apply",
        list: [
          "The company has stopped trading and has no assets left to sell.",
          "It has no debts, or the creditors have agreed in writing.",
          "All KRA tax returns are filed and tax is paid or cleared.",
          "The members have passed a resolution to close the company.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Choose the deregistration or strike-off service for your company.",
          "Fill in the details and upload the resolution and supporting documents.",
          "Pay the fee shown and follow the application status on eCitizen.",
          "Respond quickly if the Registrar asks for more proof or a correction.",
        ],
      },
      {
        heading: "Wrap up your tax account",
        paragraphs: [
          "Tell KRA that the company has ceased business. Keep copies of final returns, receipts and the deregistration confirmation. If you have employees, pay final dues and NSSF contributions. Keep the records for at least five years in case KRA asks questions later.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-trademark-kenya",
    title: "How to Register a Trademark in Kenya with KIPI",
    excerpt: "Your brand name and logo can be protected by law. Here is how trademark registration works at the Kenya Industrial Property Institute.",
    category: "Business",
    date: "2026-12-11",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What a trademark protects",
        paragraphs: [
          "A trademark protects a sign that identifies your goods or services, such as a brand name, logo, slogan or label. Registration with the Kenya Industrial Property Institute (KIPI) gives you the right to stop others from using a similar mark for similar goods. The protection lasts ten years and can be renewed.",
        ],
      },
      {
        heading: "Search first",
        paragraphs: [
          "Before you print labels or signboards, search the KIPI records to check that no one already owns a similar mark. You can search at the KIPI offices in Nairobi or through the online filing system. Choose the correct class of goods or services, because similar names can exist in different classes.",
        ],
      },
      {
        heading: "Steps to file",
        list: [
          "Prepare a clear copy of your mark, and your name, ID or company registration and KRA PIN.",
          "Open an account on the KIPI online filing system and fill in the application form.",
          "Select the class or classes for your goods or services and list the items.",
          "Pay the application fee shown and submit the form.",
          "Answer any queries from the examiner, wait for the opposition period and then collect the registration certificate.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Do not use a name that only describes the product, such as best shoes, because such marks are hard to protect. Keep your logo files, receipts and first-use dates safe. A registered trademark adds value to your business and is useful if you want to sell online or supply supermarkets.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-copyright-kenya",
    title: "How to Register Copyright for Your Work in Kenya",
    excerpt: "Writers, musicians, artists and developers can register their original work with KECOBO. Here is how the process works.",
    category: "Business",
    date: "2026-12-10",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Your work is protected from creation",
        paragraphs: [
          "Copyright protects original works such as books, songs, photos, paintings, films, software and website content. The right starts the moment you create and record the work. Registration with the Kenya Copyright Board (KECOBO) is not compulsory, but it gives you strong proof of ownership if someone copies your work.",
        ],
      },
      {
        heading: "What you can register",
        list: [
          "Books, articles, poems and training manuals.",
          "Music recordings and sound recordings.",
          "Photos, artwork and graphic designs.",
          "Films, videos and audiovisual works.",
          "Computer programs and website content.",
        ],
      },
      {
        heading: "Steps to register",
        list: [
          "Get the application form from KECOBO offices or its website.",
          "Fill in your details, the title of the work and the date it was created.",
          "Attach copies of the work in the format KECOBO asks for.",
          "Pay the registration fee shown and submit the form.",
          "Keep the certificate and the original files, drafts and dates in a safe place.",
        ],
      },
      {
        heading: "If someone copies your work",
        paragraphs: [
          "Collect proof such as screenshots, links and dates of first use. Send the copier a notice asking them to stop and take down the content. If they refuse, KECOBO can help with a complaint, and you can seek legal advice. Registration makes it easier to defend your rights.",
        ],
      },
    ],
  },
  {
    slug: "how-to-replace-lost-kcse-certificate",
    title: "How to Replace a Lost or Damaged KCSE Certificate",
    excerpt: "A lost KCSE certificate can be replaced by KNEC. Here is what to prepare and how to apply for a duplicate.",
    category: "Education & Funding",
    date: "2026-12-09",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "KNEC issues duplicates",
        paragraphs: [
          "The Kenya National Examinations Council (KNEC) can issue a replacement certificate if your KCSE certificate is lost, stolen or damaged. The duplicate looks different from the original and shows it is a replacement, but employers, colleges and loan offices accept it.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "A written application letter to the Chief Executive Officer of KNEC explaining what happened.",
          "A police abstract if the certificate was lost or stolen.",
          "A copy of your national ID or birth certificate.",
          "Your index number, year of exam and school details, if you remember them.",
          "The damaged certificate, if you still have it.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Visit the KNEC offices or use the KNEC online services portal shown on knec.ac.ke.",
          "Fill in the request for a duplicate certificate and attach your documents.",
          "Pay the fee shown and keep the receipt.",
          "Keep the acknowledgement slip so you can follow up on the application.",
        ],
      },
      {
        heading: "Avoid shortcuts",
        paragraphs: [
          "Do not pay people who promise a fake certificate. KNEC checks every application against its records. Start the process early, because the replacement can take weeks or months and many colleges and jobs need the certificate.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-helb-loan-balance",
    title: "How to Check Your HELB Loan Balance and Status Online",
    excerpt: "Need to know how much HELB you have received or how much you owe? Here is how to check your loan on the HELB portal.",
    category: "Education & Funding",
    date: "2026-12-08",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Create or open your portal account",
        paragraphs: [
          "The Higher Education Loans Board (HELB) keeps your loan records on its student portal at helb.co.ke. Use your national ID number and your registered phone number. If you never created an account, register with your ID, phone number and email address. New funding applications are now handled through the Higher Education Financing portal on eCitizen.",
        ],
      },
      {
        heading: "Check your balance",
        list: [
          "Log in to the HELB student portal or open the HELB mobile app.",
          "Open the loan status or statement section.",
          "Check the amount disbursed, the current balance and any outstanding loan.",
          "Download or screenshot the statement for your records.",
        ],
      },
      {
        heading: "If you forgot your password",
        paragraphs: [
          "Use the forgot password link on the portal. The reset code goes to the phone number or email on your HELB record. If you changed your number, visit a HELB office or contact HELB support with your ID to update it. Do not share your portal password with anyone.",
        ],
      },
      {
        heading: "Repaying your loan",
        paragraphs: [
          "Once you are employed or earning income, you should repay through the HELB repayment channels, including the HELB portal, bank or mobile money. Check your balance after each payment. If you are not sure about your record, request a statement from HELB and keep the acknowledgement.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-mpesa-balance",
    title: "How to Check Your M-Pesa Balance",
    excerpt: "Checking your M-Pesa balance is free and takes a few seconds. Here are the simple ways to do it.",
    category: "M-Pesa & Money",
    date: "2026-12-07",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Using the SIM menu",
        list: [
          "Dial *334# on your Safaricom line.",
          "Choose the M-Pesa menu and enter your M-Pesa PIN.",
          "Select Check Balance.",
          "Read the SMS that shows your balance.",
        ],
      },
      {
        heading: "Using the app",
        paragraphs: [
          "Open the M-Pesa app on your phone, log in with your number, and tap the balance button. The app shows your balance and lets you see recent transactions. Never let anyone else use your app or see your PIN.",
        ],
      },
      {
        heading: "If you suspect a wrong balance",
        paragraphs: [
          "Compare the balance with your SMS transaction history. If a transaction is missing or wrong, do not share your PIN with anyone who calls you. Call Safaricom customer care on 100 or visit a Safaricom shop with your ID and the affected records.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reverse-wrong-mpesa-transfer",
    title: "Sent M-Pesa to the Wrong Number? Here Is What to Do",
    excerpt: "M-Pesa sends cannot be cancelled from your phone. Here are the right steps to try to get your money back.",
    category: "M-Pesa & Money",
    date: "2026-12-06",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "There is no cancel button",
        paragraphs: [
          "Once you enter your PIN and confirm an M-Pesa send, the money goes straight to the other line. You cannot cancel it from your phone. Act fast and stay polite, because the receiver must agree to send the money back.",
        ],
      },
      {
        heading: "Call the receiver first",
        list: [
          "Call the wrong number and explain what happened.",
          "Ask the receiver to send the money back and give your name and number.",
          "Do not send more money or a fee to get your money back.",
          "Keep the SMS and a screenshot of the transaction.",
        ],
      },
      {
        heading: "Report to Safaricom",
        paragraphs: [
          "If the receiver refuses or cannot be reached, call Safaricom customer care on 100. Give the transaction code, amount, date and the two phone numbers. Safaricom can contact the other line, but it cannot force someone to return money.",
        ],
      },
      {
        heading: "When it is a scam",
        paragraphs: [
          "If the number belongs to a seller who disappeared, report the case at your nearest police station or DCI office and get a police abstract. You can also report to the Communications Authority and Safaricom fraud desk. In future, confirm the number and name on the screen before you enter your PIN.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-mpesa-buy-goods",
    title: "How to Pay a Till Number with M-Pesa Buy Goods",
    excerpt: "Most shops, clinics and online sellers take M-Pesa through a till number. Here is how to pay with Buy Goods safely.",
    category: "M-Pesa & Money",
    date: "2026-12-05",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What Buy Goods means",
        paragraphs: [
          "Buy Goods is the M-Pesa option for paying a till number or a store, such as a supermarket, chemist, restaurant or online shop. Do not use Send Money if the seller gave you a till number, because Send Money goes to a person instead of the business.",
        ],
      },
      {
        heading: "Steps to pay",
        list: [
          "Dial *334# on your Safaricom line.",
          "Choose M-Pesa and enter your PIN.",
          "Select Lipa na M-Pesa, then Buy Goods and Services.",
          "Enter the till number and the amount the seller gave you.",
          "Check the business name on the screen, then confirm with your PIN.",
          "Wait for the SMS and show the receipt to the seller.",
        ],
      },
      {
        heading: "Check before you confirm",
        paragraphs: [
          "Always read the business name shown before you enter your PIN. If the name does not match the shop or seller, stop and check the till number. Online sellers should give you the till number on their website or official page, not just in a private message from a new account.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-for-mpesa",
    title: "How to Register for M-Pesa on Your Safaricom Line",
    excerpt: "New line or new to M-Pesa? Here is how to activate M-Pesa and keep your account in your own name.",
    category: "M-Pesa & Money",
    date: "2026-12-04",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What you need",
        list: [
          "A Safaricom SIM card registered in your own name.",
          "Your original national ID or passport.",
          "The phone where the SIM is inserted.",
        ],
      },
      {
        heading: "How to activate",
        paragraphs: [
          "Visit a Safaricom shop or an authorised M-Pesa agent with your ID and phone. The staff will confirm that the line is registered in your name, activate M-Pesa and help you set your PIN. You can also check your line status from the Safaricom app. Choose a PIN that is hard to guess, and never write it where others can see it.",
        ],
      },
      {
        heading: "If the line is in someone else's name",
        paragraphs: [
          "M-Pesa must be in your own name for your safety. If the line was registered by a relative or an agent, visit a Safaricom shop with your ID to change the registration to your name. Avoid buying already-registered lines from strangers, because the original owner may be able to recover it.",
        ],
      },
      {
        heading: "Stay safe",
        paragraphs: [
          "Safaricom staff will never ask for your M-Pesa PIN. Do not share your PIN, OTP code or SIM card with anyone. If your phone is lost, call Safaricom on 100 at once to block the line and your M-Pesa account.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-whatsapp-business",
    title: "How to Set Up WhatsApp Business for Your Shop",
    excerpt: "Most Kenyan customers order on WhatsApp. Use the free WhatsApp Business app to look professional and reply faster.",
    category: "Web & Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why use WhatsApp Business",
        paragraphs: [
          "WhatsApp Business is a free app from WhatsApp for businesses. It lets you show your business name, address, opening hours and catalog on your profile. It also gives you quick replies and labels, so you can answer many customers without retyping the same message.",
        ],
      },
      {
        heading: "Set up your profile",
        list: [
          "Download WhatsApp Business from the Google Play Store or App Store.",
          "Register with a phone number you use for business, and verify the code.",
          "Enter your business name, category, address, opening hours and a short description.",
          "Add a clear profile photo or logo and a link to your website.",
        ],
      },
      {
        heading: "Add your catalog and replies",
        paragraphs: [
          "Add your main products with clear photos and prices in the catalog. Set a greeting message and an away message for hours when you are closed. Create quick replies for common questions like price, delivery and location. Use labels to mark new orders, paid orders and delivered orders.",
        ],
      },
      {
        heading: "Grow with it",
        paragraphs: [
          "Put your WhatsApp link on your website, Google Business Profile, Facebook and Instagram. Keep the phone that holds the business number in a safe place, and back up your chats. If you need a website or online shop that connects to your WhatsApp orders, talk to us for a quote.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-professional-business-email",
    title: "How to Create a Professional Business Email (you@yourbusiness.co.ke)",
    excerpt: "Using a Gmail address for business looks small. Here is how to set up a branded email on your own domain.",
    category: "Web & Business",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why a branded email matters",
        paragraphs: [
          "An address like info@yourbusiness.co.ke shows customers that you are serious and helps them trust your invoices and quotes. Free email addresses get blocked more often and are easier for scammers to copy. You need a domain name and an email service to create branded addresses.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "A domain name, for example yourbusiness.co.ke.",
          "A mailbox plan from your web host, or a service like Google Workspace or Microsoft 365.",
          "Access to your domain DNS settings from your registrar or host.",
        ],
      },
      {
        heading: "Set it up",
        list: [
          "Create the mailbox in your hosting or email control panel, for example info@yourbusiness.co.ke.",
          "Add the DNS records your email provider gives you, such as MX, SPF and DKIM, so mail is delivered and not marked as spam.",
          "Set a strong password and turn on two-factor authentication.",
          "Add the account to your phone and computer using the incoming and outgoing server details from your provider.",
          "Send a test email to a Gmail address and reply to check that both directions work.",
        ],
      },
      {
        heading: "Use it well",
        paragraphs: [
          "Use one address for the owner and shared addresses like info@ and sales@ for the team. Include your phone number, website and physical address in your signature. Check your email daily during working hours so customers get quick replies.",
        ],
      },
    ],
  },
  {
    slug: "how-to-secure-wordpress-website",
    title: "How to Secure Your WordPress Website from Hackers",
    excerpt: "Small business websites are hacked every day. These simple WordPress settings and habits keep your site and customers safe.",
    category: "Web & Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Keep everything updated",
        paragraphs: [
          "Most hacked WordPress sites fall behind on updates. Update WordPress core, your theme and every plugin when a new version is released. Remove plugins and themes you no longer use, because old code is a common way in. Before big updates, take a full backup.",
        ],
      },
      {
        heading: "Use strong logins",
        list: [
          "Use long, unique passwords for every admin account, not your name or 1234.",
          "Turn on two-factor login for all administrators.",
          "Delete old or unused user accounts and give the lowest role that each person needs.",
          "Limit the number of failed login attempts with a security plugin.",
        ],
      },
      {
        heading: "Protect the site and data",
        list: [
          "Install an SSL certificate and keep the site on https.",
          "Keep automatic daily backups, with one copy off the server.",
          "Use a reputable host that keeps PHP and the server updated.",
          "Change default settings and remove the sample page and unused theme files.",
        ],
      },
      {
        heading: "Watch for trouble",
        paragraphs: [
          "Ask your host to set up uptime and malware monitoring. If Google shows a warning on your site, or visitors say it redirects to strange pages, act at once: scan for malware, change all passwords and restore a clean backup. We offer website care plans that handle updates, backups and monitoring for busy owners.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-online-shop-kenya",
    title: "How to Start an Online Shop in Kenya (Step by Step)",
    excerpt: "You do not need a big budget to sell online in Kenya. Here are the key steps from product photos to collecting M-Pesa payments.",
    category: "Web & Business",
    date: "2026-11-30",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Choose what you will sell",
        paragraphs: [
          "Start with a small range of products that you know well and can restock easily. Check the prices your competitors charge, including delivery. Decide early whether you will hold stock or order from suppliers after a customer pays. Pick a name for the shop and check that the name and domain are free.",
        ],
      },
      {
        heading: "Register the business",
        paragraphs: [
          "For most small shops, register a business name with the Business Registration Service on eCitizen and get a KRA PIN. Add a county single business permit from your county office. If you employ staff, register with NSSF and SHA. A registered business helps you open M-Pesa till accounts and take orders from bigger customers.",
        ],
      },
      {
        heading: "Build the shop",
        list: [
          "Register a domain and choose hosting, or use a hosted e-commerce platform.",
          "Use a platform that supports M-Pesa, such as WooCommerce with an M-Pesa plugin, or another shop builder with mobile money support.",
          "Take clear, well-lit photos of each product and write short descriptions with the price and sizes or colours.",
          "Write simple pages for delivery, returns, privacy and contact details.",
          "Connect your shop to a Paybill or till account so customers get a payment prompt.",
        ],
      },
      {
        heading: "Delivery and payment",
        paragraphs: [
          "Choose a delivery method, such as your own rider in town and a parcel service for other towns. State the delivery fee before the customer pays. For payments, most Kenyan buyers use M-Pesa. Confirm orders by WhatsApp or SMS and send updates when the item is shipped. Protect yourself by checking payment before releasing goods.",
        ],
      },
      {
        heading: "Get your first customers",
        paragraphs: [
          "Create a Google Business Profile and a WhatsApp Business account. Post your products on Facebook, Instagram and TikTok, and ask happy customers for reviews. Keep your stock records simple so you know what to reorder. We build online shops with M-Pesa payments and can help you launch yours.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-late-birth-kenya",
    title: "How to Register a Birth Late in Kenya",
    excerpt: "Many adults and older children were never registered at birth. Here is how late birth registration works and what proof you need.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What late registration means",
        paragraphs: [
          "Every birth in Kenya should be recorded with the Civil Registration Services. When a birth was not recorded soon after it happened, you apply for late registration. This is common for people born at home, in villages or many years ago. A birth certificate is needed for school, jobs, IDs and passports.",
        ],
      },
      {
        heading: "Proof to collect",
        list: [
          "A birth notification or clinic card, if you have one.",
          "A baptism card, school admission letter or primary school records.",
          "Your parents' national IDs or their death certificates.",
          "A letter from the chief or assistant chief confirming the birth.",
          "Sworn affidavits from relatives or witnesses who know the birth.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to eCitizen and open Civil Registration Services.",
          "Choose late registration of birth and fill in the details of the person.",
          "Enter the parents' names and the place and date of birth as best you know them.",
          "Pay the fee shown and book an appointment at a registrar or Huduma Centre.",
          "Attend the appointment with all your original documents and witnesses if asked.",
        ],
      },
      {
        heading: "After you apply",
        paragraphs: [
          "Officers may interview you or visit the stated place of birth to confirm the facts. Keep the waiting slip and answer any calls from the registrar. When the birth is entered in the register, you can collect the certificate. Start early because verification can take weeks.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-death-certificate-kenya",
    title: "How to Get a Death Certificate in Kenya",
    excerpt: "A death certificate is needed for succession, insurance and pension claims. Here is how to register a death and get the certificate.",
    category: "eCitizen",
    date: "2026-12-18",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why register a death",
        paragraphs: [
          "Civil Registration Services keeps the official record of deaths in Kenya. The death certificate proves the death for burial arrangements, bank accounts, insurance claims, pension benefits and succession in court. Without it, these processes can stall for a long time.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "The burial permit from the hospital, registrar or chief.",
          "The national ID or passport of the person who died.",
          "The national ID of the person reporting the death, usually a close relative.",
          "A medical certificate showing the cause of death from a hospital or doctor.",
          "A letter from the chief for a death at home, where needed.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to eCitizen and open Civil Registration Services.",
          "Choose death registration and enter the details of the person who died.",
          "Enter the date, place and cause of death and the informant's details.",
          "Pay the fee shown and book an appointment at a registrar or Huduma Centre.",
          "Carry the original documents to the appointment and collect the certificate when it is ready.",
        ],
      },
      {
        heading: "Practical reminders",
        paragraphs: [
          "Register the death as soon as you can, before other paperwork piles up. Get several certified copies of the certificate, because banks and insurers may each keep one. If the death happened abroad, contact the nearest Kenyan embassy or consulate for guidance on the documents needed.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-work-permit-kenya",
    title: "How to Apply for a Work Permit in Kenya",
    excerpt: "Foreigners need a valid work permit to work in Kenya. Learn the classes, the eFNS application and what your employer must provide.",
    category: "eCitizen",
    date: "2026-12-17",
    readTime: "6 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "You cannot work on a visitor visa",
        paragraphs: [
          "A visitor visa or permit does not allow you to work in Kenya. If you want to work or do business, you need the right permit from the Directorate of Immigration Services. Permits are linked to a specific job, employer or activity, so they are not freely transferable.",
        ],
      },
      {
        heading: "Common permit classes",
        list: [
          "Class D for skilled and professional workers, such as engineers, teachers and IT staff.",
          "Class B for foreign investors going into business in Kenya.",
          "Class G for owners of property or investors in Kenya.",
          "Class C for refugees, and other special classes for dependants, missionaries and researchers.",
        ],
      },
      {
        heading: "How to apply on eFNS",
        list: [
          "Create an account on the Electronic Foreign Nationals Services portal through eCitizen.",
          "The employer or host usually opens the application for the worker and chooses the correct class.",
          "Fill in the personal and job details and attach a passport photo, passport bio page and employment contract.",
          "Attach the employer's certificate of registration, KRA PIN and other documents the form asks for.",
          "Pay the fee shown, submit and track the application status online.",
        ],
      },
      {
        heading: "After approval",
        paragraphs: [
          "Once the permit is approved, follow the instructions to get the permit sticker in your passport and, where required, an alien ID card. Check the permit's start date and keep copies at work. Ask your employer to start the renewal early before the expiry date, because late renewals attract penalties.",
        ],
      },
      {
        heading: "Avoid fake agents",
        paragraphs: [
          "Do not give your passport or money to someone who claims to have special connections. Only use the official eFNS portal or a licensed immigration agent. If a promise sounds too fast or too cheap, it is likely a scam.",
        ],
      },
    ],
  },
  {
    slug: "how-to-pay-traffic-fine-kenya",
    title: "How to Pay an NTSA Traffic Fine in Kenya",
    excerpt: "Got a traffic offence notice? Here is how fines are paid through eCitizen and how to keep proof of payment.",
    category: "NTSA & Vehicles",
    date: "2026-12-16",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Read the notice first",
        paragraphs: [
          "Traffic offences are handled under the National Transport and Safety Authority rules. When an officer gives you a notice, check the offence, amount, date and the payment instructions on it. Some notices are paid on eCitizen, while others may be dealt with in court. Follow the instructions printed on your notice.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to your eCitizen account at ecitizen.go.ke.",
          "Open the NTSA services and find the traffic fine or offence payment option.",
          "Enter the offence or notice number and confirm the details shown.",
          "Pay the amount through the channel shown on eCitizen.",
          "Download the receipt and keep it in the vehicle or your records.",
        ],
      },
      {
        heading: "If the fine is missing online",
        paragraphs: [
          "Some notices take time to appear, and some are entered with a slightly different name or number. Check the spelling of your name and the vehicle registration. If nothing shows up after a few days, visit an NTSA office or call their support line with the notice in hand.",
        ],
      },
      {
        heading: "Do not ignore it",
        paragraphs: [
          "Unpaid fines can block services like vehicle inspection, transfer or driving licence renewal. Keep the receipt until the matter is cleared, and check that no balance remains before you book any NTSA service.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-psv-badge-kenya",
    title: "How to Apply for a PSV Driver Badge in Kenya",
    excerpt: "Matatu, bus, taxi and delivery drivers need a PSV badge. Here is what to prepare and how the renewal process works.",
    category: "NTSA & Vehicles",
    date: "2026-12-15",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What a PSV badge is",
        paragraphs: [
          "A Public Service Vehicle (PSV) badge shows that a driver is allowed to carry passengers or goods for payment. It is issued by NTSA after the driver meets the requirements. Driving a PSV vehicle without a valid badge can lead to a fine or arrest.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "A valid driving licence for the class of vehicle you will drive.",
          "A certificate of good conduct from the DCI, where required.",
          "Your national ID and passport photos.",
          "Proof of a medical examination, where NTSA asks for it.",
          "The application fee shown on the NTSA portal.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Log in to the NTSA portal through eCitizen with your driving licence details.",
          "Open the PSV driver badge service and fill in your details.",
          "Upload your documents and book an appointment for biometrics or photo where required.",
          "Pay the fee shown and keep the payment receipt.",
          "Collect your badge when it is ready and carry it while working.",
        ],
      },
      {
        heading: "Renew before it expires",
        paragraphs: [
          "PSV badges expire, so check the expiry date and apply for renewal early. You also need to keep your driving licence and good conduct current. Owners must also license the vehicle as a PSV and keep it inspected, so make sure both the vehicle and driver papers are valid together.",
        ],
      },
    ],
  },
  {
    slug: "how-to-import-car-kenya",
    title: "How to Import a Car into Kenya (Step by Step)",
    excerpt: "Importing a vehicle means customs duty, clearance and NTSA registration. Here is the general process so you can plan costs and time.",
    category: "NTSA & Vehicles",
    date: "2026-12-14",
    readTime: "6 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check the rules before you pay",
        paragraphs: [
          "Kenya only allows right-hand drive vehicles. Second-hand vehicles also have an age limit, so check the year of manufacture before you buy. Some vehicle types need extra approvals. Confirm the current rules with KRA customs or a licensed clearing agent before you send money abroad.",
        ],
      },
      {
        heading: "Get a clearing agent and an IDF",
        paragraphs: [
          "Most buyers use a licensed customs clearing agent. The agent helps you lodge an Import Declaration Form (IDF) and the entry in the KRA customs system. You need your KRA PIN, the supplier's invoice, the shipping documents and the vehicle details such as chassis number, make, model and year.",
        ],
      },
      {
        heading: "Costs to expect",
        list: [
          "The vehicle price and shipping to the port of Mombasa.",
          "Import duty, excise duty, VAT and other customs charges on the assessed value.",
          "Clearing agent fees, port charges and transport from the port.",
          "NTSA inspection and registration fees after clearance.",
        ],
      },
      {
        heading: "Pay duty and clear the car",
        paragraphs: [
          "KRA assesses the vehicle value and gives a payment slip. Pay through the bank or iTax channel shown, then the agent presents the documents for release. Avoid paying cash to strangers at the port. Once released, take the car for NTSA inspection and registration, get a logbook and pay for insurance.",
        ],
      },
      {
        heading: "Keep all documents",
        paragraphs: [
          "Keep the bill of lading, invoice, IDF, customs entry, payment receipts, NTSA inspection report and logbook together. If you decide to sell the car later, buyers and NTSA will ask for these documents.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-kra-tax-balance",
    title: "How to Check Your KRA Tax Balance on iTax",
    excerpt: "Not sure if you owe KRA or have overpaid? Here is how to view your tax balance and what to do if something looks wrong.",
    category: "KRA & Tax",
    date: "2026-12-13",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Why check your balance",
        paragraphs: [
          "A tax balance check shows what you owe or what you have overpaid for each tax type, such as income tax, VAT or PAYE. Check it before applying for a Tax Compliance Certificate, renewing a licence or closing a company. It also helps you spot payments that were not matched to your PIN.",
        ],
      },
      {
        heading: "Steps on iTax",
        list: [
          "Log in to iTax with your KRA PIN and password.",
          "Open the accounts or ledger section on the dashboard.",
          "Select the tax obligation you want to check, such as income tax.",
          "View the balance, recent returns and payment records.",
          "Download or print the statement for your records.",
        ],
      },
      {
        heading: "If the balance looks wrong",
        paragraphs: [
          "Compare the ledger with your payment slips and E-slips. A common problem is paying to the wrong payment code, or paying with a slip that expired before the money went through. Keep the bank or M-Pesa confirmation. If a payment is missing, visit a KRA office or use the iTax support channel with your receipt.",
        ],
      },
      {
        heading: "Keep records current",
        paragraphs: [
          "File your returns on time and pay before the due date so penalties do not pile up. Check your balance after every major payment. If you change your phone or email, update iTax so you do not miss notices about your account.",
        ],
      },
    ],
  },
  {
    slug: "how-to-claim-kra-tax-refund",
    title: "How to Claim a Tax Refund from KRA",
    excerpt: "If you paid too much tax or had tax withheld, you may be able to get a refund. Here is how refund claims work on iTax.",
    category: "KRA & Tax",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "When you can claim a refund",
        paragraphs: [
          "You can ask KRA for a refund when you have paid more tax than you should, for example after a corrected return, tax withheld by a client or overpaid instalments. VAT registered businesses can also claim input VAT refunds in some cases. Each claim is checked against your records before it is approved.",
        ],
      },
      {
        heading: "Documents to gather",
        list: [
          "Payment slips and receipts for the tax you paid.",
          "Withholding tax certificates from the payer, where tax was deducted.",
          "Returns and E-slips that support your claim.",
          "Bank details in your own name or your business name.",
          "Any invoices and records KRA asks for to prove the claim.",
        ],
      },
      {
        heading: "Steps on iTax",
        list: [
          "Log in to iTax and open the refund application section.",
          "Select the tax type and the period covered by your claim.",
          "Enter the amount and the reason for the refund, and give your bank details.",
          "Upload the supporting documents and submit the application.",
          "Save the acknowledgement and follow up through your iTax account.",
        ],
      },
      {
        heading: "Be patient and careful",
        paragraphs: [
          "Refund checks can take time because KRA may ask questions or audit the claim. Give correct information only. A false claim is a serious offence. Never pay an agent to fast-track a refund; use the official iTax process and keep every document.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-kra-pin-company",
    title: "How to Get a KRA PIN for a Company in Kenya",
    excerpt: "Every registered company needs its own KRA PIN for tax, banking and tenders. Here is how the company PIN is issued and how to recover it.",
    category: "KRA & Tax",
    date: "2026-12-11",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "A company needs its own PIN",
        paragraphs: [
          "A company is a separate taxpayer from its directors. It needs its own KRA PIN, separate from the personal PINs of the owners. The company PIN is used on invoices, bank accounts, customs documents and when filing returns. You cannot use a director's personal PIN for company business.",
        ],
      },
      {
        heading: "During company registration",
        paragraphs: [
          "When you register a company through the Business Registration Service on eCitizen, the system generates the company KRA PIN as part of the process. The PIN certificate appears in your eCitizen documents. Download it and keep a printed copy with your certificate of incorporation.",
        ],
      },
      {
        heading: "If the company has no PIN yet",
        list: [
          "Visit KRA's iTax portal and choose the option to register a new PIN.",
          "Select company or organisation as the taxpayer type.",
          "Enter the company name, registration number and date of incorporation from your certificate.",
          "Add the directors' personal KRA PINs, the registered address and a phone number and email.",
          "Submit and download the PIN certificate once it is issued.",
        ],
      },
      {
        heading: "After you get the PIN",
        paragraphs: [
          "Log in to iTax with the company PIN and create a password. Add the phone and email that the company will use for all tax notices. File annual returns, PAYE or VAT as required. If you cannot find the company PIN, search your eCitizen documents, then check with KRA with the certificate of incorporation.",
        ],
      },
    ],
  },
  {
    slug: "how-to-object-kra-tax-assessment",
    title: "How to Object to a KRA Tax Assessment",
    excerpt: "Got a KRA assessment you disagree with? You can object on iTax. Here is the process and the deadlines you must watch.",
    category: "KRA & Tax",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Act before the deadline",
        paragraphs: [
          "If KRA raises an assessment you believe is wrong, you can file a notice of objection on iTax. The deadline is short, usually 30 days from the date of the notice. Count from the date on the notice and file early. If you miss the deadline, the assessment can become final.",
        ],
      },
      {
        heading: "Prepare your grounds",
        list: [
          "Read the notice and note the amount and the reason KRA gives.",
          "Write clear reasons why you disagree, for example expenses or sales KRA did not include.",
          "Collect proof such as invoices, receipts, bank statements and returns.",
          "Check the notice for any payment required before the objection is accepted.",
        ],
      },
      {
        heading: "File on iTax",
        list: [
          "Log in to iTax and open the objection section under your tax obligation.",
          "Select the assessment you are objecting to and enter the grounds of objection.",
          "Upload your supporting documents and submit.",
          "Save the acknowledgement and note the objection number.",
        ],
      },
      {
        heading: "After you file",
        paragraphs: [
          "KRA reviews the objection and may ask for more documents or hold a meeting. It then issues an objection decision. If you still disagree, you can appeal to the Tax Appeals Tribunal within the time stated in the decision. Keep every letter and submission, because the record matters.",
        ],
      },
    ],
  },
  {
    slug: "how-to-renew-business-name-kenya",
    title: "How to Renew Your Business Name Registration in Kenya",
    excerpt: "A registered business name does not last forever. Here is how to check the expiry date and renew it on eCitizen.",
    category: "Business",
    date: "2026-12-09",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Check your certificate",
        paragraphs: [
          "A business name is registered with the Business Registration Service for a limited period shown on the certificate. If it lapses, banks, county offices and customers may question your registration. Open your certificate and note the expiry date, then set a reminder a few months before that date.",
        ],
      },
      {
        heading: "Steps to renew",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Find the business name under your registrations and open the renewal option.",
          "Check the proprietor and address details and confirm they are still correct.",
          "Pay the renewal fee shown and submit the application.",
          "Download the renewed certificate and keep it with your permit and KRA documents.",
        ],
      },
      {
        heading: "If it has already expired",
        paragraphs: [
          "Apply as soon as you notice. An expired name may need a fresh application or may attract a penalty, so check the status shown on eCitizen and follow the option given. Do not start using a slightly different name until the renewal is confirmed, because that can confuse customers and your records.",
        ],
      },
      {
        heading: "After renewal",
        paragraphs: [
          "Update the copy on display at your shop and the copy you send to customers. Tell your bank, county office and suppliers if they hold an old certificate. Keep your KRA details and county permit in the same business name.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-business-name-kenya",
    title: "How to Change Your Business Name or Details in Kenya",
    excerpt: "Moving to a new address or changing your business name? Here is what to file with the Business Registration Service.",
    category: "Business",
    date: "2026-12-08",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know what you are changing",
        paragraphs: [
          "There are two common changes. A change of particulars keeps the same business name but updates details like your address, phone number or proprietor details. A change of business name replaces the registered name itself. Both are handled through the Business Registration Service on eCitizen.",
        ],
      },
      {
        heading: "Change of particulars",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Select the change of particulars service for your business name.",
          "Choose the detail to change, such as the physical address or proprietor details.",
          "Fill in the new details, pay the fee and submit.",
          "Download the updated certificate.",
        ],
      },
      {
        heading: "Change of business name",
        paragraphs: [
          "Choose a new name and check that it is available. Apply for the change on eCitizen, attach the supporting resolution or consent and pay the fee. When the new certificate is issued, update your KRA PIN details, county business permit, bank account and business signboard. Also tell customers and suppliers about the new name.",
        ],
      },
      {
        heading: "Keep the paper trail",
        paragraphs: [
          "Keep both the old and new certificates in your file. Some offices may ask for proof that the name changed. If you run the business as a company, do not use this process; file a change of company particulars for the company instead.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-business-plan-kenya",
    title: "How to Write a Simple Business Plan in Kenya",
    excerpt: "A clear business plan helps you get a loan, a grant or a partner. Here is a simple structure you can write in a day.",
    category: "Business",
    date: "2026-12-07",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Keep it short and clear",
        paragraphs: [
          "Many lenders and county offices want 5 to 15 pages, not a huge document. Write in simple English and use numbers where you can. A good plan explains what you sell, who buys it, how you will get customers and how the money will work. Update it every year.",
        ],
      },
      {
        heading: "The sections you need",
        list: [
          "Business summary: your name, location, what you sell and the money you need.",
          "Products or services: prices, costs and what makes them different.",
          "Market: who your customers are, where they are and how big the demand is.",
          "Competition: who else sells the same thing and why customers will choose you.",
          "Marketing: how you will reach customers, such as WhatsApp, social media, posters or referrals.",
          "Operations: your premises, equipment, suppliers and staff.",
          "Team: who runs the business and what they can do.",
          "Finance: startup costs, monthly costs, expected sales and profit, and the loan you want with a repayment plan.",
        ],
      },
      {
        heading: "Do the numbers",
        paragraphs: [
          "Write down your monthly costs such as rent, electricity, stock, transport and wages. Then show how many units or customers you need to cover them. Be realistic. A lender will ask how you will repay the loan even in a slow month. If you do not yet have sales records, use small trial sales to support your figures.",
        ],
      },
      {
        heading: "Make it presentable",
        paragraphs: [
          "Add a cover page with your business name, owner and contact details. Attach your business registration, KRA PIN, county permit and recent statements if you are applying for funding. Ask a trusted business person or accountant to read it once before you send it out.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-sme-loan-kenya",
    title: "How to Apply for a Small Business Loan in Kenya",
    excerpt: "Banks, SACCOs and mobile lenders offer loans for small businesses. Here is what lenders check and how to borrow safely.",
    category: "Business",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Documents most lenders ask for",
        list: [
          "Business registration certificate and KRA PIN or Tax Compliance Certificate.",
          "County single business permit.",
          "National ID and passport photo of the owner.",
          "M-Pesa statement for six months or more and bank statements.",
          "Records of stock, sales and expenses, or a simple business plan.",
          "Collateral or a guarantor, depending on the lender.",
        ],
      },
      {
        heading: "Choose the right lender",
        paragraphs: [
          "Compare banks, SACCOs, county enterprise funds and mobile lenders. Look at the total cost of the loan, not just the monthly payment. Ask for the interest rate, processing fees, insurance fees and any penalty for late payment in writing. A SACCO can be cheaper if you are a member, while mobile loans are fast but can be expensive if repaid slowly.",
        ],
      },
      {
        heading: "Before you apply",
        paragraphs: [
          "Check your credit report at the Credit Reference Bureau to make sure no wrong records block you. Use M-Pesa for business transactions on a separate line if possible, so your statements clearly show sales. Keep your business and personal money separate. Pay existing loans on time so your record stays clean.",
        ],
      },
      {
        heading: "Borrow what you can repay",
        paragraphs: [
          "Use the loan for stock, tools or a business asset that brings income. Do not borrow to pay school fees or daily expenses with a business loan. Before signing, read the contract and check the repayment schedule. If a lender asks you to pay a fee to get a loan before approval, that is a red flag. Report such offers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-sha-status",
    title: "How to Check Your SHA Registration and Contribution Status",
    excerpt: "Is your SHA cover active? Here is how to check your status, your dependants and your contributions online.",
    category: "Health & SHA",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why check before you need a hospital",
        paragraphs: [
          "The Social Health Authority (SHA) offers health cover for Kenyans. Your cover works best when your registration is complete and your contributions are current. Check your status before you or a family member needs a hospital, so you can fix any problem early.",
        ],
      },
      {
        heading: "Ways to check",
        list: [
          "Log in to your account at sha.go.ke with your ID number and phone number.",
          "Use the SHA USSD menu shown on the SHA website or posters at hospitals.",
          "Ask at the SHA desk at a public hospital or at a SHA office.",
          "Check the SMS messages SHA sends after you pay or register.",
        ],
      },
      {
        heading: "What to look at",
        paragraphs: [
          "Confirm that your name and ID number are correct, that your dependants appear under your household and that your payment or employer remittance shows. If you are employed, ask your employer if they have remitted your deductions. If you are self-employed, keep your payment receipts and check that they reflect in your statement.",
        ],
      },
      {
        heading: "If your cover is not active",
        paragraphs: [
          "Check for missing payments or unpaid amounts and pay through the official SHA channels. If a payment is missing, report it with the payment receipt. Keep your phone number updated so you receive notices. Avoid paying anyone who claims they can activate your SHA account for a fee outside the official system.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-disability-card-kenya",
    title: "How to Apply for a Disability Card in Kenya (NCPWD)",
    excerpt: "The National Council for Persons with Disabilities registers people with disabilities and issues cards. Here is the general process.",
    category: "Health & SHA",
    date: "2026-12-04",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What the card does",
        paragraphs: [
          "The National Council for Persons with Disabilities (NCPWD) registers persons with disabilities and issues an identification card. The card helps you access services, support programmes and some tax exemptions. Each application is assessed on the person's condition, so the card is not automatic.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "The person's national ID or birth certificate.",
          "A passport photo.",
          "A medical report or assessment showing the disability, from a recognised health facility.",
          "Parent or guardian ID and consent for a child.",
          "Filled NCPWD application form.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Get the application form from an NCPWD office or the NCPWD website.",
          "Complete the form with the help of a parent, guardian or support person if needed.",
          "Take the person for a medical assessment at the facility NCPWD advises.",
          "Submit the form with all documents at the nearest NCPWD office or Huduma Centre that handles the service.",
          "Keep the acknowledgement and collect the card when you are notified.",
        ],
      },
      {
        heading: "Ask for help",
        paragraphs: [
          "NCPWD offices and disability organisations can help you fill the form and explain the process. The card may need renewal, so check the date. If a hospital or office rejects the card, ask them to check the NCPWD register or contact NCPWD for confirmation.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-bursary-kenya",
    title: "How to Apply for a School Bursary in Kenya",
    excerpt: "CDF and county bursaries help students stay in school. Here is how to prepare and apply, and how to avoid fake agents.",
    category: "Education & Funding",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Who gives bursaries",
        paragraphs: [
          "Bursaries for school and college students come from several places: the local NG-CDF office through the constituency committee, the county government, schools and some charities. Each one has its own form and deadline. Ask at your school, the local chief's office or the NG-CDF office to find out what is open.",
        ],
      },
      {
        heading: "What to attach",
        list: [
          "The bursary application form, filled and signed.",
          "A letter from the school showing your admission and fee balance.",
          "The current fee structure and recent fee payment receipts.",
          "Birth certificate and copies of the parents' or guardian's ID.",
          "A short letter explaining your family's situation.",
          "Report forms or results showing good performance, where needed.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Collect the form from the school or the office handling the bursary.",
          "Fill it correctly and attach all the required copies.",
          "Submit before the deadline and get a stamped copy or receipt.",
          "Follow up with the school or committee when the list is announced.",
        ],
      },
      {
        heading: "Beware of scams",
        paragraphs: [
          "Bursary applications are free. No one should ask you for money to get a bursary or to move your name up the list. Report anyone asking for a bribe to the school head, the NG-CDF office or the authorities. Keep asking about other funding such as HELB and county scholarships if you need more support.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-kcse-results-online",
    title: "How to Check KCSE and National Exam Results Online",
    excerpt: "Results day is busy. Here is how candidates and parents can check KCSE results and get the result slip.",
    category: "Education & Funding",
    date: "2026-12-02",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "When results are out",
        paragraphs: [
          "KNEC releases KCSE results after marking and verification. The Education Cabinet Secretary announces the release date, and the results appear on the KNEC portal. Schools also receive results for their candidates, so you can check at school if the website is busy.",
        ],
      },
      {
        heading: "How to check",
        list: [
          "Open the KNEC website at knec.ac.ke and find the results portal link.",
          "Enter your index number and the exam year, and select KCSE.",
          "Submit and view your results.",
          "Download or print the result slip and keep it safe.",
        ],
      },
      {
        heading: "If the portal is slow",
        paragraphs: [
          "Many people check at the same time, so the site may be slow or down. Try again later, check through your school or your county education office. Do not pay strangers who claim they can get results faster. Be careful with links shared on WhatsApp and always use the official KNEC website.",
        ],
      },
      {
        heading: "After results",
        paragraphs: [
          "Keep your result slip and index number, because you need them for KUCCPS, college placement and jobs. If you need a duplicate certificate later, apply through KNEC. Check the KUCCPS portal when the placement process opens.",
        ],
      },
    ],
  },
  {
    slug: "how-to-block-sim-card-lost-phone",
    title: "How to Block Your SIM Card and Replace It When Your Phone Is Lost",
    excerpt: "Lost your phone? Block the SIM and M-Pesa line fast, then get a replacement SIM with the same number.",
    category: "M-Pesa & Money",
    date: "2026-12-01",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Act in the first minutes",
        paragraphs: [
          "A stolen phone can be used to steal your money through M-Pesa and mobile banking. Block the SIM as soon as you notice the phone is missing. Do this before other tasks, even if you think you will find the phone soon.",
        ],
      },
      {
        heading: "Block the line",
        list: [
          "Borrow a phone and call Safaricom customer care on 100.",
          "Give your ID number and explain that the phone is lost, and ask them to block the SIM and M-Pesa line.",
          "Also report the loss at your nearest police station and get a police abstract for the replacement.",
          "Change passwords for your email, WhatsApp and bank apps from another device.",
        ],
      },
      {
        heading: "Get a replacement SIM",
        paragraphs: [
          "Visit a Safaricom shop with your original national ID and the police abstract. They will issue a new SIM with the same phone number after verification. Once the new SIM is active, reset your M-Pesa PIN and check your recent transactions for anything you did not do.",
        ],
      },
      {
        heading: "Protect your new line",
        paragraphs: [
          "Set a new M-Pesa PIN and never share it. Keep the phone locked with a screen lock and turn on Find My Device so you can lock or erase it if it is lost again. Report any strange M-Pesa transaction to Safaricom and the police at once.",
        ],
      },
    ],
  },
  {
    slug: "how-to-recover-hacked-gmail-account",
    title: "How to Recover a Hacked Gmail Account",
    excerpt: "If someone changed your Gmail password, act fast. Here are the official steps to get your account back and lock it down.",
    category: "Web & Business",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Use the official recovery page",
        paragraphs: [
          "Open the Google sign-in page and click Forgot password. Type your email address and follow the steps. Google will send a code to your recovery phone or email, or to another device where you are signed in. Always do this directly on Google pages, not through a link someone sent you.",
        ],
      },
      {
        heading: "If the recovery details were changed",
        paragraphs: [
          "Choose the option that says you do not have access to the phone or email. Google will ask questions about your account, such as your last password, when the account was created and contacts you email often. Answer from a device and internet connection you used before. It can take time, so try again after a day or two if needed.",
        ],
      },
      {
        heading: "Lock the account down",
        list: [
          "Change the password to a new, strong one you never used before.",
          "Turn on two-step verification, preferably with an authenticator app.",
          "Check recent security activity and sign out of unknown devices.",
          "Review forwarding rules, signatures and connected apps, and remove anything you do not recognise.",
          "Check your sent folder and tell your contacts if the hacker sent them fake messages.",
        ],
      },
      {
        heading: "Prevent it next time",
        paragraphs: [
          "Never share your Google password or verification codes with anyone. Do not enter your password on a page you reached from an email link. If your business uses Gmail or Google Workspace, tell your admin so they can check other accounts too. For extra help, keep your phone number and backup email current.",
        ],
      },
    ],
  },
  {
    slug: "how-to-extend-visitor-visa-kenya",
    title: "How to Extend a Visitor Visa in Kenya",
    excerpt: "Planning to stay longer as a visitor? Apply for an extension on eFNS before your current visa expires.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Apply before your visa ends",
        paragraphs: [
          "A visitor visa allows you to stay in Kenya for a limited time. If you need more time for tourism, family visits or short courses, apply for an extension before your current visa or visitor permit expires. Staying after the expiry date can lead to fines and problems on future trips.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "Your passport bio page and the page with your entry stamp.",
          "A passport photo.",
          "A short letter explaining why you want to stay longer.",
          "Proof of funds and a return flight booking, where asked.",
          "A host letter or hotel booking for your stay.",
        ],
      },
      {
        heading: "Steps on eFNS",
        list: [
          "Log in to the Electronic Foreign Nationals Services portal through eCitizen.",
          "Open the visitor visa extension service and fill in your details and passport number.",
          "Upload the documents asked for and state the extra time you need.",
          "Pay the fee shown and submit the application.",
          "Track the status online and download the approval or extension document.",
        ],
      },
      {
        heading: "While you wait",
        paragraphs: [
          "Keep a copy of the application and payment receipt with your passport. Carry them if you travel within Kenya during the wait. Do not start work or business on a visitor visa extension. If you want to work, apply for the correct permit instead of extending as a visitor.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-alien-id-card-kenya",
    title: "How to Get an Alien ID Card in Kenya",
    excerpt: "Foreigners living in Kenya with a valid permit need an alien ID card. Here is how the card is applied for and collected.",
    category: "eCitizen",
    date: "2026-12-18",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What the card is for",
        paragraphs: [
          "An alien ID card is issued by the Directorate of Immigration Services to foreign nationals who hold a valid permit to live in Kenya. It proves your status when you open a bank account, sign a lease, register a line or deal with offices. It is not a Kenyan national ID.",
        ],
      },
      {
        heading: "When to apply",
        paragraphs: [
          "Apply once your work permit, residence permit or dependant pass is approved. Some passes allow an alien ID, and some short visits do not. Check the conditions on your approval letter. Apply early so the card is ready before you need it.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Log in to the Electronic Foreign Nationals Services portal on eCitizen.",
          "Open the alien ID card service and enter your passport and permit details.",
          "Upload a passport photo and attach your permit approval letter and passport bio page.",
          "Pay the fee shown and book an appointment for biometrics where required.",
          "Attend the appointment at the Immigration offices with your passport and collect the card when notified.",
        ],
      },
      {
        heading: "Keep it valid",
        paragraphs: [
          "Renew or replace the card when your permit changes or the card expires. If you lose it, report the loss at a police station and apply for a replacement on eFNS with the police abstract. Keep a copy of the front and back in a safe place.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-psv-vehicle-licence-kenya",
    title: "How to Get a PSV Licence for Your Vehicle in Kenya",
    excerpt: "Do you want to use your car, van or matatu to carry passengers for pay? Here is how the PSV vehicle licence works.",
    category: "NTSA & Vehicles",
    date: "2026-12-17",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Two licences are needed",
        paragraphs: [
          "To operate a public service vehicle, both the vehicle and the driver must be licensed. The driver needs a PSV badge, and the vehicle needs a PSV licence from NTSA. Using a private car to carry paying passengers without a PSV licence can lead to fines or impounding.",
        ],
      },
      {
        heading: "What the vehicle needs",
        list: [
          "A current inspection certificate from NTSA.",
          "A valid logbook in the owner's name.",
          "Commercial passenger insurance, not private insurance.",
          "A driver with a valid driving licence and PSV badge for the vehicle class.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Log in to the NTSA portal through eCitizen and choose the PSV vehicle licence service.",
          "Enter the vehicle registration number and confirm the owner details.",
          "Upload the inspection certificate and insurance details.",
          "Pay the fee shown and download the licence or sticker instructions.",
          "Display the sticker as directed and keep the documents in the vehicle.",
        ],
      },
      {
        heading: "Keep it current",
        paragraphs: [
          "PSV licences, inspections and insurance run for limited periods. Mark the expiry dates on a calendar and renew before they lapse. County and police checks are common, so keep the vehicle documents in a folder. Check the rules for your route or app before you carry passengers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-annual-income-tax-return-kenya",
    title: "How to File Your Annual Income Tax Return for Business Income",
    excerpt: "Self-employed and business owners must file an annual income tax return, not a nil return. Here is how to do it on iTax.",
    category: "KRA & Tax",
    date: "2026-12-16",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Do not file a nil return if you earned income",
        paragraphs: [
          "Every individual with a KRA PIN must file an annual income tax return for the year. If you earned business income, salary, rent or commission, your return must show it. Filing a nil return when you had income is wrong and can lead to penalties later when KRA compares your records with other data.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your KRA PIN and iTax password.",
          "Records of all business sales for the year.",
          "Receipts for business expenses you want to claim.",
          "Your PAYE or withholding tax certificates, if any tax was deducted.",
          "The current year's return form on iTax.",
        ],
      },
      {
        heading: "Steps on iTax",
        list: [
          "Log in to iTax and open the returns menu.",
          "Select the income tax return for an individual or business for the correct year.",
          "Fill in the business income, expenses and any other income.",
          "Enter tax already paid through PAYE or withholding tax.",
          "Submit the return, check the tax payable and generate a payment slip if there is a balance.",
        ],
      },
      {
        heading: "Pay what is due",
        paragraphs: [
          "The individual return is due by 30 June of the following year. If the return shows tax to pay, pay before the due date to avoid interest and penalties. Keep the E-slip and the return acknowledgement for at least five years. If you cannot pay in full, apply for a payment plan early.",
        ],
      },
      {
        heading: "Get help when records are messy",
        paragraphs: [
          "If your sales records are incomplete, start with your M-Pesa and bank statements for the year. A simple list of income and expenses is enough to begin. Ask a qualified accountant for help if you have several income streams or employees.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-company-name-kenya",
    title: "How to Change a Company Name in Kenya",
    excerpt: "Changing your company name takes a special resolution and a new certificate. Here is the process on the Business Registration Service.",
    category: "Business",
    date: "2026-12-15",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "You need a special resolution",
        paragraphs: [
          "A company can change its name if the members pass a special resolution. This means at least 75% of the members who vote support the change, or the higher level set in your articles. Check your articles first, then call a meeting and record the decision.",
        ],
      },
      {
        heading: "Choose and search the new name",
        paragraphs: [
          "Select a name that is not already taken and does not mislead the public. Do a name search on the Business Registration Service portal on eCitizen before the meeting, so you do not pass a resolution for a rejected name. Reserve it if it is approved for use.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "Select the change of company name service for your company.",
          "Enter the old and new names and upload the special resolution.",
          "Attach the certificate of incorporation and the name search approval.",
          "Pay the fee shown and submit the application.",
          "Download the new certificate of incorporation once it is issued.",
        ],
      },
      {
        heading: "Update everything after the change",
        paragraphs: [
          "Tell KRA, your bank, suppliers, insurers, the county office and the Registrar about the new name. Update your letterheads, invoices, website, signboard and email signatures. Keep the old and new certificates together, because some offices will ask for proof of the change.",
        ],
      },
    ],
  },
  {
    slug: "how-to-transfer-shares-company-kenya",
    title: "How to Transfer Shares in a Kenyan Company",
    excerpt: "Selling or giving shares to a partner or child? Here is the process from board approval to stamp duty and the updated CR12.",
    category: "Business",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check the articles first",
        paragraphs: [
          "Before shares change hands, read the company's articles of association. Many companies require existing shareholders to approve a transfer before shares go to an outsider. The directors must also approve the transfer and the new shareholder's entry into the register of members.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "A signed share transfer form with buyer and seller details.",
          "Board approval or minutes approving the transfer.",
          "The buyer's ID, KRA PIN and passport photo.",
          "Supporting valuation or sale agreement if shares are sold for money.",
        ],
      },
      {
        heading: "Pay stamp duty on iTax",
        paragraphs: [
          "Share transfers attract stamp duty with KRA. Use the iTax stamp duty service to declare the transfer, upload the documents and get an assessment. Pay the amount shown and keep the receipt and the stamped transfer form. Without stamp duty, the Registrar may not accept the change.",
        ],
      },
      {
        heading: "Update the company register",
        list: [
          "Log in to eCitizen and open the Business Registration Service.",
          "File the change of shareholders for the company.",
          "Upload the stamped transfer form, board resolution and the new shareholder's details.",
          "Pay the filing fee and download the updated CR12.",
        ],
      },
      {
        heading: "After the transfer",
        paragraphs: [
          "Update the register of members kept at the company office. If the shareholding changed in a big way, tell your bank and update any licences that name the owners. KRA may also need the new shareholder details in your next tax filing.",
        ],
      },
    ],
  },
  {
    slug: "how-to-hire-first-employee-kenya",
    title: "How to Hire Your First Employee in Kenya",
    excerpt: "Taking on staff for your shop or business? Here are the paperwork and registrations you need from day one.",
    category: "Business",
    date: "2026-12-13",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Agree the job in writing",
        paragraphs: [
          "Before the employee starts, agree on the job title, duties, pay, working hours, leave and the start date. Under the Employment Act, you must give a written contract or a written statement of the main terms. Keep a signed copy for both of you. Do not take the original ID of an employee.",
        ],
      },
      {
        heading: "Pay at least the minimum wage",
        paragraphs: [
          "Check the current minimum wage for your town and type of work. Paying below it is against the law. Decide how often you pay, for example every month or every two weeks. Give payslips showing gross pay, deductions and net pay, and keep a record of hours worked.",
        ],
      },
      {
        heading: "Register and remit statutory deductions",
        list: [
          "Register as an employer with NSSF and enrol the employee.",
          "Register with SHA and check the employee's cover.",
          "Register for PAYE on iTax and file a monthly PAYE return even when the tax is zero.",
          "Deduct the employee's share of NSSF and SHA, add your share, and remit on time.",
        ],
      },
      {
        heading: "Keep simple records",
        paragraphs: [
          "Keep contracts, IDs, NSSF and SHA numbers, pay records and leave records in a staff file. These protect you if a dispute arises and are needed during tax audits. If you end employment later, follow the notice and final dues rules in the contract and the Employment Act.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-invoice-kenya",
    title: "How to Write a Proper Invoice for Your Business in Kenya",
    excerpt: "A clear invoice helps you get paid faster and keeps your records straight for KRA. Here is what to include.",
    category: "Business",
    date: "2026-12-12",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What every invoice needs",
        list: [
          "The word Invoice and a unique invoice number.",
          "Your business name, KRA PIN, phone, email and address.",
          "The customer's name, address and KRA PIN if they gave it.",
          "The invoice date and the payment due date.",
          "A clear description of each item or service, quantity, unit price and total.",
          "VAT shown separately if your business is VAT registered.",
          "Your payment details, such as the Paybill or till number and account name.",
        ],
      },
      {
        heading: "If you are VAT registered",
        paragraphs: [
          "VAT registered businesses must issue invoices that meet KRA rules. Many businesses must also use eTIMS to generate or transmit invoices. Check with KRA or your accountant whether eTIMS applies to you. Keep buyer PIN details so the customer can claim input VAT where allowed.",
        ],
      },
      {
        heading: "Send and follow up",
        paragraphs: [
          "Send the invoice as soon as you deliver the goods or finish the work. Use email or WhatsApp and keep proof that you sent it. Write clear payment terms, for example payment within seven days. If the invoice is not paid, send a polite reminder with the invoice number and due date before taking further steps.",
        ],
      },
      {
        heading: "Keep copies",
        paragraphs: [
          "Number your invoices in order and keep a copy of each one. Mark the date you received payment and the payment method. Good invoice records make it easier to file monthly VAT, track unpaid bills and file your annual tax return.",
        ],
      },
    ],
  },
  {
    slug: "how-to-price-products-small-business",
    title: "How to Price Your Products for a Small Business",
    excerpt: "Price too low and you make no profit. Price too high and customers leave. Use these simple steps to set a fair price.",
    category: "Business",
    date: "2026-12-11",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know your cost per item",
        paragraphs: [
          "Start with what you pay for one item, including transport to your shop, packaging and any processing. That is your direct cost. If you buy a bag of stock, divide its cost by the number of items in the bag so you know the cost of one piece.",
        ],
      },
      {
        heading: "Add your overheads",
        paragraphs: [
          "List your monthly fixed costs such as rent, electricity, airtime, wages, and transport. Divide the total by the number of items you expect to sell in a month. Add that share to each item so every sale helps pay the bills.",
        ],
      },
      {
        heading: "Choose a profit margin",
        paragraphs: [
          "Add a profit on top of your total cost. The right margin depends on the product. Fast-moving cheap items can take a smaller margin, while slow or unique items need more. Check what competitors charge so your price is not far from the market. Do not compete only on cheap prices, because one price cut can wipe out your profit.",
        ],
      },
      {
        heading: "Test and review",
        paragraphs: [
          "Try the price for a few weeks and watch your sales and profit. If items sell fast and you run out often, the price may be too low. If stock stays too long, check whether the price, quality or marketing is the problem. Review prices when supplier costs change instead of keeping the same price for months.",
        ],
      },
    ],
  },
  {
    slug: "how-to-keep-simple-bookkeeping",
    title: "How to Keep Simple Books for Your Small Business",
    excerpt: "You do not need a complex system to know if your business makes money. Here is a simple way to record income and expenses.",
    category: "Business",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Separate business and personal money",
        paragraphs: [
          "Use a separate M-Pesa line, till or bank account for business. Do not mix stock money with school fees, rent or personal shopping. When money is mixed, you cannot tell whether the business is making a profit, and tax filing becomes a guess.",
        ],
      },
      {
        heading: "Record every sale and expense",
        list: [
          "Write down the date, what you sold and the amount received each day.",
          "Keep receipts for stock, transport, rent, airtime and repairs.",
          "Save M-Pesa messages and download your monthly statement.",
          "Note money you take out for personal use and money you put in from your pocket.",
        ],
      },
      {
        heading: "Use a simple book or sheet",
        paragraphs: [
          "A notebook or a simple spreadsheet is enough to start. Have one page or sheet for money in and one for money out. At the end of each week, add them up. At the end of the month, subtract expenses from income to see your profit. Check your cash and M-Pesa balance against your records so mistakes show up early.",
        ],
      },
      {
        heading: "Make tax filing easy",
        paragraphs: [
          "Good records make VAT, PAYE and annual income tax returns much easier and cheaper to prepare. Keep receipts and statements for at least five years. If your business is growing or you have many suppliers, move to accounting software or hire a bookkeeper for a few hours a month.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-mpesa-pin",
    title: "How to Change or Reset Your M-Pesa PIN",
    excerpt: "Forgot your M-Pesa PIN or think someone knows it? Here is how to change it safely.",
    category: "M-Pesa & Money",
    date: "2026-12-09",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "If you know your current PIN",
        list: [
          "Dial *334# on your Safaricom line.",
          "Choose the M-Pesa menu and enter your current PIN.",
          "Open the settings or PIN option and choose to change your PIN.",
          "Enter a new PIN that is hard to guess, then confirm it.",
          "Keep the new PIN to yourself and never write it on your phone or ID.",
        ],
      },
      {
        heading: "If you forgot your PIN",
        paragraphs: [
          "Visit a Safaricom shop with your original national ID. Staff will verify the line is registered in your name and help you reset the PIN. You can also call Safaricom customer care on 100 for guidance. Never send your PIN or the reset code to anyone on WhatsApp or SMS.",
        ],
      },
      {
        heading: "If someone else knows your PIN",
        paragraphs: [
          "Change it at once and check your recent transactions. If money is missing, report to Safaricom on 100 and to the police. Do not use a PIN that is your birth year, phone number or 1234, because these are the first ones thieves try.",
        ],
      },
    ],
  },
  {
    slug: "how-to-pay-paybill-mpesa",
    title: "How to Pay a Paybill Number with M-Pesa",
    excerpt: "Paybills are used for bills, school fees, loans and online orders. Here is the correct way to pay one and avoid mistakes.",
    category: "M-Pesa & Money",
    date: "2026-12-08",
    readTime: "3 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Paybill is not Buy Goods",
        paragraphs: [
          "A Paybill has a business number and an account number. A till or Buy Goods number has only a till number. If the bill or seller gives you an account number too, it is a Paybill. Using the wrong menu can send your money to an account that cannot be traced to you.",
        ],
      },
      {
        heading: "Steps to pay",
        list: [
          "Dial *334# on your Safaricom line.",
          "Choose M-Pesa and enter your PIN.",
          "Select Lipa na M-Pesa, then Pay Bill.",
          "Enter the business number given to you.",
          "Enter the account number, for example your admission number, meter number or invoice number.",
          "Enter the amount and check the business name on the screen before you confirm.",
          "Wait for the SMS and keep the transaction code.",
        ],
      },
      {
        heading: "Check before you confirm",
        paragraphs: [
          "Make sure the account number is exactly what the office or seller told you. If the name on the screen is different from the organisation you expected, stop and check the number first. Keep the SMS receipt until the payment reflects in your account or bill.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-mpesa-app",
    title: "How to Use the M-Pesa App Safely",
    excerpt: "The M-Pesa app puts sending, paying and statements in one place. Here is how to set it up and use it safely.",
    category: "M-Pesa & Money",
    date: "2026-12-07",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Download and register",
        paragraphs: [
          "Download the official M-Pesa app from the Google Play Store or the App Store. Open it and register with your Safaricom number. The app will send a code to your phone to confirm it is you. Only use the official app, and check the publisher name before you install it.",
        ],
      },
      {
        heading: "What you can do",
        list: [
          "Send and receive money without typing USSD codes.",
          "Pay Paybill and till numbers and buy bundles or airtime.",
          "Check your balance and view your transaction history.",
          "Download your M-Pesa statement when you need it.",
          "Save or borrow where you have joined those services.",
        ],
      },
      {
        heading: "Keep it secure",
        paragraphs: [
          "Protect the app with your M-Pesa PIN and your phone screen lock. Turn on any biometric login the app offers. Never share the code sent to your phone, because Safaricom staff will not ask for it. If you lose your phone, call 100 to block your line and M-Pesa account at once.",
        ],
      },
      {
        heading: "Check before you pay",
        paragraphs: [
          "Read the name of the business or person shown before you confirm any payment. Be careful with links sent by strangers that look like M-Pesa pages. Type the details in the official app yourself instead of following links in messages.",
        ],
      },
    ],
  },
  {
    slug: "how-to-request-business-paybill-till",
    title: "How to Get a Paybill or Till Number for Your Business",
    excerpt: "Want customers to pay you through M-Pesa like a shop? Here is what Safaricom asks for when you apply for a till or Paybill.",
    category: "M-Pesa & Money",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Till or Paybill",
        paragraphs: [
          "A till number (Buy Goods) is best for a shop, salon or restaurant where customers pay at the counter. A Paybill is better when you need an account number per customer, for example school fees, rent or a membership. Many businesses start with a till and add a Paybill later.",
        ],
      },
      {
        heading: "What Safaricom will ask for",
        list: [
          "Business registration certificate or business name certificate.",
          "KRA PIN and a tax compliance certificate.",
          "County single business permit.",
          "National ID and KRA PIN of the owner or directors.",
          "Photos of the shop or business premises and its location.",
          "Bank account details in the business name.",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "Visit a Safaricom shop or an authorised business partner, or apply through the Safaricom business portal. Complete the application form and hand over the documents. Safaricom may visit the premises to confirm the business exists. Once approved, you get your till or Paybill number and a portal to view payments.",
        ],
      },
      {
        heading: "Use it to grow",
        paragraphs: [
          "Print the till or Paybill number on your receipts, signboard, website and WhatsApp profile. Check payments in your portal daily and match them with sales. Keep your bank details and KYC documents updated so payments are not held. We can connect your new Paybill or till to your website and stock system.",
        ],
      },
    ],
  },
  {
    slug: "how-to-manage-mpesa-loans",
    title: "How to Borrow and Repay M-Pesa Loans Safely",
    excerpt: "Fuliza, M-Shwari and similar loans are quick, but charges add up. Here is how to use them without getting trapped in debt.",
    category: "M-Pesa & Money",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "How these loans work",
        paragraphs: [
          "M-Pesa loans such as Fuliza overdrafts and M-Shwari loans let you borrow quickly from your phone. You pay a fee or interest, and some charge a daily fee until you repay. The charges look small per day but can become large over weeks. Read the charges shown in the app or menu before you borrow.",
        ],
      },
      {
        heading: "Borrow for the right reasons",
        list: [
          "Use a loan for stock or a bill that will bring money back soon, not for daily shopping.",
          "Borrow only the amount you can repay from the next income.",
          "Repay early if there is no penalty, because daily fees stop sooner.",
          "Avoid taking a new loan to pay an old one.",
        ],
      },
      {
        heading: "Keep your record clean",
        paragraphs: [
          "Check your loan balance and charges in the app every week. Pay on time so your limit is not frozen and your credit record stays clean. Lenders share repayment data with credit reference bureaus, so a mobile loan can affect a future bank loan.",
        ],
      },
      {
        heading: "If you are stuck in debt",
        paragraphs: [
          "List all your loans and their charges. Pay the most expensive ones first and talk to your lender about a payment plan. Do not borrow from a stranger or a quick-loan app that asks for a fee upfront to clear your loan. For serious debt, seek free help from a credit counsellor or your SACCO.",
        ],
      },
    ],
  },
  {
    slug: "how-to-spot-fake-online-shop-kenya",
    title: "How to Spot a Fake Online Shop in Kenya",
    excerpt: "Scammers open fake Facebook and Instagram shops every day. Check these warning signs before you send money for goods.",
    category: "Web & Business",
    date: "2026-12-04",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "The price is too good",
        paragraphs: [
          "A brand new phone, laptop or fridge at half the normal price is the oldest trick. Fake sellers use stolen photos and low prices to make you pay fast. Compare the price with several real shops and ask yourself why this one is much cheaper.",
        ],
      },
      {
        heading: "Check the page and the seller",
        list: [
          "Check when the page was created and whether it has real comments from different people.",
          "Search the page name and phone number online to see if others have complained.",
          "Use reverse image search to see if the photos were copied from another shop.",
          "Ask for the physical shop address and check it on Google Maps.",
        ],
      },
      {
        heading: "Look at how they ask for money",
        paragraphs: [
          "Be careful when a seller asks you to send money to a personal M-Pesa number instead of a till or Paybill in a business name. Be careful too if they refuse cash on delivery, rush you, or ask for a deposit through a link they sent. Check the business name shown before you confirm any payment.",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "If you are not sure about a new seller, buy a cheap item first and see how they handle it. Ask friends who have bought from them. Trusted shops allow you to see the item or pay on delivery. If you are scammed, report to the police and DCI with the chats, phone number and payment code.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-for-tvet-course",
    title: "How to Apply for a TVET Course in Kenya",
    excerpt: "Technical colleges teach practical skills that employers need. Here is how to choose a course, apply for a place and get funding.",
    category: "Education & Funding",
    date: "2026-12-03",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Choose a course and check accreditation",
        paragraphs: [
          "TVET stands for Technical and Vocational Education and Training. Courses include electrical work, plumbing, welding, hair dressing, ICT, catering, automotive mechanics and business. Check that the institution and the course are accredited by the Technical and Vocational Education and Training Authority (TVETA), because an accredited certificate is respected by employers.",
        ],
      },
      {
        heading: "How placement works",
        list: [
          "Government-sponsored places for TVET are placed through KUCCPS when the application window opens.",
          "You can also apply directly to a TVET institution as a self-sponsored student.",
          "Check the entry requirements, such as KCSE grade or a specific subject.",
          "Visit the institution or its website and confirm the course, duration and fee structure.",
        ],
      },
      {
        heading: "What to take when you apply",
        list: [
          "Your KCSE result slip or certificate.",
          "Your national ID or birth certificate.",
          "Passport photos.",
          "The completed application form and the application fee, if any.",
        ],
      },
      {
        heading: "Funding and after college",
        paragraphs: [
          "Students in accredited TVET institutions can apply for HELB or Higher Education Financing support through the official portals. Ask the institution about attachment and apprenticeship links with employers. Keep your certificate, result slip and attachment letters safe, because they help when you look for work or start your own business.",
        ],
      },
    ],
  },
  {
    slug: "how-to-transfer-learner-school-kenya",
    title: "How to Transfer a Learner to Another School in Kenya",
    excerpt: "Moving your child to a new school needs a release letter and an update in NEMIS. Here is the simple process.",
    category: "Education & Funding",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Find a school with a place first",
        paragraphs: [
          "Talk to the new school before you remove your child from the current one. Confirm that they have space in the right class and ask what they need for admission. A transfer is easiest at the end of a term or year, though it can happen mid-term if the family has moved.",
        ],
      },
      {
        heading: "Get the release letter",
        paragraphs: [
          "Ask the current school for a transfer or release letter and your child's records, such as the report form and a leaving certificate. Return school property like books and uniforms, and clear any fee balance or agree on a payment plan. Keep the release letter safe.",
        ],
      },
      {
        heading: "Admission at the new school",
        list: [
          "Take the release letter, birth certificate, previous reports and passport photos to the new school.",
          "Complete the admission forms and pay the required fees as agreed.",
          "Give the new school your child's birth certificate number or NEMIS number so they can update the learner record.",
          "Confirm that the old school has released the learner in NEMIS and the new school has admitted them.",
        ],
      },
      {
        heading: "If there is a problem",
        paragraphs: [
          "If a school refuses to release your child, or NEMIS does not show the transfer, visit the sub-county education office with your documents and ask for help. The education office can direct the school to complete the transfer. Keep copies of every letter and receipt.",
        ],
      },
    ],
  },
  {
    slug: "how-to-add-website-google-search-console",
    title: "How to Add Your Website to Google Search Console",
    excerpt: "Search Console shows how Google sees your site and helps you get new pages indexed. Here is how to set it up for free.",
    category: "Web & Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Why use Search Console",
        paragraphs: [
          "Google Search Console is a free tool from Google for website owners. It shows which pages Google has indexed, which searches bring visitors and any errors that stop pages from appearing. It also lets you submit your sitemap so new pages are found faster.",
        ],
      },
      {
        heading: "Add your website",
        list: [
          "Go to search.google.com/search-console and sign in with a Google account.",
          "Click Add property and choose the domain option, then type your domain, for example yourbusiness.co.ke.",
          "Verify the domain by adding the DNS record Google gives you at your domain registrar or host.",
          "If you cannot edit DNS, use the URL prefix option and verify with an HTML tag on your website.",
        ],
      },
      {
        heading: "Submit your sitemap",
        paragraphs: [
          "In the Sitemaps menu, enter your sitemap address, usually yourdomain.co.ke/sitemap.xml, and submit it. Google will read the list of pages and crawl them over time. Do not submit the same page many times. After you add new pages, Google usually finds them through the sitemap on its next visit.",
        ],
      },
      {
        heading: "Check it each month",
        paragraphs: [
          "Open the Pages report to see which pages are indexed and which have errors. Use the Performance report to see the search words people use to find you. Fix broken links and missing pages early. If Google shows a security or manual action notice, act on it quickly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-renew-domain-hosting-kenya",
    title: "How to Renew Your Domain and Web Hosting Before They Expire",
    excerpt: "An expired domain or hosting plan can take your website and email offline. Here is how to renew on time and avoid downtime.",
    category: "Web & Business",
    date: "2026-11-30",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Check your expiry dates",
        paragraphs: [
          "Your domain name and your hosting plan renew separately. Log in to your domain registrar and your hosting control panel and note both expiry dates. A domain often has a short grace period after expiry, but hosting can be suspended quickly and email may stop at once.",
        ],
      },
      {
        heading: "Renew early",
        list: [
          "Set a reminder 60 days before each expiry date.",
          "Pay the renewal invoice through the official portal or the payment details on your provider's website.",
          "Renew for more than one year if the discount is good and you plan to keep the business.",
          "Check that the contact email on the domain is active, so you receive renewal notices.",
        ],
      },
      {
        heading: "After you pay",
        paragraphs: [
          "Confirm that the new expiry date is shown in your account. Open your website on a phone and a computer and send a test email. If you moved hosts or changed nameservers, allow time for the changes to spread, which can take a few hours.",
        ],
      },
      {
        heading: "If your site already went offline",
        paragraphs: [
          "Contact your registrar or host at once. A domain in the redemption period costs more to recover, and someone else may buy it if you wait too long. Keep all login details in a safe place and enable two-factor login on the accounts. We help businesses with domains, hosting and renewals at Topaz Digital.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-succession-probate-kenya",
    title: "How to File a Succession Case and Get a Grant of Representation in Kenya",
    excerpt: "When a relative dies and leaves property, the family usually needs a grant before banks and lands offices release it. Here is how succession works.",
    category: "Business",
    date: "2026-12-19",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Why you need a grant",
        paragraphs: [
          "A grant of representation, also called letters of administration or probate, is a court order that allows someone to manage and share out the property of a person who died. Banks, land offices, insurers and mobile money services usually ask for it before releasing assets in the dead person's name. A death certificate alone is often not enough.",
        ],
      },
      {
        heading: "Where the case is filed",
        paragraphs: [
          "Succession cases are filed in the High Court or in a Magistrate's court with the right powers, depending on the value of the estate and where the dead person lived. In Muslim families, the case can go to the Kadhi's court. You can file through the Judiciary eFiling portal or at the court registry.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "The death certificate of the deceased.",
          "The ID or death certificate of the person applying.",
          "A list of the beneficiaries and their IDs or birth certificates.",
          "A list of the assets, such as land, vehicles, bank accounts and shares.",
          "A letter from the chief confirming the family details.",
          "A written will, if the deceased left one.",
        ],
      },
      {
        heading: "Steps in the case",
        list: [
          "Choose the administrator, usually a spouse, child or close relative the family agrees on.",
          "Fill in the petition for a grant and attach the documents.",
          "File the case, pay the court fee and serve the other beneficiaries.",
          "The court may publish a notice in the Kenya Gazette and give time for objections.",
          "After the court is satisfied, it issues a grant of representation.",
          "The administrator collects the assets, then applies for confirmation of the grant before sharing them out.",
        ],
      },
      {
        heading: "Keep it peaceful and lawful",
        paragraphs: [
          "Do not withdraw money or sell land before the grant is confirmed. Deal with family disagreements early, because objections can make the case take longer. A lawyer can help you prepare the papers correctly and avoid delays.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-small-claim-court-kenya",
    title: "How to File a Small Claim in the Small Claims Court",
    excerpt: "Someone owes you money and the amount is modest? The Small Claims Court offers a faster and simpler way to recover it.",
    category: "Business",
    date: "2026-12-18",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What the Small Claims Court handles",
        paragraphs: [
          "The Small Claims Court deals with money claims up to the limit set by law, such as unpaid debts, damaged goods, unpaid rent and breach of simple contracts. Cases are resolved faster than in normal courts, and the process is designed for ordinary people to use without a lawyer.",
        ],
      },
      {
        heading: "Before you file",
        list: [
          "Write down what happened, the dates and the amount owed.",
          "Collect proof such as agreements, invoices, receipts, chats and M-Pesa messages.",
          "Send the debtor a final written demand and give them a short time to pay.",
          "Find the correct name, phone number and address of the person or business you are suing.",
        ],
      },
      {
        heading: "How to file",
        list: [
          "Visit the Small Claims Court registry near you or use the Judiciary online services where available.",
          "Fill in the statement of claim form with your details and the facts of the claim.",
          "Attach copies of your evidence and pay the filing fee shown.",
          "The court serves the claim on the other party and gives a hearing date.",
          "Attend the hearing and bring your original documents and witnesses.",
        ],
      },
      {
        heading: "If you win",
        paragraphs: [
          "The court may order the other party to pay you. If they still refuse, ask the court how to enforce the decision. Keep every receipt and letter. If your claim is above the limit, you may need to file in a normal court, so check the limit before you file.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-crime-police-station-kenya",
    title: "How to Report a Crime at a Police Station in Kenya",
    excerpt: "A crime must be recorded before police can act. Here is how to make a report, get the OB number and keep proof.",
    category: "DCI & Police",
    date: "2026-12-17",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "In an emergency",
        paragraphs: [
          "If someone is in danger or a crime is happening now, call 999, 112 or 911 first. When it is safe, go to the nearest police station or DCI office. You can report at any station, though the case is usually handled by the station or DCI office where the crime happened.",
        ],
      },
      {
        heading: "When you reach the station",
        list: [
          "Tell the officer at the desk what happened, in order and with dates and places.",
          "Your report must be recorded in the Occurrence Book, known as the OB.",
          "Ask for the OB number and write it down with the date and station.",
          "Give your statement and sign it after reading it to check it is correct.",
          "Ask for a police abstract if you need it for insurance, court or other offices.",
        ],
      },
      {
        heading: "What to bring",
        list: [
          "Your national ID and your phone.",
          "Any evidence such as photos, videos, chats, receipts and transaction codes.",
          "Documents about the lost or damaged property, if you have them.",
        ],
      },
      {
        heading: "Follow up politely",
        paragraphs: [
          "Ask how the investigation will proceed and note the officer's name or contact. You can follow up at the station or DCI office and give more evidence. If an officer refuses to record your report, ask to see the station commander or the Officer Commanding Station. Keep all copies and stay calm and truthful.",
        ],
      },
    ],
  },
  {
    slug: "how-to-make-a-will-kenya",
    title: "How to Make a Valid Will in Kenya",
    excerpt: "A written will tells your family how to share your property and can prevent costly court disputes. Here is what makes a will valid.",
    category: "Business",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Why make a will",
        paragraphs: [
          "If you die without a valid will, the court and the law decide who inherits your property, and the process can take long. A will lets you choose your beneficiaries and the person who will manage your estate. You can write a will at any time as long as you are of sound mind and over 18.",
        ],
      },
      {
        heading: "Rules for a valid will",
        list: [
          "It must be in writing.",
          "It must be signed by you, or by someone you ask to sign in front of you.",
          "It must be signed by at least two witnesses, who also sign in your presence.",
          "The witnesses must not be beneficiaries, or their spouses, in the same will.",
          "It should be dated.",
        ],
      },
      {
        heading: "What to put inside",
        paragraphs: [
          "Write your full name and ID, list your property and say who gets it, and name an executor and a guardian for young children if needed. You can leave specific items to specific people and the rest to be shared in a stated way. Sign each page so nobody can change a page later.",
        ],
      },
      {
        heading: "Keep it safe",
        paragraphs: [
          "An advocate can prepare a clean will for you and keep an original copy. Keep another original in a safe place at home or with a trusted person. Tell your executor where the will is. If your property or family changes, update the will with a new one rather than changing pages by hand.",
        ],
      },
    ],
  },
  {
    slug: "how-to-buy-land-safely-kenya",
    title: "How to Buy Land in Kenya Without Being Conned",
    excerpt: "Land fraud is common in Kenya. Follow these checks before you pay even a shilling for a plot or farm.",
    category: "Business",
    date: "2026-12-14",
    readTime: "6 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Visit the land and check the seller",
        paragraphs: [
          "Go to the actual land with someone who knows the area. Confirm the boundaries, access and any people living or farming on it. Meet the seller and check their national ID. Ask neighbours about the land and whether anyone else claims it. Do not rely only on photos or a map.",
        ],
      },
      {
        heading: "Do an official search",
        list: [
          "Do a land search at the lands office or through Ardhisasa to see the registered owner and any debts or restrictions.",
          "Confirm the parcel number and the title details match the seller's documents.",
          "Check the survey map and the beacons with a licensed surveyor if you are unsure.",
          "If the land is agricultural, plan for Land Control Board consent before the sale is complete.",
        ],
      },
      {
        heading: "Use a written sale agreement",
        paragraphs: [
          "Have an advocate prepare or review the sale agreement. It should name the seller and buyer, the parcel number, the price, the deposit, the completion date and what happens if either side fails. Never pay the full price before the transfer is ready. Pay through traceable channels and get a signed receipt each time.",
        ],
      },
      {
        heading: "Complete the transfer properly",
        paragraphs: [
          "Get the Land Control Board consent where needed, pay stamp duty, and complete the transfer at the lands office or Ardhisasa. Only treat the land as yours once the transfer is registered and you receive the updated title or official record. Avoid rushing and avoid anyone who says you can skip the official steps.",
        ],
      },
      {
        heading: "Red flags",
        paragraphs: [
          "Walk away from a seller who refuses a search, pushes you to pay fast, cannot show ID, sells land with a cheap price far below the market, or asks you to pay into a stranger's phone. Fraud can take years to untangle, so take your time.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-land-control-board-consent",
    title: "How to Apply for Land Control Board Consent in Kenya",
    excerpt: "Selling or buying agricultural land requires approval from the local Land Control Board. Here is how the application works.",
    category: "Business",
    date: "2026-12-13",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why consent is needed",
        paragraphs: [
          "Land that is used for agriculture in Kenya falls under the Land Control Act. A sale, transfer, lease or subdivision of such land needs consent from the Land Control Board for that area. Without consent, the transaction can be declared invalid, so complete it before you pay the full price or take possession.",
        ],
      },
      {
        heading: "Where to apply",
        paragraphs: [
          "Applications go to the Land Control Board of the sub-county or district where the land is located. Forms are available at the area lands office or the County Commissioner's office. The board meets on set dates, usually once a month, so ask for the next sitting date.",
        ],
      },
      {
        heading: "What to attach",
        list: [
          "The completed application form signed by both buyer and seller.",
          "Copies of the title deed and the land search.",
          "The sale agreement, where one is already written.",
          "IDs of the buyer and seller, and the spouse's ID and consent where required.",
          "The required board fees and receipts.",
        ],
      },
      {
        heading: "At the board meeting",
        paragraphs: [
          "Both parties, and sometimes their spouses, may be asked to attend. The board checks that the sale is genuine and agreed. If it is approved, you get a signed consent which you then take to the lands office with the transfer documents. If it is refused, ask for the reasons and take advice before you continue.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-building-permit-kenya",
    title: "How to Apply for a Building Permit in Kenya",
    excerpt: "You cannot put up a house or shop without county approval. Here is the general process from drawings to certificate of occupation.",
    category: "Business",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Start with the county planning office",
        paragraphs: [
          "Building plans are approved by the county government where the plot is located. Visit the county planning or physical planning office early with your title deed and a survey plan. Ask for the current requirements, forms and fees, because each county sets its own rules and charges.",
        ],
      },
      {
        heading: "Get professional drawings",
        paragraphs: [
          "The drawings must be prepared and signed by registered professionals, such as an architect, engineer, surveyor or draughtsman, depending on the building. They include the site plan, floor plans, elevations, structural details and drainage. Using a qualified team saves you money later, because rejected plans must be redone.",
        ],
      },
      {
        heading: "Submit and pay",
        list: [
          "Complete the building plan application forms.",
          "Attach the title deed, land rates clearance and ID or company documents.",
          "Submit the plans at the county planning office and pay the scrutiny and approval fees.",
          "Answer any comments from the planners and resubmit corrected plans if needed.",
          "Collect the approved stamped plans before you start any work.",
        ],
      },
      {
        heading: "During and after construction",
        paragraphs: [
          "Build according to the approved plans. County inspectors may visit the site at stages such as foundation and roofing. Keep the approved plans on site. When the building is complete, apply for a certificate of occupation or compliance, which proves the building meets the approved plans and safety rules and is needed for water, power and some businesses.",
        ],
      },
    ],
  },
  {
    slug: "how-to-rent-house-safely-kenya",
    title: "How to Rent a House in Kenya Without Being Conned",
    excerpt: "Fake agents and double-let houses are a common problem. Check these things before you pay a deposit or rent.",
    category: "Business",
    date: "2026-12-11",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "View the house in person",
        paragraphs: [
          "Never pay for a house you have not entered and seen with your own eyes. Visit during the day and check water, electricity, security, neighbours and the condition of the house. If the agent says the house is occupied and asks for money before viewing, walk away.",
        ],
      },
      {
        heading: "Check the owner or agent",
        paragraphs: [
          "Ask for the landlord's ID and proof of ownership or a rates statement where possible. If an agent is involved, ask for a written authority from the owner. Ask other tenants in the building whether they pay rent to the same person. A genuine caretaker will not rush you.",
        ],
      },
      {
        heading: "Sign a written tenancy agreement",
        list: [
          "The monthly rent and the date it is due.",
          "The deposit amount and the conditions for refunding it.",
          "Who pays for water, electricity, garbage and repairs.",
          "Notice period for moving out or asking you to leave.",
          "The landlord's contact and bank or M-Pesa details in the agreement.",
        ],
      },
      {
        heading: "Pay safely and keep proof",
        paragraphs: [
          "Pay through the rent payment channel stated in the agreement and keep every receipt or M-Pesa message. Take photos of the house and a list of items such as keys and meters on the day you move in, signed by both sides. Keep your copy of the agreement safe, and do not pay cash to someone who cannot give an official receipt.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-cv-kenya",
    title: "How to Write a CV That Gets Interviews in Kenya",
    excerpt: "Employers spend only seconds on each CV. Here is a simple structure that shows your value and passes online screening.",
    category: "Business",
    date: "2026-12-10",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Keep it to one or two pages",
        paragraphs: [
          "Employers want a clear, short CV. Write in simple English and use a clean font. Save it as a PDF named with your full name, for example Jane_Wanjiku_CV.pdf. Do not add your ID number, tribe, marital status or religion, because they are not needed for the job.",
        ],
      },
      {
        heading: "Sections to include",
        list: [
          "Your name, phone number and a professional email address.",
          "A short profile of two or three lines saying what you do and your main strength.",
          "Work experience with job title, company, dates and what you achieved.",
          "Education and professional training, with dates.",
          "Skills that match the job, such as computer skills, languages or driving classes.",
          "Two or three referees with their title, phone and email, after asking their permission.",
        ],
      },
      {
        heading: "Show results, not just duties",
        paragraphs: [
          "Instead of writing that you handled sales, say how many customers you served or how you improved sales or reduced costs. Use real numbers you can defend. Write your experience from the newest job to the oldest. If you are a fresh graduate, include attachment, volunteer work, school leadership and projects.",
        ],
      },
      {
        heading: "Tailor it for each job",
        paragraphs: [
          "Read the job advert and use the same key words for skills and tasks that you truly have. This helps both the human reader and online applicant tracking systems. Check spelling and dates twice, and ask a friend to read it once before you send it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-prepare-job-interview-kenya",
    title: "How to Prepare for a Job Interview in Kenya",
    excerpt: "A good interview needs practice, research and the right documents. Use these steps to walk in confident.",
    category: "Business",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Know the employer and the job",
        paragraphs: [
          "Read the job advert again and look up the company website and social pages. Learn what they sell, who their customers are and what the role does. Prepare two or three examples from your past work or studies that show you can do the job. Even a small example from school, church, volunteer work or a family business counts.",
        ],
      },
      {
        heading: "Practice common questions",
        list: [
          "Tell us about yourself.",
          "Why do you want this job and this company?",
          "Tell us about a problem you solved or a time you worked in a team.",
          "What is your weakness, and what are you doing about it?",
          "Where do you see yourself in three to five years?",
        ],
      },
      {
        heading: "Prepare what to carry",
        paragraphs: [
          "Take printed copies of your CV, your original certificates, your ID and any licence or portfolio needed for the role. Know the exact location and plan to arrive 15 to 20 minutes early. Dress neatly and switch off your phone before you enter. Greet the interviewer and sit when asked.",
        ],
      },
      {
        heading: "Ask and follow up",
        paragraphs: [
          "At the end, ask one or two sensible questions about the role, the team or training. Do not ask about salary first unless the interviewer raises it. After the interview, a short thank-you message on email or WhatsApp is fine. If you do not get the job, ask politely for feedback so you can improve.",
        ],
      },
    ],
  },
  {
    slug: "how-to-avoid-fake-job-scam-kenya",
    title: "How to Avoid Fake Job Adverts and Recruitment Scams",
    excerpt: "Fake recruiters ask for money to get you a job. Learn the warning signs so you do not lose money or your documents.",
    category: "Business",
    date: "2026-12-08",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "A real job does not cost you money",
        paragraphs: [
          "Employers pay wages to workers, not the other way round. Anyone who asks for a fee for registration, training, background checks, medical tests, uniforms or to secure a vacancy is a red flag. Only use accredited hospitals and approved training providers when a genuine employer asks for such services, and always verify.",
        ],
      },
      {
        heading: "Check the employer",
        list: [
          "Look for the vacancy on the company's official careers page or verified social page.",
          "Check that the recruiter's email uses the company domain, not a free Gmail address.",
          "Search the company name, phone number and address online for complaints.",
          "Ask where the interview will take place. Be careful with interviews only on WhatsApp or at a private house.",
        ],
      },
      {
        heading: "Protect your private documents",
        paragraphs: [
          "Do not send your national ID, KRA PIN, bank details, or photos of your certificates before you meet a real employer. Never share M-Pesa PINs or pay for a supposed visa or job abroad through an agent who contacts you on social media. Verify foreign jobs with the National Employment Authority and licensed agencies.",
        ],
      },
      {
        heading: "If you are targeted",
        paragraphs: [
          "Stop sending money or documents as soon as you notice a problem. Report the person to the platform, the police or DCI with their number, account details and chats. Warn friends in job groups so they do not fall for the same advert. Real employers never demand payment to give you an offer letter.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-freelancing-kenya",
    title: "How to Start Freelancing in Kenya and Find Your First Clients",
    excerpt: "You can earn from writing, design, coding, bookkeeping or tutoring from home. Here are the basic steps to start professionally.",
    category: "Web & Business",
    date: "2026-12-07",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Pick one skill and get good at it",
        paragraphs: [
          "Choose a service you can deliver well, such as graphic design, web design, content writing, social media management, data entry, video editing or accounting. Learn the tools, practice on real projects and ask for honest feedback. You do not need every skill, just one that customers will pay for.",
        ],
      },
      {
        heading: "Build a simple portfolio",
        list: [
          "Make a one-page website or a PDF with samples of your best work.",
          "Use practice projects if you have not had paying clients yet.",
          "Create profiles on trusted freelance platforms and on LinkedIn.",
          "Ask happy clients for short written reviews and permission to show the work.",
        ],
      },
      {
        heading: "Price and get paid properly",
        paragraphs: [
          "Set a price per project or per hour that covers your time, tools and internet. Do not work for free beyond a small sample. Agree on the scope, number of revisions, deadline and payment terms in writing before you start. Ask for a deposit, often half for new clients, and deliver final files after full payment.",
        ],
      },
      {
        heading: "Find clients and stay legal",
        paragraphs: [
          "Tell your network what you do, share your work online and contact small businesses that need your service. Register a business name with eCitizen when income grows, keep records of all payments and declare your income for tax. Separate your business money from personal spending. Be reliable and reply on time; most new work comes from referrals.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-paid-foreign-clients-kenya",
    title: "How to Receive Payments from Foreign Clients in Kenya",
    excerpt: "Working for clients abroad? Here are the main ways to get paid, compare fees and stay on the right side of KRA.",
    category: "Web & Business",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Agree on the payment method first",
        paragraphs: [
          "Before you start work, agree with the client on how you will be paid, the currency and who pays the transfer fees. Get a simple written contract with the scope, amount, deadline and payment dates. For larger jobs, ask for a deposit before starting and the balance before sending final files.",
        ],
      },
      {
        heading: "Common ways to receive money",
        list: [
          "Freelance platforms such as Upwork or Fiverr, which hold the funds and pay out to your account.",
          "Online wallets and money transfer services like PayPal, Payoneer or Wise, depending on what is available for Kenyan users.",
          "Direct bank transfer to your bank in Kenya, using the SWIFT code and your account details.",
          "Mobile money only for small payments from clients who have a Kenyan line.",
        ],
      },
      {
        heading: "Compare fees before you choose",
        paragraphs: [
          "Check the receiving fee, the exchange rate margin and how long the money takes to arrive. A service with no fee may give a poor exchange rate. Withdraw in larger amounts to reduce fixed fees. Keep your bank or wallet documents ready for verification, because limits apply until your account is confirmed.",
        ],
      },
      {
        heading: "Keep records and pay tax",
        paragraphs: [
          "Download your statements every month and keep invoices for every job. Income from foreign clients is taxable in Kenya, so declare it in your KRA return. If you earn often, register a business name and keep a separate bank account. Be careful with clients who ask for refunds before paying or who want you to work without a deposit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-food-handler-medical-certificate",
    title: "How to Get a Food Handler Medical Certificate in Kenya",
    excerpt: "Anyone who handles food for sale needs a public health certificate. Here is how the medical test and certificate work.",
    category: "Health & SHA",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Who needs it",
        paragraphs: [
          "Cooks, waiters, hotel staff, butcher workers, food vendors, supermarket food handlers and anyone who prepares or serves food for the public must have a valid food handler medical certificate. County public health officers ask for it during inspections and when issuing or renewing a food business permit.",
        ],
      },
      {
        heading: "Where to go",
        paragraphs: [
          "Visit the public health office in your county or sub-county to get the application form and the list of approved facilities for the medical test. The test checks whether you carry germs that can spread through food. It may include stool and blood samples and a chest check. Bring your national ID and passport photos.",
        ],
      },
      {
        heading: "Steps to get the certificate",
        list: [
          "Pay the public health fee at the county revenue office and keep the receipt.",
          "Take the form and receipt to the designated health facility for the medical test.",
          "Collect the results when they are ready.",
          "Return the results to the public health office for the certificate.",
          "Collect the certificate and give a copy to your employer or keep it at the food business.",
        ],
      },
      {
        heading: "If you test positive",
        paragraphs: [
          "A positive result does not always stop you working forever. The health officer will guide you on treatment and when to be retested. Do not buy a certificate from the street or from an agent, because fake certificates are a serious offence and put customers at risk. Check the renewal date and apply again before it expires.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-scholarship-kenya",
    title: "How to Apply for a Scholarship in Kenya",
    excerpt: "Scholarships can cover school, college or university costs. Learn where to look and how to prepare a winning application.",
    category: "Education & Funding",
    date: "2026-12-04",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Where scholarships come from",
        paragraphs: [
          "Scholarships in Kenya come from county governments, companies, foundations, religious organisations, development partners and universities. Some cover full fees and living costs, while others pay part of the fees. Look for adverts on county websites, school notice boards, official company pages and trusted education portals.",
        ],
      },
      {
        heading: "Check if you qualify",
        list: [
          "Read the eligibility rules, such as age, county, course, grade or family income.",
          "Note the required documents and the deadline.",
          "Check whether the scholarship is for school, TVET, undergraduate or postgraduate study.",
          "Confirm that the application is free unless the official advert says otherwise.",
        ],
      },
      {
        heading: "Prepare a strong application",
        paragraphs: [
          "Collect your result slips, admission letter, fee structure, ID or birth certificate, and a letter from your school or local leader. Write a clear personal statement about your background, results, goals and why you need the support. Be honest and specific. Ask a teacher or mentor to read your essay and check for spelling mistakes.",
        ],
      },
      {
        heading: "Submit on time and follow up",
        paragraphs: [
          "Send your application before the deadline and keep a copy of everything you submitted. If shortlisted, prepare for an interview and bring original documents. Never pay a person who promises to secure a scholarship for you. Keep applying to several genuine opportunities, because competition is high.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-business-name-kenya",
    title: "How to Choose a Good Business Name in Kenya",
    excerpt: "Your business name is the first thing customers remember. Pick one that is easy, legal and available online.",
    category: "Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Make it easy to say and spell",
        paragraphs: [
          "A good name is short, easy to pronounce and easy to spell when someone hears it on the phone or radio. Avoid long names, strange spellings and numbers that confuse customers. Test the name by saying it aloud and asking a few people to write it down without help.",
        ],
      },
      {
        heading: "Check that the name is free",
        list: [
          "Search the name on the eCitizen Business Registration Service name search.",
          "Check the domain, for example yourname.co.ke, and the social media handles on Facebook, Instagram and TikTok.",
          "Search Google to see if another business in your field already uses a similar name or trademark.",
          "Avoid names that copy a famous brand or suggest you are part of a government office.",
        ],
      },
      {
        heading: "Think about growth",
        paragraphs: [
          "Do not pick a name that limits you to one product or one town if you plan to expand. A name like a personal name is fine for a law firm or salon, while a general name works better for a shop that may add products later. Keep it simple and professional.",
        ],
      },
      {
        heading: "Register and protect it",
        paragraphs: [
          "Reserve the name on eCitizen, register your business name or company, and get your KRA PIN. Register the matching domain name early. If you plan to build a strong brand, consider registering a trademark with KIPI. Use the same name on your signboard, invoice, WhatsApp Business profile and website.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-website-ssl-security",
    title: "How to Check If Your Website Is Secure (HTTPS and SSL)",
    excerpt: "Visitors trust a site with a padlock and warn against one without it. Here is how to check your SSL and fix common problems.",
    category: "Web & Business",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What SSL does",
        paragraphs: [
          "An SSL certificate encrypts the data between your website and a visitor's browser. It makes the address start with https and shows a padlock. Without it, browsers mark your site as Not secure, and customers may fear paying or sending their details.",
        ],
      },
      {
        heading: "How to check",
        list: [
          "Open your website and look at the address bar for https and the padlock.",
          "Click the padlock and view the certificate details and expiry date.",
          "Check pages with forms, cart or login, because they need SSL most.",
          "Use a free online SSL test tool to find errors and expiring certificates.",
        ],
      },
      {
        heading: "How to get SSL",
        paragraphs: [
          "Most hosting panels today offer free SSL certificates such as Let's Encrypt, or include SSL in the plan. Ask your host or install it from your control panel. A paid certificate with warranty is also fine for online shops. Set the site to redirect all visitors to the https version.",
        ],
      },
      {
        heading: "Fix mixed content",
        paragraphs: [
          "If the padlock is missing on some pages, the page may load images, scripts or styles over http instead of https. This is called mixed content. Update the links in your website or database and use a plugin to fix the remaining ones. Check again after a day and make sure your SSL renews automatically before it expires.",
        ],
      },
    ],
  },
  {
    slug: "how-to-speed-up-wordpress-website",
    title: "How to Make Your WordPress Website Faster",
    excerpt: "Slow sites lose customers and rank lower on Google. These practical steps speed up most small business WordPress sites.",
    category: "Web & Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Measure first",
        paragraphs: [
          "Test your home page and a product or service page with Google PageSpeed Insights. It shows a score for phones and computers and tells you what to fix. Save the results so you can compare after your changes. Most visitors in Kenya use phones and mobile data, so focus on the phone score first.",
        ],
      },
      {
        heading: "Reduce image size",
        paragraphs: [
          "Large photos are the main reason many websites are slow. Resize images to the size they display on the page, compress them and use WebP format where possible. Add lazy loading so images below the first screen load only when needed. Do not upload a 5 MB phone photo straight to your website.",
        ],
      },
      {
        heading: "Use caching and good hosting",
        list: [
          "Install a caching plugin and enable page cache and browser cache.",
          "Minify CSS and JavaScript and combine files where your plugin allows.",
          "Delete unused plugins and themes, and keep the rest updated.",
          "Use a quality host with enough memory and a current PHP version.",
          "Consider a content delivery network if many visitors come from other countries.",
        ],
      },
      {
        heading: "Test after each change",
        paragraphs: [
          "Change one thing at a time and test the site on a phone. Clearing cache may be needed before you see improvements. Do not install several caching plugins together, because they can conflict and break pages. If you are not sure, ask your developer or host for help before making big changes.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-used-car-before-buying",
    title: "How to Check a Used Car Before You Buy It in Kenya",
    excerpt: "A cheap used car can become an expensive problem. Do these checks on the papers, the history and the engine before you pay.",
    category: "NTSA & Vehicles",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check the papers and seller",
        list: [
          "Match the seller's national ID with the name on the logbook.",
          "Ask for the original logbook and check the chassis and engine numbers against the vehicle.",
          "Run an NTSA service check or inspection to see the vehicle record and any issues.",
          "Confirm there is no loan, court order or ownership dispute on the car.",
        ],
      },
      {
        heading: "Take a mechanic",
        paragraphs: [
          "Do not judge a car by how clean it looks. Take a trusted mechanic for a test drive and inspection. Check the engine, gearbox, suspension, tyres, air conditioning, electricals and whether the body has been repainted after an accident. Ask to see the service records and check the mileage history.",
        ],
      },
      {
        heading: "Test drive properly",
        paragraphs: [
          "Drive on different roads, including a rough road and a slope if possible. Listen for strange noises, check for smoke, test the brakes and steering, and try all the switches. Start the engine when it is cold, because some problems only show then. Ask the seller to let the inspection happen on a garage lift.",
        ],
      },
      {
        heading: "Pay and transfer safely",
        paragraphs: [
          "Agree the price in writing and use a sale agreement. Pay through the bank or traceable M-Pesa and get a receipt. Never pay before you have verified the logbook and the car. After the sale, complete the ownership transfer on the NTSA portal and get a new logbook in your name. Buy the right insurance before you drive it home.",
        ],
      },
    ],
  },
  {
    slug: "how-to-claim-car-insurance-accident-kenya",
    title: "How to Claim Car Insurance After an Accident in Kenya",
    excerpt: "Had an accident? Your actions in the first hours and days decide whether your insurance claim is paid.",
    category: "NTSA & Vehicles",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Safety first at the scene",
        paragraphs: [
          "Stop and check if anyone is hurt. Call 999, 112 or 911 for an ambulance and police if there are injuries or serious damage. Do not move a badly damaged vehicle unless it blocks traffic. Take photos of the vehicles, plates, damage, road and surroundings. Exchange names, phone numbers and insurance details with the other driver.",
        ],
      },
      {
        heading: "Report to police and your insurer",
        list: [
          "Report the accident at the nearest police station and get a police abstract.",
          "Call your insurer or agent as soon as possible, usually within 24 hours.",
          "Give the insured car's registration, your policy number and what happened.",
          "Ask what documents they need and whether an assessor will inspect the car.",
        ],
      },
      {
        heading: "Do not admit fault or settle by yourself",
        paragraphs: [
          "Do not admit blame at the scene or agree to pay the other side privately before your insurer advises you. Do not let a stranger take your car to a garage you do not know. Follow the insurer's instructions for towing and assessment. Take photos and keep receipts for any money you spend after the accident.",
        ],
      },
      {
        heading: "Complete the claim papers",
        paragraphs: [
          "Fill in the claim form with correct details and attach the police abstract, your ID, driving licence, logbook and photos. If the car is written off or the repair quote is high, ask the assessor to explain the decision. Follow up with the insurer in writing and keep copies of all letters and messages. If the claim is delayed unfairly, ask your agent for the complaints process.",
        ],
      },
    ],
  },
  {
    slug: "how-to-change-name-after-marriage-kenya",
    title: "How to Change Your Name After Marriage in Kenya",
    excerpt: "Many people adopt a spouse's surname after marriage. Here is how to update your ID, KRA and other records in the right order.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "You can keep or change your name",
        paragraphs: [
          "In Kenya, marriage does not force you to change your name. You can keep your maiden name, use both names, or adopt your spouse's surname. If you decide to change it, use your marriage certificate as the main proof. For a change that is not linked to marriage, you usually need a deed poll prepared by an advocate.",
        ],
      },
      {
        heading: "Start with your national ID",
        paragraphs: [
          "Take your original national ID, the marriage certificate and a copy of your spouse's ID to a registrar of persons office or Huduma Centre. Apply for the change of particulars on your ID. The officer will tell you the fee and when the updated card is ready. Keep the acknowledgement slip.",
        ],
      },
      {
        heading: "Update other records in this order",
        list: [
          "KRA PIN details on iTax, and download the new PIN certificate.",
          "Your bank, SACCO and M-Pesa registration details.",
          "Your passport and driving licence at Immigration and NTSA.",
          "Your employer, NSSF, SHA and insurance records.",
          "Your title deed or lease if your name is on land documents.",
        ],
      },
      {
        heading: "Keep proof of the change",
        paragraphs: [
          "Carry a certified copy of the marriage certificate and the old ID until every office is updated. Some offices may ask for an affidavit linking your old and new names. Keep a copy of the new ID and the marriage certificate in your file. If a bank or office delays, write a short request and attach the documents.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-missing-person-kenya",
    title: "How to Report a Missing Person in Kenya",
    excerpt: "Do not wait to report someone missing. Here is what to take to the police and how to help the search.",
    category: "DCI & Police",
    date: "2026-12-18",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Report at once",
        paragraphs: [
          "There is no waiting period before you can report a missing person. Go to the nearest police station as soon as you are worried, especially if the person is a child, elderly, sick or may be in danger. You can also call the emergency numbers 999, 112 or 911 if the situation is urgent.",
        ],
      },
      {
        heading: "What to give the police",
        list: [
          "A recent clear photo of the missing person.",
          "Their name, age, height, clothes worn and any marks or tattoos.",
          "Where and when they were last seen, and who they were with.",
          "Their phone number, ID number and any health condition or medication.",
          "Your own ID and phone number, and the OB number of the report.",
        ],
      },
      {
        heading: "Help the search",
        paragraphs: [
          "Check hospitals, relatives, friends, bus stages, work and places the person often visits. Share the photo and last known location on social media, and report to the police if anyone asks for money to reveal where the person is. The DCI and local police can use their network to follow leads. Keep the OB number and the name of the officer handling the case.",
        ],
      },
      {
        heading: "Beware of fake ransom demands",
        paragraphs: [
          "Scammers sometimes call families saying they have the missing person and demand money. Do not send money. Ask questions that a real captor or police would not expect, record the caller's number, and give the information to the police at once.",
        ],
      },
    ],
  },
  {
    slug: "how-to-certify-documents-kenya",
    title: "How to Certify Copies of Your Documents in Kenya",
    excerpt: "Many offices and job applications ask for certified copies. Here is who can certify them and how to get it done properly.",
    category: "Business",
    date: "2026-12-17",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Who can certify a copy",
        paragraphs: [
          "In Kenya, an advocate, magistrate or commissioner for oaths can certify that a copy matches the original document. In practice, most people use an advocate. Take the original document and the photocopy to the advocate's office. The advocate checks that they match and stamps and signs the copy.",
        ],
      },
      { 
        heading: "What a good certified copy shows",
        list: [
          "The words Certified true copy of the original.",
          "The advocate's signature, stamp, name and date.",
          "The copy is clear and complete, with no missing pages or corners.",
        ],
      },
      {
        heading: "For affidavits and sworn statements",
        paragraphs: [
          "Affidavits must be sworn before a commissioner for oaths, notary public or magistrate. Sign the document only in front of that officer, after they have read it to you or you have read it yourself. Never sign an affidavit in advance and ask someone to stamp it later.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Make clean photocopies before you go, so you do not pay extra at the office. Ask for several certified copies of important documents such as your ID, KRA PIN and certificates. Some offices only accept certified copies made recently, so check how old the copy can be. Never certify your own documents or let a stranger alter a certified copy.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-vat-return-itax",
    title: "How to File a Monthly VAT Return on iTax",
    excerpt: "VAT registered businesses must file a return every month, even when there are no sales. Here is how to do it and avoid penalties.",
    category: "KRA & Tax",
    date: "2026-12-16",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "File every month, even when sales are zero",
        paragraphs: [
          "Once your business is registered for VAT, you must file a VAT return for each month, even if you made no sales. The return is usually due by the 20th of the following month, so check the exact due date on iTax. Late filing and late payment attract penalties and interest.",
        ],
      },
      {
        heading: "What you need before you file",
        list: [
          "Your VAT sales invoices and eTIMS records for the month.",
          "Purchase invoices for business expenses that carry VAT.",
          "Import documents and customs entries where you imported goods.",
          "Credit notes for goods returned by customers or returned to suppliers.",
          "Your iTax login details.",
        ],
      },
      {
        heading: "Steps on iTax",
        list: [
          "Log in to iTax and open the VAT return for the correct month.",
          "Enter your total sales and the output VAT charged.",
          "Enter your purchases and the input VAT paid where allowed.",
          "Check the figures and submit the return.",
          "If tax is due, generate the payment slip and pay before the due date through the Paybill or bank channel shown.",
          "Download and keep the acknowledgement and receipt.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Do not claim input VAT without a valid tax invoice that shows the supplier's PIN. Do not file late because you are waiting for a customer to pay; VAT is due on the invoice date, not when the customer pays. Keep your records for at least five years. When unsure, ask a qualified accountant to review your return before you submit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-motorcycle-driving-licence",
    title: "How to Get a Motorcycle Driving Licence in Kenya",
    excerpt: "Riding a motorcycle or scooter on the road needs a valid licence. Here is the training and test process.",
    category: "NTSA & Vehicles",
    date: "2026-12-15",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Train at a registered driving school",
        paragraphs: [
          "You must learn to ride at a driving school recognised by NTSA. The school teaches road signs, safety, balance and traffic rules for motorcycles. Ask for a school with a good record on motorcycle training and enough practice time on a safe ground.",
        ],
      },
      {
        heading: "What you need to start",
        list: [
          "Your national ID and two passport photos.",
          "A provisional driving licence, which you get through the NTSA portal on eCitizen.",
          "A medical check, where the school or NTSA asks for it.",
          "Training fees for the driving school and test fees for NTSA.",
        ],
      },
      {
        heading: "Tests to pass",
        paragraphs: [
          "You first sit a theory test on road signs and traffic rules at an NTSA testing centre. After passing, you take riding lessons and then the practical test on a motorcycle. The examiner checks control, balance, observation, braking and how you handle traffic. Carry your provisional licence to every lesson and test.",
        ],
      },
      {
        heading: "Get your smart driving licence",
        paragraphs: [
          "When you pass, apply for the smart driving licence for the motorcycle class through the NTSA portal. Pay the fee, do the biometrics and collect the card when notified. Always wear a helmet, carry your licence and ride only a motorcycle that is registered and insured.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-motorcycle-kenya",
    title: "How to Register a Motorcycle in Kenya",
    excerpt: "Bought a new or imported motorcycle? It must be registered before you ride it on the road. Here are the main steps.",
    category: "NTSA & Vehicles",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Clear customs first",
        paragraphs: [
          "If the motorcycle was imported, it must be cleared by KRA customs and you need the import documents, invoice and release papers. For a new motorcycle bought locally, the dealer usually provides the invoice, customs documents and the manufacturer's details. Keep all these papers, because NTSA will ask for them.",
        ],
      },
      {
        heading: "Inspection and registration",
        list: [
          "Book an NTSA vehicle inspection for the motorcycle and take it for the check.",
          "Create or log in to your NTSA account on the TIMS portal through eCitizen.",
          "Open the new registration service and enter the chassis number, engine number, make, model and year.",
          "Upload the invoice, import papers and your national ID or business documents.",
          "Pay the registration and number plate fees shown, then collect the plates and logbook as instructed.",
        ],
      },
      {
        heading: "Insure before you ride",
        paragraphs: [
          "Register the motorcycle for insurance and get a valid certificate, at least third party cover. If you plan to carry passengers for pay, check whether you also need a PSV licence and a PSV badge. Riding without registration or insurance can lead to a fine and the motorcycle being impounded.",
        ],
      },
      {
        heading: "Keep the logbook safe",
        paragraphs: [
          "The logbook is proof of ownership. Keep the original in a safe place and carry a copy when riding. If you sell the motorcycle, complete the transfer on the NTSA portal so the records show the new owner. If you lose the logbook, apply for a duplicate.",
        ],
      },
    ],
  },
  {
    slug: "how-to-open-bank-account-kenya",
    title: "How to Open a Personal Bank Account in Kenya",
    excerpt: "A bank account keeps your money safe and helps with rent, salary and loans. Here are the usual requirements and steps.",
    category: "M-Pesa & Money",
    date: "2026-12-13",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Choose the right account",
        paragraphs: [
          "Compare accounts from different banks. Check the monthly fee, minimum balance, ATM charges, mobile banking fees and how easy it is to deposit and withdraw near your home or work. A simple savings or current account is enough for most people. Ask about the cost of the debit card before you sign up.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "Your original national ID or passport.",
          "Your KRA PIN certificate.",
          "Two passport photos, if the bank asks for them.",
          "Proof of address, such as a utility bill, lease or a letter from your employer or chief.",
          "Your phone number registered in your own name and a recent M-Pesa statement if asked.",
          "Next of kin details and the minimum opening deposit, if any.",
        ],
      },
      {
        heading: "At the branch or online",
        paragraphs: [
          "Many banks let you start the application online or through their app, then visit a branch for verification. At the branch, complete the forms, give your details and sign the specimen card. Choose your PIN at the ATM or on the app and never share it. Download the banking app and check that your phone number is correctly linked.",
        ],
      },
      {
        heading: "Use it safely",
        paragraphs: [
          "Keep your debit card and PIN apart, and never share OTP codes. Check your statement monthly for strange transactions. Report a lost card or phone to the bank at once. Do not let a bank agent or a friend operate your account for you.",
        ],
      },
    ],
  },
  {
    slug: "how-to-open-company-bank-account",
    title: "How to Open a Bank Account for Your Company in Kenya",
    excerpt: "A company account keeps business money separate from personal money. Here is the paperwork banks usually ask for.",
    category: "Business",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why a company account matters",
        paragraphs: [
          "Banks, suppliers and lenders expect a company to have its own account in the company name. It keeps your records clean, makes tax filing easier and shows customers that the business is real. Avoid using your personal M-Pesa or bank account for company money.",
        ],
      },
      {
        heading: "Documents most banks ask for",
        list: [
          "Certificate of incorporation and the company KRA PIN certificate.",
          "Latest CR12 showing directors and shareholders.",
          "Board resolution approving the account opening and naming the signatories.",
          "IDs, KRA PINs and passport photos of directors and signatories.",
          "Beneficial ownership declaration and company registered address.",
          "Business permit or proof of business activity and proof of address.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Compare accounts for companies and check monthly fees and transaction charges.",
          "Book an appointment with the bank's business banking team.",
          "Attend with the directors and signatories and all original documents.",
          "Complete the KYC forms, sign the mandate and deposit the minimum opening amount.",
          "Get the account details in writing and request a debit card and online banking.",
        ],
      },
      {
        heading: "After opening",
        paragraphs: [
          "Update the account details with KRA, NSSF, suppliers and customers. Keep the board resolution and bank mandate copies in your company file. If you change directors or signatories later, pass a new resolution and inform the bank. Monthly bank statements make bookkeeping and tax returns much easier.",
        ],
      },
    ],
  },
  {
    slug: "how-to-join-sacco-safely",
    title: "How to Join a SACCO Safely in Kenya",
    excerpt: "SACCOs offer savings and affordable loans to members. Check these points before you put your money in one.",
    category: "M-Pesa & Money",
    date: "2026-12-11",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check that it is licensed",
        paragraphs: [
          "A SACCO that takes deposits from the public must be licensed and supervised by SASRA. Check the list of licensed SACCOs on the SASRA website before you join. Be careful of groups that promise very high returns, pay agents a commission for new members, or cannot show you audited accounts. Those may be pyramid schemes, not SACCOs.",
        ],
      },
      {
        heading: "Understand shares and deposits",
        paragraphs: [
          "SACCOs usually ask for a membership fee, shares and monthly savings deposits. Shares make you an owner, while deposits are your savings. Before you join, ask how much is required, how often you must save, and what happens if you stop saving. Get the rules and fee schedule in writing.",
        ],
      },
      {
        heading: "Steps to join",
        list: [
          "Visit the SACCO office or its official website and ask for the membership rules.",
          "Fill in the membership form and attach your ID, KRA PIN, passport photo and phone number.",
          "Pay the membership fee and initial shares or deposits through the official channels.",
          "Keep every receipt and check that your name appears in the members register.",
          "Attend the annual general meeting to hear how the money is managed.",
        ],
      },
      {
        heading: "Borrow carefully",
        paragraphs: [
          "SACCO loans are usually based on your savings history, so a longer record helps. Read the loan rules on interest, guarantors, repayment period and default penalties. Do not guarantee loans for more people than you can afford. If something looks wrong, report to the SACCO's management and to SASRA.",
        ],
      },
    ],
  },
  {
    slug: "how-to-become-government-supplier-kenya",
    title: "How to Become a Government Supplier in Kenya",
    excerpt: "Governments and counties buy goods and services from private businesses. Here is how to get your business ready and find real tenders.",
    category: "Business",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Get your business papers ready",
        paragraphs: [
          "Most public tenders ask for the same basic documents. Prepare a folder with your business registration, KRA PIN, a valid Tax Compliance Certificate, county business permit, bank account details, IDs of directors and a company profile. Having these ready lets you reply fast when a tender opens.",
        ],
      },
      {
        heading: "Find tenders",
        list: [
          "Check the Public Procurement Information Portal and the websites or notice boards of the county or government agency.",
          "Read the tender notice and the bid document carefully for the scope and requirements.",
          "Register with the relevant procurement entity where it has a supplier register.",
          "Join a local business association to hear about open tenders and training.",
        ],
      },
      {
        heading: "Prepare a winning bid",
        paragraphs: [
          "Read every page of the bid document and make a checklist of the required forms and attachments. Price your goods or services realistically, including transport and taxes. Write a clear capability statement showing similar work you have done. Submit before the deadline and get a receipt or proof of submission.",
        ],
      },
      {
        heading: "Stay clean and patient",
        paragraphs: [
          "Never pay a bribe or a middleman who promises a tender win. Public tenders are decided by committees, and bids must follow the rules. Payments can take time after delivery, so plan your cash flow before you take a big contract. Keep copies of every bid, contract, delivery note and invoice.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-partnership-agreement",
    title: "How to Write a Simple Partnership Agreement in Kenya",
    excerpt: "Going into business with a friend or family member? A written agreement prevents most disputes. Here is what to include.",
    category: "Business",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Write it before money comes in",
        paragraphs: [
          "Many partnerships break because the partners never agreed on the basics. Write and sign an agreement before the business starts or before new money is put in. Use simple English, and ask an advocate to check it so it matches Kenyan law.",
        ],
      },
      {
        heading: "What the agreement should cover",
        list: [
          "The partners' names and the business name and purpose.",
          "How much each partner contributes in money, stock, equipment or work.",
          "How profits and losses are shared and how much each partner can withdraw.",
          "Who does which job and who can sign cheques or buy on credit.",
          "How big decisions are made, for example when all partners must agree.",
          "What happens if a partner wants to leave, dies, or a new partner wants to join.",
          "How disputes will be settled and how the partnership can be closed.",
        ],
      },
      {
        heading: "Sign and keep copies",
        paragraphs: [
          "Every partner signs and dates the agreement. Have a witness sign too, and keep a copy each. Attach lists of assets each partner brings and who owns what. If the business buys land, vehicles or equipment later, write down the ownership clearly.",
        ],
      },
      {
        heading: "Review it as you grow",
        paragraphs: [
          "Meet regularly and check whether the agreement still matches the business. If something changes, write an amendment and have all partners sign it. Keep business money in a separate account and keep records. A clear agreement protects the friendship as well as the business.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-service-contract-kenya",
    title: "How to Write a Simple Service Contract for Your Business",
    excerpt: "A written contract protects you and your customer. Here are the key parts to include for any service you offer.",
    category: "Business",
    date: "2026-12-08",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Agree in writing before you start",
        paragraphs: [
          "A WhatsApp message helps, but a proper contract is better when money and deadlines are involved. Keep the contract short and clear, one or two pages if the job is simple. Both sides should read and sign it before work begins.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "Names and details of the client and the service provider.",
          "Exactly what work or goods are included, and what is not included.",
          "Dates for starting, delivering and finishing the work.",
          "The price, deposit, payment stages and due dates.",
          "How changes to the scope are agreed and charged.",
          "Who owns the work, such as designs, photos or code, after payment.",
          "How either side can end the contract and what happens to payments already made.",
          "How disagreements will be resolved.",
        ],
      },
      {
        heading: "Protect your payment",
        paragraphs: [
          "Ask for a deposit before you buy materials or start work, and state when the balance is due. For website or design work, hand over final files only after full payment unless you agreed otherwise. Send invoices with the contract number and keep proof of delivery of the work.",
        ],
      },
      {
        heading: "Keep records",
        paragraphs: [
          "Keep a signed copy of the contract, changes agreed later, invoices and payment receipts in one folder. If the customer delays payment, send a polite reminder quoting the contract. For large jobs, ask an advocate to prepare or review the contract.",
        ],
      },
    ],
  },
  {
    slug: "how-to-recover-debt-business-kenya",
    title: "How to Recover Money Owed to Your Business in Kenya",
    excerpt: "Unpaid invoices hurt small businesses. Follow these steps to collect your money without breaking the law.",
    category: "Business",
    date: "2026-12-07",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Act early",
        paragraphs: [
          "Do not wait months until the customer forgets you. Call or message a few days after the due date and ask politely when payment will be made. Record what they promise and the date. Send a written reminder by email or WhatsApp with the invoice number, amount and due date.",
        ],
      },
      {
        heading: "Send a formal demand letter",
        paragraphs: [
          "If reminders do not work, send a demand letter giving a final deadline, for example seven or fourteen days. State the amount owed, the goods or services delivered and what you will do if they do not pay. An advocate can write this letter for you. Keep a copy and proof that you sent it.",
        ],
      },
      {
        heading: "Try to agree on a payment plan",
        paragraphs: [
          "If the customer is honest but short of money, agree on instalments in writing. Make sure the plan states the dates and what happens if a payment is missed. Accept payments through traceable channels and send a receipt each time. Do not accept goods or promises you cannot verify.",
        ],
      },
      {
        heading: "Use the courts or a mediator",
        paragraphs: [
          "For small amounts, file a claim in the Small Claims Court. For larger debts, consult an advocate about suing or using mediation. Never threaten violence, damage property, embarrass the debtor publicly or seize their goods by yourself, because you can be arrested. Keep invoices, delivery notes, chats and payment records ready.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-contractor-nca",
    title: "How to Register as a Contractor with the National Construction Authority",
    excerpt: "To take construction jobs as a registered contractor in Kenya, you need an NCA certificate. Here is how registration works.",
    category: "Business",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why NCA registration matters",
        paragraphs: [
          "The National Construction Authority (NCA) registers contractors who build, renovate or maintain buildings and other works. Many clients, county offices and tender documents ask for a valid NCA certificate. Working without registration when it is required can lead to penalties.",
        ],
      },
      {
        heading: "What NCA looks at",
        list: [
          "Your company or business registration and KRA PIN.",
          "Directors' IDs and qualifications.",
          "Technical staff and registered professionals available to the firm.",
          "Owned or hired equipment, vehicles and a physical office.",
          "Past projects and experience in the type of work you want to do.",
          "The category you apply for, based on the value of projects you can handle.",
        ],
      },
      {
        heading: "Steps to register",
        list: [
          "Create an account on the NCA online portal and read the current requirements and fees.",
          "Choose the right registration category and class for your business.",
          "Fill in the application, upload the documents and pay the fee shown.",
          "Respond to any queries from NCA and attend inspection if required.",
          "Download or collect your registration certificate and keep it current.",
        ],
      },
      {
        heading: "Renew and grow",
        paragraphs: [
          "NCA registration must be renewed, so note the expiry date. Update NCA when directors, staff or equipment change. As you complete more projects, you can apply for a higher category. Keep project records, completion certificates and tax documents in good order.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-new-electricity-connection-kplc",
    title: "How to Apply for a New Electricity Connection in Kenya",
    excerpt: "Building a house or shop and need power? Here is the general process for getting a new Kenya Power connection and meter.",
    category: "Business",
    date: "2026-12-05",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Apply with Kenya Power",
        paragraphs: [
          "New electricity connections are handled by Kenya Power. Apply at a Kenya Power office, through the official customer service app or the channels shown on their website. You can apply as an individual or as a business. The process involves an application, a site survey, a quotation, payment and installation.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "Your national ID or business registration documents.",
          "KRA PIN for a business or a formal account.",
          "Proof that you own or occupy the property, such as a title deed, lease, sale agreement or letter from the owner.",
          "A sketch map and GPS location or landmarks for the plot.",
          "A phone number and email for updates.",
        ],
      },
      {
        heading: "Survey, quotation and payment",
        paragraphs: [
          "Kenya Power staff or contractors will visit the site to check the distance to the nearest power line and the load you need. You then receive a quotation showing the cost of the connection. Pay only through the official channels shown on the quotation and keep the receipt. Do not pay cash to someone who claims to connect you quickly.",
        ],
      },
      {
        heading: "Wiring and meter installation",
        paragraphs: [
          "Have the house or shop wired by a licensed electrician, because the wiring must pass inspection. After payment and inspection, Kenya Power installs the meter and gives you an account number. Buy tokens or pay your bill through the official channels. Keep all receipts and the account details safe.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-power-outage-kplc",
    title: "How to Report a Power Outage or Blackout to Kenya Power",
    excerpt: "Lost power at home or work? Follow these quick checks, then report the outage so Kenya Power can fix it.",
    category: "Business",
    date: "2026-12-04",
    readTime: "3 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Check your own supply first",
        list: [
          "Confirm you have tokens or credit on your meter and the meter is not showing a debt or disconnected status.",
          "Check the main switch and the circuit breakers in your house.",
          "Ask neighbours if they also have power.",
          "Look outside for fallen lines, sparks or a damaged transformer.",
        ],
      },
      {
        heading: "Report the outage",
        paragraphs: [
          "Report through the official Kenya Power channels shown on your bill or app, such as the customer care number or self-service portal. Give your meter number or account number, your location, a landmark and what you can see, for example a blown transformer or a snapped line. Write down the reference or ticket number they give you.",
        ],
      },
      {
        heading: "If it is only your house",
        paragraphs: [
          "If neighbours have power and you do not, the problem may be your meter, wiring or an unpaid bill. Check your account before you spend money. Call an electrician or Kenya Power to test the meter. Do not open the meter box or tamper with cables yourself, because that is dangerous and illegal.",
        ],
      },
      {
        heading: "Stay safe",
        paragraphs: [
          "Keep away from fallen power lines and keep children and animals away too. Warn neighbours and call the emergency number for danger. Switch off appliances before power returns to avoid damage from a surge. If the outage lasts long, keep food safe and use phone lights or torches instead of candles.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-facebook-page-business",
    title: "How to Create a Facebook Page for Your Business in Kenya",
    excerpt: "A Facebook page gives your shop a public profile and a way to chat with customers. Here is how to set it up properly.",
    category: "Web & Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Create the page",
        list: [
          "Open Facebook and go to the Pages menu, then choose Create new page.",
          "Enter your business name exactly as on your signboard and registration.",
          "Choose the closest category, such as Retail, Restaurant, Clinic or Local Business.",
          "Add a short description of what you sell and where you are.",
        ],
      },
      {
        heading: "Complete your profile",
        paragraphs: [
          "Upload a clear profile photo, usually your logo, and a cover photo showing your shop, product or team. Add your phone number, WhatsApp number, email, physical address and opening hours. Choose a username, such as facebook.com/yourbusiness, so your page is easy to share.",
        ],
      },
      {
        heading: "Get customers to find you",
        paragraphs: [
          "Post your products with clear photos and prices. Ask happy customers to like the page and leave reviews. Add your page link on your WhatsApp Business profile, Google Business Profile, website and receipts. Reply to comments and messages quickly, because the page's response rate is shown to visitors.",
        ],
      },
      {
        heading: "Keep it safe",
        paragraphs: [
          "Use Meta Business Suite to manage messages and posts. Turn on two-factor authentication and add only trusted people as page admins. Do not share your Facebook password or give admin rights to strangers who promise followers. If the page is hacked, report it to Facebook and recover it through the official steps.",
        ],
      },
    ],
  },
  {
    slug: "how-to-spot-phishing-messages",
    title: "How to Spot Phishing Emails and SMS Messages",
    excerpt: "Hackers send fake messages that look like your bank, M-Pesa, Gmail or the government. Learn the signs and what to do.",
    category: "Web & Business",
    date: "2026-12-02",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What phishing is",
        paragraphs: [
          "Phishing is when a scammer sends an email or SMS that looks like it comes from a real organisation. The message tries to make you click a link or call a number and give your password, PIN, OTP code or bank details. These messages can look very real, with the right logo and colours.",
        ],
      },
      {
        heading: "Warning signs",
        list: [
          "The message says your account is blocked, you won a prize or a parcel is waiting, and you must act fast.",
          "It asks for your PIN, password, OTP code or full card number. No bank, Safaricom or government office asks for these by message.",
          "The sender address or link has a small spelling mistake, such as m-pesa-secure.net instead of the official site.",
          "The message starts with Dear Customer instead of your name.",
          "The link is long, shortened or uses a strange ending.",
        ],
      },
      {
        heading: "What to do",
        paragraphs: [
          "Do not click links or download attachments from a message you did not expect. Open the official app or type the official website address yourself. If you are unsure, call the organisation using the number on your bill, card or official website, not the number in the message. Report the message to the organisation and delete it.",
        ],
      },
      {
        heading: "If you already clicked",
        paragraphs: [
          "Disconnect the device from the internet if you downloaded a file. Change the password of the affected account from another device, and turn on two-factor authentication. Check your bank and M-Pesa transactions, and report any loss to your bank or Safaricom on 100 at once. Tell your contacts so they do not fall for the same message.",
        ],
      },
    ],
  },
  {
    slug: "how-to-migrate-website-new-host",
    title: "How to Move Your Website to a New Host Without Losing It",
    excerpt: "Changing web hosts can make your site faster or cheaper. Follow these steps so your site, email and forms keep working.",
    category: "Web & Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Plan and back up first",
        paragraphs: [
          "Choose the new host and set up an account. Take a full backup of your old site, including files and database, and download it to your computer. Keep the old hosting active until the new site works properly. If you use email on the domain, note the mail settings before you change anything.",
        ],
      },
      {
        heading: "Copy the site to the new host",
        list: [
          "Upload the website files to the new hosting account.",
          "Create a database on the new host and import your database backup.",
          "Update the website configuration file with the new database name, user and password.",
          "Install or copy the SSL certificate on the new host.",
          "Test the site using the temporary preview address the host gives you.",
        ],
      },
      {
        heading: "Change the domain settings",
        paragraphs: [
          "Lower the TTL or time-to-live in your DNS settings a day before the move, so the change spreads quickly. Then point your domain nameservers or A record to the new host. Give it a few hours to reach all networks. Keep the old host running for a day or two in case anything was missed.",
        ],
      },
      {
        heading: "Test everything after the move",
        paragraphs: [
          "Open the home page, main pages, forms, online shop and payment pages on a phone and a computer. Send and receive a test email. Check that images load and the padlock is shown. When all is well, cancel the old hosting after confirming your backups. We can help you move your website, email and domain safely.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-website-content-business",
    title: "How to Write Simple, Clear Content for Your Business Website",
    excerpt: "Your website should tell visitors what you do, why they should choose you and how to contact you. Here is a simple writing guide.",
    category: "Web & Business",
    date: "2026-11-30",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Start with the home page",
        paragraphs: [
          "On the first screen, write a clear headline that says what you do and where you are. For example, Plumbing services in Nakuru, open 24 hours. Add one short line on the main benefit, such as fast response or fair prices. Then add a button like Call Now or WhatsApp Us.",
        ],
      },
      {
        heading: "Pages every business needs",
        list: [
          "About: who you are, where you work and why customers can trust you.",
          "Services or Products: what you offer, with starting prices or a way to get a quote.",
          "Contact: phone, WhatsApp, email, physical address, opening hours and a map if possible.",
          "Photos: real pictures of your work, shop or team.",
        ],
      },
      {
        heading: "Write like you talk",
        paragraphs: [
          "Use short sentences and simple words. Say what the customer gets, not how clever your company is. Use the words your customers search for, such as the service and the town. Check spelling and keep paragraphs short so they are easy to read on a phone. Add trust signals like years of experience, licences and customer reviews.",
        ],
      },
      {
        heading: "Review and update",
        paragraphs: [
          "Ask a customer or friend to read the pages and tell you if anything is confusing. Make sure every phone number and link works. Update your prices, offers and photos each season. Good content helps visitors become customers and helps Google understand your business. We write website content and build sites for Kenyan businesses.",
        ],
      },
    ],
  },
  {
    slug: "how-to-replace-lost-passport-kenya",
    title: "How to Replace a Lost or Stolen Passport in Kenya",
    excerpt: "Lost your passport? Report it and apply for a replacement on eCitizen. Here is what you need and how the process works.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Report the loss first",
        paragraphs: [
          "If your passport is lost or stolen, report it at the nearest police station and get a police abstract. This protects you from anyone who uses your passport fraudulently. Report it right away, even if you think you may find it later. If the loss happens outside Kenya, report to the local police and the Kenyan embassy or consulate.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "The police abstract showing the loss.",
          "Your national ID or a copy of the lost passport if you have one.",
          "A birth certificate, where it is asked for.",
          "A passport photo that meets the eCitizen requirements.",
          "A short sworn statement explaining how the passport was lost.",
        ],
      },
      {
        heading: "Apply on eCitizen",
        list: [
          "Log in to eCitizen and open the Immigration passport services.",
          "Choose the option for a lost, stolen or damaged passport.",
          "Fill in the old passport number and the details of the loss.",
          "Upload the documents and pay the fee shown.",
          "Book an appointment, attend for biometrics and submit the originals.",
        ],
      },
      {
        heading: "While you wait",
        paragraphs: [
          "Watch the status on eCitizen and carry your ID and police abstract if you need to prove your identity. Do not travel on a new passport until it is issued. If you plan to travel soon, tell the officer at the appointment. Keep the acknowledgement slip and collect the new passport as instructed.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-company-income-tax-return",
    title: "How to File a Company Income Tax Return on iTax",
    excerpt: "Every company must file a corporation tax return each year, even when it made a loss. Here is the general process.",
    category: "KRA & Tax",
    date: "2026-12-18",
    readTime: "6 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Who must file",
        paragraphs: [
          "All registered companies must file a corporation tax return with KRA for each accounting year, even if the company made no sales or made a loss. The return is due within six months after the company's financial year end. Check your company's year end, because many Kenyan companies use 31 December.",
        ],
      },
      {
        heading: "Prepare the numbers",
        list: [
          "The profit and loss statement for the year.",
          "The balance sheet and fixed asset register.",
          "Records of expenses with receipts and valid tax invoices.",
          "Records of tax paid in instalments during the year.",
          "Tax deduction certificates, such as withholding tax deducted by clients.",
        ],
      },
      {
        heading: "File on iTax",
        list: [
          "Log in to iTax with the company PIN and password.",
          "Open the corporation tax return for the correct year.",
          "Enter the turnover, cost of sales, expenses and other income.",
          "Claim capital allowances and deduct tax already paid.",
          "Submit the return, check the balance and generate a payment slip if tax is due.",
        ],
      },
      {
        heading: "Pay and keep records",
        paragraphs: [
          "Pay any tax due before the due date to avoid penalties and interest. Keep the return acknowledgement, payment receipts and supporting records for at least five years. If the company has complicated transactions or several directors, have a qualified accountant prepare the return and check it before you submit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-waiver-kra-penalties",
    title: "How to Apply for a Waiver of KRA Penalties or Interest",
    excerpt: "Heavy penalties can make a tax debt seem impossible. KRA can waive penalties or interest in some cases. Here is how to apply.",
    category: "KRA & Tax",
    date: "2026-12-17",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know what a waiver can cover",
        paragraphs: [
          "KRA can reduce or remove penalties and interest on tax you owe if you have a good reason, such as illness, a genuine mistake or system problems. The principal tax is usually still payable. A waiver is not automatic; you must apply and give reasons with proof. Check your tax balance on iTax first.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Log in to iTax or visit a KRA office to confirm the exact amount of tax, penalty and interest.",
          "Write a short application explaining why the debt was not paid on time.",
          "Attach proof such as a burial program for a bereavement, medical records, or payment receipts you already made.",
          "State how much you can pay and when, and ask for a payment plan for the rest.",
          "Submit through the iTax service or the KRA office and keep the acknowledgement.",
        ],
      },
      {
        heading: "Pay what you agree",
        paragraphs: [
          "Keep paying the principal tax or instalments while the waiver is reviewed, because interest keeps growing on unpaid tax. If KRA asks for more documents, reply quickly. Do not stop filing returns while you pay the old debt, because new penalties will follow.",
        ],
      },
      {
        heading: "If it is refused",
        paragraphs: [
          "Ask KRA for the reason in writing. You may reapply with more proof or object through the proper channels. A qualified tax agent can help you present the case clearly. Never pay a middleman who promises to delete your penalty from the system.",
        ],
      },
    ],
  },
  {
    slug: "how-to-move-money-mpesa-bank",
    title: "How to Move Money Between M-Pesa and Your Bank Account",
    excerpt: "You can transfer money from M-Pesa to your bank, and from your bank to M-Pesa, right from your phone. Here is how.",
    category: "M-Pesa & Money",
    date: "2026-12-16",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "M-Pesa to bank",
        list: [
          "Open the M-Pesa app or dial *334#.",
          "Choose the financial services or bank option in the menu.",
          "Select your bank from the list.",
          "Enter the bank account number and confirm the account name shown.",
          "Enter the amount, check the fee shown and confirm with your M-Pesa PIN.",
          "Keep the SMS confirmation until the money reflects in your bank account.",
        ],
      },
      {
        heading: "Bank to M-Pesa",
        paragraphs: [
          "Most banks have an option in their mobile banking app, USSD menu or internet banking called M-Pesa transfer or mobile money. Log in, choose the M-Pesa option, enter the phone number and amount, and confirm with your bank PIN or OTP. Check the charges and the daily limit before you start.",
        ],
      },
      {
        heading: "Check details and limits",
        paragraphs: [
          "Always read the account name and phone number on the screen before you confirm. Transfers to the wrong account can take days to reverse. Banks and M-Pesa set daily limits, so a large transfer may need to be split or done at the branch. Fees depend on the amount and the bank.",
        ],
      },
      {
        heading: "If money does not arrive",
        paragraphs: [
          "Wait a few minutes and check both balances again. If the money left M-Pesa but is not in the bank, call Safaricom on 100 or your bank with the transaction code. Do not send money to anyone who calls you claiming they can fix the missing transfer. Keep the SMS or app receipt.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-unclaimed-money-ufaa",
    title: "How to Check for Unclaimed Money in Kenya (UFAA)",
    excerpt: "Dormant bank balances, dividends, insurance payouts and pensions may be waiting for you at UFAA. Here is how to search and claim.",
    category: "M-Pesa & Money",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What are unclaimed financial assets",
        paragraphs: [
          "When money sits in a bank account, shares, insurance policy or pension for a long time with no activity, the institution may hand it to the Unclaimed Financial Assets Authority (UFAA). UFAA keeps these assets safe and returns them to the rightful owners. This can include money of relatives who died without heirs claiming it.",
        ],
      },
      {
        heading: "How to search",
        list: [
          "Visit the UFAA website and use the online search for unclaimed assets.",
          "Enter your full name as it appears on your ID, and your ID number where asked.",
          "Try former names, married names and the names of late relatives.",
          "You can also visit a UFAA office for help with the search.",
        ],
      },
      {
        heading: "How to claim",
        list: [
          "Fill in the claim form for the assets found.",
          "Attach a copy of your national ID, KRA PIN and proof of the name or account, such as a bank statement or share certificate.",
          "For a dead relative, attach the death certificate and proof that you are the administrator or next of kin.",
          "Submit the forms and pay any official fee shown, if applicable, then follow up with UFAA.",
        ],
      },
      {
        heading: "Avoid fake agents",
        paragraphs: [
          "UFAA does not ask you to pay a stranger to release your money. Be careful with people who call claiming to help you claim cash for a percentage. Use the official UFAA offices and website, and keep copies of every form you submit. The process can take time, so follow up politely.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-business-insurance",
    title: "How to Choose Insurance for Your Small Business in Kenya",
    excerpt: "One fire, theft or accident can close a small business. Here are the insurance covers to consider and how to buy wisely.",
    category: "Business",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Common covers for a small business",
        list: [
          "Property or fire cover for your building, stock, equipment and furniture.",
          "Burglary and theft cover for break-ins.",
          "Goods in transit cover for stock moving between towns.",
          "Public liability cover if customers get injured or their property is damaged at your premises.",
          "WIBA cover for your employees, which is required by law for work injuries.",
          "Business interruption cover for lost income while you repair after a loss.",
        ],
      },
      {
        heading: "Buy from a licensed insurer",
        paragraphs: [
          "Check that the insurer or broker is licensed by the Insurance Regulatory Authority (IRA). Compare quotes from at least two or three providers. Read what is covered and what is not covered, the excess you must pay when you claim, and the conditions such as locks, alarms or fire extinguishers you must keep.",
        ],
      },
      {
        heading: "Insure for the right value",
        paragraphs: [
          "List your stock, equipment and furniture with their current value before you buy the policy. If you insure for less than the real value, a claim may be reduced. Update the policy when you buy new equipment or move to a bigger shop. Tell the insurer the truth about your business and what you store.",
        ],
      },
      {
        heading: "Keep the policy and claim fast",
        paragraphs: [
          "Keep the policy document, premium receipts and a list of your assets in a safe place, plus photos. If a loss happens, report to the police and call your insurer at once. Do not repair or throw away damaged items before the assessor sees them. Keep copies of every document you send.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-liquor-licence-kenya",
    title: "How to Apply for a Liquor Licence in Kenya",
    excerpt: "Selling alcohol needs a licence from your county. Here is the general process, the documents and the rules that come with it.",
    category: "Business",
    date: "2026-12-13",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Licences are issued by counties",
        paragraphs: [
          "Each county has a liquor licensing committee that controls the sale of alcohol in bars, wines and spirits shops, clubs, lodges and events. Apply at the county liquor licensing office where your premises are located. The rules, fees and conditions differ from county to county, so confirm the current requirements first.",
        ],
      },
      {
        heading: "What you usually need",
        list: [
          "Business registration and KRA PIN.",
          "County single business permit.",
          "A valid tenancy agreement or title for the premises.",
          "National ID and passport photos of the owner.",
          "Public health certificate for the premises and food handler certificates for staff.",
          "Fire safety clearance and a premises inspection report.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Get the application forms from the county liquor licensing office.",
          "Fill in the form and attach the required documents.",
          "Pay the application fee and wait for the inspection of the premises.",
          "Attend any public participation or hearing the committee schedules.",
          "Pay the licence fee when approved and display the licence at your premises.",
        ],
      },
      {
        heading: "Follow the conditions",
        paragraphs: [
          "The licence states your opening hours, the type of alcohol you may sell and the conditions you must keep. Do not sell to minors or to very drunk customers, and keep your staff trained. Renew before the licence expires. Selling without a valid licence or breaking the conditions can lead to fines, closure or refusal to renew.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-business-proposal",
    title: "How to Write a Business Proposal That Wins Clients",
    excerpt: "A proposal shows a client exactly what you will deliver and why you are the right choice. Keep it short, clear and focused on the client.",
    category: "Business",
    date: "2026-12-12",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Start with the client's problem",
        paragraphs: [
          "Before you write, find out what the client needs and what pain they want to solve. Open the proposal by repeating their problem in your own words. This shows you listened. Avoid starting with a long history of your company.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "A cover page with the client's name, your business name, date and proposal title.",
          "The client's problem and what result they will get.",
          "Your proposed solution and exactly what is included or excluded.",
          "The steps and timeline for delivery.",
          "The price, taxes and payment schedule.",
          "Short proof of your experience, such as past projects or reviews.",
          "Next steps and how long the quote is valid.",
        ],
      },
      {
        heading: "Keep it simple and visual",
        paragraphs: [
          "Three to six pages is enough for most small jobs. Use clear headings, short paragraphs and a simple table for costs. Add a few photos of past work if it helps. Write in the client's language and mention their business name, not a generic Dear Sir.",
        ],
      },
      {
        heading: "Send and follow up",
        paragraphs: [
          "Send the proposal as a PDF by email and mention the key points in the message. Follow up after two or three days to answer questions. Ask for feedback if you do not win the job, because it helps you improve the next proposal. Keep a copy of every proposal you send.",
        ],
      },
    ],
  },
  {
    slug: "how-to-handle-customer-complaints",
    title: "How to Handle Customer Complaints Like a Pro",
    excerpt: "An unhappy customer can become your best supporter if you handle the complaint well. Here is a simple five-step method.",
    category: "Business",
    date: "2026-12-11",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Listen first, do not argue",
        paragraphs: [
          "When a customer complains, let them finish without interrupting. Take notes of what happened, when and what they want. Stay calm even if they are angry. Arguing or blaming them only makes the situation worse. Thank them for telling you.",
        ],
      },
      {
        heading: "Ask questions and repeat back",
        paragraphs: [
          "Ask a few questions to understand the real problem, such as when they bought the item and how they used it. Repeat the issue back to them so they know you understood. Apologise for the inconvenience, even if the fault was not yours, because it shows respect.",
        ],
      },
      {
        heading: "Offer a clear solution",
        paragraphs: [
          "Tell the customer what you can do, such as a replacement, repair, refund or discount on the next order. Say what you will do, who will do it and by when. Do not promise what you cannot deliver. If you need time to check with a supplier, tell them when you will call back and keep that promise.",
        ],
      },
      {
        heading: "Follow up and fix the cause",
        paragraphs: [
          "After solving the issue, check that the customer is satisfied. Write down the complaint and how you solved it, so your team can handle similar cases faster. If the same problem keeps coming back, fix the process, supplier or product. Handle complaints in private messages, not in a public argument on social media.",
        ],
      },
    ],
  },
  {
    slug: "how-to-manage-stock-small-shop",
    title: "How to Manage Stock in a Small Shop",
    excerpt: "Money tied up in slow stock and goods missing from the shelves are two common problems. Use these simple methods to control your stock.",
    category: "Business",
    date: "2026-12-10",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Know what you have",
        paragraphs: [
          "Use a simple stock book or a free spreadsheet to record every item that comes in and goes out. Better still, use a simple stock app. Write down the date, the quantity, the supplier and the selling price. At the end of each week, count the actual items on the shelf and compare with your records.",
        ],
      },
      {
        heading: "Find your fast and slow items",
        paragraphs: [
          "List your products and mark those that sell fast, steady or slow. Keep more stock of fast sellers so you never run out, and stop ordering slow items that sit for months. Money sitting in slow stock could buy more of what customers want. Offer a small discount to clear old or near-expiry items.",
        ],
      },
      {
        heading: "Set reorder levels",
        paragraphs: [
          "For each fast item, decide the lowest quantity at which you must order again. Write it beside the item. Order from reliable suppliers and check every delivery before you sign and pay. A supplier who gives you a receipt and stands by the quality is worth more than a slightly cheaper one who disappears.",
        ],
      },
      {
        heading: "Reduce theft and losses",
        paragraphs: [
          "Keep the store room locked and count stock often. Separate business stock from your personal use and record anything you take home. Check for damaged goods and record them. Watch for unusual discounts or missing items at the till. If you have staff, make one person responsible for stock and check their records regularly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-do-market-research-small-business",
    title: "How to Do Simple Market Research Before You Start a Business",
    excerpt: "Do not guess what customers want. A few days of asking questions and watching the market can save you from a costly mistake.",
    category: "Business",
    date: "2026-12-09",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Know your customer",
        paragraphs: [
          "Before you buy stock or open a shop, decide who your customer is. Are they students, families, businesses, boda riders or visitors? What do they buy, how often, and how much can they pay? Talk to at least ten people who fit your customer profile and ask what they think of your idea.",
        ],
      },
      {
        heading: "Study the competition",
        list: [
          "Visit businesses that sell something similar and watch their prices, opening hours and busy times.",
          "Note what they do well and where they leave customers unhappy.",
          "Check whether the market is already crowded or if you can offer something different.",
        ],
      },
      {
        heading: "Test small before you invest big",
        paragraphs: [
          "Start with a small stock, a small stall or a trial week. Record how many people ask, how many buy and what they say. Ask buyers why they chose you and ask non-buyers why not. A small test costs less than a full shop that sits with unsold goods.",
        ],
      },
      {
        heading: "Write down what you learn",
        paragraphs: [
          "Put your findings in one page: who your customers are, what they want, what they will pay, what competitors charge and what you will do differently. Use it to set your prices and plan your stock. Review it after three months, because customer needs change.",
        ],
      },
    ],
  },
  {
    slug: "how-to-market-small-business-low-budget",
    title: "How to Market Your Small Business on a Small Budget",
    excerpt: "You do not need a big advertising budget to get customers. Use these free and low-cost methods that work in Kenya.",
    category: "Business",
    date: "2026-12-08",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Be found online for free",
        paragraphs: [
          "Create a Google Business Profile so your shop shows on Google Maps with your phone number, photos and opening hours. Set up a WhatsApp Business account with your catalog and quick replies. Open a Facebook page and post clear photos of your products with prices. All of these are free.",
        ],
      },
      {
        heading: "Make customers come back",
        list: [
          "Collect customers' numbers and send offers on WhatsApp status or broadcasts.",
          "Give a simple loyalty reward, such as the tenth purchase free or a small discount for a referral.",
          "Remember regular customers' names and what they like.",
          "Follow up after a sale and ask for a review or a short testimonial.",
        ],
      },
      {
        heading: "Use your community",
        paragraphs: [
          "Join local business groups, wedding and funeral committees and church or estate events where your customers meet. Partner with another business that serves the same customers, for example a salon and a makeup seller, and refer each other. Good signage with a clear phone number still brings walk-in customers.",
        ],
      },
      {
        heading: "Spend small and measure",
        paragraphs: [
          "When you have a little money, spend it where you can see results, such as boosting a post with your best-selling item or printing a few flyers. Ask every new customer how they heard about you and write it down. Put more effort into the method that brings the most customers, and stop the ones that bring none.",
        ],
      },
    ],
  },
  {
    slug: "how-to-add-whatsapp-button-website",
    title: "How to Add a WhatsApp Chat Button to Your Website",
    excerpt: "Most customers prefer to chat before they buy. A WhatsApp button on your website turns visitors into messages.",
    category: "Web & Business",
    date: "2026-12-07",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "How WhatsApp links work",
        paragraphs: [
          "WhatsApp has a free click-to-chat link. It looks like wa.me/254712345678, using your full number with the country code and no plus sign or spaces. You can add a short pre-filled message at the end, so the customer starts the chat with a question about your product.",
        ],
      },
      {
        heading: "Create your link",
        list: [
          "Write your number in the full format, for example 2547XXXXXXXX.",
          "Type the link as https://wa.me/2547XXXXXXXX in your browser to test it.",
          "To add a message, use the link plus ?text=Hello, I would like to ask about your services.",
          "Test the link on a phone and check that it opens your business chat, not a wrong number.",
        ],
      },
      {
        heading: "Add the button to your site",
        paragraphs: [
          "Add the link as a button in your website header, on product pages and in the mobile menu. On WordPress, use a button block or a floating chat plugin that shows the WhatsApp icon in a corner of the screen. On a custom site, your developer can add a fixed button that stays visible as the page scrolls.",
        ],
      },
      {
        heading: "Reply fast to win sales",
        paragraphs: [
          "Set up a greeting and away message on WhatsApp Business so customers know when you will answer. Save quick replies for price, location, delivery and payment. Answer messages during working hours and keep your catalog updated. We can add WhatsApp chat buttons and order forms to your website.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-qr-code-business",
    title: "How to Create a QR Code for Your Business",
    excerpt: "QR codes let customers open your menu, WhatsApp chat or website by pointing a phone camera. Here is how to make and use one.",
    category: "Web & Business",
    date: "2026-12-06",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What a QR code can do",
        paragraphs: [
          "A QR code is a square pattern you can print or display. When someone points their phone camera at it, the phone opens a link. Use it for your website, WhatsApp chat, Google review page, digital menu, price list, booking form or payment details. It saves the customer from typing a long address.",
        ],
      },
      {
        heading: "Create your QR code",
        list: [
          "Decide the exact link you want the code to open, and test the link first.",
          "Use a free QR generator, Canva, or a browser tool to turn the link into a QR code.",
          "Download the image in high quality, preferably as PNG or SVG.",
          "Add your logo or a short label if you want, but keep the code clear.",
          "Test the printed code with two different phones before you print many copies.",
        ],
      },
      {
        heading: "Where to use it",
        paragraphs: [
          "Put QR codes on your shop door, table tents, receipts, flyers, business cards, vehicle and delivery bags. In a restaurant, a table QR code can open your menu or WhatsApp ordering chat. Add a short line like Scan to chat with us or Scan to view our offers so people know why they should scan.",
        ],
      },
      {
        heading: "Keep it working",
        paragraphs: [
          "If you change your website or phone number, the old QR code will stop working if it points to the old link. Use a free link shortener with a fixed address or reprint the code when the link changes. Avoid codes that ask people to pay directly to a personal number without a business name, because customers may not trust them.",
        ],
      },
    ],
  },
  {
    slug: "how-to-backup-whatsapp-chats",
    title: "How to Back Up and Restore Your WhatsApp Chats",
    excerpt: "Losing your phone should not mean losing your customer chats. Here is how to back up WhatsApp and restore it on a new phone.",
    category: "Web & Business",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Back up on Android",
        list: [
          "Open WhatsApp and go to Settings, then Chats, then Chat backup.",
          "Choose how often to back up, for example daily or weekly.",
          "Select your Google account and decide whether to include videos.",
          "Tap Back up now and wait for it to finish before you change phones.",
        ],
      },
      {
        heading: "Back up on iPhone",
        paragraphs: [
          "Open WhatsApp Settings, then Chats, then Chat Backup. Tap Back Up Now. Make sure you are signed in to iCloud on the phone and have enough iCloud storage. WhatsApp iCloud backup only restores to an iPhone, so it cannot be used to move chats to an Android phone.",
        ],
      },
      {
        heading: "Restore on a new phone",
        paragraphs: [
          "Install WhatsApp on the new phone and verify your old phone number. If the old phone is still on, you may need to switch off WhatsApp there first so the code goes to the new phone. When asked, choose Restore. Keep the phone connected to Wi-Fi until the chats and media finish loading.",
        ],
      },
      {
        heading: "Keep business chats safe",
        paragraphs: [
          "Back up your WhatsApp Business chats too, and keep the password of the Google or iCloud account safe with two-factor login. For important customer records such as orders and payments, do not rely on chats alone; write them in your order book or spreadsheet. If you lose your phone, block your SIM and WhatsApp account at once.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-two-factor-authentication",
    title: "How to Turn On Two-Factor Authentication for Your Accounts",
    excerpt: "A password alone is not enough. Two-factor authentication blocks most hackers even if they steal your password. Here is how to set it up.",
    category: "Web & Business",
    date: "2026-12-04",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What two-factor authentication is",
        paragraphs: [
          "Two-factor authentication, or 2FA, asks for two things when you log in: your password and a second proof. The second proof is usually a code from an authenticator app or an SMS. Even if someone learns your password, they cannot enter without the second step.",
        ],
      },
      {
        heading: "Turn it on for important accounts",
        list: [
          "Start with your email account, because most other accounts reset through it.",
          "Turn it on for Facebook, Instagram, WhatsApp, your bank and M-Pesa app.",
          "Use Google Authenticator or a similar app where the service offers it, because it works even without network.",
          "Follow the account's security settings and confirm with your password or code.",
        ],
      },
      {
        heading: "Save your backup codes",
        paragraphs: [
          "Most services give you backup codes to use if you lose your phone. Print them or write them down and keep them in a safe place away from the phone. Save the recovery email and phone number and keep them current. If you use an authenticator app, back up or transfer it when you change phones.",
        ],
      },
      {
        heading: "Never share codes",
        paragraphs: [
          "No bank, Safaricom, Google or government office will ask you to send your OTP code by message or read it out on a call. Scammers may call pretending to be support staff. Keep codes to yourself. If you lose your phone, use the backup codes or account recovery, and block your SIM quickly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-manage-passwords-safely",
    title: "How to Manage Your Passwords Safely",
    excerpt: "Using the same password everywhere makes all your accounts easy to hack. Use a password manager to create strong, different passwords.",
    category: "Web & Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why one password is dangerous",
        paragraphs: [
          "If one website leaks your password, thieves try the same email and password on other sites, such as email, Facebook and your bank. Using the same short password everywhere means one leak can open many doors. Use a different, long password for every important account.",
        ],
      },
      {
        heading: "Use a password manager",
        paragraphs: [
          "A password manager is an app that creates, stores and fills strong passwords for you. You only remember one strong master password. Good options include the built-in manager in your browser or a reputable app such as Bitwarden. Install the official app, create a long master passphrase of several words, and turn on two-factor login for the manager itself.",
        ],
      },
      {
        heading: "Make strong passwords",
        list: [
          "Use at least 12 characters, with a mix of words, letters, numbers and symbols.",
          "A passphrase of three or four random words is easy for you to remember and hard to guess.",
          "Do not use your name, birth date, phone number, vehicle registration or team name.",
          "Let the password manager generate random passwords for bank and email accounts.",
        ],
      },
      {
        heading: "Keep everything safe",
        paragraphs: [
          "Do not save passwords in a plain notebook or in a WordPress file on your phone. If you must write the master password down, keep it locked at home, not in your wallet or phone gallery. Change a password right away if a site reports a data breach. Keep your email account the most protected, because it can reset all your other accounts.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-medical-report-kenya",
    title: "How to Get a Medical Report from a Hospital in Kenya",
    excerpt: "Insurance, courts, employers and schools sometimes ask for a medical report. Here is how to request one at a hospital.",
    category: "Health & SHA",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "When a medical report is needed",
        paragraphs: [
          "A medical report is a written summary of a patient's health, treatment or injury, signed by a doctor. People need it for insurance claims, court cases, work injury claims, school or job requirements, and applications for disability support. It is different from a sick note, which only covers a short absence from work.",
        ],
      },
      {
        heading: "Ask at the hospital records office",
        list: [
          "Go to the hospital where the patient was treated and ask for the medical records or medical report desk.",
          "Explain who needs the report and why, for example for an insurance claim or court case.",
          "Show the patient's national ID and, if you are a relative, proof of relationship.",
          "Fill in the request form and pay the fee set by the hospital.",
        ],
      },
      {
        heading: "What the doctor needs",
        paragraphs: [
          "The doctor may need to examine the patient or review the file. Bring old records, X-rays, lab results, discharge summaries and the police abstract if the report is about an injury. Tell the doctor all the facts. Do not ask the doctor to write something that is not true, because a false report is a serious offence.",
        ],
      },
      {
        heading: "Collect and keep copies",
        paragraphs: [
          "Check that the report has the patient's correct name, ID, date and the doctor's signature and stamp. Ask for certified copies if several offices need it. Keep the original safe and send copies, not the original, to insurance or court. Follow up with the hospital if it takes longer than they promised.",
        ],
      },
    ],
  },
  {
    slug: "how-to-hire-househelp-safely-kenya",
    title: "How to Hire a House Help Safely in Kenya",
    excerpt: "Bringing someone into your home needs care. Check identity, references and terms before you hand over keys or valuables.",
    category: "Business",
    date: "2026-12-01",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Meet and interview",
        paragraphs: [
          "Meet the person in a safe, neutral place or at home with a friend present. Ask about their experience, skills and why they left the last job. Ask for their original national ID and take a copy. Be clear about the duties, working hours, days off and pay from the start.",
        ],
      },
      {
        heading: "Check references",
        paragraphs: [
          "Ask for at least two referees, including a former employer, and call them. Ask whether the person was honest, reliable and good with children. If you can, get a good conduct certificate from the DCI. Be wary of a candidate who has no referee or asks for a high salary without experience.",
        ],
      },
      {
        heading: "Put terms in writing",
        list: [
          "The duties and working hours.",
          "The salary, when it is paid and any extra for overtime.",
          "Days off, public holidays and leave.",
          "How much notice either side must give.",
          "House rules about visitors, phones and personal items.",
        ],
      },
      {
        heading: "Start with trust and care",
        paragraphs: [
          "Introduce the person to neighbours and the estate security, and give them a copy of the gate pass. Keep valuables and important documents locked and check the house inventory with them. Treat your worker fairly and respect their rights. Give clear feedback early if something is wrong rather than letting anger build up.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-small-shop-kenya",
    title: "How to Start a Small Shop in Kenya",
    excerpt: "A physical shop can still be a good business if you choose the right location and stock. Here are the key steps before you open.",
    category: "Business",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Choose what to sell and where",
        paragraphs: [
          "Start with one product line you understand, such as groceries, salon products, phone accessories or stationery. Look for a location with steady foot traffic, easy access and fair rent. Walk around before you sign a lease and count the people who pass by. Check what other shops nearby sell so you do not open a copy with no advantage.",
        ],
      },
      {
        heading: "Register and licence the shop",
        paragraphs: [
          "Register a business name on eCitizen and get a KRA PIN. Apply for a single business permit from the county where the shop is. If you sell food or run a salon, check the public health or county inspection requirements. Put the permit on display and keep copies at home.",
        ],
      },
      {
        heading: "Plan your stock and money",
        list: [
          "Estimate your startup costs: deposit, rent, shelves, stock, signage and a small cash reserve.",
          "Start with a modest stock of fast-moving items and leave money for restocking.",
          "Agree prices and credit terms with suppliers in writing and get receipts for every delivery.",
          "Set selling prices that cover both the stock cost and your rent and bills.",
        ],
      },
      {
        heading: "Open and attract customers",
        paragraphs: [
          "Make the shop clean, well lit and easy to see, with a clear sign and your phone number. Hold a simple opening offer and message your neighbours on WhatsApp. Record every sale in a cash book and check stock regularly. Be polite and honest, give receipts, and listen to what customers ask for. You can grow slowly by adding products they request.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-dependent-pass-kenya",
    title: "How to Apply for a Dependant Pass in Kenya",
    excerpt: "Bringing your spouse or children to live with you in Kenya? A dependant pass lets them stay legally with you. Here is the process.",
    category: "eCitizen",
    date: "2026-12-19",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Who can get a dependant pass",
        paragraphs: [
          "Foreigners who hold a valid work permit or residence permit in Kenya can apply for a dependant pass for their spouse and children under 18. The pass is linked to the main permit holder. It allows your family to live with you in Kenya but does not allow them to work.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "The main permit holder's passport and permit.",
          "The dependant's passport and passport photo.",
          "A marriage certificate for a spouse, or birth certificates for children.",
          "Proof of accommodation and proof of income or funds.",
          "Any documents the eFNS form lists for your case.",
        ],
      },
      {
        heading: "Steps on eFNS",
        list: [
          "Log in to the Electronic Foreign Nationals Services portal on eCitizen as the permit holder.",
          "Open the dependant pass service and enter the relationship and details.",
          "Upload the required documents and pay the fee shown.",
          "Submit and track the status online.",
          "Follow the instructions for collection or further interviews when approved.",
        ],
      },
      {
        heading: "Keep it valid",
        paragraphs: [
          "A dependant pass is usually tied to the expiry of the main permit, so renew it alongside your own permit. Tell Immigration if you change address or if the family returns home. If a dependant wants to work or study, they need the correct permit for that activity.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-student-pass-kenya",
    title: "How to Apply for a Student Pass in Kenya for Foreign Students",
    excerpt: "Foreign students coming to study in Kenya need a student pass. Here is what the school and the student must provide.",
    category: "eCitizen",
    date: "2026-12-18",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Who needs a student pass",
        paragraphs: [
          "A foreign national coming to Kenya for a course at a school, college or university needs a student pass from the Directorate of Immigration Services. The institution should be registered and accredited to host foreign students. A visitor visa is not enough for long-term study.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "An admission letter from the accredited institution.",
          "The student's passport and passport photo.",
          "Proof of fees paid or proof of funds to cover fees and living costs.",
          "A letter from the institution supporting the pass application.",
          "A medical report and police clearance where the form asks for them.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "The institution or the student creates an application on the eFNS portal.",
          "Choose the student pass service and enter the course and institution details.",
          "Upload the documents and pay the fee shown.",
          "Submit and follow the status online and respond to any queries.",
          "Collect the pass or sticker as instructed after approval.",
        ],
      },
      {
        heading: "After you arrive",
        paragraphs: [
          "Check the pass conditions, such as the institution and course it covers. Renew the pass before it expires and keep copies of your passport and pass. Do not take paid work on a student pass unless you get permission or the correct permit. If you change course or institution, tell Immigration.",
        ],
      },
    ],
  },
  {
    slug: "how-to-complain-government-office-kenya",
    title: "How to Complain About a Government Office in Kenya",
    excerpt: "If a public office delays you, treats you unfairly or ignores you, you can complain for free. Here is where to start.",
    category: "eCitizen",
    date: "2026-12-17",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know your rights",
        paragraphs: [
          "Public offices must serve you fairly, give clear information and reply within reasonable time. If an office delays your service, refuses to help without reason or treats you badly, you can raise a complaint. Start with the office or its supervisor, then use the court or an independent body if you get no answer.",
        ],
      },
      {
        heading: "Complain to the office first",
        list: [
          "Write down what happened, the date, the office and the officer's names or desk.",
          "Use the office's official complaint desk, email or online feedback form.",
          "Explain what you want, such as a decision, a refund or a correction.",
          "Keep a copy of your letter and a receipt or screenshot of your complaint.",
        ],
      },
      {
        heading: "Use the Ombudsman",
        paragraphs: [
          "The Commission on Administrative Justice, also called the Ombudsman, handles complaints about public offices for free. It can look into delays, unfair treatment, rudeness and abuse of office. You can complain through its website, offices or the Huduma Centre. Attach the letters and documents you already have.",
        ],
      },
      {
        heading: "Other bodies that can help",
        paragraphs: [
          "For courts, use the Judiciary complaints process. For police conduct, contact IPOA. For corruption, contact the EACC. Keep your complaint short, factual and polite. Do not pay anyone who claims to fix your case, and follow up with the office using your reference number.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-legal-aid-kenya",
    title: "How to Apply for Free Legal Aid in Kenya",
    excerpt: "You do not have to face a court case or legal problem alone. Legal aid can help if you cannot afford a lawyer. Here is how it works.",
    category: "Business",
    date: "2026-12-16",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What legal aid offers",
        paragraphs: [
          "Legal aid means free or low-cost legal advice, representation and help with documents for people who cannot afford a private lawyer. The National Legal Aid Service and accredited legal aid organisations provide these services in criminal and civil cases, such as land, family and employment matters.",
        ],
      },
      {
        heading: "Who can get help",
        paragraphs: [
          "Legal aid is meant for people with low income and other vulnerable persons. An officer will check your situation, for example your earnings, family needs and the type of case. Some criminal cases, such as serious charges, may receive priority. Bring proof of your income and the court papers you have.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Visit a legal aid office, a court legal aid desk or a Huduma Centre with legal aid services.",
          "Explain your problem and give the court papers, charge sheet or letters you received.",
          "Fill in the application form and give your ID, phone number and details of your income.",
          "Wait for the assessment and follow the advice you are given.",
        ],
      },
      {
        heading: "Watch out for fake lawyers",
        paragraphs: [
          "If a person claims to be a lawyer, ask for their practising certificate and check their name with the Law Society of Kenya. Do not pay a stranger who promises to make your case disappear. Legal aid officers do not ask for bribes. If you are arrested, ask to contact a lawyer and tell the court that you need legal representation.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-voter-kenya",
    title: "How to Register as a Voter in Kenya and Check Your Status",
    excerpt: "Voting starts with registration. Here is who can register, what to carry and how to confirm your details are on the roll.",
    category: "eCitizen",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Who can register",
        paragraphs: [
          "To vote in Kenyan elections, you must be a Kenyan citizen who is at least 18 years old and have a valid national ID or Kenyan passport. Registration is done by the Independent Electoral and Boundaries Commission during registration drives. You can also visit an IEBC office for help.",
        ],
      },
      {
        heading: "How to register",
        list: [
          "Find the registration centre or IEBC office in your area when registration opens.",
          "Carry your original national ID or valid passport.",
          "Give your details and fingerprints and have your photo taken.",
          "Check the details on the screen or printout before you leave.",
          "Collect your voter card or note the details of your registration.",
        ],
      },
      {
        heading: "Check and update your details",
        paragraphs: [
          "Use the IEBC voter verification portal or SMS service shown on the IEBC website to check that your name and polling station are correct. If you move to a new area, apply to transfer your voter registration during the official transfer period. If your ID details change, ask IEBC to update your record.",
        ],
      },
      {
        heading: "Protect your vote",
        paragraphs: [
          "Keep your voter card and ID safe, and do not give your ID or voter details to anyone who offers money to vote for a candidate. On polling day, go to your allotted polling station, follow the officials and cast your vote in secret. Report any abuse or bribery to the police or the election officials.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-nssf-balance",
    title: "How to Check Your NSSF Contributions and Balance",
    excerpt: "Your employer should send part of your salary to NSSF every month. Here is how to check that your contributions are in your account.",
    category: "M-Pesa & Money",
    date: "2026-12-14",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "How NSSF works",
        paragraphs: [
          "Every month, your employer deducts your share of NSSF contributions from your pay and adds their own share. The money goes into your NSSF account under your national ID and NSSF number. Checking your statement helps you catch missing payments early, before you need the money at retirement.",
        ],
      },
      {
        heading: "Check on the NSSF portal",
        list: [
          "Visit the NSSF website and create or log in to your member account.",
          "Use your national ID, KRA PIN, phone number and NSSF number if you have one.",
          "Open the member statement or contribution history.",
          "Check the months and amounts your employer has paid.",
          "Save or print your statement.",
        ],
      },
      {
        heading: "If your contributions are missing",
        paragraphs: [
          "First show the statement to your employer's human resource or accounts office and ask them to check. Ask for the payment schedule and receipts. If the employer does not fix it, report to NSSF with your statement, payslips and employment details. If you are self-employed, you can register as a voluntary member and pay contributions through the official channels.",
        ],
      },
      {
        heading: "Keep your details updated",
        paragraphs: [
          "Update your phone number, email and bank details at NSSF so you receive notices and later benefits. Keep your NSSF number safe and check the statement every few months. If you change jobs, confirm that the new employer continues your contributions.",
        ],
      },
    ],
  },
  {
    slug: "how-to-make-family-budget",
    title: "How to Make a Family Budget That Actually Works",
    excerpt: "Many families run out of money before the month ends. A simple written budget shows where your money goes and helps you save.",
    category: "M-Pesa & Money",
    date: "2026-12-13",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "List all your income",
        paragraphs: [
          "Start by writing down all the money that comes into the home in a month, such as salaries, business profit, farming income, rent and gifts. If income is not the same each month, use the lower amount so your plan is realistic. Do the budget together with your partner or the person who manages money.",
        ],
      },
      {
        heading: "List your expenses honestly",
        list: [
          "Fixed costs that must be paid: rent, school fees, loan repayments, insurance.",
          "Monthly essentials: food, water, electricity, transport, airtime, medicine.",
          "Irregular costs saved for each month: school uniforms, repairs, funerals, celebrations.",
          "Wants: new clothes, eating out, entertainment and extra shopping.",
        ],
      },
      {
        heading: "Give every shilling a job",
        paragraphs: [
          "Subtract your expenses from your income. If you have a surplus, send part to savings or an emergency fund before you spend it. If you have a shortfall, cut from wants first and look for a way to earn more or reduce a fixed cost. Write a monthly budget in a notebook, a spreadsheet or a budgeting app, and track spending each week.",
        ],
      },
      {
        heading: "Build an emergency fund",
        paragraphs: [
          "Keep a small amount in a separate savings account or M-Pesa savings pocket for emergencies, such as sickness or a broken phone. Start with what you can, even a few hundred shillings a week. Revisit your budget every month and after any big change, such as a new baby or a pay rise, and adjust it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-lost-bank-card",
    title: "How to Report a Lost or Stolen Bank Card in Kenya",
    excerpt: "Lost your ATM or debit card? Block it first, then check your account and get a replacement. Here are the steps.",
    category: "M-Pesa & Money",
    date: "2026-12-12",
    readTime: "3 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Block the card at once",
        paragraphs: [
          "As soon as you notice the card is missing, block it using your bank's mobile app, USSD code, internet banking or customer care line. Blocking stops anyone from using the card at shops or ATMs. Do not wait until you finish other tasks or hope to find it later.",
        ],
      },
      {
        heading: "Check your account",
        paragraphs: [
          "Look at recent transactions in your app or statement for payments you did not make. If you see a strange payment, report it to the bank at once and ask them to dispute it. If the card was stolen or money was taken, report at a police station and get an abstract. Keep the reference number the bank gives you.",
        ],
      },
      {
        heading: "Get a replacement card",
        paragraphs: [
          "Visit your bank branch with your original national ID and fill in the replacement form. Pay the replacement fee shown and collect the new card when it is ready. Set a new PIN at the ATM or via the bank's channels, and never write the PIN on the card or keep it in the same wallet.",
        ],
      },
      {
        heading: "Update your payments",
        paragraphs: [
          "If your old card was saved for subscriptions, online shops or bills, update the new card details there. Check your account again after a week. When your card is safe, turn on card controls in the app, such as blocking online payments or setting daily limits.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-bank-statement",
    title: "How to Get a Bank Statement in Kenya",
    excerpt: "Loans, visas and tenders often need a bank statement. Here is how to get one from your bank, and when you need a certified copy.",
    category: "M-Pesa & Money",
    date: "2026-12-11",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Download it from your banking app",
        paragraphs: [
          "Most banks let you view and download statements in the mobile app or internet banking. Open your account, choose statements, select the period, for example the last six months, and download the PDF. Check that the statement shows your name and account number correctly before you send it anywhere.",
        ],
      },
      {
        heading: "Request at the branch",
        list: [
          "Visit your branch with your original national ID.",
          "Ask for a statement for the period you need and pay the fee per page if charged.",
          "Check that the pages are complete and stamped if the receiver asked for a stamped copy.",
          "For a company account, bring a letter on company letterhead or a board resolution.",
        ],
      },
      {
        heading: "Certified statements",
        paragraphs: [
          "Some offices, such as embassies, lenders and courts, ask for a certified or stamped bank statement. Ask the bank for exactly that at the branch. A PDF printed at home is often not accepted. Tell the bank what the statement is for so they give you the right format.",
        ],
      },
      {
        heading: "Protect your statement",
        paragraphs: [
          "A bank statement contains private financial information. Do not post it online or send it to strangers. Share it only with a bank, lender or office you trust, and keep copies in a safe place. Check the statement for wrong charges and report any errors to your bank quickly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-motor-insurance-kenya",
    title: "How to Choose Motor Insurance in Kenya",
    excerpt: "Every vehicle on Kenyan roads must have at least third party insurance. Here is how to compare covers and avoid problems at claim time.",
    category: "NTSA & Vehicles",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Third party is the minimum",
        paragraphs: [
          "The law requires every vehicle to have third party motor insurance. It covers injury or damage you cause to other people and their property. It does not cover damage to your own car. Comprehensive cover adds damage to your own vehicle, theft, fire and sometimes towing and excess protector benefits.",
        ],
      },
      {
        heading: "Compare more than the price",
        list: [
          "Check that the insurer is licensed by the Insurance Regulatory Authority.",
          "Ask for the excess amount you must pay when you claim.",
          "Read the exclusions, such as driving without a valid licence or using a private car for hire.",
          "Check whether the cover includes political violence, riots and towing, where needed.",
          "Compare the claim process and how fast the insurer responds.",
        ],
      },
      {
        heading: "Value your car correctly",
        paragraphs: [
          "For comprehensive cover, the insurer agrees on the value or sum insured of your car. Insure it for a fair market value, not much higher or lower. If you add accessories, tell the insurer. Write down the true use of the vehicle, for example private or business, and update the policy if it changes.",
        ],
      },
      {
        heading: "Keep the certificate valid",
        paragraphs: [
          "Display the insurance certificate or sticker as required and keep a copy in the glove box. Download the digital certificate if your insurer provides one. Renew before expiry, because driving uninsured can lead to a heavy fine. After an accident, report to the police and insurer quickly and follow the claim steps.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-university-course-kenya",
    title: "How to Apply for a University Course in Kenya",
    excerpt: "Ready for university? Here is how to choose an accredited programme, apply directly and get funding through the official channels.",
    category: "Education & Funding",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Check accreditation",
        paragraphs: [
          "Before you pay any application fee, confirm that the university is accredited by the Commission for University Education (CUE) and that the course you want is approved. Check the CUE website or ask the university for its accreditation details. An unrecognised degree can cause problems with employers and further studies.",
        ],
      },
      {
        heading: "Choose the right path",
        paragraphs: [
          "Government-sponsored undergraduate places are placed through KUCCPS when the portal opens. You can also apply directly to public or private universities as a self-sponsored or parallel student. For postgraduate and diploma courses, apply directly to the university. Read the entry requirements and the mode of study, such as full time, evening or online.",
        ],
      },
      {
        heading: "Prepare your application",
        list: [
          "Your KCSE result slip or certificate, and previous transcripts for postgraduate study.",
          "Your national ID or birth certificate.",
          "Passport photos and a filled application form.",
          "The application fee, if charged, paid through the official channel.",
          "A personal statement or recommendation letter where required.",
        ],
      },
      {
        heading: "Plan your fees and funding",
        paragraphs: [
          "Ask for the full fee structure, including tuition, accommodation, exam and graduation fees. Apply for HELB or Higher Education Financing through the official portals. Keep copies of your admission letter, receipts and student ID. Be careful with agents who promise a place or a scholarship for a fee.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-pre-employment-medical",
    title: "How to Get a Pre-Employment Medical Examination in Kenya",
    excerpt: "New job asking for a medical report? Here is what the examination involves and how to get it done properly.",
    category: "Health & SHA",
    date: "2026-12-08",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why employers ask for it",
        paragraphs: [
          "Some jobs need a medical check before employment, for example food handling, driving, security, construction, childcare and jobs with physical demands. The employer wants to know that you can do the job safely and that you will not put others at risk. You should get a copy of the results.",
        ],
      },
      {
        heading: "Where to go",
        paragraphs: [
          "Ask the employer if they have a preferred hospital or clinic. If not, go to a reputable hospital or a public health facility. Make an appointment, take your national ID, a passport photo if needed, and the letter from the employer stating which tests are required. Keep the receipt for any fee you pay.",
        ],
      },
      {
        heading: "What is usually checked",
        list: [
          "A general physical examination and medical history.",
          "Blood tests, urine or stool tests depending on the job.",
          "A chest X-ray for food handlers and some other roles.",
          "Vision and hearing checks for drivers and machine operators.",
          "A doctor's report on fitness for the specific job.",
        ],
      },
      {
        heading: "Get the report and keep it private",
        paragraphs: [
          "Collect the signed and stamped report from the hospital and give it to the employer as asked. Keep your own copy in a safe place. Do not alter a report or use someone else's, because that is fraud. If a test result needs follow-up, see a doctor early so you can get treatment and advice.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-logo-business",
    title: "How to Create a Simple Logo for Your Small Business",
    excerpt: "You do not need an expensive designer to get a clean logo. Here are the basics of a good logo and how to make one.",
    category: "Web & Business",
    date: "2026-12-07",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What makes a good logo",
        paragraphs: [
          "A good logo is simple, easy to read and works at a small size, such as on a phone screen or a receipt. It should match your business, for example a playful style for a children's shop or a neat style for an accounting firm. Choose one or two colours and one or two fonts, and stick to them everywhere.",
        ],
      },
      {
        heading: "Make it yourself or hire help",
        paragraphs: [
          "A free or low-cost design tool such as Canva has templates you can edit with your business name and colours. Keep the design original and do not copy another company's logo or use a random photo from Google. For a more polished result, hire a local designer and ask for the original files.",
        ],
      },
      {
        heading: "Get the right files",
        list: [
          "A high-resolution PNG with a transparent background for websites and social media.",
          "An SVG or vector file so the logo prints clearly on signs and shirts.",
          "A one-colour version for stamps, receipts and simple printing.",
          "A square version for profile photos and a wide version for letterheads.",
        ],
      },
      {
        heading: "Test it before you print",
        paragraphs: [
          "Check that your logo is readable on a phone screen, a signboard and a black-and-white printout. Test the colours on light and dark backgrounds. If you plan to build a strong brand, register the logo as a trademark with KIPI. Use the same logo on your signboard, invoices, website and social pages.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-seo-blog-post",
    title: "How to Write a Blog Post That Ranks on Google",
    excerpt: "A good blog post answers a question people search for and brings free visitors to your business. Follow these simple SEO steps.",
    category: "Web & Business",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Start with one search question",
        paragraphs: [
          "Think about what your customers type into Google, such as how much does a logo cost in Kenya or how to fix a leaking pipe in Nakuru. Pick one main search phrase for each post and write about that topic clearly. Avoid writing a general article about many things at once.",
        ],
      },
      {
        heading: "Write for people first",
        list: [
          "Use the search phrase in the title, the first paragraph and one or two headings.",
          "Answer the main question early, in simple English.",
          "Use short paragraphs and clear subheadings so readers can scan.",
          "Add examples, prices where useful and steps the reader can follow.",
          "Finish with a clear next step, such as call us or WhatsApp us for a quote.",
        ],
      },
      {
        heading: "Add images and links",
        paragraphs: [
          "Add a clear photo or graphic and write a short description in the image alt text that includes the topic. Link to other helpful pages on your own website. Link to official sources, such as KRA or NTSA, when you mention rules or forms. Give every post a short meta description that makes people want to click.",
        ],
      },
      {
        heading: "Publish and share",
        paragraphs: [
          "Make sure the page loads fast on a phone and works on a small screen. Submit your sitemap in Google Search Console so Google finds the new post, and share the link on WhatsApp, Facebook and LinkedIn. Check Search Console after a few weeks to see which posts bring visitors, then update those posts regularly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-google-drive-business",
    title: "How to Use Google Drive to Store Your Business Documents",
    excerpt: "Keep invoices, licences and contracts safe and easy to find. Google Drive gives you free cloud storage and works on your phone.",
    category: "Web & Business",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why store documents online",
        paragraphs: [
          "Papers get lost, phones get stolen and laptops break. Cloud storage keeps a copy of your files on secure servers, so you can open them from any phone or computer. Google Drive comes with every Gmail account and includes Docs, Sheets and Slides for free.",
        ],
      },
      {
        heading: "Organise your folders",
        list: [
          "Create one main folder for the business, then subfolders for Registration, KRA, Invoices, Contracts, Staff and Photos.",
          "Use clear file names with dates, such as Invoice_2026-012.pdf.",
          "Upload important documents as PDFs and keep photos of certificates clear.",
          "Use Google Sheets to keep simple lists such as debtors or stock.",
        ],
      },
      {
        heading: "Share safely",
        paragraphs: [
          "When you share a file, give view access to people who only need to read it and edit access only to trusted people. Do not share your whole drive with a link. For staff, share only the folder they need. Turn on two-factor authentication for your Google account and use a strong password, because anyone who gets your email can reach your files.",
        ],
      },
      {
        heading: "Back up your phone too",
        paragraphs: [
          "Turn on Google Photos backup for business photos and receipts if you have space. Remember that free storage has a limit shared with Gmail and Photos. Check your storage from time to time, and consider a paid plan if you keep many photos or videos. Keep the most critical files in a second place as well.",
        ],
      },
    ],
  },
  {
    slug: "how-to-scan-documents-phone",
    title: "How to Scan Documents With Your Phone in Kenya",
    excerpt: "Need a clear PDF of your ID, certificate or invoice? You can scan it with your phone camera without buying a machine.",
    category: "Web & Business",
    date: "2026-12-04",
    readTime: "3 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Use Google Drive to scan",
        list: [
          "Open the Google Drive app on your Android phone and tap the plus button.",
          "Choose Scan and point the camera at the document.",
          "Keep the phone steady and let the app find the edges, then take the photo.",
          "Crop and adjust the corners so the page fills the frame, and choose the colour or black and white mode.",
          "Add more pages if needed, save as a PDF and give it a clear name.",
        ],
      },
      {
        heading: "On an iPhone",
        paragraphs: [
          "Open the Notes app, create a new note, tap the camera icon and choose Scan Documents. Take the photo, adjust the corners and save. Then tap share and choose Save to Files or send the PDF by email or WhatsApp. The Files app also keeps your scans organised in folders.",
        ],
      },
      {
        heading: "Get a good scan",
        paragraphs: [
          "Place the document on a flat, dark surface. Use good light and avoid shadows from your hands or phone. Keep the phone directly above the page so it does not look tilted. Check that all four corners and any stamps are clear. If the office asked for a certified copy, remember a phone scan is not the same as an advocate's certification.",
        ],
      },
      {
        heading: "Keep copies safe",
        paragraphs: [
          "Save scans to Google Drive or another cloud folder so you do not lose them if your phone gets stolen. Do not send scans of your ID, KRA PIN or bank details to strangers on WhatsApp. When sending documents, use a clear file name and check that you picked the right person.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-professional-email",
    title: "How to Write a Professional Email for Work and Business",
    excerpt: "A clear email gets a faster reply and makes your business look serious. Here is a simple structure to follow.",
    category: "Web & Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Use a clear subject line",
        paragraphs: [
          "The subject line tells the reader what the email is about before they open it. Be short and specific, for example Quote for website design or Request for invoice correction. Reply to an existing thread when possible instead of creating a new subject, so the history stays in one place.",
        ],
      },
      {
        heading: "Keep the body short",
        list: [
          "Start with a polite greeting, such as Dear Mr Otieno or Hello Wanjiku.",
          "State why you are writing in the first sentence.",
          "Give the key details in short paragraphs or a few bullet points.",
          "Say clearly what you want the reader to do and by when.",
          "End with a polite sign-off, your name, business and phone number.",
        ],
      },
      {
        heading: "Check before you send",
        paragraphs: [
          "Read the email once to check spelling, names and figures. Make sure you attached the right file and that the file has a clear name, such as Quote_Jane_Wanjiku.pdf. Check that you sent it to the right address and consider the cc and bcc fields so you do not share other people's addresses by mistake.",
        ],
      },
      {
        heading: "Reply in good time",
        paragraphs: [
          "Try to reply within one working day, even if only to say when you will answer fully. Keep old emails in folders and search them when a customer asks about a past order. Never send passwords, PINs or bank OTP codes by email. For sensitive documents, use a trusted file link instead of an open attachment.",
        ],
      },
    ],
  },
  {
    slug: "how-to-install-wordpress-hosting",
    title: "How to Install WordPress on Your Hosting",
    excerpt: "WordPress powers most business websites. Here is how to install it on your hosting account and set the basics.",
    category: "Web & Business",
    date: "2026-12-02",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What you need first",
        list: [
          "A domain name, such as yourbusiness.co.ke.",
          "A hosting plan that supports WordPress and PHP.",
          "Access to your hosting control panel, such as cPanel.",
        ],
      },
      {
        heading: "Use the one-click installer",
        paragraphs: [
          "Most cPanel hosts have Softaculous or a similar WordPress installer. Open it, click WordPress and then Install Now. Choose your domain, leave the directory empty if you want WordPress on the main site, and set a strong admin username and password different from admin. Use a business email address, not a free one, and submit.",
        ],
      },
      {
        heading: "If you install manually",
        paragraphs: [
          "Download WordPress from wordpress.org, create a MySQL database and user in cPanel, upload the files to public_html, open your domain in a browser and follow the setup form with the database details. This path is more technical, so ask your host or a developer if you are not sure.",
        ],
      },
      {
        heading: "Set the basics",
        paragraphs: [
          "Log in at yourdomain.co.ke/wp-admin. Open Settings to set the site title, tagline and permalinks to Post name. Install an SSL certificate and force https. Choose a fast, simple theme, delete unused themes and plugins, and install a backup and security plugin. Write your main pages, then add them to the menu.",
        ],
      },
    ],
  },
  {
    slug: "how-to-fix-website-down",
    title: "Your Website Is Down: How to Find the Problem and Fix It",
    excerpt: "Customers cannot reach your site and you are losing orders. Use this simple checklist to find and fix the most common causes.",
    category: "Web & Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Check the basics first",
        list: [
          "Try the site on another phone and another network, such as mobile data instead of Wi-Fi.",
          "Check if your internet is working and clear your browser cache.",
          "Check the expiry date of your domain and hosting, and whether a payment failed.",
          "Ask your host if there is a server problem or scheduled maintenance.",
        ],
      },
      {
        heading: "Read the error message",
        paragraphs: [
          "An error 403 or 404 can mean a file permission or page problem. A 500 or 503 error usually points to a server or plugin fault, a database issue or too many visitors. The message can guide you or your developer directly. Write down the exact error and the time it started.",
        ],
      },
      {
        heading: "Check recent changes",
        paragraphs: [
          "If the site was working before, think about what changed. Did you update a plugin, theme or PHP version, edit code or move the site? On WordPress, rename the plugins folder through the file manager to see if a plugin is causing the fault, then restore it if needed. Disable the new plugin or theme and test again.",
        ],
      },
      {
        heading: "Restore and prevent",
        paragraphs: [
          "If you cannot find the cause, ask your host or developer for help and restore the latest clean backup. Do not keep making changes while the site is down, and keep copies of error messages for them. Set up uptime monitoring and automatic backups so you know quickly when something breaks next time. We help businesses recover and maintain their websites.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-ride-hailing-driver",
    title: "How to Register as a Ride-Hailing Driver in Kenya",
    excerpt: "Want to earn with a ride-hailing app such as Uber or Bolt? Here are the documents and checks you usually need.",
    category: "NTSA & Vehicles",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Check the car and your licence",
        paragraphs: [
          "Most ride-hailing apps require a car that meets their age, size and condition rules, valid insurance, an NTSA inspection and a logbook in the owner's name. You also need a valid driving licence and a PSV badge for the car class. Check the app's current requirements before you buy or rent a car.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "Your national ID and valid driving licence.",
          "Your PSV badge.",
          "The logbook, valid insurance certificate and NTSA inspection certificate.",
          "A police clearance or certificate of good conduct, where the app asks for it.",
          "Clear photos of the car, the number plate and yourself.",
          "Bank or M-Pesa details in your own name.",
        ],
      },
      {
        heading: "Sign up on the app",
        paragraphs: [
          "Download the official driver app from your app store, create an account and choose the option to drive with your own car. Upload the documents and wait for verification. You may be invited for a short training or inspection. If you rent a car, agree in writing on the daily fee, fuel, insurance and who pays fines.",
        ],
      },
      {
        heading: "Stay safe and compliant",
        paragraphs: [
          "Keep the app updated, accept trips fairly and follow the road rules. Do not accept rides from people who ask you to cancel the app and pay cash, because your insurance and tracking may not cover you. Keep records of your earnings, fuel and expenses, and declare your income for tax. Treat passengers politely and carry your licence and papers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-pay-school-fees-mpesa",
    title: "How to Pay School Fees via M-Pesa Safely",
    excerpt: "Most schools collect fees through a Paybill number and a student account number. Follow these steps so your payment is received and you have proof.",
    category: "M-Pesa & Money",
    date: "2026-12-19",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Get the correct details from the school",
        paragraphs: [
          "Ask the school for its official Paybill or till number and the account number format for each student. Many schools use the student's admission number as the account number. Confirm the details from the school office, the official school website or a notice signed by the school. Do not rely on a number sent by a stranger in a WhatsApp group.",
        ],
      },
      {
        heading: "Pay with Paybill on M-Pesa",
        list: [
          "Dial *334# on your Safaricom line.",
          "Choose M-Pesa, enter your PIN and select Lipa na M-Pesa.",
          "Choose Pay Bill, then enter the school's business number.",
          "Enter the student's admission number as the account number.",
          "Enter the amount and read the name on the screen before you confirm.",
          "Confirm with your PIN and wait for the SMS with the transaction code.",
        ],
      },
      {
        heading: "Keep proof and follow up",
        paragraphs: [
          "Save the M-Pesa SMS, take a screenshot and show it to the school accounts office. Ask for a stamped receipt or an official acknowledgement, and check that the payment appears in the fee statement. If the school uses an online portal, log in and confirm that the balance has gone down. For a bank payment, use the school's official account details and keep the bank slip.",
        ],
      },
      {
        heading: "If the payment is missing at school",
        paragraphs: [
          "Give the school the transaction code, amount, date and the full phone number used. The school or bursar can check the Paybill statement from the bank. If the money went to the wrong number, ask the school for a letter and contact Safaricom customer care on 100 with the transaction code. Do not pay twice until the first payment has been traced.",
        ],
      },
      {
        heading: "Avoid school fee scams",
        paragraphs: [
          "Be careful with messages saying a school account has changed and asking you to send money to a new number. Call the school before you pay. Do not send money to a teacher's personal line unless the school confirms in writing that this is allowed. Read more about [spotting M-Pesa scams](/blog/how-to-spot-mpesa-scam) and [paying Paybill numbers](/blog/how-to-pay-paybill-mpesa).",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-mpesa-ratiba",
    title: "How to Set Up and Cancel M-Pesa Ratiba (Standing Order)",
    excerpt: "M-Pesa Ratiba sends fixed payments on a schedule, such as rent or school fees. Here is how to set it up and stop it safely.",
    category: "M-Pesa & Money",
    date: "2026-12-18",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What M-Pesa Ratiba does",
        paragraphs: [
          "M-Pesa Ratiba is a standing order that moves a set amount from your M-Pesa balance on a chosen date. You can pay a Paybill, a till number or a phone number, for example rent every month on the fifth. It saves you from remembering to pay each time, but the money must be in your M-Pesa balance on the day.",
        ],
      },
      {
        heading: "Set it up",
        list: [
          "Open the M-Pesa app or dial *334# and open the Ratiba or standing order option.",
          "Choose to pay a Paybill, till or phone number and enter the details.",
          "Enter the amount and the account number if the receiver uses one.",
          "Choose the start date and the frequency, such as weekly or monthly.",
          "Check the summary carefully, then confirm with your M-Pesa PIN.",
        ],
      },
      {
        heading: "Before the payment date",
        paragraphs: [
          "Make sure your M-Pesa balance is enough before the set date. If the balance is low, the payment may fail and you may be charged a small fee or miss the payment. Check the SMS you get after each attempt. Keep a copy of the first successful payment and compare it with the amount agreed with the receiver.",
        ],
      },
      {
        heading: "Change or cancel it",
        paragraphs: [
          "Open the Ratiba menu in the M-Pesa app or USSD and view your active standing orders. Choose the one you want, then edit it or cancel it. Cancel with enough time before the next payment date. If you cancelled because the landlord or school changed accounts, confirm the new details in writing before you create a new Ratiba.",
        ],
      },
      {
        heading: "When things go wrong",
        paragraphs: [
          "If money is deducted twice, check your statement in the [M-Pesa app](/blog/how-to-use-mpesa-app) and call Safaricom on 100 with the codes. If you changed your phone number, cancel your old Ratiba before the old line is switched off. Never set up a Ratiba for a person you do not trust, and never share your PIN.",
        ],
      },
    ],
  },
  {
    slug: "how-to-dispute-crb-listing",
    title: "How to Dispute a Wrong Entry on Your CRB Report",
    excerpt: "A wrong listing at a credit reference bureau can block your loan. You can dispute it for free. Here is the process.",
    category: "M-Pesa & Money",
    date: "2026-12-17",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "First get your credit report",
        paragraphs: [
          "Credit reference bureaus in Kenya are licensed by the Central Bank of Kenya. You can request a free or low-cost report from the licensed bureaus, such as TransUnion, Metropol and Creditinfo. The report lists your loans and any negative listings. Check every entry for wrong amounts, wrong dates, loans you never took, or a debt already paid. See our guide on [checking your CRB status](/blog/how-to-check-crb-status-kenya).",
        ],
      },
      {
        heading: "Talk to the lender first",
        paragraphs: [
          "If the listing comes from a bank, SACCO or mobile lender you know, ask them to correct it. Bring your payment receipts or statements showing the loan was paid or is up to date. Ask for a written confirmation that they will update the bureau. Many errors are fixed fastest by the lender that sent the data.",
        ],
      },
      {
        heading: "File a formal dispute with the bureau",
        list: [
          "Write a short letter or email to the bureau that holds the wrong listing.",
          "Give your full name, ID number, phone number and the report reference.",
          "List each entry you dispute and explain why it is wrong.",
          "Attach proof such as payment receipts, loan clearance letters and statements.",
          "Keep a copy of the dispute and note the date you filed it.",
        ],
      },
      {
        heading: "If the error is not fixed",
        paragraphs: [
          "If the bureau or lender does not correct a clear error, you can complain to the Central Bank of Kenya using the official complaints channel on the [CBK website](https://www.centralbank.go.ke). Explain what you disputed, attach your documents and the replies you received. You can also visit a CBK office for help. Keep all records until the report is clean.",
        ],
      },
      {
        heading: "Protect your credit record",
        paragraphs: [
          "Pay loans on time, keep mobile loans small and avoid borrowing from many lenders at once. Check your report at least once a year and after clearing a big loan. Do not pay an agent to remove a genuine listing, because genuine bad records cannot be deleted for a fee. Only errors and paid debts can be corrected.",
        ],
      },
    ],
  },
  {
    slug: "how-to-spot-loan-app-scam",
    title: "How to Spot a Fake Loan App in Kenya",
    excerpt: "Fake loan apps steal contacts, photos and money. Check these warning signs before you install or borrow.",
    category: "M-Pesa & Money",
    date: "2026-12-16",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Check if the lender is licensed",
        paragraphs: [
          "In Kenya, digital lenders must be licensed by the Central Bank of Kenya. Check the list of licensed digital credit providers on the [CBK website](https://www.centralbank.go.ke). If the lender is not on the list, be careful. A loan app with a new name, a simple logo and no company details is a risk.",
        ],
      },
      {
        heading: "Warning signs of a scam",
        list: [
          "The app asks for a fee before it gives you a loan, such as a processing or activation fee sent to a personal number.",
          "It asks for permission to read your contacts, photos, gallery and messages.",
          "The app is not on Google Play or the App Store, and you must download it from a link sent on WhatsApp.",
          "It offers a very large loan with no checks and no clear repayment terms.",
          "The lender calls your friends or family to shame you over a small balance.",
        ],
      },
      {
        heading: "Read the terms before you borrow",
        paragraphs: [
          "Before you accept a loan, check the amount you will receive, the total amount you will repay, the interest, late fees and the repayment period. A loan that grows every day can trap you. If the numbers are hidden or unclear, close the app. See our guide on [borrowing and repaying M-Pesa loans safely](/blog/how-to-manage-mpesa-loans).",
        ],
      },
      {
        heading: "Protect your data",
        paragraphs: [
          "Turn off permissions that a loan app does not need. Use a separate phone line for loans if possible and keep your main contacts on another phone. Never share your M-Pesa PIN, OTP code or bank password with anyone. If an app asks for them, it is likely a fraud, not a loan.",
        ],
      },
      {
        heading: "If a loan app abuses you",
        paragraphs: [
          "Stop paying if you are being threatened with harassment, but keep the evidence. Save screenshots of the messages, calls and the loan app details. Report to the police or DCI and to the Office of the Data Protection Commissioner for privacy abuse. You can also complain to CBK about an unlicensed or unfair lender. Tell your contacts to block strange numbers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-complain-police-ipoa",
    title: "How to Complain About Police Misconduct to IPOA",
    excerpt: "If police treat you wrongly, you can report it to the Independent Policing Oversight Authority. Here is what to bring and how it works.",
    category: "DCI & Police",
    date: "2026-12-15",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What IPOA handles",
        paragraphs: [
          "The Independent Policing Oversight Authority (IPOA) is a government body that investigates complaints about the conduct of police officers. This includes unlawful arrests, excessive force, abuse of office, corruption, harassment and neglect of duty. IPOA is free and independent of the police.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "Your national ID and phone number.",
          "The date, time, place and police station involved.",
          "The names or numbers of the officers, if you know them.",
          "The OB number or occurrence book details, if you have them.",
          "Photos, videos, medical reports, P3 form or police abstract.",
          "Names of witnesses and their contact details.",
        ],
      },
      {
        heading: "How to complain",
        paragraphs: [
          "You can complain at an IPOA office, through the IPOA website or by phone, and through some Huduma Centres. Fill in the complaint form and submit copies of your evidence. Keep the original documents and note the reference number. If your complaint is urgent, for example if someone is in danger, call the police emergency numbers first.",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "IPOA reviews the complaint and may investigate. It can recommend disciplinary action or prosecution and can refer cases to other bodies. Investigations can take time, so follow up politely with your reference number. If IPOA cannot take your case, ask for written reasons and seek legal advice. For criminal cases, see our guide on [reporting a crime at a police station](/blog/how-to-report-crime-police-station-kenya).",
        ],
      },
      {
        heading: "Stay safe and tell the truth",
        paragraphs: [
          "Give a factual account in your own words. False complaints can lead to trouble, so do not exaggerate. Keep copies of everything you send and record when you attended or called. Do not pay anyone who claims they can influence the case. More information is on the [IPOA website](https://www.ipoa.go.ke).",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-corruption-eacc",
    title: "How to Report Corruption to the EACC in Kenya",
    excerpt: "Bribery and abuse of office can be reported to the Ethics and Anti-Corruption Commission. Here is how to make a useful report.",
    category: "Business",
    date: "2026-12-14",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What the EACC does",
        paragraphs: [
          "The Ethics and Anti-Corruption Commission (EACC) investigates bribery, embezzlement, abuse of office and other forms of corruption in public and private institutions. You can report an incident or attempted bribery even if you did not pay. Reporting protects others from the same problem.",
        ],
      },
      {
        heading: "What makes a good report",
        list: [
          "Who was involved, including names, office and phone number if known.",
          "What was asked or promised, and the amount of money or favour.",
          "When and where it happened, with dates and times.",
          "Any proof such as messages, receipts, bank or M-Pesa records and recordings you lawfully made.",
          "Names of witnesses who saw or heard what happened.",
        ],
      },
      {
        heading: "How to report",
        paragraphs: [
          "Visit an EACC office, use the official EACC website or call the commission's published hotline. Some Huduma Centres also receive EACC complaints. Write your report clearly and attach copies of the evidence, not the originals. Ask for a reference number so you can follow up. Keep a copy of everything you send.",
        ],
      },
      {
        heading: "Your protection and safety",
        paragraphs: [
          "The law protects whistleblowers who report corruption in good faith. Do not confront the person alone or try to investigate on your own. Do not make false reports, because that is an offence. If you are asked for a bribe, say politely that you need to check, avoid paying and report it as soon as you can.",
        ],
      },
      {
        heading: "Related help",
        paragraphs: [
          "If a public office is delaying or mistreating you without a bribe, you can also [complain to the Ombudsman](/blog/how-to-complain-government-office-kenya). For more about your rights, visit the [EACC website](https://www.eacc.go.ke).",
        ],
      },
    ],
  },
  {
    slug: "how-to-verify-foreign-job-agency-kenya",
    title: "How to Verify a Foreign Job Agency Before You Pay",
    excerpt: "Fake agencies promise jobs abroad and take people's money. Check the licence and the contract before you commit.",
    category: "Business",
    date: "2026-12-13",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Only licensed agencies are allowed",
        paragraphs: [
          "Recruitment agencies that find jobs for Kenyans abroad must be licensed by the National Employment Authority (NEA). Dealing with an unlicensed agent is risky, because your money, passport and safety are not protected. Check the licence on the [NEA website](https://www.nea.go.ke) or visit an NEA office before you pay anything.",
        ],
      },
      {
        heading: "Questions to ask the agency",
        list: [
          "What is your NEA licence number and what countries are you allowed to recruit for?",
          "Which employer will I work for, and what is the written job offer?",
          "What is the salary, working hours, accommodation and medical cover?",
          "What are the total fees, and what does each fee cover?",
          "What visa or permit will I get, and who pays for travel?",
        ],
      },
      {
        heading: "Check the job and the contract",
        paragraphs: [
          "A genuine agency gives you a written contract and a job offer on the employer's official letterhead. Read the contract carefully and ask someone you trust to check it too. Be suspicious of a job offer that arrives on WhatsApp with no interview, a salary that sounds too high for the work, or a message saying you must pay a fee within hours to keep the job.",
        ],
      },
      {
        heading: "Pay safely and keep records",
        paragraphs: [
          "Pay only through the official agency account and ask for an official receipt showing the amount and purpose. Never pay to a personal account or a stranger's phone. Keep your passport in your own hands and do not surrender the original to an agent. Get copies of all forms, receipts and the contract.",
        ],
      },
      {
        heading: "If something goes wrong",
        paragraphs: [
          "If an agent disappears with your money, lies about a job or refuses to refund you, report to the NEA and the police with your receipts, messages and the contract. Do not let the agent pressure you into silence. Read more about [avoiding fake job adverts](/blog/how-to-avoid-fake-job-scam-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-company-vehicle-ntsa",
    title: "How to Register a Vehicle in a Company Name at NTSA",
    excerpt: "Buying a vehicle for your business? The logbook can be in the company name. Here are the documents and steps.",
    category: "NTSA & Vehicles",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why register in the company name",
        paragraphs: [
          "Some businesses buy vehicles under the company name so the asset belongs to the business, not a director. This makes accounts clearer and helps during audits or if directors change. The logbook will show the company as owner, and insurance and claims will be in the company name.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "Certificate of incorporation and company KRA PIN certificate.",
          "Latest CR12 showing the directors.",
          "A board resolution approving the purchase and naming who will sign for the vehicle.",
          "The purchase invoice and import or customs documents for a new vehicle.",
          "The national ID of the director or employee handling the process.",
        ],
      },
      {
        heading: "Steps on the NTSA portal",
        list: [
          "Log in to the NTSA TIMS portal through eCitizen and choose the company option where needed.",
          "Book an inspection and take the vehicle with the documents.",
          "Open the registration or transfer service and enter the company details and PIN.",
          "Upload the certificate, CR12, resolution and invoice, and pay the fees.",
          "Collect the logbook and number plates as instructed and keep the papers in the vehicle.",
        ],
      },
      {
        heading: "Insurance and use",
        paragraphs: [
          "Take motor insurance in the company name and give the insurer the correct use, such as private, commercial or PSV. If employees drive the vehicle, keep copies of their valid licences and set a clear policy on personal use. Record fuel, repairs and trips in the company books. Read our guides on [vehicle inspection](/blog/how-to-book-ntsa-vehicle-inspection) and [motor insurance](/blog/how-to-choose-motor-insurance-kenya).",
        ],
      },
      {
        heading: "If directors or the company change",
        paragraphs: [
          "If the company changes its name or directors, update the NTSA records where needed. If you later sell the vehicle, complete the transfer on NTSA with a company resolution and sale agreement. Keep a copy of the logbook at the office in case the original is lost.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-fire-safety-certificate-kenya",
    title: "How to Get a Fire Safety Certificate for Your Premises in Kenya",
    excerpt: "Shops, offices, schools, hotels and apartments need fire safety checks. Here is what the county fire service looks for.",
    category: "Business",
    date: "2026-12-11",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Who needs a fire safety certificate",
        paragraphs: [
          "County fire and rescue services inspect buildings to check that people can escape safely if a fire starts. Shops, offices, restaurants, hotels, schools, hospitals, godowns and apartment blocks may be asked for a fire safety certificate or clearance. It is often needed together with a county business permit or an insurance policy.",
        ],
      },
      {
        heading: "What inspectors check",
        list: [
          "Working fire extinguishers placed where people can reach them, with service tags.",
          "Clear exits and staircases with no locks or goods blocking them.",
          "Exit signs, emergency lighting and a clear assembly point.",
          "Safe electrical wiring, no overloaded sockets and a main switch people can reach.",
          "A fire alarm or bell where required and staff trained to use extinguishers.",
          "Safe storage of fuel, gas and chemicals away from living or working areas.",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "Visit the county fire and rescue service or the county licensing office to get the application form. Fill in the business details, attach your business permit, ID and a simple floor plan of the premises, and pay the inspection fee. The officers will visit the premises on a set date. If they find problems, they will give you a list to fix and a date to be re-inspected.",
        ],
      },
      {
        heading: "After the inspection",
        paragraphs: [
          "Once the premises pass, collect the certificate and display it as required. Keep a copy in your file. Check the expiry date and apply for renewal before it lapses. If you expand the building, add a gas line or change how you use the space, tell the fire service and ask if a fresh inspection is needed.",
        ],
      },
      {
        heading: "Keep your staff safe",
        paragraphs: [
          "Train staff on how to raise the alarm, use an extinguisher and guide customers out. Keep a small first aid kit and record any drills. Put up emergency numbers near the phone. Fire safety is not only for the certificate; it protects your customers and your stock. Combine it with [business insurance](/blog/how-to-choose-business-insurance) for real protection.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-email-on-phone",
    title: "How to Set Up Your Business Email on Your Phone",
    excerpt: "Answer customer emails from your phone using these IMAP and SMTP settings. Works for most Kenyan hosting providers and email plans.",
    category: "Web & Business",
    date: "2026-12-10",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Get your email settings first",
        paragraphs: [
          "Ask your email provider or web host for the mail server details. Usually the incoming mail server is imap.yourdomain.co.ke or mail.yourdomain.co.ke, and the outgoing mail server is smtp.yourdomain.co.ke or mail.yourdomain.co.ke. You need the full email address as the username, the mailbox password, and the port numbers. If your provider uses Gmail or Microsoft 365, choose those options instead.",
        ],
      },
      {
        heading: "Add it on an iPhone",
        list: [
          "Open Settings, then Mail or Apps, then Add Account, and choose Other.",
          "Choose Add Mail Account and enter your name, full email address and password.",
          "Under Incoming Mail Server, choose IMAP and enter the host, username and password.",
          "Under Outgoing Mail Server, enter the SMTP host, username and password, then save.",
          "Wait for the phone to verify the settings and check that the inbox loads.",
        ],
      },
      {
        heading: "Add it on an Android phone",
        paragraphs: [
          "Open the Gmail app, tap your profile picture, choose Add another account and pick Other. Enter your email address, choose Manual setup and select IMAP account. Put the IMAP server with port 993 and SSL or TLS, and the SMTP server with port 465 and SSL or 587 with TLS. Enter your password and accept the account settings.",
        ],
      },
      {
        heading: "If the password is rejected",
        paragraphs: [
          "Check the spelling of the full email address and password. Some providers block your phone if the server name is not exactly right, so copy it from your host's mail settings page. If two-factor login is on, use an app password instead of your main password. Also confirm that your mail service is active and your domain has not expired.",
        ],
      },
      {
        heading: "Use email safely on your phone",
        paragraphs: [
          "Use a screen lock and enable two-factor authentication on the email account. Do not open strange links or attachments from unknown senders. If you lose your phone, change the email password and sign out of the device from the email settings. Read our guide on [creating a professional business email](/blog/how-to-create-professional-business-email).",
        ],
      },
    ],
  },
  {
    slug: "how-to-reset-wordpress-admin-password",
    title: "How to Reset Your WordPress Admin Password",
    excerpt: "Locked out of your WordPress site? Try these three ways to reset the admin password, from the easiest to the technical.",
    category: "Web & Business",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Try the email reset first",
        paragraphs: [
          "Open yoursite.co.ke/wp-admin or the login page and click Lost your password. Enter your admin username or email address. WordPress will send a reset link to the admin email. If the email works, click the link and set a strong new password. If the email does not arrive, check spam, and confirm your mailbox still exists.",
        ],
      },
      {
        heading: "Ask your host for help",
        paragraphs: [
          "Many hosting providers have a WordPress management area or WP-CLI access. Ask support to reset the admin password or create a new admin user for you after you prove you own the account. This is safer than editing the database if you are not sure. The host can also check if the site is sending emails correctly.",
        ],
      },
      {
        heading: "Reset through phpMyAdmin",
        list: [
          "Log in to cPanel and open phpMyAdmin for the WordPress database.",
          "Find the wp_users table, which may have a different prefix in your database.",
          "Find your admin username and click Edit.",
          "In the user_pass field, paste the new password and select MD5 as the function, then save.",
          "Log in with the new password and change it again in your profile if you want.",
        ],
      },
      {
        heading: "If the username is unknown",
        paragraphs: [
          "Open the wp_users table in phpMyAdmin to see all usernames, or look in your welcome email from the host. If you have server access, the command wp user list shows them. If you suspect your site was hacked, do not just reset the password; scan for malware, update everything and ask a developer to check the site. Read [how to secure your WordPress site](/blog/how-to-secure-wordpress-website).",
        ],
      },
      {
        heading: "Prevent lockouts next time",
        paragraphs: [
          "Save your admin login in a [password manager](/blog/how-to-manage-passwords-safely), keep the admin email active and turn on two-factor login. Make sure a backup exists before you edit the database. Do not share admin accounts; create a separate account for each person.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-google-analytics",
    title: "How to Set Up Google Analytics on Your Website",
    excerpt: "Google Analytics shows how many people visit your site, where they come from and which pages they view. Here is how to install it.",
    category: "Web & Business",
    date: "2026-12-08",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Create your property",
        paragraphs: [
          "Go to analytics.google.com and sign in with the Google account that owns your business. Create an account for your business and add a property for your website. Choose your reporting time zone and currency. Google will give you a measurement ID that starts with G-, such as G-ABC123XYZ. Keep this ID safe.",
        ],
      },
      {
        heading: "Install the tracking code",
        list: [
          "On WordPress, install the Site Kit by Google plugin and connect it, or use an analytics plugin where you paste the G- ID.",
          "On a custom website, ask your developer to paste the Google tag code in the head section of every page.",
          "On a shop platform, look in its settings for Google Analytics or connect it through the platform's app.",
          "After installing, open your website on a phone and computer, then check Realtime in Analytics to see your visit.",
        ],
      },
      {
        heading: "What to check first",
        paragraphs: [
          "Open Reports to see users, page views, traffic sources and the pages people visit most. Set up conversions or events for important actions such as WhatsApp button clicks, form submissions or orders if your site supports them. Look at the phone report, because most Kenyan visitors use mobile data.",
        ],
      },
      {
        heading: "Keep your data clean",
        paragraphs: [
          "Exclude your own visits by filtering your IP address or using a browser setting, so your numbers are not inflated. Link Analytics with [Google Search Console](/blog/how-to-add-website-google-search-console) to see search words too. Update your privacy policy to say that you use analytics cookies, and use a cookie notice if needed.",
        ],
      },
      {
        heading: "Use the numbers to improve",
        paragraphs: [
          "Check Analytics each month. If a page gets many visits but no calls or messages, improve its buttons and text. If traffic is dropping, write more helpful content like our [SEO blog post guide](/blog/how-to-write-seo-blog-post) explains. Small changes based on real data help you get more customers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-connect-domain-to-website",
    title: "How to Connect Your Domain to Your Website",
    excerpt: "Your domain is your address and your hosting is your plot. Here is how to point the domain to your website and make it load securely.",
    category: "Web & Business",
    date: "2026-12-07",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Two common ways",
        paragraphs: [
          "You can connect a domain to hosting by changing the nameservers at your registrar to the ones your host gives you, or by editing DNS records. Nameservers are simpler when the whole website and email are managed by one host. DNS records are better when you keep email or other services somewhere else. Ask your host which method they support.",
        ],
      },
      {
        heading: "Using nameservers",
        list: [
          "Copy the nameserver addresses from your hosting welcome email, for example ns1.yourhost.co.ke and ns2.yourhost.co.ke.",
          "Log in to your domain registrar or KeNIC account and open the domain settings.",
          "Replace the current nameservers with the host's nameservers and save.",
          "Wait for the change to spread, which can take a few hours and up to a day or two.",
        ],
      },
      {
        heading: "Using DNS records",
        paragraphs: [
          "In your domain's DNS settings, create an A record for the main domain pointing to your hosting IP address. Create a CNAME record for www pointing to your main domain or the host target. If you use business email on the same domain, keep the existing MX and TXT records unchanged. Ask your host for the exact records and values.",
        ],
      },
      {
        heading: "Secure it with SSL",
        paragraphs: [
          "After the domain points to the new site, install or enable the free SSL certificate in your hosting panel and force all pages to https. Open the site on both the www and non-www versions to make sure both work. Read [how to check if your website is secure](/blog/how-to-check-website-ssl-security).",
        ],
      },
      {
        heading: "If the site does not show",
        paragraphs: [
          "Wait and clear your browser cache, then test on mobile data. Check for typing mistakes in the nameservers or IP address. Ask your host and registrar to confirm that the DNS is correct. If you already had email on the domain, make sure the MX records were not deleted, then send a test email. We can help you connect domains, hosting and email.",
        ],
      },
    ],
  },
  {
    slug: "how-to-stop-wordpress-comment-spam",
    title: "How to Stop Comment Spam on Your WordPress Website",
    excerpt: "Hundreds of spam comments can slow your site and fill your email. These settings and plugins keep your comments clean.",
    category: "Web & Business",
    date: "2026-12-06",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why comment spam is a problem",
        paragraphs: [
          "Spam comments contain links to bad websites and can make your site look untrustworthy to visitors and Google. They also fill your database and inbox. Most spam comes from automated programs, so a few simple settings block a lot of it.",
        ],
      },
      {
        heading: "Change the discussion settings",
        list: [
          "Log in to WordPress and open Settings, then Discussion.",
          "Tick the option that comments must be manually approved.",
          "Tick the option that a comment author must have a previously approved comment.",
          "Set the option that holds a comment with too many links for moderation.",
          "Turn off comments and pingbacks on old posts where you do not need them.",
        ],
      },
      {
        heading: "Use anti-spam tools",
        paragraphs: [
          "Install Akismet Anti-spam and connect it to your account, or use another reputable anti-spam plugin. Avoid installing many plugins that do the same job. If your site does not use comments at all, you can close comments site-wide in the Discussion settings and remove the comment form from your theme.",
        ],
      },
      {
        heading: "Clean the spam you already have",
        paragraphs: [
          "Open Comments, click Spam and choose Empty Spam. Then review Pending and delete anything that is not a real customer or reader. Do not approve comments that only contain a link or praise with a link. Real comments can help your site look active, so keep those.",
        ],
      },
      {
        heading: "Keep control of plugins",
        paragraphs: [
          "Only install plugins that are updated for your WordPress version, and delete the plugins you do not use. A security plugin can also limit login attempts and block bad traffic. For more protection, read [how to secure your WordPress site](/blog/how-to-secure-wordpress-website) and [how to speed it up](/blog/how-to-speed-up-wordpress-website).",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-sha-accredited-hospital",
    title: "How to Check If a Hospital Accepts SHA Before You Go",
    excerpt: "Not every clinic is accredited by SHA. Check before you travel so you do not get a surprise bill at the counter.",
    category: "Health & SHA",
    date: "2026-12-05",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why check first",
        paragraphs: [
          "The Social Health Authority (SHA) works with accredited hospitals, clinics, laboratories and pharmacies. If you visit a facility that is not accredited, your SHA cover may not pay for the service. Checking first saves you time and money, especially in an emergency or when you travel to another town.",
        ],
      },
      {
        heading: "How to check the list",
        list: [
          "Open the [SHA website](https://sha.go.ke) and look for the list of accredited health facilities.",
          "Ask the hospital reception or SHA desk if they are accredited and which services are covered.",
          "Call the SHA customer care number published on the website for confirmation.",
          "Ask neighbours, relatives or your employer's health officer which nearby facilities work with SHA.",
        ],
      },
      {
        heading: "Before you visit",
        paragraphs: [
          "Check your own cover and your dependants on the [SHA portal](/blog/how-to-check-sha-status). Carry your national ID and, for children, their birth certificates or SHA details. If your cover is not active, ask why and fix the contribution or employment records before a non-emergency visit. In a real emergency, go to the nearest hospital first and sort the paperwork after.",
        ],
      },
      {
        heading: "At the facility",
        paragraphs: [
          "Tell the SHA desk at the hospital that you are using SHA and give your details. If you are referred to another facility, ask whether the referral is approved and whether the next facility is accredited. Keep all receipts for any extra services you pay for privately, and check your SHA statement if you are not sure what was paid.",
        ],
      },
      {
        heading: "If you are denied service",
        paragraphs: [
          "If an accredited hospital says your SHA cover is not working, ask them to check the portal again and show your registration and payment records. Call SHA customer care for help. If a hospital refuses to serve you because you are on SHA, you can complain to SHA or the [Ombudsman](/blog/how-to-complain-government-office-kenya) after raising it with the hospital.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-certified-copy-title-deed",
    title: "How to Get a Certified Copy of Your Title Deed in Kenya",
    excerpt: "Lost your title deed or need proof of ownership for a bank? Here is how to get a certified copy or official search from the lands office.",
    category: "Business",
    date: "2026-12-04",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Certified copy or official search",
        paragraphs: [
          "People often confuse two documents. An official search shows who is registered as the owner and any charges or restrictions on the land. A certified copy of the title or register is a copy of the title document kept at the lands registry, stamped to show it matches the official record. Banks and buyers may ask for one or both.",
        ],
      },
      {
        heading: "Where to apply",
        paragraphs: [
          "Apply at the lands registry where the land is registered. Many parcels can also be accessed through the [Ardhisasa](/blog/how-to-do-land-search-ardhisasa) platform. Bring your original national ID, the copy of the title or the parcel number, and proof that you are the owner or have permission to apply, such as a letter from the owner or a court order.",
        ],
      },
      {
        heading: "Steps at the registry",
        list: [
          "Do a land search to confirm the parcel number and the registered owner.",
          "Fill in the application form for a certified copy or official search.",
          "Pay the fee shown and keep the receipt.",
          "Attach copies of your ID and ownership documents as required.",
          "Collect the document when it is ready and check all names, numbers and stamps.",
        ],
      },
      {
        heading: "If the title was lost",
        paragraphs: [
          "If the original title deed is lost, report the loss at a police station. Then apply at the lands office for a replacement or for the official process to be followed, which may include a notice and objections. You may need a sworn [affidavit](/blog/how-to-make-affidavit-kenya) explaining how the title was lost. An advocate can guide you through the steps and prepare the documents.",
        ],
      },
      {
        heading: "Beware of land fraud",
        paragraphs: [
          "Never pay a stranger who claims they can get you a copy quickly without a visit or application. Check the search and title carefully, and confirm that the details match the land you think you own. Keep certified copies in a safe place and share copies, not the original, when applying for a loan or sale.",
        ],
      },
    ],
  },
  {
    slug: "how-to-complain-consumer-cak",
    title: "How to Complain About a Product or Service in Kenya (CAK)",
    excerpt: "Bought a faulty product or got cheated by a seller? The Competition Authority of Kenya can help consumers for free.",
    category: "Business",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What CAK handles",
        paragraphs: [
          "The Competition Authority of Kenya (CAK) protects consumers from unfair business practices and promotes fair competition. It can look into false or misleading adverts, unfair prices or terms, and goods or services that do not match what was promised. You can complain about a shop, online seller, service provider or manufacturer.",
        ],
      },
      {
        heading: "Complain to the seller first",
        list: [
          "Go back to the seller with the receipt, the product and photos of the problem.",
          "Explain clearly what went wrong and what you want, such as a repair, replacement or refund.",
          "Write down the date, the person you spoke to and what they promised.",
          "Keep the original packaging, receipt and any messages or adverts that made you buy.",
        ],
      },
      {
        heading: "How to file a complaint with CAK",
        paragraphs: [
          "If the seller ignores you, file a complaint on the [CAK website](https://www.cak.go.ke) or visit a CAK office. Give your name, ID and phone number, the seller's business name and location, what you bought, the problem and the solution you want. Attach copies of your receipt, chat messages, photos or video and any replies from the seller.",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "CAK reviews the complaint and may contact the seller to mediate or investigate. It can order a seller to stop misleading adverts or compensate consumers in some cases. Keep all your documents and follow up with your reference number. Do not return the product or accept a solution you are unhappy with without advice.",
        ],
      },
      {
        heading: "Prevent problems before you buy",
        paragraphs: [
          "Buy from licensed or registered sellers, read the terms and ask for a receipt. Check [how to spot a fake online shop](/blog/how-to-spot-fake-online-shop-kenya) before paying online. If you already paid with M-Pesa and have proof, a formal complaint is stronger. Complaints to CAK are free; do not pay agents to file for you.",
        ],
      },
    ],
  },
  {
    slug: "how-to-search-business-name-ecitizen",
    title: "How to Search a Business or Company Name on eCitizen",
    excerpt: "Before you print signboards or register a name, check that it is free. Here is how the official name search on eCitizen works.",
    category: "Business",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why search first",
        paragraphs: [
          "The Business Registration Service rejects names that are the same as or too close to an existing business, company or trademark. If you pay for signboards, domain names and flyers before the search, you may lose money. A search also shows you how similar names are written and what category fits your business.",
        ],
      },
      {
        heading: "Steps on eCitizen",
        list: [
          "Log in to your eCitizen account at [ecitizen.go.ke](https://www.ecitizen.go.ke).",
          "Open the Business Registration Service and choose name search.",
          "Type the names you want, from first choice to third choice.",
          "Choose whether the name is for a company, business name or other entity.",
          "Pay the small search fee shown and submit the request.",
          "Open the results to see which names are available and which are rejected and why.",
        ],
      },
      {
        heading: "Tips for a name that passes",
        paragraphs: [
          "Avoid names that describe only the goods, such as Best Shoes, because such names are hard to protect. Avoid famous brand names and names that sound like a government office. Check that the same name is free as a domain and on Facebook, Instagram and WhatsApp. Our guide on [choosing a business name](/blog/how-to-choose-business-name-kenya) has more tips.",
        ],
      },
      {
        heading: "Reserve and register",
        paragraphs: [
          "If a name is available, you can usually reserve it for a set period and then use it when you register your business name or company. Keep the search approval and the approval dates. If your first choice is rejected, try the next one instead of arguing over a similar name.",
        ],
      },
      {
        heading: "If you use the name online",
        paragraphs: [
          "After registration, buy the matching domain and set up a simple website or [Facebook page](/blog/how-to-create-facebook-page-business). Register a trademark with KIPI if you plan to build a big brand. Keep your registration certificate safe and display the business name as it appears on it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-kenya-eta-visa",
    title: "How to Apply for a Kenya eTA or Visa Before You Travel",
    excerpt: "Most visitors to Kenya need an electronic travel authorisation before boarding. Here is how to apply on the official site and avoid scams.",
    category: "eCitizen",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Do you need an eTA or a visa?",
        paragraphs: [
          "Kenya requires most foreign visitors to get an electronic travel authorisation, called eTA, before travel. Some countries are exempt and some travellers need a visa instead. Check your nationality and passport on the official [Kenya eTA website](https://www.etakenya.go.ke) before you apply. Requirements can change, so always use the official site.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "A passport that is valid for at least six months after your intended stay.",
          "A clear passport bio page photo and a recent passport-style photo.",
          "Your flight booking, showing entry and exit dates.",
          "The address and contact details of where you will stay.",
          "A phone number and email address you check often.",
          "A valid debit or credit card to pay the fee.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Open the official eTA website and create an account.",
          "Choose the eTA or visa category that fits your visit and fill in your details exactly as on your passport.",
          "Upload the photo and passport page and enter your travel and accommodation details.",
          "Pay the fee shown on the official site and submit the application.",
          "Check your email and the portal for updates and download the approval before you travel.",
        ],
      },
      {
        heading: "Apply early and avoid scams",
        paragraphs: [
          "Apply several days before your flight, not on the day you travel, to leave time for queries. Some websites look official and charge double or more. Only use the official government portal. Your airline will ask for the eTA approval before boarding. If you are not sure, contact the Kenyan embassy or consulate in your country.",
        ],
      },
      {
        heading: "Related guides",
        paragraphs: [
          "If you plan to stay longer as a visitor, read [how to extend a visitor visa](/blog/how-to-extend-visitor-visa-kenya). If you plan to work or study, read our guides on [work permits](/blog/how-to-apply-work-permit-kenya) and [student passes](/blog/how-to-apply-student-pass-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-youth-fund-yedf",
    title: "How to Apply for Support from the Youth Enterprise Development Fund",
    excerpt: "Young entrepreneurs in Kenya can get affordable funding and training through YEDF. Here is what the fund looks for and how to apply.",
    category: "Business",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Who the fund supports",
        paragraphs: [
          "The Youth Enterprise Development Fund (YEDF) supports Kenyan youth aged 18 to 35 with loans, business development support and training. It works through groups and youth-owned enterprises and aims to help young people start or grow income-generating activities. Products, limits and terms change, so confirm current details on the [YEDF website](https://www.yedf.go.ke) or at a YEDF office.",
        ],
      },
      {
        heading: "What you can apply for",
        list: [
          "Group loans for registered youth groups with a viable business idea.",
          "Individual or enterprise loans for youth who own a business and need working capital or equipment.",
          "Training and mentorship on business skills, record keeping and marketing.",
          "Market support and business support where programmes are open.",
        ],
      },
      {
        heading: "What to prepare",
        list: [
          "National IDs of all group members or the individual applicant.",
          "Group certificate of registration and constitution for groups.",
          "Business registration, KRA PIN and county permit if the business is registered.",
          "A simple business plan and budget showing how the money will be used and repaid.",
          "Bank account details in the group or business name.",
          "Records of the business, such as sales book, M-Pesa statement and receipts.",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "Visit the nearest YEDF office, youth office or constituency office to ask when applications are open and what forms to use. Some applications are made online. Fill in the form correctly, attach the documents and submit before the deadline. Keep a copy of everything you submit and attend any interview or vetting meeting.",
        ],
      },
      {
        heading: "After you get the money",
        paragraphs: [
          "Use the funds for the purpose in your plan and keep every receipt. Keep the business and personal money separate, and repay on time through the official channel. If you fall behind, contact YEDF early to discuss a payment plan. Read our guides on [writing a business plan](/blog/how-to-write-business-plan-kenya) and [simple bookkeeping](/blog/how-to-keep-simple-bookkeeping).",
        ],
      },
      {
        heading: "Avoid scams",
        paragraphs: [
          "YEDF does not work through strangers who ask for money to push your application. Do not pay a bribe or a middleman. Check offices and websites through official numbers and keep all communication in writing. If someone promises a loan for a fee, walk away and report them.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-international-driving-permit-kenya",
    title: "How to Get an International Driving Permit in Kenya",
    excerpt: "Driving abroad? Many countries accept an International Driving Permit alongside your Kenyan licence. Here is how to get one.",
    category: "NTSA & Vehicles",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What an IDP does",
        paragraphs: [
          "An International Driving Permit (IDP) is a small booklet that translates your Kenyan driving licence into several languages. It lets police and car rental companies in other countries read your licence. It does not replace your Kenyan licence; you must carry both. Most countries accept it for short visits, but some require you to convert your licence instead, so check the rules of the country you are visiting.",
        ],
      },
      {
        heading: "Who issues it",
        paragraphs: [
          "In Kenya, IDPs are issued by the Automobile Association of Kenya (AA Kenya). Apply at an AA Kenya office before you travel, because the permit is normally not issued on the same day. Check the AA Kenya website for the current office locations, fee and required documents.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "Your valid Kenyan driving licence, and a copy of it.",
          "Your passport and a copy of the photo page.",
          "Your national ID.",
          "Two or more passport-size photos.",
          "The completed application form and the fee.",
          "A copy of your travel ticket or itinerary where asked.",
        ],
      },
      {
        heading: "Steps to apply",
        list: [
          "Download or collect the IDP application form from AA Kenya.",
          "Fill it in clearly with your name exactly as on your licence and passport.",
          "Attach the copies and photos and pay the fee at the office.",
          "Check the details on the permit when you collect it, especially your licence number and expiry date.",
          "Keep the permit with your licence during your trip and make a copy in case it is lost.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [
          "Check that your Kenyan driving licence is valid before you apply. If it has expired, renew it first using our [driving licence renewal guide](/blog/how-to-renew-driving-licence-kenya). The IDP is usually valid for one year, so do not apply too early. Before you drive abroad, confirm that the country accepts the permit and check whether you need extra insurance.",
        ],
      },
    ],
  },
  {
    slug: "how-to-import-goods-small-business",
    title: "How to Import Goods for Your Small Business in Kenya",
    excerpt: "Importing can lower your stock costs, but customs and shipping need planning. Here is the general process for a small importer.",
    category: "Business",
    date: "2026-12-18",
    readTime: "6 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Check the market before you order",
        paragraphs: [
          "Do not import a container before you know you can sell the goods. Test a small quantity first and compare the total landed cost with local prices. The landed cost includes the goods, shipping, insurance, duty, VAT, port charges, clearing fees and transport to your shop. Many beginners forget these extra costs and sell at a loss.",
        ],
      },
      {
        heading: "Get your papers ready",
        list: [
          "A KRA PIN and a valid Tax Compliance Certificate in your business name.",
          "Business registration and a bank account for payments.",
          "A reliable supplier, with a written proforma invoice showing the goods, price and shipping terms.",
          "A licensed clearing agent to guide you through KRA customs.",
        ],
      },
      {
        heading: "Check rules and standards",
        paragraphs: [
          "Some goods are restricted or need permits. Some products must meet Kenya Bureau of Standards rules before they can be sold. Ask your clearing agent and the relevant regulator before you pay the supplier. Also confirm the correct HS code for your goods, because the code decides the duty rate.",
        ],
      },
      {
        heading: "Ship, clear and pay duty",
        list: [
          "Agree with the supplier on shipping to Mombasa or by air to Nairobi, depending on the goods and urgency.",
          "The clearing agent lodges the import declaration and the Import Declaration Form with KRA customs.",
          "KRA assesses the duty, VAT and other charges, and gives a payment slip.",
          "Pay through the official channel and get the goods released from the port or airport.",
          "Transport the goods to your shop and check them against the invoice for damage or missing items.",
        ],
      },
      {
        heading: "Keep records and stay clean",
        paragraphs: [
          "Keep every invoice, shipping document, customs entry and payment receipt. Declare the purchase in your books and keep tax records, because KRA can ask for them during an audit. Avoid paying duty in cash to an agent without an official receipt. Read our guides on [importing a car](/blog/how-to-import-car-kenya) and [business bookkeeping](/blog/how-to-keep-simple-bookkeeping).",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-barcode-gs1-kenya",
    title: "How to Get a Barcode for Your Product in Kenya (GS1)",
    excerpt: "Supermarkets and online shops need a barcode on your product. Here is how to get an official one from GS1 Kenya.",
    category: "Business",
    date: "2026-12-17",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Why you need a proper barcode",
        paragraphs: [
          "A barcode is the pattern of black lines with numbers that a scanner reads. Supermarkets, pharmacies and online stores use barcodes to track stock and price goods. A barcode from GS1 Kenya gives your product a unique number that no other product in the world has. Do not copy another product's barcode or use a fake one, because stores will reject your goods.",
        ],
      },
      {
        heading: "Join GS1 Kenya",
        paragraphs: [
          "Barcodes are issued to companies that become members of GS1 Kenya. Contact GS1 Kenya through its official website or office and ask for the membership form. You will need your business registration, KRA PIN and company details. Fees depend on how many products you need to code and whether you choose an annual or other membership option.",
        ],
      },
      {
        heading: "Get your numbers and print",
        list: [
          "After approval, GS1 gives you a company prefix and a block of numbers for your products.",
          "Give each product variant, such as size or flavour, its own number.",
          "Give the numbers to a printer who understands barcode printing, so the lines are sharp and the right size.",
          "Test the printed barcode with a scanner before you print thousands of labels.",
          "Register the product details where your buyers or GS1 ask.",
        ],
      },
      {
        heading: "Prepare for supermarkets",
        paragraphs: [
          "Besides a barcode, supermarkets will ask for product certificates, clean packaging, a reliable supply and clear prices. Check labelling rules for your product type, such as expiry dates and ingredients. Keep your membership active so your barcode stays valid. Read our guide on [pricing your products](/blog/how-to-price-products-small-business) before you set wholesale prices.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-exporting-goods-kenya",
    title: "How to Start Exporting Goods from Kenya",
    excerpt: "Kenyan coffee, tea, fruit, crafts, clothes and services sell abroad. Here is what a small exporter needs to know.",
    category: "Business",
    date: "2026-12-16",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Find a buyer and a market",
        paragraphs: [
          "Start with a product you can supply reliably and a market you can research. Use trade fairs, exporter groups, the Kenya Export Promotion and Branding Agency and online marketplaces to meet buyers. Confirm the buyer is real before you ship goods or pay anyone. Agree on the product, quality, packaging, price, payment terms and delivery date in writing.",
        ],
      },
      {
        heading: "Meet the standards and paperwork",
        list: [
          "Business registration, KRA PIN and a valid Tax Compliance Certificate.",
          "Product certificates, such as phytosanitary certificates for plants and produce, or health certificates for food.",
          "A certificate of origin, which buyers and customs may ask for.",
          "Export documents prepared with your freight forwarder and clearing agent.",
        ],
      },
      {
        heading: "Choose how to ship and get paid",
        paragraphs: [
          "Small goods can go by air; larger goods go by sea through Mombasa or other ports. Ask a freight forwarder for a quote that includes transport, handling, customs and insurance. For payment, agree on a method that protects you, such as part payment before shipping and the balance before release of documents, or a letter of credit for large orders. Be careful with buyers who ask for credit on the first order.",
        ],
      },
      {
        heading: "Clear customs and get support",
        paragraphs: [
          "Your clearing agent handles the customs export entry. Keep copies of the invoice, packing list, transport documents, certificates and payment receipts. Register with the relevant trade bodies if your product needs a licence. The [Kenya Export Promotion and Branding Agency](https://www.keproba.go.ke) and county trade offices can guide new exporters on markets, training and trade fairs.",
        ],
      },
      {
        heading: "Start small and learn",
        paragraphs: [
          "Begin with one product and one buyer. Learn the costs, timelines and buyer expectations before you expand. Keep records of every sale for tax and future orders. Read our guides on [exporting payments](/blog/how-to-get-paid-foreign-clients-kenya) and [business insurance](/blog/how-to-choose-business-insurance) for goods in transit.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-quotation-client",
    title: "How to Write a Quotation for a Client in Kenya",
    excerpt: "A clear quotation helps you win the job and avoid arguments about price later. Here is what to include and how it differs from an invoice.",
    category: "Business",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Quotation or invoice",
        paragraphs: [
          "A quotation is an offer to supply goods or services at a stated price before the work is done. An invoice is a bill sent after the work or delivery. Do not title your quotation as an invoice, because that confuses customers and your accounts. Once the client accepts a quotation in writing, it can act as an agreement.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "The word Quotation, a quote number and the date.",
          "Your business name, KRA PIN, phone, email and address.",
          "The client's name and contact details.",
          "A clear list of items or services, quantities, unit prices and totals.",
          "VAT shown separately if you are VAT registered, and any delivery or installation charges.",
          "How long the quote is valid, for example 14 or 30 days.",
          "Payment terms, such as a deposit and the balance on delivery, and the expected timeline.",
        ],
      },
      {
        heading: "Write clear terms",
        paragraphs: [
          "Say what is included and what is not, such as materials, transport or revisions. Mention any condition that changes the price, for example if the client changes the scope. If you give a discount, show it clearly instead of hiding it in the prices. Keep the quote simple and one or two pages long.",
        ],
      },
      {
        heading: "Send and follow up",
        paragraphs: [
          "Send the quotation as a PDF by email or WhatsApp and mention the main points in the message. Follow up after two or three days. When the client accepts, ask them to confirm in writing and send a deposit invoice if needed. Our [invoice guide](/blog/how-to-write-invoice-kenya) shows the next step after you finish the job.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reduce-business-costs",
    title: "How to Reduce Costs in Your Small Business Without Losing Sales",
    excerpt: "Higher costs can eat all your profit. Here are simple ways to cut waste and spend less while keeping customers happy.",
    category: "Business",
    date: "2026-12-14",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know where the money goes",
        paragraphs: [
          "You cannot cut what you do not measure. List every business expense for one month: stock, rent, transport, airtime, electricity, water, wages, packaging, fees and loan interest. Mark each one as fixed, like rent, or variable, like stock. Also work out the profit on each product or service so you know which ones actually make money.",
        ],
      },
      {
        heading: "Cut waste first",
        list: [
          "Check for stock that spoils, gets damaged or never sells, and order less of it.",
          "Turn off lights and machines when not in use and fix leaking taps.",
          "Plan deliveries and trips to save fuel and transport fare.",
          "Buy packaging in the right size and avoid printing more receipts or flyers than you need.",
          "Cancel subscriptions, bundles or services you no longer use.",
        ],
      },
      {
        heading: "Negotiate with suppliers",
        paragraphs: [
          "Ask your main suppliers for a better price when you pay on time or buy in bigger amounts. Compare at least three suppliers before you order. Join with other small shops to buy in bulk and share transport. Do not change to a cheaper supplier if the quality will drive customers away.",
        ],
      },
      {
        heading: "Raise value, not just prices",
        paragraphs: [
          "Sometimes the answer is higher sales, not only lower costs. Improve your best-selling products, train staff to serve customers better and use free marketing methods. If you must raise a price, explain the value and do it for the products where costs have risen most. Read our guides on [pricing products](/blog/how-to-price-products-small-business) and [low-budget marketing](/blog/how-to-market-small-business-low-budget).",
        ],
      },
      {
        heading: "Check your numbers every month",
        paragraphs: [
          "Use [simple bookkeeping](/blog/how-to-keep-simple-bookkeeping) to compare this month with last month. If profit is falling, find the line that changed. Small savings every week add up to real money at the end of the year.",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-divorce-kenya",
    title: "How to File for Divorce in Kenya",
    excerpt: "Ending a marriage is a court process. Here is a general guide to the grounds, documents and steps in the Family Court.",
    category: "Business",
    date: "2026-12-13",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "When a court can end a marriage",
        paragraphs: [
          "A marriage in Kenya can only be ended by a court. The Marriage Act allows divorce where the marriage has broken down beyond repair, for example due to adultery, cruelty, desertion, living apart for a long period or other serious reasons. The law also protects the rights of children and the weaker partner. Speak to an advocate before you file so you understand your options.",
        ],
      },
      {
        heading: "Where and what to file",
        paragraphs: [
          "Divorce cases are filed in the Family Division of the High Court or in a Magistrate's court with family jurisdiction, usually where the family lives. You can file through the Judiciary eFiling portal or at the court registry. The main document is a petition for divorce, which explains the marriage, the grounds and what you want for children, property and maintenance.",
        ],
      },
      {
        heading: "Documents to prepare",
        list: [
          "Your marriage certificate.",
          "IDs or birth certificates of both spouses, and birth certificates of the children.",
          "Details of property owned together and debts.",
          "Evidence of the grounds, where you have it, such as messages or records.",
          "Details of proposed arrangements for children and support.",
        ],
      },
      {
        heading: "Steps in the case",
        list: [
          "Consult an advocate and decide whether to file for divorce, separation or mediation.",
          "File the petition and pay the court fee, then serve the other spouse.",
          "The other spouse may file an answer or cross-petition.",
          "The court may refer you to mediation or hear the case.",
          "If divorce is granted, the court issues a decree nisi, and later a decree absolute that ends the marriage.",
        ],
      },
      {
        heading: "Children and property",
        paragraphs: [
          "The court looks at the best interests of the children first, including custody, maintenance and schooling. Property is shared according to the law and what each spouse contributed. Keep records of your contributions. If you cannot afford a lawyer, ask about [free legal aid](/blog/how-to-apply-legal-aid-kenya). Never stop paying child support or take children from school during the case.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-child-maintenance-kenya",
    title: "How to Apply for Child Maintenance in Kenya",
    excerpt: "Every child has a right to food, shelter, school and health care. If the other parent is not supporting your child, here is what to do.",
    category: "Business",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Maintenance is a legal duty",
        paragraphs: [
          "Both parents must maintain their child, whether they are married or not. Maintenance covers food, shelter, clothing, school fees, medical care and other needs. If one parent refuses or stops paying, the other parent or a guardian can apply to the Children's Court for a maintenance order.",
        ],
      },
      {
        heading: "Start with the Children's Office",
        paragraphs: [
          "Go to the sub-county Children's Office where the child lives. A Children's Officer will listen to both parents and try to help you agree on support and contact. Many cases are settled here with a written agreement. If no agreement is reached, the officer can guide you on filing in the Children's Court.",
        ],
      },
      {
        heading: "What to bring",
        list: [
          "The child's birth certificate and national ID or birth certificate of the parent applying.",
          "The other parent's name, phone number and address, or workplace if known.",
          "School fee structure, medical bills and other receipts for the child.",
          "Proof of your own income and expenses.",
          "Any messages or records about the support already paid or refused.",
        ],
      },
      {
        heading: "If you go to court",
        paragraphs: [
          "You file an application for maintenance at the Children's Court. The court looks at the child's needs, the parents' incomes and ability to pay, and orders a fair amount and how it is paid. You can ask for the money to be paid through a bank or M-Pesa and for school fees to be paid directly to the school. Keep receipts for everything you spend on the child.",
        ],
      },
      {
        heading: "If the other parent refuses to pay",
        paragraphs: [
          "Report back to the Children's Officer or the court. An order can be enforced, and a parent who defies the court can face serious consequences. Do not stop the other parent from seeing the child just because maintenance is not paid, because the child has a right to both parents. For other family processes, read our guide on [divorce](/blog/how-to-file-divorce-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-privacy-policy-website",
    title: "How to Write a Privacy Policy for Your Website in Kenya",
    excerpt: "If your website collects names, phone numbers, emails or payment details, you need a privacy policy. Here is what it should say.",
    category: "Web & Business",
    date: "2026-12-11",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Why you need one",
        paragraphs: [
          "Kenya's Data Protection Act controls how businesses collect and use personal data. If your website has a contact form, order form, newsletter or online shop, you collect personal data. A privacy policy tells visitors what you collect, why and how you protect it. It also helps you look trustworthy and is expected by many payment providers.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "Who you are, the business name and how to contact you.",
          "What personal data you collect, such as name, phone number, email, address and location.",
          "Why you collect it, for example to deliver goods, answer questions or send offers.",
          "Who you share it with, such as delivery companies or payment providers.",
          "Whether you use cookies or analytics tools, and what they do.",
          "How long you keep the data and how you protect it.",
          "The rights of the person, such as asking for a copy, correction or deletion of their data.",
          "How you will tell users if the policy changes.",
        ],
      },
      {
        heading: "Write it in plain language",
        paragraphs: [
          "You can use a policy generator or a template, but edit it to match your real business. Do not copy another company's policy that says you do things you do not do. Tell the truth about sharing data with third parties and overseas services. If you are unsure, ask a lawyer who understands data protection.",
        ],
      },
      {
        heading: "Publish it properly",
        paragraphs: [
          "Create a page on your website, for example yoursite.co.ke/privacy, and link to it in the footer and on every form where you collect data. Add a short notice next to the form, such as By submitting this form you agree to our Privacy Policy. If you use cookies, add a cookie banner where needed. Read our guide on [writing website content](/blog/how-to-write-website-content-business).",
        ],
      },
      {
        heading: "Keep it updated",
        paragraphs: [
          "Review the policy when you add a new tool, like a payments plugin, chat widget or newsletter. Show the date it was updated. Keep your customer data secure with strong passwords and secure hosting, and only collect the data you really need. You can learn more on the [Office of the Data Protection Commissioner](https://www.odpc.go.ke) website.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-landing-page",
    title: "How to Create a Landing Page That Converts Visitors",
    excerpt: "A landing page has one job: turn a visitor into a call, message or order. Here is how to build one that works.",
    category: "Web & Business",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Pick one goal",
        paragraphs: [
          "A landing page promotes one offer and asks for one action, such as call us, WhatsApp us, place an order or fill a form. Do not send visitors to your full website menu where they get lost. Decide the goal before you write a single word, for example get 20 WhatsApp enquiries about a service this week.",
        ],
      },
      {
        heading: "What to put on it",
        list: [
          "A clear headline that says what you offer and who it is for.",
          "One short paragraph with the main benefit and why you are trusted.",
          "A photo or short video of the product, service or work you have done.",
          "A few bullet points with key facts, such as price, delivery time or warranty.",
          "Short reviews or results from past customers.",
          "One clear button repeated on the page, such as WhatsApp Us or Call Now.",
        ],
      },
      {
        heading: "Keep it fast and simple",
        paragraphs: [
          "Most visitors are on phones and mobile data, so test on a phone first. Compress images, remove unnecessary blocks and keep the page short enough to scroll in a minute. Put the contact button where a thumb can reach it. If you collect orders, use a simple form or a [WhatsApp chat button](/blog/how-to-add-whatsapp-button-website).",
        ],
      },
      {
        heading: "Send traffic and measure",
        paragraphs: [
          "Share the landing page on Facebook, TikTok, WhatsApp status and Google Business Profile. Add a tracking tool or [Google Analytics](/blog/how-to-set-up-google-analytics) so you can see how many people visit and how many call or message. Try different headlines and photos, keep what works and change what does not.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-google-forms-orders",
    title: "How to Use Google Forms to Take Orders and Bookings",
    excerpt: "You do not need a paid system to collect orders. A free Google Form sends all details to one sheet. Here is how to set it up.",
    category: "Web & Business",
    date: "2026-12-09",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Create the form",
        paragraphs: [
          "Open forms.google.com and sign in with your Google account. Create a new blank form and give it a clear title, such as Order Form or Booking Form. Write a short welcome note explaining how customers will receive their order or confirmation. Then add questions for the details you need.",
        ],
      },
      {
        heading: "Questions to ask",
        list: [
          "Customer name and phone number, marked as required.",
          "Product or service, as a multiple-choice list or checkboxes.",
          "Quantity, size or colour where relevant.",
          "Delivery or pickup option and delivery location.",
          "Budget or preferred date and time for a booking.",
          "Any notes, such as a gift message or special request.",
        ],
      },
      {
        heading: "Connect the responses",
        paragraphs: [
          "Open the Responses tab and link the form to a Google Sheet so every order goes into a spreadsheet you can sort and follow up. Turn on email notifications to get a message when someone submits the form. You can also choose to send the customer a confirmation message with your next steps, such as a payment link or your M-Pesa number.",
        ],
      },
      {
        heading: "Share the form",
        paragraphs: [
          "Click Send and copy the link. Share it on WhatsApp, your [Facebook page](/blog/how-to-create-facebook-page-business) and your website. You can also share it as a QR code on a poster. Check the form on a phone, because most customers will fill it there. Shorten the link or use the built-in short URL so it is easy to type.",
        ],
      },
      {
        heading: "Use it safely",
        paragraphs: [
          "Do not ask for ID numbers, M-Pesa PINs or bank details in the form. Write your payment terms clearly, such as no delivery until M-Pesa payment is confirmed. Reply to each order on WhatsApp to confirm, and keep the responses sheet backed up in [Google Drive](/blog/how-to-use-google-drive-business).",
        ],
      },
    ],
  },
  {
    slug: "how-to-backup-wordpress-site",
    title: "How to Back Up Your WordPress Website (Files and Database)",
    excerpt: "A broken update or a hack can take your website offline in minutes. A proper backup lets you restore it. Here is how.",
    category: "Web & Business",
    date: "2026-12-08",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What a full backup contains",
        paragraphs: [
          "A WordPress site has two main parts: the files, which include your theme, plugins and images, and the database, which holds your posts, pages, settings, users and orders. A backup must include both. Images and plugins alone are not enough. Keep the backup off your web server, because if the server fails, the backup on the same server is lost too.",
        ],
      },
      {
        heading: "Use your host's backups",
        paragraphs: [
          "Many hosting plans include automatic daily backups or a backup tool in cPanel. Ask your host how often they back up, how long they keep copies and how to restore. Download a copy to your computer or cloud storage every month. Hosting backups are a good safety net, but you should still keep your own copy.",
        ],
      },
      {
        heading: "Use a backup plugin",
        list: [
          "Install a trusted plugin such as UpdraftPlus or your host's recommended tool.",
          "Choose a schedule, such as daily for the database and weekly for files, or weekly for both on a small site.",
          "Connect a remote storage like Google Drive or Dropbox so copies are kept off the server.",
          "Run a backup manually before you update WordPress, plugins or themes.",
          "Set the number of copies to keep so old backups do not fill your storage.",
        ],
      },
      {
        heading: "Test a restore",
        paragraphs: [
          "A backup you never test may not work. Once in a while, restore it on a test site or ask your developer to check it. Make sure you know how to restore if your site goes down. Read our guide on [fixing a website that is down](/blog/how-to-fix-website-down) for the steps to take when something breaks.",
        ],
      },
      {
        heading: "Keep backups safe",
        paragraphs: [
          "Protect the cloud account that holds your backups with a strong password and [two-factor authentication](/blog/how-to-set-up-two-factor-authentication). Do not keep the only copy on the same laptop or server. For a business website, combine backups with [WordPress security](/blog/how-to-secure-wordpress-website), and check your backup files are created every week.",
        ],
      },
    ],
  },
  {
    slug: "how-to-prevent-online-order-fraud",
    title: "How to Prevent Online Order Fraud in Your Small Shop",
    excerpt: "Fake payment screenshots and dishonest buyers can cost you stock and money. Use these checks before you release goods.",
    category: "Web & Business",
    date: "2026-12-07",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "A screenshot is not proof of payment",
        paragraphs: [
          "A buyer may send a screenshot of an M-Pesa message that was edited or sent from another line. Always confirm the money in your own M-Pesa statement, till or Paybill portal, or in your bank account. Wait until you see the actual credit before you pack or deliver goods. The small delay is better than losing your stock.",
        ],
      },
      {
        heading: "Check the transaction code",
        paragraphs: [
          "Ask the buyer for the M-Pesa transaction code and check the amount, phone number and name in your statement. For Paybill payments, check the account number too. If you use a payment gateway on your website, rely on the order status in your dashboard, not on an email that says payment was made. For large orders, call the buyer to confirm details.",
        ],
      },
      {
        heading: "Watch for known tricks",
        list: [
          "A buyer sends more money than the price and asks you to send back the difference. Refuse and report it.",
          "A new account orders many items at once and rushes you to deliver before payment clears.",
          "A buyer asks you to send money to a third party to release a fake payment.",
          "A buyer refuses to share a phone number or keeps changing the delivery address.",
          "A seller asks for a deposit to a personal number that does not match the business name.",
        ],
      },
      {
        heading: "Set clear rules",
        paragraphs: [
          "Write on your website, WhatsApp catalog and Facebook page that goods are released only after payment is confirmed. State your delivery, return and refund rules. For expensive goods, use cash on delivery or a trusted courier. Keep records of every order, payment and delivery in a simple book or spreadsheet.",
        ],
      },
      {
        heading: "If you are targeted",
        paragraphs: [
          "Save the chats, phone numbers and account details. Report to the police or DCI with the evidence. Warn other sellers in your business groups. For more protection, connect your [Paybill or till](/blog/how-to-request-business-paybill-till) to a system that confirms payments automatically, and read [how to spot fake online shops](/blog/how-to-spot-fake-online-shop-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-web-developer-kenya",
    title: "How to Choose a Web Developer in Kenya",
    excerpt: "A website is a business asset, so choose the person who builds it carefully. Here is what to ask and agree on before you pay.",
    category: "Web & Business",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Look at real work",
        paragraphs: [
          "Ask for links to websites they have built, and open them on a phone. Check that the sites load fast, work on mobile and have working contact forms. Ask for references from past clients and call them. Be careful with a developer who only shows screenshots and cannot share a single live website.",
        ],
      },
      {
        heading: "Ask for a written quote and scope",
        list: [
          "What pages and features are included, such as a blog, shop, booking form or M-Pesa payments.",
          "The total cost, deposit and payment stages, and what is charged later.",
          "The timeline for design, build and launch.",
          "What content and photos you must provide.",
          "Training on how to update the site yourself.",
          "The cost of hosting, domain and support after launch.",
        ],
      },
      {
        heading: "Agree on ownership and access",
        paragraphs: [
          "Make sure the domain, hosting and website accounts are in your name, or that you get the login details at the end. Ask who owns the design, code and content. Get the admin login, database and files handed over in writing. Never let a developer hold your domain hostage or demand a big fee to release your own site.",
        ],
      },
      {
        heading: "Check security and speed",
        paragraphs: [
          "Ask how they will protect the site with SSL, updates and backups. Ask them to set up [Google Search Console](/blog/how-to-add-website-google-search-console) and [Analytics](/blog/how-to-set-up-google-analytics). See our guides on [website security](/blog/how-to-check-website-ssl-security) and [WordPress speed](/blog/how-to-speed-up-wordpress-website) so you know what to expect.",
        ],
      },
      {
        heading: "Sign a simple contract",
        paragraphs: [
          "Put the scope, price, dates and payment stages in a short written contract signed by both sides. Pay a deposit and the rest at agreed stages, not the full amount upfront. Keep copies of all messages and receipts. Choose the developer who explains things clearly and answers your questions, not only the one with the lowest price.",
        ],
      },
    ],
  },
  {
    slug: "how-to-save-money-kenya",
    title: "How to Save Money Every Month in Kenya",
    excerpt: "Saving is easier when the money is moved away from your daily spending. Use these simple habits to build your savings.",
    category: "M-Pesa & Money",
    date: "2026-12-05",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Pay yourself first",
        paragraphs: [
          "When money comes in, put a small amount into savings before you spend on anything else. Even KES 200 a week is a start. Treat savings like a bill that must be paid. Start with an amount you can keep every month, then increase it when your income grows. Read our guide on [making a family budget](/blog/how-to-make-family-budget) to find the money to save.",
        ],
      },
      {
        heading: "Keep savings separate",
        list: [
          "Open a separate savings account or M-Pesa savings pocket from your daily money.",
          "Leave the ATM card for the savings account at home or do not request one.",
          "Set a standing order or M-Pesa Ratiba to move money on payday.",
          "Use a goal name, such as rent deposit, school fees or emergency fund.",
        ],
      },
      {
        heading: "Build an emergency fund first",
        paragraphs: [
          "Before you invest or buy big items, save enough to cover three to six months of basic costs if income stops. Keep this money where you can reach it quickly, such as a savings account or a SACCO deposit. Do not use a fixed deposit or land for emergencies, because you cannot withdraw quickly.",
        ],
      },
      {
        heading: "Cut small leaks",
        paragraphs: [
          "Track your spending for a month and look for small daily costs, such as snacks, extra data bundles, impulse buys and unnecessary trips. Try a no-spend week or carry lunch from home. When you receive a bonus or refund, save part of it before it disappears. Avoid borrowing from mobile loans for daily needs, because fees eat into your savings.",
        ],
      },
      {
        heading: "Save for goals and avoid scams",
        paragraphs: [
          "Write down what you are saving for and the amount needed, then work out how much to save each week or month. Check savings groups and SACCOs carefully before you join, as we explain in [joining a SACCO safely](/blog/how-to-join-sacco-safely). If someone promises to double your money quickly, it is a scam, not savings.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-investing-kenya",
    title: "How to Start Investing in Kenya as a Beginner",
    excerpt: "Investing can grow your money over time, but only if you understand the risk. Here is a simple, safe way to begin.",
    category: "M-Pesa & Money",
    date: "2026-12-04",
    readTime: "6 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Save and prepare before you invest",
        paragraphs: [
          "Do not invest money you need for rent, school fees or emergencies. First build an emergency fund and pay off expensive loans, such as mobile loans or credit cards. Then invest only money you will not need for at least three to five years. Learn the basics before you put in a large amount, and start with a small amount you can afford to lose.",
        ],
      },
      {
        heading: "Common options for beginners",
        list: [
          "Money market funds from licensed fund managers, which are easy to join and withdraw from.",
          "Treasury bills and bonds sold by the Central Bank of Kenya through the DhowCSD portal or your bank.",
          "SACCO savings and shares, after checking the SACCO is licensed and well managed.",
          "Unit trusts and other collective investment schemes approved by the Capital Markets Authority.",
          "Shares on the Nairobi Securities Exchange through a licensed stockbroker.",
          "Land or a business, which need more research and money.",
        ],
      },
      {
        heading: "Check who is licensed",
        paragraphs: [
          "Before you give money to any fund manager, SACCO or online investment platform, check its licence. Fund managers and collective schemes are regulated by the Capital Markets Authority, banks and digital lenders by the Central Bank of Kenya, and deposit-taking SACCOs by SASRA. Check the official websites before you sign up. You can check the [Central Bank of Kenya](https://www.centralbank.go.ke) for more information.",
        ],
      },
      {
        heading: "Watch out for investment scams",
        paragraphs: [
          "If someone promises fixed high returns every day or week, or pays you for recruiting friends, it is likely a pyramid scheme or Ponzi scheme. These schemes use money from new members to pay old ones and always collapse. Do not be pressured to invest quickly, and do not send money to personal accounts. Ask for written documents and take time to think.",
        ],
      },
      {
        heading: "Diversify and keep learning",
        paragraphs: [
          "Spread your money across different investments instead of putting all of it in one place. Check your investments every few months, not every day. Keep records of what you put in and any withdrawals, and declare investment income when you file your [annual tax return](/blog/how-to-file-annual-income-tax-return-kenya). Ask a licensed financial adviser for help if you are unsure.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-sha-referral",
    title: "How to Get a Referral Under SHA for Specialist Care",
    excerpt: "SHA usually expects you to start at a primary facility and get a referral for higher care. Here is how the referral works.",
    category: "Health & SHA",
    date: "2026-12-03",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why referrals matter",
        paragraphs: [
          "The Social Health Authority uses a referral system so patients get care at the right level. You normally start at a primary care facility, such as a health centre or clinic, and get a referral to a hospital for specialist tests or treatment. If you go straight to a higher facility without a referral, SHA may not cover the service, except in emergencies.",
        ],
      },
      {
        heading: "Who gives the referral",
        paragraphs: [
          "A doctor or clinical officer at an SHA-accredited primary facility assesses you and writes a referral to a higher-level accredited facility. The referral must be for tests or treatment that the primary facility cannot provide. Ask the doctor to explain what is covered and which hospital you are being referred to.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "Your national ID and SHA details.",
          "The referral form or letter from the referring facility.",
          "Test results, X-rays and clinic notes from the first facility.",
          "The name and contact of the hospital or specialist you are referred to.",
        ],
      },
      {
        heading: "At the specialist facility",
        paragraphs: [
          "Tell the SHA desk at the hospital that you have a referral and show your papers. Confirm that the hospital is SHA-accredited and that the service is covered before you start treatment. Keep receipts for any item SHA does not pay for. If the hospital asks for an approval or authorisation from SHA, wait for it before paying, unless it is an emergency.",
        ],
      },
      {
        heading: "In an emergency",
        paragraphs: [
          "If you or your child needs urgent care, go to the nearest hospital first and sort the paperwork later. Emergency care should not be delayed for a referral. Remember to check your [SHA status](/blog/how-to-check-sha-status) and carry your ID whenever you visit a health facility.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-yellow-fever-certificate-kenya",
    title: "How to Get a Yellow Fever Vaccination Certificate in Kenya",
    excerpt: "Some countries ask for a yellow fever certificate before you enter. Here is where to get vaccinated and how the certificate works.",
    category: "Health & SHA",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "When you need the certificate",
        paragraphs: [
          "A yellow fever vaccination certificate is required by some countries for travellers arriving from or passing through areas where yellow fever exists. Some trips or jobs may also advise it for your own protection. Check the entry rules of the country you are travelling to, and ask the airline or embassy if you are unsure. A certificate bought from the street is fake and will be rejected.",
        ],
      },
      {
        heading: "Where to get the vaccine",
        paragraphs: [
          "Yellow fever vaccines are given only at designated yellow fever vaccination centres, such as selected public health facilities and some private hospitals approved by the health authorities. Search for the approved centres or ask at your local public health office. Do not get the vaccine from a random pharmacy or an unapproved clinic.",
        ],
      },
      {
        heading: "What to carry",
        list: [
          "Your national ID or passport.",
          "A passport-size photo where required.",
          "Your travel ticket or itinerary if you have one.",
          "Your vaccination card with any earlier vaccines recorded.",
          "The fee set by the approved centre, and a phone to get updates.",
        ],
      },
      {
        heading: "After the vaccination",
        paragraphs: [
          "A health worker checks your health before giving the vaccine. The certificate, called the International Certificate of Vaccination or Prophylaxis, is filled in with your name, passport number, the date and the batch details. Check that all details are correct and keep the original safe. Carry it with your passport when you travel.",
        ],
      },
      {
        heading: "Health advice before travel",
        paragraphs: [
          "Visit a travel clinic a few weeks before you go to check other vaccines, malaria tablets and health advice for your destination. Keep copies of your certificate and other medical records in your bag. If you feel unwell after travel, see a doctor and tell them where you went. Read our guide on [medical reports](/blog/how-to-get-medical-report-kenya) if an employer asks for health documents.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-helb-compliance-certificate",
    title: "How to Get a HELB Compliance Certificate",
    excerpt: "Some jobs, tenders and public applications ask for a HELB compliance certificate. Here is who needs it and how to apply on the HELB portal.",
    category: "Education & Funding",
    date: "2026-12-01",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What it shows",
        paragraphs: [
          "A HELB compliance certificate shows that a former student loan beneficiary is compliant with the loan terms, such as paying the loan as required or having a valid record with the Higher Education Loans Board. Some employers, tender processes and public offices may ask for it. Check with the office that asked you for the certificate about the exact type they need.",
        ],
      },
      {
        heading: "Check your loan record first",
        paragraphs: [
          "Log in to your HELB student portal to see your loan balance and repayment status. If you have a loan that is due, make sure your payments are up to date and that HELB has recorded them. If a payment is missing, send the payment receipt to HELB for matching before you apply. Our guide on [checking your HELB balance](/blog/how-to-check-helb-loan-balance) can help.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Log in to the HELB portal at helb.co.ke or use the HELB mobile app.",
          "Open the compliance certificate or clearance service in your account.",
          "Confirm your personal and loan details and update your phone and email if they changed.",
          "Pay any fee shown through the official HELB channels.",
          "Submit the application and download the certificate when it is ready.",
        ],
      },
      {
        heading: "If you are stuck",
        paragraphs: [
          "If the portal does not show the certificate, or your record is wrong, visit a HELB office or contact HELB support with your ID and payment proof. Do not pay a stranger to get the certificate for you, because the certificate comes from HELB records. Keep a printed copy and a PDF in a safe place.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-cr12-company",
    title: "How to Get a CR12 for Your Company on eCitizen",
    excerpt: "Banks, tenders and buyers often ask for a CR12. Here is what it shows and how to download it from the Business Registration Service.",
    category: "Business",
    date: "2026-11-30",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What a CR12 is",
        paragraphs: [
          "A CR12 is an official document issued by the Registrar of Companies. It shows the current directors, shareholders, share capital and the company's status. It is not the certificate of incorporation. Banks, county offices, tenders and buyers ask for a recent CR12 to confirm who owns and controls the company.",
        ],
      },
      {
        heading: "How to download it",
        list: [
          "Log in to your eCitizen account at [ecitizen.go.ke](https://www.ecitizen.go.ke).",
          "Open the Business Registration Service and choose the CR12 or company record service.",
          "Search for your company by name or registration number and select it.",
          "Pay the fee shown and download the CR12 as a PDF.",
          "Check that the directors, shareholders and shareholding match your current records.",
        ],
      },
      {
        heading: "If the details are out of date",
        paragraphs: [
          "If a director has resigned or new shares were issued, file the change on the portal first and then get a fresh CR12. Keep the changes up to date by filing [annual returns](/blog/how-to-file-company-annual-returns-kenya) and changes of directors. Old CR12s can make a bid or loan application fail.",
        ],
      },
      {
        heading: "When others ask for it",
        paragraphs: [
          "Many offices ask for a CR12 issued in the last six months, so download a fresh one before you apply. Keep a copy in your company file and send a PDF by email. Read our guides on [registering a company](/blog/how-to-register-company-kenya) and [opening a company bank account](/blog/how-to-open-company-bank-account).",
        ],
      },
    ],
  },
  {
    slug: "how-to-convert-business-name-to-company",
    title: "How to Convert a Business Name to a Limited Company in Kenya",
    excerpt: "Growing past a sole proprietorship? You can convert your registered business name into a limited company. Here is how the process works.",
    category: "Business",
    date: "2026-12-19",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Why convert",
        paragraphs: [
          "A business name is owned by one person and has no separate legal personality. A limited company is separate from its owners and its shareholders, which makes it easier to bring in partners, open a company bank account, win tenders and limit personal liability. Convert when you want to grow, not only because someone tells you to.",
        ],
      },
      {
        heading: "Check the name and prepare details",
        list: [
          "Do a company name search on the Business Registration Service portal to confirm your preferred name is free.",
          "Prepare the proposed shareholders, directors, share capital and registered address.",
          "Have your KRA PIN and the KRA PINs of each director.",
          "Decide whether you will keep the same business name or register a new one.",
        ],
      },
      {
        heading: "Apply on eCitizen",
        paragraphs: [
          "Log in to [eCitizen](https://www.ecitizen.go.ke), open the Business Registration Service and choose company registration. Fill in the name reservation, company type and director details, then download and sign the forms where required. Upload the signed documents and pay the fee shown. Keep the receipts and the certificate of incorporation safe.",
        ],
      },
      {
        heading: "Move your assets and accounts",
        paragraphs: [
          "A new company is a new legal person, so your business name does not turn into the company automatically. Apply for a new KRA PIN for the company, open a new company bank account and transfer or licence assets such as vehicles or a lease in writing. Update your invoices, licences, suppliers and customers. Tell KRA and county offices about the change so your records match.",
        ],
      },
      {
        heading: "Close or keep the old registration",
        paragraphs: [
          "Ask the Business Registration Service whether to formally cease the old business name once the company is active, and keep proof of the closure. Do not operate both without clear records, because unpaid taxes or debts can follow the old name. Read our guides on [registering a business name](/blog/how-to-register-business-name-kenya) and [filing annual returns](/blog/how-to-file-company-annual-returns-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-file-small-claims-court-kenya",
    title: "How to File a Case in the Small Claims Court in Kenya",
    excerpt: "Owed a small amount of money? The Small Claims Court is faster and simpler than a normal court. Here is the general process.",
    category: "Business",
    date: "2026-12-18",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "What the court handles",
        paragraphs: [
          "The Small Claims Court hears money claims up to the limit set by law, such as unpaid invoices, loans to friends, deposits and small business debts. It uses simple procedures, so many people file without a lawyer. Claims above the limit go to the Magistrate's Court. Confirm the current limit and court stations on the Judiciary website before you file.",
        ],
      },
      {
        heading: "Try to settle first",
        paragraphs: [
          "Send the debtor a written demand by WhatsApp or email and keep a copy. State clearly what is owed, why and by when. Give a short deadline. Many debts are paid once the debtor sees you are serious. If you settle, write a short agreement on how the money will be paid, and keep it signed or confirmed in a message.",
        ],
      },
      {
        heading: "Prepare your documents",
        list: [
          "Your ID and the debtor's name, phone number and address.",
          "Invoices, receipts, delivery notes or a written agreement.",
          "The demand message and any reply from the debtor.",
          "A short statement of what happened, with dates and amounts.",
          "The filing fee and, where needed, a statement of your claim.",
        ],
      },
      {
        heading: "File and attend the hearing",
        paragraphs: [
          "File your claim at the Small Claims Court registry or through the Judiciary eFiling system. The court gives you a case number and sets a hearing date, and the debtor is served with the claim. Attend every hearing with your original documents. The court hears both sides, encourages settlement and gives a decision. If you win, the court can issue an order that helps you recover the money.",
        ],
      },
      {
        heading: "After the judgment",
        paragraphs: [
          "If the debtor does not pay as ordered, apply to the court for enforcement, such as attachment of goods or salary. Keep receipts for every payment you receive. For larger business disputes, talk to an advocate. Read our guide on [recovering unpaid invoices](/blog/how-to-recover-unpaid-invoices) and [seeking legal aid](/blog/how-to-apply-legal-aid-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-partnership-business-kenya",
    title: "How to Register a Partnership Business in Kenya",
    excerpt: "Two or more people running a business together? A partnership is one way to register. Here is what it needs and what to agree on.",
    category: "Business",
    date: "2026-12-17",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "What a partnership is",
        paragraphs: [
          "A partnership is a business owned by two or more people who share profits and losses. It is registered under the Partnership Act at the Business Registration Service. Unlike a limited company, partners are usually personally liable for the debts of the business. Make sure every partner understands this before you register.",
        ],
      },
      {
        heading: "Agree in writing first",
        paragraphs: [
          "Write a partnership agreement before you pay for anything. It should state who contributed what, how profits and losses are shared, who manages the business, how decisions are made, what happens if a partner leaves, falls sick or dies, and how disputes are settled. Our guide on [writing a partnership agreement](/blog/how-to-write-partnership-agreement) shows what to include.",
        ],
      },
      {
        heading: "Register on eCitizen",
        list: [
          "Search and reserve the business name on the Business Registration Service portal.",
          "Complete the partnership registration form with partners' names, IDs, KRA PINs and addresses.",
          "State the business activity and the registered address.",
          "Pay the fee and download the partnership certificate.",
          "Register the partnership for a KRA PIN and open a bank account in the partnership name.",
        ],
      },
      {
        heading: "Keep records and file returns",
        paragraphs: [
          "Register for the taxes that apply to your activity, such as VAT if your turnover crosses the threshold. Keep a separate bank account and simple books for the business. File the required partnership and income tax returns each year on iTax. Read our guides on [KRA PIN registration](/blog/how-to-get-kra-pin) and [simple bookkeeping](/blog/how-to-keep-simple-bookkeeping).",
        ],
      },
      {
        heading: "When to change to a company",
        paragraphs: [
          "As the business grows or takes on risk, a limited company can protect personal assets. Moving is a new registration, not a simple name change. Read our guide on [converting a business name to a company](/blog/how-to-convert-business-name-to-company) before you decide.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-child-under-sha",
    title: "How to Register Your Child Under SHA in Kenya",
    excerpt: "Children need their own SHA registration to get cover. Here is how to add your child as a dependant and what you need.",
    category: "Health & SHA",
    date: "2026-12-16",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Why children must be registered",
        paragraphs: [
          "Under the Social Health Authority, every person needs a SHA record, including children. A child is usually registered as a dependant under a parent or guardian who is registered and contributes. Without a SHA record, the child may not get cover at a health facility. Registration is separate from the birth certificate, even though you need the birth certificate to prove the relationship.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "The child's birth certificate and birth certificate number.",
          "The parent's or guardian's national ID and SHA details and phone number.",
          "The child's name exactly as it appears on the birth certificate.",
          "A phone number and email you check often.",
        ],
      },
      {
        heading: "Add the child as a dependant",
        paragraphs: [
          "Log in to the SHA portal at sha.go.ke or use the official SHA app. Open your household or dependants section, choose to add a dependant, and enter the child's details and birth certificate number. Submit the request and wait for confirmation by SMS or email. If the portal does not accept the details, visit a SHA service desk, Huduma Centre or accredited facility for help.",
        ],
      },
      {
        heading: "Check that it worked",
        paragraphs: [
          "Log in again after a day or two and confirm the child appears as a dependant. Take the child's birth certificate and your ID when you visit a health facility until the record is working. Read our guides on [checking SHA status](/blog/how-to-check-sha-status) and [getting a birth certificate](/blog/how-to-get-birth-certificate-kenya).",
        ],
      },
      {
        heading: "If you or the child needs care",
        paragraphs: [
          "Go to an accredited facility and tell the SHA desk that the child is registered. For specialist care you may need a referral, as we explain in [getting an SHA referral](/blog/how-to-get-sha-referral). Keep receipts for any charges and ask the facility to explain them. Report problems to SHA through official channels.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-kpsea-results",
    title: "How to Check KPSEA Results Online in Kenya",
    excerpt: "Grade 6 learners get their KPSEA results on the KNEC portal. Here is how to check the results using the index number and birth certificate.",
    category: "Education & Funding",
    date: "2026-12-15",
    readTime: "4 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What KPSEA is",
        paragraphs: [
          "The Kenya Primary School Education Assessment is the national assessment taken by Grade 6 learners at the end of primary school. The results help place learners into junior secondary school and show how well the learner has done. The results are released by KNEC and checked with the learner's index number and birth certificate number or date of birth, depending on what the portal asks.",
        ],
      },
      {
        heading: "What to have ready",
        list: [
          "The learner's KPSEA index number from the school.",
          "The learner's birth certificate number or date of birth.",
          "A phone or computer with internet.",
          "The official KNEC results link, shared by the school or on the KNEC website.",
        ],
      },
      {
        heading: "Steps to check",
        list: [
          "Open the official results portal on the [KNEC website](https://www.knec.ac.ke) or the link shared by the school.",
          "Enter the index number and the learner's details exactly as given.",
          "Submit the form and wait for the result to load.",
          "Screenshot or download the result and keep a printed copy.",
          "Check the learner's name and details and report errors to the school early.",
        ],
      },
      {
        heading: "If the portal is busy",
        paragraphs: [
          "Results day traffic can slow the portal. Try again later, use a steady connection and avoid sharing the result on social media out of respect for the child. If the index number is missing or the details do not match, talk to the school head teacher, who can follow up with KNEC. Do not pay strangers who promise to change results.",
        ],
      },
      {
        heading: "After the results",
        paragraphs: [
          "Keep the result slip safe for Form One or junior secondary placement. Read our guides on [checking KCSE results](/blog/how-to-check-kcse-results-online) and [transferring a learner to another school](/blog/how-to-transfer-learner-school-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-add-professional-email-signature",
    title: "How to Add a Professional Email Signature to Your Business Email",
    excerpt: "A good email signature makes your business look serious. Here is what to include and how to add it in Gmail or Outlook.",
    category: "Web & Business",
    date: "2026-12-14",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Keep it short and useful",
        paragraphs: [
          "A signature should help the reader contact you, not show off. Use four to five lines: your name, role, business name, phone, website and email. You can add one short tagline. Skip long quotes, big images and many coloured fonts, because they look messy on phones and can send your email to spam.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "Full name and job title.",
          "Business name and a short line on what you do.",
          "Phone number and WhatsApp number if different.",
          "Website link and physical address or town if relevant.",
          "Email address, and a social media link only if you use it for work.",
        ],
      },
      {
        heading: "Add it in Gmail",
        paragraphs: [
          "Open Gmail on a computer, click the gear icon and open Settings, then See all settings. Scroll to the Signature section, create a new signature and type your details. Set it to appear on new emails and on replies where you want. Save changes, then send yourself a test email to check how it looks on a phone. If you use Google Workspace, your admin can apply a standard signature for everyone.",
        ],
      },
      {
        heading: "Add it in Outlook",
        paragraphs: [
          "In Outlook, open Settings, then Mail, then Compose and reply. Add your signature text, set it as the default for new messages and replies, and save. Send a test email to a friend or yourself. Check that links work and that your logo is small and clear.",
        ],
      },
      {
        heading: "Use a logo the right way",
        paragraphs: [
          "If you add a logo, use a small image around 100 pixels high and keep the file small. Too many images or attachments can make emails go to spam, as we explain in [stopping business emails going to spam](/blog/how-to-stop-business-emails-going-to-spam). Always send a test before you use the signature with customers.",
        ],
      },
    ],
  },
  {
    slug: "how-to-remove-old-page-google-search",
    title: "How to Remove an Old Page from Google Search Results",
    excerpt: "Closed a shop, changed a price or deleted a page? Here is how to get old pages and outdated details out of Google search.",
    category: "Web & Business",
    date: "2026-12-13",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "First, remove the page itself",
        paragraphs: [
          "Google only shows pages it can find on the internet. If the page is still live on your website, Google will keep listing it. So first delete the page, unpublish it, or change the details on it. For a page that has moved, set up a redirect so visitors go to the new page. For a short page, hide it from search engines in your website settings.",
        ],
      },
      {
        heading: "Ask Google to refresh its index",
        paragraphs: [
          "Open [Google Search Console](https://search.google.com/search-console), enter the old page address in the URL inspection tool and click Request indexing. For a page you removed, use the removals tool to hide it from search results for a short time while Google recrawls. You can also use the public Remove Outdated Content tool if you do not manage the website.",
        ],
      },
      {
        heading: "Update your sitemap",
        paragraphs: [
          "If you deleted pages, generate a new sitemap.xml for your website and submit it in Google Search Console. Our guide on [adding your website to Google Search Console](/blog/how-to-add-website-google-search-console) explains how. Check for broken links inside your site that still point to the removed page and fix them.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Removal is not instant. It can take days or weeks for Google to drop an old page. A temporary removal can last about six months, so make sure the page is truly gone before that time ends. Check by searching site: followed by your page address.",
        ],
      },
      {
        heading: "Protect your business name",
        paragraphs: [
          "If an old page shows wrong prices, closed branches or old phone numbers, update your [Google Business Profile](/blog/how-to-set-up-google-business-profile) too, because customers see that first on Maps. Ask other sites that mention old details to update them.",
        ],
      },
    ],
  },
  {
    slug: "how-to-stop-business-emails-going-to-spam",
    title: "How to Stop Your Business Emails from Going to Spam",
    excerpt: "If customers do not reply, your emails may be landing in spam. Here are the technical and practical fixes that improve delivery.",
    category: "Web & Business",
    date: "2026-12-12",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Use a real business email address",
        paragraphs: [
          "Do not send business emails from a free Gmail or Yahoo address if you have a domain. Set up a professional address such as info@yourbusiness.co.ke. Free addresses are common in bulk scams, so filters are stricter with them. Read our guide on [setting up a domain email](/blog/how-to-set-up-domain-email).",
        ],
      },
      {
        heading: "Set up email authentication",
        paragraphs: [
          "Ask your web host or IT person to add SPF, DKIM and DMARC records to your domain. These records prove that emails from your domain are really from you. Many hosts add SPF and DKIM automatically when you create the email; check with them. After the records are added, wait for a day before testing. You can check the records with free online tools.",
        ],
      },
      {
        heading: "Write emails that look genuine",
        list: [
          "Avoid subject lines in capital letters or words like free, urgent or guaranteed.",
          "Send text and a few normal links instead of heavy images or flashy designs.",
          "Do not attach large files; share a link to the document instead.",
          "Use a clear signature with your real name and business details.",
          "Send to people who asked to hear from you, and remove those who unsubscribe.",
        ],
      },
      {
        heading: "Send bulk messages properly",
        paragraphs: [
          "If you send newsletters or offers to many people, use a proper email marketing tool with an unsubscribe link. Do not put hundreds of addresses in the To or Bcc field from your normal inbox. Warm up slowly, send in small batches and stop sending to addresses that bounce. Tools like Mailchimp or Brevo show reports on who opened and who marked you as spam.",
        ],
      },
      {
        heading: "Test and monitor",
        paragraphs: [
          "Send test emails to Gmail, Outlook and a company address, and check that they land in the inbox. Ask a few customers if your messages reach them. If your domain is new, give it time to build a good reputation. For emails that still fail, check your [DNS and domain settings](/blog/how-to-connect-domain-to-website) with your host.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-business-blog-wordpress",
    title: "How to Start a Blog on Your Business Website with WordPress",
    excerpt: "A blog brings free visitors from Google and builds trust. Here is how to start and run one on your WordPress site.",
    category: "Web & Business",
    date: "2026-12-11",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Pick topics your customers search for",
        paragraphs: [
          "Write about questions customers ask you before they buy, such as prices, how-to steps, mistakes to avoid and comparisons. Use the same words they use. Keep one topic per post. Do not write about your company only; answer the customer's question first and mention your service at the end.",
        ],
      },
      {
        heading: "Set up the blog in WordPress",
        list: [
          "Make sure permalinks are set to Post name in Settings, Permalinks so each post has a clean link.",
          "Create a few categories that match your topics, not too many.",
          "Install one SEO plugin, such as Rank Math or Yoast, and follow its prompts.",
          "Add a Blog link to your main menu so visitors can find it.",
          "Use a clean, fast theme you can trust.",
        ],
      },
      {
        heading: "Write each post properly",
        paragraphs: [
          "Use a clear title, short paragraphs and subheadings. Add a photo and describe it in the image alt text. Link to your service pages and to other posts on your site. Add internal links only where they help the reader. Our guide on [writing an SEO blog post](/blog/how-to-write-seo-blog-post) has more detail.",
        ],
      },
      {
        heading: "Publish and share",
        paragraphs: [
          "Publish one useful post every week or every two weeks, and keep going. Share each post on WhatsApp status, Facebook and [Google Business Profile](/blog/how-to-set-up-google-business-profile). Submit your sitemap in Google Search Console so Google finds new posts, as shown in [adding your site to Search Console](/blog/how-to-add-website-google-search-console).",
        ],
      },
      {
        heading: "Keep the blog healthy",
        paragraphs: [
          "Update old posts when prices or rules change, and fix broken links. Back up your site before and after you make changes, as we explain in [backing up a WordPress site](/blog/how-to-backup-wordpress-site). A blog that helps readers week after week brings steady enquiries for years.",
        ],
      },
    ],
  },
  {
    slug: "how-to-protect-whatsapp-account-hackers",
    title: "How to Protect Your WhatsApp Account from Hackers",
    excerpt: "A hacked WhatsApp can cost you money and customers. These simple steps keep your account and your chats safe.",
    category: "Web & Business",
    date: "2026-12-10",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "How accounts get stolen",
        paragraphs: [
          "Most WhatsApp takeovers start with a code. A thief asks for the code sent to your phone, or calls pretending to be support and tells you to read it out. Another trick is a message asking you to scan a QR code or open a link to win a prize. Once someone else registers your number, they can message your contacts and ask for money in your name.",
        ],
      },
      {
        heading: "Turn on two-step verification",
        paragraphs: [
          "Open WhatsApp, go to Settings, then Account, then Two-step verification. Set a PIN you do not use anywhere else and add an email address for recovery. With this on, anyone who tries to register your number needs your PIN too. Do the same for your email account, since email is often the way back into WhatsApp.",
        ],
      },
      {
        heading: "Simple daily habits",
        list: [
          "Never share the six-digit code you receive by SMS or call.",
          "WhatsApp staff never ask for your code or PIN by message or phone.",
          "Do not scan QR codes from strangers or open links that promise money.",
          "Check Settings, Linked devices regularly and log out any device you do not know.",
          "Keep your phone locked with a PIN or fingerprint and your SIM card protected with a SIM PIN.",
        ],
      },
      {
        heading: "If your account is taken over",
        paragraphs: [
          "Register your number again on your own phone with the SMS code as soon as possible. Then turn on two-step verification again. Tell your contacts by call or another app that your WhatsApp was hacked and not to send money. If the thief changed your number, contact WhatsApp support through the app or website. Report any money loss to the police and your bank or mobile money provider.",
        ],
      },
      {
        heading: "Protect your business account",
        paragraphs: [
          "If you use WhatsApp Business, link it to a verified business email and keep the phone safe. Back up your chats so you can recover them. Read our guides on [setting up WhatsApp Business](/blog/how-to-set-up-whatsapp-business) and [reporting cybercrime](/blog/how-to-report-cybercrime-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-send-money-abroad-kenya",
    title: "How to Send Money from Kenya to Another Country",
    excerpt: "Do you need to pay fees, family or a supplier abroad? Here are the safe ways to send money out of Kenya and what to check.",
    category: "M-Pesa & Money",
    date: "2026-12-09",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Use a licensed provider",
        paragraphs: [
          "Only send money through providers licensed by the Central Bank of Kenya, such as banks, licensed remittance companies and approved mobile or online money transfer services. Some people use friends or unlicensed agents to avoid charges, but if the money is lost you have little protection. Ask the provider how the money will arrive, for example straight to a bank account or as cash for pickup.",
        ],
      },
      {
        heading: "Compare the total cost",
        paragraphs: [
          "Look at the exchange rate, the sending fee and any charge the receiver's bank takes. A low fee with a poor exchange rate can cost more than a higher fee with a fair rate. Ask exactly how much the receiver will get in the local currency before you send. Keep the receipt and share the reference number with the receiver.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your national ID or passport.",
          "Your KRA PIN if you send large or regular amounts for business.",
          "The receiver's full name as on their bank account, account number, bank name and branch or code.",
          "For school fees, the school's bank details and the student's name and admission number.",
          "The reason for the payment, such as family support, school fees or goods.",
        ],
      },
      {
        heading: "Steps to send",
        list: [
          "Choose a licensed provider and open an account or visit a branch.",
          "Check the exchange rate, fees and how long it will take.",
          "Enter the receiver's details and check the name twice.",
          "Pay through the official till, bank account or in-app prompt.",
          "Keep the confirmation and follow up until the receiver confirms the money has arrived.",
        ],
      },
      {
        heading: "Avoid scams and stay legal",
        paragraphs: [
          "Do not send money for a stranger who promises a job abroad, a lottery win or a business deal you have not checked. Never share your M-Pesa PIN or bank password. Large or frequent transfers may need extra documents under anti-money laundering rules, so keep proof of the source of funds. Read our guides on [opening a dollar account](/blog/how-to-open-dollar-account-kenya) and [spotting loan app scams](/blog/how-to-spot-loan-app-scam).",
        ],
      },
    ],
  },
  {
    slug: "how-to-open-dollar-account-kenya",
    title: "How to Open a Dollar Account in Kenya",
    excerpt: "A foreign currency account helps you save, receive payments from abroad and pay suppliers. Here is how to open one.",
    category: "M-Pesa & Money",
    date: "2026-12-08",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Why open one",
        paragraphs: [
          "A dollar account lets you hold US dollars or other foreign currency. It is useful if you receive payment from clients abroad, import goods, save for travel or school fees abroad, or want to protect your money from exchange rate changes. Banks and some licensed digital providers offer personal and business accounts.",
        ],
      },
      {
        heading: "Compare accounts first",
        list: [
          "Minimum opening balance and minimum monthly balance.",
          "Monthly or annual account fees.",
          "Charges for receiving and sending money, and for cash deposits or withdrawals.",
          "Withdrawal limits and whether you can access the money with a card or online.",
          "Exchange rate difference when you convert to shillings.",
        ],
      },
      {
        heading: "Documents usually needed",
        paragraphs: [
          "For a personal account, carry your national ID or passport, KRA PIN, phone number and proof of address such as a utility bill. You may also need to show the source of funds. For a business account, carry the certificate of registration or incorporation, KRA PIN, a [CR12](/blog/how-to-get-cr12-company), board resolution and directors' IDs. Requirements differ by bank, so confirm before you visit.",
        ],
      },
      {
        heading: "How to open",
        list: [
          "Visit the bank branch or apply online if the bank allows it.",
          "Fill in the application and sign the mandate.",
          "Submit the documents and wait for approval.",
          "Deposit the minimum balance through the official account.",
          "Register for online banking and get the bank's official contacts for support.",
        ],
      },
      {
        heading: "Use it wisely",
        paragraphs: [
          "Keep records of every deposit and withdrawal, especially for business, because KRA can ask about foreign currency inflows. Watch the fees and the exchange rate, and compare with your shilling account before you convert. To send money abroad, use the bank's official channels or a licensed provider, as explained in [sending money abroad](/blog/how-to-send-money-abroad-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-budget-for-school-fees-kenya",
    title: "How to Budget for School Fees in Kenya",
    excerpt: "School fees come every term, and they are easier to handle when you plan ahead. Here is a simple way to budget.",
    category: "M-Pesa & Money",
    date: "2026-12-07",
    readTime: "4 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know the full cost",
        paragraphs: [
          "School costs more than tuition. Write down the full amount for the term or year, including fees, transport, uniform, books, stationery, lunch, trips and exam fees. Add a little extra for price changes. Use the fee structure from the school so your figure is real, not a guess.",
        ],
      },
      {
        heading: "Work backward from the school date",
        paragraphs: [
          "Divide the total by the number of weeks or months before the fees are due. For example, if fees are due in twelve weeks, divide the amount by twelve to get the weekly saving target. If the amount is too high, extend the plan earlier next year or look for ways to spread the payments.",
        ],
      },
      {
        heading: "Keep fees money separate",
        list: [
          "Open a separate savings account or M-Pesa savings pocket for school fees.",
          "Move the weekly amount on the day you receive income, before daily spending.",
          "Use a goal name for each child and track the balance.",
          "Avoid using school fees savings for emergencies; keep a small emergency fund separately.",
          "Pay fees through the official school channel, such as the school's Paybill or bank account, and keep the receipt.",
        ],
      },
      {
        heading: "If you fall short",
        paragraphs: [
          "Talk to the school early about a payment plan. Many schools allow part payments before the term starts. Ask about bursaries, CDF or county support. Be careful with loans: mobile and bank advances can help, but they are expensive, so check the total cost as we explain in [managing M-Pesa loans](/blog/how-to-manage-mpesa-loans).",
        ],
      },
      {
        heading: "Pay safely",
        paragraphs: [
          "Confirm the school's official account number or Paybill with the bursar before paying. Paying a school fee through M-Pesa is easy, as shown in [paying school fees with M-Pesa](/blog/how-to-pay-school-fees-mpesa). Keep all receipts and confirm the payment is reflected in the school account.",
        ],
      },
    ],
  },
  {
    slug: "how-to-report-cybercrime-kenya",
    title: "How to Report Cybercrime in Kenya",
    excerpt: "Was your account hacked, or did someone take money using your phone or computer? Save the evidence and report it fast.",
    category: "DCI & Police",
    date: "2026-12-06",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "What counts as cybercrime",
        paragraphs: [
          "Cybercrime includes hacking an account or phone, stealing money or data online, fake online shops, mobile money fraud, identity theft, online threats and blackmail, and sharing private photos without consent. Kenya's Computer Misuse and Cybercrimes Act covers these offences. If you were targeted, you can report to the police and get help.",
        ],
      },
      {
        heading: "Act quickly",
        list: [
          "If money was taken, call your bank or mobile money provider first to block the account or SIM and try to stop the payment.",
          "Change passwords on affected accounts from a safe device and turn on two-factor authentication.",
          "Take screenshots of messages, profiles, phone numbers, transaction codes and any links.",
          "Do not delete chats or emails that are evidence, and do not pay the criminal to stop.",
          "Do not send more money to recover money already lost.",
        ],
      },
      {
        heading: "Where to report",
        paragraphs: [
          "Go to the nearest police station, or the DCI cybercrime unit through its official contacts, and make a written report. Give your ID, your statement, and copies of the evidence. You will get an OB number or reference number and should ask for a police abstract where needed. You can also report to the Communications Authority and the Kenya Computer Incidence Response Team through their official channels.",
        ],
      },
      {
        heading: "What to write in your statement",
        paragraphs: [
          "State clearly what happened, the date and time, what you lost, the names, phone numbers, account numbers or links involved, and what action you have taken. Attach printed screenshots and bank or M-Pesa statements. Keep a copy of the report. Do not exaggerate or leave out details, because it can slow down the investigation.",
        ],
      },
      {
        heading: "How to protect yourself",
        paragraphs: [
          "Use different passwords, turn on [two-factor authentication](/blog/how-to-set-up-two-factor-authentication), check links before you open them and ignore messages that ask for your PIN or code. Read our guides on [spotting fake online shops](/blog/how-to-spot-fake-online-shop-kenya) and [protecting your WhatsApp account](/blog/how-to-protect-whatsapp-account-hackers).",
        ],
      },
    ],
  },
  {
    slug: "how-to-compare-loan-offers-kenya",
    title: "How to Compare Loan Offers and Avoid Expensive Debt",
    excerpt: "Two loans can look the same but cost very different amounts. Here is how to compare offers before you sign.",
    category: "M-Pesa & Money",
    date: "2026-12-05",
    readTime: "5 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Borrow only when you need to",
        paragraphs: [
          "A loan can help you buy stock, pay fees or handle a real emergency. It is not free money. Before you borrow, ask whether you can do without it or save for a short time instead. If the money is for a want or a gamble, do not borrow. Never borrow from one lender to repay another.",
        ],
      },
      {
        heading: "Check the lender is licensed",
        paragraphs: [
          "Banks and digital lenders are regulated by the Central Bank of Kenya. Check the lender's official website and the CBK list of licensed institutions. Avoid lenders who ask for a fee before giving you a loan, who only use personal WhatsApp numbers, or who do not have a physical office or clear company name. Our guide on [spotting loan app scams](/blog/how-to-spot-loan-app-scam) explains the warning signs.",
        ],
      },
      {
        heading: "Look at the total cost",
        list: [
          "The interest rate or monthly fee charged on the amount.",
          "Processing fees, insurance fees and any other charges.",
          "The repayment period and how much you pay each week or month.",
          "The total amount you will repay by the end, not only the instalment.",
          "Penalties for late payment and charges for early repayment.",
          "Whether you must give collateral or a guarantor.",
        ],
      },
      {
        heading: "Ask for a written breakdown",
        paragraphs: [
          "Ask the lender to show the total cost in writing before you accept. Compare at least two or three offers side by side: amount received, total repayable, period and instalment. A longer period may lower the monthly instalment but increase the total cost. Choose the offer that fits your income without straining daily needs.",
        ],
      },
      {
        heading: "Protect yourself after borrowing",
        paragraphs: [
          "Pay on time and keep receipts. Do not share your PIN or allow a lender to access your phone contacts or messages, which some apps request. If a lender harasses you or your family, report it to the CBK or the Data Protection Commissioner. Read our guide on [managing M-Pesa loans](/blog/how-to-manage-mpesa-loans).",
        ],
      },
    ],
  },
  {
    slug: "how-to-negotiate-salary-job-offer-kenya",
    title: "How to Negotiate Your Salary After a Job Offer",
    excerpt: "Getting a job offer is a chance to agree on fair pay. Here is how to prepare and what to ask for politely.",
    category: "Business",
    date: "2026-12-04",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Know the market range",
        paragraphs: [
          "Before you name a figure, research what similar roles pay in Kenya by talking to people in the industry, checking job adverts and using salary guides. Think about the full package: basic pay, house or transport allowance, medical cover, bonus, airtime and training. Also know the lowest amount you would accept, based on your rent, transport, food, debts and savings.",
        ],
      },
      {
        heading: "Let the employer make the first offer",
        paragraphs: [
          "In the interview, if asked about pay, you can say that you are open and would like to learn more about the role and range. If the employer insists, give a range based on your research rather than one number. After a written offer comes, read it fully before you reply. It is normal to ask for a day to consider it.",
        ],
      },
      {
        heading: "Make a clear, polite case",
        paragraphs: [
          "Thank the employer for the offer and say you are excited about the role. Then explain your value: skills, results, experience and what you will deliver. Ask for a specific figure and give your reason. For example, based on my experience in handling similar work, I was hoping for a basic salary in the range of a stated amount. Keep it short and professional.",
        ],
      },
      {
        heading: "Negotiate the whole package",
        list: [
          "If basic pay is fixed, ask about transport, airtime, medical cover or a review after probation.",
          "Ask for the probation period and the conditions for confirmation in writing.",
          "Clarify working hours, leave days, overtime and remote work rules.",
          "Ask whether the salary is gross or net, and which deductions apply.",
          "Confirm the start date and what documents the employer needs.",
        ],
      },
      {
        heading: "Get it in writing",
        paragraphs: [
          "Once you agree, ask for the offer letter or contract to show the new terms before you resign from your current job. Read the contract for notice period, confidentiality and termination terms. Keep a copy. For help preparing for the interview stage, read our guide on [preparing for a job interview](/blog/how-to-prepare-job-interview-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-sell-your-car-kenya",
    title: "How to Sell Your Car Safely in Kenya",
    excerpt: "Selling a car is easy to do badly. These steps help you get a fair price, avoid fraud and transfer the logbook correctly.",
    category: "NTSA & Vehicles",
    date: "2026-12-03",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Prepare the car and papers",
        paragraphs: [
          "Wash the car and fix small things that lower the price, such as a broken mirror or warning light. Gather the logbook, insurance certificate, inspection report where needed, service records and spare key. Check that the car has no outstanding loans or hire purchase agreement. Get a valuation or check similar prices online so your asking price is realistic.",
        ],
      },
      {
        heading: "Write an honest advert",
        paragraphs: [
          "State the make, model, year, mileage, engine size, fuel type, transmission and any known faults. Mention whether it is locally used or imported. Take clear photos in daylight from outside and inside, including the dashboard with the mileage. Share the car's history truthfully, because hiding problems can cancel the sale later.",
        ],
      },
      {
        heading: "Show the car safely",
        list: [
          "Meet buyers in a public place during the day, such as a mall or petrol station.",
          "Take a friend with you and tell someone where you are going.",
          "Do not let a buyer take the car alone for a test drive; go with them and check their licence.",
          "Do not hand over the logbook or keys before the full payment is confirmed.",
          "Be careful with buyers who offer a deposit and ask to pay the balance later with the car in their hands.",
        ],
      },
      {
        heading: "Confirm payment before handover",
        paragraphs: [
          "Agree on a fair price in writing. Confirm the money in your bank or M-Pesa account before you release the car, keys and logbook. Do not accept a screenshot as proof. Write a simple sale agreement with the buyer's name, ID, phone number, price, date, car registration and mileage, and both sign. Give a receipt for the payment.",
        ],
      },
      {
        heading: "Transfer the logbook",
        paragraphs: [
          "After the sale, complete the transfer of ownership on the NTSA portal or at a TIMS office with the buyer. Make sure the car is removed from your name so you are not blamed for later offences or penalties. Notify your insurer to cancel the cover, and keep a copy of the sale agreement and transfer records. Read our guide on [transferring vehicle ownership](/blog/how-to-transfer-motor-vehicle-ownership).",
        ],
      },
    ],
  },
  {
    slug: "how-to-design-business-posters-canva",
    title: "How to Design Simple Business Posters with Canva",
    excerpt: "You do not need a designer for every flyer. Canva lets you make clean posters and social media images yourself. Here is how.",
    category: "Web & Business",
    date: "2026-12-02",
    readTime: "4 min read",
    accent: "from-brand-700 to-navy-900",
    sections: [
      {
        heading: "Start with a clear message",
        paragraphs: [
          "Before you open Canva, write one sentence about what you want the poster to do, such as sell a service, announce a new branch or share a phone number. Pick one main headline, one offer and one action, like Call or WhatsApp us. A poster with too many messages confuses people and gets ignored.",
        ],
      },
      {
        heading: "Choose the right size",
        list: [
          "WhatsApp status and Facebook post: square 1080 by 1080 or portrait 1080 by 1350.",
          "Poster for printing: A5 or A4 portrait.",
          "Business card: standard card size with a 3 mm bleed.",
          "Flyer for a price list: A5, which prints cheaply.",
        ],
      },
      {
        heading: "Build the design in Canva",
        list: [
          "Open canva.com and search for a simple template that fits your industry.",
          "Change the colours to your brand colours and use at most two or three colours.",
          "Use one clear font for the headline and one simple font for the details.",
          "Add your real logo and clear contact details, including your WhatsApp number.",
          "Leave plenty of empty space so the text is easy to read on a phone.",
        ],
      },
      {
        heading: "Use good photos and check before printing",
        paragraphs: [
          "Use your own photos of your products, staff or premises where possible, because stock photos can look fake. Make sure the photo is sharp and not stretched. Check the spelling of names, prices and phone numbers twice. Preview the poster on your phone and ask a friend to read it before you print or post. For print, download it as PDF Print, not a low-quality image.",
        ],
      },
      {
        heading: "Share it everywhere",
        paragraphs: [
          "Post the image on WhatsApp status, Facebook, Instagram and your [Google Business Profile](/blog/how-to-set-up-google-business-profile). Add it to your website with the right text on the page so search engines can read it. Keep the same colours and style for future posters so people recognise your business. Read our guide on [low-budget marketing](/blog/how-to-market-small-business-low-budget).",
        ],
      },
    ],
  },
  {
    slug: "how-to-hire-reliable-fundi-kenya",
    title: "How to Hire a Reliable Fundi or Contractor for Home Work",
    excerpt: "Roof leaks, wiring or a new wall? Hiring a fundi well saves money and stress. Here is how to choose and manage one.",
    category: "Business",
    date: "2026-12-01",
    readTime: "5 min read",
    accent: "from-brand-800 to-navy-950",
    sections: [
      {
        heading: "Get a clear scope and quote",
        paragraphs: [
          "Describe the work you need in simple terms, such as size, materials and deadline. Ask two or three fundis to look at the site and give a written quote. Compare what is included: labour, materials, transport, disposal of old materials and finishing. The cheapest quote may leave out important work that you pay for later.",
        ],
      },
      {
        heading: "Check experience and references",
        list: [
          "Ask for photos and addresses of recent work you can look at.",
          "Talk to past clients and ask if the fundi finished on time and fixed problems.",
          "Confirm the fundi's full name, phone number and where they live or work.",
          "For electrical or gas work, use someone trained and licensed for that trade.",
          "For bigger jobs, ask about the fundi's team and supervisor.",
        ],
      },
      {
        heading: "Put the agreement in writing",
        paragraphs: [
          "Write a short agreement on one page: the work to be done, materials, total price, start date, finish date, payment stages and what happens if the work is delayed or poor. Both sides sign or confirm by WhatsApp. Agree in advance on how materials will be bought and how receipts will be kept. For big projects, agree on weekly updates and a simple list of work completed.",
        ],
      },
      {
        heading: "Pay in stages",
        paragraphs: [
          "Do not pay the full amount before work starts. Pay a small deposit for materials, then more when agreed stages are done, and the balance when you are satisfied. Buy expensive materials yourself or pay the supplier directly so you know the quality. Confirm each payment by M-Pesa or bank and keep the receipt. Avoid paying for work you have not seen.",
        ],
      },
      {
        heading: "Inspect and keep records",
        paragraphs: [
          "Check the work at each stage, not only at the end. Keep a written note of defects and ask the fundi to fix them before final payment. If you need legal cover, agree on warranty for the work and ask for the contractor's registration where required, such as with the [NCA](/blog/how-to-register-contractor-nca) for large building works. Read our guide on [getting a building permit](/blog/how-to-apply-building-permit-kenya) before you start major work.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-chama-group-kenya",
    title: "How to Start and Run a Successful Chama Group in Kenya",
    excerpt: "A chama helps members save and invest together. Clear rules and records keep it strong and avoid quarrels. Here is how to start.",
    category: "M-Pesa & Money",
    date: "2026-11-30",
    readTime: "5 min read",
    accent: "from-brand-600 to-brand-800",
    sections: [
      {
        heading: "Agree on the purpose",
        paragraphs: [
          "Decide why the group exists: saving for a goal, farming, buying stock together, a welfare fund for emergencies or investing in property. A clear purpose helps you choose the right rules. Keep the group small at first, with people you trust and who share the same goal. Most chamas fail because members never agreed on the rules.",
        ],
      },
      {
        heading: "Write a simple constitution",
        list: [
          "Group name, location and purpose.",
          "How much each member saves and when, such as weekly or monthly.",
          "What happens when a member pays late or misses payments.",
          "How loans are given, the limit, interest and repayment period.",
          "How officers are elected, how long they serve and how money is signed out.",
          "How the group ends and how savings are shared.",
        ],
      },
      {
        heading: "Open an official account",
        paragraphs: [
          "Do not keep group money in a personal M-Pesa or bank account. Register the group or get the required registration documents, open a group bank account and set it up so two or three officials must approve withdrawals. Use a [Paybill or till](/blog/how-to-request-business-paybill-till) or official account for contributions so every payment has a record. Choose a bank or SACCO with clear group account rules.",
        ],
      },
      {
        heading: "Keep records and be transparent",
        paragraphs: [
          "Keep a cash book, a member savings ledger and a loan record. Give a receipt or SMS for every payment. Read the financial report at every meeting and let members ask questions. Have a different person check the records, and share the bank statement regularly. Regular updates build trust and stop rumours.",
        ],
      },
      {
        heading: "Grow safely",
        paragraphs: [
          "Start small and build a savings buffer before you lend or invest. Check that any institution you put group money in is licensed, as we explain in [joining a SACCO safely](/blog/how-to-join-sacco-safely). Avoid guarantees that promise quick high returns. When the group is ready to invest, get written agreements and legal advice. Read our guide on [investing for beginners](/blog/how-to-start-investing-kenya).",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-web-hosting-plan-kenya",
    title: "How to Choose the Right Web Hosting Plan in Kenya",
    excerpt: "Shared, VPS or cloud? This guide explains the differences in plain English and helps you pick a plan that fits your website and your budget.",
    category: "Domains & Hosting",
    date: "2027-01-01",
    readTime: "6 min read",
    image: "/images/skyline.webp",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Start with what your website needs",
        paragraphs: [
          "The right hosting plan depends on your website, not on the biggest plan you can afford. A simple business website with a few pages has very different needs from a busy online store.",
          "Before you compare prices, write down three things: how many visitors you expect each month, whether you need email accounts, and whether you or your developer will manage the server.",
        ],
      },
      {
        heading: "The three common types",
        list: [
          "Shared web hosting: your website shares a server with other websites. It is the cheapest and easiest option. Good for small business sites, blogs and simple landing pages.",
          "VPS hosting: you get your own slice of a server with dedicated memory and root access. Good for busy sites, custom apps and developers who want control.",
          "Managed cloud hosting: the host runs and maintains the server for you. Good when you want no technical work at all.",
        ],
      },
      {
        heading: "Questions to ask before you pay",
        list: [
          "Is SSL (HTTPS) included, and is it free?",
          "Are backups included, and how often are they taken?",
          "How much storage and bandwidth do you get?",
          "Can you upgrade later without moving your website?",
          "Who answers when something breaks, and how fast?",
        ],
      },
      {
        heading: "A simple rule of thumb",
        paragraphs: [
          "Start with shared hosting for a new or small website. Move to VPS or managed cloud when your site is slow, your traffic grows, or you run a custom application. You can upgrade later, so do not overpay on day one.",
          "If you are unsure, tell us about your website and your expected visitors. We will recommend a plan honestly, even if the answer is the cheapest one.",
        ],
      },
    ],
  },
  {
    slug: "how-to-point-domain-to-hosting",
    title: "How to Point Your Domain to Your Hosting (Nameservers)",
    excerpt: "Bought a domain and hosting from different places? This guide shows how to connect them with nameservers, step by step.",
    category: "Domains & Hosting",
    date: "2027-01-01",
    readTime: "5 min read",
    image: "/images/skyline.webp",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "What nameservers do",
        paragraphs: [
          "Nameservers tell the internet where your website lives. When someone types your domain, the nameservers send them to your hosting server. If the nameservers are wrong, your website will not open even if everything else is set up.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "The login for your domain (where you bought the domain).",
          "The nameserver addresses from your hosting provider, usually two addresses like ns1.example.com and ns2.example.com.",
          "A little patience: changes can take a few minutes to a few hours to spread across the internet.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Log in to your domain registrar and open the domain management page.",
          "Find the nameservers or DNS settings section.",
          "Replace the existing nameservers with the ones your hosting provider gave you.",
          "Save the changes and wait for them to take effect.",
          "Check your website in a private browser window. If it still does not open after a few hours, contact support.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not change nameservers and DNS records at the same time unless you know what you are doing. Pick one method: nameservers or manual DNS records.",
          "If your email stops working after the change, your MX records may need to be added again on the new hosting side. Ask your host to check.",
          "When in doubt, send us your domain and hosting logins on WhatsApp and we will connect them for you.",
        ],
      },
    ],
  },
  {
    slug: "how-to-install-wordpress-kenya",
    title: "How to Install WordPress on Your Hosting (Beginner Guide)",
    excerpt: "WordPress powers many Kenyan business websites. Here is how to install it on cPanel hosting, step by step, with no coding.",
    category: "Domains & Hosting",
    date: "2027-01-01",
    readTime: "6 min read",
    image: "/images/workspace.webp",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "Before you start",
        list: [
          "An active hosting plan with cPanel access.",
          "Your domain pointed to the hosting (nameservers set).",
          "A strong password for your WordPress admin account.",
          "A few minutes and a phone or computer.",
        ],
      },
      {
        heading: "Install with Softaculous (easiest)",
        list: [
          "Log in to cPanel and open Softaculous Apps Installer.",
          "Choose WordPress and click Install.",
          "Pick your domain from the list.",
          "Set the site name, admin username and a strong password.",
          "Choose a language and click Install.",
          "Wait for the success message, then open yourwebsite.com/wp-admin to log in.",
        ],
      },
      {
        heading: "After installation",
        list: [
          "Delete the default sample post and page.",
          "Install a lightweight theme and only the plugins you need.",
          "Turn on automatic updates for WordPress core and plugins.",
          "Add an SSL certificate (Let's Encrypt) so your site uses HTTPS.",
          "Set up backups and test restoring them once.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If you see a white screen, a database connection error or a 500 error, do not panic. Take a screenshot and send it to your host. Most problems are small and quick to fix.",
          "If you would rather not do this yourself, we install WordPress, set up email and build the site for you. Ask for a quote.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-business-email",
    title: "How to Set Up a Professional Business Email (you@yourdomain.com)",
    excerpt: "A business email builds trust. This guide shows how to create mailboxes on your domain and use them on your phone and computer.",
    category: "Domains & Hosting",
    date: "2027-01-01",
    readTime: "5 min read",
    image: "/images/workspace.webp",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Why a business email matters",
        paragraphs: [
          "An email like info@yourdomain.com looks more professional than a free Gmail or Yahoo address. It also keeps your business communication separate from your personal mail.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "A domain name you own.",
          "Hosting that includes email, or a separate email service.",
          "Access to your domain's DNS or nameservers.",
        ],
      },
      {
        heading: "Steps on cPanel hosting",
        list: [
          "Log in to cPanel and open Email Accounts.",
          "Create a mailbox such as info@yourdomain.com with a strong password.",
          "Set the mailbox size limit.",
          "Open Webmail to send and receive mail in the browser.",
          "Add the account to your phone or email app using the IMAP settings shown in cPanel.",
        ],
      },
      {
        heading: "Keep your email safe",
        list: [
          "Use a strong, unique password for each mailbox.",
          "Turn on two-step verification if your host supports it.",
          "Do not share mailbox passwords in WhatsApp groups.",
          "Back up important emails by exporting them.",
        ],
      },
      {
        heading: "Need help?",
        paragraphs: [
          "If your emails are not arriving, check spam folders, mailbox size limits and DNS records (MX). Send us a message and we will check everything for you.",
        ],
      },
    ],
  },
  {
    slug: "how-to-accept-mpesa-on-website",
    title: "How to Accept M-Pesa Payments on Your Website",
    excerpt: "Let customers pay you by M-Pesa straight from your website. Here is how it works, what you need and the common pitfalls.",
    category: "Web & Business",
    date: "2027-01-01",
    readTime: "6 min read",
    image: "/images/workspace.webp",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "How M-Pesa online payments work",
        paragraphs: [
          "Your website sends the payment request to an M-Pesa payment gateway. The customer enters their phone number, gets a prompt on their phone, enters their PIN, and the payment is confirmed. Your website then shows a success message and records the order.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "A registered business or a Paybill/Till number.",
          "An M-Pesa payment gateway account (for example Safaricom Daraja, or a reseller gateway).",
          "A website with a checkout page.",
          "A developer to connect the gateway to your website.",
        ],
      },
      {
        heading: "Steps at a high level",
        list: [
          "Register for a Paybill or Till number for your business.",
          "Apply for API access on the Daraja portal or through your gateway provider.",
          "Get your consumer key, consumer secret and passkey.",
          "Your developer adds the STK Push (prompt) and callback to your website.",
          "Test with small amounts before going live.",
          "Monitor payments and reconcile them with your orders.",
        ],
      },
      {
        heading: "Common pitfalls",
        paragraphs: [
          "Do not share your API keys publicly or in your website code. Keep them on the server only.",
          "Always verify payments on the server, not in the browser, so customers cannot fake a payment.",
          "Test the callback URL properly; missed callbacks mean missed orders.",
          "Keep records of every transaction reference for support and accounting.",
        ],
      },
      {
        heading: "We can build this for you",
        paragraphs: [
          "We build websites with M-Pesa checkout for Kenyan businesses. Tell us what you sell and we will quote a clear price and timeline.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-whatsapp-business",
    title: "How to Set Up WhatsApp Business for Your Company",
    excerpt: "WhatsApp Business makes your company look professional and helps you reply faster. Here is how to set it up and use it well.",
    category: "Web & Business",
    date: "2027-01-01",
    readTime: "5 min read",
    image: "/images/hero-woman.webp",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Why use WhatsApp Business",
        paragraphs: [
          "WhatsApp Business is free and gives your company a profile, business hours, quick replies and labels. Customers in Kenya already use WhatsApp, so meeting them there removes friction.",
        ],
      },
      {
        heading: "Set up your profile",
        list: [
          "Download WhatsApp Business from the app store.",
          "Register with your business phone number.",
          "Add your business name, category, description and address.",
          "Add your website link and email address.",
          "Set business hours and a welcome message.",
        ],
      },
      {
        heading: "Tools that save time",
        list: [
          "Quick replies for common questions.",
          "Labels to organise chats by status, for example new, pending and done.",
          "Catalogue to show products and prices.",
          "Away messages when you are closed.",
          "Short links and QR codes to share your number.",
        ],
      },
      {
        heading: "Good habits",
        list: [
          "Reply within a few hours during business hours.",
          "Keep your profile photo and description up to date.",
          "Do not spam customers with broadcasts.",
          "Use a separate number for business, not your personal one.",
        ],
      },
      {
        heading: "Connect WhatsApp to your website",
        paragraphs: [
          "Add a WhatsApp chat button to your website so visitors can message you with one tap. We add this to every site we build, along with a pre-filled message for each page.",
        ],
      },
    ],
  },

  {
    slug: "how-to-register-limited-company-kenya",
    title: "How to Register a Limited Company in Kenya on eCitizen",
    excerpt: "A private limited company is separate from you and protects your personal assets. Here is what it costs, what you need and the steps on BRS.",
    category: "Business",
    date: "2026-12-20",
    readTime: "5 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Company or business name?",
        paragraphs: [
          "A business name is owned by you as a person. A limited company is a separate legal entity with its own KRA PIN and bank account. It costs more and takes longer, but it protects your personal assets and is better for growth and partners.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "An eCitizen account and KRA PINs for all directors and shareholders.",
          "Three to five company name choices.",
          "IDs and passport photos of directors and shareholders.",
          "Shareholding details: who owns what percentage.",
          "A registered office address in Kenya.",
          "M-Pesa or a card to pay the fee (KES 10,650 for a private company).",
        ],
      },
      {
        heading: "Steps on BRS",
        list: [
          "Log in to eCitizen and open Business Registration Service (BRS).",
          "Choose Companies Registry Services, then Make Application.",
          "Choose Registration of a Private Limited Company and fill in the CR1 details.",
          "Enter the directors, shareholders, share capital and registered office.",
          "Upload signed forms and the required documents.",
          "Submit and pay. The certificate is usually issued in a few working days.",
        ],
      },
      {
        heading: "After registration",
        paragraphs: [
          "Download your Certificate of Incorporation and get a company KRA PIN. Then open a bank account, register for eTIMS if you sell goods or services, and get any licences your trade needs.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-county-business-permit-kenya",
    title: "How to Get a County Single Business Permit in Kenya",
    excerpt: "After registering a business, you need a county single business permit to trade legally. Here is what it costs, where to apply and how to renew.",
    category: "Business",
    date: "2026-12-21",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "What a single business permit is",
        paragraphs: [
          "A single business permit is the licence your county government issues to allow you to trade within that county. It is separate from BRS registration and must be renewed every year.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your BRS certificate (business name or company).",
          "Your KRA PIN certificate.",
          "National ID of the owner or director.",
          "Lease agreement or proof of business premises.",
          "Physical address and business type.",
        ],
      },
      {
        heading: "How to apply",
        list: [
          "Visit your county revenue office or the county online portal for your county.",
          "Fill in the single business permit application form.",
          "Submit your documents and pay the fee based on your business type and size.",
          "Collect the permit certificate or download it if the county offers online issuance.",
          "Renew before the expiry date each year to avoid penalties.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Fees vary by county and by the size and type of business. Some counties also require a health certificate or a fire certificate for certain trades. Ask us on WhatsApp if you are not sure which permits your business needs.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-nssf-kenya",
    title: "How to Register for NSSF in Kenya",
    excerpt: "Employers and the self-employed must register with NSSF. Here is how to register, contribute and check your statement.",
    category: "KRA & Tax",
    date: "2026-12-22",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "Who must register",
        paragraphs: [
          "Employers must register with NSSF and remit contributions for their employees. Self-employed people can also register and save for retirement. NSSF registration is free.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "National ID and KRA PIN.",
          "For employers: business registration certificate and details of employees.",
          "A valid phone number and email address.",
        ],
      },
      {
        heading: "How to register",
        list: [
          "Open the NSSF self-service portal or visit an NSSF office or Huduma Centre.",
          "Choose the member or employer registration option.",
          "Fill in your details and submit the required documents.",
          "Receive your NSSF number and save it safely.",
          "Start contributing monthly as required by law.",
        ],
      },
      {
        heading: "Contributions and checks",
        paragraphs: [
          "Contribution rates follow the NSSF Act and may change over time. Employers must remit on time to avoid penalties. You can check your statement on the NSSF portal or at an NSSF office.",
        ],
      },
    ],
  },

  {
    slug: "how-to-register-for-vat-kenya",
    title: "How to Register for VAT on iTax (Kenya)",
    excerpt: "If your business turnover crosses the VAT threshold, you must register for VAT on iTax. Here is what you need and the steps to follow.",
    category: "KRA & Tax",
    date: "2026-12-23",
    readTime: "4 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "When to register",
        paragraphs: [
          "VAT registration is required when your annual taxable turnover reaches the threshold set by KRA. Voluntary registration is also possible. Check the current threshold on the KRA website before you apply.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your KRA PIN and iTax password.",
          "Business registration certificate and details.",
          "Bank account details for the business.",
          "Physical address and contact details.",
        ],
      },
      {
        heading: "Steps on iTax",
        list: [
          "Log in to itax.kra.go.ke with your PIN and password.",
          "Open Registration and choose the VAT registration option.",
          "Fill in the business details and submit the required documents.",
          "Submit the application and note the reference number.",
          "Wait for approval and download your VAT certificate.",
        ],
      },
      {
        heading: "After registration",
        paragraphs: [
          "Once registered, you must file VAT returns and charge VAT on your sales. Keep proper records of sales and purchases. Ask us on WhatsApp if you need help with filing.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-work-permit-kenya",
    title: "How to Apply for a Work Permit in Kenya",
    excerpt: "Foreign nationals who want to work in Kenya need a work permit. Here is an overview of the classes, documents and steps.",
    category: "Immigration",
    date: "2026-12-24",
    readTime: "5 min read",
    accent: "from-topaz-500 to-brand-700",
    sections: [
      {
        heading: "Know the permit class",
        paragraphs: [
          "Work permits in Kenya are issued in classes (A, B, C, D, G and others) depending on the type of work. The class you apply for depends on your role, skills and investment. Check the Directorate of Immigration Services for the current list and fees.",
        ],
      },
      {
        heading: "What you generally need",
        list: [
          "A valid passport and visa.",
          "An application form from the immigration portal.",
          "A job offer or contract from a Kenyan employer.",
          "Academic and professional certificates.",
          "A police clearance certificate from your home country.",
          "Company documents if the employer is a company.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Open the immigration services portal and create or log in to your account.",
          "Choose the work permit application for the correct class.",
          "Fill in the form and upload all required documents.",
          "Pay the application fee shown on the portal.",
          "Submit and track the status on the portal.",
          "If approved, collect the permit or follow the instructions given.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Processing can take several weeks. Apply well before you start work. Fees and requirements change, so confirm the latest details on the official immigration website. We can help you prepare and check your documents.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-helb-compliance-certificate",
    title: "How to Get a HELB Compliance Certificate",
    excerpt: "A HELB compliance certificate shows you have no outstanding HELB loan issues. Here is how to get one on the HELB portal.",
    category: "Education & Funding",
    date: "2026-12-25",
    readTime: "3 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "A HELB compliance certificate confirms that you have no outstanding HELB loan issues or that your account is in good standing. Employers and some organisations ask for it before hiring.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your national ID and KRA PIN.",
          "Your HELB account details and application number.",
          "A phone number and email you can access.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Log in to the HELB or HEF portal with your account.",
          "Open the certificate or clearance section.",
          "Check that your loan account shows no outstanding issues.",
          "Apply for the compliance certificate and pay any fee shown.",
          "Download the certificate once it is issued.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "If you have an outstanding loan, clear it or arrange a payment plan first. Processing times vary. Ask us on WhatsApp if you need help with your HELB account.",
        ],
      },
    ],
  },


  {
    slug: "how-to-register-sim-card-kenya",
    title: "How to Register or Update Your SIM Card in Kenya",
    excerpt: "SIM registration is required by law. Here is how to register a new line or update your details with your operator.",
    category: "Telecom",
    date: "2026-12-26",
    readTime: "3 min read",
    accent: "from-brand-600 to-topaz-500",
    sections: [
      {
        heading: "What you need",
        list: [
          "Your national ID card.",
          "The SIM card and the phone it is used in.",
          "Your KRA PIN if the operator asks for it.",
        ],
      },
      {
        heading: "How to register",
        list: [
          "Visit an authorised agent or shop of your mobile operator (Safaricom, Airtel or Telkom).",
          "Present your original national ID.",
          "The agent captures your details and a photo where required.",
          "You receive a confirmation SMS when registration is complete.",
        ],
      },
      {
        heading: "Updating details",
        paragraphs: [
          "If your ID, name or other details change, visit an authorised agent with your new ID to update your SIM records. Do not share your SIM or ID with strangers. If a line is registered in your name that you do not use, report it to your operator.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-tsc-transfer",
    title: "How to Apply for a TSC Transfer (Teachers)",
    excerpt: "Teachers can request a transfer through the TSC online portal. Here is what to prepare and how the process works.",
    category: "TSC & Education",
    date: "2026-12-27",
    readTime: "4 min read",
    accent: "from-violet-600 to-brand-700",
    sections: [
      {
        heading: "Who can apply",
        paragraphs: [
          "Registered teachers who have served in their current station for the required period can apply for a transfer. Transfers depend on available vacancies and approval by TSC.",
        ],
      },
      {
        heading: "What you need",
        list: [
          "Your TSC number and portal login.",
          "Current school and station details.",
          "Preferred county or station.",
          "Supporting documents if requested, such as a medical or security report.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Log in to the TSC online portal with your TSC number.",
          "Open the transfer application section.",
          "Fill in your current and preferred station details.",
          "Upload any required documents.",
          "Submit and note the reference number.",
          "Check the portal regularly for updates and respond to any TSC requests.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Apply during the official transfer windows announced by TSC. Keep your contact details up to date. Ask us on WhatsApp if you need help preparing your documents.",
        ],
      },
    ],
  },
  {
    slug: "how-to-renew-passport-kenya",
    title: "How to Renew a Kenyan Passport",
    excerpt: "Renewing a passport is simpler than a first application. Here is what to prepare and the steps on eCitizen.",
    category: "eCitizen",
    date: "2026-12-28",
    readTime: "4 min read",
    accent: "from-emerald-600 to-brand-800",
    sections: [
      {
        heading: "What you need",
        list: [
          "Your current or expired passport.",
          "Your national ID.",
          "Passport photos that meet the stated rules.",
          "An eCitizen account.",
        ],
      },
      {
        heading: "Steps",
        list: [
          "Log in to eCitizen and open Immigration Services.",
          "Choose passport renewal and fill in the form.",
          "Upload the required documents and pay the fee shown.",
          "Download and print the application form and receipt.",
          "Book an appointment and present your documents in person.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [
          "Apply well before your passport expires, especially if you plan to travel. Check that your name and details match your ID. Keep your old passport until the new one is issued.",
        ],
      },
    ],
  },

];

export const getBlogPost = (slug?: string) => blogPosts.find((p) => p.slug === slug);

export const privacySections: BlogSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "Topaz Digital (“we”, “us”) is a digital agency based in Nairobi, Kenya. We operate topazdigital.co.ke. You can reach us at info@topazdigital.co.ke or +254 723 744 915.",
    ],
  },
  {
    heading: "Information we collect",
    list: [
      "Details you send through our forms or WhatsApp, such as your name, email, phone number and message.",
      "Documents and details you share so we can complete a service you asked for.",
      "Basic visit information, such as the pages viewed and the site that referred you.",
      "Order details, such as the products you buy and the contact details needed to deliver them.",
    ],
  },
  {
    heading: "How we use your information",
    paragraphs: [
      "We use your details to answer your request, provide the service you ordered, process payments and improve our website. We only send updates you asked for.",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "We do not sell your personal information. We share it only when needed to deliver a service you requested, for example with a payment provider, or when the law requires it.",
    ],
  },
  {
    heading: "Keeping your information safe",
    paragraphs: [
      "We limit access to your information to team members who need it for your request. Documents you share are used only for the service you asked us to handle. No system is perfectly secure, but we take reasonable steps to protect your data.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You may ask us to show you, correct or delete the personal information we hold about you. Contact us by email or WhatsApp and we will respond within a reasonable time.",
    ],
  },
  {
    heading: "Cookies and local storage",
    paragraphs: [
      "Our website uses your browser's local storage to remember things like your cart, theme choice and reviews you write. It is not used to track you across other websites.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy when our services change. The latest version will always be on this page.",
    ],
  },
];

export const termsSections: BlogSection[] = [
  {
    heading: "Using this website",
    paragraphs: [
      "By using topazdigital.co.ke you agree to these terms. If you do not agree, please do not use the website.",
    ],
  },
  {
    heading: "Services and quotes",
    paragraphs: [
      "Prices shown on the website are starting points or estimates. A project starts only after we confirm the scope, price, timeline and deposit in writing, for example on WhatsApp or email.",
    ],
  },
  {
    heading: "Cyber services and government fees",
    paragraphs: [
      "Our cyber service prices cover our service fee only. Government portal fees are separate and are shown to you before payment. We help you prepare and submit applications, but final decisions and processing times belong to the government agency.",
    ],
  },
  {
    heading: "Shop products",
    paragraphs: [
      "Shop products are ready-made themes, plugins, scripts and templates. Because they are digital downloads, orders cannot be refunded once the files are delivered, unless the product is faulty and we cannot fix it. Product prices are shown in US dollars; M-Pesa payments are collected in Kenyan shillings at the rate shown at checkout.",
    ],
  },
  {
    heading: "Payments",
    paragraphs: [
      "We accept M-Pesa, bank transfer and other methods we confirm with you. Work starts after the agreed deposit is received. Late payments may pause a project.",
    ],
  },
  {
    heading: "Your responsibilities",
    list: [
      "Give us correct information and documents.",
      "Make sure you have the right to use any content you send us.",
      "Do not use our website or services for anything illegal or harmful.",
    ],
  },
  {
    heading: "Limits of liability",
    paragraphs: [
      "We work carefully and aim to deliver on time. We are not responsible for losses caused by government portal downtime, third-party services, or content and products we did not create. Our responsibility is limited to the amount you paid us for the service in question.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms as our services change. The latest version will always be on this page. These terms follow the laws of Kenya.",
    ],
  },
];
