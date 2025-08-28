import { User, LoginCredentials, SignupCredentials } from '../types/auth';

// Mock API responses - replace with actual API calls
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@budget.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    lastLogin: '2024-01-20T14:30:00Z',
    profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '2',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    status: 'active',
    createdAt: '2024-01-16T11:00:00Z',
    lastLogin: '2024-01-19T09:15:00Z',
    profilePicture: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '3',
    email: 'jane@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'user',
    status: 'active',
    createdAt: '2024-01-17T12:00:00Z',
    lastLogin: '2024-01-18T16:45:00Z',
    profilePicture: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  }
];

let currentUsers = [...mockUsers];

export const api = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === credentials.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Mock JWT token
    const token = `mock-jwt-${user.id}-${Date.now()}`;
    
    return { user, token };
  },

  async signup(credentials: SignupCredentials): Promise<{ user: User; token: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const existingUser = mockUsers.find(u => u.email === credentials.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      email: credentials.email,
      firstName: credentials.firstName,
      lastName: credentials.lastName,
      role: 'user',
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    currentUsers = [...mockUsers];
    
    const token = `mock-jwt-${newUser.id}-${Date.now()}`;
    
    return { user: newUser, token };
  },

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const userIndex = currentUsers.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    currentUsers[userIndex] = { ...currentUsers[userIndex], ...data };
    return currentUsers[userIndex];
  },

  async uploadProfilePicture(userId: string, file: File): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock upload - return random profile picture URL
    const profilePictures = [
      'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    ];
    
    return profilePictures[Math.floor(Math.random() * profilePictures.length)];
  },

  async getAllUsers(): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 600));
    return currentUsers;
  },

  async updateUserStatus(userId: string, status: 'active' | 'suspended'): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const userIndex = currentUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      currentUsers[userIndex].status = status;
    }
  },

  async deleteUser(userId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    currentUsers = currentUsers.filter(u => u.id !== userId);
  }
};