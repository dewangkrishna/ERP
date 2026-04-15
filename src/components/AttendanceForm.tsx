"use client";

import { useState } from "react";

interface AttendanceRecord {
  [empId: string]: 'Present' | 'Absent';
}

interface AttendanceFormProps {
  shiftId: number;
  employees: { id: string; name: string }[];
  initialAttendance?: AttendanceRecord;
  onSubmit: (attendance: AttendanceRecord) => void;
  onCancel: () => void;
}

const AttendanceForm = ({ employees, initialAttendance = {}, onSubmit, onCancel }: AttendanceFormProps) => {
  const [attendance, setAttendance] = useState<AttendanceRecord>(() => {
    const initial: AttendanceRecord = {};
    employees.forEach((emp) => {
      initial[emp.id] = initialAttendance[emp.id] || 'Present';
    });
    return initial;
  });

  const handleToggle = (empId: string, status: 'Present' | 'Absent') => {
    setAttendance((prev) => ({ ...prev, [empId]: status }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(attendance);
  };

  const presentCount = Object.values(attendance).filter((s) => s === 'Present').length;
  const absentCount  = Object.values(attendance).filter((s) => s === 'Absent').length;

  return (
    <form className="flex flex-col gap-6 max-w-[500px]" onSubmit={handleSubmit}>
      {/* Summary row */}
      <div className="flex gap-3">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-10 text-green-glow border border-green-20">
          ✓ Present: {presentCount}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-10 text-red-glow border border-[rgba(239,68,68,0.2)]">
          ✗ Absent: {absentCount}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-y-auto max-h-[360px] rounded-lg border border-border-color">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-solid-card z-10">
            <tr>
              <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] px-4 py-3 border-b border-border-color">
                Employee
              </th>
              <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] px-4 py-3 border-b border-border-color">
                ID
              </th>
              <th className="text-center text-xs text-text-secondary uppercase tracking-[0.05em] px-4 py-3 border-b border-border-color">
                Attendance
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, i) => (
              <tr
                key={emp.id}
                className={`transition-colors duration-200 hover:bg-white-3 ${
                  i !== employees.length - 1 ? "border-b border-[rgba(255,255,255,0.04)]" : ""
                }`}
              >
                {/* Name */}
                <td className="px-4 py-3 font-semibold text-text-primary text-sm whitespace-nowrap">
                  {emp.name}
                </td>

                {/* ID */}
                <td className="px-4 py-3 text-xs text-text-secondary font-mono whitespace-nowrap">
                  {emp.id}
                </td>

                {/* Toggle */}
                <td className="px-4 py-3">
                  <div className="flex justify-center">
                    <div className="flex bg-black-20 rounded-lg p-1 gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggle(emp.id, 'Present')}
                        className={`px-4 py-2 rounded-md text-xs font-semibold cursor-pointer border-none transition-all duration-200 ${
                          attendance[emp.id] === 'Present'
                            ? 'bg-[#4ade80] text-black shadow-sm'
                            : 'bg-transparent text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggle(emp.id, 'Absent')}
                        className={`px-4 py-2 rounded-md text-xs font-semibold cursor-pointer border-none transition-all duration-200 ${
                          attendance[emp.id] === 'Absent'
                            ? 'bg-red-glow text-white shadow-sm'
                            : 'bg-transparent text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        Absent
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4 pt-4 mt-2 border-t border-[rgba(255,255,255,0.05)]">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-transparent border border-white-10 text-white rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white-5"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-primary-gradient border-none text-white rounded-lg cursor-pointer font-semibold shadow-blue-glow transition-transform duration-200 hover:-translate-y-0.5"
        >
          Save Attendance
        </button>
      </div>
    </form>
  );
};

export default AttendanceForm;
