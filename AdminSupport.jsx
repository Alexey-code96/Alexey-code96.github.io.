import React, { useState, useEffect } from 'react';
import { api } from './client';

export default function AdminSupport() {
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    in_progress: 0,
    resolved: 0,
    closed: 0
  });
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadMessages();
    loadStats();
  }, [statusFilter]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const url = statusFilter ? `/support/admin/messages?status=${statusFilter}` : '/support/admin/messages';
      const response = await api(url);
      setMessages(response);
    } catch (error) {
      console.error('Failed to load support messages:', error);
      setError('Failed to load support messages');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await api('/support/admin/stats');
      setStats(response);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleStatusChange = async (messageId, newStatus) => {
    try {
      setUpdatingStatus(true);
      setError('');
      
      const response = await api(`/support/admin/messages/${messageId}`, {
        method: 'PUT',
        body: JSON.stringify({
          status: newStatus,
          admin_response: responseText
        })
      });
      
      setSuccess('Support message updated successfully');
      setResponseText('');
      setSelectedMessage(null);
      
      // Refresh messages and stats
      loadMessages();
      loadStats();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Failed to update support message:', error);
      setError('Failed to update support message');
    } finally {
      setUpdatingStatus(false);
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
        <h1 className="page-title">Admin Support</h1>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Admin Support</h1>
      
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

      {/* Statistics */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', maxWidth: 800 }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Support Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>{stats.total}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Messages</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>{stats.open}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Open</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>{stats.in_progress}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>In Progress</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>{stats.resolved}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Resolved</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6b7280' }}>{stats.closed}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Closed</div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', maxWidth: 800 }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600 }}>Filter by status:</span>
          <button
            type="button"
            className={`btn ${statusFilter === '' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setStatusFilter('')}
          >
            All
          </button>
          <button
            type="button"
            className={`btn ${statusFilter === 'open' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setStatusFilter('open')}
          >
            Open
          </button>
          <button
            type="button"
            className={`btn ${statusFilter === 'in_progress' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setStatusFilter('in_progress')}
          >
            In Progress
          </button>
          <button
            type="button"
            className={`btn ${statusFilter === 'resolved' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setStatusFilter('resolved')}
          >
            Resolved
          </button>
          <button
            type="button"
            className={`btn ${statusFilter === 'closed' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setStatusFilter('closed')}
          >
            Closed
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="card" style={{ padding: '2rem', maxWidth: 1000 }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
          Support Messages {statusFilter && `(${getStatusText(statusFilter)})`}
        </h2>
        
        {messages.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
            No support messages found.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {messages.map((message) => (
              <div key={message.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                      {message.avatar_url ? (
                        <img src={message.avatar_url} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                      ) : (
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                          {(message.display_name || message.username || '?')[0].toUpperCase()}
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 600 }}>{message.display_name || message.username}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>@{message.username}</div>
                      </div>
                    </div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{message.subject}</h3>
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
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <strong>User message:</strong>
                  <p style={{ margin: '0.5rem 0 0 0', lineHeight: 1.5, whiteSpace: 'pre-wrap', backgroundColor: 'var(--bg-hover)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                    {message.message}
                  </p>
                </div>

                {message.admin_response && (
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Admin response:</strong>
                    <p style={{ margin: '0.5rem 0 0 0', lineHeight: 1.5, whiteSpace: 'pre-wrap', backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                      {message.admin_response}
                    </p>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Created: {new Date(message.created_at).toLocaleString()}
                    {message.updated_at !== message.created_at && (
                      <span> • Updated: {new Date(message.updated_at).toLocaleString()}</span>
                    )}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <select
                      value={message.status}
                      onChange={(e) => {
                        setSelectedMessage(message);
                        setResponseText(message.admin_response || '');
                      }}
                      style={{
                        padding: '0.5rem',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)',
                        backgroundColor: 'var(--bg)'
                      }}
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                    
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setSelectedMessage(message);
                        setResponseText(message.admin_response || '');
                      }}
                    >
                      Respond
                    </button>
                  </div>
                </div>

                {selectedMessage?.id === message.id && (
                  <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'var(--bg-hover)', borderRadius: 'var(--radius)' }}>
                    <h4 style={{ margin: '0 0 1rem 0' }}>Update Response & Status</h4>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                        Admin Response
                      </label>
                      <textarea
                        value={responseText}
                        onChange={(e) => setResponseText(e.target.value)}
                        placeholder="Enter your response..."
                        rows={4}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius)',
                          fontSize: '1rem',
                          resize: 'vertical',
                          fontFamily: 'inherit'
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setSelectedMessage(null);
                          setResponseText('');
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleStatusChange(message.id, message.status)}
                        disabled={updatingStatus}
                      >
                        {updatingStatus ? 'Updating...' : 'Update'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
