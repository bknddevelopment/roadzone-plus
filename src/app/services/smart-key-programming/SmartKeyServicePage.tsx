// Page-only layout for /services/smart-key-programming (upgrade in place, 2026-11-28).
// It follows app/services/[slug]/page.tsx, which the other service pages keep using unchanged.
// The three images are already on the site with licence records (MIT job
// smart-key-upgrade-2026-11-28, image-license.md).
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  KeyRound,
  MapPin,
  PhoneCall,
  Route,
  ShieldCheck,
} from "lucide-react";
import { areas, services, site } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, businessId, cityAreaSchema } from "@/lib/seo";
import {
  decisionFactors,
  faqs,
  haveReady,
  makerRules,
  notProgramming,
  process,
  smartKeyPage,
  sourceOrder,
  sources,
  type SourceKey,
} from "./content";

const priorityAreaSlugs = ["orlando", "kissimmee", "lake-buena-vista"];

// The service list and signs stay in src/data/site.ts, the same wording the page carried before.
const serviceEntry = services.find((service) => service.slug === smartKeyPage.slug);
const includes = serviceEntry?.includes ?? [];
const signs = serviceEntry?.signs ?? [];

function SourceLinks({ keys }: { keys: readonly SourceKey[] }) {
  return (
    <>
      {keys.map((key, index) => (
        <span key={key}>
          {index > 0 ? "; " : null}
          <a
            href={sources[key].href}
            className="underline decoration-white/30 underline-offset-2 hover:text-white"
            rel="noopener noreferrer"
            target="_blank"
          >
            {sources[key].name}
          </a>
        </span>
      ))}
    </>
  );
}

export function SmartKeyServicePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(smartKeyPage.href)}#service`,
    name: smartKeyPage.name,
    alternateName: [...smartKeyPage.alternateName],
    serviceType: smartKeyPage.serviceType,
    description: smartKeyPage.description,
    url: absoluteUrl(smartKeyPage.href),
    provider: {
      "@id": businessId,
    },
    areaServed: cityAreaSchema(areas),
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "customer service",
      },
    },
  };

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: smartKeyPage.name, path: smartKeyPage.href },
  ]);

  const priorityAreas = priorityAreaSlugs
    .map((areaSlug) => areas.find((area) => area.slug === areaSlug))
    .filter((area): area is (typeof areas)[number] => Boolean(area));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, serviceSchema, breadcrumbs]),
        }}
      />

      <section className="section border-b border-white/10 bg-road-black">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_0.65fr] lg:items-center">
          <div>
            <div className="eyebrow">
              <KeyRound aria-hidden="true" size={16} />
              {smartKeyPage.eyebrow}
            </div>
            <h1 className="mt-5 text-5xl font-black leading-tight text-white sm:text-6xl">
              {smartKeyPage.heading}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">{smartKeyPage.answer}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-primary" data-call-cta="service-hero">
                <PhoneCall aria-hidden="true" size={18} />
                Call {site.phoneDisplay}
              </a>
              <a href="#by-maker" className="btn btn-secondary">
                What your maker allows
              </a>
            </div>
          </div>

          <aside className="card bg-panel p-6">
            <figure>
              <Image
                src="/visuals/car-key-cost/flip-key-with-remote.webp"
                alt="A black flip key with lock, unlock and trunk buttons and its metal blade folded out"
                width={1200}
                height={799}
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/56">
                A flip key with remote buttons. Whether a key like this can be programmed where the
                car is parked depends on the maker and on how many working keys you have.
              </figcaption>
            </figure>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-sm font-black uppercase text-white/48">Call direct, 24 hours</p>
              <a
                href={site.phoneHref}
                className="mt-3 flex min-h-12 items-center gap-3 text-2xl font-black text-white"
                data-call-cta="service-fit"
              >
                <PhoneCall aria-hidden="true" size={22} />
                {site.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-b border-white/10 bg-panel" aria-labelledby="decide-heading">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <Route aria-hidden="true" size={16} />
              Before anything is programmed
            </div>
            <h2 id="decide-heading" className="mt-5 text-4xl font-black text-white">
              Three questions that shape where a key fob can be programmed.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              The answers point you to your maker&apos;s own steps, a call to RoadZone Plus, or a
              dealer.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {decisionFactors.map((factor) => (
              <article key={factor.heading} className="card-solid p-6">
                <h3 className="text-2xl font-black text-white">{factor.heading}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{factor.intro}</p>
                <ul className="mt-5 grid gap-4">
                  {factor.points.map((point) => (
                    <li key={point.label} className="rounded-md bg-white/6 p-4">
                      <p className="text-sm font-black uppercase text-safety-yellow">{point.label}</p>
                      <p className="mt-2 text-sm leading-6 text-white/72">{point.text}</p>
                      <p className="mt-2 text-xs leading-5 text-white/48">
                        Source: <SourceLinks keys={point.sourceKeys} />
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-asphalt">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="card-solid p-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 aria-hidden="true" className="text-route-green" size={24} />
              <h2 className="text-3xl font-black text-white">What this includes</h2>
            </div>
            <div className="mt-6 grid gap-3">
              {includes.map((item) => (
                <div key={item} className="flex gap-3 rounded-md bg-white/6 p-4">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-route-green" size={18} />
                  <p className="text-sm leading-6 text-white/70">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-solid p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle aria-hidden="true" className="text-safety-yellow" size={24} />
              <h2 className="text-3xl font-black text-white">When to call</h2>
            </div>
            <div className="mt-6 grid gap-3">
              {signs.map((item) => (
                <div key={item} className="flex gap-3 rounded-md bg-white/6 p-4">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 shrink-0 text-safety-yellow" size={18} />
                  <p className="text-sm leading-6 text-white/70">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="by-maker"
        className="section border-b border-white/10 bg-road-black"
        aria-labelledby="maker-heading"
      >
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <CheckCircle2 aria-hidden="true" size={16} />
              From the makers&apos; own manuals and support pages
            </div>
            <h2 id="maker-heading" className="mt-5 text-4xl font-black text-white">
              Adding or replacing a key, maker by maker.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              What these six makers publish about adding or replacing a key, read on{" "}
              {smartKeyPage.readOn}. These are summaries, not complete instructions: your own
              owner&apos;s manual has the full steps for your model and year.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 lg:grid-cols-2">
            {makerRules.map((maker) => (
              <li key={maker.maker} className="card-solid p-6">
                <p className="text-xs font-black uppercase text-safety-yellow">{maker.maker}</p>
                <h3 className="mt-2 text-lg font-black leading-7 text-white">{maker.rule}</h3>
                <ul className="mt-4 grid gap-2 text-sm leading-6 text-white/72">
                  {maker.facts.map((fact) => (
                    <li key={fact} className="flex gap-3">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-route-green"
                        size={16}
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-5 text-white/48">
                  Source: <SourceLinks keys={maker.sourceKeys} />
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-primary" data-call-cta="smartkey-makers">
              <PhoneCall aria-hidden="true" size={18} />
              Ask if your key is compatible: {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-asphalt" aria-labelledby="ready-heading">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="eyebrow">
              <ClipboardList aria-hidden="true" size={16} />
              Have this ready
            </div>
            <h2 id="ready-heading" className="mt-5 text-4xl font-black text-white">
              What to have with you before a key is programmed.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              Drawn from the maker pages and guides above. A dealer or locksmith may ask for more.
            </p>
            <ul className="mt-8 grid gap-3">
              {haveReady.map((row) => (
                <li key={row.item} className="card-solid flex gap-3 p-5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-route-green"
                    size={20}
                  />
                  <span>
                    <span className="block text-base font-black text-white">{row.item}</span>
                    <span className="mt-1 block text-sm leading-6 text-white/66">{row.why}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <figure>
            <Image
              src="/visuals/car-key-cost/remote-key-at-car-door.webp"
              alt="A hand holding a remote-head car key in the door lock of a white car"
              width={1600}
              height={1066}
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full rounded-md border border-white/10"
            />
            <figcaption className="mt-3 text-sm leading-6 text-white/56">
              A remote-head key in a door lock. Both 2025 Chevrolet Trax procedures include
              turning a transmitter&apos;s key in the driver&apos;s door lock.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section border-y border-white/10 bg-panel" aria-labelledby="how-heading">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <Route aria-hidden="true" size={16} />
              How it works
            </div>
            <h2 id="how-heading" className="mt-5 text-4xl font-black text-white">
              How a RoadZone Plus key programming call works.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              Smart key programming varies a lot between makes, models, model years, immobilizer
              systems and key types. That is why the call comes first.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {process.map((item, index) => (
              <li key={item.step} className="card-solid flex gap-4 p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-road-red text-base font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-black text-white">{item.step}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/66">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-primary" data-call-cta="service-call-prep">
              <PhoneCall aria-hidden="true" size={18} />
              Call about a key fob
            </a>
            <Link href="/services" className="btn btn-secondary">
              Compare all roadside services
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-road-black" aria-labelledby="not-programming-heading">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="eyebrow">
              <AlertTriangle aria-hidden="true" size={16} />
              Maybe it is not programming
            </div>
            <h2 id="not-programming-heading" className="mt-5 text-4xl font-black text-white">
              A fob that stops working often needs something simpler.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              A weak fob battery, a key locked inside, or a rental key each has its own fix. Check
              the page that matches before you pay for programming.
            </p>
            <figure className="mt-8">
              <Image
                src="/visuals/car-lockout-cost/car-key-with-remote-head.webp"
                alt="A hand holding out a car key with a black plastic head and a metal blade"
                width={1200}
                height={800}
                loading="lazy"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/56">
                A car key with a plastic head. Tell dispatch where yours is: in your hand, locked
                inside, or lost.
              </figcaption>
            </figure>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {notProgramming.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="card-solid group block p-5 transition hover:-translate-y-1 hover:border-road-red/70"
              >
                <h3 className="text-xl font-black text-white">{link.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">{link.text}</p>
                <span className="mt-5 inline-flex text-sm font-black text-white group-hover:text-red-200">
                  View page
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-white/10 bg-panel">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <MapPin aria-hidden="true" size={16} />
              Service areas
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Smart key help across Central Florida.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              RoadZone Plus serves Orlando, Ocoee, Pine Hills, Apopka, Altamonte Springs,
              University, Kissimmee, Celebration, Lake Buena Vista, Clermont, Winter Garden, Oviedo,
              Sanford, and nearby areas.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {priorityAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="card-solid group block p-5 transition hover:-translate-y-1 hover:border-road-red/70"
              >
                <p className="text-xs font-black uppercase text-route-green">Priority area</p>
                <h3 className="mt-3 text-xl font-black text-white">{area.name}, FL</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">{area.emphasis}</p>
                <span className="mt-5 inline-flex text-sm font-black text-white group-hover:text-red-200">
                  View {area.name} coverage
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {areas.slice(0, 12).map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="rounded-md border border-white/10 bg-black/28 p-4 text-sm font-bold text-white/74 hover:border-road-red/60 hover:text-white"
              >
                {area.name}, FL
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-asphalt">
        <div className="container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <DollarSign aria-hidden="true" size={16} />
              What it costs
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Wondering what a new key or programming costs in Orlando?
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              The car key replacement cost guide lists published price ranges by key type. The
              roadside cost guide covers typical roadside assistance cost in Orlando and the free
              options worth checking first. RoadZone Plus confirms your exact price on the call,
              with no membership.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/car-key-replacement-cost-orlando" className="btn btn-primary">
              Car Key Cost Guide
            </Link>
            <Link href="/roadside-assistance-cost-orlando" className="btn btn-secondary">
              Orlando Cost Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-road-black">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="eyebrow">
              <ShieldCheck aria-hidden="true" size={16} />
              FAQ
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">Key fob programming questions.</h2>
          </div>

          <div className="grid gap-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="card-solid p-6">
                <h3 className="text-xl font-black text-white">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/66">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container mt-10 border-t border-white/10 pt-6">
          <p className="text-xs font-black uppercase text-white/48">
            Sources (read {smartKeyPage.readOn})
          </p>
          <ol className="mt-3 grid gap-2 text-xs leading-5 text-white/56">
            {sourceOrder.map((key) => (
              <li key={key}>
                <a
                  href={sources[key].href}
                  className="underline decoration-white/30 underline-offset-2 hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {sources[key].name}
                </a>
                : {sources[key].note}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-road-red py-12 text-white">
        <div className="container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-white/72">Smart Keys</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Need a key fob programmed? Call RoadZone Plus.
            </h2>
          </div>
          <a
            href={site.phoneHref}
            className="btn border border-white bg-white text-road-black hover:bg-white/90"
            data-call-cta="service-final"
          >
            <PhoneCall aria-hidden="true" size={20} />
            {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
