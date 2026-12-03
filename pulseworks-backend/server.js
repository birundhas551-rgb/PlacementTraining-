
// // import express from "express";

// // const app = express();
// // const PORT = 5000;

// // app.get("/", (req, res) => {
// //     res.send("Good Morning to Everyone hii");
// // });
// // app.get("/student", (req, res)=>{
// //     res.json({
// //         id:101,
// //         name:"Birundha",
// //         department:"CSE"
// //     });
// // });

// // app.listen(PORT, () => {
// //     console.log(`Server running on port ${PORT}`);
// // });



// import express from "express";

// const app = express();
// const PORT = 5000;

// // Middleware
// app.use(express.json());

// // Temporary task data
// let tasks = [
//     {
//         id: 1,
//         title: "Learn React",
//         college:"SECE",
//         status: "Pending"
//     },
//     {
//         id: 2,
//         title: "Learn Express",
//         status: "Completed"
//     },
//     {
//         id: 3,
//         title: "Learn",
//         status: "Pending"
//     }

// ];

// // GET all tasks
// app.get("/api/tasks", (req, res) => {
//     res.status(200).json(tasks);
// });
// // app.listen(PORT, () => {
// //      console.log(`Server running on port ${PORT}`);
// //  });

// //GET one task
// app.get("/api/tasks/:id",(req, res)=>{
//     const id=Number(req.params.id);
//     const task=tasks.find(task=>task.id===id);
//     if(!task){
//         return res.status(404).json({
//             message:"Task not found"
//         });
//     }
//     res.status(200).json(task);
// });
// app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//   });
// app.post("/api/tasks", (req, res) => {
//     const { id,title,College,status } = req.body;

//     if (!title || typeof title !== "string" || !title.trim()) {
//         return res.status(400).json({
//             message: "Valid task title is required"
//         });
//     }
//     if (!College || typeof College !== "string" || !College.trim()) {
//         return res.status(400).json({
//             message: "Valid College name is required"
//         });    
//     }

//     const newTask = {
//         id:id,
//         College:College.trim(),
//         title: title.trim(),
//         status: status || "Pending"
//     };

//     tasks.push(newTask);

//     res.status(201).json({
//         message: "Task created successfully",
//         task: newTask
//     });
// });

// //PUT:

// app.put("/api/tasks/:id",(req, res)=>{
//     const id=Number(req.params.id);
//     const{title,college,status}=req.body;
//     const task=tasks.find(task=>task.id===id);
//     if(!task){
//         return res.status(404).json({
//             message:"Task not found"
//         });
// }
// if(
//     typeof title !=="string"||
//     !title.trim()||
//     !["Pending","Completed"].includes(status)
// ){
//     return res.status(400).json({
//         message:"Valid title,college and status are required"
//     });
// }
// if(
//     typeof college !=="string"||
//     !college.trim()
// ){
//     return res.status(400).json({
//         message:"Valid title,college and status are required"
//     });
// }
// task.title=title.trim();
// task.status=status;
// task.college=college.trim();

// res.status(200).json({
//     message:"Task updated successfully",
//     task
// });
// });

// //delete
// app.delete("/api/tasks/:title", (req, res)=>{
//     const title=String(req.params.title);
//     const exsistingTask=tasks.find(task=>task.title===title);
//     if(!exsistingTask){
//         return res.status(404).json({
//             message:"Task not found"
//         });
//     }
//     tasks=tasks.filter(task=>task.title !==title);
//     res.status(200).json({
//         message:"Task deleted succesfully",
//     });
// });
//  app.listen(PORT, () => {
//      console.log(`Server running on port ${PORT}`);
//  });


//Middleware to allow frontend requests:
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

//middleware to allow frontend requests
app.use(cors({
    origin:"http://localhost:5173",
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["content-Type"]
}));

// middleware to read the json request 
app.use(express.json());

//tempory database 
let tasks =[
    {
        id:1,
        title:"learn python",
        status:"completed",
        clg:"krishna"
    },
    {
        id:2,
        title:"learn fullstack",
        status:"pending",
        clg:"eshwar"
    },
    {
        id:3,
        title:"learn frontend",
        status:"completed",
        clg:"national"
    }
];
//get all tasks 
app.get("/api/tasks",(req,res)=>{
    res.status(200).json(tasks); //status(200) for getting the 200 okay after getting the value form the db
})


//get one task for the array 
app.get("/api/tasks/:title",(req,res)=>{ // here we are sing 1 ans request so req.params.id 
    const title = String(req.params.title); // get the id which we give in url like /api/tasks/1 it store 1 in id and check

    const task = tasks.find(task=>task.title==title);

    if(!task){
        return res.status(404).json({
            message:"tasks not found"
        });
    }
    res.status(200).json(task);

});

//post 

app.post("/api/tasks/post",(req,res)=>{

    const {id,title,status,clg} = req.body;
    if(!title || typeof title !== "string" || !title.trim()){
        return res.status(404).json({
            message:"valid task title is required"
        });
    }

    const newtask = {
        id : id,
        title: title.trim(),
        status: status ||"pending",
        clg:clg
    };

    tasks.push(newtask);
    res.status(201).json({
        message:"tasks created successfully",
        task:newtask
    });

})

//put 
app.put("/api/tasks/:id",(req,res)=>{
    const id= String(req.params.title); // get the id which we give in url like /api/tasks/1 it store 1 in id and check
    const {title,status,clg} = req.body;
    const task = tasks.find(task=>task.title==title);
    
    if(!task){
        return res.status(404).json({
             message:"task not found"
        });
    }

    if( typeof title !== "string" || !title.trim() || !["pending","completed"].includes(status)){
          return res.status(400).json({
            message:"valid title and statsu are required"
          });
    }

    task.title = title.trim();
    task.status = status;
    task.clg = clg;

    res.status(200).json({
        message:"Task updated successfully",
        task
    });

})
//delete
app.delete("/api/tasks/:title",(req,res)=>{ 
    const title = String(req.params.title); 
    const task = tasks.find(task=>task.title === title);

    if(!task){
        return res.status(404).json({
            message:"tasks not found"
        });
    }
    tasks = tasks.filter(task=>task.title!== title);
    res.status(200).json({
        message:"Task deteled successfully",
    });

});

app.get("/",(req,res)=>{
    res.send("Good morning to Everyone ");
});

app.get("/student",(req,res)=>{
    res.json(
        {
            id:101,
            name:"gowshi",
            department:"aiml"
        }
    );
});

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
});