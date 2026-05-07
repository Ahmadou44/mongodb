const express = require("express");
const Fruit = require("../models/Fruit");
const router = express.Router();

// Créer un fruit
router.post("/", async (req, res) => {
  try {
    const fruit = new Fruit(req.body);
    const savedFruit = await fruit.save();
    res.status(201).json(savedFruit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Lire tous les fruits
router.get("/", async (req, res) => {
  try {
    const fruits = await Fruit.find();
    res.json(fruits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lire un fruit par id
router.get("/:id", async (req, res) => {
  try {
    const fruit = await Fruit.findById(req.params.id);
    if (!fruit) {
      return res.status(404).json({ error: "Fruit non trouvé" });
    }
    res.json(fruit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mettre à jour un fruit
router.put("/:id", async (req, res) => {
  try {
    const updatedFruit = await Fruit.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updatedFruit) {
      return res.status(404).json({ error: "Fruit non trouvé" });
    }
    res.json(updatedFruit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un fruit
router.delete("/:id", async (req, res) => {
  try {
    const deletedFruit = await Fruit.findByIdAndDelete(req.params.id);
    if (!deletedFruit) {
      return res.status(404).json({ error: "Fruit non trouvé" });
    }
    res.json({ message: "Fruit supprimé" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
