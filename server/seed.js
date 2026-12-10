import 'dotenv/config';
import { connectDBBlocking, dbState } from './config/db.js';
import { projects, skills } from './data/seedData.js';

const connected = await connectDBBlocking();
if (!connected) {
  console.error('MongoDB is not reachable — start it first: docker compose up -d');
  process.exit(1);
}
const { Project, Skill } = dbState.models;
await Project.deleteMany();
await Skill.deleteMany();
await Project.insertMany(projects);
await Skill.insertMany(skills);
console.log(`Seeded ${projects.length} projects and ${skills.length} skill groups for Naman Garg.`);
await dbState.mongoose.disconnect();
process.exit(0);
