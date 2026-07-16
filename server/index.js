import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.post('/api/contact', async (req, res) => {
  const { nombre, correo, telefono, asunto, mensaje } = req.body

  if (!nombre || !correo || !telefono || !asunto || !mensaje) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios.' })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    const date = new Date().toLocaleString('es-MX')
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'No disponible'

    await transporter.verify()

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || 'sc067877@gmail.com',
      subject: `Nuevo mensaje desde la web de Patitas Felices: ${asunto}`,
      html: `
        <h2>Nuevo mensaje desde la página de la Veterinaria Patitas Felices</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Correo:</strong> ${correo}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <p><strong>Asunto:</strong> ${asunto}</p>
        <p><strong>Mensaje:</strong> ${mensaje}</p>
        <p><strong>Fecha:</strong> ${date}</p>
        <p><strong>IP:</strong> ${ip}</p>
      `,
    })

    res.status(200).json({ message: 'Mensaje enviado correctamente.' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'No se pudo enviar el mensaje. Verifica las credenciales de correo o la configuración del servidor.' })
  }
})

app.get('/', (_req, res) => {
  res.json({ message: 'Backend de Patitas Felices funcionando.' })
})

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`)
})
