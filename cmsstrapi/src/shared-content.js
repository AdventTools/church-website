'use strict';

const { isEqual } = require('lodash');

// Ce e comun tuturor limbilor (ora programului, data evenimentului, linkuri, poze) trebuie să fie
// identic peste tot, iar româna (limba implicită) e cea de referință. Strapi copiază singur aceste
// câmpuri la salvare și la publicare, dar numai pe cele care tocmai s-au schimbat și numai în
// versiunea lui curentă: o diferență rămasă de dinainte nu se mai repară, iar ascunderea sau
// ștergerea românei lasă engleza pe site. Aici sunt acoperite amândouă.

const i18n = (strapi, name) => strapi.plugin('i18n').service(name);

const localizedTypes = (strapi) =>
  Object.values(strapi.contentTypes).filter((ct) => ct.uid.startsWith('api::') && i18n(strapi, 'content-types').isLocalizedContentType(ct));

const sharedFields = (contentType) =>
  Object.entries(contentType.attributes)
    .filter(([, a]) => a.type !== 'relation' && a.pluginOptions?.i18n?.localized === false)
    .map(([name]) => name);

// Fișierele se compară după id; restul valorilor, așa cum sunt.
function comparable(value) {
  if (Array.isArray(value)) return value.map((v) => v?.id ?? v);
  return value && typeof value === 'object' && 'id' in value ? value.id : (value ?? null);
}

// La pornire: orice câmp comun care diferă de română se aliniază după ea.
async function alignSharedFields(strapi) {
  const defaultLocale = await i18n(strapi, 'locales').getDefaultLocale();
  for (const contentType of localizedTypes(strapi)) {
    const { uid } = contentType;
    const fields = sharedFields(contentType);
    if (!fields.length) continue;

    const populate = i18n(strapi, 'content-types').getNestedPopulateOfNonLocalizedAttributes(uid);
    const rows = await strapi.db.query(uid).findMany({ populate });
    const sameVersion = (a, b) => a.documentId === b.documentId && Boolean(a.publishedAt) === Boolean(b.publishedAt);

    for (const source of rows.filter((r) => r.locale === defaultLocale)) {
      const others = rows.filter((r) => r.locale !== defaultLocale && sameVersion(r, source));
      const different = fields.filter((f) => others.some((o) => !isEqual(comparable(o[f]), comparable(source[f]))));
      if (!different.length) continue;
      await i18n(strapi, 'localizations').syncNonLocalizedAttributes(source, contentType, different);
      strapi.log.info(`Câmpuri comune aliniate după română: ${uid} ${source.documentId} (${different.join(', ')}).`);
    }
  }
}

// Româna ascunsă sau ștearsă → dispar de pe site și celelalte limbi. Traducerile rămân ciorne;
// doar tipurile fără ciornă se șterg cu totul, altfel ar rămâne afișate.
function hideOtherLocalesWithDefault(strapi) {
  strapi.documents.use(async (context, next) => {
    const result = await next();
    const { action, contentType, uid, params } = context;
    if (!['unpublish', 'delete'].includes(action) || !uid.startsWith('api::')) return result;
    if (!i18n(strapi, 'content-types').isLocalizedContentType(contentType)) return result;

    const defaultLocale = await i18n(strapi, 'locales').getDefaultLocale();
    if ((params.locale || defaultLocale) !== defaultLocale) return result;

    const { documentId } = params;
    if (contentType.options?.draftAndPublish) await strapi.documents(uid).unpublish({ documentId, locale: '*' });
    else if (action === 'delete') await strapi.documents(uid).delete({ documentId, locale: '*' });
    return result;
  });
}

module.exports = { alignSharedFields, hideOtherLocalesWithDefault };
