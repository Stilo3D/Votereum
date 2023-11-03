import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './Votes.css';
const Votes = () => {
    return (
        <div className="votes-view-container">
            <div className="create-vote-container">
                <Button
                    text="Stwórz głosowanie"
                    link={PATHS.CreateVoting}
                    className="btn"
                />
            </div>
            <div className="all-votes-container">
                <div className="presidential-votes-tile">
                    <div className="votes-content">
                        <h2>Lista wybrów prezydenckich:</h2>
                        <div className="votes-data-container">
                            <div className="vote-data-container active-vote">
                                Aktywne Wybory prezydenckie
                                <div className="vote-manage-buttons-container">
                                    <Button
                                        text="Zarządzaj"
                                        // link={PATHS.UserHome}
                                        className="btn list-button"
                                    />
                                </div>
                            </div>
                            <div className="vote-data-container">
                                Wybory prezydenckie
                            </div>
                            <div className="vote-data-container">
                                Wybory prezydenckie
                            </div>
                            <div className="vote-data-container">
                                Wybory prezydenckie
                            </div>
                            <div className="vote-data-container">
                                Wybory prezydenckie
                            </div>
                        </div>
                    </div>
                    <div className="lists-buttons-container">
                        <Button
                            text="Przejdź do pełnej listy"
                            link={PATHS.UserHome}
                            className="btn list-button"
                        />
                    </div>
                </div>
                <div className="parliamentary-votes-tile">
                    <div className="votes-content">
                        <h2>Lista posiedzeń w Sejmie:</h2>
                        <div className="votes-data-container">
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                            <div className="vote-data-container">
                                Posiedzenie Sejmu
                            </div>
                        </div>
                    </div>
                    <div className="lists-buttons-container">
                        <Button
                            text="Przejdź do pełnej listy"
                            link={PATHS.UsersList}
                            className="btn list-button"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Votes;
