import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "All fields are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check if email is verified (has a verified code in the last 30 minutes)
    const { data: verifiedCodes } = await supabase
      .from("verification_codes")
      .select("id")
      .eq("email", email)
      .eq("verified", true)
      .gte("created_at", new Date(Date.now() - 30 * 60 * 1000).toISOString())
      .limit(1);

    if (!verifiedCodes || verifiedCodes.length === 0) {
      return new Response(JSON.stringify({ error: "Email not verified" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send the contact message to Mustapha's email
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["mboulabrete@gmail.com"],
        subject: `New Contact: ${name}`,
        reply_to: email,
        html: `
          <div style="font-family: 'Arial', sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 30px; background: #0a0f1e; border-radius: 12px;">
            <h1 style="color: #e0e4ef; font-size: 22px; margin: 0 0 25px;">New Contact Message</h1>
            <div style="background: #141a2e; border: 1px solid #1e2540; border-radius: 8px; padding: 20px; margin: 0 0 20px;">
              <p style="color: #7a7f8e; font-size: 12px; margin: 0 0 4px;">FROM</p>
              <p style="color: #e0e4ef; font-size: 15px; margin: 0 0 16px;">${name} &lt;${email}&gt;</p>
              <p style="color: #7a7f8e; font-size: 12px; margin: 0 0 4px;">MESSAGE</p>
              <p style="color: #e0e4ef; font-size: 14px; margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="color: #5a5f6e; font-size: 11px; margin: 0;">Email verified via portfolio contact form.</p>
          </div>
        `,
      }),
    });

    if (!emailRes.ok) {
      const errText = await emailRes.text();
      console.error("Resend error:", errText);
      throw new Error("Failed to send message");
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message || "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
