with base as(
    select 
        stt,
        chi_tieu,
        don_vi,
        ma_so,
        nam,
        ky_du_lieu,
        gia_tri
        from ty_trong_ldnn_trong_tong_ldxh_3
        WHERE nam::INTEGER BETWEEN 
        {% if filter_values('nam') %}
            '{{ filter_values('nam') | first }}'::int - 4
        {% else %}
            extract(year from current_date)::int - 4
        {% endif %}
        AND
        {% if filter_values('nam') %}
            '{{ filter_values('nam') | first }}'::int
        {% else %}
            extract(year from current_date)::int
        {% endif %}
)
SELECT 
    b1.stt,
    b1.chi_tieu,
    b1.don_vi,
    b1.ma_so,
    b1.nam,
    trim(b1.ky_du_lieu) as ky_du_lieu,
    b1.gia_tri,
    b2.gia_tri AS gia_tri_ck
FROM ty_trong_ldnn_trong_tong_ldxh_3 b1
LEFT JOIN ty_trong_ldnn_trong_tong_ldxh_3 b2 
    ON b1.stt = b2.stt
   AND b1.chi_tieu = b2.chi_tieu 
   AND trim(b1.ky_du_lieu) = trim(b2.ky_du_lieu)
   AND b1.nam = b2.nam + 1