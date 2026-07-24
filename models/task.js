const mongoose = require('mongoose');

const TaskSchecma = new mongoose.Schema({
    name: {type: String,
        required: [true, " must provide a nume for task"],
        trim: true,

     }, 
    completed: {type: Boolean,
        required: true,
        default: false,
     },
});

const taskModel = mongoose.model('Task', TaskSchecma);
module.exports = taskModel;