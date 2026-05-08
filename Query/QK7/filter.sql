select case when org_name  ='Cục Chính trị' then 0 else 1 end as base, org_name as don_vi_nhap, org_id
from(  
    select b.org_name, a.org_id 
    from(
        select '480534' as org_id 
        union 
        select distinct org_id from cong_tac_tuyen_huan_8102253
        where assign_org in ('480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union 
        select distinct org_id from cong_tac_to_chuc_8102255 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union 
        select distinct org_id from cong_tac_can_bo_8102260 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union 
        select distinct org_id from cong_tac_bao_ve_an_ninh_8102259 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union 
        select distinct org_id from cong_tac_dan_van_8102261 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union 
        select distinct org_id from cong_tac_chinh_sach_8102258  
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union   
        select distinct org_id from cong_tac_quan_chung_8102256 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
        union  
        select distinct org_id from cong_tac_ke_hoach_tong_hop_8102257 
        where assign_org in ( '480534', '481291','481293','481292','481295','481296','481294','481299','481290')
    ) a  
    left join sys_organization b on a.org_id = b.id
    where org_id not in ('481291','481293','481292','481295','481296','481294','481299','481290') 
    and '{{current_username()}}' in ('admin_qk7', 'cct_pth.thutruong', 'cct_pth.troly', 'cct_ptc.thutruong', 'cct_ptc.troly', 
        'cct_pcb.thutruong', 'cct_pcb.troly', 'cct_pbvan.thutruong', 'cct_pbvan.troly', 
        'cct_pdv.thutruong', 'cct_pdv.troly', 'cct_pcs.thutruong', 'cct_pcs.troly', 
        'cct_pctqc.thutruong', 'cct_pctqc.troly', 'cct_pkhth.thutruong', 'cct_pkhth.troly')
        union all   
        select org_name, id as org_id 
        from sys_organization  
        where id = (select org_id from sys_user where user_name = '{{current_username()}}')) a 
        WHERE org_id NOT IN ('480532')