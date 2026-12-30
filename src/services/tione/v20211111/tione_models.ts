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
 * DescribeEvaluationsMetrics返回参数结构体
 */
export interface DescribeEvaluationsMetricsResponse {
  /**
   * 所有任务相关联的评测指标
   */
  EvaluationModelMetrics?: Array<EvaluationModelMetrics>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateNotebookImage返回参数结构体
 */
export interface CreateNotebookImageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDataSource请求参数结构体
 */
export interface UpdateDataSourceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>数据源ID</p>
   */
  Id?: string
  /**
   * <p>数据源名称</p>
   */
  Name?: string
  /**
   * <p>数据源权限，取值有RW RO</p>
   */
  Permission?: string
  /**
   * <p>数据源挂载配置</p>
   */
  MountConfigure?: MountConfigureInfo
  /**
   * <p>挂载数据源时默认填充的容器内路径</p>
   */
  ContainerPath?: string
}

/**
 * DescribeExport返回参数结构体
 */
export interface DescribeExportResponse {
  /**
   * <p>日志下载任务的ID</p>
   */
  ExportId?: string
  /**
   * <p>日志下载文件名</p>
   */
  FileName?: string
  /**
   * <p>日志导出路径,有效期一个小时，请尽快使用该路径下载。</p>
   */
  CosPath?: string
  /**
   * <p>下载任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>日志文件大小</p>
   */
  FileSize?: string
  /**
   * <p>日志下载状态。Processing:导出正在进行中，Completed:导出完成，Failed:导出失败，Expired:日志导出已过期(三天有效期), Queuing 排队中</p>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Notebook列表元素
 */
export interface NotebookSetItem {
  /**
   * <p>notebook ID</p>
   */
  Id?: string
  /**
   * <p>notebook 名称</p>
   */
  Name?: string
  /**
   * <p>计费模式</p>
   */
  ChargeType?: string
  /**
   * <p>资源配置</p>
   */
  ResourceConf?: ResourceConf
  /**
   * <p>预付费资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>存储卷大小</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSizeInGB?: number
  /**
   * <p>计费金额信息，eg：2.00元/小时 (for后付费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfos?: Array<string>
  /**
   * <p>标签配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimeInSeconds?: number
  /**
   * <p>计费状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeStatus?: string
  /**
   * <p>状态</p>
   */
  Status?: string
  /**
   * <p>错误原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>Pod名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodName?: string
  /**
   * <p>后付费资源规格名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceTypeAlias?: string
  /**
   * <p>预付费资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>是否自动终止</p>
   */
  AutoStopping?: boolean
  /**
   * <p>自动停止时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutomaticStopTime?: number
  /**
   * <p>存储的类型。取值包含：<br>    FREE:        预付费的免费存储<br>    CLOUD_PREMIUM： 高性能云硬盘<br>    CLOUD_SSD： SSD云硬盘<br>    CFS:     CFS存储，包含NFS和turbo</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceType?: string
  /**
   * <p>CFS存储的配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceCFS?: CFSConfig
  /**
   * <p>notebook 信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>notebook用户类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserTypes?: Array<string>
  /**
   * <p>SSH配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SSHConfig?: SSHConfig
  /**
   * <p>GooseFS存储配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceGooseFS?: GooseFS
  /**
   * <p>子用户ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUin?: string
  /**
   * <p>子用户名称</p>
   */
  SubUinName?: string
  /**
   * <p>AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>容器服务暴露端口配置</p>
   */
  ExposePortConfig?: ExposePortConfig
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>操作者信息</p>
   */
  LatestOperatorInfo?: OperatorInfo
  /**
   * <p>预付费专用资源组</p>
   */
  ResourceGroupInstanceId?: string
}

/**
 * DescribeBillingResourceGroupAttachedWorkspaces返回参数结构体
 */
export interface DescribeBillingResourceGroupAttachedWorkspacesResponse {
  /**
   * <p>工作空间列表</p>
   */
  Workspaces?: Array<ResourceGroupAttachedWorkspace>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDataSources返回参数结构体
 */
export interface DescribeDataSourcesResponse {
  /**
   * 数据源列表
   */
  DataSourceInfos?: Array<DataSourceInfo>
  /**
   * 总条数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 镜像 CLS ConditionInfo（免鉴权条件）
 */
export interface ClsConditionInfo {
  /**
   * 条件属性，目前只支持 VpcID
   */
  Attributes?: string
  /**
   * 条件规则，1:等于，2:不等于
   */
  Rule?: number
  /**
   * 对应条件属性的值
   */
  ConditionValue?: string
}

/**
 * DescribeCrossAccountLogsets返回参数结构体
 */
export interface DescribeCrossAccountLogsetsResponse {
  /**
   * 分页的总数目
   */
  TotalCount?: number
  /**
   * 日志集列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Logsets?: Array<ClsLogsetInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 公有云数据源结构
 */
export interface PublicDataSourceFS {
  /**
   * 数据源id
   */
  DataSourceId?: string
  /**
   * 相对数据源子路径
   */
  SubPath?: string
}

/**
 * ModifyWorkspaceMembers返回参数结构体
 */
export interface ModifyWorkspaceMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluation请求参数结构体
 */
export interface DescribeObjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务id</p>
   */
  TaskId?: string
}

/**
 * DescribeEvaluationJudgeTemplateContent返回参数结构体
 */
export interface DescribeEvaluationJudgeTemplateContentResponse {
  /**
   * 打分模板内容
   */
  Content?: string
  /**
   * 相关联的模板信息
   */
  RelatedTemplateInfos?: Array<JudgeTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 设备对应的镜像信息
 */
export interface DeviceImageInfo {
  /**
   * 设备类型, 支持GPU等
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeviceType?: string
  /**
   * 镜像信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageInfo?: ImageInfo
}

/**
 * 指标和权重
 */
export interface WeightOfMetric {
  /**
   * 指标名
   */
  MetricName?: string
  /**
   * 指标的权重
   */
  Weight?: number
}

/**
 * 裁判模型打分详情
 */
export interface JudgeModelDetail {
  /**
   * Prompt输入
   */
  Prompt?: string
  /**
   * 对应需求单区域3节点1的“模型评价”
   */
  Response?: string
  /**
   * 错误信息
   */
  Error?: string
  /**
   * 裁判模型名称
   */
  JudgeName?: string
}

/**
 * CreateDataSource请求参数结构体
 */
export interface CreateDataSourceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>数据源名称</p>
   */
  Name?: string
  /**
   * <p>数据源类型英文名</p>
   */
  Type?: string
  /**
   * <p>数据源权限，取值有RW RO</p>
   */
  Permission?: string
  /**
   * <p>存储实例ID</p>
   */
  StorageId?: string
  /**
   * <p>数据源挂载配置</p>
   */
  MountConfigure?: MountConfigureInfo
  /**
   * <p>标签配置</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>挂载数据源时默认填充的容器内路径</p>
   */
  ContainerPath?: string
}

/**
 * DescribePerformanceEvaluationOutputs返回参数结构体
 */
export interface DescribePerformanceEvaluationOutputsResponse {
  /**
   * <p>下载链接</p>
   */
  EvaluationCosUrl?: string
  /**
   * <p>评测名称</p>
   */
  Name?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyObjectiveEvaluation返回参数结构体
 */
export interface ModifyObjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务的调用信息，服务组下唯一
 */
export interface ServiceCallInfo {
  /**
   * 服务组id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGroupId?: string
  /**
   * 内网http调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpAddr?: string
  /**
   * 内网https调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpsAddr?: string
  /**
   * 内网http调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  OuterHttpAddr?: string
  /**
   * 内网https调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  OuterHttpsAddr?: string
  /**
   * 调用key
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppKey?: string
  /**
   * 调用secret
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppSecret?: string
  /**
   * 鉴权是否开启
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthorizationEnable?: boolean
}

/**
 * cos的路径信息
 */
export interface CosPathInfo {
  /**
   * <p>存储桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket: string
  /**
   * <p>所在地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region: string
  /**
   * <p>路径列表，目前只支持单个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paths: Array<string>
  /**
   * <p>COSFS 自定义挂载参数，用于覆盖 cosfs2 默认配置。</p>
   */
  MountParams?: string
  /**
   * <p>COS 高性能桶（Rapid Bucket）所在可用区</p>
   */
  Zone?: string
  /**
   * <p>COS 高性能桶所在私有网络 ID</p>
   */
  VpcId?: string
  /**
   * <p>COS 高性能桶所在子网 ID</p>
   */
  SubnetId?: string
}

/**
 * 基线对比概览中的基线摘要
 */
export interface BaselineComparisonBrief {
  /**
   * 基线ID
   */
  BaselineId?: string
  /**
   * 基线名称
   */
  Name?: string
  /**
   * 基线类别，只会是 QUALITY 或 EFFICIENCY；CAPABILITY 基线不参与对比
   */
  Category?: string
  /**
   * 基线更新时间
   */
  UpdateTime?: string
}

/**
 * DeleteBillingResourceGroup返回参数结构体
 */
export interface DeleteBillingResourceGroupResponse {
  /**
   * 资源组id
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationPathName请求参数结构体
 */
export interface DescribeEvaluationPathNameRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 要查询的物料类型
   */
  MaterialType?: string
  /**
   * CFS信息
   */
  CFSConfig?: SimpleCFSConfig
}

/**
 * 挂载的实例列表
 */
export interface MountInstanceInfo {
  /**
   * <p>类型英文名</p>
   */
  Type?: string
  /**
   * <p>存储实例ID</p>
   */
  StorageId?: string
  /**
   * <p>存储实例名称</p>
   */
  StorageName?: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>0： 可挂载（正常）</li><li>1： 不可挂载（挂载限制）</li><li>2： 不可挂载（存储配置关闭）</li></ul>
   */
  Status?: number
  /**
   * <p>额外配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraConf?: StorageExtraConf
}

/**
 * 资源组节点运行任务信息
 */
export interface ResourceInstanceRunningJobInfo {
  /**
   * <p>pod名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodName?: string
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: string
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务自定义名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
}

/**
 * 镜像列表过滤
 */
export interface ImageFIlter {
  /**
   * 过滤字段名称
   */
  Name: string
  /**
   * 过滤值
   */
  Values: Array<string>
  /**
   * 是否反选
   */
  Negative?: boolean
}

/**
 * ModifyBaseline返回参数结构体
 */
export interface ModifyBaselineResponse {
  /**
   * <p>基线标准ID</p>
   */
  BaselineId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 基线对比概览中按模型身份聚合的基线列表
 */
export interface BaselineComparisonModelSummary {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 该模型身份下的可对比基线，按更新时间降序、基线ID升序
注意：此字段可能返回 null，表示取不到有效值。
   */
  Baselines?: Array<BaselineComparisonBrief>
}

/**
 * DeleteModelService返回参数结构体
 */
export interface DeleteModelServiceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型评测预热配置
 */
export interface WarmupConfig {
  /**
   * 预热时长（秒）
   */
  WarmupDurationInSeconds?: number
  /**
   * 预热并发数
   */
  WarmupConcurrency?: number
  /**
   * 预热数据集
   */
  WarmupDataset?: WarmupDataset
}

/**
 * 工作空间任务信息
 */
export interface WorkspaceTaskInfo {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>任务类型</p>
   */
  ResourceTaskType?: string
  /**
   * <p>任务所属资源组</p>
   */
  ResourceGroupId?: string
}

/**
 * DeletePerformanceEvaluation返回参数结构体
 */
export interface DeletePerformanceEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于表示百分比或数量
 */
export interface NumOrPercent {
  /**
   * Num,Percent ,分别表示数量和百分比，默认为 Num
   */
  Type?: string
  /**
   * 数值
   */
  Value?: number
}

/**
 * DescribeModelAccelerateVersions返回参数结构体
 */
export interface DescribeModelAccelerateVersionsResponse {
  /**
   * 优化模型总数； 注意接口是分页拉取的，total是指优化模型节点总数，不是本次返回中ModelAccelerateVersions数组的大小
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 优化模型列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccelerateVersions?: Array<ModelAccelerateVersion>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUploadedAggregatedMetricsFiles请求参数结构体
 */
export interface DescribeUploadedAggregatedMetricsFilesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 资源组运行中的任务信息
 */
export interface ResourceGroupRunningJobInfo {
  /**
   * <p>任务类型</p>
   */
  TaskType?: string
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务运行实例ID</p>
   */
  TaskInstanceId?: string
  /**
   * <p>占用资源的时长，单位秒</p>
   */
  RunningSeconds?: number
  /**
   * <p>资源配置信息</p>
   */
  TaskResourceInfos?: Array<TaskResourceInfo>
  /**
   * <p>用户UIN</p>
   */
  Uin?: string
  /**
   * <p>子账号UIN</p>
   */
  SubUin?: string
  /**
   * <p>子账号名称</p>
   */
  SubUinName?: string
  /**
   * <p>GPU平均利用率</p>
   */
  TaskGpuUtilizationAvg?: number
  /**
   * <p>GPU最大利用率</p>
   */
  TaskGpuUtilizationMax?: number
  /**
   * <p>资源组节点信息</p>
   */
  InstanceSet?: Array<ResourceInstanceInfo>
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>运行的pod的名称</p>
   */
  PodNames?: Array<string>
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>任务所在的工作空间信息</p>
   */
  WorkspaceBriefInfo?: WorkspaceBriefInfo
  /**
   * <p>源头任务ID</p>
   */
  OriginalTaskId?: string
  /**
   * <p>任务运行优先级 0-9（0 为最高），默认值为5</p>
   */
  Priority?: number
}

/**
 * DescribeEvaluationModelInfoList请求参数结构体
 */
export interface DescribeEvaluationModelInfoListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 查询视图：BY_SUPPLIER 按供应商聚合，BY_MODEL 按模型记录平铺
   */
  Mode?: string
  /**
   * Filter.Name: - Supplier 供应商名称 - ModelName 模型名称 - SupplierId 供应商ID - ModelInfoId 模型ID
   */
  Filters?: Array<Filter>
  /**
   * 分页偏移量，默认 0
   */
  Offset?: number
  /**
   * 分页大小，取值范围 (0, 1000]
   */
  Limit?: number
}

/**
 * DeleteBaseline请求参数结构体
 */
export interface DeleteBaselineRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>基线标准ID</p>
   */
  BaselineId?: string
}

/**
 * CreateObjectiveEvaluation请求参数结构体
 */
export interface CreateObjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>模型配置</p>
   */
  Models?: Array<EvalModel>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建来源</p>
   */
  CreateSource?: string
  /**
   * <p>计费</p>
   */
  ChargeType?: string
  /**
   * <p>资源</p>
   */
  ResourceGroupId?: string
  /**
   * <p>预付费资源</p>
   */
  Resources?: ResourceInfo
  /**
   * <p>资源类型</p>
   */
  InstanceType?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>资源组类型</p>
   */
  ResourceGroupSWType?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>评测集</p>
   */
  InputDatasets?: Array<SimpleCFSConfig>
  /**
   * <p>后付费资源信息</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>草稿-&gt;任务需填写</p>
   */
  TaskId?: string
  /**
   * <p>评测模式</p>
   */
  Mode?: string
  /**
   * <p>自定义评测模式评测集资源</p>
   */
  JobResource?: EvaluationResource
  /**
   * <p>评测模板</p>
   */
  EvaluationTemplate?: EvaluationTemplate
  /**
   * <p>评测次数</p>
   */
  Repetition?: number
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * UpdateMountLimit请求参数结构体
 */
export interface UpdateMountLimitRequest {
  /**
   * 数据源类型英文名
   */
  Type: string
  /**
   * 存储实例ID
   */
  StorageId: string
  /**
   * 限制开关是否开启，只有开启时才有限制，默认关闭
   */
  LimitMount: boolean
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 竞价类型节点购买参数
 */
export interface SpotPaidNode {
  /**
   * <p>计费类型, 竞价默认写SPOTPAID</p>
   */
  InstanceChargeType?: string
  /**
   * <p>实例所属可用区</p>
   */
  Placement?: Placement
  /**
   * <p>实例机型, S5.LARGE4</p>
   */
  InstanceType?: string
  /**
   * <p>实例系统盘配置信息</p>
   */
  SystemDisk?: SystemDisk
  /**
   * <p>实例数据盘配置信息</p>
   */
  DataDisks?: Array<DataDisk>
  /**
   * <p>私有网络相关信息配置</p>
   */
  VirtualPrivateCloud?: VirtualPrivateCloud
  /**
   * <p>网络带宽相关信息配置</p>
   */
  InternetAccessible?: InternetAccessible
  /**
   * <p>购买实例数量</p>
   */
  InstanceCount?: number
  /**
   * <p>实例计费参数</p>
   */
  InstanceMarketOptions?: InstanceMarketOptions
  /**
   * <p>高性能计算集群ID</p>
   */
  HpcClusterId?: string
  /**
   * <p>实例所属安全组</p>
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>是否自动续买</p>
   */
  AutoRenew?: boolean
  /**
   * <p>实例名称模板</p>
   */
  InstanceName?: string
}

/**
 * CreateMountLimit返回参数结构体
 */
export interface CreateMountLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNotebook请求参数结构体
 */
export interface ModifyNotebookRequest {
  /**
   * <p>notebook id</p>
   */
  Id: string
  /**
   * <p>名称。不超过60个字符，仅支持中英文、数字、下划线&quot;_&quot;、短横&quot;-&quot;，只能以中英文、数字开头</p>
   */
  Name: string
  /**
   * <p>（不允许修改）计算资源付费模式 ，可选值为：<br>PREPAID：预付费，即包年包月<br>POSTPAID_BY_HOUR：按小时后付费</p>
   */
  ChargeType: string
  /**
   * <p>计算资源配置</p>
   */
  ResourceConf: ResourceConf
  /**
   * <p>是否自动停止</p>
   */
  AutoStopping: boolean
  /**
   * <p>是否访问公网</p>
   */
  DirectInternetAccess: boolean
  /**
   * <p>是否ROOT权限</p>
   */
  RootAccess: boolean
  /**
   * <p>是否上报日志</p>
   */
  LogEnable: boolean
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>资源组ID(for预付费)</p>
   */
  ResourceGroupId?: string
  /**
   * <p>（不允许修改）Vpc-Id</p>
   */
  VpcId?: string
  /**
   * <p>（不允许修改）子网Id</p>
   */
  SubnetId?: string
  /**
   * <p>存储卷大小，单位GB</p>
   */
  VolumeSizeInGB?: number
  /**
   * <p>（不允许修改）存储的类型。取值包含：<br>    FREE:    预付费的免费存储<br>    CLOUD_PREMIUM： 高性能云硬盘<br>    CLOUD_SSD： SSD云硬盘<br>    CFS:     CFS存储，包含NFS和turbo</p>
   */
  VolumeSourceType?: string
  /**
   * <p>（不允许修改）CFS存储的配置</p>
   */
  VolumeSourceCFS?: CFSConfig
  /**
   * <p>日志配置</p>
   */
  LogConfig?: LogConfig
  /**
   * <p>生命周期脚本的ID</p>
   */
  LifecycleScriptId?: string
  /**
   * <p>默认GIT存储库的ID</p>
   */
  DefaultCodeRepoId?: string
  /**
   * <p>其他GIT存储库的ID，最多3个</p>
   */
  AdditionalCodeRepoIds?: Array<string>
  /**
   * <p>自动停止时间，单位小时</p>
   */
  AutomaticStopTime?: number
  /**
   * <p>标签配置</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>数据配置，只支持WEDATA_HDFS</p>
   */
  DataConfigs?: Array<DataConfig>
  /**
   * <p>镜像信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>镜像类型，包括SYSTEM、TCR、CCR</p>
   */
  ImageType?: string
  /**
   * <p>SSH配置</p>
   */
  SSHConfig?: SSHConfig
  /**
   * <p>自定义环境变量</p>
   */
  Envs?: Array<EnvVar>
  /**
   * <p>暴露容器端口配置</p>
   */
  ExposePortConfig?: ExposePortConfig
  /**
   * <p>系统盘信息</p>
   */
  SystemDiskConfig?: SystemDiskConfig
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>Isaac Sim GUI 配置</p>
   */
  IsaacSimConfig?: IsaacSimConfig
  /**
   * <p>开发机 worker 配置</p>
   */
  WorkerConfig?: WorkerConfig
  /**
   * <p>资源供应属性</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * <p>队列ID</p>
   */
  Queues?: Array<string>
  /**
   * <p>开发机调度策略</p>
   */
  SchedulePolicy?: NotebookSchedulePolicy
}

/**
 * DescribeModelServiceCallInfo请求参数结构体
 */
export interface DescribeModelServiceCallInfoRequest {
  /**
   * 服务组id
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 服务分类
   * @deprecated
   */
  ServiceCategory?: string
}

/**
 * ModifyServiceGroupWeights返回参数结构体
 */
export interface ModifyServiceGroupWeightsResponse {
  /**
   * 更新权重后的服务组信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGroup?: ServiceGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubjectiveEvaluations请求参数结构体
 */
export interface DescribeSubjectiveEvaluationsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤
   */
  Filters?: Array<Filter>
  /**
   * Offset
   */
  Offset?: number
  /**
   * Limit
   */
  Limit?: number
  /**
   * 标签过滤
   */
  TagFilters?: Array<TagFilter>
  /**
   * 列表返回粒度 todo(wenxinglai): 后端目前仅校验 DetailLevel；RECORD_BRIEF / RECORD_DETAIL 的差异化返回暂未实现 空字符串或 `NONE`：仅返回每个逻辑任务的 latest execution（默认） `RECORD_BRIEF`：同时返回 ExecutionRecords `RECORD_DETAIL`：同时返回评测详情（TODO：暂未实现，预留枚举值）
   */
  DetailLevel?: string
}

/**
 * DeleteEvaluationModelInfo请求参数结构体
 */
export interface DeleteEvaluationModelInfoRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 待删除的供应商 ID；其下所属模型一并删除
   */
  SupplierId?: string
}

/**
 * DescribeBillingResourceGroupAttachedWorkspaces请求参数结构体
 */
export interface DescribeBillingResourceGroupAttachedWorkspacesRequest {
  /**
   * <p>资源组ID</p>
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeDataSource请求参数结构体
 */
export interface DescribeDataSourceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 数据源id
   */
  Id?: string
}

/**
 * http get 行为
 */
export interface HTTPGetAction {
  /**
   * http 路径
   */
  Path?: string
  /**
   * 调用端口
   */
  Port?: number
}

/**
 * 评测集的基线标准
 */
export interface EvaluationSetBaseline {
  /**
   * 评测项ID
   */
  EvaluationSetId?: string
  /**
   * 评测项名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头
   */
  Name?: string
  /**
   * 基线指标列表，至少1个元素；每个元素的名称不重复，且名称集合等于对应评测项的Dataset.MetricNames
   */
  BaselineMetricList?: Array<BaselineMetric>
  /**
   * 压测配置名称，取 PerformanceEvaluationConfig.Name 性能基线用于区分同一评测项下的多组压测配置，例如“并发10-短文本”和“并发50-长文本” 【后端校验】1. Category 为 EFFICIENCY 以外的基线必须为空; 2. 历史性能基线为空时按空配置参与对比
   */
  ConfigName?: string
}

/**
 * 预制镜像中的运行库详情
 */
export interface RuntimeLib {
  /**
   * <p>运行库名称</p>
   */
  Name?: string
  /**
   * <p>运行库版本号</p>
   */
  Version?: string
}

/**
 * 推理代码的信息
 */
export interface InferCodeInfo {
  /**
   * 推理代码所在的cos详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosPathInfo: CosPathInfo
}

/**
 * CreateSubjectiveEvaluation返回参数结构体
 */
export interface CreateSubjectiveEvaluationResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePresignedNotebookUrl返回参数结构体
 */
export interface CreatePresignedNotebookUrlResponse {
  /**
   * 携带认证TOKEN的URL
   */
  AuthorizedUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CVM实例信息与TI配置项信息
 */
export interface CVMInstanceWithSpec {
  /**
   * <p>CVM实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>CVM实例名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>配置项</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Spec?: Spec
  /**
   * <p>刊例价</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Price?: number
  /**
   * <p>无法纳管原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RejectedReasons?: Array<string>
  /**
   * <p>相关安全组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>VPC相关信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualPrivateCloud?: VPCInfo
  /**
   * <p>系统盘信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemDisk?: SystemDisk
  /**
   * <p>数据盘信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataDisks?: Array<DataDisk>
  /**
   * <p>节点的标签信息</p>
   */
  TagSet?: Array<Tag>
  /**
   * <p>本地盘信息</p>
   */
  LocalDiskTypeList?: Array<LocalDiskType>
  /**
   * <p>队列ID</p>
   */
  Quota?: number
}

/**
 * DescribeEvaluationCustomSpecList返回参数结构体
 */
export interface DescribeEvaluationCustomSpecListResponse {
  /**
   * 任务配置
   */
  CustomSpecList?: Array<EvaluationCustomSpec>
  /**
   * 总量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 镜像 CLS HighLightItem（高亮）
 */
export interface ClsHighLightItem {
  /**
   * 高亮的日志字段名称
   */
  Key?: string
  /**
   * 高亮的关键词
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<string>
}

/**
 * DescribeRoles返回参数结构体
 */
export interface DescribeRolesResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>角色列表</p>
   */
  Roles?: Array<RoleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 错误资源信息
 */
export interface FailResource {
  /**
   * 资源组节点id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailMsg?: string
}

/**
 * CreateAggregatedMetricConfig返回参数结构体
 */
export interface CreateAggregatedMetricConfigResponse {
  /**
   * 聚合指标配置ID
   */
  AggregatedMetricConfigId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteExport返回参数结构体
 */
export interface DeleteExportResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 本地磁盘规格
 */
export interface LocalDiskType {
  /**
   * 本地磁盘类型。
   */
  Type?: string
  /**
   * 本地磁盘属性。
   */
  PartitionType?: string
  /**
   * 本地磁盘最小值。
   */
  MinSize?: number
  /**
   * 本地磁盘最大值。
   */
  MaxSize?: number
  /**
   * 购买时本地盘是否为必选。取值范围：<br><li>REQUIRED：表示必选</li><li>OPTIONAL：表示可选。</li>
   */
  RequiredLength?: string
  /**
   * 购买时本地盘是否为必选。取值范围：<br><li>REQUIRED：表示必选</li><li>OPTIONAL：表示可选。</li>
   */
  Required?: string
}

/**
 * 默认内网调用信息
 */
export interface DefaultInnerCallInfo {
  /**
   * 可以进行调用的VPC-ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcIds?: Array<string>
  /**
   * 默认内网调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpAddr?: string
}

/**
 * 内置评测集数据
 */
export interface BuiltInEvaluationDatasetItem {
  /**
   * 内置数据集原始题目文本
   */
  Content?: string
  /**
   * 标准答案
   */
  GT?: string
}

/**
 * DescribePerformanceEvaluationList请求参数结构体
 */
export interface DescribePerformanceEvaluationListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页</p>
   */
  Offset?: number
  /**
   * <p>查询任务数量</p>
   */
  Limit?: number
  /**
   * <p>标签过滤条件</p>
   */
  TagFilters?: Array<TagFilter>
}

/**
 * ModifyObjevalTags返回参数结构体
 */
export interface ModifyObjevalTagsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 聚合指标所包含的数据集及其对应的评测指标
 */
export interface DetailedMetric {
  /**
   * 数据集名称
   */
  DatasetName?: string
  /**
   * 评测指标名称
   */
  MetricNames?: Array<string>
}

/**
 * DescribeSubjectiveEvaluationProgress返回参数结构体
 */
export interface DescribeSubjectiveEvaluationProgressResponse {
  /**
   * 评测进度
   */
  Progress?: number
  /**
   * 评测详细进度
   */
  Events?: Array<SubjectiveEvaluationEvent>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySubjectiveEvaluationName返回参数结构体
 */
export interface ModifySubjectiveEvaluationNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWorkspace返回参数结构体
 */
export interface DescribeWorkspaceResponse {
  /**
   * <p>项目ID</p>
   */
  TiProjectId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>运行中的任务信息</p>
   */
  RunningTasks?: Array<WorkspaceTaskInfo>
  /**
   * <p>空间创建人信息</p>
   */
  Creator?: UserBriefInfo
  /**
   * <p>当前空间拥有的角色信息</p>
   */
  OwnedRoles?: Array<RoleBriefInfo>
  /**
   * <p>空间成员信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemberInfo?: MemberInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 训练诊断工具配置
 */
export interface TrainToolConfig {
  /**
   * <p>是否开启 Hang 检测</p><p>默认值：false</p>
   */
  EnableHangMonitor?: boolean
  /**
   * <p>Hang 检测的节点列表</p>
   */
  HangMonitorNodes?: Array<string>
  /**
   * <p>Hang 超时时间</p><p>取值范围：[1, 14400]</p><p>单位：分</p>
   */
  LogHangTimeoutInMinute?: number
  /**
   * <p>是否开启训练诊断</p><p>默认值：false</p><p>只能在创建任务时指定，运行中不可修改；任务重启沿用创建时的值。</p>
   */
  EnableProfiling?: boolean
}

/**
 * ModifyRole请求参数结构体
 */
export interface ModifyRoleRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
  /**
   * <p>角色名称</p>
   */
  RoleName?: string
  /**
   * <p>描述</p>
   */
  Description?: string
}

/**
 * DescribePerformanceEvaluationReuseCandidates返回参数结构体
 */
export interface DescribePerformanceEvaluationReuseCandidatesResponse {
  /**
   * 命中的逻辑任务总数（MainTaskId 去重后）
   */
  TotalTaskCount?: number
  /**
   * 按压测配置名称聚合的逻辑任务数量（字段名沿用通用结构）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountsByDataset?: Array<EvaluationCountByDataset>
  /**
   * 当前页的 execution 候选，供用户选择具体 execution 复用
注意：此字段可能返回 null，表示取不到有效值。
   */
  Candidates?: Array<PerformanceEvaluationReuseCandidate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluationOutputs返回参数结构体
 */
export interface DescribeObjectiveEvaluationOutputsResponse {
  /**
   * 下载链接
   */
  EvaluationCosUrl?: string
  /**
   * 评测名称
   */
  Name?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubjectiveEvaluationOutputs请求参数结构体
 */
export interface DescribeSubjectiveEvaluationOutputsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * DeleteRole请求参数结构体
 */
export interface DeleteRoleRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
}

/**
 * 计费项询价单元
 */
export interface SpecUnit {
  /**
   * 计费项名称
   */
  SpecName: string
  /**
   * 计费项数量,建议不超过100万
   */
  SpecCount: number
}

/**
 * 镜像 CLS AnonymousInfo（日志主题免鉴权配置）
 */
export interface ClsAnonymousInfo {
  /**
   * 操作列表，支持 trackLog 和 realtimeProducer
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operations?: Array<string>
  /**
   * 条件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Conditions?: Array<ClsConditionInfo>
}

/**
 * DescribeModelServiceGroups请求参数结构体
 */
export interface DescribeModelServiceGroupsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100</p>
   */
  Limit?: number
  /**
   * <p>输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列</p>
   */
  Order?: string
  /**
   * <p>排序的依据字段， 取值范围 &quot;CreateTime&quot; &quot;UpdateTime&quot;</p>
   */
  OrderField?: string
  /**
   * <p>分页参数，支持的分页过滤Name包括：<br>[&quot;ClusterId&quot;, &quot;ServiceId&quot;, &quot;ServiceGroupName&quot;, &quot;ServiceGroupId&quot;,&quot;Status&quot;,&quot;CreatedBy&quot;,&quot;ModelVersionId&quot;]</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>标签过滤参数</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>服务分类</p>
   * @deprecated
   */
  ServiceCategory?: string
}

/**
 * 预加载文件
 */
export interface PreloadFileSource {
  /**
   * <p>文件缓存 id</p>
   */
  FileId?: string
  /**
   * <p>预加载文件类型</p>
   */
  PreloadFileType?: string
}

/**
 * ModelProgress
 */
export interface ModelProgress {
  /**
   * 模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: EvalModel
  /**
   * 已标注数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScoredCount?: number
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 人工标注得分
注意：此字段可能返回 null，表示取不到有效值。
   */
  Score?: number
}

/**
 * DescribeJudgeTemplateHints返回参数结构体
 */
export interface DescribeJudgeTemplateHintsResponse {
  /**
   * 打分模板输入提示
   */
  Hints?: Array<JudgeTemplateHint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateTrainingTask返回参数结构体
 */
export interface CreateTrainingTaskResponse {
  /**
   * <p>训练任务ID</p>
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillingResourceInstanceStatusStatistic请求参数结构体
 */
export interface DescribeBillingResourceInstanceStatusStatisticRequest {
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 是否用在现实历史节点
   */
  HistoryInstances?: boolean
}

/**
 * ModifyWorkspaceMembers请求参数结构体
 */
export interface ModifyWorkspaceMembersRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 初始化模式下返回的模型身份及其关联的全部评测模板
 */
export interface ComparisonModelTemplates {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 该模型身份关联的全部评测模板
注意：此字段可能返回 null，表示取不到有效值。
   */
  Templates?: Array<ComparisonTemplateBrief>
}

/**
 * DeleteModelService请求参数结构体
 */
export interface DeleteModelServiceRequest {
  /**
   * 服务id
   */
  ServiceId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 服务分类
   * @deprecated
   */
  ServiceCategory?: string
}

/**
 * 镜像 CLS LogInfo（一条原始日志）
 */
export interface ClsLogInfo {
  /**
   * 日志时间，单位 ms
   */
  Time?: number
  /**
   * 日志主题 ID
   */
  TopicId?: string
  /**
   * 日志主题名称
   */
  TopicName?: string
  /**
   * 日志来源 IP
   */
  Source?: string
  /**
   * 日志文件名称
   */
  FileName?: string
  /**
   * 日志上报请求包的 ID
   */
  PkgId?: string
  /**
   * 请求包内日志的 ID
   */
  PkgLogId?: string
  /**
   * 符合检索条件的关键词，用于高亮
注意：此字段可能返回 null，表示取不到有效值。
   */
  HighLights?: Array<ClsHighLightItem>
  /**
   * 日志内容的 Json 序列化字符串
   */
  LogJson?: string
  /**
   * 日志来源主机名称
   */
  HostName?: string
  /**
   * 原始日志（仅在日志创建索引异常时有值）
   */
  RawLog?: string
  /**
   * 日志创建索引异常原因（仅在日志创建索引异常时有值）
   */
  IndexStatus?: string
}

/**
 * 评测数据集-评测指标分数范围
 */
export interface MetricScoreRange {
  /**
   * <p>评测指标名称</p>
   */
  Name?: string
  /**
   * <p>该评测指标下最小评分值</p>
   */
  Min?: number
  /**
   * <p>该评测指标下最大评分值</p>
   */
  Max?: number
}

/**
 * DescribeJudgedDatum返回参数结构体
 */
export interface DescribeJudgedDatumResponse {
  /**
   * <p>数据类型</p><ul><li>BUILT_IN_OBJDS: 内置客观评测集：返回BuiltInEvaluationDatasetItem字段</li><li>USER: 用户评测集：返回Data字段</li></ul>
   */
  Type?: string
  /**
   * <p>在框1的“数据预览”里，按需求展示成：role为user的列表元素<br><pre><code>    [role:user] 1+1=?    [role:user] 1+2=?</code></pre></p><p>在框2里，展示每个字段，并且messages不做过滤，格式类似框1</p>
   */
  Data?: string
  /**
   * <p>内置评测集数据</p>
   */
  BuiltInEvaluationDatasetItem?: BuiltInEvaluationDatasetItem
  /**
   * <p>本数据集最多包含多少条数据（后续传入的 DatumIndex 需要小于等于该值）</p>
   */
  TotalCount?: number
  /**
   * <p>失败条数</p>
   */
  FailedCount?: number
  /**
   * <p>该条数据实际为第几条数据，用于进一步请求打分详情</p>
   */
  DatumIndex?: number
  /**
   * <p>评测指标分数范围筛选条件</p>
   */
  MetricScoreRangeList?: Array<MetricScoreRange>
  /**
   * <p>分数范围过滤后的数据总数</p>
   */
  FilteredTotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBillingResourceGroupHotBackup请求参数结构体
 */
export interface ModifyBillingResourceGroupHotBackupRequest {
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeWorkspaceQuotaUsage返回参数结构体
 */
export interface DescribeWorkspaceQuotaUsageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 裁判模型打分阶段。之所以使用 Type 区别类型，而不是使用不同的数据结构，是为了便于算法人员批量配置。
 */
export interface PipelineItem {
  /**
   * PREPROCESS 前处理     JUDGE_MODEL 裁判员模型
POSTPROCESS 后处理
   */
  Type?: string
  /**
   * （前处理/后处理的）脚本内容
   */
  FileContent?: string
  /**
   * 裁判模型配置
   */
  JudgeModel?: JudgeModel
  /**
   * 处理脚本模板ID
   */
  TemplateId?: string
}

/**
 * 工作空间
 */
export interface Workspace {
  /**
   * <p>项目ID</p>
   */
  TiProjectId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>绑定的资源组信息</p>
   * @deprecated
   */
  ResourceGroups?: Array<ResourceGroupInWorkspace>
  /**
   * <p>当前用户对此空间拥有的权限</p>
   */
  ActionType?: Array<string>
  /**
   * <p>工作空间状态</p>
   */
  Status?: string
}

/**
 * 基线对比中的评测项选项，含是否为已选基线的共同评测项及其指标选项
 */
export interface BaselineComparisonEvaluationSetOption {
  /**
   * 效果基线的键为 Category + EvaluationSetId，性能基线额外包含 ConfigName
   */
  Key?: ComparisonEvaluationSetKey
  /**
   * 是否为共同评测集；交集按评测类型分别计算 QUALITY 评测集在全部已选 QUALITY 基线中都存在即为共同，EFFICIENCY 同理 不做跨类型交集：已选基线可以同时含效果和性能基线，跨类型求交必然为空
   */
  IsCommon?: boolean
  /**
   * 每个评测类型默认选中该类型下第一个共同评测集 该类型没有共同评测集时不设默认项，由前端手工选择非共同项查看已有数据
   */
  DefaultSelected?: boolean
  /**
   * 该评测项下的可选指标，按指标名升序
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricOptions?: Array<BaselineComparisonMetricOption>
}

/**
 * DescribeEvaluationCustomSpecList请求参数结构体
 */
export interface DescribeEvaluationCustomSpecListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤
   */
  Filters?: Array<Filter>
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 获取量
   */
  Limit?: number
  /**
   * 标签过滤
   */
  TagFilters?: Array<TagFilter>
}

/**
 * 评测挂载路径配置
 */
export interface EvaluationMountSpec {
  /**
   * <p>挂载路径</p>
   */
  MappingPath?: string
  /**
   * <p>类型</p>
   */
  Type?: string
  /**
   * <p>数据源</p>
   */
  PublicDataSource?: PublicDataSourceFS
  /**
   * <p>GooseFSx配置</p>
   */
  GooseFSx?: GooseFSx
  /**
   * <p>数据集配置</p>
   */
  PublicDataset?: DataSetConfig
  /**
   * <p>COS配置</p>
   */
  CosPathInfo?: CosPathInfo
  /**
   * <p>GooseFS配置</p>
   */
  GooseFSSource?: GooseFS
  /**
   * <p>用于 PublicDataset 和 PublicDataSource 中底层为 GooseFSx 的情况</p>
   */
  GooseFSxClientClusterId?: string
  /**
   * <p>是否只读</p>
   */
  ReadOnly?: boolean
}

/**
 * 性能评测复用候选
 */
export interface PerformanceEvaluationReuseCandidate {
  /**
   * 逻辑任务 ID
   */
  MainTaskId?: string
  /**
   * 执行记录 ID（execution id）
   */
  TaskId?: string
  /**
   * 逻辑任务名称
   */
  TaskName?: string
  /**
   * 命中的模型名
   */
  ModelName?: string
  /**
   * 命中的数据集名
   */
  DatasetName?: string
  /**
   * execution 状态
   */
  Status?: string
  /**
   * execution 创建时间，RFC3339
   */
  CreateTime?: string
  /**
   * execution 完成时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * execution 序号
   */
  ExecutionSeq?: number
  /**
   * 是否为当前逻辑任务的最新 execution
   */
  IsLatest?: boolean
  /**
   * 该 execution 在该模型和数据集下可复用的指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metrics?: Array<JudgedMetric>
}

/**
 * 资源组节点信息
 */
export interface Instance {
  /**
   * <p>资源组节点id</p>
   */
  InstanceId?: string
  /**
   * <p>节点已用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedResource?: ResourceInfo
  /**
   * <p>节点总资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalResource?: ResourceInfo
  /**
   * <p>节点状态<br>注意：此字段为枚举值<br>说明:<br>DEPLOYING: 部署中<br>RUNNING: 运行中<br>DEPLOY_FAILED: 部署失败<br>RELEASING 释放中<br>RELEASED：已释放<br>EXCEPTION：异常<br>DEBT_OR_EXPIRED: 欠费过期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatus?: string
  /**
   * <p>创建人</p>
   */
  SubUin?: string
  /**
   * <p>创建时间:<br>注意：北京时间，比如: 2021-12-01 12:00:00</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>到期时间<br>注意：北京时间，比如：2021-12-11 12:00:00</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>自动续费标识<br>注意：此字段为枚举值<br>说明：<br>NOTIFY_AND_MANUAL_RENEW：手动续费(取消自动续费)且到期通知<br>NOTIFY_AND_AUTO_RENEW：自动续费且到期通知<br>DISABLE_NOTIFY_AND_MANUAL_RENEW：手动续费(取消自动续费)且到期不通知</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenewFlag?: string
  /**
   * <p>计费项ID</p>
   */
  SpecId?: string
  /**
   * <p>计费项别名</p>
   */
  SpecAlias?: string
  /**
   * <p>计费项特性列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecFeatures?: Array<string>
  /**
   * <p>纳管cvmid</p>
   */
  CvmInstanceId?: string
  /**
   * <p>部署失败错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCode?: string
  /**
   * <p>部署失败错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrMsg?: string
  /**
   * <p>节点可用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvailableResource?: ResourceInfo
  /**
   * <p>资源组节点的IP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceIP?: string
  /**
   * <p>资源组节点的名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceName?: string
  /**
   * <p>cvm机型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CvmInstanceType?: string
  /**
   * <p>是否自动续买</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenew?: boolean
  /**
   * <p>是否被隔离</p>
   */
  Isolated?: boolean
  /**
   * <p>维修任务信息</p>
   */
  RepairTaskInfo?: RepairTaskInfo
  /**
   * <p>节点可用区名称</p>
   */
  ZoneName?: string
}

/**
 * ModifyBillingResourceGroup请求参数结构体
 */
export interface ModifyBillingResourceGroupRequest {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId: string
  /**
   * <p>资源组名称<br>注意：此字段仅支持英文、数字、下划线 _、短横 -，只能以英文、数字开头，长度为60个字<br>注意：此字段相同地域相同资源组类型下不可同名。</p>
   */
  Name: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>资源组类型;<br>枚举值:<br>空: 通用, TRAIN: 训练, INFERENCE: 推理</p>
   */
  Type?: string
  /**
   * <p>资源组标签列表</p>
   */
  TagSet?: Array<Tag>
  /**
   * <p>资源组调度策略</p>
   */
  ScheduleStrategy?: string
  /**
   * <p>是否限制GPU按比例申请资源</p>
   */
  GpuPackageEnabled?: boolean
  /**
   * <p>更多配置开启模块</p>
   */
  EnableModels?: Array<string>
  /**
   * <p>规格模版</p>
   */
  SpecTemps?: Array<SpecTemp>
  /**
   * <p>预设资源开关：枚举值： CLOSE,GPU.TEMPLATE</p>
   */
  PresetResourceSwitch?: string
  /**
   * <p>是否可修改预设资源</p>
   */
  IsCanModifyPreset?: boolean
  /**
   * <p>资源组负责人</p>
   */
  SupervisorUins?: Array<string>
  /**
   * <p>资源出借范围</p>
   */
  ResourceLendingScopes?: Array<string>
  /**
   * <p>源组回收策略，取值范围：unified-scheduling（统一调度）或 force-reclaim（强制回收）</p>
   */
  ReclaimPolicy?: string
  /**
   * <p>是否启用空间编辑, true-启用，false-禁用</p>
   */
  SpaceEditEnabled?: boolean
  /**
   * <p>调度策略模式</p><p>枚举值：</p><ul><li>form： 表单模式</li><li>json： JSON模式</li></ul>
   */
  ScheduleStrategyMode?: string
  /**
   * <p>表单模式调度策略参数</p>
   */
  ScheduleStrategyForm?: ScheduleStrategyForm
}

/**
 * 评测详细进度
 */
export interface ObjevalEvent {
  /**
   * <p>// Subject 事件主题：<br>// <code>MODEL_DEPLOYMENT</code>: 模型部署 -&gt; 列表页<br>// <code>MODEL</code>: 评测当前模型 -&gt; 结果页<br>// <code>MODEL_DATASET</code>: 评测当前数据集 -&gt; 列表页 + 结果页</p>
   */
  Subject?: string
  /**
   * <p>状态</p>
   */
  Status?: string
  /**
   * <p>关于哪个模型（从 1 开始）</p>
   */
  ModelIndex?: number
  /**
   * <p>关于哪个评测集（从 1 开始）</p>
   */
  DatasetIndex?: number
  /**
   * <p>进度的总量</p>
   */
  TotalCount?: number
  /**
   * <p>进度的已完成量</p>
   */
  FinishedCount?: number
  /**
   * <p>事件开始时间</p>
   */
  StartTime?: string
  /**
   * <p>事件结束时间</p>
   */
  EndTime?: string
  /**
   * <p>已持续时长（秒）</p>
   */
  DurationInSeconds?: number
  /**
   * <p>预估剩余时长（秒）</p>
   */
  RemainingDurationInSeconds?: number
  /**
   * <p>评测时间附属信息</p>
   */
  Attachments?: Array<EvaluationEventAttachment>
  /**
   * <p>评测集</p>
   */
  Dataset?: SimpleCFSConfig
  /**
   * <p>客观评测用户自定义评测集裁判员模型打分进度</p>
   */
  JudgedCount?: number
  /**
   * <p>推理失败数量</p>
   */
  InferenceFailureCount?: number
  /**
   * <p>打分失败数量</p>
   */
  JudgingFailureCount?: number
  /**
   * <p>评测运行的模式</p>
   */
  JobMode?: string
  /**
   * <p>评测相关的模型</p>
   */
  Model?: EvalModel
  /**
   * <p>失败原因错误码；Status 为 PENDING 时可能承载排队原因对应的错误码；空字符串表示无</p>
   */
  FailureCode?: string
  /**
   * <p>失败原因；Status 为 PENDING 时可能承载排队原因；空字符串表示无</p>
   */
  FailureReason?: string
}

/**
 * 智能路由资源规格（整个智能路由实例共享，Gateway/Scheduler 两个组件使用同一套资源池）。对应推理服务 CreateModelServiceRequest 顶层的 ChargeType/Zone/QueueId 等字段语义。
 */
export interface SmartRouterResourceSpec {
  /**
   * <p>付费模式：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）。不传则默认 POSTPAID_BY_HOUR</p>
   */
  ChargeType?: string
  /**
   * <p>预付费资源组 ID（ChargeType=PREPAID 时必填）</p>
   */
  ResourceGroupId?: string
  /**
   * <p>预付费资源组名称（output only，ChargeType=PREPAID 时有值，查询时回显）</p>
   */
  ResourceGroupName?: string
  /**
   * <p>可用区（如 ap-guangzhou-3），公有云场景用于指定机器来源</p>
   */
  Zone?: string
  /**
   * <p>资源队列 ID（内网版使用，标识任务所属的调度队列）</p>
   */
  QueueId?: string
  /**
   * <p>服务的优先级，可选范围 [0,9]，默认 0（内网版/私有化使用）</p>
   */
  Priority?: number
  /**
   * <p>资源供应属性（潮汐/竞价等供应模式），公有云场景用于指定机器来源类型。仅区分供应来源，计费/部署/伸缩仍按后付费处理（ChargeType 恒为 POSTPAID_BY_HOUR）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * <p>资源组类型（output only，查询时回显供前端区分资源组表单）。枚举值：NORMAL（托管资源组）/ SW（纳管资源组）。按量计费（ChargeType=POSTPAID_BY_HOUR）时为空；写入时仍以查询到的资源组实际类型为准，调用方无需传入</p>
   */
  ResourceGroupSWType?: string
}

/**
 * DeleteTrainingTask返回参数结构体
 */
export interface DeleteTrainingTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCVMSemiPrecheck返回参数结构体
 */
export interface DescribeCVMSemiPrecheckResponse {
  /**
   * 预检结果
   */
  Result?: Array<PrecheckResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNotebooks返回参数结构体
 */
export interface DescribeNotebooksResponse {
  /**
   * <p>notebook详情</p>
   */
  NotebookSet?: Array<NotebookSetItem>
  /**
   * <p>总条数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测脚本运行环境变量
 */
export interface EvaluationFrameworkEnv {
  /**
   * 环境变量名
   */
  Name?: string
  /**
   * 环境变量值
   */
  Value?: string
}

/**
 * DescribeObjectiveEvaluationReuseCandidates返回参数结构体
 */
export interface DescribeObjectiveEvaluationReuseCandidatesResponse {
  /**
   * 命中的逻辑任务总数（MainTaskId 去重后）
   */
  TotalTaskCount?: number
  /**
   * 按数据集聚合的逻辑任务数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountsByDataset?: Array<EvaluationCountByDataset>
  /**
   * 当前页的 execution 候选，供用户选择具体 execution 复用
注意：此字段可能返回 null，表示取不到有效值。
   */
  Candidates?: Array<ObjectiveEvaluationReuseCandidate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * tcp socket 健康探针检查行为
 */
export interface TCPSocketAction {
  /**
   * 调用端口
   */
  Port?: number
}

/**
 * ModifyRoleUserGrant返回参数结构体
 */
export interface ModifyRoleUserGrantResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteBillingResourceGroup请求参数结构体
 */
export interface DeleteBillingResourceGroupRequest {
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 资源信息
 */
export interface GroupResource {
  /**
   * CPU核数; 单位为1/1000核，比如100表示0.1核
   */
  Cpu?: number
  /**
   * 内存；单位为MB
   */
  Memory?: number
  /**
   * 总卡数；GPUDetail 显卡数之和；单位为1/100卡，比如100代表1卡
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gpu?: number
  /**
   * Gpu详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuDetailSet?: Array<GpuDetail>
}

/**
 * 定时的事务和行为
 */
export interface ScheduledAction {
  /**
   * 是否要定时停止服务，true or false。true 则 ScheduleStopTime 必填， false 则 ScheduleStopTime 不生效
   */
  ScheduleStop?: boolean
  /**
   * 要执行定时停止的时间，格式：“2022-01-26T19:46:22+08:00”
   */
  ScheduleStopTime?: string
}

/**
 * 评测任务的模型是否已评测的状态
 */
export interface EvaluationModelDetailedStatus {
  /**
   * 模型名
   */
  ModelName?: string
  /**
   * 模型索引，从1开始
   */
  ModelIndex?: number
  /**
   * 该模型的评测状态，和ObjevalEvent保持一致
   */
  Status?: string
  /**
   * 模型下数据集的评测状态
   */
  DatasetStatuses?: Array<EvaluationDatasetDetailedStatus>
}

/**
 * CreateRole返回参数结构体
 */
export interface CreateRoleResponse {
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SSH pod访问信息
 */
export interface PodSSHInfo {
  /**
   * pod访问ip
   */
  Host?: string
  /**
   * pod ssh访问端口
   */
  Port?: number
  /**
   * ssh访问命令
   */
  LoginCommand?: string
}

/**
 * ModifyBillingResourceGroupPresetResource请求参数结构体
 */
export interface ModifyBillingResourceGroupPresetResourceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 资源组节点信息
 */
export interface ResourceInstanceInfo {
  /**
   * <p>资源组节点ID</p>
   */
  InstanceId?: string
  /**
   * <p>资源组节点名称</p>
   */
  InstanceName?: string
}

/**
 * ModifyBillingResourceGroupEnableModels请求参数结构体
 */
export interface ModifyBillingResourceGroupEnableModelsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeBillingResourceInstanceRunningJobs请求参数结构体
 */
export interface DescribeBillingResourceInstanceRunningJobsRequest {
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * 资源组节点id
   */
  ResourceInstanceId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyModelService返回参数结构体
 */
export interface ModifyModelServiceResponse {
  /**
   * <p>生成的模型服务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Service?: Service
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务建模Pod信息
 */
export interface PodInfo {
  /**
   * <p>pod名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>pod的IP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IP?: string
  /**
   * <p>pod状态</p><p>枚举值：</p><ul><li>PENDING： 排队中</li><li>RUNNING： 运行中</li><li>SUCCEEDED： 已完成</li><li>FAILED： 异常</li><li>TERMINATING： 停止中</li><li>TERMINATED： 已停止</li><li>UNKNOWN： 未知</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>pod启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>pod结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>pod资源配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceConfigInfo?: ResourceConfigInfo
  /**
   * <p>Pod所属任务的SubUin信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUin?: string
}

/**
 * 探针行为
 */
export interface ProbeAction {
  /**
   * http get 行为
   */
  HTTPGet?: HTTPGetAction
  /**
   * 执行命令检查 行为
   */
  Exec?: ExecAction
  /**
   * tcp socket 检查行为
   */
  TCPSocket?: TCPSocketAction
  /**
   * 探针类型，默认 HTTPGet，可选值：HTTPGet、Exec、TCPSocket
   */
  ActionType?: string
}

/**
 * DeleteModelServiceAuthToken返回参数结构体
 */
export interface DeleteModelServiceAuthTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 挂载限制
 */
export interface MountLimitInfo {
  /**
   * <p>数据源类型英文名</p>
   */
  Type?: string
  /**
   * <p>数据源所属存储实例ID</p>
   */
  StorageId?: string
  /**
   * <p>数据源所属存储实例名称</p>
   */
  StorageName?: string
  /**
   * <p>限制开关是否开启，只有开启时才有限制</p>
   */
  LimitMount?: boolean
  /**
   * <p>创建者uin</p>
   */
  Creator?: string
  /**
   * <p>创建者名称</p>
   */
  CreatorName?: string
  /**
   * <p>创建时间, 格式为yyyy-mm-ddThh:mm:ssZ</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间, 格式为yyyy-mm-ddThh:mm:ssZ</p>
   */
  UpdateTime?: string
  /**
   * <p>额外配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraConf?: StorageExtraConf
}

/**
 * 裁判模型配置
 */
export interface JudgeModel {
  /**
   * 裁判模型名
   */
  Name?: string
  /**
   * 裁判模型API来源：
MS：在线服务
URL：第三方URL
   */
  Source?: string
  /**
   * 在线服务调用信息
   */
  ModelServiceAPIInfo?: ModelServiceAPIInfo
  /**
   * 第三方URL调用信息
   */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo
  /**
   * 裁判模型的调用参数，JSON
   */
  GenerationParams?: string
  /**
   * 裁判模型打分模板内容
   */
  JudgeTemplateContent?: string
  /**
   * 调用裁判员模型的SystemPrompt
   */
  SystemPrompt?: string
  /**
   * 如果用户从页面创建，本字段记录了打分模板是从哪个内置/自定义打分模板创建的
   */
  TemplateId?: string
}

/**
 * CreateDataset请求参数结构体
 */
export interface CreateDatasetRequest {
  /**
   * <p>数据集名称，不超过60个字符，仅支持中英文、数字、下划线&quot;_&quot;、短横&quot;-&quot;，只能以中英文、数字开头</p>
   */
  DatasetName: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>数据集类型</p><p>枚举值：</p><ul><li>TYPE_DATASET_IMAGE： 图片</li><li>TYPE_DATASET_LLM： 大模型</li><li>TYPE_DATASET_TABLE： 表格</li><li>TYPE_DATASET_OTHER： 其他</li></ul>
   */
  DatasetType?: string
  /**
   * <p>数据源cos路径</p>
   */
  StorageDataPath?: CosPathInfo
  /**
   * <p>数据集标签cos存储路径</p>
   */
  StorageLabelPath?: CosPathInfo
  /**
   * <p>数据集标签</p>
   */
  DatasetTags?: Array<Tag>
  /**
   * <p>数据集标注状态</p><p>枚举值：</p><ul><li>STATUS_NON_ANNOTATED： 未标注</li><li>STATUS_ANNOTATED： 已标注</li></ul>
   */
  AnnotationStatus?: string
  /**
   * <p>标注类型</p><p>枚举值：</p><ul><li>ANNOTATION_TYPE_CLASSIFICATION： 图片分类</li><li>ANNOTATION_TYPE_DETECTION： 目标检测</li><li>ANNOTATION_TYPE_SEGMENTATION： 图片分割</li><li>ANNOTATION_TYPE_TRACKING： 目标跟踪</li><li>ANNOTATION_TYPE_OCR： OCR</li></ul>
   */
  AnnotationType?: string
  /**
   * <p>标注格式</p><p>枚举值：</p><ul><li>ANNOTATION_FORMAT_TI： TI-ONE平台格式</li><li>ANNOTATION_FORMAT_PASCAL： Pascal Voc格式</li><li>ANNOTATION_FORMAT_COCO： COCO格式</li><li>ANNOTATION_FORMAT_FILE： 文件目录结构</li></ul>
   */
  AnnotationFormat?: string
  /**
   * <p>表头信息</p>
   */
  SchemaInfos?: Array<SchemaInfo>
  /**
   * <p>数据是否存在表头</p>
   */
  IsSchemaExisted?: boolean
  /**
   * <p>导入文件粒度</p><p>枚举值：</p><ul><li>TYPE_TEXT_LINE： 按行</li><li>TYPE_TEXT_FILE： 按文件</li></ul>
   */
  ContentType?: string
  /**
   * <p>数据集建模一级类别</p><p>枚举值：</p><ul><li>LLM： 大模型建模</li><li>CV： 传统CV建模</li><li>STRUCTURE： 大数据建模</li><li>OTHER： 其它</li></ul>
   */
  DatasetScene?: string
  /**
   * <p>数据集标签。</p>
   */
  SceneTags?: Array<string>
  /**
   * <p>数据集CFS配置。仅支持LLM场景</p>
   */
  CFSConfig?: CFSConfig
}

/**
 * ModifySubjectiveEvaluation返回参数结构体
 */
export interface ModifySubjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CBS 盘信息
 */
export interface CBSDisk {
  /**
   * <p>CBS 大小</p>
   */
  VolumeSizeInGB?: number
  /**
   * <p>CBS 类型</p>
   */
  DiskType?: string
}

/**
 * DescribeNotebook返回参数结构体
 */
export interface DescribeNotebookResponse {
  /**
   * 详情
   */
  NotebookDetail?: NotebookDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAggregatedMetricConfig请求参数结构体
 */
export interface CreateAggregatedMetricConfigRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 聚合指标配置
   */
  AggregatedMetricConfig?: AggregatedMetricConfig
}

/**
 * DescribeAggregatedMetricsFilesCredential返回参数结构体
 */
export interface DescribeAggregatedMetricsFilesCredentialResponse {
  /**
   * 临时COS目录
   */
  TempFolder?: string
  /**
   * 临时COS桶
   */
  TempBucket?: string
  /**
   * 临时COS凭证
   */
  TempCosCredential?: EvaluationCOSCredential
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBaselineComparisonOverview返回参数结构体
 */
export interface DescribeBaselineComparisonOverviewResponse {
  /**
   * 去重后的模型身份数
   */
  ModelCount?: number
  /**
   * 可对比基线数
   */
  BaselineCount?: number
  /**
   * 去重后的评测集键数
   */
  EvaluationSetCount?: number
  /**
   * 去重后的评测集键加指标名组合数，同名指标分属不同评测集时分别计数
   */
  MetricCount?: number
  /**
   * 按模型身份聚合的基线摘要，按模型名称、供应商、版本、卡型升序
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<BaselineComparisonModelSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePresetImageList返回参数结构体
 */
export interface DescribePresetImageListResponse {
  /**
   * <p>记录总数</p>
   */
  TotalCount?: number
  /**
   * <p>镜像列表</p>
   */
  PresetImageList?: Array<PresetImageInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrainingTaskPodUrl返回参数结构体
 */
export interface DescribeTrainingTaskPodUrlResponse {
  /**
   * Pod登录URL
   */
  PodUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 公共算法版本信息
 */
export interface PublicAlgoVersion {
  /**
   * 公共算法版本Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoVersionId?: string
  /**
   * 对应的公共算法组Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoGroupId?: string
  /**
   * 版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * 模型简介
注意：此字段可能返回 null，表示取不到有效值。
   */
  Introduction?: string
  /**
   * 预览信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PreviewInfo?: string
  /**
   * 预置训练镜像信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainImageInfo?: ImageInfo
  /**
   * 预置训练代码信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainCodeInfo?: MaterialInfo
  /**
   * 预置模型信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetModelInfo?: MaterialInfo
  /**
   * 是否已经被导入到我的算法
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsImported?: boolean
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 默认训练资源规格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultResourceSpec?: ResourceSpec
  /**
   * 默认推理资源规格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultInferenceResourceSpec?: ResourceSpec
  /**
   * 是否支持直接部署推理服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportDeploy?: boolean
  /**
   * 内置训练数据集
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainDataset?: MaterialInfo
  /**
   * 训练代码包下载路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainCodeDownloadUrl?: string
  /**
   * 内置数据下载路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainDataDownloadUrl?: string
  /**
   * 训练参数列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainParams?: Array<TrainParam>
  /**
   * 训练启动命令
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainCodeStartCmd?: string
  /**
   * 是否非公开模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPrivateModel?: boolean
  /**
   * 各种设备下的训练镜像
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainImageInfoList?: Array<DeviceImageInfo>
  /**
   * 各种设备下的推理镜像
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetInferenceImageInfoList?: Array<DeviceImageInfo>
  /**
   * 各种设备下的训练代码信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetTrainCodeInfoList?: Array<DeviceMaterialInfo>
  /**
   * 各种设备下的内置模型信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresetModelInfoList?: Array<DeviceMaterialInfo>
  /**
   * 模型类别，比如LLM/MultiModal
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelCategory?: string
  /**
   * 公共算法Id
   */
  PublicAlgoSeriesId?: string
}

/**
 * SubjectiveMetric
 */
export interface SubjectiveMetric {
  /**
   * 指标值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * 对比中定位评测项的键；效果评测为类别加评测项ID，性能评测额外包含压测配置名称
 */
export interface ComparisonEvaluationSetKey {
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测
   */
  Category?: string
  /**
   * 评测项ID
   */
  EvaluationSetId?: string
  /**
   * 评测项名称，仅用于展示 同一评测项在不同历史基线中保存了不同名称时，取更新时间最新的基线中的名称
   */
  EvaluationSetName?: string
  /**
   * 压测配置名称，用于区分同一评测集下的不同压测配置 性能评测填写；效果评测恒为空。历史数据没有配置名称时为空，按空配置参与比较
   */
  ConfigName?: string
}

/**
 * DescribeCrossAccountLogs返回参数结构体
 */
export interface DescribeCrossAccountLogsResponse {
  /**
   * 透传本次接口返回的 Context 值
   */
  Context?: string
  /**
   * 符合检索条件的日志是否已全部返回
   */
  ListOver?: boolean
  /**
   * 返回的是否为统计分析（SQL）结果
   */
  Analysis?: boolean
  /**
   * 匹配检索条件的原始日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  Results?: Array<ClsLogInfo>
  /**
   * 日志统计分析结果的列名（UseNewAnalysis 为 false 时生效）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColNames?: Array<string>
  /**
   * 日志统计分析结果（UseNewAnalysis 为 false 时生效）
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnalysisResults?: Array<ClsLogItems>
  /**
   * 日志统计分析结果（UseNewAnalysis 为 true 时生效）
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnalysisRecords?: Array<string>
  /**
   * 日志统计分析结果的列属性（UseNewAnalysis 为 true 时生效）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<ClsColumn>
  /**
   * 本次统计分析使用的采样率
   */
  SamplingRate?: number
  /**
   * 多日志主题检索时，各日志主题的基本信息
   */
  Topics?: ClsSearchLogTopics
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色简要信息
 */
export interface RoleBriefInfo {
  /**
   * <p>角色id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleId?: string
  /**
   * <p>角色名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleName?: string
}

/**
 * DescribeEvaluationComparisonModelList请求参数结构体
 */
export interface DescribeEvaluationComparisonModelListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测、BOTH 为两类都要
   */
  Category?: string
  /**
   * Filter.Name 支持 ModelName、EvaluationTemplateId；筛选在服务端聚合与分页之前生效， TotalCount 同样是筛选后的总数
   */
  Filters?: Array<Filter>
  /**
   * 偏移量，作用于聚合后的模型身份
   */
  Offset?: number
  /**
   * 返回数量，作用于聚合后的模型身份
   */
  Limit?: number
}

/**
 * 系统盘信息
 */
export interface SystemDisk {
  /**
   * 云硬盘大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskSize?: number
  /**
   * 云硬盘类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskType?: string
  /**
   * 云硬盘ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskId?: string
  /**
   * 所属的独享集群ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CdcId?: string
}

/**
 * 具身智能 Isaac Sim GUI 配置
 */
export interface IsaacSimConfig {
  /**
   * <p>是否启用</p>
   */
  Enable?: boolean
  /**
   * <p>访问方式：BROWSER（浏览器访问）/ STREAMING（串流访问）</p>
   */
  AccessType?: string
}

/**
 * DatasetWithResults
 */
export interface DatasetWithResults {
  /**
   * 评测集路径信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetCFSConfig?: SimpleCFSConfig
  /**
   * 评测输出配置
   */
  Outputs?: Array<EvaluationOutput>
}

/**
 * 评测第三方服务鉴权HTTP Header信息
 */
export interface AuthorizationHTTPHeader {
  /**
   * 鉴权HTTP Header名称
   */
  Key?: string
  /**
   * 鉴权HTTP Header值
   */
  Value?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentResponse请求参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentResponseRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 调试推理待评测模型配置详情
   */
  Model?: EvalModel
  /**
   * 调试推理数据
   */
  Data?: Array<string>
  /**
   * 数据集详情
   */
  Dataset?: SimpleCFSConfig
}

/**
 * DeleteAggregatedMetricConfig请求参数结构体
 */
export interface DeleteAggregatedMetricConfigRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 聚合指标配置ID
   */
  AggregatedMetricConfigId?: string
}

/**
 * Gateway（Envoy）与 Scheduler（EPP）资源配置（字段完全一致，合并为统一类型）
 */
export interface SmartRouterResourceConfig {
  /**
   * <p>副本数，最小 1，建议 &gt;=2 以确保高可用；Scheduler（EPP）默认 2（保障 EPP 高可用与 Gossip 同步）</p>
   */
  Replicas: number
  /**
   * <p>处理器资源，单位为 1/1000 核（milliCPU），与 EMS 一致</p>
   */
  Cpu: number
  /**
   * <p>内存资源，单位为 1MB，与 EMS 一致</p>
   */
  Memory: number
  /**
   * <p>自定义环境变量，用于覆盖 Deployment 内置默认环境变量。Gateway 典型用途：覆盖 BACKEND_SERVICE_HOST 等；Scheduler 典型用途：覆盖 LRU_CAPACITY、BLOCK_SIZE_TOKENS 等</p>
   */
  Env?: Array<EnvVar>
  /**
   * <p>实例类型/规格，用于指定组件运行的机器规格</p>
   */
  InstanceType?: string
  /**
   * <p>sidecar 容器配置，复用推理服务同款 SidecarSpec；未设置或 ImageInfo.ImageUrl 为空时不创建 sidecar 容器。sidecar 容器环境变量与组件主容器保持一致，不单独下发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sidecar?: SidecarSpec
}

/**
 * 本地磁盘信息
 */
export interface LocalDisk {
  /**
   * 节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId: string
  /**
   * 本地路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPath?: string
}

/**
 * 性能评测时序数据点
 */
export interface PerformanceTimeSeriesPoint {
  /**
   * 数据点时间戳，RFC3339 格式，如 `2026-04-01T10:00:30+08:00`
   */
  Timestamp?: string
  /**
   * 距离评测开始的秒数
   */
  ElapsedSeconds?: number
  /**
   * 该时刻的各项指标值
   */
  Metrics?: Array<JudgedMetric>
}

/**
 * DescribeLogs返回参数结构体
 */
export interface DescribeLogsResponse {
  /**
   * <p>分页的游标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Context?: string
  /**
   * <p>日志数组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: Array<LogIdentity>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 编码后的启动命令信息
 */
export interface EncodedStartCmdInfo {
  /**
   * 任务的启动命令，以base64格式输入，注意转换时需要完整输入{"StartCmd":"","PsStartCmd":"","WorkerStartCmd":""}
   */
  StartCmdInfo?: string
}

/**
 * DeleteModelServiceGroup请求参数结构体
 */
export interface DeleteModelServiceGroupRequest {
  /**
   * 服务id
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 暴露网络配置
 */
export interface ExposeNetworkConfig {
  /**
   * ssh配置
   */
  SSHConfig?: SSHConfig
  /**
   * 容器端口暴露到公网配置
   */
  ExposePortConfig?: ExposePortConfig
}

/**
 * V2版本的服务调用信息
 */
export interface ServiceCallInfoV2 {
  /**
   * 服务组id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGroupId?: string
  /**
   * 服务的公网调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InternetEndpoint?: string
  /**
   * 鉴权是否开启
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthorizationEnable?: boolean
  /**
   * 鉴权token，仅当AuthorizationEnable为true时有效
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthToken?: string
  /**
   * LLM token 列表
   */
  AuthTokens?: Array<AuthToken>
  /**
   * 是否开启限流
   */
  EnableLimit?: boolean
  /**
   * 访问grpc时需携带的虚拟Host
   */
  GrpcHost?: string
  /**
   * 网关相关配置
   */
  GatewayConfig?: GatewayConfig
}

/**
 * 针对当前评测集、当前评测指标的某一条数据的打分详情
 */
export interface PipelineDetailedResults {
  /**
   * 分数
   */
  Score?: number
  /**
   * 裁判模型打分详情
   */
  PipelineItemResults?: Array<PipelineItemResult>
}

/**
 * CreatePerformanceEvaluation请求参数结构体
 */
export interface CreatePerformanceEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>性能评测配置</p>
   */
  PerformanceEvaluation?: PerformanceEvaluation
}

/**
 * 操作者信息
 */
export interface OperatorInfo {
  /**
   * <p>操作者子账号 UIN</p>
   */
  SubUin?: string
  /**
   * <p>操作者子账号名称</p>
   */
  SubUinName?: string
  /**
   * <p>是否为平台操作</p>
   */
  IsPlatformOperator?: boolean
  /**
   * <p>操作类型</p>
   */
  OperationType?: string
}

/**
 * 预制镜像详情
 */
export interface PresetImageInfo {
  /**
   * <p>镜像id</p>
   */
  ImageId?: string
  /**
   * <p>镜像仓库名称</p>
   */
  ImageRepo?: string
  /**
   * <p>镜像标签</p>
   */
  ImageTag?: string
  /**
   * <p>镜像url地址</p>
   */
  ImageUrl?: string
  /**
   * <p>镜像的大小</p>
   */
  ImageSize?: string
  /**
   * <p>镜像描述</p>
   */
  Description?: string
  /**
   * <p>适用模块</p>
   */
  ApplicableModuleList?: Array<string>
  /**
   * <p>使用场景</p>
   */
  Scenario?: string
  /**
   * <p>框架名称</p>
   */
  Framework?: string
  /**
   * <p>框架版本</p>
   */
  FrameworkVersion?: string
  /**
   * <p>芯片类型</p>
   */
  ChipTypeList?: Array<string>
  /**
   * <p>运行库版本</p>
   */
  ComputeLibVersion?: string
  /**
   * <p>python版本</p>
   */
  PythonVersion?: string
  /**
   * <p>操作系统</p>
   */
  OS?: string
  /**
   * <p>运行库列表</p>
   */
  RuntimeLibList?: Array<RuntimeLib>
  /**
   * <p>支持的gpu列表</p>
   */
  SupportGpuList?: Array<string>
  /**
   * <p>扩展属性</p>
   */
  ExtraAttributeList?: Array<Attribute>
  /**
   * <p>是否支持分布式部署</p>
   */
  SupportDistributedDeploy?: boolean
  /**
   * <p>是否最新稳定版本</p>
   */
  IsLatestStable?: boolean
  /**
   * <p>镜像的名称</p>
   */
  ImageName?: string
  /**
   * <p>镜像版本号（内部）</p>
   */
  Version?: number
  /**
   * <p>录入时间</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  UpdateTime?: string
  /**
   * <p>镜像类型</p><p>枚举值：</p><ul><li>TCR： TCR类型的镜像</li></ul>
   */
  ImageType?: string
}

/**
 * DescribeTrainingModelVersions返回参数结构体
 */
export interface DescribeTrainingModelVersionsResponse {
  /**
   * <p>模型版本列表</p>
   */
  TrainingModelVersions?: Array<TrainingModelVersionDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEvaluationModelInfo请求参数结构体
 */
export interface CreateEvaluationModelInfoRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 供应商及其下的模型列表；ModelInfoList 至少一个元素
   */
  Supplier?: Supplier
}

/**
 * 模型性能评测任务结构体
 */
export interface PerformanceEvaluation {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  Name?: string
  /**
   * <p>模型配置</p>
   */
  Models?: Array<EvalModel>
  /**
   * <p>任务描述</p>
   */
  Description?: string
  /**
   * <p>压测配置</p>
   */
  PerformanceEvaluationConfigList?: Array<PerformanceEvaluationConfig>
  /**
   * <p>任务资源</p>
   */
  JobResource?: EvaluationResource
  /**
   * <p>评测配置模版ID</p>
   */
  EvaluationTemplateId?: string
  /**
   * <p>评测状态</p><p>枚举值：</p><ul><li>FAILED： 评测失败</li></ul>
   */
  Status?: string
  /**
   * <p>运行时长</p><p>单位：秒</p>
   */
  DurationInSeconds?: number
  /**
   * <p>失败原因</p>
   */
  FailureReason?: string
  /**
   * <p>失败错误码</p>
   */
  FailureCode?: string
  /**
   * <p>创建时间</p><p>参数格式：2026-04-23 12:23:10</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：2026-04-23 12:23:10</p>
   */
  UpdateTime?: string
  /**
   * <p>评测事件详情</p>
   */
  Events?: Array<ObjevalEvent>
  /**
   * <p>日志查询参数</p>
   */
  LogParams?: Array<LogParam>
  /**
   * <p>用户uin</p>
   */
  Uin?: string
  /**
   * <p>用户subuin</p>
   */
  SubUin?: string
  /**
   * <p>用户subuin名称</p>
   */
  SubUinName?: string
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>评测模式</p><p>枚举值：</p><ul><li>EVALUATION_TEMPLATE：  从评测模板创建</li></ul>
   */
  Mode?: string
  /**
   * <p>计费详情</p>
   */
  BillingInfo?: string
  /**
   * <p>计费状态</p>
   */
  BusinessStatus?: string
  /**
   * 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致
   */
  MainTaskId?: string
  /**
   * 逻辑任务内的执行序号，从 1 开始
   */
  ExecutionSeq?: number
  /**
   * 本次 execution 进入终态的时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * 是否为该逻辑任务下最新 execution（冗余展示字段）
   */
  IsLatest?: boolean
  /**
   * 同逻辑任务下全部 execution 摘要；详情接口返回，列表仅当请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionRecords?: Array<ExecutionRecord>
}

/**
 * CreateBillingPostpaidSWInstances请求参数结构体
 */
export interface CreateBillingPostpaidSWInstancesRequest {
  /**
   * 资源组ID
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 纳管的CVM节点列表
   */
  CVMInstanceIds?: Array<string>
  /**
   * 第三方节点
   */
  ExternalNodes?: Array<ExternalNode>
  /**
   * 竞价资源购买节点
   */
  SpotPaidNodes?: Array<SpotPaidNode>
}

/**
 * 预付费纳管节点VPC信息
 */
export interface VPCInfo {
  /**
   * vpc id
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * subnet id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 内网IP地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivateIpAddresses?: Array<string>
  /**
   * 是否作为VPC网关
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsVpcGateway?: boolean
  /**
   * ip v6地址数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ipv6AddressCount?: number
}

/**
 * 第三方节点
 */
export interface ExternalNode {
  /**
   * <p>节点ip</p>
   */
  Ip: string
  /**
   * <p>ssh登录端口号</p>
   */
  Port: string
  /**
   * <p>ssh登录用户名</p>
   */
  User: string
  /**
   * <p>ssh登录用户密码</p>
   */
  Password: string
  /**
   * <p>kms加密秘钥ID</p>
   */
  KeyId: string
  /**
   * <p>节点名称</p>
   */
  Name?: string
  /**
   * <p>异构加速器类型，可选值NVIDIA、AMD、DCU、XPU、ZIXIAO等</p>
   */
  AcceleratorType?: string
  /**
   * <p>节点是否开启大页(目前仅服务内网版)</p><p>默认值：false</p>
   */
  EnableHugePages?: boolean
}

/**
 * HDFS的参数配置
 */
export interface HDFSConfig {
  /**
   * 集群实例ID,实例ID形如: emr-xxxxxxxx
   */
  Id: string
  /**
   * 路径
   */
  Path: string
}

/**
 * 镜像 CLS LogsetInfo（日志集）
 */
export interface ClsLogsetInfo {
  /**
   * 日志集 ID
   */
  LogsetId?: string
  /**
   * 日志集名称
   */
  LogsetName?: string
  /**
   * 创建时间，格式 YYYY-MM-DD HH:MM:SS
   */
  CreateTime?: string
  /**
   * 非空则表示创建该日志集的服务方 Uin
   */
  AssumerUin?: number
  /**
   * 云产品标识
   */
  AssumerName?: string
  /**
   * 日志集绑定的标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<ClsTag>
  /**
   * 日志集下日志主题的数目
   */
  TopicCount?: number
  /**
   * 非空则表示创建该日志集的服务方角色
   */
  RoleName?: string
  /**
   * 日志集下指标主题的数目
   */
  MetricTopicCount?: number
}

/**
 * 模型性能评测指标
 */
export interface PerformanceModelMetrics {
  /**
   * 模型名称
   */
  ModelName?: string
  /**
   * 该模型在各压测配置下的指标结果
   */
  ConfigMetrics?: Array<PerformanceConfigMetrics>
}

/**
 * DescribeEvents请求参数结构体
 */
export interface DescribeEventsRequest {
  /**
   * <p>服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测<br>枚举值：</p><ul><li>TRAIN</li><li>NOTEBOOK</li><li>INFER</li><li>BATCH</li></ul>
   */
  Service: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：</p><ul><li>Service类型为TRAIN：<br>调用<a href="/document/product/851/75089">DescribeTrainingTask接口</a>查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceId</li><li>Service类型为NOTEBOOK：<br>调用<a href="/document/product/851/95662">DescribeNotebook接口</a>查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodName</li><li>Service类型为INFER：<br>调用<a href="/document/product/851/82285">DescribeModelServiceGroup接口</a>查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceId</li><li>Service类型为BATCH：<br>调用<a href="/document/product/851/80180">DescribeBatchTask接口</a>查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId</li></ul>
   */
  ServiceId?: string
  /**
   * <p>查询事件最早发生的时间（RFC3339格式的时间字符串），默认值为当前时间的前一天</p>
   */
  StartTime?: string
  /**
   * <p>查询事件最晚发生的时间（RFC3339格式的时间字符串），默认值为当前时间</p>
   */
  EndTime?: string
  /**
   * <p>分页Limit，默认值为100，最大值为100</p>
   */
  Limit?: number
  /**
   * <p>分页Offset，默认值为0</p>
   */
  Offset?: number
  /**
   * <p>排列顺序（可选值为ASC, DESC ），默认为DESC</p>
   */
  Order?: string
  /**
   * <p>排序的依据字段（可选值为FirstTimestamp, LastTimestamp），默认值为LastTimestamp</p>
   */
  OrderField?: string
  /**
   * <p>过滤条件<br>注意: </p><ol><li>Filter.Name：目前支持ResourceKind（按事件关联的资源类型过滤）；Type（按事件类型过滤）</li><li>Filter.Values：<br>对于Name为ResourceKind，Values的可选取值为Deployment, Replicaset, Pod等K8S资源类型；<br>对于Name为Type，Values的可选取值仅为Normal或者Warning；<br>Values为多个的时候表示同时满足</li><li>Filter. Negative和Filter. Fuzzy没有使用</li></ol>
   */
  Filters?: Array<Filter>
}

/**
 * 查询对比结果时指定的评测项及其指标名称
 */
export interface ComparisonEvaluationSetSelection {
  /**
   * 评测项键；其中 Category 必须与执行记录的评测类别一致，否则报参数错误
   */
  EvaluationSet?: ComparisonEvaluationSetKey
  /**
   * 该评测项下要查询的指标名称；只返回请求指标与该评测项候选指标的交集
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricNames?: Array<string>
}

/**
 * 平台镜像信息详情
 */
export interface PlatformImageInfo {
  /**
   * 框架名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Framework?: string
  /**
   * 镜像类型: ccr or tcr
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageType?: string
  /**
   * 镜像地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageUrl?: string
  /**
   * TCR镜像示例所属地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryRegion?: string
  /**
   * TCR镜像所属实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryId?: string
  /**
   * 镜像名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageName?: string
  /**
   * 镜像Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageId?: string
  /**
   * 框架版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkVersion?: string
  /**
   * 支持的gpu列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportGpuList?: Array<string>
  /**
   * 描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 业务属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraAttributes?: Array<Attribute>
  /**
   * 镜像适用场景Train/Inference/Notebook
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageRange?: Array<string>
  /**
   * 是否支持分布式部署
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportDistributedDeploy?: boolean
  /**
   * 支持的地域 all(所有地域)/autonomous(自动驾驶地域)/general(通用地域)
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionScope?: string
}

/**
 * 探针结构信息
 */
export interface Probe {
  /**
   * 探针行为
   */
  ProbeAction?: ProbeAction
  /**
   * 等待服务启动的延迟
   */
  InitialDelaySeconds?: number
  /**
   * 轮询检查时间间隔
   */
  PeriodSeconds?: number
  /**
   * 检查超时时长
   */
  TimeoutSeconds?: number
  /**
   * 检测失败认定次数
   */
  FailureThreshold?: number
  /**
   * 检测成功认定次数，就绪默认 3，存活/启动默认 1
   */
  SuccessThreshold?: number
}

/**
 * 网络带宽相关信息配置
 */
export interface InternetAccessible {
  /**
   * <p>计费类型</p>
   */
  InternetChargeType?: string
  /**
   * <p>带宽</p>
   */
  InternetMaxBandwidthOut?: number
  /**
   * <p>是否已指定公网ip</p>
   */
  PublicIpAssigned?: boolean
  /**
   * <p>带宽包</p>
   */
  BandwidthPackageId?: string
  /**
   * <p>网络提供方</p>
   */
  InternetServiceProvider?: string
}

/**
 * 多模态对话内容,支持图片与文字信息
 */
export interface MultiModalContent {
  /**
   * 对话类型，text表示文本对话内容，image_url表示图片对话内容
   */
  Type: string
  /**
   * 文本对话内容，当Type为text时需要填写该值
   */
  Text?: string
  /**
   * 图片对话内容，当Type为image_url时需要填写该值
   */
  ImageUrl?: ImageUrl
}

/**
 * CreateBaseline请求参数结构体
 */
export interface CreateBaselineRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>基线标准</p>
   */
  Baseline?: Baseline
}

/**
 * 资源组中的任务简要信息
 */
export interface JobBrief {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务类型</p>
   */
  TaskType?: string
  /**
   * <p>任务状态</p>
   */
  TaskStatus?: string
  /**
   * <p>任务创建者子账号UIN</p>
   */
  SubUin?: string
  /**
   * <p>任务创建者子账号名称</p>
   */
  SubUinName?: string
  /**
   * <p>启动时间</p>
   */
  StartTime?: string
  /**
   * <p>任务占用的资源信息</p>
   */
  TaskResourceInfos?: Array<TaskResourceInfo>
  /**
   * <p>任务调度到的节点信息</p>
   */
  InstanceSet?: Array<ResourceInstanceInfo>
  /**
   * <p>任务启动的Pod名</p>
   */
  PodNames?: Array<string>
}

/**
 * 日志配置
 */
export interface LogConfig {
  /**
   * 日志需要投递到cls的日志集
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogsetId: string
  /**
   * 日志需要投递到cls的主题
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopicId: string
}

/**
 * 工作负载的状态
 */
export interface WorkloadStatus {
  /**
   * 当前实例数
   */
  Replicas: number
  /**
   * 更新的实例数
   */
  UpdatedReplicas: number
  /**
   * 就绪的实例数
   */
  ReadyReplicas: number
  /**
   * 可用的实例数
   */
  AvailableReplicas: number
  /**
   * 不可用的实例数
   */
  UnavailableReplicas: number
  /**
   * Normal	正常运行中
Abnormal	服务异常，例如容器启动失败等
Waiting	服务等待中，例如容器下载镜像过程等
Stopped   已停止 
Pending 启动中
Stopping 停止中
   */
  Status: string
  /**
   * 工作负载的状况信息
   * @deprecated
   */
  StatefulSetCondition?: Array<StatefulSetCondition>
  /**
   * 工作负载历史的状况信息
   */
  Conditions?: Array<StatefulSetCondition>
  /**
   * 状态异常时，展示原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
}

/**
 * 调试打分结果
 */
export interface AdjustmentJudgeResult {
  /**
   * 当前数据集某一条数据打分状态
   */
  Status?: string
  /**
   * 打分各节点详情
   */
  PipelineDetailedResults?: PipelineDetailedResults
  /**
   * 打分失败的具体原因
   */
  Error?: string
}

/**
 * DescribeObjectiveEvaluationDraft请求参数结构体
 */
export interface DescribeObjectiveEvaluationDraftRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * EvaluationSummary
 */
export interface EvaluationSummary {
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 评测类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationType?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 客观评测指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectiveMetrics?: Array<ObjectiveMetric>
  /**
   * 主观评测指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubjectiveMetrics?: Array<SubjectiveMetric>
  /**
   * 评测名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
}

/**
 * 跨账号 CLS 拉取的公共配置（PullMode / 账号配置 / 地域）
 */
export interface UserLogConfig {
  /**
   * 拉取模式
   */
  PullMode?: string
  /**
   * 跨账号拉取配置 【后端校验】 PullMode == `CROSS_ACCOUNT` 时必填
   */
  CrossAccountConfig?: CrossAccountConfig
  /**
   * 跨账号拉取的 CLS 地域
   */
  Region?: string
}

/**
 * 评测内置数据集类别
 */
export interface EvaluationDatasetCategoryEntry {
  /**
   * 评测集类别
   */
  Category?: string
  /**
   * 内置客观评测集
   */
  ObjectiveDatasets?: Array<BuiltInEvaluationDataset>
  /**
   * 子类别
   */
  Entries?: Array<EvaluationDatasetCategoryEntry>
}

/**
 * DeleteTrainingModelVersion返回参数结构体
 */
export interface DeleteTrainingModelVersionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务共享弹性网卡设置
 */
export interface ServiceEIP {
  /**
   * 是否开启TIONE内网到外部的访问
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableEIP?: boolean
  /**
   * 用户VpcId
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 用户subnetId
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
}

/**
 * DescribeEvaluationComparisonContext请求参数结构体
 */
export interface DescribeEvaluationComparisonContextRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 初始化模式使用；与 ModelTemplateSelections 必须且只能填写一个
   */
  Models?: Array<ComparisonModelIdentity>
  /**
   * 显式模板模式使用；与 Models 必须且只能填写一个
   */
  ModelTemplateSelections?: Array<ComparisonModelTemplateSelection>
  /**
   * 可选；未指定的分组使用最新 completed execution
   */
  CurrentTasks?: Array<ComparisonCurrentTaskSelection>
}

/**
 * 镜像 CLS Tag
 */
export interface ClsTag {
  /**
   * 标签键
   */
  Key?: string
  /**
   * 标签值
   */
  Value?: string
}

/**
 * ModifyEvaluationSet返回参数结构体
 */
export interface ModifyEvaluationSetResponse {
  /**
   * <p>评测项ID</p>
   */
  EvaluationSetId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyObjectiveEvaluation请求参数结构体
 */
export interface ModifyObjectiveEvaluationRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>评测集</p>
   */
  InputDatasets?: Array<SimpleCFSConfig>
  /**
   * <p>模型配置</p>
   */
  Models?: Array<EvalModel>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建来源</p>
   */
  CreateSource?: string
  /**
   * <p>计费</p>
   */
  ChargeType?: string
  /**
   * <p>资源</p>
   */
  ResourceGroupId?: string
  /**
   * <p>预付费资源</p>
   */
  Resources?: ResourceInfo
  /**
   * <p>资源类型</p>
   */
  InstanceType?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>后付费资源信息</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>评测脚本资源</p>
   */
  JobResource?: EvaluationResource
  /**
   * <p>评测模式</p>
   */
  Mode?: string
  /**
   * <p>资源组类型</p>
   */
  ResourceGroupSWType?: string
  /**
   * <p>评测模板</p>
   */
  EvaluationTemplate?: EvaluationTemplate
  /**
   * <p>评测次数（默认为1）</p>
   */
  Repetition?: number
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * 待评测模型服务的供应商配置；查询响应只返回 AuthorizationHTTPHeader.Key，不返回 Value
 */
export interface Supplier {
  /**
   * 供应商名称
   */
  Name?: string
  /**
   * 供应商服务地址
   */
  URL?: string
  /**
   * 调用对话补全的 Path 自1.9.9.4起本参数生效
   */
  PathSuffix?: string
  /**
   * 查询响应仅返回 Key，不返回 Value。 修改时 Key 非空且 Value 为空表示保留原 Value，Key 与 Value 都为空表示清空鉴权。
   */
  AuthorizationHTTPHeader?: AuthorizationHTTPHeader
  /**
   * 负责人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdministratorList?: Array<UserBriefInfo>
  /**
   * 该供应商下的模型配置列表，至少一个元素
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInfoList?: Array<EvalModelInfo>
  /**
   * 创建响应和查询响应返回；修改供应商时必填
   */
  SupplierId?: string
  /**
   * 创建者
   */
  Creator?: UserBriefInfo
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 创建时间
   */
  CreateTime?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentScore返回参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentScoreResponse {
  /**
   * 调试打分任务ID
   */
  AdjustmentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationsMetrics请求参数结构体
 */
export interface DescribeEvaluationsMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskIds?: Array<string>
  /**
   * 聚合指标页面前端保存的信息
   */
  SavedSpec?: string
}

/**
 * 性能评测单个阶段（并发数/梯度）的评测结果
 */
export interface PerformanceStageMetrics {
  /**
   * <p>并发数</p>
   */
  Concurrency?: number
  /**
   * <p>评测配置并发阶段下标</p>
   */
  StageIndex?: number
  /**
   * <p>评测状态</p><p>枚举值：</p><ul><li>FAILED： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>性能指标列表</p>
   */
  Metrics?: Array<JudgedMetric>
  /**
   * <p>时序数据</p>
   */
  TimeSeriesMetrics?: Array<PerformanceTimeSeriesPoint>
  /**
   * <p>负载阶段</p>
   */
  Load?: number
  /**
   * <p>开始时间</p><p>参数格式：2026-04-23 12:23:10</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p><p>参数格式：2026-04-23 12:23:10</p>
   */
  EndTime?: string
}

/**
 * DescribeEvaluationComparisonResults请求参数结构体
 */
export interface DescribeEvaluationComparisonResultsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 上限 20：性能结果需要按 execution 下载并解压结果文件，无上限会打死接口
   */
  Selections?: Array<ComparisonTaskSelection>
}

/**
 * CreateBillingResourceInstance返回参数结构体
 */
export interface CreateBillingResourceInstanceResponse {
  /**
   * 校验结果 true: 有权限 false 无权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckResult?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型专业参数
 */
export interface HyperParameter {
  /**
   * 最大nnz数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxNNZ?: string
  /**
   * slot数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SlotNum?: string
  /**
   * gpu cache 使用率
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuCachePercentage?: string
  /**
   * cpu cache 使用率
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuCachePercentage?: string
  /**
   * 是否开启分布式模式(true/false)
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableDistributed?: string
  /**
   * TORCH_SCRIPT、MMDETECTION、DETECTRON2、HUGGINGFACE格式在进行优化时切分子图的最小算子数目，一般无需进行改动，默认为3
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinBlockSizePt?: string
  /**
   * FROZEN_GRAPH、SAVED_MODEL格式在进行优化时切分子图的最小算子数目，一般无需进行改动，默认为10
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinBlockSizeTf?: string
  /**
   * Stable Diffusion 模型优化参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PipelineArgs?: string
  /**
   * Stable Diffusion 模型优化参数，控制Lora模型的影响效果
注意：此字段可能返回 null，表示取不到有效值。
   */
  LoraScale?: string
}

/**
 * 评测任务配置
 */
export interface EvaluationCustomSpec {
  /**
   * ID
   */
  SpecId?: string
  /**
   * 名称
   */
  Name?: string
  /**
   * 创建者主账号
   */
  Uin?: string
  /**
   * 创建者子账号
   */
  SubUin?: string
  /**
   * 创建者名称
   */
  SubUinName?: string
  /**
   * 创建时间（RFC3339）
   */
  CreateTime?: string
  /**
   * 更新时间（RFC3339）
   */
  UpdateTime?: string
  /**
   * 标签
   */
  Tags?: Array<Tag>
  /**
   * 镜像
   */
  ImageInfo?: ImageInfo
  /**
   * 启动命令
   */
  StartCommand?: string
  /**
   * 环境变量
   */
  Envs?: Array<EvaluationFrameworkEnv>
  /**
   * 挂载配置
   */
  MountSpecs?: Array<EvaluationMountSpec>
  /**
   * 用户备注
   */
  Description?: string
  /**
   * 资源所属工作空间 ID，默认空间为 "0"；仅列表查询返回，创建与编辑时忽略本字段
   */
  TiProjectId?: string
}

/**
 * 查询对比结果时指定的执行记录、模型下标与评测项指标范围
 */
export interface ComparisonTaskSelection {
  /**
   * 执行记录ID
   */
  TaskId?: string
  /**
   * 必须原样使用 Context 为当前 TaskId 返回的值，不能由前端计算或跨 execution 复用 从 0 开始，与其它接口响应中从 1 开始的 ModelIndex 不是同一口径
   */
  ModelIndex?: number
  /**
   * 该模型要查询的评测项与指标范围
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSetSelections?: Array<ComparisonEvaluationSetSelection>
}

/**
 * ModifyBillingResourceGroupContainerNetwork请求参数结构体
 */
export interface ModifyBillingResourceGroupContainerNetworkRequest {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId: string
  /**
   * <p>独立容器网络配置</p>
   */
  ContainerNetworkConfig?: ContainerNetworkConfig
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeBillingPermissionResourceGroups请求参数结构体
 */
export interface DescribeBillingPermissionResourceGroupsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>资源组id列表</p>
   */
  ResourceGroupIds?: Array<string>
}

/**
 * DescribeMountInstance返回参数结构体
 */
export interface DescribeMountInstanceResponse {
  /**
   * 挂载的实例详情
   */
  MountInstance?: MountInstanceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRoleUsers请求参数结构体
 */
export interface DescribeRoleUsersRequest {
  /**
   * <p>角色ID</p>
   */
  RoleId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * EvalFilter
 */
export interface EvalFilter {
  /**
   * 过滤字段名称	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 过滤字段取值	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<string>
  /**
   * 是否开启反向查询
注意：此字段可能返回 null，表示取不到有效值。
   */
  Negative?: boolean
  /**
   * 是否开启模糊匹配	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Fuzzy?: boolean
}

/**
 * DescribeJudgedDatumScoringDetail请求参数结构体
 */
export interface DescribeJudgedDatumScoringDetailRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 选择的模型的名称
   */
  ModelNames?: Array<string>
  /**
   * 评测集索引，从1开始
   */
  DatasetIndex?: number
  /**
   * 该条数据是第几条，从1开始
   */
  DatumIndex?: number
  /**
   * 评测指标名
   */
  MetricName?: string
}

/**
 * DescribeBillingResourceGroups返回参数结构体
 */
export interface DescribeBillingResourceGroupsResponse {
  /**
   * 资源组总数； 注意接口是分页拉取的，total是指资源组总数，不是本次返回中ResourceGroupSet数组的大小
   */
  TotalCount?: number
  /**
   * 资源组详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupSet?: Array<ResourceGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述网关相关配置
 */
export interface GatewayConfig {
  /**
   * 网关类型
   */
  GatewayType?: string
  /**
   * 网关调度算法：轮询、一致性哈希等
   */
  SchedulingAlgorithm?: string
  /**
   * 一致性哈希使用的Header字段名
   */
  HashHeaderKey?: string
}

/**
 * ModifyObjectiveEvaluationName请求参数结构体
 */
export interface ModifyObjectiveEvaluationNameRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 任务名称
   */
  Name?: string
}

/**
 * 配置CFSTurbo参数
 */
export interface CFSTurbo {
  /**
   * CFSTurbo实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * CFSTurbo路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
}

/**
 * DescribeSubjectiveEvaluationProgress请求参数结构体
 */
export interface DescribeSubjectiveEvaluationProgressRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * 按模型维度展示的配置管理记录
 */
export interface EvaluationModelView {
  /**
   * 模型配置
   */
  ModelInfo?: EvalModelInfo
  /**
   * 该模型所属供应商的非敏感摘要
   */
  Supplier?: EvaluationModelSupplierBrief
}

/**
 * 默认Nginx网关结构
 */
export interface DefaultNginxGatewayCallInfo {
  /**
   * host
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentAsyncScore请求参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentAsyncScoreRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 调试打分任务ID
   */
  AdjustmentId?: string
}

/**
 * CreateNotebookImage请求参数结构体
 */
export interface CreateNotebookImageRequest {
  /**
   * <p>镜像信息</p>
   */
  ImageInfo: ImageInfo
  /**
   * <p>notebook id</p>
   */
  NotebookId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>要保存的kernel数组</p>
   */
  Kernels?: Array<string>
  /**
   * <p>是否保存到镜像中心</p>
   */
  RegisterToImageCenter?: boolean
  /**
   * <p>是否忽略无法被冻结的进程</p>
   */
  IgnoreUnfreezableProcesses?: boolean
}

/**
 * 推理镜像详情
 */
export interface InferTemplate {
  /**
   * 模板ID
   */
  InferTemplateId: string
  /**
   * 模板镜像
   */
  InferTemplateImage: string
}

/**
 * DescribeUploadedAggregatedMetricsConfig请求参数结构体
 */
export interface DescribeUploadedAggregatedMetricsConfigRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 按模型身份、评测类别和评测模板划分的对比分组，含当前执行记录与全部候选执行记录
 */
export interface ComparisonTaskGroup {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测
   */
  Category?: string
  /**
   * 该分组使用的评测模板
   */
  Template?: ComparisonTemplateBrief
  /**
   * 当前用于对比的执行记录；请求未指定时取该分组排序第一的执行记录
   */
  CurrentTask?: ComparisonTaskOption
  /**
   * 当前分组全部有权限、状态为 COMPLETED 的 execution 元信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<ComparisonTaskOption>
}

/**
 * 容器状态
 */
export interface ContainerStatus {
  /**
   * 重启次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RestartCount: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  State: string
  /**
   * 是否就绪
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ready: boolean
  /**
   * 状态原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason: string
  /**
   * 容器的错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message: string
}

/**
 * ModifyBillingResourceGroupSpaceEditEnabled返回参数结构体
 */
export interface ModifyBillingResourceGroupSpaceEditEnabledResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEvaluationModelInfo返回参数结构体
 */
export interface ModifyEvaluationModelInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteEvaluationTemplate请求参数结构体
 */
export interface DeleteEvaluationTemplateRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测模板ID</p>
   */
  EvaluationTemplateId?: string
}

/**
 * 数据点
 */
export interface DataPoint {
  /**
   * 指标名字
   */
  Name: string
  /**
   * 值
   */
  Value: number
}

/**
 * ModifyRoleAccessRules请求参数结构体
 */
export type ModifyRoleAccessRulesRequest = null

/**
 * CreateTrainingModel请求参数结构体
 */
export interface CreateTrainingModelRequest {
  /**
   * 导入方式
MODEL：导入新模型
VERSION：导入新版本
EXIST：导入现有版本
   */
  ImportMethod: string
  /**
   * 推理环境来源（SYSTEM/CUSTOM）
   */
  ReasoningEnvironmentSource: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 模型名称，不超过60个字符，仅支持中英文、数字、下划线"_"、短横"-"，只能以中英文、数字开头
   */
  TrainingModelName?: string
  /**
   * 标签配置
   */
  Tags?: Array<Tag>
  /**
   * 训练任务名称
   */
  TrainingJobName?: string
  /**
   * 模型来源cos目录，以/结尾
   */
  TrainingModelCosPath?: CosPathInfo
  /**
   * 算法框架 （PYTORCH/TENSORFLOW/DETECTRON2/PMML/MMDETECTION/ONNX)
   */
  AlgorithmFramework?: string
  /**
   * 推理环境
   */
  ReasoningEnvironment?: string
  /**
   * 训练指标，最多支持1000字符
   */
  TrainingModelIndex?: string
  /**
   * 模型版本
   */
  TrainingModelVersion?: string
  /**
   * 自定义推理环境
   */
  ReasoningImageInfo?: ImageInfo
  /**
   * 模型移动方式（CUT/COPY）
   */
  ModelMoveMode?: string
  /**
   * 训练任务ID
   */
  TrainingJobId?: string
  /**
   * 模型ID（导入新模型不需要，导入新版本需要）
   */
  TrainingModelId?: string
  /**
   * 模型存储cos目录
   */
  ModelOutputPath?: CosPathInfo
  /**
   * 模型来源 （JOB/COS）
   */
  TrainingModelSource?: string
  /**
   * 模型偏好
   */
  TrainingPreference?: string
  /**
   * 自动学习任务ID（已废弃）
   */
  AutoMLTaskId?: string
  /**
   * 任务版本
   */
  TrainingJobVersion?: string
  /**
   * 模型版本类型；
枚举值：NORMAL(通用)  ACCELERATE(加速)
注意:  默认为NORMAL
   */
  ModelVersionType?: string
  /**
   * 模型格式 （PYTORCH/TORCH_SCRIPT/DETECTRON2/SAVED_MODEL/FROZEN_GRAPH/PMML/MMDETECTION/ONNX/HUGGING_FACE_BERT/HUGGING_FACE_STABLE_DIFFUSION/HUGGING_FACE_STABLE_DIFFUSION_LORA/WEB_UI_STABLE_DIFFUSION）
   */
  ModelFormat?: string
  /**
   * 推理镜像ID
   */
  ReasoningEnvironmentId?: string
  /**
   * 模型自动清理开关(true/false)，当前版本仅支持SAVED_MODEL格式模型
   */
  AutoClean?: string
  /**
   * 模型数量保留上限(默认值为24个，上限为24，下限为1，步长为1)
   */
  MaxReservedModels?: number
  /**
   * 模型清理周期(默认值为1分钟，上限为1440，下限为1分钟，步长为1)
   */
  ModelCleanPeriod?: number
  /**
   * 是否QAT模型
   */
  IsQAT?: boolean
}

/**
 * 启动命令信息
 */
export interface StartCmdInfo {
  /**
   * 启动命令
   */
  StartCmd?: string
  /**
   * ps启动命令
   */
  PsStartCmd?: string
  /**
   * worker启动命令
   */
  WorkerStartCmd?: string
}

/**
 * K8s的Event
 */
export interface Event {
  /**
   * 事件的id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
  /**
   * 事件的具体信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message: string
  /**
   * 事件第一次发生的时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstTimestamp: string
  /**
   * 事件最后一次发生的时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTimestamp: string
  /**
   * 事件发生的次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count: number
  /**
   * 事件的类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * 事件关联的资源的类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceKind: string
  /**
   * 事件关联的资源的名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceName: string
}

/**
 * CreateBillingInstanceSemiCheckTask返回参数结构体
 */
export interface CreateBillingInstanceSemiCheckTaskResponse {
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillingResourceInstanceStatusStatistic返回参数结构体
 */
export interface DescribeBillingResourceInstanceStatusStatisticResponse {
  /**
   * 资源组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * 资源组节点状态信息统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatusSet?: Array<InstanceStatusStatistic>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 指标
 */
export interface JudgedMetric {
  /**
   * <p>指标名</p>
   */
  Name?: string
  /**
   * <p>指标值</p>
   */
  Value?: number
  /**
   * <p>值是否无效</p>
   */
  IsInvalid?: boolean
  /**
   * <p>单位</p>
   */
  Unit?: string
}

/**
 * DescribeBillingResourceInstanceRunningJobs返回参数结构体
 */
export interface DescribeBillingResourceInstanceRunningJobsResponse {
  /**
   * 资源组节点运行中的任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceInstanceRunningJobInfos?: Array<ResourceInstanceRunningJobInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBillingResourceGroupAttachedWorkspaces请求参数结构体
 */
export interface ModifyBillingResourceGroupAttachedWorkspacesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeSubjectiveEvaluation返回参数结构体
 */
export interface DescribeSubjectiveEvaluationResponse {
  /**
   * 模型与标注、得分
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelProgress?: Array<ModelProgress>
  /**
   * 评测集及其对应推理结果信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetAndResults?: Array<DatasetWithResults>
  /**
   * 评测名称
   */
  Name?: string
  /**
   * 评测状态
   */
  Status?: string
  /**
   * 日志查询参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogParams?: Array<LogParam>
  /**
   * 标签
   */
  Tags?: Array<Tag>
  /**
   * 描述
   */
  Description?: string
  /**
   * 计费
   */
  ChargeType?: string
  /**
   * 资源
   */
  ResourceGroupId?: string
  /**
   * 预付费资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources?: ResourceInfo
  /**
   * 资源类型
   */
  InstanceType?: string
  /**
   * 资源组名称
   */
  ResourceGroupName?: string
  /**
   * 部署类型
   */
  DeployType?: string
  /**
   * 单副本下的实例数，仅在部署类型为DIST时生效，默认1
   */
  InstancePerReplicas?: number
  /**
   * Uin
   */
  Uin?: string
  /**
   * SubUin
   */
  SubUin?: string
  /**
   * SubUinName
   */
  SubUinName?: string
  /**
   * Region
   */
  Region?: string
  /**
   * 模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<EvalModel>
  /**
   * 评测集
注意：此字段可能返回 null，表示取不到有效值。
   */
  Datasets?: Array<SimpleCFSConfig>
  /**
   * 纳管类型信息
   */
  ResourceGroupSWType?: string
  /**
   * 创建时间，RFC3339
   */
  CreateTime?: string
  /**
   * 后付费资源信息
   */
  InstanceTypeAlias?: string
  /**
   * 评测输出配置
   */
  Output?: EvaluationOutput
  /**
   * 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致
   */
  MainTaskId?: string
  /**
   * 当前 execution 序号
   */
  ExecutionSeq?: number
  /**
   * 当前 execution 进入终态的时间，RFC3339
   */
  EndTime?: string
  /**
   * 当前 execution 是否为最新
   */
  IsLatest?: boolean
  /**
   * 同逻辑任务下全部 execution，按 ExecutionSeq 降序（最新在前），供详情页切换
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionRecords?: Array<ExecutionRecord>
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluationProgress请求参数结构体
 */
export interface DescribeObjectiveEvaluationProgressRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * CreateNotebook请求参数结构体
 */
export interface CreateNotebookRequest {
  /**
   * <p>名称。不超过60个字符，仅支持中英文、数字、下划线&quot;_&quot;、短横&quot;-&quot;，只能以中英文、数字开头</p>
   */
  Name: string
  /**
   * <p>计算资源付费模式 ，可选值为：<br>PREPAID：预付费，即包年包月<br>POSTPAID_BY_HOUR：按小时后付费</p>
   */
  ChargeType: string
  /**
   * <p>计算资源配置</p>
   */
  ResourceConf: ResourceConf
  /**
   * <p>是否上报日志</p>
   */
  LogEnable: boolean
  /**
   * <p>是否ROOT权限</p>
   */
  RootAccess: boolean
  /**
   * <p>是否自动停止</p>
   */
  AutoStopping: boolean
  /**
   * <p>是否访问公网</p>
   */
  DirectInternetAccess: boolean
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>资源组ID(for预付费)</p>
   */
  ResourceGroupId?: string
  /**
   * <p>Vpc-Id</p>
   */
  VpcId?: string
  /**
   * <p>子网Id</p>
   */
  SubnetId?: string
  /**
   * <p>存储的类型。取值包含：<br>FREE：预付费的免费存储<br>CLOUD_PREMIUM：高性能云硬盘<br>CLOUD_SSD：SSD云硬盘<br>CFS：CFS存储<br>CFS_TURBO：CFS Turbo存储<br>GooseFSx：GooseFSx存储</p>
   */
  VolumeSourceType?: string
  /**
   * <p>云硬盘存储卷大小，单位GB</p>
   */
  VolumeSizeInGB?: number
  /**
   * <p>CFS存储的配置</p>
   */
  VolumeSourceCFS?: CFSConfig
  /**
   * <p>日志配置</p>
   */
  LogConfig?: LogConfig
  /**
   * <p>生命周期脚本的ID</p>
   */
  LifecycleScriptId?: string
  /**
   * <p>默认GIT存储库的ID</p>
   */
  DefaultCodeRepoId?: string
  /**
   * <p>其他GIT存储库的ID，最多3个</p>
   */
  AdditionalCodeRepoIds?: Array<string>
  /**
   * <p>自动停止时间，单位小时</p>
   */
  AutomaticStopTime?: number
  /**
   * <p>标签配置</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>数据存储挂载配置</p>
   */
  DataConfigs?: Array<DataConfig>
  /**
   * <p>镜像信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>镜像类型，包括SYSTEM、TCR、CCR</p>
   */
  ImageType?: string
  /**
   * <p>SSH配置信息</p>
   */
  SSHConfig?: SSHConfig
  /**
   * <p>GooseFS存储配置</p>
   */
  VolumeSourceGooseFS?: GooseFS
  /**
   * <p>自定义环境变量</p>
   */
  Envs?: Array<EnvVar>
  /**
   * <p>暴露开发机服务端口信息</p>
   */
  ExposePortConfig?: ExposePortConfig
  /**
   * <p>系统盘信息</p>
   */
  SystemDiskConfig?: SystemDiskConfig
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>Isaac Sim GUI 配置</p>
   */
  IsaacSimConfig?: IsaacSimConfig
  /**
   * <p>开发机 worker 配置</p>
   */
  WorkerConfig?: WorkerConfig
  /**
   * <p>资源供应属性</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * <p>队列ID</p>
   */
  Queues?: Array<string>
}

/**
 * CreateBillingResourceInstanceHealthCheckTask返回参数结构体
 */
export interface CreateBillingResourceInstanceHealthCheckTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * hpa的描述
 */
export interface HorizontalPodAutoscaler {
  /**
   * 最小实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinReplicas: number
  /**
   * 最大实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxReplicas: number
  /**
   * 支持：
"gpu-util": GPU利用率。范围{10, 100}      "cpu-util": CPU利用率。范围{10, 100}	      "memory-util": 内存利用率。范围{10, 100}      "service-qps": 单个实例QPS值。范围{1, 5000}
"concurrency-util":单个实例请求数量值。范围{1,100000}
注意：此字段可能返回 null，表示取不到有效值。
   */
  HpaMetrics: Array<Option>
  /**
   * 扩容观察期，单位秒
   */
  ScaleUpStabilizationWindowSeconds?: number
  /**
   * 缩容观察期，单位秒
   */
  ScaleDownStabilizationWindowSeconds?: number
}

/**
 * 评测指标简介
 */
export interface MetricIntro {
  /**
   * 指标名称
   */
  Name?: string
  /**
   * 指标简介
   */
  Description?: string
  /**
   * 指标单位
   */
  Unit?: string
}

/**
 * DescribePerformanceEvaluation请求参数结构体
 */
export interface DescribePerformanceEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 执行记录 ID（execution id），指定要查看的 execution
   */
  TaskId?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentAsyncResponse返回参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentAsyncResponseResponse {
  /**
   * 调试推理结果
   */
  AdjustmentInferenceResults?: Array<AdjustmentInferenceResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AuthToken 的基础信息
 */
export interface AuthTokenBase {
  /**
   * token 值
   */
  Value?: string
  /**
   * token 别名
   */
  Name?: string
  /**
   * token 描述
   */
  Description?: string
  /**
   * token 创建时间
   */
  CreateTime?: string
  /**
   * token状态
   */
  Status?: string
  /**
   * token的唯一id，与value一一对应，重置后id也会一并变化
   */
  Id?: string
}

/**
 * 描述腾讯云标签
 */
export interface Tag {
  /**
   * <p>标签键</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagKey: string
  /**
   * <p>标签值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue: string
}

/**
 * 单个执行记录中单个模型的对比结果
 */
export interface ComparisonTaskResult {
  /**
   * 执行记录ID
   */
  TaskId?: string
  /**
   * 该执行记录所属的逻辑任务ID
   */
  MainTaskId?: string
  /**
   * 该执行记录中的模型下标，从 0 开始，与请求原样对应
   */
  ModelIndex?: number
  /**
   * 该下标对应的模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 按评测项组织的指标结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSetResults?: Array<ComparisonEvaluationSetResult>
}

/**
 * DeleteTrainingModel返回参数结构体
 */
export interface DeleteTrainingModelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测时间附属信息
 */
export interface EvaluationEventAttachment {
  /**
   * 附属信息类别
   */
  Type?: string
  /**
   * 客观评测指标
   */
  ObjectiveMetrics?: Array<ObjectiveMetric>
  /**
   * 如果 Type == `JudgedMetrics`，则返回自动评测指标数组
   */
  JudgedMetrics?: Array<JudgedMetric>
}

/**
 * DeleteEvaluationJudgeTemplate返回参数结构体
 */
export interface DeleteEvaluationJudgeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEvaluationTemplate返回参数结构体
 */
export interface ModifyEvaluationTemplateResponse {
  /**
   * <p>评测模板ID</p>
   */
  EvaluationTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySubjectiveEvaluation请求参数结构体
 */
export interface ModifySubjectiveEvaluationRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 名称
   */
  Name?: string
  /**
   * 评测集
   */
  InputDatasets?: Array<SimpleCFSConfig>
  /**
   * 模型配置
   */
  Models?: Array<EvalModel>
  /**
   * 评测输出配置
   */
  Output?: EvaluationOutput
  /**
   * 描述
   */
  Description?: string
  /**
   * 计费
   */
  ChargeType?: string
  /**
   * 资源
   */
  ResourceGroupId?: string
  /**
   * 预付费资源
   */
  Resources?: ResourceInfo
  /**
   * 资源类型
   */
  InstanceType?: string
  /**
   * 资源组名称
   */
  ResourceGroupName?: string
  /**
   * 部署类型
   */
  DeployType?: string
  /**
   * 单副本下的实例数，仅在部署类型为DIST时生效，默认1
   */
  InstancePerReplicas?: number
  /**
   * 标签
   */
  Tags?: Array<Tag>
  /**
   * 后付费资源信息
   */
  InstanceTypeAlias?: string
  /**
   * 资源组软件类型
   */
  ResourceGroupSWType?: string
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * 模型性能评测停止条件
 */
export interface EvaluationStoppingCondition {
  /**
   * 最大并发数，达到后停止（容量探测模式下生效）
   */
  MaxConcurrency?: number
  /**
   * 最大运行时长（秒），达到后停止
   */
  MaxDurationInSeconds?: number
  /**
   * 最大失败率（0~1），达到后停止，例如 0.1 表示 10%
   */
  MaxFailureRate?: number
  /**
   * token 最低生成速度，单位为 token/s，达到后停止
   */
  MinOutputThroughput?: number
  /**
   * 其他终止条件列表，采用 key-value 结构，满足任一条件即触发停止
注意：此字段可能返回 null，表示取不到有效值。
   */
  Conditions?: Array<StoppingConditionItem>
}

/**
 * 私有连接信息
 */
export interface PrivateLinkInfo {
  /**
   * <p>私有连接所在的VPCID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * <p>私有连接所在的子网ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * <p>HTTP内网调用地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpAddr?: Array<string>
  /**
   * <p>HTTPS内网调用地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpsAddr?: Array<string>
  /**
   * <p>私有连接状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * <p>grpc内网调用地址</p>
   */
  InnerGrpcAddr?: Array<string>
  /**
   * <p>创建者 UIN</p>
   */
  CreatedBy?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>子用户名称</p>
   */
  SubUinName?: string
}

/**
 * DeleteModelServiceGroup返回参数结构体
 */
export interface DeleteModelServiceGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePerformanceEvaluationList返回参数结构体
 */
export interface DescribePerformanceEvaluationListResponse {
  /**
   * <p>任务总数</p>
   */
  TotalCount?: number
  /**
   * <p>任务详情</p>
   */
  PerformanceEvaluationList?: Array<PerformanceEvaluation>
  /**
   * <p>逻辑数据任务</p>
   */
  Statistics?: EvaluationTaskStatistics
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluationReuseCandidates请求参数结构体
 */
export interface DescribeObjectiveEvaluationReuseCandidatesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * TaskId 永远表示精确 execution id；复用候选查询不使用 TaskId/MainTaskId 作为筛选条件 Filter.Name: Status DatasetName ModelName Mode 复用候选按 execution × model × dataset 维度匹配，且按逻辑任务聚合统计 TotalTaskCount
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
  /**
   * 分页偏移量
   */
  Offset?: number
  /**
   * 分页大小
   */
  Limit?: number
}

/**
 * ModifyModelServiceAuthorization返回参数结构体
 */
export interface ModifyModelServiceAuthorizationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMountLimits返回参数结构体
 */
export interface DescribeMountLimitsResponse {
  /**
   * 挂载限制列表
   */
  MountLimits?: Array<MountLimitInfo>
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 推理镜像组
 */
export interface InferTemplateGroup {
  /**
   * 算法框架
注意：此字段可能返回 null，表示取不到有效值。
   */
  Framework: string
  /**
   * 版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkVersion: string
  /**
   * 支持的训练框架集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Groups: Array<string>
  /**
   * 镜像模板参数列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InferTemplates: Array<InferTemplate>
}

/**
 * DescribeModelServiceHotUpdated返回参数结构体
 */
export interface DescribeModelServiceHotUpdatedResponse {
  /**
   * 模型加速标志位.Allowed 允许模型加速. Forbidden 禁止模型加速
   */
  ModelTurboFlag?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 优化模型版本列表
 */
export interface ModelAccelerateVersion {
  /**
   * 模型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelId: string
  /**
   * 优化模型版本id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelVersionId: string
  /**
   * 优化任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelJobId: string
  /**
   * 优化任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelJobName: string
  /**
   * 优化后模型版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelVersion: string
  /**
   * 加速比
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpeedUp: string
  /**
   * 模型来源/任务名称/任务版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelSource: ModelSource
  /**
   * 模型cos路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosPathInfo: CosPathInfo
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * 模型规范
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelFormat: string
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * 进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress: number
  /**
   * 错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg: string
  /**
   * GPU类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  GPUType: string
  /**
   * 模型cos路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelCosPath: CosPathInfo
}

/**
 * CLS 日志数据回放模式配置
 */
export interface LogReplayConfig {
  /**
   * 预热比例，范围 [0, 1]，例如 0.1 表示用前 10% 的回放数据进行预热
   */
  WarmupRatio?: number
  /**
   * 回放模式 "BY_TIMESTAMP":  按时间戳回放，按日志原始时间间隔还原真实流量节奏 "BY_CONCURRENCY": 多并发回放，以固定并发回放日志请求 "BY_SESSION_ID": 按 session id 回放，按会话粒度组织并回放请求
   */
  ReplayMode?: string
  /**
   * 数据集中 session id 对应的字段名
   */
  SessionIdField?: string
  /**
   * 数据集中时间戳对应的字段名
   */
  TimestampField?: string
  /**
   * 数据集中请求体对应的字段名
   */
  RequestBodyField?: string
  /**
   * 并发上限
   */
  MaxConcurrency?: number
  /**
   * 终止条件
   */
  StoppingCondition?: EvaluationStoppingCondition
  /**
   * 动态控制并发的配置，JSON 格式的字符串 根据运行时指标动态调整并发，目前仅支持 ttft、tpm 两类指标，填写示例：{"ttft": 2.0, "tpm": 100000}
   */
  DynamicConcurrencyControl?: string
}

/**
 * 镜像描述信息
 */
export interface ImageInfo {
  /**
   * <p>镜像类型：TCR为腾讯云TCR镜像; CCR为腾讯云TCR个人版镜像，PreSet为平台预置镜像，CUSTOM为第三方自定义镜像</p>
   */
  ImageType: string
  /**
   * <p>镜像地址</p>
   */
  ImageUrl: string
  /**
   * <p>TCR镜像对应的地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryRegion?: string
  /**
   * <p>TCR镜像对应的实例id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryId?: string
  /**
   * <p>是否允许导出全部内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowSaveAllContent?: boolean
  /**
   * <p>镜像名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageName?: string
  /**
   * <p>是否支持数据构建</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportDataPipeline?: boolean
  /**
   * <p>镜像仓库用户名密码信息(仅当ImageType为CUSTOM第三方镜像的时候需要)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageSecret?: ImageSecret
  /**
   * <p>镜像ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageId?: string
}

/**
 * cvm购买市场选项
 */
export interface InstanceMarketOptions {
  /**
   * 竞价市场选项
   */
  SpotOptions?: SpotOptions
  /**
   * 市场类型
   */
  MarketType?: string
}

/**
 * DescribeBillingPermissionResourceGroups返回参数结构体
 */
export interface DescribeBillingPermissionResourceGroupsResponse {
  /**
   * <p>有权限的资源组</p>
   */
  ResourceGroups?: Array<PermissionResourceGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentResponse返回参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentResponseResponse {
  /**
   * 调试推理任务ID
   */
  InferenceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据集与指标权重
 */
export interface WeightsOfDataset {
  /**
   * 评测集索引，从1开始
   */
  DatasetIndex?: number
  /**
   * 该评测集分数占整体分数的权重
   */
  Weight?: number
  /**
   * 指标的名称和权重
   */
  MetricsWeights?: Array<WeightOfMetric>
}

/**
 * 服务的权重
 */
export interface WeightEntry {
  /**
   * 服务id
   */
  ServiceId: string
  /**
   * 流量权重值，ServiceGroup 下，不同服务版本根据权重比例分配流量
   */
  Weight: number
}

/**
 * CreateTrainingTask请求参数结构体
 */
export interface CreateTrainingTaskRequest {
  /**
   * <p>训练任务名称，不超过256个字符，仅支持中英文、数字、下划线&quot;_&quot;、短横&quot;-&quot;，只能以中英文、数字开头</p>
   */
  Name: string
  /**
   * <p>计费模式，eg：PREPAID 包年包月（资源组）;<br>POSTPAID_BY_HOUR 按量计费</p>
   */
  ChargeType: string
  /**
   * <p>资源配置，需填写对应算力规格ID和节点数量，算力规格ID查询接口为DescribeBillingSpecsPrice，eg：[{&quot;Role&quot;:&quot;WORKER&quot;, &quot;InstanceType&quot;: &quot;TI.S.MEDIUM.POST&quot;, &quot;InstanceNum&quot;: 1}]</p>
   */
  ResourceConfigInfos: Array<ResourceConfigInfo>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>训练框架名称，通过DescribeTrainingFrameworks接口查询，eg：SPARK、PYSPARK、TENSORFLOW、PYTORCH</p>
   */
  FrameworkName?: string
  /**
   * <p>训练框架版本，通过DescribeTrainingFrameworks接口查询，eg：1.15、1.9</p>
   */
  FrameworkVersion?: string
  /**
   * <p>训练框架环境，通过DescribeTrainingFrameworks接口查询，eg：tf1.15-py3.7-cpu、torch1.9-py3.8-cuda11.1-gpu</p>
   */
  FrameworkEnvironment?: string
  /**
   * <p>预付费专用资源组ID，通过DescribeBillingResourceGroups接口查询</p>
   */
  ResourceGroupId?: string
  /**
   * <p>标签配置</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>自定义镜像信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>COS代码包路径</p>
   */
  CodePackagePath?: CosPathInfo
  /**
   * <p>任务的启动命令，按任务训练模式输入，如遇特殊字符导致配置失败，可使用EncodedStartCmdInfo参数</p>
   */
  StartCmdInfo?: StartCmdInfo
  /**
   * <p>训练模式，通过DescribeTrainingFrameworks接口查询，eg：PS_WORKER、DDP、MPI、HOROVOD</p>
   */
  TrainingMode?: string
  /**
   * <p>数据配置，数量不超过10个</p>
   */
  DataConfigs?: Array<DataConfig>
  /**
   * <p>VPC Id</p>
   */
  VpcId?: string
  /**
   * <p>子网Id</p>
   */
  SubnetId?: string
  /**
   * <p>COS训练输出路径</p>
   */
  Output?: CosPathInfo
  /**
   * <p>CLS日志配置</p>
   */
  LogConfig?: LogConfig
  /**
   * <p>调优参数，不超过2048个字符</p>
   */
  TuningParameters?: string
  /**
   * <p>是否上报日志</p>
   */
  LogEnable?: boolean
  /**
   * <p>备注，不超过1024个字符</p>
   */
  Remark?: string
  /**
   * <p>数据来源，eg：DATASET、COS、CFS、CFSTurbo、HDFS、GooseFSx</p>
   */
  DataSource?: string
  /**
   * <p>回调地址，用于创建/启动/停止训练任务的异步回调。回调格式&amp;内容详见：<a href="https://cloud.tencent.com/document/product/851/84292">[TI-ONE接口回调说明]</a></p>
   */
  CallbackUrl?: string
  /**
   * <p>配置调度策略</p>
   */
  SchedulePolicy?: SchedulePolicy
  /**
   * <p>编码后的任务启动命令，与StartCmdInfo同时配置时，仅当前参数生效</p>
   */
  EncodedStartCmdInfo?: EncodedStartCmdInfo
  /**
   * <p>代码仓库配置</p>
   */
  CodeRepos?: Array<CodeRepoConfig>
  /**
   * <p>网络暴露配置</p>
   */
  ExposeNetworkConfig?: ExposeNetworkConfig
  /**
   * <p>环境变量</p>
   */
  Envs?: Array<EnvVar>
  /**
   * <p>训练诊断工具配置</p>
   */
  TrainToolConfig?: TrainToolConfig
  /**
   * <p>资源供应属性</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * <p>队列ID</p>
   */
  Queues?: Array<string>
}

/**
 * CreatePresignedNotebookUrl请求参数结构体
 */
export interface CreatePresignedNotebookUrlRequest {
  /**
   * Notebook ID
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * CreateEvaluationModelInfo返回参数结构体
 */
export interface CreateEvaluationModelInfoResponse {
  /**
   * 新建的供应商 ID
   */
  SupplierId?: string
  /**
   * 新建的模型 ID 列表，顺序与请求的 ModelInfoList 一致
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInfoIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteEvaluationModelInfo返回参数结构体
 */
export interface DeleteEvaluationModelInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyBillingResource请求参数结构体
 */
export interface DestroyBillingResourceRequest {
  /**
   * 资源组节点id列表
注意: 单次最多100个
   */
  ResourceIds: Array<string>
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 空间成员信息
 */
export interface MemberInfo {
  /**
   * <p>超管成员列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperAdmins?: Array<UserBriefInfo>
  /**
   * <p>空间内管理员列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Admins?: Array<UserBriefInfo>
}

/**
 * DescribeBuildInImages返回参数结构体
 */
export interface DescribeBuildInImagesResponse {
  /**
   * 内置镜像详情列表
   */
  BuildInImageInfos?: Array<ImageInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作空间简要信息
 */
export interface WorkspaceBriefInfo {
  /**
   * <p>工作空间ID</p>
   */
  TiProjectId?: string
  /**
   * <p>工作空间名</p>
   */
  TiProjectName?: string
}

/**
 * DescribeDatasets返回参数结构体
 */
export interface DescribeDatasetsResponse {
  /**
   * <p>数据集总量（名称维度）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>数据集按照数据集名称聚合的分组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetGroups?: Array<DatasetGroup>
  /**
   * <p>数据集ID总量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetIdNums?: number
  /**
   * <p>若开启了CFSChecking，则检查CFS是否准备完毕。若CFS未准备完毕，则返回true，并且TotalCount为0，DatasetGroups为空。</p>
   */
  CFSNotReady?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多模态对话图片信息
 */
export interface ImageUrl {
  /**
   * 图片url
   */
  Url?: string
}

/**
 * 任务报告对比的评测项选项，含是否为共同评测项及其指标选项
 */
export interface ComparisonEvaluationSetOption {
  /**
   * 效果评测的键为 Category 加评测项ID，性能评测额外包含压测配置名称
   */
  Key?: ComparisonEvaluationSetKey
  /**
   * 该评测项下的可选指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricOptions?: Array<ComparisonMetricOption>
  /**
   * 是否为共同评测集：该评测类型下全部已选模型的 CurrentTask 都存在这个评测集键 交集按评测类型分别计算，不跨类型求交，否则混选效果和性能基线时必然为空
   */
  IsCommon?: boolean
  /**
   * 每个评测类型默认选中该类型下第一个共同评测集 该类型没有共同评测集时不设默认项，由前端手工选择非共同项查看已有数据
   */
  DefaultSelected?: boolean
}

/**
 * DescribeBillingSpecsPrice请求参数结构体
 */
export interface DescribeBillingSpecsPriceRequest {
  /**
   * 询价参数，支持批量询价
   */
  SpecsParam: Array<SpecUnit>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 使用WhichModel来指定是哪个任务评测的第几个模型（因为多个任务可能评了同一个模型，被当作不同模型对待——见需求单评论）https://tapd.woa.com/tapd_fe/20421924/story/detail/1020421924118674103
 */
export interface WhichModel {
  /**
   * 指定选的这个模型是哪个任务评测的
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * 指定选的这个模型是这个任务评测的第几个模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelIndex: number
}

/**
 * DescribeAnnotatedTaskList返回参数结构体
 */
export interface DescribeAnnotatedTaskListResponse {
  /**
   * 任务列表总数量
   */
  TotalCount?: number
  /**
   * 标注任务详情列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskList?: Array<AnnotationTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyBillingResource返回参数结构体
 */
export interface DestroyBillingResourceResponse {
  /**
   * 节点失败详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailResources?: Array<FailResource>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteEvaluationSet返回参数结构体
 */
export interface DeleteEvaluationSetResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvents返回参数结构体
 */
export interface DescribeEventsResponse {
  /**
   * <p>事件的列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Events?: Array<Event>
  /**
   * <p>此次查询的事件的个数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测按数据集返回的数量
 */
export interface EvaluationCountByDataset {
  /**
   * 数据集名称
   */
  DatasetName?: string
  /**
   * 总数量
   */
  TotalCount?: number
}

/**
 * ModifyBillingResourceGroupQuota请求参数结构体
 */
export interface ModifyBillingResourceGroupQuotaRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeAggregatedMetricsOutputFile请求参数结构体
 */
export interface DescribeAggregatedMetricsOutputFileRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 聚合指标对比结果内容
   */
  CSVContent?: string
  /**
   * 对比结果文件名称
   */
  FileName?: string
}

/**
 * StopPerformanceEvaluation返回参数结构体
 */
export interface StopPerformanceEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBillingResourceGroupAttachedWorkspaces返回参数结构体
 */
export interface ModifyBillingResourceGroupAttachedWorkspacesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCrossAccountLogHistogram请求参数结构体
 */
export interface DescribeCrossAccountLogHistogramRequest {
  /**
   * 跨账号 CLS 拉取公共配置
   */
  Config?: UserLogConfig
  /**
   * 要查询的日志的起始时间，Unix 时间戳，单位 ms
   */
  From?: number
  /**
   * 要查询的日志的结束时间，Unix 时间戳，单位 ms
   */
  To?: number
  /**
   * 检索分析语句
   */
  Query?: string
  /**
   * 要查询的日志主题 ID
   */
  TopicId?: string
  /**
   * 时间间隔，单位 ms，限制 (To-From)/Interval <= 200
   */
  Interval?: number
  /**
   * 检索语法规则，0:Lucene，1:CQL（默认 0）
   */
  SyntaxRule?: number
}

/**
 * DescribeBaselineComparisonData请求参数结构体
 */
export interface DescribeBaselineComparisonDataRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 已选基线；必须全部存在、全部有读取权限且类别都是 QUALITY 或 EFFICIENCY 【后端校验】任一基线不存在、无权限或类别为 CAPABILITY 时整体失败，不返回部分结果
   */
  BaselineIds?: Array<string>
}

/**
 * 评测日志参数
 */
export interface LogParam {
  /**
   * 查询用字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  Service?: string
  /**
   * 查询用字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceId?: string
  /**
   * 查询用字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: string
  /**
   * 查询用字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 查询起始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
}

/**
 * DescribeModelServiceCallInfo返回参数结构体
 */
export interface DescribeModelServiceCallInfoResponse {
  /**
   * 服务调用信息
   */
  ServiceCallInfo?: ServiceCallInfo
  /**
   * 升级网关调用信息
   */
  InferGatewayCallInfo?: InferGatewayCallInfo
  /**
   * 默认nginx网关的调用信息
   */
  DefaultNginxGatewayCallInfo?: DefaultNginxGatewayCallInfo
  /**
   * 太极服务的调用信息
   */
  TJCallInfo?: TJCallInfo
  /**
   * 内网调用信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntranetCallInfo?: IntranetCallInfo
  /**
   * 基于新网关的服务调用信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceCallInfoV2?: ServiceCallInfoV2
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUploadedAggregatedMetricsFile请求参数结构体
 */
export interface DeleteUploadedAggregatedMetricsFileRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 已上传的文件
   */
  File?: EvaluationFile
}

/**
 * DescribeCrossAccountTopics返回参数结构体
 */
export interface DescribeCrossAccountTopicsResponse {
  /**
   * 主题列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Topics?: Array<ClsTopicInfo>
  /**
   * 总数目
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNotebooks请求参数结构体
 */
export interface DescribeNotebooksRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>每页返回的实例数，默认为 10，最小值 0，最大值 100</p>
   */
  Limit?: number
  /**
   * <p>输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列。默认为DESC</p>
   */
  Order?: string
  /**
   * <p>根据哪个字段排序，如：CreateTime、UpdateTime，默认为UpdateTime</p>
   */
  OrderField?: string
  /**
   * <p>过滤器，eg：[{ &quot;Name&quot;: &quot;Id&quot;, &quot;Values&quot;: [&quot;nb-123456789&quot;] }]</p><p>取值范围<br>Name（名称）：notebook1<br>Id（notebook ID）：nb-123456789<br>Status（状态）：Starting / Running / Stopped / Stopping / Failed / SubmitFailed<br>Creator（创建者 uin）：100014761913<br>ChargeType（计费类型）：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）<br>ChargeStatus（计费状态）：NOT_BILLING（未开始计费）/ BILLING（计费中）/ BILLING_STORAGE（存储计费中）/ARREARS_STOP（欠费停止）<br>DefaultCodeRepoId（默认代码仓库ID）：cr-123456789<br>AdditionalCodeRepoId（关联代码仓库ID）：cr-123456789<br>LifecycleScriptId（生命周期ID）：ls-12312312311312</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>标签过滤器，eg：[{ &quot;TagKey&quot;: &quot;TagKeyA&quot;, &quot;TagValue&quot;: [&quot;TagValueA&quot;] }]</p>
   */
  TagFilters?: Array<TagFilter>
}

/**
 * Evaluation
 */
export interface ObjectiveEvaluation {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 评测名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   *  失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 计费与资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * 计费与资源 
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * 计费与资源 
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources?: ResourceInfo
  /**
   * 资源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: string
  /**
   * 资源组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * 错误码
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCode?: string
  /**
   * 计费信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfo?: string
  /**
   * 计费状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessStatus?: string
  /**
   * 评测的模型列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<EvalModel>
  /**
   * 评测集
注意：此字段可能返回 null，表示取不到有效值。
   */
  Datasets?: Array<SimpleCFSConfig>
  /**
   * 评测的开源数据集
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSuites?: Array<string>
  /**
   * 标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * 资源组类型
   */
  ResourceGroupSWType?: string
  /**
   * 已运行时长（秒）
   */
  DurationInSeconds?: number
  /**
   * 部署类型
   */
  DeployType?: string
  /**
   * 单副本下的实例数，仅在部署类型为DIST时生效，默认1
   */
  InstancePerReplicas?: number
  /**
   * Uin
   */
  Uin?: string
  /**
   * SubUin
   */
  SubUin?: string
  /**
   * SubUinName
   */
  SubUinName?: string
  /**
   * Region
   */
  Region?: string
  /**
   * 评测进度详情
   */
  Events?: Array<ObjevalEvent>
  /**
   * 后付费资源信息
   */
  InstanceTypeAlias?: string
  /**
   * TRAIN
   */
  CreateSource?: string
  /**
   * 评测进度
   */
  JudgingProgress?: number
  /**
   * 模型第一个评测集完成的时间
   */
  FirstCompletionTime?: string
  /**
   * 评测模式
   */
  Mode?: string
  /**
   * 评测脚本资源
   */
  JobResource?: EvaluationResource
  /**
   * 评测模板，当 Mode == EVALUATION_TEMPLATE 时返回
   */
  EvaluationTemplate?: EvaluationTemplate
  /**
   * 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致
   */
  MainTaskId?: string
  /**
   * 逻辑任务内的执行序号，从 1 开始
   */
  ExecutionSeq?: number
  /**
   * 本次 execution 进入终态的时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * 是否为该逻辑任务下最新 execution（冗余展示字段）
   */
  IsLatest?: boolean
  /**
   * 同逻辑任务下全部 execution 摘要；仅当列表请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionRecords?: Array<ExecutionRecord>
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * 资源所属工作空间 ID，默认空间为 "0"
   */
  TiProjectId?: string
}

/**
 * DeleteTrainingTask请求参数结构体
 */
export interface DeleteTrainingTaskRequest {
  /**
   * 训练任务ID
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * CreateModelServiceAuthToken返回参数结构体
 */
export interface CreateModelServiceAuthTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SubmitEvaluationScore返回参数结构体
 */
export interface SubmitEvaluationScoreResponse {
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 总体的第几条
   */
  Index?: number
  /**
   * 打分
   */
  Scores?: Array<number>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccessRules返回参数结构体
 */
export interface DescribeAccessRulesResponse {
  /**
   * <p>当前用户有哪些权限</p>
   */
  AccessRules?: Array<AccessRule>
  /**
   * <p>权限点全量集合</p>
   */
  FullAccessRules?: Array<AccessRule>
  /**
   * <p>当前用户拥有的空间外角色</p>
   */
  GlobalRoles?: Array<string>
  /**
   * <p>当前用户可见的空间列表</p>
   */
  Workspaces?: Array<Workspace>
  /**
   * <p>当前用户有哪些空间外权限</p>
   */
  OutsideAccessRules?: Array<AccessRule>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyRoleAccessRules返回参数结构体
 */
export interface ModifyRoleAccessRulesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据源简要信息
 */
export interface DataSourceBrief {
  /**
   * <p>存储实例ID</p>
   */
  StorageId?: string
  /**
   * <p>存储实例名称</p>
   */
  StorageName?: string
  /**
   * <p>存储目录</p>
   */
  WorkDir?: string
  /**
   * <p>数据源读写权限，RW/RO</p>
   */
  Permission?: string
}

/**
 * 镜像 CLS LogItem（分析结果 KV）
 */
export interface ClsLogItem {
  /**
   * 日志 Key
   */
  Key?: string
  /**
   * 日志 Value
   */
  Value?: string
}

/**
 * CreateBaseline返回参数结构体
 */
export interface CreateBaselineResponse {
  /**
   * <p>基线标准ID</p>
   */
  BaselineId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateModelService返回参数结构体
 */
export interface CreateModelServiceResponse {
  /**
   * <p>生成的模型服务</p>
   */
  Service?: Service
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBillingPostpaidSWInstances返回参数结构体
 */
export interface CreateBillingPostpaidSWInstancesResponse {
  /**
   * 纳管失败的节点列表
   */
  FailedCVMInstances?: Array<FailedPostpaidSWInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 在线服务一个服务组的信息
 */
export interface ServiceGroup {
  /**
   * <p>服务组id</p>
   */
  ServiceGroupId?: string
  /**
   * <p>服务组名</p>
   */
  ServiceGroupName?: string
  /**
   * <p>创建者</p>
   */
  CreatedBy?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>主账号</p>
   */
  Uin?: string
  /**
   * <p>服务组下服务总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceCount?: number
  /**
   * <p>服务组下在运行的服务数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningServiceCount?: number
  /**
   * <p>服务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Services?: Array<Service>
  /**
   * <p>服务组状态，与服务一致<br> CREATING 创建中<br>     CREATE_FAILED 创建失败<br>     Normal    正常运行中<br>     Stopped  已停止<br>     Stopping 停止中<br>     Abnormal 异常<br>     Pending 启动中<br>     Waiting 就绪中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>服务组标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>服务组下最高版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestVersion?: string
  /**
   * <p>服务的业务状态<br>CREATING 创建中<br>     CREATE_FAILED 创建失败<br>     ARREARS_STOP 因欠费被强制停止<br>     BILLING 计费中<br>     WHITELIST_USING 白名单试用中<br>     WHITELIST_STOP 白名单额度不足</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessStatus?: string
  /**
   * <p>服务的计费信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfo?: string
  /**
   * <p>服务的创建来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateSource?: string
  /**
   * <p>服务组的权重更新状态<br>UPDATING 更新中<br>     UPDATED 更新成功<br>     UPDATE_FAILED 更新失败</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WeightUpdateStatus?: string
  /**
   * <p>服务组下运行的pod数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReplicasCount?: number
  /**
   * <p>服务组下期望的pod数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvailableReplicasCount?: number
  /**
   * <p>服务组的subuin</p>
   */
  SubUin?: string
  /**
   * <p>服务组的app_id</p>
   */
  AppId?: number
  /**
   * <p>是否开启鉴权</p>
   */
  AuthorizationEnable?: boolean
  /**
   * <p>限流鉴权 token 列表</p>
   */
  AuthTokens?: Array<AuthToken>
  /**
   * <p>用于监控的创建来源字段</p>
   */
  MonitorSource?: string
  /**
   * <p>子用户的 nickname</p>
   */
  SubUinName?: string
  /**
   * <p>网关日志投递相关配置</p>
   */
  GatewayLogConfig?: LogConfig
  /**
   * <p>网关路由相关配置</p>
   */
  GatewayConfig?: GatewayConfig
  /**
   * <p>变更服务的子账户</p>
   */
  Changer?: string
  /**
   * <p>变更服务的子账户名称</p>
   */
  ChangerName?: string
  /**
   * <p>智能路由（SmartRouter）配置与运行时状态。未开启时该字段为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartRouter?: SmartRouter
}

/**
 * 指定某个分组使用哪个执行记录作为当前对比对象
 */
export interface ComparisonCurrentTaskSelection {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测
   */
  Category?: string
  /**
   * 评测模板ID，与模型身份、评测类别共同定位一个对比分组
   */
  EvaluationTemplateId?: string
  /**
   * 该分组使用的执行记录ID；必须落在该分组的候选执行记录里，否则报参数错误
   */
  TaskId?: string
  /**
   * 必须使用 Context 为当前 TaskId 返回的值，从 0 开始
   */
  ModelIndex?: number
}

/**
 * DescribeLatestComparisonEvaluations返回参数结构体
 */
export interface DescribeLatestComparisonEvaluationsResponse {
  /**
   * 所选的客观评测列表
   */
  ObjectiveEvaluations?: Array<ObjectiveEvaluation>
  /**
   * 所选的主观评测列表
   */
  SubjectiveEvaluations?: Array<SubjectiveEvaluation>
  /**
   * 保存的聚合指标页面信息
   */
  SavedSpec?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 客观评测对比表格数据点
 */
export interface ObjevalCompMetric {
  /**
   * 当前数据是哪个任务评出来的（ID）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 当前数据是哪个任务评出来的（任务名）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 当前数据是任务的哪个模型评出来的：行名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: EvalModel
  /**
   * 当前数据是任务的哪个开源数据集评出来的：列名
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSuite?: string
  /**
   * 当前数据的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * 资源组
 */
export interface ResourceGroup {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>可用节点个数(运行中的节点)</p>
   */
  FreeInstance?: number
  /**
   * <p>总节点个数(所有节点)</p>
   */
  TotalInstance?: number
  /**
   * <p>资源组已用的资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedResource?: GroupResource
  /**
   * <p>资源组总资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalResource?: GroupResource
  /**
   * <p>节点信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceSet?: Array<Instance>
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagSet?: Array<Tag>
}

/**
 * DescribeCrossAccountTopics请求参数结构体
 */
export interface DescribeCrossAccountTopicsRequest {
  /**
   * 跨账号 CLS 拉取公共配置
   */
  Config?: UserLogConfig
  /**
   * 过滤条件，支持 topicName/logsetName/topicId/logsetId/tagKey 等
   */
  Filters?: Array<ClsFilter>
  /**
   * 分页的偏移量，默认值为 0
   */
  Offset?: number
  /**
   * 分页单页限制数目，默认值为 20，最大值 100
   */
  Limit?: number
  /**
   * 控制 Filters 相关字段是否精确匹配
   */
  PreciseSearch?: number
  /**
   * 主题类型，0:日志主题（默认），1:指标主题
   */
  BizType?: number
}

/**
 * DescribeJudgeTemplateHints请求参数结构体
 */
export interface DescribeJudgeTemplateHintsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 资源级权限记录
 */
export interface ResourcePermission {
  /**
   * <p>资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>资源ID</p>
   */
  Id?: string
  /**
   * <p>权限值</p>
   */
  Permission?: string
  /**
   * <p>资源名称</p>
   */
  Name?: string
  /**
   * <p>创建者子账号</p>
   */
  SubUin?: string
  /**
   * <p>创建者昵称</p>
   */
  SubUinName?: string
  /**
   * <p>数据源简要信息</p>
   */
  DataSourceBrief?: DataSourceBrief
}

/**
 * DescribeObjectiveEvaluations返回参数结构体
 */
export interface DescribeObjectiveEvaluationsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 评测列表
   */
  Evaluations?: Array<ObjectiveEvaluation>
  /**
   * 权限范围内的顶部逻辑任务统计，不受当前列表筛选和分页影响
   */
  Statistics?: EvaluationTaskStatistics
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUploadedAggregatedMetricsFiles返回参数结构体
 */
export interface DescribeUploadedAggregatedMetricsFilesResponse {
  /**
   * 打分配置文件
   */
  JudgeConfig?: EvaluationFile
  /**
   * 其他文件
   */
  Related?: Array<EvaluationFile>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 容器信息
 */
export interface Container {
  /**
   * 名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContainerId: string
  /**
   * 镜像地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  Image: string
  /**
   * 容器状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: ContainerStatus
}

/**
 * ScoreInfo
 */
export interface ScoreInfo {
  /**
   * 评测集的提示
注意：此字段可能返回 null，表示取不到有效值。
   */
  Prompt?: string
  /**
   * 评测集的标准响应
注意：此字段可能返回 null，表示取不到有效值。
   */
  StandardResponse?: string
  /**
   * 打分
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseScores?: Array<ResponseScore>
}

/**
 * 单个指标的对比取值；缺失时 IsInvalid 为 true 且取值为零值
 */
export interface ComparisonMetricResult {
  /**
   * 指标名称
   */
  MetricName?: string
  /**
   * 指标值；IsInvalid 为 true 时是零值，不能当作真实值 0
   */
  Value?: number
  /**
   * 指标单位；性能指标按既有约定含在指标名中，此时为空
   */
  Unit?: string
  /**
   * 值是否缺失 true: 请求的指标在结果中不存在，或性能结果文件缺失，Value 为零值 false: Value 是结果中的真实值
   */
  IsInvalid?: boolean
}

/**
 * 镜像 CLS TopicExtendInfo（日志主题扩展信息）
 */
export interface ClsTopicExtendInfo {
  /**
   * 日志主题免鉴权配置信息
   */
  AnonymousAccess?: ClsAnonymousInfo
}

/**
 * DescribeComparisonsOutputs请求参数结构体
 */
export interface DescribeComparisonsOutputsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 指定用户选了哪些客观评测任务
   */
  ObjectiveEvaluationIds?: Array<string>
  /**
   * 指定用户选了哪些主观评测任务
   */
  SubjectiveEvaluationIds?: Array<string>
  /**
   * 指定客观评测选了哪些开源数据集
   */
  EvaluationSuites?: Array<string>
  /**
   * 指定主观评测选了哪些评测集
   */
  SubjectiveDatasets?: Array<SimpleCFSConfig>
  /**
   * 指定客观评测选了哪些模型
   */
  ModelsForObjevals?: Array<WhichModel>
  /**
   * 指定主观评测选了哪些模型
   */
  ModelsForSubevals?: Array<WhichModel>
}

/**
 * 训练任务详情
 */
export interface TrainingTaskDetail {
  /**
   * <p>训练任务ID</p>
   */
  Id?: string
  /**
   * <p>训练任务名称</p>
   */
  Name?: string
  /**
   * <p>主账号uin</p>
   */
  Uin?: string
  /**
   * <p>子账号uin</p>
   */
  SubUin?: string
  /**
   * <p>创建者名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUinName?: string
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>训练框架名称，eg：SPARK、PYSPARK、TENSORFLOW、PYTORCH</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkName?: string
  /**
   * <p>训练框架版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkVersion?: string
  /**
   * <p>框架运行环境</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkEnvironment?: string
  /**
   * <p>计费模式</p>
   */
  ChargeType?: string
  /**
   * <p>预付费专用资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>资源配置</p>
   */
  ResourceConfigInfos?: Array<ResourceConfigInfo>
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>训练模式，eg：PS_WORKER、DDP、MPI、HOROVOD</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingMode?: string
  /**
   * <p>代码包</p>
   */
  CodePackagePath?: CosPathInfo
  /**
   * <p>启动命令信息</p>
   */
  StartCmdInfo?: StartCmdInfo
  /**
   * <p>数据来源，eg：DATASET、COS</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSource?: string
  /**
   * <p>数据配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataConfigs?: Array<DataConfig>
  /**
   * <p>调优参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TuningParameters?: string
  /**
   * <p>训练输出</p>
   */
  Output?: CosPathInfo
  /**
   * <p>是否上报日志</p>
   */
  LogEnable?: boolean
  /**
   * <p>日志配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogConfig?: LogConfig
  /**
   * <p>VPC ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * <p>子网ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * <p>自定义镜像信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageInfo?: ImageInfo
  /**
   * <p>运行时长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimeInSeconds?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>训练开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中</p>
   */
  ChargeStatus?: string
  /**
   * <p>最近一次实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestInstanceId?: string
  /**
   * <p>TensorBoard ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TensorBoardId?: string
  /**
   * <p>备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>训练结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>计费金额信息，eg：2.00元/小时 (按量计费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfo?: string
  /**
   * <p>预付费专用资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>任务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>SUBMITTING： 提交中</li><li>PENDING： 排队中</li><li>STARTING： 启动中</li><li>RUNNING： 运行中</li><li>STOPPING： 停止中</li><li>STOPPED： 已停止</li><li>SUCCEED： 已完成</li><li>FAILED： 异常</li><li>SUBMIT_FAILED： 提交失败</li></ul>
   */
  Status?: string
  /**
   * <p>回调地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CallbackUrl?: string
  /**
   * <p>任务关联的代码仓库配置</p>
   */
  CodeRepos?: Array<CodeRepoConfig>
  /**
   * <p>暴露网络配置</p>
   */
  ExposeNetworkConfig?: ExposeNetworkConfig
  /**
   * <p>操作者信息</p>
   */
  OperatorInfo?: OperatorInfo
}

/**
 * DescribeExport请求参数结构体
 */
export interface DescribeExportRequest {
  /**
   * <p>日志下载任务的ID</p>
   */
  ExportId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 服务的调用信息，服务组下唯一
 */
export interface InferGatewayCallInfo {
  /**
   * 内网http调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcHttpAddr: string
  /**
   * 内网https调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcHttpsAddr: string
  /**
   * 内网grpc调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcGrpcTlsAddr: string
  /**
   * 可访问的vpcid
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId: string
  /**
   * 后端ip对应的子网
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId: string
}

/**
 * 有权限的资源组
 */
export interface PermissionResourceGroup {
  /**
   * 资源组id
   */
  ResourceGroupId?: string
  /**
   * 是否开启空间内编辑
   */
  SpaceEditEnabled?: boolean
}

/**
 * DescribePublicAlgoVersionList请求参数结构体
 */
export interface DescribePublicAlgoVersionListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤器
   */
  Filters?: Array<Filter>
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 返回记录条数，默认10
   */
  Limit?: number
  /**
   * 是否需要聚合
   */
  NeedsAggregate?: boolean
}

/**
 * ModifyPerformanceEvaluation返回参数结构体
 */
export interface ModifyPerformanceEvaluationResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationModelInfoList返回参数结构体
 */
export interface DescribeEvaluationModelInfoListResponse {
  /**
   * BY_SUPPLIER 模式按供应商计数，BY_MODEL 模式按模型记录计数
   */
  TotalCount?: number
  /**
   * 供应商视图；仅在 BY_SUPPLIER 模式返回；AuthorizationHTTPHeader.Value 永不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupplierList?: Array<Supplier>
  /**
   * 模型视图；仅在 BY_MODEL 模式返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelList?: Array<EvaluationModelView>
  /**
   * 当前项目历史录入过的卡型候选，不是固定枚举
注意：此字段可能返回 null，表示取不到有效值。
   */
  GPUTypeHistoryList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrainingTaskPodUrl请求参数结构体
 */
export interface DescribeTrainingTaskPodUrlRequest {
  /**
   * 任务实例名
   */
  PodName: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * CVM节点被拒绝纳管的原因
 */
export interface RejectedInfo {
  /**
   * CVM节点被拒绝纳管的原因类型
   */
  Code?: string
  /**
   * CVM节点被拒绝纳管的具体原因信息
   */
  Reason?: string
}

/**
 * DeleteObjectiveEvaluation返回参数结构体
 */
export interface DeleteObjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型版本列表
 */
export interface TrainingModelVersionDTO {
  /**
   * 模型id
   */
  TrainingModelId?: string
  /**
   * 模型版本id
   */
  TrainingModelVersionId?: string
  /**
   * 模型版本
   */
  TrainingModelVersion?: string
  /**
   * 模型来源
   */
  TrainingModelSource?: string
  /**
   * 创建时间
   */
  TrainingModelCreateTime?: string
  /**
   * 创建人uin
   */
  TrainingModelCreator?: string
  /**
   * 算法框架
   */
  AlgorithmFramework?: string
  /**
   * 推理环境
   */
  ReasoningEnvironment?: string
  /**
   * 推理环境来源
   */
  ReasoningEnvironmentSource?: string
  /**
   * 模型指标
   */
  TrainingModelIndex?: string
  /**
   * 训练任务名称
   */
  TrainingJobName?: string
  /**
   * 模型cos路径
   */
  TrainingModelCosPath?: CosPathInfo
  /**
   * 模型名称
   */
  TrainingModelName?: string
  /**
   * 训练任务id
   */
  TrainingJobId?: string
  /**
   * 自定义推理环境
   */
  ReasoningImageInfo?: ImageInfo
  /**
   * 模型版本创建时间
   */
  CreateTime?: string
  /**
   * 模型处理状态
STATUS_SUCCESS：导入成功，STATUS_FAILED：导入失败 ，STATUS_RUNNING：导入中
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingModelStatus?: string
  /**
   * 模型处理进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingModelProgress?: number
  /**
   * 模型错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingModelErrorMsg?: string
  /**
   * 模型格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingModelFormat?: string
  /**
   * 模型版本类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionType?: string
  /**
   * GPU类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  GPUType?: string
  /**
   * 模型自动清理开关
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoClean?: string
  /**
   * 模型清理周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelCleanPeriod?: number
  /**
   * 模型数量保留上限
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxReservedModels?: number
  /**
   * 模型热更新目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelHotUpdatePath?: CosPathInfo
  /**
   * 推理环境id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReasoningEnvironmentId?: string
  /**
   * 训练任务版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingJobVersion?: string
  /**
   * 训练偏好
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingPreference?: string
  /**
   * 自动学习任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoMLTaskId?: string
  /**
   * 是否QAT模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsQAT?: boolean
}

/**
 * CreateModelServiceAuthToken请求参数结构体
 */
export interface CreateModelServiceAuthTokenRequest {
  /**
   * <p>服务组 id</p>
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>token 名称</p>
   */
  Name?: string
  /**
   * <p>Description 描述</p>
   */
  Description?: string
}

/**
 * 数据集名称-指标配置ID
 */
export interface DatasetNameWithDatasetMetricsId {
  /**
   * 数据集名称
   */
  DatasetName?: string
  /**
   * 指标配置ID
   */
  DatasetMetricsId?: string
}

/**
 * CreateExport返回参数结构体
 */
export interface CreateExportResponse {
  /**
   * 日志下载任务的ID
   */
  ExportId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * notebook ssh端口配置
 */
export interface SSHConfig {
  /**
   * <p>是否开启ssh</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
  /**
   * <p>公钥信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicKey?: string
  /**
   * <p>端口号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port?: number
  /**
   * <p>登录命令</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LoginCommand?: string
  /**
   * <p>登录地址是否改变</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsAddressChanged?: boolean
  /**
   * <p>POD访问信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodSSHInfo?: PodSSHInfo
  /**
   * <p>VPC内访问信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcSSHInfoList?: Array<VpcSSHInfo>
  /**
   * <p>SSH登陆时系统用户名称</p>
   */
  SSHUserName?: string
  /**
   * <p>共享网关SSH登陆IP</p>
   */
  IP?: string
  /**
   * <p>SSH凭证列表</p>
   */
  UserCredentialIdList?: Array<string>
  /**
   * <p>是否关闭 SSH 共享公网访问。仅在 SSHConfig.Enable=true 时生效。false 或未传表示使用共享公网入口；true 表示只开启任务 SSH，不申请共享公网入口。</p><p>默认值：false</p>
   */
  DisableSharedPublicAccess?: boolean
}

/**
 * CreateRole请求参数结构体
 */
export interface CreateRoleRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>角色名称</p>
   */
  RoleName?: string
  /**
   * <p>角色备注</p>
   */
  Description?: string
}

/**
 * GosseFSx的配置
 */
export interface GooseFSx {
  /**
   * <p>goosefsx实例id</p>
   */
  Id?: string
  /**
   * <p>GooseFSx实例需要挂载的路径</p>
   */
  Path?: string
}

/**
 * 评测后处理步骤详情
 */
export interface PostProcessDetail {
  /**
   * 结果
   */
  Result?: string
  /**
   * 错误信息
   */
  Error?: string
}

/**
 * 聚合后的公共算法版本
 */
export interface AggregatePublicAlgoVersion {
  /**
   * 用于聚合的系列名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * 算法公共版本列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoVersions?: Array<PublicAlgoVersion>
}

/**
 * DescribeEvaluationTemplateList返回参数结构体
 */
export interface DescribeEvaluationTemplateListResponse {
  /**
   * <p>总量</p>
   */
  TotalCount?: number
  /**
   * <p>评测模板列表</p>
   */
  EvaluationTemplateList?: Array<EvaluationTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源组节点状态统计
 */
export interface InstanceStatusStatistic {
  /**
   * 节点状态
注意：枚举值
RUNNING (运行中)
DEPLOYING （部署中）
DEPLOY_FAILED （部署失败）
RELEASED （已经释放）
EXCEPTION （异常）
RELEASING （释放中）
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatus?: string
  /**
   * 此状态节点总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
}

/**
 * ModifyBillingResourceGroup返回参数结构体
 */
export interface ModifyBillingResourceGroupResponse {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubAccountLinuxUserInfos返回参数结构体
 */
export interface DescribeSubAccountLinuxUserInfosResponse {
  /**
   * 子账号信息列表
   */
  SubAccountList?: Array<SubAccountInfo>
  /**
   * 总数（配合分页使用）
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDataset请求参数结构体
 */
export interface DeleteDatasetRequest {
  /**
   * <p>数据集id</p>
   */
  DatasetId: string
  /**
   * <p>是否删除cos标签文件</p>
   */
  DeleteLabelEnable: boolean
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeUploadedDatasetMetricsFiles返回参数结构体
 */
export interface DescribeUploadedDatasetMetricsFilesResponse {
  /**
   * 打分配置文件
   */
  JudgeConfig?: EvaluationFile
  /**
   * 其他文件
   */
  Related?: Array<EvaluationFile>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务报告对比中某个评测项下的可选指标
 */
export interface ComparisonMetricOption {
  /**
   * 指标名称
   */
  Name?: string
  /**
   * 指标单位；效果指标取落库结果里的单位，性能指标按既有约定含在指标名中，此时为空
   */
  Unit?: string
}

/**
 * DescribeEvaluationSetList返回参数结构体
 */
export interface DescribeEvaluationSetListResponse {
  /**
   * <p>总量</p>
   */
  TotalCount?: number
  /**
   * <p>评测项列表</p>
   */
  EvaluationSetList?: Array<EvaluationSet>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源组运行/排队中的任务信息
 */
export interface ResourceGroupJobInfo {
  /**
   * <p>任务类型</p>
   */
  TaskType?: string
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务运行实例ID</p>
   */
  TaskInstanceId?: string
  /**
   * <p>占用资源的时长，单位秒</p>
   */
  RunningSeconds?: number
  /**
   * <p>资源配置信息</p>
   */
  TaskResourceInfos?: Array<TaskResourceInfo>
  /**
   * <p>排队序号</p>
   */
  WaitingQueueIndex?: number
  /**
   * <p>任务开始排队时间</p>
   */
  StartScheduleTime?: string
  /**
   * <p>排队时长</p>
   */
  PendingSeconds?: number
  /**
   * <p>用户UIN</p>
   */
  Uin?: string
  /**
   * <p>子账号UIN</p>
   */
  SubUin?: string
  /**
   * <p>子账号名称</p>
   */
  SubUinName?: string
  /**
   * <p>资源组节点信息</p>
   */
  InstanceSet?: Array<ResourceInstanceInfo>
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>工作空间信息</p>
   */
  WorkspaceBriefInfo?: WorkspaceBriefInfo
  /**
   * <p>源头任务ID</p>
   */
  OriginalTaskId?: string
  /**
   * <p>任务运行优先级 0-9（0 为最高），默认值为5</p>
   */
  Priority?: number
}

/**
 * COS临时Credential
 */
export interface EvaluationCOSCredential {
  /**
   * 临时SecretId
   */
  TempSecretId?: string
  /**
   * 临时SecretKey
   */
  TempSecretKey?: string
  /**
   * 临时token
   */
  Token?: string
  /**
   * 有效期时长
   */
  ExpiredTime?: number
  /**
   * 有效期开始时间
   */
  StartTime?: number
  /**
   * 过期时间
   */
  Expiration?: string
}

/**
 * 模型对比中的评测模板摘要
 */
export interface ComparisonTemplateBrief {
  /**
   * 评测模板ID
   */
  EvaluationTemplateId?: string
  /**
   * 评测模板名称，取任务创建时的名称快照；模板改名或删除后仍按创建时的名称展示
   */
  Name?: string
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测
   */
  Category?: string
}

/**
 * DeleteTrainingModel请求参数结构体
 */
export interface DeleteTrainingModelRequest {
  /**
   * 模型ID
   */
  TrainingModelId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 是否同步清理cos
   */
  EnableDeleteCos?: boolean
  /**
   * 删除模型类型，枚举值：NORMAL 普通，ACCELERATE 加速，不传则删除所有
   */
  ModelVersionType?: string
}

/**
 * DescribeModelServiceHotUpdated请求参数结构体
 */
export interface DescribeModelServiceHotUpdatedRequest {
  /**
   * 镜像信息，配置服务运行所需的镜像地址等信息
   */
  ImageInfo: ImageInfo
  /**
   * 模型信息，需要挂载模型时填写
   */
  ModelInfo?: ModelInfo
  /**
   * 挂载信息
   */
  VolumeMount?: VolumeMount
}

/**
 * DescribeTrainingTask返回参数结构体
 */
export interface DescribeTrainingTaskResponse {
  /**
   * <p>训练任务详情</p>
   */
  TrainingTaskDetail?: TrainingTaskDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRole返回参数结构体
 */
export interface DescribeRoleResponse {
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
  /**
   * <p>角色名称</p>
   */
  RoleName?: string
  /**
   * <p>角色类型</p>
   */
  RoleType?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>权限规则列表</p>
   */
  AccessRules?: Array<AccessRule>
  /**
   * <p>资源级权限列表</p>
   */
  ResourcePermissions?: Array<ResourcePermission>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义镜像仓库凭据
 */
export interface ImageSecret {
  /**
   * 用于加密密码的KMS公钥ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeyId?: string
  /**
   * 用户名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Username?: string
  /**
   * 密码,base64编码； 当keyId不为空时，密码是加密后的
注意：此字段可能返回 null，表示取不到有效值。
   */
  Password?: string
  /**
   * 用户凭据ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretId?: string
}

/**
 * DescribeCVMSemiPrecheck请求参数结构体
 */
export interface DescribeCVMSemiPrecheckRequest {
  /**
   * 需要检查的CVM节点ID
   */
  CVMInstanceIds: Array<string>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 资源组ID
   */
  ResourceGroupId?: string
  /**
   * 计费类型，当前无用
   */
  ChargeType?: string
}

/**
 * TI资源规格
 */
export interface ResourceSpec {
  /**
   * 规格简称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecAlias?: string
  /**
   * 规格Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecId?: string
  /**
   * 规则名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecName?: string
}

/**
 * 环境变量
 */
export interface EnvVar {
  /**
   * <p>环境变量key</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>环境变量value</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * <p>是否对外不可见,true 表示该环境变量的 Value 为敏感值.</p>
   */
  IsPrivate?: boolean
}

/**
 * 评测第三方模型API信息
 */
export interface ThirdPartyAPIInfo {
  /**
   * 第三方URL
   */
  URL?: string
  /**
   * 评测第三方服务鉴权HTTP Header信息
   */
  AuthorizationHTTPHeader?: AuthorizationHTTPHeader
  /**
   * 调用对话补全的 Path
   */
  PathSuffix?: string
}

/**
 * ModifyBillingResourceGroupPresetResource返回参数结构体
 */
export interface ModifyBillingResourceGroupPresetResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateModelService请求参数结构体
 */
export interface CreateModelServiceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>新增版本时需要填写</p>
   */
  ServiceGroupId?: string
  /**
   * <p>不超过60个字，仅支持英文、数字、下划线&quot;_&quot;、短横&quot;-&quot;，只能以英文、数字开头</p>
   */
  ServiceGroupName?: string
  /**
   * <p>模型服务的描述</p>
   */
  ServiceDescription?: string
  /**
   * <p>付费模式,有 PREPAID （包年包月）和 POSTPAID_BY_HOUR（按量付费）</p>
   */
  ChargeType?: string
  /**
   * <p>预付费模式下所属的资源组id，同服务组下唯一</p>
   */
  ResourceGroupId?: string
  /**
   * <p>模型信息，需要挂载模型时填写</p>
   */
  ModelInfo?: ModelInfo
  /**
   * <p>镜像信息，配置服务运行所需的镜像地址等信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>环境变量，可选参数，用于配置容器中的环境变量</p>
   */
  Env?: Array<EnvVar>
  /**
   * <p>资源描述，指定包年包月模式下的cpu,mem,gpu等信息，后付费无需填写</p>
   */
  Resources?: ResourceInfo
  /**
   * <p>使用DescribeBillingSpecs接口返回的规格列表中的值，或者参考实例列表:<br>TI.S.MEDIUM.POST    2C4G<br>TI.S.LARGE.POST    4C8G<br>TI.S.2XLARGE16.POST    8C16G<br>TI.S.2XLARGE32.POST    8C32G<br>TI.S.4XLARGE32.POST    16C32G<br>TI.S.4XLARGE64.POST    16C64G<br>TI.S.6XLARGE48.POST    24C48G<br>TI.S.6XLARGE96.POST    24C96G<br>TI.S.8XLARGE64.POST    32C64G<br>TI.S.8XLARGE128.POST 32C128G<br>TI.GN7.LARGE20.POST    4C20G T4<em>1/4<br>TI.GN7.2XLARGE40.POST    10C40G T4</em>1/2<br>TI.GN7.2XLARGE32.POST    8C32G T4<em>1<br>TI.GN7.5XLARGE80.POST    20C80G T4</em>1<br>TI.GN7.8XLARGE128.POST    32C128G T4<em>1<br>TI.GN7.10XLARGE160.POST    40C160G T4</em>2<br>TI.GN7.20XLARGE320.POST    80C320G T4*4</p>
   */
  InstanceType?: string
  /**
   * <p>扩缩容类型 支持：自动 - &quot;AUTO&quot;, 手动 - &quot;MANUAL&quot;,默认为MANUAL</p>
   */
  ScaleMode?: string
  /**
   * <p>实例数量, 不同计费模式和调节模式下对应关系如下<br>PREPAID 和 POSTPAID_BY_HOUR:<br>手动调节模式下对应 实例数量<br>自动调节模式下对应 基于时间的默认策略的实例数量<br>HYBRID_PAID:<br>后付费实例手动调节模式下对应 实例数量<br>后付费实例自动调节模式下对应 时间策略的默认策略的实例数量</p>
   */
  Replicas?: number
  /**
   * <p>自动伸缩信息</p>
   */
  HorizontalPodAutoscaler?: HorizontalPodAutoscaler
  /**
   * <p>是否开启日志投递，开启后需填写配置投递到指定cls</p>
   */
  LogEnable?: boolean
  /**
   * <p>日志配置，需要投递服务日志到指定cls时填写</p>
   */
  LogConfig?: LogConfig
  /**
   * <p>是否开启接口鉴权，开启后自动生成token信息，访问需要token鉴权</p>
   */
  AuthorizationEnable?: boolean
  /**
   * <p>腾讯云标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>是否新增版本</p>
   */
  NewVersion?: boolean
  /**
   * <p>定时任务配置，使用定时策略时填写</p>
   */
  CronScaleJobs?: Array<CronScaleJob>
  /**
   * <p>自动伸缩策略配置 HPA : 通过HPA进行弹性伸缩 CRON 通过定时任务进行伸缩</p>
   */
  ScaleStrategy?: string
  /**
   * <p>计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数</p>
   */
  HybridBillingPrepaidReplicas?: number
  /**
   * <p>[AUTO_ML 自动学习，自动学习正式发布 AUTO_ML_FORMAL, DEFAULT 默认]</p>
   */
  CreateSource?: string
  /**
   * <p>是否开启模型的热更新。默认不开启</p>
   */
  ModelHotUpdateEnable?: boolean
  /**
   * <p>定时停止配置</p>
   */
  ScheduledAction?: ScheduledAction
  /**
   * <p>挂载配置，目前只支持CFS</p>
   */
  VolumeMount?: VolumeMount
  /**
   * <p>服务限速限流相关配置</p>
   */
  ServiceLimit?: ServiceLimit
  /**
   * <p>回调地址，用于回调创建服务状态信息，回调格式&amp;内容详情见：<a href="https://cloud.tencent.com/document/product/851/84292">TI-ONE 接口回调说明</a></p>
   */
  CallbackUrl?: string
  /**
   * <p>是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。</p>
   */
  ModelTurboEnable?: boolean
  /**
   * <p>服务分类</p>
   */
  ServiceCategory?: string
  /**
   * <p>服务的启动命令，如遇特殊字符导致配置失败，可使用CommandBase64参数</p>
   */
  Command?: string
  /**
   * <p>是否开启TIONE内网访问外部，此功能仅支持后付费机型与从TIONE平台购买的预付费机型；使用从CVM选择资源组时此配置不生效。</p>
   */
  ServiceEIP?: ServiceEIP
  /**
   * <p>服务的启动命令，以base64格式进行输入，与Command同时配置时，仅当前参数生效</p>
   */
  CommandBase64?: string
  /**
   * <p>服务端口，仅在非内置镜像时生效，默认8501。不支持输入8501-8510,6006,9092</p>
   */
  ServicePort?: number
  /**
   * <p>服务的部署类型 [标准部署，分布式多机部署，] 默认STANDARD</p><p>枚举值：</p><ul><li>STANDARD： 标准部署</li><li>DIST： 多机分布式部署</li><li>ROLE_SET： 多角色部署</li></ul>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>服务的优雅退出时限。单位为秒，默认值为30，最小为1</p>
   */
  TerminationGracePeriodSeconds?: number
  /**
   * <p>服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束</p>
   */
  PreStopCommand?: Array<string>
  /**
   * <p>是否启用 grpc 端口</p>
   */
  GrpcEnable?: boolean
  /**
   * <p>健康探针</p>
   */
  HealthProbe?: HealthProbe
  /**
   * <p>滚动更新策略</p>
   */
  RollingUpdate?: RollingUpdate
  /**
   * <p>sidecar配置</p>
   */
  Sidecar?: SidecarSpec
  /**
   * <p>数据盘批量挂载配置，当前仅支持CFS，仅针对“模型来源-腾讯云存储、模型来源-腾讯云容器镜像、模型来源-资源组、模型来源-数据源”。</p>
   */
  VolumeMounts?: Array<VolumeMount>
  /**
   * <p>调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用</p>
   */
  SchedulingStrategy?: string
  /**
   * <p>网关日志投递相关配置</p>
   */
  GatewayLogConfig?: LogConfig
  /**
   * <p>网关相关配置</p>
   */
  GatewayConfig?: GatewayConfig
  /**
   * <p>资源供应属性(潮汐/竞价等供应模式);空表示常规按量后付费</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * <p>推理模板 ID</p>
   */
  InferTemplateId?: string
  /**
   * <p>服务的优先级</p><p>取值范围：[0, 9]</p>
   */
  Priority?: number
}

/**
 * DescribeLogs请求参数结构体
 */
export interface DescribeLogsRequest {
  /**
   * <p>服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测<br>枚举值：</p><ul><li>TRAIN</li><li>NOTEBOOK</li><li>INFER</li><li>BATCH</li></ul>
   */
  Service: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>日志查询开始时间（RFC3339格式的时间字符串），默认值为当前时间的前一个小时</p>
   */
  StartTime?: string
  /**
   * <p>日志查询结束时间（RFC3339格式的时间字符串），默认值为当前时间</p>
   */
  EndTime?: string
  /**
   * <p>日志查询条数，默认值100，最大值1000</p>
   */
  Limit?: number
  /**
   * <p>服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：</p><ul><li>Service类型为TRAIN：<br>调用<a href="/document/product/851/75089">DescribeTrainingTask接口</a>查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceId</li><li>Service类型为NOTEBOOK：<br>调用<a href="/document/product/851/95662">DescribeNotebook接口</a>查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodName</li><li>Service类型为INFER：<br>调用<a href="/document/product/851/82285">DescribeModelServiceGroup接口</a>查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceId</li><li>Service类型为BATCH：<br>调用<a href="/document/product/851/80180">DescribeBatchTask接口</a>查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId</li></ul>
   */
  ServiceId?: string
  /**
   * <p>Pod的名称，即需要查询服务对应的Pod，和Service参数对应，不同Service的PodName获取方式不同，具体如下：</p><ul><li>Service类型为TRAIN：<br>调用<a href="/document/product/851/75088">DescribeTrainingTaskPods接口</a>查询训练任务pod列表，PodName为接口返回值中Response.PodNames</li><li>Service类型为NOTEBOOK：<br>调用<a href="/document/product/851/95662">DescribeNotebook接口</a>查询Notebook详情，PodName为接口返回值中Response.NotebookDetail.PodName</li><li>Service类型为INFER：<br>调用<a href="/document/product/851/82287">DescribeModelService接口</a>查询单个服务详情，PodName为接口返回值中Response.Service.ServiceInfo.PodInfos</li><li>Service类型为BATCH：<br>调用<a href="/document/product/851/80180">DescribeBatchTask接口</a>查询跑批任务详情，PodName为接口返回值中Response.BatchTaskDetail. PodList<br>注：支持结尾通配符*</li></ul>
   */
  PodName?: string
  /**
   * <p>排序方向（可选值为ASC, DESC ），默认为DESC</p>
   */
  Order?: string
  /**
   * <p>按哪个字段排序（可选值为Timestamp），默认值为Timestamp</p>
   */
  OrderField?: string
  /**
   * <p>日志查询上下文，查询下一页的时候需要回传这个字段，该字段来自本接口的返回</p>
   */
  Context?: string
  /**
   * <p>过滤条件<br>注意: </p><ol><li>Filter.Name：目前只支持Key（也就是按关键字过滤日志）</li><li>Filter.Values：表示过滤日志的关键字；Values为多个的时候表示同时满足</li><li>Filter. Negative和Filter. Fuzzy没有使用</li></ol>
   */
  Filters?: Array<Filter>
  /**
   * <p>使用OFFSET分页查询时，指定返回的数据偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>日志类别</p><p>枚举值：</p><ul><li>stdout： stdout</li><li>stderr： stderr</li></ul><p>默认值：&quot;&quot;</p>
   */
  LogStream?: string
}

/**
 * DescribeModelAccelerateVersions请求参数结构体
 */
export interface DescribeModelAccelerateVersionsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤条件
    Filter.Name: 枚举值: ModelJobName (任务名称)|TrainingModelVersionId (模型版本id)
    Filter.Values: 当长度为1时，支持模糊查询; 不为1时，精确查询
每次请求的Filters的上限为10，Filter.Values的上限为100
   */
  Filters?: Array<Filter>
  /**
   * 排序字段; 枚举值: CreateTime (创建时间) ；默认CreateTime
   */
  OrderField?: string
  /**
   * 排序方向; 枚举值: ASC | DESC；默认DESC
   */
  Order?: string
  /**
   * 分页查询起始位置，如：Limit为100，第一页Offset为0，第二页Offset为100...即每页左边为闭区间; 默认0
   */
  Offset?: number
  /**
   * 分页查询每页大小，最大20000; 默认10
   */
  Limit?: number
  /**
   * 模型ID
   */
  TrainingModelId?: string
}

/**
 * 镜像 CLS Column（统计分析结果列属性）
 */
export interface ClsColumn {
  /**
   * 列的名字
   */
  Name?: string
  /**
   * 列的属性
   */
  Type?: string
}

/**
 * 任务报告对比的模型列表项，按模型身份聚合模板任务的统计与模板清单
 */
export interface EvaluationComparisonModelSummary {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 该模型身份出现过的评测类别，去重
注意：此字段可能返回 null，表示取不到有效值。
   */
  Categories?: Array<string>
  /**
   * 按 MainTaskId 去重后的逻辑任务数
   */
  TaskCount?: number
  /**
   * latest execution 状态为 COMPLETED 的逻辑任务数
   */
  CompletedTaskCount?: number
  /**
   * 该模型身份下已完成执行记录的最近结束时间
   */
  LatestEvaluationTime?: string
  /**
   * 该模型身份关联过的评测模板，按评测类别加模板ID去重，名称取最近一次快照
注意：此字段可能返回 null，表示取不到有效值。
   */
  Templates?: Array<ComparisonTemplateBrief>
}

/**
 * DescribeUploadedDatasetMetricsFiles请求参数结构体
 */
export interface DescribeUploadedDatasetMetricsFilesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyBillingResourceGroupHotBackup返回参数结构体
 */
export interface ModifyBillingResourceGroupHotBackupResponse {
  /**
   * 资源组id
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartTrainingTask请求参数结构体
 */
export interface StartTrainingTaskRequest {
  /**
   * 训练任务ID
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeAggregatedMetricConfigs请求参数结构体
 */
export interface DescribeAggregatedMetricConfigsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribePerformanceEvaluationMetrics返回参数结构体
 */
export interface DescribePerformanceEvaluationMetricsResponse {
  /**
   * <p>模型压测结果</p>
   */
  ModelMetrics?: Array<PerformanceModelMetrics>
  /**
   * <p>模型压测结论</p>
   */
  ModelMetricConclusionConfigList?: Array<ModelMetricConclusionConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBillingResourceGroup返回参数结构体
 */
export interface CreateBillingResourceGroupResponse {
  /**
   * <p>资源组id;</p>
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopObjectiveEvaluation返回参数结构体
 */
export interface StopObjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 调试推理结果
 */
export interface AdjustmentInferenceResult {
  /**
   * 推理状态
   */
  Status?: string
  /**
   * 推理错误信息
   */
  Error?: string
  /**
   * 待评测模型的回答，JSON字符串列表
   */
  Responses?: Array<string>
}

/**
 * ModifySubevalTags返回参数结构体
 */
export interface ModifySubevalTagsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 聚合指标内容
 */
export interface AggregatedMetric {
  /**
   * 聚合指标名称
   */
  Name?: string
  /**
   * 聚合方式
   */
  Method?: string
  /**
   * 聚合指标所包含的评测指标
   */
  DetailedMetrics?: Array<DetailedMetric>
}

/**
 * 集群机房信息
 */
export interface ClusterRoomInfo {
  /**
   * <p>集群id</p>
   */
  ClusterId?: string
  /**
   * <p>机房id</p>
   */
  RoomId?: string
  /**
   * <p>队列id</p>
   */
  QueueId?: string
  /**
   * <p>供给说明</p>
   */
  Supplier?: string
}

/**
 * DeleteEvaluationJudgeTemplate请求参数结构体
 */
export interface DeleteEvaluationJudgeTemplateRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 打分模板ID
   */
  TemplateId?: string
}

/**
 * DescribeEvaluationTemplateList请求参数结构体
 */
export interface DescribeEvaluationTemplateListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>筛选条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>每次请求的量</p>
   */
  Limit?: number
}

/**
 * 描述在线服务
 */
export interface Service {
  /**
   * <p>服务组id</p>
   */
  ServiceGroupId?: string
  /**
   * <p>服务id</p>
   */
  ServiceId?: string
  /**
   * <p>服务组名</p>
   */
  ServiceGroupName?: string
  /**
   * <p>服务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceDescription?: string
  /**
   * <p>服务的详细信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceInfo?: ServiceInfo
  /**
   * <p>集群id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>命名空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace?: string
  /**
   * <p>付费类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * <p>包年包月服务的资源组id，按量计费的服务为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>包年包月服务对应的资源组名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>服务的标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>服务所在的 ingress 的 name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IngressName?: string
  /**
   * <p>创建者</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedBy?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>主账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uin?: string
  /**
   * <p>子账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUin?: string
  /**
   * <p>app_id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>服务的业务状态<br>CREATING 创建中<br>CREATE_FAILED 创建失败<br>CREATE_SUCCEED 创建成功<br>ARREARS_STOP 因欠费停止<br>WHITELIST_STOP 白名单额度不足<br>RELEASE_FAILED 资源释放失败<br>WHITELIST_RELEASE_FAILED 白名单资源释放失败<br>TIMEOUT_EXCEPTION 创建超时异常<br>BILLING 计费中<br>WHITELIST_USING 白名单试用中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessStatus?: string
  /**
   * <p>已废弃,以ServiceInfo中的对应为准</p>
   * @deprecated
   */
  ServiceLimit?: ServiceLimit
  /**
   * <p>已废弃,以ServiceInfo中的对应为准</p>
   * @deprecated
   */
  ScheduledAction?: ScheduledAction
  /**
   * <p>服务创建失败的原因，创建成功后该字段为默认值 CREATE_SUCCEED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateFailedReason?: string
  /**
   * <p>服务状态<br>CREATING 创建中<br>CREATE_FAILED 创建失败<br>TIMEOUT_EXCEPTION 创建超时异常<br>Normal 正常运行中<br>Stopped 已停止<br>Stopping 停止中<br>Abnormal 异常<br>Pending 启动中<br>Waiting 就绪中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>费用信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfo?: string
  /**
   * <p>模型权重</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Weight?: number
  /**
   * <p>服务的创建来源<br>AUTO_ML: 来自自动学习的一键发布<br>DEFAULT: 其他来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateSource?: string
  /**
   * <p>版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * <p>服务组下服务的最高版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestVersion?: string
  /**
   * <p>资源组类别 托管 NORMAL，纳管 SW</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupSWType?: string
  /**
   * <p>服务的归档状态  Waiting 等待归档中，Archived 已归档</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArchiveStatus?: string
  /**
   * <p>服务的部署类型 [STANDARD 标准部署，DIST 分布式多机部署] 默认STANDARD</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstancePerReplicas?: string
  /**
   * <p>用于监控查询的Source<br>枚举值，部分情况下与CreateSource不同，通过该字段兼容</p>
   */
  MonitorSource?: string
  /**
   * <p>服务创建者的子账号名称</p>
   */
  SubUinName?: string
  /**
   * <p>服务的调度策略</p>
   */
  SchedulingPolicy?: SchedulingPolicy
  /**
   * <p>外部的资源组信息，表示借调了哪些资源组的资源</p>
   */
  ExternalResourceGroups?: Array<ResourceGroupInfo>
  /**
   * <p>服务所属的项目 id,0表示默认空间</p>
   */
  ProjectId?: string
  /**
   * <p>变更服务的子账户</p>
   */
  Changer?: string
  /**
   * <p>变更服务的子账户名称</p>
   */
  ChangerName?: string
  /**
   * <p>资源供应属性(潮汐/竞价等供应模式);空表示常规按量后付费</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * StopObjectiveEvaluation请求参数结构体
 */
export interface StopObjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * ModifyServiceGroupWeights请求参数结构体
 */
export interface ModifyServiceGroupWeightsRequest {
  /**
   * 服务组id
   */
  ServiceGroupId: string
  /**
   * 权重设置
   */
  Weights: Array<WeightEntry>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * cvm维修任务信息
 */
export interface RepairTaskInfo {
  /**
   * <p>维修任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务类型ID<br>// - <code>101</code>：实例运行隐患<br>    // - <code>102</code>：实例运行异常<br>    // - <code>103</code>：实例硬盘异常<br>    // - <code>104</code>：实例网络连接异常<br>    // - <code>105</code>：实例运行预警<br>    // - <code>106</code>：实例硬盘预警<br>    // - <code>107</code>：实例维护升级</p>
   */
  TaskTypeId?: number
  /**
   * <p>任务类型中文名</p>
   */
  TaskTypeName?: string
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>任务详情</p>
   */
  TaskDetail?: string
  /**
   * <p>产品类型，支持取值：<br>    //<br>    // - <code>CVM</code>：云服务器<br>    // - <code>CDH</code>：专用宿主机<br>    // - <code>CPM2.0</code>：裸金属云服务器</p>
   */
  Product?: string
}

/**
 * ObjectiveMetric
 */
export interface ObjectiveMetric {
  /**
   * 数据集文件路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetFilepath?: string
  /**
   * 指标名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 指标值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
  /**
   * 客观评测集
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSuite?: string
  /**
   * 指标单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  Unit?: string
}

/**
 * 评测项
 */
export interface EvaluationSet {
  /**
   * 评测集ID
   */
  EvaluationSetId?: string
  /**
   * 评测模式
   */
  Mode?: string
  /**
   * 名称
   */
  Name?: string
  /**
   * 评测集
   */
  Dataset?: SimpleCFSConfig
  /**
   * 创建者
   */
  Creator?: UserBriefInfo
  /**
   * 负责人
   */
  AdministratorList?: Array<UserBriefInfo>
  /**
   * 备注
   */
  Description?: string
  /**
   * 评测集标签
   */
  KeywordList?: Array<string>
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 来源
   */
  Source?: string
  /**
   * 资源说明，示例：推荐 CPU 4核、内存 8G
   */
  ResourceRemark?: string
  /**
   * 类型
   */
  Category?: string
  /**
   * 用于记录性能评测的评测项中用户关注的指标
   */
  PerformanceEvaluationMetricNameList?: Array<MetricIntro>
  /**
   * 数据集就绪状态；CLS 日志数据回放评测项创建后，日志数据在后台异步拉取，本字段反映拉取进度 "PULLING": 数据集拉取中（尚未就绪） "READY":   数据集已就绪 "FAILED":  数据集拉取失败
   */
  DatasetStatus?: string
  /**
   * DatasetStatus 为 `FAILED` 时的失败原因
   */
  DatasetFailureReason?: string
}

/**
 * DescribeEvaluationDatasetMetrics返回参数结构体
 */
export interface DescribeEvaluationDatasetMetricsResponse {
  /**
   * 该数据集包含的指标配置
   */
  UserMetrics?: Array<EvaluationMetricConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillingResourceGroup返回参数结构体
 */
export interface DescribeBillingResourceGroupResponse {
  /**
   * <p>资源组节点总数； 注意接口是分页拉取的，total是指资源组节点总数，不是本次返回中InstanceSet数组的大小</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>资源组节点信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceSet?: Array<Instance>
  /**
   * <p>资源组纳管类型</p>
   */
  ResourceGroupSWType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPerformanceEvaluation请求参数结构体
 */
export interface ModifyPerformanceEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>压测配置</p>
   */
  PerformanceEvaluation?: PerformanceEvaluation
  /**
   * <p>接口修改内容</p>
   */
  ModificationField?: PerformanceEvaluation
}

/**
 * DatasetProgress
 */
export interface DatasetProgress {
  /**
   * 数据集配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetCFSConfig?: SimpleCFSConfig
  /**
   * 已标注数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScoredCount?: number
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
}

/**
 * CVM纳管前的预检查结果
 */
export interface PrecheckResult {
  /**
   * <p>CVM节点ID</p>
   */
  CVMInstanceId?: string
  /**
   * <p>是否能被纳管，为true时RejectedInfo为空，为false的时候需要展示RejectedInfo中的信息</p>
   */
  Valid?: boolean
  /**
   * <p>被拒绝纳管的原因</p>
   */
  RejectedInfo?: Array<RejectedInfo>
}

/**
 * DescribeAnnotatedTaskList请求参数结构体
 */
export interface DescribeAnnotatedTaskListRequest {
  /**
   * 偏移量，默认为0
   */
  Offset: number
  /**
   * 页面大小，默认为10
   */
  Limit: number
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤条件数组，支持数据集ID，标注场景、任务状态、数据集名称、人物名称的过滤，后面两个支持模糊查询
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
  /**
   * 排序方向：Asc Desc
   */
  Order?: string
  /**
   * 排序字段
   */
  OrderField?: string
}

/**
 * DescribeTrainingTaskPods请求参数结构体
 */
export interface DescribeTrainingTaskPodsRequest {
  /**
   * 训练任务ID
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyBillingResourceGroupScheduleStrategy返回参数结构体
 */
export interface ModifyBillingResourceGroupScheduleStrategyResponse {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePerformanceEvaluationReuseCandidates请求参数结构体
 */
export interface DescribePerformanceEvaluationReuseCandidatesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * Filter.Name: - Status - ConfigName 压测配置名称（PerformanceEvaluationConfig.Name） - ModelName 复用候选按 execution × model × config 维度匹配，且按逻辑任务聚合统计 TotalTaskCount
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
  /**
   * 分页偏移量
   */
  Offset?: number
  /**
   * 分页大小
   */
  Limit?: number
}

/**
 * 按量计费纳管失败的节点信息
 */
export interface FailedPostpaidSWInstance {
  /**
   * CVM节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CVMInstanceId?: string
  /**
   * 纳管失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedErrorMessage?: string
}

/**
 * DescribeJudgedDatumScoringDetail返回参数结构体
 */
export interface DescribeJudgedDatumScoringDetailResponse {
  /**
   * 模型输出与打分详情
   */
  Details?: Array<JudgedDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 开发机 worker 参数
 */
export interface WorkerConfig {
  /**
   * <p>开启</p>
   */
  Enable?: boolean
}

/**
 * DescribePresetImageList请求参数结构体
 */
export interface DescribePresetImageListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>业务过滤表达式</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页排序</p>
   */
  Offset?: number
  /**
   * <p>单页大小</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p>
   */
  OrderField?: Array<string>
  /**
   * <p>对应字段的排序方式</p>
   */
  Order?: Array<string>
}

/**
 * EvalModel
 */
export interface EvalModel {
  /**
   * <p>模型通过CFS路径指定</p>
   */
  ModelCFSConfig?: SimpleCFSConfig
  /**
   * <p>内置大模型</p>
   */
  PublicAlgo?: PublicAlgo
  /**
   * <p>推理超参</p>
   */
  InferParam?: string
  /**
   * <p>推理服务启动参数</p>
   */
  ModelServiceCommand?: string
  /**
   * <p>推理服务环境变量</p>
   */
  ModelServiceEnvs?: Array<EvaluationModelServiceEnv>
  /**
   * <p>评测脚本环境变量</p>
   */
  EvaluationFrameworkEnvs?: Array<EvaluationFrameworkEnv>
  /**
   * <p>评测 system prompt</p>
   */
  SystemPrompt?: string
  /**
   * <p>模型名称（如果有）</p>
   */
  Name?: string
  /**
   * <p>模型服务调用信息</p>
   */
  ModelServiceAPIInfo?: ModelServiceAPIInfo
  /**
   * <p>第三方API调用信息</p>
   */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo
  /**
   * <p>数据源</p>
   */
  PublicDataSource?: PublicDataSourceFS
  /**
   * <p>GooseFSx文件系统配置</p>
   */
  GooseFSx?: GooseFSx
  /**
   * <p>COS物料</p>
   */
  CosPathInfo?: CosPathInfo
  /**
   * <p>评测集中推理结果作为模型的输出</p>
   */
  InferredResultsAsModel?: InferredResultsAsModel
  /**
   * <p>指标复用的配置</p>
   */
  MetricsReuseSpecs?: Array<MetricsReuseSpec>
  /**
   * <p>推理服务的镜像</p>
   */
  ModelServiceImageInfo?: ImageInfo
  /**
   * <p>GooseFS配置</p>
   */
  GooseFSSource?: GooseFS
  /**
   * 本模型在本次评测中关联的基线标准 ID；填写时校验基线是否存在
   */
  BaselineIdList?: Array<string>
  /**
   * 供应商名称；MANAGED 模式可不传，由后端从配置覆盖
   */
  SupplierName?: string
  /**
   * GooseFSx 客户端集群 ID；PublicDataSource 底层为 GooseFSx 时填写，与训练保持一致
   */
  GooseFSxClientClusterId?: string
  /**
   * 模型版本；历史数据和非页面调用允许为空
   */
  Version?: string
  /**
   * 模型卡型；历史数据和非页面调用允许为空
   */
  GPUType?: string
  /**
   * 模型信息来源；空字符串兼容历史调用；MANAGED 仅支持效果评测和性能评测
   */
  ModelSource?: string
  /**
   * 配置管理中的模型 ID；MANAGED 时与 SupplierId 同时必填
   */
  EvaluationModelInfoId?: string
  /**
   * 配置管理中的供应商 ID；MANAGED 时与 EvaluationModelInfoId 同时必填 MANAGED 模式下，后端使用配置覆盖 Name、Version、GPUType、SupplierName 和 ThirdPartyAPIInfo
   */
  SupplierId?: string
}

/**
 * PushTrainingMetrics请求参数结构体
 */
export interface PushTrainingMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。</p>
   */
  TiProjectId?: string
  /**
   * 指标数据
   */
  Data?: Array<MetricData>
}

/**
 * DescribeBuildInImages请求参数结构体
 */
export interface DescribeBuildInImagesRequest {
  /**
   * 镜像过滤器
   */
  ImageFilters?: Array<ImageFIlter>
}

/**
 * 模型名为<ModelName>的模型，指标选哪些并发作为最终结果
 */
export interface ModelMetricConclusionConfig {
  /**
   * 模型名称
   */
  ModelName?: string
  /**
   * 该模型下的压测配置结论
   */
  ModelPerfConfigList?: Array<ModelPerfConfig>
}

/**
 * UpdateDataSource返回参数结构体
 */
export interface UpdateDataSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测指标的定义
 */
export interface EvaluationMetricConfig {
  /**
   * 指标名
   */
  Name?: string
  /**
   * 打分节点
   */
  Pipeline?: Array<PipelineItem>
}

/**
 * DescribeBillingResourceGroupRunningJobs请求参数结构体
 */
export interface DescribeBillingResourceGroupRunningJobsRequest {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件。ResourceInstanceId: 资源组节点ID，TaskType: 任务类型，TaskId: 任务 ID，TaskName: 任务名称，JobStatus: 任务状态</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>数据条数</p>
   */
  Limit?: number
  /**
   * <p>排序方向，ASC|DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
}

/**
 * ChatCompletion请求参数结构体
 */
export interface ChatCompletionRequest {
  /**
   * <p>对话的目标模型ID。<br>自行部署的开源大模型聊天：部署的模型服务组ID，形如ms-q7pfr29p。</p>
   */
  Model: string
  /**
   * <p>输入对话历史。旧的对话在前，数组中最后一项应该为这次的问题。</p>
   */
  Messages: Array<Message>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>仅当模型为自行部署的开源大模型时生效。采样随机值，默认值为0.7，取值范围[0,2]。较高的值(如0.8)将使输出更加随机，而较低的值(如0.2)将使输出更加确定。建议仅修改此参数或TopP，但不建议两者都修改。</p>
   */
  Temperature?: number
  /**
   * <p>仅当模型为自行部署的开源大模型时生效。核采样，默认值为1，取值范围[0,1]。指的是预先设置一个概率界限 p，然后将所有可能生成的token，根据概率大小从高到低排列，依次选取。当这些选取的token的累积概率大于或等于 p 值时停止，然后从已经选取的token中进行采样，生成下一个token。例如top_p为0.1时意味着模型只考虑累积概率为10%的token。建议仅修改此参数或Temperature，不建议两者都修改。</p>
   */
  TopP?: number
  /**
   * <p>仅当模型为自行部署的开源大模型时生效。默认 512，模型可生成内容的最长 token 数量，最大不能超过模型支持的上下文长度。</p>
   */
  MaxTokens?: number
}

/**
 * DescribeAccessRules请求参数结构体
 */
export interface DescribeAccessRulesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 评测CFS数据结构
 */
export interface SimpleCFSConfig {
  /**
   * <p>cfs的实例的ID</p>
   */
  Id: string
  /**
   * <p>存储的路径</p>
   */
  Path: string
  /**
   * <p>评测集类型</p>
   */
  Type?: string
  /**
   * <p>评测集名称</p>
   */
  Name?: string
  /**
   * <p>本评测集使用时的推理参数</p>
   */
  InferParam?: string
  /**
   * <p>裁判模型打分代码环境变量</p>
   */
  JudgingFrameworkEnvs?: Array<EvaluationFrameworkEnv>
  /**
   * <p>数据集-指标配置的ID（非内置评测集必传）</p>
   */
  DatasetMetricsId?: string
  /**
   * <p>本数据集已配置的指标的指标名：后端返回用</p>
   */
  MetricNames?: Array<string>
  /**
   * <p>COS物料</p>
   */
  CosPathInfo?: CosPathInfo
  /**
   * <p>评测集包含推理结果的模型名称</p>
   */
  InferredForModels?: Array<string>
  /**
   * <p>自定义评测任务配置</p>
   */
  CustomSpec?: EvaluationCustomSpec
  /**
   * <p>待评测的文件名，为空默认为评测目录下所有文件</p>
   */
  FileRelativePaths?: Array<string>
  /**
   * <p>GooseFS配置</p>
   */
  GooseFSSource?: GooseFS
  /**
   * GooseFSx 配置
   */
  GooseFSx?: GooseFSx
  /**
   * GooseFSx 客户端集群 ID
   */
  GooseFSxClientClusterId?: string
  /**
   * CLS 日志数据拉取配置 【后端校验】Type = `CLS_LOG` 时必填；拉取结果保存到本 Input 的 CosPathInfo
   */
  LogPullConfig?: LogPullConfig
  /**
   * CLS 日志数据拉取目标存储类型 【后端校验】Type = `CLS_LOG` 时必填
   */
  LogPullTargetStorageType?: string
}

/**
 * DescribeWorkspaces返回参数结构体
 */
export interface DescribeWorkspacesResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>工作空间列表</p>
   */
  Workspaces?: Array<Workspace>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBillingResourceGroupEnableModels返回参数结构体
 */
export interface ModifyBillingResourceGroupEnableModelsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 规格模版
 */
export interface SpecTemp {
  /**
   * 规格模版名称
   */
  Name: string
  /**
   * 默认取值1.0，范围0.0-10000.0，步长为0.1
   */
  Cpu: number
  /**
   * 单位G，默认取值1.00，范围0.25-1024000.00，步长为0.25
   */
  Memory: number
  /**
   * 规格模版id，新增可不传，修改必传
   */
  Id?: string
  /**
   * 卡型号
   */
  GpuType?: string
  /**
   * 默认取值0.0，范围0.0-1025，步长为0.1（取值在0-1之间时）和1（取值大于等于1时）
   */
  Gpu?: number
  /**
   * 规格模版是否资源充足
注意：此字段可能返回 null，表示取不到有效值。
   */
  Available?: boolean
}

/**
 * 太极服务的调用信息
 */
export interface TJCallInfo {
  /**
   * 调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  HttpAddr?: string
  /**
   * token
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: string
  /**
   * 调用示例
注意：此字段可能返回 null，表示取不到有效值。
   */
  CallExample?: string
}

/**
 * DescribeEvaluationBuiltInDatasets返回参数结构体
 */
export interface DescribeEvaluationBuiltInDatasetsResponse {
  /**
   * <p>内置的客观评测集</p>
   */
  ObjevalEntries?: Array<EvaluationDatasetCategoryEntry>
  /**
   * <p>内置性能评测集配置</p>
   */
  BuiltInEvaluationDatasetList?: Array<BuiltInEvaluationDataset>
  /**
   * <p>性能评测配置</p>
   */
  PerformanceEvaluationConfigList?: Array<PerformanceEvaluationConfig>
  /**
   * <p>性能评测指标组</p>
   */
  PerformanceEvaluationMetricGroupList?: Array<PerformanceEvaluationMetricGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatasetMetricsFilesCredential返回参数结构体
 */
export interface DescribeDatasetMetricsFilesCredentialResponse {
  /**
   * 临时COS目录
   */
  TempFolder?: string
  /**
   * 临时COS桶
   */
  TempBucket?: string
  /**
   * 临时COS凭证
   */
  TempCosCredential?: EvaluationCOSCredential
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillingSpecs请求参数结构体
 */
export interface DescribeBillingSpecsRequest {
  /**
   * <p>付费模式：POSTPAID_BY_HOUR按量计费、PREPAID包年包月</p>
   */
  ChargeType: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>枚举值：空、TRAIN、NOTEBOOK、INFERENCE或EMS</p>
   */
  TaskType?: string
  /**
   * <p>资源类型：[&quot;&quot;, &quot;CALC&quot;, &quot;CPU&quot;, &quot;GPU&quot;, &quot;GPU-SW&quot;]</p>
   */
  ResourceType?: string
}

/**
 * DescribePublicAlgoVersionList返回参数结构体
 */
export interface DescribePublicAlgoVersionListResponse {
  /**
   * 算法版本数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 公共算法版本列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoVersions?: Array<PublicAlgoVersion>
  /**
   * 聚合后的公共算法版本列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AggregatePublicAlgoVersions?: Array<AggregatePublicAlgoVersion>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AuthToken 限流信息
 */
export interface AuthTokenLimit {
  /**
   * 限频策略：PerMinute 每分钟限频；PerDay 每日限频
   */
  Strategy?: string
  /**
   * 上限值
   */
  Max?: number
}

/**
 * 评测任务的模型下数据集是否已评测的状态
 */
export interface EvaluationDatasetDetailedStatus {
  /**
   * 数据集名称
   */
  DatasetName?: string
  /**
   * 数据集索引，从1开始
   */
  DatasetIndex?: number
  /**
   * 评测状态，和ObjevalEvent保持一致
   */
  Status?: string
}

/**
 * DescribeEvaluationBuiltInDatasets请求参数结构体
 */
export interface DescribeEvaluationBuiltInDatasetsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeComparisonResults返回参数结构体
 */
export interface DescribeComparisonResultsResponse {
  /**
   * 客观评测对比结果
   */
  ObjevalCompResults?: Array<ObjevalCompResult>
  /**
   * 主观评测对比结果
   */
  SubevalCompResults?: Array<SubevalCompResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopPerformanceEvaluation请求参数结构体
 */
export interface StopPerformanceEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务id</p>
   */
  TaskId?: string
}

/**
 * 大模型生成Token统计
 */
export interface Usage {
  /**
   * 生成的token数目
   */
  CompletionTokens?: number
  /**
   * 输入的token数目
   */
  PromptTokens?: number
  /**
   * 总共token数目
   */
  TotalTokens?: number
}

/**
 * ReleaseBillingPostpaidSWInstances返回参数结构体
 */
export interface ReleaseBillingPostpaidSWInstancesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源配置
 */
export interface ResourceConfigInfo {
  /**
   * <p>角色，eg：PS、WORKER、DRIVER、EXECUTOR</p>
   */
  Role: string
  /**
   * <p>cpu核数，使用资源组时需配置。单位：1/1000，即1000=1核</p>
   */
  Cpu?: number
  /**
   * <p>内存，使用资源组时需配置。单位为MB</p>
   */
  Memory?: number
  /**
   * <p>gpu卡类型，使用资源组时需配置</p>
   */
  GpuType?: string
  /**
   * <p>gpu卡数，使用资源组时需配置。单位：1/100，即100=1卡</p>
   */
  Gpu?: number
  /**
   * <p>算力规格ID<br>计算规格 (for后付费)，可选值如下：<br>TI.S.LARGE.POST: 4C8G<br>TI.S.2XLARGE16.POST:  8C16G<br>TI.S.2XLARGE32.POST:  8C32G<br>TI.S.4XLARGE32.POST:  16C32G<br>TI.S.4XLARGE64.POST:  16C64G<br>TI.S.6XLARGE48.POST:  24C48G<br>TI.S.6XLARGE96.POST:  24C96G<br>TI.S.8XLARGE64.POST:  32C64G<br>TI.S.8XLARGE128.POST : 32C128G<br>TI.GN10.2XLARGE40.POST: 8C40G V100<em>1<br>TI.GN10.5XLARGE80.POST:  18C80G V100</em>2<br>TI.GN10.10XLARGE160.POST :  32C160G V100<em>4<br>TI.GN10.20XLARGE320.POST :  72C320G V100</em>8<br>TI.GN7.8XLARGE128.POST: 32C128G T4<em>1<br>TI.GN7.10XLARGE160.POST: 40C160G T4</em>2<br>TI.GN7.20XLARGE320.POST: 80C32</p>
   */
  InstanceType?: string
  /**
   * <p>计算节点数</p>
   */
  InstanceNum?: number
  /**
   * <p>算力规格名称<br>计算规格 (for后付费)，可选值如下：<br>4C8G<br>8C16G<br>8C32G<br>16C32G<br>6C64G<br>24C48G<br>24C96G<br>32C64G<br>32C128G<br>8C40G V100<em>1<br>8C80G V100</em>2<br>32C160G V100<em>4<br>72C320G V100</em>8<br>32C128G T4<em>1<br>40C160G T4</em>2<br>80C32</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>RDMA配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RDMAConfig?: RDMAConfig
}

/**
 * 计费项内容
 */
export interface Spec {
  /**
   * <p>计费项标签</p>
   */
  SpecId?: string
  /**
   * <p>计费项名称</p>
   */
  SpecName?: string
  /**
   * <p>计费项显示名称</p>
   */
  SpecAlias?: string
  /**
   * <p>是否售罄</p>
   */
  Available?: boolean
  /**
   * <p>当前资源售罄时，可用的区域有哪些</p>
   */
  AvailableRegion?: Array<string>
  /**
   * <p>当前计费项支持的特性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecFeatures?: Array<string>
  /**
   * <p>计费项类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecType?: string
  /**
   * <p>GPU类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuType?: string
  /**
   * <p>计费项pid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Pid?: string
  /**
   * <p>计费项CategoryId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoryId?: string
  /**
   * <p>CPU核数; 单位为1/1000核，比如100表示0.1核</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu?: number
  /**
   * <p>内存；单位为1MB</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory?: number
  /**
   * <p>总卡数；单位为1/100卡，比如100代表1卡</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gpu?: number
  /**
   * <p>显存；单位为1/100GB，比如100代表1GB</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuMemory?: number
  /**
   * <p>cvm类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CVMInstanceType?: string
  /**
   * <p>是否被配额限制</p>
   */
  QuotaAllowed?: boolean
  /**
   * <p>CVM机型实例族</p>
   */
  InstanceFamily?: string
  /**
   * <p>本地磁盘信息</p>
   */
  LocalDiskTypeList?: Array<LocalDiskType>
  /**
   * <p>规格对应的额度(非精确)</p>
   */
  Quota?: number
  /**
   * <p>支持的集群队列列表</p>
   */
  SupportedClusterList?: Array<ClusterRoomInfo>
  /**
   * <p>可供货的可用区列表</p>
   */
  AvailableZones?: Array<ZoneInfo>
  /**
   * <p>售罄原因</p>
   */
  SoldOutReason?: string
}

/**
 * 配置GooseFS参数
 */
export interface GooseFS {
  /**
   * <p>goosefs实例id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>GooseFS类型，包括GooseFS和GooseFSx</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>GooseFSx实例需要挂载的路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>GooseFS命名空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameSpace?: string
  /**
   * <p>客户端的挂载参数，逗号分隔的参数名</p>
   */
  MountOptions?: string
  /**
   * <p>GooseFS FUSE，支持用户自定义配置，输入格式为“空格”分隔的参数名</p>
   */
  FuseOptions?: string
}

/**
 * DescribeEvaluationJudgeTemplateContent请求参数结构体
 */
export interface DescribeEvaluationJudgeTemplateContentRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 打分模板ID
   */
  TemplateId?: string
  /**
   * 打分模板类型：BUILT_IN 内置 USER 用户创建
   */
  Type?: string
}

/**
 * ModifyModelServiceAuthorization请求参数结构体
 */
export interface ModifyModelServiceAuthorizationRequest {
  /**
   * 服务组Id
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 是否开启鉴权,true表示开启
   */
  AuthorizationEnable?: boolean
}

/**
 * DescribeMountLimits请求参数结构体
 */
export interface DescribeMountLimitsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 分页大小
   */
  Limit?: number
  /**
   * 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列
   */
  Order?: string
  /**
   * 排序的依据字段
   */
  OrderField?: string
}

/**
 * CreateEvaluationJudgeTemplate返回参数结构体
 */
export interface CreateEvaluationJudgeTemplateResponse {
  /**
   * 打分模板ID
   */
  TemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户简要信息
 */
export interface UserBriefInfo {
  /**
   * <p>子用户uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUin?: string
  /**
   * <p>子用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUinName?: string
}

/**
 * 对话结果
 */
export interface Choice {
  /**
   * 对话结果
   */
  Message?: Message
  /**
   * 结束理由: stop, length, content_filter, null
   */
  FinishReason?: string
  /**
   * 序号
   */
  Index?: number
}

/**
 * ModifyRole返回参数结构体
 */
export interface ModifyRoleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatasets请求参数结构体
 */
export interface DescribeDatasetsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>数据集id列表</p>
   */
  DatasetIds?: Array<string>
  /**
   * <p>数据集查询过滤条件，多个Filter之间的关系为逻辑与（AND）关系，过滤字段Filter.Name，类型为String<br>DatasetName，数据集名称<br>DatasetScope，数据集范围，SCOPE_DATASET_PRIVATE或SCOPE_DATASET_PUBLIC</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>标签过滤条件</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>排序值，支持Asc或Desc，默认Desc</p>
   */
  Order?: string
  /**
   * <p>排序字段，支持CreateTime或UpdateTime，默认CreateTime</p>
   */
  OrderField?: string
  /**
   * <p>偏移值</p>
   */
  Offset?: number
  /**
   * <p>返回数据个数，默认20，最大支持200</p>
   */
  Limit?: number
  /**
   * <p>是否检查CFS。若开启，则在CFS挂载好之前，不会返回数据集列表。</p>
   */
  CFSChecking?: boolean
  /**
   * <p>是否返回CFS详情。</p>
   */
  CFSDetail?: boolean
}

/**
 * DescribeBillingResourceGroupRunningJobs返回参数结构体
 */
export interface DescribeBillingResourceGroupRunningJobsResponse {
  /**
   * <p>资源组运行中的任务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupRunningJobInfos?: Array<ResourceGroupRunningJobInfo>
  /**
   * <p>资源组中调度的任务信息</p>
   */
  ResourceGroupJobInfos?: Array<ResourceGroupJobInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopModelAccelerateTask返回参数结构体
 */
export interface StopModelAccelerateTaskResponse {
  /**
   * <p>模型加速任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccTaskId?: string
  /**
   * <p>异步任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeModelServiceGroups返回参数结构体
 */
export interface DescribeModelServiceGroupsResponse {
  /**
   * <p>推理服务组数量。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>服务组信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGroups?: Array<ServiceGroup>
  /**
   * <p>当前uin和region下全量服务组数量</p>
   */
  GlobalTotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RDMA配置
 */
export interface RDMAConfig {
  /**
   * 是否开启RDMA
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
}

/**
 * DescribeBaselineComparisonData返回参数结构体
 */
export interface DescribeBaselineComparisonDataResponse {
  /**
   * 按评测类型分组返回，QUALITY 在前、EFFICIENCY 在后，组内共同评测集置顶
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSets?: Array<BaselineComparisonEvaluationSetOption>
  /**
   * 全部已选基线在上述评测集和指标上的原始值 雷达图、柱状图、基准模型差值和效果聚合指标由前端计算，后端不保存选择
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricPoints?: Array<ComparisonMetricPoint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型视图中的非敏感供应商摘要
 */
export interface EvaluationModelSupplierBrief {
  /**
   * 供应商 ID
   */
  SupplierId?: string
  /**
   * 供应商名称
   */
  Name?: string
  /**
   * 供应商服务地址
   */
  URL?: string
  /**
   * 调用对话补全的 Path
   */
  PathSuffix?: string
  /**
   * 供应商负责人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdministratorList?: Array<UserBriefInfo>
}

/**
 * 可用区信息
 */
export interface Placement {
  /**
   * <p>地域</p>
   */
  Zone?: string
  /**
   * <p>项目Id</p>
   */
  ProjectIdSet?: string
  /**
   * <p>主机Id</p>
   */
  HostIds?: Array<string>
  /**
   * <p>主机ip</p>
   */
  HostIp?: string
  /**
   * <p>项目Id</p>
   */
  ProjectId?: string
}

/**
 * CreatePerformanceEvaluation返回参数结构体
 */
export interface CreatePerformanceEvaluationResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 开发机调度策略
 */
export interface NotebookSchedulePolicy {
  /**
   * <p>优先级，取值 p0~p9，p0 最高。只在 EnableQueue=true 时生效；不传就用资源组的默认优先级</p>
   */
  PriorityClass?: string
  /**
   * <p>资源组资源不足时是否排队。true：进入排队中（Pending）等待调度；false：直接失败。只支持包年包月，默认 false</p>
   */
  EnableQueue?: boolean
}

/**
 * DescribeRoleUsers返回参数结构体
 */
export interface DescribeRoleUsersResponse {
  /**
   * <p>符合过滤条件的用户总数</p>
   */
  TotalCount?: number
  /**
   * <p>用户列表</p>
   */
  Users?: Array<UserRoleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEvaluationModelInfo请求参数结构体
 */
export interface ModifyEvaluationModelInfoRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 按供应商维度编辑时填写；与 ModelInfo 必须且只能填写一个
   */
  Supplier?: Supplier
  /**
   * 单独编辑模型时填写；与 Supplier 必须且只能填写一个
   */
  ModelInfo?: EvalModelInfo
}

/**
 * 定时扩缩任务
 */
export interface CronScaleJob {
  /**
   * Cron表达式，标识任务的执行时间，精确到分钟级
   */
  Schedule: string
  /**
   * 定时任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 目标实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetReplicas?: number
  /**
   * 目标min
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinReplicas?: number
  /**
   * 目标max
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxReplicas?: number
  /**
   * 例外时间，Cron表达式，在对应时间内不执行任务。最多支持3条。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExcludeDates?: Array<string>
}

/**
 * DeleteEvaluationSet请求参数结构体
 */
export interface DeleteEvaluationSetRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测项ID</p>
   */
  EvaluationSetId?: string
}

/**
 * CLS 日志数据拉取配置
 */
export interface LogPullConfig {
  /**
   * <p>拉取方式</p>
   */
  PullMode?: string
  /**
   * <p>跨账号拉取配置 【后端校验】 PullMode == <code>CROSS_ACCOUNT</code> 时必填</p>
   */
  CrossAccountConfig?: CrossAccountConfig
  /**
   * <p>日志时间范围起始，RFC3339 格式，如 <code>2026-04-01T10:00:00+08:00</code></p>
   */
  LogStartTime?: string
  /**
   * <p>日志时间范围结束，RFC3339 格式，如 <code>2026-04-01T11:00:00+08:00</code></p>
   */
  LogEndTime?: string
  /**
   * <p>筛选条件，JSON 格式的字符串，用于过滤需要拉取的日志</p>
   */
  FilterQuery?: string
  /**
   * <p>日志集 ID（CLS LogSet）</p>
   */
  LogSetId?: string
  /**
   * <p>日志主题 ID（CLS LogTopic）</p>
   */
  LogTopicId?: string
  /**
   * <p>拉取到的日志总条数</p>
   */
  LogTotalNumber?: string
  /**
   * <p>CLS 日志所在地域（如 &#39;ap-guangzhou&#39; 广州、&#39;ap-shanghai&#39; 上海）</p>
   */
  Region?: string
}

/**
 * DescribeModelService返回参数结构体
 */
export interface DescribeModelServiceResponse {
  /**
   * 服务信息
   */
  Service?: Service
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据集详情
 */
export interface DatasetInfo {
  /**
   * 数据集id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetId?: string
  /**
   * 数据集名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetName?: string
  /**
   * 数据集创建者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 数据集版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetVersion?: string
  /**
   * 数据集类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetType?: string
  /**
   * 数据集标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetTags?: Array<Tag>
  /**
   * 数据集对应标注任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetAnnotationTaskName?: string
  /**
   * 数据集对应标注任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetAnnotationTaskId?: string
  /**
   * 处理进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Process?: number
  /**
   * 数据集状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetStatus?: string
  /**
   * 错误详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * 数据集创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 数据集更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 外部任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExternalTaskType?: string
  /**
   * 数据集存储大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetSize?: string
  /**
   * 数据集数据数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileNum?: number
  /**
   * 数据集源cos 路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageDataPath?: CosPathInfo
  /**
   * 数据集输出cos路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageLabelPath?: CosPathInfo
  /**
   * 数据集标注状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationStatus?: string
  /**
   * 数据集类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationType?: string
  /**
   * 数据集标注格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationFormat?: string
  /**
   * 数据集范围
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetScope?: string
  /**
   * 数据集OCR子场景
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrScene?: string
  /**
   * 数据集字典修改状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationKeyStatus?: string
  /**
   * 内容类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentType?: string
  /**
   * 数据集建模类别。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetScene?: string
  /**
   * CFS配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  CFSConfig?: CFSConfig
  /**
   * 数据集标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  SceneTags?: Array<string>
  /**
   * 已标注数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumAnnotated?: number
  /**
   * 标注规范
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationSpecification?: string
  /**
   * 标注Schema是否配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationSchemaConfigured?: boolean
  /**
   * 创建者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorNickname?: string
  /**
   * cfs路径是否有修改
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsCfsUpdated?: boolean
}

/**
 * DescribeModelAccelerateTask返回参数结构体
 */
export interface DescribeModelAccelerateTaskResponse {
  /**
   * <p>模型加速任务详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccelerateTask?: ModelAccelerateTask
  /**
   * <p>模型加速时长，单位s</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccRuntimeInSecond?: number
  /**
   * <p>模型加速任务开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccStartTime?: string
  /**
   * <p>模型加速任务结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccEndTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 镜像 CLS TopicInfo（日志/指标主题）
 */
export interface ClsTopicInfo {
  /**
   * 日志集 ID
   */
  LogsetId?: string
  /**
   * 主题 ID
   */
  TopicId?: string
  /**
   * 主题名称
   */
  TopicName?: string
  /**
   * 主题分区个数
   */
  PartitionCount?: number
  /**
   * 主题是否开启索引
   */
  Index?: boolean
  /**
   * 非空则表示创建该日志主题的服务方 Uin
   */
  AssumerUin?: number
  /**
   * 云产品标识
   */
  AssumerName?: string
  /**
   * 创建时间，格式 yyyy-MM-dd HH:mm:ss
   */
  CreateTime?: string
  /**
   * 主题是否开启采集
   */
  Status?: boolean
  /**
   * 主题绑定的标签信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<ClsTag>
  /**
   * 非空则表示创建该日志主题的服务方使用的角色
   */
  RoleName?: string
  /**
   * 该主题是否开启自动分裂
   */
  AutoSplit?: boolean
  /**
   * 开启自动分裂时允许的最大分区数
   */
  MaxSplitPartitions?: number
  /**
   * 主题的存储类型，hot/cold
   */
  StorageType?: string
  /**
   * 生命周期，单位天
   */
  Period?: number
  /**
   * 云产品二级标识
   */
  SubAssumerName?: string
  /**
   * 主题描述
   */
  Describes?: string
  /**
   * 日志沉降标准存储生命周期，0 为未开启
   */
  HotPeriod?: number
  /**
   * kms-cls 服务秘钥 id
   */
  KeyId?: string
  /**
   * 主题类型，0:日志主题，1:指标主题
   */
  BizType?: number
  /**
   * 免鉴权开关
   */
  IsWebTracking?: boolean
  /**
   * 日志主题扩展信息
   */
  Extends?: ClsTopicExtendInfo
  /**
   * 异步迁移任务 ID
   */
  TopicAsyncTaskID?: string
  /**
   * 异步迁移状态
   */
  MigrationStatus?: number
  /**
   * 异步迁移完成后预计生效日期
   */
  EffectiveDate?: string
  /**
   * 是否开启记录公网来源 ip 和服务端接收时间
   */
  IsSourceFrom?: boolean
  /**
   * 当前计费模式
   */
  BillingMode?: number
  /**
   * 异步任务成功后的新计费模式
   */
  NewBillingMode?: number
}

/**
 * DeleteEvaluationCustomSpec请求参数结构体
 */
export interface DeleteEvaluationCustomSpecRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务配置ID
   */
  SpecId?: string
}

/**
 * DeleteEvaluationTemplate返回参数结构体
 */
export interface DeleteEvaluationTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 子账号信息
 */
export interface SubAccountInfo {
  /**
   * 腾讯云主账号UIN
   */
  Uin?: string
  /**
   * 腾讯云子账号UIN
   */
  SubUin?: string
  /**
   * 子账号名称
   */
  SubUinName?: string
  /**
   * 子账号在Linux下的UID
   */
  LinuxUid?: number
  /**
   * 子账号在Linux下的GID
   */
  LinuxGid?: number
  /**
   * 子账号在Linux下的用户名
   */
  LinuxUserName?: string
  /**
   * 是否开启 root 登录
   */
  EnableRootLogin?: boolean
  /**
   * 更新时间
   */
  UpdateTime?: string
}

/**
 * DescribeAvailableSWInstances返回参数结构体
 */
export interface DescribeAvailableSWInstancesResponse {
  /**
   * CVM实例与TI配置项信息
   */
  Instances?: Array<CVMInstanceWithSpec>
  /**
   * 下一页分页的Marker
   */
  Marker?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自动评测复用候选
 */
export interface ObjectiveEvaluationReuseCandidate {
  /**
   * 逻辑任务 ID
   */
  MainTaskId?: string
  /**
   * 执行记录 ID（execution id）
   */
  TaskId?: string
  /**
   * 逻辑任务名称
   */
  TaskName?: string
  /**
   * 命中的模型名
   */
  ModelName?: string
  /**
   * 命中的数据集名
   */
  DatasetName?: string
  /**
   * execution 状态
   */
  Status?: string
  /**
   * execution 创建时间，RFC3339
   */
  CreateTime?: string
  /**
   * execution 完成时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * execution 序号
   */
  ExecutionSeq?: number
  /**
   * 是否为当前逻辑任务的最新 execution
   */
  IsLatest?: boolean
  /**
   * 该 execution 在该模型和数据集下可复用的指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  Attachments?: Array<EvaluationEventAttachment>
}

/**
 * ModifyUserGrant请求参数结构体
 */
export interface ModifyUserGrantRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>用户列表</p>
   */
  SubUins?: Array<string>
  /**
   * <p>角色列表</p>
   */
  RoleIds?: Array<string>
  /**
   * <p>授权类型</p>
   */
  Grant?: string
}

/**
 * 主观评测对比数据
 */
export interface SubevalCompResult {
  /**
   * 当前是哪个指标对应的数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricName?: string
  /**
   * 主观评测对比表格数据点
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubevalCompMetrics?: Array<SubevalCompMetric>
}

/**
 * CreateEvaluationSet返回参数结构体
 */
export interface CreateEvaluationSetResponse {
  /**
   * <p>评测项ID</p>
   */
  EvaluationSetId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRole请求参数结构体
 */
export interface DescribeRoleRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
  /**
   * <p>资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>偏移值</p>
   */
  Offset?: number
  /**
   * <p>分页数量</p>
   */
  Limit?: number
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
}

/**
 * DeleteModelServiceAuthToken请求参数结构体
 */
export interface DeleteModelServiceAuthTokenRequest {
  /**
   * <p>服务组 id</p>
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>token 值</p>
   */
  AuthTokenValue?: string
}

/**
 * CVM节点数据盘
 */
export interface DataDisk {
  /**
   * 云硬盘容量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskSize?: number
  /**
   * 云硬盘类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskType?: string
  /**
   * 云硬盘ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskId?: string
  /**
   * 是否在CVM实例删除时一并删掉
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteWithInstance?: boolean
  /**
   * 磁盘快照ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotId?: string
  /**
   * 是否加密
注意：此字段可能返回 null，表示取不到有效值。
   */
  Encrypt?: boolean
  /**
   * 加密key的ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  KmsKeyId?: string
  /**
   * 云硬盘性能，单位：MB/s
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThroughputPerformance?: number
  /**
   * 所属的独享集群ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CdcId?: string
  /**
   * 突发性能
注意：此字段可能返回 null，表示取不到有效值。
   */
  BurstPerformance?: boolean
}

/**
 * ModifyNotebook返回参数结构体
 */
export interface ModifyNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型来源
 */
export interface ModelSource {
  /**
   * 来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source: string
  /**
   * 来源任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobName: string
  /**
   * 来源任务版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobVersion: string
  /**
   * 来源任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId: string
  /**
   * 模型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelName: string
  /**
   * 算法框架
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlgorithmFramework: string
  /**
   * 训练偏好
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingPreference: string
  /**
   * 推理环境来源，SYSTEM/CUSTOM
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReasoningEnvironmentSource: string
  /**
   * 推理环境
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReasoningEnvironment: string
  /**
   * 推理环境id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReasoningEnvironmentId: string
  /**
   * 自定义推理环境
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReasoningImageInfo: ImageInfo
}

/**
 * 内网调用信息
 */
export interface IntranetCallInfo {
  /**
   * 私有连接通道信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  IngressPrivateLinkInfo?: IngressPrivateLinkInfo
  /**
   * 共享弹性网卡信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceEIPInfo?: Array<ServiceEIPInfo>
  /**
   * 默认内网调用信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultInnerCallInfos?: Array<DefaultInnerCallInfo>
  /**
   * 私有连接信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivateLinkInfos?: Array<PrivateLinkInfo>
  /**
   * 基于新网关的私有连接信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivateLinkInfosV2?: Array<PrivateLinkInfo>
}

/**
 * 评测用于创建在线服务的环境变量
 */
export interface EvaluationModelServiceEnv {
  /**
   * 环境变量名
   */
  Name?: string
  /**
   * 环境变量值
   */
  Value?: string
}

/**
 * DeleteSubjectiveEvaluation请求参数结构体
 */
export interface DeleteSubjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * DescribeWorkspace请求参数结构体
 */
export interface DescribeWorkspaceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>是否包含运行中的任务</p>
   */
  WithRunningTasks?: boolean
  /**
   * <p>是否包含有管理权限的人员信息</p>
   */
  WithMembers?: boolean
}

/**
 * CreateExport请求参数结构体
 */
export interface CreateExportRequest {
  /**
   * 服务类型，TRAIN为任务式建模, NOTEBOOK为Notebook, INFER为在线服务, BATCH为批量预测枚举值：- TRAIN- NOTEBOOK- INFER- BATCH
   */
  Service: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 服务ID，和Service参数对应，不同Service的服务ID获取方式不同，具体如下：- Service类型为TRAIN：  调用[DescribeTrainingTask接口](/document/product/851/75089)查询训练任务详情，ServiceId为接口返回值中Response.TrainingTaskDetail.LatestInstanceId- Service类型为NOTEBOOK：  调用[DescribeNotebook接口](/document/product/851/95662)查询Notebook详情，ServiceId为接口返回值中Response.NotebookDetail.PodName- Service类型为INFER：  调用[DescribeModelServiceGroup接口](/document/product/851/82285)查询服务组详情，ServiceId为接口返回值中Response.ServiceGroup.Services.ServiceId- Service类型为BATCH：  调用[DescribeBatchTask接口](/document/product/851/80180)查询跑批任务详情，ServiceId为接口返回值中Response.BatchTaskDetail.LatestInstanceId
   */
  ServiceId?: string
  /**
   * 日志查询开始时间（RFC3339格式的时间字符串），默认值为当前时间的前一个小时
   */
  StartTime?: string
  /**
   * 日志查询结束时间（RFC3339格式的时间字符串），开始时间和结束时间必须同时填或同时不填，默认值为当前时间
   */
  EndTime?: string
  /**
   * 日志导出数据格式。json，csv，默认为csv
   */
  Format?: string
  /**
   * Pod的名称，即需要查询服务对应的Pod，和Service参数对应，不同Service的PodName获取方式不同，具体如下：- Service类型为TRAIN：  调用[DescribeTrainingTaskPods接口](/document/product/851/75088)查询训练任务pod列表，PodName为接口返回值中Response.PodNames- Service类型为NOTEBOOK：  调用[DescribeNotebook接口](/document/product/851/95662)查询Notebook详情，PodName为接口返回值中Response.NotebookDetail.PodName- Service类型为INFER：  调用[DescribeModelService接口](/document/product/851/82287)查询单个服务详情，PodName为接口返回值中Response.Service.ServiceInfo.PodInfos- Service类型为BATCH：  调用[DescribeBatchTask接口](/document/product/851/80180)查询跑批任务详情，PodName为接口返回值中Response.BatchTaskDetail. PodList注：支持结尾通配符*
   */
  PodName?: string
  /**
   * 描述任务的类型
   */
  JobCategory?: string
  /**
   * 实例的类型
   */
  InstanceType?: string
  /**
   * 查实例Id
   */
  InstanceId?: string
  /**
   * 日志类型： PLATFORM_INIT, PLATFORM_SANITY_CHECK, USER
   */
  Type?: string
}

/**
 * CreateMountLimit请求参数结构体
 */
export interface CreateMountLimitRequest {
  /**
   * 数据源类型英文名
   */
  Type: string
  /**
   * 存储实例ID
   */
  StorageId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 限制开关是否开启，只有开启时才有限制，默认关闭
   */
  LimitMount?: boolean
}

/**
 * 评测文件
 */
export interface EvaluationFile {
  /**
   * 评测文件名
   */
  Name?: string
}

/**
 * DescribeDatasetMetricsFilesCredential请求参数结构体
 */
export interface DescribeDatasetMetricsFilesCredentialRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 资源组关联的工作空间信息
 */
export interface ResourceGroupAttachedWorkspace {
  /**
   * <p>工作空间ID</p>
   */
  TiProjectId?: string
  /**
   * <p>工作空间名</p>
   */
  TiProjectName?: string
  /**
   * <p>资源组在当前工作空间下占用资源的任务列表</p>
   */
  RunningJobs?: Array<JobBrief>
}

/**
 * 任务占用的资源信息
 */
export interface TaskResourceInfo {
  /**
   * <p>单节点 CPU 资源，单位：1/1000 核</p>
   */
  CpuNum?: number
  /**
   * <p>单节点内存资源，单位：1 MB</p>
   */
  Memory?: number
  /**
   * <p>单节点 GPU 数量，单位：1/100 卡</p>
   */
  GpuNum?: number
  /**
   * <p>节点 GPU 类型</p>
   */
  GpuType?: string
  /**
   * <p>节点数量</p>
   */
  InstanceCount?: number
  /**
   * <p>是否开启 RDMA</p>
   */
  EnableRDMA?: boolean
}

/**
 * 模型性能评测指标组
 */
export interface PerformanceEvaluationMetricGroup {
  /**
   * 指标组名称，例如 `TTFT（首Token耗时）`
   */
  Name?: string
  /**
   * 指标简介，包含指标名、介绍和指标单位
   */
  MetricIntros?: Array<MetricIntro>
}

/**
 * sidecar容器配置
 */
export interface SidecarSpec {
  /**
   * 镜像配置
   */
  ImageInfo?: ImageInfo
}

/**
 * 描述资源信息
 */
export interface ResourceInfo {
  /**
   * <p>处理器资源, 单位为1/1000核</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu: number
  /**
   * <p>内存资源, 单位为1M</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory: number
  /**
   * <p>Gpu卡个数资源, 单位为0.01单位的GpuType.<br>Gpu=100表示使用了“一张”gpu卡, 但此处的“一张”卡有可能是虚拟化后的1/4卡, 也有可能是整张卡. 取决于实例的机型<br>例1 实例的机型带有1张虚拟gpu卡, 每张虚拟gpu卡对应1/4张实际T4卡, 则此时 GpuType=T4, Gpu=100, RealGpu=25.<br>例2 实例的机型带有4张gpu整卡, 每张卡对应1张实际T4卡, 则 此时 GpuType=T4, Gpu=400, RealGpu=400.</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gpu?: number
  /**
   * <p>Gpu卡型号 T4或者V100。仅展示当前 GPU 卡型号，若存在多类型同时使用，则参考 RealGpuDetailSet 的值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuType?: string
  /**
   * <p>创建或更新时无需填写，仅展示需要关注<br>后付费非整卡实例对应的实际的Gpu卡资源, 表示gpu资源对应实际的gpu卡个数.<br>RealGpu=100表示实际使用了一张gpu卡, 对应实际的实例机型, 有可能代表带有1/4卡的实例4个, 或者带有1/2卡的实例2个, 或者带有1卡的实力1个.</p>
   */
  RealGpu?: number
  /**
   * <p>创建或更新时无需填写，仅展示需要关注。详细的GPU使用信息。</p>
   */
  RealGpuDetailSet?: Array<GpuDetail>
  /**
   * <p>是否开启rdma</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableRDMA?: boolean
  /**
   * <p>rdma number</p>
   */
  RdmaNumber?: number
  /**
   * <p>root disk size(GB)</p>
   */
  RootDisk?: number
  /**
   * <p>data disk size(GB)</p>
   */
  DataDisk?: number
  /**
   * <p>rdma</p><p>取值范围：[0, 99]</p>
   */
  Rdma?: number
}

/**
 * DescribeEvaluationJudgeTemplateList返回参数结构体
 */
export interface DescribeEvaluationJudgeTemplateListResponse {
  /**
   * 内置打分模板信息
   */
  BuiltInTemplates?: Array<JudgeTemplateInfo>
  /**
   * 用户打分模板信息
   */
  UserTemplates?: Array<JudgeTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeScoringDetail请求参数结构体
 */
export interface DescribeScoringDetailRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 过滤
   */
  Filters?: Array<EvalFilter>
  /**
   * 不包含筛选条件的绝对序号——这是总体的第几条: 从1开始
   */
  Index?: number
  /**
   * 基于Index和Filters的上一条、下一条
   */
  Direction?: string
}

/**
 * 镜像 CLS HistogramInfo
 */
export interface ClsHistogramInfo {
  /**
   * 统计周期内的日志条数
   */
  Count?: number
  /**
   * 按 period 取整后的 unix timestamp，单位毫秒
   */
  BTime?: number
}

/**
 * 逻辑任务下的一次执行记录摘要
 */
export interface ExecutionRecord {
  /**
   * 执行记录 ID（execution id）；切换详情及调用具体能力时使用
   */
  TaskId?: string
  /**
   * 逻辑任务内的执行序号，从 1 开始
   */
  ExecutionSeq?: number
  /**
   * 本次执行创建/启动时间，RFC3339
   */
  CreateTime?: string
  /**
   * 本次执行进入终态的时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * 本次执行状态，枚举值与同类型列表项 Status 一致
   */
  Status?: string
  /**
   * 是否为该逻辑任务下最新 execution（冗余展示字段）
   */
  IsLatest?: boolean
}

/**
 * cam详细信息
 */
export interface CamTag {
  /**
   * tag键值
   */
  Key: string
  /**
   * tag值
   */
  Value: string
}

/**
 * DeleteRole返回参数结构体
 */
export interface DeleteRoleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTrainingTaskSchedulingPolicy返回参数结构体
 */
export interface ModifyTrainingTaskSchedulingPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型性能评测多并发模式配置
 */
export interface ConcurrencyTestConfig {
  /**
   * 测试方式，取值为 `BY_DURATION`（按时间）或 `BY_REQUEST_COUNT`（按请求数量），默认 `BY_DURATION`
   */
  TestMethod?: string
  /**
   * 并发数
   */
  Concurrency?: Array<number | bigint>
  /**
   * 上下文上限长度
   */
  ContextLength?: number
  /**
   * 输入长度（Token 数）
   */
  InputTokenNumber?: number
  /**
   * 输出长度（Token 数）
   */
  OutputTokenNumber?: number
  /**
   * 评测持续时间（秒），TestMethod 为 `BY_DURATION` 时生效
   */
  DurationInSeconds?: number
  /**
   * 请求数（与并发数对应），TestMethod 为 `BY_REQUEST_COUNT` 时生效
   */
  RequestNumber?: Array<number | bigint>
  /**
   * 预热配置
   */
  WarmupConfig?: WarmupConfig
  /**
   * 终止条件
   */
  StoppingCondition?: EvaluationStoppingCondition
  /**
   * 发送策略，`WAITING` 表示等待 worker 收到响应，`CONTINUOUS` 表示不等待持续发送
   */
  SendingStrategy?: string
}

/**
 * 用户+角色信息
 */
export interface UserRoleInfo {
  /**
   * <p>子账号</p>
   */
  SubUin?: string
  /**
   * <p>名称</p>
   */
  NickName?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>角色列表</p>
   */
  Roles?: Array<RoleInfo>
}

/**
 * StopTrainingTask返回参数结构体
 */
export interface StopTrainingTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 可用区基础信息
 */
export interface ZoneInfo {
  /**
   * <p>可用区名</p>
   */
  Zone?: string
  /**
   * <p>可用区ID</p>
   */
  ZoneId?: number
}

/**
 * 模型描述信息
 */
export interface ModelInfo {
  /**
   * <p>模型版本id, DescribeTrainingModelVersion查询模型接口时的id<br>自动学习类型的模型填写自动学习的任务id</p>
   */
  ModelVersionId: string
  /**
   * <p>模型id</p>
   */
  ModelId?: string
  /**
   * <p>模型名</p>
   */
  ModelName?: string
  /**
   * <p>模型版本</p>
   */
  ModelVersion?: string
  /**
   * <p>模型来源</p>
   */
  ModelSource?: string
  /**
   * <p>cos路径信息</p>
   */
  CosPathInfo?: CosPathInfo
  /**
   * <p>GooseFSx的配置，ModelSource为GooseFSx时有效</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GooseFSx?: GooseFSx
  /**
   * <p>模型对应的算法框架，预留</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlgorithmFramework?: string
  /**
   * <p>默认为 NORMAL, 已加速模型: ACCELERATE, 自动学习模型 AUTO_ML</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelType?: string
  /**
   * <p>模型格式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelFormat?: string
  /**
   * <p>是否为私有化大模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPrivateModel?: boolean
  /**
   * <p>模型的类别 多模态MultiModal, 文本大模型 LLM</p>
   */
  ModelCategory?: string
  /**
   * <p>数据源的配置</p>
   */
  PublicDataSource?: PublicDataSourceFS
}

/**
 * 外部挂载信息
 */
export interface VolumeMount {
  /**
   * <p>cfs的配置信息</p>
   */
  CFSConfig?: CFSConfig
  /**
   * <p>挂载源类型，CFS、COS、PUBLIC_DATA_SOURCE，默认为CFS</p>
   */
  VolumeSourceType?: string
  /**
   * <p>自定义容器内挂载路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MountPath?: string
  /**
   * <p>挂载数据源时的配置信息</p>
   */
  PublicDataSource?: PublicDataSourceFS
}

/**
 * 评测列表顶部的逻辑任务统计；统计单位是逻辑任务的 latest execution，不受列表筛选和分页影响
 */
export interface EvaluationTaskStatistics {
  /**
   * 权限范围内的逻辑任务总数
   */
  TotalTaskCount?: number
  /**
   * latest execution 状态为 COMPLETED 的逻辑任务数
   */
  CompletedTaskCount?: number
  /**
   * latest execution 状态为 EVALUATING 的逻辑任务数
   */
  EvaluatingTaskCount?: number
  /**
   * latest execution 由评测模板创建的逻辑任务数
   */
  TemplateTaskCount?: number
}

/**
 * DeleteExport请求参数结构体
 */
export interface DeleteExportRequest {
  /**
   * 日志下载任务的ID
   */
  ExportId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeEvaluationSummaries返回参数结构体
 */
export interface DescribeEvaluationSummariesResponse {
  /**
   * 评测结果
   */
  EvaluationSummaries?: Array<EvaluationSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 服务的限流限速等配置
 */
export interface ServiceLimit {
  /**
   * 是否开启实例层面限流限速，true or false。true 则 InstanceRpsLimit 必填， false 则 InstanceRpsLimit 不生效
   */
  EnableInstanceRpsLimit?: boolean
  /**
   * 每个服务实例的 request per second 限速, 0 为不限流
   */
  InstanceRpsLimit?: number
  /**
   * 是否开启单实例最大并发数限制，true or false。true 则 InstanceReqLimit 必填， false 则 InstanceReqLimit 不生效
   */
  EnableInstanceReqLimit?: boolean
  /**
   * 每个服务实例的最大并发
   */
  InstanceReqLimit?: number
}

/**
 * ModifyObjevalTags请求参数结构体
 */
export interface ModifyObjevalTagsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 评测ID
   */
  TaskId?: string
  /**
   * 标签
   */
  Tags?: Array<Tag>
}

/**
 * DescribeModelServiceGroup返回参数结构体
 */
export interface DescribeModelServiceGroupResponse {
  /**
   * 服务组信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceGroup?: ServiceGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEvaluationJudgeTemplate请求参数结构体
 */
export interface CreateEvaluationJudgeTemplateRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 模板名称
   */
  Name?: string
  /**
   * 模板内容
   */
  Content?: string
  /**
   * 模板类型，包含前处理、后处理与打分三种类型
   */
  NodeType?: string
}

/**
 * DeleteMountLimit请求参数结构体
 */
export interface DeleteMountLimitRequest {
  /**
   * <p>TI工作空间ID</p><p>仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。</p>
   */
  TiProjectId?: string
  /**
   * 数据源类型英文名
   */
  Type?: string
  /**
   * 存储实例ID
   */
  StorageId?: string
}

/**
 * 系统盘配置
 */
export interface SystemDiskConfig {
  /**
   * <p>系统盘类型：1-云硬盘，0-临时存储</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemDiskType?: number
  /**
   * <p>云硬盘信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CBSDisk?: CBSDisk
}

/**
 * CreateEvaluationSet请求参数结构体
 */
export interface CreateEvaluationSetRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测项</p>
   */
  EvaluationSet?: EvaluationSet
}

/**
 * CreateBillingResourceInstance请求参数结构体
 */
export interface CreateBillingResourceInstanceRequest {
  /**
   * 资源组节点id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeCrossAccountLogsets请求参数结构体
 */
export interface DescribeCrossAccountLogsetsRequest {
  /**
   * 跨账号 CLS 拉取公共配置
   */
  Config?: UserLogConfig
  /**
   * 过滤条件，支持 logsetName/logsetId/tagKey 等
   */
  Filters?: Array<ClsFilter>
  /**
   * 分页的偏移量，默认值为 0
   */
  Offset?: number
  /**
   * 分页单页的限制数目，默认值为 20，最大值 100
   */
  Limit?: number
}

/**
 * UpdateSubAccountLinuxUserInfo返回参数结构体
 */
export interface UpdateSubAccountLinuxUserInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteBaseline返回参数结构体
 */
export interface DeleteBaselineResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPerformanceEvaluationConclusionConfig请求参数结构体
 */
export interface ModifyPerformanceEvaluationConclusionConfigRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>性能评测模型整体结论</p>
   */
  ModelMetricConclusionConfigList?: Array<ModelMetricConclusionConfig>
}

/**
 * DescribeModelAccelerateTask请求参数结构体
 */
export interface DescribeModelAccelerateTaskRequest {
  /**
   * <p>模型加速任务ID</p>
   */
  ModelAccTaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribePerformanceEvaluationMetrics请求参数结构体
 */
export interface DescribePerformanceEvaluationMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * 为 true 时跳过时序数据，响应不返回 TimeSeriesMetrics
   */
  SkipTimeSeriesMetrics?: boolean
  /**
   * 为 true 时结合各配置的 ObservedMetrics 过滤，只返回被观察的指标； 某配置 ObservedMetrics 为空时该配置不过滤（返回全量）
   */
  FilterObservedMetrics?: boolean
}

/**
 * DeleteUploadedDatasetMetricsFile返回参数结构体
 */
export interface DeleteUploadedDatasetMetricsFileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUploadedAggregatedMetricsFile返回参数结构体
 */
export interface DeleteUploadedAggregatedMetricsFileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据源挂载配置
 */
export interface MountConfigureInfo {
  /**
   * <p>数据源的相对路径，支持&lt;@subaccount&gt;这样的占位符</p>
   */
  WorkDir?: string
}

/**
 * DeleteDataset返回参数结构体
 */
export interface DeleteDatasetResponse {
  /**
   * <p>删除的datasetId</p>
   */
  DatasetId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEvaluationSet请求参数结构体
 */
export interface ModifyEvaluationSetRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测项</p>
   */
  EvaluationSet?: EvaluationSet
}

/**
 * ModifyEvaluationTemplate请求参数结构体
 */
export interface ModifyEvaluationTemplateRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测模板</p>
   */
  EvaluationTemplate?: EvaluationTemplate
}

/**
 * 执行命令探针检查行为
 */
export interface ExecAction {
  /**
   * 执行命令列表
   */
  Command?: Array<string>
}

/**
 * DescribeObjectiveEvaluationOutputs请求参数结构体
 */
export interface DescribeObjectiveEvaluationOutputsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * EnableTrainingTaskClsConfig请求参数结构体
 */
export interface EnableTrainingTaskClsConfigRequest {
  /**
   * 训练任务ID
   */
  TaskId: string
  /**
   * 是否开启CLS日志投递
   */
  LogEnable: boolean
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 日志配置
   */
  LogConfig?: LogConfig
}

/**
 * 计费项询价结果
 */
export interface SpecPrice {
  /**
   * 计费项名称
   */
  SpecName?: string
  /**
   * 原价，单位：分。最大值42亿，超过则返回0
   */
  TotalCost?: number
  /**
   * 优惠后的价格，单位：分
   */
  RealTotalCost?: number
  /**
   * 计费项数量
   */
  SpecCount?: number
}

/**
 * 模型性能评测预热数据集
 */
export interface WarmupDataset {
  /**
   * 预热数据来源，`INPUT` 使用 Dataset 字段，`EVALUATION_SET` 使用 EvaluationSet 字段，`RANDOM` 使用随机数据
   */
  Source?: string
  /**
   * 预热数据集输入，Source 为 `INPUT` 时填写
   */
  Dataset?: SimpleCFSConfig
  /**
   * 预热使用的评测项，Source 为 `EVALUATION_SET` 时填写
   */
  EvaluationSet?: EvaluationSet
}

/**
 * 指标和权重
 */
export interface JudgedMetricAndWeight {
  /**
   * 模型在该数据集下的一个评测指标
   */
  Metric?: JudgedMetric
  /**
   * 该指标的权重
   */
  Weight?: number
}

/**
 * PublicAlgo
 */
export interface PublicAlgo {
  /**
   * Llama3 系列模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * llama_3_8b_chat-v1
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoVersionId?: string
  /**
   * v1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * llama_3_8b_chat
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicAlgoGroupId?: string
}

/**
 * ModifyBillingResourceGroupScheduleStrategy请求参数结构体
 */
export interface ModifyBillingResourceGroupScheduleStrategyRequest {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 数据源信息
 */
export interface DataSourceInfo {
  /**
   * <p>数据源ID</p>
   */
  Id?: string
  /**
   * <p>数据源名称</p>
   */
  Name?: string
  /**
   * <p>创建者uin</p>
   */
  Creator?: string
  /**
   * <p>创建者名称</p>
   */
  CreatorName?: string
  /**
   * <p>数据源类型英文名</p>
   */
  Type?: string
  /**
   * <p>数据源权限，取值有RW RO</p>
   */
  Permission?: string
  /**
   * <p>数据源所属存储实例ID</p>
   */
  StorageId?: string
  /**
   * <p>数据源所属存储实例名称</p>
   */
  StorageName?: string
  /**
   * <p>数据源挂载配置</p>
   */
  MountConfigure?: MountConfigureInfo
  /**
   * <p>创建时间, 格式为yyyy-mm-ddThh:mm:ssZ</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间, 格式为yyyy-mm-ddThh:mm:ssZ</p>
   */
  UpdateTime?: string
  /**
   * <p>限制开关是否开启，只有开启时才有限制</p>
   */
  LimitMount?: boolean
  /**
   * <p>标签配置</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>额外配置,对应存储实例的额外配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraConf?: StorageExtraConf
  /**
   * <p>挂载数据源时默认填充的容器内路径</p>
   */
  ContainerPath?: string
}

/**
 * DescribeBillingResourceGroup请求参数结构体
 */
export interface DescribeBillingResourceGroupRequest {
  /**
   * <p>资源组id, 取值为创建资源组接口(CreateBillingResourceGroup)响应中的ResourceGroupId</p>
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件<br>注意: </p><ol><li>Filter.Name 只支持以下枚举值:<br> InstanceId (资源组节点id)<br> InstanceStatus (资源组节点状态)</li><li>Filter.Values: 长度为1且Filter.Fuzzy=true时，支持模糊查询; 不为1时，精确查询</li><li>Filter.Negative: 是否取反，默认为false</li><li>Filter.Fuzzy: 是否模糊查询，默认为false</li><li>每次请求的Filters的上限为10，Filter.Values的上限为100</li></ol>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页查询起始位置，如：Limit为10，第一页Offset为0，第二页Offset为10...即每页左边为闭区间; 默认0</p>
   */
  Offset?: number
  /**
   * <p>分页查询每页大小，默认20</p>
   */
  Limit?: number
  /**
   * <p>排序方向; 枚举值: ASC | DESC；默认DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段; 枚举值: CreateTime (创建时间) ｜ ExpireTime (到期时间)；默认CreateTime</p>
   */
  OrderField?: string
}

/**
 * ChatCompletion返回参数结构体
 */
export interface ChatCompletionResponse {
  /**
   * <p>对话的模型服务组ID</p>
   */
  Model?: string
  /**
   * <p>本次问答的答案。</p>
   */
  Choices?: Array<Choice>
  /**
   * <p>会话Id。</p>
   */
  Id?: string
  /**
   * <p>token统计</p>
   */
  Usage?: Usage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 镜像 CLS LogItems
 */
export interface ClsLogItems {
  /**
   * 分析结果返回的 KV 数据对
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ClsLogItem>
}

/**
 * 表格数据集表头信息
 */
export interface SchemaInfo {
  /**
   * 长度30字符内
   */
  Name: string
  /**
   * 数据类型
   */
  Type: string
}

/**
 * 单条终止条件（key-value 结构）
 */
export interface StoppingConditionItem {
  /**
   * 指标名，达到对应 Value 阈值后停止，常见取值： "MaxTTFT":              最大 TTFT（秒） "MaxTPOT":              最大 TPOT（秒） "MaxE2E":               最大 E2E（秒）
   */
  Key?: string
  /**
   * 该指标对应的阈值
   */
  Value?: number
}

/**
 * 模型输入信息
 */
export interface ModelInputInfo {
  /**
   * input数据类型
FIXED：固定
RANGE：浮动
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInputType: string
  /**
   * input数据尺寸
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInputDimension: Array<string>
}

/**
 * DescribeCrossAccountLogs请求参数结构体
 */
export interface DescribeCrossAccountLogsRequest {
  /**
   * 跨账号 CLS 拉取公共配置
   */
  Config?: UserLogConfig
  /**
   * 要检索分析的日志的起始时间，Unix 时间戳（毫秒）
   */
  From?: number
  /**
   * 要检索分析的日志的结束时间，Unix 时间戳（毫秒）
   */
  To?: number
  /**
   * 检索分析语句，最大长度 12KB
   */
  QueryString?: string
  /**
   * 检索语法规则，0:Lucene，1:CQL（默认 1）
   */
  QuerySyntax?: number
  /**
   * 单个日志主题 ID（与 Topics 二选一）
   */
  TopicId?: string
  /**
   * 多日志主题列表（与 TopicId 二选一），最大 50 个
   */
  Topics?: Array<ClsMultiTopicSearchInformation>
  /**
   * 原始日志按时间排序返回，asc/desc，默认 desc
   */
  Sort?: string
  /**
   * 单次查询返回的原始日志条数，默认 100，最大 1000
   */
  Limit?: number
  /**
   * 查询原始日志的偏移量，默认 0
   */
  Offset?: number
  /**
   * 透传上次接口返回的 Context 值
   */
  Context?: string
  /**
   * 统计分析采样率，默认 1（不采样）
   */
  SamplingRate?: number
  /**
   * true 使用新的检索结果返回方式（AnalysisRecords/Columns）
   */
  UseNewAnalysis?: boolean
  /**
   * 是否高亮符合检索条件的关键词
   */
  HighLight?: boolean
}

/**
 * 大模型评测输出配置
 */
export interface EvaluationOutput {
  /**
   * <p>输出配置的类型，例如<br>&quot;&quot;: CFS<br>&quot;PUBLIC_DATA_SOURCE&quot;: 数据源<br>&quot;GOOSEFSX&quot;: GooseFSx<br>&quot;COS&quot;: COS</p>
   */
  Type?: string
  /**
   * <p>相关输出底层配置的ID</p>
   */
  Id?: string
  /**
   * <p>相关输出底层配置的路径</p>
   */
  Path?: string
  /**
   * <p>当Type填COS时，填写本字段</p>
   */
  CosPathInfo?: CosPathInfo
  /**
   * <p>GooseFS配置</p>
   */
  GooseFSSource?: GooseFS
  /**
   * GooseFSx 配置
   */
  GooseFSx?: GooseFSx
  /**
   * GooseFSx 客户端集群 ID，输出到公有数据源且底层为 GooseFSx 时填写
   */
  GooseFSxClientClusterId?: string
}

/**
 * DescribeEvaluationSummaries请求参数结构体
 */
export interface DescribeEvaluationSummariesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 训练ID
   */
  TrainTaskId?: string
  /**
   * 训练实例ID
   */
  TrainInstanceId?: string
}

/**
 * ModifySubevalTags请求参数结构体
 */
export interface ModifySubevalTagsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 评测ID
   */
  TaskId?: string
  /**
   * 标签
   */
  Tags?: Array<Tag>
}

/**
 * DescribeModelServiceGroup请求参数结构体
 */
export interface DescribeModelServiceGroupRequest {
  /**
   * 服务组ID
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 服务分类
   * @deprecated
   */
  ServiceCategory?: string
}

/**
 * DescribeScoringDetail返回参数结构体
 */
export interface DescribeScoringDetailResponse {
  /**
   * TaskId
   */
  TaskId?: string
  /**
   * 用户请求时的过滤器
注意：此字段可能返回 null，表示取不到有效值。
   */
  Filters?: Array<EvalFilter>
  /**
   *  此刻各数据集的打分情况
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetProgress?: Array<DatasetProgress>
  /**
   * 返回的是第几条
   */
  Index?: number
  /**
   * prompt、response和打分
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScoreInfo?: ScoreInfo
  /**
   * Tip 提示
   */
  Tip?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Tag过滤参数
 */
export interface TagFilter {
  /**
   * <p>标签键</p>
   */
  TagKey?: string
  /**
   * <p>多个标签值</p>
   */
  TagValues?: Array<string>
}

/**
 * DescribeLatestComparisonEvaluations请求参数结构体
 */
export interface DescribeLatestComparisonEvaluationsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeLLMAPIConnectivity请求参数结构体
 */
export interface DescribeLLMAPIConnectivityRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测第三方url及鉴权信息</p>
   */
  ThirdPartyAPIInfo?: ThirdPartyAPIInfo
  /**
   * <p>评测时所需推理参数</p>
   */
  InferParam?: string
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * 配置管理模式的供应商 ID；与 ModelInfoId 同时填写，后端读取保存的鉴权信息
   */
  SupplierId?: string
  /**
   * 配置管理模式的模型 ID；与 SupplierId 同时填写
   */
  ModelInfoId?: string
}

/**
 * 镜像 CLS SearchLogTopics（多日志主题检索信息）
 */
export interface ClsSearchLogTopics {
  /**
   * 多日志主题检索对应的错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Errors?: Array<ClsSearchLogErrors>
  /**
   * 多日志主题检索各日志主题信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<ClsSearchLogInfos>
}

/**
 * DescribeObjectiveEvaluation返回参数结构体
 */
export interface DescribeObjectiveEvaluationResponse {
  /**
   * <p>模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<EvalModel>
  /**
   * <p>评测集</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Datasets?: Array<SimpleCFSConfig>
  /**
   * <p>评测名称</p>
   */
  Name?: string
  /**
   * <p>状态</p>
   */
  Status?: string
  /**
   * <p>日志查询参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogParams?: Array<LogParam>
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>计费</p>
   */
  ChargeType?: string
  /**
   * <p>资源</p>
   */
  ResourceGroupId?: string
  /**
   * <p>预付费资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources?: ResourceInfo
  /**
   * <p>资源类型</p>
   */
  InstanceType?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>Uin</p>
   */
  Uin?: string
  /**
   * <p>SubUin</p>
   */
  SubUin?: string
  /**
   * <p>SubUinName</p>
   */
  SubUinName?: string
  /**
   * <p>Region</p>
   */
  Region?: string
  /**
   * <p>纳管类型信息</p>
   */
  ResourceGroupSWType?: string
  /**
   * <p>创建时间，RFC3339</p>
   */
  CreateTime?: string
  /**
   * <p>后付费资源信息</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>TRAIN</p>
   */
  CreateSource?: string
  /**
   * <p>评测任务创建时的版本，决定评测任务可展示的内容</p>
   */
  Functionality?: string
  /**
   * <p>模型-评测集详细状态，同ObjevalEvent</p>
   */
  DetailedStatuses?: Array<EvaluationModelDetailedStatus>
  /**
   * <p>评测模式</p>
   */
  Mode?: string
  /**
   * <p>评测脚本资源</p>
   */
  JobResource?: EvaluationResource
  /**
   * <p>评测模板</p>
   */
  EvaluationTemplate?: EvaluationTemplate
  /**
   * 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致
   */
  MainTaskId?: string
  /**
   * 当前 execution 序号
   */
  ExecutionSeq?: number
  /**
   * 当前 execution 进入终态的时间，RFC3339
   */
  EndTime?: string
  /**
   * 当前 execution 是否为最新
   */
  IsLatest?: boolean
  /**
   * 同逻辑任务下全部 execution，按 ExecutionSeq 降序（最新在前），供详情页切换
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionRecords?: Array<ExecutionRecord>
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNotebook请求参数结构体
 */
export interface DescribeNotebookRequest {
  /**
   * notebook id
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeWorkspaceQuotas请求参数结构体
 */
export interface DescribeWorkspaceQuotasRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyBillingResourceGroupQuota返回参数结构体
 */
export interface ModifyBillingResourceGroupQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteTrainingModelVersion请求参数结构体
 */
export interface DeleteTrainingModelVersionRequest {
  /**
   * 模型版本ID
   */
  TrainingModelVersionId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 是否同步清理cos
   */
  EnableDeleteCos?: boolean
}

/**
 * ModifyBillingResourceGroupSpaceEditEnabled请求参数结构体
 */
export interface ModifyBillingResourceGroupSpaceEditEnabledRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeBillingSpecsPrice返回参数结构体
 */
export interface DescribeBillingSpecsPriceResponse {
  /**
   * 计费项价格，支持批量返回
   */
  SpecsPrice?: Array<SpecPrice>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEvaluationTemplate请求参数结构体
 */
export interface CreateEvaluationTemplateRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>评测模板</p>
   */
  EvaluationTemplate?: EvaluationTemplate
}

/**
 * DescribeTrainingModelVersion返回参数结构体
 */
export interface DescribeTrainingModelVersionResponse {
  /**
   * <p>模型版本</p>
   */
  TrainingModelVersion?: TrainingModelVersionDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateObjectiveEvaluation返回参数结构体
 */
export interface CreateObjectiveEvaluationResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNotebookTags返回参数结构体
 */
export interface ModifyNotebookTagsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Notebook SSH配置私有连接详细信息
 */
export interface VpcSSHInfo {
  /**
   * vpc id
   */
  VpcId?: string
  /**
   * 子网Id
   */
  SubnetId?: string
  /**
   * 用户自定义映射域名
   */
  MappingDomain?: string
  /**
   * 终端节点VIP
   */
  PrivateLinkVip?: string
  /**
   * SSH端口
   */
  Port?: number
  /**
   * ssh访问命令
   */
  LoginCommand?: string
}

/**
 * StartTrainingTask返回参数结构体
 */
export interface StartTrainingTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLLMAPIConnectivity返回参数结构体
 */
export interface DescribeLLMAPIConnectivityResponse {
  /**
   * <p>访问状态</p>
   */
  Status?: string
  /**
   * <p>针对Status进一步说明</p>
   */
  Message?: string
  /**
   * <p>提示内容，前端进一步提示</p>
   */
  Hint?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多并发模式，在模型下，选指标的哪个并发作为最终结果
 */
export interface MetricConcurrencyConfig {
  /**
   * 指标名
   */
  Name?: string
  /**
   * 选定的并发数
   */
  Concurrency?: number
}

/**
 * 评测基线标准
 */
export interface Baseline {
  /**
   * 基线标准ID，编辑时需要填写
   */
  BaselineId?: string
  /**
   * 类别/来源：SUPPLIER(供应商)、OTHERS(其他)
   */
  Source?: string
  /**
   * 基线标准名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头
   */
  Name?: string
  /**
   * 类型：CAPABILITY(功能)、EFFICIENCY(性能)、QUALITY(效果)
   */
  Category?: string
  /**
   * 创建者信息
   */
  Creator?: UserBriefInfo
  /**
   * 负责人列表
   */
  AdministratorList?: Array<UserBriefInfo>
  /**
   * 备注，最大长度512
   */
  Description?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 模型名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头
   */
  ModelName?: string
  /**
   * 供应商名称，当Source为SUPPLIER时不为空，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头
   */
  SupplierName?: string
  /**
   * 评测任务ID
   */
  TaskId?: string
  /**
   * 评测集基线指标的列表
   */
  EvaluationSetBaselineList?: Array<EvaluationSetBaseline>
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 模型版本；历史数据允许为空
   */
  Version?: string
  /**
   * 模型卡型；历史数据允许为空
   */
  GPUType?: string
  /**
   * 配置管理中的模型 ID；与 SupplierId 同时非空表示 MANAGED，手工录入或历史数据允许为空
   */
  EvaluationModelInfoId?: string
  /**
   * 配置管理中的供应商 ID；与 EvaluationModelInfoId 同时非空表示 MANAGED MANAGED 时后端使用配置覆盖 SupplierName、ModelName、Version 和 GPUType
   */
  SupplierId?: string
}

/**
 * 访问规则
 */
export interface AccessRule {
  /**
   * <p>模块</p>
   */
  Module?: string
  /**
   * <p>功能权限点</p>
   */
  ActionType?: Array<string>
  /**
   * <p>数据权限点</p>
   */
  DataActionType?: Array<string>
  /**
   * <p>功能权限点名称</p>
   */
  ActionTypeName?: Array<string>
}

/**
 * StopModelAccelerateTask请求参数结构体
 */
export interface StopModelAccelerateTaskRequest {
  /**
   * <p>模型加速任务ID</p>
   */
  ModelAccTaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * StopNotebook返回参数结构体
 */
export interface StopNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationComparisonContext返回参数结构体
 */
export interface DescribeEvaluationComparisonContextResponse {
  /**
   * 各模型身份关联的评测模板清单
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelTemplates?: Array<ComparisonModelTemplates>
  /**
   * 按模型身份、评测类别和评测模板划分的对比分组
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskGroups?: Array<ComparisonTaskGroup>
  /**
   * 评测项选项，只针对各分组的 CurrentTask 计算 按评测类别分组返回，QUALITY 在前、EFFICIENCY 在后，组内共同评测项置顶
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationSets?: Array<ComparisonEvaluationSetOption>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluationDraft返回参数结构体
 */
export interface DescribeObjectiveEvaluationDraftResponse {
  /**
   * 评测名称
   */
  Name?: string
  /**
   * 草稿内容
   */
  Content?: string
  /**
   * 该任务的Tag
   */
  Tags?: Array<Tag>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillingResourceGroups请求参数结构体
 */
export interface DescribeBillingResourceGroupsRequest {
  /**
   * <p>TI工作空间ID</p><p>仅用于“工作空间”白名单功能。如需使用，请联系TI管理员开通白名单。</p>
   */
  TiProjectId?: string
  /**
   * Filter.Name: 枚举值: ResourceGroupId (资源组id列表)                    ResourceGroupName (资源组名称列表)                    AvailableNodeCount（资源组中可用节点数量） Filter.Values: 长度为1且Filter.Fuzzy=true时，支持模糊查询; 不为1时，精确查询每次请求的Filters的上限为5，Filter.Values的上限为100
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤
   */
  TagFilters?: Array<TagFilter>
  /**
   * 偏移量，默认为0；分页查询起始位置，如：Limit为100，第一页Offset为0，第二页OffSet为100....即每页左边为闭区间
   */
  Offset?: number
  /**
   * 分页查询每页大小，默认20
   */
  Limit?: number
  /**
   * 支持模糊查找资源组id和资源组名
   */
  SearchWord?: string
  /**
   * 是否不展示节点列表; 
true: 不展示，false 展示；
默认为false
   */
  DontShowInstanceSet?: boolean
}

/**
 * DeleteNotebook请求参数结构体
 */
export interface DeleteNotebookRequest {
  /**
   * notebook id
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 单个评测项下的对比指标结果
 */
export interface ComparisonEvaluationSetResult {
  /**
   * 该组指标所属的评测项
   */
  EvaluationSet?: ComparisonEvaluationSetKey
  /**
   * 该评测项下的指标取值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metrics?: Array<ComparisonMetricResult>
}

/**
 * 过滤器
 */
export interface Filter {
  /**
   * <p>过滤字段名称</p>
   */
  Name?: string
  /**
   * <p>过滤字段取值</p>
   */
  Values?: Array<string>
  /**
   * <p>是否开启反向查询</p>
   */
  Negative?: boolean
  /**
   * <p>是否开启模糊匹配</p>
   */
  Fuzzy?: boolean
}

/**
 * DescribeTrainingModelVersions请求参数结构体
 */
export interface DescribeTrainingModelVersionsRequest {
  /**
   * <p>模型ID</p>
   */
  TrainingModelId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件<br>Filter.Name: 枚举值:<br>    TrainingModelVersionId (模型版本ID)<br>    ModelVersionType (模型版本类型) 其值支持: NORMAL(通用) ACCELERATE (加速)<br>    ModelFormat（模型格式）其值Filter.Values支持：<br>TORCH_SCRIPT/PYTORCH/DETECTRON2/SAVED_MODEL/FROZEN_GRAPH/PMML<br>    AlgorithmFramework (算法框架) 其值Filter.Values支持：TENSORFLOW/PYTORCH/DETECTRON2<br>Filter.Values: 当长度为1时，支持模糊查询; 不为1时，精确查询<br>每次请求的Filters的上限为10，Filter.Values的上限为100</p>
   */
  Filters?: Array<Filter>
}

/**
 * DescribeEvaluationJudgeAdjustmentScore请求参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentScoreRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 调试评测指标配置
   */
  UserMetrics?: EvaluationMetricConfig
  /**
   * 调试打分数据+推理结果组合的列表
   */
  ScoringInputs?: Array<ScoringInput>
  /**
   * 数据集详情
   */
  Dataset?: SimpleCFSConfig
}

/**
 * CreateDataset返回参数结构体
 */
export interface CreateDatasetResponse {
  /**
   * <p>数据集ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 跨租户弹性网卡下Pod调用信息
 */
export interface CrossTenantENIInfo {
  /**
   * Pod IP
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrimaryIP?: string
  /**
   * Pod Port
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port?: string
}

/**
 * 工作空间绑定的资源组信息
 */
export interface ResourceGroupInWorkspace {
  /**
   * <p>资源组ID</p>
   */
  ResourceGroupId?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>是否有运行中的任务/服务占用</p>
   */
  Occupied?: boolean
}

/**
 * DescribeDataSources请求参数结构体
 */
export interface DescribeDataSourcesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 分页大小
   */
  Limit?: number
  /**
   * 排序的依据字段
   */
  OrderField?: string
  /**
   * 输出列表的排列顺序。取值范围：ASC：升序排列 DESC：降序排列
   */
  Order?: string
}

/**
 * 评测集中推理结果作为模型输出的评测集集合
 */
export interface InferredResultsAsModel {
  /**
   * 包含推理结果的评测集名称
   */
  RelatedDatasetNames?: Array<string>
}

/**
 * ModifySubjectiveEvaluationName请求参数结构体
 */
export interface ModifySubjectiveEvaluationNameRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 任务名称
   */
  Name?: string
}

/**
 * DescribeTrainingTasks请求参数结构体
 */
export interface DescribeTrainingTasksRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤器，eg：[{ "Name": "Id", "Values": ["train-23091792777383936"] }]

取值范围：
Name（名称）：task1
Id（task ID）：train-23091792777383936
Status（状态）：SUBMITTING/PENDING/STARTING / RUNNING / STOPPING / STOPPED / FAILED / SUCCEED / SUBMIT_FAILED
ResourceGroupId（资源组 Id）：trsg-kvvfrwl7
Creator（创建者 uin）：100014761913
ChargeType（计费类型）：PREPAID（预付费）/ POSTPAID_BY_HOUR（后付费）
CHARGE_STATUS（计费状态）：NOT_BILLING（未开始计费）/ BILLING（计费中）/ ARREARS_STOP（欠费停止）
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤器，eg：[{ "TagKey": "TagKeyA", "TagValue": ["TagValueA"] }]
   */
  TagFilters?: Array<TagFilter>
  /**
   * 偏移量，默认为0
   */
  Offset?: number
  /**
   * 返回数量，默认为10，最大为50
   */
  Limit?: number
  /**
   * 输出列表的排列顺序。取值范围：ASC（升序排列）/ DESC（降序排列），默认为DESC
   */
  Order?: string
  /**
   * 排序的依据字段， 取值范围 "CreateTime" 、"UpdateTime"、"StartTime"，默认为UpdateTime
   */
  OrderField?: string
}

/**
 * DescribeBaselineComparisonOverview请求参数结构体
 */
export interface DescribeBaselineComparisonOverviewRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * Filter.Name 仅支持 ModelName
   */
  Filters?: Array<Filter>
}

/**
 * 客观评测对比数据
 */
export interface ObjevalCompResult {
  /**
   * 当前是哪个指标对应的数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricName?: string
  /**
   * 客观评测对比表格数据点
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjevalCompMetrics?: Array<ObjevalCompMetric>
}

/**
 * DeleteObjectiveEvaluation请求参数结构体
 */
export interface DeleteObjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * 代码仓库配置
 */
export interface CodeRepoConfig {
  /**
   * 代码仓库Id
   */
  Id: string
  /**
   * 代码仓下载目标地址
   */
  TargetPath: string
}

/**
 * 评测项变更的部分
 */
export interface EvaluationSetReference {
  /**
   * 评测项ID
   */
  EvaluationSetId?: string
  /**
   * 针对评测项进行了修改的部分
   */
  Dataset?: SimpleCFSConfig
  /**
   * 评测项来源
   */
  Source?: string
}

/**
 * DescribeMountInstances请求参数结构体
 */
export interface DescribeMountInstancesRequest {
  /**
   * 数据源类型英文名
   */
  Type: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 分页大小
   */
  Limit?: number
}

/**
 * DescribeObjectiveEvaluationProgress返回参数结构体
 */
export interface DescribeObjectiveEvaluationProgressResponse {
  /**
   * 评测进度
   */
  Progress?: number
  /**
   *  评测进度详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Events?: Array<ObjevalEvent>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWorkspaceQuotas返回参数结构体
 */
export interface DescribeWorkspaceQuotasResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAggregatedMetricConfig返回参数结构体
 */
export interface DeleteAggregatedMetricConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeletePerformanceEvaluation请求参数结构体
 */
export interface DeletePerformanceEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务id</p>
   */
  TaskId?: string
}

/**
 * DescribeSubAccountLinuxUserInfos请求参数结构体
 */
export interface DescribeSubAccountLinuxUserInfosRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 分页偏移量（0 表示全量）
   */
  Offset?: number
  /**
   * 每页数量（0 表示全量）
   */
  Limit?: number
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
}

/**
 * DescribeAggregatedMetricConfigs返回参数结构体
 */
export interface DescribeAggregatedMetricConfigsResponse {
  /**
   * 聚合指标配置
   */
  AggregatedMetricConfigs?: Array<AggregatedMetricConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEvaluationCustomSpec返回参数结构体
 */
export interface CreateEvaluationCustomSpecResponse {
  /**
   * 用户任务配置ID
   */
  SpecId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartNotebook返回参数结构体
 */
export interface StartNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrainingModelVersion请求参数结构体
 */
export interface DescribeTrainingModelVersionRequest {
  /**
   * <p>模型版本ID</p>
   */
  TrainingModelVersionId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeUploadedDatasetMetricsConfig请求参数结构体
 */
export interface DescribeUploadedDatasetMetricsConfigRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 用户已选择的数据集名称
   */
  DatasetNames?: Array<string>
}

/**
 * CreateObjectiveEvaluationDraft请求参数结构体
 */
export interface CreateObjectiveEvaluationDraftRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID（如果是基于已创建的草稿进行编辑，保存时需要填写TaskId）
   */
  TaskId?: string
  /**
   * 用户创建草稿时需要提供名称，以重名校验
   */
  Name?: string
  /**
   * 草稿内容，完全由前端解析、控制的字符串，后端不作修改
   */
  Content?: string
  /**
   * 标签
   */
  Tags?: Array<Tag>
}

/**
 * DeleteUploadedDatasetMetricsFile请求参数结构体
 */
export interface DeleteUploadedDatasetMetricsFileRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 已上传的文件
   */
  File?: EvaluationFile
}

/**
 * CFS存储的配置
 */
export interface CFSConfig {
  /**
   * <p>cfs的实例的ID</p>
   */
  Id: string
  /**
   * <p>存储的路径</p>
   */
  Path: string
  /**
   * <p>cfs的挂载类型，可选值为：STORAGE、SOURCE 分别表示存储拓展模式和数据源模式，默认为 STORAGE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MountType?: string
  /**
   * <p>协议 1: NFS, 2: TURBO</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Protocol?: string
  /**
   * <p>是否平台预置存储</p>
   */
  IsPresetStorage?: boolean
}

/**
 * DescribeMountInstance请求参数结构体
 */
export interface DescribeMountInstanceRequest {
  /**
   * 数据源类型英文名
   */
  Type: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 存储实例ID
   */
  StorageId?: string
}

/**
 * ModifyTrainingTaskSchedulingPolicy请求参数结构体
 */
export interface ModifyTrainingTaskSchedulingPolicyRequest {
  /**
   * <p>训练任务 id</p>
   */
  TrainingTaskId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>是否开启跨资源组调度。缺省为 false，仅改优先级时若任务已开启需显式传 true，否则会被关闭。</p>
   */
  CrossResourceGroupScheduling?: boolean
  /**
   * <p>调度策略</p>
   */
  SchedulePolicy?: SchedulePolicy
}

/**
 * StartNotebook请求参数结构体
 */
export interface StartNotebookRequest {
  /**
   * notebook id
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * DescribeAvailableSWInstances请求参数结构体
 */
export interface DescribeAvailableSWInstancesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 资源组ID
   */
  ResourceGroupId?: string
  /**
   * 节点计费类型，可选值为PREPAID和POSTPAID_BY_HOUR，默认值为PREPAID
   */
  ChargeType?: string
  /**
   * 分页的Marker
   */
  Marker?: string
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
}

/**
 * ModifyNotebookTags请求参数结构体
 */
export interface ModifyNotebookTagsRequest {
  /**
   * Notebook Id
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * Notebook修改标签集合
   */
  Tags?: Array<Tag>
}

/**
 * DescribeObjectiveEvaluationMetrics请求参数结构体
 */
export interface DescribeObjectiveEvaluationMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskId?: string
}

/**
 * 评测在线服务API调用信息
 */
export interface ModelServiceAPIInfo {
  /**
   * 服务组ID
   */
  ServiceGroupId?: string
  /**
   * 服务组名称
   */
  ServiceGroupName?: string
  /**
   * 服务ID
   */
  ServiceId?: string
  /**
   * 服务版本
   */
  ServiceVersion?: string
  /**
   * URL前缀
   */
  URLPrefix?: string
  /**
   * 路径后缀
   */
  PathSuffix?: string
  /**
   * 鉴权Token
   */
  AuthToken?: string
}

/**
 * DescribePlatformImages返回参数结构体
 */
export interface DescribePlatformImagesResponse {
  /**
   * 数量
   */
  TotalCount?: number
  /**
   * 镜像列表
   */
  PlatformImageInfos?: Array<PlatformImageInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主观评测对比表格数据点
 */
export interface SubevalCompMetric {
  /**
   * 当前数据是哪个任务评出来的（ID）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 当前数据是哪个任务评出来的（任务名）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 当前数据是任务的哪个模型评出来的：行名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: EvalModel
  /**
   * 当前数据是任务的哪个CFS的数据集评出来的：列名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Dataset?: SimpleCFSConfig
  /**
   * 当前数据的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * DescribeMountInstances返回参数结构体
 */
export interface DescribeMountInstancesResponse {
  /**
   * 挂载的实例列表
   */
  MountInstances?: Array<MountInstanceInfo>
  /**
   * 总条数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyModelService请求参数结构体
 */
export interface ModifyModelServiceRequest {
  /**
   * <p>服务id</p>
   */
  ServiceId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>模型信息，需要挂载模型时填写</p>
   */
  ModelInfo?: ModelInfo
  /**
   * <p>镜像信息，配置服务运行所需的镜像地址等信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>环境变量，可选参数，用于配置容器中的环境变量</p>
   */
  Env?: Array<EnvVar>
  /**
   * <p>资源描述，指定预付费模式下的cpu,mem,gpu等信息，后付费无需填写</p>
   */
  Resources?: ResourceInfo
  /**
   * <p>使用DescribeBillingSpecs接口返回的规格列表中的值，或者参考实例列表:<br>TI.S.MEDIUM.POST    2C4G<br>TI.S.LARGE.POST    4C8G<br>TI.S.2XLARGE16.POST    8C16G<br>TI.S.2XLARGE32.POST    8C32G<br>TI.S.4XLARGE32.POST    16C32G<br>TI.S.4XLARGE64.POST    16C64G<br>TI.S.6XLARGE48.POST    24C48G<br>TI.S.6XLARGE96.POST    24C96G<br>TI.S.8XLARGE64.POST    32C64G<br>TI.S.8XLARGE128.POST 32C128G<br>TI.GN7.LARGE20.POST    4C20G T4<em>1/4<br>TI.GN7.2XLARGE40.POST    10C40G T4</em>1/2<br>TI.GN7.2XLARGE32.POST    8C32G T4<em>1<br>TI.GN7.5XLARGE80.POST    20C80G T4</em>1<br>TI.GN7.8XLARGE128.POST    32C128G T4<em>1<br>TI.GN7.10XLARGE160.POST    40C160G T4</em>2<br>TI.GN7.20XLARGE320.POST    80C320G T4*4</p>
   */
  InstanceType?: string
  /**
   * <p>扩缩容类型 支持：自动 - &quot;AUTO&quot;, 手动 - &quot;MANUAL&quot;</p>
   */
  ScaleMode?: string
  /**
   * <p>实例数量, 不同计费模式和调节模式下对应关系如下<br>PREPAID 和 POSTPAID_BY_HOUR:<br>手动调节模式下对应 实例数量<br>自动调节模式下对应 基于时间的默认策略的实例数量<br>HYBRID_PAID:<br>后付费实例手动调节模式下对应 实例数量<br>后付费实例自动调节模式下对应 时间策略的默认策略的实例数量</p>
   */
  Replicas?: number
  /**
   * <p>自动伸缩信息</p>
   */
  HorizontalPodAutoscaler?: HorizontalPodAutoscaler
  /**
   * <p>是否开启日志投递，开启后需填写配置投递到指定cls</p>
   */
  LogEnable?: boolean
  /**
   * <p>日志配置，需要投递服务日志到指定cls时填写</p>
   */
  LogConfig?: LogConfig
  /**
   * <p>特殊更新行为： &quot;STOP&quot;: 停止, &quot;RESUME&quot;: 重启, &quot;SCALE&quot;: 扩缩容, 存在这些特殊更新行为时，会忽略其他更新字段</p>
   */
  ServiceAction?: string
  /**
   * <p>服务的描述</p>
   */
  ServiceDescription?: string
  /**
   * <p>自动伸缩策略</p>
   */
  ScaleStrategy?: string
  /**
   * <p>自动伸缩策略配置 HPA : 通过HPA进行弹性伸缩 CRON 通过定时任务进行伸缩</p>
   */
  CronScaleJobs?: Array<CronScaleJob>
  /**
   * <p>计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数, 若不填则默认为1</p>
   */
  HybridBillingPrepaidReplicas?: number
  /**
   * <p>是否开启模型的热更新。默认不开启</p>
   */
  ModelHotUpdateEnable?: boolean
  /**
   * <p>定时停止配置</p>
   */
  ScheduledAction?: ScheduledAction
  /**
   * <p>服务限速限流相关配置</p>
   */
  ServiceLimit?: ServiceLimit
  /**
   * <p>挂载配置，目前只支持CFS</p>
   */
  VolumeMount?: VolumeMount
  /**
   * <p>是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。默认不开启</p>
   */
  ModelTurboEnable?: boolean
  /**
   * <p>服务的启动命令，如遇特殊字符导致配置失败，可使用CommandBase64参数</p>
   */
  Command?: string
  /**
   * <p>是否开启TIONE内网访问外部，此功能仅支持后付费机型与从TIONE平台购买的预付费机型；使用从CVM选择资源组时此配置不生效。</p>
   */
  ServiceEIP?: ServiceEIP
  /**
   * <p>服务的启动命令，以base64格式进行输入，与Command同时配置时，仅当前参数生效</p>
   */
  CommandBase64?: string
  /**
   * <p>服务端口，仅在非内置镜像时生效，默认8501。不支持输入8501-8510,6006,9092</p>
   */
  ServicePort?: number
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>服务的优雅退出时限。单位为秒，默认值为30，最小为1</p>
   */
  TerminationGracePeriodSeconds?: number
  /**
   * <p>服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束</p>
   */
  PreStopCommand?: Array<string>
  /**
   * <p>是否启动grpc端口</p>
   */
  GrpcEnable?: boolean
  /**
   * <p>健康探针</p>
   */
  HealthProbe?: HealthProbe
  /**
   * <p>滚动更新策略</p>
   */
  RollingUpdate?: RollingUpdate
  /**
   * <p>sidecar配置</p>
   */
  Sidecar?: SidecarSpec
  /**
   * <p>资源组 id</p>
   */
  ResourceGroupId?: string
  /**
   * <p>数据盘批量挂载配置，当前仅支持CFS，仅针对“模型来源-腾讯云存储、模型来源-腾讯云容器镜像、模型来源-资源组、模型来源-数据源”。</p>
   */
  VolumeMounts?: Array<VolumeMount>
  /**
   * <p>调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用</p>
   */
  SchedulingStrategy?: string
  /**
   * <p>目标工作空间，不为0则进行迁移，源服务只允许在默认空间</p>
   */
  TargetProjectId?: number
  /**
   * <p>推理模板 ID，在内置大模型场景下使用</p>
   */
  InferTemplateId?: string
  /**
   * <p>服务的优先级</p><p>取值范围：[0, 9]</p>
   */
  Priority?: number
}

/**
 * 评测复用指标的配置
 */
export interface MetricsReuseSpec {
  /**
   * 评测ID
   */
  TaskId?: string
  /**
   * 评测名称
   */
  TaskName?: string
  /**
   * 被复用的模型名称
   */
  ModelName?: string
  /**
   * 被复用的数据集名称
   */
  DatasetName?: string
  /**
   * 用户复用的指标
   */
  Attachments?: Array<EvaluationEventAttachment>
  /**
   * 性能评测复用：复用该任务下该模型的哪个压测配置（PerformanceEvaluationConfig.Name）的全部结果
   */
  PerformanceEvaluationConfigName?: string
}

/**
 * 智能路由完整对象（挂在 ServiceGroup 的 44 号）
 */
export interface SmartRouter {
  /**
   * 智能路由开关状态（true=已开启，false=未开启/已停止）
   */
  Enabled?: boolean
  /**
   * 绑定的服务组 ID（一对一）
   */
  ServiceGroupId?: string
  /**
   * 组件列表（gateway + scheduler；repeated 为未来扩展预留）
   */
  ComponentList?: Array<SmartRouterComponent>
  /**
   * 创建人
   */
  Creator?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
}

/**
 * 出参类型
 */
export interface TrainingTaskSetItem {
  /**
   * <p>训练任务ID</p>
   */
  Id?: string
  /**
   * <p>训练任务名称</p>
   */
  Name?: string
  /**
   * <p>框架名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkName?: string
  /**
   * <p>训练框架版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkVersion?: string
  /**
   * <p>框架运行环境</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkEnvironment?: string
  /**
   * <p>计费模式</p>
   */
  ChargeType?: string
  /**
   * <p>计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中</p>
   */
  ChargeStatus?: string
  /**
   * <p>预付费专用资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>资源配置</p>
   */
  ResourceConfigInfos?: Array<ResourceConfigInfo>
  /**
   * <p>训练模式eg：PS_WORKER、DDP、MPI、HOROVOD</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrainingMode?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>SUBMITTING： 提交中</li><li>PENDING： 排队中</li><li>STARTING： 启动中</li><li>RUNNING： 运行中</li><li>STOPPING： 停止中</li><li>STOPPED： 已停止</li><li>FAILED： 异常</li><li>SUCCEED： 已完成</li><li>SUBMIT_FAILED： 提交失败</li></ul>
   */
  Status?: string
  /**
   * <p>运行时长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimeInSeconds?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>训练开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>训练结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>训练输出</p>
   */
  Output?: CosPathInfo
  /**
   * <p>失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>计费金额信息，eg：2.00元/小时 (按量计费)</p>
   */
  BillingInfo?: string
  /**
   * <p>预付费专用资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>自定义镜像信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageInfo?: ImageInfo
  /**
   * <p>任务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>标签配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>回调地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CallbackUrl?: string
  /**
   * <p>任务subUin信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUin?: string
  /**
   * <p>任务创建者名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubUinName?: string
  /**
   * <p>任务AppId</p>
   */
  AppId?: string
  /**
   * <p>环境变量</p>
   */
  Envs?: Array<EnvVar>
  /**
   * <p>操作者信息</p>
   */
  LatestOperatorInfo?: OperatorInfo
  /**
   * <p>训练任务最新实例ID</p>
   */
  LatestInstanceId?: string
}

/**
 * ModifyObjectiveEvaluationMetricsWeights请求参数结构体
 */
export interface ModifyObjectiveEvaluationMetricsWeightsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 数据集与指标权重
   */
  DatasetWeights?: Array<WeightsOfDataset>
}

/**
 * 任务生命周期中的非致命错误信息
 */
export interface Warning {
  /**
   * <p>warning原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
  /**
   * <p>warning详细信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
}

/**
 * gpu 详情
 */
export interface GpuDetail {
  /**
   * GPU 显卡类型；枚举值: V100 A100 T4
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * GPU 显卡数；单位为1/100卡，比如100代表1卡
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
}

/**
 * DescribeSubjectiveEvaluation请求参数结构体
 */
export interface DescribeSubjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * DescribeTrainingTask请求参数结构体
 */
export interface DescribeTrainingTaskRequest {
  /**
   * <p>训练任务ID</p>
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>训练任务实例ID</p>
   */
  InstanceId?: string
}

/**
 * CBS存储配置
 */
export interface CBSConfig {
  /**
   * 存储大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSizeInGB: number
}

/**
 * ModifyModelServiceAuthToken返回参数结构体
 */
export interface ModifyModelServiceAuthTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 打分模板输入提示
 */
export interface JudgeTemplateHint {
  /**
   * 提示字段
   */
  Hint?: string
  /**
   * 提示描述
   */
  Description?: string
}

/**
 * CreateDataSource返回参数结构体
 */
export interface CreateDataSourceResponse {
  /**
   * <p>数据源ID</p>
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述label详细信息
 */
export interface LabelValue {
  /**
   * 标签名称
   */
  LabelName: string
  /**
   * 标签的颜色
   */
  LabelColor: string
}

/**
 * 共享弹性网卡信息
 */
export interface ServiceEIPInfo {
  /**
   * 服务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceId?: string
  /**
   * 用户VpcId
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 用户子网Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
}

/**
 * CLB 暴露端口信息，单个条目
 */
export interface PortElement {
  /**
   * 任意符合条件字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 容器服务监听端口号
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceListenPort?: number
  /**
   * CLB监听暴露端口号
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicVisitPort?: number
  /**
   * 端口绑定状态
   */
  BindStatus?: string
  /**
   * 协议
   */
  Protocol?: string
  /**
   * 是否取消绑定 Clb
   */
  UnbindClb?: boolean
}

/**
 * DescribePerformanceEvaluation返回参数结构体
 */
export interface DescribePerformanceEvaluationResponse {
  /**
   * 性能评测详情
   */
  PerformanceEvaluation?: PerformanceEvaluation
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测任务相关的评测指标
 */
export interface EvaluationModelMetrics {
  /**
   * 评测任务相关的评测指标
   */
  ModelMetrics?: Array<ModelMetrics>
}

/**
 * DescribeWorkspaceMembers返回参数结构体
 */
export interface DescribeWorkspaceMembersResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>用户列表</p>
   */
  Members?: Array<UserRoleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色信息
 */
export interface RoleInfo {
  /**
   * <p>角色ID</p>
   */
  RoleId?: string
  /**
   * <p>名称</p>
   */
  RoleName?: string
  /**
   * <p>角色类型。&quot;SYSTEM&quot; 内置角色，&quot;CUSTOMER&quot; 自定义角色</p>
   */
  RoleType?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>绑定的用户数</p>
   */
  UserCount?: number
}

/**
 * DescribeCrossAccountLogHistogram返回参数结构体
 */
export interface DescribeCrossAccountLogHistogramResponse {
  /**
   * 统计周期，单位 ms
   */
  Interval?: number
  /**
   * 命中关键字的日志总条数
   */
  TotalCount?: number
  /**
   * 周期内统计结果详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  HistogramInfos?: Array<ClsHistogramInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 键值对
 */
export interface Option {
  /**
   * <p>指标名</p>
   */
  Name: string
  /**
   * <p>指标值</p>
   */
  Value: number
}

/**
 * DescribeWorkspaceQuotaUsage请求参数结构体
 */
export interface DescribeWorkspaceQuotaUsageRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 物料信息
 */
export interface MaterialInfo {
  /**
   * 存储类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType?: string
  /**
   * Cos存储信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosPathInfo?: CosPathInfo
  /**
   * 物料名，支持Code、Model
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaterialName?: string
  /**
   * 物料类型，支持PreSet(预置)、 Custom(自定义)
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaterialType?: string
  /**
   * 训练任务挂载路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  MountPath?: string
}

/**
 * ModifyModelServiceAuthToken请求参数结构体
 */
export interface ModifyModelServiceAuthTokenRequest {
  /**
   * <p>服务组 id</p>
   */
  ServiceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>是否需要重置，如果为 true，重置 token 值</p>
   */
  NeedReset?: boolean
  /**
   * <p>AuthToken 数据</p>
   */
  AuthToken?: AuthToken
}

/**
 * 服务的调度策略配置
 */
export interface SchedulingPolicy {
  /**
   * 是否启用了跨资源组调度开关
   */
  CrossResourceGroupScheduling?: boolean
}

/**
 * 描述标注任务详细信息
 */
export interface AnnotationTaskInfo {
  /**
   * <p>标注任务id</p>
   */
  TaskId?: string
  /**
   * <p>标注任务名称</p>
   */
  TaskName?: string
  /**
   * <p>数据集id</p>
   */
  DatasetId?: string
  /**
   * <p>数据集名称</p>
   */
  DatasetName?: string
  /**
   * <p>标注场景名称</p>
   */
  SceneName?: string
  /**
   * <p>标注任务的label信息数组</p>
   */
  LabelValueList?: Array<LabelValue>
  /**
   * <p>tag详情数组</p>
   */
  CamTagList?: Array<CamTag>
  /**
   * <p>任务状态</p>
   */
  Status?: number
  /**
   * <p>创建任务失败原因说明</p>
   */
  AbnormalMsg?: string
  /**
   * <p>标注任务是否正在提交</p>
   */
  IsSubmitting?: boolean
  /**
   * <p>任务详情描述</p>
   */
  TaskNote?: string
  /**
   * <p>数据集版本</p>
   */
  DataSetVersion?: string
  /**
   * <p>已经标注的图片数量</p>
   */
  NumAnnotated?: number
  /**
   * <p>标注的总图片数量</p>
   */
  NumTotal?: number
  /**
   * <p>创建任务的时间戳</p>
   */
  CreateTime?: number
  /**
   * <p>Ocr Tool Type</p>
   */
  OcrToolType?: number
  /**
   * <p>Ocr Text Attribute Annotate Enable</p>
   */
  OcrTextAttributeAnnotateEnable?: boolean
  /**
   * <p>导出格式</p>
   */
  ExportFormat?: string
  /**
   * <p>提交错误说明</p>
   */
  SubmittingErrorMsg?: string
  /**
   * <p>ocr任务类型：1-识别。2-智能结构化</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrAnnotationContentType?: number
  /**
   * <p>OCR任务：是否启用辅助标注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableAuxiliaryAnnotation?: boolean
  /**
   * <p>数据集创建者UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetCreator?: string
  /**
   * <p>任务创建者UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * <p>数据集创建者名称</p>
   */
  DatasetCreatorName?: string
  /**
   * <p>任务创建者名称</p>
   */
  CreatorName?: string
  /**
   * <p>标注任务状态枚举</p><p>枚举值：</p><ul><li>CREATING： 创建中</li><li>CREATE_SUCCESS： 创建成功，可标注</li><li>CREATE_FAILED： 创建失败</li><li>SUBMITTING： 提交中</li><li>SUBMIT_SUCCESS： 提交成功，需重启才可标注</li><li>SUBMIT_FAILED： 提交失败</li><li>ABNORMAL： 数据版本异常，需删除重建（大模型场景）</li></ul>
   */
  TaskStatus?: string
}

/**
 * StopSubjectiveEvaluation请求参数结构体
 */
export interface StopSubjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * StopSubjectiveEvaluation返回参数结构体
 */
export interface StopSubjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInferTemplates返回参数结构体
 */
export interface DescribeInferTemplatesResponse {
  /**
   * 模板列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkTemplates: Array<InferTemplateGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUploadedDatasetMetricsConfig返回参数结构体
 */
export interface DescribeUploadedDatasetMetricsConfigResponse {
  /**
   * 指标配置情况
   */
  DatasetMetricsIds?: Array<DatasetNameWithDatasetMetricsId>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 在线服务的 AuthToken 数据
 */
export interface AuthToken {
  /**
   * AuthToken 基础信息
   */
  Base?: AuthTokenBase
  /**
   * AuthToken 限流数组
   */
  Limits?: Array<AuthTokenLimit>
}

/**
 * 训练超参
 */
export interface TrainParam {
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 默认参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue?: string
  /**
   * 参数注释
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * 参数类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 是否必选
   */
  Required?: boolean
  /**
   * 参数值
   */
  Value?: string
  /**
   * 参数范围
   */
  Range?: Array<string>
  /**
   * 参数选项
   */
  Enum?: Array<string>
}

/**
 * DescribeInferTemplates请求参数结构体
 */
export type DescribeInferTemplatesRequest = null

/**
 * 针对当前评测集、当前评测指标的某一条数据的每个阶段处理过程
 */
export interface PipelineItemResult {
  /**
   * Type 步骤类型
- PREPROCESS： 前处理
- JUDGE_MODEL：裁判模型打分
- POSTPROCESS：后处理
   */
  Type?: string
  /**
   * 前处理详情
   */
  PreProcessDetail?: PreProcessDetail
  /**
   * 裁判模型打分详情
   */
  JudgeModelDetail?: JudgeModelDetail
  /**
   * 后处理详情
   */
  PostProcessDetail?: PostProcessDetail
  /**
   * 该结果是否是平台默认添加的步骤而产生的
   */
  IsDefault?: boolean
}

/**
 * DescribeEvaluationJudgeTemplateList请求参数结构体
 */
export interface DescribeEvaluationJudgeTemplateListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 模板类型
   */
  NodeType?: string
}

/**
 * 模型对比中的模型身份；供应商、模型名称、版本、卡型四个字段按原值共同确定一个模型
 */
export interface ComparisonModelIdentity {
  /**
   * 供应商名称，取基线中保存的快照，不读取配置管理中的模型当前值
   */
  SupplierName?: string
  /**
   * 模型名称
   */
  ModelName?: string
  /**
   * 模型版本，历史基线为空时按空值参与匹配，不与非空值合并
   */
  Version?: string
  /**
   * 模型卡型，历史基线为空时按空值参与匹配，不与非空值合并
   */
  GPUType?: string
}

/**
 * 镜像 CLS SearchLogErrors
 */
export interface ClsSearchLogErrors {
  /**
   * 日志主题 ID
   */
  TopicId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 错误码
   */
  ErrorCodeStr?: string
}

/**
 * 任务调度策略
 */
export interface SchedulePolicy {
  /**
   * <p>任务优先级，取值 p0~p9，p0 最高、p9 最低</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PriorityClass?: string
  /**
   * <p>异常重启次数</p><p>取值范围：[0, 100]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackOffLimit?: number
  /**
   * <p>是否支持跨资源组调度</p><p>默认值：false</p><p>开启后，任务调度策略中会带上跨资源组调度标记</p>
   */
  CrossResourceGroupScheduling?: boolean
  /**
   * <p>是否关闭任务失败作为重启触发条件</p><p>默认值：false</p><ul><li>取值含义：true 表示关闭任务失败触发，false 表示开启（默认，任务失败即重启）。</li><li>本字段单独为 true 不会关闭重启，仍为任务失败即重启。</li><li>只有与 CheckNodeFailureAsRestartTrigger 同时为 true，才改为节点故障触发（判定规则见该字段）。</li></ul>
   */
  DisableTaskFailureAsRestartTrigger?: boolean
  /**
   * <p>是否开启节点故障作为重启触发条件</p><p>默认值：false</p><ul><li>取值含义：true 表示开启节点故障触发，false 表示关闭（默认）。</li><li>生效条件：需与 DisableTaskFailureAsRestartTrigger 同时为 true。</li><li>生效后行为：任务失败后先确认节点故障，确认后才重启，超时未确认则不重启。</li><li>未同时为 true 时（含本字段单独为 true）：任务失败即重启。</li></ul>
   */
  CheckNodeFailureAsRestartTrigger?: boolean
  /**
   * <p>重启保留资源配置</p>
   */
  ResourceReservationConfig?: ResourceReservationConfig
}

/**
 * 跨账号拉取配置
 */
export interface CrossAccountConfig {
  /**
   * 跨账号拉取时，被拉取日志所属账号的主账号 Uin
   */
  Uin?: string
  /**
   * 跨账号拉取时使用的角色名称
   */
  RoleName?: string
  /**
   * 角色 ARN
   */
  RoleArn?: string
  /**
   * 外部 ID
   */
  ExternalId?: string
}

/**
 * CreateEvaluationDatasetMetrics返回参数结构体
 */
export interface CreateEvaluationDatasetMetricsResponse {
  /**
   * 该数据集-指标配置的ID
   */
  DatasetMetricsId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeComparisonsOutputs返回参数结构体
 */
export interface DescribeComparisonsOutputsResponse {
  /**
   * 下载链接
   */
  DownloadURL?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表单模式调度策略参数
 */
export interface ScheduleStrategyForm {
  /**
   * <p>默认优先级 0-9</p>
   */
  DefaultPriority?: number
  /**
   * <p>排队策略</p>
   */
  QueuePolicy?: string
  /**
   * <p>是否禁用抢占</p>
   */
  DisablePreempt?: boolean
  /**
   * <p>可被抢占的任务类型</p>
   */
  PreemptiveTaskTypes?: Array<string>
}

/**
 * 数据集组
 */
export interface DatasetGroup {
  /**
   * 数据集ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetId?: string
  /**
   * 数据集名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetName?: string
  /**
   * 创建者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 数据集版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetVersion?: string
  /**
   * 数据集类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetType?: string
  /**
   * 数据集标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetTags?: Array<Tag>
  /**
   * 数据集标注任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetAnnotationTaskName?: string
  /**
   * 数据集标注任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetAnnotationTaskId?: string
  /**
   * 处理进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Process?: number
  /**
   * 数据集状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetStatus?: string
  /**
   * 错误详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 外部关联TASKType
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExternalTaskType?: string
  /**
   * 数据集大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetSize?: string
  /**
   * 数据集数据量
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileNum?: number
  /**
   * 数据集源COS路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageDataPath?: CosPathInfo
  /**
   * 数据集标签存储路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageLabelPath?: CosPathInfo
  /**
   * 数据集版本聚合详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetVersions?: Array<DatasetInfo>
  /**
   * 数据集标注状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationStatus?: string
  /**
   * 数据集类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationType?: string
  /**
   * 数据集标注格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationFormat?: string
  /**
   * 数据集范围
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetScope?: string
  /**
   * 数据集OCR子场景
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrScene?: string
  /**
   * 数据集字典修改状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationKeyStatus?: string
  /**
   * 文本数据集导入方式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentType?: string
  /**
   * 数据集建模类别。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasetScene?: string
  /**
   * CFS配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  CFSConfig?: CFSConfig
  /**
   * 数据集标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  SceneTags?: Array<string>
  /**
   * 已标注数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumAnnotated?: number
  /**
   * 标注规范
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationSpecification?: string
  /**
   * 标注Schema是否配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnnotationSchemaConfigured?: boolean
  /**
   * 创建者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorNickname?: string
  /**
   * cfs路径是否有修改
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsCfsUpdated?: boolean
}

/**
 * 私有网络相关信息配置
 */
export interface VirtualPrivateCloud {
  /**
   * <p>vpcid</p>
   */
  VpcId?: string
  /**
   * <p>子网id</p>
   */
  SubnetId?: string
  /**
   * <p>是否是VpcGateway</p>
   */
  AsVpcGateway?: boolean
  /**
   * <p>ip</p>
   */
  PrivateIpAddresses?: Array<string>
  /**
   * <p>0</p>
   */
  Ipv6AddressCount?: number
}

/**
 * 性能评测中模型的压测配置结论
 */
export interface ModelPerfConfig {
  /**
   * 压测配置名称，对应 PerformanceEvaluationConfig.Name
   */
  ConfigName?: string
  /**
   * 各指标选定的并发
   */
  MetricConcurrencyConfigList?: Array<MetricConcurrencyConfig>
}

/**
 * LOG_REPLAY 回放结果与 CLS 原始日志的聚合对比
 */
export interface ReplayComparison {
  /**
   * 扁平化的对比指标，Name 编码「<指标> <维度> <统计量>」，例如： "Output Tokens Diff P90"、"Latency Replay Mean"、"TTFT Reference Max" 指标：Output Tokens / Input Tokens / Latency / TTFT / TPOT / Cache Hit Rate 维度：Replay（回放）/ Reference（CLS 原始）/ Diff（差值） 统计量：Count / Mean / Min / Max / AbsMean（仅 Diff）/ P10 / P50 / P75 / P90 / P95 / P99
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metrics?: Array<JudgedMetric>
}

/**
 * DescribeModelService请求参数结构体
 */
export interface DescribeModelServiceRequest {
  /**
   * 服务id
   */
  ServiceId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 服务分类
   * @deprecated
   */
  ServiceCategory?: string
}

/**
 * ModifyBillingResourceGroupContainerNetwork返回参数结构体
 */
export interface ModifyBillingResourceGroupContainerNetworkResponse {
  /**
   * <p>资源组id</p>
   */
  ResourceGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableTrainingTaskClsConfig返回参数结构体
 */
export interface EnableTrainingTaskClsConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReleaseBillingPostpaidSWInstances请求参数结构体
 */
export interface ReleaseBillingPostpaidSWInstancesRequest {
  /**
   * 资源组ID
   */
  ResourceGroupId: string
  /**
   * 纳管节点列表
   */
  InstanceIds: Array<string>
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyRoleUserGrant请求参数结构体
 */
export interface ModifyRoleUserGrantRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>角色ID列表</p>
   */
  RoleIds?: Array<string>
  /**
   * <p>用户UIN列表</p>
   */
  SubUins?: Array<string>
  /**
   * <p>授权方式</p>
   */
  Grant?: string
}

/**
 * 对话输入内容
 */
export interface Message {
  /**
   * 角色名。支持三个角色：system、user、assistant，其中system仅开头可出现一次，也可忽略。
   */
  Role: string
  /**
   * 对话输入内容。
   */
  Content?: string
  /**
   * 多模态对话输入内容，Content与MultiModalContents两者只需要填写其中一个即可，当对话中包含多模态对话信息时，则填写本参数
   */
  MultiModalContents?: Array<MultiModalContent>
}

/**
 * 实例状况
 */
export interface StatefulSetCondition {
  /**
   * 信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message: string
  /**
   * 原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason: string
  /**
   * Status of the condition, one of True, False, Unknown.
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * 上次更新的时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTransitionTime: string
  /**
   * 上次更新的时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdateTime?: string
}

/**
 * 基线对比的扁平指标点，一条记录表示某基线在某评测项某指标上的取值
 */
export interface ComparisonMetricPoint {
  /**
   * 该指标点来自哪条基线
   */
  BaselineId?: string
  /**
   * 该基线的模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 该指标点所属的评测项
   */
  EvaluationSet?: ComparisonEvaluationSetKey
  /**
   * 指标名称
   */
  MetricName?: string
  /**
   * 指标值；IsInvalid 为 true 时是零值，不能当作真实值 0
   */
  Value?: number
  /**
   * 指标单位，基线对比中恒为空，单位按既有约定包含在 MetricName 中
   */
  Unit?: string
  /**
   * 值是否缺失 true: 该基线在这个评测集下没有这个指标，Value 为零值，不能当作真实值 0 false: Value 是基线中保存的真实值
   */
  IsInvalid?: boolean
}

/**
 * ModifyBaseline请求参数结构体
 */
export interface ModifyBaselineRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>基线标准</p>
   */
  Baseline?: Baseline
}

/**
 * 模型的指标
 */
export interface ModelMetrics {
  /**
   * 模型索引，从1开始
   */
  ModelIndex?: number
  /**
   * 该模型在所有数据集下的所有指标
   */
  DatasetScores?: Array<ModelDatasetMetrics>
  /**
   * 模型的分数
   */
  ModelScore?: number
  /**
   * 该分数是否**无效**
   */
  IsScoreInvalid?: boolean
  /**
   * 模型名称
   */
  ModelName?: string
  /**
   * 模型完成第一个评测集的时间
   */
  FirstCompletionTime?: string
}

/**
 * 滚动更新策略
 */
export interface RollingUpdate {
  /**
   * 滚动更新的最大不可用
   */
  MaxUnavailable?: NumOrPercent
  /**
   * 滚动更新的最大新增实例
   */
  MaxSurge?: NumOrPercent
}

/**
 * DescribeJudgedDatum请求参数结构体
 */
export interface DescribeJudgedDatumRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>评测集索引，从1开始</p>
   */
  DatasetIndex?: number
  /**
   * <p>Name: Status     // - ALL:全部     // - FAILED:失败     // - SUCCEEDED:成功</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>第几条（由于是offset故从0开始）</p>
   */
  Offset?: number
  /**
   * <p>评测指标分数范围筛选条件</p>
   */
  MetricScoreRangeFilter?: MetricScoreRange
}

/**
 * 镜像 CLS Filter
 */
export interface ClsFilter {
  /**
   * 需要过滤的字段
   */
  Key?: string
  /**
   * 需要过滤的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<string>
}

/**
 * CreateNotebook返回参数结构体
 */
export interface CreateNotebookResponse {
  /**
   * <p>notebook标志</p>
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 重启保留资源配置
 */
export interface ResourceReservationConfig {
  /**
   * <p>是否开启重启保留资源</p><p>默认值：false</p><p>开启后，任务自动重启时会为新任务保留原任务占用的节点资源，保留时长由 ReserveDurationInHours 指定；新任务开始调度后自动释放。</p>
   */
  Enable: boolean
  /**
   * <p>重启保留资源的保留时长</p><p>取值范围：[1, 9999]</p><p>单位：小时</p><p>仅在 Enable 为 true 时生效；Enable 为 true 时该值必须大于 0。</p>
   */
  ReserveDurationInHours?: number
}

/**
 * DescribeBillingSpecs返回参数结构体
 */
export interface DescribeBillingSpecsResponse {
  /**
   * <p>计费项列表</p>
   */
  Specs?: Array<Spec>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationJudgeAdjustmentAsyncResponse请求参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentAsyncResponseRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 调试推理任务ID
   */
  InferenceId?: string
}

/**
 * DescribeRoles请求参数结构体
 */
export interface DescribeRolesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移值</p>
   */
  Offset?: number
  /**
   * <p>分页数量</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p>
   */
  Order?: string
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
  /**
   * <p>是否返回绑定的用户数</p>
   */
  WithUserCount?: boolean
}

/**
 * SubmitEvaluationScore请求参数结构体
 */
export interface SubmitEvaluationScoreRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 总体的第几条
   */
  Index?: number
  /**
   * 打分
   */
  Scores?: Array<number>
}

/**
 * DescribeEvaluationJudgeAdjustmentAsyncScore返回参数结构体
 */
export interface DescribeEvaluationJudgeAdjustmentAsyncScoreResponse {
  /**
   * 调试打分结果
   */
  AdjustmentJudgeResults?: Array<AdjustmentJudgeResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEvaluationCustomSpec请求参数结构体
 */
export interface CreateEvaluationCustomSpecRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 任务配置
   */
  CustomSpec?: EvaluationCustomSpec
}

/**
 * 裁判模型打分模板信息
 */
export interface JudgeTemplateInfo {
  /**
   * 名称
   */
  Name?: string
  /**
   * 打分模板ID
   */
  TemplateId?: string
  /**
   * 模板类型
   */
  NodeType?: string
  /**
   * 模板内容
   */
  Content?: string
}

/**
 * 模型-数据集-指标
 */
export interface ModelDatasetMetrics {
  /**
   * 评测集索引，从1开始
   */
  DatasetIndex?: number
  /**
   * 该模型在该数据集上的分数
   */
  DatasetScore?: number
  /**
   * 该分数是否无效
   */
  IsScoreInvalid?: boolean
  /**
   * 这个评测集占模型总分的权重，0~1的数字
   */
  DatasetWeight?: number
  /**
   * 该模型在该数据集下的所有指标和权重
   */
  MetricsAndWeights?: Array<JudgedMetricAndWeight>
  /**
   * 失败的错误码
   */
  FailureCode?: string
  /**
   * 失败的错误信息
   */
  FailureReason?: string
  /**
   * 透传对应模型、对应数据集的（Subject 为 `MODEL_DATASET`） Event 的 Status
   */
  Status?: string
  /**
   * 数据集名称
   */
  DatasetName?: string
  /**
   * 数据集类型
   */
  DatasetType?: string
}

/**
 * DescribeComparisonResults请求参数结构体
 */
export interface DescribeComparisonResultsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 指定用户选了哪些客观评测任务
   */
  ObjectiveEvaluationIds?: Array<string>
  /**
   * 指定用户选了哪些主观评测任务
   */
  SubjectiveEvaluationIds?: Array<string>
  /**
   * 指定客观评测选了哪些开源数据集
   */
  EvaluationSuites?: Array<string>
  /**
   * 指定主观评测选了哪些评测集
   */
  SubjectiveDatasets?: Array<SimpleCFSConfig>
  /**
   * 指定客观评测选了哪些模型
   */
  ModelsForObjevals?: Array<WhichModel>
  /**
   * 指定主观评测选了哪些模型
   */
  ModelsForSubevals?: Array<WhichModel>
  /**
   * 是否重置
   */
  Reset?: boolean
}

/**
 * 数据集结构体
 */
export interface DataSetConfig {
  /**
   * 数据集ID
   */
  Id: string
}

/**
 * DescribeBaselineList请求参数结构体
 */
export interface DescribeBaselineListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>筛选条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>每次请求的量</p>
   */
  Limit?: number
}

/**
 * ModifyUserGrant返回参数结构体
 */
export interface ModifyUserGrantResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteNotebook返回参数结构体
 */
export interface DeleteNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBillingResourceInstanceHealthCheckTask请求参数结构体
 */
export interface CreateBillingResourceInstanceHealthCheckTaskRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 指标数据
 */
export interface MetricData {
  /**
   * 训练任务id
   */
  TaskId: string
  /**
   * 时间戳.unix timestamp,单位为秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * 用户uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uin?: string
  /**
   * 本次上报数据所处的训练周期数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Epoch?: number
  /**
   * 本次上报数据所处的训练迭代次数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Step?: number
  /**
   * 训练停止所需的迭代总数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalSteps?: number
  /**
   * 数据点。数组元素为不同指标的数据。数组长度不超过10。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Points?: Array<DataPoint>
}

/**
 * 第三方资源组的一条容器网段配置
 */
export interface ContainerCidrConfig {
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>容器网段列表，1-10 个，IPv4 私有地址段标准 CIDR，掩码 /16-/28</p>
   */
  ContainerCidrList?: Array<string>
  /**
   * <p>排除 IP 列表，最多 50 条，单个 IP 或 CIDR，需落在本条容器网段内</p>
   */
  ExcludeIpList?: Array<string>
  /**
   * <p>适用节点范围：ALL（全部节点，含后续新增）/ SPECIFIED（指定节点 IP 范围）</p>
   */
  NodeScope?: string
  /**
   * <p>适用节点 IP 范围，单个 IP 或 CIDR；NodeScope=SPECIFIED 时必填</p>
   */
  NodeIpRangeList?: Array<string>
}

/**
 * 对应设备的物料信息
 */
export interface DeviceMaterialInfo {
  /**
   * 设备信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeviceType?: string
  /**
   * 物料信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaterialInfo?: MaterialInfo
}

/**
 * CreateObjectiveEvaluationDraft返回参数结构体
 */
export interface CreateObjectiveEvaluationDraftResponse {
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
 * 待评测模型服务的模型配置（名称、版本、卡型）
 */
export interface EvalModelInfo {
  /**
   * 模型名称
   */
  Name?: string
  /**
   * 模型版本
   */
  Version?: string
  /**
   * 模型部署使用的卡型
   */
  GPUType?: string
  /**
   * 模型描述
   */
  Description?: string
  /**
   * 创建响应和查询响应返回；单独修改模型时必填
   */
  ModelInfoId?: string
  /**
   * 查询响应返回；单独修改模型时用于校验所属供应商
   */
  SupplierId?: string
  /**
   * 创建者
   */
  Creator?: UserBriefInfo
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 创建时间
   */
  CreateTime?: string
}

/**
 * 智能路由组件（运行时视图，对齐 ModelService.RoleSpec + ServiceInfo.Status）
 */
export interface SmartRouterComponent {
  /**
   * <p>组件名称：{ServiceGroupId}-gateway / {ServiceGroupId}-scheduler</p>
   */
  Name?: string
  /**
   * <p>组件类型：&quot;Gateway&quot; / &quot;Scheduler&quot;</p>
   */
  Type?: string
  /**
   * <p>组件镜像（从 K8s Deployment 实时查询）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageInfo?: ImageInfo
  /**
   * <p>期望配置（Replicas/Cpu/Memory/Env）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceConfig?: SmartRouterResourceConfig
  /**
   * <p>组件状态：CREATING 创建中 / CREATE_FAILED 创建失败 / Normal 正常运行中 / Stopped 已停止 / Stopping 停止中 / Abnormal 异常 / Pending 启动中 / Waiting 就绪中</p>
   */
  Status?: string
  /**
   * <p>资源规格（查询时回显用户创建/修改时的资源选择）。公有云场景展示：ChargeType / Zone / ResourceSupplyAttribute / ResourceGroupSWType；内网版场景展示：QueueId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceSpec?: SmartRouterResourceSpec
  /**
   * <p>业务状态（组件级计费状态，Gateway/Scheduler 独立判定）：Billing 计费中 / Normal 正常（未计费或已停止计费）/ WhitelistUsing 白名单使用中（免计费）</p>
   */
  BusinessStatus?: string
  /**
   * <p>费用信息（组件级计费明细 JSON 字符串，格式与 Service.BillingInfo 一致，前端可复用同一渲染逻辑）</p>
   */
  BillingInfo?: string
  /**
   * <p>组件 Pod 列表。Gateway、Scheduler 各自返回未驱逐的实例，结构与 ServiceInfo.PodInfos 相同。IP 取 Pod 状态里的 PodIP，未调度时为空。只在查询响应里返回，创建和修改不读取本字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodInfos?: Array<Pod>
}

/**
 * CreateSubjectiveEvaluation请求参数结构体
 */
export interface CreateSubjectiveEvaluationRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>模型配置</p>
   */
  Models?: Array<EvalModel>
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>计费</p>
   */
  ChargeType?: string
  /**
   * <p>资源</p>
   */
  ResourceGroupId?: string
  /**
   * <p>预付费资源</p>
   */
  Resources?: ResourceInfo
  /**
   * <p>资源类型</p>
   */
  InstanceType?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>评测集</p>
   */
  InputDatasets?: Array<SimpleCFSConfig>
  /**
   * <p>后付费资源信息</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>评测输出配置</p>
   */
  Output?: EvaluationOutput
  /**
   * <p>资源组纳管/托管类型</p>
   */
  ResourceGroupSWType?: string
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * ModifyPerformanceEvaluationConclusionConfig返回参数结构体
 */
export interface ModifyPerformanceEvaluationConclusionConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 竞价实例购买选项
 */
export interface SpotOptions {
  /**
   * 最高价格
   */
  MaxPrice?: string
  /**
   * 竞价类型
   */
  SpotInstanceType?: string
}

/**
 * DescribeEvaluationComparisonResults返回参数结构体
 */
export interface DescribeEvaluationComparisonResultsResponse {
  /**
   * 每个执行记录加模型下标一项
注意：此字段可能返回 null，表示取不到有效值。
   */
  Results?: Array<ComparisonTaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 在线服务中服务的资源组简略信息结构
 */
export interface ResourceGroupInfo {
  /**
   * 资源组 id
   */
  ResourceGroupId?: string
  /**
   * 资源组名称
   */
  ResourceGroupName?: string
}

/**
 * 镜像属性
 */
export interface Attribute {
  /**
   * 为‘List’时属性值取Values 否则取Value
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 属性key
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 属性值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 属性值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<string>
}

/**
 * 主机路径挂载配置
 */
export interface HostPath {
  /**
   * 需要挂载的主机路径
   */
  Path?: string
}

/**
 * DeleteDataSource请求参数结构体
 */
export interface DeleteDataSourceRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 数据源ID
   */
  Id?: string
}

/**
 * CreateTrainingModel返回参数结构体
 */
export interface CreateTrainingModelResponse {
  /**
   * 模型ID，TrainingModel ID
   */
  Id?: string
  /**
   * 模型版本ID
   */
  TrainingModelVersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单条日志数据结构
 */
export interface LogIdentity {
  /**
   * <p>单条日志的ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>单条日志的内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>这条日志对应的Pod名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodName?: string
  /**
   * <p>日志的时间戳（RFC3339格式的时间字符串）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: string
  /**
   * <p>日志上报请求包的ID</p>
   */
  PkgId?: string
  /**
   * <p>请求包内日志的ID</p>
   */
  PkgLogId?: string
}

/**
 * 模型的回答与打分详情
 */
export interface JudgedDetail {
  /**
   * 待评测模型的输入，JSON字符串。例如：
```json
{
      "messages":[
           {"role":"system","content":"xxx"},
           {"role":"user","content":"1+1=?"},
           {"role":"assistant","content":"2"},
           {"role":"user","content":"1+2=?"},
           {"role":"assistant","content":"3"}],
      "seed":123
}
```
   */
  Request?: string
  /**
   * 裁判模型打分详情
   */
  PipelineDetailedResults?: PipelineDetailedResults
  /**
   * 待评测模型的回答，JSON字符串列表
   */
  Responses?: Array<string>
}

/**
 * 评测调试时，单条数据和相关信息
 */
export interface ScoringInput {
  /**
   * 数据集的一条输入
   */
  Data?: string
  /**
   * 该数据的推理结果
   */
  Responses?: Array<string>
}

/**
 * CreateBillingInstanceSemiCheckTask请求参数结构体
 */
export interface CreateBillingInstanceSemiCheckTaskRequest {
  /**
   * 资源组id
   */
  ResourceGroupId: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 计费类型
   */
  ChargeType?: string
  /**
   * cvm实例id
   */
  CVMInstanceIds?: Array<string>
}

/**
 * 私有连接通道信息
 */
export interface IngressPrivateLinkInfo {
  /**
   * 用户VpcId
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 用户子网ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 内网http调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpAddr?: Array<string>
  /**
   * 内网https调用地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerHttpsAddr?: Array<string>
  /**
   * 私有连接状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
}

/**
 * 评测详细进度
 */
export interface SubjectiveEvaluationEvent {
  /**
   * <p>// Subject 事件主题：<br>// <code>MODEL_DEPLOYMENT</code>: 模型部署 -&gt; 列表页<br>// <code>MODEL</code>: 评测当前模型 -&gt; 结果页<br>// <code>MODEL_DATASET</code>: 评测当前数据集 -&gt; 列表页 + 结果页</p>
   */
  Subject?: string
  /**
   * <p>状态</p>
   */
  Status?: string
  /**
   * <p>关于哪个模型（从 1 开始）</p>
   */
  ModelIndex?: number
  /**
   * <p>关于哪个评测集（从 1 开始）</p>
   */
  DatasetIndex?: number
  /**
   * <p>进度的总量</p>
   */
  TotalCount?: number
  /**
   * <p>进度的已完成量</p>
   */
  FinishedCount?: number
  /**
   * <p>事件开始时间</p>
   */
  StartTime?: string
  /**
   * <p>事件结束时间</p>
   */
  EndTime?: string
  /**
   * <p>已持续时长（秒）</p>
   */
  DurationInSeconds?: number
  /**
   * <p>预估剩余时长（秒）</p>
   */
  RemainingDurationInSeconds?: number
  /**
   * <p>评测时间附属信息</p>
   */
  Attachments?: Array<EvaluationEventAttachment>
  /**
   * <p>评测集</p>
   */
  Dataset?: SimpleCFSConfig
  /**
   * <p>模型</p>
   */
  Model?: EvalModel
  /**
   * <p>任务模式</p>
   */
  JobMode?: string
  /**
   * <p>失败原因错误码；Status 为 PENDING 时可能承载排队原因对应的错误码；空字符串表示无</p>
   */
  FailureCode?: string
  /**
   * <p>失败原因；Status 为 PENDING 时可能承载排队原因；空字符串表示无</p>
   */
  FailureReason?: string
}

/**
 * DescribeWorkspaces请求参数结构体
 */
export interface DescribeWorkspacesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>数量</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p>
   */
  Order?: string
}

/**
 * UpdateMountLimit返回参数结构体
 */
export interface UpdateMountLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePerformanceEvaluationOutputs请求参数结构体
 */
export interface DescribePerformanceEvaluationOutputsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>任务id</p>
   */
  TaskId?: string
}

/**
 * 镜像 CLS MultiTopicSearchInformation
 */
export interface ClsMultiTopicSearchInformation {
  /**
   * 要检索分析的日志主题 ID
   */
  TopicId?: string
  /**
   * 透传上次接口返回的 Context 值
   */
  Context?: string
}

/**
 * 评测模板
 */
export interface EvaluationTemplate {
  /**
   * <p>评测模板ID</p>
   */
  EvaluationTemplateId?: string
  /**
   * <p>类型：CAPABILITY(功能)、EFFICIENCY(性能)、QUALITY(效果)</p>
   */
  Category?: string
  /**
   * <p>评测模板名称，不超过60个字符，仅支持中英文、数字、下划线、短横、英文句号和空格，只能以中英文、数字开头</p>
   */
  Name?: string
  /**
   * <p>【入参】评测模板对评测集的引用，以及独立出来可修改的部分</p>
   */
  EvaluationSetReferenceList?: Array<EvaluationSetReference>
  /**
   * <p>【出参】评测项列表</p>
   */
  EvaluationSetList?: Array<EvaluationSet>
  /**
   * <p>创建者信息</p>
   */
  Creator?: UserBriefInfo
  /**
   * <p>负责人列表</p>
   */
  AdministratorList?: Array<UserBriefInfo>
  /**
   * <p>备注，最大长度512</p>
   */
  Description?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>重复运行次数</p>
   */
  Repetition?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>评测配置</p>
   */
  PerformanceEvaluationConfigList?: Array<PerformanceEvaluationConfig>
  /**
   * <p>评测使用资源</p>
   */
  JobResource?: EvaluationResource
}

/**
 * DescribeObjectiveEvaluationMetrics返回参数结构体
 */
export interface DescribeObjectiveEvaluationMetricsResponse {
  /**
   * 所有模型在所有数据集下的所有指标及权重
   */
  ModelMetrics?: Array<ModelMetrics>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationPathName返回参数结构体
 */
export interface DescribeEvaluationPathNameResponse {
  /**
   * 名称
   */
  Name?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrainingTasks返回参数结构体
 */
export interface DescribeTrainingTasksResponse {
  /**
   * 训练任务集
   */
  TrainingTaskSet?: Array<TrainingTaskSetItem>
  /**
   * 数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 基线指标
 */
export interface BaselineMetric {
  /**
   * 基线指标名，仅支持中英文、数字、下划线、短横，只能以中英文、数字开头，最大长度256
   */
  Name?: string
  /**
   * 指标值
   */
  Value?: number
  /**
   * 上偏差
   */
  UpperDeviation?: number
  /**
   * 下偏差
   */
  LowerDeviation?: number
}

/**
 * 资源供应属性
 */
export interface ResourceSupplyAttribute {
  /**
   * <p>资源供应类型。TIDE:潮汐;SPOT:竞价;空:常规按量后付费</p>
   */
  SupplyType?: string
  /**
   * <p>集群类型</p><p>枚举值：</p><ul><li>DEFAULT： 默认集群</li><li>THIRD： 第三方集群</li></ul><p>默认值：DEFAULT</p>
   */
  ClusterType?: string
}

/**
 * DescribeEvaluationComparisonModelList返回参数结构体
 */
export interface DescribeEvaluationComparisonModelListResponse {
  /**
   * 权限范围内的顶部逻辑任务统计，不受当前列表筛选和分页影响
   */
  Statistics?: EvaluationTaskStatistics
  /**
   * 筛选后去重的模型身份总数
   */
  TotalCount?: number
  /**
   * 模型列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<EvaluationComparisonModelSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBaselineList返回参数结构体
 */
export interface DescribeBaselineListResponse {
  /**
   * <p>总量</p>
   */
  TotalCount?: number
  /**
   * <p>基线标准列表</p>
   */
  BaselineList?: Array<Baseline>
  /**
   * <p>供应商列表</p>
   */
  SupplierList?: Array<string>
  /**
   * <p>模型名称列表</p>
   */
  ModelNameList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单个模型在单个压测配置下的评测结果
 */
export interface PerformanceConfigMetrics {
  /**
   * <p>压测配置名称</p>
   */
  ConfigName?: string
  /**
   * <p>该配置下的评测状态</p><p>枚举值：</p><ul><li>COMPLETED： 配置任务完成</li></ul>
   */
  Status?: string
  /**
   * <p>失败时的错误码</p>
   */
  FailureCode?: string
  /**
   * <p>失败后的详细错误信息</p>
   */
  FailureReason?: string
  /**
   * <p>该配置的评测模式</p><p>枚举值：</p><ul><li>CONCURRENCY_TEST： 多并发压测</li></ul>
   */
  Mode?: string
  /**
   * <p>各阶段（并发数/梯度）的指标结果</p>
   */
  StageMetrics?: Array<PerformanceStageMetrics>
  /**
   * <p>配置压测执行时长</p>
   */
  DurationInSeconds?: number
  /**
   * 仅 LOG_REPLAY 模式有值：本次回放结果与 CLS 原始日志记录值的聚合对比
   */
  ReplayComparison?: ReplayComparison
}

/**
 * 内置的评测数据集
 */
export interface BuiltInEvaluationDataset {
  /**
   * 内置评测集 ID
   */
  Id?: string
  /**
   * 内置评测集名称
   */
  Name?: string
  /**
   * 内置评测集简介
   */
  Description?: string
  /**
   * 内置评测集样例
   */
  Samples?: Array<BuiltInEvaluationDatasetItem>
  /**
   * 评测指标简介
   */
  MetricIntros?: Array<MetricIntro>
}

/**
 * 健康探针
 */
export interface HealthProbe {
  /**
   * 存活探针
   */
  LivenessProbe?: Probe
  /**
   * 就绪探针
   */
  ReadinessProbe?: Probe
  /**
   * 启动探针
   */
  StartupProbe?: Probe
}

/**
 * DeleteSubjectiveEvaluation返回参数结构体
 */
export interface DeleteSubjectiveEvaluationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopNotebook请求参数结构体
 */
export interface StopNotebookRequest {
  /**
   * notebook id
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 评测资源结构体
 */
export interface EvaluationResource {
  /**
   * 计费与资源
   */
  ChargeType?: string
  /**
   * 计费与资源
   */
  ResourceGroupId?: string
  /**
   * 资源组名称
   */
  ResourceGroupName?: string
  /**
   * 计费与资源
   */
  Resources?: ResourceInfo
  /**
   * 资源类型
   */
  InstanceType?: string
  /**
   * 后付费资源信息
   */
  InstanceTypeAlias?: string
  /**
   * 单副本下的实例数，仅在部署类型为DIST时生效，默认1
   */
  InstancePerReplicas?: number
  /**
   * 部署类型
   */
  DeployType?: string
  /**
   * 资源组类型
   */
  ResourceGroupSWType?: string
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * DeleteEvaluationCustomSpec返回参数结构体
 */
export interface DeleteEvaluationCustomSpecResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBillingResourceGroup请求参数结构体
 */
export interface CreateBillingResourceGroupRequest {
  /**
   * <p>资源组名称<br>注意：此字段仅支持英文、数字、下划线 _、短横 -，只能以英文、数字开头，长度为60个字<br>注意：此字段相同地域相同资源组类型下不可同名。</p>
   */
  Name: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>资源组类型;<br>枚举值:<br>空: 通用, TRAIN: 训练, INFERENCE: 推理</p>
   */
  Type?: string
  /**
   * <p>资源组标签列表<br>注意：此字段从腾讯云标签服务获取。</p>
   */
  TagSet?: Array<Tag>
  /**
   * <p>纳管资源组类型，可填空、NORMAL、SW</p>
   */
  SWType?: string
  /**
   * <p>调度策略</p>
   */
  ScheduleStrategy?: string
  /**
   * <p>是否限制GPU按比例申请资源</p>
   */
  GpuPackageEnabled?: boolean
  /**
   * <p>资源组负责人</p>
   */
  SupervisorUins?: Array<string>
  /**
   * <p>资源出借范围</p>
   */
  ResourceLendingScopes?: Array<string>
  /**
   * <p>是否热备资源组</p>
   */
  IsHotBackupResourceGroup?: boolean
  /**
   * <p>需要关联的工作空间ID列表</p>
   */
  AttachedWorkspaceIds?: Array<string>
  /**
   * <p>是否启用空间编辑, true-启用，false-禁用</p>
   */
  SpaceEditEnabled?: boolean
  /**
   * <p>第三方资源组关联的VpcId</p>
   */
  VpcId?: string
  /**
   * <p>第三方资源组关联的子网ID</p>
   */
  SubnetId?: string
  /**
   * <p>资源组节点来源类型</p><p>枚举值：</p><ul><li>TIDE： 潮汐</li><li>EXCLUSIVE： 独占</li></ul>
   */
  ResourceMode?: string
  /**
   * <p>调度策略模式：form=表单模式，json=JSON模式；不传默认 json</p><p>枚举值：</p><ul><li>form： 表单模式</li><li>json： JSON模式</li></ul>
   */
  ScheduleStrategyMode?: string
  /**
   * <p>表单模式调度策略参数</p>
   */
  ScheduleStrategyForm?: ScheduleStrategyForm
}

/**
 * DescribeEvaluationSetList请求参数结构体
 */
export interface DescribeEvaluationSetListRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>筛选条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>每次请求的量</p>
   */
  Limit?: number
  /**
   * <p>来源</p>
   */
  Source?: string
}

/**
 * UpdateSubAccountLinuxUserInfo请求参数结构体
 */
export interface UpdateSubAccountLinuxUserInfoRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 子账号信息列表
   */
  SubAccountList?: Array<SubAccountInfo>
}

/**
 * ModifyObjectiveEvaluationName返回参数结构体
 */
export interface ModifyObjectiveEvaluationNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWorkspaceMembers请求参数结构体
 */
export interface DescribeWorkspaceMembersRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>数量</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p>
   */
  Order?: string
  /**
   * <p>是否包含角色信息</p>
   */
  WithRoles?: boolean
}

/**
 * 暴露端口信息
 */
export interface ExposePortConfig {
  /**
   * <p>是否开启暴露容器服务端口</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
  /**
   * <p>vpc id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * <p>clb id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClbId?: string
  /**
   * <p>clb domain</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClbHost?: string
  /**
   * <p>单条暴露端口信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PortElements?: Array<PortElement>
}

/**
 * ResponseScore
 */
export interface ResponseScore {
  /**
   * model 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 回答
注意：此字段可能返回 null，表示取不到有效值。
   */
  Response?: string
  /**
   * 是否打分
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsScored?: boolean
  /**
   * 打分
注意：此字段可能返回 null，表示取不到有效值。
   */
  Score?: number
}

/**
 * DescribeAggregatedMetricsFilesCredential请求参数结构体
 */
export interface DescribeAggregatedMetricsFilesCredentialRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * ModifyObjectiveEvaluationMetricsWeights返回参数结构体
 */
export interface ModifyObjectiveEvaluationMetricsWeightsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 显式模板模式下某个模型身份选中的评测模板
 */
export interface ComparisonModelTemplateSelection {
  /**
   * 模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 显式选择；空列表表示该模型明确不选择任何模板
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvaluationTemplateIds?: Array<string>
}

/**
 * 推理服务在集群中的信息
 */
export interface ServiceInfo {
  /**
   * <p>期望运行的Pod数量，停止状态是0<br>不同计费模式和调节模式下对应关系如下<br>PREPAID 和 POSTPAID_BY_HOUR:<br>手动调节模式下对应 实例数量<br>自动调节模式下对应 基于时间的默认策略的实例数量<br>HYBRID_PAID:<br>后付费实例手动调节模式下对应 实例数量<br>后付费实例自动调节模式下对应 时间策略的默认策略的实例数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Replicas: number
  /**
   * <p>镜像信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageInfo: ImageInfo
  /**
   * <p>环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env: Array<EnvVar>
  /**
   * <p>资源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources: ResourceInfo
  /**
   * <p>后付费实例对应的机型规格</p>
   */
  InstanceType: string
  /**
   * <p>模型信息</p>
   */
  ModelInfo: ModelInfo
  /**
   * <p>是否启用日志</p>
   */
  LogEnable: boolean
  /**
   * <p>日志配置</p>
   */
  LogConfig: LogConfig
  /**
   * <p>是否开启鉴权</p>
   */
  AuthorizationEnable: boolean
  /**
   * <p>hpa配置</p>
   */
  HorizontalPodAutoscaler: HorizontalPodAutoscaler
  /**
   * <p>服务的状态描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: WorkloadStatus
  /**
   * <p>权重</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Weight: number
  /**
   * <p>资源总量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceTotal: ResourceInfo
  /**
   * <p>历史实例数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OldReplicas: number
  /**
   * <p>计费模式[HYBRID_PAID]时生效, 用于标识混合计费模式下的预付费实例数, 若不填则默认为1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HybridBillingPrepaidReplicas: number
  /**
   * <p>历史 HYBRID_PAID 时的实例数，用户恢复服务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OldHybridBillingPrepaidReplicas: number
  /**
   * <p>是否开启模型的热更新。默认不开启</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelHotUpdateEnable: boolean
  /**
   * <p>服务的规格别名</p>
   */
  InstanceAlias?: string
  /**
   * <p>实例数量调节方式,默认为手动<br>支持：自动 - &quot;AUTO&quot;, 手动 - &quot;MANUAL&quot;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScaleMode?: string
  /**
   * <p>定时伸缩任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CronScaleJobs?: Array<CronScaleJob>
  /**
   * <p>定时伸缩策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScaleStrategy?: string
  /**
   * <p>定时停止的配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduledAction?: ScheduledAction
  /**
   * <p>实例列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  PodList?: Array<string>
  /**
   * <p>Pod列表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Pods?: Pod
  /**
   * <p>Pod列表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodInfos?: Array<Pod>
  /**
   * <p>服务限速限流相关配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceLimit?: ServiceLimit
  /**
   * <p>是否开启模型的加速, 仅对StableDiffusion(动态加速)格式的模型有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelTurboEnable?: boolean
  /**
   * <p>挂载</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeMount?: VolumeMount
  /**
   * <p>推理代码信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InferCodeInfo?: InferCodeInfo
  /**
   * <p>服务的启动命令</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Command?: string
  /**
   * <p>开启TIONE内网访问外部设置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceEIP?: ServiceEIP
  /**
   * <p>服务端口，默认为8501</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServicePort?: number
  /**
   * <p>服务的优雅退出时限。单位为秒，默认值为30，最小为1</p>
   */
  TerminationGracePeriodSeconds?: number
  /**
   * <p>服务实例停止前执行的命令，执行完毕或执行时间超过优雅退出时限后实例结束</p>
   */
  PreStopCommand?: Array<string>
  /**
   * <p>是否启用grpc端口</p>
   */
  GrpcEnable?: boolean
  /**
   * <p>健康探针</p>
   */
  HealthProbe?: HealthProbe
  /**
   * <p>滚动更新配置</p>
   */
  RollingUpdate?: RollingUpdate
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST、ROLE时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>批量数据盘挂载配置</p>
   */
  VolumeMounts?: Array<VolumeMount>
  /**
   * <p>调度策略 [binpack] 优先占满整机，尽量避免碎卡（默认值）[spread] 优先分散在各个节点，确保服务高可用</p>
   */
  SchedulingStrategy?: string
  /**
   * <p>服务实际运行的节点数</p>
   */
  NodeCount?: number
  /**
   * <p>推理模板Id</p><p>参数格式：推理模板 ID</p>
   */
  InferTemplateId?: string
}

/**
 * 可选执行记录的元信息；同一模型在不同执行记录中的模型下标可以不同
 */
export interface ComparisonTaskOption {
  /**
   * 执行记录ID
   */
  TaskId?: string
  /**
   * 该执行记录所属的逻辑任务ID
   */
  MainTaskId?: string
  /**
   * 是该 TaskId 中的模型下标，从 0 开始 同一模型在不同 execution 中的下标可以不同，前端必须原样回传，不能跨 execution 复用 与其它接口响应中从 1 开始的 ModelIndex 不是同一口径
   */
  ModelIndex?: number
  /**
   * 该执行记录中这个下标对应的模型身份
   */
  Model?: ComparisonModelIdentity
  /**
   * 评测类别，QUALITY 为效果评测、EFFICIENCY 为性能评测
   */
  Category?: string
  /**
   * 该执行记录使用的评测模板ID
   */
  EvaluationTemplateId?: string
  /**
   * 评测模板名称快照，查不到时为空，由前端退回展示模板ID
   */
  EvaluationTemplateName?: string
  /**
   * 任务名称
   */
  TaskName?: string
  /**
   * 执行记录结束时间
   */
  EndTime?: string
  /**
   * 逻辑任务内的执行序号，从 1 开始
   */
  ExecutionSeq?: number
}

/**
 * 数据配置
 */
export interface DataConfig {
  /**
   * <p>映射路径</p>
   */
  MappingPath?: string
  /**
   * <p>存储用途，用于标识该数据配置中数据的使用场景。</p><p>枚举值：</p><ul><li>BUILTIN_CODE： 内置代码</li><li>BUILTIN_DATA： 内置数据</li><li>BUILTIN_MODEL： 内置模型</li><li>USER_DATA： 用户数据</li><li>USER_CODE： 用户代码</li><li>USER_MODEL： 用户模型</li><li>OUTPUT： 训练输出</li><li>DEFAULT： 其他</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceUsage?: string
  /**
   * <p>存储类型，各取值对应的数据结构见下方枚举值说明。</p><p>枚举值：</p><ul><li>DATASET： 数据集，填 DataSetSource</li><li>COS： COS 对象存储，填 COSSource；仅 Train 支持</li><li>COSFS： COS 挂载（COSFS），填 COSSource</li><li>CFS： CFS 文件存储，填 CFSSource</li><li>CFSTurbo： CFSTurbo 文件存储，填 CFSSource；兼容历史字段 CFSTurboSource；仅 Train 支持</li><li>GooseFS： GooseFS 实例，填 GooseFSSource</li><li>GooseFSx： GooseFSx 实例，填 GooseFSSource</li><li>HDFS： HDFS 存储，填 HDFSSource；仅 Train 支持</li><li>LOCAL_DISK： 本地磁盘，填 LocalDiskSource</li><li>HOST_PATH： 宿主机路径，填 HostPathSource</li><li>PUBLIC_DATA_SOURCE： 公有云数据源，填 PublicDataSource</li><li>CLOUD_PREMIUM： 高性能云硬盘（CBS），填 CBSSource，需指定 VolumeSizeInGB；仅 Notebook 支持</li><li>CLOUD_SSD： SSD 云硬盘（CBS），填 CBSSource，需指定 VolumeSizeInGB；仅 Notebook 支持</li><li>FREE： 免费云硬盘（CBS），填 CBSSource；仅 Notebook 支持</li><li>CFS_TURBO： CFSTurbo 文件存储，填 CFSSource；仅 Notebook 支持</li><li>BUILTIN_DATASET： 平台内置数据集，填 DataSetSource</li><li>PRELOAD_FILE： 预加载文件，填 PreloadFileSource</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceType?: string
  /**
   * <p>来自数据集的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSetSource?: DataSetConfig
  /**
   * <p>来自cos的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  COSSource?: CosPathInfo
  /**
   * <p>来自CFS的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CFSSource?: CFSConfig
  /**
   * <p>来自HDFS的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HDFSSource?: HDFSConfig
  /**
   * <p>配置GooseFS的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GooseFSSource?: GooseFS
  /**
   * <p>配置TurboFS的数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CFSTurboSource?: CFSTurbo
  /**
   * <p>来自本地磁盘的信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalDiskSource?: LocalDisk
  /**
   * <p>CBS配置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CBSSource?: CBSConfig
  /**
   * <p>主机路径信息</p>
   */
  HostPathSource?: HostPath
  /**
   * <p>公有云数据源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicDataSource?: PublicDataSourceFS
  /**
   * <p>预加载文件</p>
   */
  PreloadFileSource?: PreloadFileSource
  /**
   * <p>goosefsx client id</p>
   */
  GooseFSxClientClusterId?: string
  /**
   * <p>是否是只读存储</p>
   */
  ReadOnly?: boolean
}

/**
 * Notebook资源参数
 */
export interface ResourceConf {
  /**
   * <p>cpu 处理器资源, 单位为1/1000核 (for预付费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu?: number
  /**
   * <p>memory 内存资源, 单位为1M (for预付费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory?: number
  /**
   * <p>gpu Gpu卡资源，单位为1/100卡，例如GpuType=T4时，1 Gpu = 1/100 T4卡 (for预付费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gpu?: number
  /**
   * <p>GpuType 卡类型，参考资源组上对应的卡类型。eg: H800,A800,A100,T4,P4,V100等 (for预付费)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuType?: string
  /**
   * <p>计算规格 (for后付费)，可选值如下：<br>TI.S.LARGE.POST: 4C8G<br>TI.S.2XLARGE16.POST:  8C16G<br>TI.S.2XLARGE32.POST:  8C32G<br>TI.S.4XLARGE32.POST:  16C32G<br>TI.S.4XLARGE64.POST:  16C64G<br>TI.S.6XLARGE48.POST:  24C48G<br>TI.S.6XLARGE96.POST:  24C96G<br>TI.S.8XLARGE64.POST:  32C64G<br>TI.S.8XLARGE128.POST : 32C128G<br>TI.GN10.2XLARGE40.POST: 8C40G V100<em>1<br>TI.GN10.5XLARGE80.POST:  18C80G V100</em>2<br>TI.GN10.10XLARGE160.POST :  32C160G V100<em>4<br>TI.GN10.20XLARGE320.POST :  72C320G V100</em>8<br>TI.GN7.8XLARGE128.POST: 32C128G T4<em>1<br>TI.GN7.10XLARGE160.POST: 40C160G T4</em>2<br>TI.GN7.20XLARGE320.POST: 80C320G T4*4</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: string
  /**
   * <p>规格模版id</p>
   */
  SpecTemplateId?: string
}

/**
 * DescribeAggregatedMetricsOutputFile返回参数结构体
 */
export interface DescribeAggregatedMetricsOutputFileResponse {
  /**
   * 聚合指标对比结果下载链接
   */
  DownloadURL?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 评测前处理步骤详情
 */
export interface PreProcessDetail {
  /**
   * 结果
   */
  Result?: string
  /**
   * 错误信息
   */
  Error?: string
}

/**
 * PushTrainingMetrics返回参数结构体
 */
export interface PushTrainingMetricsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 镜像 CLS SearchLogInfos
 */
export interface ClsSearchLogInfos {
  /**
   * 日志主题 ID
   */
  TopicId?: string
  /**
   * 日志存储生命周期
   */
  Period?: number
  /**
   * 透传本次接口返回的 Context 值
   */
  Context?: string
}

/**
 * DescribeSubjectiveEvaluationOutputs返回参数结构体
 */
export interface DescribeSubjectiveEvaluationOutputsResponse {
  /**
   * 下载链接
   */
  EvaluationCosUrl?: string
  /**
   * 评测名称
   */
  Name?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEvaluationDatasetMetrics请求参数结构体
 */
export interface DescribeEvaluationDatasetMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 数据集-指标配置ID
   */
  DatasetMetricsId?: string
}

/**
 * 基线对比中某个评测项下的可选指标
 */
export interface BaselineComparisonMetricOption {
  /**
   * 指标名称
   */
  Name?: string
  /**
   * 指标单位，基线对比中恒为空：基线只保存指标名、值和上下偏差 性能指标的单位按既有约定包含在指标名中，例如 "TTFT(s)"，前端从指标名读取
   */
  Unit?: string
  /**
   * 恒为 true：可用指标即默认选中的指标，与所在评测集是否被默认选中无关 这样用户手工切到非共同评测集时前端仍有默认指标可用
   */
  DefaultSelected?: boolean
}

/**
 * 模型性能评测容量探测模式配置
 */
export interface CapacityProbingConfig {
  /**
   * 测试方式，取值为 `BY_DURATION`（按时间）或 `BY_REQUEST_COUNT`（按请求数量）
   */
  TestMethod?: string
  /**
   * 起始并发数
   */
  StartConcurrency?: number
  /**
   * 递增步长
   */
  ConcurrencyIncrement?: number
  /**
   * 梯度时长（秒），每个梯度持续的时间
   */
  StepDurationInSeconds?: number
  /**
   * 输入长度（Token 数）
   */
  InputTokenNumber?: number
  /**
   * 输出长度（Token 数）
   */
  OutputTokenNumber?: number
  /**
   * 预热配置
   */
  WarmupConfig?: WarmupConfig
  /**
   * 终止条件
   */
  StoppingCondition?: EvaluationStoppingCondition
  /**
   * 发送策略，`WAITING` 表示等待 worker 收到响应，`CONTINUOUS` 表示不等待持续发送
   */
  SendingStrategy?: string
  /**
   * 目标 TPM，单位为万 TPM，例如 20 表示 200000 TPM
   */
  TargetTPM?: number
  /**
   * TPM 探测比例，例如 [0.5, 0.75, 1, 1.2] 表示探测达到 50%、75%、100%、120% 目标 TPM 时的性能表现
   */
  TPMProbeRatios?: Array<number>
  /**
   * 达到目标 TPM 后的持续压测时长（秒）
   */
  TargetTPMInSeconds?: number
}

/**
 * 类型NotebookDetail
 */
export interface NotebookDetail {
  /**
   * <p>notebook  ID</p>
   */
  Id?: string
  /**
   * <p>notebook 名称</p>
   */
  Name?: string
  /**
   * <p>生命周期脚本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifecycleScriptId?: string
  /**
   * <p>Pod-Name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PodName?: string
  /**
   * <p>Update-Time</p>
   */
  UpdateTime?: string
  /**
   * <p>是否访问公网</p>
   */
  DirectInternetAccess?: boolean
  /**
   * <p>预付费专用资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>标签配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>是否自动停止</p>
   */
  AutoStopping?: boolean
  /**
   * <p>其他GIT存储库，最多3个，单个<br>长度不超过512字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdditionalCodeRepoIds?: Array<string>
  /**
   * <p>自动停止时间，单位小时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutomaticStopTime?: number
  /**
   * <p>资源配置</p>
   */
  ResourceConf?: ResourceConf
  /**
   * <p>默认GIT存储库，长度不超过512字符</p>
   */
  DefaultCodeRepoId?: string
  /**
   * <p>训练输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>是否上报日志</p>
   */
  LogEnable?: boolean
  /**
   * <p>日志配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogConfig?: LogConfig
  /**
   * <p>VPC ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * <p>子网ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * <p>任务状态</p>
   */
  Status?: string
  /**
   * <p>运行时长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimeInSeconds?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>训练开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>计费状态，eg：BILLING计费中，ARREARS_STOP欠费停止，NOT_BILLING不在计费中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeStatus?: string
  /**
   * <p>是否ROOT权限</p>
   */
  RootAccess?: boolean
  /**
   * <p>计贺金额信息，eg:2.00元/小时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfos?: Array<string>
  /**
   * <p>存储卷大小 （单位时GB，最小10GB，必须是10G的倍数）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSizeInGB?: number
  /**
   * <p>失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>计算资源付费模式 (- PREPAID：预付费，即包年包月 - POSTPAID_BY_HOUR：按小时后付费)</p>
   */
  ChargeType?: string
  /**
   * <p>后付费资源规格说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceTypeAlias?: string
  /**
   * <p>预付费资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>存储的类型。取值包含：<br>    FREE:        预付费的免费存储<br>    CLOUD_PREMIUM： 高性能云硬盘<br>    CLOUD_SSD： SSD云硬盘<br>    CFS:     CFS存储，包含NFS和turbo</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceType?: string
  /**
   * <p>CFS存储的配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceCFS?: CFSConfig
  /**
   * <p>数据配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataConfigs?: Array<DataConfig>
  /**
   * <p>notebook 信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>数据源来源，eg：WeData_HDFS</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSource?: string
  /**
   * <p>镜像信息</p>
   */
  ImageInfo?: ImageInfo
  /**
   * <p>镜像类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageType?: string
  /**
   * <p>SSH配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SSHConfig?: SSHConfig
  /**
   * <p>GooseFS存储配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeSourceGooseFS?: GooseFS
  /**
   * <p>告警信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Warnings?: Array<Warning>
  /**
   * <p>子用户ID</p>
   */
  SubUin?: string
  /**
   * <p>调度节点ID</p>
   */
  ResourceGroupInstanceId?: string
  /**
   * <p>子用户名称</p>
   */
  SubUinName?: string
  /**
   * <p>任务实例创建时间</p>
   */
  JobCreateTime?: string
  /**
   * <p>Appid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>自定义环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Envs?: Array<EnvVar>
  /**
   * <p>自定义端口暴露</p>
   */
  ExposePortConfig?: ExposePortConfig
  /**
   * <p>系统盘信息</p>
   */
  SystemDiskConfig?: SystemDiskConfig
  /**
   * <p>项目ID</p>
   */
  TiProjectId?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>Isaac Sim GUI 配置</p>
   */
  IsaacSimConfig?: IsaacSimConfig
  /**
   * <p>运行记录列表</p>
   */
  RunRecords?: Array<NotebookRunRecord>
  /**
   * <p>最后操作者信息</p>
   */
  LatestOperatorInfo?: OperatorInfo
  /**
   * <p>Worker配置</p>
   */
  WorkerConfig?: WorkerConfig
  /**
   * <p>是否有 worker 实例</p>
   */
  HasWorkerInstance?: boolean
  /**
   * <p>错误标题说明</p>
   */
  FailureTitle?: string
  /**
   * <p>发生错误的实例 ID</p>
   */
  FailureInstanceIds?: Array<string>
  /**
   * <p>开发机调度策略</p>
   */
  SchedulePolicy?: NotebookSchedulePolicy
  /**
   * <p>开始排队时间</p>
   */
  StartScheduleTime?: string
  /**
   * <p>资源供应属性</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
}

/**
 * DescribeTrainingTaskPods返回参数结构体
 */
export interface DescribeTrainingTaskPodsResponse {
  /**
   * pod名称列表
   */
  PodNames?: Array<string>
  /**
   * 数量
   */
  TotalCount?: number
  /**
   * pod详细信息
   */
  PodInfoList?: Array<PodInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDataSource返回参数结构体
 */
export interface DeleteDataSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型加速任务
 */
export interface ModelAccelerateTask {
  /**
   * 模型加速任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccTaskId?: string
  /**
   * 模型加速任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelAccTaskName?: string
  /**
   * 模型ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelId?: string
  /**
   * 模型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelName?: string
  /**
   * 模型版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelVersion?: string
  /**
   * 模型来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelSource?: string
  /**
   * 优化级别
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptimizationLevel?: string
  /**
   * 任务状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStatus?: string
  /**
   * input节点个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInputNum?: number
  /**
   * input节点信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInputInfos?: Array<ModelInputInfo>
  /**
   * GPU型号
注意：此字段可能返回 null，表示取不到有效值。
   */
  GPUType?: string
  /**
   * 计费模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * 加速比
注意：此字段可能返回 null，表示取不到有效值。
   */
  Speedup?: string
  /**
   * 模型输入cos路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelInputPath?: CosPathInfo
  /**
   * 模型输出cos路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelOutputPath?: CosPathInfo
  /**
   * 错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * 算法框架
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlgorithmFramework?: string
  /**
   * 排队个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitNumber?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 任务进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskProgress?: number
  /**
   * 模型格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelFormat?: string
  /**
   * 模型Tensor信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TensorInfos?: Array<string>
  /**
   * 模型专业参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  HyperParameter?: HyperParameter
  /**
   * 加速引擎版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccEngineVersion?: string
  /**
   * 标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * 优化模型是否已保存到模型仓库
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsSaved?: boolean
  /**
   * SAVED_MODEL保存时配置的签名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelSignature?: string
  /**
   * 是否是QAT模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  QATModel?: boolean
  /**
   * 加速引擎对应的框架版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameworkVersion?: string
  /**
   * 模型版本ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelVersionId?: string
  /**
   * 资源组id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * 资源组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
}

/**
 * Pod信息展示
 */
export interface Pod {
  /**
   * <p>pod名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>pod的唯一id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uid?: string
  /**
   * <p>服务付费模式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * <p>pod的状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Phase?: string
  /**
   * <p>pod的IP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IP?: string
  /**
   * <p>pod的创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>容器列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Containers?: Container
  /**
   * <p>容器列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContainerInfos?: Array<Container>
  /**
   * <p>容器调用信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrossTenantENIInfo?: CrossTenantENIInfo
  /**
   * <p>实例的状态信息</p>
   */
  Status?: string
  /**
   * <p>实例的开始调度时间</p>
   */
  StartScheduleTime?: string
  /**
   * <p>实例状态的补充信息</p>
   */
  Message?: string
  /**
   * <p>当前实例所在的节点 IP</p>
   */
  NodeIP?: string
  /**
   * <p>当前实例所在节点id</p>
   */
  NodeId?: string
  /**
   * <p>当时实例所属资源组 id</p>
   */
  ResourceGroupId?: string
  /**
   * <p>资源组名称</p>
   */
  ResourceGroupName?: string
  /**
   * <p>实例的资源占用信息</p>
   */
  ResourceInfo?: ResourceInfo
}

/**
 * CreateEvaluationDatasetMetrics请求参数结构体
 */
export interface CreateEvaluationDatasetMetricsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * ID指标和数据集
   */
  DatasetMetricsId?: string
  /**
   * 该数据集包含的指标配置
   */
  UserMetrics?: Array<EvaluationMetricConfig>
}

/**
 * DescribeSubjectiveEvaluations返回参数结构体
 */
export interface DescribeSubjectiveEvaluationsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 评测列表
   */
  Evaluations?: Array<SubjectiveEvaluation>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteMountLimit返回参数结构体
 */
export interface DeleteMountLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 存储额外配置
 */
export interface StorageExtraConf {
  /**
   * <p>cfs的存储类型<br>  // HP:通用性能型<br>  // SD:通用标准型<br>  // TP:turbo性能型<br>  // TB:turbo标准型<br>  // THP:吞吐型</p>
   */
  CFSStorageType?: string
  /**
   * <p>cfs的协议</p>
   */
  CFSProtocol?: string
}

/**
 * DescribePlatformImages请求参数结构体
 */
export interface DescribePlatformImagesRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤器,  Name支持ImageId/ImageName/SupportDataPipeline/AllowSaveAllContent/ImageRange，其中ImageRange支持枚举值Train,Inference,Notebook
   */
  Filters?: Array<Filter>
  /**
   * 偏移信息
   */
  Offset?: number
  /**
   * 返回数量, 默认100
   */
  Limit?: number
}

/**
 * Evaluation
 */
export interface SubjectiveEvaluation {
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>评测名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>进度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
  /**
   * <p>状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>计费与资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * <p>计费与资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>计费与资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resources?: ResourceInfo
  /**
   * <p>资源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: string
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCode?: string
  /**
   * <p>计费信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingInfo?: string
  /**
   * <p>计费状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessStatus?: string
  /**
   * <p>评测的模型列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<EvalModel>
  /**
   * <p>评测集</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Datasets?: Array<SimpleCFSConfig>
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>资源组类型</p>
   */
  ResourceGroupSWType?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>单副本下的实例数，仅在部署类型为DIST时生效，默认1</p>
   */
  InstancePerReplicas?: number
  /**
   * <p>Uin</p>
   */
  Uin?: string
  /**
   * <p>SubUin</p>
   */
  SubUin?: string
  /**
   * <p>SubUinName</p>
   */
  SubUinName?: string
  /**
   * <p>Region</p>
   */
  Region?: string
  /**
   * <p>后付费资源信息</p>
   */
  InstanceTypeAlias?: string
  /**
   * <p>已运行时长（秒）</p>
   */
  DurationInSeconds?: number
  /**
   * <p>估算剩余时长<br>如果EndTime存在且不为空，则 DurationInSeconds := time.Now() - StartTime<br>否则为估算剩余时长</p>
   */
  RemainingDurationInSeconds?: number
  /**
   * <p>评测进度详情</p>
   */
  Events?: Array<ObjevalEvent>
  /**
   * <p>模型第一个评测集完成的时间</p>
   */
  FirstCompletionTime?: string
  /**
   * 逻辑任务 ID；CAM / 标签资源 ID，规则与 TaskId 一致
   */
  MainTaskId?: string
  /**
   * 逻辑任务内的执行序号，从 1 开始
   */
  ExecutionSeq?: number
  /**
   * 本次 execution 进入终态的时间，RFC3339；未终态时为空
   */
  EndTime?: string
  /**
   * 是否为该逻辑任务下最新 execution（冗余展示字段）
   */
  IsLatest?: boolean
  /**
   * 同逻辑任务下全部 execution 摘要；仅当列表请求 DetailLevel 为 RECORD_BRIEF 时返回，按 ExecutionSeq 降序（最新在前）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionRecords?: Array<ExecutionRecord>
  /**
   * <p>资源供应属性；SupplyType: TIDE 潮汐 / SPOT 竞价 / 空</p>
   */
  ResourceSupplyAttribute?: ResourceSupplyAttribute
  /**
   * 资源所属工作空间 ID，默认空间为 "0"
   */
  TiProjectId?: string
}

/**
 * 独立容器网络配置
 */
export interface ContainerNetworkConfig {
  /**
   * <p>是否开启独立容器网络</p>
   */
  Enabled?: boolean
  /**
   * <p>容器网段，IPv4 私有地址段标准 CIDR；开启时必填</p>
   */
  ContainerCidr?: string
  /**
   * <p>RDMA 网段，IPv4 私有地址段标准 CIDR</p>
   */
  RdmaCidr?: string
  /**
   * <p>RDMA 网卡（RDMA 设备名，如 mlx5_0）</p>
   */
  RdmaDeviceList?: Array<string>
  /**
   * <p>新字段：容器网段配置列表，最多 10 条；非空时以此为准，ContainerCidr 仅为兼容旧调用方保留</p>
   */
  ContainerCidrConfigList?: Array<ContainerCidrConfig>
}

/**
 * DescribeUploadedAggregatedMetricsConfig返回参数结构体
 */
export interface DescribeUploadedAggregatedMetricsConfigResponse {
  /**
   * 聚合指标配置情况
   */
  AggregatedMetricConfigs?: Array<AggregatedMetricConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeObjectiveEvaluations请求参数结构体
 */
export interface DescribeObjectiveEvaluationsRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
  /**
   * 过滤
   */
  Filters?: Array<Filter>
  /**
   * Offset
   */
  Offset?: number
  /**
   * Limit
   */
  Limit?: number
  /**
   * 标签过滤
   */
  TagFilters?: Array<TagFilter>
  /**
   * 列表返回粒度 todo(wenxinglai): 后端目前仅校验 DetailLevel；RECORD_BRIEF / RECORD_DETAIL 的差异化返回暂未实现 空字符串或 `NONE`：仅返回每个逻辑任务的 latest execution（默认） `RECORD_BRIEF`：同时返回 ExecutionRecords `RECORD_DETAIL`：同时返回评测详情（TODO：暂未实现，预留枚举值）
   */
  DetailLevel?: string
}

/**
 * CreateEvaluationTemplate返回参数结构体
 */
export interface CreateEvaluationTemplateResponse {
  /**
   * <p>评测模板ID</p>
   */
  EvaluationTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 聚合指标配置
 */
export interface AggregatedMetricConfig {
  /**
   * 聚合指标配置Id
   */
  AggregatedMetricConfigId?: string
  /**
   * 聚合指标配置名称
   */
  Name?: string
  /**
   * 聚合指标
   */
  AggregatedMetrics?: Array<AggregatedMetric>
}

/**
 * 开发机单次运行记录
 */
export interface NotebookRunRecord {
  /**
   * <p>执行ID (Job 实例ID)</p>
   */
  InstanceId?: string
  /**
   * <p>运行开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>停止原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StopReason?: string
  /**
   * <p>Job 状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
}

/**
 * DescribeDataSource返回参数结构体
 */
export interface DescribeDataSourceResponse {
  /**
   * 数据源信息
   */
  DataSourceInfo?: DataSourceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopTrainingTask请求参数结构体
 */
export interface StopTrainingTaskRequest {
  /**
   * 训练任务ID
   */
  Id: string
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
}

/**
 * 模型性能评测配置
 */
export interface PerformanceEvaluationConfig {
  /**
   * <p>性能评测配置名称</p>
   */
  Name?: string
  /**
   * <p>性能评测模式</p>
   */
  Mode?: string
  /**
   * <p>多并发模式配置</p>
   */
  ConcurrencyTestConfig?: ConcurrencyTestConfig
  /**
   * <p>容量探测配置</p>
   */
  CapacityProbeConfig?: CapacityProbingConfig
  /**
   * <p>指标名列表</p>
   */
  ObservedMetrics?: Array<string>
  /**
   * <p>评测集</p>
   */
  EvaluationSet?: EvaluationSet
  /**
   * <p>评测集来源</p>
   */
  DatasetSource?: string
  /**
   * <p>Tokenizer路径</p>
   */
  TokenizerPath?: string
  /**
   * <p>推理超参</p>
   */
  InferenceParams?: string
  /**
   * CLS 日志数据回放模式配置 【后端校验】Mode = LOG_REPLAY 时必填
   */
  LogReplayConfig?: LogReplayConfig
}
