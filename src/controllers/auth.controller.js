const login = (req, res) => {
    const { username, password } = req.body;

    // Mock authentication
    if (username === "2802476222" && password === "password123") {
        res.status(200).json({ message: "Login successful", token: "mock-jwt-token" });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
};

const register = (req, res) => {
    res.status(201).json({ message: "Registration not implemented in mock version" });
};

module.exports = {
    login,
    register
};