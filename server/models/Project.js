export function createProjectModel(mongoose) {
  if (mongoose.models.Project) return mongoose.models.Project;
  const projectSchema = new mongoose.Schema(
    {
      title: { type: String, required: true, trim: true },
      category: { type: String, default: '' },
      tagline: { type: String, default: '' },
      highlights: [{ type: String }],
      tech: [{ type: String }],
      metrics: [{ value: String, label: String }],
      visual: { type: String, enum: ['shop', 'pay', 'chat'], default: 'shop' },
      order: { type: Number, default: 0 },
    },
    { timestamps: true }
  );
  return mongoose.model('Project', projectSchema);
}
