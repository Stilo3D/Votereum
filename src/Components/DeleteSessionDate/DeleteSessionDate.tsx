import { useFormikContext } from 'formik';
import './DeleteSessionDate.css';

type DeleteDateProps = {
    indexOfCandy: number;
    // eslint-disable-next-line no-unused-vars
    onRemoveClick: (indexOfCandy: number) => void;
};

const DeleteSessionDate: React.FC<DeleteDateProps> = ({
    indexOfCandy,
    onRemoveClick,
}: DeleteDateProps) => {
    const { setFieldValue } = useFormikContext();

    const display = () => {
        setFieldValue(`Dates[${indexOfCandy}]`, '');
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

export default DeleteSessionDate;
