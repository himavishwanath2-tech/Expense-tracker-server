import mongoose from "mongoose"
//const MONGO_URI="mongodb://localhost:27017/expensecurd"
const MONGO_URI="mongodb+srv://himavishwanath2_db_user:himavishwanath@cluster0.4rpmcuz.mongodb.net/expensecurd"

const connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URI)
        console.log("mongodb connected")
        } catch (error) {
        console.log(error)
        
    }
}
export default connectDb;