import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Placeholder tránh layout shift khi header fixed */}
      {isScrolled && <div className="h-20" />}

      <header
        className={`w-full border-b bg-white transition-all duration-300 ${
          isScrolled ? "fixed top-0 inset-x-0 shadow-md z-50" : ""
        }`}
      >
        <div className="container flex h-20 items-center justify-between px-8">
          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold text-techfix-purple flex items-center gap-1 pl-5"
          >
            <span>Tech</span>
            <span className="text-green-600">Fix</span>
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
                    ? "text-techfix-purple font-medium border-b-2 border-techfix-purple"
                    : "text-gray-600 hover:text-techfix-purple font-medium"
                }`}
              >
                {label}
                {!isActive(path) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-techfix-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              className="border-techfix-purple text-techfix-purple hover:text-techfix-purple hover:bg-techfix-purple/10 px-6 py-1.5 text-sm font-medium rounded-md"
            >
              <Link to="/user/login">Đăng nhập</Link>
            </Button>
            <Button className="bg-techfix-purple hover:bg-techfix-purple/90 text-white px-6 py-1.5 text-sm font-medium rounded-md">
              <Link to="/user/register">Đăng ký</Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
