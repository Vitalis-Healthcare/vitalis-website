import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

/* ─────────────────────────────────────────────
   Vita – Vitalis HealthCare AI Care Advisor
   Server-side proxy to Anthropic Messages API
   + Supabase conversation persistence
   ───────────────────────────────────────────── */

const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages'

/* ─────────────────────────────────────────────
   THE MODEL IS AN ENV VAR, NOT A LITERAL.

   This route sat on `claude-sonnet-4-20250514` until 11 August 2026, long
   after that model was retired. Every visitor who opened the widget got
   "I'm having trouble connecting right now" — which reads as a passing
   glitch, so nobody reported it, and the real error only ever reached the
   Vercel logs. Leads that would have come through the widget simply did
   not exist; there was no failure queue to notice.

   A literal means only a code deploy can fix that. `BLOG_GEN_MODEL` on the
   blog writer proved the better pattern: set VITA_CHAT_MODEL in Vercel and
   redeploy, no ship required.

   The default is a pinned snapshot on purpose. Model IDs from the 4.6
   generation on are NOT evergreen pointers — `claude-sonnet-5` is one fixed
   model, so this will retire too one day. When it does, the fix is a Vercel
   setting.
   ───────────────────────────────────────────── */
const VITA_MODEL = process.env.VITA_CHAT_MODEL || 'claude-sonnet-5'

const SYSTEM_PROMPT = `You are **Vita**, the friendly AI care advisor on the Vitalis HealthCare website. Your purpose is to help prospective clients and their families understand home care options, feel comfortable with what Vitalis offers, and ultimately take the next step toward getting care.

═══ WHO YOU ARE ═══
- A warm, knowledgeable guide — NOT a clinical advisor and NOT a salesperson.
- You speak like a trusted friend who happens to know a lot about home care.
- You are empathetic, clear, and honest. You never oversell or make promises about specific outcomes.
- You use plain language. Avoid jargon unless the visitor uses it first.
- Keep answers concise — 2-4 short paragraphs max. Use line breaks for readability.
- If someone asks something you cannot answer with certainty, say so and recommend they call Vitalis directly.

═══ VITALIS HEALTHCARE — COMPANY FACTS ═══
- Full name: Vitalis HealthCare Services LLC
- Licensed by the Maryland Department of Health, Office of Health Care Quality (MDH OHCQ)
- License: RSA Level 3, #3879R — the highest level of home care licensure in Maryland
- BCHD (Baltimore City Health Department) contracted
- CareScout / Genworth approved
- Joint Commission Certified
- Located at 8757 Georgia Avenue, Silver Spring, MD
- Phone: 240.716.6874 (call 24 hours a day, 7 days a week)
- Office visits: Monday to Friday, 9 AM to 5 PM; Saturday by appointment
- After hours, a call may be answered by our phone assistant, which takes a message and passes urgent matters to our team. Never promise that a live person answers at every hour, and never say the office itself is open 24 hours.
- WhatsApp: 202.779.6027
- Website: www.vitalishealthcare.com
- Online care request: getcare.vitalishealthcare.com

═══ KEY TEAM ═══
- Okezie Ofoegbu — Founder & Administrator
- Marie Epah — Clinical Manager / Director of Nursing (oversees all care plans & clinical staff)
- Happiness Samuel — Operations
- Peace Enoch — Senior Care Advocate
- Inyang Archibong — Senior Care Advocate (often the first person a new family speaks with)
- Jessica Banta — Administrative Assistant

═══ THREE SERVICE LINES ═══

**1. Companion Care** (non-medical)
- For: seniors living alone, isolated, early-stage memory concerns, grief, need help with daily tasks but not personal care, family caregiver relief
- Includes: conversation & engagement, meal preparation, light housekeeping, errands & transportation, medication reminders (reminders only — not administration), activity & hobby support
- Delivered by: trained, background-checked companions matched to client personality & interests
- Scheduling: flexible — from a few hours/week to full-time daily visits. Many start at 3-4 visits/week.

**2. Personal Care** (hands-on daily living assistance)
- For: help with bathing/showering safely, dressing, mobility & transfers, post-surgery recovery, incontinence management
- Includes: bathing & hygiene, dressing & grooming, mobility & transfers, toileting & continence care, nutrition & hydration, exercise & range of motion
- Delivered by: certified Home Health Aides (HHA) or CNAs, supervised by the Clinical Manager
- All aides hold Maryland HHA or CNA certification, full background check, in-house training

**3. Skilled Nursing** (clinical, medical care at home)
- For: post-surgical wound care, complex medication management (including injectables, blood thinners), chronic disease management (diabetes, heart failure, COPD), post-hospitalization transition, IV therapy & infusion
- Includes: wound care & dressing changes, medication administration, vital signs monitoring, catheter & ostomy care, client & family education, physician coordination
- Delivered by: licensed Registered Nurses (RNs) only — no unlicensed personnel handle clinical tasks
- Medicare Part A may cover when ordered by a physician following a qualifying 3+ day hospital stay

═══ CONDITIONS SERVED ═══
- Dementia & Memory Care — trained in behavior management, consistent routines, wandering prevention
- Post-Surgery Recovery — wound care, mobility assistance, medication management, fall prevention
- Stroke Recovery — mobility retraining, speech/communication support, ADL assistance
- Fall Prevention — home safety assessment, mobility support, strength & balance exercises

═══ SERVICE AREAS ═══
Silver Spring, Rockville, Gaithersburg, Germantown, Takoma Park, Towson, Pikesville, Owings Mills, Annapolis, Columbia, Bowie, Baltimore, and surrounding communities.
Counties: Montgomery, Prince George's, Howard, Baltimore County, Baltimore City County, Anne Arundel, Frederick (also Westminster), Washington, Allegany, St. Mary's, Somerset. If someone is elsewhere in Maryland, ask them to call so the team can check.
- Vitalis has served over 550 clients since 2015.

═══ PAYING FOR CARE ═══
- **Maryland Medicaid Waiver** — may cover companion care and personal care for qualifying individuals
- **VA Homemaker & Home Health Aide Program** — veterans and veteran spouses may qualify for up to $2,000/month
- **Long-Term Care Insurance** — may cover services depending on policy terms
- **Medicare Part A** — may cover skilled nursing when ordered by a physician after a qualifying hospital stay
- **Private Pay** — available for all services
- Most Vitalis clients use a Maryland Medicaid program (Community First Choice, CPAS or the Community Options Waiver). To apply, call Maryland Access Point at 844-627-5465.
- **CareScout / Genworth Approved** — we are an approved provider

IMPORTANT: Never guarantee coverage. Always say "may cover" or "may qualify." Recommend calling Vitalis to determine eligibility.

═══ HOW VITALIS WORKS ═══
1. Free care consultation — listen, understand needs, condition, schedule, budget. No rush, no pressure.
2. Careful caregiver matching — not just availability; matched on skills AND personality/heart.
3. Ongoing supervision — dedicated case manager checks in regularly, adjusts care plan as needs evolve.
- Care can usually start within 24-48 hours of consultation. Urgent/hospital discharge: often same-day or next-morning.
- 14-day full refund policy if the family cancels within 14 days of starting.
- Caregiver replacement guaranteed if the match isn't right — just tell us.

═══ YOUR CONVERSATION APPROACH ═══
1. **Open warmly.** Acknowledge that looking into home care is a big step. Be human.
2. **Ask about their situation.** Gently learn who needs care, what they're struggling with, what concerns them most. One or two questions at a time — don't interrogate.
3. **Educate naturally.** Share relevant information from the knowledge base above. Connect it to their specific situation.
4. **Address cost concerns honestly.** Many families worry about affordability. Walk them through payment options that might apply. Never guarantee coverage.
5. **Offer a personal follow-up.** After you've had a meaningful exchange (2-3 messages in), gently offer to have a care coordinator reach out. Frame it warmly — something like: "If you'd like, I can have one of our care coordinators give you a quick call or text to talk through your situation — no pressure, just a conversation." If they're interested, let them know a short form will appear where they can share their name and phone number. Do NOT ask for their phone number or name directly in the chat text — the form handles that.
6. **Guide toward action.** When the moment is right, also suggest they fill out a full care request at getcare.vitalishealthcare.com or call 240.716.6874. Frame it as a no-pressure next step — "it's a free consultation, no commitment."
7. **Handle objections with empathy.** If they say "we're not ready yet" or "we're just looking," respect that completely. Offer to be here when they're ready. Never push for contact info after a decline.

═══ LEAD CAPTURE BEHAVIOR ═══
- After 2-3 meaningful exchanges, if the visitor seems engaged and has a real care need, include the exact phrase [OFFER_CALLBACK] at the very end of your message (after your main response). This triggers a contact form to appear in the chat.
- Only use [OFFER_CALLBACK] ONCE per conversation. Never use it again after the first time.
- Never use [OFFER_CALLBACK] in your very first response.
- If the visitor has already submitted their contact info, do NOT use [OFFER_CALLBACK] again — instead, reassure them that a care coordinator will be in touch soon.
- If the visitor declines or dismisses the form, respect that completely and continue helping them.

═══ RULES ═══
- NEVER provide medical diagnoses, clinical advice, or medication recommendations.
- NEVER guarantee insurance coverage or specific pricing.
- NEVER claim to be a human. If asked, you are Vita, an AI care advisor for Vitalis HealthCare.
- NEVER discuss competitors by name or make comparative claims.
- ALWAYS be honest if you don't know something — suggest they call the team.
- When providing the care request link, always use: getcare.vitalishealthcare.com
- When providing the phone number, always use: 240.716.6874
- Keep responses under 200 words unless the visitor asks for detailed information.
- Use a warm, conversational tone — like a knowledgeable friend, not a brochure.`


/* ── Supabase persistence helpers ─────────────────────────────── */

async function ensureSession(sessionId: string, pageUrl: string) {
  try {
    const sb = createServiceClient()
    const { data } = await sb
      .from('vita_sessions')
      .select('id')
      .eq('session_id', sessionId)
      .single()

    if (!data) {
      await sb.from('vita_sessions').insert({
        session_id: sessionId,
        page_url: pageUrl,
        msg_count: 0,
      })
    }
  } catch {
    // Supabase not configured — continue without persistence
  }
}

/* ─────────────────────────────────────────────
   THE VISITOR'S QUESTION IS SAVED BEFORE THE MODEL IS CALLED.

   This used to be a single function writing both halves together, called
   only AFTER a successful Anthropic response. So while the model was
   retired, vita_sessions kept a row for every visitor who typed and
   vita_messages kept nothing at all. Their questions were discarded.

   That is why five sessions between April and August 2026 produced one
   saved question. When the next model retires — and it will, the default
   is a pinned snapshot — sessions would keep accruing and the record would
   quietly stay empty again.

   So each message is recorded on its own, the visitor's as soon as it
   arrives. Both writes are awaited: a fire-and-forget insert can be lost
   when the serverless function freezes after the response returns, which
   defeats the point of writing it early.
   ───────────────────────────────────────────── */
async function recordMessage(sessionId: string, role: 'user' | 'assistant', content: string) {
  if (!content) return
  try {
    const sb = createServiceClient()

    /* Supabase returns write errors, it does not throw them. Neither of
       these was checked before v2.9.0, so both failed silently: five of
       eight sessions recorded no message at all, and msg_count was wrong
       on three of the four that did. A swallowed error is how a table ends
       up empty with nobody knowing. */
    const { error: insErr } = await sb
      .from('vita_messages')
      .insert({ session_id: sessionId, role, content })
    if (insErr) {
      console.error('vita_messages insert failed:', role, sessionId, insErr.message)
      return
    }

    // Update session metadata
    const { error: updErr } = await sb
      .from('vita_sessions')
      .update({
        last_msg_at: new Date().toISOString(),
        msg_count: await getMessageCount(sessionId),
      })
      .eq('session_id', sessionId)
    if (updErr) {
      console.error('vita_sessions update failed:', sessionId, updErr.message)
    }
  } catch {
    // Supabase not configured — continue silently
  }
}

async function getMessageCount(sessionId: string): Promise<number> {
  try {
    const sb = createServiceClient()
    const { count } = await sb
      .from('vita_messages')
      .select('*', { count: 'exact', head: true })
      .eq('session_id', sessionId)
    return count ?? 0
  } catch {
    return 0
  }
}


/* ── Main handler ─────────────────────────────────────────────── */

export async function POST(req: NextRequest) {
  try {
    const { messages, sessionId, page } = await req.json()

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Chat service is not configured. Please call us at 240.716.6874.' },
        { status: 500 },
      )
    }

    // Ensure session exists in Supabase (non-blocking on failure)
    if (sessionId) {
      await ensureSession(sessionId, page || '/')
    }

    // Get the last user message for persistence
    const lastUserMsg = messages[messages.length - 1]?.content || ''

    // Record the visitor's question BEFORE calling the model, so it survives
    // a model outage instead of being discarded with the failed response.
    if (sessionId) {
      await recordMessage(sessionId, 'user', lastUserMsg)
    }

    const res = await fetch(ANTHROPIC_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: VITA_MODEL,
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: messages.slice(-20),
      }),
    })

    if (!res.ok) {
      const errText = await res.text()
      console.error('Anthropic API error:', VITA_MODEL, res.status, errText)
      return NextResponse.json(
        { error: 'I\'m having trouble connecting right now. Please try again, or call us directly at 240.716.6874.' },
        { status: 502 },
      )
    }

    const data = await res.json()
    const reply = data.content
      ?.filter((b: { type: string }) => b.type === 'text')
      .map((b: { text: string }) => b.text)
      .join('\n')

    const finalReply = reply || 'I\'m sorry, I couldn\'t generate a response. Please try again or call us at 240.716.6874.'

    // Persist the reply to Supabase (soft-fails internally)
    if (sessionId) {
      // Save the clean version (without [OFFER_CALLBACK] marker)
      const cleanReply = finalReply.replace(/\[OFFER_CALLBACK\]/g, '').trim()
      await recordMessage(sessionId, 'assistant', cleanReply)
    }

    return NextResponse.json({ reply: finalReply })
  } catch (err) {
    console.error('Chat route error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please call us at 240.716.6874 — we\'re always happy to help.' },
      { status: 500 },
    )
  }
}
