import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Search,
  ChevronDown,
  MoreHorizontal,
  Filter,
  Download,
  Trash,
  Edit,
  Eye,
  Plus,
} from "lucide-react";

interface Column {
  id: string;
  header: string;
  accessorKey: string;
  cell?: (value: any) => React.ReactNode;
}

interface DataTableProps {
  data?: any[];
  columns?: Column[];
  title?: string;
  description?: string;
  onRowClick?: (row: any) => void;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  onView?: (row: any) => void;
  onAdd?: (data: any) => void;
}

const DataTable = ({
  data = [],
  columns = [],
  title = "Data Table",
  description = "A list of items with filtering, sorting, and pagination.",
  onRowClick,
  onEdit,
  onDelete,
  onView,
  onAdd,
}: DataTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  const itemsPerPage = 10;

  // Sample data if none provided
  const sampleData = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+1-555-0101",
      status: "Active",
      plan: "Premium",
      amount: "Rp 450.000",
      joinDate: "2024-01-15",
      address: "123 Main St, New York, NY",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1-555-0102",
      status: "Active",
      plan: "Basic",
      amount: "Rp 250.000",
      joinDate: "2024-02-20",
      address: "456 Oak Ave, Los Angeles, CA",
    },
    {
      id: "3",
      name: "Bob Johnson",
      email: "bob@example.com",
      phone: "+1-555-0103",
      status: "Pending",
      plan: "Standard",
      amount: "Rp 350.000",
      joinDate: "2024-03-10",
      address: "789 Pine Rd, Chicago, IL",
    },
    {
      id: "4",
      name: "Alice Brown",
      email: "alice@example.com",
      phone: "+1-555-0104",
      status: "Active",
      plan: "Premium",
      amount: "$99.99",
      joinDate: "2024-01-25",
      address: "321 Elm St, Houston, TX",
    },
    {
      id: "5",
      name: "Charlie Davis",
      email: "charlie@example.com",
      phone: "+1-555-0105",
      status: "Inactive",
      plan: "Basic",
      amount: "$49.99",
      joinDate: "2023-12-05",
      address: "654 Maple Dr, Phoenix, AZ",
    },
    {
      id: "6",
      name: "Diana Wilson",
      email: "diana@example.com",
      phone: "+1-555-0106",
      status: "Active",
      plan: "Standard",
      amount: "$79.99",
      joinDate: "2024-02-14",
      address: "987 Cedar Ln, Philadelphia, PA",
    },
    {
      id: "7",
      name: "Edward Miller",
      email: "edward@example.com",
      phone: "+1-555-0107",
      status: "Pending",
      plan: "Premium",
      amount: "$99.99",
      joinDate: "2024-03-22",
      address: "147 Birch St, San Antonio, TX",
    },
    {
      id: "8",
      name: "Fiona Garcia",
      email: "fiona@example.com",
      phone: "+1-555-0108",
      status: "Active",
      plan: "Basic",
      amount: "$49.99",
      joinDate: "2024-01-30",
      address: "258 Spruce Ave, San Diego, CA",
    },
    {
      id: "9",
      name: "George Martinez",
      email: "george@example.com",
      phone: "+1-555-0109",
      status: "Active",
      plan: "Standard",
      amount: "$79.99",
      joinDate: "2024-02-28",
      address: "369 Willow Rd, Dallas, TX",
    },
    {
      id: "10",
      name: "Hannah Lee",
      email: "hannah@example.com",
      phone: "+1-555-0110",
      status: "Inactive",
      plan: "Premium",
      amount: "$99.99",
      joinDate: "2023-11-18",
      address: "741 Poplar St, San Jose, CA",
    },
  ];

  // Sample columns if none provided
  const sampleColumns: Column[] = [
    { id: "name", header: "Name", accessorKey: "name" },
    { id: "email", header: "Email", accessorKey: "email" },
    { id: "phone", header: "Phone", accessorKey: "phone" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value) => {
        const color =
          value === "Active"
            ? "default"
            : value === "Inactive"
              ? "secondary"
              : "outline";
        return <Badge variant={color as any}>{value}</Badge>;
      },
    },
    { id: "plan", header: "Plan", accessorKey: "plan" },
    { id: "amount", header: "Amount", accessorKey: "amount" },
    { id: "joinDate", header: "Join Date", accessorKey: "joinDate" },
  ];

  const tableData = data.length > 0 ? data : sampleData;
  const tableColumns = columns.length > 0 ? columns : sampleColumns;

  // Filter data based on search term
  const filteredData = tableData.filter((item) => {
    return Object.values(item).some(
      (value) =>
        value &&
        value.toString().toLowerCase().includes(searchTerm.toLowerCase()),
    );
  });

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;

    const aValue = a[sortColumn];
    const bValue = b[sortColumn];

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Paginate data
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);

  // Handle sort
  const handleSort = (columnId: string) => {
    if (sortColumn === columnId) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnId);
      setSortDirection("asc");
    }
  };

  // Handle row selection
  const handleRowSelect = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
    );
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedData.map((row) => row.id));
    }
  };

  // Handle bulk delete
  const handleBulkDelete = () => {
    console.log("Bulk delete:", selectedRows);
    setSelectedRows([]);
  };

  // Handle export
  const handleExport = () => {
    console.log("Export data");
  };

  // Handle add new item
  const handleAdd = () => {
    setFormData({});
    setIsAddDialogOpen(true);
  };

  // Handle edit item
  const handleEditClick = (row: any) => {
    setEditingRow(row);
    setFormData({ ...row });
    setIsEditDialogOpen(true);
  };

  // Handle delete item
  const handleDeleteClick = (row: any) => {
    if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
      console.log("Delete item:", row);
      onDelete && onDelete(row);
    }
  };

  // Handle form submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAddDialogOpen) {
      const newItem = {
        ...formData,
        id: Date.now().toString(),
      };
      console.log("Add new item:", newItem);
      onAdd && onAdd(newItem);
      setIsAddDialogOpen(false);
    } else if (isEditDialogOpen) {
      const updatedItem = { ...formData };
      console.log("Update item:", updatedItem);
      onEdit && onEdit(updatedItem);
      setIsEditDialogOpen(false);
    }
    setFormData({});
  };

  // Handle form input change
  const handleInputChange = (key: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-full bg-white rounded-xl border shadow-sm">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add New
            </Button>
            {selectedRows.length > 0 && (
              <Button variant="outline" size="sm" onClick={handleBulkDelete}>
                <Trash className="h-4 w-4 mr-2" />
                Delete ({selectedRows.length})
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Search and filter */}
        <div className="flex justify-between items-center mt-4">
          <div className="relative w-72">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Status: Active</DropdownMenuItem>
              <DropdownMenuItem>Status: Inactive</DropdownMenuItem>
              <DropdownMenuItem>Status: Pending</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Plan: Premium</DropdownMenuItem>
              <DropdownMenuItem>Plan: Standard</DropdownMenuItem>
              <DropdownMenuItem>Plan: Basic</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={
                    selectedRows.length === paginatedData.length &&
                    paginatedData.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                  aria-label="Select all"
                />
              </TableHead>
              {tableColumns.map((column) => (
                <TableHead
                  key={column.id}
                  className="cursor-pointer"
                  onClick={() => handleSort(column.accessorKey)}
                >
                  <div className="flex items-center">
                    {column.header}
                    {sortColumn === column.accessorKey && (
                      <ChevronDown
                        className={`ml-1 h-4 w-4 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>
                </TableHead>
              ))}
              <TableHead className="w-12">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={tableColumns.length + 2}
                  className="text-center py-8"
                >
                  No results found.
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row) => (
                <TableRow
                  key={row.id}
                  className={selectedRows.includes(row.id) ? "bg-muted/50" : ""}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  <TableCell>
                    <Checkbox
                      checked={selectedRows.includes(row.id)}
                      onCheckedChange={() => handleRowSelect(row.id)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Select row ${row.id}`}
                    />
                  </TableCell>
                  {tableColumns.map((column) => (
                    <TableCell key={`${row.id}-${column.id}`}>
                      {column.cell
                        ? column.cell(row[column.accessorKey])
                        : row[column.accessorKey]}
                    </TableCell>
                  ))}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        asChild
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            onView && onView(row);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditClick(row);
                          }}
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteClick(row);
                          }}
                        >
                          <Trash className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
            {filteredData.length} entries
          </div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={
                    currentPage === 1 ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      isActive={currentPage === pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              {totalPages > 5 && currentPage < totalPages - 2 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Item</DialogTitle>
            <DialogDescription>
              Fill in the details to add a new item to the table.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleFormSubmit}>
            <div className="grid gap-4 py-4">
              {tableColumns.slice(0, 5).map((column) => (
                <div
                  key={column.id}
                  className="grid grid-cols-4 items-center gap-4"
                >
                  <Label htmlFor={column.accessorKey} className="text-right">
                    {column.header}
                  </Label>
                  <Input
                    id={column.accessorKey}
                    value={formData[column.accessorKey] || ""}
                    onChange={(e) =>
                      handleInputChange(column.accessorKey, e.target.value)
                    }
                    className="col-span-3"
                  />
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Add Item</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Item</DialogTitle>
            <DialogDescription>
              Update the details for this item.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleFormSubmit}>
            <div className="grid gap-4 py-4">
              {tableColumns.slice(0, 5).map((column) => (
                <div
                  key={column.id}
                  className="grid grid-cols-4 items-center gap-4"
                >
                  <Label
                    htmlFor={`edit-${column.accessorKey}`}
                    className="text-right"
                  >
                    {column.header}
                  </Label>
                  <Input
                    id={`edit-${column.accessorKey}`}
                    value={formData[column.accessorKey] || ""}
                    onChange={(e) =>
                      handleInputChange(column.accessorKey, e.target.value)
                    }
                    className="col-span-3"
                  />
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Update Item</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DataTable;
