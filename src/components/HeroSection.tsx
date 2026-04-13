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
    <section
      id="home"
      className="flex min-h-[calc(100vh-64px)] items-center bg-background"
    >
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 justify-items-center items-center gap-y-8 px-6 py-12 sm:px-8 sm:py-14 md:min-h-[calc(100vh-64px)] md:grid-cols-2 md:justify-items-stretch md:content-center md:gap-x-14 md:gap-y-0 md:px-8 md:py-0 lg:gap-x-18 lg:px-2">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-2 flex w-full items-center justify-center text-center md:order-1 md:justify-self-end md:pl-2 md:text-left lg:pl-4"
        >
          <div className="w-full max-w-[540px]">
            <div className="space-y-3">
              <p className="text-[clamp(0.95rem,1vw,1.05rem)] font-medium tracking-[0.08em] text-foreground/75">
                Hi There,
              </p>
              <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.04] text-foreground">
                I'm Sanjivani Jamkar
              </h1>
              <p className="mx-auto max-w-[42ch] text-[clamp(0.98rem,1.3vw,1.12rem)] leading-[1.68] text-foreground/85 md:mx-0">
                I'm passionate about coding and web development. I love turning
                ideas into functional websites and improving my skills by
                building real-world projects.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#about"
                className="inline-flex h-11 items-center rounded-xl border-2 border-primary bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                About Me
              </a>
              <a
                href="#projects"
                className="inline-flex h-11 items-center rounded-xl border-2 border-primary px-6 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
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
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="order-1 flex w-full justify-center md:order-2 md:self-center md:justify-self-start md:pr-2 lg:pr-4"
        >
          <div className="relative h-[clamp(12rem,27vw,26rem)] w-[clamp(12rem,27vw,26rem)] overflow-hidden rounded-full border-2 border-primary">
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
