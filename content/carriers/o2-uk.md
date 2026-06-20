---
slug: o2-uk
name: O2 UK
region: 英国
network: O2 UK
mvno: false
currency: GBP
retention_period_days: 180
trigger_methods:
  - topup
  - call
  - sms
  - data
min_topup_amount: 10
official_check_methods:
  - app
  - website
ussd_code: ""
official_url: "https://www.o2.co.uk"
notes: |
  O2 PAYG 服务条款写明，如果任意 6 个月内没有 chargeable activity，手机会被断开并失去余额；重新连接通常会获得新号码。O2 PAYG Big Bundle/Rolling Plan 标准费率页显示英国标准通话 55p/分钟、短信 30p/条、数据 £3/MB（页面同时列出每日上限规则）。信用卡/借记卡充值最低 £10。

  中国漫游需通过 O2 官方目的地查询器确认当日费率；当前可读官网页只确认非欧洲区会按 standard rates 或相应 Travel/Bolt On 规则收费，未在静态页面直接列出中国 PAYG 单条短信和每分钟价格。
last_verified: 2026-06-20
verified_by: "official"
confidence: high
---

## 官方保号规则

O2 PAYG 要求 6 个月内至少有一次付费活动。可触发动作应以能产生费用的拨打电话、发送短信、使用数据或充值/购买套餐为准；仅接收短信不应作为保号依据。

## 费用速查

- 英国本地 PAYG 标准费率：通话 55p/分钟，短信 30p/条，数据 £3/MB。
- 最低充值：官网服务条款列出信用卡/借记卡充值最低 £10。
- 中国漫游：需要在 O2 的 Using your phone abroad 目的地查询器中选择 China；不要假设 UK PAYG 单价适用于中国。

## 官方来源

- [O2 PAYG service terms](https://www.o2.co.uk/termsandconditions/mobile/pay-and-go-our-service-terms)
- [O2 PAYG Big Bundle and Rolling Plan standard rates](https://www.o2.co.uk/termsandconditions/mobile/pay-as-you-go-big-bundle-rolling-plan-tariff-standard-rates)
- [O2 using your phone abroad](https://www.o2.co.uk/international/using-your-phone-abroad)
