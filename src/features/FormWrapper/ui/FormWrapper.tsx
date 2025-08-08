import s from './FormWrapper.module.scss'
import {FormCreate} from "@/features/FormCreate";
import {useFormContext} from "@/features/FormPageContent";
import {FormBuild} from "@/features/FormBuild";

export const FormWrapper = () => {
    const {isBuild} = useFormContext()
    return (
        <div 
          className={s.FormWrapper}
        >
            {isBuild ? <FormBuild /> : <FormCreate />}
        </div>
    );
};