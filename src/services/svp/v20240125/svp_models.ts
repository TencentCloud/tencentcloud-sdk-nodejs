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
 * CreateSavingPlanOrder请求参数结构体
 */
export interface CreateSavingPlanOrderRequest {
  /**
   * <p>地域编码</p>
   */
  RegionId: number
  /**
   * <p>区域编码</p>
   */
  ZoneId: number
  /**
   * <p>预付费类型</p><p>枚举值：</p><ul><li>1： 全预付</li><li>2： 部分预付</li><li>3： 不预付</li></ul>
   */
  PrePayType: string
  /**
   * <p>时长</p>
   */
  TimeSpan: number
  /**
   * <p>时长单位</p>
   */
  TimeUnit: string
  /**
   * <p>商品唯一标识</p>
   */
  CommodityCode: string
  /**
   * <p>承诺时长内的小额金额（单位：元）</p>
   */
  PromiseUseAmount: number
  /**
   * <p>节省计划的指定生效时间，若不传则为当前下单时间。传参数格式:&quot;2023-10-01 00:00:00&quot;，仅支持指定日期的0点时刻</p>
   */
  SpecifyEffectTime?: string
  /**
   * <p>可重入ID</p>
   */
  ClientToken?: string
  /**
   * <p>节省计划结算类型</p><p>枚举值：</p><ul><li>1： 小时结算包</li><li>2： 日结算包</li><li>3： 月结算包</li></ul><p>默认值：1</p><p>不填写时默认为小时结算包</p>
   */
  CommitmentPeriod?: number
}

/**
 * DescribeSavingPlanCoverage请求参数结构体
 */
export interface DescribeSavingPlanCoverageRequest {
  /**
   * <p>费用起始日期，格式yyyy-MM-dd</p>
   */
  StartDate: string
  /**
   * <p>费用结束日期，格式yyyy-MM-dd</p>
   */
  EndDate: string
  /**
   * <p>分页偏移量，Offset=0表示第一页，如果Limit=100，则Offset=100表示第二页，Offset=200表示第三页，以此类推</p>
   */
  Offset: number
  /**
   * <p>数量，最大值为200</p>
   */
  Limit: number
  /**
   * <p>取值包括1（缺省值）和2，1表示按天统计覆盖率，2表示按月统计覆盖率，此参数仅影响返回的RateSet聚合粒度，不影响返回的DetailSet</p>
   */
  PeriodType?: number
  /**
   * <p>产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>子产品编码</p>
   */
  SubProductCode?: string
  /**
   * <p>地域id</p>
   */
  RegionId?: number
  /**
   * <p>交易类型编码</p><p>枚举值：</p><ul><li>postpay_deduct_h： 小时结</li><li>postpay_deduct_d： 日结</li><li>postpay_deduct_m： 月结</li></ul>
   */
  ActionType?: string
}

/**
 * CreateSavingPlanOrder返回参数结构体
 */
export interface CreateSavingPlanOrderResponse {
  /**
   * <p>订单号</p>
   */
  BigDealId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSavingPlanDeduct请求参数结构体
 */
export interface DescribeSavingPlanDeductRequest {
  /**
   * 分页偏移量
   */
  Offset: number
  /**
   * 每页数量，最大值为200
   */
  Limit: number
  /**
   * 节省计划使用开始的查询结束时间
   */
  StartEndDate: string
  /**
   * 节省计划使用开始的查询开始时间
   */
  StartStartDate: string
  /**
   * 地域编码
   */
  RegionId?: number
  /**
   * 区域编码
   */
  ZoneId?: number
  /**
   * 节省计划资源id
   */
  SpId?: string
  /**
   * 抵扣查询结束时间，格式：yyyy-MM-dd HH:mm:ss
   */
  DeductEndDate?: string
  /**
   * 抵扣查询开始时间，格式：yyyy-MM-dd HH:mm:ss
   */
  DeductStartDate?: string
  /**
   * 节省计划使用结束的查询结束时间
   */
  EndEndDate?: string
  /**
   * 节省计划使用结束的查询开始时间
   */
  EndStartDate?: string
}

/**
 * 节省计划总览明细数据
 */
export interface SavingPlanOverviewDetail {
  /**
   * 节省计划资源id
   */
  SpId?: string
  /**
   * 节省计划类型
   */
  SpType?: string
  /**
   * 支付金额（单位：元）
   */
  PayAmount?: string
  /**
   * 开始时间 yyyy-mm-dd HH:mm:ss格式
   */
  StartTime?: string
  /**
   * 结束时间 yyyy-mm-dd HH:mm:ss格式
   */
  EndTime?: string
  /**
   * 1 生效 2 失效 3 作废
   */
  Status?: number
  /**
   * 累计节省金额（单位：元）
   */
  SavingAmount?: string
  /**
   * 地域
   */
  Region?: Array<string>
  /**
   * 1 全预付 2 部分预付 3 全不预付
   */
  PayType?: number
  /**
   * 购买时间 yyyy-mm-dd HH:mm:ss格式
   */
  BuyTime?: string
  /**
   * 承诺金额
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromiseAmount?: string
}

/**
 * 节省计划覆盖率聚合数据
 */
export interface SavingPlanCoverageRate {
  /**
   * <p>聚合时间维度，按天聚合格式为yyyy-MM-dd，按月聚合格式为yyyy-MM</p>
   */
  DatePoint?: string
  /**
   * <p>覆盖率结果，取值[0, 100]</p>
   */
  Rate?: number
  /**
   * <p>节省计划覆盖金额（即节省计划支付金额）</p>
   */
  SpCoveredAmount?: number
  /**
   * <p>节省计划未覆盖金额（即优惠后总价）</p>
   */
  SpUncoveredAmount?: number
}

/**
 * DescribeSavingPlanUsage请求参数结构体
 */
export interface DescribeSavingPlanUsageRequest {
  /**
   * 开始时间，格式yyyy-MM-dd 注：查询范围请勿超过6个月
   */
  StartDate: string
  /**
   * 结束时间，格式yyyy-MM-dd
   */
  EndDate: string
  /**
   * 分页偏移量
   */
  Offset: number
  /**
   * 每页数量，最大值为200
   */
  Limit: number
  /**
   * 查询结果数据的时间间隔
   */
  TimeInterval: string
}

/**
 * 节省计划抵扣明细
 */
export interface SavingPlanDeductDetail {
  /**
   * 账号id
   */
  OwnerUin?: string
  /**
   * 账号名称
   */
  OwnerUinName?: string
  /**
   * 抵扣账号id
   */
  PayerUin?: string
  /**
   * 抵扣账号名称
   */
  PayerUinName?: string
  /**
   * 节省计划资源id
   */
  SpId?: string
  /**
   * 产品编码
   */
  ProductCode?: string
  /**
   * 产品名称
   */
  ProductName?: string
  /**
   * 子产品编码
   */
  SubProductCode?: string
  /**
   * 子产品名称
   */
  SubProductName?: string
  /**
   * 交易ID
   */
  OutTradeNo?: string
  /**
   * 地域id
   */
  RegionId?: number
  /**
   * 地域名称
   */
  RegionName?: string
  /**
   * 地区id
   */
  ZoneId?: number
  /**
   * 地区名称
   */
  ZoneName?: string
  /**
   * 开始使用时间
   */
  SpStartTime?: string
  /**
   * 结束使用时间
   */
  SpEndTime?: string
  /**
   * 折扣时间
   */
  DeductTime?: string
  /**
   * 抵扣金额，单位分
   */
  DeductAmount?: string
  /**
   * 抵扣折扣率
   */
  DeductDiscount?: string
  /**
   * 抵扣比率
   */
  DeductRate?: string
}

/**
 * 节省计划覆盖率数据
 */
export interface SavingPlanCoverageDetail {
  /**
   * <p>资源 ID：账单中出账对象 ID，不同产品因资源形态不同，资源内容不完全相同，如云服务器 CVM 为对应的实例 ID</p>
   */
  ResourceId?: string
  /**
   * <p>地域ID</p>
   */
  RegionId?: number
  /**
   * <p>产品编码</p>
   */
  ProductCode?: string
  /**
   * <p>子产品编码</p>
   */
  SubProductCode?: string
  /**
   * <p>费用起始日期，格式yyyy-MM-dd</p>
   */
  StartDate?: string
  /**
   * <p>费用结束日期，格式yyyy-MM-dd，目前与StartDate相等</p>
   */
  EndDate?: string
  /**
   * <p>节省计划覆盖金额（即节省计划支付金额）</p><p>单位：元</p>
   */
  SpCoveredAmount?: number
  /**
   * <p>节省计划未覆盖金额（即优惠后总价）</p><p>单位：元</p>
   */
  SpUncoveredAmount?: number
  /**
   * <p>总支出（即节省计划未覆盖金额 + 节省计划覆盖金额）</p><p>单位：元</p>
   */
  TotalRealAmount?: number
  /**
   * <p>按量计费预期金额（即折前价 * 折扣）</p><p>单位：元</p>
   */
  ExpectedAmount?: number
  /**
   * <p>覆盖率结果，取值为百分比值，取值范围[0,100]</p>
   */
  SpCoverage?: number
  /**
   * <p>支付者昵称</p>
   */
  PayerUinName?: string
  /**
   * <p>使用者昵称</p>
   */
  OwnerUinName?: string
  /**
   * <p>支付者uin</p>
   */
  PayerUin?: string
  /**
   * <p>计费项名称</p>
   */
  SubBillingItemName?: string
  /**
   * <p>计费细项名称</p>
   */
  BillingItemName?: string
  /**
   * <p>子产品名称</p>
   */
  SubProductName?: string
  /**
   * <p>交易类型编码</p>
   */
  ActionType?: string
  /**
   * <p>交易类型名称</p>
   */
  ActionName?: string
}

/**
 * DescribeSavingPlanOverview返回参数结构体
 */
export interface DescribeSavingPlanOverviewResponse {
  /**
   * 节省计划总览明细数据
   */
  Overviews?: Array<SavingPlanOverviewDetail>
  /**
   * 查询命中的节省计划总览明细数据总条数
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSavingPlanUsage返回参数结构体
 */
export interface DescribeSavingPlanUsageResponse {
  /**
   * 查询命中的节省计划总览明细数据总条数
   */
  Total?: number
  /**
   * 节省计划使用率数据
   */
  Usages?: Array<SavingPlanUsageDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSavingPlanDeduct返回参数结构体
 */
export interface DescribeSavingPlanDeductResponse {
  /**
   * 查询命中的节省计划抵扣明细数据总条数
   */
  Total?: number
  /**
   * 查询命中的节省计划抵扣明细数据明细
   */
  Deducts?: Array<SavingPlanDeductDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSavingPlanOverview请求参数结构体
 */
export interface DescribeSavingPlanOverviewRequest {
  /**
   * 开始时间，格式yyyy-MM-dd 注：查询范围请勿超过6个月
   */
  StartDate: string
  /**
   * 结束时间，格式yyyy-MM-dd
   */
  EndDate: string
  /**
   * 分页偏移量
   */
  Offset: number
  /**
   * 每页数量，最大值为200
   */
  Limit: number
}

/**
 * 节省计划使用率数据
 */
export interface SavingPlanUsageDetail {
  /**
   * <p>节省计划资源id</p>
   */
  SpId?: string
  /**
   * <p>节省计划类型</p>
   */
  SpType?: string
  /**
   * <p>节省计划状态</p>枚举值：<ul><li> 1：  生效</li><li> 2： 失效 </li><li> 3： 作废</li></ul>
   */
  Status?: number
  /**
   * <p>累计抵扣的金额（单位：元）</p>
   */
  DeductAmount?: string
  /**
   * <p>累计承诺消费金额（单位：元）</p>
   */
  PromiseAmount?: string
  /**
   * <p>累计净节省金额（单位：元）</p>
   */
  NetSavings?: string
  /**
   * <p>使用率</p><p>单位：%</p><p>取值范围为[0, 100]，保留两位小数</p>
   */
  UtilizationRate?: number
  /**
   * <p>累计流失金额（单位：元）</p>
   */
  LossAmount?: string
  /**
   * <p>累计按量计费预期金额（单位：元）</p>
   */
  DosageAmount?: string
  /**
   * <p>累计成本金额（单位：元）</p>
   */
  CostAmount?: string
  /**
   * <p>地域</p>
   */
  Region?: Array<string>
}

/**
 * DescribeSavingPlanCoverage返回参数结构体
 */
export interface DescribeSavingPlanCoverageResponse {
  /**
   * <p>节省计划覆盖率明细数据</p>
   */
  DetailSet?: Array<SavingPlanCoverageDetail>
  /**
   * <p>节省计划覆盖率聚合数据</p>
   */
  RateSet?: Array<SavingPlanCoverageRate>
  /**
   * <p>查询命中的节省计划覆盖率明细数据总条数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
