import { useEffect, useState } from "react";

import UserSidebar from "../../components/UserSidebar/UserSidebar";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

import { getAllPayments } from "../../services/paymentService";

import "./Payments.css";


function Payments() {

    const [payments, setPayments] = useState([]);

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        loadPayments();

    }, []);


    const loadPayments = async () => {

        try {

            const response =
                await getAllPayments();


            const userId =
                Number(
                    localStorage.getItem(
                        "userId"
                    )
                );


            const myPayments =
                response.data.filter(

                    payment =>
                        payment.userId === userId

                );


            setPayments(
                myPayments
            );

        }
        catch (error) {

            console.log(
                "Payment Error:",
                error
            );


            alert(
                "Unable to load payments"
            );

        }
        finally {

            setLoading(
                false
            );

        }

    };


    return (

        <div className="dashboard">


            <UserSidebar />


            <div className="content">


                <UserNavbar />


                <div className="payments-page">


                    {/* PAGE TITLE */}

                    <h2 className="payments-title">

                        💳 Payment History

                    </h2>


                    {

                        loading

                            ? (

                                <div className="payment-loading">

                                    <div className="payment-spinner">
                                    </div>


                                    <p>
                                        Loading payments...
                                    </p>

                                </div>

                            )

                            : (

                                <div className="payments-table-container">


                                    <table className="payments-table">


                                        <thead>

                                            <tr>

                                                <th>
                                                    Payment ID
                                                </th>

                                                <th>
                                                    Plan
                                                </th>

                                                <th>
                                                    Amount
                                                </th>

                                                <th>
                                                    Payment Date
                                                </th>

                                                <th>
                                                    Status
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>


                                            {

                                                payments.length > 0

                                                    ? (

                                                        payments.map(

                                                            payment => (

                                                                <tr
                                                                    key={
                                                                        payment.paymentId
                                                                    }
                                                                >


                                                                    <td>

                                                                        <span className="payment-id">

                                                                            {
                                                                                payment.paymentId
                                                                            }

                                                                        </span>

                                                                    </td>


                                                                    <td>

                                                                        <span className="plan-name">

                                                                            {
                                                                                payment.planName
                                                                            }

                                                                        </span>

                                                                    </td>


                                                                    <td>

                                                                        <span className="payment-amount">

                                                                            ₹
                                                                            {
                                                                                payment.amount
                                                                            }

                                                                        </span>

                                                                    </td>


                                                                    <td>

                                                                        <span className="payment-date">

                                                                            {

                                                                                payment.paymentDate

                                                                                    ? payment.paymentDate.substring(
                                                                                        0,
                                                                                        10
                                                                                    )

                                                                                    : "N/A"

                                                                            }

                                                                        </span>

                                                                    </td>


                                                                    <td>

                                                                        <span

                                                                            className={

                                                                                payment.status ===
                                                                                    "Success"

                                                                                    ? "status-success"

                                                                                    : "status-failed"

                                                                            }

                                                                        >

                                                                            {

                                                                                payment.status

                                                                            }

                                                                        </span>

                                                                    </td>


                                                                </tr>

                                                            )

                                                        )

                                                    )

                                                    : (

                                                        <tr>

                                                            <td
                                                                colSpan="5"
                                                                className="no-payment"
                                                            >

                                                                No Payment Found

                                                            </td>

                                                        </tr>

                                                    )

                                            }


                                        </tbody>


                                    </table>


                                </div>

                            )

                    }


                </div>


            </div>


        </div>

    );

}


export default Payments;