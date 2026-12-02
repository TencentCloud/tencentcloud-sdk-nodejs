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
 * CreateNotebookImage返回参数结构体
 */
export interface CreateNotebookImageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteTrainingModelVersion返回参数结构体
 */
export interface DeleteTrainingModelVersionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyWorkspaceMembers返回参数结构体
 */
export interface ModifyWorkspaceMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyRole返回参数结构体
 */
export interface ModifyRoleResponse {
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
 * 编码后的启动命令信息
 */
export interface EncodedStartCmdInfo {
  /**
   * 任务的启动命令，以base64格式输入，注意转换时需要完整输入{"StartCmd":"","PsStartCmd":"","WorkerStartCmd":""}
   */
  StartCmdInfo?: string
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
 * ModifyNotebookTags返回参数结构体
 */
export interface ModifyNotebookTagsResponse {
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
 * StartNotebook返回参数结构体
 */
export interface StartNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteModelService返回参数结构体
 */
export interface DeleteModelServiceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeBuildInImages请求参数结构体
 */
export interface DescribeBuildInImagesRequest {
  /**
   * 镜像过滤器
   */
  ImageFilters?: Array<ImageFIlter>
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
 * CreateMountLimit返回参数结构体
 */
export interface CreateMountLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * <p>描述</p>
   */
  Description?: string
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
   * <p>计费项CategoryId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoryId?: string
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
   * <p>描述</p>
   */
  Description?: string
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
 * 暴露端口信息
 */
export interface ExposePortConfig {
  /**
   * 是否开启暴露容器服务端口
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
  /**
   * vpc id
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * clb id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClbId?: string
  /**
   * clb domain
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClbHost?: string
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
 * DescribeWorkspaceQuotaUsage请求参数结构体
 */
export interface DescribeWorkspaceQuotaUsageRequest {
  /**
   * <p>TI工作空间ID</p><p>使用非默认空间必须填写工作空间ID，使用默认空间无需填写工作空间ID。</p>
   */
  TiProjectId?: string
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
 * 服务的调度策略配置
 */
export interface SchedulingPolicy {
  /**
   * 是否启用了跨资源组调度开关
   */
  CrossResourceGroupScheduling?: boolean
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
 * DeleteTrainingModel返回参数结构体
 */
export interface DeleteTrainingModelResponse {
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
 * Tag过滤参数
 */
export interface TagFilter {
  /**
   * 标签键
   */
  TagKey?: string
  /**
   * 多个标签值
   */
  TagValues?: Array<string>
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
}

/**
 * 描述腾讯云标签
 */
export interface Tag {
  /**
   * 标签键
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagKey: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue: string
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
 * ModifyModelServiceAuthToken返回参数结构体
 */
export interface ModifyModelServiceAuthTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyModelServiceAuthorization返回参数结构体
 */
export interface ModifyModelServiceAuthorizationResponse {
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
 * DescribeWorkspaceQuotaUsage返回参数结构体
 */
export interface DescribeWorkspaceQuotaUsageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyRoleAccessRules请求参数结构体
 */
export type ModifyRoleAccessRulesRequest = null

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
 * 主机路径挂载配置
 */
export interface HostPath {
  /**
   * 需要挂载的主机路径
   */
  Path?: string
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
 * sidecar容器配置
 */
export interface SidecarSpec {
  /**
   * 镜像配置
   */
  ImageInfo?: ImageInfo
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
 * tcp socket 健康探针检查行为
 */
export interface TCPSocketAction {
  /**
   * 调用端口
   */
  Port?: number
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
 * ModifyRoleUserGrant返回参数结构体
 */
export interface ModifyRoleUserGrantResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 数据集结构体
 */
export interface DataSetConfig {
  /**
   * 数据集ID
   */
  Id: string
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
 * DeleteNotebook返回参数结构体
 */
export interface DeleteNotebookResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyTrainingTaskSchedulingPolicy返回参数结构体
 */
export interface ModifyTrainingTaskSchedulingPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * CreateModelServiceAuthToken返回参数结构体
 */
export interface CreateModelServiceAuthTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>最后操作者信息</p>
   */
  LatestOperatorInfo?: OperatorInfo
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
 * UpdateDataSource返回参数结构体
 */
export interface UpdateDataSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 执行命令探针检查行为
 */
export interface ExecAction {
  /**
   * 执行命令列表
   */
  Command?: Array<string>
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
 * ModifyUserGrant返回参数结构体
 */
export interface ModifyUserGrantResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * UpdateMountLimit返回参数结构体
 */
export interface UpdateMountLimitResponse {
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
   * <p>是否是只读存储</p>
   */
  ReadOnly?: boolean
}

/**
 * Notebook资源参数
 */
export interface ResourceConf {
  /**
   * cpu 处理器资源, 单位为1/1000核 (for预付费)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cpu?: number
  /**
   * memory 内存资源, 单位为1M (for预付费)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory?: number
  /**
   * gpu Gpu卡资源，单位为1/100卡，例如GpuType=T4时，1 Gpu = 1/100 T4卡 (for预付费)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gpu?: number
  /**
   * GpuType 卡类型，参考资源组上对应的卡类型。eg: H800,A800,A100,T4,P4,V100等 (for预付费)
注意：此字段可能返回 null，表示取不到有效值。
   */
  GpuType?: string
  /**
   * 计算规格 (for后付费)，可选值如下：
TI.S.LARGE.POST: 4C8G 
TI.S.2XLARGE16.POST:  8C16G 
TI.S.2XLARGE32.POST:  8C32G 
TI.S.4XLARGE32.POST:  16C32G
TI.S.4XLARGE64.POST:  16C64G
TI.S.6XLARGE48.POST:  24C48G
TI.S.6XLARGE96.POST:  24C96G
TI.S.8XLARGE64.POST:  32C64G
TI.S.8XLARGE128.POST : 32C128G
TI.GN10.2XLARGE40.POST: 8C40G V100*1 
TI.GN10.5XLARGE80.POST:  18C80G V100*2 
TI.GN10.10XLARGE160.POST :  32C160G V100*4
TI.GN10.20XLARGE320.POST :  72C320G V100*8
TI.GN7.8XLARGE128.POST: 32C128G T4*1 
TI.GN7.10XLARGE160.POST: 40C160G T4*2 
TI.GN7.20XLARGE320.POST: 80C320G T4*4
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: string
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
 * PushTrainingMetrics返回参数结构体
 */
export interface PushTrainingMetricsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteMountLimit返回参数结构体
 */
export interface DeleteMountLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ModifyRoleAccessRules返回参数结构体
 */
export interface ModifyRoleAccessRulesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * StartTrainingTask返回参数结构体
 */
export interface StartTrainingTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
