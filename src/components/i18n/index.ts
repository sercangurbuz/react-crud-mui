import { initReactI18next } from 'react-i18next';

import { createInstance, i18n } from 'i18next';
import { z } from 'zod';
import { makeZodI18nMap } from 'zod-i18n-map';

import 'dayjs/locale/tr';
import 'dayjs/locale/en';
import 'numeral/locales/tr';
import 'numeral/locales/en-gb';

import dayjs from 'dayjs';
import numeral from 'numeral';

import translation_en from './resources/en.json';
import translation_tr from './resources/tr.json';
import zod_translation_en from './resources/zod/en.json';
import zod_translation_tr from './resources/zod/tr.json';

const i18nInstance: i18n = createInstance({
  fallbackLng: 'tr',
  resources: {
    tr: {
      coreui: translation_tr,
      zod: zod_translation_tr,
    },
    en: {
      coreui: translation_en,
      zod: zod_translation_en,
    },
  },
}).use(initReactI18next);

void i18nInstance.init();

z.config({ customError: makeZodI18nMap({ t: i18nInstance.t }) });

numeral.locale(i18nInstance.language);
dayjs.locale(i18nInstance.language);

i18nInstance.on('languageChanged', (lng) => {
  numeral.locale(lng);
  dayjs.locale(lng);
});

export default i18nInstance;
