import { LoadingState, initialLoadingState } from '../state';
import { User } from './models';

export interface UserState {
  users: LoadingState<User[]>;
  createUser: LoadingState<User>;
  updateUser: LoadingState<User>;
  deleteUser: LoadingState<void>;
  loadUserById: LoadingState<User>;
  searchUsers: LoadingState<User[]>;

  // Additional state properties
  selectedUserId: number | null;
  filter: string;
  originalUsersBeforeOptimisticUpdate: User[] | null;
}

export const initialUserState: UserState = {
  users: { ...initialLoadingState },
  createUser: { ...initialLoadingState },
  updateUser: { ...initialLoadingState },
  deleteUser: { ...initialLoadingState },
  loadUserById: { ...initialLoadingState },
  searchUsers: { ...initialLoadingState },

  // Additional states
  selectedUserId: null,
  filter: '',
  originalUsersBeforeOptimisticUpdate: null,
};
