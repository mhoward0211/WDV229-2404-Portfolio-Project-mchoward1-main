import React from 'react';

const Input = props => {
    return (
        <input
            id={props.id}
            type={props.inputType}
            name={props.name}
            value={props.value}
            onChange={props.onChange}
        />
    )
}

export default Input;