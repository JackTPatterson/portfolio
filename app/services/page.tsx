import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata: Metadata = {
  title: "AI Voice Agents, Custom Apps & Shopify Systems | JPX Software",
  description:
    "JPX Software in St. James, Long Island builds AI voice agents, customer follow-up, and custom apps and Shopify systems for DTC brands.",
  alternates: {
    canonical: "/services",
  },
}

const CONTACT = "jack.patterson@jpxsoftware.studio"
const CALL_LINK = `mailto:${CONTACT}?subject=${encodeURIComponent("15-minute call with JPX Software")}`

type Service = {
  name: string
  price: string
  cadence: string
  setup: string
  description: string
  included: string[]
}

const voiceServices: Service[] = [
  {
    name: "Off-Hours AI Receptionist",
    price: "$197",
    cadence: "/mo",
    setup: "No setup fee",
    description:
      "AI phone coverage for nights, weekends, and holidays. Your own staff still answer during open hours. You can upgrade to full 24/7 coverage later with no rebuild.",
    included: ["Custom AI voice agent", "After-hours call coverage", "Call-summary logging"],
  },
  {
    name: "AI Receptionist",
    price: "$397",
    cadence: "/mo",
    setup: "No setup fee",
    description:
      "A 24/7 AI phone receptionist that answers calls, books, reschedules, and cancels on the calendar, and logs every call. Includes about 1,000 call-minutes per month.",
    included: [
      "Custom AI voice agent",
      "Appointment booking plus reschedule and cancel",
      "Call-summary logging",
      "After-hours fallback",
    ],
  },
  {
    name: "AI Receptionist SMS Reminders",
    price: "+$49",
    cadence: "/mo",
    setup: "Add-on, no setup fee",
    description:
      "Appointment reminders and confirmations by text for AI Receptionist clients. A confirmation goes out on booking, and a reminder goes out before each upcoming appointment.",
    included: ["Booking confirmation text", "Pre-appointment reminder text"],
  },
]

const shopifyOfferings = [
  {
    name: "Drop-day mobile apps",
    description:
      "An iOS and Android app connected to your existing Shopify store. It covers drop countdowns, early access for your core customers, restock alerts by size, and push notifications the moment a release goes live.",
  },
  {
    name: "ChatGPT ads and listings",
    description:
      "ChatGPT now shows shoppers products and ads. We get your Shopify catalog into it cleanly, make sure OpenAI's crawlers can read your store, set up conversion tracking, and run a capped test so you can see what it brings in before you spend more.",
  },
  {
    name: "App rescue and reliability",
    description:
      "Already have an app that struggles on drop day or Black Friday? We find where checkout, wishlists, and cart sync break under load, and we fix them before your next launch.",
  },
  {
    name: "Customer experience systems",
    description:
      "Order tracking customers can check themselves, alerts for stuck shipments, and restock requests captured as data you can reorder from. These are the systems that cut \"where's my order?\" email.",
  },
  {
    name: "Team, club, and event ordering",
    description:
      "Saved rosters and one-click reorders for teams and clubs, plus merch pre-orders with pickup at the venue, built on top of the custom ordering you already run.",
  },
]

const steps = [
  {
    label: "01",
    name: "Teardown",
    description:
      "A short, fixed-scope review of your store, app, and reviews. You get a written plan covering what is breaking, what it is costing you, and what to build first.",
  },
  {
    label: "02",
    name: "Build the first version",
    description:
      "One focused release built on your existing store and tools, not a rebuild. You see working software early and give feedback every week.",
  },
  {
    label: "03",
    name: "Support and iterate",
    description:
      "After launch we keep it fast and stable through your drops and holiday peaks, and grow it based on what your customers actually use.",
  },
]

export default function ServicesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16 sm:py-24 space-y-16">
      <nav className="flex items-center justify-between gap-4 text-sm">
        <Link href="/" className="py-2 tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300">
          JPX SOFTWARE
        </Link>
        <Link href="/" className="py-2 text-foreground hover:text-muted-foreground transition-colors duration-300">
          Home
        </Link>
      </nav>

      <section className="space-y-6">
        <div className="text-xs tracking-wider text-muted-foreground">JPX SOFTWARE / SERVICES</div>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight">
          AI voice agents, customer reactivation, and custom apps for DTC brands.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
          JPX Software is a founder-led studio in St. James, Long Island. We build AI voice agents
          for local businesses, follow-up that brings customers back after a missed call or a
          finished job, and custom apps and Shopify systems for direct-to-consumer brands that have
          outgrown plug-ins.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          There are no long-term contracts, and you can cancel anytime. Start with a low-risk win,
          then upgrade once the first system is paying for itself. Every build is meant to connect
          to the phone line, calendar, or Shopify store you already run.
        </p>
        <Link
          href={CALL_LINK}
          className="group inline-flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
        >
          <span className="text-base sm:text-lg">Book a 15-minute call</span>
          <ArrowUpRight size={16} className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </Link>
      </section>

      <section className="space-y-6 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">LONG ISLAND AI VOICE AGENTS</div>
        <h2 className="text-2xl sm:text-3xl font-light tracking-tight">
          Phone coverage for nights, weekends, and holidays.
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          Local businesses on Long Island miss calls when the shop is closed or the team is already
          on a job. JPX Software builds custom AI voice agents that answer those calls, capture the
          details, and keep the calendar moving. Your staff can still pick up during open hours.
          After-hours coverage sits on top of the line you already have.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          The Off-Hours AI Receptionist covers nights, weekends, and holidays, then upgrades to full
          24/7 coverage later with no rebuild. The full AI Receptionist answers around the clock,
          books, reschedules, and cancels appointments, and logs every call. An optional SMS add-on
          sends a booking confirmation and a reminder before each upcoming appointment. Plans are
          month to month, with no setup fee.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {voiceServices.map((svc) => (
            <div
              key={svc.name}
              className="space-y-4 p-6 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors duration-300"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-medium">{svc.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-light tracking-tight">{svc.price}</span>
                  <span className="text-muted-foreground text-sm">{svc.cadence}</span>
                </div>
                <div className="text-xs text-muted-foreground">{svc.setup}, cancel anytime</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{svc.description}</p>
              <ul className="space-y-1.5">
                {svc.included.map((item) => (
                  <li key={item} className="text-sm flex items-start gap-2">
                    <span className="text-muted-foreground">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">CUSTOMER REACTIVATION</div>
        <h2 className="text-2xl sm:text-3xl font-light tracking-tight">
          Bring the conversation back after a missed call or a finished job.
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          Customer reactivation at JPX Software is practical follow-up. Missed-call recovery is part
          of the agency work we already offer alongside AI receptionists. When a caller does not
          reach a person, the goal is to recover that conversation instead of leaving it in
          voicemail. The same idea applies after the work is done. A finished job should not be the
          last time the customer hears from you.
        </p>
        <div className="p-6 border border-border rounded-lg space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-medium">Google Review Agent</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-light tracking-tight">$147</span>
              <span className="text-muted-foreground text-sm">/mo</span>
            </div>
            <div className="text-xs text-muted-foreground">No setup fee, cancel anytime</div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Automatically texts a customer asking for a Google review after their job is done and
            paid, never before. The request is triggered by your own job-done webhook, so the
            follow-up goes out after payment, not while the work is still open.
          </p>
          <ul className="space-y-1.5">
            <li className="text-sm flex items-start gap-2">
              <span className="text-muted-foreground">+</span>
              <span>Automated review-request SMS</span>
            </li>
            <li className="text-sm flex items-start gap-2">
              <span className="text-muted-foreground">+</span>
              <span>Triggered by your own job-done webhook</span>
            </li>
          </ul>
        </div>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          For Shopify brands, reactivation also shows up in the store experience. Restock alerts by
          size tell a shopper when the item they wanted is back. Early access for core customers
          gives returning buyers a first look at a drop. Push notifications go out the moment a
          release goes live. Those tools bring people who already buy from you back to the store
          they know, without asking your team to send every message by hand.
        </p>
      </section>

      <section className="space-y-6 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">CUSTOM APPS AND DTC SHOPIFY BUILDS</div>
        <h2 className="text-2xl sm:text-3xl font-light tracking-tight">
          Mobile apps and systems for Shopify brands that have outgrown plug-ins.
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          JPX Software builds mobile apps, drop and restock experiences, and the systems behind them
          for direct-to-consumer brands. The work connects to the Shopify store you already run. We
          start with one focused release, not a rebuild, so you can see working software early and
          give feedback every week.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {shopifyOfferings.map((offering, index) => (
            <div
              key={offering.name}
              className={`space-y-3 p-6 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors duration-300${
                shopifyOfferings.length % 2 === 1 && index === shopifyOfferings.length - 1
                  ? " sm:col-span-2"
                  : ""
              }`}
            >
              <h3 className="text-lg font-medium">{offering.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{offering.description}</p>
            </div>
          ))}
        </div>
        <div className="p-6 border border-border rounded-lg space-y-2">
          <h3 className="text-lg font-medium">Website design and hosting</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            High-performance, hand-built websites with local-business SEO and lead-capture forms,
            deployed on the Vercel static edge. Custom quote based on scope.
          </p>
        </div>
      </section>

      <section className="space-y-6 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">HOW WE WORK</div>
        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.label} className="grid grid-cols-[3rem_1fr] gap-4">
              <div className="text-sm text-muted-foreground tabular-nums pt-0.5">{step.label}</div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium">{step.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">WHO YOU WORK WITH</div>
        <p className="text-base leading-relaxed max-w-2xl">
          JPX is founder-led. You work directly with the engineer building your product, with no
          account managers and no handoffs.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Jack Patterson, founder. He has built enterprise software used by major companies,
          including the software behind a patent-pending system. The studio is based at 116 Astor
          Avenue, St. James, NY 11780, on Long Island.
        </p>
      </section>

      <section className="space-y-4 border-t border-border pt-12">
        <div className="text-xs tracking-wider text-muted-foreground">GET STARTED</div>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Tell us which calls you are missing, what follow-up is slipping, or what you wish your
          Shopify store could do. We will reply within one business day.
        </p>
        <Link
          href={`mailto:${CONTACT}`}
          className="group inline-flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
        >
          <span className="text-base sm:text-lg">{CONTACT}</span>
          <ArrowUpRight size={16} className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </Link>
      </section>

      <footer className="border-t border-border pt-8 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 sm:justify-between">
        <div>© {new Date().getFullYear()} JPX Software Inc.</div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
          <Link href="/" className="hover:text-foreground transition-colors duration-300">
            Home
          </Link>
          <div>116 Astor Avenue, St. James, NY 11780</div>
        </div>
      </footer>
    </div>
  )
}
