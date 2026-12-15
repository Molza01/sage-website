"use client";

import { animate } from "framer-motion/dom/mini";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import styles from "./navbar-1.module.css";

type NavLink = { href: string; label: string };

type NavbarProps = {
  links: readonly NavLink[];
  logo: { src: string; darkBgSrc?: string; width: number; height: number; label: string };
  action: NavLink;
  contactAction?: NavLink;
};

const desktopQuery = "(min-width: 1024px)";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const darkSectionSelector = ".home-hero, .page-hero--photo, .dark-panel, .site-footer";

function normalizePathname(pathname: string | null): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function unlockPageScroll() {
  document.documentElement.classList.remove("menu-is-open");
  document.documentElement.style.removeProperty("--navbar-scrollbar-width");
}

export function Navbar1({ links, logo, action, contactAction }: NavbarProps) {
  const pathname = usePathname();
  const normalizedPathname = normalizePathname(pathname);
  const isContactPage = normalizedPathname === "/contact";
  const currentAction = isContactPage
    ? (contactAction ?? { href: "#enquiry-form", label: "Submit an Enquiry" })
    : action;
  const ActionIcon = isContactPage ? ArrowDown : ArrowUpRight;
  const menuId = useId();
  const menuRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLElement>(null);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const skipCloseFocusRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => (normalizedPathname === "/" ? "dark" : "light"));
  const activeIndex = links.findIndex(({ href }) => normalizePathname(href) === normalizedPathname);

  const closeMenu = useCallback((immediately = false) => {
    const menu = menuRef.current;
    if (!menu?.open) return;
    if (immediately || window.matchMedia(reducedMotionQuery).matches) {
      animationRef.current?.stop();
      animationRef.current = null;
      unlockPageScroll();
      menu.close();
      return;
    }
    if (menu.hasAttribute("data-closing")) return;

    menu.setAttribute("data-closing", "");
    animationRef.current?.stop();
    const exit = animate(menu, { opacity: 0, transform: "translateY(-8px)" }, { duration: 0.16, ease: "easeIn" });
    animationRef.current = exit;
    const finish = () => {
      if (animationRef.current === exit) menu.close();
    };
    void exit.finished.then(finish, finish);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      if (menuRef.current?.open || document.documentElement.classList.contains("menu-is-open")) return;
      const scrolled = window.scrollY > 28;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    const desktop = window.matchMedia(desktopQuery);
    const closeOnDesktop = () => { if (desktop.matches) closeMenu(true); };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      desktop.removeEventListener("change", closeOnDesktop);
      animationRef.current?.stop();
      animationRef.current = null;
      unlockPageScroll();
    };
  }, [closeMenu]);

  useEffect(() => {
    closeMenu();
    const raf = requestAnimationFrame(() => setIsScrolled(window.scrollY > 28));
    return () => cancelAnimationFrame(raf);
  }, [pathname, closeMenu]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let disconnectObserver: (() => void) | undefined;
    let rafId = 0;

    const attachObserver = () => {
      disconnectObserver?.();
      const darkSections = Array.from(document.querySelectorAll<HTMLElement>(darkSectionSelector));
      if (darkSections.length === 0) {
        setTheme("light");
        disconnectObserver = undefined;
        return;
      }

      const syncInitialTheme = () => {
        const rect = bar.getBoundingClientRect();
        const probeY = rect.top + rect.height / 2;
        const isDark = darkSections.some((section) => {
          const sRect = section.getBoundingClientRect();
          return sRect.height > 0 && sRect.top <= probeY && sRect.bottom >= probeY;
        });
        setTheme(isDark ? "dark" : "light");
      };

      syncInitialTheme();

      const rect = bar.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      if (viewportHeight < 20) return;

      const probeCenter = Math.round(rect.top + rect.height / 2);
      const bandHalf = 2;
      const topMargin = Math.max(0, Math.min(viewportHeight - bandHalf * 2 - 1, probeCenter - bandHalf));
      const bottomMargin = Math.max(0, viewportHeight - (topMargin + bandHalf * 2));

      const activeDark = new Set<Element>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) activeDark.add(entry.target);
            else activeDark.delete(entry.target);
          }
          setTheme(activeDark.size > 0 ? "dark" : "light");
        },
        {
          root: null,
          rootMargin: `-${topMargin}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        },
      );

      for (const section of darkSections) observer.observe(section);
      disconnectObserver = () => observer.disconnect();
    };

    const scheduleAttach = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(attachObserver);
    };

    attachObserver();
    window.addEventListener("resize", scheduleAttach, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleAttach);
      disconnectObserver?.();
    };
  }, [pathname]);

  function openMenu() {
    const menu = menuRef.current;
    if (!menu || menu.open) return;
    skipCloseFocusRef.current = false;
    const root = document.documentElement;
    const beforeWidth = root.clientWidth;
    menu.showModal();
    root.classList.add("menu-is-open");
    const scrollbarWidth = Math.max(0, root.clientWidth - beforeWidth);
    root.style.setProperty("--navbar-scrollbar-width", `${scrollbarWidth}px`);
    setIsOpen(true);
    closeRef.current?.focus({ preventScroll: true });

    if (!window.matchMedia(reducedMotionQuery).matches) {
      animationRef.current = animate(
        menu,
        { opacity: [0.4, 1], transform: ["translateY(-10px)", "translateY(0)"] },
        { duration: 0.24, ease: "easeOut" },
      );
    }
  }

  function handleClose() {
    animationRef.current?.cancel();
    animationRef.current = null;
    const menu = menuRef.current;
    menu?.removeAttribute("data-closing");
    menu?.style.removeProperty("opacity");
    menu?.style.removeProperty("transform");
    unlockPageScroll();
    setIsOpen(false);
    setIsScrolled(window.scrollY > 28);

    if (skipCloseFocusRef.current) {
      skipCloseFocusRef.current = false;
      return;
    }

    const trigger = triggerRef.current;
    const focusTarget = trigger?.getClientRects().length
      ? trigger
      : desktopRef.current?.querySelector<HTMLAnchorElement>("a[aria-current=page]") ?? brandRef.current;
    focusTarget?.focus({ preventScroll: true });
  }

  function wrapMenuFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
    const first = items[0];
    const last = items[items.length - 1];
    if (document.activeElement !== (event.shiftKey ? first : last)) return;

    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }

  const linkStyle = (index: number) => ({ "--link-index": index }) as CSSProperties;

  function handleContactActionClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isContactPage) return;
    event.preventDefault();
    if (menuRef.current?.open) {
      skipCloseFocusRef.current = true;
      closeMenu(true);
    }
    const hashIndex = currentAction.href.indexOf("#");
    const targetId = hashIndex >= 0 ? currentAction.href.slice(hashIndex + 1) : "enquiry-form";
    const target = document.getElementById(targetId);
    if (!target) return;
    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, "", `#${targetId}`);
    }
    const behavior = window.matchMedia(reducedMotionQuery).matches ? "auto" : "smooth";
    target.scrollIntoView({ behavior, block: "start" });
    target.focus({ preventScroll: true });
  }

  return (
    <header className={styles.header}>
      <div ref={barRef} className={styles.bar} data-scrolled={isScrolled} data-theme={theme}>
        <Link href="/" ref={brandRef} aria-label={`${logo.label}, home`} className={styles.brand}>
          <Image src={logo.src} width={logo.width} height={logo.height} alt="" className={styles.logoDefault} unoptimized />
          {logo.darkBgSrc && (
            <Image src={logo.darkBgSrc} width={logo.width} height={logo.height} alt="" aria-hidden="true" className={styles.logoDarkBg} unoptimized />
          )}
        </Link>
        <nav
          ref={desktopRef}
          aria-label="Main navigation"
          className={styles.desktopNav}
          data-active={activeIndex >= 0}
          style={{ "--active-index": Math.max(0, activeIndex), "--link-count": links.length } as CSSProperties}
        >
          <span className={styles.indicator} aria-hidden="true" />
          {links.map(({ label, href }, index) => (
            <Link key={href} href={href} aria-current={index === activeIndex ? "page" : undefined} style={linkStyle(index)}>
              {label}
            </Link>
          ))}
        </nav>
        {isContactPage ? (
          <a
            href={currentAction.href}
            className={`${styles.action} ${styles.desktopAction}`}
            data-direction="down"
            onClick={handleContactActionClick}
          >
            {currentAction.label}<ActionIcon size={17} aria-hidden="true" />
          </a>
        ) : (
          <Link href={currentAction.href} className={`${styles.action} ${styles.desktopAction}`}>
            {currentAction.label}<ActionIcon size={17} aria-hidden="true" />
          </Link>
        )}
        <button
          ref={triggerRef}
          className={`${styles.iconButton} ${styles.menuTrigger}`}
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-haspopup="dialog"
          onClick={openMenu}
        >
          <Menu size={23} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={menuRef}
        id={menuId}
        className={styles.menu}
        data-theme={theme}
        aria-label="Site menu"
        data-lenis-prevent
        onClose={handleClose}
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
        onKeyDown={wrapMenuFocus}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
            closeMenu();
          }
        }}
      >
        <div className={styles.menuHeader}>
          <div className={styles.menuBrand}>
            <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.label} className={styles.logoDefault} unoptimized />
            {logo.darkBgSrc && (
              <Image src={logo.darkBgSrc} width={logo.width} height={logo.height} alt="" aria-hidden="true" className={styles.logoDarkBg} unoptimized />
            )}
          </div>
          <button ref={closeRef} type="button" className={styles.iconButton} aria-label="Close menu" onClick={() => closeMenu()}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          {links.map(({ label, href }, index) => (
            <Link
              key={href}
              href={href}
              aria-current={index === activeIndex ? "page" : undefined}
              style={linkStyle(index)}
              onNavigate={() => closeMenu()}
            >
              {label}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        {isContactPage ? (
          <a
            href={currentAction.href}
            className={`${styles.action} ${styles.mobileAction}`}
            data-direction="down"
            onClick={handleContactActionClick}
          >
            {currentAction.label}<ActionIcon size={17} aria-hidden="true" />
          </a>
        ) : (
          <Link href={currentAction.href} className={`${styles.action} ${styles.mobileAction}`} onNavigate={() => closeMenu()}>
            {currentAction.label}<ActionIcon size={17} aria-hidden="true" />
          </Link>
        )}
      </dialog>
    </header>
  );
}
