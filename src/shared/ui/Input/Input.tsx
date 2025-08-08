import {useState} from 'react';

import {ReactComponent as Eye} from '@/shared/assets/eye.svg';

import s from './Input.module.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    label?: string;
    messageError?: string;
    id?: string;
}

export const Input = (props: InputProps) => {
    const {
        className,
        label,
        type = 'text',
        messageError,
        id,
        ...otherProps
    } = props

    const [inputType, setInputType] = useState(type);

    const togglePassword = () => {
        setInputType(inputType === 'password' ? 'text' : 'password');
    };

    return (
        <div className={`${s.Input} ${className}`}>
            {label && (
                <label className={s.label} htmlFor={id}>
                    {label}
                </label>
            )}
            <div>
                <div className={s.inputWrapper}>
                    <input
                        id={id}
                        type={inputType}
                        className={`${s.input} ${messageError && s.input__error}`}
                        {...otherProps}
                    />
                    {type === 'password' && (
                        <div className={s.eye} onClick={togglePassword}>
                            <Eye />
                        </div>
                    )}
                </div>
                {messageError && <span className={s.error}>{messageError}</span>}
            </div>
        </div>
    );
};
