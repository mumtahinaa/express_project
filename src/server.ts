import app from "./app";
import config from "./config";
import { initDb } from "./Db";

const main = async () => {
  initDb();
  app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`);
  });
};
main();
