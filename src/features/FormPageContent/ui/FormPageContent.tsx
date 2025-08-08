import {FormProvider} from "../context/formContext";
import {FormWrapper} from "@/features/FormWrapper";

export const FormPageContent = () => {
    return (
        <FormProvider>
            <FormWrapper />
        </FormProvider>
    );
};