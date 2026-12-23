
const express = require('express');

const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

const profileController = require('../controllers/profileController');

// GET - Retrieve all profiles
router.get('/', profileController.getAllProfiles);

// GET - Retrieve profile by ID
router.get('/:id', profileController.getProfileById);

// POST - Create a new profile
router.post('/', validateProfile, profileController.createProfile);

// PUT - Update an existing profile
router.put('/:id', validateProfile, profileController.updateProfile);

// DELETE - Delete a profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;
