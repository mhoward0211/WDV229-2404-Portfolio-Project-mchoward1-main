import React from 'react';

const GenButton = props => {
    return(
        <button style={styles.button}>{props.text}</button>
    );
};

export default GenButton;

const styles = {
    button: {
        background: '#00008B',
        color: '#F5F5F5',
        borderRadius: '5%',
        padding: '.5rem',
        margin: '5%',
        border: 'solid',
        borderColor: '#1F73B7',
        fontSize: '16px',
        width: '100%'
    }
};