const express = require('express');
const tasksRoutes = require('./routes/tasks');
const connectDB  =require('./DB/connect');
const notFound = require('./middleware/not-found');
const errorHandler = require('./middleware/error-handler');
const app = express();
require('dotenv').config()
app.use(express.static('./public'))
app.use(express.json());
//routes

app.use('/api/v1/tasks', tasksRoutes);
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 3000;

const start = async ()=> {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(PORT, console.log(`Server is listening on port ${PORT}...`));
    } catch (error) {
        console.log(error);
        
    }
}
start();