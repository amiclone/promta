import React from 'react';
import './Input.css';

export const Input = ({ label, className = '', ...props }) => {
    return (
        <div className="input-group">
            {label && <label className="input-label">{label}</label>}
            <input className={`input-field glass-input ${className}`} {...props} />
        </div>
    );
};

export const Textarea = ({ label, className = '', ...props }) => {
    return (
        <div className="input-group">
            {label && <label className="input-label">{label}</label>}
            <textarea className={`input-field glass-input textarea ${className}`} {...props} />
        </div>
    );
};
