import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* User-specific header or navigation can go here */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      {/* User-specific footer can go here */}
    </div>
  );
};

export default UserLayout;
