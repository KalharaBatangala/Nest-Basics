import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
    { id: 1, name: 'Kalhara' },
    { id: 2, name: 'Alex' },
    { id: 3, name: 'Ruwanthika' },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  create(name: string) {
    const newUser = {
      id: this.users.length + 1,
      name: name,
    };
    this.users.push(newUser);
    return newUser;
  }
}
