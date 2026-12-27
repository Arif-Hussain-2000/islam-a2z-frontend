import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {

    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {

        const verifyUser = async () => {

            const adminToken = sessionStorage.getItem("adminToken");
            const userToken = sessionStorage.getItem("userToken");

            try {

                // Admin Verification
                if (adminToken) {

                    const response = await fetch(
                        `${process.env.REACT_APP_API_URL}/api/auth/me`,
                        {
                            headers: {
                                Authorization: `Bearer ${adminToken}`
                            }
                        }
                    );

                    if (response.ok) {
                        setAuthenticated(true);
                        return;
                    }

                    sessionStorage.removeItem("adminToken");
                }

                // User Verification
                if (userToken) {

                    const response = await fetch(
                        `${process.env.REACT_APP_API_URL}/api/users/me`,
                        {
                            headers: {
                                Authorization: `Bearer ${userToken}`
                            }
                        }
                    );

                    if (response.ok) {
                        setAuthenticated(true);
                        return;
                    }

                    sessionStorage.removeItem("userToken");
                }

            } catch (error) {

                console.log("Authentication error:", error);

            } finally {

                setLoading(false);

            }

        };

        verifyUser();

    }, []);

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    if (!authenticated) {
        return <Navigate to="/admin" replace />;
    }

    return children;
};