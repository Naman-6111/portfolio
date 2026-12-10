export function createMessageModel(mongoose) {
  if (mongoose.models.Message) return mongoose.models.Message;
  const messageSchema = new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true, maxlength: 100 },
      email: { type: String, required: true, trim: true, lowercase: true },
      subject: { type: String, required: true, trim: true, maxlength: 150 },
      message: { type: String, required: true, trim: true, maxlength: 5000 },
      read: { type: Boolean, default: false },
    },
    { timestamps: true }
  );
  return mongoose.model('Message', messageSchema);
}
