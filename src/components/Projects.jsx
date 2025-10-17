import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'AI-Powered Data Transformation Tool',
    description: 'Engineered using bolt.new that reduced processing time from 4 hours to under 10 minutes, achieving 96% efficiency gain. Automates complex data transformations for enterprise clients.',
    technologies: ['AI', 'bolt.new', 'Automation', 'Data Processing'],
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    link: '#'
  },
  {
    id: 2,
    title: 'Custom Enrollment Platform',
    description: 'Built full-stack enrollment platform with AI-powered premium calculations, improving accuracy by 40% and significantly reducing manual intervention for insurance operations.',
    technologies: ['AI', 'Full-Stack', 'Claude', 'Lovable.dev'],
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    link: '#'
  },
  {
    id: 3,
    title: 'HRIS/HRMS Integration Tool',
    description: 'Developed integration tool transforming API responses into structured reports with rule-based filtering, reducing manual data manipulation by 70% across multiple HRMS platforms.',
    technologies: ['API Integration', 'HRMS', 'Automation', 'Data Processing'],
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    link: '#'
  },
  {
    id: 4,
    title: 'Automated HR Reporting Dashboard',
    description: 'Created automated reporting tool using Google App Script delivering real-time insights and status updates, eliminating manual reporting processes for 200+ client implementations.',
    technologies: ['Google Apps Script', 'Dashboard', 'Automation', 'Analytics'],
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    link: '#'
  },
  {
    id: 5,
    title: 'SVM-based Protein Classification',
    description: 'Machine learning research on Support Vector Machines and Random Forests with 3D Zernike descriptors for efficient classification of protein structures. Published in scientific journals.',
    technologies: ['Machine Learning', 'SVM', 'Bioinformatics', 'Python'],
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    link: '#'
  },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Products and tools I've built</p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="project-header"
                style={{ background: project.gradient }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      className="tech-tag"
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                <motion.a
                  href={project.link}
                  className="project-link"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  View Project →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
