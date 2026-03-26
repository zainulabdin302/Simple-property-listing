const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 IMPORTANT: Local MongoDB connection
mongoose.connect("mongodb+srv://zainpass123:zainpass123@cluster0.2tkzipe.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.log(err));

// Schema
const Property = mongoose.model("Property", {
  title: String,
  price: String,
  location: String
});

// Routes
app.get("/properties", async (req, res) => {
  const data = await Property.find();
  res.json(data);
});

app.post("/properties", async (req, res) => {
  const property = new Property(req.body);
  await property.save();
  res.json(property);
});

app.listen(5000, () => console.log("Server running on port 5000"));