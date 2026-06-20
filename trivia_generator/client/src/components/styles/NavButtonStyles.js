import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const NavButtonStyled = styled.button `
    background-color: #00008B;
    color: #F7F7F7;
    border-radius: 5%;
    padding: 0.5rem;
    margin: 1%;
    border: solid;
    border-color: #1F73B7;
    height: 4rem;
    width: 9rem;
    font-size: 16px;
    &:hover {
        background-color: #F7F7F7;
        color: #00008B;
    }
    &:active {
        background-color: #00008B;
        color: #F7F7F7;
    }

    @media only screen and ${Breakpoints.device.md}{
        font-size: 14px;
        height: 3rem;
        width: 7rem;
    };

    @media only screen and ${Breakpoints.device.sm}{
        font-size: 14px;
        height: 3rem;
        width: 7rem;
        margin-bottom: 5%
    };
`