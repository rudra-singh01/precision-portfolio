import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'ola Analytics Dashboard',
    description: 'Built a Power BI dashboard to analyse OLA ride bookings, cancellations, revenue trends, and customer ratings. Evaluated booking success rates, driver vs customer cancellations, vehicle-type performance, and daily demand patterns using DAX and Power Query for operational and revenue insights.',
    image: 'https://ik.imagekit.io/e2chvlkmnb/Ola-Dasgboard-Screenshot.png',
    tags: ['Power BI', 'DAX', 'SQL'],
    metrics: 'analysis',
    year: '2025',
  },
  {
    id: 2,
    title: 'Banking Analytics Dashboard',
    description: 'Developed an interactive Banking Analytics Dashboard to monitor loan and deposit portfolios, analysing NPL ratios, delinquency ageing, concentration risk, CASA ratio, deposit inflows/outflows, and maturity profiles. Enabled branch, product, and customer-level drill-downs to support credit risk, liquidity, and portfolio performance analysis.',
    image: 'https://ik.imagekit.io/e2chvlkmnb/Banking-dashbaord.png',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Tableau'],
    metrics: 'analysis',
    year: '2025',
  },
  {
    id: 3,
    title: 'Blinkit Analytics Dashboard',
    description: 'Developed a Power BI dashboard to analyse Blinkit’s retail sales performance, tracking total sales, average sales, item volume, and customer ratings. Evaluated outlet performance by location, size, and type, along with item-category contribution and historical sales trends to support data-driven retail decisions.',
    image: 'https://ik.imagekit.io/e2chvlkmnb/Blinkit-dashbaord.png',
    tags: ['Excel', 'SQL', 'Power Bi', ],
    metrics: 'analysis',
    year: '2025',
  },
  {
    id: 4,
    title: 'E-commerce Store Analysis',
    description: 'Analysed 10,000+ e-commerce orders using Python to uncover monthly sales trends, profit patterns, and category-level performance. Engineered features such as category groupings and monthly sales bands, and built visualisations (bar, line, and pie charts) to communicate profit margins and sales insights.',
    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    tags: ['Python', 'Pandas', 'Matplotlib','Google Colab'],
    metrics: '10,000+ orders',
    year: '2026',
  },
  {
    id: 5,
    title: 'Airbnb Analysis Dashboard',
    description: 'Queried and joined two large tables spanning over 2,00,000+ rows across 2 years and 10 cities using optimised SQL joins to build consistent analysis-ready datasets. Built 10 dynamic Power BI measures and KPIs, and designed multipage dashboards for drill-down analysis by region, reviews, and cities.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    tags: ['SQL', 'Power BI','Excel'],
    metrics: '2,00,000+ rows',
    year: '2026',
  },
  {
    id: 6,
    title: 'Customer Churn Analysis',
    description: 'Conducted EDA on customer datasets using Python and Pandas to identify churn drivers and behavioural patterns, then cleaned, transformed, and engineered features for analysis-ready data. Built visualisations with Matplotlib and Seaborn (including heatmaps and distribution plots) to communicate churn trends and support data-driven retention strategies.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['Python', 'Pandas', 'EDA', 'Matplotlib', 'Seaborn','Google Colab'],
    metrics: 'retention insights',
    year: '2026',
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -50 : 50, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, x, scale }}
      className="relative"
    >
      <div className="card-premium overflow-hidden group">
        {/* Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-secondary">
          {/* Project Image */}
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-gray-900/40 to-black/50" />
          {/* Project ID overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-heading font-bold text-white/40 drop-shadow-lg">
              0{project.id}
            </div>
          </div>
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <Button size="sm" variant="outline" className="gap-2 border-primary/50 text-foreground hover:bg-primary/10">
              <ExternalLink className="w-4 h-4" />
              View
            </Button>
            <Button size="sm" variant="outline" className="gap-2 border-primary/50 text-foreground hover:bg-primary/10">
              <Github className="w-4 h-4" />
              Code
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-primary">{project.year}</span>
            <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
              {project.metrics}
            </span>
          </div>

          <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section id="projects" ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-primary tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mt-4 mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of data analytics projects showcasing my expertise in
            transforming complex data into actionable business insights.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Timeline Line - Desktop */}
          <div
            ref={timelineRef}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden lg:block"
          >
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary via-primary to-primary/20"
            />
          </div>

          {/* Projects */}
          <div className="relative space-y-12 lg:space-y-24">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`relative lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:ml-0' : 'lg:ml-auto'
                  }`}
              >
                {/* Timeline Node - Desktop */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className={`absolute top-[25.5px] z-10 hidden lg:flex items-center justify-center w-4 h-4 bg-primary rounded-full glow-primary-subtle ${index % 2 === 0 ? '-right-[2.5rem]' : '-left-[2.5rem]'
                    }`}
                >
                  <div className="w-2 h-2 bg-background rounded-full" />
                </motion.div>

                {/* Connector Line - Desktop */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className={`absolute top-[2.1rem] hidden lg:block h-px w-8 bg-primary/50 origin-${index % 2 === 0 ? 'left' : 'right'} ${index % 2 === 0 ? '-right-8' : '-left-8'
                    }`}
                />

                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <Button variant="outline" size="lg" className="gap-2 border-primary/30 hover:border-primary text-foreground hover:bg-primary/10">
            View All Projects
            <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
