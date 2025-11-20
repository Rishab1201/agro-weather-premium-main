import React, { useState, useEffect } from 'react';
import './Form.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import firebaseConfig from '../firebaseConfig';
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate, useLocation } from "react-router-dom";
import formBackground from '../images/formBackground.jpg';

// initialize firebase only once
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const FormField = ({ label, id, children, error }) => (
  <div className="form-group" data-aos="fade-up" data-aos-duration="700" data-aos-easing="ease-out-cubic">
    <label htmlFor={id} className="form-label">{label}</label>
    {children}
    {error && <div className="error-message">{error}</div>}
  </div>
);

const Form = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const { isAuthenticated, user } = useAuth0();

  const [formData, setFormData] = useState({
    id: location.state ? location.state.id : null,
    firstName: '',
    lastName: '',
    email: user?.email,
    age: '',
    region: '',
    state: '',
    agricultureType: '',
    cropType: '',
    loggedInUser: user ? user.email : "",
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    region: '',
    state: '',
    agricultureType: '',
    cropType: '',
  });

  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 120 });
  }, []);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  }

  function validateField(fieldName, value) {
    let errorMessage = '';

    switch (fieldName) {
      case 'firstName':
        errorMessage = value.trim() === '' ? '*First name is required' : '';
        break;
      case 'lastName':
        errorMessage = value.trim() === '' ? '*Last name is required*' : '';
        break;
      case 'email':
        errorMessage = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Invalid email address';
        break;
      case 'age':
        errorMessage = value && value < 18 ? '*Age must be at least 18' : '';
        break;
      case 'region':
        errorMessage = value === '' ? '*Region is required' : '';
        break;
      case 'state':
        errorMessage = value === '' ? '*District is required' : '';
        break;
      case 'agricultureType':
        errorMessage = value === '' ? '*Agriculture Type is required' : '';
        break;
      case 'cropType':
        errorMessage = value === '' ? '*Crop Type is required' : '';
        break;
      default:
        break;
    }

    setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: errorMessage }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isAuthenticated) {
      alert("Please login to submit form!!");
      return;
    }

    const hasErrors = Object.values(errors).some((error) => error !== '');
    if (hasErrors) {
      alert('The form has errors. Please fix them to continue.');
      return;
    }

    navigate("/payment", { state: formData });
  }

  return (
    <div
      className="form-page min-h-screen flex items-start justify-center py-12"
      style={{
        backgroundImage: `url(${formBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }}
    >
      <div className="form-bg-overlay" aria-hidden="true" />
      <div className="form-card fade-up w-full max-w-3xl bg-white/85 backdrop-blur-md rounded-xl shadow-xl p-8 mx-4">
        <center>
          <h1 className="form-heading">
            {location.state?.title ? location.state.title : 'You Choose Weather Premium Subscription'}
          </h1>
        </center>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormField label="First Name" id="firstName" error={errors.firstName}>
              <input
                className="form-input"
                type="text"
                id="firstName"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
              />
            </FormField>

            <FormField label="Last Name" id="lastName" error={errors.lastName}>
              <input
                className="form-input"
                type="text"
                id="lastName"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </FormField>

            <FormField label="Email" id="email" error={errors.email}>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                required
                value={user?.email || ''}
                disabled
              />
            </FormField>

            <FormField label="Age" id="age" error={errors.age}>
              <input
                className="form-input"
                type="number"
                id="age"
                name="age"
                required
                value={formData.age}
                onChange={handleInputChange}
              />
            </FormField>

            <FormField label="Region" id="region" error={errors.region}>
              <select
                className="form-select"
                id="region"
                name="region"
                required
                value={formData.region}
                onChange={handleInputChange}
              >
                <option value="">Select Region</option>
                <option value="Vidarbha">Vidarbha</option>
                <option value="Marathwada">Marathwada</option>
                <option value="Konkan">Konkan</option>
                <option value="Western Maharashtra">Western Maharashtra</option>
                <option value="Northern Maharashtra">Northern Maharashtra</option>
              </select>
            </FormField>

            <FormField label="District" id="state" error={errors.state}>
              <select
                className="form-select"
                id="state"
                name="state"
                required
                value={formData.state}
                onChange={handleInputChange}
              >
                <option value="">Select your District</option>
                <option value="Ahmednagar">Ahmednagar</option>
                <option value="Akola">Akola</option>
                <option value="Amravati">Amravati</option>
                <option value="Aurangabad">Aurangabad</option>
                <option value="Beed">Beed</option>
                <option value="Bhandara">Bhandara</option>
                <option value="Buldhana">Buldhana</option>
                <option value="Chandrapur">Chandrapur</option>
                <option value="Dhule">Dhule</option>
                <option value="Gadchiroli">Gadchiroli</option>
                <option value="Gondia">Gondia</option>
                <option value="Hingoli">Hingoli</option>
                <option value="Jalgaon">Jalgaon</option>
                <option value="Jalna">Jalna</option>
                <option value="Kolhapur">Kolhapur</option>
                <option value="Latur">Latur</option>
                <option value="Mumbai City">Mumbai City</option>
                <option value="Mumbai Suburban">Mumbai Suburban</option>
                <option value="Nagpur">Nagpur</option>
                <option value="Nanded">Nanded</option>
                <option value="Nandurbar">Nandurbar</option>
                <option value="Nashik">Nashik</option>
                <option value="Osmanabad">Osmanabad</option>
                <option value="Palghar">Palghar</option>
                <option value="Parbhani">Parbhani</option>
                <option value="Pune">Pune</option>
                <option value="Raigad">Raigad</option>
                <option value="Ratnagiri">Ratnagiri</option>
                <option value="Sangli">Sangli</option>
                <option value="Satara">Satara</option>
                <option value="Sindhudurg">Sindhudurg</option>
                <option value="Solapur">Solapur</option>
                <option value="Thane">Thane</option>
                <option value="Wardha">Wardha</option>
                <option value="Washim">Washim</option>
                <option value="Yavatmal">Yavatmal</option>
              </select>
            </FormField>

            <FormField label="Agriculture Type" id="agricultureType" error={errors.agricultureType}>
              <select
                className="form-select"
                id="agricultureType"
                name="agricultureType"
                required
                value={formData.agricultureType}
                onChange={handleInputChange}
              >
                <option value="">Select Agriculture Type</option>
                <option value="organic">Organic</option>
                <option value="Dryland">Dryland</option>
                <option value="Cash Crop">Cash Crop</option>
                <option value="Diversified">Diversified</option>
                <option value="Mixed">Mixed</option>
                <option value="conventional">Conventional</option>
              </select>
            </FormField>

            <FormField label="Crop Type" id="cropType" error={errors.cropType}>
              <select
                className="form-select"
                id="cropType"
                name="cropType"
                required
                value={formData.cropType}
                onChange={handleInputChange}
              >
                <option value="">Select Crop Type</option>
                <option value="Kharif Crops">Kharif Crops</option>
                <option value="Rabi Crops">Rabi Crops</option>
                <option value="Cash Crops">Cash Crops</option>
                <option value="Horticultural Crops">Horticultural Crops</option>
                <option value="Oilseeds">Oilseeds</option>
                <option value="Industrial Crops">Industrial Crops</option>
                <option value="Pulses">Pulses</option>
              </select>
            </FormField>
          </div>

          <div className="button-container mt-8" data-aos="fade-up" data-aos-duration="700">
            <button type="submit" className="form-button glow-button">
              {location.state?.price ? location.state.price : 'Pay Rs149 NOW'}
            </button>
            <button type="button" className="form-button2" onClick={() => navigate("/")}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
