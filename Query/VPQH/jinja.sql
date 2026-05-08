with base as (
  select
    case
      when kh::text ~ '^[0-9.-]+$' then kh::text
      else nullif(regexp_replace(kh::text, 'khoảng|trên|dưới', '', 'gi'), '')
    end as kh,
    case
      when th::text ~ '^[0-9.-]+$' then th::text
      else nullif(regexp_replace(th::text, 'khoảng|trên|dưới', '', 'gi'), '')
    end as th,
    danh_muc,
    ind_name,
    ind_unit,
    nam,
    level,
    stt
  from vhxh_chi_tieu_cu_the
  order by nam, ind_name
),
ky_truoc as (
  select
    danh_muc,
    ind_name,
    ind_unit,
    nam,
    level,
    th,
    kh,
    stt,
    lag(kh) over (partition by ind_name, stt order by nam) as kh_cung_ky,
    lag(th) over (partition by ind_name, stt order by nam) as th_cung_ky
  from base
)
select
  kt.nam,
  kt.ind_name,
  kt.stt,
  kt.danh_muc,
  kt.ind_unit,
  kt.kh_cung_ky,
  kt.th_cung_ky,
  kt.th,
  kt.kh
from ky_truoc kt
where kt.nam BETWEEN
  {% if filter_values('prd_id') %}
    '{{ filter_values('prd_id') | first }}'::int - 4 AND '{{ filter_values('prd_id') | first }}'::int
  {% else %}
    extract(year from current_date)::int - 4 AND extract(year from current_date)::int
  {% endif %}
{% if filter_values('stt') %}
  and kt.stt IN (
    {% for val in filter_values('stt') %}
      {{ val|int }}{% if not loop.last %}, {% endif %}
    {% endfor %}
  )
{% endif %}
order by kt.nam, kt.stt, kt.ind_name
