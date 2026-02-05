import { Router } from 'express';
// @ts-ignore
import { getAllGrounds, getGround, createGround } from '../controllers/groundController';

const router = Router();

router.get('/', getAllGrounds);
router.post('/', createGround);
router.get('/:id', getGround);
// router.put('/:id', (req, res) => res.send('Update ground'));
// router.delete('/:id', (req, res) => res.send('Delete ground'));

export default router;
