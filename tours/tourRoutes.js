'use strict';
const express = require('express');
const tourController = require('./tourController');

const tourRoute = express.Router();




// ---------------- Routes ----------------
tourRoute.route('/')
    .get(tourController.getAllTours) 
    .post(tourController.createTour);

tourRoute.route('/:id')
   .get(tourController.getTour)
   .patch(tourController.updateData)
   .delete(tourController.deleteData);

module.exports = tourRoute;