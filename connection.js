import mongoose from "mongoose";

const connectToDB = (url) => {
    mongoose.connect(url)
    .then(() => console.log(`Database connected`))
    .catch((err) => console.log(`Mongo Error: ${err}`))
}

export {
    connectToDB
}

