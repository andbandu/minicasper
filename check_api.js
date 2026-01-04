
const https = require('https');

const options = {
    hostname: 'nextblog-beige-nine.vercel.app',
    path: '/api/posts',
    method: 'GET',
    headers: {
        'x-api-key': 'ak_3aix563wfosx8t0ube6xni'
    }
};

const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log(data);
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.end();
