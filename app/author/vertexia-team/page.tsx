import type { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/animations/PageTransition";
import FooterLinksSection from "@/components/sections/FooterLinksSection";
import AuthorPageSchema from "@/components/schema/AuthorPageSchema";
import WebPageSchema from "@/components/schema/WebPageSchema";
import { blogPosts } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Vertexia Team | Web Development & SEO Experts",
  description:
    "Meet the Vertexia Team—web developers, SEO specialists, and digital experts sharing practical insights, guides, and industry best practices.",
  alternates: {
    canonical: "https://www.vertexiaagency.com/author/vertexia-team",
  },
};

const expertiseCards = [
  "Custom Website Development",
  "WordPress Development",
  "SEO",
  "Website Maintenance",
  "Performance Optimization",
  "UI/UX Design",
];

const trustSignals = [
  "Real project experience",
  "Practical guides",
  "Industry best practices",
  "Updated content",
];

const authorArticles = blogPosts.filter((post) => post.author === "Vertexia Team");

export default function VertexiaTeamAuthorPage() {
  return (
    <>
      <AuthorPageSchema />
      <WebPageSchema
        title="Vertexia Team | Web Development & SEO Experts"
        description="Meet the Vertexia Team—web developers, SEO specialists, and digital experts sharing practical insights, guides, and industry best practices."
        url="https://www.vertexiaagency.com/author/vertexia-team"
      />

      <PageTransition>
        <main className="bg-[#070b12] text-white">
          <section className="relative overflow-hidden bg-[#02050a] px-6 py-24 sm:px-8 lg:px-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),transparent_32%)] opacity-60" />
            <div className="relative mx-auto max-w-6xl">
              <div className="rounded-[32px] border border-white/10 bg-[#090f18]/90 p-10 shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-14 lg:p-20">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                  AUTHOR PROFILE
                </p>
                <h1 className="text-[clamp(2.75rem,5vw,5rem)] font-semibold leading-[0.95] text-white">
                  Vertexia Team
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Vertexia Team consists of web developers, SEO specialists, UI/UX designers, and digital experts dedicated to helping businesses grow online with modern websites, measurable search visibility, and high-converting digital strategy.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link href="/contact" className="inline-flex max-w-fit items-center justify-center rounded-full bg-[#ff5a4e] px-8 py-4 text-base font-semibold text-white shadow-[0_20px_60px_rgba(255,90,78,0.25)] transition hover:bg-[#ff6f58]">
                    Work with Vertexia Team
                  </Link>
                  <Link href="/blogs" className="inline-flex max-w-fit items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:border-white/20 hover:bg-white/10">
                    See all articles
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 bg-[#060a12] px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                  About Vertexia Team
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Experts in web development, SEO, and digital growth.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Our team blends technical engineering, search optimization, user-centered design, and performance strategy to build premium websites that convert visitors into customers. We focus on practical execution, transparent communication, and measurable results for businesses across industries.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-[#09101b] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                  Vertexia Expertise
                </p>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  From concept to launch, Vertexia Team delivers modern websites, SEO-ready content, and digital systems built for long-term growth.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {trustSignals.map((signal) => (
                    <div key={signal} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200">
                      {signal}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#05090f] px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                Expertise
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Areas where Vertexia Team delivers premium results.
              </h2>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {expertiseCards.map((label) => (
                  <div key={label} className="rounded-[24px] border border-white/10 bg-[#08101d] p-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-1">
                    <p className="text-sm uppercase tracking-[0.3em] text-emerald-400/85">Expertise</p>
                    <h3 className="mt-4 text-2xl font-semibold text-white">{label}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-300">
                      Practical work and deep experience that helps businesses get online faster while staying secure, fast, and easy to manage.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 bg-[#060b12] px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                  Editorial Process
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Every article is researched, reviewed, and updated for accuracy.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Vertexia Team follows a disciplined editorial process that keeps content practical, up to date, and aligned with the latest search engine and web development standards.
                </p>
                <ul className="mt-10 space-y-4 text-slate-300">
                  <li className="flex gap-3 text-base leading-8">
                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-black">1</span>
                    Research industry-specific strategy, user intent, and current best practices.
                  </li>
                  <li className="flex gap-3 text-base leading-8">
                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-black">2</span>
                    Review every draft for technical accuracy, readability, and web performance guidance.
                  </li>
                  <li className="flex gap-3 text-base leading-8">
                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-black">3</span>
                    Update content regularly to reflect changes in SEO, design, and digital marketing.
                  </li>
                </ul>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-[#07101b] p-10 shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
                <div className="rounded-3xl bg-[#0d1724] p-8 text-slate-200 shadow-inner shadow-white/5">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                    Trusted Author Standards
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-300">
                    As a digital agency author page, Vertexia Team is focused on practical advice, real project learnings, and content designed to help business owners make better decisions online.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#050a12] px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col gap-8 rounded-[32px] border border-white/10 bg-[#09121f] p-10 shadow-[0_30px_90px_rgba(0,0,0,0.22)] sm:p-12">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                    Latest Articles
                  </p>
                  <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Articles by Vertexia Team
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                    Find the latest digital marketing, website development, and SEO insights written by Vertexia Team.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {authorArticles.map((post) => (
                    <article key={post.href} className="overflow-hidden rounded-[28px] border border-white/10 bg-[#06101d] shadow-[0_30px_80px_rgba(0,0,0,0.28)] transition hover:-translate-y-1">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="p-8">
                        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                          <span>{post.tag}</span>
                          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-slate-500" />
                          <span>{post.date}</span>
                          <span>{post.readingTime}</span>
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold text-white">{post.title}</h3>
                        <p className="mt-4 text-base leading-7 text-slate-300">{post.excerpt}</p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="text-sm text-slate-400">
                            By{' '}
                            <Link href="/author/vertexia-team" className="font-semibold text-white transition hover:text-emerald-300">
                              Vertexia Team
                            </Link>
                          </div>
                          <Link href={post.href} className="inline-flex items-center gap-2 rounded-full bg-[#ff5a4e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff6f58]">
                            Read More →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="border-t border-white/10 bg-[#04080f] px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-[#07101a] p-10 shadow-[0_30px_90px_rgba(0,0,0,0.22)] sm:p-14">
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400/90">
                    Ready to work together?
                  </p>
                  <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Contact Vertexia Team for web development, SEO, or website maintenance.
                  </h2>
                  <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300">
                    Our team is ready to turn your digital goals into a high-performing website, better organic visibility, and measurable business growth.
                  </p>
                </div>
                <div className="flex items-center justify-start">
                  <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#ff5a4e] px-10 py-4 text-base font-semibold text-white shadow-[0_20px_60px_rgba(255,90,78,0.25)] transition hover:bg-[#ff6f58]">
                    Start a conversation
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <FooterLinksSection />
        </main>
      </PageTransition>
    </>
  );
}
