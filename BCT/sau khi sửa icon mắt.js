jsEchartScriptFunc = function (queryData, option, echarts, actions) {
    const raw = queryData.data[0] || {}
    const nam = raw.prd_year ?? "----"
    const licenses_current_year = raw.so_luong_gcn ?? 0;
    const khu_vuc = raw.area === "Cả nước" ? "" : `tại ${raw.area ?? ""} `;

    const khu_vuc1 = raw.area ?? ''

    const percent = raw.so_vs_nam_truoc ?? 0;
    
    // ⭐ Hành động mở Modal (Không thay đổi)
    actions.showDetail = () => {
        const backdrop = top.document.createElement('div');
        Object.assign(backdrop.style, {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        });
        backdrop.id = 'echarts-iframe-backdrop';

        backdrop.onclick = (e) => {
            if (e.target === backdrop) {
                top.document.body.removeChild(backdrop);
            }
        };

        const modal = top.document.createElement('div');
        Object.assign(modal.style, {
            position: 'relative',
            width: '90%',
            height: '90%',
            backgroundColor: '#f7f8fa',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
            padding: "24px"
        });

        const closeBtn = top.document.createElement('button');
        closeBtn.innerText = '×';
        Object.assign(closeBtn.style, {
            position: 'absolute',
            top: '12px',
            right: '16px',
            fontSize: '24px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            zIndex: 10000
        });
        closeBtn.onclick = () => top.document.body.removeChild(backdrop);

        const iframe = top.document.createElement('iframe');
        iframe.src = `https://baocao.moit.gov.vn:9004/datastudio_system/superset/dashboard/105365/?standalone=true&disable_header=true&prd_year=${nam}&area=${khu_vuc1}`;
        Object.assign(iframe.style, {
            width: '100%',
            height: '100%',
            border: 'none'
        });

        modal.appendChild(closeBtn);
        modal.appendChild(iframe);
        backdrop.appendChild(modal);
        top.document.body.appendChild(backdrop);
    };

    const arrow = percent >= 0 ? "↗" : "↘";
    const percentColor =
        percent > 0 ? "#5c9ded" : percent < 0 ? "#e74c3c" : "#004aad"; // Trung tính màu xanh dương

    const percentText =
        arrow + " " + echarts.format.addCommas(Math.abs(percent)) + "%";
    const estimatedWidth = (percentText + " So với năm trước").length * 11 + 72;

    
    option = {
        graphic: [
            // Nền tổng thể
            {
                type: "rect",
                cursor: "default",
                left: -1000,
                top: -1000,
                shape: { width: 9000, height: 9000, padding: [32, 32, 32, 32] },
                style: { fill: "#D5ECF6" }, 
            },
            // Tiêu đề
            {
                type: "text",
                cursor: "default",
                left: "center",
                top: "5%",
                style: {
                    text: `Số giấy chứng nhận được cấp ${khu_vuc}năm ${nam}`,
                    fontSize: 20,
                    lineHeight: 26,
                    fill: "#303030",
                    width: 350 * window.innerWidth/1536,
                    overflow:'break',
                    fontWeight: 600,
                    textAlign: "center",
                },
            },
            // Số lượng Giấy chứng nhận
            {
                type: "group",
                cursor: "default",
                left: "center",
                top: "25%",
                children: [
                    {
                        type: "text",
                        cursor: "default",
                        right: 2,
                        top: 10,
                        style: {
                            text: licenses_current_year.toLocaleString("vi-VN"),
                            fontSize: 120,
                            fontWeight: 700,
                            fill: "#1E2A47",
                            textAlign: "right",
                        },
                    },
                    {
                        type: "text",
                        cursor: "default",
                        left: 8,
                        top: 18,
                        style: {
                            text: "GIẤY\nCHỨNG\nNHẬN",
                            fontSize: 18,
                            fontWeight: 400,
                            fill: "#1E2A47",
                            textAlign: "left",
                            lineHeight: 26,
                        },
                    },
                ],
            },
            // Phần trăm so với năm trước
            {
                type: "group",
                cursor: "default",
                left: "center",
                top: "56%",
                children: [
                    {
                        type: "rect",
                        cursor: "default",
                        left: "center",
                        shape: { width: estimatedWidth, height: 50, r: 12 },
                        style: {
                            fill: "#FFFFFF",
                            stroke: "#FFFFFF",
                        },
                    },
                    {
                        type: "text",
                        cursor: "default",
                        left: "center",
                        top: 12,
                        style: {
                            rich: {
                                percent: {
                                    fontSize: 30,
                                    fill: percentColor,
                                    fontWeight: 700,
                                },
                                label: {
                                    fontSize: 20,
                                    fill: "#333",
                                    fontWeight: 700,
                                },
                            },
                            text: "{percent|" + percentText + "}  {label|So với năm trước}",
                            textAlign: "center",
                        },
                    },
                ],
            },
            
            // ⭐ Nút Xem Chi Tiết MỚI (Icon SVG + Text)
            {
                type: "group",
                top: "75%", // Đặt lại vị trí nút cũ
                left: "center",
                cursor: "pointer", // Quan trọng: cho người dùng biết đây là nút
                 onclick: () => {
              actions.showDetail && actions.showDetail();
            },
                children: [
                    // Nền nút
                    {
                        type: "rect",
                        shape: {
                            width: 168, 
                            height: 40,
                            r: 12,
                        },
                        style: {
                            fill: '#D5ECF6', // Màu nền nút cũ
                            stroke: '#1f77b4', // Màu viền nút cũ
                            lineWidth: 1.5,
                        },
                    },

                    // Icon mắt SVG (Type: image)
                    {
                        type: "image",
                        style: {
                            // Icon mắt SVG với stroke: #1f77b4 (khớp màu viền)
                            image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMTciIHZpZXdCb3g9IjAgMCAyMCAxNyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMy4xNjE0IDguNzczMzNDMTMuMTYxNCAxMC41MTkzIDExLjc0NTQgMTEuOTM0MyA5Ljk5OTM4IDExLjkzNDNDOC4yNTMzOCAxMS45MzQzIDYuODM4MzggMTAuNTE5MyA2LjgzODM4IDguNzczMzNDNi44MzgzOCA3LjAyNjMzIDguMjUzMzggNS42MTEzMyA5Ljk5OTM4IDUuNjExMzNDMTEuNzQ1NCA1LjYxMTMzIDEzLjE2MTQgNy4wMjYzMyAxMy4xNjE0IDguNzczMzNaIiBzdHJva2U9IiMxZjc3YjQiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05Ljk5OCAxNi4wNzQ3QzEzLjgwNiAxNi4wNzQ3IDE3LjI4OSAxMy4zMzY3IDE5LjI1IDguNzcyN0MxNy4yODkgNC4yMDg3IDEzLjgwNiAxLjQ3MDcgOS45OTggMS40NzA3SDEwLjAwMkM2LjE5NCAxLjQ3MDcgMi43MTEgNC4yMDg3IDAuNzUgOC43NzI3QzIuNzExIDEzLjMzNjcgNi4xOTQgMTYuMDc0NyAxMC4wMDIgMTYuMDc0N0g5Ljk5OFoiIHN0cm9rZT0iIzFmNzdiNCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
                            width: 18,
                            height: 15,
                            x: 24, 
                            y: (40 - 15) / 2, 
                        },
                    },

                    // Chữ "Xem chi tiết"
                    {
                        type: "text",
                        left: 50, 
                        top: 11, 
                        style: {
                            text: "Xem chi tiết",
                            fill: '#3A5895',
                            fontSize: 14,
                            textAlign: 'left',
                        }
                    },
                ],
            },
        ],
    };

    return option;
};