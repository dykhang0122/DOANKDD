
import Statistics from "@/components/dashboard/Statistics";
import RecentTickets from "@/components/dashboard/RecentTickets";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <Statistics />
      <RecentTickets />
    </div>
  );
};

export default Dashboard;
