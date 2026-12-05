update public.partners
set name = 'DKT East Africa'
where lower(trim(name)) = 'dkt international';

update public.partners
set description = regexp_replace(description, '(?i)DKT International', 'DKT East Africa', 'g')
where description ~* 'DKT International';

update public.products
set brand = 'DKT East Africa'
where lower(trim(brand)) = 'dkt international';

update public.products
set short_description = regexp_replace(short_description, '(?i)DKT International', 'DKT East Africa', 'g'),
details = regexp_replace(details, '(?i)DKT International', 'DKT East Africa', 'g'),
specifications = regexp_replace(specifications, '(?i)DKT International', 'DKT East Africa', 'g')
where short_description ~* 'DKT International'
   or details ~* 'DKT International'
   or specifications ~* 'DKT International';

update public.site_content
set value = regexp_replace(value, '(?i)DKT International', 'DKT East Africa', 'g')
where value ~* 'DKT International';
