const profileModel = require('../models/profileModel');

function createHttpError(status, message, name = 'Error') {
  const err = new Error(message);
  err.status = status;
  err.name = name;
  return err;
}

async function getAllProfiles(req, res, next) {
  try {
    const profiles = await profileModel.getAll();
    res.status(200).json({
      count: profiles.length,
      data: profiles,
    });
  } catch (err) {
    next(err);
  }
}

async function getProfileById(req, res, next) {
  try {
    const { id } = req.params;
    const profile = await profileModel.getById(id);

    if (!profile) {
      return next(createHttpError(404, `Profile with id '${id}' not found`, 'Not Found'));
    }

    res.status(200).json({ data: profile });
  } catch (err) {
    next(err);
  }
}

async function createProfile(req, res, next) {
  try {
    const created = await profileModel.create(req.body);
    res.status(201).json({
      message: 'Profile created successfully',
      data: created,
    });
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const { id } = req.params;
    const updated = await profileModel.update(id, req.body);

    if (!updated) {
      return next(createHttpError(404, `Profile with id '${id}' not found`, 'Not Found'));
    }

    res.status(200).json({
      message: 'Profile updated successfully',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

async function deleteProfile(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await profileModel.remove(id);

    if (!deleted) {
      return next(createHttpError(404, `Profile with id '${id}' not found`, 'Not Found'));
    }

    res.status(200).json({
      message: `Profile with id '${id}' deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};