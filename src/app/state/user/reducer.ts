import { createReducer, on } from '@ngrx/store';
import { createDefaultActions } from '../reducer-helper';
import { UserActions } from './actions';
import { initialUserState, UserState } from './state';

const userActions: {
  action: any;
  state: keyof UserState;
}[] = [
  { action: UserActions.loadUsers, state: 'users' },
  { action: UserActions.createUser, state: 'createUser' },
  { action: UserActions.updateUser, state: 'updateUser' },
  { action: UserActions.deleteUser, state: 'deleteUser' },
  { action: UserActions.loadUserById, state: 'loadUserById' },
  { action: UserActions.searchUsers, state: 'searchUsers' },
];

const defaultActions = createDefaultActions<UserState>(userActions);

export const userReducer = createReducer(
  initialUserState,
  // ========== STANDARD ASYNC ACTIONS ==========
  ...defaultActions,

  // ========== CUSTOM ASYNC LOGIC ==========

  // Create User - Add to users list on success
  on(UserActions.createUser.request, (state: UserState) => ({
    ...state,
    createUser: {
      ...state.createUser,
      isLoading: true,
      error: null,
    },
  })),
  on(UserActions.createUser.success, (state: UserState, action) => ({
    ...state,
    createUser: {
      ...state.createUser,
      data: action.data,
      isLoading: false,
      error: null,
    },
    // Also add the new user to the users list
    users: {
      ...state.users,
      data: state.users.data
        ? [...state.users.data, action.data]
        : [action.data],
    },
  })),
  on(UserActions.createUser.failure, (state: UserState, action) => ({
    ...state,
    createUser: {
      ...state.createUser,
      isLoading: false,
      error: action.error,
    },
  })),

  // Update User - Update user in users list on success
  on(UserActions.updateUser.request, (state: UserState) => ({
    ...state,
    updateUser: {
      ...state.updateUser,
      isLoading: true,
      error: null,
    },
  })),
  on(UserActions.updateUser.success, (state: UserState, action) => ({
    ...state,
    updateUser: {
      ...state.updateUser,
      data: action.data,
      isLoading: false,
      error: null,
    },
    // Update the user in the users list
    users: {
      ...state.users,
      data:
        state.users.data?.map((user: any) =>
          user.id === action.data.id ? action.data : user
        ) || null,
    },
  })),
  on(UserActions.updateUser.failure, (state: UserState, action) => ({
    ...state,
    updateUser: {
      ...state.updateUser,
      isLoading: false,
      error: action.error,
    },
  })),

  // ========== SYNCHRONOUS ACTIONS ==========

  // Select User
  on(UserActions.selectUser, (state: UserState, { userId }) => ({
    ...state,
    selectedUserId: userId,
  })),

  // Clear Selected User
  on(UserActions.clearSelectedUser, (state: UserState) => ({
    ...state,
    selectedUserId: null,
  })),

  // Set Filter
  on(UserActions.setUserFilter, (state: UserState, { filter }) => ({
    ...state,
    filter,
  })),

  // Clear Filter
  on(UserActions.clearUserFilter, (state: UserState) => ({
    ...state,
    filter: '',
  })),

  // Reset State
  on(UserActions.resetUserState, () => ({
    ...initialUserState,
  })),

  // Optimistic Update
  on(UserActions.optimisticUpdateUser, (state: UserState, { user }) => ({
    ...state,
    originalUsersBeforeOptimisticUpdate: state.users.data,
    users: {
      ...state.users,
      data:
        state.users.data?.map((u: any) => (u.id === user.id ? user : u)) ||
        null,
    },
  })),

  // Revert Optimistic Update
  on(UserActions.revertOptimisticUpdate, (state: UserState) => ({
    ...state,
    users: {
      ...state.users,
      data: state.originalUsersBeforeOptimisticUpdate,
    },
    originalUsersBeforeOptimisticUpdate: null,
  }))
);
