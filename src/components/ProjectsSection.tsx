import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, MapPin, TrendingUp } from 'lucide-react';

const projects = [
  {
    number: '01',
    type: 'SQL · POWER BI · DAX',
    title: 'Airbnb, at a city scale.',
    description:
      'Analysed 200,000+ listings and reviews across 10 cities. Built a Power BI dashboard with 10 DAX measures, making it possible to explore performance by region and city.',
    outcome: '200,000+ listings & reviews',
    visual: 'airbnb-visual',
  },
  {
    number: '02',
    type: 'PYTHON · SQL · FORECASTING',
    title: 'Looking ahead at sales.',
    description:
      'Built a time-series model to forecast monthly sales, with a reported MAPE of 6.5%.',
    outcome: '6.5% MAPE',
    visual: 'forecast-visual',
  },
];

const ProjectVisual = ({ kind }: { kind: string }) => (
  <div className={`project-visual ${kind}`} aria-hidden="true">
    {kind === 'airbnb-visual' ? (
      <>
        <div className="visual-topline"><span>LISTINGS BY CITY</span><span>10 CITIES <MapPin size={12} /></span></div>
        <div className="city-bars">
          {[44, 66, 52, 83, 61, 93, 72, 55, 77, 64].map((height, index) => (
            <div className="city-bar-wrap" key={index}>
              <span className="city-bar" style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }} />
              <span className="city-bar-label">{String(index + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
        <div className="visual-caption"><span>REGIONAL OVERVIEW</span><span>200K+ RECORDS</span></div>
      </>
    ) : (
      <>
        <div className="visual-topline"><span>MONTHLY SALES</span><span>FORECAST <TrendingUp size={13} /></span></div>
        <div className="forecast-chart">
          <div className="chart-grid-lines"><i /><i /><i /><i /></div>
          <svg viewBox="0 0 400 150" preserveAspectRatio="none">
            <path className="chart-area" d="M0 125 C28 115 38 96 65 105 S105 72 130 90 S172 52 198 72 S228 63 250 57 S286 48 305 58 S348 22 370 34 S389 15 400 14 L400 150 L0 150 Z" />
            <path className="chart-line" d="M0 125 C28 115 38 96 65 105 S105 72 130 90 S172 52 198 72 S228 63 250 57 S286 48 305 58 S348 22 370 34 S389 15 400 14" />
            <path className="forecast-line" d="M305 58 C330 44 348 22 370 34 S389 15 400 14" />
          </svg>
          <span className="forecast-label"><BarChart3 size={12} /> 6.5% MAPE</span>
        </div>
        <div className="visual-caption"><span>ACTUALS → FORECAST</span><span>MONTHLY VIEW</span></div>
      </>
    )}
  </div>
);

export const ProjectsSection = () => (
  <section id="selected-work" className="section section-paper">
    <div className="section-wrap">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-index">03 / SELECTED WORK</span>
        <div>
          <h2>From raw rows<br /><em>to useful answers.</em></h2>
          <p className="section-lede">
            A closer look at the questions, methods and outcomes behind my work.
          </p>
        </div>
      </motion.div>

      <div className="project-list">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${index % 2 ? 'project-card-reverse' : ''}`}
            data-cursor="READ"
            key={project.number}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
          >
            <ProjectVisual kind={project.visual} />
            <div className="project-copy">
              <div className="project-kicker"><span>{project.number}</span>{project.type}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-outcome">
                <span>{project.outcome}</span><ArrowUpRight size={15} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="project-note">
        Project details reflect the work and results listed on my résumé.
      </p>
    </div>
  </section>
);
