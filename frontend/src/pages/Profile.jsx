import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import {
  Award,
  MapPin,
  Phone,
 Mail,
  BookOpen,
  Eye,
  Target,
  Clock,
  Stethoscope
} from 'lucide-react';

import './Profile.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

export default function Profile() {

  const [profile, setProfile] = useState(null);

  const [doctors, setDoctors] = useState([]);

  // ===============================
  // FETCH PROFILE
  // ===============================
  const fetchProfile = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/profile'
      );

      setProfile(response.data);

    } catch (error) {

      console.error('FETCH PROFILE ERROR:', error);
    }
  };

  // ===============================
  // FETCH DOCTORS
  // ===============================
  const fetchDoctors = async () => {

    try {

      const response = await axios.get(
        'http://localhost:5000/api/doctors'
      );

      setDoctors(response.data);

    } catch (error) {

      console.error('FETCH DOCTORS ERROR:', error);
    }
  };

  useEffect(() => {

    fetchProfile();

    fetchDoctors();

  }, []);

  if (!profile) {

    return (
      <div className="page-wrapper">

        <Navbar />

        <main className="profile-main">

          <div className="container">
            <h2>Loading...</h2>
          </div>

        </main>

        <Footer />

      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-wrapper"
    >

      <Navbar />

      <main className="profile-main">

        {/* HERO */}
        <section className="profile-hero">

          <div className="container profile-hero-inner">

            <motion.div
              className="profile-logo-circle"
              {...fadeUp(0.1)}
            >

              {profile.logo ? (

                <img
                  src={profile.logo}
                  alt="Logo"
                  className="profile-logo-image"
                />

              ) : (

                <span>ML</span>

              )}

            </motion.div>

            <motion.h1 {...fadeUp(0.2)}>
              {profile.name}
            </motion.h1>

            <motion.p
              className="profile-tagline"
              {...fadeUp(0.3)}
            >
              {profile.tagline}
            </motion.p>

          </div>

        </section>

        {/* MOTTO */}
        <section className="profile-motto-section">

          <div className="container">

            <motion.div
              className="motto-banner"
              {...fadeUp(0)}
            >

              <Award
                size={40}
                className="motto-icon"
              />

              <div>

                <h2>
                  "{profile.motto}"
                </h2>

                <p>
                  Under the auspices of {profile.foundation}
                </p>

              </div>

            </motion.div>

          </div>

        </section>

        {/* ABOUT */}
        <section className="profile-section">

          <div className="container">

            <div className="profile-two-col">

              <motion.div {...fadeUp(0)}>

                <div className="profile-section-label">

                  <BookOpen size={18} />

                  History

                </div>

                <h2 className="profile-section-title">
                  Our Story
                </h2>

                <p className="profile-text">
                  {profile.history}
                </p>

              </motion.div>

              <motion.div
                className="vision-mission-block"
                {...fadeUp(0.15)}
              >

                <div className="vm-card">

                  <div className="profile-section-label">

                    <Eye size={18} />

                    Vision

                  </div>

                  <p>
                    {profile.vision}
                  </p>

                </div>

                <div className="vm-card">

                  <div className="profile-section-label">

                    <Target size={18} />

                    Mission

                  </div>

                  <ul className="mission-list">

                    {Array.isArray(profile.mission) &&
                      profile.mission.map((item, index) => (

                        <li key={index}>
                          {item}
                        </li>

                      ))
                    }

                  </ul>

                </div>

              </motion.div>

            </div>

          </div>

        </section>

        {/* DOCTOR SCHEDULE */}
        <section className="profile-staff-section">

          <div className="container">

            <motion.h2
              className="section-center-title"
              {...fadeUp(0)}
            >
              Doctor Schedule
            </motion.h2>

            <div className="staff-grid">

              {doctors.map((doctor, index) => (

                <motion.div
                  key={doctor.id}
                  className="staff-card glass-panel"
                  {...fadeUp(index * 0.08)}
                >

                  <div
                    className="staff-avatar"
                    style={{
                      background: `hsl(${index * 55}, 70%, 90%)`,
                      color: `hsl(${index * 55}, 60%, 35%)`
                    }}
                  >

                    {doctor.name?.charAt(0)}

                  </div>

                  <h3 className="staff-name">
                    {doctor.name}
                  </h3>

                  <span className="staff-spec">
                    <Stethoscope size={14} />
                    {' '}
                    {doctor.specialization}
                  </span>

                  <span className="staff-role">
                    {doctor.status}
                  </span>

                  <div
                    style={{
                      marginTop: '12px',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      justifyContent: 'center',
                      color: '#555'
                    }}
                  >

                    <Clock size={14} />

                    <span>
                      {doctor.schedule || 'Schedule unavailable'}
                    </span>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* CONTACT */}
        <section className="profile-contact-section">

          <div className="container">

            <motion.h2
              className="section-center-title"
              {...fadeUp(0)}
            >
              Contact & Location
            </motion.h2>

            <div className="contact-grid">

              <motion.div
                className="contact-card glass-panel"
                {...fadeUp(0.05)}
              >

                <MapPin
                  size={28}
                  className="contact-icon"
                />

                <h4>Address</h4>

                <p>
                  {profile.address}
                </p>

              </motion.div>

              <motion.div
                className="contact-card glass-panel"
                {...fadeUp(0.1)}
              >

                <Phone
                  size={28}
                  className="contact-icon"
                />

                <h4>Phone</h4>

                <p>

                  <a href={`tel:${profile.phone}`}>
                    {profile.phone}
                  </a>

                </p>

              </motion.div>

              <motion.div
                className="contact-card glass-panel"
                {...fadeUp(0.15)}
              >

                <Mail
                  size={28}
                  className="contact-icon"
                />

                <h4>Email</h4>

                <p>

                  <a href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>

                </p>

              </motion.div>

            </div>

          </div>

        </section>

      </main>

      <Footer />

    </motion.div>
  );
}