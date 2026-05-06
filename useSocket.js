import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

// Mock socket for GitHub Pages deployment
export function useSocket() {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!user) return;
    
    // Create mock socket object
    const mockSocket = {
      emit: (event, data) => {
        console.log('Mock socket emit:', event, data);
      },
      on: (event, callback) => {
        console.log('Mock socket listener registered:', event);
      },
      off: (event, callback) => {
        console.log('Mock socket listener removed:', event);
      },
      disconnect: () => {
        console.log('Mock socket disconnected');
      }
    };
    
    setSocket(mockSocket);
    
    return () => {
      mockSocket.disconnect();
      setSocket(null);
    };
  }, [user]);

  return socket;
}
