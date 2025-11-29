import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={styles.navbar}>
            <Link to="/" className={styles.logo}>
                Learning Hub
            </Link>

            <ul className={styles.navLinks}>
                <li className={styles.navItem}>
                    <Link
                        to="/"
                        className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
                    >
                        Home
                    </Link>
                </li>

                <li className={styles.navItem}>
                    <Link
                        to="/analytics"
                        className={`${styles.navLink} ${isActive('/analytics') ? styles.active : ''}`}
                    >
                        Data Analytics
                    </Link>
                    <div className={styles.dropdown}>
                        <Link to="/analytics?topic=pandas" className={styles.dropdownItem}>Python Pandas</Link>
                        <Link to="/analytics?topic=cleaning" className={styles.dropdownItem}>Data Cleaning</Link>
                        <Link to="/analytics?topic=visualization" className={styles.dropdownItem}>Data Visualization</Link>
                    </div>
                </li>

                <li className={styles.navItem}>
                    <Link
                        to="/ai-ml"
                        className={`${styles.navLink} ${isActive('/ai-ml') ? styles.active : ''}`}
                    >
                        AI & Machine Learning
                    </Link>
                    <div className={styles.dropdown}>
                        <Link to="/ai-ml?topic=concepts" className={styles.dropdownItem}>AI / ML Concepts</Link>
                        <Link to="/ai-ml?topic=deep-learning" className={styles.dropdownItem}>Deep Learning</Link>
                    </div>
                </li>

                <li className={styles.navItem}>
                    <Link
                        to="/channel"
                        className={`${styles.navLink} ${styles.channelLink} ${isActive('/channel') ? styles.active : ''}`}
                    >
                        Channel
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
