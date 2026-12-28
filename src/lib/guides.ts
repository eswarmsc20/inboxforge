export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  sections: { heading: string; body: string[]; code?: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "disposable-temp-email-for-otp-verification",
    title: "How Disposable Temporary Email Works for Fast OTP & Sign-Up Verification",
    description:
      "Learn how receive-only @tempgo.app disposable email addresses protect your personal Gmail from spam while delivering verification codes in seconds.",
    category: "Privacy & OTP",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    sections: [
      {
        heading: "Why Use a Disposable Temporary Email?",
        body: [
          "Every time you sign up for a trial app, download a whitepaper, or test a staging website with your personal email, your address can be added to marketing lists or exposed in future data breaches.",
          "A disposable temporary email address gives you an instant, isolated receive-only mailbox that captures your verification code (OTP) or confirmation link and then automatically deletes itself — keeping your real inbox clean forever.",
        ],
      },
      {
        heading: "Instant Free Inbox vs. Private Custom Inbox",
        body: [
          "On the TempGo homepage, you get a randomized tgo-xxxxxx@tempgo.app address immediately with zero registration. Incoming messages are automatically purged after 2 hours.",
          "When you need a dedicated, private address (such as qa-team@tempgo.app) that only your account can view — with 7-day retention, REST API, and MCP Server access — simply sign in to the TempGo Dashboard.",
        ],
      },
      {
        heading: "Automatic OTP Code Extraction",
        body: [
          "Instead of digging through long HTML marketing emails to find a 6-digit verification code, TempGo automatically detects verification codes in incoming subjects and bodies and highlights them with a 1-click Copy OTP button.",
        ],
      },
    ],
  },
  {
    slug: "automate-email-otp-testing-playwright-cypress",
    title: "How to Automate Email OTP Testing in Playwright & Cypress",
    description:
      "Step-by-step developer guide to testing sign-up flows, magic links, and OTP emails in CI/CD pipelines using the TempGo REST API.",
    category: "QA Automation",
    readTime: "4 min read",
    publishedAt: "2026-12-28",
    sections: [
      {
        heading: "The Problem with E2E Auth Testing",
        body: [
          "End-to-end tests for sign-up, password reset, and 2FA flows often break because Gmail blocks automated IMAP logins or shares a single noisy inbox across parallel CI runs.",
          "TempGo solves this by giving your test suite isolated @tempgo.app inboxes and a clean JSON API that returns the extracted otpCode directly.",
        ],
      },
      {
        heading: "Fetching the Latest OTP in Playwright / Node.js",
        body: [
          "Trigger your application's sign-up flow using your private @tempgo.app address, then poll the inbox endpoint in your test script:",
        ],
        code: `// Example: Fetch latest extracted OTP in Playwright / Node.js
const res = await fetch("https://tempgo.app/api/inboxes/YOUR_INBOX_ID");
const { messages } = await res.json();
const latestOtp = messages[0]?.otpCode;

console.log("Extracted OTP:", latestOtp);`,
      },
      {
        heading: "Zero Maintenance & Automatic Cleanup",
        body: [
          "Because TempGo automatically purges private test messages after 7 days, your staging database never bloats with old test emails.",
        ],
      },
    ],
  },
  {
    slug: "give-ai-agents-private-email-inbox-mcp",
    title: "How to Give AI Agents (Claude, Cursor, Antigravity) a Private Email Inbox with MCP",
    description:
      "Connect your autonomous AI agents to the TempGo Model Context Protocol (MCP) Server so they can create inboxes and read verification codes automatically.",
    category: "AI Agents & MCP",
    readTime: "4 min read",
    publishedAt: "2026-12-28",
    sections: [
      {
        heading: "Why AI Agents Need Receive-Only Email Inboxes",
        body: [
          "Modern AI coding and QA agents can navigate browsers, fill out sign-up forms, and run end-to-end checks — until they hit an email verification screen.",
          "Giving an autonomous agent access to your personal Gmail is a major security risk. TempGo provides an isolated, receive-only sandbox via the Model Context Protocol (MCP) so agents can read OTPs without ever sending outbound email or accessing your private life.",
        ],
      },
      {
        heading: "Connecting TempGo MCP Server",
        body: [
          "Add the TempGo JSON-RPC MCP endpoint to your MCP client configuration:",
        ],
        code: `{
  "mcpServers": {
    "tempgo": {
      "url": "https://tempgo.app/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_TEMPGO_API_KEY"
      }
    }
  }
}`,
      },
      {
        heading: "Built-In MCP Tools",
        body: [
          "Once connected, your AI agent immediately gains 3 structured tools: list_inboxes (view active addresses), create_inbox (provision a fresh @tempgo.app address), and get_latest_otp (retrieve the newest email and auto-parsed verification code).",
        ],
      },
    ],
  },
  {
    slug: "receive-only-email-privacy-vs-traditional-gmail",
    title: "Why Receive-Only Temporary Email Protects Your Real Inbox from Spam & Breaches",
    description:
      "Understand the security advantages of receive-only disposable email architecture, GDPR data minimization, and automatic 2-hour / 7-day deletion.",
    category: "Security",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    sections: [
      {
        heading: "The Hidden Risk of Keeping Emails Forever",
        body: [
          "Traditional email providers store years of sign-up receipts, password reset links, and personal communications in one place. If a single third-party website you registered on gets breached, your primary email becomes a target for phishing and credential stuffing.",
        ],
      },
      {
        heading: "How Receive-Only Architecture Keeps Everyone Safe",
        body: [
          "TempGo is strictly receive-only — there is no outbound SMTP sending. This prevents spammers from abusing the domain while ensuring clean deliverability for legitimate verification codes, staging notifications, and newsletter sign-ups.",
          "Combined with automatic 2-hour deletion on free public addresses and 7-day deletion on private dashboard inboxes, your data footprint stays minimal by default.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
