import { User } from '@/types/user.types';

export type RequestStatus = 
  | 'idle' 
  | 'sending-user' 
  | 'loading-users' 
  | 'succeeded' 
  | 'failed-sending-user' 
  | 'failed-loading-users';

export interface UsersState {
  items: User[];
  status: RequestStatus;
  error: string | null;
  currentPage: number;
  totalPages: number;
  successMessage: string | null;
}