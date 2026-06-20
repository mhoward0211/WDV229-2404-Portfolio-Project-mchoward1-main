import React from 'react';
import {getTrivia} from '../services/triviaService';
import TriviaDb from '../components/TriviaDb';
import {useState, useEffect} from 'react';
import { Article, Subhead, Trivia, Category, Question } from '../components/styles/QuestionsStyle';


function Questions() {
    const [trivia, setTrivia] = useState([]); // Initial state is an empty array

    useEffect(() => {
        const fetchData = async () => {
            try {
                const results = await getTrivia();
                const { data } = results.data; // Destructure data from results.data
                setTrivia(data);
            } catch (error) {
                console.error("Error fetching trivia:", error);
                // Handle errors appropriately
            }
        };

        fetchData();
    }, []); // Empty dependency array to fetch only once


    return (
        <Article>
            <h2>Trivia Questions, Built for You</h2>
            <Subhead>
                <Category>Category:</Category>
                <Question>Question:</Question>
                <h3>Answer:</h3>
            </Subhead>
            <Trivia>
                {trivia.length > 0 && trivia.map((triviaItem) => (
                    <TriviaDb
                        key={triviaItem.id} // Assuming each object has an "id" property
                        category={triviaItem.category}
                        question={triviaItem.question}
                        answer={triviaItem.answer}

                    />
                ))}
            </Trivia>
        </Article>
    );
}
export default Questions;
