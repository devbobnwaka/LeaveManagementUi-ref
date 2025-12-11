import { useEffect, useState } from "react";
import {
  Home,
  Plus,
  UserPlus,
  Users,
  Clock,
  CheckCircle,
  Calendar,
  UserCheck,
  CalendarCheck,
  CalendarX,
  CircleCheck,
  CircleX,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Link } from "react-router";

import AddLeaveType from "@/components/app/AddLeaveType";
import AddEmployee from "@/components/app/AddEmployee";

// ---------------------------------------------------------------
// Badge + tiny status icon
// ---------------------------------------------------------------
const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<
    string,
    { bg: string; text: string; Icon: typeof CircleCheck }
  > = {
    Pending: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      Icon: Clock,
    },
    Approved: {
      bg: "bg-green-100",
      text: "text-green-800",
      Icon: CircleCheck,
    },
    Rejected: {
      bg: "bg-red-100",
      text: "text-red-800",
      Icon: CircleX,
    },
  };

  const { bg, text, Icon } = config[status] ?? {
    bg: "bg-gray-100",
    text: "text-gray-800",
    Icon: Clock,
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${bg} ${text}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {status}
    </span>
  );
};

// ---------------------------------------------------------------
// Interfaces
// ---------------------------------------------------------------
interface LeaveRequest {
  id: number;
  employee: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: string;
}

interface Employee {
  id: number;
  name: string;
  department: string;
  position: string;
  joinedDate: string;
}

// ---------------------------------------------------------------
// Main component
// ---------------------------------------------------------------
const AdminDashboardPage = () => {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  // -----------------------------------------------------------------
  // Mock data (same as before)
  // -----------------------------------------------------------------
  useEffect(() => {
    setLeaveRequests([
      {
        id: 1,
        employee: "Pedro Duarte",
        leaveType: "Annual",
        startDate: "2025-11-20",
        endDate: "2025-11-22",
        status: "Pending",
      },
      {
        id: 2,
        employee: "Jane Smith",
        leaveType: "Sick",
        startDate: "2025-11-15",
        endDate: "2025-11-16",
        status: "Approved",
      },
      {
        id: 3,
        employee: "John Doe",
        leaveType: "Casual",
        startDate: "2025-11-18",
        endDate: "2025-11-19",
        status: "Rejected",
      },
    ]);

    setEmployees([
      {
        id: 1,
        name: "Pedro Duarte",
        department: "Engineering",
        position: "Staff",
        joinedDate: "2024-01-15",
      },
      {
        id: 2,
        name: "Jane Smith",
        department: "HR",
        position: "Manager",
        joinedDate: "2023-08-01",
      },
      {
        id: 3,
        name: "John Doe",
        department: "Finance",
        position: "Staff",
        joinedDate: "2025-02-10",
      },
    ]);
  }, []);

  // -----------------------------------------------------------------
  // Stats with icons
  // -----------------------------------------------------------------
  const stats = [
    {
      title: "Total Employees",
      value: 42,
      link: "/admin/employees",
      Icon: Users,
    },
    {
      title: "Pending Leave Requests",
      value: 7,
      link: "/admin/leave/pending",
      Icon: Clock,
    },
    {
      title: "Approved Leaves",
      value: 35,
      link: "/admin/leave/approved",
      Icon: CheckCircle,
    },
    {
      title: "Upcoming Holidays",
      value: 3,
      link: "/admin/holidays",
      Icon: Calendar,
    },
  ];

  // -----------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* ---------- Header ---------- */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Welcome, Admin</h2>
          <nav aria-label="breadcrumb">
            <ol className="flex space-x-2 text-sm text-gray-500">
              <li className="flex items-center">
                <Link
                  to="/admin"
                  className="flex items-center hover:text-gray-700 transition-colors"
                >
                  <Home className="w-4 h-4 mr-1" /> Admin
                </Link>
              </li>
            </ol>
          </nav>
        </div>

        {/* Quick action buttons (icons already good) */}
        <div className="flex space-x-2">
          {/* Add Employee */}
          <AddEmployee />

          {/* Add Leave Type */}
          <AddLeaveType />
        </div>
      </div>

      {/* ---------- Stats Cards ---------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.Icon;
          return (
            <Link key={stat.title} to={stat.link}>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center gap-2">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <CardTitle>{stat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-2xl font-bold">
                    {stat.value}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* ---------- Pending Leave Requests Table ---------- */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarCheck className="w-5 h-5" />
            Pending Leave Approvals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell>{req.employee}</TableCell>
                  <TableCell>{req.leaveType}</TableCell>
                  <TableCell>{req.startDate}</TableCell>
                  <TableCell>{req.endDate}</TableCell>
                  <TableCell>
                    <StatusBadge status={req.status} />
                  </TableCell>
                  <TableCell>
                    {req.status === "Pending" && (
                      <>
                        <Button size="sm" variant="outline" className="mr-1">
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive">
                          Reject
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ---------- Recent Employees Table ---------- */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Recent Employees
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="flex items-center gap-1">
                  <UserCheck className="w-4 h-4" />
                  Name
                </TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Position</TableHead>
                <TableHead className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined Date
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.department}</TableCell>
                  <TableCell>{emp.position}</TableCell>
                  <TableCell>{emp.joinedDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboardPage;
