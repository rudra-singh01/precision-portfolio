import { motion } from 'framer-motion';
import { GraduationCap, Target, Sparkles, Code2 } from 'lucide-react';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Fresh Graduate',
    description: 'Recently completed my education with a strong foundation in data analysis and programming.'
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Passionate about turning raw data into meaningful insights that drive business decisions.'
  },
  {
    icon: Sparkles,
    title: 'Quick Learner',
    description: 'Eager to learn new technologies and methodologies in the ever-evolving data landscape.'
  },
  {
    icon: Code2,
    title: 'Technical Skills',
    description: 'Proficient in SQL, Python, Power BI, and Excel with hands-on project experience.'
  }
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Hi, I'm <span className="gradient-text">Rudra Singh</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A passionate fresher Data Analyst eager to kickstart my career in the world of data. 
              I love exploring datasets, finding patterns, and creating visualizations that tell compelling stories.
            </p>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-sm">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                  My Journey
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  As a fresh graduate, I've developed a strong foundation in data analysis through 
                  academic projects and self-learning. I'm proficient in tools like 
                  <span className="text-foreground font-medium"> SQL</span>, 
                  <span className="text-foreground font-medium"> Python</span>, 
                  <span className="text-foreground font-medium"> Power BI</span>, and 
                  <span className="text-foreground font-medium"> Excel</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in continuous learning and am always excited to take on new challenges. 
                  My goal is to leverage data to help organizations make informed decisions and 
                  drive meaningful impact.
                </p>
              </div>

              {/* Stats for Fresher */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '10+', label: 'Projects' },
                  { value: '5+', label: 'Certifications' },
                  { value: '100%', label: 'Dedication' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-card/30 border border-border/50"
                  >
                    <div className="text-2xl font-heading font-bold gradient-text mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="p-5 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="text-base font-heading font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
