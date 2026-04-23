const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const menuItems = [
    { name: 'Johnnie Walker Blue Label', category: 'Whisky', price: 250, stock: 10 },
    { name: 'Grey Goose Vodka', category: 'Vodka', price: 60, stock: 20 },
    { name: 'Hendrick\'s Gin', category: 'Gin', price: 55, stock: 15 },
    { name: 'Don Julio 1942', category: 'Tequila', price: 200, stock: 8 },
    { name: 'Macallan 18 Year', category: 'Whisky', price: 350, stock: 5 },
    { name: 'Moët & Chandon', category: 'Wine', price: 90, stock: 12 },
    { name: 'Château Margaux', category: 'Wine', price: 800, stock: 3 },
    { name: 'Guinness Draught', category: 'Beer', price: 8, stock: 100 },
    { name: 'Mount Gay XO Rum', category: 'Rum', price: 70, stock: 15 }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/y9e_verse');
        
        // Clear existing data
        await MenuItem.deleteMany({});
        await User.deleteMany({ role: { $in: ['admin', 'manager'] } });

        // Add Menu Items
        await MenuItem.insertMany(menuItems);
        console.log('Menu seeded!');

        // Add Admin
        const adminPass = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'System Admin',
            email: 'admin@y9everse.com',
            password: adminPass,
            role: 'admin'
        });
        console.log('Admin user created: admin@y9everse.com / admin123');

        // Add Manager
        const managerPass = await bcrypt.hash('manager123', 10);
        await User.create({
            name: 'Main Manager',
            email: 'manager@y9everse.com',
            password: managerPass,
            role: 'manager'
        });
        console.log('Manager user created: manager@y9everse.com / manager123');

        mongoose.connection.close();
    } catch (err) {
        console.error(err);
    }
}

seed();
