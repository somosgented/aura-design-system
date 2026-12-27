"use client";

import { type RefObject, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowTopRightIcon,
  ChevronDownIcon,
  Cross2Icon,
  GitHubLogoIcon,
  HamburgerMenuIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import type * as PageTree from "fumadocs-core/page-tree";

import { BrandLockup } from "@/components/brand/BrandLockup";
import { SearchDialog } from "@/components/SearchDialog";
import { SgdClock } from "@/components/sgd/SgdClock";
import { QuickStart } from "@/components/site/QuickStart";
import { Button } from "@/components/ui/Button";
import { Kbd, KbdGroup } from "@/components/ui/Kbd";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useSidebar } from "@/components/ui/Sidebar";
import { cn } from "@/utils/class-names";
import { getActiveSection, getDocsSections } from "@/utils/docs-sections";
import { externalNavLinks, githubUrl } from "@/utils/site-nav";

export interface SiteHeaderProps {
  tree: PageTree.Root;
  menuTriggerRef?: RefObject<HTMLButtonElement | null>;
}

const primaryLinks = [
  { url: "/docs", title: "Docs" },
  { url: "/docs/components", title: "Components" },
  { url: "/docs/foundations", title: "Foundations" },
  { url: "/docs/rules", title: "Rules & skills" },
];

export function SiteHeader({ tree, menuTriggerRef }: SiteHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { openMobile, setOpenMobile } = useSidebar();
  const pathname = usePathname();

  const sections = useMemo(() => getDocsSections(tree), [tree]);
  const activeSection = useMemo(
    () => getActiveSection(sections, pathname),
    [sections, pathname],
  );

  const moreSections = sections.filter(
    (section) => !primaryLinks.some((link) => link.url === section.url),
  );

  return (
    <>
      <header
        id="nd-nav"
        data-menu-open={openMobile ? "" : undefined}
        className={cn(
          "sgd-header-surface fixed inset-x-0 top-0 border-b border-gray-6",
          openMobile ? "pointer-events-auto z-50" : "z-40",
        )}
      >
        <div className="mx-auto flex h-5 max-w-screen-2xl items-center gap-1 px-1 sm:px-2 2xl:gap-2 xl:px-3">
          <BrandLockup href="/" compact className="min-w-0" />
          <nav
            aria-label="Documentation sections"
            className="hidden items-center gap-1 text-sm text-gray-11 lg:flex 2xl:gap-2"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                aria-current={
                  activeSection?.url === link.url ? "location" : undefined
                }
                className="whitespace-nowrap py-0.5 hover:text-accent-11 aria-[current]:text-accent-11"
              >
                {link.title}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-0.5 py-0.5 hover:text-accent-11"
                >
                  {moreSections.find(
                    (section) => section.id === activeSection?.id,
                  )?.title ?? "More"}
                  <ChevronDownIcon className="icon" aria-hidden />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8}>
                {moreSections.map((section) => (
                  <DropdownMenuItem key={section.id} asChild>
                    <Link href={section.url} className="focus:bg-accent-3">
                      {section.title}
                    </Link>
                  </DropdownMenuItem>
                ))}
                {externalNavLinks.map((link) => (
                  <DropdownMenuItem key={link.url} asChild>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="items-center gap-0.5 focus:bg-accent-3"
                    >
                      {link.text}
                      <ArrowTopRightIcon className="icon" aria-hidden />
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-0.5">
            <div className="site-quick-start">
              <QuickStart>
                <Button size="sm">Quick start</Button>
              </QuickStart>
            </div>
            <Button
              type="button"
              variant="pill"
              size="icon"
              className="xl:hidden"
              aria-label="Search docs"
              onClick={() => setSearchOpen(true)}
            >
              <MagnifyingGlassIcon className="icon" aria-hidden />
            </Button>
            <Button
              type="button"
              variant="pill"
              size="sm"
              className="hidden xl:inline-flex"
              aria-label="Search docs"
              onClick={() => setSearchOpen(true)}
            >
              <MagnifyingGlassIcon className="icon" aria-hidden />
              <span>Search</span>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <Button
              asChild
              variant="pill"
              size="icon"
              className="hidden sm:inline-flex"
            >
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
              >
                <GitHubLogoIcon className="icon" aria-hidden />
              </a>
            </Button>
            <SgdClock locale="en" />
            <Button
              ref={menuTriggerRef}
              type="button"
              variant="pill"
              size="icon"
              className="lg:hidden"
              aria-label="Menu"
              aria-haspopup="dialog"
              aria-expanded={openMobile}
              aria-controls="docs-mobile-menu"
              onClick={() => setOpenMobile(!openMobile)}
            >
              <span className="relative inline-flex size-1 items-center justify-center">
                <HamburgerMenuIcon
                  className={cn(
                    "icon absolute transition duration-150 ease-out motion-reduce:transition-none",
                    openMobile ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                  )}
                  aria-hidden
                />
                <Cross2Icon
                  className={cn(
                    "icon absolute transition duration-150 ease-out motion-reduce:transition-none",
                    openMobile
                      ? "rotate-0 opacity-100"
                      : "-rotate-90 opacity-0",
                  )}
                  aria-hidden
                />
              </span>
            </Button>
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
