const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/banqueController');

router.post('/comptes', ctrl.creerCompte);
router.get('/comptes/:banque', ctrl.listerComptes);
router.put('/depot', ctrl.deposer);
router.post('/transfert', ctrl.transferer);
router.delete('/compte/:id', ctrl.supprimer);

module.exports = router;