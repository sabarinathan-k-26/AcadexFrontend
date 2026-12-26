import { useNavigate } from 'react-router-dom';
import '../styles/staffDetails.css';
import { useEffect, useState } from 'react';
import { API_URL } from '../../component/const';
import axios from 'axios';

interface StaffMember {
    staffId: string;
    fullName: string;
    emailAddress: string;
    phoneNumber: string;
    staffCategory: string;
    designation: string;
    department: string;
    status: string;
}

function StaffDetailsScreen() {

    const navigate = useNavigate();
    const [staffList, setStaffList] = useState<StaffMember[]>([]);

    useEffect(() => {
        fetchStaffDetails();
    }, []);

    const fetchStaffDetails = async () => {
        try {
            const resp = await axios.get<StaffMember[]>(`${API_URL}/staff/getStaffDetails`, {
                auth: {
                    username: "joyboy",
                    password: "joyboy",
                },
            });

            setStaffList(Array.isArray(resp.data) ? resp.data : []);
        } catch (error) {
            console.error("Failed to fetch staff details:", error);
        }
    };

    const onPraticularstaff = async (staffId: string) => {
        try {
            console.log("staff id number or string ", staffId);
            const partiresponse = await axios.get(`${API_URL}/staff/particularStaff/${staffId}`, {
                auth: {
                    username: "joyboy",
                    password: "joyboy",
                },
            });

            if (partiresponse.status === 200 && partiresponse.data) {
                navigate("/addStaffDetails", { state: partiresponse.data });
            }
        } catch (error) {
            console.error("Failed to fetch staff member details:", error);
        }
    };

    const handleDeleteStaff = async (staffId: string) => {

        try {
            const deleteReps = await axios.delete(`${API_URL}/staff/deleteStaff/${staffId}`, {
                auth: {
                    username: "joyboy",
                    password: "joyboy",
                },
            });

            if (deleteReps.status === 200) {
                fetchStaffDetails();
            }
        } catch (error) {
            console.error("Failed to delete staff member:", error);
        }
    };

    return (
        <div className="staff-overall-layout">
            <div className="add-Staff">
                <h3 style={{ fontSize: '30px' }}>Staff Details</h3>
                <button style={{ fontSize: '18px' }} type="button" onClick={() => navigate("/addStaffDetails")}>Add Staff</button>
            </div>

            <div className="staff-details-table-card">
                <table className="staff-table staff-details-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone Number</th>
                            <th>Staff Category</th>
                            <th>Designation</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {staffList.map((staff) => (
                            <tr key={staff.staffId}>
                                <td>{staff.fullName}</td>
                                <td>{staff.emailAddress}</td>
                                <td>{staff.phoneNumber}</td>
                                <td>{staff.staffCategory}</td>
                                <td>{staff.designation}</td>
                                <td>{staff.department}</td>
                                <td>
                                    <span className={`staff-status-pill ${(staff.status ?? "").toLowerCase().replace(/\s+/g, "-")}`}>
                                        {staff.status}
                                    </span>
                                </td>
                                <td>
                                    <button type="button" className="staff-action-btn edit-btn" onClick={() => onPraticularstaff(staff.staffId)} aria-label='Edit'>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        Edit
                                    </button>
                                </td>
                                <td>
                                    <button type="button" className="staff-action-btn delete-btn" onClick={() => { handleDeleteStaff(staff.staffId) }} aria-label='Delete'>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6" />
                                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                            <path d="M10 11v6" />
                                            <path d="M14 11v6" />
                                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                        </svg>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default StaffDetailsScreen;
