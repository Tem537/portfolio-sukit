"use client";

import { useTranslations } from "@/i18n/context";
import { Link, usePathname } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { LocaleSwitcher } from "./LocaleSwitcher";

const navKeys = [
  "home",
  "about",
  "experience",
  "education",
  "projects",
  "certificates",
  "contact",
] as const;

const pathMap: Record<(typeof navKeys)[number], string> = {
  home: "/",
  about: "/about",
  experience: "/experience",
  education: "/education",
  projects: "/projects",
  certificates: "/certificates",
  contact: "/contact",
};

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });
  const indicatorX = useTransform(progress, (v) => `${v * 100}%`);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70 shadow-sm"
          : "bg-transparent backdrop-blur-none border-b-transparent"
      )}
    >
      <div className="relative h-1 w-full overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary/60 origin-left shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ scaleX: progress }}
        />
        <motion.div
          className="absolute top-0.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-background shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          style={{ x: indicatorX }}
        />
      </div>

      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <motion.span
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-xl font-bold bg-gradient-to-r from-primary via-primary/70 to-primary/40 bg-clip-text text-transparent logo-shimmer"
          >
            {t("brand")}
          </motion.span>
        </Link>

        <div className="hidden md:flex items-center space-x-1">
          {navKeys.map((key) => {
            const href = pathMap[key];
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative px-4 py-2 rounded-md text-sm font-medium transition-colors group",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{t(key)}</span>
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-primary transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
          <LocaleSwitcher />
        </div>

        <div className="flex md:hidden items-center gap-2">
          <LocaleSwitcher />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">{t("toggleMenu")}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="mt-8 flex flex-col space-y-3">
                {navKeys.map((key, index) => {
                  const href = pathMap[key];
                  const isActive = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index }}
                    >
                      <Link
                        href={href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "block px-4 py-3 rounded-md text-lg font-medium transition-colors",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                      >
                        {t(key)}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
