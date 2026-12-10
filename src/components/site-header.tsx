"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarHeart,
  ChevronDown,
  LayoutDashboard,
  LogIn,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { BookCtaModal } from "@/components/book-cta-modal";
import { BrandLogo } from "@/components/brand-logo";
import { useCart } from "@/components/cart-provider";
import {
  BookIllustration,
  NoteIllustration,
  PortraitIllustration,
  StageIllustration,
  WaveIllustration,
  siteNavIcons,
} from "@/components/illustrations";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { StudioPreviewModal } from "@/components/studio-preview-modal";
import { studioMedia } from "@/lib/media";
import { cn } from "@/lib/utils";

type StudioPreview = "announcements" | "tutoring" | null;
type MegaKey = "artist" | "catalogue" | "studio";

type MegaLink = {
  href?: string;
  label: string;
  blurb: string;
  icon: LucideIcon;
  preview?: StudioPreview;
};

type MegaGroup = {
  key: MegaKey;
  label: string;
  blurb: string;
  art: ReactNode;
  links: MegaLink[];
};

export function SiteHeader({ adminOffset = false }: { adminOffset?: boolean }) {
  const { count, openDrawer, drawerOpen } = useCart();
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>("catalogue");
  const [studioPreview, setStudioPreview] = useState<StudioPreview>(null);
  const [cartReady, setCartReady] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaCloseTimer = useRef<number | null>(null);

  useEffect(() => {
    setCartReady(true);
  }, []);

  const groups: MegaGroup[] = [
    {
      key: "artist",
      label: t.nav.artist,
      blurb: t.nav.artistBlurb,
      art: <PortraitIllustration className="h-14 w-14 text-brass" />,
      links: [
        {
          href: "/about",
          label: t.nav.about,
          blurb: t.nav.aboutBlurb,
          icon: siteNavIcons.about,
        },
        {
          href: "/concerts",
          label: t.nav.concerts,
          blurb: t.nav.concertsBlurb,
          icon: siteNavIcons.concerts,
        },
      ],
    },
    {
      key: "catalogue",
      label: t.nav.catalogue,
      blurb: t.nav.catalogueBlurb,
      art: <NoteIllustration className="h-14 w-14" />,
      links: [
        {
          href: "/music",
          label: t.nav.music,
          blurb: t.nav.musicBlurb,
          icon: siteNavIcons.music,
        },
        {
          href: "/books",
          label: t.nav.books,
          blurb: t.nav.booksBlurb,
          icon: siteNavIcons.books,
        },
        {
          href: "/podcast",
          label: t.nav.podcast,
          blurb: t.nav.podcastBlurb,
          icon: siteNavIcons.podcast,
        },
        {
          href: "/shop",
          label: t.nav.shop,
          blurb: t.nav.shopBlurb,
          icon: siteNavIcons.shop,
        },
      ],
    },
    {
      key: "studio",
      label: t.nav.studio,
      blurb: t.nav.studioBlurb,
      art: <StageIllustration className="h-14 w-14" />,
      links: [
        {
          preview: "announcements",
          label: t.nav.announcements,
          blurb: t.nav.announcementsBlurb,
          icon: siteNavIcons.announcements,
        },
        {
          preview: "tutoring",
          label: t.nav.tutoring,
          blurb: t.nav.tutoringBlurb,
          icon: siteNavIcons.tutoring,
        },
      ],
    },
  ];

  function openMega(key: MegaKey) {
    if (megaCloseTimer.current) {
      window.clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
    setMegaOpen(key);
  }

  function scheduleCloseMega() {
    if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(null);
      megaCloseTimer.current = null;
    }, 160);
  }

  useEffect(() => {
    return () => {
      if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!megaRef.current?.contains(event.target as Node)) {
        setMegaOpen(null);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMegaOpen(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function openBook() {
    setMenuOpen(false);
    setMegaOpen(null);
    setBookOpen(true);
  }

  function handleMegaLink(link: MegaLink) {
    setMegaOpen(null);
    setMenuOpen(false);
    if (link.preview) setStudioPreview(link.preview);
  }

  const activeGroup = groups.find((group) => group.key === megaOpen) ?? null;
  const hideBottomNav =
    menuOpen || bookOpen || drawerOpen || Boolean(studioPreview);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 z-50 transition-all duration-500",
          adminOffset ? "top-10" : "top-0",
          scrolled || menuOpen || megaOpen
            ? "border-b border-line bg-ink/90 py-0 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 min-[360px]:px-4 sm:px-6 sm:py-4 md:px-10 md:py-5">
          <BrandLogo
            size="lg"
            priority
            className="min-w-0"
            onClick={() => {
              setMenuOpen(false);
              setMegaOpen(null);
            }}
          />

          <nav
            ref={megaRef}
            className="relative hidden items-center gap-1 lg:flex"
            onMouseLeave={scheduleCloseMega}
          >
            {groups.map((group) => {
              const open = megaOpen === group.key;
              return (
                <div
                  key={group.key}
                  className="relative"
                  onMouseEnter={() => openMega(group.key)}
                  onFocusCapture={() => openMega(group.key)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() =>
                      setMegaOpen((current) =>
                        current === group.key ? null : group.key,
                      )
                    }
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors",
                      open
                        ? "text-amber-bright"
                        : "text-sand/80 hover:text-parchment",
                    )}
                  >
                    {group.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-300",
                        open && "rotate-180",
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              );
            })}

            <AnimatePresence>
              {activeGroup ? (
                <motion.div
                  key={activeGroup.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => openMega(activeGroup.key)}
                  className="absolute left-1/2 top-full z-50 w-[min(92vw,46rem)] -translate-x-1/2 border border-line bg-ink/98 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl before:absolute before:inset-x-0 before:-top-5 before:h-5 before:content-['']"
                >
                  <div className="grid md:grid-cols-[0.9fr_1.4fr]">
                    <div className="relative overflow-hidden border-b border-line bg-ink-soft/40 p-6 md:border-b-0 md:border-r">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(184,146,74,0.12),transparent_55%)]" />
                      <div className="relative">
                        {activeGroup.art}
                        <p className="mt-5 text-[0.6rem] uppercase tracking-[0.24em] text-amber">
                          {activeGroup.label}
                        </p>
                        <p className="mt-3 max-w-[16ch] font-display text-3xl leading-tight text-parchment">
                          {activeGroup.blurb}
                        </p>
                        <WaveIllustration className="mt-6 h-7 w-28 text-brass/70" />
                      </div>
                    </div>

                    <div
                      className={cn(
                        "grid gap-2 p-4 sm:p-5",
                        activeGroup.links.length > 2
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-1",
                      )}
                    >
                      {activeGroup.links.map((link) => {
                        const Icon = link.icon;
                        const cardClass =
                          "group flex h-full cursor-pointer gap-3 border border-line/80 bg-ink-soft/30 p-4 text-left transition duration-300 hover:border-amber/40 hover:bg-amber/[0.04]";

                        const body = (
                          <>
                            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-amber/30 bg-amber/10 text-amber-bright transition group-hover:border-amber/55">
                              <Icon className="h-4 w-4" strokeWidth={1.6} />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-display text-xl text-parchment transition group-hover:text-amber-bright">
                                {link.label}
                              </span>
                              <span className="mt-1.5 block text-sm leading-relaxed text-smoke">
                                {link.blurb}
                              </span>
                            </span>
                          </>
                        );

                        if (link.href) {
                          return (
                            <Link
                              key={link.label}
                              href={link.href}
                              onClick={() => handleMegaLink(link)}
                              className={cardClass}
                            >
                              {body}
                            </Link>
                          );
                        }

                        return (
                          <button
                            key={link.label}
                            type="button"
                            onClick={() => handleMegaLink(link)}
                            className={cardClass}
                          >
                            {body}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {activeGroup.key === "studio" ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
                      <p className="text-[0.62rem] uppercase tracking-[0.2em] text-smoke">
                        {t.nav.bookSession}
                      </p>
                      <button
                        type="button"
                        onClick={openBook}
                        className="inline-flex cursor-pointer items-center gap-2 border border-amber/40 px-4 py-2.5 text-[0.65rem] uppercase tracking-[0.18em] text-amber-bright transition hover:bg-amber/10"
                      >
                        <CalendarHeart
                          className="h-3.5 w-3.5"
                          strokeWidth={1.6}
                        />
                        {t.nav.book}
                      </button>
                    </div>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            {adminOffset ? (
              <Link
                href="/admin"
                className="hidden items-center gap-1.5 border border-amber/35 px-3 py-2 text-[0.65rem] uppercase tracking-[0.18em] text-amber-bright transition hover:bg-amber/10 md:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5" strokeWidth={1.6} />
                Admin
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setMegaOpen(null);
                openDrawer();
              }}
              className="hidden cursor-pointer items-center gap-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-sand/90 transition hover:text-parchment md:inline-flex"
              aria-haspopup="dialog"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span className="hidden lg:inline">{t.nav.cart}</span>
              {cartReady && count > 0 ? (
                <span className="text-amber-bright">({count})</span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={openBook}
              className="hidden cursor-pointer items-center gap-2 border border-amber/40 px-3 py-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-amber-bright transition-colors hover:border-amber-bright hover:bg-amber/10 sm:inline-flex sm:px-4"
            >
              <CalendarHeart className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span className="hidden min-[420px]:inline">{t.nav.book}</span>
            </button>
            <button
              type="button"
              className={cn(
                "relative inline-flex h-9 w-9 cursor-pointer items-center justify-center border text-parchment transition duration-300 min-[360px]:h-10 min-[360px]:w-10 lg:hidden",
                menuOpen
                  ? "border-amber/50 bg-amber/10 text-amber-bright"
                  : "border-line hover:border-parchment/40",
              )}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="sr-only">{t.nav.menu}</span>
              <span className="relative block h-3.5 w-[18px]" aria-hidden>
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-full origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    menuOpen ? "top-[6px] rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[6px] block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    menuOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-full origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    menuOpen ? "top-[6px] -rotate-45" : "top-[12px]",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className={cn(
              "fixed inset-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-md lg:hidden",
              adminOffset ? "pt-[7.5rem]" : "pt-20",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex min-h-full flex-col gap-3 px-4 pb-28 min-[360px]:px-6">
              <div className="mb-2">
                <LanguageSwitcher />
              </div>

              {groups.map((group, groupIndex) => {
                const open = mobileSection === group.key;
                return (
                  <motion.div
                    key={group.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * groupIndex }}
                    className="border border-line/80 bg-ink-soft/20"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSection((current) =>
                          current === group.key ? null : group.key,
                        )
                      }
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left"
                    >
                      <span>
                        <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-amber">
                          {group.label}
                        </span>
                        <span className="mt-1 block font-display text-2xl text-parchment">
                          {group.blurb}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-sand transition-transform duration-300",
                          open && "rotate-180 text-amber-bright",
                        )}
                        strokeWidth={1.6}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {open ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-line"
                        >
                          <div className="space-y-1 p-2">
                            {group.links.map((link) => {
                              const Icon = link.icon;
                              const row = (
                                <>
                                  <span className="inline-flex h-10 w-10 items-center justify-center border border-amber/30 bg-amber/10 text-amber-bright">
                                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block font-display text-xl text-parchment">
                                      {link.label}
                                    </span>
                                    <span className="mt-0.5 block text-sm text-smoke">
                                      {link.blurb}
                                    </span>
                                  </span>
                                </>
                              );

                              if (link.href) {
                                return (
                                  <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => handleMegaLink(link)}
                                    className="flex items-center gap-3 px-3 py-3 transition hover:bg-amber/5"
                                  >
                                    {row}
                                  </Link>
                                );
                              }

                              return (
                                <button
                                  key={link.label}
                                  type="button"
                                  onClick={() => handleMegaLink(link)}
                                  className="flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-left transition hover:bg-amber/5"
                                >
                                  {row}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              <div className="mt-2 flex justify-center opacity-70">
                <BookIllustration className="h-12 w-12" />
              </div>

              <button
                type="button"
                onClick={openBook}
                className="mt-2 inline-flex w-fit cursor-pointer border border-amber/40 px-5 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-amber-bright"
              >
                {t.nav.bookSession}
              </button>
              {adminOffset ? (
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 inline-flex w-fit items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-amber-bright"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  {t.admin.nav.overview}
                </Link>
              ) : (
                <Link
                  href="/admin/login"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 inline-flex w-fit items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-sand/70 transition hover:text-amber-bright"
                >
                  <LogIn className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {t.nav.login}
                </Link>
              )}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!hideBottomNav ? (
        <MobileBottomNav isAdmin={adminOffset} />
      ) : null}
      <BookCtaModal open={bookOpen} onClose={() => setBookOpen(false)} />

      <StudioPreviewModal
        open={studioPreview === "announcements"}
        onClose={() => setStudioPreview(null)}
        eyebrow={t.nav.studio}
        title={t.nav.announcements}
        body={t.pages.announcements.description}
        image={studioMedia.vinyl}
        primaryLabel={t.pages.announcements.viewAll}
        primaryHref="/announcements"
      />
      <StudioPreviewModal
        open={studioPreview === "tutoring"}
        onClose={() => setStudioPreview(null)}
        eyebrow={t.nav.studio}
        title={t.nav.tutoring}
        body={t.roomAims["/tutoring"]}
        image={studioMedia.mentorship}
        primaryLabel={t.nav.bookSession}
        onPrimary={() => setBookOpen(true)}
        secondaryLabel={t.openFullPage}
        secondaryHref="/tutoring"
      />
    </>
  );
}
