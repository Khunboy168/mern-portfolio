import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';
import Contact from './models/Contact.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '20kb' }));

// Basic Route
app.get('/', (req, res) => {
    res.send('MERN Portfolio API is running...');
});

// Configure Nodemailer Transporter (short timeouts so a blocked mail port fails fast)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000
});
const emailConfigured = () => Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
const dbReady = () => mongoose.connection.readyState === 1;

// Health check: says what works, never any secret
app.get('/api/health', async (req, res) => {
    let smtp = 'not configured';
    if (emailConfigured()) {
        smtp = await Promise.race([
            transporter.verify().then(() => 'ok', (e) => 'error: ' + (e.code || e.message || 'unknown')),
            new Promise((r) => setTimeout(() => r('timeout'), 9000))
        ]);
    }
    res.json({ ok: true, db: dbReady() ? 'connected' : 'not connected', email: smtp });
});

// Escape text before it goes into the HTML email, so a visitor can't inject markup or links
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Contact Route
app.post('/api/contact', async (req, res) => {
    try {
        const name = String(req.body?.name ?? '').trim().slice(0, 100);
        const email = String(req.body?.email ?? '').trim().slice(0, 200);
        const message = String(req.body?.message ?? '').trim().slice(0, 4000);
        if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ success: false, message: 'Please give your name, a valid email and a message.' });
        }
        
        // Save to the database when it is connected; never let it block the email
        let saved = false;
        if (dbReady()) {
            try { await new Contact({ name, email, message }).save(); saved = true; }
            catch (e) { console.error('DB save failed:', e.message); }
        }

        // Send Email Notification
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: ['ks9397235@gmail.com', 'khunksk562@gmail.com'], // Your destination emails
            subject: `New portfolio message from: ${name.replace(/[\r\n]+/g, ' ')}`,
            text: `You have a new message from your portfolio website!\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
            html: `
                <h3>New Portfolio Contact</h3>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Message:</strong></p>
                <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
            `
        };

        let emailed = false;
        if (emailConfigured()) {
            try { await transporter.sendMail(mailOptions); emailed = true; }
            catch (e) { console.error('Email failed:', e.code || e.message); }
        } else {
            console.log("Email not sent: EMAIL_USER or EMAIL_PASS missing in .env");
        }

        if (!saved && !emailed) {
            return res.status(503).json({ success: false, message: 'Message could not be delivered right now.' });
        }
        res.status(201).json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

// Connect to MongoDB
mongoose.set('bufferCommands', false);
mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
