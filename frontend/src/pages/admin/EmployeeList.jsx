import React, { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { getEmployees, deleteEmployee } from "@/services/employeeService";
import EmployeeFormDialog from "@/components/tables/CustomerFormDialog";
import DeleteConfirmDialog from "@/components/tables/DeleteConfirmDialog";
import DataTable from "@/components/tables/DataTable";
import { Badge } from "@/components/ui/badge";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const { toast } = useToast();
  const perPage = 10;

  const loadEmployees = (page = currentPage, searchQuery = "") => {
    const result = getEmployees(page, perPage, searchQuery);
    setEmployees(result.data);
    setTotalPages(result.totalPages);
  };

  useEffect(() => {
    loadEmployees();
  }, [currentPage]);

  const handleSearch = (searchQuery) => {
    setCurrentPage(1);
    loadEmployees(1, searchQuery);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setIsAddDialogOpen(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setIsEditDialogOpen(true);
  };

  const handleEmployeeSaved = () => {
    loadEmployees();
    toast({
      title: "Thành công!",
      description: "Thông tin nhân viên đã được lưu.",
    });
  };

  const handleDeleteClick = (employee) => {
    setSelectedEmployee(employee);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedEmployee) {
      const success = deleteEmployee(selectedEmployee.id);
      if (success) {
        loadEmployees();
        toast({
          title: "Đã xóa!",
          description: "Nhân viên đã được xóa thành công.",
        });
      } else {
        toast({
          title: "Lỗi!",
          description: "Không thể xóa nhân viên.",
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

  const columns = [
    { key: "name", label: "Tên" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Điện thoại" },
    { key: "position", label: "Chức vụ" },
    {
      key: "status",
      label: "Trạng thái",
      render: (employee) => (
        <Badge
          className={
            employee.status === "active"
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : "bg-red-100 text-red-800 hover:bg-red-100"
          }
        >
          {employee.status === "active" ? "Hoạt động" : "Không hoạt động"}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      label: "Ngày tạo",
      hidden: true,
      render: (employee) => formatDate(employee.createdAt),
    },
  ];

  return (
    <>
      <DataTable
        title="Danh Sách Nhân Viên"
        data={employees}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onAdd={handleAddEmployee}
        onEdit={handleEditEmployee}
        onDelete={handleDeleteClick}
        columns={columns}
        searchPlaceholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
        addButtonText="Thêm Nhân Viên"
        formDialog={
          <>
            {isAddDialogOpen && (
              <EmployeeFormDialog
                open={isAddDialogOpen}
                onOpenChange={setIsAddDialogOpen}
                onSave={handleEmployeeSaved}
              />
            )}
            {isEditDialogOpen && selectedEmployee && (
              <EmployeeFormDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                employee={selectedEmployee}
                onSave={handleEmployeeSaved}
              />
            )}
          </>
        }
        deleteDialog={
          isDeleteDialogOpen &&
          selectedEmployee && (
            <DeleteConfirmDialog
              open={isDeleteDialogOpen}
              onOpenChange={setIsDeleteDialogOpen}
              onConfirm={handleDeleteConfirm}
              customerName={selectedEmployee.name}
            />
          )
        }
      />
    </>
  );
};

export default EmployeeList;
