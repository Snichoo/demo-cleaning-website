export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

export const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-PAYMENT] ${step}${detailsStr}`);
};

export const formatExtras = (extras: any[]) => {
  let extrasList = 'No extras selected';
  let extrasSubtotal = 0;
  
  if (extras && Array.isArray(extras) && extras.length > 0) {
    const extrasHtml = extras.map((extra: any) => {
      if (typeof extra === 'object' && extra.name && extra.price) {
        extrasSubtotal += extra.price;
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;">${extra.name}</td><td align="right" style="padding: 5px 0; color: #333333; font-size: 14px;">AUD ${extra.price.toFixed(2)}</td></tr>`;
      } else if (typeof extra === 'string') {
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;" colspan="2">${extra}</td></tr>`;
      }
      return '';
    }).filter(Boolean);
    
    if (extrasHtml.length > 0) {
      extrasList = `<table border="0" cellpadding="0" cellspacing="0" width="100%">${extrasHtml.join('')}</table>`;
    }
  }
  
  return { extrasList, extrasSubtotal };
};

export const calculatePricing = (booking: any, extrasSubtotal: number) => {
  const baseServiceCost = ((booking.subtotal_cents - extrasSubtotal * 100) / 100).toFixed(2);
  const extrasTotal = (extrasSubtotal).toFixed(2);
  const subtotalDollars = (booking.subtotal_cents / 100).toFixed(2);
  const discountAmount = booking.discount_percentage 
    ? ((booking.subtotal_cents * booking.discount_percentage / 100) / 100).toFixed(2)
    : '0.00';
    
  return { baseServiceCost, extrasTotal, subtotalDollars, discountAmount };
};