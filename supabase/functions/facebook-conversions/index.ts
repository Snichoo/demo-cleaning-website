import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[FACEBOOK-CONVERSIONS] ${step}${detailsStr}`);
};

interface ConversionsEvent {
  event_name: string;
  event_time: number;
  action_source: "website";
  event_source_url: string;
  user_data?: {
    em?: string[];
    ph?: string[];
    fn?: string[];
    ln?: string[];
    ct?: string[];
    st?: string[];
    zp?: string[];
    client_ip_address?: string;
    client_user_agent?: string;
    fbp?: string;
  };
  custom_data?: {
    currency?: string;
    value?: string;
  };
  event_id?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Facebook Conversions API request received");

    const accessToken = Deno.env.get("FACEBOOK_CONVERSIONS_ACCESS_TOKEN");
    if (!accessToken) {
      throw new Error("FACEBOOK_CONVERSIONS_ACCESS_TOKEN is not set");
    }

    const pixelId = Deno.env.get("FACEBOOK_PIXEL_ID");
    if (!pixelId) {
      throw new Error("FACEBOOK_PIXEL_ID is not set");
    }

    const requestBody = await req.json();
    const { event_name, event_data } = requestBody;

    if (!event_name) {
      throw new Error("event_name is required");
    }

    logStep("Processing event", { event_name, event_data });

    // Hash email and phone if provided
    const hashData = async (data: string): Promise<string> => {
      const encoder = new TextEncoder();
      const dataBuffer = encoder.encode(data.toLowerCase().trim());
      const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    // Build the event payload
    const event: ConversionsEvent = {
      event_name,
      event_time: Math.floor(Date.now() / 1000),
      action_source: "website",
      event_source_url: event_data?.event_source_url || "https://tidystarcleaningservices.au",
      event_id: event_data?.event_id || crypto.randomUUID(),
    };

    // Add user data if provided
    if (event_data?.user_data) {
      event.user_data = {};
      
      if (event_data.user_data.email) {
        event.user_data.em = [await hashData(event_data.user_data.email)];
      }
      
      if (event_data.user_data.phone) {
        event.user_data.ph = [await hashData(event_data.user_data.phone)];
      }
      
      if (event_data.user_data.first_name) {
        event.user_data.fn = [await hashData(event_data.user_data.first_name)];
      }
      
      if (event_data.user_data.last_name) {
        event.user_data.ln = [await hashData(event_data.user_data.last_name)];
      }
      
      if (event_data.user_data.city) {
        event.user_data.ct = [await hashData(event_data.user_data.city)];
      }
      
      if (event_data.user_data.state) {
        event.user_data.st = [await hashData(event_data.user_data.state)];
      }
      
      if (event_data.user_data.postcode) {
        event.user_data.zp = [await hashData(event_data.user_data.postcode)];
      }
      
      if (event_data.user_data.client_ip_address) {
        event.user_data.client_ip_address = event_data.user_data.client_ip_address;
      }
      
      if (event_data.user_data.client_user_agent) {
        event.user_data.client_user_agent = event_data.user_data.client_user_agent;
      }
      
      if (event_data.user_data.fbp) {
        event.user_data.fbp = event_data.user_data.fbp;
      }
    }

    // Add custom data if provided
    if (event_data?.custom_data) {
      event.custom_data = event_data.custom_data;
    }

    const payload = {
      data: [event]
    };

    logStep("Sending to Facebook Conversions API", { payload });

    // Send to Facebook Conversions API
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${pixelId}/events?access_token=${accessToken}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      logStep("Facebook API error", { status: response.status, result });
      throw new Error(`Facebook API error: ${JSON.stringify(result)}`);
    }

    logStep("Successfully sent to Facebook", { result });

    return new Response(JSON.stringify({ success: true, result }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});