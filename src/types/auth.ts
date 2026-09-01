export type Role = 'ADMIN' | 'ANALYST' | 'USER';

export interface User {
  uuid: string;
  email: string;
  fullName: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  type: string;
  uuid: string;
  email: string;
  fullName: string;
  role: Role;
}
