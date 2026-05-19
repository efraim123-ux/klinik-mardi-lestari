import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import {
  Calendar,
  Clock,
  ArrowRight,
  Award,
  Star
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FacilitiesSlider from '../components/FacilitiesSlider';
import Videos from '../components/Videos';

import './Dashboard.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

const testimonials = [
  {
    name: 'Ibu Sari',
    text: 'Pelayanan sangat ramah dan profesional. Dokternya sangat sabar menjelaskan kondisi saya.',
    rating: 5
  },
  {
    name: 'Bapak Rudi',
    text: 'Klinik yang bersih dan nyaman. Waktu tunggu tidak lama dan harga terjangkau.',
    rating: 5
  },
  {
    name: 'Ananda P.',
    text: 'Smart Check sangat membantu saya memahami risiko kesehatan saya. Terima kasih!',
    rating: 5
  },
];

export default function Dashboard() {

  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [doctors, setDoctors] = useState([]);

  const [events, setEvents] = useState([]);

  const [galleryItems, setGalleryItems] = useState([]);

  const [eventIdx, setEventIdx] = useState(0);

  const [galleryIdx, setGalleryIdx] = useState(0);

  const previewCount = 2;

  // FETCH PROFILE
  const fetchProfile = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/profile'
      );

      setProfile(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // FETCH DOCTORS
  const fetchDoctors = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/doctors'
      );

      setDoctors(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // FETCH EVENTS
  const fetchEvents = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/events'
      );

      setEvents(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // FETCH GALLERY
  const fetchGallery = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/gallery'
      );

      setGalleryItems(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // INITIAL FETCH
  useEffect(() => {

    fetchProfile();

    fetchDoctors();

    fetchEvents();

    fetchGallery();

  }, []);

  // ROTATOR
  useEffect(() => {

    if (!events.length || !galleryItems.length) {
      return;
    }

    const rotator = setInterval(() => {

      setEventIdx((prev) =>
        (prev + 1) % events.length
      );

      setGalleryIdx((prev) =>
        (prev + 1) % galleryItems.length
      );

    }, 60000);

    return () => clearInterval(rotator);

  }, [events, galleryItems]);

  const rotatingEvents = Array.from(
    { length: Math.min(previewCount, events.length) },
    (_, i) => events[(eventIdx + i) % events.length]
  );

  const rotatingGallery = Array.from(
    { length: Math.min(previewCount, galleryItems.length) },
    (_, i) => galleryItems[(galleryIdx + i) % galleryItems.length]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-wrapper"
    >

      <Navbar />

      <main className="dashboard-main">

        {/* HERO */}
        <section className="dashboard-section section-hero">

          <div className="container section-container hero-split-container">

            <div className="hero-content-left">

              <motion.h1
                className="hero-title"
                {...fadeUp(0.1)}
              >
                {profile?.clinic_name || 'Clinic'}
              </motion.h1>

              <motion.p
                className="hero-subtitle"
                {...fadeUp(0.2)}
              >
                {profile?.description}
              </motion.p>

              <motion.div
                className="hero-buttons"
                {...fadeUp(0.3)}
              >

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    document
                      .getElementById('facilities')
                      ?.scrollIntoView({
                        behavior: 'smooth'
                      })
                  }
                >
                  Our Facilities
                </button>

                <button
                  className="btn btn-secondary-orange"
                  onClick={() => navigate('/smartcheck')}
                >
                  Smart Check
                  <ArrowRight size={18} />
                </button>

              </motion.div>

            </div>

            {/* RIGHT PANEL */}
            <div className="hero-content-right">

              <motion.div
                className="schedule-panel glass-panel schedule-panel-expanded"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
              >

                <div className="panel-header">

                  <Calendar
                    size={26}
                    className="panel-icon"
                  />

                  <h2 className="panel-title">
                    Doctor Schedule
                  </h2>

                </div>

                <div className="schedule-panel-body">

                  <div className="schedule-list">

                    {doctors.slice(0, 3).map((doc) => (

                      <div
                        key={doc.id}
                        className="schedule-item"
                      >

                        <div className="schedule-avatar">

                          {doc.name?.split(' ').pop()?.[0]}

                        </div>

                        <div className="doctor-info">

                          <h4>
                            {doc.name}
                          </h4>

                          <span className="spec-badge">
                            {doc.specialization}
                          </span>

                          <div className="time-info">

                            <Clock size={13} />

                            <span>
                              {doc.status}
                            </span>

                          </div>

                        </div>

                      </div>

                    ))}

                    <button
                      className="btn btn-outline schedule-more-btn"
                      onClick={() => navigate('/profile')}
                    >
                      View Full Schedule
                    </button>

                  </div>

                  {/* MINI SECTIONS */}
                  <div className="hero-mini-sections">

                    {/* EVENTS */}
                    <div className="hero-mini-block">

                      <div className="hero-mini-head">

                        <h3>Event</h3>

                        <button
                          type="button"
                          onClick={() => navigate('/events')}
                        >
                          See all
                        </button>

                      </div>

                      <div className="hero-mini-list">

                        {rotatingEvents.map((ev) => (

                          <button
                            key={ev.id}
                            type="button"
                            className="hero-mini-item"
                            onClick={() => navigate('/events')}
                          >

                            <strong>
                              {ev.title}
                            </strong>

                            <span>
                              {ev.date}
                            </span>

                          </button>

                        ))}

                      </div>

                    </div>

                    {/* GALLERY */}
                    <div className="hero-mini-block">

                      <div className="hero-mini-head">

                        <h3>Gallery</h3>

                        <button
                          type="button"
                          onClick={() => navigate('/gallery')}
                        >
                          See all
                        </button>

                      </div>

                      <div className="hero-mini-list">

                        {rotatingGallery.map((item) => (

                          <button
                            key={item.id}
                            type="button"
                            className="hero-mini-item"
                            onClick={() => navigate('/gallery')}
                          >

                            <strong>
                              {item.title}
                            </strong>

                            <span>
                              {item.category}
                            </span>

                          </button>

                        ))}

                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>

            </div>

          </div>

        </section>

        {/* FACILITIES */}
        <section
          id="facilities"
          className="dashboard-section section-facilities"
        >

          <div className="container section-container">

            <motion.h2
              className="section-large-title text-white drop-shadow mb-4"
              {...fadeUp(0)}
            >
              Our Facilities
            </motion.h2>

            <FacilitiesSlider />

          </div>

        </section>

        {/* TESTIMONIALS */}
        <section className="dashboard-section section-testimonials">

          <div className="container">

            <motion.h2
              className="section-center-title dark"
              {...fadeUp(0)}
            >
              What Patients Say
            </motion.h2>

            <div className="testimonials-grid">

              {testimonials.map((t, i) => (

                <motion.div
                  key={i}
                  className="testimonial-card glass-panel"
                  {...fadeUp(i * 0.1)}
                >

                  <div className="testi-stars">

                    {Array.from({
                      length: t.rating
                    }).map((_, j) => (

                      <Star
                        key={j}
                        size={16}
                        fill="#f59e0b"
                        color="#f59e0b"
                      />

                    ))}

                  </div>

                  <p className="testi-text">
                    "{t.text}"
                  </p>

                  <span className="testi-name">
                    — {t.name}
                  </span>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* VIDEOS */}
        <section
          id="education-videos"
          className="dashboard-section section-videos"
        >

          <div className="container section-container">

            <motion.h2
              className="section-large-title text-dark mb-4"
              {...fadeUp(0)}
            >
              Health Education
            </motion.h2>

            <Videos />

          </div>

        </section>

      </main>

      <Footer />

    </motion.div>
  );
}