const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
    try {
        const { name, email, password, age, yearOfBirth, role } = req.body;
        
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ 
            name, 
            email, 
            password: hashedPassword, 
            age, 
            yearOfBirth, 
            role: role || 'user' 
        });

        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("Login attempt for:", email);
        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found:", email);
            return res.status(400).json({ message: 'Invalid credentials. User not found.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Password mismatch for:", email);
            return res.status(400).json({ message: 'Invalid credentials. Incorrect password.' });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.adminLogin = async (req, res) => {
    try {
        const { employeeId, password } = req.body;
        console.log("Admin Login attempt for:", employeeId);
        const user = await User.findOne({ email: employeeId, role: 'admin' });
        if (!user) {
            console.log("Admin not found or role mismatch:", employeeId);
            return res.status(400).json({ message: 'Access denied. Admin account not found.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Admin password mismatch for:", employeeId);
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error("Admin Login Error:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.managerLogin = async (req, res) => {
    try {
        const { managerId, password } = req.body;
        console.log("Manager Login attempt for:", managerId);
        const user = await User.findOne({ email: managerId, role: 'manager' });
        if (!user) {
            console.log("Manager not found or role mismatch:", managerId);
            return res.status(400).json({ message: 'Access denied. Manager account not found.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Manager password mismatch for:", managerId);
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error("Manager Login Error:", err);
        res.status(500).json({ error: err.message });
    }
};
