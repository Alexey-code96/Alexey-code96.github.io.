import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { LanguageProvider } from './LanguageContext';
import Layout from './Layout';
import Login from './Login';
import Register from './Register';
import Profile from './Profile';
import ProfileEdit from './ProfileEdit';
import UserProfile from './UserProfile';
import Blacklist from './Blacklist';
import PrivacySettings from './PrivacySettings';
import SupportSettings from './SupportSettings';
import AdminSupport from './AdminSupport';
import Chats from './Chats';
import ChatView from './ChatView';
import Channels from './Channels';
import ChannelView from './ChannelView';
import Groups from './Groups';
import GroupView from './GroupView';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page">Loading...</div>;
  if (user) return <Navigate to="/" replace />;
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/channels" replace />} />
        <Route path="profile" element={<Profile />} />
        <Route path="profile/edit" element={<ProfileEdit />} />
        <Route path="users/:username" element={<UserProfile />} />
        <Route path="blacklist" element={<Blacklist />} />
        <Route path="privacy" element={<PrivacySettings />} />
        <Route path="support" element={<SupportSettings />} />
        <Route path="admin/support" element={<AdminSupport />} />
        <Route path="chats" element={<Chats />} />
        <Route path="chats/:id" element={<ChatView />} />
        <Route path="channels" element={<Channels />} />
        <Route path="channels/:id" element={<ChannelView />} />
        <Route path="groups" element={<Groups />} />
        <Route path="groups/:id" element={<GroupView />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function AppWithLanguage() {
  return (
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
}
