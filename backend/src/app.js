import express from 'express';
import authRouter from './routes/authRoutes.js'

const app=express();

app.use(express.json());

// middleware and routes


app.get('/',(req,res)=>{
    res.json({
        message:"server home page"
    })
    console.log("hello from server");
})

app.use('/api/auth',authRouter);

export default app;

