import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Placeholder cho fixed header */}
      <div className="h-20" />

      <header className="w-full fixed top-0 left-0 right-0 border-b bg-white shadow-md z-50">
        <div className="max-w-[1400px] mx-auto flex h-20 items-center justify-between px-8">
          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold text-techmate-purple flex items-center gap-1"
          >
            <span>Tech</span>
            <span className="text-green-600">Mate</span>
            <a className="navbar-brand" href="index">
              Tech<span>Fix</span>
            </a>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            {[
              { label: "Trang chủ", path: "/" },
              { label: "Dịch vụ", path: "/user/services" },
              { label: "Đặt lịch", path: "/user/schedule" },
              { label: "Tra cứu", path: "/user/orders" },
              { label: "Về chúng tôi", path: "/user/about" },
            ].map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`text-base relative py-2 group ${
                  isActive(path)
                    ? "text-techmate-purple font-medium border-b-2 border-techmate-purple"
                    : "text-gray-600 hover:text-techmate-purple font-medium"
                }`}
              >
                {label}
                {!isActive(path) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-techmate-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              className="border-techmate-purple text-techmate-purple hover:text-techmate-purple hover:bg-techmate-purple/10 px-6 py-1.5 text-sm font-medium rounded-md"
            >
              <Link to="/user/login">Đăng nhập</Link>
            </Button>
            <Button className="bg-techmate-purple hover:bg-techmate-purple/90 text-white px-6 py-1.5 text-sm font-medium rounded-md">
              <Link to="/user/register">Đăng ký</Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
