import { RouteProps } from 'react-router-dom';

import { MainPage } from '@/pages/MainPage';
import {FormPage} from "@/pages/FormPage";
import {NotFoundPage} from "@/pages/NotFoundPage";

export enum AppRoutes {
    MAIN = 'main',
    FORM = 'form',
    NOT_FOUND = 'not_found'
}

export const RoutePath: Record<AppRoutes, string> = {
    [AppRoutes.MAIN]: '/',
    [AppRoutes.FORM]: '/form',
    [AppRoutes.NOT_FOUND]: '*',
};

export const routeConfig: RouteProps[] = [
    {
        path: RoutePath.main,
        element: <MainPage />,
    },
    {
        path: RoutePath.form,
        element: <FormPage />,
    },
    {
        path: RoutePath.not_found,
        element: <NotFoundPage />,
    },
];