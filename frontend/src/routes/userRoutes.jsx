import Index from "@/pages/user/Index";
import Services from "@/pages/user/Services";
import Schedule from "@/pages/user/Schedule";
// import OrderTracking from "@/pages/user/OrderTracking";
import AboutUs from "@/pages/user/AboutUs";
import Login from "@/pages/user/Login";
import Register from "@/pages/user/Register";
import SidebarUser from "@/pages/user/ProfileUser";

export const userRoutes = [
  { path: "", element: <Index /> },
  { path: "services", element: <Services /> },
  { path: "schedule", element: <Schedule /> },
  // { path: "orders", element: <OrderTracking /> },
  { path: "about", element: <AboutUs /> },
  { path: "login", element: <Login /> },
  { path: "register", element: <Register /> },
  { path: "profile", element: <SidebarUser /> },
];
