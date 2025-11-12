import { Router } from 'express';
import {sendReminders} from "../controllers/workflow.controller.js";

const workflowRouter = Router(); // no "new" needed

workflowRouter.post('/subscriptions/reminder', sendReminders);

export default workflowRouter; // <- export the router directly
