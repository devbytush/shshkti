import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="home-hero">
      <div className="home-hero-inner">
        <motion.div
          className="home-hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            Empowering
            <br />
            Young Women
            <br />
            for a Brighter
            <br />
            Future
          </h1>
          <p>
            Join us in creating opportunities and transforming lives through
            education, mentorship, and community support.
          </p>
          <motion.button
            type="button"
            className="home-hero-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/schemes')}
          >
            Get Involved
          </motion.button>
        </motion.div>

        <motion.div
          className="home-hero-art"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="home-hero-blob" aria-hidden="true" />
          <img
            className="home-hero-image"
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
            alt="A young woman smiling confidently"
          />
          <div className="home-hero-cutout" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
