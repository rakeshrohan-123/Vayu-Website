"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { mainNavigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function closeMenus() {
    setOpenDropdown(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!openDropdown) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [openDropdown]);

  useEffect(() => {
    if (!openDropdown && !mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openDropdown) {
        const trigger = triggerRefs.current[openDropdown];
        setOpenDropdown(null);
        trigger?.focus();
      }
      if (mobileOpen) setMobileOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openDropdown, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    function handleChange() {
      if (query.matches) setMobileOpen(false);
    }
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90"
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="rounded-sm"
          onClick={closeMenus}
        >
          <Logo />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => {
              const active = isActivePath(pathname, item.href);
              const hasChildren = Boolean(item.children?.length);
              const panelId = `nav-panel-${item.label
                .toLowerCase()
                .replace(/\s+/g, "-")}`;

              if (!hasChildren) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenus}
                      className={cn(
                        "relative inline-flex items-center rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                        active
                          ? "text-navy"
                          : "text-muted hover:text-navy",
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span
                          className="absolute inset-x-3.5 -bottom-px h-px bg-blue"
                          aria-hidden="true"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              }

              const isOpen = openDropdown === item.label;

              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() =>
                    setOpenDropdown((current) =>
                      current === item.label ? null : current,
                    )
                  }
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                      )
                    ) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <button
                    ref={(node) => {
                      triggerRefs.current[item.label] = node;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                      active || isOpen
                        ? "text-navy"
                        : "text-muted hover:text-navy",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                    {active ? (
                      <span
                        className="absolute inset-x-3.5 -bottom-px h-px bg-blue"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>

                  <div
                    id={panelId}
                    className={cn(
                      "absolute left-0 top-full w-[23rem] pt-3 transition-[opacity,visibility] duration-150",
                      isOpen
                        ? "visible opacity-100"
                        : "invisible pointer-events-none opacity-0",
                    )}
                  >
                    <div className="overflow-hidden rounded-lg border border-line bg-white p-2 shadow-panel">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenus}
                          className="group flex items-start gap-3 rounded-md px-3 py-3 transition-colors hover:bg-mist"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-line bg-white text-blue-ink transition-colors group-hover:border-blue/30">
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-navy">
                              {child.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-5 text-muted">
                              {child.summary}
                            </span>
                          </span>
                        </Link>
                      ))}
                      <div className="mt-1 border-t border-line px-3 py-2.5">
                        <Link
                          href={item.href}
                          onClick={closeMenus}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-ink hover:underline"
                        >
                          View all {item.label.toLowerCase()}
                          <ArrowUpRight
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href="/contact" onClick={closeMenus}>
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-mist lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <div
        id="mobile-navigation"
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-white lg:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <Container className="py-6">
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-line">
              {mainNavigation.map((item) => {
                const active = isActivePath(pathname, item.href);
                if (!item.children?.length) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={closeMenus}
                        className={cn(
                          "flex min-h-12 items-center justify-between py-3 text-base font-semibold",
                          active ? "text-blue-ink" : "text-navy",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <details className="group">
                      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown
                          className="h-4 w-4 text-muted transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <ul className="mb-3 space-y-1 border-l border-line pl-4">
                        <li>
                          <Link
                            href={item.href}
                            onClick={closeMenus}
                            className="block py-2 text-sm font-semibold text-blue-ink"
                          >
                            All {item.label.toLowerCase()}
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeMenus}
                              className="block py-2 text-sm text-ink/80 hover:text-blue-ink"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ButtonLink
            href="/contact"
            className="mt-6 w-full"
            size="lg"
            onClick={closeMenus}
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Container>
      </div>
    </header>
  );
}
