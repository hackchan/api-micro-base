// src/interfaces/controllers/PermissionController.ts
import { Request, Response } from "express";
import { PermissionRepositoryImpl } from "@infrastructure/repositories/permissions/PermissionRepositoryImpl";
import { CreatePermissionUseCase } from "@application/use-cases/permissions/CreatePermissionUseCase";
import { GetPermissionByIdUseCase } from "@application/use-cases/permissions/GetPermissionByIdUseCase";
import { ListPermissionsUseCase } from "@application/use-cases/permissions/ListPermissionsUseCase";
import { UpdatePermissionUseCase } from "@application/use-cases/permissions/UpdatePermissionUseCase";
import { DeletePermissionUseCase } from "@application/use-cases/permissions/DeletePermissionUseCase";
import { asyncHandler } from "@middlewares/AsyncHandler";
import { successResponse } from "@utils/response";

export class PermissionController {
  private repo = new PermissionRepositoryImpl();

  create = asyncHandler(async (req: Request, res: Response) => {
    const uc = new CreatePermissionUseCase(this.repo);
    const result = await uc.execute(req.body);
    return successResponse(res, result, "Permiso creado exitosamente", 201);
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const uc = new GetPermissionByIdUseCase(this.repo);
    console.log("llego aqui");
    const result = await uc.execute(req.params.id);
    return successResponse(res, result, "Permiso obtenido correctamente");
  });

  list = asyncHandler(async (_req: Request, res: Response) => {
    const uc = new ListPermissionsUseCase(this.repo);
    const result = await uc.execute();
    return successResponse(res, result, "Permisos listados correctamente");
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const uc = new UpdatePermissionUseCase(this.repo);
    const result = await uc.execute(req.params.id, req.body);
    return successResponse(res, result, "Permiso actualizado correctamente");
  });

  remove = asyncHandler(async (req: Request, res: Response) => {
    const uc = new DeletePermissionUseCase(this.repo);
    await uc.execute(req.params.id);
    return successResponse(res, null, "Permiso eliminado correctamente");
  });
}
