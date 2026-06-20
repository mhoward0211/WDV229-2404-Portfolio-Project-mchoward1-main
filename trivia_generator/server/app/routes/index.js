const express = require('express');
const router = express.Router();
const {
    getAllTrivia,
    getTriviaById,
    getTriviaCategory,
    createTrivia,
    updateTrivia,
    deleteTrivia
} = require('../controller/triviaController')

router.get("/", getAllTrivia);

router.get("/:id", getTriviaById);

router.get('/cat/:category', getTriviaCategory)

router.post("/", createTrivia)

router.put('/:id', updateTrivia)

router.delete('/:id', deleteTrivia)

module.exports = router;