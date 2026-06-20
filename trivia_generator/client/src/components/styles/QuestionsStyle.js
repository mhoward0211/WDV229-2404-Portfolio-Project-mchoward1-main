import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Article = styled.article `
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%
`

export const Subhead = styled.section `
    display: flex;
    flex-direction: row;
    width:100%;
    margin-top: 3%;

    @media only screen and ${Breakpoints.device.lg}{
        display: none;
    };
`

export const Trivia = styled.div `
    display: flex;
    flex-direction: column;
    padding-bottom: 5%
    width: 100%
`
export const Category = styled.h3 `
    margin-right: 5%;
`
export const Question = styled.h3 `
    margin-right: 45%;
`