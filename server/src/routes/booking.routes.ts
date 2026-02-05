import { Router } from 'express';
// @ts-ignore
import { createBooking } from '../controllers/bookingController';

const router = Router();

router.get('/', (req, res) => res.json({ success: true, data: [] }));
router.post('/', createBooking);
router.get('/:id', (req, res) => res.json({ success: true, data: {} }));
// router.put('/:id', (req, res) => res.send('Update booking'));
// router.delete('/:id', (req, res) => res.send('Delete booking'));

export default router;
