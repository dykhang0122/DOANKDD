import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ServiceCategory from "@/components/ServiceCategory";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import RepairStep from "@/components/RepairStep";
import { Button } from "@/components/ui/button";

const Services = () => {
  const faqItems = [
    {
      question: "Thời gian sửa chữa thiết bị mất bao lâu?",
      answer:
        "Thời gian sửa chữa phụ thuộc vào tình trạng thiết bị và loại dịch vụ. Thông thường từ 1-3 giờ với các sửa chữa đơn giản, và 1-3 ngày với các sửa chữa phức tạp.",
    },
    {
      question: "Các thiết bị sau khi sửa chữa có được bảo hành không?",
      answer:
        "Có, tất cả các dịch vụ sửa chữa của chúng tôi đều được bảo hành từ 6-12 tháng tùy theo loại dịch vụ.",
    },
    {
      question: "Tôi có thể theo dõi tiến độ sửa chữa thiết bị của mình không?",
      answer:
        "Có, bạn có thể theo dõi tiến độ sửa chữa thông qua tài khoản của mình trên website hoặc liên hệ trực tiếp với chúng tôi.",
    },
    {
      question: "Nếu thiết bị không thể sửa chữa được thì sao?",
      answer:
        "Trong trường hợp thiết bị không thể sửa chữa được, chúng tôi sẽ tư vấn cho bạn các giải pháp thay thế và không tính phí kiểm tra.",
    },
  ];

  const repairSteps = [
    {
      number: 1,
      title: "Tiếp nhận và kiểm tra",
      description:
        "Kỹ thuật viên tiếp nhận thiết bị và tiến hành kiểm tra, chẩn đoán lỗi ban đầu để xác định nguyên nhân.",
    },
    {
      number: 2,
      title: "Báo giá và tư vấn",
      description:
        "Sau khi xác định lỗi, chúng tôi sẽ báo giá chi tiết và tư vấn phương án sửa chữa tối ưu nhất cho khách hàng.",
    },
    {
      number: 3,
      title: "Tiến hành sửa chữa",
      description:
        "Sau khi khách hàng đồng ý, kỹ thuật viên sẽ tiến hành sửa chữa, thay thế linh kiện theo quy trình chuyên nghiệp.",
    },
    {
      number: 4,
      title: "Kiểm tra chất lượng",
      description:
        "Sau khi sửa chữa, thiết bị sẽ được kiểm tra kỹ lưỡng để đảm bảo hoạt động tốt và đáp ứng yêu cầu của khách hàng.",
    },
    {
      number: 5,
      title: "Bàn giao và hướng dẫn",
      description:
        "Bàn giao thiết bị cho khách hàng, hướng dẫn sử dụng và cung cấp thông tin bảo hành, bảo dưỡng.",
    },
    {
      number: 6,
      title: "Hỗ trợ sau bán hàng",
      description:
        "Chúng tôi luôn sẵn sàng hỗ trợ khách hàng sau khi sửa chữa với dịch vụ bảo hành và tư vấn kỹ thuật.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-techfix-purple to-techfix-purpleLight relative overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center min-h-[500px]">
            {/* Left Content */}
            <div className="text-white px-8 py-16 max-w-xl">
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Dịch vụ sửa chữa điện tử chuyên nghiệp
              </h1>
              <p className="text-lg mb-8 opacity-90">
                Chúng tôi cung cấp dịch vụ sửa chữa nhanh chóng, uy tín với đội
                ngũ kỹ thuật viên giàu kinh nghiệm và trang thiết bị hiện đại.
              </p>
              <div className="flex gap-4">
                <Button
                  asChild
                  className="bg-white hover:bg-gray-100 text-base font-medium rounded-md px-6 py-2"
                >
                  <Link to="/schedule">Đặt lịch ngay</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 text-base font-medium rounded-md px-6 py-2"
                >
                  <Link to="/services">Xem dịch vụ</Link>
                </Button>
              </div>
            </div>

            {/* Right Content - Screenshot */}
            <div className="relative hidden md:block px-8 py-16">
              <div className="relative">
                <img
                  src="/images/testimonials-screenshot.png"
                  alt="Khách hàng nói gì về chúng tôi"
                  className="rounded-lg shadow-xl w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-techfix-purple/20 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 120"
            className="w-full"
          >
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Phone Services */}
        <ServiceCategory title="Sửa chữa điện thoại">
          <ServiceCard
            title="Thay màn hình điện thoại"
            description="Dịch vụ thay màn hình chính hãng cho các dòng điện thoại iPhone, Samsung, Xiaomi, Oppo."
            price="Từ 800.000 VND"
            features={[
              "Linh kiện chính hãng 100%",
              "Bảo hành 12 tháng",
              "Thời gian sửa chữa nhanh chóng",
              "Kiểm tra miễn phí",
            ]}
          />
          <ServiceCard
            title="Thay pin điện thoại"
            description="Dịch vụ thay pin chính hãng, giúp kéo dài thời lượng sử dụng và đảm bảo an toàn cho thiết bị."
            price="Từ 350.000 VND"
            features={[
              "Pin chính hãng, dung lượng chuẩn",
              "Bảo hành 12 tháng",
              "Thay pin lấy ngay",
              "Kiểm tra pin miễn phí",
            ]}
          />
          <ServiceCard
            title="Sửa lỗi phần mềm"
            description="Dịch vụ khắc phục các lỗi phần mềm, cài đặt hệ điều hành, khôi phục dữ liệu và tối ưu hiệu suất."
            price="Từ 200.000 VND"
            features={[
              "Sửa lỗi hệ điều hành",
              "Khôi phục dữ liệu",
              "Cài đặt ứng dụng",
              "Tối ưu hiệu suất",
            ]}
          />
        </ServiceCategory>

        {/* Laptop Services */}
        <ServiceCategory title="Sửa chữa laptop">
          <ServiceCard
            title="Sửa chữa mainboard"
            description="Dịch vụ sửa chữa, thay thế mainboard laptop các loại với linh kiện chính hãng và kỹ thuật chuyên sâu."
            price="Từ 500.000 VND"
            features={[
              "Sửa chữa mạch điện",
              "Thay thế IC nguồn",
              "Sửa lỗi không lên nguồn",
              "Bảo hành 6 tháng",
            ]}
          />
          <ServiceCard
            title="Nâng cấp phần cứng"
            description="Dịch vụ nâng cấp RAM, ổ cứng SSD, card đồ họa và các linh kiện khác để tăng hiệu suất laptop."
            price="Từ 300.000 VND"
            features={[
              "Nâng cấp RAM",
              "Thay ổ cứng SSD",
              "Nâng cấp card đồ họa",
              "Tư vấn cấu hình phù hợp",
            ]}
          />
          <ServiceCard
            title="Vệ sinh laptop"
            description="Dịch vụ vệ sinh laptop chuyên nghiệp, giúp máy hoạt động mát mẻ, ổn định và kéo dài tuổi thọ."
            price="Từ 250.000 VND"
            features={[
              "Vệ sinh bàn phím, màn hình",
              "Vệ sinh quạt tản nhiệt",
              "Thay keo tản nhiệt",
              "Kiểm tra tổng thể",
            ]}
          />
        </ServiceCategory>

        {/* Repair Process */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-center mb-12">
            Quy trình sửa chữa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {repairSteps.map((step) => (
              <RepairStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-center mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible>
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default Services;
