import { userService } from './user.service.js';

export const userController = {
  async list(req, res) { res.json({ success: true, data: await userService.list() }); },
  async create(req, res) { res.status(201).json({ success: true, data: await userService.create(req.body) }); }
};
