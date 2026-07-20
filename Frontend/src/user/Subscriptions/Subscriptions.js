import {
    useEffect,
    useState
} from "react";


import UserSidebar
    from "../../components/UserSidebar/UserSidebar";


import UserNavbar
    from "../../components/UserNavbar/UserNavbar";


import {
    getAllSubscriptions,
    renewSubscription
} from "../../services/subscriptionService";


import {
    makePayment
} from "../../services/paymentService";


import "./Subscriptions.css";


function Subscriptions() {


    const [
        subscriptions,
        setSubscriptions
    ] = useState([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        renewingId,
        setRenewingId
    ] = useState(null);


    useEffect(() => {

        loadSubscriptions();

    }, []);


    // =========================
    // LOAD SUBSCRIPTIONS
    // =========================

    const loadSubscriptions =
        async () => {

            try {

                const response =
                    await getAllSubscriptions();


                const userId =
                    Number(
                        localStorage
                        .getItem(
                            "userId"
                        )
                    );


                const mySubscriptions =
                    response.data.filter(
                        (sub) =>
                            sub.userId
                            === userId
                    );


                setSubscriptions(
                    mySubscriptions
                );

            }
            catch (error) {

                console.log(
                    "Subscription Error:",
                    error
                );


                alert(
                    "Unable to load subscriptions"
                );

            }
            finally {

                setLoading(false);

            }

        };


    // =========================
    // RENEW + PAYMENT
    // =========================

    const handleRenew =
        async (
            subscriptionId
        ) => {


            const confirmRenew =
                window.confirm(
                    "Do you want to renew this subscription?"
                );


            if (!confirmRenew) {

                return;

            }


            try {


                setRenewingId(
                    subscriptionId
                );


                // =========================
                // STEP 1: RENEW
                // =========================

                const renewResponse =
                    await renewSubscription(
                        subscriptionId
                    );


                const renewal =
                    renewResponse.data;


                if (
                    !renewal.success
                ) {

                    alert(
                        renewal.message
                    );


                    return;

                }


                // =========================
                // STEP 2: PAYMENT
                // =========================

                const paymentResponse =
                    await makePayment({

                        subscriptionId:
                            renewal.subscriptionId,

                        amount:
                            renewal.amount,

                        paymentMethod:
                            "UPI"

                    });


                alert(
                    paymentResponse
                    .data
                    .message
                );


                // =========================
                // STEP 3: REFRESH
                // =========================

                await loadSubscriptions();


            }
            catch (error) {


                console.log(
                    "Renew + Payment Error:",
                    error
                );


                alert(
                    error.response
                    ?.data
                    ?.message
                    ||
                    "Renewal or Payment Failed"
                );

            }
            finally {

                setRenewingId(
                    null
                );

            }

        };


    return (

        <div
            className="dashboard"
        >


            <UserSidebar />


            <div
                className="content"
            >


                <UserNavbar />


                <div
                    className=
                    "subscriptions-page"
                >


                    <h2>
                        📅 My Subscriptions
                    </h2>


                    {
                        loading
                            ? (

                                <h3>
                                    Loading subscriptions...
                                </h3>

                            )
                            : (

                                <table
                                    className=
                                    "subscriptions-table"
                                >


                                    <thead>

                                        <tr>

                                            <th>
                                                ID
                                            </th>

                                            <th>
                                                Plan
                                            </th>

                                            <th>
                                                Start Date
                                            </th>

                                            <th>
                                                End Date
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>


                                        {
                                            subscriptions
                                            .length
                                            > 0
                                                ? (

                                                    subscriptions
                                                    .map(
                                                        (
                                                            sub
                                                        ) => (

                                                            <tr
                                                                key={
                                                                    sub
                                                                    .subscriptionId
                                                                }
                                                            >


                                                                <td>
                                                                    {
                                                                        sub
                                                                        .subscriptionId
                                                                    }
                                                                </td>


                                                                <td>
                                                                    {
                                                                        sub
                                                                        .planName
                                                                    }
                                                                </td>


                                                                <td>
                                                                    {
                                                                        sub
                                                                        .startDate
                                                                        .substring(
                                                                            0,
                                                                            10
                                                                        )
                                                                    }
                                                                </td>


                                                                <td>
                                                                    {
                                                                        sub
                                                                        .endDate
                                                                        .substring(
                                                                            0,
                                                                            10
                                                                        )
                                                                    }
                                                                </td>


                                                                <td>


                                                                    <span
                                                                        className={
                                                                            sub
                                                                            .status
                                                                            ===
                                                                            "Active"

                                                                                ? "status-active"

                                                                                : "status-expired"
                                                                        }
                                                                    >

                                                                        {
                                                                            sub
                                                                            .status
                                                                        }

                                                                    </span>


                                                                </td>


                                                                <td>


                                                                    <button
                                                                        className=
                                                                        "renew-btn"


                                                                        disabled={
                                                                            renewingId
                                                                            ===
                                                                            sub
                                                                            .subscriptionId
                                                                        }


                                                                        onClick={
                                                                            () =>
                                                                                handleRenew(
                                                                                    sub
                                                                                    .subscriptionId
                                                                                )
                                                                        }
                                                                    >


                                                                        {
                                                                            renewingId
                                                                            ===
                                                                            sub
                                                                            .subscriptionId

                                                                                ? "Processing..."

                                                                                : "Renew + Pay"
                                                                        }


                                                                    </button>


                                                                </td>


                                                            </tr>

                                                        )

                                                    )

                                                )
                                                : (

                                                    <tr>

                                                        <td
                                                            colSpan="6"
                                                        >

                                                            No Subscription Found

                                                        </td>

                                                    </tr>

                                                )

                                        }


                                    </tbody>


                                </table>

                            )

                    }


                </div>


            </div>


        </div>

    );

}


export default Subscriptions;