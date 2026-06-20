import React from 'react';
import { Card, Info } from './styles/TriviaCardStyle';

const LiveTrivia = (props) => { 

    return(
        <Card>
            <Info> Question:</Info> 
            {props.question}
            <Info> Correct Answer:</Info>
            {props.answer} 
        </Card>
    )
}

export default LiveTrivia;
