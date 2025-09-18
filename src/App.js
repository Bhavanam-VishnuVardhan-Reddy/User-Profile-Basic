import { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import './App.css';

const resultStatus = {
  LOADING: 'loading',
  SUCCESS: 'success',
  FAILURE: 'failure'
};

function App() {
  const [userDetails, setUserDetails] = useState(null);
  const [status, setStatus] = useState(resultStatus.LOADING); // Start with LOADING

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (response.ok) {
          const data = await response.json();
          setUserDetails(data);
          setStatus(resultStatus.SUCCESS);
        } else {
          setStatus(resultStatus.FAILURE);
        }
      } catch (error) {
        setStatus(resultStatus.FAILURE);
      }
    };
    fetchUserDetails();
  }, []);

  const loadingElement = () => (
    <div className="spinner">
      <div className="bounce1"></div>
      <div className="bounce2"></div>
      <div className="bounce3"></div>
    </div>
  );

  const failureElement = () => (
    <div>
      <h2>Failed to fetch user details</h2>
    </div>
  );

  const successElement = () => (
    <div className="app-container">
      <ul className="user-list">
        {userDetails.map((eachUser) => (
          <li key={eachUser.id}>
            <UserCard eachUser={eachUser} />
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      {status === resultStatus.LOADING && loadingElement()}
      {status === resultStatus.FAILURE && failureElement()}
      {status === resultStatus.SUCCESS && successElement()}
    </div>
  );
}

export default App;