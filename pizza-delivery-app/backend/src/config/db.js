import mongoose from 'mongoose';

export const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI, {

            maxPoolszie: 10,
            serverSelectionTimeoutMS: 5000,

        });
        console.log(` MongoDb Connected: ${conn.connection.host}`);
    } catch (error){
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}
