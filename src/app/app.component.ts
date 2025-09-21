import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { UserActions } from './state/user/actions';
import { CreateUserRequest, User } from './state/user/models';
import {
  selectCreateUserLoading,
  selectUsersData,
  selectUsersError,
  selectUsersLoading,
} from './state/user/selectors';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  users$: Observable<User[] | null>;
  usersLoading$: Observable<boolean>;
  usersError$: Observable<string | null>;
  createUserLoading$: Observable<boolean>;

  newUser: CreateUserRequest = { name: '', email: '' };

  constructor(private store: Store) {
    this.users$ = this.store.select(selectUsersData);
    this.usersLoading$ = this.store.select(selectUsersLoading);
    this.usersError$ = this.store.select(selectUsersError);
    this.createUserLoading$ = this.store.select(selectCreateUserLoading);
  }

  ngOnInit() {
    this.store.dispatch(UserActions.loadUsers.request({ payload: undefined }));
  }

  createUser() {
    this.store.dispatch(
      UserActions.createUser.request({ payload: this.newUser })
    );
  }
}
