import './ListVotingPanel.css';
import useData from '../../Hooks/useData';
import Button from '../Button/Button';
import { Radio } from '@mui/material';
import useStore from '../../Zustand/useStore';
import { useEffect, useState } from 'react';
import Loader from '../../Hooks/Loader';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import { useSnackbar } from '../../Hooks/useSnackbar';

interface optionVotes {
    option: string;
    voted: boolean;
}

const ListVotingPanel = (voting: IActiveSessionVotingData) => {
    const { isLoading, setIsLoading } = useStore();
    const { sendVoteForSessionListVoting } = useData();
    const initialVotesOnOptions: optionVotes[] | undefined =
        voting?.listOptions?.map((option) => ({
            option: option,
            voted: false,
        }));
    const optionsNumberToChoose = voting.optionsNumberToChoose || 0;
    const [numberOfOptionsChosen, setNumberOfOptionsChosen] = useState(0);
    const [votesOnOptions, setVotesOnOptions] = useState<
        optionVotes[] | undefined
    >(initialVotesOnOptions);
    const showSnackbar = useSnackbar();

    useEffect(() => {
        const votedOptions = votesOnOptions?.filter((option) => option.voted);
        setNumberOfOptionsChosen(votedOptions?.length || 0);
    }, [votesOnOptions]);

    const handleSelect = async (index: number) => {
        if (votesOnOptions != undefined) {
            const updatedVotesOnOptions = [...votesOnOptions];
            updatedVotesOnOptions[index] = {
                ...updatedVotesOnOptions[index],
                voted: !votesOnOptions[index].voted,
            };
            setVotesOnOptions(updatedVotesOnOptions);
        }
    };
    const handleSubmit = async () => {
        setIsLoading(true);
        // eslint-disable-next-line prefer-const
        let idArray: number[] = [];
        const votedOptions = votesOnOptions?.map((option) => option.option);
        if (votesOnOptions != undefined && votedOptions != undefined)
            for (const single of votesOnOptions)
                if (single.voted)
                    idArray.push(votedOptions.indexOf(single.option));

        const res = await sendVoteForSessionListVoting(idArray, voting.id);
        if (res.succeed) showSnackbar('Zagłosowano pomyślnie', 'success');
        else showSnackbar('Wystąpił nieoczekiwany błąd', 'error');
        setIsLoading(false);
    };
    return (
        <div>
            {isLoading ? (
                <Loader message="Proszę czekać, trwa przetwarzanie głosu" />
            ) : !voting?.voted ? (
                <div className="vote-container">
                    <div>
                        <h1 className="vote-header">{voting?.name}</h1>
                        <span className="vote-description-list">
                            {voting?.description}
                        </span>
                        <div className="container-of-options">
                            {votesOnOptions !== undefined &&
                                voting?.listOptions?.map((option, index) => (
                                    <div key={index}>
                                        <div
                                            className={
                                                votesOnOptions[index].voted
                                                    ? 'candidate-container-list green-border'
                                                    : 'candidate-container-list'
                                            }
                                            onClick={() => handleSelect(index)}
                                        >
                                            <Radio
                                                name={option}
                                                checked={
                                                    votesOnOptions[index].voted
                                                }
                                                color="success"
                                                id={String(1)}
                                            ></Radio>
                                            <span className="candidate-label-list">
                                                {option}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        <div className="vote-buttons-div">
                            <Button
                                type="submit"
                                text="Oddaj Głos"
                                className="btn1 submitButton"
                                fontWeight={100}
                                disabled={
                                    numberOfOptionsChosen >
                                        optionsNumberToChoose ||
                                    numberOfOptionsChosen == 0
                                }
                                onClick={() => handleSubmit()}
                            />
                        </div>
                    </div>
                </div>
            ) : (
                <h3 className="after-vote">Oddałeś już swój głos</h3>
            )}
        </div>
    );
};

export default ListVotingPanel;
