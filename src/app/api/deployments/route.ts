import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deployment from '@/models/Deployment';

export async function GET() {
  await dbConnect();
  try {
    const deployments = await Deployment.find({}).sort({ createdAt: -1 });
    return NextResponse.json(deployments);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await dbConnect();
  try {
    const data = await request.json();
    const deployment = await Deployment.create(data);
    return NextResponse.json(deployment, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
