# BD1FUF 业余无线电台站主页

一个使用原生 HTML、CSS 和 JavaScript 构建的响应式个人主页，可部署到 GitHub Pages。

## 台站信息

- 呼号：BD1FUF
- 网格坐标：ON80FG
- 台站类型：手持台
- 使用中继台：BY1CP
- 工作频率：439.250 MHz
- 频差：-6.95 MHz
- 发射亚音：97.4 Hz
- 邮箱：jesse201012142@outlook.com

## 页面功能

- UTC 时钟与响应式台站资料
- 从 `qso-log.json` 读取通联日志
- QSL 卡片展示（`qsl1.jpg`）
- 邮件联系入口

## 编辑通联日志

编辑网站根目录下的 `qso-log.json`，在 `logs` 数组中添加、修改或删除记录。页面会展示数组中的通联记录。JSON 不支持注释，因此文件里的 `_comment` 是普通说明字段，不影响页面读取。

字段说明：

| 字段 | 含义 | 示例 |
| --- | --- | --- |
| `date` | 通联日期和时间，建议用 UTC | `2026-12-19 12:30 UTC` |
| `callsign` | 对方呼号 | `BG1ABC` |
| `frequency` | 通联频率 | `439.250 MHz` |
| `mode` | 通联模式 | `FM` |
| `report` | 信号报告 | `59/59` |
| `grid` | 对方网格坐标 | `ON80` |
| `notes` | 备注 | `通过 BY1CP 中继台通联` |

示例：

```json
{
  "_comment": "通联记录放在 logs 数组中；每个字段均可按需要填写。",
  "logs": [
    {
      "date": "2026-12-19 12:30 UTC",
      "callsign": "BG1ABC",
      "frequency": "439.250 MHz",
      "mode": "FM",
      "report": "59/59",
      "grid": "ON80",
      "notes": "通过 BY1CP 中继台通联"
    }
  ]
}
```

没有记录时使用 `"logs": []`。GitHub Pages 是静态网站，JSON 中的日志对网站访客公开；不要加入私人信息。

## 本地预览

需要使用 HTTP 服务来加载 JSON 文件，不能直接双击打开 HTML。进入项目目录后运行：

```powershell
python -m http.server 4173
```

然后访问 <http://127.0.0.1:4173/>。

## 部署到 GitHub Pages

将项目文件推送到仓库，并在 GitHub 仓库设置中启用 Pages，选择 `main` 分支作为发布来源。
