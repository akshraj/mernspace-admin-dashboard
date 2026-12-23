// Auth service

import type { Credentials, TenantRequest, UserRequest } from '../types';
import { api } from './client';

export const login = (credentials: Credentials) => api.post('/auth/login', credentials);
export const self = () => api.get('/auth/self');
export const logout = () => api.post('/auth/logout');

// User service

export const getUsers = () => api.get('/users');
export const addUser = (payload: UserRequest) => api.post('/users', payload);

// Tenant service

export const getRestaurants = () => api.get('/tenants');
export const addTenant = (payload: TenantRequest) => api.post('/tenants', payload);
