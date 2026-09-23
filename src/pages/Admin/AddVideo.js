import React, { useState } from "react";
import "./AddVideo.css";

function AddVideo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [requiredPlan, setRequiredPlan] = useState("Basic");

    const [videoFile, setVideoFile] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!title.trim()) {
            setError("Please enter video title.");
            return;
        }

        if (!videoFile) {
            setError("Please select a video file.");
            return;
        }

        const formData = new FormData();

        formData.append("Title", title);
        formData.append("Description", description);
        formData.append("Category", category);
        formData.append("RequiredPlan", requiredPlan);
        formData.append("VideoFile", videoFile);

        if (thumbnailFile) {
            formData.append("ThumbnailFile", thumbnailFile);
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await fetch(
                "https://localhost:7264/api/Video/upload",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Video upload failed."
                );
            }

            setMessage("✅ Video uploaded successfully!");

            setTitle("");
            setDescription("");
            setCategory("");
            setRequiredPlan("Basic");
            setVideoFile(null);
            setThumbnailFile(null);

            document.getElementById("videoFile").value = "";
            document.getElementById("thumbnailFile").value = "";

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-video-container">

            <div className="add-video-card">

                <h1>Add New Video</h1>

                <p className="add-video-subtitle">
                    Upload a new video to StreamHub
                </p>

                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* TITLE */}

                    <div className="form-group">
                        <label>Video Title</label>

                        <input
                            type="text"
                            placeholder="Enter video title"
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                        />
                    </div>


                    {/* DESCRIPTION */}

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            placeholder="Enter video description"
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                        />
                    </div>


                    {/* CATEGORY */}

                    <div className="form-group">
                        <label>Category</label>

                        <input
                            type="text"
                            placeholder="Example: Action, Comedy, Drama"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                        />
                    </div>


                    {/* PLAN */}

                    <div className="form-group">
                        <label>Required Plan</label>

                        <select
                            value={requiredPlan}
                            onChange={(e) =>
                                setRequiredPlan(e.target.value)
                            }
                        >
                            <option value="Basic">
                                Basic
                            </option>

                            <option value="Standard">
                                Standard
                            </option>

                            <option value="Premium">
                                Premium
                            </option>
                        </select>
                    </div>


                    {/* VIDEO */}

                    <div className="form-group">

                        <label>
                            Video File
                        </label>

                        <input
                            id="videoFile"
                            type="file"
                            accept="video/mp4,video/webm,video/mov,video/x-matroska"
                            onChange={(e) =>
                                setVideoFile(
                                    e.target.files[0]
                                )
                            }
                        />

                        {videoFile && (
                            <p className="selected-file">
                                🎬 {videoFile.name}
                            </p>
                        )}

                    </div>


                    {/* THUMBNAIL */}

                    <div className="form-group">

                        <label>
                            Thumbnail
                        </label>

                        <input
                            id="thumbnailFile"
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) =>
                                setThumbnailFile(
                                    e.target.files[0]
                                )
                            }
                        />

                        {thumbnailFile && (
                            <p className="selected-file">
                                🖼️ {thumbnailFile.name}
                            </p>
                        )}

                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="upload-video-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Uploading..."
                            : "Upload Video"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddVideo;