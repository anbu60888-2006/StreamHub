import { useEffect, useState } from "react";

import UserSidebar from "../../components/UserSidebar/UserSidebar";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

import { getAllPlans } from "../../services/planService";
import { subscribePlan } from "../../services/subscriptionService";
import { makePayment } from "../../services/paymentService";
import { sendNotification } from "../../services/notificationService";

import "./Plans.css";


function Plans() {

    const [plans, setPlans] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showPayment, setShowPayment] = useState(false);

    const [selectedPlan, setSelectedPlan] = useState(null);

    const [subscriptionId, setSubscriptionId] = useState(null);

    const [upiId, setUpiId] = useState("");

    const [processing, setProcessing] = useState(false);

    const [paymentSuccess, setPaymentSuccess] = useState(false);


    // =========================
    // LOAD PLANS
    // =========================

    useEffect(() => {

        loadPlans();

    }, []);


    const loadPlans = async () => {

        try {

            const response = await getAllPlans();

            setPlans(response.data);

        }
        catch (error) {

            console.error("PLANS ERROR:", error);

            alert("Unable to load plans");

        }
        finally {

            setLoading(false);

        }

    };


    // =========================
    // SUBSCRIBE
    // =========================

    const handleSubscribe = async (plan) => {

        const userId = Number(
            localStorage.getItem("userId")
        );


        if (!userId) {

            alert("Please login again");

            return;

        }


        try {

            const response = await subscribePlan({

                userId: userId,

                planId: plan.planId

            });


            const subscription = response.data;


            if (!subscription.success) {

                alert(subscription.message);

                return;

            }


            setSelectedPlan(plan);

            setSubscriptionId(
                subscription.subscriptionId
            );

            setShowPayment(true);

        }
        catch (error) {

            console.error(
                "SUBSCRIPTION ERROR:",
                error
            );

            alert(
                error.response?.data?.message
                ||
                "Subscription Failed"
            );

        }

    };


    // =========================
    // PAYMENT
    // =========================

    const handlePayment = async () => {

        if (!upiId) {

            alert("Please enter UPI ID");

            return;

        }


        if (!upiId.includes("@")) {

            alert("Enter valid UPI ID");

            return;

        }


        try {

            setProcessing(true);


            // PAYMENT PROCESSING DELAY

            await new Promise(
                resolve =>
                    setTimeout(
                        resolve,
                        2000
                    )
            );


            // SAVE PAYMENT

            const paymentResponse =
                await makePayment({

                    subscriptionId:
                        subscriptionId,

                    amount:
                        selectedPlan.price,

                    paymentMethod:
                        "UPI"

                });


            console.log(
                "PAYMENT RESPONSE:",
                paymentResponse.data
            );


            // SEND NOTIFICATION

            const userId = Number(
                localStorage.getItem("userId")
            );


            await sendNotification({

                userId: userId,

                title:
                    "Payment Successful",

                message:
                    `Your payment of ₹${selectedPlan.price} for ${selectedPlan.planName} was successful.`,

                type:
                    "Payment"

            });


            setProcessing(false);


            setUpiId("");


            // SHOW SUCCESS SCREEN

            setPaymentSuccess(true);

        }
        catch (error) {

            console.error(
                "PAYMENT ERROR:",
                error
            );


            setProcessing(false);


            alert(
                error.response?.data?.message
                ||
                "Payment Failed"
            );

        }

    };


    // =========================
    // CLOSE PAYMENT
    // =========================

    const closePayment = () => {

        setShowPayment(false);

        setPaymentSuccess(false);

        setSelectedPlan(null);

        setSubscriptionId(null);

        setUpiId("");

        setProcessing(false);

    };


    return (

        <div className="dashboard">


            {/* SIDEBAR */}

            <UserSidebar />


            {/* MAIN CONTENT */}

            <div className="content">


                <UserNavbar />


                <div className="dashboard-content">


                    <h2>
                        Available Plans
                    </h2>


                    {/* LOADING */}

                    {

                        loading

                            ? (

                                <h3>
                                    Loading plans...
                                </h3>

                            )

                            :


                            plans.length === 0

                                ? (

                                    <h3>
                                        No plans available
                                    </h3>

                                )

                                : (

                                    <div
                                        className="plans-container"
                                    >

                                        {

                                            plans.map(
                                                plan => (

                                                    <div
                                                        className="plan-card"
                                                        key={
                                                            plan.planId
                                                        }
                                                    >


                                                        <h2>
                                                            {
                                                                plan.planName
                                                            }
                                                        </h2>


                                                        <h3>
                                                            ₹
                                                            {
                                                                plan.price
                                                            }
                                                        </h3>


                                                        <p>
                                                            Duration:
                                                            {" "}
                                                            {
                                                                plan.duration
                                                            }
                                                            {" "}
                                                            days
                                                        </p>


                                                        <p>
                                                            {
                                                                plan.features
                                                            }
                                                        </p>


                                                        <button
                                                            className="subscribe-btn"
                                                            onClick={
                                                                () =>
                                                                    handleSubscribe(
                                                                        plan
                                                                    )
                                                            }
                                                        >

                                                            Subscribe

                                                        </button>


                                                    </div>

                                                )

                                            )

                                        }

                                    </div>

                                )

                    }

                </div>

            </div>


            {/* =========================
                PAYMENT POPUP
            ========================= */}

            {

                showPayment && (

                    <div
                        className="payment-overlay"
                    >


                        <div
                            className="payment-modal"
                        >


                            {/* =========================
                                SUCCESS SCREEN
                            ========================= */}

                            {

                                paymentSuccess

                                    ? (

                                        <div
                                            className="success-screen"
                                        >


                                            <div
                                                className="success-tick"
                                            >

                                                <svg
                                                    className="checkmark"
                                                    viewBox="0 0 52 52"
                                                >

                                                    <circle
                                                        className="checkmark-circle"
                                                        cx="26"
                                                        cy="26"
                                                        r="25"
                                                        fill="none"
                                                    />


                                                    <path
                                                        className="checkmark-check"
                                                        fill="none"
                                                        d="M14 27l7 7 16-16"
                                                    />

                                                </svg>

                                            </div>


                                            <h2>
                                                Payment Successful
                                            </h2>


                                            <p>
                                                ₹
                                                {
                                                    selectedPlan.price
                                                }

                                                {" "}
                                                payment completed
                                            </p>


                                            <button
                                                onClick={
                                                    closePayment
                                                }
                                            >

                                                Done

                                            </button>


                                        </div>

                                    )


                                    :


                                    processing

                                        ? (

                                            /* =========================
                                               PROCESSING SCREEN
                                            ========================= */

                                            <div
                                                className="payment-processing"
                                            >


                                                <div
                                                    className="loader"
                                                >
                                                </div>


                                                <p>
                                                    Processing Payment...
                                                </p>


                                            </div>

                                        )


                                        : (

                                            /* =========================
                                               PAYMENT FORM
                                            ========================= */

                                            <>


                                                <h2>
                                                    Complete Payment
                                                </h2>


                                                <p
                                                    className="payment-subtitle"
                                                >

                                                    Plan:

                                                    {" "}

                                                    <b>
                                                        {
                                                            selectedPlan.planName
                                                        }
                                                    </b>

                                                </p>


                                                <h2>
                                                    ₹
                                                    {
                                                        selectedPlan.price
                                                    }
                                                </h2>


                                                <label>
                                                    UPI ID
                                                </label>


                                                <input

                                                    type="text"

                                                    placeholder="example@upi"

                                                    value={
                                                        upiId
                                                    }

                                                    onChange={
                                                        e =>
                                                            setUpiId(
                                                                e.target.value
                                                            )
                                                    }

                                                />


                                                {/* BUTTONS */}

                                                <div
                                                    className="payment-buttons"
                                                >


                                                    <button
                                                        className="pay-now-btn"
                                                        onClick={
                                                            handlePayment
                                                        }
                                                    >

                                                        Pay ₹
                                                        {
                                                            selectedPlan.price
                                                        }

                                                    </button>


                                                    <button
                                                        className="cancel-payment-btn"
                                                        onClick={
                                                            closePayment
                                                        }
                                                    >

                                                        Cancel

                                                    </button>


                                                </div>


                                            </>

                                        )

                            }


                        </div>


                    </div>

                )

            }


        </div>

    );

}


export default Plans;