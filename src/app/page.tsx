import { ContactForm } from "@/components/ContactForm";
import { CostCalculator } from "@/components/CostCalculator";
import { Demo } from "@/components/Demo";
import { site } from "@/config/site";
import { faqs, services, steps } from "@/data/content";
import { defaultMessage, whatsappLink } from "@/lib/links";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#about", label: "About" },
  { href: "#questions", label: "Questions" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-petrol text-white">
        <div className="wrap flex min-h-16 items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 items-center gap-3 font-semibold">
            <img src={site.portrait} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden gap-7 md:flex">
            {nav.map((n) => <a key={n.href} href={n.href} className="inline-flex min-h-11 items-center hover:underline underline-offset-4">{n.label}</a>)}
          </nav>
          <a href="#contact" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-petrol">Contact</a>
        </div>
      </header>

      <main id="top">
        <section className="bg-petrol text-white">
          <div className="wrap grid gap-12 pt-10 pb-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pt-12 lg:pb-24">
            <div>
              <h1 className="text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.03] font-bold tracking-[-0.03em] text-balance">AI that answers your customers and clears your admin</h1>
              <p className="mt-6 max-w-[46ch] text-lg text-[#d3e6e9]">I&apos;m Zahid, an AI engineer. I build assistants and automations for small businesses, connected to the tools you already use.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(defaultMessage)} className="btn bg-coral text-[#1c0d08]">Message me on WhatsApp</a>
                <a href="#services" className="btn border border-white/50">See what I build</a>
              </div>
            </div>
            <div>
              <Demo />
              <p className="mt-3 text-sm text-[#d3e6e9]">A scripted sample with invented businesses. Yours would answer from your own information.</p>
            </div>
          </div>
        </section>

        <section id="services" className="wrap py-20 lg:py-28">
          <h2 className="heading max-w-[18ch]">Which of these is slowing you down?</h2>
          <ul className="mt-10 border-t-2 border-ink">
            {services.map((s) => (
              <li key={s.name} className="grid gap-x-12 gap-y-3 border-b border-rule py-7 md:grid-cols-[1fr_1.2fr]">
                <h3 className="text-2xl leading-tight font-semibold tracking-tight text-balance lg:text-[1.75rem]">{s.problem}</h3>
                <div>
                  <p className="text-lg font-semibold">{s.name}</p>
                  <p className="mt-1 max-w-[58ch] text-soft">{s.detail}</p>
                  <a href={whatsappLink(`Hi Zahid, I'd like to ask about: ${s.name}. `)} aria-label={`Ask about ${s.name} on WhatsApp`} className="inline-flex min-h-11 items-center font-semibold underline decoration-coral decoration-2 underline-offset-4">Ask about this</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-mist">
          <div className="wrap py-20 lg:py-24"><CostCalculator /></div>
        </section>

        <section id="process" className="wrap py-20 lg:py-28">
          <h2 className="heading">From first message to working system</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-petrol-line pt-4">
                <h3 className="text-xl font-semibold">{i + 1}. {s.title}</h3>
                <p className="mt-2 text-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="bg-petrol text-white">
          <div className="wrap grid items-end gap-10 pt-14 md:grid-cols-[0.8fr_1fr] md:gap-16 lg:pt-20">
            <div className="order-1 pb-14 md:order-2 lg:pb-20">
              <h2 className="heading">You work directly with me</h2>
              <div className="mt-5 max-w-[56ch] space-y-4 text-lg text-[#d3e6e9]">
                <p>I&apos;m Zahid Ramzan, based in {site.location}, working remotely with businesses anywhere. There&apos;s no account manager in between: the person you talk to is the person who builds it.</p>
                <p>I handle the whole job: the AI, the database, the screens your team uses, and putting it online. My background is machine learning, language AI and computer vision, and I&apos;m studying for a BS in Software Engineering at The Islamia University of Bahawalpur.</p>
                <p>If a simple spreadsheet formula would solve your problem, I&apos;ll tell you that instead.</p>
              </div>
              <a href={site.linkedin} target="_blank" rel="noopener" className="btn mt-7 border border-white/50">Connect on LinkedIn</a>
            </div>
            <img src={site.portrait} alt="Zahid Ramzan in a navy suit" width={800} height={800} loading="lazy" className="order-2 aspect-square w-full max-w-md justify-self-center rounded-t-[2rem] object-cover md:order-1" />
          </div>
        </section>

        <section id="questions" className="wrap grid gap-8 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:py-28">
          <h2 className="heading">Before you message me</h2>
          <div className="border-t-2 border-ink">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-b border-rule">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[65ch] pb-6 text-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-mist">
          <div className="wrap grid gap-10 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
            <div>
              <h2 className="heading">Tell me the task you want off your desk</h2>
              <p className="mt-5 max-w-[46ch] text-lg">One or two sentences is enough. I&apos;ll reply with questions, or tell you honestly if AI isn&apos;t the right fix.</p>
              <dl className="mt-8 space-y-4">
                <div><dt className="text-soft">WhatsApp</dt><dd><a className="text-lg font-semibold underline-offset-4 hover:underline" href={whatsappLink(defaultMessage)}>{site.phone}</a></dd></div>
                <div><dt className="text-soft">Email</dt><dd><a className="text-lg font-semibold break-all underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-petrol text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
          <p>© 2026 {site.name}, {site.role}</p>
          <div className="flex gap-6">
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
