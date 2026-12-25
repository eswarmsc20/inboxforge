import { NextRequest, NextResponse } from "next/server";
import { createInbox, getInboxMessages, listInboxesWithCounts } from "@/lib/store";

/**
 * JSON-RPC 2.0 MCP (Model Context Protocol) Endpoint
 * Allows AI agents (Claude, Cursor, Antigravity) to create inboxes & read OTPs autonomously.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id = null, method, params = {} } = body;

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          serverInfo: { name: "inboxforge-mcp", version: "1.0.0" },
          capabilities: { tools: {} },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          tools: [
            {
              name: "list_inboxes",
              description: "List all active private email inboxes and unread counts.",
              inputSchema: { type: "object", properties: {} },
            },
            {
              name: "create_inbox",
              description: "Create a new receive-only private email inbox for QA or AI workflows.",
              inputSchema: {
                type: "object",
                properties: {
                  alias: { type: "string", description: "Email prefix (e.g. agent-test-1)" },
                  label: { type: "string", description: "Optional label" },
                },
                required: ["alias"],
              },
            },
            {
              name: "get_latest_otp",
              description: "Fetch the most recent email and auto-extracted OTP code for an inbox.",
              inputSchema: {
                type: "object",
                properties: {
                  inboxId: { type: "string", description: "The inbox ID (e.g. inb_demo_001)" },
                },
                required: ["inboxId"],
              },
            },
          ],
        },
      });
    }

    if (method === "tools/call") {
      const toolName = params.name;
      const args = params.arguments || {};

      if (toolName === "list_inboxes") {
        const data = listInboxesWithCounts();
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(data.inboxes, null, 2) }],
          },
        });
      }

      if (toolName === "create_inbox") {
        const inbox = createInbox(String(args.alias || ""), args.label ? String(args.label) : undefined);
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(inbox, null, 2) }],
          },
        });
      }

      if (toolName === "get_latest_otp") {
        const messages = getInboxMessages(String(args.inboxId || ""));
        const latest = messages[0] || null;
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  latest
                    ? {
                        from: latest.from,
                        subject: latest.subject,
                        otpCode: latest.otpCode,
                        receivedAt: latest.receivedAt,
                        textBody: latest.textBody,
                      }
                    : { message: "No emails received yet." },
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unsupported MCP method: ${method}` },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "MCP Server error";
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32603, message } },
      { status: 400 }
    );
  }
}
