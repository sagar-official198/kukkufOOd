const mongoose = require('mongoose');

const mongoURI = 'mongodb+srv://sagar-official198:Sagar%40198@cluster0.khk8mnw.mongodb.net/FoodOrder?retryWrites=true&w=majority&appName=Cluster0';

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB Connected");

    // Fetch "fooditems"
    const foodItemsData = await mongoose.connection.db.collection("fooditems").find({}).toArray();

    // Fetch "category"
    const foodCategoryData = await mongoose.connection.db.collection("category").find({}).toArray();

    // Store in global
    global.fooditems = foodItemsData;
    global.foodCategory = foodCategoryData;

    //console.log("Data Fetched Successfully");
    // Optionally log to confirm
    // console.log(global.fooditems);
    // console.log(global.foodCategory);

  } catch (err) {
    console.error("MongoDB Connection Error:", err);
  }
};

module.exports = mongoDB;
