with base as( 
    select 
    '8102260'::text as report_id,
    a.rp_input_grant_id,
    c.grant_type,
    case when c.grant_type = 2 then 480534 else a.org_id end as org_id,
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
    concat("right"((a.prd_id)::text, 2), '/', "substring"((a.prd_id)::text, 5, 2), '/', "left"((a.prd_id)::text, 4)) AS tuan,
    COALESCE((NULLIF(replace(a.tt5, '.'::text, ''::text), ''::text))::numeric, (0)::numeric) AS thuc_hien,
a.tt6 AS ghi_chu,
sum(COALESCE((NULLIF(replace(a.tt5, '.'::text, ''::text), ''::text))::numeric, (0)::numeric)) 
    OVER (PARTITION BY ("left"((a.prd_id)::text, 4)), a.org_id, a.ind_code ORDER BY a.prd_id) AS luy_ke_thuc_hien,
COALESCE(lag(COALESCE((NULLIF(replace(a.tt5, '.'::text, ''::text), ''::text))::numeric, (0)::numeric)) 
    OVER (PARTITION BY ("left"((a.prd_id)::text, 4)), a.org_id, a.ind_code ORDER BY a.prd_id), (0)::numeric) AS thuc_hien_ky_trc
    from cong_tac_can_bo_8102260 a 
    left join rp_input_grant c on a.rp_input_grant_id = c.id
), 
prev as( 
    SELECT a.*, b.org_name, b.full_name, b.parent_id, b.org_type, b.org_index FROM base a
    LEFT JOIN sys_organization b ON a.org_id = b.id
)
SELECT * FROM 
(
    SELECT 
    {% if filter_values('kieu_ky_bao_cao')|length > 0 %}
        {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
        {% if ky == 'Báo cáo tháng' %}
             CONCAT(
                'Tháng ',
                extract(MONTH from to_date(tuan, 'DD/MM/YYYY')),
                '/',
                extract(YEAR from to_date(tuan, 'DD/MM/YYYY'))
                ) as date,
        {% elif ky == 'Báo cáo quý' %}
             CONCAT(
                'Quý ',
                extract(QUARTER from to_date(tuan, 'DD/MM/YYYY')),
                '/',
                extract(YEAR from to_date(tuan, 'DD/MM/YYYY'))
                ) as date,
        {% elif ky == 'Báo cáo năm' %}
                extract(YEAR from to_date(tuan, 'DD/MM/YYYY')) as date,
        {% else %}
            tuan as date,
        {% endif %}
    {% else %}
        tuan as date,
    {% endif %}
    time_type,
    assign_org,
    b.org_name,
    org_id,
    a.org_name as don_vi_nhap,
    trim(a.ind_name) as ind_name,
    sum(ke_hoach) as ke_hoach,
    sum(thuc_hien) as thuc_hien,
    sum(luy_ke_thuc_hien) as luy_ke_thuc_hien,
    sum(thuc_hien_thang_trc) as thuc_hien_thang_trc
    from prev a 
    LEFT JOIN sys_organization b on a.assign_org = b.id
    where 1=1 
    {% if filter_values('kieu_ky_bao_cao')|length > 0 %}
        {% set ky = filter_values('kieu_ky_bao_cao')[0] %}
        {% if ky == 'Báo cáo tháng' %}
            AND time_type = 2
        {% elif ky == 'Báo cáo quý' %}
            AND time_type = 3
        {% elif ky == 'Báo cáo năm' %}
            AND time_type = 4
        {% else %}
            AND time_type = 7
        {% endif %}
    {% else %}
        AND time_type = 7
    {% endif %}
    group by tuan, assign_org, time_type, ind_name, ind_unit, b.org_name, org_id, a.org_name
) b 
where '{{ current_username() }}' IN ('admin_qk7','qk7.botulenh','qk7.tulenh','quankhu7.tulenh','cct.quantri1','cct.quantri','cct.thutruong','cct.troly','cct.trucban','cct.trucchihuy')
OR org_id IN (
    SELECT UNNEST(
        string_to_array(
            (SELECT granted_org_ids FROM sys_user WHERE user_name = '{{ current_username() }}'),
            ','
        )::int[]
    )
    UNION
    SELECT org_id FROM sys_user WHERE user_name = '{{ current_username() }}'
)