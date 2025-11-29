import React from 'react';
import { ArrowRight } from 'lucide-react';
import styles from './VideoCard.module.css';

const VideoCard = ({ video }) => {
    // Function to highlight code snippets in description (simple regex replacement for display)
    // Assuming description might contain backticks or we just render it as text.
    // For now, simple text.

    return (
        <div className={styles.card}>
            <div className={styles.thumbnailContainer}>
                <img src={video.thumbnail} alt={video.title} className={styles.thumbnail} />
            </div>
            <div className={styles.content}>
                <div className={styles.tags}>
                    {video.tags.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
                <h3 className={styles.title}>{video.title}</h3>
                <p className={styles.description}>{video.description}</p>
                <a href={video.videoUrl} className={styles.link}>
                    Watch Video <ArrowRight size={16} />
                </a>
            </div>
        </div>
    );
};

export default VideoCard;
