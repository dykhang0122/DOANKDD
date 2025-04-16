import React, { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  getAppointments,
  deleteAppointment,
} from "@/services/appointmentService";
import CustomerFormDialog from "@/components/tables/CustomerFormDialog";
import DeleteConfirmDialog from "@/components/tables/DeleteConfirmDialog";
import DataTable from "@/components/tables/DataTable";
import { Badge } from "@/components/ui/badge";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const { toast } = useToast();
  const perPage = 10;

  const loadAppointments = (page = currentPage, searchQuery = "") => {
    const result = getAppointments(page, perPage, searchQuery);
    setAppointments(result.data);
    setTotalPages(result.totalPages);
  };

  useEffect(() => {
    loadAppointments();
  }, [currentPage]);

  const handleSearch = (searchQuery) => {
    setCurrentPage(1);
    loadAppointments(1, searchQuery);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleAddAppointment = () => {
    setSelectedAppointment(null);
    setIsAddDialogOpen(true);
  };

  const handleEditAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setIsEditDialogOpen(true);
  };

  const handleAppointmentSaved = () => {
    loadAppointments();
    toast({
      title: "Thành công!",
      description: "Thông tin lịch hẹn đã được lưu.",
    });
  };

  const handleDeleteClick = (appointment) => {
    setSelectedAppointment(appointment);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedAppointment) {
      const success = deleteAppointment(selectedAppointment.id);
      if (success) {
        loadAppointments();
        toast({
          title: "Đã xóa!",
          description: "Lịch hẹn đã được xóa thành công.",
        });
      } else {
        toast({
          title: "Lỗi!",
          description: "Không thể xóa lịch hẹn.",
          variant: "destructive",
        });
      }
      setIsDeleteDialogOpen(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: {
        label: "Chờ xử lý",
        className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
      },
      confirmed: {
        label: "Đã xác nhận",
        className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
      },
      cancelled: {
        label: "Đã hủy",
        className: "bg-red-100 text-red-800 hover:bg-red-100",
      },
    };

    const config = statusConfig[status] || statusConfig.pending;

    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const columns = [
    { key: "customerName", label: "Khách hàng" },
    { key: "phoneNumber", label: "Số điện thoại" },
    { key: "deviceType", label: "Loại thiết bị" },
    { key: "deviceModel", label: "Model" },
    { key: "problem", label: "Vấn đề" },
    {
      key: "appointmentDate",
      label: "Ngày hẹn",
      render: (appointment) => formatDate(appointment.appointmentDate),
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (appointment) => getStatusBadge(appointment.status),
    },
    { key: "receptionStaff", label: "Nhân viên tiếp nhận" },
  ];

  return (
    <>
      <DataTable
        title="Danh Sách Lịch Hẹn Sửa Chữa"
        data={appointments}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onAdd={handleAddAppointment}
        onEdit={handleEditAppointment}
        onDelete={handleDeleteClick}
        columns={columns}
        searchPlaceholder="Tìm kiếm theo tên khách hàng, số điện thoại, thiết bị..."
        addButtonText="Thêm Lịch Hẹn"
        formDialog={
          <>
            {isAddDialogOpen && (
              <CustomerFormDialog
                open={isAddDialogOpen}
                onOpenChange={setIsAddDialogOpen}
                onSave={handleAppointmentSaved}
              />
            )}
            {isEditDialogOpen && selectedAppointment && (
              <CustomerFormDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                customer={selectedAppointment}
                onSave={handleAppointmentSaved}
              />
            )}
          </>
        }
        deleteDialog={
          isDeleteDialogOpen &&
          selectedAppointment && (
            <DeleteConfirmDialog
              open={isDeleteDialogOpen}
              onOpenChange={setIsDeleteDialogOpen}
              onConfirm={handleDeleteConfirm}
              itemName={selectedAppointment.customerName}
              itemType="lịch hẹn"
            />
          )
        }
      />
    </>
  );
};

export default AppointmentList;
