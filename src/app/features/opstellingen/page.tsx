import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { RelatedArticles } from "@/components/molecules/RelatedArticles";
import { Calendar, Users, ClipboardList, Dumbbell, ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";

export const metadata: Metadata = {
  title: "Opstelling app voor je voetbalteam — gratis",
  description:
    "De opstelling-app voor je voetbalteam: sleep beschikbare spelers op het veld, plan wissels met eerlijke speeltijd en bewaar elke wedstrijd. Gratis.",
  alternates: {
    canonical: "https://www.myteamplanner.nl/features/opstellingen",
  },
  openGraph: {
    title: "Opstelling app voor je voetbalteam — gratis",
    description: "Voetbalopstelling maken met drag & drop en direct delen met je team. Formaties voor 11, 8, 7 en 6 tegen 6.",
    url: "https://www.myteamplanner.nl/features/opstellingen",
    images: [{ url: "/api/og", width: 1200, height: 630 }],
  },
};

const solutions = [
  "Formaties voor 11, 8, 7 en 6 tegen 6 — volgens de KNVB-speelvormen voor de jeugd, ook voor G-teams",
  "Sleep spelers naar hun positie op het voetbalveld",
  "Plan wisselmomenten en zie automatisch hoeveel minuten elke speler speelt",
  "Eerlijke speeltijdverdeling over het seizoen — cruciaal bij jeugd en G-voetbal",
  "Spelers kunnen hun opstelling bekijken in de app",
];

const steps = [
  {
    step: "1",
    title: "Kies een formatie",
    description: "4-3-3 voor 11 tegen 11, 3-3-1 voor 8 tegen 8, 2-2-1 voor 6 tegen 6 — jij bepaalt.",
  },
  {
    step: "2",
    title: "Sleep spelers op het veld",
    description: "Drag & drop naar de juiste positie. Makkelijker dan een bierviltje.",
  },
  {
    step: "3",
    title: "Plan je wissels",
    description: "Stel wisselmomenten in en iedereen speelt eerlijk.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Opstelling maken met drag & drop",
  description: "Maak visuele voetbalopstellingen met drag & drop. Kies een formatie en plan wisselmomenten.",
  url: "https://www.myteamplanner.nl/features/opstellingen",
  isPartOf: { "@type": "WebSite", name: "MyTeamPlanner", url: "https://www.myteamplanner.nl" },
};

export default function OpstellingenPage() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 px-4 pb-16 pt-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 [&_nav]:text-white/60 [&_a]:hover:text-white [&_span]:last:text-white [&_svg]:text-white/30">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/#features" }, { label: "Opstellingen" }]} />
          </div>
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-white/10">
            <ClipboardList className="size-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Opstelling maken met drag &amp; drop
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Geen bierviltjes meer. Maak visuele opstellingen en plan wissels met automatische speeltijdverdeling.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900">Herkenbaar?</h2>
          <p className="mt-3 text-muted-foreground">
            De opstelling in je hoofd, op een bierviltje, of in de notities van je telefoon.
            Wissels bijhouden op gevoel. En na het seizoen geen idee wie hoeveel heeft gespeeld.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-neutral-900">
            Zo lost MyTeamPlanner dit op
          </h2>
          <ul className="mt-6 space-y-4">
            {solutions.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-success-600" />
                <span className="text-neutral-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-neutral-50 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-neutral-900">Hoe het werkt</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-3 font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free tools, no account */}
      <section className="bg-white px-4 pt-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-primary-50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-neutral-900">Eerst proberen zonder account?</h2>
          <p className="mt-2 text-sm text-neutral-700">
            Maak een opstelling of een eerlijk wisselschema in de gratis tools en deel het direct in de
            groepsapp.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/tools/opstelling"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-primary-600 px-5 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Opstelling maken
            </Link>
            <Link
              href="/tools/wisselschema"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-primary-700 bg-white px-5 text-sm font-semibold text-primary-700 hover:bg-primary-50"
            >
              Wisselschema maken
            </Link>
          </div>
        </div>
      </section>

      {/* Related features */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-neutral-900">Bekijk ook</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Link href="/features/wedstrijden" className="rounded-xl border border-neutral-100 bg-neutral-50 p-5 transition-shadow hover:shadow-md">
              <Calendar className="size-5 text-primary-600" />
              <h3 className="mt-2 text-sm font-semibold text-neutral-900">Wedstrijden</h3>
              <p className="mt-1 text-xs text-muted-foreground">Wedstrijden plannen en scores bijhouden</p>
            </Link>
            <Link href="/features/beschikbaarheid" className="rounded-xl border border-neutral-100 bg-neutral-50 p-5 transition-shadow hover:shadow-md">
              <Users className="size-5 text-primary-600" />
              <h3 className="mt-2 text-sm font-semibold text-neutral-900">Beschikbaarheid</h3>
              <p className="mt-1 text-xs text-muted-foreground">Spelers geven met een tik aan of ze er zijn</p>
            </Link>
            <Link href="/features/trainingen" className="rounded-xl border border-neutral-100 bg-neutral-50 p-5 transition-shadow hover:shadow-md">
              <Dumbbell className="size-5 text-primary-600" />
              <h3 className="mt-2 text-sm font-semibold text-neutral-900">Trainingen</h3>
              <p className="mt-1 text-xs text-muted-foreground">Kant-en-klare oefeningen en trainingsplannen</p>
            </Link>
          </div>
        </div>
      </section>

      <RelatedArticles
        posts={blogPosts.filter((post) => post.featureLink === "/features/opstellingen")}
      />

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-white">Probeer het gratis</h2>
          <p className="mt-3 text-white/80">In 2 minuten je team aangemaakt. Geen creditcard nodig.</p>
          <Link
            href="/register"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-8 text-base font-semibold text-primary-800 shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
          >
            Gratis starten
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
