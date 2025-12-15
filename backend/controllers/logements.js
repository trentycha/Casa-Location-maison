const Logements = require("../models/Logements.js");

exports.getAllHousing = (req, res, next) => {
    Logements.find()
    .then((logements) => res.status(200).json(logements))
    .catch((error) => res.status(400).json({ error }))
};

exports.createHousing = (req, res, next) => {
    const logement = new Logements({
        ...req.body
      });
      logement.save()
        .then(() => res.status(201).json({ message: 'Le logement vient d\'être créé !'}))
        .catch(error => res.status(400).json({ error : error }))
};

exports.getHousingById = (req, res, next) => {
    Logements.findOne({ _id: req.params.id })
    .then(logements => res.status(200).json(logements))
    .catch(error => res.status(404).json({ error }))
};

exports.updateHousingById = (req, res, next) => {
    Logements.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id })
    .then(() => res.status(200).json({ message: "Logement modifié !" }))
    .catch((error) => res.status(400).json({ error }))
};

exports.deleteHousingById = (req, res, next) => {
    Logements.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: "Logement supprimé !" }))
    .catch((error) => res.status(400).json({ error }))
};
