'use client';
import type { ButtonHTMLAttributes, FC } from 'react';
import {useNavigate} from "react-router-dom";

import s from './Button.module.scss';

export enum ButtonTheme {
    primary = 'primary',
    red = 'red',
}

type LinkButtonProps = {
    to?: string;
    onClick?: never;
};

type ClickButtonProps = {
    to?: never;
    onClick?: () => void;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string;
    theme?: ButtonTheme;
} & (LinkButtonProps | ClickButtonProps);

export const Button: FC<ButtonProps> = ({
    className = '',
    theme = ButtonTheme.primary,
    onClick,
    to,
    children,
    ...otherProps
}) => {
    const navigate = useNavigate();

    const handleOnClick = () => {
        if (to) {
            navigate(to)
        }

        if (onClick) {
            onClick();
        }
    };

    return (
        <button
            className={`${s.Button} ${className} ${s[theme]}`}
            {...otherProps}
            onClick={handleOnClick}
        >
            {children}
        </button>
    );
};
