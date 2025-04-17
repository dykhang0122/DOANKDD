import React, { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import customerService from "@/services/customerService";
import CustomerFormDialog from "@/components/tables/CustomerFormDialog";
import DeleteConfirmDialog from "@/components/tables/DeleteConfirmDialog";
import DataTable from "@/components/tables/DataTable";
import { Badge } from "@/components/ui/badge";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const perPage = 10;

  const loadCustomers = async (page = currentPage, searchQuery = "") => {
    try {
      setIsLoading(true);
      const result = await customerService.getAllCustomers();
      setCustomers(result);
      setTotalPages(Math.ceil(result.length / perPage));
    } catch (error) {
      toast({
        title: "Lỗi!",
        description: "Không thể tải danh sách khách hàng.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, [currentPage]);

  const handleSearch = (searchQuery) => {
    setCurrentPage(1);
    loadCustomers(1, searchQuery);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleAddCustomer = () => {
    setSelectedCustomer(null);
    setIsAddDialogOpen(true);
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setIsEditDialogOpen(true);
  };

  const handleCustomerSaved = () => {
    loadCustomers();
    toast({
      title: "Thành công!",
      description: "Thông tin khách hàng đã được lưu.",
    });
  };

  const handleDeleteClick = (customer) => {
    setSelectedCustomer(customer);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedCustomer) {
      try {
        await customerService.deleteCustomer(selectedCustomer._id);
        loadCustomers();
        toast({
          title: "Đã xóa!",
          description: "Khách hàng đã được xóa thành công.",
        });
      } catch (error) {
        toast({
          title: "Lỗi!",
          description: "Không thể xóa khách hàng.",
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
    { key: "userName", label: "Tên" },
    { key: "email", label: "Email" },
    { key: "phoneNumber", label: "Điện thoại" },
    { key: "address", label: "Địa chỉ", hidden: true },
    {
      key: "status",
      label: "Trạng thái",
      render: (customer) => (
        <Badge
          className={
            customer.status === "active"
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : "bg-red-100 text-red-800 hover:bg-red-100"
          }
        >
          {customer.status === "active" ? "Hoạt động" : "Không hoạt động"}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      label: "Ngày tạo",
      hidden: true,
      render: (customer) => formatDate(customer.createdAt),
    },
  ];

  return (
    <>
      <DataTable
        title="Danh Sách Khách Hàng"
        data={customers}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onAdd={handleAddCustomer}
        onEdit={handleEditCustomer}
        onDelete={handleDeleteClick}
        columns={columns}
        searchPlaceholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
        addButtonText="Thêm Khách Hàng"
        isLoading={isLoading}
        formDialog={
          <>
            {isAddDialogOpen && (
              <CustomerFormDialog
                open={isAddDialogOpen}
                onOpenChange={setIsAddDialogOpen}
                onSave={handleCustomerSaved}
              />
            )}
            {isEditDialogOpen && selectedCustomer && (
              <CustomerFormDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                customer={selectedCustomer}
                onSave={handleCustomerSaved}
              />
            )}
          </>
        }
        deleteDialog={
          isDeleteDialogOpen &&
          selectedCustomer && (
            <DeleteConfirmDialog
              open={isDeleteDialogOpen}
              onOpenChange={setIsDeleteDialogOpen}
              onConfirm={handleDeleteConfirm}
              customerName={selectedCustomer.userName}
            />
          )
        }
      />
    </>
  );
};

export default CustomerList;
