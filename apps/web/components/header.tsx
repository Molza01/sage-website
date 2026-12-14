"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    const wide = window.matchMedia("(min-width: 960px)");
    const closeWide = () => { if (wide.matches) menu.current?.close(); };
    update();
    window.addEventListener("scroll", update, { passive: true });
    wide.addEventListener("change", closeWide);
    return () => {
      window.removeEventListener("scroll", update);
      wide.removeEventListener("change", closeWide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-is-open");
    return () => document.documentElement.classList.remove("menu-is-open");
  }, [open]);

  const transparent = pathname === "/" && !scrolled;
  const renderNav = (mobile: boolean) => navigation.map(({ label, href }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={mobile ? () => menu.current?.close("navigate") : undefined}>
      {label}{mobile && <ArrowUpRight size={20} aria-hidden="true" />}
    </Link>
  ));

  return (
    <header className={`site-header${transparent ? " site-header--transparent" : ""}`}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Sage Partners, home">
          <Image src={transparent ? "/images/logo-gold.webp" : "/images/logo-black.webp"} width={70} height={70} unoptimized alt="" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">{renderNav(false)}</nav>
        <Link href="/contact" className="header-cta">Discuss a Mandate <ArrowUpRight size={15} aria-hidden="true" /></Link>
        <button ref={opener} type="button" className="menu-button" aria-label="Open menu" aria-expanded={open}
          aria-controls="mobile-menu" onClick={() => { if (menu.current) { menu.current.returnValue = ""; menu.current.showModal(); setOpen(true); } }}>
          <Menu size={26} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={menu} id="mobile-menu" aria-label="Site menu" className="mobile-menu" data-lenis-prevent
        onClose={() => {
          setOpen(false);
          if (menu.current?.returnValue === "navigate") {
            requestAnimationFrame(() => document.getElementById("main-content")?.focus());
          } else {
            opener.current?.focus();
          }
        }}>
        <div className="mobile-menu-top">
          <Image src="/images/logo-gold.webp" width={62} height={62} unoptimized alt="Sage Partners" />
          <button type="button" autoFocus className="menu-button" aria-label="Close menu" onClick={() => menu.current?.close()}>
            <X size={27} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">{renderNav(true)}</nav>
        <Link className="button button--gold" href="/contact" onClick={() => menu.current?.close("navigate")}>
          Discuss a Mandate <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </dialog>
    </header>
  );
}
