"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Home,
  MessageCircle,
  Search,
  Shield,
  Users,
  UsersRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangToggle } from "@/components/lang-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { notifications, currentUser } from "@/lib/data";

const navItems = [
  { href: "/dashboard", key: "nav.dashboard", icon: Home },
  { href: "/playbooks", key: "nav.playbooks", icon: BookOpen },
  { href: "/mentors", key: "nav.mentors", icon: Users },
  { href: "/mentorship", key: "nav.mentorship", icon: MessageCircle },
  { href: "/community", key: "nav.community", icon: UsersRound },
  { href: "/admin", key: "nav.admin", icon: Shield },
];

const mobileNav = navItems.slice(0, 5);

function SidebarLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
      )}
    >
      <Icon
        className={cn("size-4.5", active ? "text-primary" : undefined)}
      />
      {label}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex min-h-svh w-full">
      {/* Desktop sidebar */}
      <aside className="bg-sidebar border-sidebar-border fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r lg:flex">
        <div className="flex h-16 items-center px-5">
          <Logo href="/dashboard" />
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
          {navItems.map((item) => (
            <SidebarLink
              key={item.href}
              href={item.href}
              label={t(item.key)}
              icon={item.icon}
              active={pathname.startsWith(item.href)}
            />
          ))}
        </nav>
        <div className="border-sidebar-border border-t p-3">
          <Link
            href="/profile"
            className="hover:bg-sidebar-accent flex items-center gap-3 rounded-xl px-2 py-2 transition-colors"
          >
            <Avatar className="size-8">
              <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {currentUser.name}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                {currentUser.region}
              </p>
            </div>
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-60">
        {/* Topbar */}
        <header className="glass border-border sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 md:px-6">
          <div className="lg:hidden">
            <Logo href="/dashboard" />
          </div>
          <div className="relative ml-auto hidden max-w-md flex-1 md:block">
            <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              placeholder={t("nav.searchPlaceholder")}
              className="bg-secondary/60 h-9 rounded-full border-transparent pl-9"
            />
          </div>
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <LangToggle />
            <ThemeToggle />
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="relative rounded-full"
            >
              <Link href="/notifications">
                <Bell className="size-4" />
                {unreadCount > 0 && (
                  <span className="bg-primary absolute top-1.5 right-1.5 size-2 rounded-full" />
                )}
                <span className="sr-only">{t("nav.notifications")}</span>
              </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="ml-1 rounded-full" aria-label="Account menu">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                      {currentUser.initials}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-xl">
                <DropdownMenuLabel>
                  <p className="text-sm font-medium">{currentUser.name}</p>
                  <p className="text-muted-foreground text-xs font-normal">
                    {currentUser.role}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">{t("nav.profile")}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/notifications">{t("nav.notifications")}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile">{t("common.settings")}</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild variant="destructive">
                  <Link href="/">{t("common.logout")}</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="glass border-border fixed inset-x-0 bottom-0 z-40 flex items-stretch justify-around border-t lg:hidden">
        {mobileNav.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="size-5" />
              {t(item.key)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
