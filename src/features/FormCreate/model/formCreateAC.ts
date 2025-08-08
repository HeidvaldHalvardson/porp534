import {
    SET_INPUT,
    SET_CHECKBOX,
    SET_TEXTAREA
} from './constants';

export const setInputAC = (value: number) => ({ type: SET_INPUT, payload: value });
export const setTextareaAC = (value: number) => ({ type: SET_TEXTAREA, payload: value });
export const setCheckboxAC = (value: number) => ({ type: SET_CHECKBOX, payload: value });
