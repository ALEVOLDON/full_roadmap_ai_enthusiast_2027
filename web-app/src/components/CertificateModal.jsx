import { useState, useEffect, useRef } from 'react';
import { Award, Download, Check, Copy, Lock, X, ExternalLink, Heart } from 'lucide-react';
import { useLanguage } from '../context/language';
import { LIVE_DASHBOARD_URL } from '../data/content';

const CERT_NAME_KEY = 'ai_roadmap_2026_cert_name';
const DISPLAY_URL = 'alevoldon.github.io/full_roadmap_ai_enthusiast_2027';

function buildCertificateId(name, dateStr) {
  const seed = `${name.trim().toUpperCase()}|${dateStr}|VP2027`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
  return `VP-2027-${code}`;
}

function drawCertificate(canvas, { fullName, issueDate, certId, lang, totalLessons }) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 1600;
  const H = 1000;
  canvas.width = W;
  canvas.height = H;

  // Background
  ctx.fillStyle = '#070B14';
  ctx.fillRect(0, 0, W, H);

  // Subtle corner radial accents
  const g1 = ctx.createRadialGradient(220, 140, 20, 220, 140, 560);
  g1.addColorStop(0, 'rgba(167, 139, 250, 0.16)');
  g1.addColorStop(1, 'rgba(7, 11, 20, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(1380, 860, 20, 1380, 860, 600);
  g2.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
  g2.addColorStop(1, 'rgba(7, 11, 20, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Subtle grid lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 80; x < W; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 80; y < H; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Outer & inner borders
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  const borderGrad = ctx.createLinearGradient(64, 64, W - 64, H - 64);
  borderGrad.addColorStop(0, 'rgba(167, 139, 250, 0.55)');
  borderGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
  borderGrad.addColorStop(1, 'rgba(52, 211, 153, 0.55)');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 2;
  ctx.strokeRect(68, 68, W - 136, H - 136);

  // VectorPath geometric logo mark (top center)
  const logoSize = 56;
  const lx = W / 2 - 148;
  const ly = 132;
  ctx.fillStyle = '#0B1120';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(lx, ly, logoSize, logoSize, 13);
  ctx.fill();
  ctx.stroke();

  const pGrad = ctx.createLinearGradient(lx + 14, ly + 40, lx + 42, ly + 16);
  pGrad.addColorStop(0, '#A78BFA');
  pGrad.addColorStop(0.55, '#38BDF8');
  pGrad.addColorStop(1, '#34D399');
  ctx.strokeStyle = pGrad;
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(lx + 14, ly + 40);
  ctx.lineTo(lx + 27, ly + 27);
  ctx.lineTo(lx + 42, ly + 16);
  ctx.stroke();

  ctx.fillStyle = '#0B1120';
  ctx.strokeStyle = '#A78BFA';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lx + 14, ly + 40, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(lx + 27, ly + 27, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(lx + 42, ly + 16, 4.8, 0, Math.PI * 2);
  ctx.fill();

  // Brand wordmark
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 42px "Space Grotesk", Inter, system-ui, sans-serif';
  ctx.fillText('Vector', lx + 74, ly + 29);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 42px "Space Grotesk", Inter, system-ui, sans-serif';
  ctx.fillText('Path', lx + 206, ly + 29);

  // Eyebrow
  ctx.textAlign = 'center';
  ctx.fillStyle = '#38BDF8';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillText(
    lang === 'ru' ? 'СЕРТИФИКАТ О ПРОХОЖДЕНИИ КУРСА' : 'CERTIFICATE OF COMPLETION',
    W / 2,
    272
  );

  // Recipient label
  ctx.fillStyle = '#94A3B8';
  ctx.font = '400 24px Inter, system-ui, sans-serif';
  ctx.fillText(
    lang === 'ru' ? 'Настоящим подтверждается, что' : 'This certifies that',
    W / 2,
    350
  );

  // Recipient name
  const displayName = fullName.trim() || (lang === 'ru' ? 'Имя Фамилия' : 'Your Name');
  ctx.fillStyle = fullName.trim() ? '#F8FAFC' : '#475569';
  const nameSize = displayName.length > 26 ? 56 : displayName.length > 18 ? 68 : 78;
  ctx.font = `700 ${nameSize}px "Space Grotesk", Inter, system-ui, sans-serif`;
  ctx.fillText(displayName, W / 2, 444);

  // Accent divider line
  const lineGrad = ctx.createLinearGradient(W / 2 - 260, 505, W / 2 + 260, 505);
  lineGrad.addColorStop(0, 'rgba(167, 139, 250, 0)');
  lineGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.8)');
  lineGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 260, 505);
  ctx.lineTo(W / 2 + 260, 505);
  ctx.stroke();

  // Achievement text
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 26px Inter, system-ui, sans-serif';
  ctx.fillText(
    lang === 'ru'
      ? `успешно прошёл(а) все ${totalLessons} уроков программы VectorPath · AI Engineering Roadmap 2027`
      : `has successfully completed all ${totalLessons} lessons of VectorPath · AI Engineering Roadmap 2027`,
    W / 2,
    576
  );

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "Space Grotesk", Inter, system-ui, sans-serif';
  ctx.fillText(
    'Beginner  ·  Developer  ·  Monetization   |   Context Engineering · RAG · FastMCP · Evals',
    W / 2,
    628
  );

  // Footer metadata
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 770);
  ctx.lineTo(W - 140, 770);
  ctx.stroke();

  // Left: Date
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 15px Inter, system-ui, sans-serif';
  ctx.fillText(lang === 'ru' ? 'ДАТА ВЫДАЧИ' : 'ISSUED ON', 140, 814);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 22px "Space Grotesk", monospace';
  ctx.fillText(issueDate, 140, 850);

  // Center: Certificate ID
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 15px Inter, system-ui, sans-serif';
  ctx.fillText(lang === 'ru' ? 'ID СЕРТИФИКАТА' : 'CERTIFICATE ID', W / 2, 814);
  ctx.fillStyle = '#38BDF8';
  ctx.font = '600 22px "Space Grotesk", monospace';
  ctx.fillText(certId, W / 2, 850);

  // Right: Course URL
  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 15px Inter, system-ui, sans-serif';
  ctx.fillText(lang === 'ru' ? 'ПРОГРАММА КУРСА' : 'COURSE LINK', W - 140, 814);
  ctx.fillStyle = '#34D399';
  ctx.font = '600 19px "Space Grotesk", monospace';
  ctx.fillText(DISPLAY_URL, W - 140, 850);

  // Small honest footnote
  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = '400 14px Inter, system-ui, sans-serif';
  ctx.fillText(
    lang === 'ru'
      ? 'Открытый практический курс VectorPath · Бесплатный сертификат о самостоятельном прохождении'
      : 'VectorPath Open Practical Curriculum · Free self-paced completion certificate',
    W / 2,
    904
  );
}

const CertificateModal = ({ isOpen, onClose, onOpenSupport, completedSteps = 0, totalLessons = 15 }) => {
  const { lang } = useLanguage();
  const canvasRef = useRef(null);
  const [fullName, setFullName] = useState(() => {
    try {
      return localStorage.getItem(CERT_NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [copied, setCopied] = useState(false);

  const isUnlocked = totalLessons > 0 && completedSteps >= totalLessons;
  const issueDate = new Date().toISOString().slice(0, 10);
  const certId = buildCertificateId(fullName || 'PREVIEW', issueDate);
  const hasValidName = fullName.trim().length >= 2;
  const canDownload = isUnlocked && hasValidName;

  useEffect(() => {
    if (!isOpen) return;
    try {
      localStorage.setItem(CERT_NAME_KEY, fullName);
    } catch {
      // Ignore storage quota errors
    }
    drawCertificate(canvasRef.current, { fullName, issueDate, certId, lang, totalLessons });
  }, [isOpen, fullName, issueDate, certId, lang, totalLessons]);

  if (!isOpen) return null;

  const shareText = lang === 'ru'
    ? `Я прошёл(а) все ${totalLessons} уроков бесплатного курса VectorPath (AI Engineering Roadmap 2027) — Context Engineering, RAG, FastMCP, Evals и мультиагенты! Мой сертификат: ${certId}. Пройти курс можно здесь:`
    : `I completed all ${totalLessons} lessons of VectorPath (AI Engineering Roadmap 2027) — Context Engineering, RAG, FastMCP, Evals & multi-agents! Certificate ID: ${certId}. Start the free roadmap here:`;

  const encodedUrl = encodeURIComponent(LIVE_DASHBOARD_URL);
  const encodedText = encodeURIComponent(shareText);
  const telegramUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const handleDownload = () => {
    if (!canDownload || !canvasRef.current) return;
    const safeSlug = fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9а-яё]+/gi, '-')
      .replace(/^-+|-+$/g, '') || 'graduate';
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `vectorpath-certificate-${safeSlug}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(`${shareText} ${LIVE_DASHBOARD_URL}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full shadow-2xl relative my-8 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950/90 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-space-grotesk">
                {lang === 'ru' ? 'Бесплатный сертификат VectorPath' : 'Free VectorPath Certificate'}
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                {isUnlocked
                  ? (lang === 'ru' ? `Курс пройден (${completedSteps}/${totalLessons}) · ID ${certId}` : `Course completed (${completedSteps}/${totalLessons}) · ID ${certId}`)
                  : (lang === 'ru' ? `Предпросмотр · пройдено ${completedSteps}/${totalLessons} уроков` : `Preview · ${completedSteps}/${totalLessons} lessons completed`)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close certificate"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {!isUnlocked && (
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">
              <Lock className="w-4 h-4 shrink-0 text-amber-400" />
              <span>
                {lang === 'ru'
                  ? `Пройдите все ${totalLessons} уроков (осталось ${totalLessons - completedSteps}), чтобы разблокировать скачивание сертификата.`
                  : `Complete all ${totalLessons} lessons (${totalLessons - completedSteps} left) to unlock certificate download.`}
              </span>
            </div>
          )}

          <div>
            <label htmlFor="cert-full-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
              {lang === 'ru' ? 'Имя и фамилия для сертификата' : 'Full Name for Certificate'}
            </label>
            <input
              id="cert-full-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={lang === 'ru' ? 'Например: Алексей Иванов' : 'e.g. Alex Johnson'}
              maxLength={48}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-secondary focus:outline-none text-sm text-white placeholder-slate-500"
            />
          </div>

          {/* Live Canvas Preview */}
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={lang === 'ru' ? 'Предпросмотр сертификата VectorPath' : 'VectorPath Certificate Preview'}
            />
          </div>

          {/* Download + Share */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={!canDownload}
              onClick={handleDownload}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                canDownload
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:opacity-95 cursor-pointer'
                  : 'bg-slate-800 border border-slate-700 text-slate-500 cursor-not-allowed'
              }`}
            >
              {canDownload ? <Download className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span>{lang === 'ru' ? 'Скачать PNG' : 'Download PNG'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-slate-200 text-xs font-medium transition-colors"
              >
                <span>Telegram</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-slate-200 text-xs font-medium transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
              <a
                href={xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-slate-200 text-xs font-medium transition-colors"
              >
                <span>X / Twitter</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-secondary/30 bg-secondary/10 hover:bg-secondary/20 text-secondary text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? (lang === 'ru' ? 'Скопировано' : 'Copied')
                    : (lang === 'ru' ? 'Копировать пост' : 'Copy Post')}
                </span>
              </button>
            </div>
          </div>

          {onOpenSupport && (
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-center">
              <button
                type="button"
                onClick={onOpenSupport}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ru'
                    ? 'Понравился бесплатный курс? Поддержать проект'
                    : 'Enjoyed this free roadmap? Support the project'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
