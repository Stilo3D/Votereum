import './Progress.css';
/* eslint-disable react/prop-types */
type ProgressProps = {
    nameValue: string;
    value: number;
    color?: string;
    withResults?: boolean;
    asPercents?: boolean;
    realValue?: number;
    fullValue?: number;
};
const ProgressBar: React.FC<ProgressProps> = ({
    nameValue,
    value,
    color,
    withResults = true,
    asPercents = true,
    realValue = undefined,
    fullValue = 0,
}) => {
    const containerStyles = {
        height: 50,
        width: '100%',
        backgroundColor: 'black',
        border: '3px solid #111',
        borderRadius: 10,
        textAlign: 'right' as const,
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '1vh',
    };

    const fillerStyles = {
        height: '100%',
        width: withResults ? `${value}%` : 0,
        backgroundColor: color || '#444',
        borderRadius: 5,
        textAlign: 'left' as const,
        display: 'flex',
        alignItems: 'center', // Dodaj align-items
    };

    const labelStyles = {
        padding: 5,
        color: 'white',
        fontWeight: 'bold',
        whiteSpace: 'nowrap' as const,
    };

    return (
        <div style={containerStyles}>
            <div style={fillerStyles}>
                <span style={labelStyles}>{nameValue}</span>
            </div>
            {withResults ? (
                realValue ? (
                    <a title="to jest" className="value">
                        {realValue}
                    </a>
                ) : (
                    <a
                        className="value"
                        title={fullValue.toString() + ' głosów'}
                    >{`${value}${asPercents ? '%' : ''}`}</a>
                )
            ) : null}
        </div>
    );
};

export default ProgressBar;
