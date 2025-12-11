// src/types/index.ts
export type LeaveRequest = {
  id: number;
  employee: string; // email
  position: string;
  leaveType: string;
  startDate: string; // ISO
  endDate: string;
  days: number;
  status: "PENDING" | "UNDER_REVIEW" | "APPROVED" | "REJECTED" | "CANCELLED";
};

export type LeaveType = {
  id: number;
  name: string;
  defaultDays: number;
  accrualEnabled: boolean;
  accrualRate?: number;
  carryForwardAllowed: boolean;
  carryForwardLimit?: number;
};

export type PublicHoliday = {
  id: number;
  name: string;
  date: string; // ISO
  recurring: boolean;
  country?: string;
};

export type Employee = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  department: string;
  position: string;
  hireDate: string;
};

export type Department = {
  id: number;
  name: string;
  code: string;
  parent?: string;
};

export type Position = {
  id: number;
  title: string;
  authorityLevel: number;
  isDeptHead: boolean;
  department: string;
};
