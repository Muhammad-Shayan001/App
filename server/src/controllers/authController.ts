import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const register = async (req: Request, res: Response) => {
  try {
    console.log('Register Request Body:', req.body);
    let { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      console.log('Missing fields', req.body);
      const errorMsg = { error: 'Please enter all fields: name, email, password are required' };
      console.log('Sending 400 response:', errorMsg);
      return res.status(400).json(errorMsg);
    }

    email = email.toLowerCase();

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      console.log(`User already exists: ${email}`);
      const errorMsg = { error: 'User already exists' };
      console.log('Sending 400 response:', errorMsg);
      return res.status(400).json(errorMsg);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      username: name,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await user.save();

    const payload = { user: { id: user.id, role: user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    res.status(201).json({ token, user: { id: user.id, name: user.username, email: user.email, role: user.role } });
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password!);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { user: { id: user.id, role: user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    res.json({ token, user: { id: user.id, name: user.username, email: user.email, role: user.role } });
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
