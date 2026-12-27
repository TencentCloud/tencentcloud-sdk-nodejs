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
  AlarmInfo,
  DescribeLogHistogramRequest,
  FilterStatistics,
  DescribeNetworkApplicationDetailRequest,
  CustomKmsInfo,
  DeleteShipperRequest,
  DeleteConsoleResponse,
  DynamicIndex,
  CreateRebuildIndexTaskResponse,
  AIAnalysisDataScopeEntry,
  DeleteCLSDeliverTaskRequest,
  CreateSearchViewRequest,
  DescribeAgentConfigsResponse,
  CheckFunctionRequest,
  CreateApiKeyResponse,
  ModifyNetworkApplicationResponse,
  NetInfo,
  CreateLogsetRequest,
  CreateScheduledSqlResponse,
  CreateConsoleSharingRequest,
  RecordingRuleYamlTaskInfo,
  SearchLogResponse,
  DeleteMetricSubscribeResponse,
  DescribePartitionsRequest,
  CheckFunctionResponse,
  DeleteResourceGraphProductIngestTaskResponse,
  ModifyAlarmResponse,
  PreviewKafkaRechargeRequest,
  CollectInfo,
  TopicIdAndRegion,
  CreateConfigExtraResponse,
  DescribeClusterBaseMetricConfigsRequest,
  DescribeConfigExtrasResponse,
  DeleteMetricSubscribeRequest,
  AdvancedConsumerConfiguration,
  DescribeResourceGraphEntitiesResponse,
  ConditionInfo,
  EsInfo,
  DeleteMachineGroupResponse,
  Tag,
  ScheduledSqlTaskInfo,
  DescribeCosRechargesRequest,
  DescribeResourceGraphProductIngestTaskListResponse,
  CreateDlcDeliverResponse,
  CreateConsumerGroupRequest,
  ModifyResourceGraphEntityTopicsRelationResponse,
  DescribeLogHistogramResponse,
  Label,
  ModifyMachineGroupResponse,
  RuleInfo,
  DescribeConsumerPreviewRequest,
  CreateRecordingRuleTaskResponse,
  DeleteDashboardResponse,
  OpenClsServiceRequest,
  LogItems,
  DescribeRecordingRuleYamlTaskResponse,
  RuleKeyValueInfo,
  DeleteExportResponse,
  DescribeDashboardSubscribesRequest,
  PartitionInfo,
  CreateEsRechargeRequest,
  OpenClsServiceResponse,
  DescribeResourceGraphProductIngestTaskListRequest,
  ModifyAlarmRequest,
  ConfigExtraInfo,
  RetryShipperTaskResponse,
  RetryResourceGraphRequest,
  CreateResourceGraphRequest,
  CreateAlarmShieldRequest,
  MachineGroupInfo,
  DeleteAlarmShieldResponse,
  TopicExtendInfo,
  CreateIndexRequest,
  EsImportInfo,
  CreateTopicRequest,
  ModifyResourceGraphResponse,
  ModifyDataTransformRequest,
  DependencyTopology,
  CreateDlcDeliverRequest,
  Dimension,
  ModifyScheduledSqlRequest,
  DeleteConfigResponse,
  CreateDeliverCloudFunctionRequest,
  ModifyDlcDeliverResponse,
  DeleteApiKeyRequest,
  ModifyDashboardResponse,
  ModifyResourceGraphRequest,
  DescribeMetricSubscribesResponse,
  CreateWebCallbackRequest,
  DescribeResourceGraphEntitiesRequest,
  DeleteCLSDeliverTaskResponse,
  DescribeClusterMetricConfigsRequest,
  DescribeCLSDeliverTasksRequest,
  DlcPartitionExtra,
  DescribeKafkaConsumerTopicsResponse,
  DashboardTopicInfo,
  DeleteResourceGraphProductIngestTaskRequest,
  CloudProductLogTaskInfo,
  PrivateDomainNames,
  Instance,
  DescribeAlarmNoticesResponse,
  DeleteDataTransformRequest,
  DescribeRemoteWriteTasksResponse,
  AddMachineGroupInfoRequest,
  DescribeKafkaRechargesRequest,
  DescribeCLSDeliverTasksResponse,
  CreateHostMetricConfigResponse,
  ModifyConsumerGroupRequest,
  CreateTopicResponse,
  DeleteAlarmResponse,
  DeleteConsoleSharingResponse,
  DescribeTopicBaseMetricConfigsRequest,
  PreviewLogStatistic,
  DescribeDlcDeliversResponse,
  ModifyIndexRequest,
  EBPFProcessNameFilter,
  MachineInfo,
  ValueInfo,
  GetAlarmLogRequest,
  DeleteCosRechargeResponse,
  CustomMetricSpec,
  DlcPartitionInfo,
  GroupTriggerConditionInfo,
  KafkaRechargeInfo,
  ConfigInfo,
  DeleteTopicRequest,
  ModifyShipperRequest,
  MonitorNoticeRule,
  SearchLogInfos,
  DescribeKafkaConsumerPreviewRequest,
  DescribeAgentApplicationsRequest,
  CustomField,
  CreateDeliverCloudFunctionResponse,
  DescribeDashboardsResponse,
  CompressInfo,
  ModifyRemoteWriteTaskResponse,
  DescribeResourceGraphProductIngestTaskDetailRequest,
  CreateConfigResponse,
  CreateCloudProductLogCollectionResponse,
  SearchCosRechargeInfoResponse,
  CreateEsRechargeResponse,
  KeyValueInfo,
  DataTransformSqlDataSource,
  ModifyMachineGroupRequest,
  JsonExpandInfo,
  AnonymousInfo,
  DescribeHostMetricConfigsResponse,
  CreateNoticeContentRequest,
  CreateDashboardRequest,
  DeleteAlarmNoticeRequest,
  DeleteLogsetRequest,
  DescribeConsumersRequest,
  ModifyRecordingRuleYamlTaskResponse,
  CreateMachineGroupRequest,
  DescribeExportsResponse,
  CloudProductTopicConfig,
  DeliverConfig,
  CsvInfo,
  DescribeCloudProductLogTasksRequest,
  CreateAlarmNoticeRequest,
  HistogramInfo,
  EntityAttribute,
  DescribeTopicMetricConfigsRequest,
  ModifyLogsetRequest,
  SearchDashboardSubscribeResponse,
  ModifyCosRechargeRequest,
  DescribeClusterMetricConfigsResponse,
  DescribeWebCallbacksRequest,
  DescribeKafkaConsumerGroupListResponse,
  AppendFieldConfigInfo,
  ConsumerContent,
  CreateMetricSubscribeResponse,
  DescribeMachinesRequest,
  KeyRegexInfo,
  DeleteSplunkDeliverResponse,
  DescribeResourceGraphProductIngestTaskDetailResponse,
  DescribeTopicMetricConfigsResponse,
  DeleteDashboardSubscribeRequest,
  DescribeResourceGraphTkeClusterStatusRequest,
  SampleRuleInfo,
  KafkaConsumerContent,
  DeleteAlarmNoticeResponse,
  DeleteAlarmShieldRequest,
  ModifyEsRechargeRequest,
  CreateNetworkApplicationRequest,
  ModifyS3RechargeResponse,
  DeleteLogsetResponse,
  TopicPartitionOffsetInfo,
  DeleteDlcDeliverResponse,
  ParquetKeyInfo,
  DescribeShipperTasksResponse,
  DescribeAlarmShieldsResponse,
  ModifyConfigExtraResponse,
  DeleteConsoleSharingRequest,
  UploadLogRequest,
  DescribeResourceGraphEntityDependencyResponse,
  ModifyConsoleSharingRequest,
  ChatUsage,
  AppointLabel,
  CommitConsumerOffsetsRequest,
  ModifyConsoleResponse,
  ConsumerInfo,
  DescribeResourceGraphFailureDetailResponse,
  DescribeAlarmsRequest,
  DescribeShippersResponse,
  ModifyShipperResponse,
  GroupPartitionInfo,
  GetMetricLabelValuesResponse,
  QueryMetricResponse,
  DescribeScheduledSqlInfoResponse,
  OpenKafkaConsumerResponse,
  AlarmTargetInfo,
  CreateSplunkDeliverResponse,
  FilePathInfo,
  ModifyScheduledSqlResponse,
  QueryRangeMetricRequest,
  MetaTagInfo,
  DescribeExportsRequest,
  EBPFEndpoint,
  DescribeConfigsResponse,
  ExtractRuleInfo,
  TopicInfo,
  DeleteDataTransformResponse,
  ShipperTaskInfo,
  CreateConsumerResponse,
  DataTransformResouceInfo,
  AnonymousLoginInfo,
  DeleteMachineGroupRequest,
  NetworkApplicationDetail,
  DescribeSplunkDeliversResponse,
  DeleteResourceGraphRequest,
  DescribePartitionsResponse,
  ModifyHostMetricConfigResponse,
  DescribeConsumerOffsetsRequest,
  TopologyNode,
  ModifyAlarmNoticeRequest,
  ToolCallFunction,
  ScheduledSqlResouceInfo,
  CreateAlarmRequest,
  DlcFiledInfo,
  DeleteScheduledSqlResponse,
  EscalateNoticeInfo,
  ExcludePathInfo,
  DescribeConsumersResponse,
  FilterRuleInfo,
  DescribeEsRechargesResponse,
  AdvanceFilterRuleInfo,
  DescribeMachineGroupConfigsResponse,
  CheckRechargeKafkaServerRequest,
  DeleteDashboardSubscribeResponse,
  AgentTopicInfo,
  DescribeConsumerGroupsRequest,
  ConsoleAccount,
  DlcTableInfo,
  CreateWebCallbackResponse,
  DeleteConsumerGroupRequest,
  OpenKafkaConsumerRequest,
  CreateConsumerGroupResponse,
  DescribeResourceGraphFailureDetailRequest,
  SplunkDeliverInfo,
  NoticeContentInfo,
  ModifyMetricConfigResponse,
  DeleteSearchViewRequest,
  SearchS3RechargeInfoRequest,
  DescribeConsumerResponse,
  EstimateRebuildIndexTaskRequest,
  DescribeApiKeyResponse,
  EsTimeInfo,
  DescribeClusterBaseMetricConfigsResponse,
  TargetTopicConfig,
  ModifyKafkaRechargeRequest,
  DescribeS3RechargesRequest,
  CreateIndexResponse,
  ModifyDashboardSubscribeResponse,
  DescribeSplunkPreviewRequest,
  ModifyConfigRequest,
  CreateMetricConfigResponse,
  DeleteConfigFromMachineGroupResponse,
  PreviewKafkaRechargeResponse,
  DeleteLogResponse,
  MonitorNotice,
  DescribeAlarmsResponse,
  MetricCollectConfig,
  Delta,
  DeleteIndexResponse,
  AlarmAnalysisConfig,
  CreateRemoteWriteTaskRequest,
  SearchLogErrors,
  DescribeSplunkDeliversRequest,
  DeleteScheduledSqlRequest,
  ModifyKafkaConsumerRequest,
  DescribeS3RechargesResponse,
  ModifyRecordingRuleYamlTaskRequest,
  DescribeConsumerGroupsResponse,
  NoticeContent,
  CreateDataTransformResponse,
  SourceTopicConfig,
  DescribeKafkaConsumerTopicsRequest,
  CreateConfigExtraRequest,
  CreateConsumerRequest,
  DeleteHostMetricConfigRequest,
  DeleteMetricConfigResponse,
  DescribeRemoteWriteTasksRequest,
  DashboardInfo,
  DataTransformTaskInfo,
  NoticeRule,
  ContentInfo,
  ApplyConfigToMachineGroupResponse,
  AlertHistoryNotice,
  DeleteAlarmRequest,
  CLSDeliverTaskInfo,
  DescribeLogContextResponse,
  ModifyConsoleSharingResponse,
  EstimateRebuildIndexTaskResponse,
  LogConfigInfo,
  ApiKeyListItem,
  DeleteDashboardRequest,
  CreateCosRechargeResponse,
  AIAnalysisDataScope,
  NoticeReceiver,
  Column,
  MultiCondition,
  Filter,
  SearchViewInfo,
  RemoteWriteInfo,
  ModifyLogsetResponse,
  DlcFailHandle,
  CollectConfig,
  CreateDashboardResponse,
  GetMetricLabelValuesRequest,
  ModifyMetricSubscribeResponse,
  DescribeIndexResponse,
  DescribeConsumerPreviewResponse,
  DeleteRecordingRuleTaskResponse,
  DeleteMachineGroupInfoResponse,
  CheckRechargeKafkaServerResponse,
  InstanceConfig,
  DeleteNetworkApplicationResponse,
  CosRechargeInfo,
  DeleteNoticeContentRequest,
  DescribeKafkaConsumerRequest,
  DeleteRecordingRuleTaskRequest,
  DescribeDataTransformInfoResponse,
  ModifyCosRechargeResponse,
  ExternalRole,
  DescribeEsRechargePreviewRequest,
  MergePartitionResponse,
  CreateScheduledSqlRequest,
  DescribeKafkaConsumerGroupDetailResponse,
  ModifyDashboardRequest,
  SendConsumerHeartbeatResponse,
  DeleteHostMetricConfigResponse,
  EsRechargeInfo,
  GetClsServiceResponse,
  DescribeAgentApplicationsResponse,
  Choice,
  RetryResourceGraphResponse,
  DeleteMetricConfigRequest,
  CreateNoticeContentResponse,
  ConsumerGroup,
  ConsoleSharingConfig,
  DlcFailTableInfo,
  DescribeDashboardsRequest,
  DeleteNoticeContentResponse,
  CreateAgentApplicationResponse,
  ContainerStdoutInfo,
  ModifyS3RechargeRequest,
  MetricYamlSpec,
  DeleteCloudProductLogCollectionRequest,
  DescribeKafkaConsumerResponse,
  JsonInfo,
  DeleteKafkaRechargeResponse,
  ContainerWorkLoadInfo,
  ModifyResourceGraphProductIngestTaskRequest,
  DeleteDlcDeliverRequest,
  CallBackInfo,
  ModifyNetworkApplicationRequest,
  DescribeHostMetricConfigsRequest,
  SplitPartitionResponse,
  AlarmClassification,
  WebCallbackInfo,
  NetworkInfo,
  DescribeConsoleSharingListResponse,
  CreateLogsetResponse,
  ModifyHostMetricConfigRequest,
  DashboardNoticeMode,
  KafkaProtocolInfo,
  ModifyAlarmShieldResponse,
  CreateCosRechargeRequest,
  ChatCompletionsResponse,
  DescribeNoticeContentsResponse,
  CreateAlarmShieldResponse,
  DescribeConsumerRequest,
  CreateResourceGraphResponse,
  DeleteConfigExtraResponse,
  ModifyConsumerRequest,
  ModifyMetricConfigRequest,
  ModifyDashboardSubscribeRequest,
  RebuildIndexTaskInfo,
  DescribeResourceGraphEntityDetailRequest,
  DescribeResourceGraphDetailRequest,
  CreateDashboardSubscribeRequest,
  FullTextInfo,
  DescribeConfigMachineGroupsResponse,
  ModifySplunkDeliverRequest,
  HighLightItem,
  DeleteAgentApplicationResponse,
  CreateMetricSubscribeRequest,
  NoticeContentTemplate,
  LogItem,
  DeliverRule,
  DescribeConfigMachineGroupsRequest,
  DescribeMetricSubscribePreviewRequest,
  DeleteConsumerResponse,
  DescribeTopicsRequest,
  ModifySplunkDeliverResponse,
  RetryShipperTaskRequest,
  DeleteCosRechargeRequest,
  CreateHostMetricConfigRequest,
  EntityInfo,
  AccessControlRule,
  ModifyWebCallbackResponse,
  ModifyCloudProductLogCollectionResponse,
  DeleteConsumerRequest,
  MetricSubscribeInfo,
  CreateNetworkApplicationResponse,
  DeleteIndexRequest,
  DeleteAgentApplicationRequest,
  DescribeAlertRecordHistoryRequest,
  ChatCompletionsRequest,
  DeleteNetworkApplicationRequest,
  CreateS3RechargeResponse,
  ModifyApiKeyStatusRequest,
  LogsetInfo,
  CreateExportRequest,
  DashboardTemplateVariable,
  CancelRebuildIndexTaskRequest,
  DescribeConsoleSharingListRequest,
  RecordingRuleTaskInfo,
  DescribeLogsetsResponse,
  ModifyCLSDeliverTaskResponse,
  DescribeKafkaConsumerPreviewResponse,
  RemoteWriteAuthInfo,
  NetworkApplicationInfo,
  CreateResourceGraphProductIngestTaskRequest,
  ModifySearchViewRequest,
  WebCallback,
  CreateAlarmNoticeResponse,
  ModifyTopicResponse,
  CreateConfigRequest,
  DeleteEsRechargeResponse,
  EBPFDestEndpointFilter,
  DescribeNetworkApplicationsRequest,
  DescribeKafkaRechargesResponse,
  ModifyDlcDeliverRequest,
  CreateRecordingRuleTaskRequest,
  ConsoleSharingInfo,
  ToolCall,
  DeleteCloudProductLogCollectionResponse,
  ExportInfo,
  MetricConfigLabel,
  DeleteS3RechargeRequest,
  DashboardSubscribeInfo,
  DescribeWebCallbacksResponse,
  DeleteExportRequest,
  ModifyKafkaConsumerGroupOffsetRequest,
  ModifyRemoteWriteTaskRequest,
  DescribeConsolesRequest,
  AlarmShieldInfo,
  CreateConsoleResponse,
  ModifyConfigResponse,
  MetricConfig,
  ModifyConsoleRequest,
  DescribeRebuildIndexTasksResponse,
  ModifyAlarmNoticeResponse,
  DescribeConsumerOffsetsResponse,
  ModifyResourceGraphProductIngestTaskResponse,
  DescribeResourceGraphEntityDetailResponse,
  CreateConsoleSharingResponse,
  EnvInfo,
  ModifyKafkaConsumerResponse,
  CreateCLSDeliverTaskRequest,
  MachineGroupTypeInfo,
  ShipperInfo,
  DescribeAlertRecordHistoryResponse,
  DescribeEsRechargesRequest,
  DescribeAlarmNoticesRequest,
  DescribeEsRechargePreviewResponse,
  DeleteS3RechargeResponse,
  MergePartitionRequest,
  DescribeResourceGraphEntityDependencyRequest,
  ProductIngestTaskItem,
  DescribeRecordingRuleTaskRequest,
  MonitorTime,
  ModifyAgentApplicationResponse,
  ApplyConfigToMachineGroupRequest,
  ContainerFileInfo,
  DescribeConfigExtrasRequest,
  DescribeMachineGroupConfigsRequest,
  RelatedTopicItem,
  DescribeSearchViewsRequest,
  ModifyWebCallbackRequest,
  DeleteTopicResponse,
  SplitPartitionRequest,
  ModifyResourceGraphEntityTopicsRelationRequest,
  ResourceGraphEntityRelatedTopic,
  CreateExportResponse,
  EBPFCollectRule,
  RetryResourceGraphProductIngestTaskResponse,
  CreateResourceGraphProductIngestTaskResponse,
  CancelRebuildIndexTaskResponse,
  DescribeRecordingRuleYamlTaskRequest,
  UploadLogResponse,
  Console,
  CreateAlarmResponse,
  CustomLabel,
  MetadataInfo,
  DescribeMetricSubscribesRequest,
  DescribeLogContextRequest,
  DescribeMetricCorrectDimensionRequest,
  CreateRecordingRuleYamlTaskRequest,
  DescribeCosRechargesResponse,
  CreateSplunkDeliverRequest,
  CreateMachineGroupResponse,
  DeleteRecordingRuleYamlTaskResponse,
  RuleTagInfo,
  OpenClawServiceRequest,
  CreateAgentApplicationRequest,
  RelationLogset,
  SearchCosRechargeInfoRequest,
  Ckafka,
  DescribeNoticeContentsRequest,
  QueryMetricRequest,
  DescribeDlcDeliversRequest,
  DescribeNetworkApplicationDetailResponse,
  GetClsServiceRequest,
  DescribeShipperTasksRequest,
  ModifyLogRequest,
  CreateCloudProductLogCollectionRequest,
  S3RechargeInfo,
  DescribeResourceGraphsRequest,
  DescribeIndexRequest,
  ProductIngestTaskDetail,
  DescribeKafkaConsumerGroupListRequest,
  TopologyEdge,
  CreateConsoleRequest,
  DeleteMachineGroupInfoRequest,
  DescribeApiKeysResponse,
  DescribeResourceGraphIngestTaskFailureDetailResponse,
  SearchLogRequest,
  ServiceLogConfigInfo,
  DeleteWebCallbackResponse,
  DescribeSearchViewsResponse,
  CreateS3RechargeRequest,
  DescribeAlarmShieldsRequest,
  ModifyNoticeContentResponse,
  CreateRecordingRuleYamlTaskResponse,
  DescribeTopicsResponse,
  EBPFCollectFilters,
  ConsumerGroupInfo,
  CreateRemoteWriteTaskResponse,
  DescribeRebuildIndexTasksRequest,
  DlcDeliverInfo,
  DeleteApiKeyResponse,
  DescribeShippersRequest,
  DescribeCloudProductLogTasksResponse,
  HostMetricItem,
  AIAnalysis,
  DescribeNetworkApplicationsResponse,
  DescribeTopicBaseMetricConfigsResponse,
  CloseKafkaConsumerResponse,
  ViewSearchTopic,
  DeleteLogRequest,
  Relabeling,
  GetAlarmLogResponse,
  CreateDashboardSubscribeResponse,
  DescribeMachineGroupsRequest,
  AlarmTarget,
  DescribeResourceGraphDetailResponse,
  CreateKafkaRechargeResponse,
  DashboardSubscribeData,
  DescribeResourceGraphsResponse,
  ModifyIndexResponse,
  ModifySearchViewResponse,
  QueryRangeMetricResponse,
  ResourceGraphInfo,
  DescribeDashboardSubscribesResponse,
  BaseMetricCollectConfig,
  EBPFDNSFilter,
  SearchLogTopics,
  CreateMetricConfigRequest,
  Message,
  ModifyConsumerResponse,
  CreateSearchViewResponse,
  PartitionOffsetInfo,
  DeleteResourceGraphResponse,
  DeleteSearchViewResponse,
  DeleteConfigRequest,
  DescribeApiKeysRequest,
  AnalysisDimensional,
  DeleteWebCallbackRequest,
  LogRechargeRuleInfo,
  CloseKafkaConsumerRequest,
  SourceTopicInfo,
  ModifyAlarmShieldRequest,
  AlarmNoticeDeliverConfig,
  ModifyApiKeyStatusResponse,
  DeleteConfigExtraRequest,
  CreateCLSDeliverTaskResponse,
  DeleteRemoteWriteTaskRequest,
  ModifyKafkaConsumerGroupOffsetResponse,
  CreateShipperRequest,
  ResourceGraphDetailInfo,
  InstanceData,
  HostMetricConfig,
  CreateShipperResponse,
  ModifyCloudProductLogCollectionRequest,
  DeleteRemoteWriteTaskResponse,
  OpenClawServiceResponse,
  DescribeApiKeyRequest,
  DescribeDataTransformInfoRequest,
  AlarmShieldCount,
  CreateRebuildIndexTaskRequest,
  DeleteShipperResponse,
  TopicPartitionInfo,
  ModifyTopicRequest,
  DeleteSplunkDeliverRequest,
  ModifyEsRechargeResponse,
  ModifyLogResponse,
  ModifyConsumerGroupResponse,
  SearchS3RechargeInfoResponse,
  CreateKafkaRechargeRequest,
  DeleteKafkaRechargeRequest,
  DlcInfo,
  ModifyDataTransformResponse,
  DescribeConfigsRequest,
  AlertHistoryRecord,
  MultiTopicSearchInformation,
  AlarmNotice,
  ModifyNoticeContentRequest,
  ModifyKafkaRechargeResponse,
  MetricLabel,
  DescribeAgentConfigsRequest,
  MetricSpec,
  DescribeMachinesResponse,
  RetryResourceGraphProductIngestTaskRequest,
  DeleteEsRechargeRequest,
  AuthRoleInfo,
  LogContextInfo,
  RelationTopic,
  ModifyMetricSubscribeRequest,
  DeleteRecordingRuleYamlTaskRequest,
  DeleteConfigFromMachineGroupRequest,
  DescribeRecordingRuleTaskResponse,
  LogInfo,
  AddMachineGroupInfoResponse,
  SearchDashboardSubscribeRequest,
  UserKafkaMeta,
  AgentApplicationInfo,
  ModifyRecordingRuleTaskRequest,
  DescribeMetricSubscribePreviewResponse,
  DescribeScheduledSqlInfoRequest,
  DeleteConsumerGroupResponse,
  DescribeResourceGraphIngestTaskFailureDetailRequest,
  DescribeResourceGraphTkeClusterStatusResponse,
  DescribeKafkaConsumerGroupDetailRequest,
  DescribeMetricCorrectDimensionResponse,
  DeleteConsoleRequest,
  ModifyConfigExtraRequest,
  CreateDataTransformRequest,
  DescribeMachineGroupsResponse,
  ResourceGraphTkeClusterInfo,
  DescribeLogsetsRequest,
  MetadataItem,
  ParquetInfo,
  ModifyRecordingRuleTaskResponse,
  ModifyAgentApplicationRequest,
  DescribeConsolesResponse,
  EventLog,
  ConsoleSharingParam,
  SendConsumerHeartbeatRequest,
  CommitConsumerOffsetsResponse,
  HostFileInfo,
  ModifyCLSDeliverTaskRequest,
  DescribeSplunkPreviewResponse,
  CreateApiKeyRequest,
} from "./cls_models"

/**
 * cls client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("cls.tencentcloudapi.com", "2020-10-16", clientConfig)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeTopicMetricConfigs(
    req: DescribeTopicMetricConfigsRequest,
    cb?: (error: string, rep: DescribeTopicMetricConfigsResponse) => void
  ): Promise<DescribeTopicMetricConfigsResponse> {
    return this.request("DescribeTopicMetricConfigs", req, cb)
  }

  /**
   * 本接口用于创建Kafka数据订阅任务
   */
  async CreateKafkaRecharge(
    req: CreateKafkaRechargeRequest,
    cb?: (error: string, rep: CreateKafkaRechargeResponse) => void
  ): Promise<CreateKafkaRechargeResponse> {
    return this.request("CreateKafkaRecharge", req, cb)
  }

  /**
   * 删除产品接入任务
   */
  async DeleteResourceGraphProductIngestTask(
    req: DeleteResourceGraphProductIngestTaskRequest,
    cb?: (error: string, rep: DeleteResourceGraphProductIngestTaskResponse) => void
  ): Promise<DeleteResourceGraphProductIngestTaskResponse> {
    return this.request("DeleteResourceGraphProductIngestTask", req, cb)
  }

  /**
   * 本接口用于创建OpenClaw依赖的资源与索引
   */
  async OpenClawService(
    req: OpenClawServiceRequest,
    cb?: (error: string, rep: OpenClawServiceResponse) => void
  ): Promise<OpenClawServiceResponse> {
    return this.request("OpenClawService", req, cb)
  }

  /**
   * 本接口用于获取日志下载任务列表
   */
  async DescribeExports(
    req: DescribeExportsRequest,
    cb?: (error: string, rep: DescribeExportsResponse) => void
  ): Promise<DescribeExportsResponse> {
    return this.request("DescribeExports", req, cb)
  }

  /**
   * 修改网络应用
   */
  async ModifyNetworkApplication(
    req: ModifyNetworkApplicationRequest,
    cb?: (error: string, rep: ModifyNetworkApplicationResponse) => void
  ): Promise<ModifyNetworkApplicationResponse> {
    return this.request("ModifyNetworkApplication", req, cb)
  }

  /**
   * 修改主机指标采集配置
   */
  async ModifyHostMetricConfig(
    req: ModifyHostMetricConfigRequest,
    cb?: (error: string, rep: ModifyHostMetricConfigResponse) => void
  ): Promise<ModifyHostMetricConfigResponse> {
    return this.request("ModifyHostMetricConfig", req, cb)
  }

  /**
   * 本接口用于获取告警策略执行详情
   */
  async GetAlarmLog(
    req: GetAlarmLogRequest,
    cb?: (error: string, rep: GetAlarmLogResponse) => void
  ): Promise<GetAlarmLogResponse> {
    return this.request("GetAlarmLog", req, cb)
  }

  /**
   * 消费组心跳
   */
  async CreateConsumerGroup(
    req: CreateConsumerGroupRequest,
    cb?: (error: string, rep: CreateConsumerGroupResponse) => void
  ): Promise<CreateConsumerGroupResponse> {
    return this.request("CreateConsumerGroup", req, cb)
  }

  /**
   * 本接口用于创建索引
   */
  async CreateIndex(
    req: CreateIndexRequest,
    cb?: (error: string, rep: CreateIndexResponse) => void
  ): Promise<CreateIndexResponse> {
    return this.request("CreateIndex", req, cb)
  }

  /**
     * 查询日志服务是否开通
API 中 Region 填写任意一个地域均可，建议使用广州(ap-guangzhou)
     */
  async GetClsService(
    req?: GetClsServiceRequest,
    cb?: (error: string, rep: GetClsServiceResponse) => void
  ): Promise<GetClsServiceResponse> {
    return this.request("GetClsService", req, cb)
  }

  /**
   * 分页查询资源图谱实体列表。Filters 支持  Product / EntityClassName / Keyword 过滤；TagFilter 由于结构特殊（key 单选 + values 多选）独立成字段。
   */
  async DescribeResourceGraphEntities(
    req: DescribeResourceGraphEntitiesRequest,
    cb?: (error: string, rep: DescribeResourceGraphEntitiesResponse) => void
  ): Promise<DescribeResourceGraphEntitiesResponse> {
    return this.request("DescribeResourceGraphEntities", req, cb)
  }

  /**
   * 该接口用于获取通知渠道组列表
   */
  async DescribeAlarmNotices(
    req: DescribeAlarmNoticesRequest,
    cb?: (error: string, rep: DescribeAlarmNoticesResponse) => void
  ): Promise<DescribeAlarmNoticesResponse> {
    return this.request("DescribeAlarmNotices", req, cb)
  }

  /**
     * 查询指定时刻指标的最新值。
如果该时刻向前推5分钟内均无指标数据，则无相应的查询结果。
     */
  async QueryMetric(
    req: QueryMetricRequest,
    cb?: (error: string, rep: QueryMetricResponse) => void
  ): Promise<QueryMetricResponse> {
    return this.request("QueryMetric", req, cb)
  }

  /**
   * 修改DLC投递任务
   */
  async ModifyDlcDeliver(
    req: ModifyDlcDeliverRequest,
    cb?: (error: string, rep: ModifyDlcDeliverResponse) => void
  ): Promise<ModifyDlcDeliverResponse> {
    return this.request("ModifyDlcDeliver", req, cb)
  }

  /**
   * 删除消费组
   */
  async DeleteConsumerGroup(
    req: DeleteConsumerGroupRequest,
    cb?: (error: string, rep: DeleteConsumerGroupResponse) => void
  ): Promise<DeleteConsumerGroupResponse> {
    return this.request("DeleteConsumerGroup", req, cb)
  }

  /**
   * 获取采集规则配置
   */
  async DescribeConfigs(
    req: DescribeConfigsRequest,
    cb?: (error: string, rep: DescribeConfigsResponse) => void
  ): Promise<DescribeConfigsResponse> {
    return this.request("DescribeConfigs", req, cb)
  }

  /**
   * 本接口用于创建投递SCF任务
   */
  async CreateDeliverCloudFunction(
    req: CreateDeliverCloudFunctionRequest,
    cb?: (error: string, rep: CreateDeliverCloudFunctionResponse) => void
  ): Promise<CreateDeliverCloudFunctionResponse> {
    return this.request("CreateDeliverCloudFunction", req, cb)
  }

  /**
   * 本接口用于获取cos导入配置
   */
  async DescribeS3Recharges(
    req: DescribeS3RechargesRequest,
    cb?: (error: string, rep: DescribeS3RechargesResponse) => void
  ): Promise<DescribeS3RechargesResponse> {
    return this.request("DescribeS3Recharges", req, cb)
  }

  /**
   * 本接口用于删除日志集。
   */
  async DeleteLogset(
    req: DeleteLogsetRequest,
    cb?: (error: string, rep: DeleteLogsetResponse) => void
  ): Promise<DeleteLogsetResponse> {
    return this.request("DeleteLogset", req, cb)
  }

  /**
   * 删除应用到机器组的采集配置
   */
  async DeleteConfigFromMachineGroup(
    req: DeleteConfigFromMachineGroupRequest,
    cb?: (error: string, rep: DeleteConfigFromMachineGroupResponse) => void
  ): Promise<DeleteConfigFromMachineGroupResponse> {
    return this.request("DeleteConfigFromMachineGroup", req, cb)
  }

  /**
   * 本接口用于删除数据加工任务
   */
  async DeleteDataTransform(
    req: DeleteDataTransformRequest,
    cb?: (error: string, rep: DeleteDataTransformResponse) => void
  ): Promise<DeleteDataTransformResponse> {
    return this.request("DeleteDataTransform", req, cb)
  }

  /**
   * 本接口用于删除特殊采集规则配置，特殊采集配置应用于自建K8S环境的采集Agent
   */
  async DeleteConfigExtra(
    req: DeleteConfigExtraRequest,
    cb?: (error: string, rep: DeleteConfigExtraResponse) => void
  ): Promise<DeleteConfigExtraResponse> {
    return this.request("DeleteConfigExtra", req, cb)
  }

  /**
   * 删除工作区。删除前需确认是否级联清理已接入的云产品（待产品确认）。
   */
  async DeleteResourceGraph(
    req: DeleteResourceGraphRequest,
    cb?: (error: string, rep: DeleteResourceGraphResponse) => void
  ): Promise<DeleteResourceGraphResponse> {
    return this.request("DeleteResourceGraph", req, cb)
  }

  /**
     * 开通日志服务
API 中 Region 填写任意一个地域均可开通所有地域的 CLS，建议使用广州(ap-guangzhou)
     */
  async OpenClsService(
    req?: OpenClsServiceRequest,
    cb?: (error: string, rep: OpenClsServiceResponse) => void
  ): Promise<OpenClsServiceResponse> {
    return this.request("OpenClsService", req, cb)
  }

  /**
   * 获取es导入配置
   */
  async DescribeEsRecharges(
    req: DescribeEsRechargesRequest,
    cb?: (error: string, rep: DescribeEsRechargesResponse) => void
  ): Promise<DescribeEsRechargesResponse> {
    return this.request("DescribeEsRecharges", req, cb)
  }

  /**
   * 修改日志信息
   */
  async DeleteLog(
    req: DeleteLogRequest,
    cb?: (error: string, rep: DeleteLogResponse) => void
  ): Promise<DeleteLogResponse> {
    return this.request("DeleteLog", req, cb)
  }

  /**
   * 本接口用于创建日志或指标主题。
   */
  async CreateTopic(
    req: CreateTopicRequest,
    cb?: (error: string, rep: CreateTopicResponse) => void
  ): Promise<CreateTopicResponse> {
    return this.request("CreateTopic", req, cb)
  }

  /**
   * 云产品接入使用相关接口
   */
  async DescribeCloudProductLogTasks(
    req: DescribeCloudProductLogTasksRequest,
    cb?: (error: string, rep: DescribeCloudProductLogTasksResponse) => void
  ): Promise<DescribeCloudProductLogTasksResponse> {
    return this.request("DescribeCloudProductLogTasks", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeHostMetricConfigs(
    req: DescribeHostMetricConfigsRequest,
    cb?: (error: string, rep: DescribeHostMetricConfigsResponse) => void
  ): Promise<DescribeHostMetricConfigsResponse> {
    return this.request("DescribeHostMetricConfigs", req, cb)
  }

  /**
   * 创建指标订阅配置
   */
  async CreateMetricSubscribe(
    req: CreateMetricSubscribeRequest,
    cb?: (error: string, rep: CreateMetricSubscribeResponse) => void
  ): Promise<CreateMetricSubscribeResponse> {
    return this.request("CreateMetricSubscribe", req, cb)
  }

  /**
   * kafka协议消费预览接口
   */
  async DescribeKafkaConsumerPreview(
    req?: DescribeKafkaConsumerPreviewRequest,
    cb?: (error: string, rep: DescribeKafkaConsumerPreviewResponse) => void
  ): Promise<DescribeKafkaConsumerPreviewResponse> {
    return this.request("DescribeKafkaConsumerPreview", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeClusterMetricConfigs(
    req: DescribeClusterMetricConfigsRequest,
    cb?: (error: string, rep: DescribeClusterMetricConfigsResponse) => void
  ): Promise<DescribeClusterMetricConfigsResponse> {
    return this.request("DescribeClusterMetricConfigs", req, cb)
  }

  /**
   * 新建查询视图
   */
  async CreateSearchView(
    req: CreateSearchViewRequest,
    cb?: (error: string, rep: CreateSearchViewResponse) => void
  ): Promise<CreateSearchViewResponse> {
    return this.request("CreateSearchView", req, cb)
  }

  /**
   * 重试资源图谱
   */
  async RetryResourceGraph(
    req: RetryResourceGraphRequest,
    cb?: (error: string, rep: RetryResourceGraphResponse) => void
  ): Promise<RetryResourceGraphResponse> {
    return this.request("RetryResourceGraph", req, cb)
  }

  /**
   * 查询单个云产品接入的详情，包含基本信息、实例选择、eBPF 采集规则和关联的日志主题。
   */
  async DescribeResourceGraphDetail(
    req: DescribeResourceGraphDetailRequest,
    cb?: (error: string, rep: DescribeResourceGraphDetailResponse) => void
  ): Promise<DescribeResourceGraphDetailResponse> {
    return this.request("DescribeResourceGraphDetail", req, cb)
  }

  /**
   * 获取告警历史，例如今天未恢复的告警
   */
  async DescribeAlertRecordHistory(
    req: DescribeAlertRecordHistoryRequest,
    cb?: (error: string, rep: DescribeAlertRecordHistoryResponse) => void
  ): Promise<DescribeAlertRecordHistoryResponse> {
    return this.request("DescribeAlertRecordHistory", req, cb)
  }

  /**
   * 本接口用于删除Kafka数据订阅任务
   */
  async DeleteKafkaRecharge(
    req: DeleteKafkaRechargeRequest,
    cb?: (error: string, rep: DeleteKafkaRechargeResponse) => void
  ): Promise<DeleteKafkaRechargeResponse> {
    return this.request("DeleteKafkaRecharge", req, cb)
  }

  /**
   * 创建采集规则配置
   */
  async CreateConfig(
    req: CreateConfigRequest,
    cb?: (error: string, rep: CreateConfigResponse) => void
  ): Promise<CreateConfigResponse> {
    return this.request("CreateConfig", req, cb)
  }

  /**
   * 获取告警渠道回调配置列表。
   */
  async DescribeDlcDelivers(
    req: DescribeDlcDeliversRequest,
    cb?: (error: string, rep: DescribeDlcDeliversResponse) => void
  ): Promise<DescribeDlcDeliversResponse> {
    return this.request("DescribeDlcDelivers", req, cb)
  }

  /**
   * 本接口用于获取日志或指标主题列表，支持分页
   */
  async DescribeTopics(
    req: DescribeTopicsRequest,
    cb?: (error: string, rep: DescribeTopicsResponse) => void
  ): Promise<DescribeTopicsResponse> {
    return this.request("DescribeTopics", req, cb)
  }

  /**
   * 本接口用于修改aws导入任务
   */
  async ModifyS3Recharge(
    req: ModifyS3RechargeRequest,
    cb?: (error: string, rep: ModifyS3RechargeResponse) => void
  ): Promise<ModifyS3RechargeResponse> {
    return this.request("ModifyS3Recharge", req, cb)
  }

  /**
   * 取消重建索引任务
   */
  async CancelRebuildIndexTask(
    req: CancelRebuildIndexTaskRequest,
    cb?: (error: string, rep: CancelRebuildIndexTaskResponse) => void
  ): Promise<CancelRebuildIndexTaskResponse> {
    return this.request("CancelRebuildIndexTask", req, cb)
  }

  /**
   * 预估重建索引任务
   */
  async EstimateRebuildIndexTask(
    req: EstimateRebuildIndexTaskRequest,
    cb?: (error: string, rep: EstimateRebuildIndexTaskResponse) => void
  ): Promise<EstimateRebuildIndexTaskResponse> {
    return this.request("EstimateRebuildIndexTask", req, cb)
  }

  /**
   * splunk投递任务预览
   */
  async DescribeSplunkPreview(
    req: DescribeSplunkPreviewRequest,
    cb?: (error: string, rep: DescribeSplunkPreviewResponse) => void
  ): Promise<DescribeSplunkPreviewResponse> {
    return this.request("DescribeSplunkPreview", req, cb)
  }

  /**
   * 内部云产品接入使用相关接口
   */
  async CreateCloudProductLogCollection(
    req: CreateCloudProductLogCollectionRequest,
    cb?: (error: string, rep: CreateCloudProductLogCollectionResponse) => void
  ): Promise<CreateCloudProductLogCollectionResponse> {
    return this.request("CreateCloudProductLogCollection", req, cb)
  }

  /**
   * 本接口用于创建cos导入任务
   */
  async CreateCosRecharge(
    req: CreateCosRechargeRequest,
    cb?: (error: string, rep: CreateCosRechargeResponse) => void
  ): Promise<CreateCosRechargeResponse> {
    return this.request("CreateCosRecharge", req, cb)
  }

  /**
   * 该接口已废弃，如需修改分区数量，请使用ModifyTopic接口。
   */
  async MergePartition(
    req: MergePartitionRequest,
    cb?: (error: string, rep: MergePartitionResponse) => void
  ): Promise<MergePartitionResponse> {
    return this.request("MergePartition", req, cb)
  }

  /**
   * 查询资源图谱失败详情
   */
  async DescribeResourceGraphIngestTaskFailureDetail(
    req: DescribeResourceGraphIngestTaskFailureDetailRequest,
    cb?: (error: string, rep: DescribeResourceGraphIngestTaskFailureDetailResponse) => void
  ): Promise<DescribeResourceGraphIngestTaskFailureDetailResponse> {
    return this.request("DescribeResourceGraphIngestTaskFailureDetail", req, cb)
  }

  /**
   * 删除主机指标采集配置
   */
  async DeleteHostMetricConfig(
    req: DeleteHostMetricConfigRequest,
    cb?: (error: string, rep: DeleteHostMetricConfigResponse) => void
  ): Promise<DeleteHostMetricConfigResponse> {
    return this.request("DeleteHostMetricConfig", req, cb)
  }

  /**
   * 本接口用于删除定时SQL分析任务
   */
  async DeleteScheduledSql(
    req: DeleteScheduledSqlRequest,
    cb?: (error: string, rep: DeleteScheduledSqlResponse) => void
  ): Promise<DeleteScheduledSqlResponse> {
    return this.request("DeleteScheduledSql", req, cb)
  }

  /**
   * 本接口仅创建下载任务。任务返回的下载地址，请用户调用[DescribeExports](https://cloud.tencent.com/document/product/614/56449)查看任务列表，其中有下载地址CosPath参数。
   */
  async CreateExport(
    req: CreateExportRequest,
    cb?: (error: string, rep: CreateExportResponse) => void
  ): Promise<CreateExportResponse> {
    return this.request("CreateExport", req, cb)
  }

  /**
   * 关闭Kafka协议消费
   */
  async CloseKafkaConsumer(
    req: CloseKafkaConsumerRequest,
    cb?: (error: string, rep: CloseKafkaConsumerResponse) => void
  ): Promise<CloseKafkaConsumerResponse> {
    return this.request("CloseKafkaConsumer", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeClusterBaseMetricConfigs(
    req: DescribeClusterBaseMetricConfigsRequest,
    cb?: (error: string, rep: DescribeClusterBaseMetricConfigsResponse) => void
  ): Promise<DescribeClusterBaseMetricConfigsResponse> {
    return this.request("DescribeClusterBaseMetricConfigs", req, cb)
  }

  /**
   * 获取消费组点位信息
   */
  async DescribeConsumerOffsets(
    req: DescribeConsumerOffsetsRequest,
    cb?: (error: string, rep: DescribeConsumerOffsetsResponse) => void
  ): Promise<DescribeConsumerOffsetsResponse> {
    return this.request("DescribeConsumerOffsets", req, cb)
  }

  /**
   * 获取网络应用详情
   */
  async DescribeNetworkApplicationDetail(
    req: DescribeNetworkApplicationDetailRequest,
    cb?: (error: string, rep: DescribeNetworkApplicationDetailResponse) => void
  ): Promise<DescribeNetworkApplicationDetailResponse> {
    return this.request("DescribeNetworkApplicationDetail", req, cb)
  }

  /**
   * 分页查询云产品接入列表，返回顶部 4 张卡片汇总 + 列表行。支持按 Status / CollectMethod / Product / Name 过滤。
   */
  async DescribeResourceGraphProductIngestTaskList(
    req: DescribeResourceGraphProductIngestTaskListRequest,
    cb?: (error: string, rep: DescribeResourceGraphProductIngestTaskListResponse) => void
  ): Promise<DescribeResourceGraphProductIngestTaskListResponse> {
    return this.request("DescribeResourceGraphProductIngestTaskList", req, cb)
  }

  /**
   * 修改指标订阅配置
   */
  async ModifyMetricSubscribe(
    req: ModifyMetricSubscribeRequest,
    cb?: (error: string, rep: ModifyMetricSubscribeResponse) => void
  ): Promise<ModifyMetricSubscribeResponse> {
    return this.request("ModifyMetricSubscribe", req, cb)
  }

  /**
   * 编辑已接入云产品的实例选择、eBPF 规则、日志主题配置。
   */
  async ModifyResourceGraphProductIngestTask(
    req: ModifyResourceGraphProductIngestTaskRequest,
    cb?: (error: string, rep: ModifyResourceGraphProductIngestTaskResponse) => void
  ): Promise<ModifyResourceGraphProductIngestTaskResponse> {
    return this.request("ModifyResourceGraphProductIngestTask", req, cb)
  }

  /**
   * 创建DLC投递任务
   */
  async CreateDlcDeliver(
    req: CreateDlcDeliverRequest,
    cb?: (error: string, rep: CreateDlcDeliverResponse) => void
  ): Promise<CreateDlcDeliverResponse> {
    return this.request("CreateDlcDeliver", req, cb)
  }

  /**
   * 本接口用于预览cos导入信息
   */
  async SearchCosRechargeInfo(
    req: SearchCosRechargeInfoRequest,
    cb?: (error: string, rep: SearchCosRechargeInfoResponse) => void
  ): Promise<SearchCosRechargeInfoResponse> {
    return this.request("SearchCosRechargeInfo", req, cb)
  }

  /**
   * 本接口用于修改索引配置，该接口除受默认接口请求频率限制外，针对单个日志主题，并发数不能超过1，即同一时间同一个日志主题只能有一个正在执行的索引配置修改操作。
   */
  async ModifyIndex(
    req: ModifyIndexRequest,
    cb?: (error: string, rep: ModifyIndexResponse) => void
  ): Promise<ModifyIndexResponse> {
    return this.request("ModifyIndex", req, cb)
  }

  /**
   * 获取查询视图列表
   */
  async DescribeSearchViews(
    req: DescribeSearchViewsRequest,
    cb?: (error: string, rep: DescribeSearchViewsResponse) => void
  ): Promise<DescribeSearchViewsResponse> {
    return this.request("DescribeSearchViews", req, cb)
  }

  /**
   * 内部云产品接入使用相关接口
   */
  async ModifyCloudProductLogCollection(
    req: ModifyCloudProductLogCollectionRequest,
    cb?: (error: string, rep: ModifyCloudProductLogCollectionResponse) => void
  ): Promise<ModifyCloudProductLogCollectionResponse> {
    return this.request("ModifyCloudProductLogCollection", req, cb)
  }

  /**
   * 该接口用于创建告警屏蔽规则。
   */
  async CreateAlarmShield(
    req: CreateAlarmShieldRequest,
    cb?: (error: string, rep: CreateAlarmShieldResponse) => void
  ): Promise<CreateAlarmShieldResponse> {
    return this.request("CreateAlarmShield", req, cb)
  }

  /**
   * 删除指标订阅配置
   */
  async DeleteMetricSubscribe(
    req: DeleteMetricSubscribeRequest,
    cb?: (error: string, rep: DeleteMetricSubscribeResponse) => void
  ): Promise<DeleteMetricSubscribeResponse> {
    return this.request("DeleteMetricSubscribe", req, cb)
  }

  /**
   * 创建工作区。
   */
  async CreateResourceGraph(
    req: CreateResourceGraphRequest,
    cb?: (error: string, rep: CreateResourceGraphResponse) => void
  ): Promise<CreateResourceGraphResponse> {
    return this.request("CreateResourceGraph", req, cb)
  }

  /**
   * 修改es导入配置
   */
  async ModifyEsRecharge(
    req: ModifyEsRechargeRequest,
    cb?: (error: string, rep: ModifyEsRechargeResponse) => void
  ): Promise<ModifyEsRechargeResponse> {
    return this.request("ModifyEsRecharge", req, cb)
  }

  /**
   * 修改CLS投递任务
   */
  async ModifyCLSDeliverTask(
    req: ModifyCLSDeliverTaskRequest,
    cb?: (error: string, rep: ModifyCLSDeliverTaskResponse) => void
  ): Promise<ModifyCLSDeliverTaskResponse> {
    return this.request("ModifyCLSDeliverTask", req, cb)
  }

  /**
   * 删除DLC投递任务
   */
  async DeleteDlcDeliver(
    req: DeleteDlcDeliverRequest,
    cb?: (error: string, rep: DeleteDlcDeliverResponse) => void
  ): Promise<DeleteDlcDeliverResponse> {
    return this.request("DeleteDlcDeliver", req, cb)
  }

  /**
   * 内部云产品接入使用相关接口
   */
  async DeleteCloudProductLogCollection(
    req: DeleteCloudProductLogCollectionRequest,
    cb?: (error: string, rep: DeleteCloudProductLogCollectionResponse) => void
  ): Promise<DeleteCloudProductLogCollectionResponse> {
    return this.request("DeleteCloudProductLogCollection", req, cb)
  }

  /**
   * 创建指标订阅配置
   */
  async DescribeMetricSubscribePreview(
    req: DescribeMetricSubscribePreviewRequest,
    cb?: (error: string, rep: DescribeMetricSubscribePreviewResponse) => void
  ): Promise<DescribeMetricSubscribePreviewResponse> {
    return this.request("DescribeMetricSubscribePreview", req, cb)
  }

  /**
   * es导入预览
   */
  async DescribeEsRechargePreview(
    req: DescribeEsRechargePreviewRequest,
    cb?: (error: string, rep: DescribeEsRechargePreviewResponse) => void
  ): Promise<DescribeEsRechargePreviewResponse> {
    return this.request("DescribeEsRechargePreview", req, cb)
  }

  /**
   * 新建投递到COS的任务，【！！！注意】使用此接口，需要检查是否配置了投递COS的角色和权限。如果没有配置，请参考文档投递权限查看和配置https://cloud.tencent.com/document/product/614/71623。
   */
  async CreateShipper(
    req: CreateShipperRequest,
    cb?: (error: string, rep: CreateShipperResponse) => void
  ): Promise<CreateShipperResponse> {
    return this.request("CreateShipper", req, cb)
  }

  /**
   * 本接口用于删除Agent应用
   */
  async DeleteAgentApplication(
    req: DeleteAgentApplicationRequest,
    cb?: (error: string, rep: DeleteAgentApplicationResponse) => void
  ): Promise<DeleteAgentApplicationResponse> {
    return this.request("DeleteAgentApplication", req, cb)
  }

  /**
   * 查询单个实体的完整详情，包含基本信息、动态属性、标签、关联主题。
   */
  async DescribeResourceGraphEntityDetail(
    req: DescribeResourceGraphEntityDetailRequest,
    cb?: (error: string, rep: DescribeResourceGraphEntityDetailResponse) => void
  ): Promise<DescribeResourceGraphEntityDetailResponse> {
    return this.request("DescribeResourceGraphEntityDetail", req, cb)
  }

  /**
   * 删除投递Ckafka任务
   */
  async DeleteConsumer(
    req: DeleteConsumerRequest,
    cb?: (error: string, rep: DeleteConsumerResponse) => void
  ): Promise<DeleteConsumerResponse> {
    return this.request("DeleteConsumer", req, cb)
  }

  /**
   * 本接口用于kafka投递数据预览
   */
  async DescribeConsumerPreview(
    req?: DescribeConsumerPreviewRequest,
    cb?: (error: string, rep: DescribeConsumerPreviewResponse) => void
  ): Promise<DescribeConsumerPreviewResponse> {
    return this.request("DescribeConsumerPreview", req, cb)
  }

  /**
   * 删除机器组
   */
  async DeleteMachineGroup(
    req: DeleteMachineGroupRequest,
    cb?: (error: string, rep: DeleteMachineGroupResponse) => void
  ): Promise<DeleteMachineGroupResponse> {
    return this.request("DeleteMachineGroup", req, cb)
  }

  /**
   * 删除es导入配置
   */
  async DeleteEsRecharge(
    req: DeleteEsRechargeRequest,
    cb?: (error: string, rep: DeleteEsRechargeResponse) => void
  ): Promise<DeleteEsRechargeResponse> {
    return this.request("DeleteEsRecharge", req, cb)
  }

  /**
   * 查询单个云产品接入的详情，包含基本信息、实例选择、eBPF 采集规则和关联的日志主题。
   */
  async DescribeResourceGraphProductIngestTaskDetail(
    req: DescribeResourceGraphProductIngestTaskDetailRequest,
    cb?: (error: string, rep: DescribeResourceGraphProductIngestTaskDetailResponse) => void
  ): Promise<DescribeResourceGraphProductIngestTaskDetailResponse> {
    return this.request("DescribeResourceGraphProductIngestTaskDetail", req, cb)
  }

  /**
   * 消费组心跳
   */
  async SendConsumerHeartbeat(
    req: SendConsumerHeartbeatRequest,
    cb?: (error: string, rep: SendConsumerHeartbeatResponse) => void
  ): Promise<SendConsumerHeartbeatResponse> {
    return this.request("SendConsumerHeartbeat", req, cb)
  }

  /**
   * 本接口用于删除cos导入任务
   */
  async DeleteCosRecharge(
    req: DeleteCosRechargeRequest,
    cb?: (error: string, rep: DeleteCosRechargeResponse) => void
  ): Promise<DeleteCosRechargeResponse> {
    return this.request("DeleteCosRecharge", req, cb)
  }

  /**
   * 获取Kafka协议消费组信息列表
   */
  async DescribeKafkaConsumerGroupList(
    req: DescribeKafkaConsumerGroupListRequest,
    cb?: (error: string, rep: DescribeKafkaConsumerGroupListResponse) => void
  ): Promise<DescribeKafkaConsumerGroupListResponse> {
    return this.request("DescribeKafkaConsumerGroupList", req, cb)
  }

  /**
   * 修改splunk投递任务相关信息
   */
  async ModifySplunkDeliver(
    req: ModifySplunkDeliverRequest,
    cb?: (error: string, rep: ModifySplunkDeliverResponse) => void
  ): Promise<ModifySplunkDeliverResponse> {
    return this.request("ModifySplunkDeliver", req, cb)
  }

  /**
   * 本接口用于获取Kafka数据订阅任务
   */
  async DescribeKafkaRecharges(
    req: DescribeKafkaRechargesRequest,
    cb?: (error: string, rep: DescribeKafkaRechargesResponse) => void
  ): Promise<DescribeKafkaRechargesResponse> {
    return this.request("DescribeKafkaRecharges", req, cb)
  }

  /**
   * 删除RemoteWrite任务
   */
  async DeleteRemoteWriteTask(
    req: DeleteRemoteWriteTaskRequest,
    cb?: (error: string, rep: DeleteRemoteWriteTaskResponse) => void
  ): Promise<DeleteRemoteWriteTaskResponse> {
    return this.request("DeleteRemoteWriteTask", req, cb)
  }

  /**
   * 本接口用于获取告警策略列表。
   */
  async DescribeAlarms(
    req: DescribeAlarmsRequest,
    cb?: (error: string, rep: DescribeAlarmsResponse) => void
  ): Promise<DescribeAlarmsResponse> {
    return this.request("DescribeAlarms", req, cb)
  }

  /**
   * 分页查询工作区列表，支持按 WorkAreaId / Name / Region 过滤。
   */
  async DescribeResourceGraphs(
    req: DescribeResourceGraphsRequest,
    cb?: (error: string, rep: DescribeResourceGraphsResponse) => void
  ): Promise<DescribeResourceGraphsResponse> {
    return this.request("DescribeResourceGraphs", req, cb)
  }

  /**
   * 本接口用于获取cos导入配置
   */
  async DescribeCosRecharges(
    req: DescribeCosRechargesRequest,
    cb?: (error: string, rep: DescribeCosRechargesResponse) => void
  ): Promise<DescribeCosRechargesResponse> {
    return this.request("DescribeCosRecharges", req, cb)
  }

  /**
   * 应用采集配置到指定机器组
   */
  async ApplyConfigToMachineGroup(
    req: ApplyConfigToMachineGroupRequest,
    cb?: (error: string, rep: ApplyConfigToMachineGroupResponse) => void
  ): Promise<ApplyConfigToMachineGroupResponse> {
    return this.request("ApplyConfigToMachineGroup", req, cb)
  }

  /**
   * 本接口用于创建仪表盘
   */
  async CreateDashboard(
    req: CreateDashboardRequest,
    cb?: (error: string, rep: CreateDashboardResponse) => void
  ): Promise<CreateDashboardResponse> {
    return this.request("CreateDashboard", req, cb)
  }

  /**
   * 该接口用于删除告警屏蔽规则。当告警屏蔽规则在生效中或者是在失效中，无法被删除
   */
  async DeleteAlarmShield(
    req: DeleteAlarmShieldRequest,
    cb?: (error: string, rep: DeleteAlarmShieldResponse) => void
  ): Promise<DeleteAlarmShieldResponse> {
    return this.request("DeleteAlarmShield", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeMetricCorrectDimension(
    req?: DescribeMetricCorrectDimensionRequest,
    cb?: (error: string, rep: DescribeMetricCorrectDimensionResponse) => void
  ): Promise<DescribeMetricCorrectDimensionResponse> {
    return this.request("DescribeMetricCorrectDimension", req, cb)
  }

  /**
   * 本接口用于构建日志数量直方图
   */
  async DescribeLogHistogram(
    req: DescribeLogHistogramRequest,
    cb?: (error: string, rep: DescribeLogHistogramResponse) => void
  ): Promise<DescribeLogHistogramResponse> {
    return this.request("DescribeLogHistogram", req, cb)
  }

  /**
   * 该接口用于修改通知渠道组
   */
  async ModifyAlarmNotice(
    req: ModifyAlarmNoticeRequest,
    cb?: (error: string, rep: ModifyAlarmNoticeResponse) => void
  ): Promise<ModifyAlarmNoticeResponse> {
    return this.request("ModifyAlarmNotice", req, cb)
  }

  /**
   * 删除查询视图
   */
  async DeleteSearchView(
    req: DeleteSearchViewRequest,
    cb?: (error: string, rep: DeleteSearchViewResponse) => void
  ): Promise<DeleteSearchViewResponse> {
    return this.request("DeleteSearchView", req, cb)
  }

  /**
   * 打开Kafka协议消费功能
   */
  async OpenKafkaConsumer(
    req: OpenKafkaConsumerRequest,
    cb?: (error: string, rep: OpenKafkaConsumerResponse) => void
  ): Promise<OpenKafkaConsumerResponse> {
    return this.request("OpenKafkaConsumer", req, cb)
  }

  /**
   * 本接口用于创建API Key
   */
  async CreateApiKey(
    req: CreateApiKeyRequest,
    cb?: (error: string, rep: CreateApiKeyResponse) => void
  ): Promise<CreateApiKeyResponse> {
    return this.request("CreateApiKey", req, cb)
  }

  /**
   * 本接口用于删除仪表盘
   */
  async DeleteDashboard(
    req: DeleteDashboardRequest,
    cb?: (error: string, rep: DeleteDashboardResponse) => void
  ): Promise<DeleteDashboardResponse> {
    return this.request("DeleteDashboard", req, cb)
  }

  /**
   * 编辑工作区基本信息。支持改名（仍需保持租户内唯一）和修改描述，主题地域 Region 不可修改。
   */
  async ModifyResourceGraph(
    req: ModifyResourceGraphRequest,
    cb?: (error: string, rep: ModifyResourceGraphResponse) => void
  ): Promise<ModifyResourceGraphResponse> {
    return this.request("ModifyResourceGraph", req, cb)
  }

  /**
   * 此接口用于修改仪表盘订阅
   */
  async ModifyDashboardSubscribe(
    req: ModifyDashboardSubscribeRequest,
    cb?: (error: string, rep: ModifyDashboardSubscribeResponse) => void
  ): Promise<ModifyDashboardSubscribeResponse> {
    return this.request("ModifyDashboardSubscribe", req, cb)
  }

  /**
   * 本接口用于修改仪表盘
   */
  async ModifyDashboard(
    req: ModifyDashboardRequest,
    cb?: (error: string, rep: ModifyDashboardResponse) => void
  ): Promise<ModifyDashboardResponse> {
    return this.request("ModifyDashboard", req, cb)
  }

  /**
   * 创建网络应用
   */
  async CreateNetworkApplication(
    req: CreateNetworkApplicationRequest,
    cb?: (error: string, rep: CreateNetworkApplicationResponse) => void
  ): Promise<CreateNetworkApplicationResponse> {
    return this.request("CreateNetworkApplication", req, cb)
  }

  /**
   * 该接口用于删除告警渠道回调配置。
   */
  async DeleteWebCallback(
    req: DeleteWebCallbackRequest,
    cb?: (error: string, rep: DeleteWebCallbackResponse) => void
  ): Promise<DeleteWebCallbackResponse> {
    return this.request("DeleteWebCallback", req, cb)
  }

  /**
   * 获取Splunk投递任务列表
   */
  async DescribeSplunkDelivers(
    req: DescribeSplunkDeliversRequest,
    cb?: (error: string, rep: DescribeSplunkDeliversResponse) => void
  ): Promise<DescribeSplunkDeliversResponse> {
    return this.request("DescribeSplunkDelivers", req, cb)
  }

  /**
   * 本接口用于预览Kafka数据订阅任务客户日志信息
   */
  async PreviewKafkaRecharge(
    req: PreviewKafkaRechargeRequest,
    cb?: (error: string, rep: PreviewKafkaRechargeResponse) => void
  ): Promise<PreviewKafkaRechargeResponse> {
    return this.request("PreviewKafkaRecharge", req, cb)
  }

  /**
   * 删除Splunk投递任务
   */
  async DeleteSplunkDeliver(
    req: DeleteSplunkDeliverRequest,
    cb?: (error: string, rep: DeleteSplunkDeliverResponse) => void
  ): Promise<DeleteSplunkDeliverResponse> {
    return this.request("DeleteSplunkDeliver", req, cb)
  }

  /**
   * 本接口用于修改特殊采集配置任务，特殊采集配置应用于自建K8S环境的采集Agent
   */
  async ModifyConfigExtra(
    req: ModifyConfigExtraRequest,
    cb?: (error: string, rep: ModifyConfigExtraResponse) => void
  ): Promise<ModifyConfigExtraResponse> {
    return this.request("ModifyConfigExtra", req, cb)
  }

  /**
   * 查询DataSight控制台实例列表
   */
  async DescribeConsoles(
    req: DescribeConsolesRequest,
    cb?: (error: string, rep: DescribeConsolesResponse) => void
  ): Promise<DescribeConsolesResponse> {
    return this.request("DescribeConsoles", req, cb)
  }

  /**
   * 此接口用于预览仪表盘订阅
   */
  async SearchDashboardSubscribe(
    req: SearchDashboardSubscribeRequest,
    cb?: (error: string, rep: SearchDashboardSubscribeResponse) => void
  ): Promise<SearchDashboardSubscribeResponse> {
    return this.request("SearchDashboardSubscribe", req, cb)
  }

  /**
   * 本接口用于创建特殊采集配置任务，特殊采集配置应用于自建K8S环境的采集Agent
   */
  async CreateConfigExtra(
    req: CreateConfigExtraRequest,
    cb?: (error: string, rep: CreateConfigExtraResponse) => void
  ): Promise<CreateConfigExtraResponse> {
    return this.request("CreateConfigExtra", req, cb)
  }

  /**
   * 创建主机指标采集配置
   */
  async CreateHostMetricConfig(
    req: CreateHostMetricConfigRequest,
    cb?: (error: string, rep: CreateHostMetricConfigResponse) => void
  ): Promise<CreateHostMetricConfigResponse> {
    return this.request("CreateHostMetricConfig", req, cb)
  }

  /**
   * 修改Kafka协议消费信息
   */
  async ModifyKafkaConsumer(
    req: ModifyKafkaConsumerRequest,
    cb?: (error: string, rep: ModifyKafkaConsumerResponse) => void
  ): Promise<ModifyKafkaConsumerResponse> {
    return this.request("ModifyKafkaConsumer", req, cb)
  }

  /**
   * 获取重建索引任务列表
   */
  async DescribeRebuildIndexTasks(
    req: DescribeRebuildIndexTasksRequest,
    cb?: (error: string, rep: DescribeRebuildIndexTasksResponse) => void
  ): Promise<DescribeRebuildIndexTasksResponse> {
    return this.request("DescribeRebuildIndexTasks", req, cb)
  }

  /**
   * 修改采集规则配置
   */
  async ModifyConfig(
    req: ModifyConfigRequest,
    cb?: (error: string, rep: ModifyConfigResponse) => void
  ): Promise<ModifyConfigResponse> {
    return this.request("ModifyConfig", req, cb)
  }

  /**
   * 本接口用于删除API Key
   */
  async DeleteApiKey(
    req: DeleteApiKeyRequest,
    cb?: (error: string, rep: DeleteApiKeyResponse) => void
  ): Promise<DeleteApiKeyResponse> {
    return this.request("DeleteApiKey", req, cb)
  }

  /**
   * 接入指定云产品。EBPF 类产品需提供 EBPFCollectRule，API 类产品仅需 Product。
   */
  async CreateResourceGraphProductIngestTask(
    req: CreateResourceGraphProductIngestTaskRequest,
    cb?: (error: string, rep: CreateResourceGraphProductIngestTaskResponse) => void
  ): Promise<CreateResourceGraphProductIngestTaskResponse> {
    return this.request("CreateResourceGraphProductIngestTask", req, cb)
  }

  /**
   * 本接口用于修改定时SQL分析任务
   */
  async ModifyScheduledSql(
    req: ModifyScheduledSqlRequest,
    cb?: (error: string, rep: ModifyScheduledSqlResponse) => void
  ): Promise<ModifyScheduledSqlResponse> {
    return this.request("ModifyScheduledSql", req, cb)
  }

  /**
   * 本接口用于删除预聚合分析任务
   */
  async DeleteRecordingRuleTask(
    req: DeleteRecordingRuleTaskRequest,
    cb?: (error: string, rep: DeleteRecordingRuleTaskResponse) => void
  ): Promise<DeleteRecordingRuleTaskResponse> {
    return this.request("DeleteRecordingRuleTask", req, cb)
  }

  /**
   * 创建机器组
   */
  async CreateMachineGroup(
    req: CreateMachineGroupRequest,
    cb?: (error: string, rep: CreateMachineGroupResponse) => void
  ): Promise<CreateMachineGroupResponse> {
    return this.request("CreateMachineGroup", req, cb)
  }

  /**
   * 用于删除机器组信息
   */
  async DeleteMachineGroupInfo(
    req: DeleteMachineGroupInfoRequest,
    cb?: (error: string, rep: DeleteMachineGroupInfoResponse) => void
  ): Promise<DeleteMachineGroupInfoResponse> {
    return this.request("DeleteMachineGroupInfo", req, cb)
  }

  /**
   * 批量查询控制台分享列表
   */
  async DescribeConsoleSharingList(
    req?: DescribeConsoleSharingListRequest,
    cb?: (error: string, rep: DescribeConsoleSharingListResponse) => void
  ): Promise<DescribeConsoleSharingListResponse> {
    return this.request("DescribeConsoleSharingList", req, cb)
  }

  /**
   * 提交消费点位
   */
  async CommitConsumerOffsets(
    req: CommitConsumerOffsetsRequest,
    cb?: (error: string, rep: CommitConsumerOffsetsResponse) => void
  ): Promise<CommitConsumerOffsetsResponse> {
    return this.request("CommitConsumerOffsets", req, cb)
  }

  /**
   * 查询资源图谱失败详情
   */
  async DescribeResourceGraphFailureDetail(
    req: DescribeResourceGraphFailureDetailRequest,
    cb?: (error: string, rep: DescribeResourceGraphFailureDetailResponse) => void
  ): Promise<DescribeResourceGraphFailureDetailResponse> {
    return this.request("DescribeResourceGraphFailureDetail", req, cb)
  }

  /**
   * 创建控制台分享
   */
  async CreateConsoleSharing(
    req: CreateConsoleSharingRequest,
    cb?: (error: string, rep: CreateConsoleSharingResponse) => void
  ): Promise<CreateConsoleSharingResponse> {
    return this.request("CreateConsoleSharing", req, cb)
  }

  /**
   * 本接口用于获取日志集信息列表。
   */
  async DescribeLogsets(
    req: DescribeLogsetsRequest,
    cb?: (error: string, rep: DescribeLogsetsResponse) => void
  ): Promise<DescribeLogsetsResponse> {
    return this.request("DescribeLogsets", req, cb)
  }

  /**
   * 此接口用于创建仪表盘订阅
   */
  async CreateDashboardSubscribe(
    req: CreateDashboardSubscribeRequest,
    cb?: (error: string, rep: CreateDashboardSubscribeResponse) => void
  ): Promise<CreateDashboardSubscribeResponse> {
    return this.request("CreateDashboardSubscribe", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeTopicBaseMetricConfigs(
    req: DescribeTopicBaseMetricConfigsRequest,
    cb?: (error: string, rep: DescribeTopicBaseMetricConfigsResponse) => void
  ): Promise<DescribeTopicBaseMetricConfigsResponse> {
    return this.request("DescribeTopicBaseMetricConfigs", req, cb)
  }

  /**
   * 该接口用于修改通知内容配置
   */
  async ModifyNoticeContent(
    req: ModifyNoticeContentRequest,
    cb?: (error: string, rep: ModifyNoticeContentResponse) => void
  ): Promise<ModifyNoticeContentResponse> {
    return this.request("ModifyNoticeContent", req, cb)
  }

  /**
   * 创建remote write投递任务
   */
  async CreateRemoteWriteTask(
    req: CreateRemoteWriteTaskRequest,
    cb?: (error: string, rep: CreateRemoteWriteTaskResponse) => void
  ): Promise<CreateRemoteWriteTaskResponse> {
    return this.request("CreateRemoteWriteTask", req, cb)
  }

  /**
   * 本接口用于获取索引配置信息
   */
  async DescribeIndex(
    req: DescribeIndexRequest,
    cb?: (error: string, rep: DescribeIndexResponse) => void
  ): Promise<DescribeIndexResponse> {
    return this.request("DescribeIndex", req, cb)
  }

  /**
   * 通过yaml文件创建指标预聚合任务
   */
  async CreateRecordingRuleYamlTask(
    req: CreateRecordingRuleYamlTaskRequest,
    cb?: (error: string, rep: CreateRecordingRuleYamlTaskResponse) => void
  ): Promise<CreateRecordingRuleYamlTaskResponse> {
    return this.request("CreateRecordingRuleYamlTask", req, cb)
  }

  /**
   * 本接口用于删除DataSight控制台
   */
  async DeleteConsole(
    req: DeleteConsoleRequest,
    cb?: (error: string, rep: DeleteConsoleResponse) => void
  ): Promise<DeleteConsoleResponse> {
    return this.request("DeleteConsole", req, cb)
  }

  /**
   * 本接口用于修改Kafka数据订阅任务
   */
  async ModifyKafkaRecharge(
    req: ModifyKafkaRechargeRequest,
    cb?: (error: string, rep: ModifyKafkaRechargeResponse) => void
  ): Promise<ModifyKafkaRechargeResponse> {
    return this.request("ModifyKafkaRecharge", req, cb)
  }

  /**
   * 获取告警渠道回调配置列表。
   */
  async DescribeWebCallbacks(
    req: DescribeWebCallbacksRequest,
    cb?: (error: string, rep: DescribeWebCallbacksResponse) => void
  ): Promise<DescribeWebCallbacksResponse> {
    return this.request("DescribeWebCallbacks", req, cb)
  }

  /**
   * 修改资源图谱实体与日志主题关系
   */
  async ModifyResourceGraphEntityTopicsRelation(
    req: ModifyResourceGraphEntityTopicsRelationRequest,
    cb?: (error: string, rep: ModifyResourceGraphEntityTopicsRelationResponse) => void
  ): Promise<ModifyResourceGraphEntityTopicsRelationResponse> {
    return this.request("ModifyResourceGraphEntityTopicsRelation", req, cb)
  }

  /**
   * 本接口用于查询API Key信息列表
   */
  async DescribeApiKeys(
    req: DescribeApiKeysRequest,
    cb?: (error: string, rep: DescribeApiKeysResponse) => void
  ): Promise<DescribeApiKeysResponse> {
    return this.request("DescribeApiKeys", req, cb)
  }

  /**
     * 该接口用于创建通知渠道组，提供两种配置模式，二选一：
1，简易模式，提供最基本的通知渠道功能。需填写如下参数：
- Type
- NoticeReceivers
- WebCallbacks

2，高级模式，在简易模式基础上，支持设定规则，为不同类型的告警分别设定通知渠道，并支持告警升级功能。需填写如下参数：
- NoticeRules
     */
  async CreateAlarmNotice(
    req: CreateAlarmNoticeRequest,
    cb?: (error: string, rep: CreateAlarmNoticeResponse) => void
  ): Promise<CreateAlarmNoticeResponse> {
    return this.request("CreateAlarmNotice", req, cb)
  }

  /**
   * 更新消费组信息
   */
  async ModifyConsumerGroup(
    req: ModifyConsumerGroupRequest,
    cb?: (error: string, rep: ModifyConsumerGroupResponse) => void
  ): Promise<ModifyConsumerGroupResponse> {
    return this.request("ModifyConsumerGroup", req, cb)
  }

  /**
   * 此接口用于删除仪表盘订阅
   */
  async DeleteDashboardSubscribe(
    req: DeleteDashboardSubscribeRequest,
    cb?: (error: string, rep: DeleteDashboardSubscribeResponse) => void
  ): Promise<DeleteDashboardSubscribeResponse> {
    return this.request("DeleteDashboardSubscribe", req, cb)
  }

  /**
   * 删除CLS投递任务
   */
  async DeleteCLSDeliverTask(
    req: DeleteCLSDeliverTaskRequest,
    cb?: (error: string, rep: DeleteCLSDeliverTaskResponse) => void
  ): Promise<DeleteCLSDeliverTaskResponse> {
    return this.request("DeleteCLSDeliverTask", req, cb)
  }

  /**
     * 创建重建索引任务
注意：
- 单个日志主题同时仅允许运行一个重建索引任务，单个日志主题最多同时拥有10个重建索引任务记录，需删除不再需要的任务记录后才能新建索引任务。
- 同一时间范围内的日志，仅允许重建一次索引，需删除之前的任务记录后才能再次重建。
- 删除重建索引任务记录将恢复重建索引前的索引数据。
- 所选时间范围对应日志写流量不能超出5TB。
- 重建索引时间范围以日志时间为准，日志上传时间与重建索引时间范围有超过1小时的偏差时（例如16:00上传了一条02:00的日志到 CLS，重建00:00～12:00的日志索引）不会被重建且后续无法进行检索。新上报一条日志到已经被重建的日志时间范围时，也不会被重建且后续无法进行检索。
     */
  async CreateRebuildIndexTask(
    req: CreateRebuildIndexTaskRequest,
    cb?: (error: string, rep: CreateRebuildIndexTaskResponse) => void
  ): Promise<CreateRebuildIndexTaskResponse> {
    return this.request("CreateRebuildIndexTask", req, cb)
  }

  /**
     * 本接口用于检索分析日志，使用该接口时请注意如下事项：
1. 该接口除受默认接口请求频率限制外，针对单个日志主题，查询并发数不能超过15。
2. API返回数据包最大49MB，建议启用 gzip 压缩（HTTP Request Header Accept-Encoding:gzip）。
     */
  async SearchLog(
    req: SearchLogRequest,
    cb?: (error: string, rep: SearchLogResponse) => void
  ): Promise<SearchLogResponse> {
    return this.request("SearchLog", req, cb)
  }

  /**
   * 本接口用于修改日志或指标主题。
   */
  async ModifyTopic(
    req: ModifyTopicRequest,
    cb?: (error: string, rep: ModifyTopicResponse) => void
  ): Promise<ModifyTopicResponse> {
    return this.request("ModifyTopic", req, cb)
  }

  /**
   * 删除指标采集配置
   */
  async DeleteMetricConfig(
    req: DeleteMetricConfigRequest,
    cb?: (error: string, rep: DeleteMetricConfigResponse) => void
  ): Promise<DeleteMetricConfigResponse> {
    return this.request("DeleteMetricConfig", req, cb)
  }

  /**
   * 创建Splunk投递任务
   */
  async CreateSplunkDeliver(
    req: CreateSplunkDeliverRequest,
    cb?: (error: string, rep: CreateSplunkDeliverResponse) => void
  ): Promise<CreateSplunkDeliverResponse> {
    return this.request("CreateSplunkDeliver", req, cb)
  }

  /**
   * 资源图谱tke集群接入状态
   */
  async DescribeResourceGraphTkeClusterStatus(
    req: DescribeResourceGraphTkeClusterStatusRequest,
    cb?: (error: string, rep: DescribeResourceGraphTkeClusterStatusResponse) => void
  ): Promise<DescribeResourceGraphTkeClusterStatusResponse> {
    return this.request("DescribeResourceGraphTkeClusterStatus", req, cb)
  }

  /**
   * 本接口用于创建数据加工任务。
   */
  async CreateDataTransform(
    req: CreateDataTransformRequest,
    cb?: (error: string, rep: CreateDataTransformResponse) => void
  ): Promise<CreateDataTransformResponse> {
    return this.request("CreateDataTransform", req, cb)
  }

  /**
   * 用于添加机器组信息
   */
  async AddMachineGroupInfo(
    req: AddMachineGroupInfoRequest,
    cb?: (error: string, rep: AddMachineGroupInfoResponse) => void
  ): Promise<AddMachineGroupInfoResponse> {
    return this.request("AddMachineGroupInfo", req, cb)
  }

  /**
   * 该接口用于删除通知内容配置
   */
  async DeleteNoticeContent(
    req: DeleteNoticeContentRequest,
    cb?: (error: string, rep: DeleteNoticeContentResponse) => void
  ): Promise<DeleteNoticeContentResponse> {
    return this.request("DeleteNoticeContent", req, cb)
  }

  /**
   * 删除控制台分享
   */
  async DeleteConsoleSharing(
    req: DeleteConsoleSharingRequest,
    cb?: (error: string, rep: DeleteConsoleSharingResponse) => void
  ): Promise<DeleteConsoleSharingResponse> {
    return this.request("DeleteConsoleSharing", req, cb)
  }

  /**
   * 本接口用于删除日志主题的索引配置，删除索引配置后将无法检索和查询采集到的日志。
   */
  async DeleteIndex(
    req: DeleteIndexRequest,
    cb?: (error: string, rep: DeleteIndexResponse) => void
  ): Promise<DeleteIndexResponse> {
    return this.request("DeleteIndex", req, cb)
  }

  /**
   * 该接口已废弃，如需获取分区数量，请使用DescribeTopics接口。
   */
  async DescribePartitions(
    req: DescribePartitionsRequest,
    cb?: (error: string, rep: DescribePartitionsResponse) => void
  ): Promise<DescribePartitionsResponse> {
    return this.request("DescribePartitions", req, cb)
  }

  /**
   * 本接口用于创建日志集，返回新创建的日志集的 ID。
   */
  async CreateLogset(
    req: CreateLogsetRequest,
    cb?: (error: string, rep: CreateLogsetResponse) => void
  ): Promise<CreateLogsetResponse> {
    return this.request("CreateLogset", req, cb)
  }

  /**
   * 本接口用于修改数据加工任务
   */
  async ModifyDataTransform(
    req: ModifyDataTransformRequest,
    cb?: (error: string, rep: ModifyDataTransformResponse) => void
  ): Promise<ModifyDataTransformResponse> {
    return this.request("ModifyDataTransform", req, cb)
  }

  /**
   * 本接口用于数据加工DSL函数的语法校验。
   */
  async CheckFunction(
    req: CheckFunctionRequest,
    cb?: (error: string, rep: CheckFunctionResponse) => void
  ): Promise<CheckFunctionResponse> {
    return this.request("CheckFunction", req, cb)
  }

  /**
   * 本接口用于编辑DataSight控制台
   */
  async ModifyConsole(
    req: ModifyConsoleRequest,
    cb?: (error: string, rep: ModifyConsoleResponse) => void
  ): Promise<ModifyConsoleResponse> {
    return this.request("ModifyConsole", req, cb)
  }

  /**
   * 本接口用于获取yaml预聚合任务列表
   */
  async DescribeRecordingRuleYamlTask(
    req: DescribeRecordingRuleYamlTaskRequest,
    cb?: (error: string, rep: DescribeRecordingRuleYamlTaskResponse) => void
  ): Promise<DescribeRecordingRuleYamlTaskResponse> {
    return this.request("DescribeRecordingRuleYamlTask", req, cb)
  }

  /**
   * 本接口用于修改投递Ckafka任务
   */
  async ModifyConsumer(
    req: ModifyConsumerRequest,
    cb?: (error: string, rep: ModifyConsumerResponse) => void
  ): Promise<ModifyConsumerResponse> {
    return this.request("ModifyConsumer", req, cb)
  }

  /**
   * 获取网络应用列表
   */
  async DescribeNetworkApplications(
    req: DescribeNetworkApplicationsRequest,
    cb?: (error: string, rep: DescribeNetworkApplicationsResponse) => void
  ): Promise<DescribeNetworkApplicationsResponse> {
    return this.request("DescribeNetworkApplications", req, cb)
  }

  /**
   * 本接口用于修改定时预聚合任务
   */
  async ModifyRecordingRuleTask(
    req: ModifyRecordingRuleTaskRequest,
    cb?: (error: string, rep: ModifyRecordingRuleTaskResponse) => void
  ): Promise<ModifyRecordingRuleTaskResponse> {
    return this.request("ModifyRecordingRuleTask", req, cb)
  }

  /**
   * 获取agent对应的采集配置
   */
  async DescribeAgentConfigs(
    req: DescribeAgentConfigsRequest,
    cb?: (error: string, rep: DescribeAgentConfigsResponse) => void
  ): Promise<DescribeAgentConfigsResponse> {
    return this.request("DescribeAgentConfigs", req, cb)
  }

  /**
   * 删除投递COS任务
   */
  async DeleteShipper(
    req: DeleteShipperRequest,
    cb?: (error: string, rep: DeleteShipperResponse) => void
  ): Promise<DeleteShipperResponse> {
    return this.request("DeleteShipper", req, cb)
  }

  /**
   * 该接口用于修改告警渠道回调配置。
   */
  async ModifyWebCallback(
    req: ModifyWebCallbackRequest,
    cb?: (error: string, rep: ModifyWebCallbackResponse) => void
  ): Promise<ModifyWebCallbackResponse> {
    return this.request("ModifyWebCallback", req, cb)
  }

  /**
   * 修改现有的投递规则，客户如果使用此接口，需要自行处理CLS对指定bucket的写权限。
   */
  async ModifyShipper(
    req: ModifyShipperRequest,
    cb?: (error: string, rep: ModifyShipperResponse) => void
  ): Promise<ModifyShipperResponse> {
    return this.request("ModifyShipper", req, cb)
  }

  /**
   * 本接口用于预览aws导入信息
   */
  async SearchS3RechargeInfo(
    req: SearchS3RechargeInfoRequest,
    cb?: (error: string, rep: SearchS3RechargeInfoResponse) => void
  ): Promise<SearchS3RechargeInfoResponse> {
    return this.request("SearchS3RechargeInfo", req, cb)
  }

  /**
   * 该接口用于创建告警渠道回调配置。
   */
  async CreateWebCallback(
    req: CreateWebCallbackRequest,
    cb?: (error: string, rep: CreateWebCallbackResponse) => void
  ): Promise<CreateWebCallbackResponse> {
    return this.request("CreateWebCallback", req, cb)
  }

  /**
   * 查询指定时间范围内指标的变化趋势
   */
  async QueryRangeMetric(
    req: QueryRangeMetricRequest,
    cb?: (error: string, rep: QueryRangeMetricResponse) => void
  ): Promise<QueryRangeMetricResponse> {
    return this.request("QueryRangeMetric", req, cb)
  }

  /**
   * 本接口用于查询API Key信息
   */
  async DescribeApiKey(
    req: DescribeApiKeyRequest,
    cb?: (error: string, rep: DescribeApiKeyResponse) => void
  ): Promise<DescribeApiKeyResponse> {
    return this.request("DescribeApiKey", req, cb)
  }

  /**
   * 获取采集规则配置所绑定的机器组
   */
  async DescribeConfigMachineGroups(
    req: DescribeConfigMachineGroupsRequest,
    cb?: (error: string, rep: DescribeConfigMachineGroupsResponse) => void
  ): Promise<DescribeConfigMachineGroupsResponse> {
    return this.request("DescribeConfigMachineGroups", req, cb)
  }

  /**
   * 本接口用于创建aws导入任务
   */
  async CreateS3Recharge(
    req: CreateS3RechargeRequest,
    cb?: (error: string, rep: CreateS3RechargeResponse) => void
  ): Promise<CreateS3RechargeResponse> {
    return this.request("CreateS3Recharge", req, cb)
  }

  /**
   * 修改日志信息
   */
  async ModifyLog(
    req: ModifyLogRequest,
    cb?: (error: string, rep: ModifyLogResponse) => void
  ): Promise<ModifyLogResponse> {
    return this.request("ModifyLog", req, cb)
  }

  /**
   * 本接口用于删除日志下载任务
   */
  async DeleteExport(
    req: DeleteExportRequest,
    cb?: (error: string, rep: DeleteExportResponse) => void
  ): Promise<DeleteExportResponse> {
    return this.request("DeleteExport", req, cb)
  }

  /**
     * 调用接口，发起一次对话请求。
本接口支持智能生成检索分析语句等日志服务AI功能。
⚠️注意：通过SSE流式调用此接口时，请务必设置请求域名（Endpoint）为 cls.ai.tencentcloudapi.com (VPC内网环境可配置 cls.ai.internal.tencentcloudapi.com）。
     */
  async ChatCompletions(
    req: ChatCompletionsRequest,
    cb?: (error: string, rep: ChatCompletionsResponse) => void
  ): Promise<ChatCompletionsResponse> {
    return this.request("ChatCompletions", req, cb)
  }

  /**
   * 该接口已废弃，如需修改分区数量，请使用ModifyTopic接口。
   */
  async SplitPartition(
    req: SplitPartitionRequest,
    cb?: (error: string, rep: SplitPartitionResponse) => void
  ): Promise<SplitPartitionResponse> {
    return this.request("SplitPartition", req, cb)
  }

  /**
   * 本接口用于获取数据加工任务列表基本信息
   */
  async DescribeDataTransformInfo(
    req: DescribeDataTransformInfoRequest,
    cb?: (error: string, rep: DescribeDataTransformInfoResponse) => void
  ): Promise<DescribeDataTransformInfoResponse> {
    return this.request("DescribeDataTransformInfo", req, cb)
  }

  /**
   * 获取机器组信息列表
   */
  async DescribeMachineGroups(
    req: DescribeMachineGroupsRequest,
    cb?: (error: string, rep: DescribeMachineGroupsResponse) => void
  ): Promise<DescribeMachineGroupsResponse> {
    return this.request("DescribeMachineGroups", req, cb)
  }

  /**
   * 本接口用于创建投递CKafka任务
   */
  async CreateConsumer(
    req: CreateConsumerRequest,
    cb?: (error: string, rep: CreateConsumerResponse) => void
  ): Promise<CreateConsumerResponse> {
    return this.request("CreateConsumer", req, cb)
  }

  /**
   * 创建指标预聚合任务
   */
  async CreateRecordingRuleTask(
    req: CreateRecordingRuleTaskRequest,
    cb?: (error: string, rep: CreateRecordingRuleTaskResponse) => void
  ): Promise<CreateRecordingRuleTaskResponse> {
    return this.request("CreateRecordingRuleTask", req, cb)
  }

  /**
   * 本接口用于获取预聚合任务列表
   */
  async DescribeRecordingRuleTask(
    req: DescribeRecordingRuleTaskRequest,
    cb?: (error: string, rep: DescribeRecordingRuleTaskResponse) => void
  ): Promise<DescribeRecordingRuleTaskResponse> {
    return this.request("DescribeRecordingRuleTask", req, cb)
  }

  /**
   * 本接口用于获取仪表盘订阅列表，支持分页
   */
  async DescribeDashboardSubscribes(
    req: DescribeDashboardSubscribesRequest,
    cb?: (error: string, rep: DescribeDashboardSubscribesResponse) => void
  ): Promise<DescribeDashboardSubscribesResponse> {
    return this.request("DescribeDashboardSubscribes", req, cb)
  }

  /**
   * 创建es导入配置
   */
  async CreateEsRecharge(
    req: CreateEsRechargeRequest,
    cb?: (error: string, rep: CreateEsRechargeResponse) => void
  ): Promise<CreateEsRechargeResponse> {
    return this.request("CreateEsRecharge", req, cb)
  }

  /**
   * 获取投递任务列表
   */
  async DescribeShipperTasks(
    req: DescribeShipperTasksRequest,
    cb?: (error: string, rep: DescribeShipperTasksResponse) => void
  ): Promise<DescribeShipperTasksResponse> {
    return this.request("DescribeShipperTasks", req, cb)
  }

  /**
   * 本接口用于删除aws导入任务
   */
  async DeleteS3Recharge(
    req: DeleteS3RechargeRequest,
    cb?: (error: string, rep: DeleteS3RechargeResponse) => void
  ): Promise<DeleteS3RechargeResponse> {
    return this.request("DeleteS3Recharge", req, cb)
  }

  /**
     * 修改机器组。
注意：修改接口直接覆盖历史数据，改为本次合法入参数据，请谨慎调用此接口。
     */
  async ModifyMachineGroup(
    req: ModifyMachineGroupRequest,
    cb?: (error: string, rep: ModifyMachineGroupResponse) => void
  ): Promise<ModifyMachineGroupResponse> {
    return this.request("ModifyMachineGroup", req, cb)
  }

  /**
   * 获取消费组列表
   */
  async DescribeConsumerGroups(
    req: DescribeConsumerGroupsRequest,
    cb?: (error: string, rep: DescribeConsumerGroupsResponse) => void
  ): Promise<DescribeConsumerGroupsResponse> {
    return this.request("DescribeConsumerGroups", req, cb)
  }

  /**
   * 本接口用于获取kafka协议消费主题信息列表
   */
  async DescribeKafkaConsumerTopics(
    req?: DescribeKafkaConsumerTopicsRequest,
    cb?: (error: string, rep: DescribeKafkaConsumerTopicsResponse) => void
  ): Promise<DescribeKafkaConsumerTopicsResponse> {
    return this.request("DescribeKafkaConsumerTopics", req, cb)
  }

  /**
   * 本接口用于删除yaml预聚合任务
   */
  async DeleteRecordingRuleYamlTask(
    req: DeleteRecordingRuleYamlTaskRequest,
    cb?: (error: string, rep: DeleteRecordingRuleYamlTaskResponse) => void
  ): Promise<DeleteRecordingRuleYamlTaskResponse> {
    return this.request("DeleteRecordingRuleYamlTask", req, cb)
  }

  /**
   * 该接口用于修改告警屏蔽规则。当告警屏蔽规则为失效中时，无法对其进行修改
   */
  async ModifyAlarmShield(
    req: ModifyAlarmShieldRequest,
    cb?: (error: string, rep: ModifyAlarmShieldResponse) => void
  ): Promise<ModifyAlarmShieldResponse> {
    return this.request("ModifyAlarmShield", req, cb)
  }

  /**
   * 本接口用于获取定时SQL分析任务列表
   */
  async DescribeScheduledSqlInfo(
    req: DescribeScheduledSqlInfoRequest,
    cb?: (error: string, rep: DescribeScheduledSqlInfoResponse) => void
  ): Promise<DescribeScheduledSqlInfoResponse> {
    return this.request("DescribeScheduledSqlInfo", req, cb)
  }

  /**
   * 删除采集规则配置
   */
  async DeleteConfig(
    req: DeleteConfigRequest,
    cb?: (error: string, rep: DeleteConfigResponse) => void
  ): Promise<DeleteConfigResponse> {
    return this.request("DeleteConfig", req, cb)
  }

  /**
   * 本接口用于获取特殊采集配置，特殊采集配置应用于自建K8S环境的采集Agent
   */
  async DescribeConfigExtras(
    req: DescribeConfigExtrasRequest,
    cb?: (error: string, rep: DescribeConfigExtrasResponse) => void
  ): Promise<DescribeConfigExtrasResponse> {
    return this.request("DescribeConfigExtras", req, cb)
  }

  /**
   * 本接口用于校验Kafka服务集群是否可以正常访问
   */
  async CheckRechargeKafkaServer(
    req: CheckRechargeKafkaServerRequest,
    cb?: (error: string, rep: CheckRechargeKafkaServerResponse) => void
  ): Promise<CheckRechargeKafkaServerResponse> {
    return this.request("CheckRechargeKafkaServer", req, cb)
  }

  /**
   * 重试初始化资源图谱工作区
   */
  async RetryResourceGraphProductIngestTask(
    req: RetryResourceGraphProductIngestTaskRequest,
    cb?: (error: string, rep: RetryResourceGraphProductIngestTaskResponse) => void
  ): Promise<RetryResourceGraphProductIngestTaskResponse> {
    return this.request("RetryResourceGraphProductIngestTask", req, cb)
  }

  /**
   * 通过yaml文件修改指标预聚合任务
   */
  async ModifyRecordingRuleYamlTask(
    req: ModifyRecordingRuleYamlTaskRequest,
    cb?: (error: string, rep: ModifyRecordingRuleYamlTaskResponse) => void
  ): Promise<ModifyRecordingRuleYamlTaskResponse> {
    return this.request("ModifyRecordingRuleYamlTask", req, cb)
  }

  /**
   * 本接口用于修改告警策略。需要至少修改一项有效内容。
   */
  async ModifyAlarm(
    req: ModifyAlarmRequest,
    cb?: (error: string, rep: ModifyAlarmResponse) => void
  ): Promise<ModifyAlarmResponse> {
    return this.request("ModifyAlarm", req, cb)
  }

  /**
   * 获取投递到COS的任务配置信息
   */
  async DescribeShippers(
    req: DescribeShippersRequest,
    cb?: (error: string, rep: DescribeShippersResponse) => void
  ): Promise<DescribeShippersResponse> {
    return this.request("DescribeShippers", req, cb)
  }

  /**
   * 修改Kafka协议消费组点位
   */
  async ModifyKafkaConsumerGroupOffset(
    req?: ModifyKafkaConsumerGroupOffsetRequest,
    cb?: (error: string, rep: ModifyKafkaConsumerGroupOffsetResponse) => void
  ): Promise<ModifyKafkaConsumerGroupOffsetResponse> {
    return this.request("ModifyKafkaConsumerGroupOffset", req, cb)
  }

  /**
   * 修改控制台分享，目前仅允许修改有效期
   */
  async ModifyConsoleSharing(
    req: ModifyConsoleSharingRequest,
    cb?: (error: string, rep: ModifyConsoleSharingResponse) => void
  ): Promise<ModifyConsoleSharingResponse> {
    return this.request("ModifyConsoleSharing", req, cb)
  }

  /**
   * 本接口用于创建Agent应用
   */
  async CreateAgentApplication(
    req: CreateAgentApplicationRequest,
    cb?: (error: string, rep: CreateAgentApplicationResponse) => void
  ): Promise<CreateAgentApplicationResponse> {
    return this.request("CreateAgentApplication", req, cb)
  }

  /**
   * 获取指标订阅配置
   */
  async DescribeMetricSubscribes(
    req: DescribeMetricSubscribesRequest,
    cb?: (error: string, rep: DescribeMetricSubscribesResponse) => void
  ): Promise<DescribeMetricSubscribesResponse> {
    return this.request("DescribeMetricSubscribes", req, cb)
  }

  /**
   * 本接口用于修改Agent应用
   */
  async ModifyAgentApplication(
    req: ModifyAgentApplicationRequest,
    cb?: (error: string, rep: ModifyAgentApplicationResponse) => void
  ): Promise<ModifyAgentApplicationResponse> {
    return this.request("ModifyAgentApplication", req, cb)
  }

  /**
   * 获取时序label values列表
   */
  async GetMetricLabelValues(
    req: GetMetricLabelValuesRequest,
    cb?: (error: string, rep: GetMetricLabelValuesResponse) => void
  ): Promise<GetMetricLabelValuesResponse> {
    return this.request("GetMetricLabelValues", req, cb)
  }

  /**
   * 本接口用于修改API Key状态
   */
  async ModifyApiKeyStatus(
    req: ModifyApiKeyStatusRequest,
    cb?: (error: string, rep: ModifyApiKeyStatusResponse) => void
  ): Promise<ModifyApiKeyStatusResponse> {
    return this.request("ModifyApiKeyStatus", req, cb)
  }

  /**
   * 获取投递规则信息列表
   */
  async DescribeConsumers(
    req: DescribeConsumersRequest,
    cb?: (error: string, rep: DescribeConsumersResponse) => void
  ): Promise<DescribeConsumersResponse> {
    return this.request("DescribeConsumers", req, cb)
  }

  /**
   * 删除网络应用
   */
  async DeleteNetworkApplication(
    req: DeleteNetworkApplicationRequest,
    cb?: (error: string, rep: DeleteNetworkApplicationResponse) => void
  ): Promise<DeleteNetworkApplicationResponse> {
    return this.request("DeleteNetworkApplication", req, cb)
  }

  /**
   * 获取Agent应用列表
   */
  async DescribeAgentApplications(
    req: DescribeAgentApplicationsRequest,
    cb?: (error: string, rep: DescribeAgentApplicationsResponse) => void
  ): Promise<DescribeAgentApplicationsResponse> {
    return this.request("DescribeAgentApplications", req, cb)
  }

  /**
   * 获取Kafka协议消费组详情
   */
  async DescribeKafkaConsumerGroupDetail(
    req: DescribeKafkaConsumerGroupDetailRequest,
    cb?: (error: string, rep: DescribeKafkaConsumerGroupDetailResponse) => void
  ): Promise<DescribeKafkaConsumerGroupDetailResponse> {
    return this.request("DescribeKafkaConsumerGroupDetail", req, cb)
  }

  /**
   * 本接口用于获取仪表盘
   */
  async DescribeDashboards(
    req: DescribeDashboardsRequest,
    cb?: (error: string, rep: DescribeDashboardsResponse) => void
  ): Promise<DescribeDashboardsResponse> {
    return this.request("DescribeDashboards", req, cb)
  }

  /**
   * 该接口用于删除通知渠道组
   */
  async DeleteAlarmNotice(
    req: DeleteAlarmNoticeRequest,
    cb?: (error: string, rep: DeleteAlarmNoticeResponse) => void
  ): Promise<DeleteAlarmNoticeResponse> {
    return this.request("DeleteAlarmNotice", req, cb)
  }

  /**
   * 本接口用于修改cos导入任务
   */
  async ModifyCosRecharge(
    req: ModifyCosRechargeRequest,
    cb?: (error: string, rep: ModifyCosRechargeResponse) => void
  ): Promise<ModifyCosRechargeResponse> {
    return this.request("ModifyCosRecharge", req, cb)
  }

  /**
   * 本接口获取RemoteWrite投递任务列表
   */
  async DescribeRemoteWriteTasks(
    req: DescribeRemoteWriteTasksRequest,
    cb?: (error: string, rep: DescribeRemoteWriteTasksResponse) => void
  ): Promise<DescribeRemoteWriteTasksResponse> {
    return this.request("DescribeRemoteWriteTasks", req, cb)
  }

  /**
     * ## 提示
为了保障您日志数据的可靠性以及更高效地使用日志服务，建议您使用CLS优化后的接口[上传结构化日志](https://cloud.tencent.com/document/product/614/16873)。

同时我们给此接口专门优化定制了多个语言版本的SDK供您选择，SDK提供统一的异步发送、资源控制、自动重试、优雅关闭、感知上报等功能，使上报日志功能更完善，详情请参考[SDK采集](https://cloud.tencent.com/document/product/614/67157)。

同时云API上传日志接口也支持同步上传日志数据，如果您选择继续使用此接口请参考下文。

## 功能描述

本接口用于将日志写入到指定的日志主题。

#### 输入参数(pb二进制流，位于body中)

| 字段名       | 类型    | 位置 | 必须 | 含义                                                         |
| ------------ | ------- | ---- | ---- | ------------------------------------------------------------ |
| logGroupList | message | pb   | 是   | logGroup 列表，封装好的日志组列表内容，建议 logGroup 数量不要超过5个 |

LogGroup 说明：

| 字段名      | 是否必选 | 含义                                                         |
| ----------- | -------- | ------------------------------------------------------------ |
| logs        | 是       | 日志数组，表示有多个 Log 组成的集合，一个 Log 表示一条日志，一个 LogGroup 中 Log 个数不能超过10000 |
| contextFlow | 否       | LogGroup 的唯一ID，需要使用上下文功能时传入。格式："{上下文ID}-{LogGroupID}"。<br>上下文ID：唯一标识一个上下文（连续滚动的一系列日志文件，或者是需要保序的一系列日志），16进制64位整型字符串。<br>LogGroupID：连续递增的一串整型，16进制64位整型字符串。样例："102700A66102516A-59F59"。                        |
| filename    | 否       | 日志文件名                                                   |
| source      | 否       | 日志来源，一般使用机器 IP 作为标识                           |
| logTags     | 否       | 日志的标签列表                                               |

Log 说明：

| 字段名   | 是否必选 | 含义                                                         |
| -------- | -------- | ------------------------------------------------------------ |
| time     | 是       | 日志时间（Unix 格式时间戳），支持秒、毫秒、微秒，建议采用毫秒      |
| contents | 否       | key-value 格式的日志内容，表示一条日志里的多个 key-value 组合 |

Content 说明：

| 字段名 | 是否必选 | 含义                                                         |
| ------ | -------- | ------------------------------------------------------------ |
| key    | 是       | 单条日志里某个字段组的 key 值，不能以`_`开头                 |
| value  | 是       | 单条日志某个字段组的 value 值，单条日志 value 不能超过1MB，LogGroup 中所有 value 总和不能超过5MB |

LogTag 说明：

| 字段名 | 是否必选 | 含义                             |
| ------ | -------- | -------------------------------- |
| key    | 是       | 自定义的标签 key                 |
| value  | 是       | 自定义的标签 key 对应的 value 值 |

## PB 编译示例

本示例将说明如何使用官方 protoc 编译工具将 PB 描述文件 编译生成为 C++ 语言可调用的上传日志接口。

> ?目前 protoc 官方支持 Java、C++、Python 等语言的编译，详情请参见 [protoc](https://github.com/protocolbuffers/protobuf)。

#### 1. 安装 Protocol Buffer

下载 [Protocol Buffer](https://main.qcloudimg.com/raw/d7810aaf8b3073fbbc9d4049c21532aa/protobuf-2.6.1.tar.gz) ，解压并安装。示例版本为 protobuf 2.6.1，环境为 Centos 7.3 系统。 解压`protobuf-2.6.1.tar.gz`压缩包至`/usr/local`目录并进入该目录，执行命令如下：

```
tar -zxvf protobuf-2.6.1.tar.gz -C /usr/local/ && cd /usr/local/protobuf-2.6.1
```

开始编译和安装，配置环境变量，执行命令如下：

```
[root@VM_0_8_centos protobuf-2.6.1]# ./configure 
[root@VM_0_8_centos protobuf-2.6.1]# make && make install
[root@VM_0_8_centos protobuf-2.6.1]# export PATH=$PATH:/usr/local/protobuf-2.6.1/bin
```

编译成功后，您可以使用以下命令查看版本：

```
[root@VM_0_8_centos protobuf-2.6.1]# protoc --version
liprotoc 2.6.1
```

#### 2. 创建 PB 描述文件

PB 描述文件是通信双方约定的数据交换格式，上传日志时须将规定的协议格式编译成对应语言版本的调用接口，然后添加到工程代码里，详情请参见 [protoc](https://github.com/protocolbuffers/protobuf) 。

以日志服务所规定的 PB 数据格式内容为准， 在本地创建 PB 消息描述文件 cls.proto。

> !PB 描述文件内容不可更改，且文件名须以`.proto`结尾。

cls.proto 内容（PB 描述文件）如下：

```
package cls;

message Log
{
    message Content
    {
        required string key   = 1; // 每组字段的 key
        required string value = 2; // 每组字段的 value
    }
    required int64   time     = 1; // 时间戳，UNIX时间格式
    repeated Content contents = 2; // 一条日志里的多个kv组合
}

message LogTag
{
    required string key       = 1;
    required string value     = 2;
}

message LogGroup
{
    repeated Log    logs        = 1; // 多条日志合成的日志数组
    optional string contextFlow = 2; // 目前暂无效用
    optional string filename    = 3; // 日志文件名
    optional string source      = 4; // 日志来源，一般使用机器IP
    repeated LogTag logTags     = 5;
}

message LogGroupList
{
    repeated LogGroup logGroupList = 1; // 日志组列表
}
```

#### 3. 编译生成

此例中，使用 proto 编译器生成 C++ 语言的文件，在 cls.proto 文件的同一目录下，执行如下编译命令：

```
protoc --cpp_out=./ ./cls.proto 
```

> ?`--cpp_out=./`表示编译成 cpp 格式并输出当前目录下，`./cls.proto`表示位于当前目录下的 cls.proto 描述文件。

编译成功后，会输出对应语言的代码文件。此例会生成 cls.pb.h 头文件和 [cls.pb.cc](http://cls.pb.cc) 代码实现文件，如下所示：

```
[root@VM_0_8_centos protobuf-2.6.1]# protoc --cpp_out=./ ./cls.proto
[root@VM_0_8_centos protobuf-2.6.1]# ls
cls.pb.cc cls.pb.h cls.proto
```

#### 4. 调用

将生成的 cls.pb.h 头文件引入代码中，调用接口进行数据格式封装。
     */
  async UploadLog(
    req: UploadLogRequest,
    cb?: (error: string, rep: UploadLogResponse) => void
  ): Promise<UploadLogResponse> {
    return this.request("UploadLog", req, cb)
  }

  /**
   * 本接口用于删除日志或指标主题。
   */
  async DeleteTopic(
    req: DeleteTopicRequest,
    cb?: (error: string, rep: DeleteTopicResponse) => void
  ): Promise<DeleteTopicResponse> {
    return this.request("DeleteTopic", req, cb)
  }

  /**
   * 本接口用于修改日志集信息
   */
  async ModifyLogset(
    req: ModifyLogsetRequest,
    cb?: (error: string, rep: ModifyLogsetResponse) => void
  ): Promise<ModifyLogsetResponse> {
    return this.request("ModifyLogset", req, cb)
  }

  /**
   * 该接口用于创建通知内容。
   */
  async CreateNoticeContent(
    req: CreateNoticeContentRequest,
    cb?: (error: string, rep: CreateNoticeContentResponse) => void
  ): Promise<CreateNoticeContentResponse> {
    return this.request("CreateNoticeContent", req, cb)
  }

  /**
   * 获取机器组绑定的采集规则配置
   */
  async DescribeMachineGroupConfigs(
    req: DescribeMachineGroupConfigsRequest,
    cb?: (error: string, rep: DescribeMachineGroupConfigsResponse) => void
  ): Promise<DescribeMachineGroupConfigsResponse> {
    return this.request("DescribeMachineGroupConfigs", req, cb)
  }

  /**
   * 以指定实体为中心，按 Direction（上/下游/全部）+ Hop（跳数）查询依赖拓扑，同时返回拓扑图（节点+边）、4 张卡片汇总、列表区数据、产品 tag 汇总。
   */
  async DescribeResourceGraphEntityDependency(
    req: DescribeResourceGraphEntityDependencyRequest,
    cb?: (error: string, rep: DescribeResourceGraphEntityDependencyResponse) => void
  ): Promise<DescribeResourceGraphEntityDependencyResponse> {
    return this.request("DescribeResourceGraphEntityDependency", req, cb)
  }

  /**
   * 本接口用于创建DataSight控制台
   */
  async CreateConsole(
    req: CreateConsoleRequest,
    cb?: (error: string, rep: CreateConsoleResponse) => void
  ): Promise<CreateConsoleResponse> {
    return this.request("CreateConsole", req, cb)
  }

  /**
   * 本接口用于删除告警策略。
   */
  async DeleteAlarm(
    req: DeleteAlarmRequest,
    cb?: (error: string, rep: DeleteAlarmResponse) => void
  ): Promise<DeleteAlarmResponse> {
    return this.request("DeleteAlarm", req, cb)
  }

  /**
   * 修改查询视图
   */
  async ModifySearchView(
    req: ModifySearchViewRequest,
    cb?: (error: string, rep: ModifySearchViewResponse) => void
  ): Promise<ModifySearchViewResponse> {
    return this.request("ModifySearchView", req, cb)
  }

  /**
     * 本接口用于搜索日志上下文附近的内容，部分日志采集方式不支持本接口，详情参考[上下文检索](https://cloud.tencent.com/document/product/614/53248)。
**注意事项**：
1. API返回数据包最大49MB，返回数据量大时，建议启用 gzip 压缩（HTTP Request Header Accept-Encoding:gzip）。
2. 本接口存在频率限制，不适合批量读取海量日志，如需下载或实时读取日志，建议使用[日志下载](https://cloud.tencent.com/document/product/614/52901)或[投递与消费](https://cloud.tencent.com/document/product/614/37908)功能。
     */
  async DescribeLogContext(
    req: DescribeLogContextRequest,
    cb?: (error: string, rep: DescribeLogContextResponse) => void
  ): Promise<DescribeLogContextResponse> {
    return this.request("DescribeLogContext", req, cb)
  }

  /**
   * 本接口用于获取投递配置
   */
  async DescribeConsumer(
    req: DescribeConsumerRequest,
    cb?: (error: string, rep: DescribeConsumerResponse) => void
  ): Promise<DescribeConsumerResponse> {
    return this.request("DescribeConsumer", req, cb)
  }

  /**
   * 创建指标采集配置
   */
  async CreateMetricConfig(
    req: CreateMetricConfigRequest,
    cb?: (error: string, rep: CreateMetricConfigResponse) => void
  ): Promise<CreateMetricConfigResponse> {
    return this.request("CreateMetricConfig", req, cb)
  }

  /**
   * 获取告警屏蔽配置规则
   */
  async DescribeAlarmShields(
    req: DescribeAlarmShieldsRequest,
    cb?: (error: string, rep: DescribeAlarmShieldsResponse) => void
  ): Promise<DescribeAlarmShieldsResponse> {
    return this.request("DescribeAlarmShields", req, cb)
  }

  /**
   * 获取通知内容列表
   */
  async DescribeNoticeContents(
    req: DescribeNoticeContentsRequest,
    cb?: (error: string, rep: DescribeNoticeContentsResponse) => void
  ): Promise<DescribeNoticeContentsResponse> {
    return this.request("DescribeNoticeContents", req, cb)
  }

  /**
   * 获取CLS投递任务列表
   */
  async DescribeCLSDeliverTasks(
    req: DescribeCLSDeliverTasksRequest,
    cb?: (error: string, rep: DescribeCLSDeliverTasksResponse) => void
  ): Promise<DescribeCLSDeliverTasksResponse> {
    return this.request("DescribeCLSDeliverTasks", req, cb)
  }

  /**
   * 创建指标采集配置
   */
  async ModifyMetricConfig(
    req: ModifyMetricConfigRequest,
    cb?: (error: string, rep: ModifyMetricConfigResponse) => void
  ): Promise<ModifyMetricConfigResponse> {
    return this.request("ModifyMetricConfig", req, cb)
  }

  /**
   * 获取指定机器组下的机器状态
   */
  async DescribeMachines(
    req: DescribeMachinesRequest,
    cb?: (error: string, rep: DescribeMachinesResponse) => void
  ): Promise<DescribeMachinesResponse> {
    return this.request("DescribeMachines", req, cb)
  }

  /**
   * 重试失败的投递任务
   */
  async RetryShipperTask(
    req: RetryShipperTaskRequest,
    cb?: (error: string, rep: RetryShipperTaskResponse) => void
  ): Promise<RetryShipperTaskResponse> {
    return this.request("RetryShipperTask", req, cb)
  }

  /**
   * 获取Kafka协议消费信息
   */
  async DescribeKafkaConsumer(
    req: DescribeKafkaConsumerRequest,
    cb?: (error: string, rep: DescribeKafkaConsumerResponse) => void
  ): Promise<DescribeKafkaConsumerResponse> {
    return this.request("DescribeKafkaConsumer", req, cb)
  }

  /**
   * 本接口用于创建告警策略。
   */
  async CreateAlarm(
    req: CreateAlarmRequest,
    cb?: (error: string, rep: CreateAlarmResponse) => void
  ): Promise<CreateAlarmResponse> {
    return this.request("CreateAlarm", req, cb)
  }

  /**
   * 本接口用于创建定时SQL分析任务
   */
  async CreateScheduledSql(
    req: CreateScheduledSqlRequest,
    cb?: (error: string, rep: CreateScheduledSqlResponse) => void
  ): Promise<CreateScheduledSqlResponse> {
    return this.request("CreateScheduledSql", req, cb)
  }

  /**
   * 修改RemoteWrite任务
   */
  async ModifyRemoteWriteTask(
    req: ModifyRemoteWriteTaskRequest,
    cb?: (error: string, rep: ModifyRemoteWriteTaskResponse) => void
  ): Promise<ModifyRemoteWriteTaskResponse> {
    return this.request("ModifyRemoteWriteTask", req, cb)
  }

  /**
   * 新建CLS投递任务
   */
  async CreateCLSDeliverTask(
    req: CreateCLSDeliverTaskRequest,
    cb?: (error: string, rep: CreateCLSDeliverTaskResponse) => void
  ): Promise<CreateCLSDeliverTaskResponse> {
    return this.request("CreateCLSDeliverTask", req, cb)
  }
}
