import React from 'react';
import { Article, Category, Question, Answer, Label } from './styles/TriviaDBStyle';

const TriviaDb = ({ category, question, answer }) => {

    // No need for useEffect here
    return (
            <Article>
                <Category>                
                    <Label>Category:</Label>
                    {category}
                </Category>
                <Question>
                    <Label>Question:</Label>
                    {question}
                </Question>
                <Answer>
                    <Label>Answer:</Label>
                    {answer}
                </Answer>
            </Article>
    );

};

export default TriviaDb;

const styles = {
    section: {
        width: '60%',
        marginLeft: '4%',
        marginRight: '4%'
    },
    catSection: {
        width: '10%'
    },
    ansSection: {
        width: '30%',
        paddingLeft: '2%'
    },
    paragraph: {
        textAlign: 'left',
        width: '100%'
    }
}
