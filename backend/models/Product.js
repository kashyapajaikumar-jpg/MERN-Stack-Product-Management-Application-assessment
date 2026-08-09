const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 100
    },
    price: {
        type: Number,
        required: true,
        min: 1
    },
    image: {
    type: String,
    required: true,
    match: /^https?:\/\/.+/
},
    rating: {
        type: Number,
        required: true,
        min: 0,
        max: 5
    }
});

module.exports = mongoose.model("Product", productSchema);