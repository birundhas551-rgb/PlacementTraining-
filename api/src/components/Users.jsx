
// import { useEffect, useState } from "react";

// function Users() {
//     const [users, setUsers] = useState([]);
//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/todos")
//             .then(response => response.json())
//             .then(data => setUsers(data.slice(0,20)))
//             .catch(error => console.log(error));
//     }, []);

//     return (
//         <div>
//             <h1>Todo List</h1>

//             {users.map(user => (
//                 <p key={user.id}>
//                     {user.title} - {user.completed ? "Completed" : "Pending"}
//                 </p>
//             ))}
//         </div>
//     );
// }

// export default Users;

//axios:

import { useEffect, useState } from "react";
import axios from"axios";

function Users() {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/todos")
            .then(response => {
                setUsers(response.data);
            })
            .catch(error=>{
                console.log(error);
            });
    }, []);

    return (
        <div>
            <h1>Users</h1>
             {users.map(user => (
                <p key={user.id}>
                    {user.title} - {user.completed ? "Completed" : "Pending"}</p>
            ))}
        </div>
    );
}

export default Users;
