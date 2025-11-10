// Email template generator for booking confirmations

export const generateEmailTemplate = (
  booking: any, 
  extrasList: string, 
  pricing: {
    baseServiceCost: string;
    extrasTotal: string;
    subtotalDollars: string;
    discountAmount: string;
    couponDiscountAmount: string;
    extrasSubtotalCents: number;
  }
) => {
  const { baseServiceCost, extrasTotal, subtotalDollars, discountAmount, couponDiscountAmount, extrasSubtotalCents } = pricing;

  return `
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your TidyStar Cleaning Booking Confirmation</title>
    <style>
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; }
        
        img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        table { border-collapse: collapse; }
        body { height: 100%; margin: 0; padding: 0; width: 100%; }
        
        @media screen and (max-width: 600px) {
            .mobile-hide { display: none; }
            .mobile-center { text-align: center; }
            .container { padding: 0; width: 100%; }
            .content { padding: 10px; }
            .price-row td { display: block; width: 100%; text-align: left; }
            .two-column td { display: block; width: 100%; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
            <td align="center" style="padding: 40px 0;">
                <table class="container" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <tr>
                        <td align="center" style="background-color: #f8f9fa; padding: 40px 20px; border-radius: 8px 8px 0 0; border-bottom: 3px solid #3C83F6;">
                            <img src="https://tidystarcleaning.com.au/lovable-uploads/Untitled%20design%20-%202025-10-01T000355.896.png" alt="TidyStar Cleaning" width="240" style="display: block; margin: 0 auto 15px auto; max-width: 240px; height: auto;">
                            <p style="margin: 10px 0 0 0; color: #6b7280; font-size: 16px;">Professional Cleaning Services</p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 40px 40px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td>
                                        <h2 style="margin: 0 0 20px 0; color: #3C83F6; font-size: 24px;">Booking Confirmed!</h2>
                                        <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px;">
                                            Thank you for choosing TidyStar Cleaning, ${booking.first_name}! Your booking has been successfully confirmed. Here are your booking details:
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 0 40px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f3f4f6; border-radius: 8px; padding: 20px;">
                                <tr>
                                    <td>
                                        <p style="margin: 0; color: #666666; font-size: 14px;">Booking Reference</p>
                                        <p style="margin: 5px 0 0 0; color: #3C83F6; font-size: 20px; font-weight: bold;">${booking.id}</p>
                                    </td>
                                    <td align="right">
                                        <p style="margin: 0; color: #666666; font-size: 14px;">Booking Date</p>
                                        <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px;">${new Date().toLocaleDateString('en-AU')}</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Customer Information</h3>
                            <table class="two-column" border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td width="50%" style="padding-right: 10px;">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Name:</strong> ${booking.first_name} ${booking.last_name}<br>
                                            <strong>Email:</strong> ${booking.email}<br>
                                            <strong>Phone:</strong> ${booking.mobile || 'N/A'}
                                        </p>
                                    </td>
                                    <td width="50%" style="padding-left: 10px;">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Service Address:</strong><br>
                                            ${booking.unit_number || ''} ${booking.street_address}<br>
                                            ${booking.suburb}, ${booking.state} ${booking.postcode}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Service Details</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Service Type:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.service_type}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Frequency:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.frequency}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Scheduled Date:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.preferred_date || 'TBD'} at ${booking.preferred_time || 'TBD'}
                                                </td>
                                            </tr>
                            ${booking.service_type === "Hourly Clean" ? `
                            <tr>
                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                    <strong>Hours Booked:</strong>
                                </td>
                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                    ${booking.bedrooms || '0'} hours
                                </td>
                            </tr>` : `
                            <tr>
                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                    <strong>Property Details:</strong>
                                </td>
                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                    ${booking.bedrooms || '0'} Bed, ${booking.bathrooms || '0'} Bath, ${booking.laundries || '0'} Laundry, ${booking.storeys || '1'} Storey
                                </td>
                            </tr>`}
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    ${booking.service_type !== "Hourly Clean" && extrasList ? `
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Selected Extras</h3>
                            <div style="color: #666666; font-size: 14px; line-height: 1.6;">
                                ${extrasList}
                            </div>
                        </td>
                    </tr>` : ''}
                    
                     <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Special Instructions</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Entry Method:</strong> ${booking.entry_method || 'Standard entry'}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Parking:</strong> ${booking.parking_info || 'Standard parking'}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Pets:</strong> ${booking.pets_info || 'No pets'}
                                    </td>
                                </tr>
                                ${booking.bond_clean_info ? `<tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Bond Cleaning Details:</strong> ${booking.bond_clean_info}
                                    </td>
                                </tr>` : ''}
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Additional Notes:</strong> ${booking.special_notes || 'No additional notes'}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Service Cost Breakdown</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Base Service (${booking.service_type})</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${baseServiceCost}</td>
                                </tr>
                                ${extrasSubtotalCents > 0 ? `<tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Extras</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${extrasTotal}</td>
                                </tr>` : ''}
                                <tr class="price-row" style="border-top: 1px solid #e5e7eb;">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0; padding-top: 12px;">Subtotal</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0; padding-top: 12px;"><span>AUD </span>${subtotalDollars}</td>
                                </tr>
                                ${booking.discount_percentage && booking.discount_percentage > 0 ? `<tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Discount (${booking.discount_percentage}%)</td>
                                    <td align="right" style="color: #16a34a; font-size: 14px; padding: 8px 0;"><span>-AUD </span>${discountAmount}</td>
                                </tr>` : ''}
                                ${booking.coupon_discount_percentage && booking.coupon_discount_percentage > 0 ? `<tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Coupon Discount (${booking.coupon_discount_percentage}%)</td>
                                    <td align="right" style="color: #16a34a; font-size: 14px; padding: 8px 0;"><span>-AUD </span>${couponDiscountAmount}</td>
                                </tr>` : ''}
                                <tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">GST (10%)</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${(booking.gst_cents / 100).toFixed(2)}</td>
                                </tr>
                                <tr class="price-row">
                                    <td style="color: #333333; font-size: 18px; font-weight: bold; padding: 15px 0; border-top: 2px solid #e5e7eb;">Quoted Amount</td>
                                    <td align="right" style="color: #3C83F6; font-size: 24px; font-weight: bold; padding: 15px 0; border-top: 2px solid #e5e7eb;"><span>AUD </span>${(booking.total_cents / 100).toFixed(2)}</td>
                                </tr>
                            </table>
                            
                            <div style="background-color: #EFF6FF; border: 1px solid #DBEAFE; border-radius: 6px; padding: 16px; margin-top: 20px;">
                                <p style="margin: 0 0 10px 0; color: #1E40AF; font-size: 14px; font-weight: bold;">
                                    💳 How Payment Works
                                </p>
                                <p style="margin: 0; color: #3730A3; font-size: 14px; line-height: 1.5;">
                                    • You'll only be <strong>charged the day after</strong> your service has been completed
                                </p>
                            </div>
                        </td>
                    </tr>
                    
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px 40px; border-radius: 0 0 8px 8px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td align="center">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Need help?</strong> We are here for you.
                                        </p>
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            📧 contact@tidystarcleaning.com.au | 📞 0410 043 321
                                        </p>
                                        <p style="margin: 0; color: #999999; font-size: 12px;">
                                            © 2024 TidyStar Cleaning. All rights reserved.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `;
};