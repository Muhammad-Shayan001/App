import { Request, Response } from 'express';
import Ground from '../models/Ground';

export const getAllGrounds = async (req: Request, res: Response) => {
  try {
    const grounds = await Ground.find();
    res.status(200).json({ success: true, data: grounds });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

export const getGround = async (req: Request, res: Response) => {
  try {
    const ground = await Ground.findById(req.params.id);
    if (!ground) {
      return res.status(404).json({ success: false, error: 'No ground found' });
    }
    res.status(200).json({ success: true, data: ground });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

export const createGround = async (req: Request, res: Response) => {
  try {
    const ground = await Ground.create(req.body);
    res.status(201).json({ success: true, data: ground });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Invalid data' });
  }
};
