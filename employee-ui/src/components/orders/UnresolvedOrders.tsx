import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { ArrowLeft, Truck, CheckCircle2, AlertCircle } from "lucide-react";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
}

// Mock order data (in a real app, this would come from an API)
const getOrderDetails = (orderId: string): Order | undefined => {
  const orders: Order[] = [
    {
      id: "ORD-1001",
      customerId: "C1001",
      customerName: "Sarah Johnson",
      customerEmail: "sarah.johnson@example.com",
      customerPhone: "+1 (555) 123-4567",
      items: [
        { id: "ITEM1", name: "Premium Headphones", quantity: 1, price: 79.99 },
        { id: "ITEM2", name: "Phone Case (Black)", quantity: 1, price: 19.99 },
        { id: "ITEM3", name: "Screen Protector", quantity: 1, price: 12.99 },
      ],
      total: 129.99,
      date: "2025-05-04",
      status: "pending",
      shippingAddress: {
        street: "123 Main St",
        city: "San Francisco",
        state: "CA",
        zipCode: "94105",
        country: "USA",
      },
      paymentMethod: "Credit Card (ending in 4567)",
    },
    {
      id: "ORD-1005",
      customerId: "C1007",
      customerName: "Lisa Chen",
      customerEmail: "lisa.chen@example.com",
      customerPhone: "+1 (555) 789-0123",
      items: [
        { id: "ITEM7", name: "Wireless Keyboard", quantity: 1, price: 59.99 },
        { id: "ITEM8", name: "Wireless Mouse", quantity: 1, price: 39.99 },
        { id: "ITEM9", name: "USB-C Hub", quantity: 1, price: 49.99 },
        { id: "ITEM10", name: "Laptop Stand", quantity: 1, price: 29.99 },
        { id: "ITEM11", name: "Desk Organizer", quantity: 1, price: 19.99 },
      ],
      total: 189.75,
      date: "2025-05-01",
      status: "pending",
      shippingAddress: {
        street: "456 Tech Blvd",
        city: "San Jose",
        state: "CA",
        zipCode: "95123",
        country: "USA",
      },
      paymentMethod: "PayPal",
    },
  ];

  return orders.find((order) => order.id === orderId);
};

const OrderDetails = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | undefined>(
    getOrderDetails(orderId as string)
  );
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  const handleOrderConfirmation = () => {
    if (order) {
      // Update order status
      setOrder({ ...order, status: "confirmed" });
      toast.success("Order confirmed successfully!");
      setConfirmationOpen(false);
    }
  };

  if (!order) {
    return (
      <div className="p-6 bg-slate-50 h-full flex flex-col items-center justify-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Order Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The order you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate("/orders")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Button>
      </div>
    );
  }

  const StatusBadge = ({ status }: { status: Order["status"] }) => {
    const getStatusStyles = () => {
      switch (status) {
        case "pending":
          return "border-yellow-500 text-yellow-500";
        case "confirmed":
          return "border-blue-500 text-blue-500";
        case "shipped":
          return "border-purple-500 text-purple-500";
        case "delivered":
          return "border-green-500 text-green-500";
        case "cancelled":
          return "border-red-500 text-red-500";
        default:
          return "border-gray-500 text-gray-500";
      }
    };

    return (
      <Badge variant="outline" className={getStatusStyles()}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="p-6 bg-slate-50 h-full space-y-6">
      <div className="flex items-center justify-between">
        <Button onClick={() => navigate("/")} variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Button>

        {order.status === "pending" && (
          <Drawer open={confirmationOpen} onOpenChange={setConfirmationOpen}>
            <DrawerTrigger asChild>
              <Button>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Confirm Order
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Confirm Order</DrawerTitle>
                <DrawerDescription>
                  You are about to confirm order {order.id} for{" "}
                  {order.customerName}. This will update the order status.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter className="pt-2">
                <Button onClick={handleOrderConfirmation}>Confirm Order</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        )}

        {order.status === "confirmed" && (
          <Button>
            <Truck className="h-4 w-4 mr-2" />
            Mark as Shipped
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Order {order.id}</span>
              <StatusBadge status={order.status} />
            </CardTitle>
            <CardDescription>Placed on {order.date}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  Customer Information
                </h3>
                <p className="font-medium">{order.customerName}</p>
                <p className="text-sm">{order.customerEmail}</p>
                <p className="text-sm">{order.customerPhone}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  Shipping Address
                </h3>
                <p className="text-sm">{order.shippingAddress.street}</p>
                <p className="text-sm">
                  {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                  {order.shippingAddress.zipCode}
                </p>
                <p className="text-sm">{order.shippingAddress.country}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  Payment Method
                </h3>
                <p className="text-sm">{order.paymentMethod}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
            <CardDescription>
              {order.items.length} items in this order
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between pb-3 border-b last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">${item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </CardContent>
          <Separator />
          <CardFooter className="flex justify-between pt-6">
            <p className="font-medium">Total</p>
            <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default OrderDetails;
