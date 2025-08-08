import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import {routeConfig} from "@/shared/config/routeConfig";
import Loader from "@/shared/ui/Loader";

export const AppRouter = () => (
    <Suspense fallback={<Loader />}>
        <Routes>
            {routeConfig.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={element}
                />
            ))}
        </Routes>
    </Suspense>
);
