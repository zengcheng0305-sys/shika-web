# SubCard 官网 / 法律页面

GitHub Pages 静态站，供 App Store / TestFlight 使用：

- 隐私政策：`/sub-privacy.html`
- 使用条款：`/sub-terms.html`
- 支持页面：`/sub-support.html`

## 自定义域名 `shika.app`

1. 仓库 Settings → Pages → Custom domain 填 `shika.app` 并勾选 Enforce HTTPS
2. Cloudflare DNS：
   - `@`（根域名）CNAME → `<username>.github.io`（开启 DNS only 或按 GitHub 文档用 A 记录）
   - `www` CNAME → `<username>.github.io`
3. 关闭 Cloudflare 上指向占位页 / 其它站点的旧规则与 Page Rules

GitHub Pages 推荐 A 记录：

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

AAAA：

```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```
