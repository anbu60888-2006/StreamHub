import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";
import { getAllSubscriptions } from "../../services/subscriptionService";
import "./Subscriptions.css";

function Subscriptions() {

    const [subscriptions, setSubscriptions] = useState([]);

    useEffect(() => {
        loadSubscriptions();
    }, []);

    const loadSubscriptions = async () => {

        try {

            const response = await getAllSubscriptions();

            console.log(response.data);

            setSubscriptions(response.data);

        }
        catch (error) {

            console.error(error);

            alert("Unable to load subscriptions");

        }

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <div className="subscriptions-page">

                    <div className="subscriptions-header">

                        <div>

                            <h2>📅 Subscription Management</h2>

                            <p>Manage all user subscriptions</p>

                        </div>

                    </div>

                    <table className="subscriptions-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>User</th>
                                <th>Plan</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                subscriptions.length > 0 ?

                                    subscriptions.map((sub) => (

                                        <tr key={sub.subscriptionId}>

                                            <td>{sub.subscriptionId}</td>

                                            <td>{sub.userName}</td>

                                            <td>{sub.planName}</td>

                                            <td>{sub.startDate?.substring(0,10)}</td>

                                            <td>{sub.endDate?.substring(0,10)}</td>

                                            <td>{sub.status}</td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td colSpan="6" className="no-data">

                                            No Subscriptions Available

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

export default Subscriptions;