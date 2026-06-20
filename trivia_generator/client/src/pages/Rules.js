import React from 'react';
import { Heading, RulesSection } from '../components/styles/RulesStyle';

function Rules() {
    return (
        <div>
            <Heading>
                <h1>General Trivia Rules</h1>
            </Heading>
            <RulesSection>
                <p>Rule 1: The Quizmaster is ALWAYS right!</p>
                <p>Rule 2: There will be 10 rounds consisting of 10 questions each,
                    select a Captain to be responsible for turning in your answer sheet.</p>
                <p>Rule 3: Write your team name on the top of each sheet. On the sheet for
                    round 1, write how many points you think your team will get right.</p>
                <p>Rule 4: NO CHEATING! This means no use of cell phones or any other electronic device.</p>
                <p>Rule 5: This is trivia, not a spelling bee. There is no penalty for incorrect spelling, 
                    but please try to get it as close as possible for the judges' sake.</p>
                <p>Rule 6: The Quizmaster is allowed to sample any food or drink on your table. If you
                    have an issue with this, refer to Rule 1.</p>
                <p>Rule 7: Watch your volume, that table next to you looks shady, don't give them a free
                    answer. You can however, say wrong answers as loud as you want.</p>
                <p>Rule 8: Have Fun!</p>
            </RulesSection>
        </div>
        
    )
}

export default Rules;