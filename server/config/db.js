import { createProjectModel } from '../models/Project.js';
import { createSkillModel } from '../models/Skill.js';
import { createMessageModel } from '../models/Message.js';
import { createSubscriberModel } from '../models/Subscriber.js';

export const dbState = { connected: false, mongoose: null, models: null };

let mongoosePromise = null;
export function loadMongoose() {
  if (!mongoosePromise) {
    // Lazy dynamic import: on some networks importing mongoose can stall
    // (network probing). The API must start instantly regardless; MongoDB
    // connects in the background once the module is ready.
    mongoosePromise = import('mongoose').then((m) => m.default);
  }
  return mongoosePromise;
}

async function tryConnect(mongoose) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/naman_portfolio';
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('MongoDB connection timed out after 2.5s')), 2500));
  try {
    await Promise.race([
      mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 }),
      timeout,
    ]);
    dbState.mongoose = mongoose;
    dbState.models = {
      Project: createProjectModel(mongoose),
      Skill: createSkillModel(mongoose),
      Message: createMessageModel(mongoose),
      Subscriber: createSubscriberModel(mongoose),
    };
    dbState.connected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    dbState.connected = false;
    try { await mongoose.disconnect(); } catch { /* ignore */ }
    console.warn(`MongoDB not available (${err.message}).` +
      ' Falling back to in-memory data — start Mongo via `docker compose up -d` or set MONGODB_URI.');
  }
  return dbState.connected;
}

/** Wait for Mongoose to load + connect (used by seed.js). */
export async function connectDBBlocking() {
  const mongoose = await loadMongoose();
  return tryConnect(mongoose);
}

/** Non-blocking for server startup: connect in background, memory mode meanwhile. */
export function connectDB() {
  loadMongoose()
    .then((mongoose) => tryConnect(mongoose))
    .catch((err) => console.warn('Mongoose failed to load:', err.message));
}
