import axios from "axios";
const API="http://localhost:5001/api/tasks";
//GET-Fetch all tasks
export const getTasks=()=>{
    return axios.get(API);
};
//GET-fetch a single task
export const getTaskById=(id)=>{
    return axios.get(API,"/"+id);
};
//POST-create a new task
export const createTask=(task)=>{
    return axios.post(API, task);
};
//PUT-update an exisiting task
export const updateTask=(id, task)=>{
    return axios.put(API+"/"+id, task);
};
//DELETE- delete a task 
export const deleteTask=(id)=>{
    return axios.delete(API+"/"+id);
};