import {Router} from 'express';
import {z} from 'zod';
import {requireAuth} from '../middleware/auth';
import {prisma} from '../db';
const router=Router();
const orderSchema=z.object({symbol:z.string().min(1).max(32),exchange:z.enum(['NSE','BSE']),side:z.enum(['BUY','SELL']),quantity:z.number().int().positive().max(100000),orderType:z.enum(['MARKET','LIMIT']),limitPrice:z.number().positive().optional(),idempotencyKey:z.string().min(12).max(100)});
router.post('/paper/orders',requireAuth,async(req,res,next)=>{try{
 const d=orderSchema.parse(req.body);
 if(d.orderType==='LIMIT'&&!d.limitPrice)return res.status(400).json({error:'Limit price is required for limit orders'});
 const order=await prisma.tradeOrder.create({data:{userId:req.user!.id,mode:'PAPER',idempotencyKey:d.idempotencyKey,symbol:d.symbol.toUpperCase(),exchange:d.exchange,side:d.side,quantity:d.quantity,orderType:d.orderType,limitPrice:d.limitPrice,status:'PENDING'}});
 res.status(201).json({order,disclaimer:'SIMULATED PAPER ORDER — not sent to an exchange or broker. No real funds are involved.'});
}catch(e){next(e)}});
router.post('/broker/orders',requireAuth,(_req,res)=>res.status(503).json({error:'Real-money order execution is disabled. Configure an authorized broker adapter, complete compliance review and obtain production approval before enabling.'}));
router.get('/orders',requireAuth,async(req,res,next)=>{try{const orders=await prisma.tradeOrder.findMany({where:{userId:req.user!.id},orderBy:{createdAt:'desc'},take:100});res.json({orders});}catch(e){next(e)}});
export default router;
