import { Request, Response } from "express";
import { RoleRepositoryImpl } from "@infrastructure/repositories/roles/RoleRepositoryImp";
import { PermissionRepositoryImpl } from "@infrastructure/repositories/permissions/PermissionRepositoryImpl";
import { CreateRoleUseCase } from "@application/use-cases/Roles/CreateRoleUseCase";
import { ListRolesUseCase } from "@application/use-cases/Roles/ListRolesUseCase";
import { DeleteRoleUseCase } from "@application/use-cases/Roles/DeleteRoleUseCase";
import { UpdateRoleCase } from "@application/use-cases/Roles/UpdateRoleCase";
import { AddPermissionToRoleUseCase } from "@application/use-cases/Roles/AddPermissionToRoleUseCase";
import { RemovePermissionFromRoleUseCase } from "@application/use-cases/Roles/RemovePermissionFromRoleUseCase";
import { asyncHandler } from "@middlewares/AsyncHandler";
import { successResponse } from "@utils/response";

const repo = new RoleRepositoryImpl();
const permissionRepo = new PermissionRepositoryImpl();

export class RoleController {
  addPermission = asyncHandler(async (req: Request, res: Response) => {
    const { roleId, permissionId } = req.params;
    const uc = new AddPermissionToRoleUseCase(repo, permissionRepo);
    const result = await uc.execute(roleId, permissionId);
    return successResponse(
      res,
      result,
      "Permiso agregado al rol correctamente"
    );
  });

  removePermission = asyncHandler(async (req: Request, res: Response) => {
    const { roleId, permissionId } = req.params;
    const uc = new RemovePermissionFromRoleUseCase(repo, permissionRepo);
    const result = await uc.execute(roleId, permissionId);
    return successResponse(
      res,
      result,
      "Permiso removido del rol correctamente"
    );
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const uc = new CreateRoleUseCase(repo);
    const result = await uc.execute(req.body);
    return successResponse(res, result, "Rol creado exitosamente", 201);
  });

  list = asyncHandler(async (_req: Request, res: Response) => {
    // Implementar lógica para listar roles si es necesario
    const uc = new ListRolesUseCase(repo);
    const result = await uc.execute();
    return successResponse(res, result, "Roles listados correctamente");
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const uc = new UpdateRoleCase(repo);
    const result = await uc.execute(req.params.id, req.body);
    return successResponse(res, result, "Rol actualizado correctamente");
  });

  remove = asyncHandler(async (req: Request, res: Response) => {
    const uc = new DeleteRoleUseCase(repo);
    await uc.execute(req.params.id);
    return successResponse(res, null, "Usuario eliminado correctamente");
  });
}
