import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Button.css';

type ButtonProps = {
    link?: string;
    text: string;
    className?: string;
    form?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onClick?: any;
    fontWeight?: string | number;
    color?: string;
    disabled?: boolean;
    type?: 'button' | 'submit';
};

const Button: React.FC<ButtonProps> = ({
    link,
    text,
    className,
    form,
    onClick,
    fontWeight,
    color,
    disabled,
    type,
}) => {
    const navigate = useNavigate();
    if (!onClick) {
        onClick = () => {
            if (link) navigate(link);
        };
    }

    const buttonStyle = {
        fontWeight: fontWeight || 'bold',
        backgroundColor: color,
    };

    return (
        <button
            type={type || 'button'}
            className={className}
            form={form}
            onClick={onClick}
            style={buttonStyle}
            disabled={disabled}
        >
            {text}
        </button>
    );
};

export default Button;
