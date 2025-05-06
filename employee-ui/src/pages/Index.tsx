import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Dashboard from "./Dashboard";
import Conversations from "@/components/conversations/Conversations";
import Customers from "@/components/customers/Customers";
import Calls from "@/components/calls/Calls";
import Orders from "@/components/orders/Order";

const Index = () => {
  const [activeItem, setActiveItem] = useState("dashboard");

  const getTitle = () => {
    switch (activeItem) {
      case "dashboard":
        return "Dashboard";
      case "unresolved-orders":
        return "Unresolved Orders";
      case "customers":
        return "Customers";
      case "conversations":
        return "Conversations";
      case "calls":
        return "Calls";
      case "emails":
        return "Emails";
      case "analytics":
        return "Analytics";
      case "settings":
        return "Settings";
      case "help":
        return "Help & Support";
      default:
        return "Dashboard";
    }
  };

  const renderContent = () => {
    switch (activeItem) {
      case "dashboard":
        return <Dashboard />;
      case "unresolved-orders":
        return <Orders />;
      case "customers":
        return <Customers />;
      case "conversations":
        return <Conversations />;
      case "calls":
        return <Calls />;
      case "emails":
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Email management coming soon
          </div>
        );
      case "analytics":
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Analytics dashboard coming soon
          </div>
        );
      case "settings":
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Settings panel coming soon
          </div>
        );
      case "help":
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Help documentation coming soon
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getTitle()} />
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
