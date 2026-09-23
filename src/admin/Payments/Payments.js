import { useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import {
    getAllPayments
} from "../../services/paymentService";

import "./Payments.css";


function Payments() {

    const [payments, setPayments] = useState([]);

    const [loading, setLoading] = useState(true);


    // =========================
    // LOAD PAYMENTS
    // =========================

    useEffect(() => {

        loadPayments();

    }, []);


    // =========================
    // GET ALL PAYMENTS
    // =========================

    const loadPayments = async () => {

        try {

            setLoading(true);

            const response =
                await getAllPayments();


            const paymentData =
                response.data || [];


            // =========================
            // SORT BY ACTUAL PAYMENT ID
            // =========================

            const sortedPayments =
                [...paymentData].sort(
                    (a, b) =>
                        Number(a.paymentId) -
                        Number(b.paymentId)
                );


            setPayments(sortedPayments);

        }
        catch (error) {

            console.error(
                "Load Payments Error:",
                error
            );

            alert(
                "Unable to load payments"
            );

        }
        finally {

            setLoading(false);

        }

    };


    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <main className="payments-page">


                    {/* =========================
                        PAGE HEADER
                    ========================= */}

                    <div className="payments-header">

                        <div>

                            <h2>
                                💳 Payments Management
                            </h2>

                            <p>
                                Manage all payments
                            </p>

                        </div>

                    </div>


                    {/* =========================
                        LOADING
                    ========================= */}

                    {loading ? (

                        <div className="payments-loading">

                            <div className="payments-spinner"></div>

                            <p>
                                Loading Payments...
                            </p>

                        </div>

                    ) : (

                        <div className="payments-table-container">

                            <table className="payments-table">

                                <thead>

                                    <tr>

                                        <th className="payment-id-column">
                                            ID
                                        </th>

                                        <th className="payment-user-column">
                                            User
                                        </th>

                                        <th className="payment-plan-column">
                                            Plan
                                        </th>

                                        <th className="payment-amount-column">
                                            Amount
                                        </th>

                                        <th className="payment-date-column">
                                            Date
                                        </th>

                                        <th className="payment-status-column">
                                            Status
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {payments.length > 0 ? (

                                        payments.map(
                                            (payment, index) => (

                                                <tr
                                                    key={
                                                        payment.paymentId
                                                    }
                                                >

                                                    {/* DISPLAY SERIAL NUMBER */}

                                                    <td className="payment-id-column">
                                                        {index + 1}
                                                    </td>


                                                    <td className="payment-user-column">
                                                        {payment.userName || "-"}
                                                    </td>


                                                    <td className="payment-plan-column">
                                                        {payment.planName || "-"}
                                                    </td>


                                                    <td className="payment-amount-column amount">
                                                        ₹ {payment.amount}
                                                    </td>


                                                    <td className="payment-date-column">

                                                        {payment.paymentDate
                                                            ? new Date(
                                                                payment.paymentDate
                                                            ).toLocaleDateString(
                                                                "en-IN"
                                                            )
                                                            : "-"
                                                        }

                                                    </td>


                                                    <td className="payment-status-column">

                                                        <span className="payment-status">

                                                            {payment.status || "-"}

                                                        </span>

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
                                                No Payments Available
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </main>

            </div>

        </div>

    );

}


export default Payments;