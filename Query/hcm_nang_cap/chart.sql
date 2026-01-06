 WITH base AS (
   SELECT
     'Xem chi tiết' AS button,
     s.phuong_xa,
     s.id,
     EXTRACT(YEAR FROM TO_DATE(a.prd_id::TEXT, 'YYYYMMDD')) AS nam,
     EXTRACT(MONTH FROM TO_DATE(a.prd_id::TEXT, 'YYYYMMDD')) AS thang,
     a.state_id
   FROM rp_input_grant a
   JOIN id_phuong s ON a.org_id = s.id
   WHERE a.report_id IN ('8363','8364','8365','8366','8367','8368','8369','8370','8377','8375','8374')
   AND a.state_id NOT IN ('11')
 ),
 trong_ky AS (
   SELECT
     phuong_xa,
     id,
     COUNT(*) AS tong_trong_ky,
     SUM(CASE WHEN state_id = '1' THEN 1 ELSE 0 END) AS chua_nhap_trong_ky,
     SUM(CASE WHEN state_id NOT IN ('1','4','11') THEN 1 ELSE 0 END) AS dang_thuc_hien_trong_ky,
     SUM(CASE WHEN state_id = '4' THEN 1 ELSE 0 END) AS hoan_thanh_trong_ky
   FROM base
   WHERE 1=1
     {% if filter_values('m') %}
       AND thang = {{ filter_values('m')[0] }}
     {% endif %}
     {% if filter_values('y') %}
       AND nam = {{ filter_values('y')[0] }}
     {% endif %}
   GROUP BY phuong_xa,id
 ),
 luy_ke AS (
   SELECT
     phuong_xa,
     id,
     COUNT(*) AS tong_luy_ke,
     SUM(CASE WHEN state_id = '1' THEN 1 ELSE 0 END) AS chua_nhap_luy_ke,
     SUM(CASE WHEN state_id NOT IN ('1','4','11') THEN 1 ELSE 0 END) AS dang_thuc_hien_luy_ke,
     SUM(CASE WHEN state_id = '4' THEN 1 ELSE 0 END) AS hoan_thanh_luy_ke
   FROM base
   WHERE 1=1
     {% if filter_values('m') %}
       AND thang = {{ filter_values('m')[0] }}
     {% endif %}
     {% if filter_values('y') %}
       AND nam = {{ filter_values('y')[0] }}
     {% endif %}
   GROUP BY phuong_xa, id
 )
 SELECT
   COALESCE(t.phuong_xa, l.phuong_xa) AS phuong_xa,
   COALESCE(t.id, l.id) AS id,
   'Xem chi tiết' AS button,
   COALESCE(t.tong_trong_ky, 0) AS tong_so_trong_ky,
   COALESCE(l.tong_luy_ke, 0) AS tong_so_luy_ke,
   COALESCE(t.chua_nhap_trong_ky, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(t.chua_nhap_trong_ky, 0) / NULLIF(COALESCE(t.tong_trong_ky, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS chua_nhap_trong_ky,
   COALESCE(l.chua_nhap_luy_ke, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(l.chua_nhap_luy_ke, 0) / NULLIF(COALESCE(l.tong_luy_ke, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS chua_nhap_luy_ke,
   COALESCE(t.dang_thuc_hien_trong_ky, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(t.dang_thuc_hien_trong_ky, 0) / NULLIF(COALESCE(t.tong_trong_ky, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS dang_thuc_hien_trong_ky,
   COALESCE(l.dang_thuc_hien_luy_ke, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(l.dang_thuc_hien_luy_ke, 0) / NULLIF(COALESCE(l.tong_luy_ke, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS dang_thuc_hien_luy_ke,
   COALESCE(t.hoan_thanh_trong_ky, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(t.hoan_thanh_trong_ky, 0) / NULLIF(COALESCE(t.tong_trong_ky, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS hoan_thanh_trong_ky,
   COALESCE(l.hoan_thanh_luy_ke, 0) || ' (' ||
   REGEXP_REPLACE(
     REPLACE(REPLACE(REPLACE(TO_CHAR(ROUND(100.0 * COALESCE(l.hoan_thanh_luy_ke, 0) / NULLIF(COALESCE(l.tong_luy_ke, 0), 0), 1), 
                 'FM999G999G999D00'), ',', 'X'), '.', ','), 'X', '.'), '^,', '0,')
    || '%)' AS hoan_thanh_luy_ke
 FROM trong_ky t
 FULL JOIN luy_ke l ON t.phuong_xa = l.phuong_xa
 ORDER BY phuong_xa