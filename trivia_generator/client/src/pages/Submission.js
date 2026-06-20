import React, {useState} from 'react';
import SubmitForm from '../components/SubmitForm';
import { saveTrivia } from '../services/triviaService';
import { Section, Heading, Subhead } from '../components/styles/SubmissionStyle';

function Submission() {
    const [category, setCategory] = useState('');
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');

    const categoryInput = e => {
        setCategory(e.target.value);
    };
    const questionInput = e => {
        setQuestion(e.target.value);
    };
    const answerInput = e => {
        setAnswer(e.target.value);
    };
    const addTrivia = e => {
        e.preventDefault();
        saveTrivia(category, question, answer)
            .then(result => {
                console.log(result);
                setCategory('');
                setQuestion('');
                setAnswer('');
            })
            .catch(err => {
                console.log('Error:', err)
            });
    };
    return(
        <Section>
            <Heading>Submit Your Trivia Questions!</Heading>
            <Subhead>Do you have a great trivia question you'd like to share with everyone? Submit it below to add it
                to our growing database of questions. Your fellow Trivia Nuts will thank you later.</Subhead>
            <SubmitForm 
                addTrivia={(e) => addTrivia(e)}
                categoryInput={categoryInput}
                questionInput={questionInput}
                answerInput={answerInput}
            />
        </Section>
    )
}
export default Submission;