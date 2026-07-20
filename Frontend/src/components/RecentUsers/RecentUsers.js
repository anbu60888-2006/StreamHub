import "./RecentUsers.css";

function RecentUsers() {

    const users = [
        {
            id:1,
            name:"Anbu",
            email:"anbu@gmail.com"
        }
    ];

    return (

        <div className="table-card">

            <h3>Recent Users</h3>

            <table>

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Email</th>

                    </tr>

                </thead>

                <tbody>

                    {users.map(user=>(
                        <tr key={user.id}>

                            <td>{user.id}</td>

                            <td>{user.name}</td>

                            <td>{user.email}</td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RecentUsers;