import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UpdateUserDto } from 'src/dto/update-user.dto';


// Predefined groups and roles
const GROUPS = ["GROUP_1", "GROUP_2"];
const ROLES = ["ADMIN", "PERSONAL", "VIEWER"];

// Predefined users
let users = [
  { id: 1, name: "John Doe", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 2, name: "Grabriel Monroe", roles: ["PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 3, name: "Alex Xavier", roles: ["PERSONAL"], groups: ["GROUP_2"] },
  { id: 4, name: "Jarvis Khan", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_2"] },
  { id: 5, name: "Martines Polok", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1"] },
  { id: 6, name: "Gabriela Wozniak", roles: ["VIEWER", "PERSONAL"], groups: ["GROUP_1"] }
];

@Injectable()
export class UsersService {
  private users = users;

  private validateRoles(roles: string[]) {
    if (!roles.every(r => ROLES.includes(r))) {
      throw new BadRequestException("Invalid roles");
    }
  }

  private validateGroups(groups: string[]) {
    if (!groups.every(g => GROUPS.includes(g))) {
      throw new BadRequestException("Invalid groups");
    }
  }

  create(dto: CreateUserDto) {
    this.validateRoles(dto.roles);
    this.validateGroups(dto.groups);
    const id = this.users.length ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
    const newUser = { id, ...dto };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }

  update(id: number, dto: UpdateUserDto) {
    const user = this.findOne(id);
    if (dto.roles) this.validateRoles(dto.roles);
    if (dto.groups) this.validateGroups(dto.groups);
    Object.assign(user, dto);
    return user;
  }

  remove(id: number) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException("User not found");
    const deleted = this.users[index];
    this.users.splice(index, 1);
    return deleted;
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  // Managed users
  managedUsers(id: number) {
    const manager = this.findOne(id);
    if (!manager.roles.includes("ADMIN")) return [];
    return this.users.filter(u =>
      u.groups.some(g => manager.groups.includes(g)) && u.id !== manager.id
    );
  }
}
