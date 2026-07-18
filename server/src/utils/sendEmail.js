import nodemailer from 'nodemailer';

let transporter;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });
  }
  return transporter;
};

export const sendEmail = async ({ to, subject, text }) => {
  const mailOptions = {
    from: `"Workforce Roster" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  };

  const transporter = getTransporter();
  await transporter.sendMail(mailOptions);
};
