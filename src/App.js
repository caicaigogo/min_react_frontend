import React, {useEffect, useState} from 'react';
import { Button, message, Input} from 'antd';
import axios from 'axios';

const App = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState([]);
  const [email, setEmail] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/users')
      .then(response => {
        setUsers(response.data);
      })
      .catch(error => {
        console.error('There was an error!', error);
      });
  }, []);

  const handleSaveUser = () => {
    axios.post('http://localhost:8080/api/users', {name, email})
      .then(response => {
        setUsers([...users, response.data]);
        setName('');
        setEmail('');
        message.success('User added successfully!');
      })
      .catch(error => {
        console.error('There was an error!', error);
        message.error('Failed to add user');

      });
  };

  return (
    <div style={{padding: 24}}>
      <h1> Welecom to React with Ant Design</h1>
      <div style={{ marginBottom: 16}}>
        <Input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{marginRight: 8, width: 200}}
        />
        <Input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{marginRight: 8, width: 200}}
        />
        <Button type="primary" onClick={handleSaveUser}>
          Save User
        </Button>
      </div>
      <div>
        <h2>Users</h2>
        <ul>
          {users.map(user =>(
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
