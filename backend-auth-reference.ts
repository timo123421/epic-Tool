import express from 'express';
import { authenticator } from 'otplib';
import qrcode from 'qrcode';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// In-memory user store for demonstration purposes
// In production, this must be a secure database (e.g., PostgreSQL, MongoDB)
const users: Record<string, any> = {
    'admin': {
        password: 'password123', // In production, use bcrypt/argon2 to hash passwords
        secret: authenticator.generateSecret(),
        mfaEnabled: false
    }
};

/**
 * Step 1: Initial Login (Username & Password)
 */
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = users[username];

    if (user && user.password === password) {
        // Credentials valid, proceed to MFA
        res.json({ 
            success: true, 
            mfaRequired: true, 
            mfaEnabled: user.mfaEnabled 
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

/**
 * Step 2: MFA Setup (Generate QR Code)
 * Called if the user hasn't set up MFA yet.
 */
app.post('/api/auth/mfa/setup', async (req, res) => {
    const { username } = req.body;
    const user = users[username];
    
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Generate otpauth:// URI for Google Authenticator / Authy
    const otpauth = authenticator.keyuri(username, 'AEGIS_V10_ORCHESTRATOR', user.secret);
    
    try {
        const qrCodeUrl = await qrcode.toDataURL(otpauth);
        res.json({ qrCodeUrl, secret: user.secret });
    } catch (err) {
        res.status(500).json({ error: 'Failed to generate QR code' });
    }
});

/**
 * Step 3: MFA Verification
 * Validates the 6-digit TOTP code provided by the user.
 */
app.post('/api/auth/mfa/verify', (req, res) => {
    const { username, token } = req.body;
    const user = users[username];
    
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Verify the TOTP token against the user's secret
    const isValid = authenticator.verify({ token, secret: user.secret });
    
    if (isValid) {
        user.mfaEnabled = true; // Mark MFA as configured
        
        // In production, issue a JWT (JSON Web Token) or secure session cookie here
        res.json({ 
            success: true, 
            sessionToken: 'secure-jwt-token-here' 
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid MFA code' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`AEGIS Secure Auth Backend running on port ${PORT}`);
});
