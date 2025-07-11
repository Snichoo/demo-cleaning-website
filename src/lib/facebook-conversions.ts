import { supabase } from "@/integrations/supabase/client";

export interface FacebookEventData {
  event_name: string;
  event_time: number;
  action_source: string;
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
    content_type?: string;
    content_ids?: string[];
  };
}

export const sendFacebookEvent = async (eventData: FacebookEventData) => {
  try {
    const { data, error } = await supabase.functions.invoke('facebook-conversions', {
      body: { eventData }
    });

    if (error) {
      console.error('Facebook Conversions API error:', error);
      return;
    }

    console.log('Facebook event sent successfully:', data);
  } catch (error) {
    console.error('Facebook Conversions API error:', error);
  }
};

export const trackPurchase = async (bookingData?: {
  value?: string;
  currency?: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
}) => {
  const eventData: FacebookEventData = {
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    action_source: 'website',
    event_source_url: window.location.href,
    user_data: {},
    custom_data: {}
  };

  // Add user data if available
  if (bookingData?.email) {
    eventData.user_data!.em = [await hashData(bookingData.email)];
  }
  if (bookingData?.phone) {
    eventData.user_data!.ph = [await hashData(bookingData.phone)];
  }
  if (bookingData?.firstName) {
    eventData.user_data!.fn = [await hashData(bookingData.firstName)];
  }
  if (bookingData?.lastName) {
    eventData.user_data!.ln = [await hashData(bookingData.lastName)];
  }

  // Add purchase data
  if (bookingData?.value) {
    eventData.custom_data!.value = bookingData.value;
  }
  if (bookingData?.currency) {
    eventData.custom_data!.currency = bookingData.currency;
  }

  // Add browser data
  eventData.user_data!.client_user_agent = navigator.userAgent;

  await sendFacebookEvent(eventData);
};

async function hashData(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data.toLowerCase().trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}