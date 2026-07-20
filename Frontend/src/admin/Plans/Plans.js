import { useEffect, useState } from "react";
import {
    FaSearch,
    FaEdit,
    FaTrash,
    FaPlus
} from "react-icons/fa";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import AddPlanModal from "./AddPlanModal";
import EditPlanModal from "./EditPlanModal";

import {
    getAllPlans,
    deletePlan
} from "../../services/planService";

import "./Plans.css";

function Plans() {

    const [plans, setPlans] = useState([]);
    const [filteredPlans, setFilteredPlans] = useState([]);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);

    const [selectedPlan, setSelectedPlan] = useState(null);


    // =========================
    // LOAD PLANS
    // =========================

    useEffect(() => {

        loadPlans();

    }, []);


    // =========================
    // SEARCH
    // =========================

    useEffect(() => {

        const searchText = search.toLowerCase();

        const result = plans.filter((plan) =>

            plan.planName
                ?.toLowerCase()
                .includes(searchText)

            ||

            plan.features
                ?.toLowerCase()
                .includes(searchText)

        );

        setFilteredPlans(result);

    }, [search, plans]);


    // =========================
    // GET ALL PLANS
    // =========================

    const loadPlans = async () => {

        try {

            setLoading(true);

            const response = await getAllPlans();

            setPlans(response.data);

        }
        catch (error) {

            console.error("Load Plans Error:", error);

            alert("Unable to load plans");

        }
        finally {

            setLoading(false);

        }

    };


    // =========================
    // DELETE PLAN
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm("Are you sure you want to delete this plan?");

        if (!confirmDelete) return;


        try {

            await deletePlan(id);

            alert("Plan Deleted Successfully");

            loadPlans();

        }
        catch (error) {

            console.error("Delete Plan Error:", error);

            alert("Delete Failed");

        }

    };


    // =========================
    // ADD PLAN
    // =========================

    const handleAdd = () => {

        setSelectedPlan(null);

        setShowModal(true);

    };


    // =========================
    // EDIT PLAN
    // =========================

    const handleEdit = (plan) => {

        setSelectedPlan(plan);

        setShowEditModal(true);

    };


    return (

        <div className="dashboard">


            {/* ADMIN SIDEBAR */}

            <AdminSidebar />


            <div className="content">


                {/* ADMIN NAVBAR */}

                <AdminNavbar />


                <div className="plans-page">


                    {/* HEADER */}

                    <div className="plans-header">


                        <div>

                            <h2>
                                📦 Plans Management
                            </h2>

                            <p>
                                Manage StreamHub Subscription Plans
                            </p>

                        </div>


                        <button
                            className="add-btn"
                            onClick={handleAdd}
                        >

                            <FaPlus />

                            Add Plan

                        </button>


                    </div>


                    {/* SEARCH */}

                    <div className="search-box">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search Plan..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    {/* TABLE */}

                    {loading ? (

                        <h2 className="loading">

                            Loading Plans...

                        </h2>

                    ) : (

                        <table className="plans-table">


                            <thead>

                                <tr>

                                    <th>ID</th>

                                    <th>Plan</th>

                                    <th>Price</th>

                                    <th>Duration</th>

                                    <th>Features</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>


                                {filteredPlans.length > 0 ? (

                                    filteredPlans.map((plan) => (

                                        <tr
                                            key={plan.planId}
                                        >


                                            <td>

                                                {plan.planId}

                                            </td>


                                            <td>

                                                {plan.planName}

                                            </td>


                                            <td>

                                                ₹ {plan.price}

                                            </td>


                                            <td>

                                                {plan.duration} Days

                                            </td>


                                            <td>

                                                {plan.features}

                                            </td>


                                            <td>


                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        handleEdit(plan)
                                                    }
                                                >

                                                    <FaEdit />

                                                    Edit

                                                </button>


                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(
                                                            plan.planId
                                                        )
                                                    }
                                                >

                                                    <FaTrash />

                                                    Delete

                                                </button>


                                            </td>


                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="no-data"
                                        >

                                            No Plans Found

                                        </td>

                                    </tr>

                                )}


                            </tbody>


                        </table>

                    )}


                </div>


            </div>


            {/* ADD PLAN MODAL */}

            <AddPlanModal

                show={showModal}

                onClose={() =>
                    setShowModal(false)
                }

                refresh={loadPlans}

            />


            {/* EDIT PLAN MODAL */}

            <EditPlanModal

                show={showEditModal}

                onClose={() =>
                    setShowEditModal(false)
                }

                refresh={loadPlans}

                selectedPlan={selectedPlan}

            />


        </div>

    );

}

export default Plans;