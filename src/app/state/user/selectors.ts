import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './state';

export const selectUserState = createFeatureSelector<UserState>('user');

export const selectUsers = createSelector(
  selectUserState,
  (state) => state.users
);

export const selectUsersData = createSelector(
  selectUsers,
  (usersState) => usersState.data
);

export const selectUsersLoading = createSelector(
  selectUsers,
  (usersState) => usersState.isLoading
);

export const selectUsersError = createSelector(
  selectUsers,
  (usersState) => usersState.error
);

export const selectCreateUser = createSelector(
  selectUserState,
  (state) => state.createUser
);

export const selectCreateUserLoading = createSelector(
  selectCreateUser,
  (createUserState) => createUserState.isLoading
);

export const selectUpdateUser = createSelector(
  selectUserState,
  (state) => state.updateUser
);

export const selectUpdateUserLoading = createSelector(
  selectUpdateUser,
  (updateUserState) => updateUserState.isLoading
);

export const selectDeleteUser = createSelector(
  selectUserState,
  (state) => state.deleteUser
);

export const selectDeleteUserLoading = createSelector(
  selectDeleteUser,
  (deleteUserState) => deleteUserState.isLoading
);
