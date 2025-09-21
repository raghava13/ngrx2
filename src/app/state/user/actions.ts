import { createAction, props } from '@ngrx/store';
import { createAsyncActions } from '../actions';
import { CreateUserRequest, User } from './models';

export const UserActions = {
  loadUsers: createAsyncActions<void, User[]>('User/Load Users'),
  createUser: createAsyncActions<CreateUserRequest, User>('User/Create User'),
  updateUser: createAsyncActions<User, User>('User/Update User'),
  deleteUser: createAsyncActions<number, void>('User/Delete User'),

  // New async actions
  loadUserById: createAsyncActions<number, User>('User/Load User By ID'),
  searchUsers: createAsyncActions<string, User[]>('User/Search Users'),

  // Synchronous actions for state manipulation
  selectUser: createAction('[User] Select User', props<{ userId: number }>()),
  clearSelectedUser: createAction('[User] Clear Selected User'),
  setUserFilter: createAction('[User] Set Filter', props<{ filter: string }>()),
  clearUserFilter: createAction('[User] Clear Filter'),
  resetUserState: createAction('[User] Reset State'),
  optimisticUpdateUser: createAction(
    '[User] Optimistic Update User',
    props<{ user: User }>()
  ),
  revertOptimisticUpdate: createAction(
    '[User] Revert Optimistic Update',
    props<{ originalUser: User }>()
  ),
};
