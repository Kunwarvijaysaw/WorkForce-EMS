# Conversion notes

Reviewed source archive: `Hospital_Management_System(2).zip`.

Source-derived patterns reused:
- The Java project used Controller, Service and Repository separation.
- It had a Department entity with a unique department name, description and active flag.
- It had a User entity with full name, unique email, password, role and enabled state.
- It implemented BCrypt password hashing and JWT-based authentication.
- It included role-aware access control and global exception handling.

MERN adaptation:
- Hospital-specific Patient, Doctor, Appointment and Medical Record domains were not carried over as-is; the target assessment is an Employee Management System.
- Department fields were adapted to `name`, `description`, `isActive`.
- User roles are `ADMIN` and `HR` for this employee-management scope.
- Employee fields are purpose-built for employee records.
- The original archive was not copied into this deliverable because it contained application configuration that may include secrets and is no longer required at runtime.

This is a generated starter implementation. Install dependencies, configure environment variables, run tests, and complete end-to-end verification before submitting.
