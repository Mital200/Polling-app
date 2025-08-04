const mongoose = require("mongoose");

const db_url = process.env.MONGO_URL;

main().then((res) => {
    console.log("mongoose connected");
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect(db_url);
}