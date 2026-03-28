// server.js
require("dotenv").config();
const connectDB = require("./db/connectDB");
const {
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
} = require("./controllers/personController");

// Connexion à MongoDB
connectDB()
  .then(() => {
    console.log("✅ Prêt à exécuter les opérations");

    // ------------------------------------------------------------
    // Exemples de tests (décommentez celui que vous voulez tester)
    // ------------------------------------------------------------

    // 1. Créer et sauvegarder une personne
    // createAndSavePerson((err, data) => {
    //   if (err) console.error("❌ Erreur:", err);
    //   else console.log("✅ Personne créée :", data);
    // });

    // 2. Créer plusieurs personnes
    // const people = [
    //   { name: "Bob", age: 30, favoriteFoods: ["burger", "frites"] },
    //   { name: "Alice", age: 28, favoriteFoods: ["salade"] },
    //   { name: "Mary", age: 35, favoriteFoods: ["pizza"] },
    // ];
    // createManyPeople(people, (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personnes créées :", data);
    // });

    // 3. Trouver des personnes par nom
    // findPeopleByName("Alice", (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personnes trouvées :", data);
    // });

    // 4. Trouver une personne par aliment favori
    // findOneByFood("pizza", (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personne trouvée :", data);
    // });

    // 5. Trouver une personne par _id (remplacer par un vrai _id)
    // const id = "60d5f9f8e4f8a2b3c4d5e6f7";
    // findPersonById(id, (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personne trouvée :", data);
    // });

    // 6. Mise à jour classique (findById puis save)
    // const idToUpdate = "60d5f9f8e4f8a2b3c4d5e6f7";
    // findEditThenSave(idToUpdate, (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personne mise à jour :", data);
    // });

    // 7. Mise à jour avec findOneAndUpdate (nom -> âge 20)
    // findAndUpdate("Bob", (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personne mise à jour :", data);
    // });

    // 8. Supprimer une personne par _id
    // const idToRemove = "60d5f9f8e4f8a2b3c4d5e6f7";
    // removeById(idToRemove, (err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Personne supprimée :", data);
    // });

    // 9. Supprimer toutes les personnes nommées 'Mary'
    // removeManyPeople((err, result) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Suppression effectuée :", result);
    // });

    // 10. Requête chaînée : personnes aimant 'burritos'
    // queryChain((err, data) => {
    //   if (err) console.error(err);
    //   else console.log("✅ Résultat chaîné :", data);
    // });
  })
  .catch((err) => {
    console.error("❌ Échec de connexion :", err);
  });
