import express from 'express';
import authRouter from './routes/authRoutes.js'
import cookieParser from 'cookie-parser';
import cors from 'cors';
import interviewRouter from './routes/interviewRoutes.js'

const app=express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
})
)

// middleware and routes


app.get('/',(req,res)=>{
    res.json({
        message:"server home page"
    })
    console.log("hello from server");
})

app.use('/api/auth',authRouter);
app.use('/api/interview',interviewRouter);  

export default app;

