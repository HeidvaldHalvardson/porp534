import s from './FormCreate.module.scss'
import {Input} from "@/shared/ui/Input";
import {Button} from "@/shared/ui/Button";
import {useFormContext} from "@/features/FormPageContent";
import {FormEvent} from "react";

interface FormCreateProps {
    className?: string;
}

export const FormCreate = (props: FormCreateProps) => {
    const {
      className = ''
    } = props

    const {state, setInput, setTextarea, setCheckbox, setIsBuild} = useFormContext()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsBuild(true)
    };

    return (
        <form
          className={`${s.FormCreate} ${className}`}
          onSubmit={handleSubmit}
        >
            <Input label="input" name="input" value={state.input} type="number" onChange={setInput} />
            <Input label="textarea" name="textarea" value={state.textarea} type="number" onChange={setTextarea} />
            <Input label="checkbox" name="checkbox" value={state.checkbox} type="number" onChange={setCheckbox} />
            <Button type="submit">BUILD</Button>
        </form>
    );
};