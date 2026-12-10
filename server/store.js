// Data layer: uses MongoDB (Mongoose) when connected, otherwise an
// in-memory store seeded from data/seedData.js so the API always works.
import { dbState } from './config/db.js';
import { projects as seedProjects, skills as seedSkills } from './data/seedData.js';

const mem = {
  projects: seedProjects.map((p, i) => ({ _id: `mem-project-${i + 1}`, ...structuredClone(p) })),
  skills: seedSkills.map((s, i) => ({ _id: `mem-skill-${i + 1}`, ...structuredClone(s) })),
  messages: [],
  subscribers: [],
  visits: 0,
};

export async function listProjects() {
  if (dbState.connected) {
    const docs = await dbState.models.Project.find().sort({ order: 1 }).lean();
    if (docs.length) return docs;
  }
  return mem.projects;
}

export async function getProject(id) {
  if (dbState.connected && id.match(/^[a-f\d]{24}$/i)) {
    return dbState.models.Project.findById(id).lean();
  }
  return mem.projects.find((p) => p._id === id) || null;
}

export async function createProject(data) {
  if (dbState.connected) return dbState.models.Project.create(data);
  const doc = { _id: `mem-project-${Date.now()}`, ...data };
  mem.projects.push(doc);
  return doc;
}

export async function updateProject(id, data) {
  if (dbState.connected && id.match(/^[a-f\d]{24}$/i)) {
    return dbState.models.Project.findByIdAndUpdate(id, data, { new: true }).lean();
  }
  const i = mem.projects.findIndex((p) => p._id === id);
  if (i === -1) return null;
  mem.projects[i] = { ...mem.projects[i], ...data };
  return mem.projects[i];
}

export async function deleteProject(id) {
  if (dbState.connected && id.match(/^[a-f\d]{24}$/i)) {
    return dbState.models.Project.findByIdAndDelete(id).lean();
  }
  const i = mem.projects.findIndex((p) => p._id === id);
  if (i === -1) return null;
  return mem.projects.splice(i, 1)[0];
}

export async function listSkills() {
  if (dbState.connected) {
    const docs = await dbState.models.Skill.find().lean();
    if (docs.length) return docs;
  }
  return mem.skills;
}

export async function createMessage(data) {
  if (dbState.connected) return dbState.models.Message.create(data);
  const doc = { _id: `mem-msg-${Date.now()}`, read: false, createdAt: new Date().toISOString(), ...data };
  mem.messages.unshift(doc);
  return doc;
}

export async function listMessages() {
  if (dbState.connected) return dbState.models.Message.find().sort({ createdAt: -1 }).lean();
  return mem.messages;
}

export async function subscribe(email) {
  const clean = email.toLowerCase();
  if (dbState.connected) {
    return dbState.models.Subscriber.findOneAndUpdate(
      { email: clean }, { email: clean }, { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
  if (!mem.subscribers.includes(clean)) mem.subscribers.push(clean);
  return { email: clean };
}

export async function stats() {
  let visits = mem.visits;
  let messages = mem.messages.length;
  let subscribers = mem.subscribers.length;
  if (dbState.connected) {
    messages = await dbState.models.Message.countDocuments();
    subscribers = await dbState.models.Subscriber.countDocuments();
  }
  return { visits, messages, subscribers, storage: dbState.connected ? 'mongodb' : 'memory' };
}

export async function registerVisit() {
  mem.visits += 1;
  return mem.visits;
}
