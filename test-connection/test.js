const mongoose = require('mongoose');

const uri = "mongodb+srv://muhammadshayan:Mongodb@cluster0.mme8zhq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function run() {
  try {
    console.log("Attempting to connect with Mongoose...");
    await mongoose.connect(uri);
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.log("Connection failed!");
    console.dir(error);
  } finally {
    await mongoose.disconnect();
  }
}
run().catch(console.dir);
