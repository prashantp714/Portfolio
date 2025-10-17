import { motion } from 'framer-motion';
import { useState } from 'react';
import ExperienceModal from './ExperienceModal';
import './CompactSections.css';

const experiences = [
  {
    name: 'Loop Health',
    logo: 'https://cdn.prod.website-files.com/619b33946e0527b5a12bec15/61f8edaecca71a1ae15ec68b_loop-logo-moss.svg',
    totalPeriod: 'Mar 2022 - Present (3 years 8 months)',
    latestRole: 'Product Operations Manager',
    highlight: 'Leading HRMS integrations & SaaS deployments',
    positions: [
      {
        title: 'Product Operations Manager',
        period: 'Oct 2024 - Present (1 year 1 month)',
        responsibilities: [
          'Partner cross-functionally during pre/post-sales to translate technical requirements into scalable integration solutions',
          'Drive onboarding process with solutions discovery, technical enablement, and platform integration expertise',
          'Built AI-powered data transformation tool reducing processing time by 96% (4 hours to 10 minutes)',
          'Created custom enrollment platform with AI-powered premium calculations, improving accuracy by 40%',
          'Developed HRIS/HRMS integration tool reducing manual data manipulation by 70%'
        ]
      },
      {
        title: 'Enrollment Manager - Technical Operations',
        period: 'Mar 2022 - Sep 2024 (2 years 7 months)',
        responsibilities: [
          'Orchestrated SaaS products and HRMS API integrations for 200+ customers',
          'Created automated HR reporting tool using Google App Script',
          'Served as technical voice of customer, providing feedback to product and engineering teams'
        ]
      },
      {
        title: 'Operations Manager - Member Data Experience',
        period: 'Sep 2022 - Feb 2023 (6 months)',
        responsibilities: [
          'Managed member data operations and customer experience initiatives'
        ]
      },
      {
        title: 'Operations Manager - Placements',
        period: 'Aug 2022 - Feb 2023 (7 months)',
        responsibilities: [
          'Led placement operations and network management'
        ]
      }
    ]
  },
  {
    name: 'Bentley Systems',
    logo: 'https://www.bentley.com/wp-content/uploads/2022/04/bentley-logo-400X100-black.svg?ver=1691178524',
    totalPeriod: 'Jan 2021 - Feb 2022 (1 year 2 months)',
    latestRole: 'Support Account Manager',
    highlight: 'Managed $30M ARR enterprise accounts',
    positions: [
      {
        title: 'Support Account Manager - Enterprise Accounts',
        period: 'Jan 2021 - Feb 2022 (1 year 2 months)',
        responsibilities: [
          'Managed enterprise accounts with $30M ARR, reducing average resolution time by 25%',
          'Monitored open cases and ensured SLA adherence using SAP-IC and Aha!, improving compliance by 20%',
          'Conducted operational reviews identifying trends, leading to 15% increase in product adoption',
          'Coordinated with Support, Product Management & Development teams for high-priority issue resolution',
          'Contributed to Quarterly Business Reviews using PowerBI and Qlikview'
        ]
      }
    ]
  },
  {
    name: 'Persistent Systems',
    logo: 'https://www.persistent.com/wp-content/themes/persistent/dist/images/Persistent-Header-Logo-Black_460dd8e4.svg',
    totalPeriod: 'Mar 2012 - Jan 2021 (8 years 11 months)',
    latestRole: 'Engineering Lead',
    highlight: '🏆 3 Awards: Rising Star, Team Award, You Made A Difference',
    awards: [
      'You Made A Difference Award',
      'Rising Star',
      'Team Award'
    ],
    positions: [
      {
        title: 'Engineering Lead',
        period: 'Jul 2018 - Jan 2021 (2 years 7 months)',
        responsibilities: [
          'Led group of SMEs supporting cloud-based applications for genomics platforms',
          'Spearheaded benchmarking of analysis algorithms, improving efficiency by 20%',
          'Interfaced with R&D team for bug reporting and product enhancement, decreasing resolution time by 15%',
          'Automated script deployments and routine checks on Linux environment, reducing manual workload by 30%',
          'Enhanced product knowledge through training sessions, increasing team proficiency by 40%'
        ]
      },
      {
        title: 'Team Lead',
        period: 'Feb 2016 - Jun 2018 (2 years 5 months)',
        responsibilities: [
          'Led team of Domain Analysts providing worldwide technical support on genomics platforms',
          'Enhanced product knowledge of Support/Internal teams through training sessions',
          'Handled customer escalations and translated feature requests into functional requirements',
          'Established Sales Order validation process used as framework for resolving customer issues'
        ]
      },
      {
        title: 'Senior Domain Analyst',
        period: 'Jul 2014 - Jan 2016 (1 year 7 months)',
        responsibilities: [
          'Served as SME in team providing Bioinformatics domain support',
          'Trained and developed new colleagues in the team',
          'Established Sales Order validation process framework'
        ]
      },
      {
        title: 'Domain Analyst',
        period: 'Mar 2012 - Jun 2014 (2 years 4 months)',
        responsibilities: [
          'Helped users worldwide analyze MicroArray and NGS based experimental data',
          'Supported clinical and genetic labs on Agilent\'s genomics software platform',
          'Utilized Statistical/Machine Learning methods on high throughput data',
          'Provided technical support and resolved support cases'
        ]
      }
    ]
  },
  {
    name: 'CDAC',
    logo: '/logos/cdac.png',
    totalPeriod: 'Dec 2010 - Dec 2011 (1 year 1 month)',
    latestRole: 'Machine Learning Researcher',
    highlight: '2 published research papers',
    positions: [
      {
        title: 'Machine Learning Researcher',
        period: 'Dec 2010 - Dec 2011 (1 year 1 month)',
        responsibilities: [
          'Worked on Support Vector Machines and Random Forests with 3D Zernike descriptors',
          'Developed algorithms for efficient classification of protein structures',
          'Created methods to identify and predict ligand-binding sites in bacterial lipoproteins',
          'Published 2 research papers in scientific journals'
        ]
      }
    ]
  }
];

const projects = [
  {
    title: 'VerticalizeHR',
    impact: '96% time reduction (4+ hours → 10 minutes)',
    description: 'One of my first full-stack projects built using bolt.new AI assistant. Transforms horizontal HR data into vertical format, eliminating manual Excel formulas. Complex datasets that previously took 4+ hours of manual work now process in under 10 minutes.',
    tech: ['bolt.new', 'Data Transform', 'Full-Stack'],
    link: 'https://meek-pavlova-530453.netlify.app/'
  },
  {
    title: 'Custom Enrollment Platform',
    impact: '40% accuracy improvement',
    description: 'AI-powered enrollment platform with premium calculations for insurance operations, significantly reducing manual intervention.',
    tech: ['AI', 'Claude', 'Full-Stack'],
    link: '#'
  },
  {
    title: 'DataLoom HRMS',
    impact: '70% reduction in manual data processing',
    description: 'Built with bolt.new AI assistant, DataLoom transforms complex HRMS JSON data into structured, analyzable formats. Features smart field detection, advanced rule-based filtering, and professional Excel exports. Supports multiple HRMS formats with automatic field mapping and data normalization.',
    tech: ['bolt.new', 'HRMS', 'Data Transform', 'Rule Engine'],
    link: 'https://delicate-maamoul-88f717.netlify.app/'
  },
  {
    title: 'HR Reporting Dashboard',
    impact: 'Used by 200+ clients',
    description: 'Automated reporting tool built with Google Apps Script delivering real-time insights and status updates, eliminating manual reporting processes.',
    tech: ['Apps Script', 'Dashboard', 'Analytics'],
    link: '#'
  },
];

const publications = [
  { title: 'SVM Prediction of Ligand-binding Sites in Bacterial Lipoproteins', link: 'https://www.eurekaselect.com/article/45806' },
  { title: 'Application of Support Vector Machines in Fungal Genome Annotation', link: 'https://link.springer.com/chapter/10.1007/978-1-4614-2356-0_56' },
];

const certifications = [
  { title: 'Certified Scrum Product Owner® (CSPO®)', issuer: 'Scrum Alliance', year: 'Jul 2024', badge: '/badges/cspo-badge.png', link: 'https://bcert.me/ssfxukgmz' },
  { title: 'AWS Fundamentals: Going Cloud-Native', issuer: 'Coursera', year: 'Apr 2020' },
  { title: 'Technical Support Fundamentals', issuer: 'Coursera', year: 'Apr 2020' },
  { title: '360-Degree Feedback', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Change Management Foundations', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Defining and Achieving Professional Goals', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Developing a Learning Mindset', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'How to Present and Stay on Point (2015)', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Key Account Management', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Managing Stress for Positive Change', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Yammer Essential Training (2019)', issuer: 'LinkedIn Learning', year: 'Jan 2021' },
  { title: 'Certified Professional in HIPAA', issuer: 'Persistent Systems', year: 'Nov 2016' },
];

const skills = {
  'AI & Automation': ['Claude', 'ChatGPT', 'bolt.new', 'Google Apps Script'],
  'Product Operations': ['JIRA', 'Notion', 'FreshDesk', 'Zendesk', 'SAP-IC'],
  'HRMS': ['Keka', 'DarwinBox', 'SAP SuccessFactors', 'Workday'],
  'Data & Analytics': ['PowerBI', 'Qlikview', 'ML', 'Python'],
  'Cloud & DevOps': ['AWS', 'GCP', 'API Integration', 'Linux'],
};

const CompactSections = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCompanyClick = (company) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCompany(null), 300);
  };

  return (
    <div className="compact-sections">
      {/* Experience Section */}
      <section id="experience" className="section experience-section">
        <div className="section-container">
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Experience
          </motion.h2>
          <div className="experience-grid">
            <div className="timeline-and-cards-wrapper">
              <motion.div
                className="timeline-horizontal-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />

              <div className="experience-cards-grid">
                {[...experiences].reverse().map((exp, index) => (
                  <motion.div
                    key={exp.name}
                    className="experience-column"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <div className="timeline-dot" style={{ background: exp.logo.includes('loop') ? '#667eea' : exp.logo.includes('bentley') ? '#764ba2' : exp.logo.includes('persistent') ? '#f093fb' : '#4facfe' }} />
                    <div className="timeline-connector" />
                    <div
                      className="experience-card"
                      onClick={() => handleCompanyClick(exp)}
                    >
                      <div className="exp-company-header">
                        <div className="exp-logo">
                          <img src={exp.logo} alt={exp.name} />
                        </div>
                        <div className="exp-info">
                          <h3>{exp.name}</h3>
                          <span className="exp-period">{exp.totalPeriod}</span>
                        </div>
                      </div>
                      <p className="exp-role">{exp.latestRole}</p>
                      <p className="exp-highlight">{exp.highlight}</p>
                      <div className="exp-click-hint">
                        Click for full journey →
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceModal
        company={selectedCompany}
        isOpen={isModalOpen}
        onClose={closeModal}
      />

      {/* Projects & Publications Tabbed Section */}
      <section id="work" className="section work-section">
        <div className="section-container">
          <motion.div
            className="tab-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading">Work & Research</h2>
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => setActiveTab('projects')}
              >
                Projects
              </button>
              <button
                className={`tab ${activeTab === 'publications' ? 'active' : ''}`}
                onClick={() => setActiveTab('publications')}
              >
                Publications
              </button>
              <button
                className={`tab ${activeTab === 'certifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('certifications')}
              >
                Certifications
              </button>
            </div>
          </motion.div>

          {activeTab === 'projects' && (
            <motion.div
              className="projects-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {projects.map((project, index) => (
                <motion.a
                  key={index}
                  href={project.link}
                  target={project.link !== '#' ? '_blank' : undefined}
                  rel={project.link !== '#' ? 'noopener noreferrer' : undefined}
                  className="project-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h3>{project.title}</h3>
                  <p className="project-impact">{project.impact}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t, i) => (
                      <span key={i} className="tech-badge">{t}</span>
                    ))}
                  </div>
                  {project.link !== '#' && (
                    <div className="project-link-hint">View Project →</div>
                  )}
                </motion.a>
              ))}
            </motion.div>
          )}

          {activeTab === 'publications' && (
            <motion.div
              className="publications-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {publications.map((pub, index) => (
                <motion.a
                  key={index}
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="publication-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <span className="pub-number">{index + 1}</span>
                  <span className="pub-title">{pub.title}</span>
                  <span className="pub-arrow">→</span>
                </motion.a>
              ))}
            </motion.div>
          )}

          {activeTab === 'certifications' && (
            <motion.div
              className="certifications-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {certifications.map((cert, index) => {
                const CertWrapper = cert.link ? motion.a : motion.div;
                const wrapperProps = cert.link ? {
                  href: cert.link,
                  target: "_blank",
                  rel: "noopener noreferrer"
                } : {};

                return (
                  <CertWrapper
                    key={index}
                    className={`certification-item ${cert.link ? 'clickable' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={cert.link ? { scale: 1.02 } : {}}
                    {...wrapperProps}
                  >
                    <div className="cert-content">
                      {cert.badge ? (
                        <div className="cert-badge">
                          <img src={cert.badge} alt={`${cert.title} badge`} />
                        </div>
                      ) : (
                        <span className="cert-number">{index + 1}</span>
                      )}
                      <div className="cert-details">
                        <h4 className="cert-title">{cert.title}</h4>
                        <p className="cert-issuer">{cert.issuer}{cert.year ? ` • ${cert.year}` : ''}</p>
                      </div>
                      {cert.link && <span className="cert-arrow">→</span>}
                    </div>
                  </CertWrapper>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="section-container">
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Skills & Technologies
          </motion.h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                className="skill-group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="skill-category">{category}</h3>
                <div className="skill-badges">
                  {skillList.map((skill, i) => (
                    <motion.span
                      key={i}
                      className="skill-badge"
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompactSections;
