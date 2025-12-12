import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  BarChart3, 
  Database, 
  Code2, 
  Brain, 
  Layers, 
  LineChart,
  FileSpreadsheet,
  GitBranch,
  Cloud,
  Workflow
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Data Visualization',
    icon: BarChart3,
    skills: [
      { name: 'Power BI', level: 95 },
      { name: 'Tableau', level: 90 },
      { name: 'Looker', level: 80 },
    ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Programming',
    icon: Code2,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 95 },
      { name: 'R', level: 75 },
    ],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Analytics & ML',
    icon: Brain,
    skills: [
      { name: 'Statistical Analysis', level: 88 },
      { name: 'Machine Learning', level: 80 },
      { name: 'Predictive Modeling', level: 78 },
    ],
    color: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Data Engineering',
    icon: Database,
    skills: [
      { name: 'ETL Pipelines', level: 85 },
      { name: 'Data Warehousing', level: 82 },
      { name: 'BigQuery', level: 80 },
    ],
    color: 'from-orange-500 to-amber-500',
  },
];

const tools = [
  { name: 'Excel', icon: FileSpreadsheet },
  { name: 'Git', icon: GitBranch },
  { name: 'AWS', icon: Cloud },
  { name: 'Apache Spark', icon: Layers },
  { name: 'Pandas', icon: LineChart },
  { name: 'Airflow', icon: Workflow },
];

const SkillCard = ({ category, index }: { category: typeof skillCategories[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="card-premium p-6 sm:p-8 group"
    >
      <div className="flex items-start gap-4 mb-6">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10`}>
          <category.icon className="w-6 h-6 text-foreground" />
        </div>
        <h3 className="text-xl font-heading font-semibold text-foreground">
          {category.title}
        </h3>
      </div>

      <div className="space-y-5">
        {category.skills.map((skill, skillIndex) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
              <span className="text-sm text-muted-foreground">{skill.level}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 1, delay: 0.3 + skillIndex * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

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
            className="text-sm font-medium text-primary tracking-wider uppercase"
          >
            Expertise
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mt-4 mb-6">
            Skills & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for extracting insights from complex datasets
            and delivering impactful business intelligence solutions.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-lg font-medium text-muted-foreground mb-8">
            Additional Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="flex items-center gap-3 px-5 py-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-all duration-300"
              >
                <tool.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
