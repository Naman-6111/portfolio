export function createSubscriberModel(mongoose) {
  if (mongoose.models.Subscriber) return mongoose.models.Subscriber;
  const subscriberSchema = new mongoose.Schema(
    {
      email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    },
    { timestamps: true }
  );
  return mongoose.model('Subscriber', subscriberSchema);
}
