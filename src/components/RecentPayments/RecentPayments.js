import "./RecentPayments.css";

function RecentPayments(){

    const payments=[

        {
            id:1,
            amount:"₹299",
            status:"Success"
        }

    ];

    return(

        <div className="table-card">

            <h3>Recent Payments</h3>

            <table>

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Amount</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {payments.map(payment=>(

                        <tr key={payment.id}>

                            <td>{payment.id}</td>

                            <td>{payment.amount}</td>

                            <td>{payment.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RecentPayments;