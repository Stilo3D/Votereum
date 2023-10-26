/* eslint-disable react/prop-types */
import './Tile.css';
type TileProps = {
    text: string;
    className?: string;
    color?: string;
    fontWeight?: string | number;
};

const Button: React.FC<TileProps> = ({
    text,
    color,
    className,
    fontWeight,
}) => {
    const Style = {
        fontWeight: fontWeight || 'bold',
        backgroundColor: color || '#06847c',
    };

    if (className == null) {
        className = 'tile';
    }

    return (
        <div className={className} style={Style}>
            {text}
        </div>
    );
};

export default Button;
