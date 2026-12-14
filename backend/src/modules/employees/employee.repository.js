import { Employee } from './employee.model.js';

export const employeeRepository = {
  list: async ({ page, limit, search, department, status }) => {
    const filter = {};
    if (department) filter.department = department;
    if (status) filter.status = status;
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { firstName: { $regex: escaped, $options: 'i' } },
        { lastName: { $regex: escaped, $options: 'i' } },
        { email: { $regex: escaped, $options: 'i' } },
        { employeeId: { $regex: escaped, $options: 'i' } }
      ];
    }
    const [items, total] = await Promise.all([
      Employee.find(filter).populate('department', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Employee.countDocuments(filter)
    ]);
    return { items, total };
  },
  findById: (id) => Employee.findById(id).populate('department', 'name'),
  create: (data) => Employee.create(data),
  update: (id, data) => Employee.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('department', 'name'),
  delete: (id) => Employee.findByIdAndDelete(id)
};
