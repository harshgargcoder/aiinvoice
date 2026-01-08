import express from 'express';
import { clerkMiddleware } from '@clerk/express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from './config/db.js';
import path from 'path';
import fs from 'fs';
import invoiceRouter from './routes/invoiceRouter.js';
import businessProfileRouter from './routes/businessProfileRoute.js';
import aiInvoiceRouter from './routes/aiinvoiceRouter.js';

const app = express();
const port = 4000;

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
}

// MIDDLEWARES
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(clerkMiddleware());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// DB
connectDB();

// ROUTES
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/api/invoice', invoiceRouter);
app.use('/api/businessProfile', businessProfileRouter);
app.use('/api/ai', aiInvoiceRouter);

app.get('/', (req, res) => {
  res.send("API WORKING");
});

// Error Handling Middleware (keep this)
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
});


app.listen(port, () => {
  console.log(`✅ Server Started on http://localhost:${port}`);
});