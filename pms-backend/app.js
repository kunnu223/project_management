const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const routes = require("./src/routes/index");
const cors = require("cors");  // changed from import

dotenv.config();
connectDB();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000", // or 5050 if that's your frontend port
    credentials: true, // if using cookies/auth headers
  })
);
app.use(express.json());

app.use("/api", routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
