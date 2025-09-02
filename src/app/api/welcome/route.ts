import { sendWelcomeEmail } from "@/app/lib/email"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
    try {
        const { email } = await req.json()
        await sendWelcomeEmail(email)
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ success: false, error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 })
    }
}
