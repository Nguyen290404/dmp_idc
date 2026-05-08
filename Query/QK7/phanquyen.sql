SELECT 
    b.org_name,
    assign_org,
    a.org_name as don_vi_nhap,
    a.org_id ,
    'Thực hiện Chỉ thị 05 "Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh"' as categories,
    SUM(thuc_hien) FILTER (WHERE ind_code IN ('TH01.9', 'TH01.12')) as buoi, 
    SUM(thuc_hien) FILTER (WHERE ind_code IN ('TH01.10', 'TH01.13')) as nguoi,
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
    time_type
FROM cuc_chinh_tri_cong_tac_tuyen_huan_8102253_view a
left join sys_organization  b on a.assign_org = b.id
where '{{ current_username() }}' IN ('admin_qk7','qk7.botulenh','qk7.tulenh','quankhu7.tulenh','cct.quantri1','cct.quantri','cct.thutruong','cct.troly','cct.trucban','cct.trucchihuy')
OR org_id IN (
    SELECT UNNEST(
        string_to_array(
            (SELECT granted_org_ids FROM sys_user WHERE user_name = '{{ current_username() }}'),
            ','
        )::int[]
    )
    UNION
    SELECT org_id FROM sys_user WHERE user_name = '{{ current_username() }}')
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
GROUP BY a.org_id, tuan, time_type, assign_org, a.org_name, b.org_name

UNION ALL 

SELECT 
     b.org_name,
    assign_org,
    a.org_name as don_vi_nhap,
    org_id,
    'Thực hiện Nghị quyết 847 về phát huy phẩm chất Bộ đội Cụ Hồ, kiên quyết chống chủ nghĩa cá nhân' as categories,
    SUM(thuc_hien) FILTER (WHERE ind_code IN ('TH01.17', 'TH01.20')) as buoi, 
    SUM(thuc_hien) FILTER (WHERE ind_code IN ('TH01.18', 'TH01.21')) as nguoi,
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
    time_type
FROM cuc_chinh_tri_cong_tac_tuyen_huan_8102253_view a 
left join sys_organization b on a.assign_org  = b.id
where '{{ current_username() }}' IN ('admin_qk7','qk7.botulenh','qk7.tulenh','quankhu7.tulenh','cct.quantri1','cct.quantri','cct.thutruong','cct.troly','cct.trucban','cct.trucchihuy')
OR org_id IN (
    SELECT UNNEST(
        string_to_array(
            (SELECT granted_org_ids FROM sys_user WHERE user_name = '{{ current_username() }}'),
            ','
        )::int[]
    )
    UNION
    SELECT org_id FROM sys_user WHERE user_name = '{{ current_username() }}')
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
GROUP BY tuan, assign_org, time_type, a.org_id, a.org_name, b.org_name