import { Injectable } from '@angular/core';
import { EMPTY, Observable, of } from 'rxjs';
import { CreateUserRequest, User } from './state/user/models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor() {}

  getUsers(): Observable<User[]> {
    return of([
      { id: 1, name: 'Raghava', email: 'raghava@gmail.com' },
      { id: 2, name: 'Saket', email: 'saket@gmail.com' },
    ]);
  }

  createUser(request: CreateUserRequest): Observable<User> {
    return of({ id: 100, ...request });
  }

  updateUser(user: User): Observable<User> {
    return of(user);
  }

  deleteUser(id: number): Observable<void> {
    return EMPTY;
  }
}
