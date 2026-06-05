const express = require('express');

const router = express.Router();
const { handleCreateUser, handleGetUserById, handleUserLogin } = require('../controller/user');

router.post('/', handleCreateUser);
router.get('/:id', handleGetUserById);
router.post('/login', handleUserLogin);
module.exports = router;
