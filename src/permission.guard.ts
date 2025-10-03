import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Observable } from 'rxjs';

// Predefined permissions and roles
const PERMISSIONS = ['CREATE', 'VIEW', 'EDIT', 'DELETE'];

const ROLES = [
  {
    name: 'Admin',
    code: 'ADMIN',
    permissions: ['CREATE', 'VIEW', 'EDIT', 'DELETE'],
  },
  { name: "Personal", code: "PERSONAL", permissions: [] },
  { name: "Viewer", code: "VIEWER", permissions: ["VIEW"] }
];

// Same predefined users as service
const USERS = [
  { id: 1, name: "John Doe", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 2, name: "Grabriel Monroe", roles: ["PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 3, name: "Alex Xavier", roles: ["PERSONAL"], groups: ["GROUP_2"] },
  { id: 4, name: "Jarvis Khan", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_2"] },
  { id: 5, name: "Martines Polok", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1"] },
  { id: 6, name: "Gabriela Wozniak", roles: ["VIEWER", "PERSONAL"], groups: ["GROUP_1"] }
];

export class PermissionGuard implements CanActivate {
  constructor(private readonly requiredPermission: string) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const userId = Number(request.headers['authorization'] || '');

    const user = USERS.find(u => u.id === userId);
    if (!user) throw new ForbiddenException("Invalid user");

    // Collect all permissions from roles
    const userPermissions = user.roles.flatMap(r => {
      const roleDef = ROLES.find(ro => ro.code === r);
      return roleDef ? roleDef.permissions : [];
    });

    if (!userPermissions.includes(this.requiredPermission)) {
      throw new ForbiddenException("Not allowed to perform action due to insufficient permissions.");
    }

    return true;
  }
}
