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
};

const Button: React.FC<ButtonProps> = ({
    link,
    text,
    className,
    form,
    onClick,
    fontWeight,
}) => {
    const navigate = useNavigate();
    if (!onClick) {
        onClick = () => {
            if (link) navigate(link);
        };
    }

    const buttonStyle = {
        fontWeight: fontWeight || 'bold',
    };

    return (
        <button
            type="submit"
            className={className}
            form={form}
            onClick={onClick}
            style={buttonStyle}
        >
            {text}
        </button>
    );
};

export default Button;
