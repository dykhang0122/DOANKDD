// Mock data for equipment repairs
const mockEquipments = Array(20)
  .fill(null)
  .map((_, index) => ({
    id: `eqp-${index + 1}`,
    deviceName:
      index % 2 === 0
        ? `Laptop Dell XPS ${index + 1}`
        : `iPhone ${12 + (index % 3)}`,
    customerName: `Nguyễn Văn ${String.fromCharCode(65 + index)}`,
    problem: index % 2 === 0 ? "Màn hình không hiển thị" : "Pin không sạc",
    receivedDate: new Date(
      Date.now() - Math.floor(Math.random() * 5) * 24 * 60 * 60 * 1000
    ).toISOString(),
    status:
      index % 3 === 0
        ? "checking"
        : index % 3 === 1
        ? "repairing"
        : "completed",
    technician: `Kỹ thuật viên ${(index % 3) + 1}`,
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 10000000000)
    ).toISOString(),
  }));

export const getEquipments = (page = 1, limit = 10, searchQuery = "") => {
  let filtered = [...mockEquipments];

  // Apply search filter if provided
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (equipment) =>
        equipment.deviceName.toLowerCase().includes(query) ||
        equipment.customerName.toLowerCase().includes(query) ||
        equipment.problem.toLowerCase().includes(query) ||
        equipment.technician.toLowerCase().includes(query)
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

export const deleteEquipment = (id) => {
  const index = mockEquipments.findIndex((equipment) => equipment.id === id);
  if (index !== -1) {
    mockEquipments.splice(index, 1);
    return true;
  }
  return false;
};

export const addEquipment = (equipment) => {
  const newEquipment = {
    ...equipment,
    id: `eqp-${mockEquipments.length + 1}`,
    createdAt: new Date().toISOString(),
  };

  mockEquipments.unshift(newEquipment);
  return newEquipment;
};

export const updateEquipment = (id, data) => {
  const index = mockEquipments.findIndex((equipment) => equipment.id === id);
  if (index !== -1) {
    mockEquipments[index] = {
      ...mockEquipments[index],
      ...data,
    };
    return mockEquipments[index];
  }
  return null;
};

export const getEquipmentById = (id) => {
  return mockEquipments.find((equipment) => equipment.id === id);
};
