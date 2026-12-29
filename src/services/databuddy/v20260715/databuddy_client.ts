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
  ComputeAccessInfo,
  SearchResult,
  GetTagsRsp,
  CreateQueryRequest,
  GetFolderRsp,
  ListTagsRequest,
  ListWorkspaceGroupUsersRequest,
  ListQueryRunsRsp,
  Workflow,
  UpdateWorkspaceGroupsTagsResponse,
  ListSchemaNamesRsp,
  GetAssetTagsRequest,
  FetchOption,
  DeleteWorkflowResponse,
  QueryResultColumn,
  RevokeEntityPermissionResponse,
  DeleteLocationRsp,
  CreateTagValueInfo,
  UpdateWorkspaceResponse,
  GetLocationResponse,
  GrantEntityPermissionRequest,
  UpdateWorkspaceGroupsRolesResponse,
  DeleteWorkflowRequest,
  CreateSchemaRsp,
  TaskTypeNotebookExt,
  DeleteModelResponse,
  AttachAssetTagItem,
  UpdateTableRsp,
  CreateWorkspaceRsp,
  RerunWorkflowRunResponse,
  SemanticSkippedOfflineItem,
  Tag,
  WorkflowTriggerConfiguration,
  ListSchemasResponse,
  CreateWorkflowRequest,
  ListViewsResponse,
  ListVolumesRequest,
  DeleteModelRequest,
  CreateFileResponse,
  TaskSchedulingParameterBrief,
  AssetTagInfo,
  GetQueryRequest,
  Label,
  AttachTagInfo,
  UnbindWorkflowBundleResponse,
  UpdateConsoleGroupRsp,
  DeleteAnalysisSpaceRequest,
  CreateModelVersionRequest,
  UpdateWorkspaceGroupsTagsRsp,
  GetLocationRsp,
  DeleteConsoleGroupsRsp,
  PayInfoOpenAPI,
  GrantEntityPermissionRsp,
  DeleteWorkspaceResponse,
  GetModelResponse,
  TaskType,
  GetFolderResponse,
  WorkflowTaskNodeBrief,
  CreateWorkflowRsp,
  CreateTagValueResultItem,
  UpdateTableResponse,
  ListFilesRsp,
  RangePartitioning,
  ListLocationsRequest,
  GetCatalogRsp,
  ListWorkflowsResponse,
  CreateCatalogRsp,
  TagInfoResult,
  CreateAnalysisSpaceRequest,
  InnerWorkflowTaskRunIterationBrief,
  UpdateFolderResponse,
  RerunWorkflowRunRequest,
  TagValueItem,
  LabelBrief,
  CreateLocationRequest,
  CreateConsoleGroupRsp,
  Owner,
  ExportYamlRsp,
  ModelVersionInfo,
  GetQueryResponse,
  GetAnalysisSpaceResponse,
  GetSemanticModelRequest,
  AttachAssetTagResult,
  RunActionBrief,
  ListViewNamesRsp,
  ListWorkspaceGroupUsersRsp,
  CreateScheduledTaskRsp,
  GetAssetTagsRsp,
  GetWorkflowTaskRunRequest,
  AddWorkspaceUsersRequest,
  UpdateWorkspaceUsersTagsRsp,
  DeleteSchemaRsp,
  AnalysisSpaceResourceItem,
  DictItem,
  ListQueryRunsResponse,
  DeleteConsoleGroupsRequest,
  ListCatalogsRsp,
  GetWorkflowRequest,
  TruncatePartitioning,
  DeleteAnalysisSpaceRsp,
  ListAnalysisSpacesResponse,
  SimpleDimensionVO,
  UpdateSchemaResponse,
  CreateFileRequest,
  UpdateComputeResponse,
  SimpleMetricVO,
  DeleteScheduledTaskRsp,
  SessionStatusQueryItem,
  ListCatalogsResponse,
  GetSchemaRsp,
  RolePermission,
  GetModelVersionResponse,
  ListConsoleUsersRequest,
  UpdateModelResponse,
  UpdateTagsRsp,
  GetViewRequest,
  CreateSemanticModelRequest,
  StandardUserInfo,
  UpdateEntityPermissionResponse,
  UpdateWorkflowRsp,
  ListLocationsResponse,
  GetTablesResponse,
  GetSchemaRequest,
  DeleteComputeResponse,
  TagMaskPolicyBrief,
  UpdateScheduledTaskResponse,
  Schema,
  UpdateFolderRequest,
  DimensionSourceVO,
  UpdateViewRequest,
  DeleteAnalysisSpaceResponse,
  CreateCatalogResponse,
  DeleteConsoleGroupsResponse,
  InnerWorkflowTaskRun,
  GetSessionStatusRsp,
  QueryRun,
  UpdateWorkspaceGroupsRolesRequest,
  RemoveWorkspaceUsersRsp,
  DeleteVolumeResponse,
  MetaCollectTriggerConfig,
  UpdateWorkspaceRoleResult,
  Partitioning,
  DeleteFileRequest,
  GetCatalogResponse,
  QueryStorage,
  ListConsoleGroupsResponse,
  GetSemanticModelRsp,
  ViewInfo,
  CreateScheduledTaskResponse,
  DeleteLocationRequest,
  DisableSemanticModelRequest,
  ListWorkspacesRsp,
  RangePartition,
  CreateSemanticModelResponse,
  DeleteSchemaRequest,
  UpdateConsoleUsersRequest,
  ListScheduledTaskLogsRequest,
  GetWorkflowTaskRunRsp,
  DeleteComputeRsp,
  TrainingData,
  ListEntityPermissionsRequest,
  GetQueryRunRequest,
  DependOnBrief,
  FolderLocator,
  ListWorkspaceGroupsResponse,
  UpdateTableColumnRequest,
  ListTablesRsp,
  FileStorage,
  UpdateVolumeRsp,
  UpdateTagValueInfo,
  FeatureLookup,
  CatalogAutoCollectConfig,
  ListScheduledTaskLogsResponse,
  GetAssetTagsResponse,
  UpdateQueryRequest,
  MonitorMetricBrief,
  ParamInfo,
  AddWorkspaceUsersResponse,
  UpdateFunctionResponse,
  WorkspaceInfo,
  CreateComputeResponse,
  ListWorkflowTaskRunsRequest,
  ListPartitioning,
  CreateExperimentResponse,
  ListWorkspacesRequest,
  CreateModelVersionResponse,
  WorkflowRunBrief,
  ListQueriesRequest,
  FeatureTableDetail,
  SimpleLogicalViewVO,
  DeleteScheduledTaskResponse,
  FunctionInfo,
  ConsoleRoleInfo,
  ConsoleGroupUserInfo,
  ListScheduledTasksResponse,
  NameIdentifier,
  ListSchemaNamesResponse,
  ListWorkflowRunsRequest,
  ColVO,
  WorkflowBaseInfo,
  GetTagsResponse,
  DeleteCatalogRsp,
  GetFileResponse,
  ListSemanticModelsResponse,
  ListEntityPermissionScopesResponse,
  OffsetWindowVO,
  CreateComputeRsp,
  UpdatePolicyAttaching,
  GetWorkflowRunRsp,
  LocationInfo,
  ListConsoleGroupUsersResponse,
  LocationUpdate,
  AddWorkspaceGroupsResponse,
  BatchAttachAssetTagRsp,
  GetWorkspaceRsp,
  ScheduledTaskDetail,
  UpdateComputeRsp,
  CreateConsoleGroupRequest,
  DeleteQueryRsp,
  ConsoleUserInfo,
  UpdateTableRequest,
  UpdateFunctionRequest,
  SourceVO,
  WorkflowTaskRun,
  ListFeatureTableResp,
  DeleteWorkspaceRsp,
  WorkflowBrief,
  Index,
  ListAnalysisSpacesRsp,
  UpdateLocationRsp,
  FileMeta,
  QueryConfig,
  UpdateModelVersionRsp,
  DeleteViewRsp,
  DeleteTagsResponse,
  DeleteScheduledTaskRequest,
  UpdateConsoleGroupRequest,
  SemanticModelVO,
  GetSemanticModelResponse,
  AnalysisSpaceListItem,
  EdgeVO,
  UpdateFunctionRsp,
  GetWorkflowResponse,
  UpdateTagsRequest,
  UserTagInfo,
  DimensionTypeParamVO,
  DeleteVolumeRequest,
  ListWorkspaceGroupsRsp,
  AdvancedDependencyConfig,
  ReadProductJsonResponse,
  FileInfo,
  TaskRunConditionRule,
  ListSemanticModelsRsp,
  ListSchemaNamesRequest,
  CreateModelRequest,
  RemoveConsoleUsersRequest,
  ListEntityPermissionsResponse,
  DeleteTagsRsp,
  GetVolumeResponse,
  CreateWorkspaceRoleResult,
  RunWorkflowResponse,
  StopComputeRequest,
  RemoveWorkspaceGroupsRequest,
  AdvancedParameter,
  ListWorkspaceRolesRequest,
  UpdateWorkspaceGroupsTagsRequest,
  UpdateLocationRequest,
  ListQueryRunsRequest,
  CreateVolumeResponse,
  DeleteCatalogRequest,
  CreateModelRsp,
  ListReleasedQueriesRequest,
  GetTagsRequest,
  CreateModelVersionRsp,
  ExportSemanticModelRequest,
  SearchAssetResponse,
  ListAnalysisSpacesRequest,
  GetTableResponse,
  TagRefVO,
  ListConsoleRolesRequest,
  ListCatalogNamesRsp,
  UserActivityInfo,
  AssetItem,
  CommonFailItem,
  PublishQueryResponse,
  FieldTagInfo,
  UpdateViewRsp,
  CommonTagInfo,
  CreateTagInfo,
  UpdateWorkspaceUsersRolesResponse,
  GetTableRsp,
  ListConsoleRolesResponse,
  RevokeEntityPermissionRequest,
  GrantEntityPermissionResponse,
  ListWorkspaceRolesResponse,
  GetModelVersionRsp,
  DeleteTableRsp,
  CreateConsoleGroupResponse,
  DeleteLocationResponse,
  ColumnInfo,
  CreateTagResultItem,
  EntityTypeMeta,
  GetVolumeRequest,
  CreateWorkspaceRoleResponse,
  AddWorkspaceGroupsRequest,
  UpdateTagsResponse,
  ListConsoleGroupUsersRequest,
  Role,
  GetViewResponse,
  ListSemanticModelsRequest,
  RemoveWorkspaceGroupsResponse,
  UpdateConsoleUsersResponse,
  UpdateModelRequest,
  ListViewNamesResponse,
  WorkspaceUserInfo,
  TagValueResultItem,
  DeleteModelRsp,
  CreateVolumeRequest,
  ListEntityPermissionScopesRequest,
  UpdateSemanticModelRequest,
  UpdateScheduledTaskRequest,
  GetWorkspaceResponse,
  RemoveConsoleUsersResponse,
  UpdateEntityPermissionRequest,
  GetTablesRequest,
  QueryRsp,
  RemoveWorkspaceUsersResponse,
  UpdateConsoleUsersRsp,
  ListEntityTypeMetasResponse,
  ListModelsRequest,
  InnerWorkflowTaskRunIteration,
  AnalysisSpacePermissionInfo,
  TableInfo,
  SparseCheckoutConfig,
  UpdateWorkspaceRoleRequest,
  RevokeEntityPermissionRsp,
  UpdateModelRsp,
  YamlOpRsp,
  ListPartition,
  GetWorkspaceRequest,
  ListConsoleGroupsRsp,
  GetModelRsp,
  TagIdRelation,
  SearchAssetRsp,
  ListFilesRequest,
  ListTableNamesResponse,
  AsyncActionRsp,
  CreateLocationResponse,
  AsyncOperation,
  UpdateWorkflowRequest,
  UpdateTableColumnResponse,
  DictDimensionInfo,
  UpdateModelVersionRequest,
  UpdateSecurityTypes,
  BatchAttachAssetTagRequest,
  AssetFieldTagInfo,
  KillWorkflowRunResponse,
  DeleteFolderRequest,
  ListModelsRsp,
  AddConsoleUsersRsp,
  UpdateFolderRsp,
  NodeTreeVO,
  ListReleasedQueriesRsp,
  PermissionFailItem,
  GetFileRequest,
  ScheduledTaskFile,
  ListReleasedQueriesResponse,
  CreateScheduledTaskRequest,
  ListWorkspaceRolesRsp,
  UpdateWorkspaceRequest,
  UpdateSchemaRequest,
  CreateExperimentRequest,
  DeleteSchemaResponse,
  DeleteWorkspaceRoleResponse,
  CreateExperimentRsp,
  AnalysisAgentModelPolicyPatch,
  ListCatalogNamesResponse,
  ScheduleBizEnumBrief,
  ExperimentTag,
  CreateSchemaResponse,
  CreateFolderResponse,
  ListWorkflowsRsp,
  ListEntityPermissionsRsp,
  DataMaskLabelInfo,
  DeleteTableRequest,
  ListWorkspaceGroupUsersResponse,
  DeleteWorkspaceRoleRequest,
  AddConsoleUsersRequest,
  TaskRetryStrategy,
  CreateAnalysisSpaceRsp,
  ExportSemanticModelResponse,
  ListViewsRequest,
  RemoveConsoleUsersRsp,
  KillWorkflowRunRequest,
  Highlighting,
  ListWorkflowTaskRunsResponse,
  PlatformStatusRsp,
  GetQueryRunRsp,
  GetLocationRequest,
  GetComputeResponse,
  UnbindWorkflowBundleRsp,
  DeleteTagsRequest,
  RunWorkflowRequest,
  GetModelVersionRequest,
  DeleteSemanticModelResponse,
  GetComputeRequest,
  UpdateTagInfo,
  ColumnBrief,
  UpdateWorkspaceUsersTagsRequest,
  UpdateWorkspaceUsersRolesRequest,
  DeleteFileResponse,
  DeleteViewResponse,
  ListWorkflowRunsRsp,
  ListTableNamesRsp,
  UpdateAnalysisSpaceRequest,
  ListLocationItem,
  ListEntityTypeMetasRequest,
  StopComputeResponse,
  RoleBasicInfo,
  StopComputeRsp,
  FunctionResource,
  BatchAttachAssetTagResponse,
  ModelInfo,
  UpdateWorkflowResponse,
  InnerWorkflowTaskRunListOption,
  ListWorkspaceUsersResponse,
  TaskTypeProperty,
  ListTableNamesRequest,
  AssetTagsResult,
  WorkflowBaseInfoDetail,
  CreateTagsResponse,
  ListWorkflowsRequest,
  QueryRunExecution,
  CreateTagsRsp,
  PublishQueryRequest,
  ListWorkflowRunsResponse,
  ListWorkspaceGroupsRequest,
  CreateVolumeRsp,
  ListVolumesRsp,
  GetAnalysisSpaceRequest,
  UpdateTableColumnRsp,
  OrderBy,
  DeleteFolderRsp,
  DeleteTableResponse,
  WorkflowAdvanceConfig,
  MonitorMetricItem,
  AnalysisAgentModelChange,
  CreateWorkflowResponse,
  ReleasedQuery,
  GetModelRequest,
  AlarmGroup,
  DeleteWorkflowRsp,
  UpdateSemanticModelResponse,
  ComputeBasicInfo,
  ListScheduledTasksRequest,
  ListConsoleUsersRsp,
  GroupUserInfo,
  SingleFieldPartitioning,
  ListWorkspaceUsersRequest,
  UpdateFileResponse,
  CreateFolderRsp,
  UpdateWorkspaceUsersTagsResponse,
  StartComputeRequest,
  DeleteComputeRequest,
  YamlSummary,
  GetFileContentRequest,
  PermissionGrantItem,
  DictItemVO,
  DeleteFolderResponse,
  ListConsoleGroupsRequest,
  GetComputeRsp,
  ComputeConfig,
  QueryBrief,
  ListQueriesRsp,
  WorkflowTriggerAdvancedConfiguration,
  BucketPartitioning,
  ListConsoleRolesRsp,
  TagInfo,
  ListConsoleUsersResponse,
  InnerWorkflowTaskBrief,
  ColumnErrorMessages,
  ExpressionVO,
  ListTagsRsp,
  CreateCatalogRequest,
  StartComputeRsp,
  ListViewsRsp,
  ListEntityTypeMetasRsp,
  ListQueriesResponse,
  ReadProductJsonRsp,
  AlarmBrief,
  GetSessionStatusResponse,
  DataMaskGroup,
  SearchAssetRequest,
  CreateTagsRequest,
  CreateWorkspaceRoleRequest,
  FieldInfo,
  DeleteVolumeRsp,
  ScheduledTaskPromptBlock,
  FileOutputConf,
  TagValueQueryItem,
  DeleteQueryRequest,
  ListEntityPermissionScopesRsp,
  KVPair,
  EnableSemanticModelResponse,
  CreateFolderRequest,
  UpdateCatalogResponse,
  UpdateScheduledTaskRsp,
  ListSchemasRsp,
  UpdateAnalysisSpaceResponse,
  CreateWorkspaceRequest,
  DeleteFileResult,
  HighlightingInfo,
  UpdateEntityPermissionRsp,
  AssetTagVote,
  Catalog,
  AnalysisAgentHealth,
  GetTablesRsp,
  CreateModelResponse,
  CreateAnalysisSpaceResponse,
  DeleteViewRequest,
  DataMaskStrategyInfo,
  RoleMetaData,
  ListWorkflowTaskRunsRsp,
  ListLocationsRsp,
  GetFileContentResponse,
  ListVolumesResponse,
  GetSchemaResponse,
  TagValueInfo,
  ListCatalogNamesRequest,
  UpdateSchemaRsp,
  SessionStatusItem,
  ListWorkspacesResponse,
  DeleteWorkspaceRequest,
  StartComputeResponse,
  CreateSchemaRequest,
  GetAnalysisSpaceRsp,
  ListTablesResponse,
  UpdateCatalogRequest,
  GetCatalogRequest,
  ScheduledTimeConfig,
  AddConsoleUsersResponse,
  EnableSemanticModelRequest,
  ListViewNamesRequest,
  Literal,
  EdgeRelationVO,
  MetaOwner,
  UnbindWorkflowBundleRequest,
  UpdateWorkspaceRsp,
  PermissionGrant,
  ConsoleGroupInfo,
  UpdateCatalogRsp,
  UpdateWorkspaceRoleResponse,
  UpdateAnalysisSpaceRsp,
  GetSessionStatusRequest,
  ListFilesResponse,
  WorkflowTask,
  UpdateModelVersionResponse,
  UpdateLocationResponse,
  FileArrivalConfig,
  CreateQueryResponse,
  GetVolumeRsp,
  WorkflowRun,
  FileNode,
  ResourceGroupInfo,
  GetFolderRequest,
  DeleteQueryResponse,
  NodeVO,
  UpdateFileRequest,
  GetWorkflowRunRequest,
  UserInfo,
  ListFeatureTablesResponse,
  CosEventSubscription,
  ListCatalogsRequest,
  FileConfig,
  ListTablesRequest,
  NodeDataVO,
  DeleteWorkspaceRoleResult,
  UpdateConsoleGroupResponse,
  UpdateVolumeRequest,
  GetQueryRunResponse,
  ListFeatureTablesRequest,
  ListScheduledTasksRsp,
  DeleteSemanticModelRequest,
  Fragment,
  ListSchemasRequest,
  Volume,
  YamlDetail,
  ListWorkspaceUsersRsp,
  UpdateViewResponse,
  ListConsoleGroupUsersRsp,
  Audit,
  DeleteCatalogResponse,
  GetWorkflowTaskRunResponse,
  CreateComputeRequest,
  GetFileContentRsp,
  PermissionDetail,
  GetWorkflowRunResponse,
  PublishQueryRsp,
  GetWorkflowRsp,
  WorkspaceGroupInfo,
  ListTagsResponse,
  UpdateComputeRequest,
  TagItem,
  GitRepoConfig,
  ListModelsResponse,
  GetViewRsp,
  CreateWorkspaceResponse,
  UpdateVolumeResponse,
  RemoveWorkspaceUsersRequest,
  GetTableRequest,
  AutoMlConf,
  FeatureTable,
  ReadProductJsonRequest,
  DisableSemanticModelResponse,
  UpdateQueryResponse,
} from "./databuddy_models"

/**
 * databuddy client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("databuddy.tencentcloudapi.com", "2026-07-15", clientConfig)
  }

  /**
   * 批量删除标签。治理标签会转换为自定义标签而非物理删除。
   */
  async DeleteTags(
    req: DeleteTagsRequest,
    cb?: (error: string, rep: DeleteTagsResponse) => void
  ): Promise<DeleteTagsResponse> {
    return this.request("DeleteTags", req, cb)
  }

  /**
   * 添加控制台用户，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async AddConsoleUsers(
    req: AddConsoleUsersRequest,
    cb?: (error: string, rep: AddConsoleUsersResponse) => void
  ): Promise<AddConsoleUsersResponse> {
    return this.request("AddConsoleUsers", req, cb)
  }

  /**
   * 修改标签基本信息和标签值。
   */
  async UpdateTags(
    req: UpdateTagsRequest,
    cb?: (error: string, rep: UpdateTagsResponse) => void
  ): Promise<UpdateTagsResponse> {
    return this.request("UpdateTags", req, cb)
  }

  /**
   * 删除文件夹
   */
  async DeleteFolder(
    req: DeleteFolderRequest,
    cb?: (error: string, rep: DeleteFolderResponse) => void
  ): Promise<DeleteFolderResponse> {
    return this.request("DeleteFolder", req, cb)
  }

  /**
   * 删除SQL脚本
   */
  async DeleteQuery(
    req: DeleteQueryRequest,
    cb?: (error: string, rep: DeleteQueryResponse) => void
  ): Promise<DeleteQueryResponse> {
    return this.request("DeleteQuery", req, cb)
  }

  /**
   * 移除工作空间用户组
   */
  async RemoveWorkspaceGroups(
    req: RemoveWorkspaceGroupsRequest,
    cb?: (error: string, rep: RemoveWorkspaceGroupsResponse) => void
  ): Promise<RemoveWorkspaceGroupsResponse> {
    return this.request("RemoveWorkspaceGroups", req, cb)
  }

  /**
   * 获取view列表
   */
  async ListViews(
    req: ListViewsRequest,
    cb?: (error: string, rep: ListViewsResponse) => void
  ): Promise<ListViewsResponse> {
    return this.request("ListViews", req, cb)
  }

  /**
   * 获取分析空间详情（仅基础信息，不含资源列表）。资源列表请调用 ListAnalysisSpaceResources。
   */
  async GetAnalysisSpace(
    req: GetAnalysisSpaceRequest,
    cb?: (error: string, rep: GetAnalysisSpaceResponse) => void
  ): Promise<GetAnalysisSpaceResponse> {
    return this.request("GetAnalysisSpace", req, cb)
  }

  /**
   * 分页查询数据目录名称列表
   */
  async ListCatalogNames(
    req: ListCatalogNamesRequest,
    cb?: (error: string, rep: ListCatalogNamesResponse) => void
  ): Promise<ListCatalogNamesResponse> {
    return this.request("ListCatalogNames", req, cb)
  }

  /**
   * 创建工作空间，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async CreateWorkspace(
    req: CreateWorkspaceRequest,
    cb?: (error: string, rep: CreateWorkspaceResponse) => void
  ): Promise<CreateWorkspaceResponse> {
    return this.request("CreateWorkspace", req, cb)
  }

  /**
   * 获取已发布的SQL脚本列表
   */
  async ListReleasedQueries(
    req: ListReleasedQueriesRequest,
    cb?: (error: string, rep: ListReleasedQueriesResponse) => void
  ): Promise<ListReleasedQueriesResponse> {
    return this.request("ListReleasedQueries", req, cb)
  }

  /**
   * 创建控制台用户组，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async CreateConsoleGroup(
    req: CreateConsoleGroupRequest,
    cb?: (error: string, rep: CreateConsoleGroupResponse) => void
  ): Promise<CreateConsoleGroupResponse> {
    return this.request("CreateConsoleGroup", req, cb)
  }

  /**
   * 更新语义实体（YAML格式）
   */
  async UpdateSemanticModel(
    req: UpdateSemanticModelRequest,
    cb?: (error: string, rep: UpdateSemanticModelResponse) => void
  ): Promise<UpdateSemanticModelResponse> {
    return this.request("UpdateSemanticModel", req, cb)
  }

  /**
     * 分页查询存储位置列表
使用场景：分页查询数据湖仓库中的存储位置详情列表，支持模式匹配和快照分页
     */
  async ListLocations(
    req: ListLocationsRequest,
    cb?: (error: string, rep: ListLocationsResponse) => void
  ): Promise<ListLocationsResponse> {
    return this.request("ListLocations", req, cb)
  }

  /**
   * 终止工作流的运行。WorkflowRunIds、KillAllRuns、OnlyKillPendingRuns 三者至少指定一项；同时指定时，按 WorkflowRunIds、KillAllRuns、OnlyKillPendingRuns 的顺序只取第一个生效
   */
  async KillWorkflowRun(
    req: KillWorkflowRunRequest,
    cb?: (error: string, rep: KillWorkflowRunResponse) => void
  ): Promise<KillWorkflowRunResponse> {
    return this.request("KillWorkflowRun", req, cb)
  }

  /**
   * 查询工作流运行详情
   */
  async GetWorkflowRun(
    req: GetWorkflowRunRequest,
    cb?: (error: string, rep: GetWorkflowRunResponse) => void
  ): Promise<GetWorkflowRunResponse> {
    return this.request("GetWorkflowRun", req, cb)
  }

  /**
   * 分页获取数据卷信息
   */
  async ListVolumes(
    req: ListVolumesRequest,
    cb?: (error: string, rep: ListVolumesResponse) => void
  ): Promise<ListVolumesResponse> {
    return this.request("ListVolumes", req, cb)
  }

  /**
   * 获取文件夹和文件列表
   */
  async ListFiles(
    req: ListFilesRequest,
    cb?: (error: string, rep: ListFilesResponse) => void
  ): Promise<ListFilesResponse> {
    return this.request("ListFiles", req, cb)
  }

  /**
   * 查询工作流任务历史运行列表
   */
  async ListWorkflowTaskRuns(
    req: ListWorkflowTaskRunsRequest,
    cb?: (error: string, rep: ListWorkflowTaskRunsResponse) => void
  ): Promise<ListWorkflowTaskRunsResponse> {
    return this.request("ListWorkflowTaskRuns", req, cb)
  }

  /**
   * 获取SQL脚本的所有运行记录
   */
  async ListQueryRuns(
    req: ListQueryRunsRequest,
    cb?: (error: string, rep: ListQueryRunsResponse) => void
  ): Promise<ListQueryRunsResponse> {
    return this.request("ListQueryRuns", req, cb)
  }

  /**
   * 分页获取数据目录列表
   */
  async ListCatalogs(
    req: ListCatalogsRequest,
    cb?: (error: string, rep: ListCatalogsResponse) => void
  ): Promise<ListCatalogsResponse> {
    return this.request("ListCatalogs", req, cb)
  }

  /**
   * 查询实体权限类型
   */
  async ListEntityPermissionScopes(
    req: ListEntityPermissionScopesRequest,
    cb?: (error: string, rep: ListEntityPermissionScopesResponse) => void
  ): Promise<ListEntityPermissionScopesResponse> {
    return this.request("ListEntityPermissionScopes", req, cb)
  }

  /**
   * 创建模型接口
   */
  async CreateModel(
    req: CreateModelRequest,
    cb?: (error: string, rep: CreateModelResponse) => void
  ): Promise<CreateModelResponse> {
    return this.request("CreateModel", req, cb)
  }

  /**
   * 查询实体已授权列表
   */
  async ListEntityPermissions(
    req: ListEntityPermissionsRequest,
    cb?: (error: string, rep: ListEntityPermissionsResponse) => void
  ): Promise<ListEntityPermissionsResponse> {
    return this.request("ListEntityPermissions", req, cb)
  }

  /**
   * 查询工作空间用户列表
   */
  async ListWorkspaceUsers(
    req: ListWorkspaceUsersRequest,
    cb?: (error: string, rep: ListWorkspaceUsersResponse) => void
  ): Promise<ListWorkspaceUsersResponse> {
    return this.request("ListWorkspaceUsers", req, cb)
  }

  /**
   * <p>批量移除工作空间用户（单次最多10个；单个 UIN 失败不影响其他 UIN 移除，成败以 SuccessUins/FailItems 为准）</p>
   */
  async RemoveWorkspaceUsers(
    req: RemoveWorkspaceUsersRequest,
    cb?: (error: string, rep: RemoveWorkspaceUsersResponse) => void
  ): Promise<RemoveWorkspaceUsersResponse> {
    return this.request("RemoveWorkspaceUsers", req, cb)
  }

  /**
     * 更新文件内容与运行配置（计算资源、默认 catalog/schema、参数等），返回更新后的文件元信息。

**前置条件**
1. FileId 对应文件必须存在且为活跃状态；
2. 调用方对该文件有写权限；
3. 仅更新配置时不传 Storage；仅更新内容时不传 FileConfig；
4. FileConfig.ResourceId 非空时会校验资源类型与文件类型的匹配性。

**错误码（Module 均为 `Studio`）**

| 错误码（Code） | InnerCode | 描述 | 处理建议 |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | 缺少 WorkspaceId | 请传入 WorkspaceId |
| `MissingParameter.FileId` | 1030003 | 缺少 FileId | 请传入 FileId |
| `InvalidParameterValue.FileType` | 1030102 | FileType 取值不支持 | FileType 取 FILE/NOTEBOOK_FILE/SQL_FILE |
| `InvalidParameterValue.ResourceId` | 1030104 | 计算资源类型与文件类型不匹配 | Python/Notebook 选数据计算资源，SQL 选数据分析资源 |
| `ResourceNotFound.FileNotFound` | 1030203 | 文件不存在或已删除 | 请确认 FileId，或调用 GetFile 校验文件状态 |
| `UnauthorizedOperation.FileWriteDenied` | 1030302 | 对该文件无写权限 | 请联系文件负责人或空间管理员授权 |
| `FailedOperation.FileStorageUpdateFailed` | 1030401 | 文件内容写入存储失败 | 请稍后重试，持续失败请携带 RequestId 联系支持 |
| `InternalError` | 1030900 | 服务内部异常 | 请携带 RequestId 联系支持 |
     */
  async UpdateFile(
    req: UpdateFileRequest,
    cb?: (error: string, rep: UpdateFileResponse) => void
  ): Promise<UpdateFileResponse> {
    return this.request("UpdateFile", req, cb)
  }

  /**
   * 获取SQL脚本列表
   */
  async ListQueries(
    req: ListQueriesRequest,
    cb?: (error: string, rep: ListQueriesResponse) => void
  ): Promise<ListQueriesResponse> {
    return this.request("ListQueries", req, cb)
  }

  /**
   * 工作流运行列表
   */
  async ListWorkflowRuns(
    req: ListWorkflowRunsRequest,
    cb?: (error: string, rep: ListWorkflowRunsResponse) => void
  ): Promise<ListWorkflowRunsResponse> {
    return this.request("ListWorkflowRuns", req, cb)
  }

  /**
   * 下线语义实体（YAML格式）
   */
  async DisableSemanticModel(
    req: DisableSemanticModelRequest,
    cb?: (error: string, rep: DisableSemanticModelResponse) => void
  ): Promise<DisableSemanticModelResponse> {
    return this.request("DisableSemanticModel", req, cb)
  }

  /**
   * 批量授予实体操作权限
   */
  async GrantEntityPermission(
    req: GrantEntityPermissionRequest,
    cb?: (error: string, rep: GrantEntityPermissionResponse) => void
  ): Promise<GrantEntityPermissionResponse> {
    return this.request("GrantEntityPermission", req, cb)
  }

  /**
   * 创建计算资源
   */
  async CreateCompute(
    req: CreateComputeRequest,
    cb?: (error: string, rep: CreateComputeResponse) => void
  ): Promise<CreateComputeResponse> {
    return this.request("CreateCompute", req, cb)
  }

  /**
   * 分页查询工作空间下的定时任务列表；支持按 SessionType、AnalysisSpaceId、TaskName 过滤。返回内容包含任务的完整详情，含 SkillIds 与 MCPIds。
   */
  async ListScheduledTasks(
    req: ListScheduledTasksRequest,
    cb?: (error: string, rep: ListScheduledTasksResponse) => void
  ): Promise<ListScheduledTasksResponse> {
    return this.request("ListScheduledTasks", req, cb)
  }

  /**
   * 查询任务运行详情
   */
  async GetWorkflowTaskRun(
    req: GetWorkflowTaskRunRequest,
    cb?: (error: string, rep: GetWorkflowTaskRunResponse) => void
  ): Promise<GetWorkflowTaskRunResponse> {
    return this.request("GetWorkflowTaskRun", req, cb)
  }

  /**
   * 查询工作空间详情
   */
  async GetWorkspace(
    req: GetWorkspaceRequest,
    cb?: (error: string, rep: GetWorkspaceResponse) => void
  ): Promise<GetWorkspaceResponse> {
    return this.request("GetWorkspace", req, cb)
  }

  /**
   * 删除计算资源
   */
  async DeleteCompute(
    req: DeleteComputeRequest,
    cb?: (error: string, rep: DeleteComputeResponse) => void
  ): Promise<DeleteComputeResponse> {
    return this.request("DeleteCompute", req, cb)
  }

  /**
   * 获取SQL脚本运行记录的结果
   */
  async GetQueryRun(
    req: GetQueryRunRequest,
    cb?: (error: string, rep: GetQueryRunResponse) => void
  ): Promise<GetQueryRunResponse> {
    return this.request("GetQueryRun", req, cb)
  }

  /**
     * 修改表字段描述
使用场景：修改表中一个或多个字段的注释
前置条件：用户需对目标表有写权限；字段名必须存在于目标表中
     */
  async UpdateTableColumn(
    req: UpdateTableColumnRequest,
    cb?: (error: string, rep: UpdateTableColumnResponse) => void
  ): Promise<UpdateTableColumnResponse> {
    return this.request("UpdateTableColumn", req, cb)
  }

  /**
   * 查询工作流列表
   */
  async ListWorkflows(
    req: ListWorkflowsRequest,
    cb?: (error: string, rep: ListWorkflowsResponse) => void
  ): Promise<ListWorkflowsResponse> {
    return this.request("ListWorkflows", req, cb)
  }

  /**
   * 删除catalog
   */
  async DeleteCatalog(
    req: DeleteCatalogRequest,
    cb?: (error: string, rep: DeleteCatalogResponse) => void
  ): Promise<DeleteCatalogResponse> {
    return this.request("DeleteCatalog", req, cb)
  }

  /**
     * 修改表信息
使用场景：修改表的名称或注释，按需传入NewName/NewComment字段
前置条件：表必须存在
     */
  async UpdateTable(
    req: UpdateTableRequest,
    cb?: (error: string, rep: UpdateTableResponse) => void
  ): Promise<UpdateTableResponse> {
    return this.request("UpdateTable", req, cb)
  }

  /**
   * 资产统一搜索
   */
  async SearchAsset(
    req: SearchAssetRequest,
    cb?: (error: string, rep: SearchAssetResponse) => void
  ): Promise<SearchAssetResponse> {
    return this.request("SearchAsset", req, cb)
  }

  /**
   * 创建模型版本
   */
  async CreateModelVersion(
    req: CreateModelVersionRequest,
    cb?: (error: string, rep: CreateModelVersionResponse) => void
  ): Promise<CreateModelVersionResponse> {
    return this.request("CreateModelVersion", req, cb)
  }

  /**
   * 查询单个语义模型详情
   */
  async GetSemanticModel(
    req: GetSemanticModelRequest,
    cb?: (error: string, rep: GetSemanticModelResponse) => void
  ): Promise<GetSemanticModelResponse> {
    return this.request("GetSemanticModel", req, cb)
  }

  /**
   * 查询语义模型列表
   */
  async ListSemanticModels(
    req: ListSemanticModelsRequest,
    cb?: (error: string, rep: ListSemanticModelsResponse) => void
  ): Promise<ListSemanticModelsResponse> {
    return this.request("ListSemanticModels", req, cb)
  }

  /**
   * 删除模型
   */
  async DeleteModel(
    req: DeleteModelRequest,
    cb?: (error: string, rep: DeleteModelResponse) => void
  ): Promise<DeleteModelResponse> {
    return this.request("DeleteModel", req, cb)
  }

  /**
   * 修改工作空间用户角色
   */
  async UpdateWorkspaceUsersRoles(
    req: UpdateWorkspaceUsersRolesRequest,
    cb?: (error: string, rep: UpdateWorkspaceUsersRolesResponse) => void
  ): Promise<UpdateWorkspaceUsersRolesResponse> {
    return this.request("UpdateWorkspaceUsersRoles", req, cb)
  }

  /**
   * 更新文件夹（支持重命名+移动）
   */
  async UpdateFolder(
    req: UpdateFolderRequest,
    cb?: (error: string, rep: UpdateFolderResponse) => void
  ): Promise<UpdateFolderResponse> {
    return this.request("UpdateFolder", req, cb)
  }

  /**
   * 删除工作流
   */
  async DeleteWorkflow(
    req: DeleteWorkflowRequest,
    cb?: (error: string, rep: DeleteWorkflowResponse) => void
  ): Promise<DeleteWorkflowResponse> {
    return this.request("DeleteWorkflow", req, cb)
  }

  /**
   * 获取schema列表
   */
  async ListSchemas(
    req: ListSchemasRequest,
    cb?: (error: string, rep: ListSchemasResponse) => void
  ): Promise<ListSchemasResponse> {
    return this.request("ListSchemas", req, cb)
  }

  /**
     * 修改存储位置
使用场景：修改存储位置的名称、描述或属性信息
前置条件：存储位置名称必须存在
错误码：MetaLakeNotFound - 存储位置不存在
     */
  async UpdateLocation(
    req: UpdateLocationRequest,
    cb?: (error: string, rep: UpdateLocationResponse) => void
  ): Promise<UpdateLocationResponse> {
    return this.request("UpdateLocation", req, cb)
  }

  /**
   * 创建数据目录接口
   */
  async CreateCatalog(
    req: CreateCatalogRequest,
    cb?: (error: string, rep: CreateCatalogResponse) => void
  ): Promise<CreateCatalogResponse> {
    return this.request("CreateCatalog", req, cb)
  }

  /**
   * 分页查询视图名称列表
   */
  async ListViewNames(
    req: ListViewNamesRequest,
    cb?: (error: string, rep: ListViewNamesResponse) => void
  ): Promise<ListViewNamesResponse> {
    return this.request("ListViewNames", req, cb)
  }

  /**
   * 启动计算资源
   */
  async StartCompute(
    req: StartComputeRequest,
    cb?: (error: string, rep: StartComputeResponse) => void
  ): Promise<StartComputeResponse> {
    return this.request("StartCompute", req, cb)
  }

  /**
   * 创建文件夹
   */
  async CreateFolder(
    req: CreateFolderRequest,
    cb?: (error: string, rep: CreateFolderResponse) => void
  ): Promise<CreateFolderResponse> {
    return this.request("CreateFolder", req, cb)
  }

  /**
   * 获取table列表
   */
  async ListTables(
    req: ListTablesRequest,
    cb?: (error: string, rep: ListTablesResponse) => void
  ): Promise<ListTablesResponse> {
    return this.request("ListTables", req, cb)
  }

  /**
   * 对多个资产批量打标，按资产维度独立处理，支持资产级标签和字段级标签同时更新。
   */
  async BatchAttachAssetTag(
    req: BatchAttachAssetTagRequest,
    cb?: (error: string, rep: BatchAttachAssetTagResponse) => void
  ): Promise<BatchAttachAssetTagResponse> {
    return this.request("BatchAttachAssetTag", req, cb)
  }

  /**
   * 获取文件内容。第一期：支持 FileId 定位
   */
  async GetFileContent(
    req: GetFileContentRequest,
    cb?: (error: string, rep: GetFileContentResponse) => void
  ): Promise<GetFileContentResponse> {
    return this.request("GetFileContent", req, cb)
  }

  /**
   * 获取SQL脚本详情
   */
  async GetQuery(
    req: GetQueryRequest,
    cb?: (error: string, rep: GetQueryResponse) => void
  ): Promise<GetQueryResponse> {
    return this.request("GetQuery", req, cb)
  }

  /**
     * 查询存储位置详情
使用场景：根据存储位置名获取单个存储位置的详细信息
前置条件：存储位置名称必须存在
错误码：MetaLakeNotFound - 存储位置不存在
     */
  async GetLocation(
    req: GetLocationRequest,
    cb?: (error: string, rep: GetLocationResponse) => void
  ): Promise<GetLocationResponse> {
    return this.request("GetLocation", req, cb)
  }

  /**
   * 创建分析空间，可同时绑定 TABLE、SEMANTIC_MODEL、ENTITY、LOGICAL_VIEW 四类资源。后端会按资源类型校验 ResourceId 格式及上游资源有效性；创建成功后返回 AnalysisSpaceId。
   */
  async CreateAnalysisSpace(
    req: CreateAnalysisSpaceRequest,
    cb?: (error: string, rep: CreateAnalysisSpaceResponse) => void
  ): Promise<CreateAnalysisSpaceResponse> {
    return this.request("CreateAnalysisSpace", req, cb)
  }

  /**
   * 创建语义实体（YAML格式）
   */
  async CreateSemanticModel(
    req: CreateSemanticModelRequest,
    cb?: (error: string, rep: CreateSemanticModelResponse) => void
  ): Promise<CreateSemanticModelResponse> {
    return this.request("CreateSemanticModel", req, cb)
  }

  /**
   * 上线语义实体（YAML格式）
   */
  async EnableSemanticModel(
    req: EnableSemanticModelRequest,
    cb?: (error: string, rep: EnableSemanticModelResponse) => void
  ): Promise<EnableSemanticModelResponse> {
    return this.request("EnableSemanticModel", req, cb)
  }

  /**
   * 修改控制台用户角色，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async UpdateConsoleUsers(
    req: UpdateConsoleUsersRequest,
    cb?: (error: string, rep: UpdateConsoleUsersResponse) => void
  ): Promise<UpdateConsoleUsersResponse> {
    return this.request("UpdateConsoleUsers", req, cb)
  }

  /**
   * 添加工作空间用户组
   */
  async AddWorkspaceGroups(
    req: AddWorkspaceGroupsRequest,
    cb?: (error: string, rep: AddWorkspaceGroupsResponse) => void
  ): Promise<AddWorkspaceGroupsResponse> {
    return this.request("AddWorkspaceGroups", req, cb)
  }

  /**
   * 查询控制台用户组成员列表，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async ListConsoleGroupUsers(
    req: ListConsoleGroupUsersRequest,
    cb?: (error: string, rep: ListConsoleGroupUsersResponse) => void
  ): Promise<ListConsoleGroupUsersResponse> {
    return this.request("ListConsoleGroupUsers", req, cb)
  }

  /**
     * 创建存储位置
使用场景：在数据湖仓库中创建新的存储位置
     */
  async CreateLocation(
    req: CreateLocationRequest,
    cb?: (error: string, rep: CreateLocationResponse) => void
  ): Promise<CreateLocationResponse> {
    return this.request("CreateLocation", req, cb)
  }

  /**
   * 更新工作空间角色
   */
  async UpdateWorkspaceRole(
    req: UpdateWorkspaceRoleRequest,
    cb?: (error: string, rep: UpdateWorkspaceRoleResponse) => void
  ): Promise<UpdateWorkspaceRoleResponse> {
    return this.request("UpdateWorkspaceRole", req, cb)
  }

  /**
   * 删除定时任务。
   */
  async DeleteScheduledTask(
    req: DeleteScheduledTaskRequest,
    cb?: (error: string, rep: DeleteScheduledTaskResponse) => void
  ): Promise<DeleteScheduledTaskResponse> {
    return this.request("DeleteScheduledTask", req, cb)
  }

  /**
     * 修改数据目录信息
使用场景：修改数据目录的注释，按需传入NewComment字段
前置条件：数据目录必须存在
     */
  async UpdateCatalog(
    req: UpdateCatalogRequest,
    cb?: (error: string, rep: UpdateCatalogResponse) => void
  ): Promise<UpdateCatalogResponse> {
    return this.request("UpdateCatalog", req, cb)
  }

  /**
     * 修改模型版本信息
使用场景：修改模型版本的别名或注释，按需传入对应字段
前置条件：模型版本必须存在
     */
  async UpdateModelVersion(
    req: UpdateModelVersionRequest,
    cb?: (error: string, rep: UpdateModelVersionResponse) => void
  ): Promise<UpdateModelVersionResponse> {
    return this.request("UpdateModelVersion", req, cb)
  }

  /**
   * 删除工作空间
   */
  async DeleteWorkspace(
    req: DeleteWorkspaceRequest,
    cb?: (error: string, rep: DeleteWorkspaceResponse) => void
  ): Promise<DeleteWorkspaceResponse> {
    return this.request("DeleteWorkspace", req, cb)
  }

  /**
   * 修改工作空间用户组标签
   */
  async UpdateWorkspaceGroupsTags(
    req: UpdateWorkspaceGroupsTagsRequest,
    cb?: (error: string, rep: UpdateWorkspaceGroupsTagsResponse) => void
  ): Promise<UpdateWorkspaceGroupsTagsResponse> {
    return this.request("UpdateWorkspaceGroupsTags", req, cb)
  }

  /**
   * 更新工作流
   */
  async UpdateWorkflow(
    req: UpdateWorkflowRequest,
    cb?: (error: string, rep: UpdateWorkflowResponse) => void
  ): Promise<UpdateWorkflowResponse> {
    return this.request("UpdateWorkflow", req, cb)
  }

  /**
     * 修改数据卷信息
使用场景：修改数据卷的名称或注释，按需传入NewName/NewComment字段
前置条件：数据卷必须存在
     */
  async UpdateVolume(
    req: UpdateVolumeRequest,
    cb?: (error: string, rep: UpdateVolumeResponse) => void
  ): Promise<UpdateVolumeResponse> {
    return this.request("UpdateVolume", req, cb)
  }

  /**
   * 修改工作空间，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async UpdateWorkspace(
    req: UpdateWorkspaceRequest,
    cb?: (error: string, rep: UpdateWorkspaceResponse) => void
  ): Promise<UpdateWorkspaceResponse> {
    return this.request("UpdateWorkspace", req, cb)
  }

  /**
     * 修改schema信息
使用场景：修改schema的注释，按需传入NewComment字段
前置条件：schema必须存在
     */
  async UpdateSchema(
    req: UpdateSchemaRequest,
    cb?: (error: string, rep: UpdateSchemaResponse) => void
  ): Promise<UpdateSchemaResponse> {
    return this.request("UpdateSchema", req, cb)
  }

  /**
   * 获取模型详情
   */
  async GetModel(
    req: GetModelRequest,
    cb?: (error: string, rep: GetModelResponse) => void
  ): Promise<GetModelResponse> {
    return this.request("GetModel", req, cb)
  }

  /**
   * 创建数据卷接口
   */
  async CreateVolume(
    req: CreateVolumeRequest,
    cb?: (error: string, rep: CreateVolumeResponse) => void
  ): Promise<CreateVolumeResponse> {
    return this.request("CreateVolume", req, cb)
  }

  /**
   * 获取文件夹详情
   */
  async GetFolder(
    req: GetFolderRequest,
    cb?: (error: string, rep: GetFolderResponse) => void
  ): Promise<GetFolderResponse> {
    return this.request("GetFolder", req, cb)
  }

  /**
   * 创建实验。实验是 MLflow 训练跟踪的容器，用于承载训练运行记录与已记录模型。支持 MACHINE_LEARNING/CLASSIFICATION/REGRESSION/FORECASTING/AGENT 五种类型；AutoML 类型（分类/回归/时序预测）需同时传入 AutoMlConf、TrainingData 与 ResourceGroupId。
   */
  async CreateExperiment(
    req: CreateExperimentRequest,
    cb?: (error: string, rep: CreateExperimentResponse) => void
  ): Promise<CreateExperimentResponse> {
    return this.request("CreateExperiment", req, cb)
  }

  /**
   * 更新SQL脚本
   */
  async UpdateQuery(
    req: UpdateQueryRequest,
    cb?: (error: string, rep: UpdateQueryResponse) => void
  ): Promise<UpdateQueryResponse> {
    return this.request("UpdateQuery", req, cb)
  }

  /**
     * 删除存储位置
使用场景：删除指定的存储位置
前置条件：存储位置名称必须存在
错误码：MetaLakeNotFound - 存储位置不存在
     */
  async DeleteLocation(
    req: DeleteLocationRequest,
    cb?: (error: string, rep: DeleteLocationResponse) => void
  ): Promise<DeleteLocationResponse> {
    return this.request("DeleteLocation", req, cb)
  }

  /**
     * 解绑工作流Bundle信息
说明：本接口语义等同于规范动词清单中的 Detach，因兼容既有产品形态保留 Unbind 命名
     */
  async UnbindWorkflowBundle(
    req: UnbindWorkflowBundleRequest,
    cb?: (error: string, rep: UnbindWorkflowBundleResponse) => void
  ): Promise<UnbindWorkflowBundleResponse> {
    return this.request("UnbindWorkflowBundle", req, cb)
  }

  /**
   * 导出语义资产（YAML格式）
   */
  async ExportSemanticModel(
    req: ExportSemanticModelRequest,
    cb?: (error: string, rep: ExportSemanticModelResponse) => void
  ): Promise<ExportSemanticModelResponse> {
    return this.request("ExportSemanticModel", req, cb)
  }

  /**
   * 获取模型详情
   */
  async GetVolume(
    req: GetVolumeRequest,
    cb?: (error: string, rep: GetVolumeResponse) => void
  ): Promise<GetVolumeResponse> {
    return this.request("GetVolume", req, cb)
  }

  /**
   * 删除分析空间（软删除）。AnalysisSpaceId 可通过 CreateAnalysisSpace、ListAnalysisSpaces 或 GetAnalysisSpace 获取。
   */
  async DeleteAnalysisSpace(
    req: DeleteAnalysisSpaceRequest,
    cb?: (error: string, rep: DeleteAnalysisSpaceResponse) => void
  ): Promise<DeleteAnalysisSpaceResponse> {
    return this.request("DeleteAnalysisSpace", req, cb)
  }

  /**
     * 修改模型信息
使用场景：修改模型的名称或注释，按需传入NewName/NewComment字段
前置条件：模型必须存在
     */
  async UpdateModel(
    req: UpdateModelRequest,
    cb?: (error: string, rep: UpdateModelResponse) => void
  ): Promise<UpdateModelResponse> {
    return this.request("UpdateModel", req, cb)
  }

  /**
     * 修改视图信息
使用场景：修改视图的名称或注释，按需传入NewName/NewComment字段
前置条件：视图必须存在
     */
  async UpdateView(
    req: UpdateViewRequest,
    cb?: (error: string, rep: UpdateViewResponse) => void
  ): Promise<UpdateViewResponse> {
    return this.request("UpdateView", req, cb)
  }

  /**
     * 将文件移入回收站（软删除），同时清理该文件的版本记录与执行结果快照。

**前置条件**
1. FileId 对应文件必须存在且为活跃状态；
2. 调用方对该文件有删除权限；
3. 文件未被工作流任务引用。

**错误码（Module 均为 `Studio`）**

| 错误码（Code） | InnerCode | 描述 | 处理建议 |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | 缺少 WorkspaceId | 请传入 WorkspaceId |
| `MissingParameter.FileId` | 1030003 | 缺少 FileId | 请传入 FileId  |
| `InvalidParameterValue.FileType` | 1030102 | FileType 取值不支持 | FileType 取 FILE/NOTEBOOK_FILE/SQL_FILE |
| `ResourceNotFound.FileNotFound` | 1030203 | 文件不存在或已删除 | 请确认 FileId |
| `ResourceInUse.FileReferencedByTask` | 1030204 | 文件被工作流任务引用，不允许删除 | 请先解除任务引用后再删除 |
| `UnauthorizedOperation.FileDeleteDenied` | 1030303 | 对该文件无删除权限 | 请联系文件负责人或空间管理员授权 |
| `InternalError` | 1030900 | 服务内部异常 | 请携带 RequestId 联系支持 |
     */
  async DeleteFile(
    req: DeleteFileRequest,
    cb?: (error: string, rep: DeleteFileResponse) => void
  ): Promise<DeleteFileResponse> {
    return this.request("DeleteFile", req, cb)
  }

  /**
   * 删除view
   */
  async DeleteView(
    req: DeleteViewRequest,
    cb?: (error: string, rep: DeleteViewResponse) => void
  ): Promise<DeleteViewResponse> {
    return this.request("DeleteView", req, cb)
  }

  /**
   * 查询标签列表，支持按条件过滤，包含分页功能。
   */
  async ListTags(
    req: ListTagsRequest,
    cb?: (error: string, rep: ListTagsResponse) => void
  ): Promise<ListTagsResponse> {
    return this.request("ListTags", req, cb)
  }

  /**
   * 更新工作空间用户组角色
   */
  async UpdateWorkspaceGroupsRoles(
    req: UpdateWorkspaceGroupsRolesRequest,
    cb?: (error: string, rep: UpdateWorkspaceGroupsRolesResponse) => void
  ): Promise<UpdateWorkspaceGroupsRolesResponse> {
    return this.request("UpdateWorkspaceGroupsRoles", req, cb)
  }

  /**
   * 查询控制台用户列表，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async ListConsoleUsers(
    req: ListConsoleUsersRequest,
    cb?: (error: string, rep: ListConsoleUsersResponse) => void
  ): Promise<ListConsoleUsersResponse> {
    return this.request("ListConsoleUsers", req, cb)
  }

  /**
   * <p>批量移除控制台用户（单次最多10个；前置校验任一不满足整体拒绝；执行阶段单个失败不中断后续删除，成败以 SuccessUins/FailItems 为准），该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。</p>
   */
  async RemoveConsoleUsers(
    req: RemoveConsoleUsersRequest,
    cb?: (error: string, rep: RemoveConsoleUsersResponse) => void
  ): Promise<RemoveConsoleUsersResponse> {
    return this.request("RemoveConsoleUsers", req, cb)
  }

  /**
   * 停止计算资源
   */
  async StopCompute(
    req: StopComputeRequest,
    cb?: (error: string, rep: StopComputeResponse) => void
  ): Promise<StopComputeResponse> {
    return this.request("StopCompute", req, cb)
  }

  /**
   * 查询分析空间列表（页码分页）。企业级共享：同企业同工作空间下的成员均可见。按创建时间倒序固定排序。
   */
  async ListAnalysisSpaces(
    req: ListAnalysisSpacesRequest,
    cb?: (error: string, rep: ListAnalysisSpacesResponse) => void
  ): Promise<ListAnalysisSpacesResponse> {
    return this.request("ListAnalysisSpaces", req, cb)
  }

  /**
   * 创建用户组
   */
  async AddWorkspaceUsers(
    req: AddWorkspaceUsersRequest,
    cb?: (error: string, rep: AddWorkspaceUsersResponse) => void
  ): Promise<AddWorkspaceUsersResponse> {
    return this.request("AddWorkspaceUsers", req, cb)
  }

  /**
   * 查询控制台用户组列表，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async ListConsoleGroups(
    req: ListConsoleGroupsRequest,
    cb?: (error: string, rep: ListConsoleGroupsResponse) => void
  ): Promise<ListConsoleGroupsResponse> {
    return this.request("ListConsoleGroups", req, cb)
  }

  /**
   * 创建SQL脚本
   */
  async CreateQuery(
    req: CreateQueryRequest,
    cb?: (error: string, rep: CreateQueryResponse) => void
  ): Promise<CreateQueryResponse> {
    return this.request("CreateQuery", req, cb)
  }

  /**
   * 查询工作空间用户组列表
   */
  async ListWorkspaceGroups(
    req: ListWorkspaceGroupsRequest,
    cb?: (error: string, rep: ListWorkspaceGroupsResponse) => void
  ): Promise<ListWorkspaceGroupsResponse> {
    return this.request("ListWorkspaceGroups", req, cb)
  }

  /**
   * 查询计算资源详情
   */
  async GetCompute(
    req: GetComputeRequest,
    cb?: (error: string, rep: GetComputeResponse) => void
  ): Promise<GetComputeResponse> {
    return this.request("GetCompute", req, cb)
  }

  /**
   * 查询控制台角色列表，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async ListConsoleRoles(
    req: ListConsoleRolesRequest,
    cb?: (error: string, rep: ListConsoleRolesResponse) => void
  ): Promise<ListConsoleRolesResponse> {
    return this.request("ListConsoleRoles", req, cb)
  }

  /**
   * 修改控制台用户组，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async UpdateConsoleGroup(
    req: UpdateConsoleGroupRequest,
    cb?: (error: string, rep: UpdateConsoleGroupResponse) => void
  ): Promise<UpdateConsoleGroupResponse> {
    return this.request("UpdateConsoleGroup", req, cb)
  }

  /**
   * 删除table
   */
  async DeleteTable(
    req: DeleteTableRequest,
    cb?: (error: string, rep: DeleteTableResponse) => void
  ): Promise<DeleteTableResponse> {
    return this.request("DeleteTable", req, cb)
  }

  /**
   * 创建工作流
   */
  async CreateWorkflow(
    req: CreateWorkflowRequest,
    cb?: (error: string, rep: CreateWorkflowResponse) => void
  ): Promise<CreateWorkflowResponse> {
    return this.request("CreateWorkflow", req, cb)
  }

  /**
   * databuddy 产物获取接口
   */
  async ReadProductJson(
    req: ReadProductJsonRequest,
    cb?: (error: string, rep: ReadProductJsonResponse) => void
  ): Promise<ReadProductJsonResponse> {
    return this.request("ReadProductJson", req, cb)
  }

  /**
   * 重跑工作流
   */
  async RerunWorkflowRun(
    req: RerunWorkflowRunRequest,
    cb?: (error: string, rep: RerunWorkflowRunResponse) => void
  ): Promise<RerunWorkflowRunResponse> {
    return this.request("RerunWorkflowRun", req, cb)
  }

  /**
   * 批量回收实体操作权限
   */
  async RevokeEntityPermission(
    req: RevokeEntityPermissionRequest,
    cb?: (error: string, rep: RevokeEntityPermissionResponse) => void
  ): Promise<RevokeEntityPermissionResponse> {
    return this.request("RevokeEntityPermission", req, cb)
  }

  /**
   * 删除工作空间角色
   */
  async DeleteWorkspaceRole(
    req: DeleteWorkspaceRoleRequest,
    cb?: (error: string, rep: DeleteWorkspaceRoleResponse) => void
  ): Promise<DeleteWorkspaceRoleResponse> {
    return this.request("DeleteWorkspaceRole", req, cb)
  }

  /**
   * 分页查询数据库名称列表
   */
  async ListSchemaNames(
    req: ListSchemaNamesRequest,
    cb?: (error: string, rep: ListSchemaNamesResponse) => void
  ): Promise<ListSchemaNamesResponse> {
    return this.request("ListSchemaNames", req, cb)
  }

  /**
   * 更新计算资源
   */
  async UpdateCompute(
    req: UpdateComputeRequest,
    cb?: (error: string, rep: UpdateComputeResponse) => void
  ): Promise<UpdateComputeResponse> {
    return this.request("UpdateCompute", req, cb)
  }

  /**
   * 根据标签ID和值ID批量查询标签名称和标签值，结果与请求QueryItems保持顺序对应。
   */
  async GetTags(
    req: GetTagsRequest,
    cb?: (error: string, rep: GetTagsResponse) => void
  ): Promise<GetTagsResponse> {
    return this.request("GetTags", req, cb)
  }

  /**
   * 获取工作流详细信息
   */
  async GetWorkflow(
    req: GetWorkflowRequest,
    cb?: (error: string, rep: GetWorkflowResponse) => void
  ): Promise<GetWorkflowResponse> {
    return this.request("GetWorkflow", req, cb)
  }

  /**
   * 创建schema
   */
  async CreateSchema(
    req: CreateSchemaRequest,
    cb?: (error: string, rep: CreateSchemaResponse) => void
  ): Promise<CreateSchemaResponse> {
    return this.request("CreateSchema", req, cb)
  }

  /**
   * 分页获取模型信息
   */
  async ListModels(
    req: ListModelsRequest,
    cb?: (error: string, rep: ListModelsResponse) => void
  ): Promise<ListModelsResponse> {
    return this.request("ListModels", req, cb)
  }

  /**
   * 删除控制台用户组，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async DeleteConsoleGroups(
    req: DeleteConsoleGroupsRequest,
    cb?: (error: string, rep: DeleteConsoleGroupsResponse) => void
  ): Promise<DeleteConsoleGroupsResponse> {
    return this.request("DeleteConsoleGroups", req, cb)
  }

  /**
   * 查询工作空间列表，该接口为控制台级接口，仅支持在中心地域调用：国内站请传入 ap-guangzhou，国际站请传入 ap-singapore；其他地域调用将返回 UnsupportedRegion。
   */
  async ListWorkspaces(
    req: ListWorkspacesRequest,
    cb?: (error: string, rep: ListWorkspacesResponse) => void
  ): Promise<ListWorkspacesResponse> {
    return this.request("ListWorkspaces", req, cb)
  }

  /**
     * 获取文件的元信息，可选包含文件内容，支持按版本读取历史快照。

**前置条件**
1. FileId 与 FilePath 二选一，至少传一个；同时传时以 FileId 为准；
2. 对应文件必须存在，且调用方对该文件有读权限；
3. 传 VersionId 时该版本必须存在。

**错误码（Module 均为 `Studio`）**

| 错误码（Code） | InnerCode | 描述 | 处理建议 |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | 缺少 WorkspaceId | 请传入 WorkspaceId |
| `MissingParameter.FileId` | 1030003 | FileId 与 FilePath 同时为空 | FileId 与 FilePath 二选一，至少传一个 |
| `InvalidParameterValue.FileType` | 1030102 | FileType 取值不支持 | FileType 取 FILE/NOTEBOOK_FILE/SQL_FILE |
| `ResourceNotFound.FileNotFound` | 1030203 | 文件不存在或已删除 | 请确认 FileId 或 FilePath |
| `ResourceNotFound.FileVersionNotFound` | 1030205 | 指定的文件版本不存在 | 请确认 VersionId，或调用 ListFileVersions 获取 |
| `UnauthorizedOperation.FileReadDenied` | 1030304 | 对该文件无读权限 | 请联系文件负责人或空间管理员授权 |
| `InternalError` | 1030900 | 服务内部异常 | 请携带 RequestId 联系支持 |
     */
  async GetFile(
    req: GetFileRequest,
    cb?: (error: string, rep: GetFileResponse) => void
  ): Promise<GetFileResponse> {
    return this.request("GetFile", req, cb)
  }

  /**
   * 分页查询数据表名称列表
   */
  async ListTableNames(
    req: ListTableNamesRequest,
    cb?: (error: string, rep: ListTableNamesResponse) => void
  ): Promise<ListTableNamesResponse> {
    return this.request("ListTableNames", req, cb)
  }

  /**
   * 查询view详情
   */
  async GetView(
    req: GetViewRequest,
    cb?: (error: string, rep: GetViewResponse) => void
  ): Promise<GetViewResponse> {
    return this.request("GetView", req, cb)
  }

  /**
   * 批量查询资产的标签信息。
   */
  async GetAssetTags(
    req: GetAssetTagsRequest,
    cb?: (error: string, rep: GetAssetTagsResponse) => void
  ): Promise<GetAssetTagsResponse> {
    return this.request("GetAssetTags", req, cb)
  }

  /**
   * 查询所有支持的实体类型及显示名称
   */
  async ListEntityTypeMetas(
    req: ListEntityTypeMetasRequest,
    cb?: (error: string, rep: ListEntityTypeMetasResponse) => void
  ): Promise<ListEntityTypeMetasResponse> {
    return this.request("ListEntityTypeMetas", req, cb)
  }

  /**
     * 修改工作空间用户标签
本接口为整体覆盖式修改：每次调用以请求中的 Tags 为准，替换指定用户的全部直绑标签，而非增量追加。
1、传入 Tags（含 TagId/TagValueId）：替换为该批标签
2、不传 Tags 或传入空数组（"Tags": []）：将清除 UserUins 中所有用户的全部直绑标签，且操作不可逆，请谨慎调用
3、多个用户将共享同一批 Tags；仅修改单个用户时，UserUins 请只传该用户
4、仅清除用户直绑（Source=1）的标签，用户从用户组继承的标签（Source=2）不受影响
     */
  async UpdateWorkspaceUsersTags(
    req: UpdateWorkspaceUsersTagsRequest,
    cb?: (error: string, rep: UpdateWorkspaceUsersTagsResponse) => void
  ): Promise<UpdateWorkspaceUsersTagsResponse> {
    return this.request("UpdateWorkspaceUsersTags", req, cb)
  }

  /**
   * 查询特征表列表
   */
  async ListFeatureTables(
    req: ListFeatureTablesRequest,
    cb?: (error: string, rep: ListFeatureTablesResponse) => void
  ): Promise<ListFeatureTablesResponse> {
    return this.request("ListFeatureTables", req, cb)
  }

  /**
   * 创建定时任务。
   */
  async CreateScheduledTask(
    req: CreateScheduledTaskRequest,
    cb?: (error: string, rep: CreateScheduledTaskResponse) => void
  ): Promise<CreateScheduledTaskResponse> {
    return this.request("CreateScheduledTask", req, cb)
  }

  /**
   * 批量获取表的元数据。使用场景：根据表的全名列表（catalogName.schemaName.tableName）批量获取表的详细元数据信息。前置条件：需要有对应workspace的读权限，仅返回当前workspace有权限的catalog下的表。权限校验：通过getAuthedCatalogNames获取有权限的catalogName进行过滤，不在权限范围内的表会被静默跳过。限制：FullNames最大支持20个表全名
   */
  async GetTables(
    req: GetTablesRequest,
    cb?: (error: string, rep: GetTablesResponse) => void
  ): Promise<GetTablesResponse> {
    return this.request("GetTables", req, cb)
  }

  /**
   * 更新定时任务（PATCH 语义，只传需要更新的字段）。SkillIds/ModelId 变化会在下次执行时重建沙箱 Runtime；MCPIds 变化仅刷新 prompt 软引导，不重建 Runtime。三态字段（SkillIds、MCPIds）：不传保持原值、传空串清空、传非空覆盖。
   */
  async UpdateScheduledTask(
    req: UpdateScheduledTaskRequest,
    cb?: (error: string, rep: UpdateScheduledTaskResponse) => void
  ): Promise<UpdateScheduledTaskResponse> {
    return this.request("UpdateScheduledTask", req, cb)
  }

  /**
   * 查询schema详情
   */
  async GetSchema(
    req: GetSchemaRequest,
    cb?: (error: string, rep: GetSchemaResponse) => void
  ): Promise<GetSchemaResponse> {
    return this.request("GetSchema", req, cb)
  }

  /**
   * 批量更新实体操作权限
   */
  async UpdateEntityPermission(
    req: UpdateEntityPermissionRequest,
    cb?: (error: string, rep: UpdateEntityPermissionResponse) => void
  ): Promise<UpdateEntityPermissionResponse> {
    return this.request("UpdateEntityPermission", req, cb)
  }

  /**
   * 查询工作空间角色列表
   */
  async ListWorkspaceRoles(
    req: ListWorkspaceRolesRequest,
    cb?: (error: string, rep: ListWorkspaceRolesResponse) => void
  ): Promise<ListWorkspaceRolesResponse> {
    return this.request("ListWorkspaceRoles", req, cb)
  }

  /**
   * 删除数据卷
   */
  async DeleteVolume(
    req: DeleteVolumeRequest,
    cb?: (error: string, rep: DeleteVolumeResponse) => void
  ): Promise<DeleteVolumeResponse> {
    return this.request("DeleteVolume", req, cb)
  }

  /**
   * 获取模型版本详情
   */
  async GetModelVersion(
    req: GetModelVersionRequest,
    cb?: (error: string, rep: GetModelVersionResponse) => void
  ): Promise<GetModelVersionResponse> {
    return this.request("GetModelVersion", req, cb)
  }

  /**
   * 删除schema
   */
  async DeleteSchema(
    req: DeleteSchemaRequest,
    cb?: (error: string, rep: DeleteSchemaResponse) => void
  ): Promise<DeleteSchemaResponse> {
    return this.request("DeleteSchema", req, cb)
  }

  /**
   * 创建工作空间角色
   */
  async CreateWorkspaceRole(
    req: CreateWorkspaceRoleRequest,
    cb?: (error: string, rep: CreateWorkspaceRoleResponse) => void
  ): Promise<CreateWorkspaceRoleResponse> {
    return this.request("CreateWorkspaceRole", req, cb)
  }

  /**
   * 运行工作流
   */
  async RunWorkflow(
    req: RunWorkflowRequest,
    cb?: (error: string, rep: RunWorkflowResponse) => void
  ): Promise<RunWorkflowResponse> {
    return this.request("RunWorkflow", req, cb)
  }

  /**
   * 更新分析空间基础信息（名称、描述、示例问题）。Name 和 Description 未传时保持不变；ExampleQuestions 为必填全量覆盖字段。资源绑定更新请调用 UpdateAnalysisSpaceResources。
   */
  async UpdateAnalysisSpace(
    req: UpdateAnalysisSpaceRequest,
    cb?: (error: string, rep: UpdateAnalysisSpaceResponse) => void
  ): Promise<UpdateAnalysisSpaceResponse> {
    return this.request("UpdateAnalysisSpace", req, cb)
  }

  /**
   * 查询catalog详情
   */
  async GetCatalog(
    req: GetCatalogRequest,
    cb?: (error: string, rep: GetCatalogResponse) => void
  ): Promise<GetCatalogResponse> {
    return this.request("GetCatalog", req, cb)
  }

  /**
   * 查询会话任务运行状态（支持批量）
   */
  async GetSessionStatus(
    req: GetSessionStatusRequest,
    cb?: (error: string, rep: GetSessionStatusResponse) => void
  ): Promise<GetSessionStatusResponse> {
    return this.request("GetSessionStatus", req, cb)
  }

  /**
   * 创建标签，支持批量创建标签及其标签值。
   */
  async CreateTags(
    req: CreateTagsRequest,
    cb?: (error: string, rep: CreateTagsResponse) => void
  ): Promise<CreateTagsResponse> {
    return this.request("CreateTags", req, cb)
  }

  /**
     * 修改函数信息
使用场景：修改函数的注释，按需传入NewComment字段
前置条件：函数必须存在
     */
  async UpdateFunction(
    req: UpdateFunctionRequest,
    cb?: (error: string, rep: UpdateFunctionResponse) => void
  ): Promise<UpdateFunctionResponse> {
    return this.request("UpdateFunction", req, cb)
  }

  /**
   * 查询工作空间用户组用户列表
   */
  async ListWorkspaceGroupUsers(
    req: ListWorkspaceGroupUsersRequest,
    cb?: (error: string, rep: ListWorkspaceGroupUsersResponse) => void
  ): Promise<ListWorkspaceGroupUsersResponse> {
    return this.request("ListWorkspaceGroupUsers", req, cb)
  }

  /**
     * 在Studio（统一开发 IDE）的工作空间文件树中新建一个文件（Notebook/SQL/Python等），创建成功后返回文件的完整元信息。

**前置条件**
1. WorkspaceId 对应工作空间存在，且调用方为该工作空间成员；
2. ParentFolderPath 对应的父文件夹必须存在，且调用方对其有写权限（根目录传 `/`）；
3. FileName 在同一父文件夹下不能重名（含后缀比较）；
4. FileName 后缀必须与 FileType 匹配（`.ipynb`↔`NOTEBOOK_FILE`、`.sql`↔`SQL_FILE`）；
5. 需带文件内容创建时通过 Storage 传入（大文件走 COS 中转，小文件放 Storage.Content）。
     */
  async CreateFile(
    req: CreateFileRequest,
    cb?: (error: string, rep: CreateFileResponse) => void
  ): Promise<CreateFileResponse> {
    return this.request("CreateFile", req, cb)
  }

  /**
   * 发布SQL脚本
   */
  async PublishQuery(
    req: PublishQueryRequest,
    cb?: (error: string, rep: PublishQueryResponse) => void
  ): Promise<PublishQueryResponse> {
    return this.request("PublishQuery", req, cb)
  }

  /**
   * 查询table详情
   */
  async GetTable(
    req: GetTableRequest,
    cb?: (error: string, rep: GetTableResponse) => void
  ): Promise<GetTableResponse> {
    return this.request("GetTable", req, cb)
  }

  /**
   * 删除语义实体（YAML格式）
   */
  async DeleteSemanticModel(
    req: DeleteSemanticModelRequest,
    cb?: (error: string, rep: DeleteSemanticModelResponse) => void
  ): Promise<DeleteSemanticModelResponse> {
    return this.request("DeleteSemanticModel", req, cb)
  }

  /**
   * 查询执行记录列表
   */
  async ListScheduledTaskLogs(
    req?: ListScheduledTaskLogsRequest,
    cb?: (error: string, rep: ListScheduledTaskLogsResponse) => void
  ): Promise<ListScheduledTaskLogsResponse> {
    return this.request("ListScheduledTaskLogs", req, cb)
  }
}
