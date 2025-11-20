import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";

const AutoLogin = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect({
        prompt: "none", // silent session check
        authorizationParams: {
          audience: "https://dev-zn3pgkpeuwm5a7w3.us.auth0.com/api/v2/",
          scope: "openid profile email",
        },
      });
    }
  }, [isAuthenticated, isLoading, loginWithRedirect]);

  return null;
};

export default AutoLogin;
