import { User } from '@/types/user.types';

export interface CreateUserResponse {
  id: string;
  name: string;
  job: string;
  createdAt: string;
}

export interface UsersApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}