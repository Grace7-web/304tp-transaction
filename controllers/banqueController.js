const Compte = require('../models/Compte');

// 1. Créer un compte
exports.creerCompte = async (req, res) => {
    const { numero, titulaire, banque } = req.body;
    const existe = await Compte.findOne({ where: { numero } });
    if (existe) { // Nœud Décision
        return res.status(400).json({ error: "Numéro déjà utilisé" });
    }
    const nouveau = await Compte.create({ numero, titulaire, banque });
    res.status(201).json(nouveau);
};

// 2. Lister les comptes (Multi-banque)
exports.listerComptes = async (req, res) => {
    const { banque } = req.params;
    if (banque === "TOUTES") { // Nœud Décision
        const tous = await Compte.findAll();
        return res.json(tous);
    }
    const liste = await Compte.findAll({ where: { banque } });
    res.json(liste);
};

// 3. Dépôt
exports.deposer = async (req, res) => {
    const { numero, montant } = req.body;
    if (montant <= 0) { // Nœud Décision
        return res.status(400).json({ error: "Montant invalide" });
    }
    const compte = await Compte.findOne({ where: { numero } });
    if (!compte) return res.status(404).json({ error: "Inexistant" });
    compte.solde += montant;
    await compte.save();
    res.json(compte);
};

// 4. Transfert Inter-banque
exports.transferer = async (req, res) => {
    const { source, destination, montant } = req.body;
    const s = await Compte.findOne({ where: { numero: source } });
    const d = await Compte.findOne({ where: { numero: destination } });

    if (!s || s.solde < montant) { // Nœud Décision 1
        return res.status(400).json({ error: "Solde insuffisant" });
    }
    const frais = (s.banque !== d.banque) ? 500 : 0; // Nœud Décision 2
    s.solde -= (montant + frais);
    d.solde += montant;
    await s.save();
    await d.save();
    res.json({ message: "Succès", frais });
};

// 5. Supprimer
exports.supprimer = async (req, res) => {
    const compte = await Compte.findByPk(req.params.id);
    if (!compte || compte.solde > 0) { // Nœud Décision
        return res.status(400).json({ error: "Action impossible" });
    }
    await compte.destroy();
    res.json({ message: "Supprimé" });
};