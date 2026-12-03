// function greet(name , callback){
//     console.log("Hello "+name);
//     callback();
// }
// function sayBye(){
//     console.log("GoodBye");
// }greet("Biru",sayBye);

// const myPromise=new Promise((resolve, reject)=>{
//     let success=true;
//     if(success){
//         resolve("Task completed");
//     }else{
//         reject("Task failed");
//     }
// });

// const myPromise=new Promise((resolve, reject)=>{
//     resolve("Data received successfully");
// });
// myPromise.then((result)=>{
//     console.log(result);
// });

// const myPromise=new Promise ((resolve, reject)=>{
//     reject("Something went wrong");
// });
// myPromise
//      .then((result)=>{
//         console.log(result);
// })
//      .catch((error)=>{
//         console.log(error);
//     });


// async function greet(){
//     return "Hello students";
// }greet().then((result)=>{
//     console.log(result);
// });

// async function add(){
//     return 10+20;
// }add().then((result)=>{
//     console.log(result);
// });

// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data received");
//         },2000);
//     });
// }
// async function displayData(){
//     console.log("Start");
//     const result=await getData();
//     console.log(result);
//     console.log("End");
//}
// displayData();


// function getData(){
//     return Promise.resolve("Student data");
// }async function dislay(){
//     const result=await getData();
//     console.log(result);
// }

// function getData(){
//     return new Promise((resolve, reject)=>{
//         reject("Unable to fetch data");
//     });
// }
//     async function displayData(){
//         try{
//             const result=await getData();
//             console.log(result);        
//     }catch(error){
//         console.log("Error:", error);
//     }
// }
// displayData();

// async function first(){
//     console.log("First started");
//     await new Promise((resolve)=>{

//     })
// }











