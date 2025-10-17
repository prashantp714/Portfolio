import { motion } from 'framer-motion';
import './WorkExperience.css';

const experiences = [
  {
    id: 1,
    title: 'Product Operations Manager',
    company: 'Loop Health',
    period: 'Mar 2022 - Present',
    description: 'Leading HRMS integrations and SaaS deployments for 200+ customers with 95% satisfaction. Built AI-powered enrollment platform and automation tools that reduced processing time by 96%. Partner cross-functionally to translate technical requirements into scalable integration solutions.',
    color: '#667eea'
  },
  {
    id: 2,
    title: 'Support Account Manager - Enterprise Accounts',
    company: 'Bentley Systems',
    period: 'Jan 2021 - Feb 2022',
    description: 'Managed enterprise accounts with $30M ARR, reducing average resolution time by 25%. Monitored SLAs using SAP-IC and Aha!, improving compliance by 20%. Conducted operational reviews and contributed to Quarterly Business Reviews using PowerBI.',
    color: '#764ba2'
  },
  {
    id: 3,
    title: 'Engineering Lead',
    company: 'Persistent Systems',
    period: 'Mar 2012 - Jan 2021',
    description: 'Led SMEs supporting cloud-based applications for genomics platforms. Spearheaded benchmarking of analysis algorithms improving efficiency by 20%. Automated script deployments reducing manual workload by 30%. Provided worldwide technical support utilizing statistical and ML methods.',
    color: '#f093fb'
  },
  {
    id: 4,
    title: 'Machine Learning Researcher',
    company: 'CDAC',
    period: 'Dec 2010 - Dec 2011',
    description: 'Worked on Support Vector Machines and Random Forests with 3D Zernike descriptors for protein structure classification. Developed algorithms to identify and predict ligand-binding sites in bacterial lipoproteins, contributing to published research.',
    color: '#4facfe'
  },
];

const WorkExperience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">My professional journey</p>
        </motion.div>

        <motion.div
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="timeline-item"
              variants={itemVariants}
            >
              <motion.div
                className="timeline-dot"
                style={{ background: exp.color }}
                whileHover={{ scale: 1.3 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">{exp.title}</h3>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <p className="timeline-company">{exp.company}</p>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorkExperience;
