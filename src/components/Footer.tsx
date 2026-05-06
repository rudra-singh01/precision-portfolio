import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Mail, href: 'mailto:dev.rudra812006@gmail.com', label: 'Email' },
];

const navItems = ['About', 'Skills', 'Projects', 'Contact'];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 sm:py-20 border-t border-border overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.03] via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-premium p-8 sm:p-10"
        >
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 items-start">
            {/* Brand */}
            <div>
              <motion.a
                href="#hero"
                className="text-2xl font-heading font-bold gradient-text"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#hero');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Rudra Singh
              </motion.a>
              <p className="mt-3 text-sm text-muted-foreground max-w-xs">
                Data Analyst focused on transforming complex datasets into clear dashboards and
                actionable business insights.
              </p>
            </div>

            {/* Quick Links */}
            <motion.nav
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                Quick Links
              </h3>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(
                        `#${item.toLowerCase() === 'about' ? 'hero' : item.toLowerCase()}`,
                      );
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.nav>

            {/* Connect */}
            <div>
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                Connect
              </h3>
              <div className="flex items-center gap-3 mb-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.08, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:bg-primary/10 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.a>
                ))}
              </div>
              <a
                href="mailto:dev.rudra812006@gmail.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                dev.rudra812006@gmail.com
              </a>
            </div>
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="mt-8 pt-6 border-t border-border/70 text-sm text-muted-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <span>© {currentYear} Rudra Singh. All rights reserved.</span>
            <span>Built for analytics, reporting, and impact.</span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};
