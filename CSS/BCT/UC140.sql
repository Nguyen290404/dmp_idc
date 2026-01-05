WITH base_map AS (
    SELECT DISTINCT
        SPLIT_PART(ma_hc_tinh, '_', 2)::INT AS stt,
        ten_hc_tinh,
        TRIM(REPLACE(REPLACE(ten_hc_tinh, 'Tỉnh ', ''), 'Thành phố ', '')) AS city,
        ma_hc_tinh
    FROM public.viettel_map_new_dia_phuong_21
), raw_data AS (
    SELECT
        map.ma_hc_tinh,
        map.city,
        LEFT(prd_id::TEXT, 4)::INT AS prd_year,
        SUBSTRING(prd_id::TEXT, 5, 2)::INT AS prd_month,
        ind_name,
        tt1::NUMERIC,
        tt2::NUMERIC,
        tt3::NUMERIC
    FROM public."01_sct_bct_bao_cao_chi_so_san_xuat_cong_nghiep_1008445" a
    JOIN public."sys_organization" s ON s.id = a.org_id
    JOIN base_map AS map
    ON map.city = trim(replace(replace(replace(s.org_name, 'Sở Công Thương ', ''),'Tỉnh',''),'Thành phố','') )
    WHERE
    CASE
            WHEN '{{ filter_values('chi_tieu')[0] }}' = 'Toàn ngành công nghiệp' THEN ind_code = 'CT1'
            WHEN '{{ filter_values('chi_tieu')[0] }}' = 'Khai khoáng' THEN ind_code = 'CT2'
            WHEN '{{ filter_values('chi_tieu')[0] }}' = 'Công nghiệp chế biến chế tạo' THEN ind_code = 'CT3'
            WHEN '{{ filter_values('chi_tieu')[0] }}' = 'Sản xuất & Phân phối điện' THEN ind_code = 'CT4'
            WHEN '{{ filter_values('chi_tieu')[0] }}' = 'Nước & Rác thải' THEN ind_code = 'CT5'
            ELSE ind_code = 'CT1'
    END
    AND LEFT(prd_id::TEXT, 4)::INT = {% if filter_values('nam') %}
                                                '{{ filter_values('nam')[0] }}'::INT
                                            {% else %}
                                                2024
                                                -- EXTRACT(YEAR FROM CURRENT_DATE)::INT
                                        {% endif %}
    AND SUBSTRING(prd_id::TEXT, 5, 2)::INT = {% if filter_values('thang') %}
                                                        REPLACE('{{ filter_values('thang')[0] }}', 'Tháng ', '')::INT
                                                    {% else %}
                                                        REPLACE('Tháng 07', 'Tháng ', '')::INT
                                            {% endif %}
    AND {% if filter_values('hac') %}
                map.ma_hc_tinh = '{{ filter_values('hac')[0] }}'
            {% else %}
                1=1
        {% endif %}
)
SELECT
    {% if filter_values('hac') %}
            city,
        {% else %}
            'Cả nước' AS city,
    {% endif %}
    prd_year,
    ind_name,
    prd_month,
    ROUND(AVG(tt1), 2) AS so_thang_trc,
    ROUND(AVG(tt2), 2) AS so_cung_ky,
    ROUND(AVG(tt3), 2) AS so_luy_ke
FROM raw_data
GROUP BY 1,2,3,4


------HuyDX