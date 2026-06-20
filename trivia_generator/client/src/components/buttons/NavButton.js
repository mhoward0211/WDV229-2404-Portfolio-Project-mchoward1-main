import React from 'react';
import { NavButtonStyled } from '../styles/NavButtonStyles';


const NavButton = props => {
    return(
        <NavButtonStyled>{props.navText}</NavButtonStyled>
    )
};

export default NavButton;
