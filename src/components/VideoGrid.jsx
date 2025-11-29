import React from 'react';
import VideoCard from './VideoCard';
import styles from './VideoGrid.module.css';

const VideoGrid = ({ videos }) => {
    if (!videos || videos.length === 0) {
        return (
            <div className={styles.grid}>
                <div className={styles.noResults}>
                    No videos found matching your criteria.
                </div>
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
            ))}
        </div>
    );
};

export default VideoGrid;
