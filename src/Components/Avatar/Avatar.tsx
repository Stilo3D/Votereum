import React from 'react';
import Avatar from 'react-avatar';

interface UserAvatarProps {
    name: string;
    size?: string;
    round?: boolean;
    color?: string;
    textSizeRatio?: number;
}

const UserAvatar: React.FC<UserAvatarProps> = ({
    name,
    size = '100',
    round = true,
    color = '#06847c',
    textSizeRatio = 2,
}) => {
    return (
        <Avatar
            name={name}
            size={size}
            round={round}
            color={color}
            textSizeRatio={textSizeRatio}
        />
    );
};

export default UserAvatar;
