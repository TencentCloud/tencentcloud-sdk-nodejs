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
 * 灰度命中规则
 */
export interface BetaLabel {
  /**
   * <p>键</p>
   */
  Key?: string
  /**
   * <p>值</p>
   */
  Value?: BetaLabelMatchString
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
 * DeleteWafDomains请求参数结构体
 */
export interface DeleteWafDomainsRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * WAF 防护域名列表
   */
  Domains: Array<string>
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
 * DescribeCloudNativeAPIGatewayNodes请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayNodesRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 实例分组id
   */
  GroupId?: string
  /**
   * 翻页获取多少个
   */
  Limit?: number
  /**
   * 翻页从第几个开始获取
   */
  Offset?: number
}

/**
 * 服务别名结构信息
 */
export interface GovernanceAlias {
  /**
   * 服务别名
   */
  Alias?: string
  /**
   * 服务别名命名空间
   */
  AliasNamespace?: string
  /**
   * 服务别名指向的服务名
   */
  Service?: string
  /**
   * 服务别名指向的服务命名空间
   */
  Namespace?: string
  /**
   * 服务别名的描述信息
   */
  Comment?: string
  /**
   * 服务别名创建时间
   */
  CreateTime?: string
  /**
   * 服务别名修改时间
   */
  ModifyTime?: string
  /**
   * 服务别名ID
   */
  Id?: string
  /**
   * 该服务别名是否可以编辑
   */
  Editable?: boolean
  /**
   * 元数据信息
   */
  Metadatas?: Array<Metadata>
}

/**
 * DescribeCloudNativeAPIGatewayUpstream请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayUpstreamRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名字
   */
  ServiceName: string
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
 * 元数据信息
 */
export interface Metadata {
  /**
   * 元数据键名。
   */
  Key: string
  /**
   * 元数据键值。不填则默认为空字符串。
   */
  Value?: string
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
 * Zookeeper副本信息
 */
export interface ZookeeperReplica {
  /**
   * 名称
   */
  Name?: string
  /**
   * 角色
   */
  Role?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 子网ID
   */
  SubnetId?: string
  /**
   * 可用区ID
   */
  Zone?: string
  /**
   * 可用区ID
   */
  ZoneId?: string
  /**
   * 别名
   */
  AliasName?: string
  /**
   * VPC ID
   */
  VpcId?: string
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
 * CreateNativeGatewayServerGroup请求参数结构体
 */
export interface CreateNativeGatewayServerGroupRequest {
  /**
   * 网关实例id。
只支持后付费实例
   */
  GatewayId: string
  /**
   * 网关分组名
   */
  Name: string
  /**
   * 节点配置
   */
  NodeConfig: CloudNativeAPIGatewayNodeConfig
  /**
   * 子网id
   */
  SubnetId: string
  /**
   * 描述信息
   */
  Description?: string
  /**
   * 公网带宽信息
   */
  InternetMaxBandwidthOut?: number
  /**
   * 公网配置。
   */
  InternetConfig?: InternetConfig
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
 * DeleteGovernanceLaneGroups返回参数结构体
 */
export interface DeleteGovernanceLaneGroupsResponse {
  /**
   * 是否创建成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * CloseWafProtection请求参数结构体
 */
export interface CloseWafProtectionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   *  防护资源的类型。
- Global  实例
- Service  服务
- Route  路由
- Object  对象
   */
  Type: string
  /**
   * 当资源类型 Type 是 Service 或 Route 的时候，传入的服务或路由的列表
   */
  List?: Array<string>
}

/**
 * DescribeWafProtection请求参数结构体
 */
export interface DescribeWafProtectionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   *  防护资源的类型。
- Global  实例
- Service  服务
- Route  路由
- Object  对象
   * @deprecated
   */
  Type?: string
  /**
   * 防护资源类型列表，支持查询多个类型（Global、Service、Route、Object）。为空时，默认查询Global类型。
   */
  TypeList?: Array<string>
}

/**
 * DescribeCloudNativeAPIGatewayNodes返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayNodesResponse {
  /**
   * 获取云原生网关节点列表结果。
   */
  Result: DescribeCloudNativeAPIGatewayNodesResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * <p>连接超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p><p>默认值：10000</p>
   */
  ConnectTimeout?: number
  /**
   * <p>写入超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p><p>默认值：60000</p>
   */
  WriteTimeout?: number
  /**
   * <p>读取超时时间</p><p>取值范围：[1, 3600000]</p><p>单位：毫秒</p><p>默认值：60000</p>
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
   * <p>模型改写规则</p>
   */
  ModelRewriteRules?: Array<AIGWModelRewriteRule>
  /**
   * <p>来源 id</p>
   */
  SourceId?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>服务名字</p>
   */
  ServiceName?: string
  /**
   * <p>协议</p>
   */
  Protocol?: string
  /**
   * <p>扩展参数</p>
   */
  ExtParams?: Array<KeyValue>
  /**
   * <p>密钥轮转开关</p>
   */
  KeyRotationEnabled?: boolean
  /**
   * <p>密钥轮转天数</p>
   */
  KeyRotationPeriodDays?: number
  /**
   * <p>外部服务来源ID</p>
   */
  ExternalInstanceId?: string
  /**
   * <p>自定义供应商名称</p><p>仅当Provider值为&quot;custom&quot;时允许填写</p>
   */
  CustomProviderName?: string
  /**
   * <p>负载均衡配置</p>
   */
  LoadBalanceConfig?: AIGWLoadBalanceConfig
  /**
   * <p>内容长度限制配置</p>
   */
  LengthLimitConfig?: AIGWLengthLimitConfig
  /**
   * <p>智能负载均衡配置</p>
   */
  SmartBalance?: AIGWSmartBalanceConfig
  /**
   * <p>模型自定义供应商 ID</p>
   */
  CustomProviderId?: string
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
 * 网络访问策略
 */
export interface NetworkAccessControl {
  /**
   * 访问模式：Whitelist|Blacklist
   */
  Mode: string
  /**
   * 白名单列表
   */
  CidrWhiteList?: Array<string>
  /**
   * 黑名单列表
   */
  CidrBlackList?: Array<string>
  /**
   * 访问策略来源：GlobalConfig / Custom。Describe 回填；Modify 入参不传默认 Custom。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessControlSource?: string
  /**
   * 全局配置ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  GlobalConfigId?: string
  /**
   * 引用配置名（Describe 回填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigName?: string
  /**
   * 引用配置的 Type（Describe 回填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigType?: string
  /**
   * 同步状态：pushing / synced / failed（Describe 回填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyncStatus?: string
  /**
   * 同步失败原因（Describe 回填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyncMessage?: string
}

/**
 * 查询客户端公网信息
 */
export interface DescribePublicNetworkResult {
  /**
   * 网关实例ID
   */
  GatewayId?: string
  /**
   * 网关分组ID
   */
  GroupId?: string
  /**
   * 客户端公网信息
   */
  PublicNetwork?: CloudNativeAPIGatewayConfig
}

/**
 * DescribeGovernanceLaneGroups返回参数结构体
 */
export interface DescribeGovernanceLaneGroupsResponse {
  /**
   * 总数
   */
  Total?: number
  /**
   * 泳道规则列表
   */
  LaneGroups?: Array<GovernanceLaneGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 网关数据来源单个描述
 */
export interface NativeGatewayServiceSourceItem {
  /**
   * 网关实例ID
   */
  GatewayID: string
  /**
   * 服务来源ID
   */
  SourceID: string
  /**
   * 服务来源名称
   */
  SourceName: string
  /**
   * 服务来源类型
   */
  SourceType: string
  /**
   * 服务来源额外信息
   */
  SourceInfo: SourceInfo
  /**
   * 创建时间
   */
  CreateTime: string
  /**
   * 修改时间
   */
  ModifyTime: string
}

/**
 * CreateNativeGatewayServiceSource返回参数结构体
 */
export interface CreateNativeGatewayServiceSourceResponse {
  /**
   * 创建是否成功
   */
  Result?: boolean
  /**
   * 服务来源ID
   */
  SourceID?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudNativeAPIGatewayService请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayServiceRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名称
   */
  Name: string
  /**
   * 请求协议：
- https
- http
- tcp
- udp
   */
  Protocol: string
  /**
   * 超时时间，单位ms
   */
  Timeout: number
  /**
   * 重试次数
   */
  Retries: number
  /**
   * 服务类型: 
- Kubernetes 
- Registry
- IPList
- HostIP
- Scf	
   */
  UpstreamType: string
  /**
   * 服务配置信息
   */
  UpstreamInfo: KongUpstreamInfo
  /**
   * 请求路径
   */
  Path?: string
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
 * ModifyConsoleNetwork请求参数结构体
 */
export interface ModifyConsoleNetworkRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 网络类型：
- Open 公网
- Internal 内网（暂不支持）
   */
  NetworkType: string
  /**
   * 开启Konga网络，不填时默认为Open
- Open，开启
- Close，关闭
   */
  Operate?: string
  /**
   * 访问控制策略
   */
  AccessControl?: NetworkAccessControl
}

/**
 * 公网地址信息
 */
export interface PublicAddressConfig {
  /**
   * 公网 ip
   */
  Vip?: string
  /**
   * 公网最大带宽
   */
  InternetMaxBandwidthOut?: number
  /**
   * 公网所属分组 id
   */
  GroupId?: string
  /**
   * 公网所属分组名
   */
  GroupName?: string
  /**
   * 公网负载均衡 id
   */
  NetworkId?: string
  /**
   * 公网负载均衡描述
   */
  Description?: string
}

/**
 * 微服务注册引擎实例
 */
export interface SREInstance {
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>版本号</p>
   */
  Edition?: string
  /**
   * <p>状态, 枚举值:creating/create_fail/running/updating/update_fail/restarting/restart_fail/destroying/destroy_fail</p>
   */
  Status?: string
  /**
   * <p>规格ID</p>
   */
  SpecId?: string
  /**
   * <p>副本数</p>
   */
  Replica?: number
  /**
   * <p>类型</p>
   */
  Type?: string
  /**
   * <p>Vpc iD</p>
   */
  VpcId?: string
  /**
   * <p>子网ID</p>
   */
  SubnetIds?: Array<string>
  /**
   * <p>是否开启持久化存储</p>
   */
  EnableStorage?: boolean
  /**
   * <p>数据存储方式</p>
   */
  StorageType?: string
  /**
   * <p>云硬盘容量</p>
   */
  StorageCapacity?: number
  /**
   * <p>计费方式</p>
   */
  Paymode?: string
  /**
   * <p>EKS集群的ID</p>
   */
  EKSClusterID?: string
  /**
   * <p>集群创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>环境配置信息列表</p>
   */
  EnvInfos?: Array<EnvInfo>
  /**
   * <p>引擎所在的区域</p>
   */
  EngineRegion?: string
  /**
   * <p>注册引擎是否开启公网</p>
   */
  EnableInternet?: boolean
  /**
   * <p>私有网络列表信息</p>
   */
  VpcInfos?: Array<VpcInfo>
  /**
   * <p>服务治理相关信息列表</p>
   */
  ServiceGovernanceInfos?: Array<ServiceGovernanceInfo>
  /**
   * <p>实例的标签信息</p>
   */
  Tags?: Array<KVPair>
  /**
   * <p>引擎实例是否开启控制台公网访问地址</p>
   */
  EnableConsoleInternet?: boolean
  /**
   * <p>引擎实例是否开启控制台内网访问地址</p>
   */
  EnableConsoleIntranet?: boolean
  /**
   * <p>引擎实例是否展示参数配置页面</p>
   */
  ConfigInfoVisible?: boolean
  /**
   * <p>引擎实例控制台默认密码</p>
   */
  ConsoleDefaultPwd?: string
  /**
   * <p>交易付费类型，0后付费/1预付费</p>
   */
  TradeType?: number
  /**
   * <p>自动续费标记：0表示默认状态(用户未设置，即初始状态)， 1表示自动续费，2表示明确不自动续费</p>
   */
  AutoRenewFlag?: number
  /**
   * <p>预付费到期时间</p>
   */
  CurDeadline?: string
  /**
   * <p>隔离开始时间</p>
   */
  IsolateTime?: string
  /**
   * <p>实例地域相关的描述信息</p>
   */
  RegionInfos?: Array<DescribeInstanceRegionInfo>
  /**
   * <p>所在EKS环境，分为common和yunti</p>
   */
  EKSType?: string
  /**
   * <p>引擎的产品版本</p>
   */
  FeatureVersion?: string
  /**
   * <p>引擎实例是否开启客户端内网访问地址</p>
   */
  EnableClientIntranet?: boolean
  /**
   * <p>存储额外配置选项</p>
   */
  StorageOption?: Array<StorageOption>
  /**
   * <p>Zookeeper的额外环境数据信息</p>
   */
  ZookeeperRegionInfo?: ZookeeperRegionInfo
  /**
   * <p>部署架构</p>
   */
  DeployMode?: string
  /**
   * <p>全局属性</p>
   */
  GlobalType?: string
  /**
   * <p>所属组类型</p>
   */
  GroupType?: string
  /**
   * <p>组id</p>
   */
  GroupId?: Array<string>
  /**
   * <p>是否为主地域</p>
   */
  IsMainRegion?: boolean
  /**
   * <p>是否禁止变更</p>
   */
  MutationEnabled?: boolean
  /**
   * <p>禁止限流</p>
   */
  MaxCapacityLimitEnabled?: boolean
  /**
   * <p>维护窗口</p>
   */
  MaintenanceWindow?: Array<MaintenanceWindow>
  /**
   * <p>标签信息</p>
   */
  TagInfos?: Array<InstanceTagInfo>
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
 * DescribeCloudNativeAPIGatewayServices请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServicesRequest {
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
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>DESC： 降序</li><li>ASC： 升序</li></ul>
   */
  OrderType?: string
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
 * 服务实例组
 */
export interface GovernanceServiceDestination {
  /**
   * 命名空间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace: string
  /**
   * 服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  Service: string
  /**
   * 实例标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Labels?: Array<RoutingDestinationRuleLabel>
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
   * <p>资源类型</p><p>枚举值：</p><ul><li>ModelAPI： 模型API</li><li>MCPServer： MCP服务</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>消费者来源筛选：manual / sync（小写），与现有控制面校验一致。</p>
   */
  Origin?: string
  /**
   * <p>目录消费者状态筛选：active / disabled / soft_deleted（小写）。</p>
   */
  Status?: string
  /**
   * <p>仅查询指定同步源产生的消费者。</p>
   */
  SyncSourceId?: string
  /**
   * <p>仅查询不属于外部同步源的消费者；不能与 SyncSourceId 同时设置。</p>
   */
  WithoutSyncSource?: boolean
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
   * <p>服务及路由列表</p>
   */
  ServiceList?: Array<KongServiceRoute>
  /**
   * <p>总数</p>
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
 * CreateCloudNativeAPIGatewayCanaryRule返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayCanaryRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * <p>消费者密钥模型范围</p>
   */
  SecretKeyModelScopes?: Array<AIGWAuthModelScopeItem>
  /**
   * <p>模型API是否支持Playground调试</p>
   */
  PlaygroundAvailable?: boolean
  /**
   * <p>请求优先级配置</p>
   */
  PriorityScheduleConfig?: AIGWPriorityScheduleConfig
  /**
   * <p>消费者模型范围</p>
   */
  ConsumerDirectModelScopes?: Array<AIGWAuthModelScopeItem>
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
 * zk的系统参数描述
 */
export interface ZooKeeperConfigInfo {
  /**
   * 参数名称
   */
  ConfigName?: string
  /**
   * 当前运行参数值
   */
  CurrentValue?: string
  /**
   * 配置的类型说明	
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigType?: string
  /**
   * 配置类型的限制描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigTypeLimit?: string
  /**
   * 默认运行参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue?: string
  /**
   * 参数描述说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  Desc?: string
  /**
   * true表示只读，不支持修改
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReadOnly?: boolean
  /**
   * 对应的分组:zoo、sasl、env
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * 依赖的配置项，需要同时满足
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyConfigs?: string
  /**
   * 分组中文显示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupNameDesc?: string
}

/**
 * DeleteGovernanceNamespaces返回参数结构体
 */
export interface DeleteGovernanceNamespacesResponse {
  /**
   * 删除是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签
 */
export interface Label {
  /**
   * 标签键名称
   */
  Key?: string
  /**
   * 标签值
   */
  Value?: string
}

/**
 * DescribeCloudNativeAPIGatewayRoutes返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayRoutesResponse {
  /**
   * <p>云原生网关路由列表。</p>
   */
  Result?: KongServiceRouteList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWafProtection返回参数结构体
 */
export interface DescribeWafProtectionResponse {
  /**
   * 保护状态
   */
  Result?: DescribeWafProtectionResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeZookeeperReplicas请求参数结构体
 */
export interface DescribeZookeeperReplicasRequest {
  /**
   * 注册引擎实例ID
   */
  InstanceId: string
  /**
   * 副本列表Limit
   */
  Limit?: number
  /**
   * 副本列表Offset
   */
  Offset?: number
}

/**
 * ModifyCloudNativeAPIGatewayCanaryRule返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayCanaryRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAutoScalerResourceStrategies返回参数结构体
 */
export interface DescribeAutoScalerResourceStrategiesResponse {
  /**
   * 获取云原生API网关实例弹性伸缩策略列表响应结果。
   */
  Result?: ListCloudNativeAPIGatewayStrategyResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 北极星日志主题信息
 */
export interface PolarisCLSTopicInfo {
  /**
   * 日志集ID
   */
  LogSetId?: string
  /**
   * 日志集名称
   */
  LogSetName?: string
  /**
   * 日志主题ID
   */
  TopicId?: string
  /**
   * 日志主题名称
   */
  TopicName?: string
}

/**
 * DeleteCloudNativeAPIGatewayRoute返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteCloudNativeAPIGatewayServiceRateLimit请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayServiceRateLimitRequest {
  /**
   * 网关Id
   */
  GatewayId: string
  /**
   * 服务名称，或服务ID
   */
  Name: string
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
 * 灰度规则列表
 */
export interface CloudAPIGatewayCanaryRuleList {
  /**
   * 灰度规则
   */
  CanaryRuleList?: Array<CloudNativeAPIGatewayCanaryRule>
  /**
   * 总数
   */
  TotalCount?: number
}

/**
 * ModifyUpstreamNodeStatus请求参数结构体
 */
export interface ModifyUpstreamNodeStatusRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 服务名称
   */
  ServiceName: string
  /**
   * 访问IP地址或域名
   */
  Host: string
  /**
   * 访问端口
   */
  Port: number
  /**
   * HEALTHY或UNHEALTHY
   */
  Status: string
}

/**
 * 云原生网关Tse 限流插件配置
 */
export interface CloudNativeAPIGatewayRateLimitDetail {
  /**
   * 插件启用状态
   */
  Enabled?: boolean
  /**
   * qps阈值
   */
  QpsThresholds?: Array<QpsThreshold>
  /**
   * 需要进行流量控制的请求路径
   */
  Path?: string
  /**
   * 需要进行流量控制的请求头Key
   */
  Header?: string
  /**
   * 限流依据
ip service consumer credential path header
   */
  LimitBy?: string
  /**
   * 外部redis配置
   */
  ExternalRedis?: ExternalRedis
  /**
   * 全局配置中的redis配置
   */
  GlobalConfigId?: string
  /**
   * 计数器策略 
local 单机
redis  默认redis
external_redis 外部redis

   */
  Policy?: string
  /**
   * 响应配置，响应策略为text

   */
  RateLimitResponse?: RateLimitResponse
  /**
   * 请求转发地址
   */
  RateLimitResponseUrl?: string
  /**
   * 响应策略
url请求转发
text 响应配置
default 直接返回

   */
  ResponseType?: string
  /**
   * 是否隐藏限流客户端响应头
   */
  HideClientHeaders?: boolean
  /**
   * 排队时间
   */
  LineUpTime?: number
  /**
   * 是否开启请求排队
   */
  IsDelay?: boolean
  /**
   * 基础限流
注意：此字段可能返回 null，表示取不到有效值。
   */
  BasicLimitQpsThresholds?: Array<QpsThreshold>
  /**
   * 参数限流的规则
注意：此字段可能返回 null，表示取不到有效值。
   */
  LimitRules?: Array<LimitRule>
}

/**
 * DescribeConfigFileRelease请求参数结构体
 */
export interface DescribeConfigFileReleaseRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 命名空间名称
   */
  Namespace?: string
  /**
   * 配置分组名称
   */
  Group?: string
  /**
   * 配置文件名称
   */
  Name?: string
  /**
   * 配置文件发布名称
   */
  ReleaseName?: string
  /**
   * 配置文件发布Id
   */
  Id?: string
}

/**
 * DescribeCloudNativeAPIGatewayConfig请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConfigRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 分组id，不填时为默认分组
   */
  GroupId?: string
}

/**
 * Kong Upstream中的Target
 */
export interface KongTarget {
  /**
   * <p>Host</p>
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
 * 扩容策略
 */
export interface AutoScalerPolicy {
  /**
   * 类型，Pods
   */
  Type?: string
  /**
   * 数量
   */
  Value?: number
  /**
   * 扩容周期
   */
  PeriodSeconds?: number
}

/**
 * DescribeNacosServerInterfaces返回参数结构体
 */
export interface DescribeNacosServerInterfacesResponse {
  /**
   * 接口总个数
   */
  TotalCount?: number
  /**
   * 接口列表
   */
  Content?: Array<NacosServerInterface>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 环境具体信息
 */
export interface EnvInfo {
  /**
   * 环境名称
   */
  EnvName: string
  /**
   * 环境对应的网络信息
   */
  VpcInfos: Array<VpcInfo>
  /**
   * 云硬盘容量
   */
  StorageCapacity: number
  /**
   * 运行状态
   */
  Status?: string
  /**
   * Admin service 访问地址
   */
  AdminServiceIp?: string
  /**
   * Config service访问地址
   */
  ConfigServiceIp?: string
  /**
   * 是否开启config-server公网
   */
  EnableConfigInternet?: boolean
  /**
   * config-server公网访问地址
   */
  ConfigInternetServiceIp?: string
  /**
   * 规格ID
   */
  SpecId?: string
  /**
   * 环境的节点数
   */
  EnvReplica?: number
  /**
   * 环境运行的节点数
   */
  RunningCount?: number
  /**
   * 环境别名
   */
  AliasEnvName?: string
  /**
   * 环境描述
   */
  EnvDesc?: string
  /**
   * 客户端带宽
   */
  ClientBandWidth?: number
  /**
   * 客户端内网开关
   */
  EnableConfigIntranet?: boolean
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
 * 定时伸缩配置参数
 */
export interface CloudNativeAPIGatewayStrategyCronScalerConfigParam {
  /**
   * 定时伸缩周期
   */
  Period?: string
  /**
   * 定时伸缩开始时间
   */
  StartAt?: string
  /**
   * 定时伸缩目标节点数，不超过指标伸缩中定义的最大节点数
   */
  TargetReplicas?: number
  /**
   * 定时伸缩cron表达式，无需输入
   */
  Crontab?: string
}

/**
 * DeleteGovernanceInstances请求参数结构体
 */
export interface DeleteGovernanceInstancesRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 要删除的服务实例信息。
   */
  GovernanceInstances: Array<GovernanceInstanceUpdate>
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
 * 配置文件模板
 */
export interface ConfigFileTemplate {
  /**
   * <p>配置文件模板id</p>
   */
  Id?: number
  /**
   * <p>配置文件模板名称</p>
   */
  Name?: string
  /**
   * <p>配置文件模板内容</p>
   */
  Content?: string
  /**
   * <p>配置文件模板格式</p>
   */
  Format?: string
  /**
   * <p>配置文件模板注释</p>
   */
  Comment?: string
  /**
   * <p>配置文件模板创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>配置文件模板创建者</p>
   */
  CreateBy?: string
  /**
   * <p>配置文件模板修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>配置文件模板修改者</p>
   */
  ModifyBy?: string
}

/**
 * 网关实例策略
 */
export interface CloudNativeAPIGatewayStrategy {
  /**
   * 策略ID
   */
  StrategyId?: string
  /**
   * 策略名称
   */
  StrategyName?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  ModifyTime?: string
  /**
   * 策略描述
   */
  Description?: string
  /**
   * 弹性伸缩配置
   */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig
  /**
   * 网关实例ID
   */
  GatewayId?: string
  /**
   * 定时伸缩配置
   */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig
  /**
   * 最大节点数
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  MaxReplicas?: number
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
 * UpdateEngineInternetAccess返回参数结构体
 */
export interface UpdateEngineInternetAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayRouteRateLimit请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayRouteRateLimitRequest {
  /**
   * 网关Id
   */
  GatewayId: string
  /**
   * 路由Id，或路由名称。
不支持“未命名”
   */
  Id: string
}

/**
 * 指标伸缩行为
 */
export interface AutoScalerBehavior {
  /**
   * 扩容行为配置
   */
  ScaleUp?: AutoScalerRules
  /**
   * 缩容行为配置
   */
  ScaleDown?: AutoScalerRules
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
 * CreateCloudNativeAPIGatewayPublicNetwork返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayPublicNetworkResponse {
  /**
   * 返回结果
   */
  Result?: CreatePublicNetworkResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUpstreamHealthCheckConfig请求参数结构体
 */
export interface DescribeUpstreamHealthCheckConfigRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 网关服务名称
   */
  Name: string
}

/**
 * ModifyGovernanceServices请求参数结构体
 */
export interface ModifyGovernanceServicesRequest {
  /**
   * tse 实例 id。
   */
  InstanceId: string
  /**
   * 服务信息。
   */
  GovernanceServices: Array<GovernanceServiceInput>
}

/**
 * DescribeConfigFileReleases返回参数结构体
 */
export interface DescribeConfigFileReleasesResponse {
  /**
   * 总条数
   */
  TotalCount?: number
  /**
   * 发布列表
   */
  Releases?: Array<ConfigFileRelease>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGovernanceAliases返回参数结构体
 */
export interface DescribeGovernanceAliasesResponse {
  /**
   * 服务别名总数量。
   */
  TotalCount?: number
  /**
   * 服务别名列表。
   */
  Content?: Array<GovernanceAlias>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteCloudNativeAPIGatewayServiceRateLimit返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayServiceRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateGovernanceServices请求参数结构体
 */
export interface CreateGovernanceServicesRequest {
  /**
   * tse 实例 id。
   */
  InstanceId: string
  /**
   * 服务信息。
   */
  GovernanceServices: Array<GovernanceServiceInput>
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
 * 弹性伸缩配置指标
 */
export interface CloudNativeAPIGatewayStrategyAutoScalerConfigMetric {
  /**
   * 指标类型
- Resource
   */
  Type?: string
  /**
   * 指标资源名称
- cpu
- memory
   */
  ResourceName?: string
  /**
   * 指标目标类型，目前只支持百分比Utilization
   */
  TargetType?: string
  /**
   * 指标目标值
   */
  TargetValue?: number
}

/**
 * 云原生API网关节点信息。
 */
export interface CloudNativeAPIGatewayNode {
  /**
   * 云原生网关节点 id
   */
  NodeId?: string
  /**
   * 节点 ip
   */
  NodeIp?: string
  /**
   * Zone id
   */
  ZoneId?: string
  /**
   * Zone
   */
  Zone?: string
  /**
   * 分组ID
   */
  GroupId?: string
  /**
   * 分组名
   */
  GroupName?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 节点权重
   */
  Weight?: number
  /**
   * 是否默认权重
   */
  IsDefaultWeight?: boolean
  /**
   * 节点类型
   */
  NodeType?: string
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
 * ModifyNetworkAccessStrategy返回参数结构体
 */
export interface ModifyNetworkAccessStrategyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAutoScalerResourceStrategy请求参数结构体
 */
export interface ModifyAutoScalerResourceStrategyRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId: string
  /**
   * 策略名称
   */
  StrategyName?: string
  /**
   * 策略描述
   */
  Description?: string
  /**
   * 指标伸缩配置
   */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig
  /**
   * 定时伸缩配置
   * @deprecated
   */
  CronScalerConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig
  /**
   * 最大节点数
   * @deprecated
   */
  MaxReplicas?: number
  /**
   * 指标伸缩配置
   */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig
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
 * UnbindAutoScalerResourceStrategyFromGroups请求参数结构体
 */
export interface UnbindAutoScalerResourceStrategyFromGroupsRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId: string
  /**
   * 网关分组ID列表
   */
  GroupIds: Array<string>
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
 * DeleteCloudNativeAPIGatewayPublicNetwork请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayPublicNetworkRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 分组id，kong类型时必填
   */
  GroupId?: string
  /**
   * 公网类型
- IPV4 （默认值）
- IPV6
   */
  InternetAddressVersion?: string
  /**
   * 公网ip，存在多个公网时必填
   */
  Vip?: string
}

/**
 * 配置发布版本信息
 */
export interface ReleaseVersion {
  /**
   * 配置发布的版本
   */
  Name?: string
  /**
   * 是否生效
   */
  Active?: boolean
  /**
   * 配置发布的ID
   */
  Id?: string
  /**
   * 配置发布的命名空间
   */
  Namespace?: string
  /**
   * 配置发布的分组
   */
  Group?: string
  /**
   * 配置发布的文件名
   */
  FileName?: string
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
 * CreateConfigFileGroup返回参数结构体
 */
export interface CreateConfigFileGroupResponse {
  /**
   * 是否创建成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateGovernanceAlias请求参数结构体
 */
export interface CreateGovernanceAliasRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 服务别名
   */
  Alias: string
  /**
   * 服务别名命名空间
   */
  AliasNamespace: string
  /**
   * 服务别名所指向的服务名
   */
  Service: string
  /**
   * 服务别名所指向的命名空间
   */
  Namespace: string
  /**
   * 服务别名描述
   */
  Comment?: string
}

/**
 * ModifyCloudNativeAPIGatewayService请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayServiceRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名称
   */
  Name: string
  /**
   * 请求协议： 
- https 
- http 
- tcp 
- udp
   */
  Protocol: string
  /**
   * 超时时间，单位ms
   */
  Timeout: number
  /**
   * 重试次数
   */
  Retries: number
  /**
   * 服务类型: 
- Kubernetes 
- Registry
- IPList
- HostIP
- Scf	
   */
  UpstreamType: string
  /**
   * 服务配置
   */
  UpstreamInfo: KongUpstreamInfo
  /**
   * 服务ID
   */
  ID: string
  /**
   * 请求路径
   */
  Path?: string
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
 * kong实例的服务和路由列表
 */
export interface KongServiceRoute {
  /**
   * <p>服务信息</p>
   */
  Service?: KongServicePreview
  /**
   * <p>路由总条数</p>
   */
  RouteTotalCount?: number
  /**
   * <p>是否有未返回的路由</p>
   */
  RouteHasMore?: boolean
  /**
   * <p>路由信息</p>
   */
  Routes?: Array<KongRoutePreview>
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
 * DescribeAutoScalerResourceStrategyBindingGroups请求参数结构体
 */
export interface DescribeAutoScalerResourceStrategyBindingGroupsRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId: string
  /**
   * 查询偏移量
   */
  Offset?: number
  /**
   * 查询数量限制
   */
  Limit?: number
}

/**
 * DescribeConfigFilesByGroup返回参数结构体
 */
export interface DescribeConfigFilesByGroupResponse {
  /**
   * 记录总数量
   */
  TotalCount?: number
  /**
   * 配置文件列表
   */
  ConfigFiles?: Array<ConfigFile>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 泳道组
 */
export interface DeleteGovernanceLaneGroup {
  /**
   * 泳道名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 泳道组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: string
  /**
   * 泳道入口服务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrafficEntries?: Array<LaneTrafficEntry>
  /**
   * 泳道服务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Destinations?: Array<GovernanceServiceDestination>
  /**
   * 泳道组描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 规则内容摘要
注意：此字段可能返回 null，表示取不到有效值。
   */
  Revision?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 规则一致性状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Consistency?: string
  /**
   * 泳道规则列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rules?: Array<GovernanceLaneRule>
}

/**
 * DescribeAutoScalerResourceStrategies请求参数结构体
 */
export interface DescribeAutoScalerResourceStrategiesRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId?: string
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
 * 限流规则的Filter
 */
export interface RuleFilter {
  /**
   * 限流条件的Key
   */
  Key?: string
  /**
   * header或query对应的name
   */
  Name?: string
  /**
   * 操作符
   */
  Operator?: string
  /**
   * 限流条件的Values
   */
  Values?: Array<string>
}

/**
 * ModifyAutoScalerResourceStrategy返回参数结构体
 */
export interface ModifyAutoScalerResourceStrategyResponse {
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
 * DeleteCloudNativeAPIGatewayCORS请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCORSRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 跨域插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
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
   * 消费者ID
   */
  ConsumerId: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
}

/**
 * CreateCloudNativeAPIGatewayServiceRateLimit返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayServiceRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGovernanceServiceContracts请求参数结构体
 */
export interface DescribeGovernanceServiceContractsRequest {
  /**
   * 北极星引擎实例ID
   */
  InstanceId: string
  /**
   * 分页偏移量
   */
  Offset?: number
  /**
   * 分页条数
   */
  Limit?: number
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 服务名
   */
  Service?: string
  /**
   * 契约名称
   */
  Name?: string
  /**
   * 契约版本
   */
  ContractVersion?: string
  /**
   * 契约协议
   */
  Protocol?: string
  /**
   * 是否只展示基本信息
   */
  Brief?: boolean
}

/**
 * 实例信息
 */
export interface GovernanceInstanceUpdate {
  /**
   * 实例所在服务名。
   */
  Service: string
  /**
   * 实例服务所在命名空间。
   */
  Namespace: string
  /**
   * 实例负载均衡权重信息。不填默认为100。
   */
  Weight?: number
  /**
   * 实例默认健康信息。不填默认为健康。
   */
  Healthy?: boolean
  /**
   * 实例隔离信息。不填默认为非隔离。
   */
  Isolate?: boolean
  /**
   * 实例ip。
   */
  Host?: string
  /**
   * 实例监听端口。
   */
  Port?: number
  /**
   * 实例使用协议。不填默认为空。
   */
  Protocol?: string
  /**
   * 实例版本。不填默认为空。
   */
  InstanceVersion?: string
  /**
   * 是否启用健康检查。不填默认不启用。
   */
  EnableHealthCheck?: boolean
  /**
   * 上报心跳时间间隔。若 EnableHealthCheck 为不启用，则此参数不生效；若 EnableHealthCheck 启用，此参数不填，则默认 ttl 为 5s。
   */
  Ttl?: number
  /**
   * 治理中心服务实例id。
   */
  Id?: string
  /**
   * 元数据信息。
   */
  Metadatas?: Array<Metadata>
}

/**
 * 配置文件持久化
 */
export interface ConfigFilePersistent {
  /**
   * 文件编码
   */
  Encoding?: string
  /**
   * 文件下发路径
   */
  Path?: string
  /**
   * 文件后置命令
   */
  PostCmd?: string
}

/**
 * kong后端upstream列表
 */
export interface KongUpstreamList {
  /**
   * 无
   */
  UpstreamList?: Array<KongUpstreamPreview>
}

/**
 * DescribeConfigFiles请求参数结构体
 */
export interface DescribeConfigFilesRequest {
  /**
   * 命名空间名称
   */
  Namespace: string
  /**
   * TSE实例id
   */
  InstanceId?: string
  /**
   * 组名
   */
  Group?: string
  /**
   * 配置文件名称
   */
  Name?: string
  /**
   * 标签列表
   */
  Tags?: Array<ConfigFileTag>
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 配置文件ID
   */
  Id?: string
}

/**
 * DeleteCloudNativeAPIGatewayRoute请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayRouteRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 路由的ID或名字，不支持名称“未命名”
   */
  Name: string
}

/**
 * DescribeConfigFileReleases请求参数结构体
 */
export interface DescribeConfigFileReleasesRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 条数
   */
  Limit: number
  /**
   * 偏移量
   */
  Offset: number
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 配置分组
   */
  Group?: string
  /**
   * 文件名称
   */
  FileName?: string
  /**
   * 只保护处于使用状态
   */
  OnlyUse?: boolean
  /**
   * 发布名称
   */
  ReleaseName?: string
  /**
   * 排序字段，mtime/version/name
，默认version
   */
  OrderField?: string
  /**
   * 排序，asc/desc，默认 desc
   */
  OrderDesc?: string
  /**
   * 配置发布ID
   */
  Id?: string
}

/**
 * ModifyCloudNativeAPIGatewayServiceRateLimit返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayServiceRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 弹性伸缩策略
 */
export interface CloudNativeAPIGatewayStrategyAutoScalerConfig {
  /**
   * 最大副本数
   */
  MaxReplicas?: number
  /**
   * 指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metrics?: Array<CloudNativeAPIGatewayStrategyAutoScalerConfigMetric>
  /**
   * 是否开启指标伸缩
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Enabled?: boolean
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  CreateTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  ModifyTime?: string
  /**
   * 弹性策略ID
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  StrategyId?: string
  /**
   * 指标配置ID
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  AutoScalerId?: string
  /**
   * 指标伸缩行为配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Behavior?: AutoScalerBehavior
}

/**
 * 灰度规则中的条件配置
 */
export interface CloudNativeAPIGatewayCanaryRuleCondition {
  /**
   * 条件类型，支持 path, method, query, header, cookie, body 和 system。
   */
  Type: string
  /**
   * 参数名
   */
  Key?: string
  /**
   * 操作符，支持 "le", "eq", "lt", "ne", "ge", "gt", "regex", "exists", "in", "not in",  "prefix" ,"exact", "regex" 等
   */
  Operator?: string
  /**
   * 目标参数值
   */
  Value?: string
  /**
   * 分隔符，当 Operator 为 in 或者 not in 时生效。支持值为英文逗号，英文分号，空格，换行符。
   */
  Delimiter?: string
  /**
   * 网关全局配置 Id
   */
  GlobalConfigId?: string
  /**
   * 网关全局配置名称
   */
  GlobalConfigName?: string
}

/**
 * DescribeGovernanceNamespaces请求参数结构体
 */
export interface DescribeGovernanceNamespacesRequest {
  /**
   * tse实例id
   */
  InstanceId: string
  /**
   * 根据命名空间名称过滤。
   */
  Name?: string
  /**
   * 是否开启同步到全局注册中心
   */
  SyncToGlobalRegistry?: string
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
}

/**
 * DescribeSREInstances返回参数结构体
 */
export interface DescribeSREInstancesResponse {
  /**
   * 总数量
   */
  TotalCount?: number
  /**
   * 实例记录
   */
  Content?: Array<SREInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 指标伸缩的规则
 */
export interface AutoScalerRules {
  /**
   * 稳定窗口时间，扩容时默认0，缩容时默认300
   */
  StabilizationWindowSeconds?: number
  /**
   * 选择策略依据
   */
  SelectPolicy?: string
  /**
   * 扩缩容策略
   */
  Policies?: Array<AutoScalerPolicy>
}

/**
 * CreateWafDomains请求参数结构体
 */
export interface CreateWafDomainsRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * WAF 防护域名列表
   */
  Domains: Array<string>
}

/**
 * CreateCloudNativeAPIGatewayServiceRateLimit请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayServiceRateLimitRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名称，或服务ID
   */
  Name: string
  /**
   * 限流配置
   */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail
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
 * 服务治理相关的信息
 */
export interface ServiceGovernanceInfo {
  /**
   * <p>引擎所在的地域</p>
   */
  EngineRegion: string
  /**
   * <p>服务治理引擎绑定的kubernetes集群信息</p>
   */
  BoundK8SInfos?: Array<BoundK8SInfo>
  /**
   * <p>服务治理引擎绑定的网络信息</p>
   */
  VpcInfos?: Array<VpcInfo>
  /**
   * <p>当前实例鉴权是否开启</p>
   */
  AuthOpen?: boolean
  /**
   * <p>该实例支持的功能，鉴权就是 Auth</p>
   */
  Features?: Array<string>
  /**
   * <p>主账户名默认为 polaris，该值为主账户的默认密码</p>
   */
  MainPassword?: string
  /**
   * <p>服务治理pushgateway引擎绑定的网络信息</p>
   */
  PgwVpcInfos?: Array<VpcInfo>
  /**
   * <p>服务治理限流server引擎绑定的网络信息</p>
   */
  LimiterVpcInfos?: Array<VpcInfo>
  /**
   * <p>引擎关联CLS日志主题信息</p>
   */
  CLSTopics?: Array<PolarisCLSTopicInfo>
  /**
   * <p>子用户密码</p>
   */
  SubPassword?: string
  /**
   * <p>是否允许变更</p>
   */
  DisableMutation?: boolean
  /**
   * <p>是否开启限流</p>
   */
  MaxCapacityLimitEnabled?: boolean
}

/**
 * ModifyNativeGatewayServerGroup请求参数结构体
 */
export interface ModifyNativeGatewayServerGroupRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 网关分组 id
   */
  GroupId: string
  /**
   * 云原生API网关名字, 最多支持60个字符。
   */
  Name?: string
  /**
   * 云原生API网关描述信息, 最多支持120个字符。
   */
  Description?: string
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
 * ModifyConsoleNetwork返回参数结构体
 */
export interface ModifyConsoleNetworkResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWafDomains返回参数结构体
 */
export interface DescribeWafDomainsResponse {
  /**
   * 已被 WAF 防护域名
   */
  Result?: DescribeWafDomainsResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSREInstanceAccessAddress请求参数结构体
 */
export interface DescribeSREInstanceAccessAddressRequest {
  /**
   * 注册引擎实例Id
   */
  InstanceId?: string
  /**
   * VPC ID
   */
  VpcId?: string
  /**
   * 子网ID
   */
  SubnetId?: string
  /**
   * 引擎其他组件名称（pushgateway、polaris-limiter）
   */
  Workload?: string
  /**
   * 部署地域
   */
  EngineRegion?: string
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
 * ModifyGovernanceLaneGroups请求参数结构体
 */
export interface ModifyGovernanceLaneGroupsRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 泳道组规则列表
   */
  LaneGroups: Array<GovernanceLaneGroup>
}

/**
 * DescribeUpstreamHealthCheckConfig返回参数结构体
 */
export interface DescribeUpstreamHealthCheckConfigResponse {
  /**
   * 健康检查配置
   */
  Result?: UpstreamHealthCheckConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyGovernanceInstances返回参数结构体
 */
export interface ModifyGovernanceInstancesResponse {
  /**
   * <p>修改是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteCloudNativeAPIGatewayPublicNetwork返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayPublicNetworkResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateOrUpdateConfigFileAndRelease请求参数结构体
 */
export interface CreateOrUpdateConfigFileAndReleaseRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 配置文件列表详情
   */
  ConfigFilePublishInfo: ConfigFilePublishInfo
  /**
   * 控制开启校验配置版本是否已经存在
   */
  StrictEnable?: boolean
}

/**
 * Apollo 环境配置参数
 */
export interface ApolloEnvParam {
  /**
   * 环境名称
   */
  Name: string
  /**
   * 环境内引擎的节点规格 ID
-1C2G
-2C4G
兼容原spec-xxxxxx形式的规格ID
   */
  EngineResourceSpec: string
  /**
   * 环境内引擎的节点数量
   */
  EngineNodeNum: number
  /**
   * 配置存储空间大小，以GB为单位
   */
  StorageCapacity: number
  /**
   * VPC ID。在 VPC 的子网内分配一个 IP 作为 ConfigServer 的访问地址
   */
  VpcId: string
  /**
   * 子网 ID。在 VPC 的子网内分配一个 IP 作为 ConfigServer 的访问地址
   */
  SubnetId: string
  /**
   * 环境描述
   */
  EnvDesc?: string
}

/**
 * DeleteNativeGatewayServiceSource返回参数结构体
 */
export interface DeleteNativeGatewayServiceSourceResponse {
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
 * DescribeCloudNativeAPIGatewayServiceRateLimit请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServiceRateLimitRequest {
  /**
   * 网关Id
   */
  GatewayId: string
  /**
   * 服务名称，或服务ID。
   */
  Name: string
}

/**
 * 含百分比流量配置的服务
 */
export interface CloudNativeAPIGatewayBalancedService {
  /**
   * 服务 ID，作为入参时，必填
   */
  ServiceID?: string
  /**
   * 服务名称，作为入参时，无意义
   */
  ServiceName?: string
  /**
   * Upstream 名称，作为入参时，无意义
   */
  UpstreamName?: string
  /**
   * 百分比，10 即 10%，范围0-100
   */
  Percent?: number
}

/**
 * DescribeConfigFileGroups返回参数结构体
 */
export interface DescribeConfigFileGroupsResponse {
  /**
   * 列表总数量
   */
  TotalCount?: number
  /**
   * 配置文件组列表
   */
  ConfigFileGroups?: Array<ConfigFileGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 定时伸缩策略配置
 */
export interface CloudNativeAPIGatewayStrategyCronScalerConfig {
  /**
   * 是否开启定时伸缩
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Enabled?: boolean
  /**
   * 定时伸缩配置参数列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: Array<CloudNativeAPIGatewayStrategyCronScalerConfigParam>
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  CreateTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  ModifyTime?: string
  /**
   * 弹性策略ID
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  StrategyId?: string
}

/**
 * UpdateEngineInternetAccess请求参数结构体
 */
export interface UpdateEngineInternetAccessRequest {
  /**
   * 引擎ID
   */
  InstanceId: string
  /**
   * 引擎类型
   */
  EngineType: string
  /**
   * 是否开启客户端公网访问，true开 false关
   */
  EnableClientInternetAccess?: boolean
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
 * DeleteNativeGatewayServerGroup返回参数结构体
 */
export interface DeleteNativeGatewayServerGroupResponse {
  /**
   * 删除信息
   */
  Result?: DeleteNativeGatewayServerGroupResult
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
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
}

/**
 * DescribeSREInstanceAccessAddress返回参数结构体
 */
export interface DescribeSREInstanceAccessAddressResponse {
  /**
   * 内网访问地址
   */
  IntranetAddress?: string
  /**
   * 公网访问地址
   */
  InternetAddress?: string
  /**
   * apollo多环境公网ip
   */
  EnvAddressInfos?: Array<EnvAddressInfo>
  /**
   * 控制台公网访问地址
   */
  ConsoleInternetAddress?: string
  /**
   * 控制台内网访问地址
   */
  ConsoleIntranetAddress?: string
  /**
   * 客户端公网带宽
   */
  InternetBandWidth?: number
  /**
   * 控制台公网带宽
   */
  ConsoleInternetBandWidth?: number
  /**
   * 北极星限流server节点接入IP
注意：此字段可能返回 null，表示取不到有效值。
   */
  LimiterAddressInfos?: Array<PolarisLimiterAddress>
  /**
   * InternetAddress 的公网 CLB 多可用区信息
   */
  CLBMultiRegion?: CLBMultiRegion
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateConfigFile请求参数结构体
 */
export interface CreateConfigFileRequest {
  /**
   * TSE 实例id
   */
  InstanceId: string
  /**
   * 配置文件列表详情
   */
  ConfigFile: ConfigFile
}

/**
 * DescribeCloudNativeAPIGatewayCORS请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCORSRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 跨域插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
}

/**
 * DescribeConfigFiles返回参数结构体
 */
export interface DescribeConfigFilesResponse {
  /**
   * 分页总数量
   */
  TotalCount?: number
  /**
   * 配置文件列表
   */
  ConfigFiles?: Array<ConfigFile>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * CreateNativeGatewayServiceSource请求参数结构体
 */
export interface CreateNativeGatewayServiceSourceRequest {
  /**
   * 网关实例ID
   */
  GatewayID: string
  /**
   * 服务来源类型，参考值：
- TSE-Nacos 
- TSE-Consul 
- TSE-PolarisMesh
- Customer-Nacos
- Customer-Consul
- Customer-PolarisMesh
- TSF
- TKE
- EKS
- PrivateDNS
- Customer-DNS
   */
  SourceType: string
  /**
   * 服务来源实例ID，当SourceType的值不为PrivateDNS或Customer-DNS时，必填
   */
  SourceID?: string
  /**
   * 服务来源实例名称，当SourceType的值不为PrivateDNS时，必填
   */
  SourceName?: string
  /**
   * 服务来源实例额外信息
   */
  SourceInfo?: SourceInfo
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
 * CreateGovernanceLaneGroups请求参数结构体
 */
export interface CreateGovernanceLaneGroupsRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 泳道组规则列表
   */
  LaneGroups: Array<GovernanceLaneGroup>
}

/**
 * 获取云原生API网关实例策略响应结果。
 */
export interface ListCloudNativeAPIGatewayStrategyResult {
  /**
   * 总数。
   */
  TotalCount: number
  /**
   * 云原生API网关实例策略列表。
   */
  StrategyList: Array<CloudNativeAPIGatewayStrategy>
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
 * 治理中心服务入参
 */
export interface GovernanceServiceInput {
  /**
   * <p>服务名。</p>
   */
  Name: string
  /**
   * <p>服务所属命名空间。</p>
   */
  Namespace: string
  /**
   * <p>服务描述信息。</p>
   */
  Comment?: string
  /**
   * <p>服务元数据。</p>
   */
  Metadatas?: Array<Metadata>
  /**
   * <p>服务所属部门。</p>
   */
  Department?: string
  /**
   * <p>服务所属业务。</p>
   */
  Business?: string
  /**
   * <p>被添加进来可以操作此命名空间的用户ID列表</p>
   */
  UserIds?: Array<string>
  /**
   * <p>被添加进来可以操作此命名空间的用户组ID列表</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>从操作此命名空间的用户组ID列表被移除的ID列表</p>
   */
  RemoveUserIds?: Array<string>
  /**
   * <p>从可以操作此命名空间的用户组ID列表中被移除的ID列表</p>
   */
  RemoveGroupIds?: Array<string>
  /**
   * <p>该服务对哪些命名空间可见</p>
   */
  ExportTo?: Array<string>
  /**
   * <p>是否开启同步到全局注册中心</p>
   */
  SyncToGlobalRegistry?: boolean
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>0： 微服务（默认）</li><li>1： MCP Server</li><li>2： AI Agent</li></ul><p>默认值：0</p>
   */
  Type?: number
  /**
   * <p>拓展服务元数据</p>
   */
  ExtendedMetadata?: Array<ExtendedMetadata>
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
 * 配置文件
 */
export interface ConfigFile {
  /**
   * <p>配置文件id</p>
   */
  Id?: number
  /**
   * <p>配置文件名称</p>
   */
  Name?: string
  /**
   * <p>配置文件命名空间</p>
   */
  Namespace?: string
  /**
   * <p>配置文件组</p>
   */
  Group?: string
  /**
   * <p>配置文件内容</p>
   */
  Content?: string
  /**
   * <p>配置文件格式</p>
   */
  Format?: string
  /**
   * <p>配置文件注释</p>
   */
  Comment?: string
  /**
   * <p>配置文件状态</p>
   */
  Status?: string
  /**
   * <p>配置文件标签数组</p>
   */
  Tags?: Array<ConfigFileTag>
  /**
   * <p>配置文件创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>配置文件创建者</p>
   */
  CreateBy?: string
  /**
   * <p>配置文件修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>配置文件修改者</p>
   */
  ModifyBy?: string
  /**
   * <p>配置文件发布时间</p>
   */
  ReleaseTime?: string
  /**
   * <p>配置文件发布者</p>
   */
  ReleaseBy?: string
  /**
   * <p>配置文件类型</p>
   */
  ConfigFileSupportedClient?: number
  /**
   * <p>配置文件持久化</p>
   */
  ConfigFilePersistent?: ConfigFilePersistent
  /**
   * <p>是否开启加密算法</p>
   */
  Encrypted?: boolean
  /**
   * <p>加密算法</p>
   */
  EncryptAlgo?: string
}

/**
 * ModifyNativeGatewayServiceSource请求参数结构体
 */
export interface ModifyNativeGatewayServiceSourceRequest {
  /**
   * 网关实例ID
   */
  GatewayID: string
  /**
   * 服务来源实例ID
   */
  SourceID: string
  /**
   * 服务来源名称
   */
  SourceName: string
  /**
   * 服务来源实例额外信息
   */
  SourceInfo?: SourceInfo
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
   * <p>OAuth凭证配置</p>
   */
  OAuthCredentialConfig?: AIGWOAuthCredentialConfig
  /**
   * <p>OIDC凭证配置</p>
   */
  OIDCCredentialConfig?: AIGWOIDCCredentialConfig
  /**
   * <p>secret key provider方</p><p>枚举值：</p><ul><li>Dify： Dify</li></ul>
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
   * <p>同步状态</p>
   */
  SyncStatus?: string
  /**
   * <p>来源类型</p>
   */
  SourceType?: string
  /**
   * <p>已同步版本</p>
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
 * 引擎实例维护窗口
 */
export interface MaintenanceWindow {
  /**
   * <p>时区</p>
   */
  TimeZone?: string
  /**
   * <p>星期</p>
   */
  DayOfWeek?: number
  /**
   * <p>开始时间</p><p>参数格式：hh:mm</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p><p>参数格式：hh:mm</p>
   */
  EndTime?: string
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
   * <p>服务名字</p>
   */
  Name?: string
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
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>是否可编辑</p>
   */
  Editable?: boolean
  /**
   * <p>请求路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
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
 * DescribeAutoScalerResourceStrategyBindingGroups返回参数结构体
 */
export interface DescribeAutoScalerResourceStrategyBindingGroupsResponse {
  /**
   * 云原生API网关实例策略绑定网关分组列表响应结果
   */
  Result?: ListCloudNativeAPIGatewayStrategyBindingGroupInfoResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNacosReplicas请求参数结构体
 */
export interface DescribeNacosReplicasRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 副本列表Limit
   */
  Limit?: number
  /**
   * 副本列表Offset
   */
  Offset?: number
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
 * UnbindAutoScalerResourceStrategyFromGroups返回参数结构体
 */
export interface UnbindAutoScalerResourceStrategyFromGroupsResponse {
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
 * UpdateUpstreamTargets返回参数结构体
 */
export interface UpdateUpstreamTargetsResponse {
  /**
   * 是否更新成功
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
 * DescribeGovernanceServiceContractVersions请求参数结构体
 */
export interface DescribeGovernanceServiceContractVersionsRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 命名空间
   */
  Namespace: string
  /**
   * 服务名
   */
  Service?: string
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
 * DeleteEngine请求参数结构体
 */
export interface DeleteEngineRequest {
  /**
   * 引擎实例 ID
   */
  InstanceId: string
}

/**
 * 服务的后端配置
 */
export interface KongUpstreamInfo {
  /**
   * <p>IP或域名</p>
   */
  Host?: string
  /**
   * <p>端口</p>
   */
  Port?: number
  /**
   * <p>服务来源 ID。可通过 DescribeNativeGatewayServiceSources（查询网关服务来源实例列表）获取，或在控制台查看。</p>
   */
  SourceID?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>服务（注册中心或Kubernetes中的服务）名字</p>
   */
  ServiceName?: string
  /**
   * <p>服务后端类型是IPList时提供</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Targets?: Array<KongTarget>
  /**
   * <p>服务来源类型</p>
   */
  SourceType?: string
  /**
   * <p>SCF函数类型</p>
   */
  ScfType?: string
  /**
   * <p>SCF函数命名空间</p>
   */
  ScfNamespace?: string
  /**
   * <p>SCF函数名</p>
   */
  ScfLambdaName?: string
  /**
   * <p>SCF函数版本</p>
   */
  ScfLambdaQualifier?: string
  /**
   * <p>冷启动时间，单位秒</p>
   */
  SlowStart?: number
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
   * <p>CVM 弹性伸缩组 ID，仅 UpstreamType 为 IPList 时有效。可通过弹性伸缩控制台或 DescribeAutoScalingGroups 获取，且伸缩组 VPC 须与网关 VPC 一致。</p>
   */
  AutoScalingGroupID?: string
  /**
   * <p>CVM弹性伸缩组端口</p>
   */
  AutoScalingCvmPort?: number
  /**
   * <p>CVM弹性伸缩组使用的CVM TAT命令状态</p>
   */
  AutoScalingTatCmdStatus?: string
  /**
   * <p>CVM弹性伸缩组生命周期挂钩状态</p>
   */
  AutoScalingHookStatus?: string
  /**
   * <p>服务来源的名字</p>
   */
  SourceName?: string
  /**
   * <p>精确的服务来源类型，新建服务来源时候传入的类型</p>
   */
  RealSourceType?: string
  /**
   * <p>upstream健康状态HEALTHY（健康）, UNHEALTHY（异常）, HEALTHCHECKS_OFF（未开启）和NONE（不支持健康检查）</p>
   */
  HealthStatus?: string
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
}

/**
 * 云原生网关Upstream信息
 */
export interface KongUpstreamPreview {
  /**
   * 服务ID
   */
  ID: string
  /**
   * 服务名字
   */
  Name?: string
  /**
   * 后端配置
   */
  Target?: Array<KongTarget>
}

/**
 * ModifyCloudNativeAPIGatewaySecretKeyStatus返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewaySecretKeyStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 服务来源
 */
export interface SourceInfo {
  /**
   * 微服务引擎接入IP地址信息
   */
  Addresses?: Array<string>
  /**
   * 微服务引擎VPC信息
   */
  VpcInfo?: SourceInstanceVpcInfo
  /**
   * 微服务引擎鉴权信息
   */
  Auth?: SourceInstanceAuth
}

/**
 * ModifyCloudNativeAPIGatewaySecretKeyStatus请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewaySecretKeyStatusRequest {
  /**
   * <p>实例 ID</p>
   */
  GatewayId: string
  /**
   * <p>密钥 ID（以 secret- 开头）。</p>
   */
  SecretKeyId: string
  /**
   * <p>密钥状态。</p><p>枚举值：</p><ul><li>Enable：启用</li><li>Disable：禁用</li></ul>
   */
  Status: string
}

/**
 * DeleteGovernanceInstances返回参数结构体
 */
export interface DeleteGovernanceInstancesResponse {
  /**
   * 操作是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取WAF保护域名列表
 */
export interface DescribeWafDomainsResult {
  /**
   * WAF防护域名列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domains?: Array<string>
}

/**
 * BindAutoScalerResourceStrategyToGroups返回参数结构体
 */
export interface BindAutoScalerResourceStrategyToGroupsResponse {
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
 * ModifyConfigFiles请求参数结构体
 */
export interface ModifyConfigFilesRequest {
  /**
   * ins-df344df5
   */
  InstanceId: string
  /**
   * 配置文件列表
   */
  ConfigFile: ConfigFile
}

/**
 * ModifyGovernanceAlias请求参数结构体
 */
export interface ModifyGovernanceAliasRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 服务别名
   */
  Alias: string
  /**
   * 服务别名命名空间
   */
  AliasNamespace: string
  /**
   * 服务别名所指向的服务名
   */
  Service: string
  /**
   * 服务别名所指向的命名空间
   */
  Namespace: string
  /**
   * 服务别名描述
   */
  Comment?: string
}

/**
 * ModifyNetworkAccessStrategy请求参数结构体
 */
export interface ModifyNetworkAccessStrategyRequest {
  /**
   * <p>云原生API网关实例ID。</p>
   */
  GatewayId: string
  /**
   * <p>分组id</p>
   */
  GroupId: string
  /**
   * <p>网络类型： </p><ul><li>Open 公网</li><li>Internal 内网    （暂不支持）</li></ul>
   */
  NetworkType: string
  /**
   * <p>ip地址</p>
   */
  Vip: string
  /**
   * <p>访问控制策略</p>
   */
  AccessControl: NetworkAccessControl
  /**
   * <p>GlobalConfig / Custom；不传默认 Custom</p>
   */
  AccessControlSource?: string
  /**
   * <p>全局配置ID</p>
   */
  GlobalConfigId?: string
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
 * CreateCloudNativeAPIGatewayRouteRateLimit请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayRouteRateLimitRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 路由id，或路由名称。
不支持“未命名”
   */
  Id: string
  /**
   * 限流配置
   */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail
}

/**
 * 多环境网络信息
 */
export interface EnvAddressInfo {
  /**
   * 环境名
   */
  EnvName?: string
  /**
   * 是否开启config公网
   */
  EnableConfigInternet?: boolean
  /**
   * config公网ip
   */
  ConfigInternetServiceIp?: string
  /**
   * config内网访问地址
   */
  ConfigIntranetAddress?: string
  /**
   * 是否开启config内网clb
   */
  EnableConfigIntranet?: boolean
  /**
   * 客户端公网带宽
   */
  InternetBandWidth?: number
  /**
   * 客户端公网CLB多可用区信息
   */
  CLBMultiRegion?: CLBMultiRegion
}

/**
 * ModifyCloudNativeAPIGatewayRoute返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayRouteResponse {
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
   * <p>证书名称</p>
   */
  Name?: string
  /**
   * <p>Id</p>
   */
  Id?: string
  /**
   * <p>绑定的域名</p>
   */
  BindDomains?: Array<string>
  /**
   * <p>证书状态：expired(已过期)<br>                   active(生效中)</p>
   */
  Status?: string
  /**
   * <p>证书pem格式</p>
   */
  Crt?: string
  /**
   * <p>证书私钥</p>
   */
  Key?: string
  /**
   * <p>证书过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>证书上传时间</p>
   */
  CreateTime?: string
  /**
   * <p>证书签发时间</p>
   */
  IssueTime?: string
  /**
   * <p>证书来源：native(kong自定义证书)<br>                    ssl(ssl平台证书)</p>
   */
  CertSource?: string
  /**
   * <p>ssl平台证书Id</p>
   */
  CertId?: string
  /**
   * <p>证书类型</p><p>枚举值：</p><ul><li>SVR： 服务证书</li><li>CA： CA证书</li></ul>
   */
  CertType?: string
  /**
   * <p>证书用途</p><p>枚举值：</p><ul><li>SERVER： 用作服务端证书</li><li>CLIENT： 用作客户端证书</li></ul>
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
 * 配置文件发布
 */
export interface ConfigFileRelease {
  /**
   * <p>配置文件发布id</p>
   */
  Id?: number
  /**
   * <p>配置文件发布名称</p>
   */
  Name?: string
  /**
   * <p>配置文件发布命名空间</p>
   */
  Namespace?: string
  /**
   * <p>配置文件发布组</p>
   */
  Group?: string
  /**
   * <p>配置文件发布文件名称</p>
   */
  FileName?: string
  /**
   * <p>配置文件发布内容</p>
   */
  Content?: string
  /**
   * <p>配置文件发布注释</p>
   */
  Comment?: string
  /**
   * <p>配置文件发布Md5</p>
   */
  Md5?: string
  /**
   * <p>配置文件发布版本</p>
   */
  Version?: number
  /**
   * <p>配置文件发布创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>配置文件发布创建者</p>
   */
  CreateBy?: string
  /**
   * <p>配置文件发布修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>配置文件发布修改者</p>
   */
  ModifyBy?: string
  /**
   * <p>发布描述</p>
   */
  ReleaseDescription?: string
  /**
   * <p>是否生效</p>
   */
  Active?: boolean
  /**
   * <p>格式</p>
   */
  Format?: string
  /**
   * <p>配置文件ID</p>
   */
  ConfigFileId?: string
  /**
   * <p>配置文件类型</p>
   */
  ConfigFileSupportedClient?: number
  /**
   * <p>配置文件持久化</p>
   */
  ConfigFilePersistent?: ConfigFilePersistent
  /**
   * <p>灰度标签</p>
   */
  BetaLabels?: Array<BetaLabel>
  /**
   * <p>发布类型</p><p>枚举值：</p><ul><li>gary： 灰度发布</li></ul>
   */
  ReleaseType?: string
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
   * <p>HTTP 方法列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Methods?: Array<string>
  /**
   * <p>路径列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paths?: Array<string>
  /**
   * <p>域名列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hosts?: Array<string>
  /**
   * <p>协议列表。</p>
   */
  Protocols?: Array<string>
  /**
   * <p>是否保留 Host 头。</p>
   */
  PreserveHost?: boolean
  /**
   * <p>HTTPS 重定向状态码。</p>
   */
  HttpsRedirectStatusCode?: number
  /**
   * <p>是否去除匹配的路径前缀。</p>
   */
  StripPath?: boolean
  /**
   * <p>创建时间。</p>
   */
  CreatedTime?: string
  /**
   * <p>是否开启了强制HTTPS</p>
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
   * <p>超时时间</p>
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
 * 实例地域信息描述
 */
export interface DescribeInstanceRegionInfo {
  /**
   * 引擎部署地域信息
   */
  EngineRegion?: string
  /**
   * 引擎在该地域的副本数
   */
  Replica?: number
  /**
   * 引擎在该地域的规格id
   */
  SpecId?: string
  /**
   * 客户端内网的网络信息
   */
  IntranetVpcInfos?: Array<VpcInfo>
  /**
   * 控制台内网的网络信息
   */
  ConsoleIntranetVpcInfos?: Array<VpcInfo>
  /**
   * 是否开公网
   */
  EnableClientInternet?: boolean
  /**
   * 限流客户端内网的网络信息
   */
  LimiterIntranetVpcInfos?: Array<VpcInfo>
  /**
   * 是否为主地域，仅在服务治理中心多地域有效
   */
  MainRegion?: boolean
  /**
   * 该地域所在的EKS集群
   */
  EKSClusterID?: string
}

/**
 * 服务契约定义
 */
export interface GovernanceServiceContract {
  /**
   * 契约名称
   */
  Name: string
  /**
   * 所属服务命名空间
   */
  Namespace: string
  /**
   * 协议
   */
  Protocol: string
  /**
   * 契约ID
   */
  ID?: string
  /**
   * 所属服务名称
   */
  Service?: string
  /**
   * 版本
   */
  Version?: string
  /**
   * 信息摘要
   */
  Revision?: string
  /**
   * 额外内容描述
   */
  Content?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 契约接口列表
   */
  Interfaces?: Array<GovernanceInterfaceDescription>
  /**
   * 元数据
   */
  Metadatas?: Array<Metadata>
}

/**
 * CreateGovernanceInstances请求参数结构体
 */
export interface CreateGovernanceInstancesRequest {
  /**
   * <p>tse实例id。</p>
   */
  InstanceId: string
  /**
   * <p>服务实例信息。</p>
   */
  GovernanceInstances: Array<GovernanceInstanceInput>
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
 * BindAutoScalerResourceStrategyToGroups请求参数结构体
 */
export interface BindAutoScalerResourceStrategyToGroupsRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId: string
  /**
   * 网关分组ID列表
   */
  GroupIds: Array<string>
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
 * 参数限流的规则
 */
export interface LimitRule {
  /**
   * 精确限流阈值
   */
  AccurateQpsThresholds?: Array<AccurateQpsThreshold>
  /**
   * 请求匹配条件
   */
  Filters?: Array<RuleFilter>
  /**
   * 参数限流依据组合
   */
  LimitBy?: Array<KeyValue>
  /**
   * 限流阈值
   */
  QpsThresholds?: Array<QpsThreshold>
  /**
   * 是否启用该条参数限流规则。不传或 true 表示启用；false 表示禁用，配置保留但不对流量生效。与 LimitDetail.Enabled（整个限流插件开关）相互独立。
   */
  Enabled?: boolean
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
 * 存储的额外选项
 */
export interface StorageOption {
  /**
   * 存储对象，分为snap和txn两种
   */
  Name?: string
  /**
   * 存储类型，分为三类CLOUD_PREMIUM/CLOUD_SSD/CLOUD_SSD_PLUS，分别对应高性能云硬盘、SSD云硬盘、增强型SSD云硬盘
   */
  Type?: string
  /**
   * 存储容量，[50, 3200]的范围
   */
  Capacity?: number
}

/**
 * DescribeCloudNativeAPIGatewayRouteRateLimit请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayRouteRateLimitRequest {
  /**
   * 网关Id
   */
  GatewayId: string
  /**
   * 路由Id，或路由名称。
不支持“未命名”
   */
  Id: string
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
 * UpdateUpstreamHealthCheckConfig请求参数结构体
 */
export interface UpdateUpstreamHealthCheckConfigRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 网关服务名称
   */
  Name: string
  /**
   * 健康检查配置
   */
  HealthCheckConfig: UpstreamHealthCheckConfig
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
 * DescribeConfigFile返回参数结构体
 */
export interface DescribeConfigFileResponse {
  /**
   * 配置文件
   */
  ConfigFile?: ConfigFile
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Nacos副本信息
 */
export interface NacosReplica {
  /**
   * 名称
   */
  Name?: string
  /**
   * 角色
   */
  Role?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 子网ID
   */
  SubnetId?: string
  /**
   * 可用区ID
   */
  Zone?: string
  /**
   * 可用区ID
   */
  ZoneId?: string
  /**
   * VPC ID
   */
  VpcId?: string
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
 * 云原生网关限流插件参数限流的精确Qps阈值
 */
export interface AccurateQpsThreshold {
  /**
   * 全局配置ID
   */
  GlobalConfigId: string
  /**
   * qps阈值控制维度,包含:second、minute、hour、day、month、year
   */
  Unit: string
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
 * Zookeeper的地域信息的 myid 信息记录
 */
export interface ZookeeperRegionMyIdInfo {
  /**
   * 地域信息
   */
  Region?: string
  /**
   * myid 的起始号段
   */
  MyIdStart?: number
  /**
   * myid 的结束号段
   */
  MyIdEnd?: number
}

/**
 * DeleteCloudNativeAPIGatewayCORS返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCORSResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 轻量查询网关服务列表出参
 */
export interface GatewayServices {
  /**
   * 服务列表
   */
  ServiceList?: Array<KongServiceLightPreview>
  /**
   * 结果总数
   */
  TotalCount?: number
}

/**
 * UpdateCloudNativeAPIGatewaySpec返回参数结构体
 */
export interface UpdateCloudNativeAPIGatewaySpecResponse {
  /**
   * 更新云原生API网关实例规格的响应结果。
   */
  Result?: UpdateCloudNativeAPIGatewayResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生API网关配置信息。
 */
export interface CloudNativeAPIGatewayConfig {
  /**
   * <p>控制台类型。</p>
   */
  ConsoleType?: string
  /**
   * <p>HTTP链接地址。</p>
   */
  HttpUrl?: string
  /**
   * <p>HTTPS链接地址。</p>
   */
  HttpsUrl?: string
  /**
   * <p>网络类型, Open|Internal。</p>
   */
  NetType?: string
  /**
   * <p>管理员用户名。</p>
   */
  AdminUser?: string
  /**
   * <p>管理员密码。</p>
   */
  AdminPassword?: string
  /**
   * <p>网络状态, Open|Closed|Updating</p>
   */
  Status?: string
  /**
   * <p>网络访问策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessControl?: NetworkAccessControl
  /**
   * <p>内网子网 ID</p>
   */
  SubnetId?: string
  /**
   * <p>内网VPC ID</p>
   */
  VpcId?: string
  /**
   * <p>负载均衡的描述</p>
   */
  Description?: string
  /**
   * <p>负载均衡的规格类型</p>
   */
  SlaType?: string
  /**
   * <p>clb规格名称</p>
   */
  SlaName?: string
  /**
   * <p>clb vip</p>
   */
  Vip?: string
  /**
   * <p>带宽</p>
   */
  InternetMaxBandwidthOut?: number
  /**
   * <p>是否多可用区</p>
   */
  MultiZoneFlag?: boolean
  /**
   * <p>主可用区</p>
   */
  MasterZoneId?: string
  /**
   * <p>备可用区</p>
   */
  SlaveZoneId?: string
  /**
   * <p>主可用区名称</p>
   */
  MasterZoneName?: string
  /**
   * <p>备可用区名称</p>
   */
  SlaveZoneName?: string
  /**
   * <p>网络 id</p>
   */
  NetworkId?: string
  /**
   * <p>是否为新 ipv6 CLB</p>
   */
  IPV6FullChain?: boolean
  /**
   * <p>负载均衡个性化配置内容</p>
   */
  CustomizedConfigContent?: string
  /**
   * <p>是否开启了HTTPS强制跳转</p>
   */
  ForceHTTPSRedirect?: boolean
  /**
   * <p>HTTPS强制跳转任务的状态</p><p>枚举值：</p><ul><li>Finished： 任务完成</li><li>Updating： 任务更新中</li><li>Failed： 任务失败</li></ul>
   */
  ForceHTTPSRedirectTaskStatus?: string
  /**
   * <p>能否配置HTTPS强制跳转</p>
   */
  ForceHTTPSRedirectConfigurable?: boolean
  /**
   * <p>云防火墙终端节点 ID，空表示未绑定。只在公网 IPv4 上回显 ACL，不查询 CLB。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CloudFirewallEndPointId?: string
  /**
   * <p>云防火墙终端节点服务 ID，空表示未绑定。只在公网 IPv4 上回显 ACL，不查询 CLB。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CloudFirewallEndPointServiceId?: string
  /**
   * <p>内网 CLB 类型：L4 / L7（ResolveAclLoadBalancerType 权威口径）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LoadBalancerType?: string
  /**
   * <p>是否可切换类型（云梯=false、状态非 Open=false）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LoadBalancerTypeEditable?: boolean
}

/**
 * 云原生网关服务简洁预览信息
 */
export interface KongServiceLightPreview {
  /**
   * 服务ID
   */
  ID?: string
  /**
   * 服务名字
   */
  Name?: string
  /**
   * 后端配置
   */
  UpstreamInfo?: KongUpstreamInfo
  /**
   * 后端类型
   */
  UpstreamType?: string
  /**
   * 创建时间
   */
  CreatedTime?: string
  /**
   * 请求路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * 后端协议
   */
  Protocol?: string
  /**
   * 重试次数
   */
  Retries?: number
  /**
   * 后端延时，单位ms
   */
  Timeout?: number
}

/**
 * DescribeNativeGatewayServerGroups请求参数结构体
 */
export interface DescribeNativeGatewayServerGroupsRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 偏移量，默认为 0。
   */
  Offset?: number
  /**
   * 返回数量，默认为 20。
   */
  Limit?: number
  /**
   * 过滤参数，支持按照分组名称、分组ID（Name、GroupId）筛选
   */
  Filters?: Array<Filter>
}

/**
 * 获取云原生API网关实例协议端口列表响应结果
 */
export interface DescribeGatewayInstancePortResult {
  /**
   * 云原生API网关ID
   */
  GatewayId?: string
  /**
   * 网关实例协议端口列表
   */
  GatewayInstancePortList?: Array<GatewayInstanceSchemeAndPorts>
}

/**
 * 被调服务配置表达式
 */
export interface ArgumentValue {
  /**
   * 表达式类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * 匹配值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value: string
  /**
   * 值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueType: string
}

/**
 * DescribeGovernanceNamespaces返回参数结构体
 */
export interface DescribeGovernanceNamespacesResponse {
  /**
   * 列表总数量。
   */
  TotalCount?: number
  /**
   * 治理中心命名空间实例列表。
   */
  Content?: Array<GovernanceNamespace>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConfigFilesByGroup请求参数结构体
 */
export interface DescribeConfigFilesByGroupRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 命名空间名
   */
  Namespace: string
  /**
   * 组名
   */
  Group: string
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
}

/**
 * DeleteGovernanceInstancesByHost返回参数结构体
 */
export interface DeleteGovernanceInstancesByHostResponse {
  /**
   * 操作是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询Limiter的接入地址
 */
export interface PolarisLimiterAddress {
  /**
   * VPC接入IP列表
   */
  IntranetAddress?: string
}

/**
 * 引擎的初始管理账号，当前仅支持Apollo引擎
 */
export interface EngineAdmin {
  /**
   * 控制台初始用户名
   */
  Name?: string
  /**
   * 控制台初始密码
   */
  Password?: string
  /**
   * 引擎接口的管理员 Token
   */
  Token?: string
}

/**
 * DeleteEngine返回参数结构体
 */
export interface DeleteEngineResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务的 WAF 状态
 */
export interface ServiceWafStatus {
  /**
   *  服务的名字
   */
  Name?: string
  /**
   * 服务的 ID
   */
  Id?: string
  /**
   * 服务的类型
   */
  Type?: string
  /**
   *  服务是否开启 WAF 防护
   */
  Status?: string
}

/**
 * DeleteCloudNativeAPIGateway返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayResponse {
  /**
   * 删除云原生API网关实例响应结果。
   */
  Result: DeleteCloudNativeAPIGatewayResult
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
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>ssl平台证书 Id</p>
   */
  CertId: string
  /**
   * <p>绑定的域名</p>
   */
  BindDomains?: Array<string>
  /**
   * <p>证书名称</p>
   */
  Name?: string
  /**
   * <p>证书类型</p><p>枚举值：</p><ul><li>SVR： 服务证书</li><li>CA： CA证书</li></ul>
   */
  CertType?: string
  /**
   * <p>证书用途</p><p>枚举值：</p><ul><li>SERVER： 用作服务端证书</li><li>CLIENT： 用作客户端证书</li></ul>
   */
  CertUsage?: string
  /**
   * <p>证书私钥</p>
   * @deprecated
   */
  Key?: string
  /**
   * <p>证书pem格式</p>
   * @deprecated
   */
  Crt?: string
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
 * CreateCloudNativeAPIGatewayPublicNetwork请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayPublicNetworkRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 分组id。
   */
  GroupId?: string
  /**
   * 公网负载均衡配置。
   */
  InternetConfig?: InternetConfig
}

/**
 * 更新云原生API网关响应结果。
 */
export interface UpdateCloudNativeAPIGatewayResult {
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
 * 普通服务选择器
 */
export interface ServiceSelector {
  /**
   * 命名空间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace: string
  /**
   * 服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  Service: string
  /**
   * 实例标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Labels?: Array<Label>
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
 * 路由 WAF 状态
 */
export interface RouteWafStatus {
  /**
   * 路由的名字
   */
  Name?: string
  /**
   * 路由的 ID
   */
  Id?: string
  /**
   *  路由是否开启 WAF 防护
   */
  Status?: string
  /**
   * 方法
   */
  Methods?: Array<string>
  /**
   * 路径
   */
  Paths?: Array<string>
  /**
   * 域名
   */
  Hosts?: Array<string>
  /**
   * 路由对应服务的名字
   */
  ServiceName?: string
  /**
   * 路由对应服务的ID
   */
  ServiceId?: string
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
 * 微服务引擎实例的VPC信息
 */
export interface SourceInstanceVpcInfo {
  /**
   * 微服务引擎VPC信息
   */
  VpcID?: string
  /**
   * 微服务引擎子网信息
   */
  SubnetID?: string
}

/**
 * ModifyConfigFileGroup返回参数结构体
 */
export interface ModifyConfigFileGroupResponse {
  /**
   * 修改是否成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllConfigFileTemplates请求参数结构体
 */
export interface DescribeAllConfigFileTemplatesRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
}

/**
 * 命中匹配方式与值
 */
export interface BetaLabelMatchString {
  /**
   * <p>类型</p><p>枚举值：</p><ul><li>EXAT： 精确匹配</li></ul>
   */
  Type?: string
  /**
   * <p>值</p>
   */
  Value?: string
  /**
   * <p>值类型</p><p>枚举值：</p><ul><li>TEXT： 文本</li></ul>
   */
  ValueType?: string
}

/**
 * kong服务路由列表
 */
export interface KongServiceRouteList {
  /**
   * 路由列表。
   */
  RouteList?: Array<KongRoutePreview>
  /**
   * 总数
   */
  TotalCount?: number
}

/**
 * RollbackConfigFileReleases请求参数结构体
 */
export interface RollbackConfigFileReleasesRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 回滚发布
   */
  RollbackConfigFileReleases: Array<ConfigFileRelease>
}

/**
 * DescribeCloudNativeAPIGatewayInfoByIp返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayInfoByIpResponse {
  /**
   * 出参
   */
  Result?: DescribeInstanceInfoByIpResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 灰度规则
 */
export interface CloudNativeAPIGatewayCanaryRule {
  /**
   * 优先级，值范围为 0 到 100；值越大，优先级越高；不同规则间优先级不可重复
   */
  Priority: number
  /**
   * 是否启用规则
   */
  Enabled: boolean
  /**
   * 参数匹配条件
   */
  ConditionList?: Array<CloudNativeAPIGatewayCanaryRuleCondition>
  /**
   * 服务的流量百分比配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  BalancedServiceList?: Array<CloudNativeAPIGatewayBalancedService>
  /**
   * 归属服务 ID
   */
  ServiceId?: string
  /**
   * 归属服务名称
   */
  ServiceName?: string
  /**
   * 灰度规则类别
Standard｜Lane
   */
  RuleType?: string
  /**
   * 全链路灰度策略多个条件之间的匹配方式，与AND，或OR
   */
  MatchType?: string
  /**
   * 泳道组ID
   */
  GroupId?: string
  /**
   * 泳道组名称
   */
  GroupName?: string
  /**
   * 泳道ID
   */
  LaneId?: string
  /**
   * 泳道名称
   */
  LaneName?: string
  /**
   * 泳道匹配规则：严格STRICT｜宽松PERMISSIVE
   */
  MatchMode?: string
  /**
   * 泳道标签
   */
  LaneTag?: string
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
 * DescribeCloudNativeAPIGatewayServicesLight请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServicesLightRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 列表数量
   */
  Limit?: number
  /**
   * 列表 offset
   */
  Offset?: number
  /**
   * 过滤条件，多个过滤条件之间是与的关系，支持 id、name、upstreamType
   */
  Filters?: Array<ListFilter>
}

/**
 * PublishConfigFiles返回参数结构体
 */
export interface PublishConfigFilesResponse {
  /**
   * 配置文件发布是否成功
   */
  Result?: boolean
  /**
   * 配置文件发布Id
   */
  ConfigFileReleaseId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCloudNativeAPIGatewayCertificateInfo请求参数结构体
 */
export interface UpdateCloudNativeAPIGatewayCertificateInfoRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 证书id
   */
  Id: string
  /**
   * 绑定的域名列表
   */
  BindDomains?: Array<string>
  /**
   * 证书名称
   */
  Name?: string
}

/**
 * 服务治理引擎绑定的kubernetes信息
 */
export interface BoundK8SInfo {
  /**
   * 绑定的kubernetes集群ID
   */
  BoundClusterId: string
  /**
   * 绑定的kubernetes的集群类型，分tke和eks两种
   */
  BoundClusterType: string
  /**
   * 服务同步模式，all为全量同步，demand为按需同步
   */
  SyncMode?: string
  /**
   * 绑定的kubernetes集群所在地域
   */
  BindRegion?: string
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
 * 配置文件标签
 */
export interface ConfigFileTag {
  /**
   * key-value 键
   */
  Key?: string
  /**
   * key-value 值
   */
  Value?: string
}

/**
 * 实例信息
 */
export interface GovernanceInstanceInput {
  /**
   * 实例所在服务名。
   */
  Service: string
  /**
   * 实例服务所在命名空间。
   */
  Namespace: string
  /**
   * 实例负载均衡权重信息。不填默认为100。
   */
  Weight?: number
  /**
   * 实例默认健康信息。不填默认为健康。
   */
  Healthy?: boolean
  /**
   * 实例隔离信息。不填默认为非隔离。
   */
  Isolate?: boolean
  /**
   * 实例ip。
   */
  Host?: string
  /**
   * 实例监听端口。
   */
  Port?: number
  /**
   * 实例使用协议。不填默认为空。
   */
  Protocol?: string
  /**
   * 实例版本。不填默认为空。
   */
  InstanceVersion?: string
  /**
   * 是否启用健康检查。不填默认不启用。
   */
  EnableHealthCheck?: boolean
  /**
   * 上报心跳时间间隔。若 EnableHealthCheck 为不启用，则此参数不生效；若 EnableHealthCheck 启用，此参数不填，则默认 ttl 为 5s。
   */
  Ttl?: number
}

/**
 * CreateNativeGatewayServerGroup返回参数结构体
 */
export interface CreateNativeGatewayServerGroupResponse {
  /**
   * 网关分组创建信息
   */
  Result?: CreateCloudNativeAPIGatewayServerGroupResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
  /**
   * <p>AI网关模型可用范围</p>
   */
  ModelScopes?: Array<AIGWModelScope>
}

/**
 * DeleteConfigFileReleases返回参数结构体
 */
export interface DeleteConfigFileReleasesResponse {
  /**
   * 删除配置发布结果
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyGovernanceInstances请求参数结构体
 */
export interface ModifyGovernanceInstancesRequest {
  /**
   * <p>tse实例id。</p>
   */
  InstanceId: string
  /**
   * <p>服务实例信息。</p>
   */
  GovernanceInstances: Array<GovernanceInstanceUpdate>
}

/**
 * 治理中心命名空间
 */
export interface GovernanceNamespace {
  /**
   * <p>命名空间名称。</p>
   */
  Name?: string
  /**
   * <p>命名空间描述信息。</p>
   */
  Comment?: string
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>修改时间。</p>
   */
  ModifyTime?: string
  /**
   * <p>命名空间下总服务数据量</p>
   */
  TotalServiceCount?: number
  /**
   * <p>命名空间下总健康实例数量</p>
   */
  TotalHealthInstanceCount?: number
  /**
   * <p>命名空间下总实例数量</p>
   */
  TotalInstanceCount?: number
  /**
   * <p>命名空间ID</p>
   */
  Id?: string
  /**
   * <p>是否可以编辑</p>
   */
  Editable?: boolean
  /**
   * <p>可以操作此命名空间的用户ID列表</p>
   */
  UserIds?: Array<string>
  /**
   * <p>可以操作此命名空间的用户组ID列表</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>移除可以操作此命名空间的用户ID列表</p>
   */
  RemoveUserIds?: Array<string>
  /**
   * <p>移除可以操作此命名空间的用户组ID列表</p>
   */
  RemoveGroupIds?: Array<string>
  /**
   * <p>该命名空间下的服务对哪些命名空间可见</p>
   */
  ServiceExportTo?: Array<string>
  /**
   * <p>是否开启同步到全局注册中心</p>
   */
  SyncToGlobalRegistry?: boolean
  /**
   * <p>元数据</p>
   */
  Metadatas?: Array<Metadata>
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
 * DeleteCloudNativeAPIGatewayCanaryRule返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCanaryRuleResponse {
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
 * DeleteCloudNativeAPIGatewayIPRestriction返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayIPRestrictionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCloudNativeAPIGatewayCertificateInfo返回参数结构体
 */
export interface UpdateCloudNativeAPIGatewayCertificateInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNetworkBasicInfo返回参数结构体
 */
export interface ModifyNetworkBasicInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateOrModifyCloudNativeAPIGatewayCORS请求参数结构体
 */
export interface CreateOrModifyCloudNativeAPIGatewayCORSRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 跨域插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
  /**
   * 是否启用插件
   */
  Enabled: boolean
  /**
   * 跨域 Access-Control-Allow-Origin
   */
  Origins?: Array<string>
  /**
   * 跨域 Access-Control-Allow-Headers header
   */
  Headers?: Array<string>
  /**
   * 跨域 Access-Control-Allow-Methods
   */
  Methods?: Array<string>
  /**
   * 跨域 Access-Control-Expose-Headers
   */
  ExposedHeaders?: Array<string>
  /**
   * preflight 请求缓存时间
   */
  MaxAge?: number
  /**
   * 跨域 Access-Control-Allow-Credentials
   */
  Credentials?: boolean
  /**
   * 是否把OPTIONS请求透传后端
   */
  PreFlightContinue?: boolean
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
 * ModifyCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayConsumerGroupResponse {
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
   * <p>是否开启HTTP 80 端口的访问</p>
   */
  EnableHttpPort?: boolean
}

/**
 * 策略绑定的网关分组信息
 */
export interface CloudNativeAPIGatewayStrategyBindingGroupInfo {
  /**
   * 网关分组ID
   */
  GroupId?: string
  /**
   * 节点配置
   */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig
  /**
   * 绑定时间
   */
  BindTime?: string
  /**
   * 网关分组名称
   */
  GroupName?: string
  /**
   * 绑定状态
   */
  Status?: string
}

/**
 * DescribeGovernanceServiceContractVersions返回参数结构体
 */
export interface DescribeGovernanceServiceContractVersionsResponse {
  /**
   * 服务契约版本列表
   */
  GovernanceServiceContractVersions?: Array<GovernanceServiceContractVersion>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 目标服务实例实例标签信息
 */
export interface RoutingDestinationRuleLabel {
  /**
   * 标签键
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelKey?: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
  /**
   * 表达式类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelType?: string
  /**
   * 值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueType?: string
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
 * ModifyConfigFiles返回参数结构体
 */
export interface ModifyConfigFilesResponse {
  /**
   * 修改是否成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeAllConfigFileTemplates返回参数结构体
 */
export interface DescribeAllConfigFileTemplatesResponse {
  /**
   * 数据总数量
   */
  TotalCount?: number
  /**
   * 配置文件模板列表
   */
  ConfigFileTemplates?: Array<ConfigFileTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 配置文件标签
 */
export interface ConfigFileGroupTag {
  /**
   * key-value 键
   */
  Key?: string
  /**
   * key-value 值
   */
  Value?: string
}

/**
 * DescribeConfigFileReleaseVersions请求参数结构体
 */
export interface DescribeConfigFileReleaseVersionsRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 配置分组
   */
  Group?: string
  /**
   * 文件名称
   */
  FileName?: string
  /**
   * 配置文件ID
   */
  ConfigFileId?: string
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
 * 服务契约版本信息
 */
export interface GovernanceServiceContractVersion {
  /**
   * 契约版本
   */
  Version?: string
  /**
   * 契约名称
   */
  Name?: string
  /**
   * 唯一名称
   */
  Key?: string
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
 * CreateCloudNativeAPIGatewayConsumerGroup请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayConsumerGroupRequest {
  /**
   * 网关实例id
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
 * ModifyCloudNativeAPIGatewayRouteRateLimit请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayRouteRateLimitRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 路由id，或路由名称。
不支持“未命名”
   */
  Id: string
  /**
   * 限流配置
   */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail
}

/**
 * Kong网关主动健康检查配置
 */
export interface KongActiveHealthCheck {
  /**
   * <p>主动健康检查健康探测间隔，单位：秒，0表示不开启</p>
   */
  HealthyInterval?: number
  /**
   * <p>主动健康检查异常探测间隔，单位：秒，0表示不开启</p>
   */
  UnHealthyInterval?: number
  /**
   * <p>在 GET HTTP 请求中使用的路径，以作为主动运行状况检查的探测器运行。默认： ”/”。</p>
   */
  HttpPath?: string
  /**
   * <p>GET HTTP 请求的超时时间，单位：秒。默认 60。</p>
   */
  Timeout?: number
  /**
   * <p>Host头</p>
   */
  HostHeader?: string
}

/**
 * 云原生网关限流插件外部redis配置
 */
export interface ExternalRedis {
  /**
   * redis ip
   */
  RedisHost: string
  /**
   * redis密码
   */
  RedisPassword: string
  /**
   * redis端口
   */
  RedisPort: number
  /**
   * 超时时间  ms
   */
  RedisTimeout: number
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
   * 网关ID
   */
  GatewayId: string
  /**
   * 证书id
   */
  Id: string
  /**
   * 证书名称，即将废弃
   * @deprecated
   */
  Name?: string
  /**
   * 证书私钥，CertSource为native时必填。
   */
  Key?: string
  /**
   * 证书pem格式，CertSource为native时必填。
   */
  Crt?: string
  /**
   * 绑定的域名，即将废弃
   * @deprecated
   */
  BindDomains?: Array<string>
  /**
   * ssl平台证书 Id，CertSource为ssl时必填。
   */
  CertId?: string
  /**
   * 证书来源
- ssl (ssl平台证书)，默认值
- native (kong自定义证书) 

   */
  CertSource?: string
}

/**
 * DeleteGovernanceAliases返回参数结构体
 */
export interface DeleteGovernanceAliasesResponse {
  /**
   * 创建是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 治理中心服务信息。
 */
export interface GovernanceService {
  /**
   * <p>服务名称。</p>
   */
  Name?: string
  /**
   * <p>命名空间名称。</p>
   */
  Namespace?: string
  /**
   * <p>元数据信息数组。</p>
   */
  Metadatas?: Array<Metadata>
  /**
   * <p>描述信息。</p>
   */
  Comment?: string
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>修改时间。</p>
   */
  ModifyTime?: string
  /**
   * <p>服务所属部门。</p>
   */
  Department?: string
  /**
   * <p>服务所属业务。</p>
   */
  Business?: string
  /**
   * <p>健康服务实例数</p>
   */
  HealthyInstanceCount?: number
  /**
   * <p>服务实例总数</p>
   */
  TotalInstanceCount?: number
  /**
   * <p>服务ID</p>
   */
  Id?: string
  /**
   * <p>是否可以编辑</p>
   */
  Editable?: boolean
  /**
   * <p>可以编辑该资源的用户ID</p>
   */
  UserIds?: Array<string>
  /**
   * <p>可以编辑该资源的用户组ID</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>移除可以编辑该资源的用户ID</p>
   */
  RemoveUserIds?: Array<string>
  /**
   * <p>移除可以编辑该资源的用户组ID</p>
   */
  RemoveGroupIds?: Array<string>
  /**
   * <p>该服务对哪些命名空间可见</p>
   */
  ExportTo?: Array<string>
  /**
   * <p>该服务信息摘要签名</p>
   */
  Revision?: string
  /**
   * <p>是否开启同步到全局注册中心</p>
   */
  SyncToGlobalRegistry?: boolean
  /**
   * <p>隔离实例数</p>
   */
  IsolateInstanceCount?: number
  /**
   * <p>服务健康状态</p>
   */
  ServiceStatus?: number
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>0： 微服务（默认）</li><li>1： MCP Server</li><li>2： AI Agent</li></ul>
   */
  Type?: number
  /**
   * <p>服务元数据</p>
   */
  ExtendedMetadata?: Array<ExtendedMetadata>
}

/**
 * DeleteAutoScalerResourceStrategy请求参数结构体
 */
export interface DeleteAutoScalerResourceStrategyRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略ID
   */
  StrategyId: string
}

/**
 * DescribePublicNetwork请求参数结构体
 */
export interface DescribePublicNetworkRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 网关分组ID
   */
  GroupId: string
  /**
   * 网络ID
   */
  NetworkId: string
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
 * CreateGovernanceInstances返回参数结构体
 */
export interface CreateGovernanceInstancesResponse {
  /**
   * <p>创建是否成功。</p>
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * <p>无</p>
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
 * 创建云原生网关服务结果
 */
export interface CreateGatewayServiceResult {
  /**
   * 网关服务ID
   */
  ServiceId?: string
}

/**
 * 根据公网IP查询云原生网关实例信息出参
 */
export interface DescribeInstanceInfoByIpResult {
  /**
   * 实例id
   */
  GatewayId?: string
  /**
   * 分组id
   */
  GroupId?: string
}

/**
 * CreateGovernanceLaneGroups返回参数结构体
 */
export interface CreateGovernanceLaneGroupsResponse {
  /**
   * 是否创建成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 新增Location字段，展示zone/region/campus
 */
export interface Location {
  /**
   * 大区
   */
  Region?: string
  /**
   * 可用区
   */
  Zone?: string
  /**
   * 机房
   */
  Campus?: string
}

/**
 * 查询跨域配置出参
 */
export interface DescribeKongCORSResult {
  /**
   * 资源类型
   */
  SourceType?: string
  /**
   * 资源id
   */
  SourceId?: string
  /**
   * 是否启用
   */
  Enabled?: boolean
  /**
   * 跨域 Origins
   */
  Origins?: Array<string>
  /**
   * 跨域 Headers
   */
  Headers?: Array<string>
  /**
   * 跨域 Methods
   */
  Methods?: Array<string>
  /**
   * 跨域 ExposedHeaders
   */
  ExposedHeaders?: Array<string>
  /**
   * 跨域OPTIONS请求缓存时间
   */
  MaxAge?: number
  /**
   * 跨域请求是否允许携带身份信息
   */
  Credentials?: boolean
  /**
   * 跨域请求是否透传后端
   */
  PreFlightContinue?: boolean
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
 * ModifyCloudNativeAPIGatewayCanaryRule请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayCanaryRuleRequest {
  /**
   * 网关 ID
   */
  GatewayId: string
  /**
   * 服务 ID
   */
  ServiceId: string
  /**
   * 优先级，同一个服务的灰度规则优先级是唯一的
   */
  Priority?: number
  /**
   * 灰度规则配置
   */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule
  /**
   * 灰度规则配置列表，如果配置了此参数，将以此参数为准，忽略Priority和CanaryRule参数
   */
  CanaryRuleList?: Array<CanaryPriorityRule>
}

/**
 * DescribeCloudNativeAPIGatewayPorts返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayPortsResponse {
  /**
   * 云原生API网关实例协议端口列表响应结果
   */
  Result?: DescribeGatewayInstancePortResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 网关服务信息匹配条件
 */
export interface TSEGatewaySelector {
  /**
   * 网关引擎实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  GatewayId: string
  /**
   * 网关服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  Services?: Array<string>
}

/**
 * 按标签 K:V 过滤条件（关联需求：路由/服务标签分组管理）
 */
export interface TagKVFilter {
  /**
   * <p>标签 Key，长度 1~64</p>
   */
  TagKey: string
  /**
   * <p>标签 Value，长度 1~128</p>
   */
  TagValue: string
}

/**
 * DeleteGovernanceNamespaces请求参数结构体
 */
export interface DeleteGovernanceNamespacesRequest {
  /**
   * tse 实例 id。
   */
  InstanceId: string
  /**
   * 命名空间信息。
   */
  GovernanceNamespaces: Array<GovernanceNamespaceInput>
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
 * DescribeCloudNativeAPIGatewayConfig返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayConfigResponse {
  /**
   * 获取云原生API网关响应结果。
   */
  Result?: DescribeCloudNativeAPIGatewayConfigResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * CreateCloudNativeAPIGatewayRoute返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 泳道流量灰度规则
 */
export interface TrafficGray {
  /**
   * 流量灰度规则，按比例灰度或预热方式
   */
  Mode?: string
  /**
   * 按比例灰度的百分比值1-100
   */
  Percent?: number
  /**
   * 预热的间隔
   */
  IntervalSecond?: number
  /**
   * 预热的曲度
   */
  Curvature?: number
}

/**
 * DeleteConfigFiles返回参数结构体
 */
export interface DeleteConfigFilesResponse {
  /**
   * 修改是否成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 引擎地域配置详情
 */
export interface EngineRegionInfo {
  /**
   * 引擎节点所在地域
   */
  EngineRegion: string
  /**
   * 此地域节点分配数量
   */
  Replica: number
  /**
   * 集群网络信息
   */
  VpcInfos: Array<VpcInfo>
  /**
   * Polaris: 是否为主地域
Zookeeper: 是否为Leader固定地域
   */
  MainRegion?: boolean
  /**
   * 引擎规格ID
   */
  SpecId?: string
}

/**
 * 配置发布删除
 */
export interface ConfigFileReleaseDeletion {
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 配置分组
   */
  Group?: string
  /**
   * 文件名称
   */
  FileName?: string
  /**
   * 发布版本
   */
  ReleaseVersion?: string
  /**
   * 配置发布ID
   */
  Id?: number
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
 * DescribeCloudNativeAPIGatewayServiceRateLimit返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServiceRateLimitResponse {
  /**
   * 获取云原生网关限流插件(服务)
   */
  Result?: CloudNativeAPIGatewayRateLimitDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyGovernanceNamespaces请求参数结构体
 */
export interface ModifyGovernanceNamespacesRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 命名空间信息。
   */
  GovernanceNamespaces: Array<GovernanceNamespaceInput>
}

/**
 * ModifyGovernanceAlias返回参数结构体
 */
export interface ModifyGovernanceAliasResponse {
  /**
   * 创建是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取云原生API网关实例策略绑定网关分组列表响应结果。
 */
export interface ListCloudNativeAPIGatewayStrategyBindingGroupInfoResult {
  /**
   * 数量
   */
  TotalCount: number
  /**
   * 云原生API网关实例策略绑定网关分组列表
   */
  GroupInfos: Array<CloudNativeAPIGatewayStrategyBindingGroupInfo>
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
 * DeleteGovernanceInstancesByHost请求参数结构体
 */
export interface DeleteGovernanceInstancesByHostRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 要删除的服务实例信息。
   */
  GovernanceInstances: Array<GovernanceInstanceUpdate>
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
 * CreateCloudNativeAPIGatewayRouteRateLimit返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayRouteRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGateways返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewaysResponse {
  /**
   * <p>获取云原生API网关实例列表响应结果。</p>
   */
  Result?: ListCloudNativeAPIGatewayResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateGovernanceNamespaces返回参数结构体
 */
export interface CreateGovernanceNamespacesResponse {
  /**
   * 操作是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayServices返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServicesResponse {
  /**
   * <p>无</p>
   */
  Result?: KongServices
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生网关健康检查配置
 */
export interface UpstreamHealthCheckConfig {
  /**
   * 开启主动健康检查
   */
  EnableActiveHealthCheck?: boolean
  /**
   * 主动健康检查配置
   */
  ActiveHealthCheck?: KongActiveHealthCheck
  /**
   * 开启被动健康检查
   */
  EnablePassiveHealthCheck?: boolean
  /**
   * 被动健康检查配置
   */
  PassiveHealthCheck?: KongPassiveHealthCheck
  /**
   * 连续健康阈值，单位：次
   */
  Successes?: number
  /**
   * 连续异常阈值，单位：次
   */
  Failures?: number
  /**
   * 超时阈值，单位：次
   */
  Timeouts?: number
  /**
   * 健康HTTP状态码
   */
  HealthyHttpStatuses?: Array<number | bigint>
  /**
   * 异常HTTP状态码
   */
  UnhealthyHttpStatuses?: Array<number | bigint>
  /**
   * 健康检查监控上报的数据屏蔽权重为0的节点
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  IgnoreZeroWeightNodes?: boolean
  /**
   * 健康检查支持权重为0节点
   */
  ZeroWeightHeathCheck?: boolean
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
 * 实例鉴权信息
 */
export interface SourceInstanceAuth {
  /**
   * 用户名
   */
  Username?: string
  /**
   * 账户密码
   */
  Password?: string
  /**
   * 访问凭据 token
   */
  AccessToken?: string
}

/**
 * DeleteAutoScalerResourceStrategy返回参数结构体
 */
export interface DeleteAutoScalerResourceStrategyResponse {
  /**
   * 是否成功
   */
  Result: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOneCloudNativeAPIGatewayService请求参数结构体
 */
export interface DescribeOneCloudNativeAPIGatewayServiceRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名字，或服务ID
   */
  Name: string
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
 * DeleteGovernanceAliases请求参数结构体
 */
export interface DeleteGovernanceAliasesRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 服务别名列表
   */
  GovernanceAliases: Array<GovernanceAlias>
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
 * CreateOrModifyCloudNativeAPIGatewayIPRestriction请求参数结构体
 */
export interface CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
  /**
   * 是否启用插件
   */
  Enabled: boolean
  /**
   * 访问控制类型：whiteList｜blackList
   */
  RestrictionType: string
  /**
   * cidr｜ip
   */
  AddressList: Array<string>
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
 * 云原生网关限流插件自定义响应
 */
export interface RateLimitResponse {
  /**
   * 自定义响应体
   */
  Body?: string
  /**
   * Headers
   */
  Headers?: Array<KVMapping>
  /**
   * http状态码
   */
  HttpStatus?: number
}

/**
 * DescribeWafDomains请求参数结构体
 */
export interface DescribeWafDomainsRequest {
  /**
   * 网关ID
   */
  GatewayId: string
}

/**
 * ModifyUpstreamNodeStatus返回参数结构体
 */
export interface ModifyUpstreamNodeStatusResponse {
  /**
   * 是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OpenWafProtection返回参数结构体
 */
export interface OpenWafProtectionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeCloudNativeAPIGatewayRouteRateLimit返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayRouteRateLimitResponse {
  /**
   * 获取云原生网关限流插件(路由)
   */
  Result?: CloudNativeAPIGatewayRateLimitDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteConfigFileGroup请求参数结构体
 */
export interface DeleteConfigFileGroupRequest {
  /**
   * tse 实例 id。
   */
  InstanceId: string
  /**
   * 命名空间
   */
  Namespace: string
  /**
   * 组
   */
  Group: string
}

/**
 * kong证书列表
 */
export interface KongCertificatesList {
  /**
   * 证书列表总数
   */
  Total?: number
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertificatesList?: Array<KongCertificatesPreview>
  /**
   * 证书列表总页数
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Pages?: number
}

/**
 * 云原生网关限流插件Qps阈值
 */
export interface QpsThreshold {
  /**
   * 阈值
   */
  Max: number
  /**
   * qps阈值控制维度,包含:second、minute、hour、day、month、year
   */
  Unit: string
}

/**
 * CreateCloudNativeAPIGatewayCanaryRule请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayCanaryRuleRequest {
  /**
   * 网关 ID
   */
  GatewayId: string
  /**
   * 服务 ID
   */
  ServiceId: string
  /**
   * 灰度规则配置
   */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule
  /**
   * 灰度规则配置列表，如果配置了此参数，将以此参数为准，忽略CanaryRule参数
   */
  CanaryRuleList?: Array<CloudNativeAPIGatewayCanaryRule>
}

/**
 * OpenWafProtection请求参数结构体
 */
export interface OpenWafProtectionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   *  防护资源的类型。
- Global  实例
- Service  服务
- Route  路由
- Object  对象（接口暂不支持）
   */
  Type: string
  /**
   * 当资源类型 Type 是 Service 或 Route 的时候，传入的服务或路由的列表
   */
  List?: Array<string>
}

/**
 * 治理中心实例信息。
 */
export interface GovernanceInstance {
  /**
   * 实例id。
   */
  Id?: string
  /**
   * 实例所在服务名。
   */
  Service?: string
  /**
   * 实例所在命名空间名。
   */
  Namespace?: string
  /**
   * 实例ip地址。
   */
  Host?: string
  /**
   * 实例端口信息。
   */
  Port?: number
  /**
   * 通信协议。
   */
  Protocol?: string
  /**
   * 版本信息。
   */
  Version?: string
  /**
   * 负载均衡权重。
   */
  Weight?: number
  /**
   * 是否开启健康检查。
   */
  EnableHealthCheck?: boolean
  /**
   * 实例是否健康。
   */
  Healthy?: boolean
  /**
   * 实例是否隔离。
   */
  Isolate?: boolean
  /**
   * 实例创建时间。
   */
  CreateTime?: string
  /**
   * 实例修改时间。
   */
  ModifyTime?: string
  /**
   * 元数据数组。
   */
  Metadatas?: Array<Metadata>
  /**
   * 上报心跳间隔。
   */
  Ttl?: number
  /**
   * 版本信息。
   */
  InstanceVersion?: string
  /**
   * 状态信息
   */
  HealthStatus?: string
  /**
   * 描述
   */
  Comment?: string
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
 * DescribeCloudNativeAPIGatewayRoutes请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayRoutesRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>翻页单页查询限制数量[0,1000], 默认值0</p>
   */
  Limit?: number
  /**
   * <p>翻页单页偏移量，默认值0</p>
   */
  Offset?: number
  /**
   * <p>按服务 ID 查询路由。</p>
   */
  ServiceId?: string
  /**
   * <p>服务的名字，精确匹配</p>
   */
  ServiceName?: string
  /**
   * <p>路由的名字，精确匹配</p>
   */
  RouteName?: string
  /**
   * <p>过滤条件，多个过滤条件之间是与的关系，支持 name, path, host, method, service, protocol</p>
   */
  Filters?: Array<ListFilter>
  /**
   * <p>路由类型</p>
   */
  RouteTypes?: Array<string>
  /**
   * <p>是否将灰度规则可能带来的路由排在原始路由前</p>
   */
  GrayRoutesFirst?: boolean
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>DESC： 降序</li><li>ASC： 升序</li></ul>
   */
  OrderType?: string
  /**
   * <p>按标签 ID 过滤路由（AND 语义，需同时命中所有传入的 tag），最多 10 个。关联需求：路由/服务标签分组管理</p>
   */
  TagIds?: Array<number | bigint>
  /**
   * <p>按标签 K:V 过滤路由（AND 语义，前端下拉直传场景），最多 10 个。与 TagIds 同时传时取交集</p>
   */
  TagFilters?: Array<TagKVFilter>
  /**
   * <p>按路由名称或路由 ID 模糊查询。</p>
   */
  RouteNameOrID?: string
}

/**
 * CreateEngine返回参数结构体
 */
export interface CreateEngineResponse {
  /**
   * <p>引擎实例 ID</p>
   */
  InstanceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 配置文件组
 */
export interface ConfigFileGroup {
  /**
   * 配置文件组id
   */
  Id?: number
  /**
   * 配置文件组名称
   */
  Name?: string
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 备注
   */
  Comment?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 创建者
   */
  CreateBy?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 修改者
   */
  ModifyBy?: string
  /**
   * 文件数
   */
  FileCount?: number
  /**
   * 关联用户，link_users
   */
  UserIds?: Array<string>
  /**
   * 组id，link_groups
   */
  GroupIds?: Array<string>
  /**
   * remove_link_users
   */
  RemoveUserIds?: Array<string>
  /**
   * remove_link_groups
   */
  RemoveGroupIds?: Array<string>
  /**
   * 是否可编辑
   */
  Editable?: boolean
  /**
   * 归属者
   */
  Owner?: string
  /**
   * 部门
   */
  Department?: string
  /**
   * 业务
   */
  Business?: string
  /**
   * 配置文件组标签
   */
  ConfigFileGroupTags?: Array<ConfigFileGroupTag>
}

/**
 * 获取网关节点信息
 */
export interface DescribeCloudNativeAPIGatewayNodesResult {
  /**
   * 获取云原生API网关节点列表响应结果。
   */
  TotalCount: number
  /**
   * 云原生API网关节点列表。
   */
  NodeList: Array<CloudNativeAPIGatewayNode>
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
 * DescribeNacosServerInterfaces请求参数结构体
 */
export interface DescribeNacosServerInterfacesRequest {
  /**
   * 实例id
   */
  InstanceId?: string
  /**
   * 返回的列表个数
   */
  Limit?: number
  /**
   * 返回的列表起始偏移量
   */
  Offset?: number
}

/**
 * AgentSkill AI Agent 技能定义
 */
export interface AgentSkill {
  /**
   * <p>agentID</p>
   */
  Id?: string
  /**
   * <p>skill名称</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<string>
  /**
   * <p>样例</p>
   */
  Examples?: Array<string>
  /**
   * <p>输入模式</p>
   */
  InputModes?: Array<string>
  /**
   * <p>输出模式</p>
   */
  OutputModes?: Array<string>
  /**
   * <p>版本</p>
   */
  Version?: string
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
 * DescribeCloudNativeAPIGatewayCORS返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCORSResponse {
  /**
   * 出参
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: DescribeKongCORSResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
  /**
   * <p>网络延迟探测间隔</p><p>单位：毫秒</p>
   */
  ProbeIntervalMs?: number
  /**
   * <p>网络延迟探测超时时间</p><p>单位：毫秒</p>
   */
  ProbeTimeoutMs?: number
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
 * DescribeSREInstances请求参数结构体
 */
export interface DescribeSREInstancesRequest {
  /**
   * 请求过滤参数
   */
  Filters?: Array<Filter>
  /**
   * 翻页单页查询限制数量[0,1000], 默认值0
   */
  Limit?: number
  /**
   * 翻页单页偏移量，默认值0
   */
  Offset?: number
  /**
   * 查询类型
   */
  QueryType?: string
  /**
   * 调用方来源
   */
  QuerySource?: string
}

/**
 * 泳道入口信息
 */
export interface LaneTrafficEntry {
  /**
   *    // type == "polarismesh.cn/gateway/tse-gateway, 则 selector 为 TSEGatewaySelector
   // type == "polarismesh.cn/gateway/spring-cloud-gateway", 则 selector 为 ServiceGatewaySelector
   // type == "polarismesh.cn/service, 则 selector 为 ServiceSelector
注意：此字段可能返回 null，表示取不到有效值。
   */
  EntryType?: string
  /**
   * TSE云原生网关选择器
注意：此字段可能返回 null，表示取不到有效值。
   */
  TSEGatewaySelector?: TSEGatewaySelector
  /**
   * 微服务网关选择器
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGatewaySelector?: ServiceGatewaySelector
  /**
   * 普通微服务选择器
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceSelector?: ServiceSelector
}

/**
 * DescribeCloudNativeAPIGatewayInfoByIp请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayInfoByIpRequest {
  /**
   * 云原生网关的公网ip
   */
  PublicNetworkIP: string
}

/**
 * DescribeZookeeperReplicas返回参数结构体
 */
export interface DescribeZookeeperReplicasResponse {
  /**
   * 注册引擎实例副本信息
   */
  Replicas?: Array<ZookeeperReplica>
  /**
   * 副本个数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyConfigFileGroup请求参数结构体
 */
export interface ModifyConfigFileGroupRequest {
  /**
   * tse实例id
   */
  InstanceId: string
  /**
   * 配置文件组
   */
  ConfigFileGroup: ConfigFileGroup
}

/**
 * DescribePublicAddressConfig返回参数结构体
 */
export interface DescribePublicAddressConfigResponse {
  /**
   * 公网地址信息
   */
  Result?: DescribePublicAddressConfigResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * PublishConfigFiles请求参数结构体
 */
export interface PublishConfigFilesRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 配置文件发布
   */
  ConfigFileReleases: ConfigFileRelease
  /**
   * 控制开启校验配置版本是否已经存在
   */
  StrictEnable?: boolean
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
 * DescribeConfigFileReleaseHistories请求参数结构体
 */
export interface DescribeConfigFileReleaseHistoriesRequest {
  /**
   * <p>TSE实例id</p>
   */
  InstanceId: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>组</p>
   */
  Group?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>发布历史记录id，用于分页优化，一般指定 EndId，就不用指定 Offset，否则分页可能不连续</p>
   */
  EndId?: number
  /**
   * <p>配置文件ID</p>
   */
  ConfigFileId?: string
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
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
   * 云原生API网关名字, 最多支持60个字符。
   */
  Name?: string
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
   * 是否开启实例删除保护,默认false
   */
  DeleteProtect?: boolean
}

/**
 * 泳道组
 */
export interface GovernanceLaneGroup {
  /**
   * 泳道名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 泳道组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: string
  /**
   * 泳道入口服务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrafficEntries?: Array<LaneTrafficEntry>
  /**
   * 泳道服务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Destinations?: Array<GovernanceServiceDestination>
  /**
   * 泳道组描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 该泳道组下的所有泳道规则列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rules?: Array<GovernanceLaneRule>
  /**
   * 规则内容摘要
注意：此字段可能返回 null，表示取不到有效值。
   */
  Revision?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 规则一致性状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Consistency?: string
}

/**
 * DescribeNativeGatewayServerGroups返回参数结构体
 */
export interface DescribeNativeGatewayServerGroupsResponse {
  /**
   * 分组列表信息
   */
  Result?: NativeGatewayServerGroups
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNativeGatewayServerGroup返回参数结构体
 */
export interface ModifyNativeGatewayServerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteCloudNativeAPIGatewayConsumerGroup返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNativeGatewayServiceSources返回参数结构体
 */
export interface DescribeNativeGatewayServiceSourcesResponse {
  /**
   * 总实例数
   */
  Total?: number
  /**
   * 服务来源实例列表
   */
  List?: Array<NativeGatewayServiceSourceItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取云原生API网关实例列表响应结果。
 */
export interface ListCloudNativeAPIGatewayResult {
  /**
   * 总数。
   */
  TotalCount: number
  /**
   * 云原生API网关实例列表。
   */
  GatewayList: Array<DescribeCloudNativeAPIGatewayResult>
}

/**
 * CreateCloudNativeAPIGatewayService返回参数结构体
 */
export interface CreateCloudNativeAPIGatewayServiceResponse {
  /**
   * 网关服务创建结果
   */
  Result?: CreateGatewayServiceResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyGovernanceLaneGroups返回参数结构体
 */
export interface ModifyGovernanceLaneGroupsResponse {
  /**
   * 是否创建成功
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
 * DeleteCloudNativeAPIGatewayRouteRateLimit返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayRouteRateLimitResponse {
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
 * CreateOrModifyCloudNativeAPIGatewayCORS返回参数结构体
 */
export interface CreateOrModifyCloudNativeAPIGatewayCORSResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConfigFileGroups请求参数结构体
 */
export interface DescribeConfigFileGroupsRequest {
  /**
   * tse实例id
   */
  InstanceId: string
  /**
   * 根据命名空间过滤
   */
  Namespace?: string
  /**
   * 根据配置文件组名过滤
   */
  Group?: string
  /**
   * 根据配置文件组名过滤
   */
  FileName?: string
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
}

/**
 * CreateGovernanceNamespaces请求参数结构体
 */
export interface CreateGovernanceNamespacesRequest {
  /**
   * tse 实例id。
   */
  InstanceId: string
  /**
   * 命名空间信息。
   */
  GovernanceNamespaces: Array<GovernanceNamespaceInput>
}

/**
 * ModifyCloudNativeAPIGatewayRoute请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayRouteRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>所属服务的ID</p>
   */
  ServiceID: string
  /**
   * <p>路由的ID，实例级别唯一</p>
   */
  RouteID: string
  /**
   * <p>路由的名字，实例级别唯一，可以不提供</p>
   */
  RouteName?: string
  /**
   * <p>路由的方法，其中方法可选值：</p><ul><li>GET</li><li>POST</li><li>DELETE</li><li>PUT</li><li>OPTIONS</li><li>PATCH</li><li>HEAD</li><li>ANY</li><li>TRACE</li><li>COPY</li><li>MOVE</li><li>PROPFIND</li><li>PROPPATCH</li><li>MKCOL</li><li>LOCK</li><li>UNLOCK</li></ul>
   */
  Methods?: Array<string>
  /**
   * <p>路由的域名</p>
   */
  Hosts?: Array<string>
  /**
   * <p>路由的路径</p>
   */
  Paths?: Array<string>
  /**
   * <p>路由的协议，可选</p><ul><li>https</li><li>http</li></ul>
   */
  Protocols?: Array<string>
  /**
   * <p>转发到后端时是否保留Host</p>
   */
  PreserveHost?: boolean
  /**
   * <p>https重定向状态码</p>
   */
  HttpsRedirectStatusCode?: number
  /**
   * <p>转发到后端时是否StripPath</p>
   */
  StripPath?: boolean
  /**
   * <p>是否开启强制HTTPS</p>
   * @deprecated
   */
  ForceHttps?: boolean
  /**
   * <p>四层匹配的目的端口</p>
   */
  DestinationPorts?: Array<number | bigint>
  /**
   * <p>路由的Headers</p>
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
   * <p>增加优先级</p>
   */
  RegexPriority?: number
  /**
   * <p>querysring参数</p>
   */
  QueryStringParameters?: Array<KVMapping>
  /**
   * <p>路由级超时时间，单位ms</p>
   */
  Timeout?: number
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
 * DeleteCloudNativeAPIGatewayIPRestriction请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayIPRestrictionRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 访问控制插件绑定的资源类型：route|service
   */
  SourceType: string
  /**
   * 路由或服务的id
   */
  SourceId: string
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
 * CreateGovernanceAlias返回参数结构体
 */
export interface CreateGovernanceAliasResponse {
  /**
   * 创建是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云原生API网关节点配置。
 */
export interface CloudNativeAPIGatewayNodeConfig {
  /**
   * 节点配置, 1c2g|2c4g|4c8g|8c16g。
   */
  Specification: string
  /**
   * 节点数量，2-9。
   */
  Number: number
}

/**
 * DeleteConfigFileGroup返回参数结构体
 */
export interface DeleteConfigFileGroupResponse {
  /**
   * 是否删除成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 发布详情
 */
export interface ConfigFilePublishInfo {
  /**
   * 发布名称
   */
  ReleaseName?: string
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 发布组
   */
  Group?: string
  /**
   * 文件名
   */
  FileName?: string
  /**
   * 内容
   */
  Content?: string
  /**
   * 描述
   */
  Comment?: string
  /**
   * 格式
   */
  Format?: string
  /**
   * 创建者
   */
  CreateBy?: string
  /**
   * 修改者
   */
  ModifyBy?: string
  /**
   * 标签
   */
  Tags?: Array<ConfigFileTag>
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
   * 消费者组ID
   */
  ConsumerGroupId: string
  /**
   * <p>调用业务来源，可选 Legacy 或 CustomOrganization；省略或空串按 Legacy。Legacy 保持原行为，CustomOrganization 用于自定义组织架构。该字段不替代鉴权，不改变资源归属，不覆盖 RequestSource。来源保存在操作记录请求内容中。</p>
   */
  OperationSource?: string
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
 * DescribeGovernanceAliases请求参数结构体
 */
export interface DescribeGovernanceAliasesRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 服务别名所指向的服务名。
   */
  Service?: string
  /**
   * 服务别名所指向的命名空间名。
   */
  Namespace?: string
  /**
   * 服务别名。
   */
  Alias?: string
  /**
   * 服务别名命名空间。
   */
  AliasNamespace?: string
  /**
   * 服务别名描述。
   */
  Comment?: string
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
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
 * ModifyCloudNativeAPIGatewayService返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayServiceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务扩展元数据
 */
export interface ExtendedMetadata {
  /**
   * <p>枚举类型</p>
   */
  Type?: string
  /**
   * <p>agent参数</p>
   */
  AgentSkill?: AgentSkill
}

/**
 * nacos服务端接口列表，用于云监控
 */
export interface NacosServerInterface {
  /**
   * 接口名
   */
  Interface?: string
}

/**
 * DescribeInstanceTagInfos请求参数结构体
 */
export interface DescribeInstanceTagInfosRequest {
  /**
   * 实例ID
   */
  InstanceId: string
}

/**
 * 治理中心命名空间输入参数
 */
export interface GovernanceNamespaceInput {
  /**
   * <p>命名空间名。</p>
   */
  Name: string
  /**
   * <p>描述信息。</p>
   */
  Comment?: string
  /**
   * <p>新增的可以操作此命名空间的用户ID列表</p>
   */
  UserIds?: Array<string>
  /**
   * <p>新增的可以操作此命名空间的用户组ID列表</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>移除可以操作此命名空间的用户ID列表</p>
   */
  RemoveUserIds?: Array<string>
  /**
   * <p>移除可以操作此命名空间的用户组ID列表</p>
   */
  RemoveGroupIds?: Array<string>
  /**
   * <p>该命名空间下的服务对哪些命名空间下可见，<br>1、为空或者不填写，表示仅当前命名空间可见<br>2、列表内容仅一个元素，且为字符 *，表示所有命名空间可见（包括新增）<br>3、列表内容为部份命名空间名称，则只对这些命名空间下可见</p>
   */
  ServiceExportTo?: Array<string>
  /**
   * <p>是否开启同步到全局注册中心</p>
   */
  SyncToGlobalRegistry?: boolean
}

/**
 * DeleteGovernanceServices返回参数结构体
 */
export interface DeleteGovernanceServicesResponse {
  /**
   * 删除服务结果。
   */
  Result?: boolean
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
 * DeleteCloudNativeAPIGatewayCertificate返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCertificateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudNativeAPIGatewayCanaryRule请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayCanaryRuleRequest {
  /**
   * 网关 ID
   */
  GatewayId: string
  /**
   * 服务 ID
   */
  ServiceId: string
  /**
   * 优先级
   */
  Priority?: number
  /**
   * 优先级列表，如果配置了此参数，将以此参数为准，忽略Priority参数
   */
  PriorityList?: Array<number | bigint>
}

/**
 * 网关实例协议端口列表
 */
export interface GatewayInstanceSchemeAndPorts {
  /**
   * 端口协议，可选HTTP、HTTPS、TCP和UDP
   */
  Scheme?: string
  /**
   * 端口列表
   */
  PortList?: Array<number | bigint>
}

/**
 * 创建kong客户端公网结果
 */
export interface CreatePublicNetworkResult {
  /**
   * 网关实例ID
   */
  GatewayId?: string
  /**
   * 分组ID
   */
  GroupId?: string
  /**
   * 客户端公网网络ID
   */
  NetworkId?: string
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
 * DescribeNativeGatewayServiceSources请求参数结构体
 */
export interface DescribeNativeGatewayServiceSourcesRequest {
  /**
   * 网关实例ID
   */
  GatewayID: string
  /**
   * 单页条数，最大100
   */
  Limit: number
  /**
   * 分页偏移量
   */
  Offset: number
  /**
   * 服务来源ID
   */
  SourceID?: string
  /**
   * 服务来源实例名称，模糊搜索
   */
  SourceName?: string
  /**
   * 微服务引擎类型：TSE-Nacos｜TSE-Consul｜TSE-PolarisMesh｜Customer-Nacos｜Customer-Consul｜Customer-PolarisMesh
   */
  SourceTypes?: Array<string>
  /**
   * 排序字段类型，当前仅支持SourceName
   */
  OrderField?: string
  /**
   * 排序类型，AES/DESC
   */
  OrderType?: string
}

/**
 * CLB多可用区信息
 */
export interface CLBMultiRegion {
  /**
   * 是否启用多可用区
   */
  CLBMultiZoneFlag?: boolean
  /**
   * 主可用区信息
   */
  CLBMasterZone?: string
  /**
   * 备可用区信息
   */
  CLBSlaveZone?: string
}

/**
 * CreateWafDomains返回参数结构体
 */
export interface CreateWafDomainsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePublicAddressConfig请求参数结构体
 */
export interface DescribePublicAddressConfigRequest {
  /**
   * 网关实例id
   */
  GatewayId: string
  /**
   * 查询该分组的公网信息，不传则查询实例所有的公网负载均衡信息
   */
  GroupId?: string
}

/**
 * CreateConfigFileGroup请求参数结构体
 */
export interface CreateConfigFileGroupRequest {
  /**
   * tse 实例 id
   */
  InstanceId: string
  /**
   * 配置文件组实体
   */
  ConfigFileGroup: ConfigFileGroup
}

/**
 * DescribeCloudNativeAPIGatewayUpstream返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayUpstreamResponse {
  /**
   * 无
   */
  Result?: KongUpstreamList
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
 * 键值对
 */
export interface KVPair {
  /**
   * 键
   */
  Key?: string
  /**
   * 值
   */
  Value?: string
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
 * UpdateUpstreamTargets请求参数结构体
 */
export interface UpdateUpstreamTargetsRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 服务名称或ID
   */
  Name: string
  /**
   * 实例列表
   */
  Targets?: Array<KongTarget>
}

/**
 * DeleteCloudNativeAPIGatewayService返回参数结构体
 */
export interface DeleteCloudNativeAPIGatewayServiceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeConfigFile请求参数结构体
 */
export interface DescribeConfigFileRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 组
   */
  Group?: string
  /**
   * 配置文件名称
   */
  Name?: string
  /**
   * 配置文件Id
   */
  Id?: string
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
   * <p>优先级，默认Medium</p><p>枚举值：</p><ul><li>Low： 低优先级</li><li>Medium： 中优先级</li><li>High： 高优先级</li></ul>
   */
  Priority?: string
  /**
   * <p>消费者描述。最长 200 字符。</p>
   */
  Description?: string
}

/**
 * DeleteNativeGatewayServerGroup请求参数结构体
 */
export interface DeleteNativeGatewayServerGroupRequest {
  /**
   * 网关实例id。
只支持后付费实例
   */
  GatewayId: string
  /**
   * 网关分组id
   */
  GroupId: string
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
 * RollbackConfigFileReleases返回参数结构体
 */
export interface RollbackConfigFileReleasesResponse {
  /**
   * 回滚结果
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 配置文件发布历史
 */
export interface ConfigFileReleaseHistory {
  /**
   * <p>配置文件发布历史记录id</p>
   */
  Id?: number
  /**
   * <p>配置文件发布历史名称</p>
   */
  Name?: string
  /**
   * <p>配置文件发布历史命名空间</p>
   */
  Namespace?: string
  /**
   * <p>配置文件发布历史组</p>
   */
  Group?: string
  /**
   * <p>配置文件发布历史名称</p>
   */
  FileName?: string
  /**
   * <p>配置文件发布历史内容</p>
   */
  Content?: string
  /**
   * <p>配置文件发布历史格式</p>
   */
  Format?: string
  /**
   * <p>配置文件发布历史注释</p>
   */
  Comment?: string
  /**
   * <p>配置文件发布历史Md5</p>
   */
  Md5?: string
  /**
   * <p>配置文件发布历史类型</p>
   */
  Type?: string
  /**
   * <p>配置文件发布历史状态</p>
   */
  Status?: string
  /**
   * <p>配置文件发布历史标签组</p>
   */
  Tags?: Array<ConfigFileTag>
  /**
   * <p>配置文件发布创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>配置文件发布创建者</p>
   */
  CreateBy?: string
  /**
   * <p>配置文件发布修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>配置文件发布修改者</p>
   */
  ModifyBy?: string
  /**
   * <p>发布描述</p>
   */
  ReleaseDescription?: string
  /**
   * <p>原因，用于失败时原因展示</p>
   */
  ReleaseReason?: string
  /**
   * <p>配置文件类型</p>
   */
  ConfigFileSupportedClient?: number
  /**
   * <p>配置文件持久化</p>
   */
  ConfigFilePersistent?: ConfigFilePersistent
}

/**
 * 删除网关实例结果
 */
export interface DeleteNativeGatewayServerGroupResult {
  /**
   * 网关实例id
   */
  GatewayId?: string
  /**
   * 网关分组id
   */
  GroupId?: string
  /**
   * 删除状态
   */
  Status?: string
  /**
   * 任务ID
   */
  TaskId?: string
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
 * DescribeNacosReplicas返回参数结构体
 */
export interface DescribeNacosReplicasResponse {
  /**
   * 引擎实例副本信息
   */
  Replicas?: Array<NacosReplica>
  /**
   * 副本个数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Kong网关被动健康检查配置
 */
export interface KongPassiveHealthCheck {
  /**
   * 后端target协议类型，被动健康检查支持http和tcp，主动健康检查支持http
   */
  Type?: string
}

/**
 * 灰度规则 Priority - Rule
 */
export interface CanaryPriorityRule {
  /**
   * 优先级
   */
  Priority?: number
  /**
   * 灰度规则配置
   */
  CanaryRule?: CloudNativeAPIGatewayCanaryRule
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
 * 私有网络信息
 */
export interface VpcInfo {
  /**
   * Vpc Id
   */
  VpcId: string
  /**
   * 子网ID
   */
  SubnetId: string
  /**
   * 内网访问地址
   */
  IntranetAddress?: string
  /**
   * 负载均衡均衡接入点子网ID
   */
  LbSubnetId?: string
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
 * DescribeGovernanceInstances返回参数结构体
 */
export interface DescribeGovernanceInstancesResponse {
  /**
   * <p>服务实例总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>服务里实例列表。</p>
   */
  Content?: Array<GovernanceInstance>
  /**
   * <p>地域</p>
   */
  Location?: Location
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
 * ModifyGovernanceNamespaces返回参数结构体
 */
export interface ModifyGovernanceNamespacesResponse {
  /**
   * 操作是否成功。
   */
  Result?: boolean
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
 * CreateConfigFile返回参数结构体
 */
export interface CreateConfigFileResponse {
  /**
   * 是否创建成功
   */
  Result?: boolean
  /**
   * 创建的配置文件Id
   */
  ConfigFileId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGateways请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewaysRequest {
  /**
   * <p>返回数量，默认为 20，最大值为 100。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为 0。</p>
   */
  Offset?: number
  /**
   * <p>请求过滤参数，支持按照实例名称、ID和标签键值（Name、GatewayId、Tag）筛选</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>是否按照地域进行过滤</p>
   */
  EnableRegionFilter?: boolean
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
 * 获取云原生API网关实例网络配置结果。
 */
export interface DescribeCloudNativeAPIGatewayConfigResult {
  /**
   * 网关实例ID。
   */
  GatewayId?: string
  /**
   * 分组网络配置列表。
   */
  ConfigList?: Array<CloudNativeAPIGatewayConfig>
  /**
   * 分组子网信息
   */
  GroupSubnetId?: string
  /**
   * 分组VPC信息
   */
  GroupVpcId?: string
  /**
   * 分组ID
   */
  GroupId?: string
}

/**
 * 泳道规则
 */
export interface GovernanceLaneRule {
  /**
   * 泳道规则ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: string
  /**
   * 泳道名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 泳道所属泳道组
注意：此字段可能返回 null，表示取不到有效值。
   */
  LaneGroup?: string
  /**
   * 泳道规则启用状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
  /**
   * 流量标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrafficLabels?: Array<Argument>
  /**
   * 多个流量标签匹配方式
AND：与
OR：或
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrafficMatchMode?: string
  /**
   * 泳道匹配方式
STRICT：严格匹配
PERMISSIVE：宽松匹配
注意：此字段可能返回 null，表示取不到有效值。
   */
  LaneMatchMode?: string
  /**
   * 泳道灰度规则
   */
  TrafficGray?: TrafficGray
  /**
   * 泳道规则描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 泳道标签内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  LaneLabelValue?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 启用时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 泳道规则优先级
注意：此字段可能返回 null，表示取不到有效值。
   */
  Priority?: number
  /**
   * 规则摘要
注意：此字段可能返回 null，表示取不到有效值。
   */
  Revision?: string
}

/**
 * DeleteCloudNativeAPIGatewayService请求参数结构体
 */
export interface DeleteCloudNativeAPIGatewayServiceRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名字，服务ID
   */
  Name: string
  /**
   * 是否同步删除服务上绑定的路由
   */
  DeleteRoutes?: boolean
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
 * 路由规则来源服务的请求规则配置详情
 */
export interface Argument {
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * key值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 匹配条件参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: ArgumentValue
}

/**
 * 查询云原生网关访问控制配置出参
 */
export interface DescribeKongIpRestrictionResult {
  /**
   * 访问控制插件绑定的资源类型：route | service
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceType?: string
  /**
   * 路由或服务的id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceId?: string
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
   * cidr｜ip
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddressList?: Array<string>
}

/**
 * 微服务网关选择器
 */
export interface ServiceGatewaySelector {
  /**
   * 命名空间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace: string
  /**
   * 服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  Service: string
  /**
   * 实例标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Labels?: Array<Label>
}

/**
 * DescribePublicNetwork返回参数结构体
 */
export interface DescribePublicNetworkResponse {
  /**
   * 获取云原生API网关公网详情响应结果。
   */
  Result?: DescribePublicNetworkResult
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
 * Zookeeper的地域额外信息记录
 */
export interface ZookeeperRegionInfo {
  /**
   * 部署架构信息

- SingleRegion: 普通单地域
- MultiRegion: 普通多地域场景
- MasterSlave: 两地域，主备地域场景
   */
  DeployMode?: string
  /**
   * 主地域的额外信息
   */
  MainRegion?: ZookeeperRegionMyIdInfo
  /**
   * 其他地域的额外信息
   */
  OtherRegions?: Array<ZookeeperRegionMyIdInfo>
}

/**
 * DescribeInstanceTagInfos返回参数结构体
 */
export interface DescribeInstanceTagInfosResponse {
  /**
   * 实例ID
   */
  InstanceId?: string
  /**
   * 实例标签集合
   */
  TagInfos?: Array<InstanceTagInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConfigFiles请求参数结构体
 */
export interface DeleteConfigFilesRequest {
  /**
   * TSE实例id
   */
  InstanceId: string
  /**
   * 命名空间
   */
  Namespace?: string
  /**
   * 配置分组名称
   */
  Group?: string
  /**
   * 配置文件名称
   */
  Name?: string
  /**
   * 配置文件Id
   */
  Id?: string
}

/**
 * DescribeGovernanceServices返回参数结构体
 */
export interface DescribeGovernanceServicesResponse {
  /**
   * <p>服务数总量。</p>
   */
  TotalCount?: number
  /**
   * <p>服务信息详情。</p>
   */
  Content?: Array<GovernanceService>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CloseWafProtection返回参数结构体
 */
export interface CloseWafProtectionResponse {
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
 * UpdateCloudNativeAPIGatewaySpec请求参数结构体
 */
export interface UpdateCloudNativeAPIGatewaySpecRequest {
  /**
   * 云原生API网关实例ID。
只支持后付费实例
   */
  GatewayId: string
  /**
   * 网关分组id
   */
  GroupId: string
  /**
   * 网关分组节点规格配置。
   */
  NodeConfig: CloudNativeAPIGatewayNodeConfig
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
 * ModifyNetworkBasicInfo请求参数结构体
 */
export interface ModifyNetworkBasicInfoRequest {
  /**
   * 云原生API网关实例ID。
   */
  GatewayId: string
  /**
   * 分组id
   */
  GroupId: string
  /**
   * 网络类型：
- Open 公网ipv4
- Open-IPv6 公网ipv6
- Internal 内网
   */
  NetworkType: string
  /**
   * ip地址
   */
  Vip: string
  /**
   * 公网出流量带宽[1,2048]Mbps
   */
  InternetMaxBandwidthOut?: number
  /**
   * 负载均衡描述
   */
  Description?: string
  /**
   * 负载均衡的规格类型，支持：
- 不传为共享型。
- clb.c2.medium：标准型规格
- clb.c3.small：高阶型1规格
- clb.c3.medium：高阶型2规格
- clb.c4.small：超强型1规格
- clb.c4.medium：超强型2规格
- clb.c4.large：超强型3规格
- clb.c4.xlarge：超强型4规格
   */
  SlaType?: string
}

/**
 * ModifyCloudNativeAPIGatewayServiceRateLimit请求参数结构体
 */
export interface ModifyCloudNativeAPIGatewayServiceRateLimitRequest {
  /**
   * 网关ID
   */
  GatewayId: string
  /**
   * 服务名称，或服务ID
   */
  Name: string
  /**
   * 限流配置
   */
  LimitDetail: CloudNativeAPIGatewayRateLimitDetail
}

/**
 * DescribeCloudNativeAPIGatewayCanaryRules返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCanaryRulesResponse {
  /**
   * <p>灰度规则列表</p>
   */
  Result?: CloudAPIGatewayCanaryRuleList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 云原生网关分组信息
 */
export interface NativeGatewayServerGroup {
  /**
   * 云原生网关分组唯一id
   */
  GroupId?: string
  /**
   * 分组名
   */
  Name?: string
  /**
   * 描述信息
   */
  Description?: string
  /**
   * 节点规格、节点数信息
   */
  NodeConfig?: CloudNativeAPIGatewayNodeConfig
  /**
   * 网关分组状态。
   */
  Status?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 是否是默认分组。
0：否。
1：是。
   */
  IsFirstGroup?: number
  /**
   * 关联策略信息
   */
  BindingStrategy?: CloudNativeAPIGatewayStrategy
  /**
   * 网关实例 id
   */
  GatewayId?: string
  /**
   * 带宽
   */
  InternetMaxBandwidthOut?: number
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 子网id
   */
  SubnetIds?: string
  /**
   * 分组默认权重
   */
  DefaultWeight?: number
  /**
   * 弹性节点
   */
  ElasticNumber?: number
  /**
   * 是否支持TOA
   */
  SupportTOA?: boolean
  /**
   * 是否支持IPV6
   */
  SupportIPV6?: boolean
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
 * DescribeZookeeperServerInterfaces返回参数结构体
 */
export interface DescribeZookeeperServerInterfacesResponse {
  /**
   * 接口总个数
   */
  TotalCount?: number
  /**
   * 接口列表
   */
  Content?: Array<ZookeeperServerInterface>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeConfigFileReleaseVersions返回参数结构体
 */
export interface DescribeConfigFileReleaseVersionsResponse {
  /**
   * 版本信息
   */
  ReleaseVersions?: Array<ReleaseVersion>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * 无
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
   * 无
   */
  Result?: KongCertificate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateGovernanceServices返回参数结构体
 */
export interface CreateGovernanceServicesResponse {
  /**
   * 创建是否成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * RestartSREInstance请求参数结构体
 */
export interface RestartSREInstanceRequest {
  /**
   * 微服务引擎实例Id
   */
  InstanceId: string
  /**
   * 重启的环境类型（PROD，DEV，UAT等）
   */
  EnvTypes?: Array<string>
  /**
   * 指定需要重启的实例节点（当前仅支持zk单节点重启）
   */
  NodeName?: string
}

/**
 * CreateOrUpdateConfigFileAndRelease返回参数结构体
 */
export interface CreateOrUpdateConfigFileAndReleaseResponse {
  /**
   * 操作是否成功
   */
  Result?: boolean
  /**
   * 配置发布Id
   */
  ConfigFileReleaseId?: string
  /**
   * 配置文件Id
   */
  ConfigFileId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOneCloudNativeAPIGatewayService返回参数结构体
 */
export interface DescribeOneCloudNativeAPIGatewayServiceResponse {
  /**
   * 无
   */
  Result?: KongServiceDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteNativeGatewayServiceSource请求参数结构体
 */
export interface DeleteNativeGatewayServiceSourceRequest {
  /**
   * 网关实例 ID
   */
  GatewayID: string
  /**
   * 服务来源实例 ID
   */
  SourceID: string
}

/**
 * DescribeCloudNativeAPIGatewayServicesLight返回参数结构体
 */
export interface DescribeCloudNativeAPIGatewayServicesLightResponse {
  /**
   * 无
   */
  Result?: GatewayServices
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestartSREInstance返回参数结构体
 */
export interface RestartSREInstanceResponse {
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeZookeeperServerInterfaces请求参数结构体
 */
export interface DescribeZookeeperServerInterfacesRequest {
  /**
   * 实例id
   */
  InstanceId?: string
  /**
   * 返回的列表个数
   */
  Limit?: number
  /**
   * 返回的列表起始偏移量
   */
  Offset?: number
}

/**
 * DescribeGovernanceInstances请求参数结构体
 */
export interface DescribeGovernanceInstancesRequest {
  /**
   * <p>实例所在的服务名。</p>
   */
  Service: string
  /**
   * <p>实例所在命名空间名。</p>
   */
  Namespace: string
  /**
   * <p>tse实例id。</p>
   */
  InstanceId: string
  /**
   * <p>根据实例ip过滤，多个ip使用英文逗号分隔。</p>
   */
  Host?: string
  /**
   * <p>根据实例版本过滤。</p>
   */
  InstanceVersion?: string
  /**
   * <p>根据实例协议过滤。</p>
   */
  Protocol?: string
  /**
   * <p>根据实例健康状态过滤。false：表示不健康，true：表示健康。</p>
   */
  HealthStatus?: boolean
  /**
   * <p>根据实例隔离状态过滤。false：表示非隔离，true：表示隔离中。</p>
   */
  Isolate?: boolean
  /**
   * <p>根据元数据信息过滤。目前只支持一组元数据键值，若传了多个键值对，只会以第一个过滤。</p>
   */
  Metadatas?: Array<Metadata>
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>地域</p>
   */
  Location?: Location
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
 * DeleteGovernanceLaneGroups请求参数结构体
 */
export interface DeleteGovernanceLaneGroupsRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 泳道组规则列表
   */
  LaneGroups: Array<DeleteGovernanceLaneGroup>
}

/**
 * DeleteGovernanceServices请求参数结构体
 */
export interface DeleteGovernanceServicesRequest {
  /**
   * tse实例id。
   */
  InstanceId: string
  /**
   * 服务信息。
   */
  GovernanceServices: Array<GovernanceServiceInput>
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
 * ModifyGovernanceServices返回参数结构体
 */
export interface ModifyGovernanceServicesResponse {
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
 * DeleteConfigFileReleases请求参数结构体
 */
export interface DeleteConfigFileReleasesRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 待删除配置发布详情
   */
  ConfigFileReleases: Array<ConfigFileReleaseDeletion>
}

/**
 * CreateAutoScalerResourceStrategy请求参数结构体
 */
export interface CreateAutoScalerResourceStrategyRequest {
  /**
   * 网关实例ID
   */
  GatewayId: string
  /**
   * 策略名称
   */
  StrategyName: string
  /**
   * 策略描述
   */
  Description?: string
  /**
   * 指标伸缩配置
   */
  Config?: CloudNativeAPIGatewayStrategyAutoScalerConfig
  /**
   * 定时伸缩配置列表
   * @deprecated
   */
  CronScalerConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig
  /**
   * 最大节点数
   * @deprecated
   */
  MaxReplicas?: number
  /**
   * 定时伸缩配置
   */
  CronConfig?: CloudNativeAPIGatewayStrategyCronScalerConfig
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
 * kong实例的服务列表
 */
export interface KongServices {
  /**
   * kong实例的服务列表
   */
  ServiceList?: Array<KongServicePreview>
  /**
   * 列表总数
   */
  TotalCount?: number
}

/**
 * ModifyNativeGatewayServiceSource返回参数结构体
 */
export interface ModifyNativeGatewayServiceSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 创建网关分组信息
 */
export interface CreateCloudNativeAPIGatewayServerGroupResult {
  /**
   * 网关实例id
   */
  GatewayId?: string
  /**
   * 分组id
   */
  GroupId?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 任务ID
   */
  TaskId?: string
}

/**
 * DescribeGovernanceServiceContracts返回参数结构体
 */
export interface DescribeGovernanceServiceContractsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 返回条数
   */
  Size?: number
  /**
   * 契约定义列表
   */
  ServiceContracts?: Array<GovernanceServiceContract>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateUpstreamHealthCheckConfig返回参数结构体
 */
export interface UpdateUpstreamHealthCheckConfigResponse {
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
 * 云原生网关服务详细信息
 */
export interface KongServiceDetail {
  /**
   * 服务ID
   */
  ID: string
  /**
   * 服务名字
   */
  Name?: string
  /**
   * 后端协议
   */
  Protocol?: string
  /**
   * 后端路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * 后端延时，单位ms
   */
  Timeout?: number
  /**
   * 重试次数
   */
  Retries?: number
  /**
   * 标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<string>
  /**
   * 后端配置
   */
  UpstreamInfo?: KongUpstreamInfo
  /**
   * 后端类型
   */
  UpstreamType?: string
  /**
   * 是否可编辑
   */
  Editable?: boolean
  /**
   * 创建时间
   */
  CreatedTime?: string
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
 * Zookeeper服务端接口列表，用于云监控
 */
export interface ZookeeperServerInterface {
  /**
   * 接口名
   */
  Interface?: string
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
 * 服务契约接口定义
 */
export interface GovernanceInterfaceDescription {
  /**
   * 契约接口ID
   */
  ID?: string
  /**
   * 方法名称
   */
  Method?: string
  /**
   * 路径/接口名称
   */
  Path?: string
  /**
   * 内容
   */
  Content?: string
  /**
   * 创建来源
   */
  Source?: string
  /**
   * 信息摘要
   */
  Revision?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 接口名称
   */
  Name?: string
}

/**
 * 获取云原生api网关公网地址信息响应结果
 */
export interface DescribePublicAddressConfigResult {
  /**
   * 网关实例id
   */
  GatewayId?: string
  /**
   * 公网地址信息
   */
  ConfigList?: Array<PublicAddressConfig>
  /**
   * 总个数
   */
  TotalCount?: number
}

/**
 * CreateCloudNativeAPIGatewayRoute请求参数结构体
 */
export interface CreateCloudNativeAPIGatewayRouteRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>所属服务的ID</p>
   */
  ServiceID: string
  /**
   * <p>路由的名字，实例级别唯一，可以不提供</p>
   */
  RouteName?: string
  /**
   * <p>路由的方法，其中方法可选值：</p><ul><li>GET</li><li>POST</li><li>DELETE</li><li>PUT</li><li>OPTIONS</li><li>PATCH</li><li>HEAD</li><li>ANY</li><li>TRACE</li><li>COPY</li><li>MOVE</li><li>PROPFIND</li><li>PROPPATCH</li><li>MKCOL</li><li>LOCK</li><li>UNLOCK</li></ul>
   */
  Methods?: Array<string>
  /**
   * <p>路由的域名</p>
   */
  Hosts?: Array<string>
  /**
   * <p>路由的路径</p>
   */
  Paths?: Array<string>
  /**
   * <p>路由的协议，可选</p><ul><li>https</li><li>http</li></ul>
   */
  Protocols?: Array<string>
  /**
   * <p>转发到后端时是否保留Host</p>
   */
  PreserveHost?: boolean
  /**
   * <p>https重定向状态码</p>
   */
  HttpsRedirectStatusCode?: number
  /**
   * <p>转发到后端时是否StripPath</p>
   */
  StripPath?: boolean
  /**
   * <p>是否开启强制HTTPS</p>
   * @deprecated
   */
  ForceHttps?: boolean
  /**
   * <p>四层匹配的目的端口</p>
   */
  DestinationPorts?: Array<number | bigint>
  /**
   * <p>路由的Headers</p>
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
   * <p>queryString参数</p>
   */
  QueryStringParameters?: Array<KVMapping>
  /**
   * <p>路由级超时时间，单位ms</p>
   */
  Timeout?: number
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
 * 网关分组列表
 */
export interface NativeGatewayServerGroups {
  /**
   * 总数
   */
  TotalCount: number
  /**
   * 分组信息数组。
   */
  GatewayGroupList: Array<NativeGatewayServerGroup>
}

/**
 * CreateEngine请求参数结构体
 */
export interface CreateEngineRequest {
  /**
   * <p>引擎类型。参考值：</p><ul><li>zookeeper</li><li>nacos</li><li>consul</li><li>apollo</li><li>eureka</li><li>polaris</li></ul>
   */
  EngineType: string
  /**
   * <p>引擎的开源版本。每种引擎支持的开源版本不同，请参考产品文档或者控制台购买页</p>
   */
  EngineVersion: string
  /**
   * <p>引擎的产品版本。参考值：</p><ul><li>STANDARD： 标准版</li><li>PROFESSIONAL: 专业版（Zookeeper）/企业版（PolarisMesh）</li></ul><p>引擎各版本及可选择的规格、节点数说明：<br>apollo - STANDARD版本<br>规格列表：1C2G、2C4G、4C8G、8C16G、16C32G<br>节点数：1，2，3，4，5</p><p>eureka - STANDARD版本<br>规格列表：1C2G、2C4G、4C8G、8C16G、16C32G<br>节点数：3，4，5</p><p>polarismesh - STANDARD版本<br>规格列表：NUM50、NUM100、NUM200、NUM500、NUM1000、NUM5000、NUM10000、NUM50000</p><p>兼容原spec-xxxxxx形式的规格ID</p>
   */
  EngineProductVersion: string
  /**
   * <p>引擎所在地域。参考值说明：<br>中国区 参考值：</p><ul><li>ap-guangzhou：广州</li><li>ap-beijing：北京</li><li>ap-chengdu：成都</li><li>ap-chongqing：重庆</li><li>ap-nanjing：南京</li><li>ap-shanghai：上海</li><li>ap-hongkong：香港</li><li>ap-taipei：台北<br>亚太区 参考值：</li><li>ap-jakarta：雅加达</li><li>ap-singapore：新加坡<br>北美区 参考值</li><li>na-siliconvalley：硅谷</li><li>na-ashburn: 弗吉尼亚<br>金融专区 参考值</li><li>ap-beijing-fsi：北京金融</li><li>ap-shanghai-fsi：上海金融</li><li>ap-shenzhen-fsi：深圳金融</li></ul>
   */
  EngineRegion: string
  /**
   * <p>引擎名称。参考值：</p><ul><li>eurek-test</li></ul>
   */
  EngineName: string
  /**
   * <p>付费类型。参考值：</p><ul><li>0：后付费</li><li>1：预付费（接口暂不支持创建预付费实例）</li></ul>
   */
  TradeType: number
  /**
   * <p>引擎的节点规格 ID。参见EngineProductVersion字段说明<br>北极星支持的引擎规格ID与节点数对应关系：<br>基础版：<br>spec-c160bas1 500<br>spec-c160bas2 1000<br>spec-c160bas3 2000<br>spec-c160bas4 5000<br>spec-c160bas5 10000<br>spec-c160bas6 20000<br>spec-c160bas7 50000<br>企业版：<br>spec-c160pro50 50<br>spec-c160pro100 100<br>spec-c160pro200 200<br>spec-c160pro500 500<br>spec-c160pro1k 1000<br>spec-c160pro5k 5000<br>spec-c160pro10k 10000<br>spec-c160pro20k 20000<br>spec-c160pro50k 50000<br>开发版：<br>spec-c160dev1 50</p>
   */
  EngineResourceSpec?: string
  /**
   * <p>引擎的节点数量。参见EngineProductVersion字段说明</p>
   */
  EngineNodeNum?: number
  /**
   * <p>VPC ID。在 VPC 的子网内分配一个 IP 作为引擎的访问地址。参考值：</p><ul><li>vpc-conz6aix</li></ul>
   */
  VpcId?: string
  /**
   * <p>子网 ID。在 VPC 的子网内分配一个 IP 作为引擎的访问地址。参考值：</p><ul><li>subnet-ahde9me9</li></ul>
   */
  SubnetId?: string
  /**
   * <p>Apollo 环境配置参数列表。参数说明：<br>如果创建Apollo类型，此参数为必填的环境信息列表，最多可选4个环境。环境信息参数说明：</p><ul><li>Name：环境名。参考值：prod, dev, fat, uat</li><li>EngineResourceSpec：环境内引擎的节点规格ID。参见EngineProductVersion参数说明</li><li>EngineNodeNum：环境内引擎的节点数量。参见EngineProductVersion参数说明，其中prod环境支持的节点数为2，3，4，5</li><li>StorageCapacity：配置存储空间大小，以GB为单位，步长为5.参考值：35</li><li>VpcId：VPC ID。参考值：vpc-conz6aix</li><li>SubnetId：子网 ID。参考值：subnet-ahde9me9</li></ul>
   */
  ApolloEnvParams?: Array<ApolloEnvParam>
  /**
   * <p>引擎的标签列表。用户自定义的key/value形式，无参考值</p>
   */
  EngineTags?: Array<InstanceTagInfo>
  /**
   * <p>引擎的初始账号信息。可设置参数：</p><ul><li>Name：控制台初始用户名</li><li>Password：控制台初始密码</li><li>Token：引擎接口的管理员 Token</li></ul>
   */
  EngineAdmin?: EngineAdmin
  /**
   * <p>预付费时长，以月为单位</p>
   */
  PrepaidPeriod?: number
  /**
   * <p>自动续费标记，仅预付费使用。参考值：</p><ul><li>0：不自动续费</li><li>1：自动续费</li></ul>
   */
  PrepaidRenewFlag?: number
  /**
   * <p>跨地域部署的引擎地域配置详情<br>zk标准版没有跨地域部署，请不要填写<br>zk专业版跨地域部署开启了固定Leader所在地域，需要满足以下条件</p><ul><li>固定Leader所在地域当前仅支持跨两个地域</li><li>leader地域的副本数必须是3/2 + 1，5/2+1，7/2+1，也就是 2，3，4</li></ul>
   */
  EngineRegionInfos?: Array<EngineRegionInfo>
  /**
   * <p>zk标准版请填CLOUD_PREMIUM，zk标准版无法选择磁盘类型和磁盘容量，默认为CLOUD_PREMIUM<br>zk专业版可以为：CLOUD_SSD,CLOUD_SSD_PLUS,CLOUD_PREMIUM</p>
   */
  StorageType?: string
  /**
   * <p>zk标准版请填50，zk标准版无法选择磁盘类型和磁盘容量，磁盘容量默认为50</p>
   */
  StorageCapacity?: number
  /**
   * <p>zk专业版至多有两个盘，且磁盘的容量在50-3200之间<br>如果只有一个磁盘，storageCapacity与storageOption里面的capacity应该一致</p>
   */
  StorageOption?: Array<StorageOption>
  /**
   * <p>ZK引擎实例，可用区分布约束，STRICT:强约束，PERMISSIVE: 弱约束</p>
   */
  AffinityConstraint?: string
  /**
   * <p>指定zone id列表</p>
   */
  ZoneIds?: Array<number | bigint>
  /**
   * <p>地域特殊标签，用于区分相同地域，不通的业务属性</p>
   */
  EngineRegionTag?: string
  /**
   * <p>Zookeeper 环境配置参数列表</p>
   */
  ZooKeeperConfigInfoList?: Array<ZooKeeperConfigInfo>
}

/**
 * DescribeGovernanceLaneGroups请求参数结构体
 */
export interface DescribeGovernanceLaneGroupsRequest {
  /**
   * 引擎实例ID
   */
  InstanceId: string
  /**
   * 分页查询偏移量
   */
  Offset: number
  /**
   * 分页条数
   */
  Limit: number
  /**
   * 泳道名称
   */
  Name?: string
  /**
   * 泳道ID
   */
  GroupID?: string
  /**
   * 是否展示泳道规则列表
   */
  Brief?: boolean
}

/**
 * CreateAutoScalerResourceStrategy返回参数结构体
 */
export interface CreateAutoScalerResourceStrategyResponse {
  /**
   * 是否成功
   * @deprecated
   */
  Result?: boolean
  /**
   * 策略Id
   */
  StrategyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWafDomains返回参数结构体
 */
export interface DeleteWafDomainsResponse {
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
 * ModifyCloudNativeAPIGatewayRouteRateLimit返回参数结构体
 */
export interface ModifyCloudNativeAPIGatewayRouteRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConfigFileReleaseHistories返回参数结构体
 */
export interface DescribeConfigFileReleaseHistoriesResponse {
  /**
   * <p>数据总数量</p>
   */
  TotalCount?: number
  /**
   * <p>配置文件发布历史列表</p>
   */
  ConfigFileReleaseHistories?: Array<ConfigFileReleaseHistory>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudNativeAPIGatewayCanaryRules请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayCanaryRulesRequest {
  /**
   * <p>网关ID</p>
   */
  GatewayId: string
  /**
   * <p>服务 ID</p>
   */
  ServiceId: string
  /**
   * <p>灰度规则类别 Standard｜Lane</p>
   */
  RuleType?: string
  /**
   * <p>列表数量</p>
   */
  Limit?: number
  /**
   * <p>列表offset</p>
   */
  Offset?: number
  /**
   * <p>排序参数</p><p>枚举值：</p><ul><li>Priority： 优先级</li></ul>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>DESC： 降序</li><li>ASC： 升序</li></ul>
   */
  OrderType?: string
  /**
   * <p>过滤条件，多个过滤条件之间是与的关系，支持 Header,Query,Body,Cookie,System,Method,Path,ServiceID,ServiceName</p>
   */
  Filters?: Array<ListFilter>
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
 * DescribeCloudNativeAPIGatewayPorts请求参数结构体
 */
export interface DescribeCloudNativeAPIGatewayPortsRequest {
  /**
   * 云原生API网关实例ID
   */
  GatewayId: string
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
 * DescribeGovernanceServices请求参数结构体
 */
export interface DescribeGovernanceServicesRequest {
  /**
   * <p>按照服务名过滤，精确匹配。</p>
   */
  Name?: string
  /**
   * <p>按照命名空间过滤，精确匹配。</p>
   */
  Namespace?: string
  /**
   * <p>使用元数据过滤，目前只支持一组元组数，若传了多条，只会使用第一条元数据过滤。</p>
   */
  Metadatas?: Array<Metadata>
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>tse 实例 id。</p>
   */
  InstanceId?: string
  /**
   * <p>服务所属部门。</p>
   */
  Department?: string
  /**
   * <p>服务所属业务。</p>
   */
  Business?: string
  /**
   * <p>服务中实例的ip，用来过滤服务。</p>
   */
  Host?: string
  /**
   * <p>是否只查询存在健康实例的服务</p>
   */
  OnlyExistHealthyInstance?: boolean
  /**
   * <p>是否开启同步到全局注册中心</p>
   */
  SyncToGlobalRegistry?: string
  /**
   * <p>过滤筛选条件</p>
   */
  StatusFilter?: Array<Filter>
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>0： 微服务（默认）</li><li>1： MCP Server</li><li>2： AI Agent</li></ul>
   */
  Type?: number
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
 * DescribeConfigFileRelease返回参数结构体
 */
export interface DescribeConfigFileReleaseResponse {
  /**
   * 配置文件发布详情
   */
  ConfigFileRelease?: ConfigFileRelease
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取WAF保护资源状态
 */
export interface DescribeWafProtectionResult {
  /**
   * 全局防护状态
   */
  GlobalStatus?: string
  /**
   * 服务防护状态
   */
  ServicesStatus?: Array<ServiceWafStatus>
  /**
   * 路由防护状态
   */
  RouteStatus?: Array<RouteWafStatus>
  /**
   * 对象防护状态
   */
  ObjectStatus?: string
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
