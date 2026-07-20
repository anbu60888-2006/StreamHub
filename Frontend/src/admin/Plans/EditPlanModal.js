import { useState, useEffect } from "react";
import { updatePlan } from "../../services/planService";

function EditPlanModal({ show, onClose, refresh, selectedPlan }) {

    const [plan, setPlan] = useState({
        planName: "",
        price: "",
        duration: "",
        features: ""
    });

    useEffect(() => {

        if (selectedPlan) {

            setPlan({
                planName: selectedPlan.planName,
                price: selectedPlan.price,
                duration: selectedPlan.duration,
                features: selectedPlan.features
            });

        }

    }, [selectedPlan]);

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

            await updatePlan(selectedPlan.planId, {
                planName: plan.planName,
                price: Number(plan.price),
                duration: Number(plan.duration),
                features: plan.features
            });

            alert("Plan Updated Successfully");

            refresh();

            onClose();

        }
        catch (error) {

            console.error(error);

            alert("Unable to Update Plan");

        }

    };

    return (

        <div className="modal-backdrop">

            <div className="modal-box">

                <h3>✏ Edit Plan</h3>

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
                        rows="4"
                        name="features"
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
                            Update Plan
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default EditPlanModal;