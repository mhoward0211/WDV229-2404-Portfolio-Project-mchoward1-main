import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Section = styled.section `
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
`
export const Heading = styled.h2 `
    font-size: 32px;

    @media only screen and ${Breakpoints.device.sm} {
        font-size: 24px;
    };
`
export const Subhead = styled.h4 `
    font-size: 24px;

    @media only screen and ${Breakpoints.device.sm} {
        font-size: 18px;
    };
`