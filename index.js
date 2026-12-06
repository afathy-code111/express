
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());

const filePath = path.join(__dirname, "users.json");

// Read users from JSON file
function readUsers() {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

// Save users to JSON file
function saveUsers(users) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}


// ==========================================
// Question 1:
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1


app.post("/user", (req, res) => {

    const { name, age, email } = req.body;

    const users = readUsers();

    for (let id in users) {
        if (users[id].email === email) {
            return res.status(400).json({
                message: "Email already exists."
            });
        }
    }

    let newId = 1;

    for (let id in users) {
        if (Number(id) >= newId) {
            newId = Number(id) + 1;
        }
    }

    users[newId] = {
        name: name,
        age: age,
        email: email
    };

    saveUsers(users);

    res.status(201).json({
        message: "User added successfully."
    });

});


// ==========================================
// Question 2:
//2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)


app.patch("/user/:id", (req, res) => {

    const id = req.params.id;

    const users = readUsers();

    if (!users[id]) {
        return res.status(404).json({
            message: "User ID not found."
        });
    }

    const { name, age, email } = req.body;

    if (name !== undefined) {
        users[id].name = name;
    }

    if (age !== undefined) {
        users[id].age = age;
    }

    if (email !== undefined) {
        users[id].email = email;
    }

    saveUsers(users);

    res.json({
        message: "User updated successfully."
    });

});


// ==========================================
// Question 3:
// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)


app.delete("/user/:id", (req, res) => {

    const id = req.params.id;

    const users = readUsers();

    if (!users[id]) {
        return res.status(404).json({
            message: "User ID not found."
        });
    }

    delete users[id];

    saveUsers(users);

    res.json({
        message: "User deleted successfully."
    });

});


// ==========================================
// Question 4:
// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)


app.get("/user/getByName", (req, res) => {

    const name = req.query.name;

    const users = readUsers();

    for (let id in users) {
        if (users[id].name === name) {
            return res.json(users[id]);
        }
    }

    res.status(404).json({
        message: "User not found."
    });

});


// ==========================================
// Question 5:
// 5. Create an API that gets all users from the JSON file. (0.5 Grade)


app.get("/user", (req, res) => {

    const users = readUsers();

    res.json(users);

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
