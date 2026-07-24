//import 'dotenv';
//dotenv.config();

import 'dotenv/config'; // so that it runs before anything.

import app from './app.js';
import connectDB from './config/db.js';

const PORT = 3000;

connectDB();


app.listen(PORT, () => {
    console.log(`server is running on PORT ${PORT}`);
});
