const mongoose = require("mongoose");

const useSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
     last_name: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true,
        unique: true
    },
     gender: {
        type: String,
        required: true
    },
        ip_address: {
        type: Number,
        required: true
    },
},{timestamps: true})

const user = mongoose.model("user",useSchema);

modules.export = User;