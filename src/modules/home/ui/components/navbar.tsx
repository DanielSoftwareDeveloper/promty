"use client";

import Link from "next/link";
import Image from "next/image";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";

import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";
import { Button } from "@/components/ui/button";
import { UserControl } from "@/components/user-control";
import { siteConfig } from "@/config/site";
import { ModeToggle } from "@/components/theme/ModeToggle";
import NavbarRoutes from "./NavbarRoutes";
import Sidebar from "./Sidebar";

export const Navbar = () => {
  const isScrolled = useScroll();

  return (
    <nav
      className={cn(
        "p-4 bg-transparent fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b border-transparent mt-2",
        isScrolled && "bg-background border-border mt-0"
      )}
    >
      <div className="max-w-5xl mx-auto w-full flex items-center">
        <Link href="/" className="flex flex-1 items-center gap-2">
          <Image src="/logo.svg" alt={siteConfig.name} width={30} height={30} />
          <span className={`font-semibold text-xl`}>{siteConfig.name}</span>
        </Link>
        <div className="hidden lg:flex flex-1 justify-center">
          <NavbarRoutes />
        </div>
        <div className="hidden lg:flex flex-1 items-center justify-end gap-x-4">
          <SignedOut>
            <div className="flex gap-2">
              <SignUpButton>
                <Button variant="outline" size="sm">
                  Sign up
                </Button>
              </SignUpButton>
              <SignInButton>
                <Button size="sm">Sign in</Button>
              </SignInButton>
            </div>
          </SignedOut>
          <SignedIn>
            <UserControl />
          </SignedIn>
          <ModeToggle />
        </div>
        <Sidebar />
      </div>
    </nav>
  );
};
