export function createSkillModel(mongoose) {
  if (mongoose.models.Skill) return mongoose.models.Skill;
  const skillSchema = new mongoose.Schema(
    {
      category: { type: String, required: true },
      title: { type: String, required: true, trim: true },
      icon: { type: String, default: '•' },
      items: [{ type: String }],
    },
    { timestamps: true }
  );
  return mongoose.model('Skill', skillSchema);
}
