import nodemailer from "nodemailer";

const sendVarificationEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
  const mailOptions = {
    from: process.env.MAIL_USER,
    to: email,
    subject: "Your varification code",
    text: `your varification code is ${otp}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("email send successfully");
  } catch (error) {
    console.log(`some error happend ${error}`);
  }
};

export default sendVarificationEmail;
