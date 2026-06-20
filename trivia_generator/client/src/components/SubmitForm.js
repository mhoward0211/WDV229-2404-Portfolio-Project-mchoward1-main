import React from 'react';
import { Form, LineItem, Label, Input, Submit } from './styles/SubmitFormStyle';

const SubmitForm = props => {
    return(
        <Form onSubmit={props.addTrivia}>
            <p> Instructions: Please input one of our categories: General, Entertainment, Sports, Animals, Food and Drink, Kid Friendly, Geography,
                Science, or Funny. Then type in your question, followed by the answer, and hit submit! Easy peasy!
            </p>
            <LineItem>
                <Label>Category: </Label>
                <Input 
                    id='category'
                    type='text'
                    placeholder='Category'
                    value={props.category}
                    name='category'
                    onChange={props.categoryInput}
                />
            </LineItem>
            <LineItem>
                <Label>Question: </Label>
                <Input 
                    id='question'
                    type='text'
                    placeholder='Question'
                    value={props.question}
                    name='question'
                    onChange={props.questionInput}
                />
            </LineItem>
            <LineItem>
                <Label>Answer: </Label>
                <Input 
                    id='answer'
                    type='text'
                    placeholder='Answer'
                    value={props.answer}
                    name='answer'
                    onChange={props.answerInput}
                />
            </LineItem>
            <Submit type='submit' value='Submit'></Submit>
        </Form>
    )
};

export default SubmitForm;
