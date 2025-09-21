const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

router.get('/api/userinventory/add-33120374', inventoryController.showNewInventoryForm);
router.post('/api/userinventory/add-33120374', inventoryController.createInventoryItem);
router.get('/api/userinventory/list-33120374', inventoryController.listInventory);
router.get('/api/userinventory/delete-inventory-item-form-33120374', inventoryController.showDeleteInventoryForm);
router.post('/api/userinventory/delete-33120374/:inventoryId', inventoryController.deleteInventoryItem);
router.get('/api/userinventory/update-inventory-item-form-33120374', inventoryController.showUpdateInventoryForm);
router.post('/api/userinventory/update-33120374/:inventoryId', inventoryController.updateInventoryItem);

router.get('/api/userinventory/expiring-soon-33120374', inventoryController.expiringSoon);
router.get('/api/userinventory/low-stock-33120374', inventoryController.lowStock);
router.get('/api/userinventory/value-33120374', inventoryController.inventoryValue);

module.exports = router;
