import { motion } from 'framer-motion';
import './Skills.css';

const skillCategories = [
  {
    category: 'AI & Automation',
    skills: ['Claude', 'ChatGPT', 'bolt.new', 'Lovable.dev', 'Google Apps Script', 'Prompt Engineering'],
    color: '#667eea'
  },
  {
    category: 'Product & Operations',
    skills: ['JIRA', 'Notion', 'FreshDesk', 'Zendesk', 'SAP-IC', 'Aha!', 'Typeform', 'CleverTap'],
    color: '#764ba2'
  },
  {
    category: 'HRMS & Integration',
    skills: ['Keka', 'DarwinBox', 'ZingHR', 'GreytHR', 'SAP SuccessFactors', 'Workday'],
    color: '#f093fb'
  },
  {
    category: 'Data & Analytics',
    skills: ['PowerBI', 'Qlikview', 'FreshAnalytics', 'Machine Learning', 'Python', 'Statistical Analysis'],
    color: '#4facfe'
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'GCP', 'Linux', 'API Integration', 'SaaS/PaaS', 'Automation'],
    color: '#43e97b'
  },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Tools and technologies I work with</p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-category"
              variants={categoryVariants}
              whileHover={{ scale: 1.03 }}
            >
              <motion.div
                className="category-header"
                style={{ borderColor: category.color }}
              >
                <h3 className="category-title" style={{ color: category.color }}>
                  {category.category}
                </h3>
              </motion.div>
              <motion.div
                className="skills-list"
                variants={containerVariants}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    variants={skillVariants}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: category.color,
                      color: '#fff'
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-footer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="footer-text">
            Always learning and exploring new technologies!
          </p>
          <motion.button
            className="contact-button"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(102, 126, 234, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
