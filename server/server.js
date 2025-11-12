
import express from 'express';
import cors from 'cors';
import path, { dirname } from 'path'; 
import nodemailer from 'nodemailer';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv'; 

const app = express();


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });


const PORT = process.env.PORT || 3000;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const TARGET_EMAIL = process.env.EMAIL_DESTINO; 

app.use(cors());
app.use(express.json());

const clientPath = path.join(__dirname, "..", "client"); 
app.use(express.static(clientPath));

const transporter = nodemailer.createTransport({
    service: "gmail", 
    port: 465,
    secure: true,
    auth: {
        user: EMAIL_USER, // Ya definido
        pass: EMAIL_PASS, // Ya definido
    },
});

app.post("/send-email", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        if (!name || !email || !message) {
            return res
                .status(400)
                .json({ message: "Faltan campos obligatorios en el formulario." });
        }

        const mailOptions = {
            from: `"${name}" <${email}>`, 
            to: 'danielfelipegaray2003@gmail.com', 
            subject: subject || "Nuevo mensaje desde Portafolio XP",
            html: `
                <h2>Nuevo mensaje recibido desde el portafolio</h2>
                <p><strong>Nombre:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Asunto:</strong> ${subject}</p>
                <hr />
                <p>${message}</p>
            `,
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Email enviado correctamente por ${name} (${email})`);

        res.status(200).json({ message: "Correo enviado con éxito." });
    } catch (error) {
        console.error("❌ Error enviando correo:", error);
        res
            .status(500)
            .json({ message: "Error enviando correo", error: error.message });
    }
});


app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});