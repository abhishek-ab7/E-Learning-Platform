import nodemailer from 'nodemailer';

function createTransport(): nodemailer.Transporter {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT ?? '587', 10),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendOtpEmail(toEmail: string, code: string): Promise<void> {
  const transporter = createTransport();
  await transporter.sendMail({
    from: '"SkillNest" <dev2.ispecia@gmail.com>',
    to: toEmail,
    subject: `🔐 ${code} is your SkillNest verification code`,
    text: `Welcome to SkillNest! Your verification code is: ${code}. This code expires in 10 minutes.`,
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9fafb; padding: 40px 20px; color: #1f2937;">
        <div style="max-width: 500px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <!-- Header -->
          <div style="background-color: #7C3AED; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">SkillNest</h1>
          </div>
          
          <!-- Content -->
          <div style="padding: 40px 30px;">
            <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 16px; color: #111827;">Confirm your email address</h2>
            <p style="font-size: 16px; line-height: 24px; margin-bottom: 24px; color: #4b5563;">
              Welcome to SkillNest! To complete your registration and start learning, please use the verification code below:
            </p>
            
            <div style="background-color: #f3f4f6; border-radius: 8px; padding: 24px; text-align: center; margin-bottom: 24px;">
              <div style="font-size: 32px; font-weight: 800; letter-spacing: 10px; color: #7C3AED;">${code}</div>
              <p style="font-size: 13px; color: #9ca3af; margin-top: 12px; margin-bottom: 0;">This code expires in 10 minutes</p>
            </div>
            
            <p style="font-size: 14px; line-height: 20px; color: #6b7280; margin-bottom: 0;">
              If you did not request this code, you can safely ignore this email. Someone may have typed your email address by mistake.
            </p>
          </div>
          
          <!-- Footer -->
          <div style="padding: 30px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
            <p style="font-size: 12px; color: #9ca3af; margin: 0;">
              © 2026 SkillNest Education. All rights reserved.<br>
              123 Learning Lane, Silicon Valley, CA 94025
            </p>
            <div style="margin-top: 16px;">
              <a href="#" style="font-size: 12px; color: #7C3AED; text-decoration: none; margin: 0 8px;">Help Center</a>
              <span style="color: #e5e7eb;">|</span>
              <a href="#" style="font-size: 12px; color: #7C3AED; text-decoration: none; margin: 0 8px;">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    `,
  });
}
