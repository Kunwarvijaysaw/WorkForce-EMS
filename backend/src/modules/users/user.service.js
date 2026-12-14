import bcrypt from 'bcryptjs';
import { ApiError } from '../../utils/ApiError.js';
import { userRepository } from './user.repository.js';

export const userService = {
  async create({ fullName, email, password, role = 'HR' }) {
    if (await userRepository.findByEmail(email)) throw new ApiError(409, 'Email already registered');
    const hash = await bcrypt.hash(password, 12);
    const user = await userRepository.create({ fullName, email, password: hash, role });
    return { id: user._id, fullName: user.fullName, email: user.email, role: user.role, isActive: user.isActive };
  },
  list() {
    return userRepository.list();
  }
};
