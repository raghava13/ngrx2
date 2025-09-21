import { createAsyncFeatureReducer } from '../reducer-helper';
import { UserActions } from './actions';
import { initialUserState } from './state';

export const userReducerSimplified = createAsyncFeatureReducer(
  initialUserState,
  UserActions,
  {
    loadUsers: 'users',
    createUser: 'createUser',
    updateUser: 'updateUser',
    deleteUser: 'deleteUser',
  }
);
