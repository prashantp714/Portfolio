import { motion } from 'framer-motion';
import './Publications.css';

const publications = [
  {
    id: 1,
    title: 'SVM Prediction of Ligand-binding Sites in Bacterial Lipoproteins Employing Shape and Physio-chemical Descriptors',
    description: 'Research on using Support Vector Machines for predicting ligand-binding sites in bacterial lipoproteins using advanced shape and physio-chemical descriptors.',
    year: '2011',
    type: 'Research Paper',
    link: 'https://www.eurekaselect.com/article/45806'
  },
  {
    id: 2,
    title: 'Application of Support Vector Machines in Fungal Genome and Proteome Annotation',
    description: 'Study on applying machine learning techniques, specifically Support Vector Machines, for efficient annotation of fungal genomes and proteomes.',
    year: '2011',
    type: 'Research Paper',
    link: 'https://link.springer.com/chapter/10.1007/978-1-4614-2356-0_56'
  },
];

const Publications = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="publications" className="publications-section">
      <div className="publications-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Publications & Research</h2>
          <p className="section-subtitle">Published scientific research in bioinformatics and machine learning</p>
        </motion.div>

        <motion.div
          className="publications-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {publications.map((pub, index) => (
            <motion.div
              key={pub.id}
              className="publication-card"
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="publication-header">
                <motion.span
                  className="publication-type"
                  whileHover={{ scale: 1.05 }}
                >
                  {pub.type}
                </motion.span>
                <span className="publication-year">{pub.year}</span>
              </div>
              <h3 className="publication-title">{pub.title}</h3>
              <p className="publication-description">{pub.description}</p>
              <motion.a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="publication-link"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                View Publication →
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Publications;
