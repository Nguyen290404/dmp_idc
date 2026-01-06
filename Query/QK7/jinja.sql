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