import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import todoRoutes from "./routes/todoRoutes";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin:"http://localhost:3000"
}));
app.use(express.json());
app.use("/todos", todoRoutes);

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Unhandled error:", err.message);
  res.status(200).json({ message: "Internal server error" });
});

AppDataSource.initialize()
  .then(() => {
    console.log("Connected to PostgreSQL");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to database:", error);
  });
