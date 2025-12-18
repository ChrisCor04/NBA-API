import crypto from 'crypto';
import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DBKEY,
  ssl: { rejectUnauthorized: false },
});

const storedKeys = new Set(); // Fallback in-memory store

function generateKey(){
    return "sk_" + crypto.randomBytes(32).toString('hex');
}

function hash(apiKey) {
    return crypto.createHash('sha256').update(apiKey).digest('hex');
}

async function storeKey(hashedKey) {
    try {
        const client = await pool.connect();
        try {
            await client.query('INSERT INTO APIKEYS (NBAAPI_KEY, created_at) VALUES ($1, NOW())', [hashedKey]);
            return true;
        } catch (error) {
            console.error('Error storing key in DB:', error);
            // Fallback to memory
            storedKeys.add(hashedKey);
            return true;
        } finally {
            client.release();
        }
    } catch (dbError) {
        console.error('DB connection failed, using memory:', dbError);
        storedKeys.add(hashedKey);
        return true;
    }
}

async function getKeyFromDatabase(hashedKey) {
    try {
        const client = await pool.connect();
        try {
            const res = await client.query('SELECT NBAAPI_KEY FROM APIKEYS WHERE NBAAPI_KEY = $1', [hashedKey]);
            return res.rows[0] || null;
        } catch (error) {
            console.error('Error fetching key from DB:', error);
            // Fallback to memory
            return storedKeys.has(hashedKey) ? { hashed_key: hashedKey } : null;
        } finally {
            client.release();
        }
    } catch (dbError) {
        console.error('DB connection failed, using memory:', dbError);
        return storedKeys.has(hashedKey) ? { hashed_key: hashedKey } : null;
    }
}

export async function apiAuth(req, res, next) {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey){
        return res.status(401).json({ error: 'API key missing' });
    }

    const hashedKey = hash(apiKey);
    const keyRecord = await getKeyFromDatabase(hashedKey);

    if (!keyRecord){
        return res.status(403).json({ error: 'Invalid API key' });
    }
    next();
}

export async function generateApiKey(req, res) {
    const newKey = generateKey();
    const hashedKey = hash(newKey);
    
    const stored = await storeKey(hashedKey);
    if (!stored) {
        return res.status(500).json({ error: 'Failed to generate key' });
    }
    
    res.json({ api_key: newKey });
}
