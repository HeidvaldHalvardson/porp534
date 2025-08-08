import { createContext, useContext } from 'react';
import {useFormCreate} from "@/features/FormCreate";


type FormContextProps = ReturnType<typeof useFormCreate>;

interface FormProviderProps {
    children: React.ReactNode;
}

const FormContext = createContext<FormContextProps | null>(null);

export const FormProvider = ({ children }: FormProviderProps) => {
    const formCreateContext = useFormCreate();

    return (
        <FormContext.Provider value={formCreateContext}>
            {children}
        </FormContext.Provider>
    );
};

export const useFormContext = () => {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error();
    }
    return context;
};