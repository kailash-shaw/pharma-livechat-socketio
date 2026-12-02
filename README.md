# Ask Pharma Chat

Ask Pharma Chat is a real-time pharmacy support application built with Node.js,
Express, Socket.IO, Sequelize, and MySQL. It combines a database-driven bot
question flow with live chat handoff to technicians, pharmacists, physicians,
and doctors.

The repository also contains static user and administration interface prototypes
under `frontend/`, and a small Node.js/Socket.IO demo under `public/`.

## Features

- Real-time chat over Socket.IO
- Separate bot and human-agent namespace flows
- Database-backed sequential bot questions
- Guest and authenticated-user chat handoff
- Chat history persisted in MySQL
- Agent assignment, transfer, and session tracking
- Technician, doctor, physician, and pharmacist chat namespaces
- Agent unread-notification updates
- Legacy browser chat demo and static frontend templates
- Trainable NLP intent files using `node-nlp`

## Technology Stack

| Area                      | Technology  |
| ------------------------- | ----------- |
| Runtime                   | Node.js     |
| Web server                | Express     |
| Real-time messaging       | Socket.IO 4 |
| Database                  | MySQL       |
| ORM                       | Sequelize 5 |
| Environment configuration | dotenv      |
| NLP tooling               | node-nlp    |
| Date/time utilities       | Moment.js   |

## Project Architecture

```text
app.js                     Express and Socket.IO server entry point
controllers/               Socket event handlers
services/botChat.service.js Database operations used by chat handlers
models/                    Sequelize models and database connection
config/db.config.js        Environment-backed MySQL configuration
intents/                   Training examples for node-nlp
train.js                   Builds model.nlp from intent JSON files
public/                    Legacy static Socket.IO demo
frontend/user/             User-facing HTML/CSS/JavaScript prototypes
frontend/admin/            Administration HTML/CSS/JavaScript prototypes
```

### Request and Chat Flow

1. A client connects to a Socket.IO namespace such as `/bot` or `/technician`.
2. The client emits `joinRoom` to join a channel.
3. Messages are handled by the relevant controller.
4. Bot responses are loaded from the `bot_questions` table by `serial_number`.
5. Chat records are created through the Sequelize `chats` model.
6. When the bot flow completes, the client is offered an agent-handoff link or
   waits for a technician.
7. A human-agent namespace supports message exchange, transfer, chat completion,
   and unread-notification updates.

## Socket.IO Namespaces

The server registers the following namespaces:

| Namespace       | Purpose                                                   |
| --------------- | --------------------------------------------------------- |
| `/bot`        | Automated question flow and bot handoff                   |
| `/technician` | Technician-to-user live chat                              |
| `/doctors`    | Doctor-to-user live chat using the technician handler     |
| `/physician`  | Physician-to-user live chat using the technician handler  |
| `/pharmacist` | Pharmacist-to-user live chat using the technician handler |

### Common Events

#### `joinRoom`

Joins a socket to a room/channel.

```json
{
  "name": "Guest",
  "room": "channel-room",
  "chanelId": 123,
  "departmentId": 1,
  "userId": 0,
  "message_type": "user"
}
```

#### `message`

Sends or processes a chat message.

```json
{
  "name": "Guest",
  "room": "channel-room",
  "chanelId": 123,
  "departmentId": 1,
  "userId": 0,
  "message_type": "user",
  "text": "I need help",
  "bot_quest_no": 1
}
```

#### `/bot` Events

- `welcomeMsg` - starts the bot conversation and sends the welcome question
- `message` - advances the bot flow
- `allMsg` - loads the chat log for a channel
- `guestLogin` - updates a guest chat after login
- `loginCheck` - server response used to indicate waiting or agent routing

The special text `@currentUsers` returns the names of users currently in the
socket room.

#### Human-Agent Events

The technician, doctor, physician, and pharmacist namespaces support:

- `welcomeMsg`
- `message`
- `allMsg`
- `transferTo`
- `agentChatEnd`
- `userChatEnd`
- `updateUnreadNotification`

## Database

The application uses the Sequelize MySQL connection configured in
`config/db.config.js`.

It references these primary models:

| Table               | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `chats`           | Persisted messages and chat metadata                     |
| `bot_questions`   | Ordered bot prompts; `serial_number` controls the flow |
| `assigned_agents` | User/agent/channel assignments and unread state          |
| `onlines`         | Agent availability and active session counts             |
| `departments`     | Available support departments                            |

The `getChatLog` service also joins `users.profile_image` and
`agents.profile_image`. The database must therefore contain compatible `users`
and `agents` tables even though they do not currently have Sequelize models in
this repository.

Automatic Sequelize synchronization is disabled in `app.js`. Create or migrate
the required database tables before starting the server.

## Environment Variables

Create or update `.env` in the project root:

```dotenv
PORT=3005
DB_HOST=localhost
DB_DATABASE=ask_pharma_chat
DB_USER=your_database_user
DB_PASSWORD=your_database_password
SERVER_PATH=https://your-public-site.example
URL=https://your-frontend-site.example
```

| Variable        | Required    | Description                                              |
| --------------- | ----------- | -------------------------------------------------------- |
| `PORT`        | No          | Socket.IO server port. Defaults to `3005`.             |
| `DB_HOST`     | Yes         | MySQL server hostname.                                   |
| `DB_DATABASE` | Yes         | MySQL database name.                                     |
| `DB_USER`     | Yes         | MySQL username.                                          |
| `DB_PASSWORD` | Yes         | MySQL password.                                          |
| `SERVER_PATH` | For handoff | Public base URL included in bot handoff links.           |
| `URL`         | For CORS    | Allowed frontend origin used by Socket.IO CORS settings. |

Never commit real database credentials or production URLs. The `.env` file is
excluded from Git.

## Local Setup

### Prerequisites

- Node.js and npm
- MySQL 5.7+ or a compatible MySQL server
- Required database tables and seed data

### Installation

```powershell
cd "D:\ask-pharma-chat"
npm install
```

Create the `.env` file described above and ensure the MySQL database is running.

### Start the Server

```powershell
npm start
```

The server listens on `http://localhost:3005` by default. Override this with the
`PORT` environment variable.

To match the port used by a hardcoded frontend example:

```dotenv
PORT=3006
```

Then use `http://localhost:3006` as the Socket.IO server URL in the client.

## NPM Scripts

| Script            | Command           | Purpose                                                       |
| ----------------- | ----------------- | ------------------------------------------------------------- |
| `npm start`     | `node app.js`   | Start the Socket.IO server                                    |
| `npm run train` | `node train.js` | Train and save `model.nlp` from `intents/*.json`          |
| `npm test`      | `node app.js`   | Starts the application; no automated test suite is configured |

## NLP Intent Training

Intent examples are stored in `intents/*.json`. Each file represents an intent
and contains training questions and answers:

```json
{
  "questions": ["hello", "hi"],
  "answers": ["Hey there!", "Hello"]
}
```

Train the model:

```powershell
npm run train
```

This reads every JSON file in `intents/`, trains an English NLP manager, and
saves the result to `model.nlp`.

The current chat bot's sequential prompts are loaded from MySQL rather than from
the generated `model.nlp` file.

## Frontend Notes

`frontend/user/chat.html` contains an example Socket.IO connection. It is
currently hardcoded to `http://localhost:3006`; change this to your server URL
and namespace if needed.

The `/public` directory is a legacy room-chat demo:

- `public/index.html` redirects to the live Ask Us Pharmacist website.
- `public/chat.html` is the original demo chat page.
- `public/js/script.js` uses the default Socket.IO namespace.

The active application registers `/bot` and human-agent namespaces, so this
legacy demo is not a complete match for the current server configuration.

## Development Notes

- Database writes use Sequelize; `app.js` does not call `sequelize.sync()`.
- Chat channel identifiers are stored as `BIGINT`.
- Several bot and handoff routes embed HTML links in Socket.IO message text.
- Socket.IO CORS is controlled by `process.env.URL`.
- The server serves static files from `public/`.
- The user and agent profile fields used by chat history must exist in the
  external `users` and `agents` tables.
- Socket and database errors are currently written to the server console.

## Troubleshooting

### Socket.IO connection fails

- Check that `PORT` matches the client URL.
- Check `URL` in `.env`; it should match the frontend origin allowed by CORS.
- Set `transports` consistently on the client and server.

### Database connection fails

- Verify `DB_HOST`, `DB_DATABASE`, `DB_USER`, and `DB_PASSWORD`.
- Confirm that MySQL accepts connections from the application host.
- Ensure the required tables are already migrated.

### Bot questions are missing

Check the `bot_questions` table:

```sql
SELECT serial_number, name
FROM bot_questions
ORDER BY serial_number;
```

The bot reads records by `serial_number`, starting from zero.

### Chat history query fails

The chat-log query requires `users` and `agents` tables with `id` and
`profile_image` columns.
