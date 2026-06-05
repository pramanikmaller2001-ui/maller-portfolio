import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import ThemeToggle from "./ThemeToggle";
import { personalInfo } from "../../data/portfolioData";
import { useActiveSection } from "../../hooks/useActiveSection";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const activeSection = useActiveSection();

  return (
    <header
      className="
        sticky
        top-0
        z-50
        backdrop-blur-lg
        border-b
        border-slate-200
        dark:border-slate-800
        bg-white/80
        dark:bg-slate-950/80
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          items-center
          justify-between
        "
      >
        <a
          href="#home"
          className="
            font-bold
            text-xl
            hover:text-primary
            transition-colors
          "
        >
          {personalInfo.name}
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => {
            const sectionId = item.href.replace("#", "");

            const isActive =
              activeSection === sectionId;

            return (
              <a
                key={item.label}
                href={item.href}
                className={`
                  text-sm
                  transition-all
                  duration-200
                  pb-1
                  border-b-2
                  ${
                    isActive
                      ? "text-primary font-semibold border-primary"
                      : "border-transparent hover:text-primary"
                  }
                `}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="/resume/Maller_Pramanik_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="
              px-4
              py-2
              rounded-lg
              bg-primary
              text-white
              text-sm
              hover:opacity-90
              transition
            "
          >
            Resume
          </a>

          <ThemeToggle />
        </nav>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? (
              <FiX size={24} />
            ) : (
              <FiMenu size={24} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            lg:hidden
            px-6
            pb-6
            flex
            flex-col
            gap-4
            bg-white
            dark:bg-slate-950
          "
        >
          {navLinks.map((item) => {
            const sectionId = item.href.replace("#", "");

            const isActive =
              activeSection === sectionId;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`
                  transition-colors
                  ${
                    isActive
                      ? "text-primary font-semibold"
                      : ""
                  }
                `}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="/resume/Maller_Pramanik_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="
              mt-2
              px-4
              py-2
              rounded-lg
              bg-primary
              text-white
              text-center
            "
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
}