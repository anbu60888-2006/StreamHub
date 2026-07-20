import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";
import { getAllPayments } from "../../services/paymentService";
import "./Payments.css";

function Payments() {

    const [payments, setPayments] = useState([]);

    useEffect(() => {
        loadPayments();
    }, []);

    const loadPayments = async () => {

        try {

            const response = await getAllPayments();

            setPayments(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load payments");

        }

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <div className="payments-page">

                    <div className="payments-header">

                        <div>

                            <h2>💳 Payments Management</h2>

                            <p>Manage all payments</p>

                        </div>

                    </div>

                    <table className="payments-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>User</th>
                                <th>Plan</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                payments.length > 0 ?

                                    payments.map((payment) => (

                                        <tr key={payment.paymentId}>

                                            <td>{payment.paymentId}</td>
                                            <td>{payment.userName}</td>
                                            <td>{payment.planName}</td>
                                            <td>₹ {payment.amount}</td>
                                            <td>{payment.paymentDate?.substring(0,10)}</td>
                                            <td>{payment.status}</td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td colSpan="6" className="no-data">

                                            No Payments Available

                                        </td>

                                    </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Payments;