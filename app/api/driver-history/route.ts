import { NextResponse } from 'next/server'
import { driverHistory } from '@/lib/season2027'

/**
 * One driver's career record at every circuit, for the F1 Fantasy Insights
 * tab. The whole file is about 160 KB, so the page ships the driver it opens
 * on and asks for the others only when the reader picks one.
 */
export async function GET(request: Request) {
  const driver = new URL(request.url).searchParams.get('driver') ?? ''
  const history = driverHistory(driver)
  if (!history) {
    return NextResponse.json({ error: 'Unknown driver' }, { status: 404 })
  }
  return NextResponse.json({ driver, history })
}
