import React, { useState } from 'react';
import { registerUser } from '../api/userService';

const Register = () => {
    const [formData, setFormData] = useState({
        OrgId: '',
        firstName: '',
        lastName: '',
        DoB: '',
        phoneNumber: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await registerUser(formData);
            alert(result.message); // "User registration complete"
        } catch (err) {
            alert("Error: " + (err.error || err.message));
        }
    };

    return (
        <div className="form-container">
            <h2>User Registration</h2>
            <form onSubmit={handleSubmit}>
                <input name="firstName" placeholder="First Name" onChange={handleChange} required />
                <input name="lastName" placeholder="Last Name" onChange={handleChange} />
                <input name="DoB" type="date" onChange={handleChange} />
                <input name="phoneNumber" placeholder="Phone" onChange={handleChange} />
                <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;