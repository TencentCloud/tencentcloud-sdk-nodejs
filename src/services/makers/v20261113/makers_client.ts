/* eslint-disable @typescript-eslint/no-unused-vars */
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
import { AbstractClient } from "../../../common/abstract_client"
import { ClientConfig } from "../../../common/interface"
import {
  RevealDatabaseCredentialRequest,
  DeleteProjectCustomDomainsRequest,
  DeleteProjectRequest,
  RotateDatabaseCredentialResponse,
  DescribeDatabasesRequest,
  ModifyEventSubscriptionsRequest,
  CloudFunctionProjectRequestCountItem,
  DescribeProjectDatabasesRequest,
  BindDatabaseResponse,
  ProjectDatabase,
  CustomDomainInput,
  DescribePlatformMiddlewareResponse,
  DescribeZoneL7AnalysisDataResponse,
  BindKVNamespaceToProjectRequest,
  DescribeTimingFunctionAnalysisDataResponse,
  DescribePlatformMiddlewareKvBindsRequest,
  DescribeAgentMetricsByZoneRequest,
  DescribeProjectDatabasesResponse,
  DescribeTimingFunctionAnalysisDataRequest,
  RevertDeploymentRequest,
  AgentMetricChart,
  UnbindDatabaseRequest,
  DescribeCosTempTokenResponse,
  DescribeKVRecordResponse,
  CreateEventSubscriptionsResponse,
  Project,
  DescribeEventSubscriptionsRequest,
  DescribeKVNamespacesResponse,
  DescribeTimingFunctionRequestCountDataResponse,
  DnsVerification,
  PutKVRecordRequest,
  EventSubscription,
  DeleteTokensRequest,
  PlatformMiddlewareKvBindItem,
  CreateEnvironmentResponse,
  CreateZoneCustomDomainRequest,
  DeleteKVNamespaceResponse,
  DescribeEnvironmentsRequest,
  AgentOverviewItem,
  DeletePlatformMiddlewareRequest,
  DeletePlatformMiddlewareResponse,
  DescribeKVKeysRequest,
  DescribeCosTempTokenRequest,
  CreateProjectRequest,
  TenantTokenData,
  DescribeDeploymentLogResponse,
  ModifyDomainHttpConfigRequest,
  ProjectDeployment,
  CosCredentials,
  CloudFunctionMetricsSeries,
  CustomDomainItem,
  DescribeDatabaseBindingsRequest,
  CloudFunctionProjectRequestCountScope,
  DescribeKVBindingsResponse,
  L7AnalysisDataItem,
  AgentMetricPoint,
  DeleteEventSubscriptionsResponse,
  ModifyPlatformMiddlewareRequest,
  ModifyZoneCustomDomainEnvResponse,
  ModifyPlatformMiddlewareEnvsResponse,
  CreateKVNamespaceResponse,
  DescribeDatabaseQuotaRequest,
  CloudFunctionStatusCodePoint,
  DeleteProjectEnvsRequest,
  DeleteProjectEnvsResponse,
  DescribeDatabaseQuotaResponse,
  UnbindKVNamespaceFromProjectRequest,
  CreateTenantTokenRequest,
  DescribeProjectEnvsResponse,
  DeleteDatabaseResponse,
  KVBindingItem,
  DescribeCloudFunctionProjectRequestCountRequest,
  SwitchConfig,
  ModifyDatabaseBindingRequest,
  DescribeDatabaseObjectsRequest,
  MetricTypeValue,
  BlockProjectResponse,
  ModifyPlatformMiddlewareKvBindsRequest,
  BlobTimeSeriesItem,
  CloudFunctionMetricsScope,
  FileVerification,
  DescribePlatformMiddlewareTokenRequest,
  CreateProjectResponse,
  TimingDetail,
  CreateKVNamespaceRequest,
  DeleteProjectResponse,
  DescribeCloudFunctionMetricsRequest,
  DatabaseTable,
  CloudFunctionMemDurationPoint,
  ModifyEventSubscriptionsResponse,
  DescribePlatformMiddlewareRequest,
  ModifyPlatformMiddlewareKvBindsResponse,
  CreateEnvironmentRequest,
  CreateTenantTokenResponse,
  DescribeDatabaseDetailRequest,
  DescribeCloudFunctionMetricsResponse,
  PlatformMiddlewareEnvItem,
  DescribePlatformMiddlewareTokenResponse,
  CloudFunctionRequestCountPoint,
  ModifyPlatformMiddlewareResponse,
  DescribeDeploymentsRequest,
  DescribePlatformMiddlewareEnvsResponse,
  Environment,
  AgentZoneProjectMetric,
  DescribePlatformMiddlewareEnvsRequest,
  DeleteEnvironmentResponse,
  DescribeDatabaseObjectsResponse,
  CloudFunctionMaxAvgPoint,
  BlockProjectRequest,
  DescribeKVBindingsRequest,
  DatabaseBinding,
  PlatformMiddlewareKvBind,
  CancelDeploymentRequest,
  CloudFunctionPathTopItem,
  ModifyProjectEnvsRequest,
  DeleteKVRecordRequest,
  DescribeEnvironmentsResponse,
  NsVerification,
  DescribeBlobStatsResponse,
  ModifyDatabaseBindingResponse,
  DeleteProjectCustomDomainsResponse,
  ModifyPlatformMiddlewareEnvsRequest,
  CreateDeploymentResponse,
  CreateDeploymentRequest,
  DeleteDatabaseRequest,
  DeleteEnvironmentRequest,
  EnvironmentEnvVar,
  UnbindKVNamespaceFromProjectResponse,
  DescribeCloudFunctionProjectRequestCountResponse,
  ModifyZoneCustomDomainEnvRequest,
  DescribeTimingL7StatusCategoryDataResponse,
  ZoneDomain,
  ModifyDomainHttpConfigResponse,
  ExecuteDatabaseStatementResponse,
  CloudFunctionErrorRatePoint,
  CancelDeploymentResponse,
  DeleteEventSubscriptionsRequest,
  PutKVRecordResponse,
  DescribeKVRecordRequest,
  DescribeDatabasesResponse,
  RotateDatabaseCredentialRequest,
  ForceRedirectConfig,
  ModifyProjectEnvsResponse,
  ProjectEnvVar,
  DescribeDatabaseBindingsResponse,
  ProjectFilter,
  DeleteKVNamespaceRequest,
  BindDatabaseRequest,
  OwnershipVerification,
  CloudFunctionMetricsData,
  ExecuteDatabaseStatementRequest,
  DescribeZoneL7AnalysisDataRequest,
  Regions,
  DescribeProjectsRequest,
  DescribeKVNamespacesRequest,
  CreateDatabaseRequest,
  GroupedTypeValueItem,
  BindKVNamespaceToProjectResponse,
  DescribeProjectsResponse,
  DeleteTokensResponse,
  Database,
  RevertDeploymentResponse,
  ModifyProjectResponse,
  Deployment,
  AnalysisFilter,
  HstsConfig,
  KVNamespaceItem,
  DescribeDeploymentLogRequest,
  CreateDatabaseResponse,
  BlobStoragePoint,
  DescribeZoneCustomDomainsResponse,
  ModifyProjectRequest,
  ModifyEnvironmentRequest,
  DescribeKVKeysResponse,
  DatabaseFilter,
  DescribeBlobStatsRequest,
  MiddlewareScript,
  CloudFunctionProjectRequestCountData,
  RevealDatabaseCredentialResponse,
  DescribeTimingFunctionRequestCountDataRequest,
  DescribeDeploymentsResponse,
  EnvironmentVariableInput,
  DescribeZoneCustomDomainsRequest,
  DescribeProjectEnvsRequest,
  DescribeAgentMetricsByZoneResponse,
  DescribeDatabaseDetailResponse,
  DescribeEventSubscriptionsResponse,
  DescribeTimingL7StatusCategoryDataRequest,
  DescribePlatformMiddlewareKvBindsResponse,
  ModifyEnvironmentResponse,
  UnbindDatabaseResponse,
  CreateZoneCustomDomainResponse,
  EnvVar,
  DeploymentFilter,
  CreateEventSubscriptionsRequest,
  DeleteKVRecordResponse,
} from "./makers_models"

/**
 * makers client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("makers.tencentcloudapi.com", "2026-11-13", clientConfig)
  }

  /**
   * 把一个自定义域名绑到项目的指定环境。
   */
  async CreateZoneCustomDomain(
    req: CreateZoneCustomDomainRequest,
    cb?: (error: string, rep: CreateZoneCustomDomainResponse) => void
  ): Promise<CreateZoneCustomDomainResponse> {
    return this.request("CreateZoneCustomDomain", req, cb)
  }

  /**
   * 删除指定站点内已无项目绑定的新 KV 命名空间。仍被任何项目绑定时返回 ResourceInUse.KVNamespaceBound，须先解除全部绑定；不支持 Force 参数，不级联解绑。命名空间不存在时返回错误，不按删除成功处理。成功时无业务返回字段。
   */
  async DeleteKVNamespace(
    req: DeleteKVNamespaceRequest,
    cb?: (error: string, rep: DeleteKVNamespaceResponse) => void
  ): Promise<DeleteKVNamespaceResponse> {
    return this.request("DeleteKVNamespace", req, cb)
  }

  /**
   * 列出 public 下的表和视图。库必须 READY。
   */
  async DescribeDatabaseObjects(
    req: DescribeDatabaseObjectsRequest,
    cb?: (error: string, rep: DescribeDatabaseObjectsResponse) => void
  ): Promise<DescribeDatabaseObjectsResponse> {
    return this.request("DescribeDatabaseObjects", req, cb)
  }

  /**
   * 查询站点或指定项目下 1XX、2XX、3XX、4XX、5XX 五类 L7 状态码请求数时序曲线。
   */
  async DescribeTimingL7StatusCategoryData(
    req: DescribeTimingL7StatusCategoryDataRequest,
    cb?: (error: string, rep: DescribeTimingL7StatusCategoryDataResponse) => void
  ): Promise<DescribeTimingL7StatusCategoryDataResponse> {
    return this.request("DescribeTimingL7StatusCategoryData", req, cb)
  }

  /**
   * 查询站点或项目下边缘函数总请求数、执行成功数与执行异常数三条时序曲线。
   */
  async DescribeTimingFunctionRequestCountData(
    req: DescribeTimingFunctionRequestCountDataRequest,
    cb?: (error: string, rep: DescribeTimingFunctionRequestCountDataResponse) => void
  ): Promise<DescribeTimingFunctionRequestCountDataResponse> {
    return this.request("DescribeTimingFunctionRequestCountData", req, cb)
  }

  /**
   * 查询项目的部署记录。
   */
  async DescribeDeployments(
    req: DescribeDeploymentsRequest,
    cb?: (error: string, rep: DescribeDeploymentsResponse) => void
  ): Promise<DescribeDeploymentsResponse> {
    return this.request("DescribeDeployments", req, cb)
  }

  /**
   * 分页查询站点下的事件订阅，支持按项目、事件类型、通知方式和启用状态筛选，按订阅 ID 升序返回。
   */
  async DescribeEventSubscriptions(
    req: DescribeEventSubscriptionsRequest,
    cb?: (error: string, rep: DescribeEventSubscriptionsResponse) => void
  ): Promise<DescribeEventSubscriptionsResponse> {
    return this.request("DescribeEventSubscriptions", req, cb)
  }

  /**
   * 查询当前账号在指定站点的新 KV 项目绑定。省略所有过滤条件时列出本站新 KV 的绑定；同时传入 NamespaceId 和 ProjectId 时取交集。按 ProjectId 查询时，项目校验可能返回 ResourceNotFound。
   */
  async DescribeKVBindings(
    req: DescribeKVBindingsRequest,
    cb?: (error: string, rep: DescribeKVBindingsResponse) => void
  ): Promise<DescribeKVBindingsResponse> {
    return this.request("DescribeKVBindings", req, cb)
  }

  /**
   * 在指定命名空间内分页列出键名，可按前缀过滤；不返回值。NextCursor 为空字符串时停止翻页。
   */
  async DescribeKVKeys(
    req: DescribeKVKeysRequest,
    cb?: (error: string, rep: DescribeKVKeysResponse) => void
  ): Promise<DescribeKVKeysResponse> {
    return this.request("DescribeKVKeys", req, cb)
  }

  /**
   * 查询指定工作空间（站点）下平台请求中间件的环境变量列表，按创建时间倒序。加密变量的 Value 固定返回空字符串；环境变量注入到 fetch(request, env, ctx) 的 env 上，最多 64 个。
   */
  async DescribePlatformMiddlewareEnvs(
    req: DescribePlatformMiddlewareEnvsRequest,
    cb?: (error: string, rep: DescribePlatformMiddlewareEnvsResponse) => void
  ): Promise<DescribePlatformMiddlewareEnvsResponse> {
    return this.request("DescribePlatformMiddlewareEnvs", req, cb)
  }

  /**
   * 查询平台中间件上传Token。
   */
  async DescribePlatformMiddlewareToken(
    req: DescribePlatformMiddlewareTokenRequest,
    cb?: (error: string, rep: DescribePlatformMiddlewareTokenResponse) => void
  ): Promise<DescribePlatformMiddlewareTokenResponse> {
    return this.request("DescribePlatformMiddlewareToken", req, cb)
  }

  /**
   * 查询站点维度 Agent 调用、模型调用、错误率、平均耗时、Token 消耗 KPI 概览、时序图表及按项目分页明细。
   */
  async DescribeAgentMetricsByZone(
    req: DescribeAgentMetricsByZoneRequest,
    cb?: (error: string, rep: DescribeAgentMetricsByZoneResponse) => void
  ): Promise<DescribeAgentMetricsByZoneResponse> {
    return this.request("DescribeAgentMetricsByZone", req, cb)
  }

  /**
   * 创建部署。上传制品时 ViaMeta 和 Provider 传 Upload，TempBucketPath 传已上传对象的路径。
   */
  async CreateDeployment(
    req: CreateDeploymentRequest,
    cb?: (error: string, rep: CreateDeploymentResponse) => void
  ): Promise<CreateDeploymentResponse> {
    return this.request("CreateDeployment", req, cb)
  }

  /**
   * 修改域名的 HTTP 配置，包括 IPv6、HTTP/2、OCSP 装订、强制 HTTPS 跳转与 HSTS。未传的配置项保持原值。
   */
  async ModifyDomainHttpConfig(
    req: ModifyDomainHttpConfigRequest,
    cb?: (error: string, rep: ModifyDomainHttpConfigResponse) => void
  ): Promise<ModifyDomainHttpConfigResponse> {
    return this.request("ModifyDomainHttpConfig", req, cb)
  }

  /**
   * 按域名解绑项目的自定义域名。
   */
  async DeleteProjectCustomDomains(
    req: DeleteProjectCustomDomainsRequest,
    cb?: (error: string, rep: DeleteProjectCustomDomainsResponse) => void
  ): Promise<DeleteProjectCustomDomainsResponse> {
    return this.request("DeleteProjectCustomDomains", req, cb)
  }

  /**
   * 更新密钥信息 PUBLISHABLE_KEY ，SECRET_KEY，更新后旧密钥立即失效。项目需要重新部署才能更新到新的密钥，过程中访问会中断。
   */
  async RotateDatabaseCredential(
    req: RotateDatabaseCredentialRequest,
    cb?: (error: string, rep: RotateDatabaseCredentialResponse) => void
  ): Promise<RotateDatabaseCredentialResponse> {
    return this.request("RotateDatabaseCredential", req, cb)
  }

  /**
   * 按传入的 EnvVars 写入环境变量。
   */
  async ModifyProjectEnvs(
    req: ModifyProjectEnvsRequest,
    cb?: (error: string, rep: ModifyProjectEnvsResponse) => void
  ): Promise<ModifyProjectEnvsResponse> {
    return this.request("ModifyProjectEnvs", req, cb)
  }

  /**
   * 修改已有绑定的别名。别名不变时直接成功。没有这条绑定返回 ResourceNotFound。
   */
  async ModifyDatabaseBinding(
    req: ModifyDatabaseBindingRequest,
    cb?: (error: string, rep: ModifyDatabaseBindingResponse) => void
  ): Promise<ModifyDatabaseBindingResponse> {
    return this.request("ModifyDatabaseBinding", req, cb)
  }

  /**
   * 按完整键名删除单条记录，成功时无业务返回字段。已确认键不存在也视为成功；命名空间不存在、无权限或服务出错不视为成功。
   */
  async DeleteKVRecord(
    req: DeleteKVRecordRequest,
    cb?: (error: string, rep: DeleteKVRecordResponse) => void
  ): Promise<DeleteKVRecordResponse> {
    return this.request("DeleteKVRecord", req, cb)
  }

  /**
   * 查询项目环境变量。不传 Env 时返回全部作用域。
   */
  async DescribeProjectEnvs(
    req: DescribeProjectEnvsRequest,
    cb?: (error: string, rep: DescribeProjectEnvsResponse) => void
  ): Promise<DescribeProjectEnvsResponse> {
    return this.request("DescribeProjectEnvs", req, cb)
  }

  /**
   * 查询站点或指定项目下 Blob 的读写请求次数、上下行流量时序以及存储容量快照曲线。
   */
  async DescribeBlobStats(
    req: DescribeBlobStatsRequest,
    cb?: (error: string, rep: DescribeBlobStatsResponse) => void
  ): Promise<DescribeBlobStatsResponse> {
    return this.request("DescribeBlobStats", req, cb)
  }

  /**
   * 修改项目环境的名称、关联分支、自动部署开关或环境专属环境变量，通过 ProjectId + Slug 定位环境，Slug 不可修改。内置环境（Production、Preview）不允许修改名称；Production 始终自动部署，AutoDeploy 对其不生效。传入 EnvVars 时全量替换该环境下可见的环境变量。
   */
  async ModifyEnvironment(
    req: ModifyEnvironmentRequest,
    cb?: (error: string, rep: ModifyEnvironmentResponse) => void
  ): Promise<ModifyEnvironmentResponse> {
    return this.request("ModifyEnvironment", req, cb)
  }

  /**
   * 取消 Pending 或 Process 状态的部署。
   */
  async CancelDeployment(
    req: CancelDeploymentRequest,
    cb?: (error: string, rep: CancelDeploymentResponse) => void
  ): Promise<CancelDeploymentResponse> {
    return this.request("CancelDeployment", req, cb)
  }

  /**
   * 在显式指定的站点创建新 KV 命名空间，返回其 NamespaceId；创建时不可传入 NamespaceId。
   */
  async CreateKVNamespace(
    req: CreateKVNamespaceRequest,
    cb?: (error: string, rep: CreateKVNamespaceResponse) => void
  ): Promise<CreateKVNamespaceResponse> {
    return this.request("CreateKVNamespace", req, cb)
  }

  /**
   * 查询指定工作空间（站点）下平台请求中间件的 KV 命名空间绑定列表。绑定变量名会以 js_binding 注入运行时成为全局变量，供中间件脚本调用 KV 方法；NamespaceId 即其它 KV 接口里的 OeKvNsId。
   */
  async DescribePlatformMiddlewareKvBinds(
    req: DescribePlatformMiddlewareKvBindsRequest,
    cb?: (error: string, rep: DescribePlatformMiddlewareKvBindsResponse) => void
  ): Promise<DescribePlatformMiddlewareKvBindsResponse> {
    return this.request("DescribePlatformMiddlewareKvBinds", req, cb)
  }

  /**
   * 查询指定时间范围内站点下各项目的云函数或 Agent 请求总数，按请求数倒序返回最多 1000 个项目。
   */
  async DescribeCloudFunctionProjectRequestCount(
    req: DescribeCloudFunctionProjectRequestCountRequest,
    cb?: (error: string, rep: DescribeCloudFunctionProjectRequestCountResponse) => void
  ): Promise<DescribeCloudFunctionProjectRequestCountResponse> {
    return this.request("DescribeCloudFunctionProjectRequestCount", req, cb)
  }

  /**
   * 查询云函数或 Agent 的调用次数、执行时长、内存占用、资源使用量、状态码分布、错误率与路径 Top 时序数据。
   */
  async DescribeCloudFunctionMetrics(
    req: DescribeCloudFunctionMetricsRequest,
    cb?: (error: string, rep: DescribeCloudFunctionMetricsResponse) => void
  ): Promise<DescribeCloudFunctionMetricsResponse> {
    return this.request("DescribeCloudFunctionMetrics", req, cb)
  }

  /**
   * 通过客户本身的 admin 账号来执行 PostgreSQL 数据库的管理操作。
   */
  async ExecuteDatabaseStatement(
    req: ExecuteDatabaseStatementRequest,
    cb?: (error: string, rep: ExecuteDatabaseStatementResponse) => void
  ): Promise<ExecuteDatabaseStatementResponse> {
    return this.request("ExecuteDatabaseStatement", req, cb)
  }

  /**
   * 修改项目名称和构建配置。未传的字段保持原值。
   */
  async ModifyProject(
    req: ModifyProjectRequest,
    cb?: (error: string, rep: ModifyProjectResponse) => void
  ): Promise<ModifyProjectResponse> {
    return this.request("ModifyProject", req, cb)
  }

  /**
   * 写入单条文本记录；键已存在时覆盖其值。不支持设置过期时间。存储容量限制只阻止写入；同时达到写操作配额时优先返回 LimitExceeded.CreateKvStorageQuotaExceeded。成功时无业务返回字段。
   */
  async PutKVRecord(
    req: PutKVRecordRequest,
    cb?: (error: string, rep: PutKVRecordResponse) => void
  ): Promise<PutKVRecordResponse> {
    return this.request("PutKVRecord", req, cb)
  }

  /**
   * 为租户签发子 API Token（Type 为 tenant）。子 Token 只能访问 TenantId 相同的项目。同一租户只有一个子 Token，再次签发会按新的 Expired 续期并返回同一个 Token。可用 DeleteTokens 接口按 TenantId 删除。
   */
  async CreateTenantToken(
    req: CreateTenantTokenRequest,
    cb?: (error: string, rep: CreateTenantTokenResponse) => void
  ): Promise<CreateTenantTokenResponse> {
    return this.request("CreateTenantToken", req, cb)
  }

  /**
   * 将当前账号和站点下的新 KV 命名空间按变量名绑定到同站点的存活项目；不接受旧 KV 命名空间。成功时无业务返回字段。
   */
  async BindKVNamespaceToProject(
    req: BindKVNamespaceToProjectRequest,
    cb?: (error: string, rep: BindKVNamespaceToProjectResponse) => void
  ): Promise<BindKVNamespaceToProjectResponse> {
    return this.request("BindKVNamespaceToProject", req, cb)
  }

  /**
   * 创建平台托管 PostgreSQL。同步完成，成功时 Status 为 READY。库地域用 DatabaseRegion，不能用公共参数 Region。可选在就绪后绑定到项目。
   */
  async CreateDatabase(
    req: CreateDatabaseRequest,
    cb?: (error: string, rep: CreateDatabaseResponse) => void
  ): Promise<CreateDatabaseResponse> {
    return this.request("CreateDatabase", req, cb)
  }

  /**
   * 在站点下创建事件订阅，项目部署、项目变更、域名变更等事件发生时按通知方式推送。每个站点每种通知方式只能创建一个订阅。Webhook 方式需提供推送地址，推送时通过 WebhookToken 供接收方校验来源，未指定时自动生成。
   */
  async CreateEventSubscriptions(
    req: CreateEventSubscriptionsRequest,
    cb?: (error: string, rep: CreateEventSubscriptionsResponse) => void
  ): Promise<CreateEventSubscriptionsResponse> {
    return this.request("CreateEventSubscriptions", req, cb)
  }

  /**
   * 获取上传制品用的 COS 桶、地域、目标路径和临时密钥。
   */
  async DescribeCosTempToken(
    req: DescribeCosTempTokenRequest,
    cb?: (error: string, rep: DescribeCosTempTokenResponse) => void
  ): Promise<DescribeCosTempTokenResponse> {
    return this.request("DescribeCosTempToken", req, cb)
  }

  /**
   * 查询账号库数配额。Used 按 AppId 统计未删除的库。Limit 由入参 Plan 决定，缺省 plan-free。
   */
  async DescribeDatabaseQuota(
    req: DescribeDatabaseQuotaRequest,
    cb?: (error: string, rep: DescribeDatabaseQuotaResponse) => void
  ): Promise<DescribeDatabaseQuotaResponse> {
    return this.request("DescribeDatabaseQuota", req, cb)
  }

  /**
   * 返回构建日志的访问地址。
   */
  async DescribeDeploymentLog(
    req: DescribeDeploymentLogRequest,
    cb?: (error: string, rep: DescribeDeploymentLogResponse) => void
  ): Promise<DescribeDeploymentLogResponse> {
    return this.request("DescribeDeploymentLog", req, cb)
  }

  /**
   * 下发 Data API 的 pk_、sk_ 和地址。库必须 READY。Scope 只接受 authenticator。不返回数据库密码。
   */
  async RevealDatabaseCredential(
    req: RevealDatabaseCredentialRequest,
    cb?: (error: string, rep: RevealDatabaseCredentialResponse) => void
  ): Promise<RevealDatabaseCredentialResponse> {
    return this.request("RevealDatabaseCredential", req, cb)
  }

  /**
   * 按 EnvVars 删除环境变量。按 Id 或 Key 匹配。Value 必填但不参与匹配，可传任意值。
   */
  async DeleteProjectEnvs(
    req: DeleteProjectEnvsRequest,
    cb?: (error: string, rep: DeleteProjectEnvsResponse) => void
  ): Promise<DeleteProjectEnvsResponse> {
    return this.request("DeleteProjectEnvs", req, cb)
  }

  /**
   * 查询 Makers 站点级 L7 访问时序数据（流量、请求数、带宽），后台自动合并泛域名与非泛域名用量。
   */
  async DescribeZoneL7AnalysisData(
    req: DescribeZoneL7AnalysisDataRequest,
    cb?: (error: string, rep: DescribeZoneL7AnalysisDataResponse) => void
  ): Promise<DescribeZoneL7AnalysisDataResponse> {
    return this.request("DescribeZoneL7AnalysisData", req, cb)
  }

  /**
   * 查询平台请求中间件。
   */
  async DescribePlatformMiddleware(
    req: DescribePlatformMiddlewareRequest,
    cb?: (error: string, rep: DescribePlatformMiddlewareResponse) => void
  ): Promise<DescribePlatformMiddlewareResponse> {
    return this.request("DescribePlatformMiddleware", req, cb)
  }

  /**
   * 查询项目下的环境，含内置 Production、Preview 和自定义环境。
   */
  async DescribeEnvironments(
    req: DescribeEnvironmentsRequest,
    cb?: (error: string, rep: DescribeEnvironmentsResponse) => void
  ): Promise<DescribeEnvironmentsResponse> {
    return this.request("DescribeEnvironments", req, cb)
  }

  /**
   * 把 READY 的库绑到同站点项目。下次部署按别名注入 {Alias}_URL、{Alias}_PUBLISHABLE_KEY、{Alias}_SECRET_KEY。别名缺省 MY_PG。
   */
  async BindDatabase(
    req: BindDatabaseRequest,
    cb?: (error: string, rep: BindDatabaseResponse) => void
  ): Promise<BindDatabaseResponse> {
    return this.request("BindDatabase", req, cb)
  }

  /**
     * 修改平台请求中间件。
此接口无法直接上传文件或上传代码内容，正确步骤如下：

1. 先使用DescribePlatformMiddlewareToken查询腾讯云COS临时秘钥
2. 使用第一步的临时秘钥将中间件内容传至平台COS桶。
3. 调用此接口传入DescribePlatformMiddlewareToken返回的SourceKey和FileName。

否则此接口会报错。
     */
  async ModifyPlatformMiddleware(
    req: ModifyPlatformMiddlewareRequest,
    cb?: (error: string, rep: ModifyPlatformMiddlewareResponse) => void
  ): Promise<ModifyPlatformMiddlewareResponse> {
    return this.request("ModifyPlatformMiddleware", req, cb)
  }

  /**
   * 查询单个平台托管 PostgreSQL。不存在或不属于当前账号时返回 InvalidParameter。
   */
  async DescribeDatabaseDetail(
    req: DescribeDatabaseDetailRequest,
    cb?: (error: string, rep: DescribeDatabaseDetailResponse) => void
  ): Promise<DescribeDatabaseDetailResponse> {
    return this.request("DescribeDatabaseDetail", req, cb)
  }

  /**
   * 查询项目在站点下的自定义域名和预设域名。
   */
  async DescribeZoneCustomDomains(
    req: DescribeZoneCustomDomainsRequest,
    cb?: (error: string, rep: DescribeZoneCustomDomainsResponse) => void
  ): Promise<DescribeZoneCustomDomainsResponse> {
    return this.request("DescribeZoneCustomDomains", req, cb)
  }

  /**
   * 为项目创建自定义环境（Custom 类型）。可指定环境标识 Slug、关联 Git 分支、自动部署开关及环境专属环境变量。自定义环境数量受站点套餐限制，免费版不支持；分支规则不能与项目内其他环境重叠。
   */
  async CreateEnvironment(
    req: CreateEnvironmentRequest,
    cb?: (error: string, rep: CreateEnvironmentResponse) => void
  ): Promise<CreateEnvironmentResponse> {
    return this.request("CreateEnvironment", req, cb)
  }

  /**
   * 按完整键名读取单条记录。仅确认键不存在时返回 Found=false、Value=null；无权限、命名空间不存在或服务出错均不算缺键。
   */
  async DescribeKVRecord(
    req: DescribeKVRecordRequest,
    cb?: (error: string, rep: DescribeKVRecordResponse) => void
  ): Promise<DescribeKVRecordResponse> {
    return this.request("DescribeKVRecord", req, cb)
  }

  /**
   * 查询当前账号在指定站点的新 KV 命名空间。省略所有过滤条件时列出本站新 KV；同时传入 NamespaceId 和 Name 时取交集，Name 精确相等，不支持 LIKE 模糊匹配。
   */
  async DescribeKVNamespaces(
    req: DescribeKVNamespacesRequest,
    cb?: (error: string, rep: DescribeKVNamespacesResponse) => void
  ): Promise<DescribeKVNamespacesResponse> {
    return this.request("DescribeKVNamespaces", req, cb)
  }

  /**
   * 修改站点下已有事件订阅的项目范围、事件类型、推送地址、鉴权 Token 或启用状态，通过 SubscriptionId 定位订阅，通知方式不可修改。未传入的字段保持不变，ProjectIds、EventTypes 传入即整体替换；至少需要传入一个可修改字段。
   */
  async ModifyEventSubscriptions(
    req: ModifyEventSubscriptionsRequest,
    cb?: (error: string, rep: ModifyEventSubscriptionsResponse) => void
  ): Promise<ModifyEventSubscriptionsResponse> {
    return this.request("ModifyEventSubscriptions", req, cb)
  }

  /**
   * 解除指定站点内新 KV 命名空间与项目的绑定。两者均仍有效时，即使绑定已不存在，重复解绑也成功；项目校验可能返回 ResourceNotFound。解绑只修改管理面配置，不会实时撤销已部署版本的访问权；原部署需重新部署或刷新相关配置后才生效。成功时无业务返回字段。
   */
  async UnbindKVNamespaceFromProject(
    req: UnbindKVNamespaceFromProjectRequest,
    cb?: (error: string, rep: UnbindKVNamespaceFromProjectResponse) => void
  ): Promise<UnbindKVNamespaceFromProjectResponse> {
    return this.request("UnbindKVNamespaceFromProject", req, cb)
  }

  /**
   * 删除平台请求中间件
   */
  async DeletePlatformMiddleware(
    req: DeletePlatformMiddlewareRequest,
    cb?: (error: string, rep: DeletePlatformMiddlewareResponse) => void
  ): Promise<DeletePlatformMiddlewareResponse> {
    return this.request("DeletePlatformMiddleware", req, cb)
  }

  /**
   * 删除项目的自定义环境，内置环境（Production、Preview）不可删除。删除后该环境下的部署记录归入 Preview 环境；仅作用于该环境的环境变量被删除，多环境共享的变量仅移除该环境作用域。
   */
  async DeleteEnvironment(
    req: DeleteEnvironmentRequest,
    cb?: (error: string, rep: DeleteEnvironmentResponse) => void
  ): Promise<DeleteEnvironmentResponse> {
    return this.request("DeleteEnvironment", req, cb)
  }

  /**
   * 删除一条数据库和项目的绑定。不删库、不删项目。没有这条绑定返回 ResourceNotFound。
   */
  async UnbindDatabase(
    req: UnbindDatabaseRequest,
    cb?: (error: string, rep: UnbindDatabaseResponse) => void
  ): Promise<UnbindDatabaseResponse> {
    return this.request("UnbindDatabase", req, cb)
  }

  /**
   * 封禁或解封当前账号指定站点下的项目及域名。Status 支持 Ban或Normal。
   */
  async BlockProject(
    req: BlockProjectRequest,
    cb?: (error: string, rep: BlockProjectResponse) => void
  ): Promise<BlockProjectResponse> {
    return this.request("BlockProject", req, cb)
  }

  /**
   * 批量删除站点下的事件订阅，单次最多 100 个，重复 ID 自动去重。任一订阅不存在或不属于该站点时整批不删除并返回错误。
   */
  async DeleteEventSubscriptions(
    req: DeleteEventSubscriptionsRequest,
    cb?: (error: string, rep: DeleteEventSubscriptionsResponse) => void
  ): Promise<DeleteEventSubscriptionsResponse> {
    return this.request("DeleteEventSubscriptions", req, cb)
  }

  /**
   * 删除平台托管 PostgreSQL。已经是 DELETED 时直接成功。MIGRATING 时拒绝。
   */
  async DeleteDatabase(
    req: DeleteDatabaseRequest,
    cb?: (error: string, rep: DeleteDatabaseResponse) => void
  ): Promise<DeleteDatabaseResponse> {
    return this.request("DeleteDatabase", req, cb)
  }

  /**
   * 列出该 AppId 下未删除的库，按创建时间降序。不传 PageSize 时返回全部。
   */
  async DescribeDatabases(
    req: DescribeDatabasesRequest,
    cb?: (error: string, rep: DescribeDatabasesResponse) => void
  ): Promise<DescribeDatabasesResponse> {
    return this.request("DescribeDatabases", req, cb)
  }

  /**
   * 分页查询站点下的项目。Offset 是页码偏移，后端按 Offset * Limit 跳过。
   */
  async DescribeProjects(
    req: DescribeProjectsRequest,
    cb?: (error: string, rep: DescribeProjectsResponse) => void
  ): Promise<DescribeProjectsResponse> {
    return this.request("DescribeProjects", req, cb)
  }

  /**
   * 把生产环境切到指定的历史部署：预设域名和 Production 自定义域名指向它，并设为当前生产版本。只能切到 Env 为 Production 且 Status 为 Success 的部署，否则返回 ResourceNotFound。
   */
  async RevertDeployment(
    req: RevertDeploymentRequest,
    cb?: (error: string, rep: RevertDeploymentResponse) => void
  ): Promise<RevertDeploymentResponse> {
    return this.request("RevertDeployment", req, cb)
  }

  /**
   * 创建项目。上传制品时 Provider 传 Upload，Channel 传 Custom。
   */
  async CreateProject(
    req: CreateProjectRequest,
    cb?: (error: string, rep: CreateProjectResponse) => void
  ): Promise<CreateProjectResponse> {
    return this.request("CreateProject", req, cb)
  }

  /**
   * 把已绑定的自定义域名切到另一个环境。
   */
  async ModifyZoneCustomDomainEnv(
    req: ModifyZoneCustomDomainEnvRequest,
    cb?: (error: string, rep: ModifyZoneCustomDomainEnvResponse) => void
  ): Promise<ModifyZoneCustomDomainEnvResponse> {
    return this.request("ModifyZoneCustomDomainEnv", req, cb)
  }

  /**
   * 按完整目标列表全量覆盖本站点平台请求中间件的环境变量，最多 64 项；漏传的变量会被删除。保存成功后若中间件已发布，会从 COS 重读原文并重新编译下发 js_mod，不刷新泛域名。成功时返回与查询接口相同的 Envs 结构。
   */
  async ModifyPlatformMiddlewareEnvs(
    req: ModifyPlatformMiddlewareEnvsRequest,
    cb?: (error: string, rep: ModifyPlatformMiddlewareEnvsResponse) => void
  ): Promise<ModifyPlatformMiddlewareEnvsResponse> {
    return this.request("ModifyPlatformMiddlewareEnvs", req, cb)
  }

  /**
   * 列出某项目已绑定的库，按绑定时间降序。已删除的库不出现。
   */
  async DescribeProjectDatabases(
    req: DescribeProjectDatabasesRequest,
    cb?: (error: string, rep: DescribeProjectDatabasesResponse) => void
  ): Promise<DescribeProjectDatabasesResponse> {
    return this.request("DescribeProjectDatabases", req, cb)
  }

  /**
   * 删除项目。进行中的构建会阻止删除。
   */
  async DeleteProject(
    req: DeleteProjectRequest,
    cb?: (error: string, rep: DeleteProjectResponse) => void
  ): Promise<DeleteProjectResponse> {
    return this.request("DeleteProject", req, cb)
  }

  /**
   * 列出某库已绑定的项目，按绑定时间降序。
   */
  async DescribeDatabaseBindings(
    req: DescribeDatabaseBindingsRequest,
    cb?: (error: string, rep: DescribeDatabaseBindingsResponse) => void
  ): Promise<DescribeDatabaseBindingsResponse> {
    return this.request("DescribeDatabaseBindings", req, cb)
  }

  /**
   * 按 TokenId 删除 API Token，或按 TenantId 作废该租户下的全部子 Token。TokenIds、TenantId 至少传一个。没有匹配的 Token 时返回 FailedOperation。
   */
  async DeleteTokens(
    req: DeleteTokensRequest,
    cb?: (error: string, rep: DeleteTokensResponse) => void
  ): Promise<DeleteTokensResponse> {
    return this.request("DeleteTokens", req, cb)
  }

  /**
   * 查询站点或项目下边缘函数的执行次数、CPU 耗时、挂钟耗时及分位时序数据。
   */
  async DescribeTimingFunctionAnalysisData(
    req: DescribeTimingFunctionAnalysisDataRequest,
    cb?: (error: string, rep: DescribeTimingFunctionAnalysisDataResponse) => void
  ): Promise<DescribeTimingFunctionAnalysisDataResponse> {
    return this.request("DescribeTimingFunctionAnalysisData", req, cb)
  }

  /**
   * 按完整目标列表全量覆盖本站点平台请求中间件的 KV 绑定，并刷新本站点全部平台泛域名；传空数组清空全部绑定。一个命名空间在同一站点只能绑定一次，变量名也不能重复。
   */
  async ModifyPlatformMiddlewareKvBinds(
    req: ModifyPlatformMiddlewareKvBindsRequest,
    cb?: (error: string, rep: ModifyPlatformMiddlewareKvBindsResponse) => void
  ): Promise<ModifyPlatformMiddlewareKvBindsResponse> {
    return this.request("ModifyPlatformMiddlewareKvBinds", req, cb)
  }
}
