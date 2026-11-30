# 在线视频会员订阅服务

同一份协议下，支付成功、权益开通和下一期续订分别产生凭证。退订时，服务商需要找到原支付流水，核对实付金额与冷静期。

| 会员服务协议中的参与方 | 权责与凭证 |
| --- | --- |
| 个人会员 | 签订套餐，支付会员费，申请开通、续费或退订。 |
| 视频服务商 | 收取会员费，签发权益回执，按原支付流水办理退款。 |
| 支付通道 | 用 `role.payment-channel` 回调确认支付，记录支付流水号和实收金额。 |

## 故事演练

- `purchase-and-activate` 中，首期实付 3,000 分。6 月 1 日 10 时（UTC）开通 30 天套餐，首期到 7 月 1 日 10 时届满。会员在到期前支付第二期费用，权益延长至 7 月 31 日 10 时。
- `cooling-off-refund` 从首期开通回执 `activated` 分叉。会员在支付后第 48 小时退订，仍在七天冷静期内。申请 3,500 分会返回 HTTP 422，按实付 3,000 分申请后取得原路退款回执，流水号为 `txn-first-period`。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/video-vip-membership --scope context.membership-service
pnpm evidence story --workspace examples/video-vip-membership --flow cooling-off-refund --no-ai
pnpm evidence export --workspace examples/video-vip-membership --verify
```

建模参考见 [面向业务设计](https://github.com/Business-Oriented-Design/business-oriented.design) 和 [业务建模直播加餐](https://time.geekbang.org/column/article/464880)。
