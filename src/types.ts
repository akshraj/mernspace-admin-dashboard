export type Credentials = {
  email: string;
  password: string;
};

export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
};

export type Tenant = {
  name: string;
  address: string;
  id: number;
};

export type Role = 'admin' | 'manager' | 'customer';
export type UserRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  tenantId: number | null;
  role: Role;
};

export type TenantRequest = {
  name: string;
  address: string;
};
