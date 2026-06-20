import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Article = styled.article `
    display: flex;
    flex-direction: row;
    margin-bottom: 5%;

    @media only screen and ${Breakpoints.device.lg}{
        flex-direction: column;
        align-items: evenly;
    };
`;

export const Category = styled.div`
    width: 10rem;

    @media only screen and ${Breakpoints.device.lg}{
        padding-left: 0;
        width: 100%;
        margin-bottomm: 10rem;
    };

    @media only screen and ${Breakpoints.device.sm}{
        width: auto;
    };
`

export const Question = styled.div `
    width: 36rem;
    text-align: left;
    padding-left: 2%

    @media only screen and ${Breakpoints.device.lg}{
        padding-left: 0;
        width: 100%
    };

    @media only screen and ${Breakpoints.device.sm}{
        padding-left: 0;
        width: auto;
    };
`

export const Answer = styled.div `
    width: 30%;
    padding-left: 7%;

    @media only screen and ${Breakpoints.device.lg}{
        padding-left: 0%;
        width: 100%;
    };

    @media only screen and ${Breakpoints.device.sm}{
        padding-left: 0;
        width: auto;
    };
`

export const Label = styled.h3 `
    width: 13%;
    display: none;

    @media only screen and ${Breakpoints.device.lg}{
        display: initial;
        margin-right: 2%;
    };
`