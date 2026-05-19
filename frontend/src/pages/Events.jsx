import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import {
  Calendar,
  MapPin,
  Tag
} from 'lucide-react';

import './Events.css';

const CATEGORIES = [
  'All',
  'Health',
  'Education',
  'Social'
];

const CATEGORY_COLORS = {
  Health: {
    bg: '#dcfce7',
    text: '#166534'
  },

  Education: {
    bg: '#dbeafe',
    text: '#1d4ed8'
  },

  Social: {
    bg: '#fee2e2',
    text: '#991b1b'
  },
};

const CATEGORY_EMOJI = {
  Health: '🩺',
  Education: '📚',
  Social: '🤝',
};

export default function Events() {

  const [active, setActive] = useState('All');

  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/events'
      );

      setEvents(response.data);

    } catch (error) {

      console.error('FETCH EVENTS ERROR:', error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const filtered =
    active === 'All'
      ? events
      : events.filter(
          e => e.category === active
        );

  const formatDate = (dateStr) => {

    if (!dateStr) return '-';

    const d = new Date(dateStr);

    return d.toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-wrapper"
    >

      <Navbar />

      <main className="events-main">

        {/* HERO */}
        <section className="events-hero">

          <div className="container">

            <motion.p
              className="events-eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Klinik Mardi Lestari
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Events & Activities
            </motion.h1>

            <motion.p
              className="events-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Stay connected with our latest community health programmes.
            </motion.p>

          </div>

        </section>

        {/* FILTER */}
        <section className="events-filter-section">

          <div className="container">

            <div
              className="filter-bar"
              role="group"
              aria-label="Filter events by category"
            >

              {CATEGORIES.map(cat => (

                <button
                  key={cat}
                  className={`filter-btn ${
                    active === cat
                      ? 'filter-active'
                      : ''
                  }`}
                  onClick={() => setActive(cat)}
                >
                  {cat !== 'All' &&
                    CATEGORY_EMOJI[cat]
                  }

                  {' '}
                  {cat}
                </button>

              ))}

            </div>

          </div>

        </section>

        {/* GRID */}
        <section className="events-grid-section">

          <div className="container">

            <AnimatePresence mode="wait">

              <motion.div
                key={active}
                className="events-grid"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >

                {filtered.map((ev, i) => {

                  const col =
                    CATEGORY_COLORS[ev.category] || {
                      bg: '#e5e7eb',
                      text: '#111827'
                    };

                  return (

                    <motion.article
                      key={ev.id}
                      className="event-card glass-panel"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.07
                      }}
                      whileHover={{ y: -4 }}
                    >

                      {/* IMAGE */}
                      <div className="event-img">

                        {ev.image ? (

                          <img
                            src={ev.image}
                            alt={ev.title}
                            className="event-image-real"
                          />

                        ) : (

                          <div
                            className="event-image-placeholder"
                            style={{
                              background: `linear-gradient(
                                135deg,
                                ${col.bg},
                                ${col.bg}99
                              )`
                            }}
                          >

                            <span className="event-img-emoji">
                              {
                                CATEGORY_EMOJI[
                                  ev.category
                                ]
                              }
                            </span>

                          </div>

                        )}

                      </div>

                      {/* BODY */}
                      <div className="event-body">

                        <span
                          className="event-badge"
                          style={{
                            background: col.bg,
                            color: col.text
                          }}
                        >

                          <Tag size={12} />

                          {ev.category}

                        </span>

                        <h2 className="event-title">
                          {ev.title}
                        </h2>

                        <p className="event-desc">
                          {ev.description}
                        </p>

                        <div className="event-meta">

                          <span>
                            <Calendar
                              size={14}
                            />

                            {formatDate(ev.date)}
                          </span>

                          <span>
                            <MapPin
                              size={14}
                            />

                            {ev.location}
                          </span>

                        </div>

                      </div>

                    </motion.article>

                  );
                })}

              </motion.div>

            </AnimatePresence>

            {filtered.length === 0 && (

              <p className="events-empty">
                No events found for this category.
              </p>

            )}

          </div>

        </section>

      </main>

      <Footer />

    </motion.div>
  );
}