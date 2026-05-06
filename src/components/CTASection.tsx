import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const valuePoints = [
  'Dashboard development for business KPIs',
  'SQL + Python workflows for clean analysis-ready data',
  'Actionable insights for growth, cost, and retention decisions',
];

export const CTASection = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      {/* Soft glow accents */}
      <motion.div
        animate={{ 
          scale: [1, 1.12, 1],
          opacity: [0.12, 0.2, 0.12]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          scale: [1.08, 1, 1.08],
          opacity: [0.1, 0.18, 0.1]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="card-premium p-8 sm:p-12 text-center">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-8"
            >
              <MessageSquare className="w-8 h-8 text-primary" />
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4"
            >
              Ready to Turn Data into Decisions?
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              I help teams and businesses translate raw data into clear dashboards, meaningful trends,
              and strategic actions. Let's discuss your analytics requirement.
            </motion.p>

            {/* Value Points */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="grid sm:grid-cols-3 gap-3 mb-10 text-left"
            >
              {valuePoints.map((point) => (
                <div
                  key={point}
                  className="rounded-xl border border-border/70 bg-secondary/40 px-4 py-3 text-sm text-secondary-foreground"
                >
                  {point}
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button 
                asChild
                size="lg" 
                className="w-full sm:w-auto px-8 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary-subtle gap-2"
              >
                <a href="mailto:dev.rudra812006@gmail.com">
                  <Mail className="w-5 h-5" />
                  Start a Conversation
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button 
                asChild
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto px-8 border-primary/30 hover:border-primary text-foreground hover:bg-primary/10 gap-2"
              >
                <a href="mailto:dev.rudra812006@gmail.com?subject=Schedule%20a%20Call">
                  <CalendarCheck2 className="w-5 h-5" />
                  Schedule a Call
                </a>
              </Button>
            </motion.div>

            {/* Email */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-sm text-muted-foreground"
            >
              Prefer email? Reach out directly at{' '}
              <a 
                href="mailto:dev.rudra812006@gmail.com" 
                className="text-primary hover:underline transition-colors"
              >
                dev.rudra812006@gmail.com
              </a>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
