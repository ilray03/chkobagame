import React from 'react';
import { Download, Monitor, Smartphone, FileCode, Apple, CheckCircle2, ExternalLink } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { soundEngine } from '../audio/soundEngine';

interface DownloadCenterProps {
  t: Translations;
  canInstallPwa: boolean;
  isStandalone: boolean;
  onInstallPwa: () => void;
}

const GITHUB_RELEASES_URL = 'https://github.com/ilray03/chkobagame/releases';

export const DownloadCenter: React.FC<DownloadCenterProps> = ({
  t,
  canInstallPwa,
  isStandalone,
  onInstallPwa,
}) => {
  return (
    <section className="page-section download-section">
      <div className="section-hero">
        <span className="eyebrow-pill">PC · Android · iPhone · Offline</span>
        <h1>{t.downloadHeroTitle}</h1>
        <p>{t.downloadHeroSub}</p>
      </div>

      <div className="download-grid">
        {/* 1. PWA Instant Install */}
        <article className="download-card download-card--featured">
          <div className="download-card-icon">
            <Download size={28} />
          </div>
          <h3>{t.pwaTitle}</h3>
          <p>{t.pwaDesc}</p>
          <div className="platform-tags">
            <span>Windows</span>
            <span>macOS</span>
            <span>Android</span>
            <span>iOS</span>
          </div>
          {isStandalone ? (
            <div className="installed-pill">
              <CheckCircle2 size={18} />
              <span>{t.pwaInstalled}</span>
            </div>
          ) : canInstallPwa ? (
            <button
              className="btn-gold"
              onClick={() => {
                soundEngine.play('chkoba');
                onInstallPwa();
              }}
            >
              <Download size={18} />
              <span>{t.installPwaBtn}</span>
            </button>
          ) : (
            <div className="pwa-browser-hint">
              <span>Chrome / Edge: ⊕ Install icon in address bar · Mobile: Browser Menu → Install App</span>
            </div>
          )}
        </article>

        {/* 2. Portable Single-File Offline HTML */}
        <article className="download-card">
          <div className="download-card-icon">
            <FileCode size={28} />
          </div>
          <h3>{t.portableTitle}</h3>
          <p>{t.portableDesc}</p>
          <div className="platform-tags">
            <span>100% Offline</span>
            <span>PC & Phone</span>
          </div>
          <a
            href="./downloads/Chkoba-Offline.html"
            download="Chkoba-Cafe-Offline.html"
            className="btn-primary"
            onClick={() => soundEngine.play('capture')}
          >
            <Download size={18} />
            <span>{t.downloadPortableBtn}</span>
          </a>
        </article>

        {/* 3. Windows PC (.exe) */}
        <article className="download-card">
          <div className="download-card-icon">
            <Monitor size={28} />
          </div>
          <h3>{t.windowsTitle}</h3>
          <p>{t.windowsDesc}</p>
          <div className="platform-tags">
            <span>Windows 10/11</span>
            <span>Electron .exe</span>
          </div>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            onClick={() => soundEngine.play('click')}
          >
            <ExternalLink size={18} />
            <span>{t.downloadExeBtn}</span>
          </a>
        </article>

        {/* 4. Android Mobile (.apk) */}
        <article className="download-card">
          <div className="download-card-icon">
            <Smartphone size={28} />
          </div>
          <h3>{t.androidTitle}</h3>
          <p>{t.androidDesc}</p>
          <div className="platform-tags">
            <span>Android 8+</span>
            <span>Capacitor .apk</span>
          </div>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            onClick={() => soundEngine.play('click')}
          >
            <ExternalLink size={18} />
            <span>{t.downloadApkBtn}</span>
          </a>
        </article>
      </div>

      {/* iOS Safari Installation Guide */}
      <div className="ios-guide-box">
        <div className="ios-guide-title">
          <Apple size={24} />
          <h3>{t.iosGuideTitle}</h3>
        </div>
        <ol className="ios-steps-list">
          {t.iosGuideSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
};
