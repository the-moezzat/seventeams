import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AUTH_TOKEN_KEY } from "@/constants/authStorage";

const Landing = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      // User is authenticated, go to headsets
      navigate('/headsets');
    } else {
      // User is not authenticated, go to login
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-text-black dark:text-white">Loading...</div>
    </div>
  );
};

export default Landing;
