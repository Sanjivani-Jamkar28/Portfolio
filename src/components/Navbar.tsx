import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const navLinks = ["Home", "About", "Projects", "Contact"];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-nav text-nav-foreground"
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="flex items-center"
          onClick={() => setIsMenuOpen(false)}
        >
          <img src={logo} alt="SJ Logo" className="h-12 w-12" />
        </a>
        <ul className="hidden items-center gap-6 sm:flex">
          {navLinks.map((link) => (
            <li key={link} className="flex items-center">
              <button
                onClick={() => handleClick(link)}
                className="font-body text-sm font-medium tracking-wider text-nav-foreground/80 transition-all hover:-translate-y-0.5 hover:text-nav-foreground"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-nav-foreground/25 text-nav-foreground transition-colors hover:bg-nav-foreground/10 sm:hidden"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-nav-foreground/20 bg-nav sm:hidden">
          <ul className="divide-y divide-nav-foreground/20 px-6 py-2">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => handleClick(link)}
                  className="block w-full py-3 text-left font-body text-sm font-medium tracking-wider text-nav-foreground/85 transition-all hover:translate-x-1 hover:text-nav-foreground"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
