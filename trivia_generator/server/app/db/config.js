const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI, {
            useUnifiedTopology: true,
        });
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDB;