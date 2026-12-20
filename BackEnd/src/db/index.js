import mongoose from "mongoose"
import dns from "dns"

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${process.env.DB_NAME}`)
        console.log(`\n MongoDB connected ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error("ERROR: ",error);
        process.exit(1);
    }
}

export default connectDB