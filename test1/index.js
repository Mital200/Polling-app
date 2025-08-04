const express = require("express");
const app = express();

const cors = require("cors");

require("dotenv").config();
require("./models/db.js");

const pollRoutes = require("./routes/pollRoutes");

app.use(cors());
app.use(express.json());
app.use("/polls", pollRoutes);

const PORT = process.env.PORT || 8080;

app.get("/", (req,res) => {
    res.send("Radhe Radhe");
});

app.use(cors());

app.listen(PORT, () => {
    console.log("Radhe app is listening");
});


