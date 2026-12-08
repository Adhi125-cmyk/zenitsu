import {Router} from 'express';
const router=Router();
router.get('/status',(_req,res)=>res.json({connected:false,provider:process.env.MARKET_DATA_PROVIDER||'disconnected',mode:'UNAVAILABLE',lastUpdated:null,message:'No licensed market-data provider is configured. Live and delayed market values are not available.'}));
router.get('/indices',(_req,res)=>res.json({connected:false,indices:[],message:'Market feed disconnected; no index values are being displayed.'}));
router.get('/search',(_req,res)=>res.json({connected:false,results:[],message:'Configure a licensed provider to search exchange instruments.'}));
export default router;
