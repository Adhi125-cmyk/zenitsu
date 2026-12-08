import {Router} from 'express';
import {z} from 'zod';
import {requireAuth} from '../middleware/auth';
import {prisma} from '../db';
const router=Router();
router.post('/tickets',requireAuth,async(req,res,next)=>{try{const d=z.object({subject:z.string().min(4).max(160),message:z.string().min(10).max(5000)}).parse(req.body);const ticket=await prisma.supportTicket.create({data:{userId:req.user!.id,...d}});res.status(201).json({ticket});}catch(e){next(e)}});
router.get('/tickets',requireAuth,async(req,res,next)=>{try{const tickets=await prisma.supportTicket.findMany({where:{userId:req.user!.id},orderBy:{createdAt:'desc'}});res.json({tickets});}catch(e){next(e)}});
export default router;
