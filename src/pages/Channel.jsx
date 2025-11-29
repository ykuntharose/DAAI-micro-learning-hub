import React from 'react';

const Channel = () => {
    return (
        <div style={{ padding: '2rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>My Channel</h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                Check out my latest videos on YouTube!
            </p>
            <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    display: 'inline-block',
                    backgroundColor: '#FF0000',
                    color: 'white',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    textDecoration: 'none'
                }}
            >
                Visit Channel
            </a>
        </div>
    );
};

export default Channel;
