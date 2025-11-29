import { prisma } from '../../lib/prisma.js';

export async function saveShortenedLink(url, shortCode) {
    try {
        const data = {
            url,
            shortCode,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        const result = await prisma.shortenedLink.create({
            data
        });
        return result;
    } catch (error) {
        console.error(error);
        throw error;
    }
}