import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { UserService } from '../../user.service';
import { UserActions } from './actions';

@Injectable()
export class UserEffects {
  constructor(
    private actions$: Actions,
    private userService: UserService // Inject your service here
  ) {}

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers.request),
      switchMap(() =>
        this.userService.getUsers().pipe(
          map((users) => UserActions.loadUsers.success({ data: users })),
          catchError((error) =>
            of(UserActions.loadUsers.failure({ error: error.message }))
          )
        )
      )
    )
  );

  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.createUser.request),
      switchMap(({ payload }) =>
        this.userService.createUser(payload!).pipe(
          map((user) => UserActions.createUser.success({ data: user })),
          catchError((error) =>
            of(UserActions.createUser.failure({ error: error.message }))
          )
        )
      )
    )
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUser.request),
      switchMap(({ payload }) =>
        this.userService.updateUser(payload!).pipe(
          map((user) => UserActions.updateUser.success({ data: user })),
          catchError((error) =>
            of(UserActions.updateUser.failure({ error: error.message }))
          )
        )
      )
    )
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.deleteUser.request),
      switchMap(({ payload }) =>
        this.userService.deleteUser(payload!).pipe(
          map(() => UserActions.deleteUser.success({ data: undefined })),
          catchError((error) =>
            of(UserActions.deleteUser.failure({ error: error.message }))
          )
        )
      )
    )
  );
}
