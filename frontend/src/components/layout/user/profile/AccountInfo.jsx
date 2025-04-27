const AccountInfo = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Thông tin tài khoản</h2>
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Họ và tên</label>
            <p className="font-medium">Nguyễn Văn A</p>
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <p className="font-medium">nguyenvana@example.com</p>
          </div>
          <div>
            <label className="text-sm text-gray-600">Số điện thoại</label>
            <p className="font-medium">0123456789</p>
          </div>
          <div>
            <label className="text-sm text-gray-600">Ngày tham gia</label>
            <p className="font-medium">01/01/2024</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;
