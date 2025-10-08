import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './privateRoute.css'
import { IoMdHome } from "react-icons/io";

const PrivateRoute = ({ element, elName }) => {

  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('jwt')) {
      navigate('/');
    }
  }, [navigate])

  const [navTo, setNavTo] = useState(null);
  useEffect(() => {
    navigate(navTo);
  }, [navTo, navigate])

  return (
    <div className="private-route-container">
      <div className="navbar">
        <div className={elName === 'home' ? 'selected' : ''} onClick={() => setNavTo('/dashboard')}><IoMdHome /></div>
      </div>
      <div className="background">
        <div>
          {element}
        </div>
      </div>
    </div>
  );
};

export default PrivateRoute;
