import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deployment from '@/models/Deployment';
import Shift from '@/models/Shift';
import Employee from '@/models/Employee';
import { INITIAL_DEPLOYMENTS, INITIAL_SHIFTS, MOCK_EMPLOYEES } from '@/lib/constants';

export async function GET() {
  try {
    await dbConnect();

    // Check if already seeded
    const deploymentCount = await Deployment.countDocuments();
    if (deploymentCount > 0) {
      return NextResponse.json({ message: 'Database already seeded' }, { status: 200 });
    }

    // Seed Employees
    const seededEmployees = await Employee.create(MOCK_EMPLOYEES.map(emp => ({
      ...emp,
      skill: 'Expert', // Default for seed
      phone: '+1 555-0100',
      status: 'Active'
    })));

    // Seed Deployments
    const deploymentDocs = await Deployment.create(INITIAL_DEPLOYMENTS.map(d => ({
      site: d.site,
      manager: d.manager,
      status: d.status,
      color: d.color
    })));

    // Seed Shifts (Mapping old IDs to new ObjectIds)
    const deploymentMap: Record<number, string> = {};
    deploymentDocs.forEach((doc: any, index: number) => {
      deploymentMap[INITIAL_DEPLOYMENTS[index].id] = doc._id.toString();
    });

    await Shift.create(INITIAL_SHIFTS.map(s => ({
      deploymentId: deploymentMap[s.deploymentId],
      shiftType: s.shiftType,
      payMode: s.payMode,
      clientPayAmount: s.clientPayAmount,
      companyPayAmount: s.companyPayAmount,
      employees: s.employees,
      fromDate: s.fromDate,
      toDate: s.toDate,
    })));

    return NextResponse.json({
      message: 'Seeding successful',
      employees: seededEmployees.length,
      deployments: deploymentDocs.length
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
