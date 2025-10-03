'use strict';
const express = require('express');
const tourRoute = require('../tours/tourRoutes');
const path = require('path');

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', 'templates')));

// ---------------- Routes ----------------
app.use('/api/v1/tours', tourRoute);


module.exports = app;
