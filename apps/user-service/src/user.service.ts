import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: 'Surya' },
    { id: 2, name: 'Kanta' },
  ];

  getUsers() {
    return this.users;
  }
}
