import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../component/const.tsx';
import '../styles/staffDetails.css';

interface StaffFormData {
    employeeId: string;
    name: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    staffType: string;
    position: string;
    section: string;
    qualification: string;
    experienceYears: string;
    assignedSubjects: string;
    employmentType: string;
    joiningDate: string;
    salary: string;
    status: string;
    emergencyContactName: string;
    emergencyContactRelation: string;
    emergencyContactPhone: string;
}

const INITIAL_FORM_DATA: StaffFormData = {
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    staffType: 'Teaching',
    position: '',
    section: '',
    qualification: '',
    experienceYears: '',
    assignedSubjects: '',
    employmentType: 'Full-Time',
    joiningDate: '',
    salary: '',
    status: 'Active',
    emergencyContactName: '',
    emergencyContactRelation: '',
    emergencyContactPhone: '',
};

const DESIGNATIONS = [
    'Principal',
    'Vice Principal',
    'Head of Department (HOD)',
    'Professor',
    'Associate Professor',
    'Assistant Professor',
    'Lecturer',
    'Senior Teacher',
    'Teacher',
    'Lab Assistant',
    'Librarian',
    'Physical Education Instructor',
    'Counselor',
    'Accountant',
    'Administrative Officer',
    'Office Staff',
];

const DEPARTMENTS = [
    'Computer Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'Languages',
    'Commerce',
    'Economics',
    'History & Social Studies',
    'Engineering',
    'Physical Education',
    'Library',
    'Laboratory',
    'Administration',
    'Accounts',
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function AddStaffDetails() {
    const navigate = useNavigate();

    const [staffData, setStaffData] = useState<StaffFormData>(INITIAL_FORM_DATA);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setStaffData((prev) => ({ ...prev, [name]: value }));
        if (errorMessage) setErrorMessage('');
        if (successMessage) setSuccessMessage('');
    };

    const handleReset = () => {
        setStaffData(INITIAL_FORM_DATA);
        setErrorMessage('');
        setSuccessMessage('');
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');
        setSubmitting(true);

        try {
            const response = await axios.post(`${API_URL}/api/AddStaffDetails`, staffData);

            if (response.status === 200 || response.status === 201) {
                setSuccessMessage('Staff member added successfully.');
                setStaffData(INITIAL_FORM_DATA);
                navigate('/staffDetails');
            }
        } catch (error) {
            console.error('Failed to save staff details:', error);
            setErrorMessage('Could not save staff details. Please check the server and try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="add-staff-page">
            <div className="add-staff-container">
                <header className="add-staff-header">
                    <div>
                        <h1>Add Staff Details</h1>
                        <p className="add-staff-subtitle">
                            Enter the faculty or staff member's personal, academic, and emergency contact information.
                        </p>
                    </div>
                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => navigate('/staffDetails')}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                        Back to Staff Details
                    </button>
                </header>

                <form className="add-staff-card" onSubmit={handleSubmit}>
                    {errorMessage && <div className="form-alert error">{errorMessage}</div>}
                    {successMessage && <div className="form-alert success">{successMessage}</div>}

                    <section className="form-section">
                        <h2 className="form-section-title">Personal Information</h2>
                        <div className="form-grid">
                            <div className="form-field">
                                <label htmlFor="name">
                                    Full Name<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={staffData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. Dr. Priya Sharma"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="email">
                                    Email Address<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={staffData.email}
                                    onChange={handleChange}
                                    placeholder="name@school.edu"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="phone">
                                    Phone Number<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={staffData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="dateOfBirth">Date of Birth</label>
                                <input
                                    id="dateOfBirth"
                                    name="dateOfBirth"
                                    type="date"
                                    value={staffData.dateOfBirth}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="gender">Gender</label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={staffData.gender}
                                    onChange={handleChange}
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                    <option value="Prefer not to say">Prefer not to say</option>
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="bloodGroup">Blood Group</label>
                                <select
                                    id="bloodGroup"
                                    name="bloodGroup"
                                    value={staffData.bloodGroup}
                                    onChange={handleChange}
                                >
                                    <option value="">Select blood group</option>
                                    {BLOOD_GROUPS.map((group) => (
                                        <option key={group} value={group}>{group}</option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </section>

                    <section className="form-section">
                        <h2 className="form-section-title">Address</h2>
                        <div className="form-grid">
                            <div className="form-field full-width">
                                <label htmlFor="street">Street</label>
                                <input
                                    id="street"
                                    name="street"
                                    type="text"
                                    value={staffData.street}
                                    onChange={handleChange}
                                    placeholder="e.g. 12 MG Road, Near Central Library"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="city">City</label>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    value={staffData.city}
                                    onChange={handleChange}
                                    placeholder="e.g. Chennai"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="state">State</label>
                                <input
                                    id="state"
                                    name="state"
                                    type="text"
                                    value={staffData.state}
                                    onChange={handleChange}
                                    placeholder="e.g. Tamil Nadu"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="pincode">Pincode</label>
                                <input
                                    id="pincode"
                                    name="pincode"
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={10}
                                    value={staffData.pincode}
                                    onChange={handleChange}
                                    placeholder="e.g. 600001"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="form-section">
                        <h2 className="form-section-title">Academic & Staff Information</h2>
                        <div className="form-grid">
                            <div className="form-field">
                                <label htmlFor="employeeId">Staff ID</label>
                                <input
                                    id="employeeId"
                                    name="employeeId"
                                    type="text"
                                    value={staffData.employeeId}
                                    disabled
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="staffType">
                                    Staff Category<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="staffType"
                                    name="staffType"
                                    value={staffData.staffType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Teaching">Teaching</option>
                                    <option value="Non-Teaching">Non-Teaching</option>
                                    <option value="Administrative">Administrative</option>
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="position">
                                    Designation / Role<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="position"
                                    name="position"
                                    value={staffData.position}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled>Select designation</option>
                                    {DESIGNATIONS.map((role) => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="section">
                                    Department / Section<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="section"
                                    name="section"
                                    value={staffData.section}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled>Select department</option>
                                    {DEPARTMENTS.map((dept) => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="qualification">Highest Qualification</label>
                                <input
                                    id="qualification"
                                    name="qualification"
                                    type="text"
                                    value={staffData.qualification}
                                    onChange={handleChange}
                                    placeholder="e.g. M.Sc., B.Ed. / Ph.D."
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="experienceYears">Experience (Years)</label>
                                <input
                                    id="experienceYears"
                                    name="experienceYears"
                                    type="number"
                                    min="0"
                                    max="60"
                                    step="0.5"
                                    value={staffData.experienceYears}
                                    onChange={handleChange}
                                    placeholder="e.g. 5"
                                />
                            </div>

                            <div className="form-field full-width">
                                <label htmlFor="assignedSubjects">Subjects / Classes Assigned</label>
                                <input
                                    id="assignedSubjects"
                                    name="assignedSubjects"
                                    type="text"
                                    value={staffData.assignedSubjects}
                                    onChange={handleChange}
                                    placeholder="e.g. Grade 10 Physics, B.Sc. CS - DBMS"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="employmentType">Employment Type</label>
                                <select
                                    id="employmentType"
                                    name="employmentType"
                                    value={staffData.employmentType}
                                    onChange={handleChange}
                                >
                                    <option value="Full-Time">Full-Time</option>
                                    <option value="Part-Time">Part-Time</option>
                                    <option value="Visiting Faculty">Visiting Faculty</option>
                                    <option value="Contract">Contract</option>
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="status">
                                    Status<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="status"
                                    name="status"
                                    value={staffData.status}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Active">Active</option>
                                    <option value="On Leave">On Leave</option>
                                    <option value="Not Active">Not Active</option>
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="joiningDate">Date of Joining</label>
                                <input
                                    id="joiningDate"
                                    name="joiningDate"
                                    type="date"
                                    value={staffData.joiningDate}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="salary">Salary</label>
                                <input
                                    id="salary"
                                    name="salary"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={staffData.salary}
                                    onChange={handleChange}
                                    placeholder="e.g. 45000"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="form-section">
                        <h2 className="form-section-title">Emergency Contact</h2>
                        <div className="form-grid">
                            <div className="form-field">
                                <label htmlFor="emergencyContactName">Contact Name</label>
                                <input
                                    id="emergencyContactName"
                                    name="emergencyContactName"
                                    type="text"
                                    value={staffData.emergencyContactName}
                                    onChange={handleChange}
                                    placeholder="Enter contact name"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="emergencyContactRelation">Relationship</label>
                                <input
                                    id="emergencyContactRelation"
                                    name="emergencyContactRelation"
                                    type="text"
                                    value={staffData.emergencyContactRelation}
                                    onChange={handleChange}
                                    placeholder="e.g. Spouse, Parent, Sibling"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="emergencyContactPhone">Contact Phone</label>
                                <input
                                    id="emergencyContactPhone"
                                    name="emergencyContactPhone"
                                    type="tel"
                                    value={staffData.emergencyContactPhone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>
                    </section>

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={handleReset}
                            disabled={submitting}
                        >
                            Reset
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => navigate('/staffDetails')}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={submitting}
                        >
                            {submitting ? 'Saving...' : 'Save Staff'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddStaffDetails;
