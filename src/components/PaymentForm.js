import React, { useState } from 'react';
import styled from 'styled-components';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import firebaseConfig from '../firebaseConfig';
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate, useLocation } from "react-router-dom";
import pay from '../images/pay.jpg';

firebase.initializeApp(firebaseConfig);

// Main Background
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  background-image: linear-gradient(
      rgba(0,0,0,0.4),
      rgba(0,0,0,0.4)
    ),
    url(${pay});

  background-size: cover;
  background-position: center;
`;

// Card container
const Card = styled.div`
  width: 420px;
  padding: 25px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid #d9f3da;

  backdrop-filter: blur(6px);

  box-shadow: 0px 12px 35px rgba(0, 0, 0, 0.25);

  transition: transform 0.25s ease;
  &:hover {
    transform: translateY(-4px);
  }
`;

// Form groups
const CardField = styled.div`
  margin-bottom: 18px;
`;

const CardLabel = styled.label`
  font-size: 18px;
  font-weight: 500;
  color: #2f4f2f;
  display: block;
  margin-bottom: 6px;
`;

const CardInput = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #7fb77e;
  outline: none;
  font-size: 17px;
  background-color: #f2fcf2;

  &:focus {
    border-color: #4f8b3a;
    box-shadow: 0px 0px 6px rgba(79, 139, 58, 0.6);
  }
`;

const ErrorText = styled.div`
  color: #d53131;
  font-size: 14px;
  margin-top: 5px;
`;

const ShowHideLabel = styled.label`
  font-size: 15px;
  color: #444;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 10px;

  background: #4a7c2b;
  color: white;
  font-size: 18px;
  cursor: pointer;

  border-radius: 8px;
  border: none;
  font-weight: bold;

  transition: background .3s ease, transform .2s ease;

  &:hover {
    background: #33551c;
    transform: scale(1.01);
  }
`;

const PaymentForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth0();

  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiration, setExpiration] = useState('');
  const [cvv, setCvv] = useState('');
  const [showCvv, setShowCvv] = useState(false);

  const [errors, setErrors] = useState({});

  let pathURL = process.env.REACT_APP_MAIN_URL;

  const validateForm = () => {
    const newErrors = {};

    if (!cardholderName.trim()) newErrors.cardholderName = 'Enter cardholder name';
    if (!/^\d{16}$/.test(cardNumber)) newErrors.cardNumber = 'Enter valid 16 digit card number';
    if (!/^\d{2}\/\d{2}$/.test(expiration)) newErrors.expiration = 'Format should be MM/YY';
    if (!/^\d{3,4}$/.test(cvv)) newErrors.cvv = 'Invalid CVV';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert("Please login to continue");
      return;
    }

    if (!validateForm()) return;

    const db = firebase.firestore();
    const dataRef = db.collection('agroweather');
    await dataRef.add(location.state);

    alert("Payment Successful!");
    window.location.replace(pathURL, { replace: true });
  };

  return (
    <Container>
      <Card>

        <CardField>
          <CardLabel>Cardholder Name</CardLabel>
          <CardInput
            type="text"
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
          />
          {errors.cardholderName && <ErrorText>{errors.cardholderName}</ErrorText>}
        </CardField>

        <CardField>
          <CardLabel>Card Number</CardLabel>
          <CardInput
            type="text"
            maxLength="16"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
          {errors.cardNumber && <ErrorText>{errors.cardNumber}</ErrorText>}
        </CardField>

        <CardField>
          <CardLabel>Expiration (MM/YY)</CardLabel>
          <CardInput
            type="text"
            value={expiration}
            onChange={(e) => setExpiration(e.target.value)}
          />
          {errors.expiration && <ErrorText>{errors.expiration}</ErrorText>}
        </CardField>

        <CardField>
          <CardLabel>CVV</CardLabel>
          <CardInput
            type={showCvv ? "text" : "password"}
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            maxLength="4"
          />
          <ShowHideLabel>
            <input type="checkbox" checked={showCvv} onChange={() => setShowCvv(!showCvv)} /> Show CVV
          </ShowHideLabel>
          {errors.cvv && <ErrorText>{errors.cvv}</ErrorText>}
        </CardField>

        <Button onClick={handleSubmit}>Pay Now</Button>
        <Button onClick={() => navigate('/')}>Cancel</Button>

      </Card>
    </Container>
  );
};

export default PaymentForm;
