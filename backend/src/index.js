const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
const path = require("path");

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello Express JS");
});

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api", require("./admin/router/api"));

app.use(
  "/upload",
  express.static(path.join(__dirname, "..", "public", "upload"))
);

app.listen(port, () => {
  console.log("Server running port ", port);
});
