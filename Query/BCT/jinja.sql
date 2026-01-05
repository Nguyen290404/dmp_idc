-- --   {% if filter_values('doanh_nghiep') and filter_values('doanh_nghiep')[0] != 'Cả nước' %}
-- --     AND g.name = '{{ filter_values('tinh')[0] }}'
-- --   {% endif %}




-- --  WHERE 1=1 --điều kiện luôn đúng 
-- --     {% if filter_values('prd_id') %}
-- --       AND LEFT(prd_id::text, 4)::numeric >= '{{ filter_values('prd_id')[0] }}'::numeric
-- --       AND LEFT(prd_id::text, 4)::numeric <= EXTRACT(YEAR FROM CURRENT_DATE)
-- --     {% endif %}
  
-- --   {% if filter_values('doanh_nghiep') and filter_values('doanh_nghiep')[0] != 'Cả nước' %}
-- --     AND g.name = '{{ filter_values('tinh')[0] }}'
-- --   {% endif %}


-- -- -- 

-- --     WHERE LEFT(prd_id::TEXT, 4)::INT = 
-- --       {% if filter_values('prd_year') %}
-- --         {{ (filter_values('prd_year')[0] | int) }}
-- --       {% else %}
-- --         2025
-- --       {% endif %}
-- --     AND ind_code = 'CT2'
-- --       {% if filter_values('ky_bao_cao') %}
-- --           {% if filter_values('ky_bao_cao')[0] == 'Báo cáo năm' %}
-- --               AND time_type = 4
-- --           {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo 6 tháng đầu năm' %}
-- --               AND time_type = 5 AND SUBSTRING(prd_id::TEXT, 5, 2)::INT = 1
-- --           {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo 6 tháng cuối năm' %}
-- --               AND time_type = 5 AND SUBSTRING(prd_id::TEXT, 5, 2)::INT = 7
-- --           {% endif %}
-- --       {% endif %}
-- --     GROUP BY LEFT(prd_id::TEXT, 4), parent_row_id


-- -- -- lọc điều kiện năm và tháng
-- -- WHERE  
-- --     1=1
-- --   {% if filter_values('kieu_ky_bao_cao') %}
-- --     {% if filter_values('kieu_ky_bao_cao')[0] == 'Báo cáo năm' %}
-- --       AND time_type = 4
-- --     {% elif filter_values('kieu_ky_bao_cao')[0] == 'Báo cáo 6 tháng đầu năm' %}
-- --       AND time_type = 5
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 1
-- --     {% elif filter_values('kieu_ky_bao_cao')[0] == 'Báo cáo 6 tháng cuối năm' %}
-- --       AND time_type = 5
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 7
-- --     {% endif %}
-- --   {% endif %}

-- --   GROUP BY...



-- -- jinja lọc tháng năm và quý

-- -- WHERE  1=1
-- --   {% if filter_values('ky_bao_cao') %}
-- --     {% if filter_values('ky_bao_cao')[0] == 'Cả năm' %}
-- --       AND time_type = 4
-- --     {% elif filter_values('ky_bao_cao')[0] == 'Quý I' %}
-- --       AND time_type = 3
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 1
-- --     {% elif filter_values('ky_bao_cao')[0] == 'Quý II' %}
-- --       AND time_type = 3
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 4
-- --     {% elif filter_values('ky_bao_cao')[0] == 'Quý III' %}
-- --       AND time_type = 3
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 7
-- --     {% elif filter_values('ky_bao_cao')[0] == 'Quý IV' %}
-- --       AND time_type = 3
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 10
-- --     {% elif filter_values('ky_bao_cao')[0] == '6 tháng đầu năm' %}
-- --       AND time_type = 5
-- --       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 1
-- --     {% endif %}
-- --   {% endif %}
-- --   AND ind_code = 'CT1'
-- -- GROUP BY nam



-- -- lấy theo row_id
-- --  WHERE parent_row_id IN (
-- --              SELECT DISTINCT row_id FROM public."chung_loai_so_luong_vat_lieu_no_cong_nghiep_da_san_xuat_9517696"
-- --                WHERE ind_code = 'CT4'
-- --          ) 
-- --         AND 
-- --         {% if filter_values('doanh_nghiep') and filter_values('doanh_nghiep')[0] != 'Tất cả' %}
-- --                 s.org_name = '{{ filter_values('doanh_nghiep')[0] }}'
-- --             {% else %}
-- --                 1=1
-- --       --   {% endif %}



-- -- lọc năm, quý và 12 tháng 

-- -- WHERE LEFT(prd_id::TEXT, 4)::INT = 
-- --       {% if filter_values('prd_year') %}
-- --           {{ filter_values('prd_year')[0] }}::INT
-- --       {% else %}
-- --           (EXTRACT(YEAR FROM CURRENT_DATE))::INT
-- --       {% endif %}

-- -- {% if filter_values('ky_bao_cao') %}
-- --   {% if filter_values('ky_bao_cao')[0] == 'Cả năm' %}
-- --       AND time_type = 4

-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 1' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 1
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 2' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 2
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 3' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 3
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 4' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 4
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 5' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 5
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 6' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 6
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 7' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 7
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 8' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 8
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 9' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 9
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 10' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 10
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 11' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 11
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo tháng 12' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 12
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Quý I' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC IN (1,2,3)
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Quý II' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC IN (4,5,6)
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Quý III' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC IN (7,8,9)
-- --   {% elif filter_values('ky_bao_cao')[0] == 'Quý IV' %}
-- --       AND time_type = 2 AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC IN (10,11,12)

-- --   {% endif %}
-- -- {% else %}
-- --   AND time_type = 4
-- -- {% endif %}







-- WITH base AS (
--   SELECT 
--     LEFT(prd_id::text, 4)::INT AS nam,
--     SUBSTRING(prd_id::TEXT, 5, 2)::INT AS ky,
--     time_type,
--     SUM(tt1_tt4::NUMERIC) AS ton,
--     SUM(tt2_tt6::NUMERIC) AS mua,
--     SUM(tt3_tt8::NUMERIC) AS ban
--   FROM public.tinh_hinh_phan_phoi_san_pham_thuoc_la_9545791 a
--   LEFT JOIN public.sys_organization s ON a.org_id = s.id
--   WHERE ind_code = 'CT1'
--   {% if filter_values('ky_bao_cao') %}
--     {% if filter_values('ky_bao_cao')[0] == 'Báo cáo năm' %}
--       AND time_type = 4
--     {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo 6 tháng đầu năm' %}
--       AND time_type = 5
--       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 1
--     {% elif filter_values('ky_bao_cao')[0] == 'Báo cáo 6 tháng cuối năm' %}
--       AND time_type = 5
--       AND SUBSTRING(prd_id::TEXT, 5, 2)::NUMERIC = 7
--     {% endif %}
--   {% endif %}
--   GROUP BY 1, 2, 3
-- )

-- SELECT
--   a.ton,
--   a.mua,
--   a.ban,
--   ROUND((a.ton * 100 / NULLIF(b.ton, 0)) - 100, 2) AS ty_le_ton,
--   ROUND((a.mua * 100 / NULLIF(b.mua, 0)) - 100, 2) AS ty_le_mua,
--   ROUND((a.ban * 100 / NULLIF(b.ban, 0)) - 100, 2) AS ty_le_ban,
--   a.nam,
--   a.ky,
--   a.time_type
-- FROM base a
-- LEFT JOIN base b ON b.nam = a.nam-1 AND b.ky = a.ky AND b.time_type = a.time_type
-- WHERE 1=1
--   {% if filter_values('prd_id') %}
--     AND a.nam = LEFT('{{ filter_values('prd_id')[0] }}'::TEXT, 4)::NUMERIC
--   {% endif %}









-- -- thêm cột ky_bao_cao


--     {% if filter_values('kieu_ky_bao_cao') %}
--     '{{ filter_values('kieu_ky_bao_cao')[0] }}' as ky_bao_cao,
--     {% else  %}
--     'Báo cáo năm' as ky_bao_cao,
--     {% endif %}


