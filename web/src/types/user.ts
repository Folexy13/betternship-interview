export interface User {
  id: number;
  name: string;
  email?: string;
  phone: string;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  phone?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
