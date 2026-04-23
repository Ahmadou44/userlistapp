import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
      } catch (error) {
        console.error("Erreur lors de la récupération des utilisateurs :", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="App">
      <h1>Annuaire des Utilisateurs</h1>
      <div className="user-grid">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p><strong>📧 Email:</strong> {user.email}</p>
            <p><strong>📍 Ville:</strong> {user.address.city}</p>
            <p><strong>🏢 Entreprise:</strong> {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;