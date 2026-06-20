import React from 'react';
import NavigationButtons from '../components/NavigationButtons';
import LiveTrivia from '../components/LiveTrivia';
import {useState, useEffect} from 'react';
import { Body, Headings, Subhead, Api, TriviaButton } from '../components/styles/HomeStyle';

function Home() {
    const [trivia, setTrivia] = useState(null);

    const handleClick = async () => {
        async function fetchAPI() {
            const response = await fetch('https://opentdb.com/api.php?amount=1');
            const data = await response.json();
            console.log(data)
            if(data.response_code !== 5){
                const [triviaQuestion] = data.results;
            setTrivia(triviaQuestion);
            } else {
                console.log('Loading Trivia')
                fetchAPI();
            }
        }
        fetchAPI();
    };

    useEffect(() => {
        async function fetchAPI() {
            const response = await fetch('https://opentdb.com/api.php?amount=1');
            const data = await response.json();
            console.log(data)
            if(data.response_code !== 5){
                const [triviaQuestion] = data.results;
            setTrivia(triviaQuestion);
            } else {
                console.log('Loading Trivia')
                fetchAPI();
            }
        }
        fetchAPI();
    }, []);

    return (
        <Body>
            <Headings>Welcome to the ultimate destination for hosting unforgettable trivia nights!
                Get ready to spark excitement, challenge minds, and create unforgettable memories
                with our curated collection of brain-teasing questions. Whether you're a seasoned 
                quizmaster or a first-time host, we've got everything you need to elevate your trivia experience.
            </Headings>
            <Headings>Let the fun begin!</Headings>
            <NavigationButtons />
            <Api>
                <Subhead>Can't wait to start the fun? See if you know the answer to the question
                below, then press the button to try again!</Subhead>
                {trivia && <LiveTrivia 
                    question={trivia.question}
                    answer={trivia.correct_answer}/>}
                <TriviaButton onClick={handleClick}>Give Me More Trivia!</TriviaButton>        
            </Api>
        </Body>
    );
};
export default Home;