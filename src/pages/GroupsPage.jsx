import { useState, useEffect } from 'react';

function GeneratedComponent({ groups, users }) {
    return (
        <div style={{ padding: '24px' }}>
            <h2>Группы пользователей</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '16px' }}>
                {groups.map(group => {
                    const members = users.filter(u => +u.groupId === Number(group.id));
                    return (
                        <div key={group.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', minWidth: '220px', background: '#f9f9f9' }}>
                            <h3 style={{ margin: '0 0 8px', color: '#2c3e50' }}>{group.name}</h3>
                            <p style={{ margin: '0 0 8px', color: '#888', fontSize: '14px' }}>{members.length} сотрудников</p>
                            <ul style={{ margin: 0, paddingLeft: '16px' }}>
                                {members.map(u => <li key={u.id} style={{ fontSize: '14px', padding: '2px 0' }}>{u.name}</li>)}
                                {members.length === 0 && <li style={{ color: '#aaa', fontSize: '14px' }}>Нет участников</li>}
                            </ul>
                        </div>
                    );
                })}
                <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', minWidth: '220px', background: '#fff3f3' }}>
                    <h3 style={{ margin: '0 0 8px', color: '#c0392b' }}>Без группы</h3>
                    <ul style={{ margin: 0, paddingLeft: '16px' }}>
                        {users.filter(u => !u.groupId || u.groupId === 'null').map(u => (
                            <li key={u.id} style={{ fontSize: '14px', padding: '2px 0' }}>{u.name}</li>
                        ))}
                        {users.filter(u => !u.groupId || u.groupId === 'null').length === 0 && (
                            <li style={{ color: '#aaa', fontSize: '14px' }}>Нет участников</li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}

function GroupsPage() {
    const [users, setUsers] = useState([]);
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3001/users').then(r => r.json()).then(setUsers);
        fetch('http://localhost:3001/groups').then(r => r.json()).then(setGroups);
    }, []);

    return <GeneratedComponent groups={groups} users={users} />;
}

export default GroupsPage;