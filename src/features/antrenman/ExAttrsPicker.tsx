// V46 · Hareket özellikleri seçici: yük tipi (ağırlık seçici), tür ve ölçüm. Özel hareket eklerken ve hareket penceresinde.
import React from 'react';
import { byLang, t } from '../../i18n';
import { LOAD_TYPES, MEASURES, MOVE_TYPES, type ExAttrs, type ExAttrsPatch } from '../../lib/data/exattrs';

export const LOAD_LABEL = byLang('exload', {
  tr: { bar: 'Plakalı bar', stack: 'Makine / kablo', free: 'Dambıl / kettlebell', bw: 'Vücut ağırlığı + kg', none: 'Düz kilo' },
  en: { bar: 'Plate-loaded bar', stack: 'Machine / cable', free: 'Dumbbell / kettlebell', bw: 'Bodyweight + kg', none: 'Plain weight' },
});
export const LOAD_HINT = byLang('exloadh', {
  tr: { bar: 'Barbell, Smith, EZ, trap bar: barın iki yanında plakalar', stack: 'Pimli ağırlık kulesi', free: 'Tek el kilosu', bw: 'Vücut ağırlığıyla başlar, üstüne kilo eklenir', none: 'Sadece kilo sayısı' },
  en: { bar: 'Barbell, Smith, EZ, trap bar: plates on both sides', stack: 'Pin-loaded weight stack', free: 'Weight per hand', bw: 'Starts at bodyweight, add kg on top', none: 'Just a number' },
});
const TYPE_LABEL = byLang('extype', {
  tr: { kuvvet: 'Klasik', izometrik: 'İzometrik', plyo: 'Pliometrik' },
  en: { kuvvet: 'Dynamic', izometrik: 'Isometric', plyo: 'Plyometric' },
});

type Props = {
  value: ExAttrs;
  onChange: (patch: ExAttrsPatch) => void;
  /** Tür yalnız özel harekette seçilir */
  canType: boolean;
  chip?: string;
  idp?: string;
};

export function ExAttrsPicker({ value, onChange, canType, chip = 'fchip sm', idp = 'exa' }: Props) {
  const measureLabel = (m: string) => (m === 'sure' ? t('Süre') : value.type === 'plyo' ? t('Temas') : t('Tekrar'));
  return (
    <div className="exattrs">
      <span className="st-k exattrs-k">{t('Ağırlık seçici')}</span>
      <div className="exattrs-row" role="radiogroup" aria-label={t('Ağırlık seçici')}>
        {LOAD_TYPES.map((l) => (
          <button key={l} type="button" id={idp + '-load-' + l} role="radio" aria-checked={value.load === l} className={chip + (value.load === l ? ' on' : '')} onClick={() => onChange({ load: l })}>
            {LOAD_LABEL[l]}
          </button>
        ))}
      </div>
      <p className="exattrs-hint">{LOAD_HINT[value.load]}</p>
      {canType ? (
        <React.Fragment>
          <span className="st-k exattrs-k">{t('Tür')}</span>
          <div className="exattrs-row" role="radiogroup" aria-label={t('Tür')}>
            {MOVE_TYPES.map((k) => (
              <button key={k} type="button" id={idp + '-type-' + k} role="radio" aria-checked={value.type === k} className={chip + (value.type === k ? ' on' : '')} onClick={() => onChange(k === 'izometrik' || k === 'plyo' ? { type: k, measure: 'sure' } : { type: k })}>
                {TYPE_LABEL[k]}
              </button>
            ))}
          </div>
        </React.Fragment>
      ) : null}
      <span className="st-k exattrs-k">{t('Ölçüm')}</span>
      <div className="exattrs-row" role="radiogroup" aria-label={t('Ölçüm')}>
        {MEASURES.map((m) => {
          const fixed = value.type === 'izometrik' && m === 'tekrar';
          return (
            <button key={m} type="button" id={idp + '-measure-' + m} role="radio" aria-checked={value.measure === m} disabled={fixed} className={chip + (value.measure === m ? ' on' : '')} onClick={() => onChange({ measure: m })}>
              {measureLabel(m)}
            </button>
          );
        })}
      </div>
      {value.measure === 'sure' && value.type === 'plyo' ? <p className="exattrs-hint">{t('Süreli sette temas hareketin ritminden tahmin edilip yorgunluğa girer (pogo ≈ 2,5/sn, tek tek sıçrama ≈ 0,3/sn).')}</p> : null}
    </div>
  );
}
