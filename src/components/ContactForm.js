import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './ContactForm.css';
import { useTranslation } from 'react-i18next';

// Anti-spam sans service tiers : un champ caché que seuls les robots remplissent
// (« pot de miel ») et un délai minimum entre l'ouverture de la page et l'envoi.
const HONEYPOT_FIELD = 'website';
const MIN_FILL_MS = 3000;

const ContactForm = () => {
  const { t } = useTranslation();
  // Initialize EmailJS with public key
  useEffect(() => {
    emailjs.init(process.env.REACT_APP_EMAILJS_ID);
  }, []);

  const openedAtRef = useRef(Date.now());
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_lastname: '',
    user_email: '',
    company: '',
    title: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  // Validate email format
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form before submission
  const validateForm = () => {
    const newErrors = {};

    if (!formData.user_name.trim()) {
      newErrors.user_name = 'form.first_name_required';
    }
    if (!formData.user_lastname.trim()) {
      newErrors.user_lastname = 'form.last_name_required';
    }
    if (!formData.user_email.trim()) {
      newErrors.user_email = 'form.email_required';
    } else if (!validateEmail(formData.user_email)) {
      newErrors.user_email = 'form.invalid_email_format';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'form.message_required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'form.message_too_short';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Robot probable : on affiche le succès sans rien envoyer.
    if (honeypot || Date.now() - openedAtRef.current < MIN_FILL_MS) {
      setStatus('success');
      setTimeout(() => setStatus(''), 3000);
      return;
    }

    setStatus('sending');

    try {
      // 1. Send message to contact email
      const messageParams = {
        title: formData.title || 'New contact message',
        name: `${formData.user_name} ${formData.user_lastname}`,
        email: formData.user_email,
        company: formData.company,
        message: formData.message,
        time: new Date().toLocaleString(),
        to_email: process.env.REACT_APP_CONTACT_EMAIL
      };

      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE,
        process.env.REACT_APP_EMAILJS_TEMPLATE,
        messageParams
      );

      // 2. Send confirmation to sender
      const autoReplyParams = {
        user_email: formData.user_email,
        from_name: `${formData.user_name} ${formData.user_lastname}`,
      };

      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE,
        process.env.REACT_APP_EMAILJS_AUTOREPLY,
        autoReplyParams
      );

      setStatus('success');
      setFormData({
        user_name: '',
        user_lastname: '',
        user_email: '',
        company: '',
        title: '',
        message: ''
      });
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <input
            type="text"
            name="user_name"
            placeholder={t('form.first_name')}
            value={formData.user_name}
            onChange={handleChange}
            className={errors.user_name ? 'error' : ''}
            required
          />
          {errors.user_name && <span className="error-message">{t(errors.user_name)}</span>}
        </div>
        <div className="form-group">
          <input
            type="text"
            name="user_lastname"
            placeholder={t('form.last_name')}
            value={formData.user_lastname}
            onChange={handleChange}
            className={errors.user_lastname ? 'error' : ''}
            required
          />
          {errors.user_lastname && <span className="error-message">{t(errors.user_lastname)}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <input
            type="text"
            name="company"
            placeholder={t('form.company')}
            value={formData.company}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            name="user_email"
            placeholder={t('form.email_address')}
            value={formData.user_email}
            onChange={handleChange}
            className={errors.user_email ? 'error' : ''}
            required
          />
          {errors.user_email && <span className="error-message">{t(errors.user_email)}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder={t('form.message_title')}
            value={formData.title}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <textarea
            name="message"
            placeholder={t('form.your_message')}
            value={formData.message}
            onChange={handleChange}
            className={errors.message ? 'error' : ''}
            required
          />
          {errors.message && <span className="error-message">{t(errors.message)}</span>}
        </div>
      </div>

      {/* Pot de miel : invisible pour les visiteurs, ignoré par les lecteurs d'écran */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={HONEYPOT_FIELD}>Website</label>
        <input
          type="text"
          id={HONEYPOT_FIELD}
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <button
        type="submit" 
        className="submit-btn"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? t('form.sending') : t('form.send')}
      </button>
      
      {status === 'success' && (
        <div className="status-message success">
          {t('form.message_sent')}
        </div>
      )}
      {status === 'error' && (
        <div className="status-message error">
          {t('form.error_occurred')}
        </div>
      )}
    </form>
  );
};

export default ContactForm; 