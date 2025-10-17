import { motion } from 'framer-motion';
import CompactHero from './components/CompactHero';
import CompactSections from './components/CompactSections';
import './App.css';

function App() {
  return (
    <div className="app">
      <main>
        <CompactHero />
        <CompactSections />
      </main>
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="footer-content">
          <div className="footer-info">
            <p>&copy; 2025 Prashant Prabhakar. Built with React & Framer Motion</p>
            <p className="contact-info">
              <a href="mailto:prashantp714@gmail.com">prashantp714@gmail.com</a> |
              <span> Pune, India</span>
            </p>
          </div>
          <div className="social-links">
            <motion.a
              href="https://www.linkedin.com/in/prashantpt/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              LinkedIn
            </motion.a>
            <motion.a
              href="mailto:prashantp714@gmail.com"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              Email
            </motion.a>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;
