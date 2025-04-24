import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/layout/user/Navbar";
import Footer from "@/components/layout/user/Footer";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-techmate-purple">
              Đăng nhập
            </h1>
            <p className="text-gray-600 mt-2">
              Đăng nhập để theo dõi đơn hàng và lịch sửa chữa của bạn
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <form>
              <div className="mb-4">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="mt-1"
                />
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Mật khẩu</Label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-techmate-purple hover:underline"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Nhập mật khẩu"
                  className="mt-1"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-techmate-purple hover:bg-techmate-purpleLight"
              >
                Đăng nhập
              </Button>

              <div className="text-center mt-4">
                <span className="text-gray-600">Chưa có tài khoản? </span>
                <Link
                  to="/register"
                  className="text-techmate-purple hover:underline"
                >
                  Đăng ký
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
