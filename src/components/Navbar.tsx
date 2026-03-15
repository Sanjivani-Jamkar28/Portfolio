import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const navLinks = ["Home", "About", "Projects", "Contact"];

const Navbar = () => {
  const handleClick = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-nav text-nav-foreground"
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center">
          <img src={logo} alt="SJ Logo" className="h-12 w-12" />
        </a>
        <ul className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleClick(link)}
                className="font-body text-sm font-medium tracking-wider text-nav-foreground/80 transition-colors hover:text-nav-foreground"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
