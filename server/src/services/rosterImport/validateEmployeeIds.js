import Employee from '../../models/Employee.js';

export const validateEmployeeIds = async (employeeRows) => {
  const ids = employeeRows
    .map((entry) => entry.employeeId)
    .filter((id) => id !== null);

  const found = await Employee.find({ employeeId: { $in: ids } })
    .select('employeeId')
    .lean();

  const foundIds = new Set(found.map((doc) => doc.employeeId));

  const validRows = [];
  const rejectedRows = [];

  employeeRows.forEach((entry) => {
    if (entry.employeeId === null) {
      rejectedRows.push({ sl: entry.sl, reason: 'Employee ID missing' });
      return;
    }

    if (!foundIds.has(entry.employeeId)) {
      rejectedRows.push({ sl: entry.sl, reason: 'Employee ID mismatch' });
      return;
    }

    validRows.push(entry);
  });

  return { validRows, rejectedRows };
};
