const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true, trim: true },
  email: { type: String, trim: true, lowercase: true, default: '' },
  password: { type: String, required: true },
  // Dual-role: a user can be both a farmer AND a provider
  roles: {
    type: [String],
    enum: ['farmer', 'provider'],
    default: ['farmer']
  },
  // Provider-specific details
  bankName: { type: String, default: '' },
  accountNumber: { type: String, default: '' },
  upiId: { type: String, default: '' },
  // Location info
  village: { type: String, default: '' },
  district: { type: String, default: '' },
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
