function showMyMessage(){
    var a=10;
    var b=20;
    console.log(a+b);
}
// //NOTES:
// //in javascript we can redeclare a variable using var and reassign the values.
// // js is dynamically typed(no need to mention the datatypes).
// //Var-reassign and redeclare.
// //By using let we can reassign the value but we can't re-declare.
// //const-can't redeclare or reassign the values.
// //var b=40
// //var b=50;
// //const c=30;

// //Datatypes in javascript:
// //1)primitives:number,string,boolean,null,undefined,symbol,bigint.
// //2)non-primitives:object,array,function.
// (PRIMITIVES)
// //1.Number:
// //eg:
// let c=30;
// let d=40.0;
// console.log(d);

// //2.String:
// //"",',``(mentioned using double,single and backquotes).
// //eg:
// let str1="Hello World";
// let str2='Hello World';
// let str3=`Hello World`;
// console.log(typeof str);
// console.log(typeof str2);
// console.log(typeof str3);

// //3.Boolean:
// //eg:
// let isTrue=true;
// console.log(isTrue);
// console.log(typeof isTrue);

// //4.Null:
// //Assigns nothing.
// //eg:
// let isValid=null;
// let age=27;if(age>=18){
//   isValid=true;
// }
// console.log(isValid);
// console.log(typeof isValid);

// //5.undefined:
// //eg:
// let isAvailable;
// console.log(isAvailable);
// console.log(typeof isAvailable);

// //6.Symbol:
// //eg:
// let sym=Symbol("Hello");
// console.log(sym);
// console.log(typeof sym);
// //symbol is unique and immutable primitive value and may be used as the key of an objects property.

// 7.bigint:
// //eg:
// let bigInt=BigInt(1234567890123456789012345678901234567890);
// console.log(bigInt);
// console.log(typeof bigInt);

// (NON-PRIMITIVES):
// 1.Object:
// //eg:
// const person={
// name:"john",
// age:30
// isStudent:false,
// college:"Sri Eshwar College of Engineering",
// address:{
// city:"coimbatore",
// state:"TamilNadu",
//  },
// contactNumbers:1234567890,
// }
// //we can also use array here.
// person.college="Sree Eshwar college of Enginerring";
// delete person.isStudent;
// person.isGraduate=true;
// console.log(person.name);
// console.log(person);

// //2.Array:
// const number=[1,2,3,4,5];
// //let age =new Array(5);
// for(let i=0;i<age.length;i++){
//     console.log(age[i]);
// }

// //built in array methods:
// //1.push:
// //Adding:push/swift 
// //Pop

// numbers.push(6);
// for(let i=0;i<numbers.length;i++){
//     console.log(numbers[i]);

// numbers.swift(0);
// for(let i=0;i<numbers.length;i++){
//     console.log(numbers[i]);
// }
// //includes:
// //searching for something;
// includes(3);
// let isPresent=numbers.includes(3);
// console.log(isPresent);

// //indexof:
// let index=numbers.indexof(3);
// for(let i=0;i<numbers.length;i++){
//     console.log(numbers[i]);
// }

// //slice:
// const numbersCopy=numbers.slice(2,4);
// console.log(numbersCopy);                                                                                                                           wz

// //fucntions:
// function name(){
//     console.log("Hello World");
// }
// name();
// name();
// name();
// name();
//  function add(a,b){
//     console.log(a+b);
//     //return=a+b;
//  }
//  let a=20;
//  let b=30;
//  let c=add(a,b);
//  console.log(add(a,b));
// }
// function print(a,b){
//     return a+" "+b;
// }
// console.log(print("Hello","World"));
// console.log(print("Hello","bruzz"));
// //arrow function:
// const multiply=(a,b)=>{
//     return a*b;
// }
// console.log(multiply(2,3);

// //callback function:
// function greet(name,callback){
//     console.log("Hello "+name);
//     callback();
// }
// function sayGoodbye(){
//     console.log("Goodnye!");
// }
// great("john",sayGoodbye);

// //promises:
// //ASYNCHRONUS PROGRAMMING:
// console.log("Task 1");
// setTimeout(()=>{
//     console.log("Task 2");
// },2000);
// console.log("Task 3");
// op=Task1
// Task3
// Task2//after -2 sec



//////////////////////////BACKEND DEVELOPEMENT?????????????

//BACKEND DEVELOPEMENT=developing the server side part of an application(processing user requests/EG:Student login)
//react-collects the email and psswrd
//React frontend--->http req-->Express backend-->business logic-->database-->result-->express backend-->http response-->react Frontend.

//Node.js-->
//javascript run time envi,which allows us tp execute javascript [outside the broswer].
//Why do we need??-->it also allows developers to use javascript for the backend developement as well.[create web serves,create rest api's,read and write files,handles HTTP req]
//npm--->node package manager=used to install and manage java script packages.[npm install express]ths command installs the express packages.

//Express.js-->it is a lightweight web framework for Node.js.it makes the backend developement easier by providing features for:
//handling errors:creatinh HTTP servers:sending response.
//node.js                                      Express.js
//1)javascript runtime.                        1)web framework.
//2)runs js outside the browser                2)runs on the top of Node.js
//3)provides built in server capabiloties      3)simplifies server and route creation.
//4)can create servers using built in modules

//SERCER-->recieves req and send response to clients.
//EG:browser-client/react app-client/express alplication-Server.

//mkdir--->make directory.[new folder creation]
//cd-change directory.[change folder]
//cd..-->go back to the privious folder


//req-->request:contains info about the incoming req
//eg:url,http method.

//MIDDLEWARE:func that executes during the req-response cycle.it can execute code. read or modify the req.

//Mongo DB:
//stores data in flexible and document oriented format.
//stores info as doc that looks similar to JSON.

//sql database->>>stoes data in tables.                 no SQL-->stoes data inn collections
//uses row and col                                     //uses doc and fields
//my sql                                               //mongodb
//uses SQL queries                                     //uesed data base specific query operations.

//COMPARISION:

//mySQL-->data base->table->row->col
//momgo db-->collection->doc->field

//database-->container that holds collections.EG:pulseworks
//collection-->group of related documents.EG:tasks,user
//Document-->individual record inside a collection.//DOC==1 row.
//Fields-->an individual property inside a document.EG:title,status,priority.
//Objectid-->mongoDB automatically generates a unique identifier for each doc.
//Mongogoose-->Mongoose is an ODM(obj data modelling)lib for MongoDB and Node.js.
//IT HELPS US TO :define the structure of doc/create models/validate data.


//TYPE-->SPECIFIES THE DATA
//REQUIRED-->FIELD MUST BE PROVIDED.
//DEFAULT-->DEFAULT VALUE.
//TRIM-->REMOVES LEADING AND TRAILING SPACES.
//MINLENGTH-->MIN STRING LENGTH.
//MAXLEMGTH-->MAX STRING LENGTH.
//ENUM-->RESTRICTS VALUES TO A PREDEFINED LIST.

//MODEL-->is created from schema.we used the model to interact wth the mongodb collection.


//SCHEMA                                                 //MODEL
//defines doc 

//HELMET-->middleware used in node.js and express.js app to improve security by etting up HTTP headers.

//CALLBACK-->a func passed as a ]n arguement to another func.it can be executed later.
//PROMISE-->a js obj that representas the eventual sucess or failure of an asynchronous operation.
//three states in promises:
//1)pending-->inital state,neither fulfilled nor rejected.
//2)fulfilled-->operation completed succesfully.
//3)rejected-->operation failed.

//async--->keyword used to declare an asynchronous function.it allows us to write asynchronous code in a more synchronous manner.
//async--->used brfore a function declaration to make that function return a promise.
//await-->it always return apeomise,even if you return a normal value.


// .then()-->used to handle the resolved value of a promise

//try/catch-->used to handle errors in asynchronous code.it allows us to catch and handle errors that may occur.

//authentication-->process of verifying the identify of a user.who are you?.happens before authorization.EG:Login.
//authorization--->checks user permisiion.wht can you access.happends after authentication.EG:only admins can delete users
//hashing-->process of converting a password into a fixed length string of characters using algorithd.[designed to be one way/no decryption operation/used for password verification]
//encrption-->[designed to rreversible with the key/can be decrypted wit hte coorect key/used to protect the data that ,must be recovered.]
//bcrypt-->is a password hashing lib used to securely hash passwords and verify them later.

//bcrypt-->generates a password hash.
//bcyot.compare-->checks whether a password watch a stored hash.
//JWT structure:HEADER/PAYLOAD,SIGNATURE
//HEADER-->cintains info abt the token type and signing alg.
//PAYLOAD-->contains claims suchh as the user's ID and role.
//SIGNATURE-->helps the server verify that the token has not been modified and was signed using the expreted key


//IP==internet protocol.unique address assigned to each device connected to the internet.
//npm means-NPM stands for Node Package Manager.
//It is a tool used in Node.js to install, manage, and maintain packages (libraries) in your project.
// Command	Meaning
// npm init -y	Creates package.json
// npm install	Installs required packages
// npm install express	Installs Express
// npm uninstall express	Removes Express
// npm run dev	Runs the development script
// npm start	Runs the start script

//Node.js is a JavaScript runtime environment that allows us to execute JavaScript outside the browser.

// 4. Difference between Node and npm
// Node.js	            npm
// JavaScript runtime	Package manager
// Executes JavaScript	Installs packages
// Runs backend code	Manages dependencies
// node app.js	        npm install express

// 5. Important commands
// Command             	    Purpose
// node -v	                Checks Node.js version
// npm -v	                Checks npm version
// npm init -y	            Creates package.json
// npm i	                Installs project dependencies
// npm i express	        Installs Express
// npm uninstall express	Removes Express
// npm run dev	            Runs development script
// Lint = Checks code for errors.
// Preview = Shows how the application looks.

//node modules-->contains packages.(supported packges are inside this folder)

//dist-->The dist folder contains the final built version of a website, ready for deployment.

// API (Application Programming Interface):
// An API is a set of rules and protocols that allows two different software applications to communicate and exchange data with each other.
//Types of API methods
// Method	Purpose	Example
// GET	Retrieve data	Get users
// POST	Create data	Register user
// PUT	Update data	Update profile
// DELETE	Delete data	Delete user


// package.json	package-lock.json
// Stores project details.	Stores exact installed package versions.
// Defines dependencies.	Records resolved dependencies.
// Usually edited manually.	Automatically generated or updated by npm.
// package.json = What packages are needed.
// package-lock.json = Exactly which package versions are installed.
//Middleware--->
// Middleware is a function that runs between the user's request and the server's response. It checks or processes the request before it reaches the main application.
// Example: When a user logs in, middleware checks whether the user is authorized to access a page.
//6. Difference between useState and useEffect
// useState	useEffect
// Manages component data	Handles side effects
// Updates state	Runs side-effect code
// Causes re-render when updated	Runs after rendering based on dependencies
// Example: Counter	Example: API fetching
//JWT (JSON Web Token)
// JWT stands for JSON Web Token.
// JWT is used in web applications to provide authentication and authorization.
//Dictionary (dict): Stores data in key-value pairs, mainly used in Python.
// Object: Stores related data as key-value pairs, commonly used in JavaScript.
//key valuw pairs--Key-value pair means storing data using a key (name) and its corresponding value (information).
// .env file is used to store secret information and configuration settings of a project, such as API keys, passwords, database URLs and tokens.
//software testing types====>
//1)unit testing-testing a small,isolated unit of code independently.(password validation)
//2)integration testing-verifies whether multiplcomponents works together correctly.(/multiplr componentd working together/registration APi and data abse)
//3)End to end testing-verifies a complete application flow from th user's perspective.(complete uer workflow/login to task creation)
//jest -->javascript framework used for testing
//funtion and its use case::
//test()->defines a single test case with a  description and the code to check.
//describe()->groups related test cases together under one name.
//expect()-->checks a value against the expected result using matcher such as toBe().
// //beforeAll()-->runs setup acode once befire all tests in its scope,such as closing th database connection.
//afterAll()->runs cleanup code once after all tests in its scope,such as closing the data base connection.
//beforeEach()-->runs befire every test,such as resting test dat so each tet starts fresh.
//afterEach()-->runs after every test,suh as clearing mocks or deleting records the test creted.
//expect(-->used to verify the result.
//toBe()-->chekcs primitive equality.
//toEqual()-->checks deep equality of objects and arrays
//toBeTruthy()-->checks truthy values.
//toBeFalsy()-->checks falsy values.
//toContain()-->arrya or string conain a value 
//toThrow()-->checks whether a func thorows an error.
//toHaveLength-->checks length.
//beforeAll()and afterAll()---->these func execute setup and cleanup operations.
//beforeAll()--runs before all testin its scope.afterAll()-->runs after all test in its scope.
// SuperTest-->we need a way to send HTTP req to our Express application during testing.(it is a lib that allows us to test HTTP serves and express APIs)
//intsall-->npm install --save-dev supertest.

//jest vs SuperTest
//testing framework/HTTP testing lib
//executes test cases/sends HTTP req
//checks expected results/checks API resposes.
//provides matchers/provides req methods and response assertions.

//Docer image-->paclaged template used to create containers.
//dockerfile-->used to build a docker image.