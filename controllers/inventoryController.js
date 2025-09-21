const UserInventory = require('../models/UserInventory');
const User = require('../models/User');

const inventoryController = {
    showNewInventoryForm: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        res.render('new-inventory-item-form.ejs', { user, error: null });
    },

    createInventoryItem: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const item = new UserInventory({
                userId: user.userId,
                ingredientName: req.body.ingredientName,
                quantity: req.body.quantity,
                unit: req.body.unit,
                category: req.body.category,
                purchaseDate: req.body.purchaseDate,
                expirationDate: req.body.expirationDate,
                location: req.body.location,
                cost: req.body.cost,
                createdDate: new Date()
            });
            await item.save();
            res.redirect('/api/userinventory/list-33120374');
        } catch (error) {
            let errorMessage = 'Failed to add inventory item.';
            if (error.name === 'ValidationError') {
                errorMessage = Object.values(error.errors).map(e => e.message).join(', ');
            }
            res.render('new-inventory-item-form.ejs', { user, error: errorMessage });
        }
    },

    listInventory: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const inventory = await UserInventory.find({ userId: user.userId });
            res.render('list-user-inventory.ejs', { inventory });
        } catch (error) {
            res.render('list-user-inventory.ejs', { inventory: [], error: 'Failed to load inventory.' });
        }
    },

    deleteInventoryItem: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const item = await UserInventory.findOne({ inventoryId: req.params.inventoryId, userId: user.userId });
            if (!item) {
                return res.render('delete-inventory-item-form.ejs', { notFound: true, error: null, success: null });
            }
            const result = await UserInventory.deleteOne({ inventoryId: req.params.inventoryId, userId: user.userId });
            if (result.deletedCount === 1) {
                return res.render('delete-inventory-item-form.ejs', { notFound: null, error: null, success: 'Inventory item deleted successfully.' });
            } else {
                return res.render('delete-inventory-item-form.ejs', { notFound: null, error: 'Inventory item could not be deleted.', success: null });
            }
        } catch (error) {
            return res.render('delete-inventory-item-form.ejs', { notFound: null, error: 'Failed to delete inventory item.', success: null });
        }
    },

    showDeleteInventoryForm: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        res.render('delete-inventory-item-form.ejs', { error: null, success: null, notFound: null });
    },

    showUpdateInventoryForm: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const item = await UserInventory.findOne({ inventoryId: req.params.inventoryId, userId: user.userId });
            if (!item) {
                return res.render('update-inventory-item-form.ejs', { item: null, error: 'Inventory item not found.', success: null });
            }
            res.render('update-inventory-item-form.ejs', { item, error: null, success: null });
        } catch (error) {
            res.render('update-inventory-item-form.ejs', { item: null, error: 'Failed to load inventory item.', success: null });
        }
    },
    updateInventoryItem: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const item = await UserInventory.findOne({ inventoryId: req.params.inventoryId, userId: user.userId });
            if (!item) {
                return res.render('update-inventory-item-form.ejs', { item: null, error: 'Inventory item not found.', success: null });
            }
            item.ingredientName = req.body.ingredientName;
            item.quantity = req.body.quantity;
            item.unit = req.body.unit;
            item.category = req.body.category;
            item.purchaseDate = req.body.purchaseDate;
            item.expirationDate = req.body.expirationDate;
            item.location = req.body.location;
            item.cost = req.body.cost;
            await item.save();
            res.render('update-inventory-item-form.ejs', { item, error: null, success: 'Inventory item updated successfully.' });
        } catch (error) {
            let errorMessage = 'Failed to update inventory item.';
            if (error.name === 'ValidationError') {
                errorMessage = Object.values(error.errors).map(e => e.message).join(', ');
            }
            const item = await UserInventory.findOne({ inventoryId: req.params.inventoryId, userId: user.userId });
            res.render('update-inventory-item-form.ejs', { item, error: errorMessage, success: null });
        }
    },


    expiringSoon: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        const today = new Date();
        const soon = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        const items = await UserInventory.find({ userId: user.userId, expirationDate: { $lte: soon, $gte: today } });
        res.render('list-user-inventory.ejs', { inventory: items, expiringSoon: true });
    },
    lowStock: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        const items = await UserInventory.find({ userId: user.userId, quantity: { $lte: 2 } });
        res.render('list-user-inventory.ejs', { inventory: items, lowStock: true });
    },
    inventoryValue: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        const result = await UserInventory.aggregate([
            { $match: { userId: user.userId } },
            { $group: { _id: null, total: { $sum: "$cost" } } }
        ]);
        const total = result[0] ? result[0].total : 0;
        res.render('list-user-inventory.ejs', { inventory: [], totalValue: total });
    }
};

module.exports = inventoryController;
