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
 * RevealDatabaseCredential请求参数结构体
 */
export interface RevealDatabaseCredentialRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。</p><p>库 ID。库必须 READY</p>
   */
  DatabaseId: string
  /**
   * <p>凭据范围，仅接受 authenticator；缺省也是 authenticator。</p><p>只接受 authenticator。不传等同 authenticator</p>
   */
  Scope?: string
}

/**
 * DeleteProjectCustomDomains请求参数结构体
 */
export interface DeleteProjectCustomDomainsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>要解绑的域名</p>
   */
  CustomDomains: Array<string>
}

/**
 * DeleteProject请求参数结构体
 */
export interface DeleteProjectRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
}

/**
 * RotateDatabaseCredential返回参数结构体
 */
export interface RotateDatabaseCredentialResponse {
  /**
   * <p>已轮换密钥的数据库 ID。</p>
   */
  DatabaseId?: string
  /**
   * <p>本次轮换的范围，与请求值一致。</p>
   */
  CredentialType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabases请求参数结构体
 */
export interface DescribeDatabasesRequest {
  /**
   * <p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>页码，从 1 起。不传 PageSize 时被忽略</p>
   */
  PageNumber?: number
  /**
   * <p>每页条数，1~100。不传则返回全部</p>
   */
  PageSize?: number
  /**
   * <p>过滤条件。一个对象</p>
   */
  Filters?: DatabaseFilter
}

/**
 * ModifyEventSubscriptions请求参数结构体
 */
export interface ModifyEventSubscriptionsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>要修改的订阅 ID，即 CreateEventSubscriptions / DescribeEventSubscriptions 返回的 SubscriptionId</p>
   */
  SubscriptionId: string
  /**
   * <p>订阅的项目 ID 列表，单个 ID 长度 6~64。传入即整体替换，不传则保持不变</p>
   */
  ProjectIds?: Array<string>
  /**
   * <p>订阅的事件类型列表，传入时至少 1 个，整体替换；不传则保持不变。取值：deployment.created（部署创建）、deployment.building（部署构建中）、deployment.succeeded（部署成功）、deployment.failed（部署失败）、deployment.promoted（部署发布）、project.created（项目创建）、project.deleted（项目删除）、project.updated（项目更新）、domain.added（域名添加）、domain.verified（域名验证通过）、domain.ssl.issued（域名证书签发）</p>
   */
  EventTypes?: Array<string>
  /**
   * <p>Webhook 推送地址，最长 500 个字符；不传则保持不变</p>
   */
  TargetUrl?: string
  /**
   * <p>Webhook 鉴权 Token，长度 8~128；不传则保持不变</p>
   */
  WebhookToken?: string
  /**
   * <p>是否启用订阅；不传则保持不变</p>
   */
  IsActive?: boolean
}

/**
 * 单个项目的云函数与 Agent 请求数汇总
 */
export interface CloudFunctionProjectRequestCountItem {
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>时间范围内总请求数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestCount?: number
}

/**
 * DescribeProjectDatabases请求参数结构体
 */
export interface DescribeProjectDatabasesRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
   */
  ProjectId: string
}

/**
 * BindDatabase返回参数结构体
 */
export interface BindDatabaseResponse {
  /**
   * <p>绑定记录 ID，以 pgbind- 开头。</p><p>绑定记录 ID，pgbind- 开头</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>绑定的环境变量前缀。</p><p>别名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alias?: string
  /**
   * <p>创建时间。</p><p>创建时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目已绑定的数据库
 */
export interface ProjectDatabase {
  /**
   * <p>绑定记录 ID，pgbind- 开头</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * <p>库状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>存储是否已超限被设为只读</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageOverLimit?: boolean
  /**
   * <p>环境变量前缀</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alias?: string
  /**
   * <p>Data API 地址。没有时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiUrl?: string
}

/**
 * 绑定自定义域名时的域名项
 */
export interface CustomDomainInput {
  /**
   * <p>域名</p>
   */
  Domain: string
  /**
   * <p>证书 ID</p>
   */
  CertificateId?: string
  /**
   * <p>校验状态。Verify、Pass、Fail</p>
   */
  Status?: string
  /**
   * <p>是否不申请证书</p>
   */
  NoCertificate?: boolean
}

/**
 * DescribePlatformMiddleware返回参数结构体
 */
export interface DescribePlatformMiddlewareResponse {
  /**
   * <p>中间件列表。</p>
   */
  Scripts?: Array<MiddlewareScript>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeZoneL7AnalysisData返回参数结构体
 */
export interface DescribeZoneL7AnalysisDataResponse {
  /**
   * <p>L7 访问时序数据列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<L7AnalysisDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindKVNamespaceToProject请求参数结构体
 */
export interface BindKVNamespaceToProjectRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>同一站点下的项目 ID，至少包含一个非空白字符</p>
   */
  ProjectId: string
  /**
   * <p>绑定变量名，1–63 位字母、数字或下划线，不能以数字开头；精确名称 MAKERS_KV_CACHE 为缓存保留名（区分大小写）</p>
   */
  VarName: string
}

/**
 * DescribeTimingFunctionAnalysisData返回参数结构体
 */
export interface DescribeTimingFunctionAnalysisDataResponse {
  /**
   * <p>边缘函数时序数据列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<L7AnalysisDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformMiddlewareKvBinds请求参数结构体
 */
export interface DescribePlatformMiddlewareKvBindsRequest {
  /**
   * 站点 ID，须显式指定，至少包含一个非空白字符。
   */
  ZoneId: string
}

/**
 * DescribeAgentMetricsByZone请求参数结构体
 */
export interface DescribeAgentMetricsByZoneRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，Unix 秒（与 EndTime 配合；不传时按 TimeRange 生效）</p>
   */
  StartTime?: number
  /**
   * <p>结束时间，Unix 秒</p>
   */
  EndTime?: number
  /**
   * <p>快捷时间范围：15min、30min、1hour、6hour、24hour、3day、7day、14day、30day，默认 24hour</p>
   */
  TimeRange?: string
  /**
   * <p>环境过滤：all、production、preview，默认 all</p>
   */
  Environment?: string
  /**
   * <p>页号（从 0 起，跳过条数 = Offset × Limit），仅作用于 Projects 明细</p>
   */
  Offset?: number
  /**
   * <p>每页项目数上限（1~100，默认 10），仅作用于 Projects 明细</p>
   */
  Limit?: number
}

/**
 * DescribeProjectDatabases返回参数结构体
 */
export interface DescribeProjectDatabasesResponse {
  /**
   * <p>项目绑定的未删除数据库。</p><p>已绑定的库</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Databases?: Array<ProjectDatabase>
  /**
   * <p>匹配的总条数。</p><p>总条数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimingFunctionAnalysisData请求参数结构体
 */
export interface DescribeTimingFunctionAnalysisDataRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，ISO 8601 带时区</p>
   */
  StartTime: string
  /**
   * <p>结束时间，ISO 8601 带时区</p>
   */
  EndTime: string
  /**
   * <p>时间粒度：min、5min、hour、day</p>
   */
  Interval: string
  /**
   * <p>指标名列表：function_requestCount、function_cpuCostTime、function_wallClockTime 及 p50/p90/p99 分位指标</p>
   */
  MetricNames: Array<string>
  /**
   * <p>过滤条件列表</p>
   */
  Filters?: Array<AnalysisFilter>
  /**
   * <p>统计地域：global、mainland、overseas</p>
   */
  Area?: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId?: string
  /**
   * <p>部署环境 slug</p>
   */
  Env?: string
  /**
   * <p>指定域名列表</p>
   */
  Hosts?: Array<string>
}

/**
 * RevertDeployment请求参数结构体
 */
export interface RevertDeploymentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>目标部署 ID。必须是 Env 为 Production、Status 为 Success 的部署</p>
   */
  DeploymentId: string
}

/**
 * Agent 时序图表
 */
export interface AgentMetricChart {
  /**
   * <p>图表标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>图表标题</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Title?: string
  /**
   * <p>单位</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Unit?: string
  /**
   * <p>是否多条曲线</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsMultiLine?: boolean
  /**
   * <p>时序数据点列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Series?: Array<AgentMetricPoint>
}

/**
 * UnbindDatabase请求参数结构体
 */
export interface UnbindDatabaseRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
   */
  DatabaseId: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
   */
  ProjectId: string
}

/**
 * DescribeCosTempToken返回参数结构体
 */
export interface DescribeCosTempTokenResponse {
  /**
   * <p>COS 桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * <p>COS 地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>上传路径，格式 appId/projectName/时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetPath?: string
  /**
   * <p>临时密钥过期时间，Unix 秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredTime?: number
  /**
   * <p>临时密钥过期时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Expiration?: string
  /**
   * <p>临时密钥</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Credentials?: CosCredentials
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKVRecord返回参数结构体
 */
export interface DescribeKVRecordResponse {
  /**
   * <p>键存在时为 true；仅在已确认该键不存在时为 false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Found?: boolean
  /**
   * <p>键存在时为文本，空文本也算命中；仅在已确认缺键时为 null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEventSubscriptions返回参数结构体
 */
export interface CreateEventSubscriptionsResponse {
  /**
   * <p>订阅 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscriptionId?: string
  /**
   * <p>Webhook 鉴权 Token。请妥善保存，查询接口不会再返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebhookToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目。字段与 DescribeProjects 的实际返回一致
 */
export interface Project {
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>项目状态。Normal、Ban、Unlink、Process、Pending、Offline</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>站点 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>加速区域。mainland、overseas、global</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Area?: string
  /**
   * <p>代码来源。Github、Gitee、Coding、Upload、Gitlab、Bitbucket、Cnb</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Provider?: string
  /**
   * <p>创建来源。Template、Custom、CLI、Guest</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Channel?: string
  /**
   * <p>预设域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetDomain?: string
  /**
   * <p>预设域名状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetDomainStatus?: string
  /**
   * <p>项目根目录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootDir?: string
  /**
   * <p>构建产物目录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputDir?: string
  /**
   * <p>构建命令</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BuildCmd?: string
  /**
   * <p>安装命令</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstallCmd?: string
  /**
   * <p>框架</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Framework?: string
  /**
   * <p>Node.js 版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodejsVersion?: string
  /**
   * <p>仓库地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoUrl?: string
  /**
   * <p>仓库所有者</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoOwner?: string
  /**
   * <p>仓库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoName?: string
  /**
   * <p>生产分支</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoBranch?: string
  /**
   * <p>预览分支</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoPreBranches?: Array<string>
  /**
   * <p>部署地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Regions?: Regions
  /**
   * <p>环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvVars?: Array<ProjectEnvVar>
  /**
   * <p>自定义域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomDomains?: Array<CustomDomainItem>
  /**
   * <p>最近一次部署</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Deployment?: ProjectDeployment
  /**
   * <p>是否 Agent 项目。1 是，0 否</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsAgent?: number
  /**
   * <p>Agent 框架。非 Agent 项目为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentFramework?: string
  /**
   * <p>是否命中用户级泛域名。1 是，0 否</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsTld?: number
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
  /**
   * <p>构建规格客户契约</p><p>枚举值：</p><ul><li>standard： 4C6G，默认档，所有套餐可用</li><li>enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级</li></ul><p>默认值：standard</p>
   */
  BuildMachine?: string
}

/**
 * DescribeEventSubscriptions请求参数结构体
 */
export interface DescribeEventSubscriptionsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>页码，从 1 开始</p>
   */
  PageNumber: number
  /**
   * <p>每页条数，取值 1~100</p>
   */
  PageSize: number
  /**
   * <p>按项目 ID 筛选，返回订阅了该项目或订阅了全部项目的记录</p>
   */
  ProjectId?: string
  /**
   * <p>按事件类型筛选，返回包含该事件类型的订阅。取值同 CreateEventSubscriptions 的 EventTypes</p>
   */
  EventType?: string
  /**
   * <p>按通知方式筛选。取值：webhook（Webhook 推送）、internal（站内信）</p>
   */
  NotificationType?: string
  /**
   * <p>按启用状态筛选</p>
   */
  IsActive?: boolean
}

/**
 * DescribeKVNamespaces返回参数结构体
 */
export interface DescribeKVNamespacesResponse {
  /**
   * <p>同时满足所有过滤条件的总行数，不受 Offset 和 Limit 影响</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>本页的命名空间列表；本页无结果时为空数组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespaces?: Array<KVNamespaceItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimingFunctionRequestCountData返回参数结构体
 */
export interface DescribeTimingFunctionRequestCountDataResponse {
  /**
   * <p>总请求数/执行成功/执行异常三条曲线</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<GroupedTypeValueItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DNS 归属校验记录
 */
export interface DnsVerification {
  /**
   * <p>记录类型，TXT</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordType?: string
  /**
   * <p>主机记录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subdomain?: string
  /**
   * <p>记录值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordValue?: string
}

/**
 * PutKVRecord请求参数结构体
 */
export interface PutKVRecordRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项</p>
   */
  Key: string
  /**
   * <p>非空 UTF-8 文本，1–1048576 字节（1 MiB）；不允许未配对的 UTF-16 代理项。直接提交文本，不做 Base64 编码</p>
   */
  Value: string
}

/**
 * 事件订阅详情
 */
export interface EventSubscription {
  /**
   * <p>订阅 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscriptionId?: string
  /**
   * <p>站点 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>订阅的项目 ID 列表；为 null 表示订阅站点下全部项目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIds?: Array<string>
  /**
   * <p>订阅的事件类型列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventTypes?: Array<string>
  /**
   * <p>通知方式：webhook（Webhook 推送）、internal（站内信）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NotificationType?: string
  /**
   * <p>Webhook 推送地址；非 webhook 方式为 null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetUrl?: string
  /**
   * <p>是否启用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsActive?: boolean
  /**
   * <p>创建时间，ISO 8601 格式（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedAt?: string
  /**
   * <p>更新时间，ISO 8601 格式（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatedAt?: string
}

/**
 * DeleteTokens请求参数结构体
 */
export interface DeleteTokensRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>要删除的 Token ID 列表</p>
   */
  TokenIds?: Array<string>
  /**
   * <p>租户 ID。传了就作废该租户下的全部子 Token</p>
   */
  TenantId?: string
}

/**
 * 平台请求中间件 KV 绑定的保存项
 */
export interface PlatformMiddlewareKvBindItem {
  /**
   * <p>本站点 KV 命名空间 ID，用于指定请求中间件 KV 绑定关联的命名空间。</p>
   */
  NamespaceId?: string
  /**
   * <p>脚本里使用的全局变量名，不能为 MAKERS_KV_CACHE。</p>
   */
  VarName?: string
}

/**
 * CreateEnvironment返回参数结构体
 */
export interface CreateEnvironmentResponse {
  /**
   * <p>创建成功的环境标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Slug?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateZoneCustomDomain请求参数结构体
 */
export interface CreateZoneCustomDomainRequest {
  /**
   * <p>站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>自定义域名</p>
   */
  Domain: string
  /**
   * <p>环境 slug。不传时由后端决定</p>
   */
  Env?: string
}

/**
 * DeleteKVNamespace返回参数结构体
 */
export interface DeleteKVNamespaceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvironments请求参数结构体
 */
export interface DescribeEnvironmentsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
}

/**
 * Agent 概览指标卡
 */
export interface AgentOverviewItem {
  /**
   * <p>指标标识，如 agent_call、model_call、model_error_rate、model_avg_latency、token_total、avg_token_per_model</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>指标展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Label?: string
  /**
   * <p>指标数值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
  /**
   * <p>单位，如 %、s</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Unit?: string
  /**
   * <p>环比/同比变化百分比</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Yoy?: number
  /**
   * <p>变化语义：higherIsBetter 或 lowerIsBetter</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeltaSemantic?: string
}

/**
 * DeletePlatformMiddleware请求参数结构体
 */
export interface DeletePlatformMiddlewareRequest {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId: string
}

/**
 * DeletePlatformMiddleware返回参数结构体
 */
export interface DeletePlatformMiddlewareResponse {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId?: string
  /**
   * <p>中间件生效状态。false为中间件已下线。</p>
   */
  Published?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKVKeys请求参数结构体
 */
export interface DescribeKVKeysRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>按键前缀过滤，不过滤时省略。提供时为 1–512 字节 UTF-8 文本，保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项</p>
   */
  Prefix?: string
  /**
   * <p>不透明分页游标，1–4096 字节 UTF-8 文本，不允许未配对的 UTF-16 代理项。首页省略；后续页原样传入上页非空的 NextCursor，不要传空字符串</p>
   */
  Cursor?: string
  /**
   * <p>每页最多返回的键数；省略时为 20；范围 1–1000</p>
   */
  Limit?: number
}

/**
 * DescribeCosTempToken请求参数结构体
 */
export interface DescribeCosTempTokenRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目名称。临时路径按它拼接</p>
   */
  ProjectName: string
  /**
   * <p>项目 ID。不传 ProjectName 时用来反查项目名</p>
   */
  ProjectId?: string
}

/**
 * CreateProject请求参数结构体
 */
export interface CreateProjectRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目名称</p>
   */
  Name: string
  /**
   * <p>创建来源。Template、Custom、CLI、Guest</p>
   */
  Channel: string
  /**
   * <p>代码来源。Upload、Github、Gitee、Gitlab、Coding</p>
   */
  Provider?: string
  /**
   * <p>接入方标识</p>
   */
  Source?: string
  /**
   * <p>加速区域。mainland、overseas、global</p>
   */
  Area?: string
  /**
   * <p>Node.js 版本。14.21.3、16.20.2、18.20.4、20.18.0、22.11.0、22.17.1、22.21.1、24.5.0、24.11.0、24.18.0</p>
   */
  NodeJsVersion?: string
  /**
   * <p>项目根目录</p>
   */
  RootDir?: string
  /**
   * <p>构建产物目录</p>
   */
  OutputDir?: string
  /**
   * <p>构建命令</p>
   */
  BuildCmd?: string
  /**
   * <p>安装命令</p>
   */
  InstallCmd?: string
  /**
   * <p>框架</p>
   */
  Framework?: string
  /**
   * <p>模板 ID</p>
   */
  TemplateId?: string
  /**
   * <p>仓库地址</p>
   */
  RepoUrl?: string
  /**
   * <p>仓库所有者</p>
   */
  RepoOwner?: string
  /**
   * <p>仓库名称</p>
   */
  RepoName?: string
  /**
   * <p>生产分支</p>
   */
  RepoBranch?: string
  /**
   * <p>初始环境变量</p>
   */
  EnvVars?: Array<EnvVar>
  /**
   * <p>Coding 命名空间。Provider 为 Coding 时使用</p>
   */
  Namespace?: string
  /**
   * <p>Coding 项目 ID。Provider 为 Coding 时使用</p>
   */
  CodingProjectId?: number
  /**
   * <p>构建规格</p><p>枚举值：</p><ul><li>standard： 4C6G，默认档，所有套餐可用</li><li>enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级</li></ul>
   */
  BuildMachine?: string
}

/**
 * 子 API Token
 */
export interface TenantTokenData {
  /**
   * <p>Token ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenId?: string
  /**
   * <p>Token 明文。沙箱里的 CLI 用它调 Token 网关</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: string
  /**
   * <p>Token 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>Token 类型，恒为 tenant</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>最近活跃时间，Unix 秒。从未使用时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Active?: number
  /**
   * <p>过期时间，Unix 秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Expired?: number
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
}

/**
 * DescribeDeploymentLog返回参数结构体
 */
export interface DescribeDeploymentLogResponse {
  /**
   * <p>构建日志地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDomainHttpConfig请求参数结构体
 */
export interface ModifyDomainHttpConfigRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>要修改 HTTP 配置的域名</p>
   */
  Domain: string
  /**
   * <p>IPv6 开关</p>
   */
  Ipv6?: SwitchConfig
  /**
   * <p>HTTP/2 开关</p>
   */
  Http2?: SwitchConfig
  /**
   * <p>OCSP 装订开关</p>
   */
  OcspStapling?: SwitchConfig
  /**
   * <p>强制 HTTPS 跳转</p>
   */
  ForceRedirect?: ForceRedirectConfig
  /**
   * <p>HSTS 配置</p>
   */
  Hsts?: HstsConfig
}

/**
 * 项目最近一次部署
 */
export interface ProjectDeployment {
  /**
   * <p>部署 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentId?: string
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>部署状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>构建耗时，单位毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BuildCost?: string
  /**
   * <p>触发来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ViaMeta?: string
  /**
   * <p>环境 slug</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * <p>分支</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoBranch?: string
  /**
   * <p>提交哈希</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoCommitHash?: string
  /**
   * <p>提交说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoCommitMsg?: string
  /**
   * <p>预览地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PreviewUrl?: string
  /**
   * <p>封面地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverUrl?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
  /**
   * <p>本次部署使用的仓库地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DplRepoUrl?: string
}

/**
 * COS 临时密钥
 */
export interface CosCredentials {
  /**
   * <p>临时 SecretId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TmpSecretId?: string
  /**
   * <p>临时 SecretKey</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TmpSecretKey?: string
  /**
   * <p>临时 Token</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: string
}

/**
 * 云函数与 Agent 各指标时序集合（按 Metrics 参数按需返回）
 */
export interface CloudFunctionMetricsSeries {
  /**
   * <p>调用次数时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestCount?: Array<CloudFunctionRequestCountPoint>
  /**
   * <p>执行时长（ms）时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duration?: Array<CloudFunctionMaxAvgPoint>
  /**
   * <p>内存占用时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemUsage?: Array<CloudFunctionMaxAvgPoint>
  /**
   * <p>资源使用量时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemDuration?: Array<CloudFunctionMemDurationPoint>
  /**
   * <p>状态码分布时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusCode?: Array<CloudFunctionStatusCodePoint>
  /**
   * <p>请求路径 Top 列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathTop?: Array<CloudFunctionPathTopItem>
  /**
   * <p>错误率时序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorRate?: Array<CloudFunctionErrorRatePoint>
}

/**
 * 自定义域名
 */
export interface CustomDomainItem {
  /**
   * <p>域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
}

/**
 * DescribeDatabaseBindings请求参数结构体
 */
export interface DescribeDatabaseBindingsRequest {
  /**
   * <p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>库 ID</p>
   */
  DatabaseId: string
}

/**
 * 按项目聚合云函数与 Agent 请求数查询作用域
 */
export interface CloudFunctionProjectRequestCountScope {
  /**
   * <p>账号 AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>站点 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>项目类型：cloud_function 或 agent</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectType?: string
}

/**
 * DescribeKVBindings返回参数结构体
 */
export interface DescribeKVBindingsResponse {
  /**
   * <p>同时满足所有过滤条件的总行数，不受 Offset 和 Limit 影响</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>本页的绑定列表；本页无结果时为空数组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bindings?: Array<KVBindingItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * L7 或边缘函数时序数据块
 */
export interface L7AnalysisDataItem {
  /**
   * <p>各指标时序数据列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeValue?: Array<MetricTypeValue>
}

/**
 * Agent 图表数据点
 */
export interface AgentMetricPoint {
  /**
   * <p>Unix 秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: number
  /**
   * <p>指标值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * <p>多曲线场景下的序列名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DeleteEventSubscriptions返回参数结构体
 */
export interface DeleteEventSubscriptionsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPlatformMiddleware请求参数结构体
 */
export interface ModifyPlatformMiddlewareRequest {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId: string
  /**
   * <p>上传的中间件文件名。</p>
   */
  FileName: string
  /**
   * <p>DescribePlatformMiddlewareToken 返回的 SourceKey。<br>调用此接口前请务必先使用上述接口查询COS临时秘钥后再将中间件内容传至平台COS桶。</p>
   */
  SourceKey: string
}

/**
 * ModifyZoneCustomDomainEnv返回参数结构体
 */
export interface ModifyZoneCustomDomainEnvResponse {
  /**
   * <p>域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * <p>切换后的环境 slug</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPlatformMiddlewareEnvs返回参数结构体
 */
export interface ModifyPlatformMiddlewareEnvsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKVNamespace返回参数结构体
 */
export interface CreateKVNamespaceResponse {
  /**
   * <p>新创建命名空间的 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NamespaceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseQuota请求参数结构体
 */
export interface DescribeDatabaseQuotaRequest {
  /**
   * <p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
}

/**
 * 云函数与 Agent 应用层状态码分布时序点
 */
export interface CloudFunctionStatusCodePoint {
  /**
   * <p>桶起点 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ts?: number
  /**
   * <p>2xx 次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code2xx?: number
  /**
   * <p>3xx 次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code3xx?: number
  /**
   * <p>4xx 次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code4xx?: number
  /**
   * <p>5xx 次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code5xx?: number
}

/**
 * DeleteProjectEnvs请求参数结构体
 */
export interface DeleteProjectEnvsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>要删除的环境变量。传 Key（或 Id），Value 必填但不参与匹配</p>
   */
  EnvVars: Array<EnvVar>
}

/**
 * DeleteProjectEnvs返回参数结构体
 */
export interface DeleteProjectEnvsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseQuota返回参数结构体
 */
export interface DescribeDatabaseQuotaResponse {
  /**
   * <p>回显入参套餐。缺省 plan-free</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Plan?: string
  /**
   * <p>该套餐的库数上限。白名单 AppId 为 9007199254740991，表示不封顶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Limit?: number
  /**
   * <p>该 AppId 下未删除的库数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Used?: number
  /**
   * <p>套餐单库存储上限（MB）</p><p>默认值：100</p><p>Free 100、Pro 8192、Business 153600。</p>
   */
  StorageQuotaMb?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindKVNamespaceFromProject请求参数结构体
 */
export interface UnbindKVNamespaceFromProjectRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>同一站点下的项目 ID，至少包含一个非空白字符</p>
   */
  ProjectId: string
}

/**
 * CreateTenantToken请求参数结构体
 */
export interface CreateTenantTokenRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>Token 名称，1 到 128 个字符</p>
   */
  Name: string
  /**
   * <p>租户 ID，最长 64 个字符。子 Token 只能访问用同一 TenantId 创建的项目</p>
   */
  TenantId: string
  /**
   * <p>有效期，从签发时起算</p><p>取值范围：[10, 315360000]</p><p>单位：秒</p>
   */
  Expired: number
}

/**
 * DescribeProjectEnvs返回参数结构体
 */
export interface DescribeProjectEnvsResponse {
  /**
   * <p>环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvVars?: Array<EnvVar>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDatabase返回参数结构体
 */
export interface DeleteDatabaseResponse {
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>成功时为 DELETED。</p><p>成功为 DELETED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * KV 命名空间与项目的绑定关系
 */
export interface KVBindingItem {
  /**
   * <p>命名空间 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NamespaceId?: string
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目中绑定此命名空间的变量名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VarName?: string
}

/**
 * DescribeCloudFunctionProjectRequestCount请求参数结构体
 */
export interface DescribeCloudFunctionProjectRequestCountRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，带显式时区的严格 ISO 8601；跨度上限 32 天</p>
   */
  StartTime: string
  /**
   * <p>结束时间，格式同 StartTime</p>
   */
  EndTime: string
  /**
   * <p>项目类型：cloud_function、agent</p>
   */
  ProjectType?: string
}

/**
 * 开关配置
 */
export interface SwitchConfig {
  /**
   * on 或 off
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
}

/**
 * ModifyDatabaseBinding请求参数结构体
 */
export interface ModifyDatabaseBindingRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
   */
  DatabaseId: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>环境变量前缀，以字母开头，仅含字母、数字和下划线，最长 63 个字符；同一项目内唯一。</p><p>新的环境变量前缀。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一</p>
   */
  Alias: string
}

/**
 * DescribeDatabaseObjects请求参数结构体
 */
export interface DescribeDatabaseObjectsRequest {
  /**
   * <p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>库 ID。库必须 READY</p>
   */
  DatabaseId: string
}

/**
 * 单指标时序与汇总统计
 */
export interface MetricTypeValue {
  /**
   * <p>指标名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricName?: string
  /**
   * <p>区间累计值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sum?: number
  /**
   * <p>区间最大值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Max?: number
  /**
   * <p>区间均值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Avg?: number
  /**
   * <p>时序明细点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Detail?: Array<TimingDetail>
}

/**
 * BlockProject返回参数结构体
 */
export interface BlockProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPlatformMiddlewareKvBinds请求参数结构体
 */
export interface ModifyPlatformMiddlewareKvBindsRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符。</p>
   */
  ZoneId: string
  /**
   * <p>完整目标绑定列表；传空数组清空全部绑定。</p>
   */
  Binds: Array<PlatformMiddlewareKvBindItem>
}

/**
 * Blob 请求与流量时序点
 */
export interface BlobTimeSeriesItem {
  /**
   * <p>时间桶标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeBucket?: string
  /**
   * <p>简单操作（读）次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SimpleOps?: number
  /**
   * <p>复杂操作（写）次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComplexOps?: number
  /**
   * <p>外网出流量（字节）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EgressBytes?: number
  /**
   * <p>入流量（字节）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IngressBytes?: number
}

/**
 * 云函数与 Agent 时序指标查询作用域
 */
export interface CloudFunctionMetricsScope {
  /**
   * <p>账号 AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>站点 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
}

/**
 * 文件归属校验信息
 */
export interface FileVerification {
  /**
   * <p>校验文件路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>校验文件内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
}

/**
 * DescribePlatformMiddlewareToken请求参数结构体
 */
export interface DescribePlatformMiddlewareTokenRequest {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId: string
  /**
   * <p>中间件文件名。</p>
   */
  FileName: string
}

/**
 * CreateProject返回参数结构体
 */
export interface CreateProjectResponse {
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 时序数据点
 */
export interface TimingDetail {
  /**
   * <p>Unix 秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * <p>该时间点指标值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * CreateKVNamespace请求参数结构体
 */
export interface CreateKVNamespaceRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>命名空间名称，1–50 位 ASCII 字母、数字、下划线或短横线；短横线不能位于首尾，也不能连续</p>
   */
  Name: string
}

/**
 * DeleteProject返回参数结构体
 */
export interface DeleteProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudFunctionMetrics请求参数结构体
 */
export interface DescribeCloudFunctionMetricsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，带显式时区的严格 ISO 8601（Z 或 ±HH:mm）</p>
   */
  StartTime: string
  /**
   * <p>结束时间，格式同 StartTime</p>
   */
  EndTime: string
  /**
   * <p>聚合粒度：5min（跨度 ≤ 3 天）、hour（≤ 8 天）、day（≤ 32 天）</p>
   */
  Interval: string
  /**
   * <p>非空指标列表：request_count、duration、mem_usage、mem_duration、status_code、path_top、error_rate</p>
   */
  Metrics: Array<string>
  /**
   * <p>项目 ID，按单项目过滤</p>
   */
  ProjectId?: string
  /**
   * <p>项目类型：cloud_function、agent</p>
   */
  ProjectType?: string
  /**
   * <p>部署环境 slug（大小写敏感）：Production、Preview</p>
   */
  Env?: string
}

/**
 * public 下的表或视图
 */
export interface DatabaseTable {
  /**
   * <p>表名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>BASE TABLE、VIEW 等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 云函数与 Agent 资源使用量时序点
 */
export interface CloudFunctionMemDurationPoint {
  /**
   * <p>桶起点 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ts?: number
  /**
   * <p>资源使用量（MB·ms）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sum?: number
  /**
   * <p>计费口径 GB·s</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GbSeconds?: number
}

/**
 * ModifyEventSubscriptions返回参数结构体
 */
export interface ModifyEventSubscriptionsResponse {
  /**
   * <p>被修改的订阅 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscriptionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformMiddleware请求参数结构体
 */
export interface DescribePlatformMiddlewareRequest {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId: string
}

/**
 * ModifyPlatformMiddlewareKvBinds返回参数结构体
 */
export interface ModifyPlatformMiddlewareKvBindsResponse {
  /**
   * <p>完整绑定列表。</p>
   */
  Binds?: Array<PlatformMiddlewareKvBind>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEnvironment请求参数结构体
 */
export interface CreateEnvironmentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>环境名称，2~32 个字符</p>
   */
  Name: string
  /**
   * <p>环境标识，2~32 个字符，仅支持字母、数字和中划线，且必须以字母或数字开头和结尾；项目内唯一（不区分大小写）。不传时由 Name 自动生成</p>
   */
  Slug?: string
  /**
   * <p>关联的 Git 分支规则列表，支持 glob 通配符，单条最长 255 个字符；不能与项目内其他环境的分支规则重叠。不传默认为空</p>
   */
  Branches?: Array<string>
  /**
   * <p>推送关联分支时是否自动部署，默认 false</p>
   */
  AutoDeploy?: boolean
  /**
   * <p>环境专属环境变量，创建后作用域固定为当前环境</p>
   */
  EnvVars?: Array<EnvironmentVariableInput>
}

/**
 * CreateTenantToken返回参数结构体
 */
export interface CreateTenantTokenResponse {
  /**
   * <p>签发的子 Token</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenData?: TenantTokenData
  /**
   * <p>账号 AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>主账号 Uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uin?: string
  /**
   * <p>调用方子账号 Uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseDetail请求参数结构体
 */
export interface DescribeDatabaseDetailRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID，makers- 加 8 位小写字母或数字</p>
   */
  DatabaseId: string
}

/**
 * DescribeCloudFunctionMetrics返回参数结构体
 */
export interface DescribeCloudFunctionMetricsResponse {
  /**
   * <p>时序指标数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CloudFunctionMetricsData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 平台请求中间件环境变量的保存项
 */
export interface PlatformMiddlewareEnvItem {
  /**
   * <p>变量名，1–63 位字母、数字、下划线，且不能以数字开头。</p>
   */
  Key?: string
  /**
   * <p>变量值。明文必填且非空；加密变量新建时必填，更新时可省略或留空以沿用原密文。单个值最多 5 KB（UTF-8 字节）。</p>
   */
  Value?: string
  /**
   * <p>是否加密存储。创建后不可修改，需删除后按新类型重建。</p>
   */
  IsSecret?: boolean
  /**
   * <p>加密变量改名时填原来的变量名，用于沿用原密文。</p>
   */
  SourceKey?: string
}

/**
 * DescribePlatformMiddlewareToken返回参数结构体
 */
export interface DescribePlatformMiddlewareTokenResponse {
  /**
   * <p>腾讯云 COS 桶。</p>
   */
  Bucket?: string
  /**
   * <p>腾讯云 COS 地域。</p>
   */
  Region?: string
  /**
   * <p>实际上传路径，调用ModifyPlatformMiddleware时传入。</p>
   */
  SourceKey?: string
  /**
   * <p>腾讯云 COS 桶临时密钥ID。</p>
   */
  TmpSecretId?: string
  /**
   * <p>腾讯云 COS 桶临时密钥Key。</p>
   */
  TmpSecretKey?: string
  /**
   * <p>腾讯云 COS Token。</p>
   */
  SessionToken?: string
  /**
   * <p>临时秘钥过期时间戳。</p><p>单位：秒</p>
   */
  ExpiredTime?: number
  /**
   * <p>可上传最大文件大小。</p><p>单位：字节</p>
   */
  MaxFileSizeBytes?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云函数与 Agent 请求数时序点
 */
export interface CloudFunctionRequestCountPoint {
  /**
   * <p>桶起点 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ts?: number
  /**
   * <p>调用次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * ModifyPlatformMiddleware返回参数结构体
 */
export interface ModifyPlatformMiddlewareResponse {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId?: string
  /**
   * <p>上传的中间件文件名。</p>
   */
  FileName?: string
  /**
   * <p>文件大小。</p>
   */
  FileSize?: number
  /**
   * <p>最后一次上传时间。</p>
   */
  ModifiedOn?: string
  /**
   * <p>平台中间件生效状态。</p><p>枚举值：</p><ul><li>true： 已生效</li><li>false： 未生效</li></ul>
   */
  Published?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeployments请求参数结构体
 */
export interface DescribeDeploymentsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>按部署 ID 查询</p>
   */
  DeploymentIds?: Array<string>
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<DeploymentFilter>
  /**
   * <p>偏移</p>
   */
  Offset?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  Limit?: number
  /**
   * <p>CreatedOn 或 ModifiedOn</p>
   */
  OrderBy?: string
  /**
   * <p>Asc 或 Desc</p>
   */
  OrderType?: string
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
 * DescribePlatformMiddlewareEnvs返回参数结构体
 */
export interface DescribePlatformMiddlewareEnvsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 环境
 */
export interface Environment {
  /**
   * <p>环境标识，创建后不可改</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Slug?: string
  /**
   * <p>环境名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>Production、Preview、Custom</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>关联分支，支持通配</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Branches?: Array<string>
  /**
   * <p>是否自动部署。Production 恒为 true</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoDeploy?: boolean
  /**
   * <p>绑定的自定义域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomDomains?: Array<string>
  /**
   * <p>环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvVars?: Array<EnvironmentEnvVar>
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
}

/**
 * 站点下单个 Agent 项目的调用明细
 */
export interface AgentZoneProjectMetric {
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>Agent 调用次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentCall?: number
  /**
   * <p>模型调用次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelCall?: number
}

/**
 * DescribePlatformMiddlewareEnvs请求参数结构体
 */
export interface DescribePlatformMiddlewareEnvsRequest {
  /**
   * 站点 ID，须显式指定，至少包含一个非空白字符。
   */
  ZoneId: string
}

/**
 * DeleteEnvironment返回参数结构体
 */
export interface DeleteEnvironmentResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseObjects返回参数结构体
 */
export interface DescribeDatabaseObjectsResponse {
  /**
   * <p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>public 下的表和视图</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: Array<DatabaseTable>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云函数与 Agent 最大值与均值时序点
 */
export interface CloudFunctionMaxAvgPoint {
  /**
   * <p>桶起点 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ts?: number
  /**
   * <p>区间峰值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Max?: number
  /**
   * <p>区间均值，无调用时为 null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Avg?: number
}

/**
 * BlockProject请求参数结构体
 */
export interface BlockProjectRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>操作类型，目前支持 Ban表示封禁项目， Normal表示解封项目。</p><p>枚举值：</p><ul><li>Ban： 表示封禁项目</li><li>Normal： 表示解封项目</li></ul>
   */
  Status: string
}

/**
 * DescribeKVBindings请求参数结构体
 */
export interface DescribeKVBindingsRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>精确筛选命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId?: string
  /**
   * <p>精确筛选本站项目 ID，至少包含一个非空白字符</p>
   */
  ProjectId?: string
  /**
   * <p>从第几行开始返回（从 0 计，不是页码）。仅接受非负安全整数，默认 0</p>
   */
  Offset?: number
  /**
   * <p>每页最多返回的行数，取值为 1–100 的整数，默认 20</p>
   */
  Limit?: number
}

/**
 * 数据库已绑定的项目
 */
export interface DatabaseBinding {
  /**
   * <p>绑定记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>环境变量前缀</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alias?: string
  /**
   * <p>绑定时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
}

/**
 * 平台请求中间件的 KV 命名空间绑定
 */
export interface PlatformMiddlewareKvBind {
  /**
   * <p>绑定记录 ID。</p>
   */
  Id?: string
  /**
   * <p>所属站点 ID。</p>
   */
  ZoneId?: string
  /**
   * <p>命名空间 ID，与其它 KV 接口里的 OeKvNsId 相同。</p>
   */
  NamespaceId?: string
  /**
   * <p>脚本里使用的全局变量名。</p>
   */
  VarName?: string
  /**
   * <p>命名空间名称。</p>
   */
  Namespace?: string
  /**
   * <p>创建时间。</p>
   */
  CreatedOn?: string
  /**
   * <p>最近修改时间。</p>
   */
  ModifiedOn?: string
}

/**
 * CancelDeployment请求参数结构体
 */
export interface CancelDeploymentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>部署 ID。只能取消 Pending 或 Process 状态的部署</p>
   */
  DeploymentId: string
}

/**
 * 云函数与 Agent 请求路径 Top 项
 */
export interface CloudFunctionPathTopItem {
  /**
   * <p>请求路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>调用次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Calls?: number
}

/**
 * ModifyProjectEnvs请求参数结构体
 */
export interface ModifyProjectEnvsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>要写入的环境变量</p>
   */
  EnvVars: Array<EnvVar>
}

/**
 * DeleteKVRecord请求参数结构体
 */
export interface DeleteKVRecordRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项</p>
   */
  Key: string
}

/**
 * DescribeEnvironments返回参数结构体
 */
export interface DescribeEnvironmentsResponse {
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>环境列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environments?: Array<Environment>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * NS 归属校验信息。Makers 目前恒为 null
 */
export interface NsVerification {
  /**
   * <p>NS 服务器</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameServers?: Array<string>
}

/**
 * DescribeBlobStats返回参数结构体
 */
export interface DescribeBlobStatsResponse {
  /**
   * <p>请求与流量时序列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSeries?: Array<BlobTimeSeriesItem>
  /**
   * <p>存储容量快照曲线</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Storage?: Array<BlobStoragePoint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDatabaseBinding返回参数结构体
 */
export interface ModifyDatabaseBindingResponse {
  /**
   * <p>绑定记录 ID，以 pgbind- 开头。</p><p>绑定记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>绑定的环境变量前缀。</p><p>别名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alias?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProjectCustomDomains返回参数结构体
 */
export interface DeleteProjectCustomDomainsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPlatformMiddlewareEnvs请求参数结构体
 */
export interface ModifyPlatformMiddlewareEnvsRequest {
  /**
   * 站点 ID，须显式指定，至少包含一个非空白字符。
   */
  ZoneId: string
  /**
   * 完整目标环境变量列表，最多 64 项；传空数组清空全部变量。
   */
  Envs: Array<PlatformMiddlewareEnvItem>
}

/**
 * CreateDeployment返回参数结构体
 */
export interface CreateDeploymentResponse {
  /**
   * <p>部署 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDeployment请求参数结构体
 */
export interface CreateDeploymentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>触发来源。Github、ReDeploy、Api、Webhook、Upload、Coding、Gitee、Gitlab</p>
   */
  ViaMeta: string
  /**
   * <p>环境 slug。Production、Preview 或自定义环境</p>
   */
  Env: string
  /**
   * <p>代码来源。上传制品传 Upload</p>
   */
  Provider: string
  /**
   * <p>制品类型。Zip 或 Folder</p>
   */
  DistType?: string
  /**
   * <p>已上传制品在临时桶中的对象路径</p>
   */
  TempBucketPath?: string
  /**
   * <p>构建分支</p>
   */
  RepoBranch?: string
  /**
   * <p>提交哈希</p>
   */
  RepoCommitHash?: string
  /**
   * <p>提交说明</p>
   */
  RepoCommitMsg?: string
  /**
   * <p>构建来源</p>
   */
  BuildFrom?: string
  /**
   * <p>模板 ID</p>
   */
  TemplateId?: string
  /**
   * <p>构建规格。当前服务端仍从 edgeone.json 读取，此字段先保留</p>
   */
  CiSpec?: string
}

/**
 * DeleteDatabase请求参数结构体
 */
export interface DeleteDatabaseRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
   */
  DatabaseId: string
}

/**
 * DeleteEnvironment请求参数结构体
 */
export interface DeleteEnvironmentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>要删除的环境标识（不区分大小写）</p>
   */
  Slug: string
}

/**
 * 环境上的变量
 */
export interface EnvironmentEnvVar {
  /**
   * <p>变量 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>变量名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>变量值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * <p>备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>生效环境 slug</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: Array<string>
}

/**
 * UnbindKVNamespaceFromProject返回参数结构体
 */
export interface UnbindKVNamespaceFromProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudFunctionProjectRequestCount返回参数结构体
 */
export interface DescribeCloudFunctionProjectRequestCountResponse {
  /**
   * <p>项目请求数聚合结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CloudFunctionProjectRequestCountData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyZoneCustomDomainEnv请求参数结构体
 */
export interface ModifyZoneCustomDomainEnvRequest {
  /**
   * <p>站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>域名</p>
   */
  Domain: string
  /**
   * <p>目标环境 slug</p>
   */
  Env: string
}

/**
 * DescribeTimingL7StatusCategoryData返回参数结构体
 */
export interface DescribeTimingL7StatusCategoryDataResponse {
  /**
   * <p>按状态码分类的 5 条时序曲线</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<GroupedTypeValueItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 站点下的自定义域名
 */
export interface ZoneDomain {
  /**
   * <p>Custom 或 Preset</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * <p>域名状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>绑定的环境 slug，默认 Production</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * <p>站点 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>加速区域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Area?: string
  /**
   * <p>CNAME</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cname?: string
  /**
   * <p>主域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MainDomain?: string
  /**
   * <p>IPv6</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ipv6?: SwitchConfig
  /**
   * <p>HTTP/2</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Http2?: SwitchConfig
  /**
   * <p>OCSP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcspStapling?: SwitchConfig
  /**
   * <p>强制 HTTPS</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ForceRedirect?: ForceRedirectConfig
  /**
   * <p>HSTS</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hsts?: HstsConfig
  /**
   * <p>归属校验</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnershipVerification?: OwnershipVerification
}

/**
 * ModifyDomainHttpConfig返回参数结构体
 */
export interface ModifyDomainHttpConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExecuteDatabaseStatement返回参数结构体
 */
export interface ExecuteDatabaseStatementResponse {
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p>
   */
  DatabaseId?: string
  /**
   * <p>实际执行范围，回显 ADMIN。</p>
   */
  Scope?: string
  /**
   * <p>最后一条语句的 PostgreSQL 命令标签。</p>
   */
  Command?: string
  /**
   * <p>最后一条语句影响或返回的行数。</p>
   */
  RowCount?: number
  /**
   * <p>最后一条语句的行结果，JSON 数组字符串。</p>
   */
  Rows?: string
  /**
   * <p>最后一条语句的结果是否截断。</p>
   */
  Truncated?: boolean
  /**
   * <p>逐条结果的 JSON 数组字符串；解码后的 Rows 是数组。</p>
   */
  Results?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云函数与 Agent 错误率时序点
 */
export interface CloudFunctionErrorRatePoint {
  /**
   * <p>桶起点 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ts?: number
  /**
   * <p>错误请求数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCount?: number
  /**
   * <p>总请求数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>错误率（0~1）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorRate?: number
}

/**
 * CancelDeployment返回参数结构体
 */
export interface CancelDeploymentResponse {
  /**
   * <p>已取消的部署 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteEventSubscriptions请求参数结构体
 */
export interface DeleteEventSubscriptionsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>要删除的订阅 ID 列表，每项为数字字符串，最多 100 个</p>
   */
  SubscriptionIds: Array<string>
}

/**
 * PutKVRecord返回参数结构体
 */
export interface PutKVRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKVRecord请求参数结构体
 */
export interface DescribeKVRecordRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
  /**
   * <p>UTF-8 文本，1–512 字节；保留空格，不允许 C0/C1 控制字符（含 DEL）或未配对的 UTF-16 代理项</p>
   */
  Key: string
}

/**
 * DescribeDatabases返回参数结构体
 */
export interface DescribeDatabasesResponse {
  /**
   * <p>数据库列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Databases?: Array<Database>
  /**
   * <p>过滤后的总条数，忽略分页</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RotateDatabaseCredential请求参数结构体
 */
export interface RotateDatabaseCredentialRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。库必须处于 READY 状态。</p>
   */
  DatabaseId: string
  /**
   * <p>PUBLISHABLE_KEY：只轮换 PublishableKey；SECRET_KEY：只轮换 SecretKey；ALL：同时轮换两把。无默认值。</p>
   */
  CredentialType: string
}

/**
 * 强制 HTTPS 跳转
 */
export interface ForceRedirectConfig {
  /**
   * on 或 off
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 301、302、307、308
注意：此字段可能返回 null，表示取不到有效值。
   */
  RedirectStatusCode?: number
}

/**
 * ModifyProjectEnvs返回参数结构体
 */
export interface ModifyProjectEnvsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目列表里返回的环境变量，只有键和值
 */
export interface ProjectEnvVar {
  /**
   * <p>变量名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>变量值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * DescribeDatabaseBindings返回参数结构体
 */
export interface DescribeDatabaseBindingsResponse {
  /**
   * <p>绑定列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bindings?: Array<DatabaseBinding>
  /**
   * <p>总条数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目列表过滤条件。同一条件的 Values 之间为或
 */
export interface ProjectFilter {
  /**
   * <p>过滤字段。ProjectId、Name、Status、Provider</p>
   */
  Name: string
  /**
   * <p>过滤值</p>
   */
  Values: Array<string>
}

/**
 * DeleteKVNamespace请求参数结构体
 */
export interface DeleteKVNamespaceRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>该站点下的 KV 命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId: string
}

/**
 * BindDatabase请求参数结构体
 */
export interface BindDatabaseRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。</p><p>库 ID。只有 READY 可以绑</p>
   */
  DatabaseId: string
  /**
   * <p>项目 ID。</p><p>项目 ID。与库须在同一站点</p>
   */
  ProjectId: string
  /**
   * <p>环境变量前缀，以字母开头，仅含字母、数字和下划线，最长 63 个字符；同一项目内唯一。 默认为 MY_PG。</p><p>环境变量前缀，默认 MY_PG。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一</p>
   */
  Alias?: string
}

/**
 * 域名归属校验信息
 */
export interface OwnershipVerification {
  /**
   * <p>DNS 校验</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DnsVerification?: DnsVerification
  /**
   * <p>文件校验</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileVerification?: FileVerification
  /**
   * <p>NS 校验</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NsVerification?: NsVerification
}

/**
 * 云函数与 Agent 时序指标响应体
 */
export interface CloudFunctionMetricsData {
  /**
   * <p>聚合粒度：5min、hour、day</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Interval?: string
  /**
   * <p>站点大区：mainland、intl</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Site?: string
  /**
   * <p>项目类型回显：cloud_function 或 agent，未传为 null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectType?: string
  /**
   * <p>查询作用域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scope?: CloudFunctionMetricsScope
  /**
   * <p>对齐后的查询起始 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: number
  /**
   * <p>对齐后的查询结束 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: number
  /**
   * <p>各指标时序数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Series?: CloudFunctionMetricsSeries
}

/**
 * ExecuteDatabaseStatement请求参数结构体
 */
export interface ExecuteDatabaseStatementRequest {
  /**
   * <p>平台托管 PostgreSQL 的库 ID，数据库必须处于 READY 状态。</p>
   */
  DatabaseId: string
  /**
   * <p>仅支持 ADMIN，兼容历史小写 admin。</p>
   */
  Scope: string
  /**
   * <p>待执行 SQL，最长 10000 字符；控制台代执行，每条 15 秒、最多返回 200 行。</p>
   */
  SQL: string
  /**
   * <p>绑定参数，JSON 数组字符串。使用时仅允许一条 SQL。</p>
   */
  Parameters: string
  /**
   * <p>工作空间 ID，必须属于当前账号。</p>
   */
  ZoneId: string
}

/**
 * DescribeZoneL7AnalysisData请求参数结构体
 */
export interface DescribeZoneL7AnalysisDataRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，ISO 8601 带时区，如 2026-12-08T15:00:00+08:00；跨度上限 32 天</p>
   */
  StartTime: string
  /**
   * <p>结束时间，ISO 8601 带时区</p>
   */
  EndTime: string
  /**
   * <p>时间粒度：min、5min、hour、day</p>
   */
  Interval: string
  /**
   * <p>指标名列表，如 l7Flow_flux、l7Flow_request、l7Flow_bandwidth</p>
   */
  MetricNames: Array<string>
}

/**
 * 项目部署地域
 */
export interface Regions {
  /**
   * <p>中国大陆地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mainland?: Array<string>
  /**
   * <p>海外地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Overseas?: Array<string>
}

/**
 * DescribeProjects请求参数结构体
 */
export interface DescribeProjectsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>页码偏移，从 0 开始。后端跳过 Offset * Limit 条</p>
   */
  Offset?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  Limit?: number
  /**
   * <p>过滤条件。Name 取值 ProjectId、Name、Status、Provider</p>
   */
  Filters?: Array<ProjectFilter>
  /**
   * <p>按项目 ID 查询</p>
   */
  ProjectIds?: Array<string>
  /**
   * <p>排序字段。CreatedOn、ModifiedOn。默认 CreatedOn</p>
   */
  OrderBy?: string
  /**
   * <p>排序方向。Asc、Desc、ASC、DESC。默认 DESC</p>
   */
  OrderType?: string
  /**
   * <p>来源。drop 时只返回 Upload 项目</p>
   */
  Source?: string
  /**
   * <p>按项目名称模糊搜索</p>
   */
  Query?: string
}

/**
 * DescribeKVNamespaces请求参数结构体
 */
export interface DescribeKVNamespacesRequest {
  /**
   * <p>站点 ID，须显式指定，至少包含一个非空白字符</p>
   */
  ZoneId: string
  /**
   * <p>精确筛选命名空间 ID，至少包含一个非空白字符</p>
   */
  NamespaceId?: string
  /**
   * <p>按名称精确相等过滤，不支持 LIKE 模糊匹配。限 1–63 个 ASCII 字母、数字、下划线或短横线</p>
   */
  Name?: string
  /**
   * <p>从第几行开始返回（从 0 计，不是页码）。仅接受非负安全整数，默认 0</p>
   */
  Offset?: number
  /**
   * <p>每页最多返回的行数，取值为 1–100 的整数，默认 20</p>
   */
  Limit?: number
}

/**
 * CreateDatabase请求参数结构体
 */
export interface CreateDatabaseRequest {
  /**
   * <p>工作空间 ID，必须属于当前账号。</p><p>Makers 站点 ID。站点守卫用来确认站点属于当前账号</p>
   */
  ZoneId: string
  /**
   * <p>库名 1–31 字符，小写字母开头，仅含小写字母、数字或下划线，不允许保留字。</p><p>数据库名称。最长 31，^[a-z][a-z0-9_]{0,30}$，且不能是保留字</p>
   */
  Name: string
  /**
   * <p>数据库地域：ap-guangzhou 或 ap-singapore。不能用公共参数 Region 替代。</p><p>库所在地域。ap-guangzhou、ap-singapore</p>
   */
  DatabaseRegion: string
  /**
   * <p>要绑定的项目 ID。省略则不绑定。</p><p>项目 ID。缺省不绑定；传入则库 READY 后绑定，别名缺省为 Name</p>
   */
  ProjectId?: string
  /**
   * <p>绑定别名，只在指定 ProjectId 时生效；默认为 Name，同一项目内唯一。</p><p>只在同时传入 ProjectId 时生效。缺省为 Name。^[A-Za-z][A-Za-z0-9_]{0,62}$，同一项目内唯一</p>
   */
  Alias?: string
  /**
   * <p>展示名，最长 128，默认等于 Name。</p><p>展示名。最长 128，默认等于 Name</p>
   */
  DisplayName?: string
}

/**
 * 分组时序曲线（如状态码分类或执行状态）
 */
export interface GroupedTypeValueItem {
  /**
   * <p>分组标识，如 1XX~5XX 或 total/ok/exception</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>曲线图例名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Legend?: string
  /**
   * <p>该分组下的指标时序列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeValue?: Array<MetricTypeValue>
}

/**
 * BindKVNamespaceToProject返回参数结构体
 */
export interface BindKVNamespaceToProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProjects返回参数结构体
 */
export interface DescribeProjectsResponse {
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>项目列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Projects?: Array<Project>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteTokens返回参数结构体
 */
export interface DeleteTokensResponse {
  /**
   * <p>删除的 Token 数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 平台托管 PostgreSQL 数据库
 */
export interface Database {
  /**
   * <p>平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * <p>按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Plan?: string
  /**
   * <p>库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>库归属站点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>失败码。成功时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCode?: string
  /**
   * <p>存储达到配额、库已被设为只读时为 true。查询失败按 false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageOverLimit?: boolean
  /**
   * <p>Data API 主机名。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiHost?: string
  /**
   * <p>Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiUrl?: string
  /**
   * <p>Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishableKey?: string
  /**
   * <p>创建时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>最后修改时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
}

/**
 * RevertDeployment返回参数结构体
 */
export interface RevertDeploymentResponse {
  /**
   * <p>切换后的生产部署 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProject返回参数结构体
 */
export interface ModifyProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 部署记录
 */
export interface Deployment {
  /**
   * <p>部署 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentId?: string
  /**
   * <p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>Success、Failed、Process、Invalid、Pending、Timeout、Cancelled</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>部署被移除前的原始状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginalStatus?: string
  /**
   * <p>构建退出码，0 表示成功</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code?: number
  /**
   * <p>构建耗时，单位毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BuildCost?: string
  /**
   * <p>触发来源。Github、ReDeploy、Api、Coding、Gitee、Upload、Gitlab</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ViaMeta?: string
  /**
   * <p>环境 slug</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * <p>分支</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoBranch?: string
  /**
   * <p>提交哈希</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoCommitHash?: string
  /**
   * <p>提交说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepoCommitMsg?: string
  /**
   * <p>本次部署的访问地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PreviewUrl?: string
  /**
   * <p>项目默认域名地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectUrl?: string
  /**
   * <p>是否为当前生产版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedInProd?: boolean
  /**
   * <p>封面地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverUrl?: string
  /**
   * <p>路由配置，JSON 字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: string
  /**
   * <p>本次部署使用的仓库地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DplRepoUrl?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
}

/**
 * 分析查询过滤条件
 */
export interface AnalysisFilter {
  /**
   * <p>过滤字段名，如 domain、host、functionName</p>
   */
  Key: string
  /**
   * <p>运算符：equals、notEquals、include、notInclude、startWith、notStartWith、endWith、notEndWith</p>
   */
  Operator: string
  /**
   * <p>过滤值列表</p>
   */
  Value: Array<string>
}

/**
 * HSTS 配置
 */
export interface HstsConfig {
  /**
   * on 或 off
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 有效期，秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxAge?: number
  /**
   * on 或 off
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncludeSubDomains?: string
  /**
   * on 或 off
注意：此字段可能返回 null，表示取不到有效值。
   */
  Preload?: string
}

/**
 * KV 命名空间元数据
 */
export interface KVNamespaceItem {
  /**
   * <p>命名空间 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NamespaceId?: string
  /**
   * <p>命名空间名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
}

/**
 * DescribeDeploymentLog请求参数结构体
 */
export interface DescribeDeploymentLogRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>部署 ID</p>
   */
  DeploymentId: string
}

/**
 * CreateDatabase返回参数结构体
 */
export interface CreateDatabaseResponse {
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>数据库名称。</p><p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>数据库展示名称。</p><p>展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * <p>生效套餐，配额按此套餐计算。</p><p>按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Plan?: string
  /**
   * <p>数据库所在地域，不是公共请求接入地域。</p><p>库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>数据库归属工作空间。</p><p>库归属站点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>库状态：CREATING、READY、MIGRATING、DELETING、DELETED 或 FAILED。</p><p>库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>建库失败码，例如 ProvisionFailed；成功时为 null。</p><p>失败码。成功时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCode?: string
  /**
   * <p>是否因存储超限被设为只读；读取失败时为 false。</p><p>存储达到配额、库已被设为只读时为 true。查询失败按 false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageOverLimit?: boolean
  /**
   * <p>Data API 主机名；不可用时不返回。</p><p>Data API 主机名。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiHost?: string
  /**
   * <p>Data API 地址；不可用时不返回。</p><p>Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiUrl?: string
  /**
   * <p>Data API 可公开密钥，以 pk_ 开头；没有时不返回。</p><p>Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishableKey?: string
  /**
   * <p>创建时间。</p><p>创建时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>最后修改时间。</p><p>最后修改时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Blob 存储容量快照点
 */
export interface BlobStoragePoint {
  /**
   * <p>快照时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotTime?: string
  /**
   * <p>存储总大小（字节）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalSizeBytes?: number
  /**
   * <p>对象总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectCount?: number
}

/**
 * DescribeZoneCustomDomains返回参数结构体
 */
export interface DescribeZoneCustomDomainsResponse {
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>域名列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PagesDomains?: Array<ZoneDomain>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProject请求参数结构体
 */
export interface ModifyProjectRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>项目名称</p>
   */
  Name?: string
  /**
   * <p>项目根目录</p>
   */
  RootDir?: string
  /**
   * <p>构建产物目录</p>
   */
  OutputDir?: string
  /**
   * <p>构建命令</p>
   */
  BuildCmd?: string
  /**
   * <p>安装命令</p>
   */
  InstallCmd?: string
  /**
   * <p>框架</p>
   */
  Framework?: string
  /**
   * <p>封面地址</p>
   */
  CoverUrl?: string
  /**
   * <p>Node.js 版本</p>
   */
  NodeJsVersion?: string
  /**
   * <p>构建规格</p><p>枚举值：</p><ul><li>standard： 4C6G，默认档，所有套餐可用</li><li>enhanced： 8C14G，专业版及以上可用；低配套餐声明时按 standard 处理并提示升级</li></ul>
   */
  BuildMachine?: string
}

/**
 * ModifyEnvironment请求参数结构体
 */
export interface ModifyEnvironmentRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>要修改的环境标识（不区分大小写），内置环境为 Production、Preview</p>
   */
  Slug: string
  /**
   * <p>环境名称，2~32 个字符；内置环境不允许修改</p>
   */
  Name?: string
  /**
   * <p>关联的 Git 分支规则列表，支持 glob 通配符，单条最长 255 个字符；传入即整体替换，不能与项目内其他环境重叠</p>
   */
  Branches?: Array<string>
  /**
   * <p>推送关联分支时是否自动部署；对 Production 环境不生效</p>
   */
  AutoDeploy?: boolean
  /**
   * <p>环境专属环境变量。不传则保持不变；传入（包括空数组）则全量替换：未出现在列表中的变量会被删除，新 Key 会新增</p>
   */
  EnvVars?: Array<EnvironmentVariableInput>
}

/**
 * DescribeKVKeys返回参数结构体
 */
export interface DescribeKVKeysResponse {
  /**
   * <p>匹配的键名列表，不含值；没有匹配项时为空数组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Keys?: Array<string>
  /**
   * <p>还有下一页时，作为下次请求的 Cursor 原样传入；末页为空字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextCursor?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据库列表过滤条件
 */
export interface DatabaseFilter {
  /**
   * <p>库名前缀匹配，LIKE 通配符已转义。最长 64</p>
   */
  Name?: string
  /**
   * <p>精确匹配。CREATING、READY、MIGRATING、DELETING、FAILED。不接受 DELETED</p>
   */
  Status?: string
  /**
   * <p>库地域精确匹配。ap-guangzhou、ap-singapore</p>
   */
  Region?: string
  /**
   * <p>站点精确匹配。最长 64</p>
   */
  ZoneId?: string
}

/**
 * DescribeBlobStats请求参数结构体
 */
export interface DescribeBlobStatsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>聚合粒度：5min、1hour、1day</p>
   */
  Granularity: string
  /**
   * <p>UTC 开始时间，格式 YYYY-MM-DD HH:mm:ss</p>
   */
  StartTime: string
  /**
   * <p>UTC 结束时间，格式 YYYY-MM-DD HH:mm:ss</p>
   */
  EndTime: string
  /**
   * <p>项目 ID，不传则按站点汇总</p>
   */
  ProjectId?: string
  /**
   * <p>时区偏移（分钟，UTC 以东为正，如 UTC+8 为 480）</p>
   */
  TimezoneOffset?: number
}

/**
 * 平台中间件
 */
export interface MiddlewareScript {
  /**
   * <p>工作空间ID。</p>
   */
  ZoneId?: string
  /**
   * <p>中间件文件名。</p>
   */
  FileName?: string
  /**
   * <p>中间件文件大小。</p>
   */
  FileSize?: number
  /**
   * <p>最后一次上传时间。</p>
   */
  ModifiedOn?: string
  /**
   * <p>中间件生效状态。</p>
   */
  Published?: boolean
}

/**
 * 按项目聚合云函数与 Agent 请求数响应体
 */
export interface CloudFunctionProjectRequestCountData {
  /**
   * <p>站点大区：mainland、intl</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Site?: string
  /**
   * <p>查询作用域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scope?: CloudFunctionProjectRequestCountScope
  /**
   * <p>对齐后的查询起始 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: number
  /**
   * <p>对齐后的查询结束 UTC 毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: number
  /**
   * <p>按请求数倒序的项目列表，最多 1000 条</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<CloudFunctionProjectRequestCountItem>
}

/**
 * RevealDatabaseCredential返回参数结构体
 */
export interface RevealDatabaseCredentialResponse {
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>固定为 authenticator。</p><p>固定 authenticator</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scope?: string
  /**
   * <p>Data API 可公开密钥，以 pk_ 开头；没有时不返回。</p><p>pk_ 开头。台账里没有时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishableKey?: string
  /**
   * <p>只在服务端使用，以 sk_ 开头；没有时不返回。</p><p>sk_ 开头。只能放服务端。台账里没有时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretKey?: string
  /**
   * <p>Data API 主机名；不可用时不返回。</p><p>Data API 主机名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiHost?: string
  /**
   * <p>Data API 地址；不可用时不返回。</p><p>https://{DataApiHost}/rest/v1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimingFunctionRequestCountData请求参数结构体
 */
export interface DescribeTimingFunctionRequestCountDataRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，ISO 8601 带时区</p>
   */
  StartTime: string
  /**
   * <p>结束时间，ISO 8601 带时区</p>
   */
  EndTime: string
  /**
   * <p>时间粒度：min、5min、hour、day</p>
   */
  Interval: string
  /**
   * <p>统计地域：global、mainland、overseas</p>
   */
  Area?: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId?: string
  /**
   * <p>部署环境 slug</p>
   */
  Env?: string
  /**
   * <p>指定域名列表</p>
   */
  Hosts?: Array<string>
}

/**
 * DescribeDeployments返回参数结构体
 */
export interface DescribeDeploymentsResponse {
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>部署列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Deployments?: Array<Deployment>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 环境专属环境变量
 */
export interface EnvironmentVariableInput {
  /**
   * <p>环境变量 ID。仅 ModifyEnvironment 使用：传入已有变量的 ID 表示按 ID 修改该变量（可改 Key）；CreateEnvironment 忽略此字段</p>
   */
  Id?: number
  /**
   * <p>变量名，最长 255 个字符，同一请求内不可重复</p>
   */
  Key?: string
  /**
   * <p>变量值，最长 1000 个字符</p>
   */
  Value?: string
  /**
   * <p>备注，最长 255 个字符</p>
   */
  Comment?: string
}

/**
 * DescribeZoneCustomDomains请求参数结构体
 */
export interface DescribeZoneCustomDomainsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>只查询这些域名。不传则返回项目下的域名</p>
   */
  CustomDomains?: Array<CustomDomainInput>
}

/**
 * DescribeProjectEnvs请求参数结构体
 */
export interface DescribeProjectEnvsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>项目 ID</p>
   */
  ProjectId: string
  /**
   * <p>只返回该环境 slug 的变量</p>
   */
  Env?: string
}

/**
 * DescribeAgentMetricsByZone返回参数结构体
 */
export interface DescribeAgentMetricsByZoneResponse {
  /**
   * <p>概览 KPI 指标列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Overview?: Array<AgentOverviewItem>
  /**
   * <p>时序图表列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Charts?: Array<AgentMetricChart>
  /**
   * <p>站点下全量 Agent 项目数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * <p>当前页按项目拆分的明细列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Projects?: Array<AgentZoneProjectMetric>
  /**
   * <p>是否触达 APM 单次返回上限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HitLimit?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseDetail返回参数结构体
 */
export interface DescribeDatabaseDetailResponse {
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>平台托管 PostgreSQL 的库 ID，makers- 加 8 位小写字母或数字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>数据库名称。</p><p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>数据库展示名称。</p><p>展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * <p>生效套餐，配额按此套餐计算。</p><p>按站点推导的套餐。plan-free、plan-makers-pro、plan-makers-business。库数上限按这个套餐算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Plan?: string
  /**
   * <p>数据库所在地域，不是公共请求接入地域。</p><p>库所在地域。ap-guangzhou、ap-singapore。这是库地域，不是公共参数 Region</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>数据库归属工作空间。</p><p>库归属站点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: string
  /**
   * <p>库状态：CREATING、READY、MIGRATING、DELETING、DELETED 或 FAILED。</p><p>库状态。CREATING、READY、MIGRATING、DELETING、DELETED、FAILED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>建库失败码，例如 ProvisionFailed；成功时为 null。</p><p>失败码。成功时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCode?: string
  /**
   * <p>是否因存储超限被设为只读；读取失败时为 false。</p><p>存储达到配额、库已被设为只读时为 true。查询失败按 false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageOverLimit?: boolean
  /**
   * <p>Data API 主机名；不可用时不返回。</p><p>Data API 主机名。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiHost?: string
  /**
   * <p>Data API 地址；不可用时不返回。</p><p>Data API 地址，https://{DataApiHost}/rest/v1。未知地域时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataApiUrl?: string
  /**
   * <p>Data API 可公开密钥，以 pk_ 开头；没有时不返回。</p><p>Data API 可公开密钥，pk_ 开头。台账里没有时不返回。sk_ 只在 RevealDatabaseCredential 下发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishableKey?: string
  /**
   * <p>创建时间。</p><p>创建时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedOn?: string
  /**
   * <p>最后修改时间。</p><p>最后修改时间，ISO 8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedOn?: string
  /**
   * <p>数据库实际磁盘用量（字节）；仅 READY 且读到用量时返回，缺省不等于 0。</p>
   */
  StorageUsedBytes?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEventSubscriptions返回参数结构体
 */
export interface DescribeEventSubscriptionsResponse {
  /**
   * <p>符合条件的订阅总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>订阅列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscriptionList?: Array<EventSubscription>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimingL7StatusCategoryData请求参数结构体
 */
export interface DescribeTimingL7StatusCategoryDataRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>开始时间，ISO 8601 带时区</p>
   */
  StartTime: string
  /**
   * <p>结束时间，ISO 8601 带时区</p>
   */
  EndTime: string
  /**
   * <p>时间粒度：min、5min、hour、day</p>
   */
  Interval: string
  /**
   * <p>过滤条件列表</p>
   */
  Filters?: Array<AnalysisFilter>
  /**
   * <p>统计地域：global、mainland、overseas</p>
   */
  Area?: string
  /**
   * <p>项目 ID，按单项目过滤</p>
   */
  ProjectId?: string
  /**
   * <p>部署环境 slug</p>
   */
  Env?: string
  /**
   * <p>指定域名列表（优先于 ProjectId 自动查域名）</p>
   */
  Hosts?: Array<string>
}

/**
 * DescribePlatformMiddlewareKvBinds返回参数结构体
 */
export interface DescribePlatformMiddlewareKvBindsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEnvironment返回参数结构体
 */
export interface ModifyEnvironmentResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindDatabase返回参数结构体
 */
export interface UnbindDatabaseResponse {
  /**
   * <p>绑定记录 ID，以 pgbind- 开头。</p><p>绑定记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>平台托管 PostgreSQL 的库 ID。</p><p>库 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>项目 ID。</p><p>项目 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateZoneCustomDomain返回参数结构体
 */
export interface CreateZoneCustomDomainResponse {
  /**
   * <p>域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * <p>域名配置 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 环境变量。Env 缺省或空数组表示全局，写入时展开为项目当前全部环境
 */
export interface EnvVar {
  /**
   * <p>变量名，最长 255</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * <p>变量值，最长 1000</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value: string
  /**
   * <p>变量 ID。创建时不传</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>备注，最长 255</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>生效环境 slug，例如 Production、Preview。同 Key 的多行环境不能重叠</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: Array<string>
}

/**
 * 部署列表过滤条件
 */
export interface DeploymentFilter {
  /**
   * <p>过滤字段。ProjectId、DeploymentId、Name、Status、StartTime、EndTime、RepoBranch</p>
   */
  Name: string
  /**
   * <p>过滤值</p>
   */
  Values: Array<string>
}

/**
 * CreateEventSubscriptions请求参数结构体
 */
export interface CreateEventSubscriptionsRequest {
  /**
   * <p>Makers 站点 ID</p>
   */
  ZoneId: string
  /**
   * <p>订阅的事件类型列表，至少 1 个。取值：deployment.created（部署创建）、deployment.building（部署构建中）、deployment.succeeded（部署成功）、deployment.failed（部署失败）、deployment.promoted（部署发布）、project.created（项目创建）、project.deleted（项目删除）、project.updated（项目更新）、domain.added（域名添加）、domain.verified（域名验证通过）、domain.ssl.issued（域名证书签发）</p>
   */
  EventTypes: Array<string>
  /**
   * <p>通知方式。取值：webhook（Webhook 推送）、internal（站内信）</p>
   */
  NotificationType: string
  /**
   * <p>订阅的项目 ID 列表，单个 ID 长度 6~64。不传表示订阅站点下全部项目（含后续新建项目）</p>
   */
  ProjectIds?: Array<string>
  /**
   * <p>Webhook 推送地址，必须以 http:// 或 https:// 开头，最长 500 个字符。NotificationType 为 webhook 时必填</p>
   */
  TargetUrl?: string
  /**
   * <p>Webhook 鉴权 Token，长度 8~128，推送时携带供接收方校验来源。不传时自动生成并在出参中返回</p>
   */
  WebhookToken?: string
  /**
   * <p>是否启用订阅，默认 true</p>
   */
  IsActive?: boolean
}

/**
 * DeleteKVRecord返回参数结构体
 */
export interface DeleteKVRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
