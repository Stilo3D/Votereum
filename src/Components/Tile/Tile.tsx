/* eslint-disable react/prop-types */
import './Tile.css';
type TileProps = {
    text: string;
    className?: string;
    color?: string;
    fontWeight?: string | number;
    fontSize?: number | string;
};

const Tile: React.FC<TileProps> = ({
    text,
    color,
    className,
    fontWeight,
    fontSize,
}) => {
    const Style = {
        fontWeight: fontWeight || 'bold',
        fontSize: fontSize || '2em',
        backgroundColor: color || '#06847c',
    };

    if (className == null) {
        className = 'tile';
    } else {
        className = 'tile ' + className;
    }

    return (
        <div className={className} style={Style}>
            {text}
        </div>
    );
};

export default Tile;
