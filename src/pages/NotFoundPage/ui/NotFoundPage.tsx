import styles from './NotFoundPage.module.scss';
import {Button} from "@/shared/ui/Button";
import {RoutePath} from "@/shared/config/routeConfig";

export const NotFoundPage = () => {
    return (
        <div
            className={styles.NotFoundPage}
        >
            <h2>Страница не найдена</h2>
            <Button to={RoutePath.main}>На главную</Button>
        </div>
    );
};
