import { employeeService } from './employee.service.js';

export const employeeController = {
  async list(req, res) { res.json({ success: true, ...(await employeeService.list(req.query)) }); },
  async get(req, res) { res.json({ success: true, data: await employeeService.get(req.params.id) }); },
  async create(req, res) { res.status(201).json({ success: true, data: await employeeService.create(req.body) }); },
  async update(req, res) { res.json({ success: true, data: await employeeService.update(req.params.id, req.body) }); },
  async remove(req, res) { res.json({ success: true, data: await employeeService.remove(req.params.id) }); }
};
