import React from 'react';
import NavButton from './buttons/NavButton';
import { Link } from 'react-router-dom';
import { Buttons } from './styles/NavigationButtonsStyle';

const NavigationButtons = () => {
    return (
        <Buttons>
            <Link to='/'><NavButton navText='Home' /></Link>
            <Link to='/questions'><NavButton navText='Question List' /></Link>
            <Link to='/rules'><NavButton navText='Rules' /></Link>
        </Buttons>
    )
};

export default NavigationButtons;

