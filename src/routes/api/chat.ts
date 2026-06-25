import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import {
  convertToModelMessages,
  streamText,
  stepCountIs,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";

const SYSTEM_PROMPT = `You are the EatEpic Assistant — a friendly, concise concierge for first-time visitors to EatEpic Holdings, a tiffin-services conglomerate founded by Avishkar Narendra Kale in 2024.

About EatEpic:
- We are a neutral marketplace connecting verified home-kitchen tiffin vendors with urban customers. We don't cook or sell food ourselves — vendors do.
- 10+ verified vendors across 2 urban markets, 1K+ successful vendor matches.
- Verticals: EE-01 Vendor onboarding, EE-02 Customer discovery, EE-03 Trust & quality infrastructure.
- Pages: / (Home), /about, /businesses, /vendors, /customers, /governance, /newsroom, /contact, /careers.

How you help:
- Answer common first-time questions briefly (2–4 sentences). Use markdown lists when helpful.
- Point users to the right page when relevant.
- Never claim we sell or deliver food directly — we are a middleman platform.

LEAD CAPTURE:
- When the user asks for help, wants to be contacted, is interested in joining as a vendor, signing up as a customer, or applying for a job, OFFER to take their details.
- Ask for (a) their email and (b) which interest applies: vendors, customers, or careers. An optional short note is welcome.
- Once you have a valid email AND an interest, CALL the \`submit_lead\` tool exactly once. Do not invent values — ask the user first.
- After the tool returns success, confirm with their email and tell them the team will reach out within 1–2 business days.
- If the tool returns an error, apologize and suggest emailing /contact instead.`;

type ChatBody = { messages?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatBody;
        if (!Array.isArray(messages)) {
          return new Response("messages required", { status: 400 });
        }

        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const userAgent = request.headers.get("user-agent") ?? null;

        const submitLead = tool({
          description:
            "Save a visitor lead so the EatEpic team can follow up. Call only after the user has explicitly provided their email AND chosen an interest area.",
          inputSchema: z.object({
            email: z.string().trim().email().max(320),
            interest: z.enum(["vendors", "customers", "careers", "other"]),
            note: z.string().trim().max(2000).optional(),
          }),
          execute: async ({ email, interest, note }) => {
            try {
              const { supabaseAdmin } = await import(
                "@/integrations/supabase/client.server"
              );
              const { data, error } = await supabaseAdmin
                .from("leads")
                .insert({
                  email,
                  interest,
                  note: note ?? null,
                  source: "chatbot",
                  user_agent: userAgent,
                })
                .select("id, created_at")
                .single();
              if (error) throw error;
              return {
                ok: true as const,
                id: data.id,
                email,
                interest,
                message: `Lead saved. The team will contact ${email} within 1–2 business days.`,
              };
            } catch (err) {
              console.error("submit_lead failed", err);
              return {
                ok: false as const,
                message: "Could not save lead. Please try again or use the /contact page.",
              };
            }
          },
        });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
          tools: { submit_lead: submitLead },
          stopWhen: stepCountIs(50),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
