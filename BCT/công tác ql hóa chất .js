jsEchartScriptFunc = function (queryData, option, echarts, actions) {
  // Safely access query data with fallback
  const data = queryData?.data || [];
  const firstData = data[0] || {};
  const percent = firstData.so_vs_nam_truoc ?? 0;
  const total2025 = firstData.so_luong_tccn ?? 0;
  const nam = firstData.nam ?? 0;
  const khu_vuc = firstData.khu_vuc ?? 'Cả nước';

  // Format percentage and determine arrow direction
  const arrow = percent > 0 ? '↗ ' : percent < 0 ? '↘ ' : '';
  const formattedPercent = new Intl.NumberFormat('vi-VN', { style: 'percent', minimumFractionDigits: 2 }).format(Math.abs(percent / 100));

  // Modal display function for details
  actions.showDetail = (src = `https://baocao.moit.gov.vn:9004/datastudio_system/superset/dashboard/105370/?standalone=true&disable_header=true&area=${encodeURIComponent(khu_vuc)}&prd_year=${nam}`) => {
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
      padding: '24px'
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
    iframe.src = src;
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

  // Determine color based on percentage change
  const percentColor = percent >= 0 ? '#2EA1D2' : '#CE1126';

  // ECharts configuration
  option = {
    backgroundColor: '#D5ECF6',
    graphic: [
      {
        type: 'text',
        left: 'center',
        top: '10%',
        style: {
          text: `Số tổ chức, cá nhân đã tiếp nhận Biện pháp\nphòng ngừa ${khu_vuc !== 'Cả nước' ? 'tại ' + khu_vuc + ' ' : ''}năm ${nam}`,
          fontSize: 20,
          lineHeight: 28,
          fill: '#333',
          fontWeight: '500',
          textAlign: 'center'
        }
      },
      {
        type: 'group',
        left: 'center',
        top: '25%',
        children: [
          {
            type: 'text',
            right: 0,
            top: 0,
            style: {
              width: '50%',
              height: 120,
              text: total2025.toLocaleString('vi-VN'),
              fontFamily: 'Roboto, sans-serif',
              fontSize: 120,
              fill: '#1E2A47',
              fontWeight: 700,
              lineHeight: 120,
              letterSpacing: '-2.4px'
            }
          },
          {
            type: 'text',
            left: 15,
            top: 32,
            style: {
              width: '50%',
              height: 56,
              text: 'TỔ CHỨC/\nCÁ NHÂN',
              fontFamily: 'Roboto, sans-serif',
              fontSize: 24,
              lineHeight: 28,
              fill: '#1E2A47',
              textAlign: 'left',
              fontWeight: 400,
              letterSpacing: 0.5,
              textTransform: 'uppercase'
            }
          }
        ]
      },
      {
        type: 'group',
        left: 'center',
        top: '65%',
        children: [
          {
            type: 'rect',
            left: 'center',
            shape: { width: 450, height: 60, r: 8 },
            style: {
              fill: '#fff',
              stroke: '#ffffff'
            }
          },
          {
            type: 'text',
            left: 'center',
            top: 19,
            style: {
              rich: {
                percent: {
                  fontSize: 32,
                  fill: percentColor,
                  fontWeight: '700'
                },
                label: {
                  fontSize: 20,
                  fontWeight: 500,
                  fill: '#303030'
                }
              },
              text: `{percent|${arrow}${formattedPercent}} {label|So với năm trước}`,
              textAlign: 'center'
            }
          }
        ]
      },
      {
        type: 'group',
        left: 'center',
        top: '90%',
        onclick: () => actions.showDetail(),
        children: [
          {
            type: 'rect',
            left: 'center',
            shape: { width: 168, height: 40, r: 12 },
            style: {
              fill: '#fff',
              stroke: '#1f77b4',
              lineWidth: 1.5
            }
          },
          {
            type: 'text',
            left: 'center',
            top: 14,
            style: {
              text: '👁 Xem chi tiết',
              fontSize: 14,
              fill: '#3A5895',
              textAlign: 'center'
            }
          }
        ]
      }
    ]
  };
  return option;
};