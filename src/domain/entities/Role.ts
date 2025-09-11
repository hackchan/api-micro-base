import { User } from "./User";
import { EntityBase } from "./EntityBase";
import { Permission } from "./Permissions";

export class Role implements EntityBase {
  constructor(
    public readonly id: string,
    public name: string,
    public description?: string,
    public permissions: Permission[] = [],
    public createdAt?: Date,
    public updatedAt?: Date
  ) {}

  // Verificar si tiene un permiso por nombre
  hasPermission(permissionName: string): boolean {
    return this.permissions.some((p) => p.name === permissionName);
  }

  // Verificar permiso (alias de hasPermission)
  can(permissionName: string): boolean {
    return this.hasPermission(permissionName);
  }

  // Agregar un permiso
  addPermission(permission: Permission): void {
    if (!this.hasPermission(permission.name)) {
      this.permissions.push(permission);
    }
  }

  // Eliminar un permiso por nombre
  removePermission(permissionName: string): void {
    this.permissions = this.permissions.filter(
      (p) => p.name !== permissionName
    );
  }

  // Eliminar un permiso por objeto Permission
  removePermissionObject(permission: Permission): void {
    this.removePermission(permission.name);
  }
}
// import { User } from "./User";

// export class Role {
//   public users: User[] = [];

//   constructor(
//     public readonly id: string,
//     public name: string,
//     public description?: string
//   ) {
//     if (!id) throw new Error("Role: id es requerido");
//     if (!name || name.trim() === "") throw new Error("Role: name es requerido");
//   }

//   addUser(user: User) {
//     if (!this.users.includes(user)) {
//       this.users.push(user);
//     }
//   }

//   removeUser(user: User) {
//     this.users = this.users.filter((u) => u !== user);
//   }
// }
