import React from 'react';
import logo from '../img/header.png';
import { Link } from 'react-router-dom';
import FooterNav from './FooterNav';
import { Logo, Heading, Right, Submission } from './styles/FooterStyle';

const Footer = () => {
    return(
        <Heading>
            <Logo src={logo} alt='Logo'/>
            <div>
                <h4>Have a great trivia question?</h4>
                <h4>Click {<Submission to='/submission'>Here</Submission>} to 
                share it with us!</h4>
            </div>
            <Right><FooterNav /></Right>
        </Heading>
    )
}

export default Footer;

const styles = {
    middle: {
        width: '15%',
        marginLeft: '4%'
    },
};
