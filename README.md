# ChatBoat

A simple Express-based chatbot frontend that sends user messages to OpenAI's Chat Completions API.

## Features

- Express server with EJS view engine
- Chat page served from `views/chat.ejs`
- POST API route at `/api/chatbot`
- Uses `axios` to forward messages to OpenAI with `gpt-3.5-turbo`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=4000
```

3. Start the server:

```bash
node app.js
```

4. Open the chat interface in your browser:

```text
http://localhost:4000/chat
```

## Notes

- The server also renders a homepage at `/` using `views/index.ejs` if present.
- Chat requests are handled by `routes/chatbot.js`.
- Static client script is loaded from `public/chatbot.js`.

## Dependencies

- express
- ejs
- dotenv
- axios
- body-parser

## License

ISC
