import React, { useEffect, useState } from "react";
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import firebaseConfig from "./firebaseConfig";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Admn.module.css"; // Import the CSS module

// Initialize Firebase only once
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const Admn = () => {
  const { isAuthenticated, user, isLoading } = useAuth0();
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // 🔒 Access control for Admin only
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        alert("Please log in to access the admin dashboard.");
        navigate("/");
      } else if (user.email !== "admin@gmail.com") {
        alert("Access Denied: Only the admin can access this page.");
        navigate("/");
      }
    }
  }, [isAuthenticated, isLoading, user, navigate]);

  // 🔹 Fetch data only after admin verification
  const fetchAllData = async () => {
    try {
      const db = firebase.firestore();
      const dataRef = db.collection("agroweather");
      const snapshot = await dataRef.get();
      const fetchedData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(fetchedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user?.email === "admin@gmail.com") {
      fetchAllData();
    }
  }, [isAuthenticated, user]);

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <h2 className={styles.loadingText}>Loading Admin Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className={styles.bgGradient}>
      <div className={styles.container}>
        <h2 className={styles.title}>User Data</h2>
        <p className={styles.description}>
          Explore the data of our valued AgroWeather users and premium customers.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {data.length > 0 ? (
          data.map((d) => (
            <div className={styles.card} key={d.id}>
              <div>
                <p className={styles.cardTitle}>
                  <b>Name:</b> {d.firstName} {d.lastName}
                </p>
                <p className={styles.cardInfo}>
                  <b>Email:</b> {d.email}
                </p>
                <p className={styles.cardInfo}>
                  <b>Region:</b> {d.region}
                </p>
              </div>
              <Link to="/admin-all-subscription" state={d} className={styles.link}>
                See More...
              </Link>
            </div>
          ))
        ) : (
          <center>
            <p className={styles.description}>No users found</p>
          </center>
        )}
      </div>
    </div>
  );
};

export default Admn;
