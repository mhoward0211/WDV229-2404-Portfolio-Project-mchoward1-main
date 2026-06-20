import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Buttons = styled.div `
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    padding: 2%;

    @media only screen and ${Breakpoints.device.sm} {
        flex-direction: column;
    };
`