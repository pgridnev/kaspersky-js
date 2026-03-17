import { useState, useEffect, useMemo, useCallback } from 'react';

function UsersPage() {
    const [users, setUsers] = useState([]);
    const [groups, setGroups] = useState([]);
    const [search, setSearch] = useState('');
    const [sortKey, setSortKey] = useState('name');
    const [sortDir, setSortDir] = useState('asc');
    const [newUser, setNewUser] = useState({ name: '', email: '', groupId: '' });

    // Загрузка данных при монтировании
    useEffect(() => {
        fetch('http://localhost:3001/users').then(r => r.json()).then(setUsers);
        fetch('http://localhost:3001/groups').then(r => r.json()).then(setGroups);
    }, []);

    // Сортировка и фильтрация через useMemo — не пересчитывается без нужды
    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        return [...users]
            .filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
            .sort((a, b) => {
                const valA = a[sortKey] ?? '';
                const valB = b[sortKey] ?? '';
                const cmp = String(valA).localeCompare(String(valB));
                return sortDir === 'asc' ? cmp : -cmp;
            });
    }, [users, search, sortKey, sortDir]);

    // Переключение сортировки
    const handleSort = useCallback((key) => {
        setSortKey(prev => {
            if (prev === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
            else setSortDir('asc');
            return key;
        });
    }, []);

    // Добавление пользователя
    const handleAdd = useCallback(async () => {
        if (!newUser.name || !newUser.email) return;
        const res = await fetch('http://localhost:3001/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...newUser, groupId: newUser.groupId ? +newUser.groupId : null })
        });
        const created = await res.json();
        setUsers(prev => [...prev, created]);
        setNewUser({ name: '', email: '', groupId: '' });
    }, [newUser]);

    // Удаление пользователя
    const handleDelete = useCallback(async (id) => {
        await fetch(`http://localhost:3001/users/${id}`, { method: 'DELETE' });
        setUsers(prev => prev.filter(u => u.id !== id));
    }, []);

    const getGroupName = (groupId) => groups.find(g => Number(g.id) === +groupId)?.name ?? '—';

    return (
        <div style={{ padding: '24px' }}>
            <h2>Пользователи</h2>

            {/* Поиск */}
            <input
                placeholder="Поиск по имени или email..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ padding: '8px', width: '300px', marginBottom: '16px' }}
            />

            {/* Таблица */}
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ background: '#f0f0f0' }}>
                    {['id', 'name', 'email'].map(key => (
                        <th
                            key={key}
                            onClick={() => handleSort(key)}
                            style={{ padding: '10px', border: '1px solid #ddd', cursor: 'pointer', userSelect: 'none' }}
                        >
                            {key === 'id' ? 'ID' : key === 'name' ? 'Имя' : 'Email'}
                            {sortKey === key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
                        </th>
                    ))}
                    <th
                        onClick={() => handleSort('groupId')}
                        style={{ padding: '10px', border: '1px solid #ddd', cursor: 'pointer', userSelect: 'none' }}
                    >
                        Группа{sortKey === 'groupId' ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
                    </th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {filtered.map(user => (
                    <tr key={user.id}>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{user.id}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{user.name}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{user.email}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{getGroupName(user.groupId)}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            <button onClick={() => handleDelete(user.id)} style={{ color: 'red' }}>Удалить</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Форма добавления */}
            <div style={{ marginTop: '24px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input placeholder="Имя" value={newUser.name}
                       onChange={e => setNewUser(p => ({ ...p, name: e.target.value }))}
                       style={{ padding: '8px' }} />
                <input placeholder="Email" value={newUser.email}
                       onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))}
                       style={{ padding: '8px' }} />
                <select value={newUser.groupId}
                        onChange={e => setNewUser(p => ({ ...p, groupId: e.target.value }))}
                        style={{ padding: '8px' }}>
                    <option value="">Без группы</option>
                    {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
                <button onClick={handleAdd} style={{ padding: '8px 16px', background: '#2c3e50', color: 'white' }}>
                    Добавить
                </button>
            </div>
        </div>
    );
}

export default UsersPage;