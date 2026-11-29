// Page-only layout for /car-lockout-service-orlando (upgrade in place, 2026-11-29).
// It follows components/FocusedRoadsidePage.tsx, which protected pages also use and which stays unchanged.
// The two images are already on the site with licence records (MIT job car-lockout-cost, image-license.md).
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import { site } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, businessId } from "@/lib/seo";
import {
  callDetails,
  dontForce,
  faqs,
  firstChecks,
  lockoutGuide,
  relatedLinks,
  sourceOrder,
  sources,
  whoToCall,
  type SourceKey,
} from "./content";

function SourceLine({ keys }: { keys: SourceKey[] }) {
  if (keys.length === 0) return null;
  return (
    <p className="mt-3 text-xs leading-5 text-white/48">
      Source:{" "}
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
    </p>
  );
}

export function LockoutGuidePage() {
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
    "@id": `${absoluteUrl(lockoutGuide.href)}#service`,
    name: lockoutGuide.title,
    serviceType: lockoutGuide.serviceType,
    description: lockoutGuide.description,
    url: absoluteUrl(lockoutGuide.href),
    provider: {
      "@id": businessId,
    },
    areaServed: {
      "@type": "Place",
      name: lockoutGuide.areaServed,
    },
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
    { name: "Locked keys in car", path: lockoutGuide.href },
  ]);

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
              {lockoutGuide.eyebrow}
            </div>
            <h1 className="mt-5 text-5xl font-black leading-tight text-white sm:text-6xl">
              {lockoutGuide.heading}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">{lockoutGuide.answer}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-primary" data-call-cta="lockout-guide-hero">
                <PhoneCall aria-hidden="true" size={18} />
                Call {site.phoneDisplay}
              </a>
              <a href="#who-to-call" className="btn btn-secondary">
                Who to call, case by case
              </a>
            </div>
          </div>

          <aside className="card bg-panel p-6">
            <figure>
              <Image
                src="/visuals/car-lockout-cost/hand-on-locked-car-door.webp"
                alt="A hand pulling the handle of a locked car door"
                width={1200}
                height={800}
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/56">
                Try every door and the trunk before you call.
              </figcaption>
            </figure>
            <p className="mt-6 text-sm font-black uppercase text-safety-yellow">
              Child, pet or vulnerable person inside?
            </p>
            <p className="mt-3 text-xl font-black leading-7 text-white">
              Call 911 first. A closed car heats up fast in Florida.
            </p>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-sm font-black uppercase text-white/48">Lockouts, 24 hours</p>
              <a
                href={site.phoneHref}
                className="mt-3 flex min-h-11 items-center gap-3 text-2xl font-black text-white"
                data-call-cta="lockout-guide-aside"
              >
                <PhoneCall aria-hidden="true" size={22} />
                {site.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-b border-white/10 bg-panel" aria-labelledby="first-heading">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <CheckCircle2 aria-hidden="true" size={16} />
              Before you call
            </div>
            <h2 id="first-heading" className="mt-5 text-4xl font-black text-white">
              Four checks to make first.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              The first check decides everything else. The rest can save you the call.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 lg:grid-cols-2">
            {firstChecks.map((check, index) => (
              <li key={check.title} className="card-solid p-6">
                <p className="text-xs font-black uppercase text-safety-yellow">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-black leading-7 text-white">{check.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/72">{check.text}</p>
                <SourceLine keys={check.sourceKeys} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="who-to-call"
        className="section bg-asphalt"
        aria-labelledby="who-heading"
      >
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <AlertTriangle aria-hidden="true" size={16} />
              Who to call
            </div>
            <h2 id="who-heading" className="mt-5 text-4xl font-black text-white">
              Who to call for a lockout in Orlando, case by case.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/66">
              What each organization says it does, read on {lockoutGuide.readOn}. Your own
              membership, policy or rental agreement is the final word.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 lg:grid-cols-2">
            {whoToCall.map((row) => (
              <li key={row.situation} className="card-solid p-6">
                <p className="text-xs font-black uppercase text-safety-yellow">If</p>
                <h3 className="mt-2 text-lg font-black leading-7 text-white">{row.situation}</h3>
                <p className="mt-4 flex gap-3 text-base font-black leading-7 text-white">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-route-green"
                    size={18}
                  />
                  <span>{row.action}</span>
                </p>
                <p className="mt-3 text-sm leading-6 text-white/68">{row.detail}</p>
                {row.link ? (
                  <Link
                    href={row.link.href}
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-black text-white underline decoration-white/30 underline-offset-2 hover:text-red-200"
                  >
                    {row.link.label}
                  </Link>
                ) : null}
                <SourceLine keys={row.sourceKeys} />
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <figure>
              <Image
                src="/visuals/car-lockout-cost/sunlit-car-interior.webp"
                alt="Sunlight across the dashboard and steering wheel inside a closed car"
                width={1200}
                height={800}
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/56">
                Sun on the dashboard of a closed car.
              </figcaption>
            </figure>
            <div className="rounded-md bg-white/6 p-6">
              <div className="eyebrow">
                <Thermometer aria-hidden="true" size={16} />
                Do not force it
              </div>
              <h3 className="mt-4 text-2xl font-black text-white">{dontForce.heading}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{dontForce.text}</p>
              <SourceLine keys={dontForce.sourceKeys} />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-white/10 bg-panel" aria-labelledby="call-heading">
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="eyebrow">
                <PhoneCall aria-hidden="true" size={16} />
                When you call RoadZone Plus
              </div>
              <h2 id="call-heading" className="mt-5 text-4xl font-black text-white">
                Five things to have ready.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/66">
                These details let the technician arrive prepared for your car and find you the
                first time.
              </p>
            </div>
            <figure>
              <Image
                src="/visuals/car-lockout-cost/car-key-with-remote-head.webp"
                alt="A hand holding out a car key with a black remote head and a metal blade"
                width={1200}
                height={800}
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/56">
                Say whether the key is locked inside or lost.
              </figcaption>
            </figure>
          </div>

          <dl className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {callDetails.map((item) => (
              <div key={item.label} className="card-solid p-6">
                <dt className="text-lg font-black text-white">{item.label}</dt>
                <dd className="mt-3 text-sm leading-6 text-white/68">{item.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-primary" data-call-cta="lockout-guide-ready">
              <PhoneCall aria-hidden="true" size={18} />
              Call {site.phoneDisplay}, 24 hours
            </a>
            <Link href="/services/auto-lockout" className="btn btn-secondary">
              Auto Lockout Service
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-road-black">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <MapPin aria-hidden="true" size={16} />
              Related help
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              RoadZone pages that connect to a lockout.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="card-solid group p-6 transition hover:-translate-y-1 hover:border-road-red/70"
              >
                <h3 className="text-xl font-black text-white">{link.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/64">{link.text}</p>
                <span className="mt-5 inline-flex text-sm font-black text-white group-hover:text-red-200">
                  View page
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-white/10 bg-panel">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="eyebrow">
              <ShieldCheck aria-hidden="true" size={16} />
              FAQ
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">Locked keys questions.</h2>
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
            Sources (read {lockoutGuide.readOn})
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
            <p className="text-sm font-black uppercase text-white/72">{lockoutGuide.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Still locked out? Call RoadZone Plus.
            </h2>
          </div>
          <a
            href={site.phoneHref}
            className="btn border border-white bg-white text-road-black hover:bg-white/90"
            data-call-cta="lockout-guide-footer"
          >
            <PhoneCall aria-hidden="true" size={20} />
            {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
