import mongoose from "mongoose";

const connectionDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ mongoDB connected");
        console.log("Database:", mongoose.connection.name);

    } catch (error) {
        console.error("❌ mongoDB connection failed", error);
    }
};

export default connectionDB;