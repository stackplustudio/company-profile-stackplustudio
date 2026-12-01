UPDATE "services_pricing"
SET "description" = 'UI/UX design for the screens, flows and deliverables listed in this package.', "updatedAt" = CURRENT_TIMESTAMP
WHERE "serviceType" = 'UI_UX_DESIGN'
  AND "description" = 'For solo creators or small teams launching their first site.';

UPDATE "services_pricing"
SET "description" = 'Logo design with the concepts, revisions and file formats listed in this package.', "updatedAt" = CURRENT_TIMESTAMP
WHERE "serviceType" = 'BRANDING' AND "category" = 'LOGO'
  AND "description" = 'For solo creators or small teams launching their first site.';

UPDATE "portfolios"
SET "summary" = regexp_replace("summary", ' \(about 170 characters\)$', ''), "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'stackplus-hris' AND "summary" LIKE '% (about 170 characters)';
