const express = require("express");
const connectDB = require("./config/db.js");
const router = require("./Routes/studentRoutes.js");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();
const app = express();
connectDB();

(app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://curd-students-apis-1.onrender.com",
      "https://sample-student-curd-client.vercel.app/",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
),
  //built in middleware
  app.use(express.json()));
app.use(express.urlencoded());
//routes
app.use("/api", router);
//default route
app.use("/", (req, res) => {
  res.send("Its default Api");
});
const port = process.env.port;
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
