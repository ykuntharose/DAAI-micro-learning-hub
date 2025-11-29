import React from 'react';
import { Search } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = ({ onSearch, onFilter, activeFilter, categories }) => {
    return (
        <div className={styles.hero}>
            <div className={styles.searchContainer}>
                <Search className={styles.searchIcon} size={20} />
                <input
                    type="text"
                    placeholder="Search for a topic (e.g., 'isnull', 'groupby', 'fillna')"
                    className={styles.searchInput}
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>

            <div className={styles.filters}>
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`${styles.filterChip} ${activeFilter === category ? styles.active : ''}`}
                        onClick={() => onFilter(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Hero;
