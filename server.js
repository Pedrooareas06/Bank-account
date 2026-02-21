import express from 'express';
import process from 'process';

const app = express();

app.use(express.json());

// Definição para valor da porta 
const PORT = parseInt(process.argv[2]) || 3000;

const account = {
    name : "João Santos",
    age : "25",
    father : "Saraivão Santos",
    mother : "Saraivara Santos",
    birthDate : "1930-12-31",
    id : "123456789",
    balance : 1000,
}

app.get('/account',  (req, res) => {
    res.json(account)
})

app.get('/', (req, res) => {
    res.send("Bank  Account API")
});

app.post('/deposit/', (req, res) => {
    res.send(req.body);
})

app.post('/withdraw/', (req, res) => {
    if (!account.balance  ||  (account.balance< req.body.amount)) {
        res.status(400).send("Saldo insuficiente")

    } else {
        account.balance += req.body.amount;
        res.send("OK");
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


// PROCESS , e tudo aquilo que e processado , exemplo o google e um processador , process (nativa do node.js) 