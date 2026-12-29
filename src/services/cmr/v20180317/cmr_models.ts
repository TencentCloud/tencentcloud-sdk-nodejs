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
 * 限速配置
 */
export interface RateLimitConfigForKey {
  /**
   * <p>最大并发请求数量</p><p>单位：次</p>
   */
  MaxParallelRequest?: number
  /**
   * <p>每分钟限制的请求数量</p><p>单位：次/分钟</p>
   */
  RPM?: number
  /**
   * <p>每分钟限制的Token数量</p><p>单位：个/分钟</p>
   */
  TPM?: number
}

/**
 * Key信息
 */
export interface KeyInfo {
  /**
   * <p>是否禁用Key</p>
   */
  Blocked?: boolean
  /**
   * <p>Key关联的Budget ID。</p><p>未关联Budget时返回空字符串。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetId?: string
  /**
   * <p>Key关联的Budget名称。</p><p>未关联Budget时返回空字符串。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetName?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>Key按Budget刷新周期划分的Credit使用情况。</p><p>当关联Budget配置多个刷新周期时，按1d、7d、30d顺序返回各周期用量；未关联Budget时返回空数组。</p>
   */
  CreditUsageSet?: Array<CreditUsage>
  /**
   * <p>Key的值</p>
   */
  Key?: string
  /**
   * <p>Key的ID</p>
   */
  KeyId?: string
  /**
   * <p>Key名称</p>
   */
  KeyName?: string
  /**
   * <p>修改时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>限速信息</p>
   */
  RateLimitConfig?: RateLimitConfigForKey
  /**
   * <p>Key状态</p><p>枚举值：</p><ul><li>Active： 正常</li></ul>
   */
  Status?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<TagInfo>
  /**
   * <p>所属的用户组ID</p>
   */
  UserGroupId?: string
  /**
   * <p>所属的用户组名称</p>
   */
  UserGroupName?: string
}

/**
 * 过滤器条件
 */
export interface Filter {
  /**
   * <p>过滤器的名称</p>
   */
  Name: string
  /**
   * <p>过滤器的值数组</p>
   */
  Values: Array<string>
}

/**
 * DescribeKeys返回参数结构体
 */
export interface DescribeKeysResponse {
  /**
   * <p>API Key列表</p>
   */
  Keys?: Array<KeyInfo>
  /**
   * <p>符合条件的总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Credit使用情况。该结构用于 CreditUsageSet 数组中的逐周期用量。
 */
export interface CreditUsage {
  /**
   * <p>Budget刷新周期。</p><p>枚举值：</p><ul><li>1d：按天刷新</li><li>7d：按周刷新</li><li>30d：按月刷新</li></ul><p>仅在 CreditUsageSet 数组元素中返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetDuration?: string
  /**
   * <p>下次刷新时间。</p><p>用户组关联Budget且Budget设置重置周期时返回；未关联Budget或未设置重置周期时为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BudgetResetAt?: string
  /**
   * <p>Credit上限。</p><p>用户组关联Budget且Budget设置最大预算时返回；未设置最大预算时为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Limit?: number
  /**
   * <p>用户组已使用的Credit数量。</p>
   */
  Used?: number
}

/**
 * DescribeKeys请求参数结构体
 */
export interface DescribeKeysRequest {
  /**
   * <p>模型路由实例ID</p>
   */
  ModelRouterId: string
  /**
   * <p>过滤列表</p><p>支持：KeyName、BudgetId、tag-key、tag:&lt;tag-key&gt;。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>API Key的ID列表</p>
   */
  KeyIds?: Array<string>
  /**
   * <p>本次查询限制的数量</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>本次查询偏移量</p>
   */
  Offset?: number
}

/**
 * 模型路由实例的标签信息
 */
export interface TagInfo {
  /**
   * 标签的键
   */
  TagKey: string
  /**
   * 标签的值
   */
  TagValue: string
}
