WITH base AS (
SELECT
'8102264'::text AS report_id,
a.rp_input_grant_id,
a.grant_type,
CASE WHEN a.grant_type = 2 THEN 480534
     ELSE a.org_id
END AS org_id,
a.prd_id,
a.time_type,
a.datarow_id,
a.row_id,
a.parent_row_id,
a.update_time,
a.update_user,
a.idxpath,
a.assign_org,
a.hash_id,
a.rn,
a.ind_name,
a.ind_code,
a.ind_unit,
to_char(date_trunc('week'::text, (to_date((a.prd_id)::text, 'YYYYMMDD'::text))::timestamp with time zone), 'DD/MM/YYYY'::text) AS tuan,
COALESCE((NULLIF(replace(a.tt4, '.'::text, ''::text), ''::text))::numeric, (0)::numeric) AS ke_hoach,
COALESCE((NULLIF(replace((a.tt5)::text, '.'::text, ''::text), ''::text))::numeric, (0)::numeric) AS thuc_hien,
SUM(COALESCE((NULLIF(replace((a.tt5)::text, '.'::text, ''::text), ''::text))::numeric, (0)::numeric)) OVER (PARTITION BY ("left"((a.prd_id)::text, 4)), a.org_id, a.ind_code ORDER BY a.prd_id) AS luy_ke_thuc_hien,
COALESCE(lag(COALESCE((NULLIF(replace((a.tt5)::text, '.'::text, ''::text), ''::text))::numeric, (0)::numeric)) OVER (PARTITION BY ("left"((a.prd_id)::text, 4)), a.org_id, a.ind_code ORDER BY a.prd_id), (0)::numeric) AS thuc_hien_ky_trc,
a.tt6 AS ghi_chu
FROM cong_tac_tuyen_huan_8102253 a 
),
final AS (
SELECT a.*, b.org_name, b.full_name, b.parent_id, b.org_type, b.org_index 
FROM base a
LEFT JOIN sys_organization b ON a.org_id = b.id
)

SELECT 
a.org_id,
a.org_name as don_vi_nhap, 
a.time_type,
a.assign_org, 
b.org_name,
a.grant_type,
'Thực hiện Chỉ thị 05 Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh' as ten,
{% if filter_values('kieu_ky_bao_cao')|length > 0 %}
    {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
    {% if ky == 'Báo cáo tháng' %}
        CONCAT('Tháng ', extract(MONTH from to_date(a.tuan, 'DD/MM/YYYY'))::text, '/', extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text) as date,
    {% elif ky == 'Báo cáo quý' %}
        CONCAT('Quý ', extract(QUARTER from to_date(a.tuan, 'DD/MM/YYYY'))::text, '/', extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text) as date,
    {% elif ky == 'Báo cáo năm' %}
        extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text as date,
    {% else %}
        a.tuan as date,
    {% endif %}
{% else %}  
    a.tuan as date,
{% endif %}
sum(a.thuc_hien) filter (where a.ind_code IN ('TH01.9', 'TH01.12')) as buoi,
sum(a.thuc_hien) filter (where a.ind_code IN ('TH01.10', 'TH01.13')) as nguoi
FROM final a 
LEFT JOIN sys_organization b ON a.assign_org = b.id
WHERE 
   '{{ current_username() }}' IN (
          'admin_qk7', 'qk7.botulenh', 'qk7.tulenh', 'quankhu7.tulenh',
          'cct.quantri1', 'cct.quantri', 'cct.thutruong', 'cct.troly',
          'cct.trucban', 'cct.trucchihuy'
      )
      OR a.org_id IN (
          SELECT UNNEST(
              STRING_TO_ARRAY(
                  (SELECT granted_org_ids FROM sys_user WHERE user_name = '{{ current_username() }}'),
                  ','
              )::INT[]
          )
          UNION
          SELECT org_id FROM sys_user WHERE user_name = '{{ current_username() }}'
      )
{% if filter_values('kieu_ky_bao_cao')|length > 0 %}
    {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
    {% if ky == 'Báo cáo tháng' %}
        AND a.time_type = 2
    {% elif ky == 'Báo cáo quý' %}
        AND a.time_type = 3
    {% elif ky == 'Báo cáo năm' %}
        AND a.time_type = 4
    {% else %}
        AND a.time_type = 7 
    {% endif %}
{% else %}
    AND a.time_type = 7
{% endif %}
GROUP BY a.org_id, a.org_name, a.time_type, a.assign_org, b.org_name, a.tuan, a.grant_type

UNION ALL 

SELECT 
a.org_id,
a.org_name as don_vi_nhap, 
a.time_type,
a.assign_org,
b.org_name,
a.grant_type,
'Thực hiện Nghị quyết 847 về phát huy phẩm chất Bộ đội Cụ Hồ, kiên quyết chống chủ nghĩa cá nhân' as ten,
{% if filter_values('kieu_ky_bao_cao')|length > 0 %}
    {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
    {% if ky == 'Báo cáo tháng' %}
        CONCAT('Tháng ', extract(MONTH from to_date(a.tuan, 'DD/MM/YYYY'))::text, '/', extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text) as date,
    {% elif ky == 'Báo cáo quý' %}
        CONCAT('Quý ', extract(QUARTER from to_date(a.tuan, 'DD/MM/YYYY'))::text, '/', extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text) as date,
    {% elif ky == 'Báo cáo năm' %}
        extract(YEAR from to_date(a.tuan, 'DD/MM/YYYY'))::text as date,
    {% else %}
        a.tuan as date,
    {% endif %}
{% else %}  
    a.tuan as date,
{% endif %}
sum(a.thuc_hien) filter (where a.ind_code IN ('TH01.17', 'TH01.20')) as buoi,
sum(a.thuc_hien) filter (where a.ind_code IN ('TH01.18', 'TH01.21')) as nguoi
FROM final a 
LEFT JOIN sys_organization b ON a.assign_org = b.id
WHERE  
    '{{ current_username() }}' IN (
          'admin_qk7', 'qk7.botulenh', 'qk7.tulenh', 'quankhu7.tulenh',
          'cct.quantri1', 'cct.quantri', 'cct.thutruong', 'cct.troly',
          'cct.trucban', 'cct.trucchihuy'
      )
      OR a.org_id IN (
          SELECT UNNEST(
              STRING_TO_ARRAY(
                  (SELECT granted_org_ids FROM sys_user WHERE user_name = '{{ current_username() }}'),
                  ','
              )::INT[]
          )
          UNION
          SELECT org_id FROM sys_user WHERE user_name = '{{ current_username() }}'
      )
{% if filter_values('kieu_ky_bao_cao')|length > 0 %}
    {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
    {% if ky == 'Báo cáo tháng' %}
        AND a.time_type = 2
    {% elif ky == 'Báo cáo quý' %}
        AND a.time_type = 3
    {% elif ky == 'Báo cáo năm' %}
        AND a.time_type = 4
    {% else %}
        AND a.time_type = 7 
    {% endif %}
{% else %}
    AND a.time_type = 7
{% endif %}
GROUP BY a.org_id, a.org_name, a.time_type, a.assign_org, b.org_name, a.tuan, a.grant_type
ORDER BY don_vi_nhap