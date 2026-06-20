import React from 'react';
import Links from './styles/NavLinks'
import styled from 'styled-components';
import Breakpoints from './styles/Breakpoints';

function FooterNav() {
    return(
        <Div>
            <Links to='/'>Home</Links>
            <Links to='/questions'>Trivia Questions</Links>
            <Links to='/rules'>Trivia Rules</Links>
        </Div>
    )
};

export default FooterNav;

const Div = styled.div `
        display: flex;
        flex-direction: row;
        justify-content: space-around;

        @media only screen and ${Breakpoints.device.xl} {
            flex-direction: column;
        };
        @media only screen and ${Breakpoints.device.md} {
            flex-direction: row;
            justify-content: space-evenly;
        };
        
        
    `;