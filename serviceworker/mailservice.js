const asyncHandler = require("express-async-handler");
const nodemailer = require("nodemailer");
require("dotenv").config();
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  secure: true,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const notify_client = asyncHandler(async (client_name,client_email) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Friends Renos LTD - Thank You for Contacting Us</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td align="center" style="padding: 20px 0; background-color: #ffffff">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden">
                <tr>
                  <td align="center" style="padding: 30px 20px; background-color: #222288">
                    <h2 style="color: #FF6600; margin: 0">Friends Renos LTD</h2>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 30px 20px">
                    <h1 style="color: #333333; font-size: 22px; margin-bottom: 10px">Hi ${client_name}, Thank You for Reaching Out!</h1>
                    <p style="color: #555555; font-size: 16px; line-height: 24px; margin: 0">We’ve received your message and our team will get back to you as soon as possible. We truly appreciate your interest in our services.</p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 10px 30px">
                    <hr style="border: 0; border-top: 1px solid #eeeeee" />
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 20px 30px">
                    <p style="color: #555555; font-size: 16px; line-height: 24px; margin-bottom: 20px">Meanwhile, feel free to explore our range of services and see how we can help you achieve your goals.</p>
                    <a href="https://friends-renos.ca/services" style="background-color: #222288; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 4px; display: inline-block; font-weight: bold"> Explore Our Services </a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 30px 0">
                    <a href="https://facebook.com/yourpage" style="margin: 0 8px; text-decoration: none">
                      <svg class="w-[35px] h-[35px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 24 24" style="display: inline-block" alt="Facebook">
                        <path fill-rule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clip-rule="evenodd" />
                      </svg>
                    </a>
                    <a href="https://instagram.com/yourpage" style="margin: 0 8px; text-decoration: none">
                      <svg class="w-[35px] h-[35px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="none" viewBox="0 0 24 24" style="display: inline-block" alt="Instagram">
                        <path fill="currentColor" fill-rule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clip-rule="evenodd" />
                      </svg>
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 20px; background-color: #222288; font-size: 12px; color: #ffffff">
                    © 2025 Friends Renos LTD. All rights reserved.<br />
                    <a href="https://friends-renos.ca" style="color: #ffffff; text-decoration: none" target="_blank">Visit our website</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  const mailOptions = {
    from: process.env.MAIL_USER,
    to: client_email,
    subject: "No Reply - Friends Renos LTD",
    text: "Thank you for reaching out to Friends Renos LTD. We have received your message and will get back to you shortly.",
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
});

const notify_admin = asyncHandler(async (client_name, client_email, client_phone) => {
  const htmlContent = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Friends Renos LTD Notification</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <td align="center" style="padding: 20px 0; background-color: #ffffff">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden">
              <tr>
                <td align="center" style="padding: 30px 20px; background-color: #222288">
                  <h2 style="color: #ff6600; margin: 0">Friends Renos LTD</h2>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 30px 20px">
                  <h1 style="color: #333333; font-size: 22px; margin-bottom: 10px">You’ve Got Mail !</h1>
                  <p style="color: #555555; font-size: 16px; line-height: 24px; margin: 0">${client_name} with ${client_email} and ${client_phone} has sent you a message.</p>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 10px 30px">
                  <hr style="border: 0; border-top: 1px solid #eeeeee" />
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 20px 30px">
                  <p style="color: #555555; font-size: 16px; line-height: 24px; margin-bottom: 20px">Please Login to your Admin Portal to Check their message</p>
                  <a href="https://friends-renos.ca/login" style="background-color: #222288; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 4px; display: inline-block; font-weight: bold"> Check Messages Now </a>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 20px; background-color: #222288; font-size: 12px; color: #ffffff">© 2025 Friends Renos LTD. All rights reserved.<br /></td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;

  const mailOptions = {
    from: process.env.MAIL_USER,
    to: [process.env.MAIL_USER, process.env.OTHER_USER],
    subject: `You've Got Mail ! - from: ${client_name} - ${client_email}`,
    text: "You've got a new message from your website contact form.",
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
});

module.exports = {
  notify_client,
  notify_admin,
};
