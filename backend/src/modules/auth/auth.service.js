import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { userRepository } from '../users/user.repository.js';

export const authService = {
  async login({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user || !user.isActive || !(await bcrypt.compare(password, user.password))) {
      throw new ApiError(401, 'Invalid email or password');
    }
    const token = jwt.sign({ sub: user._id.toString(), role: user.role }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
    return {
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    };
  },
  async me(user) {
    return { id: user._id, fullName: user.fullName, email: user.email, role: user.role };
  }
};
