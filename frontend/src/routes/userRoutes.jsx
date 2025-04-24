import Index from "@/pages/user/Index";
import UserServiceList from "@/pages/user/UserServiceList";
import OrderTracking from "@/pages/user/OrderTracking";
import AboutUs from "@/pages/user/AboutUs";

export const userRoutes = [
  { path: "", element: <Index /> },
  { path: "services", element: <UserServiceList /> },
  { path: "orders", element: <OrderTracking /> },
  { path: "about", element: <AboutUs /> },
];
