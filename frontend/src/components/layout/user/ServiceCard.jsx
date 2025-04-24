import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceFeature from "./ServiceFeature";

const ServiceCard = ({
  title,
  description,
  price,
  features,
  image,
  icon,
  link,
}) => {
  if (icon && link) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 h-full flex flex-col">
        <div className="mb-4 text-techmate-purple">{icon}</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 text-sm flex-grow">{description}</p>
        <Button
          className="bg-techmate-purple hover:bg-techmate-purpleDark w-full"
          asChild
        >
          <Link to={link}>Xem thêm</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      {image && (
        <div className="h-48 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 text-sm">{description}</p>
        {price && (
          <div className="mb-4">
            <div className="text-techmate-purple font-medium text-lg">
              {price}
            </div>
          </div>
        )}
        {features && features.length > 0 && (
          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <ServiceFeature key={index} text={feature} />
            ))}
          </div>
        )}
        <Button
          className="w-full bg-techmate-purple hover:bg-techmate-purpleDark"
          asChild
        >
          <Link to="/schedule">Đặt lịch ngay</Link>
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;
