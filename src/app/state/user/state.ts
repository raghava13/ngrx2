import { LoadingState, initialLoadingState } from '../state';
import { User } from './models';

export interface UserState {
  users: LoadingState<User[]>;
  createUser: LoadingState<User>;
  updateUser: LoadingState<User>;
  deleteUser: LoadingState<void>;
}

export const initialUserState: UserState = {
  users: { ...initialLoadingState },
  createUser: { ...initialLoadingState },
  updateUser: { ...initialLoadingState },
  deleteUser: { ...initialLoadingState },
};
