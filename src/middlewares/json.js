export async function json(req, res) {
    const buffers = [];

    for await (const chunk of req) {
        buffers.push(chunk);
    }

    const raw = Buffer.concat(buffers).toString();

    try {
        req.body = JSON.parse(raw);
    } catch {
        req.body = null;
    }

    res.setHeader('Content-Type', 'application/json');
}
