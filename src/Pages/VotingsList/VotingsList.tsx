import { Box } from '@mui/material';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { FixedSizeList } from 'react-window';
import Button from '../../Components/Button/Button';
import { KEYS, PATHS } from '../../utils/consts';
import './VotingsList.css';
import { IVotingData } from '../../Models/responses/IVotingData';
import useVotings from '../../Hooks/useVotings';
import { ISessionData } from '../../Models/responses/ISessionData';
import Tile from '../../Components/Tile/Tile';
import { useNavigate } from 'react-router-dom';
import useStore from '../../Zustand/useStore';
import useSessions from '../../Hooks/useSessions';
import ReadMoreIcon from '@mui/icons-material/ReadMore';
import { useQuery } from 'react-query';

const Votes = () => {
    const { getVotingsByType } = useVotings();
    const { getSessions } = useSessions();
    const { data: presidentialVotings = [], isLoading } = useQuery<
        IVotingData[]
    >(KEYS.PresidentialVotings, () => getVotingsByType(1));
    const { data: parliamentSessions = [] } = useQuery<ISessionData[]>(
        KEYS.ManagerVotings,
        () => getSessions()
    );
    const { setVote } = useStore();
    const navigate = useNavigate();

    const selectVoting = async (id: number, type: number) => {
        const vote = presidentialVotings.find((element) => element.id === id);
        if (vote != undefined) setVote(vote);

        type == 1
            ? navigate(PATHS.UpdateVoting + id)
            : navigate(PATHS.UpdateSession + id);
    };

    return (
        <div className="votings-view-container">
            <div className="create-voting-container">
                <Button
                    text="Stwórz"
                    link={PATHS.CreateVotingProcedure}
                    className="btn"
                />
            </div>
            <div className="all-votings-container">
                <div className="presidential-votings-tile">
                    <div className="votings-content">
                        <h2>Lista wybrów prezydenckich:</h2>
                        {isLoading === false && (
                            <div className="votings-data-container">
                                <Box
                                    sx={{
                                        width: '100%',
                                        height: 400,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        bgcolor: 'background.paper',
                                    }}
                                >
                                    <FixedSizeList
                                        height={400}
                                        width={'100%'}
                                        itemSize={70}
                                        itemCount={presidentialVotings.length}
                                        overscanCount={5}
                                    >
                                        {({ index, style }) => (
                                            <ListItem
                                                style={style}
                                                key={index}
                                                onClick={() =>
                                                    selectVoting(
                                                        presidentialVotings[
                                                            index
                                                        ]?.id,
                                                        1
                                                    )
                                                }
                                                component="div"
                                                disablePadding
                                            >
                                                <ListItemButton>
                                                    <ListItemText
                                                        primary={
                                                            presidentialVotings[
                                                                index
                                                            ]?.name
                                                        }
                                                    />
                                                    {presidentialVotings[index]
                                                        ?.statusId == 2 ? (
                                                        <Tile
                                                            text="Aktywne"
                                                            color="Green"
                                                            fontSize="0.7em"
                                                        />
                                                    ) : presidentialVotings[
                                                          index
                                                      ]?.statusId == 3 ? (
                                                        <ReadMoreIcon
                                                            className="presidential-votings-displayResult"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate(
                                                                    PATHS.DisplayVotingResults +
                                                                        presidentialVotings[
                                                                            index
                                                                        ]?.id
                                                                );
                                                            }}
                                                        />
                                                    ) : null}
                                                </ListItemButton>
                                            </ListItem>
                                        )}
                                    </FixedSizeList>
                                </Box>
                            </div>
                        )}
                    </div>
                    <div className="lists-buttons-container">
                        <Button
                            text="Przejdź do pełnej listy"
                            // link={PATHS.UserHome}
                            className="btn list-button"
                        />
                    </div>
                </div>
                <div className="parliamentary-votings-tile">
                    <div className="votings-content">
                        <h2>Lista posiedzeń w Sejmie:</h2>
                        <div className="votings-data-container">
                            <Box
                                sx={{
                                    width: '100%',
                                    height: 400,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    bgcolor: 'background.paper',
                                }}
                            >
                                <FixedSizeList
                                    height={400}
                                    width={'100%'}
                                    itemSize={70}
                                    itemCount={parliamentSessions.length}
                                    overscanCount={5}
                                >
                                    {({ index, style }) => (
                                        <ListItem
                                            style={style}
                                            key={index}
                                            onClick={() =>
                                                selectVoting(
                                                    parliamentSessions[index]
                                                        ?.id,
                                                    2
                                                )
                                            }
                                            component="div"
                                            disablePadding
                                        >
                                            <ListItemButton>
                                                <ListItemText
                                                    primary={
                                                        parliamentSessions[
                                                            index
                                                        ]?.name
                                                    }
                                                />
                                                {parliamentSessions[index]
                                                    ?.statusId == 1 ? (
                                                    <Tile
                                                        // className="activeTile"
                                                        text="Aktywne"
                                                        color="Green"
                                                        fontSize="0.7em"
                                                    />
                                                ) : null}
                                            </ListItemButton>
                                        </ListItem>
                                    )}
                                </FixedSizeList>
                            </Box>
                        </div>
                    </div>
                    <div className="lists-buttons-container">
                        <Button
                            text="Przejdź do pełnej listy"
                            // link={PATHS.UsersList}
                            className="btn list-button"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Votes;
