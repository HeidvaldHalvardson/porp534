import s from './Checkbox.module.scss';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    label?: string;
    messageError?: string;
    id?: string;
}

export const Checkbox = (props: CheckboxProps) => {
    const {className,
        label,
        messageError,
        id,
        ...otherProps} = props
    return (
        <div className={`${s.Checkbox} ${className}`}>
            <div className={s.inputWrapper}>
                <input
                    id={id}
                    type="checkbox"
                    className={`${s.input} ${messageError && s.input__error}`}
                    {...otherProps}
                />
            </div>
            <label className={s.label} htmlFor={id}>
                {label}
            </label>
            {messageError && <span className={s.error}>{messageError}</span>}
        </div>
    );
};
