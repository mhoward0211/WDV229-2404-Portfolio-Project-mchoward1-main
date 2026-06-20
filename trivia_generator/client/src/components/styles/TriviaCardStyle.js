import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Card = styled.div`
    background-color: #FF0000;
    color: #F7F7F7;
    border-radius: 2%;
    padding: 2%;
    padding-bottom: 4%;
    text-align: center;
    width: 40rem;

    @media only screen and ${Breakpoints.device.md}{
        width: 30rem;
    };

    @media only screen and ${Breakpoints.device.sm}{
        width: 20rem;
    };
`

export const Info = styled.p `
    font-size: 18px;
    text-align: center;
    font-weight: bold
`