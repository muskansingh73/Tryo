export const navLinks = [
  ["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/seo-checker", "SEO checker"],
  ["/projects", "Projects"], ["/plans", "Plans"], ["/contact", "Contact us"],
];

export const services = [
  { badge: "R", title: "React JS websites", text: "Fast, modern single page apps and business sites." },
  { badge: "N", title: "Next.js websites", text: "Server rendered pages that load quickly and rank well." },
  { badge: "FS", title: "Full stack development", text: "MERN (MongoDB, Express, React, Node) and PERN (PostgreSQL) builds." },
  { badge: "SEO", title: "SEO services", text: "Audits, on-page fixes, content and local SEO to lift your rankings.", hot: true },
];

export const projects = [
  { tag: "Next.js", title: "Harbor Coffee Roasters", text: "Online store with subscriptions.", result: "Checkout time down 38%" },
  { tag: "SEO", title: "Northline Dental", text: "Local SEO rebuild with schema markup.", result: "Organic leads up 2.4x in 6 months" },
  { tag: "MERN", title: "Keystone Legal", text: "Marketing site and client portal.", result: "Page 1 for 14 target keywords" },
];

// Sample plans and prices. Replace with your own.
export const plans = [
  { name: "Starter", price: "₹14,999", items: ["5 page React website", "Basic SEO setup", "Mobile friendly", "Contact form"] },
  { name: "Business", price: "₹39,999", hot: true, items: ["Next.js website", "Admin panel", "Full on-page SEO", "1 month support"] },
  { name: "Growth", price: "Custom", items: ["MERN or PERN full stack app", "Monthly SEO work", "Performance tuning", "Priority support"] },
];

export const aboutValues = [
  ["Built to perform", "Clean code, fast loading and mobile first design on every project."],
  ["Built to be found", "Technical SEO, content and structure are planned before launch, not after."],
  ["Built around you", "Clear pricing, regular updates and a reply within 24 hours."],
];

// ---- New home page content (sample copy, replace with your own) ----
export const stats = [
  { value: 50, suffix: "+", label: "Websites built" },
  { value: 3, suffix: "x", label: "Average traffic growth" },
  { value: 98, suffix: "%", label: "Clients who stay with us" },
  { value: 24, suffix: "h", label: "Reply time" },
];

export const techStack = ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "Tailwind", "Vite", "Google Search Console", "Analytics", "Schema markup", "Lighthouse"];

export const whyUs = [
  { icon: "⚡", title: "Fast by default", text: "Optimised images, lean code and Core Web Vitals checked before every launch." },
  { icon: "🔎", title: "SEO built in", text: "Page titles, headings, schema and sitemaps are planned while we design, not patched on later." },
  { icon: "📱", title: "Mobile first", text: "Most of your visitors are on phones, so we design for small screens first." },
  { icon: "💬", title: "Clear communication", text: "One point of contact, weekly updates and no jargon." },
  { icon: "🔒", title: "Secure and reliable", text: "Safe forms, hardened servers and backups you can count on." },
  { icon: "📈", title: "Measured results", text: "We track rankings, leads and speed so you can see what is working." },
];

export const process = [
  { n: "01", title: "Discover", text: "We learn about your business, customers and competitors." },
  { n: "02", title: "Plan and design", text: "Site map, keyword plan and a clean design you approve." },
  { n: "03", title: "Build", text: "We code it in React, Next.js or MERN and test on real devices." },
  { n: "04", title: "Launch and grow", text: "Go live, then keep improving rankings with monthly SEO." },
];

export const testimonials = [
  { quote: "Our new site loads in under two seconds and we now get enquiries from Google every week.", name: "Aarav Mehta", role: "Owner, Harbor Coffee" },
  { quote: "Tryo fixed our technical SEO and we reached page one for our main keywords within months.", name: "Dr. Priya Nair", role: "Founder, Northline Dental" },
  { quote: "Clear updates, fair pricing and a client portal our team actually enjoys using.", name: "Rohan Shah", role: "Partner, Keystone Legal" },
];

export const faqs = [
  { q: "How long does a website take to build?", a: "A 5 page business site usually takes 2 to 3 weeks. Full stack apps take 6 to 10 weeks depending on features." },
  { q: "Do you include SEO with every website?", a: "Yes. Every plan includes on-page SEO setup. Monthly SEO work is available as an add-on or in the Growth plan." },
  { q: "Can I update the website myself?", a: "Yes. The Business plan includes an admin panel so you can edit text, images and blog posts without code." },
  { q: "What does the free SEO check do?", a: "It reads your page and scores basics like title, description, headings, image alt text and speed, then tells you what to fix." },
  { q: "Do you offer support after launch?", a: "Yes. Every project includes a support window and you can add monthly maintenance at any time." },
];

export const teamNumbers = [
  { value: "5+", label: "Years of experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "12", label: "Industries served" },
];

// ---------- Page specific content (sample copy, replace with your own) ----------
export const team = [
  { name: "Muskan", role: "Founder and Full Stack Developer", text: "Builds MERN and Next.js websites and plans every project's SEO." },
  { name: "Your designer", role: "UI and UX Designer", text: "Turns your brand into a clean, mobile first design." },
  { name: "Your SEO lead", role: "SEO Specialist", text: "Handles audits, keywords, content and link building." },
];

export const timeline = [
  { year: "2021", title: "Started freelancing", text: "Built the first React sites for local shops." },
  { year: "2023", title: "Added SEO services", text: "Clients wanted to be found, so SEO became part of every build." },
  { year: "2025", title: "Full stack projects", text: "Moved into MERN apps, portals and online stores." },
  { year: "2026", title: "Tryo launched", text: "One brand for web development and SEO with a free SEO checker." },
];

export const mission = [
  { icon: "🎯", title: "Our mission", text: "Give every small business a fast website that actually brings in customers." },
  { icon: "👁️", title: "Our vision", text: "A web where good local businesses are easy to find, not buried under bigger brands." },
];

export const serviceDetails = [
  { badge: "R", title: "React JS websites", tagline: "Fast single page apps for business sites and dashboards.", bestFor: "Startups, portfolios, service businesses",
    points: ["Reusable component based build", "Smooth page transitions", "Mobile first responsive design", "Contact forms and email alerts"], tech: ["React", "Vite", "Tailwind"] },
  { badge: "N", title: "Next.js websites", tagline: "Server rendered pages that load instantly and rank well.", bestFor: "Blogs, stores, SEO focused sites",
    points: ["Server side rendering for Google", "Image and font optimisation", "Dynamic meta tags and sitemaps", "Admin panel to edit content"], tech: ["Next.js", "Node.js", "MongoDB"] },
  { badge: "FS", title: "Full stack development", tagline: "Complete web apps with login, database and admin tools.", bestFor: "Portals, booking apps, online stores",
    points: ["MERN or PERN architecture", "Secure login with JWT", "REST APIs and database design", "Payments and email integration"], tech: ["Express", "MongoDB", "PostgreSQL"] },
  { badge: "SEO", title: "SEO services", tagline: "Get found on Google by customers who are ready to buy.", bestFor: "Any business with a website", hot: true,
    points: ["Full technical SEO audit", "Keyword research and on-page fixes", "Local SEO and Google Business profile", "Monthly ranking reports"], tech: ["Search Console", "Analytics", "Schema"] },
];

export const seoChecks = [
  { icon: "🏷️", title: "Title tag", text: "Is it present and the right length for Google results?" },
  { icon: "📝", title: "Meta description", text: "Does your snippet invite people to click?" },
  { icon: "🔠", title: "Headings", text: "One clear H1 and a sensible heading structure." },
  { icon: "🖼️", title: "Image alt text", text: "Images described for search engines and screen readers." },
  { icon: "📱", title: "Mobile viewport", text: "Is the page set up to work on phones?" },
  { icon: "⏱️", title: "Server speed", text: "How quickly your server answers the first request." },
];

export const seoSteps = [
  "Paste your website link",
  "We read the page like a search engine",
  "Get a score out of 100 with fixes listed",
];

export const projectsFull = [
  { category: "Next.js", title: "Harbor Coffee Roasters", client: "Online coffee store", problem: "Slow store and abandoned carts.", solution: "Rebuilt in Next.js with fast checkout and subscriptions.",
    results: [["38%", "faster checkout"], ["+22%", "repeat orders"], ["1.4s", "load time"]] },
  { category: "SEO", title: "Northline Dental", client: "Local dental clinic", problem: "Invisible on Google outside their own street.", solution: "Local SEO rebuild, schema markup and review strategy.",
    results: [["2.4x", "organic leads"], ["6", "months"], ["Top 3", "map pack"]] },
  { category: "MERN", title: "Keystone Legal", client: "Law firm", problem: "Outdated site and manual client paperwork.", solution: "New marketing site plus a secure client portal.",
    results: [["14", "page 1 keywords"], ["60%", "less paperwork"], ["100%", "mobile friendly"]] },
  { category: "MERN", title: "Calm Minds Therapy", client: "Wellness platform", problem: "Bookings handled over phone and WhatsApp.", solution: "Online therapist booking app with secure login.",
    results: [["3x", "more bookings"], ["24/7", "online booking"], ["0", "double bookings"]] },
];

export const projectFilters = ["All", "Next.js", "MERN", "SEO"];

export const compareRows = [
  ["Pages included", "5", "10", "Unlimited"],
  ["Framework", "React", "Next.js", "MERN or PERN"],
  ["On-page SEO", "Basic", "Full", "Full + monthly"],
  ["Admin panel", false, true, true],
  ["Contact form", true, true, true],
  ["Support", "—", "1 month", "Priority"],
  ["Performance tuning", false, true, true],
  ["Custom features", false, false, true],
];

export const addOns = [
  { title: "Monthly SEO", price: "from ₹8,000/mo", text: "Ongoing keyword work, content and reports." },
  { title: "Logo and branding", price: "from ₹5,000", text: "Logo, colours and fonts for a consistent look." },
  { title: "Content writing", price: "₹800 / page", text: "SEO friendly copy written for your customers." },
  { title: "Maintenance", price: "₹2,500/mo", text: "Updates, backups and security checks." },
];

export const planFaqs = [
  { q: "Are the prices final?", a: "These are starting prices. After a quick call we send a fixed quote so there are no surprises." },
  { q: "Do I pay everything upfront?", a: "No. Most projects are 50% to start and 50% on launch." },
  { q: "Who owns the website?", a: "You do. You get the full code and all accounts when the project is paid." },
  { q: "Can I upgrade later?", a: "Yes. You can move from Starter to Business or Growth and only pay the difference." },
];

export const contactInfo = [
  { icon: "✉️", title: "Email", text: "hello@tryo.com" },
  { icon: "📞", title: "Phone", text: "+91 00000 00000" },
  { icon: "📍", title: "Location", text: "Mumbai, India (working worldwide)" },
  { icon: "🕒", title: "Working hours", text: "Mon to Sat, 10am to 7pm IST" },
];

export const contactSteps = [
  ["1", "You send your details", "Tell us what you need in the form."],
  ["2", "We reply in 24 hours", "A short call or message to understand your goals."],
  ["3", "You get a fixed quote", "Clear price and timeline, no obligation."],
];
