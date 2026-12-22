<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/logo-dark.svg" />
    <img src="./docs/logo-light.svg" alt="JSON For You" height="128" />
  </picture>
</p>

<h1 align="center">JSON For You</h1>

<p align="center">
  在线 JSON 可视化与处理工具：格式化、排序、jq / JSONPath 查询、结构化对比，支持图视图和表格视图。
  <br />
  基于 <a href="https://github.com/loggerhead/json4u">loggerhead/json4u</a> 的个人自用版，静态部署在 GitHub Pages。
</p>

<p align="center">
  <a href="https://boommanpro.github.io/json4u/editor"><b>立即使用</b></a>
  ·
  <a href="https://boommanpro.github.io/json4u/tutorial">使用教程</a>
  ·
  <a href="https://github.com/loggerhead/json4u">上游项目</a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/license-Apache--2.0-d22128.svg" /></a>
  <a href="https://github.com/boommanpro/json4u/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/boommanpro/json4u/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://boommanpro.github.io/json4u/"><img alt="Demo: GitHub Pages" src="https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github" /></a>
  <img alt="GitHub stars" src="https://img.shields.io/github/stars/boommanpro/json4u?logo=github" />
  <img alt="Based on loggerhead/json4u" src="https://img.shields.io/badge/based%20on-loggerhead%2Fjson4u-4c8bf5?logo=github" />
</p>

## 截图

图视图：

![图视图](./docs/screenshots/graph.png)

表格视图：

![表格视图](./docs/screenshots/table.png)

## 功能

- **图视图 / 表格视图**：把 JSON 解析成可折叠的节点图，或展开成表格；支持搜索、双击编辑、复制 JSONPath。
- **格式化与压缩**：格式化、最小化、转义 / 反转义。
- **排序**：按键名升序 / 降序排序。
- **jq**：内置 jq（WebAssembly 版），直接写 filter 处理数据。
- **JSONPath**：按 JSONPath 过滤节点。
- **对比**：结构化对比和文本对比，可交换左右两侧。
- **导入 / 导出**：JSON、CSV。
- **辅助命令**：Python dict 转 JSON、URL 转 JSON、嵌套解析。
- **值预览**：时间戳、URL、图片、颜色、JWT、Base64 等常见格式的可视化预览。
- **URL 直传数据**：通过 URL 参数直接打开指定内容（见下文），可配合 Raycast 等启动器使用。

## 使用方式

在线地址：<https://boommanpro.github.io/json4u/editor>

### 通过 URL 直接打开数据

本项目在上游基础上增加了 `data` 参数：

| 写法                        | 说明                                            |
| --------------------------- | ----------------------------------------------- |
| `?data=<URL 编码后的 JSON>` | 打开编辑器并载入这段 JSON，载入后参数会自动清除 |
| `?data=copyFromClipboard`   | 打开编辑器并读取剪贴板里的内容                  |

示例：

- [打开一段示例数据](https://boommanpro.github.io/json4u/editor?data=%7B%22hello%22%3A%22world%22%7D)
- [读取剪贴板内容](https://boommanpro.github.io/json4u/editor?data=copyFromClipboard)：先复制内容再打开链接，首次使用需要允许浏览器读取剪贴板。

上游自带的 `json` 参数同样可用（参数会保留在地址栏）：`/editor?json={"hello":"world"}`。

> URL 长度有限，数据较大时请直接粘贴到编辑器。

## 与上游的差异

本项目是 [loggerhead/json4u](https://github.com/loggerhead/json4u) 的 fork，会跟进上游的更新，并保留以下改动：

- 增加 URL `data` 参数（见上文）。
- 使用 Next.js 静态导出，直接部署在 GitHub Pages，不需要服务器。
- 去掉 Google 统计等第三方脚本。

## 本地开发

环境要求：Node.js（建议 22）、pnpm 10.14.0（写在 `package.json` 的 `packageManager` 字段，corepack 会自动使用）。

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev # 启动开发服务器
pnpm test # 单元测试（vitest）
pnpm run lint # tsc + eslint + prettier
pnpm build # 静态导出到 dist/
```

## License

[Apache-2.0](./LICENSE) © 2022-Present [loggerhead](https://github.com/loggerhead)
