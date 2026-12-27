import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ChevronDown, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { FacebookF, Instagram, LinkedinIn, Whatsapp } from "./BrandIcons";


const logo = { url: "/sky-orbits-logo.png" };
import { InquiryForm } from "./InquiryForm";

const serviceLinks = [
  ["Employee transport", "/services/employee"],
  ["Executive travel", "/services/executive"],
  ["Outstation journeys", "/services/outstation"],
  ["Events and group travel", "/services/events"],
  ["Shift-based routing", "/services/shift"],
  ["All services", "/services"],
] as [string, string][];

// TODO: replace with the company profile links
const socials = [["Instagram", "https://instagram.com", Instagram, "bg-[#E1306C]"], ["Facebook", "https://facebook.com", FacebookF, "bg-[#1877F2]"], ["LinkedIn", "https://linkedin.com", LinkedinIn, "bg-[#0A66C2]"]] as const;

const navLinks = [
  ["About", "/about"],
  ["Fleet", "/fleet"],
  ["Corporate", "/corporate-solutions"],
  ["Safety", "/safety"],
  ["Contact", "/contact"],
] as const;

const footerLinks = [
  ["About us", "/about"], ["Services", "/services"], ["Fleet", "/fleet"],
  ["Corporate solutions", "/corporate-solutions"], ["Safety", "/safety"], ["FAQs", "/faq"],
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [loadingScreen, setLoadingScreen] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadingScreen(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setCallbackOpen(true), 25000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <div className="bg-primary text-primary-foreground">
        <div className="site-container flex min-h-9 items-center justify-between gap-4 text-xs sm:text-sm">
          <span className="hidden sm:inline">Thoughtful corporate mobility, based in Hyderabad</span>
          <span className="sm:hidden">Corporate mobility · Hyderabad</span>
          <a className="inline-flex shrink-0 items-center gap-2 font-semibold" href="tel:+919989020777">
            <Phone size={13} aria-hidden="true" /> 99890 20777
          </a>
        </div>
      </div>
     <header className="glass-nav sticky top-0 z-40 border-b border-border/80">
  <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-1.5 lg:flex lg:justify-between">
    <Link to="/" aria-label="Sky Orbits LLP home" onClick={closeMenu} className="min-w-0 shrink-0">
      <img
        src={logo.url}
        alt="Sky Orbits LLP"
       className="h-16 w-auto max-w-[220px] object-contain sm:h-20 sm:max-w-[280px] dark:drop-shadow-[0_0_3px_white]"
      />
    </Link>

    <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
      <div className="relative">
        <button type="button" className="inline-flex items-center gap-1 py-3 text-sm font-medium text-foreground/80 transition hover:text-primary" aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>
          Services <ChevronDown size={15} aria-hidden="true" />
        </button>
        {servicesOpen && (
          <div className="absolute left-0 top-full z-50 min-w-56 rounded-2xl border border-border bg-popover p-2 shadow-xl">
            {serviceLinks.map(([label, to]) => (
              <Link key={label} to={to} onClick={() => setServicesOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm text-popover-foreground transition hover:bg-accent">{label}</Link>
            ))}
          </div>
        )}
      </div>
      {navLinks.map(([label, to]) => (
        <Link key={label} to={to} onClick={closeMenu} className="py-3 text-sm font-medium text-foreground/75 transition hover:text-primary">{label}</Link>
      ))}
    </nav>

    <div className="flex shrink-0 items-center justify-end gap-2">
      <button type="button" aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setDarkMode((mode) => !mode)} className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-primary">
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <Link to="/quote" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 sm:inline-flex">
        Get a quote <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-full border border-border text-foreground lg:hidden">
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>
  </div>

  {menuOpen && (
    <nav aria-label="Mobile navigation" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-border bg-background px-5 pb-5 pt-3 lg:hidden">
      <div className="mx-auto grid max-w-5xl gap-1">
        <button type="button" className="flex items-center justify-between rounded-xl px-3 py-3 text-left font-semibold" onClick={() => setServicesOpen((open) => !open)} aria-expanded={servicesOpen}>
          Services <ChevronDown size={16} />
        </button>
        {servicesOpen && serviceLinks.map(([label, to]) => (
          <Link key={label} to={to} onClick={closeMenu} className="rounded-xl bg-secondary/60 px-5 py-2.5 text-sm">{label}</Link>
        ))}
        {navLinks.map(([label, to]) => (
          <Link key={label} to={to} onClick={closeMenu} className="rounded-xl px-3 py-3 font-semibold transition hover:bg-accent">{label}</Link>
        ))}
        <Link to="/quote" onClick={closeMenu} className="mt-2 rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">Get a quote</Link>
      </div>
    </nav>
  )}
</header>

      <main id="main-content">{children}</main>

      {loadingScreen && <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-background transition-opacity"><div className="flex flex-col items-center"><div className="relative grid size-24 place-items-center"><span className="absolute inset-1 rounded-full border border-brand-blue/20" /><span className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-t-brand-orange" /><span className="absolute inset-3 animate-[spin_2.8s_linear_infinite_reverse] rounded-full border border-brand-blue/50" /><img src={logo.url} alt="" width="230" height="84" className="relative h-12 w-14 object-contain" /></div><p className="mt-3 text-xs font-semibold tracking-[0.12em] text-muted-foreground">SETTING YOUR JOURNEY IN MOTION</p></div></div>}

    <footer className="border-t-4 border-brand-orange bg-[#89b4f0] text-[#071333]">
  <div className="site-container flex flex-col items-start justify-between gap-3 border-b border-[#071333]/15 py-6 sm:flex-row sm:items-center">
    <p className="text-xl font-bold">Ready to plan your next journey?</p>
    <Link to="/quote" className="rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-[#071333]">Get a quote</Link>
  </div>

  <div className="site-container grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
    <div>
      <img src={logo.url} alt="Sky Orbits LLP" className="h-24 w-auto max-w-full object-contain sm:h-28" />
      <p className="mt-3 text-sm">The world moves with us.</p>
      <div className="mt-4 flex gap-3">
        {socials.map(([label, href, Icon, bg]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`grid size-11 place-items-center rounded-full text-white transition hover:-translate-y-1 ${bg}`}>
            <Icon />
          </a>
        ))}
      </div>
    </div>

    <div>
      <h2 className="mb-3 border-b-2 border-brand-orange pb-2 text-sm font-bold">Explore</h2>
      <div className="grid gap-2 text-sm">
        {footerLinks.map(([label, to]) => <Link key={label} to={to} className="hover:underline">{label}</Link>)}
      </div>
    </div>

    <div>
      <h2 className="mb-3 border-b-2 border-brand-orange pb-2 text-sm font-bold">Services</h2>
      <div className="grid gap-2 text-sm">
        {serviceLinks.map(([label, to]) => <Link key={label} to={to} className="hover:underline">{label}</Link>)}
      </div>
    </div>

    <div>
      <h2 className="mb-3 border-b-2 border-brand-orange pb-2 text-sm font-bold">Contact</h2>
      <address className="text-sm not-italic leading-7">
        Gayathri Nest, Flat No. 502, Telecom Nagar, Gachibowli, Hyderabad 500032
        <br />
        <a href="tel:+919989020777" className="font-bold">+91 99890 20777</a>
      </address>
    </div>
  </div>

  <div className="site-container flex gap-4 border-t border-[#071333]/15 py-4 text-xs">
    <span>© {new Date().getFullYear()} Sky Orbits LLP</span>
    <Link to="/privacy">Privacy</Link>
    <Link to="/terms">Terms</Link>
  </div>
</footer>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
        <a href="https://wa.me/919989020777" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-lg"><Whatsapp /></a>
        <a href="tel:+919989020777" aria-label="Call Sky Orbits" className="grid size-13 place-items-center rounded-full bg-brand-orange text-white shadow-lg"><Phone size={22} /></a>
        {showTop && <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="grid size-13 place-items-center rounded-full border bg-background text-primary shadow-lg"><ArrowUp size={19} /></button>}
      </div>

      {callbackOpen && <dialog open aria-labelledby="callback-heading" className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-foreground/40 p-4 backdrop:bg-transparent">
        <div className="relative w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
          <button type="button" aria-label="Close callback request" onClick={() => setCallbackOpen(false)} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-accent"><X size={18} /></button>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange"><Phone size={15} /> A quick callback</span>
          <h2 id="callback-heading" className="display-title mt-3 text-2xl font-bold">Let’s plan your next ride.</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Leave your name and number and we’ll record your callback request.</p>
          <div className="mt-5"><InquiryForm type="callback" compact /></div>
        </div>
      </dialog>}
    </div>
  );
}