const express = require('express');
const Redis = require('ioredis');

const app = express();
const port = 3000;

// הגדרת פרטי החיבור לרדיס
const client = new Redis({
    port: 19359, // פורט של שרת הרדיס
    host: "redis-19359.c263.us-east-1-2.ec2.cloud.redislabs.com", // הכתובת של שרת הרדיס
    username: 'default', // שם המשתמש לחיבור
    password: 'C6Y7Qf8eWhlhOZHxvs5fwRCXW1XJFaqQ' // הסיסמה לחיבור
});

// בדיקת חיבור לרדיס
client.on('connect', () => {
    console.log('Connected to Redis');
});

client.on('error', (err) => {
    console.error('Redis error:', err);
});

app.get('/', (req, res) => {
    // שימוש ברדיס לקבלת מידע ושליחתו בתגובה
    client.get('visits', (err, visits) => {
        if (err) {
            res.send('Error: ' + err);
            return;
        }

        visits = visits ? parseInt(visits) + 1 : 1;
        client.set('visits', visits);
        res.send('Number of visits is ' + visits);
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

