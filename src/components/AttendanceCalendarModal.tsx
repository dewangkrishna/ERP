"use client";

import { useState, useEffect, useMemo } from "react";
import { mockStore, AttendanceEntry } from "@/lib/mockData";

interface AttendanceCalendarModalProps {
  shiftId: string;
  empId: string;
  empName: string;
  fromDate: string;
  toDate: string;
  onClose: () => void;
}

const AttendanceCalendarModal = ({ shiftId, empId, empName, fromDate, toDate, onClose }: AttendanceCalendarModalProps) => {
  const [attendance, setAttendance] = useState<{ [date: string]: AttendanceEntry }>({});
  const [isReasonModalOpen, setIsReasonModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const datesInRange = useMemo(() => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const dates = [];
    let current = new Date(start);
    while (current <= end) {
      dates.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }
    return dates;
  }, [fromDate, toDate]);

  useEffect(() => {
    const fetchShiftAttendance = async () => {
      try {
        const res = await fetch(`/api/shifts`);
        const shifts = await res.json();
        const currentShift = shifts.find((s: any) => s._id === shiftId);
        if (currentShift && currentShift.attendance && currentShift.attendance[empId]) {
          setAttendance(currentShift.attendance[empId]);
        }
      } catch (error) {
        console.error("Failed to fetch shift attendance:", error);
      }
    };
    fetchShiftAttendance();
  }, [shiftId, empId]);

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    setIsReasonModalOpen(true);
  };

  const handleSaveAttendance = async (status: 'Present' | 'Absent') => {
    if (!selectedDate) return;
    const entry: AttendanceEntry = { status, reason: status === 'Absent' ? reason : undefined };

    try {
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shiftId,
          empId,
          date: selectedDate,
          status,
          reason: entry.reason
        })
      });

      if (res.ok) {
        setAttendance(prev => ({ ...prev, [selectedDate]: entry }));
        setIsReasonModalOpen(false);
        setReason("");
        setSelectedDate(null);
      }
    } catch (error) {
      console.error("Failed to save attendance:", error);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center bg-white-5 p-4 rounded-xl border border-white-10">
        <div>
          <h3 className="text-accent-amber font-bold text-lg">{empName}</h3>
          <p className="text-text-secondary text-xs mt-1 uppercase tracking-widest">Attendance Portfolio</p>
        </div>
        <div className="text-right">
          <span className="text-text-muted text-[0.65rem] uppercase block">Shift Period</span>
          <span className="text-text-primary font-mono text-sm">{fromDate} — {toDate}</span>
        </div>
      </div>

      {isReasonModalOpen ? (
        <div className="flex flex-col gap-6 animate-fade-in py-4">
          <div className="flex items-center gap-4 mb-2">
            <button 
              onClick={() => setIsReasonModalOpen(false)}
              className="w-10 h-10 rounded-full bg-white-5 flex items-center justify-center text-text-secondary hover:bg-white-10 hover:text-text-primary transition-all"
            >
              ←
            </button>
            <h4 className="text-xl font-heading text-text-primary">
              Marking <span className="text-accent-amber">{new Date(selectedDate || "").toLocaleDateString('en-GB')}</span>
            </h4>
          </div>
          
          <div className="flex flex-col gap-6 bg-black-20 p-6 rounded-2xl border border-white-10">
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleSaveAttendance('Present')}
                className="bg-green-glow border border-green-500 text-white py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-widest shadow-lg flex items-center justify-center gap-2"
              >
                ✓ Present
              </button>
              <button 
                onClick={() => handleSaveAttendance('Absent')}
                className="bg-red-glow border border-red-500 text-white py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-widest shadow-red-glow flex items-center justify-center gap-2"
              >
                ✗ Absent
              </button>
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-white-10">
              <label className="text-xs uppercase text-text-secondary font-bold tracking-widest ml-1">Reason for Absence (Optional)</label>
              <textarea 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Health Issues, Personal Leave"
                className="w-full bg-black-40 border border-white-10 rounded-xl p-4 text-sm text-text-primary focus:border-accent-amber outline-none transition-all min-h-[120px] resize-none placeholder:text-text-muted"
                autoFocus
              />
            </div>
          </div>

          <button 
            onClick={() => setIsReasonModalOpen(false)}
            className="text-text-secondary text-sm font-semibold hover:text-white transition-colors mt-2 text-center"
          >
            Cancel and Return to Calendar
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-3">
            {datesInRange.map((dateStr) => {
              const entry = attendance[dateStr];
              const isAbsent = entry?.status === 'Absent';
              const isPresent = entry?.status === 'Present';

              return (
                <div 
                  key={dateStr}
                  onClick={() => handleDateClick(dateStr)}
                  className={`relative flex flex-col items-center justify-center aspect-square rounded-xl border cursor-pointer transition-all duration-300 hover:scale-105 group h-14 ${
                    isAbsent 
                      ? "bg-red-glow border-red-500 shadow-red-glow animate-pulse-subtle" 
                      : isPresent 
                      ? "bg-green-glow border-green-500 shadow-green-glow" 
                      : "bg-black-20 border-white-10 hover:border-accent-amber"
                  }`}
                >
                  <span className="text-xs font-bold text-text-primary">{new Date(dateStr).getDate()}</span>
                  <span className="text-[0.6rem] text-text-muted uppercase font-bold text-center mt-1">
                    {new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>

                  {isAbsent && entry.reason && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-white text-red-500 rounded-full flex items-center justify-center text-[10px] font-bold shadow-xl cursor-help opacity-100 group-hover:bg-accent-amber group-hover:text-black transition-colors">
                      ?
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-[180px] p-3 bg-black border border-white-20 rounded-xl text-white text-[10px] font-medium hidden group-hover:block z-[3000] shadow-2xl animate-fade-in pointer-events-none lowercase first-letter:uppercase">
                        {entry.reason}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-black"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-text-muted mt-2">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded"></div> Present</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded shadow-red-glow anim-pulse"></div> Absent</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-black-20 border border-white-10 rounded"></div> Unmarked</div>
          </div>
        </>
      )}
    </div>
  );
};

export default AttendanceCalendarModal;
