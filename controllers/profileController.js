
const Profile = require('../models/Profile');

// GET /api/profiles
exports.getAllProfiles = (req, res) => {
    const profiles = Profile.getAll();

    res.status(200).json({
        success: true,
        count: profiles.length,
        data: profiles
    });
};

// GET /api/profiles/:id
exports.getProfileById = (req, res, next) => {
    const profile = Profile.getById(req.params.id);

    if (!profile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        data: profile
    });
};

// POST /api/profiles
exports.createProfile = (req, res) => {
    const newProfile = Profile.create(req.body);

    res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: newProfile
    });
};

// PUT /api/profiles/:id
exports.updateProfile = (req, res, next) => {
    const updatedProfile = Profile.update(
        req.params.id,
        req.body
    );

    if (!updatedProfile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedProfile
    });
};

// DELETE /api/profiles/:id
exports.deleteProfile = (req, res, next) => {
    const deletedProfile = Profile.delete(req.params.id);

    if (!deletedProfile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Profile deleted successfully',
        data: deletedProfile
    });
};
