import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Breakpoints from './Breakpoints';

const Links = styled(Link)`
    color: #F7F7F7;
    font-size: 20px;
    font-weight: bold;
    text-decoration: none;
    &:hover {
        color: #00008B;
    };
    &:active {
        color: #F7F7F7
    };

    @media only screen and ${Breakpoints.device.xl} {
        margin-bottom: 2%;
        color: #F7F7F7;
        font-size: 16px;
        font-weight: bold;
        text-decoration: none;
        &:hover,
        &:focus {
            color: #00008B;
        };
        &:active {
            color: #F7F7F7
        };
    };
`;


export default Links;