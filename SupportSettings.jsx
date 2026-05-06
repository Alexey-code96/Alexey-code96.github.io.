import React, { useState, useEffect } from 'react';
import { api } from './client';
import { useLanguage } from './LanguageContext';

export default function SupportSettings() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const response = await api('/support/my-messages');
      setMessages(response);
    } catch (error) {
      console.error('Failed to load support messages:', error);
      setError('Failed to load support messages');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear messages when user starts typing
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.subject.trim() || !formData.message.trim()) {
      setError('Subject and message are required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      
      const response = await api('/support/create', {
        method: 'POST',
        body: JSON.stringify({
          subject: formData.subject.trim(),
          message: formData.message.trim()
        })
      });
      
      setSuccess('Support message sent successfully!');
      setFormData({ subject: '', message: '' });
      setShowForm(false);
      
      // Refresh messages list
      loadMessages();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Failed to send support message:', error);
      setError('Failed to send support message');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#ef4444';
      case 'in_progress': return '#f59e0b';
      case 'resolved': return '#10b981';
      case 'closed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'open': return 'Open';
      case 'in_progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      case 'closed': return 'Closed';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h1 className="page-title">Support</h1>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Support</h1>
      
      {error && (
        <div className="card" style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: 'var(--error)', color: 'white' }}>
          {error}
        </div>
      )}
      
      {success && (
        <div className="card" style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: 'var(--success)', color: 'white' }}>
          {success}
        </div>
      )}

      <div className="card" style={{ padding: '2rem', maxWidth: 800, marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Contact Support</h2>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'New Message'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Brief description of your issue"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '1rem'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Describe your issue in detail..."
                rows={6}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '1rem',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ minWidth: '120px' }}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>

      <div className="card" style={{ padding: '2rem', maxWidth: 800 }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Your Support Messages</h2>
        
        {messages.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
            No support messages yet. Click "New Message" to contact support.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((message) => (
              <div key={message.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{message.subject}</h3>
                  <span
                    style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '1rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'white',
                      backgroundColor: getStatusColor(message.status)
                    }}
                  >
                    {getStatusText(message.status)}
                  </span>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Your message:</strong>
                  <p style={{ margin: '0.5rem 0 0 0', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                    {message.message}
                  </p>
                </div>

                {message.admin_response && (
                  <div style={{ backgroundColor: 'var(--bg-hover)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                    <strong>Admin response:</strong>
                    <p style={{ margin: '0.5rem 0 0 0', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                      {message.admin_response}
                    </p>
                  </div>
                )}

                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                  Created: {new Date(message.created_at).toLocaleString()}
                  {message.updated_at !== message.created_at && (
                    <span> • Updated: {new Date(message.updated_at).toLocaleString()}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
