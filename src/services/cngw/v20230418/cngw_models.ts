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
 * DescribeCloudNativeAPIGatewayMCPToolGroupToolList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse {
  /**
   * <p>查询结果</p>
   */
  Result?: AIGWToolGroupToolListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse {
  /**
   * <p>请求结果</p>
   */
  Result?: AIGWLLMTokenUsageStatisticsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGateway返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayResponse {
  /**
   * 获取云原生API网关基础信息响应结果。
   */
  Result?: DescribeCloudNativeAPIGatewayResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCloudNativeAPIGatewayToolsToMCPToolGroup返回参数结构体
 */
export interface AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse {
  /**
   * <p>添加结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏到 Kong Route 的运行态投影
 */
export interface CustomGuardrailPolicyBinding {
  /**
   * <p>业务资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>业务资源 ID</p>
   */
  ResourceId?: string
  /**
   * <p>业务资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>资源访问路径</p>
   */
  Path?: string
  /**
   * <p>数据面解析协议</p>
   */
  Protocol?: string
  /**
   * <p>底层 Kong Route ID</p>
   */
  RouteId?: string
  /**
   * <p>绑定 Route 上的 cngw-ai-custom-guardrail 插件实例 ID；未投影、禁用或同步失败时可能不存在。</p>
   */
  PluginId?: string
  /**
   * <p>同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。</p>
   */
  SyncStatus?: string
  /**
   * <p>最近一次同步错误摘要</p>
   */
  SyncError?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolGroup返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolGroupResponse {
  /**
   * <p>MCP Tool Group的详情</p>
   */
  Result?: AIGWToolGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 精确缓存 redis 配置
 */
export interface AIGWRedisConfig {
  /**
   * <p>Host</p>
   */
  Host?: string
  /**
   * <p>端口</p>
   */
  Port?: number
  /**
   * <p>用户名</p>
   */
  Username?: string
  /**
   * <p>密码</p>
   */
  Password?: string
  /**
   * <p>Redis配置ID</p>
   */
  RedisConfigId?: string
  /**
   * <p>Redis部署类型，如standalone（单机）、cluster（集群）</p>
   */
  Type?: string
}

/**
 * 可绑定自定义安全护栏的业务资源
 */
export interface CustomGuardrailBindableResource {
  /**
   * <p>业务资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>业务资源 ID</p>
   */
  ResourceId?: string
  /**
   * <p>业务资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>业务资源访问路径</p>
   */
  Path?: string
  /**
   * <p>数据面解析协议</p>
   */
  Protocol?: string
  /**
   * <p>该业务资源对应的全部 Kong Route ID，仅用于关联/排查；创建 Scope.Resources 时仍填业务 ResourceId。</p>
   */
  RouteIds?: Array<string>
  /**
   * <p>对应任一 Route 是否被其他自定义护栏策略占用；查询时传 PolicyId 可排除自身占用。</p>
   */
  Occupied?: boolean
  /**
   * <p>占用策略的可读名称及 ID，格式为 策略名称 (策略ID)，多个以逗号分隔；名称不可用时回退 ID，不应按此展示字段解析策略主键。</p>
   */
  OccupiedBy?: string
  /**
   * <p>资源当前是否可解析为受支持的绑定目标；与 Occupied 独立，选择时同时检查 Supported=true 且 Occupied=false。</p>
   */
  Supported?: boolean
  /**
   * <p>不支持绑定的原因</p>
   */
  UnsupportedReason?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMParamRewritesV2返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response {
  /**
   * <p>查询结果。未配置或配置不可读时不返回该字段。资源上仍是旧结构时，本次响应会转换成有序规则，不会改写已保存的配置。</p>
   */
  Result?: AIGWLLMParamRewriteConfigV2
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWLLMModelBillingCatalogs返回参数结构体
 */
export interface DescribeAIGWLLMModelBillingCatalogsResponse {
  /**
   * <p>模型计费目录查询结果。</p>
   */
  Result?: AIGWLLMModelBillingCatalogsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 网关意图路由配置
 */
export interface AIGWIntentRoute {
  /**
   * <p>意图识别模型id</p>
   */
  IntentModelServiceId: string
  /**
   * <p>置信度</p>
   */
  ConfidenceThreshold: number
  /**
   * <p>默认服务id</p>
   */
  DefaultModelServiceId: string
  /**
   * <p>规则</p>
   */
  Rules?: Array<AIGWIntentRouteRule>
  /**
   * <p>默认路由目标 DefaultModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  DefaultStandardModelName?: string
  /**
   * <p>执行意图识别的 IntentModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  IntentStandardModelName?: string
}

/**
 * 对于ScopeType为ALL/MAG时的时间窗
 */
export interface AIGWTimeWindowConfig {
  /**
   * <p>是否启用时间窗；false 表示不限制时间。</p>
   */
  Enabled?: boolean
  /**
   * <p>同一挂载点内的时间窗规则，满足任一规则即有效，最多 3 条。</p>
   */
  Rules?: Array<AIGWTimeWindowRule>
}

/**
 * AI网关 Basic Auth 凭证物料配置
 */
export interface AIGWBasicCredentialConfig {
  /**
   * <p>密码</p>
   */
  Password?: string
  /**
   * <p>用户名</p>
   */
  Username?: string
}

/**
 * AI 网关 MCP Server OAuth2 验签配置
 */
export interface AIGWGatewayVerifyOAuthConfig {
  /**
   * <p>令牌校验方式</p><p>枚举值：</p><ul><li>JWTJWKS： JWTJWKS</li><li>Introspection： Introspection</li></ul><p>切换方式后另一方式专属字段不生效</p>
   */
  VerifyMethod: string
  /**
   * <p>令牌签发者，校验 iss；VerifyMethod=JWTJWKS 时必填</p>
   */
  Issuer?: string
  /**
   * <p>JWKS 地址</p><p>入参限制：VerifyMethod=JWTJWKS 时必填</p>
   */
  JwksUri?: string
  /**
   * <p>校验 aud</p>
   */
  Audience?: string
  /**
   * <p>JWKS 缓存秒数，默认 3600，必须大于 0</p><p>默认值：3600</p>
   */
  JwksCacheTtl?: number
  /**
   * <p>令牌内省端点</p><p>入参限制：VerifyMethod=Introspection 时必填</p>
   */
  IntrospectionEndpoint?: string
  /**
   * <p>调用内省端点的 Client ID</p><p>入参限制：VerifyMethod=Introspection 时必填</p>
   */
  IntrospectionClientId?: string
  /**
   * <p>调用内省端点的 Client Secret</p><p>入参限制：VerifyMethod=Introspection 时必填</p><p>加密落库，查询时无论 Enable 状态均脱敏</p>
   */
  IntrospectionClientSecret?: string
  /**
   * <p>内省结果缓存秒数</p><p>默认值：60</p><p>0 表示不缓存</p>
   */
  IntrospectionCacheTtl?: number
  /**
   * <p>逗号分隔的 scope 白名单；令牌需命中其一，否则 401</p>
   */
  ScopeWhitelist?: string
  /**
   * <p>读取调用方令牌的 Header 名</p><p>默认值：Authorization</p>
   */
  TokenHeader?: string
}

/**
 * AI 网关中消费者组简要信息
 */
export interface AIGWConsumerGroupBrief {
  /**
   * <p>消费者组名称</p>
   */
  Name?: string
  /**
   * <p>消费者组Id</p>
   */
  ConsumerGroupId?: string
  /**
   * <p>消费者组（组织节点）的当前展示路径，可选。TokenUsageList 在网关版本不低于 3.9.8 时，从 Kong CP 当前目录补齐，用于展示当前直接所属组的位置；多父节点使用确定性路径。更早版本、无可用路径或未补齐此元数据的接口可省略；前端缺省时回退 Name。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumerGroupPath?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>查询开始时间戳</p><p>单位：秒</p>
   */
  StartTime: number
  /**
   * <p>查询结束时间戳</p><p>单位：秒</p>
   */
  EndTime: number
  /**
   * <p>聚合维度。枚举值：</p><ul><li>SecretKey：密钥</li><li>Model：模型</li><li>ModelAPI：模型 API</li><li>ModelService：模型服务</li><li>Consumer：消费者</li><li>ConsumerGroup：消费者组（组织节点）</li></ul><p>网关版本不低于 3.9.8 时，ConsumerGroup 表示消费者组（组织节点），按请求发生时的组织归属查询，包含节点自身及全部下属，仅支持 CLS。更早版本的 ConsumerGroup 保留原消费者组查询。OrganizationNode 已移除，传入返回 InvalidParameterValue。</p><p>可选，未传时保留原汇总及 TopConsumers；传入时 TopConsumers 为 []。</p>
   */
  Dimension?: string
  /**
   * <p>传入 Dimension 时支持：SecretKeyId、SecretKeyName、ModelName、ModelAPIId、ModelAPIName、ModelServiceId、ModelServiceName、ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName。</p><p>网关版本不低于 3.9.8 时，所有支持的 Dimension（包括可选 Dimension 未传）均支持 ConsumerGroupId、ConsumerGroupName，按请求发生时的消费者组及全部下属归属筛选历史日志，仅支持 CLS；不按当前组成员重算历史。ConsumerGroupId 必须为 UUID，允许显式查询已删除节点历史；ConsumerGroupName 从 Kong CP 当前目录按名称子串解析，包含同步、自定义、禁用及保留中的软删节点。同名节点保留各自身份。OrganizationNodeId / OrganizationNodeName 已移除，旧名称返回 InvalidParameterValue。</p><p>最多 10 项，Name 不重复；新版组筛选的每项 Values 为 1～50 个非空字符串，同项多个值为 OR。名称无匹配返回空结果。</p><p>未传 Dimension 时支持 ConsumerId、ConsumerGroupId、ConsumerGroupName；更早版本该模式仍仅支持 ConsumerId、ConsumerGroupId。更早版本组筛选保留当前成员算法。</p><p>组 ID 与组名称分别生成历史日志条件并做 AND；日志同时属于不同组时仍可匹配，不能预先对节点 ID 求交。同一请求只计一次。每个名称筛选最多展开 50 个节点，超过返回 InvalidParameterValue。</p>
   */
  Filters?: Array<Filter>
}

/**
 * RemoveCloudNativeAPIGatewayConsumerGroupAuth返回参数结构体
 */
export interface RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 网关Rerank场景最大文档数限制配置
 */
export interface AIGWRerankMaxDocumentsConfig {
  /**
   * <p>启用最大文档数限制</p>
   */
  EnableMaxDocuments: boolean
  /**
   * <p>Rerank场景最大文档数限制</p>
   */
  MaxDocumentValue?: number
}

/**
 * Key/Value结构
 */
export interface KeyValue {
  /**
   * 条件的Key
   */
  Key?: string
  /**
   * 条件的Value
   */
  Value?: string
}

/**
 * 模型API 缓存配置
 */
export interface AIGWLLMCacheConfig {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>是否启用</p>
   */
  Enable?: boolean
  /**
   * <p>精确缓存配置</p>
   */
  ExactCache?: AIGWExactCacheConfig
  /**
   * <p>语义缓存配置</p>
   */
  SemanticCache?: AIGWSemanticCacheConfig
  /**
   * <p>开启缓存隔离</p>
   */
  EnableCacheIsolation?: boolean
  /**
   * <p>缓存隔离维度</p>
   */
  CacheIsolationDimension?: string
  /**
   * <p>仅缓存成功请求</p>
   */
  CacheOnlySuccess?: boolean
  /**
   * <p>缓存header标识</p>
   */
  CacheHeaderIndicator?: boolean
  /**
   * <p>缓存类型列表</p>
   */
  CacheTypes?: Array<string>
  /**
   * <p>创建时间</p><p>参数格式：yyyy-MM-dd HH-mm-ss</p>
   */
  CreateTime?: string
  /**
   * <p>修改时间</p><p>参数格式：yyyy-MM-dd HH-mm-ss</p>
   */
  ModifyTime?: string
}

/**
 * AI数据源列表
 */
export interface CNAPIGwAIServiceSourceList {
  /**
   * <p>MCP服务列表</p>
   */
  DataList?: Array<CNAPIGwAIServiceSource>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
}

/**
 * DescribeCloudNativeAPIGatewayCertificates请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCertificatesRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>列表数量</p>
   */
  Limit?: number
  /**
   * <p>列表offset</p>
   */
  Offset?: number
  /**
   * <p>过滤条件，多个过滤条件之间是与的关系，支持BindDomain ，Name</p>
   */
  Filters?: Array<ListFilter>
  /**
   * <p>证书类型</p><p>枚举值：</p><ul><li>SVR： 服务证书</li><li>CA： CA证书</li></ul>
   */
  CertType?: string
  /**
   * <p>证书用途</p><p>枚举值：</p><ul><li>SERVER： 用作服务端证书</li><li>CLIENT： 用作客户端证书</li></ul>
   */
  CertUsage?: string
}

/**
 * 删除云原生API网关响应结果。
 */
export interface DeleteCloudNativeAPIGatewayResult {
  /**
   * <p>云原生网关ID。</p>
   */
  GatewayId?: string
  /**
   * <p>云原生网关状态。</p>
   */
  Status?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
}

/**
 * AI 网关 ACL 授权主体（Consumer / ConsumerGroup 共用结构），用于响应中回显 Id + Name，减少前端多次查询调用
 */
export interface AIGWACLSubject {
  /**
   * <p>鉴权主体ID</p>
   */
  Id?: string
  /**
   * <p>鉴权主体名称</p>
   */
  Name?: string
}

/**
 * 数据库映射配置
 */
export interface AIGWDBMappingConfig {
  /**
   * <p>映射模式</p><p>枚举值：</p><ul><li>table： 表级</li><li>database： 库级</li></ul>
   */
  Mode?: string
  /**
   * <p>数据库服务来源 ID</p>
   */
  SourceId?: string
  /**
   * <p>绑定的库名</p>
   */
  Database?: string
  /**
   * <p>来源显示名</p>
   */
  SourceName?: string
}

/**
 * CreateCloudNativeAPIGatewayMCPRoute请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPRouteRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>Header匹配规则</p>
   */
  HeaderMatch?: Array<AIGWHeaderRule>
  /**
   * <p>http method</p>
   */
  Methods?: Array<string>
  /**
   * <p>路由名称</p>
   */
  Name?: string
  /**
   * <p>路径</p>
   */
  Path?: string
  /**
   * <p>路径匹配规则</p><p>枚举值：</p><ul><li>Exact： 精确</li><li>Prefix： 前缀</li><li>Regex： 正则</li></ul>
   */
  PathMatchType?: string
  /**
   * <p>route优先级</p>
   */
  Priority?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolListRequest {
  /**
   * <p>实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务 id</p>
   */
  ServerId: string
  /**
   * <p>条数</p><p>取值范围：[1, 100]</p>
   */
  Limit: number
  /**
   * <p>开始位置</p><p>取值范围：[1, 100000]</p>
   */
  Offset: number
  /**
   * <p>过滤Tool类型（不传为不过滤）</p><p>枚举值：</p><ul><li>DB： 数据库表映射</li><li>HTTP： 其余</li></ul>
   */
  Type?: string
}

/**
 * CreateCloudNativeAPIGateway返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayResponse {
  /**
   * <p>创建云原生API网关实例响应结果。</p>
   */
  Result?: CreateCloudNativeAPIGatewayResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelService请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelServiceRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型服务 ID，全局唯一标识。</p>
   */
  ModelServiceId: string
  /**
   * <p>修改服务名称，长度2-50字符，支持中英文、数字、下划线。</p>
   */
  Name?: string
  /**
   * <p>修改默认模型，模型选择方式为 Specify 时必填。</p>
   */
  DefaultModel?: string
  /**
   * <p>修改模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。</p>
   */
  ModelSelector?: string
  /**
   * <p>修改开启模型降级，模型选择方式为 Specify 时必填。</p>
   */
  EnableModelFallback?: boolean
  /**
   * <p>修改可以配置备用模型规则，EnableSpecifyModelFallback 为 true 时必填。</p>
   */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule
  /**
   * <p>修改开启模型参数校验，是否校验客户端传递的 model 参数, 模型选择方式为 PassThrough 时必填</p>
   */
  EnableModelParamCheck?: boolean
  /**
   * <p>修改模型检验信息，EnableModelParamCheck 为 true 时必填。</p>
   */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo
  /**
   * <p>修改描述。</p>
   */
  Description?: string
  /**
   * <p>修改模型服务地址</p>
   */
  UpstreamURL?: string
  /**
   * <p>连接超时时间取值范围：[1, 3600000]单位：毫秒默认值：10000</p>
   */
  ConnectTimeout?: number
  /**
   * <p>写入超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000</p>
   */
  WriteTimeout?: number
  /**
   * <p>读取超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000</p>
   */
  ReadTimeout?: number
  /**
   * <p>重试次数取值范围：[0, 5]单位：次默认值：0</p>
   */
  Retries?: number
  /**
   * <p>路径拼接模式枚举值：FixedPath： 固定路径AutoConcat： 自动拼接</p>
   */
  UpstreamUrlMode?: string
  /**
   * <p>SNI</p>
   */
  SNI?: string
  /**
   * <p>模型服务级别的配额上限（RPM/TPM）。需要网关版本 ≥ 3.9.4。</p>
   */
  QuotaLimit?: AIGWLLMQuotaLimit
  /**
   * <p>标签</p>
   */
  Tags?: Array<string>
  /**
   * <p>参数改写规则</p>
   */
  ModelRewriteRules?: Array<AIGWModelRewriteRule>
  /**
   * <p>外部服务来源ID</p>
   */
  ExternalInstanceId?: string
  /**
   * <p>其他参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>密钥轮转开关</p>
   */
  KeyRotationEnabled?: boolean
  /**
   * <p>密钥轮转周期单位：天数</p>
   */
  KeyRotationPeriodDays?: number
  /**
   * <p>来源服务 ID。</p>
   */
  SourceId?: string
  /**
   * <p>命名空间。</p>
   */
  Namespace?: string
  /**
   * <p>服务名称。</p>
   */
  ServiceName?: string
  /**
   * <p>协议类型，如 OpenAI、Custom。</p>
   */
  Protocol?: string
  /**
   * <p>自定义供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>模型自定义供应商 ID</p>
   */
  CustomProviderId?: string
  /**
   * <p>负载均衡配置</p>
   */
  LoadBalanceConfig?: AIGWLoadBalanceConfig
  /**
   * <p>智能负载均衡配置</p>
   */
  SmartBalance?: AIGWSmartBalanceConfig
  /**
   * <p>内容长度限制配置</p>
   */
  LengthLimitConfig?: AIGWLengthLimitConfig
}

/**
 * 分组列表
 */
export interface CNAPIGwConsumerGroupList {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 消费者分组信息
   */
  ConsumerGroups?: Array<CNAPIGwConsumerGroup>
}

/**
 * ModifyCloudNativeAPIGatewayMCPServer请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>展示名字</p>
   */
  DisplayName: string
  /**
   * <p>服务 id</p>
   */
  ServerId: string
  /**
   * <p>后端类型</p><p>枚举值：</p><ul><li>MCPRegistry： mcp 注册中心</li><li>Registry： 普通注册中心</li><li>HostIP： 域名或ip</li><li>VirtualMCPServer： 虚拟MCPServer</li><li>DNS： 私有域名</li><li>Kubernetes： Kubernetes服务</li><li>Database： 数据库</li></ul>
   */
  UpstreamType: string
  /**
   * <p>超时时间，单位ms，最大60000</p>
   */
  Timeout?: number
  /**
   * <p>重试次数，最大3次</p>
   */
  RetryCount?: number
  /**
   * <p>注册中心来源信息</p>
   */
  UpstreamInfo?: AIGWMCPUpstreamInfo
  /**
   * <p>会话配置</p>
   */
  SessionConfig?: AIGWMCPSessionConfig
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>是否启用健康检查</p>
   */
  EnableHealthCheck?: boolean
  /**
   * <p>健康检查配置</p>
   */
  HealthCheck?: AIGWHealthCheckSetting
  /**
   * <p>是否开启保留原Host功能</p>
   */
  PreserveHost?: boolean
  /**
   * <p>日志配置</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>服务级参数改写配置</p>
   */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig
  /**
   * <p>Rest2MCP类型服务，响应格式</p><p>枚举值：</p><ul><li>application/json： json格式</li><li>text/event-stream： 流式传输</li></ul>
   */
  ResponseContentType?: string
  /**
   * <p>数据库映射配置</p>
   */
  MappingConfig?: AIGWDBMappingConfig
}

/**
 * MCP Server 列表
 */
export interface AIGWMCPServerList {
  /**
   * <p>总数</p>
   */
  TotalCount: number
  /**
   * <p>mcp server 数据列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataList?: Array<AIGWMCPServer>
}

/**
 * AI网关 JWT 凭证物料配置
 */
export interface AIGWJWTCredentialConfig {
  /**
   * <p>签名算法，取值：HS256 HS384 HS512 RS256 RS384 RS512 ES256 ES384 ES512</p>
   */
  Algorithm: string
  /**
   * <p>JWT 消费者标识，iss claim</p>
   */
  Key: string
  /**
   * <p>RS/ES PEM 格式公钥，仅 Algorithm 为 RS256/RS384/RS512/ES256/ES384/ES512 时必填；HS* 时留空</p>
   */
  RSAPublicKey?: string
  /**
   * <p>HS 对称密钥，仅 Algorithm 为 HS256/HS384/HS512 时必填；RS/ES* 时留空</p>
   */
  Secret?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelPriceList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelPriceListRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * 过滤条件，Name支持Provider、PriceType、PriceUnit、CustomProviderName、CustomProviderId、SceneType；SceneType仅作分类，不改变价格唯一身份。
   */
  Filters?: Array<Filter>
  /**
   * <p>模型服务/模型供应商 关键字模糊查询</p>
   */
  Keyword?: string
  /**
   * <p>分页查询限制</p>
   */
  Limit?: number
  /**
   * <p>分页查询偏移量</p>
   */
  Offset?: number
  /**
   * 是否仅返回可应用官方价的单价。可选且不设置默认值；显式传入优先于旧拼写OnlyAppliableOfficialPrice，包括false。
   */
  OnlyApplicableOfficialPrice?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheOverview请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest {
  /**
   * <p>网关实例</p>
   */
  GatewayId: string
}

/**
 * 资源端 OIDC 认证插件配置
 */
export interface AIGWOIDCAuthPluginConfig {
  /**
   * <p>目标受众</p>
   */
  Audience?: string
  /**
   * <p>是否BearerOnly</p><p>目前只能为true</p>
   */
  BearerOnly?: boolean
  /**
   * <p>授权范围</p>
   */
  Scopes?: Array<string>
  /**
   * <p>消费者标识</p>
   */
  ConsumerClaim?: string
  /**
   * <p>认证域</p>
   */
  Realm?: string
  /**
   * <p>超时时间</p>
   */
  Timeout?: number
  /**
   * <p>令牌端点认证方法</p><p>枚举值：</p><ul><li>client_secret_post： client_secret_post</li><li>client_secret_basic： client_secret_basic</li><li>private_key_jwt： private_key_jwt</li></ul>
   */
  TokenEndpointAuthMethod?: string
  /**
   * <p>令牌内省端点</p>
   */
  IntrospectionEndpoint?: string
  /**
   * <p>令牌内省端点认证方法</p><p>枚举值：</p><ul><li>client_secret_basic： client_secret_basic</li><li>client_secret_post： client_secret_post</li></ul>
   */
  IntrospectionEndpointAuthMethod?: string
  /**
   * <p>签发者地址</p>
   */
  IssuerURL?: string
  /**
   * <p>客户端 ID</p>
   */
  ClientId?: string
  /**
   * <p>客户端密钥</p>
   */
  ClientSecret?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPTool请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>工具名字</p>
   */
  Name: string
  /**
   * <p>路径</p>
   */
  Path: string
  /**
   * <p>报文格式</p>
   */
  ContentType: string
  /**
   * <p>请求方法</p><p>枚举值：</p><ul><li>GET： GET</li><li>PUT： PUT</li><li>POST： POST</li><li>DELETE： DELETE</li><li>PATCH： PATCH</li></ul>
   */
  Method: string
  /**
   * <p>展示</p>
   */
  DisplayName?: string
  /**
   * <p>输入参数</p>
   */
  InputParams?: Array<CNAPIGwMCPToolParam>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>tool版本</p>
   */
  ToolVersion?: string
}

/**
 * 自定义安全护栏策略列表过滤条件
 */
export interface CustomGuardrailPolicyFilter {
  /**
   * <p>过滤字段：Enabled、Direction、HandleAction、BindType、SyncStatus；名称区分大小写。Direction 使用 input/output/both。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>至少一个字符串值；同一过滤项内多个值为 OR，不同过滤项之间为 AND。例如 Enabled 的值为字符串 "true"，不是布尔值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<string>
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPI请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelAPIRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型 API 名称，最长 60 字符。同一网关下唯一。</p>
   */
  Name: string
  /**
   * <p>业务场景。</p><p>枚举值：</p><ul><li>Chat：聊天</li><li>Image：图像（需要网关版本 ≥ 3.9.3）</li></ul>
   */
  SceneType: string
  /**
   * <p>请求协议（小写）。当前仅支持：</p><ul><li>openai</li></ul>
   */
  RequestProtocol: string
  /**
   * <p>关联的模型服务 ID 列表，长度 1-10。</p><p>注：字段名建议改为 ModelServiceIds，当前保留用于兼容。</p>
   */
  ListModelServiceId: Array<string>
  /**
   * <p>路由列表，至少 1 条。每条包含 Methods/Paths/Hosts 等 Kong 路由属性。</p>
   */
  RouteList: Array<DefaultKongRoute>
  /**
   * <p>统一前缀路径（可选）。例如 /v1/openai。</p>
   */
  BasePath?: string
  /**
   * <p>模型 API 描述。最长 200 字符。</p>
   */
  Description?: string
  /**
   * 多模型服务路由策略。AUTO 智能压缩通过 AutoRouteConfig.CompressionEnabled 控制；修改路由为整体替换，不传此开关视为关闭智能压缩。
   */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute
  /**
   * <p>Header 路由匹配规则。当前仅支持 Operator=exact。</p>
   */
  MatchHeaders?: Array<AIGWKVMatch>
  /**
   * <p>是否启用跨服务 Fallback。开启后需提供 CrossServiceFallbackConfig。</p>
   */
  EnableCrossServiceFallback?: boolean
  /**
   * <p>跨服务 Fallback 配置。EnableCrossServiceFallback=true 时必填。</p>
   */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig
  /**
   * <p>标签过滤策略。需要网关版本 ≥ 3.9.4。</p>
   */
  TagFilter?: AIGWTagFilter
  /**
   * <p>日志输出配置（请求/响应 payload 落 LLM Log）。需要网关版本 ≥ 3.9.4。</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>Rerank场景最大文档数高级配置</p>
   */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig
  /**
   * 敏感信息路由配置。PolicyIds 可选择已启用且生效范围覆盖本模型 API 的内容安全策略，最多 10 个，不得重复。
   */
  SensitiveWordRoute?: AIGWSensitiveWordRoute
  /**
   * <p>请求优先级调度配置</p>
   */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig
  /**
   * <p>按请求体顶层 model 字段选择模型 API 的入口路由配置。传入对象即启用，ModelNames 须为非空列表；不传表示不启用。仅用于 Chat 场景下受支持的 POST 路由：openai 协议的 /v1/chat/completions、/v1/responses，或 anthropic 协议的 /v1/messages。公有云要求网关版本不低于 3.9.8，TCS 要求不低于 3.9.6。</p>
   */
  ModelNameRoute?: AIGWModelNameRoute
  /**
   * <p>单模型 API 的顶层标准模型名称。仅当 ListModelServiceId 包含一个模型服务且未配置 ModelServiceRoute 时可设置；多模型场景应在对应路由或降级条目中配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumerList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerListRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>页显示条数，最大20</p>
   */
  Limit: number
  /**
   * <p>起始位置</p>
   */
  Offset: number
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPServer： MCP服务</li></ul>
   */
  ResourceType?: string
  /**
   * <p>仅查询指定同步源产生的消费者。</p>
   */
  SyncSourceId?: string
  /**
   * <p>仅查询不属于外部同步源的消费者；不能与 SyncSourceId 同时设置。</p>
   */
  WithoutSyncSource?: boolean
  /**
   * <p>消费者来源筛选：manual / sync（小写），与现有控制面校验一致。</p>
   */
  Origin?: string
  /**
   * <p>目录消费者状态筛选：active / disabled / soft_deleted（小写）。</p>
   */
  Status?: string
}

/**
 * DescribeAIGWCustomGuardrailCapabilities返回参数结构体
 */
export interface DescribeAIGWCustomGuardrailCapabilitiesResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DescribeAIGWCustomGuardrailCapabilitiesResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回kong的服务和路由列表
 */
export interface KongServiceWithRoutes {
  /**
   * 服务及路由列表
   */
  ServiceList?: Array<KongServiceRoute>
  /**
   * 总数
   */
  TotalCount?: number
}

/**
 * CreateCloudNativeAPIGatewayConsumer请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayConsumerRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>消费者名称，最长 60 字符。同一网关下唯一。</p>
   */
  Name: string
  /**
   * <p>优先级</p><p>枚举值：</p><ul><li>High： 高优</li><li>Medium： 中优</li><li>Low： 低优</li></ul>
   */
  Priority?: string
  /**
   * <p>消费者描述。最长 200 字符。</p>
   */
  Description?: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
  /**
   * <p>仅 CustomOrganization 使用 Active 或 Disabled，默认 Active。Legacy 不新增状态行为。</p>
   */
  Status?: string
  /**
   * <p>密钥关联方式，三选一枚举。不传时兼容老逻辑（等价于 None 或 Existing，取决于是否传 SecretKeyId）</p><p>枚举值：</p><ul><li>Existing： 选择已有密钥</li><li>AutoGenerate： 自动生成并关联密钥</li><li>None： 暂不关联密钥</li></ul><p>默认值：None</p>
   */
  SecretBindType?: string
  /**
   * <p>自动生成密钥的参数体。仅当 SecretBindType=&quot;AutoGenerate&quot; 时必填，其他分支禁止携带，否则返回 InvalidParameterValue.CreateError。</p>
   */
  AutoSecretKey?: AutoSecretKey
}

/**
 * LLM 模型 API
 */
export interface CloudNativeAPIGatewayLLMModelAPI {
  /**
   * <p>模型 API ID。</p>
   */
  Id?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>AI 网关 LLM 模型 API 的唯一标识名称，格式规则：2-50 字符，支持英文、数字、下划线。</p>
   */
  Name?: string
  /**
   * <p>选择业务场景,xa0 选项：Chat（聊天）。</p>
   */
  SceneType?: string
  /**
   * <p>业务场景对应的请求协议，选项：OpenAI（目前只支持 OpenAI）。</p>
   */
  RequestProtocol?: string
  /**
   * <p>路由列表</p>
   */
  RouteList?: Array<DefaultKongRoute>
  /**
   * <p>为API设置统一的前缀，格式：以/开头，支持字母、数字、短横线。</p>
   */
  BasePath?: string
  /**
   * <p>路径简化，<br>启用时：客户端请求路径 → 移除Base Path → 后端接收简洁路径<br>禁用时：客户端请求路径 → 完整传递给后端。</p>
   */
  StripPath?: boolean
  /**
   * <p>模型 API 的相关描述。</p>
   */
  Description?: string
  /**
   * <p>模型服务Id</p>
   */
  ModelServiceId?: string
  /**
   * <p>模型服务名称</p>
   */
  ModelServiceName?: string
  /**
   * <p>模型服务路由策略（是指如何路由到模型服务）</p>
   */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute
  /**
   * <p>HTTP 请求头匹配规则，用于按请求头路由到不同模型服务。</p>
   */
  MatchHeaders?: Array<AIGWKVMatch>
  /**
   * <p>是否开启跨服务fallback</p>
   */
  EnableCrossServiceFallback?: boolean
  /**
   * <p>跨服务fallback配置详情</p>
   */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig
  /**
   * <p>是否展示模型API</p>
   */
  DescribeCloudNativeAPIGatewayLLMModelAPI?: boolean
  /**
   * <p>标签</p>
   */
  TagFilter?: AIGWTagFilter
  /**
   * <p>日志显示相关开关</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>日志脱敏规则</p>
   */
  LogDesensitizeConfig?: AIGWLogDesensitizeConfig
  /**
   * <p>转发脱敏规则</p>
   */
  ForwardDesensitizeConfig?: AIGWForwardDesensitizeConfig
  /**
   * <p>rerank documents 上限</p>
   */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig
  /**
   * <p>敏感词路由配置</p>
   */
  SensitiveWordRoute?: AIGWSensitiveWordRoute
  /**
   * <p>消费者组模型范围</p>
   */
  ConsumerGroupModelScopes?: Array<AIGWAuthModelScopeItem>
  /**
   * <p>消费者继承的模型范围</p>
   */
  ConsumerInheritModelScope?: AIGWConsumerModelScope
  /**
   * <p>消费者模型范围</p>
   */
  ConsumerDirectModelScopes?: Array<AIGWAuthModelScopeItem>
  /**
   * <p>消费者密钥模型范围</p>
   */
  SecretKeyModelScopes?: Array<AIGWAuthModelScopeItem>
  /**
   * <p>请求优先级配置</p>
   */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig
  /**
   * <p>模型API是否支持Playground调试</p>
   */
  PlaygroundAvailable?: boolean
  /**
   * <p>模型 API 当前配置的入口模型名路由规则，根据请求体顶层 model 字段匹配 ModelNames 中的名称或别名；未配置时不启用该入口路由规则。</p>
   */
  ModelNameRoute?: AIGWModelNameRoute
  /**
   * <p>单模型 API 当前配置的顶层标准模型名称，仅适用于其关联的 TIONE 模型服务；为空表示未配置。多模型场景的标准模型名称在各路由或降级条目中返回。</p>
   */
  StandardModelName?: string
}

/**
 * 自定义安全护栏业务资源引用
 */
export interface CustomGuardrailResourceRefInput {
  /**
   * <p>被审核的业务资源类型：model_api 模型 API；mcp_server MCP Server（当前支持 Streamable HTTP）；agent_api Agent API（当前支持 A2A）。</p>
   */
  ResourceType: string
  /**
   * <p>上述类型的管控业务资源 ID，可从 DescribeAIGWCustomGuardrailBindableResources 获取；不是审核引擎 ServiceId，也不是 Kong RouteId。请原样使用接口返回 ID。</p>
   */
  ResourceId: string
}

/**
 * AI网关配额
 */
export interface AIGWQuota {
  /**
   * <p>Id</p>
   */
  Id?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Consumer： 消费者</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源 id</p>
   */
  ResourceId?: string
  /**
   * <p>资源名字</p><p>如消费者名字</p>
   */
  ResourceName?: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： 总 token</li><li>Cost： 成本</li></ul>
   */
  QuotaType?: string
  /**
   * <p>配额周期单位</p><p>枚举值：</p><ul><li>Day： 天</li><li>Week： 周</li><li>Month： 月</li></ul>
   */
  PeriodUnit?: string
  /**
   * <p>配额</p>
   */
  QuotaLimit?: number
  /**
   * <p>启用</p>
   */
  Enabled?: boolean
  /**
   * <p>创建时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  ModifyTime?: string
  /**
   * <p>配额类型，手动配额还是默认配额</p>
   */
  Source?: string
  /**
   * <p>配额超限行为</p><p>枚举值：</p><ul><li>Reject： 拒绝请求</li><li>AllowOverage： 允许超支</li></ul>
   */
  ExceedAction?: string
  /**
   * <p>缓存是否计入限额</p><p>枚举值：</p><ul><li>Full： 全量计入</li><li>Exclude： 不计入网关缓存命中部分</li></ul>
   */
  CacheHitStat?: string
  /**
   * <p>超限比例</p><p>Consumer 的超量百分比，指定模型服务配额默认为0；ConsumerGroup 固定为 0。</p>
   */
  ExceedPercentage?: number
  /**
   * <p>设置超限</p><p>是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用，指定模型服务的配额必须为false；ConsumerGroup 必须为 false。</p>
   */
  SetExceedPercentage?: boolean
  /**
   * <p>Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）</p><p>枚举值：</p><ul><li>All： 全部</li><li>Specified： 指定</li></ul><p>默认值：All</p>
   */
  Scope?: string
  /**
   * <p>Consumer粒度配额的资源类型，如“模型服务”</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li></ul><p>默认值：ModelService</p>
   */
  SubResourceType?: string
  /**
   * <p>Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数</p>
   */
  SubResourceCount?: number
  /**
   * <p>消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。</p>
   */
  ConsumerGroupPath?: string
  /**
   * <p>消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。</p>
   */
  ConsumerGroupActive?: boolean
  /**
   * <p>兼容用量字段。Cost 为向下取整的整数元；TotalToken 单位为 token；RequestCount 单位为次。精确显示优先使用 UsedExact。</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  Used?: number
  /**
   * <p>精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedExact?: number
  /**
   * <p>使用率</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  UsageRate?: number
  /**
   * <p>预警级别</p><p>枚举值：</p><ul><li>Normal： 正常</li><li>Warning： 预警</li><li>NearLimit： 临近超限</li><li>Exceeded： 超限</li></ul> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  AlarmLevel?: string
  /**
   * <p>关联消费者密钥数量。ConsumerGroup 规则固定为 0。</p>
   */
  SecretKeyCount?: number
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverEnabled?: boolean
  /**
   * <p>月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 &gt;0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段</p>
   */
  QuotaCarryOverLimit?: number
  /**
   * <p>本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0</p>
   */
  QuotaCarryInAmount?: number
  /**
   * <p>本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响</p>
   */
  EffectiveLimit?: number
  /**
   * <p>用户配额的用量状态。Available 表示指定用户的用量可读，Unavailable 表示暂时无法读取，NotApplicable 表示每个用户模板没有单一用量。仅用户配额返回。</p>
   */
  UsageStatus?: string
  /**
   * <p>用户范围。Each 表示每个用户独立计量，Specified 表示指定用户。仅用户配额返回。</p>
   */
  UserScope?: string
  /**
   * <p>规范化后的用户 ID，区分大小写。仅指定用户配额返回。</p>
   */
  UserId?: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolGroup请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolGroupRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId: string
}

/**
 * AddCloudNativeAPIGatewayAuthResourceToConsumerGroup返回参数结构体
 */
export interface AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LLM 模型 API 列表
 */
export interface ListCloudNativeAPIGatewayLLMModelAPI {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * AI 网关模型 API 列表。
   */
  DataList?: Array<CloudNativeAPIGatewayLLMModelAPI>
}

/**
 * 获取云原生API网关基础信息响应结果。
 */
export interface DescribeCloudNativeAPIGatewayResult {
  /**
   * <p>云原生API网关ID。</p>
   */
  GatewayId?: string
  /**
   * <p>云原生API网关状态。</p>
   */
  Status?: string
  /**
   * <p>云原生API网关名。</p>
   */
  Name?: string
  /**
   * <p>云原生API网关类型。</p>
   */
  Type?: string
  /**
   * <p>实例版本：</p><ul><li>2.4.1</li><li>2.5.1</li></ul>
   */
  GatewayVersion?: string
  /**
   * <p>云原生API网关节点信息。</p>
   */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig
  /**
   * <p>云原生API网关vpc配置。</p>
   */
  VpcConfig?: CloudNativeAPIGatewayVpcConfig
  /**
   * <p>云原生API网关描述。</p>
   */
  Description?: string
  /**
   * <p>云原生API网关创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>实例的标签信息</p>
   */
  Tags?: Array<InstanceTagInfo>
  /**
   * <p>是否开启 cls 日志</p>
   */
  EnableCls?: boolean
  /**
   * <p>付费模式，0表示后付费，1预付费</p>
   */
  TradeType?: number
  /**
   * <p>实例版本，当前支持开发版、标准版、专业版【TRIAL、STANDARD、PROFESSIONAL】</p>
   */
  FeatureVersion?: string
  /**
   * <p>公网出流量带宽，[1,2048]Mbps</p>
   */
  InternetMaxBandwidthOut?: number
  /**
   * <p>自动续费标记，0表示默认状态(用户未设置，即初始状态)；<br>1表示自动续费，2表示明确不自动续费(用户设置)，若业务无续费概念或无需自动续费，需要设置为0</p>
   */
  AutoRenewFlag?: number
  /**
   * <p>到期时间，预付费时使用</p>
   */
  CurDeadline?: string
  /**
   * <p>隔离时间，实例隔离时使用</p>
   */
  IsolateTime?: string
  /**
   * <p>是否开启客户端公网。</p>
   */
  EnableInternet?: boolean
  /**
   * <p>实例实际的地域信息</p>
   */
  EngineRegion?: string
  /**
   * <p>Ingress class名称</p>
   */
  IngressClassName?: string
  /**
   * <p>公网计费方式。可选取值 BANDWIDTH | TRAFFIC ，表示按带宽和按流量计费。</p>
   */
  InternetPayMode?: string
  /**
   * <p>云原生API网关小版本号</p>
   */
  GatewayMinorVersion?: string
  /**
   * <p>实例监听的端口信息</p>
   */
  InstancePort?: InstancePort
  /**
   * <p>公网CLB默认类型</p>
   */
  LoadBalancerType?: string
  /**
   * <p>公网IP地址列表</p>
   */
  PublicIpAddresses?: Array<string>
  /**
   * <p>是否开启删除保护</p>
   */
  DeleteProtect?: boolean
  /**
   * <p>表示可以升级的版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvailableVersions?: Array<string>
  /**
   * <p>网关可以升级的版本号列表</p>
   */
  AvailableUpgradeVersions?: Array<string>
  /**
   * <p>是否提示可升级</p>
   */
  AvailableUpgrade?: boolean
  /**
   * <p>可回退的版本</p>
   */
  AvailableRollbackVersion?: string
  /**
   * <p>强制跳转HTTPS开关</p>
   */
  ForceHTTPSRedirect?: boolean
  /**
   * <p>内网IP地址列表</p>
   */
  PrivateIpAddresses?: Array<string>
}

/**
 * AI 网关日志脱敏配置
 */
export interface AIGWLogDesensitizeConfig {
  /**
   * <p>日志脱敏配置总开关</p>
   */
  Enabled: boolean
  /**
   * <p>内置规则类型：Phone、IdCard、BankCard、Email、IP、Name</p>
   */
  PredefinedRuleTypes?: Array<string>
  /**
   * <p>自定义规则，最多 20 条</p>
   */
  CustomRules?: Array<AIGWCustomDesensitizeRule>
  /**
   * <p>脱敏方向：Request、Response；为空时默认两者</p>
   */
  Scope?: Array<string>
}

/**
 * 配额规则中，某资源对象的指定子资源信息。如资源对象“模型服务”的“指定模型服务”的信息。当Scope=Specified 必填（1~50 项，msvc_id 不重复，QuotaLimit>0）；Scope=All 必须为空。
 */
export interface AIGWQuotaSubItem {
  /**
   * <p>子资源 ID（如：模型服务 ID）</p>
   */
  SubResourceId: string
  /**
   * <p>该子资源独立配额上限，必须 &gt; 0；单位与 QuotaType 对齐（Cost=元 TotalToken=tokens RequestCount=次）</p>
   */
  QuotaLimit?: number
}

/**
 * 云原生网关MCP会话配置
 */
export interface AIGWMCPSessionConfig {
  /**
   * <p>会话存储类型</p><p>枚举值：</p><ul><li>memory： 内存</li><li>redis： redis</li></ul>
   */
  SessionStorage?: string
  /**
   * <p>Redis配置</p>
   */
  RedisConfig?: AIGWRedisConfig
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelService返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelServiceResponse {
  /**
   * <p>是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolGroupToolList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId: string
  /**
   * <p>搜索的关键字</p>
   */
  Keyword?: string
  /**
   * <p>分页参数</p>
   */
  Limit?: number
  /**
   * <p>分页参数</p>
   */
  Offset?: number
}

/**
 * AI 网关意图路由规则
 */
export interface AIGWIntentRouteRule {
  /**
   * <p>意图编码</p><p>枚举值：</p><ul><li>Coder： 代码编写</li><li>Math： 数学计算</li><li>Translation： 翻译</li><li>Flash： 快速问答</li><li>Complex： 复杂推理</li></ul>
   */
  IntentCode?: string
  /**
   * <p>模型服务id</p>
   */
  ModelServiceId?: string
  /**
   * <p>意图ID</p>
   */
  IntentId?: string
  /**
   * <p>意图名称</p>
   */
  IntentName?: string
  /**
   * <p>当前意图路由规则中目标 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
  /**
   * <p>意图路由的二级路由配置</p>
   */
  Target?: AIGWIntentRouteTarget
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolImportTask返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse {
  /**
   * <p>导入任务的进度</p>
   */
  Result?: CNAPIGwMCPToolImportTaskResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关配额列表
 */
export interface AIGWQuotaList {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>配额列表</p>
   */
  DataList?: Array<AIGWQuota>
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolsFromFile请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest {
  /**
   * <p>OpenAPI文件内容</p>
   */
  Content: string
  /**
   * <p>文件内容格式</p>
   */
  Format: string
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  MCPServerId: string
}

/**
 * Kong Upstream中的Target
 */
export interface KongTarget {
  /**
   * <p>目标主机地址</p>
   */
  Host: string
  /**
   * <p>端口</p>
   */
  Port: number
  /**
   * <p>权重</p>
   */
  Weight: number
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>Target 对应的 CVM 实例 ID。查询时由网关按 Target IP 在当前 VPC 反查得到；非 CVM 后端为空。</p>
   */
  CvmInstanceId?: string
  /**
   * <p>CVM实例名称</p>
   */
  CvmInstanceName?: string
  /**
   * <p>健康状态</p>
   */
  Health?: string
  /**
   * <p>Target ID</p>
   */
  Id?: string
  /**
   * <p>Target的来源</p>
   */
  Source?: string
  /**
   * <p>target标签</p>
   */
  Tags?: Array<string>
}

/**
 * 自定义审核响应字段映射
 */
export interface CustomGuardrailFieldMappingInput {
  /**
   * <p>必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。</p>
   */
  HitFieldPath: string
  /**
   * <p>必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。</p>
   */
  HitValue: string
  /**
   * <p>BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。</p>
   */
  MessageFieldPath?: string
  /**
   * <p>RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。</p>
   */
  RewriteFieldPath?: string
}

/**
 * 新建MCP路由结果
 */
export interface AIGWCreateMCPRouteResult {
  /**
   * <p>路由ID</p>
   */
  RouteId?: string
  /**
   * <p>结果</p>
   */
  Success?: boolean
}

/**
 * 键值对
 */
export interface KVMapping {
  /**
   * 键值映射的键
   */
  Key?: string
  /**
   * 键值映射的值
   */
  Value?: string
}

/**
 * ApplyCloudNativeAPIGatewayLLMCache请求参数结构体
 */
export interface ApplyCloudNativeAPIGatewayLLMCacheRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
  /**
   * <p>是否开启</p>
   */
  Enable: boolean
  /**
   * <p>精确缓存配置</p>
   */
  ExactCache?: AIGWExactCacheConfig
  /**
   * <p>语义缓存配置</p>
   */
  SemanticCache?: AIGWSemanticCacheConfig
  /**
   * <p>是否开启缓存隔离</p>
   */
  EnableCacheIsolation?: boolean
  /**
   * <p>缓存隔离维度</p><p>枚举值：</p><ul><li>Consumer：按消费者隔离</li><li>ConsumerGroup：按消费者组隔离</li></ul>
   */
  CacheIsolationDimension?: string
  /**
   * <p>只缓存成功的请求</p>
   */
  CacheOnlySuccess?: boolean
  /**
   * <p>缓存请求头</p>
   */
  CacheHeaderIndicator?: boolean
}

/**
 * DescribeAIGWMAGList请求参数结构体
 */
export interface DescribeAIGWMAGListRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>每页条数</p>
   */
  Limit: number
  /**
   * <p>起始位置</p>
   */
  Offset: number
  /**
   * <p>过滤条件：支持 Name（MAG 名称）/ ModelName（模型名称，如 gpt-4o）/ Provider（供应商）</p>
   */
  Filters?: Array<Filter>
}

/**
 * AI 网关token长度路由配置
 */
export interface AIGWTokenLengthRoute {
  /**
   * <p>默认tokenizer编码器</p><p>枚举值：</p><ul><li>o200k_base： OpenApi o200k_base</li><li>cl100k_base： OpenApi cl100k_base</li><li>p50k_base： OpenApi p50k_base</li><li>r50k_base： OpenApi r50k_base</li></ul>
   */
  DefaultEncodingName?: string
  /**
   * <p>token 计数失败、规则为空或未命中任何规则时执行的默认二级路由（暂时只能选择一个指定模型路由）</p>
   */
  DefaultTarget?: AIGWLLMModelServiceSubRoute
  /**
   * <p>规则</p>
   */
  Rules?: Array<AIGWTokenLengthRouteRule>
}

/**
 * CreateAIGWLLMAutoRouteRecommendation返回参数结构体
 */
export interface CreateAIGWLLMAutoRouteRecommendationResponse {
  /**
   * <p>创建结果。ID 为推荐任务 ID</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersionList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolVersionListRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>分页查询limit</p>
   */
  Limit?: number
  /**
   * <p>分页查询偏移</p>
   */
  Offset?: number
}

/**
 * AI服务来源
 */
export interface CNAPIGwAIServiceSource {
  /**
   * <p>服务来源</p>
   */
  SourceName: string
  /**
   * <p>服务ID</p>
   */
  SourceId: string
  /**
   * <p>来源类型</p>
   */
  SourceType: string
  /**
   * <p>来源产品</p>
   */
  SourceProduct: string
  /**
   * <p>来源配置信息</p>
   */
  SourceInfo: CNAPIGwAIServiceSourceInfo
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>连接探测版本号</p>
   */
  ProbeVersion?: string
}

/**
 * DescribeCloudNativeAPIGatewayAIQuota返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIQuotaResponse {
  /**
   * <p>配额详情</p>
   */
  Result?: AIGWQuotaDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPIBindModelService请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型 API ID，全局唯一标识</p>
   */
  ModelAPIId: string
  /**
   * <p>关联的模型服务 ID，目前限制了一个模型 API 只能关联一个模型服务。</p>
   */
  ModelServiceId: string
  /**
   * <p>标准模型名称</p>
   */
  StandardModelName?: string
}

/**
 * RollbackCloudNativeAPIGatewayMCPToolVersion请求参数结构体
 */
export interface RollbackCloudNativeAPIGatewayMCPToolVersionRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>mcp tool版本</p>
   */
  ToolVersion: string
}

/**
 * CreateAIGWCustomGuardrailPolicy请求参数结构体
 */
export interface CreateAIGWCustomGuardrailPolicyRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>策略名称，同一网关内唯一，长度 1～64</p>
   */
  Name: string
  /**
   * <p>审核服务配置</p>
   */
  ServiceConfig: CustomGuardrailServiceConfigInput
  /**
   * <p>审核响应判定配置</p>
   */
  DecisionConfig: CustomGuardrailDecisionConfigInput
  /**
   * <p>资源绑定范围，global 或 resource。修改时传入的是新的完整范围，不是增量追加。</p>
   */
  Scope: CustomGuardrailScopeInput
  /**
   * <p>必填，必须显式选择鉴权类型；无鉴权填写 {"AuthType":"none"}。</p>
   */
  AuthConfig: CustomGuardrailAuthConfigInput
  /**
   * <p>必填，Direction、HandleAction、TimeoutMs、FailureMode 四项均须显式填写。</p>
   */
  BehaviorConfig: CustomGuardrailBehaviorConfigInput
  /**
   * <p>策略描述，最长 200</p>
   */
  Description?: string
  /**
   * <p>是否启用策略，默认 true</p>
   */
  Enabled?: boolean
  /**
   * <p>过滤与采样配置</p>
   */
  FilterConfig?: CustomGuardrailFilterConfigInput
}

/**
 * DeleteCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddAIGWConsumerAuthToResource返回参数结构体
 */
export interface AddAIGWConsumerAuthToResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPTool请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server id</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
}

/**
 * AI 网关配额详情
 */
export interface AIGWQuotaDetail {
  /**
   * <p>id</p>
   */
  Id?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Consumer： 消费者</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源id</p>
   */
  ResourceId?: string
  /**
   * <p>资源名字</p>
   */
  ResourceName?: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： token总数</li><li>Cost： 成本</li></ul>
   */
  QuotaType?: string
  /**
   * <p>配额单位</p><p>枚举值：</p><ul><li>Day： 天</li><li>Week： 周</li><li>Month： 月</li></ul>
   */
  PeriodUnit?: string
  /**
   * <p>配额</p><p>如果是成本则数值单位是分，如 1000 表示 10.00 元</p>
   */
  QuotaLimit?: number
  /**
   * <p>启用</p>
   */
  Enabled?: boolean
  /**
   * <p>用量</p>
   */
  Used?: number
  /**
   * <p>使用率</p>
   */
  UsageRate?: number
  /**
   * <p>预警级别</p><p>枚举值：</p><ul><li>Normal： 正常</li><li>Warning： 预警</li><li>NearLimit： 临近超限</li><li>Exceeded： 超限</li></ul>
   */
  AlarmLevel?: string
  /**
   * <p>配额规则来源</p><p>枚举值：</p><ul><li>Manual： 手动配置</li><li>Default： 默认配额</li></ul>
   */
  Source?: string
  /**
   * <p>配额超限行为</p><p>枚举值：</p><ul><li>Reject： 拒绝请求</li><li>AllowOverage： 允许超支</li></ul>
   */
  ExceedAction?: string
  /**
   * <p>创建时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>缓存是否计入限额</p><p>枚举值：</p><ul><li>Full： 全量计入</li><li>Exclude： 不计入网关缓存命中部分</li></ul>
   */
  CacheHitStat?: string
  /**
   * <p>是否超限</p>
   */
  SetExceedPercentage?: boolean
  /**
   * <p>超限比例</p>
   */
  ExceedPercentage?: number
  /**
   * <p>精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedExact?: number
  /**
   * <p>消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。</p>
   */
  ConsumerGroupPath?: string
  /**
   * <p>消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。</p>
   */
  ConsumerGroupActive?: boolean
  /**
   * <p>配额规则中，某资源对象的指定子资源配额信息。如资源对象“模型服务”的“指定模型服务”的配额信息。</p>
   */
  SubResources?: Array<AIGWQuotaSubItem>
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverEnabled?: boolean
  /**
   * <p>月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 &gt;0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段</p>
   */
  QuotaCarryOverLimit?: number
  /**
   * <p>本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0</p>
   */
  QuotaCarryInAmount?: number
  /**
   * <p>本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响</p>
   */
  EffectiveLimit?: number
  /**
   * <p>Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）</p><p>枚举值：</p><ul><li>All： 全部</li><li>Specified： 指定</li></ul><p>默认值：All</p><p>用户配额中，Scope 表示模型范围，UserScope 表示用户范围。</p>
   */
  Scope?: string
  /**
   * <p>Consumer粒度配额的资源类型，如“模型服务”</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li></ul><p>默认值：ModelService</p>
   */
  SubResourceType?: string
  /**
   * <p>Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数</p>
   */
  SubResourceCount?: number
  /**
   * <p>用户配额的用量状态。Available 表示指定用户的用量可读，Unavailable 表示暂时无法读取，NotApplicable 表示每个用户模板没有单一用量。仅用户配额返回。</p>
   */
  UsageStatus?: string
  /**
   * <p>用户范围。Each 表示每个用户独立计量，Specified 表示指定用户。仅用户配额返回。</p>
   */
  UserScope?: string
  /**
   * <p>规范化后的用户 ID，区分大小写。仅指定用户配额返回。</p>
   */
  UserId?: string
}

/**
 * 缓存感知路由
 */
export interface AIGWCacheAwareRouteConfig {
  /**
   * <p>前缀缓存感知路由模型服务列表</p>
   */
  Candidates?: Array<AIGWCacheAwareRouteCandidate>
}

/**
 * 修改服务来源返回结果
 */
export interface AIGWModifyAIServiceSourceResult {
  /**
   * <p>数据库探测信息</p>
   */
  Probe?: AIGWAISourceProbeInfo
}

/**
 * AI 网关消费者组配额配置参考，仅为建议，不阻止保存。
 */
export interface AIGWConsumerGroupAIQuotaAllocationResult {
  /**
   * <p>下级分支有效组织配额及本组全部直属成员的已启用配额配置合计。自定义和同步组织均不按 IsPrimary 筛选；按各分支第一层有效预算边界累计，中间节点无有效配额时继续向下展开，同一资源规则只计一次。不包含本组自身规则，不是实际用量。</p>
   */
  AllocatedQuota?: number
  /**
   * <p>建议可配置总限额。自定义和同步组织均按全部父路径寻找同类型、同周期的最近有效配额祖先，扣除各祖先其他分支和直属成员的有效分配后，取各路径建议值的最小值。排除当前子树原占用，仍能从其他分支到达的共享资源继续计入并去重。所有父路径均无有效祖先配额时省略，表示无上级限额约束；0 表示建议空间耗尽。不是可追加量，不作为保存校验。</p>
   */
  SuggestedQuotaLimit?: number
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerStatus请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerStatusRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>mcp server id</p>
   */
  ServerId: string
  /**
   * <p>mcp server状态</p><p>枚举值：</p><ul><li>Online： 上线</li><li>Offline： 下线</li></ul>
   */
  Status: string
}

/**
 * AI网关意图二级路由配置
 */
export interface AIGWIntentRouteTarget {
  /**
   * <p>二级路由的策略</p>
   */
  SelectedTypes: Array<string>
  /**
   * <p>权重路由配置</p>
   */
  WeightedConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy>
  /**
   * <p>延迟路由配置</p>
   */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig
}

/**
 * AI网关Upstream TLS配置
 */
export interface AIGWUpstreamTLSConfig {
  /**
   * <p>是否校验上游服务端证书</p><p>默认值：false</p>
   */
  TLSVerify?: boolean
  /**
   * <p>客户端证书 ID（mTLS 用）</p>
   */
  ClientCertId?: string
  /**
   * <p>信任的 CA 证书 ID 列表</p>
   */
  UpstreamCACertIds?: Array<string>
}

/**
 * 自定义安全护栏过滤与采样局部更新配置。仅更新显式传入的字段；省略字段保留原值，文中默认值指创建时默认值，不表示修改时重置。
 */
export interface CustomGuardrailFilterConfigPatch {
  /**
   * <p>请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestStreamMode?: string
  /**
   * <p>响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseStreamMode?: string
  /**
   * <p>请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestKeywords?: Array<string>
  /**
   * <p>响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseKeywords?: Array<string>
  /**
   * <p>关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeywordMatchMode?: string
  /**
   * <p>关键词匹配是否区分大小写，创建默认 false。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeywordCaseSensitive?: boolean
  /**
   * <p>是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SamplingEnabled?: boolean
  /**
   * <p>请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestSamplingRate?: number
  /**
   * <p>响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseSamplingRate?: number
}

/**
 * 自定义安全护栏审核记录
 */
export interface CustomGuardrailHit {
  /**
   * <p>业务网关请求 ID；不是本次云 API 响应的 RequestId。流式同一业务请求可产生多条审核记录。</p>
   */
  RequestId?: string
  /**
   * <p>审核记录 Unix 毫秒级时间戳；注意查询入参 StartTime/EndTime 为秒级。</p>
   */
  Timestamp?: number
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId?: string
  /**
   * <p>策略 ID</p>
   */
  PolicyId?: string
  /**
   * <p>策略名称</p>
   */
  PolicyName?: string
  /**
   * <p>业务资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>业务资源 ID</p>
   */
  ResourceId?: string
  /**
   * <p>Kong Route ID</p>
   */
  RouteId?: string
  /**
   * <p>业务协议</p>
   */
  Protocol?: string
  /**
   * <p>审核方向：request 或 response</p>
   */
  Direction?: string
  /**
   * <p>是否为流式审核</p>
   */
  Streaming?: boolean
  /**
   * <p>该审核单元是否标记为最终单元；不是是否命中/是否连接正常结束的判断依据。</p>
   */
  Final?: boolean
  /**
   * <p>归一化后的审核判定，可能为 allow、block、replace、error；不是原始自定义字段的任意值。观察模式仍可记录命中判定。</p>
   */
  Decision?: string
  /**
   * <p>策略配置动作</p>
   */
  ConfiguredAction?: string
  /**
   * <p>该审核记录的策略处理结果，如 allow、block、replace、error。需与 Decision、ConfiguredAction、ErrorCode 联合分析；记录不等于客户端已成功收到全部响应。</p>
   */
  EffectiveAction?: string
  /**
   * <p>内容是否被改写</p>
   */
  Rewritten?: boolean
  /**
   * <p>请求或响应是否被拦截</p>
   */
  Blocked?: boolean
  /**
   * <p>本审核记录是否因失败放行发生降级；为 true 时不能认为内容已经审核通过。</p>
   */
  Downgraded?: boolean
  /**
   * <p>审核服务 HTTP 状态码</p>
   */
  ProviderStatusCode?: number
  /**
   * <p>该审核调用耗时，单位毫秒，可含小数；不是完整模型请求时长或客户端首字延迟。</p>
   */
  LatencyMs?: number
  /**
   * <p>稳定错误码</p>
   */
  ErrorCode?: string
  /**
   * <p>审核原因或错误摘要</p>
   */
  Reason?: string
}

/**
 * 查询自定义安全护栏策略详情结果
 */
export interface DescribeAIGWCustomGuardrailPolicyResult {
  /**
   * <p>策略 ID</p>
   */
  PolicyId?: string
  /**
   * <p>策略名称</p>
   */
  Name?: string
  /**
   * <p>策略描述</p>
   */
  Description?: string
  /**
   * <p>策略期望启用状态；实际生效还需检查 EffectiveEnabled 和 SyncStatus。</p>
   */
  Enabled?: boolean
  /**
   * <p>当前控制面计算值：Enabled=true 且 SyncStatus=synced 时为 true。不代表一次真实业务请求已通过审核，也不替代 DP 同步/链路验证。</p>
   */
  EffectiveEnabled?: boolean
  /**
   * <p>审核服务配置</p>
   */
  ServiceConfig?: CustomGuardrailServiceConfig
  /**
   * <p>审核引擎鉴权的脱敏视图，仅返回鉴权类型、Header 名和密钥存在状态，不返回 ApiKey。</p>
   */
  AuthConfig?: CustomGuardrailAuthConfig
  /**
   * <p>审核响应判定配置</p>
   */
  DecisionConfig?: CustomGuardrailDecisionConfig
  /**
   * <p>处理行为配置</p>
   */
  BehaviorConfig?: CustomGuardrailBehaviorConfig
  /**
   * <p>过滤与采样配置</p>
   */
  FilterConfig?: CustomGuardrailFilterConfig
  /**
   * <p>生效范围</p>
   */
  Scope?: CustomGuardrailScope
  /**
   * <p>业务资源到 Kong Route 的绑定及插件投影信息，一个业务资源可能对应多个 Route。</p>
   */
  Bindings?: Array<CustomGuardrailPolicyBinding>
  /**
   * <p>同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。</p>
   */
  SyncStatus?: string
  /**
   * <p>配置同步错误摘要，无错误时可能省略。</p>
   */
  SyncError?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间</p>
   */
  ModificationTime?: string
}

/**
 * 简单密钥信息
 */
export interface AIGWSimpleSecretKey {
  /**
   * <p>密钥ID</p>
   */
  SecretKeyId?: string
  /**
   * <p>密钥名称</p>
   */
  Name?: string
  /**
   * <p>启用状态</p><p>枚举值：</p><ul><li>Enable： 启动</li><li>Disable： 禁用</li></ul>
   */
  Status?: string
  /**
   * <p>密钥类型</p><p>枚举值：</p><ul><li>ApiKey： ApiKey类型</li></ul>
   */
  SecretType?: string
  /**
   * <p>创建时间</p><p>参数格式：2026-09-03 14:11:05</p>
   */
  CreateTime?: string
}

/**
 * ModifyAIGWLLMModelAPIIPRestriction请求参数结构体
 */
export interface ModifyAIGWLLMModelAPIIPRestrictionRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>模型 API ID</p>
   */
  ModelAPIId: string
  /**
   * <p>是否启用 IP 黑白名单。省略时默认启用；传 false 表示关闭。启用时须同时传入 RestrictionType 和 AddressList。</p>
   */
  Enable?: boolean
  /**
   * <p>限制类型</p><p>枚举值：</p><ul><li>whiteList： 白名单</li><li>blackList： 黑名单</li></ul>
   */
  RestrictionType?: string
  /**
   * <p>IP 或 CIDR 列表，每项须为合法 IP/CIDR（支持 IPv4/IPv6），长度 [1,400]</p>
   */
  AddressList?: Array<string>
}

/**
 * AI网关模型官方价格结构
 */
export interface AIGWOfficialModelPriceItem {
  /**
   * <p>单价类型</p><p>枚举值：</p><ul><li>Fixed： 固定价</li><li>Tiered： 阶梯价</li></ul>
   */
  PriceType?: string
  /**
   * <p>单价计量单位</p><p>枚举值：</p><ul><li>Per1KTokens： 每1千Tokens</li><li>Per1MTokens： 每1百万Tokens</li></ul>
   */
  PriceUnit?: string
  /**
   * <p>货币单位</p><p>枚举值：</p><ul><li>CNY： 人民币元</li></ul><p>当前仅支持CNY</p>
   */
  Currency?: string
  /**
   * <p>模型输入单价</p>
   */
  InputPrice?: string
  /**
   * <p>缓存命中模型输入单价</p>
   */
  CachedInputPrice?: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice?: string
  /**
   * <p>阶梯价配置</p>
   */
  Tiers?: Array<AIGWLLMModelPriceTier>
  /**
   * <p>分时段计费单价配置</p>
   */
  TimePeriods?: Array<AIGWModelPriceTimePeriodItem>
  /**
   * <p>分时段计价未命中任何时段时使用的默认价格</p>
   */
  DefaultPrice?: AIGWModelPriceDefaultPrice
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelPriceList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelPriceListResponse {
  /**
   * <p>模型单价配置列表查询结果</p>
   */
  Result?: AIGWLLMModelPriceListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWCustomGuardrailCapabilities请求参数结构体
 */
export interface DescribeAIGWCustomGuardrailCapabilitiesRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
}

/**
 * MCP Tools的导入结果
 */
export interface CNAPIGwMCPToolImportResult {
  /**
   * <p>导入失败的原因信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedMessage?: string
  /**
   * <p>请求方法</p>
   */
  Method?: string
  /**
   * <p>MCP Tool 名字</p>
   */
  Name?: string
  /**
   * <p>MCP Tool的请求路径</p>
   */
  Path?: string
  /**
   * <p>导入结果</p><p>枚举值：</p><ul><li>Waiting： 等待导入</li><li>Success： 导入成功</li><li>Failed： 导入失败</li></ul>
   */
  Status?: string
  /**
   * <p>虚拟MCP Server的Tool的完整后端地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpstreamUrl?: string
}

/**
 * DescribeAIGWCustomGuardrailHits请求参数结构体
 */
export interface DescribeAIGWCustomGuardrailHitsRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>查询起始时间，Unix 秒级时间戳</p>
   */
  StartTime: number
  /**
   * <p>查询结束时间，Unix 秒级时间戳</p>
   */
  EndTime: number
  /**
   * <p>分页偏移量，最小 0</p>
   */
  Offset?: number
  /**
   * <p>单页数量，范围 1～100，默认 20</p>
   */
  Limit?: number
  /**
   * <p>审核记录过滤条件</p>
   */
  Filters?: Array<CustomGuardrailHitFilter>
}

/**
 * AddCloudNativeAPIGatewayAuthResourceToConsumerGroup请求参数结构体
 */
export interface AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest {
  /**
   * <p>资源类型</p>
   */
  ConsumerGroupId: string
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>资源id, 最多10个</p>
   */
  ResourceIds: Array<string>
  /**
   * <p>资源类型：</p><ul><li>ModelAPI: 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>模型可用范围，与 ResourceIds 一一对应，长度必须一致</p>
   */
  ModelScopes?: Array<AIGWModelScope>
}

/**
 * DescribeCNGWServicesWithRoutes请求参数结构体
 */
export interface DescribeCNGWServicesWithRoutesRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>列表数量</p>
   */
  Limit?: number
  /**
   * <p>列表 offset</p>
   */
  Offset?: number
  /**
   * <p>过滤条件，多个过滤条件之间是与的关系，支持 name,upstreamType</p>
   */
  Filters?: Array<ListFilter>
}

/**
 * 路由 Host 维度证书状态
 */
export interface HostCertStatus {
  /**
   * <p>域名</p>
   */
  Host?: string
  /**
   * <p>证书状态</p>
   */
  Status?: string
  /**
   * <p>证书 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertId?: string
  /**
   * <p>证书来源：ssl=可跳 / native=不可跳</p>
   */
  CertSource?: string
}

/**
 * MCP Tool分组的Tool列表结果
 */
export interface AIGWToolGroupToolListResult {
  /**
   * <p>MCP Tool分组内的Tool列表</p>
   */
  DataList?: Array<AIGWGroupToolItem>
  /**
   * <p>MCP Tool分组内的Tool数量</p>
   */
  TotalCount?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPRouteList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPRouteListRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>分页限制</p>
   */
  Limit?: number
  /**
   * <p>分页偏移</p>
   */
  Offset?: number
}

/**
 * ModifyCloudNativeAPIGatewayMCPServer返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckCloudNativeAPIGatewayMCPRouteMatch请求参数结构体
 */
export interface CheckCloudNativeAPIGatewayMCPRouteMatchRequest {
  /**
   * <p>网关 ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>Modify时用于排除自身的Route ID</p>
   */
  ExcludeRouteId?: string
  /**
   * <p>Head匹配规则</p>
   */
  HeaderMatch?: Array<AIGWHeaderRule>
  /**
   * <p>http method</p>
   */
  Methods?: Array<string>
  /**
   * <p>路径</p>
   */
  Path?: string
  /**
   * <p>path的匹配方式</p><p>枚举值：</p><ul><li>Exact： 精确</li><li>Prefix： 前缀</li><li>Regex： 正则</li></ul>
   */
  PathMatchType?: string
}

/**
 * AI网关入口按模型名称路由
 */
export interface AIGWModelNameRoute {
  /**
   * <p>模型名称和别名列表；对象存在即启用</p>
   */
  ModelNames?: Array<string>
}

/**
 * DeleteCloudNativeAPIGatewayConsumer请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayConsumerRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 消费者ID<p>CustomOrganization 仅允许手工/存量消费者，拒绝目录来源、非空 SyncSourceId、Public 和只读保留对象，即使原源已删除也不借此入口清理。删除复用原依赖检查及全归属/凭证/授权清理，Legacy 原行为不变。成功响应不新增 Result。</p>
   */
  ConsumerId: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
}

/**
 * 公网负载均衡配置
 */
export interface InternetConfig {
  /**
   * 公网地址版本，可选："IPV4" | "IPV6" 。不填默认 IPV4 。
   */
  InternetAddressVersion?: string
  /**
   * 公网付费类型，当前仅可选："BANDWIDTH"。不填默认为 "BANDWIDTH"
   */
  InternetPayMode?: string
  /**
   * 公网带宽。
   */
  InternetMaxBandwidthOut?: number
  /**
   * 负载均衡描述
   */
  Description?: string
  /**
   * 负载均衡的规格类型，支持clb.c2.medium、clb.c3.small、clb.c3.medium、clb.c4.small、clb.c4.medium、clb.c4.large、clb.c4.xlarge，不传为共享型。
   */
  SlaType?: string
  /**
   * 负载均衡是否多可用区
   */
  MultiZoneFlag?: boolean
  /**
   * 主可用区
   */
  MasterZoneId?: string
  /**
   * 备可用区
   */
  SlaveZoneId?: string
}

/**
 * AI 网关消费者组关联配额列表及完整关系范围的告警统计。
 */
export interface AIGWConsumerGroupAIQuotaListResult {
  /**
   * <p>筛选后、分页前的规则总数。</p>
   */
  TotalCount?: number
  /**
   * <p>分页配额明细，空结果为 []。</p>
   */
  DataList?: Array<AIGWQuotaRelationListItem>
  /**
   * <p>关系范围及 QuotaType / PeriodUnit 筛选后的告警统计，不受 AlarmLevels 或分页影响。</p>
   */
  AlarmStatistics?: AIGWQuotaAlarmStatistics
  /**
   * <p>当前组织目录版本的不透明摘要，仅用于诊断，不是保存参数或并发锁。</p>
   */
  OrganizationRevision?: string
}

/**
 * kong实例的服务和路由列表
 */
export interface KongServiceRoute {
  /**
   * <p>服务信息</p>
   */
  Service?: KongServicePreview
  /**
   * <p>路由总数</p>
   */
  RouteTotalCount?: number
  /**
   * <p>是否还有更多路由</p>
   */
  RouteHasMore?: boolean
  /**
   * <p>路由列表</p>
   */
  Routes?: Array<KongRoutePreview>
}

/**
 * MCP Tool 列表
 */
export interface CNAPIGwMCPToolList {
  /**
   * <p>MCPTool 列表</p>
   */
  DataList?: Array<CNAPIGwMCPTool>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
}

/**
 * OAuth2 凭证物料配置
 */
export interface AIGWOAuthCredentialConfig {
  /**
   * <p>OAuth2 client_id</p>
   */
  ClientId: string
  /**
   * <p>OAuth2 client_secret</p>
   */
  ClientSecret: string
  /**
   * <p>OAuth2 授权回调地址</p>
   */
  RedirectURIs?: string
}

/**
 * 模型支持的固定计费项定义。
 */
export interface AIGWLLMModelBillingItemDefinition {
  /**
   * 固定计费项编码。
   */
  ItemCode?: string
  /**
   * 计费项或固定档位的展示说明。
   */
  DisplayName?: string
}

/**
 * DescribeAIGWConsumerGroupAIQuotaList返回参数结构体
 */
export interface DescribeAIGWConsumerGroupAIQuotaListResponse {
  /**
   * <p>查询消费者组关联配额列表结果</p>
   */
  Result?: AIGWConsumerGroupAIQuotaListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWLLMModelBillingCatalogs请求参数结构体
 */
export interface DescribeAIGWLLMModelBillingCatalogsRequest {
  /**
   * <p>网关实例ID。</p>
   */
  GatewayId: string
  /**
   * <p>供应商type，最多64字符。</p>
   */
  Provider?: string
  /**
   * <p>最多6项：Embedding / Rerank / Video / ASR / TTS / Image。</p>
   */
  SceneTypes?: Array<string>
  /**
   * <p>按目录ID精确筛选，上限64字符，新ID为32位无连字符UUID。</p>
   */
  CatalogId?: string
  /**
   * <p>匹配模型ID及目录模型展示名，最多128字符。</p>
   */
  Keyword?: string
  /**
   * <p>每页条数，默认20，最大200。</p>
   */
  Limit?: number
  /**
   * <p>分页偏移量，默认0。</p>
   */
  Offset?: number
}

/**
 * 精确缓存配置
 */
export interface AIGWExactCacheConfig {
  /**
   * <p>开启精确缓存</p>
   */
  Enable?: boolean
  /**
   * <p>缓存超时时间</p>
   */
  TTL?: number
  /**
   * <p>缓存策略</p>
   */
  CacheKeyStrategy?: string
  /**
   * <p>缓存维度</p><p>枚举值：</p><ul><li>OnlyMessage： 仅消息</li><li>MessageWithTool： 消息和工具</li></ul>
   */
  CacheKeyDimension?: string
  /**
   * <p>最大对话深度</p>
   */
  MaxChainDepth?: number
  /**
   * <p>redis配置</p>
   */
  RedisConfig?: AIGWRedisConfig
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersionList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolVersionListResponse {
  /**
   * <p>tool版本列表</p>
   */
  Result?: AIGWMCPToolVersionList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分页查询返回的mcp tool version列表
 */
export interface AIGWMCPToolVersionList {
  /**
   * <p>mcp. tool 版本详情</p>
   */
  MCPToolVersions?: Array<AIGWMCPToolVersion>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerGroupResponse {
  /**
   * <p>消费者组详情。</p>
   */
  Result?: CNAPIGwConsumerGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayAIServiceSourceList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIServiceSourceListRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>分页大小</p>
   */
  Limit: number
  /**
   * <p>分页偏移</p>
   */
  Offset: number
  /**
   * <p>搜索关键词</p>
   */
  Keyword?: string
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>查询起始时间戳</p><p>单位：秒</p>
   */
  StartTime: number
  /**
   * <p>查询结束时间戳</p><p>单位：秒</p>
   */
  EndTime: number
  /**
   * <p>聚合维度。枚举值：</p><ul><li>SecretKey：密钥</li><li>Model：模型</li><li>ModelAPI：模型 API</li><li>ModelService：模型服务</li><li>Consumer：消费者</li><li>ConsumerGroup：消费者组（组织节点）</li></ul><p>网关版本不低于 3.9.8 时，ConsumerGroup 表示消费者组（组织节点），按请求发生时的组织归属查询，包含节点自身及全部下属，仅支持 CLS。更早版本的 ConsumerGroup 保留原消费者组查询。OrganizationNode 已移除，传入返回 InvalidParameterValue。</p><p>可选，未传时按消费者与模型服务二维聚合。</p>
   */
  Dimension?: string
  /**
   * <p>传入 Dimension 时支持：SecretKeyId、SecretKeyName、ModelName、ModelAPIId、ModelAPIName、ModelServiceId、ModelServiceName、ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName。</p><p>网关版本不低于 3.9.8 时，所有支持的 Dimension（包括可选 Dimension 未传）均支持 ConsumerGroupId、ConsumerGroupName，按请求发生时的消费者组及全部下属归属筛选历史日志，仅支持 CLS；不按当前组成员重算历史。ConsumerGroupId 必须为 UUID，允许显式查询已删除节点历史；ConsumerGroupName 从 Kong CP 当前目录按名称子串解析，包含同步、自定义、禁用及保留中的软删节点。同名节点保留各自身份。OrganizationNodeId / OrganizationNodeName 已移除，旧名称返回 InvalidParameterValue。</p><p>最多 10 项，Name 不重复；新版组筛选的每项 Values 为 1～50 个非空字符串，同项多个值为 OR。名称无匹配返回空结果。</p><p>未传 Dimension 时支持 ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName、ModelServiceId、ModelServiceName；新版组筛选同样走历史归属。更早版本保留原筛选及当前成员算法。</p><p>Dimension=ConsumerGroup 时，组 ID 与名称对候选节点求交，名称展开数量不限 50 个；请求 Values 仍最多 50 个。其他维度按历史日志条件 AND，同一请求只计一次，名称展开每项最多 50 个节点，超过返回 InvalidParameterValue。</p><p>未传 Dimension 时也按日志条件 AND，名称展开每项最多 50 个节点。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页条件，每页条数</p>
   */
  Limit?: number
  /**
   * <p>分页条件，分页偏移量</p>
   */
  Offset?: number
}

/**
 * BindCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface BindCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 资源类型
   */
  ResourceType: string
  /**
   * 资源ID，当前最多支持一个
   */
  ResourceIds: Array<string>
  /**
   * 密钥id
   */
  SecretKeyId: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolGroup返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolGroupResponse {
  /**
   * <p>删除结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型服务二级路由配置
 */
export interface AIGWLLMModelServiceSubRoute {
  /**
   * <p>生效的路由算法类型：权重路由，模型名称路由、参数路由等Weighted/ModelName/Query (预留多个，暂时只能填写一个)</p>
   */
  SelectedTypes: Array<string>
  /**
   * <p>权重路由配置，最多10个</p>
   */
  WeightedConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy>
  /**
   * <p>延迟路由</p>
   */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig
  /**
   * <p>指定模型路由（暂时只用在Token长度路由时的子路由选择）</p>
   */
  ModelServiceConfig?: AIGWRouteModelServiceConfig
}

/**
 * AI 网关转发脱敏配置
 */
export interface AIGWForwardDesensitizeConfig {
  /**
   * <p>转发脱敏配置总开关</p>
   */
  Enabled: boolean
  /**
   * <p>内置规则类型：Phone、IdCard、BankCard、Email、IP、Name</p>
   */
  PredefinedRuleTypes?: Array<string>
  /**
   * <p>自定义规则，最多 20 条</p>
   */
  CustomRules?: Array<AIGWCustomDesensitizeRule>
  /**
   * <p>内置规则占位符格式，最长 32；为空时默认 [{type}]</p>
   */
  PlaceholderFormat?: string
  /**
   * <p>脱敏失败处理：Reject（拒绝请求）或 Skip（跳过脱敏并转发）</p>
   */
  OnFailure?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheOverview返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse {
  /**
   * <p>AI缓存配置汇总信息</p>
   */
  Result?: AIGWLLMCacheConfigStatistics
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户业务标签的 KV 表示（路由/服务标签分组）
 */
export interface KongUserTagKV {
  /**
   * <p>标签 ID</p>
   */
  TagId?: number
  /**
   * <p>标签 Key</p>
   */
  TagKey?: string
  /**
   * <p>标签 Value</p>
   */
  TagValue?: string
}

/**
 * AI 网关关联配额规则明细，含资源信息、实际用量及与当前组的关系。
 */
export interface AIGWQuotaRelationListItem {
  /**
   * <p>Id</p>
   */
  Id?: string
  /**
   * <p>资源类型：Consumer（消费者）或 ConsumerGroup（消费者组 / 组织节点）。</p>
   */
  ResourceType?: string
  /**
   * <p>资源 ID。Consumer 传消费者 ID；ConsumerGroup 传组织视图中的消费者组 UUID，与 ConsumerGroupId 相同，不使用旧 cg-* ID、组织外部 ID或 Kong 内部消费者组 UUID。</p>
   */
  ResourceId?: string
  /**
   * <p>资源名字</p><p>如消费者名字</p>
   */
  ResourceName?: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： 总 token</li><li>Cost： 成本</li></ul>
   */
  QuotaType?: string
  /**
   * <p>配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。</p>
   */
  PeriodUnit?: string
  /**
   * <p>配额</p>
   */
  QuotaLimit?: number
  /**
   * <p>启用</p>
   */
  Enabled?: boolean
  /**
   * <p>Consumer粒度某资源对象的配额范围，支持：全部模型服务（all）、指定模型服务（specified）</p><p>枚举值：</p><ul><li>All： 全部</li><li>Specified： 指定模型服务</li></ul><p>默认值：All</p>
   */
  Scope?: string
  /**
   * <p>Consumer粒度配额的资源类型，如“模型服务” </p><p>枚举值：</p><ul><li>ModelService： 模型服务</li></ul><p>默认值：ModelService</p>
   */
  SubResourceType?: string
  /**
   * <p>Consumer粒度配额若支持指定子资源配额，则该项为子资源配额个数</p>
   */
  SubResourceCount?: number
  /**
   * <p>创建时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  ModifyTime?: string
  /**
   * <p>规则来源：Manual（手动）、Default（消费者默认规则）、DefaultPolicy（默认策略模板）。ConsumerGroup 本期仅支持 Manual。</p>
   */
  Source?: string
  /**
   * <p>超限行为：Consumer 支持 Reject（拒绝请求）或 AllowOverage（允许超支）；ConsumerGroup 仅支持 Reject。</p>
   */
  ExceedAction?: string
  /**
   * <p>缓存是否计入限额</p><p>枚举值：</p><ul><li>Full： 全量计入</li><li>Exclude： 不计入网关缓存命中部分</li></ul>
   */
  CacheHitStat?: string
  /**
   * <p>Consumer 的超量百分比；ConsumerGroup 固定为 0。</p>
   */
  ExceedPercentage?: number
  /**
   * <p>是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。</p>
   */
  SetExceedPercentage?: boolean
  /**
   * <p>消费者组完整层级路径。仅 ResourceType=ConsumerGroup 返回，未知时为空字符串；Consumer 行省略。</p>
   */
  ConsumerGroupPath?: string
  /**
   * <p>消费者组是否有效。仅 ResourceType=ConsumerGroup 返回；组不存在或非 active 时为 false。与配额规则 Enabled 区分，字段省略与 false 含义不同。</p>
   */
  ConsumerGroupActive?: boolean
  /**
   * <p>兼容用量字段。Cost 为向下取整的整数元；TotalToken 单位为 token；RequestCount 单位为次。精确显示优先使用 UsedExact。</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  Used?: number
  /**
   * <p>精确使用量。Cost 单位为元，保留 1e-7 元精度；TotalToken 单位为 token；RequestCount 单位为次。旧版插件不提供精确值时省略，调用方可回退使用 Used；该值已换算为业务单位，不要再除以 ValueScale。</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedExact?: number
  /**
   * <p>使用率</p> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  UsageRate?: number
  /**
   * <p>预警级别</p><p>枚举值：</p><ul><li>Normal： 正常</li><li>Warning： 预警</li><li>NearLimit： 临近超限</li><li>Exceeded： 超限</li></ul> 仅支持用量查询的实际规则返回；旧 Consumer 网关和 DefaultPolicy 模板可省略。
   */
  AlarmLevel?: string
  /**
   * <p>关联消费者密钥数量。ConsumerGroup 规则固定为 0。</p>
   */
  SecretKeyCount?: number
  /**
   * <p>规则所属资源与当前组的关系：Self、Ancestor、Descendant、DirectConsumer。</p>
   */
  RelationType?: string
  /**
   * <p>确定性组织路径中的目录层级，不是相对当前组的距离。直属消费者取当前组层级。</p>
   */
  Depth?: number
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverEnabled?: boolean
  /**
   * <p>月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 &gt;0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段</p>
   */
  QuotaCarryOverLimit?: number
  /**
   * <p>本期结转转入额度，未开启/本期无转入/维度不支持结转时为 0</p>
   */
  QuotaCarryInAmount?: number
  /**
   * <p>本期有效额度，= QuotaLimit + QuotaCarryInAmount（AllowOverage 场景叠加超支百分比）。未开启结转时 EffectiveLimit 退化为现状逻辑下的有效硬上限，不受影响</p>
   */
  EffectiveLimit?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerListResponse {
  /**
   * <p>MCP Server 列表结果</p>
   */
  Result?: AIGWMCPServerList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAIGWLLMModelAPIIPRestriction返回参数结构体
 */
export interface ModifyAIGWLLMModelAPIIPRestrictionResponse {
  /**
   * <p>结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMParamRewritesV2请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request {
  /**
   * <p>网关Id</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>资源Id</p>
   */
  ResourceId: string
  /**
   * <p>参数改写配置</p>
   */
  Config: AIGWLLMParamRewriteConfigV2
}

/**
 * DeleteCloudNativeAPIGatewayLLMCache返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMCacheResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分时段计价未命中任何时段时使用的默认价格。
 */
export interface AIGWModelPriceDefaultPrice {
  /**
   * <p>模型输入单价</p>
   */
  InputPrice?: string
  /**
   * <p>模型缓存命中输入单价</p>
   */
  CachedInputPrice?: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice?: string
}

/**
 * DescribeAIGWCustomGuardrailPolicyList请求参数结构体
 */
export interface DescribeAIGWCustomGuardrailPolicyListRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>单页数量，范围 1～100</p>
   */
  Limit: number
  /**
   * <p>按策略名称或描述模糊搜索</p>
   */
  Keyword?: string
  /**
   * <p>策略过滤条件</p>
   */
  Filters?: Array<CustomGuardrailPolicyFilter>
  /**
   * <p>分页偏移量，最小 0</p>
   */
  Offset?: number
}

/**
 * RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup请求参数结构体
 */
export interface RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组的ID</p>
   */
  GroupId: string
  /**
   * <p>待移除的Tools的ID</p>
   */
  ToolIdList: Array<string>
}

/**
 * DescribeAIGWCustomGuardrailPolicy返回参数结构体
 */
export interface DescribeAIGWCustomGuardrailPolicyResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DescribeAIGWCustomGuardrailPolicyResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCloudNativeAPIGatewayToolsToMCPToolGroup请求参数结构体
 */
export interface AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId: string
  /**
   * <p>待导入的MCP Tool的ID</p>
   */
  ToolIdList: Array<string>
}

/**
 * AI 网关 MCP Server 网关验签配置
 */
export interface AIGWGatewayVerifyConfig {
  /**
   * <p>是否开启网关验签</p>
   */
  Enable?: boolean
  /**
   * <p>网关验签类型</p><p>枚举值：</p><ul><li>OAuth： OAuth2</li></ul>
   */
  VerifyType?: string
  /**
   * <p>OAuth2验签配置</p>
   */
  OAuthConfig?: AIGWGatewayVerifyOAuthConfig
}

/**
 * CreateCloudNativeAPIGatewayMCPTool请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPToolRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server Id</p>
   */
  ServerId: string
  /**
   * <p>内容类型</p>
   */
  ContentType: string
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>方法</p><p>枚举值：</p><ul><li>GET： GET</li><li>POST： POST</li><li>PUT： PUT</li><li>DELETE： DELETE</li><li>PATCH： PATCH</li></ul>
   */
  Method: string
  /**
   * <p>路径</p>
   */
  Path: string
  /**
   * <p>展示名字</p>
   */
  DisplayName?: string
  /**
   * <p>服务 id</p>
   */
  ServiceId?: string
  /**
   * <p>输入</p>
   */
  InputParams?: Array<CNAPIGwMCPToolParam>
  /**
   * <p>描述</p>
   */
  Description?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelServices返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelServicesResponse {
  /**
   * <p>模型服务列表。</p>
   */
  Result?: ListCloudNativeAPIGatewayLLMModelService
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyListResponse {
  /**
   * <p>密钥列表</p>
   */
  Result?: CNAPIGwSecretKeyList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单个消费者 Token 用量查询结果
 */
export interface AIGWLLMTokenUsageItem {
  /**
   * <p>消费者Id</p>
   */
  ConsumerId?: string
  /**
   * <p>消费者名称</p>
   */
  ConsumerName?: string
  /**
   * <p>消费者当前直接所属组列表。网关版本不低于 3.9.8 时，从 Kong CP 当前目录补齐全部直接所属组的 ID、名称和 ConsumerGroupPath，不按 IsPrimary 筛选；无所属组为 []。更早版本保留原消费者组信息且省略路径。</p>
   */
  ConsumerGroups?: Array<AIGWConsumerGroupBrief>
  /**
   * <p>模型服务Id</p>
   */
  ModelServiceId?: string
  /**
   * <p>模型服务名称</p>
   */
  ModelServiceName?: string
  /**
   * <p>输入Token数（包含缓存命中Token数）</p>
   */
  InputTokens?: number
  /**
   * <p>命中缓存输入Token数</p>
   */
  CacheReadInputTokens?: number
  /**
   * <p>输出Token数</p>
   */
  OutputTokens?: number
  /**
   * <p>消耗总Token数</p>
   */
  TotalTokens?: number
  /**
   * <p>请求总数</p>
   */
  RequestCount?: number
  /**
   * <p>花费成本</p>
   */
  Cost?: string
  /**
   * <p>成本货币单位</p><p>枚举值：</p><ul><li>CNY： 人民币</li></ul><p>当前仅支持CNY</p>
   */
  Currency?: string
  /**
   * <p>按 Dimension 聚合的维度键值；未指定 Dimension 时不返回此字段。</p><p>Key 顺序：</p><ul><li>SecretKey：SecretKeyId、SecretKeyName</li><li>Model：ModelName</li><li>ModelAPI：ModelAPIId、ModelAPIName</li><li>ModelService：ModelServiceId、ModelServiceName</li><li>Consumer：ConsumerId、ConsumerName、ConsumerGroupId、ConsumerGroupName、ConsumerGroupPath</li><li>ConsumerGroup 组行：ConsumerGroupId、ConsumerGroupName、MemberCount、ConsumerGroupPath</li></ul><p>3.9.8 起，消费者行的 ConsumerGroupId、ConsumerGroupName、ConsumerGroupPath 数组按同一下标对应，表示当前全部直接所属组，不按 IsPrimary 筛选；无所属组为 []。组行的 MemberCount 是当前节点及下属存在且未软删消费者的去重人数，不是历史活跃人数；人数已知为零时为 ["0"]，未知为 []。路径来自 Kong CP 当前目录，多父节点使用确定性展示路径；元数据缺失时名称回退 ID，路径为 []。更早版本保留原字段，省略 ConsumerGroupPath。</p><p>User 维度通过 UserId 返回终端用户 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionList?: Array<AIGWLLMResourceDimension>
  /**
   * <p>终端用户 ID，未识别时返回 Unknown。</p>
   */
  UserId?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroupList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerGroupListResponse {
  /**
   * <p>普通查询返回合并列表及总数，保持原字段结构。存量组保留 cg-*，部门用 UUID；部门 Status 映射为 Enable/Disable（soft_deleted 原样），BindCount 为直属成员数，缺失时间返回空字符串。SourceType 保持公共资源来源语义，实例内部门为 Private，SyncedVersion 为空。授权资源查询仍为原组列表。</p>
   */
  Result?: CNAPIGwConsumerGroupList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型路由会话亲和配置
 */
export interface AIGWRouteSessionAffinityConfig {
  /**
   * <p>是否开启会话亲和</p>
   */
  Enabled?: boolean
  /**
   * <p>亲和参数类型</p><p>枚举值：</p><ul><li>header： 请求头</li><li>consumer： 消费者</li></ul>
   */
  SessionKeySource?: string
  /**
   * <p>亲和有效时间</p><p>单位：秒（s）</p>
   */
  TTLSeconds?: number
  /**
   * <p>请求头参数名</p>
   */
  HeaderName?: string
}

/**
 * ModifyCloudNativeAPIGatewayCertificate返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayCertificateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 降级服务元素
 */
export interface AIGWFallbackServiceItem {
  /**
   * <p>模型服务 Id</p>
   */
  ModelServiceId: string
  /**
   * <p>模型服务名</p>
   */
  ModelServiceName?: string
}

/**
 * DescribeCloudNativeAPIGatewayIPRestriction请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayIPRestrictionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 路由或服务的id
   */
  SourceId: string
  /**
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
}

/**
 * 有序参数改写动作
 */
export interface AIGWLLMParamRewriteAction {
  /**
   * <p>动作。取值：</p><ul><li>add：仅当目标不存在时写入</li><li>set：覆盖已有值，不存在则创建</li><li>remove：删除</li><li>rename：重命名<br>与旧接口相同。旧结构的 rename 仅响应 Body 支持，新路径写在 Value。有序规则的 rename 新路径写在 NewKey，不要传 Type 和 Value。</li></ul>
   */
  Operate?: string
  /**
   * <p>参数路径。最大 128 字符。未转义的点号表示分层，反斜杠加点表示键名里的点。不支持数组下标。旧结构中，请求 Body 最多 1 个未转义点号，响应 Body 最多 2 个。有序规则的路径最多 5 段。查询参数不能分层，只允许字母、数字、下划线和中划线。</p>
   */
  Key?: string
  /**
   * <p>参数类型。取值：</p><ul><li>string：字符串</li><li>number：数字</li><li>boolean：布尔</li><li>json：对象或数组</li><li>unset：仅 Legacy 为 true 的兼容动作使用<br>add 和 set 必填。remove 和 rename 不要传。查询参数只允许 string。</li></ul>
   */
  Type?: string
  /**
   * <p>参数值。按 JSON 书写，长度不超过 4096 字节。字符串、数字、布尔、对象或数组直接写 JSON 值。等于和不等于时必填；存在、不存在和删除时不要传。旧结构重命名时，该字段是新的参数路径字符串。有序规则重命名使用 NewKey，不要传本字段。</p>
   */
  Value?: string
  /**
   * <p>重命名后的参数路径。最大 128 字符。仅动作为 rename 时必填，不能与原路径相同，也不能互为父子路径。其他动作不要传。</p>
   */
  NewKey?: string
  /**
   * <p>是否来自旧结构。true 表示该配置或动作由旧结构转换而来，类型为 unset，可以按旧结构写回。不改变 add 和 set 的执行方式。false 表示调用方直接提交的有序规则。</p>
   */
  Legacy?: boolean
}

/**
 * DeleteCloudNativeAPIGatewayConsumer返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayConsumerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 路由匹配规则
 */
export interface AIGWKVMatch {
  /**
   * <p>键</p>
   */
  Key: string
  /**
   * <p>值</p>
   */
  Value: string
  /**
   * <p>操作类型</p>
   */
  Operator: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerAuth返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerAuthResponse {
  /**
   * <p>MCP服务认证查询结果</p>
   */
  Result?: AIGWMCPServerAuthResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelPrice请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelPriceRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>模型单价配置Id</p>
   * @deprecated
   */
  Id?: number
  /**
   * <p>模型单价配置UUID</p>
   */
  ModelPriceId?: string
  /**
   * <p>模型输入单价</p>
   */
  InputPrice?: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice?: string
  /**
   * <p>单价类型支持 Fixed、Tiered、TimeBased，多模态计价仅支持 Fixed。</p>
   */
  PriceType?: string
  /**
   * <p>计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。</p>
   */
  PriceUnit?: string
  /**
   * <p>货币单位，当前只支持CNY</p><p>枚举值：</p><ul><li>CNY： 人民币</li></ul>
   */
  Currency?: string
  /**
   * <p>模型命中缓存输入单价</p>
   */
  CachedInputPrice?: string
  /**
   * <p>模型阶梯价配置</p>
   */
  Tiers?: Array<AIGWLLMModelPriceTier>
  /**
   * <p>模型供应商type</p>
   */
  Provider?: string
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * <p>自定义模型供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>自定义供应商 ID。只有 provider- 前缀才绑定；不传或空串表示不绑定。其他取值忽略，不落库、不下发。</p>
   */
  CustomProviderId?: string
  /**
   * <p>额外信息列表</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>分时段计费单价配置</p>
   */
  TimePeriods?: Array<AIGWModelPriceTimePeriodItem>
  /**
   * <p>分时段计费为命中任一时段时的默认单价</p>
   */
  DefaultPrice?: AIGWModelPriceDefaultPrice
  /**
   * <p>已有多模态单价的模型场景，传入时须与原值一致。</p>
   */
  SceneType?: string
  /**
   * <p>已有多模态单价绑定的目录 ID，传入时须与原值一致。</p>
   */
  CatalogId?: string
  /**
   * <p>已有多模态单价绑定的目录版本，传入时须与原值一致。</p>
   */
  CatalogVersion?: number
  /**
   * <p>传入时用 1 至 256 个目录计费项完整替换原列表，序列化后最多 65535 字节。</p>
   */
  PriceItems?: Array<AIGWLLMModelPriceBillingItem>
}

/**
 * RemoveCloudNativeAPIGatewayConsumerGroupAuth请求参数结构体
 */
export interface RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>授权资源类型。</p><p>枚举值：</p><ul><li>ModelAPI：模型 API</li><li>MCPServer：MCP Server</li></ul>
   */
  ResourceType: string
  /**
   * <p>对应资源的 ID。</p><ul><li>ResourceType=ModelAPI 时是模型 API ID</li><li>ResourceType=MCPServer 时是 MCP Server ID</li></ul>
   */
  ResourceId: string
  /**
   * <p>消费者组 ID 列表（每个 ID 以 cg- 开头），长度 1-10。</p>
   */
  ConsumerGroupIds: Array<string>
}

/**
 * 权重路由配置
 */
export interface CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy {
  /**
   * <p>模型服务id</p>
   */
  ModelServiceId: string
  /**
   * <p>权重值</p>
   */
  Weight: number
  /**
   * <p>当前权重路由条目中 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
}

/**
 * AddCloudNativeAPIGatewayConsumerInGroup返回参数结构体
 */
export interface AddCloudNativeAPIGatewayConsumerInGroupResponse {
  /**
   * <p>是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 网关指定模型路由（暂时只用在Token长度路由时的子路由选择）
 */
export interface AIGWRouteModelServiceConfig {
  /**
   * <p>模型服务名字</p>
   */
  ModelServiceName?: string
}

/**
 * AI网关标签过滤
 */
export interface AIGWTagFilter {
  /**
   * <p>匹配策略</p><p>枚举值：</p><ul><li>AND： 并</li><li>OR： 或</li></ul>
   */
  MatchStrategy?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<string>
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest {
  /**
   * 网关 id。
   */
  GatewayId: string
  /**
   * 模型 API ID，全局唯一标识
   */
  ModelAPIId: string
  /**
   * 关联的模型服务 ID，目前限制了一个模型 API 只能关联一个模型服务。
   */
  ModelServiceId: string
}

/**
 * DescribeAIGWCustomGuardrailPolicy请求参数结构体
 */
export interface DescribeAIGWCustomGuardrailPolicyRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>策略 ID</p>
   */
  PolicyId: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerListRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>分页大小</p>
   */
  Limit: number
  /**
   * <p>分页偏移</p>
   */
  Offset: number
  /**
   * <p>密钥凭证ID</p>
   */
  SecretKeyId?: string
}

/**
 * 密钥信息
 */
export interface CNAPIGwSecretKey {
  /**
   * <p>绑定数</p>
   */
  BindCount?: number
  /**
   * <p>是否可以绑定</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CanBind?: boolean
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>密钥生成方式。</p><p>枚举值：</p><ul><li>System： 系统自动生成</li><li>Custom： 用户自定义</li><li>KMS： 使用 KMS 密钥</li></ul>
   */
  GenerateType?: string
  /**
   * <p>JWT凭证配置</p>
   */
  JWTCredentialConfig?: AIGWJWTCredentialConfig
  /**
   * <p>KMS凭证名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KmsKeyName?: string
  /**
   * <p>KMS凭证版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KmsKeyVersion?: string
  /**
   * <p>修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>密钥名字</p>
   */
  Name?: string
  /**
   * <p>OAuth2凭证配置</p>
   */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig
  /**
   * <p>OIDC凭证配置</p>
   */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig
  /**
   * <p>Agent 密钥类型</p>
   */
  Provider?: string
  /**
   * <p>密钥归属资源类型。</p><p>枚举值：</p><ul><li>Consumer： 消费者</li><li>ModelService： 模型服务</li></ul>
   */
  ResourceType?: string
  /**
   * <p>密钥id</p>
   */
  SecretKeyId?: string
  /**
   * <p>密钥协议类型。</p>
   */
  SecretType?: string
  /**
   * <p>密钥明文</p>
   */
  SecretValue?: string
  /**
   * <p>状态。</p><p>枚举值：</p><ul><li>Enable： 启用</li><li>Disable： 禁用</li></ul>
   */
  Status?: string
  /**
   * <p>同步状态</p><p>枚举值：</p><ul><li>Fail： 失败</li><li>Success： 成功</li></ul>
   */
  SyncStatus?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Public： 公共</li><li>Private： 私有</li><li>SourceDeleted： 资源删除</li></ul>
   */
  SourceType?: string
  /**
   * <p>同步版本</p>
   */
  SyncedVersion?: string
  /**
   * <p>AK/SK凭证配置</p>
   */
  AKSKCredentialConfig?: AIGWAKSKCredentialConfig
  /**
   * <p>CAM凭证配置</p>
   */
  CAMCredentialConfig?: AIGWCAMCredentialConfig
  /**
   * <p>Bearer Token凭证配置</p>
   */
  BearerTokenCredentialConfig?: AIGWBearerTokenCredentialConfig
  /**
   * <p>Basic Auth凭证配置</p>
   */
  BasicCredentialConfig?: AIGWBasicCredentialConfig
  /**
   * <p>自定义Header凭证配置</p>
   */
  CustomHeaderCredentialConfig?: AIGWCustomHeaderCredentialConfig
  /**
   * <p>自定义Query参数凭证配置</p>
   */
  QueryParamCredentialConfig?: AIGWQueryParamCredentialConfig
  /**
   * <p>该消费者密钥绑定的模型密钥列表</p>
   */
  BoundModelSecretKeys?: Array<AIGWSimpleSecretKey>
  /**
   * <p>绑定了该模型密钥的消费者密钥列表</p>
   */
  BoundConsumerSecretKeys?: Array<AIGWSimpleSecretKey>
  /**
   * <p>可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。凭证内容生成方式：System 自动生成、Custom 自定义、KMS。旧 GenerateType=AutoWithConsumer 映射为 System；其他值保持原 GenerateType，未知值由前端显示“未知”。不改写原 GenerateType。</p>
   */
  CredentialGenerateType?: string
  /**
   * <p>可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。创建来源：Manual 手动新建、AutoWithConsumer 随消费者自动新建、Batch 批量新建。按持久化 BatchId 和原 GenerateType 判定，不按名称前缀猜测。</p>
   */
  CreationSource?: string
  /**
   * <p>可选返回字段，仅 IncludeCreationInfo=true 且 ResourceType=Consumer 时存在。批量创建填原批次 ID，非批量为空字符串。来源关联随密钥保留，不因批次结果过期而消失；此字段不表示批次结果或明文仍可读取。</p>
   */
  BatchId?: string
  /**
   * <p>最后一个有效整数秒，UTC RFC3339；其后一秒起到期。永久或不适用时为空字符串。</p>
   */
  ExpireTime?: string
  /**
   * <p>到期日，按 ExpireTimeZone 返回 YYYY-MM-DD；永久或不适用时为空字符串。</p>
   */
  ExpireDate?: string
  /**
   * <p>到期时间的 IANA 时区，如 Asia/Shanghai；永久或不适用时为空字符串。</p>
   */
  ExpireTimeZone?: string
  /**
   * <p>到期前提醒天数，降序排列；无提醒、永久或不适用时为空数组。</p>
   */
  ReminderDays?: Array<number | bigint>
  /**
   * <p>有效期乐观锁版本，修改时作为 ExpectedExpireVersion 传回；不适用时为 0。</p>
   */
  ExpireVersion?: number
  /**
   * <p>有效期状态：NotApplicable、Permanent、Valid、ExpiringSoon、Expired；ExpiringSoon 表示剩余有效期不超过 7 天。</p>
   */
  ExpirationStatus?: string
  /**
   * <p>有效期配置同步状态：NotApplicable、Pending、CPApplied、Failed。CPApplied 表示控制面应用完成，不代表全部数据面已确认。</p>
   */
  ExpirationSyncStatus?: string
  /**
   * <p>禁用原因：空字符串、Manual、Expired、Unknown。</p>
   */
  DisableReason?: string
  /**
   * <p>恢复启用时间，UTC RFC3339；无记录或不适用时为空字符串。</p>
   */
  RecoveryTime?: string
  /**
   * <p>是否允许通过专用查看接口读取 API Key 明文；综合密钥状态、到期状态与当前调用方权限判断。</p>
   */
  CanRevealSecretValue?: boolean
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelAPI返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelAPIResponse {
  /**
   * <p>是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生网关服务预览信息
 */
export interface KongServicePreview {
  /**
   * <p>服务ID</p>
   */
  ID: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>是否可编辑</p>
   */
  Editable?: boolean
  /**
   * <p>服务名字</p>
   */
  Name?: string
  /**
   * <p>请求路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<string>
  /**
   * <p>后端配置</p>
   */
  UpstreamInfo?: KongUpstreamInfo
  /**
   * <p>后端类型</p>
   */
  UpstreamType?: string
  /**
   * <p>该服务是否有服务级熔断策略。service=有，前端显示 [熔断]；空字符串=无，不显示</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BreakerBadge?: string
  /**
   * <p>该服务是否被别的熔断策略当作降级目标。referenced=被至少一个策略引用，前端显示 [降级目标]；空字符串=没有被引用，不显示</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FallbackTargetBadge?: string
}

/**
 * UpdateCloudNativeAPIGatewayMCPTools返回参数结构体
 */
export interface UpdateCloudNativeAPIGatewayMCPToolsResponse {
  /**
   * <p>导入任务的ID</p>
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型访问组列表
 */
export interface AIGWMAGList {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>MAG列表</p>
   */
  MagList?: Array<AIGWMAGInfo>
}

/**
 * CreateCloudNativeAPIGatewayLLMModelService返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelServiceResponse {
  /**
   * <p>是否成功</p>
   */
  Result?: boolean
  /**
   * <p>模型服务 ID，全局唯一标识。</p>
   */
  ModelServiceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCloudNativeAPIGatewayMCPTools请求参数结构体
 */
export interface UpdateCloudNativeAPIGatewayMCPToolsRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  MCPServerId: string
  /**
   * <p>待导入的MCP Tools列表</p>
   */
  Tools: Array<CNAPIGwMCPTool>
}

/**
 * RemoveCloudNativeAPIGatewayConsumerInGroup请求参数结构体
 */
export interface RemoveCloudNativeAPIGatewayConsumerInGroupRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * <p>消费者组 ID（以 cg- 开头）。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>消费者 ID 列表，长度 1-10。</p>
   */
  ConsumerIds: Array<string>
}

/**
 * MCP路由 Header规则对象
 */
export interface AIGWHeaderRule {
  /**
   * <p>Header的Key</p>
   */
  Key: string
  /**
   * <p>Header匹配规则</p><p>枚举值：</p><ul><li>Exact： 精确</li><li>Prefix： 前缀</li><li>Regex： 正则</li></ul>
   */
  MatchType: string
  /**
   * <p>Header匹配的值</p>
   */
  Value: string
}

/**
 * 引擎实例的标签信息
 */
export interface InstanceTagInfo {
  /**
   * 标签键
   */
  TagKey?: string
  /**
   * 标签值
   */
  TagValue?: string
}

/**
 * 模型单价固定计费项，共用顶层PriceUnit。
 */
export interface AIGWLLMModelPriceBillingItem {
  /**
   * 目录返回的固定计费项编码，不支持自定义条件表达式。
   */
  ItemCode: string
  /**
   * 非负十进制人民币单价字符串，最多8位整数和8位小数，允许零价，不支持科学计数法。
   */
  Price: string
}

/**
 * CreateCloudNativeAPIGatewayMCPToolGroup返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPToolGroupResponse {
  /**
   * <p>MCP Tool分组的创建结果</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPIBindModelService返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse {
  /**
   * <p>是否成功</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关自定义 Header 凭证配置
 */
export interface AIGWCustomHeaderCredentialConfig {
  /**
   * <p>Header名</p>
   */
  HeaderName?: string
  /**
   * <p>Header值</p>
   */
  HeaderValue?: string
}

/**
 * DescribeCloudNativeAPIGatewayCertificates返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCertificatesResponse {
  /**
   * <p>无</p>
   */
  Result?: KongCertificatesList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务的后端配置
 */
export interface KongUpstreamInfo {
  /**
   * <p>负载均衡算法，默认为 round-robin，还支持 least-connections、consistent-hashing</p>
   */
  Algorithm?: string
  /**
   * <p>一致性哈希依据。取值 ip、header、cookie。仅 Algorithm 为 consistent-hashing 时有效</p>
   */
  HashOn?: string
  /**
   * <p>HashOn 为 header 时的请求 Header 名称，字符为数字、大小写字母、下划线和连字符</p>
   */
  HashOnHeader?: string
  /**
   * <p>HashOn 为 cookie 时的 Cookie 名称，字符为数字、大小写字母、下划线和连字符</p>
   */
  HashOnCookie?: string
  /**
   * <p>HashOn 为 cookie 时的 Cookie 路径。不传时为 /，必须以 / 开头</p>
   */
  HashOnCookiePath?: string
  /**
   * <p>一致性哈希的槽位数，范围 10 到 2147483647。仅 Algorithm 为 consistent-hashing 时有效</p>
   */
  Slots?: number
  /**
   * <p>CVM弹性伸缩组端口</p>
   */
  AutoScalingCvmPort?: number
  /**
   * <p>CVM 弹性伸缩组 ID，仅 UpstreamType 为 IPList 时有效。可通过弹性伸缩控制台或 DescribeAutoScalingGroups 获取，且伸缩组 VPC 须与网关 VPC 一致。</p>
   */
  AutoScalingGroupID?: string
  /**
   * <p>CVM弹性伸缩组生命周期挂钩状态</p>
   */
  AutoScalingHookStatus?: string
  /**
   * <p>CVM弹性伸缩组使用的CVM TAT命令状态</p>
   */
  AutoScalingTatCmdStatus?: string
  /**
   * <p>upstream健康状态HEALTHY（健康）, UNHEALTHY（异常）, HEALTHCHECKS_OFF（未开启）和NONE（不支持健康检查）</p>
   */
  HealthStatus?: string
  /**
   * <p>IP或域名</p>
   */
  Host?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>端口</p>
   */
  Port?: number
  /**
   * <p>精确的服务来源类型，新建服务来源时候传入的类型</p>
   */
  RealSourceType?: string
  /**
   * <p>云函数是否开启CAM鉴权，不填时默认为开启(true)</p>
   */
  ScfCamAuthEnable?: boolean
  /**
   * <p>云函数是否开启Base64编码，默认为false</p>
   */
  ScfIsBase64Encoded?: boolean
  /**
   * <p>云函数是否开启响应集成，默认为false</p>
   */
  ScfIsIntegratedResponse?: boolean
  /**
   * <p>SCF函数名</p>
   */
  ScfLambdaName?: string
  /**
   * <p>SCF函数版本</p>
   */
  ScfLambdaQualifier?: string
  /**
   * <p>SCF函数命名空间</p>
   */
  ScfNamespace?: string
  /**
   * <p>SCF函数类型</p>
   */
  ScfType?: string
  /**
   * <p>服务（注册中心或Kubernetes中的服务）名字</p>
   */
  ServiceName?: string
  /**
   * <p>冷启动时间，单位秒</p>
   */
  SlowStart?: number
  /**
   * <p>服务来源 ID。可通过 DescribeNativeGatewayServiceSources（查询网关服务来源实例列表）获取，或在控制台查看。</p>
   */
  SourceID?: string
  /**
   * <p>服务来源的名字</p>
   */
  SourceName?: string
  /**
   * <p>服务来源类型</p>
   */
  SourceType?: string
  /**
   * <p>服务后端类型是IPList时提供</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Targets?: Array<KongTarget>
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerACL请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerACLRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
  /**
   * <p>ACL类型</p><p>枚举值：</p><ul><li>None： 不开启</li><li>Allow： 白名单</li><li>Deny： 黑名单</li></ul><p>默认值：None</p>
   */
  ACLType: string
  /**
   * <p>需要关联的消费者ID列表</p>
   */
  ACLConsumerIds?: Array<string>
  /**
   * <p>需要关联的消费者组ID列表</p>
   */
  ACLConsumerGroupIds?: Array<string>
}

/**
 * 自定义安全护栏策略
 */
export interface CustomGuardrailPolicy {
  /**
   * <p>策略 ID</p>
   */
  PolicyId?: string
  /**
   * <p>策略名称</p>
   */
  Name?: string
  /**
   * <p>策略描述</p>
   */
  Description?: string
  /**
   * <p>策略期望启用状态；实际生效还需检查 EffectiveEnabled 和 SyncStatus。</p>
   */
  Enabled?: boolean
  /**
   * <p>当前控制面计算值：Enabled=true 且 SyncStatus=synced 时为 true。不代表一次真实业务请求已通过审核，也不替代 DP 同步/链路验证。</p>
   */
  EffectiveEnabled?: boolean
  /**
   * <p>审核服务配置</p>
   */
  ServiceConfig?: CustomGuardrailServiceConfig
  /**
   * <p>审核引擎鉴权的脱敏视图，仅返回鉴权类型、Header 名和密钥存在状态，不返回 ApiKey。</p>
   */
  AuthConfig?: CustomGuardrailAuthConfig
  /**
   * <p>审核响应判定配置</p>
   */
  DecisionConfig?: CustomGuardrailDecisionConfig
  /**
   * <p>处理行为配置</p>
   */
  BehaviorConfig?: CustomGuardrailBehaviorConfig
  /**
   * <p>过滤与采样配置</p>
   */
  FilterConfig?: CustomGuardrailFilterConfig
  /**
   * <p>生效范围</p>
   */
  Scope?: CustomGuardrailScope
  /**
   * <p>业务资源到 Kong Route 的绑定及插件投影信息，一个业务资源可能对应多个 Route。</p>
   */
  Bindings?: Array<CustomGuardrailPolicyBinding>
  /**
   * <p>同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。</p>
   */
  SyncStatus?: string
  /**
   * <p>配置同步错误摘要，无错误时可能省略。</p>
   */
  SyncError?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间</p>
   */
  ModificationTime?: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPRoute返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWCustomGuardrailPolicyList返回参数结构体
 */
export interface DescribeAIGWCustomGuardrailPolicyListResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DescribeAIGWCustomGuardrailPolicyListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumer返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerResponse {
  /**
   * <p>消费者详情</p>
   */
  Result?: CNAPIGwConsumer
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生网关证书预览信息
 */
export interface KongCertificatesPreview {
  /**
   * <p>绑定的域名</p>
   */
  BindDomains?: Array<string>
  /**
   * <p>ssl平台证书Id</p>
   */
  CertId?: string
  /**
   * <p>证书来源：native(kong自定义证书)<br>                    ssl(ssl平台证书)</p>
   */
  CertSource?: string
  /**
   * <p>证书上传时间</p>
   */
  CreateTime?: string
  /**
   * <p>证书pem格式</p>
   */
  Crt?: string
  /**
   * <p>证书过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>证书预览ID</p>
   */
  Id?: string
  /**
   * <p>证书签发时间</p>
   */
  IssueTime?: string
  /**
   * <p>证书私钥</p>
   */
  Key?: string
  /**
   * <p>证书名称</p>
   */
  Name?: string
  /**
   * <p>证书状态：expired(已过期)<br>                   active(生效中)</p>
   */
  Status?: string
  /**
   * <p>证书类型</p><p>枚举值：</p><ul><li>SVR： 服务证书</li><li>CA： CA证书</li></ul>
   */
  CertType?: string
  /**
   * <p>证书用途</p><p>枚举值：</p><ul><li>SERVER： 用作服务端证书</li><li>CLIENT： 用作客户端证书</li></ul><p>默认值：SERVER</p>
   */
  CertUsage?: string
  /**
   * <p>证书被引用的次数</p>
   */
  ReferCount?: number
}

/**
 * 默认kong路由，目前只在 LLM 模型 API相 关接口使用
 */
export interface DefaultKongRoute {
  /**
   * <p>服务名字</p>
   */
  Name: string
  /**
   * <p>服务ID</p>
   */
  ID?: string
  /**
   * <p>HTTP Method</p>
   */
  Methods?: Array<string>
  /**
   * <p>Http Path</p>
   */
  Paths?: Array<string>
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolVersion返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolVersionResponse {
  /**
   * <p>删除mcp tool版本结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolACL返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolACLResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生网关路由信息
 */
export interface KongRoutePreview {
  /**
   * <p>服务ID</p>
   */
  ID: string
  /**
   * <p>服务名字</p>
   */
  Name?: string
  /**
   * <p>请求方法列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Methods?: Array<string>
  /**
   * <p>路由Paths列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paths?: Array<string>
  /**
   * <p>路由Hosts列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hosts?: Array<string>
  /**
   * <p>协议列表</p>
   */
  Protocols?: Array<string>
  /**
   * <p>是否保留Host头</p>
   */
  PreserveHost?: boolean
  /**
   * <p>HTTPS重定向状态码</p>
   */
  HttpsRedirectStatusCode?: number
  /**
   * <p>是否去除路径前缀</p>
   */
  StripPath?: boolean
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>强制转换 https</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  ForceHttps?: boolean
  /**
   * <p>服务名</p>
   */
  ServiceName?: string
  /**
   * <p>服务ID</p>
   */
  ServiceID?: string
  /**
   * <p>目的端口</p>
   */
  DestinationPorts?: Array<number | bigint>
  /**
   * <p>路由匹配的 Headers 键值列表</p>
   */
  Headers?: Array<KVMapping>
  /**
   * <p>是否缓存请求body，默认true</p>
   */
  RequestBuffering?: boolean
  /**
   * <p>是否缓存响应body，默认true</p>
   */
  ResponseBuffering?: boolean
  /**
   * <p>正则优先级</p>
   */
  RegexPriority?: number
  /**
   * <p>querystring参数</p>
   */
  QueryStringParameters?: Array<KVMapping>
  /**
   * <p>路由来源</p>
   */
  RouteSource?: string
  /**
   * <p>用户绑定的业务标签（路由/服务标签分组能力，不含 Kong 内部 tag）。未绑定时字段为空数组或不返回。关联需求：路由/服务标签分组管理</p>
   */
  Tags?: Array<KongUserTagKV>
  /**
   * <p>超时时间，单位ms</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timeout?: number
  /**
   * <p>路由超时配置的来源。</p>
   */
  TimeoutSource?: string
  /**
   * <p>路由各 Host 的证书状态列表</p>
   */
  HostCerts?: Array<HostCertStatus>
  /**
   * <p>熔断标识：路由 route/inherited，服务 service；空串/缺失=无标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BreakerBadge?: string
}

/**
 * 负载均衡配置，仅服务来源（ServiceSource，SourceId 非空）场景生效。
 */
export interface AIGWLoadBalanceConfig {
  /**
   * <p>负载均衡类型</p><p>枚举值：</p><ul><li>RoundRobin： 轮询</li><li>WeightedRoundRobin： 加权轮询</li><li>LeastConnections： 最少连接</li><li>Random： 随机</li></ul><p>默认值：RoundRobin</p>
   */
  Algorithm?: string
}

/**
 * 自定义安全护栏资源同步失败信息
 */
export interface CustomGuardrailSyncFailure {
  /**
   * <p>资源类型；策略级错误时为 policy</p>
   */
  ResourceType?: string
  /**
   * <p>资源 ID</p>
   */
  ResourceId?: string
  /**
   * <p>底层 Kong Route ID</p>
   */
  RouteId?: string
  /**
   * <p>错误摘要</p>
   */
  Error?: string
}

/**
 * 云原生网关MCP后端信息，用于展示
 */
export interface AIGWMCPUpstreamInfoDetail {
  /**
   * <p>注册中心来源ID</p>
   */
  SourceId?: string
  /**
   * <p>注册中心来源名称, 入参不传，用于返回</p>
   */
  SourceName?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>服务 id</p>
   */
  MCPServerId?: string
  /**
   * <p>协议，UpstreamType是Registry 时必传</p><ul><li>http</li><li>https</li></ul>
   */
  Protocol?: string
  /**
   * <p>域名或ip</p>
   */
  Host?: string
  /**
   * <p>端口</p>
   */
  Port?: number
  /**
   * <p>服务 id</p>
   */
  ServiceId?: string
  /**
   * <p>服务名字</p>
   */
  ServiceName?: string
  /**
   * <p>服务分组</p>
   */
  ServiceGroup?: string
  /**
   * <p>mcp endpoint</p>
   */
  MCPEndpoint?: string
  /**
   * <p>SSE message路径</p>
   */
  MessageEndpoint?: string
  /**
   * <p>TLS配置</p>
   */
  TLSConfig?: AIGWUpstreamTLSConfig
}

/**
 * MCP Tool分组信息
 */
export interface AIGWToolGroup {
  /**
   * <p>MCP Tool分组的冲突处理策略</p>
   */
  ConflictStrategy?: string
  /**
   * <p>MCP Tool分组的创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>MCP Tool分组的描述</p>
   */
  Description?: string
  /**
   * <p>MCP Tool分组的展示名称</p>
   */
  DisplayName?: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId?: string
  /**
   * <p>MCP Tool的访问端点</p>
   */
  MCPEndpoint?: string
  /**
   * <p>MCP Tool分组名称</p>
   */
  Name?: string
  /**
   * <p>MCP Tool分组的状态</p><p>枚举值：</p><ul><li>Online： 在线</li><li>Offline： 下线</li><li>Error： 健康检查失败</li></ul>
   */
  Status?: string
  /**
   * <p>MCP Tool分组的工具数量上限</p>
   */
  ToolCountLimit?: number
  /**
   * <p>MCP Tool分组的修改时间</p>
   */
  UpdateTime?: string
}

/**
 * 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。
 */
export interface CustomGuardrailAuthConfigPatch {
  /**
   * <p>鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。</p>
   */
  AuthType?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。AuthType=api_key 时必填的有效 HTTP Header 名，例如 X-Audit-Key 或 Authorization；禁止协议保留头。AuthType=none 时不得填写。</p>
   */
  HeaderName?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。AuthType=api_key 时必填，作为 Header 完整值原样发送；如需 Bearer，调用方自行填写前缀。修改时省略可沿用已保存密钥；不能用 HasApiKey 代替真实密钥。</p>
   */
  ApiKey?: string
  /**
   * <p>true 表示清除已保存密钥，不能与 ApiKey 同时传入。仅传 ClearApiKey=true 时同时切换为 none 并清空鉴权 Header；也可通过 AuthType=none 清除既有密钥。</p><p>修改时省略本字段保留原值。</p>
   */
  ClearApiKey?: boolean
}

/**
 * 自定义安全护栏过滤与采样配置
 */
export interface CustomGuardrailFilterConfig {
  /**
   * <p>请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。</p>
   */
  RequestStreamMode?: string
  /**
   * <p>响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。</p>
   */
  ResponseStreamMode?: string
  /**
   * <p>请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。</p>
   */
  RequestKeywords?: Array<string>
  /**
   * <p>响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。</p>
   */
  ResponseKeywords?: Array<string>
  /**
   * <p>关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。</p>
   */
  KeywordMatchMode?: string
  /**
   * <p>关键词匹配是否区分大小写，创建默认 false。</p>
   */
  KeywordCaseSensitive?: boolean
  /**
   * <p>是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。</p>
   */
  SamplingEnabled?: boolean
  /**
   * <p>请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。</p>
   */
  RequestSamplingRate?: number
  /**
   * <p>响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。</p>
   */
  ResponseSamplingRate?: number
}

/**
 * 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。
 */
export interface CustomGuardrailServiceConfigPatch {
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。审核服务地址来源，必须显式选择 service（已有服务）或 manual（手动 URL）；不得省略、为空或 null。service 时 ServiceId 必填，manual 时 Endpoint 必填，两种地址互斥。</p>
   */
  AddressMode?: string
  /**
   * <p>AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。</p><p>修改时省略本字段保留原值。</p>
   */
  ServiceId?: string
  /**
   * <p>AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。</p><p>修改时省略本字段保留原值。</p>
   */
  Endpoint?: string
  /**
   * <p>是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SSLVerify?: boolean
  /**
   * <p>是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryPassthroughEnabled?: boolean
  /**
   * <p>允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。</p><p>修改时省略本字段保留原值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeaderAllowList?: Array<string>
}

/**
 * DescribeAIGWConsumerGroupAIQuotaAllocation返回参数结构体
 */
export interface DescribeAIGWConsumerGroupAIQuotaAllocationResponse {
  /**
   * <p>查询消费者组配额分配建议结果</p>
   */
  Result?: AIGWConsumerGroupAIQuotaAllocationResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * mcp tool版本信息
 */
export interface AIGWMCPToolVersion {
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>创建者</p>
   */
  Creator?: string
  /**
   * <p>是否生效</p>
   */
  IsActive?: boolean
  /**
   * <p>总参数</p>
   */
  TotalParam?: number
  /**
   * <p>版本号</p>
   */
  Version?: string
}

/**
 * 自定义安全护栏业务资源引用
 */
export interface CustomGuardrailResourceRef {
  /**
   * <p>被审核的业务资源类型：model_api 模型 API；mcp_server MCP Server（当前支持 Streamable HTTP）；agent_api Agent API（当前支持 A2A）。</p>
   */
  ResourceType?: string
  /**
   * <p>上述类型的管控业务资源 ID，可从 DescribeAIGWCustomGuardrailBindableResources 获取；不是审核引擎 ServiceId，也不是 Kong RouteId。请原样使用接口返回 ID。</p>
   */
  ResourceId?: string
}

/**
 * CreateCloudNativeAPIGatewayCertificate返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayCertificateResponse {
  /**
   * <p>创建证书结果</p>
   */
  Result?: CertificateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayAIServiceSource返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayAIServiceSourceResponse {
  /**
   * <p>修改服务来源返回结果</p>
   */
  Result?: AIGWModifyAIServiceSourceResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关LLM健康检查配置
 */
export interface AIGWLLMHealthCheckSetting {
  /**
   * <p>检查失败阈值</p>
   */
  HealthCheckFailThreshold: number
  /**
   * <p>检查间隔</p>
   */
  HealthCheckIntervalSecond: number
  /**
   * <p>检查恢复阈值</p>
   */
  HealthCheckRecoverThreshold: number
  /**
   * <p>检查超时时间</p>
   */
  HealthCheckTimeout: number
  /**
   * <p>检查路径</p>
   */
  HealthCheckPath?: string
}

/**
 * AI GW Sensitive Word Route
 */
export interface AIGWSensitiveWordRoute {
  /**
   * <p>是否开启</p>
   */
  Enabled?: boolean
  /**
   * <p>模型API ID列表</p>
   */
  ModelServiceRefs?: Array<string>
  /**
   * <p>查询接口会返回模型API的Name列表</p>
   */
  ModelServiceNames?: Array<string>
  /**
   * <p>路由方式</p><p>枚举值：</p><ul><li>Weighted： 权重路由</li><li>ModelName： 按模型名称路由</li></ul>
   */
  SelectedTypes?: Array<string>
  /**
   * <p>权重路由配置</p>
   */
  WeightedConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy>
  /**
   * <p>路由名称路由配置</p>
   */
  ModelNameConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy>
  /**
   * <p>敏感词路由单模型直选时的标准模型名称。仅在 Enabled=true、SelectedTypes 为空且 ModelServiceRefs 只有一个模型服务时可设置；使用 Weighted 或 ModelName 策略时应在相应配置条目中填写。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerACL请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerACLRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
}

/**
 * 跨服务降级配置
 */
export interface AIGWCrossServiceFallbackConfig {
  /**
   * <p>触发条件</p><p>枚举值：</p><ul><li>ServiceUnavailable： 服务不可用</li><li>ConnectionTimeout： 连接超时</li><li>RateLimited： 限流</li></ul>
   */
  TriggerConditions: Array<string>
  /**
   * <p>fallback 服务链</p>
   */
  FallbackServiceChain: Array<AIGWFallbackServiceItem>
  /**
   * <p>额度降级触发配置</p>
   */
  QuotaFallbackTrigger?: AIGWLLMQuotaFallbackTrigger
}

/**
 * IP 黑白名单配置。
 */
export interface AIGWLLMIPRestrictionResult {
  /**
   * <p>是否开启</p>
   */
  Enable?: boolean
  /**
   * <p>限制类型</p><p>枚举值：</p><ul><li>whiteList： 白名单</li><li>blackList： 黑名单</li></ul>
   */
  RestrictionType?: string
  /**
   * <p>IP 或 CIDR 列表，每项须为合法 IP/CIDR（支持 IPv4/IPv6）</p>
   */
  AddressList?: Array<string>
}

/**
 * CreateCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface CreateCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>密钥生成方式。</p><p>枚举值：</p><ul><li>System：系统自动生成</li><li>Custom：用户自定义（需传 SecretValue）</li><li>KMS：使用 KMS 密钥（需传 KmsKeyName 与 KmsKeyVersion）</li></ul>
   */
  GenerateType: string
  /**
   * <p>密钥名称，2-60 字符。</p>
   */
  Name: string
  /**
   * <p>密钥归属资源类型。</p><p>枚举值：</p><ul><li>Consumer：消费者</li><li>ModelService：模型服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>密钥协议类型。</p><p>枚举值：</p><ul><li>ApiKey</li><li>Basic</li><li>Hmac</li><li>OAuth2</li><li>JWT</li></ul>
   */
  SecretType: string
  /**
   * <p>密钥描述。最长 200 字符。</p>
   */
  Description?: string
  /**
   * <p>JWT凭证配置</p>
   */
  JWTCredentialConfig?: AIGWJWTCredentialConfig
  /**
   * <p>KMS 密钥名称。GenerateType=KMS 时必填。</p>
   */
  KmsKeyName?: string
  /**
   * <p>KMS 密钥版本。GenerateType=KMS 时必填。</p>
   */
  KmsKeyVersion?: string
  /**
   * <p>OAuth2.0凭证配置</p>
   */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig
  /**
   * <p>OIDC凭证配置</p>
   */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig
  /**
   * <p>第三方平台类型</p><p>枚举值：</p><ul><li>Dify： Dify平台</li></ul>
   */
  Provider?: string
  /**
   * <p>密钥值，长度 8-256。GenerateType=Custom 时必填。</p>
   */
  SecretValue?: string
  /**
   * <p>AK/SK凭证配置</p>
   */
  AKSKCredentialConfig?: AIGWAKSKCredentialConfig
  /**
   * <p>CAM凭证配置</p>
   */
  CAMCredentialConfig?: AIGWCAMCredentialConfig
  /**
   * <p>Bearer Token凭证配置</p>
   */
  BearerTokenCredentialConfig?: AIGWBearerTokenCredentialConfig
  /**
   * <p>自定义Header凭证配置</p>
   */
  CustomHeaderCredentialConfig?: AIGWCustomHeaderCredentialConfig
  /**
   * <p>自定义Query参数凭证配置</p>
   */
  QueryParamCredentialConfig?: AIGWQueryParamCredentialConfig
  /**
   * <p>Basic Auth凭证配置</p>
   */
  BasicCredentialConfig?: AIGWBasicCredentialConfig
  /**
   * <p>消费者私有 API Key 有效期配置，仅网关版本 &gt;= 3.9.9 支持。省略时默认 90 天、Asia/Shanghai（可受服务端策略限制）；旧版本省略仍为永久，显式传入则拒绝。不可为 null；不接受客户端过期时间戳。 仅 ResourceType=Consumer 且 SecretType=ApiKey 可配置；KMS 有限期受服务端同步能力限制。</p>
   */
  Validity?: APIKeyValidity
}

/**
 * ModifyAIGWCustomGuardrailPolicy请求参数结构体
 */
export interface ModifyAIGWCustomGuardrailPolicyRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>策略 ID</p>
   */
  PolicyId: string
  /**
   * <p>策略名称，长度 1～64</p>
   */
  Name?: string
  /**
   * <p>策略描述，最长 200；传空字符串可清空</p>
   */
  Description?: string
  /**
   * <p>是否启用策略</p>
   */
  Enabled?: boolean
  /**
   * <p>审核服务局部更新配置</p>
   */
  ServiceConfig?: CustomGuardrailServiceConfigPatch
  /**
   * <p>审核服务鉴权局部更新配置</p>
   */
  AuthConfig?: CustomGuardrailAuthConfigPatch
  /**
   * <p>审核响应判定局部更新配置</p>
   */
  DecisionConfig?: CustomGuardrailDecisionConfigPatch
  /**
   * <p>处理行为局部更新配置</p>
   */
  BehaviorConfig?: CustomGuardrailBehaviorConfigPatch
  /**
   * <p>过滤与采样局部更新配置</p>
   */
  FilterConfig?: CustomGuardrailFilterConfigPatch
  /**
   * <p>资源绑定范围，global 或 resource。修改时传入的是新的完整范围，不是增量追加。</p>
   */
  Scope?: CustomGuardrailScopeInput
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolACL请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolACLRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
  /**
   * <p>MCP工具ID</p>
   */
  ToolId: string
  /**
   * <p>鉴权类型</p><p>枚举值：</p><ul><li>None： 继承server鉴权类型</li><li>Allow： 白名单</li><li>Deny： 黑名单</li></ul>
   */
  ACLType: string
  /**
   * <p>需要关联的消费者ID列表</p>
   */
  ACLConsumerIds?: Array<string>
  /**
   * <p>需要关联的消费者组ID列表</p>
   */
  ACLConsumerGroupIds?: Array<string>
}

/**
 * 用于定义kong插件自定义健康检查的配置
 */
export interface AIGWHealthCheckSetting {
  /**
   * <p>健康检查类型</p><p>枚举值：</p><ul><li>MCP： 标准mcp</li><li>HTTP： http</li></ul>
   */
  HealthCheckType: string
  /**
   * <p>检查间隔</p>
   */
  HealthCheckIntervalSecond: number
  /**
   * <p>检查超时时间</p>
   */
  HealthCheckTimeout: number
  /**
   * <p>检查失败阈值</p>
   */
  HealthCheckFailThreshold: number
  /**
   * <p>检查恢复阈值</p>
   */
  HealthCheckRecoverThreshold: number
  /**
   * <p>检查路径</p>
   */
  HealthCheckPath?: string
  /**
   * <p>检查方法</p>
   */
  HealthCheckMethod?: string
  /**
   * <p>健康检查自定义范围状态码，每项格式 ^\d{3}-\d{3}$；200 ≤ start ≤ end ≤ 599；最多 10 个</p>
   */
  HealthyHttpStatusRanges?: Array<string>
  /**
   * <p>健康检查自定义状态码数组，200 ≤ code ≤ 599；最多 20 个；</p>
   */
  HealthyHttpStatuses?: Array<number | bigint>
  /**
   * <p>状态码模式</p><p>枚举值：</p><ul><li>default： 内置默认判定（2xx），不接受非空集合</li><li>custom： 自定义集合，集合为空表示全部不命中。不传=沿用存量</li></ul>
   */
  HealthyStatusMode?: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPRoute请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPRouteRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>路由ID</p>
   */
  RouteId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelPrice请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelPriceRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>模型价格ID</p>
   * @deprecated
   */
  Id?: number
  /**
   * <p>模型单价配置UUID</p>
   */
  ModelPriceId?: string
}

/**
 * RemoveAIGWConsumerAuthFromResource返回参数结构体
 */
export interface RemoveAIGWConsumerAuthFromResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddAIGWAuthResourceToConsumer返回参数结构体
 */
export interface AddAIGWAuthResourceToConsumerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改配额接口响应结构
 */
export interface AIGWModifyAIQuotaResult {
  /**
   * <p>修改是否成功</p><p>枚举值：</p><ul><li>true： 修改成功</li><li>false： 修改失败</li></ul>
   */
  Success?: boolean
  /**
   * <p>Source字段是否发生修改</p><p>枚举值：</p><ul><li>true： Source字段发生修改</li><li>false： Source字段未发生修改</li></ul><p>ConsumerGroup 规则始终返回 false。</p>
   */
  SourceChanged?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersion返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolVersionResponse {
  /**
   * <p>tool版本的json snapshot</p>
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayAIQuota请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayAIQuotaRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>配额id</p>
   */
  Id: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelService返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelServiceResponse {
  /**
   * <p>是否成功</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP Tool 信息
 */
export interface CNAPIGwMCPTool {
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>展示名字</p>
   */
  DisplayName: string
  /**
   * <p>方法</p><p>枚举值：</p><ul><li>GET： GET</li><li>POST： POST</li><li>PUT： PUT</li><li>DELETE： DELETE</li><li>PATCH： PATCH</li></ul>
   */
  Method: string
  /**
   * <p>描述</p>
   */
  Description: string
  /**
   * <p>工具 id</p>
   */
  ToolId?: string
  /**
   * <p>报文格式</p>
   */
  ContentType?: string
  /**
   * <p>服务 id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceId?: string
  /**
   * <p>路径</p>
   */
  Path?: string
  /**
   * <p>参数</p>
   */
  InputParams?: Array<CNAPIGwMCPToolParam>
  /**
   * <p>创建时间</p><p>参数格式：yyyy-MM-dd hh:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：yyyy-MM-dd hh:mm:ss</p>
   */
  UpdateTime?: string
  /**
   * <p>tool状态</p><p>枚举值：</p><ul><li>Enable： 启用</li><li>Disable： 禁用</li><li>Frozen： 冻结，配额不足冻结</li></ul>
   */
  Status?: string
  /**
   * <p>当前版本号</p>
   */
  CurrentVersion?: string
  /**
   * <p>工具类型</p>
   */
  Type?: string
  /**
   * <p>数据库配置</p>
   */
  DatabaseConfig?: AIGWMCPToolDBConfig
}

/**
 * ModifyCloudNativeAPIGatewayAIServiceSource请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayAIServiceSourceRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>服务来源名字</p>
   */
  SourceName: string
  /**
   * <p>服务来源类型</p><p>枚举值：</p><ul><li>Registry： 普通注册中心</li><li>MCPRegistry： MCP注册中心</li><li>DNS： 域名服务</li></ul>
   */
  SourceType?: string
  /**
   * <p>服务来源id</p>
   */
  SourceId?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>来源信息</p>
   */
  SourceInfo?: CNAPIGwAIServiceSourceInfo
}

/**
 * ModifyCloudNativeAPIGatewayMCPRoute请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPRouteRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>Route ID</p>
   */
  RouteId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>Header 匹配规则</p>
   */
  HeaderMatch?: Array<AIGWHeaderRule>
  /**
   * <p>http method</p>
   */
  Methods?: Array<string>
  /**
   * <p>路径</p>
   */
  Path?: string
  /**
   * <p>匹配规则</p><p>枚举值：</p><ul><li>Exact： 精确</li><li>Prefix： 前缀</li><li>Regex： 正则</li></ul>
   */
  PathMatchType?: string
  /**
   * <p>路由优先级</p>
   */
  Priority?: number
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse {
  /**
   * 是否成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGateway返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayResponse {
  /**
   * 删除云原生API网关实例响应结果。
   */
  Result?: DeleteCloudNativeAPIGatewayResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayCertificate请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayCertificateRequest {
  /**
   * <p>ssl平台证书 Id</p>
   */
  CertId: string
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>绑定的域名</p>
   */
  BindDomains?: Array<string>
  /**
   * <p>证书名称</p>
   */
  Name?: string
  /**
   * <p>证书类型</p><p>枚举值：</p><ul><li>SVR：  服务证书</li><li>CA： CA证书</li></ul>
   */
  CertType?: string
  /**
   * <p>证书用途</p><p>枚举值：</p><ul><li>SERVER： 作为服务端证书</li><li>CLIENT： 作为客户端证书</li></ul><p>默认值：SERVER</p>
   */
  CertUsage?: string
  /**
   * <p>证书私钥（已废弃，请使用 CertId 通过SSL平台管理证书）</p>
   * @deprecated
   */
  Key?: string
  /**
   * <p>证书PEM格式内容（已废弃，请使用 CertId 通过SSL平台管理证书）</p>
   * @deprecated
   */
  Crt?: string
}

/**
 * DescribeCloudNativeAPIGatewayAIServiceSourceList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIServiceSourceListResponse {
  /**
   * <p>MCP Server 列表结果</p>
   */
  Result?: CNAPIGwAIServiceSourceList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGateway返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP路由对象
 */
export interface AIGWMCPRoute {
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>路由表达式</p>
   */
  Expression?: string
  /**
   * <p>Header匹配规则</p>
   */
  HeaderMatch?: Array<AIGWHeaderRule>
  /**
   * <p>是否为默认路由</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
   */
  IsDefault?: boolean
  /**
   * <p>http path</p>
   */
  Methods?: Array<string>
  /**
   * <p>路由名称</p>
   */
  Name?: string
  /**
   * <p>路由路径</p>
   */
  Path?: string
  /**
   * <p>路径匹配方式</p><p>枚举值：</p><ul><li>Exact： 精确</li><li>Prefix： 前缀</li><li>Regex： 正则</li></ul>
   */
  PathMatchType?: string
  /**
   * <p>优先级</p>
   */
  Priority?: number
  /**
   * <p>路由ID</p>
   */
  RouteId?: string
  /**
   * <p>启用/禁用状态</p><p>枚举值：</p><ul><li>Enabled： 启用</li><li>Disabled： 禁用</li></ul>
   */
  Status?: string
  /**
   * <p>是否开启保留原Host功能</p>
   */
  PreserveHost?: boolean
  /**
   * <p>路由描述</p>
   */
  Description?: string
}

/**
 * AI 网关 mcp server 下所有 tool 的 ACL 状态
 */
export interface AIGWMCPToolACLListResult {
  /**
   * <p>黑白名单鉴权类型</p><p>枚举值：</p><ul><li>None： 不鉴权</li><li>Allow： 白名单</li><li>Deny： 黑名单</li></ul>
   */
  ACLType?: string
  /**
   * <p>数据列表</p>
   */
  DataList?: Array<AIGWMCPToolACLItem>
  /**
   * <p>计数</p>
   */
  TotalCount?: number
}

/**
 * ExportAIGWCustomGuardrailHits返回参数结构体
 */
export interface ExportAIGWCustomGuardrailHitsResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: ExportAIGWCustomGuardrailHitsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关授权模型访问范围
 */
export interface AIGWAuthModelScopeItem {
  /**
   * <p>授权主体 ID，如消费者组、消费者</p>
   */
  PrincipalId?: string
  /**
   * <p>授权主体名称，如消费者组、消费者</p>
   */
  PrincipalName?: string
  /**
   * <p>模型范围原始配置</p>
   */
  ModelScope?: AIGWModelScope
  /**
   * <p>MAG 已展开、保序去重后的可用模型名称列表</p>
   */
  EffectiveModelNames?: Array<string>
  /**
   * <p>最终生效的模型与供应商明细。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EffectiveAllowedModels?: Array<AIGWAllowedModel>
}

/**
 * 自定义安全护栏审核响应判定配置
 */
export interface CustomGuardrailDecisionConfigInput {
  /**
   * <p>仅支持 field_mapping（自定义字段映射），必须显式填写；不允许 standard_v2、空字符串或 null。只决定如何解析审核响应，网关送审请求仍使用统一 Schema 2.0 封装。</p>
   */
  ContractMode: string
  /**
   * <p>必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。</p>
   */
  BlockMessageMode: string
  /**
   * <p>自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。</p>
   */
  FieldMapping: CustomGuardrailFieldMappingInput
  /**
   * <p>默认/兜底拦截提示，长度 1～512 字符，不是替换 Body。BlockMessageMode=default 时必填且不能为空白；创建/草稿测试使用 response 模式时可省略，后端补充系统兜底提示。修改时省略保留原值，显式空值不用于清空文案。</p>
   */
  BlockMessage?: string
  /**
   * <p>是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RewriteEnabled?: boolean
}

/**
 * 参数改写匹配条件
 */
export interface AIGWLLMParamRewriteCondition {
  /**
   * 位置。规则取值：
- req-body：请求 Body
- req-query：请求 Query
- resp-body：响应 Body
条件还可以取 req-header、resp-header。请求阶段只能使用请求侧位置，响应阶段只能使用响应侧位置。Header 键名不区分大小写。
   */
  Location?: string
  /**
   * 参数路径。最大 128 字符。未转义的点号表示分层，反斜杠加点表示键名里的点。不支持数组下标。旧结构中，请求 Body 最多 1 个未转义点号，响应 Body 最多 2 个。有序规则的路径最多 5 段。查询参数不能分层，只允许字母、数字、下划线和中划线。
   */
  Key?: string
  /**
   * 比较方式。取值：
- eq：等于
- ne：不等于
- exists：字段存在
- absent：字段不存在
等于和不等于需要 Value。存在和不存在不要传 Value。
   */
  Operator?: string
  /**
   * 条件值类型。取值：string、number、boolean、json。等于和不等于未传时按 string 处理。
   */
  ValueType?: string
  /**
   * 参数值。按 JSON 书写，长度不超过 4096 字节。字符串、数字、布尔、对象或数组直接写 JSON 值。等于和不等于时必填；存在、不存在和删除时不要传。旧结构重命名时，该字段是新的参数路径字符串。有序规则重命名使用 NewKey，不要传本字段。
   */
  Value?: string
}

/**
 * CreateCloudNativeAPIGatewayLLMModelPrice返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelPriceResponse {
  /**
   * <p>创建模型单价配置结果</p>
   */
  Result?: AIGWLLMModelPriceCreationResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayAIQuota请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayAIQuotaRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Consumer： 消费者</li><li>ConsumerGroup： 消费者组 / 组织节点</li><li>ModelService： 模型服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： token总数</li><li>Cost： 成本</li></ul>
   */
  QuotaType: string
  /**
   * <p>配额周期</p><p>枚举值：</p><ul><li>Day： 天</li><li>Week： 周</li><li>Month： 月</li><li>Year： 年</li></ul>
   */
  PeriodUnit: string
  /**
   * <p>消费者 ID。ResourceType=ConsumerGroup 时填写组织节点 UUID。</p>
   */
  ResourceId?: string
  /**
   * <p>启动</p>
   */
  Enabled?: boolean
  /**
   * <p>配额</p>
   */
  QuotaLimit?: number
  /**
   * <p>配额超限行为</p><p>枚举值：</p><ul><li>Reject： 拒绝请求</li><li>AllowOverage： 允许超支</li></ul><p>Scope=Specified场景，强制为Reject</p>
   */
  ExceedAction?: string
  /**
   * <p>缓存是否计入</p>
   */
  CacheHitStat?: string
  /**
   * <p>Consumer粒度下某配额资源的子资源范围</p><p>枚举值：</p><ul><li>All： 某配额资源的全部子资源</li><li>Specified： 某配额资源的指定子资源</li></ul><p>Scope 切换时必传（All / Specified）；不传表示不切换</p>
   */
  Scope?: string
  /**
   * <p>Consumer粒度下的配额资源类型</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li></ul><p>默认值：ModelService</p>
   */
  SubResourceType?: string
  /**
   * <p>Consumer粒度下的配额资源的子资源信息列表</p>
   */
  SubResources?: Array<AIGWQuotaSubItem>
  /**
   * <p>是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。</p>
   */
  SetExceedPercentage?: boolean
  /**
   * <p>超量百分比，仅 Consumer 开启 SetExceedPercentage 时设置，范围 1～100；ConsumerGroup 不支持超量百分比。</p>
   */
  ExceedPercentage?: number
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverEnabled?: boolean
  /**
   * <p>月末结转额度上限，QuotaCarryOverEnabled=true 时必填，需 &gt;0 且 ≤ QuotaLimit；QuotaCarryOverEnabled=false 时忽略该字段</p>
   */
  QuotaCarryOverLimit?: number
  /**
   * <p>仅 ResourceType=User 时必填。Each 为每个用户配置独立额度，Specified 为一个指定用户配置独立额度。相同子资源类型、配额类型和周期下，启用的指定用户规则优先。</p>
   */
  UserScope?: string
  /**
   * <p>UserScope=Specified 时必填一个用户 ID。UserScope=Each 时省略或传空串。去除首尾 ASCII 空白后长度为 1～128 字节，区分大小写，仅支持英文字母、数字和字符 _、-、.、@。</p>
   */
  UserId?: string
}

/**
 * UnbindCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface UnbindCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏审核服务鉴权配置
 */
export interface CustomGuardrailAuthConfigInput {
  /**
   * <p>鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。</p>
   */
  AuthType: string
  /**
   * <p>AuthType=api_key 时必填的有效 HTTP Header 名，例如 X-Audit-Key 或 Authorization；禁止协议保留头。AuthType=none 时不得填写。</p>
   */
  HeaderName?: string
  /**
   * <p>AuthType=api_key 时必填，作为 Header 完整值原样发送；如需 Bearer，调用方自行填写前缀。修改时省略可沿用已保存密钥；不能用 HasApiKey 代替真实密钥。</p>
   */
  ApiKey?: string
}

/**
 * AI 网关Token长度路由规则
 */
export interface AIGWTokenLengthRouteRule {
  /**
   * <p>token 长度下界，闭区间；0 合法</p>
   */
  MinTokenLength: number
  /**
   * <p>token 长度上界，闭区间</p>
   */
  MaxTokenLength: number
  /**
   * <p>命中该分段后执行的二级路由</p>
   */
  Target: AIGWLLMModelServiceSubRoute
}

/**
 * LLM 模型服务
 */
export interface CloudNativeAPIGatewayLLMModelService {
  /**
   * <p>模型服务 ID。</p>
   */
  Id?: string
  /**
   * <p>模型服务名称。</p>
   */
  Name?: string
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>修改时间。</p>
   */
  ModifyTime?: string
  /**
   * <p>服务类型，目前只支持xa0LLMService。</p>
   */
  ServiceType?: string
  /**
   * <p>选择模型提供商, 选项：OpenAI、Anthropic、Azure OpenAI、自定义HTTP。</p>
   */
  ModelProvider?: string
  /**
   * <p>API协议标准，根据供应商动态变化：OpenAI→OpenAI/v1，Anthropic→Anthropic/v1等</p>
   */
  ModelProtocol?: string
  /**
   * <p>自定义的模型请求 URL。</p>
   */
  UpstreamURL?: string
  /**
   * <p>模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。</p>
   */
  ModelSelector?: string
  /**
   * <p>默认模型，模型选择方式为 Specify 时必填。</p>
   */
  DefaultModel?: string
  /**
   * <p>开启模型降级，模型选择方式为 Specify 时必填。</p>
   */
  EnableModelFallback?: boolean
  /**
   * <p>可以配置备用模型规则，EnableSpecifyModelFallbackxa0为 true 时必填。</p>
   */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule
  /**
   * <p>开启模型参数校验，是否校验客户端传递的 model 参数,xa0模型选择方式为 PassThrough 时必填。</p>
   */
  EnableModelParamCheck?: boolean
  /**
   * <p>模型检验信息，EnableModelParamCheckxa0为 true 时必填。</p>
   */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo
  /**
   * <p>描述。</p>
   */
  Description?: string
  /**
   * <p>连接超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p><p>默认值：10000</p>
   */
  ConnectTimeout?: number
  /**
   * <p>写入超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p><p>默认值：60000</p>
   */
  WriteTimeout?: number
  /**
   * <p>读取超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p>
   */
  ReadTimeout?: number
  /**
   * <p>重试次数</p><p>取值范围：[0, 5]</p><p>单位：次</p><p>默认值：0</p>
   */
  Retries?: number
  /**
   * <p>路径拼接模式</p><p>枚举值：</p><ul><li>FixedPath： 固定路径</li><li>AutoConcat： 自动拼接</li></ul>
   */
  UpstreamUrlMode?: string
  /**
   * <p>sni</p>
   */
  SNI?: string
  /**
   * <p>配额限制</p>
   */
  QuotaLimit?: AIGWLLMQuotaLimit
  /**
   * <p>标签</p>
   */
  Tags?: string
  /**
   * <p>绑定的模型服务秘钥</p>
   */
  SecretKeyIds?: Array<string>
  /**
   * <p>模型改写规则</p>
   */
  ModelRewriteRules?: Array<AIGWModelRewriteRule>
  /**
   * <p>服务来源</p>
   */
  SourceId?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>命名空间</p>
   */
  Protocol?: string
  /**
   * <p>扩展参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>模型自定义供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>是否开启密钥轮转</p>
   */
  KeyRotationEnabled?: boolean
  /**
   * <p>密钥轮转周期</p><p>单位：天</p>
   */
  KeyRotationPeriodDays?: number
  /**
   * <p>外部服务来源ID</p>
   */
  ExternalInstanceId?: string
  /**
   * <p>负载均衡配置。</p>
   */
  LoadBalanceConfig?: AIGWLoadBalanceConfig
  /**
   * <p>是否可以发布到广场</p>
   */
  CanPublish?: boolean
  /**
   * <p>发布状态</p><p>枚举值：</p><ul><li>Unpublished： 未发布</li><li>Published： 已发布</li></ul>
   */
  PublishStatus?: string
  /**
   * <p>同步状态</p><p>枚举值：</p><ul><li>Success： 成功</li><li>Fail： 失败</li></ul>
   */
  SyncStatus?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Public： 公共</li><li>Private： 私有</li><li>SourceDeleted： 资源删除</li></ul>
   */
  SourceType?: string
  /**
   * <p>同步版本</p>
   */
  SyncedVersion?: string
  /**
   * <p>模型服务状态</p><p>枚举值：</p><ul><li>Online：  已上线</li><li>Offline： 已下线</li><li>Error： 健康检查异常</li></ul>
   */
  Status?: string
  /**
   * <p>是否启用健康检查</p>
   */
  EnableHealthCheck?: boolean
  /**
   * <p>健康检查配置</p>
   */
  HealthCheck?: AIGWLLMHealthCheckSetting
  /**
   * <p>内容长度限制配置</p>
   */
  LengthLimitConfig?: AIGWLengthLimitConfig
  /**
   * <p>智能负载均衡配置。</p>
   */
  SmartBalance?: AIGWSmartBalanceConfig
  /**
   * <p>模型自定义供应商 ID</p>
   */
  CustomProviderId?: string
}

/**
 * RollbackCloudNativeAPIGatewayMCPToolVersion返回参数结构体
 */
export interface RollbackCloudNativeAPIGatewayMCPToolVersionResponse {
  /**
   * <p>操作结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayCertificateDetails请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCertificateDetailsRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 证书Id
   */
  Id: string
}

/**
 * CheckCloudNativeAPIGatewayMCPToolVersionExist返回参数结构体
 */
export interface CheckCloudNativeAPIGatewayMCPToolVersionExistResponse {
  /**
   * <p>版本是否存在</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckCloudNativeAPIGatewayMCPRouteMatch返回参数结构体
 */
export interface CheckCloudNativeAPIGatewayMCPRouteMatchResponse {
  /**
   * <p>是否冲突</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: AIGWMCPRouteCheckResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerAuth请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerAuthRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
  /**
   * <p>认证类型</p><p>枚举值：</p><ul><li>None： 无认证</li><li>ApiKey： API Key认证</li></ul>
   */
  AuthType: string
  /**
   * <p>JWT认证配置</p>
   */
  JWTAuthConfig?: AIGWJWTAuthPluginConfig
  /**
   * <p>OAuth认证配置</p>
   */
  OAuthAuthConfig?: AIGWOAuthAuthPluginConfig
  /**
   * <p>OIDC认证配置</p>
   */
  OIDCAuthConfig?: AIGWOIDCAuthPluginConfig
}

/**
 * DescribeAIGWConsumerGroupAIQuotaList请求参数结构体
 */
export interface DescribeAIGWConsumerGroupAIQuotaListRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>当前消费者组的组织 UUID，与 ResourceType=ConsumerGroup 配额的 ResourceId 相同。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>关系范围。CurrentAndAncestors：当前组及沿全部父边可达的祖先；DescendantsAndDirectConsumers：沿全部子边可达的所有后代组，以及本组存在且未软删除的全部直属消费者，不含后代组成员。自定义和同步组织均不按 IsPrimary 筛选，重复资源按类型和 UUID 去重。</p>
   */
  RelationType: string
  /**
   * <p>每页规则数，必填，范围 1～100。</p>
   */
  Limit?: number
  /**
   * <p>可选，RequestCount、TotalToken、Cost；省略查询全部类型。</p>
   */
  QuotaType?: string
  /**
   * <p>配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。 可选，省略查询全部周期。</p>
   */
  PeriodUnit?: string
  /**
   * <p>告警等级过滤，可选 Normal、Warning、NearLimit、Exceeded，最多 4 项。仅过滤列表，不影响全范围 AlarmStatistics。</p>
   */
  AlarmLevels?: Array<string>
  /**
   * <p>分页偏移量，可选，默认 0，不能小于 0。</p>
   */
  Offset?: number
}

/**
 * AddCloudNativeAPIGatewayConsumerGroupAuth请求参数结构体
 */
export interface AddCloudNativeAPIGatewayConsumerGroupAuthRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>对应资源的 ID。</p><ul><li>ResourceType=ModelAPI 时是模型 API ID</li><li>ResourceType=MCPServer 时是 MCP Server ID</li></ul>
   */
  ResourceId: string
  /**
   * <p>消费者组 ID 列表（每个 ID 以 cg- 开头），长度 1-10。</p>
   */
  ConsumerGroupIds: Array<string>
  /**
   * <p>AI网关模型可用范围</p>
   */
  ModelScopes?: Array<AIGWModelScope>
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolGroup请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolGroupRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId: string
  /**
   * <p>MCP Tool分组的命名冲突处理策略</p>
   */
  ConflictStrategy?: string
  /**
   * <p>MCP Tool分组的描述</p>
   */
  Description?: string
  /**
   * <p>MCP Tool分组的展示名称</p>
   */
  DisplayName?: string
  /**
   * <p>MCP Tool分组内的工具数量上限</p>
   */
  ToolCountLimit?: number
}

/**
 * 模型单价供应商出参
 */
export interface AIGWLLMModelPriceProvider {
  /**
   * <p>供应商类型标识，如 openai。</p>
   */
  Provider?: string
  /**
   * <p>供应商名称</p>
   */
  ProviderName?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMParamRewritesV2请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request {
  /**
   * <p>网关实例 ID。可通过 DescribeCloudNativeAPIGateways 接口获取。</p>
   */
  GatewayId: string
  /**
   * <p>资源类型。取值：</p><ul><li>ModelAPI：模型 API</li><li>ModelService：模型服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>资源 ID。模型 API 可通过 DescribeCloudNativeAPIGatewayLLMModelAPIs 接口获取，模型服务可通过 DescribeCloudNativeAPIGatewayLLMModelServices 接口获取。</p>
   */
  ResourceId: string
}

/**
 * CreateCloudNativeAPIGatewayMCPTool返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPToolResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolGroup返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolGroupResponse {
  /**
   * <p>修改结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayAIQuota返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayAIQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAIGWCustomGuardrailPolicy返回参数结构体
 */
export interface DeleteAIGWCustomGuardrailPolicyResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DeleteAIGWCustomGuardrailPolicyResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWLLMModelAPIIPRestriction返回参数结构体
 */
export interface DescribeAIGWLLMModelAPIIPRestrictionResponse {
  /**
   * <p>IP 黑白名单配置</p>
   */
  Result?: AIGWLLMIPRestrictionResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayIPRestriction返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayIPRestrictionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse {
  /**
   * <p>查询Token用量明细结果</p>
   */
  Result?: AIGWLLMTokenUsageListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏生效范围
 */
export interface CustomGuardrailScopeInput {
  /**
   * <p>绑定方式：resource 显式指定业务资源；global 覆盖网关中当前支持的业务资源，由平台关联到其 Kong Route，并随受支持的资源变更协调绑定。不是创建一个独立的 Kong global 插件。相同 Route 不能同时被多个自定义护栏策略占用。</p>
   */
  BindType: string
  /**
   * <p>BindType=resource 时必填，1～200 个资源，ResourceType/ResourceId 组合不得重复；global 时不应填写资源或传 []。Modify 传入 Scope 时替换整个范围，不是增量追加。暂不纳入 Dify/Custom Agent 和 Legacy SSE MCP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources?: Array<CustomGuardrailResourceRefInput>
}

/**
 * CompareCloudNativeAPIGatewayMCPToolVersion返回参数结构体
 */
export interface CompareCloudNativeAPIGatewayMCPToolVersionResponse {
  /**
   * <p>对比总结</p>
   */
  Result?: AIGWChangeSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMParamRewritesV2返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGateway请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayRequest {
  /**
   * <p>云原生API网关名字, 最多支持60个字符。</p>
   */
  Name: string
  /**
   * <p>云原生API网关类型, 目前只支持kong。</p>
   */
  Type: string
  /**
   * <p>云原生API网关版本。参考值：</p><ul><li>2.4.1</li><li>2.5.1</li></ul>
   */
  GatewayVersion: string
  /**
   * <p>云原生API网关节点配置。</p>
   */
  NodeConfig: CloudNativeAPIGatewayNodeConfig
  /**
   * <p>云原生API网关vpc配置。</p>
   */
  VpcConfig: CloudNativeAPIGatewayVpcConfig
  /**
   * <p>云原生API网关描述信息, 最多支持120个字符。</p>
   */
  Description?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<InstanceTagInfo>
  /**
   * <p>是否开启 CLS 日志。默认值：fasle</p>
   */
  EnableCls?: boolean
  /**
   * <p>产品版本</p><p>枚举值：</p><ul><li>STANDARD： 标准版</li><li>PROFESSIONAL： 专业版</li></ul>
   */
  FeatureVersion?: string
  /**
   * <p>公网出流量带宽，[1,2048]Mbps</p>
   */
  InternetMaxBandwidthOut?: number
  /**
   * <p>实例实际的地域信息，默认值：ap-guangzhou</p>
   */
  EngineRegion?: string
  /**
   * <p>ingress Class名称</p>
   */
  IngressClassName?: string
  /**
   * <p>付费类型。参考值：<br>0：后付费（默认值）<br>1：预付费（接口暂不支持创建预付费实例）</p>
   */
  TradeType?: number
  /**
   * <p>公网相关配置</p>
   */
  InternetConfig?: InternetConfig
  /**
   * <p>关联的prometheus ID</p>
   */
  PromId?: string
  /**
   * <p>是否开启HTTP 80 端口访问</p>
   */
  EnableHttpPort?: boolean
}

/**
 * 云原生网关MCP后端信息,用于创建、修改请求
 */
export interface AIGWMCPUpstreamInfo {
  /**
   * <p>注册中心来源ID</p>
   */
  SourceId?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>MCP服务 id</p>
   */
  MCPServerId?: string
  /**
   * <p>协议，UpstreamType是Registry 时必传</p><ul><li>http</li><li>https</li></ul>
   */
  Protocol?: string
  /**
   * <p>域名或ip</p>
   */
  Host?: string
  /**
   * <p>端口</p>
   */
  Port?: number
  /**
   * <p>服务 id</p>
   */
  ServiceId?: string
  /**
   * <p>服务分组</p>
   */
  ServiceGroup?: string
  /**
   * <p>mcp endpoint</p>
   */
  MCPEndpoint?: string
  /**
   * <p>message端点路径，SSE协议时配置</p>
   */
  MessageEndpoint?: string
  /**
   * <p>TLS认证配置</p>
   */
  TLSConfig?: AIGWUpstreamTLSConfig
}

/**
 * DeleteCloudNativeAPIGatewayMCPTool请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>工具id</p>
   */
  ToolId: string
  /**
   * <p>MCP 服务 id</p>
   */
  ServerId: string
}

/**
 * CreateAIGWMAG请求参数结构体
 */
export interface CreateAIGWMAGRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>MAG 名称</p>
   */
  Name: string
  /**
   * <p>模型名称列表</p>
   */
  ModelNames: Array<string>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>模型和供应商明细</p>
   */
  AllowedModels?: Array<AIGWAllowedModel>
}

/**
 * 查询自定义安全护栏能力结果
 */
export interface DescribeAIGWCustomGuardrailCapabilitiesResult {
  /**
   * <p>支持该能力的最低网关版本，当前为 3.9.6</p>
   */
  MinGatewayVersion?: string
  /**
   * <p>支持绑定的业务资源类型</p>
   */
  SupportedResourceTypes?: Array<string>
  /**
   * <p>当前控制面允许绑定的协议分类，以返回值为准；不表示每种协议变体均可用。目前不开放 Dify、Custom Agent、Legacy SSE MCP。</p>
   */
  SupportedProtocols?: Array<string>
  /**
   * <p>当前允许配置的审核方向，仅 input（仅输入）和 both（输入加输出）。</p>
   */
  SupportedDirections?: Array<string>
  /**
   * <p>是否支持流式请求与响应审核</p>
   */
  SupportsStreaming?: boolean
  /**
   * <p>是否支持自定义审核响应字段映射</p>
   */
  SupportsFieldMapping?: boolean
  /**
   * <p>系统默认拦截提示</p>
   */
  DefaultBlockMessage?: string
  /**
   * <p>拦截提示最大字符数</p>
   */
  MaxBlockMessageLength?: number
  /**
   * <p>控制面公布的能力限制/默认值，不是当前请求可修改的配置对象，也不是逐个 DP 实时读取值。窗口大小、并发审核数等未作为策略 API 入参开放。</p>
   */
  Limits?: CustomGuardrailCapabilityLimits
}

/**
 * MCP Tool分组的Tool信息
 */
export interface AIGWGroupToolItem {
  /**
   * <p>MCP Tool所属的MCP Server的ID</p>
   */
  ServerId: string
  /**
   * <p>MCP Tool的ID</p>
   */
  ToolId: string
  /**
   * <p>MCP Tool在分组内的名称</p>
   */
  AliasName?: string
  /**
   * <p>MCP Tool在分组里的添加时间</p><p>参数格式：YYYY-MM-DD HH:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>MCP Tool的描述</p>
   */
  Description?: string
  /**
   * <p>MCP Tool所属的MCP Server的名称</p>
   */
  ServerName?: string
  /**
   * <p>MCP Tool的状态</p><p>枚举值：</p><ul><li>Enable： 启用</li><li>Disable： 禁用</li></ul>
   */
  Status?: string
  /**
   * <p>MCP Tool的名称</p>
   */
  ToolName?: string
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyValue请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyValueRequest {
  /**
   * 实例 ID
   */
  GatewayId: string
  /**
   * 密钥id
   */
  SecretKeyId: string
  /**
   * 指定从 AKSK 或 CAM 成对凭证中返回哪一半。取值：AccessKey（AKSK 返回 AccessKeyId，CAM 返回 SecretId）、SecretKey（AKSK 返回 SecretAccessKey，CAM 返回 SecretKey）。不传则保持原行为，仅返回 AccessKeyId 或 SecretId。
   */
  SecretValueType?: string
}

/**
 * AI 网关延迟优先路由模型服务
 */
export interface AIGWLatencyPriorityRouteRule {
  /**
   * <p>模型服务id</p>
   */
  ModelServiceId: string
}

/**
 * 版本变更的兼容变更，破坏变更数
 */
export interface AIGWChangeSummary {
  /**
   * <p>破坏性变更数</p>
   */
  Breaking?: number
  /**
   * <p>兼容性变更数</p>
   */
  Compatible?: number
}

/**
 * DescribeAIGWLLMModelAPIIPRestriction请求参数结构体
 */
export interface DescribeAIGWLLMModelAPIIPRestrictionRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>模型API ID</p>
   */
  ModelAPIId: string
}

/**
 * DescribeCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * <p>密钥详情。</p>
   */
  Result?: CNAPIGwSecretKey
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分页返回缓存测试配置
 */
export interface AIGWLLMCacheConfigList {
  /**
   * <p>数据列表</p>
   */
  DataList?: Array<AIGWLLMCacheConfig>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
}

/**
 * CreateCloudNativeAPIGatewayMCPServer请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPServerRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>展示名字</p>
   */
  DisplayName: string
  /**
   * <p>MCP服务类型</p><p>枚举值：</p><ul><li>MCP： MCP</li><li>Rest2MCP： Rest2MCP</li><li>Database： Database</li></ul>
   */
  ServerType: string
  /**
   * <p>传输协议：StreamableHttp或SSE</p><p>枚举值：</p><ul><li>StreamableHttp： Streamable HTTP</li><li>SSE： Server-Sent Events</li></ul>
   */
  Transport: string
  /**
   * <p>后端类型</p><p>枚举值：</p><ul><li>MCPRegistry： mcp 注册中心</li><li>Registry： 普通注册中心</li><li>HostIP： 域名或ip</li><li>VirtualMCPServer： 虚拟MCPServer</li><li>DNS： 私有域名</li><li>Kubernetes： Kubernetes服务</li><li>Database： 数据库</li></ul>
   */
  UpstreamType: string
  /**
   * <p>注册中心来源信息</p>
   */
  UpstreamInfo?: AIGWMCPUpstreamInfo
  /**
   * <p>会话配置</p>
   */
  SessionConfig?: AIGWMCPSessionConfig
  /**
   * <p>超时时间，单位ms，最大60000</p>
   */
  Timeout?: number
  /**
   * <p>重试次数，最大3次</p>
   */
  RetryCount?: number
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>是否启用健康检查</p>
   */
  EnableHealthCheck?: boolean
  /**
   * <p>健康检查配置</p>
   */
  HealthCheck?: AIGWHealthCheckSetting
  /**
   * <p>是否开启保留原Host功能</p>
   */
  PreserveHost?: boolean
  /**
   * <p>日志采集配置</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>服务级参数改写规则</p>
   */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig
  /**
   * <p>Rest2MCP类型服务的响应格式</p><p>枚举值：</p><ul><li>text/event-stream： 流式传输</li><li>application/json： json格式</li></ul>
   */
  ResponseContentType?: string
  /**
   * <p>数据库映射配置</p>
   */
  MappingConfig?: AIGWDBMappingConfig
}

/**
 * ModifyCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型和供应商明细
 */
export interface AIGWAllowedModel {
  /**
   * <p>模型名称。</p>
   */
  Model?: string
  /**
   * <p>模型供应商标识；请求按所属接口要求填写，历史响应可能省略。</p>
   */
  Provider?: string
}

/**
 * CreateCloudNativeAPIGatewayConsumerGroup请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayConsumerGroupRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>消费者组名称，最长 60 字符。同一网关下唯一。</p>
   */
  Name: string
  /**
   * <p>启用状态。</p><p>枚举值：</p><ul><li>Enable：启用</li><li>Disable：禁用</li></ul>
   */
  Status: string
  /**
   * <p>消费者组描述。最长 200 字符。</p>
   */
  Description?: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
  /**
   * <p>仅 CustomOrganization 使用。1–32 个当前网关自定义父部门 UUID，完整保留多父关系；省略时挂自定义根，空数组非法。不得使用同步部门或未归属组。Legacy 不使用此字段。</p>
   */
  ParentConsumerGroupIds?: Array<string>
}

/**
 * AI网关数据库 MCP 工具执行参数
 */
export interface AIGWMCPToolDBParam {
  /**
   * <p>参数名</p>
   */
  Name?: string
  /**
   * <p>参数数据类型</p>
   */
  Type?: string
  /**
   * <p>参数槽位类型</p>
   */
  Slot?: string
  /**
   * <p>占位符顺序</p>
   */
  Ordinal?: number
  /**
   * <p>limit 槽位的默认值</p>
   */
  Default?: number
}

/**
 * DescribeAIGWCustomGuardrailBindableResources返回参数结构体
 */
export interface DescribeAIGWCustomGuardrailBindableResourcesResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DescribeAIGWCustomGuardrailBindableResourcesResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 网关日志输出配置
 */
export interface AIGWLogConfig {
  /**
   * <p>是否开启请求 payload 记录日志</p>
   */
  EnableRequestLogPayloads?: boolean
  /**
   * <p>是否开启响应 payload 记录日志</p>
   */
  EnableResponseLogPayloads?: boolean
  /**
   * <p>日志记录的请求body的最大字节数</p><p>取值范围：[512, 1048576]</p><p>EnableRequestLogPayloads 为true时必填</p>
   */
  RequestLogPayloadMaxSize?: number
  /**
   * <p>日志记录的响应body的最大字节数</p><p>取值范围：[512, 1048576]</p><p>EnableResponseLogPayloads 为true时必填</p>
   */
  ResponseLogPayloadMaxSize?: number
  /**
   * <p>请求 payload access log 输出模式。MCP情况下不需要传入</p><p>枚举值：</p><ul><li>raw： access log 中 body 记录客户端原始请求</li><li>processed： access log 中 body 记录 AI 网关协议适配、改写、归一化后的 OpenAI-compatible 内容</li></ul>
   */
  RequestLogPayloadMode?: string
  /**
   * <p>上游原始 payload access log 输出模式。MCP情况下不需要传入</p><p>枚举值：</p><ul><li>raw： access log 中 body 记录客户端原始上游响应</li><li>processed： access log 中 body 记录 AI 网关协议适配、改写、归一化后的 OpenAI-compatible 内容</li></ul>
   */
  ResponseLogPayloadMode?: string
  /**
   * <p>请求 Body 大小裁剪策略</p><p>枚举值：</p><ul><li>Bounded： 裁剪大小</li><li>UnBounded： 不裁剪大小</li></ul>
   */
  RequestLogPayloadTruncationPolicy?: string
  /**
   * <p>响应 Body 大小裁剪策略</p><p>枚举值：</p><ul><li>Bounded： 裁剪大小</li><li>UnBounded： 不裁剪大小</li></ul>
   */
  ResponseLogPayloadTruncationPolicy?: string
}

/**
 * AI 的服务来源配置信息
 */
export interface CNAPIGwAIServiceSourceInfo {
  /**
   * <p>服务来源实例id</p>
   */
  InstanceId?: string
  /**
   * <p>授权信息</p>
   */
  Auth?: CNAPIGwAIServiceSourceAuth
  /**
   * <p>地址列表</p>
   */
  Addresses?: Array<string>
  /**
   * <p>地域</p>
   */
  Region?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelService返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelServiceResponse {
  /**
   * <p>模型服务。</p>
   */
  Result?: CloudNativeAPIGatewayLLMModelService
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 导出自定义安全护栏命中记录结果
 */
export interface ExportAIGWCustomGuardrailHitsResult {
  /**
   * <p>实际导出格式</p>
   */
  Format?: string
  /**
   * <p>实际编码进导出内容的审核记录数，最多 1000。</p>
   */
  RowCount?: number
  /**
   * <p>是否达到单次最多 1000 条的导出截断条件；true 时可能还有更多记录，可缩小时间范围后分别导出。</p>
   */
  Truncated?: boolean
  /**
   * <p>CSV/JSON 文件内容的 Base64 编码字符串，需 Base64 解码后保存，不是下载 URL。</p>
   */
  Content?: string
}

/**
 * DescribeAIGWCustomGuardrailHits返回参数结构体
 */
export interface DescribeAIGWCustomGuardrailHitsResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: DescribeAIGWCustomGuardrailHitsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayCertificate请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayCertificateRequest {
  /**
   * 网关实例ID，格式如 gateway-xxxxxxxx。可通过DescribeCloudNativeAPIGateways接口获取。
   */
  GatewayId: string
  /**
   * 证书ID，用于唯一标识一个证书。可通过DescribeCloudNativeAPIGatewayCertificates接口获取。
   */
  Id: string
  /**
   * SSL平台证书ID，当CertSource为ssl时必填。可在SSL证书管理控制台获取证书ID。
   */
  CertId?: string
  /**
   * 证书来源类型：
- ssl：SSL平台证书（默认值），需同时提供CertId
- native：自定义证书，需同时提供Key和Crt
   */
  CertSource?: string
  /**
   * 证书PEM格式的公钥内容，当CertSource为native时必填。需包含完整的证书链（含BEGIN CERTIFICATE和END CERTIFICATE标记）。
   */
  Crt?: string
  /**
   * 证书私钥内容，当CertSource为native时必填。需包含完整的私钥内容（含BEGIN PRIVATE KEY/END PRIVATE KEY或BEGIN RSA PRIVATE KEY/END RSA PRIVATE KEY标记）。
   */
  Key?: string
  /**
   * 绑定的域名列表（已废弃）。如需修改证书的绑定域名，请使用UpdateCloudNativeAPIGatewayCertificateInfo接口。
   * @deprecated
   */
  BindDomains?: Array<string>
  /**
   * 证书名称（已废弃）。如需修改证书名称，请使用UpdateCloudNativeAPIGatewayCertificateInfo接口。
   * @deprecated
   */
  Name?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPRoute返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckCloudNativeAPIGatewayAIQuotaConflict返回参数结构体
 */
export interface CheckCloudNativeAPIGatewayAIQuotaConflictResponse {
  /**
   * <p>是否冲突</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroup请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerGroupRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>消费者组ID</p>
   */
  ConsumerGroupId: string
}

/**
 * 有序参数改写配置
 */
export interface AIGWLLMParamRewriteConfigV2 {
  /**
   * 规则格式。取值：v2。
   */
  Schema?: string
  /**
   * 是否启用参数改写。true 表示启用，false 表示停用。停用后已保存的规则不生效。
   */
  Enabled?: boolean
  /**
   * 是否来自旧结构。true 表示该配置或动作由旧结构转换而来，类型为 unset，可以按旧结构写回。不改变 add 和 set 的执行方式。false 表示调用方直接提交的有序规则。
   */
  Legacy?: boolean
  /**
   * 请求阶段规则列表。最多 32 条。规则位置只允许 req-body 或 req-query。
   */
  RequestRules?: Array<AIGWLLMParamRewriteRuleV2>
  /**
   * 响应阶段规则列表。最多 32 条。规则位置只允许 resp-body。非空数组按元素改写，空数组保持为空数组，空对象可以写入子字段。
   */
  ResponseRules?: Array<AIGWLLMParamRewriteRuleV2>
}

/**
 * AI 网关配额告警统计。统计维度支持消费者和消费者组，计数单位为已启用的配额规则条数。 当配额规则的作用域（Scope）为指定子资源（Specified）时，该规则的告警级别取其所有子资源中的最高告警级别，并以此级别计入对应的告警统计。
 */
export interface AIGWQuotaAlarmStatistics {
  /**
   * <p>超限个数</p>
   */
  ExceededCount?: number
  /**
   * <p>临近限制个数</p>
   */
  NearLimitCount?: number
  /**
   * <p>预警个数</p>
   */
  WarningCount?: number
  /**
   * <p>预警总数</p>
   */
  TotalAlarmCount?: number
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPI请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelAPIRequest {
  /**
   * 网关 id。
   */
  GatewayId: string
  /**
   * 模型 API ID，全局唯一标识。
   */
  ModelAPIId: string
}

/**
 * DescribeCNGWServicesWithRoutes返回参数结构体
 */
export interface DescribeCNGWServicesWithRoutesResponse {
  /**
   * <p>服务及路由查询结果</p>
   */
  Result?: KongServiceWithRoutes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏生效范围
 */
export interface CustomGuardrailScope {
  /**
   * <p>绑定方式：resource 显式指定业务资源；global 覆盖网关中当前支持的业务资源，由平台关联到其 Kong Route，并随受支持的资源变更协调绑定。不是创建一个独立的 Kong global 插件。相同 Route 不能同时被多个自定义护栏策略占用。</p>
   */
  BindType?: string
  /**
   * <p>BindType=resource 时必填，1～200 个资源，ResourceType/ResourceId 组合不得重复；global 时不应填写资源或传 []。Modify 传入 Scope 时替换整个范围，不是增量追加。暂不纳入 Dify/Custom Agent 和 Legacy SSE MCP。</p>
   */
  Resources?: Array<CustomGuardrailResourceRef>
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPIs请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelAPIsRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>每页条数，范围 [1, 1000]，默认 10。</p>
   */
  Limit?: number
  /**
   * <p>起始位置，从 0 开始。</p>
   */
  Offset?: number
  /**
   * <p>过滤条件。当前未启用具体字段。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>模糊匹配模型 API 名称。</p>
   */
  Keyword?: string
  /**
   * <p>消费者组 ID（以 cg- 开头），与 UseToBind 搭配使用。</p>
   */
  ConsumerGroupId?: string
  /**
   * <p>是否用于绑定场景。true 时仅返回可被绑定到指定消费者组的模型 API。</p>
   */
  UseToBind?: boolean
  /**
   * <p>消费者 ID（以 consumer- 开头）。</p>
   */
  ConsumerId?: string
  /**
   * <p>密钥ID</p>
   */
  SecretKeyId?: string
}

/**
 * 创建资源通用结果
 */
export interface CNAPIGwCreateCommonResult {
  /**
   * <p>对应的id 值</p>
   */
  ID?: string
  /**
   * <p>是否成功</p>
   */
  Success?: boolean
  /**
   * <p>数据库来源创建/修改时的连通性复测结果</p>
   */
  Probe?: AIGWAISourceProbeInfo
}

/**
 * 模型服务路由配置
 */
export interface CloudNativeAPIGatewayLLMModelServiceRoute {
  /**
   * <p>生效的路由策略，数组中必须恰好填写一项。顶层支持 Weighted（权重）、ModelName（模型名称）、IntentRoute（意图识别）、LatencyPriority（延迟优先）、TokenLengthRoute（Token 长度）、CacheAwareRoute（缓存感知）和 Auto（智能路由）。TokenLengthRoute 的二级目标支持 ModelService（固定模型服务）、Weighted 和 LatencyPriority。选择 Auto 时须填写 AutoRouteConfig，网关版本须为 3.9.9 或更高并支持智能路由。开启 AUTO 智能压缩时，场景须为文本生成（Chat）。</p>
   */
  SelectedTypes: Array<string>
  /**
   * <p>权重路由配置，最多10个</p>
   */
  WeightedConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy>
  /**
   * <p>模型名称路由配置，最多10个</p>
   */
  ModelNameConfig?: Array<CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy>
  /**
   * <p>意图识别</p>
   */
  IntentRouteConfig?: AIGWIntentRoute
  /**
   * <p>延迟路由</p>
   */
  LatencyPriorityConfig?: AIGWLatencyPriorityConfig
  /**
   * <p>前缀缓存感知路由</p>
   */
  CacheAwareRouteConfig?: AIGWCacheAwareRouteConfig
  /**
   * <p>token 长度路</p>
   */
  TokenLengthRouteConfig?: AIGWTokenLengthRoute
  /**
   * <p>路由会话亲和配置</p>
   */
  RouteSessionAffinityConfig?: AIGWRouteSessionAffinityConfig
  /**
   * <p>AUTO 智能路由配置。SelectedTypes 为 Auto 时必填。</p>
   */
  AutoRouteConfig?: AIGWAutoRouteConfig
  /**
   * <p>模型名称匹配是否忽略大小写。开启后按 ModelName 路由时，请求模型名与 MatchModelName 规则比较不区分大小写。仅网关版本 &gt;= 3.9.9 支持，低版本返回该字段为 null。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CaseInsensitive?: boolean
}

/**
 * DeleteAIGWLLMCustomModel返回参数结构体
 */
export interface DeleteAIGWLLMCustomModelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消费者组结构
 */
export interface CNAPIGwConsumerGroup {
  /**
   * <p>分组id</p>
   */
  ConsumerGroupId: string
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>状态Disable/Enable</p>
   */
  Status: string
  /**
   * <p>描述</p>
   */
  Description: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间 yyyy-MM-dd hh:mm:ss</p>
   */
  ModifyTime?: string
  /**
   * <p>绑定的消费者数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindCount?: number
  /**
   * <p>同步状态</p><p>枚举值：</p><ul><li>Fail： 失败</li><li>Succes： 成功</li></ul>
   */
  SyncStatus?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Public： 公共</li><li>Private： 私有</li><li>SourceDeleted： 资源已删除</li></ul>
   */
  SourceType?: string
  /**
   * <p>同步版本</p>
   */
  SyncedVersion?: string
  /**
   * <p>只读保留的组织部门外部标识，仅 SoftDeleted 对象返回；用于后续删除检查，不在基础信息页面展示。</p>
   */
  ExternalId?: string
  /**
   * <p>组的模型可用范围</p>
   */
  ModelScope?: AIGWModelScope
  /**
   * <p>生效的模型 + 供应商明细</p>
   */
  EffectiveAllowedModels?: Array<AIGWAllowedModel>
}

/**
 * AI 网关 MCP Server ACL 配置详情
 */
export interface AIGWMCPServerACLResult {
  /**
   * <p>黑白名单鉴权类型</p><p>枚举值：</p><ul><li>None： 不鉴权</li><li>Allow： 白名单</li><li>Deny： 黑名单</li></ul>
   */
  ACLType?: string
  /**
   * <p>关联的消费者ID列表</p>
   */
  ACLConsumers?: Array<AIGWACLSubject>
  /**
   * <p>关联的消费者组ID列表</p>
   */
  ACLConsumerGroups?: Array<AIGWACLSubject>
  /**
   * <p>认证类型</p><p>枚举值：</p><ul><li>None： 无认证</li><li>ApiKey： API Key认证</li></ul>
   */
  AuthType?: string
}

/**
 * RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup返回参数结构体
 */
export interface RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse {
  /**
   * <p>Tool移除结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏能力限制
 */
export interface CustomGuardrailCapabilityLimits {
  /**
   * <p>Header 白名单最大条数。</p>
   */
  MaxHeaderAllowList?: number
  /**
   * <p>单方向关键词最大条数。</p>
   */
  MaxKeywordsPerDirection?: number
  /**
   * <p>直接内联送审的 Body 上限，单位字节。</p>
   */
  InlineBodyBytes?: number
  /**
   * <p>可接受的请求 Body 上限，单位字节。</p>
   */
  MaxAcceptedBodyBytes?: number
  /**
   * <p>超大请求 Body 默认分片大小，单位字节。</p>
   */
  TransferChunkBytes?: number
  /**
   * <p>超大请求 Body 最大分片大小，单位字节。</p>
   */
  MaxTransferChunkBytes?: number
  /**
   * <p>分片传输目标最大分片数。</p>
   */
  TransferTargetMaxChunks?: number
  /**
   * <p>普通响应审核最大 Body 大小，单位字节。</p>
   */
  MaxResponseBodyBytes?: number
  /**
   * <p>单个流式事件最大字节数，单位字节。</p>
   */
  MaxStreamEventBytes?: number
  /**
   * <p>单数据面实例 Stream Relay 默认并发槽位。</p>
   */
  StreamRelayMaxConcurrentRequests?: number
  /**
   * <p>审核超时最小值，单位毫秒。</p>
   */
  MinTimeoutMs?: number
  /**
   * <p>审核超时最大值，单位毫秒。</p>
   */
  MaxTimeoutMs?: number
  /**
   * <p>审核超时默认值，单位毫秒。</p>
   */
  DefaultTimeoutMs?: number
}

/**
 * CheckCloudNativeAPIGatewayAIQuotaConflict请求参数结构体
 */
export interface CheckCloudNativeAPIGatewayAIQuotaConflictRequest {
  /**
   * <p>实例id</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Consumer： 消费者</li><li>ConsumerGroup： 消费者组 / 组织节点</li><li>ModelService： 模型服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： 总token</li><li>Cost： 成本</li></ul>
   */
  QuotaType: string
  /**
   * <p>配额周期</p><p>枚举值：</p><ul><li>Day： 天</li><li>Week： 周</li><li>Month： 月</li><li>Year： 年</li></ul>
   */
  PeriodUnit: string
  /**
   * <p>资源 ID。Consumer 传消费者 ID；ResourceType=ConsumerGroup 时填写组织节点 UUID。</p>
   */
  ResourceId?: string
  /**
   * <p>配额子资源类型</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li><li>MCPServer： MCP服务</li><li>MCPTool： MCP工具</li></ul><p>默认值：ModelService</p>
   */
  SubResourceType?: string
  /**
   * <p>仅 ResourceType=User 时必填。Each 为每个用户配置独立额度，Specified 为一个指定用户配置独立额度。相同子资源类型、配额类型和周期下，启用的指定用户规则优先。</p>
   */
  UserScope?: string
  /**
   * <p>UserScope=Specified 时必填一个用户 ID。UserScope=Each 时省略或传空串。去除首尾 ASCII 空白后长度为 1～128 字节，区分大小写，仅支持英文字母、数字和字符 _、-、.、@。</p>
   */
  UserId?: string
}

/**
 * CreateCloudNativeAPIGatewayAIServiceSource返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayAIServiceSourceResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关模型阶梯价
 */
export interface AIGWLLMModelPriceTier {
  /**
   * <p>阶梯价阶梯索引</p><p>取值范围：[1, 5]</p>
   */
  TierIndex: number
  /**
   * <p>最小输入Token数</p>
   */
  MinPromptTokens: number
  /**
   * <p>模型输入单价</p>
   */
  InputPrice: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice: string
  /**
   * <p>最大输入Token数</p>
   */
  MaxPromptTokens?: number
  /**
   * <p>缓存命中模型输入单价</p>
   */
  CachedInputPrice?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPRouteStatus返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPRouteStatusResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能负载均衡配置，仅服务来源（ServiceSource，SourceId 非空）场景生效。
 */
export interface AIGWSmartBalanceConfig {
  /**
   * <p>负载均衡类型</p><p>枚举值：</p><ul><li>LeastRequests： 最少运行请求</li><li>LeastQueued： 最少排队请求</li><li>LeastTTFT： 最少TTFT</li><li>LeastTPOT： 最少TPOT</li></ul>
   */
  Algorithm?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolACLList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolACLListRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP 服务ID</p>
   */
  ServerId: string
  /**
   * <p>分页大小</p>
   */
  Limit: number
  /**
   * <p>分页偏移</p>
   */
  Offset: number
  /**
   * <p>搜索关键词</p>
   */
  Keyword?: string
}

/**
 * 自定义安全护栏鉴权配置；不返回 API Key 明文
 */
export interface CustomGuardrailAuthConfig {
  /**
   * <p>鉴权类型可取 none、api_key、hmac、oauth2。修改时省略已有凭据可继续使用。</p>
   */
  AuthType?: string
  /**
   * <p>api_key 模式的鉴权 Header 名，例如 X-Audit-Key 或 Authorization。需为有效 Header 名；不能使用 Content-Type、Accept 或 x-cngw-audit- 前缀的保留名称。不建议使用 Host、Content-Length 等会影响 HTTP 协议语义的头。</p>
   */
  HeaderName?: string
  /**
   * <p>只读：是否已保存审核引擎鉴权密钥。不会返回密钥本身；修改时无需回传此字段。</p>
   */
  HasApiKey?: boolean
}

/**
 * ApplyCloudNativeAPIGatewayLLMCache返回参数结构体
 */
export interface ApplyCloudNativeAPIGatewayLLMCacheResponse {
  /**
   * <p>是否创建成功</p>
   */
  Result?: AIGWCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏审核记录过滤条件
 */
export interface CustomGuardrailHitFilter {
  /**
   * <p>支持 PolicyId、Direction、Decision、EffectiveAction、ResourceType、ResourceId、Protocol、RouteId、RequestId、ErrorCode。Direction 使用 request/response；Protocol 应使用实际审核日志中的协议名，如 mcp-streamable-http。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>每个过滤项仅支持一个非空字符串值，不支持同一项多值 OR；不同过滤项之间为 AND。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<string>
}

/**
 * OIDC 凭证物料配置
 */
export interface AIGWOIDCCredentialConfig {
  /**
   * <p>IdP 注册的 client_id</p>
   */
  ClientId: string
  /**
   * <p>IdP 注册的 client_secret</p>
   */
  ClientSecret: string
  /**
   * <p>IdP Issuer URL</p>
   */
  IssuerURL: string
  /**
   * <p>IdP 中该用户的 claim 值</p>
   */
  ConsumerClaimValue?: string
}

/**
 * CreateCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayConsumerGroupResponse {
  /**
   * <p>创建结果。包含成功标识与新建资源 ID。</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup请求参数结构体
 */
export interface RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest {
  /**
   * 分组id
   */
  ConsumerGroupId: string
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 资源ID列表
   */
  ResourceIds: Array<string>
  /**
   * 资源类型

- ModelAPI: 模型API
   */
  ResourceType: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPI返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelAPIResponse {
  /**
   * <p>模型 API 信息。</p>
   */
  Result?: CloudNativeAPIGatewayLLMModelAPI
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP 路由列表分页查询结果
 */
export interface AIGWMCPRouteListResult {
  /**
   * <p>路由列表</p>
   */
  DataList?: Array<AIGWMCPRoute>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
}

/**
 * AddAIGWConsumerAuthToResource请求参数结构体
 */
export interface AddAIGWConsumerAuthToResourceRequest {
  /**
   * <p>消费者ID列表</p>
   */
  ConsumerIds: Array<string>
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPServer： MCP服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>AI网关模型可用范围</p>
   */
  ModelScopes?: Array<AIGWModelScope>
}

/**
 * RemoveAIGWConsumerAuthFromResource请求参数结构体
 */
export interface RemoveAIGWConsumerAuthFromResourceRequest {
  /**
   * <p>消费者ID列表</p>
   */
  ConsumerIds: Array<string>
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPServer： MCP服务</li></ul>
   */
  ResourceType: string
}

/**
 * 修改自定义安全护栏策略结果
 */
export interface ModifyAIGWCustomGuardrailPolicyResult {
  /**
   * <p>本次配置同步是否全部成功。即使云 API 未返回 Response.Error，仍须检查此值、SyncStatus 和 FailedResources。</p>
   */
  Success?: boolean
  /**
   * <p>变更后的策略</p>
   */
  Policy?: CustomGuardrailPolicy
  /**
   * <p>本次同步成功的业务资源引用；Modify 返回的不是严格的新增差集。</p>
   */
  AddedResources?: Array<CustomGuardrailResourceRef>
  /**
   * <p>与修改前相比移除的 Route 绑定数量；一个业务资源可有多条 Route，因此不等于业务资源数量。</p>
   */
  RemovedCount?: number
  /**
   * <p>失败资源及原因；非空表示配置同步仍需处理，不要因 HTTP 200 判定全部成功。</p>
   */
  FailedResources?: Array<CustomGuardrailSyncFailure>
  /**
   * <p>同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。</p>
   */
  SyncStatus?: string
}

/**
 * 自定义安全护栏处理行为配置
 */
export interface CustomGuardrailBehaviorConfig {
  /**
   * <p>检测方向支持 input、output 和 both。</p>
   */
  Direction?: string
  /**
   * <p>命中后的处理：block 执行阻断或符合条件的输出替换；observe 仅观察记录命中，不执行命中阻断或替换。创建默认 block。审核调用异常另由 FailureMode 处理，不应把 observe 当作所有故障无条件放行。</p>
   */
  HandleAction?: string
  /**
   * <p>审核调用超时，单位毫秒，范围 50～5000，创建默认 500。不是整个模型生成/SSE 连接的总时长限制；流式多批次分别发生审核 HTTP 调用。应按引擎网络及处理耗时设置，示例中的 5000 是显式测试值，不是默认值。</p>
   */
  TimeoutMs?: number
  /**
   * <p>审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。</p>
   */
  FailureMode?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMCache返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheResponse {
  /**
   * <p>AI缓存配置</p>
   */
  Result?: AIGWLLMCacheConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 缓存感知路由候选模型服务
 */
export interface AIGWCacheAwareRouteCandidate {
  /**
   * <p>模型服务ID</p>
   */
  ModelServiceId?: string
  /**
   * <p>模型服务名称</p>
   */
  ModelServiceName?: string
}

/**
 * CheckCloudNativeAPIGatewayMCPToolVersionExist请求参数结构体
 */
export interface CheckCloudNativeAPIGatewayMCPToolVersionExistRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>mcp tool版本id</p>
   */
  ToolVersion: string
}

/**
 * 自定义安全护栏审核服务配置
 */
export interface CustomGuardrailServiceConfig {
  /**
   * <p>审核服务地址来源：manual 手动填写完整 URL，service 引用本网关服务管理中的 Kong Service。二者互斥；创建时按接口要求显式传入。</p>
   */
  AddressMode?: string
  /**
   * <p>AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。</p>
   */
  ServiceId?: string
  /**
   * <p>AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。</p>
   */
  Endpoint?: string
  /**
   * <p>是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。</p>
   */
  SSLVerify?: boolean
  /**
   * <p>是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。</p>
   */
  QueryPassthroughEnabled?: boolean
  /**
   * <p>允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。</p>
   */
  HeaderAllowList?: Array<string>
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheListResponse {
  /**
   * <p>请求结果</p>
   */
  Result?: AIGWLLMCacheConfigList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayIPRestriction返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayIPRestrictionResponse {
  /**
   * 出参
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: DescribeKongIpRestrictionResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersion请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolVersionRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>tool版本id</p>
   */
  ToolVersion: string
}

/**
 * DescribeAIGWCustomGuardrailBindableResources请求参数结构体
 */
export interface DescribeAIGWCustomGuardrailBindableResourcesRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>资源类型：model_api、mcp_server 或 agent_api</p>
   */
  ResourceType: string
  /**
   * <p>当前策略 ID；用于排除自身占用</p>
   */
  PolicyId?: string
  /**
   * <p>按资源名称或路径模糊搜索</p>
   */
  Keyword?: string
  /**
   * <p>分页偏移量，最小 0</p>
   */
  Offset?: number
  /**
   * <p>单页数量，范围 1～100，默认 20</p>
   */
  Limit?: number
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelServices请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelServicesRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>返回数量，默认为 10，最大值为 1000。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为 0。</p>
   */
  Offset?: number
  /**
   * <p>过滤条件，多个过滤条件之间是“与”的关系，支持 Name</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>通过模型 API 筛选模型服务</p>
   */
  ModelAPIId?: string
  /**
   * <p>通过密匙查询绑定的模型服务</p>
   */
  SecretKeyId?: string
  /**
   * <p>搜索关键词，模糊匹配 name 和 description</p>
   */
  Keyword?: string
}

/**
 * AddAIGWAuthResourceToConsumer请求参数结构体
 */
export interface AddAIGWAuthResourceToConsumerRequest {
  /**
   * <p>消费者ID</p>
   */
  ConsumerId: string
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源ID列表</p>
   */
  ResourceIds: Array<string>
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPSever： MCP服务</li></ul>
   */
  ResourceType: string
  /**
   * <p>模型可用范围，与 ResourceIds 一一对应，长度必须一致</p>
   */
  ModelScopes?: Array<AIGWModelScope>
}

/**
 * CreateCloudNativeAPIGatewayMCPServer返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPServerResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPTool返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveCloudNativeAPIGatewayConsumerInGroup返回参数结构体
 */
export interface RemoveCloudNativeAPIGatewayConsumerInGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关消费者模型范围
 */
export interface AIGWConsumerModelScope {
  /**
   * <p>消费者模型生效范围类型</p><p>枚举值：</p><ul><li>INHERIT： 继承所在消费者组的生效模型范围</li><li>ALLOWLIST： 自定义白名单，必须 ⊆ 所在组针对该资源的生效模型集合</li></ul>
   */
  ScopeType?: string
  /**
   * <p>模型授权白名单列表</p>
   */
  AllowList?: Array<string>
  /**
   * <p>模型和供应商明细</p>
   */
  AllowedModels?: Array<AIGWAllowedModel>
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPIs返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelAPIsResponse {
  /**
   * <p>模型 API 列表。</p>
   */
  Result?: ListCloudNativeAPIGatewayLLMModelAPI
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语义缓存配置
 */
export interface AIGWSemanticCacheConfig {
  /**
   * <p>开启语义缓存</p>
   */
  Enable?: boolean
  /**
   * <p>语义相似度</p>
   */
  SimilarityThreshold?: number
  /**
   * <p>最大token距离</p>
   */
  MaxTokenDistance?: number
  /**
   * <p>缓存超时时间</p><p>单位：秒</p>
   */
  TTL?: number
  /**
   * <p>vdb 配置</p>
   */
  VDBConfig?: AIGWVDBConfig
  /**
   * <p>语义缓存配置类型</p><p>枚举值：</p><ul><li>ES： ES</li><li>VDB： VDB</li></ul>
   */
  VectorStoreType?: string
  /**
   * <p>ES 配置信息</p>
   */
  ESConfig?: AIGWESConfig
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerACL返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerACLResponse {
  /**
   * <p>MCP 服务 ACL 列表结果</p>
   */
  Result?: AIGWMCPServerACLResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayAIQuota请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayAIQuotaRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>配额id</p>
   */
  Id: string
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>RequestCount： 请求数</li><li>TotalToken： token 数</li><li>Cost： 成本</li></ul>
   */
  QuotaType?: string
  /**
   * <p>配额周期单位</p><p>枚举值：</p><ul><li>Day： 天</li><li>Week： 周</li><li>Month： 月</li></ul>
   */
  PeriodUnit?: string
  /**
   * <p>配额</p>
   */
  QuotaLimit?: number
  /**
   * <p>启用</p>
   */
  Enabled?: boolean
  /**
   * <p>配额超限行为</p><p>枚举值：</p><ul><li>Reject： 拒绝请求</li><li>AllowOverage： 允许超支</li></ul>
   */
  ExceedAction?: string
  /**
   * <p>缓存是否计入</p>
   */
  CacheHitStat?: string
  /**
   * <p>某资源的子资源范围</p><p>枚举值：</p><ul><li>All： 某资源的全部子资源</li><li>Specified： 某资源的指定子资源</li></ul><p>默认值：All</p><p>Scope 切换时必传（All / Specified）；不传表示不切换</p>
   */
  Scope?: string
  /**
   * <p>资源名称</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li></ul>
   */
  SubResourceType?: string
  /**
   * <p>子资源信息</p>
   */
  SubResources?: Array<AIGWQuotaSubItem>
  /**
   * <p>是否设置超量百分比，仅 Consumer 的 AllowOverage 场景可用；ConsumerGroup 必须为 false。</p>
   */
  SetExceedPercentage?: boolean
  /**
   * <p>超量百分比，仅 Consumer 开启 SetExceedPercentage 时设置，范围 1～100；ConsumerGroup 不支持超量百分比。</p>
   */
  ExceedPercentage?: number
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverEnabled?: boolean
  /**
   * <p>月度结转开关，默认 false。仅 PeriodUnit=Month 且 ResourceType=Consumer 且 SubResourceType=ModelService 且 Scope=All 时允许传 true。</p>
   */
  QuotaCarryOverLimit?: number
}

/**
 * 证书信息
 */
export interface CertificateInfo {
  /**
   * 唯一id
   */
  Id?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumerList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerListResponse {
  /**
   * <p>消费者列表</p>
   */
  Result?: CNAPIGwConsumerList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAIGWCustomGuardrailPolicy返回参数结构体
 */
export interface ModifyAIGWCustomGuardrailPolicyResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: ModifyAIGWCustomGuardrailPolicyResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * 实例 ID
   */
  GatewayId: string
  /**
   * 密钥名字
   */
  Name: string
  /**
   * 密钥id
   */
  SecretKeyId: string
  /**
   * 描述,200字以内
   */
  Description?: string
}

/**
 * CreateAIGWLLMAutoRouteRecommendation请求参数结构体
 */
export interface CreateAIGWLLMAutoRouteRecommendationRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>候选模型服务 ID 列表，2 到 200 项，不能重复。每个服务属于本实例，指定模型，且至少有一个能力特性</p>
   */
  ModelServiceIds: Array<string>
}

/**
 * DeleteAIGWMAG请求参数结构体
 */
export interface DeleteAIGWMAGRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>MAG ID</p>
   */
  MagId: string
}

/**
 * AI 网关 Tool ACL 单条记录（DescribeMCPToolACLList 数组元素）
 */
export interface AIGWMCPToolACLItem {
  /**
   * <p>MCP工具ID</p>
   */
  ToolId?: string
  /**
   * <p>MCP工具名称</p>
   */
  ToolName?: string
  /**
   * <p>MCP工具鉴权类型</p><p>枚举值：</p><ul><li>None： 继承server鉴权类型</li><li>Allow： 白名单</li><li>Deny： 黑名单</li></ul>
   */
  ACLType?: string
  /**
   * <p>关联的消费者ID列表</p>
   */
  ACLConsumers?: Array<AIGWACLSubject>
  /**
   * <p>关联的消费者组ID列表</p>
   */
  ACLConsumerGroups?: Array<AIGWACLSubject>
}

/**
 * CreateOrModifyCloudNativeAPIGatewayIPRestriction请求参数结构体
 */
export interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest {
  /**
   * cidr｜ip
   */
  AddressList: Array<string>
  /**
   * 是否启用插件
   */
  Enabled: boolean
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 访问控制类型：whiteList｜blackList
   */
  RestrictionType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
  /**
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
}

/**
 * DescribeCloudNativeAPIGatewayAIQuotaList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIQuotaListRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>每页数量</p>
   */
  Limit: number
  /**
   * <p>开始位置</p>
   */
  Offset?: number
  /**
   * <p>ResourceType=User 时按用户 ID 区分大小写地进行字面子串匹配，最多 128 字节，仅命中指定用户规则；空串不筛选。其他主体沿用原关键字搜索，最长 60 个字符。</p>
   */
  Keyword?: string
  /**
   * 可选过滤条件，不同 Name 为 AND，同一 Values 为 OR。支持 ResourceType（单值 Consumer、ConsumerGroup、ModelService 或 User，省略默认 Consumer）、ResourceId（资源 ID，1～100 项）、ConsumerId（仅 Consumer 可用）、Source（Manual / Default / DefaultPolicy）、QuotaId、QuotaType（RequestCount / TotalToken / Cost）、PeriodUnit（Day / Week / Month / Year / Unlimit）。Values 不得为空，QuotaId、QuotaType、PeriodUnit 各为 1～100 项。ConsumerGroup 使用 ResourceId，不使用 ConsumerId；不自动展开上下级。Source 省略时排除 DefaultPolicy。<p>User 页签显式传 ResourceType=[User]。User 支持 UserId、UserScope（Each 或 Specified）、QuotaId、QuotaType、PeriodUnit、ResourceId 和 Source。每个筛选项除 ResourceType 单值外可带 1～100 个值。各条件间为 AND，同一 Values 内为 OR。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>配额预警级别</p><p>枚举值：</p><ul><li>Normal： 正常</li><li>Warning： 预警</li><li>NearLimit： 临近超限</li><li>Exceeded： 超限</li></ul>
   */
  AlarmLevels?: Array<string>
}

/**
 * LLM 模型服务列表
 */
export interface ListCloudNativeAPIGatewayLLMModelService {
  /**
   * 模型服务数量。
   */
  TotalCount?: number
  /**
   * 模型服务列表。
   */
  DataList?: Array<CloudNativeAPIGatewayLLMModelService>
}

/**
 * 云原生网关模型API 配额降级触发条件信息
 */
export interface AIGWLLMQuotaFallbackTrigger {
  /**
   * <p>配额感知阈值百分比（RPM 与 TPM 共用）</p><p>取值范围：[0, 99]</p>
   */
  ThresholdPercent?: number
  /**
   * <p>检查维度策略</p><p>枚举值：</p><ul><li>AnyInsufficient：  RPM 或 TPM 任一不足即触发</li><li>AllInsufficient： RPM 和 TPM 同时不足才触发</li></ul>
   */
  CheckDimension?: string
}

/**
 * 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。
 */
export interface CustomGuardrailFieldMappingPatch {
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。</p>
   */
  HitFieldPath?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。</p>
   */
  HitValue?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。</p>
   */
  MessageFieldPath?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。</p>
   */
  RewriteFieldPath?: string
}

/**
 * AddCloudNativeAPIGatewayConsumerGroupAuth返回参数结构体
 */
export interface AddCloudNativeAPIGatewayConsumerGroupAuthResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGateway请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayRequest {
  /**
   * 云原生API网关实例ID
   */
  GatewayId: string
}

/**
 * kong证书列表
 */
export interface KongCertificatesList {
  /**
   * <p>证书列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertificatesList?: Array<KongCertificatesPreview>
  /**
   * <p>证书列表总数</p>
   */
  Total?: number
  /**
   * <p>分页</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Pages?: number
}

/**
 * MCP路由规则的校验结果
 */
export interface AIGWMCPRouteCheckResult {
  /**
   * <p>冲突路由ID</p>
   */
  ConflictRouteId?: string
  /**
   * <p>是否冲突</p><p>枚举值：</p><ul><li>true： 冲突</li><li>false： 未冲突</li></ul>
   */
  IsConflict?: boolean
  /**
   * <p>冲突原因</p>
   */
  Reason?: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPServer请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPServerRequest {
  /**
   * <p>云原生API网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
}

/**
 * LLM-单模型内降级规则
 */
export interface CloudNativeAPIGatewayLLMModelFallbackRule {
  /**
   * 备选模型，主模型不可用时将依次按顺序尝试。
   */
  FallbackModels?: Array<string>
}

/**
 * ExportAIGWCustomGuardrailHits请求参数结构体
 */
export interface ExportAIGWCustomGuardrailHitsRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>导出起始时间，Unix 秒级时间戳</p>
   */
  StartTime: number
  /**
   * <p>导出结束时间，Unix 秒级时间戳</p>
   */
  EndTime: number
  /**
   * <p>审核记录过滤条件</p>
   */
  Filters?: Array<CustomGuardrailHitFilter>
  /**
   * <p>导出格式：csv 或 json；默认 csv</p>
   */
  Format?: string
}

/**
 * CreateCloudNativeAPIGatewayMCPRoute返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPRouteResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: AIGWCreateMCPRouteResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWMAG请求参数结构体
 */
export interface DescribeAIGWMAGRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>MAG ID</p>
   */
  MagId: string
}

/**
 * DeleteCloudNativeAPIGatewayAIServiceSource返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayAIServiceSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPI请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelAPIRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型 API ID，全局唯一标识。</p>
   */
  ModelAPIId: string
}

/**
 * DeleteCloudNativeAPIGatewayLLMCache请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMCacheRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
}

/**
 * CreateAIGWCustomGuardrailPolicy返回参数结构体
 */
export interface CreateAIGWCustomGuardrailPolicyResponse {
  /**
   * <p>接口业务结果，位于完整云 API 响应 Response.Result。存在 Success 时仍须单独判断；Response.RequestId 是本次云 API 请求标识。</p>
   */
  Result?: CreateAIGWCustomGuardrailPolicyResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayConsumerGroup请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayConsumerGroupRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * <p>消费者组 ID（以 cg- 开头）。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>消费者组名称，最长 60 字符。</p>
   */
  Name: string
  /**
   * <p>启用状态。</p><p>枚举值：</p><ul><li>Enable：启用</li><li>Disable：禁用</li></ul>
   */
  Status: string
  /**
   * <p>消费者组描述。最长 200 字符。</p>
   */
  Description?: string
}

/**
 * AI网关 Query Param 凭证物料配置
 */
export interface AIGWQueryParamCredentialConfig {
  /**
   * <p>参数名</p>
   */
  ParamName?: string
  /**
   * <p>参数值</p>
   */
  ParamValue?: string
}

/**
 * 模型API请求优先级调度
 */
export interface AIGWPriorityScheduleConfig {
  /**
   * <p>是否开启优先级调度</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
   */
  Enabled?: boolean
}

/**
 * AI 网关 HTTP 转 MCP 参数改写配置
 */
export interface AIGWMCPServerParamRewriteConfig {
  /**
   * <p>是否开启服务级参数重写</p>
   */
  Enable?: boolean
  /**
   * <p>服务级请求参数重写配置</p>
   */
  Request?: AIGWMCPServerRequestRewriteConfig
}

/**
 * 延迟优先路由配置
 */
export interface AIGWLatencyPriorityConfig {
  /**
   * <p>路由规则列表</p>
   */
  Rules: Array<AIGWLatencyPriorityRouteRule>
  /**
   * <p>延迟指标</p><p>枚举值：</p><ul><li>LLMLatency： LLM 延迟</li><li>NetworkLatency： 网络延迟</li></ul>
   */
  LatencyMetric: string
  /**
   * <p>路由策略</p><p>枚举值：</p><ul><li>FastMode： 快速模式</li><li>BalanceMode： 均衡模式</li></ul>
   */
  RouteMode?: string
}

/**
 * 数据库探测信息
 */
export interface AIGWAISourceProbeInfo {
  /**
   * <p>探测到的数据库服务端版本</p>
   */
  Version?: string
  /**
   * <p>本次探测的连接耗时（毫秒）</p>
   */
  LatencyMs?: number
}

/**
 * DeleteAIGWLLMCustomModel请求参数结构体
 */
export interface DeleteAIGWLLMCustomModelRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>自定义模型 ID。以 cm- 开头，其余仅允许字母、数字、-、_、.，且属于本实例。创建接口返回的 ID 为 cm- 加 8 位十六进制。</p>
   */
  CustomModelId: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolStatus请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolStatusRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>mcp server id</p>
   */
  ServerId: string
  /**
   * <p>mcp tool 状态</p><p>枚举值：</p><ul><li>Enable： 启用</li><li>Disable： 禁用</li></ul>
   */
  Status: string
  /**
   * <p>mcp tool id</p>
   */
  ToolId: string
}

/**
 * ModifyCloudNativeAPIGatewayConsumer返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayConsumerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LLM-模型参数检查信息
 */
export interface CloudNativeAPIGatewayLLMModelParamCheckInfo {
  /**
   * 允许的模型列表。
   */
  AllowModelList?: Array<string>
  /**
   * 模型参数校验失败时的处理策略，选项：Return404（返回404）、FallBackToDefaultModel（使用默认模型降级）。
   */
  ModelValidationFailureStrategy?: string
}

/**
 * aksk类型密钥
 */
export interface AIGWAKSKCredentialConfig {
  /**
   * <p>AccessKeyId</p>
   */
  AccessKeyId?: string
  /**
   * <p>SecretAccessKey</p>
   */
  SecretAccessKey?: string
}

/**
 * ModifyCloudNativeAPIGateway请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 是否开启实例删除保护,默认false
   */
  DeleteProtect?: boolean
  /**
   * 云原生API网关描述信息, 最多支持120个字符。
   */
  Description?: string
  /**
   * 是否开启 CLS 日志。暂时取值只能是 true，即只能从关闭状态变成开启状态。
   */
  EnableCls?: boolean
  /**
   * 公网计费模式。可选取值 BANDWIDTH | TRAFFIC ，表示按带宽和按流量计费。
   */
  InternetPayMode?: string
  /**
   * 云原生API网关名字, 最多支持60个字符。
   */
  Name?: string
}

/**
 * DeleteCloudNativeAPIGatewayAIServiceSource请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayAIServiceSourceRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>服务来源id</p>
   */
  SourceId?: string
  /**
   * <p>服务来源类型</p><p>枚举值：</p><ul><li>Registry： 普通注册中心</li><li>MCPRegistry： MCP注册中心</li><li>DNS： 域名服务</li></ul>
   */
  SourceType?: string
}

/**
 * ModifyAIGWMAG返回参数结构体
 */
export interface ModifyAIGWMAGResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerAuth请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerAuthRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelService请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelServiceRequest {
  /**
   * 网关 id。
   */
  GatewayId: string
  /**
   * 模型服务 ID，全局唯一标识。
   */
  ModelServiceId: string
}

/**
 * 已启用且当前网关版本支持的多模态模型计费目录。
 */
export interface AIGWLLMModelBillingCatalog {
  /**
   * 目录稳定ID，新ID为32位无连字符UUID，客户端使用返回值。
   */
  CatalogId?: string
  /**
   * 目录版本，保存单价时原样提交。
   */
  CatalogVersion?: number
  /**
   * 供应商type标识。
   */
  Provider?: string
  /**
   * 模型ID。
   */
  ModelName?: string
  /**
   * 目录模型展示名。
   */
  DisplayName?: string
  /**
   * 非Chat场景：Embedding / Rerank / Video / ASR / TTS / Image。
   */
  SceneType?: string
  /**
   * 可选计价单位数组，非空且不重复，仅包含同量纲已适配单位；创建单价选择一个PriceUnit提交。
   */
  PriceUnits?: Array<string>
  /**
   * 操作展示信息，不参与计费选择。
   */
  SupportedOperations?: Array<string>
  /**
   * 固定计费项定义，不返回Unit、Metric或Conditions。
   */
  PriceItemDefinitions?: Array<AIGWLLMModelBillingItemDefinition>
  /**
   * 最低网关版本，本期多模态计价至少为3.9.9。
   */
  MinGatewayVersion?: string
  /**
   * 目录是否可用，当前只返回可用项。
   */
  Available?: boolean
  /**
   * 不可用原因；当前会过滤不可用目录，此字段通常省略。
   */
  UnavailableReason?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolImportTask请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Server ID</p>
   */
  MCPServerId: string
}

/**
 * DeleteCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型访问组信息
 */
export interface AIGWMAGInfo {
  /**
   * <p>MAG ID</p>
   */
  MagId?: string
  /**
   * <p>MAG名字</p>
   */
  Name?: string
  /**
   * <p>MAG描述</p>
   */
  Description?: string
  /**
   * <p>模型列表</p>
   */
  ModelNames?: Array<string>
  /**
   * <p>包含的模型数量</p>
   */
  ModelCount?: number
  /**
   * <p>被引用的授权记录数</p>
   */
  ReferencedByCount?: number
  /**
   * <p>创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>修改时间</p>
   */
  UpdatedAt?: string
  /**
   * <p>模型 + 供应商明细</p>
   */
  AllowedModels?: Array<AIGWAllowedModel>
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolVersion请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolVersionRequest {
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
  /**
   * <p>mcp tool版本</p>
   */
  ToolVersion: string
}

/**
 * BindCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface BindCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * 结果
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 密钥列表
 */
export interface CNAPIGwSecretKeyList {
  /**
   * <p>密钥列表</p>
   */
  SecretKeys?: Array<CNAPIGwSecretKey>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>当前可见且启用的、7 天内到期的消费者私有 API Key 数量；按基础筛选统计，不受分页及 ExpirationStatus 筛选影响。不适用时为 0。</p>
   */
  ExpiringSoonCount?: number
}

/**
 * DeleteCloudNativeAPIGatewayMCPTool返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPToolResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询自定义安全护栏命中记录结果
 */
export interface DescribeAIGWCustomGuardrailHitsResult {
  /**
   * <p>时间范围和过滤条件内匹配的审核日志总数，分页前统计；不再限定为最多 1000 条。日志异常条目可能无法解析为 Hits。</p>
   */
  TotalCount?: number
  /**
   * <p>当前页审核记录，按时间倒序；同一业务请求的多次送审会产生多条记录，不能直接把条数当业务请求数。</p>
   */
  Hits?: Array<CustomGuardrailHit>
  /**
   * <p>兼容字段，当前分页查询返回 false；用 Offset、Limit、TotalCount 翻页。1000 条限制只适用于导出接口。</p>
   */
  Truncated?: boolean
}

/**
 * 多模态模型计费目录查询结果。
 */
export interface AIGWLLMModelBillingCatalogsResult {
  /**
   * 分页后的可用目录列表。
   */
  Items?: Array<AIGWLLMModelBillingCatalog>
  /**
   * 分页前目录总数。
   */
  TotalCount?: number
}

/**
 * ModifyAIGWMAG请求参数结构体
 */
export interface ModifyAIGWMAGRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>MAG ID</p>
   */
  MagId: string
  /**
   * <p>MAG名称</p>
   */
  Name: string
  /**
   * <p>模型名称列表</p>
   */
  ModelNames: Array<string>
  /**
   * <p>MAG描述</p>
   */
  Description?: string
  /**
   * <p>模型和供应商明细</p>
   */
  AllowedModels?: Array<AIGWAllowedModel>
}

/**
 * 资源端 OAuth2 认证插件配置
 */
export interface AIGWOAuthAuthPluginConfig {
  /**
   * <p>取token的头部名称</p>
   */
  HeaderNames?: Array<string>
  /**
   * <p>过期时间</p>
   */
  TokenExpiration?: number
  /**
   * <p>授权范围</p>
   */
  Scopes?: Array<string>
  /**
   * <p>是否强制判断授权范围</p>
   */
  MandatoryScope?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayMCPTool返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义安全护栏处理行为配置
 */
export interface CustomGuardrailBehaviorConfigInput {
  /**
   * <p>检测方向支持 input、output 和 both。</p>
   */
  Direction: string
  /**
   * <p>必填，observe 只观察记录，block 执行命中阻断或符合条件的输出替换。不再自动补默认值。审核异常另由 FailureMode 处理。</p>
   */
  HandleAction: string
  /**
   * <p>必填整数，50～5000 毫秒，0 无效且不再代表默认值。控制台初始显示 500，但 API 调用方仍须传入。这是每次审核 HTTP 调用的超时，不是整个模型生成或 SSE 连接时长。</p>
   */
  TimeoutMs: number
  /**
   * <p>审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。</p>
   */
  FailureMode: string
}

/**
 * 查询过滤通用对象
 */
export interface Filter {
  /**
   * <p>过滤参数名</p>
   */
  Name: string
  /**
   * <p>过滤参数值</p>
   */
  Values: Array<string>
}

/**
 * DeleteCloudNativeAPIGatewayIPRestriction请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayIPRestrictionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 路由或服务的id
   */
  SourceId: string
  /**
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
}

/**
 * 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。
 */
export interface CustomGuardrailDecisionConfigPatch {
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。仅支持 field_mapping（自定义字段映射），必须显式填写；不允许 standard_v2、空字符串或 null。只决定如何解析审核响应，网关送审请求仍使用统一 Schema 2.0 封装。</p>
   */
  ContractMode?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。</p>
   */
  BlockMessageMode?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。默认/兜底拦截提示，长度 1～512 字符，不是替换 Body。BlockMessageMode=default 时必填且不能为空白；创建/草稿测试使用 response 模式时可省略，后端补充系统兜底提示。修改时省略保留原值，显式空值不用于清空文案。</p>
   */
  BlockMessage?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RewriteEnabled?: boolean
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。</p>
   */
  FieldMapping?: CustomGuardrailFieldMappingPatch
}

/**
 * 云原生API网关节点配置。
 */
export interface CloudNativeAPIGatewayNodeConfig {
  /**
   * <p>节点配置, 1c2g|2c4g|4c8g|8c16g。</p>
   */
  Specification: string
  /**
   * <p>节点数量，2-9。</p>
   */
  Number: number
}

/**
 * AI网关创建模型服务单价响应结果
 */
export interface AIGWLLMModelPriceCreationResult {
  /**
   * <p>创建模型单价配置是否成功</p><p>枚举值：</p><ul><li>true： 创建成功</li><li>false： 创建失败</li></ul>
   */
  Success?: boolean
  /**
   * <p>模型单价Id</p>
   */
  ModelPriceId?: string
}

/**
 * AI 网关模型服务单次请求输入字符长度限制。只拒绝超限输入，不做截断。计量为整个请求 JSON 的 Unicode 字符数。
 */
export interface AIGWLengthLimitConfig {
  /**
   * <p>是否开启输入长度限制</p>
   */
  EnableInputLimit?: boolean
  /**
   * <p>最大输入长度字符数</p>
   */
  MaxInputChars?: number
}

/**
 * DescribeCloudNativeAPIGatewayConsumer请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>消费者ID</p>
   */
  ConsumerId: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelService请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMModelServiceRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型服务 ID，全局唯一标识。</p>
   */
  ModelServiceId: string
}

/**
 * 消费者私有 API Key 有效期配置。
 */
export interface APIKeyValidity {
  /**
   * <p>有效期模式：Permanent（永久）、Date（指定日期）、Duration（相对期限）。必填，区分大小写。</p>
   */
  Mode: string
  /**
   * <p>Mode=Date 时必填，格式 YYYY-MM-DD；按 TimeZone 当日最后一个有效整数秒计算。不允许其他模式携带，最终到期不得超过五个自然年。</p>
   */
  Date?: string
  /**
   * <p>Mode=Duration 时必填，正整数；Unit=Day 时最大 1827、Month 时最大 60、Year 时最大 5，且最终到期不得超过五个自然年。其他模式禁止携带。</p>
   */
  Amount?: number
  /**
   * <p>Mode=Duration 时必填，枚举 Day、Month、Year。其他模式禁止携带。</p>
   */
  Unit?: string
  /**
   * <p>Mode=Date 或 Duration 时必填，IANA 时区，例如 Asia/Shanghai；不接受空值或 Local。Permanent 模式禁止携带。</p>
   */
  TimeZone?: string
  /**
   * <p>到期前提醒天数。有限期省略时默认 [30,7,1]；最多 10 个不重复的整数，范围 1–1827，按降序保存。关闭提醒请显式设置 DisableReminder=true。后端兼容空数组关闭提醒，但云 API 转发可能省略空数组，不能仅依赖 [] 表达关闭意图。Permanent 仅允许空提醒配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReminderDays?: Array<number | bigint>
  /**
   * <p>是否关闭临期提醒。true 时将提醒天数清空；须省略 ReminderDays 或传空数组，不允许与非空 ReminderDays 同时设置。false 或省略时沿用 ReminderDays 规则，有限期未传 ReminderDays 默认 [30,7,1]。本字段不修改密钥的有效期、启停状态或明文展示次数。</p>
   */
  DisableReminder?: boolean
}

/**
 * AI 网关 MCP Server 参数改写规则
 */
export interface AIGWMCPServerParamRewriteRule {
  /**
   * <p>操作方式</p>
   */
  Operate: string
  /**
   * <p>键</p>
   */
  Key: string
  /**
   * <p>值</p>
   */
  Value?: string
}

/**
 * 有序参数改写规则
 */
export interface AIGWLLMParamRewriteRuleV2 {
  /**
   * 规则 ID。
   */
  Id?: string
  /**
   * 位置。规则取值：
- req-body：请求 Body
- req-query：请求 Query
- resp-body：响应 Body
条件还可以取 req-header、resp-header。请求阶段只能使用请求侧位置，响应阶段只能使用响应侧位置。Header 键名不区分大小写。
   */
  Location?: string
  /**
   * 匹配条件列表。最多 5 条，全部满足才执行。条件按改写前的原始内容判断。
   */
  Conditions?: Array<AIGWLLMParamRewriteCondition>
  /**
   * 动作列表。按数组顺序执行，后一条可以看到前一条的写入结果。
   */
  Actions?: Array<AIGWLLMParamRewriteAction>
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerAuth返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerAuthResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 密钥id
   */
  SecretKeyId: string
}

/**
 * CreateAIGWMAG返回参数结构体
 */
export interface CreateAIGWMAGResponse {
  /**
   * <p>创建结果。包含成功标识与新建资源 ID。</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayCertificate返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCertificateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消费者结构
 */
export interface CNAPIGwConsumer {
  /**
   * <p>消费者 ID。</p>
   */
  ConsumerId: string
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>创建时间</p>
   */
  CreateTime: string
  /**
   * <p>更新时间 yyyy-MM-dd hh:mm:ss</p>
   */
  ModifyTime: string
  /**
   * <p>消费者优先级</p><p>枚举值：</p><ul><li>High： 高优</li><li>Medium： 中优</li><li>Low： 低优</li></ul>
   */
  Priority?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>消费者分组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumerGroups?: Array<CNAPIGwConsumerGroup>
  /**
   * <p>同步状态</p><p>枚举值：</p><ul><li>Fail： 失败</li></ul>
   */
  SyncStatus?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelService： 模型服务</li><li>Consumer： 消费者</li><li>SecretKey： 密钥</li></ul>
   */
  SourceType?: string
  /**
   * <p>同步版本</p>
   */
  SyncedVersion?: string
  /**
   * <p>消费者展示名称；目录同步对象可与登录名不同。</p>
   */
  DisplayName?: string
  /**
   * <p>消费者登录名称。</p>
   */
  UserName?: string
  /**
   * <p>目录消费者状态：active / disabled / soft_deleted。保留存量接口原始值，不转换为 AIGW 枚举。</p>
   */
  Status?: string
  /**
   * <p>消费者来源：manual / sync；保留目录隔离和同步对象只读规则。</p>
   */
  Origin?: string
  /**
   * <p>产生该消费者的同步源 ID；手工消费者可为空。</p>
   */
  SyncSourceId?: string
  /**
   * <p>对象在外部目录中的稳定标识；手工消费者可为空。</p>
   */
  ExternalId?: string
  /**
   * <p>模型可用范围</p>
   */
  ModelScope?: AIGWModelScope
  /**
   * <p>生效的模型 + 供应商明细</p>
   */
  EffectiveAllowedModels?: Array<AIGWAllowedModel>
  /**
   * <p>从消费者组继承的模型范围</p>
   */
  ConsumerInheritModelScope?: AIGWConsumerModelScope
}

/**
 * CreateCloudNativeAPIGatewayLLMModelPrice请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelPriceRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>模型提供商的Type类型</p>
   */
  Provider: string
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>单价类型支持 Fixed、Tiered、TimeBased，多模态计价仅支持 Fixed。</p>
   */
  PriceType: string
  /**
   * <p>计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。</p>
   */
  PriceUnit: string
  /**
   * <p>模型单价货币类型</p><p>枚举值：</p><ul><li>CNY： 人民币</li></ul><p>当前仅支持CNY</p>
   */
  Currency: string
  /**
   * <p>自定义供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>自定义供应商 ID。只有 provider- 前缀才绑定；不传或空串表示不绑定。其他取值忽略，不落库、不下发。</p>
   */
  CustomProviderId?: string
  /**
   * <p>模型输入单价</p>
   */
  InputPrice?: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice?: string
  /**
   * <p>缓存命中模型输入单价</p>
   */
  CachedInputPrice?: string
  /**
   * <p>模型阶梯价</p>
   */
  Tiers?: Array<AIGWLLMModelPriceTier>
  /**
   * <p>分时段计价配置</p>
   */
  TimePeriods?: Array<AIGWModelPriceTimePeriodItem>
  /**
   * <p>分时段计价未命中任意时间段时的默认单价</p>
   */
  DefaultPrice?: AIGWModelPriceDefaultPrice
  /**
   * <p>额外参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>模型场景支持 Chat、Embedding、Rerank、Video、ASR、TTS、Image，多模态创建时使用目录返回的场景。</p>
   */
  SceneType?: string
  /**
   * <p>目录接口返回的稳定ID；新ID为32位无连字符UUID，兼容历史ID，上限64字符。多模态创建必填。</p>
   */
  CatalogId?: string
  /**
   * <p>启用中的目录版本，多模态创建时必填。</p>
   */
  CatalogVersion?: number
  /**
   * <p>多模态创建时填写 1 至 256 个目录计费项及单价，序列化后最多 65535 字节。</p>
   */
  PriceItems?: Array<AIGWLLMModelPriceBillingItem>
}

/**
 * AI 网关模型分时计价时段
 */
export interface AIGWModelPriceTimePeriodItem {
  /**
   * <p>时段序号，取值范围 1～10；在同一 <code>TimePeriods</code> 数组内必须从 1 连续编号。</p><p>取值范围：[1, 10]</p>
   */
  PeriodIndex: number
  /**
   * <p>计费时段展示名称，允许不同时段使用相同名称。</p>
   */
  PeriodName: string
  /**
   * <p>适用日：<code>Everyday</code>（每天）、<code>Weekday</code>（周一至周五）或 <code>Weekend</code>（周六、周日）。按请求时间戳和实例时区判定。</p><p>枚举值：</p><ul><li>Everyday： 每天</li><li>Weekday： 工作日</li><li>Weekend： 周末</li></ul>
   */
  ApplicableDay: string
  /**
   * <p>网关实例所在时区的开始时间，严格使用 <code>HH:MM</code> 格式，取值范围 <code>00:00</code>～<code>23:59</code>，包含该边界。</p><p>参数格式：HH:MM</p>
   */
  StartTime: string
  /**
   * <p>网关实例所在时区的结束时间，严格使用 <code>HH:MM</code> 格式，取值范围 <code>00:00</code>～<code>23:59</code>，不包含该边界；<code>00:00</code>～<code>00:00</code> 表示全天，其他相同起止时间非法，早于开始时间表示跨零点。</p><p>参数格式：HH:MM</p>
   */
  EndTime: string
  /**
   * <p>模型输入单价</p>
   */
  InputPrice: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice: string
  /**
   * <p>缓存命中模型输入单价</p>
   */
  CachedInputPrice?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPServer返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerResponse {
  /**
   * <p>mcp server详情</p>
   */
  Result?: AIGWMCPServer
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayLLMModelService请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelServiceRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>服务名称，最长60个字符，支持中英文大小写、数字及分隔符（“-”、“_”)，不能以数字和分隔符开头，不能以分隔符结尾。</p>
   */
  Name: string
  /**
   * <p>服务类型。目前仅支持 LLMService。枚举值：LLMService： 大语言模型服务</p>
   */
  ServiceType: string
  /**
   * <p>选择模型提供商, 选项：OpenAI、Anthropic、Azure OpenAI等。</p>
   */
  ModelProvider: string
  /**
   * <p>API协议标准，根据供应商动态变化：OpenAI→OpenAI/v1，Anthropic→Anthropic/v1等</p>
   */
  ModelProtocol: string
  /**
   * <p>模型选择方式，选项：Specify（指定模型）、PassThrough（透传请求模型）。</p>
   */
  ModelSelector: string
  /**
   * <p>LLM 厂商颁发的认证信息 token 。</p>
   */
  SecretKeyIds?: Array<string>
  /**
   * <p>默认模型，模型选择方式为 Specify 时必填。</p>
   */
  DefaultModel?: string
  /**
   * <p>开启模型降级，模型选择方式为 Specify 时必填。</p>
   */
  EnableModelFallback?: boolean
  /**
   * <p>可以配置备用模型规则，EnableSpecifyModelFallbackxa0为 true 时必填。</p>
   */
  ModelFallbackRule?: CloudNativeAPIGatewayLLMModelFallbackRule
  /**
   * <p>开启模型参数校验，是否校验客户端传递的 model 参数,xa0模型选择方式为 PassThrough 时必填</p>
   */
  EnableModelParamCheck?: boolean
  /**
   * <p>模型检验信息，EnableModelParamCheckxa0为 true 时必填。</p>
   */
  ModelParamCheckRule?: CloudNativeAPIGatewayLLMModelParamCheckInfo
  /**
   * <p>描述。</p>
   */
  Description?: string
  /**
   * <p>服务提供商自定义 url</p>
   */
  UpstreamURL?: string
  /**
   * <p>连接超时时间取值范围：[1, 3600000]单位：毫秒默认值：10000</p>
   */
  ConnectTimeout?: number
  /**
   * <p>写入超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000</p>
   */
  WriteTimeout?: number
  /**
   * <p>读取超时时间取值范围：[1, 3600000]单位：毫秒默认值：60000</p>
   */
  ReadTimeout?: number
  /**
   * <p>重试次数取值范围：[0, 5]单位：次默认值：0</p>
   */
  Retries?: number
  /**
   * <p>路径拼接模式枚举值：FixedPath： 固定地址AutoConcat： 自动拼接</p>
   */
  UpstreamUrlMode?: string
  /**
   * <p>sni</p>
   */
  SNI?: string
  /**
   * <p>模型服务级别的配额上限（RPM/TPM）。需要网关版本 ≥ 3.9.4。</p>
   */
  QuotaLimit?: AIGWLLMQuotaLimit
  /**
   * <p>标签</p>
   */
  Tags?: Array<string>
  /**
   * <p>参数改写规则</p>
   */
  ModelRewriteRules?: Array<AIGWModelRewriteRule>
  /**
   * <p>模型自定义供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>模型自定义供应商 ID</p>
   */
  CustomProviderId?: string
  /**
   * <p>外部服务来源ID</p>
   */
  ExternalInstanceId?: string
  /**
   * <p>其他参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>密钥轮转开关</p>
   */
  KeyRotationEnabled?: boolean
  /**
   * <p>密钥轮转周期单位：天数</p>
   */
  KeyRotationPeriodDays?: number
  /**
   * <p>来源服务 ID。</p>
   */
  SourceId?: string
  /**
   * <p>命名空间。</p>
   */
  Namespace?: string
  /**
   * <p>服务名称。</p>
   */
  ServiceName?: string
  /**
   * <p>协议类型，如 OpenAI、Custom。</p>
   */
  Protocol?: string
  /**
   * <p>负载均衡配置</p>
   */
  LoadBalanceConfig?: AIGWLoadBalanceConfig
  /**
   * <p>智能负载均衡配置</p>
   */
  SmartBalance?: AIGWSmartBalanceConfig
  /**
   * <p>内容长度限制配置</p>
   */
  LengthLimitConfig?: AIGWLengthLimitConfig
}

/**
 * ModifyCloudNativeAPIGatewayAIQuota返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayAIQuotaResponse {
  /**
   * <p>修改配额响应结果</p>
   */
  Result?: AIGWModifyAIQuotaResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 列表过滤条件，模糊匹配
 */
export interface ListFilter {
  /**
   * 过滤字段
   */
  Key?: string
  /**
   * 过滤值
   */
  Value?: string
}

/**
 * MCP tool 参数
 */
export interface CNAPIGwMCPToolParam {
  /**
   * <p>名字</p>
   */
  Name: string
  /**
   * <p>参数类型</p><p>枚举值：</p><ul><li>string： 字符串</li><li>number： 数字</li><li>boolean： 布尔</li><li>array： 数组</li><li>object： 对象</li></ul>
   */
  Type: string
  /**
   * <p>必填</p>
   */
  Required: boolean
  /**
   * <p>位置</p><p>枚举值：</p><ul><li>query： query</li><li>path： query</li><li>header： header</li><li>body： body</li></ul>
   */
  Position: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>默认值</p>
   */
  Default?: string
  /**
   * <p>数组子项</p>
   */
  Items?: CNAPIGwMCPToolParam
  /**
   * <p>对象属性</p>
   */
  Properties?: Array<CNAPIGwMCPToolParam>
  /**
   * <p>转发到后端的名称</p><p>不填则使用原始名称</p>
   */
  BackendName?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerACL返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerACLResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateOrModifyCloudNativeAPIGatewayIPRestriction返回参数结构体
 */
export interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * JWT 认证插件配置
 */
export interface AIGWJWTAuthPluginConfig {
  /**
   * <p>签名的header名称列表</p>
   */
  HeaderNames?: Array<string>
  /**
   * <p>签名的cookie名称列表</p>
   */
  CookieNames?: Array<string>
  /**
   * <p>签名的URL参数名称列表</p>
   */
  URIParamNames?: Array<string>
  /**
   * <p>消费者标识</p>
   */
  KeyClaimName?: string
  /**
   * <p>标准消费者校验</p><p>枚举值：</p><ul><li>exp： exp</li><li>nbf： nbf</li></ul>
   */
  ClaimsToVerify?: Array<string>
  /**
   * <p>最大有效期</p>
   */
  MaximumExpiration?: number
  /**
   * <p>是否Base64编码</p>
   */
  SecretIsBase64?: boolean
  /**
   * <p>CORS预检验证</p>
   */
  RunOnPreFlight?: boolean
}

/**
 * MCP Tools导入任务的进度
 */
export interface CNAPIGwMCPToolImportTaskResult {
  /**
   * <p>导入失败的数量</p>
   */
  FailedCount?: number
  /**
   * <p>已处理导入Tool的总数</p>
   */
  ProcessedCount?: number
  /**
   * <p>成功导入的Tool数量</p>
   */
  SuccessCount?: number
  /**
   * <p>任务结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskEndTime?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStartTime?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>Running： 运行中</li><li>End： 结束</li></ul>
   */
  TaskStatus?: string
  /**
   * <p>导入结果详情</p>
   */
  ToolsImportResult?: Array<CNAPIGwMCPToolImportResult>
  /**
   * <p>待导入Tools的总数</p>
   */
  TotalCount?: number
}

/**
 * RemoveAIGWAuthResourceFromConsumer返回参数结构体
 */
export interface RemoveAIGWAuthResourceFromConsumerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型名字重写规则
 */
export interface AIGWModelRewriteRule {
  /**
   * <p>原始模型</p>
   */
  SourceModel?: string
  /**
   * <p>目标模型</p>
   */
  TargetModel?: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelPrice返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelPriceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消费者列表
 */
export interface CNAPIGwConsumerList {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 消费者列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Consumers?: Array<CNAPIGwConsumer>
}

/**
 * 自定义安全护栏审核服务配置
 */
export interface CustomGuardrailServiceConfigInput {
  /**
   * <p>审核服务地址来源，必须显式选择 service（已有服务）或 manual（手动 URL）；不得省略、为空或 null。service 时 ServiceId 必填，manual 时 Endpoint 必填，两种地址互斥。</p>
   */
  AddressMode: string
  /**
   * <p>AddressMode=service 时必填。填写审核引擎对应的 Kong Service ID，不是被审核的模型 API、MCP Server 或 Agent API ID。按该服务的 protocol、host、port、path 拼出审核 URL；直接请求该 URL，不是经过该服务的网关 Route，也不会自动继承其 Route 插件或业务鉴权。manual 模式不得填写。</p>
   */
  ServiceId?: string
  /**
   * <p>AddressMode=manual 时必填，审核引擎接受 POST 的 HTTP/HTTPS 完整 URL，例如 https://audit.example.com/v2/audit；路径以实际引擎为准，不会自动补 /v2/audit。service 模式不得填写。请填写 URL 原文，不要粘贴 Markdown 链接。</p>
   */
  Endpoint?: string
  /**
   * <p>是否校验审核引擎 HTTPS 证书，创建默认 true；仅影响审核 HTTP 调用，不是客户端访问网关的 TLS 设置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SSLVerify?: boolean
  /**
   * <p>是否把原业务请求的完整 Query 字符串写入送审包，创建默认 false。开启可能把 Query 中的凭据或个人信息传给审核服务，须确认接收方可信；不是审核服务 URL 自身的 Query 开关。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryPassthroughEnabled?: boolean
  /**
   * <p>允许额外写入送审包的原始 HTTP Header 名称，最多 64 项，每项最长 128 字节；名称不区分大小写，默认 []。内置保留 content-type、accept、mcp-protocol-version、a2a-version；Authorization、Cookie、API Key、MCP 会话标识和内部 Relay 等受限头不会因加入本列表而放行。审核服务自身的鉴权请使用 AuthConfig。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeaderAllowList?: Array<string>
}

/**
 * 实例监听端口信息
 */
export interface InstancePort {
  /**
   * 监听的 http 端口范围。
   */
  HttpPort?: string
  /**
   * 监听的 https 端口范围。
   */
  HttpsPort?: string
  /**
   * 监听的 tcp 端口范围。
   */
  TcpPort?: string
  /**
   * 监听的 udp 端口范围。
   */
  UdpPort?: string
}

/**
 * CreateCloudNativeAPIGatewayAIQuota返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayAIQuotaResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayConsumer请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayConsumerRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>消费者 ID。</p>
   */
  ConsumerId: string
  /**
   * <p>消费者名称，最长 60 字符。</p>
   */
  Name: string
  /**
   * <p>消费者优先级</p><p>枚举值：</p><ul><li>High： 高优</li><li>Medium： 中优</li><li>Low： 低优</li></ul>
   */
  Priority?: string
  /**
   * <p>消费者描述。最长 200 字符。</p>
   */
  Description?: string
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroupList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConsumerGroupListRequest {
  /**
   * <p>网关实例id</p>
   */
  GatewayId: string
  /**
   * <p>必填，每页条数范围 [1, 100]，作用于整个合并列表。</p>
   */
  Limit: number
  /**
   * <p>整个合并列表的起始位置，从 0 开始。</p>
   */
  Offset: number
}

/**
 * 自定义安全护栏过滤与采样配置
 */
export interface CustomGuardrailFilterConfigInput {
  /**
   * <p>请求方向的流式筛选：all 全部（创建默认）、streaming 流式、non_streaming 非流式。依据请求的流式意图/协议识别；无法可靠判别时保守保留送审资格，不应依赖该字段实现强隔离。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestStreamMode?: string
  /**
   * <p>响应方向的流式筛选：all 全部（创建默认）、streaming 仅流式、non_streaming 仅非流式。开启输出审核并选择 streaming 可用于 SSE 响应审核。此字段不设置窗口大小或分片步长。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseStreamMode?: string
  /**
   * <p>请求送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤；非空时按 KeywordMatchMode 满足条件才送审，不是本地违禁词阻断列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestKeywords?: Array<string>
  /**
   * <p>响应送审触发关键词；最多 64 项，每项非空且最长 128 字符。默认 [] 不按关键词过滤。流式审核按增量审核单元执行筛选，不代表等待完整响应后统一判断。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseKeywords?: Array<string>
  /**
   * <p>关键词匹配方式：any 任一关键词命中（创建默认）；all 所有关键词命中。按文本字面子串匹配，不是正则表达式。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeywordMatchMode?: string
  /**
   * <p>关键词匹配是否区分大小写，创建默认 false。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeywordCaseSensitive?: boolean
  /**
   * <p>是否启用送审采样，创建默认 false（不按采样率跳过）。采样与方向、流式、关键词过滤叠加；开启低比例采样会使未抽中的内容不送审。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SamplingEnabled?: boolean
  /**
   * <p>请求送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。0 不抽取，1 全量，0.1 表示 10%，不是填写整数 10。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestSamplingRate?: number
  /**
   * <p>响应送审采样比例，范围 0～1，创建默认 1；SamplingEnabled=true 时使用。同一请求响应流保持一致的采样选择，不是对每个 SSE 网络 chunk 独立抽样。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseSamplingRate?: number
}

/**
 * AI 网关 MCP Server 认证配置详情
 */
export interface AIGWMCPServerAuthResult {
  /**
   * <p>MCP服务认证类型</p><p>枚举值：</p><ul><li>None： 无认证</li><li>ApiKey： API Key认证</li></ul>
   */
  AuthType?: string
  /**
   * <p>JWT认证配置</p>
   */
  JWTAuthConfig?: AIGWJWTAuthPluginConfig
  /**
   * <p>OAuth2认证配置</p>
   */
  OAuthAuthConfig?: AIGWOAuthAuthPluginConfig
  /**
   * <p>OIDC认证配置</p>
   */
  OIDCAuthConfig?: AIGWOIDCAuthPluginConfig
}

/**
 * 数据库工具配置
 */
export interface AIGWMCPToolDBConfig {
  /**
   * <p>参数化 SQL 模板</p>
   */
  SqlTemplate?: string
  /**
   * <p>执行器参数定义</p>
   */
  Params?: Array<AIGWMCPToolDBParam>
  /**
   * <p>从模板反解出的库名</p>
   */
  Database?: string
  /**
   * <p>从模板反解出的表名</p>
   */
  Table?: string
}

/**
 * DeleteCloudNativeAPIGatewayMCPServer返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayMCPServerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI网关模型可用范围
 */
export interface AIGWModelScope {
  /**
   * <p>范围类型</p><p>枚举值：</p><ul><li>ALL： 允许全部访问</li><li>ALLOWLIST： 允许访问的模型列表</li><li>MAG： 模型访问组</li></ul>
   */
  ScopeType?: string
  /**
   * <p>允许访问的模型列表，ScopeType=ALLOWLIST时设置</p>
   */
  AllowList?: Array<string>
  /**
   * <p>模型访问组，ScopeType=MAG时设置</p>
   */
  MagRefs?: Array<string>
  /**
   * <p>允许访问的模型与供应商列表；设置后以该列表作为模型范围。</p>
   */
  AllowedModels?: Array<AIGWAllowedModel>
  /**
   * <p>ALL 或 MAG 范围的统一时间窗，与 ModelTimeWindows 互斥。</p>
   */
  TimeWindow?: AIGWTimeWindowConfig
  /**
   * <p>ALLOWLIST 范围内各模型与供应商组合的时间窗。</p>
   */
  ModelTimeWindows?: Array<AIGWModelTimeWindow>
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolsFromFile接口的出参
 */
export interface CNAPIGwParseMCPToolsResult {
  /**
   * <p>MCP Tools列表</p>
   */
  DataList?: Array<CNAPIGwMCPToolPreview>
  /**
   * <p>MCP tools的数量</p>
   */
  TotalCount?: number
}

/**
 * 云原生API网关vpc配置。
 */
export interface CloudNativeAPIGatewayVpcConfig {
  /**
   * 私有网络ID。
   */
  VpcId?: string
  /**
   * 子网ID。
   */
  SubnetId?: string
}

/**
 * DescribeAIGWMAGList返回参数结构体
 */
export interface DescribeAIGWMAGListResponse {
  /**
   * <p>分组列表</p>
   */
  Result?: AIGWMAGList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayMCPToolGroup请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayMCPToolGroupRequest {
  /**
   * <p>MCP分组的展示名称</p>
   */
  DisplayName: string
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP 分组名称</p>
   */
  Name: string
  /**
   * <p>Tool名称冲突处理策略</p><p>枚举值：</p><ul><li>AutoPrefix： 分组内已有的同名tool时自动增加MCP 名称作为前缀</li><li>Reject： 不允许存在同名的Tool</li></ul>
   */
  ConflictStrategy?: string
  /**
   * <p>MCP分组描述</p>
   */
  Description?: string
  /**
   * <p>MCP 分组内的允许的最大工具数量</p><p>取值范围：[1, 100]</p>
   */
  ToolCountLimit?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPRouteList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPRouteListResponse {
  /**
   * <p>路由列表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: AIGWMCPRouteListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 新建消费者时为消费者自动绑定API密钥时自动生成密钥的参数体。仅当 SecretBindType="AutoGenerate" 时必填，其他分支禁止携带，否则返回 InvalidParameterValue.CreateError。
 */
export interface AutoSecretKey {
  /**
   * <p>密钥名称，2-60 字符。</p><p>字符集与「密钥管理-新建密钥」一致（中英文、数字、下划线、短横线），禁止 -share 后缀，同网关内不可重名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>密钥描述。长度 ≤ 200，可为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>消费者私有 API Key 有效期配置，仅网关版本 &gt;= 3.9.9 支持。省略时默认 90 天、Asia/Shanghai（可受服务端策略限制）；旧版本省略仍为永久，显式传入则拒绝。不可为 null；不接受客户端过期时间戳。</p>
   */
  Validity?: APIKeyValidity
}

/**
 * 缓存配置信息汇总
 */
export interface AIGWLLMCacheConfigStatistics {
  /**
   * <p>启用的总数</p>
   */
  EnabledCount?: number
  /**
   * <p>精确缓存数量</p>
   */
  ExactCacheCount?: number
  /**
   * <p>语义缓存数量</p>
   */
  SemanticCacheCount?: number
  /**
   * <p>缓存配置总数</p>
   */
  TotalCount?: number
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerStatus返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPServerStatusResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGWConsumerGroupAIQuotaAllocation请求参数结构体
 */
export interface DescribeAIGWConsumerGroupAIQuotaAllocationRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>当前消费者组的组织 UUID，与 ResourceType=ConsumerGroup 配额的 ResourceId 相同。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>配额类型：RequestCount、TotalToken、Cost。</p>
   */
  QuotaType: string
  /**
   * <p>配额周期：Day（日）、Week（周）、Month（月）、Year（年）、Unlimit（不按周期重置，不表示额度无限）。</p>
   */
  PeriodUnit: string
}

/**
 * AI网关成本报表列表维度信息
 */
export interface AIGWLLMResourceDimension {
  /**
   * <p>维度Key</p>
   */
  Key?: string
  /**
   * <p>维度值</p>
   */
  Values?: Array<string>
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyListRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>每页条数，范围 [1, 100]，默认 10。</p>
   */
  Limit: number
  /**
   * <p>起始位置，从 0 开始。</p>
   */
  Offset: number
  /**
   * <p>过滤条件。支持 Status、GenerateType、SecretType、CredentialGenerateType、CreationSource，以及 ExpirationStatus。ExpirationStatus 取 Permanent、Valid、ExpiringSoon、Expired；Values 不能为空，不接受 NotApplicable，仅支持 ResourceType=Consumer 或省略。不同字段 AND，同字段多值 OR。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>模糊匹配密钥名称。</p>
   */
  Keyword?: string
  /**
   * <p>对应资源的 ID（消费者 ID 或模型服务 ID）。</p>
   */
  ResourceId?: string
  /**
   * <p>密钥归属资源类型。UseToBind=true 时必填。</p><p>枚举值：</p><ul><li>Consumer：消费者</li><li>ModelService：模型服务</li></ul>
   */
  ResourceType?: string
  /**
   * <p>是否用于绑定场景。true 时返回可被绑定到指定资源的密钥。</p>
   */
  UseToBind?: boolean
  /**
   * <p>可选 Boolean，默认 false。仅传 true 且返回记录 ResourceType=Consumer 时，额外返回 CredentialGenerateType、CreationSource、BatchId；省略或 false 时不返回这三个字段，原字段和返回结构保持不变。此参数只控制展示字段，不控制 Filters 是否生效。</p>
   */
  IncludeCreationInfo?: boolean
}

/**
 * AI网关 Bearer Token 凭证配置
 */
export interface AIGWBearerTokenCredentialConfig {
  /**
   * <p>Token凭证</p>
   */
  Token?: string
}

/**
 * AI的服务来源授权信息
 */
export interface CNAPIGwAIServiceSourceAuth {
  /**
   * <p>账号</p>
   */
  Username?: string
  /**
   * <p>密码</p>
   */
  Password?: string
  /**
   * <p>接入Token</p>
   */
  AccessToken?: string
}

/**
 * 查询云原生网关访问控制配置出参
 */
export interface DescribeKongIpRestrictionResult {
  /**
   * cidr｜ip
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddressList?: Array<string>
  /**
   * 是否启用插件
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enabled?: boolean
  /**
   * 访问控制类型：whiteList｜blackList
注意：此字段可能返回 null，表示取不到有效值。
   */
  RestrictionType?: string
  /**
   * 路由或服务的id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceId?: string
  /**
   * 访问控制插件绑定的资源类型：route | service
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceType?: string
}

/**
 * RemoveAIGWAuthResourceFromConsumer请求参数结构体
 */
export interface RemoveAIGWAuthResourceFromConsumerRequest {
  /**
   * <p>消费者ID</p>
   */
  ConsumerId: string
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源ID列表</p>
   */
  ResourceIds: Array<string>
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPServer： MCP服务</li></ul>
   */
  ResourceType: string
}

/**
 * vdb 配置信息
 */
export interface AIGWVDBConfig {
  /**
   * <p>请求地址</p>
   */
  Host?: string
  /**
   * <p>API key</p>
   */
  ApiKey?: string
  /**
   * <p>vdb 数据库</p>
   */
  Database?: string
  /**
   * <p>vdb 账号</p>
   */
  Account?: string
  /**
   * <p>向量数据库类型</p><p>枚举值：</p><ul><li>ExternalVDB： 固定为外部VDB集群</li></ul>
   */
  Type?: string
  /**
   * <p>VDB 引用ID</p>
   */
  VDBConfigId?: string
  /**
   * <p>VDB 引用配置名称</p>
   */
  VDBConfigName?: string
}

/**
 * 通用返回结果
 */
export interface AIGWCommonResult {
  /**
   * <p>是否成功</p>
   */
  Success?: boolean
}

/**
 * AI网关模型单价
 */
export interface AIGWLLMModelPrice {
  /**
   * <p>模型单价UUID</p>
   */
  ModelPriceId?: string
  /**
   * <p>模型供应商名称</p>
   */
  ProviderName?: string
  /**
   * <p>自定义模型供应商名称</p>
   */
  CustomProviderName?: string
  /**
   * <p>绑定的自定义供应商 ID。未绑定时不返回。</p>
   */
  CustomProviderId?: string
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * <p>模型单价货币单位</p><p>枚举值：</p><ul><li>CNY： 人民币</li></ul><p>当前仅支持CNY</p>
   */
  Currency?: string
  /**
   * <p>模型输入单价</p>
   */
  InputPrice?: string
  /**
   * <p>模型输出单价</p>
   */
  OutputPrice?: string
  /**
   * <p>计价单位支持 Per1KTokens、Per1MTokens、PerSecond、PerMinute、Per1KCharacters、Per10KCharacters、PerImage、PerRequest、PerCredit（按积分），新格式的所有计费项共用目录 PriceUnits 中的一个单位。</p>
   */
  PriceUnit?: string
  /**
   * <p>单价类型支持 Fixed、Tiered、TimeBased，多模态计价为 Fixed。</p>
   */
  PriceType?: string
  /**
   * <p>模型命中缓存输入单价</p>
   */
  CachedInputPrice?: string
  /**
   * <p>模型单价配置创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>模型单价配置更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>模型阶梯价配置</p>
   */
  Tiers?: Array<AIGWLLMModelPriceTier>
  /**
   * <p>官方当前价格状态</p>
   */
  OfficialPriceStatus?: AIGWOfficialModelPriceItem
  /**
   * <p>额外参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>模型供应商</p>
   */
  Provider?: string
  /**
   * <p>分时段计费单价配置</p>
   */
  TimePeriods?: Array<AIGWModelPriceTimePeriodItem>
  /**
   * <p>分时段计价未命中任何时段时使用的默认价格</p>
   */
  DefaultPrice?: AIGWModelPriceDefaultPrice
  /**
   * <p>模型计价场景为 Chat、Embedding、Rerank、Video、ASR、TTS 或 Image。</p>
   */
  SceneType?: string
  /**
   * <p>模型单价绑定的计费目录 ID。</p>
   */
  CatalogId?: string
  /**
   * <p>模型单价绑定的计费目录版本。</p>
   */
  CatalogVersion?: number
  /**
   * <p>已配置的计费项及单价，所有计费项共用 PriceUnit。</p>
   */
  PriceItems?: Array<AIGWLLMModelPriceBillingItem>
  /**
   * <p>供应商 ID，优先返回绑定的自定义供应商 ID，否则返回目录 ID（查不到时省略）。</p>
   */
  ProviderId?: string
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolACLList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolACLListResponse {
  /**
   * <p>MCP 服务 Tool ACL 列表结果</p>
   */
  Result?: AIGWMCPToolACLListResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义审核响应字段映射
 */
export interface CustomGuardrailFieldMapping {
  /**
   * <p>必填。命中字段的点分隔对象路径，例如 decision 或 result.blocked；不支持数组下标、JSONPath 或通配符。</p>
   */
  HitFieldPath?: string
  /**
   * <p>必填，API 类型为 string。可填写 JSON 字符串、数字或布尔标量文本，也接受 block 等非空普通文本并规范化为 JSON 字符串。示例：block 或 "block" 匹配字符串，true 匹配布尔值，0 匹配数字。null、对象、数组和空白文本不支持；类型不同不视为普通未命中。</p>
   */
  HitValue?: string
  /**
   * <p>BlockMessageMode=response 时必填，例如 message 或 result.message；读取结果应为 1～512 字符的字符串，否则使用兜底文案。</p>
   */
  MessageFieldPath?: string
  /**
   * <p>RewriteEnabled=true 时必填，例如 content.body；仅输出审核读取。字段存在即优先 replace，与命中值是否相等无关。JSON 替换值应是完整业务 JSON；SSE 必须是以空行结束的完整事件文本，替换当前未发送的 event_batch，不是整个流或某个 TCP chunk。输入不替换。</p>
   */
  RewriteFieldPath?: string
}

/**
 * AI 网关token消耗统计汇总响应结果
 */
export interface AIGWLLMTokenUsageStatisticsResult {
  /**
   * <p>查询时间范围内请求总数</p>
   */
  TotalRequestCount?: number
  /**
   * <p>查询时间范围内总输入Token数（包含命中缓存的Token数）</p>
   */
  TotalInputTokens?: number
  /**
   * <p>查询时间范围内总输出Token数</p>
   */
  TotalOutputTokens?: number
  /**
   * <p>查询时间范围内总命中缓存输入Token数</p>
   */
  TotalCachedReadInputTokens?: number
  /**
   * <p>查询时间范围内总成本</p>
   */
  TotalCost?: string
  /**
   * <p>成本货币单位</p>
   */
  Currency?: string
  /**
   * <p>未传 Dimension 时返回原消费者排行；传入 Dimension 时为 []。ConsumerGroup 汇总不逐组拆分。</p>
   */
  TopConsumers?: Array<AIGWTopConsumersItem>
  /**
   * <p>查询时间范围内原始 total_tokens 累计</p>
   */
  TotalTokens?: number
  /**
   * <p>组织归属是否不完整。网关版本不低于 3.9.8，使用 ConsumerGroup 维度或 ConsumerGroupId / ConsumerGroupName 筛选时返回，其余请求省略。true 表示时间及业务筛选范围内存在组归属未知的日志；检查不受组筛选条件遮蔽，空结果也执行检查。组范围统计仅计入可归因日志。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OrgAttributionIncomplete?: boolean
}

/**
 * DeleteCloudNativeAPIGatewayCertificate请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCertificateRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 证书Id
   */
  Id: string
}

/**
 * DescribeAIGWMAG返回参数结构体
 */
export interface DescribeAIGWMAGResponse {
  /**
   * <p>MAG详情</p>
   */
  Result?: AIGWMAGDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 网关 AUTO 智能路由规则
 */
export interface AIGWAutoRouteRule {
  /**
   * <p>目标模型服务 ID，必须属于该模型 API 的 ListModelServiceId。</p>
   */
  ModelServiceId: string
  /**
   * <p>内置意图代码，与 IntentId 二选一。</p><p>枚举值：</p><ul><li>Coder： 代码编写</li><li>Math： 数学计算</li><li>Translation： 翻译</li><li>Flash： 快速问答</li><li>Complex： 复杂推理</li></ul>
   */
  IntentCode?: string
  /**
   * <p>自定义意图 ID，与 IntentCode 二选一。</p>
   */
  IntentId?: string
  /**
   * <p>意图展示名。仅查询返回，保存时忽略。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntentName?: string
  /**
   * <p>目标模型服务名称。仅查询返回，保存时忽略。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelServiceName?: string
  /**
   * <p>目标服务当前的指定模型名。仅查询返回，保存时忽略。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelName?: string
  /**
   * <p>规则来源。不传时保存 Manual。枚举值：Recommend 智能推荐，Manual 手动添加。</p>
   */
  Source?: string
}

/**
 * 单个模型所配置的时间窗
 */
export interface AIGWModelTimeWindow {
  /**
   * <p>模型名称。</p>
   */
  Model?: string
  /**
   * <p>模型供应商标识；请求按所属接口要求填写，历史响应可能省略。</p>
   */
  Provider?: string
  /**
   * <p>是否启用时间窗；false 表示不限制时间。</p>
   */
  Enabled?: boolean
  /**
   * <p>同一挂载点内的时间窗规则，满足任一规则即有效，最多 3 条。</p>
   */
  Rules?: Array<AIGWTimeWindowRule>
}

/**
 * DeleteAIGWMAG返回参数结构体
 */
export interface DeleteAIGWMAGResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMCache请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li></ul>
   */
  ResourceType: string
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
}

/**
 * CompareCloudNativeAPIGatewayMCPToolVersion请求参数结构体
 */
export interface CompareCloudNativeAPIGatewayMCPToolVersionRequest {
  /**
   * <p>对比源版本号</p>
   */
  BaseVersion: string
  /**
   * <p>网关实例 id</p>
   */
  GatewayId: string
  /**
   * <p>MCPserverId</p>
   */
  ServerId: string
  /**
   * <p>对比目标版本号</p>
   */
  TargetVersion: string
  /**
   * <p>工具 id</p>
   */
  ToolId: string
}

/**
 * ES的配置
 */
export interface AIGWESConfig {
  /**
   * <p>ip地址</p>
   */
  Host: string
  /**
   * <p>端口</p>
   */
  Port: number
  /**
   * <p>ES用户名</p>
   */
  Username: string
  /**
   * <p>ES密码</p>
   */
  Password: string
  /**
   * <p>ES推理模型Id</p>
   */
  ModelId: string
  /**
   * <p>ES 配置ID</p>
   */
  ESConfigId?: string
  /**
   * <p>ES 配置名称</p>
   */
  ESConfigName?: string
}

/**
 * AddCloudNativeAPIGatewayConsumerInGroup请求参数结构体
 */
export interface AddCloudNativeAPIGatewayConsumerInGroupRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * <p>消费者组 ID（以 cg- 开头）。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>消费者 ID 列表，长度 1-10。</p>
   */
  ConsumerIds: Array<string>
}

/**
 * CreateCloudNativeAPIGatewayConsumer返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayConsumerResponse {
  /**
   * <p>创建结果。包含成功标识与新建资源 ID。</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询自定义安全护栏策略列表结果
 */
export interface DescribeAIGWCustomGuardrailPolicyListResult {
  /**
   * <p>符合条件的策略总数</p>
   */
  TotalCount?: number
  /**
   * <p>策略列表</p>
   */
  DataList?: Array<CustomGuardrailPolicy>
}

/**
 * 模型服务模型名称路由策略
 */
export interface CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy {
  /**
   * <p>模型服务id</p>
   */
  ModelServiceId: string
  /**
   * <p>匹配模型服务</p>
   */
  MatchModelName: string
  /**
   * <p>重写模型</p>
   */
  RewriteModelName?: string
  /**
   * <p>当前模型名称匹配路由条目中 ModelServiceId 对应的标准模型名称；为空表示未配置。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPI返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelAPIResponse {
  /**
   * <p>是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生网关证书
 */
export interface KongCertificate {
  /**
   * 证书预览信息
   */
  Cert?: KongCertificatesPreview
}

/**
 * DeleteCloudNativeAPIGateway请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 是否删除实例关联的 CLS 日志主题。
   */
  DeleteClsTopic?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayCertificateDetails返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCertificateDetailsResponse {
  /**
   * 证书详情
   */
  Result?: KongCertificate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Token用量统计结果
 */
export interface AIGWLLMTokenUsageListResult {
  /**
   * <p>网关版本不低于 3.9.8 且 Dimension=ConsumerGroup 时，未指定节点筛选则列出 Kong CP 当前目录的全部真实节点，包含同步、自定义、禁用及保留中的软删节点，排除合成展示节点。按当前名称、节点 UUID 升序，先分页节点再查询历史指标；无调用节点仍返回，Token 与请求数补零。节点指标包含历史下属，同一请求可计入多个组行，不能逐行相加作为网关总量。</p>
   */
  DataList?: Array<AIGWLLMTokenUsageItem>
  /**
   * <p>筛选后的结果总数。新版 ConsumerGroup 查询为候选节点总数，包含无调用节点，不受 Limit / Offset 影响。</p>
   */
  TotalCount?: number
  /**
   * <p>组织归属是否不完整。网关版本不低于 3.9.8，使用 ConsumerGroup 维度或 ConsumerGroupId / ConsumerGroupName 筛选时返回，其余请求省略。true 表示时间及业务筛选范围内存在组归属未知的日志；检查不受组筛选条件遮蔽，空结果也执行检查。组范围统计仅计入可归因日志。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OrgAttributionIncomplete?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolsFromFile返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse {
  /**
   * <p>解析结果</p>
   */
  Result?: CNAPIGwParseMCPToolsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通过OpenAPI文件导入MCP tools的预览内容
 */
export interface CNAPIGwMCPToolPreview {
  /**
   * <p>MCP Tool入参的ContentType</p><p>枚举值：</p><ul><li>application/json： json格式</li><li>application/x-www-form-urlencoded： 表单格式</li></ul>
   */
  ContentType?: string
  /**
   * <p>MCP Tool的描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>MCP Tool的参数</p>
   */
  InputParams?: Array<CNAPIGwMCPToolParam>
  /**
   * <p>MCP Tool的请求方法</p>
   */
  Method?: string
  /**
   * <p>MCP Tool名字</p>
   */
  Name?: string
  /**
   * <p>MCP Tool的请求路径</p>
   */
  Path?: string
  /**
   * <p>MCP Tool的状态</p><p>枚举值：</p><ul><li>Valid： 可导入</li><li>Invalid： 不可导入</li></ul>
   */
  Status?: string
  /**
   * <p>不可导入的原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusMessage?: string
  /**
   * <p>虚拟MCP Server的tools的完整url路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpstreamUrl?: string
}

/**
 * AI网关查询模型单价列表响应结果
 */
export interface AIGWLLMModelPriceListResult {
  /**
   * <p>模型单价配置列表</p>
   */
  DataList?: Array<AIGWLLMModelPrice>
  /**
   * <p>当前筛选条件下分页前的供应商列表，按供应商类型升序。</p>
   */
  ProviderList?: Array<AIGWLLMModelPriceProvider>
  /**
   * <p>记录总数</p>
   */
  TotalCount?: number
}

/**
 * ModifyCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheList请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayLLMCacheListRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>分页偏移量</p>
   */
  Offset?: number
  /**
   * <p>分页大小</p>
   */
  Limit?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolGroup请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolGroupRequest {
  /**
   * <p>网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP Tool分组ID</p>
   */
  GroupId: string
}

/**
 * DescribeCloudNativeAPIGatewayAIQuota请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIQuotaRequest {
  /**
   * <p>网关实例Id</p>
   */
  GatewayId: string
  /**
   * <p>配额 id</p>
   */
  Id: string
}

/**
 * DescribeCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>密钥id</p>
   */
  SecretKeyId: string
  /**
   * <p>可选 Boolean，默认 false。仅传 true 且返回记录 ResourceType=Consumer 时，额外返回 CredentialGenerateType、CreationSource、BatchId；省略或 false 时不返回这三个字段，原字段和返回结构保持不变。此参数只控制展示字段，不控制 Filters 是否生效。</p>
   */
  IncludeCreationInfo?: boolean
}

/**
 * AI 网关 HTTP 转 MCP 请求阶段参数改写配置
 */
export interface AIGWMCPServerRequestRewriteConfig {
  /**
   * <p>头部重写规则</p>
   */
  Headers?: Array<AIGWMCPServerParamRewriteRule>
}

/**
 * RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup返回参数结构体
 */
export interface RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolStatus返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPToolStatusResponse {
  /**
   * <p>创建结果</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 局部更新配置。只更新显式提供字段；未传字段保留。条件必填按合并后的完整策略校验，不会要求每次重传全部配置。
 */
export interface CustomGuardrailBehaviorConfigPatch {
  /**
   * <p>检测方向支持 input、output 和 both。</p>
   */
  Direction?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填，observe 只观察记录，block 执行命中阻断或符合条件的输出替换。不再自动补默认值。审核异常另由 FailureMode 处理。</p>
   */
  HandleAction?: string
  /**
   * <p>局部更新：省略本字段保留原值；显式填写须满足枚举及条件必填约束。必填整数，50～5000 毫秒，0 无效且不再代表默认值。控制台初始显示 500，但 API 调用方仍须传入。这是每次审核 HTTP 调用的超时，不是整个模型生成或 SSE 连接时长。</p>
   */
  TimeoutMs?: number
  /**
   * <p>审核服务和审核中转出错时均按本策略处理，open 放行，closed 拦截。</p>
   */
  FailureMode?: string
}

/**
 * ModifyCloudNativeAPIGatewayMCPRouteStatus请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayMCPRouteStatusRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>路由ID</p>
   */
  RouteId: string
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>启用/禁用状态</p><p>枚举值：</p><ul><li>Enabled： 启用</li><li>Disabled： 禁用</li></ul>
   */
  Status: string
}

/**
 * 云原生网关模型LLM配额限制信息
 */
export interface AIGWLLMQuotaLimit {
  /**
   * <p>该模型服务每分钟请求数上限，0 表示该维度不限</p>
   */
  RPMLimit?: number
  /**
   * <p>该模型服务每分钟 Token 数上限，0 表示该维度不限</p>
   */
  TPMLimit?: number
  /**
   * <p>并发数限流</p>
   */
  ConcurrentCountLimit?: number
}

/**
 * AI 网关自定义脱敏规则
 */
export interface AIGWCustomDesensitizeRule {
  /**
   * <p>规则名称，同一配置内唯一，最长 64</p>
   */
  Name: string
  /**
   * <p>RE2 兼容的正则表达式</p>
   */
  Pattern: string
  /**
   * <p>日志场景为掩码格式，转发场景为占位符；最长 64</p>
   */
  MaskFormat: string
  /**
   * <p>单条自定义规则是否启用</p>
   */
  Enabled: boolean
}

/**
 * 创建自定义安全护栏策略结果
 */
export interface CreateAIGWCustomGuardrailPolicyResult {
  /**
   * <p>本次配置同步是否全部成功。即使云 API 未返回 Response.Error，仍须检查此值、SyncStatus 和 FailedResources。</p>
   */
  Success?: boolean
  /**
   * <p>新建策略 ID</p>
   */
  PolicyId?: string
  /**
   * <p>本次同步成功的业务资源引用；Modify 返回的不是严格的新增差集。</p>
   */
  AddedResources?: Array<CustomGuardrailResourceRef>
  /**
   * <p>失败资源及原因；非空表示配置同步仍需处理，不要因 HTTP 200 判定全部成功。</p>
   */
  FailedResources?: Array<CustomGuardrailSyncFailure>
  /**
   * <p>同步状态：pending 待同步，synced 已完成本次配置同步，partial 部分失败，failed 失败。需结合 FailedResources/SyncError；synced 不等于已完成所有数据面实例的业务端到端验证。</p>
   */
  SyncStatus?: string
}

/**
 * AI 网关 AUTO 智能路由配置
 */
export interface AIGWAutoRouteConfig {
  /**
   * <p>默认模型服务 ID，属于该实例。意图未命中、低于置信度阈值或识别失败时转发到这里。</p>
   */
  DefaultModelServiceId: string
  /**
   * <p>运行时意图识别使用的模型服务 ID，须属于当前网关。</p>
   */
  IntentModelServiceId: string
  /**
   * <p>至少 2 条，意图不能重复，目标至少覆盖 2 个不同的模型服务。规则条数上限按网关实例的 AutoRouteRuleCount 配额校验。</p>
   */
  Rules: Array<AIGWAutoRouteRule>
  /**
   * <p>创建和修改必填，0～1。</p>
   */
  ConfidenceThreshold: number
  /**
   * <p>默认模型服务名称。仅查询返回，保存时忽略。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultModelServiceName?: string
  /**
   * <p>意图识别模型服务名称。仅查询返回，保存时忽略。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntentModelServiceName?: string
  /**
   * <p>是否开启智能压缩，缺省 false。开启后平台按内置配置压缩工具结果内容，按内容形态自动选择压缩器，CCR 可找回原文；要求实例具备上下文压缩资格，不满足时返回 OperationDenied.OperationDenied。修改模型 API 时按完整替换，不传等同关闭；路由策略改为非 AUTO 时自动关闭。查询返回当前开关，生效进度见 CompressionStatus。</p>
   */
  CompressionEnabled?: boolean
  /**
   * <p>智能压缩状态，只读，仅查询返回，提交时忽略。取值：Disabled 未开启；Enabling 开启中（资源准备与配置下发进行中）；Enabled 已生效；Disabling 关闭中；Failed 失败（原因见 CompressionError）。</p>
   */
  CompressionStatus?: string
  /**
   * <p>智能压缩失败原因，只读，仅查询返回，提交时忽略。CompressionStatus 为 Failed 时为脱敏后的失败原因，最长 256 字符；其他状态为空字符串。</p>
   */
  CompressionError?: string
}

/**
 * CreateCloudNativeAPIGatewayAIServiceSource请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayAIServiceSourceRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>来源类型</p><p>枚举值：</p><ul><li>MCPRegistry： mcp 注册中心</li><li>Database： 数据库</li></ul>
   */
  SourceType: string
  /**
   * <p>服务来源名字</p>
   */
  SourceName?: string
  /**
   * <p>来源产品：- TSFNacos：TSF Nacos</p>
   */
  SourceProduct?: string
  /**
   * <p>来源详情</p>
   */
  SourceInfo?: CNAPIGwAIServiceSourceInfo
  /**
   * <p>描述</p>
   */
  Description?: string
}

/**
 * 删除自定义安全护栏策略结果
 */
export interface DeleteAIGWCustomGuardrailPolicyResult {
  /**
   * <p>是否完成插件投影清理并删除策略。false 时策略保留供重试，应检查 FailedResources。</p>
   */
  Success?: boolean
  /**
   * <p>投影清理失败的业务资源</p>
   */
  FailedResources?: Array<CustomGuardrailSyncFailure>
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelPrice返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayLLMModelPriceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindCloudNativeAPIGatewaySecretKey请求参数结构体
 */
export interface UnbindCloudNativeAPIGatewaySecretKeyRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 资源类型
   */
  ResourceType: string
  /**
   * 资源ID，当前最多支持一个
   */
  ResourceIds: Array<string>
  /**
   * 密钥id
   */
  SecretKeyId: string
}

/**
 * 单个时间窗规则
 */
export interface AIGWTimeWindowRule {
  /**
   * <p>时间窗规则名称。</p>
   */
  Name?: string
  /**
   * <p>时间窗规则优先级，未指定时按 100 处理。</p>
   */
  Priority?: number
  /**
   * <p>生效星期列表，1 表示周一，7 表示周日。</p>
   */
  Weekdays?: Array<number | bigint>
  /**
   * <p>规则开始时间，格式 HH:mm。</p>
   */
  StartTime?: string
  /**
   * <p>规则结束时间，格式 HH:mm。</p>
   */
  EndTime?: string
  /**
   * <p>只读；按网关时区计算当前是否命中规则，请求传入时忽略。</p>
   */
  CurrentHit?: boolean
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPToolListResponse {
  /**
   * <p>tool 列表</p>
   */
  Result?: CNAPIGwMCPToolList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型访问组详情
 */
export interface AIGWMAGDetail {
  /**
   * <p>MAG 基础信息</p>
   */
  MagInfo?: AIGWMAGInfo
  /**
   * <p>引用该 MAG 的消费者组 ID 列表</p>
   */
  ReferencedByConsumerGroups?: Array<string>
}

/**
 * DeleteCloudNativeAPIGatewayConsumerGroup请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayConsumerGroupRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 消费者组ID<p>CustomOrganization 时必须为当前网关自定义部门 UUID，保留系统节点、子部门、成员与授权/MCP 依赖检查。Legacy 原 cg-* 及已有 UUID 兼容行为不变。成功响应不新增 Result。</p>
   */
  ConsumerGroupId: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
}

/**
 * 最高Token用量消费者
 */
export interface AIGWTopConsumersItem {
  /**
   * <p>消费者Id</p>
   */
  ConsumerId?: string
  /**
   * <p>消费者名称</p>
   */
  ConsumerName?: string
  /**
   * <p>该消费者花费的Token数</p>
   */
  TotalTokens?: number
}

/**
 * DescribeCloudNativeAPIGatewayMCPServer请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayMCPServerRequest {
  /**
   * <p>云原生API网关实例ID</p>
   */
  GatewayId: string
  /**
   * <p>MCP服务ID</p>
   */
  ServerId: string
}

/**
 * 查询自定义安全护栏可绑定资源结果
 */
export interface DescribeAIGWCustomGuardrailBindableResourcesResult {
  /**
   * <p>符合条件的资源总数</p>
   */
  TotalCount?: number
  /**
   * <p>可绑定资源列表</p>
   */
  DataList?: Array<CustomGuardrailBindableResource>
}

/**
 * DescribeCloudNativeAPIGatewayAIQuotaList返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayAIQuotaListResponse {
  /**
   * <p>配额列表</p>
   */
  Result?: AIGWQuotaList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyValue返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewaySecretKeyValueResponse {
  /**
   * 密钥值
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建云原生API网关响应结果。
 */
export interface CreateCloudNativeAPIGatewayResult {
  /**
   * 云原生API网关ID。
   */
  GatewayId?: string
  /**
   * 云原生网关状态。
   */
  Status?: string
  /**
   * 任务ID
   */
  TaskId?: string
}

/**
 * 自定义安全护栏审核响应判定配置
 */
export interface CustomGuardrailDecisionConfig {
  /**
   * <p>已保存的判定模式。新配置仅支持 field_mapping；存量策略可能返回 standard_v2，查询、删除或停用不要求迁移，修改判定配置或重新启用前必须迁移。</p>
   */
  ContractMode?: string
  /**
   * <p>必须显式填写 default 或 response。default 使用 BlockMessage；response 使用 FieldMapping.MessageFieldPath 读取提示，值缺失或不合法时回退默认文案。default 时 BlockMessage 必填，response 时 MessageFieldPath 必填。</p>
   */
  BlockMessageMode?: string
  /**
   * <p>本策略默认/兜底拦截提示，最长 512 个字符。未配置或为空时使用系统按请求语言选择的默认提示；不是替换后的业务响应 Body。</p>
   */
  BlockMessage?: string
  /**
   * <p>是否允许输出内容替换，省略为 false。开启且配置 RewriteFieldPath 后，输出审核响应只要存在该字段就优先 replace，不要求 HitFieldPath/HitValue 命中，也不要求引擎 decision=replace；替换字段不存在才按命中规则处理。输入永不替换；observe 只记录、不阻断或替换。非法替换正文是审核异常。流式仅替换当前未发送批次，不可撤回已发送内容。</p>
   */
  RewriteEnabled?: boolean
  /**
   * <p>自定义模式必填的响应字段映射。HitFieldPath 和 HitValue 必填。输出启用替换且替换字段存在时优先 replace；否则要求命中字段存在且为有效同类型标量，值相等时 block，不相等时 allow。缺失或非法命中字段属于无效审核响应，不能等同于安全放行。</p>
   */
  FieldMapping?: CustomGuardrailFieldMapping
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPI返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayLLMModelAPIResponse {
  /**
   * <p>是否成功。</p>
   */
  Result?: boolean
  /**
   * <p>模型 API ID，全局唯一标识。</p>
   */
  ModelAPIId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP Server详情
 */
export interface AIGWMCPServer {
  /**
   * <p>MCP Server ID</p>
   */
  ServerId: string
  /**
   * <p>MCP Server名称</p>
   */
  Name: string
  /**
   * <p>MCP Server类型，取值：MCP/Rest2MCP</p>
   */
  ServerType: string
  /**
   * <p>协议类型，取值: StreamableHttp</p>
   */
  Transport: string
  /**
   * <p>后端类型</p><p>枚举值：</p><ul><li>MCPRegistry： mcp 注册中心</li><li>Registry： 普通注册中心</li><li>HostIP： 域名或ip</li><li>VirtualMCPServer： 虚拟MCPServer</li><li>DNS： 私有域名</li><li>Kubernetes： Kubernetes服务</li></ul>
   */
  UpstreamType: string
  /**
   * <p>展示名字</p>
   */
  DisplayName?: string
  /**
   * <p>MCP提供给客户端的Endpoint</p>
   */
  MCPEndpoint?: string
  /**
   * <p>注册中心来源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpstreamInfo?: AIGWMCPUpstreamInfoDetail
  /**
   * <p>会话配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionConfig?: AIGWMCPSessionConfig
  /**
   * <p>超时时间，单位ms</p>
   */
  Timeout?: number
  /**
   * <p>失败重试次数</p>
   */
  RetryCount?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>运行状态</p><p>枚举值：</p><ul><li>Online： 在线</li><li>Offline： 离线</li><li>Error： 错误</li></ul>
   */
  Status?: string
  /**
   * <p>是否启用健康检查</p>
   */
  EnableHealthCheck?: boolean
  /**
   * <p>健康检查配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HealthCheck?: AIGWHealthCheckSetting
  /**
   * <p>Tool分组内工具数量限制</p>
   */
  ToolCountLimit?: number
  /**
   * <p>Tool分组内工具命名冲突策略</p><p>枚举值：</p><ul><li>AutoPrefix： 自动前缀</li><li>Reject： 拒绝</li></ul>
   */
  ConflictStrategy?: string
  /**
   * <p>MCP 市场发布状态</p><p>枚举值：</p><ul><li>None： 未发布</li><li>Published： 已发布</li></ul>
   */
  MarketStatus?: string
  /**
   * <p>是否开启保留原Host功能</p>
   */
  PreserveHost?: boolean
  /**
   * <p>日志采集配置</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>服务级参数重写规则</p>
   */
  ParamRewriteConfig?: AIGWMCPServerParamRewriteConfig
  /**
   * <p>网关验签配置</p>
   */
  GatewayVerifyConfig?: AIGWGatewayVerifyConfig
  /**
   * <p>Rest2MCP类型的服务，响应格式</p><p>枚举值：</p><ul><li>application/json： json格式</li><li>text/event-stream： 流式传输</li></ul>
   */
  ResponseContentType?: string
  /**
   * <p>数据库映射配置</p>
   */
  MappingConfig?: AIGWDBMappingConfig
}

/**
 * DeleteAIGWCustomGuardrailPolicy请求参数结构体
 */
export interface DeleteAIGWCustomGuardrailPolicyRequest {
  /**
   * <p>网关实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>策略 ID</p>
   */
  PolicyId: string
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelAPI请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayLLMModelAPIRequest {
  /**
   * <p>网关 id。</p>
   */
  GatewayId: string
  /**
   * <p>模型 API ID，全局唯一标识。</p>
   */
  ModelAPIId: string
  /**
   * <p>模型 API 名称，最长 60 字符。</p>
   */
  Name?: string
  /**
   * <p>统一前缀路径（可选）。例如 /v1/openai。</p>
   */
  BasePath?: string
  /**
   * <p>模型 API 描述。最长 200 字符。</p>
   */
  Description?: string
  /**
   * <p>关联的模型服务 ID 列表，长度 1-10。修改模型服务路由时，须同时传入非空的 ListModelServiceId 和 ModelServiceRoute，两个字段也可同时省略。</p>
   */
  ListModelServiceId?: Array<string>
  /**
   * <p>多模型服务路由策略。AUTO 智能压缩通过 AutoRouteConfig.CompressionEnabled 控制；修改路由为整体替换，不传此开关视为关闭智能压缩。修改模型服务路由时，须同时传入 ModelServiceRoute 和非空的 ListModelServiceId，两个字段也可同时省略。</p>
   */
  ModelServiceRoute?: CloudNativeAPIGatewayLLMModelServiceRoute
  /**
   * <p>Header 路由匹配规则。当前仅支持 Operator=exact。</p>
   */
  MatchHeaders?: Array<AIGWKVMatch>
  /**
   * <p>按请求体顶层 model 字段匹配模型 API 的全量最终态配置。要保留现值必须提交完整对象；省略或 null 表示清空。</p>
   */
  ModelNameRoute?: AIGWModelNameRoute
  /**
   * <p>是否启用跨服务 Fallback。</p>
   */
  EnableCrossServiceFallback?: boolean
  /**
   * <p>跨服务 Fallback 配置。EnableCrossServiceFallback=true 时必填。</p>
   */
  CrossServiceFallbackConfig?: AIGWCrossServiceFallbackConfig
  /**
   * <p>标签过滤策略。需要网关版本 ≥ 3.9.4。</p>
   */
  TagFilter?: AIGWTagFilter
  /**
   * <p>日志输出配置。需要网关版本 ≥ 3.9.4。</p>
   */
  LogConfig?: AIGWLogConfig
  /**
   * <p>AI 网关Rerank场景最大文档数限制配置</p>
   */
  MaxDocumentsConfig?: AIGWRerankMaxDocumentsConfig
  /**
   * 敏感信息路由配置。PolicyIds 可选择已启用且生效范围覆盖本模型 API 的内容安全策略，最多 10 个，不得重复。
   */
  SensitiveWordRoute?: AIGWSensitiveWordRoute
  /**
   * <p>请求优先级配置</p>
   */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig
  /**
   * <p>单模型 API 的顶层标准模型名称。不传保留原值，传空字符串清空，传非空字符串设置新值；仅单模型场景可设置。已配置顶层标准模型名时，需先清空该字段再切换多模型路由。仅对应 TIONE 模型服务时可配置。非空值最长 256 字节，支持中文、英文、数字、下划线和短横线，须以中文、英文或数字开头。同一网关内不同模型 API 不得使用相同的标准模型名称；同一模型 API 内同一模型服务在多处配置时须保持一致。</p>
   */
  StandardModelName?: string
}

/**
 * CAM类型密钥
 */
export interface AIGWCAMCredentialConfig {
  /**
   * <p>SecretId</p>
   */
  SecretId?: string
  /**
   * <p>SecretKey</p>
   */
  SecretKey?: string
}

/**
 * CreateCloudNativeAPIGatewaySecretKey返回参数结构体
 */
export interface CreateCloudNativeAPIGatewaySecretKeyResponse {
  /**
   * <p>创建结果。包含成功标识与新建资源 ID。</p>
   */
  Result?: CNAPIGwCreateCommonResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
