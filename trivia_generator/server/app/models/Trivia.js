const mongoose = require('mongoose');

const triviaSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        minLength: 4,
        maxLength: 20
    },
    question: {
        type: String,
        required: true,
        minLength: 10,
        maxLength: 250
    },
    answer: {
        type: String,
        required: true,
        minLength: 1,
        maxLength: 100
    }
});

module.exports = mongoose.model('Trivia', triviaSchema);