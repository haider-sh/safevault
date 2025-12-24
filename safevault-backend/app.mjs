import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import UserRouter from "./routes/user.routes.js";
import VaultRouter from "./routes/vault.routes.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(morgan("dev"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use("/", UserRouter);
app.use("/vault", VaultRouter);

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.send("Welcome to SafeVault's Backend!");
});

app.listen(PORT, () => {
    console.log("Server listening on 8080.");
});

export default app;