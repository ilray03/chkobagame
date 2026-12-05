import React from 'react';
import { Translations } from '../i18n/translations';
import { PlayingCard, SuitIcon } from './PlayingCard';

interface RulesViewProps {
  t: Translations;
}

export const RulesView: React.FC<RulesViewProps> = ({ t }) => {
  return (
    <section className="page-section rules-section">
      <div className="section-hero">
        <span className="eyebrow-pill">40 Cards · Tunisian Rules</span>
        <h1>{t.rulesTitle}</h1>
        <p>{t.rulesSubtitle}</p>
      </div>

      <div className="rules-grid">
        <div className="rules-card">
          <h3>{t.suitsTitle}</h3>
          <div className="suits-showcase">
            <div className="suit-chip">
              <SuitIcon suit="dinari" size={32} />
              <span>Dinari</span>
            </div>
            <div className="suit-chip">
              <SuitIcon suit="kopa" size={32} />
              <span>Kopa</span>
            </div>
            <div className="suit-chip">
              <SuitIcon suit="spada" size={32} />
              <span>Spada</span>
            </div>
            <div className="suit-chip">
              <SuitIcon suit="bastoni" size={32} />
              <span>Bastoni</span>
            </div>
          </div>
          <p>{t.rulesDeckDesc}</p>
          <div className="rules-sample-cards">
            <PlayingCard card={{ id: 'dinari-7', suit: 'dinari', value: 7 }} size="sm" />
            <PlayingCard card={{ id: 'spada-1', suit: 'spada', value: 1 }} size="sm" />
            <PlayingCard card={{ id: 'kopa-10', suit: 'kopa', value: 10 }} size="sm" />
          </div>
        </div>

        <div className="rules-card">
          <h3>{t.scoringTitle}</h3>
          <ul className="rules-list">
            <li>{t.rulesPlayDesc}</li>
            <li>{t.rulesExactDesc}</li>
            <li>{t.rulesSumDesc}</li>
            <li>{t.rulesChkobaDesc}</li>
          </ul>
          <div className="scoring-pills">
            <span>🃏 {t.carta}: +1</span>
            <span>🪙 {t.dinari}: +1</span>
            <span>★ {t.hayya}: +1</span>
            <span>7️⃣ {t.bermila}: +1</span>
            <span>🔥 {t.chkobas}: +1 each</span>
          </div>
        </div>
      </div>
    </section>
  );
};
