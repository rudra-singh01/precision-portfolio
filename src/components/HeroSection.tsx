import { motion } from 'framer-motion';
import { ArrowDown, BarChart3, Database, TrendingUp, PieChart, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FloatingIcon = ({ 
  icon: Icon, 
  className, 
  delay = 0 
}: { 
  icon: React.ComponentType<{ className?: string }>; 
  className: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay + 0.8, duration: 0.6, type: 'spring' }}
    className={`absolute ${className}`}
  >
    <motion.div
      animate={{ 
        y: [0, -15, 0],
        rotate: [0, 5, 0]
      }}
      transition={{ 
        duration: 4 + delay, 
        repeat: Infinity, 
        ease: 'easeInOut' 
      }}
      className="p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border glow-primary-subtle"
    >
      <Icon className="w-6 h-6 text-primary" />
    </motion.div>
  </motion.div>
);

export const HeroSection = () => {
  const handleScrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      {/* Floating Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(190 100% 50% / 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(190 100% 50% / 0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Floating Icons */}
      <FloatingIcon icon={BarChart3} className="top-1/4 left-[10%] hidden lg:block" delay={0} />
      <FloatingIcon icon={Database} className="top-1/3 right-[12%] hidden lg:block" delay={0.2} />
      <FloatingIcon icon={TrendingUp} className="bottom-1/3 left-[15%] hidden lg:block" delay={0.4} />
      <FloatingIcon icon={PieChart} className="bottom-1/4 right-[10%] hidden lg:block" delay={0.6} />
      <FloatingIcon icon={Activity} className="top-1/2 right-[20%] hidden lg:block" delay={0.3} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Available for opportunities</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6"
          >
            <span className="block text-foreground">Transforming Data</span>
            <span className="block gradient-text pb-4">Into Insights</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Data Analyst specializing in <span className="text-foreground font-medium">SQL</span>, <span className="text-foreground font-medium">Python</span>, <span className="text-foreground font-medium">Power BI</span>, and <span className="text-foreground font-medium">Machine Learning</span>. 
            I help businesses make data-driven decisions through compelling visualizations and actionable analytics.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="lg" 
              className="w-full sm:w-auto px-8 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary-subtle"
              onClick={handleScrollToProjects}
            >
              View My Work
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto px-8 border-border hover:bg-secondary text-foreground"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get In Touch
            </Button>
          </motion.div>

          {/* Stats - Fresher appropriate */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50"
          >
            {[
              { value: '10+', label: 'Projects Completed' },
              { value: '5+', label: 'Certifications' },
              { value: '100%', label: 'Dedication' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
