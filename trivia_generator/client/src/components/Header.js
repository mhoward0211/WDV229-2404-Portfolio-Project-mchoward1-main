import React from 'react';
import logo from '../img/header.png';
import smLogo from '../img/smLogo.png';
import HeaderNav from './HeaderNav';
import {Img, Heading, Logo, Right} from './styles/HeaderStyle';



const Header = () => {
    return(
        <Heading>
            <Img src={smLogo} alt='Trivia Masterminds Small Logo'></Img>
            <Logo src={logo} alt="Logo"/>
            <Right>
                <p><HeaderNav /></p>
            </Right>
        </Heading>
    )
}

export default Header;


