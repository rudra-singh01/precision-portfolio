import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Database, 
  Code2, 
  FileSpreadsheet,
  BarChart3
} from 'lucide-react';

const coreSkills = [
  {
    name: 'SQL (MySQL)',
    icon: Database,
    level: 90,
    description: 'Optimised joins, data modeling, and large dataset querying',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Python',
    icon: Code2,
    level: 90,
    description: 'EDA, feature engineering, and analytics workflows',
    color: 'from-violet-500 to-purple-500',
  },
  {
    name: 'Power BI',
    icon: BarChart3,
    level: 88,
    description: 'Interactive dashboards, KPIs, and business storytelling',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    name: 'Excel',
    icon: FileSpreadsheet,
    level: 85,
    description: 'Advanced formulas, pivot tables, and reporting support',
    color: 'from-emerald-500 to-green-500',
  },
];

const skillCategories = [
  {
    title: 'Data Analysis & Programming',
    items: ['Python', 'Pandas', 'NumPy', 'EDA', 'Feature Engineering', 'Google Colab'],
  },
  {
    title: 'Visualization & BI',
    items: ['Power BI', 'DAX', 'Power Query', 'Matplotlib', 'Seaborn', 'Tableau'],
  },
  {
    title: 'Databases & Querying',
    items: ['SQL', 'MySQL', 'Data Cleaning', 'Data Transformation', 'Dataset Joining'],
  },
  {
    title: 'Business & Reporting',
    items: ['KPI Design', 'Dashboard Design', 'Trend Analysis', 'Profit Analysis', 'Retention Analysis'],
  },
];

const SkillCard = ({ skill, index }: { skill: typeof coreSkills[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.02, y: -8 }}
      className="card-premium p-6 sm:p-8 group relative overflow-hidden"
    >
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className={`p-4 rounded-2xl bg-gradient-to-br ${skill.color} shadow-lg`}>
            <skill.icon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground">
              {skill.name}
            </h3>
            <p className="text-sm text-muted-foreground">{skill.description}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">Proficiency</span>
            <span className="text-lg font-bold gradient-text">{skill.level}%</span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : {}}
              transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(190 100% 50%) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-medium text-primary tracking-wider uppercase mb-4"
          >
            My Toolkit
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A professional analytics toolkit spanning data extraction, transformation,
            visualization, and business-focused insight generation.
          </p>
        </motion.div>

        {/* Core Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreSkills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* All Skills by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category) => (
            <div key={category.title} className="card-premium p-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground">
            <span className="text-foreground font-medium">Professional focus:</span> solving
            business problems through clean data workflows, clear dashboards, and actionable insights.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
