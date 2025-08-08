import s from './FormBuild.module.scss'
import {useFormContext} from "@/features/FormPageContent";
import {Button, ButtonTheme} from "@/shared/ui/Button";
import {FormEvent} from "react";
import {Input} from "@/shared/ui/Input";
import {Textarea} from "@/shared/ui/Textarea";
import {Checkbox} from "@/shared/ui/Checkbox";

interface FormBuildProps {
    className?: string;
}

export const FormBuild = (props: FormBuildProps) => {
    const {
      className = ''
    } = props

    const {state, setIsBuild} = useFormContext()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    }

    return (
        <form
          className={`${s.FormBuild} ${className}`}
          onSubmit={handleSubmit}
        >
            {Array.from({length: state.input}).map((_, i) => (
                <Input key={`input-${i}`} name={`input-${i}`} />
            ))}
            {Array.from({length: state.textarea}).map((_, i) => (
                <Textarea key={`textarea-${i}`} name={`textarea-${i}`} />
            ))}
            {Array.from({length: state.checkbox}).map((_, i) => (
                <Checkbox key={`checkbox-${i}`} name={`checkbox-${i}`} />
            ))}
            <div className={s.formBuildControls}>
                <Button type="submit">Отправить</Button>
                <Button type="button" onClick={() => setIsBuild(false)} theme={ButtonTheme.red}>Отмена</Button>
            </div>
        </form>
    );
};