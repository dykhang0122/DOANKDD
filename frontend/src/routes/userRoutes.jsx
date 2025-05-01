import Index from "@/pages/user/Index";
import Services from "@/pages/user/Services";
import Booking from "@/pages/user/Booking";
import LookUp from "@/pages/user/LookUp";
import AboutUs from "@/pages/user/AboutUs";
import Login from "@/pages/user/Login";
import Register from "@/pages/user/Register";
import SidebarUser from "@/pages/user/ProfileUser";

export const userRoutes = [
  { path: "", element: <Index /> },
  { path: "services", element: <Services /> },
  { path: "booking", element: <Booking /> },
  { path: "lookup", element: <LookUp /> },
  { path: "about", element: <AboutUs /> },
  { path: "login", element: <Login /> },
  { path: "register", element: <Register /> },
  { path: "profile", element: <SidebarUser /> },
];
