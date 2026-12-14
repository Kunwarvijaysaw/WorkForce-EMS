import { ApiError } from '../../utils/ApiError.js';
import { Employee } from './employee.model.js';
import { Department } from '../departments/department.model.js';
import { employeeRepository } from './employee.repository.js';

export const employeeService = {
  async list(query) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
    const { items, total } = await employeeRepository.list({ page, limit, search: query.search, department: query.department, status: query.status });
    return { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  },
  async create(data) {
    const department = await Department.findById(data.department);
    if (!department || !department.isActive) throw new ApiError(400, 'Select an active department');
    return employeeRepository.create(data).then((item) => item.populate('department', 'name'));
  },
  async get(id) {
    const item = await employeeRepository.findById(id);
    if (!item) throw new ApiError(404, 'Employee not found');
    return item;
  },
  async update(id, data) {
    if (data.department) {
      const department = await Department.findById(data.department);
      if (!department || !department.isActive) throw new ApiError(400, 'Select an active department');
    }
    const item = await employeeRepository.update(id, data);
    if (!item) throw new ApiError(404, 'Employee not found');
    return item;
  },
  async remove(id) {
    const item = await employeeRepository.delete(id);
    if (!item) throw new ApiError(404, 'Employee not found');
    return { id: item._id };
  },
  async stats() {
    const [total, active, inactive, onLeave, departments] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: 'ACTIVE' }),
      Employee.countDocuments({ status: 'INACTIVE' }),
      Employee.countDocuments({ status: 'ON_LEAVE' }),
      Department.countDocuments({ isActive: true })
    ]);
    const byDepartment = await Employee.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $lookup: { from: 'departments', localField: '_id', foreignField: '_id', as: 'department' } },
      { $unwind: { path: '$department', preserveNullAndEmptyArrays: true } },
      { $project: { _id: 0, department: { $ifNull: ['$department.name', 'Unassigned'] }, count: 1 } },
      { $sort: { count: -1 } }
    ]);
    return { total, active, inactive, onLeave, departments, byDepartment };
  }
};
