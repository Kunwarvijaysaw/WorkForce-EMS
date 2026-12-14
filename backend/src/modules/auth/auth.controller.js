import { authService } from './auth.service.js';
import { env } from '../../config/env.js';

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: env.COOKIE_SAME_SITE,
  maxAge: 24 * 60 * 60 * 1000,
  path: '/'
});

export const authController = {
  async login(req, res) {
    const result = await authService.login(req.body);
    res.cookie(env.COOKIE_NAME, result.token, cookieOptions());
    res.json({ success: true, data: { user: result.user } });
  },
  logout(req, res) {
    res.clearCookie(env.COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
    res.json({ success: true, message: 'Logged out successfully' });
  },
  async me(req, res) {
    res.json({ success: true, data: { user: await authService.me(req.user) } });
  }
};
