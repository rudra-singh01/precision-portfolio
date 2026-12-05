import { motion } from 'framer-motion';
import { BarChart3, Braces, FileSpreadsheet, Search } from 'lucide-react';

const groups = [
  {
    number: '01',
    title: 'Query & prepare',
    icon: Braces,
    description: 'Build clean, analysis-ready datasets from raw, relational data.',
    skills: ['SQL', 'PostgreSQL', 'Python', 'Pandas', 'NumPy', 'ETL'],
  },
  {
    number: '02',
    title: 'Analyse & explain',
    icon: BarChart3,
    description: 'Find patterns, test assumptions and make the result easy to act on.',
    skills: ['Exploratory analysis', 'Statistical analysis', 'Matplotlib', 'Seaborn'],
  },
  {
    number: '03',
    title: 'Report & visualise',
    icon: FileSpreadsheet,
    description: 'Turn business questions into practical reporting and dashboards.',
    skills: ['Power BI', 'DAX', 'Advanced Excel', 'VLOOKUP / XLOOKUP', 'MIS reporting'],
  },
  {
    number: '04',
    title: 'Research & verify',
    icon: Search,
    description: 'Trace information to credible sources and keep records dependable.',
    skills: ['Open-source research', 'Source verification', 'Data validation', 'Quality control', 'AML / PEP'],
  },
];

export const SkillsSection = () => (
  <section id="toolkit" className="section section-ink">
    <div className="section-wrap">
      <motion.div
        className="section-heading section-heading-light"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-index">02 / TOOLKIT</span>
        <div>
          <h2>A practical toolkit.<br /><em>Applied with purpose.</em></h2>
          <p className="section-lede">
            Tools are only useful when they lead to accurate, understandable answers.
          </p>
        </div>
      </motion.div>

      <div className="skill-grid">
        {groups.map((group, index) => (
          <motion.article
            className="skill-card"
            key={group.number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="skill-card-top">
              <span className="skill-number">{group.number}</span>
              <group.icon size={19} strokeWidth={1.5} />
            </div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="skill-tags">
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
      <div className="toolkit-foot">
        <span>CORE PRINCIPLE</span>
        <p>Source carefully. Validate thoroughly. Communicate clearly.</p>
      </div>
    </div>
  </section>
);
