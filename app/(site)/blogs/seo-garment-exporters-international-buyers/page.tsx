import Link from "next/link";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import FooterLinksSection from "@/components/sections/FooterLinksSection";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "SEO for Garment Exporters: Reaching International Buyers Organically | Vertexia",
  description:
    "Most garment exporter websites are invisible to the international buyers searching for them. Here's how to build organic visibility that actually attracts serious inquiries.",
  keywords: [
    "SEO for garment exporters",
    "garment export SEO",
    "textile manufacturer SEO",
    "apparel exporter website",
    "international B2B buyer search",
    "garment manufacturer Pakistan SEO",
    "export business SEO",
  ],
  alternates: {
    canonical: "https://www.vertexiaagency.com/blogs/seo-garment-exporters-international-buyers",
  },
  openGraph: {
    title: "SEO for Garment Exporters: Reaching International Buyers Organically | Vertexia",
    description:
      "Most garment exporter websites are invisible to the international buyers searching for them. Here's how to build organic visibility that actually attracts serious inquiries.",
    images: ["/Blog images/SEO-for-Garment-Exporters-Reaching-International-Buyers-Organically.png"],
  },
};

const tocItems = [
  { id: "introduction", label: "Introduction" },
  { id: "buyer-search", label: "How Buyers Search" },
  { id: "common-failures", label: "Why Most Sites Fail" },
  { id: "visibility", label: "What Builds Visibility" },
  { id: "multilingual", label: "Multilingual Content" },
  { id: "why-it-matters", label: "Why This Matters" },
  { id: "faq", label: "FAQs" },
  { id: "mistakes", label: "Common Mistakes" },
  { id: "final-thoughts", label: "Final Thoughts" },
];

const faqItems = [
  {
    question: "Is SEO actually effective for a B2B export business?",
    answer:
      "Yes. B2B buyers research suppliers extensively online before making contact, so organic search visibility is highly effective for export-focused businesses.",
  },
  {
    question: "How is SEO for garment exporters different from retail SEO?",
    answer:
      "Export SEO prioritizes technical specifications, certifications, capacity, and trust signals, while retail SEO is more focused on consumer-facing product searches and local intent.",
  },
  {
    question: "How long does it take to see SEO results for exporters?",
    answer:
      "Meaningful improvements typically take a few months, with stronger visibility and inquiry growth developing over six months to a year.",
  },
  {
    question: "Do exporters need a blog or just product pages?",
    answer:
      "Product and capability pages should come first. A blog can add value later by answering broader buyer questions and building topical authority.",
  },
  {
    question: "Should an exporter redesign their website or optimize the current one?",
    answer:
      "If the main issues are missing content, weak buyer-focused pages, or poor compliance visibility, optimization may be enough. If the technical foundation is outdated, a redesign is often worth it.",
  },
];

export default function GarmentExporterSeoPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.vertexiaagency.com/" },
      { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.vertexiaagency.com/blogs" },
      {
        "@type": "ListItem",
        position: 3,
        name: "SEO for Garment Exporters: Reaching International Buyers Organically",
        item: "https://www.vertexiaagency.com/blogs/seo-garment-exporters-international-buyers",
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "SEO for Garment Exporters: Reaching International Buyers Organically",
    description:
      "Most garment exporter websites are invisible to the international buyers searching for them. Here's how to build organic visibility that actually attracts serious inquiries.",
    author: { "@type": "Organization", name: "Vertexia Team", url: "https://www.vertexiaagency.com/author/vertexia-team" },
    publisher: {
      "@type": "Organization",
      name: "Vertexia",
      logo: { "@type": "ImageObject", url: "https://www.vertexiaagency.com/new-header-logo.png" },
    },
    datePublished: "2026-07-26",
    dateModified: "2026-07-26",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://www.vertexiaagency.com/blogs/seo-garment-exporters-international-buyers",
    },
    image: ["https://www.vertexiaagency.com/Blog images/SEO-for-Garment-Exporters-Reaching-International-Buyers-Organically.png"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className={`min-h-screen bg-white text-slate-950 ${poppins.className}`}>
        <section className="relative px-6 pb-8 pt-24 md:pt-32">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <h1 className={`${poppins.className} text-4xl font-semibold text-slate-950 md:text-5xl lg:text-5xl`}>
              SEO for Garment Exporters: Reaching International Buyers Organically
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              Most garment exporter websites are invisible to the international buyers searching for them. Here’s how to build organic visibility that actually attracts serious inquiries.
            </p>
          </div>
        </section>

        <section className="px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-[260px_1fr_360px] items-start">
            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <div className="hidden lg:flex flex-row lg:flex-col items-center gap-4">
                <p className="text-xs font-bold tracking-wider uppercase text-slate-400 lg:mb-2">Share</p>
                <a
                  href="https://www.facebook.com/profile.php?id=61589778596884"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#3b5998] text-white shadow-sm transition hover:scale-105"
                  aria-label="Facebook"
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/vertexia_agency/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-400 text-white shadow-sm transition hover:scale-105"
                  aria-label="Instagram"
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.4" />
                    <circle cx="12" cy="12" r="3.6" stroke="white" strokeWidth="1.4" />
                    <circle cx="17.2" cy="6.8" r="0.9" fill="white" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/vertexia-agency/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#0A66C2] text-white shadow-sm transition hover:scale-105"
                  aria-label="LinkedIn"
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" rx="1" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-100">
                <div className="bg-blue-600 px-6 py-5">
                  <h2 className="text-lg font-semibold text-white">Table of Contents</h2>
                </div>
                <div className="space-y-3 px-6 py-6 bg-white">
                  {tocItems.map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="block text-sm text-slate-700 transition hover:text-blue-600">
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            <div className="space-y-12">
              <div className="overflow-hidden rounded-[2rem] p-4 shadow-xl shadow-slate-200/50 border border-slate-100">
                <img
                  src="/Blog images/SEO-for-Garment-Exporters-Reaching-International-Buyers-Organically.png"
                  alt="SEO for garment exporters reaching international buyers organically"
                  className="mx-auto block w-full rounded-[1.5rem] object-cover"
                />
              </div>

              <section id="introduction" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Introduction</h2>
                <p className="text-base leading-7 text-slate-700">
                  In fifteen years of working with export-focused businesses, garment exporters are one of the clearest examples I see of a company doing genuinely strong work — solid production quality, real compliance credentials, established relationships with international clients — while their website sits online doing almost nothing to bring in new buyers.
                </p>
                <p className="text-base leading-7 text-slate-700">
                  It exists. It has a logo and a product gallery. But it isn't built to be found, and it isn't built to convert a buyer who's never heard of the company before.
                </p>
              </section>

              <section id="buyer-search" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>How International Buyers Actually Search for Suppliers</h2>
                <p className="text-base leading-7 text-slate-700">
                  Buyer behavior in garment sourcing looks very different from a typical local search, and understanding that difference shapes almost every decision that follows.
                </p>
                <ul className="list-inside list-disc space-y-3 pl-4 text-slate-700">
                  <li>Buyers search using specific, technical terms — fabric types, GSM weights, garment categories, MOQ requirements, certifications — not broad phrases like "clothing manufacturer."</li>
                  <li>Location matters differently than in local SEO. A buyer isn't searching "near me" — they're often specifically searching for suppliers in a particular country or region because sourcing decisions are tied to trade agreements, duty structures, or established supply chains.</li>
                  <li>They research extensively before contacting anyone, often comparing multiple exporters' certifications, production capacity, and compliance standards across several open browser tabs.</li>
                  <li>They rely heavily on B2B marketplaces and trade platforms in addition to Google, so visibility needs to extend beyond your own website into places where buyers already gather.</li>
                  <li>Trust is established almost entirely through digital signals, since an in-person visit often isn't feasible before an initial order. Certifications, documented compliance, capacity, and evidence of previous export markets carry outsized weight.</li>
                </ul>
                <p className="text-base leading-7 text-slate-700">
                  This is a fundamentally different sales environment than a walk-in local business, and a garment exporter's SEO strategy needs to be built around it directly, not adapted loosely from general small business advice.
                </p>
              </section>

              <section id="common-failures" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Why Most Garment Exporter Websites Fail to Capture This Traffic</h2>
                <div className="space-y-4 text-slate-700">
                  <p>
                    The website functions as a static catalog, not a searchable resource. Products are often listed as a single PDF or a basic image gallery, rather than individual, properly structured pages that Google can index and rank for specific product and fabric searches.
                  </p>
                  <p>
                    There's no content addressing the buyer's actual research questions. Serious buyers want to know about minimum order quantities, lead times, compliance certifications, and quality control processes before they'll commit to reaching out — and most exporter websites answer none of this clearly, if at all.
                  </p>
                  <p>
                    Certifications and compliance credentials are buried or missing entirely. For many buyers, especially in markets with strict import requirements, this is one of the first things they look for, and its absence quietly eliminates a supplier from consideration before any conversation starts.
                  </p>
                  <p>
                    Technical SEO fundamentals are neglected. Slow load times, poor mobile experience, and missing structured data all affect visibility regardless of industry. This mirrors what we found consistently across manufacturing businesses more broadly in our post on <Link href="/blogs/seo-manufacturing-companies-b2b-buyers" className="text-blue-600 hover:underline">SEO for manufacturing companies</Link> — the underlying technical gaps tend to be nearly identical across B2B industries.
                  </p>
                  <p>
                    There's no strategy for markets beyond the exporter's home country. A website built with only local SEO instincts in mind — assuming visitors already know who you are or where you're based — misses the fact that most of the actual buyer base is discovering the company for the first time, from somewhere else entirely.
                  </p>
                </div>
              </section>

              <section id="visibility" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>What Actually Builds Organic Visibility for Garment Exporters</h2>

                <div className="space-y-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Build Real, Specific Product and Category Pages</h3>
                    <p className="text-base leading-7 text-slate-700">
                      Every fabric type, garment category, or product line should have its own dedicated page with real specificity — material composition, weight, available sizing ranges, minimum order quantities, and relevant certifications.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Create Content Around the Buyer's Research Phase</h3>
                    <p className="text-base leading-7 text-slate-700">
                      Buyers researching new suppliers often have recurring questions: What's your production capacity? What certifications do you hold? What's your typical lead time? Which markets have you exported to previously? Address these directly through dedicated capability pages, compliance pages, or a genuinely useful FAQ section.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Make Certifications and Compliance Highly Visible</h3>
                    <p className="text-base leading-7 text-slate-700">
                      Rather than a brief mention in "About Us," certifications and compliance standards should be presented clearly and prominently, ideally with supporting detail.
                    </p>
                    <p className="text-base leading-7 text-slate-700">
                      For Pakistani exporters specifically, resources like the <a href="https://tdap.gov.pk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Trade Development Authority of Pakistan</a> can help keep compliance and export information current.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Use Schema Markup to Reinforce Credibility</h3>
                    <p className="text-base leading-7 text-slate-700">
                      Structured data helps search engines and AI-driven search tools understand exactly what your business offers and where. For export-focused businesses, Organization and Product schema help establish clear, machine-readable credibility signals for international searches.
                    </p>
                    <p className="text-base leading-7 text-slate-700">
                      Learn more in our post on <Link href="/blogs/what-is-schema-markup-why-it-helps-rank-higher" className="text-blue-600 hover:underline">what schema markup is and why it helps you rank higher</Link>.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Maintain a Presence on Relevant B2B Marketplaces</h3>
                    <p className="text-base leading-7 text-slate-700">
                      Your own website should remain the primary hub, but a well-maintained presence on established B2B sourcing platforms extends visibility to buyers actively searching there and can contribute credibility, referrals, and backlinks.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Get the Technical Foundation Right</h3>
                    <p className="text-base leading-7 text-slate-700">
                      None of the content strategy above matters much if the website is slow or difficult to use, especially for international buyers accessing it from varying connection speeds and devices.
                    </p>
                    <p className="text-base leading-7 text-slate-700">
                      You can check your current site's performance directly using <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google PageSpeed Insights</a>, and if the results reveal significant issues, our post on <Link href="/blogs/website-speed-google-ranking-factor-how-to-fix" className="text-blue-600 hover:underline">website speed as a Google ranking factor</Link> walks through what to prioritize first.
                    </p>
                  </div>
                </div>
              </section>

              <section id="multilingual" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Should You Consider Multilingual Content?</h2>
                <p className="text-base leading-7 text-slate-700">
                  If a meaningful share of your buyer base is concentrated in non-English-speaking markets, offering key pages in the relevant language can expand visibility and trust with that audience.
                </p>
                <p className="text-base leading-7 text-slate-700">
                  This doesn't necessarily mean translating your entire website — often, prioritizing the most important product and capability pages in the languages most relevant to your actual buyer base delivers the strongest return without an overwhelming content burden.
                </p>
              </section>

              <section id="why-it-matters" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Why This Matters More Than Many Exporters Realize</h2>
                <p className="text-base leading-7 text-slate-700">
                  A common assumption in export-driven industries is that sourcing relationships happen primarily through trade shows, agents, and referrals — and for established players, that's often still true. But a growing share of new buyer relationships now begins with an online search rather than an in-person introduction.
                </p>
                <p className="text-base leading-7 text-slate-700">
                  An exporter with strong production quality and legitimate compliance credentials, but a website that fails to communicate any of it clearly and doesn't appear for the searches buyers are actually running, is quietly losing new business to competitors who've built their online presence accordingly.
                </p>
              </section>

              <section id="faq" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {faqItems.map((item) => (
                    <div key={item.question} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="text-lg font-semibold text-slate-950">{item.question}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
              

              <section id="mistakes" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Common Mistakes Exporters Make With Their Online Presence</h2>
                <div className="space-y-4 text-slate-700">
                  <p>
                    Relying entirely on personal relationships and referrals for growth. These channels remain valuable, but they don't scale, and they leave a business dependent on a fixed network rather than continuously reaching new buyers who are actively searching for a supplier right now.
                  </p>
                  <p>
                    Treating the website as a one-time project. A common pattern is building a website once, adding a product gallery, and never revisiting it again for years. Meanwhile, buyer expectations, search behavior, and competitor websites continue evolving.
                  </p>
                  <p>
                    Focusing only on the home market's search behavior. It's easy to unconsciously build a website assuming visitors already understand local terminology, units, or context. International buyers researching from unfamiliar markets need that context spelled out clearly, not assumed.
                  </p>
                  <p>
                    Underestimating how much trust is built — or lost — through the website alone. For many international buyers, the website is the only interaction they have with a company before deciding whether to send an inquiry at all.
                  </p>
                </div>
              </section>
               <section id="final-thoughts" className="space-y-5">
                <h2 className={`${poppins.className} text-3xl font-semibold text-slate-950`}>Final Thoughts</h2>
                <p className="text-base leading-7 text-slate-700">
                  Garment exporters often have exactly what a serious international buyer is looking for — real production capability, genuine compliance, established export experience — sitting behind a website that was never built to communicate any of it to buyers actively searching for a supplier like them.
                </p>
                <p className="text-base leading-7 text-slate-700">
                  Closing that gap isn't about chasing search trends; it's about making sure your actual strengths are visible, specific, and trustworthy to the people already looking for a supplier like you.
                </p>
                <p className="text-base leading-7 text-slate-700">
                  Curious how visible your export business currently is to international buyers searching for a supplier? Vertexia offers a professional website and SEO audit built specifically around how B2B and export buyers actually search and evaluate suppliers.
                </p>
              </section>
                {/* Action Promo Section */}
              <section className="rounded-3xl bg-gradient-to-br from-blue-950 via-sky-900 to-blue-700 p-8 text-center text-white shadow-xl">
                <h3 className="text-2xl font-bold">Ready to choose the right website for your business?</h3>
                <p className="mt-3 text-sm leading-6 text-blue-100/90">
                  Whether you want a custom build or a WordPress solution, we can help you compare the options and move forward with confidence.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
                  <Link
                    href="/get-custom-website"
                    className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 shadow-sm"
                  >
                    Explore Custom Websites
                  </Link>
                  <Link
                    href="/get-wordpress-website"
                    className="rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore WordPress Websites
                  </Link>
                </div>
              </section>

              {/* Author Section */}
              <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-blue-600">Author</p>
                    <h3 className="mt-1 text-2xl font-semibold text-slate-950"><Link href="/author/vertexia-team" className="text-slate-950 hover:text-blue-600 transition">Vertexia Team</Link></h3>
                    <p className="text-sm text-slate-600">Web development, SEO, and design experts at Vertexia</p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 shadow-sm justify-center"
                  >
                    Contact the Team
                  </Link>
                </div>
              </section>

              {/* Bottom Support Box */}
              <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-xl font-bold text-slate-950">Need help choosing the right website?</h2>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  We build{" "}
                  <Link href="/get-custom-website" className="text-blue-600 font-medium hover:underline">
                    custom websites
                  </Link>
                  ,{" "}
                  <Link href="/get-wordpress-website" className="text-blue-600 font-medium hover:underline">
                    WordPress websites
                  </Link>
                  , and can help you compare both options based on your business goals. Review our{" "}
                  <Link href="/pricing" className="text-blue-600 font-medium hover:underline">
                    pricing
                  </Link>{" "}
                  or{" "}
                  <Link href="/contact" className="text-blue-600 font-medium hover:underline">
                    contact us
                  </Link>{" "}
                  for a tailored recommendation.
                </p>
              </section>

             
            </div>





              <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[2rem] bg-gradient-to-br from-blue-950 via-sky-900 to-blue-700 p-8 text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.65)] text-center relative overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16),_transparent_45%)]" />
                <h3 className="relative text-3xl font-bold leading-snug tracking-tight">
                  Get monthly advice and exclusive deals
                </h3>
                <div className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-[2.5rem] transition duration-700 ease-out hover:scale-[1.02] animate-pulse">
                  <img src="/Blog images/card_icon_white.png" alt="newsletter icon" className="h-16 w-16 object-contain" />
                </div>
                <form className="mt-8 space-y-4">
                  <input
                    type="email"
                    placeholder="your email"
                    className="w-full rounded-2xl bg-white px-5 py-4 text-slate-950 placeholder:text-slate-500 outline-none shadow-sm transition focus:ring-2 focus:ring-white/40"
                  />
                  <button type="submit" className="w-full rounded-2xl bg-white px-5 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-slate-950 transition hover:bg-slate-100">
                    Subscribe
                  </button>
                </form>
                <p className="relative mt-6 text-xs leading-relaxed text-blue-100/80">
                  By subscribing you agree to receive regular communications from Vertexia.
                </p>
              </div>
            </aside>

            
            
          </div>
          
        </section>
        
        <FooterLinksSection />
      </article>
    </>
  );
}
