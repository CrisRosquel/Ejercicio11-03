const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../data/database'); 
const requireAuth = (req, res, next) => {
    if (req.session && req.session.userId) {
        next();
    } else {
        res.status(401).json({ error: 'No autorizado' });
    }
};