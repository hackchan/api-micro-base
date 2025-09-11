// Datos que vienen del frontend (crear usuario)
export interface CreateUserDTO {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roles?: string[]; // IDs de roles
}

// Para actualizar usuario (parcial)
export interface UpdateUserDTO {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
  isLocked?: boolean;
  roles?: string[];
}

// Datos que devuelves al cliente (no incluye passwordHash)
export interface UserDTO {
  id: string;
  username: string;
  email: string;
  fullName: string;
  roles: string[]; // nombres de los roles
  isActive: boolean;
  lastLoginAt?: Date;
}
