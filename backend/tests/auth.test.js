
import request from "supertest";
import mongoose from "mongoose";
import app from "../server.js";
import User from "../model/User.js";

const testEmails = [];

// Generate unique email for every test
function generateTestEmail() {
    const email = `biru${Date.now()}${Math.floor(
        Math.random() * 100000
    )}@gmail.com`;

    testEmails.push(email);
    return email;
}

// Connect to MongoDB
beforeAll(async () => {
    const mongoUrl = process.env.MONGO_URL;

    if (!mongoUrl) {
        throw new Error("MONGO_URL is missing from .env");
    }

    await mongoose.connect(mongoUrl, {
        serverSelectionTimeoutMS: 30000,
        connectTimeoutMS: 30000
    });

    console.log("MongoDB connected successfully");

}, 60000);


// Clean up only test-created users
afterEach(async () => {
    if (mongoose.connection.readyState === 1) {
        for (const email of testEmails) {
            await User.deleteOne({ email: email });
        }

        testEmails.length = 0;
    }
}, 30000);

// Close MongoDB connection
afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
}, 30000);


describe("Authentication API", () => {

    // TEST 1: Register a new user
    test("should register a new user", async () => {

        const email = generateTestEmail();

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Biru",
                email,
                password: "Biru@123",
                phone: "9876543210",
                age: 20
            });

        console.log("REGISTER STATUS:", response.statusCode);
        console.log("REGISTER RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);

        expect(response.body.message).toBe(
            "User registered successfully"
        );

        expect(response.body.user).toBeDefined();
        expect(response.body.user.email).toBe(email);

        const savedUser = await User.findOne({ email });

        expect(savedUser).not.toBeNull();
        expect(savedUser.password).not.toBe("Biru@123");

    }, 30000);


    // TEST 2: Reject registration without password
    test("should reject registration without password", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Biru",
                email: generateTestEmail(),
                phone: "9876543210",
                age: 20
            });

        console.log("VALIDATION STATUS:", response.statusCode);

        expect(response.statusCode).toBe(400);

        expect(response.body.message).toBe(
            "Name, email and password are required"
        );

    }, 30000);


    // TEST 3: Login with correct credentials
    test("should login with correct credentials", async () => {

        const email = generateTestEmail();
        const password = "Biru@123";

        // Register user
        const registerResponse = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Biru",
                email,
                password,
                phone: "9876543210",
                age: 20
            });

        expect(registerResponse.statusCode).toBe(201);

        // Login user
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email,
                password
            });

        console.log("LOGIN STATUS:", response.statusCode);
        console.log("LOGIN RESPONSE:", response.body);

        expect(response.statusCode).toBe(200);

        expect(response.body.message).toBe(
            "Login successful"
        );

        // Verify JWT token
        expect(response.body.token).toBeDefined();
        expect(typeof response.body.token).toBe("string");

        // Verify user
        expect(response.body.user).toBeDefined();
        expect(response.body.user.email).toBe(email);

    }, 30000);

});
