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

// New async operation selectors
export const selectLoadUserById = createSelector(
  selectUserState,
  (state) => state.loadUserById
);

export const selectLoadUserByIdData = createSelector(
  selectLoadUserById,
  (state) => state.data
);

export const selectLoadUserByIdLoading = createSelector(
  selectLoadUserById,
  (state) => state.isLoading
);

export const selectSearchUsers = createSelector(
  selectUserState,
  (state) => state.searchUsers
);

export const selectSearchUsersData = createSelector(
  selectSearchUsers,
  (state) => state.data
);

export const selectSearchUsersLoading = createSelector(
  selectSearchUsers,
  (state) => state.isLoading
);

// New state property selectors
export const selectSelectedUserId = createSelector(
  selectUserState,
  (state) => state.selectedUserId
);

export const selectSelectedUser = createSelector(
  selectUsersData,
  selectSelectedUserId,
  (users, selectedUserId) => {
    if (!users || !selectedUserId) return null;
    return users.find((user) => user.id === selectedUserId) || null;
  }
);

export const selectUserFilter = createSelector(
  selectUserState,
  (state) => state.filter
);

// Filtered users based on current filter
export const selectFilteredUsers = createSelector(
  selectUsersData,
  selectUserFilter,
  (users, filter) => {
    if (!users) return null;
    if (!filter.trim()) return users;

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(filter.toLowerCase()) ||
        user.email.toLowerCase().includes(filter.toLowerCase())
    );
  }
);

// Combined loading states
export const selectAnyUserOperationLoading = createSelector(
  selectUsersLoading,
  selectCreateUserLoading,
  selectUpdateUserLoading,
  selectDeleteUserLoading,
  selectLoadUserByIdLoading,
  selectSearchUsersLoading,
  (loadUsers, createUser, updateUser, deleteUser, loadById, search) =>
    loadUsers || createUser || updateUser || deleteUser || loadById || search
);

// User statistics
export const selectUserCount = createSelector(
  selectUsersData,
  (users) => users?.length || 0
);

export const selectFilteredUserCount = createSelector(
  selectFilteredUsers,
  (filteredUsers) => filteredUsers?.length || 0
);
