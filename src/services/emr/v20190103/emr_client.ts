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
  AddNodeResourceConfigRequest,
  SchedulerTaskInfo,
  TerminateTasksRequest,
  DescribeEMREventListResponse,
  DescribeAirflowDagSourceResponse,
  DiskSpecInfo,
  Step,
  NodeSpecFamily,
  KeyValue,
  DescribeEmrApplicationStaticsRequest,
  DescribeTrinoQueryInfoResponse,
  SparkQuery,
  DynamicPodSpec,
  CustomImage,
  DescribeDynamicInstanceDetailResponse,
  GpuImageDriverSpec,
  ResetYarnConfigRequest,
  ComputeResourceAdvanceParams,
  ServiceDeployInfo,
  DescribeServiceNodeInfosResponse,
  AttachDisksRequest,
  Tag,
  ClusterIDToFlowID,
  AddUsersForUserManagerResponse,
  DeleteNodeResourceConfigRequest,
  DiffHeader,
  TerminateTasksResponse,
  DescribeSparkQueriesResponse,
  JobResult,
  InstallSoftwareRequest,
  CFSVolume,
  ServiceCredential,
  DescribeInspectionTaskResultRequest,
  InquiryPriceCreateInstanceResponse,
  PreScaleInScriptConfig,
  DescribeHDFSStorageInfoRequest,
  ExternalKdcInfo,
  LoadAutoScaleStrategy,
  DescribeMetaDBInfoResponse,
  WebUIInfo,
  PrePaySetting,
  DescribeGlobalConfigResponse,
  PodParameter,
  AllNodeResourceSpec,
  Taint,
  StrategyConfig,
  RenewInstancesInfo,
  ModifyResourceRequest,
  ImagePullSecret,
  DescribeBootScriptResponse,
  PodVolume,
  MultiDisk,
  DescribeHBaseTableRequestMetricRequest,
  NodeSpecDisk,
  ModifyInspectionSettingsResponse,
  ScaleOutClusterRequest,
  ServiceDeploy,
  DescribeHiveQueriesRequest,
  ResultItem,
  CreateClusterResponse,
  DescribeCvmQuotaResponse,
  DAGInfo,
  AddMetricScaleStrategyResponse,
  DescribeNodeResourceConfigFastRequest,
  NodeResource,
  InsightResult,
  SyncPodStateRequest,
  DescribeSLInstanceListResponse,
  ModifyDynamicInstanceResponse,
  DescribeServiceConfGroupInfosRequest,
  InquiryPriceUpdateInstanceRequest,
  DescribeDynamicInstanceDetailRequest,
  AttachDisksResponse,
  WeekRepeatStrategy,
  CLBSetting,
  DescribeSparkQueriesRequest,
  Period,
  DescribeInstancesResponse,
  DescribeUsersForUserManagerResponse,
  DescribeResourceScheduleDiffDetailRequest,
  CdbInfo,
  PriceDetail,
  InquirePriceRenewEmrResponse,
  DescribeSLInstanceRequest,
  ModifyAutoRenewFlagRequest,
  AddNodeResourceConfigResponse,
  ModifyResourceScheduleConfigRequest,
  UserInfoForUserManager,
  LabelSelector,
  DeleteAutoScaleStrategyResponse,
  EnableSparkAppMonitorInfo,
  RestartPolicy,
  ClusterExternalServiceInfo,
  SoftDependInfo,
  SearchItem,
  ModifyResourceTags,
  NodeSelector,
  CustomMetaDBInfo,
  DescribeStarRocksQueryInfoResponse,
  StageInfoDetail,
  ModifyResourceSchedulerResponse,
  SceneSoftwareConfig,
  ShortNodeInfo,
  ExternalHdfsNameNode,
  DescribeAutoScaleRecordsRequest,
  JobFlowResource,
  DescribeHBaseTableRequestMetricResponse,
  DescribeJobFlowResponse,
  ExistingPVCVolume,
  Toleration,
  DescribeEmrOverviewMetricsRequest,
  ClusterSetting,
  ModifyResourceResponse,
  PodSpecInfo,
  TCQASoftware,
  ModifyUserGroupResponse,
  DescribeHDFSStorageInfoResponse,
  ModifyPodNumResponse,
  ModifyGlobalConfigResponse,
  CreateGroupsSTDResponse,
  HostVolumeContext,
  HiveQuery,
  FairGlobalConfig,
  PodNewSpec,
  EmrProductConfigDetail,
  RenewPriceDetail,
  VolumeMount,
  ZoneSetting,
  TrinoQueryInfo,
  Dps,
  OverviewRow,
  ModifySLInstanceBasicRequest,
  DefaultSetting,
  COSSettings,
  CreateCloudInstanceResponse,
  PersistentVolume,
  KyuubiQueryInfo,
  ModifyAutoScaleStrategyRequest,
  ConfSubContext,
  DescribeGroupsSTDRequest,
  QuotaEntity,
  DescribeKyuubiQueryInfoResponse,
  DiffDetail,
  Disk,
  TimeAutoScaleStrategy,
  AirflowDagSourceInput,
  EmrProductConfigOutter,
  HostPathVolumeSource,
  OperationLog,
  DescribeServiceConfGroupInfosResponse,
  PodSpec,
  DescribeInstanceOplogRequest,
  InspectionTaskSettings,
  GroupInfo,
  ModifyYarnDeployRequest,
  DescribeClusterFlowStatusDetailRequest,
  SubnetInfo,
  DescribeDAGInfoResponse,
  RunJobFlowResponse,
  DescribeHiveQueriesResponse,
  ExternalZkInfo,
  CreateDynamicInstanceRequest,
  DescribeInstanceRenewNodesResponse,
  DiskHealthIssue,
  StringMap,
  CreateClusterRequest,
  CreateSLInstanceResponse,
  ImageInfo,
  SLInstance,
  DescribeClusterNodesResponse,
  DescribeYarnApplicationsRequest,
  DiskGroup,
  ModifyBootScriptResponse,
  DeleteUserManagerUserListRequest,
  DescribeResourceScheduleResponse,
  ModifyServiceParamsByExportConfsRequest,
  EMREventListItem,
  LabelSelectorRequirement,
  DescribeKyuubiQueryInfoRequest,
  GooseFSVolume,
  DescribeNodeResourceConfigFastResponse,
  DescribeInsightListResponse,
  DescribeAutoScaleRecordsResponse,
  AddShellScriptTaskResponse,
  TkeLabel,
  GroupGlobalConfs,
  DescribeInspectionTaskResultResponse,
  DescribeCvmQuotaRequest,
  ComponentBasicRestartInfo,
  CreateInstanceRequest,
  DiffDetailItem,
  AutoScaleGroupAdvanceAttrs,
  ScriptBootstrapActionConfig,
  InstallSoftwareResponse,
  NodeSelectorTerm,
  ModifyUsersOfGroupSTDRequest,
  ItemSeq,
  OutterResource,
  PreferredSchedulingTerm,
  DeleteAutoScaleStrategyRequest,
  DescribeInstancesListResponse,
  ModifyResourcePoolsResponse,
  DescribeInstanceRenewNodesRequest,
  DescribeYarnApplicationsResponse,
  YarnApplication,
  ExportConfMeta,
  NameValue,
  CFSVolumeInfo,
  ZoneResourceConfiguration,
  NotRepeatStrategy,
  ConfigurationItem,
  InquiryPriceCreateInstanceRequest,
  DescribeEmrOverviewMetricsResponse,
  CBSVolume,
  TagInfo,
  DescribeBootScriptRsp,
  ModifySLInstanceResponse,
  ModifyGlobalConfigRequest,
  DescribeHBaseTableStoreSizeMetricResponse,
  HBaseMetricData,
  LoadMetricsCondition,
  DescribeImpalaQueriesResponse,
  SetNodeResourceConfigDefaultResponse,
  TableSchemaItem,
  DescribeDynamicInstanceListRequest,
  ModifyInstanceBasicResponse,
  Filter,
  ArchitectureInfo,
  DescribeTrinoQueryInfoRequest,
  ModifyResourcePoolsRequest,
  TerminateInstanceResponse,
  DescribeResourceConfig,
  DescribeSparkApplicationsResponse,
  TopologySpreadConstraint,
  ScaleOutInstanceResponse,
  ModifyUserManagerPwdResponse,
  ImpalaQuery,
  TerminateDynamicInstancesRequest,
  CreateInstanceResponse,
  DescribeServiceNodeInfosRequest,
  DescribeHBaseTableStoreSizeMetricRequest,
  DayRepeatStrategy,
  PriceResult,
  TerminateDynamicInstancesResponse,
  UserManagerFilter,
  MetaDbInfo,
  JobFlowResourceSpec,
  ExportConfContext,
  DescribeInstanceOplogResponse,
  ZoneDetailPriceResult,
  DescribeAutoScaleGroupGlobalConfRequest,
  PreExecuteFileSetting,
  ModifyResourceScheduleConfigResponse,
  NodeDetailPriceResult,
  DescribeEMREventListRequest,
  DescribeDynamicInstanceListResponse,
  EmrListInstance,
  DescribeResourceScheduleDiffDetailResponse,
  DescribeYarnQueueResponse,
  DescribeClusterFlowStatusDetailResponse,
  ConvertPreToPostClusterRequest,
  DescribeNodeDataDisksRequest,
  StopParams,
  DependService,
  DescribeJobFlowRequest,
  CloudResource,
  StarRocksQueryInfo,
  ModifyBootScriptRequest,
  FlowParamsDesc,
  ModifyYarnDeployResponse,
  Cycle,
  DescribeMetaDBInfoRequest,
  UserManagerUserBriefInfo,
  Placement,
  McpPasswordInfo,
  ComponentDeployInfo,
  DescribeUsersForUserManagerRequest,
  ConfigSetInfo,
  DescribeNodeSpecRequest,
  DescribeYarnScheduleHistoryRequest,
  StartStopServiceOrMonitorResponse,
  DescribeYarnQueueRequest,
  DynamicInstanceGroup,
  ModifyAutoRenewFlagResponse,
  DescribeYarnScheduleHistoryResponse,
  DescribeInsightListRequest,
  MultiZoneSetting,
  PersistentVolumeContext,
  ScaleOutNodeConfig,
  ModifyResourcesTagsRequest,
  TaskSettings,
  MetricTags,
  TerminateClusterNodesResponse,
  CustomServiceDefine,
  DescribeSLInstanceListRequest,
  DeleteGroupsSTDResponse,
  UserAndGroup,
  DescribeImpalaQueriesRequest,
  ModifyPodNumRequest,
  ModifyUserGroupRequest,
  CapacityGlobalConfig,
  DescribeInstancesRequest,
  DeployYarnConfRequest,
  DescribeGroupsSTDResponse,
  DescribeNodeDataDisksResponse,
  DescribeInstancesListRequest,
  RepeatStrategy,
  OpScope,
  ImageInfoV2,
  VPCSettings,
  ModifyInstanceBasicRequest,
  AddUsersForUserManagerRequest,
  StorageSummaryDistribution,
  ApplicationStatics,
  TerminateInstanceRequest,
  PodAffinitySpec,
  ServiceProcessFunctionInfo,
  PreExecuteFileSettings,
  StorageVolumeDetail,
  TerminateSLInstanceRequest,
  DescribeNodeSpecResponse,
  DescribeStarRocksQueryInfoRequest,
  Resource,
  ResizeDataDisksResponse,
  RayCluster,
  Item,
  ModifySLInstanceBasicResponse,
  AirflowCfsSource,
  ConfigModifyInfoV2,
  DynamicInstanceForm,
  Order,
  GroupInfos,
  VirtualPrivateCloud,
  ResizeDataDisksRequest,
  ModifyAirflowDagSourceRequest,
  ScaleOutClusterResponse,
  CFSTurboVolume,
  CreateSLInstanceRequest,
  AutoScaleResourceConf,
  DescribeGlobalConfigRequest,
  ScaleOutInstanceRequest,
  MonthRepeatStrategy,
  RedisInstance,
  PodSaleSpec,
  DescribeHBaseTableOverviewRequest,
  CreateGroupsSTDRequest,
  DescribeSparkApplicationsRequest,
  SyncPodStateResponse,
  DescribeNodeSpec,
  DescribeExportConfsRequest,
  ModifyDynamicInstanceRequest,
  DiskSpec,
  SLInstanceInfo,
  ModifyUserManagerPwdRequest,
  ClusterInstancesInfo,
  RunJobFlowRequest,
  DescribeHBaseTableOverviewResponse,
  NodeSpecInstanceType,
  NodeResourceSpec,
  TopologyInfo,
  HealthStatus,
  Arg,
  ServiceNodeDetailInfo,
  SchedulerTaskDetail,
  AddMetricScaleStrategyRequest,
  PodAffinityTerm,
  ModifyUsersOfGroupSTDResponse,
  ResetYarnConfigResponse,
  FlowParam,
  PartDetailPriceItem,
  InquiryPriceRenewInstanceResponse,
  StartStopServiceOrMonitorRequest,
  OverviewMetricData,
  AutoScaleRecord,
  Configuration,
  DescribeResourceScheduleRequest,
  COSVolume,
  DeleteNodeResourceConfigResponse,
  ConvertPreToPostClusterResponse,
  PodNewParameter,
  AddShellScriptTaskRequest,
  ModifyResourcesTagsResponse,
  ScaleOutServiceConfGroupsInfo,
  SetNodeResourceConfigDefaultRequest,
  DescribeDAGInfoRequest,
  DescribeAutoScaleGroupGlobalConfResponse,
  InquiryPriceUpdateInstanceResponse,
  NewResourceSpec,
  ModifyYarnQueueV2Response,
  AirflowGitSource,
  ModifyInspectionSettingsRequest,
  ExternalHdfsInfo,
  NodeRenewPriceDetail,
  TriggerCondition,
  ExternalAccess,
  ModifyResourceSchedulerRequest,
  LoginSettings,
  PriceResource,
  ModifySLInstanceRequest,
  ContainerExtraConf,
  CreateCloudInstanceRequest,
  ResourceDetail,
  BootstrapAction,
  ModifyYarnQueueV2Request,
  DescribeBootScriptRequest,
  DescribeClusterNodesRequest,
  ModifyDynamicInstanceForm,
  Execution,
  UpdateInstanceSettings,
  DescribeSLInstanceResponse,
  ClusterRelationMeta,
  VolumeSetting,
  TerminateSLInstanceResponse,
  DescribeAirflowDagSourceRequest,
  OtherAccountInfo,
  DescribeAutoScaleStrategiesRequest,
  ModifyAirflowDagSourceResponse,
  NodeSpecDiskV2,
  DeployYarnConfResponse,
  DeleteUserManagerUserListResponse,
  FlowExtraDetail,
  InquiryPriceRenewInstanceRequest,
  DynamicInstanceGroupSpec,
  NodeMark,
  MultiDiskMC,
  CustomMetaInfo,
  DeleteGroupsSTDRequest,
  CBSInstance,
  PodState,
  DescribeAutoScaleStrategiesResponse,
  AirflowGitCredentialInput,
  ExternalService,
  CreateDynamicInstanceResponse,
  ModifyAutoScaleStrategyResponse,
  InquiryPriceScaleOutInstanceRequest,
  LoadMetricsConditions,
  DescribeEmrApplicationStaticsResponse,
  InquirePriceRenewEmrRequest,
  NodeSpecType,
  SparkApplicationsList,
  InquiryPriceScaleOutInstanceResponse,
  NodeSelectorRequirement,
  DescribeExportConfsResponse,
  EmrPrice,
  NodeHardwareInfo,
  ServiceBasicRestartInfo,
  TerminateClusterNodesRequest,
  Filters,
  ModifyServiceParamsByExportConfsResponse,
  InstanceChargePrepaid,
  NodeAffinity,
  WeightedPodAffinityTerm,
} from "./emr_models"

/**
 * emr client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("emr.tencentcloudapi.com", "2019-01-03", clientConfig)
  }

  /**
   * 修改用户密码（用户管理）
   */
  async ModifyUserManagerPwd(
    req: ModifyUserManagerPwdRequest,
    cb?: (error: string, rep: ModifyUserManagerPwdResponse) => void
  ): Promise<ModifyUserManagerPwdResponse> {
    return this.request("ModifyUserManagerPwd", req, cb)
  }

  /**
   * 创建EMR集群实例
   */
  async CreateCluster(
    req: CreateClusterRequest,
    cb?: (error: string, rep: CreateClusterResponse) => void
  ): Promise<CreateClusterResponse> {
    return this.request("CreateCluster", req, cb)
  }

  /**
   * 修改资源调度中队列信息
   */
  async ModifyYarnQueueV2(
    req: ModifyYarnQueueV2Request,
    cb?: (error: string, rep: ModifyYarnQueueV2Response) => void
  ): Promise<ModifyYarnQueueV2Response> {
    return this.request("ModifyYarnQueueV2", req, cb)
  }

  /**
   * yarn资源调度-部署生效
   */
  async DeployYarnConf(
    req: DeployYarnConfRequest,
    cb?: (error: string, rep: DeployYarnConfResponse) => void
  ): Promise<DeployYarnConfResponse> {
    return this.request("DeployYarnConf", req, cb)
  }

  /**
   * 获取账户的CVM配额
   */
  async DescribeCvmQuota(
    req: DescribeCvmQuotaRequest,
    cb?: (error: string, rep: DescribeCvmQuotaResponse) => void
  ): Promise<DescribeCvmQuotaResponse> {
    return this.request("DescribeCvmQuota", req, cb)
  }

  /**
   * 销毁EMR实例。此接口仅支持弹性MapReduce正式计费版本。
   */
  async TerminateInstance(
    req: TerminateInstanceRequest,
    cb?: (error: string, rep: TerminateInstanceResponse) => void
  ): Promise<TerminateInstanceResponse> {
    return this.request("TerminateInstance", req, cb)
  }

  /**
   * 获取Hbase表级监控数据概览接口
   */
  async DescribeHBaseTableOverview(
    req: DescribeHBaseTableOverviewRequest,
    cb?: (error: string, rep: DescribeHBaseTableOverviewResponse) => void
  ): Promise<DescribeHBaseTableOverviewResponse> {
    return this.request("DescribeHBaseTableOverview", req, cb)
  }

  /**
   * 创建容器EMR-TKE集群DynamicInstance
   */
  async CreateDynamicInstance(
    req: CreateDynamicInstanceRequest,
    cb?: (error: string, rep: CreateDynamicInstanceResponse) => void
  ): Promise<CreateDynamicInstanceResponse> {
    return this.request("CreateDynamicInstance", req, cb)
  }

  /**
     * 该接口已废弃，请使用DeployYarnConf完成部署生效

部署生效。已废弃，请使用`DeployYarnConf`接口进行部署生效
     */
  async ModifyYarnDeploy(
    req: ModifyYarnDeployRequest,
    cb?: (error: string, rep: ModifyYarnDeployResponse) => void
  ): Promise<ModifyYarnDeployResponse> {
    return this.request("ModifyYarnDeploy", req, cb)
  }

  /**
   * 查询节点规格
   */
  async DescribeNodeSpec(
    req: DescribeNodeSpecRequest,
    cb?: (error: string, rep: DescribeNodeSpecResponse) => void
  ): Promise<DescribeNodeSpecResponse> {
    return this.request("DescribeNodeSpec", req, cb)
  }

  /**
   * 查询Kyuubi查询信息
   */
  async DescribeKyuubiQueryInfo(
    req: DescribeKyuubiQueryInfoRequest,
    cb?: (error: string, rep: DescribeKyuubiQueryInfoResponse) => void
  ): Promise<DescribeKyuubiQueryInfoResponse> {
    return this.request("DescribeKyuubiQueryInfo", req, cb)
  }

  /**
   * 删除自动扩缩容规则，后台销毁根据该规则扩缩容出来的节点
   */
  async DeleteAutoScaleStrategy(
    req: DeleteAutoScaleStrategyRequest,
    cb?: (error: string, rep: DeleteAutoScaleStrategyResponse) => void
  ): Promise<DeleteAutoScaleStrategyResponse> {
    return this.request("DeleteAutoScaleStrategy", req, cb)
  }

  /**
   * 扩容集群节点
   */
  async ScaleOutCluster(
    req: ScaleOutClusterRequest,
    cb?: (error: string, rep: ScaleOutClusterResponse) => void
  ): Promise<ScaleOutClusterResponse> {
    return this.request("ScaleOutCluster", req, cb)
  }

  /**
   * 查询待续费节点信息
   */
  async DescribeInstanceRenewNodes(
    req: DescribeInstanceRenewNodesRequest,
    cb?: (error: string, rep: DescribeInstanceRenewNodesResponse) => void
  ): Promise<DescribeInstanceRenewNodesResponse> {
    return this.request("DescribeInstanceRenewNodes", req, cb)
  }

  /**
   * YARN资源调度-变更详情
   */
  async DescribeResourceScheduleDiffDetail(
    req: DescribeResourceScheduleDiffDetailRequest,
    cb?: (error: string, rep: DescribeResourceScheduleDiffDetailResponse) => void
  ): Promise<DescribeResourceScheduleDiffDetailResponse> {
    return this.request("DescribeResourceScheduleDiffDetail", req, cb)
  }

  /**
   * 获取引导脚本
   */
  async DescribeBootScript(
    req: DescribeBootScriptRequest,
    cb?: (error: string, rep: DescribeBootScriptResponse) => void
  ): Promise<DescribeBootScriptResponse> {
    return this.request("DescribeBootScript", req, cb)
  }

  /**
   * 查询流程任务
   */
  async DescribeJobFlow(
    req: DescribeJobFlowRequest,
    cb?: (error: string, rep: DescribeJobFlowResponse) => void
  ): Promise<DescribeJobFlowResponse> {
    return this.request("DescribeJobFlow", req, cb)
  }

  /**
   * 获取hive查询信息
   */
  async DescribeHiveQueries(
    req: DescribeHiveQueriesRequest,
    cb?: (error: string, rep: DescribeHiveQueriesResponse) => void
  ): Promise<DescribeHiveQueriesResponse> {
    return this.request("DescribeHiveQueries", req, cb)
  }

  /**
   * 更新容器EMR-TKE集群DynamicInstance
   */
  async ModifyDynamicInstance(
    req: ModifyDynamicInstanceRequest,
    cb?: (error: string, rep: ModifyDynamicInstanceResponse) => void
  ): Promise<ModifyDynamicInstanceResponse> {
    return this.request("ModifyDynamicInstance", req, cb)
  }

  /**
   * 修改自动扩缩容规则
   */
  async ModifyAutoScaleStrategy(
    req: ModifyAutoScaleStrategyRequest,
    cb?: (error: string, rep: ModifyAutoScaleStrategyResponse) => void
  ): Promise<ModifyAutoScaleStrategyResponse> {
    return this.request("ModifyAutoScaleStrategy", req, cb)
  }

  /**
   * 查询Trino(PrestoSQL)查询信息
   */
  async DescribeTrinoQueryInfo(
    req: DescribeTrinoQueryInfoRequest,
    cb?: (error: string, rep: DescribeTrinoQueryInfoResponse) => void
  ): Promise<DescribeTrinoQueryInfoResponse> {
    return this.request("DescribeTrinoQueryInfo", req, cb)
  }

  /**
   * 查询集群列表
   */
  async DescribeInstancesList(
    req: DescribeInstancesListRequest,
    cb?: (error: string, rep: DescribeInstancesListResponse) => void
  ): Promise<DescribeInstancesListResponse> {
    return this.request("DescribeInstancesList", req, cb)
  }

  /**
   * 变更用户组用户信息
   */
  async ModifyUsersOfGroupSTD(
    req: ModifyUsersOfGroupSTDRequest,
    cb?: (error: string, rep: ModifyUsersOfGroupSTDResponse) => void
  ): Promise<ModifyUsersOfGroupSTDResponse> {
    return this.request("ModifyUsersOfGroupSTD", req, cb)
  }

  /**
   * 强制修改标签
   */
  async ModifyResourcesTags(
    req: ModifyResourcesTagsRequest,
    cb?: (error: string, rep: ModifyResourcesTagsResponse) => void
  ): Promise<ModifyResourcesTagsResponse> {
    return this.request("ModifyResourcesTags", req, cb)
  }

  /**
   * 创建流程作业
   */
  async RunJobFlow(
    req: RunJobFlowRequest,
    cb?: (error: string, rep: RunJobFlowResponse) => void
  ): Promise<RunJobFlowResponse> {
    return this.request("RunJobFlow", req, cb)
  }

  /**
   * DescribeImpalaQueries
   */
  async DescribeImpalaQueries(
    req: DescribeImpalaQueriesRequest,
    cb?: (error: string, rep: DescribeImpalaQueriesResponse) => void
  ): Promise<DescribeImpalaQueriesResponse> {
    return this.request("DescribeImpalaQueries", req, cb)
  }

  /**
   * 获取资源调度中的队列信息
   */
  async DescribeYarnQueue(
    req: DescribeYarnQueueRequest,
    cb?: (error: string, rep: DescribeYarnQueueResponse) => void
  ): Promise<DescribeYarnQueueResponse> {
    return this.request("DescribeYarnQueue", req, cb)
  }

  /**
   * 获取集群的自动扩缩容的详细记录
   */
  async DescribeAutoScaleRecords(
    req: DescribeAutoScaleRecordsRequest,
    cb?: (error: string, rep: DescribeAutoScaleRecordsResponse) => void
  ): Promise<DescribeAutoScaleRecordsResponse> {
    return this.request("DescribeAutoScaleRecords", req, cb)
  }

  /**
   * 扩容节点
   */
  async ScaleOutInstance(
    req: ScaleOutInstanceRequest,
    cb?: (error: string, rep: ScaleOutInstanceResponse) => void
  ): Promise<ScaleOutInstanceResponse> {
    return this.request("ScaleOutInstance", req, cb)
  }

  /**
   * 云盘挂载
   */
  async AttachDisks(
    req: AttachDisksRequest,
    cb?: (error: string, rep: AttachDisksResponse) => void
  ): Promise<AttachDisksResponse> {
    return this.request("AttachDisks", req, cb)
  }

  /**
   * 设置当前集群的某个节点规格配置为默认或取消默认
   */
  async SetNodeResourceConfigDefault(
    req: SetNodeResourceConfigDefaultRequest,
    cb?: (error: string, rep: SetNodeResourceConfigDefaultResponse) => void
  ): Promise<SetNodeResourceConfigDefaultResponse> {
    return this.request("SetNodeResourceConfigDefault", req, cb)
  }

  /**
   * 查询StarRocks查询信息
   */
  async DescribeStarRocksQueryInfo(
    req: DescribeStarRocksQueryInfoRequest,
    cb?: (error: string, rep: DescribeStarRocksQueryInfoResponse) => void
  ): Promise<DescribeStarRocksQueryInfoResponse> {
    return this.request("DescribeStarRocksQueryInfo", req, cb)
  }

  /**
   * 快速获取当前集群的节点规格配置
   */
  async DescribeNodeResourceConfigFast(
    req: DescribeNodeResourceConfigFastRequest,
    cb?: (error: string, rep: DescribeNodeResourceConfigFastResponse) => void
  ): Promise<DescribeNodeResourceConfigFastResponse> {
    return this.request("DescribeNodeResourceConfigFast", req, cb)
  }

  /**
   * 查询DAG信息
   */
  async DescribeDAGInfo(
    req: DescribeDAGInfoRequest,
    cb?: (error: string, rep: DescribeDAGInfoResponse) => void
  ): Promise<DescribeDAGInfoResponse> {
    return this.request("DescribeDAGInfo", req, cb)
  }

  /**
   * 删除用户列表（用户管理）
   */
  async DeleteUserManagerUserList(
    req: DeleteUserManagerUserListRequest,
    cb?: (error: string, rep: DeleteUserManagerUserListResponse) => void
  ): Promise<DeleteUserManagerUserListResponse> {
    return this.request("DeleteUserManagerUserList", req, cb)
  }

  /**
   * 包月集群转按量集群（不含cdb）
   */
  async ConvertPreToPostCluster(
    req: ConvertPreToPostClusterRequest,
    cb?: (error: string, rep: ConvertPreToPostClusterResponse) => void
  ): Promise<ConvertPreToPostClusterResponse> {
    return this.request("ConvertPreToPostCluster", req, cb)
  }

  /**
   * 本接口（TerminateSLInstance）用于销毁Serverless HBase实例
   */
  async TerminateSLInstance(
    req: TerminateSLInstanceRequest,
    cb?: (error: string, rep: TerminateSLInstanceResponse) => void
  ): Promise<TerminateSLInstanceResponse> {
    return this.request("TerminateSLInstance", req, cb)
  }

  /**
   * EMR同步TKE中POD状态
   */
  async SyncPodState(
    req: SyncPodStateRequest,
    cb?: (error: string, rep: SyncPodStateResponse) => void
  ): Promise<SyncPodStateResponse> {
    return this.request("SyncPodState", req, cb)
  }

  /**
     * 本接口（CreateSLInstance）用于创建Serverless实例、如HBase、Starrocks、TCBase等
- 接口调用成功，会创建Serverless实例，创建实例请求成功会返回创建实例的InstaceId和请求的 RequestID。
- 接口为异步接口，接口返回时操作并未立即完成，实例操作结果可以通过调用DescribeInstancesList查看当前实例的StatusDesc状态。
     */
  async CreateSLInstance(
    req: CreateSLInstanceRequest,
    cb?: (error: string, rep: CreateSLInstanceResponse) => void
  ): Promise<CreateSLInstanceResponse> {
    return this.request("CreateSLInstance", req, cb)
  }

  /**
   * 本接口（DescribeSLInstanceList）用于查询Serverless HBase实例列表详细信息
   */
  async DescribeSLInstanceList(
    req: DescribeSLInstanceListRequest,
    cb?: (error: string, rep: DescribeSLInstanceListResponse) => void
  ): Promise<DescribeSLInstanceListResponse> {
    return this.request("DescribeSLInstanceList", req, cb)
  }

  /**
   * 修改引导脚本
   */
  async ModifyBootScript(
    req: ModifyBootScriptRequest,
    cb?: (error: string, rep: ModifyBootScriptResponse) => void
  ): Promise<ModifyBootScriptResponse> {
    return this.request("ModifyBootScript", req, cb)
  }

  /**
   * 调整Pod数量
   */
  async ModifyPodNum(
    req: ModifyPodNumRequest,
    cb?: (error: string, rep: ModifyPodNumResponse) => void
  ): Promise<ModifyPodNumResponse> {
    return this.request("ModifyPodNum", req, cb)
  }

  /**
     * 本接口（ModifySLInstance）用于Serverless HBase变配实例。
- 接口调用成功，会创建Serverless HBase实例，创建实例请求成功会返回请求的 RequestID。
- 接口为异步接口，接口返回时操作并未立即完成，实例操作结果可以通过调用DescribeInstancesList查看当前实例的StatusDesc状态。
     */
  async ModifySLInstance(
    req: ModifySLInstanceRequest,
    cb?: (error: string, rep: ModifySLInstanceResponse) => void
  ): Promise<ModifySLInstanceResponse> {
    return this.request("ModifySLInstance", req, cb)
  }

  /**
   * 创建EMR集群实例
   */
  async CreateInstance(
    req: CreateInstanceRequest,
    cb?: (error: string, rep: CreateInstanceResponse) => void
  ): Promise<CreateInstanceResponse> {
    return this.request("CreateInstance", req, cb)
  }

  /**
   * 创建实例询价
   */
  async InquiryPriceCreateInstance(
    req: InquiryPriceCreateInstanceRequest,
    cb?: (error: string, rep: InquiryPriceCreateInstanceResponse) => void
  ): Promise<InquiryPriceCreateInstanceResponse> {
    return this.request("InquiryPriceCreateInstance", req, cb)
  }

  /**
   * 测试Airflow Dag源是否可达
   */
  async ModifyAirflowDagSource(
    req: ModifyAirflowDagSourceRequest,
    cb?: (error: string, rep: ModifyAirflowDagSourceResponse) => void
  ): Promise<ModifyAirflowDagSourceResponse> {
    return this.request("ModifyAirflowDagSource", req, cb)
  }

  /**
   * 添加扩缩容规则，按负载和时间
   */
  async AddMetricScaleStrategy(
    req: AddMetricScaleStrategyRequest,
    cb?: (error: string, rep: AddMetricScaleStrategyResponse) => void
  ): Promise<AddMetricScaleStrategyResponse> {
    return this.request("AddMetricScaleStrategy", req, cb)
  }

  /**
   * 查看yarn资源调度的调度历史。废弃，请使用流程中心查看历史记录。
   */
  async DescribeYarnScheduleHistory(
    req: DescribeYarnScheduleHistoryRequest,
    cb?: (error: string, rep: DescribeYarnScheduleHistoryResponse) => void
  ): Promise<DescribeYarnScheduleHistoryResponse> {
    return this.request("DescribeYarnScheduleHistory", req, cb)
  }

  /**
   * 查询服务进程信息
   */
  async DescribeServiceNodeInfos(
    req: DescribeServiceNodeInfosRequest,
    cb?: (error: string, rep: DescribeServiceNodeInfosResponse) => void
  ): Promise<DescribeServiceNodeInfosResponse> {
    return this.request("DescribeServiceNodeInfos", req, cb)
  }

  /**
   * 查询监控概览页指标数据
   */
  async DescribeEmrOverviewMetrics(
    req: DescribeEmrOverviewMetricsRequest,
    cb?: (error: string, rep: DescribeEmrOverviewMetricsResponse) => void
  ): Promise<DescribeEmrOverviewMetricsResponse> {
    return this.request("DescribeEmrOverviewMetrics", req, cb)
  }

  /**
   * 增加当前集群的节点规格配置
   */
  async AddNodeResourceConfig(
    req: AddNodeResourceConfigRequest,
    cb?: (error: string, rep: AddNodeResourceConfigResponse) => void
  ): Promise<AddNodeResourceConfigResponse> {
    return this.request("AddNodeResourceConfig", req, cb)
  }

  /**
   * 缩容Task节点
   */
  async TerminateTasks(
    req: TerminateTasksRequest,
    cb?: (error: string, rep: TerminateTasksResponse) => void
  ): Promise<TerminateTasksResponse> {
    return this.request("TerminateTasks", req, cb)
  }

  /**
   * 查询节点数据盘信息
   */
  async DescribeNodeDataDisks(
    req: DescribeNodeDataDisksRequest,
    cb?: (error: string, rep: DescribeNodeDataDisksResponse) => void
  ): Promise<DescribeNodeDataDisksResponse> {
    return this.request("DescribeNodeDataDisks", req, cb)
  }

  /**
   * 查询YARN资源调度的全局配置
   */
  async DescribeGlobalConfig(
    req: DescribeGlobalConfigRequest,
    cb?: (error: string, rep: DescribeGlobalConfigResponse) => void
  ): Promise<DescribeGlobalConfigResponse> {
    return this.request("DescribeGlobalConfig", req, cb)
  }

  /**
   * 查询集群节点信息
   */
  async DescribeClusterNodes(
    req: DescribeClusterNodesRequest,
    cb?: (error: string, rep: DescribeClusterNodesResponse) => void
  ): Promise<DescribeClusterNodesResponse> {
    return this.request("DescribeClusterNodes", req, cb)
  }

  /**
   * 云数据盘扩容
   */
  async ResizeDataDisks(
    req: ResizeDataDisksRequest,
    cb?: (error: string, rep: ResizeDataDisksResponse) => void
  ): Promise<ResizeDataDisksResponse> {
    return this.request("ResizeDataDisks", req, cb)
  }

  /**
   * 获取洞察结果信息
   */
  async DescribeInsightList(
    req: DescribeInsightListRequest,
    cb?: (error: string, rep: DescribeInsightListResponse) => void
  ): Promise<DescribeInsightListResponse> {
    return this.request("DescribeInsightList", req, cb)
  }

  /**
   * 设置巡检任务配置
   */
  async ModifyInspectionSettings(
    req: ModifyInspectionSettingsRequest,
    cb?: (error: string, rep: ModifyInspectionSettingsResponse) => void
  ): Promise<ModifyInspectionSettingsResponse> {
    return this.request("ModifyInspectionSettings", req, cb)
  }

  /**
   * 配置导入下发
   */
  async ModifyServiceParamsByExportConfs(
    req: ModifyServiceParamsByExportConfsRequest,
    cb?: (error: string, rep: ModifyServiceParamsByExportConfsResponse) => void
  ): Promise<ModifyServiceParamsByExportConfsResponse> {
    return this.request("ModifyServiceParamsByExportConfs", req, cb)
  }

  /**
   * 查询Hbase的表粒度StoreSize大小监控指标数据
   */
  async DescribeHBaseTableStoreSizeMetric(
    req: DescribeHBaseTableStoreSizeMetricRequest,
    cb?: (error: string, rep: DescribeHBaseTableStoreSizeMetricResponse) => void
  ): Promise<DescribeHBaseTableStoreSizeMetricResponse> {
    return this.request("DescribeHBaseTableStoreSizeMetric", req, cb)
  }

  /**
   * 变配询价
   */
  async InquiryPriceUpdateInstance(
    req: InquiryPriceUpdateInstanceRequest,
    cb?: (error: string, rep: InquiryPriceUpdateInstanceResponse) => void
  ): Promise<InquiryPriceUpdateInstanceResponse> {
    return this.request("InquiryPriceUpdateInstance", req, cb)
  }

  /**
   * 获取实例操作日志
   */
  async DescribeInstanceOplog(
    req: DescribeInstanceOplogRequest,
    cb?: (error: string, rep: DescribeInstanceOplogResponse) => void
  ): Promise<DescribeInstanceOplogResponse> {
    return this.request("DescribeInstanceOplog", req, cb)
  }

  /**
   * 创建EMR容器集群实例
   */
  async CreateCloudInstance(
    req: CreateCloudInstanceRequest,
    cb?: (error: string, rep: CreateCloudInstanceResponse) => void
  ): Promise<CreateCloudInstanceResponse> {
    return this.request("CreateCloudInstance", req, cb)
  }

  /**
   * 查询EMR事件监控数据
   */
  async DescribeEMREventList(
    req: DescribeEMREventListRequest,
    cb?: (error: string, rep: DescribeEMREventListResponse) => void
  ): Promise<DescribeEMREventListResponse> {
    return this.request("DescribeEMREventList", req, cb)
  }

  /**
   * 扩容询价. 当扩容时候，请通过该接口查询价格。
   */
  async InquiryPriceScaleOutInstance(
    req: InquiryPriceScaleOutInstanceRequest,
    cb?: (error: string, rep: InquiryPriceScaleOutInstanceResponse) => void
  ): Promise<InquiryPriceScaleOutInstanceResponse> {
    return this.request("InquiryPriceScaleOutInstance", req, cb)
  }

  /**
   * 用于启停服务 重启服务等功能
   */
  async StartStopServiceOrMonitor(
    req: StartStopServiceOrMonitorRequest,
    cb?: (error: string, rep: StartStopServiceOrMonitorResponse) => void
  ): Promise<StartStopServiceOrMonitorResponse> {
    return this.request("StartStopServiceOrMonitor", req, cb)
  }

  /**
   * 查询Airflow Dag目录源
   */
  async DescribeAirflowDagSource(
    req: DescribeAirflowDagSourceRequest,
    cb?: (error: string, rep: DescribeAirflowDagSourceResponse) => void
  ): Promise<DescribeAirflowDagSourceResponse> {
    return this.request("DescribeAirflowDagSource", req, cb)
  }

  /**
   * serverless hbase修改实例名称
   */
  async ModifySLInstanceBasic(
    req: ModifySLInstanceBasicRequest,
    cb?: (error: string, rep: ModifySLInstanceBasicResponse) => void
  ): Promise<ModifySLInstanceBasicResponse> {
    return this.request("ModifySLInstanceBasic", req, cb)
  }

  /**
   * 生成集群脚本任务
   */
  async AddShellScriptTask(
    req: AddShellScriptTaskRequest,
    cb?: (error: string, rep: AddShellScriptTaskResponse) => void
  ): Promise<AddShellScriptTaskResponse> {
    return this.request("AddShellScriptTask", req, cb)
  }

  /**
   * 描述容器EMR-TKE集群DynamicInstance列表
   */
  async DescribeDynamicInstanceList(
    req: DescribeDynamicInstanceListRequest,
    cb?: (error: string, rep: DescribeDynamicInstanceListResponse) => void
  ): Promise<DescribeDynamicInstanceListResponse> {
    return this.request("DescribeDynamicInstanceList", req, cb)
  }

  /**
   * 销毁集群节点
   */
  async TerminateClusterNodes(
    req: TerminateClusterNodesRequest,
    cb?: (error: string, rep: TerminateClusterNodesResponse) => void
  ): Promise<TerminateClusterNodesResponse> {
    return this.request("TerminateClusterNodes", req, cb)
  }

  /**
   * 修改YARN资源调度的资源配置
   */
  async ResetYarnConfig(
    req: ResetYarnConfigRequest,
    cb?: (error: string, rep: ResetYarnConfigResponse) => void
  ): Promise<ResetYarnConfigResponse> {
    return this.request("ResetYarnConfig", req, cb)
  }

  /**
   * 续费询价。
   */
  async InquiryPriceRenewInstance(
    req: InquiryPriceRenewInstanceRequest,
    cb?: (error: string, rep: InquiryPriceRenewInstanceResponse) => void
  ): Promise<InquiryPriceRenewInstanceResponse> {
    return this.request("InquiryPriceRenewInstance", req, cb)
  }

  /**
   * Hbase的表粒度读取和写入速率
   */
  async DescribeHBaseTableRequestMetric(
    req: DescribeHBaseTableRequestMetricRequest,
    cb?: (error: string, rep: DescribeHBaseTableRequestMetricResponse) => void
  ): Promise<DescribeHBaseTableRequestMetricResponse> {
    return this.request("DescribeHBaseTableRequestMetric", req, cb)
  }

  /**
   * yarn application 统计接口查询
   */
  async DescribeEmrApplicationStatics(
    req: DescribeEmrApplicationStaticsRequest,
    cb?: (error: string, rep: DescribeEmrApplicationStaticsResponse) => void
  ): Promise<DescribeEmrApplicationStaticsResponse> {
    return this.request("DescribeEmrApplicationStatics", req, cb)
  }

  /**
   * 安装组件。对于依赖元数据库的组件，有可能会需要下单一个cdb。可根据InstallSoftWareInfo查看当前集群可安装的组件，以及哪些组件有可能需要cdb。
   */
  async InstallSoftware(
    req: InstallSoftwareRequest,
    cb?: (error: string, rep: InstallSoftwareResponse) => void
  ): Promise<InstallSoftwareResponse> {
    return this.request("InstallSoftware", req, cb)
  }

  /**
   * 本接口（DescribeSLInstance）用于查询 Serverless HBase实例基本信息
   */
  async DescribeSLInstance(
    req: DescribeSLInstanceRequest,
    cb?: (error: string, rep: DescribeSLInstanceResponse) => void
  ): Promise<DescribeSLInstanceResponse> {
    return this.request("DescribeSLInstance", req, cb)
  }

  /**
   * 查询Spark查询信息列表。本接口仅支持查询 EMR on CVM 集群的 Spark 查询数据；查询 EMR on TKE 集群（容器集群）的 Spark 应用列表请使用 DescribeSparkApplications 接口。
   */
  async DescribeSparkQueries(
    req: DescribeSparkQueriesRequest,
    cb?: (error: string, rep: DescribeSparkQueriesResponse) => void
  ): Promise<DescribeSparkQueriesResponse> {
    return this.request("DescribeSparkQueries", req, cb)
  }

  /**
   * 用户管理-修改用户组
   */
  async ModifyUserGroup(
    req: ModifyUserGroupRequest,
    cb?: (error: string, rep: ModifyUserGroupResponse) => void
  ): Promise<ModifyUserGroupResponse> {
    return this.request("ModifyUserGroup", req, cb)
  }

  /**
   * 修改YARN资源调度的全局配置
   */
  async ModifyGlobalConfig(
    req: ModifyGlobalConfigRequest,
    cb?: (error: string, rep: ModifyGlobalConfigResponse) => void
  ): Promise<ModifyGlobalConfigResponse> {
    return this.request("ModifyGlobalConfig", req, cb)
  }

  /**
   * 获取自动扩缩容规则
   */
  async DescribeAutoScaleStrategies(
    req: DescribeAutoScaleStrategiesRequest,
    cb?: (error: string, rep: DescribeAutoScaleStrategiesResponse) => void
  ): Promise<DescribeAutoScaleStrategiesResponse> {
    return this.request("DescribeAutoScaleStrategies", req, cb)
  }

  /**
   * 获取自动扩缩容全局配置
   */
  async DescribeAutoScaleGroupGlobalConf(
    req: DescribeAutoScaleGroupGlobalConfRequest,
    cb?: (error: string, rep: DescribeAutoScaleGroupGlobalConfResponse) => void
  ): Promise<DescribeAutoScaleGroupGlobalConfResponse> {
    return this.request("DescribeAutoScaleGroupGlobalConf", req, cb)
  }

  /**
   * 描述服务配置组信息
   */
  async DescribeServiceConfGroupInfos(
    req: DescribeServiceConfGroupInfosRequest,
    cb?: (error: string, rep: DescribeServiceConfGroupInfosResponse) => void
  ): Promise<DescribeServiceConfGroupInfosResponse> {
    return this.request("DescribeServiceConfGroupInfos", req, cb)
  }

  /**
   * 销毁容器EMR-TKE集群DynamicInstance
   */
  async TerminateDynamicInstances(
    req: TerminateDynamicInstancesRequest,
    cb?: (error: string, rep: TerminateDynamicInstancesResponse) => void
  ): Promise<TerminateDynamicInstancesResponse> {
    return this.request("TerminateDynamicInstances", req, cb)
  }

  /**
   * 获取巡检任务结果列表
   */
  async DescribeInspectionTaskResult(
    req: DescribeInspectionTaskResultRequest,
    cb?: (error: string, rep: DescribeInspectionTaskResultResponse) => void
  ): Promise<DescribeInspectionTaskResultResponse> {
    return this.request("DescribeInspectionTaskResult", req, cb)
  }

  /**
   * DescribeYarnApplications
   */
  async DescribeYarnApplications(
    req: DescribeYarnApplicationsRequest,
    cb?: (error: string, rep: DescribeYarnApplicationsResponse) => void
  ): Promise<DescribeYarnApplicationsResponse> {
    return this.request("DescribeYarnApplications", req, cb)
  }

  /**
     * 该接口支持安装了OpenLdap组件的集群。
批量导出用户。对于kerberos集群，如果需要kertab文件下载地址，可以将NeedKeytabInfo设置为true；注意SupportDownLoadKeyTab为true，但是DownLoadKeyTabUrl为空字符串，表示keytab文件在后台没有准备好（正在生成）。
     */
  async DescribeUsersForUserManager(
    req: DescribeUsersForUserManagerRequest,
    cb?: (error: string, rep: DescribeUsersForUserManagerResponse) => void
  ): Promise<DescribeUsersForUserManagerResponse> {
    return this.request("DescribeUsersForUserManager", req, cb)
  }

  /**
   * 描述容器EMR-TKE集群DynamicInstance详情
   */
  async DescribeDynamicInstanceDetail(
    req: DescribeDynamicInstanceDetailRequest,
    cb?: (error: string, rep: DescribeDynamicInstanceDetailResponse) => void
  ): Promise<DescribeDynamicInstanceDetailResponse> {
    return this.request("DescribeDynamicInstanceDetail", req, cb)
  }

  /**
   * 查询用户组
   */
  async DescribeGroupsSTD(
    req: DescribeGroupsSTDRequest,
    cb?: (error: string, rep: DescribeGroupsSTDResponse) => void
  ): Promise<DescribeGroupsSTDResponse> {
    return this.request("DescribeGroupsSTD", req, cb)
  }

  /**
   * 查询HDFS存储文件信息
   */
  async DescribeHDFSStorageInfo(
    req: DescribeHDFSStorageInfoRequest,
    cb?: (error: string, rep: DescribeHDFSStorageInfoResponse) => void
  ): Promise<DescribeHDFSStorageInfoResponse> {
    return this.request("DescribeHDFSStorageInfo", req, cb)
  }

  /**
   * 集群续费询价。
   */
  async InquirePriceRenewEmr(
    req: InquirePriceRenewEmrRequest,
    cb?: (error: string, rep: InquirePriceRenewEmrResponse) => void
  ): Promise<InquirePriceRenewEmrResponse> {
    return this.request("InquirePriceRenewEmr", req, cb)
  }

  /**
   * 查询EMR任务运行详情状态
   */
  async DescribeClusterFlowStatusDetail(
    req: DescribeClusterFlowStatusDetailRequest,
    cb?: (error: string, rep: DescribeClusterFlowStatusDetailResponse) => void
  ): Promise<DescribeClusterFlowStatusDetailResponse> {
    return this.request("DescribeClusterFlowStatusDetail", req, cb)
  }

  /**
   * 集群metadb数据
   */
  async DescribeMetaDBInfo(
    req: DescribeMetaDBInfoRequest,
    cb?: (error: string, rep: DescribeMetaDBInfoResponse) => void
  ): Promise<DescribeMetaDBInfoResponse> {
    return this.request("DescribeMetaDBInfo", req, cb)
  }

  /**
   * 查询集群实例信息
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 用户管理-批量创建用户组
   */
  async CreateGroupsSTD(
    req: CreateGroupsSTDRequest,
    cb?: (error: string, rep: CreateGroupsSTDResponse) => void
  ): Promise<CreateGroupsSTDResponse> {
    return this.request("CreateGroupsSTD", req, cb)
  }

  /**
     * 该接口支持安装了OpenLdap组件的集群。
新增用户列表（用户管理）。
     */
  async AddUsersForUserManager(
    req: AddUsersForUserManagerRequest,
    cb?: (error: string, rep: AddUsersForUserManagerResponse) => void
  ): Promise<AddUsersForUserManagerResponse> {
    return this.request("AddUsersForUserManager", req, cb)
  }

  /**
   * 获取spark应用列表
   */
  async DescribeSparkApplications(
    req: DescribeSparkApplicationsRequest,
    cb?: (error: string, rep: DescribeSparkApplicationsResponse) => void
  ): Promise<DescribeSparkApplicationsResponse> {
    return this.request("DescribeSparkApplications", req, cb)
  }

  /**
     * 前提：预付费集群
资源级别开启或关闭自动续费
     */
  async ModifyAutoRenewFlag(
    req: ModifyAutoRenewFlagRequest,
    cb?: (error: string, rep: ModifyAutoRenewFlagResponse) => void
  ): Promise<ModifyAutoRenewFlagResponse> {
    return this.request("ModifyAutoRenewFlag", req, cb)
  }

  /**
   * 修改了yarn的资源调度器，点击部署生效。
   */
  async ModifyResourceScheduler(
    req: ModifyResourceSchedulerRequest,
    cb?: (error: string, rep: ModifyResourceSchedulerResponse) => void
  ): Promise<ModifyResourceSchedulerResponse> {
    return this.request("ModifyResourceScheduler", req, cb)
  }

  /**
   * 查询YARN资源调度数据信息。已废弃，请使用`DescribeYarnQueue`去查询队列信息。
   */
  async DescribeResourceSchedule(
    req: DescribeResourceScheduleRequest,
    cb?: (error: string, rep: DescribeResourceScheduleResponse) => void
  ): Promise<DescribeResourceScheduleResponse> {
    return this.request("DescribeResourceSchedule", req, cb)
  }

  /**
     * 已废弃，请使用ModifyYarnQueueV2来修改队列配置，近一年无相关日志

修改YARN资源调度的资源配置。已废弃，请使用`ModifyYarnQueueV2`来修改队列配置
     */
  async ModifyResourceScheduleConfig(
    req: ModifyResourceScheduleConfigRequest,
    cb?: (error: string, rep: ModifyResourceScheduleConfigResponse) => void
  ): Promise<ModifyResourceScheduleConfigResponse> {
    return this.request("ModifyResourceScheduleConfig", req, cb)
  }

  /**
   * 变配实例
   */
  async ModifyResource(
    req: ModifyResourceRequest,
    cb?: (error: string, rep: ModifyResourceResponse) => void
  ): Promise<ModifyResourceResponse> {
    return this.request("ModifyResource", req, cb)
  }

  /**
   * 查询导出配置
   */
  async DescribeExportConfs(
    req: DescribeExportConfsRequest,
    cb?: (error: string, rep: DescribeExportConfsResponse) => void
  ): Promise<DescribeExportConfsResponse> {
    return this.request("DescribeExportConfs", req, cb)
  }

  /**
   * 批量删除用户组
   */
  async DeleteGroupsSTD(
    req: DeleteGroupsSTDRequest,
    cb?: (error: string, rep: DeleteGroupsSTDResponse) => void
  ): Promise<DeleteGroupsSTDResponse> {
    return this.request("DeleteGroupsSTD", req, cb)
  }

  /**
     * 已废弃，请使用DeployYarnConf\\n，近一年未被调用

刷新YARN的动态资源池。已废弃，请使用`DeployYarnConf`
     */
  async ModifyResourcePools(
    req: ModifyResourcePoolsRequest,
    cb?: (error: string, rep: ModifyResourcePoolsResponse) => void
  ): Promise<ModifyResourcePoolsResponse> {
    return this.request("ModifyResourcePools", req, cb)
  }

  /**
   * 删除当前集群的节点规格配置
   */
  async DeleteNodeResourceConfig(
    req: DeleteNodeResourceConfigRequest,
    cb?: (error: string, rep: DeleteNodeResourceConfigResponse) => void
  ): Promise<DeleteNodeResourceConfigResponse> {
    return this.request("DeleteNodeResourceConfig", req, cb)
  }

  /**
   * 修改集群名称
   */
  async ModifyInstanceBasic(
    req: ModifyInstanceBasicRequest,
    cb?: (error: string, rep: ModifyInstanceBasicResponse) => void
  ): Promise<ModifyInstanceBasicResponse> {
    return this.request("ModifyInstanceBasic", req, cb)
  }
}
