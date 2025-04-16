import { ArrowDown, ArrowUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { BarChart, Bar, Cell } from "recharts";

const stats = [
  {
    amount: "4,42,236",
    change: "+59.3%",
    isPositive: true,
    extra: "35,000",
    description: "You made an extra 35,000 this year",
  },
  {
    amount: "78,250",
    change: "+70.5%",
    isPositive: true,
    extra: "8,900",
    description: "You made an extra 8,900 this year",
  },
  {
    amount: "18,800",
    change: "+27.4%",
    isPositive: false,
    extra: "1,943",
    description: "You made an extra 1,943 this year",
  },
  {
    amount: "35,078",
    change: "+27.4%",
    isPositive: false,
    extra: "20,395",
    description: "You made an extra 20,395 this year",
  },
];

const areaChartData = [
  { month: "Jan", value1: 100, value2: 80 },
  { month: "Feb", value1: 60, value2: 90 },
  { month: "Mar", value1: 140, value2: 100 },
  { month: "Apr", value1: 40, value2: 60 },
  { month: "May", value1: 60, value2: 80 },
  { month: "Jun", value1: 80, value2: 100 },
  { month: "Jul", value1: 30, value2: 110 },
  { month: "Aug", value1: 70, value2: 90 },
  { month: "Sep", value1: 60, value2: 110 },
  { month: "Oct", value1: 100, value2: 80 },
  { month: "Nov", value1: 60, value2: 50 },
  { month: "Dec", value1: 40, value2: 70 },
];

const barChartData = [
  { name: "Mo", value: 90 },
  { name: "Tu", value: 120 },
  { name: "We", value: 85 },
  { name: "Th", value: 55 },
  { name: "Fr", value: 80 },
  { name: "Sa", value: 70 },
  { name: "Su", value: 100 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-2xl font-bold">{stat.amount}</p>
                  <div className="flex items-center mt-1">
                    <span
                      className={`text-sm font-medium ${
                        stat.isPositive ? "text-green-500" : "text-amber-500"
                      } flex items-center`}
                    >
                      {stat.change}
                      {stat.isPositive ? (
                        <ArrowUp className="w-3 h-3 ml-1" />
                      ) : (
                        <ArrowDown className="w-3 h-3 ml-1" />
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-500">
                You made an extra{" "}
                <span className="text-blue-500">{stat.extra}</span> this year
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium">Unique Visitor</h3>
              <Tabs defaultValue="month">
                <TabsList>
                  <TabsTrigger value="month">Month</TabsTrigger>
                  <TabsTrigger value="week">Week</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={areaChartData}
                  margin={{
                    top: 5,
                    right: 10,
                    left: -10,
                    bottom: 0,
                  }}
                >
                  <defs>
                    <linearGradient
                      id="colorValue1"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1A73E8" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorValue2"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#B0C4DE" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#B0C4DE" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <CartesianGrid
                    vertical={false}
                    stroke="#DDD"
                    strokeDasharray="3 3"
                  />
                  <Area
                    type="monotone"
                    dataKey="value1"
                    stroke="#1A73E8"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue1)"
                  />
                  <Area
                    type="monotone"
                    dataKey="value2"
                    stroke="#B0C4DE"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue2)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium">Income Overview</h3>
            </div>

            <div className="mb-4">
              <h4 className="text-sm text-gray-500 mb-1">
                This Week Statistics
              </h4>
              <p className="text-3xl font-bold">$7,650</p>
            </div>

            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 5,
                  }}
                >
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {barChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="#4ECDC4" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
