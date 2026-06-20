import styled from 'styled-components';
import Breakpoints from './Breakpoints';

export const Form = styled.form `
    display: flex;
    flex-direction: column;
    margin-bottom: 15%;
    margin-top: 5%;
    justify-content: center;
    align-items: center;
    
`
export const LineItem = styled.div `
    margin-bottom: 2%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    @media only screen and ${Breakpoints.device.xl} {
        flex-direction: column;
        justify-content: left;
    };
`
export const Label = styled.label `
    font-size: 24px;
    font-weight: bold;
    margin-right: 2%;

    @media only screen and ${Breakpoints.device.xl} {
        text-align: left;
        margin-right: 0;
        margin-bottom: 1%
    };

    @media only screen and ${Breakpoints.device.md} {
        font-size: 20px;
    };
`
export const Input = styled.input `
    margin: 1%;
    padding: 2%;
    width: 30rem;

    @media only screen and ${Breakpoints.device.sm}{
        font-size: 14px;
        width: 100%;
    };
`
export const Submit = styled.input `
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