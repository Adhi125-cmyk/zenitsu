import {Router} from 'express';
import {requireAuth} from '../middleware/auth';
const router=Router();
const curriculum=[
'Introduction to the Indian Stock Market','NSE, BSE and How Stock Exchanges Work','Demat Accounts, Trading Accounts and Brokers','Understanding Shares, Prices and Market Movements','Candlestick Charts and Technical Analysis','Support, Resistance and Market Trends','Indicators: RSI, MACD and Moving Averages','Fundamental Analysis and Company Research','Risk Management and Trading Psychology','Developing Your Own Trading Strategy'];
router.get('/curriculum',(_req,res)=>res.json({modules:curriculum.map((title,i)=>({module:i+1,title,chapters:[],published:false,contentStatus:'ADMIN_CONTENT_REQUIRED'}))}));
router.get('/progress',requireAuth,async(req,res)=>{res.json({userId:req.user!.id,levels:[],message:'Progress records are initialized when learning-level seed data is applied.'})});
router.post('/quiz/submit',requireAuth,(_req,res)=>res.status(501).json({error:'Quiz submission requires a published quiz definition. No score is fabricated.'}));
export default router;
