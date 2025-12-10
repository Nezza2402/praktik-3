import React from 'react';
import Button from '../Button/Button';
import './UserCard.css';

const UserCard = ({
    user,
    onEdit,
    onDelete
}) => {
    const {
        id,
        name,
        email,
        role = 'user',
        avatar,
        isActive = true
    } = user;

    return (
        <div className={`user-card ${!isActive ? 'inactive' : ''}`}>
            {/* AVATAR - KIRI */}
            <div className="user-avatar">
                <img 
                    src={avatar || '/default-avatar.png'} 
                    alt={`${name}'s avatar`} 
                />
                <div className="status-indicator"></div>
            </div>
            
            {/* INFO - TENGAH */}
            <div className="user-info">
                <h3 className="user-name">{name}</h3>
                <p className="user-email">{email}</p>
                <span className={`user-role role-${role ? role.toLowerCase() : 'user'}`}>
                    {role}
                </span>
            </div>
            
            {/* ACTIONS - KANAN */}
            <div className="user-actions">
                <Button
                    variant="primary"
                    size="small"
                    onClick={() => onEdit(id)}
                >
                    Edit
                </Button>
                <Button
                    variant="secondary"
                    size="small"
                    onClick={() => onDelete(id)}
                >
                    Delete
                </Button>
            </div>
        </div>
    );
};

export default UserCard;