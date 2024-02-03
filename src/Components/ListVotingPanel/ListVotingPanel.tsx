/* eslint-disable no-unused-vars */
import './ListVotingPanel.css';
import useData from '../../Hooks/useData';
import Button from '../Button/Button';
import { Form } from 'formik';
import { Radio } from '@mui/material';
import useStore from '../../Zustand/useStore';
import { useEffect, useState } from 'react';
import { useSnackbar } from '../../Hooks/useSnackbar';
import Loader from '../../Hooks/Loader';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';

interface optionVotes {
    option: string;
    voted: boolean;
}

const ListVotingPanel = (voting: IActiveSessionVotingData) => {
    const { isLoading, setIsLoading } = useStore();
    const { sendVoteForSessionListVoting } = useData();
    const optionsNumberToChoose = voting.optionsNumberToChoose;
    const initialVotesOnOptions: optionVotes[] | undefined =
        voting?.listOptions?.map((option) => ({
            option: option,
            voted: false,
        }));
    const [numberOfOptionsChosen, setNumberOfOptionsChosen] = useState(0);
    const [votesOnOptions, setVotesOnOptions] = useState<
        optionVotes[] | undefined
    >(initialVotesOnOptions);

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
        console.log(res);
        // if (res.succeed) showSnackbar('Zagłosowano pomyślnie', 'success');
        // else showSnackbar('Wystąpił nieoczekiwany błąd', 'error');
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
                        <a className="vote-description">
                            {voting?.description}
                        </a>
                        <div className="candidates-container">
                            {votesOnOptions !== undefined &&
                                voting?.listOptions?.map((option, index) => (
                                    <div key={index}>
                                        <div
                                            className={
                                                votesOnOptions[index].voted
                                                    ? 'candidate-container green-border'
                                                    : 'candidate-container'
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
                                            />
                                            <label
                                                className="candidate-label"
                                                htmlFor={String(1)}
                                            >
                                                {option}
                                            </label>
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
                                    numberOfOptionsChosen !=
                                    optionsNumberToChoose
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
