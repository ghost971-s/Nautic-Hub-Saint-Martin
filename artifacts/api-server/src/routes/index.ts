import { Router, type IRouter } from "express";
import healthRouter from "./health";
import categoriesRouter from "./categories";
import providersRouter from "./providers";
import listingsRouter from "./listings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(categoriesRouter);
router.use(providersRouter);
router.use(listingsRouter);

export default router;
