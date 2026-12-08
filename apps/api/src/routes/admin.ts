import {Router} from 'express';
import {requireAuth,requireRole} from '../middleware/auth';
const router=Router();
router.use(requireAuth,requireRole('ADMIN','SUPER_ADMIN','SUPPORT_ADMIN','MENTOR'));
router.get('/overview',(req,res)=>res.json({role:req.user!.role,modules:['users','courses','video-assets','mentors','support','integration-health','audit-logs'],message:'Use role-scoped operational endpoints; broker balances and executed transactions are authoritative only at the broker.'}));
export default router;
