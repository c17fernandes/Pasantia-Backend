import nodemailer = require('nodemailer');

export const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "eventosadin@gmail.com",
      pass: "dyzu zbdf xhkv utjo",
    },
  });