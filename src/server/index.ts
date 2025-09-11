import "reflect-metadata";
import { AppDataSource } from "@config/data-source";
import app from "./app";

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Data Source initialized");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Error initializing Data Source", err);
    process.exit(1);
  });
