import Navbar from "@/components/layout/user/Navbar";
import Footer from "@/components/layout/user/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* About Header */}
      <header className="w-full bg-techmate-purple rounded-bl-[80px] rounded-br-[80px] py-16 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Về chúng tôi</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Tìm hiểu về TechMate - Đơn vị hàng đầu trong lĩnh vực sửa chữa thiết
            bị điện tử
          </p>
        </div>
      </header>

      {/* About Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="/lovable-uploads/97346ed3-ee0d-4a9b-a821-2522caf65d06.png"
                alt="Về chúng tôi"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Câu chuyện của chúng tôi
              </h2>
              <p className="text-gray-600 mb-4">
                TechMate là đơn vị hàng đầu trong lĩnh vực sửa chữa thiết bị
                điện tử với hơn 10 năm kinh nghiệm. Chúng tôi tự hào mang đến
                dịch vụ chất lượng cao với giá cả hợp lý.
              </p>
              <p className="text-gray-600 mb-4">
                Được thành lập vào năm 2013, TechMate ban đầu bắt đầu như một
                cửa hàng sửa chữa nhỏ với đội ngũ chỉ 5 kỹ thuật viên. Theo thời
                gian, với sự tận tâm và uy tín, chúng tôi đã phát triển thành
                một trong những trung tâm sửa chữa thiết bị điện tử lớn nhất
                trong khu vực.
              </p>
              <p className="text-gray-600">
                Hiện nay, TechMate tự hào có đội ngũ hơn 50 kỹ thuật viên chuyên
                nghiệp, được đào tạo bài bản và có nhiều năm kinh nghiệm trong
                lĩnh vực sửa chữa điện tử.
              </p>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold mb-2 text-gray-800">
              Tầm nhìn & Sứ mệnh
            </h2>
            <div className="w-24 h-1 bg-techmate-purple mx-auto mb-8"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-xl font-semibold mb-4">Tầm nhìn</h3>
                <p className="text-gray-600">
                  Trở thành đơn vị hàng đầu trong lĩnh vực sửa chữa thiết bị
                  điện tử, được khách hàng tin tưởng và lựa chọn. Mang đến dịch
                  vụ chất lượng cao, giá cả hợp lý và trải nghiệm khách hàng tốt
                  nhất.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-xl font-semibold mb-4">Sứ mệnh</h3>
                <p className="text-gray-600">
                  Cung cấp dịch vụ sửa chữa thiết bị điện tử chất lượng cao với
                  giá cả hợp lý. Không ngừng đổi mới và nâng cao chất lượng dịch
                  vụ, đáp ứng mọi nhu cầu của khách hàng.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">
              Giá trị cốt lõi
            </h2>
            <div className="w-24 h-1 bg-techmate-purple mx-auto mb-8"></div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-lg font-semibold mb-2">Chất lượng</h3>
                <p className="text-gray-600">
                  Cam kết mang đến dịch vụ sửa chữa chất lượng cao với linh kiện
                  chính hãng và bảo hành dài hạn.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-lg font-semibold mb-2">Uy tín</h3>
                <p className="text-gray-600">
                  Luôn giữ chữ tín với khách hàng, minh bạch trong báo giá và
                  quá trình sửa chữa.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-lg font-semibold mb-2">Chuyên nghiệp</h3>
                <p className="text-gray-600">
                  Đội ngũ nhân viên được đào tạo chuyên sâu, tác phong chuyên
                  nghiệp và tận tâm với công việc.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">
              Điểm mạnh của chúng tôi
            </h2>
            <div className="w-24 h-1 bg-techmate-purple mx-auto mb-8"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-start mb-4">
                  <div className="mt-1">
                    <CheckCircle className="text-techmate-purple mr-3" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">
                      Đội ngũ kỹ thuật viên giàu kinh nghiệm
                    </h3>
                    <p className="text-gray-600">
                      Với đội ngũ kỹ thuật viên có trên 10 năm kinh nghiệm, được
                      đào tạo chuyên sâu về sửa chữa các loại thiết bị điện tử.
                    </p>
                  </div>
                </div>
                <div className="flex items-start mb-4">
                  <div className="mt-1">
                    <CheckCircle className="text-techmate-purple mr-3" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">
                      Trang thiết bị hiện đại
                    </h3>
                    <p className="text-gray-600">
                      Sử dụng các trang thiết bị, máy móc hiện đại nhất để phục
                      vụ công việc sửa chữa nhanh chóng và chính xác.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start mb-4">
                  <div className="mt-1">
                    <CheckCircle className="text-techmate-purple mr-3" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">
                      Linh kiện chính hãng 100%
                    </h3>
                    <p className="text-gray-600">
                      Cam kết sử dụng linh kiện chính hãng, có nguồn gốc rõ ràng
                      để đảm bảo chất lượng sửa chữa tốt nhất.
                    </p>
                  </div>
                </div>
                <div className="flex items-start mb-4">
                  <div className="mt-1">
                    <CheckCircle className="text-techmate-purple mr-3" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">
                      Bảo hành dài hạn
                    </h3>
                    <p className="text-gray-600">
                      Chính sách bảo hành dài hạn cho tất cả các dịch vụ sửa
                      chữa, đem lại sự an tâm cho khách hàng.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-techmate-purple text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Bạn cần sửa chữa thiết bị?
          </h2>
          <p className="mb-8">Đặt lịch ngay hôm nay để nhận ưu đãi đặc biệt!</p>
          <Button
            asChild
            size="lg"
            className="bg-white text-techmate-purple hover:bg-gray-100"
          >
            <Link to="/schedule">Đặt lịch ngay</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
