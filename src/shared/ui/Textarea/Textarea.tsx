import s from './Textarea.module.scss';

interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    className?: string;
    label?: string;
    messageError?: string;
    id?: string;
}

export const Textarea = (props: TextareaProps) => {
    const {
        className = '',
        label,
        messageError,
        id,
        ...otherProps
    } = props

    return (
        <div className={`${s.Textarea} ${className}`}>
            <label className={s.label} htmlFor={id}>
                {label}
            </label>
            <textarea
                className={`${s.textarea} ${messageError && s.textarea__error}`}
                id={id}
                {...otherProps}
            ></textarea>

            {messageError && <span className={s.error}>{messageError}</span>}
        </div>
    );
};
