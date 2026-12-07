const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN').format(Number(amount) || 0) + ' VNĐ';
}

function buildEmailContent(type, payload) {
  if (type === 'ticket') {
    const code = escapeHtml(payload.code || 'TLHT-0000');
    const eventDate = escapeHtml(payload.eventDate || '24.12.2026');
    const eventLocation = escapeHtml(
      payload.eventLocation || 'TRƯỜNG ĐẠI HỌC FPT CẦN THƠ'
    );

    return {
      subject: `[Thạch Loan Hoa Tích] Vé mời tham dự triển lãm (${code})`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#FAF5E6;border:1px solid #DFD2B4;border-radius:16px;padding:28px;color:#0F1D3A;">
          <p style="font-size:11px;font-weight:bold;letter-spacing:2px;color:#007889;margin:0 0 8px;">SỰ KIỆN VĂN HÓA ĐẶC BIỆT</p>
          <h1 style="font-size:22px;color:#CA431C;margin:0 0 12px;">Vé Mời Tham Dự Triển Lãm</h1>
          <p style="font-size:14px;line-height:1.6;margin:0 0 16px;">
            Cảm ơn bạn đã đăng ký tham dự sự kiện <strong>Ra Mắt Sách Minh Họa Thạch Loan Hoa Tích</strong>.
          </p>
          <div style="background:#FFFFFF;border:1px dashed #007889;border-radius:12px;padding:16px;text-align:center;margin:16px 0;">
            <p style="font-size:11px;color:#3B4E6E;margin:0 0 4px;">MÃ VÉ ĐIỆN TỬ CỦA BẠN</p>
            <p style="font-size:24px;font-weight:bold;letter-spacing:2px;color:#CA431C;margin:0;">${code}</p>
          </div>
          <p style="font-size:13px;line-height:1.6;margin:0;">
            <strong>Thời gian:</strong> ${eventDate}<br/>
            <strong>Địa điểm:</strong> ${eventLocation}
          </p>
        </div>
      `,
    };
  }

  if (type === 'order') {
    const orderCode = escapeHtml(payload.orderCode || 'TLHT-2026');
    const fullName = escapeHtml(payload.fullName || 'Quý độc giả');
    const phone = escapeHtml(payload.phone || '');
    const addressLine = escapeHtml(
      [payload.address, payload.district, payload.city].filter(Boolean).join(', ')
    );
    const itemsHtml = Array.isArray(payload.items)
      ? payload.items
          .map(
            (item) =>
              `<tr>
                <td style="padding:8px 0;border-bottom:1px solid #EFE5CC;">${escapeHtml(item.name)} × ${Number(item.quantity) || 1}</td>
                <td style="padding:8px 0;border-bottom:1px solid #EFE5CC;text-align:right;font-weight:bold;">${formatVND((Number(item.price) || 0) * (Number(item.quantity) || 1))}</td>
              </tr>`
          )
          .join('')
      : '';

    return {
      subject: `[Thạch Loan Hoa Tích] Xác nhận đơn đặt trước ${orderCode}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;background:#FAF5E6;border:1px solid #DFD2B4;border-radius:16px;padding:28px;color:#0F1D3A;">
          <p style="font-size:11px;font-weight:bold;letter-spacing:2px;color:#007889;margin:0 0 8px;">XÁC NHẬN ĐẶT TRƯỚC ẤN PHẨM</p>
          <h1 style="font-size:22px;color:#CA431C;margin:0 0 12px;">Cảm ơn ${fullName}!</h1>
          <p style="font-size:14px;line-height:1.6;margin:0 0 16px;">
            Đơn đặt trước của bạn đã được ghi nhận thành công.
          </p>
          <div style="background:#FFFFFF;border:1px solid #E5D8BC;border-radius:12px;padding:16px;margin:16px 0;">
            <p style="font-size:13px;margin:0 0 8px;"><strong>Mã đơn hàng:</strong> <span style="color:#CA431C;">${orderCode}</span></p>
            <p style="font-size:13px;margin:0;"><strong>Người nhận:</strong> ${fullName} (${phone})<br/><strong>Địa chỉ:</strong> ${addressLine}</p>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:13px;margin:16px 0;">
            ${itemsHtml}
            <tr>
              <td style="padding:12px 0 0;font-weight:bold;font-size:15px;">Tổng thanh toán</td>
              <td style="padding:12px 0 0;text-align:right;font-weight:bold;font-size:16px;color:#CA431C;">${formatVND(payload.finalTotal)}</td>
            </tr>
          </table>
        </div>
      `,
    };
  }

  // Default: newsletter
  return {
    subject: '[Thạch Loan Hoa Tích] Chào mừng bạn đến với Bản Tin Di Sản',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#FAF5E6;border:1px solid #DFD2B4;border-radius:16px;padding:28px;color:#0F1D3A;">
        <p style="font-size:11px;font-weight:bold;letter-spacing:2px;color:#007889;margin:0 0 8px;">BẢN TIN DI SẢN</p>
        <h1 style="font-size:22px;color:#CA431C;margin:0 0 12px;">Đăng ký thành công!</h1>
        <p style="font-size:14px;line-height:1.6;margin:0;">
          Cảm ơn bạn đã quan tâm đến dự án <strong>Thạch Loan Hoa Tích</strong>. Chúng tôi sẽ gửi thông báo sớm nhất về triển lãm tương tác AR và ngày phát hành chính thức.
        </p>
      </div>
    `,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { type = 'newsletter', email, ...payload } = req.body || {};
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return res.status(400).json({ ok: false, error: 'Email không hợp lệ' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      skipped: true,
      error: 'RESEND_API_KEY chưa được cấu hình trên môi trường',
    });
  }

  const fromAddress =
    process.env.EMAIL_FROM || 'Thạch Loan Hoa Tích <onboarding@resend.dev>';
  const { subject, html } = buildEmailContent(type, payload);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [trimmedEmail],
        subject,
        html,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data?.message || 'Gửi email thất bại',
      });
    }

    return res.status(200).json({ ok: true, id: data?.id || null });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err?.message || 'Lỗi kết nối dịch vụ email',
    });
  }
}
