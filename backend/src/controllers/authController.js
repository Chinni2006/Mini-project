import User from '../models/user.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, role, fatherName, dateOfBirth, bloodGroup, phoneNumber, address, aadharNumber, state, district } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (!aadharNumber) {
      return res.status(400).json({ error: 'Aadhar card number is required' });
    }

    if (!state || !district) {
      return res.status(400).json({ error: 'State and district are required' });
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const additionalData = {
      fatherName,
      dateOfBirth,
      bloodGroup,
      phoneNumber,
      address,
      aadharNumber,
      state,
      district
    };

    const userId = await User.create(name, email, password, role, additionalData);
    const user = await User.findById(userId);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        state: user.state,
        district: user.district
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await User.verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};
