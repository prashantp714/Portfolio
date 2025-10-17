import { motion, AnimatePresence } from 'framer-motion';
import './ExperienceModal.css';

const ExperienceModal = ({ company, isOpen, onClose }) => {
  if (!company) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="modal-sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <button className="modal-close" onClick={onClose}>×</button>

            <div className="modal-header">
              <div className="modal-logo">
                <img src={company.logo} alt={company.name} />
              </div>
              <div>
                <h2 className="modal-company">{company.name}</h2>
                <p className="modal-total-period">{company.totalPeriod}</p>
              </div>
            </div>

            <div className="modal-content">
              {company.awards && company.awards.length > 0 && (
                <div className="modal-awards-section">
                  <h3 className="modal-section-title">🏆 Awards & Recognition</h3>
                  <div className="awards-list">
                    {company.awards.map((award, index) => (
                      <motion.div
                        key={index}
                        className="award-item"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <span className="award-icon">🏆</span>
                        <span className="award-name">{award}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <h3 className="modal-section-title">Journey at {company.name}</h3>

              <div className="positions-timeline">
                {company.positions.map((position, index) => (
                  <motion.div
                    key={index}
                    className="position-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="position-dot" />
                    <div className="position-details">
                      <h4 className="position-title">{position.title}</h4>
                      <p className="position-period">{position.period}</p>
                      <ul className="position-responsibilities">
                        {position.responsibilities.map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExperienceModal;
