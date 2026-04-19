import nodemailer from "nodemailer";
import { logger } from "./logger";

interface OrderEmailData {
  customerName: string;
  orderNumber: number;
  email: string;
  governorate: string;
  address: string;
  phone: string;
  total: number;
  createdAt: string;
  items: Array<{
    productName: string;
    quantity: number;
    price: number;
  }>;
}

function createTransporter() {
  const emailUser = process.env["EMAIL_USER"];
  const emailPass = process.env["EMAIL_PASS"];
  const emailHost = process.env["EMAIL_HOST"] || "smtp.gmail.com";
  const emailPort = parseInt(process.env["EMAIL_PORT"] || "587");

  if (!emailUser || !emailPass) {
    return null;
  }

  return nodemailer.createTransport({
    host: emailHost,
    port: emailPort,
    secure: emailPort === 465,
    auth: { user: emailUser, pass: emailPass },
  });
}

export async function sendOrderConfirmationEmail(data: OrderEmailData): Promise<void> {
  const transporter = createTransporter();

  if (!transporter) {
    logger.warn("Email not configured — skipping order confirmation email. Set EMAIL_USER and EMAIL_PASS to enable.");
    return;
  }

  const itemsHtml = data.items
    .map(
      (item) => `
      <tr style="border-bottom: 1px solid #f0e8d0;">
        <td style="padding: 12px 8px; font-family: 'Cairo', sans-serif; color: #1a1a1a; text-align: right;">${item.productName}</td>
        <td style="padding: 12px 8px; text-align: center; color: #1a1a1a;">${item.quantity}</td>
        <td style="padding: 12px 8px; text-align: left; color: #c9a96e; font-weight: bold;">${(item.price * item.quantity).toLocaleString("ar-EG")} جنيه</td>
      </tr>
    `,
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
  <title>تأكيد الطلب</title>
</head>
<body style="margin: 0; padding: 0; background-color: #faf8f5; font-family: 'Cairo', sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff;">
    
    <!-- Header -->
    <div style="background-color: #1a1a1a; padding: 40px 40px; text-align: center;">
      <div style="color: #c9a96e; font-size: 11px; letter-spacing: 4px; text-transform: uppercase; font-family: 'Playfair Display', serif; margin-bottom: 8px;">SHAIMAA EL MOGHERY</div>
      <div style="color: #faf8f5; font-size: 22px; font-family: 'Cairo', sans-serif; font-weight: 300;">شيماء المغري</div>
      <div style="width: 40px; height: 1px; background: #c9a96e; margin: 20px auto 0;"></div>
    </div>

    <!-- Body -->
    <div style="padding: 48px 40px; background: #faf8f5;">
      
      <p style="color: #c9a96e; font-size: 12px; letter-spacing: 3px; text-align: center; margin: 0 0 16px 0;">تأكيد الطلب</p>
      <h1 style="color: #1a1a1a; font-family: 'Cairo', sans-serif; font-weight: 600; font-size: 24px; text-align: center; margin: 0 0 8px 0;">
        تم تأكيد طلبك بنجاح
      </h1>
      <p style="color: #888; font-size: 13px; text-align: center; margin: 0 0 40px 0;">رقم الطلب: #${data.orderNumber}</p>

      <!-- Customer Info -->
      <div style="background: #ffffff; border: 1px solid #f0e8d0; padding: 24px; margin-bottom: 24px;">
        <h3 style="color: #1a1a1a; margin: 0 0 16px 0; font-size: 14px; letter-spacing: 2px;">بيانات العميل</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; color: #888; font-size: 13px;">الاسم:</td>
            <td style="padding: 6px 0; color: #1a1a1a; font-weight: 600; font-size: 13px;">${data.customerName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #888; font-size: 13px;">الهاتف:</td>
            <td style="padding: 6px 0; color: #1a1a1a; font-size: 13px;">${data.phone}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #888; font-size: 13px;">المحافظة:</td>
            <td style="padding: 6px 0; color: #1a1a1a; font-size: 13px;">${data.governorate}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #888; font-size: 13px;">العنوان:</td>
            <td style="padding: 6px 0; color: #1a1a1a; font-size: 13px;">${data.address}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #888; font-size: 13px;">تاريخ الطلب:</td>
            <td style="padding: 6px 0; color: #1a1a1a; font-size: 13px;">${new Date(data.createdAt).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}</td>
          </tr>
        </table>
      </div>

      <!-- Order Items -->
      <div style="background: #ffffff; border: 1px solid #f0e8d0; padding: 24px; margin-bottom: 24px;">
        <h3 style="color: #1a1a1a; margin: 0 0 16px 0; font-size: 14px; letter-spacing: 2px;">المنتجات المطلوبة</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="border-bottom: 2px solid #c9a96e;">
              <th style="padding: 8px; text-align: right; color: #888; font-size: 12px; font-weight: 400;">المنتج</th>
              <th style="padding: 8px; text-align: center; color: #888; font-size: 12px; font-weight: 400;">الكمية</th>
              <th style="padding: 8px; text-align: left; color: #888; font-size: 12px; font-weight: 400;">السعر</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <!-- Total -->
      <div style="background: #1a1a1a; padding: 20px 24px; display: flex; justify-content: space-between; align-items: center;">
        <span style="color: #faf8f5; font-size: 14px; letter-spacing: 2px;">الإجمالي</span>
        <span style="color: #c9a96e; font-size: 22px; font-weight: 700;">${data.total.toLocaleString("ar-EG")} جنيه</span>
      </div>

      <!-- Footer message -->
      <p style="color: #888; font-size: 13px; text-align: center; margin: 32px 0 0 0; line-height: 1.8;">
        شكراً لثقتكِ بشيماء المغري<br>
        سيتم التواصل معكِ قريباً لتأكيد موعد التسليم
      </p>
    </div>

    <!-- Bottom bar -->
    <div style="background: #1a1a1a; padding: 20px 40px; text-align: center;">
      <p style="color: #666; font-size: 11px; margin: 0; letter-spacing: 1px;">SHAIMAA EL MOGHERY · شيماء المغري</p>
    </div>
  </div>
</body>
</html>
  `;

  try {
    await transporter.sendMail({
      from: `"شيماء المغري | Shaimaa El Moghery" <${process.env["EMAIL_USER"]}>`,
      to: data.email,
      subject: `تأكيد طلبك رقم #${data.orderNumber} — شيماء المغري`,
      html,
    });
    logger.info({ orderId: data.orderNumber, email: data.email }, "Order confirmation email sent");
  } catch (err) {
    logger.error({ err }, "Failed to send order confirmation email");
  }
}
