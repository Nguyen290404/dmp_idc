// hậu cần kỹ thuật
// Phân quyền link menu - Chạy sau khi DOM load xong
document.addEventListener("DOMContentLoaded", function () {
    const str = localStorage.getItem("userDetails");
    if (!str) {
        console.warn("Không tìm thấy userDetails trong localStorage");
        return;
    }

    let obj;
    try {
        obj = JSON.parse(str);
    } catch (e) {
        console.error("Parse userDetails thất bại:", e);
        return;
    }

    const username = obj.userName || "";
    const orgId = obj.orgId || "";
    console.log("Username hiện tại:", username); // ← Debug: xem username có đúng không

    const hcKtLink = document.getElementById("haucan-kythuat");
    if (!hcKtLink) {
        console.warn("Không tìm thấy element #haucan-kythuat");
        return;
    }

    const usernames = [
        'admin_qk7',
        'chckt_pqn.thutruong',
        'chckt_pqn.troly',
        'chckt_pqy.thutruong',
        'chckt_pqy.troly',
        'chckt_pdt.thutruong',
        'chckt_pdt.troly',
        'chckt_pxd.thutruong',
        'chckt_pxd.troly',
        'chckt_pxmvt.thutruong',
        'chckt_pxmvt.troly',
        'chckt_ptm.thutruong',
        'chckt_ptm.troly'
    ];

    // Chỉ cấp Quân khu (chứa pqn hoặc admin_qk7) được xem dashboard 351
    const isQuanKhu = usernames.includes(username) || orgId === '480539';

    const targetDashboard = isQuanKhu ? 351 : 456;
    const newHref = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/${targetDashboard}?disable_header=true&standalone=true`;

    hcKtLink.href = newHref;

    console.log(`Đã set link Hậu cần - Kỹ thuật: dashboard ${targetDashboard} cho user ${username}`);
    console.log("Href hiện tại:", hcKtLink.href);
});

// chính trị
document.addEventListener("DOMContentLoaded", function () {
    const str = localStorage.getItem("userDetails");
    if (!str) {
        console.warn("Không tìm thấy userDetails trong localStorage");
        return;
    }

    let obj;
    try {
        obj = JSON.parse(str);
    } catch (e) {
        console.error("Parse userDetails thất bại:", e);
        return;
    }

    const username = obj.userName || "";
    const orgId = obj.orgId || "";
    console.log("Username hiện tại:", username); // ← Debug: xem username có đúng không
    console.log("Username hiện tại:", orgId);

    const ctLink = document.getElementById("chinhtri");
    if (!ctLink) {
        console.warn("Không tìm thấy element #chinhtri");
        return;
    }

    const usernames1 = [
            'admin_qk7',
    'cct_pth.thutruong',
    'cct_pth.troly',
    'cct_ptc.thutruong',
    'cct_ptc.troly',
    'cct_pcb.thutruong',
    'cct_pcb.troly',
    'cct_pbvan.thutruong',
    'cct_pbvan.troly',
    'cct_pdv.thutruong',
    'cct_pdv.troly',
    'cct_pcs.thutruong',
    'cct_pcs.troly',
    'cct_pctqc.thutruong',
    'cct_pctqc.troly',
    'cct_pkhth.thutruong',
    'cct_pkhth.troly'
    ];

    // Chỉ cấp Quân khu (chứa pqn hoặc admin_qk7) được xem dashboard 350
    const isQuanKhu1 = usernames1.includes(username) || orgId === '480539';

    const targetDashboard = isQuanKhu1 ? 350 : 458;
    const newHref = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/${targetDashboard}?disable_header=true&standalone=true`;

    ctLink.href = newHref;

    console.log(`Đã set link Chính trị: dashboard ${targetDashboard} cho user ${username}`);
    console.log("Href hiện tại:", ctLink.href);
});


// Bộ tham mưu
// Phân quyền link menu - Chạy sau khi DOM load xong
document.addEventListener("DOMContentLoaded", function () {
    const str = localStorage.getItem("userDetails");
    if (!str) {
        console.warn("Không tìm thấy userDetails trong localStorage");
        return;
    }

    let obj;
    try {
        obj = JSON.parse(str);
    } catch (e) {
        console.error("Parse userDetails thất bại:", e);
        return;
    }

    const username_2 = obj.userName || "";
    const orgId = obj.orgId || "";
    console.log("Username hiện tại:", username_2); // ← Debug: xem username có đúng không

    const btmLink = document.getElementById("thammuu");
    if (!btmLink) {
        console.warn("Không tìm thấy element #thammuu");
        return;
    }

    const usernames_2 = [
        'admin_qk7',
        'btm.thutruong',
        'btm.troly',
        'btm_ptc.thutruong',
        'btm_ptc.troly',
        'btm_pdqtv.thutruong',
        'btm_pdqtv.troly',
        'btm_pql.thutruong',
        'btm_pql.troly',
        'btm_pqhnt.thutruong',
        'btm_pqhnt.troly',
        'btm_pkhqs.thutruong',
        'btm_pkhqs.troly',
        'btm_pqb.thutruong',
        'btm_pcy.thutruong',
        'btm_ptt.thutruong',
        'btm_ppb.thutruong',
        'btm_ptcdt.thutruong',
        'btm_pttg.thutruong',
        'btm_pcb.thutruong',
        'btm_pqb.troly',
        'btm_pcy.troly',
        'btm_ptt.troly',
        'btm_ppb.troly',
        'btm_ptcdt.troly',
        'btm_pttg.troly',
        'btm_pcb.troly',
        'btm_phcqkb.thutruong',
        'btm_phcqkb.troly',
        'btm_bhc.thutruong','btm_bhc.troly',
        'btm_btc.thutruong','btm_btc.troly'
    ];

    // Chỉ cấp Quân khu (chứa pqn hoặc admin_qk7) được xem dashboard 351
    const isQuanKhu_2 = usernames_2.includes(username_2) || orgId === '480539';

    const targetDashboard_2 = isQuanKhu_2 ? 362 : 459;
    const newHref_2 = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/${targetDashboard_2}?disable_header=true&standalone=true`;

    btmLink.href = newHref_2;

    console.log(`Đã set link Bộ tham mưu: dashboard ${targetDashboard_2} cho user ${username_2}`);
    console.log("Href hiện tại:", btmLink.href);
});