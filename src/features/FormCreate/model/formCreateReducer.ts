import {SET_CHECKBOX, SET_INPUT, SET_TEXTAREA} from "../model/constants";
import {FormCreateAction, FormCreateState} from "../model/types";

export const formCreateReducer = (state: FormCreateState, action: FormCreateAction) => {
    switch (action.type) {
        case SET_INPUT:
            return {...state, input: action.payload};
        case SET_TEXTAREA:
            return {...state, textarea: action.payload};
        case SET_CHECKBOX:
            return {...state, checkbox: action.payload};
        default:
            return state;
    }
};