const asyncWrapper = require("../middleware/asyncWrapper");
const Task = require("../models/task");

const getAllTasks = asyncWrapper( async (req, res) => {
    const tasks = await Task.find({});
    res.status(200).json({ tasks });
});

const getTask = asyncWrapper(async (req, res) => {


    const task = await Task.findById(req.params.id);
    if(!task) {

      return  res.status(404).json({ msg: `no task with id: ${req.params.id}`});
    }
    res.status(200).json({ task });
 
});

const createTask =asyncWrapper( async (req, res) => {

    const task = await Task.create(req.body);
    res.status(201).json({ task });

});

const updateTask = asyncWrapper(async (req, res) => {

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
     if(!task) {

      return  res.status(404).json({ msg: `no task with id: ${req.params.id}`});
    }
    res.status(201).json({ task });

});
const deleteTask =asyncWrapper( async (req, res) => {

    const task = await Task.findByIdAndDelete(req.params.id);
     if(!task) {

      return  res.status(404).json({ msg: `no task with id: ${req.params.id}`});
    }
    res.status(200).json({ task });


});
module.exports = {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
