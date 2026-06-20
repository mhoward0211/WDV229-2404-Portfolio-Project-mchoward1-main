import React from 'react';
import Links from './styles/NavLinks';
import styled from 'styled-components';
import Breakpoints from './styles/Breakpoints';


function HeaderNav() {
    return(
        <Div>
            <Links to='/'>Home</Links>
            <Links to='/questions'>Trivia Questions</Links>
            <Links to='/rules'>Trivia Rules</Links>
        </Div>
    )
};

export default HeaderNav;

const Div = styled.div `
        display: flex;
        flex-direction: row;
        justify-content: space-around;

        @media only screen and ${Breakpoints.device.xl} {
            flex-direction: column;
        };
        @media only screen and ${Breakpoints.device.sm} {
            flex-direction: row;
        };
        
        
    `;





