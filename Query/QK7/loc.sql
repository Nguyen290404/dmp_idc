select case when don_vi_nhap = 'Cục Chính trị' then 0 else 1 end base, don_vi_nhap
from(
    select COALESCE( 
        case when '{{current_username()}}' in( 
            'admin_qk7',
        'cct_pth.thutruong', 'cct_pth.troly',
        'cct_ptc.thutruong', 'cct_ptc.troly',
        'cct_pcb.thutruong', 'cct_pcb.troly',
        'cct_pbvan.thutruong', 'cct_pbvan.troly',
        'cct_pdv.thutruong', 'cct_pdv.troly',
        'cct_pcs.thutruong', 'cct_pcs.troly',
        'cct_pctqc.thutruong', 'cct_pctqc.troly',
        'cct_pkhth.thutruong', 'cct_pkhth.troly'
        ) then 'Cục Chính trị'
        end, 
        (select org_name from sys_organization
        where id = (select org_id from sys_user where user_name = '{{current_username()}}')),
        (select org_name from sys_organization
        where id = (select (string_to_array(granted_org_ids, ','))[1]::int
        from sys_user where user_name = '{{current_username()}}'
        limit 1))
    ) don_vi_nhap

union all 

select org_name as don_vi_nhap
from ( select distinct org_name from sys_organization
where id in ( select org_id from sys_user
where user_name in (  'chckt_pct.thutruong', 'chckt_pct.troly', 'btm_pct.thutruong','btm_pct.troly',
            'btltphcm_pct.thutruong','btltphcm_pct.troly', 'bchqsdn_pct.thutruong','bchqsdn_pct.troly',
            'bchqsld_pct.thutruong','bchqsld_pct.troly', 'bchqstn_pct.thutruong','bchqstn_pct.troly',
            'sd5_pct.thutruong','sd5_pct.troly', 'sd302_pct.thutruong','sd302_pct.troly',
            'sd7_pct.thutruong','sd7_pct.troly', 'sd309_pct.thutruong','sd309_pct.troly',
            'ld23_pct.thutruong','ld23_pct.troly', 'ld25_pct.thutruong','ld25_pct.troly',
            'ld26_pct.thutruong','ld26_pct.troly', 'ld75_pct.thutruong','ld75_pct.troly',
            'ld77_pct.thutruong', 'tqsqk_pct.thutruong','tqsqk_pct.troly',
            'tbqgkv3_bct.thutruong','tbqgkv3_bct.troly', 'ctytaynam.thutruong','ctytaynam.troly',
            'ctydonghai.thutruong','ctydonghai.troly', 'dktqp778_pct.thutruong','dktqp778_pct.troly',
            'dktqpld_pct.thutruong','dktqpld_pct.troly', 'cct_bqk.thutruong', 'cct_bqk.troly', 
            'cct_btqk.thutruong', 'cct_btqk.troly', 'cct_dadd28.thutruong', 'cct_dadd28.troly', 
            'cct_dvcqk.thutruong', 'cct_dvcqk.troly', 'cct_dk70.thutruong', 'cct_dk70.troly',
            'cct_pbvan.thutruong', 'cct_pbvan.troly', 'cct_pcb.thutruong', 'cct_pcb.troly', 
            'cct_pcs.thutruong', 'cct_pcs.troly', 'cct_pctqc.thutruong', 'cct_pctqc.troly',
            'cct_pdv.thutruong', 'cct_pdv.troly', 'cct_pkhth.thutruong', 'cct_pkhth.troly',
            'cct_ptc.thutruong', 'cct_ptc.troly', 'cct_pth.thutruong', 'cct_pth.troly', 
            'cct.troly', 'cct_ubktduqk7.thutruong', 'cct_ubktduqk7.troly',
            'cct_vksqsqk7.thutruong', 'cct_vksqsqk7.troly', 'cct_xiqk.thutruong', 'cct_xiqk.troly'
            ))) a 
where '{{current_username()}}' in ( 
     'admin_qk7',
        'cct_pth.thutruong', 'cct_pth.troly',
        'cct_ptc.thutruong', 'cct_ptc.troly',
        'cct_pcb.thutruong', 'cct_pcb.troly',
        'cct_pbvan.thutruong', 'cct_pbvan.troly',
        'cct_pdv.thutruong', 'cct_pdv.troly',
        'cct_pcs.thutruong', 'cct_pcs.troly',
        'cct_pctqc.thutruong', 'cct_pctqc.troly',
        'cct_pkhth.thutruong', 'cct_pkhth.troly'
)) a