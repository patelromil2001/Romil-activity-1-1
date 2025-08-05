const express = require("express");
const client = require("./db-helper");
const { ObjectId } = require("mongodb");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;
const db = client.db(process.env.DB_NAME); // Database name
const countries = db.collection(process.env.COLLECTION_NAME); // Collection name

// Middleware
app.use(express.json());

// Routes
app.get("/", async (req, res) => {
  res.send("Server is Running");
  console.log(PORT);
});

// Create New Entry
app.post("/create", async (req, res) => {
  try {
    const newCountry = req.body;
    const result = await countries.insertOne(newCountry);
    if (!result.insertedId) {
      return res.status(500).json({ message: "Failed to insert country" });
    }
    res.redirect(`/data/${result.insertedId}`);
  } catch (error) {
    res.status(500).json({ message: "Error inserting country", error });
  }
});

// Get All Entries
app.get("/data", async (req, res) => {
  const countryDetails = await countries.find().toArray();
  res.send(countryDetails);
});

// Get Data by :id
app.get("/data/:id", async (req, res) => {
  try {
    const country = await countries.findOne({ _id: new ObjectId(req.params.id) });
    if (!country) {
      return res.status(404).json({ message: "Country not found" });
    }
    res.json(country);
  } catch (error) {
    res.status(500).json({ message: "Invalid ID format", error });
  }
});

// Update Data
app.put("/update/:id", async (req, res) => {
  try {
    const updatedCountry = await countries.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    if (updatedCountry.matchedCount === 0) {
      return res.status(404).json({ message: "Country not found" });
    }
    res.redirect(`/data/${req.params.id}`);
  } catch (error) {
    res.status(500).json({ message: "Error updating country", error });
  }
});

// Delete a data
app.delete("/delete/:id", async (req, res) => {
  try {
    const deletedCountry = await countries.deleteOne({
      _id: new ObjectId(req.params.id),
    });
    if (deletedCountry.deletedCount === 0) {
      return res.status(404).json({ message: "Country not found" });
    }
    res.json(deletedCountry);
  } catch (error) {
    res.status(500).json({ message: "Error deleting country", error });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
