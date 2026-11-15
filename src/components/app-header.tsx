import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, BriefcaseBusiness, Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/opportunities", label: "Find internships" },
  { to: "/profile", label: "My profile" },
  { to: "/recommendations", label: "My matches" },
  { to: "/skills", label: "Skill gaps" },
  { to: "/about", label: "About" },
] as const;

export function AppHeader() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="InternFit AI home">
          <span className="flex size-10 items-center justify-center rounded-lg bg-navy text-primary-foreground">
            <BriefcaseBusiness className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-foreground">InternFit <span className="text-primary">AI</span></span>
            <span className="block text-[11px] text-muted-foreground">Find your fit. Build your future.</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to}
                className={`rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${active ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Button asChild size="sm" className="h-10 gap-2 px-4">
            <Link to="/profile">Get started <ArrowUpRight /></Link>
          </Button>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <Sparkles /> : <Menu />}
        </Button>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1 border-t border-border px-5 py-3 lg:hidden">
        {links.map((link) => <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 text-sm font-medium text-foreground hover:bg-muted">{link.label}</Link>)}
      </nav>}
    </header>
  );
}

export function PageFrame({ children, narrow = false }: { children: React.ReactNode; narrow?: boolean }) {
  return <><AppHeader /><main className={`mx-auto w-full px-5 pb-20 pt-8 sm:px-8 sm:pt-10 ${narrow ? "max-w-4xl" : "max-w-[1240px]"}`}>{children}</main></>;
}

export function PageHeading({ eyebrow, title, description, action }: {
  eyebrow: string; title: string; description: string; action?: React.ReactNode;
}) {
  return <div className="mb-8 flex flex-col justify-between gap-5 border-b border-border pb-7 sm:flex-row sm:items-end">
    <div><div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary"><Sparkles className="size-3.5" />{eyebrow}</div>
      <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p></div>
    {action}
  </div>;
}