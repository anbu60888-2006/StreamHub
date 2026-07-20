import { useState } from "react";
import { addPlan } from "../../services/planService";

function AddPlanModal({ show, onClose, refresh }) {

    const [plan, setPlan] = useState({
        planName: "",
        price: "",
        duration: "",
        features: ""
    });

    if (!show) return null;

    const handleChange = (e) => {
        setPlan({
            ...plan,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await addPlan({
                planName: plan.planName,
                price: Number(plan.price),
                duration: Number(plan.duration),
                features: plan.features
            });

            alert("Plan Added Successfully");

            setPlan({
                planName: "",
                price: "",
                duration: "",
                features: ""
            });

            refresh();
            onClose();

        } catch (error) {

            console.error(error);

            alert("Unable to Add Plan");

        }

    };

    return (
        <div className="modal-backdrop">

            <div className="modal-box">

                <h3>➕ Add New Plan</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="planName"
                        placeholder="Plan Name"
                        value={plan.planName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={plan.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="duration"
                        placeholder="Duration (Days)"
                        value={plan.duration}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="features"
                        rows="4"
                        placeholder="Features"
                        value={plan.features}
                        onChange={handleChange}
                        required
                    />

                    <div className="modal-buttons">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Save Plan
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddPlanModal;