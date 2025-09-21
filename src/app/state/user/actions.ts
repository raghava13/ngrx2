import { createAsyncActions } from '../actions';
import { CreateUserRequest, User } from './models';

export const UserActions = {
  loadUsers: createAsyncActions<void, User[]>('User/Load Users'),
  createUser: createAsyncActions<CreateUserRequest, User>('User/Create User'),
  updateUser: createAsyncActions<User, User>('User/Update User'),
  deleteUser: createAsyncActions<number, void>('User/Delete User'),
};
