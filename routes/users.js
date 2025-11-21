const express = require('express');
const router = express.Router();
const { findUserById, getAllUsers } = require('../utils/userHelpers');


router.get('/', (req, res) => res.json(getAllUsers()));

router.get('/:id', (req, res) => {
    const user = findUserById(req.params.id);

    if(!user) {
        return res.status(404).json({error: 'User not found'});
    }

    res.json(user);
});

module.exports = router;