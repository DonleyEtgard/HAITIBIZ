import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePwaInstall } from '../hooks/usePwaInstall';

type BrowserKind = 'iosSafari' | 'iosOther' | 'androidChrome' | 'androidOther' | 'desktop';

const getBrowserKind = (): BrowserKind => {
  const ua = navigator.userAgent;
  const appleMobile = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (appleMobile) return /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua) ? 'iosSafari' : 'iosOther';
  if (/Android/i.test(ua)) return /Chrome/i.test(ua) && !/EdgA|OPR/i.test(ua) ? 'androidChrome' : 'androidOther';
  return 'desktop';
};

const InstallPWAButton = () => {
  const { t } = useTranslation();
  const { deferredPrompt, isInstalled, promptInstall } = usePwaInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const onClick = async () => {
    if (isInstalled) {
      setGuideOpen(true);
      return;
    }
    if (deferredPrompt) {
      try {
        await promptInstall();
      } catch {
        setGuideOpen(true);
      }
      return;
    }
    setGuideOpen(true);
  };

  const shareLink = async () => {
    const url = window.location.origin;
    const shareData = {
      title: 'HAITIBIZ',
      text: t('pwa.shareDescription'),
      url,
    };
    const share = navigator.share;
    const canShare = navigator.canShare;
    let shareSupported = Boolean(share);
    if (shareSupported && canShare) {
      try {
        shareSupported = canShare.call(navigator, shareData);
      } catch {
        shareSupported = false;
      }
    }
    if (share && shareSupported) {
      try {
        await share.call(navigator, shareData);
        setNotice(t('pwa.shareSuccess'));
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(url);
      setNotice(t('pwa.copySuccess'));
    } catch {
      setNotice(t('pwa.copyUnavailable'));
    }
  };

  const browserKind = getBrowserKind();

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className="hover:text-emerald-300 transition bg-transparent border-none p-0 text-inherit font-inherit cursor-pointer disabled:cursor-default"
        title={isInstalled ? t('pwa.installed') : t('pwa.installButton')}
      >
        {isInstalled ? t('pwa.installed') : t('pwa.installButton')}
      </button>

      {guideOpen && (
        <div className="pwa-dialog-backdrop" role="presentation" onClick={() => setGuideOpen(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            className="pwa-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="pwa-install-title">{t('pwa.title')}</h2>
            <p>{t(`pwa.instructions.${browserKind}`)}</p>
            {notice && <p className="pwa-notice" role="status" aria-live="polite">{notice}</p>}
            <div className="pwa-dialog-actions">
              <button type="button" className="pwa-secondary-button" onClick={shareLink}>{t('pwa.shareButton')}</button>
              <button type="button" className="pwa-primary-button" onClick={() => setGuideOpen(false)}>{t('pwa.close')}</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
};

export default InstallPWAButton;
