jsEchartScriptFunc = function (queryData) {
  const num = v => {
  if (v == null || v === '') return NaN;

  // Chuẩn hóa chuỗi: xử lý định dạng số Việt Nam (1.123,5) hoặc châu Âu
  let cleaned = String(v).trim()
    .replace(/\./g, '')    // Xóa hết dấu chấm (phân cách nghìn)
    .replace(',', '.');    // Thay dấu phẩy thành dấu chấm thập phân

  const n = Number(cleaned);

  // Debug (bạn có thể xóa console.log sau khi test xong)
  console.log('v gốc:', v, '| cleaned:', cleaned, '| n:', n);

  return Number.isFinite(n) ? n : NaN;
};
  const rows = queryData?.data || [];
  if (!rows.length) return {};

  const r = rows[0];
const isMobile = window.innerWidth < 768;

  const iconUp = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjMTZBMzRBIj48cGF0aCBkPSJtMTM2LTI0MC01Ni01NiAyOTYtMjk4IDE2MCAxNjAgMjA4LTIwNkg2NDB2LTgwaDI0MHYyNDBoLTgwdi0xMDRMNTM2LTMyMCAzNzYtNDgwIDEzNi0yNDBaIi8+PC9zdmc+";
  const iconDown = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjREMyNjI2Ij48cGF0aCBkPSJNNjQwLTI0MHYtODBoMTA0TDUzNi01MjYgMzc2LTM2NiA4MC02NjRsNTYtNTYgMjQwIDI0MCAxNjAtMTYwIDI2NCAyNjR2LTEwNGg4MHYyNDBINjQwWiIvPjwvc3ZnPg==";

 
const th = num(r.th);    // SỐ năm nay
const kh = num(r.kh);    // SỐ kế hoạch
const cky = num(r.th_cky);  // SỐ cùng kỳ năm trước

// So với cùng kỳ (%)
const yoyRaw =
    !isNaN(th) && !isNaN(cky) && cky !== 0
        ? Math.round(((th - cky) / cky) * 1000) / 10
        : null;

const isUp = yoyRaw !== null && yoyRaw >= 0;
const yoyDisplay = yoyRaw !== null ? Math.abs(yoyRaw) : null;

// So với kế hoạch (%)
const pctKH =
  !isNaN(th) && !isNaN(kh) && kh !== 0
    ? Math.round((th / kh) * 1000) / 10
    : null;

// Màu tiến độ
let progressColor = {
    type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
    colorStops: [{ offset: 0, color: '#C0C0C0' }, { offset: 1, color: '#D1D5DB' }]
};

if (pctKH !== null) {
  if (pctKH < 100) {
    // THẤP HƠN kế hoạch -> TỐT (Thất nghiệp giảm) -> Dùng Gradient XANH
    progressColor = {
        type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
        colorStops: [
            { offset: 0, color: '#F00A0A' }, // Đỏ đậm (#F00A0A)
            { offset: 1, color: '#E53E3E' }  // Đỏ sáng (#E53E3E)
        ]
    };
  } else if (pctKH === 100) {
    // BẰNG kế hoạch -> TRUNG BÌNH -> Dùng Gradient VÀNG
    progressColor = {
        type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
        colorStops: [
            { offset: 0, color: '#EEC73C' }, // Vàng đậm (#EEC73C)
            { offset: 1, color: '#E4C558' }  // Vàng sáng (#E4C558)
        ]
    };
  } else {
    // CAO HƠN kế hoạch -> XẤU (Thất nghiệp tăng) -> Dùng Gradient ĐỎ
    progressColor = {
        type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
        colorStops: [
            { offset: 0, color: '#38A169' }, // Xanh đậm (#38A169)
            { offset: 1, color: '#6FC16B' }  // Xanh sáng (#6FC16B)
        ]
    };
  }
}
  return {
    backgroundColor: '#FFFFFF',

    grid: {
      left: 10,
      right: 50,
      top: '35%',
      bottom: 20
    },

    /* ===== AXIS: NGANG ===== */
    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false
    },
    yAxis: {
      type: 'category',
      data: [''],
      show: false
    },

    series: [
      /* ===== NỀN THANH ===== */
      {
        type: 'bar',
        data: [100],
        barWidth: 12,
        itemStyle: {
          color: '#E5E7EB',
          borderRadius: 6
        },
        silent: true
      },
      /* ===== GIÁ TRỊ ===== */
      {
        type: 'bar',
        data: [Math.min(pctKH ?? 0, 100)],
        barWidth: 12,
        barGap: '-100%',
        itemStyle: {
          color: progressColor,
          borderRadius: 6
        }
      }
    ],

    graphic: [
      /* ===== TITLE ===== */
      {
        type: 'text',
        left: 16,
        top: 12,
        style: {
          // text: `Tỷ lệ lao động qua đào tạo\n có văn bằng, chứng chỉ`,
          text: `Trứng các loại`,
          fontSize: 16,
          fontWeight:'bold',
          fill: '#374151'
        }
      },

      /* ===== GIÁ TRỊ CHÍNH ===== */
      // {
      //   type: 'group',
      //   left: 16,
      //   top: 45,
      //   children: [
      //     {
      //       type: 'text',
      //       style: {
      //         text: th.toLocaleString('vi-VN'),
      //         fontSize: 54,
      //         fontWeight: 700,
      //         fill: '#A16207'
      //       }
      //     },
      //     {
      //       type: 'text',
      //       left: 120,
      //       top: 14,
      //       style: {
      //         text: '%',
      //         fontSize: 20,
      //         fill: '#A16207'
      //       }
      //     }
      //   ]
      // },
      {
        type: 'text',
        left: 16,
        top: 50,
        style: {
          // Sử dụng rich text: {val|} là số, {unit|} là dấu %
          text: `{val|${th.toLocaleString('vi-VN')}}{unit|triệu quả}`,
          rich: {
            val: {
              fontSize: 40,
              fontWeight: 700,
              fill: '#A16207'
            },
            unit: {
              fontSize: 20,
              // fontWeight: 700,
              fill: '#A16207',
              padding: [0, 0, 10, 8] // [Trên, Phải, Dưới, Trái]. 8px là khoảng cách cố định
            }
          }
        }
      },

      /* ===== KẾ HOẠCH ===== */
      {
        type: 'text',
        left: 16,
        top: 110,
        style: {
          text: 'Kế hoạch',
          fontSize: 16,
          fill: '#6B7280'
        }
      },
      {
        type: 'text',
        left: 16,
        top: 135,
        style: {
          text: `${kh.toLocaleString('vi-VN')} triệu quả`,
          fontSize: 20,
          fontWeight: 600,
          fill: '#92400E'
        }
      },

      /* ===== LABEL PROGRESS ===== */
      {
        type: 'text',
        left: 16,
        top: 170,
        style: {
          text: 'So với kế hoạch',
          fontSize: 16,
          fill: '#6B7280'
        }
      },
      {
  type: 'text',
  left: '40%',      // căn giữa thanh
  top: '62.7%',   z:10,         // chỉnh theo grid.top
  style: {
    text: pctKH !== null ? `${pctKH}%` : '-',
    fontSize: 12,
    fontWeight: 600,
    fill: 'white'
  }
}
,

      // /* ===== % TRÊN THANH ===== */
      // {
      //   type: 'text',
      //   right: 16,
      //   top: 58,
      //   style: {
      //     text: pctKH !== null ? `${pctKH}%` : '-',
      //     fontSize: 13,
      //     fontWeight: 600,
      //     fill: '#FFFFFF'
      //   }
      // },

      /* ===== YOY ===== */
      {
        type: 'text',
        left: 16,
        top: 220,
        style: {
          text: 'So với cùng kỳ năm trước',
          fontSize: 16,
          fill: '#6B7280'
        }
      },
      {
        type: 'group',
        left: 16,
        top: 250,
        children: [
//         {
//   type: 'circle',
//   shape: { r: 10 },
//   style: {
//     fill: isUp ? '#E8F8EE' : '#FDECEC'
//   }
// },
// {
//   type: 'text',
//   left: -7,
//   top: -8,
//   z: 10,
//   style: {
//     text: isUp ? '↗' : '↘',
//     fontSize: 20,
//     fontWeight: 700,
//     fill: isUp ? '#16A34A' : '#DC2626'
//   }
// } ,
{
            type: 'circle',
            shape: { r: 10 },
            style: { fill: isUp ? '#E8F5E9' : '#FFEBEE' }
          },
          {
            type: 'image',
            style: {
              image: isUp ? iconUp : iconDown,
              width: 14, // Tăng nhẹ để dễ nhìn
              height: 14
            },
            // Căn giữa icon trong vòng tròn (r=10 -> d=20. Icon=14 -> dư 6px -> offset -7)
            left: -7,
            top: -7,
          },
          {
            type: 'text',
            left: 20,
            top: -8,
            style: {
                text: yoyDisplay !== null ? `${yoyDisplay}%` : '-',
                fontSize: 16,
                fontWeight: 600,
                fill: isUp ? '#16A34A' : '#CC2927'
            }
          }
        ]
      }
    ]
  };
};
