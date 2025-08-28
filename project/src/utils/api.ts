import { LoginCredentials, SignupData, User, ProfileUpdateData } from '../types/auth';

const API_BASE_URL = 'http://localhost:3001/api';

// Mock API responses for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@budget.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    isActive: true,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    email: 'jane@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'user',
    isActive: false,
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
];

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authAPI = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await delay(1000);
    
    // Mock authentication
    if (credentials.email === 'admin@budget.com' && credentials.password === 'admin123') {
      return {
        user: mockUsers[0],
        token: 'mock-admin-token-' + Date.now(),
      };
    } else if (credentials.email === 'john@example.com' && credentials.password === 'user123') {
      return {
        user: mockUsers[1],
        token: 'mock-user-token-' + Date.now(),
      };
    }
    
    throw new ApiError(401, 'Invalid credentials');
  },

  async signup(data: SignupData): Promise<{ user: User; token: string }> {
    await delay(1000);
    
    // Check if user already exists
    const existingUser = mockUsers.find(user => user.email === data.email);
    if (existingUser) {
      throw new ApiError(409, 'User already exists');
    }
    
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'user',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    mockUsers.push(newUser);
    
    return {
      user: newUser,
      token: 'mock-token-' + Date.now(),
    };
  },

  async updateProfile(data: ProfileUpdateData): Promise<User> {
    await delay(500);
    
    // Mock update - in real app, would send to server
    const mockUpdatedUser: User = {
      id: '1',
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      profilePicture: data.profilePicture,
      role: 'user',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: new Date().toISOString(),
    };
    
    return mockUpdatedUser;
  },

  async getAllUsers(): Promise<User[]> {
    await delay(500);
    return [...mockUsers];
  },

  async toggleUserStatus(userId: string): Promise<User> {
    await delay(500);
    const userIndex = mockUsers.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      throw new ApiError(404, 'User not found');
    }
    
    mockUsers[userIndex].isActive = !mockUsers[userIndex].isActive;
    mockUsers[userIndex].updatedAt = new Date().toISOString();
    
    return mockUsers[userIndex];
  },

  async deleteUser(userId: string): Promise<void> {
    await delay(500);
    const userIndex = mockUsers.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      throw new ApiError(404, 'User not found');
    }
    
    mockUsers.splice(userIndex, 1);
  },
};