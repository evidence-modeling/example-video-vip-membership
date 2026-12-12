# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

<a id="journey-auto-renewal-enrollment"></a>

## 签署并开通自动续费

起点故事 [`auto-renewal-enrollment`](story.md#story-auto-renewal-enrollment)

```mermaid
flowchart TD
  s1["1. 个人会员 · 视频会员订阅协议"]
  s2["2. 续费订户 · 自动续费服务规则"]
  s1 --> s2
  s3["3. 续费订户 · 自动续费开通申请"]
  s2 --> s3
  s4["4. 续费服务商 · 自动续费开通确认"]
  s3 --> s4
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-auto-renewal-enrollment-step-1"></a>1 | 会员服务协议 · [签署视频会员订阅协议](story.md#story-membership-agreement) | `membership-agreement#join` | 个人会员 · 视频会员订阅协议 | [`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership` |
| <a id="journey-auto-renewal-enrollment-step-2"></a>2 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#terms` | 续费订户 · 自动续费服务规则 | [`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal` |
| <a id="journey-auto-renewal-enrollment-step-3"></a>3 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enroll` | 续费订户 · 自动续费开通申请 | [`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll` |
| <a id="journey-auto-renewal-enrollment-step-4"></a>4 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enabled` | 续费服务商 · 自动续费开通确认 | [`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll` |

<a id="journey-stop-auto-renewal"></a>

## 关闭自动续费

起点故事 [`stop-auto-renewal`](story.md#story-stop-auto-renewal)

```mermaid
flowchart TD
  s1["1. 个人会员 · 视频会员订阅协议"]
  s2["2. 续费订户 · 自动续费服务规则"]
  s1 --> s2
  s3["3. 续费订户 · 自动续费开通申请"]
  s2 --> s3
  s4["4. 续费服务商 · 自动续费开通确认"]
  s3 --> s4
  s5["5. 会员服务商 · 充值申请"]
  s4 --> s5
  s6["6. 续费服务商 · 充值确认"]
  s5 --> s6
  s7["7. 个人会员 · 会员权益开通申请"]
  s6 --> s7
  s8["8. 会员服务商 · 会员权益开通回执"]
  s7 --> s8
  s9["9. 续费订户 · 自动续费退订申请"]
  s8 --> s9
  s10["10. 续费服务商 · 自动续费关闭确认"]
  s9 --> s10
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-stop-auto-renewal-step-1"></a>1 | 会员服务协议 · [签署视频会员订阅协议](story.md#story-membership-agreement) | `membership-agreement#join` | 个人会员 · 视频会员订阅协议 | [`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership` |
| <a id="journey-stop-auto-renewal-step-2"></a>2 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#terms` | 续费订户 · 自动续费服务规则 | [`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal` |
| <a id="journey-stop-auto-renewal-step-3"></a>3 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enroll` | 续费订户 · 自动续费开通申请 | [`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll` |
| <a id="journey-stop-auto-renewal-step-4"></a>4 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enabled` | 续费服务商 · 自动续费开通确认 | [`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll` |
| <a id="journey-stop-auto-renewal-step-5"></a>5 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#charge` | 会员服务商 · 充值申请 | [`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge` |
| <a id="journey-stop-auto-renewal-step-6"></a>6 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#debit-proof` | 续费服务商 · 充值确认 | 旅程提供方 [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit` |
| <a id="journey-stop-auto-renewal-step-7"></a>7 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activate` | 个人会员 · 会员权益开通申请 | [`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation` |
| <a id="journey-stop-auto-renewal-step-8"></a>8 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activated` | 会员服务商 · 会员权益开通回执 | [`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation` |
| <a id="journey-stop-auto-renewal-step-9"></a>9 | 会员自动续费 · [关闭自动续费](story.md#story-stop-auto-renewal) | `stop-auto-renewal#stop` | 续费订户 · 自动续费退订申请 | [`requestRequestStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal.json#/post) · `ev:request-stop-renewal` |
| <a id="journey-stop-auto-renewal-step-10"></a>10 | 会员自动续费 · [关闭自动续费](story.md#story-stop-auto-renewal) | `stop-auto-renewal#stopped` | 续费服务商 · 自动续费关闭确认 | [`confirmConfirmationStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal--confirmation.json#/post) · `ev:confirm-stop-renewal` |

<a id="journey-cooling-off-refund"></a>

## 关闭续费并处理冷静期退款

起点故事 [`cooling-off-refund-core`](story.md#story-cooling-off-refund-core)

- 角色绑定 `activation-core#debit-proof` → [`first-auto-debit#paid`](story.md#story-first-auto-debit) · `recharge` ← `charge` · `authorization` ← `auto-renewal-enrollment#enabled`

```mermaid
flowchart TD
  s1["1. 个人会员 · 视频会员订阅协议"]
  s2["2. 续费订户 · 自动续费服务规则"]
  s1 --> s2
  s3["3. 续费订户 · 自动续费开通申请"]
  s2 --> s3
  s4["4. 续费服务商 · 自动续费开通确认"]
  s3 --> s4
  s5["5. 会员服务商 · 充值申请"]
  s4 --> s5
  s6["6. 续费服务商 · 自动代扣申请"]
  s5 --> s6
  s7["7. 支付通道 · 自动代扣确认"]
  s6 --> s7
  s8["8. 个人会员 · 会员权益开通申请"]
  s7 --> s8
  s9["9. 会员服务商 · 会员权益开通回执"]
  s8 --> s9
  s10["10. 续费订户 · 自动续费退订申请"]
  s9 --> s10
  s11["11. 续费服务商 · 自动续费关闭确认"]
  s10 --> s11
  s12["12. 个人会员 · 会员退订退款申请"]
  s11 --> s12
  s13["13. 会员服务商 · 原路退款回执"]
  s12 --> s13
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-cooling-off-refund-step-1"></a>1 | 会员服务协议 · [签署视频会员订阅协议](story.md#story-membership-agreement) | `membership-agreement#join` | 个人会员 · 视频会员订阅协议 | [`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership` |
| <a id="journey-cooling-off-refund-step-2"></a>2 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#terms` | 续费订户 · 自动续费服务规则 | [`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal` |
| <a id="journey-cooling-off-refund-step-3"></a>3 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enroll` | 续费订户 · 自动续费开通申请 | [`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll` |
| <a id="journey-cooling-off-refund-step-4"></a>4 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enabled` | 续费服务商 · 自动续费开通确认 | [`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll` |
| <a id="journey-cooling-off-refund-step-5"></a>5 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#charge` | 会员服务商 · 充值申请 | [`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge` |
| <a id="journey-cooling-off-refund-step-6"></a>6 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#debit` | 续费服务商 · 自动代扣申请 | [`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit` |
| <a id="journey-cooling-off-refund-step-7"></a>7 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#paid` | 支付通道 · 自动代扣确认 | [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit` |
| <a id="journey-cooling-off-refund-step-8"></a>8 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activate` | 个人会员 · 会员权益开通申请 | [`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation` |
| <a id="journey-cooling-off-refund-step-9"></a>9 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activated` | 会员服务商 · 会员权益开通回执 | [`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation` |
| <a id="journey-cooling-off-refund-step-10"></a>10 | 会员自动续费 · [关闭自动续费](story.md#story-stop-auto-renewal) | `stop-auto-renewal#stop` | 续费订户 · 自动续费退订申请 | [`requestRequestStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal.json#/post) · `ev:request-stop-renewal` |
| <a id="journey-cooling-off-refund-step-11"></a>11 | 会员自动续费 · [关闭自动续费](story.md#story-stop-auto-renewal) | `stop-auto-renewal#stopped` | 续费服务商 · 自动续费关闭确认 | [`confirmConfirmationStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal--confirmation.json#/post) · `ev:confirm-stop-renewal` |
| <a id="journey-cooling-off-refund-step-12"></a>12 | 会员服务协议 · [冷静期会员退款](story.md#story-cooling-off-refund-core) | `cooling-off-refund-core#cancel` | 个人会员 · 会员退订退款申请 | [`requestRequestRefund`](../delivery/release/paths/memberships--contractId--refund.json#/post) · `ev:request-refund` |
| <a id="journey-cooling-off-refund-step-13"></a>13 | 会员服务协议 · [冷静期会员退款](story.md#story-cooling-off-refund-core) | `cooling-off-refund-core#refund` | 会员服务商 · 原路退款回执 | [`confirmConfirmationRefund`](../delivery/release/paths/memberships--contractId--refund--confirmation.json#/post) · `ev:confirm-refund` |

<a id="journey-purchase-and-activate"></a>

## 首期订购与权益开通

起点故事 [`activation-core`](story.md#story-activation-core)

- 角色绑定 `activation-core#debit-proof` → [`first-auto-debit#paid`](story.md#story-first-auto-debit) · `recharge` ← `charge` · `authorization` ← `auto-renewal-enrollment#enabled`

```mermaid
flowchart TD
  s1["1. 个人会员 · 视频会员订阅协议"]
  s2["2. 续费订户 · 自动续费服务规则"]
  s1 --> s2
  s3["3. 续费订户 · 自动续费开通申请"]
  s2 --> s3
  s4["4. 续费服务商 · 自动续费开通确认"]
  s3 --> s4
  s5["5. 会员服务商 · 充值申请"]
  s4 --> s5
  s6["6. 续费服务商 · 自动代扣申请"]
  s5 --> s6
  s7["7. 支付通道 · 自动代扣确认"]
  s6 --> s7
  s8["8. 个人会员 · 会员权益开通申请"]
  s7 --> s8
  s9["9. 会员服务商 · 会员权益开通回执"]
  s8 --> s9
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-purchase-and-activate-step-1"></a>1 | 会员服务协议 · [签署视频会员订阅协议](story.md#story-membership-agreement) | `membership-agreement#join` | 个人会员 · 视频会员订阅协议 | [`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership` |
| <a id="journey-purchase-and-activate-step-2"></a>2 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#terms` | 续费订户 · 自动续费服务规则 | [`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal` |
| <a id="journey-purchase-and-activate-step-3"></a>3 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enroll` | 续费订户 · 自动续费开通申请 | [`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll` |
| <a id="journey-purchase-and-activate-step-4"></a>4 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enabled` | 续费服务商 · 自动续费开通确认 | [`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll` |
| <a id="journey-purchase-and-activate-step-5"></a>5 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#charge` | 会员服务商 · 充值申请 | [`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge` |
| <a id="journey-purchase-and-activate-step-6"></a>6 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#debit` | 续费服务商 · 自动代扣申请 | [`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit` |
| <a id="journey-purchase-and-activate-step-7"></a>7 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#paid` | 支付通道 · 自动代扣确认 | [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit` |
| <a id="journey-purchase-and-activate-step-8"></a>8 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activate` | 个人会员 · 会员权益开通申请 | [`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation` |
| <a id="journey-purchase-and-activate-step-9"></a>9 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activated` | 会员服务商 · 会员权益开通回执 | [`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation` |

<a id="journey-renew-membership"></a>

## 会员自动续期

起点故事 [`renewal-core`](story.md#story-renewal-core)

- 角色绑定 `activation-core#debit-proof` → [`first-auto-debit#paid`](story.md#story-first-auto-debit) · `recharge` ← `charge` · `authorization` ← `auto-renewal-enrollment#enabled`
- 角色绑定 `renewal-core#debit-proof` → [`next-auto-debit#next-paid`](story.md#story-next-auto-debit) · `recharge` ← `next-charge` · `authorization` ← `auto-renewal-enrollment#enabled`

```mermaid
flowchart TD
  s1["1. 个人会员 · 视频会员订阅协议"]
  s2["2. 续费订户 · 自动续费服务规则"]
  s1 --> s2
  s3["3. 续费订户 · 自动续费开通申请"]
  s2 --> s3
  s4["4. 续费服务商 · 自动续费开通确认"]
  s3 --> s4
  s5["5. 会员服务商 · 充值申请"]
  s4 --> s5
  s6["6. 续费服务商 · 自动代扣申请"]
  s5 --> s6
  s7["7. 支付通道 · 自动代扣确认"]
  s6 --> s7
  s8["8. 个人会员 · 会员权益开通申请"]
  s7 --> s8
  s9["9. 会员服务商 · 会员权益开通回执"]
  s8 --> s9
  s10["10. 会员服务商 · 充值申请"]
  s9 --> s10
  s11["11. 续费服务商 · 自动代扣申请"]
  s10 --> s11
  s12["12. 支付通道 · 自动代扣确认"]
  s11 --> s12
  s13["13. 个人会员 · 会员续费申请"]
  s12 --> s13
  s14["14. 会员服务商 · 会员续期回执"]
  s13 --> s14
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-renew-membership-step-1"></a>1 | 会员服务协议 · [签署视频会员订阅协议](story.md#story-membership-agreement) | `membership-agreement#join` | 个人会员 · 视频会员订阅协议 | [`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership` |
| <a id="journey-renew-membership-step-2"></a>2 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#terms` | 续费订户 · 自动续费服务规则 | [`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal` |
| <a id="journey-renew-membership-step-3"></a>3 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enroll` | 续费订户 · 自动续费开通申请 | [`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll` |
| <a id="journey-renew-membership-step-4"></a>4 | 会员自动续费 · [签署并开通自动续费](story.md#story-auto-renewal-enrollment) | `auto-renewal-enrollment#enabled` | 续费服务商 · 自动续费开通确认 | [`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll` |
| <a id="journey-renew-membership-step-5"></a>5 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#charge` | 会员服务商 · 充值申请 | [`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge` |
| <a id="journey-renew-membership-step-6"></a>6 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#debit` | 续费服务商 · 自动代扣申请 | [`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit` |
| <a id="journey-renew-membership-step-7"></a>7 | 会员自动续费 · [首期自动扣款](story.md#story-first-auto-debit) | `activation-core/@debit-proof/first-auto-debit#paid` | 支付通道 · 自动代扣确认 | [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit` |
| <a id="journey-renew-membership-step-8"></a>8 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activate` | 个人会员 · 会员权益开通申请 | [`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation` |
| <a id="journey-renew-membership-step-9"></a>9 | 会员服务协议 · [会员首期充值和权益开通](story.md#story-activation-core) | `activation-core#activated` | 会员服务商 · 会员权益开通回执 | [`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation` |
| <a id="journey-renew-membership-step-10"></a>10 | 会员服务协议 · [会员次期充值和续期](story.md#story-renewal-core) | `renewal-core#next-charge` | 会员服务商 · 充值申请 | [`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge` |
| <a id="journey-renew-membership-step-11"></a>11 | 会员自动续费 · [次期自动扣款](story.md#story-next-auto-debit) | `renewal-core/@debit-proof/next-auto-debit#next-debit` | 续费服务商 · 自动代扣申请 | [`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit` |
| <a id="journey-renew-membership-step-12"></a>12 | 会员自动续费 · [次期自动扣款](story.md#story-next-auto-debit) | `renewal-core/@debit-proof/next-auto-debit#next-paid` | 支付通道 · 自动代扣确认 | [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit` |
| <a id="journey-renew-membership-step-13"></a>13 | 会员服务协议 · [会员次期充值和续期](story.md#story-renewal-core) | `renewal-core#renew` | 个人会员 · 会员续费申请 | [`requestRequestRenewal`](../delivery/release/paths/memberships--contractId--renewals.json#/post) · `ev:request-renewal` |
| <a id="journey-renew-membership-step-14"></a>14 | 会员服务协议 · [会员次期充值和续期](story.md#story-renewal-core) | `renewal-core#renewed` | 会员服务商 · 会员续期回执 | [`confirmConfirmationRenewal`](../delivery/release/paths/renewal-requests--renewalRequestId--confirmation.json#/post) · `ev:confirm-renewal` |
