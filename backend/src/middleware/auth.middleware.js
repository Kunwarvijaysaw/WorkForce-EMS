import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../modules/users/user.model.js';
import { ApiError } from '../utils/ApiError.js';

export async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.[env.COOKIE_NAME];
    if (!token) throw new ApiError(401, 'Authentication required');
    const payload = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(payload.sub).select('-password');
    if (!user || !user.isActive) throw new ApiError(401, 'Account is unavailable');
    req.user = user;
    next();
  } catch (error) {
    next(error instanceof ApiError ? error : new ApiError(401, 'Invalid or expired session'));
  }
}
