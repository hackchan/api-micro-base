// src/interfaces/routes/permission.routes.ts
import { Router } from "express";
import { PermissionController } from "@interfaces/controllers/PermissionController";
import { validateSchema } from "@middlewares/ValidateSchema";
import {
  createPermissionSchema,
  updatePermissionSchema,
  permissionIdParamSchema,
} from "@schemas/permissions/permission.schema";

const router = Router();
const controller = new PermissionController();

router.post(
  "/",
  validateSchema(createPermissionSchema, "body"),
  controller.create
);
router.get("/", controller.list);
router.get(
  "/:id",
  validateSchema(permissionIdParamSchema, "params"),
  controller.getById
);
router.patch(
  "/:id",
  validateSchema(permissionIdParamSchema, "params"),
  validateSchema(updatePermissionSchema, "body"),
  controller.update
);
router.delete(
  "/:id",
  validateSchema(permissionIdParamSchema, "params"),
  controller.remove
);

export default router;
