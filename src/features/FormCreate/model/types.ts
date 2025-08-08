export interface FormCreateState {
    input: number;
    textarea: number;
    checkbox: number;
}

export type FormCreateAction =
    | { type: 'SET_INPUT'; payload: number }
    | { type: 'SET_TEXTAREA'; payload: number }
    | { type: 'SET_CHECKBOX'; payload: number };