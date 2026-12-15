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
  SchemaSpaceTimeSeries,
  DescribeUserAutonomyProfileRequest,
  DescribeMetricTopProxiesResponse,
  DescribeBlockingTrendRequest,
  CancelDBAutonomyActionResponse,
  DescribeUserAutonomyProfileResponse,
  CreateDBDiagReportTaskRequest,
  DescribeIndexRecommendAggregationSlowLogsRequest,
  CreateSecurityAuditLogExportTaskRequest,
  DescribeDBDiagEventResponse,
  PostgresSpaceObjectItem,
  AddUserContactResponse,
  DescribeRedisTopBigKeysResponse,
  BlockingChainNode,
  AuditProxyLogItem,
  DescribeAuditInstanceListResponse,
  DescribeBlockingLockTreeResponse,
  ModifyUserAutonomyProfileResponse,
  StatisticDataInfo,
  UpdateMonitorSwitchRequest,
  DescribeRedisSlowLogTopSqlsRequest,
  MysqlProcessResult,
  DescribeTopSpaceTablesResponse,
  DescribeDatabaseAutonomyStatusRequest,
  DescribeSqlExplainV2Request,
  TimeSlice,
  DescribeBlockingLogsRequest,
  ModifyDiagDBInstanceConfRequest,
  DescribeSecurityAuditLogDownloadUrlsRequest,
  MySqlProcess,
  DescribeInterfaceEncryptKeyV2Request,
  DescribeDBInstancesRequest,
  CreateMailProfileResponse,
  CreateIgnoreDiagRecordResponse,
  AuditInstance,
  IndexesToBuild,
  SqlTplStatItem,
  CreateDBDiagReportUrlResponse,
  DeleteDBDiagReportTasksResponse,
  DescribeHealthScoreTimeSeriesResponse,
  CreateSecurityAuditLogExportTaskResponse,
  DeleteSecurityAuditLogExportTasksResponse,
  MongoDBIndex,
  CreateDBDiagReportUrlRequest,
  AutonomyActionVo,
  DescribeSecurityAuditLogExportTasksResponse,
  DeleteRedisBigKeyAnalysisTasksResponse,
  DescribeRedisTopKeyPrefixListRequest,
  ProcessStatistic,
  DescribeDBDiagHistoryResponse,
  CreateUserAutonomyProfileRequest,
  ModifySqlFiltersRequest,
  MonitorMetric,
  MongoDBSchemaSpaceItem,
  ReceiveUin,
  SqlExplainTableRefV2,
  StatisticInfo,
  CreateProxySessionKillTaskResponse,
  DescribeAlarmTemplateResponse,
  DescribeBlockingLogsResponse,
  DescribeDBAuditLogTopSqlsResponse,
  DescribeMetricTopProxiesRequest,
  CancelRedisBigKeyAnalysisTasksRequest,
  OpenAuditServiceResponse,
  DescribeProxyProcessStatisticsRequest,
  DescribeNoPrimaryKeyTablesRequest,
  DescribeRedisUnExpiredKeyStatisticsRequest,
  UpdateMonitorSwitchResponse,
  ModifyDiagDBInstanceConfResponse,
  DescribeTopSpaceTablesV2Response,
  NodeStatItem,
  DescribeBlockingLockTreeRequest,
  SlowLogInfoItem,
  DescribeRedisTopKeyPrefixListResponse,
  RedisMetricTopProxiesData,
  DescribeHealthScoreResponse,
  DescribeMongoDBProcessListResponse,
  DescribeInterfaceEncryptKeyV2Response,
  DescribeDBDiagReportContentResponse,
  DescribeSlowLogTopSqlsResponse,
  DescribeDBPerfTimeSeriesRequest,
  CreateTableSpaceDataRefreshTaskV2Request,
  DescribeProxySessionKillTasksResponse,
  SlowLogUser,
  CloseAuditServiceRequest,
  DiagReportUrlItem,
  StatItem,
  TableSpaceTimeSeries,
  DescribeTopSpaceTablesRequest,
  CreateRedisBigKeyAnalysisTaskResponse,
  DescribeRedisCommandCostStatisticsResponse,
  DeadLockLogItem,
  DescribeDBAutonomyActionsResponse,
  DescribeRedisBigKeyAnalysisTasksResponse,
  DescribeDBDiagReportTasksResponse,
  AuditInstanceInfo,
  DescribeRedisProcessListResponse,
  SlowLogTopSqlItem,
  DescribeRedisSlowLogTopSqlsResponse,
  DescribeMySqlProcessListResponse,
  DescribeAllUserContactResponse,
  ModifyAlarmPolicyRequest,
  DescribeTableSpaceDataV2Response,
  ModifySqlFiltersResponse,
  KillMySqlThreadsResponse,
  DescribeDBAutonomyEventsResponse,
  DeleteAuditLogFileResponse,
  DescribeHealthScoreRequest,
  DescribeRedisTopHotKeysResponse,
  DescribeSlowLogsResponse,
  SqlExplainRowV2,
  DescribeSlowLogTimeSeriesStatsRequest,
  DescribeDBPerfTimeSeriesResponse,
  CreateAuditLogFileResponse,
  DeleteSqlFiltersResponse,
  DescribeHealthScoreTimeSeriesRequest,
  DescribeDBDiagEventsRequest,
  MongoCollectionDetail,
  SlowLogHost,
  VerifyUserAccountRequest,
  TableSpaceData,
  EventInfo,
  KillMySqlThreadsRequest,
  InstanceItem,
  PostgresProcessItem,
  BlockingLogItem,
  DescribeRedisTopCostCommandsRequest,
  DescribeDBDiagEventRequest,
  CancelDBAutonomyEventResponse,
  CreateMongoDBKillTaskRequest,
  SqlServerProcessList,
  SchemaSpaceData,
  DescribeAllUserContactRequest,
  Aggregation,
  ModifyUserAutonomyProfileRequest,
  TemplateInfo,
  RedisCmdInfo,
  SqlServerProcessItem,
  DescribeTopSpaceSchemaTimeSeriesRequest,
  DescribeDBDiagReportContentRequest,
  DescribeDatabaseObjectV2Response,
  DescribeDBDiagEventsResponse,
  DescribeRedisTopBigKeysRequest,
  DeleteRedisBigKeyAnalysisTasksRequest,
  DescribeDeadLockLogsResponse,
  DescribeDiagDBInstancesResponse,
  DescribeProcessListRedisParams,
  CreateProxySessionKillTaskRequest,
  DescribeProcessListMysqlParams,
  SchemaItem,
  DescribeSlowLogUserHostStatsRequest,
  DescribeSlowLogQueryTimeStatsResponse,
  DescribeAlarmTemplateRequest,
  DescribeRedisCommandCostStatisticsRequest,
  MonitorFloatMetric,
  DeadlockSession,
  TagInfo,
  DescribeDBInstancesResponse,
  MonitorMetricSeriesData,
  IndexesToDrop,
  DescribeDatabaseObjectV2Request,
  DescribeProcessListMongodbParams,
  DeleteSqlFiltersRequest,
  DescribeDBAutonomyActionsRequest,
  ModifyAuditServiceRequest,
  DescribeProcessListV2Request,
  DescribeAuditLogFilesResponse,
  DescribeRedisCmdPerfTimeSeriesRequest,
  InstanceConfs,
  DescribeDeadLockLogsRequest,
  DescribeTableSpaceDataRefreshTasksV2Response,
  IndexDDLInfo,
  CancelKillTaskResponse,
  MongoDBProcessList,
  DescribeSqlTemplateRequest,
  DescribeTopSpaceSchemaTimeSeriesResponse,
  AuditLogFilter,
  SqlExplainResultV2,
  DescribeTopSpaceTablesV2Request,
  MongodbSpaceObjectItem,
  BlockingChainTree,
  CreateUserAutonomyProfileResponse,
  DescribeProxySessionKillTasksRequest,
  ModifyAlarmPolicyResponse,
  CreateRedisBigKeyAnalysisTaskRequest,
  SessionItem,
  WaiterItem,
  AutonomyEventVo,
  TaskInfo,
  DescribeMongoDBProcessListRequest,
  ContactItem,
  DescribeDBSpaceStatusRequest,
  AlarmsRules,
  DeadlockResource,
  CreateTableSpaceDataRefreshTaskV2Response,
  CancelKillTaskRequest,
  DescribeDatabaseAutonomyStatusResponse,
  CreateDBDiagReportUrlsRequest,
  DiagHistoryEventItem,
  DescribeRedisUnExpiredKeyStatisticsResponse,
  CreateKillTaskRequest,
  DescribeRedisCmdPerfTimeSeriesResponse,
  TopHotKeys,
  CreateMailProfileRequest,
  MailConfiguration,
  SqlExplainFieldDescV2,
  TableStatistics,
  DescribeSqlFiltersResponse,
  CloseAuditServiceResponse,
  DescribeTableSpaceDataRefreshTasksV2Request,
  UserProfile,
  DescribeProxyProcessStatisticsResponse,
  CreateSqlFilterRequest,
  DescribeDBAuditLogsResponse,
  SqlServerSpaceObjectItem,
  StatDimension,
  InstanceInfo,
  DescribeAuditInstanceListRequest,
  DescribeTopSpaceSchemasV2Request,
  VerifyUserAccountResponse,
  DescribeSqlFiltersRequest,
  DeleteSecurityAuditLogExportTasksRequest,
  SecLogExportTaskInfo,
  DescribeNoPrimaryKeyTablesResponse,
  DescribeIndexRecommendAggregationSlowLogsResponse,
  DescribeMailProfileResponse,
  DescribeIndexRecommendInfoResponse,
  Process,
  DescribeDBAutonomyEventsRequest,
  HealthScoreInfo,
  MetricThreshold,
  DescribeAllUserGroupRequest,
  DescribeBlockingTrendResponse,
  TagFilterGroup,
  RedisGlobalKeyInfo,
  AuditDBLogItem,
  CreateMongoDBKillTaskResponse,
  DescribeRedisCommandOverviewRequest,
  DescribeAllUserGroupResponse,
  CreateAuditLogFileRequest,
  DescribeUserSqlAdviceResponse,
  DescribeDBSpaceStatusResponse,
  GroupItem,
  CancelDBAutonomyEventRequest,
  DescribeTopSpaceTableTimeSeriesRequest,
  DescribeDBAutonomyActionResponse,
  DescribeDBDiagReportTasksRequest,
  DescribeProcessListSqlServerParams,
  OwnerItem,
  RedisCostCmd,
  DescribeTopSpaceSchemasRequest,
  ModifyAuditServiceResponse,
  Table,
  DescribeMySqlProcessListRequest,
  DescribeSlowLogQueryTimeStatsRequest,
  HealthReportTask,
  DescribeSlowLogsRequest,
  ScoreItem,
  UpdateDatabaseAutonomyStatusRequest,
  SQLFilter,
  TableSpaceDataRefreshTasksTaskInfo,
  RedisBigKeyTask,
  AutonomyUserProfileInfo,
  BlockingTrendPoint,
  HealthStatus,
  CreateSchedulerMailProfileRequest,
  RedisProcessResult,
  DescribeRedisProcessListRequest,
  AuditLogFile,
  HealthScoreTimeSeriesData,
  DescribeTopSpaceSchemasV2Response,
  UpdateAgentSwitchRequest,
  AuditLogQueryFilter,
  MongoDBProcessItem,
  CreateDBDiagReportUrlsResponse,
  DescribeDBAutonomyActionRequest,
  DescribeDBDiagHistoryRequest,
  PostgresProcessList,
  CreateKillTaskResponse,
  CreateDBDiagReportTaskResponse,
  OpenAuditServiceRequest,
  CmdPerfInfo,
  DescribeIndexRecommendInfoRequest,
  UpdateDatabaseAutonomyStatusResponse,
  MonitorFloatMetricSeriesData,
  DescribeSlowLogUserHostStatsResponse,
  DescribeProcessListPostgresParams,
  AuditInstanceFilter,
  DescribeMailProfileRequest,
  TagPair,
  TopSqlTpl,
  UpdateAgentSwitchResponse,
  ScoreDetail,
  DescribeDBAuditLogTopSqlsRequest,
  ReceiveInfo,
  DescribeSqlTemplateResponse,
  DescribeTopSpaceTableTimeSeriesResponse,
  RedisInstanceConf,
  DescribeDiagDBInstancesRequest,
  ProcessStatisticInfo,
  DescribeDBAuditLogsRequest,
  RedisProcessItem,
  PostgresProcessResult,
  ProfileInfo,
  SqlCostDistribution,
  AddUserContactRequest,
  InstanceBasicInfo,
  DescribeSqlExplainV2Response,
  RedisKeySpaceData,
  DeadlockTransaction,
  DescribeRedisTopCostCommandsResponse,
  DeadlockFrame,
  AlarmProfileList,
  DescribeSecurityAuditLogExportTasksRequest,
  MongoDBTableSpaceItem,
  DescribeSlowLogTimeSeriesStatsResponse,
  DescribeSlowLogTopSqlsRequest,
  CmdCostGroup,
  ProcessStatistics,
  DescribeTableSpaceDataV2Request,
  CreateIgnoreDiagRecordRequest,
  IssueTypeInfo,
  DescribeRedisCommandOverviewResponse,
  CreateSqlFilterResponse,
  DescribeTopSpaceSchemasResponse,
  InstanceID,
  CancelDBAutonomyActionRequest,
  DeleteDBDiagReportTasksRequest,
  DescribeRedisBigKeyAnalysisTasksRequest,
  MySqlProcessItem,
  DescribeAuditLogFilesRequest,
  MysqlSpaceObjectItem,
  DeleteAuditLogFileRequest,
  DescribeRedisTopHotKeysRequest,
  RedisPreKeySpaceData,
  CreateSchedulerMailProfileResponse,
  CancelRedisBigKeyAnalysisTasksResponse,
  SqlServerProcessResult,
  DescribeProcessListV2Response,
  DescribeUserSqlAdviceRequest,
  SlowLogAgg,
  DescribeSecurityAuditLogDownloadUrlsResponse,
  MongodbProcessResult,
} from "./dbbrain_models"

/**
 * dbbrain client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("dbbrain.tencentcloudapi.com", "2021-05-27", clientConfig)
  }

  /**
   * 实时会话查询（融合接口，多产品统一入口）。支持产品：mysql（云数据库 MySQL）、cynosdb（云原生数据库 CynosDB）、tdstore（TDSQL TDStore）、postgres（云数据库 PostgreSQL）、mongodb（云数据库 MongoDB）、redis（云数据库 Redis）、sqlserver（云数据库 SQL Server）。各产品特有参数通过产品隔离的嵌套结构（Mysql/Mongodb/Postgres/Redis/Sqlserver）传递；返回值根据产品类型只填充对应结果字段（MysqlResult/MongodbResult/PostgresResult/RedisResult/SqlserverResult）。
   */
  async DescribeProcessListV2(
    req: DescribeProcessListV2Request,
    cb?: (error: string, rep: DescribeProcessListV2Response) => void
  ): Promise<DescribeProcessListV2Response> {
    return this.request("DescribeProcessListV2", req, cb)
  }

  /**
   * 查询关系型数据库的实时线程列表。
   */
  async DescribeMySqlProcessList(
    req: DescribeMySqlProcessListRequest,
    cb?: (error: string, rep: DescribeMySqlProcessListResponse) => void
  ): Promise<DescribeMySqlProcessListResponse> {
    return this.request("DescribeMySqlProcessList", req, cb)
  }

  /**
   * 创建中止所有代理节点连接会话的异步任务。当前仅支持 Redis。得到的返回值为异步任务 id，可以作为参数传入接口 DescribeProxySessionKillTasks 查询kill会话任务执行状态。
   */
  async CreateProxySessionKillTask(
    req: CreateProxySessionKillTaskRequest,
    cb?: (error: string, rep: CreateProxySessionKillTaskResponse) => void
  ): Promise<CreateProxySessionKillTaskResponse> {
    return this.request("CreateProxySessionKillTask", req, cb)
  }

  /**
   * 终止中断会话任务。
   */
  async CancelKillTask(
    req: CancelKillTaskRequest,
    cb?: (error: string, rep: CancelKillTaskResponse) => void
  ): Promise<CancelKillTaskResponse> {
    return this.request("CancelKillTask", req, cb)
  }

  /**
   * 自治中心-查询自治事件任务详情。
   */
  async DescribeDBAutonomyAction(
    req: DescribeDBAutonomyActionRequest,
    cb?: (error: string, rep: DescribeDBAutonomyActionResponse) => void
  ): Promise<DescribeDBAutonomyActionResponse> {
    return this.request("DescribeDBAutonomyAction", req, cb)
  }

  /**
   * 创建安全审计日志导出任务。
   */
  async CreateSecurityAuditLogExportTask(
    req: CreateSecurityAuditLogExportTaskRequest,
    cb?: (error: string, rep: CreateSecurityAuditLogExportTaskResponse) => void
  ): Promise<CreateSecurityAuditLogExportTaskResponse> {
    return this.request("CreateSecurityAuditLogExportTask", req, cb)
  }

  /**
   * 不用审计日志时，关闭数据库审计
   */
  async CloseAuditService(
    req: CloseAuditServiceRequest,
    cb?: (error: string, rep: CloseAuditServiceResponse) => void
  ): Promise<CloseAuditServiceResponse> {
    return this.request("CloseAuditService", req, cb)
  }

  /**
   * 更改实例限流任务状态，目前仅用于终止限流。
   */
  async ModifySqlFilters(
    req: ModifySqlFiltersRequest,
    cb?: (error: string, rep: ModifySqlFiltersResponse) => void
  ): Promise<ModifySqlFiltersResponse> {
    return this.request("ModifySqlFilters", req, cb)
  }

  /**
   * 用于创建云数据库实例的审计日志文件，最多下载600w审计日志。
   */
  async CreateAuditLogFile(
    req: CreateAuditLogFileRequest,
    cb?: (error: string, rep: CreateAuditLogFileResponse) => void
  ): Promise<CreateAuditLogFileResponse> {
    return this.request("CreateAuditLogFile", req, cb)
  }

  /**
   * 查询redis实例大key列表。
   */
  async DescribeRedisTopBigKeys(
    req: DescribeRedisTopBigKeysRequest,
    cb?: (error: string, rep: DescribeRedisTopBigKeysResponse) => void
  ): Promise<DescribeRedisTopBigKeysResponse> {
    return this.request("DescribeRedisTopBigKeys", req, cb)
  }

  /**
   * 查询redis大key分析任务列表。
   */
  async DescribeRedisBigKeyAnalysisTasks(
    req: DescribeRedisBigKeyAnalysisTasksRequest,
    cb?: (error: string, rep: DescribeRedisBigKeyAnalysisTasksResponse) => void
  ): Promise<DescribeRedisBigKeyAnalysisTasksResponse> {
    return this.request("DescribeRedisBigKeyAnalysisTasks", req, cb)
  }

  /**
   * 批量创建健康报告的PDF下载链接，支持一次获取多个报告的下载地址。
   */
  async CreateDBDiagReportUrls(
    req: CreateDBDiagReportUrlsRequest,
    cb?: (error: string, rep: CreateDBDiagReportUrlsResponse) => void
  ): Promise<CreateDBDiagReportUrlsResponse> {
    return this.request("CreateDBDiagReportUrls", req, cb)
  }

  /**
   * 延迟分析-查询实例访问命令统计
   */
  async DescribeRedisCommandOverview(
    req: DescribeRedisCommandOverviewRequest,
    cb?: (error: string, rep: DescribeRedisCommandOverviewResponse) => void
  ): Promise<DescribeRedisCommandOverviewResponse> {
    return this.request("DescribeRedisCommandOverview", req, cb)
  }

  /**
   * 获取实例异常诊断事件的详情信息。
   */
  async DescribeDBDiagEvent(
    req: DescribeDBDiagEventRequest,
    cb?: (error: string, rep: DescribeDBDiagEventResponse) => void
  ): Promise<DescribeDBDiagEventResponse> {
    return this.request("DescribeDBDiagEvent", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）；注意：接口需要加白名单。
   */
  async ModifyUserAutonomyProfile(
    req: ModifyUserAutonomyProfileRequest,
    cb?: (error: string, rep: ModifyUserAutonomyProfileResponse) => void
  ): Promise<ModifyUserAutonomyProfileResponse> {
    return this.request("ModifyUserAutonomyProfile", req, cb)
  }

  /**
   * 查询redis实例top key前缀列表。
   */
  async DescribeRedisTopKeyPrefixList(
    req: DescribeRedisTopKeyPrefixListRequest,
    cb?: (error: string, rep: DescribeRedisTopKeyPrefixListResponse) => void
  ): Promise<DescribeRedisTopKeyPrefixListResponse> {
    return this.request("DescribeRedisTopKeyPrefixList", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）
   */
  async CancelDBAutonomyAction(
    req: CancelDBAutonomyActionRequest,
    cb?: (error: string, rep: CancelDBAutonomyActionResponse) => void
  ): Promise<CancelDBAutonomyActionResponse> {
    return this.request("CancelDBAutonomyAction", req, cb)
  }

  /**
   * 修改告警策略
   */
  async ModifyAlarmPolicy(
    req: ModifyAlarmPolicyRequest,
    cb?: (error: string, rep: ModifyAlarmPolicyResponse) => void
  ): Promise<ModifyAlarmPolicyResponse> {
    return this.request("ModifyAlarmPolicy", req, cb)
  }

  /**
   * 创建一个表空间数据刷新任务（扫描实例所有表空间信息，支持 MySQL 系列/MongoDB 等）。
   */
  async CreateTableSpaceDataRefreshTaskV2(
    req: CreateTableSpaceDataRefreshTaskV2Request,
    cb?: (error: string, rep: CreateTableSpaceDataRefreshTaskV2Response) => void
  ): Promise<CreateTableSpaceDataRefreshTaskV2Response> {
    return this.request("CreateTableSpaceDataRefreshTaskV2", req, cb)
  }

  /**
   * 添加邮件接收联系人的姓名， 邮件地址，返回值为添加成功的联系人id。
   */
  async AddUserContact(
    req: AddUserContactRequest,
    cb?: (error: string, rep: AddUserContactResponse) => void
  ): Promise<AddUserContactResponse> {
    return this.request("AddUserContact", req, cb)
  }

  /**
   * 查询某张表的慢查模板概览，这个接口是对用户点击对应的推荐索引后，展示慢日志用的
   */
  async DescribeIndexRecommendAggregationSlowLogs(
    req: DescribeIndexRecommendAggregationSlowLogsRequest,
    cb?: (error: string, rep: DescribeIndexRecommendAggregationSlowLogsResponse) => void
  ): Promise<DescribeIndexRecommendAggregationSlowLogsResponse> {
    return this.request("DescribeIndexRecommendAggregationSlowLogs", req, cb)
  }

  /**
   * 查询指定实例在时间窗口内按时间粒度聚合的阻塞计数时序，用于前端绘制阻塞趋势图。返回每个粒度 bucket 的 (StartTime, EndTime, LockCount, MonitorLoopCount)，实际聚合区间为前闭后开 [StartTime, EndTime)。为稠密时序：时间窗口内每个粒度 bucket 都返回一个点，无数据的 bucket 补零（LockCount=0, MonitorLoopCount=0），前端可直接绘制连续趋势图。粒度自动按时间跨度 deltaMs = EndTime - StartTime 决定（右开上界判定）：deltaMs≤5min→SECONDS(1s)，deltaMs≤1h→MINUTES(1min)，deltaMs≤3h→FIVE_MINUTES(5min)，deltaMs≤6h→TEN_MINUTES(10min)，deltaMs≤12h→FIFTEEN_MINUTES(15min)，deltaMs≤24h→THIRTY_MINUTES(30min)，deltaMs>24h→HOUR(1h)。底层走 Druid timeseries 原生聚合，服务端完成聚合，适合高频前端刷新。
   */
  async DescribeBlockingTrend(
    req: DescribeBlockingTrendRequest,
    cb?: (error: string, rep: DescribeBlockingTrendResponse) => void
  ): Promise<DescribeBlockingTrendResponse> {
    return this.request("DescribeBlockingTrend", req, cb)
  }

  /**
   * 创建中断会话的任务。
   */
  async CreateKillTask(
    req: CreateKillTaskRequest,
    cb?: (error: string, rep: CreateKillTaskResponse) => void
  ): Promise<CreateKillTaskResponse> {
    return this.request("CreateKillTask", req, cb)
  }

  /**
   * 获取指定时间段内Redis Proxy 指标
   */
  async DescribeMetricTopProxies(
    req: DescribeMetricTopProxiesRequest,
    cb?: (error: string, rep: DescribeMetricTopProxiesResponse) => void
  ): Promise<DescribeMetricTopProxiesResponse> {
    return this.request("DescribeMetricTopProxies", req, cb)
  }

  /**
   * 查询实例无主键表。
   */
  async DescribeNoPrimaryKeyTables(
    req: DescribeNoPrimaryKeyTablesRequest,
    cb?: (error: string, rep: DescribeNoPrimaryKeyTablesResponse) => void
  ): Promise<DescribeNoPrimaryKeyTablesResponse> {
    return this.request("DescribeNoPrimaryKeyTables", req, cb)
  }

  /**
   * 健康报告内容。
   */
  async DescribeDBDiagReportContent(
    req: DescribeDBDiagReportContentRequest,
    cb?: (error: string, rep: DescribeDBDiagReportContentResponse) => void
  ): Promise<DescribeDBDiagReportContentResponse> {
    return this.request("DescribeDBDiagReportContent", req, cb)
  }

  /**
   * 延迟分析-查询命令延迟分布
   */
  async DescribeRedisCommandCostStatistics(
    req: DescribeRedisCommandCostStatisticsRequest,
    cb?: (error: string, rep: DescribeRedisCommandCostStatisticsResponse) => void
  ): Promise<DescribeRedisCommandCostStatisticsResponse> {
    return this.request("DescribeRedisCommandCostStatistics", req, cb)
  }

  /**
   * 查询表空间数据刷新任务列表及状态。
   */
  async DescribeTableSpaceDataRefreshTasksV2(
    req: DescribeTableSpaceDataRefreshTasksV2Request,
    cb?: (error: string, rep: DescribeTableSpaceDataRefreshTasksV2Response) => void
  ): Promise<DescribeTableSpaceDataRefreshTasksV2Response> {
    return this.request("DescribeTableSpaceDataRefreshTasksV2", req, cb)
  }

  /**
   * 查询接口加密 RSA 公钥，前端用于加密敏感数据。
   */
  async DescribeInterfaceEncryptKeyV2(
    req?: DescribeInterfaceEncryptKeyV2Request,
    cb?: (error: string, rep: DescribeInterfaceEncryptKeyV2Response) => void
  ): Promise<DescribeInterfaceEncryptKeyV2Response> {
    return this.request("DescribeInterfaceEncryptKeyV2", req, cb)
  }

  /**
   * 获取发送邮件的配置， 包括数据库巡检的邮件配置以及定期生成健康报告的邮件发送配置。
   */
  async DescribeMailProfile(
    req: DescribeMailProfileRequest,
    cb?: (error: string, rep: DescribeMailProfileResponse) => void
  ): Promise<DescribeMailProfileResponse> {
    return this.request("DescribeMailProfile", req, cb)
  }

  /**
   * 该接口用于创建定期生成健康报告并邮件发送的配置，将健康报告的定期生成时间作为参数传入（周一至周日），用于设置健康报告的定期生成时间，同时保存相应的定期邮件发送的配置。
   */
  async CreateSchedulerMailProfile(
    req: CreateSchedulerMailProfileRequest,
    cb?: (error: string, rep: CreateSchedulerMailProfileResponse) => void
  ): Promise<CreateSchedulerMailProfileResponse> {
    return this.request("CreateSchedulerMailProfile", req, cb)
  }

  /**
   * 查询实例的死锁事件列表
   */
  async DescribeDeadLockLogs(
    req: DescribeDeadLockLogsRequest,
    cb?: (error: string, rep: DescribeDeadLockLogsResponse) => void
  ): Promise<DescribeDeadLockLogsResponse> {
    return this.request("DescribeDeadLockLogs", req, cb)
  }

  /**
   * 查询实例的索引推荐信息，包括索引统计相关信息，推荐索引列表，无效索引列表等。
   */
  async DescribeIndexRecommendInfo(
    req: DescribeIndexRecommendInfoRequest,
    cb?: (error: string, rep: DescribeIndexRecommendInfoResponse) => void
  ): Promise<DescribeIndexRecommendInfoResponse> {
    return this.request("DescribeIndexRecommendInfo", req, cb)
  }

  /**
   * 即时创建redis实例大key分析任务，限制正在运行的即时分析任务数量默认为5。
   */
  async CreateRedisBigKeyAnalysisTask(
    req: CreateRedisBigKeyAnalysisTaskRequest,
    cb?: (error: string, rep: CreateRedisBigKeyAnalysisTaskResponse) => void
  ): Promise<CreateRedisBigKeyAnalysisTaskResponse> {
    return this.request("CreateRedisBigKeyAnalysisTask", req, cb)
  }

  /**
   * 根据指定快照 token 查询该快照时刻的完整阻塞树（多层嵌套，根节点为头 blocker，支持多叉/多层展开）。支持两种定位方式，任选其一：(1) 优先 MonitorLoop（精确，lock monitor 一次扫描快照的唯一标识），可从 DescribeBlockingTimeRange / DescribeBlockingLogs / DescribeBlockingTrend 返回获取；(2) 兑底 BlockingTime（近似，任意阻塞时间点），后端会在该时间点±1分钟范围内找到最接近的 MonitorLoop 再下钻其阻塞树。当 MonitorLoop 不为空时优先采用；为空时回退使用 BlockingTime；两者都为空则返回参数错误。一个 MonitorLoop 可包含多棵独立阻塞树（若该快照内存在多组互不相干的阻塞链路）。对标 dbaas-pfs 的 DescribeLockTree。
   */
  async DescribeBlockingLockTree(
    req: DescribeBlockingLockTreeRequest,
    cb?: (error: string, rep: DescribeBlockingLockTreeResponse) => void
  ): Promise<DescribeBlockingLockTreeResponse> {
    return this.request("DescribeBlockingLockTree", req, cb)
  }

  /**
   * 查询数据库自治功能的开关状态。当前支持 MongoDB 的索引推荐（AutoIndexAdvice）功能状态查询。
   */
  async DescribeDatabaseAutonomyStatus(
    req: DescribeDatabaseAutonomyStatusRequest,
    cb?: (error: string, rep: DescribeDatabaseAutonomyStatusResponse) => void
  ): Promise<DescribeDatabaseAutonomyStatusResponse> {
    return this.request("DescribeDatabaseAutonomyStatus", req, cb)
  }

  /**
   * 获取实例占用空间最大的前几张表在指定时间段内的每日由DBbrain定时采集的空间数据，默认返回按大小排序。
   */
  async DescribeTopSpaceTableTimeSeries(
    req: DescribeTopSpaceTableTimeSeriesRequest,
    cb?: (error: string, rep: DescribeTopSpaceTableTimeSeriesResponse) => void
  ): Promise<DescribeTopSpaceTableTimeSeriesResponse> {
    return this.request("DescribeTopSpaceTableTimeSeries", req, cb)
  }

  /**
   * 获取慢日志来源地址统计分布图。
   */
  async DescribeSlowLogUserHostStats(
    req: DescribeSlowLogUserHostStatsRequest,
    cb?: (error: string, rep: DescribeSlowLogUserHostStatsResponse) => void
  ): Promise<DescribeSlowLogUserHostStatsResponse> {
    return this.request("DescribeSlowLogUserHostStats", req, cb)
  }

  /**
   * 获取实例Top表的实时空间统计信息，默认返回按大小排序。
   */
  async DescribeTopSpaceTables(
    req: DescribeTopSpaceTablesRequest,
    cb?: (error: string, rep: DescribeTopSpaceTablesResponse) => void
  ): Promise<DescribeTopSpaceTablesResponse> {
    return this.request("DescribeTopSpaceTables", req, cb)
  }

  /**
   * 创建实例SQL限流任务。
   */
  async CreateSqlFilter(
    req: CreateSqlFilterRequest,
    cb?: (error: string, rep: CreateSqlFilterResponse) => void
  ): Promise<CreateSqlFilterResponse> {
    return this.request("CreateSqlFilter", req, cb)
  }

  /**
   * 查询指定实例在时间窗口内的审计日志明细，支持按 SQL 类型、执行耗时、错误码、关键词等多条件过滤。当前仅支持 dcdb、mariadb 产品（cdb、cynosdb 已切至中台）。注意 Filter.MultiSql 与 Filter.ExcludeMultiSql 需以 JSON 字符串形式传递二维数组内容，例如 [["a","b"]] 表示 (a OR b)，服务端会自动解析。
   */
  async DescribeDBAuditLogs(
    req: DescribeDBAuditLogsRequest,
    cb?: (error: string, rep: DescribeDBAuditLogsResponse) => void
  ): Promise<DescribeDBAuditLogsResponse> {
    return this.request("DescribeDBAuditLogs", req, cb)
  }

  /**
   * 根据实例ID获取指定时间段（30分钟）的健康得分，以及异常扣分项。
   */
  async DescribeHealthScore(
    req: DescribeHealthScoreRequest,
    cb?: (error: string, rep: DescribeHealthScoreResponse) => void
  ): Promise<DescribeHealthScoreResponse> {
    return this.request("DescribeHealthScore", req, cb)
  }

  /**
   * 删除安全审计日志导出任务。
   */
  async DeleteSecurityAuditLogExportTasks(
    req: DeleteSecurityAuditLogExportTasksRequest,
    cb?: (error: string, rep: DeleteSecurityAuditLogExportTasksResponse) => void
  ): Promise<DeleteSecurityAuditLogExportTasksResponse> {
    return this.request("DeleteSecurityAuditLogExportTasks", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）
   */
  async DescribeDBAutonomyActions(
    req: DescribeDBAutonomyActionsRequest,
    cb?: (error: string, rep: DescribeDBAutonomyActionsResponse) => void
  ): Promise<DescribeDBAutonomyActionsResponse> {
    return this.request("DescribeDBAutonomyActions", req, cb)
  }

  /**
   * 获取指定时间内某个sql模板的慢日志明细
   */
  async DescribeSlowLogs(
    req: DescribeSlowLogsRequest,
    cb?: (error: string, rep: DescribeSlowLogsResponse) => void
  ): Promise<DescribeSlowLogsResponse> {
    return this.request("DescribeSlowLogs", req, cb)
  }

  /**
   * 获取实例占用空间最大的前几个库在指定时间段内的每日由DBbrain定时采集的空间数据，默认返回按大小排序。
   */
  async DescribeTopSpaceSchemaTimeSeries(
    req: DescribeTopSpaceSchemaTimeSeriesRequest,
    cb?: (error: string, rep: DescribeTopSpaceSchemaTimeSeriesResponse) => void
  ): Promise<DescribeTopSpaceSchemaTimeSeriesResponse> {
    return this.request("DescribeTopSpaceSchemaTimeSeries", req, cb)
  }

  /**
   * 查询指定 SELECT SQL 在实例上的执行计划，常用于慢 SQL 分析、SQL 优化等场景。仅支持 SELECT 类语句
   */
  async DescribeSqlExplainV2(
    req: DescribeSqlExplainV2Request,
    cb?: (error: string, rep: DescribeSqlExplainV2Response) => void
  ): Promise<DescribeSqlExplainV2Response> {
    return this.request("DescribeSqlExplainV2", req, cb)
  }

  /**
   * 查询Redis全量Key的内存分布情况。
   */
  async DescribeRedisUnExpiredKeyStatistics(
    req: DescribeRedisUnExpiredKeyStatisticsRequest,
    cb?: (error: string, rep: DescribeRedisUnExpiredKeyStatisticsResponse) => void
  ): Promise<DescribeRedisUnExpiredKeyStatisticsResponse> {
    return this.request("DescribeRedisUnExpiredKeyStatistics", req, cb)
  }

  /**
   * 查询指定实例在时间窗口内的阻塞日志扁平明细列表，不建阻塞树。每一条Item对应一次blocked_process_report（一条blocker→blocked边）在某一次monitorLoop内被lock monitor捕获的瞬时数据。支持按ReportTime / DurationMs / BlockedWaitTimeMs / BlockingWaitTimeMs升降序排序，并支持根因、数据库名、头SQL / 被阻塞SQL MD5、会话ID、登录名、客户端主机 / 应用、被阻塞锁模式、等待时长范围过滤与分页。适合普通表格展示与二次过滤；若需查看某个采集点的完整链路拓扑，请透传返回的MonitorLoop调用DescribeBlockingLockTree。注意：同一blocker→blocked会话对跨monitorLoop连续采集场景下会产生多条明细行，若需统计发生多少次阻塞请按(BlockingSessionId, BlockedSessionId, BlockedWaitResource)自行去重。时间字段按服务端时区UTC+8解析，建议单次查询跨度≤7天。
   */
  async DescribeBlockingLogs(
    req: DescribeBlockingLogsRequest,
    cb?: (error: string, rep: DescribeBlockingLogsResponse) => void
  ): Promise<DescribeBlockingLogsResponse> {
    return this.request("DescribeBlockingLogs", req, cb)
  }

  /**
   * 统计排序指定时间段内的top慢sql。
   */
  async DescribeRedisSlowLogTopSqls(
    req: DescribeRedisSlowLogTopSqlsRequest,
    cb?: (error: string, rep: DescribeRedisSlowLogTopSqlsResponse) => void
  ): Promise<DescribeRedisSlowLogTopSqlsResponse> {
    return this.request("DescribeRedisSlowLogTopSqls", req, cb)
  }

  /**
   * 更新agent状态（停止或重连Agent）
   */
  async UpdateAgentSwitch(
    req: UpdateAgentSwitchRequest,
    cb?: (error: string, rep: UpdateAgentSwitchResponse) => void
  ): Promise<UpdateAgentSwitchResponse> {
    return this.request("UpdateAgentSwitch", req, cb)
  }

  /**
   * 表空间数据查询（融合接口，多产品统一入口）。按入参 TableSchema + TableName（PG 系额外需 TableCatalog）定位单张表/集合，返回该表的空间使用明细。支持产品：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、sqlserver（SQL Server）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）。返回值按产品隔离：MySQL 系列返回 MysqlTableSpaceData；PostgreSQL 返回 PostgresTableSpaceData；MongoDB 返回 MongodbTableSpaceData（含集合明细列表 SpaceSchemas 和外层 Timestamp）；SQL Server 返回 SqlServerTableSpaceData。注意：只读实例（CDB RO / RO 组 / CynosDB RO / TDSQL-C 集群 RO）不支持空间分析，调用将直接报错。
   */
  async DescribeTableSpaceDataV2(
    req: DescribeTableSpaceDataV2Request,
    cb?: (error: string, rep: DescribeTableSpaceDataV2Response) => void
  ): Promise<DescribeTableSpaceDataV2Response> {
    return this.request("DescribeTableSpaceDataV2", req, cb)
  }

  /**
   * 用于创建云数据库实例的审计日志文件
   */
  async DescribeAuditLogFiles(
    req: DescribeAuditLogFilesRequest,
    cb?: (error: string, rep: DescribeAuditLogFilesResponse) => void
  ): Promise<DescribeAuditLogFilesResponse> {
    return this.request("DescribeAuditLogFiles", req, cb)
  }

  /**
   * 根据会话ID中断当前会话，该接口分为两次提交：第一次为预提交阶段，Stage为"Prepare"，得到的返回值包含SqlExecId；第二次为确认提交， Stage为"Commit"， 将SqlExecId的值作为参数传入，最终终止会话进程。注意：Prepare请求与Commit请求的间隔不能超过10秒，否则Prepare阶段生成的执行凭证（SqlExecId）将过期失效，Commit操作不会执行任何kill动作。
   */
  async KillMySqlThreads(
    req: KillMySqlThreadsRequest,
    cb?: (error: string, rep: KillMySqlThreadsResponse) => void
  ): Promise<KillMySqlThreadsResponse> {
    return this.request("KillMySqlThreads", req, cb)
  }

  /**
   * 验证用户数据库账号权限，获取会话token。
   */
  async VerifyUserAccount(
    req: VerifyUserAccountRequest,
    cb?: (error: string, rep: VerifyUserAccountResponse) => void
  ): Promise<VerifyUserAccountResponse> {
    return this.request("VerifyUserAccount", req, cb)
  }

  /**
   * 统计排序指定时间段内的top慢sql。
   */
  async DescribeSlowLogQueryTimeStats(
    req: DescribeSlowLogQueryTimeStatsRequest,
    cb?: (error: string, rep: DescribeSlowLogQueryTimeStatsResponse) => void
  ): Promise<DescribeSlowLogQueryTimeStatsResponse> {
    return this.request("DescribeSlowLogQueryTimeStats", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）
   */
  async DescribeDBAutonomyEvents(
    req: DescribeDBAutonomyEventsRequest,
    cb?: (error: string, rep: DescribeDBAutonomyEventsResponse) => void
  ): Promise<DescribeDBAutonomyEventsResponse> {
    return this.request("DescribeDBAutonomyEvents", req, cb)
  }

  /**
   * 查询安全审计日志导出文件下载链接。目前日志文件下载仅提供腾讯云内网地址，请通过广州地域的腾讯云服务器进行下载。
   */
  async DescribeSecurityAuditLogDownloadUrls(
    req: DescribeSecurityAuditLogDownloadUrlsRequest,
    cb?: (error: string, rep: DescribeSecurityAuditLogDownloadUrlsResponse) => void
  ): Promise<DescribeSecurityAuditLogDownloadUrlsResponse> {
    return this.request("DescribeSecurityAuditLogDownloadUrls", req, cb)
  }

  /**
   * 查询SQL模板。
   */
  async DescribeSqlTemplate(
    req: DescribeSqlTemplateRequest,
    cb?: (error: string, rep: DescribeSqlTemplateResponse) => void
  ): Promise<DescribeSqlTemplateResponse> {
    return this.request("DescribeSqlTemplate", req, cb)
  }

  /**
   * 根据实例ID获取指定时间段的性能趋势。
   */
  async DescribeDBPerfTimeSeries(
    req: DescribeDBPerfTimeSeriesRequest,
    cb?: (error: string, rep: DescribeDBPerfTimeSeriesResponse) => void
  ): Promise<DescribeDBPerfTimeSeriesResponse> {
    return this.request("DescribeDBPerfTimeSeries", req, cb)
  }

  /**
   * 对实例的某个诊断项设置忽略或取消忽略状态。
   */
  async CreateIgnoreDiagRecord(
    req: CreateIgnoreDiagRecordRequest,
    cb?: (error: string, rep: CreateIgnoreDiagRecordResponse) => void
  ): Promise<CreateIgnoreDiagRecordResponse> {
    return this.request("CreateIgnoreDiagRecord", req, cb)
  }

  /**
   * 查询健康报告生成任务列表。
   */
  async DescribeDBDiagReportTasks(
    req: DescribeDBDiagReportTasksRequest,
    cb?: (error: string, rep: DescribeDBDiagReportTasksResponse) => void
  ): Promise<DescribeDBDiagReportTasksResponse> {
    return this.request("DescribeDBDiagReportTasks", req, cb)
  }

  /**
   * 获取邮件发送联系组的相关信息。
   */
  async DescribeAllUserGroup(
    req: DescribeAllUserGroupRequest,
    cb?: (error: string, rep: DescribeAllUserGroupResponse) => void
  ): Promise<DescribeAllUserGroupResponse> {
    return this.request("DescribeAllUserGroup", req, cb)
  }

  /**
   * 查询实例列表
   */
  async DescribeAuditInstanceList(
    req: DescribeAuditInstanceListRequest,
    cb?: (error: string, rep: DescribeAuditInstanceListResponse) => void
  ): Promise<DescribeAuditInstanceListResponse> {
    return this.request("DescribeAuditInstanceList", req, cb)
  }

  /**
   * 获取慢日志统计柱状图。
   */
  async DescribeSlowLogTimeSeriesStats(
    req: DescribeSlowLogTimeSeriesStatsRequest,
    cb?: (error: string, rep: DescribeSlowLogTimeSeriesStatsResponse) => void
  ): Promise<DescribeSlowLogTimeSeriesStatsResponse> {
    return this.request("DescribeSlowLogTimeSeriesStats", req, cb)
  }

  /**
   * 按照Sql模板+schema的聚合方式，统计排序指定时间段内的top慢sql。
   */
  async DescribeDBAuditLogTopSqls(
    req: DescribeDBAuditLogTopSqlsRequest,
    cb?: (error: string, rep: DescribeDBAuditLogTopSqlsResponse) => void
  ): Promise<DescribeDBAuditLogTopSqlsResponse> {
    return this.request("DescribeDBAuditLogTopSqls", req, cb)
  }

  /**
   * 更新Agent实例状态（停止或重连实例）
   */
  async UpdateMonitorSwitch(
    req: UpdateMonitorSwitchRequest,
    cb?: (error: string, rep: UpdateMonitorSwitchResponse) => void
  ): Promise<UpdateMonitorSwitchResponse> {
    return this.request("UpdateMonitorSwitch", req, cb)
  }

  /**
   * 延迟分析-命令字分析-查询命令延迟趋势
   */
  async DescribeRedisCmdPerfTimeSeries(
    req: DescribeRedisCmdPerfTimeSeriesRequest,
    cb?: (error: string, rep: DescribeRedisCmdPerfTimeSeriesResponse) => void
  ): Promise<DescribeRedisCmdPerfTimeSeriesResponse> {
    return this.request("DescribeRedisCmdPerfTimeSeries", req, cb)
  }

  /**
   * 获取指定时间段内的实例空间使用概览，包括磁盘增长量(MB)、磁盘剩余(MB)、磁盘总量(MB)及预计可用天数。
   */
  async DescribeDBSpaceStatus(
    req: DescribeDBSpaceStatusRequest,
    cb?: (error: string, rep: DescribeDBSpaceStatusResponse) => void
  ): Promise<DescribeDBSpaceStatusResponse> {
    return this.request("DescribeDBSpaceStatus", req, cb)
  }

  /**
   * 创建中断会话的任务。
   */
  async CreateMongoDBKillTask(
    req: CreateMongoDBKillTaskRequest,
    cb?: (error: string, rep: CreateMongoDBKillTaskResponse) => void
  ): Promise<CreateMongoDBKillTaskResponse> {
    return this.request("CreateMongoDBKillTask", req, cb)
  }

  /**
   * 根据实例ID列表查询数据库实例基本信息，支持跨产品查询（MySQL、CynosDB、MariaDB、DCDB、MongoDB、PostgreSQL、Redis、TDStore等）。不支持分页，通过InstanceIds限制查询数量（最多100条）。
   */
  async DescribeDBInstances(
    req: DescribeDBInstancesRequest,
    cb?: (error: string, rep: DescribeDBInstancesResponse) => void
  ): Promise<DescribeDBInstancesResponse> {
    return this.request("DescribeDBInstances", req, cb)
  }

  /**
   * 查询安全审计日志导出任务列表。
   */
  async DescribeSecurityAuditLogExportTasks(
    req: DescribeSecurityAuditLogExportTasksRequest,
    cb?: (error: string, rep: DescribeSecurityAuditLogExportTasksResponse) => void
  ): Promise<DescribeSecurityAuditLogExportTasksResponse> {
    return this.request("DescribeSecurityAuditLogExportTasks", req, cb)
  }

  /**
   * 获取邮件发送中联系人的相关信息。
   */
  async DescribeAllUserContact(
    req: DescribeAllUserContactRequest,
    cb?: (error: string, rep: DescribeAllUserContactResponse) => void
  ): Promise<DescribeAllUserContactResponse> {
    return this.request("DescribeAllUserContact", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）；注意： 接口调用需要加白名单。
   */
  async DescribeUserAutonomyProfile(
    req: DescribeUserAutonomyProfileRequest,
    cb?: (error: string, rep: DescribeUserAutonomyProfileResponse) => void
  ): Promise<DescribeUserAutonomyProfileResponse> {
    return this.request("DescribeUserAutonomyProfile", req, cb)
  }

  /**
   * 获取实例诊断事件的列表。
   */
  async DescribeDBDiagHistory(
    req: DescribeDBDiagHistoryRequest,
    cb?: (error: string, rep: DescribeDBDiagHistoryResponse) => void
  ): Promise<DescribeDBDiagHistoryResponse> {
    return this.request("DescribeDBDiagHistory", req, cb)
  }

  /**
   * 获取当前实例下的单个proxy的会话统计详情信息， 返回数据为单个 proxy 的会话统计信息。【注意】该接口仅限部分环境调用。
   */
  async DescribeProxyProcessStatistics(
    req: DescribeProxyProcessStatisticsRequest,
    cb?: (error: string, rep: DescribeProxyProcessStatisticsResponse) => void
  ): Promise<DescribeProxyProcessStatisticsResponse> {
    return this.request("DescribeProxyProcessStatistics", req, cb)
  }

  /**
   * 库级空间 Top 对象查询（融合接口，多产品统一入口），按 SortBy 指定的排序字段返回实例内空间占用 Top N 的数据库。支持产品：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）、sqlserver（云数据库 SQL Server）。返回值根据产品类型返回对应字段：MySQL 系列返回 MysqlObjects（库级返回项中不包含 TableName/Engine 字段），PostgreSQL 返回 PostgresObjects（PG 的 relation/bloat 字段与 MySQL 语义不同），MongoDB 返回 MongodbObjects，SQL Server 返回 SqlServerObjects（库级额外返回 LogLength 日志空间）。
   */
  async DescribeTopSpaceSchemasV2(
    req: DescribeTopSpaceSchemasV2Request,
    cb?: (error: string, rep: DescribeTopSpaceSchemasV2Response) => void
  ): Promise<DescribeTopSpaceSchemasV2Response> {
    return this.request("DescribeTopSpaceSchemasV2", req, cb)
  }

  /**
   * 表级空间 Top 对象查询（融合接口，多产品统一入口），按 SortBy 指定的排序字段返回实例内空间占用 Top N 的表/集合。支持产品：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）、sqlserver（云数据库 SQL Server）。返回值根据产品类型返回对应字段：MySQL 系列返回 MysqlObjects，PostgreSQL 返回 PostgresObjects（PG 的 relation/bloat 字段与 MySQL 语义不同），MongoDB 返回 MongodbObjects，SQL Server 返回 SqlServerObjects（TableName 为库内限定名 schema.table）。
   */
  async DescribeTopSpaceTablesV2(
    req: DescribeTopSpaceTablesV2Request,
    cb?: (error: string, rep: DescribeTopSpaceTablesV2Response) => void
  ): Promise<DescribeTopSpaceTablesV2Response> {
    return this.request("DescribeTopSpaceTablesV2", req, cb)
  }

  /**
   * 查询实例SQL限流任务列表。
   */
  async DescribeSqlFilters(
    req: DescribeSqlFiltersRequest,
    cb?: (error: string, rep: DescribeSqlFiltersResponse) => void
  ): Promise<DescribeSqlFiltersResponse> {
    return this.request("DescribeSqlFilters", req, cb)
  }

  /**
   * 通知模板查询
   */
  async DescribeAlarmTemplate(
    req: DescribeAlarmTemplateRequest,
    cb?: (error: string, rep: DescribeAlarmTemplateResponse) => void
  ): Promise<DescribeAlarmTemplateResponse> {
    return this.request("DescribeAlarmTemplate", req, cb)
  }

  /**
   * 创建健康报告的浏览地址。
   */
  async CreateDBDiagReportUrl(
    req: CreateDBDiagReportUrlRequest,
    cb?: (error: string, rep: CreateDBDiagReportUrlResponse) => void
  ): Promise<CreateDBDiagReportUrlResponse> {
    return this.request("CreateDBDiagReportUrl", req, cb)
  }

  /**
   * 用于查询 redis 执行 kill 会话任务后代理节点的执行结果，入参异步任务 ID 从接口 CreateProxySessionKillTask 调用成功后取得。当前 product 只支持：redis。
   */
  async DescribeProxySessionKillTasks(
    req: DescribeProxySessionKillTasksRequest,
    cb?: (error: string, rep: DescribeProxySessionKillTasksResponse) => void
  ): Promise<DescribeProxySessionKillTasksResponse> {
    return this.request("DescribeProxySessionKillTasks", req, cb)
  }

  /**
   * 根据任务id删除健康报告生成任务
   */
  async DeleteDBDiagReportTasks(
    req: DeleteDBDiagReportTasksRequest,
    cb?: (error: string, rep: DeleteDBDiagReportTasksResponse) => void
  ): Promise<DeleteDBDiagReportTasksResponse> {
    return this.request("DeleteDBDiagReportTasks", req, cb)
  }

  /**
   * 获取实例Top库的实时空间统计信息，默认返回按大小排序。
   */
  async DescribeTopSpaceSchemas(
    req: DescribeTopSpaceSchemasRequest,
    cb?: (error: string, rep: DescribeTopSpaceSchemasResponse) => void
  ): Promise<DescribeTopSpaceSchemasResponse> {
    return this.request("DescribeTopSpaceSchemas", req, cb)
  }

  /**
   * 获取指定时间段内的健康得分趋势
   */
  async DescribeHealthScoreTimeSeries(
    req: DescribeHealthScoreTimeSeriesRequest,
    cb?: (error: string, rep: DescribeHealthScoreTimeSeriesResponse) => void
  ): Promise<DescribeHealthScoreTimeSeriesResponse> {
    return this.request("DescribeHealthScoreTimeSeries", req, cb)
  }

  /**
   * 修改实例的配置信息。
   */
  async ModifyDiagDBInstanceConf(
    req: ModifyDiagDBInstanceConfRequest,
    cb?: (error: string, rep: ModifyDiagDBInstanceConfResponse) => void
  ): Promise<ModifyDiagDBInstanceConfResponse> {
    return this.request("ModifyDiagDBInstanceConf", req, cb)
  }

  /**
   * 用于删除云数据库实例的审计日志文件。
   */
  async DeleteAuditLogFile(
    req: DeleteAuditLogFileRequest,
    cb?: (error: string, rep: DeleteAuditLogFileResponse) => void
  ): Promise<DeleteAuditLogFileResponse> {
    return this.request("DeleteAuditLogFile", req, cb)
  }

  /**
   * 获取指定时间段内的诊断事件列表，支持依据风险等级、实例ID等条件过滤。
   */
  async DescribeDBDiagEvents(
    req: DescribeDBDiagEventsRequest,
    cb?: (error: string, rep: DescribeDBDiagEventsResponse) => void
  ): Promise<DescribeDBDiagEventsResponse> {
    return this.request("DescribeDBDiagEvents", req, cb)
  }

  /**
   * 热Key分析
   */
  async DescribeRedisTopHotKeys(
    req: DescribeRedisTopHotKeysRequest,
    cb?: (error: string, rep: DescribeRedisTopHotKeysResponse) => void
  ): Promise<DescribeRedisTopHotKeysResponse> {
    return this.request("DescribeRedisTopHotKeys", req, cb)
  }

  /**
   * 查询MongoDB实时会话列表
   */
  async DescribeMongoDBProcessList(
    req: DescribeMongoDBProcessListRequest,
    cb?: (error: string, rep: DescribeMongoDBProcessListResponse) => void
  ): Promise<DescribeMongoDBProcessListResponse> {
    return this.request("DescribeMongoDBProcessList", req, cb)
  }

  /**
   * 获取SQL优化建议。【产品用户回馈，此接口限免开放，后续将并入dbbrain专业版】
   */
  async DescribeUserSqlAdvice(
    req: DescribeUserSqlAdviceRequest,
    cb?: (error: string, rep: DescribeUserSqlAdviceResponse) => void
  ): Promise<DescribeUserSqlAdviceResponse> {
    return this.request("DescribeUserSqlAdvice", req, cb)
  }

  /**
   * 创建邮件配置。其中入参ProfileType表示所创建配置的类型，ProfileType 取值包括：dbScan_mail_configuration（数据库巡检邮件配置）、scheduler_mail_configuration（定期生成健康报告的邮件发送配置）。Region统一选择广州，和实例所属地域无关。
   */
  async CreateMailProfile(
    req: CreateMailProfileRequest,
    cb?: (error: string, rep: CreateMailProfileResponse) => void
  ): Promise<CreateMailProfileResponse> {
    return this.request("CreateMailProfile", req, cb)
  }

  /**
   * 删除Redis实例的大key分析任务。
   */
  async DeleteRedisBigKeyAnalysisTasks(
    req: DeleteRedisBigKeyAnalysisTasksRequest,
    cb?: (error: string, rep: DeleteRedisBigKeyAnalysisTasksResponse) => void
  ): Promise<DeleteRedisBigKeyAnalysisTasksResponse> {
    return this.request("DeleteRedisBigKeyAnalysisTasks", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）
   */
  async CancelRedisBigKeyAnalysisTasks(
    req: CancelRedisBigKeyAnalysisTasksRequest,
    cb?: (error: string, rep: CancelRedisBigKeyAnalysisTasksResponse) => void
  ): Promise<CancelRedisBigKeyAnalysisTasksResponse> {
    return this.request("CancelRedisBigKeyAnalysisTasks", req, cb)
  }

  /**
   * 修改审计配置相关信息，如高频存储时长等
   */
  async ModifyAuditService(
    req: ModifyAuditServiceRequest,
    cb?: (error: string, rep: ModifyAuditServiceResponse) => void
  ): Promise<ModifyAuditServiceResponse> {
    return this.request("ModifyAuditService", req, cb)
  }

  /**
   * 获取指定时间段内Redis 访问命令 cost top N
   */
  async DescribeRedisTopCostCommands(
    req: DescribeRedisTopCostCommandsRequest,
    cb?: (error: string, rep: DescribeRedisTopCostCommandsResponse) => void
  ): Promise<DescribeRedisTopCostCommandsResponse> {
    return this.request("DescribeRedisTopCostCommands", req, cb)
  }

  /**
   * 按照Sql模板+schema的聚合方式，统计排序指定时间段内的top慢sql。
   */
  async DescribeSlowLogTopSqls(
    req: DescribeSlowLogTopSqlsRequest,
    cb?: (error: string, rep: DescribeSlowLogTopSqlsResponse) => void
  ): Promise<DescribeSlowLogTopSqlsResponse> {
    return this.request("DescribeSlowLogTopSqls", req, cb)
  }

  /**
   * 自治中心-终止自治事件
   */
  async CancelDBAutonomyEvent(
    req: CancelDBAutonomyEventRequest,
    cb?: (error: string, rep: CancelDBAutonomyEventResponse) => void
  ): Promise<CancelDBAutonomyEventResponse> {
    return this.request("CancelDBAutonomyEvent", req, cb)
  }

  /**
   * 创建健康报告，并可以选择是否发送邮件。
   */
  async CreateDBDiagReportTask(
    req: CreateDBDiagReportTaskRequest,
    cb?: (error: string, rep: CreateDBDiagReportTaskResponse) => void
  ): Promise<CreateDBDiagReportTaskResponse> {
    return this.request("CreateDBDiagReportTask", req, cb)
  }

  /**
   * 获取实例信息列表。Region统一选择广州。
   */
  async DescribeDiagDBInstances(
    req: DescribeDiagDBInstancesRequest,
    cb?: (error: string, rep: DescribeDiagDBInstancesResponse) => void
  ): Promise<DescribeDiagDBInstancesResponse> {
    return this.request("DescribeDiagDBInstances", req, cb)
  }

  /**
   * 删除实例SQL限流任务。
   */
  async DeleteSqlFilters(
    req: DeleteSqlFiltersRequest,
    cb?: (error: string, rep: DeleteSqlFiltersResponse) => void
  ): Promise<DeleteSqlFiltersResponse> {
    return this.request("DeleteSqlFilters", req, cb)
  }

  /**
   * 自治中心-终止自治任务（单次）；注意：接口需要加白名单。
   */
  async CreateUserAutonomyProfile(
    req: CreateUserAutonomyProfileRequest,
    cb?: (error: string, rep: CreateUserAutonomyProfileResponse) => void
  ): Promise<CreateUserAutonomyProfileResponse> {
    return this.request("CreateUserAutonomyProfile", req, cb)
  }

  /**
   * 获取 Redis 实例所有 proxy 节点的实时会话详情列表。
   */
  async DescribeRedisProcessList(
    req: DescribeRedisProcessListRequest,
    cb?: (error: string, rep: DescribeRedisProcessListResponse) => void
  ): Promise<DescribeRedisProcessListResponse> {
    return this.request("DescribeRedisProcessList", req, cb)
  }

  /**
   * 设置数据库自治功能的开关状态。当前支持 MongoDB 的索引推荐（AutoIndexAdvice）功能的开启或关闭。
   */
  async UpdateDatabaseAutonomyStatus(
    req: UpdateDatabaseAutonomyStatusRequest,
    cb?: (error: string, rep: UpdateDatabaseAutonomyStatusResponse) => void
  ): Promise<UpdateDatabaseAutonomyStatusResponse> {
    return this.request("UpdateDatabaseAutonomyStatus", req, cb)
  }

  /**
   * 开启数据库审计服务
   */
  async OpenAuditService(
    req: OpenAuditServiceRequest,
    cb?: (error: string, rep: OpenAuditServiceResponse) => void
  ): Promise<OpenAuditServiceResponse> {
    return this.request("OpenAuditService", req, cb)
  }

  /**
   * 查询指定 SELECT SQL 在实例上的执行计划，常用于慢 SQL 分析、SQL 优化等场景。仅支持 SELECT 类语句
   */
  async DescribeDatabaseObjectV2(
    req: DescribeDatabaseObjectV2Request,
    cb?: (error: string, rep: DescribeDatabaseObjectV2Response) => void
  ): Promise<DescribeDatabaseObjectV2Response> {
    return this.request("DescribeDatabaseObjectV2", req, cb)
  }
}
