import { useState } from 'react';
import { Heart, Star, ExternalLink, Copy, Check, X } from 'lucide-react';
import { useLanguage } from '../context/language';
import { SUPPORT_LINKS } from '../data/content';

const SupportModal = ({ isOpen, onClose }) => {
  const { lang } = useLanguage();
  const [copiedKey, setCopiedKey] = useState(null);

  if (!isOpen) return null;

  const paymentLinks = [
    SUPPORT_LINKS.boosty && {
      key: 'boosty',
      label: 'Boosty',
      hint: lang === 'ru' ? 'Карты РФ · подписка или разово' : 'Recurring or one-time (RU cards)',
      href: SUPPORT_LINKS.boosty,
      accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15',
    },
    SUPPORT_LINKS.cloudtips && {
      key: 'cloudtips',
      label: 'CloudTips',
      hint: lang === 'ru' ? 'Быстрый перевод картой РФ' : 'Quick one-time tip (RU cards)',
      href: SUPPORT_LINKS.cloudtips,
      accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/15',
    },
    SUPPORT_LINKS.githubSponsors && {
      key: 'githubSponsors',
      label: 'GitHub Sponsors',
      hint: lang === 'ru' ? 'Официально через GitHub' : 'Native open-source sponsorship',
      href: SUPPORT_LINKS.githubSponsors,
      accent: 'text-pink-400 border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/15',
    },
    SUPPORT_LINKS.kofi && {
      key: 'kofi',
      label: 'Ko-fi',
      hint: lang === 'ru' ? 'Разовый донат ($3 / $5 / $10)' : 'One-time tip ($3 / $5 / $10)',
      href: SUPPORT_LINKS.kofi,
      accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/15',
    },
  ].filter(Boolean);

  const cryptoWallets = [
    SUPPORT_LINKS.tonWallet && {
      key: 'ton',
      label: 'TON',
      address: SUPPORT_LINKS.tonWallet,
    },
    SUPPORT_LINKS.usdtTrc20 && {
      key: 'usdt',
      label: 'USDT (TRC-20)',
      address: SUPPORT_LINKS.usdtTrc20,
    },
  ].filter(Boolean);

  const hasDirectPayments = paymentLinks.length > 0 || cryptoWallets.length > 0;

  const handleCopy = (key, value) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl relative my-8 overflow-hidden">
        <div className="bg-slate-950/90 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Heart className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white font-space-grotesk">
                {lang === 'ru' ? 'Поддержать VectorPath' : 'Support VectorPath'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {lang === 'ru' ? 'Курс и все 6 проектов бесплатны' : 'Free & open-source curriculum'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close support modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === 'ru'
              ? 'Все 15 уроков, подсказки, сертификат и 6 стартовых проектов остаются бесплатными. Если проект помог — вы можете поддержать его развитие.'
              : 'All 15 lessons, hints, certificate, and 6 starter projects stay free forever. If this helped you, consider supporting future updates.'}
          </p>

          {paymentLinks.length > 0 && (
            <div className="space-y-2">
              {paymentLinks.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${item.accent}`}
                >
                  <div>
                    <div className="text-sm font-bold text-white">{item.label}</div>
                    <div className="text-[11px] text-slate-300/80">{item.hint}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              ))}
            </div>
          )}

          {cryptoWallets.length > 0 && (
            <div className="space-y-2 pt-1">
              {cryptoWallets.map((wallet) => (
                <div
                  key={wallet.key}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {wallet.label}
                    </div>
                    <div className="text-xs font-mono text-slate-200 truncate">
                      {wallet.address}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(wallet.key, wallet.address)}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    {copiedKey === wallet.key ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>{lang === 'ru' ? 'Ок' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{lang === 'ru' ? 'Копировать' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {!hasDirectPayments && (
            <div className="px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 leading-relaxed">
              {lang === 'ru'
                ? 'Прямые платёжные ссылки пока не подключены. Лучшая поддержка прямо сейчас — звезда на GitHub и ссылка на курс друзьям.'
                : 'Direct tip links are not configured yet. The best way to support right now is a GitHub star or sharing the roadmap.'}
            </div>
          )}

          <a
            href={SUPPORT_LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-slate-100 text-xs sm:text-sm font-semibold transition-colors"
          >
            <Star className="w-4 h-4 text-amber-400" />
            <span>{lang === 'ru' ? 'Поставить звезду на GitHub' : 'Star on GitHub'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default SupportModal;
