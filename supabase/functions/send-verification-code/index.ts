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
    const { email } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: "Invalid email" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Rate limit: max 3 codes per email in last 10 minutes
    const { data: recentCodes } = await supabase
      .from("verification_codes")
      .select("id")
      .eq("email", email)
      .gte("created_at", new Date(Date.now() - 10 * 60 * 1000).toISOString());

    if (recentCodes && recentCodes.length >= 3) {
      return new Response(JSON.stringify({ error: "Too many attempts. Please wait before trying again." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Store code
    await supabase.from("verification_codes").insert({
      email,
      code,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    });

    // Send email via Resend (free tier)
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    console.log("RESEND_API_KEY present:", !!RESEND_API_KEY, "length:", RESEND_API_KEY?.length, "starts with re_:", RESEND_API_KEY?.startsWith("re_"));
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
        from: "Mustapha Boulabret <onboarding@resend.dev>",
        to: [email],
        subject: "Your Verification Code",
        html: `
          <div style="font-family: 'Arial', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 30px; background: #0a0f1e; border-radius: 12px;">
            <h1 style="color: #e0e4ef; font-size: 24px; margin: 0 0 10px;">Verification Code</h1>
            <p style="color: #7a7f8e; font-size: 14px; margin: 0 0 30px;">Use the code below to verify your email address.</p>
            <div style="background: #141a2e; border: 1px solid #1e2540; border-radius: 8px; padding: 20px; text-align: center; margin: 0 0 30px;">
              <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #b0b8d1;">${code}</span>
            </div>
            <p style="color: #5a5f6e; font-size: 12px; margin: 0;">This code expires in 10 minutes. If you didn't request this, please ignore this email.</p>
          </div>
        `,
      }),
    });

    if (!emailRes.ok) {
      const errText = await emailRes.text();
      console.error("Resend error:", errText);
      throw new Error("Failed to send verification email");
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
