const express = require('express');
const bodyParser = require('body-parser');
const chatbotRoutes = require('./routes/chatbot');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));
require('dotenv').config();

app.set('view engine', 'ejs');


const openaiKey = process.env.OPENAI_API_KEY;
console.log("Your OpenAI API Key:", openaiKey);


// Route for homepage
app.get('/', (req, res) => {
  res.render('index', { title: 'Chatbot' });
});

// ✅ Route to render chat.ejs
app.get('/chat', (req, res) => {
  res.render('chat', { title: 'Chat Interface' });
});


app.use('/', chatbotRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
