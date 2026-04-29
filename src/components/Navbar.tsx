import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = ["Home", "Projects", "Contact"];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActiveLink = (link: string) => {
    const path = location.pathname;
    const lowerLink = link.toLowerCase();
    if (lowerLink === "projects") return path === "/projects";
    if (lowerLink === "contact") return path === "/contact";
    return path === "/" && lowerLink === "home";
  };

  const handleClick = (id: string) => {
    const lowerId = id.toLowerCase();
    
    if (lowerId === "projects") {
      navigate("/projects");
      setIsMenuOpen(false);
      return;
    }

    if (lowerId === "contact") {
      navigate("/contact");
      setIsMenuOpen(false);
      return;
    }

    if (location.pathname !== "/") {
      navigate("/");
      if (lowerId !== "home") {
        setTimeout(() => {
          const el = document.getElementById(lowerId);
          el?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
      setIsMenuOpen(false);
      return;
    }

    if (lowerId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(lowerId);
      el?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-nav text-nav-foreground"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 sm:px-8 lg:px-0">
        <a
          href={location.pathname === "/projects" ? "/" : "#home"}
          className="flex items-center"
          onClick={(event) => {
            if (location.pathname === "/projects") {
              event.preventDefault();
              navigate("/");
            }
            setIsMenuOpen(false);
          }}
        >
          <img src={logo} alt="SJ Logo" className="h-11 w-11" />
        </a>
        <ul className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <li key={link} className="flex items-center">
              <button
                onClick={() => handleClick(link)}
                className={`rounded-md border px-3 py-2 font-body text-base font-medium leading-none tracking-[0.12em] transition-colors ${isActiveLink(link)
                    ? "border-nav-foreground bg-nav-foreground text-nav"
                    : "border-transparent text-nav-foreground/85 hover:border-nav-foreground/25 hover:bg-nav-foreground/10 hover:text-nav-foreground"
                  }`}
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
                  className={`block w-full rounded-md border px-3 py-3 text-left font-body text-base font-medium leading-none tracking-[0.12em] transition-colors ${isActiveLink(link)
                      ? "border-nav-foreground bg-nav-foreground text-nav"
                      : "border-transparent text-nav-foreground/85 hover:border-nav-foreground/25 hover:bg-nav-foreground/10 hover:text-nav-foreground"
                    }`}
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
