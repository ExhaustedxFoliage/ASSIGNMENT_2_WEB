const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_PATH = path.join(__dirname, '..', 'data', 'profiles.json');

async function readProfiles() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

async function writeProfiles(profiles) {
  await fs.writeFile(DATA_PATH, JSON.stringify(profiles, null, 2), 'utf-8');
}

async function getAll() {
  return readProfiles();
}

async function getById(id) {
  const profiles = await readProfiles();
  return profiles.find((p) => String(p.id) === String(id)) || null;
}

async function create(data) {
  const profiles = await readProfiles();
  const newProfile = {
    id: crypto.randomUUID(),
    name: data.name.trim(),
    email: data.email.trim(),
    title: data.title.trim(),
    bio: data.bio.trim(),
    skills: Array.isArray(data.skills) ? data.skills : [],
  };

  profiles.push(newProfile);
  await writeProfiles(profiles);
  return newProfile;
}

async function update(id, data) {
  const profiles = await readProfiles();
  const index = profiles.findIndex((p) => String(p.id) === String(id));
  if (index === -1) return null;

  const updated = {
    ...profiles[index],
    name: data.name.trim(),
    email: data.email.trim(),
    title: data.title.trim(),
    bio: data.bio.trim(),
    skills: Array.isArray(data.skills) ? data.skills : profiles[index].skills || [],
  };

  profiles[index] = updated;
  await writeProfiles(profiles);
  return updated;
}

async function remove(id) {
  const profiles = await readProfiles();
  const index = profiles.findIndex((p) => String(p.id) === String(id));
  if (index === -1) return false;

  profiles.splice(index, 1);
  await writeProfiles(profiles);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};