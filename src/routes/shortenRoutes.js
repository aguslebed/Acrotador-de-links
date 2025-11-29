import express from "express";
import { makeShortenLinkController } from "../controller/makeShortenLinkController.js";
import { ShortenLinkService } from "../services/ShortenLinkservice.js";

const router = express.Router();
const shortenLinkService = new ShortenLinkService();

const controller = makeShortenLinkController({ shortenLinkService });

router.post("/shorten", controller.shortenLink);

export default router;