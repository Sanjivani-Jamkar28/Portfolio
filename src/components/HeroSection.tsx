import { motion } from "framer-motion";
import { Linkedin, Mail, Github } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const socials = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/sanjivani-jamkar-794b0a307",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:sanjivani.jamkar23@spit.ac.in", label: "Email" },
  {
    icon: Github,
    href: "https://github.com/Sanjivani-Jamkar28",
    label: "GitHub",
  },
];

const HeroSection = () => {
  return (
    <section id="home" className="min-h-[calc(100vh-64px)] bg-background">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-y-8 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 md:gap-x-8 md:gap-y-0 md:px-16 lg:gap-x-10 lg:px-24 xl:px-32">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-2 w-full text-center md:order-1 md:text-left"
        >
          <p className="font-body text-[clamp(1rem,1.2vw,1.25rem)] font-light text-muted-foreground">
            Hi There,
          </p>
          <h1 className="mt-1 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] text-foreground">
            I'm Sanjivani Jamkar
          </h1>
          <p className="mx-auto mt-6 max-w-[42ch] font-body text-[clamp(0.95rem,1.3vw,1.125rem)] leading-relaxed text-muted-foreground md:mx-0">
            I'm passionate about coding and web development. I love turning
            ideas into functional websites and improving my skills by building
            real-world projects.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#about"
              className="rounded-full border-2 border-primary bg-primary px-6 py-2.5 font-body text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
            >
              About Me
            </a>
            <a
              href="#projects"
              className="rounded-full border-2 border-primary px-6 py-2.5 font-body text-sm font-medium text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
            >
              Portfolio
            </a>
          </div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-10 flex justify-center gap-4 md:justify-start"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="order-1 flex w-full justify-center md:order-2 md:justify-end"
        >
          <div className="relative h-[clamp(12rem,30vw,28rem)] w-[clamp(12rem,30vw,28rem)] overflow-hidden rounded-full border-2 border-primary shadow-md">
            <img
              src={profilePhoto}
              alt="Sanjivani Jamkar"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
