import app from "./app.js";
import dotenv from "dotenv";
import { shutdown } from "./utils/utils.js";

dotenv.config({ path: process.cwd() + "/.env" });

let server;

const port = process.env.PORT || 8080;
async function main() {
  server = app.listen(port, () => {
    console.log(`----SERVER OK ${port}----`);
  });
}

process.on("unhandledRejection", (err) => shutdown(err, server));
process.on("uncaughtException", (err) => shutdown(err, server));

main().catch((err) => shutdown(err, server));
