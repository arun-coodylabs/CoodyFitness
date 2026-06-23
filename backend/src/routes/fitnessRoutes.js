import { Router } from 'express';
import { generatePlan, getHistory, getPlanById } from '../controllers/fitnessController.js';

const router = Router();

router.post('/generate', generatePlan);
router.get('/history', getHistory);
router.get('/:id', getPlanById);

export default router;
