import {FormCreateState} from "../model/types";

export const SET_INPUT = 'SET_INPUT' as const;
export const SET_TEXTAREA = 'SET_TEXTAREA' as const;
export const SET_CHECKBOX = 'SET_CHECKBOX' as const;

export const initialState: FormCreateState = {
    input: 0,
    textarea: 0,
    checkbox: 0,
}