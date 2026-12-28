/*
  課程目錄資料：首頁（index.html）依這份資料產生「課程」與「章節」選單。

  新增課程：在 COURSES 陣列加一筆 { id, name, desc, chapters:[...] }
    - id   ：英文資料夾名稱，網頁放在同名資料夾，例如 basic-electricity-lab/
  新增章節：在該課程的 chapters 加一筆 { no, title, sections:[...] }
  新增項目：在章節的 sections[].items 加一筆
    { no:"工作項目 7", title:"…", desc:"…", href:"資料夾/檔名.html" }
    尚未完成的項目不寫 href，首頁會顯示為「製作中」。
*/
window.COURSES = [
  {
    id: "basic-electricity",
    name: "基本電學",
    desc: "可動手調整的互動教學網頁：動畫實驗、即時計算與課堂練習。",
    chapters: [
      {
        no: 1,
        title: "電學基本概念",
        sections: [
          {
            title: "1-1 ～ 1-7 電的特性、單位、電能、電荷、電壓、電流、電功率",
            items: [
              { no: "互動教室", title: "電學基本概念互動教室", desc: "原子觀察站、字首換算、電荷換算、水位與電位、導線電流動畫、電費計算機、效率鏈與 58 題課堂練習。", href: "basic-electricity/ch1.html" }
            ]
          }
        ]
      }
      ,{
        no: 2,
        title: "電阻",
        sections: [
          {
            title: "2-1 ～ 2-5 電阻及電導、各種電阻器、歐姆定律、電阻溫度係數、焦耳定律",
            items: [
              { no: "互動教室", title: "電阻互動教室", desc: "導線電阻計算器、色碼讀值與隨機出題、V–I 實驗台、燈泡降壓、溫度與電阻圖、煮水加熱模擬與 57 題課堂練習。", href: "basic-electricity/ch2.html" }
            ]
          }
        ]
      }
      ,{
        no: 3,
        title: "串並聯電路",
        sections: [
          {
            title: "3-1 ～ 3-8 串並聯特性、KVL／KCL、分壓分流、電源轉換、Y–△ 互換、惠斯登電橋、電錶與燈泡",
            items: [
              { no: "互動教室", title: "串並聯電路互動教室", desc: "串聯故障模擬、KVL 雙電源迴路與分壓條、並聯支路開關、KCL 節點天平與分流條、電壓電流源互換、Y–△ 轉換、惠斯登電橋調平衡、電錶擴充與燈泡亮度比較，含 68 題課堂練習（含素養題）與 28 題統測考題（105–115 學年度）。", href: "basic-electricity/ch3.html" }
            ]
          }
        ]
      }
      ,{
        no: 4,
        title: "直流網路分析",
        sections: [
          {
            title: "4-1 ～ 4-7 節點電壓法、迴路電流法、重疊定理、戴維寧定理、最大功率轉移、諾頓定理、戴維寧與諾頓之轉換",
            items: [
              { no: "互動教室", title: "直流網路分析互動教室", desc: "節點電壓求解台、密爾門定理動畫台、雙迴路聯立求解器、重疊定理分步拆解、戴維寧等效化簡、最大功率與效率曲線、諾頓三步驟實驗、戴維寧⇄諾頓互換，含 70 題課堂練習（含素養題）與 20 題統測考題（105–115 學年度）。", href: "basic-electricity/ch4.html" }
            ]
          }
        ]
      }
      ,{
        no: 5,
        title: "電容及靜電",
        sections: [
          {
            title: "5-1 ～ 5-3 電容器與代碼、電容量與串並聯耐壓、儲能、庫侖靜電力、電場強度與金屬球電位",
            items: [
              { no: "互動教室", title: "電容及靜電互動教室", desc: "電容代碼判讀器、平行板電容實驗台、電容串並聯反比分壓與耐壓、電容儲能、庫侖靜電力、金屬球電場電位分布圖，含 43 題課堂練習（含素養題）與 16 題統測考題（105–115 學年度）。", href: "basic-electricity/ch5.html" }
            ]
          }
        ]
      }
      ,{
        no: 6,
        title: "電感及電磁",
        sections: [
          {
            title: "6-1 ～ 6-5 電感器與自感、互感串並聯、儲能、磁路、電磁效應受力與法拉第電磁感應",
            items: [
              { no: "互動教室", title: "電感及電磁互動教室", desc: "線圈自感量計算器、互感串並聯計算器、電感儲能、磁路計算台、平行載流導線作用力動畫、電磁感應計算台，含 45 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch6.html" }
            ]
          }
        ]
      }
      ,{
        no: 7,
        title: "直流暫態",
        sections: [
          {
            title: "7-1 ～ 7-3 RC 暫態、RL 暫態、戴維寧化簡求時間常數與 RLC 初始穩態判讀",
            items: [
              { no: "互動教室", title: "直流暫態互動教室", desc: "RC 充放電曲線、RL 儲能釋能、戴維寧化簡求 τ 與 RLC 初始／穩態等效切換台，含 60 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch7.html" }
            ]
          }
        ]
      }
      ,{
        no: 8,
        title: "交流電",
        sections: [
          {
            title: "8-1 ～ 8-5 電力系統概念、波形有效值與平均值、頻率與週期、相位差、相量四則運算",
            items: [
              { no: "互動教室", title: "交流電互動教室", desc: "六大交流波形有效值計算台、發電機頻率與示波器週期、雙正弦波相位差與複數平面相量計算台，含 74 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch8.html" }
            ]
          }
        ]
      }
      ,{
        no: 9,
        title: "基本交流電路",
        sections: [
          {
            title: "9-1 ～ 9-8 RLC 交流特性、RC／RL／RLC 串聯、並聯與串並聯等效阻抗",
            items: [
              { no: "互動教室", title: "基本交流電路互動教室", desc: "電抗頻率響應曲線、RLC 串聯阻抗三角形、RLC 並聯電流相量圖與串並聯阻抗化簡台，含 61 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch9.html" }
            ]
          }
        ]
      }
      ,{
        no: 10,
        title: "交流電功率",
        sections: [
          {
            title: "10-1 ～ 10-7 瞬間功率、平均／虛／視在與複數功率、功率因數與並聯電容改善",
            items: [
              { no: "互動教室", title: "交流電功率互動教室", desc: "倍頻瞬間功率波形台、功率三角形與複數功率、並聯電容功率因數改善計算台，含 59 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch10.html" }
            ]
          }
        ]
      }
      ,{
        no: 11,
        title: "諧振電路",
        sections: [
          {
            title: "11-1 ～ 11-3 串聯諧振、並聯諧振、品質因數與頻寬、實際線圈串並聯諧振",
            items: [
              { no: "互動教室", title: "諧振電路互動教室", desc: "串聯 I(f) 與並聯 Z(f) 響應曲線、電壓／電流 Q 倍放大實驗、實際線圈串並聯諧振計算台，含 63 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch11.html" }
            ]
          }
        ]
      }
      ,{
        no: 12,
        title: "交流電源",
        sections: [
          {
            title: "12-1 ～ 12-3 單相三線式、三相平衡 Y／Δ 電源與負載、電源使用安全與急救",
            items: [
              { no: "互動教室", title: "交流電源互動教室", desc: "單相三線與中性線斷線故障模擬、三相 Y／Δ 平衡功率對照台、感電電流與 ELCB 安全診斷台，含 49 題課堂練習與 12 題統測考題（105–115 學年度）。", href: "basic-electricity/ch12.html" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "electronics",
    name: "電子學",
    desc: "電子學（上、下）互動教學網頁：電路動畫、特性曲線、即時計算與課堂練習。",
    chapters: [
      {
        no: 1,
        title: "電子元件及波形",
        sections: [
          {
            title: "1-1、1-2 電子元件發展及應用、基本波形認識",
            items: [
              { no: "互動教室", title: "電子元件及波形互動教室", desc: "積體電路規模分級尺、波形量測台、交直流混合波與方波諧波合成，含公式推導與 21 題自編練習、8 題歷屆統測。", href: "electronics/ch1.html" }
            ]
          }
        ]
      },
      {
        no: 2,
        title: "二極體及應用電路",
        sections: [
          {
            title: "2-1 ～ 2-6 半導體、P-N 接面、整流濾波、稽納二極體、穩壓電路、發光二極體",
            items: [
              { no: "互動教室", title: "二極體及應用電路互動教室", desc: "半導體晶格與 PN 接面動畫、三種整流電路與電容濾波電流動畫、稽納穩壓實驗台、LED 顏色與限流電阻，含公式推導與 23 題自編練習、30 題歷屆統測。", href: "electronics/ch2.html" }
            ]
          }
        ]
      },
      {
        no: 3,
        title: "雙極性接面電晶體",
        sections: [
          {
            title: "3-1 ～ 3-4 構造及特性、特性曲線、開關應用、直流偏壓",
            items: [
              { no: "互動教室", title: "雙極性接面電晶體互動教室", desc: "電晶體內部載子動畫、負載線與 Q 點、開關實驗台、四種偏壓電路穩定度比較，含公式推導與 22 題自編練習、35 題歷屆統測。", href: "electronics/ch3.html" }
            ]
          }
        ]
      },
      {
        no: 4,
        title: "雙極性接面電晶體放大電路",
        sections: [
          {
            title: "4-1 ～ 4-6 放大原理、交流等效、共射極、共集極、共基極、三種比較",
            items: [
              { no: "互動教室", title: "雙極性接面電晶體放大電路互動教室", desc: "Q 點與失真動畫、交流參數計算機、三種放大器實驗台、比較圖與米勒效應，含公式推導與 22 題自編練習、30 題歷屆統測。", href: "electronics/ch4.html" }
            ]
          }
        ]
      },
      {
        no: 5,
        title: "雙極性接面電晶體多級放大電路",
        sections: [
          {
            title: "5-1 ～ 5-4 串級增益、RC 耦合、直接耦合、頻率響應",
            items: [
              { no: "互動教室", title: "雙極性接面電晶體多級放大電路互動教室", desc: "分貝換算、兩級負載效應、達靈頓電流動畫、波德圖實驗台，含公式推導與 22 題自編練習、20 題歷屆統測。", href: "electronics/ch5.html" }
            ]
          }
        ]
      },
      {
        no: 6,
        title: "金氧半場效電晶體",
        sections: [
          {
            title: "6-1 ～ 6-4 構造及特性、特性曲線、直流偏壓、與 BJT 比較",
            items: [
              { no: "互動教室", title: "金氧半場效電晶體互動教室", desc: "通道形成與夾止動畫、輸出與轉移曲線、三種偏壓電路求解、轉移電導比較，含公式推導與 22 題自編練習、28 題歷屆統測。", href: "electronics/ch6.html" }
            ]
          }
        ]
      },
      {
        no: 7,
        title: "金氧半場效電晶體放大電路",
        sections: [
          {
            title: "7-1 ～ 7-5 放大原理、共源極、共汲極、共閘極、三種組態比較",
            items: [
              { no: "互動教室", title: "金氧半場效電晶體放大電路互動教室", desc: "Q 點與轉移電導、小信號參數計算、共源極與源極隨耦器及共閘極實驗台、三種接法比較，含公式推導與 23 題自編練習、22 題歷屆統測。", href: "electronics/ch7.html" }
            ]
          }
        ]
      },
      {
        no: 8,
        title: "金氧半場效電晶體多級放大電路",
        sections: [
          {
            title: "8-1 ～ 8-3 直接耦合串級與差動放大、疊接放大、與 BJT 多級放大比較",
            items: [
              { no: "互動教室", title: "金氧半場效電晶體多級放大電路互動教室", desc: "兩級串接、差動放大器、主動性負載、疊接放大器實驗台，含公式推導與 22 題自編練習、5 題歷屆統測。", href: "electronics/ch8.html" }
            ]
          }
        ]
      },
      {
        no: 9,
        title: "金氧半場效電晶體數位電路",
        sections: [
          {
            title: "9-1 ～ 9-4 反相器、反及閘與反或閘、及閘與或閘、數位電路",
            items: [
              { no: "互動教室", title: "金氧半場效電晶體數位電路互動教室", desc: "CMOS 反相器轉移曲線、三態閘、邏輯閘導通路徑實驗台、CMOS 電路產生器，含公式推導與 22 題自編練習、8 題歷屆統測。", href: "electronics/ch9.html" }
            ]
          }
        ]
      },
      {
        no: 10,
        title: "運算放大器",
        sections: [
          {
            title: "10-1 ～ 10-6 理想特性、參數、反相與非反相、加減法、微分與積分、比較器",
            items: [
              { no: "互動教室", title: "運算放大器互動教室", desc: "虛短路實驗台、變動率失真、加減法與放大器電流動畫、微分積分波形變換、比較器，含公式推導與 23 題自編練習、30 題歷屆統測。", href: "electronics/ch10.html" }
            ]
          }
        ]
      },
      {
        no: 11,
        title: "運算放大器振盪電路及濾波器",
        sections: [
          {
            title: "11-1 ～ 11-5 正弦波、施密特觸發器、方波、三角波、一階濾波器",
            items: [
              { no: "互動教室", title: "運算放大器振盪電路及濾波器互動教室", desc: "四種振盪器起振動畫、石英晶體、遲滯曲線、方波與三角波產生器、濾波器頻率響應，含公式推導與 24 題自編練習、38 題歷屆統測。", href: "electronics/ch11.html" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "basic-electricity-lab",
    name: "基本電學實習",
    desc: "可操作的電路圖與麵包板接線圖、數位三用電表、可更換的色碼電阻，以及可檢查答案的學習單。",
    chapters: [
      {
        no: 3,
        title: "直流電路實作",
        sections: [
          {
            title: "3-2 串並聯電路與惠斯登電橋",
            items: [
              { no: "工作項目 1", title: "串並聯電路值之量測", desc: "量測各點電壓與各支路電流，驗證串並聯電路的關係。", href: "basic-electricity-lab/ch3-item1.html" },
              { no: "工作項目 2", title: "判斷串並聯電路系統排列之電阻值", desc: "梯形電阻網路逐步化簡，並以歐姆檔量測總電阻。", href: "basic-electricity-lab/ch3-item2.html" },
              { no: "工作項目 3", title: "惠斯登電橋之平衡條件求未知電阻", desc: "調整可變電阻使電橋平衡，以 LED 或檢流計判斷。", href: "basic-electricity-lab/ch3-item3.html" }
            ]
          },
          {
            title: "3-3 重疊定理",
            items: [
              { no: "工作項目 4", title: "重疊定理實習", desc: "兩電源輪流換成短路線，量測電流並相加驗證。", href: "basic-electricity-lab/ch3-item4.html" }
            ]
          },
          {
            title: "3-4 戴維寧及諾頓定理",
            items: [
              { no: "工作項目 5", title: "量測等效電阻與電壓並繪戴維寧等效電路圖", desc: "量 RTh 與開路電壓 ETh，接回負載驗證。", href: "basic-electricity-lab/ch3-item5.html" },
              { no: "工作項目 6", title: "量測等效電阻與短路電流並繪諾頓等效電路圖", desc: "量 RN 與短路電流 IN，以重疊定理計算驗證。", href: "basic-electricity-lab/ch3-item6.html" }
            ]
          },
          {
            title: "3-5 最大功率轉移定理",
            items: [
              { no: "工作項目 7", title: "製作功率消耗曲線圖", desc: "更換負載量 VL、算 PL，畫出功率曲線，驗證 RL = RS 時功率最大。", href: "basic-electricity-lab/ch3-item7.html" },
              { no: "工作項目 8", title: "量測等效電壓與電阻值，並計算最大功率值", desc: "量 RTh、ETh 算出最大功率，再調 VR 描點驗證。", href: "basic-electricity-lab/ch3-item8.html" }
            ]
          }
        ]
      },
      {
        no: 4,
        title: "電子儀表之使用",
        sections: [
          {
            title: "4-1、4-2 電感電容電阻表與元件識別量測",
            items: [
              { no: "工作項目 1", title: "電阻值之量測", desc: "使用 LCR 表 Ω 檔量測麵包板上的色碼電阻，練習檔位切換與引線阻抗歸零。", href: "basic-electricity-lab/ch4-item1.html" },
              { no: "工作項目 2", title: "電感值之量測", desc: "認識電感器結構與磁心分類，使用 LCR 表 Cx/Lx 插座與 L 檔量測電感值。", href: "basic-electricity-lab/ch4-item2.html" },
              { no: "工作項目 3", title: "電容值之量測", desc: "練習代碼標示法（104K、223M、2D）判讀，並使用 LCR 表 C 檔量測電解與陶瓷電容。", href: "basic-electricity-lab/ch4-item3.html" }
            ]
          },
          {
            title: "4-3 信號產生器之使用",
            items: [
              { no: "工作項目 4", title: "信號產生器之調整", desc: "操作 SFG-2120 面板切換正弦/方/三角波、鍵入頻率、設定 -20dB 衰減與振幅輸出。", href: "basic-electricity-lab/ch4-item4.html" }
            ]
          },
          {
            title: "4-4 示波器之使用",
            items: [
              { no: "工作項目 5", title: "示波器之調整與量測", desc: "操作 GDS-1000-U 雙通道示波器：波形計算、直流測量、含直流成分訊號、交流方波與交流電路量測。", href: "basic-electricity-lab/ch4-item5.html" }
            ]
          },
          {
            title: "4-5 量測誤差實作",
            items: [
              { no: "4-5 實作", title: "量測誤差、準確度、精密度與有效數字", desc: "互動計算絕對/相對誤差、滿刻度準確度、多組量測精密度、電表靈敏度與有效數字判讀。", href: "basic-electricity-lab/ch4-item6.html" }
            ]
          }
        ]
      }
    ]
  }
];
