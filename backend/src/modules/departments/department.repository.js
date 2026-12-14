import { Department } from './department.model.js';

export const departmentRepository = {
  list: () => Department.find().sort({ name: 1 }),
  findById: (id) => Department.findById(id),
  create: (data) => Department.create(data),
  update: (id, data) => Department.findByIdAndUpdate(id, data, { new: true, runValidators: true }),
  delete: (id) => Department.findByIdAndDelete(id)
};
