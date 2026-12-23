const express = require('express');
const router = express.Router();

const {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
} = require('../controllers/profileController');

const { validateProfile } = require('../middlewares/validateProfile');

router.get('/', getAllProfiles);
router.get('/:id', getProfileById);
router.post('/', validateProfile, createProfile);
router.put('/:id', validateProfile, updateProfile);
router.delete('/:id', deleteProfile);

module.exports = router;