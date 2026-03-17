import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={{ padding: '12px 24px', background: '#2c3e50', display: 'flex', gap: '20px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Главная</Link>
            <Link to="/users" style={{ color: 'white', textDecoration: 'none' }}>Пользователи</Link>
            <Link to="/groups" style={{ color: 'white', textDecoration: 'none' }}>Группы</Link>
        </nav>
    );
}

export default Navbar;