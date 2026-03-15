import { motion } from "framer-motion";
import { Linkedin, Mail, Github } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/sanjivani-jamkar-794b0a307", label: "LinkedIn" },
  { icon: Mail, href: "mailto:sanjivani.jamkar23@spit.ac.in", label: "Email" },
  { icon: Github, href: "https://github.com/Sanjivani-Jamkar28", label: "GitHub" },
];

const HeroSection = () => {
  return (
    <section id="home" className="min-h-[calc(100vh-64px)] bg-background">
      <div className="container mx-auto flex flex-col-reverse items-center gap-12 px-6 py-16 md:flex-row md:py-24 lg:gap-20">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 text-center md:text-left"
        >
          <p className="font-body text-lg font-light text-muted-foreground">Hi There,</p>
          <h1 className="mt-1 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            I'm Sanjivani Jamkar
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-muted-foreground md:text-lg">
            I'm passionate about coding and web development.
            I love turning ideas into functional websites and
            improving my skills by building real-world projects.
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
          className="flex flex-1 justify-center"
        >
          <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-primary shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96">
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
