// models/Person.js
const mongoose = require("mongoose");

/**
 * Schéma Person
 * name : obligatoire (String)
 * age : Number (optionnel)
 * favoriteFoods : tableau de chaînes
 */
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  age: {
    type: Number,
    min: 0,
  },
  favoriteFoods: {
    type: [String],
    default: [],
  },
});

const Person = mongoose.model("Person", personSchema);

module.exports = Person;
