import { User } from './user.model.js';

export const userRepository = {
  findByEmail: (email) => User.findOne({ email: email.toLowerCase() }).select('+password'),
  findById: (id) => User.findById(id),
  create: (data) => User.create(data),
  list: () => User.find().select('-password').sort({ createdAt: -1 })
};
