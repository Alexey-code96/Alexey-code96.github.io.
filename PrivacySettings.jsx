import React, { useState, useEffect } from 'react';
import { api } from './client';
import { useLanguage } from './LanguageContext';

export default function PrivacySettings() {
  const { t } = useLanguage();
  const [settings, setSettings] = useState({
    hide_last_seen: false,
    hide_online_status: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const response = await api('/privacy/settings');
      setSettings(response);
    } catch (error) {
      console.error('Failed to load privacy settings:', error);
      setError('Failed to load privacy settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    // Clear messages when user makes changes
    setError('');
    setSuccess('');
  };

  const saveSettings = async () => {
    try {
      setSaving(true);
      setError('');
      
      const response = await api('/privacy/settings', {
        method: 'PUT',
        body: JSON.stringify(settings)
      });
      
      setSuccess('Privacy settings saved successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Failed to save privacy settings:', error);
      setError('Failed to save privacy settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h1 className="page-title">Privacy Settings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Privacy Settings</h1>
      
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

      <div className="card" style={{ padding: '2rem', maxWidth: 600 }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Online Status</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={settings.hide_online_status}
                onChange={(e) => handleSettingChange('hide_online_status', e.target.checked)}
                style={{ width: '1.2rem', height: '1.2rem' }}
              />
              <div>
                <div style={{ fontWeight: 600 }}>Hide online status</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Other users won't be able to see when you're online
                </div>
              </div>
            </label>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={settings.hide_last_seen}
                onChange={(e) => handleSettingChange('hide_last_seen', e.target.checked)}
                style={{ width: '1.2rem', height: '1.2rem' }}
              />
              <div>
                <div style={{ fontWeight: 600 }}>Hide last seen time</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Other users won't be able to see when you were last active
                </div>
              </div>
            </label>
          </div>
        </div>

        <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            <strong>Note:</strong> These settings affect what other users can see about your activity. 
            You will always be able to see your own status.
          </div>
          
          <button
            type="button"
            className="btn btn-primary"
            onClick={saveSettings}
            disabled={saving}
            style={{ minWidth: '120px' }}
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
