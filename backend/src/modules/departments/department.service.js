import { ApiError } from '../../utils/ApiError.js';
import { departmentRepository } from './department.repository.js';
import { Employee } from '../employees/employee.model.js';

export const departmentService = {
  list: () => departmentRepository.list(),
  async create(data) {
    const existing = await (await import('./department.model.js')).Department.findOne({ name: data.name });
    if (existing) throw new ApiError(409, 'Department already exists');
    return departmentRepository.create(data);
  },
  async update(id, data) {
    const item = await departmentRepository.update(id, data);
    if (!item) throw new ApiError(404, 'Department not found');
    return item;
  },
  async remove(id) {
    const count = await Employee.countDocuments({ department: id });
    if (count) throw new ApiError(409, 'Move employees to another department before deleting this department');
    const item = await departmentRepository.delete(id);
    if (!item) throw new ApiError(404, 'Department not found');
    return { id: item._id };
  }
};
