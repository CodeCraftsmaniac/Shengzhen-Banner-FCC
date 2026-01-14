const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3333;
const OUT_DIR = path.join(__dirname, '..', 'downloaded_banners');

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR);
}

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/save') {
        let body = [];
        req.on('data', (chunk) => {
            body.push(chunk);
        });

        req.on('end', () => {
            try {
                const data = Buffer.concat(body).toString();
                const { filename, dataUrl } = JSON.parse(data);

                if (!dataUrl) {
                    throw new Error('No dataUrl provided');
                }

                const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
                if (!matches || matches.length !== 3) {
                    throw new Error('Invalid dataUrl');
                }

                const buffer = Buffer.from(matches[2], 'base64');
                const filePath = path.join(OUT_DIR, filename || `banner-${Date.now()}.png`);

                fs.writeFileSync(filePath, buffer);
                console.log(`Saved: ${filePath}`);

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, path: filePath }));
            } catch (err) {
                console.error('Error saving file:', err);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            }
        });
    } else {
        res.writeHead(404);
        res.end();
    }
});

server.listen(PORT, () => {
    console.log(`Save server running on http://localhost:${PORT}`);
    console.log(`Saving files to: ${OUT_DIR}`);
});
