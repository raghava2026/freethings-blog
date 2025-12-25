import mongoose from 'mongoose';

const Connection = async (username, password) => {
    const URL = process.env.DB || `mongodb://${username}:${password}@blog-app-shard-00-00.mongodb.net:27017,blog-app-shard-00-01.mongodb.net:27017,blog-app-shard-00-02.mongodb.net:27017/BLOG?ssl=true&replicaSet=atlas-shard-0&authSource=admin&retryWrites=true&w=majority`;
    try {
        await mongoose.connect(URL, { useNewUrlParser: true });
        console.log('Database connected successfully');
    } catch (error) {
        console.log('Error while connecting with the database ', error);
    }
};

export default Connection;
