# 在线视频会员订阅与自动续费

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch video-vip-membership
pnpm nx build cli
```

## 业务背景

会员服务协议管理充值、观看权益和退款，自动续费服务规则记录会员授权、逐期扣款和关闭授权。两份协议都指向同一视频会员套餐。首期和次期各有独立的充值申请，可按申请编号查到对应的支付流水。

## 核心建模模式

| 协议     | 权责与凭证                                                                                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 会员服务 | 视频服务商发起 `request.recharge`，由本协议的 `role.recharge-confirmation` 收取到账依据。会员申请开通时引用权益角色，权益计算器按套餐和开通起算时间核定权益截止时间。 |
| 自动续费 | 续费订户授权后，服务商逐期申请扣款。支付通道以 `role.payment-channel` 回调 `confirmation.auto-debit`，这张回执同时扮演主协议的充值确认。关闭授权后不能再代扣。        |

- **两类 `plays_role` 统一投影**：同一位「订阅用户」在两份协议中分别担任 `个人会员` 与 `续费订户`（`Party → role.party`），画布同时高亮收发双方的 `party_link`；`自动代扣确认` 通过 `plays_role` 扮演主协议的 `充值确认`（`Evidence → role.evidence`），故事与 CLI 报告直接标注 `自动代扣确认（扮演：充值确认）`，首期与二期按因果顺序各自独立闭合对应的《充值申请》，不额外拆分虚拟步骤。
- `auto-renewal-enrollment` 提供已授权的前置事实。`purchase-and-activate` 记录首期扣款 3,000 分和 6 月 1 日 10 时（UTC）开通；`renew-membership` 引用首期故事，依据第二笔流水 `txn-next-period` 将权益延长至 7 月 31 日 10 时。支付通道超时的 HTTP 503 在验收层依据能力错误声明自动派生。
- `cooling-off-refund` 引用首期开通回执 `activated`，按约定办理退订。会员先关闭自动续费，再在支付后第 48 小时申请退款。按实付 3,000 分申请并取得原路退款回执，流水号为 `txn-first-period`。超额申请 3,500 分返回 HTTP 422，由 `rule.refund-eligible` 的规则反例验证。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收计划](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令。

```sh
pnpm evidence check --workspace examples/video-vip-membership --scope 4bedbc80-0c2a-5cdd-83ba-79a773c95fbb --scope 42eeb3c9-671f-57ec-8d84-75873a4801bb
pnpm evidence story --workspace examples/video-vip-membership --flow cooling-off-refund
pnpm evidence export --workspace examples/video-vip-membership --verify
```

## 在桌面端体验

打开 `examples/video-vip-membership`，按 `Cmd/Ctrl+3` 进入业务流。分别播放 `purchase-and-activate` 与 `renew-membership`，查看《自动代扣确认》如何扮演《充值确认》并闭合各自的充值申请。再切换到 `cooling-off-refund`，核对退款流水号；通道超时与超额退款的拒收用例在交付中心查看。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
