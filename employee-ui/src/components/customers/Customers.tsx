import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Plus, Filter } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "active" | "inactive" | "new";
  tickets: number;
  lastContact: string;
}

const customers: Customer[] = [
  {
    id: "C1001",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 123-4567",
    status: "active",
    tickets: 2,
    lastContact: "Today",
  },
  {
    id: "C1002",
    name: "Thomas Lee",
    email: "thomas.lee@example.com",
    phone: "+1 (555) 234-5678",
    status: "active",
    tickets: 1,
    lastContact: "Yesterday",
  },
  {
    id: "C1003",
    name: "Emma Wilson",
    email: "emma.wilson@example.com",
    phone: "+1 (555) 345-6789",
    status: "active",
    tickets: 3,
    lastContact: "Yesterday",
  },
  {
    id: "C1004",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    phone: "+1 (555) 456-7890",
    status: "inactive",
    tickets: 0,
    lastContact: "Last week",
  },
  {
    id: "C1005",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+1 (555) 567-8901",
    status: "new",
    tickets: 1,
    lastContact: "Today",
  },
];

const StatusBadge = ({ status }: { status: Customer["status"] }) => {
  return (
    <Badge
      variant="outline"
      className={
        status === "active"
          ? "border-green-500 text-green-500"
          : status === "inactive"
          ? "border-gray-500 text-gray-500"
          : "border-blue-500 text-blue-500"
      }
    >
      {status}
    </Badge>
  );
};

const Customers = () => {
  return (
    <Card className="flex-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Customer Directory</CardTitle>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search customers..."
              className="pl-8 h-9 w-[250px]"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Customer
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="px-4 py-2 text-left font-medium">ID</th>
                <th className="px-4 py-2 text-left font-medium">Customer</th>
                <th className="px-4 py-2 text-left font-medium">Email</th>
                <th className="px-4 py-2 text-left font-medium">Phone</th>
                <th className="px-4 py-2 text-left font-medium">Status</th>
                <th className="px-4 py-2 text-left font-medium">
                  Open Tickets
                </th>
                <th className="px-4 py-2 text-left font-medium">
                  Last Contact
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {customer.id}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {customer.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">
                        {customer.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{customer.email}</td>
                  <td className="px-4 py-3 text-sm">{customer.phone}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={customer.status} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {customer.tickets > 0 ? (
                      <Badge variant="default">{customer.tickets}</Badge>
                    ) : (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">{customer.lastContact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default Customers;
