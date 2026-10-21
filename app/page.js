import {
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  Globe,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Package,
  Phone,
  Pill,
  Play,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  Users,
  Wallet,
  Wrench,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import CardGlow from "@/components/CardGlow";
import DemoForm from "@/components/DemoForm";
import { products, site } from "@/lib/site";

const solutions = [
  { icon: Store, title: "Retail", text: "Multi-branch POS, barcode billing, stock control and customer loyalty for shops and chains." },
  { icon: Truck, title: "Distribution", text: "Orders, route sales, purchase cycles, credit limits and ledger for wholesalers and distributors." },
  { icon: Pill, title: "Medical", text: "Pharmacy and clinic management with batch and expiry tracking, supplier and patient records." },
  { icon: Wrench, title: "Utility & Services", text: "Custom workflows, invoicing and staff management for any service or utility business." },
];

const modules = [
  { icon: Boxes, title: "Inventory", text: "Real-time stock, low-stock alerts, multi-warehouse." },
  { icon: Receipt, title: "Sales", text: "Invoices, quotations, returns and credit notes." },
  { icon: Package, title: "Stock", text: "Transfers, adjustments, batches and valuation." },
  { icon: Truck, title: "Purchase", text: "Supplier orders, invoices, payables and returns." },
  { icon: ShoppingCart, title: "POS", text: "Fast checkout, receipts, shifts and cash drawer." },
  { icon: Calculator, title: "Accounts", text: "Ledger, receivables, payables and chart of accounts." },
  { icon: Users, title: "Employees & HR", text: "Attendance, payroll, roles and permissions." },
  { icon: BarChart3, title: "Reports", text: "Live dashboards and exportable business reports." },
];

const platforms = [
  { icon: Globe, title: "Web", text: "Cloud apps that work on any browser, anywhere." },
  { icon: Smartphone, title: "Mobile", text: "Android and iOS apps for owners and field staff." },
  { icon: Monitor, title: "Desktop", text: "Fast, offline-ready software for the counter." },
];

const why = [
  { icon: Zap, title: "Fast to launch", text: "Ready-made modules, customised to your business." },
  { icon: ShieldCheck, title: "Secure by design", text: "Role-based permissions and full audit logs." },
  { icon: Layers, title: "Grows with you", text: "Start small, add modules and branches anytime." },
  { icon: Headphones, title: "Local support", text: "Teams in Pakistan and the UK, in your time zone." },
];

const industries = ["Retail Stores", "Supermarkets", "Pharmacies", "Distributors", "Wholesalers", "Clinics", "Restaurants", "Garments", "Electronics", "Auto Parts", "Utility Services", "Warehouses"];

// Hero orbit: har node ek ring par angle (--a) par baithta hai
const orbit = [
  { inset: "0%", speed: "46s", dir: "normal", cdir: "reverse", cls: "", nodes: [[Store, 0], [Receipt, 90], [Boxes, 180], [Users, 270]] },
  { inset: "17%", speed: "34s", dir: "reverse", cdir: "normal", cls: "solid", nodes: [[Calculator, 30], [ShoppingCart, 150], [BarChart3, 270]] },
];

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24">
      <div className="bg-grid" />
      <div className="blob" style={{ width: 460, height: 460, background: "var(--teal)", top: -120, left: -120 }} />
      <div className="blob" style={{ width: 420, height: 420, background: "var(--cyan)", bottom: -140, right: -100, animationDelay: "-6s" }} />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <span className="eyebrow"><i /> Software solutions for modern business</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              One software to run your <span className="grad-text">entire business.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              Reno Technologies builds web, mobile and desktop software for retail, distribution and medical
              businesses: inventory, sales, purchase, POS, accounts and HR, all connected.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-4">
            <a href="#demo" className="btn btn-primary">Book a Demo <ArrowRight size={18} /></a>
            <a href="#products" className="btn btn-ghost"><Play size={16} /> See our software</a>
          </Reveal>
          <Reveal delay={0.4} className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[[8, "+", "Core modules"], [3, "", "Platforms"], [2, "", "Countries"]].map(([n, s, l]) => (
              <div key={l}>
                <div className="font-display text-4xl font-bold text-[var(--teal-2)]"><Counter to={n} suffix={s} /></div>
                <div className="mt-1 text-sm text-[var(--muted)]">{l}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="orbit-wrap">
            {orbit.map((r, i) => (
              <div key={i} className={`ring ${r.cls}`} style={{ "--i": r.inset, "--s": r.speed, "--dir": r.dir, "--cdir": r.cdir }}>
                {r.nodes.map(([Icon, a], j) => (
                  <div key={j} className="slot" style={{ "--a": `${a}deg` }}>
                    <div className="node" style={{ "--s": r.speed, "--cdir": r.cdir }}>
                      <span><Icon size={22} /></span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div className="ring" style={{ "--i": "30%", "--s": "20s", borderColor: "rgba(0,211,189,.5)" }} />
            <div className="pulse-ring" />
            <div className="pulse-ring" style={{ "--d": "1.2s" }} />
            <div className="pulse-ring" style={{ "--d": "2.4s" }} />
            <div className="core">
              <span className="font-display text-5xl font-bold text-[#031512]">R</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Heading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <Reveal><span className="eyebrow"><i /> {eyebrow}</span></Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.2}>
          <p className="mt-4 text-[var(--muted)]">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

function Mockup({ image, mobile }) {
  if (image) {
    return (
      <div className="shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" />
      </div>
    );
  }
  if (mobile) {
    return (
      <div className="shot grid place-items-center">
        <div className="phone float">
          <b /><b /><b /><b />
          <div className="mock"><div className="main" style={{ padding: 0 }}><div className="chart" style={{ height: 60 }}>
            {[40, 70, 55, 90, 65].map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 0.2}s` }} />)}
          </div></div></div>
        </div>
      </div>
    );
  }
  return (
    <div className="shot">
      <div className="mock">
        <div className="side"><b /><b /><b /><b /><b /><b /></div>
        <div className="main">
          <div className="kpis"><b /><b /><b /><b /></div>
          <div className="chart">
            {[35, 60, 45, 80, 55, 90, 70, 100, 65].map((h, i) => (
              <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Social({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Industries marquee */}
        <div className="border-y border-[var(--line)] bg-[var(--bg-2)] py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div key={k} className="marquee-track" aria-hidden={k === 1}>
                {industries.map((t) => (
                  <span key={t} className="chip"><i className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-2)]" />{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Solutions */}
        <section id="solutions" className="section">
          <div className="container-x">
            <Heading
              eyebrow="Solutions"
              title={<>Built for <span className="grad-text">your industry</span></>}
              text="Retail, distribution, medical or utility, we shape our software around how your business actually works."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {solutions.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.1}>
                  <CardGlow className="h-full">
                    <div className="icon-box"><Icon size={24} /></div>
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
                  </CardGlow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Modules */}
        <section id="modules" className="section bg-[var(--bg-2)]">
          <div className="container-x">
            <Heading
              eyebrow="Modules"
              title={<>Everything in <span className="grad-text">one system</span></>}
              text="Pick the modules you need today. Add more whenever your business grows."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {modules.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={(i % 4) * 0.08}>
                  <CardGlow className="h-full !p-6">
                    <div className="icon-box"><Icon size={22} /></div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{text}</p>
                  </CardGlow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section id="platforms" className="section overflow-hidden">
          <div className="container-x grid items-center gap-16 lg:grid-cols-2">
            <div>
              <Reveal><span className="eyebrow"><i /> Platforms</span></Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                  Web, mobile and desktop. <span className="grad-text">All connected.</span>
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-4">
                {platforms.map(({ icon: Icon, title, text }, i) => (
                  <Reveal key={title} delay={0.15 + i * 0.1}>
                    <div className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                      <div className="icon-box !mb-0 shrink-0"><Icon size={22} /></div>
                      <div>
                        <h3 className="font-display font-bold">{title}</h3>
                        <p className="text-sm text-[var(--muted)]">{text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.2}>
              <div className="plat-ring">
                <div className="conic" />
                <div className="ring solid" style={{ "--i": "22%", "--s": "28s" }}>
                  {[[Globe, 0], [Smartphone, 120], [Monitor, 240]].map(([Icon, a], j) => (
                    <div key={j} className="slot" style={{ "--a": `${a}deg` }}>
                      <div className="node" style={{ "--s": "28s" }}><span><Icon size={22} /></span></div>
                    </div>
                  ))}
                </div>
                <div className="core" style={{ inset: "36%" }}>
                  <span className="font-display text-4xl font-bold text-[#031512]">R</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="section bg-[var(--bg-2)]">
          <div className="container-x">
            <Heading
              eyebrow="Our software"
              title={<>See it <span className="grad-text">in action</span></>}
              text="Explore our products. Open the live demo or view the mobile app prototype."
            />
            <div className="grid gap-8 lg:grid-cols-2">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.15}>
                  <CardGlow className="flex h-full flex-col gap-5">
                    <Mockup image={p.image} mobile={p.id === "mobile"} />
                    <div className="flex items-center gap-3">
                      <span className="eyebrow !py-1">{p.badge}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                      <p className="mt-2 text-[var(--muted)]">{p.text}</p>
                    </div>
                    <ul className="grid grid-cols-2 gap-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-[var(--text)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--teal-2)]" />{f}
                        </li>
                      ))}
                    </ul>
                    {p.hint && <p className="rounded-xl bg-[rgba(0,211,189,0.08)] p-3 text-xs text-[var(--muted)]">{p.hint}</p>}
                    <div className="mt-auto">
                      <a
                        href={p.link || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={!p.link}
                        className="btn btn-primary"
                      >
                        {p.link ? p.linkLabel : "Prototype coming soon"} <ArrowRight size={18} />
                      </a>
                    </div>
                  </CardGlow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="section">
          <div className="container-x">
            <Heading eyebrow="Why Reno" title={<>Software that <span className="grad-text">just works</span></>} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.1}>
                  <CardGlow className="h-full text-center">
                    <div className="icon-box mx-auto"><Icon size={24} /></div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
                  </CardGlow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Offices */}
        <section id="offices" className="section bg-[var(--bg-2)]">
          <div className="container-x">
            <Heading
              eyebrow="Offices"
              title={<>Two countries. <span className="grad-text">One team.</span></>}
              text="Serving businesses in Pakistan and the United Kingdom."
            />
            <div className="grid gap-8 md:grid-cols-2">
              {site.offices.map((o, i) => (
                <Reveal key={o.city} delay={i * 0.15}>
                  <CardGlow className="h-full">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="icon-box !mb-0"><MapPin size={24} /></div>
                      <span className="eyebrow !py-1">{o.flag}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold">{o.city}</h3>
                    <p className="text-[var(--muted)]">{o.country}</p>
                    <div className="mt-5 grid gap-3 text-sm">
                      <p className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-[var(--teal-2)]" />{o.address}</p>
                      <p className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-[var(--teal-2)]" />{o.phone}</p>
                      <p className="flex gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-[var(--teal-2)]" />
                        <a href={`mailto:${site.email}`} className="break-all hover:text-[var(--teal-2)]">{site.email}</a>
                      </p>
                    </div>
                    <a href={o.map} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
                      Get directions <ArrowRight size={16} />
                    </a>
                  </CardGlow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Demo */}
        <section id="demo" className="section relative overflow-hidden">
          <div className="blob" style={{ width: 420, height: 420, background: "var(--teal)", right: -140, top: 40 }} />
          <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Reveal><span className="eyebrow"><i /> Free demo</span></Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                  Visit the demo or <span className="grad-text">book an appointment</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-5 text-[var(--muted)]">
                  Tell us about your business and we will show you how Reno software fits. Online or in person,
                  in Rawalpindi or Birmingham.
                </p>
              </Reveal>
              <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-4">
                <a href={products[0].link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Play size={16} /> Try live demo
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-ghost"><Mail size={16} /> Email us</a>
              </Reveal>
            </div>
            <Reveal delay={0.2}><DemoForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--bg-2)] py-12">
        <div className="container-x flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="logo-mark font-display">R</span>
            <div>
              <div className="font-display font-bold">Reno Technologies</div>
              <div className="text-xs text-[var(--muted)]">Rawalpindi, Pakistan · Birmingham, UK</div>
            </div>
          </div>
          <div className="flex gap-3">
            <Social href={site.social.facebook} label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.6v3.3h2.8V22h3.1z" /></svg>
            </Social>
            <Social href={site.social.instagram} label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </Social>
            <Social href={site.social.whatsapp} label="WhatsApp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.3z" /></svg>
            </Social>
          </div>
          <p className="text-xs text-[var(--muted)]">© 2026 Reno Technologies. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
