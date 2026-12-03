
import axios from "axios";

function StudentCRUD() {

    // Add User
    function addUser() {
        axios.post("https://jsonplaceholder.typicode.com/users", {
            name: "Birundha",
            email: "birundhas551@gmail.com"
        })
        .then(response => console.log("Added:", response.data))
        .catch(error => console.log(error));
    }

    // Get Users
    function getUsers() {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => console.log("Users:", response.data))
        .catch(error => console.log(error));
    }

    // Update User
    function updateUser() {
        axios.put("https://jsonplaceholder.typicode.com/users/1", {
            name: "Updated Birundha",
            email: "updated@gmail.com"
        })
        .then(response => console.log("Updated:", response.data))
        .catch(error => console.log(error));
    }

    // Delete User
    function deleteUser() {
        axios.delete("https://jsonplaceholder.typicode.com/users/1")
        .then(response => console.log("Deleted successfully"))
        .catch(error => console.log(error));
    }

    return (
        <div>
            <h1>Student CRUD Operations</h1>

            <button onClick={addUser}>Add User</button>
            <button onClick={getUsers}>Get Users</button>
            <button onClick={updateUser}>Update User</button>
            <button onClick={deleteUser}>Delete User</button>
        </div>
    );
}

export default StudentCRUD;
