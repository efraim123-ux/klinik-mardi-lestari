import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import {
  Activity,
  Users,
  Calendar,
  CalendarDays,
  Video,
  HelpCircle,
  Image,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  Pencil,
  Trash2,
  ChevronRight,
  Bell,
} from 'lucide-react';

import { adminDummyData } from '../data/dummyData';

import './AdminDashboard.css';

// ── Toast ──────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  return (
    <motion.div
      className="admin-toast"
      initial={{ x: 120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 120, opacity: 0 }}
    >
      ✅ {msg}

      <button onClick={onClose}>
        ✕
      </button>
    </motion.div>
  );
}

// ── Generic Table ──────────────────────────────────────────────────────────
function DataTable({ columns, rows, onAdd, onEdit, onDelete }) {

  return (
    <div className="admin-table-wrap">

      <div className="admin-table-header">

        <button
          className="admin-action-btn btn-add"
          onClick={onAdd}
        >
          <Plus size={15} />
          Add New
        </button>

      </div>

      <div className="admin-table-scroll">

        <table className="admin-table">

          <thead>
            <tr>

              {columns.map(c => (
                <th key={c.key}>
                  {c.label}
                </th>
              ))}

              <th>Actions</th>

            </tr>
          </thead>

          <tbody>

            {rows.map((row, i) => (

              <tr key={row.id ?? i}>

                {columns.map(c => (

                  <td key={c.key}>

                    {c.badge ? (

                      <span className={`status-badge badge-${String(row[c.key]).toLowerCase().replace(' ', '-')}`}>
                        {row[c.key]}
                      </span>

                    ) : (
                      row[c.key]
                    )}

                  </td>

                ))}

                <td className="action-cell">

                  <button
                    className="icon-btn edit-btn"
                    onClick={() => onEdit(row)}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="icon-btn del-btn"
                    onClick={() => onDelete(row)}
                  >
                    <Trash2 size={15} />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >

      <motion.div
        className="modal-panel"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 26
        }}
        onClick={e => e.stopPropagation()}
      >

        <div className="modal-head">

          <h2>{title}</h2>

          <button
            className="modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>

        </div>

        {children}

      </motion.div>

    </motion.div>
  );
}

// ── Panel configs ──────────────────────────────────────────────────────────
const PANELS = {

  doctors: {

    label: 'Doctor Management',

    columns: [
      { key: 'id', label: '#' },
      { key: 'name', label: 'Name' },
      { key: 'specialization', label: 'Specialization' },
      { key: 'schedule', label: 'Schedule' },
      { key: 'phone', label: 'Phone' },
      { key: 'status', label: 'Status', badge: true },
    ],

    fields: [
      {
        key: 'name',
        label: 'Full Name',
        type: 'text'
      },

      {
        key: 'specialization',
        label: 'Specialization',
        type: 'text'
      },

      {
        key: 'schedule',
        label: 'Schedule',
        type: 'text'
      },

      {
        key: 'phone',
        label: 'Phone',
        type: 'text'
      },

      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          'Active',
          'On Leave',
          'Inactive'
        ]
      },
    ],
  },

  schedules: {

    label: 'Schedule Management',

    columns: [
      { key: 'id', label: '#' },
      { key: 'doctor', label: 'Doctor' },
      { key: 'day', label: 'Day' },
      { key: 'time', label: 'Time' },
      { key: 'room', label: 'Room' },
    ],

    fields: [
      {
        key: 'doctor',
        label: 'Doctor Name',
        type: 'text'
      },
      {
        key: 'day',
        label: 'Day',
        type: 'text'
      },
      {
        key: 'time',
        label: 'Time',
        type: 'text'
      },
      {
        key: 'room',
        label: 'Room',
        type: 'text'
      },
    ],
  },

  events: {

    label: 'Event Management',

    columns: [
      { key: 'id', label: '#' },
      { key: 'title', label: 'Title' },
      { key: 'date', label: 'Date' },
      { key: 'location', label: 'Location' },
      { key: 'category', label: 'Category' },
    ],

    fields: [
      {
        key: 'title',
        label: 'Event Title',
        type: 'text'
      },

      {
        key: 'description',
        label: 'Description',
        type: 'text'
      },

      {
        key: 'date',
        label: 'Date',
        type: 'date'
      },

      {
        key: 'location',
        label: 'Location',
        type: 'text'
      },

      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: [
          'Health',
          'Education',
          'Social'
        ]
      },

      {
        key: 'image',
        label: 'Image URL',
        type: 'text'
      },
    ],
  },

  videos: {

  label: 'Video Management',

  columns: [
    { key: 'id', label: '#' },
    { key: 'title', label: 'Title' },
    { key: 'url', label: 'YouTube URL' },
    { key: 'duration', label: 'Duration' },
  ],

  fields: [
    {
      key: 'title',
      label: 'Video Title',
      type: 'text'
    },
    {
      key: 'url',
      label: 'YouTube URL',
      type: 'text'
    },
    {
      key: 'duration',
      label: 'Duration',
      type: 'text'
    },
  ],
},

  smartcheck: {
    label: 'Smart Check',
    columns: [],
    fields: [],
  },

  gallery: {

  label: 'Gallery',

  columns: [
    { key: 'id', label: '#' },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'image', label: 'Upload Image' },
  ],

  fields: [
    {
      key: 'title',
      label: 'Title',
      type: 'text'
    },
    {
      key: 'category',
      label: 'Category',
      type: 'select',
      options: [
        'Facility',
        'Event',
        'Doctor',
        'Activity'
      ]
    },
    {
      key: 'image',
      label: 'Upload Image',
      type: 'file'
    },
  ],
},

  profile: {
    label: 'Profile',
    columns: [],
    fields: [],
  },
};

const MENU_ITEMS = [
  { key: 'doctors', label: 'Doctors', icon: Users },
  { key: 'schedules', label: 'Schedules', icon: Calendar },
  { key: 'events', label: 'Events', icon: CalendarDays },
  { key: 'videos', label: 'Videos', icon: Video },
  { key: 'smartcheck', label: 'Smart Check', icon: HelpCircle },
  { key: 'gallery', label: 'Gallery', icon: Image },
  { key: 'profile', label: 'Clinic Profile', icon: Settings },
];

export default function AdminDashboard() {

  const navigate = useNavigate();

  const [activePanel, setActivePanel] = useState('doctors');

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [toast, setToast] = useState(null);

  const [modal, setModal] = useState(null);

  const [formData, setFormData] = useState({});

  const [profileData, setProfileData] = useState({
  name: '',
  motto: '',
  tagline: '',
  foundation: '',
  founded: '',
  address: '',
  phone: '',
  whatsapp: '',
  email: '',
  instagram: '',
  history: '',
  vision: '',
  mission: [],
  stats: [],
  staff: [],
  logo: ''
})

  const [rows, setRows] = useState({
    doctors: [],
    schedules: [],
    events: [],
    videos: [],
    smartcheck: [],
    gallery: [],
    profile: [],
  });

  const showToast = (msg) => {

    setToast(msg);

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // FETCH DOCTORS
const fetchDoctors = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/doctors'
    );

    setRows(prev => ({
      ...prev,
      doctors: response.data
    }));

  } catch (error) {

    console.error(error);

    showToast('Failed to fetch doctors');
  }
};

// FETCH SCHEDULES
const fetchSchedules = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/schedules'
    );

    setRows(prev => ({
      ...prev,
      schedules: response.data
    }));

  } catch (error) {

    console.error(error);

    showToast('Failed to fetch schedules');
  }
};

// FETCH EVENTS
const fetchEvents = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/events'
    );

    setRows(prev => ({
      ...prev,
      events: response.data
    }));

  } catch (error) {

    console.error(error);

    showToast('Failed to fetch events');
  }
};

// FETCH VIDEOS
const fetchVideos = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/videos'
    );

    setRows(prev => ({
      ...prev,
      videos: response.data
    }));

  } catch (error) {

    console.error(error);

    showToast('Failed to fetch videos');
  }
};

// FETCH SMART CHECKS
const fetchSmartChecks = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/smartchecks'
    );

    setRows(prev => ({
      ...prev,
      smartcheck: response.data
    }));

  } catch (error) {

    console.error(error);

    showToast('Failed to fetch smart checks');
  }
};

// FETCH GALLERY
const fetchGallery = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/gallery'
    )

    setRows(prev => ({
      ...prev,
      gallery: response.data
    }))

  } catch (error) {

    console.error(error)

    showToast('Failed to fetch gallery')
  }
};

const fetchProfile = async () => {

  try {

    const response = await axios.get(
      'http://localhost:5000/api/profile'
    )

    setProfileData(response.data)

  } catch (error) {

    console.error(error)

    showToast('Failed to fetch profile')
  }
}

  useEffect(() => {

    fetchDoctors();

    fetchSchedules();

    fetchEvents();

    fetchVideos();

    fetchSmartChecks();
    
    fetchGallery();

    fetchProfile();

  }, []);

  const panel = PANELS[activePanel];

  const currentRows = rows[activePanel];

  // ADD
  const handleAdd = () => {

    const blank = {};

    panel.fields.forEach(f => {
      blank[f.key] = '';
    });

    setFormData(blank);

    setModal({
      type: 'add'
    });
  };

  // EDIT
  const handleEdit = (row) => {

    setFormData({
      ...row
    });

    setModal({
      type: 'edit'
    });
  };

  // DELETE
  const handleDelete = async (row) => {

    try {

      let endpoint = activePanel;

      if (activePanel === 'smartcheck') {
        endpoint = 'smartchecks';
      }

      await axios.delete(
        `http://localhost:5000/api/${endpoint}/${row.id}`
      );

      // REFRESH
      if (activePanel === 'doctors') {
        await fetchDoctors();
      }

      else if (activePanel === 'schedules') {
        await fetchSchedules();
      }

      else if (activePanel === 'events') {
        await fetchEvents();
      }

      else if (activePanel === 'videos') {
        await fetchVideos();
      }

      else if (activePanel === 'smartcheck') {
        await fetchSmartChecks();
      }

      else if (activePanel === 'gallery') {
        await fetchGallery();
      }

      showToast('Data deleted successfully.');

    } catch (error) {

      console.error(error);

      showToast('Delete failed');
    }
  };

  // SAVE
  const handleSave = async () => {

    try {

      // =====================================
      // PROFILE
      // =====================================

      if (activePanel === 'profile') {

        await axios.put(
          'http://localhost:5000/api/profile',
          profileData
        );

        await fetchProfile();

        showToast('Profile updated successfully.');

        return;
      }

      // =====================================
      // ENDPOINT
      // =====================================

      let endpoint = activePanel;

      if (activePanel === 'smartcheck') {
        endpoint = 'smartchecks';
      }

      // =====================================
      // GALLERY (UPLOAD FILE)
      // =====================================

      if (activePanel === 'gallery') {

        const payload = new FormData();

        Object.keys(formData).forEach(key => {

          if (
            formData[key] !== undefined &&
            formData[key] !== null
          ) {
            payload.append(key, formData[key]);
          }
        });

        // ADD
        if (modal.type === 'add') {

          await axios.post(
            `http://localhost:5000/api/${endpoint}`,
            payload,
            {
              headers: {
                'Content-Type': 'multipart/form-data'
              }
            }
          );

          showToast('Gallery added successfully.');

        }

        // EDIT
        else {

          await axios.put(
            `http://localhost:5000/api/${endpoint}/${formData.id}`,
            payload,
            {
              headers: {
                'Content-Type': 'multipart/form-data'
              }
            }
          );

          showToast('Gallery updated successfully.');
        }

        await fetchGallery();

        setModal(null);

        return;
      }

      // =====================================
      // NORMAL CRUD
      // =====================================

      // ADD
      if (modal.type === 'add') {

        await axios.post(
          `http://localhost:5000/api/${endpoint}`,
          formData
        );

        showToast('Data added successfully.');

      }

      // EDIT
      else {

        await axios.put(
          `http://localhost:5000/api/${endpoint}/${formData.id}`,
          formData
        );

        showToast('Data updated successfully.');
      }

      // =====================================
      // REFRESH
      // =====================================

      if (activePanel === 'doctors') {
        await fetchDoctors();
      }

      else if (activePanel === 'schedules') {
        await fetchSchedules();
      }

      else if (activePanel === 'events') {
        await fetchEvents();
      }

      else if (activePanel === 'videos') {
        await fetchVideos();
      }

      else if (activePanel === 'smartcheck') {
        await fetchSmartChecks();
      }

      else if (activePanel === 'gallery') {
        await fetchGallery();
      }

      setModal(null);

    } catch (error) {

      console.error(error);

      showToast('Save failed');
    }
  };

  const handleLogout = () => {
    navigate('/admin/login');
  };

  return (
    <div className="admin-dash-root">

      <aside className={`admin-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-brand">

          <div className="sidebar-logo">
            <Activity size={20} />
          </div>

          <span>Admin Panel</span>

          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>

        </div>

        <nav className="sidebar-nav">

          {MENU_ITEMS.map(item => {

            const Icon = item.icon;

            return (
              <button
                key={item.key}
                className={`sidebar-item ${activePanel === item.key ? 'sidebar-active' : ''}`}
                onClick={() => {
                  setActivePanel(item.key);
                  setSidebarOpen(false);
                }}
              >

                <Icon size={18} />

                <span>{item.label}</span>

                {activePanel === item.key && (
                  <ChevronRight
                    size={14}
                    className="sidebar-arrow"
                  />
                )}

              </button>
            );
          })}

        </nav>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>

      <div className="admin-main">

        <header className="admin-topbar">

          <div className="topbar-left">

            <button
              className="hamburger-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <h1 className="topbar-title">
              {panel.label}
            </h1>

          </div>

          <div className="topbar-right">

            <button className="topbar-icon-btn">
              <Bell size={20} />
            </button>

            <div className="topbar-avatar">
              A
            </div>

          </div>

        </header>

        <div className="admin-content">

          <motion.div
            key={activePanel}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >

            {activePanel === 'profile' ? (

              <div className="profile-form-wrap">

                <div className="modal-form">

                  <div className="modal-field">
                    <label>Clinic Name</label>

                    <input
                      type="text"
                      value={profileData.name || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          name: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Motto</label>

                    <input
                      type="text"
                      value={profileData.motto || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          motto: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Tagline</label>

                    <input
                      type="text"
                      value={profileData.tagline || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          tagline: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Foundation</label>

                    <input
                      type="text"
                      value={profileData.foundation || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          foundation: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Founded</label>

                    <input
                      type="text"
                      value={profileData.founded || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          founded: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Address</label>

                    <input
                      type="text"
                      value={profileData.address || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          address: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Phone</label>

                    <input
                      type="text"
                      value={profileData.phone || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          phone: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Whatsapp</label>

                    <input
                      type="text"
                      value={profileData.whatsapp || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          whatsapp: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Email</label>

                    <input
                      type="text"
                      value={profileData.email || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          email: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Instagram</label>

                    <input
                      type="text"
                      value={profileData.instagram || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          instagram: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>History</label>

                    <textarea
                      value={profileData.history || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          history: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Vision</label>

                    <textarea
                      value={profileData.vision || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          vision: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="modal-field">
                    <label>Logo URL</label>

                    <input
                      type="text"
                      value={profileData.logo || ''}
                      onChange={e =>
                        setProfileData(prev => ({
                          ...prev,
                          logo: e.target.value
                        }))
                      }
                    />
                  </div>

                  <button
                    className="modal-save"
                    onClick={handleSave}
                  >
                    Save Profile
                  </button>

                </div>

              </div>
            ) : (

              <DataTable
                columns={panel.columns}
                rows={currentRows}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

            )}

          </motion.div>

        </div>

      </div>

      <AnimatePresence>

        {modal && (

          <Modal
            title={
              modal.type === 'add'
                ? `Add ${panel.label}`
                : `Edit ${panel.label}`
            }
            onClose={() => setModal(null)}
          >

            <div className="modal-form">

              {panel.fields.map(field => (

                <div
                  key={field.key}
                  className="modal-field"
                >

                  <label>
                    {field.label}
                  </label>

                  {field.type === 'select' ? (

                    <select
                      value={formData[field.key] || ''}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          [field.key]: e.target.value
                        }))
                      }
                    >

                      <option value="">
                        Select...
                      </option>

                      {field.options.map(option => (
                        <option
                          key={option}
                          value={option}
                        >
                          {option}
                        </option>
                      ))}

                    </select>

                  ) : (

                    <input
                      type={field.type}
                      onChange={e => {

                        if (field.type === 'file') {

                          setFormData(prev => ({
                            ...prev,
                            [field.key]: e.target.files[0]
                          }))

                        } else {

                          setFormData(prev => ({
                            ...prev,
                            [field.key]: e.target.value
                          }))
                        }
                      }}
                    />

                  )}

                </div>

              ))}

              <div className="modal-actions">

                <button
                  className="modal-cancel"
                  onClick={() => setModal(null)}
                >
                  Cancel
                </button>

                <button
                  className="modal-save"
                  onClick={handleSave}
                >
                  Save
                </button>

              </div>

            </div>

          </Modal>

        )}

      </AnimatePresence>

      <AnimatePresence>

        {toast && (
          <Toast
            msg={toast}
            onClose={() => setToast(null)}
          />
        )}

      </AnimatePresence>

    </div>
  );
}