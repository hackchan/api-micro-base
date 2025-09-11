export interface PermissionDTO {
  id: string;
  name: string;
  description?: string;
  category?: string;
}

export interface CreatePermissionDTO {
  name: string;
  description?: string;
  category?: string;
}

export interface UpdatePermissionDTO {
  name?: string;
  description?: string;
  category?: string;
}
