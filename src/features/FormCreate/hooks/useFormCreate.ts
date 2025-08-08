import {ChangeEvent, useCallback, useReducer, useState} from "react";
import {formCreateReducer} from "../model/formCreateReducer";
import {initialState} from "../model/constants";
import {setInputAC, setTextareaAC, setCheckboxAC} from "../model/formCreateAC";

export const useFormCreate = () => {
    const [isBuild, setIsBuild] = useState(false);
    const [state, dispatch] = useReducer(formCreateReducer, initialState);

    const setInput = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        dispatch(setInputAC(+e.target.value));
    }, [])

    const setTextarea = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        dispatch(setTextareaAC(+e.target.value));
    }, [])

    const setCheckbox = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        dispatch(setCheckboxAC(+e.target.value));
    }, [])

    return {
        state,
        isBuild,
        setInput,
        setCheckbox,
        setTextarea,
        setIsBuild,
    }
}