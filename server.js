// Bank Account Opening Liveness Check backend starter. Forwards the captured image to the FaceOnLive liveness service.
const path = require('path');
const express = require('express');
const multer = require('multer');

const SDK_URL = process.env.FACE_SDK_URL || 'http://127.0.0.1:8093';
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const app = express();
app.use(express.static(path.join(__dirname, 'frontend')));

async function verifyImage(buffer) {
  const res = await fetch(`${SDK_URL}/api/v1/liveness/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: buffer.toString('base64') }),
  });
  const data = await res.json();
  // Success returns {score, result, pass}. Errors return the envelope {success, code, message, result}.
  if (!('pass' in data)) {
    const error = new Error(data.message || 'liveness check failed');
    error.status = 422;
    throw error;
  }
  return { passed: data.pass, score: data.score, result: data.result };
}

app.post('/api/verify', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'image is required' });
  try {
    res.json(await verifyImage(req.file.buffer));
  } catch (err) {
    res.status(err.status || 503).json({ error: err.message });
  }
});

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Bank Account Opening Liveness Check listening on port ${port}`));
