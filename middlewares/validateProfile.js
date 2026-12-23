const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
  const { name, email, title, bio, skills } = req.body || {};
  const errors = [];

  if (typeof name !== 'string' || !name.trim()) {
    errors.push('name is required and must be a non-empty string');
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('email is required and must be a valid email address');
  }
  if (typeof title !== 'string' || !title.trim()) {
    errors.push('title is required and must be a non-empty string');
  }
  if (typeof bio !== 'string' || !bio.trim()) {
    errors.push('bio is required and must be a non-empty string');
  }
  if (skills !== undefined && (!Array.isArray(skills) || skills.some((s) => typeof s !== 'string'))) {
    errors.push('skills must be an array of strings');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid profile data',
      details: errors,
    });
  }

  next();
}

module.exports = { validateProfile };