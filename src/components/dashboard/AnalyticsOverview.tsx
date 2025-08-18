import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  LineChart,
  PieChart,
  Activity,
  Users,
  Package,
  Ticket,
  TrendingUp,
  DollarSign,
} from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  trend?: number;
}

const KPICard = ({
  title,
  value,
  description,
  icon,
  trend = 0,
}: KPICardProps) => {
  return (
    <Card className="bg-white">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          {trend > 0 ? (
            <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
          ) : trend < 0 ? (
            <TrendingUp className="mr-1 h-3 w-3 text-red-500 rotate-180" />
          ) : null}
          <span
            className={
              trend > 0 ? "text-green-500" : trend < 0 ? "text-red-500" : ""
            }
          >
            {trend > 0 ? "+" : ""}
            {trend}%
          </span>
          <span className="ml-1">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
};

const AnalyticsOverview = () => {
  // Mock data for demonstration
  const kpiData = [
    {
      title: "Total Customers",
      value: "3,247",
      description: "from last month",
      icon: <Users className="h-4 w-4" />,
      trend: 15,
    },
    {
      title: "Active Subscriptions",
      value: "2,891",
      description: "from last month",
      icon: <Package className="h-4 w-4" />,
      trend: 12,
    },
    {
      title: "Monthly Revenue",
      value: "$67,842",
      description: "from last month",
      icon: <DollarSign className="h-4 w-4" />,
      trend: 18,
    },
    {
      title: "Support Tickets",
      value: "89",
      description: "open tickets",
      icon: <Ticket className="h-4 w-4" />,
      trend: -8,
    },
  ];

  return (
    <div className="space-y-6 p-6 bg-background">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => (
          <KPICard
            key={index}
            title={kpi.title}
            value={kpi.value}
            description={kpi.description}
            icon={kpi.icon}
            trend={kpi.trend}
          />
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="conversions">Conversions</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-2 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChart className="mr-2 h-4 w-4" />
                  Revenue Growth
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                {/* Placeholder for chart */}
                <div className="flex h-full items-center justify-center rounded-md border border-dashed">
                  <div className="flex flex-col items-center text-center">
                    <Activity className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Revenue growth chart visualization would appear here
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="mr-2 h-4 w-4" />
                  Customer Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                {/* Placeholder for chart */}
                <div className="flex h-full items-center justify-center rounded-md border border-dashed">
                  <div className="flex flex-col items-center text-center">
                    <PieChart className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Customer distribution by plan type
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversions" className="space-y-4">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="mr-2 h-4 w-4" />
                Conversion Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              {/* Placeholder for chart */}
              <div className="flex h-full items-center justify-center rounded-md border border-dashed">
                <div className="flex flex-col items-center text-center">
                  <BarChart className="h-10 w-10 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Conversion funnel from prospect to customer
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChart className="mr-2 h-4 w-4" />
                  Subscription Growth
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                {/* Placeholder for chart */}
                <div className="flex h-full items-center justify-center rounded-md border border-dashed">
                  <div className="flex flex-col items-center text-center">
                    <LineChart className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Subscription growth over time
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="mr-2 h-4 w-4" />
                  Plan Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                {/* Placeholder for chart */}
                <div className="flex h-full items-center justify-center rounded-md border border-dashed">
                  <div className="flex flex-col items-center text-center">
                    <PieChart className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Distribution of customers across different plans
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsOverview;
