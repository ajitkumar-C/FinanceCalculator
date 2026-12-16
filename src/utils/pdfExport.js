/**
 * Branded Print & Financial Dossier PDF helper utility.
 * Injects a crisp print-only RupeeBuddy institutional header/footer with timestamp
 * and statutory disclaimer, then triggers native browser A4 PDF print.
 */

export function exportToPDF(calculatorName = '', resultSummary = '') {
  const reportTitle = calculatorName || document.title.split('|')[0].trim() || 'Financial Analysis Report';
  const generatedAt = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Ensure print-only branded dossier header exists in DOM
  let headerEl = document.getElementById('print-dossier-header');
  if (!headerEl) {
    headerEl = document.createElement('div');
    headerEl.id = 'print-dossier-header';
    headerEl.className = 'print-only-dossier-header';
    document.body.insertBefore(headerEl, document.body.firstChild);
  }

  headerEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #1e3a8a;padding-bottom:12px;margin-bottom:18px;">
      <div>
        <div style="font-size:18pt;font-weight:800;color:#1e3a8a;letter-spacing:-0.4px;">RupeeBuddy.in</div>
        <div style="font-size:9pt;color:#475569;text-transform:uppercase;letter-spacing:0.8px;margin-top:2px;">Indian Financial Intelligence & Wealth Dossier</div>
      </div>
      <div style="text-align:right;font-size:8.5pt;color:#475569;line-height:1.4;">
        <div><strong>Report:</strong> ${escapeHtml(reportTitle)}</div>
        <div><strong>Generated:</strong> ${escapeHtml(generatedAt)} IST</div>
        <div><strong>Source:</strong> ${escapeHtml(window.location.href)}</div>
      </div>
    </div>
    ${resultSummary ? `
      <div style="background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #1e3a8a;border-radius:6px;padding:10px 14px;margin-bottom:18px;font-size:9.5pt;line-height:1.5;color:#0f172a;white-space:pre-line;">
        <strong style="display:block;font-size:8.5pt;text-transform:uppercase;color:#1e3a8a;margin-bottom:4px;">Executive Summary</strong>
        ${escapeHtml(resultSummary)}
      </div>
    ` : ''}
  `;

  let footerEl = document.getElementById('print-dossier-footer');
  if (!footerEl) {
    footerEl = document.createElement('div');
    footerEl.id = 'print-dossier-footer';
    footerEl.className = 'print-only-dossier-footer';
    document.body.appendChild(footerEl);
  }

  footerEl.innerHTML = `
    <div style="margin-top:24px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:8pt;color:#64748b;line-height:1.45;">
      <strong>Disclaimer & Verification Standard:</strong> Computed strictly client-side on RupeeBuddy.in with 100% data privacy (zero server storage). Calculations follow published RBI, EPFO, RERA, and Income Tax Act (FY 2026-27) rules. Consult a Chartered Accountant (FCA/ACA) or SEBI-Registered Investment Advisor before committing capital.
    </div>
  `;

  window.print();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Share calculation result via Web Share API if supported.
 * If not, copies a share link to the clipboard.
 */
export function shareCalculation(calculatorName, textSummary) {
  const shareText = `Check out this calculation for ${calculatorName}:\n\n${textSummary}\n\nCalculate yours here:`;
  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: `${calculatorName} - Indian Financial Calculator`,
      text: shareText,
      url: shareUrl,
    })
    .catch((error) => console.log('Error sharing:', error));
  } else {
    // Fallback: Copy to clipboard
    const fullShareText = `${shareText} ${shareUrl}`;
    navigator.clipboard.writeText(fullShareText)
      .then(() => {
        alert("Calculation summary and link copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy text:", err);
      });
  }
}
