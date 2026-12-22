// Auth service

import type { Credentials } from '../types';
import { api } from './client';

export const login = (credentials: Credentials) => api.post('/auth/login', credentials);
export const self = () => api.get('/auth/self');
export const logout = () => api.post('/auth/logout');

// User service

export const getUsers = () => api.get('/users');

// Tenant service

export const getRestaurants = () => api.get('/tenants');
