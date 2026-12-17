# AI Outbound Calling

An AI-powered outbound calling dashboard built with **Next.js**. The application allows users to initiate individual AI voice calls and manage bulk outbound calling campaigns using phone numbers uploaded through Excel/CSV files.

## Features

* 📞 Single outbound AI call
* 👥 Bulk outbound calling
* 📊 Upload phone numbers using Excel/CSV
* 🔢 Maximum 50 phone numbers per batch
* ✅ Phone number validation
* ♻️ Duplicate phone number removal
* 📈 Bulk calling progress tracking
* 📋 Individual call result tracking
* 🤖 AI Voice Agent integration
* 🌙 Dark dashboard UI
* 📱 Responsive design
* ⚡ Next.js App Router
* 🎨 Tailwind CSS
* 🧩 Lucide React icons

## Tech Stack

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Lucide React**
* **SheetJS (xlsx)**
* **AI Voice Agent API**

## Project Structure

```text
ai-outbound-calling/
├── app/
│   ├── dashboard/
│   │   └── outbound/
│   │       └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── public/
│   └── ...
│
├── components/
│   └── ...
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Getting Started

### 1. Clone the project

```bash
git clone <your-repository-url>
cd ai-outbound-calling
```

### 2. Install dependencies

Using npm:

```bash
npm install
```

Or:

```bash
yarn install
```

```bash
pnpm install
```

### 3. Install Excel support

The bulk calling feature uses `xlsx` to read Excel files.

```bash
npm install xlsx
```

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The application will automatically reload when you modify the source code.

## Outbound Calling

The application provides two calling modes.

### Single Call

Users can enter a single phone number and start an AI outbound call.

Example:

```text
+91 9876543210
```

The frontend sends the request to the AI calling service:

```http
POST url
```

Request body:

```json
{
  "phone_number": "+919876543210"
}
```

## Bulk Outbound Calling

Bulk calling allows users to call multiple phone numbers from one campaign.

### Maximum Batch Size

```text
50 phone numbers
```

The application validates the numbers before starting the campaign.

Example:

```text
+919876543210
+919123456789
+919988776655
```

### Excel Upload

Users can upload:

* `.xlsx`
* `.xls`
* `.csv`

Recommended Excel format:

| PHONE NUMBER  |
| ------------- |
| +919876543210 |
| +919123456789 |
| +919988776655 |

The application extracts the phone numbers from the uploaded file and removes duplicate numbers.

## Phone Number Validation

International phone number format is recommended.

Example:

```text
+919876543210
+14155552671
+447911123456
```

Invalid numbers are separated from valid numbers before the campaign starts.

The UI displays:

```text
Total     Valid     Invalid
 20        18          2
```

## Bulk Calling Flow

```text
User
 │
 ▼
Upload Excel / Paste Numbers
 │
 ▼
Extract Phone Numbers
 │
 ▼
Remove Duplicates
 │
 ▼
Validate Numbers
 │
 ▼
Maximum 50 Numbers
 │
 ▼
Start Campaign
 │
 ▼
AI Voice Agent
 │
 ▼
Outbound Calls
 │
 ▼
Call Results
```

## API Integration

The current frontend integrates with the AI voice agent using:

```text
url
```

Request:

```http
POST /start
Content-Type: application/json
```

Body:

```json
{
  "phone_number": "+919876543210"
}
```

Successful response example:

```json
{
  "success": true,
  "message": "Call initiated successfully"
}
```

## Environment Variables

For production, API URLs and other configuration values should be stored in environment variables instead of hardcoding them.

Create:

```text
.env.local
```

Example:

```env
NEXT_PUBLIC_AGENT_API_URL=
```

Then use:

```typescript
const API_URL = process.env.NEXT_PUBLIC_AGENT_API_URL;
```

Example request:

```typescript
await fetch(`${API_URL}/start`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    phone_number: phoneNumber,
  }),
});
```

## Recommended Production Architecture

For a small test application, the browser can initiate calls individually.

For production bulk calling, a queue-based backend architecture is recommended.

```text
                    ┌─────────────────┐
                    │    Next.js UI   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Node.js API   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Campaign     │
                    │     Service     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Redis / BullMQ  │
                    │      Queue      │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  AI Voice Agent │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Call Provider  │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Call Logs    │
                    └─────────────────┘
```

This approach prevents the browser from having to remain open while an entire bulk campaign is processed.

## Future Features

The project can be extended with:

* Campaign management
* Call history
* Call recordings
* Call duration
* Call status
* Failed call retry
* Scheduled campaigns
* Calling time restrictions
* Contact management
* CSV/Excel export
* Campaign analytics
* Success/failure statistics
* Redis/BullMQ job processing
* PostgreSQL call logs
* AI call summaries
* Multiple AI agents
* Call cost tracking
* User quota management

## Production Considerations

Before enabling bulk outbound calling in production, implement:

* Authentication
* User-level call limits
* Campaign-level limits
* Rate limiting
* Queue-based processing
* Call status tracking
* Retry handling
* API authentication
* Request logging
* Error monitoring
* Consent/compliance controls
* Phone number validation

## Development

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

Run linting:

```bash
npm run lint
```

## Deployment

The application can be deployed on a Next.js-compatible hosting platform.

Before deployment, configure the production environment variables:

```env
NEXT_PUBLIC_AGENT_API_URL=your-production-agent-url
```

Then build the application:

```bash
npm run build
```

Start:

```bash
npm start
```

## License

This project is currently intended for internal development and testing.
