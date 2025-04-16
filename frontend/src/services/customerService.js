// Mock data for customers
const mockCustomers = Array(50)
  .fill(null)
  .map((_, index) => ({
    id: `cust-${index + 1}`,
    name: `Khách hàng ${index + 1}`,
    email: `khachhang${index + 1}@example.com`,
    phone: `098765432${index % 10}`,
    address: `${index + 1} Đường Nguyễn Huệ, Quận 1, TP.HCM`,
    status: index % 3 === 0 ? "inactive" : "active",
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 10000000000)
    ).toISOString(),
  }));

export const getCustomers = (page = 1, limit = 10, searchQuery = "") => {
  let filtered = [...mockCustomers];

  // Apply search filter if provided
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.phone.includes(query)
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

export const deleteCustomer = (id) => {
  const index = mockCustomers.findIndex((customer) => customer.id === id);
  if (index !== -1) {
    mockCustomers.splice(index, 1);
    return true;
  }
  return false;
};

export const addCustomer = (customer) => {
  const newCustomer = {
    ...customer,
    id: `cust-${mockCustomers.length + 1}`,
    createdAt: new Date().toISOString(),
  };

  mockCustomers.unshift(newCustomer);
  return newCustomer;
};

export const updateCustomer = (id, data) => {
  const index = mockCustomers.findIndex((customer) => customer.id === id);
  if (index !== -1) {
    mockCustomers[index] = {
      ...mockCustomers[index],
      ...data,
    };
    return mockCustomers[index];
  }
  return null;
};

export const getCustomerById = (id) => {
  return mockCustomers.find((customer) => customer.id === id);
};
