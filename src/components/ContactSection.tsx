import { motion } from "framer-motion";
import { Linkedin, Mail, Github, Copy, Check } from "lucide-react";
import { useState } from "react";

const contactOptions = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/sanjivani-jamkar-794b0a307",
    href: "https://www.linkedin.com/in/sanjivani-jamkar-794b0a307",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sanjivani.jamkar23@spit.ac.in",
    href: "mailto:sanjivani.jamkar23@spit.ac.in",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Sanjivani-Jamkar28",
    href: "https://github.com/Sanjivani-Jamkar28",
  },
];

const ContactSection = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, value: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="bg-background py-10 px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[800px]">
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Get in Touch
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 rounded-full bg-primary" />
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          {contactOptions.map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="group relative flex w-full max-w-[600px] items-center gap-5 rounded-2xl border-2 border-[#5C4033]/20 bg-[#5C4033]/5 p-6 transition-all hover:border-[#5C4033]/40 hover:bg-[#5C4033]/10"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#5C4033] text-white">
                <Icon size={24} />
              </div>
              
              <div className="flex flex-col overflow-visible">
                <span className="text-xs font-bold uppercase tracking-widest text-[#5C4033]/60">
                  {label}
                </span>
                <span className="font-body text-sm font-medium text-[#5C4033] break-all sm:break-normal">
                  {value}
                </span>
              </div>

              <button
                onClick={(e) => handleCopy(e, value)}
                className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5C4033]/40 transition-colors hover:bg-[#5C4033]/20 hover:text-[#5C4033]"
                title="Copy to clipboard"
              >
                {copied === value ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
