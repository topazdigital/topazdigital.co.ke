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
    a: "Yes. We migrate your files, database and email, then check everything works before switching. Basic migration is free on the Business plan and above.",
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
    a: "Pay by M-Pesa or bank transfer. We accept monthly and annual payments. Annual plans save you money.",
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
    image: "/images/hero-woman.jpg",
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
    image: "/images/skyline.jpg",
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
    image: "/images/workspace.jpg",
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
