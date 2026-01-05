WITH base AS (
  SELECT * 
  FROM public."cac_dia_phuong_noi_doanh_nghiep_co_tru_so_chinh_chi_9516366"
)

SELECT 
  COUNT(DISTINCT a.ind_name) AS nam_bao_cao,
  ROUND(
    (COUNT(DISTINCT a.ind_name)::NUMERIC / NULLIF(COUNT(DISTINCT b.ind_name)::NUMERIC, 0) * 100) - 100,
    2
  ) AS nam_truoc,
  LEFT(a.prd_id::text, 4)::NUMERIC AS prd
FROM base a
LEFT JOIN base b 
  ON LEFT(b.prd_id::text, 4)::NUMERIC = LEFT(a.prd_id::text, 4)::NUMERIC - 1
WHERE 1 = 1
  {% if filter_values('kieu_ky_bao_cao') %}
    {% if filter_values('kieu_ky_bao_cao')[0] == 'Báo cáo năm' %}
      AND a.time_type = 4
    {% elif filter_values('kieu_ky_bao_cao')[0] == 'Báo cáo 6 tháng đầu năm' %}
      AND a.time_type = 5
    {% endif %}
  {% endif %}
  
  {% if filter_values('nam') %}
    AND LEFT(a.prd_id::text, 4)::NUMERIC = {{ filter_values('nam')[0] }}::NUMERIC
  {% endif %}

GROUP BY prd