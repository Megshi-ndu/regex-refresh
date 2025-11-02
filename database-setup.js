const mongoose = require('mongoose');
require('dotenv').config();

// Import your models (make sure they're defined in your models)
const User = require('./models/User'); // Adjust path as needed
const CarbonCredit = require('./models/CarbonCredit');
const Transaction = require('./models/Transaction');

async function setupDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/regfresh', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('✅ Connected to MongoDB');
        
        // List all collections
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('📁 Collections:', collections.map(c => c.name));
        
        // Create indexes
        await mongoose.connection.db.collection('users').createIndex({ email: 1 }, { unique: true });
        await mongoose.connection.db.collection('carboncredits').createIndex({ farmerId: 1 });
        await mongoose.connection.db.collection('transactions').createIndex({ createdAt: -1 });
        
        console.log('✅ Database indexes created');
        
        // Count existing documents
        const userCount = await mongoose.connection.db.collection('users').countDocuments();
        const creditCount = await mongoose.connection.db.collection('carboncredits').countDocuments();
        const transactionCount = await mongoose.connection.db.collection('transactions').countDocuments();
        
        console.log(`📊 Document counts - Users: ${userCount}, Credits: ${creditCount}, Transactions: ${transactionCount}`);
        
        // Insert sample data if no users exist
        if (userCount === 0) {
            console.log('📝 Inserting sample data...');
            
            // Create a sample user (password will be hashed by your User model)
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('password123', 12);
            
            const sampleUser = new User({
                name: "Demo Farmer",
                email: "demo@regfresh.com",
                phone: "+254700000001",
                password: hashedPassword,
                role: "farmer",
                carbonCredits: 100,
                tokens: 300,
                nfts: ["NFT-12345", "NFT-67890"],
                walletAddress: "0x742Ef6b6c8B6fB8c8Bf8B6f8B6f8"
            });
            
            await sampleUser.save();
            console.log('✅ Sample user created:', sampleUser.email);
            
            // Create sample carbon credit
            const sampleCredit = new CarbonCredit({
                farmerId: sampleUser._id,
                amount: 25,
                verificationStatus: "verified",
                method: "agroforestry",
                location: {
                    latitude: -1.2921,
                    longitude: 36.8219
                }
            });
            
            await sampleCredit.save();
            console.log('✅ Sample carbon credit created');
            
            // Create sample transaction
            const sampleTransaction = new Transaction({
                from: null, // System
                to: sampleUser._id,
                amount: 300,
                type: "initial_tokens",
                status: "completed"
            });
            
            await sampleTransaction.save();
            console.log('✅ Sample transaction created');
        }
        
        console.log('✅ Database setup completed successfully');
        
    } catch (error) {
        console.error('❌ Database setup failed:', error);
    } finally {
        // Close connection
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed');
    }
}

// Run setup if this file is executed directly
if (require.main === module) {
    setupDatabase();
}

module.exports = setupDatabase;