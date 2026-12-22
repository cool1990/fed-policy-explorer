# Fed Policy Explorer

美联储政策研究的第一期：在一个页面里查看 1954 年 7 月以来的联邦基金有效利率、目标利率或目标区间、衰退与理事会主席任期，并打开会议声明、纪要和中文总结。

跨周期对比、声明逐句对比、全文检索、资产回测、历史相似度和实时对话不在这一期。

## 本地启动

```bash
npm ci
npm run dev
```

开发地址是 `http://127.0.0.1:5173/`。生产构建使用相对路径，既能放在 `https://<user>.github.io/fed-policy-explorer/`，也能放在用户站点根目录。

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

Python 测试和快照校验：

```bash
python3 -m unittest discover -s tests -v
python3 scripts/validate_snapshot.py
```

看图不需要浏览器连接 FRED。数据在 `public/data/`。

## 更新数据

```bash
python3 scripts/update_data.py
```

脚本会复用 `data/snapshot/fred/` 里已经下载的序列。缺日度有效利率或国债收益率时，从理事会 [H.15 XML](https://www.federalreserve.gov/releases/h15/data/FRB_h15_xml.zip) 提取；缺非农就业时向 BLS 公开接口要 `CES0000000001`。校验失败不会替换 `public/data/`。`--offline` 只使用已经落盘的文件。

可选的 `FRED_API_KEY` 只放在本地环境或 GitHub Actions Secret，见 `.env.example`。当前构建不用这个密钥。

## 数据口径

| 序列 | 来源 | 规则 |
|---|---|---|
| 有效利率 · 月均（默认） | FRED `FEDFUNDS`，即 H.15 月均 | 1954-07 起，每个已公布完整自然月一个值，单位 %。覆盖当月每个日历日，**不是**营业日平均。未结束的月份不生成临时值 |
| 有效利率 · 日度 | 理事会 H.15 `RIFSPFF_N.B`，即 FRED `DFF` 的官方来源 | 1954-07-01 起的营业日数据，百分比。非交易日和 `ND` 留空，不前填 |
| 目标利率 | FRED `DFEDTAR` | 1982-09-27 至 2008-12-15。1994-02-04 以前是历史重建，图中用虚线 |
| 目标区间 | FRED `DFEDTARL`、`DFEDTARU` | 2008-12-16 起。中点只是可关闭的参考线 |
| 衰退 | FRED `USREC` | 连续为 1 的月份，从首月月初画到末月月末 |
| 通胀、失业率 | 已收集的 FRED 月度序列 | 同比按日历月计算，缺月不跨月补 |
| 新增非农 | BLS `CES0000000001`，与 FRED `PAYEMS` 同源 | 就业人数的月差，单位千人 |
| 国债收益率与利差 | H.15 二年期、十年期营业日收益率；利差为两者同日相减 | 定义与 FRED `DGS2`、`DGS10`、`T10Y2Y` 相同 |
| 会议 | [历史档案](https://www.federalreserve.gov/monetarypolicy/fomc_historical_year.htm) 与 [近期日历](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) | 会议标记用结束日，政策动作优先用公告日，阶梯用目标序列首次出现新水平的日期 |
| 主席 | [理事会成员表](https://www.federalreserve.gov/aboutthefed/bios/board/boardmembership.htm) | 只画主席，空档不填 |

月度序列是最新修订值，图下有“不能代表会议当日已知信息”的提示。有效利率的日常波动不用来判断加息或降息。月均和日度用图表标题旁的「月均｜日度」切换，地址栏参数是 `rateFreq=monthly` 或 `rateFreq=daily`。旧链接没有这个参数时打开月均。

初请失业金（FRED `ICSA`）在能下载到官方 CSV 时进入选择器。下载失败或快照为空时，选择器禁用该项并写明原因，主图不受影响。

## 拐点

全历史先算，再按当前视窗筛选。拖动和缩放不改变已有标签。

1. 只把方向明确的目标变化放进政策动作。维持不变不切断一轮。
2. 上下限同幅移动时，幅度就是这个移动。单一点改成区间、或区间宽度变化时，没有唯一幅度就留空，不用中点差冒充。
3. 连续同向动作算一轮。第一次反向动作开启新一轮，并把上一轮最后一个同向动作标为末次。只有一次动作的一轮可以同时是首次和末次。
4. 资料从中间开始、看不出前一个方向时，标为首个可见动作，不把它当成周期起点。
5. 最新一轮还没有反向动作时，只标最近一次。末次是事后确认。

例外写在 `data/config/overrides.json`，不写进图表组件。2008-12-16 的声明只建立 0%–0.25% 区间，没有给出唯一的联邦基金利率基点；同页 75 个基点是贴现率。

## 原文与导入

原始目录放在 `data/inbox/`，已被忽略。映射表必须写明会议、类型、日期和文件名，不能只靠接近的日期归档。

```bash
python3 scripts/import_documents.py \
  --input data/inbox \
  --map data/config/document-map.example.csv \
  --out data/imported
```

示例映射见 `data/config/document-map.example.csv`。重复运行会按内容哈希去重；同一会议、同一类型但文本不同会留下冲突，并保留先导入的文件。HTML 会去掉脚本后再保存。

构建时，资料包里文件名带有完整 `YYYYMMDD`、且该日期只对应一场会议的文本会挂上去。对不上的文件留在覆盖报告的说明里，不会就近塞进别的会议。

## 新增一个指标

指标在 `data/config/indicators.json`。已有序列支持水平、同比、月差和月差的三个月均值。增加“非农就业总人数”时，配置里已经有 `payems_level`，它使用 `PAYEMS` 原值，默认不进副图。要再加一个同类指标，追加一条配置后运行：

```bash
python3 scripts/update_data.py --offline
```

图表组件不用改。页面上的“添加指标”会读新的目录。

## 部署

`.github/workflows/pages.yml`：拉取请求只做测试和构建。推到 `main`、手动触发和每天 14:30 UTC 的定时任务，在测试通过后发布 GitHub Pages。定时刷新如果抓取失败，会退回上一次提交的快照，不用空数据覆盖站点。

仓库页是 `https://cool1990.github.io/fed-policy-explorer/`。Pages 来源是 GitHub Actions。推到 `main` 后由工作流发布；拉取请求只跑测试和构建，不部署。本次改动在独立分支上，合并前线上仍是上一版。

## 覆盖

截至这次构建：

- 有效利率：1954-07-01 至 2026-12-11，营业日
- 目标区间：2008-12-16 的 0%–0.25%，至 2026-12-14 的 4.00%–4.25%
- 会议 905 场，其中调息动作匹配到会议 141 次，另有 45 次目标变化没有对应会议，按生效日单独标出
- 声明全文 192，纪要或历史记录全文 42。完整中文总结只计已写好的中文决策与经济判断；声明摘录另行计数，不再算进总结。分年数字见 `docs/coverage-v1.1.md`
- 1954 至 2026 的会议年份没有整年缺失
- 四次重点会议可以在站内读声明、纪要和带段落位置的中文总结：2022-03-16、2023-07-26、2024-07-31、2024-09-18

2022-03-16 是加息 25 bp，标为首次。2023-07-26 是加息 25 bp 至 5.25%–5.50%，在包含 2024-09-18 降息的全样本里标为末次。2024-07-31 维持 5.25%–5.50%。2024-09-18 降息 50 bp 至 4.75%–5.00%，标为首次。只截到 2024 年 7 月时，算法不会把 2023-07-26 提前标成末次。

## P1 数据接入

Pages 构建前从 cool1990/Macro-Data-Hub 的 api/v1/fed 导入数据，验证后用同一份构建产物部署。线上 hub.json 记录成功导入的清单哈希。拉取或校验失败时使用仓库内置快照并输出警告。历史年度 TypeScript 文件作为旧档，现行会议摘要来自 summaries.json。旧站采集脚本仅供手工维护。

本地在干净工作树内执行 python3 scripts/install_hub.py ../Macro-Data-Hub 后运行 npm run build。导入会覆盖本地数据文件。
