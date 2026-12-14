import { departmentService } from './department.service.js';

export const departmentController = {
  async list(req, res) { res.json({ success: true, data: await departmentService.list() }); },
  async create(req, res) { res.status(201).json({ success: true, data: await departmentService.create(req.body) }); },
  async update(req, res) { res.json({ success: true, data: await departmentService.update(req.params.id, req.body) }); },
  async remove(req, res) { res.json({ success: true, data: await departmentService.remove(req.params.id) }); }
};
