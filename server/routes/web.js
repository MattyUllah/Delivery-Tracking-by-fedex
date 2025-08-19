import express from 'express';
import FedExcontroller from '../controller/fedexcontroller.js';

const router = express.Router();

router.post("/track", FedExcontroller.fedextrackingshipment);

export default router;
