import express from "express";
import userRoutes from "@interfaces/routes/user.routes";
import roleRoutes from "@interfaces/routes/role.routes";
import permissionRoutes from "@interfaces/routes/permission.routes";
import { errorHandler } from "@middlewares/ErrorHandler";

const app = express();
app.use(express.json());

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/permissions", permissionRoutes);
// 404 simple (opcional)
app.use((_req, res) => {
  res.status(404).json({ message: "Not Found" });
});

// Error handler
app.use(errorHandler);

export default app;
