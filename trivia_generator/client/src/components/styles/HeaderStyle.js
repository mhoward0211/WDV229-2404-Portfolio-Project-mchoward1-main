import styled from 'styled-components';
import Breakpoints from './Breakpoints';

const Img = styled.img `
    width: 10%;
    
    @media only screen and ${Breakpoints.device.md}{
        display: none;
    }
`;

const Heading = styled.header `
    padding: 2rem;
    margin: auto;
    background-color: #FF0000;
    color: #F7F7F7;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;


    @media only screen and ${Breakpoints.device.md}{
        justify-content: space-around;
    };

    @media only screen and ${Breakpoints.device.sm}{
        flex-direction: column;
    }
`;

const Logo = styled.img `
    width: 50%;
    padding-left: 12%;

    @media only screen and ${Breakpoints.device.md}{
        width: 50%;
        padding-left: 0%
    };
    @media only screen and ${Breakpoints.device.sm} {
        width: 80%;
        margin-bottom: 2%;
    };
`
const Right = styled.div `
    width: 22%;

    @media only screen and ${Breakpoints.device.sm}{
        width: 100%
    }

`



export {Img, Heading, Logo, Right};
