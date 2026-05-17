import { NextResponse } from 'next/server';
import { chartSeries } from '@/lib/constants';

export async function GET() {
  return NextResponse.json({
    revenue: chartSeries.map((item) => ({ name: item.name, revenue: item.revenue })),
    deviceConnectivity: chartSeries.map((item) => ({ name: item.name, devices: item.devices })),
    apiUsage: chartSeries.map((item) => ({ name: item.name, api: item.api })),
  });
}