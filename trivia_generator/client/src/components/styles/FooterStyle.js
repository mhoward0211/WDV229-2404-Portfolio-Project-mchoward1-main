import styled from 'styled-components';
import Breakpoints from './Breakpoints';
import { Link } from 'react-router-dom';

export const Logo = styled.img `

    width: 20%;

    @media only screen and ${Breakpoints.device.md}{
        width: 50%;
        padding-left: 0%
    };
    @media only screen and ${Breakpoints.device.sm} {
        width: 80%;
        margin-bottom: 2%;
    };
`

export const Heading = styled.header `
    padding: 2rem;
    margin: auto;
    background-color: #FF0000;
    color: #F7F7F7;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;


    @media only screen and ${Breakpoints.device.md}{
        flex-direction: column;
        justify-content: space-around;
    };

`;

export const Right = styled.div `
    width: 22%;

    @media only screen and ${Breakpoints.device.md}{
        width: 100%
    }

`;

export const Submission = styled(Link) `
color: #00008B;
&:hover {
    color: #F7F7F7;
};
&:active {
    color: #00008B;
};
`

