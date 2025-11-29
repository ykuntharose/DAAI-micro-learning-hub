
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Hero from '../components/Hero';
import VideoGrid from '../components/VideoGrid';
import { videos, categories } from '../data/videos';

const Home = ({ initialCategory }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState(initialCategory || 'All Topics');

    // Sync state with URL params on mount/update
    useEffect(() => {
        const topic = searchParams.get('topic');
        if (topic) {
            // Map URL topic to category if possible
            // Simple mapping for now: check if topic matches a category (case insensitive maybe?)
            // For now, let's just assume topic param maps to category name or "All Topics"
            // If topic is "pandas", we might want to select "Python Pandas"
            // This logic can be refined.
            const foundCategory = categories.find(c => c.toLowerCase().includes(topic.toLowerCase()));
            if (foundCategory) {
                setActiveFilter(foundCategory);
            }
        } else if (initialCategory) {
            setActiveFilter(initialCategory);
        } else {
            setActiveFilter('All Topics');
        }
    }, [searchParams, initialCategory]);

    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    const handleFilter = (category) => {
        setActiveFilter(category);
        // Optional: Update URL to reflect filter
        if (category === 'All Topics') {
            setSearchParams({});
        } else {
            // Simple slugify for URL
            const slug = category.toLowerCase().replace(/ /g, '-').replace(/\//g, '');
            setSearchParams({ topic: slug });
        }
    };

    // Filter logic
    const filteredVideos = videos.filter((video) => {
        const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesFilter = activeFilter === 'All Topics' || video.category === activeFilter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="main-content">
            <Hero
                onSearch={handleSearch}
                onFilter={handleFilter}
                activeFilter={activeFilter}
                categories={categories}
            />
            <VideoGrid videos={filteredVideos} />
        </div>
    );
};

export default Home;
