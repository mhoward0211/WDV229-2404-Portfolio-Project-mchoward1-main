import React from 'react';

const SubmitButton = (props) => {
    return(
        <input type='submit' value='Submit' style={styles.submitButton} />
    )
};

export default SubmitButton;

const styles = {
    submitButton: {
        background: '#00008B',
        color: '#F5F5F5',
        borderRadius: '10%',
        padding: '.5rem',
        margin: '1%',
        border: 'solid',
        borderColor: '#1F73B7'
    }
};