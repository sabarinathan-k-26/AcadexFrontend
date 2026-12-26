import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../component/const.tsx';
import '../styles/staffDetails.css';

interface StaffFormData {
    staffId: string;
    fullName: string;
    emailAddress: string;
    phoneNumber: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    staffCategory: string;
    designation: string;
    department: string;
    highestQualification: string;
    experience: string;
    subjects: string;
    employmentType: string;
    status: string;
    dateOfJoining: string;
    salary: string;
    contactName: string;
    relationShip: string;
    contactPhone: string;
}

const INITIAL_FORM_DATA: StaffFormData = {
    staffId: '',
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    staffCategory: 'Teaching',
    designation: '',
    department: '',
    highestQualification: '',
    experience: '',
    subjects: '',
    employmentType: 'Full-Time',
    status: 'Active',
    dateOfJoining: '',
    salary: '',
    contactName: '',
    relationShip: '',
    contactPhone: '',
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
    const { state } = useLocation();
    const isEditMode = Boolean(state?.staffId);

    const [staffData, setStaffData] = useState<StaffFormData>({
        ...INITIAL_FORM_DATA,
        ...state,
        dateOfBirth: state?.dateOfBirth?.split('T')[0] || '',
        dateOfJoining: state?.dateOfJoining?.split('T')[0] || '',
    });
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

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {

        if (isEditMode) {
            e.preventDefault();
            setErrorMessage('');
            setSuccessMessage('');
            setSubmitting(true);

            try {
                const response = await axios.put(`${API_URL}/staff/updateStaff/${staffData.staffId}`, staffData, {
                    auth: {
                        username: "joyboy",
                        password: "joyboy",
                    },
                });

                if (response.status === 200 || response.status === 201) {
                    setSuccessMessage('Staff member updated successfully.');
                    setStaffData(INITIAL_FORM_DATA);
                    navigate('/staffDetails');
                }
            } catch (error) {
                console.error('Failed to update staff details:', error);
                setErrorMessage('Could not update staff details. Please check the server and try again.');
            } finally {
                setSubmitting(false);
            }

        } else {

            e.preventDefault();
            setErrorMessage('');
            setSuccessMessage('');
            setSubmitting(true);

            try {
                const response = await axios.post(`${API_URL}/staff/addStaffDetails`, staffData, {
                    auth: {
                        username: "joyboy",
                        password: "joyboy",
                    },
                });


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
        }

    };

    return (
        <div className="add-staff-page">
            <div className="add-staff-container">
                <header className="add-staff-header">
                    <div>
                        <h1>{isEditMode ? 'Edit Staff Details' : 'Add Staff Details'}</h1>
                        <p className="add-staff-subtitle">
                            {isEditMode
                                ? "Update the faculty or staff member's personal, academic, and emergency contact information."
                                : "Enter the faculty or staff member's personal, academic, and emergency contact information."}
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
                                <label htmlFor="fullName">
                                    Full Name<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    value={staffData.fullName}
                                    onChange={handleChange}
                                    placeholder="e.g. Dr. Priya Sharma"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="emailAddress">
                                    Email Address<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="emailAddress"
                                    name="emailAddress"
                                    type="email"
                                    value={staffData.emailAddress}
                                    onChange={handleChange}
                                    placeholder="name@school.edu"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="phoneNumber">
                                    Phone Number<span className="required-mark">*</span>
                                </label>
                                <input
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    type="tel"
                                    value={staffData.phoneNumber}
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
                                <label htmlFor="staffId">Staff ID</label>
                                <input
                                    id="staffId"
                                    name="staffId"
                                    type="text"
                                    value={staffData.staffId}
                                    disabled
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="staffCategory">
                                    Staff Category<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="staffCategory"
                                    name="staffCategory"
                                    value={staffData.staffCategory}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Teaching">Teaching</option>
                                    <option value="Non-Teaching">Non-Teaching</option>
                                    <option value="Administrative">Administrative</option>
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="designation">
                                    Designation / Role<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="designation"
                                    name="designation"
                                    value={staffData.designation}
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
                                <label htmlFor="department">
                                    Department / Section<span className="required-mark">*</span>
                                </label>
                                <select
                                    id="department"
                                    name="department"
                                    value={staffData.department}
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
                                <label htmlFor="highestQualification">Highest Qualification</label>
                                <input
                                    id="highestQualification"
                                    name="highestQualification"
                                    type="text"
                                    value={staffData.highestQualification}
                                    onChange={handleChange}
                                    placeholder="e.g. M.Sc., B.Ed. / Ph.D."
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="experience">Experience (Years)</label>
                                <input
                                    id="experience"
                                    name="experience"
                                    type="number"
                                    min="0"
                                    max="60"
                                    step="0.5"
                                    value={staffData.experience}
                                    onChange={handleChange}
                                    placeholder="e.g. 5"
                                />
                            </div>

                            <div className="form-field full-width">
                                <label htmlFor="subjects">Subjects / Classes Assigned</label>
                                <input
                                    id="subjects"
                                    name="subjects"
                                    type="text"
                                    value={staffData.subjects}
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
                                <label htmlFor="dateOfJoining">Date of Joining</label>
                                <input
                                    id="dateOfJoining"
                                    name="dateOfJoining"
                                    type="date"
                                    value={staffData.dateOfJoining}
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
                                <label htmlFor="contactName">Contact Name</label>
                                <input
                                    id="contactName"
                                    name="contactName"
                                    type="text"
                                    value={staffData.contactName}
                                    onChange={handleChange}
                                    placeholder="Enter contact name"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="relationShip">Relationship</label>
                                <input
                                    id="relationShip"
                                    name="relationShip"
                                    type="text"
                                    value={staffData.relationShip}
                                    onChange={handleChange}
                                    placeholder="e.g. Spouse, Parent, Sibling"
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="contactPhone">Contact Phone</label>
                                <input
                                    id="contactPhone"
                                    name="contactPhone"
                                    type="tel"
                                    value={staffData.contactPhone}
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
                            {submitting
                                ? (isEditMode ? 'Updating...' : 'Saving...')
                                : (isEditMode ? 'Update Staff' : 'Save Staff')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddStaffDetails;
