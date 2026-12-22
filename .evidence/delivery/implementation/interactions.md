# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07"></a>

## [读取资源集合](slices/cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07.json)

<a id="cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07--interaction-4473ec5c06d91d5b1e945e2bfb7705e5f0a817a137b92508fac91a65e4a7e50d"></a>

### 读取资源集合

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-dc902e25829d672c7264e365773a50c6571e8e45c97b66f290e450fb5f1baa4c) · [前端对接](tasks.md#implementation-task-3a6bb7f1b30dcae909c42c67b0d385e55512f1e7bdc18e0393bde2fec0a5edfb) · [HTTP 验收](tasks.md#implementation-task-ede946b5b965d90fcc06b599412de1cff495e2372bac55b0fec7d179e35a0c68)
- **成功结果** `1b65ef0a-0844-5c72-be84-93d554094d30` · `1b65ef0a-0844-5c72-be84-93d554094d30.id` · `1b65ef0a-0844-5c72-be84-93d554094d30.started_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.expired_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.period_number` · `1b65ef0a-0844-5c72-be84-93d554094d30.recharge_id`

<a id="cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07--interaction-4473ec5c06d91d5b1e945e2bfb7705e5f0a817a137b92508fac91a65e4a7e50d--29790a04e6d77ee136dc03230bae818056d1ed438d18daa3400d18b1f8bdbc8c"></a>

#### `read.context-membership-service-6a4b0119a48d#get-1`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `ledgerRequestRenewal` · `GET /memberships/{contractId}/renewals`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`

<a id="cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07--interaction-9d2679cb69f0bddd9aee1dbbf4381d2830bc67fa54bd8f5cb13ffa85eb182771"></a>

### 读取资源集合

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-dc902e25829d672c7264e365773a50c6571e8e45c97b66f290e450fb5f1baa4c) · [前端对接](tasks.md#implementation-task-3a6bb7f1b30dcae909c42c67b0d385e55512f1e7bdc18e0393bde2fec0a5edfb) · [HTTP 验收](tasks.md#implementation-task-ede946b5b965d90fcc06b599412de1cff495e2372bac55b0fec7d179e35a0c68)
- **成功结果** `1b65ef0a-0844-5c72-be84-93d554094d30` · `1b65ef0a-0844-5c72-be84-93d554094d30.id` · `1b65ef0a-0844-5c72-be84-93d554094d30.started_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.expired_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.period_number` · `1b65ef0a-0844-5c72-be84-93d554094d30.recharge_id`

<a id="cap-read-route-ledger-1b65ef0a-0844-5c72-be8-5ae9fef598524e083c0549db566fb61df78e5ec0853e4bd2110e62898e4d7c07--interaction-9d2679cb69f0bddd9aee1dbbf4381d2830bc67fa54bd8f5cb13ffa85eb182771--ab36744779b4cf95ab99ea6aabf9f5c0f4278fa9376c9743f536f45ed4d498c1"></a>

#### `read.context-membership-service-6a4b0119a48d#get-2`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `ledgerRequestRenewal` · `GET /memberships/{contractId}/renewals`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`

<a id="cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867"></a>

## [读取资源集合](slices/cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867.json)

<a id="cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867--interaction-61b6d1d5eabe82b244c4f17a45c752e625b901660ccc25e56cb7b025120b168d"></a>

### 读取资源集合

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-858cc12e5bd9b41aed928447324be6a2005ebdf3cd3bec659e594a6d13976c25) · [前端对接](tasks.md#implementation-task-cd43e1867dd775e82103c21ec99651ad764d2b4365dce66fa0aff554ac6261bb) · [HTTP 验收](tasks.md#implementation-task-56400ffaccb3042a33c672d5772f5f460acb61fa939a647d3fb525ffac54e5a1)
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867--interaction-61b6d1d5eabe82b244c4f17a45c752e625b901660ccc25e56cb7b025120b168d--dbb97df4de2c880e8a8510559ee172395d5c2005176d6413bd61813e133562ef"></a>

#### `read.context-membership-service-fdf93bfb852e#get-1`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `ledgerRequestRecharge` · `GET /memberships/{contractId}/recharges`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`

<a id="cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867--interaction-81a610f1519353c0fc4d00a78d3fd7b42a54bcab15ef951843187a839a99040f"></a>

### 读取资源集合

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-858cc12e5bd9b41aed928447324be6a2005ebdf3cd3bec659e594a6d13976c25) · [前端对接](tasks.md#implementation-task-cd43e1867dd775e82103c21ec99651ad764d2b4365dce66fa0aff554ac6261bb) · [HTTP 验收](tasks.md#implementation-task-56400ffaccb3042a33c672d5772f5f460acb61fa939a647d3fb525ffac54e5a1)
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-read-route-ledger-9e14a0e1-fc58-5680-839-9f365941e853c93643d73c3789c3ed43856148c27ed7c4be34959e52a4e8c867--interaction-81a610f1519353c0fc4d00a78d3fd7b42a54bcab15ef951843187a839a99040f--17a5c6adef207d87fcd774d80006116357b88027972f5c05ecc7cb8b3c98fa36"></a>

#### `read.context-membership-service-fdf93bfb852e#get-2`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `ledgerRequestRecharge` · `GET /memberships/{contractId}/recharges`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`

<a id="cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694"></a>

## [读取资源集合](slices/cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694.json)

<a id="cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694--interaction-7f50026bb4f70f5dbab7c644172a297765c4d3aba121f60e303baf67e64e4f24"></a>

### 读取资源集合

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-30ccd165c6706cc1b5fd54bb513e0c640b767e2f660817880b142f65a70f2d73) · [前端对接](tasks.md#implementation-task-f062ae634309c77ced565a68e62a765c8fb9a95a73c8d6161bb14d744cd9ca3c) · [HTTP 验收](tasks.md#implementation-task-36f3b98eec97563ee0a24f989bd016976744eaa3aece409383813553088a38e2)
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694--interaction-7f50026bb4f70f5dbab7c644172a297765c4d3aba121f60e303baf67e64e4f24--23d29b9aa7587ec7bf059ebe70f9674291c7a9ade0879e1e9aa6009c7f731c08"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-1`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `ledgerRequestAutoDebit` · `GET /auto-renewals/{contractId}/auto-debits`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694--interaction-91d057e25e108edb785f42b8832691288912db257021094f34697b7516873953"></a>

### 读取资源集合

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-30ccd165c6706cc1b5fd54bb513e0c640b767e2f660817880b142f65a70f2d73) · [前端对接](tasks.md#implementation-task-f062ae634309c77ced565a68e62a765c8fb9a95a73c8d6161bb14d744cd9ca3c) · [HTTP 验收](tasks.md#implementation-task-36f3b98eec97563ee0a24f989bd016976744eaa3aece409383813553088a38e2)
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-read-route-ledger-cea0eaac-309c-5a8a-bb0-611771a4b5c53b24e9bac7ef9dc0b813aabc6651101a935c25cd5f524b78b694--interaction-91d057e25e108edb785f42b8832691288912db257021094f34697b7516873953--d4a829316c3ec91538effcff91abe2069b09b520a10af3e730cfd7ffab7f0010"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-2`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `ledgerRequestAutoDebit` · `GET /auto-renewals/{contractId}/auto-debits`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84"></a>

## [自动续费服务规则列表](slices/cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84.json)

<a id="cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84--interaction-2af4d9d90bb76d087f8f538fe32f9fd585c71fca599aa1c56cd586cff4c93985"></a>

### 自动续费服务规则列表

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-d8bc097f87e785c6f2dd92c5f1b1d8ec699eb0519263780f15faafdd95b9010b) · [前端对接](tasks.md#implementation-task-70710f5e0f1f4e8e936cfd98d89850fea317845440c4d471ae6caf5fb751b610) · [HTTP 验收](tasks.md#implementation-task-f12b7f3f5933eda24e6ec77bf1b16b74b6204d82f933853039e712bc338e2b19)
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84--interaction-2af4d9d90bb76d087f8f538fe32f9fd585c71fca599aa1c56cd586cff4c93985--2b2d7d132d7e256bfd316f95e4ebb6ee25bea260af8e5d478ae5a67dfac36e38"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-2`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `listContractAutoRenewal` · `GET /auto-renewals`
- **场景前置** `auto-renewal-enrollment#terms`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84--interaction-8414f1a0429ad9f2d1a9c4c45628bbfe40961e57c609e5dc8d2d9a9e76a7ec02"></a>

### 自动续费服务规则列表

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-d8bc097f87e785c6f2dd92c5f1b1d8ec699eb0519263780f15faafdd95b9010b) · [前端对接](tasks.md#implementation-task-70710f5e0f1f4e8e936cfd98d89850fea317845440c4d471ae6caf5fb751b610) · [HTTP 验收](tasks.md#implementation-task-f12b7f3f5933eda24e6ec77bf1b16b74b6204d82f933853039e712bc338e2b19)
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-read-route-list-685bbe02-6128-5e1d-bf7a--bee78ccb7447ac4063a299323e824a719654fb7c7c0aa3cebe6bb80434175c84--interaction-8414f1a0429ad9f2d1a9c4c45628bbfe40961e57c609e5dc8d2d9a9e76a7ec02--abc3c347c1a865fb1ba8011ae826d7f4561839cf52e02c5e5184b2305cdaf792"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-1`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `listContractAutoRenewal` · `GET /auto-renewals`
- **场景前置** `auto-renewal-enrollment#terms`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b"></a>

## [视频会员订阅协议列表](slices/cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b.json)

<a id="cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b--interaction-45c52a2c9ca93baff6891f57abb28579ca3b198526e11889d5b1fda79a978856"></a>

### 视频会员订阅协议列表

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-dd6a88674bd059aed7fcc818c44b62753ba66570db47370dc3c19eaeb233c34b) · [前端对接](tasks.md#implementation-task-fb72a3bc482b20836779a92a1e0588597305e6ecd3971e3ca4aeb4ae08b975aa) · [HTTP 验收](tasks.md#implementation-task-d9ee110ef2a69b067079b87566635049874013b0c1118b8c4ec01675f7962987)
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b--interaction-45c52a2c9ca93baff6891f57abb28579ca3b198526e11889d5b1fda79a978856--cb8b02034aa544a89dd269c1fe8b991af76b4f69b0b18a04174c78d8a01b2b5d"></a>

#### `read.context-membership-service-227907902490#get-1`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `listContractMembership` · `GET /memberships`
- **场景前置** `membership-agreement#join`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b--interaction-46ba70e7061e82b2d7871d4d2940f1e8bbaf53fb3e1ba4cba438f612cbe3a552"></a>

### 视频会员订阅协议列表

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-dd6a88674bd059aed7fcc818c44b62753ba66570db47370dc3c19eaeb233c34b) · [前端对接](tasks.md#implementation-task-fb72a3bc482b20836779a92a1e0588597305e6ecd3971e3ca4aeb4ae08b975aa) · [HTTP 验收](tasks.md#implementation-task-d9ee110ef2a69b067079b87566635049874013b0c1118b8c4ec01675f7962987)
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-read-route-list-f753be58-567e-55d6-b7de--e16244991d7870bfe40730decbb523c82bf0243735eff30eca61290257d68f2b--interaction-46ba70e7061e82b2d7871d4d2940f1e8bbaf53fb3e1ba4cba438f612cbe3a552--57410297f4d071a9b59613e63f7e2af1abbdcfb89c7301d030094e6f80fe560a"></a>

#### `read.context-membership-service-227907902490#get-2`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `listContractMembership` · `GET /memberships`
- **场景前置** `membership-agreement#join`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39"></a>

## [读取资源详情](slices/cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39.json)

<a id="cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39--interaction-98ccc12f49980cc159cd8fa2b6121065d525bed3cb4effcf9f06c6863c1de26f"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `renewal-core#renew`
- **关联任务** [服务端](tasks.md#implementation-task-4b82b3bde808245a5d675d0b27398741272eff1a7b98d26eeb407350f8fdc951) · [前端对接](tasks.md#implementation-task-c698b497a7fcb31daaaa16da2332d4f6ee1a4a4be4f490810e6b0a5c346972cb) · [HTTP 验收](tasks.md#implementation-task-590585bf193a88265a3a4e55b2b4e231cc3443d906fdebe8757d349afda914ce)
- **成功结果** `1b65ef0a-0844-5c72-be84-93d554094d30` · `1b65ef0a-0844-5c72-be84-93d554094d30.id` · `1b65ef0a-0844-5c72-be84-93d554094d30.started_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.expired_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.period_number` · `1b65ef0a-0844-5c72-be84-93d554094d30.recharge_id`

<a id="cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39--interaction-98ccc12f49980cc159cd8fa2b6121065d525bed3cb4effcf9f06c6863c1de26f--f84f005c5634516409f8a92a1b29da9c13898eb6aa506bf2083f207bf1b6a33c"></a>

#### `read.context-membership-service-6a4b0119a48d#get-8`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readRequestRenewal` · `GET /renewal-requests/{renewalRequestId}`
- **场景前置** `renewal-core#renew`
- **资源绑定** `renewalRequestId` 来自 `renew-membership_capture_19_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`

<a id="cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39--interaction-a8e814d75cf629e00ff2ea63e1305bd86de4294fda9457bd60b0201fdf9f377e"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `renewal-core#renew`
- **关联任务** [服务端](tasks.md#implementation-task-4b82b3bde808245a5d675d0b27398741272eff1a7b98d26eeb407350f8fdc951) · [前端对接](tasks.md#implementation-task-c698b497a7fcb31daaaa16da2332d4f6ee1a4a4be4f490810e6b0a5c346972cb) · [HTTP 验收](tasks.md#implementation-task-590585bf193a88265a3a4e55b2b4e231cc3443d906fdebe8757d349afda914ce)
- **成功结果** `1b65ef0a-0844-5c72-be84-93d554094d30` · `1b65ef0a-0844-5c72-be84-93d554094d30.id` · `1b65ef0a-0844-5c72-be84-93d554094d30.started_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.expired_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.period_number` · `1b65ef0a-0844-5c72-be84-93d554094d30.recharge_id`

<a id="cap-read-route-read-1b65ef0a-0844-5c72-be84--55b79744fa593f5fe5fe7ad25fb05360a4cd4008650077d91354ebe1e42eeb39--interaction-a8e814d75cf629e00ff2ea63e1305bd86de4294fda9457bd60b0201fdf9f377e--88fa68ac0b9dd1f2a366e6be9dae7185f6960acc985dcc8d90cd2b550fff7ea9"></a>

#### `read.context-membership-service-6a4b0119a48d#get-7`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readRequestRenewal` · `GET /renewal-requests/{renewalRequestId}`
- **场景前置** `renewal-core#renew`
- **资源绑定** `renewalRequestId` 来自 `renew-membership_capture_19_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`

<a id="cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49"></a>

## [读取资源详情](slices/cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49.json)

<a id="cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49--interaction-0fc016ebba5dcdf526d25624c24d7e3a023ea66a58d49f1beed59bc4c818bea5"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `stop-auto-renewal#stopped`
- **关联任务** [服务端](tasks.md#implementation-task-ff0d2d502876e9f4e0511345ae9d8524a71ace38cd657d9c2aceef87320471f6) · [前端对接](tasks.md#implementation-task-e4f3950a02ea16c44f8afa69c634c5f9e8e306f319083a0a9016044fecb26b75) · [HTTP 验收](tasks.md#implementation-task-ec0a680207fdc9dc8054b800ae1fad0bbdff542267bd610d2c3779e4dd508416)
- **成功结果** `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.id` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.confirmed_at` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.authorization_id`

<a id="cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49--interaction-0fc016ebba5dcdf526d25624c24d7e3a023ea66a58d49f1beed59bc4c818bea5--4ca013ce8c6a228e5a0a4584e945fa2bd050e66ae71338f5d4651f142068135a"></a>

#### `read.context-auto-renewal-592a5a69802d#get-6`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readConfirmationStopRenewal` · `GET /stop-renewal-confirmations/{stopRenewalConfirmationId}`
- **场景前置** `stop-auto-renewal#stopped`
- **资源绑定** `stopRenewalConfirmationId` 来自 `read_15_stopRenewalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49--interaction-852cd67850de0c8d058b00a8b8790033b1ff6b121c686474b6f49a9338655130"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `stop-auto-renewal#stopped`
- **关联任务** [服务端](tasks.md#implementation-task-ff0d2d502876e9f4e0511345ae9d8524a71ace38cd657d9c2aceef87320471f6) · [前端对接](tasks.md#implementation-task-e4f3950a02ea16c44f8afa69c634c5f9e8e306f319083a0a9016044fecb26b75) · [HTTP 验收](tasks.md#implementation-task-ec0a680207fdc9dc8054b800ae1fad0bbdff542267bd610d2c3779e4dd508416)
- **成功结果** `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.id` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.confirmed_at` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.authorization_id`

<a id="cap-read-route-read-2912e97a-8ae6-5d2c-8168--f561e71f89e25dc14f6c455f091e760169b3147a9acebd409705fd4f91fa1a49--interaction-852cd67850de0c8d058b00a8b8790033b1ff6b121c686474b6f49a9338655130--9b73b5adb627ef87536cb71a92ac5df5387e01460c2da50fea8300bb6d9f36c3"></a>

#### `read.context-auto-renewal-592a5a69802d#get-5`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readConfirmationStopRenewal` · `GET /stop-renewal-confirmations/{stopRenewalConfirmationId}`
- **场景前置** `stop-auto-renewal#stopped`
- **资源绑定** `stopRenewalConfirmationId` 来自 `read_15_stopRenewalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a"></a>

## [读取资源详情](slices/cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a.json)

<a id="cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a--interaction-694b6a4223476a596271bf66527137fc6ca9fead3d3e07a13226a285df87b553"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `renewal-core#renewed`
- **关联任务** [服务端](tasks.md#implementation-task-cc9f174c0b49845fffe7246150512aab36d11127b93545339595deb122dd8cbc) · [前端对接](tasks.md#implementation-task-a32804e5f710b2806ecce80a0301ff308fa01649cef302bd5ad2495e0587aee0) · [HTTP 验收](tasks.md#implementation-task-0b9a963b2b88c7c2b0e464fea8882e81118f2fa43509cfda7d87cb79cc0c6345)
- **成功结果** `4794f9dd-05c3-5239-8538-65b586158f5f` · `4794f9dd-05c3-5239-8538-65b586158f5f.id` · `4794f9dd-05c3-5239-8538-65b586158f5f.confirmed_at` · `4794f9dd-05c3-5239-8538-65b586158f5f.transaction_id` · `4794f9dd-05c3-5239-8538-65b586158f5f.paid_minor` · `4794f9dd-05c3-5239-8538-65b586158f5f.active_until`

<a id="cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a--interaction-694b6a4223476a596271bf66527137fc6ca9fead3d3e07a13226a285df87b553--d6b1f40d77ef7aff839703ee5a0f71a0c1b77fdca738b04300d335963664273f"></a>

#### `read.context-membership-service-6a4b0119a48d#get-6`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readConfirmationRenewal` · `GET /renewal-confirmations/{renewalConfirmationId}`
- **场景前置** `renewal-core#renewed`
- **资源绑定** `renewalConfirmationId` 来自 `read_20_renewalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a--interaction-dd43cea44410e8c2e92b6d6df93ca8abde23dd308a2d28cd025d12fb762426d7"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `renewal-core#renewed`
- **关联任务** [服务端](tasks.md#implementation-task-cc9f174c0b49845fffe7246150512aab36d11127b93545339595deb122dd8cbc) · [前端对接](tasks.md#implementation-task-a32804e5f710b2806ecce80a0301ff308fa01649cef302bd5ad2495e0587aee0) · [HTTP 验收](tasks.md#implementation-task-0b9a963b2b88c7c2b0e464fea8882e81118f2fa43509cfda7d87cb79cc0c6345)
- **成功结果** `4794f9dd-05c3-5239-8538-65b586158f5f` · `4794f9dd-05c3-5239-8538-65b586158f5f.id` · `4794f9dd-05c3-5239-8538-65b586158f5f.confirmed_at` · `4794f9dd-05c3-5239-8538-65b586158f5f.transaction_id` · `4794f9dd-05c3-5239-8538-65b586158f5f.paid_minor` · `4794f9dd-05c3-5239-8538-65b586158f5f.active_until`

<a id="cap-read-route-read-4794f9dd-05c3-5239-8538--e82ee38ff1ec8e8519baaad76447eb85bff45c0c2baeb61f7487420dcb3ace2a--interaction-dd43cea44410e8c2e92b6d6df93ca8abde23dd308a2d28cd025d12fb762426d7--a842113301635895393ab4c5388c5c8bfab2758ce8adee3156040f51de2b3bf7"></a>

#### `read.context-membership-service-6a4b0119a48d#get-5`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readConfirmationRenewal` · `GET /renewal-confirmations/{renewalConfirmationId}`
- **场景前置** `renewal-core#renewed`
- **资源绑定** `renewalConfirmationId` 来自 `read_20_renewalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2"></a>

## [读取资源详情](slices/cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2.json)

<a id="cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2--interaction-5b0640a941f3c7704ec95e70c707d3e9c24adeb7929a7ed31758d4b0581ee635"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `cooling-off-refund-core#refund`
- **关联任务** [服务端](tasks.md#implementation-task-4cc944ffcd1fb053a9681fd7f5ff7f652268ab9954994191f9e5587761a791db) · [前端对接](tasks.md#implementation-task-08cc096b161228aaff6db492846cb3dd5ba26614ad54dee6a0494c12f701879c) · [HTTP 验收](tasks.md#implementation-task-2c3729037bd8a3128a3b9108294ffeb08a15303289bb5bd930f003886c8b6ac9)
- **成功结果** `49b445a7-fc01-56f0-b2d6-226a311e953f` · `49b445a7-fc01-56f0-b2d6-226a311e953f.id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.confirmed_at` · `49b445a7-fc01-56f0-b2d6-226a311e953f.original_transaction_id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.refunded_minor`

<a id="cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2--interaction-5b0640a941f3c7704ec95e70c707d3e9c24adeb7929a7ed31758d4b0581ee635--c5e35eaf468812d38ecb6400ef2e24a9f78d78304d9218fb761599bd08a19953"></a>

#### `read.context-membership-service-592a5a69802d#get-6`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}`
- **场景前置** `cooling-off-refund-core#refund`
- **资源绑定** `refundConfirmationId` 来自 `read_18_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2--interaction-84f15ea2823ebf4e6aa67add4af0220d6e5cdf1baeddda1164494295f68e9625"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `cooling-off-refund-core#refund`
- **关联任务** [服务端](tasks.md#implementation-task-4cc944ffcd1fb053a9681fd7f5ff7f652268ab9954994191f9e5587761a791db) · [前端对接](tasks.md#implementation-task-08cc096b161228aaff6db492846cb3dd5ba26614ad54dee6a0494c12f701879c) · [HTTP 验收](tasks.md#implementation-task-2c3729037bd8a3128a3b9108294ffeb08a15303289bb5bd930f003886c8b6ac9)
- **成功结果** `49b445a7-fc01-56f0-b2d6-226a311e953f` · `49b445a7-fc01-56f0-b2d6-226a311e953f.id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.confirmed_at` · `49b445a7-fc01-56f0-b2d6-226a311e953f.original_transaction_id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.refunded_minor`

<a id="cap-read-route-read-49b445a7-fc01-56f0-b2d6--1801cc0a598499dfa35c4136e0586690b768539da13b38d0934b7874095675b2--interaction-84f15ea2823ebf4e6aa67add4af0220d6e5cdf1baeddda1164494295f68e9625--e9ef0309248d8f7ff4bef5785026ef25710f1e0f7cdaf9486dcb83a24103887d"></a>

#### `read.context-membership-service-592a5a69802d#get-5`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}`
- **场景前置** `cooling-off-refund-core#refund`
- **资源绑定** `refundConfirmationId` 来自 `read_18_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8"></a>

## [读取资源详情](slices/cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8.json)

<a id="cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8--interaction-c05fa9cbf15b56298007d48dee1b262c15a808e3f2e56ea6b010a7ac1ddd168a"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core#activate`
- **关联任务** [服务端](tasks.md#implementation-task-c248878a6eaa3de6afe6fab43f24d1b73a31740406958f0cb7120ad3be7d605d) · [前端对接](tasks.md#implementation-task-9ea225b256fb02d5d45f9d0549c30013f538785b45c2d12d949936928ddd006f) · [HTTP 验收](tasks.md#implementation-task-b5e90d753e6b765eacd2d6484e8a21be5dd6d93fabfc5f731295c3c4ce59265c)
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8--interaction-c05fa9cbf15b56298007d48dee1b262c15a808e3f2e56ea6b010a7ac1ddd168a--0bea3d22bdc2b86258d719db02de1e50ffa7e112104b120a481f68ee66fd3c4b"></a>

#### `read.context-membership-service-fdf93bfb852e#get-9`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readRequestActivation` · `GET /activation-requests/{activationRequestId}`
- **场景前置** `activation-core#activate`
- **资源绑定** `activationRequestId` 来自 `purchase-and-activate_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8--interaction-f238691b0046a6341ff9a33007e0db440c483f860865d593814c759965385199"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#activate`
- **关联任务** [服务端](tasks.md#implementation-task-c248878a6eaa3de6afe6fab43f24d1b73a31740406958f0cb7120ad3be7d605d) · [前端对接](tasks.md#implementation-task-9ea225b256fb02d5d45f9d0549c30013f538785b45c2d12d949936928ddd006f) · [HTTP 验收](tasks.md#implementation-task-b5e90d753e6b765eacd2d6484e8a21be5dd6d93fabfc5f731295c3c4ce59265c)
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-read-route-read-58ebb49b-dda6-5595-a446--b75657592e09a4e627112c90ef3e98ca1dcde4df3c3ebdf31f726fb79a5426d8--interaction-f238691b0046a6341ff9a33007e0db440c483f860865d593814c759965385199--b04c7cf9a220e83fc16239cefcf6f58c8c3bf9e67562802032fda55bd2c3b2cb"></a>

#### `read.context-membership-service-fdf93bfb852e#get-10`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readRequestActivation` · `GET /activation-requests/{activationRequestId}`
- **场景前置** `activation-core#activate`
- **资源绑定** `activationRequestId` 来自 `purchase-and-activate_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47"></a>

## [读取资源详情](slices/cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47.json)

<a id="cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47--interaction-787166b6962735cbd0a376b1131eca445b22a936444cc1363745662633003f25"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-44feead0f87b7408e6d11ba14cbff72777fc4fb4ab74fe2a32d777547a292406) · [前端对接](tasks.md#implementation-task-c596b5658ffa642d5a9eea5d30fe8aa5f5f5220a4e0da257a95b7b8814ecf62a) · [HTTP 验收](tasks.md#implementation-task-ea37b939f43b705ce2336ed6627739df6315d1798a28038e84d7809689fa83fb)
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47--interaction-787166b6962735cbd0a376b1131eca445b22a936444cc1363745662633003f25--99838cb417bd3c5e7b76caf652fa0e7b30e225e04865f358e863a0b6d83dcc47"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-10`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readContractAutoRenewal` · `GET /auto-renewals/{contractId}`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47--interaction-b547962e369e18d875274bc0a6683255ad343cba104ecf49bc8f8cc120d52f3a"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-44feead0f87b7408e6d11ba14cbff72777fc4fb4ab74fe2a32d777547a292406) · [前端对接](tasks.md#implementation-task-c596b5658ffa642d5a9eea5d30fe8aa5f5f5220a4e0da257a95b7b8814ecf62a) · [HTTP 验收](tasks.md#implementation-task-ea37b939f43b705ce2336ed6627739df6315d1798a28038e84d7809689fa83fb)
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-read-route-read-685bbe02-6128-5e1d-bf7a--6a1a22f315ca94267b5a1727ad89feb60f53a0fe52e15f5ed893607265a39b47--interaction-b547962e369e18d875274bc0a6683255ad343cba104ecf49bc8f8cc120d52f3a--975999ee6add1906888943f4fe147bdd92edf3b2f7f5b61eeebb54c6f6ccb0e0"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-9`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readContractAutoRenewal` · `GET /auto-renewals/{contractId}`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b"></a>

## [读取资源详情](slices/cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b.json)

<a id="cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b--interaction-4f789d07ffaf96a28464ee4301187d2d39ea716ddfb47cab41c62bad4590803b"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#paid`
- **关联任务** [服务端](tasks.md#implementation-task-b8af306720fe705d2b0bc0c33282173538d3ea324b8b8f97fbf2d3ccf0000b00) · [前端对接](tasks.md#implementation-task-76259053ce1735493c3ccd8466c48d55ae676a1c8c9f629e3c47747e8f716ad6) · [HTTP 验收](tasks.md#implementation-task-91540dad567b8d6a45057d20c7173d503bb343a7fd0967c09acda45cf49583cf)
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b--interaction-4f789d07ffaf96a28464ee4301187d2d39ea716ddfb47cab41c62bad4590803b--92da1b87aaf5ed9747f2f0eafa840463e45a122375fdd5596b4bd09767671516"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-6`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readConfirmationAutoDebit` · `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid`
- **资源绑定** `autoDebitConfirmationId` 来自 `read_8_autoDebitConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b--interaction-5ec86f4296a51afaa0b1ff23a1c78c7332013a0b8dfb0ada21e64f5a6de97edb"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#paid`
- **关联任务** [服务端](tasks.md#implementation-task-b8af306720fe705d2b0bc0c33282173538d3ea324b8b8f97fbf2d3ccf0000b00) · [前端对接](tasks.md#implementation-task-76259053ce1735493c3ccd8466c48d55ae676a1c8c9f629e3c47747e8f716ad6) · [HTTP 验收](tasks.md#implementation-task-91540dad567b8d6a45057d20c7173d503bb343a7fd0967c09acda45cf49583cf)
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-read-route-read-89f27bf7-47a6-595b-b50a--759ed194a7e6a2260e30018d0baaebb30e9bf472df69f008ca18b3d550b2397b--interaction-5ec86f4296a51afaa0b1ff23a1c78c7332013a0b8dfb0ada21e64f5a6de97edb--cf08bca4a702529049c8a231793c1292094b59901ec1344df663bd1115fefa71"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-5`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readConfirmationAutoDebit` · `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid`
- **资源绑定** `autoDebitConfirmationId` 来自 `read_8_autoDebitConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8"></a>

## [读取资源详情](slices/cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8.json)

<a id="cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8--interaction-5dae7fc1c86accad9f83ba1cadc26ace5fa8c326549f70c83060008bfdde6502"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `stop-auto-renewal#stop`
- **关联任务** [服务端](tasks.md#implementation-task-2fe1ac73af672195514bd9a039ab0eaf7b62029c84fbf869f0a4b5c3917d57fc) · [前端对接](tasks.md#implementation-task-1f88b9ed6d7e15460501896c4ee7aff1bd65e756083eb334e4516b1c2b41e30b) · [HTTP 验收](tasks.md#implementation-task-f7359611e6d213aff0db6f04d439f9f4ebf9b3503f37501c6c99f0ba82258085)
- **成功结果** `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.id` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.started_at` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.expired_at`

<a id="cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8--interaction-5dae7fc1c86accad9f83ba1cadc26ace5fa8c326549f70c83060008bfdde6502--5da9a43c494a20601ecf32b53af5da4621153b09104fbaa9a2b5fe0a35840fdd"></a>

#### `read.context-auto-renewal-592a5a69802d#get-7`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readRequestStopRenewal` · `GET /stop-renewal-requests/{stopRenewalRequestId}`
- **场景前置** `stop-auto-renewal#stop`
- **资源绑定** `stopRenewalRequestId` 来自 `cooling-off-refund_capture_14_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8--interaction-c4c30b025e1e3ca98215dd55aaec245ffb83e57dcc889fb2b40087a0d7258cd5"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `stop-auto-renewal#stop`
- **关联任务** [服务端](tasks.md#implementation-task-2fe1ac73af672195514bd9a039ab0eaf7b62029c84fbf869f0a4b5c3917d57fc) · [前端对接](tasks.md#implementation-task-1f88b9ed6d7e15460501896c4ee7aff1bd65e756083eb334e4516b1c2b41e30b) · [HTTP 验收](tasks.md#implementation-task-f7359611e6d213aff0db6f04d439f9f4ebf9b3503f37501c6c99f0ba82258085)
- **成功结果** `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.id` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.started_at` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.expired_at`

<a id="cap-read-route-read-9b8bf291-50de-5cb9-8b5a--e4b36b12fcf974376daadfe79808def907b691a55ca78a4f670a595f21b911e8--interaction-c4c30b025e1e3ca98215dd55aaec245ffb83e57dcc889fb2b40087a0d7258cd5--f9ecdd1eca534cbefbe1311f62846e4c61127223d25689302152b3f8e1326b97"></a>

#### `read.context-auto-renewal-592a5a69802d#get-8`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readRequestStopRenewal` · `GET /stop-renewal-requests/{stopRenewalRequestId}`
- **场景前置** `stop-auto-renewal#stop`
- **资源绑定** `stopRenewalRequestId` 来自 `cooling-off-refund_capture_14_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494"></a>

## [读取资源详情](slices/cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494.json)

<a id="cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494--interaction-042751a06fdbccc847ec9c848aee2e33592f4645b8417c9f84de884e81b1dde0"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#charge`
- **关联任务** [服务端](tasks.md#implementation-task-7d5482a9921b0ce30189df8fd2ebc1e6f700c31f41acf6e77173f4e00aad3278) · [前端对接](tasks.md#implementation-task-60b296375a5afdfdb8cbbf5f2a213516ea0e82fb39a1579d6e983e44479084a0) · [HTTP 验收](tasks.md#implementation-task-5f82cf7176734c06dc305168128fafe2b503e5cabd5668c444b7186626b02e11)
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494--interaction-042751a06fdbccc847ec9c848aee2e33592f4645b8417c9f84de884e81b1dde0--1a5446df31a5c831ab96a312ccf4a3406db9f96179dc1f9c32b7c609d2207351"></a>

#### `read.context-membership-service-fdf93bfb852e#get-12`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readRequestRecharge` · `GET /recharges/{rechargeId}`
- **场景前置** `activation-core#charge`
- **资源绑定** `rechargeId` 来自 `purchase-and-activate_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`

<a id="cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494--interaction-6ca8a51ff570ef9653351c58e4c1e203120399fb03b235d728d3ef2884fa1449"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core#charge`
- **关联任务** [服务端](tasks.md#implementation-task-7d5482a9921b0ce30189df8fd2ebc1e6f700c31f41acf6e77173f4e00aad3278) · [前端对接](tasks.md#implementation-task-60b296375a5afdfdb8cbbf5f2a213516ea0e82fb39a1579d6e983e44479084a0) · [HTTP 验收](tasks.md#implementation-task-5f82cf7176734c06dc305168128fafe2b503e5cabd5668c444b7186626b02e11)
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-read-route-read-9e14a0e1-fc58-5680-839b--59134c299b9a3bb886bf9af09b6e585ffa2da4c2f6f759e353498b621070c494--interaction-6ca8a51ff570ef9653351c58e4c1e203120399fb03b235d728d3ef2884fa1449--ba83724a611a396d401cb567477a57ba442cbc70dea3b24a7e24a5886623b134"></a>

#### `read.context-membership-service-fdf93bfb852e#get-11`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readRequestRecharge` · `GET /recharges/{rechargeId}`
- **场景前置** `activation-core#charge`
- **资源绑定** `rechargeId` 来自 `purchase-and-activate_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`

<a id="cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748"></a>

## [读取资源详情](slices/cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748.json)

<a id="cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748--interaction-73545c0c9b8190d976ddbb78d61f55751e0b972ccab91d328feaa3bd9f5e3a5d"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll`
- **关联任务** [服务端](tasks.md#implementation-task-70543d81920d0647a0a500b9d152f8e917ae899ca20628dea8299766bae1bcdb) · [前端对接](tasks.md#implementation-task-9d544ec9c77e23cd2fa41fcf06caf382e292199daa7e936f092b97ce2e1ecea0) · [HTTP 验收](tasks.md#implementation-task-82ea21f381213e1beecb2ed38bf9f908baec2e261449a28d32d2e9b4b1426fca)
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748--interaction-73545c0c9b8190d976ddbb78d61f55751e0b972ccab91d328feaa3bd9f5e3a5d--09265ba7ce273a369574a7baa883d3169130964bc78a50b9e55dc64b6f1ed087"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-11`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readRequestAutoEnroll` · `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **场景前置** `auto-renewal-enrollment#enroll`
- **资源绑定** `autoEnrollRequestId` 来自 `auto-renewal-enrollment_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748--interaction-db7df96e9ba1adea00455d9ae0653564fa532cbddfa2867c9e96fdce987909ed"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#enroll`
- **关联任务** [服务端](tasks.md#implementation-task-70543d81920d0647a0a500b9d152f8e917ae899ca20628dea8299766bae1bcdb) · [前端对接](tasks.md#implementation-task-9d544ec9c77e23cd2fa41fcf06caf382e292199daa7e936f092b97ce2e1ecea0) · [HTTP 验收](tasks.md#implementation-task-82ea21f381213e1beecb2ed38bf9f908baec2e261449a28d32d2e9b4b1426fca)
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-read-route-read-b30e9ad4-4c8d-552f-81b1--49095f75fce88b6b0fd4101be09cb47e7bbde5cb401ca00972614c42bd96d748--interaction-db7df96e9ba1adea00455d9ae0653564fa532cbddfa2867c9e96fdce987909ed--d00c1baa4e69bb7fea69dd4d3dfa437ef097a43711b7b9327a76050f28f8a71a"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-12`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readRequestAutoEnroll` · `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **场景前置** `auto-renewal-enrollment#enroll`
- **资源绑定** `autoEnrollRequestId` 来自 `auto-renewal-enrollment_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6"></a>

## [读取资源详情](slices/cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6.json)

<a id="cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6--interaction-2c87a9c681baa13bebbff58c1349affdeaece2e72382155d0bb99000bf3352cc"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `cooling-off-refund-core#cancel`
- **关联任务** [服务端](tasks.md#implementation-task-7562f5435b7ceebf0d3d2dc7f51ab833c747b2f58dfef2f4c6010e92344a55de) · [前端对接](tasks.md#implementation-task-8d649a854ffa766ac93496a20c5ca56c866a212e7f006e728f5f2023f482c8b1) · [HTTP 验收](tasks.md#implementation-task-86216303c14782241f682a9bcde649eb88a47ff8b3c6cc87acecea6e4a50c2bd)
- **成功结果** `ca06bf89-2c7a-54a2-8b26-61c81c5224a7` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.id` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.started_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.expired_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.requested_minor` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.recharge_id`

<a id="cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6--interaction-2c87a9c681baa13bebbff58c1349affdeaece2e72382155d0bb99000bf3352cc--c6c98aa29654fefe24e40565672b719f03513d2627d070f8704f7163fb4ebe72"></a>

#### `read.context-membership-service-592a5a69802d#get-7`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}`
- **场景前置** `cooling-off-refund-core#cancel`
- **资源绑定** `refundRequestId` 来自 `cooling-off-refund_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6--interaction-919314bf311917cfe66ab51ada8b7c1ea3656b61ecbbc0193a02663ff490feb3"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `cooling-off-refund-core#cancel`
- **关联任务** [服务端](tasks.md#implementation-task-7562f5435b7ceebf0d3d2dc7f51ab833c747b2f58dfef2f4c6010e92344a55de) · [前端对接](tasks.md#implementation-task-8d649a854ffa766ac93496a20c5ca56c866a212e7f006e728f5f2023f482c8b1) · [HTTP 验收](tasks.md#implementation-task-86216303c14782241f682a9bcde649eb88a47ff8b3c6cc87acecea6e4a50c2bd)
- **成功结果** `ca06bf89-2c7a-54a2-8b26-61c81c5224a7` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.id` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.started_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.expired_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.requested_minor` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.recharge_id`

<a id="cap-read-route-read-ca06bf89-2c7a-54a2-8b26--9d492b825238f3442a43ed309f01ddf1d76300af347827bf54efccb5045f57e6--interaction-919314bf311917cfe66ab51ada8b7c1ea3656b61ecbbc0193a02663ff490feb3--6d5e522a646aa8ab32be43b82ed5617eab2ba153e18a17830070e084d79fac4e"></a>

#### `read.context-membership-service-592a5a69802d#get-8`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}`
- **场景前置** `cooling-off-refund-core#cancel`
- **资源绑定** `refundRequestId` 来自 `cooling-off-refund_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0"></a>

## [读取资源详情](slices/cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0.json)

<a id="cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0--interaction-6ecb139e7bd2fe2d8b59cbb22847490afa062f16417e701d121d6c8967be9bb7"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-98fd43217ce95707d2f5947d84e4b1f13920dc4b2d30fa444b70a5805730cf78) · [前端对接](tasks.md#implementation-task-55aa9d5a001d8a712279645198b0384e4712765f809fb706c0e13eb68c8089a7) · [HTTP 验收](tasks.md#implementation-task-14ffe0b46e2b29cbfdcf0ef7190d86af9d3e2cbed0fd07f4f7981c0d0d8a9ae3)
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0--interaction-6ecb139e7bd2fe2d8b59cbb22847490afa062f16417e701d121d6c8967be9bb7--a9caf3e77396c24aae5349f2c5c43101e05fa86aa59149ea4ca97412d0a5e07c"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-7`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readRequestAutoDebit` · `GET /auto-debit-requests/{autoDebitRequestId}`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0--interaction-a668f6183ee9d1d122405136e27f18da616c453f1c61cdc7371c20eea26e40e7"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-98fd43217ce95707d2f5947d84e4b1f13920dc4b2d30fa444b70a5805730cf78) · [前端对接](tasks.md#implementation-task-55aa9d5a001d8a712279645198b0384e4712765f809fb706c0e13eb68c8089a7) · [HTTP 验收](tasks.md#implementation-task-14ffe0b46e2b29cbfdcf0ef7190d86af9d3e2cbed0fd07f4f7981c0d0d8a9ae3)
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-read-route-read-cea0eaac-309c-5a8a-bb08--a3154772bd43e1d550a52831a21a7543e3a8559adc6e33712a8ebe5af56613e0--interaction-a668f6183ee9d1d122405136e27f18da616c453f1c61cdc7371c20eea26e40e7--035e7d5eb575297c22f72967952b8936b66e9baddf706d7ba6c86cf5f360bb59"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-8`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readRequestAutoDebit` · `GET /auto-debit-requests/{autoDebitRequestId}`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6"></a>

## [读取资源详情](slices/cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6.json)

<a id="cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6--interaction-1e9e82a46f3afea7bb5e2fb3df2543145544778897592c91e5ef597d646fec0d"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#enabled`
- **关联任务** [服务端](tasks.md#implementation-task-5311452e2bfb52e9846ab60da4259970f22c0a5d29e3710066b577386c172753) · [前端对接](tasks.md#implementation-task-89cb5b9a060f35ef3262b176dc2ac27a4f44805e9b363fd24c39205471bf60fc) · [HTTP 验收](tasks.md#implementation-task-d1b8201f89ae8685e4283759bf0d08ce024f03363652c7c54c65feaa4ee3acd0)
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6--interaction-1e9e82a46f3afea7bb5e2fb3df2543145544778897592c91e5ef597d646fec0d--0a16fc457d6918fafa7ff8c85360c58867df64deeed52a00eb7045dd3e34bf34"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-8`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `readConfirmationAutoEnroll` · `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **场景前置** `auto-renewal-enrollment#enabled`
- **资源绑定** `autoEnrollConfirmationId` 来自 `read_4_autoEnrollConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6--interaction-7635124bb61be7638d092f3a981b6ab9923407c97f611719668b110632aa10f9"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled`
- **关联任务** [服务端](tasks.md#implementation-task-5311452e2bfb52e9846ab60da4259970f22c0a5d29e3710066b577386c172753) · [前端对接](tasks.md#implementation-task-89cb5b9a060f35ef3262b176dc2ac27a4f44805e9b363fd24c39205471bf60fc) · [HTTP 验收](tasks.md#implementation-task-d1b8201f89ae8685e4283759bf0d08ce024f03363652c7c54c65feaa4ee3acd0)
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-read-route-read-da71f9a0-1572-5ad1-8941--80084b1fe259ff1a19674c7b4c1fb567cac8aadeb9cca8cba5e906abc28e2cb6--interaction-7635124bb61be7638d092f3a981b6ab9923407c97f611719668b110632aa10f9--221f3d185bab62155ecdf5c62b09ff151f16824666e68c14d2fae5a65c042813"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-7`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `readConfirmationAutoEnroll` · `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **场景前置** `auto-renewal-enrollment#enabled`
- **资源绑定** `autoEnrollConfirmationId` 来自 `read_4_autoEnrollConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603"></a>

## [读取资源详情](slices/cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603.json)

<a id="cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603--interaction-3583a6aebd4d63a1dad946fd4fe842ad62ffe87a17db63655e3c6a33036192bf"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-359a06a22848aa0d3699f728395674f02f74c861b0f6ca929a9a371f96cd3a88) · [前端对接](tasks.md#implementation-task-7c07d7eb01f35496b50e8cba065bd2d37ed39feef0da1e63547715111527825e) · [HTTP 验收](tasks.md#implementation-task-a8dc4aafad4414ea05be6b4fa887e35cea9e6fc24a89be07d22846d72dc2125d)
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603--interaction-3583a6aebd4d63a1dad946fd4fe842ad62ffe87a17db63655e3c6a33036192bf--30775427d054f1ccbb5d9642420475bc21c53a05a0e479832e6ed1012388a8ac"></a>

#### `read.context-membership-service-227907902490#get-4`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readContractMembership` · `GET /memberships/{contractId}`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `read_0_contractId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603--interaction-d1cd48a8c1e8f95773875a314e4b4a540a8d8013ee347ebb1debdd19dccfd8a9"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-359a06a22848aa0d3699f728395674f02f74c861b0f6ca929a9a371f96cd3a88) · [前端对接](tasks.md#implementation-task-7c07d7eb01f35496b50e8cba065bd2d37ed39feef0da1e63547715111527825e) · [HTTP 验收](tasks.md#implementation-task-a8dc4aafad4414ea05be6b4fa887e35cea9e6fc24a89be07d22846d72dc2125d)
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-read-route-read-f753be58-567e-55d6-b7de--06189eb228426dccfdce880be3bc7e72ce80ce2efbafbf6a093880042b642603--interaction-d1cd48a8c1e8f95773875a314e4b4a540a8d8013ee347ebb1debdd19dccfd8a9--ebbc9c0b3d04511fe2cdb19d3adfb788cf84ca26aefa280dff7fd5c2c396ec7a"></a>

#### `read.context-membership-service-227907902490#get-3`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readContractMembership` · `GET /memberships/{contractId}`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `read_0_contractId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c"></a>

## [读取资源详情](slices/cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c.json)

<a id="cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c--interaction-bb8c55c20ad1aba624b7be2c397a7f1cb6f1d77c50ba4ad5679000fe8ff16f52"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#activated`
- **关联任务** [服务端](tasks.md#implementation-task-832d499d79b7da1158d8b7f6e1ecb3e21f4c2b8080424de7908c59d121f61225) · [前端对接](tasks.md#implementation-task-b7c7de5ba5b1a6d7b094fa617c4bc9261198521fcfc39e6a62e1552b7d1ed526) · [HTTP 验收](tasks.md#implementation-task-e1882991ddd35254ea8dc49bf8046eebd706ffec9573b1d2c2468f335c11d0f2)
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c--interaction-bb8c55c20ad1aba624b7be2c397a7f1cb6f1d77c50ba4ad5679000fe8ff16f52--b4d44dcf2615bec669297abb0e73c2be4cd3e10382848efd3a6639478ad11c9b"></a>

#### `read.context-membership-service-fdf93bfb852e#get-8`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `readConfirmationActivation` · `GET /activation-confirmations/{activationConfirmationId}`
- **场景前置** `activation-core#activated`
- **资源绑定** `activationConfirmationId` 来自 `read_12_activationConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c--interaction-ede41aa6c646e6a9927b6193a8bd443d39f1eb0ecd023cd1a8828382d73ab86c"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core#activated`
- **关联任务** [服务端](tasks.md#implementation-task-832d499d79b7da1158d8b7f6e1ecb3e21f4c2b8080424de7908c59d121f61225) · [前端对接](tasks.md#implementation-task-b7c7de5ba5b1a6d7b094fa617c4bc9261198521fcfc39e6a62e1552b7d1ed526) · [HTTP 验收](tasks.md#implementation-task-e1882991ddd35254ea8dc49bf8046eebd706ffec9573b1d2c2468f335c11d0f2)
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-read-route-read-f8bc07c9-813d-5e2a-af79--48020e2ad7ec1fad4b01f96938acfa8377ac05f9156cf4faacd6662637a65a3c--interaction-ede41aa6c646e6a9927b6193a8bd443d39f1eb0ecd023cd1a8828382d73ab86c--04759d207f7ec24cb880595d6e76334ca8207e231dd61124638ae803e598566c"></a>

#### `read.context-membership-service-fdf93bfb852e#get-7`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `readConfirmationActivation` · `GET /activation-confirmations/{activationConfirmationId}`
- **场景前置** `activation-core#activated`
- **资源绑定** `activationConfirmationId` 来自 `read_12_activationConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33"></a>

## [读取资源详情](slices/cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33.json)

<a id="cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33--interaction-41cab66d6a97f2364f51c7e5087bf02325f5c112883aaca00737e05517ea0024"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `renewal-core#renew`
- **关联任务** [服务端](tasks.md#implementation-task-48b72d19f25eb08517e8bccb0b94a9110b9f85612f7f56561ec26add4dda36d7) · [前端对接](tasks.md#implementation-task-d4356e6ae4c33dd9b5a849207579ef83de96fa956ec656b40936dbb9938b7b06) · [HTTP 验收](tasks.md#implementation-task-8624f68527f0edbef280c8757e164e905014dd752aac8304aa3955f8b9f165b8)
- **成功结果** `4794f9dd-05c3-5239-8538-65b586158f5f` · `4794f9dd-05c3-5239-8538-65b586158f5f.id` · `4794f9dd-05c3-5239-8538-65b586158f5f.confirmed_at` · `4794f9dd-05c3-5239-8538-65b586158f5f.transaction_id` · `4794f9dd-05c3-5239-8538-65b586158f5f.paid_minor` · `4794f9dd-05c3-5239-8538-65b586158f5f.active_until`

<a id="cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33--interaction-41cab66d6a97f2364f51c7e5087bf02325f5c112883aaca00737e05517ea0024--8f4877c42e83be617a7cff532397b22685faeb5cf7fecf73276a483b1bf6d71a"></a>

#### `read.context-membership-service-6a4b0119a48d#get-4`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `read-from-request.renewalConfirmationRenewal` · `GET /renewal-requests/{renewalRequestId}/confirmation`
- **场景前置** `renewal-core#renew`
- **资源绑定** `renewalRequestId` 来自 `renew-membership_capture_19_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33--interaction-79e83cdc6392565590b37aa817e388d79f5779baa50c64cdd26887a301839e4c"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `renewal-core#renew`
- **关联任务** [服务端](tasks.md#implementation-task-48b72d19f25eb08517e8bccb0b94a9110b9f85612f7f56561ec26add4dda36d7) · [前端对接](tasks.md#implementation-task-d4356e6ae4c33dd9b5a849207579ef83de96fa956ec656b40936dbb9938b7b06) · [HTTP 验收](tasks.md#implementation-task-8624f68527f0edbef280c8757e164e905014dd752aac8304aa3955f8b9f165b8)
- **成功结果** `4794f9dd-05c3-5239-8538-65b586158f5f` · `4794f9dd-05c3-5239-8538-65b586158f5f.id` · `4794f9dd-05c3-5239-8538-65b586158f5f.confirmed_at` · `4794f9dd-05c3-5239-8538-65b586158f5f.transaction_id` · `4794f9dd-05c3-5239-8538-65b586158f5f.paid_minor` · `4794f9dd-05c3-5239-8538-65b586158f5f.active_until`

<a id="cap-read-route-read-from-1b65ef0a-0844-5c72--aee9b70b916ecd9436278c8d76dbb3c2d333d640068e5310882e9b274d021b33--interaction-79e83cdc6392565590b37aa817e388d79f5779baa50c64cdd26887a301839e4c--ed954ab289875914a2694722597dcf1b687f82038f04d8eeb14537b2a4a82a83"></a>

#### `read.context-membership-service-6a4b0119a48d#get-3`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `read-from-request.renewalConfirmationRenewal` · `GET /renewal-requests/{renewalRequestId}/confirmation`
- **场景前置** `renewal-core#renew`
- **资源绑定** `renewalRequestId` 来自 `renew-membership_capture_19_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6"></a>

## [读取资源详情](slices/cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6.json)

<a id="cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6--interaction-33a27799fa72bc32806c86cb7e3773c4c7e7e7d98cfd81615070b07ccf4f4c63"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-55ac23950049d5a60e2afd01cade1a0cca5c0a848067d1f863545f311510b084) · [前端对接](tasks.md#implementation-task-3798ae00ecaa08effe4a6148495948ea0ebad5eab2398ba1e50dd7ecf47a1e15) · [HTTP 验收](tasks.md#implementation-task-9400e61a00a403601e4f21092514fa2eb6ff3de0771915822b0f8c842cffa817)
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6--interaction-33a27799fa72bc32806c86cb7e3773c4c7e7e7d98cfd81615070b07ccf4f4c63--04b59ef5177e810862da7a8b7c274553a9a14b6c701fe1f422b614d3511fccb9"></a>

#### `read.context-membership-service-fdf93bfb852e#get-6`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `read-from-request.activationConfirmationActivation` · `GET /memberships/{contractId}/activation/confirmation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6--interaction-e44746c5efcbea96c00d50079d1a5443155eb98cbd56a3b91f412847af276e33"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-55ac23950049d5a60e2afd01cade1a0cca5c0a848067d1f863545f311510b084) · [前端对接](tasks.md#implementation-task-3798ae00ecaa08effe4a6148495948ea0ebad5eab2398ba1e50dd7ecf47a1e15) · [HTTP 验收](tasks.md#implementation-task-9400e61a00a403601e4f21092514fa2eb6ff3de0771915822b0f8c842cffa817)
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-read-route-read-from-58ebb49b-dda6-5595--4cf11eac04f3ce0691289b0540dd76d284ae4036a4901dd2a4ec2500d8a322b6--interaction-e44746c5efcbea96c00d50079d1a5443155eb98cbd56a3b91f412847af276e33--a5bb04ed0c266361ce1f3c5a770b2ea436259a1232bace2001dab59f340daf63"></a>

#### `read.context-membership-service-fdf93bfb852e#get-5`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `read-from-request.activationConfirmationActivation` · `GET /memberships/{contractId}/activation/confirmation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757"></a>

## [读取资源详情](slices/cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757.json)

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757--interaction-21e8e7903e101ce78bf41afcb94f14d998b2cca38ee7a5628bb7f82c1f86a0f7"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-1ae46aa080fa4539298c6ef3a12d61361b70d10f33a426177fd081ab0727a6f6) · [前端对接](tasks.md#implementation-task-53d86a680e54432bd3edee2ed8196f074fbc9a298f618c0af09ed36ad7a56ad3) · [HTTP 验收](tasks.md#implementation-task-6f58aac36a4b81d54bae437ef9d0dd59c4131f008d6ce95533a2db4cbfa4bad9)
- **成功结果** `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.id` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.started_at` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.expired_at`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757--interaction-21e8e7903e101ce78bf41afcb94f14d998b2cca38ee7a5628bb7f82c1f86a0f7--9c14a59685bf1ba930127fc8cd5c46105e41f7b26a7346dce5e68a966b46983e"></a>

#### `read.context-auto-renewal-592a5a69802d#get-1`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `read-from-contract.auto-renewalRequestStopRenewal` · `GET /auto-renewals/{contractId}/stop-renewal`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757--interaction-d379283f77b6c88e2b68bab044416cd2f5046ada90208cd779d5e766d095f456"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-1ae46aa080fa4539298c6ef3a12d61361b70d10f33a426177fd081ab0727a6f6) · [前端对接](tasks.md#implementation-task-53d86a680e54432bd3edee2ed8196f074fbc9a298f618c0af09ed36ad7a56ad3) · [HTTP 验收](tasks.md#implementation-task-6f58aac36a4b81d54bae437ef9d0dd59c4131f008d6ce95533a2db4cbfa4bad9)
- **成功结果** `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.id` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.started_at` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.expired_at`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--963964d9d2f949ae9e7edf70ed4df4b9894b55fd521593162261899643de9757--interaction-d379283f77b6c88e2b68bab044416cd2f5046ada90208cd779d5e766d095f456--1f9c7d8e51626ce9fbc82a26b6b987fb513998a96fb9dfab0d9d83bff1f1c98c"></a>

#### `read.context-auto-renewal-592a5a69802d#get-2`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `read-from-contract.auto-renewalRequestStopRenewal` · `GET /auto-renewals/{contractId}/stop-renewal`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3"></a>

## [读取资源详情](slices/cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3.json)

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3--interaction-3172d13feceb4b4a2d92dfc4ba533c62af21f17e714eac005c5558467ca71c1d"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-f7ed7faa69f4a003e985a4e0ed353653a201c803361a894b193331f9609a04d9) · [前端对接](tasks.md#implementation-task-fbc1722166ec54bc4907700a39499040c965049ff1fb17e4324489b7b706822c) · [HTTP 验收](tasks.md#implementation-task-86f23db7683f937e964ca112de9204e7f77154b48f9601e2c45fbfbc3c5eb86e)
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3--interaction-3172d13feceb4b4a2d92dfc4ba533c62af21f17e714eac005c5558467ca71c1d--1772ec7b532c2ac03fa237657a9bfcfe752ef80dd6e0ea5b868cf3fb045bfd44"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-4`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `read-from-contract.auto-renewalRequestAutoEnroll` · `GET /auto-renewals/{contractId}/auto-enroll`
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3--interaction-51cb58533d61c91b398297ee0b4e16a04e94e358577c8862c63e51b2ac8119a8"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-f7ed7faa69f4a003e985a4e0ed353653a201c803361a894b193331f9609a04d9) · [前端对接](tasks.md#implementation-task-fbc1722166ec54bc4907700a39499040c965049ff1fb17e4324489b7b706822c) · [HTTP 验收](tasks.md#implementation-task-86f23db7683f937e964ca112de9204e7f77154b48f9601e2c45fbfbc3c5eb86e)
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-read-route-read-from-685bbe02-6128-5e1d--eecdc4e004f4f50a5c75cc298903683aa62cb52304b8c0bb1366d412fa8c42a3--interaction-51cb58533d61c91b398297ee0b4e16a04e94e358577c8862c63e51b2ac8119a8--f4b379d720bd1e00ff47d17c05c46101b274ff02b47afa60624fecec598e6ac7"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-3`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `read-from-contract.auto-renewalRequestAutoEnroll` · `GET /auto-renewals/{contractId}/auto-enroll`
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b"></a>

## [读取资源详情](slices/cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b.json)

<a id="cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b--interaction-6bd6d4898670f97251edc10da66e21c799336dd9dd7f7d30b0de3bf5928cd08a"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-92f8ace7f94932ba6cf613d6f7bdb694cad2315e8b406f0304bf98d150b8d023) · [前端对接](tasks.md#implementation-task-324be3cbb6022ea75b3899a46187b316c9c9540ee3470c8a507b897728b07d6c) · [HTTP 验收](tasks.md#implementation-task-cb02ea0b34e91f89089a06be6d3e357c5a60e314e98f7d3334e76fbd6488e81a)
- **成功结果** `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.id` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.confirmed_at` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.authorization_id`

<a id="cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b--interaction-6bd6d4898670f97251edc10da66e21c799336dd9dd7f7d30b0de3bf5928cd08a--6126e9331857923e4845b90065f59d3c61dda87f7abbb8213928a8035476d288"></a>

#### `read.context-auto-renewal-592a5a69802d#get-4`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `read-from-request.stop-renewalConfirmationStopRenewal` · `GET /auto-renewals/{contractId}/stop-renewal/confirmation`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b--interaction-f6cccd7f5c18b954a48849ef66bfb7d0c0d6fd53cde01dea67ce587fa85e1819"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-92f8ace7f94932ba6cf613d6f7bdb694cad2315e8b406f0304bf98d150b8d023) · [前端对接](tasks.md#implementation-task-324be3cbb6022ea75b3899a46187b316c9c9540ee3470c8a507b897728b07d6c) · [HTTP 验收](tasks.md#implementation-task-cb02ea0b34e91f89089a06be6d3e357c5a60e314e98f7d3334e76fbd6488e81a)
- **成功结果** `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.id` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.confirmed_at` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.authorization_id`

<a id="cap-read-route-read-from-9b8bf291-50de-5cb9--d2830262713ed054bd3ae36e9ab4da08fb3e8f7795df842c85f1c3be40b2ad9b--interaction-f6cccd7f5c18b954a48849ef66bfb7d0c0d6fd53cde01dea67ce587fa85e1819--36016a71bd9ef63eb96587372e39910fc6e171ced348d14cb07e626b457c6463"></a>

#### `read.context-auto-renewal-592a5a69802d#get-3`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `read-from-request.stop-renewalConfirmationStopRenewal` · `GET /auto-renewals/{contractId}/stop-renewal/confirmation`
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9"></a>

## [读取资源详情](slices/cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9.json)

<a id="cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9--interaction-34dcdc757cd4da079eb1dc141f08721059277f175e8d51f573c41ffb744cfda4"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-6d913d07fc3edc0781c5566737260a6f0b63d6d97eb7247f323a3cedd493bcda) · [前端对接](tasks.md#implementation-task-b23146bf7553584a456bb60e7349970fac4a104c67eb6250dc4630f38ef29052) · [HTTP 验收](tasks.md#implementation-task-b8dfd6d420d79d99816bdf47e9030b7aa96893d51c801fa66b1888182d313e06)
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9--interaction-34dcdc757cd4da079eb1dc141f08721059277f175e8d51f573c41ffb744cfda4--d55f7cbe26897514977a15beda314feac06f109f52aa85bf64e66888874b1cfc"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-5`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `read-from-request.auto-enrollConfirmationAutoEnroll` · `GET /auto-renewals/{contractId}/auto-enroll/confirmation`
- **场景前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9--interaction-42257245ab51a498cfa17da640e6b233b13bfcafce9efe0f3900f768ed685209"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-6d913d07fc3edc0781c5566737260a6f0b63d6d97eb7247f323a3cedd493bcda) · [前端对接](tasks.md#implementation-task-b23146bf7553584a456bb60e7349970fac4a104c67eb6250dc4630f38ef29052) · [HTTP 验收](tasks.md#implementation-task-b8dfd6d420d79d99816bdf47e9030b7aa96893d51c801fa66b1888182d313e06)
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-read-route-read-from-b30e9ad4-4c8d-552f--3e0194f6918a2959de9844eae93e4625245186c642a6ef1ca832ebfee8dc3ea9--interaction-42257245ab51a498cfa17da640e6b233b13bfcafce9efe0f3900f768ed685209--b9fb5eb10e518a00744b7a14865471ca5d48ca276fcf03913407ca0c84d54bbe"></a>

#### `read.context-auto-renewal-858ad8d901eb#get-6`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `read-from-request.auto-enrollConfirmationAutoEnroll` · `GET /auto-renewals/{contractId}/auto-enroll/confirmation`
- **场景前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8"></a>

## [读取资源详情](slices/cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8.json)

<a id="cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8--interaction-959de2528acbcf3a36021f2e23f16cf0bfdb083aeeefd832a382af5e446206ad"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-85cbfd7cad8477bce2cd3588e4ce2a9b1071ba22cc6f7207442cd15a5fb8804b) · [前端对接](tasks.md#implementation-task-0a1dad082abdc3f6cab861c9fea88d02494ec745613e3c2c13b95cca5ea2e827) · [HTTP 验收](tasks.md#implementation-task-4ba10d6935b9daddb3d299bb925e989580851a95559e59aa1b10e85bdfba5933)
- **成功结果** `49b445a7-fc01-56f0-b2d6-226a311e953f` · `49b445a7-fc01-56f0-b2d6-226a311e953f.id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.confirmed_at` · `49b445a7-fc01-56f0-b2d6-226a311e953f.original_transaction_id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.refunded_minor`

<a id="cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8--interaction-959de2528acbcf3a36021f2e23f16cf0bfdb083aeeefd832a382af5e446206ad--8c59cc32622b9eda57e1f1757e71727556284ac445fbba7033ac979590d26d10"></a>

#### `read.context-membership-service-592a5a69802d#get-3`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /memberships/{contractId}/refund/confirmation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8--interaction-f9233aeaeb3ce658f3c9a0873d2a03398ca943156a1b198253c2cca8dbce8a0a"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-85cbfd7cad8477bce2cd3588e4ce2a9b1071ba22cc6f7207442cd15a5fb8804b) · [前端对接](tasks.md#implementation-task-0a1dad082abdc3f6cab861c9fea88d02494ec745613e3c2c13b95cca5ea2e827) · [HTTP 验收](tasks.md#implementation-task-4ba10d6935b9daddb3d299bb925e989580851a95559e59aa1b10e85bdfba5933)
- **成功结果** `49b445a7-fc01-56f0-b2d6-226a311e953f` · `49b445a7-fc01-56f0-b2d6-226a311e953f.id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.confirmed_at` · `49b445a7-fc01-56f0-b2d6-226a311e953f.original_transaction_id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.refunded_minor`

<a id="cap-read-route-read-from-ca06bf89-2c7a-54a2--830fabc7f81a2d490acece552bafb1ca5fa57215c6c82c7e7e0140f4146272b8--interaction-f9233aeaeb3ce658f3c9a0873d2a03398ca943156a1b198253c2cca8dbce8a0a--b4f5c83e3abda179d162e438ab06edc5010b5134a6342a0845d58cb1b03f1c35"></a>

#### `read.context-membership-service-592a5a69802d#get-4`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /memberships/{contractId}/refund/confirmation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66"></a>

## [读取资源详情](slices/cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66.json)

<a id="cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66--interaction-42e203ff6caba9ccaa72b51526a86014eba751dcd1b4a0daed54da4c7053e550"></a>

### 读取资源详情

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-bc1c7a47ff5306f37969c7e4ba6490f4e2766b18519e7fe683e2943646fbd227) · [前端对接](tasks.md#implementation-task-675fde4cfca9050b86cdf118c6471b79bb9bb5fe0e68a4fc478c4cf0e9473c6b) · [HTTP 验收](tasks.md#implementation-task-e731806260fd2c95a9180d87222872c4d237e85e9eb4c27134fa81e6e36bea40)
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66--interaction-42e203ff6caba9ccaa72b51526a86014eba751dcd1b4a0daed54da4c7053e550--ac16cae14ca7da16df09c4590dc79a719253db795f6019c583c1e561acfd41b3"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-3`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `read-from-request.auto-debitConfirmationAutoDebit` · `GET /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66--interaction-ca0e6c0015e88403e6add44d46c5083733a09f9eb67ecfa4c576add449ea7010"></a>

### 读取资源详情

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-bc1c7a47ff5306f37969c7e4ba6490f4e2766b18519e7fe683e2943646fbd227) · [前端对接](tasks.md#implementation-task-675fde4cfca9050b86cdf118c6471b79bb9bb5fe0e68a4fc478c4cf0e9473c6b) · [HTTP 验收](tasks.md#implementation-task-e731806260fd2c95a9180d87222872c4d237e85e9eb4c27134fa81e6e36bea40)
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-read-route-read-from-cea0eaac-309c-5a8a--ec9ed4f2411daadda672871a07b61a7efa15980cae6556c8f77699c205892d66--interaction-ca0e6c0015e88403e6add44d46c5083733a09f9eb67ecfa4c576add449ea7010--c809a42a65cf35df8a8153257743ea656bbb6a802c11e2b4e65005c2637bf21e"></a>

#### `read.context-auto-renewal-fdf93bfb852e#get-4`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `read-from-request.auto-debitConfirmationAutoDebit` · `GET /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da"></a>

## [读取资源详情](slices/cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da.json)

<a id="cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da--interaction-4619ad27afaccc18c0268dac982c56a5a9dbefbb5e9880215942d7ecf89994d0"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-a5fca42e4ed183169d9cc28cf9dcc54b341ab246ba7eba65e831557ef96166a8) · [前端对接](tasks.md#implementation-task-131b370cb6d7743e5c529524f244564b1aa628c192dbd5cc28bb506ebc887cdf) · [HTTP 验收](tasks.md#implementation-task-de4398e88aabf9f8314060719e29b110cfe6c58bbc4e3a86b5e519e1c2139d89)
- **成功结果** `ca06bf89-2c7a-54a2-8b26-61c81c5224a7` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.id` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.started_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.expired_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.requested_minor` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.recharge_id`

<a id="cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da--interaction-4619ad27afaccc18c0268dac982c56a5a9dbefbb5e9880215942d7ecf89994d0--7a5966f30749b4f88dc2fc13ccd641226007ef4656673b098741d32bd3667870"></a>

#### `read.context-membership-service-592a5a69802d#get-2`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `read-from-contract.membershipRequestRefund` · `GET /memberships/{contractId}/refund`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da--interaction-798f329ffbf886736316b467f2b6da4cb18e756f7c84105a3afc68d7c66643b1"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-a5fca42e4ed183169d9cc28cf9dcc54b341ab246ba7eba65e831557ef96166a8) · [前端对接](tasks.md#implementation-task-131b370cb6d7743e5c529524f244564b1aa628c192dbd5cc28bb506ebc887cdf) · [HTTP 验收](tasks.md#implementation-task-de4398e88aabf9f8314060719e29b110cfe6c58bbc4e3a86b5e519e1c2139d89)
- **成功结果** `ca06bf89-2c7a-54a2-8b26-61c81c5224a7` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.id` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.started_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.expired_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.requested_minor` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.recharge_id`

<a id="cap-read-route-read-from-f753be58-567e-55d6--ac53e94e670b537cc52eca929cdda08f6585087ed43650c768036e4ccb18c5da--interaction-798f329ffbf886736316b467f2b6da4cb18e756f7c84105a3afc68d7c66643b1--27996e583f146df7d0e571482d279f6437a4402674f14ecb49f3ed3d7c731506"></a>

#### `read.context-membership-service-592a5a69802d#get-1`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `read-from-contract.membershipRequestRefund` · `GET /memberships/{contractId}/refund`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733"></a>

## [读取资源详情](slices/cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733.json)

<a id="cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733--interaction-c07b31f5e4400e571d6963f57cfa5777d59c66d989e3cf8bf0e9dd137a806308"></a>

### 读取资源详情

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-fbea75cd30a4ae87772e07e1558feb0b56b45cb485606756db03b244f77eab18) · [前端对接](tasks.md#implementation-task-0713477504ea16d81dd13652ddd2e211639ab778c073dcb327206cb250b9f806) · [HTTP 验收](tasks.md#implementation-task-f7a3c8db090f0d4854d9eea81d63debecc68885b2180ce70aa9f6786a0daad62)
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733--interaction-c07b31f5e4400e571d6963f57cfa5777d59c66d989e3cf8bf0e9dd137a806308--b9a4d567819c764c3c3602eabd7e5f4b75ad6e2393946b43fb901cfd58dcb427"></a>

#### `read.context-membership-service-fdf93bfb852e#get-4`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `read-from-contract.membershipRequestActivation` · `GET /memberships/{contractId}/activation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733--interaction-d9466b595887b3c181d249bd4b934b91db3099a98690e0bf0df7b1d911d056ff"></a>

### 读取资源详情

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-fbea75cd30a4ae87772e07e1558feb0b56b45cb485606756db03b244f77eab18) · [前端对接](tasks.md#implementation-task-0713477504ea16d81dd13652ddd2e211639ab778c073dcb327206cb250b9f806) · [HTTP 验收](tasks.md#implementation-task-f7a3c8db090f0d4854d9eea81d63debecc68885b2180ce70aa9f6786a0daad62)
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-read-route-read-from-f753be58-567e-55d6--c912010fdee2b4e25817dc93f0347936d0f7a703b564b49bb5c679305051e733--interaction-d9466b595887b3c181d249bd4b934b91db3099a98690e0bf0df7b1d911d056ff--7820b1323ef7515eb6dc1ace81d70c5cf63f4f98bc48fdf01405618b8b3b732a"></a>

#### `read.context-membership-service-fdf93bfb852e#get-3`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `read-from-contract.membershipRequestActivation` · `GET /memberships/{contractId}/activation`
- **场景前置** `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9"></a>

## [登记自动续费关闭确认](slices/cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9.json)

<a id="cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9--interaction-4dd468ca2875e39e0379d40723b42d82688e2349bcd8351dac6f8157cc1eee47"></a>

### 续费服务商按《自动续费退订申请》关闭代扣授权，向续费订户出具《自动续费关闭确认》。这份授权的关闭时间为6月3日 08:05（UTC）。

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `stop-auto-renewal#stop` · `stop-auto-renewal#stopped#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ce001dd8e3c0058eb72c57a8f8dfb687351addfea3bdaa68c4f0d661a53ebd40) · [前端对接](tasks.md#implementation-task-0862b5599906be5d9f857b3ae51d6e2de40bb865b4beb46dd526af14bbbba126) · [HTTP 验收](tasks.md#implementation-task-19581af0b8bb1149cd71c7f78ee57f9c2eb3794dcf5f6952917ec4a65828edb0)
- **输入责任** `authorization_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.id` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.confirmed_at` · `2912e97a-8ae6-5d2c-8168-4ac05a6bf80e.authorization_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9--interaction-4dd468ca2875e39e0379d40723b42d82688e2349bcd8351dac6f8157cc1eee47--99dd4c08f9f0e5b9a7fccece14af4a60cb72f95f13c44b55aa5d37c3b4ad17cf"></a>

#### `cooling-off-refund` / `stop-auto-renewal#stopped`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal/confirmation`
- **入口资格** 从 `stop-auto-renewal#stopped#discover` 提供的当前关系 `ev:confirm-stop-renewal` 进入
- **场景前置** `stop-auto-renewal#stop` · `stop-auto-renewal#stopped#discover`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /stop-renewal-confirmations/{stopRenewalConfirmationId}`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["confirmed_at"]` = `"2026-06-03T08:05:00Z"` · `$["id"]` = `"cooling-off-refund-stopped"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/authorization_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9--interaction-4dd468ca2875e39e0379d40723b42d82688e2349bcd8351dac6f8157cc1eee47--385f485eef291f3b06dcc2ab104bf7fa47ae73757851a63b6804a0ae6ba696bd"></a>

#### `read.context-auto-renewal-592a5a69802d` / `stop-auto-renewal#stopped`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal/confirmation`
- **入口资格** 从 `stop-auto-renewal#stopped#discover` 提供的当前关系 `ev:confirm-stop-renewal` 进入
- **场景前置** `stop-auto-renewal#stop` · `stop-auto-renewal#stopped#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /stop-renewal-confirmations/{stopRenewalConfirmationId}`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["confirmed_at"]` = `"2026-06-03T08:05:00Z"` · `$["id"]` = `"cooling-off-refund-stopped"`

<a id="cap-write-route-confirm-2912e97a-8ae6-5d2c-8-d39762abf2ee160262afd5abdb9cf77c1e5732754757d9b7976b36dd3e1dbcd9--interaction-4dd468ca2875e39e0379d40723b42d82688e2349bcd8351dac6f8157cc1eee47--c99a3c00e966e6963fd6f87a77ebb63e515e69615a372e47f69e52a4dbee73a1"></a>

#### `read.context-membership-service-592a5a69802d` / `stop-auto-renewal#stopped`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal/confirmation`
- **入口资格** 从 `stop-auto-renewal#stopped#discover` 提供的当前关系 `ev:confirm-stop-renewal` 进入
- **场景前置** `stop-auto-renewal#stop` · `stop-auto-renewal#stopped#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /stop-renewal-confirmations/{stopRenewalConfirmationId}`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["confirmed_at"]` = `"2026-06-03T08:05:00Z"` · `$["id"]` = `"cooling-off-refund-stopped"`

<a id="cap-write-route-confirm-4794f9dd-05c3-5239-8-f182a8bac874e881dad4e0a34c58533c89f88ea1523ea73da46dd2d54b891938"></a>

## [登记会员续期回执](slices/cap-write-route-confirm-4794f9dd-05c3-5239-8-f182a8bac874e881dad4e0a34c58533c89f88ea1523ea73da46dd2d54b891938.json)

<a id="cap-write-route-confirm-4794f9dd-05c3-5239-8-f182a8bac874e881dad4e0a34c58533c89f88ea1523ea73da46dd2d54b891938--interaction-2d3f5987a80a3e7260ff1fb77e7b25417806d43b2cd28f822904daa107df0644"></a>

### 会员服务商按第二期《会员续费申请》向个人会员出具《会员续期回执》。回执登记了本期实付的30元，会员有效期延至7月31日 10:00（UTC）。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `renewal-core#renew` · `renewal-core#renewed#discover`
- **关联任务** [服务端](tasks.md#implementation-task-836a0268778725def9dd8cfbb5e4abc179e05d25763ad4e14efbd08218b618d6) · [前端对接](tasks.md#implementation-task-b970b3ff2518295bc61a048cf33641517825c5200a9e1c094ee147ca55425549) · [HTTP 验收](tasks.md#implementation-task-2d6832fd3d2890131e59b06b57d97d9abb0018b65c9324c52ad8abf3f7c9c6c4)
- **输入责任** `transaction_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `4794f9dd-05c3-5239-8538-65b586158f5f` · `4794f9dd-05c3-5239-8538-65b586158f5f.id` · `4794f9dd-05c3-5239-8538-65b586158f5f.confirmed_at` · `4794f9dd-05c3-5239-8538-65b586158f5f.transaction_id` · `4794f9dd-05c3-5239-8538-65b586158f5f.paid_minor` · `4794f9dd-05c3-5239-8538-65b586158f5f.active_until`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-4794f9dd-05c3-5239-8-f182a8bac874e881dad4e0a34c58533c89f88ea1523ea73da46dd2d54b891938--interaction-2d3f5987a80a3e7260ff1fb77e7b25417806d43b2cd28f822904daa107df0644--8733fc3cdd7fe7dc789ee66d57e22d2d4cca7b177b955af1e4b19bdf7d4d777f"></a>

#### `read.context-membership-service-6a4b0119a48d` / `renewal-core#renewed`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationRenewal` · `POST /renewal-requests/{renewalRequestId}/confirmation`
- **入口资格** 从 `renewal-core#renewed#discover` 提供的当前关系 `ev:confirm-renewal` 进入
- **场景前置** `renewal-core#renew` · `renewal-core#renewed#discover`
- **资源绑定** `renewalRequestId` 来自 `renew-membership_capture_19_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /renewal-confirmations/{renewalConfirmationId}`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-31T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-30T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-renewed"` · `$["paid_minor"]` = `3000` · `$["transaction_id"]` = `"txn-next-period"`

<a id="cap-write-route-confirm-4794f9dd-05c3-5239-8-f182a8bac874e881dad4e0a34c58533c89f88ea1523ea73da46dd2d54b891938--interaction-2d3f5987a80a3e7260ff1fb77e7b25417806d43b2cd28f822904daa107df0644--71809342707342f3d76b0e58db60515e45f8f0c64a25a7cb90da6d557b5deed8"></a>

#### `renew-membership` / `renewal-core#renewed`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationRenewal` · `POST /renewal-requests/{renewalRequestId}/confirmation`
- **入口资格** 从 `renewal-core#renewed#discover` 提供的当前关系 `ev:confirm-renewal` 进入
- **场景前置** `renewal-core#renew` · `renewal-core#renewed#discover`
- **资源绑定** `renewalRequestId` 来自 `capture_19_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /renewal-confirmations/{renewalConfirmationId}`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-31T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-30T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-renewed"` · `$["paid_minor"]` = `3000` · `$["transaction_id"]` = `"txn-next-period"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/transaction_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00"></a>

## [登记原路退款回执](slices/cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00.json)

<a id="cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00--interaction-5bc3bfe69ede610b241fde6a3e9fc62ddb35f2cb193720addbb7899c197379f2"></a>

### 会员服务商按《会员退订退款申请》，沿首期付款流水退回30元。发给个人会员的《原路退款回执》载明了这笔退款对应的原交易。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `cooling-off-refund-core#cancel` · `cooling-off-refund-core#refund#discover`
- **关联任务** [服务端](tasks.md#implementation-task-37c1ee9e445731d213a4ba34d6462e428b98c5684a7125f135aa73369e349128) · [前端对接](tasks.md#implementation-task-37c340ade3639b9f9c1b53a5914d2da47c62e51c9cb5367c2ca0148fe71e8156) · [HTTP 验收](tasks.md#implementation-task-8fe7850edfbc2ec77f594988f2f6e21c9355a70060b29551af848216e873f0a7)
- **输入责任** `original_transaction_id` · `service` · `id` · 禁填 · derived
- **输入责任** `refunded_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `49b445a7-fc01-56f0-b2d6-226a311e953f` · `49b445a7-fc01-56f0-b2d6-226a311e953f.id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.confirmed_at` · `49b445a7-fc01-56f0-b2d6-226a311e953f.original_transaction_id` · `49b445a7-fc01-56f0-b2d6-226a311e953f.refunded_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00--interaction-5bc3bfe69ede610b241fde6a3e9fc62ddb35f2cb193720addbb7899c197379f2--23142c97a455c9a116a7f40b733bf65318f42b9235021a674ac7bad7cfcb97f2"></a>

#### `cooling-off-refund` / `cooling-off-refund-core#refund`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationRefund` · `POST /memberships/{contractId}/refund/confirmation`
- **入口资格** 从 `cooling-off-refund-core#refund#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `cooling-off-refund-core#cancel` · `cooling-off-refund-core#refund#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-03T10:00:00Z"` · `$["id"]` = `"cooling-off-refund-refund"` · `$["original_transaction_id"]` = `"txn-first-period"` · `$["refunded_minor"]` = `3000`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/original_transaction_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00--interaction-5bc3bfe69ede610b241fde6a3e9fc62ddb35f2cb193720addbb7899c197379f2--d2baade4dee7b70546fbefbdca2018e952956c41c22425e4ec339e5860c4fe3e"></a>

#### `read.context-auto-renewal-592a5a69802d` / `cooling-off-refund-core#refund`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationRefund` · `POST /memberships/{contractId}/refund/confirmation`
- **入口资格** 从 `cooling-off-refund-core#refund#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `cooling-off-refund-core#cancel` · `cooling-off-refund-core#refund#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-03T10:00:00Z"` · `$["id"]` = `"cooling-off-refund-refund"` · `$["original_transaction_id"]` = `"txn-first-period"` · `$["refunded_minor"]` = `3000`

<a id="cap-write-route-confirm-49b445a7-fc01-56f0-b-debc819b7d15028dea76836f5ac7348f0e0137d6b1aed6a4229d620fc110da00--interaction-5bc3bfe69ede610b241fde6a3e9fc62ddb35f2cb193720addbb7899c197379f2--4e4a4516159b0a2bfc5d924aa89049f0075f51db098e969a4ae710e77a9f759f"></a>

#### `read.context-membership-service-592a5a69802d` / `cooling-off-refund-core#refund`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationRefund` · `POST /memberships/{contractId}/refund/confirmation`
- **入口资格** 从 `cooling-off-refund-core#refund#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `cooling-off-refund-core#cancel` · `cooling-off-refund-core#refund#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-03T10:00:00Z"` · `$["id"]` = `"cooling-off-refund-refund"` · `$["original_transaction_id"]` = `"txn-first-period"` · `$["refunded_minor"]` = `3000`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c"></a>

## [登记自动代扣确认](slices/cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c.json)

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-0f43b79b61734f1cb0b88177c17770eded1f9c5e198c7e4bb3a5877b8ce04acf"></a>

### 支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn-first-period。

- **角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-01520ad8c155a108bfb50e88ac8d6fa61912e67d78afc21c622dfd282752d39b) · [前端对接](tasks.md#implementation-task-1882a94cf5c95a217196bf669c16ca72d8d163d3bc42a68ecf35372a1bead894) · [HTTP 验收](tasks.md#implementation-task-9d5cf9a95370cc71e88e99a63ce0a81c10287c2fc0bb3ab7e3252ad1aedcea4c)
- **输入责任** `recharge_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `transaction_id` · `service` · `id` · 禁填 · service-value
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-0f43b79b61734f1cb0b88177c17770eded1f9c5e198c7e4bb3a5877b8ce04acf--e55bbd02bb12e07117d6674e2f09b04e9362819c6aaee0ed3679e8e6b5b0620a"></a>

#### `read.context-membership-service-6a4b0119a48d` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `renew-membership_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-0f43b79b61734f1cb0b88177c17770eded1f9c5e198c7e4bb3a5877b8ce04acf--32a492e6c0cc5e65c6c25b0d8704c9a6bf640a8499b9dd19df5c5fe641189632"></a>

#### `renew-membership` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-29397edaffe737a8872124459accb9811377dee741a505d49c885eb5bc81df71"></a>

### 支付通道按第二期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为第二期《充值申请》的《充值确认》，扣款流水为 txn-next-period。

- **角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **业务前置** `renewal-core/@debit-proof/next-auto-debit#next-debit`
- **关联任务** [服务端](tasks.md#implementation-task-01520ad8c155a108bfb50e88ac8d6fa61912e67d78afc21c622dfd282752d39b) · [前端对接](tasks.md#implementation-task-1882a94cf5c95a217196bf669c16ca72d8d163d3bc42a68ecf35372a1bead894) · [HTTP 验收](tasks.md#implementation-task-9d5cf9a95370cc71e88e99a63ce0a81c10287c2fc0bb3ab7e3252ad1aedcea4c)
- **输入责任** `recharge_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `transaction_id` · `service` · `id` · 禁填 · service-value
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-29397edaffe737a8872124459accb9811377dee741a505d49c885eb5bc81df71--267326509dbb30654511c141b4daeab82ef2da504eff5b2bc3d08eb7d8f8bbbb"></a>

#### `read.context-membership-service-6a4b0119a48d` / `renewal-core/@debit-proof/next-auto-debit#next-paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `renewal-core/@debit-proof/next-auto-debit#next-debit`
- **资源绑定** `autoDebitRequestId` 来自 `renew-membership_capture_16_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-30T09:00:00Z"` · `$["id"]` = `"story-72-65-6e-65-77-61-6c-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-6e-65-78-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-6e-65-78-74-2d-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["transaction_id"]` = `"txn-next-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-29397edaffe737a8872124459accb9811377dee741a505d49c885eb5bc81df71--f6ce4c59e40e68dbf0a66719d1327e5c6661045ff4e899261514f61864fc4322"></a>

#### `renew-membership` / `renewal-core/@debit-proof/next-auto-debit#next-paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `renewal-core/@debit-proof/next-auto-debit#next-debit`
- **资源绑定** `autoDebitRequestId` 来自 `capture_16_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-30T09:00:00Z"` · `$["id"]` = `"story-72-65-6e-65-77-61-6c-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-6e-65-78-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-6e-65-78-74-2d-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["transaction_id"]` = `"txn-next-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-307e974cb89003cf023edee4447172be2b16e1cbffb8029e5297df3665d9b247"></a>

### 支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn-first-period。

- **角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-01520ad8c155a108bfb50e88ac8d6fa61912e67d78afc21c622dfd282752d39b) · [前端对接](tasks.md#implementation-task-1882a94cf5c95a217196bf669c16ca72d8d163d3bc42a68ecf35372a1bead894) · [HTTP 验收](tasks.md#implementation-task-9d5cf9a95370cc71e88e99a63ce0a81c10287c2fc0bb3ab7e3252ad1aedcea4c)
- **输入责任** `recharge_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `transaction_id` · `service` · `id` · 禁填 · service-value
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-307e974cb89003cf023edee4447172be2b16e1cbffb8029e5297df3665d9b247--1017730319a9cd0f600b1ad5d58631cdbad16e39897d4a16dc139bddb5088085"></a>

#### `purchase-and-activate` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 503` `capability.rejected` · `HTTP 422` `capability.rejected` · `HTTP 502` `capability.rejected` · `HTTP 422` `input.forbiddenField` `/recharge_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-307e974cb89003cf023edee4447172be2b16e1cbffb8029e5297df3665d9b247--25879129991e8cc5b655fd58c3075e11b3903312184e0b12d957a3e92134bcf0"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-307e974cb89003cf023edee4447172be2b16e1cbffb8029e5297df3665d9b247--f2eb0d415eb87bc5196e2b1f2bf929a96508425ea2d400d0bfd62b4059559fb3"></a>

#### `read.context-membership-service-fdf93bfb852e` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `purchase-and-activate_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-ea1958c176167c41d980b6311beca0f426227de094b0c99f428b3517aab417a9"></a>

### 支付通道按首期《自动代扣申请》扣取30元，向续费服务商回传《自动代扣确认》。这张回执作为首期《充值申请》的《充值确认》，扣款流水为 txn-first-period。

- **角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **关联任务** [服务端](tasks.md#implementation-task-01520ad8c155a108bfb50e88ac8d6fa61912e67d78afc21c622dfd282752d39b) · [前端对接](tasks.md#implementation-task-1882a94cf5c95a217196bf669c16ca72d8d163d3bc42a68ecf35372a1bead894) · [HTTP 验收](tasks.md#implementation-task-9d5cf9a95370cc71e88e99a63ce0a81c10287c2fc0bb3ab7e3252ad1aedcea4c)
- **输入责任** `recharge_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `transaction_id` · `service` · `id` · 禁填 · service-value
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.confirmed_at` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.recharge_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.transaction_id` · `89f27bf7-47a6-595b-b50a-8ece8b1cc9ed.paid_minor`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-ea1958c176167c41d980b6311beca0f426227de094b0c99f428b3517aab417a9--f6324d3745debe1f85f135b98a6da12bb4b755eae393c6128cfaf1c6f8ce16bf"></a>

#### `cooling-off-refund` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-ea1958c176167c41d980b6311beca0f426227de094b0c99f428b3517aab417a9--c5c0213415f79fb0a3e7634d8dcaf63911f43cf9de1fda23e2a3921f2dde7453"></a>

#### `read.context-auto-renewal-592a5a69802d` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `cooling-off-refund_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-89f27bf7-47a6-595b-b-d5ebe67c018105869624f395a8c67f598ab6c175653c638ba0d6955999c9f01c--interaction-ea1958c176167c41d980b6311beca0f426227de094b0c99f428b3517aab417a9--3fd50e269e192404463818818359e926ed73cc543a38cbb7ff4edd5c4a41731f"></a>

#### `read.context-membership-service-592a5a69802d` / `activation-core/@debit-proof/first-auto-debit#paid`

- **执行角色** `acd5f879-abfa-5b3e-a716-fd82f0f42158`
- **入口操作** `confirmConfirmationAutoDebit` · `POST /auto-debit-requests/{autoDebitRequestId}/confirmation`
- **场景前置** `activation-core/@debit-proof/first-auto-debit#debit`
- **资源绑定** `autoDebitRequestId` 来自 `cooling-off-refund_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /auto-debit-confirmations/{autoDebitConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T09:00:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-70-61-69-64"` · `$["paid_minor"]` = `3000` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["transaction_id"]` = `"txn-first-period"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773"></a>

## [登记自动续费开通确认](slices/cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773.json)

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-278124a4144a32d4fcfcb710fdb2e2b4d9b7a4d7c51b317f5b94b1976be95a71"></a>

### 续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81c586a05a6fbbb2f7da949e479399650f3b8f900c28907c79c20d26da9fdff0) · [前端对接](tasks.md#implementation-task-687a3045ad51334a495683084f0b59fc3d87ce4e09259572cf3c15badd39befe) · [HTTP 验收](tasks.md#implementation-task-95f88b9a9dbf3956c5b4cdd0a181df029eccfba1b9f9694540453dfccd74ef56)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-278124a4144a32d4fcfcb710fdb2e2b4d9b7a4d7c51b317f5b94b1976be95a71--6839917f899ded98bd8ca1a60d4f7ad10e3537aab1521747a923ffac71d63310"></a>

#### `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-278124a4144a32d4fcfcb710fdb2e2b4d9b7a4d7c51b317f5b94b1976be95a71--60c096d45eea3cd5873c621cfc20c53d2beb37a8c62bbfd8d1f3cda96b4ccaf2"></a>

#### `read.context-auto-renewal-858ad8d901eb` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-2b01191e79bd1485486e0f5f0b8f7bd37b38fe027bdb715a563aff4ef75b675c"></a>

### 续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81c586a05a6fbbb2f7da949e479399650f3b8f900c28907c79c20d26da9fdff0) · [前端对接](tasks.md#implementation-task-687a3045ad51334a495683084f0b59fc3d87ce4e09259572cf3c15badd39befe) · [HTTP 验收](tasks.md#implementation-task-95f88b9a9dbf3956c5b4cdd0a181df029eccfba1b9f9694540453dfccd74ef56)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-2b01191e79bd1485486e0f5f0b8f7bd37b38fe027bdb715a563aff4ef75b675c--e06ecc1fb61788415c390b37f6496e9a94e18ef4e8166a6c6c348f7a27e8f78c"></a>

#### `purchase-and-activate` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-2b01191e79bd1485486e0f5f0b8f7bd37b38fe027bdb715a563aff4ef75b675c--67eeaffb40e197856ce805238ea866a77e261949c0f85bd2a38c5e3efef691d4"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-2b01191e79bd1485486e0f5f0b8f7bd37b38fe027bdb715a563aff4ef75b675c--5537e0332a24f4149e09a488816d056241aaf5739aadd186225babc9c665ed97"></a>

#### `read.context-membership-service-fdf93bfb852e` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-3134aea202b6a8710f0711cabf00b289e7ef9ec5deaa67aacc95ea06ea2f841e"></a>

### 续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81c586a05a6fbbb2f7da949e479399650f3b8f900c28907c79c20d26da9fdff0) · [前端对接](tasks.md#implementation-task-687a3045ad51334a495683084f0b59fc3d87ce4e09259572cf3c15badd39befe) · [HTTP 验收](tasks.md#implementation-task-95f88b9a9dbf3956c5b4cdd0a181df029eccfba1b9f9694540453dfccd74ef56)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-3134aea202b6a8710f0711cabf00b289e7ef9ec5deaa67aacc95ea06ea2f841e--76a0f30f4ec8c5b2e32ea94f5b767bb36178dac6cedcb9f6291747b79242d3a5"></a>

#### `cooling-off-refund` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-3134aea202b6a8710f0711cabf00b289e7ef9ec5deaa67aacc95ea06ea2f841e--5fc5a72aae6bbcb0e9787eeffee3b59b17344f4a13f9dfa6bf80f0ce24377261"></a>

#### `read.context-auto-renewal-592a5a69802d` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-3134aea202b6a8710f0711cabf00b289e7ef9ec5deaa67aacc95ea06ea2f841e--cbf22a5e92be58fadf44ffcc3020546ad121bd4de72f021bc4c61d0378863b35"></a>

#### `read.context-membership-service-592a5a69802d` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-c856d6a591cf54f9ee53a29dbd8b274b496ad0abfc574d7a850749c421ceef54"></a>

### 续费服务商受理《自动续费开通申请》，向续费订户出具《自动续费开通确认》。这份授权自6月1日 08:15（UTC）生效。

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **关联任务** [服务端](tasks.md#implementation-task-81c586a05a6fbbb2f7da949e479399650f3b8f900c28907c79c20d26da9fdff0) · [前端对接](tasks.md#implementation-task-687a3045ad51334a495683084f0b59fc3d87ce4e09259572cf3c15badd39befe) · [HTTP 验收](tasks.md#implementation-task-95f88b9a9dbf3956c5b4cdd0a181df029eccfba1b9f9694540453dfccd74ef56)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `da71f9a0-1572-5ad1-8941-80b3e4507dff` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.id` · `da71f9a0-1572-5ad1-8941-80b3e4507dff.confirmed_at`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-c856d6a591cf54f9ee53a29dbd8b274b496ad0abfc574d7a850749c421ceef54--9c59d4edfe4fd9cf4007524131de2006f9a401ebaff24484c69f08e3d4b3d637"></a>

#### `read.context-membership-service-6a4b0119a48d` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `renew-membership_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-da71f9a0-1572-5ad1-8-9bd450665f9ae5c67f126a7ab6c6bb02288eb40d65fb84584a7fe973e1272773--interaction-c856d6a591cf54f9ee53a29dbd8b274b496ad0abfc574d7a850749c421ceef54--3d5b6d8d15d0e865e00096e20bb82af73b4deac7a9f61e39352213cc0b3cd62e"></a>

#### `renew-membership` / `auto-renewal-enrollment#enabled`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `confirmConfirmationAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll/confirmation`
- **入口资格** 从 `auto-renewal-enrollment#enabled#discover` 提供的当前关系 `ev:confirm-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#enroll` · `auto-renewal-enrollment#enabled#discover`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-auto-debit`
- **响应中不可用的关系** `ev:request-stop-renewal`
- **详情读取** `GET /auto-enroll-confirmations/{autoEnrollConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-06-01T08:15:00Z"` · `$["id"]` = `"purchase-and-activate-enabled"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696"></a>

## [登记会员权益开通回执](slices/cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696.json)

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-1962fc261f9e092ddabe5ee4422bfc748882be96cf80d2f9974a00a6a55cf23f"></a>

### 会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#activate` · `activation-core#activated#discover`
- **关联任务** [服务端](tasks.md#implementation-task-06059e470f02383b556a1d3bf6e6b98e2bbe5d576c3041a64ec19beb71e5b25e) · [前端对接](tasks.md#implementation-task-2a26bc5f17888413fd8bbbe892ec9b4bad43dfb8d08217cb967876040fe6a59f) · [HTTP 验收](tasks.md#implementation-task-8770013ae46ca713f94f3e61f10a1dadd1ec5717619a1005366df62cf0dc1fdd)
- **输入责任** `active_from` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-1962fc261f9e092ddabe5ee4422bfc748882be96cf80d2f9974a00a6a55cf23f--6c49876b7bb61813997b4e44c7ec28ebe878051b481b1104445650d28b6609b6"></a>

#### `cooling-off-refund` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-1962fc261f9e092ddabe5ee4422bfc748882be96cf80d2f9974a00a6a55cf23f--a0ce97ad442c646d1727823bba7832eafc1fb7b649682421d9b0be636d7b49aa"></a>

#### `read.context-auto-renewal-592a5a69802d` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-1962fc261f9e092ddabe5ee4422bfc748882be96cf80d2f9974a00a6a55cf23f--da3dfd1c6b0c33fd3c6cd1e8e521fb65e132b6bc1e2e5fa5832aea887ff40964"></a>

#### `read.context-membership-service-592a5a69802d` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-99e71fc55db5320da3007096a2e7c9532536c72868d6bf7abd8427088a703e8e"></a>

### 会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#activate` · `activation-core#activated#discover`
- **关联任务** [服务端](tasks.md#implementation-task-06059e470f02383b556a1d3bf6e6b98e2bbe5d576c3041a64ec19beb71e5b25e) · [前端对接](tasks.md#implementation-task-2a26bc5f17888413fd8bbbe892ec9b4bad43dfb8d08217cb967876040fe6a59f) · [HTTP 验收](tasks.md#implementation-task-8770013ae46ca713f94f3e61f10a1dadd1ec5717619a1005366df62cf0dc1fdd)
- **输入责任** `active_from` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-99e71fc55db5320da3007096a2e7c9532536c72868d6bf7abd8427088a703e8e--bc24403a85139fa2f0c17da3e19e016854396ad652366a061b30a99ae04dd9ea"></a>

#### `purchase-and-activate` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/active_from` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-99e71fc55db5320da3007096a2e7c9532536c72868d6bf7abd8427088a703e8e--7b15c9a8cd813325374f00fbdce2cc70cd5f4816fc5f5553810ea0a1f0c5910d"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-99e71fc55db5320da3007096a2e7c9532536c72868d6bf7abd8427088a703e8e--35a2d70a701c32e0207dfbf342404a360739b05c8974be7aa1c35d626bd1b352"></a>

#### `read.context-membership-service-fdf93bfb852e` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-cef44c9ad3d1c8202ecacc3fa502423cd47845daac87cd4afc2ade73f25906c4"></a>

### 会员服务商按《会员权益开通申请》为个人会员开通观看权益，并出具《会员权益开通回执》。本期权益从6月1日 10:00 至7月1日 10:00（UTC）有效。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `activation-core#activate` · `activation-core#activated#discover`
- **关联任务** [服务端](tasks.md#implementation-task-06059e470f02383b556a1d3bf6e6b98e2bbe5d576c3041a64ec19beb71e5b25e) · [前端对接](tasks.md#implementation-task-2a26bc5f17888413fd8bbbe892ec9b4bad43dfb8d08217cb967876040fe6a59f) · [HTTP 验收](tasks.md#implementation-task-8770013ae46ca713f94f3e61f10a1dadd1ec5717619a1005366df62cf0dc1fdd)
- **输入责任** `active_from` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.id` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.confirmed_at` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_from` · `f8bc07c9-813d-5e2a-af79-fffabd4cbd3a.active_until`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-cef44c9ad3d1c8202ecacc3fa502423cd47845daac87cd4afc2ade73f25906c4--c3e37ebe3a67338d6d84fd343af1c164253a8f81d8985a79d5765840640c901c"></a>

#### `read.context-membership-service-6a4b0119a48d` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-confirm-f8bc07c9-813d-5e2a-a-94e30ced8065ccf1ad1db58c33a8d53d378dfbbc633855fd51ed1d9a560b6696--interaction-cef44c9ad3d1c8202ecacc3fa502423cd47845daac87cd4afc2ade73f25906c4--2073df701b2ce3b98f5c38fc28220886bdacbb05a8133dde97a9c67c457fe3c8"></a>

#### `renew-membership` / `activation-core#activated`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `confirmConfirmationActivation` · `POST /memberships/{contractId}/activation/confirmation`
- **入口资格** 从 `activation-core#activated#discover` 提供的当前关系 `ev:confirm-activation` 进入
- **场景前置** `activation-core#activate` · `activation-core#activated#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /activation-confirmations/{activationConfirmationId}`
- **可读取的响应事实** `$["active_from"]` = `"2026-06-01T10:00:00Z"` · `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["confirmed_at"]` = `"2026-06-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activated"`

<a id="cap-write-route-request-1b65ef0a-0844-5c72-b-cd2055a7380df8bb14f92b69faa8525adacd1103e97761cfad6a421f69031147"></a>

## [发起会员续费申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-1b65ef0a-0844-5c72-b-cd2055a7380df8bb14f92b69faa8525adacd1103e97761cfad6a421f69031147.json)

<a id="cap-write-route-request-1b65ef0a-0844-5c72-b-cd2055a7380df8bb14f92b69faa8525adacd1103e97761cfad6a421f69031147--interaction-55dd2642a0bf7a22c597c75ba511abe8ddcd0d6fc95aaf0da8a896f78446dea7"></a>

### 个人会员以第二期《自动代扣确认》作为本期《充值确认》，连同首期《会员权益开通回执》一起向会员服务商提交《会员续费申请》。这份第二期续费申请有效至7月1日 10:00（UTC）。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core#activated` · `renewal-core/@debit-proof/next-auto-debit#next-paid` · `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-108018b129dfefd6f73dad75843f42a461450fd125f7fda22ad64df157c63b2f) · [前端对接](tasks.md#implementation-task-46bb877e37408e3190646b5522781bdc1fd9218ef565d27476e63de3db3b401d) · [HTTP 验收](tasks.md#implementation-task-cea3646edb5895fdb99b1441cfa4a360977e922e7153d5739840bb3db5a9af63)
- **输入责任** `period_number` · `user` · `int` · 必填
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1b65ef0a-0844-5c72-be84-93d554094d30` · `1b65ef0a-0844-5c72-be84-93d554094d30.id` · `1b65ef0a-0844-5c72-be84-93d554094d30.started_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.expired_at` · `1b65ef0a-0844-5c72-be84-93d554094d30.period_number` · `1b65ef0a-0844-5c72-be84-93d554094d30.recharge_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/period_number` · 停止当前操作

<a id="cap-write-route-request-1b65ef0a-0844-5c72-b-cd2055a7380df8bb14f92b69faa8525adacd1103e97761cfad6a421f69031147--interaction-55dd2642a0bf7a22c597c75ba511abe8ddcd0d6fc95aaf0da8a896f78446dea7--a314698ee6cc5e62bff130e4ab2fcd92add15fd0b98d08d9791f51642d02daa2"></a>

#### `read.context-membership-service-6a4b0119a48d` / `renewal-core#renew`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestRenewal` · `POST /memberships/{contractId}/renewals`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-renewal` 进入
- **场景前置** `activation-core#activated` · `renewal-core/@debit-proof/next-auto-debit#next-paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **请求示例** `period_number` = `2` · `recharge_id` = `"purchase-and-activate-next-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-renewal`
- **详情读取** `GET /renewal-requests/{renewalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-renew"` · `$["period_number"]` = `2` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T10:00:00Z"`

<a id="cap-write-route-request-1b65ef0a-0844-5c72-b-cd2055a7380df8bb14f92b69faa8525adacd1103e97761cfad6a421f69031147--interaction-55dd2642a0bf7a22c597c75ba511abe8ddcd0d6fc95aaf0da8a896f78446dea7--ce22ca61c03c2ac6e19730cd15803ae4fa60bc40128aed671899031e859d0ca4"></a>

#### `renew-membership` / `renewal-core#renew`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestRenewal` · `POST /memberships/{contractId}/renewals`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-renewal` 进入
- **场景前置** `activation-core#activated` · `renewal-core/@debit-proof/next-auto-debit#next-paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **请求示例** `period_number` = `2` · `recharge_id` = `"purchase-and-activate-next-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-renewal`
- **详情读取** `GET /renewal-requests/{renewalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.renewal-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-01T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-renew"` · `$["period_number"]` = `2` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/period_number`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388"></a>

## [发起会员权益开通申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388.json)

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-0175acdc472450ecbf2baa603f83e24b04c29eee7de8f414256a792f01547a74"></a>

### 个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-c0aa3c6b867c78543a8d40a4b2d50163a6c6bdd293090844b2559fc0531c0a86) · [前端对接](tasks.md#implementation-task-41c631e5bc543c52b71c098b06467206836827984b255866dba79e2af4c900eb) · [HTTP 验收](tasks.md#implementation-task-43017dbf2f10cfdc7fb1ffd36173aa3759a5b91444f46a6b5f89f48a47fa6e6d)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · service-value
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-0175acdc472450ecbf2baa603f83e24b04c29eee7de8f414256a792f01547a74--c9852e46acbd8d252fe88b04da08e74aee0471525bb16ef3284c637d47a67d63"></a>

#### `read.context-membership-service-6a4b0119a48d` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-0175acdc472450ecbf2baa603f83e24b04c29eee7de8f414256a792f01547a74--34645058d4b7a662ac9bce02dd09f011ea35d5cd281a166438d31a3e2bc029bd"></a>

#### `renew-membership` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-5ba799d1fe2917bc76b1ea03399296b77a67e5c5d0bbbafe7ca670328aee7c3d"></a>

### 个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-c0aa3c6b867c78543a8d40a4b2d50163a6c6bdd293090844b2559fc0531c0a86) · [前端对接](tasks.md#implementation-task-41c631e5bc543c52b71c098b06467206836827984b255866dba79e2af4c900eb) · [HTTP 验收](tasks.md#implementation-task-43017dbf2f10cfdc7fb1ffd36173aa3759a5b91444f46a6b5f89f48a47fa6e6d)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · service-value
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-5ba799d1fe2917bc76b1ea03399296b77a67e5c5d0bbbafe7ca670328aee7c3d--ea4bdcc1a0b85c7c7b26e5633522181b16fb1cb4d3770958c5a060d555c78b1d"></a>

#### `cooling-off-refund` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-5ba799d1fe2917bc76b1ea03399296b77a67e5c5d0bbbafe7ca670328aee7c3d--fe30c5d1ee477ed329ac4acd2403bb91eeda201804eb606d01e95d4c1fbf6e1c"></a>

#### `read.context-auto-renewal-592a5a69802d` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-5ba799d1fe2917bc76b1ea03399296b77a67e5c5d0bbbafe7ca670328aee7c3d--00c370e815fb2ef36f378e2a968ea611e2a3be66c8f408d7cc4b2b56f9b15cc0"></a>

#### `read.context-membership-service-592a5a69802d` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-c61e025aeb24b065ea9cf5c38bd229fd938bf3fa6f8599ef7050c06e0dbfa0b1"></a>

### 个人会员以首期《自动代扣确认》作为《充值确认》，向会员服务商提交《会员权益开通申请》，请求开通截至7月1日 10:00（UTC）的首期观看权益。申请有效至6月2日 10:00（UTC）。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-c0aa3c6b867c78543a8d40a4b2d50163a6c6bdd293090844b2559fc0531c0a86) · [前端对接](tasks.md#implementation-task-41c631e5bc543c52b71c098b06467206836827984b255866dba79e2af4c900eb) · [HTTP 验收](tasks.md#implementation-task-43017dbf2f10cfdc7fb1ffd36173aa3759a5b91444f46a6b5f89f48a47fa6e6d)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `active_until` · `service` · `timestamp` · 禁填 · service-value
- **成功结果** `58ebb49b-dda6-5595-a446-ed3aeea11b78` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.id` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.started_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.expired_at` · `58ebb49b-dda6-5595-a446-ed3aeea11b78.active_until`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-c61e025aeb24b065ea9cf5c38bd229fd938bf3fa6f8599ef7050c06e0dbfa0b1--ec85015e7af88ce054c5b3061745d55a39034f57c3cdd8189ca99881a4dbf646"></a>

#### `purchase-and-activate` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `capability.rejected` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-c61e025aeb24b065ea9cf5c38bd229fd938bf3fa6f8599ef7050c06e0dbfa0b1--774947c7545c58b0a790f532deeaf33809a9a458ed7f411e07f03a6406f571b6"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-58ebb49b-dda6-5595-a-3705fc52f13362ab608131802363616bec384dd5b686308632bc14a298381388--interaction-c61e025aeb24b065ea9cf5c38bd229fd938bf3fa6f8599ef7050c06e0dbfa0b1--845ee96e963b98bcfcea66c60a4b088dfac5f427df483d5bc0da4e5054820ede"></a>

#### `read.context-membership-service-fdf93bfb852e` / `activation-core#activate`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestActivation` · `POST /memberships/{contractId}/activation`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-activation` 进入
- **场景前置** `activation-core/@debit-proof/first-auto-debit#paid` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-activation`
- **详情读取** `GET /activation-requests/{activationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["active_until"]` = `"2026-07-01T10:00:00Z"` · `$["expired_at"]` = `"2026-06-02T10:00:00Z"` · `$["id"]` = `"purchase-and-activate-activate"` · `$["started_at"]` = `"2026-06-01T10:00:00Z"`

<a id="cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e"></a>

## [发起自动续费退订申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e.json)

<a id="cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e--interaction-5a76941a959dfe4d16fbc545465b94d476b84c2b27839116903b012ab5c131c4"></a>

### 续费订户（订阅用户）就《自动续费开通确认》中的授权，向续费服务商（视频服务商）提交《自动续费退订申请》。本次申请要求关闭后续续费，有效至6月4日 08:00（UTC）。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-b2088e95583e1ed6e4e02c11301bbec38a94d4b7af137d9b9f201c2e1a2bb5c9) · [前端对接](tasks.md#implementation-task-d021bf7017b1df8eb89e0e7c703668920c4aeac1e4a74d2943f9300528d6ed2e) · [HTTP 验收](tasks.md#implementation-task-ece3da924d4edbec1162939c473c6851df3dde1ca50924eeecc5413b399c6d26)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.id` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.started_at` · `9b8bf291-50de-5cb9-8b5a-48fbf88e8a67.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e--interaction-5a76941a959dfe4d16fbc545465b94d476b84c2b27839116903b012ab5c131c4--d98b93b47043639efd83ba1554ad0b946dc7b4df69dbeb3d5ba6cd5968c1201e"></a>

#### `cooling-off-refund` / `stop-auto-renewal#stop`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-stop-renewal` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-stop-renewal`
- **详情读取** `GET /stop-renewal-requests/{stopRenewalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-04T08:00:00Z"` · `$["id"]` = `"cooling-off-refund-stop"` · `$["started_at"]` = `"2026-06-03T08:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e--interaction-5a76941a959dfe4d16fbc545465b94d476b84c2b27839116903b012ab5c131c4--17eb4c3d81ce3ec065475b264e5aa96dce67a626d5b404a8f2a0dae4128b3241"></a>

#### `read.context-auto-renewal-592a5a69802d` / `stop-auto-renewal#stop`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-stop-renewal` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-stop-renewal`
- **详情读取** `GET /stop-renewal-requests/{stopRenewalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-04T08:00:00Z"` · `$["id"]` = `"cooling-off-refund-stop"` · `$["started_at"]` = `"2026-06-03T08:00:00Z"`

<a id="cap-write-route-request-9b8bf291-50de-5cb9-8-6d460cc165c55283d3ecaa17f95228d7c62d998617c42a634b4e297f1f4b0c6e--interaction-5a76941a959dfe4d16fbc545465b94d476b84c2b27839116903b012ab5c131c4--5b057c60eb18ae38b8693da314a9dc09f8ec93fc5f622375eb9638df34b259d0"></a>

#### `read.context-membership-service-592a5a69802d` / `stop-auto-renewal#stop`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestStopRenewal` · `POST /auto-renewals/{contractId}/stop-renewal`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-stop-renewal` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-stop-renewal`
- **详情读取** `GET /stop-renewal-requests/{stopRenewalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-04T08:00:00Z"` · `$["id"]` = `"cooling-off-refund-stop"` · `$["started_at"]` = `"2026-06-03T08:00:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1"></a>

## [发起充值申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1.json)

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-5328ab641df02f8816f4bd8935e81eb80c40686b1a93c3ac7de5f869b3a88d7c"></a>

### 会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join` · `activation-core#charge#discover`
- **关联任务** [服务端](tasks.md#implementation-task-49143fced1a035ff020627beb6574c76be6602b317f7924f5be4c7943487b555) · [前端对接](tasks.md#implementation-task-808f6dedcdeddd9737baf34b8883b3b5034f63cf60e33b3a3398890cc7aa3a40) · [HTTP 验收](tasks.md#implementation-task-577cbf3dbbf04a00c86184acc11b9e2a012960dfd72ef114ecc4fbab9b6b150a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-5328ab641df02f8816f4bd8935e81eb80c40686b1a93c3ac7de5f869b3a88d7c--de03eb3daefd5c2dd897c28eb0da73e472327d3b0443d9777749208d0f60608e"></a>

#### `purchase-and-activate` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-5328ab641df02f8816f4bd8935e81eb80c40686b1a93c3ac7de5f869b3a88d7c--f6a9bd5e08e03afcbffca9958ca8a2525ea58090b01411d73575685821ce845a"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-5328ab641df02f8816f4bd8935e81eb80c40686b1a93c3ac7de5f869b3a88d7c--a609d349cc117aa992c089984113d019b0f36edd49722735913257b314cf2f10"></a>

#### `read.context-membership-service-fdf93bfb852e` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-9fa8089c2a351df46afa1e2270198b7090ac5cf8978d0f03503297b3578da52e"></a>

### 会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join` · `activation-core#charge#discover`
- **关联任务** [服务端](tasks.md#implementation-task-49143fced1a035ff020627beb6574c76be6602b317f7924f5be4c7943487b555) · [前端对接](tasks.md#implementation-task-808f6dedcdeddd9737baf34b8883b3b5034f63cf60e33b3a3398890cc7aa3a40) · [HTTP 验收](tasks.md#implementation-task-577cbf3dbbf04a00c86184acc11b9e2a012960dfd72ef114ecc4fbab9b6b150a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-9fa8089c2a351df46afa1e2270198b7090ac5cf8978d0f03503297b3578da52e--1d70ebf3bafb9b42522bff130ac7672b955dcc647de1cb265b5015ef875d4c75"></a>

#### `read.context-membership-service-6a4b0119a48d` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-9fa8089c2a351df46afa1e2270198b7090ac5cf8978d0f03503297b3578da52e--1718ed67941227ac411992681a502f79deaa7376c60dcd9ecb2643fa8a068558"></a>

#### `renew-membership` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-acee826cfe0f2eaee5429f888d8ac11e7419f2001d2967f0d5ee3d4ad25147d7"></a>

### 会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付第二期会员费30元，并以《充值确认》为付款凭据。申请有效至7月1日 08:45（UTC）。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join` · `renewal-core#next-charge#discover`
- **关联任务** [服务端](tasks.md#implementation-task-49143fced1a035ff020627beb6574c76be6602b317f7924f5be4c7943487b555) · [前端对接](tasks.md#implementation-task-808f6dedcdeddd9737baf34b8883b3b5034f63cf60e33b3a3398890cc7aa3a40) · [HTTP 验收](tasks.md#implementation-task-577cbf3dbbf04a00c86184acc11b9e2a012960dfd72ef114ecc4fbab9b6b150a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-acee826cfe0f2eaee5429f888d8ac11e7419f2001d2967f0d5ee3d4ad25147d7--24777057e9a6d79aa4a537191a8610b94f062f43d1454bfcdbd55a1363be4f61"></a>

#### `read.context-membership-service-6a4b0119a48d` / `renewal-core#next-charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `renewal-core#next-charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `renewal-core#next-charge#discover`
- **资源绑定** `contractId` 来自 `renew-membership_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-01T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-acee826cfe0f2eaee5429f888d8ac11e7419f2001d2967f0d5ee3d4ad25147d7--b47468c3ce1a8ef0f0826e17c4458df7deaae332ef440a3dfe7f6302bcab9a1b"></a>

#### `renew-membership` / `renewal-core#next-charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `renewal-core#next-charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `renewal-core#next-charge#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-01T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-dd4a9e1e96fd291d265a6e79d8fa70ea9f6d25368569a5fe984afbe61d79ebf2"></a>

### 会员服务商依《视频会员订阅协议》向个人会员发出《充值申请》，请付首期会员费30元，并以《充值确认》为付款凭据。申请有效至6月2日 08:45（UTC）。

- **角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **业务前置** `membership-agreement#join` · `activation-core#charge#discover`
- **关联任务** [服务端](tasks.md#implementation-task-49143fced1a035ff020627beb6574c76be6602b317f7924f5be4c7943487b555) · [前端对接](tasks.md#implementation-task-808f6dedcdeddd9737baf34b8883b3b5034f63cf60e33b3a3398890cc7aa3a40) · [HTTP 验收](tasks.md#implementation-task-577cbf3dbbf04a00c86184acc11b9e2a012960dfd72ef114ecc4fbab9b6b150a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.id` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.started_at` · `9e14a0e1-fc58-5680-839b-bee1cb5ef3f8.expired_at`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-dd4a9e1e96fd291d265a6e79d8fa70ea9f6d25368569a5fe984afbe61d79ebf2--e8925f948ceeb63b5b8442115e0e618953598074af7950f82d87a7471d5dc562"></a>

#### `cooling-off-refund` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-dd4a9e1e96fd291d265a6e79d8fa70ea9f6d25368569a5fe984afbe61d79ebf2--236079801a6e702274b8f1e4e34d74b5c9bbd4f58ef95d9b47e6ee36101b8714"></a>

#### `read.context-auto-renewal-592a5a69802d` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-9e14a0e1-fc58-5680-8-f46fbfd44f521f8762dec795006abbbfc988dc8b73b25b7722a9b1a8b5c409d1--interaction-dd4a9e1e96fd291d265a6e79d8fa70ea9f6d25368569a5fe984afbe61d79ebf2--5fa6d088b07c8d8e0e767ffa123f7dc1896aef914653febeb12102b3b05e98fc"></a>

#### `read.context-membership-service-592a5a69802d` / `activation-core#charge`

- **执行角色** `63bc742d-5c24-54f1-b692-6863b5dbce7d`
- **入口操作** `requestRequestRecharge` · `POST /memberships/{contractId}/recharges`
- **入口资格** 从 `activation-core#charge#discover` 提供的当前关系 `ev:request-recharge` 进入
- **场景前置** `membership-agreement#join` · `activation-core#charge#discover`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **详情读取** `GET /recharges/{rechargeId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.fee-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:45:00Z"` · `$["id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:45:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19"></a>

## [发起自动续费开通申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19.json)

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-4de7d834d06df877735c7023bddfb8d9694cfdb1d2548d5cf04c46adffe5a719"></a>

### 续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-244715b5693f3973c38a76478b5268b9eb3f73bfc06bae098e118976f577bc08) · [前端对接](tasks.md#implementation-task-51a8c30f76d472b2937477b2c57408cbf741950c1c1e9cf203e4d72a217de1b8) · [HTTP 验收](tasks.md#implementation-task-5f2ab35b3f00060e20adf80e0699b909ddcff711cd045ac38e9c856fecb390ec)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-4de7d834d06df877735c7023bddfb8d9694cfdb1d2548d5cf04c46adffe5a719--45dacf1d178dc0b91ec19c9877119c44386b52088caebe2ab2b9eff7f06bb4d7"></a>

#### `purchase-and-activate` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-4de7d834d06df877735c7023bddfb8d9694cfdb1d2548d5cf04c46adffe5a719--9a7e2a46610a8d0137f0dc7eb0370324426226bf16d7155852b82f3cc794e273"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-4de7d834d06df877735c7023bddfb8d9694cfdb1d2548d5cf04c46adffe5a719--721c8653103076c2446979535985032b62e06f68ef07b549e8c2907696c6c1be"></a>

#### `read.context-membership-service-fdf93bfb852e` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-80b4789119df8b4b4fde78eafc5334e5f4ab0d61e647b85355906838f55728ce"></a>

### 续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-244715b5693f3973c38a76478b5268b9eb3f73bfc06bae098e118976f577bc08) · [前端对接](tasks.md#implementation-task-51a8c30f76d472b2937477b2c57408cbf741950c1c1e9cf203e4d72a217de1b8) · [HTTP 验收](tasks.md#implementation-task-5f2ab35b3f00060e20adf80e0699b909ddcff711cd045ac38e9c856fecb390ec)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-80b4789119df8b4b4fde78eafc5334e5f4ab0d61e647b85355906838f55728ce--5607b0ba965e8dd5ca08849548326a6e2026ac25b7b9020b98cabb4847c2ede5"></a>

#### `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-80b4789119df8b4b4fde78eafc5334e5f4ab0d61e647b85355906838f55728ce--99f0d2e9d09c07b0d97623d1f42fcfe96dc51ec26293c13a33e20bd85cf69204"></a>

#### `read.context-auto-renewal-858ad8d901eb` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `auto-renewal-enrollment_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-bf37570b04709d29626f72fae034820eff9d773616eafc41baf16d51b5e782e8"></a>

### 续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-244715b5693f3973c38a76478b5268b9eb3f73bfc06bae098e118976f577bc08) · [前端对接](tasks.md#implementation-task-51a8c30f76d472b2937477b2c57408cbf741950c1c1e9cf203e4d72a217de1b8) · [HTTP 验收](tasks.md#implementation-task-5f2ab35b3f00060e20adf80e0699b909ddcff711cd045ac38e9c856fecb390ec)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-bf37570b04709d29626f72fae034820eff9d773616eafc41baf16d51b5e782e8--2b19bc4785b7fbcd732457d027440a4bee241f82cc767eb0b2bee74b25775ea2"></a>

#### `cooling-off-refund` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-bf37570b04709d29626f72fae034820eff9d773616eafc41baf16d51b5e782e8--657c32733aa26c5dbf86b4079f8f9eeaf24f452be3344d65686b090d167ef5e4"></a>

#### `read.context-auto-renewal-592a5a69802d` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-bf37570b04709d29626f72fae034820eff9d773616eafc41baf16d51b5e782e8--adc83c3255720977e293f38a61e21ec933e21769893986ac19ac963c9931927e"></a>

#### `read.context-membership-service-592a5a69802d` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-cfef82196e33b89b360a2b2e3be83235809bac550207cb07b75ba2b6da213c04"></a>

### 续费订户按《自动续费服务规则》向续费服务商提交《自动续费开通申请》，请求开通自动续费。申请有效至6月2日 08:10（UTC）。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `auto-renewal-enrollment#terms`
- **关联任务** [服务端](tasks.md#implementation-task-244715b5693f3973c38a76478b5268b9eb3f73bfc06bae098e118976f577bc08) · [前端对接](tasks.md#implementation-task-51a8c30f76d472b2937477b2c57408cbf741950c1c1e9cf203e4d72a217de1b8) · [HTTP 验收](tasks.md#implementation-task-5f2ab35b3f00060e20adf80e0699b909ddcff711cd045ac38e9c856fecb390ec)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b30e9ad4-4c8d-552f-81b1-4924aeea7e32` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.id` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.started_at` · `b30e9ad4-4c8d-552f-81b1-4924aeea7e32.expired_at`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-cfef82196e33b89b360a2b2e3be83235809bac550207cb07b75ba2b6da213c04--0db975281e87d3023ba209eb172689a25151646ccce7d357b771ea040585bf43"></a>

#### `read.context-membership-service-6a4b0119a48d` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `renew-membership_capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-b30e9ad4-4c8d-552f-8-d3ad013e0c9a273ff3070715986cab127a62043a95d19113ea962dba534aaf19--interaction-cfef82196e33b89b360a2b2e3be83235809bac550207cb07b75ba2b6da213c04--9715bb377b7b6e487ad1386acbf842ab9126905554ef714fafd6a76d293ce920"></a>

#### `renew-membership` / `auto-renewal-enrollment#enroll`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `requestRequestAutoEnroll` · `POST /auto-renewals/{contractId}/auto-enroll`
- **入口资格** 从 `auto-renewal-enrollment#terms` 提供的当前关系 `ev:request-auto-enroll` 进入
- **场景前置** `auto-renewal-enrollment#terms`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-enroll`
- **详情读取** `GET /auto-enroll-requests/{autoEnrollRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-02T08:10:00Z"` · `$["id"]` = `"purchase-and-activate-enroll"` · `$["started_at"]` = `"2026-06-01T08:10:00Z"`

<a id="cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3"></a>

## [发起会员退订退款申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3.json)

<a id="cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3--interaction-f3f95f26591e1a90a168ba345d437ddc6a269ecb34872e67d2bd63256ed6025e"></a>

### 个人会员凭首期权益开通回执和续费关闭确认，向会员服务商提交《会员退订退款申请》，请求退回首期充值的30元。申请有效至6月8日 09:00（UTC）。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **业务前置** `activation-core#activated` · `stop-auto-renewal#stopped` · `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-cf22327db7e98d03dce84c85c9cfcdfee8093b835ace7c60049e5848dad2d5a6) · [前端对接](tasks.md#implementation-task-68389685107e8a3ff30b65b67c3490d09f0725ea6ce2a899d158a3750010020d) · [HTTP 验收](tasks.md#implementation-task-434bf1813b6fd47e260a7a34bfebb27b15c99fdf9b1708bb26820a5b6d790730)
- **输入责任** `requested_minor` · `user` · `int` · 必填
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ca06bf89-2c7a-54a2-8b26-61c81c5224a7` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.id` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.started_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.expired_at` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.requested_minor` · `ca06bf89-2c7a-54a2-8b26-61c81c5224a7.recharge_id`
- **失败与恢复** rule.refund-eligible · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/recharge_id` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3--interaction-f3f95f26591e1a90a168ba345d437ddc6a269ecb34872e67d2bd63256ed6025e--833d76a60dcc1391e86516b925af771383fdbb31e3a5ced5c6334d08f82aab0e"></a>

#### `cooling-off-refund` / `cooling-off-refund-core#cancel`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestRefund` · `POST /memberships/{contractId}/refund`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-refund` 进入
- **场景前置** `activation-core#activated` · `stop-auto-renewal#stopped` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"` · `requested_minor` = `3000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-08T09:00:00Z"` · `$["id"]` = `"cooling-off-refund-cancel"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["requested_minor"]` = `3000` · `$["started_at"]` = `"2026-06-03T09:00:00Z"`
- **拒绝条件** `HTTP 422` `guard.rejected` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/recharge_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3--interaction-f3f95f26591e1a90a168ba345d437ddc6a269ecb34872e67d2bd63256ed6025e--67baadc611439e086b6ef3d4f1d86940df09fbcdeca0f2520ed0db7a05299a13"></a>

#### `read.context-auto-renewal-592a5a69802d` / `cooling-off-refund-core#cancel`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestRefund` · `POST /memberships/{contractId}/refund`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-refund` 进入
- **场景前置** `activation-core#activated` · `stop-auto-renewal#stopped` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"` · `requested_minor` = `3000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-08T09:00:00Z"` · `$["id"]` = `"cooling-off-refund-cancel"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["requested_minor"]` = `3000` · `$["started_at"]` = `"2026-06-03T09:00:00Z"`

<a id="cap-write-route-request-ca06bf89-2c7a-54a2-8-e396df5d76f0713dc06819763db4adbf835c0d296408aad05b84e35c41595ad3--interaction-f3f95f26591e1a90a168ba345d437ddc6a269ecb34872e67d2bd63256ed6025e--0c48a5db7cf94493ca82e3ac9ad291bd2879eee6fef6b83d98232c67db441929"></a>

#### `read.context-membership-service-592a5a69802d` / `cooling-off-refund-core#cancel`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `requestRequestRefund` · `POST /memberships/{contractId}/refund`
- **入口资格** 从 `membership-agreement#join` 提供的当前关系 `ev:request-refund` 进入
- **场景前置** `activation-core#activated` · `stop-auto-renewal#stopped` · `membership-agreement#join`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_1_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"` · `requested_minor` = `3000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-06-08T09:00:00Z"` · `$["id"]` = `"cooling-off-refund-cancel"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["requested_minor"]` = `3000` · `$["started_at"]` = `"2026-06-03T09:00:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a"></a>

## [发起自动代扣申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a.json)

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-15cb6127a16ebf809f03a04a2d95d114fe77c0f8c3b2a9f20a4c888bf8bc8604"></a>

### 提交

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **关联任务** [服务端](tasks.md#implementation-task-476156c1e8af3f90cfa6633bd71a642ae951ffc4227a08570117fcac340c1a72) · [前端对接](tasks.md#implementation-task-6a93a817f0491253494eff858647a2eae0e203d1d95c7013502ca17229f056b2) · [HTTP 验收](tasks.md#implementation-task-0eeab2fe7d40b6dae21ea802dc565e9091c12cdb50b8d1af8d6ec2b974b8a4a0)
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `authorization_id` · `service` · `id` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/recharge_id` · 停止当前操作

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-15cb6127a16ebf809f03a04a2d95d114fe77c0f8c3b2a9f20a4c888bf8bc8604--cbeed7a0ee989ccadf71cc6f12efdbec70e432a3c8efebfc0bc14ae12ea21a1c"></a>

#### `purchase-and-activate` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/recharge_id`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-15cb6127a16ebf809f03a04a2d95d114fe77c0f8c3b2a9f20a4c888bf8bc8604--29afcf621e8804fcb941beb96013cdeb2495d7d3f6e32f1ff68d9da739f56392"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-15cb6127a16ebf809f03a04a2d95d114fe77c0f8c3b2a9f20a4c888bf8bc8604--34863199e2bff550defc6d40ccf5ab2900bc135db53cfe36f706ea384164b557"></a>

#### `read.context-membership-service-fdf93bfb852e` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `purchase-and-activate_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-4b14ae4b8b1c9740fa7fe606c56bd1e652d52f17afe1ea6de62af314eb810bec"></a>

### 提交

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **关联任务** [服务端](tasks.md#implementation-task-476156c1e8af3f90cfa6633bd71a642ae951ffc4227a08570117fcac340c1a72) · [前端对接](tasks.md#implementation-task-6a93a817f0491253494eff858647a2eae0e203d1d95c7013502ca17229f056b2) · [HTTP 验收](tasks.md#implementation-task-0eeab2fe7d40b6dae21ea802dc565e9091c12cdb50b8d1af8d6ec2b974b8a4a0)
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `authorization_id` · `service` · `id` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-4b14ae4b8b1c9740fa7fe606c56bd1e652d52f17afe1ea6de62af314eb810bec--bb170f76350972b477ad26f74b545329910e68de5276e48f6c870eb75c956c82"></a>

#### `read.context-membership-service-6a4b0119a48d` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `renew-membership_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-4b14ae4b8b1c9740fa7fe606c56bd1e652d52f17afe1ea6de62af314eb810bec--e984b48be30fad21a7523982071000fe3530634456b0ed69dfa13a80f08d4892"></a>

#### `renew-membership` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-688764709b1403062a45674983669d89e80904405694122a356a21b1061ba30f"></a>

### 提交

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled` · `renewal-core#next-charge`
- **关联任务** [服务端](tasks.md#implementation-task-476156c1e8af3f90cfa6633bd71a642ae951ffc4227a08570117fcac340c1a72) · [前端对接](tasks.md#implementation-task-6a93a817f0491253494eff858647a2eae0e203d1d95c7013502ca17229f056b2) · [HTTP 验收](tasks.md#implementation-task-0eeab2fe7d40b6dae21ea802dc565e9091c12cdb50b8d1af8d6ec2b974b8a4a0)
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `authorization_id` · `service` · `id` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-688764709b1403062a45674983669d89e80904405694122a356a21b1061ba30f--a9ff2c08af0f463dc748e2d99293140c3b27a7aa606f5e0b3715c760d4bda6d6"></a>

#### `read.context-membership-service-6a4b0119a48d` / `renewal-core/@debit-proof/next-auto-debit#next-debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `renewal-core#next-charge`
- **资源绑定** `contractId` 来自 `renew-membership_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-next-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-07-01T08:50:00Z"` · `$["id"]` = `"story-72-65-6e-65-77-61-6c-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-6e-65-78-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-6e-65-78-74-2d-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-688764709b1403062a45674983669d89e80904405694122a356a21b1061ba30f--c2eb2cbba563922321c74ff2a94751772223398a84e76d9925c76452ec258152"></a>

#### `renew-membership` / `renewal-core/@debit-proof/next-auto-debit#next-debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `renewal-core#next-charge`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-next-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-07-01T08:50:00Z"` · `$["id"]` = `"story-72-65-6e-65-77-61-6c-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-6e-65-78-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-6e-65-78-74-2d-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-next-charge"` · `$["started_at"]` = `"2026-06-30T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-96a5b580381454979289931f4b1a25a297a71d6e177751ade016f6a2dfade5b1"></a>

### 提交

- **角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **业务前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **关联任务** [服务端](tasks.md#implementation-task-476156c1e8af3f90cfa6633bd71a642ae951ffc4227a08570117fcac340c1a72) · [前端对接](tasks.md#implementation-task-6a93a817f0491253494eff858647a2eae0e203d1d95c7013502ca17229f056b2) · [HTTP 验收](tasks.md#implementation-task-0eeab2fe7d40b6dae21ea802dc565e9091c12cdb50b8d1af8d6ec2b974b8a4a0)
- **输入责任** `recharge_id` · `user` · `id` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `authorization_id` · `service` · `id` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cea0eaac-309c-5a8a-bb08-741493d8fffd` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.started_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.expired_at` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.recharge_id` · `cea0eaac-309c-5a8a-bb08-741493d8fffd.authorization_id`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-96a5b580381454979289931f4b1a25a297a71d6e177751ade016f6a2dfade5b1--f7205043737844ec41de4f215751be8098f406254b6578812d3993bff46c3360"></a>

#### `cooling-off-refund` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-96a5b580381454979289931f4b1a25a297a71d6e177751ade016f6a2dfade5b1--72363f1783f4178785556aaf146329d649f27acb7ba7668a7ec00ddf69496597"></a>

#### `read.context-auto-renewal-592a5a69802d` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-route-request-cea0eaac-309c-5a8a-b-1d2fa90f06fa4614bfc8bfc9ab6f10efc4045b2c032827f145be3a54da9df93a--interaction-96a5b580381454979289931f4b1a25a297a71d6e177751ade016f6a2dfade5b1--991f089e00fa3162a17d5183a8e30c15a93383219ff99af8e8a57a1af8f60682"></a>

#### `read.context-membership-service-592a5a69802d` / `activation-core/@debit-proof/first-auto-debit#debit`

- **执行角色** `f1006e68-25c2-5860-9d50-03ee5ea4a347`
- **入口操作** `requestRequestAutoDebit` · `POST /auto-renewals/{contractId}/auto-debits`
- **入口资格** 从 `auto-renewal-enrollment#enabled` 提供的当前关系 `ev:request-auto-debit` 进入
- **场景前置** `auto-renewal-enrollment#enabled` · `activation-core#charge`
- **资源绑定** `contractId` 来自 `cooling-off-refund_capture_2_0`
- **请求示例** `recharge_id` = `"purchase-and-activate-charge"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-auto-debit`
- **详情读取** `GET /auto-debit-requests/{autoDebitRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["authorization_id"]` = `"purchase-and-activate-enabled"` · `$["expired_at"]` = `"2026-06-02T08:50:00Z"` · `$["id"]` = `"story-61-63-74-69-76-61-74-69-6f-6e-2d-63-6f-72-65-2f-40-64-65-62-69-74-2d-70-72-6f-6f-66-2f-66-69-72-73-74-2d-61-75-74-6f-2d-64-65-62-69-74-23-64-65-62-69-74"` · `$["recharge_id"]` = `"purchase-and-activate-charge"` · `$["started_at"]` = `"2026-06-01T08:50:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e"></a>

## [签署自动续费服务规则，双方权责自此成立](slices/cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e.json)

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cc5e128b0c8b1ede6bd9e0668ed1a3418a5a5873bb753e50c6ab131dffd6e6db"></a>

### 续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-5b918c776581034178ddb38f744ee4243b9e2cec8819e3c8925c0a0c5972fffe) · [前端对接](tasks.md#implementation-task-aba44aa29adf58e4b1f08b9ef7b5cb816c6775c88b9ed8284475b666fddca146) · [HTTP 验收](tasks.md#implementation-task-66f0c0e9f5af886dc2244beb42284eb11ba83ca2ee2f6690464ccdddd349dd9a)
- **输入责任** `membership_id` · `user` · `id` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cc5e128b0c8b1ede6bd9e0668ed1a3418a5a5873bb753e50c6ab131dffd6e6db--2bf3a5f64e0ffbe184e0c9614e7a2f55407bf03f5adee7cf944003286d231a9b"></a>

#### `cooling-off-refund` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cc5e128b0c8b1ede6bd9e0668ed1a3418a5a5873bb753e50c6ab131dffd6e6db--5497e3f7f15b9b286cc37be4ff775e5e3b9b6d297ccb22e92dc7c0f7eb9e20ab"></a>

#### `read.context-auto-renewal-592a5a69802d` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cc5e128b0c8b1ede6bd9e0668ed1a3418a5a5873bb753e50c6ab131dffd6e6db--7a3b486755baf66bd81f870092a83f474ee62e1c91a6df49bf7bc2f19f3882fc"></a>

#### `read.context-membership-service-592a5a69802d` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cfcdc6fa773b8ee251c6da2f2d0c0e7524e4d1782a3f6484a41bf088abe6db86"></a>

### 续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-5b918c776581034178ddb38f744ee4243b9e2cec8819e3c8925c0a0c5972fffe) · [前端对接](tasks.md#implementation-task-aba44aa29adf58e4b1f08b9ef7b5cb816c6775c88b9ed8284475b666fddca146) · [HTTP 验收](tasks.md#implementation-task-66f0c0e9f5af886dc2244beb42284eb11ba83ca2ee2f6690464ccdddd349dd9a)
- **输入责任** `membership_id` · `user` · `id` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cfcdc6fa773b8ee251c6da2f2d0c0e7524e4d1782a3f6484a41bf088abe6db86--d8b467ce68ee4db3a84f3af5bc3313c898874a125ba5c9ab7d654619f995b936"></a>

#### `read.context-membership-service-6a4b0119a48d` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-cfcdc6fa773b8ee251c6da2f2d0c0e7524e4d1782a3f6484a41bf088abe6db86--bc0742502e226f9f7d18e4b0123086b73b2ef4673034abd7b324845be9b18988"></a>

#### `renew-membership` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-d9b994e55c63cdbd4baa10f2b7a2950bb717a164eefe28a8527336883edfc669"></a>

### 续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-5b918c776581034178ddb38f744ee4243b9e2cec8819e3c8925c0a0c5972fffe) · [前端对接](tasks.md#implementation-task-aba44aa29adf58e4b1f08b9ef7b5cb816c6775c88b9ed8284475b666fddca146) · [HTTP 验收](tasks.md#implementation-task-66f0c0e9f5af886dc2244beb42284eb11ba83ca2ee2f6690464ccdddd349dd9a)
- **输入责任** `membership_id` · `user` · `id` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/membership_id` · 停止当前操作

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-d9b994e55c63cdbd4baa10f2b7a2950bb717a164eefe28a8527336883edfc669--3b5a19bc5a653e27922f2d0b54f1514c0635c4b1c08515d4b8100bf4292522ef"></a>

#### `purchase-and-activate` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/membership_id`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-d9b994e55c63cdbd4baa10f2b7a2950bb717a164eefe28a8527336883edfc669--bff898f67858624677170ee7e17dbd0b33335d07e04b7b84039bbfc39ed85acf"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-d9b994e55c63cdbd4baa10f2b7a2950bb717a164eefe28a8527336883edfc669--a7d7883aa545968ed04dbf27a68265f67b797e7993e930c30277ccea72660bf9"></a>

#### `read.context-membership-service-fdf93bfb852e` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-ee54f082b7363d1208b76f46db0fd0a5c50e987eed8a0d936a5bd3d664e3c566"></a>

### 续费订户（订阅用户）与续费服务商（视频服务商）签署《自动续费服务规则》。规则关联同一份《视频会员订阅协议》，适用于其中的月度套餐。

- **角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **业务前置** `membership-agreement#join`
- **关联任务** [服务端](tasks.md#implementation-task-5b918c776581034178ddb38f744ee4243b9e2cec8819e3c8925c0a0c5972fffe) · [前端对接](tasks.md#implementation-task-aba44aa29adf58e4b1f08b9ef7b5cb816c6775c88b9ed8284475b666fddca146) · [HTTP 验收](tasks.md#implementation-task-66f0c0e9f5af886dc2244beb42284eb11ba83ca2ee2f6690464ccdddd349dd9a)
- **输入责任** `membership_id` · `user` · `id` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `685bbe02-6128-5e1d-bf7a-1ac562607671` · `685bbe02-6128-5e1d-bf7a-1ac562607671.id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.signed_at` · `685bbe02-6128-5e1d-bf7a-1ac562607671.membership_id` · `685bbe02-6128-5e1d-bf7a-1ac562607671.plan_code`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-ee54f082b7363d1208b76f46db0fd0a5c50e987eed8a0d936a5bd3d664e3c566--ff3bf1c547e4e2ab45fd4ecba870e15244b884f3325a6a433b054cae936657b8"></a>

#### `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-685bbe02-6128-5e1d-bf7a-1ac56-1a77b09640423a166b23778c86c8fa0cc028fda37ab5794a6abf1f974722777e--interaction-ee54f082b7363d1208b76f46db0fd0a5c50e987eed8a0d936a5bd3d664e3c566--94c07bb163a04118d23dfb4950364c502139694c76e210119c0f7167d3d9d116"></a>

#### `read.context-auto-renewal-858ad8d901eb` / `auto-renewal-enrollment#terms`

- **执行角色** `d983f38e-de18-59d6-a8be-6f782be5efcc`
- **入口操作** `signContractAutoRenewal` · `POST /auto-renewals`
- **场景前置** `membership-agreement#join`
- **请求示例** `membership_id` = `"purchase-and-activate-join"` · `plan_code` = `"video-monthly"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-auto-debits` · `ev:request-auto-enroll` · `ev:request-stop-renewal`
- **响应中不可用的关系** `ev:request-auto-debit`
- **详情读取** `GET /auto-renewals/{contractId}`
- **可读取的响应事实** `$["id"]` = `"purchase-and-activate-terms"` · `$["membership_id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["signed_at"]` = `"2026-06-01T08:05:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396"></a>

## [签署视频会员订阅协议，双方权责自此成立](slices/cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396.json)

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-213ce5153c0e94916d2faf725e892b4596112cba9b54461d3d3ff7325cb7b4bf"></a>

### 个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **关联任务** [服务端](tasks.md#implementation-task-b0a2c297c397cd25a9f71fbd43036758cf6869fa44ad67d02909ae01f415a9e9) · [前端对接](tasks.md#implementation-task-dbf39cabc4c971bf9c9c4bfbb9ec008ea210bee5e8eaadce29405f44cdb57155) · [HTTP 验收](tasks.md#implementation-task-f515f0ec8eb2e618fc6775279102a3aa8e2745c929a0df55456d8ee919d88698)
- **输入责任** `plan_days` · `user` · `int` · 必填
- **输入责任** `fee_minor` · `user` · `int` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-213ce5153c0e94916d2faf725e892b4596112cba9b54461d3d3ff7325cb7b4bf--8b2601dcdede41ca3726f30fc1c1f26aaecf7e0ba39bc1b86d9d842af72dc61f"></a>

#### `auto-renewal-enrollment` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-213ce5153c0e94916d2faf725e892b4596112cba9b54461d3d3ff7325cb7b4bf--0dbcec3c97a336f0dc699d5cb2a2df9879bcd856ce222a654a3bb581e2644ade"></a>

#### `read.context-auto-renewal-858ad8d901eb` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-4d4135553859afab9484248dcf3ad44fc0d93dfa577879fab8f40e749ff86b94"></a>

### 个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **关联任务** [服务端](tasks.md#implementation-task-b0a2c297c397cd25a9f71fbd43036758cf6869fa44ad67d02909ae01f415a9e9) · [前端对接](tasks.md#implementation-task-dbf39cabc4c971bf9c9c4bfbb9ec008ea210bee5e8eaadce29405f44cdb57155) · [HTTP 验收](tasks.md#implementation-task-f515f0ec8eb2e618fc6775279102a3aa8e2745c929a0df55456d8ee919d88698)
- **输入责任** `plan_days` · `user` · `int` · 必填
- **输入责任** `fee_minor` · `user` · `int` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/fee_minor` · 停止当前操作

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-4d4135553859afab9484248dcf3ad44fc0d93dfa577879fab8f40e749ff86b94--716a057732d157b9547bd6337574f16f28f3572d9d13a118b84e2bcb3ae95686"></a>

#### `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/fee_minor`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-4d4135553859afab9484248dcf3ad44fc0d93dfa577879fab8f40e749ff86b94--7e6aaeea8ccdf094991efc6742dbd403d59d75fa64d5679e39bcacde46f35089"></a>

#### `read.context-membership-service-227907902490` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-729e5a0a0c414622b99809620470b75e3db7a8aee7d1007cd8c3302c6d4f4b62"></a>

### 个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **关联任务** [服务端](tasks.md#implementation-task-b0a2c297c397cd25a9f71fbd43036758cf6869fa44ad67d02909ae01f415a9e9) · [前端对接](tasks.md#implementation-task-dbf39cabc4c971bf9c9c4bfbb9ec008ea210bee5e8eaadce29405f44cdb57155) · [HTTP 验收](tasks.md#implementation-task-f515f0ec8eb2e618fc6775279102a3aa8e2745c929a0df55456d8ee919d88698)
- **输入责任** `plan_days` · `user` · `int` · 必填
- **输入责任** `fee_minor` · `user` · `int` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-729e5a0a0c414622b99809620470b75e3db7a8aee7d1007cd8c3302c6d4f4b62--d3d4ca5a084c137ed995c5800530aff921c919d5f271e4106d090519ceb5626d"></a>

#### `cooling-off-refund` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-729e5a0a0c414622b99809620470b75e3db7a8aee7d1007cd8c3302c6d4f4b62--ac810958d715a2bd2d4397b8a49a4f8f5b83acfbbcdb854c60377fe80d1a1099"></a>

#### `read.context-auto-renewal-592a5a69802d` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-729e5a0a0c414622b99809620470b75e3db7a8aee7d1007cd8c3302c6d4f4b62--d16230fda2f9f77372ef57d89a1c9f3a2ac0165d6fe0e15e0c8668bd8f810830"></a>

#### `read.context-membership-service-592a5a69802d` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-b1c85a51584f90c4e7a1fd36ba4af81dbf0e8834990bb90435805d45920369a5"></a>

### 个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **关联任务** [服务端](tasks.md#implementation-task-b0a2c297c397cd25a9f71fbd43036758cf6869fa44ad67d02909ae01f415a9e9) · [前端对接](tasks.md#implementation-task-dbf39cabc4c971bf9c9c4bfbb9ec008ea210bee5e8eaadce29405f44cdb57155) · [HTTP 验收](tasks.md#implementation-task-f515f0ec8eb2e618fc6775279102a3aa8e2745c929a0df55456d8ee919d88698)
- **输入责任** `plan_days` · `user` · `int` · 必填
- **输入责任** `fee_minor` · `user` · `int` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-b1c85a51584f90c4e7a1fd36ba4af81dbf0e8834990bb90435805d45920369a5--23cdafa566b130045356bccd0f9fa188e2997f8bd17a32f01f5d9c2aada7ce3a"></a>

#### `read.context-membership-service-6a4b0119a48d` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-b1c85a51584f90c4e7a1fd36ba4af81dbf0e8834990bb90435805d45920369a5--a55d320eb4029be77f9077e5abb7190ae99526332b136d063b5242b48867bf5f"></a>

#### `renew-membership` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-d5370504dab62bb2c1b3012576f711692fd47f86ec7d83037710cecc41262486"></a>

### 个人会员（订阅用户）与会员服务商（视频服务商）签署《视频会员订阅协议》，选定月度套餐。本期费用为30元，服务期为30天。

- **角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **关联任务** [服务端](tasks.md#implementation-task-b0a2c297c397cd25a9f71fbd43036758cf6869fa44ad67d02909ae01f415a9e9) · [前端对接](tasks.md#implementation-task-dbf39cabc4c971bf9c9c4bfbb9ec008ea210bee5e8eaadce29405f44cdb57155) · [HTTP 验收](tasks.md#implementation-task-f515f0ec8eb2e618fc6775279102a3aa8e2745c929a0df55456d8ee919d88698)
- **输入责任** `plan_days` · `user` · `int` · 必填
- **输入责任** `fee_minor` · `user` · `int` · 必填
- **输入责任** `plan_code` · `user` · `id` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f753be58-567e-55d6-b7de-2596b50e712b` · `f753be58-567e-55d6-b7de-2596b50e712b.id` · `f753be58-567e-55d6-b7de-2596b50e712b.signed_at` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_days` · `f753be58-567e-55d6-b7de-2596b50e712b.fee_minor` · `f753be58-567e-55d6-b7de-2596b50e712b.plan_code`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-d5370504dab62bb2c1b3012576f711692fd47f86ec7d83037710cecc41262486--6a358c9ea606f760bdc450a24de86d513613ee1424a7b6d5ac06288304aebb74"></a>

#### `purchase-and-activate` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-d5370504dab62bb2c1b3012576f711692fd47f86ec7d83037710cecc41262486--7969567f8897ea9ff16698d49b96ec8d430e04cceea61a8cce35c2659ca3e89c"></a>

#### `read.context-auto-renewal-fdf93bfb852e` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

<a id="cap-write-sign-f753be58-567e-55d6-b7de-2596b-ce653328d8be56a2e9559c774de71bdd65ad179fd4f0c3d87090ac2eb4e21396--interaction-d5370504dab62bb2c1b3012576f711692fd47f86ec7d83037710cecc41262486--fc206f1751a7eed6c1512b99d8c0306fd79d3b6b0b8c16e92dec9c9ca2a710c4"></a>

#### `read.context-membership-service-fdf93bfb852e` / `membership-agreement#join`

- **执行角色** `13995f1a-e06f-5f09-955f-098486f65417`
- **入口操作** `signContractMembership` · `POST /memberships`
- **请求示例** `fee_minor` = `3000` · `plan_code` = `"video-monthly"` · `plan_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-recharges` · `ev:child-renewals` · `ev:request-activation` · `ev:request-refund` · `ev:request-renewal`
- **响应中不可用的关系** `ev:request-recharge`
- **详情读取** `GET /memberships/{contractId}`
- **可读取的响应事实** `$["fee_minor"]` = `3000` · `$["id"]` = `"purchase-and-activate-join"` · `$["plan_code"]` = `"video-monthly"` · `$["plan_days"]` = `30` · `$["signed_at"]` = `"2026-06-01T08:00:00Z"`

## 计划缺口

- Story step activation-core#join is fragment.
- Story step activation-core#terms is fragment.
- Story step activation-core#enroll is fragment.
- Story step activation-core#enabled is fragment.
- Story step activation-core#charge is fragment.
- Story step activation-core#debit-proof is fragment.
- Story step activation-core#activate is fragment.
- Story step activation-core#activated is fragment.
- Story step cooling-off-refund-core#join is fragment.
- Story step cooling-off-refund-core#terms is fragment.
- Story step cooling-off-refund-core#enroll is fragment.
- Story step cooling-off-refund-core#enabled is fragment.
- Story step cooling-off-refund-core#charge is fragment.
- Story step cooling-off-refund-core#debit-proof is fragment.
- Story step cooling-off-refund-core#activate is fragment.
- Story step cooling-off-refund-core#activated is fragment.
- Story step cooling-off-refund-core#stop is fragment.
- Story step cooling-off-refund-core#stopped is fragment.
- rule.cooling-deadline: binding 'payment' requires one '89f27bf7-47a6-595b-b50a-8ece8b1cc9ed' example, found 0.
- rule.refund-source: binding 'payment' requires one '89f27bf7-47a6-595b-b50a-8ece8b1cc9ed' example, found 0.
- rule.refund-amount: binding 'payment' requires one '89f27bf7-47a6-595b-b50a-8ece8b1cc9ed' example, found 0.
- Story step first-auto-debit#debit is fragment.
- Story step first-auto-debit#paid is fragment.
- Story step next-auto-debit#next-debit is fragment.
- Story step next-auto-debit#next-paid is fragment.
- Story step renewal-core#join is fragment.
- Story step renewal-core#terms is fragment.
- Story step renewal-core#enroll is fragment.
- Story step renewal-core#enabled is fragment.
- Story step renewal-core#charge is fragment.
- Story step renewal-core#debit-proof is fragment.
- Story step renewal-core#activate is fragment.
- Story step renewal-core#activated is fragment.
- Story step renewal-core#next-charge is fragment.
- Story step renewal-core#debit-proof is fragment.
- Story step renewal-core#renew is fragment.
- Story step renewal-core#renewed is fragment.
- Story step stop-auto-renewal#join is fragment.
- Story step stop-auto-renewal#terms is fragment.
- Story step stop-auto-renewal#enroll is fragment.
- Story step stop-auto-renewal#enabled is fragment.
- Story step stop-auto-renewal#charge is fragment.
- Story step stop-auto-renewal#debit-proof is fragment.
- Story step stop-auto-renewal#activate is fragment.
- Story step stop-auto-renewal#activated is fragment.
- Story step stop-auto-renewal#stop is fragment.
- Story step stop-auto-renewal#stopped is fragment.
- Service discovery has no separate domain implementation.
