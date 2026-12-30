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
  DescribeEvaluationsMetricsResponse,
  CreateNotebookImageResponse,
  UpdateDataSourceRequest,
  DescribeExportResponse,
  NotebookSetItem,
  DescribeBillingResourceGroupAttachedWorkspacesResponse,
  DescribeDataSourcesResponse,
  ClsConditionInfo,
  DescribeCrossAccountLogsetsResponse,
  PublicDataSourceFS,
  ModifyWorkspaceMembersResponse,
  DescribeObjectiveEvaluationRequest,
  DescribeEvaluationJudgeTemplateContentResponse,
  DeviceImageInfo,
  WeightOfMetric,
  JudgeModelDetail,
  CreateDataSourceRequest,
  DescribePerformanceEvaluationOutputsResponse,
  ModifyObjectiveEvaluationResponse,
  ServiceCallInfo,
  CosPathInfo,
  BaselineComparisonBrief,
  DeleteBillingResourceGroupResponse,
  DescribeEvaluationPathNameRequest,
  MountInstanceInfo,
  ResourceInstanceRunningJobInfo,
  ImageFIlter,
  ModifyBaselineResponse,
  BaselineComparisonModelSummary,
  DeleteModelServiceResponse,
  WarmupConfig,
  WorkspaceTaskInfo,
  DeletePerformanceEvaluationResponse,
  NumOrPercent,
  DescribeModelAccelerateVersionsResponse,
  DescribeUploadedAggregatedMetricsFilesRequest,
  ResourceGroupRunningJobInfo,
  DescribeEvaluationModelInfoListRequest,
  DeleteBaselineRequest,
  CreateObjectiveEvaluationRequest,
  UpdateMountLimitRequest,
  SpotPaidNode,
  CreateMountLimitResponse,
  ModifyNotebookRequest,
  DescribeModelServiceCallInfoRequest,
  ModifyServiceGroupWeightsResponse,
  DescribeSubjectiveEvaluationsRequest,
  DeleteEvaluationModelInfoRequest,
  DescribeBillingResourceGroupAttachedWorkspacesRequest,
  DescribeDataSourceRequest,
  HTTPGetAction,
  EvaluationSetBaseline,
  RuntimeLib,
  InferCodeInfo,
  CreateSubjectiveEvaluationResponse,
  CreatePresignedNotebookUrlResponse,
  CVMInstanceWithSpec,
  DescribeEvaluationCustomSpecListResponse,
  ClsHighLightItem,
  DescribeRolesResponse,
  FailResource,
  CreateAggregatedMetricConfigResponse,
  DeleteExportResponse,
  LocalDiskType,
  DefaultInnerCallInfo,
  BuiltInEvaluationDatasetItem,
  DescribePerformanceEvaluationListRequest,
  ModifyObjevalTagsResponse,
  DetailedMetric,
  DescribeSubjectiveEvaluationProgressResponse,
  ModifySubjectiveEvaluationNameResponse,
  DescribeWorkspaceResponse,
  TrainToolConfig,
  ModifyRoleRequest,
  DescribePerformanceEvaluationReuseCandidatesResponse,
  DescribeObjectiveEvaluationOutputsResponse,
  DescribeSubjectiveEvaluationOutputsRequest,
  DeleteRoleRequest,
  SpecUnit,
  ClsAnonymousInfo,
  DescribeModelServiceGroupsRequest,
  PreloadFileSource,
  ModelProgress,
  DescribeJudgeTemplateHintsResponse,
  CreateTrainingTaskResponse,
  DescribeBillingResourceInstanceStatusStatisticRequest,
  ModifyWorkspaceMembersRequest,
  ComparisonModelTemplates,
  DeleteModelServiceRequest,
  ClsLogInfo,
  MetricScoreRange,
  DescribeJudgedDatumResponse,
  ModifyBillingResourceGroupHotBackupRequest,
  DescribeWorkspaceQuotaUsageResponse,
  PipelineItem,
  Workspace,
  BaselineComparisonEvaluationSetOption,
  DescribeEvaluationCustomSpecListRequest,
  EvaluationMountSpec,
  PerformanceEvaluationReuseCandidate,
  Instance,
  ModifyBillingResourceGroupRequest,
  ObjevalEvent,
  SmartRouterResourceSpec,
  DeleteTrainingTaskResponse,
  DescribeCVMSemiPrecheckResponse,
  DescribeNotebooksResponse,
  EvaluationFrameworkEnv,
  DescribeObjectiveEvaluationReuseCandidatesResponse,
  TCPSocketAction,
  ModifyRoleUserGrantResponse,
  DeleteBillingResourceGroupRequest,
  GroupResource,
  ScheduledAction,
  EvaluationModelDetailedStatus,
  CreateRoleResponse,
  PodSSHInfo,
  ModifyBillingResourceGroupPresetResourceRequest,
  ResourceInstanceInfo,
  ModifyBillingResourceGroupEnableModelsRequest,
  DescribeBillingResourceInstanceRunningJobsRequest,
  ModifyModelServiceResponse,
  PodInfo,
  ProbeAction,
  DeleteModelServiceAuthTokenResponse,
  MountLimitInfo,
  JudgeModel,
  CreateDatasetRequest,
  ModifySubjectiveEvaluationResponse,
  CBSDisk,
  DescribeNotebookResponse,
  CreateAggregatedMetricConfigRequest,
  DescribeAggregatedMetricsFilesCredentialResponse,
  DescribeBaselineComparisonOverviewResponse,
  DescribePresetImageListResponse,
  DescribeTrainingTaskPodUrlResponse,
  PublicAlgoVersion,
  SubjectiveMetric,
  ComparisonEvaluationSetKey,
  DescribeCrossAccountLogsResponse,
  RoleBriefInfo,
  DescribeEvaluationComparisonModelListRequest,
  SystemDisk,
  IsaacSimConfig,
  DatasetWithResults,
  AuthorizationHTTPHeader,
  DescribeEvaluationJudgeAdjustmentResponseRequest,
  DeleteAggregatedMetricConfigRequest,
  SmartRouterResourceConfig,
  LocalDisk,
  PerformanceTimeSeriesPoint,
  DescribeLogsResponse,
  EncodedStartCmdInfo,
  DeleteModelServiceGroupRequest,
  ExposeNetworkConfig,
  ServiceCallInfoV2,
  PipelineDetailedResults,
  CreatePerformanceEvaluationRequest,
  OperatorInfo,
  PresetImageInfo,
  DescribeTrainingModelVersionsResponse,
  CreateEvaluationModelInfoRequest,
  PerformanceEvaluation,
  CreateBillingPostpaidSWInstancesRequest,
  VPCInfo,
  ExternalNode,
  HDFSConfig,
  ClsLogsetInfo,
  PerformanceModelMetrics,
  DescribeEventsRequest,
  ComparisonEvaluationSetSelection,
  PlatformImageInfo,
  Probe,
  InternetAccessible,
  MultiModalContent,
  CreateBaselineRequest,
  JobBrief,
  LogConfig,
  WorkloadStatus,
  AdjustmentJudgeResult,
  DescribeObjectiveEvaluationDraftRequest,
  EvaluationSummary,
  UserLogConfig,
  EvaluationDatasetCategoryEntry,
  DeleteTrainingModelVersionResponse,
  ServiceEIP,
  DescribeEvaluationComparisonContextRequest,
  ClsTag,
  ModifyEvaluationSetResponse,
  ModifyObjectiveEvaluationRequest,
  Supplier,
  DescribeEvaluationJudgeAdjustmentScoreResponse,
  DescribeEvaluationsMetricsRequest,
  PerformanceStageMetrics,
  DescribeEvaluationComparisonResultsRequest,
  CreateBillingResourceInstanceResponse,
  HyperParameter,
  EvaluationCustomSpec,
  ComparisonTaskSelection,
  ModifyBillingResourceGroupContainerNetworkRequest,
  DescribeBillingPermissionResourceGroupsRequest,
  DescribeMountInstanceResponse,
  DescribeRoleUsersRequest,
  EvalFilter,
  DescribeJudgedDatumScoringDetailRequest,
  DescribeBillingResourceGroupsResponse,
  GatewayConfig,
  ModifyObjectiveEvaluationNameRequest,
  CFSTurbo,
  DescribeSubjectiveEvaluationProgressRequest,
  EvaluationModelView,
  DefaultNginxGatewayCallInfo,
  DescribeEvaluationJudgeAdjustmentAsyncScoreRequest,
  CreateNotebookImageRequest,
  InferTemplate,
  DescribeUploadedAggregatedMetricsConfigRequest,
  ComparisonTaskGroup,
  ContainerStatus,
  ModifyBillingResourceGroupSpaceEditEnabledResponse,
  ModifyEvaluationModelInfoResponse,
  DeleteEvaluationTemplateRequest,
  DataPoint,
  ModifyRoleAccessRulesRequest,
  CreateTrainingModelRequest,
  StartCmdInfo,
  Event,
  CreateBillingInstanceSemiCheckTaskResponse,
  DescribeBillingResourceInstanceStatusStatisticResponse,
  JudgedMetric,
  DescribeBillingResourceInstanceRunningJobsResponse,
  ModifyBillingResourceGroupAttachedWorkspacesRequest,
  DescribeSubjectiveEvaluationResponse,
  DescribeObjectiveEvaluationProgressRequest,
  CreateNotebookRequest,
  CreateBillingResourceInstanceHealthCheckTaskResponse,
  HorizontalPodAutoscaler,
  MetricIntro,
  DescribePerformanceEvaluationRequest,
  DescribeEvaluationJudgeAdjustmentAsyncResponseResponse,
  AuthTokenBase,
  Tag,
  ComparisonTaskResult,
  DeleteTrainingModelResponse,
  EvaluationEventAttachment,
  DeleteEvaluationJudgeTemplateResponse,
  ModifyEvaluationTemplateResponse,
  ModifySubjectiveEvaluationRequest,
  EvaluationStoppingCondition,
  PrivateLinkInfo,
  DeleteModelServiceGroupResponse,
  DescribePerformanceEvaluationListResponse,
  DescribeObjectiveEvaluationReuseCandidatesRequest,
  ModifyModelServiceAuthorizationResponse,
  DescribeMountLimitsResponse,
  InferTemplateGroup,
  DescribeModelServiceHotUpdatedResponse,
  ModelAccelerateVersion,
  LogReplayConfig,
  ImageInfo,
  InstanceMarketOptions,
  DescribeBillingPermissionResourceGroupsResponse,
  DescribeEvaluationJudgeAdjustmentResponseResponse,
  WeightsOfDataset,
  WeightEntry,
  CreateTrainingTaskRequest,
  CreatePresignedNotebookUrlRequest,
  CreateEvaluationModelInfoResponse,
  DeleteEvaluationModelInfoResponse,
  DestroyBillingResourceRequest,
  MemberInfo,
  DescribeBuildInImagesResponse,
  WorkspaceBriefInfo,
  DescribeDatasetsResponse,
  ImageUrl,
  ComparisonEvaluationSetOption,
  DescribeBillingSpecsPriceRequest,
  WhichModel,
  DescribeAnnotatedTaskListResponse,
  DestroyBillingResourceResponse,
  DeleteEvaluationSetResponse,
  DescribeEventsResponse,
  EvaluationCountByDataset,
  ModifyBillingResourceGroupQuotaRequest,
  DescribeAggregatedMetricsOutputFileRequest,
  StopPerformanceEvaluationResponse,
  ModifyBillingResourceGroupAttachedWorkspacesResponse,
  DescribeCrossAccountLogHistogramRequest,
  DescribeBaselineComparisonDataRequest,
  LogParam,
  DescribeModelServiceCallInfoResponse,
  DeleteUploadedAggregatedMetricsFileRequest,
  DescribeCrossAccountTopicsResponse,
  DescribeNotebooksRequest,
  ObjectiveEvaluation,
  DeleteTrainingTaskRequest,
  CreateModelServiceAuthTokenResponse,
  SubmitEvaluationScoreResponse,
  DescribeAccessRulesResponse,
  ModifyRoleAccessRulesResponse,
  DataSourceBrief,
  ClsLogItem,
  CreateBaselineResponse,
  CreateModelServiceResponse,
  CreateBillingPostpaidSWInstancesResponse,
  ServiceGroup,
  ComparisonCurrentTaskSelection,
  DescribeLatestComparisonEvaluationsResponse,
  ObjevalCompMetric,
  ResourceGroup,
  DescribeCrossAccountTopicsRequest,
  DescribeJudgeTemplateHintsRequest,
  ResourcePermission,
  DescribeObjectiveEvaluationsResponse,
  DescribeUploadedAggregatedMetricsFilesResponse,
  Container,
  ScoreInfo,
  ComparisonMetricResult,
  ClsTopicExtendInfo,
  DescribeComparisonsOutputsRequest,
  TrainingTaskDetail,
  DescribeExportRequest,
  InferGatewayCallInfo,
  PermissionResourceGroup,
  DescribePublicAlgoVersionListRequest,
  ModifyPerformanceEvaluationResponse,
  DescribeEvaluationModelInfoListResponse,
  DescribeTrainingTaskPodUrlRequest,
  RejectedInfo,
  DeleteObjectiveEvaluationResponse,
  TrainingModelVersionDTO,
  CreateModelServiceAuthTokenRequest,
  DatasetNameWithDatasetMetricsId,
  CreateExportResponse,
  SSHConfig,
  CreateRoleRequest,
  GooseFSx,
  PostProcessDetail,
  AggregatePublicAlgoVersion,
  DescribeEvaluationTemplateListResponse,
  InstanceStatusStatistic,
  ModifyBillingResourceGroupResponse,
  DescribeSubAccountLinuxUserInfosResponse,
  DeleteDatasetRequest,
  DescribeUploadedDatasetMetricsFilesResponse,
  ComparisonMetricOption,
  DescribeEvaluationSetListResponse,
  ResourceGroupJobInfo,
  EvaluationCOSCredential,
  ComparisonTemplateBrief,
  DeleteTrainingModelRequest,
  DescribeModelServiceHotUpdatedRequest,
  DescribeTrainingTaskResponse,
  DescribeRoleResponse,
  ImageSecret,
  DescribeCVMSemiPrecheckRequest,
  ResourceSpec,
  EnvVar,
  ThirdPartyAPIInfo,
  ModifyBillingResourceGroupPresetResourceResponse,
  CreateModelServiceRequest,
  DescribeLogsRequest,
  DescribeModelAccelerateVersionsRequest,
  ClsColumn,
  EvaluationComparisonModelSummary,
  DescribeUploadedDatasetMetricsFilesRequest,
  ModifyBillingResourceGroupHotBackupResponse,
  StartTrainingTaskRequest,
  DescribeAggregatedMetricConfigsRequest,
  DescribePerformanceEvaluationMetricsResponse,
  CreateBillingResourceGroupResponse,
  StopObjectiveEvaluationResponse,
  AdjustmentInferenceResult,
  ModifySubevalTagsResponse,
  AggregatedMetric,
  ClusterRoomInfo,
  DeleteEvaluationJudgeTemplateRequest,
  DescribeEvaluationTemplateListRequest,
  Service,
  StopObjectiveEvaluationRequest,
  ModifyServiceGroupWeightsRequest,
  RepairTaskInfo,
  ObjectiveMetric,
  EvaluationSet,
  DescribeEvaluationDatasetMetricsResponse,
  DescribeBillingResourceGroupResponse,
  ModifyPerformanceEvaluationRequest,
  DatasetProgress,
  PrecheckResult,
  DescribeAnnotatedTaskListRequest,
  DescribeTrainingTaskPodsRequest,
  ModifyBillingResourceGroupScheduleStrategyResponse,
  DescribePerformanceEvaluationReuseCandidatesRequest,
  FailedPostpaidSWInstance,
  DescribeJudgedDatumScoringDetailResponse,
  WorkerConfig,
  DescribePresetImageListRequest,
  EvalModel,
  PushTrainingMetricsRequest,
  DescribeBuildInImagesRequest,
  ModelMetricConclusionConfig,
  UpdateDataSourceResponse,
  EvaluationMetricConfig,
  DescribeBillingResourceGroupRunningJobsRequest,
  ChatCompletionRequest,
  DescribeAccessRulesRequest,
  SimpleCFSConfig,
  DescribeWorkspacesResponse,
  ModifyBillingResourceGroupEnableModelsResponse,
  SpecTemp,
  TJCallInfo,
  DescribeEvaluationBuiltInDatasetsResponse,
  DescribeDatasetMetricsFilesCredentialResponse,
  DescribeBillingSpecsRequest,
  DescribePublicAlgoVersionListResponse,
  AuthTokenLimit,
  EvaluationDatasetDetailedStatus,
  DescribeEvaluationBuiltInDatasetsRequest,
  DescribeComparisonResultsResponse,
  StopPerformanceEvaluationRequest,
  Usage,
  ReleaseBillingPostpaidSWInstancesResponse,
  ResourceConfigInfo,
  Spec,
  GooseFS,
  DescribeEvaluationJudgeTemplateContentRequest,
  ModifyModelServiceAuthorizationRequest,
  DescribeMountLimitsRequest,
  CreateEvaluationJudgeTemplateResponse,
  UserBriefInfo,
  Choice,
  ModifyRoleResponse,
  DescribeDatasetsRequest,
  DescribeBillingResourceGroupRunningJobsResponse,
  StopModelAccelerateTaskResponse,
  DescribeModelServiceGroupsResponse,
  RDMAConfig,
  DescribeBaselineComparisonDataResponse,
  EvaluationModelSupplierBrief,
  Placement,
  CreatePerformanceEvaluationResponse,
  NotebookSchedulePolicy,
  DescribeRoleUsersResponse,
  ModifyEvaluationModelInfoRequest,
  CronScaleJob,
  DeleteEvaluationSetRequest,
  LogPullConfig,
  DescribeModelServiceResponse,
  DatasetInfo,
  DescribeModelAccelerateTaskResponse,
  ClsTopicInfo,
  DeleteEvaluationCustomSpecRequest,
  DeleteEvaluationTemplateResponse,
  SubAccountInfo,
  DescribeAvailableSWInstancesResponse,
  ObjectiveEvaluationReuseCandidate,
  ModifyUserGrantRequest,
  SubevalCompResult,
  CreateEvaluationSetResponse,
  DescribeRoleRequest,
  DeleteModelServiceAuthTokenRequest,
  DataDisk,
  ModifyNotebookResponse,
  ModelSource,
  IntranetCallInfo,
  EvaluationModelServiceEnv,
  DeleteSubjectiveEvaluationRequest,
  DescribeWorkspaceRequest,
  CreateExportRequest,
  CreateMountLimitRequest,
  EvaluationFile,
  DescribeDatasetMetricsFilesCredentialRequest,
  ResourceGroupAttachedWorkspace,
  TaskResourceInfo,
  PerformanceEvaluationMetricGroup,
  SidecarSpec,
  ResourceInfo,
  DescribeEvaluationJudgeTemplateListResponse,
  DescribeScoringDetailRequest,
  ClsHistogramInfo,
  ExecutionRecord,
  CamTag,
  DeleteRoleResponse,
  ModifyTrainingTaskSchedulingPolicyResponse,
  ConcurrencyTestConfig,
  UserRoleInfo,
  StopTrainingTaskResponse,
  ZoneInfo,
  ModelInfo,
  VolumeMount,
  EvaluationTaskStatistics,
  DeleteExportRequest,
  DescribeEvaluationSummariesResponse,
  ServiceLimit,
  ModifyObjevalTagsRequest,
  DescribeModelServiceGroupResponse,
  CreateEvaluationJudgeTemplateRequest,
  DeleteMountLimitRequest,
  SystemDiskConfig,
  CreateEvaluationSetRequest,
  CreateBillingResourceInstanceRequest,
  DescribeCrossAccountLogsetsRequest,
  UpdateSubAccountLinuxUserInfoResponse,
  DeleteBaselineResponse,
  ModifyPerformanceEvaluationConclusionConfigRequest,
  DescribeModelAccelerateTaskRequest,
  DescribePerformanceEvaluationMetricsRequest,
  DeleteUploadedDatasetMetricsFileResponse,
  DeleteUploadedAggregatedMetricsFileResponse,
  MountConfigureInfo,
  DeleteDatasetResponse,
  ModifyEvaluationSetRequest,
  ModifyEvaluationTemplateRequest,
  ExecAction,
  DescribeObjectiveEvaluationOutputsRequest,
  EnableTrainingTaskClsConfigRequest,
  SpecPrice,
  WarmupDataset,
  JudgedMetricAndWeight,
  PublicAlgo,
  ModifyBillingResourceGroupScheduleStrategyRequest,
  DataSourceInfo,
  DescribeBillingResourceGroupRequest,
  ChatCompletionResponse,
  ClsLogItems,
  SchemaInfo,
  StoppingConditionItem,
  ModelInputInfo,
  DescribeCrossAccountLogsRequest,
  EvaluationOutput,
  DescribeEvaluationSummariesRequest,
  ModifySubevalTagsRequest,
  DescribeModelServiceGroupRequest,
  DescribeScoringDetailResponse,
  TagFilter,
  DescribeLatestComparisonEvaluationsRequest,
  DescribeLLMAPIConnectivityRequest,
  ClsSearchLogTopics,
  DescribeObjectiveEvaluationResponse,
  DescribeNotebookRequest,
  DescribeWorkspaceQuotasRequest,
  ModifyBillingResourceGroupQuotaResponse,
  DeleteTrainingModelVersionRequest,
  ModifyBillingResourceGroupSpaceEditEnabledRequest,
  DescribeBillingSpecsPriceResponse,
  CreateEvaluationTemplateRequest,
  DescribeTrainingModelVersionResponse,
  CreateObjectiveEvaluationResponse,
  ModifyNotebookTagsResponse,
  VpcSSHInfo,
  StartTrainingTaskResponse,
  DescribeLLMAPIConnectivityResponse,
  MetricConcurrencyConfig,
  Baseline,
  AccessRule,
  StopModelAccelerateTaskRequest,
  StopNotebookResponse,
  DescribeEvaluationComparisonContextResponse,
  DescribeObjectiveEvaluationDraftResponse,
  DescribeBillingResourceGroupsRequest,
  DeleteNotebookRequest,
  ComparisonEvaluationSetResult,
  Filter,
  DescribeTrainingModelVersionsRequest,
  DescribeEvaluationJudgeAdjustmentScoreRequest,
  CreateDatasetResponse,
  CrossTenantENIInfo,
  ResourceGroupInWorkspace,
  DescribeDataSourcesRequest,
  InferredResultsAsModel,
  ModifySubjectiveEvaluationNameRequest,
  DescribeTrainingTasksRequest,
  DescribeBaselineComparisonOverviewRequest,
  ObjevalCompResult,
  DeleteObjectiveEvaluationRequest,
  CodeRepoConfig,
  EvaluationSetReference,
  DescribeMountInstancesRequest,
  DescribeObjectiveEvaluationProgressResponse,
  DescribeWorkspaceQuotasResponse,
  DeleteAggregatedMetricConfigResponse,
  DeletePerformanceEvaluationRequest,
  DescribeSubAccountLinuxUserInfosRequest,
  DescribeAggregatedMetricConfigsResponse,
  CreateEvaluationCustomSpecResponse,
  StartNotebookResponse,
  DescribeTrainingModelVersionRequest,
  DescribeUploadedDatasetMetricsConfigRequest,
  CreateObjectiveEvaluationDraftRequest,
  DeleteUploadedDatasetMetricsFileRequest,
  CFSConfig,
  DescribeMountInstanceRequest,
  ModifyTrainingTaskSchedulingPolicyRequest,
  StartNotebookRequest,
  DescribeAvailableSWInstancesRequest,
  ModifyNotebookTagsRequest,
  DescribeObjectiveEvaluationMetricsRequest,
  ModelServiceAPIInfo,
  DescribePlatformImagesResponse,
  SubevalCompMetric,
  DescribeMountInstancesResponse,
  ModifyModelServiceRequest,
  MetricsReuseSpec,
  SmartRouter,
  TrainingTaskSetItem,
  ModifyObjectiveEvaluationMetricsWeightsRequest,
  Warning,
  GpuDetail,
  DescribeSubjectiveEvaluationRequest,
  DescribeTrainingTaskRequest,
  CBSConfig,
  ModifyModelServiceAuthTokenResponse,
  JudgeTemplateHint,
  CreateDataSourceResponse,
  LabelValue,
  ServiceEIPInfo,
  PortElement,
  DescribePerformanceEvaluationResponse,
  EvaluationModelMetrics,
  DescribeWorkspaceMembersResponse,
  RoleInfo,
  DescribeCrossAccountLogHistogramResponse,
  Option,
  DescribeWorkspaceQuotaUsageRequest,
  MaterialInfo,
  ModifyModelServiceAuthTokenRequest,
  SchedulingPolicy,
  AnnotationTaskInfo,
  StopSubjectiveEvaluationRequest,
  StopSubjectiveEvaluationResponse,
  DescribeInferTemplatesResponse,
  DescribeUploadedDatasetMetricsConfigResponse,
  AuthToken,
  TrainParam,
  DescribeInferTemplatesRequest,
  PipelineItemResult,
  DescribeEvaluationJudgeTemplateListRequest,
  ComparisonModelIdentity,
  ClsSearchLogErrors,
  SchedulePolicy,
  CrossAccountConfig,
  CreateEvaluationDatasetMetricsResponse,
  DescribeComparisonsOutputsResponse,
  ScheduleStrategyForm,
  DatasetGroup,
  VirtualPrivateCloud,
  ModelPerfConfig,
  ReplayComparison,
  DescribeModelServiceRequest,
  ModifyBillingResourceGroupContainerNetworkResponse,
  EnableTrainingTaskClsConfigResponse,
  ReleaseBillingPostpaidSWInstancesRequest,
  ModifyRoleUserGrantRequest,
  Message,
  StatefulSetCondition,
  ComparisonMetricPoint,
  ModifyBaselineRequest,
  ModelMetrics,
  RollingUpdate,
  DescribeJudgedDatumRequest,
  ClsFilter,
  CreateNotebookResponse,
  ResourceReservationConfig,
  DescribeBillingSpecsResponse,
  DescribeEvaluationJudgeAdjustmentAsyncResponseRequest,
  DescribeRolesRequest,
  SubmitEvaluationScoreRequest,
  DescribeEvaluationJudgeAdjustmentAsyncScoreResponse,
  CreateEvaluationCustomSpecRequest,
  JudgeTemplateInfo,
  ModelDatasetMetrics,
  DescribeComparisonResultsRequest,
  DataSetConfig,
  DescribeBaselineListRequest,
  ModifyUserGrantResponse,
  DeleteNotebookResponse,
  CreateBillingResourceInstanceHealthCheckTaskRequest,
  MetricData,
  ContainerCidrConfig,
  DeviceMaterialInfo,
  CreateObjectiveEvaluationDraftResponse,
  EvalModelInfo,
  SmartRouterComponent,
  CreateSubjectiveEvaluationRequest,
  ModifyPerformanceEvaluationConclusionConfigResponse,
  SpotOptions,
  DescribeEvaluationComparisonResultsResponse,
  ResourceGroupInfo,
  Attribute,
  HostPath,
  DeleteDataSourceRequest,
  CreateTrainingModelResponse,
  LogIdentity,
  JudgedDetail,
  ScoringInput,
  CreateBillingInstanceSemiCheckTaskRequest,
  IngressPrivateLinkInfo,
  SubjectiveEvaluationEvent,
  DescribeWorkspacesRequest,
  UpdateMountLimitResponse,
  DescribePerformanceEvaluationOutputsRequest,
  ClsMultiTopicSearchInformation,
  EvaluationTemplate,
  DescribeObjectiveEvaluationMetricsResponse,
  DescribeEvaluationPathNameResponse,
  DescribeTrainingTasksResponse,
  BaselineMetric,
  ResourceSupplyAttribute,
  DescribeEvaluationComparisonModelListResponse,
  DescribeBaselineListResponse,
  PerformanceConfigMetrics,
  BuiltInEvaluationDataset,
  HealthProbe,
  DeleteSubjectiveEvaluationResponse,
  StopNotebookRequest,
  EvaluationResource,
  DeleteEvaluationCustomSpecResponse,
  CreateBillingResourceGroupRequest,
  DescribeEvaluationSetListRequest,
  UpdateSubAccountLinuxUserInfoRequest,
  ModifyObjectiveEvaluationNameResponse,
  DescribeWorkspaceMembersRequest,
  ExposePortConfig,
  ResponseScore,
  DescribeAggregatedMetricsFilesCredentialRequest,
  ModifyObjectiveEvaluationMetricsWeightsResponse,
  ComparisonModelTemplateSelection,
  ServiceInfo,
  ComparisonTaskOption,
  DataConfig,
  ResourceConf,
  DescribeAggregatedMetricsOutputFileResponse,
  PreProcessDetail,
  PushTrainingMetricsResponse,
  ClsSearchLogInfos,
  DescribeSubjectiveEvaluationOutputsResponse,
  DescribeEvaluationDatasetMetricsRequest,
  BaselineComparisonMetricOption,
  CapacityProbingConfig,
  NotebookDetail,
  DescribeTrainingTaskPodsResponse,
  DeleteDataSourceResponse,
  ModelAccelerateTask,
  Pod,
  CreateEvaluationDatasetMetricsRequest,
  DescribeSubjectiveEvaluationsResponse,
  DeleteMountLimitResponse,
  StorageExtraConf,
  DescribePlatformImagesRequest,
  SubjectiveEvaluation,
  ContainerNetworkConfig,
  DescribeUploadedAggregatedMetricsConfigResponse,
  DescribeObjectiveEvaluationsRequest,
  CreateEvaluationTemplateResponse,
  AggregatedMetricConfig,
  NotebookRunRecord,
  DescribeDataSourceResponse,
  StopTrainingTaskRequest,
  PerformanceEvaluationConfig,
} from "./tione_models"

/**
 * tione client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("tione.tencentcloudapi.com", "2021-11-11", clientConfig)
  }

  /**
   * 查询模型版本
   */
  async DescribeTrainingModelVersion(
    req: DescribeTrainingModelVersionRequest,
    cb?: (error: string, rep: DescribeTrainingModelVersionResponse) => void
  ): Promise<DescribeTrainingModelVersionResponse> {
    return this.request("DescribeTrainingModelVersion", req, cb)
  }

  /**
   * 修改主观评测任务标签
   */
  async ModifySubevalTags(
    req: ModifySubevalTagsRequest,
    cb?: (error: string, rep: ModifySubevalTagsResponse) => void
  ): Promise<ModifySubevalTagsResponse> {
    return this.request("ModifySubevalTags", req, cb)
  }

  /**
   * 查询单个服务
   */
  async DescribeModelService(
    req: DescribeModelServiceRequest,
    cb?: (error: string, rep: DescribeModelServiceResponse) => void
  ): Promise<DescribeModelServiceResponse> {
    return this.request("DescribeModelService", req, cb)
  }

  /**
   * 本接口(DescribeBillingSpecs) 提供查询计费项列表
   */
  async DescribeBillingSpecs(
    req: DescribeBillingSpecsRequest,
    cb?: (error: string, rep: DescribeBillingSpecsResponse) => void
  ): Promise<DescribeBillingSpecsResponse> {
    return this.request("DescribeBillingSpecs", req, cb)
  }

  /**
   * 对在线服务的回复进行打分
   */
  async SubmitEvaluationScore(
    req: SubmitEvaluationScoreRequest,
    cb?: (error: string, rep: SubmitEvaluationScoreResponse) => void
  ): Promise<SubmitEvaluationScoreResponse> {
    return this.request("SubmitEvaluationScore", req, cb)
  }

  /**
   * 查询单个服务组
   */
  async DescribeModelServiceGroup(
    req: DescribeModelServiceGroupRequest,
    cb?: (error: string, rep: DescribeModelServiceGroupResponse) => void
  ): Promise<DescribeModelServiceGroupResponse> {
    return this.request("DescribeModelServiceGroup", req, cb)
  }

  /**
   * 查看任务式建模训练任务，Notebook，在线服务和批量预测任务日志下载任务状态API
   */
  async DescribeExport(
    req: DescribeExportRequest,
    cb?: (error: string, rep: DescribeExportResponse) => void
  ): Promise<DescribeExportResponse> {
    return this.request("DescribeExport", req, cb)
  }

  /**
   * 查询空间成员列表
   */
  async DescribeWorkspaceMembers(
    req: DescribeWorkspaceMembersRequest,
    cb?: (error: string, rep: DescribeWorkspaceMembersResponse) => void
  ): Promise<DescribeWorkspaceMembersResponse> {
    return this.request("DescribeWorkspaceMembers", req, cb)
  }

  /**
   * 修改资源组关联的工作空间列表
   */
  async ModifyBillingResourceGroupAttachedWorkspaces(
    req: ModifyBillingResourceGroupAttachedWorkspacesRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupAttachedWorkspacesResponse) => void
  ): Promise<ModifyBillingResourceGroupAttachedWorkspacesResponse> {
    return this.request("ModifyBillingResourceGroupAttachedWorkspaces", req, cb)
  }

  /**
   * 导入模型
   */
  async CreateTrainingModel(
    req: CreateTrainingModelRequest,
    cb?: (error: string, rep: CreateTrainingModelResponse) => void
  ): Promise<CreateTrainingModelResponse> {
    return this.request("CreateTrainingModel", req, cb)
  }

  /**
   * 删除Notebook
   */
  async DeleteNotebook(
    req: DeleteNotebookRequest,
    cb?: (error: string, rep: DeleteNotebookResponse) => void
  ): Promise<DeleteNotebookResponse> {
    return this.request("DeleteNotebook", req, cb)
  }

  /**
   * 创建评测项
   */
  async CreateEvaluationSet(
    req: CreateEvaluationSetRequest,
    cb?: (error: string, rep: CreateEvaluationSetResponse) => void
  ): Promise<CreateEvaluationSetResponse> {
    return this.request("CreateEvaluationSet", req, cb)
  }

  /**
   * 获取自动评测复用已有结果的 execution 候选
   */
  async DescribeObjectiveEvaluationReuseCandidates(
    req: DescribeObjectiveEvaluationReuseCandidatesRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationReuseCandidatesResponse) => void
  ): Promise<DescribeObjectiveEvaluationReuseCandidatesResponse> {
    return this.request("DescribeObjectiveEvaluationReuseCandidates", req, cb)
  }

  /**
   * 模型评测第三方API连通性测试
   */
  async DescribeLLMAPIConnectivity(
    req: DescribeLLMAPIConnectivityRequest,
    cb?: (error: string, rep: DescribeLLMAPIConnectivityResponse) => void
  ): Promise<DescribeLLMAPIConnectivityResponse> {
    return this.request("DescribeLLMAPIConnectivity", req, cb)
  }

  /**
   * 模型加速之后的模型版本列表
   */
  async DescribeModelAccelerateVersions(
    req: DescribeModelAccelerateVersionsRequest,
    cb?: (error: string, rep: DescribeModelAccelerateVersionsResponse) => void
  ): Promise<DescribeModelAccelerateVersionsResponse> {
    return this.request("DescribeModelAccelerateVersions", req, cb)
  }

  /**
   * 获取性能评测任务列表
   */
  async DescribePerformanceEvaluationList(
    req: DescribePerformanceEvaluationListRequest,
    cb?: (error: string, rep: DescribePerformanceEvaluationListResponse) => void
  ): Promise<DescribePerformanceEvaluationListResponse> {
    return this.request("DescribePerformanceEvaluationList", req, cb)
  }

  /**
   * 获取性能评测详情
   */
  async DescribePerformanceEvaluation(
    req: DescribePerformanceEvaluationRequest,
    cb?: (error: string, rep: DescribePerformanceEvaluationResponse) => void
  ): Promise<DescribePerformanceEvaluationResponse> {
    return this.request("DescribePerformanceEvaluation", req, cb)
  }

  /**
   * 获取评测打分模板名称列表
   */
  async DescribeEvaluationJudgeTemplateList(
    req: DescribeEvaluationJudgeTemplateListRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeTemplateListResponse) => void
  ): Promise<DescribeEvaluationJudgeTemplateListResponse> {
    return this.request("DescribeEvaluationJudgeTemplateList", req, cb)
  }

  /**
   * 非数据源挂载时获取实例列表
   */
  async DescribeMountInstances(
    req: DescribeMountInstancesRequest,
    cb?: (error: string, rep: DescribeMountInstancesResponse) => void
  ): Promise<DescribeMountInstancesResponse> {
    return this.request("DescribeMountInstances", req, cb)
  }

  /**
   * 获取打分模板输入提示
   */
  async DescribeJudgeTemplateHints(
    req: DescribeJudgeTemplateHintsRequest,
    cb?: (error: string, rep: DescribeJudgeTemplateHintsResponse) => void
  ): Promise<DescribeJudgeTemplateHintsResponse> {
    return this.request("DescribeJudgeTemplateHints", req, cb)
  }

  /**
   * 创建评测任务配置
   */
  async CreateEvaluationCustomSpec(
    req: CreateEvaluationCustomSpecRequest,
    cb?: (error: string, rep: CreateEvaluationCustomSpecResponse) => void
  ): Promise<CreateEvaluationCustomSpecResponse> {
    return this.request("CreateEvaluationCustomSpec", req, cb)
  }

  /**
   * 根据服务组id删除服务组下所有模型服务
   */
  async DeleteModelServiceGroup(
    req: DeleteModelServiceGroupRequest,
    cb?: (error: string, rep: DeleteModelServiceGroupResponse) => void
  ): Promise<DeleteModelServiceGroupResponse> {
    return this.request("DeleteModelServiceGroup", req, cb)
  }

  /**
   * 公共算法版本列表
   */
  async DescribePublicAlgoVersionList(
    req: DescribePublicAlgoVersionListRequest,
    cb?: (error: string, rep: DescribePublicAlgoVersionListResponse) => void
  ): Promise<DescribePublicAlgoVersionListResponse> {
    return this.request("DescribePublicAlgoVersionList", req, cb)
  }

  /**
   * 删除已上传的指标配置文件
   */
  async DeleteUploadedDatasetMetricsFile(
    req: DeleteUploadedDatasetMetricsFileRequest,
    cb?: (error: string, rep: DeleteUploadedDatasetMetricsFileResponse) => void
  ): Promise<DeleteUploadedDatasetMetricsFileResponse> {
    return this.request("DeleteUploadedDatasetMetricsFile", req, cb)
  }

  /**
   * 获取评测任务配置
   */
  async DescribeEvaluationCustomSpecList(
    req: DescribeEvaluationCustomSpecListRequest,
    cb?: (error: string, rep: DescribeEvaluationCustomSpecListResponse) => void
  ): Promise<DescribeEvaluationCustomSpecListResponse> {
    return this.request("DescribeEvaluationCustomSpecList", req, cb)
  }

  /**
   * 对比大模型评测
   */
  async DescribeComparisonResults(
    req: DescribeComparisonResultsRequest,
    cb?: (error: string, rep: DescribeComparisonResultsResponse) => void
  ): Promise<DescribeComparisonResultsResponse> {
    return this.request("DescribeComparisonResults", req, cb)
  }

  /**
   * 更新用户授权
   */
  async ModifyUserGrant(
    req: ModifyUserGrantRequest,
    cb?: (error: string, rep: ModifyUserGrantResponse) => void
  ): Promise<ModifyUserGrantResponse> {
    return this.request("ModifyUserGrant", req, cb)
  }

  /**
   * 开启CLS日志投递
   */
  async EnableTrainingTaskClsConfig(
    req: EnableTrainingTaskClsConfigRequest,
    cb?: (error: string, rep: EnableTrainingTaskClsConfigResponse) => void
  ): Promise<EnableTrainingTaskClsConfigResponse> {
    return this.request("EnableTrainingTaskClsConfig", req, cb)
  }

  /**
   * 获取已上传的聚合指标配置文件
   */
  async DescribeUploadedAggregatedMetricsFiles(
    req: DescribeUploadedAggregatedMetricsFilesRequest,
    cb?: (error: string, rep: DescribeUploadedAggregatedMetricsFilesResponse) => void
  ): Promise<DescribeUploadedAggregatedMetricsFilesResponse> {
    return this.request("DescribeUploadedAggregatedMetricsFiles", req, cb)
  }

  /**
   * 获取单个训练任务实例的登录链接
   */
  async DescribeTrainingTaskPodUrl(
    req: DescribeTrainingTaskPodUrlRequest,
    cb?: (error: string, rep: DescribeTrainingTaskPodUrlResponse) => void
  ): Promise<DescribeTrainingTaskPodUrlResponse> {
    return this.request("DescribeTrainingTaskPodUrl", req, cb)
  }

  /**
   * 按模型身份聚合评测模板任务，返回可参与任务报告对比的模型列表；筛选在服务端聚合与分页之前生效
   */
  async DescribeEvaluationComparisonModelList(
    req: DescribeEvaluationComparisonModelListRequest,
    cb?: (error: string, rep: DescribeEvaluationComparisonModelListResponse) => void
  ): Promise<DescribeEvaluationComparisonModelListResponse> {
    return this.request("DescribeEvaluationComparisonModelList", req, cb)
  }

  /**
   * 获取基线标准列表
   */
  async DescribeBaselineList(
    req: DescribeBaselineListRequest,
    cb?: (error: string, rep: DescribeBaselineListResponse) => void
  ): Promise<DescribeBaselineListResponse> {
    return this.request("DescribeBaselineList", req, cb)
  }

  /**
   * 获取数据源列表
   */
  async DescribeDataSources(
    req: DescribeDataSourcesRequest,
    cb?: (error: string, rep: DescribeDataSourcesResponse) => void
  ): Promise<DescribeDataSourcesResponse> {
    return this.request("DescribeDataSources", req, cb)
  }

  /**
   * 查询评测路径名称
   */
  async DescribeEvaluationPathName(
    req: DescribeEvaluationPathNameRequest,
    cb?: (error: string, rep: DescribeEvaluationPathNameResponse) => void
  ): Promise<DescribeEvaluationPathNameResponse> {
    return this.request("DescribeEvaluationPathName", req, cb)
  }

  /**
   * 生成Notebook访问链接
   */
  async CreatePresignedNotebookUrl(
    req: CreatePresignedNotebookUrlRequest,
    cb?: (error: string, rep: CreatePresignedNotebookUrlResponse) => void
  ): Promise<CreatePresignedNotebookUrlResponse> {
    return this.request("CreatePresignedNotebookUrl", req, cb)
  }

  /**
   * 创建挂载限制
   */
  async CreateMountLimit(
    req: CreateMountLimitRequest,
    cb?: (error: string, rep: CreateMountLimitResponse) => void
  ): Promise<CreateMountLimitResponse> {
    return this.request("CreateMountLimit", req, cb)
  }

  /**
   * 删除数据源
   */
  async DeleteDataSource(
    req: DeleteDataSourceRequest,
    cb?: (error: string, rep: DeleteDataSourceResponse) => void
  ): Promise<DeleteDataSourceResponse> {
    return this.request("DeleteDataSource", req, cb)
  }

  /**
   * 获取聚合指标对比结果
   */
  async DescribeAggregatedMetricsOutputFile(
    req: DescribeAggregatedMetricsOutputFileRequest,
    cb?: (error: string, rep: DescribeAggregatedMetricsOutputFileResponse) => void
  ): Promise<DescribeAggregatedMetricsOutputFileResponse> {
    return this.request("DescribeAggregatedMetricsOutputFile", req, cb)
  }

  /**
   * 更新资源组预设资源
   */
  async ModifyBillingResourceGroupPresetResource(
    req: ModifyBillingResourceGroupPresetResourceRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupPresetResourceResponse) => void
  ): Promise<ModifyBillingResourceGroupPresetResourceResponse> {
    return this.request("ModifyBillingResourceGroupPresetResource", req, cb)
  }

  /**
   * 获取客观评测详情
   */
  async DescribeObjectiveEvaluation(
    req: DescribeObjectiveEvaluationRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationResponse) => void
  ): Promise<DescribeObjectiveEvaluationResponse> {
    return this.request("DescribeObjectiveEvaluation", req, cb)
  }

  /**
   * 删除性能评测接口
   */
  async DeletePerformanceEvaluation(
    req: DeletePerformanceEvaluationRequest,
    cb?: (error: string, rep: DeletePerformanceEvaluationResponse) => void
  ): Promise<DeletePerformanceEvaluationResponse> {
    return this.request("DeletePerformanceEvaluation", req, cb)
  }

  /**
   * 修改主观评测名称
   */
  async ModifySubjectiveEvaluationName(
    req: ModifySubjectiveEvaluationNameRequest,
    cb?: (error: string, rep: ModifySubjectiveEvaluationNameResponse) => void
  ): Promise<ModifySubjectiveEvaluationNameResponse> {
    return this.request("ModifySubjectiveEvaluationName", req, cb)
  }

  /**
   * 修改资源组配额
   */
  async ModifyBillingResourceGroupQuota(
    req: ModifyBillingResourceGroupQuotaRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupQuotaResponse) => void
  ): Promise<ModifyBillingResourceGroupQuotaResponse> {
    return this.request("ModifyBillingResourceGroupQuota", req, cb)
  }

  /**
   * 创建评测打分模板
   */
  async CreateEvaluationJudgeTemplate(
    req: CreateEvaluationJudgeTemplateRequest,
    cb?: (error: string, rep: CreateEvaluationJudgeTemplateResponse) => void
  ): Promise<CreateEvaluationJudgeTemplateResponse> {
    return this.request("CreateEvaluationJudgeTemplate", req, cb)
  }

  /**
   * 创建聚合指标配置
   */
  async CreateAggregatedMetricConfig(
    req: CreateAggregatedMetricConfigRequest,
    cb?: (error: string, rep: CreateAggregatedMetricConfigResponse) => void
  ): Promise<CreateAggregatedMetricConfigResponse> {
    return this.request("CreateAggregatedMetricConfig", req, cb)
  }

  /**
   * 创建数据源
   */
  async CreateDataSource(
    req: CreateDataSourceRequest,
    cb?: (error: string, rep: CreateDataSourceResponse) => void
  ): Promise<CreateDataSourceResponse> {
    return this.request("CreateDataSource", req, cb)
  }

  /**
   * 获取评测后单条评测数据集内容
   */
  async DescribeJudgedDatum(
    req: DescribeJudgedDatumRequest,
    cb?: (error: string, rep: DescribeJudgedDatumResponse) => void
  ): Promise<DescribeJudgedDatumResponse> {
    return this.request("DescribeJudgedDatum", req, cb)
  }

  /**
   * 获取跨账号日志数量直方图
   */
  async DescribeCrossAccountLogHistogram(
    req: DescribeCrossAccountLogHistogramRequest,
    cb?: (error: string, rep: DescribeCrossAccountLogHistogramResponse) => void
  ): Promise<DescribeCrossAccountLogHistogramResponse> {
    return this.request("DescribeCrossAccountLogHistogram", req, cb)
  }

  /**
   * 获取单条评测结果详情
   */
  async DescribeJudgedDatumScoringDetail(
    req: DescribeJudgedDatumScoringDetailRequest,
    cb?: (error: string, rep: DescribeJudgedDatumScoringDetailResponse) => void
  ): Promise<DescribeJudgedDatumScoringDetailResponse> {
    return this.request("DescribeJudgedDatumScoringDetail", req, cb)
  }

  /**
   * 按已选基线查询可对比的评测项、指标选项和基线指标值；任一基线不存在、无权限或类别为 CAPABILITY 时整体失败，不返回部分结果
   */
  async DescribeBaselineComparisonData(
    req: DescribeBaselineComparisonDataRequest,
    cb?: (error: string, rep: DescribeBaselineComparisonDataResponse) => void
  ): Promise<DescribeBaselineComparisonDataResponse> {
    return this.request("DescribeBaselineComparisonData", req, cb)
  }

  /**
   * Notebook详情
   */
  async DescribeNotebook(
    req: DescribeNotebookRequest,
    cb?: (error: string, rep: DescribeNotebookResponse) => void
  ): Promise<DescribeNotebookResponse> {
    return this.request("DescribeNotebook", req, cb)
  }

  /**
   * 编辑基线标准
   */
  async ModifyBaseline(
    req: ModifyBaselineRequest,
    cb?: (error: string, rep: ModifyBaselineResponse) => void
  ): Promise<ModifyBaselineResponse> {
    return this.request("ModifyBaseline", req, cb)
  }

  /**
   * 修改客观评测任务标签
   */
  async ModifyObjevalTags(
    req: ModifyObjevalTagsRequest,
    cb?: (error: string, rep: ModifyObjevalTagsResponse) => void
  ): Promise<ModifyObjevalTagsResponse> {
    return this.request("ModifyObjevalTags", req, cb)
  }

  /**
   * 获取评测打分模板内容
   */
  async DescribeEvaluationJudgeTemplateContent(
    req: DescribeEvaluationJudgeTemplateContentRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeTemplateContentResponse) => void
  ): Promise<DescribeEvaluationJudgeTemplateContentResponse> {
    return this.request("DescribeEvaluationJudgeTemplateContent", req, cb)
  }

  /**
   * 查询资源组运行中的任务
   */
  async DescribeBillingResourceGroupRunningJobs(
    req: DescribeBillingResourceGroupRunningJobsRequest,
    cb?: (error: string, rep: DescribeBillingResourceGroupRunningJobsResponse) => void
  ): Promise<DescribeBillingResourceGroupRunningJobsResponse> {
    return this.request("DescribeBillingResourceGroupRunningJobs", req, cb)
  }

  /**
   * 获取主观评测推理进度接口
   */
  async DescribeSubjectiveEvaluationProgress(
    req: DescribeSubjectiveEvaluationProgressRequest,
    cb?: (error: string, rep: DescribeSubjectiveEvaluationProgressResponse) => void
  ): Promise<DescribeSubjectiveEvaluationProgressResponse> {
    return this.request("DescribeSubjectiveEvaluationProgress", req, cb)
  }

  /**
   * 创建评测模板
   */
  async CreateEvaluationTemplate(
    req: CreateEvaluationTemplateRequest,
    cb?: (error: string, rep: CreateEvaluationTemplateResponse) => void
  ): Promise<CreateEvaluationTemplateResponse> {
    return this.request("CreateEvaluationTemplate", req, cb)
  }

  /**
   * 创建任务式建模训练任务，Notebook，在线服务和批量预测任务日志下载任务API
   */
  async CreateExport(
    req: CreateExportRequest,
    cb?: (error: string, rep: CreateExportResponse) => void
  ): Promise<CreateExportResponse> {
    return this.request("CreateExport", req, cb)
  }

  /**
   * 按供应商删除待评测模型服务配置，并同步删除其下所属模型
   */
  async DeleteEvaluationModelInfo(
    req: DeleteEvaluationModelInfoRequest,
    cb?: (error: string, rep: DeleteEvaluationModelInfoResponse) => void
  ): Promise<DeleteEvaluationModelInfoResponse> {
    return this.request("DeleteEvaluationModelInfo", req, cb)
  }

  /**
   * 查询资源组节点状态统计
   */
  async DescribeBillingResourceInstanceStatusStatistic(
    req: DescribeBillingResourceInstanceStatusStatisticRequest,
    cb?: (error: string, rep: DescribeBillingResourceInstanceStatusStatisticResponse) => void
  ): Promise<DescribeBillingResourceInstanceStatusStatisticResponse> {
    return this.request("DescribeBillingResourceInstanceStatusStatistic", req, cb)
  }

  /**
   * 查询工作空间详情
   */
  async DescribeWorkspace(
    req: DescribeWorkspaceRequest,
    cb?: (error: string, rep: DescribeWorkspaceResponse) => void
  ): Promise<DescribeWorkspaceResponse> {
    return this.request("DescribeWorkspace", req, cb)
  }

  /**
   * 更新是否热备资源组
   */
  async ModifyBillingResourceGroupHotBackup(
    req: ModifyBillingResourceGroupHotBackupRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupHotBackupResponse) => void
  ): Promise<ModifyBillingResourceGroupHotBackupResponse> {
    return this.request("ModifyBillingResourceGroupHotBackup", req, cb)
  }

  /**
   * 获取指标调试待评测服务响应：创建异步请求
   */
  async DescribeEvaluationJudgeAdjustmentResponse(
    req: DescribeEvaluationJudgeAdjustmentResponseRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeAdjustmentResponseResponse) => void
  ): Promise<DescribeEvaluationJudgeAdjustmentResponseResponse> {
    return this.request("DescribeEvaluationJudgeAdjustmentResponse", req, cb)
  }

  /**
   * Notebook列表
   */
  async DescribeNotebooks(
    req: DescribeNotebooksRequest,
    cb?: (error: string, rep: DescribeNotebooksResponse) => void
  ): Promise<DescribeNotebooksResponse> {
    return this.request("DescribeNotebooks", req, cb)
  }

  /**
   * 本接口(DescribeBillingSpecsPrice)用于查询按量计费计费项价格。
   */
  async DescribeBillingSpecsPrice(
    req: DescribeBillingSpecsPriceRequest,
    cb?: (error: string, rep: DescribeBillingSpecsPriceResponse) => void
  ): Promise<DescribeBillingSpecsPriceResponse> {
    return this.request("DescribeBillingSpecsPrice", req, cb)
  }

  /**
   * 创建客观评测草稿
   */
  async CreateObjectiveEvaluationDraft(
    req: CreateObjectiveEvaluationDraftRequest,
    cb?: (error: string, rep: CreateObjectiveEvaluationDraftResponse) => void
  ): Promise<CreateObjectiveEvaluationDraftResponse> {
    return this.request("CreateObjectiveEvaluationDraft", req, cb)
  }

  /**
   * 更新资源组名称以及标签绑定
   */
  async ModifyBillingResourceGroup(
    req: ModifyBillingResourceGroupRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupResponse) => void
  ): Promise<ModifyBillingResourceGroupResponse> {
    return this.request("ModifyBillingResourceGroup", req, cb)
  }

  /**
   * 查询工作空间列表
   */
  async DescribeWorkspaces(
    req: DescribeWorkspacesRequest,
    cb?: (error: string, rep: DescribeWorkspacesResponse) => void
  ): Promise<DescribeWorkspacesResponse> {
    return this.request("DescribeWorkspaces", req, cb)
  }

  /**
   * DescribeMountInstance
   */
  async DescribeMountInstance(
    req: DescribeMountInstanceRequest,
    cb?: (error: string, rep: DescribeMountInstanceResponse) => void
  ): Promise<DescribeMountInstanceResponse> {
    return this.request("DescribeMountInstance", req, cb)
  }

  /**
   * 在纳管CVM节点前，检查CVM节点的配置是否符合纳管要求
   */
  async DescribeCVMSemiPrecheck(
    req: DescribeCVMSemiPrecheckRequest,
    cb?: (error: string, rep: DescribeCVMSemiPrecheckResponse) => void
  ): Promise<DescribeCVMSemiPrecheckResponse> {
    return this.request("DescribeCVMSemiPrecheck", req, cb)
  }

  /**
   * 删除基线标准
   */
  async DeleteBaseline(
    req: DeleteBaselineRequest,
    cb?: (error: string, rep: DeleteBaselineResponse) => void
  ): Promise<DeleteBaselineResponse> {
    return this.request("DeleteBaseline", req, cb)
  }

  /**
   * 修改Notebook
   */
  async ModifyNotebook(
    req: ModifyNotebookRequest,
    cb?: (error: string, rep: ModifyNotebookResponse) => void
  ): Promise<ModifyNotebookResponse> {
    return this.request("ModifyNotebook", req, cb)
  }

  /**
   * 创建一个供应商及其下至少一个模型配置，返回供应商 ID 和模型 ID 列表
   */
  async CreateEvaluationModelInfo(
    req: CreateEvaluationModelInfoRequest,
    cb?: (error: string, rep: CreateEvaluationModelInfoResponse) => void
  ): Promise<CreateEvaluationModelInfoResponse> {
    return this.request("CreateEvaluationModelInfo", req, cb)
  }

  /**
   * 下载对比结果
   */
  async DescribeComparisonsOutputs(
    req: DescribeComparisonsOutputsRequest,
    cb?: (error: string, rep: DescribeComparisonsOutputsResponse) => void
  ): Promise<DescribeComparisonsOutputsResponse> {
    return this.request("DescribeComparisonsOutputs", req, cb)
  }

  /**
     * 该接口支持与自行部署的大模型的聊天。

使用该接口调用时需要携带腾讯云的密钥信息用于身份信息鉴权，建议通过腾讯云的云 API SDK调用，具体可以参考
https://cloud.tencent.com/document/product/1278/85305
     */
  async ChatCompletion(
    req: ChatCompletionRequest,
    cb?: (error: string, rep: ChatCompletionResponse) => void
  ): Promise<ChatCompletionResponse> {
    return this.request("ChatCompletion", req, cb)
  }

  /**
   * 修改Notebook标签
   */
  async ModifyNotebookTags(
    req: ModifyNotebookTagsRequest,
    cb?: (error: string, rep: ModifyNotebookTagsResponse) => void
  ): Promise<ModifyNotebookTagsResponse> {
    return this.request("ModifyNotebookTags", req, cb)
  }

  /**
   * 编辑客观评测接口
   */
  async ModifyObjectiveEvaluation(
    req: ModifyObjectiveEvaluationRequest,
    cb?: (error: string, rep: ModifyObjectiveEvaluationResponse) => void
  ): Promise<ModifyObjectiveEvaluationResponse> {
    return this.request("ModifyObjectiveEvaluation", req, cb)
  }

  /**
   * 创建Notebook
   */
  async CreateNotebook(
    req: CreateNotebookRequest,
    cb?: (error: string, rep: CreateNotebookResponse) => void
  ): Promise<CreateNotebookResponse> {
    return this.request("CreateNotebook", req, cb)
  }

  /**
   * 获取主观评测详情
   */
  async DescribeSubjectiveEvaluation(
    req: DescribeSubjectiveEvaluationRequest,
    cb?: (error: string, rep: DescribeSubjectiveEvaluationResponse) => void
  ): Promise<DescribeSubjectiveEvaluationResponse> {
    return this.request("DescribeSubjectiveEvaluation", req, cb)
  }

  /**
   * 删除聚合指标配置
   */
  async DeleteAggregatedMetricConfig(
    req: DeleteAggregatedMetricConfigRequest,
    cb?: (error: string, rep: DeleteAggregatedMetricConfigResponse) => void
  ): Promise<DeleteAggregatedMetricConfigResponse> {
    return this.request("DeleteAggregatedMetricConfig", req, cb)
  }

  /**
   * 查询资源组关联的工作空间列表
   */
  async DescribeBillingResourceGroupAttachedWorkspaces(
    req: DescribeBillingResourceGroupAttachedWorkspacesRequest,
    cb?: (error: string, rep: DescribeBillingResourceGroupAttachedWorkspacesResponse) => void
  ): Promise<DescribeBillingResourceGroupAttachedWorkspacesResponse> {
    return this.request("DescribeBillingResourceGroupAttachedWorkspaces", req, cb)
  }

  /**
   * 获取聚合指标配置
   */
  async DescribeAggregatedMetricConfigs(
    req: DescribeAggregatedMetricConfigsRequest,
    cb?: (error: string, rep: DescribeAggregatedMetricConfigsResponse) => void
  ): Promise<DescribeAggregatedMetricConfigsResponse> {
    return this.request("DescribeAggregatedMetricConfigs", req, cb)
  }

  /**
   * 删除权限角色
   */
  async DeleteRole(
    req: DeleteRoleRequest,
    cb?: (error: string, rep: DeleteRoleResponse) => void
  ): Promise<DeleteRoleResponse> {
    return this.request("DeleteRole", req, cb)
  }

  /**
   * 获取跨账号日志主题列表
   */
  async DescribeCrossAccountTopics(
    req: DescribeCrossAccountTopicsRequest,
    cb?: (error: string, rep: DescribeCrossAccountTopicsResponse) => void
  ): Promise<DescribeCrossAccountTopicsResponse> {
    return this.request("DescribeCrossAccountTopics", req, cb)
  }

  /**
   * 停止性能评测接口
   */
  async StopPerformanceEvaluation(
    req: StopPerformanceEvaluationRequest,
    cb?: (error: string, rep: StopPerformanceEvaluationResponse) => void
  ): Promise<StopPerformanceEvaluationResponse> {
    return this.request("StopPerformanceEvaluation", req, cb)
  }

  /**
   * 列举在线推理服务组
   */
  async DescribeModelServiceGroups(
    req: DescribeModelServiceGroupsRequest,
    cb?: (error: string, rep: DescribeModelServiceGroupsResponse) => void
  ): Promise<DescribeModelServiceGroupsResponse> {
    return this.request("DescribeModelServiceGroups", req, cb)
  }

  /**
   * 获取角色详情
   */
  async DescribeRole(
    req: DescribeRoleRequest,
    cb?: (error: string, rep: DescribeRoleResponse) => void
  ): Promise<DescribeRoleResponse> {
    return this.request("DescribeRole", req, cb)
  }

  /**
   * 获取已上传文件解析后的指标配置
   */
  async DescribeUploadedDatasetMetricsConfig(
    req: DescribeUploadedDatasetMetricsConfigRequest,
    cb?: (error: string, rep: DescribeUploadedDatasetMetricsConfigResponse) => void
  ): Promise<DescribeUploadedDatasetMetricsConfigResponse> {
    return this.request("DescribeUploadedDatasetMetricsConfig", req, cb)
  }

  /**
   * 停止模型训练任务
   */
  async StopTrainingTask(
    req: StopTrainingTaskRequest,
    cb?: (error: string, rep: StopTrainingTaskResponse) => void
  ): Promise<StopTrainingTaskResponse> {
    return this.request("StopTrainingTask", req, cb)
  }

  /**
   * 获取性能评测整体结果
   */
  async DescribePerformanceEvaluationMetrics(
    req: DescribePerformanceEvaluationMetricsRequest,
    cb?: (error: string, rep: DescribePerformanceEvaluationMetricsResponse) => void
  ): Promise<DescribePerformanceEvaluationMetricsResponse> {
    return this.request("DescribePerformanceEvaluationMetrics", req, cb)
  }

  /**
   * 创建基线标准
   */
  async CreateBaseline(
    req: CreateBaselineRequest,
    cb?: (error: string, rep: CreateBaselineResponse) => void
  ): Promise<CreateBaselineResponse> {
    return this.request("CreateBaseline", req, cb)
  }

  /**
   * 创建资源组节点健康检测任务
   */
  async CreateBillingResourceInstanceHealthCheckTask(
    req: CreateBillingResourceInstanceHealthCheckTaskRequest,
    cb?: (error: string, rep: CreateBillingResourceInstanceHealthCheckTaskResponse) => void
  ): Promise<CreateBillingResourceInstanceHealthCheckTaskResponse> {
    return this.request("CreateBillingResourceInstanceHealthCheckTask", req, cb)
  }

  /**
   * 删除模型
   */
  async DeleteTrainingModel(
    req: DeleteTrainingModelRequest,
    cb?: (error: string, rep: DeleteTrainingModelResponse) => void
  ): Promise<DeleteTrainingModelResponse> {
    return this.request("DeleteTrainingModel", req, cb)
  }

  /**
   * 释放按量计费的纳管节点
   */
  async ReleaseBillingPostpaidSWInstances(
    req: ReleaseBillingPostpaidSWInstancesRequest,
    cb?: (error: string, rep: ReleaseBillingPostpaidSWInstancesResponse) => void
  ): Promise<ReleaseBillingPostpaidSWInstancesResponse> {
    return this.request("ReleaseBillingPostpaidSWInstances", req, cb)
  }

  /**
   * 更新第三方资源组独立容器网络配置
   */
  async ModifyBillingResourceGroupContainerNetwork(
    req: ModifyBillingResourceGroupContainerNetworkRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupContainerNetworkResponse) => void
  ): Promise<ModifyBillingResourceGroupContainerNetworkResponse> {
    return this.request("ModifyBillingResourceGroupContainerNetwork", req, cb)
  }

  /**
   * 删除评测项
   */
  async DeleteEvaluationSet(
    req: DeleteEvaluationSetRequest,
    cb?: (error: string, rep: DeleteEvaluationSetResponse) => void
  ): Promise<DeleteEvaluationSetResponse> {
    return this.request("DeleteEvaluationSet", req, cb)
  }

  /**
   * 删除挂载限制。注意：删除挂载限制后，该存储对应的所有数据源也会被删除
   */
  async DeleteMountLimit(
    req: DeleteMountLimitRequest,
    cb?: (error: string, rep: DeleteMountLimitResponse) => void
  ): Promise<DeleteMountLimitResponse> {
    return this.request("DeleteMountLimit", req, cb)
  }

  /**
   * 修改自定义角色的权限规则
   */
  async ModifyRoleAccessRules(
    req?: ModifyRoleAccessRulesRequest,
    cb?: (error: string, rep: ModifyRoleAccessRulesResponse) => void
  ): Promise<ModifyRoleAccessRulesResponse> {
    return this.request("ModifyRoleAccessRules", req, cb)
  }

  /**
   * 获取指标调试待评测服务响应：获取异步结果
   */
  async DescribeEvaluationJudgeAdjustmentAsyncResponse(
    req: DescribeEvaluationJudgeAdjustmentAsyncResponseRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeAdjustmentAsyncResponseResponse) => void
  ): Promise<DescribeEvaluationJudgeAdjustmentAsyncResponseResponse> {
    return this.request("DescribeEvaluationJudgeAdjustmentAsyncResponse", req, cb)
  }

  /**
   * 编辑性能评测任务最终指标配置
   */
  async ModifyPerformanceEvaluationConclusionConfig(
    req: ModifyPerformanceEvaluationConclusionConfigRequest,
    cb?: (error: string, rep: ModifyPerformanceEvaluationConclusionConfigResponse) => void
  ): Promise<ModifyPerformanceEvaluationConclusionConfigResponse> {
    return this.request("ModifyPerformanceEvaluationConclusionConfig", req, cb)
  }

  /**
   * 获取有权限的资源组
   */
  async DescribeBillingPermissionResourceGroups(
    req: DescribeBillingPermissionResourceGroupsRequest,
    cb?: (error: string, rep: DescribeBillingPermissionResourceGroupsResponse) => void
  ): Promise<DescribeBillingPermissionResourceGroupsResponse> {
    return this.request("DescribeBillingPermissionResourceGroups", req, cb)
  }

  /**
   * 修改角色下用户的授权状态
   */
  async ModifyRoleUserGrant(
    req: ModifyRoleUserGrantRequest,
    cb?: (error: string, rep: ModifyRoleUserGrantResponse) => void
  ): Promise<ModifyRoleUserGrantResponse> {
    return this.request("ModifyRoleUserGrant", req, cb)
  }

  /**
   * 创建按量计费的资源组纳管节点
   */
  async CreateBillingPostpaidSWInstances(
    req: CreateBillingPostpaidSWInstancesRequest,
    cb?: (error: string, rep: CreateBillingPostpaidSWInstancesResponse) => void
  ): Promise<CreateBillingPostpaidSWInstancesResponse> {
    return this.request("CreateBillingPostpaidSWInstances", req, cb)
  }

  /**
   * 停止Notebook
   */
  async StopNotebook(
    req: StopNotebookRequest,
    cb?: (error: string, rep: StopNotebookResponse) => void
  ): Promise<StopNotebookResponse> {
    return this.request("StopNotebook", req, cb)
  }

  /**
   * 创建主观评测接口
   */
  async CreateSubjectiveEvaluation(
    req: CreateSubjectiveEvaluationRequest,
    cb?: (error: string, rep: CreateSubjectiveEvaluationResponse) => void
  ): Promise<CreateSubjectiveEvaluationResponse> {
    return this.request("CreateSubjectiveEvaluation", req, cb)
  }

  /**
   * 获取性能评测复用已有结果的执行记录候选结果
   */
  async DescribePerformanceEvaluationReuseCandidates(
    req: DescribePerformanceEvaluationReuseCandidatesRequest,
    cb?: (error: string, rep: DescribePerformanceEvaluationReuseCandidatesResponse) => void
  ): Promise<DescribePerformanceEvaluationReuseCandidatesResponse> {
    return this.request("DescribePerformanceEvaluationReuseCandidates", req, cb)
  }

  /**
   * 展示服务的调用信息
   */
  async DescribeModelServiceCallInfo(
    req: DescribeModelServiceCallInfoRequest,
    cb?: (error: string, rep: DescribeModelServiceCallInfoResponse) => void
  ): Promise<DescribeModelServiceCallInfoResponse> {
    return this.request("DescribeModelServiceCallInfo", req, cb)
  }

  /**
   * 停止客观评测接口
   */
  async StopObjectiveEvaluation(
    req: StopObjectiveEvaluationRequest,
    cb?: (error: string, rep: StopObjectiveEvaluationResponse) => void
  ): Promise<StopObjectiveEvaluationResponse> {
    return this.request("StopObjectiveEvaluation", req, cb)
  }

  /**
   * 训练任务列表
   */
  async DescribeTrainingTasks(
    req: DescribeTrainingTasksRequest,
    cb?: (error: string, rep: DescribeTrainingTasksResponse) => void
  ): Promise<DescribeTrainingTasksResponse> {
    return this.request("DescribeTrainingTasks", req, cb)
  }

  /**
   * 编辑主观评测接口
   */
  async ModifySubjectiveEvaluation(
    req: ModifySubjectiveEvaluationRequest,
    cb?: (error: string, rep: ModifySubjectiveEvaluationResponse) => void
  ): Promise<ModifySubjectiveEvaluationResponse> {
    return this.request("ModifySubjectiveEvaluation", req, cb)
  }

  /**
   * 获取任务式建模训练任务，Notebook，在线服务和批量预测任务的事件API
   */
  async DescribeEvents(
    req: DescribeEventsRequest,
    cb?: (error: string, rep: DescribeEventsResponse) => void
  ): Promise<DescribeEventsResponse> {
    return this.request("DescribeEvents", req, cb)
  }

  /**
   * 获取内置镜像列表
   */
  async DescribeBuildInImages(
    req: DescribeBuildInImagesRequest,
    cb?: (error: string, rep: DescribeBuildInImagesResponse) => void
  ): Promise<DescribeBuildInImagesResponse> {
    return this.request("DescribeBuildInImages", req, cb)
  }

  /**
   * 启动Notebook
   */
  async StartNotebook(
    req: StartNotebookRequest,
    cb?: (error: string, rep: StartNotebookResponse) => void
  ): Promise<StartNotebookResponse> {
    return this.request("StartNotebook", req, cb)
  }

  /**
   * 修改性能评测接口
   */
  async ModifyPerformanceEvaluation(
    req: ModifyPerformanceEvaluationRequest,
    cb?: (error: string, rep: ModifyPerformanceEvaluationResponse) => void
  ): Promise<ModifyPerformanceEvaluationResponse> {
    return this.request("ModifyPerformanceEvaluation", req, cb)
  }

  /**
   * 删除一个 AuthToken
   */
  async DeleteModelServiceAuthToken(
    req: DeleteModelServiceAuthTokenRequest,
    cb?: (error: string, rep: DeleteModelServiceAuthTokenResponse) => void
  ): Promise<DeleteModelServiceAuthTokenResponse> {
    return this.request("DeleteModelServiceAuthToken", req, cb)
  }

  /**
   * 获取数据源详情
   */
  async DescribeDataSource(
    req: DescribeDataSourceRequest,
    cb?: (error: string, rep: DescribeDataSourceResponse) => void
  ): Promise<DescribeDataSourceResponse> {
    return this.request("DescribeDataSource", req, cb)
  }

  /**
   * 获取角色下已授权的用户列表
   */
  async DescribeRoleUsers(
    req: DescribeRoleUsersRequest,
    cb?: (error: string, rep: DescribeRoleUsersResponse) => void
  ): Promise<DescribeRoleUsersResponse> {
    return this.request("DescribeRoleUsers", req, cb)
  }

  /**
   * 按已选模型返回模板清单、对比分组的执行记录候选与评测项指标选项；Models 与 ModelTemplateSelections 必须且只能填写一个
   */
  async DescribeEvaluationComparisonContext(
    req: DescribeEvaluationComparisonContextRequest,
    cb?: (error: string, rep: DescribeEvaluationComparisonContextResponse) => void
  ): Promise<DescribeEvaluationComparisonContextResponse> {
    return this.request("DescribeEvaluationComparisonContext", req, cb)
  }

  /**
     * 真实下单购买节点请至控制台！
此接口仅用于校验子账号添加资源组节点资格(CAM鉴权)；
支持场景(资源组添加节点);
     */
  async CreateBillingResourceInstance(
    req: CreateBillingResourceInstanceRequest,
    cb?: (error: string, rep: CreateBillingResourceInstanceResponse) => void
  ): Promise<CreateBillingResourceInstanceResponse> {
    return this.request("CreateBillingResourceInstance", req, cb)
  }

  /**
   * 获取客观评测草稿
   */
  async DescribeObjectiveEvaluationDraft(
    req: DescribeObjectiveEvaluationDraftRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationDraftResponse) => void
  ): Promise<DescribeObjectiveEvaluationDraftResponse> {
    return this.request("DescribeObjectiveEvaluationDraft", req, cb)
  }

  /**
   * 获取客观评测任务列表
   */
  async DescribeObjectiveEvaluations(
    req: DescribeObjectiveEvaluationsRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationsResponse) => void
  ): Promise<DescribeObjectiveEvaluationsResponse> {
    return this.request("DescribeObjectiveEvaluations", req, cb)
  }

  /**
   * 本接口（DescribeAnnotatedTaskList）用于查询用户标注任务详细信息列表；支持各种过滤条件；
   */
  async DescribeAnnotatedTaskList(
    req: DescribeAnnotatedTaskListRequest,
    cb?: (error: string, rep: DescribeAnnotatedTaskListResponse) => void
  ): Promise<DescribeAnnotatedTaskListResponse> {
    return this.request("DescribeAnnotatedTaskList", req, cb)
  }

  /**
   * 启动模型训练任务
   */
  async StartTrainingTask(
    req: StartTrainingTaskRequest,
    cb?: (error: string, rep: StartTrainingTaskResponse) => void
  ): Promise<StartTrainingTaskResponse> {
    return this.request("StartTrainingTask", req, cb)
  }

  /**
   * 创建数据集
   */
  async CreateDataset(
    req: CreateDatasetRequest,
    cb?: (error: string, rep: CreateDatasetResponse) => void
  ): Promise<CreateDatasetResponse> {
    return this.request("CreateDataset", req, cb)
  }

  /**
   * 获取已上传文件解析后的指标配置
   */
  async DescribeUploadedAggregatedMetricsConfig(
    req: DescribeUploadedAggregatedMetricsConfigRequest,
    cb?: (error: string, rep: DescribeUploadedAggregatedMetricsConfigResponse) => void
  ): Promise<DescribeUploadedAggregatedMetricsConfigResponse> {
    return this.request("DescribeUploadedAggregatedMetricsConfig", req, cb)
  }

  /**
   * 获取打分页面的信息
   */
  async DescribeScoringDetail(
    req: DescribeScoringDetailRequest,
    cb?: (error: string, rep: DescribeScoringDetailResponse) => void
  ): Promise<DescribeScoringDetailResponse> {
    return this.request("DescribeScoringDetail", req, cb)
  }

  /**
   * 编辑待评测模型服务配置；按供应商编辑与单独编辑模型互斥，Supplier 与 ModelInfo 必须且只能填写一个
   */
  async ModifyEvaluationModelInfo(
    req: ModifyEvaluationModelInfoRequest,
    cb?: (error: string, rep: ModifyEvaluationModelInfoResponse) => void
  ): Promise<ModifyEvaluationModelInfoResponse> {
    return this.request("ModifyEvaluationModelInfo", req, cb)
  }

  /**
   * 上报训练自定义指标
   */
  async PushTrainingMetrics(
    req: PushTrainingMetricsRequest,
    cb?: (error: string, rep: PushTrainingMetricsResponse) => void
  ): Promise<PushTrainingMetricsResponse> {
    return this.request("PushTrainingMetrics", req, cb)
  }

  /**
   * 获取上传指标配置COS临时目录凭证
   */
  async DescribeDatasetMetricsFilesCredential(
    req: DescribeDatasetMetricsFilesCredentialRequest,
    cb?: (error: string, rep: DescribeDatasetMetricsFilesCredentialResponse) => void
  ): Promise<DescribeDatasetMetricsFilesCredentialResponse> {
    return this.request("DescribeDatasetMetricsFilesCredential", req, cb)
  }

  /**
   * 获取评测模板
   */
  async DescribeEvaluationTemplateList(
    req: DescribeEvaluationTemplateListRequest,
    cb?: (error: string, rep: DescribeEvaluationTemplateListResponse) => void
  ): Promise<DescribeEvaluationTemplateListResponse> {
    return this.request("DescribeEvaluationTemplateList", req, cb)
  }

  /**
   * 模型版本列表
   */
  async DescribeTrainingModelVersions(
    req: DescribeTrainingModelVersionsRequest,
    cb?: (error: string, rep: DescribeTrainingModelVersionsResponse) => void
  ): Promise<DescribeTrainingModelVersionsResponse> {
    return this.request("DescribeTrainingModelVersions", req, cb)
  }

  /**
   * 获取角色列表
   */
  async DescribeRoles(
    req: DescribeRolesRequest,
    cb?: (error: string, rep: DescribeRolesResponse) => void
  ): Promise<DescribeRolesResponse> {
    return this.request("DescribeRoles", req, cb)
  }

  /**
   * 获取已上传的指标配置文件
   */
  async DescribeUploadedDatasetMetricsFiles(
    req: DescribeUploadedDatasetMetricsFilesRequest,
    cb?: (error: string, rep: DescribeUploadedDatasetMetricsFilesResponse) => void
  ): Promise<DescribeUploadedDatasetMetricsFilesResponse> {
    return this.request("DescribeUploadedDatasetMetricsFiles", req, cb)
  }

  /**
   * 修改评测整体指标权重
   */
  async ModifyObjectiveEvaluationMetricsWeights(
    req: ModifyObjectiveEvaluationMetricsWeightsRequest,
    cb?: (error: string, rep: ModifyObjectiveEvaluationMetricsWeightsResponse) => void
  ): Promise<ModifyObjectiveEvaluationMetricsWeightsResponse> {
    return this.request("ModifyObjectiveEvaluationMetricsWeights", req, cb)
  }

  /**
   * 释放资源组节点; 适用场景：运行中和异常状态的节点
   */
  async DestroyBillingResource(
    req: DestroyBillingResourceRequest,
    cb?: (error: string, rep: DestroyBillingResourceResponse) => void
  ): Promise<DestroyBillingResourceResponse> {
    return this.request("DestroyBillingResource", req, cb)
  }

  /**
   * 用于创建、发布一个新的模型服务
   */
  async CreateModelService(
    req: CreateModelServiceRequest,
    cb?: (error: string, rep: CreateModelServiceResponse) => void
  ): Promise<CreateModelServiceResponse> {
    return this.request("CreateModelService", req, cb)
  }

  /**
   * 删除评测任务配置
   */
  async DeleteEvaluationCustomSpec(
    req: DeleteEvaluationCustomSpecRequest,
    cb?: (error: string, rep: DeleteEvaluationCustomSpecResponse) => void
  ): Promise<DeleteEvaluationCustomSpecResponse> {
    return this.request("DeleteEvaluationCustomSpec", req, cb)
  }

  /**
   * 获取指标配置详情（根据指标配置ID）
   */
  async DescribeEvaluationDatasetMetrics(
    req: DescribeEvaluationDatasetMetricsRequest,
    cb?: (error: string, rep: DescribeEvaluationDatasetMetricsResponse) => void
  ): Promise<DescribeEvaluationDatasetMetricsResponse> {
    return this.request("DescribeEvaluationDatasetMetrics", req, cb)
  }

  /**
   * 获取任务式建模训练任务，Notebook，在线服务和批量预测任务的日志API
   */
  async DescribeLogs(
    req: DescribeLogsRequest,
    cb?: (error: string, rep: DescribeLogsResponse) => void
  ): Promise<DescribeLogsResponse> {
    return this.request("DescribeLogs", req, cb)
  }

  /**
   * 跨账号检索分析日志
   */
  async DescribeCrossAccountLogs(
    req: DescribeCrossAccountLogsRequest,
    cb?: (error: string, rep: DescribeCrossAccountLogsResponse) => void
  ): Promise<DescribeCrossAccountLogsResponse> {
    return this.request("DescribeCrossAccountLogs", req, cb)
  }

  /**
   * 查询数据集列表
   */
  async DescribeDatasets(
    req: DescribeDatasetsRequest,
    cb?: (error: string, rep: DescribeDatasetsResponse) => void
  ): Promise<DescribeDatasetsResponse> {
    return this.request("DescribeDatasets", req, cb)
  }

  /**
   * 查询资源组节点运行中的任务
   */
  async DescribeBillingResourceInstanceRunningJobs(
    req: DescribeBillingResourceInstanceRunningJobsRequest,
    cb?: (error: string, rep: DescribeBillingResourceInstanceRunningJobsResponse) => void
  ): Promise<DescribeBillingResourceInstanceRunningJobsResponse> {
    return this.request("DescribeBillingResourceInstanceRunningJobs", req, cb)
  }

  /**
   * 删除已上传的聚合指标配置文件
   */
  async DeleteUploadedAggregatedMetricsFile(
    req: DeleteUploadedAggregatedMetricsFileRequest,
    cb?: (error: string, rep: DeleteUploadedAggregatedMetricsFileResponse) => void
  ): Promise<DeleteUploadedAggregatedMetricsFileResponse> {
    return this.request("DeleteUploadedAggregatedMetricsFile", req, cb)
  }

  /**
   * 用于更新模型服务
   */
  async ModifyModelService(
    req: ModifyModelServiceRequest,
    cb?: (error: string, rep: ModifyModelServiceResponse) => void
  ): Promise<ModifyModelServiceResponse> {
    return this.request("ModifyModelService", req, cb)
  }

  /**
   * 列取访问权限规则列表
   */
  async DescribeAccessRules(
    req: DescribeAccessRulesRequest,
    cb?: (error: string, rep: DescribeAccessRulesResponse) => void
  ): Promise<DescribeAccessRulesResponse> {
    return this.request("DescribeAccessRules", req, cb)
  }

  /**
   * 训练任务详情
   */
  async DescribeTrainingTask(
    req: DescribeTrainingTaskRequest,
    cb?: (error: string, rep: DescribeTrainingTaskResponse) => void
  ): Promise<DescribeTrainingTaskResponse> {
    return this.request("DescribeTrainingTask", req, cb)
  }

  /**
   * 停止模型加速任务
   */
  async StopModelAccelerateTask(
    req: StopModelAccelerateTaskRequest,
    cb?: (error: string, rep: StopModelAccelerateTaskResponse) => void
  ): Promise<StopModelAccelerateTaskResponse> {
    return this.request("StopModelAccelerateTask", req, cb)
  }

  /**
   * 获取可纳管实例
   */
  async DescribeAvailableSWInstances(
    req: DescribeAvailableSWInstancesRequest,
    cb?: (error: string, rep: DescribeAvailableSWInstancesResponse) => void
  ): Promise<DescribeAvailableSWInstancesResponse> {
    return this.request("DescribeAvailableSWInstances", req, cb)
  }

  /**
   * 按执行记录、模型下标和评测项指标范围查询对比取值；任一执行记录不存在、无权限或模型下标越界时整体失败，不返回部分结果
   */
  async DescribeEvaluationComparisonResults(
    req: DescribeEvaluationComparisonResultsRequest,
    cb?: (error: string, rep: DescribeEvaluationComparisonResultsResponse) => void
  ): Promise<DescribeEvaluationComparisonResultsResponse> {
    return this.request("DescribeEvaluationComparisonResults", req, cb)
  }

  /**
   * 该接口用于查询内置镜像列表
   */
  async DescribePresetImageList(
    req: DescribePresetImageListRequest,
    cb?: (error: string, rep: DescribePresetImageListResponse) => void
  ): Promise<DescribePresetImageListResponse> {
    return this.request("DescribePresetImageList", req, cb)
  }

  /**
   * 删除评测打分模板
   */
  async DeleteEvaluationJudgeTemplate(
    req: DeleteEvaluationJudgeTemplateRequest,
    cb?: (error: string, rep: DeleteEvaluationJudgeTemplateResponse) => void
  ): Promise<DeleteEvaluationJudgeTemplateResponse> {
    return this.request("DeleteEvaluationJudgeTemplate", req, cb)
  }

  /**
   * 删除资源组，支持场景：资源组下节点不存在部署中，运行中，释放中状态
   */
  async DeleteBillingResourceGroup(
    req: DeleteBillingResourceGroupRequest,
    cb?: (error: string, rep: DeleteBillingResourceGroupResponse) => void
  ): Promise<DeleteBillingResourceGroupResponse> {
    return this.request("DeleteBillingResourceGroup", req, cb)
  }

  /**
   * 查询资源组列表
   */
  async DescribeBillingResourceGroups(
    req: DescribeBillingResourceGroupsRequest,
    cb?: (error: string, rep: DescribeBillingResourceGroupsResponse) => void
  ): Promise<DescribeBillingResourceGroupsResponse> {
    return this.request("DescribeBillingResourceGroups", req, cb)
  }

  /**
   * 查询基线标准模型能力对比的入口概览；不分页，统计和模型摘要覆盖调用方有读取权限的全部可对比基线，只统计类别为 QUALITY 或 EFFICIENCY 的基线
   */
  async DescribeBaselineComparisonOverview(
    req: DescribeBaselineComparisonOverviewRequest,
    cb?: (error: string, rep: DescribeBaselineComparisonOverviewResponse) => void
  ): Promise<DescribeBaselineComparisonOverviewResponse> {
    return this.request("DescribeBaselineComparisonOverview", req, cb)
  }

  /**
   * 获取聚合指标配置文件上传密钥
   */
  async DescribeAggregatedMetricsFilesCredential(
    req: DescribeAggregatedMetricsFilesCredentialRequest,
    cb?: (error: string, rep: DescribeAggregatedMetricsFilesCredentialResponse) => void
  ): Promise<DescribeAggregatedMetricsFilesCredentialResponse> {
    return this.request("DescribeAggregatedMetricsFilesCredential", req, cb)
  }

  /**
   * 删除评测模板
   */
  async DeleteEvaluationTemplate(
    req: DeleteEvaluationTemplateRequest,
    cb?: (error: string, rep: DeleteEvaluationTemplateResponse) => void
  ): Promise<DeleteEvaluationTemplateResponse> {
    return this.request("DeleteEvaluationTemplate", req, cb)
  }

  /**
   * 删除任务式建模训练任务，Notebook，在线服务和批量预测任务日志导出任务API
   */
  async DeleteExport(
    req: DeleteExportRequest,
    cb?: (error: string, rep: DeleteExportResponse) => void
  ): Promise<DeleteExportResponse> {
    return this.request("DeleteExport", req, cb)
  }

  /**
   * 获取评测结果
   */
  async DescribeEvaluationSummaries(
    req: DescribeEvaluationSummariesRequest,
    cb?: (error: string, rep: DescribeEvaluationSummariesResponse) => void
  ): Promise<DescribeEvaluationSummariesResponse> {
    return this.request("DescribeEvaluationSummaries", req, cb)
  }

  /**
   * 按 BY_SUPPLIER 或 BY_MODEL 查询待评测模型服务配置；响应不返回鉴权值
   */
  async DescribeEvaluationModelInfoList(
    req: DescribeEvaluationModelInfoListRequest,
    cb?: (error: string, rep: DescribeEvaluationModelInfoListResponse) => void
  ): Promise<DescribeEvaluationModelInfoListResponse> {
    return this.request("DescribeEvaluationModelInfoList", req, cb)
  }

  /**
   * 创建客观评测接口
   */
  async CreateObjectiveEvaluation(
    req: CreateObjectiveEvaluationRequest,
    cb?: (error: string, rep: CreateObjectiveEvaluationResponse) => void
  ): Promise<CreateObjectiveEvaluationResponse> {
    return this.request("CreateObjectiveEvaluation", req, cb)
  }

  /**
   * 修改客观评测名称
   */
  async ModifyObjectiveEvaluationName(
    req: ModifyObjectiveEvaluationNameRequest,
    cb?: (error: string, rep: ModifyObjectiveEvaluationNameResponse) => void
  ): Promise<ModifyObjectiveEvaluationNameResponse> {
    return this.request("ModifyObjectiveEvaluationName", req, cb)
  }

  /**
   * 获取内置评测集
   */
  async DescribeEvaluationBuiltInDatasets(
    req: DescribeEvaluationBuiltInDatasetsRequest,
    cb?: (error: string, rep: DescribeEvaluationBuiltInDatasetsResponse) => void
  ): Promise<DescribeEvaluationBuiltInDatasetsResponse> {
    return this.request("DescribeEvaluationBuiltInDatasets", req, cb)
  }

  /**
   * 修改一个 AuthToken
   */
  async ModifyModelServiceAuthToken(
    req: ModifyModelServiceAuthTokenRequest,
    cb?: (error: string, rep: ModifyModelServiceAuthTokenResponse) => void
  ): Promise<ModifyModelServiceAuthTokenResponse> {
    return this.request("ModifyModelServiceAuthToken", req, cb)
  }

  /**
   * 创建纳管预检查任务
   */
  async CreateBillingInstanceSemiCheckTask(
    req: CreateBillingInstanceSemiCheckTaskRequest,
    cb?: (error: string, rep: CreateBillingInstanceSemiCheckTaskResponse) => void
  ): Promise<CreateBillingInstanceSemiCheckTaskResponse> {
    return this.request("CreateBillingInstanceSemiCheckTask", req, cb)
  }

  /**
   * 批量查询子账号Linux用户信息
   */
  async DescribeSubAccountLinuxUserInfos(
    req: DescribeSubAccountLinuxUserInfosRequest,
    cb?: (error: string, rep: DescribeSubAccountLinuxUserInfosResponse) => void
  ): Promise<DescribeSubAccountLinuxUserInfosResponse> {
    return this.request("DescribeSubAccountLinuxUserInfos", req, cb)
  }

  /**
   * 获取主观评测任务列表
   */
  async DescribeSubjectiveEvaluations(
    req: DescribeSubjectiveEvaluationsRequest,
    cb?: (error: string, rep: DescribeSubjectiveEvaluationsResponse) => void
  ): Promise<DescribeSubjectiveEvaluationsResponse> {
    return this.request("DescribeSubjectiveEvaluations", req, cb)
  }

  /**
   * 获取挂载限制列表
   */
  async DescribeMountLimits(
    req: DescribeMountLimitsRequest,
    cb?: (error: string, rep: DescribeMountLimitsResponse) => void
  ): Promise<DescribeMountLimitsResponse> {
    return this.request("DescribeMountLimits", req, cb)
  }

  /**
   * 创建自定义角色
   */
  async CreateRole(
    req: CreateRoleRequest,
    cb?: (error: string, rep: CreateRoleResponse) => void
  ): Promise<CreateRoleResponse> {
    return this.request("CreateRole", req, cb)
  }

  /**
   * 修改资源组空间内编辑开关
   */
  async ModifyBillingResourceGroupSpaceEditEnabled(
    req: ModifyBillingResourceGroupSpaceEditEnabledRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupSpaceEditEnabledResponse) => void
  ): Promise<ModifyBillingResourceGroupSpaceEditEnabledResponse> {
    return this.request("ModifyBillingResourceGroupSpaceEditEnabled", req, cb)
  }

  /**
   * 获取评测项
   */
  async DescribeEvaluationSetList(
    req: DescribeEvaluationSetListRequest,
    cb?: (error: string, rep: DescribeEvaluationSetListResponse) => void
  ): Promise<DescribeEvaluationSetListResponse> {
    return this.request("DescribeEvaluationSetList", req, cb)
  }

  /**
   * 删除数据集
   */
  async DeleteDataset(
    req: DeleteDatasetRequest,
    cb?: (error: string, rep: DeleteDatasetResponse) => void
  ): Promise<DeleteDatasetResponse> {
    return this.request("DeleteDataset", req, cb)
  }

  /**
   * 创建模型训练任务
   */
  async CreateTrainingTask(
    req: CreateTrainingTaskRequest,
    cb?: (error: string, rep: CreateTrainingTaskResponse) => void
  ): Promise<CreateTrainingTaskResponse> {
    return this.request("CreateTrainingTask", req, cb)
  }

  /**
   * 更新空间用户列表
   */
  async ModifyWorkspaceMembers(
    req: ModifyWorkspaceMembersRequest,
    cb?: (error: string, rep: ModifyWorkspaceMembersResponse) => void
  ): Promise<ModifyWorkspaceMembersResponse> {
    return this.request("ModifyWorkspaceMembers", req, cb)
  }

  /**
   * 获取指标调试的异步打分：创建异步请求
   */
  async DescribeEvaluationJudgeAdjustmentScore(
    req: DescribeEvaluationJudgeAdjustmentScoreRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeAdjustmentScoreResponse) => void
  ): Promise<DescribeEvaluationJudgeAdjustmentScoreResponse> {
    return this.request("DescribeEvaluationJudgeAdjustmentScore", req, cb)
  }

  /**
   * 修改服务鉴权配置
   */
  async ModifyModelServiceAuthorization(
    req: ModifyModelServiceAuthorizationRequest,
    cb?: (error: string, rep: ModifyModelServiceAuthorizationResponse) => void
  ): Promise<ModifyModelServiceAuthorizationResponse> {
    return this.request("ModifyModelServiceAuthorization", req, cb)
  }

  /**
   * 编辑评测项
   */
  async ModifyEvaluationSet(
    req: ModifyEvaluationSetRequest,
    cb?: (error: string, rep: ModifyEvaluationSetResponse) => void
  ): Promise<ModifyEvaluationSetResponse> {
    return this.request("ModifyEvaluationSet", req, cb)
  }

  /**
   * 训练任务pod列表
   */
  async DescribeTrainingTaskPods(
    req: DescribeTrainingTaskPodsRequest,
    cb?: (error: string, rep: DescribeTrainingTaskPodsResponse) => void
  ): Promise<DescribeTrainingTaskPodsResponse> {
    return this.request("DescribeTrainingTaskPods", req, cb)
  }

  /**
     * 创建评测的数据集指标配置
备注：因为数据集可能含有15个指标，每个指标可能含有10个步骤，每个步骤可能最长可配置400000字符的脚本/打分模板。
因此需要单独创建每个数据集的配置，否则一个请求体可能装不下
     */
  async CreateEvaluationDatasetMetrics(
    req: CreateEvaluationDatasetMetricsRequest,
    cb?: (error: string, rep: CreateEvaluationDatasetMetricsResponse) => void
  ): Promise<CreateEvaluationDatasetMetricsResponse> {
    return this.request("CreateEvaluationDatasetMetrics", req, cb)
  }

  /**
   * 创建挂载限制
   */
  async UpdateMountLimit(
    req: UpdateMountLimitRequest,
    cb?: (error: string, rep: UpdateMountLimitResponse) => void
  ): Promise<UpdateMountLimitResponse> {
    return this.request("UpdateMountLimit", req, cb)
  }

  /**
   * 创建一个 AuthToken
   */
  async CreateModelServiceAuthToken(
    req: CreateModelServiceAuthTokenRequest,
    cb?: (error: string, rep: CreateModelServiceAuthTokenResponse) => void
  ): Promise<CreateModelServiceAuthTokenResponse> {
    return this.request("CreateModelServiceAuthToken", req, cb)
  }

  /**
   * 更新子账号Linux用户信息
   */
  async UpdateSubAccountLinuxUserInfo(
    req: UpdateSubAccountLinuxUserInfoRequest,
    cb?: (error: string, rep: UpdateSubAccountLinuxUserInfoResponse) => void
  ): Promise<UpdateSubAccountLinuxUserInfoResponse> {
    return this.request("UpdateSubAccountLinuxUserInfo", req, cb)
  }

  /**
   * 更新推理服务组流量分配
   */
  async ModifyServiceGroupWeights(
    req: ModifyServiceGroupWeightsRequest,
    cb?: (error: string, rep: ModifyServiceGroupWeightsResponse) => void
  ): Promise<ModifyServiceGroupWeightsResponse> {
    return this.request("ModifyServiceGroupWeights", req, cb)
  }

  /**
   * 停止主观评测接口
   */
  async StopSubjectiveEvaluation(
    req: StopSubjectiveEvaluationRequest,
    cb?: (error: string, rep: StopSubjectiveEvaluationResponse) => void
  ): Promise<StopSubjectiveEvaluationResponse> {
    return this.request("StopSubjectiveEvaluation", req, cb)
  }

  /**
   * 更新资源组资源出借范围、调度策略、回收策略
   */
  async ModifyBillingResourceGroupScheduleStrategy(
    req: ModifyBillingResourceGroupScheduleStrategyRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupScheduleStrategyResponse) => void
  ): Promise<ModifyBillingResourceGroupScheduleStrategyResponse> {
    return this.request("ModifyBillingResourceGroupScheduleStrategy", req, cb)
  }

  /**
   * 编辑评测模板
   */
  async ModifyEvaluationTemplate(
    req: ModifyEvaluationTemplateRequest,
    cb?: (error: string, rep: ModifyEvaluationTemplateResponse) => void
  ): Promise<ModifyEvaluationTemplateResponse> {
    return this.request("ModifyEvaluationTemplate", req, cb)
  }

  /**
   * 获取评测任务对应的所有评测指标
   */
  async DescribeEvaluationsMetrics(
    req: DescribeEvaluationsMetricsRequest,
    cb?: (error: string, rep: DescribeEvaluationsMetricsResponse) => void
  ): Promise<DescribeEvaluationsMetricsResponse> {
    return this.request("DescribeEvaluationsMetrics", req, cb)
  }

  /**
   * 获取性能评测结果下载链接
   */
  async DescribePerformanceEvaluationOutputs(
    req: DescribePerformanceEvaluationOutputsRequest,
    cb?: (error: string, rep: DescribePerformanceEvaluationOutputsResponse) => void
  ): Promise<DescribePerformanceEvaluationOutputsResponse> {
    return this.request("DescribePerformanceEvaluationOutputs", req, cb)
  }

  /**
   * 用于查询模型服务能否开启热更新
   */
  async DescribeModelServiceHotUpdated(
    req: DescribeModelServiceHotUpdatedRequest,
    cb?: (error: string, rep: DescribeModelServiceHotUpdatedResponse) => void
  ): Promise<DescribeModelServiceHotUpdatedResponse> {
    return this.request("DescribeModelServiceHotUpdated", req, cb)
  }

  /**
   * 保存镜像
   */
  async CreateNotebookImage(
    req: CreateNotebookImageRequest,
    cb?: (error: string, rep: CreateNotebookImageResponse) => void
  ): Promise<CreateNotebookImageResponse> {
    return this.request("CreateNotebookImage", req, cb)
  }

  /**
   * 更新资源组可用模块
   */
  async ModifyBillingResourceGroupEnableModels(
    req: ModifyBillingResourceGroupEnableModelsRequest,
    cb?: (error: string, rep: ModifyBillingResourceGroupEnableModelsResponse) => void
  ): Promise<ModifyBillingResourceGroupEnableModelsResponse> {
    return this.request("ModifyBillingResourceGroupEnableModels", req, cb)
  }

  /**
   * 获取指标调试的异步打分：获取异步结果
   */
  async DescribeEvaluationJudgeAdjustmentAsyncScore(
    req: DescribeEvaluationJudgeAdjustmentAsyncScoreRequest,
    cb?: (error: string, rep: DescribeEvaluationJudgeAdjustmentAsyncScoreResponse) => void
  ): Promise<DescribeEvaluationJudgeAdjustmentAsyncScoreResponse> {
    return this.request("DescribeEvaluationJudgeAdjustmentAsyncScore", req, cb)
  }

  /**
     * ## DescribeWorkspaceQuotaUsage 接口文档

### 接口描述
查询工作空间配额用量信息。该接口用于查询指定工作空间下某个子账号的配额使用情况，支持多种配额类型（CBS存储配额、Notebook开发机数量配额、托管按量资源规格限制）。

### 错误码

| 错误码 | 说明 |
|--------|------|
| InvalidParameterValue | 参数值无效（如必填参数为空、QuotaType不在枚举范围内） |
| FailedOperation.QueryDatabaseFail | 数据库查询失败 |

### 示例

**请求示例**：
```json
{
  "QuotaType": "Notebook",
  "SupervisorUin": "100012345678",
  "SupervisorSubUin": "100012345679",
  "TiProjectId": "ti-proj-123456"
}
```

**响应示例**：
```json
{
  "QuotaType": "Notebook",
  "QuotaEnabled": true,
  "TotalQuota": 10,
  "UsedQuota": 3,
}
```
     */
  async DescribeWorkspaceQuotaUsage(
    req: DescribeWorkspaceQuotaUsageRequest,
    cb?: (error: string, rep: DescribeWorkspaceQuotaUsageResponse) => void
  ): Promise<DescribeWorkspaceQuotaUsageResponse> {
    return this.request("DescribeWorkspaceQuotaUsage", req, cb)
  }

  /**
   * 查询模型优化任务详情
   */
  async DescribeModelAccelerateTask(
    req: DescribeModelAccelerateTaskRequest,
    cb?: (error: string, rep: DescribeModelAccelerateTaskResponse) => void
  ): Promise<DescribeModelAccelerateTaskResponse> {
    return this.request("DescribeModelAccelerateTask", req, cb)
  }

  /**
   * 获取跨账号日志集列表
   */
  async DescribeCrossAccountLogsets(
    req: DescribeCrossAccountLogsetsRequest,
    cb?: (error: string, rep: DescribeCrossAccountLogsetsResponse) => void
  ): Promise<DescribeCrossAccountLogsetsResponse> {
    return this.request("DescribeCrossAccountLogsets", req, cb)
  }

  /**
   * 根据服务id删除模型服务
   */
  async DeleteModelService(
    req: DeleteModelServiceRequest,
    cb?: (error: string, rep: DeleteModelServiceResponse) => void
  ): Promise<DeleteModelServiceResponse> {
    return this.request("DeleteModelService", req, cb)
  }

  /**
   * 更新数据源
   */
  async UpdateDataSource(
    req: UpdateDataSourceRequest,
    cb?: (error: string, rep: UpdateDataSourceResponse) => void
  ): Promise<UpdateDataSourceResponse> {
    return this.request("UpdateDataSource", req, cb)
  }

  /**
   * 更新训练任务的调度策略
   */
  async ModifyTrainingTaskSchedulingPolicy(
    req: ModifyTrainingTaskSchedulingPolicyRequest,
    cb?: (error: string, rep: ModifyTrainingTaskSchedulingPolicyResponse) => void
  ): Promise<ModifyTrainingTaskSchedulingPolicyResponse> {
    return this.request("ModifyTrainingTaskSchedulingPolicy", req, cb)
  }

  /**
   * 获取客观评测模型推理输出
   */
  async DescribeObjectiveEvaluationOutputs(
    req: DescribeObjectiveEvaluationOutputsRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationOutputsResponse) => void
  ): Promise<DescribeObjectiveEvaluationOutputsResponse> {
    return this.request("DescribeObjectiveEvaluationOutputs", req, cb)
  }

  /**
   * 删除主观评测接口
   */
  async DeleteSubjectiveEvaluation(
    req: DeleteSubjectiveEvaluationRequest,
    cb?: (error: string, rep: DeleteSubjectiveEvaluationResponse) => void
  ): Promise<DeleteSubjectiveEvaluationResponse> {
    return this.request("DeleteSubjectiveEvaluation", req, cb)
  }

  /**
   * 获取客观评测推理进度
   */
  async DescribeObjectiveEvaluationProgress(
    req: DescribeObjectiveEvaluationProgressRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationProgressResponse) => void
  ): Promise<DescribeObjectiveEvaluationProgressResponse> {
    return this.request("DescribeObjectiveEvaluationProgress", req, cb)
  }

  /**
   * 获取自动评测整体指标
   */
  async DescribeObjectiveEvaluationMetrics(
    req: DescribeObjectiveEvaluationMetricsRequest,
    cb?: (error: string, rep: DescribeObjectiveEvaluationMetricsResponse) => void
  ): Promise<DescribeObjectiveEvaluationMetricsResponse> {
    return this.request("DescribeObjectiveEvaluationMetrics", req, cb)
  }

  /**
   * 创建资源组
   */
  async CreateBillingResourceGroup(
    req: CreateBillingResourceGroupRequest,
    cb?: (error: string, rep: CreateBillingResourceGroupResponse) => void
  ): Promise<CreateBillingResourceGroupResponse> {
    return this.request("CreateBillingResourceGroup", req, cb)
  }

  /**
   * 删除训练任务
   */
  async DeleteTrainingTask(
    req: DeleteTrainingTaskRequest,
    cb?: (error: string, rep: DeleteTrainingTaskResponse) => void
  ): Promise<DeleteTrainingTaskResponse> {
    return this.request("DeleteTrainingTask", req, cb)
  }

  /**
   * 获取该子用户上一次的模型对比情况，包括所选的任务，以及对应任务包含的模型、CFS评测集/开源数据集
   */
  async DescribeLatestComparisonEvaluations(
    req: DescribeLatestComparisonEvaluationsRequest,
    cb?: (error: string, rep: DescribeLatestComparisonEvaluationsResponse) => void
  ): Promise<DescribeLatestComparisonEvaluationsResponse> {
    return this.request("DescribeLatestComparisonEvaluations", req, cb)
  }

  /**
   * 获取主观评测模型推理输出
   */
  async DescribeSubjectiveEvaluationOutputs(
    req: DescribeSubjectiveEvaluationOutputsRequest,
    cb?: (error: string, rep: DescribeSubjectiveEvaluationOutputsResponse) => void
  ): Promise<DescribeSubjectiveEvaluationOutputsResponse> {
    return this.request("DescribeSubjectiveEvaluationOutputs", req, cb)
  }

  /**
   * 查询平台镜像信息
   */
  async DescribePlatformImages(
    req: DescribePlatformImagesRequest,
    cb?: (error: string, rep: DescribePlatformImagesResponse) => void
  ): Promise<DescribePlatformImagesResponse> {
    return this.request("DescribePlatformImages", req, cb)
  }

  /**
   * 修改自定义角色
   */
  async ModifyRole(
    req: ModifyRoleRequest,
    cb?: (error: string, rep: ModifyRoleResponse) => void
  ): Promise<ModifyRoleResponse> {
    return this.request("ModifyRole", req, cb)
  }

  /**
   * 查询资源组节点列表
   */
  async DescribeBillingResourceGroup(
    req: DescribeBillingResourceGroupRequest,
    cb?: (error: string, rep: DescribeBillingResourceGroupResponse) => void
  ): Promise<DescribeBillingResourceGroupResponse> {
    return this.request("DescribeBillingResourceGroup", req, cb)
  }

  /**
   * 删除客观评测接口
   */
  async DeleteObjectiveEvaluation(
    req: DeleteObjectiveEvaluationRequest,
    cb?: (error: string, rep: DeleteObjectiveEvaluationResponse) => void
  ): Promise<DeleteObjectiveEvaluationResponse> {
    return this.request("DeleteObjectiveEvaluation", req, cb)
  }

  /**
   * 删除模型版本
   */
  async DeleteTrainingModelVersion(
    req: DeleteTrainingModelVersionRequest,
    cb?: (error: string, rep: DeleteTrainingModelVersionResponse) => void
  ): Promise<DeleteTrainingModelVersionResponse> {
    return this.request("DeleteTrainingModelVersion", req, cb)
  }

  /**
     * 已废弃，收敛到统一接口

查询推理镜像模板
     */
  async DescribeInferTemplates(
    req?: DescribeInferTemplatesRequest,
    cb?: (error: string, rep: DescribeInferTemplatesResponse) => void
  ): Promise<DescribeInferTemplatesResponse> {
    return this.request("DescribeInferTemplates", req, cb)
  }

  /**
   * 创建性能评测接口
   */
  async CreatePerformanceEvaluation(
    req: CreatePerformanceEvaluationRequest,
    cb?: (error: string, rep: CreatePerformanceEvaluationResponse) => void
  ): Promise<CreatePerformanceEvaluationResponse> {
    return this.request("CreatePerformanceEvaluation", req, cb)
  }

  /**
     * # DescribeWorkspaceQuotas 接口文档

## 接口描述

查询指定工作空间下的配额配置和配额列表。该接口用于获取主账号在某个工作空间下的配额管理配置，包括是否启用配额管理、默认配额值以及针对子账号或用户组的具体配额分配情况。

支持三种配额类型：
- **CBS**：CBS存储配额管理
- **Notebook**：开发机数量配额管理
- **PostPaySpec**：托管按量资源规格限制



## 请求参数

### 公共参数（HTTP Header）
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| X-TC-Uin | string | 是 | 主账号Uin |
| X-TC-ProjectId | uint32 | 是 | 工作空间ID |

### 请求体参数
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| QuotaType | string | 是 | 配额类型，可选值：<br>- `CBS`：CBS存储配额<br>- `Notebook`：开发机数量配额<br>- `PostPaySpec`：托管按量资源规格限制 |

## 响应参数

| 参数名 | 类型 | 描述 |
|--------|------|------|
| QuotaType | string | 配额类型 |
| QuotaEnabled | bool | 是否启用配额管理功能 |
| DefaultQuota | WorkspaceQuota | 默认配额配置（当QuotaEnabled为false时为空对象） |
| Quotas | ][WorkspaceQuota | 配额列表，包含所有子账号或用户组的配额配置（仅当QuotaEnabled为true时返回） |

### WorkspaceQuota

| 参数名 | 类型 | 描述 |
|--------|------|------|
| Id | string | 配额ID，格式：<br>- 用户配额：`{quota_type}-{uin}-{subuin}-{TiProjectId}`<br>- 用户组配额：`{quota_type}-{uin}-{groupid}-{TiProjectId}`<br>- 默认配额：`{quota_type}-{uin}-default-{TiProjectId}` |
| QuotaType | string | 配额类型 |
| Uin | string | 主账号Uin |
| SubUin | string | 子账号Uin（当TargetType为USER时有值） |
| SubUinName | string | 子账号名称（当TargetType为USER时有值） |
| QuotaValue | uint32 | 配额值：<br>- CBS：容量（GiB），默认100，范围10-10000<br>- Notebook：数量（个），默认1，范围1-999<br>- PostPaySpec：无意义，关注QuotaData字段 |
| QuotaData | []string | 配额数据（JSON数组格式）：<br>- 当QuotaType为PostPaySpec时，存储允许使用的规格ID列表 |
| TargetType | string | 配额目标类型：<br>- `USER`：用户配额<br>- `USER_GROUP`：用户组配额 |
| GroupId | string | 用户组ID（当TargetType为USER_GROUP时有值） |
| GroupName | string | 用户组名称（当TargetType为USER_GROUP时有值） |
| TiProjectId | string | 工作空间ID |

## 业务逻辑

1. **参数校验**：验证QuotaType参数是否合法
2. **查询配额配置**：根据主账号Uin、工作空间ID和配额类型查询配额配置
3. **配置不存在**：
   - 返回系统默认的配额启用状态和默认配额值
   - CBS默认启用，默认值100GiB
   - Notebook默认启用，默认值1个
   - PostPaySpec默认不启用
4. **配置存在但未启用**：
   - QuotaEnabled返回false
   - DefaultQuota返回空对象
   - Quotas不返回
5. **配置存在且已启用**：
   - QuotaEnabled返回true
   - DefaultQuota返回配置的默认配额值
   - Quotas返回所有子账号或用户组的配额列表
   - 自动反序列化QuotaData字段（JSON数组）

## 使用场景

1. **配额管理页面初始化**：获取当前工作空间的配额配置状态
2. **配额列表展示**：展示所有子账号或用户组的配额分配情况
3. **配额编辑前查询**：在修改配额前获取当前配置
4. **权限控制判断**：判断是否启用了配额管理功能

## 错误码

| 错误码 | 描述 | 解决方案 |
|--------|------|----------|
| InvalidParameterValue | 参数值错误 | 检查QuotaType参数是否为合法值（CBS/Notebook/PostPaySpec） |
| FailedOperation.QueryDatabaseFail | 数据库查询失败 | 稍后重试或联系管理员 |

## 请求示例

```json
{
  "QuotaType": "CBS"
}
```

**HTTP Header:**
```
X-TC-Uin: 100012345678
X-TC-ProjectId: 123456
```

## 响应示例

### 示例1：配额已启用且有配额列表

```json
{
  "QuotaType": "CBS",
  "QuotaEnabled": true,
  "DefaultQuota": {
    "Id": "CBS-100012345678-default-123456",
    "QuotaType": "CBS",
    "Uin": "100012345678",
    "SubUin": "",
    "SubUinName": "",
    "QuotaValue": 100,
    "QuotaData": [],
    "TargetType": "",
    "GroupId": "",
    "GroupName": "",
    "TiProjectId": "123456"
  },
  "Quotas": [
    {
      "Id": "CBS-100012345678-100012345679-123456",
      "QuotaType": "CBS",
      "Uin": "100012345678",
      "SubUin": "100012345679",
      "SubUinName": "张三",
      "QuotaValue": 200,
      "QuotaData": [],
      "TargetType": "USER",
      "GroupId": "",
      "GroupName": "",
      "TiProjectId": "123456"
    },
    {
      "Id": "CBS-100012345678-group001-123456",
      "QuotaType": "CBS",
      "Uin": "100012345678",
      "SubUin": "",
      "SubUinName": "",
      "QuotaValue": 500,
      "QuotaData": [],
      "TargetType": "USER_GROUP",
      "GroupId": "group001",
      "GroupName": "开发组",
      "TiProjectId": "123456"
    }
  ]
}
```

### 示例2：配额未启用

```json
{
  "QuotaType": "PostPaySpec",
  "QuotaEnabled": false,
  "DefaultQuota": {},
  "Quotas": []
}
```

### 示例3：PostPaySpec类型配额（带QuotaData）

```json
{
  "QuotaType": "PostPaySpec",
  "QuotaEnabled": true,
  "DefaultQuota": {
    "Id": "PostPaySpec-100012345678-default-123456",
    "QuotaType": "PostPaySpec",
    "Uin": "100012345678",
    "SubUin": "",
    "SubUinName": "",
    "QuotaValue": 0,
    "QuotaData": ["spec-001", "spec-002", "spec-003"],
    "TargetType": "",
    "GroupId": "",
    "GroupName": "",
    "TiProjectId": "123456"
  },
  "Quotas": [
    {
      "Id": "PostPaySpec-100012345678-100012345679-123456",
      "QuotaType": "PostPaySpec",
      "Uin": "100012345678",
      "SubUin": "100012345679",
      "SubUinName": "李四",
      "QuotaValue": 0,
      "QuotaData": ["spec-001", "spec-002"],
      "TargetType": "USER",
      "GroupId": "",
      "GroupName": "",
      "TiProjectId": "123456"
    }
  ]
}
```

## 注意事项

1. **配额继承规则**：
   - 如果子账号或用户组没有单独配置配额，则使用DefaultQuota的值
   - 用户组配额优先级高于默认配额，用户配额优先级最高

2. **QuotaData字段**：
   - 仅在QuotaType为PostPaySpec时有实际意义
   - 存储的是允许使用的规格ID列表
   - 其他类型的配额该字段为空数组

3. **TargetType字段**：
   - DefaultQuota的TargetType为空字符串
   - Quotas列表中的每个配额都有明确的TargetType

4. **配额值单位**：
   - CBS配额：GiB（1 GiB = 1024 MiB）
   - Notebook配额：个数

5. **性能优化**：
   - 接口会一次性返回所有配额列表，避免多次查询
   - 建议前端做好缓存，减少重复请求
     */
  async DescribeWorkspaceQuotas(
    req: DescribeWorkspaceQuotasRequest,
    cb?: (error: string, rep: DescribeWorkspaceQuotasResponse) => void
  ): Promise<DescribeWorkspaceQuotasResponse> {
    return this.request("DescribeWorkspaceQuotas", req, cb)
  }
}
