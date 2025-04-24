import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/user/Navbar";
import Footer from "@/components/layout/user/Footer";
import ServiceCard from "@/components/layout/user/ServiceCard";
import TestimonialCard from "@/components/layout/user/TestimonialCard";
import {
  CheckCircle,
  Smartphone,
  Laptop,
  Tv,
  FileText,
  Clock,
  Wrench,
  Package,
} from "lucide-react";
import ZigzagProcessFlow from "@/components/layout/user/ZigzagProcessFlow";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-techfix-purple to-techfix-purpleLight text-white py-20 rounded-b-[50px]">
        <div className="container mx-auto grid md:grid-cols-2 gap-10 px-4">
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Dịch vụ sửa chữa điện tử chuyên nghiệp
            </h1>
            <p className="text-lg mb-8">
              Chúng tôi cung cấp dịch vụ sửa chữa nhanh chóng, uy tín với đội
              ngũ kỹ thuật viên giàu kinh nghiệm và trang thiết bị hiện đại.
            </p>
            <div className="flex space-x-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-techfix-purple hover:bg-gray-100"
              >
                <Link to="/schedule">Đặt lịch ngay</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/10 border-white  hover:text-techfix-purple  "
              >
                <Link to="/services">Xem dịch vụ</Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/lovable-uploads/edb08476-d448-450c-bdaa-c55b914a6500.png"
              alt="Laptop sửa chữa"
              className="max-w-full rounded-lg shadow-2xl hover:scale-[1.02] transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2">Dịch vụ của chúng tôi</h2>
          <div>
            <div className="w-32 h-1 bg-techfix-purple"></div>
            <div className="h-[2px] rounded-lg bg-gray-200  mb-10"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Smartphone />}
              title="Sửa chữa điện thoại"
              description="Dịch vụ sửa chữa, thay thế linh kiện điện thoại các loại với chất lượng cao và bảo hành dài hạn."
              link="/services/phone"
            />
            <ServiceCard
              icon={<Laptop />}
              title="Sửa chữa laptop"
              description="Dịch vụ sửa chữa, nâng cấp laptop chuyên nghiệp với đội ngũ kỹ thuật viên giàu kinh nghiệm."
              link="/services/laptop"
            />
            <ServiceCard
              icon={<Tv />}
              title="Sửa chữa thiết bị điện tử"
              description="Dịch vụ sửa chữa tivi, máy giặt, tủ lạnh và các thiết bị điện tử gia dụng khác."
              link="/services/electronics"
            />
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <ZigzagProcessFlow />

      {/* About Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl  font-bold mb-2">Về chúng tôi</h2>
          <div>
            <div className="w-32 h-1 bg-techfix-purple"></div>
            <div className="h-[2px] rounded-lg bg-gray-200  mb-10"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="bg-white rounded-lg shadow-lg hover:scale-[1.02] transition-all duration-300">
              <img
                src="/lovable-uploads/97346ed3-ee0d-4a9b-a821-2522caf65d06.png"
                alt="Về chúng tôi"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <p className="mb-6 text-gray-700">
                TechFix là đơn vị hàng đầu trong lĩnh vực sửa chữa thiết bị điện
                tử với hơn 10 năm kinh nghiệm. Chúng tôi tự hào mang đến dịch vụ
                chất lượng cao với giá cả hợp lý.
              </p>

              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="text-techfix-purple mr-2" />
                  <span>Đội ngũ kỹ thuật viên giàu kinh nghiệm</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-techfix-purple mr-2" />
                  <span>Trang thiết bị hiện đại</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-techfix-purple mr-2" />
                  <span>Linh kiện chính hãng 100%</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-techfix-purple mr-2" />
                  <span>Bảo hành dài hạn</span>
                </div>
              </div>

              <Button
                asChild
                className="mt-6 bg-techfix-purple hover:bg-techfix-purpleLight"
              >
                <Link to="/about">Tìm hiểu thêm</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">
            Khách hàng nói gì về chúng tôi
          </h2>
          <div className="w-32 h-1 mx-auto bg-techfix-purple"></div>
          <div>
            <div className="h-[2px] rounded-lg bg-gray-200  mb-10"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Nguyễn Văn A"
              role="Khách hàng"
              image="/lovable-uploads/746ca180-bab5-4cf3-b317-4895d3c322fc.png"
              stars={5}
              testimonial="Dịch vụ rất tốt, nhân viên nhiệt tình, sửa chữa nhanh chóng và chất lượng. Tôi rất hài lòng và sẽ quay lại lần sau."
            />
            <TestimonialCard
              name="Trần Thị B"
              role="Khách hàng"
              image="/lovable-uploads/7a4fda27-90e6-4a61-b76f-1d55c19b7c5f.png"
              stars={4.5}
              testimonial="Laptop của tôi được sửa chữa rất nhanh chóng và chuyên nghiệp. Giá cả hợp lý và dịch vụ rất tốt."
            />
            <TestimonialCard
              name="Lê Văn C"
              role="Khách hàng"
              image="/lovable-uploads/d981111a-0b84-4e8e-84d5-da68a0ba5dab.png"
              stars={5}
              testimonial="Đội ngũ kỹ thuật viên rất chuyên nghiệp và tn tâm. Họ đã giải thích rõ ràng vấn đề và cách khắc phục. Tôi rất hài lòng."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-techfix-purple text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Bạn cần sửa chữa thiết bị?
          </h2>
          <p className="mb-8">Đặt lịch ngay hôm nay để nhận ưu đãi đặc biệt!</p>
          <Button
            asChild
            size="lg"
            className="bg-white text-techfix-purple hover:bg-gray-100"
          >
            <Link to="/schedule">Đặt lịch ngay</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
