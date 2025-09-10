const express = require('express');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

// Initialize app
const app = express();
const PORT = 5000; 

app.use(cors());

app.use(bodyParser.json());


const USERS_FILE_PATH = path.join(__dirname, 'users.json');


const getUsersFromFile = () => {
  if (fs.existsSync(USERS_FILE_PATH)) {
    const data = fs.readFileSync(USERS_FILE_PATH);
    return JSON.parse(data);
  } else {
    return []; 
  }
};


const writeUsersToFile = (users) => {
  fs.writeFileSync(USERS_FILE_PATH, JSON.stringify(users, null, 2));
};

// this is register route 
app.post('/api/register', async (req, res) => {
  const { name,email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Name, email, and password are required' });
  }
  const users = getUsersFromFile();

  //will check whether user exists or not based on their mail id
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return res.status(400).json({ msg: 'User already exists' });
  }

  try {
   
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

   
    const newUser = {name, email, password: hashedPassword };
    users.push(newUser);

   
    writeUsersToFile(users);

    res.status(201).json({ msg: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  
  const users = getUsersFromFile();

  try {
    
    const user = users.find(user => user.email === email);
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

  
    res.json({ msg: 'Login successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
