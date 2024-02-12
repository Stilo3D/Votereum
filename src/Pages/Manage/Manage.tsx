import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './Manage.css';
const Manage = () => {
    return (
        <div className="manage-container">
            <div className="votes-title">
                <div className="header-container">
                    <div className="title-content">
                        <h2>Wybory/Posiedzenia</h2>
                        <p>
                            Wybierz aby zarządzać wyborami prezydenckimi lub
                            posiedzeniami w Sejmie. W tym miejscu możesz
                            wyświetlać posiedzenia/wybory (włącznie z ich
                            wynikami), które znajdują się w systemie.
                        </p>
                    </div>
                </div>
                <div className="manage-buttons-container">
                    <Button
                        text="Wybierz"
                        link={PATHS.Votes}
                        className="btn list-button"
                    />
                </div>
            </div>
            <div className="user-title">
                <div className="header-container">
                    <div className="title-content">
                        <h2>Zarządzaj użytkownikami</h2>
                        <p>
                            Tutaj masz dostęp do wszystkich użytkowników
                            znajdujących się w systemie. Otwórz aby wyświetlić
                            listę posłów, wyszukać dowolną osobę wśród
                            użytkowników systemu lub zarządzać ich rolami.
                        </p>
                    </div>
                </div>
                <div className="manage-buttons-container">
                    <Button
                        text="Wybierz"
                        link={PATHS.UsersList}
                        className="btn list-button"
                    />
                </div>
            </div>
        </div>
    );
};

export default Manage;
