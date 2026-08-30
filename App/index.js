/** @format */

require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();

const port = process.env.PORT || 3000;

// React build 파일
app.use(express.static(path.join(__dirname, "./client/build")));

app.use("/image", express.static("./image"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Router
app.use("/api/reple", require("./server/router/reple.js"));

// React
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "./client/build/index.html"));
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "./client/build/index.html"));
});

// MongoDB 환경변수가 Render에서 정상적으로 들어오는지 확인
console.log("MONGO_URI 존재 여부:", !!process.env.MONGO_URI);

// MongoDB 연결
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB 연결 성공");

    // MongoDB 연결 성공 후 서버 실행
    app.listen(port, () => {
      console.log("Server listening --> " + port);
    });
  })
  .catch((err) => {
    console.error("MongoDB 연결 실패");
    console.error(err);
  });
