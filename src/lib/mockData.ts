"use client";

export interface Deployment {
  id: number;
  site: string;
  manager: string;
  status: string;
  color: string;
}

export interface Shift {
  id: number;
  deploymentId: number;
  shiftType: string;
  payMode: string;
  clientPayAmount: string;
  companyPayAmount: string;
  employees: string[];
  fromDate: string;
  toDate: string;
}

export interface AttendanceEntry {
  status: 'Present' | 'Absent';
  reason?: string;
}

export interface AttendanceStore {
  [shiftId: number]: {
    [empId: string]: {
      [date: string]: AttendanceEntry;
    };
  };
}

import { INITIAL_DEPLOYMENTS, INITIAL_SHIFTS, MOCK_EMPLOYEES } from "./constants";

export { INITIAL_DEPLOYMENTS, INITIAL_SHIFTS, MOCK_EMPLOYEES };

// Singleton mock store to handle session-level persistence
class MockDataStore {
  private deployments: Deployment[] = [...INITIAL_DEPLOYMENTS];
  private shifts: Shift[] = [...INITIAL_SHIFTS];
  private attendance: AttendanceStore = {};

  getDeployments() { return this.deployments; }
  getShifts() { return this.shifts; }
  getAttendance() { return this.attendance; }

  getDeploymentById(id: number) { return this.deployments.find(d => d.id === id); }
  getShiftsByDeploymentId(id: number) { return this.shifts.filter(s => s.deploymentId === id); }
  getShiftById(id: number) { return this.shifts.find(s => s.id === id); }

  markAttendance(shiftId: number, empId: string, date: string, entry: AttendanceEntry) {
    if (!this.attendance[shiftId]) this.attendance[shiftId] = {};
    if (!this.attendance[shiftId][empId]) this.attendance[shiftId][empId] = {};
    this.attendance[shiftId][empId][date] = entry;
  }

  addDeployment(d: any) {
    const newD = { ...d, id: this.deployments.length + 1 };
    this.deployments.unshift(newD);
    return newD;
  }

  addShift(s: any) {
    const newS = { ...s, id: Math.floor(Math.random() * 1000) + 200 };
    this.shifts.push(newS);
    return newS;
  }
}

export const mockStore = new MockDataStore();
