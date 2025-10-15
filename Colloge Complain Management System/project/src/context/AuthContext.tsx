import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'staff' | 'admin';
}

interface Complaint {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved' | 'closed';
  encrypted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  complaints: Complaint[];
  login: (email: string, password: string, role: string) => boolean;
  register: (name: string, email: string, password: string, role: string) => boolean;
  logout: () => void;
  submitComplaint: (complaint: Omit<Complaint, 'id' | 'userId' | 'status' | 'createdAt' | 'updatedAt'>) => void;
  updateComplaintStatus: (id: string, status: Complaint['status']) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data for demonstration
const mockUsers = [
  { id: '1', name: 'John Student', email: 'student@college.edu', password: 'student123', role: 'student' as const },
  { id: '2', name: 'Jane Staff', email: 'staff@college.edu', password: 'staff123', role: 'staff' as const },
  { id: '3', name: 'Admin User', email: 'admin@college.edu', password: 'admin123', role: 'admin' as const },
  { id: '4', name: 'Test Student', email: 'test@student.com', password: 'test123', role: 'student' as const },
  { id: '5', name: 'Test Staff', email: 'test@staff.com', password: 'test123', role: 'staff' as const },
  { id: '6', name: 'Test Admin', email: 'test@admin.com', password: 'test123', role: 'admin' as const },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: '1',
      userId: '1',
      title: 'Library Internet Issue',
      description: 'The WiFi in the library is very slow and keeps disconnecting.',
      category: 'Infrastructure',
      status: 'pending',
      encrypted: true,
      createdAt: '2025-01-13T10:00:00Z',
      updatedAt: '2025-01-13T10:00:00Z'
    },
    {
      id: '2',
      userId: '2',
      title: 'Cafeteria Hygiene',
      description: 'The cafeteria needs better cleaning practices.',
      category: 'Health & Safety',
      status: 'in-progress',
      encrypted: false,
      createdAt: '2025-01-12T14:30:00Z',
      updatedAt: '2025-01-13T09:15:00Z'
    }
  ]);
  const [users, setUsers] = useState(mockUsers);

  const login = (email: string, password: string, role: string): boolean => {
    const foundUser = users.find(u => 
      u.email === email && u.password === password && u.role === role
    );
    
    if (foundUser) {
      setUser({ id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role });
      localStorage.setItem('user', JSON.stringify({ id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role }));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string, role: string): boolean => {
    if (users.find(u => u.email === email)) {
      return false; // User already exists
    }
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: role as 'student' | 'staff' | 'admin'
    };
    
    setUsers([...users, newUser]);
    const userSession = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    setUser(userSession);
    localStorage.setItem('user', JSON.stringify(userSession));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const submitComplaint = (complaint: Omit<Complaint, 'id' | 'userId' | 'status' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;
    
    const newComplaint: Complaint = {
      ...complaint,
      id: Date.now().toString(),
      userId: user.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setComplaints([...complaints, newComplaint]);
  };

  const updateComplaintStatus = (id: string, status: Complaint['status']) => {
    setComplaints(complaints.map(complaint => 
      complaint.id === id 
        ? { ...complaint, status, updatedAt: new Date().toISOString() }
        : complaint
    ));
  };

  return (
    <AuthContext.Provider value={{
      user,
      complaints,
      login,
      register,
      logout,
      submitComplaint,
      updateComplaintStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}