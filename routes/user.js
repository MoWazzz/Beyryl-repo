import { Router } from "express";
import { auth } from "../src/middleware/auth.js";

const router = Router();

// This array stores the users for this small example.
let users = [
    {
        id: 1,
        name: "sara",
        email: "sara@example.com"
    },
    {
        id: 2,
        name: "Bob",
        email: "bob@example.com"
    }
];

// Show all users.
router.get("/", (req, res) => {
    res.json(users);
});

// Get one user by their ID.
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

// Create a new user.
router.post("/", (req, res) => {
    const { name, email } = req.body 

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email required"
        })
    }

    const newId = 
    users.length === 0 ? 1 : Math.max(...users.map((user) => user.id)) + 1;

    const newUser = {
        id: newId,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created",
    });
});

// Update an existing user.
router.patch("/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name
    user.email = req.body.email


    res.json(user);
});

// Delete a user.
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    users = users.filter((user) => user.id !== id);


    res.json({message: "User deleted"});
});

export default router;