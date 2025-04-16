// Mock data for repair appointments/requests
const mockAppointments = Array(20)
  .fill(null)
  .map((_, index) => ({
    id: `apt-${index + 1}`,
    customerName: `Nguyễn Văn ${String.fromCharCode(65 + index)}`,
    phoneNumber: `098${Math.floor(Math.random() * 10000000)
      .toString()
      .padStart(7, "0")}`,
    deviceType: index % 2 === 0 ? "Laptop" : "Điện thoại",
    deviceModel:
      index % 2 === 0 ? `Dell XPS ${index + 1}` : `iPhone ${12 + (index % 3)}`,
    problem: index % 2 === 0 ? "Màn hình không hiển thị" : "Pin không sạc",
    description: "Khách hàng mô tả thêm về vấn đề của thiết bị...",
    appointmentDate: new Date(
      Date.now() + Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000
    ).toISOString(),
    status:
      index % 3 === 0 ? "pending" : index % 3 === 1 ? "confirmed" : "cancelled",
    receptionStaff: `Nhân viên ${(index % 3) + 1}`,
    notes: "Ghi chú thêm về yêu cầu sửa chữa...",
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 10000000000)
    ).toISOString(),
  }));

export const getAppointments = (page = 1, limit = 10, searchQuery = "") => {
  let filtered = [...mockAppointments];

  // Apply search filter if provided
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (appointment) =>
        appointment.customerName.toLowerCase().includes(query) ||
        appointment.phoneNumber.includes(query) ||
        appointment.deviceType.toLowerCase().includes(query) ||
        appointment.deviceModel.toLowerCase().includes(query) ||
        appointment.problem.toLowerCase().includes(query) ||
        appointment.receptionStaff.toLowerCase().includes(query)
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

export const deleteAppointment = (id) => {
  const index = mockAppointments.findIndex(
    (appointment) => appointment.id === id
  );
  if (index !== -1) {
    mockAppointments.splice(index, 1);
    return true;
  }
  return false;
};

export const addAppointment = (appointment) => {
  const newAppointment = {
    ...appointment,
    id: `apt-${mockAppointments.length + 1}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  mockAppointments.unshift(newAppointment);
  return newAppointment;
};

export const updateAppointment = (id, data) => {
  const index = mockAppointments.findIndex(
    (appointment) => appointment.id === id
  );
  if (index !== -1) {
    mockAppointments[index] = {
      ...mockAppointments[index],
      ...data,
    };
    return mockAppointments[index];
  }
  return null;
};

export const getAppointmentById = (id) => {
  return mockAppointments.find((appointment) => appointment.id === id);
};
