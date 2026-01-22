import { User } from '../types/user';

// Define API endpoints
export const API_ENDPOINTS = {
  users: process.env.NEXT_PUBLIC_USERS_API_URL || 'https://jsonplaceholder.typicode.com/users',
  posts: process.env.NEXT_PUBLIC_POSTS_API_URL || 'https://jsonplaceholder.typicode.com/posts',
  randomUsers: process.env.NEXT_PUBLIC_RANDOM_USER_API_URL || 'https://randomuser.me/api/?results=10',
};

// Generic fetcher function for SWR
export const fetcher = async <T = any>(url: string): Promise<T> => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
};

// Typed fetcher for users
export const fetchUsers = () => fetcher<User[]>(API_ENDPOINTS.users);
