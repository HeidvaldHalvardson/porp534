import {Button} from "@/shared/ui/Button";
import {RoutePath} from "@/shared/config/routeConfig";

import s from './MainPage.module.scss'

const MainPage = () => {
    return (
        <div
          className={s.MainPage}
        >
            <Button to={RoutePath.form}>FORM</Button>
        </div>
    );
};

export default MainPage;