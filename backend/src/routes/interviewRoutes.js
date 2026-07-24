import {Router} from 'express';
import authMiddleware from '../middleware/auth.middleware.js';

const interviewRouter = Router();

/**
 * post request -- access private
 * genrate new interview report on the basis of resume, jobdescription and self description
 */
interviewRouter.post('/genrate-report',authMiddleware,genrateInterviewReport);


export default interviewRouter;