import type { Metadata } from "next";
import { EnvelopeSimple } from "@phosphor-icons/react/ssr";
import heroImage from "@/assets/images/about/campus.jpg";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { PolicyBlocks } from "@/components/legal/PolicyBlocks";
import { PolicyNavMobile, PolicyNavSidebar, type PolicyNavItem } from "@/components/legal/PolicyNav";
import { Icon } from "@/components/ui/Icon";
import { policyMeta, policySections } from "@/content/privacy";
import { routes } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BN Education Group GmbH collects, uses and protects the personal data of the families and children we work with, under the Swiss FADP and, where applicable, the EU GDPR.",
};

const nav: PolicyNavItem[] = policySections.map((s) => ({ id: s.id, title: s.title }));

const heroFacts = [
  { label: "Last updated", value: policyMeta.lastUpdated },
  { label: "Applies under", value: "Swiss FADP · EU GDPR where applicable" },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          crumbs={[{ label: "Home", href: routes.home }, { label: "Privacy Policy" }]}
          title={
            <>
              Privacy <em>Policy</em>
            </>
          }
          description="How BN Education Group collects, uses and protects the personal data of the families and children we work with."
          image={heroImage}
          aside={
            <dl className="flex flex-col gap-5 rounded-md border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
              {heroFacts.map((f) => (
                <div key={f.label}>
                  <dt className="text-caption font-semibold uppercase tracking-[0.12em] text-white/60">{f.label}</dt>
                  <dd className="mt-1 text-base font-semibold text-white">{f.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-caption font-semibold uppercase tracking-[0.12em] text-white/60">Data protection contact</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${policyMeta.email}`}
                    className="text-base font-semibold text-gold-500 underline-offset-4 hover:underline"
                  >
                    {policyMeta.email}
                  </a>
                </dd>
              </div>
            </dl>
          }
        />

        <div className="bg-white">
          <PolicyNavMobile items={nav} />

          <div className="container-page section-y grid gap-12 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[340px_minmax(0,920px)] xl:gap-20">
            <aside className="hidden lg:block">
              <div className="no-scrollbar sticky top-28 flex max-h-[calc(100vh-8rem)] flex-col gap-4 overflow-y-auto">
                <PolicyNavSidebar items={nav} />
                <div className="rounded-md border border-gold-300/70 p-6">
                  <p className="text-lg font-bold leading-snug text-ink-800">Questions about your data?</p>
                  <p className="mt-2 text-body-sm text-muted">Write to us and we’ll respond within 30 days.</p>
                  <a
                    href={`mailto:${policyMeta.email}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-700 underline-offset-4 hover:underline"
                  >
                    <Icon icon={EnvelopeSimple} size={16} />
                    {policyMeta.email}
                  </a>
                </div>
              </div>
            </aside>

            <article className="min-w-0 text-[17px] leading-[1.75] text-ink-800/80">
              {policySections.map((section, i) => (
                <section
                  key={section.id}
                  aria-labelledby={section.id}
                  className="border-t border-line pt-12 first:border-0 first:pt-0 [&+&]:mt-12"
                >
                  {/* Anchor target: lands just below the header (and the mobile section bar) */}
                  <h2
                    id={section.id}
                    className="scroll-mt-[84px] text-[clamp(1.625rem,1.4rem+0.8vw,2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-balance text-ink-800 lg:scroll-mt-6"
                  >
                    <span className="text-gold-700">{i + 1}.</span> {section.title}
                  </h2>
                  {section.titleNote && <p className="mt-2 text-lead font-medium text-subtle">{section.titleNote}</p>}
                  <PolicyBlocks blocks={section.blocks} />
                </section>
              ))}

              <p className="mt-14 border-t border-line pt-6 text-body-sm text-subtle">
                {policyMeta.company} · {policyMeta.address} · Last updated {policyMeta.lastUpdated}
              </p>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
