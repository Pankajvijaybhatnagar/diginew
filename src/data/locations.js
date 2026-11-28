// Location (district) landing pages for local SEO.
// Structure: states → regions → districts. To add a new state later, add another
// entry to `states` with the same shape — pages, sitemap and links pick it up automatically.
//
// IMPORTANT for SEO: keep every district's `intro`, `industries` and `useCases` unique.
// Google treats near-identical city pages as "doorway pages" and may ignore them.

const haryanaDistricts = [
  /* ───────── North Haryana ───────── */
  {
    slug: "kurukshetra",
    name: "Kurukshetra",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Thanesar", "Pehowa", "Shahabad Markanda", "Ladwa", "Pipli", "Ismailabad"],
    industries: ["Education (Kurukshetra University, NIT)", "Religious tourism", "Agriculture & rice milling", "Retail & hospitality"],
    intro:
      "Kurukshetra is home to our regional office on Pipli Road, so businesses and investors here get face-to-face meetings, on-site support and the fastest turnaround. From coaching institutes near Kurukshetra University to hotels serving Brahma Sarovar pilgrims, we help local businesses get found online and help families plan their investments with confidence.",
    useCases: [
      "Admission & lead-generation websites for coaching institutes and schools",
      "Booking websites and Google Business Profile optimisation for hotels and dharamshalas",
      "In-person SIP, tax and retirement planning at our Pipli Road office",
    ],
  },
  {
    slug: "karnal",
    name: "Karnal",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Karnal City", "Gharaunda", "Assandh", "Nilokheri", "Indri", "Taraori"],
    industries: ["Basmati rice milling & export", "Dairy (NDRI)", "Agri-research", "Real estate & retail"],
    intro:
      "Karnal is one of India's biggest basmati rice hubs and a centre for dairy research. Rice exporters, agri-traders and the city's fast-growing retail and real-estate sector need professional websites, export-ready catalogues and digital marketing that reaches buyers far beyond Haryana. Our Kurukshetra office is under an hour away.",
    useCases: [
      "Export-ready B2B websites for rice millers and agri-exporters",
      "Inventory, billing & ERP software for traders and dairy businesses",
      "Local SEO and Google Ads for Karnal real-estate projects and showrooms",
    ],
  },
  {
    slug: "ambala",
    name: "Ambala",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Ambala Cantt", "Ambala City", "Barara", "Naraingarh", "Mullana", "Shahzadpur"],
    industries: ["Scientific & lab instruments manufacturing", "Wholesale cloth market", "Defence cantonment", "Education"],
    intro:
      "Ambala is famous across India for scientific and laboratory instrument manufacturing, along with one of North India's busiest cloth markets. Manufacturers here sell to schools, labs and distributors nationwide — which makes a strong product website, e-commerce store and online lead flow a real growth lever.",
    useCases: [
      "Product-catalogue and e-commerce websites for scientific instrument manufacturers",
      "Export and dealer-enquiry lead generation through SEO and Google Ads",
      "WhatsApp Business API for order updates to wholesale cloth buyers",
    ],
  },
  {
    slug: "yamunanagar",
    name: "Yamunanagar",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Yamunanagar", "Jagadhri", "Bilaspur", "Radaur", "Chhachhrauli", "Sadhaura"],
    industries: ["Plywood & timber", "Paper and sugar mills", "Metal utensils (Jagadhri)", "Engineering units"],
    intro:
      "Yamunanagar is one of India's largest plywood manufacturing clusters, and Jagadhri has long been known for metal utensils. Manufacturers and dealers here compete nationally, so a professional brand website, dealer portal and B2B marketing directly affect how many enquiries come in.",
    useCases: [
      "Dealer & distributor portals for plywood and laminate brands",
      "Production, inventory and dispatch ERP for manufacturing units",
      "B2B digital marketing on Google, IndiaMART-style listings and LinkedIn",
    ],
  },
  {
    slug: "panchkula",
    name: "Panchkula",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Panchkula", "Pinjore", "Kalka", "Barwala", "Morni"],
    industries: ["IT Park & services", "Government offices", "Healthcare", "Tourism (Morni, Pinjore)"],
    intro:
      "Part of the Chandigarh Tricity, Panchkula has an IT Park, a large professional population and a growing startup scene. We help Panchkula startups build SaaS products and apps, and help salaried professionals and business owners with wealth, tax and retirement planning.",
    useCases: [
      "MVP and SaaS product development for Tricity startups",
      "Clinic and hospital websites with online appointment booking",
      "Goal-based financial planning for salaried professionals and government employees",
    ],
  },
  {
    slug: "kaithal",
    name: "Kaithal",
    region: "North Haryana",
    office: "Kurukshetra",
    towns: ["Kaithal", "Pundri", "Cheeka", "Guhla", "Kalayat", "Rajound"],
    industries: ["Paddy & wheat trading", "Grain mandis", "Rice shellers", "Agri inputs"],
    intro:
      "Kaithal's economy runs on paddy, wheat and one of the region's busiest grain mandis. Commission agents (arhtiyas), rice shellers and agri-input dealers can save hours every week with simple billing and accounting software — and reach more farmers with WhatsApp and local digital marketing.",
    useCases: [
      "Billing, ledger and commission software for arhtiyas and traders",
      "WhatsApp broadcast for rates, offers and payment reminders",
      "Mutual fund and insurance planning for farming and trading families",
    ],
  },

  /* ───────── Central Haryana ───────── */
  {
    slug: "panipat",
    name: "Panipat",
    region: "Central Haryana",
    office: "Kurukshetra",
    towns: ["Panipat", "Samalkha", "Israna", "Madlauda", "Bapoli"],
    industries: ["Textiles & home furnishings export", "Handloom & recycled yarn", "Refinery (IOCL)", "Manufacturing"],
    intro:
      "Panipat — the 'Textile City' — exports home furnishings, rugs and blankets around the world. International buyers judge suppliers by their website first, so we build export-grade catalogue sites, B2B marketing campaigns and production software for Panipat's textile manufacturers.",
    useCases: [
      "International B2B catalogue websites for home-furnishing exporters",
      "Order tracking, production and export documentation software",
      "Google Ads and SEO aimed at overseas buyers and importers",
    ],
  },
  {
    slug: "sonipat",
    name: "Sonipat",
    region: "Central Haryana",
    office: "Delhi",
    towns: ["Sonipat", "Kundli", "Rai", "Gohana", "Ganaur", "Kharkhoda"],
    industries: ["Kundli & Rai industrial areas", "Education City (private universities)", "Food processing", "Real estate"],
    intro:
      "Sonipat sits on the Delhi border with the Kundli and Rai industrial belts, a cluster of private universities and fast-growing residential townships. Factories, educational institutions and builders here need modern websites, admissions and lead-generation funnels, and dependable cloud systems.",
    useCases: [
      "Admission portals and student-enquiry CRMs for colleges and schools",
      "Lead-generation websites and ad campaigns for real-estate projects",
      "ERP and cloud migration for Kundli and Rai manufacturing units",
    ],
  },
  {
    slug: "rohtak",
    name: "Rohtak",
    region: "Central Haryana",
    office: "Delhi",
    towns: ["Rohtak", "Meham", "Kalanaur", "Sampla"],
    industries: ["Education (MDU, PGIMS, IIM)", "Automobile (IMT Rohtak)", "Healthcare", "Retail"],
    intro:
      "Rohtak is a major education and medical hub with Maharshi Dayanand University, PGIMS and IIM Rohtak, plus a growing auto-industry belt at IMT Rohtak. We work with coaching centres, hospitals, clinics and auto-component suppliers, and help Rohtak's professionals start investing the right way.",
    useCases: [
      "Coaching-institute websites with online test series and fee payments",
      "Hospital, clinic and diagnostic-lab websites with appointment booking",
      "Stock market training and demat account guidance for students and young earners",
    ],
  },
  {
    slug: "jind",
    name: "Jind",
    region: "Central Haryana",
    office: "Kurukshetra",
    towns: ["Jind", "Narwana", "Safidon", "Julana", "Uchana"],
    industries: ["Agriculture & grain markets", "Agri-equipment dealers", "Education", "Retail"],
    intro:
      "Jind, at the heart of Haryana, is an agricultural district with busy grain markets in Jind, Narwana and Safidon. Tractor and farm-equipment dealers, schools and retailers here are increasingly going digital — and many families are looking for trustworthy advice on SIPs, insurance and loans.",
    useCases: [
      "Websites and Google Business Profiles for dealers, showrooms and schools",
      "Simple billing and inventory apps for retailers and agri-input shops",
      "Insurance, SIP and loan advisory explained in Hindi",
    ],
  },

  /* ───────── South Haryana (NCR) ───────── */
  {
    slug: "gurugram",
    name: "Gurugram",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Cyber City", "Golf Course Road", "Sohna", "Manesar", "Pataudi", "Farrukhnagar"],
    industries: ["IT & ITES", "Startups & corporate HQs", "Automobile (Manesar)", "Real estate"],
    intro:
      "Gurugram is Haryana's corporate and startup capital, with Cyber City, hundreds of MNC offices and the Manesar auto belt. We build SaaS products, mobile apps, AI solutions and cloud infrastructure for Gurugram startups and enterprises, and provide wealth and tax planning for high-earning professionals.",
    useCases: [
      "SaaS, AI and mobile app development for startups and enterprises",
      "Cloud, DevOps and cyber-security audits for growing tech teams",
      "Portfolio review, tax planning and ESOP guidance for corporate professionals",
    ],
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["NIT Faridabad", "Ballabhgarh", "Greater Faridabad", "Old Faridabad", "Sector 15"],
    industries: ["Auto components & engineering", "Manufacturing MSMEs", "Real estate", "Healthcare"],
    intro:
      "Faridabad is one of North India's largest industrial cities, with thousands of MSMEs making auto components, machinery and engineering goods. These manufacturers need ERP systems, B2B websites and digital marketing that win new OEM and export customers.",
    useCases: [
      "Manufacturing ERP, quality and dispatch software for MSMEs",
      "B2B websites and export lead generation for engineering firms",
      "Business loans and working-capital advisory for factory owners",
    ],
  },
  {
    slug: "jhajjar",
    name: "Jhajjar",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Jhajjar", "Bahadurgarh", "Beri", "Badli"],
    industries: ["Footwear manufacturing (Bahadurgarh)", "Logistics & warehousing", "Power plants", "Agriculture"],
    intro:
      "Bahadurgarh in Jhajjar district is one of India's largest non-leather footwear manufacturing clusters, and the KMP Expressway has turned the area into a logistics and warehousing hub. We help footwear brands sell online and help logistics companies track operations with custom software.",
    useCases: [
      "D2C e-commerce stores and marketplace integration for footwear brands",
      "Warehouse, fleet and logistics management software",
      "Performance marketing on Google and Meta for consumer brands",
    ],
  },
  {
    slug: "rewari",
    name: "Rewari",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Rewari", "Bawal", "Dharuhera", "Kosli"],
    industries: ["Auto components (Bawal, Dharuhera)", "Industrial estates", "Brassware", "Railway junction trade"],
    intro:
      "Rewari's Bawal and Dharuhera industrial estates host many automobile and component manufacturers supplying the NCR auto belt. Suppliers here need reliable ERP, vendor portals and cyber-security, while local traders and families need sound investment and insurance advice.",
    useCases: [
      "Vendor portals, ERP and production tracking for auto-component suppliers",
      "Cyber-security audits and IT infrastructure for industrial units",
      "Retirement and wealth planning for industrial employees and business owners",
    ],
  },
  {
    slug: "palwal",
    name: "Palwal",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Palwal", "Hodal", "Hathin", "Prithla"],
    industries: ["Agriculture", "Emerging industrial and logistics belt", "Real estate", "Retail"],
    intro:
      "Palwal sits on the Delhi–Mumbai Expressway and KMP corridors, and is fast becoming a logistics, warehousing and real-estate destination next to Faridabad. Developers, transporters and local retailers here benefit from early investment in websites, local SEO and lead-generation campaigns.",
    useCases: [
      "Real-estate project websites with lead capture and CRM",
      "Local SEO and Google Business Profile setup for shops and showrooms",
      "Transport and logistics booking software",
    ],
  },
  {
    slug: "nuh",
    name: "Nuh",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Nuh", "Taoru", "Firozpur Jhirka", "Punhana", "Pinangwan"],
    industries: ["Agriculture & dairy", "IMT Rozka Meo industrial area", "Logistics (Delhi–Mumbai Expressway)", "Small businesses"],
    intro:
      "Nuh is changing quickly thanks to the Delhi–Mumbai Expressway and the IMT Rozka Meo industrial area. New industrial units, small businesses and dairy enterprises here can leapfrog straight to modern websites, digital payments and simple cloud-based business software.",
    useCases: [
      "Affordable starter websites and Google Business Profiles for small businesses",
      "Cloud billing and accounting software for new industrial units",
      "Basic financial planning, insurance and government-scheme guidance",
    ],
  },
  {
    slug: "mahendragarh",
    name: "Mahendragarh",
    region: "South Haryana (NCR)",
    office: "Delhi",
    towns: ["Narnaul", "Mahendragarh", "Ateli", "Kanina", "Nangal Chaudhary"],
    industries: ["Education (Central University of Haryana)", "Agriculture", "Mining & minerals", "Defence families"],
    intro:
      "Mahendragarh district, with its headquarters at Narnaul, is home to the Central University of Haryana, a large defence-service community and growing schools and coaching centres. We help educational institutes go digital and help serving and retired defence personnel plan their savings and pensions wisely.",
    useCases: [
      "School and coaching websites with online admissions and fee collection",
      "Pension, retirement and fixed-income planning for defence families",
      "Local SEO for shops and clinics in Narnaul and Mahendragarh",
    ],
  },

  /* ───────── West Haryana ───────── */
  {
    slug: "hisar",
    name: "Hisar",
    region: "West Haryana",
    office: "Kurukshetra",
    towns: ["Hisar", "Hansi", "Barwala", "Narnaund", "Uklana", "Adampur"],
    industries: ["Steel (stainless steel city)", "Agriculture university (HAU)", "Cotton & ginning", "Education (GJU)"],
    intro:
      "Hisar is known as the steel city of Haryana and is home to Chaudhary Charan Singh Haryana Agricultural University and GJU. Steel fabricators, cotton ginners, coaching institutes and the city's expanding healthcare sector all rely on strong digital presence and efficient business software.",
    useCases: [
      "B2B websites and lead generation for steel and fabrication units",
      "Agri-tech and farm-advisory apps for agri-businesses and startups",
      "Hospital and coaching-institute websites with online booking and payments",
    ],
  },
  {
    slug: "sirsa",
    name: "Sirsa",
    region: "West Haryana",
    office: "Kurukshetra",
    towns: ["Sirsa", "Ellenabad", "Dabwali", "Rania", "Kalanwali"],
    industries: ["Cotton, wheat & mustard", "Grain markets", "Agri-processing", "Retail & trade"],
    intro:
      "Sirsa is one of Haryana's leading cotton and wheat districts, bordering Punjab and Rajasthan. Traders, cotton mills and agri-processors here manage large volumes, and good billing, stock and accounting software — plus WhatsApp-based customer communication — makes a real difference.",
    useCases: [
      "Stock, billing and accounting software for traders and cotton mills",
      "WhatsApp Business API for rates, dispatch updates and payment reminders",
      "Mutual fund, SIP and tax planning for trading families",
    ],
  },
  {
    slug: "fatehabad",
    name: "Fatehabad",
    region: "West Haryana",
    office: "Kurukshetra",
    towns: ["Fatehabad", "Tohana", "Ratia", "Bhuna", "Jakhal"],
    industries: ["Paddy & cotton farming", "Rice shellers", "Agri trading", "Retail"],
    intro:
      "Fatehabad's economy is driven by paddy, cotton and the rice-sheller and trading businesses around Tohana and Ratia. We help local businesses build their first professional website, automate billing and reach customers through Google and WhatsApp, and guide families on long-term investing.",
    useCases: [
      "Websites and digital catalogues for rice shellers and agri traders",
      "Simple GST billing and inventory software",
      "Long-term SIP and child-education planning",
    ],
  },
  {
    slug: "bhiwani",
    name: "Bhiwani",
    region: "West Haryana",
    office: "Delhi",
    towns: ["Bhiwani", "Loharu", "Tosham", "Siwani", "Bawani Khera"],
    industries: ["Textiles", "Sports academies (boxing)", "Education", "Agriculture"],
    intro:
      "Bhiwani — often called India's 'Mini Cuba' for producing champion boxers — has a strong culture of sports academies, coaching centres and schools, alongside textile and agricultural businesses. We build academy and school websites, membership and fee-management apps, and digital campaigns that attract students.",
    useCases: [
      "Websites and membership/fee apps for sports academies and gyms",
      "Coaching-institute marketing on Google, YouTube and Instagram",
      "Financial planning for athletes, sports professionals and their families",
    ],
  },
  {
    slug: "charkhi-dadri",
    name: "Charkhi Dadri",
    region: "West Haryana",
    office: "Delhi",
    towns: ["Charkhi Dadri", "Badhra", "Jhojhu Kalan", "Bond Kalan"],
    industries: ["Agriculture", "Cement & construction materials", "Defence families", "Small trade"],
    intro:
      "Charkhi Dadri, one of Haryana's newest districts, has a strong agricultural base, a long association with cement and construction materials, and many families with members serving in the armed forces. We help local businesses establish a professional online presence and help families make smart, safe investment decisions.",
    useCases: [
      "Starter business websites and Google Maps listings",
      "Billing and inventory software for building-material dealers",
      "Pension, insurance and safe-investment planning for defence families",
    ],
  },
];

export const states = [
  {
    slug: "haryana",
    name: "Haryana",
    intro:
      "With our regional office in Kurukshetra and registered office in Delhi, digi1Xprt serves businesses and investors across all 22 districts of Haryana — from the Gurugram and Faridabad NCR belt to the agricultural heartland of Karnal, Kaithal, Hisar and Sirsa.",
    regions: ["North Haryana", "Central Haryana", "South Haryana (NCR)", "West Haryana"],
    districts: haryanaDistricts,
  },
];

export const getState = (slug) => states.find((s) => s.slug === slug);
export const getDistrict = (stateSlug, districtSlug) => getState(stateSlug)?.districts.find((d) => d.slug === districtSlug);
export const districtPath = (stateSlug, districtSlug) => `/locations/${stateSlug}/${districtSlug}`;

// Services promoted on every district page (each links to the main service page).
export const locationServices = [
  { title: "Website Development", href: "/services/web-development", icon: "globe", text: "Fast, SEO-friendly business websites, e-commerce stores and web apps." },
  { title: "Mobile App Development", href: "/services/mobile-app-development", icon: "smartphone", text: "Android & iOS apps for businesses, institutes and startups." },
  { title: "Digital Marketing & SEO", href: "/services/digital-marketing", icon: "megaphone", text: "Local SEO, Google Ads and social media that bring real enquiries." },
  { title: "ERP, CRM & Billing Software", href: "/services/erp-crm", icon: "layers", text: "Custom software for inventory, billing, sales and operations." },
  { title: "WhatsApp Business API", href: "/whatsapp-business-api", icon: "headset", text: "Bulk broadcasts, chatbots and shared team inbox on WhatsApp." },
  { title: "Cloud, AI & Cyber Security", href: "/services/cloud-devops", icon: "cloud", text: "Secure cloud hosting, automation and security audits." },
  { title: "Financial Planning", href: "/financial-services", icon: "wallet", text: "Mutual funds & SIP, insurance, tax and retirement planning." },
  { title: "Share Market Advisory", href: "/share-market", icon: "chart", text: "Demat accounts, equity research, IPO guidance and training." },
];

// District-specific FAQs (used for the visible FAQ section and FAQPage schema).
export function districtFaqs(d, state, office) {
  const towns = d.towns.slice(0, 4).join(", ");
  return [
    {
      q: `Which is the best IT and website development company in ${d.name}?`,
      a: `digi1Xprt is a trusted IT company serving ${d.name}, ${state.name}, offering website development, mobile apps, digital marketing, ERP and cloud services. We work with businesses across ${towns} and nearby areas, with support from our ${office.city} office.`,
    },
    {
      q: `How much does a website cost in ${d.name}?`,
      a: `A basic business website for a ${d.name} business usually starts from an affordable fixed package, while e-commerce stores, portals and custom web apps are priced on scope. We share a clear, itemised quote after a free consultation — no hidden charges.`,
    },
    {
      q: `Do you provide services across all of ${d.name} district?`,
      a: `Yes. We serve clients throughout ${d.name} district, including ${d.towns.join(", ")}. Most projects are handled online with regular video calls, and in-person meetings can be arranged at our ${office.city} office.`,
    },
    {
      q: `Can you help my ${d.name} business rank on Google?`,
      a: `Yes. Our local SEO service covers Google Business Profile optimisation, location-specific pages, reviews strategy and on-page SEO, so customers searching in ${d.name} and nearby towns can find your business on Google Search and Maps.`,
    },
    {
      q: `Do you offer financial planning and share market guidance in ${d.name}?`,
      a: `Yes. Investors in ${d.name} can get mutual fund & SIP planning, insurance, tax planning, demat account support and stock market training from our team. Investments are subject to market risks; we help you choose options that suit your goals and risk profile.`,
    },
  ];
}
