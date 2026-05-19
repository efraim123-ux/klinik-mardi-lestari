import { useEffect, useState } from 'react';
import axios from 'axios';

import {
  motion,
  AnimatePresence
} from 'framer-motion';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import {
  X,
  ZoomIn
} from 'lucide-react';

import './Gallery.css';

const CATEGORY_COLORS = {
  Facility: '#e0f2fe',
  Event: '#dcfce7',
  Doctor: '#fee2e2',
  Activity: '#ede9fe',
};

export default function Gallery() {

  const [galleryItems, setGalleryItems] = useState([]);

  const [lightbox, setLightbox] = useState(null);

  const fetchGallery = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/gallery'
      );

      setGalleryItems(response.data);

    } catch (error) {

      console.error(
        'FETCH GALLERY ERROR:',
        error
      );
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-wrapper"
    >

      <Navbar />

      <main className="gallery-main">

        {/* HERO */}
        <section className="gallery-hero">

          <div className="container">

            <motion.p
              className="gallery-eyebrow"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
            >
              Klinik Mardi Lestari
            </motion.p>

            <motion.h1
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{ delay: 0.1 }}
            >
              Photo Gallery
            </motion.h1>

            <motion.p
              className="gallery-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              A glimpse into our facilities and community activities.
            </motion.p>

          </div>

        </section>

        {/* GRID */}
        <section className="gallery-grid-section">

          <div className="container">

            <div className="gallery-grid">

              {galleryItems.map((item, i) => (

                <motion.div
                  key={item.id}
                  className="gallery-item"
                  style={{
                    background:
                      CATEGORY_COLORS[
                        item.category
                      ] || '#f3f4f6'
                  }}
                  initial={{
                    opacity: 0,
                    scale: 0.92
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.05
                  }}
                  whileHover={{
                    scale: 1.03
                  }}
                  onClick={() =>
                    setLightbox(item)
                  }
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat foto: ${item.title}`}
                  onKeyDown={(e) => {

                    if (e.key === 'Enter') {
                      setLightbox(item);
                    }
                  }}
                >

                  {/* IMAGE */}
                  {item.image ? (

                    <img
                      src={item.image}
                      alt={item.title}
                      className="gallery-real-image"
                    />

                  ) : (

                    <div className="gallery-placeholder">

                      <span className="gallery-emoji">
                        🏥
                      </span>

                    </div>

                  )}

                  {/* OVERLAY */}
                  <div className="gallery-overlay">

                    <ZoomIn size={24} />

                    <span>
                      {item.title}
                    </span>

                  </div>

                  {/* CATEGORY */}
                  <div className="gallery-category-badge">

                    {item.category}

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

      </main>

      {/* LIGHTBOX */}
      <AnimatePresence>

        {lightbox && (

          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() =>
              setLightbox(null)
            }
            aria-modal="true"
            role="dialog"
          >

            <motion.div
              className="lightbox-panel"
              initial={{
                scale: 0.8,
                opacity: 0
              }}
              animate={{
                scale: 1,
                opacity: 1
              }}
              exit={{
                scale: 0.85,
                opacity: 0
              }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 28
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              {/* IMAGE */}
              {lightbox.image ? (

                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="lightbox-real-image"
                />

              ) : (

                <div
                  className="lightbox-img"
                  style={{
                    background:
                      CATEGORY_COLORS[
                        lightbox.category
                      ] || '#f3f4f6'
                  }}
                >

                  <span className="lightbox-emoji">
                    🏥
                  </span>

                </div>

              )}

              {/* INFO */}
              <div className="lightbox-info">

                <h2>
                  {lightbox.title}
                </h2>

                <span className="lightbox-cat">
                  {lightbox.category}
                </span>

              </div>

              {/* CLOSE */}
              <button
                className="lightbox-close"
                onClick={() =>
                  setLightbox(null)
                }
              >

                <X size={22} />

              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

      <Footer />

    </motion.div>
  );
}