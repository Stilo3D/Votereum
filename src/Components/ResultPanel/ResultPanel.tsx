import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import Progress from '../Progress/Progress';
import './ResultPanel.css';

const ResultPanel = (voting: IActiveSessionVotingData) => {
    return (
        <div>
            <div className="vote-container">
                <h1 className="vote-header">{voting?.name}</h1>
                <h2 className="vote-description">{voting?.description}</h2>
                <div className="candidates-container">
                    <div className="option-result">
                        <Progress key={1} nameValue={'ZA'} value={45} />
                        <Progress key={2} nameValue={'PRZECIW'} value={35} />
                        <Progress
                            key={3}
                            nameValue={'WSTRZYMAŁO SIĘ'}
                            value={20}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultPanel;
