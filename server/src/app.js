import express from "express";
import { resolve } from "node:path";

const app = express();
const staticRoot = resolve(import.meta.dirname, "../../client");


app.use(express.static(staticRoot));
app.use(express.json())


export default app;