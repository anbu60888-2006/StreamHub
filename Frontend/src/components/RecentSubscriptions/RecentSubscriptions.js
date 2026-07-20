import "./RecentSubscriptions.css";

function RecentSubscriptions(){

    const subscriptions=[

        {
            id:2,
            plan:"Basic",
            status:"Active"
        }

    ];

    return(

        <div className="table-card">

            <h3>Recent Subscriptions</h3>

            <table>

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Plan</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {subscriptions.map(subscription=>(

                        <tr key={subscription.id}>

                            <td>{subscription.id}</td>

                            <td>{subscription.plan}</td>

                            <td>{subscription.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RecentSubscriptions;