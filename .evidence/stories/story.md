# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **会员服务协议**
  - 会员首期充值和权益开通 \(activation\-core\)
    - 冷静期会员退款 \(cooling\-off\-refund\-core\) ← activation\-core\#activated
  - 签署视频会员订阅协议 \(membership\-agreement\)
  - 会员次期充值和续期 \(renewal\-core\)
- **会员自动续费**
  - 签署并开通自动续费 \(auto\-renewal\-enrollment\)
  - 首期自动扣款 \(first\-auto\-debit\)
  - 次期自动扣款 \(next\-auto\-debit\)
  - 关闭自动续费 \(stop\-auto\-renewal\)
- **端到端旅程（Journeys）**
  - 关闭续费并处理冷静期退款 \(cooling\-off\-refund\) ← activation\-core\#activated
  - 首期订购与权益开通 \(purchase\-and\-activate\)
  - 会员自动续期 \(renew\-membership\)

## 会员服务协议

<a id="story-activation-core"></a>

### 会员首期充值和权益开通

**端到端旅程** [关闭自动续费](journeys.md#journey-stop-auto-renewal-step-5) · [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-5) · [首期订购与权益开通](journeys.md#journey-purchase-and-activate-step-5) · [会员自动续期](journeys.md#journey-renew-membership-step-5)

**业务目标**：逐步核对会员首期充值和权益开通中的单据流转、经办责任与履约依据。

#### 1. 会员服务商发出《充值申请》

2026年6月1日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`


会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月1日 08:45 UTC
- 截止时间：2026年6月2日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待个人会员于2026年6月2日 08:45 UTC前接续充值确认。

#### 2. 续费服务商取得《充值确认》

2026年6月1日 09:00 UTC · 续费服务商（视频服务商）

旅程提供方 [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月1日 09:00 UTC，续费服务商取得《充值确认》。

##### 充值确认

> **协同待办**：待个人会员接续会员权益开通申请。

#### 3. 个人会员提交《会员权益开通申请》

2026年6月1日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation`

- **承接第 2 步**：续费服务商取得《充值确认》

个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

##### 会员权益开通申请

- 发起时间：2026年6月1日 10:00 UTC
- 截止时间：2026年6月2日 10:00 UTC（按「会员权益开通申请自发起起 24 小时有效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（由会员权益计算器的「核定会员权益期间」提供）

> **协同待办**：待会员服务商于2026年6月2日 10:00 UTC前接续会员权益开通回执。

#### 4. 会员服务商出具《会员权益开通回执》

2026年6月1日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation`

- **承接第 3 步**：个人会员提交《会员权益开通申请》

会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

##### 会员权益开通回执

- 确认时间：2026年6月1日 10:00 UTC
- 权益起始时间：2026年6月1日 10:00 UTC（按「权益在服务商确认开通时生效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（按「沿用开通申请核定的权益截止时间」自动核算）

<a id="story-cooling-off-refund-core"></a>

### 冷静期会员退款

**端到端旅程** [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-12)

**业务目标**：逐步核对冷静期会员退款中的单据流转、经办责任与履约依据。

#### 1. 个人会员提交《会员退订退款申请》

2026年6月3日 09:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestRefund`](../delivery/release/paths/memberships--contractId--refund.json#/post) · `ev:request-refund`


个人会员凭首期权益开通回执和续费关闭确认，向会员服务商提交《会员退订退款申请》，请求退回首期充值的30元。申请有效至6月8日 09:00（UTC）。

##### 会员退订退款申请

- 申请退款金额：¥30\.00
- 原充值申请编号：《充值申请》
- 发起时间：2026年6月3日 09:00 UTC
- 截止时间：2026年6月8日 09:00 UTC（按「冷静期自原支付成功起七天」自动核算）

> **协同待办**：待会员服务商于2026年6月8日 09:00 UTC前接续原路退款回执。

#### 2. 会员服务商出具《原路退款回执》

2026年6月3日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationRefund`](../delivery/release/paths/memberships--contractId--refund--confirmation.json#/post) · `ev:confirm-refund`

- **承接第 1 步**：个人会员提交《会员退订退款申请》

会员服务商按《会员退订退款申请》，沿首期付款流水退回30元。发给个人会员的《原路退款回执》载明了这笔退款对应的原交易。

##### 原路退款回执

- 确认时间：2026年6月3日 10:00 UTC
- 实际退款金额：¥30\.00（按「按申请金额原路退款，金额以实收会员费为上限」自动核算）
- 原支付流水号：txn\-first\-period（按「退款沿用原支付流水号」自动核算）

<a id="story-membership-agreement"></a>

### 签署视频会员订阅协议

**端到端旅程** [签署并开通自动续费](journeys.md#journey-auto-renewal-enrollment-step-1) · [关闭自动续费](journeys.md#journey-stop-auto-renewal-step-1) · [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-1) · [首期订购与权益开通](journeys.md#journey-purchase-and-activate-step-1) · [会员自动续期](journeys.md#journey-renew-membership-step-1)

**业务目标**：逐步核对签署视频会员订阅协议中的单据流转、经办责任与履约依据。

#### 1. 个人会员签署《视频会员订阅协议》

2026年6月1日 08:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership`

个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

##### 视频会员订阅协议

- 每期会员费：¥30\.00
- 套餐天数：30
- 所选套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:00 UTC

<a id="story-renewal-core"></a>

### 会员次期充值和续期

**端到端旅程** [会员自动续期](journeys.md#journey-renew-membership-step-10)

**业务目标**：逐步核对会员次期充值和续期中的单据流转、经办责任与履约依据。

#### 1. 会员服务商发出《充值申请》

2026年6月30日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`


会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付第二期会员费30元，并以《充值确认》为付款凭据。申请有效至7月1日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月30日 08:45 UTC
- 截止时间：2026年7月1日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待个人会员于2026年7月1日 08:45 UTC前接续充值确认。

#### 2. 续费服务商取得《充值确认》

2026年6月30日 09:00 UTC · 续费服务商（视频服务商）

旅程提供方 [`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月30日 09:00 UTC，续费服务商取得《充值确认》。

##### 充值确认

> **协同待办**：待个人会员接续会员续费申请。

#### 3. 个人会员提交《会员续费申请》

2026年6月30日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestRenewal`](../delivery/release/paths/memberships--contractId--renewals.json#/post) · `ev:request-renewal`

- **承接第 2 步**：续费服务商取得《充值确认》

个人会员以第二期《自动代扣确认》作为本期《充值确认》，连同首期《会员权益开通回执》一起向会员服务商提交《会员续费申请》。这份第二期续费申请有效至7月1日 10:00（UTC）。

##### 会员续费申请

- 续订期次：2
- 续订期充值申请编号：《充值申请》
- 发起时间：2026年6月30日 10:00 UTC
- 截止时间：2026年7月1日 10:00 UTC（按「会员续费申请自发起起 24 小时有效」自动核算）

> **协同待办**：待会员服务商于2026年7月1日 10:00 UTC前接续会员续期回执。

#### 4. 会员服务商出具《会员续期回执》

2026年6月30日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationRenewal`](../delivery/release/paths/renewal-requests--renewalRequestId--confirmation.json#/post) · `ev:confirm-renewal`

- **承接第 3 步**：个人会员提交《会员续费申请》

会员服务商按第二期《会员续费申请》向个人会员出具《会员续期回执》。回执登记了本期实付的30元，会员有效期延至7月31日 10:00（UTC）。

##### 会员续期回执

- 确认时间：2026年6月30日 10:00 UTC
- 续费实收金额：¥30\.00（按「按续订期充值编号提取对应扣款回执的实收金额」自动核算）
- 续费支付流水号：txn\-next\-period（按「按续订期充值编号提取对应扣款回执的流水号」自动核算）
- 续期后的截止时间：2026年7月31日 10:00 UTC（按「按首期生效时间、续订期次及每期天数计算新的到期时间」自动核算）

## 会员自动续费

<a id="story-auto-renewal-enrollment"></a>

### 签署并开通自动续费

**端到端旅程** [签署并开通自动续费](journeys.md#journey-auto-renewal-enrollment) · [关闭自动续费](journeys.md#journey-stop-auto-renewal-step-2) · [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-2) · [首期订购与权益开通](journeys.md#journey-purchase-and-activate-step-2) · [会员自动续期](journeys.md#journey-renew-membership-step-2)

**业务目标**：逐步核对签署并开通自动续费中的单据流转、经办责任与履约依据。

#### 1. 续费订户签署《自动续费服务规则》

2026年6月1日 08:05 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal`


续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

##### 自动续费服务规则

- 授权续费的会员协议编号：《视频会员订阅协议》
- 授权续费的套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:05 UTC

> **协同待办**：待续费订户接续自动续费开通申请。

#### 2. 续费订户提交《自动续费开通申请》

2026年6月1日 08:10 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll`

- **承接第 1 步**：续费订户签署《自动续费服务规则》

续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

##### 自动续费开通申请

- 发起时间：2026年6月1日 08:10 UTC
- 截止时间：2026年6月2日 08:10 UTC（按「自动续费开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月2日 08:10 UTC前接续自动续费开通确认。

#### 3. 续费服务商出具《自动续费开通确认》

2026年6月1日 08:15 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll`

- **承接第 2 步**：续费订户提交《自动续费开通申请》

续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

##### 自动续费开通确认

- 确认时间：2026年6月1日 08:15 UTC

<a id="story-first-auto-debit"></a>

### 首期自动扣款

**端到端旅程** [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-6) · [首期订购与权益开通](journeys.md#journey-purchase-and-activate-step-6) · [会员自动续期](journeys.md#journey-renew-membership-step-6)

**业务目标**：逐步核对首期自动扣款中的单据流转、经办责任与履约依据。

#### 1. 续费服务商提交《自动代扣申请》

2026年6月1日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

2026年6月1日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：purchase\-and\-activate\-charge
- 发起时间：2026年6月1日 08:50 UTC
- 已开通的续费授权编号：purchase\-and\-activate\-enabled（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年6月2日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月1日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 1 步**：续费服务商提交《自动代扣申请》

支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn\-first\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月1日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：purchase\-and\-activate\-charge（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-first\-period（由支付通道的「执行自动代扣」提供）

<a id="story-next-auto-debit"></a>

### 次期自动扣款

**端到端旅程** [会员自动续期](journeys.md#journey-renew-membership-step-11)

**业务目标**：逐步核对次期自动扣款中的单据流转、经办责任与履约依据。

#### 1. 续费服务商提交《自动代扣申请》

2026年6月30日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

2026年6月30日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：purchase\-and\-activate\-next\-charge
- 发起时间：2026年6月30日 08:50 UTC
- 已开通的续费授权编号：purchase\-and\-activate\-enabled（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年7月1日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年7月1日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月30日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 1 步**：续费服务商提交《自动代扣申请》

支付通道按第二期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为第二期《充值申请》的《充值确认》，扣款流水为 txn\-next\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月30日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：purchase\-and\-activate\-next\-charge（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-next\-period（由支付通道的「执行自动代扣」提供）

<a id="story-stop-auto-renewal"></a>

### 关闭自动续费

**端到端旅程** [关闭自动续费](journeys.md#journey-stop-auto-renewal) · [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund-step-10)

**业务目标**：逐步核对关闭自动续费中的单据流转、经办责任与履约依据。

#### 1. 续费订户提交《自动续费退订申请》

2026年6月3日 08:00 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal.json#/post) · `ev:request-stop-renewal`


续费订户（订阅用户）就《自动续费开通确认》中的授权，向续费服务商（视频服务商）提交《自动续费退订申请》。本次申请要求关闭后续续费，有效至6月4日 08:00（UTC）。

##### 自动续费退订申请

- 发起时间：2026年6月3日 08:00 UTC
- 截止时间：2026年6月4日 08:00 UTC（按「自动续费退订申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月4日 08:00 UTC前接续自动续费关闭确认。

#### 2. 续费服务商出具《自动续费关闭确认》

2026年6月3日 08:05 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal--confirmation.json#/post) · `ev:confirm-stop-renewal`

- **承接第 1 步**：续费订户提交《自动续费退订申请》

续费服务商按《自动续费退订申请》关闭代扣授权，向续费订户出具《自动续费关闭确认》。这份授权的关闭时间为6月3日 08:05（UTC）。

##### 自动续费关闭确认

- 确认时间：2026年6月3日 08:05 UTC
- 已关闭的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）

## 端到端旅程（Journeys）

<a id="story-cooling-off-refund"></a>

### 关闭续费并处理冷静期退款

**端到端旅程** [关闭续费并处理冷静期退款](journeys.md#journey-cooling-off-refund)

**业务目标**：逐步核对关闭续费并处理冷静期退款中的单据流转、经办责任与履约依据。

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 签署视频会员订阅协议 | 会员服务协议 | 1 | 视频会员订阅协议（每期会员费 ¥30\.00） | 第 2 幕、第 3 幕 |
| 2 | 签署并开通自动续费 | 会员自动续费 | 3 | 自动续费开通确认 | 第 4 幕、第 5 幕 |
| 3 | 会员首期充值和权益开通 | 会员服务协议 | 3 | 充值申请、会员权益开通回执 | 第 4 幕、第 6 幕 |
| 4 | 首期自动扣款（activation\-core/@debit\-proof/） | 会员自动续费 | 2 | 自动代扣确认（实际扣款金额（分） 3000） | 第 3 幕 |
| 5 | 关闭自动续费 | 会员自动续费 | 2 | 自动续费关闭确认 | 第 6 幕 |
| 6 | 冷静期会员退款 | 会员服务协议 | 2 | 原路退款回执（实际退款金额 ¥30\.00） | — |

<details>
<summary>第 1 幕 · 签署视频会员订阅协议</summary>

#### 1. 个人会员签署《视频会员订阅协议》

2026年6月1日 08:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership`

个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

##### 视频会员订阅协议

- 每期会员费：¥30\.00
- 套餐天数：30
- 所选套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:00 UTC

> **协同待办**：待接续自动续费服务规则、充值申请，责任方待明确。

</details>

<details>
<summary>第 2 幕 · 签署并开通自动续费</summary>

#### 1. 续费订户签署《自动续费服务规则》

2026年6月1日 08:05 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

##### 自动续费服务规则

- 授权续费的会员协议编号：《视频会员订阅协议》
- 授权续费的套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:05 UTC

> **协同待办**：待续费订户接续自动续费开通申请。

#### 2. 续费订户提交《自动续费开通申请》

2026年6月1日 08:10 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll`

- **承接第 2 幕第 1 步**：续费订户签署《自动续费服务规则》

续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

##### 自动续费开通申请

- 发起时间：2026年6月1日 08:10 UTC
- 截止时间：2026年6月2日 08:10 UTC（按「自动续费开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月2日 08:10 UTC前接续自动续费开通确认。

#### 3. 续费服务商出具《自动续费开通确认》

2026年6月1日 08:15 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll`

- **承接第 2 幕第 2 步**：续费订户提交《自动续费开通申请》

续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

##### 自动续费开通确认

- 确认时间：2026年6月1日 08:15 UTC

> **协同待办**：待接续自动代扣申请、自动续费退订申请，责任方待明确。

</details>

<details>
<summary>第 3 幕 · 会员首期充值和权益开通</summary>

#### 1. 会员服务商发出《充值申请》

2026年6月1日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月1日 08:45 UTC
- 截止时间：2026年6月2日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:45 UTC前接续充值确认（由《自动代扣确认》提供）。

#### 2. 个人会员提交《会员权益开通申请》

2026年6月1日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation`

- **承接第 4 幕第 2 步**：支付通道出具《自动代扣确认》

个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

##### 会员权益开通申请

- 发起时间：2026年6月1日 10:00 UTC
- 截止时间：2026年6月2日 10:00 UTC（按「会员权益开通申请自发起起 24 小时有效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（由会员权益计算器的「核定会员权益期间」提供）

> **协同待办**：待会员服务商于2026年6月2日 10:00 UTC前接续会员权益开通回执。

#### 3. 会员服务商出具《会员权益开通回执》

2026年6月1日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation`

- **承接第 3 幕第 2 步**：个人会员提交《会员权益开通申请》

会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

##### 会员权益开通回执

- 确认时间：2026年6月1日 10:00 UTC
- 权益起始时间：2026年6月1日 10:00 UTC（按「权益在服务商确认开通时生效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（按「沿用开通申请核定的权益截止时间」自动核算）

> **协同待办**：待个人会员接续会员退订退款申请。

</details>

<details>
<summary>第 4 幕 · 首期自动扣款（activation-core/@debit-proof/）</summary>

#### 1. 续费服务商提交《自动代扣申请》

2026年6月1日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

- **承接第 2 幕第 3 步**：续费服务商出具《自动续费开通确认》
- **承接第 3 幕第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月1日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：《充值申请》
- 发起时间：2026年6月1日 08:50 UTC
- 已开通的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年6月2日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月1日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 4 幕第 1 步**：续费服务商提交《自动代扣申请》

支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn\-first\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月1日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：《充值申请》（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-first\-period（由支付通道的「执行自动代扣」提供）

> **协同待办**：待个人会员接续会员权益开通申请。

</details>

<details>
<summary>第 5 幕 · 关闭自动续费</summary>

#### 1. 续费订户提交《自动续费退订申请》

2026年6月3日 08:00 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal.json#/post) · `ev:request-stop-renewal`

- **承接第 2 幕第 3 步**：续费服务商出具《自动续费开通确认》

续费订户（订阅用户）就《自动续费开通确认》中的授权，向续费服务商（视频服务商）提交《自动续费退订申请》。本次申请要求关闭后续续费，有效至6月4日 08:00（UTC）。

##### 自动续费退订申请

- 发起时间：2026年6月3日 08:00 UTC
- 截止时间：2026年6月4日 08:00 UTC（按「自动续费退订申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月4日 08:00 UTC前接续自动续费关闭确认。

#### 2. 续费服务商出具《自动续费关闭确认》

2026年6月3日 08:05 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationStopRenewal`](../delivery/release/paths/auto-renewals--contractId--stop-renewal--confirmation.json#/post) · `ev:confirm-stop-renewal`

- **承接第 5 幕第 1 步**：续费订户提交《自动续费退订申请》

续费服务商按《自动续费退订申请》关闭代扣授权，向续费订户出具《自动续费关闭确认》。这份授权的关闭时间为6月3日 08:05（UTC）。

##### 自动续费关闭确认

- 确认时间：2026年6月3日 08:05 UTC
- 已关闭的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）

> **协同待办**：待个人会员接续会员退订退款申请。

</details>

<details open>
<summary>第 6 幕 · 冷静期会员退款</summary>

#### 1. 个人会员提交《会员退订退款申请》

2026年6月3日 09:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestRefund`](../delivery/release/paths/memberships--contractId--refund.json#/post) · `ev:request-refund`

- **承接第 3 幕第 3 步**：会员服务商出具《会员权益开通回执》
- **承接第 5 幕第 2 步**：续费服务商出具《自动续费关闭确认》

个人会员凭首期权益开通回执和续费关闭确认，向会员服务商提交《会员退订退款申请》，请求退回首期充值的30元。申请有效至6月8日 09:00（UTC）。

##### 会员退订退款申请

- 申请退款金额：¥30\.00
- 原充值申请编号：《充值申请》
- 发起时间：2026年6月3日 09:00 UTC
- 截止时间：2026年6月8日 09:00 UTC（按「冷静期自原支付成功起七天」自动核算）

> **协同待办**：待会员服务商于2026年6月8日 09:00 UTC前接续原路退款回执。

#### 2. 会员服务商出具《原路退款回执》

2026年6月3日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationRefund`](../delivery/release/paths/memberships--contractId--refund--confirmation.json#/post) · `ev:confirm-refund`

- **承接第 6 幕第 1 步**：个人会员提交《会员退订退款申请》

会员服务商按《会员退订退款申请》，沿首期付款流水退回30元。发给个人会员的《原路退款回执》载明了这笔退款对应的原交易。

##### 原路退款回执

- 确认时间：2026年6月3日 10:00 UTC
- 实际退款金额：¥30\.00（按「按申请金额原路退款，金额以实收会员费为上限」自动核算）
- 原支付流水号：txn\-first\-period（按「退款沿用原支付流水号」自动核算）

</details>

<a id="story-purchase-and-activate"></a>

### 首期订购与权益开通

**端到端旅程** [首期订购与权益开通](journeys.md#journey-purchase-and-activate)

**业务目标**：逐步核对首期订购与权益开通中的单据流转、经办责任与履约依据。

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 签署视频会员订阅协议 | 会员服务协议 | 1 | 视频会员订阅协议（每期会员费 ¥30\.00） | 第 2 幕、第 3 幕 |
| 2 | 签署并开通自动续费 | 会员自动续费 | 3 | 自动续费开通确认 | 第 4 幕 |
| 3 | 会员首期充值和权益开通 | 会员服务协议 | 3 | 充值申请、会员权益开通回执 | 第 4 幕 |
| 4 | 首期自动扣款（activation\-core/@debit\-proof/） | 会员自动续费 | 2 | 自动代扣确认（实际扣款金额（分） 3000） | 第 3 幕 |

<details>
<summary>第 1 幕 · 签署视频会员订阅协议</summary>

#### 1. 个人会员签署《视频会员订阅协议》

2026年6月1日 08:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership`

个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

##### 视频会员订阅协议

- 每期会员费：¥30\.00
- 套餐天数：30
- 所选套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:00 UTC

> **协同待办**：待接续自动续费服务规则、充值申请，责任方待明确。

</details>

<details>
<summary>第 2 幕 · 签署并开通自动续费</summary>

#### 1. 续费订户签署《自动续费服务规则》

2026年6月1日 08:05 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

##### 自动续费服务规则

- 授权续费的会员协议编号：《视频会员订阅协议》
- 授权续费的套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:05 UTC

> **协同待办**：待续费订户接续自动续费开通申请。

#### 2. 续费订户提交《自动续费开通申请》

2026年6月1日 08:10 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll`

- **承接第 2 幕第 1 步**：续费订户签署《自动续费服务规则》

续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

##### 自动续费开通申请

- 发起时间：2026年6月1日 08:10 UTC
- 截止时间：2026年6月2日 08:10 UTC（按「自动续费开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月2日 08:10 UTC前接续自动续费开通确认。

#### 3. 续费服务商出具《自动续费开通确认》

2026年6月1日 08:15 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll`

- **承接第 2 幕第 2 步**：续费订户提交《自动续费开通申请》

续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

##### 自动续费开通确认

- 确认时间：2026年6月1日 08:15 UTC

> **协同待办**：待续费服务商接续自动代扣申请。

</details>

<details open>
<summary>第 3 幕 · 会员首期充值和权益开通</summary>

#### 1. 会员服务商发出《充值申请》

2026年6月1日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月1日 08:45 UTC
- 截止时间：2026年6月2日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:45 UTC前接续充值确认（由《自动代扣确认》提供）。

#### 2. 个人会员提交《会员权益开通申请》

2026年6月1日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation`

- **承接第 4 幕第 2 步**：支付通道出具《自动代扣确认》

个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

##### 会员权益开通申请

- 发起时间：2026年6月1日 10:00 UTC
- 截止时间：2026年6月2日 10:00 UTC（按「会员权益开通申请自发起起 24 小时有效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（由会员权益计算器的「核定会员权益期间」提供）

> **协同待办**：待会员服务商于2026年6月2日 10:00 UTC前接续会员权益开通回执。

#### 3. 会员服务商出具《会员权益开通回执》

2026年6月1日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation`

- **承接第 3 幕第 2 步**：个人会员提交《会员权益开通申请》

会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

##### 会员权益开通回执

- 确认时间：2026年6月1日 10:00 UTC
- 权益起始时间：2026年6月1日 10:00 UTC（按「权益在服务商确认开通时生效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（按「沿用开通申请核定的权益截止时间」自动核算）

</details>

<details>
<summary>第 4 幕 · 首期自动扣款（activation-core/@debit-proof/）</summary>

#### 1. 续费服务商提交《自动代扣申请》

2026年6月1日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

- **承接第 2 幕第 3 步**：续费服务商出具《自动续费开通确认》
- **承接第 3 幕第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月1日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：《充值申请》
- 发起时间：2026年6月1日 08:50 UTC
- 已开通的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年6月2日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月1日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 4 幕第 1 步**：续费服务商提交《自动代扣申请》

支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn\-first\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月1日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：《充值申请》（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-first\-period（由支付通道的「执行自动代扣」提供）

> **协同待办**：待个人会员接续会员权益开通申请。

</details>

<a id="story-renew-membership"></a>

### 会员自动续期

**端到端旅程** [会员自动续期](journeys.md#journey-renew-membership)

**业务目标**：逐步核对会员自动续期中的单据流转、经办责任与履约依据。

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 签署视频会员订阅协议 | 会员服务协议 | 1 | 视频会员订阅协议（每期会员费 ¥30\.00） | 第 2 幕、第 3 幕、第 5 幕 |
| 2 | 签署并开通自动续费 | 会员自动续费 | 3 | 自动续费开通确认 | 第 4 幕、第 6 幕 |
| 3 | 会员首期充值和权益开通 | 会员服务协议 | 3 | 充值申请、会员权益开通回执 | 第 4 幕、第 5 幕 |
| 4 | 首期自动扣款（activation\-core/@debit\-proof/） | 会员自动续费 | 2 | 自动代扣确认（实际扣款金额（分） 3000） | 第 3 幕 |
| 5 | 会员次期充值和续期 | 会员服务协议 | 3 | 充值申请、会员续期回执（续费实收金额 ¥30\.00） | 第 6 幕 |
| 6 | 次期自动扣款（renewal\-core/@debit\-proof/） | 会员自动续费 | 2 | 自动代扣确认（实际扣款金额（分） 3000） | 第 5 幕 |

<details>
<summary>第 1 幕 · 签署视频会员订阅协议</summary>

#### 1. 个人会员签署《视频会员订阅协议》

2026年6月1日 08:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`signContractMembership`](../delivery/release/paths/memberships.json#/post) · `ev:sign-membership`

个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

##### 视频会员订阅协议

- 每期会员费：¥30\.00
- 套餐天数：30
- 所选套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:00 UTC

> **协同待办**：待接续自动续费服务规则、充值申请，责任方待明确。

</details>

<details>
<summary>第 2 幕 · 签署并开通自动续费</summary>

#### 1. 续费订户签署《自动续费服务规则》

2026年6月1日 08:05 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`signContractAutoRenewal`](../delivery/release/paths/auto-renewals.json#/post) · `ev:sign-auto-renewal`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

##### 自动续费服务规则

- 授权续费的会员协议编号：《视频会员订阅协议》
- 授权续费的套餐编号：video\-monthly
- 签订时间：2026年6月1日 08:05 UTC

> **协同待办**：待续费订户接续自动续费开通申请。

#### 2. 续费订户提交《自动续费开通申请》

2026年6月1日 08:10 UTC · 续费订户（订阅用户） → 续费服务商（视频服务商）

[`requestRequestAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll.json#/post) · `ev:request-auto-enroll`

- **承接第 2 幕第 1 步**：续费订户签署《自动续费服务规则》

续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

##### 自动续费开通申请

- 发起时间：2026年6月1日 08:10 UTC
- 截止时间：2026年6月2日 08:10 UTC（按「自动续费开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待续费服务商于2026年6月2日 08:10 UTC前接续自动续费开通确认。

#### 3. 续费服务商出具《自动续费开通确认》

2026年6月1日 08:15 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`confirmConfirmationAutoEnroll`](../delivery/release/paths/auto-renewals--contractId--auto-enroll--confirmation.json#/post) · `ev:confirm-auto-enroll`

- **承接第 2 幕第 2 步**：续费订户提交《自动续费开通申请》

续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

##### 自动续费开通确认

- 确认时间：2026年6月1日 08:15 UTC

> **协同待办**：待续费服务商接续自动代扣申请。

</details>

<details>
<summary>第 3 幕 · 会员首期充值和权益开通</summary>

#### 1. 会员服务商发出《充值申请》

2026年6月1日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月1日 08:45 UTC
- 截止时间：2026年6月2日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:45 UTC前接续充值确认（由《自动代扣确认》提供）。

#### 2. 个人会员提交《会员权益开通申请》

2026年6月1日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestActivation`](../delivery/release/paths/memberships--contractId--activation.json#/post) · `ev:request-activation`

- **承接第 4 幕第 2 步**：支付通道出具《自动代扣确认》

个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

##### 会员权益开通申请

- 发起时间：2026年6月1日 10:00 UTC
- 截止时间：2026年6月2日 10:00 UTC（按「会员权益开通申请自发起起 24 小时有效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（由会员权益计算器的「核定会员权益期间」提供）

> **协同待办**：待会员服务商于2026年6月2日 10:00 UTC前接续会员权益开通回执。

#### 3. 会员服务商出具《会员权益开通回执》

2026年6月1日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationActivation`](../delivery/release/paths/memberships--contractId--activation--confirmation.json#/post) · `ev:confirm-activation`

- **承接第 3 幕第 2 步**：个人会员提交《会员权益开通申请》

会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

##### 会员权益开通回执

- 确认时间：2026年6月1日 10:00 UTC
- 权益起始时间：2026年6月1日 10:00 UTC（按「权益在服务商确认开通时生效」自动核算）
- 权益截止时间：2026年7月1日 10:00 UTC（按「沿用开通申请核定的权益截止时间」自动核算）

> **协同待办**：待个人会员接续会员续费申请。

</details>

<details>
<summary>第 4 幕 · 首期自动扣款（activation-core/@debit-proof/）</summary>

#### 1. 续费服务商提交《自动代扣申请》

2026年6月1日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

- **承接第 2 幕第 3 步**：续费服务商出具《自动续费开通确认》
- **承接第 3 幕第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月1日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：《充值申请》
- 发起时间：2026年6月1日 08:50 UTC
- 已开通的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年6月2日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年6月2日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月1日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 4 幕第 1 步**：续费服务商提交《自动代扣申请》

支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn\-first\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月1日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：《充值申请》（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-first\-period（由支付通道的「执行自动代扣」提供）

> **协同待办**：待个人会员接续会员权益开通申请。

</details>

<details open>
<summary>第 5 幕 · 会员次期充值和续期</summary>

#### 1. 会员服务商发出《充值申请》

2026年6月30日 08:45 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`requestRequestRecharge`](../delivery/release/paths/memberships--contractId--recharges.json#/post) · `ev:request-recharge`

- **承接第 1 幕第 1 步**：个人会员签署《视频会员订阅协议》

会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付第二期会员费30元，并以《充值确认》为付款凭据。申请有效至7月1日 08:45（UTC）。

##### 充值申请

- 发起时间：2026年6月30日 08:45 UTC
- 截止时间：2026年7月1日 08:45 UTC（按「充值申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年7月1日 08:45 UTC前接续充值确认（由《自动代扣确认》提供）。

#### 2. 个人会员提交《会员续费申请》

2026年6月30日 10:00 UTC · 个人会员（订阅用户） → 会员服务商（视频服务商）

[`requestRequestRenewal`](../delivery/release/paths/memberships--contractId--renewals.json#/post) · `ev:request-renewal`

- **承接第 3 幕第 3 步**：会员服务商出具《会员权益开通回执》
- **承接第 6 幕第 2 步**：支付通道出具《自动代扣确认》

个人会员以第二期《自动代扣确认》作为本期《充值确认》，连同首期《会员权益开通回执》一起向会员服务商提交《会员续费申请》。这份第二期续费申请有效至7月1日 10:00（UTC）。

##### 会员续费申请

- 续订期次：2
- 续订期充值申请编号：《充值申请》
- 发起时间：2026年6月30日 10:00 UTC
- 截止时间：2026年7月1日 10:00 UTC（按「会员续费申请自发起起 24 小时有效」自动核算）

> **协同待办**：待会员服务商于2026年7月1日 10:00 UTC前接续会员续期回执。

#### 3. 会员服务商出具《会员续期回执》

2026年6月30日 10:00 UTC · 会员服务商（视频服务商） → 个人会员（订阅用户）

[`confirmConfirmationRenewal`](../delivery/release/paths/renewal-requests--renewalRequestId--confirmation.json#/post) · `ev:confirm-renewal`

- **承接第 5 幕第 2 步**：个人会员提交《会员续费申请》

会员服务商按第二期《会员续费申请》向个人会员出具《会员续期回执》。回执登记了本期实付的30元，会员有效期延至7月31日 10:00（UTC）。

##### 会员续期回执

- 确认时间：2026年6月30日 10:00 UTC
- 续费实收金额：¥30\.00（按「按续订期充值编号提取对应扣款回执的实收金额」自动核算）
- 续费支付流水号：txn\-next\-period（按「按续订期充值编号提取对应扣款回执的流水号」自动核算）
- 续期后的截止时间：2026年7月31日 10:00 UTC（按「按首期生效时间、续订期次及每期天数计算新的到期时间」自动核算）

</details>

<details>
<summary>第 6 幕 · 次期自动扣款（renewal-core/@debit-proof/）</summary>

#### 1. 续费服务商提交《自动代扣申请》

2026年6月30日 08:50 UTC · 续费服务商（视频服务商） → 续费订户（订阅用户）

[`requestRequestAutoDebit`](../delivery/release/paths/auto-renewals--contractId--auto-debits.json#/post) · `ev:request-auto-debit`

- **承接第 2 幕第 3 步**：续费服务商出具《自动续费开通确认》
- **承接第 5 幕第 1 步**：会员服务商发出《充值申请》

这一步以《自动续费开通确认》、《充值申请》为依据。

2026年6月30日 08:50 UTC，续费服务商向续费订户提交《自动代扣申请》。

##### 自动代扣申请

- 本次扣款对应的充值申请编号：《充值申请》
- 发起时间：2026年6月30日 08:50 UTC
- 已开通的续费授权编号：《自动续费开通确认》（按「记录本次操作对应的续费授权编号」自动核算）
- 截止时间：2026年7月1日 08:50 UTC（按「自动代扣申请自发起起 24 小时有效」自动核算）

> **协同待办**：待支付通道于2026年7月1日 08:50 UTC前接续自动代扣确认。

#### 2. 支付通道出具《自动代扣确认》

2026年6月30日 09:00 UTC · 支付通道 → 续费服务商（视频服务商）

[`confirmConfirmationAutoDebit`](../delivery/release/paths/auto-debit-requests--autoDebitRequestId--confirmation.json#/post) · `ev:confirm-auto-debit`

- **承接第 6 幕第 1 步**：续费服务商提交《自动代扣申请》

支付通道按第二期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为第二期《充值申请》的《充值确认》，扣款流水为 txn\-next\-period。

##### 自动代扣确认（扮演：充值确认）

- 确认时间：2026年6月30日 09:00 UTC
- 实际扣款金额（分）：3000（由支付通道的「执行自动代扣」提供）
- 已支付的充值申请编号：《充值申请》（按「扣款回执标明实际支付的充值申请」自动核算）
- 支付通道流水号：txn\-next\-period（由支付通道的「执行自动代扣」提供）

> **协同待办**：待个人会员接续会员续费申请。

</details>
