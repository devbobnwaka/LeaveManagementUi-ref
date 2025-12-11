// src/pages/admin/LeaveBalancesPage.tsx
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/datatable";

// === Types ===
export type LeaveBalance = {
  id: number;
  employee: {
    email: string;
    firstName: string;
    lastName: string;
    department: string;
  };
  leaveType: string;
  year: number;
  totalDays: number;
  usedDays: number;
  carriedForwardDays: number;
  remainingDays: number;
};

// === Mock Data ===
const mockLeaveTypes = [
  "Annual Leave",
  "Sick Leave",
  "Maternity Leave",
  "Compassionate Leave",
];

const mockBalances: LeaveBalance[] = [
  {
    id: 1,
    employee: {
      email: "john.doe@company.com",
      firstName: "John",
      lastName: "Doe",
      department: "Engineering",
    },
    leaveType: "Annual Leave",
    year: 2025,
    totalDays: 21,
    usedDays: 15,
    carriedForwardDays: 3,
    remainingDays: 9,
  },
  {
    id: 2,
    employee: {
      email: "jane.smith@company.com",
      firstName: "Jane",
      lastName: "Smith",
      department: "HR",
    },
    leaveType: "Annual Leave",
    year: 2025,
    totalDays: 21,
    usedDays: 20,
    carriedForwardDays: 2,
    remainingDays: 3,
  },
  {
    id: 3,
    employee: {
      email: "mike.lee@company.com",
      firstName: "Mike",
      lastName: "Lee",
      department: "Finance",
    },
    leaveType: "Sick Leave",
    year: 2025,
    totalDays: 14,
    usedDays: 2,
    carriedForwardDays: 0,
    remainingDays: 12,
  },
  {
    id: 4,
    employee: {
      email: "sarah.kim@company.com",
      firstName: "Sarah",
      lastName: "Kim",
      department: "Engineering",
    },
    leaveType: "Annual Leave",
    year: 2024,
    totalDays: 21,
    usedDays: 18,
    carriedForwardDays: 5,
    remainingDays: 8,
  },
  {
    id: 5,
    employee: {
      email: "david.brown@company.com",
      firstName: "David",
      lastName: "Brown",
      department: "Sales",
    },
    leaveType: "Annual Leave",
    year: 2025,
    totalDays: 21,
    usedDays: 21,
    carriedForwardDays: 0,
    remainingDays: 0,
  },
  {
    id: 6,
    employee: {
      email: "lisa.wong@company.com",
      firstName: "Lisa",
      lastName: "Wong",
      department: "HR",
    },
    leaveType: "Maternity Leave",
    year: 2025,
    totalDays: 90,
    usedDays: 45,
    carriedForwardDays: 0,
    remainingDays: 45,
  },
  {
    id: 7,
    employee: {
      email: "chris.evans@company.com",
      firstName: "Chris",
      lastName: "Evans",
      department: "Engineering",
    },
    leaveType: "Annual Leave",
    year: 2025,
    totalDays: 21,
    usedDays: 19,
    carriedForwardDays: 1,
    remainingDays: 2,
  },
  {
    id: 8,
    employee: {
      email: "emma.watson@company.com",
      firstName: "Emma",
      lastName: "Watson",
      department: "Marketing",
    },
    leaveType: "Compassionate Leave",
    year: 2025,
    totalDays: 5,
    usedDays: 0,
    carriedForwardDays: 0,
    remainingDays: 5,
  },
];

// === Component ===
export default function LeaveBalancesPage() {
  const currentYear = new Date().getFullYear();
  const years = [
    currentYear - 2,
    currentYear - 1,
    currentYear,
    currentYear + 1,
  ];

  const [search, setSearch] = useState("");
  const [leaveTypeFilter, setLeaveTypeFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");

  // Filter data
  const filteredData = useMemo(() => {
    return mockBalances.filter((bal) => {
      const matchesSearch =
        `${bal.employee.firstName} ${bal.employee.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        bal.employee.email.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        leaveTypeFilter === "all" || bal.leaveType === leaveTypeFilter;
      const matchesYear =
        yearFilter === "all" || bal.year === Number(yearFilter);

      return matchesSearch && matchesType && matchesYear;
    });
  }, [search, leaveTypeFilter, yearFilter]);

  // Table columns
  const columns = [
    {
      accessorFn: (row: LeaveBalance) =>
        `${row.employee.firstName} ${row.employee.lastName}`,
      header: "Employee",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium">{`${row.original.employee.firstName} ${row.original.employee.lastName}`}</div>
          <div className="text-sm text-muted-foreground">
            {row.original.employee.email}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "employee.department",
      header: "Department",
    },
    {
      accessorKey: "leaveType",
      header: "Leave Type",
    },
    {
      accessorKey: "year",
      header: "Year",
    },
    {
      accessorKey: "totalDays",
      header: "Total",
      cell: ({ row }: any) => (
        <div className="text-right font-mono">{row.original.totalDays}</div>
      ),
    },
    {
      accessorKey: "usedDays",
      header: "Used",
      cell: ({ row }: any) => (
        <div className="text-right font-mono">{row.original.usedDays}</div>
      ),
    },
    {
      accessorKey: "carriedForwardDays",
      header: "Carried",
      cell: ({ row }: any) => (
        <div className="text-right font-mono">
          {row.original.carriedForwardDays > 0
            ? row.original.carriedForwardDays
            : "-"}
        </div>
      ),
    },
    {
      accessorKey: "remainingDays",
      header: "Remaining",
      cell: ({ row }: any) => {
        const remaining = row.original.remainingDays;
        const isLow = remaining < 3 && remaining > 0;
        const isZero = remaining === 0;

        return (
          <div className="flex items-center justify-end gap-2 font-mono">
            <span>{remaining}</span>
            {isLow && <Badge variant="destructive">Low</Badge>}
            {isZero && <Badge variant="secondary">None</Badge>}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Leave Balances</h1>
        <p className="text-muted-foreground">
          View all employee leave balances across types and years.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <Input
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="md:max-w-sm"
        />
        <Select value={leaveTypeFilter} onValueChange={setLeaveTypeFilter}>
          <SelectTrigger className="md:w-48">
            <SelectValue placeholder="Leave Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {mockLeaveTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={yearFilter} onValueChange={setYearFilter}>
          <SelectTrigger className="md:w-32">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <DataTable
        data={filteredData}
        columns={columns}
        searchPlaceholder="Search employee..."
      />
    </div>
  );
}
