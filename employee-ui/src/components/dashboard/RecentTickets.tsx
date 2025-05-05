
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Ticket {
  id: string;
  customer: string;
  subject: string;
  status: "new" | "active" | "pending" | "resolved";
  time: string;
  priority: "low" | "medium" | "high";
}

const tickets: Ticket[] = [
  {
    id: "TKT-5678",
    customer: "Sarah Johnson",
    subject: "Cannot access account after password reset",
    status: "new",
    time: "10m ago",
    priority: "high"
  },
  {
    id: "TKT-5677",
    customer: "Thomas Lee",
    subject: "Question about product features",
    status: "active",
    time: "45m ago",
    priority: "medium"
  },
  {
    id: "TKT-5676",
    customer: "Emma Wilson",
    subject: "Requesting a refund for order #4532",
    status: "pending",
    time: "2h ago",
    priority: "medium"
  },
  {
    id: "TKT-5675",
    customer: "Michael Brown",
    subject: "Issues with linking payment method",
    status: "active",
    time: "3h ago",
    priority: "low"
  },
  {
    id: "TKT-5674",
    customer: "Jane Smith",
    subject: "Product delivery delay",
    status: "resolved",
    time: "5h ago",
    priority: "high"
  }
];

const StatusBadge = ({ status }: { status: Ticket["status"] }) => {
  return (
    <Badge 
      className={cn(
        "text-xs capitalize",
        status === "new" && "bg-blue-500 hover:bg-blue-600",
        status === "active" && "bg-amber-500 hover:bg-amber-600",
        status === "pending" && "bg-purple-500 hover:bg-purple-600",
        status === "resolved" && "bg-green-500 hover:bg-green-600",
      )}
    >
      {status}
    </Badge>
  );
};

const PriorityIndicator = ({ priority }: { priority: Ticket["priority"] }) => {
  return (
    <span className="flex items-center">
      <span 
        className={cn(
          "w-2 h-2 rounded-full mr-1",
          priority === "low" && "bg-green-500",
          priority === "medium" && "bg-amber-500",
          priority === "high" && "bg-red-500",
        )}
      />
      <span className="text-xs capitalize text-muted-foreground">{priority}</span>
    </span>
  );
};

const RecentTickets = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Tickets</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="px-4 py-2 text-left font-medium">ID</th>
                <th className="px-4 py-2 text-left font-medium">Customer</th>
                <th className="px-4 py-2 text-left font-medium">Subject</th>
                <th className="px-4 py-2 text-left font-medium">Status</th>
                <th className="px-4 py-2 text-left font-medium">Priority</th>
                <th className="px-4 py-2 text-right font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr 
                  key={ticket.id} 
                  className="border-b last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3 text-xs text-muted-foreground">{ticket.id}</td>
                  <td className="px-4 py-3 font-medium text-sm">{ticket.customer}</td>
                  <td className="px-4 py-3 text-sm">{ticket.subject}</td>
                  <td className="px-4 py-3"><StatusBadge status={ticket.status} /></td>
                  <td className="px-4 py-3"><PriorityIndicator priority={ticket.priority} /></td>
                  <td className="px-4 py-3 text-right text-xs text-muted-foreground">{ticket.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentTickets;
