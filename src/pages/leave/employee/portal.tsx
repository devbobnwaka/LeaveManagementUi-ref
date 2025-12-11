import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Home, Plus } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface LeaveRequest {
  id: number;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: string;
  comment?: string;
}

interface LeaveBalance {
  type: string;
  remaining: number;
}

interface User {
  name: string;
  email: string;
  avatar?: string;
  company?: string;
  role?: string;
}

const PortalPage = () => {
  const user: User = {
    name: "Pedro Duarte",
    email: "peduarte@example.com",
    company: "Acme Inc",
    role: "Staff",
    avatar: "/avatars/default.png",
  };

  const leaveBalances: LeaveBalance[] = [
    { type: "Annual Leave", remaining: 12 },
    { type: "Sick Leave", remaining: 5 },
    { type: "Casual Leave", remaining: 3 },
  ];

  const leaveRequests: LeaveRequest[] = [
    {
      id: 1,
      leaveType: "Annual Leave",
      startDate: "2025-11-20",
      endDate: "2025-11-22",
      status: "Pending",
      comment: "",
    },
    {
      id: 2,
      leaveType: "Sick Leave",
      startDate: "2025-11-10",
      endDate: "2025-11-11",
      status: "Approved",
      comment: "Get well soon!",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Welcome, {user.name}</h2>
        </div>

        {/* Apply Leave Button */}
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus /> Apply for Leave
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Apply for Leave</DialogTitle>
                <DialogDescription>
                  Fill in your leave details and submit.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="leave-type">Leave Type</Label>
                  <Input
                    id="leave-type"
                    name="leaveType"
                    placeholder="Annual, Sick, etc."
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="start-date">Start Date</Label>
                  <Input id="start-date" name="startDate" type="date" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="end-date">End Date</Label>
                  <Input id="end-date" name="endDate" type="date" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Submit</Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {leaveBalances.map((balance) => (
          <Card key={balance.type}>
            <CardHeader>
              <CardTitle>{balance.type}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {balance.remaining} days remaining
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leave Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>My Leave Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Leave Type</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Comment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell>{req.leaveType}</TableCell>
                  <TableCell>{req.startDate}</TableCell>
                  <TableCell>{req.endDate}</TableCell>
                  <TableCell>{req.status}</TableCell>
                  <TableCell>{req.comment || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PortalPage;
