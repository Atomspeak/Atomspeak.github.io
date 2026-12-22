# 极简沟通 · Atomspeak

> 《极简沟通》（*Minimalist Communication*）中英双语官方静态主页。  
> Official bilingual static homepage for *Minimalist Communication* by **Zhang Ling (张零)**.

- **在线访问 / Live Site**：[https://atomspeak.github.io/](https://atomspeak.github.io/)（英文直达：[https://atomspeak.github.io/?lang=en](https://atomspeak.github.io/?lang=en)）
- **公开判断资产 / Public `.kdna` Judgment Assets (`v1.1.0` · `zh-CN` & `en`)**：[https://github.com/Atomspeak/atomspeak-kdna](https://github.com/Atomspeak/atomspeak-kdna)（[English README](https://github.com/Atomspeak/atomspeak-kdna/blob/main/README.en.md) · `CC BY-NC-SA 4.0` 免费非商业公开共享；底层协议与 `@aikdna/kdna-cli@0.47.12` / `@aikdna/kdna-mcp-server@0.9.4` 属 `Apache-2.0` 开源）
- **开放格式与阅读器 / KDNA Format & Reader**：[https://aikdna.com/](https://aikdna.com/)（国内镜像：[https://aikdna.cn/](https://aikdna.cn/) · 最新桌面版 [KDNA Reader `v0.3.11-build38`](https://github.com/aikdna/kdna-reader-releases/releases/tag/v0.3.11-build38)）

---

## 架构特点 · Architecture

- **零构建纯静态（Zero-Build Static）**：纯原生 HTML5、CSS3 与轻量无依赖 JavaScript，无外部字体或第三方 CDN 依赖，全球与中国大陆均可瞬时直开。
- **即时中英双语（Bilingual `zh-CN` / `en`）**：默认简体中文，支持顶栏一键切换、URL `?lang=en` / `?lang=zh` 参数直达与本地偏好记忆，同步切换页面元信息、全部章节与 3 张内联精绘 SVG 模型图示。
- **自动化部署（GitHub Actions Pages）**：通过 `.github/workflows/pages.yml` 监听 `master` 分支，先执行静态校验与外链白名单检查，再部署纯静态产物至 GitHub Pages；内置自注销 `sw.js` 清理历史缓存。

## 目录结构 · Repository Layout

```text
.
├── .github/workflows/pages.yml  # 静态校验 + GitHub Pages 自动部署（master）
├── .nojekyll                    # 禁用 Jekyll 构建
├── index.html                   # 中英双语旗舰主页与 3 张内联 SVG 模型图
├── 404.html                     # 双语 404 回导页
├── sw.js                        # 清理旧站 Service Worker 缓存的自注销脚本
├── robots.txt                   # 爬虫规则
├── sitemap.xml                  # 站点地图
├── assets/
│   ├── styles.css               # 瑞士现代主义编辑设计系统样式
│   ├── app.js                   # 双语切换、响应式导航、CLI 一键复制与动效控制
│   └── favicon.svg              # 矢量站点图标
├── LICENSE                      # CC BY-NC-SA 4.0 + 张零独家商业版权声明
└── README.md
```

## 本地预览 · Local Preview

任意静态文件服务器均可直接预览，无需安装依赖：

```bash
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080/ （中文）或 http://127.0.0.1:8080/?lang=en （英文）
```

## 版权与许可 · License

- **《极简沟通》全部原创内容与模型图示**：依据 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 免费非商业公开发布与署名共享（因含非商业限制条款，属于免费非商业开放内容许可，不称作 OSI 定义下的商业开源许可）；**全部著作权与独家商业版权归原作者张零（Zhang Ling）独有**。商业授权与合规联系：`hi@aikdna.com`。
- **底层协议与站点代码区隔**：`.kdna` 开放文件格式规范与 AIKDNA 参考工具链另由各自独立仓库依据 OSI 认可的 `Apache-2.0` 开源许可治理；本仓库纯展示基础设施代码单独适用 MIT 许可。完整许可与第三方归功说明见 [LICENSE](./LICENSE)。
