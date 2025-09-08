"use client";
import { Link } from "react-router-dom";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo, 
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";

export default function NavbarDemo() {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "Job Filter", link: "/job-filter" },
    { name: "AI Resume Analysis", link: "/ai-resume-analysis" },
    { name: "Mentor", link: "/mentor" },
    { name: "AI based exam prep", link: "/ai-based-exam-prep" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <Navbar className="top-0 left-0 z-50 w-full">
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems
            items={navItems.map((item) => ({
              ...item,
              component: ({ children, ...props }) => (
                <Link to={item.link} {...props}>
                  {children}
                </Link>
              ),
            }))}
          />
          <div className="flex items-center gap-4">
            <NavbarButton variant="secondary">Login</NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isMobileMenuOpen}
            />
          </MobileNavHeader>

          {/* Replace MobileNavMenu with a simple div */}
          {isMobileMenuOpen && (
            <div className="absolute top-full left-0 w-full bg-white dark:bg-black shadow-md flex flex-col gap-2 p-4 z-50">
              {navItems.map((item, idx) => (
                <Link
                  key={`mobile-link-${idx}`}
                  to={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-md px-4 py-2 text-lg font-medium text-neutral-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {item.name}
                </Link>
              ))}
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full mt-2"
              >
                Login
              </NavbarButton>
            </div>
          )}
        </MobileNav>
      </Navbar>

      {/* Overlay blur when mobile menu is open */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <DummyContent />
    </div>
  );
}

const DummyContent = () => {
  return <div className="h-[100px]" />; // just for scrolling
};
