import { supabase } from "@/integrations/supabase/client";

interface FacebookEventData {
  event_source_url?: string;
  event_id?: string;
  user_data?: {
    email?: string;
    phone?: string;
    first_name?: string;
    last_name?: string;
    city?: string;
    state?: string;
    postcode?: string;
    client_ip_address?: string;
    client_user_agent?: string;
    fbp?: string;
  };
  custom_data?: {
    currency?: string;
    value?: string;
  };
}

export const sendFacebookEvent = async (
  eventName: string,
  eventData: FacebookEventData = {}
) => {
  try {
    // Get current URL and user agent
    const event_source_url = eventData.event_source_url || window.location.href;
    const client_user_agent = navigator.userAgent;
    
    // Get Facebook Browser ID (fbp) from cookie
    const fbpCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('_fbp='));
    const fbp = fbpCookie ? fbpCookie.split('=')[1] : undefined;

    const payload = {
      event_name: eventName,
      event_data: {
        ...eventData,
        event_source_url,
        user_data: {
          ...eventData.user_data,
          client_user_agent,
          ...(fbp && { fbp }),
        },
      },
    };

    const { data, error } = await supabase.functions.invoke('facebook-conversions', {
      body: payload,
    });

    if (error) {
      console.error('Facebook Conversions API error:', error);
    } else {
      console.log('Facebook event sent successfully:', eventName);
    }

    return { data, error };
  } catch (error) {
    console.error('Error sending Facebook event:', error);
    return { data: null, error };
  }
};

// Specific event helpers
export const trackPageView = () => {
  sendFacebookEvent('PageView');
};

export const trackInitiateCheckout = (userData?: FacebookEventData['user_data']) => {
  sendFacebookEvent('InitiateCheckout', { user_data: userData });
};

export const trackLead = (userData?: FacebookEventData['user_data']) => {
  sendFacebookEvent('Lead', { user_data: userData });
};

export const trackContact = (userData?: FacebookEventData['user_data']) => {
  sendFacebookEvent('Contact', { user_data: userData });
};

export const trackPurchase = (
  value: string,
  currency: string = 'AUD',
  userData?: FacebookEventData['user_data']
) => {
  sendFacebookEvent('Purchase', {
    custom_data: { value, currency },
    user_data: userData,
  });
};