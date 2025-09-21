import { createReducer, on } from '@ngrx/store';
import { createLoadingReducer } from '../reducer';
import { initialLoadingState } from '../state';
import { UserActions } from './actions';
import { initialUserState } from './state';

const usersReducer = createLoadingReducer(
  initialLoadingState,
  UserActions.loadUsers
);

const createUserReducer = createLoadingReducer(
  initialLoadingState,
  UserActions.createUser
);

const updateUserReducer = createLoadingReducer(
  initialLoadingState,
  UserActions.updateUser
);

const deleteUserReducer = createLoadingReducer(
  initialLoadingState,
  UserActions.deleteUser
);

export const userReducer = createReducer(
  initialUserState,
  // Load Users
  on(UserActions.loadUsers.request, (state) => ({
    ...state,
    users: usersReducer(
      state.users,
      UserActions.loadUsers.request({ payload: undefined })
    ),
  })),
  on(UserActions.loadUsers.success, (state, action) => ({
    ...state,
    users: usersReducer(state.users, action),
  })),
  on(UserActions.loadUsers.failure, (state, action) => ({
    ...state,
    users: usersReducer(state.users, action),
  })),

  // Create User
  on(UserActions.createUser.request, (state) => ({
    ...state,
    createUser: createUserReducer(
      state.createUser,
      UserActions.createUser.request({ payload: undefined })
    ),
  })),
  on(UserActions.createUser.success, (state, action) => ({
    ...state,
    createUser: createUserReducer(state.createUser, action),
  })),
  on(UserActions.createUser.failure, (state, action) => ({
    ...state,
    createUser: createUserReducer(state.createUser, action),
  })),

  // Update User
  on(UserActions.updateUser.request, (state) => ({
    ...state,
    updateUser: updateUserReducer(
      state.updateUser,
      UserActions.updateUser.request({ payload: undefined })
    ),
  })),
  on(UserActions.updateUser.success, (state, action) => ({
    ...state,
    updateUser: updateUserReducer(state.updateUser, action),
  })),
  on(UserActions.updateUser.failure, (state, action) => ({
    ...state,
    updateUser: updateUserReducer(state.updateUser, action),
  })),

  // Delete User
  on(UserActions.deleteUser.request, (state) => ({
    ...state,
    deleteUser: deleteUserReducer(
      state.deleteUser,
      UserActions.deleteUser.request({ payload: undefined })
    ),
  })),
  on(UserActions.deleteUser.success, (state, action) => ({
    ...state,
    deleteUser: deleteUserReducer(state.deleteUser, action),
  })),
  on(UserActions.deleteUser.failure, (state, action) => ({
    ...state,
    deleteUser: deleteUserReducer(state.deleteUser, action),
  }))
);

// export const userReducerSimplified = createAsyncFeatureReducer(
//     initialUserState,
//     UserActions,
//     {
//       loadUsers: 'users',
//       createUser: 'createUser',
//       updateUser: 'updateUser',
//       deleteUser: 'deleteUser'
//     }
//   );
