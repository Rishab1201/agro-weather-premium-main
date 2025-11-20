import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Footer from './Footer';
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Navbar';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Auth0Provider
      domain="dev-zn3pgkpeuwm5a7w3.us.auth0.com"
      clientId="YXgruPO8hUhB1rUBBxXCb02wAlEg6cXQ"
      authorizationParams={{
        redirect_uri: window.location.origin
      }}
      cacheLocation="localstorage"     // <-- keeps login state on refresh or route change
      useRefreshTokens={true}          // <-- automatically refreshes tokens silently
    >
      <BrowserRouter>
        <Navbar />
        <App />
        <Footer />
      </BrowserRouter>
    </Auth0Provider>
  </React.StrictMode>
);

reportWebVitals();
