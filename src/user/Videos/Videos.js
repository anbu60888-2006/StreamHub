import React, { useEffect, useState } from "react";
import "./Videos.css";

const API_URL = "https://localhost:7264/api/Video";

function Videos() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to load videos");
            }

            const data = await response.json();

            console.log("Videos from API:", data);

            setVideos(data);
        } catch (err) {
            console.error(err);
            setError("Unable to load videos.");
        } finally {
            setLoading(false);
        }
    };

    const openVideo = (video) => {
        setSelectedVideo(video);
    };

    const closeVideo = () => {
        setSelectedVideo(null);
    };

    if (loading) {
        return (
            <div className="videos-page">
                <h1>Videos</h1>
                <div className="video-message">
                    Loading videos...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="videos-page">
                <h1>Videos</h1>
                <div className="video-message error">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="videos-page">

            <div className="videos-header">
                <h1>Videos</h1>
                <p>Watch your available subscription videos</p>
            </div>

            {videos.length === 0 ? (
                <div className="video-message">
                    No videos available.
                </div>
            ) : (
                <div className="videos-grid">

                    {videos.map((video) => (

                        <div
                            className="video-card"
                            key={video.videoId}
                        >

                            {/* Thumbnail */}
                            <div
                                className="video-thumbnail"
                                onClick={() => openVideo(video)}
                            >

                                {video.thumbnailUrl ? (
                                    <img
                                        src={video.thumbnailUrl}
                                        alt={video.title}
                                    />
                                ) : (
                                    <div className="default-thumbnail">
                                        <span>▶</span>
                                    </div>
                                )}

                                <div className="play-button">
                                    ▶
                                </div>

                            </div>

                            {/* Video Information */}
                            <div className="video-info">

                                <h2>{video.title}</h2>

                                {video.category && (
                                    <span className="video-category">
                                        {video.category}
                                    </span>
                                )}

                                {video.description && (
                                    <p>
                                        {video.description}
                                    </p>
                                )}

                                <div className="video-bottom">

                                    <span>
                                        Plan: {video.requiredPlan}
                                    </span>

                                    <button
                                        onClick={() =>
                                            openVideo(video)
                                        }
                                    >
                                        Watch
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

            {/* Video Player Modal */}
            {selectedVideo && (
                <div
                    className="video-modal-overlay"
                    onClick={closeVideo}
                >

                    <div
                        className="video-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="video-modal-header">

                            <h2>
                                {selectedVideo.title}
                            </h2>

                            <button
                                className="close-button"
                                onClick={closeVideo}
                            >
                                ✕
                            </button>

                        </div>

                        <video
                            className="main-video-player"
                            controls
                            autoPlay
                            playsInline
                        >
                            <source
                                src={selectedVideo.videoUrl}
                                type="video/mp4"
                            />

                            Your browser does not support
                            video playback.
                        </video>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Videos;