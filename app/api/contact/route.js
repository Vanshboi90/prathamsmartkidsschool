import { NextResponse } from 'next/server'

export async function POST(request) {
    try {
        const body = await request.json()
        const { name, phone, email, program, message, honeypot } = body

        // 1. Bot Honeypot Protection: Silent success for bots
        if (honeypot) {
            return NextResponse.json(
                { success: true, message: 'Inquiry received' },
                { status: 200 }
            )
        }

        // 2. Input Validation
        const trimmedName = (name || '').trim()
        const trimmedPhone = (phone || '').trim().replace(/[\s-]/g, '')
        const trimmedEmail = (email || '').trim()
        const trimmedProgram = (program || '').trim()
        const trimmedMessage = (message || '').trim()

        if (!trimmedName || trimmedName.length < 2) {
            return NextResponse.json(
                { success: false, error: 'Please provide a valid student or parent name.' },
                { status: 400 }
            )
        }

        const phoneDigits = trimmedPhone.replace(/\D/g, '')
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            return NextResponse.json(
                { success: false, error: 'Please enter a valid 10-digit mobile number.' },
                { status: 400 }
            )
        }

        if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            return NextResponse.json(
                { success: false, error: 'Please enter a valid email address.' },
                { status: 400 }
            )
        }

        if (!trimmedProgram) {
            return NextResponse.json(
                { success: false, error: 'Please select an educational program.' },
                { status: 400 }
            )
        }

        // 3. Forward to Google Sheets Webhook
        const googleSheetsUrl =
            process.env.GOOGLE_SHEETS_URL || process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL

        if (googleSheetsUrl) {
            try {
                const sheetRes = await fetch(googleSheetsUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: trimmedName,
                        phone: trimmedPhone,
                        email: trimmedEmail,
                        program: trimmedProgram,
                        message: trimmedMessage,
                        timestamp: new Date().toISOString(),
                    }),
                    redirect: 'manual',
                    signal: AbortSignal.timeout(20000),
                })

                if (sheetRes.status === 200 || sheetRes.status === 302) {
                    console.log('Google Sheets synced successfully (Status:', sheetRes.status, ')')
                } else {
                    console.warn('Google Sheets returned unexpected status:', sheetRes.status)
                }
            } catch (sheetError) {
                // Log sheet error on server without crashing client response
                console.error('Google Sheets forward error:', sheetError.message || sheetError)
            }
        } else {
            console.warn('GOOGLE_SHEETS_URL is not configured in environment variables.')
        }

        return NextResponse.json(
            {
                success: true,
                message: 'Thank you for your enquiry! Our admissions team will reach out to you shortly.',
            },
            { status: 200 }
        )
    } catch (err) {
        console.error('Contact API Error:', err)
        return NextResponse.json(
            { success: false, error: 'An unexpected error occurred. Please call us directly.' },
            { status: 500 }
        )
    }
}
