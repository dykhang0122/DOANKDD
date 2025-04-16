import React, { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { getEquipments, deleteEquipment } from "@/services/equipmentService";
import CustomerFormDialog from "@/components/tables/CustomerFormDialog";
import DeleteConfirmDialog from "@/components/tables/DeleteConfirmDialog";
import DataTable from "@/components/tables/DataTable";
import { Badge } from "@/components/ui/badge";

const EquipmentList = () => {
  const [equipments, setEquipments] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const { toast } = useToast();
  const perPage = 10;

  const loadEquipments = (page = currentPage, searchQuery = "") => {
    const result = getEquipments(page, perPage, searchQuery);
    setEquipments(result.data);
    setTotalPages(result.totalPages);
  };

  useEffect(() => {
    loadEquipments();
  }, [currentPage]);

  const handleSearch = (searchQuery) => {
    setCurrentPage(1);
    loadEquipments(1, searchQuery);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleAddEquipment = () => {
    setSelectedEquipment(null);
    setIsAddDialogOpen(true);
  };

  const handleEditEquipment = (equipment) => {
    setSelectedEquipment(equipment);
    setIsEditDialogOpen(true);
  };

  const handleEquipmentSaved = () => {
    loadEquipments();
    toast({
      title: "Thành công!",
      description: "Thông tin thiết bị đã được lưu.",
    });
  };

  const handleDeleteClick = (equipment) => {
    setSelectedEquipment(equipment);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedEquipment) {
      const success = deleteEquipment(selectedEquipment.id);
      if (success) {
        loadEquipments();
        toast({
          title: "Đã xóa!",
          description: "Thiết bị đã được xóa thành công.",
        });
      } else {
        toast({
          title: "Lỗi!",
          description: "Không thể xóa thiết bị.",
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
      checking: {
        label: "Đang kiểm tra",
        className: "bg-purple-100 text-purple-800 hover:bg-purple-100",
      },
      repairing: {
        label: "Đang sửa chữa",
        className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
      },
      completed: {
        label: "Hoàn thành",
        className: "bg-green-100 text-green-800 hover:bg-green-100",
      },
    };

    const config = statusConfig[status] || statusConfig.checking;

    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const columns = [
    { key: "deviceName", label: "Thiết bị" },
    { key: "customerName", label: "Khách hàng" },
    { key: "problem", label: "Vấn đề" },
    {
      key: "receivedDate",
      label: "Ngày nhận",
      render: (equipment) => formatDate(equipment.receivedDate),
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (equipment) => getStatusBadge(equipment.status),
    },
    { key: "technician", label: "Kỹ thuật viên" },
  ];

  return (
    <>
      <DataTable
        title="Trạng Thái Sửa Chữa Thiết Bị"
        data={equipments}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onAdd={handleAddEquipment}
        onEdit={handleEditEquipment}
        onDelete={handleDeleteClick}
        columns={columns}
        searchPlaceholder="Tìm kiếm theo tên thiết bị, khách hàng..."
        addButtonText="Thêm Thiết Bị"
        formDialog={
          <>
            {isAddDialogOpen && (
              <CustomerFormDialog
                open={isAddDialogOpen}
                onOpenChange={setIsAddDialogOpen}
                onSave={handleEquipmentSaved}
              />
            )}
            {isEditDialogOpen && selectedEquipment && (
              <CustomerFormDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                customer={selectedEquipment}
                onSave={handleEquipmentSaved}
              />
            )}
          </>
        }
        deleteDialog={
          isDeleteDialogOpen &&
          selectedEquipment && (
            <DeleteConfirmDialog
              open={isDeleteDialogOpen}
              onOpenChange={setIsDeleteDialogOpen}
              onConfirm={handleDeleteConfirm}
              customerName={selectedEquipment.deviceName}
            />
          )
        }
      />
    </>
  );
};

export default EquipmentList;
