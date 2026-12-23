import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { API_URL } from '../../component/const.tsx';
import '../styles/staffDetails.css';

interface StaffMember {
    id: number;
    name: string;
    email: string;
    phone: string;
    staffType: string;
    position: string;
    section: string;
    status: string;
}

const SAMPLE_STAFF: StaffMember[] = [
    {
        id: 1,
        name: 'Dr. Priya Sharma',
        email: 'priya.sharma@school.edu',
        phone: '+91 98765 43210',
        staffType: 'Teaching',
        position: 'Assistant Professor',
        section: 'Computer Science',
        status: 'Active',
    },
    {
        id: 2,
        name: 'Arun Kumar',
        email: 'arun.kumar@school.edu',
        phone: '+91 98401 22334',
        staffType: 'Teaching',
        position: 'Senior Teacher',
        section: 'Mathematics',
        status: 'On Leave',
    },
    {
        id: 3,
        name: 'Meena Nair',
        email: 'meena.nair@school.edu',
        phone: '+91 94440 55667',
        staffType: 'Non-Teaching',
        position: 'Librarian',
        section: 'Library',
        status: 'Active',
    },
];

function StaffDetailsScreen() {

    const navigate = useNavigate();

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
                        {SAMPLE_STAFF.map((staff) => (
                            <tr key={staff.id}>
                                <td>{staff.name}</td>
                                <td>{staff.email}</td>
                                <td>{staff.phone}</td>
                                <td>{staff.staffType}</td>
                                <td>{staff.position}</td>
                                <td>{staff.section}</td>
                                <td>
                                    <span className={`staff-status-pill ${staff.status.toLowerCase().replace(" ", "-")}`}>
                                        {staff.status}
                                    </span>
                                </td>
                                <td>
                                    <button type="button" className="staff-action-btn edit-btn" aria-label={`Edit ${staff.name}`}>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        Edit
                                    </button>
                                </td>
                                <td>
                                    <button type="button" className="staff-action-btn delete-btn" aria-label={`Delete ${staff.name}`}>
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
