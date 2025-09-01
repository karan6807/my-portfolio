import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
)

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Save to Supabase
    const { data, error } = await supabase
      .from('contacts')
      .insert([{ name, email, message }])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to save contact' },
        { status: 500 }
      )
    }

    // Send email notification
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Contact Form Submission</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #000000 0%, #333333 100%); padding: 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 300;">New Contact Message</h1>
              <p style="color: #cccccc; margin: 10px 0 0 0; font-size: 16px;">From your portfolio website</p>
            </div>

            <!-- Content -->
            <div style="padding: 40px 30px;">
              <div style="background-color: #f8f9fa; border-radius: 8px; padding: 25px; margin-bottom: 25px;">
                <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 20px; font-weight: 600;">Contact Details</h2>
                
                <div style="margin-bottom: 15px;">
                  <strong style="color: #555555; display: inline-block; width: 80px;">Name:</strong>
                  <span style="color: #333333;">${name}</span>
                </div>
                
                <div style="margin-bottom: 15px;">
                  <strong style="color: #555555; display: inline-block; width: 80px;">Email:</strong>
                  <a href="mailto:${email}" style="color: #007bff; text-decoration: none;">${email}</a>
                </div>
              </div>

              <div style="background-color: #ffffff; border: 1px solid #e9ecef; border-radius: 8px; padding: 25px;">
                <h3 style="color: #333333; margin: 0 0 15px 0; font-size: 18px; font-weight: 600;">Message:</h3>
                <p style="color: #555555; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>

              <!-- Call to Action -->
              <div style="text-align: center; margin-top: 30px;">
                <a href="mailto:${email}" style="display: inline-block; background-color: #000000; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 500; transition: background-color 0.3s;">Reply to ${name}</a>
              </div>
            </div>

            <!-- Footer -->
            <div style="background-color: #f8f9fa; padding: 20px 30px; text-align: center; border-top: 1px solid #e9ecef;">
              <p style="color: #666666; margin: 0; font-size: 14px;">
                This message was sent from your portfolio contact form<br>
                <strong>Karan Parmar - Web Developer</strong>
              </p>
            </div>
          </div>
        </body>
      </html>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Submission from ${name}`,
      html: emailHtml,
    })

    return NextResponse.json(
      { message: 'Contact form submitted successfully!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}