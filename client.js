// Mock API for GitHub Pages deployment
const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

// Mock user data
const mockUser = {
  id: 1,
  username: 'demo_user',
  email: 'demo@example.com',
  displayName: 'Demo User',
  bio: 'This is a demo user for the GitHub Pages version',
  avatar: null,
  createdAt: new Date().toISOString()
};

// Mock data storage
const mockData = {
  users: [mockUser],
  channels: [
    { id: 1, name: 'General Channel', description: 'General discussion channel', type: 'public', memberCount: 150 },
    { id: 2, name: 'Random', description: 'Random topics and fun', type: 'public', memberCount: 89 }
  ],
  groups: [
    { id: 1, name: 'Study Group', description: 'Study together', type: 'private', memberCount: 12 },
    { id: 2, name: 'Project Team', description: 'Project collaboration', type: 'private', memberCount: 8 }
  ],
  chats: [
    { id: 1, name: 'Alice', type: 'private', lastMessage: 'Hey there!', timestamp: new Date().toISOString() },
    { id: 2, name: 'Bob', type: 'private', lastMessage: 'See you tomorrow', timestamp: new Date().toISOString() }
  ]
};

export async function api(endpoint, options = {}) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const token = getToken();
  
  // Handle different endpoints
  if (endpoint === '/auth/me') {
    if (token) return mockUser;
    throw new Error('Not authenticated');
  }
  
  if (endpoint === '/auth/login' && options.method === 'POST') {
    const body = JSON.parse(options.body);
    if (body.username && body.password) {
      return { user: mockUser, token: 'mock_token_' + Date.now() };
    }
    throw new Error('Invalid credentials');
  }
  
  if (endpoint === '/auth/register' && options.method === 'POST') {
    const body = JSON.parse(options.body);
    if (body.username && body.password && body.email) {
      return { user: { ...mockUser, username: body.username, email: body.email }, token: 'mock_token_' + Date.now() };
    }
    throw new Error('Registration failed');
  }
  
  if (endpoint.startsWith('/channels')) {
    return mockData.channels;
  }
  
  if (endpoint.startsWith('/groups')) {
    return mockData.groups;
  }
  
  if (endpoint.startsWith('/chats')) {
    return mockData.chats;
  }
  
  // Return empty data for other endpoints
  return [];
}

export function apiForm(endpoint, formData, method = 'POST') {
  // Mock form data handling
  return api(endpoint, { method, body: formData });
}
