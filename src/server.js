const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const dns = require('dns');
const os = require('os');
const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/auth', authRoutes);

// Endpoint to get PC Name (Hostname)
app.get('/api/pc-info', (req, res) => {
    // Get client IP
    let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    
    // Handle localhost IPv6 format
    if (ip === '::1') {
        ip = '127.0.0.1';
    }
    // Handle IPv4-mapped IPv6 addresses
    if (ip.substr(0, 7) == "::ffff:") {
        ip = ip.substr(7);
    }

    // If localhost, return the server's hostname (since client is server in dev)
    if (ip === '127.0.0.1') {
        return res.json({ 
            pcName: os.hostname(), 
            ip: ip 
        });
    }

    // Try to resolve hostname
    try {
        dns.reverse(ip, (err, hostnames) => {
            if (err || !hostnames || hostnames.length === 0) {
                // Fallback if DNS lookup fails
                return res.json({ pcName: `PC-${ip}`, ip: ip });
            }
            // Return the first hostname found
            res.json({ pcName: hostnames[0], ip: ip });
        });
    } catch (error) {
        res.json({ pcName: `PC-${ip}`, ip: ip });
    }
});

// Serve the main index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});