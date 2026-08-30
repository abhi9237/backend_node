import mongoose from "mongoose"
import { DB_NAME } from "../constant.js"

const connectDB = async () => {
    try {

        const connectionInstance = mongoose.connect(`${process.env.MONGODB_URI?.trim()}/${DB_NAME}`)

        console.log("Mongo Db connected", (await connectionInstance).connection.host);

    } catch (error) {
        console.log("Error", '${process.env.MONGODB_URI?.trim()}/${DB_NAME}');
        console.log("Error Conecting Database", error);

    }
}

export default connectDB;