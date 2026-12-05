update public.partners
set name = 'DKT International'
where lower(trim(name)) = 'dkt international'
   or lower(regexp_replace(trim(name), '[[:space:]-]+', '', 'g')) = 'dkteastafrica';

update public.partners
set description = regexp_replace(
  description,
  '(?i)DKT[[:space:]-]*East[[:space:]-]*Africa',
  'DKT International',
  'g'
)
where description ~* 'DKT[[:space:]-]*East[[:space:]-]*Africa';

update public.site_content
set value = regexp_replace(
  value,
  '(?i)DKT[[:space:]-]*East[[:space:]-]*Africa',
  'DKT International',
  'g'
)
where value ~* 'DKT[[:space:]-]*East[[:space:]-]*Africa';
