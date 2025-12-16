const mongoose = require("mongoose");

// MongoDB connection URL
const MONGO_URI = "mongodb://localhost:27017/Week8";

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

// Handle connection errors
db.on("error", function (err) {
  console.log("Error occurred during connection:", err);
});

// Connection success
db.once("connected", function () {
  console.log(`Connected to ${MONGO_URI}`);
});

// ---------------- SCHEMA ----------------
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  Gender: String,
  Salary: Number,
});

// ---------------- MODEL ----------------
const person_doc = mongoose.model(
  "modelname",
  PersonSchema,
  "personCollection"
);

// ---------------- TASK 1: CREATE ONE DOCUMENT ----------------
const doc1 = new person_doc({
  name: "Jacky",
  age: 36,
  Gender: "Male",
  Salary: 3456,
});

doc1
  .save()
  .then((doc) => {
    console.log("Single document inserted:", doc);
  })
  .catch((err) => {
    console.error(err);
  });

// ---------------- TASK 2: INSERT MANY DOCUMENTS ----------------
const manypersons = [
  { name: "Simon", age: 42, Gender: "Male", Salary: 3456 },
  { name: "Neesha", age: 23, Gender: "Female", Salary: 1000 },
  { name: "Mary", age: 27, Gender: "Female", Salary: 5402 },
  { name: "Mike", age: 40, Gender: "Male", Salary: 4519 },
];

person_doc
  .insertMany(manypersons)
  .then(() => {
    console.log("Multiple documents inserted");
  })
  .catch((error) => {
    console.log(error);
  });

// ---------------- TASK 3: FIND ALL (LIMIT 5) ----------------
person_doc
  .find({})
  .sort({ Salary: 1 })
  .select("name Salary age")
  .limit(5)
  .exec()
  .then((docs) => {
    console.log("Showing multiple documents");
    docs.forEach((doc) => {
      console.log(doc.age, doc.name);
    });
  })
  .catch((err) => {
    console.error(err);
  });

// ---------------- TASK 4: FIND WITH FILTER ----------------
let givenage = 30;

person_doc
  .find({ Gender: "Female", age: { $gte: givenage } })
  .sort({ Salary: 1 })
  .select("name Salary age")
  .exec()
  .then((docs) => {
    console.log("Filtered results:");
    docs.forEach((doc) => {
      console.log(doc.age, doc.name);
    });
  })
  .catch((err) => {
    console.error(err);
  });

// ---------------- TASK 5: COUNT DOCUMENTS ----------------
person_doc
  .countDocuments()
  .exec()
  .then((count) => {
    console.log("Total documents count:", count);
  })
  .catch((err) => {
    console.error(err);
  });

// ---------------- TASK 6: DELETE DOCUMENTS ----------------
person_doc
  .deleteMany({ age: { $gte: 25 } })
  .exec()
  .then((result) => {
    console.log("Deleted documents:", result.deletedCount);
  })
  .catch((error) => {
    console.log(error);
  });

// ---------------- TASK 7: UPDATE DOCUMENTS ----------------
person_doc
  .updateMany({ Gender: "Female" }, { Salary: 5555 })
  .exec()
  .then((result) => {
    console.log("Updated documents:", result.modifiedCount);
  })
  .catch((error) => {
    console.log(error);
  });
