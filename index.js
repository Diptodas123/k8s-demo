import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    return res.json({
        message: 'Hello, Kubernetes!',
        service: 'hello-node',
        pod: process.env.POD_NAME || 'unknown',
        time: new Date().toISOString()
    });
});

app.get('/readyz', (req, res) => {
    return res.status(200).send('ready');
});

app.get('/healthz', (req, res) => {
    return res.status(200).send('healthy');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});