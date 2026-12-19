

# BD1FUF 业余无线电台站主页

这是 BD1FUF 业余无线电台站的个人主页，使用纯 HTML、CSS 和 JavaScript 实现，可直接部署到 GitHub Pages。

## 台站信息

- 呼号：BD1FUF
- 网格坐标：ON80FG
- 台站类型：手持台
- 使用中继台：BY1CP
- 工作频率：439.250 MHz
- 频差：-6.95 MHz
- 发射亚音：97.4 Hz

## 页面内容

- 台站信息与中继台参数
- UTC 实时时钟
- 从 `qso-log.json` 读取并展示通联日志
- 单张 QSL 卡片展示
- 联系入口
- 桌面端与移动端自适应布局

## 联系方式

- 邮箱：jesse201012142@outlook.com

## 更新通联日志

编辑网站根目录下的 `qso-log.json`，在 `logs` 数组中添加、修改或删除记录。保存并部署后，主页会自动显示文件中的日志。日期建议使用 UTC 时间。

```json
{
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

没有记录时保留空数组 `"logs": []`。本页面是静态网站，日志数据公开可见；请勿在记录中填写私人信息。

## 本地预览

在项目目录中运行：

```powershell
python -m http.server 4173
```

然后访问：

```text
http://127.0.0.1:4173/
```

必须通过本地 HTTP 服务预览；直接双击 HTML 文件会因浏览器限制而无法读取 JSON。
