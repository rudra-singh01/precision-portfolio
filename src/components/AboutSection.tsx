import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';

const roles = [
  {
    period: 'OCT 2026 — PRESENT',
    role: 'Research Analyst',
    company: 'Zigram',
    location: 'Gurugram, Haryana',
    details: [
      'Build and maintain politically exposed person (PEP) profiles across 195 countries for an AML and compliance database.',
      'Verify identities, appointments, tenure dates, family links and associates using official records, government sources and credible reporting.',
      'Review and classify records by position and country-specific risk definitions; research around 120 profiles each week.',
    ],
  },
  {
    period: 'JAN 2025 — JUL 2025',
    role: 'Software Developer Intern — Data & Reporting',
    company: 'Expo Machine Tools',
    location: 'Noida, Uttar Pradesh',
    details: [
      'Queried client and employee databases with SQL joins and aggregations to support team reporting.',
      'Prepared weekly and monthly MIS reports in Excel, standardising raw data for managers and cross-functional teams.',
      'Built backend API routes connecting the database layer to internal reporting tools.',
    ],
  },
];

const education = [
  { name: 'Bachelor of Commerce', school: 'IGNOU University', period: '2023 — 2026' },
  { name: 'Diploma in Full Stack Development', school: 'ApTech', period: '2023 — 2024' },
];

const credentials = [
  'Tata — GenAI Powered Data Analytics (2026)',
  'HackerRank SQL (Intermediate)',
];

export const AboutSection = () => (
  <section id="experience" className="section section-paper">
    <div className="section-wrap">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-index">01 / EXPERIENCE</span>
        <div>
          <h2>Work that rewards<br /><em>getting the details right.</em></h2>
          <p className="section-lede">
            Research, data quality and reporting—bringing structure to information
            people need to trust.
          </p>
        </div>
      </motion.div>

      <div className="experience-layout">
        <div className="timeline">
          {roles.map((item, index) => (
            <motion.article
              className="role"
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <div className="role-marker"><span /></div>
              <div className="role-meta">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>
              <h3>{item.role}</h3>
              <div className="role-company">{item.company}</div>
              <ul>
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>

        <aside className="credentials">
          <div className="credential-block">
            <div className="aside-heading"><GraduationCap size={17} /> EDUCATION</div>
            {education.map((item) => (
              <div className="education-item" key={item.name}>
                <span className="small-meta">{item.period}</span>
                <h3>{item.name}</h3>
                <p>{item.school}</p>
              </div>
            ))}
          </div>
          <div className="credential-block certification-block">
            <div className="aside-heading"><Award size={16} /> CERTIFICATIONS</div>
            {credentials.map((credential) => (
              <div className="certification-item" key={credential}>
                <span>{credential}</span><ArrowUpRight size={14} />
              </div>
            ))}
          </div>
          <div className="aside-note">
            <span className="note-mark">“</span>
            Good analysis starts with knowing where the data came from.
          </div>
        </aside>
      </div>
    </div>
  </section>
);
