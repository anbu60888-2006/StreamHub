import { useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import { getReport } from "../../services/reportService";

import "./Reports.css";


function Reports() {


    const [report, setReport] = useState({

        totalUsers: 0,

        totalAdmins: 0,

        totalPlans: 0,

        totalSubscriptions: 0,

        totalPayments: 0

    });


    useEffect(() => {

        loadReport();

    }, []);


    const loadReport = async () => {


        try {


            const response =
                await getReport();


            setReport(
                response.data
            );


        }

        catch (error) {


            console.error(

                "Load Report Error:",

                error

            );


            alert(

                "Unable to load report"

            );


        }

    };


    return (


        <div className="dashboard">


            {/* ADMIN SIDEBAR */}

            <AdminSidebar />


            <div className="content">


                {/* ADMIN NAVBAR */}

                <AdminNavbar />


                <div className="reports-page">


                    {/* HEADER */}

                    <h2>

                        📊 Reports

                    </h2>


                    <p>

                        System Summary Report

                    </p>


                    {/* REPORT CARDS */}

                    <div className="report-cards">


                        <div className="report-card">

                            <h4>

                                👥 Total Users

                            </h4>


                            <h1>

                                {
                                    report.totalUsers
                                }

                            </h1>

                        </div>


                        <div className="report-card">

                            <h4>

                                👨‍💼 Total Admins

                            </h4>


                            <h1>

                                {
                                    report.totalAdmins
                                }

                            </h1>

                        </div>


                        <div className="report-card">

                            <h4>

                                📦 Total Plans

                            </h4>


                            <h1>

                                {
                                    report.totalPlans
                                }

                            </h1>

                        </div>


                        <div className="report-card">

                            <h4>

                                📅 Subscriptions

                            </h4>


                            <h1>

                                {
                                    report.totalSubscriptions
                                }

                            </h1>

                        </div>


                        <div className="report-card">

                            <h4>

                                💳 Payments

                            </h4>


                            <h1>

                                {
                                    report.totalPayments
                                }

                            </h1>

                        </div>


                    </div>


                    {/* REPORT TABLE */}

                    <table className="report-table">


                        <thead>


                            <tr>

                                <th>

                                    Module

                                </th>


                                <th>

                                    Count

                                </th>

                            </tr>


                        </thead>


                        <tbody>


                            <tr>

                                <td>

                                    Users

                                </td>


                                <td>

                                    {
                                        report.totalUsers
                                    }

                                </td>

                            </tr>


                            <tr>

                                <td>

                                    Admins

                                </td>


                                <td>

                                    {
                                        report.totalAdmins
                                    }

                                </td>

                            </tr>


                            <tr>

                                <td>

                                    Plans

                                </td>


                                <td>

                                    {
                                        report.totalPlans
                                    }

                                </td>

                            </tr>


                            <tr>

                                <td>

                                    Subscriptions

                                </td>


                                <td>

                                    {
                                        report.totalSubscriptions
                                    }

                                </td>

                            </tr>


                            <tr>

                                <td>

                                    Payments

                                </td>


                                <td>

                                    {
                                        report.totalPayments
                                    }

                                </td>

                            </tr>


                        </tbody>


                    </table>


                </div>


            </div>


        </div>

    );

}


export default Reports;