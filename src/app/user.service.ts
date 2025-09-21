import { Injectable } from '@angular/core';
import { delay, EMPTY, Observable, of } from 'rxjs';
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
    ]).pipe(delay(2000));
  }

  createUser(request: CreateUserRequest): Observable<User> {
    return of({ id: 100, ...request }).pipe(delay(2000));
  }

  updateUser(user: User): Observable<User> {
    return of(user);
  }

  deleteUser(id: number): Observable<void> {
    return EMPTY;
  }
}
