import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface EmailMessage {
  id: string;
  inboxId: string;
  to: string;
  from: string;
  fromName: string;
  subject: string;
  textBody: string;
  htmlBody?: string;
  otpCode: string | null;
  receivedAt: string;
  read: boolean;
}

export interface Inbox {
  id: string;
  alias: string;
  domain: string;
  address: string;
  label: string;
  createdAt: string;
  messageCount?: number;
  unreadCount?: number;
}

export interface StoreData {
  domain: string;
  apiKey: string;
  plan: "free" | "pro" | "team";
  inboxes: Inbox[];
  messages: EmailMessage[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "store.json");
const DEFAULT_DOMAIN = process.env.INBOX_DOMAIN || "inboxforge.io";
const RETENTION_MS = 7 * 24 * 60 * 60 * 1000; // 7-day auto-delete policy

const RESERVED_ALIASES = new Set([
  "admin",
  "administrator",
  "support",
  "help",
  "billing",
  "abuse",
  "postmaster",
  "hostmaster",
  "webmaster",
  "security",
  "root",
  "noreply",
  "no-reply",
  "legal",
  "privacy",
]);

export function extractOtp(text: string): string | null {
  if (!text) return null;
  // Look for explicit verification code patterns first
  const contextual = text.match(
    /(?:code|otp|pin|passcode|token|verification|confirm)[^\d]{0,20}(\d{4,8})\b/i
  );
  if (contextual?.[1]) return contextual[1];

  // Fallback: standalone 6-digit code
  const sixDigit = text.match(/\b(\d{6})\b/);
  if (sixDigit?.[1]) return sixDigit[1];

  return null;
}

export function validateAlias(alias: string): { valid: boolean; error?: string } {
  const clean = alias.trim().toLowerCase();
  if (clean.length < 3 || clean.length > 32) {
    return { valid: false, error: "Alias must be between 3 and 32 characters." };
  }
  if (!/^[a-z0-9][a-z0-9._-]*[a-z0-9]$/.test(clean)) {
    return {
      valid: false,
      error: "Use lowercase letters, numbers, dots, hyphens, or underscores only.",
    };
  }
  if (RESERVED_ALIASES.has(clean)) {
    return { valid: false, error: "This alias is reserved for system use." };
  }
  return { valid: true };
}

function createInitialStore(): StoreData {
  const now = Date.now();
  const demoInboxId = "inb_demo_001";
  const agentInboxId = "inb_agent_002";

  return {
    domain: DEFAULT_DOMAIN,
    apiKey: "if_live_" + crypto.randomBytes(18).toString("hex"),
    plan: "free",
    inboxes: [
      {
        id: demoInboxId,
        alias: "qa-sandbox",
        domain: DEFAULT_DOMAIN,
        address: `qa-sandbox@${DEFAULT_DOMAIN}`,
        label: "QA Auth Testing",
        createdAt: new Date(now - 3600_000 * 5).toISOString(),
      },
      {
        id: agentInboxId,
        alias: "agent-alpha",
        domain: DEFAULT_DOMAIN,
        address: `agent-alpha@${DEFAULT_DOMAIN}`,
        label: "AI Agent MCP Inbox",
        createdAt: new Date(now - 3600_000 * 2).toISOString(),
      },
    ],
    messages: [
      {
        id: "msg_seed_001",
        inboxId: demoInboxId,
        to: `qa-sandbox@${DEFAULT_DOMAIN}`,
        from: "no-reply@acme-saas.dev",
        fromName: "Acme SaaS Auth",
        subject: "Your sign-in verification code is 481920",
        textBody:
          "Hi Developer,\n\nUse verification code 481920 to complete your staging sign-in. This code expires in 10 minutes.\n\nIf you did not request this, you can safely ignore it.",
        otpCode: "481920",
        receivedAt: new Date(now - 120_000).toISOString(),
        read: false,
      },
      {
        id: "msg_seed_002",
        inboxId: demoInboxId,
        to: `qa-sandbox@${DEFAULT_DOMAIN}`,
        from: "alerts@ci-pipeline.dev",
        fromName: "CI Pipeline",
        subject: "Confirm your staging email address",
        textBody:
          "Welcome to CI Pipeline Staging!\n\nYour confirmation PIN is 739104. Enter it in the test runner to verify outbound email delivery.",
        otpCode: "739104",
        receivedAt: new Date(now - 3600_000).toISOString(),
        read: true,
      },
      {
        id: "msg_seed_003",
        inboxId: agentInboxId,
        to: `agent-alpha@${DEFAULT_DOMAIN}`,
        from: "bot-auth@devcloud.io",
        fromName: "DevCloud MCP",
        subject: "Workspace invite code: 905218",
        textBody:
          "Hello Agent,\n\nYour automated onboarding verification code is 905218.\n\nThis message will be automatically deleted after 7 days per InboxForge privacy policy.",
        otpCode: "905218",
        receivedAt: new Date(now - 600_000).toISOString(),
        read: false,
      },
    ],
  };
}

export function readStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      const initial = createInitialStore();
      fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as StoreData;

    // Enforce 7-day automatic retention cleanup
    const cutoff = Date.now() - RETENTION_MS;
    const beforeCount = parsed.messages.length;
    parsed.messages = parsed.messages.filter(
      (m) => new Date(m.receivedAt).getTime() >= cutoff
    );
    if (parsed.messages.length !== beforeCount) {
      writeStore(parsed);
    }

    return parsed;
  } catch {
    return createInitialStore();
  }
}

export function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function listInboxesWithCounts(): {
  domain: string;
  apiKey: string;
  plan: string;
  inboxes: Inbox[];
  totalMessages: number;
} {
  const store = readStore();
  const inboxes = store.inboxes.map((inbox) => {
    const msgs = store.messages.filter((m) => m.inboxId === inbox.id);
    return {
      ...inbox,
      messageCount: msgs.length,
      unreadCount: msgs.filter((m) => !m.read).length,
    };
  });

  return {
    domain: store.domain,
    apiKey: store.apiKey,
    plan: store.plan,
    inboxes,
    totalMessages: store.messages.length,
  };
}

export function createInbox(aliasInput: string, label?: string): Inbox {
  const store = readStore();
  const alias = aliasInput.trim().toLowerCase();
  const check = validateAlias(alias);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const address = `${alias}@${store.domain}`;
  if (store.inboxes.some((i) => i.alias === alias)) {
    throw new Error(`Inbox "${address}" already exists.`);
  }

  const inbox: Inbox = {
    id: "inb_" + crypto.randomBytes(6).toString("hex"),
    alias,
    domain: store.domain,
    address,
    label: label?.trim() || "Private Inbox",
    createdAt: new Date().toISOString(),
  };

  store.inboxes.unshift(inbox);
  writeStore(store);
  return { ...inbox, messageCount: 0, unreadCount: 0 };
}

export function deleteInbox(id: string): boolean {
  const store = readStore();
  const idx = store.inboxes.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  store.inboxes.splice(idx, 1);
  store.messages = store.messages.filter((m) => m.inboxId !== id);
  writeStore(store);
  return true;
}

export function getInboxMessages(inboxId: string): EmailMessage[] {
  const store = readStore();
  return store.messages
    .filter((m) => m.inboxId === inboxId)
    .sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());
}

export function markMessageRead(messageId: string): void {
  const store = readStore();
  const msg = store.messages.find((m) => m.id === messageId);
  if (msg && !msg.read) {
    msg.read = true;
    writeStore(store);
  }
}

export function ingestInboundEmail(payload: {
  to: string;
  from: string;
  fromName?: string;
  subject: string;
  textBody: string;
  htmlBody?: string;
}): EmailMessage {
  const store = readStore();
  const toAddress = payload.to.trim().toLowerCase();
  const alias = toAddress.split("@")[0];

  let inbox = store.inboxes.find(
    (i) => i.address.toLowerCase() === toAddress || i.alias.toLowerCase() === alias
  );

  // Auto-provision catch-all inbox if alias is valid
  if (!inbox) {
    const check = validateAlias(alias);
    if (!check.valid) {
      throw new Error(`Invalid recipient alias: ${alias}`);
    }
    inbox = {
      id: "inb_" + crypto.randomBytes(6).toString("hex"),
      alias,
      domain: store.domain,
      address: `${alias}@${store.domain}`,
      label: "Auto-Provisioned",
      createdAt: new Date().toISOString(),
    };
    store.inboxes.unshift(inbox);
  }

  const combinedText = `${payload.subject} ${payload.textBody}`;
  const otpCode = extractOtp(combinedText);

  const message: EmailMessage = {
    id: "msg_" + crypto.randomBytes(6).toString("hex"),
    inboxId: inbox.id,
    to: inbox.address,
    from: payload.from.trim(),
    fromName: payload.fromName?.trim() || payload.from.split("@")[0] || "Sender",
    subject: payload.subject.trim() || "(No Subject)",
    textBody: payload.textBody || "",
    htmlBody: payload.htmlBody,
    otpCode,
    receivedAt: new Date().toISOString(),
    read: false,
  };

  store.messages.unshift(message);
  writeStore(store);
  return message;
}

export function rotateApiKey(): string {
  const store = readStore();
  store.apiKey = "if_live_" + crypto.randomBytes(18).toString("hex");
  writeStore(store);
  return store.apiKey;
}
