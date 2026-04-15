import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Shift from '@/models/Shift';

export async function POST(request: Request) {
  await dbConnect();
  try {
    const { shiftId, empId, date, status, reason } = await request.json();
    
    if (!shiftId || !empId || !date || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const updatePath = `attendance.${shiftId}.${empId}.${date}`;
    // mongoose.Map doesn't easily support deeply nested updates via string path in create,
    // but we can find the shift and update its map.
    
    // Actually, our schema is: attendance: Map of (Map of AttendanceEntry)
    // shift.attendance.get(empId).get(date) = {status, reason}
    
    const shift = await Shift.findById(shiftId);
    if (!shift) {
      return NextResponse.json({ error: 'Shift not found' }, { status: 404 });
    }

    if (!shift.attendance) shift.attendance = new Map();
    
    let empAttendance = shift.attendance.get(empId);
    if (!empAttendance) {
      empAttendance = new Map();
      shift.attendance.set(empId, empAttendance);
    }
    
    empAttendance.set(date, { status, reason });
    
    await shift.save();

    return NextResponse.json({ message: 'Attendance updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
