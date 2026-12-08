import { sanitizeText } from './cn';

function triggerSvgDownload(filename: string, svgMarkup: string) {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadMembershipCardSvg(params: {
  societyName: string;
  fullName: string;
  designation: string;
  department: string;
  membershipId: string;
  primaryDomain: string;
  status: string;
}) {
  const safe = {
    society: sanitizeText(params.societyName),
    name: sanitizeText(params.fullName),
    role: sanitizeText(params.designation),
    dept: sanitizeText(params.department),
    id: sanitizeText(params.membershipId),
    domain: sanitizeText(params.primaryDomain),
    status: sanitizeText(params.status),
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="480" viewBox="0 0 840 480">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="840" y2="480" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05060A"/>
      <stop offset="50%" stop-color="#0D1426"/>
      <stop offset="100%" stop-color="#080B16"/>
    </linearGradient>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#22D3EE"/>
    </linearGradient>
  </defs>
  <rect width="840" height="480" rx="28" fill="url(#bg)"/>
  <rect x="2" y="2" width="836" height="476" rx="26" fill="none" stroke="url(#acc)" stroke-opacity="0.45" stroke-width="2"/>
  <text x="48" y="64" fill="#22D3EE" font-family="monospace" font-size="14" letter-spacing="3">${safe.society.toUpperCase()} · DIGITAL ID (DEMO)</text>
  <rect x="650" y="38" width="142" height="34" rx="17" fill="#10B981" fill-opacity="0.18" stroke="#10B981" stroke-opacity="0.5"/>
  <text x="721" y="60" text-anchor="middle" fill="#6EE7B7" font-family="sans-serif" font-size="13" font-weight="600">${safe.status} · DEMO</text>
  <text x="48" y="156" fill="#22D3EE" font-family="monospace" font-size="15">${safe.role.toUpperCase()}</text>
  <text x="48" y="208" fill="#FFFFFF" font-family="sans-serif" font-size="38" font-weight="700">${safe.name}</text>
  <text x="48" y="244" fill="#94A3B8" font-family="sans-serif" font-size="18">${safe.dept}</text>
  <line x1="48" y1="304" x2="792" y2="304" stroke="#FFFFFF" stroke-opacity="0.12"/>
  <text x="48" y="346" fill="#94A3B8" font-family="monospace" font-size="13">MEMBERSHIP ID</text>
  <text x="48" y="376" fill="#FFFFFF" font-family="monospace" font-size="20" font-weight="700">${safe.id}</text>
  <text x="360" y="346" fill="#94A3B8" font-family="monospace" font-size="13">PRIMARY GUILD</text>
  <text x="360" y="376" fill="#22D3EE" font-family="sans-serif" font-size="20" font-weight="600">${safe.domain}</text>
  <text x="48" y="438" fill="#64748B" font-family="sans-serif" font-size="12">Frontend Prototype Preview — Official membership validation requires backend verification.</text>
</svg>`;

  triggerSvgDownload(`${safe.id}-membership-preview.svg`, svg);
}

export function downloadCertificateSvg(params: {
  certificateId: string;
  recipientName: string;
  title: string;
  eventOrProgram: string;
  issuingOrganization: string;
  issueDate: string;
  domain: string;
}) {
  const safe = {
    id: sanitizeText(params.certificateId),
    name: sanitizeText(params.recipientName),
    title: sanitizeText(params.title),
    program: sanitizeText(params.eventOrProgram),
    org: sanitizeText(params.issuingOrganization),
    date: sanitizeText(params.issueDate),
    domain: sanitizeText(params.domain),
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="620" viewBox="0 0 960 620">
  <defs>
    <linearGradient id="cbg" x1="0" y1="0" x2="960" y2="620" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05060A"/>
      <stop offset="100%" stop-color="#0D1426"/>
    </linearGradient>
    <linearGradient id="cacc" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="50%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
  </defs>
  <rect width="960" height="620" rx="28" fill="url(#cbg)"/>
  <rect x="20" y="20" width="920" height="580" rx="20" fill="none" stroke="url(#cacc)" stroke-opacity="0.45" stroke-width="2"/>
  <text x="480" y="96" text-anchor="middle" fill="#22D3EE" font-family="monospace" font-size="15" letter-spacing="4">${safe.org.toUpperCase()}</text>
  <text x="480" y="152" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="36" font-weight="700">CERTIFICATE OF ACHIEVEMENT</text>
  <text x="480" y="206" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="16">PROUDLY PRESENTED TO</text>
  <text x="480" y="268" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="44" font-weight="700">${safe.name}</text>
  <line x1="220" y1="292" x2="740" y2="292" stroke="url(#cacc)" stroke-opacity="0.45"/>
  <text x="480" y="346" text-anchor="middle" fill="#38BDF8" font-family="sans-serif" font-size="24" font-weight="600">${safe.title}</text>
  <text x="480" y="388" text-anchor="middle" fill="#CBD5E1" font-family="sans-serif" font-size="17">${safe.program} · ${safe.domain}</text>
  <text x="120" y="510" fill="#94A3B8" font-family="monospace" font-size="13">ISSUE DATE</text>
  <text x="120" y="538" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="600">${safe.date}</text>
  <text x="840" y="510" text-anchor="end" fill="#94A3B8" font-family="monospace" font-size="13">VERIFICATION ID</text>
  <text x="840" y="538" text-anchor="end" fill="#22D3EE" font-family="monospace" font-size="18" font-weight="700">${safe.id}</text>
</svg>`;

  triggerSvgDownload(`${safe.id}-certificate-preview.svg`, svg);
}
