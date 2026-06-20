import axios from 'axios';


export const getTrivia = async() => {
    console.log('Real Get')
    return await axios.get('http://localhost:3000/trivia/api')
};



export const saveTrivia = async (category, question, answer) => {
    console.log('Real Post - Save')
    return await axios.post('http://localhost:3000/trivia/api/', {
            category: category,
            question: question,
            answer: answer }, 
            { timeout: 5000 });
};

