export function makeShortenLinkController({ shortenLinkService }) {
    return {
        async shortenLink(req, res) {
            try {
                const { url } = req.body;
                const shortCode = await shortenLinkService.shortenLink(url);
                res.status(201).json({ shortCode });
            } catch (error) {
                console.error(error);
                res.status(500).json({ error: 'Error al acortar el enlace' });
            }
        }
    }
}