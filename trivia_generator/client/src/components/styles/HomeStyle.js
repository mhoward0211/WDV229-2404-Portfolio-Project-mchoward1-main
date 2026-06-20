import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Body = styled.div `
    width: 80%;
    margin-bottom: 4%;

    @media only screen and ${Breakpoints.device.lg}{
        width: 100%
    };
    @media only screen and ${Breakpoints.device.sm}{
        display: flex;
        flex-direction: column;
        align-items: center;
    };
`

export const Headings = styled.h3 `
    font-size: 24px;
    text-align: center;
    margin-bottom: 5%;

    @media only screen and ${Breakpoints.device.lg}{
        font-size: 20px;
    };

    @media only screen and ${Breakpoints.device.sm}{
        font-size: 18px;
        margin-bottom: 7%
    };
`

export const Api = styled.section `
    padding-top: 4%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 5%;
`
export const Subhead = styled.h4 `
    font-size: 20px;
    text-align: center;

    @media only screen and ${Breakpoints.device.lg}{
        font-size: 18px;
    };

    @media only screen and ${Breakpoints.device.sm}{
        font-size: 16px;
    };
`
export const TriviaButton = styled.button `
background-color: #00008B;
color: #F7F7F7;
border-radius: 5%;
padding: 0.5rem;
margin: 5%;
border: solid;
border-color: #1F73B7;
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
};

@media only screen and ${Breakpoints.device.sm}{
    font-size: 14px;
};
`