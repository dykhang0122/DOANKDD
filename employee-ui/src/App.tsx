import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeLayout from "@/components/EmployeeLayout";
import NotFound from "./pages/NotFound";
import RequireEmployee from "./components/RequireEmployee";
import Login from "./pages/Login";
import UnresolvedOrders from "./components/orders/UnresolvedOrders";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Route yêu cầu login */}
          <Route path="/login" element={<Login />} />
          {/* Route yêu cầu login + role là nhân viên */}
          <Route
            path="/"
            element={
              <RequireEmployee>
                <EmployeeLayout />
              </RequireEmployee>
            }
          />

          <Route path="/orders/:orderId" element={<UnresolvedOrders />} />

          {/* Route mặc định khi không khớp */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
