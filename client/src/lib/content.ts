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
