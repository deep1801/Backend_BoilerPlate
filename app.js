import express from "express";
import { displayName } from "./test.js";
import ConnectionToDB from "./config/dbConnection.js";
import { config } from "dotenv";

config();

const app = express();
const PORT = 4000;

// app.listen(3000, () => {
//   console.log("Server started on port 3000");
// });

app.listen(PORT, async () => {
  //   displayName();

  await ConnectionToDB();
  console.log("App is running at :" + PORT);
});
