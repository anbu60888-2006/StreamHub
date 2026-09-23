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


    /* =====================================================
       LOAD PLANS
    ===================================================== */

    useEffect(() => {

        loadPlans();

    }, []);


    /* =====================================================
       SEARCH
    ===================================================== */

    useEffect(() => {

        const searchText =
            search.toLowerCase().trim();


        const result =
            plans.filter((plan) => {

                const planName =
                    plan.planName?.toLowerCase() || "";

                const features =
                    plan.features?.toLowerCase() || "";


                return (
                    planName.includes(searchText) ||
                    features.includes(searchText)
                );

            });


        setFilteredPlans(result);

    }, [search, plans]);


    /* =====================================================
       GET PLANS
    ===================================================== */

    const loadPlans = async () => {

        try {

            setLoading(true);

            const response =
                await getAllPlans();

            setPlans(response.data || []);

        }
        catch (error) {

            console.error(
                "Load Plans Error:",
                error
            );

            alert("Unable to load plans");

        }
        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       DELETE PLAN
    ===================================================== */

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this plan?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            await deletePlan(id);

            alert(
                "Plan Deleted Successfully"
            );

            await loadPlans();

        }
        catch (error) {

            console.error(
                "Delete Plan Error:",
                error
            );

            alert("Delete Failed");

        }

    };


    /* =====================================================
       ADD PLAN
    ===================================================== */

    const handleAdd = () => {

        setSelectedPlan(null);

        setShowModal(true);

    };


    /* =====================================================
       EDIT PLAN
    ===================================================== */

    const handleEdit = (plan) => {

        setSelectedPlan(plan);

        setShowEditModal(true);

    };


    return (

        <div>

            <AdminSidebar />


            <main className="admin-main-content">

                <AdminNavbar />


                <section className="plans-page">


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
                            type="button"
                            className="add-btn"
                            onClick={handleAdd}
                        >

                            <FaPlus />

                            <span>
                                Add Plan
                            </span>

                        </button>

                    </div>


                    {/* SEARCH */}

                    <div className="plans-search-wrapper">

                        <div className="search-box">

                            <FaSearch />

                            <input
                                type="text"
                                placeholder="Search Plan..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>


                    {/* TABLE */}

                    {loading ? (

                        <h2 className="loading">
                            Loading Plans...
                        </h2>

                    ) : (

                        <div className="table-wrapper">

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

                                        filteredPlans.map(
                                            (plan) => (

                                                <tr
                                                    key={
                                                        plan.planId
                                                    }
                                                >

                                                    <td>
                                                        {
                                                            plan.planId
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            plan.planName
                                                        }
                                                    </td>

                                                    <td>
                                                        ₹{" "}
                                                        {
                                                            plan.price
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            plan.duration
                                                        }{" "}
                                                        Days
                                                    </td>

                                                    <td>
                                                        {
                                                            plan.features
                                                        }
                                                    </td>

                                                    <td>

                                                        <button
                                                            type="button"
                                                            className="edit-btn"
                                                            onClick={() =>
                                                                handleEdit(
                                                                    plan
                                                                )
                                                            }
                                                        >

                                                            <FaEdit />

                                                            <span>
                                                                Edit
                                                            </span>

                                                        </button>


                                                        <button
                                                            type="button"
                                                            className="delete-btn"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    plan.planId
                                                                )
                                                            }
                                                        >

                                                            <FaTrash />

                                                            <span>
                                                                Delete
                                                            </span>

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )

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

                        </div>

                    )}

                </section>

            </main>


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