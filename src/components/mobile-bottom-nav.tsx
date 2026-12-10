"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  LayoutDashboard,
  LogIn,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { siteNavIcons } from "@/components/illustrations";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

type NavItem = {
  key: string;
  href?: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  onClick?: () => void;
  badge?: number;
};

function DockItem({ item }: { item: NavItem }) {
  const Icon = item.icon;
  const inner = (
    <motion.span
      whileTap={{ scale: 0.92 }}
      className="relative flex h-12 w-full flex-col items-center justify-center gap-0.5"
    >
      <span className="relative inline-flex h-8 w-8 items-center justify-center">
        {item.active ? (
          <motion.span
            layoutId="mobile-dock-glow"
            className="absolute inset-0 rounded-full bg-amber/15 ring-1 ring-amber/35"
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          />
        ) : null}
        <motion.span
          animate={{
            y: item.active ? -1 : 0,
            scale: item.active ? 1.06 : 1,
            color: item.active
              ? "rgb(212, 176, 106)"
              : "rgba(212, 194, 166, 0.72)",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className="relative z-[1] inline-flex"
        >
          <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={item.active ? 1.9 : 1.55} />
        </motion.span>
        <AnimatePresence>
          {item.badge && item.badge > 0 ? (
            <motion.span
              key="badge"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              className="absolute -right-1 -top-1 z-[2] flex h-4 min-w-4 items-center justify-center rounded-full bg-amber px-1 text-[0.55rem] font-medium text-ink"
            >
              {item.badge > 99 ? "99+" : item.badge}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
      <motion.span
        animate={{
          opacity: item.active ? 1 : 0.55,
          color: item.active
            ? "rgb(212, 176, 106)"
            : "rgba(139, 128, 116, 1)",
        }}
        className="max-w-full truncate text-[0.52rem] uppercase tracking-[0.16em]"
      >
        {item.label}
      </motion.span>
      {item.active ? (
        <motion.span
          layoutId="mobile-dock-dot"
          className="absolute bottom-0.5 h-0.5 w-3 rounded-full bg-amber-bright"
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
        />
      ) : null}
    </motion.span>
  );

  const className = cn(
    "relative min-w-0 flex-1 rounded-2xl outline-none transition-colors",
    "focus-visible:ring-1 focus-visible:ring-amber/50",
  );

  if (item.onClick) {
    return (
      <button
        type="button"
        onClick={item.onClick}
        aria-label={item.label}
        aria-haspopup={item.key === "cart" ? "dialog" : undefined}
        className={className}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link
      href={item.href ?? "/"}
      aria-current={item.active ? "page" : undefined}
      className={className}
    >
      {inner}
    </Link>
  );
}

export function MobileBottomNav({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const { count, openDrawer } = useCart();
  const { t } = useLocale();

  const onHome = pathname === "/";
  const onBooks =
    pathname === "/books" ||
    pathname.startsWith("/books/") ||
    pathname.startsWith("/products/");
  const onMusic = pathname === "/music" || pathname.startsWith("/music/");
  const onCart = pathname === "/cart" || pathname.startsWith("/cart/");
  const onLogin =
    pathname.startsWith("/admin/login") || pathname.startsWith("/admin");

  const items: NavItem[] = [
    {
      key: "home",
      href: "/",
      label: t.nav.home,
      icon: Home,
      active: onHome,
    },
    {
      key: "books",
      href: "/books",
      label: t.nav.books,
      icon: siteNavIcons.books,
      active: onBooks,
    },
    {
      key: "cart",
      label: t.nav.cart,
      icon: ShoppingBag,
      active: onCart,
      onClick: openDrawer,
      badge: count,
    },
    {
      key: "music",
      href: "/music",
      label: t.nav.music,
      icon: siteNavIcons.music,
      active: onMusic,
    },
    isAdmin
      ? {
          key: "admin",
          href: "/admin",
          label: t.nav.admin,
          icon: LayoutDashboard,
          active:
            pathname.startsWith("/admin") &&
            !pathname.startsWith("/admin/login"),
        }
      : {
          key: "login",
          href: "/admin/login",
          label: t.nav.login,
          icon: LogIn,
          active: onLogin,
        },
  ];

  return (
    <nav
      aria-label="Mobile"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[88] px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto max-w-md"
      >
        <div className="relative overflow-hidden rounded-[1.65rem] border border-parchment/12 bg-ink/80 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber/35 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(184,146,74,0.08),transparent_55%)]" />
          <div className="relative flex items-stretch gap-0.5 px-1.5 py-1.5">
            {items.map((item) => (
              <DockItem key={item.key} item={item} />
            ))}
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
