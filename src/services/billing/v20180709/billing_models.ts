/*
 * Copyright (c) 2018 Tencent. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * CreateAllocationUnit请求参数结构体
 */
export interface CreateAllocationUnitRequest {
  /**
   * <p>新增分账单元父节点ID</p>
   */
  ParentId: number
  /**
   * <p>新增分账单元名称</p>
   */
  Name?: string
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DescribeBillAdjustInfo返回参数结构体
 */
export interface DescribeBillAdjustInfoResponse {
  /**
   * <p>数据总量</p>
   */
  Total?: number
  /**
   * <p>明细数据</p>
   */
  Data?: Array<AdjustInfoDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCostSummaryByProduct请求参数结构体
 */
export interface DescribeCostSummaryByProductRequest {
  /**
   * 目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  BeginTime: string
  /**
   * 目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  EndTime: string
  /**
   * 每次获取数据量，最大值为100
   */
  Limit: number
  /**
   * 偏移量,默认从0开始
   */
  Offset: number
  /**
   * 查询账单数据的用户UIN
   */
  PayerUin?: string
  /**
   * 是否需要返回记录数量，0不需要，1需要，默认不需要
   */
  NeedRecordNum?: number
}

/**
 * 字段排序
 */
export interface OrderDto {
  /**
   * 字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  Column: string
  /**
   * 是否升序
注意：此字段可能返回 null，表示取不到有效值。
   */
  Asc: boolean
}

/**
 * DescribeBudget返回参数结构体
 */
export interface DescribeBudgetResponse {
  /**
   * 预算项目详情
   */
  Data?: DataForBudgetInfoPage
  /**
   * 信息提示
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 返回码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCostExplorerSummary返回参数结构体
 */
export interface DescribeCostExplorerSummaryResponse {
  /**
   * <p>数据条数</p>
   */
  Total?: number
  /**
   * <p>表头信息</p>
   */
  Header?: AnalyseHeaderDetail
  /**
   * <p>数据明细</p>
   */
  Detail?: Array<AnalyseDetail>
  /**
   * <p>数据总计</p>
   */
  TotalDetail?: AnalyseDetail
  /**
   * <p>筛选框</p>
   */
  ConditionValue?: AnalyseConditionDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消耗按产品汇总详情
 */
export interface ConsumptionBusinessSummaryDataItem {
  /**
   * <p>产品名称代码</p>
   */
  BusinessCode?: string
  /**
   * <p>产品名称</p>
   */
  BusinessCodeName?: string
  /**
   * <p>折后总价</p>
   */
  RealTotalCost?: string
  /**
   * <p>费用趋势</p>
   */
  Trend?: ConsumptionSummaryTrend
  /**
   * <p>现金</p>
   */
  CashPayAmount?: string
  /**
   * <p>赠送金</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>代金券</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>分成金</p>
   */
  TransferPayAmount?: string
  /**
   * <p>地域名称（仅在地域汇总中展示）</p>
   */
  RegionName?: string
  /**
   * <p>待分摊金额</p><p>剩余待分摊的折后总金额</p>
   */
  LeftRealTotalCost?: string
}

/**
 * ModifyGatherRule请求参数结构体
 */
export interface ModifyGatherRuleRequest {
  /**
   * <p>所编辑归集规则ID</p>
   */
  Id: number
  /**
   * <p>所编辑分账规则详情</p>
   */
  RuleDetail: AllocationRuleExpression
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 预算阈值提醒信息
 */
export interface BudgetWarn {
  /**
   * ACTUAL 实际金额，
FORECAST 预测金额
   */
  WarnType: string
  /**
   * PERCENTAGE 预算金额的百分比，ABS 固定值
   */
  CalType: string
  /**
   * <p>阈值（大于等于0），CalType 为 PERCENTAGE 时为百分比，CalType 为 ABS 时单位为元</p>
   */
  ThresholdValue: string
}

/**
 * ModifyAllocationRule请求参数结构体
 */
export interface ModifyAllocationRuleRequest {
  /**
   * <p>所编辑公摊规则ID</p>
   */
  RuleId: number
  /**
   * <p>编辑后公摊规则名称</p>
   */
  Name: string
  /**
   * <p>公摊策略类型，枚举值如下： 1 - 自定义分摊占比 2 - 等比分摊 3 - 按占比分摊</p>
   */
  Type: number
  /**
   * <p>编辑后公摊规则表达式</p>
   */
  RuleDetail: AllocationRuleExpression
  /**
   * <p>编辑后公摊比例表达式</p>
   */
  RatioDetail?: Array<AllocationRationExpression>
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DeleteAllocationRule请求参数结构体
 */
export interface DeleteAllocationRuleRequest {
  /**
   * <p>所删除公摊规则ID</p>
   */
  RuleId: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DescribeAccountWarning返回参数结构体
 */
export interface DescribeAccountWarningResponse {
  /**
   * 余额阈值（单位：国内分、国际美分）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: string
  /**
   * 是否开启余额告警 1 开启 0 关闭
注意：此字段可能返回 null，表示取不到有效值。
   */
  Open?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAllocationRule返回参数结构体
 */
export interface CreateAllocationRuleResponse {
  /**
   * <p>新增公摊规则ID</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 账单 Tag 信息
 */
export interface BillTagInfo {
  /**
   * 分账标签键
   */
  TagKey?: string
  /**
   * 标签值
   */
  TagValue?: string
}

/**
 * 分账账单概览金额汇总
 */
export interface AllocationOverviewTotal {
  /**
   * <p>优惠后总价，单位为元</p><p>总费用：现金费用合计+分成金费用合计+赠送金费用合计+优惠券费用合计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealTotalCost?: string
  /**
   * <p>现金支付金额，单位为元</p><p>现金： 现金费用合计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CashPayAmount?: string
  /**
   * <p>激励支付金额，单位为元</p><p>赠送金：赠送金费用合计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncentivePayAmount?: string
  /**
   * <p>代金券支付金额，单位为元</p><p>优惠券：优惠券费用合计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VoucherPayAmount?: string
  /**
   * <p>分成金支付金额，单位为元</p><p>分成金：分成金费用合计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransferPayAmount?: string
}

/**
 * CreateInstance返回参数结构体
 */
export interface CreateInstanceResponse {
  /**
   * 订单号
   */
  OrderId?: string
  /**
   * 实例列表，商品发货延迟可能返回空
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceIdList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询返回预算完整信息
 */
export interface BudgetExtend {
  /**
   * 预算名称
   */
  BudgetName: string
  /**
   * <p>预算额度，单位：元</p>
   */
  BudgetQuota: string
  /**
   * DAY 天，MONTH 月度，QUARTER 季度 ，YEAR 年度
   */
  CycleType: string
  /**
   * BILL  系统账单，CONSUMPTION  消耗账单
   */
  BillType: string
  /**
   * COST 原价，REAL_COST 实际费用，CASH 现金，INCENTIVE 赠送金，VOUCHER 代金券，TRANSFER 分成金，TAX 税，AMOUNT_BEFORE_TAX 现金支付(税前)
   */
  FeeType: string
  /**
   * <p>有效期起始时间</p><p>周期为天时格式为 2025-01-01；周期为月时格式为 2025-01</p>
   */
  PeriodBegin: string
  /**
   * <p>有效期结束时间</p><p>周期为天时格式为 2025-12-01；周期为月时格式为 2025-12</p>
   */
  PeriodEnd: string
  /**
   * COST，USAGE，RI，SP
   */
  Dimensions: string
  /**
   * FIX 固定值，CYCLE 不同值
   */
  PlanType: string
  /**
   * 阈值提醒
   */
  WarnJson: Array<BudgetWarn>
  /**
   * 用户Uin
   */
  PayerUin?: number
  /**
   * 波动提醒
   */
  WaveThresholdJson?: Array<WaveThresholdForm>
  /**
   * 预算备注
   */
  BudgetNote?: string
  /**
   * 自定义发送对象信息
   */
  SendDetail?: string
  /**
   * 0:默认uin发送
   */
  DefaultMode?: number
  /**
   * CUS 自定义预算，ZERO_COST 零支出预算模板，BY_MONTH 按月费用预算模板
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateType?: string
  /**
   * (1, "未超支"),
(2, "超支")
   */
  MoneyStatus?: number
  /**
   * 提醒次数
   */
  RemindTimes?: number
  /**
   * 创建预算时间
   */
  CreateTime?: string
  /**
   * 更新预算时间
   */
  UpdateTime?: string
  /**
   * 预算关联Id
   */
  BudgetId?: string
  /**
   * NO_FORECAST(没有设置预测),
 FORECAST_NO_DATA(设置了预测,但是没有数据),
FORECAST_HAS_DATA(设置了预测,且有预测数据)
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasForecast?: string
  /**
   * <p>预测费用，单位：元</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ForecastCost?: string
  /**
   * 预测进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  ForecastProgress?: string
  /**
   * <p>实际费用，单位：元</p>
   */
  RealCost?: string
  /**
   * 自定义发送
   */
  BudgetSendInfoForm?: Array<BudgetSendInfoDto>
  /**
   * 当前周期
   */
  CurDateDesc?: string
  /**
   *  EXPIRED  已过期
ACTIVE 生效中
UNACTIVATED 已失效
ACTIVATED 待生效
   */
  BudgetStatus?: string
  /**
   * 预算维度范围条件
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionsRange?: BudgetConditionsForm
  /**
   * 预算进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetProgress?: string
  /**
   * 预算类型设置为计划预算时返回预算额度
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetQuotaJson?: Array<BudgetPlan>
}

/**
 * 收支明细的流水信息
 */
export interface BillTransactionInfo {
  /**
   * 收支类型：deduct 扣费, recharge 充值, return 退费， block 冻结, unblock 解冻
   */
  ActionType?: string
  /**
   * 流水金额，单位（分）；正数表示入账，负数表示出账
   */
  Amount?: number
  /**
   * 可用余额，单位（分）；正数表示入账，负数表示出账
   */
  Balance?: number
  /**
   * 流水号，如20190131020000236005203583326401
   */
  BillId?: string
  /**
   * 描述信息
   */
  OperationInfo?: string
  /**
   * 操作时间"2019-01-31 23:35:10.000"
   */
  OperationTime?: string
  /**
   * 现金账户余额，单位（分）
   */
  Cash?: number
  /**
   * 赠送金余额，单位（分）
   */
  Incentive?: number
  /**
   * 冻结余额，单位（分）
   */
  Freezing?: number
  /**
   * 交易渠道
   */
  PayChannel?: string
  /**
   * 扣费模式：trade 包年包月(预付费)，hourh  按量-小时结，hourd 按量-日结，hourm 按量-月结，month 按量-月结
   */
  DeductMode?: string
}

/**
 * 产品过滤条件
 */
export interface ConditionBusiness {
  /**
   * 产品名称代码
   */
  BusinessCode: string
  /**
   * 产品名称
   */
  BusinessCodeName: string
}

/**
 * 成本分析交易类型复杂类型
 */
export interface AnalyseActionTypeDetail {
  /**
   * <p>交易类型code</p><p>枚举值：</p><ul><li>prepay_purchase： 包年包月新购</li><li>prepay_renew： 包年包月续费</li><li>prepay_modify： 包年包月配置变更</li><li>prepay_return： 包年包月退款</li><li>postpay_deduct_h： 按量计费小时结</li><li>postpay_deduct_d： 按量计费日结</li><li>postpay_deduct_m： 按量计费月结</li><li>offline_deduct： 线下项目扣费</li><li>online_deduct： 线下产品扣费</li><li>recon_deduct： 调账扣费</li><li>recon_increase： 调账补偿</li><li>postpay_deduct_s： 竞价实例小时结</li><li>recon_increase_f： 线下项目调账补偿</li><li>pre_to_post： 包年包月转按量</li><li>svp_hour_pay： 节省计划小时费用</li><li>recon_guarantee： 保底扣款</li><li>billVirtualId： 月度计费精度差异</li></ul>
   */
  ActionType?: string
  /**
   * <p>交易类型Name</p>
   */
  ActionTypeName?: string
}

/**
 * DescribeBudget请求参数结构体
 */
export interface DescribeBudgetRequest {
  /**
   * 页码，整型
   */
  PageNo: number
  /**
   * 每页数目，整型
   */
  PageSize: number
  /**
   * 预算项目id
   */
  BudgetId?: string
  /**
   * 预算名称
   */
  BudgetName?: string
  /**
   * EXPIRED失效，ACTIVE生效中， ACTIVATED待生效
   */
  BudgetStatus?: string
  /**
   * DAY天 MONTH月度 QUARTER季度 YEAR年度
   */
  CycleTypes?: Array<string>
}

/**
 * DescribeCostExplorerSummary请求参数结构体
 */
export interface DescribeCostExplorerSummaryRequest {
  /**
   * <p>周期开始时间，格式为yyyy-mm-dd hh:ii:ss</p>
   */
  BeginTime: string
  /**
   * <p>周期结束时间，格式为yyyy-mm-dd hh:ii:ss</p>
   */
  EndTime: string
  /**
   * <p>账单类型：1-费用账单、2-消耗账单</p>
   */
  BillType: string
  /**
   * <p>统计周期：日-day，月-month；</p>
   */
  PeriodType: string
  /**
   * <p>分类维度（数据汇总维度），查询分类维度（请使用分类维度code入参）入参枚举值：<br>default=仅总计<br>feeType=费用类型<br>billType=账单类型<br>business=产品<br>product=子产品<br>region=地域<br>zone=可用区<br>actionType=交易类型<br>payMode =计费模式<br>tags=标签<br>project =项目<br>payerUin=支付者账号<br>ownerUin=使用者账号</p>
   */
  Dimensions: string
  /**
   * <p>费用类型：cost-折后总费用，totalCost-原价费用</p>
   */
  FeeType: string
  /**
   * <p>数量，每页最大值为100</p>
   */
  PageSize: number
  /**
   * <p>起始页，当PageNo=1表示第一页， PageNo=2表示第二页，依次类推。</p>
   */
  PageNo: number
  /**
   * <p>分账标签键</p>
   */
  TagKeyStr?: string
  /**
   * <p>是否需要筛选框， 1-表示需要， 0-表示不需要，若不传默认不需要。</p>
   */
  NeedConditionValue?: string
  /**
   * <p>筛选参数</p>
   */
  Conditions?: AnalyseConditions
}

/**
 * 产品级联筛选值
 */
export interface BillBusinessLink {
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称
   */
  BusinessCodeName?: string
  /**
   * 子产品
   */
  Children?: Array<BillProductLink>
}

/**
 * DescribeCostSummaryByProduct返回参数结构体
 */
export interface DescribeCostSummaryByProductResponse {
  /**
   * 数据是否准备好，0未准备好，1准备好
   */
  Ready?: number
  /**
   * 消耗详情
   */
  Total?: ConsumptionSummaryTotal
  /**
   * 消耗按产品汇总详情
   */
  Data?: Array<ConsumptionBusinessSummaryDataItem>
  /**
   * 记录数量，NeedRecordNum为0时返回null
   */
  RecordNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationTree返回参数结构体
 */
export interface DescribeAllocationTreeResponse {
  /**
   * <p>分账单元ID</p>
   */
  Id?: number
  /**
   * <p>分账单元名称</p>
   */
  Name?: string
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * <p>子树</p>
   */
  Children?: Array<AllocationTree>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分账账单月概览金额明细
 */
export interface AllocationMonthOverviewDetail {
  /**
   * <p>归集现金支付金额，单位为元</p><p>归集费用(现金)：基于归集规则直接归集到分账单元的现金</p>
   */
  GatherCashPayAmount?: string
  /**
   * 归集费用(优惠券)：基于归集规则直接归集到分账单元的资源优惠券
   */
  GatherVoucherPayAmount?: string
  /**
   * 归集费用(赠送金)：基于归集规则直接归集到分账单元的资源赠送金
   */
  GatherIncentivePayAmount?: string
  /**
   * 归集费用(分成金)：基于归集规则直接归集到分账单元的资源分成金
   */
  GatherTransferPayAmount?: string
  /**
   * 分摊费用(现金)：基于分摊规则分摊到分账单元的资源现金
   */
  AllocateCashPayAmount?: string
  /**
   * 分摊费用(优惠券)：基于分摊规则分摊到分账单元的资源优惠券
   */
  AllocateVoucherPayAmount?: string
  /**
   * 分摊费用(赠送金)：基于分摊规则分摊到分账单元的资源赠送金
   */
  AllocateIncentivePayAmount?: string
  /**
   * 分摊费用(分成金)：基于分摊规则分摊到分账单元的资源分成金
   */
  AllocateTransferPayAmount?: string
  /**
   * 合计费用(现金)：分账单元总费用，归集费用(现金) + 分摊费用(现金)
   */
  TotalCashPayAmount?: string
  /**
   * 合计费用(优惠券)：分账单元总费用，归集费用(优惠券) + 分摊费用(优惠券)
   */
  TotalVoucherPayAmount?: string
  /**
   * 合计费用(赠送金)：分账单元总费用，归集费用(赠送金) + 分摊费用(赠送金)
   */
  TotalIncentivePayAmount?: string
  /**
   * <p>转账支付总额，单位为元</p><p>合计费用(分成金)：分账单元总费用，归集费用(分成金)+分摊费用(分成金)</p>
   */
  TotalTransferPayAmount?: string
  /**
   * <p>归集实际成本，单位为元</p><p>归集费用(折后总额)：基于归集规则直接归集到分账单元的资源优惠后总价</p>
   */
  GatherRealCost?: string
  /**
   * <p>分摊实际成本，单位为元</p><p>分摊费用(折后总额)：基于分摊规则分摊到分账单元的资源优惠后总价</p>
   */
  AllocateRealCost?: string
  /**
   * <p>优惠后总价，单位为元</p><p>合计费用(折后总额)：分账单元总费用，归集费用(折后总额) + 分摊费用(折后总额)</p>
   */
  RealTotalCost?: string
  /**
   * 占比(折后总额)：本分账单元合计费用(折后总额)/合计费用(折后总额)*100%
   */
  Ratio?: string
  /**
   * 环比(折后总额)：[本月分账单元合计费用(折后总额) - 上月分账单元合计费用(折后总额)] / 上月分账单元合计费用(折后总额) * 100%
   */
  Trend?: string
  /**
   * 环比箭头
upward -上升
downward - 下降
none - 平稳
   */
  TrendType?: string
}

/**
 * 分账目录树
 */
export interface AllocationTree {
  /**
   * 分账单元ID
   */
  Id?: number
  /**
   * 分账单元名称
   */
  Name?: string
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 子树
   */
  Children?: Array<AllocationTree>
}

/**
 * DescribeBillDetailForOrganization返回参数结构体
 */
export interface DescribeBillDetailForOrganizationResponse {
  /**
   * <p>详情列表</p>
   */
  DetailSet?: Array<DistributionBillDetail>
  /**
   * <p>总记录数，24小时缓存一次，可能比实际总记录数少</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * <p>本次请求的上下文信息，可用于下一次请求的请求参数中，加快查询速度</p>
   */
  Context?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 明细账单配置描述结构
 */
export interface BillDetailComponentConfig {
  /**
   * 配置描述名称
   */
  Name?: string
  /**
   * 配置描述值
   */
  Value?: string
}

/**
 * DescribeCostSummaryByResource返回参数结构体
 */
export interface DescribeCostSummaryByResourceResponse {
  /**
   * <p>数据是否准备好，0未准备好，1准备好</p>
   */
  Ready?: number
  /**
   * <p>消耗详情</p>
   */
  Total?: ConsumptionSummaryTotal
  /**
   * <p>过滤条件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConditionValue?: ConsumptionResourceSummaryConditionValue
  /**
   * <p>记录数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordNum?: number
  /**
   * <p>资源消耗详情</p>
   */
  Data?: Array<ConsumptionResourceSummaryDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillSummaryByRegion请求参数结构体
 */
export interface DescribeBillSummaryByRegionRequest {
  /**
   * <p>目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  BeginTime: string
  /**
   * <p>目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  EndTime: string
  /**
   * <p>查询账单数据的用户UIN</p>
   */
  PayerUin?: string
}

/**
 * CreateBudget请求参数结构体
 */
export interface CreateBudgetRequest {
  /**
   * 预算名称
   */
  BudgetName: string
  /**
   * DAY 天，MONTH 月度，QUARTER 季度 ，YEAR 年度
   */
  CycleType: string
  /**
   * 有效期起始时间 2025-01-01(周期: 天) / 2025-01（周期: 月）
   */
  PeriodBegin: string
  /**
   * 有效期结束时间  2025-12-01(周期：天)  / 2025-12（周期：月）
   */
  PeriodEnd: string
  /**
   * FIX 固定预算，CYCLE 计划预算
   */
  PlanType: string
  /**
   * 预算值额度
预算计划类型为FIX(固定预算)时传定值；
预算计划类型为CYCLE(计划预算)时传[{"dateDesc":"2025-07","quota":"1000"},{"dateDesc":"2025-08","quota":"2000"}]；
   */
  BudgetQuota: string
  /**
   * BILL  系统账单，CONSUMPTION  消耗账单
   */
  BillType: string
  /**
   * COST 原价，REAL_COST 实际费用，CASH 现金，INCENTIVE 赠送金，VOUCHER 代金券，TRANSFER 分成金，TAX 税，AMOUNT_BEFORE_TAX 现金支付(税前)
   */
  FeeType: string
  /**
   * 阈值提醒
   */
  WarnJson: Array<BudgetWarn>
  /**
   * 预算备注
   */
  BudgetNote?: string
  /**
   * 预算维度范围条件
   */
  DimensionsRange?: BudgetConditionsForm
  /**
   * 波动提醒
   */
  WaveThresholdJson?: Array<WaveThresholdForm>
}

/**
 * UIN异常调整明细
 */
export interface AdjustInfoDetail {
  /**
   * 支付者UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识
   */
  PayerUin?: string
  /**
   * 账单月份，格式：yyyy-MM
   */
  Month?: string
  /**
   * 调整类型
调账：manualAdjustment
补结算：supplementarySettlement
重结算：reSettlement
   */
  AdjustType?: string
  /**
   * 调整单号
   */
  AdjustNum?: string
  /**
   * 异常调整完成时间，格式：yyyy-MM-dd HH:mm:ss
   */
  AdjustCompletionTime?: string
  /**
   * <p>调整金额</p><p>单位：元</p>
   */
  AdjustAmount?: number
}

/**
 * DescribeBillList返回参数结构体
 */
export interface DescribeBillListResponse {
  /**
   * 收支明细列表
   */
  TransactionList?: Array<BillTransactionInfo>
  /**
   * 总条数
   */
  Total?: number
  /**
   * 退费总额，单位（分）
   */
  ReturnAmount?: number
  /**
   * 充值总额，单位（分）
   */
  RechargeAmount?: number
  /**
   * 冻结总额，单位（分）
   */
  BlockAmount?: number
  /**
   * 解冻总额，单位（分）
   */
  UnblockAmount?: number
  /**
   * 扣费总额，单位（分）
   */
  DeductAmount?: number
  /**
   * 资金转入总额，单位（分）
   */
  AgentInAmount?: number
  /**
   * 垫付充值总额，单位（分）
   */
  AdvanceRechargeAmount?: number
  /**
   * 提现扣减总额，单位（分）
   */
  WithdrawAmount?: number
  /**
   * 资金转出总额，单位（分）
   */
  AgentOutAmount?: number
  /**
   * 还垫付总额，单位（分）
   */
  AdvancePayAmount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocateConditions请求参数结构体
 */
export interface DescribeAllocateConditionsRequest {
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
}

/**
 * CreateAllocationRule请求参数结构体
 */
export interface CreateAllocationRuleRequest {
  /**
   * <p>公摊规则列表</p>
   */
  RuleList: AllocationRulesSummary
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 消耗按地域汇总详情
 */
export interface ConsumptionRegionSummaryDataItem {
  /**
   * <p>地域ID</p>
   */
  RegionId?: string
  /**
   * <p>地域名称</p>
   */
  RegionName?: string
  /**
   * <p>折后总价，单位：元</p>
   */
  RealTotalCost?: string
  /**
   * <p>趋势</p>
   */
  Trend?: ConsumptionSummaryTrend
  /**
   * <p>产品消费详情</p>
   */
  Business?: Array<ConsumptionBusinessSummaryDataItem>
  /**
   * <p>现金，单位：元</p>
   */
  CashPayAmount?: string
  /**
   * <p>代金券，单位：元</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>赠送金，单位：元</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>分成金，单位：元</p>
   */
  TransferPayAmount?: string
  /**
   * <p>待分摊金额，单位：元</p><p>剩余待分摊的折后总金额</p>
   */
  LeftRealTotalCost?: string
}

/**
 * DeleteBudget返回参数结构体
 */
export interface DeleteBudgetResponse {
  /**
   * 返回删除预算项目id
   */
  Data?: Array<string>
  /**
   * 信息提示
   */
  Message?: string
  /**
   * 返回码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillSummary请求参数结构体
 */
export interface DescribeBillSummaryRequest {
  /**
   * <p>月份，格式为yyyy-mm，不能早于2021-01  示例值：2026-11</p>
   */
  Month: string
  /**
   * <p>账单维度类型，枚举值如下：business、project、region、payMode、tag</p>
   */
  GroupType: string
  /**
   * <p>标签键，GroupType=tag获取标签维度账单时传</p>
   */
  TagKey?: Array<string>
  /**
   * <p>操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）</p>
   */
  OperateUin?: string
  /**
   * <p>支付者的账号 ID（账号 ID 是用户在腾讯云的唯一账号标识），默认查询本账号账单，如集团管理账号需查询成员账号自付的账单，该字段需入参成员账号UIN</p>
   */
  PayerUin?: string
}

/**
 * DescribeBillResourceSummary返回参数结构体
 */
export interface DescribeBillResourceSummaryResponse {
  /**
   * <p>资源汇总列表</p>
   */
  ResourceSummarySet?: Array<BillResourceSummary>
  /**
   * <p>资源汇总列表总数，入参NeedRecordNum为0时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分账账单按组件汇总明细
 */
export interface AllocationSummaryByItem {
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元名称
   */
  TreeNodeUniqKeyName?: string
  /**
   * 日期：结算日期
   */
  BillDate?: string
  /**
   * 支付者 UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识
   */
  PayerUin?: string
  /**
   * 使用者 UIN：实际使用资源的账号 ID
   */
  OwnerUin?: string
  /**
   * 操作者 UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的ID或者角色 ID）
   */
  OperateUin?: string
  /**
   * 计费模式编码
   */
  PayMode?: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName?: string
  /**
   * 交易类型编码
   */
  ActionType?: string
  /**
   * 交易类型：明细交易类型
   */
  ActionTypeName?: string
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称：用户所采购的各类云产品
   */
  BusinessCodeName?: string
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 子产品名称：用户采购的具体产品细分类型
   */
  ProductCodeName?: string
  /**
   * 地域ID
   */
  RegionId?: number
  /**
   * 地域名称：资源所属地域
   */
  RegionName?: string
  /**
   * 可用区ID
   */
  ZoneId?: number
  /**
   * 可用区：资源所属可用区
   */
  ZoneName?: string
  /**
   * 实例类型编码
   */
  InstanceType?: string
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。常规实例默认展示“-”
   */
  InstanceTypeName?: string
  /**
   * 资源ID：不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID； 若该产品被分拆，则展示产品分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名
   */
  ResourceId?: string
  /**
   * 实例名称：用户在控制台为资源设置的名称，如未设置默认为空；若该产品被分拆，则展示分拆产品分拆后的分拆项资源别名
   */
  ResourceName?: string
  /**
   * 分账标签：资源绑定的标签
   */
  Tag?: Array<BillTag>
  /**
   * 项目ID
   */
  ProjectId?: number
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName?: string
  /**
   * 费用归集类型：费用来源类型，分摊、归集、未分配
0 - 分摊
1 - 归集
-1 - 未分配
   */
  AllocationType?: number
  /**
   * <p>组件原价，单位为元</p><p>组件原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如客户享受一口价/合同价则默认不展示，退费类场景也默认不展示），指定价模式</p>
   */
  TotalCost?: string
  /**
   * 预留实例抵扣时长：本产品或服务使用预留实例抵扣的使用时长
   */
  RiTimeSpan?: string
  /**
   * <p>预留实例抵扣原价，单位为元</p><p>预留实例抵扣原价：本产品或服务使用预留实例抵扣的组件原价金额</p>
   */
  RiCost?: string
  /**
   * <p>优惠后总价，单位为元</p><p>优惠后总价：优惠后总价 =（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率</p>
   */
  RealTotalCost?: string
  /**
   * 现金账户支出(元)：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 代金券支出(元)：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 赠送账户支出(元)：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成账户支出(元)：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 组件名称编码
   */
  ItemCode?: string
  /**
   * 组件名称：用户购买的产品或服务，所包含的具体组件
   */
  ItemCodeName?: string
  /**
   * 组件类型编码
   */
  ComponentCode?: string
  /**
   * 组件类型：用户购买的产品或服务对应的组件大类
   */
  ComponentCodeName?: string
  /**
   * 分拆项 ID：涉及分拆产品的分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemId?: string
  /**
   * 分拆项名称：涉及分拆产品的分拆后的分拆项
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemName?: string
  /**
   * 开始使用时间：产品服务开始使用时间
   */
  FeeBeginTime?: string
  /**
   * 结束使用时间：产品服务结束使用时间
   */
  FeeEndTime?: string
  /**
   * <p>节省计划抵扣原价，单位为元</p><p>节省计划抵扣原价：节省计划抵扣原价 = 节省计划包抵扣面值 / 节省计划抵扣率</p>
   */
  SPCost?: string
  /**
   * 国内国际编码
   */
  RegionType?: string
  /**
   * 国内国际：资源所属区域类型（国内、国际）
   */
  RegionTypeName?: string
  /**
   * 组件刊例价：组件的官网原始单价（如客户享受一口价/合同价则默认不展示）
   */
  SinglePrice?: string
  /**
   * 组件单价：组件的折后单价，组件单价 = 刊例价 * 折扣
   */
  ContractPrice?: string
  /**
   * 组件价格单位：组件价格的单位，单位构成：元/用量单位/时长单位
   */
  SinglePriceUnit?: string
  /**
   * 组件用量：该组件实际结算用量，组件用量=组件原始用量-抵扣用量（含资源包）
   */
  UsedAmount?: string
  /**
   * 组件用量单位：组件用量对应的单位
   */
  UsedAmountUnit?: string
  /**
   * 使用时长：资源使用的时长，组件用量=组件原始使用时长-抵扣时长（含资源包）
   */
  TimeSpan?: string
  /**
   * 时长单位：资源使用时长的单位
   */
  TimeUnit?: string
  /**
   * 备注属性（实例配置）：其他备注信息，如预留实例的预留实例类型和交易类型、CCN 产品的两端地域信息
   */
  ReserveDetail?: string
  /**
   * 原始用量/时长：组件被资源包抵扣前的原始用量
（目前仅实时音视频、弹性微服务、云呼叫中心及专属可用区产品支持该信息外显，其他产品尚在接入中）
   */
  RealTotalMeasure?: string
  /**
   * 抵扣用量/时长（含资源包）：组件被资源包抵扣的用量
（目前仅实时音视频、弹性微服务、云呼叫中心及专属可用区产品支持该信息外显，其他产品尚在接入中）
   */
  DeductedMeasure?: string
  /**
   * 折扣率：本资源享受的折扣率（如客户享受一口价/合同价则默认不展示，退费场景也默认不展示）
   */
  Discount?: string
  /**
   * 混合折扣率：综合各类折扣抵扣信息后的最终折扣率，混合折扣率=优惠后总价/原价
   */
  BlendedDiscount?: string
  /**
   * <p>价格属性：该组件除单价、时长外的其他影响折扣定价的属性信息</p>
   */
  PriceInfo?: Array<string>
  /**
   * 计算规则说明：特殊交易类型计费结算的详细计算说明，如退费及变配
   */
  Formula?: string
  /**
   * 计费规则：各产品详细的计费规则官网说明链接
   */
  FormulaUrl?: string
  /**
   * 配置描述：资源配置规格信息
   */
  ComponentConfig?: string
  /**
   * <p>节省计划抵扣金额</p>
   */
  SPDeduction?: string
  /**
   * 节省计划抵扣率：节省计划可用余额额度范围内，节省计划对于此组件打的折扣率
   */
  SPDeductionRate?: string
  /**
   * <p>关联单据ID</p>
   */
  AssociatedOrder?: string
  /**
   * 当前消费项的优惠对象，例如：官网折扣、用户折扣、活动折扣。
   */
  DiscountObject?: string
  /**
   * 当前消费项的优惠类型，例如：折扣、合同价。
   */
  DiscountType?: string
  /**
   * 对优惠类型的补充描述，例如：商务折扣8折，则优惠类型为“折扣”，优惠内容为“0.8”。
   */
  DiscountContent?: string
  /**
   * 账单月
   */
  BillMonth?: string
}

/**
 * 按标签汇总消费详情
 */
export interface TagSummaryOverviewItem {
  /**
   * 标签值
   */
  TagValue?: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
}

/**
 * DescribeGatherRuleDetail请求参数结构体
 */
export interface DescribeGatherRuleDetailRequest {
  /**
   * <p>所查询归集规则ID</p>
   */
  Id: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 经销账单明细数据对象
 */
export interface DistributionBillDetail {
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
   */
  BusinessCodeName?: string
  /**
   * 子产品名称：用户采购的具体产品细分类型，例如：云服务器 CVM-标准型 S1
   */
  ProductCodeName?: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName?: string
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName?: string
  /**
   * 地域：资源所属地域，如华南地区（广州）
   */
  RegionName?: string
  /**
   * 可用区：资源所属可用区，如广州三区
   */
  ZoneName?: string
  /**
   * 资源 ID：账单中出账对象 ID，不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID
   */
  ResourceId?: string
  /**
   * 资源别名：用户在控制台为资源设置的名称，如果未设置，则默认为空
   */
  ResourceName?: string
  /**
   * 交易类型，如包年包月新购、包年包月续费、按量计费扣费等类型
   */
  ActionTypeName?: string
  /**
   * 订单ID：包年包月计费模式下订购的订单号
   */
  OrderId?: string
  /**
   * 交易ID：结算扣费单号
   */
  BillId?: string
  /**
   * 扣费时间：结算扣费时间
   */
  PayTime?: string
  /**
   * 开始使用时间：产品服务开始使用时间
   */
  FeeBeginTime?: string
  /**
   * 结束使用时间：产品服务结束使用时间
   */
  FeeEndTime?: string
  /**
   * 组件列表
   */
  ComponentSet?: Array<BillDetailComponent>
  /**
   * 使用者UIN：实际使用资源的账号 ID
   */
  OwnerUin?: string
  /**
   * 操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）
   */
  OperateUin?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<BillTagInfo>
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 交易类型编码
   */
  ActionType?: string
  /**
   * 地域ID
   */
  RegionId?: string
  /**
   * 项目ID
   */
  ProjectId?: number
  /**
   * <p>价格属性：该组件除单价、时长外的其他影响折扣定价的属性信息</p>
   */
  PriceInfo?: Array<string>
  /**
   * 关联交易单据ID：和本笔交易关联单据 ID，如，冲销订单，记录原订单、重结订单，退费单记录对应的原购买订单号
   */
  AssociatedOrder?: BillDetailAssociatedOrder
  /**
   * 计算说明：特殊交易类型计费结算的详细计算说明，如退费及变配
   */
  Formula?: string
  /**
   * 计费规则：各产品详细的计费规则官网说明链接
   */
  FormulaUrl?: string
  /**
   * 账单归属月
   */
  BillMonth?: string
  /**
   * 账单归属日
   */
  BillDay?: string
}

/**
 * DescribeAllocationOverview返回参数结构体
 */
export interface DescribeAllocationOverviewResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * <p>分账概览明细</p>
   */
  Detail?: Array<AllocationOverviewDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDosageCosDetailByDate请求参数结构体
 */
export interface DescribeDosageCosDetailByDateRequest {
  /**
   * 查询用量开始时间，格式为yyyy-mm-dd，例如：2020-09-01
   */
  StartDate: string
  /**
   * 查询用量结束时间，格式为yyyy-mm-dd，例如：2020-09-30（与开始时间同月，不支持跨月查询）
   */
  EndDate: string
  /**
   * COS 存储桶名称，可通过Get Service 接口是用来获取请求者名下的所有存储空间列表（Bucket list）https://cloud.tencent.com/document/product/436/8291
   */
  BucketName: string
}

/**
 * DeleteAllocationTag请求参数结构体
 */
export interface DeleteAllocationTagRequest {
  /**
   * 用户分账标签键
   */
  TagKey: Array<string>
}

/**
 * DescribeCostSummaryByTag请求参数结构体
 */
export interface DescribeCostSummaryByTagRequest {
  /**
   * <p>周期开始时间</p><p>参数格式：yyyy-mm-dd hh:ii:ss</p><p>需传入时分秒，目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据（传入的时分秒不参与范围裁剪），例如 BeginTime为2025-12-01 00:00:00，EndTime 为 2025-12-31 23:59:59，查询结果是 2025 年 12 月数据。</p>
   */
  BeginTime: string
  /**
   * <p>周期结束时间</p><p>参数格式：yyyy-mm-dd hh:ii:ss</p><p>需传入时分秒，目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据（传入的时分秒不参与范围裁剪），例如 BeginTime为2025-12-01 00:00:00，EndTime 为 2025-12-31 23:59:59，查询结果是 2025 年 12 月数据。</p>
   */
  EndTime: string
  /**
   * 分账标签键，用户自定义
   */
  TagKey: string
}

/**
 * DescribeBillSummaryByProduct请求参数结构体
 */
export interface DescribeBillSummaryByProductRequest {
  /**
   * <p>目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  BeginTime: string
  /**
   * <p>目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  EndTime: string
  /**
   * <p>查询账单数据的用户UIN</p>
   */
  PayerUin?: string
  /**
   * <p>款项类别，与L0账单上的汇总类别对应。 此参数自账单3.0（即2021-01）之后开始生效。</p><p>枚举值：</p><ul><li>consume： 消费</li><li>refund： 退款</li><li>adjustment： 调账</li></ul>
   */
  PayType?: string
}

/**
 * 经销账单资源汇总数据对象
 */
export interface BillDistributionResourceSummary {
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
   */
  BusinessCodeName?: string
  /**
   * 子产品名称：用户采购的具体产品细分类型，例如：云服务器 CVM-标准型 S1
   */
  ProductCodeName?: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName?: string
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName?: string
  /**
   * 地域：资源所属地域，如华南地区（广州）
   */
  RegionName?: string
  /**
   * 可用区：资源所属可用区，如广州三区
   */
  ZoneName?: string
  /**
   * 资源 ID：账单中出账对象 ID，不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID
   */
  ResourceId?: string
  /**
   * 资源别名：用户在控制台为资源设置的名称，如果未设置，则默认为空
   */
  ResourceName?: string
  /**
   * 交易类型：如包年包月新购、包年包月续费、按量计费扣费等类型
   */
  ActionTypeName?: string
  /**
   * 订单ID：包年包月计费模式下订购的订单号
   */
  OrderId?: string
  /**
   * 扣费时间：结算扣费时间
   */
  PayTime?: string
  /**
   * 开始使用时间：产品服务开始使用时间
   */
  FeeBeginTime?: string
  /**
   * 结束使用时间：产品服务结束使用时间
   */
  FeeEndTime?: string
  /**
   * 配置描述：该资源下的计费项名称和用量合并展示，仅在资源账单体现
   */
  ConfigDesc?: string
  /**
   * 扩展字段1：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField1?: string
  /**
   * 扩展字段2：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField2?: string
  /**
   * 原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如果客户享受一口价/合同价则默认不展示，退费类场景也默认不展示）
   */
  TotalCost?: string
  /**
   * 折扣率：本资源享受的折扣率（如果客户享受一口价/合同价则默认不展示，退费场景也默认不展示）
   */
  Discount?: string
  /**
   * 优惠类型
   */
  ReduceType?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 扩展字段3：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField3?: string
  /**
   * 扩展字段4：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField4?: string
  /**
   * 扩展字段5：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField5?: string
  /**
   * 标签信息
   */
  Tags?: Array<BillTagInfo>
  /**
   * 使用者UIN：实际使用资源的账号 ID
   */
  OwnerUin?: string
  /**
   * 操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）
   */
  OperateUin?: string
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 地域ID
   */
  RegionId?: number
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。正常的实例展示默认为不展示
   */
  InstanceType?: string
  /**
   * 预留实例抵扣组件原价：本产品或服务使用预留实例抵扣的组件原价金额
   */
  OriginalCostWithRI?: string
  /**
   * 节省计划抵扣金额（已废弃）
   * @deprecated
   */
  SPDeduction?: string
  /**
   * 节省计划抵扣组件原价：节省计划抵扣原价=节省计划包抵扣金额/节省计划抵扣率
   */
  OriginalCostWithSP?: string
  /**
   * 账单归属月
   */
  BillMonth?: string
}

/**
 * 阈值波动预警信息
 */
export interface WaveThresholdForm {
  /**
   * ACTUAL 实际金额，FORECAST 预测金额
注意：此字段可能返回 null，表示取不到有效值。
   */
  WarnType?: string
  /**
   * 波动阈值（大于等于0）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: string
  /**
   * 告警类型：chain 环比，yoy 同比，fix 固定值
（支持类型：日环比 chain day，日同比周维度 chain weekday，日同比月维度 yoy  day，日固定值 fix day，月环比 chain month，月固定值 fix month）
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaType?: string
  /**
   * 告警维度：day 日，month 月，weekday 周
（支持类型：日环比 chain day，日同比周维度 chain weekday，日同比月维度 yoy  day，日固定值 fix day，月环比 chain month，月固定值 fix month）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeriodType?: string
}

/**
 * 产品汇总信息
 */
export interface BusinessSummaryInfo {
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
   */
  BusinessCodeName?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
}

/**
 * DescribeDosageDetailList返回参数结构体
 */
export interface DescribeDosageDetailListResponse {
  /**
   * 用量明细集合
   */
  Record?: Array<DescribeDosageDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationBillDetail请求参数结构体
 */
export interface DescribeAllocationBillDetailRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>排序字段，枚举值如下：<br>RiTimeSpan - 预留实例抵扣时长<br>ExtendPayAmount1 - 预留实例抵扣组件原价<br>RealCost - 折后总价<br>CashPayAmount - 现金金额<br>VoucherPayAmount - 代金券金额<br>IncentivePayAmount - 赠送金金额<br>TransferPayAmount -分成金金额<br>Cost - 组件原价</p>
   */
  Sort?: string
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>使用者UIN，用作筛选</p>
   */
  OwnerUins?: Array<string>
  /**
   * <p>操作者UIN，用作筛选</p>
   */
  OperateUins?: Array<string>
  /**
   * <p>计费模式编码，用作筛选</p>
   */
  PayModes?: Array<string>
  /**
   * <p>交易类型编码，用作筛选</p>
   */
  ActionTypes?: Array<string>
  /**
   * <p>子产品编码，用作筛选</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>地域ID，用作筛选</p>
   */
  RegionIds?: Array<string>
  /**
   * <p>可用区ID，用作筛选</p>
   */
  ZoneIds?: Array<string>
  /**
   * <p>实例类型编码，用作筛选</p>
   */
  InstanceTypes?: Array<string>
  /**
   * <p>标签，用作筛选</p>
   */
  Tag?: Array<string>
  /**
   * <p>组件类型编码，用作筛选</p>
   */
  ComponentCodes?: Array<string>
  /**
   * <p>组件名称编码，用作筛选</p>
   */
  ItemCodes?: Array<string>
  /**
   * <p>模糊搜索：支持标签、资源id、资源别名</p>
   */
  SearchKey?: string
  /**
   * <p>项目ID，用作筛选</p>
   */
  ProjectIds?: Array<number | bigint>
}

/**
 * DescribeBillList请求参数结构体
 */
export interface DescribeBillListRequest {
  /**
   * 查询范围的起始时间（包含）时间格式 yyyy-MM-dd HH:mm:ss 开始时间和结束时间差值小于等于六个月
   */
  StartTime: string
  /**
   * 查询范围的结束时间（包含）时间格式 yyyy-MM-dd HH:mm:ss ，开始时间和结束时间差值小于等于六个月
   */
  EndTime: string
  /**
   * 翻页偏移量，初始值为0
   */
  Offset: number
  /**
   * 每页的限制数量
   */
  Limit: number
  /**
   * 交易类型： all所有交易类型，recharge充值，return退款，unblock解冻，agentin资金转入，advanced垫付，cash提现，deduct扣费，block冻结，agentout资金转出，repay垫付回款，repayment还款(仅国际信用账户)，adj_refund调增(仅国际信用账户)，adj_deduct调减(仅国际信用账户)
   */
  PayType?: Array<string>
  /**
   * 扣费模式，
当所选的交易类型为扣费deduct时： 
all所有扣费类型;trade预付费支付;hour_h按量小时结;hour_d按量日结;hour_m按量月结;decompensate调账扣费;other第三方扣费;panshi 线下项目扣费;offline 线下产品扣费;

当所选的交易类型为扣费recharge时： 
online 在线充值;bank-enterprice 银企直联;offline 线下充值;transfer 分成充值

当所选的交易类型为扣费cash时： 
online 线上提现;offline 线下提现;panshi 赠送金清零

当所选的交易类型为扣费advanced时： 
advanced 垫付充值

当所选的交易类型为扣费repay时： 
panshi 垫付回款

当所选的交易类型为扣费block时： 
other 第三方冻结;hour 按量冻结;month按月冻结

当所选的交易类型为扣费return时： 
compensate 调账补偿;trade 预付费退款

当所选的交易类型为扣费unblock时：
other 第三方解冻;hour 按量解冻;month 按月解冻
   */
  SubPayType?: Array<string>
  /**
   * 是否返回0元交易金额的交易项，取值：0-不返回，1-返回。不传该参数则不返回
   */
  WithZeroAmount?: number
}

/**
 * DescribeAllocationTrendByMonth请求参数结构体
 */
export interface DescribeAllocationTrendByMonthRequest {
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month: string
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey: string
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCode?: string
}

/**
 * 分账单元id和名称
 */
export interface AllocationUnit {
  /**
   * 分账单元ID
   */
  NodeId?: number
  /**
   * 分账规则名称
   */
  TreeNodeUniqKeyName?: string
}

/**
 * 分摊比例表达式
 */
export interface AllocationRationExpression {
  /**
   * 公摊规则所属分账单元ID
   */
  NodeId: number
  /**
   * 分账单元所占公摊比例，按占比分摊传0
   */
  Ratio: number
}

/**
 * DescribeVoucherUsageDetails返回参数结构体
 */
export interface DescribeVoucherUsageDetailsResponse {
  /**
   * 券总数
   */
  TotalCount?: number
  /**
   * 总已用金额（微分）
   */
  TotalUsedAmount?: number
  /**
   * 代金券使用记录细节
   */
  UsageRecords?: Array<UsageRecords>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消耗汇总详情
 */
export interface ConsumptionSummaryTotal {
  /**
   * <p>折后总价，单位：元</p>
   */
  RealTotalCost?: string
}

/**
 * 预算管理自定义费用范围参数
 */
export interface BudgetConditionsForm {
  /**
   * <p>产品</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Business?: Array<string>
  /**
   * <p>计费模式</p><p>枚举值：</p><ul><li>prePay： 包年包月</li><li>postPay： 按量计费</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PayMode?: Array<string>
  /**
   * <p>子产品</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductCodes?: Array<string>
  /**
   * <p>组件编码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComponentCodes?: Array<string>
  /**
   * <p>地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneIds?: Array<string>
  /**
   * <p>可用区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionIds?: Array<string>
  /**
   * <p>项目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIds?: Array<string>
  /**
   * <p>交易类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActionTypes?: Array<string>
  /**
   * <p>消耗类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumptionTypes?: Array<string>
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<TagsForm>
  /**
   * <p>末级分账单元</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PayerUins?: Array<string>
  /**
   * <p>主用户Uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUins?: Array<string>
  /**
   * <p>末级分账单元唯一键</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TreeNodeUniqKeys?: Array<string>
}

/**
 * DescribeAccountBalance返回参数结构体
 */
export interface DescribeAccountBalanceResponse {
  /**
   * <p>接口做过变更,为兼容老接口,本字段与RealBalance相同,为当前真实可用余额,单位 分</p>
   */
  Balance?: number
  /**
   * <p>查询的用户Uin</p>
   */
  Uin?: number
  /**
   * <p>当前真实可用余额,单位 分。RealBalance=CashAccountBalance+IncomeIntoAccountBalance+PresentAccountBalance-FreezeAmount-OweAmount</p><p>单位：分</p>
   */
  RealBalance?: number
  /**
   * <p>现金账户余额,单位 分</p>
   */
  CashAccountBalance?: number
  /**
   * <p>收益转入账户余额,单位 分</p>
   */
  IncomeIntoAccountBalance?: number
  /**
   * <p>赠送账户余额,单位 分</p>
   */
  PresentAccountBalance?: number
  /**
   * <p>冻结金额,单位 分</p>
   */
  FreezeAmount?: number
  /**
   * <p>欠费金额,单位 分</p>
   */
  OweAmount?: number
  /**
   * <p>是否允许欠费消费</p>
   * @deprecated
   */
  IsAllowArrears?: boolean
  /**
   * <p>是否限制信用额度</p>
   * @deprecated
   */
  IsCreditLimited?: boolean
  /**
   * <p>信用额度,单位 分</p>
   */
  CreditAmount?: number
  /**
   * <p>可用信用额度,单位 分。CreditBalance=CashAccountBalance+IncomeIntoAccountBalance+PresentAccountBalance+CreditAmount-OweAmount</p><p>单位：分</p>
   */
  CreditBalance?: number
  /**
   * <p>真实可用信用额度,单位 分。RealCreditBalance=CreditBalance-FreezeAmount</p><p>单位：分</p>
   */
  RealCreditBalance?: number
  /**
   * <p>临时额度，单位 分</p>
   */
  TempCredit?: number
  /**
   * <p>临时额度详情</p>
   */
  TempAmountInfoList?: Array<UinTempAmountModel>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGatherResource返回参数结构体
 */
export interface DescribeGatherResourceResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>资源归集汇总</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GatherResourceSummary?: Array<GatherResourceSummary>
  /**
   * <p>数据更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdateTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationSummaryByResource请求参数结构体
 */
export interface DescribeAllocationSummaryByResourceRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>统计周期，枚举值如下<br>month - 月<br>day - 日</p>
   */
  PeriodType?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>排序字段，枚举值如下：<br>RiTimeSpan - 预留实例抵扣时长<br>ExtendPayAmount1 - 预留实例抵扣组件原价<br>RealCost - 折后总价<br>CashPayAmount - 现金金额<br>VoucherPayAmount - 代金券金额<br>IncentivePayAmount - 赠送金金额<br>TransferPayAmount -分成金金额<br>Cost - 组件原价</p>
   */
  Sort?: string
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>日期，用作筛选</p>
   */
  BillDates?: Array<string>
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>使用者UIN，用作筛选</p>
   */
  OwnerUins?: Array<string>
  /**
   * <p>操作者UIN，用作筛选</p>
   */
  OperateUins?: Array<string>
  /**
   * <p>计费模式编码，用作筛选</p>
   */
  PayModes?: Array<string>
  /**
   * <p>交易类型编码，用作筛选</p>
   */
  ActionTypes?: Array<string>
  /**
   * <p>子产品编码，用作筛选</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>地域ID，用作筛选。可通过 DescribeAllocationBillConditions 接口返回的 Region 地域筛选列表获取，或在控制台地域列表查看</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/104185">DescribeAllocationBillConditions</a></p>
   */
  RegionIds?: Array<string>
  /**
   * <p>可用区ID，用作筛选。可通过 DescribeAllocationBillConditions 接口返回的 Zone 可用区筛选列表获取，或在控制台可用区列表查看</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/104185">DescribeAllocationBillConditions</a></p>
   */
  ZoneIds?: Array<string>
  /**
   * <p>实例类型编码，用作筛选</p>
   */
  InstanceTypes?: Array<string>
  /**
   * <p>标签，用作筛选</p>
   */
  Tag?: Array<string>
  /**
   * <p>模糊搜索：支持标签、资源id、资源别名</p>
   */
  SearchKey?: string
  /**
   * <p>项目ID，用作筛选</p>
   */
  ProjectIds?: Array<number | bigint>
  /**
   * <p>费用归集类型，枚举值如下：<br>0 - 分摊<br>1 - 归集<br>-1 -  未分配</p>
   */
  AllocationType?: Array<number | bigint>
}

/**
 * DescribeCostDetail返回参数结构体
 */
export interface DescribeCostDetailResponse {
  /**
   * <p>消耗明细</p>
   */
  DetailSet?: Array<CostDetail>
  /**
   * <p>记录数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 由时间和值组成的数据结构
 */
export interface DetailPoint {
  /**
   * 时间
   */
  Time?: string
  /**
   * 值
   */
  Value?: string
}

/**
 * DescribeAllocationMonthOverview返回参数结构体
 */
export interface DescribeAllocationMonthOverviewResponse {
  /**
   * <p>分账账单月概览详情</p>
   */
  Detail?: Array<AllocationOverviewNode>
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationSummaryByItem返回参数结构体
 */
export interface DescribeAllocationSummaryByItemResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * <p>分账账单按组件汇总明细</p>
   */
  Detail?: Array<AllocationSummaryByItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预算修改记录信息分页数据
 */
export interface DataForBudgetOperationLogPage {
  /**
   * 分页
   */
  Pages?: number
  /**
   * 分页大小
   */
  Size?: number
  /**
   * 总量
   */
  Total?: number
  /**
   * 查询数据列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Records?: Array<BudgetOperationLogEntity>
  /**
   * 当前页
   */
  Current?: number
}

/**
 * DescribeDosageDetailByDate请求参数结构体
 */
export interface DescribeDosageDetailByDateRequest {
  /**
   * 查询账单开始日期，如 2019-01-01
   */
  StartDate: string
  /**
   * 查询账单结束日期，如 2019-01-01， 时间跨度不超过7天
   */
  EndDate: string
  /**
   * 互动直播：
10194   互动直播-核心机房           :
10195   互动直播-边缘机房

cdn业务：
102383：CDN静态加速流量(国内)
102384：CDN静态加速带宽(国内)
102385：CDN静态加速流量(海外)
102386：CDN静态加速带宽(海外)

100967：弹性公网IP-按流量计费
101065：公网负载均衡-按流量计费

视频直播
10226 视频直播流量(国内)
10227 视频直播带宽(国内)
100763 视频直播流量(海外)
100762 视频直播宽带(海外)

仅支持以上产品
   */
  ProductCode: string
  /**
   * 查询域名 例如 www.qq.com
非CDN业务查询时传入空字符串，返回的值为空
   */
  Domain: string
  /**
   * 1、如果为空，则返回EIP或CLB所有实例的明细；
2、如果传入实例名，则返回该实例明细
   */
  InstanceID?: string
  /**
   * 支付者的账号 ID（账号 ID 是用户在腾讯云的唯一账号标识），默认查询本账号账单，如集团管理账号需查询成员账号自付的账单，该字段需入参成员账号UIN
   */
  PayerUin?: string
}

/**
 * 使用记录
 */
export interface UsageRecords {
  /**
   * 使用金额（微分）
   */
  UsedAmount?: number
  /**
   * 使用时间
   */
  UsedTime?: string
  /**
   * 使用记录细节
   */
  UsageDetails?: Array<UsageDetails>
  /**
   * 付费模式
   */
  PayMode?: string
  /**
   * 查询的券id
   */
  VoucherId?: string
  /**
   * 交易场景：（adjust：调账、common：正常交易场景）
   */
  PayScene?: string
  /**
   * 唯一id,对应交易:预付费的dealName,调账/后付费的outTradeNo
   */
  SeqId?: string
}

/**
 * ModifyBudget返回参数结构体
 */
export interface ModifyBudgetResponse {
  /**
   * 更新预算返回信息
   */
  Data?: BudgetInfoApiResponse
  /**
   * <p>更新预算结果信息提示</p><p>成功时返回 update success</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 返回码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGatherResource请求参数结构体
 */
export interface DescribeGatherResourceRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKey?: string
  /**
   * <p>资源目录类别，枚举值如下：<br>all - 全部<br>none - 未归集</p><p>枚举值：</p><ul><li>all： 全部</li><li>none： 未归集</li><li>allocation： 已公摊资源</li><li>gather： 已归集资源</li></ul>
   */
  GatherType?: string
  /**
   * <p>排序字段，枚举值如下：<br>realCost  - 折后总价<br>cashPayAmount - 现金金额<br>voucherPayAmount - 代金券金额<br>incentivePayAmount  - 赠送金金额<br>transferPayAmount -分成金金额</p>
   */
  Sort?: string
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>子产品编码，用作筛选</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>组件名称编码，用作筛选</p>
   */
  ItemCodes?: Array<string>
  /**
   * <p>地域ID，用作筛选</p>
   */
  RegionIds?: Array<number | bigint>
  /**
   * <p>实例类型编码，用作筛选</p>
   */
  InstanceTypes?: Array<string>
  /**
   * <p>计费模式编码，用作筛选</p>
   */
  PayModes?: Array<string>
  /**
   * <p>操作者UIN，用作筛选</p>
   */
  OperateUins?: Array<string>
  /**
   * <p>使用者UIN，用作筛选</p>
   */
  OwnerUins?: Array<string>
  /**
   * <p>模糊搜索：支持标签、资源id、资源别名</p>
   */
  SearchKey?: string
  /**
   * <p>标签，用作筛选</p>
   */
  Tag?: Array<string>
  /**
   * <p>项目ID，用作筛选</p>
   */
  ProjectIds?: Array<string>
  /**
   * <p>交易类型编码，用作筛选</p>
   */
  ActionTypes?: Array<string>
}

/**
 * DescribeCostSummaryByProject返回参数结构体
 */
export interface DescribeCostSummaryByProjectResponse {
  /**
   * 数据是否准备好，0未准备好，1准备好
   */
  Ready?: number
  /**
   * 消耗详情
   */
  Total?: ConsumptionSummaryTotal
  /**
   * 消耗按业务汇总详情
   */
  Data?: Array<ConsumptionProjectSummaryDataItem>
  /**
   * 记录数量，NeedRecordNum为0时返回null
   */
  RecordNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 成本分析项目返回复杂类型
 */
export interface AnalyseProjectDetail {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
}

/**
 * DescribeOrgMemberAccountBalanceData
 */
export interface DescribeOrgMemberAccountBalanceData {
  /**
   * <p>成员账号Uin</p>
   */
  MemberUin?: string
  /**
   * <p>成员名称</p>
   */
  MemberName?: string
  /**
   * <p>是否为信用账户</p>
   */
  IsCreditAccount?: boolean
  /**
   * <p>当前真实可用余额</p><p>单位：分</p>
   */
  RealBalance?: number
  /**
   * <p>现金账户余额</p><p>单位：分</p>
   */
  CashAccountBalance?: number
  /**
   * <p>信用额度</p><p>单位：分</p><p>信用额度 = 基础信用额度 + 临时信用额度</p>
   */
  CreditAmount?: number
  /**
   * <p>临时信用额度</p><p>单位：分</p>
   */
  TempCredit?: number
  /**
   * <p>基础信用额度</p><p>单位：分</p>
   */
  BasicCreditAmount?: number
  /**
   * <p>欠费金额</p><p>单位：分</p>
   */
  OweAmount?: number
}

/**
 * DescribeBillSummaryByTag返回参数结构体
 */
export interface DescribeBillSummaryByTagResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>各标签值花费分布详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryOverview?: Array<TagSummaryOverviewItem>
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryTotal?: SummaryTotal
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAllocationRule返回参数结构体
 */
export interface ModifyAllocationRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 账单多维度汇总消费详情
 */
export interface SummaryDetail {
  /**
   * 账单维度编码
   */
  GroupKey?: string
  /**
   * 账单维度值
   */
  GroupValue?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 产品汇总信息
   */
  Business?: Array<BusinessSummaryInfo>
}

/**
 * DescribeAllocationUnitDetail返回参数结构体
 */
export interface DescribeAllocationUnitDetailResponse {
  /**
   * <p>分账单元ID</p>
   */
  Id?: number
  /**
   * <p>分账单元所属UIN</p>
   */
  Uin?: string
  /**
   * <p>分账单元名称</p>
   */
  Name?: string
  /**
   * <p>分账单元父节点ID</p>
   */
  ParentId?: number
  /**
   * <p>源组织名称</p>
   */
  SourceName?: string
  /**
   * <p>源组织ID</p>
   */
  SourceId?: string
  /**
   * <p>备注说明</p>
   */
  Remark?: string
  /**
   * <p>分账单元标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * <p>若分账单元设置归集规则，返回归集规则ID，若无分账规则，则不返回</p>
   */
  RuleId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationSummaryByBusiness返回参数结构体
 */
export interface DescribeAllocationSummaryByBusinessResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * <p>分账账单按产品汇总明细</p>
   */
  Detail?: Array<AllocationSummaryByBusiness>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationSummaryByItem请求参数结构体
 */
export interface DescribeAllocationSummaryByItemRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>统计周期，枚举值如下<br>month - 月<br>day - 日</p>
   */
  PeriodType?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>排序字段，枚举值如下：<br>RiTimeSpan - 预留实例抵扣时长<br>ExtendPayAmount1 - 预留实例抵扣组件原价<br>RealCost - 折后总价<br>CashPayAmount - 现金金额<br>VoucherPayAmount - 代金券金额<br>IncentivePayAmount - 赠送金金额<br>TransferPayAmount -分成金金额<br>Cost - 组件原价</p>
   */
  Sort?: string
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>日期，用作筛选</p>
   */
  BillDates?: Array<string>
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>使用者UIN，用作筛选</p>
   */
  OwnerUins?: Array<string>
  /**
   * <p>操作者UIN，用作筛选</p>
   */
  OperateUins?: Array<string>
  /**
   * <p>计费模式编码，用作筛选</p>
   */
  PayModes?: Array<string>
  /**
   * <p>交易类型编码，用作筛选</p>
   */
  ActionTypes?: Array<string>
  /**
   * <p>子产品编码，用作筛选</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>地域ID，用作筛选。可通过 DescribeAllocationBillConditions 接口返回的 Region 地域筛选列表获取，或在控制台地域列表查看</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/104185">DescribeAllocationBillConditions</a></p>
   */
  RegionIds?: Array<string>
  /**
   * <p>可用区ID，用作筛选。可通过 DescribeAllocationBillConditions 接口返回的 Zone 可用区筛选列表获取，或在控制台可用区列表查看</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/104185">DescribeAllocationBillConditions</a></p>
   */
  ZoneIds?: Array<string>
  /**
   * <p>实例类型编码，用作筛选</p>
   */
  InstanceTypes?: Array<string>
  /**
   * <p>标签，用作筛选</p>
   */
  Tag?: Array<string>
  /**
   * <p>组件类型编码，用作筛选</p>
   */
  ComponentCodes?: Array<string>
  /**
   * <p>组件名称编码，用作筛选</p>
   */
  ItemCodes?: Array<string>
  /**
   * <p>模糊搜索：支持标签、资源id、资源别名</p>
   */
  SearchKey?: string
  /**
   * <p>项目ID，用作筛选</p>
   */
  ProjectIds?: Array<number | bigint>
  /**
   * <p>费用归集类型，枚举值如下：<br>0 - 分摊<br>1 - 归集<br>-1 - 未分配</p>
   */
  AllocationType?: Array<number | bigint>
}

/**
 * DescribeBillSummaryByTag请求参数结构体
 */
export interface DescribeBillSummaryByTagRequest {
  /**
   * <p>目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  BeginTime: string
  /**
   * <p>目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  EndTime: string
  /**
   * <p>分账标签键，用户自定义</p>
   */
  TagKey: string
  /**
   * <p>查询账单数据的用户UIN</p>
   */
  PayerUin?: string
  /**
   * <p>分账标签值</p>
   */
  TagValue?: string
}

/**
 * 成本分析数据复杂类型
 */
export interface AnalyseDetail {
  /**
   * 时间
   */
  Name?: string
  /**
   * 金额
   */
  Total?: string
  /**
   * 日期明细金额
   */
  TimeDetail?: Array<AnalyseTimeDetail>
}

/**
 * 日期筛选列表
 */
export interface BillDays {
  /**
   * 日期：结算日期
   */
  BillDay: string
}

/**
 * 资源实例信息
 */
export interface RenewInstance {
  /**
   * 实例ID
   */
  InstanceId?: string
  /**
   * 产品编码
   */
  ProductCode?: string
  /**
   * 子产品编码
   */
  SubProductCode?: string
  /**
   * 地域编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionCode?: string
  /**
   * 实例状态：
NORMAL 正常，
ISOLATED 已隔离
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 续费标识：
NOTIFY_AND_MANUAL_RENEW 手动续费，
NOTIFY_AND_AUTO_RENEW 自动续费，
DISABLE_NOTIFY_AND_MANUAL_RENEW 到期不续
注意：此字段可能返回 null，表示取不到有效值。
   */
  RenewFlag?: string
  /**
   * 实例到期时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * 实例别名：用户在控制台为实例设置的名称，如果未设置，则默认为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceName?: string
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductName?: string
  /**
   * 项目名称：实例归属的项目，用户在控制台给实例自主分配项目，未分配则是默认项目
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 自动续费周期长度
注意：此字段可能返回 null，表示取不到有效值。
   */
  RenewPeriod?: number
  /**
   * 自动续费周期单位：y 年，m 月
注意：此字段可能返回 null，表示取不到有效值。
   */
  RenewPeriodUnit?: string
}

/**
 * DescribeAllocationRuleSummary返回参数结构体
 */
export interface DescribeAllocationRuleSummaryResponse {
  /**
   * <p>公摊规则表达式</p>
   */
  RuleList?: Array<AllocationRuleOverview>
  /**
   * <p>规则总数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 成本分析金额返回数据模型
 */
export interface AnalyseAmountDetail {
  /**
   * 费用类型
   */
  Key?: string
  /**
   * 是否展示
   */
  Display?: number
}

/**
 * DescribeBillSummaryByProject请求参数结构体
 */
export interface DescribeBillSummaryByProjectRequest {
  /**
   * 目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  BeginTime: string
  /**
   * 目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  EndTime: string
  /**
   * 查询账单数据的用户UIN
   */
  PayerUin?: string
}

/**
 * CreateGatherRule请求参数结构体
 */
export interface CreateGatherRuleRequest {
  /**
   * <p>规则所属分账单元ID</p>
   */
  Id: number
  /**
   * <p>归集规则详情</p>
   */
  RuleList: GatherRuleSummary
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DescribeBillResourceSummaryForOrganization请求参数结构体
 */
export interface DescribeBillResourceSummaryForOrganizationRequest {
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，依次类推</p>
   */
  Offset: number
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>月份，格式为yyyy-mm。不能早于开通账单2.0的月份</p>
   */
  Month: string
  /**
   * <p>周期类型，byUsedTime按计费周期/byPayTime按扣费周期。需要与费用中心该月份账单的周期保持一致。您可前往<a href="https://console.cloud.tencent.com/expense/bill/overview">账单概览</a>页面顶部查看确认您的账单统计周期类型。</p>
   * @deprecated
   */
  PeriodType?: string
  /**
   * <p>是否需要访问列表的总记录数，用于前端分页<br>1-表示需要， 0-表示不需要</p>
   */
  NeedRecordNum?: number
  /**
   * <p>查询交易类型（请使用交易类型名称入参），入参示例枚举如下：<br>包年包月新购<br>包年包月续费<br>包年包月配置变更<br>包年包月退款<br>按量计费扣费<br>线下项目扣费<br>线下产品扣费<br>调账扣费<br>调账补偿<br>按量计费小时结<br>按量计费日结<br>按量计费月结<br>竞价实例小时结<br>线下项目调账补偿<br>线下产品调账补偿<br>优惠扣费<br>优惠补偿<br>按量计费迁入资源<br>按量计费迁出资源<br>包年包月迁入资源<br>包年包月迁出资源<br>预付费用<br>小时费用<br>预留实例退款<br>按量计费冲正<br>包年包月转按量<br>保底扣款<br>节省计划小时费用</p>
   */
  ActionType?: string
  /**
   * <p>查询指定资源信息</p>
   */
  ResourceId?: string
  /**
   * <p>付费模式 prePay/postPay</p>
   */
  PayMode?: string
  /**
   * <p>产品名称代码<br>备注：如需获取当月使用过的BusinessCode，请调用API：<a href="https://cloud.tencent.com/document/product/555/35761">获取产品汇总费用分布</a></p>
   */
  BusinessCode?: string
  /**
   * <p>分账标签键，用户自定义（支持2021-01以后账单查询）</p>
   */
  TagKey?: string
  /**
   * <p>分账标签值，该参数为空表示该标签键下未设置标签值的记录<br>（支持2021-01以后账单查询）</p>
   */
  TagValue?: string
}

/**
 * DescribeDosageDetailByDate返回参数结构体
 */
export interface DescribeDosageDetailByDateResponse {
  /**
   * 计量单位
   */
  Unit?: string
  /**
   * 用量数组
   */
  DetailSets?: Array<DetailSet>
  /**
   * 错误码
   */
  RetCode?: number
  /**
   * 错误信息
   */
  RetMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBudgetRemindRecordList请求参数结构体
 */
export interface DescribeBudgetRemindRecordListRequest {
  /**
   * 页码，整型
   */
  PageNo: number
  /**
   * 每页数目，整型
   */
  PageSize: number
  /**
   * 预算基础信息关联id
   */
  BudgetId: string
}

/**
 * DescribeCostSummaryByRegion请求参数结构体
 */
export interface DescribeCostSummaryByRegionRequest {
  /**
   * 目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  BeginTime: string
  /**
   * 目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  EndTime: string
  /**
   * 每次获取数据量，最大值为100
   */
  Limit: number
  /**
   * 偏移量,默认从0开始
   */
  Offset: number
  /**
   * 查询账单数据的用户UIN
   */
  PayerUin?: string
  /**
   * 是否需要返回记录数量，0不需要，1需要，默认不需要
   */
  NeedRecordNum?: number
}

/**
 * SetRenewal请求参数结构体
 */
export interface SetRenewalRequest {
  /**
   * 产品编码。
   */
  ProductCode: string
  /**
   * 地域编码。
   */
  RegionCode: string
  /**
   * 实例ID，仅支持指定一个。
   */
  InstanceId: string
  /**
   * 续费标识。枚举值如下：
NOTIFY_AND_MANUAL_RENEW：手动续费
NOTIFY_AND_AUTO_RENEW：自动续费
DISABLE_NOTIFY_AND_MANUAL_RENEW：到期不续
   */
  RenewFlag: string
  /**
   * 自动续费周期长度，不填写时默认按产品侧设置的默认值
如果是月，支持：1-11
如果是年，支持：1-5
实际按产品侧支持的范围为主
   */
  RenewPeriod?: string
  /**
   * 自动续费周期单位，不填写时默认按产品侧设置的默认值
y 年，m 月
实际按产品侧支持的范围为主
   */
  RenewPeriodUnit?: string
}

/**
 * 消耗费用趋势
 */
export interface ConsumptionSummaryTrend {
  /**
   * 趋势类型，upward上升/downward下降/none无
   */
  Type?: string
  /**
   * <p>环比变化率，单位：%（百分比），取绝对值并保留两位小数</p><p>趋势值，Type为none时该字段值为null</p>
   */
  Value?: string
}

/**
 * DescribeBillDownloadUrl请求参数结构体
 */
export interface DescribeBillDownloadUrlRequest {
  /**
   * <p>账单类型，枚举值<br>billOverview=L0-PDF账单<br>billSummary=L1-汇总账单<br>billResource=L2-资源账单<br>billDetail=L3-明细账单<br>billPack=账单包</p>
   */
  FileType: string
  /**
   * <p>月份，格式为yyyy-mm，不能早于2021-01  示例值：2026-11</p>
   */
  Month: string
  /**
   * <p>下载的账号 ID列表，默认查询本账号账单，如集团管理账号需下载成员账号自付的账单，该字段需入参成员账号UIN</p>
   */
  ChildUin?: Array<string>
}

/**
 * DescribeAllocationOverview请求参数结构体
 */
export interface DescribeAllocationOverviewRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>统计周期，枚举值如下<br>month - 月<br>day - 日</p>
   */
  PeriodType?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>排序字段，枚举值如下：<br>GatherCashPayAmount - 归集费用(现金)<br>GatherVoucherPayAmount- 归集费用(优惠券)<br>GatherIncentivePayAmount -  归集费用(赠送金)<br>GatherTransferPayAmount - 归集费用(分成金)<br>AllocateCashPayAmount - 分摊费用(现金)<br>AllocateVoucherPayAmount - 分摊费用(优惠券)<br>AllocateIncentivePayAmount - 分摊费用(赠送金)<br>AllocateTransferPayAmount - 分摊费用(分成金)<br>TotalCashPayAmount - 合计费用(现金)<br>TotalVoucherPayAmount - 合计费用(优惠券)<br>TotalIncentivePayAmount - 合计费用(赠送金)<br>TotalTransferPayAmount - 合计费用(分成金)<br>GatherRealCost - 归集费用(折后总额)<br>AllocateRealCost - 分摊费用(折后总额)<br>RealTotalCost - 合计费用(折后总额)<br>Ratio  - 占比(折后总额)</p>
   */
  Sort?: string
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>日期，用作筛选</p>
   */
  BillDates?: Array<string>
}

/**
 * DescribeAllocationSummaryByBusiness请求参数结构体
 */
export interface DescribeAllocationSummaryByBusinessRequest {
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>统计周期，枚举值如下<br>month - 月<br>day - 日</p>
   */
  PeriodType?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>排序类型，枚举值如下：<br>asc - 升序<br>desc - 降序</p>
   */
  SortType?: string
  /**
   * <p>排序字段，枚举值如下：<br>GatherCashPayAmount - 归集费用(现金)<br>GatherVoucherPayAmount- 归集费用(优惠券)<br>GatherIncentivePayAmount - 归集费用(赠送金)<br>GatherTransferPayAmount - 归集费用(分成金)<br>AllocateCashPayAmount - 分摊费用(现金)<br>AllocateVoucherPayAmount - 分摊费用(优惠券)<br>AllocateIncentivePayAmount - 分摊费用(赠送金)<br>AllocateTransferPayAmount - 分摊费用(分成金)<br>TotalCashPayAmount - 合计费用(现金)<br>TotalVoucherPayAmount - 合计费用(优惠券)<br>TotalIncentivePayAmount - 合计费用(赠送金)<br>TotalTransferPayAmount - 合计费用(分成金)<br>GatherRealCost - 归集费用(折后总额)<br>AllocateRealCost - 分摊费用(折后总额)<br>RealTotalCost - 合计费用(折后总额)<br>BusinessCode - 产品代码<br>Ratio - 占比(折后总额)<br>Trend - 环比(折后总额)</p>
   */
  Sort?: string
  /**
   * <p>日期，用作筛选，PeriodType=day时可传</p>
   */
  BillDates?: Array<string>
  /**
   * <p>产品编码，用作筛选</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>模糊搜索条件</p>
   * @deprecated
   */
  SearchKey?: string
}

/**
 * CreateBudget返回参数结构体
 */
export interface CreateBudgetResponse {
  /**
   * 创建预算返回信息
   */
  Data?: BudgetInfoApiResponse
  /**
   * <p>创建预算结果信息提示</p><p>创建成功时返回 create success；创建失败时返回对应错误信息</p>
   */
  Message?: string
  /**
   * 返回码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillSummaryByPayMode请求参数结构体
 */
export interface DescribeBillSummaryByPayModeRequest {
  /**
   * <p>目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  BeginTime: string
  /**
   * <p>目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2026-11，EndTime 为 2026-11，查询结果是 2026 年 11 月数据。格式为yyyy-mm，不能早于2021-01</p>
   */
  EndTime: string
  /**
   * <p>查询账单数据的用户UIN</p>
   */
  PayerUin?: string
}

/**
 * DeleteGatherRule返回参数结构体
 */
export interface DeleteGatherRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationBillConditions请求参数结构体
 */
export interface DescribeAllocationBillConditionsRequest {
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>分账单元唯一标识，用作筛选</p>
   */
  TreeNodeUniqKeys?: Array<string>
  /**
   * <p>日期</p>
   */
  BillDates?: Array<string>
  /**
   * <p>产品编码</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>使用者UIN</p>
   */
  OwnerUins?: Array<string>
  /**
   * <p>操作者UIN</p>
   */
  OperateUins?: Array<string>
  /**
   * <p>计费模式编码</p>
   */
  PayModes?: Array<string>
  /**
   * <p>交易类型编码</p>
   */
  ActionTypes?: Array<string>
  /**
   * <p>子产品编码</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>地域ID</p>
   */
  RegionIds?: Array<string>
  /**
   * <p>可用区ID</p>
   */
  ZoneIds?: Array<string>
  /**
   * <p>实例类型编码</p>
   */
  InstanceTypes?: Array<string>
  /**
   * <p>标签</p>
   */
  Tag?: Array<string>
  /**
   * <p>组件类型编码</p>
   */
  ComponentCodes?: Array<string>
  /**
   * <p>组件名称编码</p>
   */
  ItemCodes?: Array<string>
  /**
   * <p>模糊搜索条件</p>
   */
  SearchKey?: string
  /**
   * <p>项目id</p>
   */
  ProjectIds?: Array<number | bigint>
  /**
   * <p>费用归集类型</p><p>枚举值：</p><ul><li>0： 分摊</li><li>1： 归集</li><li>-1： 未分配</li></ul>
   */
  AllocationType?: Array<number | bigint>
}

/**
 * 适用商品信息
 */
export interface ApplicableProducts {
  /**
   * 适用商品名称，值为“全产品通用”或商品名称组成的string，以","分割。
   */
  GoodsName?: string
  /**
   * postPay后付费/prePay预付费/riPay预留实例/空字符串或者"*"表示全部模式。如GoodsName为多个商品名以","分割组成的string，而PayMode为"*"，表示每一件商品的模式都为"*"。
   */
  PayMode?: string
}

/**
 * 分账账单按资源汇总明细
 */
export interface AllocationSummaryByResource {
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元名称
   */
  TreeNodeUniqKeyName?: string
  /**
   * 日期：结算日期
   */
  BillDate?: string
  /**
   * 支付者 UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识
   */
  PayerUin?: string
  /**
   * 使用者 UIN：实际使用资源的账号 ID
   */
  OwnerUin?: string
  /**
   * 操作者 UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的ID或者角色 ID）
   */
  OperateUin?: string
  /**
   * 计费模式编码
   */
  PayMode?: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName?: string
  /**
   * 交易类型编码
   */
  ActionType?: string
  /**
   * 交易类型：明细交易类型
   */
  ActionTypeName?: string
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称：用户所采购的各类云产品
   */
  BusinessCodeName?: string
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 子产品名称：用户采购的具体产品细分类型
   */
  ProductCodeName?: string
  /**
   * 地域ID
   */
  RegionId?: number
  /**
   * 地域名称：资源所属地域
   */
  RegionName?: string
  /**
   * 可用区ID
   */
  ZoneId?: number
  /**
   * 可用区：资源所属可用区
   */
  ZoneName?: string
  /**
   * 实例类型编码
   */
  InstanceType?: string
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。常规实例默认展示“-”
   */
  InstanceTypeName?: string
  /**
   * 资源ID：不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID； 若该产品被分拆，则展示产品分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名
   */
  ResourceId?: string
  /**
   * 实例名称：用户在控制台为资源设置的名称，如未设置默认为空；若该产品被分拆，则展示分拆产品分拆后的分拆项资源别名
   */
  ResourceName?: string
  /**
   * 分账标签：资源绑定的标签
   */
  Tag?: Array<BillTag>
  /**
   * 项目ID
   */
  ProjectId?: number
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName?: string
  /**
   * 费用归集类型：费用来源类型，分摊、归集、未分配
0 - 分摊 
1 - 归集 
-1 -  未分配
   */
  AllocationType?: number
  /**
   * <p>组件原价，单位为元</p><p>组件原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如客户享受一口价/合同价则默认不展示，退费类场景也默认不展示），指定价模式</p>
   */
  TotalCost?: string
  /**
   * 预留实例抵扣时长：本产品或服务使用预留实例抵扣的使用时长
   */
  RiTimeSpan?: string
  /**
   * <p>预留实例抵扣原价，单位为元</p><p>预留实例抵扣原价：本产品或服务使用预留实例抵扣的组件原价金额</p>
   */
  RiCost?: string
  /**
   * <p>优惠后总价，单位为元</p><p>优惠后总价：优惠后总价 =（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率</p>
   */
  RealTotalCost?: string
  /**
   * 现金账户支出(元)：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 代金券支出(元)：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 赠送账户支出(元)：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成账户支出(元)：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 分拆项 ID：涉及分拆产品的分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemId?: string
  /**
   * 分拆项名称：涉及分拆产品的分拆后的分拆项
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemName?: string
  /**
   * 开始使用时间：产品服务开始使用时间
   */
  FeeBeginTime?: string
  /**
   * 结束使用时间：产品服务结束使用时间
   */
  FeeEndTime?: string
  /**
   * <p>节省计划抵扣原价，单位为元</p><p>节省计划抵扣原价：节省计划抵扣原价 = 节省计划包抵扣面值 / 节省计划抵扣率</p>
   */
  SPCost?: string
  /**
   * 国内国际编码
   */
  RegionType?: string
  /**
   * 国内国际：资源所属区域类型（国内、国际）
   */
  RegionTypeName?: string
  /**
   * 配置描述：对应资源下各组件名称及用量（如组件为用量累加型计费则为合计用量）
   */
  ComponentConfig?: string
  /**
   * <p>节省计划抵扣金额</p>
   */
  SPDeduction?: string
  /**
   * 账单月
   */
  BillMonth?: string
}

/**
 * DescribeAllocationRuleDetail请求参数结构体
 */
export interface DescribeAllocationRuleDetailRequest {
  /**
   * <p>所查询公摊规则ID</p>
   */
  RuleId: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 分账账单月概览详情
 */
export interface AllocationOverviewNode {
  /**
   * 分账单元ID
   */
  Id?: number
  /**
   * 分账单元名称
   */
  Name?: string
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元包含规则标志
0 - 不存在规则
1 - 同时存在归集规则和公摊规则
2 - 仅存在归集规则
3 - 仅存在公摊规则
   */
  Symbol?: number
  /**
   * 子单元月概览详情
   */
  Children?: Array<AllocationOverviewNode>
  /**
   * 分账账单月概览金额明细
   */
  Detail?: AllocationMonthOverviewDetail
}

/**
 * 付费模式过滤条件
 */
export interface ConditionPayMode {
  /**
   * 付费模式
   */
  PayMode?: string
  /**
   * 付费模式名称
   */
  PayModeName?: string
}

/**
 * 分账条件子产品筛选
 */
export interface BillProductLink {
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 子产品名称
   */
  ProductCodeName?: string
  /**
   * 组件名称
   */
  Children?: Array<BillItem>
}

/**
 * 当前归属单元信息
 */
export interface AllocationTreeNode {
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元名称
   */
  TreeNodeUniqKeyName?: string
}

/**
 * 归集规则列表
 */
export interface GatherRuleSummary {
  /**
   * 分账规则表达式
   */
  RuleDetail: AllocationRuleExpression
}

/**
 * PayDeals返回参数结构体
 */
export interface PayDealsResponse {
  /**
   * 此次操作支付成功的子订单号数组
   */
  OrderIds?: Array<string>
  /**
   * 此次操作支付成功的资源Id数组
   */
  ResourceIds?: Array<string>
  /**
   * 此次操作支付成功的大订单号数组
   */
  BigDealIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCostSummaryByProject请求参数结构体
 */
export interface DescribeCostSummaryByProjectRequest {
  /**
   * 目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  BeginTime: string
  /**
   * 目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。
   */
  EndTime: string
  /**
   * 每次获取数据量，最大值为100
   */
  Limit: number
  /**
   * 偏移量,默认从0开始
   */
  Offset: number
  /**
   * 查询账单数据的用户UIN
   */
  PayerUin?: string
  /**
   * 是否需要返回记录数量，0不需要，1需要，默认不需要
   */
  NeedRecordNum?: number
}

/**
 * ModifyAllocationUnit请求参数结构体
 */
export interface ModifyAllocationUnitRequest {
  /**
   * <p>所修改分账单元ID</p>
   */
  Id: number
  /**
   * <p>修改后分账单元名称</p>
   */
  Name?: string
  /**
   * <p>修改后分账单元源组织名称</p>
   */
  SourceName?: string
  /**
   * <p>修改后分账单元源组织ID</p>
   */
  SourceId?: string
  /**
   * <p>分账单元备注说明</p>
   */
  Remark?: string
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 明细账单关联单据信息
 */
export interface BillDetailAssociatedOrder {
  /**
   * 新购订单
   */
  PrepayPurchase?: string
  /**
   * 续费订单
   */
  PrepayRenew?: string
  /**
   * 升配订单
   */
  PrepayModifyUp?: string
  /**
   * 冲销订单
   */
  ReverseOrder?: string
  /**
   * 优惠调整后订单
   */
  NewOrder?: string
  /**
   * 优惠调整前订单
   */
  Original?: string
}

/**
 * 账单明细数据对象
 */
export interface BillDetail {
  /**
   * <p>产品名称：用户所采购的各类云产品，例如：云服务器 CVM</p>
   */
  BusinessCodeName?: string
  /**
   * <p>子产品名称：用户采购的具体产品细分类型，例如：云服务器 CVM-标准型 S1</p>
   */
  ProductCodeName?: string
  /**
   * <p>计费模式：资源的计费模式，区分为包年包月和按量计费</p>
   */
  PayModeName?: string
  /**
   * <p>项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目</p>
   */
  ProjectName?: string
  /**
   * <p>地域：资源所属地域，如华南地区（广州）</p>
   */
  RegionName?: string
  /**
   * <p>可用区：资源所属可用区，如广州三区</p>
   */
  ZoneName?: string
  /**
   * <p>资源 ID：账单中出账对象 ID，不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源别名：用户在控制台为资源设置的名称，如果未设置，则默认为空</p>
   */
  ResourceName?: string
  /**
   * <p>交易类型，如包年包月新购、包年包月续费、按量计费扣费等类型</p>
   */
  ActionTypeName?: string
  /**
   * <p>订单ID：包年包月计费模式下对应子订单号。后付费计费模式下账单费用不存在订单概念，可忽略此参数。</p>
   */
  OrderId?: string
  /**
   * <p>交易ID：结算扣费单号</p>
   */
  BillId?: string
  /**
   * <p>扣费时间：结算扣费时间</p>
   */
  PayTime?: string
  /**
   * <p>开始使用时间：产品服务开始使用时间</p>
   */
  FeeBeginTime?: string
  /**
   * <p>结束使用时间：产品服务结束使用时间</p>
   */
  FeeEndTime?: string
  /**
   * <p>组件列表</p>
   */
  ComponentSet?: Array<BillDetailComponent>
  /**
   * <p>支付者UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识</p>
   */
  PayerUin?: string
  /**
   * <p>使用者UIN：实际使用资源的账号 ID</p>
   */
  OwnerUin?: string
  /**
   * <p>操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）</p>
   */
  OperateUin?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<BillTagInfo>
  /**
   * <p>产品编码</p>
   */
  BusinessCode?: string
  /**
   * <p>子产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>交易类型编码</p>
   */
  ActionType?: string
  /**
   * <p>地域ID</p>
   */
  RegionId?: string
  /**
   * <p>项目ID</p>
   */
  ProjectId?: number
  /**
   * <p>价格属性：该组件除单价、时长外的其他影响折扣定价的属性信息</p>
   */
  PriceInfo?: Array<string>
  /**
   * <p>关联交易单据ID：和本笔交易关联单据 ID，如，冲销订单，记录原订单、重结订单，退费单记录对应的原购买订单号</p>
   */
  AssociatedOrder?: BillDetailAssociatedOrder
  /**
   * <p>计算说明：特殊交易类型计费结算的详细计算说明，如退费及变配</p>
   */
  Formula?: string
  /**
   * <p>计费规则：各产品详细的计费规则官网说明链接</p>
   */
  FormulaUrl?: string
  /**
   * <p>账单归属日</p>
   */
  BillDay?: string
  /**
   * <p>账单归属月</p>
   */
  BillMonth?: string
  /**
   * <p>账单记录ID</p>
   */
  Id?: string
  /**
   * <p>国内国际编码</p>
   */
  RegionType?: string
  /**
   * <p>国内国际：资源所属区域类型（国内、国际）</p>
   */
  RegionTypeName?: string
  /**
   * <p>备注属性（实例配置）：其他备注信息，如预留实例的预留实例类型和交易类型、CCN 产品的两端地域信息</p>
   */
  ReserveDetail?: string
  /**
   * <p>优惠对象</p>
   */
  DiscountObject?: string
  /**
   * <p>优惠类型</p>
   */
  DiscountType?: string
  /**
   * <p>优惠内容</p>
   */
  DiscountContent?: string
  /**
   * <p>资源扩展信息：体现资源维度的扩展信息，与L2账单的扩展字段信息保持一致。</p>
   */
  ExtendField?: string
}

/**
 * DescribeBillDetail返回参数结构体
 */
export interface DescribeBillDetailResponse {
  /**
   * 详情列表
   */
  DetailSet?: Array<BillDetail>
  /**
   * 总记录数，24小时缓存一次，可能比实际总记录数少
   */
  Total?: number
  /**
   * 本次请求的上下文信息，可用于下一次请求的请求参数中，加快查询速度
   */
  Context?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订单数据对象
 */
export interface Deal {
  /**
   * 订单号
   */
  OrderId?: string
  /**
   * 订单的状态 1：未支付 2：已支付3：发货中 4：已发货 5：发货失败 6：已退款 7：已关单 8：订单过期 9：订单已失效 10：产品已失效 11：代付拒绝 12：支付中
   */
  Status?: number
  /**
   * 支付者
   */
  Payer?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 创建人
   */
  Creator?: string
  /**
   * 实际支付金额（分）
   */
  RealTotalCost?: number
  /**
   * 代金券抵扣金额（分）
   */
  VoucherDecline?: number
  /**
   * 项目ID
   */
  ProjectId?: number
  /**
   * 产品分类ID
   */
  GoodsCategoryId?: number
  /**
   * 产品详情
   */
  ProductInfo?: Array<ProductInfo>
  /**
   * 时长
   */
  TimeSpan?: number
  /**
   * 时间单位
   */
  TimeUnit?: string
  /**
   * 货币单位
   */
  Currency?: string
  /**
   * 折扣率
   */
  Policy?: number
  /**
   * 单价（分）
   */
  Price?: number
  /**
   * 原价（分）
   */
  TotalCost?: number
  /**
   * 产品编码
   */
  ProductCode?: string
  /**
   * 子产品编码
   */
  SubProductCode?: string
  /**
   * 大订单号
   */
  BigDealId?: string
  /**
   * 退费公式
   */
  Formula?: string
  /**
   * 退费涉及订单信息
   */
  RefReturnDeals?: string
  /**
   * 付费模式：prePay 预付费 postPay后付费 riPay预留实例
   */
  PayMode?: string
  /**
   * 交易类型
modifyNetworkMode 调整带宽模式
modifyNetworkSize 调整带宽大小
refund 退款
downgrade 降配
upgrade 升配
renew 续费
purchase 购买
preMoveOut 包年包月迁出资源
preMoveIn 包年包月迁入资源
preToPost 预付费转后付费
postMoveOut 按量计费迁出资源
postMoveIn 按量计费迁入资源
   */
  Action?: string
  /**
   * 产品编码中文名称
   */
  ProductName?: string
  /**
   * 子产品编码中文名称
   */
  SubProductName?: string
  /**
   * 订单对应的资源id, 查询参数Limit超过200，将返回null
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: Array<string>
  /**
   * 订单对应的可用区Id
   */
  ZoneCode?: string
}

/**
 * 按项目汇总消费详情
 */
export interface ProjectSummaryOverviewItem {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio: string
  /**
   * 优惠后总价
   */
  RealTotalCost: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount: string
  /**
   * 账单月份，格式2019-08
   */
  BillMonth: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost: string
}

/**
 * DescribeDealsByCond返回参数结构体
 */
export interface DescribeDealsByCondResponse {
  /**
   * <p>订单列表</p>
   */
  Deals?: Array<Deal>
  /**
   * <p>订单总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 可用区筛选列表
 */
export interface BillZoneId {
  /**
   * 可用区ID
   */
  ZoneId: number
  /**
   * 可用区：资源所属可用区
   */
  ZoneName: string
}

/**
 * 地域筛选列表
 */
export interface BillRegion {
  /**
   * 地域ID
   */
  RegionId: number
  /**
   * 地域名称：资源所属地域
   */
  RegionName: string
}

/**
 * DescribeBillSummaryByProject返回参数结构体
 */
export interface DescribeBillSummaryByProjectResponse {
  /**
   * 数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）
   */
  Ready?: number
  /**
   * 各项目花费分布详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryOverview?: Array<ProjectSummaryOverviewItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillAdjustInfo请求参数结构体
 */
export interface DescribeBillAdjustInfoRequest {
  /**
   * <p>格式：yyyy-MM<br>账单月份，month和timeFrom&amp;timeTo必传一个，如果有传timeFrom&amp;timeTo则month字段无效</p>
   */
  Month?: string
  /**
   * <p>格式：yyyy-MM-dd<br>开始时间，month和timeFrom&amp;timeTo必传一个，如果有该字段则month字段无效。timeFrom和timeTo必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据</p>
   */
  TimeFrom?: string
  /**
   * <p>格式：yyyy-MM-dd<br>截止时间，month和timeFrom&amp;timeTo必传一个，如果有该字段则month字段无效。timeFrom和timeTo必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据</p>
   */
  TimeTo?: string
  /**
   * <p>支付者的账号 ID（账号 ID 是用户在腾讯云的唯一账号标识），默认查询本账号账单，如集团管理账号需查询成员账号自付的账单，该字段需入参成员账号UIN</p>
   */
  PayerUin?: string
}

/**
 * DeleteAllocationRule返回参数结构体
 */
export interface DeleteAllocationRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签信息
 */
export interface TagDataInfo {
  /**
   * 分账标签键
   */
  TagKey?: string
  /**
   * 标签类型，0普通标签，1分账标签
   */
  Status?: number
  /**
   * 设置分账标签时间，普通标签不返回
   */
  UpdateTime?: string
}

/**
 * DescribeRenewInstances请求参数结构体
 */
export interface DescribeRenewInstancesRequest {
  /**
   * 每页的最大实例条数。 取值范围：1~100。
   */
  MaxResults: number
  /**
   * 查询返回结果下一页的令牌。首次调用 API 不需要NextToken。
   */
  NextToken?: string
  /**
   * 获取实例的排序方向。枚举值如下：
false=正序（默认）
true=倒序
   */
  Reverse?: boolean
  /**
   * 续费标识。多个值用英文逗号分隔。枚举值如下：
NOTIFY_AND_MANUAL_RENEW：手动续费
NOTIFY_AND_AUTO_RENEW：自动续费
DISABLE_NOTIFY_AND_MANUAL_RENEW：到期不续
   */
  RenewFlagList?: Array<string>
  /**
   * 实例ID。多个ID用英文逗号分隔，最多不超过100个。
   */
  InstanceIdList?: Array<string>
  /**
   * 到期时间段起，格式为yyyy-MM-dd HH:mm:ss。
   */
  ExpireTimeStart?: string
  /**
   * 到期时间段止，格式为yyyy-MM-dd HH:mm:ss。
   */
  ExpireTimeEnd?: string
}

/**
 * PayDeals请求参数结构体
 */
export interface PayDealsRequest {
  /**
   * 需要支付的一个或者多个子订单号，与BigDealIds字段两者必须且仅传一个参数
   */
  OrderIds?: Array<string>
  /**
   * 是否自动使用代金券,1:是,0否,默认0
   */
  AutoVoucher?: number
  /**
   * 代金券ID列表,目前仅支持指定一张代金券
   */
  VoucherIds?: Array<string>
  /**
   * 需要支付的一个或者多个大订单号，与OrderIds字段两者必须且仅传一个参数
   */
  BigDealIds?: Array<string>
  /**
   * 0非代理，1代理商代付，3集团代理，4代理商为代客下产品级代付单，默认0
   */
  AgentPay?: number
  /**
   * 推荐者，用于返利
   */
  CpsUin?: string
}

/**
 * 总数
 */
export interface SummaryTotal {
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
}

/**
 * DescribeOrgMemberAccountBalance请求参数结构体
 */
export interface DescribeOrgMemberAccountBalanceRequest {
  /**
   * <p>页码</p><p>默认值：1</p><p>取值范围≥1</p>
   */
  PageNumber?: number
  /**
   * <p>单页大小</p><p>取值范围：[1, 10]</p><p>默认值：10</p>
   */
  PageSize?: number
  /**
   * <p>成员uin列表</p><p>入参限制：元素必须为纯数字字符串，并且元素个数不能大于10</p><p>为空时返回当前组织内所有成员的账户余额信息，不为空时返回指定成员的账户余额信息</p>
   */
  MemberUins?: Array<string>
}

/**
 * 按产品汇总总费用
 */
export interface BusinessSummaryTotal {
  /**
   * 优惠后总价

   */
  RealTotalCost: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost: string
}

/**
 * DescribeAllocationBillConditions返回参数结构体
 */
export interface DescribeAllocationBillConditionsResponse {
  /**
   * <p>产品筛选列表</p>
   */
  Business?: Array<BillBusiness>
  /**
   * <p>子产品筛选列表</p>
   */
  Product?: Array<BillProduct>
  /**
   * <p>组件名称筛选列表</p>
   */
  Item?: Array<BillItem>
  /**
   * <p>地域筛选列表</p>
   */
  Region?: Array<BillRegion>
  /**
   * <p>实例类型筛选列表</p>
   */
  InstanceType?: Array<BillInstanceType>
  /**
   * <p>计费模式筛选列表</p>
   */
  PayMode?: Array<BillPayMode>
  /**
   * <p>项目筛选列表</p>
   */
  Project?: Array<BillProject>
  /**
   * <p>标签筛选列表</p>
   */
  Tag?: Array<BillTag>
  /**
   * <p>使用者 UIN 筛选列表</p>
   */
  OwnerUin?: Array<BillOwnerUin>
  /**
   * <p>操作者 UIN 筛选列表</p>
   */
  OperateUin?: Array<BillOperateUin>
  /**
   * <p>日期筛选列表</p>
   */
  BillDay?: Array<BillDays>
  /**
   * <p>交易类型筛选列表</p>
   */
  ActionType?: Array<BillActionType>
  /**
   * <p>组件类型筛选列表</p>
   */
  Component?: Array<BillComponent>
  /**
   * <p>可用区筛选列表</p>
   */
  Zone?: Array<BillZoneId>
  /**
   * <p>分账单元筛选列表</p>
   */
  AllocationTreeNode?: Array<AllocationTreeNode>
  /**
   * <p>分账标签键</p>
   */
  TagKey?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消耗组件明细
 */
export interface CostComponentSet {
  /**
   * <p>组件类型名称</p>
   */
  ComponentCodeName?: string
  /**
   * <p>组件名称</p>
   */
  ItemCodeName?: string
  /**
   * <p>刊例价</p>
   */
  SinglePrice?: string
  /**
   * <p>刊例价单位</p>
   */
  PriceUnit?: string
  /**
   * <p>用量</p>
   */
  UsedAmount?: string
  /**
   * <p>用量单位</p>
   */
  UsedAmountUnit?: string
  /**
   * <p>原价，单位：元</p>
   */
  Cost?: string
  /**
   * <p>折扣</p>
   */
  Discount?: string
  /**
   * <p>折后价，单位：元</p>
   */
  RealCost?: string
  /**
   * <p>代金券支付金额，单位：元</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>现金支付金额，单位：元</p>
   */
  CashPayAmount?: string
  /**
   * <p>赠送金支付金额，单位：元</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>组件类型code</p>
   */
  ComponentCode?: string
  /**
   * <p>组件名称code</p>
   */
  ItemCode?: string
}

/**
 * RenewInstance返回参数结构体
 */
export interface RenewInstanceResponse {
  /**
   * 订单号列表
   */
  OrderIdList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 成本分析表头数据复杂类型
 */
export interface AnalyseHeaderDetail {
  /**
   * 表头日期
   */
  HeadDetail?: Array<AnalyseHeaderTimeDetail>
  /**
   * 时间
   */
  Name?: string
  /**
   * 总计
   */
  Total?: string
}

/**
 * DescribeAllocationMonthOverview请求参数结构体
 */
export interface DescribeAllocationMonthOverviewRequest {
  /**
   * <p>账单月份，格式为2024-02，不传默认当前月</p>
   */
  Month?: string
}

/**
 * Json对象
 */
export interface JsonObject {
  /**
   * key值
   */
  Key?: string
  /**
   * value值
   */
  Value?: string
}

/**
 * 分账概览明细
 */
export interface AllocationOverviewDetail {
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元名称
   */
  TreeNodeUniqKeyName?: string
  /**
   * 日期：结算日期
   */
  BillDate?: string
  /**
   * 归集费用(现金)：基于归集规则直接归集到分账单元的现金
   */
  GatherCashPayAmount?: string
  /**
   * 归集费用(优惠券)：基于归集规则直接归集到分账单元的资源优惠券
   */
  GatherVoucherPayAmount?: string
  /**
   * 归集费用(赠送金)：基于归集规则直接归集到分账单元的资源赠送金
   */
  GatherIncentivePayAmount?: string
  /**
   * 归集费用(分成金)：基于归集规则直接归集到分账单元的资源分成金
   */
  GatherTransferPayAmount?: string
  /**
   * 分摊费用(现金)：基于分摊规则分摊到分账单元的资源现金
   */
  AllocateCashPayAmount?: string
  /**
   * 分摊费用(优惠券)：基于分摊规则分摊到分账单元的资源优惠券
   */
  AllocateVoucherPayAmount?: string
  /**
   * 分摊费用(赠送金)：基于分摊规则分摊到分账单元的资源赠送金
   */
  AllocateIncentivePayAmount?: string
  /**
   * 分摊费用(分成金)：基于分摊规则分摊到分账单元的资源分成金
   */
  AllocateTransferPayAmount?: string
  /**
   * <p>现金支付总额，单位为元</p><p>合计费用(现金)：分账单元总费用，归集费用(现金) + 分摊费用(现金)</p>
   */
  TotalCashPayAmount?: string
  /**
   * <p>代金券支付总额，单位为元</p><p>合计费用(优惠券)：分账单元总费用，归集费用(优惠券) + 分摊费用(优惠券)</p>
   */
  TotalVoucherPayAmount?: string
  /**
   * 合计费用(赠送金)：分账单元总费用，归集费用(赠送金) + 分摊费用(赠送金)
   */
  TotalIncentivePayAmount?: string
  /**
   * 合计费用(分成金)：分账单元总费用，归集费用(分成金)+分摊费用(分成金)
   */
  TotalTransferPayAmount?: string
  /**
   * <p>归集实际成本，单位为元</p><p>归集费用(折后总额)：基于归集规则直接归集到分账单元的资源优惠后总价</p>
   */
  GatherRealCost?: string
  /**
   * <p>分摊实际成本，单位为元</p><p>分摊费用(折后总额)：基于分摊规则分摊到分账单元的资源优惠后总价</p>
   */
  AllocateRealCost?: string
  /**
   * <p>优惠后总价，单位为元</p><p>合计费用(折后总额)：分账单元总费用，归集费用(折后总额) + 分摊费用(折后总额)</p>
   */
  RealTotalCost?: string
  /**
   * 占比(折后总额)：本分账单元合计费用(折后总额)/合计费用(折后总额)*100%
   */
  Ratio?: string
  /**
   * 环比(折后总额)：[本月分账单元合计费用(折后总额) - 上月分账单元合计费用(折后总额)] / 上月分账单元合计费用(折后总额) * 100%
   */
  Trend?: string
  /**
   * 环比箭头
upward -上升
downward - 下降
none - 平稳
   */
  TrendType?: string
}

/**
 * 成本分析支付方式复杂类型
 */
export interface AnalysePayModeDetail {
  /**
   * <p>计费模式code</p><p>枚举值：</p><ul><li>prePay： 包年包月</li><li>postPay： 按量计费</li></ul>
   */
  PayMode?: string
  /**
   * <p>计费模式Name</p>
   */
  PayModeName?: string
}

/**
 * 资源操作返回详情
 */
export interface OperateRsp {
  /**
   * 实例维度操作失败code码
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code?: number
  /**
   * 资源操作失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
}

/**
 * 分账趋势图详情数据
 */
export interface AllocationBillTrendDetail {
  /**
   * 账单月份
   */
  Month?: string
  /**
   * 账单月份展示名称
   */
  Name?: string
  /**
   * <p>优惠后总价，单位为元</p><p>合计费用(折后总额)：分账单元总费用，归集费用(折后总额) + 分摊费用(折后总额)</p>
   */
  RealTotalCost?: string
}

/**
 * DescribeBillSummary返回参数结构体
 */
export interface DescribeBillSummaryResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>账单多维度汇总消费详情</p>
   */
  SummaryDetail?: Array<SummaryDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预算管理自定义费用范围，tag 参数
 */
export interface TagsForm {
  /**
   * <p>分账标签键</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagKey?: string
  /**
   * <p>分账标签值列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue?: Array<string>
}

/**
 * 成本分析使用者uin复杂类型
 */
export interface AnalyseOwnerUinDetail {
  /**
   * 使用者uin
   */
  OwnerUin?: string
}

/**
 * 账单筛选条件对象
 */
export interface Conditions {
  /**
   * <p>只支持6个月和12个月两个值</p>
   */
  TimeRange?: number
  /**
   * <p>产品名称代码</p>
   */
  BusinessCode?: string
  /**
   * <p>项目ID</p>
   */
  ProjectId?: number
  /**
   * <p>地域ID</p>
   */
  RegionId?: number
  /**
   * <p>付费模式，可选prePay和postPay</p>
   */
  PayMode?: string
  /**
   * <p>资源关键字</p>
   */
  ResourceKeyword?: string
  /**
   * <p>产品名称代码</p>
   */
  BusinessCodes?: Array<string>
  /**
   * <p>子产品名称代码</p>
   */
  ProductCodes?: Array<string>
  /**
   * <p>地域ID</p>
   */
  RegionIds?: Array<number | bigint>
  /**
   * <p>项目ID</p>
   */
  ProjectIds?: Array<number | bigint>
  /**
   * <p>付费模式，可选prePay和postPay</p>
   */
  PayModes?: Array<string>
  /**
   * <p>交易类型</p>
   */
  ActionTypes?: Array<string>
  /**
   * <p>是否隐藏0元流水</p>
   */
  HideFreeCost?: number
  /**
   * <p>排序规则，可选desc和asc</p>
   */
  OrderByCost?: string
  /**
   * <p>交易ID</p>
   */
  BillIds?: Array<string>
  /**
   * <p>组件编码</p>
   */
  ComponentCodes?: Array<string>
  /**
   * <p>文件ID</p>
   */
  FileIds?: Array<string>
  /**
   * <p>文件类型</p>
   */
  FileTypes?: Array<string>
  /**
   * <p>状态</p>
   */
  Status?: Array<number | bigint>
}

/**
 * 成本分析返回值复杂类型
 */
export interface AnalyseTimeDetail {
  /**
   * 日期
   */
  Time?: string
  /**
   * 金额
   */
  Money?: string
}

/**
 * RefundInstance请求参数结构体
 */
export interface RefundInstanceRequest {
  /**
   * ClientToken是一个由客户端生成的唯一的、区分大小写、不超过64个ASCII字符的字符串。例如，ClientToken=123e4567-e89b-12d3-a456-42665544****。
   */
  ClientToken: string
  /**
   * 产品一层code
   */
  ProductCode: string
  /**
   * 产品二层code
   */
  SubProductCode: string
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 地域code
   */
  RegionCode: string
}

/**
 * 使用者 UIN筛选列表
 */
export interface BillOwnerUin {
  /**
   * 使用者 UIN：实际使用资源的账号 ID
   */
  OwnerUin: string
}

/**
 * 当前资源命中公摊规则信息
 */
export interface AllocationRule {
  /**
   * 公摊规则ID
   */
  RuleId?: number
  /**
   * 公摊规则名称
   */
  RuleName?: string
}

/**
 * 按地域汇总消费详情
 */
export interface RegionSummaryOverviewItem {
  /**
   * 地域ID
   */
  RegionId?: string
  /**
   * 地域名称：资源所属地域，例如华南地区（广州）
   */
  RegionName?: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 账单月份，格式2019-08
   */
  BillMonth?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
}

/**
 * 消耗按项目汇总详情
 */
export interface ConsumptionProjectSummaryDataItem {
  /**
   * <p>项目ID</p>
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>折后总价</p>
   */
  RealTotalCost?: string
  /**
   * <p>趋势</p>
   */
  Trend?: ConsumptionSummaryTrend
  /**
   * <p>产品消耗详情</p>
   */
  Business?: Array<ConsumptionBusinessSummaryDataItem>
  /**
   * <p>现金</p>
   */
  CashPayAmount?: string
  /**
   * <p>赠送金</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>代金券</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>分成金</p>
   */
  TransferPayAmount?: string
  /**
   * <p>待分摊金额</p><p>剩余待分摊的折后总金额</p>
   */
  LeftRealTotalCost?: string
}

/**
 * 成本分析地域返回复杂类型
 */
export interface AnalyseRegionDetail {
  /**
   * 地域id
   */
  RegionId?: string
  /**
   * 地域名称
   */
  RegionName?: string
}

/**
 * 商品详细信息
 */
export interface ProductInfo {
  /**
   * 商品详情名称标识
   */
  Name: string
  /**
   * 商品详情
   */
  Value: string
}

/**
 * 记录预算项目相关字段的变更信息
 */
export interface BudgetInfoDiffEntity {
  /**
   * 变更属性
   */
  Property?: string
  /**
   * 变更前内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Before?: string
  /**
   * 变更后内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  After?: string
}

/**
 * DescribeBudgetOperationLog返回参数结构体
 */
export interface DescribeBudgetOperationLogResponse {
  /**
   * 预算修改记录详情
   */
  Data?: DataForBudgetOperationLogPage
  /**
   * 信息提示
   */
  Message?: string
  /**
   * 返回码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分账账单明细
 */
export interface AllocationDetail {
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * <p>分账单元名称</p>
   */
  TreeNodeUniqKeyName?: string
  /**
   * <p>日期：结算日期</p>
   */
  BillDate?: string
  /**
   * <p>支付者 UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识</p>
   */
  PayerUin?: string
  /**
   * <p>使用者 UIN：实际使用资源的账号 ID</p>
   */
  OwnerUin?: string
  /**
   * <p>操作者 UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的ID或者角色 ID）</p>
   */
  OperateUin?: string
  /**
   * <p>产品编码</p>
   */
  BusinessCode?: string
  /**
   * <p>产品名称：用户所采购的各类云产品</p>
   */
  BusinessCodeName?: string
  /**
   * <p>计费模式编码</p>
   */
  PayMode?: string
  /**
   * <p>计费模式：资源的计费模式，区分为包年包月和按量计费</p>
   */
  PayModeName?: string
  /**
   * <p>项目ID</p>
   */
  ProjectId?: number
  /**
   * <p>项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目</p>
   */
  ProjectName?: string
  /**
   * <p>地域ID</p>
   */
  RegionId?: number
  /**
   * <p>地域名称：资源所属地域</p>
   */
  RegionName?: string
  /**
   * <p>可用区ID</p>
   */
  ZoneId?: number
  /**
   * <p>可用区：资源所属可用区</p>
   */
  ZoneName?: string
  /**
   * <p>资源ID：不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID； 若该产品被分拆，则展示产品分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名</p>
   */
  ResourceId?: string
  /**
   * <p>实例名称：用户在控制台为资源设置的名称，如未设置默认为空；若该产品被分拆，则展示分拆产品分拆后的分拆项资源别名</p>
   */
  ResourceName?: string
  /**
   * <p>实例类型编码</p>
   */
  InstanceType?: string
  /**
   * <p>实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。常规实例默认展示“-”</p>
   */
  InstanceTypeName?: string
  /**
   * <p>分拆项 ID：涉及分拆产品的分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemId?: string
  /**
   * <p>分拆项名称：涉及分拆产品的分拆后的分拆项</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemName?: string
  /**
   * <p>子产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>子产品名称：用户采购的具体产品细分类型</p>
   */
  ProductCodeName?: string
  /**
   * <p>交易类型编码</p>
   */
  ActionType?: string
  /**
   * <p>交易类型：明细交易类型</p>
   */
  ActionTypeName?: string
  /**
   * <p>订单 ID：包年包月计费模式下订购的订单号</p>
   */
  OrderId?: string
  /**
   * <p>交易 ID：结算扣费单号</p>
   */
  BillId?: string
  /**
   * <p>扣费时间：结算扣费时间</p>
   */
  PayTime?: string
  /**
   * <p>开始使用时间：产品服务开始使用时间</p>
   */
  FeeBeginTime?: string
  /**
   * <p>结束使用时间：产品服务结束使用时间</p>
   */
  FeeEndTime?: string
  /**
   * <p>组件类型编码</p>
   */
  ComponentCode?: string
  /**
   * <p>组件类型：用户购买的产品或服务对应的组件大类</p>
   */
  ComponentCodeName?: string
  /**
   * <p>组件刊例价：组件的官网原始单价（如客户享受一口价/合同价则默认不展示）</p>
   */
  SinglePrice?: string
  /**
   * <p>组件单价：组件的折后单价，组件单价 = 刊例价 * 折扣</p>
   */
  ContractPrice?: string
  /**
   * <p>组件价格单位：组件价格的单位，单位构成：元/用量单位/时长单位</p>
   */
  SinglePriceUnit?: string
  /**
   * <p>组件用量：该组件实际结算用量，组件用量=组件原始用量-抵扣用量（含资源包）</p>
   */
  UsedAmount?: string
  /**
   * <p>组件用量单位：组件用量对应的单位</p>
   */
  UsedAmountUnit?: string
  /**
   * <p>使用时长：资源使用的时长，组件用量=组件原始使用时长-抵扣时长（含资源包）</p>
   */
  TimeSpan?: string
  /**
   * <p>时长单位：资源使用时长的单位</p>
   */
  TimeUnit?: string
  /**
   * <p>备注属性（实例配置）：其他备注信息，如预留实例的预留实例类型和交易类型、CCN 产品的两端地域信息</p>
   */
  ReserveDetail?: string
  /**
   * <p>分拆项用量/时长占比：分拆项用量（时长）占比，分拆项用量（时长）/ 拆分前合计用量（时长）</p>
   */
  SplitRatio?: string
  /**
   * <p>组件原价，单位为元</p><p>组件原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如客户享受一口价/合同价则默认不展示，退费类场景也默认不展示），指定价模式，单位为元</p>
   */
  TotalCost?: string
  /**
   * <p>预留实例抵扣时长：本产品或服务使用预留实例抵扣的使用时长</p>
   */
  RITimeSpan?: string
  /**
   * <p>预留实例抵扣原价，单位为元</p><p>预留实例抵扣原价：本产品或服务使用预留实例抵扣的组件原价金额，单位为元</p>
   */
  RICost?: string
  /**
   * <p>节省计划抵扣原价，单位为元</p><p>节省计划抵扣原价：节省计划抵扣原价 = 节省计划包抵扣面值 / 节省计划抵扣率，单位为元</p>
   */
  SPCost?: string
  /**
   * <p>折扣率：本资源享受的折扣率（如客户享受一口价/合同价则默认不展示，退费场景也默认不展示）</p>
   */
  Discount?: string
  /**
   * <p>混合折扣率：综合各类折扣抵扣信息后的最终折扣率，混合折扣率=优惠后总价/原价</p>
   */
  BlendedDiscount?: string
  /**
   * <p>优惠后总价，单位为元</p><p>优惠后总价：优惠后总价 =（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率，单位为元</p>
   */
  RealTotalCost?: string
  /**
   * <p>现金账户支出(元)：通过现金账户支付的金额</p>
   */
  CashPayAmount?: string
  /**
   * <p>代金券支出(元)：使用各类优惠券（如代金券、现金券等）支付的金额</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>赠送账户支出(元)：使用赠送金支付的金额</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>分成账户支出(元)：通过分成金账户支付的金额</p>
   */
  TransferPayAmount?: string
  /**
   * <p>分账标签：资源绑定的标签</p>
   */
  Tag?: Array<BillTag>
  /**
   * <p>国内国际编码</p>
   */
  RegionType?: string
  /**
   * <p>国内国际：资源所属区域类型（国内、国际）</p>
   */
  RegionTypeName?: string
  /**
   * <p>组件名称编码</p>
   */
  ItemCode?: string
  /**
   * <p>组件名称：用户购买的产品或服务，所包含的具体组件</p>
   */
  ItemCodeName?: string
  /**
   * <p>关联单据ID：和本笔交易关联单据ID，如退费订单对应的原新购订单等</p>
   */
  AssociatedOrder?: string
  /**
   * <p>价格属性：该组件除单价、时长外的其他影响折扣定价的属性信息</p>
   */
  PriceInfo?: Array<string>
  /**
   * <p>计算规则说明：特殊交易类型计费结算的详细计算说明，如退费及变配</p>
   */
  Formula?: string
  /**
   * <p>计费规则：各产品详细的计费规则官网说明链接</p>
   */
  FormulaUrl?: string
  /**
   * <p>原始用量/时长：组件被资源包抵扣前的原始用量<br>（目前仅实时音视频、弹性微服务、云呼叫中心及专属可用区产品支持该信息外显，其他产品尚在接入中）</p>
   */
  RealTotalMeasure?: string
  /**
   * <p>抵扣用量/时长（含资源包）：组件被资源包抵扣的用量<br>（目前仅实时音视频、弹性微服务、云呼叫中心及专属可用区产品支持该信息外显，其他产品尚在接入中）</p>
   */
  DeductedMeasure?: string
  /**
   * <p>配置描述：资源配置规格信息</p>
   */
  ComponentConfig?: string
  /**
   * <p>费用归集类型：费用来源类型，分摊、归集、未分配<br>0 - 分摊<br>1 - 归集<br>2 - 未分配</p>
   */
  AllocationType?: number
  /**
   * <p>当前消费项的优惠对象，例如：官网折扣、用户折扣、活动折扣。</p>
   */
  DiscountObject?: string
  /**
   * <p>当前消费项的优惠类型，例如：折扣、合同价。</p>
   */
  DiscountType?: string
  /**
   * <p>对优惠类型的补充描述，例如：商务折扣8折，则优惠类型为“折扣”，优惠内容为“0.8”。</p>
   */
  DiscountContent?: string
  /**
   * <p>节省计划抵扣金额，单位为元</p><p>节省计划抵扣金额：本产品或服务使用节省计划包抵扣的面值金额，单位为元</p>
   */
  SPDeduction?: string
  /**
   * <p>节省计划抵扣率</p><p>节省计划抵扣率：节省计划包抵扣面值占节省计划抵扣组件原价的比例</p>
   */
  SPDeductionRate?: string
  /**
   * <p>账单月</p>
   */
  BillMonth?: string
}

/**
 * 代金券相关信息
 */
export interface VoucherInfos {
  /**
   * 代金券拥有者
   */
  OwnerUin?: string
  /**
   * 券状态：待使用：unUsed，已使用： used，已发货：delivered，已作废： cancel，已过期：overdue
   */
  Status?: string
  /**
   * 代金券面额（微分）
   */
  NominalValue?: number
  /**
   * 剩余金额（微分）
   */
  Balance?: number
  /**
   * 代金券id
   */
  VoucherId?: string
  /**
   * postPay后付费/prePay预付费/riPay预留实例/空字符串或者'*'表示全部模式
   */
  PayMode?: string
  /**
   * 付费场景PayMode=postPay时：spotpay-竞价实例,"settle account"-普通后付费PayMode=prePay时：purchase-包年包月新购，renew-包年包月续费（自动续费），modify-包年包月配置变更(变配）PayMode=riPay时：oneOffFee-预留实例预付，hourlyFee-预留实例每小时扣费，*-支持全部付费场景
   */
  PayScene?: string
  /**
   * 有效期生效时间
   */
  BeginTime?: string
  /**
   * 有效期截止时间
   */
  EndTime?: string
  /**
   * 适用商品信息
   */
  ApplicableProducts?: ApplicableProducts
  /**
   * 不适用商品信息
   */
  ExcludedProducts?: Array<ExcludedProducts>
  /**
   * 使用说明/批次备注
   */
  PolicyRemark?: string
  /**
   * 发券时间
   */
  CreateTime?: string
}

/**
 * DescribeAllocationUnitDetail请求参数结构体
 */
export interface DescribeAllocationUnitDetailRequest {
  /**
   * <p>所查询分账单元Id</p>
   */
  Id: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DescribeBillSummaryForOrganization请求参数结构体
 */
export interface DescribeBillSummaryForOrganizationRequest {
  /**
   * <p>账单月份，格式为2023-04</p>
   */
  Month: string
  /**
   * <p>账单维度类型，枚举值如下：business、project、region、payMode、tag</p>
   */
  GroupType: string
  /**
   * <p>标签键，GroupType=tag获取标签维度账单时传</p>
   */
  TagKey?: Array<string>
}

/**
 * 分账账单按产品汇总明细
 */
export interface AllocationSummaryByBusiness {
  /**
   * 分账单元唯一标识
   */
  TreeNodeUniqKey?: string
  /**
   * 分账单元名称
   */
  TreeNodeUniqKeyName?: string
  /**
   * 日期：结算日期
   */
  BillDate?: string
  /**
   * 归集费用(现金)：基于归集规则直接归集到分账单元的现金
   */
  GatherCashPayAmount?: string
  /**
   * 归集费用(优惠券)：基于归集规则直接归集到分账单元的资源优惠券
   */
  GatherVoucherPayAmount?: string
  /**
   * 归集费用(赠送金)：基于归集规则直接归集到分账单元的资源赠送金
   */
  GatherIncentivePayAmount?: string
  /**
   * 归集费用(分成金)：基于归集规则直接归集到分账单元的资源分成金
   */
  GatherTransferPayAmount?: string
  /**
   * 分摊费用(现金)：基于分摊规则分摊到分账单元的资源现金
   */
  AllocateCashPayAmount?: string
  /**
   * 分摊费用(优惠券)：基于分摊规则分摊到分账单元的资源优惠券
   */
  AllocateVoucherPayAmount?: string
  /**
   * 分摊费用(赠送金)：基于分摊规则分摊到分账单元的资源赠送金
   */
  AllocateIncentivePayAmount?: string
  /**
   * 分摊费用(分成金)：基于分摊规则分摊到分账单元的资源分成金
   */
  AllocateTransferPayAmount?: string
  /**
   * 合计费用(现金)：分账单元总费用，归集费用(现金) + 分摊费用(现金)
   */
  TotalCashPayAmount?: string
  /**
   * 合计费用(优惠券)：分账单元总费用，归集费用(优惠券) + 分摊费用(优惠券)
   */
  TotalVoucherPayAmount?: string
  /**
   * 合计费用(赠送金)：分账单元总费用，归集费用(赠送金) + 分摊费用(赠送金)
   */
  TotalIncentivePayAmount?: string
  /**
   * 合计费用(分成金)：分账单元总费用，归集费用(分成金)+分摊费用(分成金)
   */
  TotalTransferPayAmount?: string
  /**
   * 归集费用(折后总额)：基于归集规则直接归集到分账单元的资源优惠后总价
   */
  GatherRealCost?: string
  /**
   * 分摊费用(折后总额)：基于分摊规则分摊到分账单元的资源优惠后总价
   */
  AllocateRealCost?: string
  /**
   * <p>优惠后总价，单位为元</p><p>合计费用(折后总额)：分账单元总费用，归集费用(折后总额) + 分摊费用(折后总额)</p>
   */
  RealTotalCost?: string
  /**
   * 占比(折后总额)：本分账单元合计费用(折后总额)/合计费用(折后总额)*100%
   */
  Ratio?: string
  /**
   * 环比(折后总额)：[本月分账单元合计费用(折后总额) - 上月分账单元合计费用(折后总额)] / 上月分账单元合计费用(折后总额) * 100%
   */
  Trend?: string
  /**
   * 环比箭头
upward -上升
downward - 下降
none - 平稳
   */
  TrendType?: string
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称：用户所采购的各类云产品
   */
  BusinessCodeName?: string
  /**
   * <p>组件原价，单位为元</p><p>组件原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如客户享受一口价/合同价则默认不展示，退费类场景也默认不展示），指定价模式</p>
   */
  TotalCost?: string
  /**
   * <p>预留实例抵扣原价，单位为元</p><p>预留实例抵扣原价：本产品或服务使用预留实例抵扣的组件原价金额</p>
   */
  RICost?: string
  /**
   * <p>节省计划抵扣原价，单位为元</p><p>节省计划抵扣原价：节省计划抵扣原价 = 节省计划包抵扣面值 / 节省计划抵扣率</p>
   */
  SPCost?: string
  /**
   * 现金账户支出(元)：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 代金券支出(元)：使用各类优惠券（如代金券、现金券等）支付的金额

   */
  VoucherPayAmount?: string
  /**
   * 赠送账户支出(元)：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成账户支出(元)：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * <p>分摊后实际总价，单位为元</p><p>优惠后总价：优惠后总价 =（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率</p>
   */
  AllocationRealTotalCost?: string
}

/**
 * CreateInstance请求参数结构体
 */
export interface CreateInstanceRequest {
  /**
   * ClientToken是一个由客户端生成的唯一的、区分大小写、不超过64个ASCII字符的字符串。例如，ClientToken=123e4567-e89b-12d3-a456-42665544****。
   */
  ClientToken: string
  /**
   * 产品一层code
   */
  ProductCode: string
  /**
   * 产品二层code
   */
  SubProductCode: string
  /**
   * 地域code
   */
  RegionCode: string
  /**
   * 可用区code
   */
  ZoneCode: string
  /**
   * 付费类型，取值：  PrePay：预付费
   */
  PayMode: string
  /**
   * 商品详情信息
   */
  Parameter: string
  /**
   * 商品数量，默认取值1
   */
  Quantity?: number
  /**
   * 项目id，默认取0
   */
  ProjectId?: number
  /**
   * 新购时长，取值上限：36，默认取值1
   */
  Period?: number
  /**
   * 新购时长单位，取值：m：按月购买，y：按年购买，默认取值m
   */
  PeriodUnit?: string
  /**
   * 自动续费标识，取值：NOTIFY_AND_MANUAL_RENEW：手动续费，NOTIFY_AND_AUTO_RENEW：自动续费，DISABLE_NOTIFY_AND_MANUAL_RENEW：到期不续，默认取值NOTIFY_AND_MANUAL_RENEW
   */
  RenewFlag?: string
}

/**
 * 分账账单趋势图
 */
export interface AllocationStat {
  /**
   * 费用平均信息
   */
  Average?: AllocationAverageData
}

/**
 * ModifyBudget请求参数结构体
 */
export interface ModifyBudgetRequest {
  /**
   * 预算项目id
   */
  BudgetId: string
  /**
   * 预算名称
   */
  BudgetName: string
  /**
   * DAY 天，MONTH 月度，QUARTER 季度 ，YEAR 年度
   */
  CycleType: string
  /**
   * 有效期起始时间 2025-01-01
   */
  PeriodBegin: string
  /**
   * 有效期结束时间  2025-12-01
   */
  PeriodEnd: string
  /**
   * FIX 固定值，CYCLE 不同值
   */
  PlanType: string
  /**
   * <p>预算值额度，单位：元</p><p>预算计划类型固定预算时设为定值；预算计划类型为CYCLE(计划预算)时传[{&quot;dateDesc&quot;:&quot;2025-07&quot;,&quot;quota&quot;:&quot;1000&quot;},{&quot;dateDesc&quot;:&quot;2025-08&quot;,&quot;quota&quot;:&quot;2000&quot;}]</p>
   */
  BudgetQuota: string
  /**
   * BILL  系统账单，CONSUMPTION  消耗账单
   */
  BillType: string
  /**
   * COST 原价，REAL_COST 实际费用，CASH 现金，INCENTIVE 赠送金，VOUCHER 代金券，TRANSFER 分成金，TAX 税，AMOUNT_BEFORE_TAX 现金支付(税前)
   */
  FeeType: string
  /**
   * 阈值提醒
   */
  WarnJson: Array<BudgetWarn>
  /**
   * 预算备注
   */
  BudgetNote?: string
  /**
   * 预算维度范围条件
   */
  DimensionsRange?: BudgetConditionsForm
  /**
   * 波动提醒
   */
  WaveThresholdJson?: Array<WaveThresholdForm>
}

/**
 * DescribeOrgMemberAccountBalance返回参数结构体
 */
export interface DescribeOrgMemberAccountBalanceResponse {
  /**
   * <p>成员账户余额列表</p>
   */
  Data?: Array<DescribeOrgMemberAccountBalanceData>
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>当前页实际返回数量</p>
   */
  PageSize?: number
  /**
   * <p>当前页码</p>
   */
  PageNumber?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目筛选列表
 */
export interface BillProject {
  /**
   * 项目ID
   */
  ProjectId: number
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName: string
}

/**
 * 按交易类型汇总消费详情
 */
export interface ActionSummaryOverviewItem {
  /**
   * 交易类型编码
   */
  ActionType?: string
  /**
   * 交易类型：如包年包月新购、包年包月续费、按量计费扣费等类型
   */
  ActionTypeName?: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio?: string
  /**
   * <p>优惠后总价，单位：元</p>
   */
  RealTotalCost?: string
  /**
   * <p>现金账户支出：通过现金账户支付的金额，单位：元</p>
   */
  CashPayAmount?: string
  /**
   * <p>赠送账户支出：使用赠送金支付的金额，单位：元</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额，单位：元</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>分成金账户支出：通过分成金账户支付的金额，单位：元</p>
   */
  TransferPayAmount?: string
  /**
   * 账单月份，格式2019-08
   */
  BillMonth?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
}

/**
 * DescribeBillDetailForOrganization请求参数结构体
 */
export interface DescribeBillDetailForOrganizationRequest {
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，依次类推</p>
   */
  Offset: number
  /**
   * <p>数量，最大值为100</p>
   */
  Limit: number
  /**
   * <p>周期类型，byUsedTime按计费周期/byPayTime按扣费周期。需要与费用中心该月份账单的周期保持一致。您可前往<a href="https://console.cloud.tencent.com/expense/bill/overview">账单概览</a>页面顶部查看确认您的账单统计周期类型。</p>
   * @deprecated
   */
  PeriodType?: string
  /**
   * <p>月份，格式为yyyy-mm，Month和BeginTime&amp;EndTime必传一个，如果有传BeginTime&amp;EndTime则Month字段无效。最多可拉取近18个月内的数据。</p>
   */
  Month?: string
  /**
   * <p>周期开始时间，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&amp;EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据。最多可拉取18个月内的数据。</p>
   */
  BeginTime?: string
  /**
   * <p>周期结束时间，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&amp;EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据。最多可拉取近18个月内的数据。</p>
   */
  EndTime?: string
  /**
   * <p>是否需要访问列表的总记录数，用于前端分页<br>1-表示需要， 0-表示不需要</p>
   */
  NeedRecordNum?: number
  /**
   * <p>付费模式 prePay(表示包年包月)/postPay(表示按时按量)</p>
   */
  PayMode?: string
  /**
   * <p>查询指定资源信息</p>
   */
  ResourceId?: string
  /**
   * <p>查询交易类型（请使用交易类型名称入参），入参示例枚举如下：<br>包年包月新购<br>包年包月续费<br>包年包月配置变更<br>包年包月退款<br>按量计费扣费<br>线下项目扣费<br>线下产品扣费<br>调账扣费<br>调账补偿<br>按量计费小时结<br>按量计费日结<br>按量计费月结<br>竞价实例小时结<br>线下项目调账补偿<br>线下产品调账补偿<br>优惠扣费<br>优惠补偿<br>按量计费迁入资源<br>按量计费迁出资源<br>包年包月迁入资源<br>包年包月迁出资源<br>预付费用<br>小时费用<br>预留实例退款<br>按量计费冲正<br>包年包月转按量<br>保底扣款<br>节省计划小时费用</p>
   */
  ActionType?: string
  /**
   * <p>项目ID:资源所属项目ID</p>
   */
  ProjectId?: number
  /**
   * <p>产品名称代码<br>备注：如需获取当月使用过的BusinessCode，请调用API：<a href="https://cloud.tencent.com/document/product/555/35761">获取产品汇总费用分布</a></p>
   */
  BusinessCode?: string
  /**
   * <p>上一次请求返回的上下文信息，翻页查询Month&gt;=2023-05的月份的数据可加快查询速度，数据量10万级别以上的用户建议使用，查询速度可提升2~10倍</p>
   */
  Context?: string
}

/**
 * DescribeVoucherUsageDetails请求参数结构体
 */
export interface DescribeVoucherUsageDetailsRequest {
  /**
   * 一页多少条数据，默认是20条，最大不超过1000
   */
  Limit: number
  /**
   * 第多少页，默认是1
   */
  Offset: number
  /**
   * 代金券id
   */
  VoucherId: string
  /**
   * 操作人，默认就是用户uin
   */
  Operator?: string
}

/**
 * DescribeBillResourceSummary请求参数结构体
 */
export interface DescribeBillResourceSummaryRequest {
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，依次类推</p>
   */
  Offset: number
  /**
   * <p>数量，最大值为1000</p>
   */
  Limit: number
  /**
   * <p>月份，格式为yyyy-mm，不能早于2021-01  示例值：2026-11</p>
   */
  Month: string
  /**
   * <p>周期类型，byUsedTime按计费周期/byPayTime按扣费周期。需要与费用中心该月份账单的周期保持一致。您可前往<a href="https://console.cloud.tencent.com/expense/bill/overview">账单概览</a>页面顶部查看确认您的账单统计周期类型。</p>
   * @deprecated
   */
  PeriodType?: string
  /**
   * <p>是否需要访问列表的总记录数，用于前端分页<br>1-表示需要， 0-表示不需要</p>
   */
  NeedRecordNum?: number
  /**
   * <p>查询交易类型（请使用交易类型名称入参），入参示例枚举如下：<br>包年包月新购<br>包年包月续费<br>包年包月配置变更<br>包年包月退款<br>按量计费扣费<br>线下项目扣费<br>线下产品扣费<br>调账扣费<br>调账补偿<br>按量计费小时结<br>按量计费日结<br>按量计费月结<br>竞价实例小时结<br>线下项目调账补偿<br>线下产品调账补偿<br>优惠扣费<br>优惠补偿<br>按量计费迁入资源<br>按量计费迁出资源<br>包年包月迁入资源<br>包年包月迁出资源<br>预付费用<br>小时费用<br>预留实例退款<br>按量计费冲正<br>包年包月转按量<br>保底扣款<br>节省计划小时费用</p>
   */
  ActionType?: string
  /**
   * <p>查询指定资源信息</p>
   */
  ResourceId?: string
  /**
   * <p>付费模式 prePay/postPay</p>
   */
  PayMode?: string
  /**
   * <p>产品名称代码<br>备注：如需获取当月使用过的BusinessCode，请调用API：<a href="https://cloud.tencent.com/document/product/555/35761">获取产品汇总费用分布</a></p>
   */
  BusinessCode?: string
  /**
   * <p>支付者的账号 ID（账号 ID 是用户在腾讯云的唯一账号标识），默认查询本账号账单，如集团管理账号需查询成员账号自付的账单，该字段需入参成员账号UIN</p>
   */
  PayerUin?: string
  /**
   * <p>分账标签键，用户自定义（支持2021-01以后账单查询）</p>
   */
  TagKey?: string
  /**
   * <p>分账标签值，该参数为空表示该标签键下未设置标签值的记录<br>（支持2021-01以后账单查询）</p>
   */
  TagValue?: string
}

/**
 * DescribeRenewInstances返回参数结构体
 */
export interface DescribeRenewInstancesResponse {
  /**
   * 实例汇总列表。
   */
  InstanceList?: Array<RenewInstance>
  /**
   * 查询返回结果下一页的令牌。
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 账单明细组件对象
 */
export interface BillDetailComponent {
  /**
   * 组件类型：用户购买的产品或服务对应的组件大类，例如：云服务器 CVM 的组件：CPU、内存等
   */
  ComponentCodeName?: string
  /**
   * 组件名称：用户购买的产品或服务，所包含的具体组件
   */
  ItemCodeName?: string
  /**
   * 组件刊例价：组件的官网原始单价（如果客户享受一口价/合同价则默认不展示）
   */
  SinglePrice?: string
  /**
   * 组件指定价（已废弃）
   * @deprecated
   */
  SpecifiedPrice?: string
  /**
   * 组件价格单位：组件价格的单位，单位构成：元/用量单位/时长单位
   */
  PriceUnit?: string
  /**
   * 组件用量：该组件实际结算用量，组件用量 = 组件原始用量 - 抵扣用量（含资源包
   */
  UsedAmount?: string
  /**
   * 组件用量单位：组件用量对应的单位
   */
  UsedAmountUnit?: string
  /**
   * 原始用量/时长：组件被资源包抵扣前的原始用量/时长
   */
  RealTotalMeasure?: string
  /**
   * 抵扣用量/时长（含资源包）：组件被资源包抵扣的用量/时长
   */
  DeductedMeasure?: string
  /**
   * 使用时长：资源使用的时长
   */
  TimeSpan?: string
  /**
   * 时长单位：资源使用时长的单位
   */
  TimeUnitName?: string
  /**
   * 组件原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如果客户享受一口价/合同价则默认不展示，退费类场景也默认不展示）
   */
  Cost?: string
  /**
   * 折扣率：本资源享受的折扣率（如果客户享受一口价/合同价则默认不展示，退费场景也默认不展示）
   */
  Discount?: string
  /**
   * 优惠类型
   */
  ReduceType?: string
  /**
   * 优惠后总价：优惠后总价=（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率
   */
  RealCost?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 组件类型编码
   */
  ItemCode?: string
  /**
   * 组件名称编码
   */
  ComponentCode?: string
  /**
   * 组件单价：组件的折后单价，组件单价 = 刊例价 * 折扣
   */
  ContractPrice?: string
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。正常的实例展示默认为不展示
   */
  InstanceType?: string
  /**
   * 预留实例抵扣的使用时长：本产品或服务使用预留实例抵扣的使用时长
   */
  RiTimeSpan?: string
  /**
   * 预留实例抵扣组件原价：本产品或服务使用预留实例抵扣的组件原价金额
   */
  OriginalCostWithRI?: string
  /**
   * 节省计划抵扣率：节省计划可用余额额度范围内，节省计划对于此组件打的折扣率
   */
  SPDeductionRate?: string
  /**
   * 节省计划抵扣金额（已废弃）
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SPDeduction?: string
  /**
   * 节省计划抵扣组件原价：节省计划抵扣原价=节省计划包抵扣金额/节省计划抵扣率
   */
  OriginalCostWithSP?: string
  /**
   * 混合折扣率：综合各类折扣抵扣信息后的最终折扣率，混合折扣率 = 优惠后总价 / 组件原价
   */
  BlendedDiscount?: string
  /**
   * 配置描述：资源配置规格信息
   */
  ComponentConfig?: Array<BillDetailComponentConfig>
}

/**
 * ModifyAccountWarning请求参数结构体
 */
export interface ModifyAccountWarningRequest {
  /**
   * 余额阈值（单位：国内分、国际美分）
   */
  Threshold: number
  /**
   * 是否开启余额告警 1 开启 0 关闭
   */
  Open: number
}

/**
 * 地域过滤条件
 */
export interface ConditionRegion {
  /**
   * 地域ID
   */
  RegionId?: string
  /**
   * 地域名称
   */
  RegionName?: string
}

/**
 * 分账账单趋势图平均值
 */
export interface AllocationAverageData {
  /**
   * 起始月份
   */
  BeginMonth?: string
  /**
   * 结束月份
   */
  EndMonth?: string
  /**
   * <p>优惠后总价，单位为元</p><p>合计费用(折后总额)平均值</p>
   */
  RealTotalCost?: string
}

/**
 * 消耗按资源汇总过滤条件
 */
export interface ConsumptionResourceSummaryConditionValue {
  /**
   * 产品列表
   */
  Business: Array<ConditionBusiness>
  /**
   * 项目列表
   */
  Project: Array<ConditionProject>
  /**
   * 地域列表
   */
  Region: Array<ConditionRegion>
  /**
   * 付费模式列表
   */
  PayMode: Array<ConditionPayMode>
}

/**
 * DescribeCostSummaryByRegion返回参数结构体
 */
export interface DescribeCostSummaryByRegionResponse {
  /**
   * 数据是否准备好，0未准备好，1准备好
   */
  Ready?: number
  /**
   * 消耗详情
   */
  Total?: ConsumptionSummaryTotal
  /**
   * 消耗按地域汇总详情
   */
  Data?: Array<ConsumptionRegionSummaryDataItem>
  /**
   * 记录数量，NeedRecordNum为0时返回null
   */
  RecordNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCostDetail请求参数结构体
 */
export interface DescribeCostDetailRequest {
  /**
   * <p>数量，最大值为100</p>
   */
  Limit: number
  /**
   * <p>偏移量</p>
   */
  Offset: number
  /**
   * <p>周期开始时间，查询粒度为天级别，需传入时分秒参数，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&amp;EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为同一月份，暂不支持跨月拉取。可拉取的数据是开通消耗账单后，且距今 18 个月内的数据。</p>
   */
  BeginTime?: string
  /**
   * <p>周期结束时间，查询粒度为天级别，需传入时分秒参数，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&amp;EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为同一月份，暂不支持跨月拉取。可拉取的数据是开通消耗账单后，且距今 18 个月内的数据。</p>
   */
  EndTime?: string
  /**
   * <p>是否需要访问列表的总记录数，用于前端分页<br>1-表示需要， 0-表示不需要</p>
   */
  NeedRecordNum?: number
  /**
   * <p>月份，格式为yyyy-mm，Month和BeginTime&amp;EndTime必传一个，如果有传BeginTime&amp;EndTime则Month字段无效。不能早于开通消耗账单的月份，最多可拉取18个月内的数据。</p>
   */
  Month?: string
  /**
   * <p>查询指定产品信息</p>
   */
  ProductCode?: string
  /**
   * <p>付费模式 prePay/postPay</p>
   */
  PayMode?: string
  /**
   * <p>资源ID，用于查询指定资源信息</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/41006">DescribeCostSummaryByResource</a></p><p>可通过 DescribeCostSummaryByResource 接口返回的 Data.ResourceId 获取，或在控制台资源页查看</p>
   */
  ResourceId?: string
  /**
   * <p>产品名称代码</p>
   */
  BusinessCode?: string
  /**
   * <p>项目ID:资源所属项目ID</p>
   */
  ProjectId?: string
  /**
   * <p>地域ID</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/555/41007">DescribeCostSummaryByRegion</a></p><p>可通过 DescribeCostSummaryByRegion 接口返回的 Data.RegionId 获取，或在控制台地域列表查看</p>
   */
  RegionId?: string
}

/**
 * 预算提醒
 */
export interface BudgetSendInfoDto {
  /**
   * <p>通知周期，使用数字表示星期几（1-7），多个用逗号隔开</p><p>枚举值：</p><ul><li>1： 周一</li><li>2： 周二</li><li>3： 周三</li><li>4： 周四</li><li>5： 周五</li><li>6： 周六</li><li>7： 周日</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WeekDays?: Array<number | bigint>
  /**
   * 接收类型。
枚举值:
UIN 默认模式,
USER 用户,
GROUP 用户组。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReceiverType?: string
  /**
   * 发送接收窗口HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 预算配置id（预算名称）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetId?: number
  /**
   * 接收渠道,逗号隔开;
枚举值:
TITLE 标题，
SITE 站内信,
EMAIL 邮件,
SMS 短信,
WECHAT 微信,
VOICE 语音,
QYWX 企业微信;
注意：此字段可能返回 null，表示取不到有效值。
   */
  NoticeWays?: Array<string>
  /**
   * 发送开始窗口HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>预算提醒配置记录 ID（唯一标识）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 用户id,用户组id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReceiverIds?: Array<number | bigint>
}

/**
 * RenewInstance请求参数结构体
 */
export interface RenewInstanceRequest {
  /**
   * ClientToken是一个由客户端生成的唯一的、区分大小写、不超过64个ASCII字符的字符串。例如，ClientToken=123e4567-e89b-12d3-a456-42665544****。
   */
  ClientToken: string
  /**
   * 产品一层code
   */
  ProductCode: string
  /**
   * 产品二层code
   */
  SubProductCode: string
  /**
   * 地域code
   */
  RegionCode: string
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 手动续费时长，取值上限：36，默认取值1
   */
  Period?: number
  /**
   * 手动续费时长单位，取值：m：按月续费，y：按年续费，默认取值m
   */
  PeriodUnit?: string
}

/**
 * DescribeBillSummaryForOrganization返回参数结构体
 */
export interface DescribeBillSummaryForOrganizationResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>账单多维度汇总消费详情</p>
   */
  SummaryDetail?: Array<SummaryDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAccountWarning返回参数结构体
 */
export interface ModifyAccountWarningResponse {
  /**
   * 余额阈值（单位：国内分、国际美分）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: string
  /**
   * 是否开启余额告警 1 开启 0 关闭
注意：此字段可能返回 null，表示取不到有效值。
   */
  Open?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 操作者 UIN筛选列表
 */
export interface BillOperateUin {
  /**
   * 操作者 UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的ID或者角色 ID）
   */
  OperateUin: string
}

/**
 * DescribeTagList请求参数结构体
 */
export interface DescribeTagListRequest {
  /**
   * 数量，最大值为1000
   */
  Limit: number
  /**
   * 分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，依次类推
   */
  Offset: number
  /**
   * 分账标签键，用作模糊搜索
   */
  TagKey?: string
  /**
   * 标签类型，枚举值：0普通标签，1分账标签，用作筛选，不传获取全部标签键
   */
  Status?: number
  /**
   * 排序方式，枚举值：asc排升序，desc排降序
   */
  OrderType?: string
}

/**
 * DescribeBillResourceSummaryForOrganization返回参数结构体
 */
export interface DescribeBillResourceSummaryForOrganizationResponse {
  /**
   * <p>资源汇总列表</p>
   */
  ResourceSummarySet?: Array<BillDistributionResourceSummary>
  /**
   * <p>资源汇总列表总数，入参NeedRecordNum为0时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationTree请求参数结构体
 */
export interface DescribeAllocationTreeRequest {
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * DescribeCostSummaryByResource请求参数结构体
 */
export interface DescribeCostSummaryByResourceRequest {
  /**
   * <p>目前必须和EndTime相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。</p>
   */
  BeginTime: string
  /**
   * <p>目前必须和BeginTime为相同月份，不支持跨月查询，且查询结果是整月数据，例如 BeginTime为2018-09，EndTime 为 2018-09，查询结果是 2018 年 9 月数据。</p>
   */
  EndTime: string
  /**
   * <p>每次获取数据量，最大值为100</p>
   */
  Limit: number
  /**
   * <p>偏移量,默认从0开始</p>
   */
  Offset: number
  /**
   * <p>查询账单数据的用户UIN</p>
   */
  PayerUin?: string
  /**
   * <p>是否需要返回记录数量，0不需要，1需要，默认不需要</p>
   */
  NeedRecordNum?: number
  /**
   * <p>是否需要返回过滤条件，0不需要，1需要，默认不需要</p>
   */
  NeedConditionValue?: number
  /**
   * <p>过滤条件，只支持ResourceKeyword(资源关键字，支持资源id及资源名称模糊查询)，ProjectIds（项目id），RegionIds(地域id)，PayModes(付费模式，可选prePay和postPay)，HideFreeCost（是否隐藏0元流水，可选0和1），OrderByCost（按费用排序规则，可选desc和asc）</p>
   */
  Conditions?: Conditions
  /**
   * <p>分账标签键，用户自定义</p>
   */
  TagKey?: string
  /**
   * <p>分账标签值，该参数为空表示该标签键下未设置标签值的记录</p>
   */
  TagValue?: string
}

/**
 * CreateAllocationTag请求参数结构体
 */
export interface CreateAllocationTagRequest {
  /**
   * <p>用户分账标签键</p>
   */
  TagKey: Array<string>
}

/**
 * 不适用商品信息
 */
export interface ExcludedProducts {
  /**
   * 不适用商品名称
   */
  GoodsName?: string
  /**
   * postPay后付费/prePay预付费/riPay预留实例/空字符串或者"*"表示全部模式。
   */
  PayMode?: string
}

/**
 * 按计费模式汇总消费详情
 */
export interface PayModeSummaryOverviewItem {
  /**
   * 计费模式编码
   */
  PayMode: string
  /**
   * 计费模式：区分为包年包月和按量计费
   */
  PayModeName: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio: string
  /**
   * 优惠后总价
   */
  RealTotalCost: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost: string
  /**
   * 按交易类型汇总消费详情
   */
  Detail: Array<ActionSummaryOverviewItem>
}

/**
 * 产品筛选列表
 */
export interface BillBusiness {
  /**
   * 产品编码

   */
  BusinessCode: string
  /**
   * 产品名称：用户所采购的各类云产品
   */
  BusinessCodeName: string
}

/**
 * 预算历史详情
 */
export interface BudgetRemindRecords {
  /**
   * 预算周期
   */
  DateDesc?: string
  /**
   * 实际费用
   */
  RealCost?: string
  /**
   * 预算值额度
   */
  BudgetQuota?: string
  /**
   * 提醒类型。
枚举值:
BUDGET 预算提醒,
WAVE 波动提醒.
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmType?: string
  /**
   * 消息内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  MessageContent?: string
  /**
   * 发送时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  SendTime?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
}

/**
 * DescribeAllocationRuleDetail返回参数结构体
 */
export interface DescribeAllocationRuleDetailResponse {
  /**
   * <p>公摊规则ID</p>
   */
  Id?: number
  /**
   * <p>公摊规则所属UIN</p>
   */
  Uin?: string
  /**
   * <p>公摊规则名称</p>
   */
  Name?: string
  /**
   * <p>公摊策略类型，枚举值如下：<br>1 - 自定义分摊占比<br>2 - 等比分摊<br>3 - 按占比分摊</p>
   */
  Type?: number
  /**
   * <p>公摊规则表达式</p>
   */
  RuleDetail?: AllocationRuleExpression
  /**
   * <p>公摊比例表达式，Type为1和2时返回</p>
   */
  RatioDetail?: Array<AllocationRationExpression>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SetRenewal返回参数结构体
 */
export interface SetRenewalResponse {
  /**
   * 操作失败时的实例列表。
   */
  InstanceList?: Array<OperateRsp>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 购买商品信息
 */
export interface UsageDetails {
  /**
   * 商品名
   */
  ProductName?: string
  /**
   * 商品细节
   */
  SubProductName?: string
  /**
   * 产品码
   */
  ProductCode?: string
  /**
   * 子产品码
   */
  SubProductCode?: string
  /**
   * 计费项码
   */
  BillingItemCode?: string
  /**
   * 计费细项码
   */
  SubBillingItemCode?: string
  /**
   * 产品英文名
   */
  ProductEnName?: string
  /**
   * 子产品英文名
   */
  SubProductEnName?: string
  /**
   * 结算周期
   */
  CalcUnit?: string
  /**
   * payMode为prepay 且 payScene为common的情况下存在
   */
  Action?: string
}

/**
 * DescribeBillSummaryByPayMode返回参数结构体
 */
export interface DescribeBillSummaryByPayModeResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>各付费模式花费分布详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryOverview?: Array<PayModeSummaryOverviewItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例类型筛选列表
 */
export interface BillInstanceType {
  /**
   * 实例类型编码
   */
  InstanceType: string
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。常规实例默认展示“-”
   */
  InstanceTypeName: string
}

/**
 * 成本分析产品返回复杂类型
 */
export interface AnalyseBusinessDetail {
  /**
   * 产品码code
   */
  BusinessCode?: string
  /**
   * 产品名称
   */
  BusinessCodeName?: string
}

/**
 * 成本分析查询条件
 */
export interface AnalyseConditions {
  /**
   * <p>产品名称代码</p>
   */
  BusinessCodes?: string
  /**
   * <p>子产品名称代码</p>
   */
  ProductCodes?: string
  /**
   * <p>组件类型代码</p>
   */
  ComponentCode?: string
  /**
   * <p>可用区ID:资源所属可用区 ID</p><p>可通过控制台「地域与可用区」页面获取</p>
   */
  ZoneIds?: string
  /**
   * <p>地域 ID:资源所属地域 ID</p><p>可通过查询接口DescribeBillDetail的RegionId字段获取或控制台「地域与可用区」页面获取</p>
   */
  RegionIds?: string
  /**
   * <p>项目ID:资源所属项目ID</p>
   */
  ProjectIds?: string
  /**
   * <p>计费模式 prePay(表示包年包月)/postPay(表示按量计费)</p>
   */
  PayModes?: string
  /**
   * <p>交易类型，查询交易类型（请使用交易类型code入参）</p>
   */
  ActionTypes?: string
  /**
   * <p>分账标签</p>
   */
  Tags?: string
  /**
   * <p>费用类型，查询费用类型（请使用费用类型code入参）入参枚举如下</p><p>枚举值：</p><ul><li>cashPayAmount： 现金</li><li>incentivePayAmount： 赠送金</li><li>voucherPayAmount： 优惠券</li><li>transferPayAmount： 分成金</li></ul>
   */
  FeeType?: string
  /**
   * <p>查询成本分析数据的用户UIN</p>
   */
  PayerUins?: string
  /**
   * <p>使用资源的用户UIN</p>
   */
  OwnerUins?: string
  /**
   * <p>消耗类型，查询消耗类型（请使用消耗类型code入参）</p>
   */
  ConsumptionTypes?: string
}

/**
 * DeleteAllocationTag返回参数结构体
 */
export interface DeleteAllocationTagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预算操作后返回信息
 */
export interface BudgetInfoApiResponse {
  /**
   * 预算项目id
   */
  BudgetId?: string
  /**
   * 更新预算时间
   */
  UpdateTime?: string
}

/**
 * 消耗明细数据类型
 */
export interface CostDetail {
  /**
   * <p>支付者uin</p>
   */
  PayerUin?: string
  /**
   * <p>产品名称</p>
   */
  BusinessCodeName?: string
  /**
   * <p>子产品名称</p>
   */
  ProductCodeName?: string
  /**
   * <p>计费模式名称</p>
   */
  PayModeName?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>区域名称</p>
   */
  RegionName?: string
  /**
   * <p>地区名称</p>
   */
  ZoneName?: string
  /**
   * <p>资源id</p>
   */
  ResourceId?: string
  /**
   * <p>资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>类型名称</p>
   */
  ActionTypeName?: string
  /**
   * <p>订单id</p>
   */
  OrderId?: string
  /**
   * <p>交易id</p>
   */
  BillId?: string
  /**
   * <p>费用开始时间</p>
   */
  FeeBeginTime?: string
  /**
   * <p>费用结束时间</p>
   */
  FeeEndTime?: string
  /**
   * <p>组件明细</p>
   */
  ComponentSet?: Array<CostComponentSet>
  /**
   * <p>子产品名称代码</p>
   */
  ProductCode?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<BillTagInfo>
  /**
   * <p>操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）</p>
   */
  OperateUin?: string
  /**
   * <p>使用者UIN：实际使用资源的账号 ID</p>
   */
  OwnerUin?: string
  /**
   * <p>扣费时间：结算扣费时间</p>
   */
  PayTime?: string
  /**
   * <p>产品名称code</p>
   */
  BusinessCode?: string
}

/**
 * DescribeBudgetOperationLog请求参数结构体
 */
export interface DescribeBudgetOperationLogRequest {
  /**
   * 页码
   */
  PageNo: number
  /**
   * 每页数目
   */
  PageSize: number
  /**
   * 预算项目id
   */
  BudgetId: string
}

/**
 * DescribeBillSummaryByProduct返回参数结构体
 */
export interface DescribeBillSummaryByProductResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>总花费详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryTotal?: BusinessSummaryTotal
  /**
   * <p>各产品花费分布</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryOverview?: Array<BusinessSummaryOverviewItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllocationRuleSummary请求参数结构体
 */
export interface DescribeAllocationRuleSummaryRequest {
  /**
   * <p>每次获取数据量，最大值1000</p>
   */
  Limit: number
  /**
   * <p>分页偏移量</p>
   */
  Offset: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
  /**
   * <p>公摊策略类型，用于筛选。<br>枚举值如下：<br>1 - 自定义分摊占比<br>2 - 等比分摊<br>3 - 按占比分摊</p>
   */
  Type?: number
  /**
   * <p>公摊规则名称或分账单元名称，用于模糊筛选。</p>
   */
  Name?: string
}

/**
 * 临时额度详情
 */
export interface UinTempAmountModel {
  /**
   * <p>用户uin</p>
   */
  Uin?: string
  /**
   * <p>临时额度</p><p>单位：分</p>
   */
  TempAmount?: number
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
}

/**
 * CreateAllocationTag返回参数结构体
 */
export interface CreateAllocationTagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 由域名和使用明细组成的数据结构
 */
export interface DetailSet {
  /**
   * 域名
   */
  Domain?: string
  /**
   * <p>使用数据明细</p>
   */
  DetailPoints?: Array<DetailPoint>
  /**
   * 实例ID
   */
  InstanceID?: string
}

/**
 * DescribeBillDownloadUrl返回参数结构体
 */
export interface DescribeBillDownloadUrlResponse {
  /**
   * <p>账单文件是否准备就绪，0文件生成中，1文件已生成</p>
   */
  Ready?: number
  /**
   * <p>账单文件下载链接，有效时长为一天</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownloadUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消耗按资源汇总详情
 */
export interface ConsumptionResourceSummaryDataItem {
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>折后总价，单位：元</p>
   */
  RealTotalCost?: string
  /**
   * <p>现金花费，单位：元</p>
   */
  CashPayAmount?: string
  /**
   * <p>项目ID</p>
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>地域ID</p>
   */
  RegionId?: string
  /**
   * <p>地域名称</p>
   */
  RegionName?: string
  /**
   * <p>付费模式</p>
   */
  PayMode?: string
  /**
   * <p>付费模式名称</p>
   */
  PayModeName?: string
  /**
   * <p>产品名称代码</p>
   */
  BusinessCode?: string
  /**
   * <p>产品名称</p>
   */
  BusinessCodeName?: string
  /**
   * <p>消耗类型</p>
   */
  ConsumptionTypeName?: string
  /**
   * <p>折前价，单位：元</p>
   */
  RealCost?: string
  /**
   * <p>费用起始时间</p>
   */
  FeeBeginTime?: string
  /**
   * <p>费用结束时间</p>
   */
  FeeEndTime?: string
  /**
   * <p>天数</p>
   */
  DayDiff?: string
  /**
   * <p>每日消耗，单位：元</p>
   */
  DailyTotalCost?: string
  /**
   * <p>订单号</p>
   */
  OrderId?: string
  /**
   * <p>代金券，单位：元</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>赠送金，单位：元</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>分成金，单位：元</p>
   */
  TransferPayAmount?: string
  /**
   * <p>支付者UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识</p>
   */
  PayerUin?: string
  /**
   * <p>使用者UIN：实际使用资源的账号 ID</p>
   */
  OwnerUin?: string
  /**
   * <p>操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）</p>
   */
  OperateUin?: string
  /**
   * <p>子产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>子产品名称：用户采购的具体产品细分类型，例如：云服务器 CVM-标准型 S1</p>
   */
  ProductCodeName?: string
  /**
   * <p>地域类型</p>
   */
  RegionType?: string
  /**
   * <p>地域类型名称</p>
   */
  RegionTypeName?: string
  /**
   * <p>扩展字段1</p>
   */
  Extend1?: string
  /**
   * <p>扩展字段2</p>
   */
  Extend2?: string
  /**
   * <p>扩展字段3</p>
   */
  Extend3?: string
  /**
   * <p>扩展字段4</p>
   */
  Extend4?: string
  /**
   * <p>扩展字段5</p>
   */
  Extend5?: string
  /**
   * <p>实例类型</p>
   */
  InstanceType?: string
  /**
   * <p>实例类型名称</p>
   */
  InstanceTypeName?: string
  /**
   * <p>扣费时间：结算扣费时间</p>
   */
  PayTime?: string
  /**
   * <p>可用区：资源所属可用区，如广州三区</p>
   */
  ZoneName?: string
  /**
   * <p>配置描述</p>
   */
  ComponentConfig?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: string
  /**
   * <p>待分摊金额，单位：元</p><p>剩余待分摊的折后总金额</p>
   */
  LeftRealTotalCost?: string
}

/**
 * ModifyGatherRule返回参数结构体
 */
export interface ModifyGatherRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccountBalance请求参数结构体
 */
export interface DescribeAccountBalanceRequest {
  /**
   * <p>是否查询临时额度</p>
   */
  TempCredit?: boolean
}

/**
 * DescribeBillDetail请求参数结构体
 */
export interface DescribeBillDetailRequest {
  /**
   * 分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，依次类推
   */
  Offset: number
  /**
   * 数量，最大值为300
   */
  Limit: number
  /**
   * 周期类型，byUsedTime按计费周期/byPayTime按扣费周期。需要与费用中心该月份账单的周期保持一致。您可前往[账单概览](https://console.cloud.tencent.com/expense/bill/overview)页面顶部查看确认您的账单统计周期类型。
   * @deprecated
   */
  PeriodType?: string
  /**
   * 月份，格式为yyyy-mm，Month和BeginTime&EndTime必传一个，如果有传BeginTime&EndTime则Month字段无效。最多可拉取近18个月内的数据。
   */
  Month?: string
  /**
   * 周期开始时间，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据。最多可拉取18个月内的数据。
   */
  BeginTime?: string
  /**
   * 周期结束时间，格式为yyyy-mm-dd hh:ii:ss，Month和BeginTime&EndTime必传一个，如果有该字段则Month字段无效。BeginTime和EndTime必须一起传，且为相同月份，不支持跨月查询，查询结果是整月数据。最多可拉取近18个月内的数据。
   */
  EndTime?: string
  /**
   * 是否需要访问列表的总记录数，用于前端分页
1-表示需要， 0-表示不需要
   */
  NeedRecordNum?: number
  /**
   * 已废弃参数，未开放
   * @deprecated
   */
  ProductCode?: string
  /**
   * 付费模式 prePay(表示包年包月)/postPay(表示按时按量)
   */
  PayMode?: string
  /**
   * 查询指定资源信息
   */
  ResourceId?: string
  /**
   * 查询交易类型（请使用交易类型名称入参），入参示例枚举如下：
包年包月新购
包年包月续费
包年包月配置变更
包年包月退款 
按量计费扣费 
线下项目扣费 
线下产品扣费 
调账扣费 
调账补偿 
按量计费小时结 
按量计费日结 
按量计费月结 
竞价实例小时结 
线下项目调账补偿 
线下产品调账补偿 
优惠扣费 
优惠补偿 
按量计费迁入资源 
按量计费迁出资源 
包年包月迁入资源 
包年包月迁出资源 
预付费用 
小时费用 
预留实例退款 
按量计费冲正 
包年包月转按量 
保底扣款 
节省计划小时费用
   */
  ActionType?: string
  /**
   * 项目ID:资源所属项目ID
   */
  ProjectId?: number
  /**
   * 产品名称代码
备注：如需获取当月使用过的BusinessCode，请调用API：<a href="https://cloud.tencent.com/document/product/555/35761">获取产品汇总费用分布</a>
   */
  BusinessCode?: string
  /**
   * 上一次请求返回的上下文信息，翻页查询Month>=2023-05的月份的数据可加快查询速度，数据量10万级别以上的用户建议使用，查询速度可提升2~10倍
   */
  Context?: string
  /**
   * 支付者的账号 ID（账号 ID 是用户在腾讯云的唯一账号标识），默认查询本账号账单，如集团管理账号需查询成员账号自付的账单，该字段需入参成员账号UIN
   */
  PayerUin?: string
}

/**
 * DescribeCostSummaryByTag返回参数结构体
 */
export interface DescribeCostSummaryByTagResponse {
  /**
   * 数据是否准备好，0准备中，1已就绪。
   */
  Ready?: number
  /**
   * 各标签值消耗分布详情
   */
  SummaryOverview?: Array<TagSummaryOverviewItem>
  /**
   * 总计
   */
  SummaryTotal?: SummaryTotal
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSavingPlanResourceInfo请求参数结构体
 */
export interface DescribeSavingPlanResourceInfoRequest {
  /**
   * 数量，最大值为100
   */
  Limit: number
  /**
   * 偏移量
   */
  Offset: number
  /**
   * 购买开始时间，格式yyyy-MM-dd
   */
  CreateStartDate?: string
  /**
   * 购买结束时间，格式yyyy-MM-dd
   */
  CreateEndDate?: string
}

/**
 * 成本分析可用区复杂类型
 */
export interface AnalyseZoneDetail {
  /**
   * 可用区id
   */
  ZoneId?: string
  /**
   * 可用区Name
   */
  ZoneName?: string
}

/**
 * DescribeVoucherInfo返回参数结构体
 */
export interface DescribeVoucherInfoResponse {
  /**
   * <p>券总数</p>
   */
  TotalCount?: number
  /**
   * <p>总余额（微分）</p>
   */
  TotalBalance?: number
  /**
   * <p>代金券相关信息</p>
   */
  VoucherInfos?: Array<VoucherInfos>
  /**
   * <p>接口返回的金额字段单位</p><p>默认值：micro</p><p>金额单位：micro（微分）<br>代金券发放和使用按8位高精度处理，所以金额单位默认为micro（微分），如需CNY或USD请按以下公式换算<br>CNY：1 micro = 10⁻⁸ 元<br>USD：1 micro = 10⁻⁸ 美元</p>
   */
  Unit?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 公摊规则列表
 */
export interface AllocationRulesSummary {
  /**
   * 新增公摊规则名称
   */
  Name: string
  /**
   * 公摊策略类型，枚举值如下：
1 - 自定义分摊占比 
2 - 等比分摊
3 - 按占比分摊
   */
  Type: number
  /**
   * 公摊规则表达式
   */
  RuleDetail: AllocationRuleExpression
  /**
   * 公摊比例表达式，按占比分摊不传
   */
  RatioDetail?: Array<AllocationRationExpression>
}

/**
 * DeleteGatherRule请求参数结构体
 */
export interface DeleteGatherRuleRequest {
  /**
   * <p>所删除归集规则ID</p>
   */
  RuleId: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * 获取预算管理的基础信息分页数据
 */
export interface DataForBudgetInfoPage {
  /**
   * 分页
   */
  Pages?: number
  /**
   * 分页大小
   */
  Size?: number
  /**
   * 总量
   */
  Total?: number
  /**
   * 查询数据列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Records?: Array<BudgetExtend>
  /**
   * 当前页
   */
  Current?: number
}

/**
 * 预算修改记录信息
 */
export interface BudgetOperationLogEntity {
  /**
   * 支付者Uin
   */
  PayerUin?: number
  /**
   * 使用者Uin

   */
  OwnerUin?: number
  /**
   * 操作用户Uin
   */
  OperateUin?: number
  /**
   * 日期
   */
  BillDay?: number
  /**
   * 月份
   */
  BillMonth?: string
  /**
   * 修改类型：ADD(新增)、UPDATE(更新)、DELETE(删除)
   */
  Action?: string
  /**
   * 变更信息
   */
  DiffValue?: Array<BudgetInfoDiffEntity>
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  UpdateTime?: string
  /**
   * 修改渠道：CONSOLE/API
   */
  OperationChannel?: string
  /**
   * 预算项目id
   */
  BudgetId?: string
}

/**
 * DescribeAllocationBillDetail返回参数结构体
 */
export interface DescribeAllocationBillDetailResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * <p>分账账单明细</p>
   */
  Detail?: Array<AllocationDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 按产品汇总产品详情
 */
export interface BusinessSummaryOverviewItem {
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
   */
  BusinessCodeName?: string
  /**
   * 费用所占百分比，两位小数
   */
  RealTotalCostRatio?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 账单月份，格式2019-08
   */
  BillMonth?: string
  /**
   * 原价，单位为元。TotalCost字段自账单3.0（即2021-05）之后开始生效，账单3.0之前返回"-"。合同价的情况下，TotalCost字段与官网价格存在差异，也返回“-”。
   */
  TotalCost?: string
}

/**
 * CreateGatherRule返回参数结构体
 */
export interface CreateGatherRuleResponse {
  /**
   * <p>归集规则ID</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签筛选列表
 */
export interface BillTag {
  /**
   * 标签键
   */
  TagKey: string
  /**
   * 标签值
   */
  TagValue: string
}

/**
 * DescribeAllocateConditions返回参数结构体
 */
export interface DescribeAllocateConditionsResponse {
  /**
   * <p>产品筛选列表</p>
   */
  Business?: Array<BillBusinessLink>
  /**
   * <p>子产品筛选列表</p>
   */
  Product?: Array<BillProduct>
  /**
   * <p>组件名称筛选列表</p>
   */
  Item?: Array<BillItem>
  /**
   * <p>地域筛选列表</p>
   */
  Region?: Array<BillRegion>
  /**
   * <p>实例类型筛选列表</p>
   */
  InstanceType?: Array<BillInstanceType>
  /**
   * <p>计费模式筛选列表</p>
   */
  PayMode?: Array<BillPayMode>
  /**
   * <p>项目筛选列表</p>
   */
  Project?: Array<BillProject>
  /**
   * <p>标签筛选列表</p>
   */
  Tag?: Array<BillTag>
  /**
   * <p>使用者 UIN 筛选列表</p>
   */
  OwnerUin?: Array<BillOwnerUin>
  /**
   * <p>操作者 UIN 筛选列表</p>
   */
  OperateUin?: Array<BillOperateUin>
  /**
   * <p>交易类型筛选列表</p>
   */
  ActionType?: Array<BillActionType>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVoucherInfo请求参数结构体
 */
export interface DescribeVoucherInfoRequest {
  /**
   * <p>一页多少条数据，默认是20条，最大不超过1000</p>
   */
  Limit: number
  /**
   * <p>第多少页，默认是1</p>
   */
  Offset: number
  /**
   * <p>券状态：待使用：unUsed，已使用：used，已发货：delivered，已作废：cancel，已过期：overdue</p>
   */
  Status?: string
  /**
   * <p>代金券id</p>
   */
  VoucherId?: string
  /**
   * <p>代金券订单id</p>
   */
  CodeId?: string
  /**
   * <p>商品码</p>
   */
  ProductCode?: string
  /**
   * <p>活动id</p>
   */
  ActivityId?: string
  /**
   * <p>代金券名称</p>
   */
  VoucherName?: string
  /**
   * <p>发放开始时间,例：2021-01-01</p>
   */
  TimeFrom?: string
  /**
   * <p>发放结束时间，例：2021-01-01</p>
   */
  TimeTo?: string
  /**
   * <p>指定排序字段：BeginTime开始时间、EndTime到期时间、CreateTime创建时间</p>
   */
  SortField?: string
  /**
   * <p>指定升序降序：desc、asc</p>
   */
  SortOrder?: string
  /**
   * <p>付费模式，postPay后付费/prePay预付费/riPay预留实例/&quot;&quot;或者&quot;*&quot;表示全部模式，如果payMode为&quot;&quot;或&quot;*&quot;，那么productCode与subProductCode必须传空</p>
   */
  PayMode?: string
  /**
   * <p>付费场景PayMode=postPay时：spotpay-竞价实例,&quot;settle account&quot;-普通后付费PayMode=prePay时：purchase-包年包月新购，renew-包年包月续费（自动续费），modify-包年包月配置变更(变配）PayMode=riPay时：oneOffFee-预留实例预付，hourlyFee-预留实例每小时扣费，*-支持全部付费场景</p>
   */
  PayScene?: string
  /**
   * <p>操作人，默认就是用户uin</p>
   */
  Operator?: string
  /**
   * <p>代金券主类型 has_price 为有价现金券 no_price 为无价代金券</p>
   */
  VoucherMainType?: string
  /**
   * <p>代金券副类型 discount 为折扣券 deduct 为抵扣券</p>
   */
  VoucherSubType?: string
  /**
   * <p>券有效时间开始时间</p>
   */
  StartTimeFrom?: string
  /**
   * <p>券有效时间结束时间</p>
   */
  StartTimeTo?: string
  /**
   * <p>券失效时间开始时间</p>
   */
  EndTimeFrom?: string
  /**
   * <p>券失效时间结束时间</p>
   */
  EndTimeTo?: string
  /**
   * <p>发券时间开始时间</p>
   */
  CreateTimeFrom?: string
  /**
   * <p>发券时间结束时间</p>
   */
  CreateTimeTo?: string
  /**
   * <p>语言参数</p><p>默认值：zh</p><p>期望返回产品名称中文或其他语言，目前仅支持中文、英文；填&quot;zh&quot;或不填时返回中文，其他情况返回英文</p>
   */
  Lang?: string
}

/**
 * DescribeDosageDetailList请求参数结构体
 */
export interface DescribeDosageDetailListRequest {
  /**
   * 用量起始时间，如：2023-02-01
   */
  StartTime: string
  /**
   * 用量截止时间，如：2023-02-28
   */
  EndTime: string
  /**
   * 产品编码，已支持查询的产品如下：
p_ccc（云联络中心）
p_rav（实时音视频）
p_pstn（号码保护）
p_smh（智能媒资托管）
p_coding_devops（CODING DevOps）
p_dsa（全球IP应用加速）
   */
  ProductCode: string
  /**
   * 数据偏移量（从0开始）
   */
  Offset: number
  /**
   * 单次数据量（最大3000）
   */
  Limit: number
  /**
   * 用量统计类型：用量明细的数据统计汇总周期类型，包括minute-按5分钟汇总、hour-按小时汇总、day-按天汇总、month-按月汇总、comm-其他，默认查询所有类型明细，目前各产品已支持的统计类型如下：
p_ccc（云联络中心）：comm、day
p_rav（实时音视频）：minute、day
p_pstn（号码保护）：comm
p_smh（智能媒资托管）：day
p_coding_devops（CODING DevOps）：comm、day
p_dsa（全球IP应用加速）：minute
   */
  DosageType?: string
}

/**
 * DescribeBudgetRemindRecordList返回参数结构体
 */
export interface DescribeBudgetRemindRecordListResponse {
  /**
   * 预算配置属性
   */
  Data?: BudgetRemindRecordList
  /**
   * 错误信息提示
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 错误响应码
   */
  Code?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 组件类型筛选列表
 */
export interface BillComponent {
  /**
   * 组件类型编码
   */
  ComponentCode: string
  /**
   * 组件类型：用户购买的产品或服务对应的组件大类
   */
  ComponentCodeName: string
}

/**
 * DescribeBillSummaryByRegion返回参数结构体
 */
export interface DescribeBillSummaryByRegionResponse {
  /**
   * <p>数据是否准备好，0准备中，1已就绪。（Ready=0，为当前UIN首次进行初始化出账，预计需要5~10分钟出账，请于10分钟后重试即可）</p>
   */
  Ready?: number
  /**
   * <p>各地域花费分布详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryOverview?: Array<RegionSummaryOverviewItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预算管理的分页数据
 */
export interface BudgetRemindRecordList {
  /**
   * 自动优化 COUNT SQL 如果遇到 jSqlParser 无法解析情况，设置该参数为 false
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptimizeCountSql?: boolean
  /**
   * 分页
注意：此字段可能返回 null，表示取不到有效值。
   */
  Pages?: number
  /**
   * 排序字段信息，允许前端传入的时候，注意 SQL 注入问题，可以使用 SqlInjectionUtils.check(...) 检查文本
注意：此字段可能返回 null，表示取不到有效值。
   */
  Orders?: Array<OrderDto>
  /**
   * <p>分页查询计数标识</p><p>用于预算提醒历史列表分页统计总记录数，由分页组件自动生成，业务侧无需传入</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountId?: string
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 总量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 单页分页条数限制
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxLimit?: string
  /**
   * 查询数据列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Records?: Array<BudgetRemindRecords>
  /**
   * 当前页
注意：此字段可能返回 null，表示取不到有效值。
   */
  Current?: number
  /**
   * 是否进行 count 查询，如果只想查询到列表不要查询总记录数，设置该参数为 false
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchCount?: boolean
}

/**
 * DeleteBudget请求参数结构体
 */
export interface DeleteBudgetRequest {
  /**
   * 预算项目id
   */
  BudgetIds: Array<string>
}

/**
 * 交易类型筛选列表
 */
export interface BillActionType {
  /**
   * 交易类型编码
   */
  ActionType: string
  /**
   * 交易类型：明细交易类型
   */
  ActionTypeName: string
}

/**
 * 资源归集汇总
 */
export interface GatherResourceSummary {
  /**
   * <p>支付者 UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识</p>
   */
  PayerUin?: string
  /**
   * <p>使用者 UIN：实际使用资源的账号 ID</p>
   */
  OwnerUin?: string
  /**
   * <p>操作者 UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的ID或者角色 ID）</p>
   */
  OperateUin?: string
  /**
   * <p>实例类型编码</p>
   */
  InstanceType?: string
  /**
   * <p>实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。常规实例默认展示“-”</p>
   */
  InstanceTypeName?: string
  /**
   * <p>资源ID：不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID； 若该产品被分拆，则展示产品分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名</p>
   */
  ResourceId?: string
  /**
   * <p>实例名称：用户在控制台为资源设置的名称，如未设置默认为空；若该产品被分拆，则展示分拆产品分拆后的分拆项资源别名</p>
   */
  ResourceName?: string
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * <p>分账单元名称</p>
   */
  TreeNodeUniqKeyName?: string
  /**
   * <p>资源命中公摊规则ID</p>
   */
  RuleId?: number
  /**
   * <p>资源命中公摊规则名称</p>
   */
  RuleName?: string
  /**
   * <p>产品编码</p>
   */
  BusinessCode?: string
  /**
   * <p>产品名称：用户所采购的各类云产品</p>
   */
  BusinessCodeName?: string
  /**
   * <p>组件名称编码</p>
   */
  ItemCode?: string
  /**
   * <p>组件名称：用户购买的产品或服务，所包含的具体组件</p>
   */
  ItemCodeName?: string
  /**
   * <p>地域ID</p>
   */
  RegionId?: number
  /**
   * <p>地域名称：资源所属地域</p>
   */
  RegionName?: string
  /**
   * <p>分账标签：资源绑定的标签</p>
   */
  Tag?: Array<BillTag>
  /**
   * <p>优惠后总价：优惠后总价 =（原价 - 预留实例抵扣原价 - 节省计划抵扣原价）* 折扣率</p>
   */
  RealTotalCost?: string
  /**
   * <p>现金账户支出(元)：通过现金账户支付的金额</p>
   */
  CashPayAmount?: string
  /**
   * <p>代金券支出(元)：使用各类优惠券（如代金券、现金券等）支付的金额</p>
   */
  VoucherPayAmount?: string
  /**
   * <p>赠送账户支出(元)：使用赠送金支付的金额</p>
   */
  IncentivePayAmount?: string
  /**
   * <p>分成账户支出(元)：通过分成金账户支付的金额</p>
   */
  TransferPayAmount?: string
  /**
   * <p>费用归集类型：费用来源类型，分摊、归集、未分配<br>0 - 分摊<br>1 - 归集<br>-1 - 未分配</p>
   */
  AllocationType?: number
  /**
   * <p>当前归属单元信息</p>
   */
  BelongTreeNodeUniqKey?: AllocationTreeNode
  /**
   * <p>当前资源命中公摊规则信息</p>
   */
  BelongRule?: AllocationRule
  /**
   * <p>其它归属单元信息</p>
   */
  OtherTreeNodeUniqKeys?: Array<AllocationTreeNode>
  /**
   * <p>其他命中规则信息</p>
   */
  OtherRules?: Array<AllocationRule>
  /**
   * <p>项目ID</p>
   */
  ProjectId?: number
  /**
   * <p>项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目</p>
   */
  ProjectName?: string
  /**
   * <p>子产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>子产品名称：用户采购的具体产品细分类型</p>
   */
  ProductCodeName?: string
  /**
   * <p>计费模式编码</p>
   */
  PayMode?: string
  /**
   * <p>计费模式：资源的计费模式，区分为包年包月和按量计费</p>
   */
  PayModeName?: string
  /**
   * <p>交易类型编码</p>
   */
  ActionType?: string
  /**
   * <p>交易类型：明细交易类型</p>
   */
  ActionTypeName?: string
  /**
   * <p>分拆项 ID：涉及分拆产品的分拆后的分拆项 ID，如 COS 桶 ID，CDN 域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemId?: string
  /**
   * <p>分拆项名称：涉及分拆产品的分拆后的分拆项</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  SplitItemName?: string
  /**
   * <p>归集方式</p><p>枚举值：</p><ul><li>0： 未归集</li><li>1： 自动命中</li><li>2： 手动分配待生效</li><li>3： 手动分配已生效</li></ul>
   */
  EffectiveMode?: string
}

/**
 * DescribeAccountWarning请求参数结构体
 */
export type DescribeAccountWarningRequest = null

/**
 * DescribeSavingPlanResourceInfo返回参数结构体
 */
export interface DescribeSavingPlanResourceInfoResponse {
  /**
   * 记录数
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDealsByCond请求参数结构体
 */
export interface DescribeDealsByCondRequest {
  /**
   * <p>开始时间 2016-01-01 00:00:00</p>
   */
  StartTime: string
  /**
   * <p>结束时间 2016-02-01 00:00:00 建议跨度不超过3个月</p>
   */
  EndTime: string
  /**
   * <p>一页多少条数据，默认是20条，最大不超过1000</p>
   */
  Limit: number
  /**
   * <p>第多少页，从0开始，默认是0</p>
   */
  Offset?: number
  /**
   * <p>订单状态</p><p>枚举值：</p><ul><li>1：  待支付</li><li>2：  已支付</li><li>3：  发货中</li><li>4：  已发货</li><li>5：  发货失败</li><li>6：  已退款</li><li>7：  已取消</li><li>8：  订单过期</li><li>9 ：  订单已失效</li><li>10：  产品已失效</li><li>11：  代付拒绝</li><li>12：  支付中</li><li>13：  退款中</li><li>30：  服务市场订单待用户确认完成</li></ul><p>默认值：4（已发货，成功的订单）</p><p>其中，状态2、3、5、12、13、30 在<a href="https://console.cloud.tencent.com/expense/deal">控制台</a>统一显示“处理中”；<br>状态4 在<a href="https://console.cloud.tencent.com/expense/deal">控制台</a>中显示交易成功；<br>状态9、10 在<a href="https://console.cloud.tencent.com/expense/deal">控制台</a>中无对应状态</p>
   */
  Status?: number
  /**
   * <p>子订单号</p>
   */
  OrderId?: string
  /**
   * <p>大订单号</p>
   */
  BigDealId?: string
  /**
   * <p>资源id</p>
   */
  ResourceId?: string
  /**
   * <p>订单状态</p>
   */
  StatusSet?: Array<number | bigint>
}

/**
 * DescribeAllocationSummaryByResource返回参数结构体
 */
export interface DescribeAllocationSummaryByResourceResponse {
  /**
   * <p>总条数</p>
   */
  RecordNum?: number
  /**
   * <p>分账账单概览金额汇总</p>
   */
  Total?: AllocationOverviewTotal
  /**
   * <p>分账账单按资源汇总明细</p>
   */
  Detail?: Array<AllocationSummaryByResource>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAllocationUnit返回参数结构体
 */
export interface CreateAllocationUnitResponse {
  /**
   * <p>新增分账单元ID</p>
   */
  Id?: number
  /**
   * <p>分账单元唯一标识</p>
   */
  TreeNodeUniqKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDosageCosDetailByDate返回参数结构体
 */
export interface DescribeDosageCosDetailByDateResponse {
  /**
   * 用量数组
   */
  DetailSets?: Array<CosDetailSets>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 组件名称筛选列表
 */
export interface BillItem {
  /**
   * 组件名称编码
   */
  ItemCode: string
  /**
   * 组件名称：用户购买的产品或服务，所包含的具体组件
   */
  ItemCodeName: string
}

/**
 * DeleteAllocationUnit请求参数结构体
 */
export interface DeleteAllocationUnitRequest {
  /**
   * <p>所删除分账单元ID</p>
   */
  Id: number
  /**
   * <p>月份，不传默认当前月</p>
   */
  Month?: string
}

/**
 * RefundInstance返回参数结构体
 */
export interface RefundInstanceResponse {
  /**
   * 订单号列表
   */
  OrderIdList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分账规则表达式
 */
export interface AllocationRuleExpression {
  /**
   * RuleKey：分账维度
枚举值：
ownerUin - 使用者UIN,
operateUin - 操作者UIN,
businessCode - 产品一层编码,
productCode - 产品二层编码,
itemCode - 产品四层编码,
projectId - 项目ID,
regionId - 地域ID,
resourceId - 资源ID,
tag - 标签键值对,
payMode - 计费模式,
instanceType - 实例类型,
actionType - 交易类型
   */
  RuleKey?: string
  /**
   * <p>操作符</p><p>分账维度规则<br>枚举值：<br>in - 是<br>not in - 不是</p>
   */
  Operator?: string
  /**
   * 分账维度值，例如当RuleKey为businessCode时，["p_cbs","p_sqlserver"]表示产品一层是"p_cbs","p_sqlserver"的费用
   */
  RuleValue?: Array<string>
  /**
   * 分账逻辑连接词，枚举值如下：
and - 且
or - 或
   */
  Connectors?: string
  /**
   * 嵌套规则
   */
  Children?: Array<AllocationRuleExpression>
}

/**
 * 子产品筛选列表
 */
export interface BillProduct {
  /**
   * 子产品编码
   */
  ProductCode: string
  /**
   * 子产品名称：用户采购的具体产品细分类型
   */
  ProductCodeName: string
}

/**
 * DeleteAllocationUnit返回参数结构体
 */
export interface DeleteAllocationUnitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目过滤条件
 */
export interface ConditionProject {
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 项目名称
   */
  ProjectName?: string
}

/**
 * DescribeTagList返回参数结构体
 */
export interface DescribeTagListResponse {
  /**
   * 总记录数
   */
  RecordNum?: number
  /**
   * 标签信息
   */
  Data?: Array<TagDataInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * cos产品用量明细返回数据结构
 */
export interface CosDetailSets {
  /**
   * 存储桶名称
   */
  BucketName: string
  /**
   * 用量开始时间
   */
  DosageBeginTime: string
  /**
   * 用量结束时间
   */
  DosageEndTime: string
  /**
   * 子产品名称
   */
  SubProductCodeName: string
  /**
   * 计费项名称
   */
  BillingItemCodeName: string
  /**
   * 用量
   */
  DosageValue: string
  /**
   * 单位
   */
  Unit: string
}

/**
 * 计量标准接入类产品支持API接口获取用量明细返回数据结构
 */
export interface DescribeDosageDetail {
  /**
   * 日期
   */
  Date?: string
  /**
   * 账号 ID 是用户在腾讯云的唯一账号标识
   */
  Uin?: string
  /**
   * 用量统计类型
   */
  DosageType?: string
  /**
   * 产品编码
   */
  ProductCode?: string
  /**
   * 子产品编码
   */
  SubProductCode?: string
  /**
   * 组件类型编码

   */
  BillingItemCode?: string
  /**
   * 组件编码
   */
  SubBillingItemCode?: string
  /**
   * 产品名称
   */
  ProductCodeName?: string
  /**
   * 子产品名称
   */
  SubProductCodeName?: string
  /**
   * 组件类型
   */
  BillingItemCodeName?: string
  /**
   * 组件
   */
  SubBillingItemCodeName?: string
  /**
   * 用量单位
   */
  DosageUnit?: string
  /**
   * 用量起始时间
   */
  DosageBeginTime?: string
  /**
   * 用量截止时间
   */
  DosageEndTime?: string
  /**
   * 标准用量
   */
  DosageValue?: number
  /**
   * 抵扣用量
   */
  DeductValue?: number
  /**
   * 抵扣余量
   */
  RemainValue?: number
  /**
   * <p>应用/资源实例 ID</p>
   */
  SdkAppId?: string
  /**
   * 其他信息
   */
  AttrStr?: Array<JsonObject>
  /**
   * 用量模板名称
   */
  SheetName?: Array<string>
}

/**
 * 预算计算复杂数据类型
 */
export interface BudgetPlan {
  /**
   * 前端页面日期显示
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateDesc?: string
  /**
   * 预算额度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Quota?: string
}

/**
 * 计费模式筛选列表
 */
export interface BillPayMode {
  /**
   * 计费模式编码
   */
  PayMode: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName: string
}

/**
 * DescribeAllocationTrendByMonth返回参数结构体
 */
export interface DescribeAllocationTrendByMonthResponse {
  /**
   * <p>当月费用信息</p>
   */
  Current?: AllocationBillTrendDetail
  /**
   * <p>之前月份费用信息</p>
   */
  Previous?: Array<AllocationBillTrendDetail>
  /**
   * <p>费用统计信息</p>
   */
  Stat?: AllocationStat
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAllocationUnit返回参数结构体
 */
export interface ModifyAllocationUnitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 成本分析过滤框复杂类型
 */
export interface AnalyseConditionDetail {
  /**
   * 产品
   */
  Business?: Array<AnalyseBusinessDetail>
  /**
   * 项目
   */
  Project?: Array<AnalyseProjectDetail>
  /**
   * 地域
   */
  Region?: Array<AnalyseRegionDetail>
  /**
   * 计费模式
   */
  PayMode?: Array<AnalysePayModeDetail>
  /**
   * 交易类型
   */
  ActionType?: Array<AnalyseActionTypeDetail>
  /**
   * 可用区
   */
  Zone?: Array<AnalyseZoneDetail>
  /**
   * 资源所有者Uin
   */
  OwnerUin?: Array<AnalyseOwnerUinDetail>
  /**
   * 费用类型
   */
  Amount?: Array<AnalyseAmountDetail>
}

/**
 * 账单资源汇总数据对象
 */
export interface BillResourceSummary {
  /**
   * 产品名称：用户所采购的各类云产品，例如：云服务器 CVM
   */
  BusinessCodeName?: string
  /**
   * 子产品名称：用户采购的具体产品细分类型，例如：云服务器 CVM-标准型 S1
   */
  ProductCodeName?: string
  /**
   * 计费模式：资源的计费模式，区分为包年包月和按量计费
   */
  PayModeName?: string
  /**
   * 项目名称：资源归属的项目，用户在控制台给资源自主分配项目，未分配则是默认项目
   */
  ProjectName?: string
  /**
   * 地域：资源所属地域，如华南地区（广州）
   */
  RegionName?: string
  /**
   * 可用区：资源所属可用区，如广州三区
   */
  ZoneName?: string
  /**
   * 资源 ID：账单中出账对象 ID，不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID
   */
  ResourceId?: string
  /**
   * 资源别名：用户在控制台为资源设置的名称，如果未设置，则默认为空
   */
  ResourceName?: string
  /**
   * 交易类型：如包年包月新购、包年包月续费、按量计费扣费等类型
   */
  ActionTypeName?: string
  /**
   * 订单ID：包年包月计费模式下订购的订单号
   */
  OrderId?: string
  /**
   * 扣费时间：结算扣费时间
   */
  PayTime?: string
  /**
   * 开始使用时间：产品服务开始使用时间
   */
  FeeBeginTime?: string
  /**
   * 结束使用时间：产品服务结束使用时间
   */
  FeeEndTime?: string
  /**
   * 配置描述：该资源下的计费项名称和用量合并展示，仅在资源账单体现
   */
  ConfigDesc?: string
  /**
   * 扩展字段1：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField1?: string
  /**
   * 扩展字段2：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField2?: string
  /**
   * 原价：原价 = 组件刊例价 * 组件用量 * 使用时长（如果客户享受一口价/合同价则默认不展示，退费类场景也默认不展示）
   */
  TotalCost?: string
  /**
   * 折扣率：本资源享受的折扣率（如果客户享受一口价/合同价则默认不展示，退费场景也默认不展示）
   */
  Discount?: string
  /**
   * 优惠类型
   */
  ReduceType?: string
  /**
   * 优惠后总价
   */
  RealTotalCost?: string
  /**
   * 优惠券支出：使用各类优惠券（如代金券、现金券等）支付的金额
   */
  VoucherPayAmount?: string
  /**
   * 现金账户支出：通过现金账户支付的金额
   */
  CashPayAmount?: string
  /**
   * 赠送账户支出：使用赠送金支付的金额
   */
  IncentivePayAmount?: string
  /**
   * 分成金账户支出：通过分成金账户支付的金额
   */
  TransferPayAmount?: string
  /**
   * 扩展字段3：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField3?: string
  /**
   * 扩展字段4：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField4?: string
  /**
   * 扩展字段5：产品对应的扩展属性信息，仅在资源账单体现
   */
  ExtendField5?: string
  /**
   * 标签信息
   */
  Tags?: Array<BillTagInfo>
  /**
   * 支付者UIN：支付者的账号 ID，账号 ID 是用户在腾讯云的唯一账号标识
   */
  PayerUin?: string
  /**
   * 使用者UIN：实际使用资源的账号 ID
   */
  OwnerUin?: string
  /**
   * 操作者UIN：操作者账号 ID（预付费资源下单或后付费操作开通资源账号的 ID 或者角色 ID ）
   */
  OperateUin?: string
  /**
   * 产品编码
   */
  BusinessCode?: string
  /**
   * 子产品编码
   */
  ProductCode?: string
  /**
   * 地域ID
   */
  RegionId?: number
  /**
   * 实例类型：购买的产品服务对应的实例类型，包括资源包、RI、SP、竞价实例。正常的实例展示默认为不展示
   */
  InstanceType?: string
  /**
   * 预留实例抵扣组件原价：本产品或服务使用预留实例抵扣的组件原价金额
   */
  OriginalCostWithRI?: string
  /**
   * 节省计划抵扣金额（已废弃）
   * @deprecated
   */
  SPDeduction?: string
  /**
   * 节省计划抵扣组件原价：节省计划抵扣原价=节省计划包抵扣金额/节省计划抵扣率
   */
  OriginalCostWithSP?: string
  /**
   * 账单归属月
   */
  BillMonth?: string
}

/**
 * 成本分析header表头数据
 */
export interface AnalyseHeaderTimeDetail {
  /**
   * 日期
   */
  Name?: string
}

/**
 * DescribeGatherRuleDetail返回参数结构体
 */
export interface DescribeGatherRuleDetailResponse {
  /**
   * <p>归集规则ID</p>
   */
  Id?: number
  /**
   * <p>归集规则所属UIN</p>
   */
  Uin?: string
  /**
   * <p>归集规则最后更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>归集规则详情</p>
   */
  RuleDetail?: AllocationRuleExpression
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 公摊规则概览
 */
export interface AllocationRuleOverview {
  /**
   * 公摊规则ID
   */
  RuleId?: number
  /**
   * 公摊规则名称
   */
  RuleName?: string
  /**
   * 公摊策略类型
枚举值：
1 - 自定义分摊占比 
2 - 等比分摊 
3 - 按占比分摊
   */
  Type?: number
  /**
   * 公摊规则最后更新时间
   */
  UpdateTime?: string
  /**
   * 分账单元概览
   */
  AllocationNode?: Array<AllocationUnit>
}
