import crypto from 'crypto';
import { IShortenLinkService } from "../interfaces/IShortenLinkService.js";
import { saveShortenedLink } from "../repositories/shortenLinkRepository.js";

export class ShortenLinkService extends IShortenLinkService {

    constructor() {
        super();
    }

    async shortenLink(url) {
        const shortCode = crypto.randomBytes(6)
            .toString('base64')
            .replace(/[^a-zA-Z0-9]/g, '')
            .substring(0, 6);
        await saveShortenedLink(url, shortCode);
        return shortCode;
    }
}