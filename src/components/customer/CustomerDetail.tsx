import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  CalendarIcon,
  Edit2Icon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SaveIcon,
  TrashIcon,
  UserIcon,
  BuildingIcon,
  NetworkIcon,
  GaugeIcon,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CustomerDetailProps {
  customerId?: string;
}

const CustomerDetail = ({ customerId = "1234" }: CustomerDetailProps) => {
  const [isEditing, setIsEditing] = useState(false);

  // Format currency input
  const formatCurrency = (value: string) => {
    // Remove all non-numeric characters except dots
    const numericValue = value.replace(/[^0-9]/g, "");

    if (!numericValue) return "";

    // Add thousand separators with dots
    const formatted = numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `Rp ${formatted}`;
  };

  const handleCurrencyInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value);
    e.target.value = formatted;
  };

  // Mock customer data
  const customer = {
    id: customerId,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+62 812 3456 7890",
    address: "Jl. Sudirman No. 123, Jakarta Pusat",
    joinDate: "2023-05-15",
    status: "Active",
    notes: "Premium customer with multiple subscriptions.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
    popMetroName: "Jakarta Metro",
    backboneName: "Fiber Backbone JKT-01",
    subscriptionCapacity: "100 Mbps",
    companyName: "PT. Digital Solutions Indonesia",
    companyPicName: "Sarah Johnson",
    companyPicPhone: "+62 812 9876 5432",
    companyPicEmail: "sarah.johnson@digitalsolutions.co.id",
    technicalPicName: "Ahmad Rizki",
    technicalPicPhone: "+62 813 1234 5678",
    technicalPicEmail: "ahmad.rizki@digitalsolutions.co.id",
  };

  // Mock subscriptions data
  const subscriptions = [
    {
      id: "1",
      plan: "Home Fiber 50 Mbps",
      startDate: "2023-05-15",
      endDate: "2024-05-15",
      status: "Active",
      price: "Rp 350.000",
    },
    {
      id: "2",
      plan: "TV Streaming Package",
      startDate: "2023-06-10",
      endDate: "2024-06-10",
      status: "Active",
      price: "Rp 150.000",
    },
    {
      id: "3",
      plan: "Cloud Storage 100GB",
      startDate: "2023-07-01",
      endDate: "2023-12-31",
      status: "Expired",
      price: "Rp 75.000",
    },
  ];

  // Mock invoices data
  const invoices = [
    {
      id: "INV-001",
      date: "2023-05-15",
      dueDate: "2023-05-30",
      amount: "Rp 500.000",
      status: "Paid",
    },
    {
      id: "INV-002",
      date: "2023-06-15",
      dueDate: "2023-06-30",
      amount: "Rp 500.000",
      status: "Paid",
    },
    {
      id: "INV-003",
      date: "2023-07-15",
      dueDate: "2023-07-30",
      amount: "Rp 500.000",
      status: "Paid",
    },
    {
      id: "INV-004",
      date: "2023-08-15",
      dueDate: "2023-08-30",
      amount: "Rp 500.000",
      status: "Unpaid",
    },
  ];

  // Mock support tickets data
  const supportTickets = [
    {
      id: "TKT-001",
      date: "2023-06-20",
      issue: "Connection Outage",
      status: "Resolved",
      assignedTo: "Tech Support",
    },
    {
      id: "TKT-002",
      date: "2023-07-15",
      issue: "Billing Inquiry",
      status: "Closed",
      assignedTo: "Billing Dept",
    },
    {
      id: "TKT-003",
      date: "2023-08-10",
      issue: "Speed Issues",
      status: "In Progress",
      assignedTo: "Network Team",
    },
  ];

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would save the customer data
  };

  // Render table for subscriptions
  const renderSubscriptionsTable = () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Plan</TableHead>
          <TableHead>Start Date</TableHead>
          <TableHead>End Date</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map((subscription) => (
          <TableRow key={subscription.id}>
            <TableCell>{subscription.plan}</TableCell>
            <TableCell>{subscription.startDate}</TableCell>
            <TableCell>{subscription.endDate}</TableCell>
            <TableCell>{subscription.price}</TableCell>
            <TableCell>
              <Badge
                variant={
                  subscription.status === "Active" ? "default" : "destructive"
                }
              >
                {subscription.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  // Render table for invoices
  const renderInvoicesTable = () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice ID</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Due Date</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.date}</TableCell>
            <TableCell>{invoice.dueDate}</TableCell>
            <TableCell>{invoice.amount}</TableCell>
            <TableCell>
              <Badge
                variant={invoice.status === "Paid" ? "default" : "destructive"}
              >
                {invoice.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  // Render table for support tickets
  const renderSupportTicketsTable = () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Ticket ID</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Issue</TableHead>
          <TableHead>Assigned To</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {supportTickets.map((ticket) => {
          let variant = "default";
          if (ticket.status === "In Progress") variant = "secondary";
          if (ticket.status === "Resolved" || ticket.status === "Closed")
            variant = "outline";

          return (
            <TableRow key={ticket.id}>
              <TableCell>{ticket.id}</TableCell>
              <TableCell>{ticket.date}</TableCell>
              <TableCell>{ticket.issue}</TableCell>
              <TableCell>{ticket.assignedTo}</TableCell>
              <TableCell>
                <Badge variant={variant}>{ticket.status}</Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );

  return (
    <TooltipProvider>
      <div className="bg-background p-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-primary/10">
              <AvatarImage src={customer.avatar} alt={customer.name} />
              <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">{customer.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon size={16} />
                <span>Customer ID: {customer.id}</span>
              </div>
            </div>
          </div>
          <Badge
            className="text-sm"
            variant={customer.status === "Active" ? "default" : "destructive"}
          >
            {customer.status}
          </Badge>
        </div>

        <Tabs defaultValue="information" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="information">Information</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="support">Support History</TabsTrigger>
          </TabsList>

          <TabsContent value="information">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Customer Information</CardTitle>
                  <CardDescription>
                    View and edit customer details
                  </CardDescription>
                </div>
                {!isEditing ? (
                  <Button variant="outline" size="sm" onClick={handleEdit}>
                    <Edit2Icon className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                ) : (
                  <Button variant="default" size="sm" onClick={handleSave}>
                    <SaveIcon className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Personal Information
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        defaultValue={customer.name}
                        readOnly={!isEditing}
                        className={!isEditing ? "bg-muted" : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="flex items-center">
                        <MailIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          defaultValue={customer.email}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex items-center">
                        <PhoneIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          defaultValue={customer.phone}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <div className="flex items-start">
                        <MapPinIcon className="mr-2 h-4 w-4 mt-2 text-muted-foreground" />
                        <Textarea
                          id="address"
                          defaultValue={customer.address}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="joinDate">Join Date</Label>
                      <div className="flex items-center">
                        <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="joinDate"
                          type="date"
                          defaultValue={customer.joinDate}
                          readOnly={!isEditing || true}
                          className="bg-muted"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Company Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Company Information
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <div className="flex items-center">
                        <BuildingIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="companyName"
                          defaultValue={customer.companyName}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyPicName">Company PIC Name</Label>
                      <Input
                        id="companyPicName"
                        defaultValue={customer.companyPicName}
                        readOnly={!isEditing}
                        className={!isEditing ? "bg-muted" : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyPicPhone">Company PIC Phone</Label>
                      <div className="flex items-center">
                        <PhoneIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="companyPicPhone"
                          defaultValue={customer.companyPicPhone}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyPicEmail">Company PIC Email</Label>
                      <div className="flex items-center">
                        <MailIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="companyPicEmail"
                          type="email"
                          defaultValue={customer.companyPicEmail}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="technicalPicName">
                        Technical PIC Name
                      </Label>
                      <Input
                        id="technicalPicName"
                        defaultValue={customer.technicalPicName}
                        readOnly={!isEditing}
                        className={!isEditing ? "bg-muted" : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="technicalPicPhone">
                        Technical PIC Phone
                      </Label>
                      <div className="flex items-center">
                        <PhoneIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="technicalPicPhone"
                          defaultValue={customer.technicalPicPhone}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="technicalPicEmail">
                        Technical PIC Email
                      </Label>
                      <div className="flex items-center">
                        <MailIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="technicalPicEmail"
                          type="email"
                          defaultValue={customer.technicalPicEmail}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Network Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Network Information
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="popMetroName">PoP/Metro Name</Label>
                      <div className="flex items-center">
                        <NetworkIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="popMetroName"
                          defaultValue={customer.popMetroName}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="backboneName">
                        Backbone/Network Name
                      </Label>
                      <div className="flex items-center">
                        <NetworkIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="backboneName"
                          defaultValue={customer.backboneName}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subscriptionCapacity">
                        Subscription Capacity
                      </Label>
                      <div className="flex items-center">
                        <GaugeIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="subscriptionCapacity"
                          defaultValue={customer.subscriptionCapacity}
                          readOnly={!isEditing}
                          className={!isEditing ? "bg-muted" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        defaultValue={customer.notes}
                        readOnly={!isEditing}
                        className={!isEditing ? "bg-muted" : ""}
                        rows={6}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()}
                </div>
                {isEditing && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setIsEditing(false)}
                  >
                    <TrashIcon className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                )}
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="subscriptions">
            <Card>
              <CardHeader>
                <CardTitle>Subscriptions</CardTitle>
                <CardDescription>Manage customer subscriptions</CardDescription>
              </CardHeader>
              <CardContent>{renderSubscriptionsTable()}</CardContent>
              <CardFooter>
                <Button>Add Subscription</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle>Invoices</CardTitle>
                <CardDescription>
                  View and manage customer invoices
                </CardDescription>
              </CardHeader>
              <CardContent>{renderInvoicesTable()}</CardContent>
              <CardFooter>
                <Button>Generate Invoice</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle>Support History</CardTitle>
                <CardDescription>View customer support tickets</CardDescription>
              </CardHeader>
              <CardContent>{renderSupportTicketsTable()}</CardContent>
              <CardFooter>
                <Button>Create Support Ticket</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  );
};

export default CustomerDetail;
