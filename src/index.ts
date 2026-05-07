import express from "express";

import { handlerReadiness } from "./api/readiness.js";
import { middlewareLogResponses } from "./middleware/middlewareLogResponses.js";

const app = express();
const PORT = 8080;

app.use(express.static("."));
app.use(middlewareLogResponses);

app.use("/app", express.static("./src/app"));

app.get("/healthz", handlerReadiness);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});