/* eslint-disable react/prop-types */
import { useFormikContext } from 'formik';
import './DeleteCandidate.css';

type DeleteCandidateProps = {
    indexOfCandy: number;
    // eslint-disable-next-line no-unused-vars
    onRemoveClick: (indexOfCandy: number) => void;
};

const DeleteCandidate: React.FC<DeleteCandidateProps> = ({
    indexOfCandy,
    onRemoveClick,
}) => {
    const { setFieldValue } = useFormikContext();

    const display = () => {
        setFieldValue(`Candidates[${indexOfCandy}]`, '');
        onRemoveClick(indexOfCandy);
    };

    return (
        <div className="removeLinkDiv">
            <a className="removeLink" href="#" onClick={display}>
                Usuń
            </a>
        </div>
    );
};

export default DeleteCandidate;
