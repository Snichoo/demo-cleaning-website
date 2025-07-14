// Email utility functions for booking confirmations

export const formatExtrasForEmail = (extras: any[]): { html: string; totalCents: number } => {
  console.log('[EMAIL-UTILS] Input extras:', JSON.stringify(extras, null, 2));
  console.log('[EMAIL-UTILS] Extras type:', typeof extras);
  console.log('[EMAIL-UTILS] Is array:', Array.isArray(extras));
  
  let extrasList = 'No extras selected';
  let extrasSubtotalCents = 0;
  
  if (extras && Array.isArray(extras) && extras.length > 0) {
    const extrasHtml = extras.map((extra: any) => {
      console.log('[EMAIL-UTILS] Processing extra:', JSON.stringify(extra, null, 2));
      
      // Handle different extra formats
      if (typeof extra === 'object' && extra !== null) {
        const name = extra.name || extra.label || extra.title || 'Unknown Extra';
        let priceCents = 0;
        
        // Try to get price in cents first, then convert from dollars
        if (typeof extra.price_cents === 'number') {
          priceCents = extra.price_cents;
        } else if (typeof extra.price === 'number') {
          priceCents = Math.round(extra.price * 100);
        } else if (typeof extra.priceCents === 'number') {
          priceCents = extra.priceCents;
        }
        
        console.log('[EMAIL-UTILS] Extra processed:', { name, priceCents });
        
        extrasSubtotalCents += priceCents;
        const priceDisplay = (priceCents / 100).toFixed(2);
        
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;">${name}</td><td align="right" style="padding: 5px 0; color: #333333; font-size: 14px;">AUD ${priceDisplay}</td></tr>`;
      } else if (typeof extra === 'string') {
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;" colspan="2">${extra}</td></tr>`;
      }
      return '';
    }).filter(Boolean);
    
    if (extrasHtml.length > 0) {
      extrasList = `<table border="0" cellpadding="0" cellspacing="0" width="100%">${extrasHtml.join('')}</table>`;
    }
  }
  
  console.log('[EMAIL-UTILS] Final extras list:', { extrasSubtotalCents, hasTable: extrasList.includes('<table>') });
  
  return {
    html: extrasList,
    totalCents: extrasSubtotalCents
  };
};

export const calculatePricingBreakdown = (booking: any, extrasSubtotalCents: number) => {
  const baseServiceCents = booking.subtotal_cents - extrasSubtotalCents;
  const baseServiceCost = (baseServiceCents / 100).toFixed(2);
  const extrasTotal = (extrasSubtotalCents / 100).toFixed(2);
  const subtotalDollars = (booking.subtotal_cents / 100).toFixed(2);
  const discountAmount = booking.discount_percentage 
    ? ((booking.subtotal_cents * booking.discount_percentage / 100) / 100).toFixed(2)
    : '0.00';
  const couponDiscountAmount = booking.coupon_discount_percentage 
    ? (((booking.subtotal_cents - (booking.subtotal_cents * booking.discount_percentage / 100)) * booking.coupon_discount_percentage / 100) / 100).toFixed(2)
    : '0.00';

  return {
    baseServiceCost,
    extrasTotal,
    subtotalDollars,
    discountAmount,
    couponDiscountAmount,
    extrasSubtotalCents
  };
};