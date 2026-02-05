const mongoose = require('mongoose');

const uri = "mongodb://muhammadshayan:Mongodb@ac-n3olra6-shard-00-00.mme8zhq.mongodb.net:27017,ac-n3olra6-shard-00-01.mme8zhq.mongodb.net:27017,ac-n3olra6-shard-00-02.mme8zhq.mongodb.net:27017/?ssl=true&replicaSet=atlas-mme8zhq-shard-0&authSource=admin&retryWrites=true&w=majority";

async function run() {
  try {
    console.log("Attempting to connect with Mongoose (Standard URI)...");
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
