
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Users, Clock, CheckCircle } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  description?: string;
  trend?: {
    value: string;
    positive: boolean;
  };
}

const StatCard = ({ title, value, icon: Icon, description, trend }: StatCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        {trend && (
          <div className="flex items-center mt-1">
            <span className={`text-xs ${trend.positive ? 'text-green-500' : 'text-red-500'}`}>
              {trend.value} {trend.positive ? '↑' : '↓'}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const Statistics = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Active Tickets"
        value="28"
        icon={MessageCircle}
        description="Total open cases"
        trend={{ value: "12%", positive: false }}
      />
      <StatCard
        title="New Customers"
        value="14"
        icon={Users}
        description="Last 7 days"
        trend={{ value: "8%", positive: true }}
      />
      <StatCard
        title="Avg. Response Time"
        value="1.8h"
        icon={Clock}
        description="Last 24 hours"
        trend={{ value: "14%", positive: true }}
      />
      <StatCard
        title="Resolved Tickets"
        value="64"
        icon={CheckCircle}
        description="Last 7 days"
        trend={{ value: "6%", positive: true }}
      />
    </div>
  );
};

export default Statistics;
