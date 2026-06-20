const Trivia = require('../models/Trivia');

const getAllTrivia = async (req, res) => {
    const trivia = await Trivia.find({});
    res.status(200).json({data: trivia, success: true, message: `${req.method} - Request to Trivia Endpoint`});
}

const getTriviaById = async (req, res) => {
    const { id } = req.params;
    const trivia = await Trivia.findById(id)
    res.status(200).json({data: trivia, success: true, id: req.params.id})
}

const getTriviaCategory = (req, res) => {
    const {cat} = req.params;
    const category = Trivia.find({'category': req.params})
    console.log('request made');
    res.status(200).json({data: category, success: true, category: req.params.category})
}

const createTrivia = async (req, res) => {
    const newTrivia = await Trivia.create(req.body);
    console.log('Data  >>>', newTrivia);
    res.status(200).json({success: true, message: `${req.method} - Request to Trivia Endpoint`});
}

const updateTrivia = async (req, res) => {
    const { id } = req.params;
    const trivia = await Trivia.findByIdAndUpdate(id, req.body, {new: true});
    res.status(200).json({data: trivia, success: true, message: `${req.method} - Request to Trivia Endpoint`});
}

const deleteTrivia = async (req, res) => {
    const { id } = req.params;
    const trivia = await Trivia.findByIdAndDelete(id);
    res.status(200).json({data: trivia, success: true, message: `${req.method} - Request to Trivia Endpoint`});
}

module.exports = {
    getAllTrivia,
    getTriviaById,
    createTrivia,
    updateTrivia,
    deleteTrivia,
    getTriviaCategory
}