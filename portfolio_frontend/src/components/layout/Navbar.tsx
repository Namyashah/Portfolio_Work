import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToId, useActiveSection } from "../../hooks/navigation";

const LINKS = [
  ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
   ["exploring", "Exploring"], ["contact", "Contact"],
] as const;
const IDS = LINKS.map((l) => l[0]);

export default function Navbar() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const root = document.getElementById("root")!;
    const f = () => setScrolled(root.scrollTop > 24);
    f();
    root.addEventListener("scroll", f, { passive: true });
    return () => root.removeEventListener("scroll", f);
  }, []);
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <button onClick={() => go("top")} className="font-display text-lg font-semibold tracking-tight">
          Namya Shah
        </button>
        <ul className="hidden gap-1 md:flex">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => go(id)}
                aria-current={active === id ? "location" : undefined}
                className={`relative isolate rounded-full px-4 py-2 text-sm transition-colors ${active === id ? "text-text" : "text-muted hover:text-text"}`}
              >
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full border border-line bg-card" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {label}
              </button>
            </li>
          ))}
        </ul>
        <button className="rounded-full p-2 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 md:hidden">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <button onClick={() => go(id)} className={`w-full py-3 text-left font-display text-lg ${active === id ? "text-cyan" : "text-text"}`}>{label}</button>
              </li>
            ))}
            <li className="h-3" />
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
