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
 * ParseConnector请求参数结构体
 */
export interface ParseConnectorRequest {
  /**
   * 资源id
   */
  ResourceId: string
  /**
   * 资源版本
   */
  VersionId: number
  /**
   * 空间
   */
  WorkSpaceId?: string
}

/**
 * 复制作业单条明细结果
 */
export interface CopyJobResult {
  /**
   * 原作业id
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId: string
  /**
   * 原作业名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobName: string
  /**
   * 新作业名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetJobName: string
  /**
   * 新作业id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetJobId: string
  /**
   * 失败时候的信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message: string
  /**
   * 0 成功  -1 失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result: number
  /**
   * 目标集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName: string
  /**
   * 目标集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId: string
  /**
   * 作业类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobType: number
}

/**
 * Sql Gateway 返回Result结构类型
 */
export interface StatementResult {
  /**
   * 返回结果列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<ResultColumn>
  /**
   * 格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  RowFormat?: string
  /**
   * 结果值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ResultData>
}

/**
 * CreateResource请求参数结构体
 */
export interface CreateResourceRequest {
  /**
   * <p>资源位置</p>
   */
  ResourceLoc: ResourceLoc
  /**
   * <p>资源类型。目前只支持 JAR，取值为 1</p>
   */
  ResourceType: number
  /**
   * <p>资源描述</p>
   */
  Remark?: string
  /**
   * <p>资源名称</p>
   */
  Name?: string
  /**
   * <p>资源版本描述</p>
   */
  ResourceConfigRemark?: string
  /**
   * <p>目录ID</p>
   */
  FolderId?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * ModifyFolder请求参数结构体
 */
export interface ModifyFolderRequest {
  /**
   * 只有移动文件夹的场景必填，如果是批量移动作业的场景，非必填。
   */
  SourceFolderId?: string
  /**
   * 如需拖拽文件夹，需传入目标文件夹ID
   */
  TargetFolderId?: string
  /**
   * 如需修改文件夹名，需传入FolderName字段
   */
  FolderName?: string
  /**
   * 文件夹类型，0是任务文件夹，1是依赖文件夹
   */
  FolderType?: number
  /**
   * 批量移动的作业serial id 列表
   */
  SourceJobIds?: Array<string>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * DescribeJobSubmissionLog返回参数结构体
 */
export interface DescribeJobSubmissionLogResponse {
  /**
   * <p>日志搜索的游标，需要搜索更多时透传这个值</p>
   */
  Cursor?: string
  /**
   * <p>是否返回了所有的日志记录</p>
   */
  ListOver?: boolean
  /**
   * <p>作业启动的requestId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobRequestId?: string
  /**
   * <p>该时间段内符合关键字的所有的作业实例列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobInstanceList?: Array<JobInstanceForSubmissionLog>
  /**
   * <p>废弃，请使用LogContentList</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogList?: Array<string>
  /**
   * <p>日志列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogContentList?: Array<LogContent>
  /**
   * <p>分页偏移</p>
   */
  Offset?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteJobs请求参数结构体
 */
export interface DeleteJobsRequest {
  /**
   * 作业Id列表
   */
  JobIds: Array<string>
  /**
   * 工作空间Id
   */
  WorkSpaceId?: string
  /**
   * 作业名称列表
   */
  JobNames?: Array<string>
}

/**
 * ModifyWorkSpace请求参数结构体
 */
export interface ModifyWorkSpaceRequest {
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId: string
  /**
   * <p>待修改的工作空间名称</p>
   */
  WorkSpaceName?: string
  /**
   * <p>待修改的工作空间备注</p>
   */
  Description?: string
  /**
   * <p>可替换标签</p>
   */
  ReplaceTags?: Array<Tag>
  /**
   * <p>需删除标签</p>
   */
  DeleteTags?: Array<DeletedTag>
}

/**
 * ModifyJob返回参数结构体
 */
export interface ModifyJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMetaTable返回参数结构体
 */
export interface ModifyMetaTableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateJobConfig返回参数结构体
 */
export interface CreateJobConfigResponse {
  /**
   * <p>作业配置版本号</p>
   */
  Version?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateResourceConfig返回参数结构体
 */
export interface CreateResourceConfigResponse {
  /**
   * <p>资源版本ID</p>
   */
  Version?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateJobConfig请求参数结构体
 */
export interface CreateJobConfigRequest {
  /**
   * <p>作业Id</p>
   */
  JobId: string
  /**
   * <p>主类</p>
   */
  EntrypointClass?: string
  /**
   * <p>主类入参，需要区分下Sql作业配置，Jar作业配置，Python作业配置，具体参考下面的示例值</p>
   */
  ProgramArgs?: string
  /**
   * <p>备注</p>
   */
  Remark?: string
  /**
   * <p>资源引用数组</p>
   */
  ResourceRefs?: Array<ResourceRef>
  /**
   * <p>作业默认并行度</p>
   */
  DefaultParallelism?: number
  /**
   * <p>系统参数</p>
   */
  Properties?: Array<Property>
  /**
   * <p>1: 作业配置达到上限之后，自动删除可删除的最早版本</p>
   */
  AutoDelete?: number
  /**
   * <p>作业使用的 COS 存储桶名</p>
   */
  COSBucket?: string
  /**
   * <p>是否采集作业日志</p>
   */
  LogCollect?: boolean
  /**
   * <p>JobManager规格</p>
   */
  JobManagerSpec?: number
  /**
   * <p>TaskManager规格</p>
   */
  TaskManagerSpec?: number
  /**
   * <p>CLS日志集ID</p>
   */
  ClsLogsetId?: string
  /**
   * <p>CLS日志主题ID</p>
   */
  ClsTopicId?: string
  /**
   * <p>日志采集类型 2：CLS；3：COS</p>
   */
  LogCollectType?: number
  /**
   * <p>pyflink作业运行时使用的python版本</p>
   */
  PythonVersion?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>日志级别</p>
   */
  LogLevel?: string
  /**
   * <p>Oceanus 平台恢复作业开关 1:开启 -1: 关闭</p>
   */
  AutoRecover?: number
  /**
   * <p>类日志级别</p>
   */
  ClazzLevels?: Array<ClazzLevel>
  /**
   * <p>是否打开专家模式</p>
   */
  ExpertModeOn?: boolean
  /**
   * <p>专家模式的配置</p>
   */
  ExpertModeConfiguration?: ExpertModeConfiguration
  /**
   * <p>trace链路</p>
   */
  TraceModeOn?: boolean
  /**
   * <p>trace链路配置</p>
   */
  TraceModeConfiguration?: TraceModeConfiguration
  /**
   * <p>checkpoint保留个数</p>
   */
  CheckpointRetainedNum?: number
  /**
   * <p>算子拓扑图</p>
   */
  JobGraph?: JobGraph
  /**
   * <p>es索引名称</p>
   */
  EsServerlessIndex?: string
  /**
   * <p>es索引空间</p>
   */
  EsServerlessSpace?: string
  /**
   * <p>flink版本</p>
   */
  FlinkVersion?: string
  /**
   * <p>JobManager cpu</p>
   */
  JobManagerCpu?: number
  /**
   * <p>JobManager 内存</p>
   */
  JobManagerMem?: number
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>TaskManager cpu</p>
   */
  TaskManagerCpu?: number
  /**
   * <p>TaskManager 内存</p>
   */
  TaskManagerMem?: number
  /**
   * <p>0=默认使用老的 1=使用新的</p>
   */
  UseOldSystemConnector?: number
  /**
   * <p>压缩参数</p>
   */
  ProgramArgsAfterGzip?: string
  /**
   * <p>checkpoint 超时时间</p><p>单位：秒</p>
   */
  CheckpointTimeoutSecond?: number
  /**
   * <p>checkpoint 间隔时间</p><p>单位：秒</p>
   */
  CheckpointIntervalSecond?: number
  /**
   * <p>变量替换模式</p><p>枚举值：</p><ul><li>0： 表变量替换</li><li>1： SQL全局变量替换</li></ul><p>默认值：1</p>
   */
  VariableReplaceMode?: number
  /**
   * <p>user</p>
   */
  OperatorName?: string
  /**
   * <p>配置更新范围 0=全量(默认) 1=仅开发 2=仅运维</p>
   */
  ConfigScope?: number
  /**
   * <p>状态桶名字</p>
   */
  StateCOSBucket?: string
  /**
   * <p>Session集群SerialId</p>
   */
  SessionClusterSerialId?: string
  /**
   * <p>增量作业调度间隔(秒)</p>
   */
  ScheduleInterval?: number
}

/**
 * 集群的版本相关信息
 */
export interface ClusterVersion {
  /**
   * 集群的Flink版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  Flink?: string
  /**
   * 集群支持的Flink版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportedFlink?: Array<string>
  /**
   * jdk支持版本
   */
  JdkSupportVersion?: Array<FlinkJdkVersion>
}

/**
 * DescribeTreeJobs返回参数结构体
 */
export interface DescribeTreeJobsResponse {
  /**
   * <p>父节点ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId?: string
  /**
   * <p>当前文件夹ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>当前文件夹名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>当前文件夹下的作业列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobSet?: Array<TreeJobSets>
  /**
   * <p>迭代子目录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<DescribeTreeJobsRsp>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CopyJobs请求参数结构体
 */
export interface CopyJobsRequest {
  /**
   * 复制明细列表
   */
  JobItems: Array<CopyJobItem>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
  /**
   * 目标工作空间 SerialId
   */
  TargetWorkspaceId?: string
}

/**
 * CopyJobs返回参数结构体
 */
export interface CopyJobsResponse {
  /**
   * 成功条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 失败条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailCount?: number
  /**
   * 结果列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  CopyJobsResults?: Array<CopyJobResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateConnector返回参数结构体
 */
export interface CreateConnectorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TriggerJobSavepoint请求参数结构体
 */
export interface TriggerJobSavepointRequest {
  /**
   * <p>作业 SerialId</p>
   */
  JobId: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * 日志查询的每行日志信息
 */
export interface LogContent {
  /**
   * 日志内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Log: string
  /**
   * 毫秒级时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time: number
  /**
   * 日志组Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PkgId: string
  /**
   * 日志Id，在日志组范围里唯一
   */
  PkgLogId: number
  /**
   * 日志所属的容器名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContainerName: string
}

/**
 * 作业运行时信息
 */
export interface JobRuntimeInfo {
  /**
   * 运行信息的key，目前支持：TaskManagers：taskmanager pod 列表； StreamGraph：作业对应的 StreamGraph；SubTasks：作业的 subtask 列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 运行信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * ClusterBucketInfo 结构
 */
export interface ClusterBucketInfo {
  /**
   * <p>桶唯一id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * <p>集群id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: number
  /**
   * <p>桶名字</p>
   */
  Bucket?: string
  /**
   * <p>桶类型</p><p>枚举值：</p><ul><li>0： 普通桶</li><li>1： 加速桶</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketType?: number
  /**
   * <p>鉴权类型</p><p>枚举值：</p><ul><li>0： 不鉴权</li><li>1： 鉴权</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthMode?: number
  /**
   * <p>是否默认属性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsDefault?: number
  /**
   * <p>桶状态</p><p>枚举值：</p><ul><li>1： 正常</li><li>0： 禁用</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>作业数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobCount?: number
  /**
   * <p>地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>创建时间</p><p>参数格式：yyyy-MM-dd HH:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：yyyy-MM-dd HH:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
}

/**
 * ScaleOceanusCluster请求参数结构体
 */
export interface ScaleOceanusClusterRequest {
  /**
   * <p>集群ID</p>
   */
  ClusterId: string
  /**
   * <p>集群的目标CU，需大于12CU，并且集群CU需要满足 12 + 7*n (n&gt;=0)</p>
   */
  NewCU: number
  /**
   * <p>扩容集群或者缩容集群</p><p>枚举值：</p><ul><li>ScaleDown： 缩容集群</li><li>ScaleUp： 扩容集群</li></ul><p>默认值：ScaleUp</p>
   */
  ScaleMode?: string
}

/**
 * 事件信息
 */
export interface JobEventInfo {
  /**
   * 异常事件总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorEventTotal?: number
}

/**
 * DescribeWorkSpaceUsers返回参数结构体
 */
export interface DescribeWorkSpaceUsersResponse {
  /**
   * 空间用户列表
   */
  RoleAuths?: Array<RoleAuth>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 专家模式  计算节点的配置信息
 */
export interface NodeConfig {
  /**
   * Node ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * Node parallelism
注意：此字段可能返回 null，表示取不到有效值。
   */
  Parallelism?: number
  /**
   * Slot sharing group
注意：此字段可能返回 null，表示取不到有效值。
   */
  SlotSharingGroup?: string
  /**
   * Configuration properties
注意：此字段可能返回 null，表示取不到有效值。
   */
  Configuration?: Array<Property>
  /**
   * 节点的状态ttl配置, 多个用 ; 分割
注意：此字段可能返回 null，表示取不到有效值。
   */
  StateTTL?: string
}

/**
 * 工作空间详情
 */
export interface WorkSpaceSetItem {
  /**
   * <p>工作空间 SerialId</p>
   */
  SerialId?: string
  /**
   * <p>用户 APPID</p>
   */
  AppId?: number
  /**
   * <p>主账号 UIN</p>
   */
  OwnerUin?: string
  /**
   * <p>创建者 UIN</p>
   */
  CreatorUin?: string
  /**
   * <p>工作空间名称</p>
   */
  WorkSpaceName?: string
  /**
   * <p>区域</p>
   */
  Region?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>1 未初始化 2 可用  -1 已删除</p>
   */
  Status?: number
  /**
   * <p>工作空间描述</p>
   */
  Description?: string
  /**
   * <p>工作空间包含集群信息</p>
   */
  ClusterGroupSetItem?: Array<ClusterGroupSetItem>
  /**
   * <p>工作空间角色的信息</p>
   */
  RoleAuth?: Array<RoleAuth>
  /**
   * <p>工作空间成员数量</p>
   */
  RoleAuthCount?: number
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobsCount?: number
  /**
   * <p>空间标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
}

/**
 * DescribeJobConfigs请求参数结构体
 */
export interface DescribeJobConfigsRequest {
  /**
   * 作业Id
   */
  JobId: string
  /**
   * 作业配置版本
   */
  JobConfigVersions?: Array<number | bigint>
  /**
   * 偏移量，默认0
   */
  Offset?: number
  /**
   * 分页大小，默认20，最大100
   */
  Limit?: number
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * true 表示只展示草稿
   */
  OnlyDraft?: boolean
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * StopJobs请求参数结构体
 */
export interface StopJobsRequest {
  /**
   * 批量停止作业的描述信息
   */
  StopJobDescriptions: Array<StopJobDescription>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * Sql Gateway返回Column类型
 */
export interface ResultColumn {
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 本地类型描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalType?: LogicalType
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
}

/**
 * CreateMetaDatabase请求参数结构体
 */
export interface CreateMetaDatabaseRequest {
  /**
   * 无
   */
  CatalogId: number
  /**
   * 库名
   */
  DatabaseName: string
  /**
   * 备注
   */
  Comment?: string
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * setats类型
 */
export interface Setats {
  /**
   * <p>setats serialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SetatsSerialId?: string
  /**
   * <p>1  // 停止<br>2  // 运行中<br>3  // 初始化中<br>4  // 扩容中<br>5  // Warehoouse未配置<br>6  // Warehoouse配置中<br>7  // 重启中<br>-2 // 已删除(集群被销毁时更新为此状态)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>setats warehouse</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Warehouse?: Warehouse
  /**
   * <p>setats master 机器规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MasterInfo?: SetatsCvmInfo
  /**
   * <p>setats worker规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkerInfo?: SetatsCvmInfo
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>自动续费</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenewFlag?: number
  /**
   * <p>过期时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>过期时间 秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecondsUntilExpiry?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>manager url</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ManagerUrl?: string
  /**
   * <p>隔离时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsolatedTime?: string
  /**
   * <p>Setats集群自己的id</p>
   */
  OwnerClusterGroupSerialId?: string
  /**
   * <p>setats 集群类型</p>
   */
  Type?: number
  /**
   * <p>Setats UI url</p>
   */
  SetatsUiUrl?: string
  /**
   * <p>setats镜像版本</p>
   */
  ImageVersion?: string
  /**
   * <p>类型：0 公网，1 内网</p><p>枚举值：</p><ul><li>0： 公网</li><li>1： 内网</li></ul><p>默认值：0</p>
   */
  WebUIType?: number
  /**
   * <p>Setats集群名字</p>
   */
  Name?: string
  /**
   * <p>Setats集群描述</p>
   */
  Remark?: string
  /**
   * <p>集群隔离时间，0为7天，1为15天</p>
   */
  IsolationPolicyVersion?: number
  /**
   * <p>安全组信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>网络信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CCNs?: Array<CCN>
  /**
   * <p>挂靠的宿主集群</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterGroupSerialId?: string
}

/**
 * 自定义树结构出参作业列表
 */
export interface TreeJobSets {
  /**
   * <p>作业Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * <p>作业名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>作业类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobType?: number
  /**
   * <p>作业占用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCu?: number
  /**
   * <p>作业状态 启动或者停止或者暂停</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>0:代表没开启调优任务，1:开启智能调优，2:代表定时调优</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScalingType?: number
  /**
   * <p>RunningCpu</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCpu?: number
  /**
   * <p>RunningMem</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningMem?: number
  /**
   * <p>sql</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DecodeSqlCode?: string
  /**
   * <p>发布版本配置id</p>
   */
  PublishedJobConfigId?: number
  /**
   * <p>完整的文件夹路径，仅在平铺模式下返回</p>
   */
  FolderPath?: string
}

/**
 * 资源详细描述
 */
export interface ResourceItem {
  /**
   * 资源ID
   */
  ResourceId?: string
  /**
   * 资源名称
   */
  Name?: string
  /**
   * 资源类型
   */
  ResourceType?: number
  /**
   * 资源位置
   */
  ResourceLoc?: ResourceLoc
  /**
   * 资源地域
   */
  Region?: string
  /**
   * 应用ID
   */
  AppId?: number
  /**
   * 主账号Uin
   */
  OwnerUin?: string
  /**
   * 子账号Uin
   */
  CreatorUin?: string
  /**
   * 资源创建时间
   */
  CreateTime?: string
  /**
   * 资源最后更新时间
   */
  UpdateTime?: string
  /**
   * 资源的资源版本ID
   */
  LatestResourceConfigVersion?: number
  /**
   * 资源备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * 版本个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionCount?: number
  /**
   * 关联作业数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefJobCount?: number
  /**
   * 作业运行状态
   */
  IsJobRun?: number
  /**
   * 文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 工作空间ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceId?: number
  /**
   * 分状态统计关联作业数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefJobStatusCountSet?: Array<RefJobStatusCountItem>
  /**
   * 连接器名称
   */
  Connector?: string
  /**
   * 连接器版本
   */
  ConnectorVersion?: string
  /**
   * 连接方式
   */
  ConnectionMethod?: string
  /**
   * connector关联的资源id
   */
  RelatedResourceId?: string
  /**
   * 图标
   */
  Icon?: string
  /**
   * 连接器中文名
   */
  ConnectorName?: string
  /**
   * 连接器官网链接
   */
  ConnectorUrl?: string
}

/**
 * 依赖作业分状态计数信息
 */
export interface RefJobStatusCountItem {
  /**
   * 作业状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobStatus?: number
  /**
   * 作业数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
}

/**
 * RunSqlGatewayStatement请求参数结构体
 */
export interface RunSqlGatewayStatementRequest {
  /**
   * <p>集群ID</p>
   */
  ClusterId: string
  /**
   * <p>需要执行的sql，需要对其进行base64编译后传入</p>
   */
  Sql: string
  /**
   * <p>Sql Gateway会话ID，可不填，如果不填则会自动创建一个会话ID，每个会话ID都有一个存活时间，测试环境为10分钟，线上默认是30分钟</p>
   */
  SessionId?: string
}

/**
 * DescribeFolder返回参数结构体
 */
export interface DescribeFolderResponse {
  /**
   * folder id
   */
  FolderId?: string
  /**
   * folder name
   */
  FolderName?: string
  /**
   * 父文件夹id
   */
  ParentId?: string
  /**
   * 文件夹类型
   */
  FolderType?: number
  /**
   * workspace id
   */
  WorkSpaceId?: string
  /**
   * 子文件夹信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubFolderInfo?: Array<SubFolderInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyConnector请求参数结构体
 */
export interface ModifyConnectorRequest {
  /**
   * 空间
   */
  WorkSpaceId: string
  /**
   * connector ID
   */
  ConnectorResourceId: string
  /**
   * 资源id
   */
  ResourceId?: string
  /**
   * 资源版本
   */
  VersionId?: number
  /**
   * 连接器名称
   */
  Connector?: string
  /**
   * 连接方式
   */
  ConnectionMethod?: string
}

/**
 * setats disk
 */
export interface SetatsDisk {
  /**
   * <p>磁盘类型<br>CLOUD_BSSD<br>CLOUD_SSD<br>CLOUD_HSSD<br>CLOUD_PREMIUM</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskType?: string
  /**
   * <p>磁盘大小</p><p>单位：GB</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskSize?: number
}

/**
 * 资源位置描述
 */
export interface ResourceLoc {
  /**
   * 资源位置的存储类型，目前只支持1:COS
   */
  StorageType: number
  /**
   * 描述资源位置的json
   */
  Param: ResourceLocParam
}

/**
 * RenewOceanusCluster返回参数结构体
 */
export interface RenewOceanusClusterResponse {
  /**
   * <p>参数值success代表操作执行成功</p>
   */
  TaskExecResult?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云联网描述信息
 */
export interface CCN {
  /**
   * <p>私有网络 ID</p>
   */
  VpcId?: string
  /**
   * <p>子网 ID</p>
   */
  SubnetId?: string
  /**
   * <p>云联网 ID，如 ccn-rahigzjd</p>
   */
  CcnId?: string
}

/**
 * DescribeWorkSpaces请求参数结构体
 */
export interface DescribeWorkSpacesRequest {
  /**
   * 偏移量，默认 0
   */
  Offset?: number
  /**
   * 1 按照创建时间降序排序(默认) 2.按照创建时间升序排序，3. 按照状态降序排序 4. 按照状态升序排序 默认为0
   */
  OrderType?: number
  /**
   * 请求的集群数量，默认 20
   */
  Limit?: number
  /**
   * 过滤规则
   */
  Filters?: Array<Filter>
}

/**
 * 资源被Job 引用信息
 */
export interface ResourceRefJobInfo {
  /**
   * Job id
   */
  JobId?: string
  /**
   * Job配置版本
   */
  JobConfigVersion?: number
  /**
   * 资源版本
   */
  ResourceVersion?: number
}

/**
 * CreateOceanusCluster返回参数结构体
 */
export interface CreateOceanusClusterResponse {
  /**
   * <p>创建的集群ID</p><p>参数格式：cluster-xxx</p>
   */
  ClusterId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTreeResources请求参数结构体
 */
export interface DescribeTreeResourcesRequest {
  /**
   * 筛选条件字段
   */
  Filters?: Array<Filter>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
  /**
   * 分页游标
   */
  Offset?: number
  /**
   * 单页显示数
   */
  Limit?: number
}

/**
 * DescribeResourceConfigs返回参数结构体
 */
export interface DescribeResourceConfigsResponse {
  /**
   * 资源配置描述数组
   */
  ResourceConfigSet?: Array<ResourceConfigItem>
  /**
   * 资源配置数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 变量信息列表
 */
export interface VariableItem {
  /**
   * <p>变量id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * <p>变量名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>变量值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * <p>变量值类型</p><p>枚举值：</p><ul><li>0： 自定义变量</li><li>1： 凭据值</li></ul>
   */
  ValueType?: number
  /**
   * <p>凭据所在地域</p>
   */
  SecretRegion?: string
  /**
   * <p>凭据名称</p>
   */
  SecretName?: string
  /**
   * <p>凭据版本</p>
   */
  SecretVersionId?: string
  /**
   * <p>变量值是否隐藏</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>变量描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>变量创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>变量创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
}

/**
 * DescribeClusters请求参数结构体
 */
export interface DescribeClustersRequest {
  /**
   * <p>按照一个或者多个集群 ID 查询，每次请求的集群上限为 100</p>
   */
  ClusterIds?: Array<string>
  /**
   * <p>偏移量，默认 0</p>
   */
  Offset?: number
  /**
   * <p>请求的集群数量，默认 20，最大值 100</p>
   */
  Limit?: number
  /**
   * <p>集群信息结果排序规则，1 按时间降序，2 按照时间升序，3  按照状态排序</p>
   */
  OrderType?: number
  /**
   * <p>过滤规则</p><ul><li>Name<br>  按照集群的名字进行模糊查询。例如：测试<br>  类型： String<br>  必选： 否</li></ul>
   */
  Filters?: Array<Filter>
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * CreateWorkSpace返回参数结构体
 */
export interface CreateWorkSpaceResponse {
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多可用区支持备区域
 */
export interface SlaveZone {
  /**
   * vpc
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 子网
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 区
注意：此字段可能返回 null，表示取不到有效值。
   */
  Zone?: string
}

/**
 * CreateJob返回参数结构体
 */
export interface CreateJobResponse {
  /**
   * <p>作业Id</p>
   */
  JobId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteResources返回参数结构体
 */
export interface DeleteResourcesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVariables请求参数结构体
 */
export interface DescribeVariablesRequest {
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * DescribeJobRuntimeInfo返回参数结构体
 */
export interface DescribeJobRuntimeInfoResponse {
  /**
   * <p>作业运行时信息</p>
   */
  JobRuntimeInfo?: Array<JobRuntimeInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 停止作业的描述信息
 */
export interface StopJobDescription {
  /**
   * <p>作业Id</p>
   */
  JobId: string
  /**
   * <p>停止类型，1 停止 2 暂停</p>
   */
  StopType: number
  /**
   * <p>实例id</p>
   */
  JobInstanceSerialId?: string
}

/**
 * CreateFolder请求参数结构体
 */
export interface CreateFolderRequest {
  /**
   * 新建文件夹名
   */
  FolderName: string
  /**
   * 新建文件夹的父目录ID（根目录为"root"）
   */
  ParentId: string
  /**
   * 文件夹类型，0是任务文件夹，1是依赖文件夹
   */
  FolderType?: number
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * DeleteJobConfigs返回参数结构体
 */
export interface DeleteJobConfigsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SqlGateway配置信息
 */
export interface SqlGatewayItem {
  /**
   * <p>唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * <p>Flink内核版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlinkVersion?: string
  /**
   * <p>状态，1.停止 2. 开启中 3. 开启 4. 开启失败 5. 停止中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>引用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceRefs?: Array<GatewayRefItem>
  /**
   * <p>Cu规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CuSpec?: number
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
   * <p>配置参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<Property>
  /**
   * <p>Cpu</p>
   */
  Cpu?: number
  /**
   * <p>Mem</p>
   */
  Mem?: number
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>session id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionClusterId?: string
  /**
   * <p>pg用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PgUser?: string
  /**
   * <p>协议</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Endpoints?: Array<SqlGatewayEndpoint>
}

/**
 * DeleteTableConfig请求参数结构体
 */
export interface DeleteTableConfigRequest {
  /**
   * <p>作业ID</p>
   */
  JobId: string
  /**
   * <p>调试作业ID</p>
   */
  DebugId: number
  /**
   * <p>表名</p>
   */
  TableName: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * 描述Savepoint信息
 */
export interface Savepoint {
  /**
   * <p>主键</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: number
  /**
   * <p>状态 1: Active; 2: Expired; 3: InProgress; 4: Failed; 5: Timeout</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: number
  /**
   * <p>路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>大小</p><p>单位：Byte</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * <p>快照类型 1: savepoint；2: checkpoint；3: cancelWithSavepoint</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordType?: number
  /**
   * <p>运行作业实例的顺序 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobRuntimeId?: number
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>固定超时时间</p><p>单位：毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timeout?: number
  /**
   * <p>快照 serialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * <p>耗时</p><p>单位：毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeConsuming?: number
  /**
   * <p>快照路径状态 1：可用；2：不可用；</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathStatus?: number
  /**
   * <p>Flink版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlinkVersion?: string
  /**
   * <p>CheckPoint是否增量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsIncremental?: string
  /**
   * <p>checkpoint 大小</p><p>单位：Byte</p>
   */
  CheckpointSize?: number
}

/**
 * 自定义树结构遍历子节点
 */
export interface DescribeTreeJobsRsp {
  /**
   * 父节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId?: string
  /**
   * 当前文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 当前文件夹名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 当前文件夹下的作业集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobSet?: Array<TreeJobSets>
  /**
   * 迭代子目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<DescribeTreeJobsRsp>
  /**
   * 请求ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestId?: string
  /**
   * attach-000
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageAttach?: string
  /**
   * bool
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasMore?: boolean
}

/**
 * CreateConnector请求参数结构体
 */
export interface CreateConnectorRequest {
  /**
   * 资源id
   */
  ResourceId: string
  /**
   * 空间
   */
  WorkSpaceId: string
  /**
   * 资源版本
   */
  VersionId: number
  /**
   * 连接器名称
   */
  Connector: string
  /**
   * 连接方式
   */
  ConnectionMethod: string
}

/**
 * DeleteTableConfig返回参数结构体
 */
export interface DeleteTableConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SlotSharingGroup的规格描述
 */
export interface SlotSharingGroupSpec {
  /**
   * 适用的cpu
注意：此字段可能返回 null，表示取不到有效值。
   */
  CPU: number
  /**
   * 默认为b, 支持单位有 b, kb, mb, gb
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeapMemory: string
  /**
   * 默认为b, 支持单位有 b, kb, mb, gb
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffHeapMemory?: string
  /**
   * 默认为b, 支持单位有 b, kb, mb, gb
注意：此字段可能返回 null，表示取不到有效值。
   */
  ManagedMemory?: string
}

/**
 * 标签
 */
export interface Tag {
  /**
   * 标签键
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagKey?: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue?: string
}

/**
 * GetMetaTable返回参数结构体
 */
export interface GetMetaTableResponse {
  /**
   * 元数据表唯一标识
   */
  SerialId?: string
  /**
   * 目录名
   */
  Catalog?: string
  /**
   * 库名
   */
  Database?: string
  /**
   * 表名
   */
  Table?: string
  /**
   * 建表语句,使用 Base64 编码。
例如
Q1JFQVRFIFRBQkxFIGRhdGFnZW5fc291cmNlX3RhYmxlICggCiAgICBpZCBJTlQsIAogICAgbmFtZSBTVFJJTkcgCikgV0lUSCAoCidjb25uZWN0b3InPSdkYXRhZ2VuJywKJ3Jvd3MtcGVyLXNlY29uZCcgPSAnMScKKTs=
   */
  DDL?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RecentInstance
 */
export interface RecentInstance {
  /**
   * <p>实例id</p>
   */
  JobInstanceId?: number
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>1： 创建</li><li>2： 运行中</li><li>3： 部署中</li><li>4： 完成</li><li>5： 故障</li><li>6： 停止</li><li>-1： 历史</li></ul>
   */
  Status?: number
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  StopTime?: string
}

/**
 * FetchSqlGatewayStatementResult返回参数结构体
 */
export interface FetchSqlGatewayStatementResultResponse {
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: Array<string>
  /**
   * <p>返回类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultType?: string
  /**
   * <p>是否DQL结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsQueryResult?: boolean
  /**
   * <p>结果类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultKind?: string
  /**
   * <p>结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Results?: StatementResult
  /**
   * <p>下一次请求的uri</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextResultUri?: string
  /**
   * <p>jobId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobID?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVariables返回参数结构体
 */
export interface DescribeVariablesResponse {
  /**
   * ["x","y"]
   */
  VariableSet?: Array<VariableItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Flink Job 运行图的点信息
 */
export interface JobGraphNode {
  /**
   * 节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * 节点描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
  /**
   * 节点名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 节点并行度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Parallelism: number
}

/**
 * ModifyMetaTable请求参数结构体
 */
export interface ModifyMetaTableRequest {
  /**
   * <p>集群唯一id</p>
   */
  ClusterId: string
  /**
   * <p>元数据表唯一id</p>
   */
  TableId: string
  /**
   * <p>SQL</p><p>参数格式：base64加密</p>
   */
  SqlCode: string
  /**
   * <p>Flink版本</p>
   */
  FlinkVersion: string
  /**
   * <p>空间唯一id</p>
   */
  WorkSpaceId: string
  /**
   * <p>备注</p>
   */
  Remark: string
}

/**
 * CreateWorkSpace请求参数结构体
 */
export interface CreateWorkSpaceRequest {
  /**
   * <p>工作空间名称</p>
   */
  WorkSpaceName: string
  /**
   * <p>项目空间备注</p>
   */
  Description?: string
  /**
   * <p>空间标签</p>
   */
  Tags?: Array<Tag>
}

/**
 * DeleteResourceConfigs请求参数结构体
 */
export interface DeleteResourceConfigsRequest {
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
  /**
   * <p>资源版本数组</p>
   */
  ResourceConfigVersions: Array<number | bigint>
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * DescribeJobSavepoint返回参数结构体
 */
export interface DescribeJobSavepointResponse {
  /**
   * <p>快照列表总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalNumber?: number
  /**
   * <p>快照列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Savepoint?: Array<Savepoint>
  /**
   * <p>进行中的快照列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningSavepoint?: Array<Savepoint>
  /**
   * <p>进行中的快照列表总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningTotalNumber?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteFolders请求参数结构体
 */
export interface DeleteFoldersRequest {
  /**
   * 需删除的文件夹唯一ID
   */
  FolderIds: Array<string>
  /**
   * 文件夹类型，0是任务文件夹，1是依赖文件夹
   */
  FolderType?: number
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * DeleteWorkSpace请求参数结构体
 */
export interface DeleteWorkSpaceRequest {
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId: string
}

/**
 * DescribeJobRuntimeInfo请求参数结构体
 */
export interface DescribeJobRuntimeInfoRequest {
  /**
   * <p>作业ID</p>
   */
  JobId: string
  /**
   * <p>工作空间ID</p>
   */
  WorkSpaceId: string
  /**
   * <p>作业运行信息 key</p>
   */
  IncludeInfo: Array<string>
  /**
   * <p>实例id</p>
   */
  JobInstanceSerialId?: string
}

/**
 * DescribeWorkSpaces返回参数结构体
 */
export interface DescribeWorkSpacesResponse {
  /**
   * 空间详情列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceSetItem?: Array<WorkSpaceSetItem>
  /**
   * 空间总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 需要删除的Tag数据结构
 */
export interface DeletedTag {
  /**
   * <p>tag key名字</p>
   */
  TagKey?: string
}

/**
 * Gateway引用资源信息
 */
export interface GatewayRefItem {
  /**
   * 空间唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId: string
  /**
   * 资源唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId: string
  /**
   * 版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version: number
  /**
   * 引用类型，0:用户资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: number
}

/**
 * CreateOceanusCluster请求参数结构体
 */
export interface CreateOceanusClusterRequest {
  /**
   * <p>集群名称</p><p>入参限制：支持1-50个英文、汉字、数字、连接线-或下划线_</p>
   */
  ClusterName: string
  /**
   * <p>地域Id，可通过地域管理系统<a href="https://cloud.tencent.com/document/api/1596/77930"> DescribeRegions</a>查询Product参数设置 oceanus</p>
   */
  RegionId: number
  /**
   * <p>可用区Id，可通过地域管理系统<a href="https://cloud.tencent.com/document/api/1596/77929"> DescribeZones</a>查询<br>Product参数设置 oceanus</p>
   */
  ZoneId: number
  /**
   * <p>FlinkUI访问密码</p><p>用户名与密码将用于登录查看作业的 Flink UI 界面，集群用户名:admin</p>
   */
  LoginPassword: string
  /**
   * <p>流计算通过 VPC 和弹性网卡来访问同地域中的其他云产品资源，并需要占用一定的子网 IP 数量，请确保所选子网的可用 IP 数量充足 如现有网络不符合您的要求，请前往 VPC 控制台<a href="https://console.cloud.tencent.com/vpc/vpc?rid=undefined">新建私有网络</a> 或 <a href="https://console.cloud.tencent.com/vpc/subnet?rid=undefined">新建子网</a></p>
   */
  VpcDescriptions: Array<VPCDescription>
  /**
   * <p>流计算使用对象存储 COS 来保存作业的 checkpoint、jar 包、或投递日志等，如本地域无可用存储桶，请前往<a href="https://console.cloud.tencent.com/cos5">对象存储控制台</a>新建 为了保证您的正常使用，对应COS的生命周期配置请参考<a href="https://cloud.tencent.com/document/product/436/33417?from=console_document_search">文档</a></p>
   */
  DefaultCOSBucket: string
  /**
   * <p>集群CU数， 12 CU 是流计算的最小计算资源和计费单位，1CU 包含1个 CPU 和 4GB 内存。 当CU数大于等于 48 时，减免管理节点费用。</p>
   */
  CU?: number
  /**
   * <p>集群描述</p><p>入参限制：支持1-50个英文、汉字、数字、连接线-或下划线_</p>
   */
  Remark?: string
  /**
   * <p>购买时长，以月为单位</p><p>取值范围：[1, 48]</p>
   */
  Period?: number
  /**
   * <p>集群计费类型</p><p>枚举值：</p><ul><li>PREPAID： 包年包月</li><li>POSTPAID_BY_SECOND： 按量计费</li></ul><p>默认值：POSTPAID_BY_SECOND</p>
   */
  InstanceChargeType?: string
  /**
   * <p>集群类型</p><p>枚举值：</p><ul><li>MULTI_AZ_CLUSTER： 多可用区集群</li></ul>
   */
  ClusterType?: string
  /**
   * <p>自动续费标识</p><p>枚举值：</p><ul><li>NOTIFY_AND_MANUAL_RENEW： 通知并手动续费</li><li>NOTIFY_AND_AUTO_RENEW： 通知并自动续费</li><li>DISABLE_NOTIFY_AND_MANUAL_RENEW： 不通知并不自动续费</li></ul><p>默认值：NOTIFY_AND_MANUAL_RENEW</p><p>InstanceChargeType设置PREPAID时，对应包年包月集群，需要设置自动续费标识，按量计费集群不需要设置</p>
   */
  RenewFlag?: string
  /**
   * <p>Flink UI访问类型设置</p><p>枚举值：</p><ul><li>NetworkAccess_INTERNAL： 内网访问</li><li>NetworkAccess_EXTERNAL： 公网访问</li></ul><p>默认值：NetworkAccess_EXTERNAL</p>
   */
  FlinkWebUINetworkAccessType?: string
  /**
   * <p>多可用区VPC</p>
   */
  SlaveVpcDescriptions?: Array<SlaveVpcDescriptions>
  /**
   * <p>核心内存比值，只支持 [0，2，4，8]</p>
   */
  CUMemory?: number
}

/**
 * CreateResource返回参数结构体
 */
export interface CreateResourceResponse {
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源版本</p>
   */
  Version?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源引用
 */
export interface ResourceRefLatest {
  /**
   * <p>资源id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * <p>版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: number
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>1： Main资源</li><li>2： 依赖资源</li><li>3： python文件</li><li>4： 数据文件</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>1： 活跃</li><li>-2： 删除</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>空间id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>资源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
}

/**
 * DescribeSystemResources请求参数结构体
 */
export interface DescribeSystemResourcesRequest {
  /**
   * 需要查询的资源ID数组
   */
  ResourceIds?: Array<string>
  /**
   * 偏移量，仅当设置 Limit 参数时有效
   */
  Offset?: number
  /**
   * 条数限制，默认返回 20 条
   */
  Limit?: number
  /**
   * 查询资源配置列表， 如果不填写，返回该 ResourceIds.N 下所有作业配置列表
   */
  Filters?: Array<Filter>
  /**
   * 集群ID
   */
  ClusterId?: string
  /**
   * 查询对应Flink版本的内置connector
   */
  FlinkVersion?: string
  /**
   * 空间
   */
  WorkSpaceId?: string
}

/**
 * CreateFolder返回参数结构体
 */
export interface CreateFolderResponse {
  /**
   * 新建文件夹的唯一ID
   */
  FolderId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResources返回参数结构体
 */
export interface DescribeResourcesResponse {
  /**
   * 资源详细信息集合
   */
  ResourceSet?: Array<ResourceItem>
  /**
   * 总数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 作业启动详情
 */
export interface RunJobDescription {
  /**
   * <p>作业Id</p>
   */
  JobId: string
  /**
   * <p>运行类型，1：启动，2：恢复</p>
   */
  RunType: number
  /**
   * <p>兼容旧版 SQL 类型作业启动参数：指定数据源消费起始时间点（建议传值）<br>保证参数为 LATEST、EARLIEST、T+Timestamp （例:T1557394288000）</p>
   */
  StartMode?: string
  /**
   * <p>当前作业的某个版本<br>（不传默认为非草稿的作业版本）</p>
   */
  JobConfigVersion?: number
  /**
   * <p>Savepoint路径</p>
   */
  SavepointPath?: string
  /**
   * <p>Savepoint的Id</p>
   */
  SavepointId?: string
  /**
   * <p>使用历史版本系统依赖</p>
   */
  UseOldSystemConnector?: boolean
  /**
   * <p>自定义时间戳</p>
   */
  CustomTimestamp?: number
  /**
   * <p>timestamp; latest-offset;  earliest-offset; 任选一种</p>
   */
  KafkaScanMode?: string
  /**
   * <p>变量</p>
   */
  RuntimeVars?: Array<RuntimeVar>
}

/**
 * 多可用区VPC
 */
export interface SlaveVpcDescriptions {
  /**
   * <p>私有网络ID</p>
   */
  VpcId: string
  /**
   * <p>子网ID</p>
   */
  SubnetId: string
  /**
   * <p>用户AppId</p>
   */
  AppId?: number
  /**
   * <p>用户UIN</p>
   */
  OwnerUin?: string
}

/**
 * DescribeResourceRelatedJobs返回参数结构体
 */
export interface DescribeResourceRelatedJobsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 关联作业信息
   */
  RefJobInfos?: Array<ResourceRefJobInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SqlGateway返回LogicalType类型
 */
export interface LogicalType {
  /**
   * <p>类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>是否允许为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NullAble?: boolean
  /**
   * <p>长度</p><p>单位：字符数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Length?: number
}

/**
 * 解析Connector
 */
export interface Connectors {
  /**
   * 连接方式
   */
  ConnectionMethod?: string
  /**
   * 连接器名称
   */
  Connector?: string
  /**
   * 是否已经被使用
   */
  Existed?: boolean
}

/**
 * DescribeClusters返回参数结构体
 */
export interface DescribeClustersResponse {
  /**
   * <p>集群总数</p>
   */
  TotalCount?: number
  /**
   * <p>集群列表</p>
   */
  ClusterSet?: Array<Cluster>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckConnectorName返回参数结构体
 */
export interface CheckConnectorNameResponse {
  /**
   * 是否存在
   */
  Exists?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源引用参数
 */
export interface ResourceRef {
  /**
   * 资源ID
   */
  ResourceId: string
  /**
   * 资源版本
   */
  Version: number
  /**
   * 0-引用 JAR 程序包，1-主程序包，2-引用配置文件，3-Python程序包，4-Python数据文件
   */
  Type: number
}

/**
 * DescribeSystemResources返回参数结构体
 */
export interface DescribeSystemResourcesResponse {
  /**
   * 资源详细信息集合
   */
  ResourceSet?: Array<SystemResourceItem>
  /**
   * 总数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * {
"Clazz": "c1", // java类全路径
"Level": "WARN" // 日志级别  TRACE，DEBUG、INFO、WARN、ERROR
}
 */
export interface ClazzLevel {
  /**
   * java类全路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Clazz: string
  /**
   * 日志级别  TRACE，DEBUG、INFO、WARN、ERROR
注意：此字段可能返回 null，表示取不到有效值。
   */
  Level: string
}

/**
 * 混合计费
 */
export interface SubEks {
  /**
   * 集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * cu数
注意：此字段可能返回 null，表示取不到有效值。
   */
  CuNum?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 状态描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusDesc?: string
  /**
   * 运行cu
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCu?: number
  /**
   * 总的CPU
   */
  TotalCpu?: number
  /**
   * 总的内存
   */
  TotalMem?: number
  /**
   * 运行的CPU
   */
  RunningCpu?: number
  /**
   * 运行的内存
   */
  RunningMem?: number
}

/**
 * 空间和集群绑定关系
 */
export interface WorkSpaceClusterItem {
  /**
   * 集群 ID
   */
  ClusterGroupId: number
  /**
   * 集群 SerialId
   */
  ClusterGroupSerialId: string
  /**
   * 集群名称
   */
  ClusterName: string
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId: string
  /**
   * 工作空间名称
   */
  WorkSpaceName: string
  /**
   * 绑定状态  2 绑定 1  解除绑定
   */
  Status: number
  /**
   * 项目ID
   */
  ProjectId: number
  /**
   * 项目ID string类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdStr: string
}

/**
 * CheckSavepoint请求参数结构体
 */
export interface CheckSavepointRequest {
  /**
   * <p>作业 id</p>
   */
  JobId: string
  /**
   * <p>快照资源 id</p>
   */
  SerialId: string
  /**
   * <p>快照类型 1: savepoint；2: checkpoint；3: cancelWithSavepoint</p>
   */
  RecordType: number
  /**
   * <p>快照路径，目前只支持 cos 路径</p>
   */
  SavepointPath: string
  /**
   * <p>工作空间 id</p>
   */
  WorkSpaceId: string
}

/**
 * DeleteJobConfigs请求参数结构体
 */
export interface DeleteJobConfigsRequest {
  /**
   * <p>作业ID</p>
   */
  JobId: string
  /**
   * <p>作业配置版本数组</p>
   */
  JobConfigVersions: Array<number | bigint>
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>配置更新范围 0=全量(默认) 1=仅开发 2=仅运维</p><p>取值范围：[0, 2]</p>
   */
  ConfigScope?: number
}

/**
 * RenewOceanusCluster请求参数结构体
 */
export interface RenewOceanusClusterRequest {
  /**
   * <p>集群ID</p><p>参数格式：cluster-xxx</p>
   */
  ClusterId: string
  /**
   * <p>续费的时长，单位为月，只支持包年包月集群</p><p>取值范围：[1, 36]</p>
   */
  Period: number
}

/**
 * {
  "Rate": "0.01",  ///如1%转换为0.01
  "Operator":  "1:OUT,2:IN_AND_OUT,3:IN"  ///如1%转换为0.01 
}
Operator
算子ID顺序配置，可以对每个算子配置IN、OUT、IN_AND_OUT三个值，分别表示采集输入数据、采集输出数据、同时采集输入和输出数据，配置示例:
 */
export interface TraceModeConfiguration {
  /**
   * 如1%转换为0.01
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rate?: string
  /**
   * 按照算子ID顺序配置，可以对每个算子配置IN、OUT、IN_AND_OUT三个值，分别表示采集输入数据、采集输出数据、同时采集输入和输出数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
}

/**
 * CreateMetaTable返回参数结构体
 */
export interface CreateMetaTableResponse {
  /**
   * <p>表Id</p>
   */
  TableId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunJobs请求参数结构体
 */
export interface RunJobsRequest {
  /**
   * <p>批量启动作业的描述信息</p>
   */
  RunJobDescriptions: Array<RunJobDescription>
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * DeleteWorkSpace返回参数结构体
 */
export interface DeleteWorkSpaceResponse {
  /**
   * 是否删除
   */
  Delete?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * hadoopYarn资源信息
 */
export interface HadoopYarnItem {
  /**
   * <p>ClusterGroupSerialId</p>
   */
  ClusterGroupSerialId: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>1： 停止</li><li>2： 开启中</li><li>3： 启动</li><li>4： 开启失败</li><li>5： 停止中</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: number
  /**
   * <p>cpu</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu: number
  /**
   * <p>mem</p>
   */
  Mem?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>配置文件内容</p>
   */
  Config?: string
  /**
   * <p>CreatorUin</p>
   */
  CreatorUin?: string
}

/**
 * TriggerJobSavepoint返回参数结构体
 */
export interface TriggerJobSavepointResponse {
  /**
   * <p>是否成功</p>
   */
  SavepointTrigger?: boolean
  /**
   * <p>错误消息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * <p>快照路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinalSavepointPath?: string
  /**
   * <p>快照 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SavepointId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 树状结构资源对象
 */
export interface TreeResourceItem {
  /**
   * 资源ID
   */
  ResourceId: string
  /**
   * 资源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 资源类型
   */
  ResourceType: number
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark: string
  /**
   * 文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName: string
  /**
   * 目录ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId: string
  /**
   * 分状态统计关联作业数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefJobStatusCountSet?: Array<RefJobStatusCountItem>
}

/**
 * HiveMetastoreInfo
 */
export interface HiveMetastoreInfo {
  /**
   * <p>hms serialId</p>
   */
  HiveMetastoreSerialId?: string
  /**
   * <p>集群SerialId</p>
   */
  ClusterGroupSerialId?: string
  /**
   * <p>状态枚举</p><p>枚举值：</p><ul><li>3： 运行中</li><li>1： 初始化中</li><li>2： 部署中</li><li>-2： 已删除</li></ul>
   */
  Status?: number
  /**
   * <p>使用核数</p><p>单位：cu</p>
   */
  Cpu?: number
  /**
   * <p>使用内存资源</p><p>单位：GB</p>
   */
  MemGB?: number
  /**
   * <p>副本数</p>
   */
  Replica?: number
  /**
   * <p>hms 访问uri</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HiveUri?: string
  /**
   * <p>命名空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HiveNamespace?: string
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
   * <p>Warehouse地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HiveMetastoreWarehouseDir?: string
  /**
   * <p>高级参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: Array<Property>
}

/**
 * DeleteJobs返回参数结构体
 */
export interface DeleteJobsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 系统配置属性
 */
export interface Property {
  /**
   * 系统配置的Key
   */
  Key: string
  /**
   * 系统配置的Value
   */
  Value: string
}

/**
 * Flink Job 运行图的边信息
 */
export interface JobGraphEdge {
  /**
   * 边的起始节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source: number
  /**
   * 边的目标节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Target: number
}

/**
 * CreateMetaTable请求参数结构体
 */
export interface CreateMetaTableRequest {
  /**
   * <p>Catalog Id</p>
   */
  CatalogId: number
  /**
   * <p>库Id</p>
   */
  DatabaseId: number
  /**
   * <p>建表语句</p><p>参数格式：需要base64加密</p>
   */
  SqlCode: string
  /**
   * <p>备注</p>
   */
  Comment?: string
  /**
   * <p>集群id</p>
   */
  ClusterId?: string
  /**
   * <p>引用资源</p>
   */
  ResourceRefs?: Array<ResourceRef>
  /**
   * <p>Flink版本</p>
   */
  FlinkVersion?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>异步id</p>
   */
  AsyncTaskId?: string
}

/**
 * RunSqlGatewayStatement返回参数结构体
 */
export interface RunSqlGatewayStatementResponse {
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: Array<string>
  /**
   * <p>会话id，若入参未传，则返回自动创建的会话id，若入参已经传递，则返回值与原传入值一致</p>
   */
  SessionId?: string
  /**
   * <p>返回执行id，可以根据该执行id和会话id获取执行结果</p>
   */
  OperationHandleId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 系统资源返回值
 */
export interface SystemResourceItem {
  /**
   * 资源ID
   */
  ResourceId?: string
  /**
   * 资源名称
   */
  Name?: string
  /**
   * 资源类型。1 表示 JAR 包，目前只支持该值。
   */
  ResourceType?: number
  /**
   * 资源备注
   */
  Remark?: string
  /**
   * 资源所属地域
   */
  Region?: string
  /**
   * 资源的最新版本
   */
  LatestResourceConfigVersion?: number
  /**
   * 1 是系统提供资源 2 用户提供CONNECTOR
   */
  SystemProvide?: number
}

/**
 * DescribeResourceRelatedJobs请求参数结构体
 */
export interface DescribeResourceRelatedJobsRequest {
  /**
   * 资源ID
   */
  ResourceId: string
  /**
   * 默认0;   1： 按照作业版本创建时间降序
   */
  DESCByJobConfigCreateTime?: number
  /**
   * 偏移量，默认为0
   */
  Offset?: number
  /**
   * 分页大小，默认为20，最大值为100
   */
  Limit?: number
  /**
   * 资源版本号
   */
  ResourceConfigVersion?: number
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * 描述资源配置的返回参数
 */
export interface ResourceConfigItem {
  /**
   * 资源ID
   */
  ResourceId: string
  /**
   * 资源类型
   */
  ResourceType: number
  /**
   * 资源所属地域
   */
  Region: string
  /**
   * 资源所属AppId
   */
  AppId: number
  /**
   * 主账号Uin
   */
  OwnerUin: string
  /**
   * 子账号Uin
   */
  CreatorUin: string
  /**
   * 资源位置描述
   */
  ResourceLoc: ResourceLoc
  /**
   * 资源创建时间
   */
  CreateTime: string
  /**
   * 资源版本
   */
  Version: number
  /**
   * 资源描述
   */
  Remark: string
  /**
   * 资源状态：0: 资源同步中，1:资源已就绪
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: number
  /**
   * 关联作业个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefJobCount: number
  /**
   * 分状态统计关联作业数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefJobStatusCountSet?: Array<RefJobStatusCountItem>
}

/**
 * 角色授权信息
 */
export interface RoleAuth {
  /**
   * 用户 AppID
   */
  AppId?: number
  /**
   * 工作空间 SerialId
   */
  WorkSpaceSerialId?: string
  /**
   * 主账号 UIN
   */
  OwnerUin?: string
  /**
   * 创建者 UIN
   */
  CreatorUin?: string
  /**
   * 绑定授权的 UIN
   */
  AuthSubAccountUin?: string
  /**
   * 对应 role表的id
   */
  Permission?: number
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 最后一次操作时间
   */
  UpdateTime?: string
  /**
   * 2 启用 1 停用
   */
  Status?: number
  /**
   * id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 工作空间id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceId?: number
  /**
   * 权限名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleName?: string
}

/**
 * 树状结构资源列表对象
 */
export interface DescribeTreeResourcesRsp {
  /**
   * 父节点ID
   */
  ParentId?: string
  /**
   * 文件夹ID
   */
  Id?: string
  /**
   * 文件夹名称
   */
  Name?: string
  /**
   * 文件夹下资源数字
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TreeResourceItem>
  /**
   * 子节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<DescribeTreeResourcesRsp>
  /**
   * 资源总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
}

/**
 * JobConfig引用资源信息
 */
export interface ResourceRefDetail {
  /**
   * 资源id
   */
  ResourceId?: string
  /**
   * 资源版本，-1表示使用最新版本
   */
  Version?: number
  /**
   * 资源名称
   */
  Name?: string
  /**
   * 1: 主资源
   */
  Type?: number
  /**
   * 1: 系统内置资源
   */
  SystemProvide?: number
  /**
   * Connector
   */
  Connector?: string
  /**
   * Connector版本
   */
  ConnectorVersion?: string
}

/**
 * 搜索启动日志时返回的作业实例
 */
export interface JobInstanceForSubmissionLog {
  /**
   * 实例的Id, 按照启动的时间顺序，从1开始
   */
  RunningOrderId: number
  /**
   * 作业实例的启动时间
   */
  JobInstanceStartTime: string
  /**
   * 作业实例启动的时间（毫秒）
   */
  StartingMillis: number
}

/**
 * DescribeJobDetail返回参数结构体
 */
export interface DescribeJobDetailResponse {
  /**
   * <p>flink rest api 响应</p>
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTreeResources返回参数结构体
 */
export interface DescribeTreeResourcesResponse {
  /**
   * 父节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId?: string
  /**
   * 文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 文件夹名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 文件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TreeResourceItem>
  /**
   * 子目录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<DescribeTreeResourcesRsp>
  /**
   * 资源总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateVariable返回参数结构体
 */
export interface CreateVariableResponse {
  /**
   * <p>变量Id</p>
   */
  VariableId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询作业列表时的过滤器
 */
export interface Filter {
  /**
   * 要过滤的字段
   */
  Name: string
  /**
   * 字段的过滤值
   */
  Values: Array<string>
}

/**
 * DeleteResources请求参数结构体
 */
export interface DeleteResourcesRequest {
  /**
   * 待删除资源ID列表
   */
  ResourceIds: Array<string>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * 客户VPC描述信息，包含VpcId和SubnetId参数
 */
export interface VPCDescription {
  /**
   * 私有网络ID
   */
  VpcId: string
  /**
   * 子网ID
   */
  SubnetId: string
  /**
   * 用户AppId
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * 用户UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
}

/**
 * RunJobs返回参数结构体
 */
export interface RunJobsResponse {
  /**
   * <p>作业启动的实例</p>
   */
  JobRunningOrders?: Array<JobRunningOrder>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作空间集群组信息
 */
export interface ClusterGroupSetItem {
  /**
   * clusterGroup 的 SerialId
   */
  ClusterId?: string
  /**
   * 集群名称
   */
  Name?: string
  /**
   * 地域
   */
  Region?: string
  /**
   * 区
   */
  Zone?: string
  /**
   * 账号 APPID
   */
  AppId?: number
  /**
   * 主账号 UIN
   */
  OwnerUin?: string
  /**
   * 创建账号 UIN
   */
  CreatorUin?: string
  /**
   * CU 数量
   */
  CuNum?: number
  /**
   * CU 内存规格
   */
  CuMem?: number
  /**
   * 集群状态, 1 未初始化,，3 初始化中，2 运行中
   */
  Status?: number
  /**
   * 状态描述
   */
  StatusDesc?: string
  /**
   * 集群创建时间
   */
  CreateTime?: string
  /**
   * 最后一次操作集群的时间
   */
  UpdateTime?: string
  /**
   * 描述
   */
  Remark?: string
  /**
   * 网络
   */
  NetEnvironmentType?: number
  /**
   * 空闲 CU
   */
  FreeCuNum?: number
  /**
   * 细粒度资源下的空闲CU
   */
  FreeCu?: number
  /**
   * 运行中CU
   */
  RunningCu?: number
  /**
   * 付费模式
   */
  PayMode?: number
  /**
   * 弹性
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubEks?: SubEks
  /**
   * 默认 "" 包销模式 "exclusiveSale"
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingResourceMode?: string
  /**
   * TotalCpu
   */
  TotalCpu?: number
  /**
   * TotalMem
   */
  TotalMem?: number
  /**
   * RunningCpu
   */
  RunningCpu?: number
  /**
   * RunningMem
   */
  RunningMem?: number
}

/**
 * DescribeJobSavepoint请求参数结构体
 */
export interface DescribeJobSavepointRequest {
  /**
   * <p>作业 SerialId</p>
   */
  JobId: string
  /**
   * <p>分页参数，单页总数</p>
   */
  Limit: number
  /**
   * <p>分页参数，偏移量</p>
   */
  Offset: number
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>2 是checkpoint<br>1 是触发savepoint<br>3 停止触发的savepoint</p>
   */
  RecordTypes?: Array<number | bigint>
  /**
   * <p>实例id</p>
   */
  JobInstanceSerialId?: string
}

/**
 * ModifyJob请求参数结构体
 */
export interface ModifyJobRequest {
  /**
   * <p>作业Id</p>
   */
  JobId: string
  /**
   * <p>作业名称，支持长度小于50的中文/英文/数字/”-”/”_”/”.”，不能重名</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Remark?: string
  /**
   * <p>拖拽文件需传入此参数</p>
   */
  TargetFolderId?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>作业描述</p>
   */
  Description?: string
  /**
   * <p>停止持续告警</p>
   */
  ContinueAlarm?: number
  /**
   * <p>增量作业调度开关</p>
   */
  ScheduleEnabled?: number
}

/**
 * GetMetaTable请求参数结构体
 */
export interface GetMetaTableRequest {
  /**
   * 目录名
   */
  Catalog: string
  /**
   * 库名
   */
  Database: string
  /**
   * 表名
   */
  Table: string
  /**
   * 空间唯一标识
   */
  WorkSpaceId: string
}

/**
 * Sql Gateway返回数据
 */
export interface ResultData {
  /**
   * 操作类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Kind?: string
  /**
   * 结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Fields?: Array<string>
}

/**
 * DeleteResourceConfigs返回参数结构体
 */
export interface DeleteResourceConfigsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述用户创建的集群信息
 */
export interface Cluster {
  /**
   * <p>集群 ID</p>
   */
  ClusterId?: string
  /**
   * <p>集群名称</p>
   */
  Name?: string
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>用户 AppID</p>
   */
  AppId?: number
  /**
   * <p>主账号 UIN</p>
   */
  OwnerUin?: string
  /**
   * <p>创建者 UIN</p>
   */
  CreatorUin?: string
  /**
   * <p>集群状态, 1 未初始化,3 初始化中，2 运行中</p>
   */
  Status?: number
  /**
   * <p>描述</p>
   */
  Remark?: string
  /**
   * <p>集群创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最后一次操作集群的时间</p><p>默认值：-</p>
   */
  UpdateTime?: string
  /**
   * <p>CU 数量</p>
   */
  CuNum?: number
  /**
   * <p>CU 内存规格</p>
   */
  CuMem?: number
  /**
   * <p>可用区</p>
   */
  Zone?: string
  /**
   * <p>状态描述</p>
   */
  StatusDesc?: string
  /**
   * <p>网络</p>
   */
  CCNs?: Array<CCN>
  /**
   * <p>网络</p>
   */
  NetEnvironmentType?: number
  /**
   * <p>空闲 CU</p>
   */
  FreeCuNum?: number
  /**
   * <p>集群绑定的标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>集群隔离时间; 没隔离时间，则为 -</p><p>默认值：-</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsolatedTime?: string
  /**
   * <p>集群过期时间; 没过期概念，则为 -</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>距离过期还有多少秒; 没过期概念，则为 -</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecondsUntilExpiry?: string
  /**
   * <p>自动续费标记，0 表示默认状态 (用户未设置，即初始状态，用户开通了预付费不停服特权会进行自动续费)， 1 表示自动续费，2表示明确不自动续费(用户设置)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenewFlag?: number
  /**
   * <p>集群的默认 COS 存储桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCOSBucket?: string
  /**
   * <p>集群的CLS 日志集 LogSet</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CLSLogSet?: string
  /**
   * <p>集群的CLS 日志主题 TopicId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CLSTopicId?: string
  /**
   * <p>集群的CLS 日志集  名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CLSLogName?: string
  /**
   * <p>集群的CLS 日志主题  名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CLSTopicName?: string
  /**
   * <p>集群的版本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: ClusterVersion
  /**
   * <p>细粒度资源下的空闲CU</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FreeCu?: number
  /**
   * <p>集群的默认日志采集配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultLogCollectConf?: string
  /**
   * <p>取值：0-没有设置，1-已设置，2-不允许设置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomizedDNSEnabled?: number
  /**
   * <p>空间信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Correlations?: Array<WorkSpaceClusterItem>
  /**
   * <p>运行CU</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCu?: number
  /**
   * <p>0 后付费,1 预付费</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PayMode?: number
  /**
   * <p>前端区分 集群是否需要2CU逻辑 因为历史集群 变配不需要, default 1  新集群都需要</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsNeedManageNode?: number
  /**
   * <p>session集群信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterSessions?: Array<ClusterSession>
  /**
   * <p>V3版本 = 2</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArchGeneration?: number
  /**
   * <p>0:TKE, 1:EKS</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterType?: number
  /**
   * <p>订单信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Orders?: Array<Order>
  /**
   * <p>Gateway信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlGateways?: Array<SqlGatewayItem>
  /**
   * <p>0 公网访问 // 1 内网访问</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebUIType?: number
  /**
   * <p>2 独享集群</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>子eks集群</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubEks?: SubEks
  /**
   * <p>上级集群</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentSerialId?: string
  /**
   * <p>资源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceType?: number
  /**
   * <p>集群类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingResourceMode?: string
  /**
   * <p>Cu比例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemRatio?: number
  /**
   * <p>是否开启跨租户弹性网卡</p>
   */
  CrossTenantEniMode?: number
  /**
   * <p>总的CPU</p>
   */
  TotalCpu?: number
  /**
   * <p>总的内存</p>
   */
  TotalMem?: number
  /**
   * <p>运行的CPU</p>
   */
  RunningCpu?: number
  /**
   * <p>运行的内存</p>
   */
  RunningMem?: number
  /**
   * <p>setats集群</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Setats?: Setats
  /**
   * <p>[]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Yarns?: Array<HadoopYarnItem>
  /**
   * <p>0 单可用区 1多可用区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeploymentMode?: number
  /**
   * <p>备可用区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SlaveZones?: Array<SlaveZone>
  /**
   * <p>集群的日志cos存储</p>
   */
  LogCOSBucket?: string
  /**
   * <p>Cdc集群Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CdcId?: string
  /**
   * <p>集群进度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterProcessMsg?: string
  /**
   * <p>单作业最大可配置 CU 数</p>
   */
  MaxCuPerJob?: number
  /**
   * <p>元数据服务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HiveMetastore?: HiveMetastoreInfo
  /**
   * <p>安全组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>弹性网卡方案，0：POD弹性网卡，1：Node弹性网卡。</p><p>枚举值：</p><ul><li>0： POD弹性网卡</li><li>1： Node弹性网卡</li></ul>
   */
  NetEniType?: number
  /**
   * <p>桶列表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterBuckets?: Array<ClusterBucketInfo>
  /**
   * <p>集群隔离时间，0为7天，1为15天</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsolationPolicyVersion?: number
}

/**
 * CreateVariable请求参数结构体
 */
export interface CreateVariableRequest {
  /**
   * <p>变量名</p>
   */
  Name: string
  /**
   * <p>变量值</p>
   */
  Value: string
  /**
   * <p>变量类型  1：显式   2：隐藏</p>
   */
  Type: number
  /**
   * <p>描述信息</p>
   */
  Remark?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>变量值类型</p><p>枚举值：</p><ul><li>0： 自定义变量</li><li>1： 凭据值</li></ul>
   */
  ValueType?: number
  /**
   * <p>凭据所在地域</p>
   */
  SecretRegion?: string
  /**
   * <p>凭据名称</p>
   */
  SecretName?: string
  /**
   * <p>凭据版本</p>
   */
  SecretVersionId?: string
  /**
   * <p>凭据值md5</p>
   */
  SecretValueMd5?: string
}

/**
 * DeleteOceanusCluster请求参数结构体
 */
export interface DeleteOceanusClusterRequest {
  /**
   * <p>集群ID</p><p>参数格式：cluster-xxxx</p>
   */
  ClusterId: string
}

/**
 * DescribeJobSubmissionLog请求参数结构体
 */
export interface DescribeJobSubmissionLogRequest {
  /**
   * <p>作业ID，例如：cql-6v1jkxrn</p>
   */
  JobId: string
  /**
   * <p>起始时间，unix时间戳，毫秒级，例如：1611754219108</p>
   */
  StartTime: number
  /**
   * <p>结束时间，unix时间戳，毫秒级，例如：1611754219108</p>
   */
  EndTime: number
  /**
   * <p>作业运行的实例ID, 例如：1,2,3。默认为0，表示未选中任何实例，搜索该时间段内最近的一个实例的日志</p>
   */
  RunningOrderId?: number
  /**
   * <p>日志搜索的关键词，默认为空</p>
   */
  Keyword?: string
  /**
   * <p>日志搜索的游标，可透传上次返回的值，默认为空</p>
   */
  Cursor?: string
  /**
   * <p>时间戳排序规则，asc - 升序，desc - 降序。默认为升序</p>
   */
  OrderType?: string
  /**
   * <p>搜索的日志条数上限值，最大为100</p>
   */
  Limit?: number
  /**
   * <p>分页偏移</p>
   */
  Offset?: number
  /**
   * <p>过滤</p>
   */
  Filters?: Array<Filter>
}

/**
 * DescribeJobs请求参数结构体
 */
export interface DescribeJobsRequest {
  /**
   * <p>按照一个或者多个作业ID查询。作业ID形如：cql-11112222，每次请求的作业上限为100。参数不支持同时指定JobIds和Filters。</p>
   */
  JobIds?: Array<string>
  /**
   * <p>过滤条件，支持的 Filter.Name 为：作业名 Name、作业状态 Status、所属集群 ClusterId、作业id JobId、集群名称 ClusterName。 每次请求的 Filters 个数的上限为 5，Filter.Values 的个数上限为 5。参数不支持同时指定 JobIds 和 Filters。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>分页大小，默认为20，最大值为100</p>
   */
  Limit?: number
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>查询额外的作业信息,例如 JobEventInfo</p>
   */
  ExtraResult?: Array<string>
  /**
   * <p>查询引用connector</p>
   */
  ConnectorOptions?: string
}

/**
 * Job详细信息
 */
export interface JobV1 {
  /**
   * <p>作业ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * <p>地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>可用区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Zone?: string
  /**
   * <p>用户AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>用户UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * <p>创建者UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>作业名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>作业类型，1：sql作业，2：Jar作业</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobType?: number
  /**
   * <p>作业状态，1：未初始化，2：未发布，3：操作中，4：运行中，5：停止，6：暂停，-1：故障</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>作业创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>作业启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>作业停止时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StopTime?: string
  /**
   * <p>作业更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>作业累计运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRunMillis?: number
  /**
   * <p>备注信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>操作错误提示信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastOpResult?: string
  /**
   * <p>集群名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * <p>最新配置版本号，包括已经删除的版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestJobConfigVersion?: number
  /**
   * <p>最新的版本号，不包括已经删除的版本号</p>
   */
  LatestValidJobConfigVersion?: number
  /**
   * <p>已发布的配置版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishedJobConfigVersion?: number
  /**
   * <p>运行的CU数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCuNum?: number
  /**
   * <p>作业内存规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CuMem?: number
  /**
   * <p>作业状态描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusDesc?: string
  /**
   * <p>运行状态时表示单次运行时间</p><p>单位：毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurrentRunMillis?: number
  /**
   * <p>作业所在的集群ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>作业管理WEB UI 入口</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebUIUrl?: string
  /**
   * <p>作业所在集群类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerType?: number
  /**
   * <p>作业所在集群状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterStatus?: number
  /**
   * <p>细粒度下的运行的CU数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCu?: number
  /**
   * <p>作业运行的 Flink 版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlinkVersion?: string
  /**
   * <p>工作空间 SerialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceId?: string
  /**
   * <p>工作空间名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceName?: string
  /**
   * <p>作业标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>作业异常事件信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventInfo?: JobEventInfo
  /**
   * <p>描述信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>0:代表没开启调优任务，1:开启智能调优，2:代表定时调优</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScalingType?: number
  /**
   * <p>使用CPU数目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCpu?: number
  /**
   * <p>使用内存数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningMem?: number
  /**
   * <p>是否开了默认告警</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OpenJobDefaultAlarm?: number
  /**
   * <p>操作中描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProgressDesc?: string
  /**
   * <p>停止持续告警</p>
   */
  ContinueAlarm?: number
  /**
   * <p>作业重启次数</p>
   */
  RestartCount?: number
  /**
   * <p>期望是开启默认告警</p>
   */
  ExpectJobDefaultAlarmStatus?: number
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>状态桶名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StateCOSBucket?: string
  /**
   * <p>新的状态桶名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewStateCOSBucket?: string
  /**
   * <p>同类型</p><p>枚举值：</p><ul><li>0： 普通桶</li><li>1： 加速桶</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StateCOSBucketType?: number
  /**
   * <p>新的桶类型</p><p>枚举值：</p><ul><li>0： 普通桶</li><li>1： 加速桶</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewStateCOSBucketType?: number
  /**
   * <p>健康分数</p>
   */
  HealthScore?: number
  /**
   * <p>最新诊断时间</p><p>参数格式：RFC3339</p>
   */
  LastDiagnoseTime?: string
  /**
   * <p>负责人Uin</p>
   */
  ManagerUin?: string
  /**
   * <p>启动位点</p>
   */
  StartupPoint?: string
  /**
   * <p>是否有事件</p>
   */
  IsEvent?: boolean
  /**
   * <p>是否告警</p>
   */
  IsAlarm?: boolean
  /**
   * <p>Session名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionName?: string
  /**
   * <p>Session集群SerialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionClusterSerialId?: string
  /**
   * <p>运行模式</p><p>枚举值：</p><ul><li>0： 流</li><li>1： 批</li><li>2： 增量</li></ul>
   */
  RunningMode?: number
  /**
   * <p>最近运行状态数组</p>
   */
  RecentStatuses?: Array<number | bigint>
  /**
   * <p>作业实例数</p>
   */
  JobInstanceCount?: number
  /**
   * <p>增量作业调度间隔(秒)</p>
   */
  ScheduleInterval?: number
  /**
   * <p>增量作业下次触发时间</p>
   */
  NextRunTime?: string
  /**
   * <p>开启调度</p>
   */
  ScheduleEnabled?: number
  /**
   * <p>最近运行实例</p>
   */
  RecentInstances?: Array<RecentInstance>
  /**
   * <p>session集群状态</p><p>枚举值：</p><ul><li>3： 运行中</li><li>1： 停止</li><li>2： 开启中</li><li>4： 开启失败</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionClusterStatus?: number
}

/**
 * 作业配置详情
 */
export interface JobConfig {
  /**
   * <p>作业Id</p>
   */
  JobId?: string
  /**
   * <p>主类</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EntrypointClass?: string
  /**
   * <p>主类入参</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProgramArgs?: string
  /**
   * <p>备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>作业配置创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>作业配置的版本号</p>
   */
  Version?: number
  /**
   * <p>作业默认并行度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultParallelism?: number
  /**
   * <p>系统参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<Property>
  /**
   * <p>引用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceRefDetails?: Array<ResourceRefDetail>
  /**
   * <p>创建者uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>作业配置上次启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>作业绑定的存储桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  COSBucket?: string
  /**
   * <p>是否启用日志收集，0-未启用，1-采集到cls，4-采集到cos，5-采集到es</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogCollect?: number
  /**
   * <p>作业的最大并行度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxParallelism?: number
  /**
   * <p>JobManager规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobManagerSpec?: number
  /**
   * <p>TaskManager规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskManagerSpec?: number
  /**
   * <p>CLS日志集ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClsLogsetId?: string
  /**
   * <p>CLS日志主题ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClsTopicId?: string
  /**
   * <p>pyflink作业运行的python版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PythonVersion?: string
  /**
   * <p>Oceanus 平台恢复作业开关 1:开启 -1: 关闭</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRecover?: number
  /**
   * <p>日志级别</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogLevel?: string
  /**
   * <p>类日志级别</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClazzLevels?: Array<ClazzLevel>
  /**
   * <p>是否开启专家模式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpertModeOn?: boolean
  /**
   * <p>专家模式的配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpertModeConfiguration?: ExpertModeConfiguration
  /**
   * <p>trace链路</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TraceModeOn?: boolean
  /**
   * <p>trace链路配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TraceModeConfiguration?: TraceModeConfiguration
  /**
   * <p>checkpoint保留个数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckpointRetainedNum?: number
  /**
   * <p>算子拓扑图</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobGraph?: JobGraph
  /**
   * <p>es索引</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsServerlessIndex?: string
  /**
   * <p>es空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsServerlessSpace?: string
  /**
   * <p>es索引中文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexName?: string
  /**
   * <p>es空间中文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceName?: string
  /**
   * <p>flink 版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlinkVersion?: string
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>jm使用cpu数目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobManagerCpu?: number
  /**
   * <p>jm使用内存数目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobManagerMem?: number
  /**
   * <p>tm使用cpu数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskManagerCpu?: number
  /**
   * <p>tm使用mem数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskManagerMem?: number
  /**
   * <p>运行中配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobConfigItem?: JobConfig
  /**
   * <p>checkpoint 超时时间</p><p>单位：秒</p>
   */
  CheckpointTimeoutSecond?: number
  /**
   * <p>checkpoint 间隔时间</p><p>单位：秒</p>
   */
  CheckpointIntervalSecond?: number
  /**
   * <p>变量替换模式</p><p>枚举值：</p><ul><li>0： 表变量替换</li><li>1： 全局SQL变量替换</li></ul><p>默认值：0</p>
   */
  VariableReplaceMode?: number
  /**
   * <p>快照桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StateCOSBucket?: string
  /**
   * <p>日志桶</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogCOSBucket?: string
  /**
   * <p>是否支持滚动删除，0，手动删除，1，自动滚动删除</p>
   */
  IsLocked?: number
}

/**
 * DescribeResourceConfigs请求参数结构体
 */
export interface DescribeResourceConfigsRequest {
  /**
   * 资源ID
   */
  ResourceId?: string
  /**
   * 偏移量，仅当设置 Limit 时该参数有效
   */
  Offset?: number
  /**
   * 返回值大小，不填则返回全量数据
   */
  Limit?: number
  /**
   * 资源配置Versions集合
   */
  ResourceConfigVersions?: Array<number | bigint>
  /**
   * 作业配置版本
   */
  JobConfigVersion?: number
  /**
   * 作业ID
   */
  JobId?: string
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
}

/**
 * ModifyFolder返回参数结构体
 */
export interface ModifyFolderResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SlotSharingGroup 描述
 */
export interface SlotSharingGroup {
  /**
   * SlotSharingGroup的名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * SlotSharingGroup的规格
注意：此字段可能返回 null，表示取不到有效值。
   */
  Spec: SlotSharingGroupSpec
  /**
   * SlotSharingGroup的描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * SlotSharingGroup的配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Configuration?: Array<Property>
}

/**
 * ModifyWorkSpace返回参数结构体
 */
export interface ModifyWorkSpaceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源参数描述
 */
export interface ResourceLocParam {
  /**
   * 资源bucket
   */
  Bucket: string
  /**
   * 资源路径
   */
  Path: string
  /**
   * 资源所在地域，如果不填，则使用Resource的Region
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
}

/**
 * CreateJob请求参数结构体
 */
export interface CreateJobRequest {
  /**
   * <p>作业名称，允许输入长度小于50个字符的中文、英文、数字、-（横线）、_（下划线）、.（点），且符号必须半角字符。注意作业名不能和现有作业同名</p>
   */
  Name: string
  /**
   * <p>作业的类型，1 表示 SQL 作业，2 表示 JAR 作业</p>
   */
  JobType: number
  /**
   * <p>集群的类型，1 表示共享集群，2 表示独享集群</p>
   */
  ClusterType: number
  /**
   * <p>当 ClusterType=2 时，必选，用来指定该作业提交的独享集群 ID</p>
   */
  ClusterId?: string
  /**
   * <p>设置每 CU 的内存规格，单位为 GB，支持 2、4、8、16（需申请开通白名单后使用）。默认为 4，即 1 CU 对应 4 GB 的运行内存</p>
   */
  CuMem?: number
  /**
   * <p>作业的备注信息，可以随意设置</p>
   */
  Remark?: string
  /**
   * <p>作业名所属文件夹ID，根目录为&quot;root&quot;</p>
   */
  FolderId?: string
  /**
   * <p>作业运行的Flink版本</p>
   */
  FlinkVersion?: string
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>作业标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>作业描述</p>
   */
  Description?: string
  /**
   * <p>开启默认告警</p>
   */
  OpenJobDefaultAlarm?: number
  /**
   * <p>用户Uid</p>
   */
  Uid?: number
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>运行模式</p><p>枚举值：</p><ul><li>0： 流</li><li>1： 批</li><li>2： 增量</li></ul>
   */
  RunningMode?: number
  /**
   * <p>增量作业开启调度</p>
   */
  ScheduleEnabled?: number
}

/**
 * ScaleOceanusCluster返回参数结构体
 */
export interface ScaleOceanusClusterResponse {
  /**
   * <p>参数值success代表操作执行成功</p>
   */
  TaskExecResult?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeJobDetail请求参数结构体
 */
export interface DescribeJobDetailRequest {
  /**
   * <p>flink rest api 路径</p>
   */
  Path?: string
  /**
   * <p>作业id</p>
   */
  JobSerialId?: string
  /**
   * <p>请求rest api 方法</p>
   */
  Method?: string
  /**
   * <p>作业实例id</p>
   */
  JobInstanceSerialId?: string
}

/**
 * DescribeFolder请求参数结构体
 */
export interface DescribeFolderRequest {
  /**
   * folder id
   */
  FolderId: string
  /**
   * workspace id
   */
  WorkSpaceId: string
  /**
   * 1:资源文件夹
其他:作业文件夹
   */
  FolderType: number
}

/**
 * DescribeWorkSpaceUsers请求参数结构体
 */
export interface DescribeWorkSpaceUsersRequest {
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId: string
  /**
   * 子用户
   */
  AuthSubAccountUin?: string
}

/**
 * Setats Warehouse结构
 */
export interface Warehouse {
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>0： 未开启</li><li>1： 开启中</li><li>2： 已开启</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>location</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Location?: string
  /**
   * <p>catalog类型</p><p>枚举值：</p><ul><li>hadoop： hadoop catalog</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogType?: string
  /**
   * <p>uri</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uri?: string
  /**
   * <p>warehouse url</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WarehouseUrl?: string
  /**
   * <p>认证方式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Authentication?: string
  /**
   * <p>资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceRefs?: Array<ResourceRefLatest>
  /**
   * <p>hive warehouse uri</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HiveUri?: string
  /**
   * <p>高级参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<Property>
  /**
   * <p>hive cata 类型</p>
   */
  HiveCatalogType?: number
  /**
   * <p>流湖托管通serialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSerialId?: string
}

/**
 * DeleteFolders返回参数结构体
 */
export interface DeleteFoldersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 子目录信息
 */
export interface SubFolderInfo {
  /**
   * folder id
   */
  FolderId?: string
  /**
   * folder name
   */
  FolderName?: string
}

/**
 * session集群信息
 */
export interface ClusterSession {
  /**
   * <p>集群SerialId</p>
   */
  ClusterGroupSerialId?: string
  /**
   * <p>创建者appId</p>
   */
  AppId?: number
  /**
   * <p>创建者主账号</p>
   */
  OwnerUin?: string
  /**
   * <p>创建者账号</p>
   */
  CreatorUin?: string
  /**
   * <p>区域</p>
   */
  Region?: string
  /**
   * <p>zone</p>
   */
  Zone?: string
  /**
   * <p>Session集群状态</p>
   */
  Status?: number
  /**
   * <p>Session集群消耗的cu数量</p>
   */
  CuNum?: number
  /**
   * <p>Session集群的Flink版本</p>
   */
  FlinkVersion?: string
  /**
   * <p>session集群FlinkUi地址</p>
   */
  WebUIUrl?: string
  /**
   * <p>session集群高级参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<Property>
  /**
   * <p>引用资源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceRefs?: Array<SessionClusterRefItem>
  /**
   * <p>JobManager的规格</p>
   */
  JobManagerCuSpec?: number
  /**
   * <p>TaskManager的规格</p>
   */
  TaskManagerCuSpec?: number
  /**
   * <p>TaskManager启动的数量</p>
   */
  TaskManagerNum?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>JobManagerCpu</p>
   */
  JobManagerCpu?: number
  /**
   * <p>JobManagerMem</p>
   */
  JobManagerMem?: number
  /**
   * <p>TaskManagerCpu</p>
   */
  TaskManagerCpu?: number
  /**
   * <p>TaskManagerMem</p>
   */
  TaskManagerMem?: number
  /**
   * <p>jdk版本</p>
   */
  JdkVersion?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>session集群SerialId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SerialId?: string
  /**
   * <p>集群名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterGroupName?: string
  /**
   * <p>cu</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCpu?: number
  /**
   * <p>使用Mem</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalMem?: number
  /**
   * <p>空间Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceId?: string
  /**
   * <p>空间名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkSpaceName?: string
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>采集日志配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogConfig?: string
  /**
   * <p>更新用户</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUin?: string
}

/**
 * ParseConnector返回参数结构体
 */
export interface ParseConnectorResponse {
  /**
   * 连接器
   */
  Connectors?: Array<Connectors>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateResourceConfig请求参数结构体
 */
export interface CreateResourceConfigRequest {
  /**
   * <p>资源ID</p>
   */
  ResourceId: string
  /**
   * <p>位置信息</p>
   */
  ResourceLoc: ResourceLoc
  /**
   * <p>资源描述信息</p>
   */
  Remark?: string
  /**
   * <p>1： 资源版本达到上限，自动删除最早可删除的版本</p>
   */
  AutoDelete?: number
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
}

/**
 * 作业运行图
 */
export interface JobGraph {
  /**
   * 运行图的点集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Nodes?: Array<JobGraphNode>
  /**
   * 运行图的边集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Edges?: Array<JobGraphEdge>
}

/**
 * ModifyConnector返回参数结构体
 */
export interface ModifyConnectorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckConnectorName请求参数结构体
 */
export interface CheckConnectorNameRequest {
  /**
   * 资源名
   */
  Name: string
}

/**
 * StopJobs返回参数结构体
 */
export interface StopJobsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述作业发生的一个事件
 */
export interface JobEvent {
  /**
   * <p>内部定义的事件类型</p>
   */
  Type?: string
  /**
   * <p>事件类型的说明文字</p>
   */
  Description?: string
  /**
   * <p>事件发生的 Unix 时间戳（秒）</p>
   */
  Timestamp?: number
  /**
   * <p>事件发生时的运行 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningOrderId?: number
  /**
   * <p>事件的一些可选说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * <p>异常事件的排查手册链接</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SolutionLink?: string
  /**
   * <p>异常事件原因分析</p>
   */
  CauseAnalysis?: string
  /**
   * <p>异常事件处理的参考方案</p>
   */
  Solution?: string
}

/**
 * DescribeResources请求参数结构体
 */
export interface DescribeResourcesRequest {
  /**
   * 需要查询的资源ID数组，数量不超过100个。如果填写了该参数则忽略Filters参数。
   */
  ResourceIds?: Array<string>
  /**
   * 偏移量，仅当设置 Limit 参数时有效
   */
  Offset?: number
  /**
   * 条数限制。如果不填，默认返回 20 条
   */
  Limit?: number
  /**
   * <li><strong>ResourceName</strong></li>
<p style="padding-left: 30px;">按照资源名字过滤，支持模糊过滤。传入的过滤名字不超过5个</p><p style="padding-left: 30px;">类型: String</p><p style="padding-left: 30px;">必选: 否</p>
   */
  Filters?: Array<Filter>
  /**
   * 工作空间 SerialId
   */
  WorkSpaceId?: string
  /**
   * 资源类型，0=用户，1系统connector，2=用户自定义connector
   */
  SystemResource?: number
}

/**
 * DescribeJobEvents请求参数结构体
 */
export interface DescribeJobEventsRequest {
  /**
   * <p>作业的 ID</p>
   */
  JobId: string
  /**
   * <p>筛选条件：起始 Unix 时间戳（秒）</p>
   */
  StartTimestamp: number
  /**
   * <p>筛选条件：结束 Unix 时间戳（秒）</p>
   */
  EndTimestamp: number
  /**
   * <p>事件类型。如果不传则返回所有类型的数据</p>
   */
  Types?: Array<string>
  /**
   * <p>运行实例 ID 数组</p>
   */
  RunningOrderIds?: Array<number | bigint>
  /**
   * <p>工作空间 SerialId</p>
   */
  WorkSpaceId?: string
  /**
   * <p>返回条数</p>
   */
  Limit?: number
  /**
   * <p>起始偏移个数</p>
   */
  Offset?: number
}

/**
 * flink jdk版本
 */
export interface FlinkJdkVersion {
  /**
   * flink版本
   */
  FlinkVersion?: string
  /**
   * jdk版本
   */
  JdkVersions?: Array<string>
}

/**
 * CheckSavepoint返回参数结构体
 */
export interface CheckSavepointResponse {
  /**
   * <p>资源 id</p>
   */
  SerialId?: string
  /**
   * <p>1=可用，2=不可用</p>
   */
  SavepointStatus?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 该节点本次实际下发的变量列表
 */
export interface RuntimeVar {
  /**
   * <p>变量key</p>
   */
  Key?: string
  /**
   * <p>变量value</p>
   */
  Value?: string
  /**
   * <p>变量type</p><p>枚举值：</p><ul><li>system： 系统变量</li><li>constant： 常亮</li><li>global： 全局变量</li></ul>
   */
  Type?: string
}

/**
 * DeleteOceanusCluster返回参数结构体
 */
export interface DeleteOceanusClusterResponse {
  /**
   * <p>参数值success代表操作执行成功</p>
   */
  TaskExecResult?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeJobs返回参数结构体
 */
export interface DescribeJobsResponse {
  /**
   * <p>作业总数</p>
   */
  TotalCount?: number
  /**
   * <p>作业列表</p>
   */
  JobSet?: Array<JobV1>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMetaDatabase返回参数结构体
 */
export interface CreateMetaDatabaseResponse {
  /**
   * 无
   */
  DatabaseId: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 作业配置 -- 专家模式的详细配置
 */
export interface ExpertModeConfiguration {
  /**
   * Job graph
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobGraph?: JobGraph
  /**
   * Node configuration
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeConfig?: Array<NodeConfig>
  /**
   * Slot sharing groups
注意：此字段可能返回 null，表示取不到有效值。
   */
  SlotSharingGroups?: Array<SlotSharingGroup>
}

/**
 * 对外接口访问信息
 */
export interface SqlGatewayEndpoint {
  /**
   * <p>类型</p><p>枚举值：</p><ul><li>rest： rest</li><li>hiveserver2： hiveserver2</li><li>pg： pg</li></ul>
   */
  Type?: string
  /**
   * <p>地址</p>
   */
  Address?: string
  /**
   * <p>是否开启</p>
   */
  Enabled?: boolean
  /**
   * <p>其他信息</p>
   */
  Extra?: string
}

/**
 * 集群购买、扩缩容、续费订单信息
 */
export interface Order {
  /**
   * 创建、续费、扩缩容 1 2 3
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * 自动续费 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenewFlag?: number
  /**
   * 操作人的UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperateUin?: string
  /**
   * 最终集群的CU数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeCu?: number
  /**
   * 订单的时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  OrderTime?: string
}

/**
 * setats 机器规格
 */
export interface SetatsCvmInfo {
  /**
   * setats机器cpu
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu?: number
  /**
   * setats机器内存
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mem?: number
  /**
   * setats worker 并行度
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultParallelism?: number
  /**
   * setats 机器磁盘
注意：此字段可能返回 null，表示取不到有效值。
   */
  Disk?: SetatsDisk
}

/**
 * 复制作业单条明细
 */
export interface CopyJobItem {
  /**
   * <p>需要复制的作业serial id</p>
   */
  SourceId: string
  /**
   * <p>目标集群的cluster serial id</p>
   */
  TargetClusterId: string
  /**
   * <p>需要复制的作业名称</p>
   */
  SourceName?: string
  /**
   * <p>新作业的名称</p>
   */
  TargetName?: string
  /**
   * <p>新作业的目录id</p>
   */
  TargetFolderId?: string
  /**
   * <p>作业类型</p><p>枚举值：</p><ul><li>1： sql作业</li><li>2： jar作业</li><li>4： python作业</li></ul>
   */
  JobType?: number
}

/**
 * DescribeTreeJobs请求参数结构体
 */
export interface DescribeTreeJobsRequest {
  /**
   * <p>筛选条件字段，使用了筛选字段后不支持分页，最多返回2000条记录</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>工作空间 Serialid</p>
   */
  WorkSpaceId?: string
  /**
   * <p>返回形式</p><p>枚举值：</p><ul><li>0： 树形结构</li><li>1： 平铺结构</li></ul>
   */
  FlatMode?: number
}

/**
 * DescribeJobConfigs返回参数结构体
 */
export interface DescribeJobConfigsResponse {
  /**
   * 总的配置版本数量
   */
  TotalCount?: number
  /**
   * 作业配置列表
   */
  JobConfigSet?: Array<JobConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FetchSqlGatewayStatementResult请求参数结构体
 */
export interface FetchSqlGatewayStatementResultRequest {
  /**
   * <p>集群ID</p>
   */
  ClusterId: string
  /**
   * <p>Sql Gateway会话ID</p>
   */
  SessionId?: string
  /**
   * <p>sql的查询id</p>
   */
  OperationHandleId?: string
  /**
   * <p>下一条结果的获取url，首次获取执行结果时可以为空，当获取下一批查询结果时需要传递</p>
   */
  ResultUri?: string
  /**
   * <p>flink version</p>
   */
  FlinkVersion?: string
}

/**
 * 本次启动的每个作业及其新建实例的编号
 */
export interface JobRunningOrder {
  /**
   * <p>作业id</p>
   */
  JobId?: string
  /**
   * <p>作业启动的实例序号</p>
   */
  RunningOrderId?: number
}

/**
 * session集群引用资源信息
 */
export interface SessionClusterRefItem {
  /**
   * 空间唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId: string
  /**
   * 资源唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId: string
  /**
   * 版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version: number
  /**
   * 引用类型，0:用户资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: number
}

/**
 * DescribeJobEvents返回参数结构体
 */
export interface DescribeJobEventsResponse {
  /**
   * <p>该作业指定范围内的事件列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Events?: Array<JobEvent>
  /**
   * <p>该作业指定范围内运行实例 ID 数组，仅当入参没有传入 RunningOrderIds 参数时才会返回。倒序输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningOrderIds?: Array<number | bigint>
  /**
   * <p>事件的总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>实例对应的版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Versions?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
