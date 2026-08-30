require('dotenv').config()

const express = require('express')
const nodemailer = require('nodemailer')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

app.post('/send-email', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ message: 'Email обязателен' })
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Тестовое письмо',
      text: 'Привет! Это письмо отправлено через backend.',
    }

    await transporter.sendMail(mailOptions)

    res.json({ message: 'Письмо отправлено' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Ошибка при отправке письма' })
  }
})

app.listen(process.env.PORT || 3001, () => {
  console.log(`Server running on port ${process.env.PORT || 3001}`)
})