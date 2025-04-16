// Mock data for employees
const mockEmployees = Array(30)
  .fill(null)
  .map((_, index) => ({
    id: `emp-${index + 1}`,
    name: `Nhân viên ${index + 1}`,
    email: `nhanvien${index + 1}@techmate.com`,
    phone: `098765432${index % 10}`,
    position:
      index % 3 === 0
        ? "Quản lý"
        : index % 3 === 1
        ? "Nhân viên bán hàng"
        : "Kỹ thuật viên",
    status: index % 4 === 0 ? "inactive" : "active",
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 10000000000)
    ).toISOString(),
  }));

export const getEmployees = (page = 1, limit = 10, searchQuery = "") => {
  let filtered = [...mockEmployees];

  // Apply search filter if provided
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (employee) =>
        employee.name.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query) ||
        employee.phone.includes(query) ||
        employee.position.toLowerCase().includes(query)
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const data = filtered.slice(startIndex, endIndex);

  return {
    data,
    total,
    totalPages,
    currentPage: page,
  };
};

export const deleteEmployee = (id) => {
  const index = mockEmployees.findIndex((employee) => employee.id === id);
  if (index !== -1) {
    mockEmployees.splice(index, 1);
    return true;
  }
  return false;
};

export const addEmployee = (employee) => {
  const newEmployee = {
    ...employee,
    id: `emp-${mockEmployees.length + 1}`,
    createdAt: new Date().toISOString(),
  };

  mockEmployees.unshift(newEmployee);
  return newEmployee;
};

export const updateEmployee = (id, data) => {
  const index = mockEmployees.findIndex((employee) => employee.id === id);
  if (index !== -1) {
    mockEmployees[index] = {
      ...mockEmployees[index],
      ...data,
    };
    return mockEmployees[index];
  }
  return null;
};

export const getEmployeeById = (id) => {
  return mockEmployees.find((employee) => employee.id === id);
};
