// controllers/personController.js
const Person = require("../models/Person");

/**
 * 1. Créer et sauvegarder un document
 */
async function createAndSavePerson(done) {
  try {
    const newPerson = new Person({
      name: "Alice",
      age: 25,
      favoriteFoods: ["pizza", "pasta"],
    });
    const data = await newPerson.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
}

/**
 * 2. Créer plusieurs documents avec Model.create()
 */
async function createManyPeople(arrayOfPeople, done) {
  try {
    const data = await Person.create(arrayOfPeople);
    done(null, data);
  } catch (err) {
    done(err);
  }
}

/**
 * 3. Trouver toutes les personnes ayant un nom donné (Model.find)
 */
async function findPeopleByName(personName, done) {
  try {
    const data = await Person.find({ name: personName });
    done(null, data);
  } catch (err) {
    done(err);
  }
}

/**
 * 4. Trouver une personne qui aime un aliment spécifique (Model.findOne)
 */
async function findOneByFood(food, done) {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    done(null, data);
  } catch (err) {
    done(err);
  }
}

/**
 * 5. Trouver une personne par son _id (Model.findById)
 */
async function findPersonById(personId, done) {
  try {
    const data = await Person.findById(personId);
    done(null, data);
  } catch (err) {
    done(err);
  }
}

/**
 * 6. Mise à jour classique : findById, modifier, save
 */
async function findEditThenSave(personId, done) {
  try {
    const person = await Person.findById(personId);
    if (!person) return done(new Error("Personne non trouvée"));
    person.favoriteFoods.push("hamburger");
    const updatedPerson = await person.save();
    done(null, updatedPerson);
  } catch (err) {
    done(err);
  }
}

/**
 * 7. Mise à jour moderne avec findOneAndUpdate
 */
async function findAndUpdate(personName, done) {
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }, // renvoie le document modifié
    );
    done(null, updatedPerson);
  } catch (err) {
    done(err);
  }
}

/**
 * 8. Supprimer un document par _id (findByIdAndRemove)
 */
async function removeById(personId, done) {
  try {
    const removedPerson = await Person.findByIdAndDelete(personId);
    done(null, removedPerson);
  } catch (err) {
    done(err);
  }
}

/**
 * 9. Supprimer plusieurs documents (ceux dont le nom est "Mary")
 * Utilisation de deleteMany car remove() est déprécié.
 */
async function removeManyPeople(done) {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    done(null, result); // result contient { deletedCount: n, acknowledged: true }
  } catch (err) {
    done(err);
  }
}

/**
 * 10. Requête chaînée : trouver ceux qui aiment 'burritos', trier par nom, limiter à 2, masquer l'âge
 */
async function queryChain(done) {
  try {
    const data = await Person.find({ favoriteFoods: "burritos" })
      .sort("name")
      .limit(2)
      .select("-age")
      .exec();
    done(null, data);
  } catch (err) {
    done(err);
  }
}

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
