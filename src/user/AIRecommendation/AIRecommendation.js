import { useState } from "react";
import { getAIRecommendation } from "../../services/aiService";
import "./AIRecommendation.css";

function AIRecommendation() {

    const [users, setUsers] = useState(1);
    const [frequency, setFrequency] = useState("Daily");
    const [content, setContent] = useState("");
    const [budget, setBudget] = useState("");

    const [recommendation, setRecommendation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRecommendation = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setRecommendation("");

        try {

            const response = await getAIRecommendation({
                users: Number(users),
                frequency: frequency,
                content: content,
                budget: Number(budget)
            });

            setRecommendation(
                response.data.recommendation
            );

        } catch (error) {

            console.error(
                "AI Recommendation Error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to get AI recommendation."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="ai-page">

            {/* HEADER */}

            <div className="ai-header">

                <div>

                    <h1>
                        🤖 AI Plan Advisor
                    </h1>

                    <p>
                        Let AI find the most suitable
                        StreamHub subscription plan for you.
                    </p>

                </div>

            </div>


            {/* MAIN CARD */}

            <div className="ai-card">

                <div className="ai-card-title">

                    <span className="ai-icon">
                        🤖
                    </span>

                    <div>

                        <h2>
                            Tell us what you need
                        </h2>

                        <p>
                            Our AI will analyze your requirements
                            and recommend a suitable plan.
                        </p>

                    </div>

                </div>


                <form
                    onSubmit={handleRecommendation}
                    className="ai-form"
                >

                    {/* USERS */}

                    <div className="form-group">

                        <label>
                            Number of Users
                        </label>

                        <input
                            type="number"
                            min="1"
                            value={users}
                            onChange={(e) =>
                                setUsers(e.target.value)
                            }
                            placeholder="Example: 2"
                            required
                        />

                    </div>


                    {/* FREQUENCY */}

                    <div className="form-group">

                        <label>
                            Watching Frequency
                        </label>

                        <select
                            value={frequency}
                            onChange={(e) =>
                                setFrequency(e.target.value)
                            }
                        >

                            <option value="Daily">
                                Daily
                            </option>

                            <option value="Weekly">
                                Weekly
                            </option>

                            <option value="Occasionally">
                                Occasionally
                            </option>

                        </select>

                    </div>


                    {/* CONTENT */}

                    <div className="form-group">

                        <label>
                            Content Preference
                        </label>

                        <input
                            type="text"
                            value={content}
                            onChange={(e) =>
                                setContent(e.target.value)
                            }
                            placeholder="Example: Movies and Sports"
                            required
                        />

                    </div>


                    {/* BUDGET */}

                    <div className="form-group">

                        <label>
                            Monthly Budget
                        </label>

                        <div className="budget-input">

                            <span>₹</span>

                            <input
                                type="number"
                                min="1"
                                value={budget}
                                onChange={(e) =>
                                    setBudget(e.target.value)
                                }
                                placeholder="Example: 499"
                                required
                            />

                        </div>

                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="ai-button"
                        disabled={loading}
                    >

                        {loading
                            ? "🤖 AI Thinking..."
                            : "🤖 Get AI Recommendation"
                        }

                    </button>

                </form>


                {/* ERROR */}

                {error && (

                    <div className="ai-error">

                        ❌ {error}

                    </div>

                )}


                {/* RESULT */}

                {recommendation && (

                    <div className="ai-result">

                        <div className="result-header">

                            <span>
                                🤖
                            </span>

                            <h2>
                                AI Recommendation
                            </h2>

                        </div>

                        <div className="result-content">

                            {recommendation}

                        </div>

                    </div>

                )}

            </div>

        </div>

    );
}

export default AIRecommendation;