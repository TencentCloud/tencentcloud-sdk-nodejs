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
 * DescribeEventConsumeTasks返回参数结构体
 */
export interface DescribeEventConsumeTasksResponse {
  /**
   * 事件消费任务记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: EventCaseConsumeLogOptDtoCollection
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRuleTemplate返回参数结构体
 */
export interface CreateRuleTemplateResponse {
  /**
   * 模板Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务告警信息
 */
export interface AlarmInfo {
  /**
   * 关联任务id
   */
  TaskIds: string
  /**
   * 告警类别；failure表示失败告警；overtime表示超时告警
   */
  AlarmType: string
  /**
   * 告警方式；SMS表示短信；Email表示邮件；HTTP 表示接口方式；Wechat表示微信方式
   */
  AlarmWay: string
  /**
   * 告警接收人，多个告警接收人以;分割
   */
  AlarmRecipient: string
  /**
   * 告警接收人id，多个告警接收人id以;分割
   */
  AlarmRecipientId: string
  /**
   * 预计运行的小时，取值范围0-23
   */
  Hours: number
  /**
   * 预计运行分钟，取值范围0-59
   */
  Minutes: number
  /**
   * 告警出发时机；1表示第一次运行失败；2表示所有重试完成后失败；
   */
  TriggerType: number
  /**
   * 告警信息id
   */
  AlarmId?: string
  /**
   * 告警状态设置；1表示可用；0表示不可用，默认可用
   */
  Status?: number
}

/**
 * 批量操作任务列表分页
 */
export interface DescribeBatchOperateTaskPage {
  /**
   * 总页码数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount: number
  /**
   * 内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items: Array<DescribeBatchOperateTaskDTO>
  /**
   * 总个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
}

/**
 * UpdateWorkflowInfo返回参数结构体
 */
export interface UpdateWorkflowInfoResponse {
  /**
   * true代表成功，false代表失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIntegrationStatistics返回参数结构体
 */
export interface DescribeIntegrationStatisticsResponse {
  /**
   * 总任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalTask?: number
  /**
   * 生产态任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProdTask?: number
  /**
   * 开发态任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DevTask?: number
  /**
   * 总读取条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalReadRecords?: number
  /**
   * 总写入条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalWriteRecords?: number
  /**
   * 总脏数据条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalErrorRecords?: number
  /**
   * 总告警事件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalAlarmEvent?: number
  /**
   * 当天读取增长条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncreaseReadRecords?: number
  /**
   * 当天写入增长条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncreaseWriteRecords?: number
  /**
   * 当天脏数据增长条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncreaseErrorRecords?: number
  /**
   * 当天告警事件增长数
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncreaseAlarmEvent?: number
  /**
   * 告警事件统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmEvent?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnlockIntegrationTask返回参数结构体
 */
export interface UnlockIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeReportTaskList请求参数结构体
 */
export interface DescribeReportTaskListRequest {
  /**
   * 页码
   */
  PageNum?: number
  /**
   * 每页条数
   */
  PageSize?: number
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 实例id
   */
  InstanceId?: string
  /**
   * 作业id
   */
  JobId?: string
  /**
   * 引擎任务id
   */
  EngineTaskId?: string
  /**
   * 数据来源,DATA_INTEGRATION、DATA_EXPLORATION、DATA_QUALITY、OM_CENTER等
   */
  ProductSource?: string
  /**
   * 主账号
   */
  OnwerUid?: string
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
}

/**
 * DescribeStreamTaskLogList请求参数结构体
 */
export interface DescribeStreamTaskLogListRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>任务ID</p>
   */
  TaskId: string
  /**
   * <p>作业ID</p>
   */
  JobId: string
  /**
   * <p>结束时间</p>
   */
  EndTime: number
  /**
   * <p>开始时间</p>
   */
  StartTime: number
  /**
   * <p>container名字</p>
   */
  Container?: string
  /**
   * <p>条数</p>
   */
  Limit?: number
  /**
   * <p>排序类型 desc asc</p>
   */
  OrderType?: string
  /**
   * <p>作业运行的实例ID</p>
   */
  RunningOrderId?: number
  /**
   * <p>关键字</p>
   */
  Keyword?: string
  /**
   * <p>任务类型，不传时按 <code>INTEGRATION</code> 处理 </p><p>枚举值：</p><ul><li>INTEGRATION： 集成任务</li><li>VALIDATE： 对账任务</li></ul>
   */
  JobType?: string
  /**
   * <p>滚动查询游标</p>
   */
  Context?: string
}

/**
 * 事件发布者信息
 */
export interface EventPublisherDTO {
  /**
   * 关键字，一般为任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * REST_API、KAFKA
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTs: string
  /**
   * 配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertiesList: Array<ParamInfoDs>
  /**
   * 描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
}

/**
 * 数据源信息
 */
export interface GovDatasourceInfo {
  /**
   * <p>数据源id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * <p>数据源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * <p>数据源集群ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceClusterId?: string
  /**
   * <p>数据源urn</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceUrn?: string
  /**
   * <p>数据源环境</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceEnv?: string
}

/**
 * DescribeIntegrationNode返回参数结构体
 */
export interface DescribeIntegrationNodeResponse {
  /**
   * 节点信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeInfo?: IntegrationNodeInfo
  /**
   * 上游节点是否已经修改。true 已修改，需要提示；false 没有修改
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCheckFlag?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 日志内容实体
 */
export interface LogContentInfo {
  /**
   * 日志内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Log?: string
  /**
   * 日志组Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PkgId?: string
  /**
   * 日志Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PkgLogId?: string
  /**
   * 时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time?: number
  /**
   * 日志所属的容器名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContainerName?: string
}

/**
 * ModifyIntegrationTask请求参数结构体
 */
export interface ModifyIntegrationTaskRequest {
  /**
   * 任务信息
   */
  TaskInfo: IntegrationTaskInfo
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 默认false . 为true时表示走回滚节点逻辑
   */
  RollbackFlag?: boolean
}

/**
 * DescribeRuleDimStat返回参数结构体
 */
export interface DescribeRuleDimStatResponse {
  /**
   * 结果
   */
  Data?: RuleDimStat
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LineageCommonInfoVO
 */
export interface LineageCommonInfoVO {
  /**
   * 当前节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurrentResource?: LineageResouce
  /**
   * 上游节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet?: Array<LineageNodeInfoVO>
  /**
   * 下游节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet?: Array<LineageNodeInfoVO>
  /**
   * 下游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount?: number
  /**
   * 上游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount?: number
  /**
   * 父/子节点是否展示上下游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamCountFlag?: boolean
}

/**
 * DescribeTaskAlarmRegulations返回参数结构体
 */
export interface DescribeTaskAlarmRegulationsResponse {
  /**
   * 告警规则信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAlarmInfos?: Array<TaskAlarmInfo>
  /**
   * 总记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表的元数据信息
 */
export interface ColumnBasicInfo {
  /**
   * 表的全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 数据源全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 数据源名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据库名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName?: string
  /**
   * 数据类型,string/int等
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataType?: string
  /**
   * 字段类型, varchar(32)/int(10)等
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnType?: string
  /**
   * 字段默认值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnDefault?: string
  /**
   * 索引类型, PRI/MUL/PARTITION等,普通字段该值为空串
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnKey?: string
  /**
   * 字段顺序标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnPosition?: number
  /**
   * 字段注释
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnComment?: string
  /**
   * 数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  StoreType?: string
  /**
   * 所属项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 所属项目英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 所属项目中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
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
   * 精度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scale?: number
}

/**
 * DescribeWorkflowInfoById请求参数结构体
 */
export interface DescribeWorkflowInfoByIdRequest {
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * CreateDataSource请求参数结构体
 */
export interface CreateDataSourceRequest {
  /**
   * 数据源名称，在相同SpaceName下，数据源名称不能为空
   */
  Name: string
  /**
   * 数据源类别：绑定引擎、绑定数据库
   */
  Category: string
  /**
   * 数据源类型:枚举值
   */
  Type: string
  /**
   * 归属项目ID
   */
  OwnerProjectId: string
  /**
   * 归属项目Name
   */
  OwnerProjectName: string
  /**
   * 归属项目Name中文
   */
  OwnerProjectIdent: string
  /**
   * 业务侧数据源的配置信息扩展
   */
  BizParams?: string
  /**
   * 数据源的配置信息，以JSON KV存储，根据每个数据源类型不同，而KV存储信息不同
   */
  Params?: string
  /**
   * 数据源描述信息
   */
  Description?: string
  /**
   * 数据源展示名，为了可视化查看
   */
  Display?: string
  /**
   * 若数据源列表为绑定数据库，则为db名称
   */
  DatabaseName?: string
  /**
   * 数据源引擎的实例ID，如CDB实例ID
   */
  Instance?: string
  /**
   * 数据源数据源的可见性，1为可见、0为不可见。默认为1
   */
  Status?: number
  /**
   * 数据源所属的业务空间名称
   */
  ClusterId?: string
  /**
   * 是否采集
   */
  Collect?: string
  /**
   * cos桶信息
   */
  COSBucket?: string
  /**
   * cos region
   */
  COSRegion?: string
  /**
   * 连接测试结果
   */
  ConnectResult?: string
  /**
   * 开发环境数据源配置
   */
  DevelopmentParams?: string
  /**
   * 新建数据源的项目ID
   */
  ProjectId?: string
}

/**
 * ReportSchema返回参数结构体
 */
export interface ReportSchemaResponse {
  /**
   * 元数据唯一id
   */
  Guid?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集成节点schema映射
 */
export interface IntegrationNodeSchemaMapping {
  /**
   * 任务节点的源schema id
   */
  SourceSchemaId: string
  /**
   * 任务节点目标schema id
   */
  SinkSchemaId: string
}

/**
 * DescribeTrendStat返回参数结构体
 */
export interface DescribeTrendStatResponse {
  /**
   * 结果
   */
  Data?: Array<RuleExecDateStat>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRealTimeTaskSpeed请求参数结构体
 */
export interface DescribeRealTimeTaskSpeedRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 带毫秒的时间戳
   */
  StartTime: number
  /**
   * 带毫秒的时间戳
   */
  EndTime: number
  /**
   * 粒度，1或者5
   */
  Granularity: number
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * UpdateDataModelRegistryInfo请求参数结构体
 */
export interface UpdateDataModelRegistryInfoRequest {
  /**
   * 云应用的实例id
   */
  CloudappId: string
  /**
   * 数语的CAM角色
   */
  AppCamRole: string
  /**
   * 数语的公网访问ip
   */
  Ip?: string
  /**
   * 数语的公网访问端口
   */
  Port?: number
  /**
   * 数语的CAM角色id
   */
  AppCamRoleId?: string
  /**
   * 服务提供方
   */
  Provider?: string
  /**
   * 租户id
   */
  TenantId?: string
  /**
   * 主账号id
   */
  OwnId?: string
  /**
   * VpcId
   */
  VpcId?: string
  /**
   * Vpc地域
   */
  VpcRegion?: string
  /**
   * 数语的内网访问ip
   */
  Pip?: string
  /**
   * 数语的内网访问端口
   */
  Pport?: number
  /**
   * 是否开放公网访问数语, 1:是，0:否，默认1开放
   */
  IsPublic?: number
}

/**
 * 批量操作出参
 */
export interface BatchTaskOperateNew {
  /**
   * <p>操作Id</p><p>可使用JobId字段通过ListBatchDetail接口 查询异步操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: number
}

/**
 * DescribeRuleDimStat请求参数结构体
 */
export interface DescribeRuleDimStatRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间，时间戳到秒
   */
  BeginDate: string
  /**
   * 结束时间，时间戳到秒
   */
  EndDate: string
}

/**
 * DescribeRuleTemplates返回参数结构体
 */
export interface DescribeRuleTemplatesResponse {
  /**
   * 规则模板列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<RuleTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReportTable请求参数结构体
 */
export interface ReportTableRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称,字符长度128内
   */
  DatabaseName: string
  /**
   * table名称,字符长度128内
   */
  TableName: string
  /**
   * 表类型,VIEW/TABLE
   */
  Type: string
  /**
   * schema名称,字符长度128内
   */
  SchemaName?: string
  /**
   * 描述,字符长度1000内
   */
  Description?: string
  /**
   * 创建时间戳,毫秒,为空默认当前时间
   */
  CreateTime?: number
  /**
   * 修改时间戳,毫秒,为空默认当前时间
   */
  ModifiedTime?: number
  /**
   * 字段信息
   */
  Columns?: Array<ReportColumnInfo>
}

/**
 * 分区参数
 */
export interface Partition {
  /**
   * 分区转换策略
   */
  Transform?: string
  /**
   * 分区字段名
   */
  Name?: string
  /**
   * 策略参数
   */
  TransformArgs?: Array<string>
}

/**
 * 是否支持creat 或ddl
 */
export interface CreateAndDDLSupport {
  /**
   * 是否支持select
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportSelect?: boolean
  /**
   * 是否支持ddl
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportDdl?: boolean
}

/**
 * CreateIntegrationNode返回参数结构体
 */
export interface CreateIntegrationNodeResponse {
  /**
   * 节点
   */
  Id?: string
  /**
   * 当前任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务属性
 */
export interface TaskInnerInfo {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 任务名
   */
  TaskName?: string
  /**
   * 工作流id
   */
  WorkflowId?: string
  /**
   * 周期类型  0:crontab类型, 1:分钟，2:小时，3:天，4:周，5:月，6:一次性，7:用户驱动，10:弹性周期 周,11:弹性周期 月,12:年,13:即时触发Instant类型，与正常周期调度任务逻辑隔离
   */
  CycleType?: number
  /**
   * 虚拟任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualTaskId?: string
  /**
   * 虚拟任务标记
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualFlag?: boolean
  /**
   * 真实任务工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealWorkflowId?: string
  /**
   * 步长
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * 调度配置-弹性周期配置，小时/周/月/年调度才有，小时任务指定每天的0点3点4点跑，则为 0,3,4。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * 分支，依赖关系，and/or, 默认and
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyRel?: string
  /**
   * 是否支持工作流依赖 yes / no 默认 no
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyWorkflow?: string
}

/**
 * DescribeDsTaskVersionInfo返回参数结构体
 */
export interface DescribeDsTaskVersionInfoResponse {
  /**
   * 任务版本详情信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TaskVersionDsDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDsFolder返回参数结构体
 */
export interface CreateDsFolderResponse {
  /**
   * 文件夹Id，null则创建失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeManualTriggerRecordPage请求参数结构体
 */
export interface DescribeManualTriggerRecordPageRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>触发运行名称</p>
   */
  TriggerName?: string
  /**
   * <p>工作流过滤关键字，工作流名称 or 工作流ID</p>
   */
  WorkflowKeyword?: string
  /**
   * <p>触发运行提交人过滤，多个提交人用英文逗号分割</p>
   */
  Creator?: string
  /**
   * <p>触发提交创建时间过滤，起始时间</p>
   */
  TriggerStartTime?: string
  /**
   * <p>触发提交创建时间过滤，结束时间</p>
   */
  TriggerEndTime?: string
  /**
   * <p>页码，整型</p>
   */
  PageNumber?: number
  /**
   * <p>每页数目，整型</p>
   */
  PageSize?: number
  /**
   * <p>触发ID</p>
   */
  TriggerId?: string
}

/**
 * 开发空间-获取数据开发脚本信息响应体
 */
export interface UserFileInfo {
  /**
   * 资源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 文件类型，如 jar zip 等
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileExtensionType?: string
  /**
   * 文件上传类型，资源管理为 resource
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 文件MD5值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Md5Value?: string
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
   * 文件大小，单位为字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 本地路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPath?: string
  /**
   * 本地临时路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalTempPath?: string
  /**
   * 远程路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemotePath?: string
  /**
   * 文件拥有者名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 文件拥有者uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 文件深度
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathDepth?: number
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 附加信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: Array<ParamInfo>
  /**
   * 本地临时压缩文件绝对路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZipPath?: string
  /**
   * 文件所属存储桶
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * 文件所属存储桶的地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteName?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteOwner?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorName?: string
  /**
   * 附加信息 base64编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  EncodeExtraInfo?: string
}

/**
 * FreezeOpsTasks请求参数结构体
 */
export interface FreezeOpsTasksRequest {
  /**
   * 任务列表
   */
  Tasks: Array<SimpleTaskInfo>
  /**
   * 任务操作是否消息通知下游任务责任人
   */
  OperateIsInform: boolean
  /**
   * 是否终止已生成的实例
   */
  KillInstance?: boolean
}

/**
 * 任务运行历史分页记录
 */
export interface InstanceOpsInfoPage {
  /**
   * 总记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<InstanceOpsDto>
}

/**
 * 任务参数Dto
 */
export interface ParameterTaskDsDto {
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey?: string
  /**
   * 参数定义
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamDefine?: string
  /**
   * 参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamValue?: string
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
   * 任务参数输入类型, 取值示例

- text    文本输入

- kv     k-v输入
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputType?: string
}

/**
 * DescribeRules返回参数结构体
 */
export interface DescribeRulesResponse {
  /**
   * 规则列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<Rule>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流运行信息
 */
export interface WorkFlowExecuteDto {
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 工作流运行状态 0：等待运行、1：运行中、2：运行完成、3：运行出错
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
}

/**
 * DescribeRealViewSchemaPage返回参数结构体
 */
export interface DescribeRealViewSchemaPageResponse {
  /**
   * 数据库schema信息列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DatabaseSchemaIInfo>
  /**
   * 页码
   */
  PageNumber?: number
  /**
   * 每页记录数
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 血缘字段信息
 */
export interface ColumnLineageInfo {
  /**
   * 血缘id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId: string
  /**
   * 字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName?: string
  /**
   * 字段中文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnNameCn?: string
  /**
   * 字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnType?: string
  /**
   * 关系参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelationParams?: string
  /**
   * 参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * 父id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId?: string
  /**
   * 元数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType?: string
  /**
   * 元数据类型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreTypeName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 字段全名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedName?: string
  /**
   * 下游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount?: number
  /**
   * 上游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount?: number
  /**
   * 描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 由中心节点出发的路径信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrefixPath?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 任务id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<string>
  /**
   * 父节点列表字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet?: string
  /**
   * 子节点列表字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet?: string
  /**
   * 额外参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtParams?: Array<LineageParamRecord>
  /**
   * 表ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
}

/**
 * TriggerManualTasks请求参数结构体
 */
export interface TriggerManualTasksRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 触发运行名称
   */
  TriggerName: string
  /**
   * 运行范围 ENTIRE_WORKFLOW or SPECIFIED_TASK
   */
  TriggerScope: string
  /**
   * 运行数据时间列表
   */
  DataTimeList: Array<string>
  /**
   * 手动工作流ID
   */
  WorkflowId: string
  /**
   * 备注
   */
  Remark?: string
  /**
   * 需要运行的手动工作流任务列表TriggerScope=ENTIRE_WORKFLOW 时无需传此参数，TriggerScope=SPECIFIED_TASK此参数必传
   */
  TaskIds?: Array<string>
  /**
   * 用户提交运行时指定的调度资源组，未指定时使用任务配置的调度资源组
   */
  SchedulerResourceGroup?: string
  /**
   * 用户提交运行时指定的集成资源组，未指定时使用任务配置的集成资源组
   */
  IntegrationResourceGroup?: string
  /**
   * 执行顺序 ASC、RAND、DESC
   */
  ExecOrder?: string
  /**
   * 自定义参数，最高优先级
   */
  CustomParams?: Array<KVPair>
  /**
   * 页面反显使用，无业务含义
   */
  ExtraParams?: string
  /**
   * 实例时间的时区
   */
  ScheduleTimeZone?: string
  /**
   * 时间类型，DATA_TIME：数据时间、SCHEDULE_TIME：计划调度时间, 为空时会被当成DATA_TIME处理
   */
  TimeType?: string
}

/**
 * 表的元数据信息
 */
export interface TableMetaNoColumn {
  /**
   * <p>表的全局唯一ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * <p>表名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * <p>数据源全局唯一ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * <p>所属集群名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * <p>数据源名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * <p>数据库名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>表路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePath?: string
  /**
   * <p>表中文名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameCn?: string
  /**
   * <p>元数据租户ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreId?: number
  /**
   * <p>技术类型，可用值:HIVE,MYSQL,KAFKA, HBASE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType?: string
  /**
   * <p>表描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>列分隔符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnSeparator?: string
  /**
   * <p>存储格式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageFormat?: string
  /**
   * <p>存储量，字节数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * <p>表类型，如hive MANAGED_TABLE;EXTERNAL_TABLE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>最近数据变更时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>最近DDL变更时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DdlModifyTime?: string
  /**
   * <p>数据最后访问时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAccessTime?: string
  /**
   * <p>所属项目英文名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>所属数据目录id（可能多个）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogIds?: Array<string>
  /**
   * <p>所属数据目录（可能多个）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogNames?: Array<string>
  /**
   * <p>true已收藏/false表示未收藏状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasFavorite?: boolean
  /**
   * <p>存储量，已转为适合的单位展示</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSizeWithUnit?: string
  /**
   * <p>数据源引擎的实例ID：如EMR集群实例ID/数据源实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * <p>数据来源技术类型：HIVE/MYSQL/HBASE/KAFKA等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechnologyType?: string
  /**
   * <p>表英文名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameEn?: string
  /**
   * <p>项目Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>Kafka Topic 分区数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Partitions?: string
  /**
   * <p>Kafka Topic 副本数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReplicationFactor?: string
  /**
   * <p>所属项目英中文名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * <p>数据最后修改时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataModifyTime?: string
  /**
   * <p>集群ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>当前用户是否有管理员权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasAdminAuthority?: boolean
  /**
   * <p>数据源展示名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceDisplayName?: string
  /**
   * <p>数据库ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>租户下对表的收藏总次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FavoriteCount?: number
  /**
   * <p>租户下对表的点赞总次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LikeCount?: number
  /**
   * <p>true已点赞/false表示未点赞状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasLike?: boolean
  /**
   * <p>表的资产评分</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePropertyScore?: TablePropertyScore
  /**
   * <p>表的热度值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableHeat?: TableHeat
  /**
   * <p>数据源ownerProjectId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerProjectId?: string
  /**
   * <p>表负责人ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerId?: string
  /**
   * <p>系统源-CLUSTER, DB-自定义源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceCategory?: string
  /**
   * <p>表采集类型<br>TABLE, VIEW, MANAGED_TABLE(Hive管理表), EXTERNAL_TABLE(Hive外部表), VIRTUAL_VIEW(虚拟视图), MATERIALIZED_VIEW(物化视图), LATERAL_VIEW, INDEX_TABLE(索引表), END_SELECT(查询结构), INSTANCE(中间临时表类型(数据血缘)), CDW(CDW表类型)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaCrawlType?: string
  /**
   * <p>是否视图</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsView?: boolean
  /**
   * <p>存储位置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Location?: string
  /**
   * <p>生命周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeCycleTime?: number
  /**
   * <p>判断是否是分区表1 是 0否</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartitionTable?: number
  /**
   * <p>分区字段 key</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionColumns?: Array<string>
  /**
   * <p>分区时间格式：yyyy-MM-dd</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateFormat?: string
  /**
   * <p>生命周期-分区保留天数【分区保留策略时有效】</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionExpireDays?: number
  /**
   * <p>表附属信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableProperties?: Array<TableMetaProperty>
  /**
   * <p>环境，取值 prod或者 dev</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environment?: string
  /**
   * <p>数据库模式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: string
  /**
   * <p>关联数据眼信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectDatasourceList?: Array<GovDatasourceInfo>
  /**
   * <p>采集任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobId?: string
  /**
   * <p>采集任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobName?: string
  /**
   * <p>数据源urn</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Urn?: string
  /**
   * <p>是否有修改业务权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasBizPermission?: boolean
  /**
   * <p>引擎侧创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerByEngine?: string
  /**
   * <p>用户无映射账户，请先完成账户映射后再来申请。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorTips?: string
  /**
   * <p>是否支持select or ddl</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IfSupportCreateAndDDL?: CreateAndDDLSupport
  /**
   * <p>资产来源 历史默认值都是CRAWLER</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFromType?: string
  /**
   * <p>引擎侧责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineOwner?: string
  /**
   * <p>数据分层UUID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerUuid?: string
  /**
   * <p>数据分层名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerName?: string
  /**
   * <p>字段数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnCount?: number
  /**
   * <p>权限标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePermissionFlag?: boolean
  /**
   * <p>资产状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetStatus?: number
  /**
   * <p>资产等级</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetLevel?: number
  /**
   * <p>资产code</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetCode?: string
  /**
   * <p>审批状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetAuditStatus?: string
  /**
   * <p>发布时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishedTime?: string
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagInfoList?: Array<LabelTag>
  /**
   * <p>标签值选择列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueSelections?: Array<LabelValueSelection>
  /**
   * <p>命名空间 - 对应TC-Catalog</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace?: string
  /**
   * <p>Catalog来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaFrom?: string
  /**
   * <p>引擎侧创建者</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineCreator?: string
  /**
   * <p>项目状态：0：禁用，1：启用，-3:禁用中，2：启用中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectStatus?: number
}

/**
 * RestoreRecycleBinFiles返回参数结构体
 */
export interface RestoreRecycleBinFilesResponse {
  /**
   * 恢复状态
   */
  Data?: Array<RestoreFileDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务血缘信息，包括源表和目标表
 */
export interface TaskLineageInfoPair {
  /**
   * 表血缘-源表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceTable?: TaskLineageInfo
  /**
   * 表血缘-目标表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTable?: TaskLineageInfo
}

/**
 * BindProjectExecutorResource请求参数结构体
 */
export interface BindProjectExecutorResourceRequest {
  /**
   * 执行资源组id
   */
  ExecutorGroupId: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 需要绑定项目的资源包id集合，为空则绑定整个资源组
   */
  ExecutorResourcePackageIds?: Array<string>
  /**
   * 可选: 需要绑定的多个项目id, 若申明将带上ProjectId一起绑定
   */
  ProjectIdList?: Array<string>
}

/**
 * JudgeResourceFile返回参数结构体
 */
export interface JudgeResourceFileResponse {
  /**
   * 资源文件完整路径
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取数据服务API的发布态信息列表过滤条件
 */
export interface DataServicePublishedApiListFilter {
  /**
   * 请求路径关键词筛选
   */
  PathUrl?: string
  /**
   * Api名称关键词筛选
   */
  Keyword?: string
  /**
   * Api认证方式筛选 0:免认证 1:应用认证
   */
  AuthTypes?: Array<number | bigint>
  /**
   * 服务Api状态 1:已上线  3:已下线
   */
  ApiStatus?: Array<number | bigint>
  /**
   * API配置方式 0:向导、1、脚本、2、注册Api
   */
  ConfigTypes?: Array<number | bigint>
}

/**
 * SubmitTask请求参数结构体
 */
export interface SubmitTaskRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 版本备注
   */
  VersionRemark: string
  /**
   * 是否启动调度
   */
  StartScheduling: boolean
}

/**
 * ListInstances返回参数结构体
 */
export interface ListInstancesResponse {
  /**
   * 实例结果集
   */
  Data?: InstancePageVO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableMetas请求参数结构体
 */
export interface DescribeTableMetasRequest {
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤字段:
dbName-数据库名称
bizCatalogIds-资产目录ID
DataLayerUuid-数仓分层ID
ownerAccount-负责人ID
assetStatus-资产状态：1-已上架 0-未上架
assetLevel-资产等级：40-核心30-重要 20-一般 10-临时 
msTypes-数据源类型：例如TENCENT_MYSQL-腾讯云MySQL，数据源类型ID可参考
[
  {
    "DisplayName": "TCHouse-P",
    "Id": "TCHOUSE_P"
  },
  {
    "DisplayName": "Iceberg",
    "Id": "ICEBERG"
  },
  {
    "DisplayName": "Hive",
    "Id": "HIVE"
  },
  {
    "DisplayName": "HBase",
    "Id": "HBASE"
  },
  {
    "DisplayName": "DLC",
    "Id": "DLC"
  },
  {
    "DisplayName": "腾讯云MySQL",
    "Id": "TENCENT_MYSQL"
  },
  {
    "DisplayName": "TCHouse-D",
    "Id": "TCHOUSE_D"
  },
  {
    "DisplayName": "TCHouse-C",
    "Id": "TCHOUSE_C"
  },
  {
    "DisplayName": "EMR StarRocks",
    "Id": "EMR_STARROCKS"
  },
  {
    "DisplayName": "Doris",
    "Id": "DORIS"
  },
  {
    "DisplayName": "MySQL",
    "Id": "MYSQL"
  },
  {
    "DisplayName": "Oracle",
    "Id": "ORACLE"
  },
  {
    "DisplayName": "PostgreSQL",
    "Id": "POSTGRE"
  },
  {
    "DisplayName": "SQL Server",
    "Id": "SQLSERVER"
  },
  {
    "DisplayName": "TDSQL PostgreSQL",
    "Id": "TDSQL_POSTGRE"
  },
  {
    "DisplayName": "Greenplum",
    "Id": "GREENPLUM"
  },
  {
    "DisplayName": "StarRocks",
    "Id": "STARROCKS"
  },
  {
    "DisplayName": "ClickHouse",
    "Id": "CLICKHOUSE"
  },
  {
    "DisplayName": "INFLUXDB",
    "Id": "INFLUXDB"
  },
  {
    "DisplayName": "达梦DM",
    "Id": "DM"
  },
  {
    "DisplayName": "OceanBase",
    "Id": "OCEANBASE"
  },
  {
    "DisplayName": "TDSQL MySQL",
    "Id": "TDSQL_MYSQL"
  },
  {
    "DisplayName": "GaussDB",
    "Id": "GAUSSDB"
  }
]
projectIds-归属项目ID
keyword-关键字，支持表名/表中文名/数据库名
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
}

/**
 * DescribeWorkflowByFordIds请求参数结构体
 */
export interface DescribeWorkflowByFordIdsRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 文件夹Id
   */
  FolderIdList: Array<string>
}

/**
 * 查询数据源分页列表
 */
export interface DataSourceInfoPage {
  /**
   * 分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 数据源列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows?: Array<DataSourceInfo>
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber?: number
  /**
   * 快照Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotId?: string
}

/**
 * 任务分页查询
 */
export interface OpsTaskInfoPage {
  /**
   * 页号
   */
  PageNumber: number
  /**
   * 页大小
   */
  PageSize: number
  /**
   * 任务列表信息
   */
  Items: Array<TaskOpsDto>
  /**
   * 总页数
   */
  TotalPage: number
  /**
   * 页数
   */
  PageCount?: number
  /**
   * 总条数
   */
  TotalCount?: number
}

/**
 * DescribeRuleGroupExecResultsByPage请求参数结构体
 */
export interface DescribeRuleGroupExecResultsByPageRequest {
  /**
   * 分页序号
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * 事件实例
 */
export interface EventCaseAuditLogOptDto {
  /**
   * 事件实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CaseId?: string
  /**
   * 事件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName?: string
  /**
   * 事件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventType?: string
  /**
   * 事件分割类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventSubType?: string
  /**
   * 事件广播类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventBroadcastType?: string
  /**
   * 事件实例存活时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TTL?: number
  /**
   * 事件实例存活时间单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeUnit?: string
  /**
   * 数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Dimension?: string
  /**
   * 事件实例状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 事件实例触发时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventTriggerTimestamp?: string
  /**
   * 事件实例消费时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogTimestamp?: string
  /**
   * 事件实例描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 消费次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumeCount?: number
}

/**
 * DescribeTableLineage请求参数结构体
 */
export interface DescribeTableLineageRequest {
  /**
   * 查询方向枚举值

- INPUT
- OUTPUT
- BOTH
   */
  Direction: string
  /**
   * 表信息
   */
  Data: TableLineageInfo
  /**
   * 单次查询入度,默认 1
   */
  InputDepth?: number
  /**
   * 单次查询出度,默认 1
   */
  OutputDepth?: number
  /**
   * 额外参数（传递调用方信息）
   */
  ExtParams?: Array<LineageParamRecord>
  /**
   * 是否过滤临时表,默认true
   */
  IgnoreTemp?: boolean
  /**
   * 是否递归查询二级节点数目，默认为true
   */
  RecursiveSecond?: boolean
}

/**
 * KillOpsMakePlanInstances请求参数结构体
 */
export interface KillOpsMakePlanInstancesRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 补录计划ID
   */
  PlanId: string
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
  /**
   * 补录计划名
   */
  PlanName?: string
}

/**
 * AddProjectUserRole返回参数结构体
 */
export interface AddProjectUserRoleResponse {
  /**
   * 返回数据
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDimensionWeight返回参数结构体
 */
export interface ModifyDimensionWeightResponse {
  /**
   * 更新权重是否成功
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchResumeIntegrationTasks返回参数结构体
 */
export interface BatchResumeIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 本次批量操作涉及任务，用于审计
   */
  TaskNames?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 上报表元数据的字段结构
 */
export interface ReportColumnInfo {
  /**
   * 字段名称,字符长度128内
   */
  Name: string
  /**
   * 字段类型,字符长度128内
   */
  Type: string
  /**
   * 字段位置,1开始
   */
  Position: number
  /**
   * 字段描述,字符长度256内
   */
  Description?: string
  /**
   * 创建时间戳,毫秒,为空默认当前时间
   */
  CreateTime?: string
  /**
   * 修改时间戳,毫秒,为空默认当前时间
   */
  ModifiedTime?: string
}

/**
 * DescribeFieldBasicInfo返回参数结构体
 */
export interface DescribeFieldBasicInfoResponse {
  /**
   * 字段元数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnBasicInfoList?: Array<ColumnBasicInfo>
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ColumnItem
 */
export interface ColumnItem {
  /**
   * ColumnName1
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName?: string
  /**
   * ColumnName1
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnRef?: string
}

/**
 * 规则组执行结果
 */
export interface RuleGroupExecResult {
  /**
   * 规则组执行ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupExecId?: number
  /**
   * 规则组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * 触发类型：1-手动触发，2-调度事件触发，3-周期调度触发
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: number
  /**
   * 执行时间 yyyy-MM-dd HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecTime?: string
  /**
   * 执行状态（1.已提交 2.检测中 3.正常 4.异常）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 异常规则数
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRuleCount?: number
  /**
   * 总规则数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRuleCount?: number
  /**
   * 源表负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * 源表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 数据库id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 有无权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: boolean
  /**
   * 执行详情，调度计划或者关联生产任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecDetail?: string
  /**
   * 执行引擎类型，可选值：MYSQL, HIVE, SPARK, LIVY, DLC, GBASE, CDW_PG, TCHouse-P, DORIS, TCHouse-D
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineType?: string
  /**
   * 规则执行结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleExecResultVOList?: Array<RuleExecResult>
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 本地规则表id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupTableId?: string
  /**
   * 集群部署类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterDeployType?: string
  /**
   * 实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 数据库所属环境，0.未定义，1.生产 2.开发
注意：此字段可能返回 null，表示取不到有效值。
   */
  DsEnvType?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 实例状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatus?: string
  /**
   * 实例运行的开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 实例运行的结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
  /**
   * 监控名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupName?: string
  /**
   * 判断是否屏蔽监控 0.屏蔽 1.不屏蔽
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupExist?: string
}

/**
 * 按表名查询的查询条件
 */
export interface TableNameFilter {
  /**
   * 数据源类型
   */
  MsType?: string
  /**
   * 数据源id
   */
  DatasourceId?: number
  /**
   * 数据库名称
   */
  DatabaseName?: string
  /**
   * schema
   */
  SchemaName?: string
  /**
   * 表名
   */
  Name?: string
}

/**
 * 表的元数据信息
 */
export interface TableMeta {
  /**
   * 表的全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * 数据源全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * 所属集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * 数据源名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePath?: string
  /**
   * 表中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameCn?: string
  /**
   * 元数据租户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreId?: number
  /**
   * 技术类型，可用值:HIVE,MYSQL,KAFKA, HBASE
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType?: string
  /**
   * 表描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 列分隔符
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnSeparator?: string
  /**
   * 存储格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageFormat?: string
  /**
   * 存储量，字节数
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * 表类型，如hive MANAGED_TABLE;EXTERNAL_TABLE
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 最近数据变更时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 最近DDL变更时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  DdlModifyTime?: string
  /**
   * 数据最后访问时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAccessTime?: string
  /**
   * 所属项目英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 所属数据目录id（可能多个）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogIds?: Array<string>
  /**
   * 所属数据目录（可能多个）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogNames?: Array<string>
  /**
   * true已收藏/false表示未收藏状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasFavorite?: boolean
  /**
   * 存储量，已转为适合的单位展示
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSizeWithUnit?: string
  /**
   * 数据源引擎的实例ID：如EMR集群实例ID/数据源实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 数据来源技术类型：HIVE/MYSQL/HBASE/KAFKA等
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechnologyType?: string
  /**
   * 表英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameEn?: string
  /**
   * 项目Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * Kafka Topic 分区数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Partitions?: string
  /**
   * Kafka Topic 副本数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReplicationFactor?: string
  /**
   * 所属项目英中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 数据最后修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataModifyTime?: string
  /**
   * 集群ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 当前用户是否有管理员权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasAdminAuthority?: boolean
  /**
   * 数据源展示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceDisplayName?: string
  /**
   * 数据库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 租户下对表的收藏总次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FavoriteCount?: number
  /**
   * 租户下对表的点赞总次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LikeCount?: number
  /**
   * true已点赞/false表示未点赞状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasLike?: boolean
  /**
   * 表的资产评分
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePropertyScore?: TablePropertyScore
  /**
   * 表的热度值
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableHeat?: TableHeat
  /**
   * 数据源ownerProjectId
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerProjectId?: string
  /**
   * 表负责人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerId?: string
  /**
   * 系统源-CLUSTER, DB-自定义源
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceCategory?: string
  /**
   * 表字段信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<SearchColumnDocVO>
  /**
   * 表采集类型
TABLE, VIEW, MANAGED_TABLE(Hive管理表), EXTERNAL_TABLE(Hive外部表), VIRTUAL_VIEW(虚拟视图), MATERIALIZED_VIEW(物化视图), LATERAL_VIEW, INDEX_TABLE(索引表), END_SELECT(查询结构), INSTANCE(中间临时表类型(数据血缘)), CDW(CDW表类型)
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaCrawlType?: string
  /**
   * 是否视图
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsView?: boolean
  /**
   * 存储位置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Location?: string
  /**
   * 生命周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeCycleTime?: number
  /**
   * 判断是否是分区表1 是 0否
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartitionTable?: number
  /**
   * 分区字段 key
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionColumns?: Array<string>
  /**
   * 分区时间格式：yyyy-MM-dd
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateFormat?: string
  /**
   * 生命周期-分区保留天数【分区保留策略时有效】
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionExpireDays?: number
  /**
   * 表附属信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableProperties?: Array<TableMetaProperty>
  /**
   * 环境，取值 prod或者 dev
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environment?: string
  /**
   * 数据库模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: string
  /**
   * 关联数据眼信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectDatasourceList?: Array<GovDatasourceInfo>
  /**
   * 采集任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobId?: string
  /**
   * 采集任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobName?: string
  /**
   * 数据源urn
注意：此字段可能返回 null，表示取不到有效值。
   */
  Urn?: string
  /**
   * 是否有修改业务权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasBizPermission?: boolean
  /**
   * 引擎侧创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerByEngine?: string
  /**
   * 用户无映射账户，请先完成账户映射后再来申请。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorTips?: string
  /**
   * 是否支持select or ddl
注意：此字段可能返回 null，表示取不到有效值。
   */
  IfSupportCreateAndDDL?: CreateAndDDLSupport
  /**
   * 资产来源 历史默认值都是CRAWLER
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFromType?: string
  /**
   * 引擎侧责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineOwner?: string
  /**
   * 数据分层UUID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerUuid?: string
  /**
   * 数据分层名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerName?: string
  /**
   * 字段数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnCount?: number
  /**
   * 权限标记
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePermissionFlag?: boolean
  /**
   * 资产状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetStatus?: number
  /**
   * 资产等级
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetLevel?: number
  /**
   * 资产code
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetCode?: string
  /**
   * 审批状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetAuditStatus?: string
  /**
   * 发布时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishedTime?: string
  /**
   * 标签列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagInfoList?: Array<LabelTag>
  /**
   * 标签值选择列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueSelections?: Array<LabelValueSelection>
  /**
   * 命名空间 - 对应TC-Catalog
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace?: string
  /**
   * Catalog来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaFrom?: string
  /**
   * 引擎侧创建者
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineCreator?: string
  /**
   * 项目状态：0：禁用，1：启用，-3:禁用中，2：启用中
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectStatus?: number
}

/**
 * 告警事件详情
 */
export interface AlarmEventInfo {
  /**
   * 告警ID
   */
  AlarmId: string
  /**
   * 告警时间
   */
  AlarmTime: string
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 规则名称
   */
  RegularName: string
  /**
   * 告警级别,0表示普通，1表示重要，2表示紧急
   */
  AlarmLevel: number
  /**
   * 告警方式,多个用逗号隔开（1:邮件，2:短信，3:微信，4:语音，5:代表企业微信，6:http）
   */
  AlarmWay: number
  /**
   * 告警接收人Id，多个用逗号隔开
   */
  AlarmRecipientId: string
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 告警指标,0表示任务失败，1表示任务运行超时，2表示任务停止，3表示任务暂停
   */
  AlarmIndicator?: number
  /**
   * 告警指标描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicatorDesc?: string
  /**
   * 指标阈值，1表示离线任务第一次运行失败，2表示离线任务所有重试完成后失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: number
  /**
   * 预计的超时时间，分钟级别
注意：此字段可能返回 null，表示取不到有效值。
   */
  EstimatedTime?: number
  /**
   * 实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 0：部分成功，1：全部成功，2：全部失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsSendSuccess?: number
  /**
   * 是否在免打扰时间内，0:否, 1:是
注意：此字段可能返回 null，表示取不到有效值。
   */
  InQuitePeriods?: number
  /**
   * 告警记录id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: number
  /**
   * 消息ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  MessageId?: string
  /**
   * 阈值计算算子，1 : 大于 2 ：小于
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: number
  /**
   * 告警规则ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegularId?: string
  /**
   * 告警接收人昵称
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientName?: string
  /**
   * 告警任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: number
  /**
   * 发送结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  SendResult?: string
  /**
   * 监控对象id
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorObjectId?: string
  /**
   * 监控对象名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorObjectName?: string
  /**
   * 指标阈值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: number
  /**
   * 告警原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmReason?: string
  /**
   * 近范围值
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorTimeRangeValue?: number
  /**
   * 近范围单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorTimeRangeUnit?: string
  /**
   * 同步类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyncType?: number
}

/**
 * key-value 键值对
 */
export interface ExtensionInfoVO {
  /**
   * key
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * value
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * 历史实例信息
 */
export interface RealtimeTaskInstanceVO {
  /**
   * <p>实例生成时间</p>
   */
  InstanceDate?: string
  /**
   * <p>实例id</p>
   */
  RunningOrderId?: number
}

/**
 * TriggerManualTasks返回参数结构体
 */
export interface TriggerManualTasksResponse {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestFromSource?: string
  /**
   * 详情结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ManualTriggerRecordOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskLineage请求参数结构体
 */
export interface DescribeTaskLineageRequest {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 任务ID
   */
  TaskId?: string
}

/**
 * 实时任务同步速度 字节/s
 */
export interface BytesSpeed {
  /**
   * 节点类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeType: string
  /**
   * 节点名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeName: string
  /**
   * 速度值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<SpeedValue>
}

/**
 * RegisterDsEvent请求参数结构体
 */
export interface RegisterDsEventRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 事件名称
   */
  Name: string
  /**
   * 事件周期类型 1、分钟：MIN    2、小时 ：HOUR    3、天：DAY
   */
  EventSubType: string
  /**
   * 事件存活时间，值为大于0的整数
   */
  TimeToLive: string
  /**
   * 事件存活时间单位	1、天：DAYS    2、分钟：MINUTES
   */
  TimeUnit: string
  /**
   * 事件所属人，账号昵称
   */
  Owner: string
  /**
   * 事件描述
   */
  Description: string
  /**
   * 事件类型GENERAL、TIME_SERIES
   * @deprecated
   */
  EventType?: string
  /**
   * 事件广播类型SINGLE、BROADCAST
   * @deprecated
   */
  EventBroadcastType?: string
  /**
   * 时间格式
   * @deprecated
   */
  DimensionFormat?: string
  /**
   * 事件消费有效次数
   */
  ValidConsumeCount?: number
}

/**
 * CheckTaskNameExist请求参数结构体
 */
export interface CheckTaskNameExistRequest {
  /**
   * 项目id/工作空间id
   */
  ProjectId: string
  /**
   * 任务类型（跟调度传参保持一致27）
   */
  TypeId: number
  /**
   * 任务名
   */
  TaskName: string
}

/**
 * 按天更新的表的资产评分
 */
export interface TablePropertyScore {
  /**
   * <p>表ID</p>
   */
  TableId?: string
  /**
   * <p>统计日期</p>
   */
  DayTime?: string
  /**
   * <p>表完整性评分</p>
   */
  Integrity?: number
  /**
   * <p>表保障性评分</p>
   */
  Safety?: number
  /**
   * <p>表及时性评分</p>
   */
  Timeliness?: number
  /**
   * <p>表稳定性评分</p>
   */
  Stability?: number
  /**
   * <p>表规范性评分</p>
   */
  Normative?: number
  /**
   * <p>资产评分平均分</p>
   */
  Average?: number
}

/**
 * 试运行子记录
 */
export interface TestRunningSubRecord {
  /**
   * <p>开发时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>执行平台执行id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
  /**
   * <p>执行平台子执行jobid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionSubJobId?: string
  /**
   * <p>开发侧提交的jobid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * <p>子记录id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetailId?: number
  /**
   * <p>试运行记录id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: number
  /**
   * <p>脚本内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContent?: string
  /**
   * <p>状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>耗时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeCost?: number
  /**
   * <p>结果总行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultTotalCount?: number
  /**
   * <p>预览结果行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultPreviewCount?: number
  /**
   * <p>结果文件路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultFilePath?: string
  /**
   * <p>预览结果文件路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultPreviewFilePath?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>序号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sequence?: string
  /**
   * <p>日志路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogFilePath?: string
  /**
   * <p>是否包含子结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasSubResultSet?: boolean
  /**
   * <p>脚本内容是否被截断</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContentTruncated?: boolean
  /**
   * <p>结果集表字符信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaInfoFilePath?: string
}

/**
 * DescribeFunctionKinds请求参数结构体
 */
export type DescribeFunctionKindsRequest = null

/**
 * DescribeInstancesByExecutors请求参数结构体
 */
export interface DescribeInstancesByExecutorsRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId?: string
  /**
   * <p>执行资源组ID</p>
   */
  ExecutorGroupIdList?: Array<string>
}

/**
 * DescribeInstanceDetailInfo返回参数结构体
 */
export interface DescribeInstanceDetailInfoResponse {
  /**
   * 生命周期结果
   */
  Data?: Array<InstanceLifeCycleOpsDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LineageProcessVO
 */
export interface LineageProcessVO {
  /**
   * 原始唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessId?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessType?: string
  /**
   * 任务子类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessSubType?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessName?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedId?: string
  /**
   * 来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Platform?: string
  /**
   * 额外扩展参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessProperties?: Array<LineageProperty>
}

/**
 * 任务直接关联的其他任务
 */
export interface RelatedTask {
  /**
   * 查询直接依赖方向，如UP、DOWN
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyDirection?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务调度周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * 任务状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 责任人名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 事件项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目展示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 所属工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 所属工作流名
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
}

/**
 * DescribeTemplateDimCount请求参数结构体
 */
export interface DescribeTemplateDimCountRequest {
  /**
   * 模板类型
   */
  Type?: number
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * CreateCodeTemplateVersion返回参数结构体
 */
export interface CreateCodeTemplateVersionResponse {
  /**
   * 批量操作JobId
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * boundle 绑定/解绑操作资源信息
 */
export interface BundleResource {
  /**
   * <p>资源类型，取值范围：</p>
<ul>
<li>WORKFLOW 工作流</li>
<li>TASK 任务</li>
<li>CODE_TEMPLATE 代码模版</li>
<li>RESOURCE 资源信息</li>
<li>EVENT 事件</li>
<li>PROJECT_PARAM 项目参数</li>
</ul>
   */
  ResourceType: string
  /**
   * 资源id
   */
  ResourceId?: string
  /**
   * 资源名称
   */
  ResourceName?: string
}

/**
 * DescribeInstanceByCycle返回参数结构体
 */
export interface DescribeInstanceByCycleResponse {
  /**
   * 统计结果
   */
  Data?: Array<TaskByCycle>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据服务入参
 */
export interface DataServiceRequestParam {
  /**
   * 参数名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamName: string
  /**
   * 绑定字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindField: string
  /**
   * 参数类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamType: string
  /**
   * 参数位置
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamPosition: string
  /**
   * 操作符
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator: string
  /**
   * 是否为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  NonEmpty: number
  /**
   * 默认值
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue?: string
  /**
   * 示例值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExampleValue?: string
  /**
   * 参数描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 关联标准编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  StdCode?: string
}

/**
 * 数据源环境信息
 */
export interface DataSourceEnvInfo {
  /**
   * 环境
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceType?: string
  /**
   * 集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceId?: string
  /**
   * env环境的数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvDataSourceId?: string
  /**
   * 配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizParams?: string
  /**
   * 是否支持tccatalog
   */
  TcCatalogOpen?: boolean
}

/**
 * SubmitTask返回参数结构体
 */
export interface SubmitTaskResponse {
  /**
   * 成功或者失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务扩展信息
 */
export interface AttributeItemOpsDto {
  /**
   * 属性键
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 属性值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 属性描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * 标签值选择列表
 */
export interface LabelValueSelection {
  /**
   * 标签ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelId?: number
  /**
   * 标签值ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
}

/**
 * DescribeDataCheckStat请求参数结构体
 */
export interface DescribeDataCheckStatRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间，时间戳到秒
   */
  BeginDate: string
  /**
   * 结束时间，时间戳到秒
   */
  EndDate: string
}

/**
 * RegisterEventListener返回参数结构体
 */
export interface RegisterEventListenerResponse {
  /**
   * 成功或者失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchReturn
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 群机器人订阅配置
 */
export interface SubscribeWebHook {
  /**
   * 群机器人类型，当前支持飞书
注意：此字段可能返回 null，表示取不到有效值。
   */
  HookType?: string
  /**
   * 群机器人webhook地址，配置方式参考https://cloud.tencent.com/document/product/1254/70736
注意：此字段可能返回 null，表示取不到有效值。
   */
  HookAddress?: string
}

/**
 * 数据资产操作标记
 */
export interface OperateOption {
  /**
   * 是否有修改归属项目权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasProjectPermission?: boolean
}

/**
 * RemoveSchema返回参数结构体
 */
export interface RemoveSchemaResponse {
  /**
   * 异步删除的任务id,用于查询执行状态
   */
  JobId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DiagnosePro请求参数结构体
 */
export interface DiagnoseProRequest {
  /**
   * 查询条件（当前接口TaskId和CurRunDate需要填充在该字段方可诊断）
   */
  SearchCondition: InstanceApiOpsRequest
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 实例列表
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 检查父任务类型, true: 检查父任务; false: 不检查父任务
   */
  CheckFather?: boolean
  /**
   * 重跑类型, 1: 自身; 3: 孩子; 2: 自身以及孩子
   */
  RerunType?: string
  /**
   * 实例依赖方式, 1: 自依赖; 2: 任务依赖; 3: 自依赖及父子依赖
   */
  DependentWay?: string
  /**
   * 重跑忽略事件监听与否
   */
  SkipEventListening?: boolean
  /**
   * 下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
}

/**
 * DescribeQualityScoreTrend返回参数结构体
 */
export interface DescribeQualityScoreTrendResponse {
  /**
   * 质量评分趋势视图
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: QualityScoreTrend
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务类型map
 */
export interface TaskTypeMap {
  /**
   * key
   */
  Key?: number
  /**
   * value
   */
  Value?: string
}

/**
 * DeleteTaskLineage返回参数结构体
 */
export interface DeleteTaskLineageResponse {
  /**
   * 操作结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例生命周期detail
 */
export interface InstanceLifeDetailDto {
  /**
   * **实例状态**
- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * 该状态开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * **实例生命周期阶段状态**

- WAIT_UPSTREAM 表示 等待事件/上游状态
- WAIT_RUN 表示 等待运行状态
- RUNNING 表示 运行中状态
- COMPLETE 表示 终态-完成
- FAILED 表示 终态-失败重试
- EXPIRED 表示 终态-失败
- SKIP_RUNNING 表示 终态-被上游分支节点跳过的分支
- HISTORY 表示 兼容2024-03-30之前的历史实例，之后实例无需关注次枚举类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetailState?: string
  /**
   * 该状态结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
}

/**
 * 工作流信息
 */
export interface Workflow {
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner: string
  /**
   * 责任人Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 项目标识
   */
  ProjectIdent: string
  /**
   * 项目名称
   */
  ProjectName: string
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowDesc: string
  /**
   * 工作流名称
   */
  WorkflowName: string
  /**
   * 所属文件夹id
   */
  FolderId: string
  /**
   * 工作流所属用户分组id 若有多个,分号隔开: a;b;c
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroupId: string
  /**
   * 工作流所属用户分组名称  若有多个,分号隔开: a;b;c
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroupName: string
}

/**
 * DescribeRuleExecResults请求参数结构体
 */
export interface DescribeRuleExecResultsRequest {
  /**
   * 规则组执行Id
   */
  RuleGroupExecId?: number
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
}

/**
 * 下载日志详情
 */
export interface InstanceDownloadLogInfo {
  /**
   * 文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 文件URL
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileUrl?: string
}

/**
 * 事件实例信息
 */
export interface EventCaseDTO {
  /**
   * 事件实例id
   */
  CaseId?: string
  /**
   * 事件名
   */
  Name?: string
  /**
   * 事件格式
   */
  Dimension?: string
  /**
   * 创建时间
   */
  CreationTs?: string
  /**
   * 消费者id
   */
  ConsumerId?: string
  /**
   * 描述信息
   */
  Description?: string
}

/**
 * DescribeOpsWorkflows返回参数结构体
 */
export interface DescribeOpsWorkflowsResponse {
  /**
   * 工作流列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkflowExtOpsDtoPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTestRunningRecord返回参数结构体
 */
export interface DescribeTestRunningRecordResponse {
  /**
   * 编排空间试运行任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<TestRunningRecord>
  /**
   * 总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPages?: number
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalItems?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例运维详情
 */
export interface InstanceOpsDto {
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>负责人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * <p>周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * <p>下一个数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextCurDate?: string
  /**
   * <p>运行优先级</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunPriority?: number
  /**
   * <p>尝试运行次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit?: number
  /**
   * <p>当前运行次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: number
  /**
   * <p>重跑总次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRunNum?: number
  /**
   * <p>是否补录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoFlag?: number
  /**
   * <p>是否是重跑</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RedoFlag?: number
  /**
   * <p>实例状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * <p>运行节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimeBroker?: string
  /**
   * <p>失败的原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc?: string
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskTypeOpsDto
  /**
   * <p>依赖判断完成时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependenceFulfillTime?: string
  /**
   * <p>首次依赖判断通过时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstDependenceFulfillTime?: string
  /**
   * <p>首次启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstStartTime?: string
  /**
   * <p>开始启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>运行完成时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>耗费时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
  /**
   * <p>耗费时间(ms)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostMillisecond?: number
  /**
   * <p>最大运行耗时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxCostTime?: number
  /**
   * <p>最小运行耗时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinCostTime?: number
  /**
   * <p>平均运行耗时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvgCostTime?: number
  /**
   * <p>最近日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastLog?: string
  /**
   * <p>调度时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDateTime?: string
  /**
   * <p>上次调度时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastSchedulerDateTime?: string
  /**
   * <p>最后更新事件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>分支，依赖关系 and、or</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyRel?: string
  /**
   * <p>执行空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionSpace?: string
  /**
   * <p>忽略事件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IgnoreEvent?: boolean
  /**
   * <p>虚拟任务实例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualFlag?: boolean
  /**
   * <p>文件夹ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>文件夹名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * <p>递归实例信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SonList?: string
  /**
   * <p>产品业务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductName?: string
  /**
   * <p>资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup?: string
  /**
   * <p>资源组指定执行节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceInstanceId?: string
  /**
   * <p>资源队列</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  YarnQueue?: string
  /**
   * <p>调度计划</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc?: string
  /**
   * <p>最近提交时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstSubmitTime?: string
  /**
   * <p>首次执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstRunTime?: string
  /**
   * <p>项目ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>租户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * <p>实例标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
  /**
   * <p>资源组id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * <p>关联实例信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedInstanceList?: Array<InstanceOpsDto>
  /**
   * <p>关联实例信息数量，不和RelatedInstanceList强关联。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedInstanceSize?: number
  /**
   * <p>ownerId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>用户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * <p>实例生命周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLifeCycleOpsDto?: InstanceLifeCycleOpsDto
  /**
   * <p>自动重试次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryAttempts?: number
  /**
   * <p>紧急去除的依赖父实例列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeletedFatherList?: Array<string>
  /**
   * <p>循环依赖关联的实例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CirculateInstanceList?: Array<InstanceOpsDto>
  /**
   * <p>并发策略, 0: 等待并发, 1: kill自身</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConcurrentStrategy?: number
  /**
   * <p>调度运行方式, 0: 周期调度, 1: 空跑调度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleRunType?: number
  /**
   * <p>允许重跑类型，ALL 表示无论实例运行成功还是失败都允许重跑，NONE表示无论成功或者失败都不允许重跑，FAILURE 表示只有运行失败才能重跑</p>
   */
  AllowRedoType?: string
  /**
   * <p>实例生命周期</p>
   */
  InstanceCycleType?: string
  /**
   * <p>实例执行计划描述</p>
   */
  InstanceSchedulerDesc?: string
  /**
   * <p>当前用户对该实例的权限列表</p>
   */
  Privileges?: Array<string>
  /**
   * <p>任务执行id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskExecutionId?: string
  /**
   * <p>dlc taskid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcTaskId?: string
  /**
   * <p>dlc jobid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcSparkJobId?: string
  /**
   * <p>扩展属性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ext?: StrToStrMap
  /**
   * <p>事件列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedEventList?: Array<EventCaseAuditLogOptDto>
  /**
   * <p>代理任务ID（仅 嵌套场景使用，非 嵌套 场景为 null）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyTaskId?: string
  /**
   * <p>嵌套工作流名称（仅 嵌套场景使用，非 嵌套 场景为 null）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunName?: string
  /**
   * <p>代理任务类型（仅 嵌套场景使用，非 嵌套 场景为 null）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyTaskType?: TaskTypeOpsDto
  /**
   * <p>权限</p><p>枚举值：</p><ul><li>CAN_MANAGE： 可管理</li><li>CAN_VIEW： 可见</li><li>NO_PERMISSIONS： 无权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
  /**
   * <p>触发记录来源 (仅嵌套工作流触发场景有值, 取值以 SUB_PROCESS_ 开头时表示由嵌套工作流生成运行记录触发</p><p>枚举值：</p><ul><li>SUB_PROCESS_MAKEUP： 补录</li><li>SUB_PROCESS_TRIGGER： 调度触发</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerSource?: string
  /**
   * <p>父 嵌套工作流任务 ID (仅触发记录来源为嵌套工作流时有值)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpTaskId?: string
  /**
   * <p>父嵌套工作流实例名称 (仅触发记录来源为嵌套工作流时有值)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpInstanceName?: string
  /**
   * <p>父嵌套工作流实例数据时间 (仅触发记录来源为嵌套工作流时有值)</p><p>参数格式：2026-10-12 00:00:00</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpInstanceDataTime?: string
}

/**
 * DescribeDutyScheduleDetails请求参数结构体
 */
export interface DescribeDutyScheduleDetailsRequest {
  /**
   * 值班表id
   */
  Id: number
  /**
   * 查询时间
   */
  QueryDate: string
  /**
   * 扩展字段
   */
  Filters?: Array<Filter>
}

/**
 * DescribeTasksForCodeTemplate返回参数结构体
 */
export interface DescribeTasksForCodeTemplateResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeTasksForCodeTemplatePage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TriggerEvent请求参数结构体
 */
export interface TriggerEventRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 案例名称
   */
  Name: string
  /**
   * 时间格式：如果选择触发时间：2022年6月21，则设置为20220621
   */
  Dimension: string
  /**
   * 描述信息
   */
  Description?: string
}

/**
 * 工作流任务统计
 */
export interface WorkflowTaskCountOpsDto {
  /**
   * 工作流任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * 任务类型维度统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeCount?: Array<PairDto>
  /**
   * 任务周期类型维度统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleCount?: Array<PairDto>
}

/**
 * 任务配置
 */
export interface RuleGroupConfig {
  /**
   * 分析类型，可选值：
INFERENCE-推理表
TIME_SERIES-时序表
SNAPSHOT-快照表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnalysisType?: string
  /**
   * 模型检测类型，分析类型为推理表（INFERENCE）时必填，可选值：
CLAASSIFICATION-分类
REGRESSION-回归
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelMonitorType?: string
  /**
   * 预测列
注意：此字段可能返回 null，表示取不到有效值。
   */
  PredictColumn?: string
  /**
   * 预测列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  PredictColumnType?: string
  /**
   * 标签列
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelColumn?: string
  /**
   * 标签列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelColumnType?: string
  /**
   * 模型id列
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelIdColumn?: string
  /**
   * 模型id列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelIdColumnType?: string
  /**
   * 时间戳列
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimestampColumn?: string
  /**
   * 时间戳列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimestampColumnType?: string
  /**
   * 指标粒度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Granularity?: number
  /**
   * 指标粒度单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  GranularityType?: string
  /**
   * 基准表
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaseTable?: string
  /**
   * 基准库
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaseDb?: string
  /**
   * 对比列
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComparisonColumn?: string
  /**
   * 对比列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComparisonColumnType?: string
  /**
   * 保护组
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtectionValue?: string
  /**
   * 正类值
注意：此字段可能返回 null，表示取不到有效值。
   */
  PositiveValue?: string
  /**
   * 数值型特征列
注意：此字段可能返回 null，表示取不到有效值。
   */
  FeatureColumn?: string
  /**
   * 分类型特征列
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoricalFeatureColumn?: string
  /**
   * 目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaseCatalog?: string
}

/**
 * DescribeDependOpsTasks请求参数结构体
 */
export interface DescribeDependOpsTasksRequest {
  /**
   * 任务Id
   */
  TaskId: string
  /**
   * 上游/下游层级1-6级
   */
  Deep: number
  /**
   * 1: 表示查询上游节点；0:表示查询下游节点；2：表示查询上游和下游节点
   */
  Up: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务工作流id
   */
  WorkflowId: string
}

/**
 * DescribeRelatedTasksByTaskId请求参数结构体
 */
export interface DescribeRelatedTasksByTaskIdRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务Id
   */
  TaskId: string
  /**
   * 当前页码，从1开始
   */
  PageNumber: number
  /**
   * 单页大小，最大200
   */
  PageSize: number
  /**
   * 查询直接依赖方向，如UP表示上游、DOWN表示下游
   */
  DependencyDirection: string
  /**
   * 查询开发环境还是生产环境版本，DEV表示开发环境、PROD表示生产环境
   */
  Environment: string
  /**
   * 任务名称，模糊搜索
   */
  TaskName?: string
  /**
   * 任务调度周期,I：分支；H：小时；D：天；W：周；M：月；Y：年；O：一次性。
   */
  CycleTypeList?: Array<string>
  /**
   * 任务状态，N：新建； Y：调度中； O：已暂停；F：已下线；INVALID：已失效
   */
  StatusList?: Array<string>
  /**
   * 任务责任人名
   */
  OwnerNameList?: Array<string>
}

/**
 * 角色权限对象
 */
export interface RolePrivilege {
  /**
   * id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivilegeId?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivilegeName?: string
  /**
   * 路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  RestPath?: string
  /**
   * 方法
注意：此字段可能返回 null，表示取不到有效值。
   */
  RestMethod?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 模块id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModuleId?: string
  /**
   * 权限类型 N、R、RW、RWD
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 表绑定规则组信息
 */
export interface RuleGroupTable {
  /**
   * 表信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableInfo: RuleGroupTableInnerInfo
  /**
   * 规则组调度信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroups: Array<RuleGroupSchedulerInfo>
  /**
   * 订阅者信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subscriptions: Array<RuleGroupSubscribe>
}

/**
 * DescribeInstanceLog请求参数结构体
 */
export interface DescribeInstanceLogRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 数据时间
   */
  CurRunDate: string
  /**
   * 服务器Ip
   */
  BrokerIp: string
  /**
   * 文件Name
   */
  OriginFileName: string
}

/**
 * DescribeRuleGroupSubscription返回参数结构体
 */
export interface DescribeRuleGroupSubscriptionResponse {
  /**
   * 规则组订阅信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupSubscribe
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集群基础信息
 */
export interface BaseClusterInfo {
  /**
   * 集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 集群类型，EMR/CDW等
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterType?: string
  /**
   * 集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * 地域中文
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionCn?: string
  /**
   * 地域英文
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionEn?: string
  /**
   * 地区
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionArea?: string
  /**
   * 集群是否使用
注意：此字段可能返回 null，表示取不到有效值。
   */
  Used?: boolean
  /**
   * 集群状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 集群状态信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusInfo?: string
  /**
   * 集群存储类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType?: string
  /**
   * 集群计算类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeType?: string
  /**
   * 集群资源量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterResource?: string
  /**
   * 集群付费方式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeType?: string
  /**
   * 集群创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 额外配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraConf?: string
  /**
   * ranger账号名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RangerUserName?: string
  /**
   * cdw账号（用于展示）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CdwUserName?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimestamp?: number
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTimestamp?: number
}

/**
 * DescribeIntegrationStatisticsTaskStatusTrend返回参数结构体
 */
export interface DescribeIntegrationStatisticsTaskStatusTrendResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrendsData?: Array<IntegrationStatisticsTrendResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteResourceFile请求参数结构体
 */
export interface DeleteResourceFileRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 资源id
   */
  ResourceId: string
}

/**
 * SaveCustomFunction请求参数结构体
 */
export interface SaveCustomFunctionRequest {
  /**
   * 函数唯一标识
   */
  FunctionId: string
  /**
   * 分类：窗口函数、聚合函数、日期函数......
   */
  Kind: string
  /**
   * 集群引擎实例
   */
  ClusterIdentifier: string
  /**
   * 类名
   */
  ClassName: string
  /**
   * 资源列表
   */
  ResourceList: Array<FunctionResource>
  /**
   * 函数说明
   */
  Description: string
  /**
   * 用法
   */
  Usage: string
  /**
   * 参数说明
   */
  ParamDesc: string
  /**
   * 返回值说明
   */
  ReturnDesc: string
  /**
   * 示例
   */
  Example: string
  /**
   * 项目id，不支持修改，dlc侧创建函数保存时用
   */
  ProjectId?: string
  /**
   * 数据库名称，不支持修改，dlc侧创建函数保存时用
   */
  DbName?: string
  /**
   * 函数名称，不支持修改，dlc侧创建函数保存时用
   */
  Name?: string
}

/**
 * BindProjectExecutorResource返回参数结构体
 */
export interface BindProjectExecutorResourceResponse {
  /**
   * 绑定成功为true，其他为异常信息
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSchedulerTaskTypeCnt请求参数结构体
 */
export interface DescribeSchedulerTaskTypeCntRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 责任人
   */
  InCharge?: string
}

/**
 * 补录计划任务
 */
export interface MakePlanTaskOpsDto {
  /**
   * 任务基本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskBaseInfo?: TaskOpsDto
  /**
   * 补录该任务当前已生成的实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceCount?: number
  /**
   * 补录任务实例完成百分数
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompletePercent?: number
  /**
   * 补录任务实例成功百分数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessPercent?: number
  /**
   * 预计生成的总实例个数，由于是异步生成，-1代表实例还未完全生成
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceTotalCount?: number
  /**
   * 补录任务实例失败百分数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailurePercent?: number
}

/**
 * 项目的用户对象
 */
export interface ProjectUserRole {
  /**
   * 用户角色对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Roles?: Array<SystemRole>
  /**
   * mc
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * 用户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 是否创建者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: boolean
  /**
   * 显示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * 是否项目管理员
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsProjectAdmin?: boolean
  /**
   * 手机号
注意：此字段可能返回 null，表示取不到有效值。
   */
  PhoneNum?: string
  /**
   * 邮箱
注意：此字段可能返回 null，表示取不到有效值。
   */
  Email?: string
  /**
   * 主账号id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * 租户iD
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * 是否项目负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsProjectOwner?: boolean
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimestamp?: number
  /**
   * 用户状态 0:历史 1:正常 2:已删除
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 0: 普通用户 1: entraId用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserTag?: number
}

/**
 * DownloadLogByLine请求参数结构体
 */
export interface DownloadLogByLineRequest {
  /**
   * 开始行
   */
  StartLine: number
  /**
   * 读取行
   */
  LineCount: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 实例运行时间
   */
  CurRunDate?: string
  /**
   * 任务详情id，用于读取切分的日志文件
   */
  DetailId?: string
  /**
   * base64编码的文件路径
   */
  FilePath?: string
  /**
   * 任务记录id
   */
  RecordId?: string
  /**
   * 子job id
   */
  SubJobId?: string
  /**
   * hiveSql:34,sparkSql:36 dlcSql: 32
   */
  JobType?: string
  /**
   * true:解析错误信息。false:不解析错误信息
   */
  ParseErrorTip?: boolean
  /**
   * log 0 code 1 result 2 custo 3
   */
  FileType?: number
  /**
   * 查询文件标志：0: 从执行机获取，1: 从cos获取，获取不到会再从执行机获取
   */
  QueryFileFlag?: number
  /**
   * 透传字段，如果queryFileFlag为1，则ext回作为上一页的分页标识offset
   */
  ExtInfo?: string
}

/**
 * ModifyWorkflowSchedule请求参数结构体
 */
export interface ModifyWorkflowScheduleRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 延迟时间，单位分钟
   */
  DelayTime: number
  /**
   * 启动时间
   */
  StartupTime: number
  /**
   * 自依赖类型  1:有序串行 一次一个 排队, 2: 无序串行 一次一个 不排队， 3:并行 一次多个
   */
  SelfDepend: number
  /**
   * "周期类型  0:crontab类型, 1:分钟，2:小时，3:天，4:周，5:月，6:一次性，7:用户驱动，10:弹性周期 周,11:弹性周期 月,12:年,13:即时触发Instant类型，与正常周期调度任务逻辑隔离
   */
  CycleType: number
  /**
   * 步长，间隔时间，最小1
   */
  CycleStep: number
  /**
   * 生效开始时间，格式 yyyy-MM-dd HH:mm:ss
   */
  StartTime?: string
  /**
   * 生效结束时间，格式 yyyy-MM-dd HH:mm:ss
   */
  EndTime?: string
  /**
   * 调度配置-弹性周期配置，小时/周/月/年调度才有，小时任务指定每天的0点3点4点跑，则为'0,3,4'。
   */
  TaskAction?: string
  /**
   * cron表达式  周期类型为crontab调度才需要
   */
  CrontabExpression?: string
  /**
   * 执行时间左闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效
   */
  ExecutionStartTime?: string
  /**
   * 执行时间右闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效
   */
  ExecutionEndTime?: string
  /**
   * 工作流依赖 ,yes 或者no
   */
  DependencyWorkflow?: string
}

/**
 * CreateDsFolder请求参数结构体
 */
export interface CreateDsFolderRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 文件夹名称
   */
  FolderName: string
  /**
   * 父文件夹ID
   */
  ParentsFolderId?: string
  /**
   * 文件夹来源 template管理，orchestrationSpace 编排空间
   */
  FolderForm?: string
}

/**
 * RegisterEvent请求参数结构体
 */
export interface RegisterEventRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 事件名称，支持英文、数字和下划线，最长20个字符, 不能以数字下划线开头。
   */
  Name: string
  /**
   * 事件分割类型，周期类型: DAY，HOUR，MIN，SECOND
   */
  EventSubType: string
  /**
   * 广播：BROADCAST,单播：SINGLE
   */
  EventBroadcastType: string
  /**
   * 周期类型为天和小时为HOURS ，周期类型为分钟 ：MINUTES,周期类型为秒：SECONDS
   */
  TimeUnit: string
  /**
   * 事件所属人
   */
  Owner: string
  /**
   * 事件类型，不填会使用默认值 TIME_SERIES 填充
   */
  EventType?: string
  /**
   * 对应day： yyyyMMdd，对应HOUR：yyyyMMddHH，对应MIN：yyyyMMddHHmm，对应SECOND：yyyyMMddHHmmss，默认值：yyyyMMdd
   */
  DimensionFormat?: string
  /**
   * 存活时间
   */
  TimeToLive?: number
  /**
   * 事件描述
   */
  Description?: string
}

/**
 * EventCaseOpsDto
 */
export interface EventCaseOpsDto {
  /**
   * 案例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CaseId?: string
  /**
   * 案例名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 时间格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Dimension?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTimestamp?: string
  /**
   * 消费者id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumerId?: string
  /**
   * 描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * 调度实例详情
 */
export interface InstanceDetailVO {
  /**
   * 实例唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * 文件夹名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 负责人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeList?: Array<string>
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * **任务周期类型**
支持过滤多个，条件间为 或 的过滤关系
* O: ONEOFF_CYCLE
* Y: YEAR_CYCLE
* M: MONTH_CYCLE
* W: WEEK_CYCLE
* D: DAY_CYCLE
* H: HOUR_CYCLE
* I: MINUTE_CYCLE
* C: CRONTAB_CYCLE
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCycleType?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskTypeOpsDto
  /**
   * 执行资源组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * 资源组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * 实例数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 下一个实例数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextCurDate?: string
  /**
   * 每次运行失败，下发重试次数限制
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit?: number
  /**
   * 当前运行已下发运行次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: number
  /**
   * 累计运行次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRunNum?: number
  /**
   * **实例生命周期编号，标识实例的某一次执行**

例如：周期实例第一次运行的编号为0，用户后期又重跑了该实例，第二次的执行的编号为1
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeRoundNum?: number
  /**
   * **实例类型**

- 0 表示补录类型
- 1 表示周期实例
- 2 表示非周期实例
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: number
  /**
   * **实例状态**

- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: number
  /**
   * 计划调度时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerTime?: string
  /**
   * 运行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 运行完成时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 耗费时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
  /**
   * **实例运行触发类型**

- RERUN 表示重跑
- ADDITION 表示补录
- PERIODIC 表示周期
- APERIODIC 表示非周期
- RERUN_SKIP_RUN 表示重跑 - 空跑
- ADDITION_SKIP_RUN 表示补录 - 空跑
- PERIODIC_SKIP_RUN 表示周期 - 空跑
- APERIODIC_SKIP_RUN 表示非周期 - 空跑
- MANUAL_TRIGGER 表示手动触发
- RERUN_MANUAL_TRIGGER 表示手动触发 - 重跑
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceRunType?: string
  /**
   * **下发执行ID**
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
  /**
   * **实例生命周期列表**
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLifeCycleList?: Array<InstanceLifeCycleVO>
  /**
   * **实例最近一次的执行日志**
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestLog?: InstanceLogVO
}

/**
 * 补录计划集合
 */
export interface MakePlanOpsDtoCollection {
  /**
   * 记录总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 记录总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<MakePlanOpsDto>
}

/**
 * BooleanResponse
 */
export interface BooleanResponse {
  /**
   * 是否成功
   */
  Success?: boolean
  /**
   * 失败返回提示信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 基线Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaselineId?: number
  /**
   * 错误码
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code?: string
}

/**
 * UploadContent返回参数结构体
 */
export interface UploadContentResponse {
  /**
   * 脚本信息响应
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptInfo?: ScriptInfoResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UploadResource请求参数结构体
 */
export interface UploadResourceRequest {
  /**
   * 资源上传请求信息
   */
  UploadResourceRequestInfo?: UploadResourceRequestInfo
  /**
   * 项目id
   */
  ProjectId?: string
}

/**
 * 规则执行日志
 */
export interface RuleExecLog {
  /**
   * 是否完成
注意：此字段可能返回 null，表示取不到有效值。
   */
  Finished?: boolean
  /**
   * 内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Log: string
}

/**
 * ReportDatabase返回参数结构体
 */
export interface ReportDatabaseResponse {
  /**
   * 元数据唯一id
   */
  Guid?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 监听事件
 */
export interface AiOpsEventListenerDTO {
  /**
   * 事件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 项目展示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 事件周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventSubType?: string
  /**
   * 事件项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 扩展名
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertiesList?: Array<ParamInfoDs>
  /**
   * 事件广播类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventBroadcastType?: string
  /**
   * 事件生产者任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProducerTaskId?: string
  /**
   * 事件维度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Dimension?: string
  /**
   * 事件状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 事件触发时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventTriggerTs?: string
  /**
   * 事件ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CaseId?: string
}

/**
 * DescribeRuleGroupsByPage请求参数结构体
 */
export interface DescribeRuleGroupsByPageRequest {
  /**
   * 分页序号
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤条件,每次请求的Filters的上限为10，Filter.Values的上限为5
   */
  Filters?: Array<Filter>
  /**
   * 排序方式
   */
  OrderFields?: Array<OrderField>
  /**
   * 项目Id
   */
  ProjectId?: string
}

/**
 * DescribeTaskTemplates返回参数结构体
 */
export interface DescribeTaskTemplatesResponse {
  /**
   * 查询项目下所有任务信息,不包括虚拟任务和离线任务
   */
  Data?: PageTaskTemplateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchDeleteIntegrationTasks返回参数结构体
 */
export interface BatchDeleteIntegrationTasksResponse {
  /**
   * 操作成功的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedCount?: number
  /**
   * 任务总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskTableMetricOverview返回参数结构体
 */
export interface DescribeTaskTableMetricOverviewResponse {
  /**
   * 表粒度指标集合
   */
  TaskTableMetricInfos?: Array<TaskTableMetricInfo>
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 返回列表类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 基础角色对象
 */
export interface BaseRole {
  /**
   * 角色id
   */
  RoleId?: string
  /**
   * 角色名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleName?: string
  /**
   * 角色昵称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 角色类型, 分为System,Tenant,Project,Commercial
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleType?: string
  /**
   * 系统预设
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemDefault?: boolean
  /**
   * 自定义参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Parameters?: string
  /**
   * 成员统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemberCount?: number
  /**
   * 权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privileges?: Array<RolePrivilege>
  /**
   * 操作者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: BaseUser
  /**
   * 操作时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperateTime?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimeStr?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTimeStr?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
}

/**
 * BatchRerunIntegrationTaskInstances请求参数结构体
 */
export interface BatchRerunIntegrationTaskInstancesRequest {
  /**
   * 实例信息
   */
  Instances: Array<SchedulerTaskInstanceInfo>
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 属性类型扩展
 */
export interface TaskTypeExtDsVO {
  /**
   * 类型ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeId: number
  /**
   * 属性名
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropName: string
  /**
   * 属性标签(ui展示用)
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropLabel: string
  /**
   * 缺省标志
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultFlag: number
  /**
   * 可视标志
注意：此字段可能返回 null，表示取不到有效值。
   */
  VisibleFlag: number
  /**
   * 属性描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropDesc: string
  /**
   * 排列id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RankId: number
  /**
   * 控件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputType: string
  /**
   * 值类型(integer，string)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueType: string
  /**
   * 缺省值
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue: string
  /**
   * 候选值列表(，分隔)
注意：此字段可能返回 null，表示取不到有效值。
   */
  CandidateValues: string
  /**
   * 是否必填
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsMandatory: number
  /**
   * 最大值
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxValue: number
  /**
   * 最小值
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinValue: number
  /**
   * 配置等级(1-普通，2-高级，3-管理员)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfLevel: number
  /**
   * 候选文本列表(，分隔)
注意：此字段可能返回 null，表示取不到有效值。
   */
  CandidateTexts: string
  /**
   * 复制时是否需要修改
注意：此字段可能返回 null，表示取不到有效值。
   */
  CopyKey: number
  /**
   * 字段正则表达式校验
注意：此字段可能返回 null，表示取不到有效值。
   */
  Regex: string
  /**
   * 字段正则表达式校验证提示tip
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tip: string
  /**
   * 可选值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Candidates?: Array<CandidateDsDTo>
}

/**
 * 查询任务输入参数Dto
 */
export interface ParameterTaskInDsDto {
  /**
   * 唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey: string
  /**
   * 参数描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamDesc: string
  /**
   * 父任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromTaskId: string
  /**
   * 父任务参数key
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromParamKey: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * 升级时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
  /**
   * 父任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromTaskName: string
  /**
   * 父任务项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromProjectId: string
  /**
   * 父任务项目名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromProjectName: string
}

/**
 * DescribeWorkflowTaskCount返回参数结构体
 */
export interface DescribeWorkflowTaskCountResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkflowTaskCountOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务标签，可用于检索任务的条件
 */
export interface TaskTag {
  /**
   * 标签名称
   */
  TagName: string
  /**
   * 标签值列表
   */
  TagValues: Array<string>
}

/**
 * TaskTypeCnt
 */
export interface TaskTypeCnt {
  /**
   * 统计值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Number?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: string
  /**
   * 类型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeName?: string
}

/**
 * 扩展信息参数
 */
export interface ExtResourceFlagDto {
  /**
   * 父任务信息获取标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentTask?: boolean
  /**
   * 生产事件获取标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventListener?: string
  /**
   * Dlc相关配置获取标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcResourceConfig?: string
  /**
   * 脚本信息获取标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Script?: string
  /**
   * 离线任务信息获取标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  OfflineSyncTask?: string
}

/**
 * DescribeTopTableStat请求参数结构体
 */
export interface DescribeTopTableStatRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间，时间戳到秒
   */
  BeginDate: string
  /**
   * 结束时间，时间戳到秒
   */
  EndDate: string
}

/**
 * 查询实例条件
 */
export interface SearchCondition {
  /**
   * 查询框架，必选
   */
  Instance: SearchConditionInstanceNew
  /**
   * 查询关键字（任务Id精确匹配，任务名称模糊匹配），可选
   */
  Keyword?: string
  /**
   * 排序顺序（asc，desc）
   */
  Sort?: string
  /**
   * 排序列（costTime 运行耗时，startTime 开始时间，state 实例状态，curRunDate 数据时间）
   */
  SortCol?: string
}

/**
 * DescribeTableSelect请求参数结构体
 */
export interface DescribeTableSelectRequest {
  /**
   * 表ID
   */
  TableId: string
}

/**
 * AddProjectUserRole请求参数结构体
 */
export interface AddProjectUserRoleRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 用户uin
   */
  UserIds: Array<string>
  /**
   * 角色id
   */
  RoleIds: Array<string>
}

/**
 * ModifyRuleGroupSubscription请求参数结构体
 */
export interface ModifyRuleGroupSubscriptionRequest {
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 订阅人信息
   */
  Receivers?: Array<SubscribeReceiver>
  /**
   * 订阅方式：1-邮件，2-短信，3-微信，4-语音，5-企微，6-HTTP连接，7-飞书群，8-钉钉群
   */
  SubscribeType?: Array<number | bigint>
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 数据库Id
   */
  DatabaseId?: string
  /**
   * 数据源Id
   */
  DatasourceId?: string
  /**
   * 数据表Id
   */
  TableId?: string
  /**
   * 群机器人webhook信息
   */
  WebHooks?: Array<SubscribeWebHook>
}

/**
 * DescribeDataSourceList返回参数结构体
 */
export interface DescribeDataSourceListResponse {
  /**
   * <p>数据源列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DataSourceInfoPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent采集器状态统计
 */
export interface AgentStatus {
  /**
   * 运行中的数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Running?: number
  /**
   * 异常的数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Abnormal?: number
  /**
   * 操作中的数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  InOperation?: number
}

/**
 * 读写权限状态
 */
export interface PermissionStatus {
  /**
   * 写权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  CanWrite?: boolean
  /**
   * 写权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  CanDelete?: boolean
  /**
   * 写权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  CanRead?: boolean
}

/**
 * DescribeInstanceLogDetail请求参数结构体
 */
export interface DescribeInstanceLogDetailRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>任务id</p>
   */
  TaskId: string
  /**
   * <p>数据时间</p>
   */
  CurRunDate: string
  /**
   * <p>日志级别，Info/Debug/Warn/Error/All</p>
   */
  LogLevelType?: string
  /**
   * <p>文件类型,Log/Code</p>
   */
  ExecutionFileType?: string
  /**
   * <p>统一执行平台执行id, 注意: ExecutionJobId 跟 &quot;BrokerIp+OriginFileName&quot; 必须有一个不为空</p>
   */
  ExecutionJobId?: string
  /**
   * <p>服务器Ip, 注意: &quot;BrokerIp+OriginFileName&quot;跟ExecutionJobId必须有一个不为空</p>
   */
  BrokerIp?: string
  /**
   * <p>文件Name, 注意: &quot;BrokerIp+OriginFileName&quot;跟ExecutionJobId必须有一个不为空</p>
   */
  OriginFileName?: string
  /**
   * <p>起始行</p>
   */
  StartCount?: number
  /**
   * <p>每次查询行数</p>
   */
  LineCount?: number
  /**
   * <p>查询日志扩展信息,通过统一执行平台接口分页查询日志时需要带上,第一页时为null</p>
   */
  ExtInfo?: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * <p>生命周期为基础数据进行日志匹配</p>
   */
  InstanceLifeDetailDtoList?: Array<InstanceLifeDetailDto>
  /**
   * <p>当前生命周期</p>
   */
  CurrentLifeRound?: number
  /**
   * <p>生命周期总数</p>
   */
  MaxLifeRound?: number
  /**
   * <p>当前生命周期重试次数</p>
   */
  Tries?: number
  /**
   * <p>动态加载日志</p>
   */
  Dynamic?: boolean
}

/**
 * BatchSuspendIntegrationTasks请求参数结构体
 */
export interface BatchSuspendIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件类型(START, STOP, SUSPEND, SUSPEND_WITHOUT_SP,RESUME, COMMIT, TIMESTAMP)
   */
  Event?: string
  /**
   * 本次批量操作涉及任务，用于审计
   */
  TaskNames?: Array<string>
}

/**
 * DeleteDsFolder返回参数结构体
 */
export interface DeleteDsFolderResponse {
  /**
   * true代表删除成功，false代表删除失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetCosToken返回参数结构体
 */
export interface GetCosTokenResponse {
  /**
   * <p>cos地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>Token信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: CosTokenResponse
  /**
   * <p>桶名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * <p>终止点（针对私有云环境）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndPoint?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MoveTasksToFolder请求参数结构体
 */
export interface MoveTasksToFolderRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流ID
   */
  WorkflowId: string
  /**
   * 任务文件夹ID
   */
  TaskFolderId: string
  /**
   * 任务ID
   */
  TaskIds: Array<string>
  /**
   * 虚拟任务ID
   */
  VirtualTaskIds: Array<string>
}

/**
 * 排序
 */
export interface OrderFields {
  /**
   * 字段
   */
  Name?: string
  /**
   * 排序
   */
  Direction?: string
}

/**
 * 业务额外属性
 */
export interface BizParams {
  /**
   * 字段中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameCn?: string
  /**
   * 字段英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameEn?: string
  /**
   * iceberg表是否启用高级配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasAdvancedConfig?: string
  /**
   * 标注编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizStandCode?: string
}

/**
 * MoveTasksToFolder返回参数结构体
 */
export interface MoveTasksToFolderResponse {
  /**
   * true代表成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务参数输出dto
 */
export interface ParameterTaskOutDsDto {
  /**
   * <p>唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * <p>参数名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey: string
  /**
   * <p>参数描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamDesc: string
  /**
   * <p>参数定义</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamDefine: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
  /**
   * <p>任务名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: string
  /**
   * <p>项目名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName: string
}

/**
 * GetOfflineDIInstanceList返回参数结构体
 */
export interface GetOfflineDIInstanceListResponse {
  /**
   * 总条数
   */
  Total?: number
  /**
   * 实例详情
   */
  List?: Array<OfflineInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateWorkflowOwner请求参数结构体
 */
export interface UpdateWorkflowOwnerRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流Ids
   */
  WorkflowIds?: Array<string>
  /**
   * 责任人，多个以';'号分割
   */
  Owner?: string
  /**
   * 责任人UserId，多个以';'号分割
   */
  OwnerId?: string
}

/**
 * DescribeSchedulerTaskTypeCnt返回参数结构体
 */
export interface DescribeSchedulerTaskTypeCntResponse {
  /**
   * data
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<TaskTypeCnt>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据质量生产调度任务业务实体
 */
export interface ProdSchedulerTask {
  /**
   * 生产调度任务工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId: string
  /**
   * 生产调度任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 生产调度任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 生产调度任务任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: number
  /**
   * 生产任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: string
  /**
   * 时区
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * 负责人id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeIdList?: Array<string>
  /**
   * 负责人name
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeNameList?: Array<string>
  /**
   * 生产调度任务状态，参考调度任务侧状态信息，“DELETED”状态为质量侧单独加的，查不到任务时认为任务“DELETED”
'Y': '调度中',
'F': '已下线',
'O': '已暂停',
'INVALID': '已失效',
'DELETED': '已删除' 
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStatus?: string
}

/**
 * DeleteCustomFunction返回参数结构体
 */
export interface DeleteCustomFunctionResponse {
  /**
   * 函数 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionId?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 维度关联单个表字段
 */
export interface DimTableLink {
  /**
   * 维度主键KEY对应的表列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * 维度值对应的表列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value: string
  /**
   * 表 GUID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableGuid: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
}

/**
 * DescribeWorkflowSchedulerInfoDs请求参数结构体
 */
export interface DescribeWorkflowSchedulerInfoDsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 工作流ID
   */
  WorkflowId: string
}

/**
 * ReportSchema请求参数结构体
 */
export interface ReportSchemaRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称,字符长度128内
   */
  DatabaseName: string
  /**
   * schema名称,字符长度128内
   */
  SchemaName: string
  /**
   * 描述,字符长度3000内
   */
  Description?: string
  /**
   * 创建时间戳,毫秒,为空默认当前时间
   */
  CreateTime?: number
  /**
   * 修改时间戳,毫秒,为空默认当前时间
   */
  ModifiedTime?: number
}

/**
 * 维度评分信息
 */
export interface DimensionScoreInfo {
  /**
   * 维度名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 权重
注意：此字段可能返回 null，表示取不到有效值。
   */
  Weight?: number
  /**
   * 设置人id
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: number
  /**
   * 设置人名
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * 更新时间 时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: number
  /**
   * 参与评估表数量
   */
  JoinTableNumber?: number
  /**
   * 评分
   */
  Score?: number
  /**
   * 设置人idStr
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserIdStr?: string
}

/**
 * DescribeTaskScript返回参数结构体
 */
export interface DescribeTaskScriptResponse {
  /**
   * 任务脚本内容，BASE64编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TaskScriptContent
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例列表分页实体
 */
export interface InstancePageVO {
  /**
   * **总条数**
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * **总分页数**
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页条目数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 总分页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 数据列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<InstanceVO>
}

/**
 * 实例列表结构体
 */
export interface CollectionInstanceOpsDto {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总页面数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页面数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 实例信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<InstanceOpsDto>
}

/**
 * ListBatchDetail返回参数结构体
 */
export interface ListBatchDetailResponse {
  /**
   * 批量操作ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: number
  /**
   * 运行类型：
ASYNC-异步
SYNC-同步
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunType?: string
  /**
   * 成功列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessResource?: Array<AsyncResourceVO>
  /**
   * 失败列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailResource?: Array<AsyncResourceVO>
  /**
   * job类型
BATCH_DELETE --批量删除：1、任务名称：ResourceName
BATCH_CREATE_VERSION --批量提交：1、任务名称：ResourceId 2、资源组：GroupId
BATCH_MODIFY_DATASOURCE --批量修改数据源：1、任务名称：ResourceName
BATCH_MODIFY_INCHARGE --批量修改责任人：1、任务名称：ResourceName
BATCH_MODIFY_PARAMETER --批量修改参数：1、任务名称：ResourceName
BATCH_MODIFY_SCHEDULE --批量修改调度计划：1、任务名称：ResourceName
BATCH_MODIFY_GROUPID --批量修改资源组：1、任务名称：ResourceName
BATCH_MODIFY_CONFIG --批量修改高级配置：1、任务名称：ResourceName
BATCH_MODIFY_SCHEDULE_PARAMETER --批量修改调度参数：1、任务名称：ResourceName
FORM_CREATE_VERSION--模版提交
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobType?: string
  /**
   * CREATING("CREATING", "创建中"),
INIT("INIT", "已被创建"),
RUNNING("RUNNING", "运行中"),
SUCCESS("SUCCESS", "成功"),
FAIL("FAIL", "失败"),
PART_SUCCESS("PART_SUCCESS", "部分成功"),
PART_SUCCESS_WITH_ALARM("PART_SUCCESS_WITH_ALARM", "部分成功有告警"),
SUCCESS_WITH_ALARM("SUCCESS_WITH_ALARM", "成功有告警"),
UNKNOWN("UNKNOWN", "未知状态");
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobStatus?: string
  /**
   * 资源总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalResource?: number
  /**
   * 批量提交是是否需要审批，其他的批量操作默认为null
注意：此字段可能返回 null，表示取不到有效值。
   */
  NeedApprove?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表血缘详细信息
 */
export interface TableLineageInfo {
  /**
   * 元数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType: string
  /**
   * 空间id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 表id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表血缘参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: Array<LineageParamRecord>
  /**
   * 父节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet?: string
  /**
   * 子节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet?: string
  /**
   * 额外参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtParams?: Array<RecordField>
  /**
   * 血缘id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 元数据类型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreTypeName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表全称
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedName?: string
  /**
   * 血缘下游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount?: number
  /**
   * 血缘上游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount?: number
  /**
   * 血缘描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 由中心节点到该节点的路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrefixPath?: string
  /**
   * 血缘创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 血缘更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 修改血缘的任务id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<string>
  /**
   * 模块/应用类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelType?: string
  /**
   * 展示类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayType?: string
  /**
   * 表类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineType?: string
  /**
   * 表类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * datasourceName
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * DatabaseName
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * DatabaseId
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFromType?: string
  /**
   * 采集id
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobId?: string
}

/**
 * DescribeSchedulerInstanceStatus返回参数结构体
 */
export interface DescribeSchedulerInstanceStatusResponse {
  /**
   * 响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ScreenInstanceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CountOpsInstanceState请求参数结构体
 */
export interface CountOpsInstanceStateRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目Id
   */
  ProjectId: string
}

/**
 * DescribeThirdTaskRunLog返回参数结构体
 */
export interface DescribeThirdTaskRunLogResponse {
  /**
   * 获取第三方运行日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateTaskVersionDs返回参数结构体
 */
export interface CreateTaskVersionDsResponse {
  /**
   * <p>版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询实时任务实例当前的节点信息
 */
export interface InstanceNodeInfo {
  /**
   * 读取节点SOURCE 写入节点SINK
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeType?: string
  /**
   * 节点id
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
  /**
   * 节点名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeName?: string
}

/**
 * BatchUpdateIntegrationTasks请求参数结构体
 */
export interface BatchUpdateIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 责任人（多个责任人用小写分号隔开；离线任务传入的是账号名，实时任务传入的是账号id）
   */
  Incharge: string
  /**
   * 任务类型
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 责任人Id（多个责任人用小写分号隔开）
   */
  InchargeIds?: string
  /**
   * 本次批量操作涉及任务，用于审计
   */
  TaskNames?: Array<string>
}

/**
 * 规则执行结果详情
 */
export interface RuleExecResultDetail {
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库guid
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 表guid
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 规则执行记录
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleExecResult?: RuleExecResult
  /**
   * 表负责人userId
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerUserId?: number
  /**
   * 数据源类型：2-HIVE(EMR-Hive)，3-DLC，5-TCHouse-P，6-ICEBERG(EMR-Iceberg)，7-DORIS，8-TCHouse-D，9-EMR-StarRocks，11-TCHouse-X
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: number
  /**
   * 集群部署类型，CVM/TKE
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterDeployType?: string
}

/**
 * BatchModifyOpsOwners请求参数结构体
 */
export interface BatchModifyOpsOwnersRequest {
  /**
   * 需要更新责任人的TaskId数组
   */
  TaskIdList: Array<string>
  /**
   * 需要更新的责任人userId信息，多个责任人用;连接
   */
  Owners: string
  /**
   * 项目Id
   */
  ProjectId: string
}

/**
 * ModifyTaskName返回参数结构体
 */
export interface ModifyTaskNameResponse {
  /**
   * 结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchDeleteOpsTasks请求参数结构体
 */
export interface BatchDeleteOpsTasksRequest {
  /**
   * 批量删除的任务TaskId
   */
  TaskIdList: Array<string>
  /**
   * true : 删除后下游任务可正常运行
false：删除后下游任务不可运行
   */
  DeleteMode: boolean
  /**
   * true：通知下游任务责任人
false:  不通知下游任务责任人
   */
  EnableNotify: boolean
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 删除任务时是否删除脚本文件
   */
  DeleteScript?: boolean
}

/**
 * GetCosToken请求参数结构体
 */
export interface GetCosTokenRequest {
  /**
   * <p>项目id</p>
   */
  ProjectId: string
  /**
   * <p>请求域名</p>
   */
  OriginDomain: string
  /**
   * <p>是否需要跨域</p>
   */
  CrossFlag: boolean
  /**
   * <p>桶名</p>
   */
  BucketName?: string
  /**
   * <p>远程地址</p>
   */
  RemotePath?: string
  /**
   * <p>地域</p>
   */
  RemoteRegion?: string
}

/**
 * UpdateProjectUserRole请求参数结构体
 */
export interface UpdateProjectUserRoleRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 用户id
   */
  UserIds: Array<string>
  /**
   * 角色id
   */
  RoleIds: Array<string>
}

/**
 * 血缘参数记录
 */
export interface LineageParamRecord {
  /**
   * 字段名
   */
  Name: string
  /**
   * 字段值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value: string
}

/**
 * 批量操作结果
 */
export interface BatchResult {
  /**
   * 正在运行的任务数
   */
  Running: number
  /**
   * 执行成功的任务数
   */
  Success: number
  /**
   * 执行失败的任务数
   */
  Failed: number
  /**
   * 总任务数
   */
  Total: number
}

/**
 * 资源组详情
 */
export interface ExecutorResourceGroupInfo {
  /**
   * 执行组id, 仅更新资源时需要传
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * 执行组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * 执行组描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupDesc?: string
  /**
   * SCHEDULER （标准调度资源组），CUSTOM_SCHEDULER （自定义调度资源），INTEGRATION（集成资源组），DATA_SERVICE（数据服务资源组）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorResourceType?: number
  /**
   * 区域中文
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * vpcId, 托管服务时需要传递
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * subnetId, 托管服务时需要传递
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 基础资源包，资源组至少包含一个基础资源包
注意：此字段可能返回 null，表示取不到有效值。
   */
  BasicResourcePackage?: ExecutorResourcePackageInfo
  /**
   * 增强资源包
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvanceResourcePackage?: ExecutorResourcePackageInfo
  /**
   * 是否自动续费
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoRenewFlag?: number
  /**
   * 区域英文
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionEn?: string
  /**
   * 区域Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegionId?: number
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 项目展示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 资源组关联项目数
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssociateProjectNums?: number
  /**
   * 是否锁定，false为未锁定，true为锁定
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsLocked?: boolean
  /**
   * 来源类型，0为系统默认，1为自定义
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceType?: number
  /**
   * 队列资源包
注意：此字段可能返回 null，表示取不到有效值。
   */
  MQPackageVO?: MQPackageVO
  /**
   * 是否首选
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstChoice?: boolean
  /**
   * 资源组python版本绑定详情
   */
  PythonSubVersions?: Array<string>
}

/**
 * GetBatchDetailErrorLog请求参数结构体
 */
export interface GetBatchDetailErrorLogRequest {
  /**
   * 批量操作ID
   */
  JobId: number
  /**
   * 资源对象ID
   */
  ResourceId: string
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * 日志信息
 */
export interface InstanceLogByLine {
  /**
   * 返回行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * 内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: Array<string>
  /**
   * 文件是否读取完
注意：此字段可能返回 null，表示取不到有效值。
   */
  Over?: boolean
  /**
   * 实例状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: string
  /**
   * 实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 执行机类型 0:老执行机loader 1:新执行机woker
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkerType?: number
  /**
   * 日志sql错误信息，包含行列信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobLogErrorTip?: JobLogErrorTip
  /**
   * 执行实例的扩展属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionExtendedProps?: Array<ExtensionInfoVO>
  /**
   * 如果queryFileFlag为1，则ext返回当前页数据的结束行信息，下一页把这个extInfo透传过来
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtInfo?: string
}

/**
 * 批量运行集成任务配置
 */
export interface StartTaskInfo {
  /**
   * 批量运行任务类型，比如START，TIMESTAMP，RESTORE，RESUME等
注意：此字段可能返回 null，表示取不到有效值。
   */
  Event?: string
  /**
   * 任务Id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskIds?: Array<string>
  /**
   * 批量运行任务配置，目前仅用与实时集成基于时间位点启动。基于时间位点启动，需要设置一个name=timestamp, value=具体时间戳的RecordField的配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: Array<RecordField>
  /**
   * 操作类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * DescribeIntegrationStatisticsInstanceTrend返回参数结构体
 */
export interface DescribeIntegrationStatisticsInstanceTrendResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrendsData?: Array<IntegrationStatisticsTrendResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReportDatabase请求参数结构体
 */
export interface ReportDatabaseRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称,字符长度128内
   */
  DatabaseName: string
  /**
   * 描述,字符长度3000内
   */
  Description?: string
  /**
   * 创建时间戳,毫秒,为空默认当前时间
   */
  CreateTime?: number
  /**
   * 修改时间戳,毫秒,为空默认当前时间
   */
  ModifiedTime?: number
}

/**
 * 操作结果
 */
export interface BatchReturn {
  /**
   * 执行结果
   */
  Result: boolean
  /**
   * 执行情况备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc: string
  /**
   * 执行情况id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorId: string
}

/**
 * 工作流
 */
export interface WorkflowExtOpsDto {
  /**
   * <p>任务数量count</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCount?: number
  /**
   * <p>文件名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * <p>工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowId?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * <p>责任人userId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>工作流描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowDesc?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowName?: string
  /**
   * <p>工作流文件id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>工作流状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>工作流创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>最近更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>最近更新人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyUser?: string
  /**
   * <p>工作流类型，周期cycle，手动manual</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowType?: string
  /**
   * <p>bundle客户端绑定唯一id</p>
   */
  BundleId?: string
  /**
   * <p>bundle客户端扩展信息，json格式</p>
   */
  BundleInfo?: string
  /**
   * <p>引用该手动工作流的嵌套工作流任务ID列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NestedBySpTaskIds?: Array<string>
  /**
   * <p>权限</p><p>枚举值：</p><ul><li>CAN_MANAGE： 可管理</li><li>CAN_VIEW： 可见</li><li>NO_PERMISSION： 无权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * 实时获取数据库列表信息
 */
export interface DatabaseRealViewVO {
  /**
   * CatalogName: 如dlc数据默认为DataLakeCatalog
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceId?: number
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceName?: string
  /**
   * 数据源实例
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceInstance?: string
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceType?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 责任人账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccount?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: number
  /**
   * 数据库地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  Location?: string
  /**
   * 业务额外属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizParams?: BizParams
  /**
   * 下一级元数据:CATALOG,DATABASE,SCHEMA,TABLE
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextLevel?: string
}

/**
 * ReportTable返回参数结构体
 */
export interface ReportTableResponse {
  /**
   * 元数据唯一id
   */
  Guid?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集成任务节点
 */
export interface IntegrationNodeInfo {
  /**
   * 集成节点id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 集成节点所属任务id
   */
  TaskId?: string
  /**
   * 集成节点名称
   */
  Name?: string
  /**
   * 集成节点类型,INPUT: 输入节点，OUTPUT:输出节点
   */
  NodeType?: string
  /**
   * 节点数据源类型：MYSQL|POSTGRE|ORACLE|SQLSERVER|FTP|HIVE|HDFS|ICEBERG|KAFKA|HBASE|SPARK|VIRTUAL|TBASE|DB2|DM|GAUSSDB|GBASE|IMPALA|ES|S3_DATAINSIGHT|GREENPLUM|PHOENIX|SAP_HANA|SFTP|OCEANBASE|CLICKHOUSE|KUDU|VERTICA|REDIS|COS|DLC|DLCV1|DORIS|CKAFKA|DTS_KAFKA|S3|CDW|LOCAL|TDSQLC|TDSQL|TDSQL_MYSQL|MONGODB|INFORMIX|SYBASE|REST_API|SuperSQL|PRESTO|DR_SUM|TiDB|StarRocks|Trino|Kyuubi|GDB|TCHOUSE_X|TCHOUSE_P|TDSQL_POSTGRE
   */
  DataSourceType?: string
  /**
   * 节点描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 节点配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: Array<RecordField>
  /**
   * 节点扩展配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtConfig?: Array<RecordField>
  /**
   * 节点schema
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: Array<IntegrationNodeSchema>
  /**
   * 节点映射
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeMapping?: IntegrationNodeMapping
  /**
   * 归属用户AppId,展示字段 非传入
   */
  AppId?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 创建人uin,展示字段 非传入
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * 操作人uin，展示字段 非传入
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
  /**
   * owner uin 展示字段 非传入
   */
  OwnerUin?: string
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
}

/**
 * DescribeRuleGroup返回参数结构体
 */
export interface DescribeRuleGroupResponse {
  /**
   * 数据质量规则组详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LineageNodeInfoVo
 */
export interface LineageNodeInfoVO {
  /**
   * 当前资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurrentResource?: LineageResouce
  /**
   * 关系
注意：此字段可能返回 null，表示取不到有效值。
   */
  Relation?: LineageRelationVO
  /**
   * 上游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount?: number
  /**
   * 下游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount?: number
  /**
   * 上游节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet?: Array<LineageNodeInfoVO>
  /**
   * 下游节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet?: Array<LineageNodeInfoVO>
  /**
   * 父/子节点是否展示上下游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamCountFlag?: boolean
}

/**
 * DeleteDataSources返回参数结构体
 */
export interface DeleteDataSourcesResponse {
  /**
   * 是否删除成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量操作任务列表
 */
export interface DescribeBatchOperateTaskDTO {
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>工作流Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeDesc?: string
  /**
   * <p>文件夹名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * <p>文件夹ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>负责人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * <p>是否提交</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Submit?: number
  /**
   * <p>引擎：<br>presto\SparkJob\SparkSql</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataEngine?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>创造时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>周期类型D天周期<br>H小时<br>Ccrontab类型<br>I分钟<br>O一次性<br>Y年<br>R用户驱动<br>W周<br>M月</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit?: string
  /**
   * <p>调度计划</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc?: string
  /**
   * <p>数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * <p>数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: string
  /**
   * <p>引擎名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeResource?: string
  /**
   * <p>dlc地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcRegion?: string
  /**
   * <p>资源组或自定义</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInherit?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * DescribeReportTaskList返回参数结构体
 */
export interface DescribeReportTaskListResponse {
  /**
   * 任务列表信息
   */
  Data?: ReportTaskListInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOpsMakePlans返回参数结构体
 */
export interface DescribeOpsMakePlansResponse {
  /**
   * 补录计划分页查询结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: MakePlanOpsDtoCollection
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 事件消费任务记录列表
 */
export interface EventCaseConsumeLogOptDtoCollection {
  /**
   * 结果总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 结果总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页结果数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页数目
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 分页数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<EventCaseConsumeLogOptDto>
}

/**
 * DeleteFile请求参数结构体
 */
export interface DeleteFileRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 资源id
   */
  ResourceId: string
}

/**
 * DeleteDataSources请求参数结构体
 */
export interface DeleteDataSourcesRequest {
  /**
   * id列表
   */
  Ids: Array<number | bigint>
  /**
   * 项目id
   */
  ProjectId?: string
}

/**
 * ModifyTaskAlarmRegular请求参数结构体
 */
export interface ModifyTaskAlarmRegularRequest {
  /**
   * 规则ID
   */
  Id: string
  /**
   * 规则信息
   */
  TaskAlarmInfo: TaskAlarmInfo
  /**
   * 项目ID
   */
  ProjectId: string
}

/**
 * SubmitSqlTask返回参数结构体
 */
export interface SubmitSqlTaskResponse {
  /**
   * 任务提交记录
   */
  Record?: AdhocRecord
  /**
   * 子任务记录列表
   */
  Details?: Array<AdhocDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeColumnsMeta请求参数结构体
 */
export interface DescribeColumnsMetaRequest {
  /**
   * 表ID
   */
  TableId: string
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 每页大小
   */
  PageSize: number
  /**
   * 过滤器
   */
  FilterSet?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFieldSet?: Array<OrderField>
  /**
   * 是否查询分区字段，默认false
   */
  IsPartitionQuery?: boolean
  /**
   * 合规组ID
   */
  ComplianceId?: number
}

/**
 * DescribeOrganizationalFunctions请求参数结构体
 */
export interface DescribeOrganizationalFunctionsRequest {
  /**
   * 场景类型：开发、使用
   */
  Type: string
  /**
   * 项目 ID
   */
  ProjectId: string
  /**
   * 函数名称
   */
  Name?: string
  /**
   * 展示名称
   */
  DisplayName?: string
  /**
   * 标准模式开发环境：DEV
标准模式生产环境：PROD
简单模式：ALL

   */
  EnvType?: string
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 排序条件
   */
  OrderFields?: Array<OrderField>
}

/**
 * DescribeRuleTemplate返回参数结构体
 */
export interface DescribeRuleTemplateResponse {
  /**
   * 模板详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDataModel返回参数结构体
 */
export interface CreateDataModelResponse {
  /**
   * “Wedata数据建模”的实例id
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务模版分页
 */
export interface PageTaskTemplateInfo {
  /**
   * 任务集合信息
   */
  Items?: Array<CodeTemplateDetail>
  /**
   * 总页数
   */
  PageCount?: number
  /**
   * 总数量
   */
  TotalCount?: number
  /**
   * 当前页
   */
  PageNumber?: number
  /**
   * 每页显示数
   */
  PageSize?: number
}

/**
 * 单任务的缺失实例处理策略
 */
export interface TaskMissingInstanceStrategy {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>缺失实例处理策略</p>
   */
  MissingInstanceStrategy?: string
}

/**
 * DescribeDependTaskLists请求参数结构体
 */
export interface DescribeDependTaskListsRequest {
  /**
   * 任务Id列表
   */
  TaskIds: Array<string>
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 数据源元数据
 */
export interface DatabaseMeta {
  /**
   * 项目Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 技术类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据源Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * 项目英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 数据源类别：绑定引擎、绑定数据库,可用值:DB,ENGINE
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * 数据源描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 数据源引擎的实例ID，如CDB实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Instance?: string
  /**
   * 数据源引擎所属区域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * 数据源数据源的可见性，1为可见、0为不可见。默认为1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * db名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 项目中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 责任人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccountName?: string
  /**
   * 数据来源展示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * 数据库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据来源类型：hive/mysql/hbase等
注意：此字段可能返回 null，表示取不到有效值。
   */
  Catalog?: string
  /**
   * 存储量大小,单位为 byte
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * 格式化后的存储量大小，带单位，如 12B
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSizeWithUnit?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 总表数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableCount?: number
  /**
   * 数据源信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceList?: Array<GovDatasourceInfo>
  /**
   * 采集任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobId?: string
  /**
   * 采集任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectJobName?: string
  /**
   * 引擎id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 引擎名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * 库下表的最新更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTimeByTables?: number
  /**
   * 库下表的最新访问时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAccessTimeByTables?: number
  /**
   * 库guid
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseGuid?: string
  /**
   * 环境，取值 prod或者 dev
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environment?: string
  /**
   * Owner的账户信息：账号信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccount?: number
  /**
   * 操作权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperateOption?: OperateOption
}

/**
 * DescribeAllByFolderNew请求参数结构体
 */
export interface DescribeAllByFolderNewRequest {
  /**
   * 文件夹属性
   */
  Folder?: FolderOpsDto
  /**
   * 工作流列表
   */
  Workflows?: Array<WorkflowCanvasOpsDto>
  /**
   * 目标文件id
   */
  TargetFolderId?: string
  /**
   * 关键字
   */
  KeyWords?: string
  /**
   * 父文件id
   */
  ParentsFolderId?: string
  /**
   * 拉取文件夹列表
   */
  IsAddWorkflow?: string
  /**
   * 任务状态
   */
  TaskStates?: Array<string>
  /**
   * 搜索类型
   */
  FindType?: string
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
}

/**
 * DescribeTenantProjects请求参数结构体
 */
export interface DescribeTenantProjectsRequest {
  /**
   * 第几页
   */
  PageNumber: number
  /**
   * 一页几条
   */
  PageSize: number
  /**
   * 是否展示关联执行组的信息。正常应该不是从项目列表里获取
   */
  DescribeExecutors?: boolean
  /**
   * 是否展示项目管理员信息，减少默认返回的请求内容
   */
  DescribeAdminUsers?: boolean
  /**
   * 统计项目人员数量。数据地图需求
   */
  DescribeMemberCount?: boolean
  /**
   * 自定义条件查询
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
  /**
   * 默认不提供创建者信息，该参数与CAM交互比较耗时
   */
  DescribeCreator?: boolean
  /**
   * 是否展示关联资源池信息
   */
  DescribeResourcePools?: boolean
}

/**
 * DescribeTaskRunHistory返回参数结构体
 */
export interface DescribeTaskRunHistoryResponse {
  /**
   * 分页查询任务运行历史结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceOpsInfoPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LockIntegrationTask请求参数结构体
 */
export interface LockIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeSuccessorTaskInfoList返回参数结构体
 */
export interface DescribeSuccessorTaskInfoListResponse {
  /**
   * 出参
   */
  Data?: Array<SuccessorTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchStopWorkflowsByIds请求参数结构体
 */
export interface BatchStopWorkflowsByIdsRequest {
  /**
   * 工作流id列表
   */
  WorkflowIds: Array<string>
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否终止已生成的实例
   */
  KillInstance?: boolean
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
}

/**
 * DescribeDutyScheduleList返回参数结构体
 */
export interface DescribeDutyScheduleListResponse {
  /**
   * 无
   */
  Data?: DutySchedule
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 操作资源DTO
 */
export interface AsyncResourceVO {
  /**
   * 处理Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessId?: number
  /**
   * 资源Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 资源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceName?: string
  /**
   * 自定义信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: Array<ParamInfo>
}

/**
 * CommitIntegrationTask请求参数结构体
 */
export interface CommitIntegrationTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
  /**
   * <p>项目id</p>
   */
  ProjectId: string
  /**
   * <p>0.仅提交，1.立即启动，2.停止线上作业，丢弃作业状态数据，重新启动运行，3.暂停线上作业，保留作业状态数据，继续运行，4.保留作业状态数据，继续运行</p>
   */
  CommitType?: number
  /**
   * <p>实时任务 201   离线任务 202  默认实时任务</p>
   */
  TaskType?: number
  /**
   * <p>额外参数</p>
   */
  ExtConfig?: Array<RecordField>
  /**
   * <p>提交版本描述</p>
   */
  VersionDesc?: string
  /**
   * <p>提交版本号</p>
   */
  InstanceVersion?: number
  /**
   * <p>前端操作类型描述</p>
   */
  EventDesc?: string
  /**
   * <p>提交时任务状态</p><p>枚举值：</p><ul><li>3： 运行中</li></ul>
   */
  CurrentStatus?: number
}

/**
 * DescribeTableInfoList请求参数结构体
 */
export interface DescribeTableInfoListRequest {
  /**
   * 表名
   */
  Filters: Array<Filter>
  /**
   * 如果是hive这里写rpc，如果是其他类型不传
   */
  ConnectionType: string
  /**
   * 数据库源类型
   */
  Catalog: string
}

/**
 * DescribeQualityScore请求参数结构体
 */
export interface DescribeQualityScoreRequest {
  /**
   * 统计日期
   */
  StatisticsDate: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 数据来源id
   */
  DatasourceId?: string
  /**
   * 1:按全维度权重计算,2:按已配置维度权重计算,3:不按维度权重计算,默认1
   */
  ScoreType?: string
  /**
   * 过滤参数
   */
  Filters?: Array<Filter>
}

/**
 * RunForceSucScheduleInstances返回参数结构体
 */
export interface RunForceSucScheduleInstancesResponse {
  /**
   * 结果
   */
  Data?: BatchOperateResultOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindingResource请求参数结构体
 */
export interface UnbindingResourceRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 资源列表
   */
  ResourceList: Array<BundleResource>
}

/**
 * CommitIntegrationTask返回参数结构体
 */
export interface CommitIntegrationTaskResponse {
  /**
   * <p>操作成功与否标识</p>
   */
  Data?: boolean
  /**
   * <p>数据结构</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataDto?: CommitTaskDataDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 审批列表信息
 */
export interface Apply {
  /**
   * <p>申请人id</p>
   */
  ApplicantId?: string
  /**
   * <p>申请人名称</p>
   */
  ApplicantName?: string
  /**
   * <p>审批备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>审批分类key</p>
   */
  ApproveClassification?: string
  /**
   * <p>审批单id</p>
   */
  ApproveId?: string
  /**
   * <p>审批类型key</p>
   */
  ApproveType?: string
  /**
   * <p>申请原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>审批时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveTime?: string
  /**
   * <p>审批分类名称</p>
   */
  ApproveClassificationName?: string
  /**
   * <p>状态</p>
   */
  Status?: string
  /**
   * <p>审批类型名称</p>
   */
  ApproveTypeName?: string
  /**
   * <p>审批异常或者失败信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>申请名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApplyName?: string
  /**
   * <p>审批人id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproverId?: string
  /**
   * <p>审批人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproverName?: string
  /**
   * <p>审批所属项目</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveProjectName?: string
  /**
   * <p>审批id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApplyId?: string
  /**
   * <p>扩展字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadata?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimestamp?: number
  /**
   * <p>审批时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveTimestamp?: number
  /**
   * <p>审批扩展码</p>
   */
  ApproveCode?: string
}

/**
 * 字段值变量
 */
export interface ColumnValueConfig {
  /**
   * 字段值key
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldKey?: string
  /**
   * 字段值
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldValue?: string
  /**
   * 字段值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldDataType?: string
}

/**
 * DeleteResourceFiles请求参数结构体
 */
export interface DeleteResourceFilesRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 使用状态， 为ture 判断资源的使用状态，如果使用中则不能删除
   */
  UseStatus: boolean
  /**
   * 资源id列表
   */
  ResourceIds?: Array<string>
  /**
   * 需要删除的资源路径列表 即资源管理中的目录结构
   */
  FilePaths?: Array<string>
}

/**
 * DeleteResourceFile返回参数结构体
 */
export interface DeleteResourceFileResponse {
  /**
   * 资源删除结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色列表分页信息
 */
export interface PageRoles {
  /**
   * 角色信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows?: Array<BaseRole>
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 总个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber?: number
}

/**
 * ReportTaskLineage返回参数结构体
 */
export interface ReportTaskLineageResponse {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestFromSource?: string
  /**
   * 上报结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyApproveStatus返回参数结构体
 */
export interface ModifyApproveStatusResponse {
  /**
   * 修改审批单状态
   */
  Data?: Array<ApproveModify>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务信息
 */
export interface TaskInfoVo {
  /**
   * 租户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppID?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
  /**
   * 主账号id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OnwerUid?: string
  /**
   * 负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * 实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * jobId
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * 引擎类型，DLC、EMR
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineType?: string
  /**
   * 引擎名称。在wedata侧若获取不到引擎名，则是wedata侧自动生成的标识，与集群侧的引擎名有可能不一致
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineName?: string
  /**
   * 引擎子类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineSubType?: string
  /**
   * 引擎taskId，集成任务部分会使用资源组的资源运行任务，没有提交到引擎侧，所以没有引擎侧id

注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineTaskId?: string
  /**
   * 引擎执行状态，枚举
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeStatus?: string
  /**
   * 引擎执行用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeUser?: string
  /**
   * 引擎执行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeStartTime?: string
  /**
   * 引擎执行结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeEndTime?: string
  /**
   * 数据来源,DATA_INTEGRATION、DATA_EXPLORATION、DATA_QUALITY、OM_CENTER等
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductSource?: string
  /**
   * 集成任务的任务类型，表明是读端还是写端，可选择READ、WRITE
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntegrationType?: string
}

/**
 * 依赖配置策略
 */
export interface DependencyStrategyDs {
  /**
   * 等待上游任务实例策略：EXECUTING（执行）；WAITING（等待）

注意：此字段可能返回 null，表示取不到有效值。
   */
  PollingNullStrategy?: string
  /**
   * 仅当PollingNullStrategy为EXECUTING时才需要填本字段，List类型：NOT_EXIST（默认，在分钟依赖分钟/小时依赖小时的情况下，父实例不在下游实例调度时间范围内）；PARENT_EXPIRED（父实例失败）；PARENT_TIMEOUT（父实例超时）。以上场景满足任一条件即可通过该父任务实例依赖判断，除以上场景外均需等待父实例。

注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskDependencyExecutingStrategies?: Array<string>
  /**
   * 仅当TaskDependencyExecutingStrategies中包含PARENT_TIMEOUT时才需要填本字段，下游任务依赖父实例执行超时时间，单位：分钟。

注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskDependencyExecutingTimeoutValue?: number
  /**
   * 超时依赖策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyConfigTimeoutTypeList?: Array<DependencyConfigTimeoutDTO>
}

/**
 * DescribeInstanceLogList返回参数结构体
 */
export interface DescribeInstanceLogListResponse {
  /**
   * 日志列表
   */
  Data?: string
  /**
   * 日志列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLogList?: Array<InstanceLogList>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTaskInfo请求参数结构体
 */
export interface ModifyTaskInfoRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 执行时间，单位分钟，天/周/月/年调度才有。比如天调度，每天的02:00点执行一次，delayTime就是120分钟
   */
  DelayTime?: number
  /**
   * 启动时间
   */
  StartupTime?: number
  /**
   * 自依赖类型  1:有序串行 一次一个 排队, 2: 无序串行 一次一个 不排队， 3:并行 一次多个
   */
  SelfDepend?: number
  /**
   * 生效开始时间，格式 yyyy-MM-dd HH:mm:ss
   */
  StartTime?: string
  /**
   * 生效结束时间，格式 yyyy-MM-dd HH:mm:ss
   */
  EndTime?: string
  /**
   * 调度配置-弹性周期配置，小时/周/月/年调度才有，小时任务指定每天的0点3点4点跑，则为'0,3,4'。
   */
  TaskAction?: string
  /**
   * "周期类型  0:crontab类型, 1:分钟，2:小时，3:天，4:周，5:月，6:一次性，7:用户驱动，10:弹性周期 周,11:弹性周期 月,12:年,13:即时触发Instant类型，与正常周期调度任务逻辑隔离
   */
  CycleType?: number
  /**
   * 步长，间隔时间，最小1
   */
  CycleStep?: number
  /**
   * cron表达式  周期类型为crontab调度才需要
   */
  CrontabExpression?: string
  /**
   * 执行时间左闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效
   */
  ExecutionStartTime?: string
  /**
   * 执行时间右闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效
   */
  ExecutionEndTime?: string
  /**
   * 新的任务名
   */
  TaskName?: string
  /**
   * 失败重试间隔,单位分钟，创建任务的时候已经给了默认值
   */
  RetryWait?: number
  /**
   * 失败重试次数，创建任务的时候已经给了默认值
   */
  TryLimit?: number
  /**
   * 是否可重试，1代表可以重试
   */
  Retriable?: number
  /**
   * 运行优先级，4高 5中 6低
   */
  RunPriority?: number
  /**
   * 任务的扩展配置
   */
  TaskExt?: Array<TaskExtInfo>
  /**
   * 执行资源组id，需要去资源管理服务上创建调度资源组，并且绑定cvm机器
   */
  ResourceGroup?: string
  /**
   * 资源池队列名称
   */
  YarnQueue?: string
  /**
   * 资源组下具体执行机，any 表示可以跑在任意一台。
   */
  BrokerIp?: string
  /**
   * 责任人
   * @deprecated
   */
  InCharge?: string
  /**
   * 任务备注
   */
  Notes?: string
  /**
   * 任务参数
   */
  TaskParamInfos?: Array<ParamInfo>
  /**
   * 源数据源
   */
  SourceServer?: string
  /**
   * 目标数据源
   */
  TargetServer?: string
  /**
   * 是否支持工作流依赖 yes / no 默认 no
   */
  DependencyWorkflow?: string
  /**
   * 依赖配置
   */
  DependencyConfigDTOs?: Array<DependencyConfig>
  /**
   * 执行耗时
   */
  ExecutionTTL?: number
  /**
   * 脚本是否改变
   */
  ScriptChange?: boolean
  /**
   * 责任人id
   */
  InChargeIds?: Array<string>
}

/**
 * 任务扩展信息
 */
export interface TaskExtOpsDto {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务属性（key-value 形式）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: StrToStrMap
  /**
   * 任务试运行-扩展业务属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  DryRunExtAttributes?: Array<AttributeItemOpsDto>
  /**
   * 任务试运行动态传参
注意：此字段可能返回 null，表示取不到有效值。
   */
  DryRunParameter?: Array<AttributeItemOpsDto>
}

/**
 * 数据质量规则组
 */
export interface RuleGroup {
  /**
   * <p>规则组Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * <p>数据源Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * <p>数据源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * <p>数据源类型：2-HIVE(EMR-Hive)，3-DLC，5-TCHouse-P，6-ICEBERG(EMR-Iceberg)，7-DORIS，8-TCHouse-D，9-EMR-StarRocks，11-TCHouse-X</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: number
  /**
   * <p>监控类型：1-未配置，2-关联生产调度，3-离线周期检测</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorType?: number
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>关联数据表名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>关联数据表Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * <p>关联数据表负责人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * <p>执行策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecStrategy?: RuleGroupExecStrategy
  /**
   * <p>执行策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subscription?: RuleGroupSubscribe
  /**
   * <p>数据库id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * <p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>模式名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * <p>是否有权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: boolean
  /**
   * <p>已经配置的规则数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleCount?: number
  /**
   * <p>监控是否开启：0-关闭，1-开启</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorStatus?: boolean
  /**
   * <p>表负责人UserId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerUserId?: number
  /**
   * <p>实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>是否已配置执行策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyConfig?: boolean
  /**
   * <p>是否已配置执行策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscribeConfig?: boolean
  /**
   * <p>数据源环境：0或者未返回.未定义，1.生产 2.开发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DsEnvType?: number
  /**
   * <p>EMR集群部署方式：CVM/TKE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterDeployType?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>执行详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecDetail?: string
  /**
   * <p>事中关联任务数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PipelineTaskCount?: number
  /**
   * <p>有效规则数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableRuleCount?: number
  /**
   * <p>任务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>监控创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserName?: string
  /**
   * <p>任务类型（同MonitorType）：1-未配置，2-关联生产调度，3-离线周期检测</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupType?: string
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AspectTaskId?: string
  /**
   * <p>catalog名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * <p>负责人ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * <p>负责人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeName?: string
}

/**
 * DescribeTableQualityDetails请求参数结构体
 */
export interface DescribeTableQualityDetailsRequest {
  /**
   * 统计日期
   */
  StatisticsDate: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 分页序号
   */
  PageNumber: number
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 过滤参数TableName、DatabaseId 、DatabaseName、OwnerUserName
   */
  Filters?: Array<Filter>
  /**
   * 排序参数 排序方式 DESC 或者 ASC，表得分排序 TableScore
   */
  OrderFields?: Array<OrderField>
  /**
   * 数据来源id
   */
  DatasourceId?: string
  /**
   * 1:按全维度权重计算,2:按已配置维度权重计算,3:不按维度权重计算,默认1
   */
  ScoreType?: string
}

/**
 * DescribeScheduleInstances返回参数结构体
 */
export interface DescribeScheduleInstancesResponse {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestFromSource?: string
  /**
   * 实例结果集
   */
  Data?: CollectionInstanceOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProjectParamDs返回参数结构体
 */
export interface DeleteProjectParamDsResponse {
  /**
   * 结果 true 删除成功
false 删除失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRoleList返回参数结构体
 */
export interface DescribeRoleListResponse {
  /**
   * 角色列表
   */
  Data?: PageRoles
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTablePartitions请求参数结构体
 */
export interface DescribeTablePartitionsRequest {
  /**
   * 表ID
   */
  TableId: string
  /**
   * 分页number
   */
  PageNumber?: number
  /**
   * 分页size
   */
  PageSize?: number
  /**
   * 过滤器
   */
  FilterSet?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFieldSet?: Array<OrderField>
}

/**
 * DescribeParentTask请求参数结构体
 */
export interface DescribeParentTaskRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务Id
   */
  TaskId: string
}

/**
 * DescribeOpsWorkflows请求参数结构体
 */
export interface DescribeOpsWorkflowsRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务产品类型名称列表，以 ',' 号分割
   */
  ProductNameList?: string
  /**
   * 文件id列表，以 ',' 号分割
   */
  FolderIdList?: string
  /**
   * 工作流id，以 ',' 号分割
   */
  WorkFlowIdList?: string
  /**
   * 工作流名称列表，以 ',' 号分割
   */
  WorkFlowNameList?: string
  /**
   * 任务名称列表，以 ',' 号分割
   */
  TaskNameList?: string
  /**
   * 任务id列表，以 ',' 号分割
   */
  TaskIdList?: string
  /**
   * 状态列表，以 ',' 号分割
   */
  StatusList?: string
  /**
   * 负责人列表，以 ',' 号分割
   */
  InChargeList?: string
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 排序项
   */
  SortItem?: string
  /**
   * 排序方式，DESC或ASC
   */
  SortType?: string
  /**
   * 项目ID列表，用于多项目工作流筛选
   */
  ProjectIds?: Array<string>
  /**
   * 工作流类型列表 多个用英文逗号连接 cycle,manual. 默认只查询 cycle
   */
  WorkflowTypeList?: Array<string>
  /**
   * 工作流过滤keyword，支持工作流 id/name 模糊匹配， 多个用|分割
   */
  KeyWord?: string
  /**
   * **时区** timeZone, 默认UTC+8
   */
  ScheduleTimeZone?: string
  /**
   * 是否过滤无权限的工作流
true: 过滤无权限的仅返回有权限的工作流列表(默认)
false： 返回所有的工作流列表
   */
  CheckPrivilege?: boolean
}

/**
 * CreateOfflineTask返回参数结构体
 */
export interface CreateOfflineTaskResponse {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 导入到编排空间的任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArrangeSpaceTaskId?: string
  /**
   * 结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeColumnLineage请求参数结构体
 */
export interface DescribeColumnLineageRequest {
  /**
   * 查询方向枚举值

- INPUT
- OUTPUT
- BOTH
   */
  Direction: string
  /**
   * 字段信息
   */
  Data: ColumnLineageInfo
  /**
   * 单次查询入度
   */
  InputDepth?: number
  /**
   * 单次查询出度
   */
  OutputDepth?: number
  /**
   * 额外参数（传递调用方信息）
   */
  ExtParams?: Array<RecordField>
  /**
   * 是否过滤临时表 默认值为true
   */
  IgnoreTemp?: boolean
}

/**
 * CreateTaskAlarmRegular请求参数结构体
 */
export interface CreateTaskAlarmRegularRequest {
  /**
   * 告警配置信息
   */
  TaskAlarmInfo: TaskAlarmInfo
  /**
   * 项目ID
   */
  ProjectId: string
}

/**
 * ModifyRule请求参数结构体
 */
export interface ModifyRuleRequest {
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 规则ID
   */
  RuleId?: number
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 规则名称
   */
  Name?: string
  /**
   * 数据表ID
   */
  TableId?: string
  /**
   * 规则模板ID
   */
  RuleTemplateId?: number
  /**
   * 规则类型：1-系统模版，2-自定义模版，3-自定义SQL
   */
  Type?: number
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
   */
  QualityDim?: number
  /**
   * 源字段详细类型，int、string
   */
  SourceObjectDataTypeName?: string
  /**
   * 源字段名称
   */
  SourceObjectValue?: string
  /**
   * 检测范围类型：1-全表，2-条件扫描
   */
  ConditionType?: number
  /**
   * 条件扫描WHERE条件表达式
   */
  ConditionExpression?: string
  /**
   * 自定义SQL
   */
  CustomSql?: string
  /**
   * 报警触发条件
   */
  CompareRule?: CompareRule
  /**
   * 告警级别：1-低，2-中，3-高
   */
  AlarmLevel?: number
  /**
   * 规则描述
   */
  Description?: string
  /**
   * 目标库Id
   */
  TargetDatabaseId?: string
  /**
   * 目标表Id
   */
  TargetTableId?: string
  /**
   * 目标过滤条件表达式
   */
  TargetConditionExpr?: string
  /**
   * 源字段与目标字段关联条件on表达式
   */
  RelConditionExpr?: string
  /**
   * 自定义模版sql表达式字段替换参数
   */
  FieldConfig?: RuleFieldConfig
  /**
   * 目标字段名称  CITY
   */
  TargetObjectValue?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
   */
  SourceEngineTypes?: Array<number | bigint>
  /**
   * 目标库名
   */
  TargetDatabaseName?: string
  /**
   * 目标模式名
   */
  TargetSchemaName?: string
  /**
   * 目标表名
   */
  TargetTableName?: string
  /**
   * 目录
   */
  CatalogName?: string
  /**
   * 目标目录
   */
  TargetCatalogName?: string
}

/**
 * RegisterDsEvent返回参数结构体
 */
export interface RegisterDsEventResponse {
  /**
   * 事件信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: EventDsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableMetas返回参数结构体
 */
export interface DescribeTableMetasResponse {
  /**
   * 表元数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableMetas?: Array<TableMeta>
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据源对象
 */
export interface DataSourceInfo {
  /**
   * 若数据源列表为绑定数据库，则为db名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 数据源描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: number
  /**
   * 数据源引擎的实例ID，如CDB实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Instance?: string
  /**
   * 数据源名称，在相同SpaceName下，数据源名称不能为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 数据源引擎所属区域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * 数据源类型:枚举值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 数据源所属的集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 应用ID AppId
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * 业务侧数据源的配置信息扩展
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizParams?: string
  /**
   * 数据源类别：绑定引擎、绑定数据库
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * 数据源展示名，为了可视化查看
注意：此字段可能返回 null，表示取不到有效值。
   */
  Display?: string
  /**
   * 数据源责任人账号ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccount?: string
  /**
   * 数据源的配置信息，以JSON KV存储，根据每个数据源类型不同，而KV存储信息不同
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * 数据源数据源的可见性，1为可见、0为不可见。默认为1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 数据源责任人账号名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccountName?: string
  /**
   * 集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * 归属项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerProjectId?: string
  /**
   * 归属项目Name
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerProjectName?: string
  /**
   * 归属项目标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerProjectIdent?: string
  /**
   * 授权项目
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthorityProjectName?: string
  /**
   * 授权用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthorityUserName?: string
  /**
   * 是否有编辑权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Edit?: boolean
  /**
   * 是否有授权权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Author?: boolean
  /**
   * 是否有转交权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Deliver?: boolean
  /**
   * 数据源状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceStatus?: string
  /**
   * 时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * Params json字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamsString?: string
  /**
   * BizParams json字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizParamsString?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: number
  /**
   * 数据源页面展示类型，与Type对应
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowType?: string
  /**
   * 当前数据源生产源Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductId?: number
  /**
   * 当前数据源开发源Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DevelopmentId?: number
  /**
   * 同params 内容为开发数据源的数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  DevelopmentParams?: string
  /**
   * 数据源连接状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectStatus?: DataSourceConnectStatus
  /**
   * 数据源展示类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayType?: string
  /**
   * 数据源环境
注意：此字段可能返回 null，表示取不到有效值。
   */
  Env?: string
  /**
   * 数据源唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceUrn?: string
  /**
   * 是否标准模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   *  数据源环境信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceEnvInfos?: Array<DataSourceEnvInfo>
  /**
   * 禁止数据探查
   */
  ForbidProbe?: boolean
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: string
  /**
   * 是否开通tccatalog,默认没有开启
   */
  TcCatalogOpen?: boolean
}

/**
 * LineageRelationVO
 */
export interface LineageRelationVO {
  /**
   * 关联ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelationId?: string
  /**
   * 源端唯一血缘ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceQualifiedId?: string
  /**
   * 目标端唯一血缘ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetQualifiedId?: string
  /**
   * 血缘加工过程
注意：此字段可能返回 null，表示取不到有效值。
   */
  Processes?: Array<LineageProcessVO>
}

/**
 * RemoveTable返回参数结构体
 */
export interface RemoveTableResponse {
  /**
   * 结果
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 告警信息
 */
export interface AlarmDsVO {
  /**
   * 告警策略id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmId?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 告警是否生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 告警类别，目前支持失败告警，超时告警
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmType?: string
  /**
   * 告警方式 ，目前支持email提醒，短信提醒
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmWay?: string
  /**
   * 告警创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 告警接收人
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipient?: string
  /**
   * 告警接收人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientId?: string
  /**
   * 告警修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 最近失败告警实例数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastFailTime?: string
  /**
   * 最近超时告警实例数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastOverTime?: string
  /**
   * 最新告警时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAlarmTime?: string
  /**
   * AlarmExt信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmExt?: Array<AlarmExtDsVO>
  /**
   * 告警创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
}

/**
 * DescribeBaseBizCatalogs返回参数结构体
 */
export interface DescribeBaseBizCatalogsResponse {
  /**
   * 类目列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<BizCatalogsInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FindAllFolder返回参数结构体
 */
export interface FindAllFolderResponse {
  /**
   * 文件夹列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderList?: Array<FolderDsDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDataServicePublishedApiList请求参数结构体
 */
export interface DescribeDataServicePublishedApiListRequest {
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 每页大小
   */
  PageSize: number
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 查询参数
   */
  Filters?: DataServicePublishedApiListFilter
  /**
   * 排序配置
   */
  OrderFields?: Array<DataServiceRequestListOrder>
}

/**
 * 资源管理目录树节点
 */
export interface ResourcePathTree {
  /**
   * 资源名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 是否为叶子节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsLeaf?: boolean
  /**
   * 资源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 本地路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPath?: string
  /**
   * 远程路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemotePath?: string
  /**
   * 文件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileExtensionType?: string
  /**
   * 文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 文件MD5值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Md5Value?: string
  /**
   * 文件拥有者名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 更新人
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUser?: string
  /**
   * 文件更新人uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: number
  /**
   * Cos存储桶名
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucket?: string
  /**
   * Cos地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosRegion?: string
  /**
   * 额外信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
}

/**
 * DescribeRuleExecLog返回参数结构体
 */
export interface DescribeRuleExecLogResponse {
  /**
   * 规则执行日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleExecLog
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 参数参数
 */
export interface ParamInfo {
  /**
   * 参数名
   */
  ParamKey: string
  /**
   * 参数值
   */
  ParamValue: string
}

/**
 * DescribeDsFolderTree请求参数结构体
 */
export interface DescribeDsFolderTreeRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否一级拉取 true 是 
false 否
   */
  FirstLevelPull?: boolean
  /**
   * 文件夹ID
   */
  FolderId?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 关键字搜索
   */
  Keyword?: string
  /**
   * 是否包含工作流 true 是 
false 否
   */
  IncludeWorkflow?: boolean
  /**
   * 是否包含任务 true 是 
false 否
   */
  IncludeTask?: boolean
  /**
   * 是否包含虚拟任务，当 IncludeTask 为 true 的时候，该参数才生效，默认为 true
   */
  IncludeVirtualTask?: boolean
  /**
   * 任务目录id
   */
  TaskFolderId?: string
  /**
   * classification.分类展示  catalog.目录展示
   */
  DisplayType?: string
  /**
   * 是否包含任务目录 true 是 
false 否
   */
  IncludeTaskFolder?: boolean
  /**
   * 是否使用最新模式展示目录树
   */
  NewFolderTreeMode?: boolean
  /**
   * 节点分类ID
   */
  TaskNodeId?: string
  /**
   * 工作流类型, 使用场景: 任务复制,选择工作流. 取值范围

- cycle    周期工作流
- manual    手动工作流
   */
  WorkflowType?: string
  /**
   * 任务类型id列表
   */
  TaskTypeIdList?: Array<number | bigint>
  /**
   * 责任人id列表
   */
  InChargeIdList?: Array<string>
  /**
   * 自身责任人
   */
  OnlyMe?: boolean
  /**
   * 是否包含代码模版
   */
  IncludeCodeTemplate?: boolean
  /**
   * 编排空间 或代码模版 orchestrationSpace 编排空间 template模版管理
   */
  FolderForm?: string
}

/**
 * 操作返回结果
 */
export interface OperationOpsDto {
  /**
   * 操作是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
  /**
   * 操作结果详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultMsg?: string
  /**
   * 操作失败类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorId?: string
  /**
   * 操作失败描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc?: string
  /**
   * 异步操作记录id
   */
  AsyncActionId?: string
}

/**
 * 表附加信息
 */
export interface TableMetaProperty {
  /**
   * <p>属性的key</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>属性的值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * BatchDeleteIntegrationTasks请求参数结构体
 */
export interface BatchDeleteIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否删除开发态任务。默认不删除开发态，为 0 不删除 , 为 1 删除
   */
  DeleteKFFlag?: number
  /**
   * 操作名称
   */
  Name?: string
  /**
   * 本次批量操作涉及任务，用于审计
   */
  TaskNames?: Array<string>
}

/**
 * KillOpsMakePlanInstances返回参数结构体
 */
export interface KillOpsMakePlanInstancesResponse {
  /**
   * 批量操作结果
   */
  Data?: BatchOperateResultOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据服务入参
 */
export interface DataServiceResponseParam {
  /**
   * 参数名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamName: string
  /**
   * 绑定字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindField: string
  /**
   * 参数类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamType: string
  /**
   * 示例值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExampleValue: string
  /**
   * 参数描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
}

/**
 * TaskLog请求参数结构体
 */
export interface TaskLogRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 起始时间戳，单位毫秒
   */
  StartTime: number
  /**
   * 结束时间戳，单位毫秒
   */
  EndTime: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 拉取日志数量，默认100
   */
  Limit?: number
  /**
   * 日志排序 desc 倒序 asc 顺序
   */
  OrderType?: string
  /**
   * 实时任务 201   离线任务 202  默认实时任务
   */
  TaskType?: number
}

/**
 * 任务数据库登记项
 */
export interface TaskDataRegistryDTO {
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName: string
  /**
   * 库唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  DbGuid: string
  /**
   * 表唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableGuid: string
  /**
   * 分区名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionName: string
  /**
   * 登记项id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * 租户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId: string
  /**
   * 输入输出表类型
      输入流
 UPSTREAM,
      输出流
  DOWNSTREAM;
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFlowType: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * 用户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserUin: string
  /**
   * 主账号id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin: string
  /**
   * 扩展信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ext: string
  /**
   * 表物理唯一id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePhysicalId: string
  /**
   * Catalog名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * Catalog(如有).数据库(如有).表名名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedName?: string
}

/**
 * 循环依赖响应体
 */
export interface TaskCycleLinkDTO {
  /**
   * 依赖关系唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
  /**
   * 上游任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFrom: string
  /**
   * 上游任务项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFromProjectId: string
  /**
   * 上游任务工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFromWorkflowId: string
  /**
   * 下游任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTo: string
  /**
   * 下游任务项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskToProjectId: string
  /**
   * 下游任务工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskToWorkflowId: string
  /**
   * 下游任务基本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskToInfo: TaskDsDTO
  /**
   * 依赖类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MainCyclicConfig: string
  /**
   * 依赖偏移类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubordinateCyclicConfig: string
  /**
   * 依赖策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyStrategy: string
  /**
   * 自定义依赖偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset: string
  /**
   * 更新人用户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId: string
  /**
   * 创建人用户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserId: string
  /**
   * 租户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId: string
  /**
   * 主账号ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserId: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
}

/**
 * 恢复文件结果
 */
export interface RestoreFileDto {
  /**
   * 文件/文件夹ID
   */
  ItemId?: string
  /**
   * 是否恢复成功
   */
  Success?: boolean
  /**
   * 父文件夹是否存在
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentExist?: boolean
  /**
   * 是否有权限修改父目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasPermission?: boolean
  /**
   * 文件名是否唯一
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameUnique?: boolean
}

/**
 * 任务依赖的边信息
 */
export interface OpsTaskLinkInfoDto {
  /**
   * 下游任务id
   */
  TaskTo?: string
  /**
   * 上游任务id
   */
  TaskFrom?: string
  /**
   * 依赖边类型 1、“real_real”表示任务->任务；2、"virtual_real" 跨工作流任务->任务
   */
  LinkType?: string
  /**
   * 依赖边id
   */
  LinkId?: string
  /**
   * 为了区分新增的循环依赖新增的类型。默认是normal，循环依赖则是circulate
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkStyle?: string
}

/**
 * 开发空间-脚本相关响应
 */
export interface ScriptInfoResponse {
  /**
   * 资源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 脚本名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 文件扩展名类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileExtensionType?: string
  /**
   * 文件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * md5值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Md5Value?: string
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
   * 文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 本地路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPath?: string
  /**
   * 远程路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemotePath?: string
  /**
   * 用户名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 用户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 路径深度
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathDepth?: number
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 附加信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * 本地临时文件路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalTempPath?: string
  /**
   * 本地压缩文件路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZipPath?: string
  /**
   * cos桶名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * cos地区
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
}

/**
 * 集成任务导入到编排空间配置
 */
export interface TaskImportInfo {
  /**
   * 是否导入编排空间
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsImport?: boolean
  /**
   * 是否新建工作流
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsNewWorkFlow?: boolean
  /**
   * 工作流所属目录id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowFolderId?: string
  /**
   * 工作流所属目录名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowFolderName?: string
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowId?: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowName?: string
  /**
   * 重名任务处理策略, 0:跳过,不导入; 1: 重命名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskNameExistMode?: number
  /**
   * 工作流所属目录路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkFlowFolderPath?: string
}

/**
 * DescribeIntegrationStatisticsTaskStatus请求参数结构体
 */
export interface DescribeIntegrationStatisticsTaskStatusRequest {
  /**
   * 任务类型（实时：201，离线：202）
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 查询日期
   */
  QueryDate?: string
  /**
   * 资源组id
   */
  ExecutorGroupId?: string
}

/**
 * GetFileInfo返回参数结构体
 */
export interface GetFileInfoResponse {
  /**
   * 当前脚本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserFileInfo?: UserFileInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 基础用户信息
 */
export interface BaseUser {
  /**
   * 有云的UIN，全局唯一
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 用户全局唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * 用户显示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * 电话号码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PhoneNum?: string
  /**
   * 邮箱
注意：此字段可能返回 null，表示取不到有效值。
   */
  Email?: string
  /**
   * 0: 普通用户 1: entraId用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserTag?: number
}

/**
 * 实例检索条件
 */
export interface InstanceCondition {
  /**
   * 执行类型
   */
  ExecutionSpace?: string
  /**
   * 任务产品类型
   */
  ProductName?: string
}

/**
 * 上报任务详情
 */
export interface ReportTaskDetail {
  /**
   * 引擎任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineTaskId?: string
  /**
   * 引擎执行状态，枚举
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeStatus?: string
  /**
   * 引擎执行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeStartTime?: string
  /**
   * 引擎执行结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeEndTime?: string
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
  /**
   * 业务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessInfo?: string
  /**
   * 引擎任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineTaskInfo?: EngineTaskInfo
}

/**
 * FreezeOpsTasks返回参数结构体
 */
export interface FreezeOpsTasksResponse {
  /**
   * 操作结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskTemplates请求参数结构体
 */
export interface DescribeTaskTemplatesRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 页号
   */
  PageNumber: number
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 排序字段, 仅支持更新时间, 取值示例

- UpdateTime
   */
  OrderFields?: Array<OrderField>
  /**
   * 过滤条件, 取值列表

- TemplateName    模版名称
- TaskType    支持任务类型
- InCharge    责任人
- FolderId    文件夹id
- Status    提交状态
- UpdateStartTime    更新时间,时间区间查询
- UpdateEndTime    更新时间,时间区间查询
   */
  Filters?: Array<Filter>
}

/**
 * 变更日志
 */
export interface ChangeLog {
  /**
   * 变更类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeType?: string
  /**
   * 修改前的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  OldValue?: string
  /**
   * 修改后的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewValue?: string
  /**
   * 修改人
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedAccount?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * 修改原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeReason?: string
  /**
   * 修改人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedAccountName?: string
}

/**
 * ModifyRuleGroupSubscription返回参数结构体
 */
export interface ModifyRuleGroupSubscriptionResponse {
  /**
   * 规则组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateWorkflowDs返回参数结构体
 */
export interface CreateWorkflowDsResponse {
  /**
   * 工作流ID
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateHiveTableByDDL返回参数结构体
 */
export interface CreateHiveTableByDDLResponse {
  /**
   * 返回表名称，无论是否异步都有值
   */
  Data?: string
  /**
   * 异步任务轮询 id，只有异步才有值
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集成节点映射
 */
export interface IntegrationNodeMapping {
  /**
   * 源节点id
   */
  SourceId?: string
  /**
   * 目标节点id
   */
  SinkId?: string
  /**
   * 源节点schema
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceSchema?: Array<IntegrationNodeSchema>
  /**
   * 节点schema映射
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaMappings?: Array<IntegrationNodeSchemaMapping>
  /**
   * 节点映射扩展信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtConfig?: Array<RecordField>
}

/**
 * 维度简化对象
 */
export interface AssetDimSimpleVO {
  /**
   * ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimName?: string
  /**
   * 编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimCode?: string
}

/**
 * DescribeTaskByCycle返回参数结构体
 */
export interface DescribeTaskByCycleResponse {
  /**
   * 周期任务统计值
   */
  Data?: Array<TaskByCycle>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeExecStrategy返回参数结构体
 */
export interface DescribeExecStrategyResponse {
  /**
   * 规则组执行策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupExecStrategy
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSuccessorOpsTaskInfos返回参数结构体
 */
export interface DescribeSuccessorOpsTaskInfosResponse {
  /**
   * 下游任务列表
   */
  Data?: Array<TaskOpsDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteResource返回参数结构体
 */
export interface DeleteResourceResponse {
  /**
   * 是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 手动工作流触发运行记录实体
 */
export interface ManualTriggerRecordOpsDto {
  /**
   * <p>运行触发记录ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerId?: string
  /**
   * <p>用户提交运行时配置的运行名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerName?: string
  /**
   * <p>用户提交运行的备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>数据时间列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatetimeList?: Array<string>
  /**
   * <p>任务数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCnt?: number
  /**
   * <p>实例数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceCnt?: number
  /**
   * <p>已完成的实例数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishedInstanceCnt?: number
  /**
   * <p>成功的实例数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessInstanceCnt?: number
  /**
   * <p>记录运行状态<br> INIT, RUNNING, FINISHED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>用户提交运行时的入参，主要用于前端反显和记录原始提交信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerParams?: string
  /**
   * <p>用户主账号ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * <p>用户ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserUin?: string
  /**
   * <p>用户展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * <p>租户ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * <p>项目ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>数据实例时间的时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * <p>时间类型，DATA_TIME：数据时间、SCHEDULE_TIME：计划调度时间, 为空时会被当成DATA_TIME处理</p>
   */
  TimeType?: string
  /**
   * <p>触发类型</p><p>枚举值：</p><ul><li>SUB_PROCESS_TRIGGER： 由嵌套工作流 SP 任务触发</li><li>SUB_PROCESS_MAKEUP： 由嵌套工作流 SP 任务补录触发</li><li>MANUAL_RUN_BY_USER： 手动触发</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerSource?: string
  /**
   * <p>触发实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerSourceId?: string
  /**
   * <p>父嵌套工作流任务 ID。仅 <code>triggerSource</code> 以 <code>SUB_PROCESS_</code> 开头时有值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpTaskId?: string
  /**
   * <p>父嵌套工作流任务实例名称（即任务名称）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpInstanceName?: string
  /**
   * <p>父嵌套工作流任务实例数据时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSpInstanceDataTime?: string
  /**
   * <p>数据时间列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeList?: Array<string>
  /**
   * <p>对象权限</p><p>枚举值：</p><ul><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li><li>NO_PERMISSIONS： 无权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * RemoveDatabase返回参数结构体
 */
export interface RemoveDatabaseResponse {
  /**
   * 异步删除的任务id,用于查询执行状态
   */
  JobId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyRule返回参数结构体
 */
export interface ModifyRuleResponse {
  /**
   * 是否更新成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceLogFile返回参数结构体
 */
export interface DescribeInstanceLogFileResponse {
  /**
   * <p>下载文件详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceDownloadLogInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实时任务同步速度 条/s
 */
export interface RecordsSpeed {
  /**
   * 节点类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeType: string
  /**
   * 节点名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeName: string
  /**
   * 速度值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<SpeedValue>
}

/**
 * 键值对
 */
export interface PairDto {
  /**
   * 键名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 描述
   */
  Description?: string
}

/**
 * cos token信息
 */
export interface CosTokenResponse {
  /**
   * token id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * token内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: string
  /**
   * 密钥id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretId?: string
  /**
   * 密钥内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretKey?: string
  /**
   * 响应
注意：此字段可能返回 null，表示取不到有效值。
   */
  Response?: string
  /**
   * 用户uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * 过期时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredTime?: number
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: number
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: number
  /**
   * 操作者uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
}

/**
 * ModifyTaskLinks请求参数结构体
 */
export interface ModifyTaskLinksRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 父任务ID
   */
  TaskFrom: string
  /**
   * 子任务ID
   */
  TaskTo: string
  /**
   * 子任务工作流
   */
  WorkflowId: string
  /**
   * 父任务工作流
   */
  RealFromWorkflowId: string
  /**
   * 父子任务之间的依赖关系
   */
  LinkDependencyType?: string
}

/**
 * DeleteTaskDs返回参数结构体
 */
export interface DeleteTaskDsResponse {
  /**
   * 是否删除成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 执行资源包使用情况
 */
export interface ExecutorResourcePackageUsageInfo {
  /**
   * CPU占用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuUsagePercent?: number
  /**
   * 内存占用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemUsagePercent?: number
  /**
   * 资源包状态, /**
     * 初始化中
     * /
    INIT(0),
    /**
     * 运行中
     * /
    RUNNING(1),
    /**
     * 运行异常
     * /
    RUNNING_FAILED(2),
    /**
     * 释放中
     * /
    DELETEING(3),
    /**
     * 已释放
     * /
    DELETED(4),
    /**
     * 创建中
     * /
    CREATING(5),
    /**
     * 创建失败
     * /
    CREATE_FAILED(6),
    /**
     * 更新中
     * /
    UPDATING(7),
    /**
     * 更新失败
     * /
    UPDATE_FAILED(8),
    /**
     * 已到期
     * /
    EXPIRED(9);
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * /**
     * 初始化中
     * /
    INIT(0),
    /**
     * 运行中
     * /
    RUNNING(1),
    /**
     * 运行异常
     * /
    RUNNING_FAILED(2),
    /**
     * 释放中
     * /
    DELETEING(3),
    /**
     * 已释放
     * /
    DELETED(4),
    /**
     * 创建中
     * /
    CREATING(5),
    /**
     * 创建失败
     * /
    CREATE_FAILED(6),
    /**
     * 更新中
     * /
    UPDATING(7),
    /**
     * 更新失败
     * /
    UPDATE_FAILED(8),
    /**
     * 已到期
     * /
运行中的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningTaskNum?: number
  /**
   * 等待中的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitingTaskNum?: number
  /**
   * 资源使用趋势: 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsageTrendStartTime?: string
  /**
   * 资源使用趋势: 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsageTrendEndTime?: string
  /**
   * 资源使用趋势列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsageTrendList?: Array<ExecutorUsageTrendInfo>
}

/**
 * DescribeAllByFolderNew返回参数结构体
 */
export interface DescribeAllByFolderNewResponse {
  /**
   * 结果集
   */
  Data?: CollectionFolderOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestoreRecycleBinFiles请求参数结构体
 */
export interface RestoreRecycleBinFilesRequest {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 文件列表
   */
  RecycleFiles?: Array<RecycleFileReq>
}

/**
 * DescribeDsParentFolderTree请求参数结构体
 */
export interface DescribeDsParentFolderTreeRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 文件夹ID
   */
  FolderId?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 任务展示形式, 示例取值
-    classification:分类展示
-    catalog:目录展示
   */
  DisplayType?: string
  /**
   * 是否新模式展示目录树
   */
  NewFolderTreeMode?: boolean
}

/**
 * 获取数据服务API的发布态信息列表响应内容
 */
export interface DescribeDataServicePublishedApiListResp {
  /**
   * 服务id
   */
  Id?: string
  /**
   * 服务Api名称
   */
  ApiName?: string
  /**
   * 所属目录名称
   */
  ApiFolderName?: string
  /**
   * 服务Api标签名称集合
   */
  ApiTagNames?: string
  /**
   * 服务负责人
   */
  OwnerName?: string
  /**
   * 服务创建时间
   */
  CreateTime?: string
  /**
   * Api的id
   */
  ApiId?: string
  /**
   * 服务Api认证方式 0:免认证 1:应用认证
   */
  AuthType?: number
  /**
   * 服务Api状态 0:创建 1:已上线 2:已删除 3:已下线
   */
  ApiStatus?: number
  /**
   * 配置方式 0:向导、1、脚本、2、注册Api
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigType?: number
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
}

/**
 * KillScheduleInstances返回参数结构体
 */
export interface KillScheduleInstancesResponse {
  /**
   * 结果
   */
  Data?: BatchOperateResultOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskParamDs返回参数结构体
 */
export interface DescribeTaskParamDsResponse {
  /**
   * 结果集
   */
  Data?: Array<ParameterTaskDsDto>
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
   * <p>目标修改的项目ID</p>
   */
  ProjectId: string
  /**
   * <p>项目显示名称，可以为中文名,需要租户范围内唯一</p>
   */
  DisplayName?: string
  /**
   * <p>备注</p>
   */
  Description?: string
  /**
   * <p>true/false则修改，不带该参数不修改。</p>
   */
  TaskSubmitApproval?: boolean
  /**
   * <p>资源池信息</p>
   */
  ResourcePoolInfo?: ResourcePoolInfo
  /**
   * <p>项目管理员</p>
   */
  ProjectManagers?: Array<string>
  /**
   * <p>调度任务严格模式</p>
   */
  TaskStrictMode?: boolean
  /**
   * <p>以后新增选项可以直接通过前端的json格式写入去实现</p>
   */
  ExtraOptions?: string
  /**
   * <p>项目类型，SIMPLE：简单模式 STANDARD：标准模式</p>
   */
  Model?: string
  /**
   * <p>项目负责人</p>
   */
  ProjectOwner?: Array<string>
  /**
   * <p>更新类型</p>
   */
  ModifyType?: string
}

/**
 * DescribeWorkflowTaskCount请求参数结构体
 */
export interface DescribeWorkflowTaskCountRequest {
  /**
   * 工作流列表
   */
  WorkflowId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeInstanceList请求参数结构体
 */
export interface DescribeInstanceListRequest {
  /**
   * 项目/工作空间id
   */
  ProjectId: string
  /**
   * 页码
   */
  PageIndex: number
  /**
   * 一页展示的条数
   */
  PageSize: number
  /**
   * 周期列表（如天，一次性），可选
   */
  CycleList: Array<string>
  /**
   * 责任人
   */
  OwnerList: Array<string>
  /**
   * 跟之前保持一致
   */
  InstanceType: string
  /**
   * 排序顺序（asc，desc）
   */
  Sort: string
  /**
   * 排序列（costTime 运行耗时，startTime 开始时间，state 实例状态，curRunDate 数据时间）
   */
  SortCol: string
  /**
   * 类型列表（如python任务类型：30
pyspark任务类型：31
hivesql任务类型：34
shell任务类型：35
sparksql任务类型：36 jdbcsql任务类型：21 dlc任务类型：32），可选
   */
  TaskTypeList: Array<number | bigint>
  /**
   * 状态列表（如成功 2，正在执行 1），可选
   */
  StateList: Array<number | bigint>
  /**
   * 任务名称
   */
  Keyword?: string
}

/**
 * GetOfflineInstanceList返回参数结构体
 */
export interface GetOfflineInstanceListResponse {
  /**
   * 总条数
   */
  Total?: number
  /**
   * 实例详情
   */
  List?: Array<OfflineInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCustomFunction请求参数结构体
 */
export interface DeleteCustomFunctionRequest {
  /**
   * 集群实例 ID
   */
  ClusterIdentifier?: string
  /**
   * 函数 ID
   */
  FunctionId?: string
  /**
   * 项目ID，必须填
   */
  ProjectId?: string
  /**
   * 函数名称
   */
  FunctionName?: string
  /**
   * 函数类型，HIVE，SPARK，DLC，CDW_POSTGRESQL
   */
  FunctionType?: string
  /**
   * 数据库名
   */
  DatabaseName?: string
  /**
   * 模式名
   */
  SchemaName?: string
  /**
   * 函数命令格式
   */
  CommandFormat?: string
}

/**
 * RobAndLockIntegrationTask返回参数结构体
 */
export interface RobAndLockIntegrationTaskResponse {
  /**
   * 抢锁状态
   */
  RobLockState?: RobLockState
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例日志简述信息
 */
export interface InstanceLogInfo {
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 尝试运行次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: string
  /**
   * 日志更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate?: string
  /**
   * 日志所在节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * 文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSize?: string
  /**
   * 文件名 含全路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginFileName?: string
  /**
   * 日志创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 实例日志类型, run: 运行; kill: 终止
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLogType?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 运行耗时
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
  /**
   * 实例状态 COMPLETED 完成 FAILED失败重试 EXPIRED失败 RUNNING运行中
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatus?: string
  /**
   * 实例代码文件，为空表示对应代码文件不存在，可能是因为执行机未升级/对应类型任务无代码。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeFileName?: string
  /**
   * 扩展属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtensionInfo?: Array<AttributeItemDTO>
  /**
   * 统一执行平台，下发执行Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
}

/**
 * GetFileInfo请求参数结构体
 */
export interface GetFileInfoRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 文件路径
项目区1470575647377821696项目，f1目录下： /datastudio/project/1470575647377821696/f1/sql1234.sql 个人区： /datastudio/personal/sqlTTT.sql
   */
  FilePath: string
}

/**
 * 表血缘详细信息
 */
export interface TableLineageBaseInfo {
  /**
   * 元数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType: string
  /**
   * 由中心节点到该节点的路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrefixPath: string
  /**
   * 空间id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 表id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表血缘参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: Array<LineageParamRecord>
  /**
   * 父节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet?: string
  /**
   * 子节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet?: string
  /**
   * 额外参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtParams?: Array<RecordField>
  /**
   * 血缘id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 元数据类型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreTypeName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表全称
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedName?: string
  /**
   * 血缘下游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount?: number
  /**
   * 血缘上游节点数
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount?: number
  /**
   * 血缘描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 血缘创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 血缘更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 修改血缘的任务id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<string>
}

/**
 * 离线运维实例列表
 */
export interface InstanceList {
  /**
   * 耗费时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
  /**
   * 数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 周期类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * 是否补录
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoFlag?: number
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastLog?: string
  /**
   * 调度计划
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc?: string
  /**
   * 开始启动时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 实例状态  EVENT_LISTENING|DEPENDENCE|BEFORE_ASPECT|ALLOCATED|LAUNCHED|KILL|SNAP_STATE_SAVING|ISSUED|RUNNING|AFTER_ASPECT|PENDING|KILLING|FINAL_STATE_SAVING|FAILED|KILL_FAILED| COMPLETED|EXPIRED|KILL_EXPIRED|DELETED
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 尝试运行次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit?: number
}

/**
 * 项目下的用户集合
 */
export interface ProjectUsersPage {
  /**
   * 用户集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows: Array<ProjectUserRole>
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize: number
  /**
   * 分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber: number
  /**
   * 总数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount: number
  /**
   * 总分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber: number
}

/**
 * 数据质量自定义规则时的sql表达式解析表对象
 */
export interface SqlExpressionTable {
  /**
   * sql表达式表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableExpression?: string
  /**
   * sql表达式字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnExpression?: Array<string>
}

/**
 * UpdateCodeTemplate返回参数结构体
 */
export interface UpdateCodeTemplateResponse {
  /**
   * 详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用排序字段
 */
export interface OrderFieldOptional {
  /**
   * 排序字段名称
   */
  Name?: string
  /**
   * 排序方向：ASC|DESC
   */
  Direction?: string
}

/**
 * 血缘实体
 */
export interface LineageResouce {
  /**
   * 实体原始唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceOriId?: string
  /**
   * 业务名称：库名.表名｜指标名称｜模型名称|字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceName?: string
  /**
   * 实体类型
TABLE|METRIC|MODEL|SERVICE|COLUMN
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceType?: string
  /**
   * 血缘全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedId?: string
  /**
   * 描述：表类型｜指标描述｜模型描述|字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 来源：WEDATA|THIRD
默认wedata
注意：此字段可能返回 null，表示取不到有效值。
   */
  Platform?: string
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
   * resource 额外扩展参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceProperties?: Array<LineageProperty>
}

/**
 * DryRunDIOfflineTask请求参数结构体
 */
export interface DryRunDIOfflineTaskRequest {
  /**
   * 任务Id
   */
  TaskId: string
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 资源组Id
   */
  ResourceGroup?: string
  /**
   * 默认 27
   */
  TaskTypeId?: number
}

/**
 * CreateOfflineTask请求参数结构体
 */
export interface CreateOfflineTaskRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 间隔，可选，默认1。非空。默认 1
   */
  CycleStep: number
  /**
   * 延时执行时间，单位分钟
   */
  DelayTime: number
  /**
   * 任务结束数据时间。非空。默认当前时间
   */
  EndTime: string
  /**
   * 备注
   */
  Notes: string
  /**
   * 当前日期
   */
  StartTime: string
  /**
   * 任务名称
   */
  TaskName: string
  /**
   * 跟之前调用调度接口保持一致27
   */
  TypeId: number
  /**
   * 时间指定，如月任务指定1，3号，则填入 1，3。非空。默认 "" 月任务：如具体1，3号则写 "1,3"，指定月末不可和具体号数一起输入，仅能为 "L"
   */
  TaskAction: string
  /**
   * 区分画布和表单
   */
  TaskMode: string
  /**
   * 导入编排空间配置
   */
  TaskImportInfo?: TaskImportInfo
}

/**
 * DescribeIntegrationStatisticsRecordsTrend返回参数结构体
 */
export interface DescribeIntegrationStatisticsRecordsTrendResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrendsData?: Array<IntegrationStatisticsTrendResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 调度任务日志错误提示信息
 */
export interface JobLogErrorTip {
  /**
   * 执行日志错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
  /**
   * 对应sql的行下标
注意：此字段可能返回 null，表示取不到有效值。
   */
  LineNum?: number
  /**
   * 对应sql的列下标
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnNum?: number
}

/**
 * 事件详情
 */
export interface EventOpsDto {
  /**
   * 事件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 事件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventType?: string
  /**
   * 事件分割类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventSubType?: string
  /**
   * 事件广播类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventBroadcastType?: string
  /**
   * 数据时间格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionFormat?: string
  /**
   * 存活时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeToLive?: number
  /**
   * 存活时间单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeUnit?: string
  /**
   * 创建时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTimestamp?: string
  /**
   * 所属者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 监听器
注意：此字段可能返回 null，表示取不到有效值。
   */
  Listeners?: Array<EventListenerOpsDto>
  /**
   * 事件案例
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventCases?: Array<EventCaseOpsDto>
}

/**
 * 文件夹分页信息
 */
export interface DescribeFolderWorkflowListData {
  /**
   * 工作流信息列表
   */
  Items: Array<Workflow>
  /**
   * 总条数
   */
  TotalCount: number
  /**
   * 页号
   */
  PageNumber: number
  /**
   * 页大小
   */
  PageSize: number
}

/**
 * 告警接收组
 */
export interface AlarmReceiverGroup {
  /**
   * 告警接收人类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientType?: number
  /**
   * 告警接收人ID，多个用逗号隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientId?: string
  /**
   * 告警接收人名称，多个用逗号隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientName?: string
  /**
   * 告警方式，多个用逗号隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmWay?: string
  /**
   * 免打扰时间段
注意：此字段可能返回 null，表示取不到有效值。
   */
  QuietPeriods?: Array<QuietPeriod>
  /**
   * 告警渠道规则
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMessageRule?: string
}

/**
 * 运维大屏任务展示
 */
export interface ScreenTaskInfo {
  /**
   * 统计标示 0：全部、1：当前天、2：昨天
   */
  CountTag?: number
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalNum?: number
  /**
   * 运行中
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningNum?: number
  /**
   * 停止中
注意：此字段可能返回 null，表示取不到有效值。
   */
  StoppingNum?: number
  /**
   * 已停止
注意：此字段可能返回 null，表示取不到有效值。
   */
  StoppedNum?: number
  /**
   * 暂停
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrozenNum?: number
  /**
   * 无效任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  InvalidNum?: number
  /**
   * 年任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  YearNum?: number
  /**
   * 月任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonthNum?: number
  /**
   * 周任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  WeekNum?: number
  /**
   * 天任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  DayNum?: number
  /**
   * 小时任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  HourNum?: number
  /**
   * 分钟任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinuteNum?: number
  /**
   * 工作流总数
   */
  WorkflowNum?: number
}

/**
 * 规则表变量替换
 */
export interface TableConfig {
  /**
   * 数据库Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表Key
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableKey?: string
  /**
   * 字段变量
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldConfig?: Array<FieldConfig>
}

/**
 * 通用过滤器
 */
export interface FilterOptional {
  /**
   * 过滤字段名称
   */
  Name?: string
  /**
   * 过滤值列表
   */
  Values?: Array<string>
}

/**
 * 任务实例状态统计
 */
export interface TaskInstanceCountDto {
  /**
   * 成功的实例数
   */
  Success: number
  /**
   * 执行中实例数
   */
  Running: number
  /**
   * 等待中的实例数
   */
  Waiting: number
  /**
   * 等待上游实例数
   */
  Depend: number
  /**
   * 失败实例数
   */
  Failed: number
  /**
   * 永久终止实例数
   */
  Stopped: number
}

/**
 * DescribePendingSubmitTaskList返回参数结构体
 */
export interface DescribePendingSubmitTaskListResponse {
  /**
   * 待提交任务信息
   */
  Data?: Array<DescribePendingSubmitTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DownloadLogByLine返回参数结构体
 */
export interface DownloadLogByLineResponse {
  /**
   * 日志信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceLogByLine
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchForceSuccessIntegrationTaskInstances返回参数结构体
 */
export interface BatchForceSuccessIntegrationTaskInstancesResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例生命周期详情
 */
export interface InstanceLifeCycleOpsDto {
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * <p>实例生命次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeRound?: number
  /**
   * <p>运行类型 重跑/补录/周期/非周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunType?: string
  /**
   * <p>重跑次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: number
  /**
   * <p>实例生命周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLifeDetailDtoList?: Array<InstanceLifeDetailDto>
  /**
   * <p>Runner运行状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunnerState?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc?: string
  /**
   * <p>错误告警级别</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeLevel?: string
  /**
   * <p>实例日志简略信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLogListOpsDto?: InstanceLogInfo
  /**
   * <p>实例状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: string
  /**
   * <p>调度运行方式, 0: 周期调度, 1: 空跑调度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleRunType?: number
  /**
   * <p>统一执行平台，下发执行Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
  /**
   * <p>实例运行类型: 0: 普通运行, 1: 空跑运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceRunType?: number
  /**
   * <p>实例当前总生命周期数</p>
   */
  TotalLifeRound?: number
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskTypeOpsDto
  /**
   * <p>资源组id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup?: string
  /**
   * <p>Serverless 资源规格（CU）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerlessResourceSpec?: string
  /**
   * <p>Serverless 镜像 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerlessImageId?: string
  /**
   * <p>Serverless 镜像名称，按镜像 ID 查询执行平台最新值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerlessImageName?: string
}

/**
 * 告警接收人详情
 */
export interface AlarmReceiverInfo {
  /**
   * 告警ID
   */
  AlarmId: string
  /**
   * 告警接收人ID
   */
  AlarmReceiver: string
  /**
   * 邮件，0：未设置，1：成功，2：失败
   */
  Email: number
  /**
   * 短信，0：未设置，1：成功，2：失败
   */
  Sms: number
  /**
   * 微信，0：未设置，1：成功，2：失败
   */
  Wechat: number
  /**
   * 电话，0：未设置，1：成功，2：失败
   */
  Voice: number
  /**
   * 企业微信，0：未设置，1：成功，2：失败
   */
  Wecom: number
  /**
   * http，0：未设置，1：成功，2：失败
   */
  Http: number
  /**
   * 企业微信群，0：未设置，1：成功，2：失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  WecomGroup?: number
  /**
   * 飞书群，0：未设置，1：成功，2：失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  LarkGroup?: number
  /**
   * 发送结果 大json格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMessageSendResult?: string
}

/**
 * Spark SQL配置参数
 */
export interface GeneralTaskParam {
  /**
   * 通用任务参数类型,例：SPARK_SQL
   */
  Type: string
  /**
   * 通用任务参数内容,直接作用于任务的参数。不同参数用;
分割
   */
  Value: string
}

/**
 * CandidateDsDTo
 */
export interface CandidateDsDTo {
  /**
   * 取值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 取值描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueDesc?: string
}

/**
 * DescribeTableBasicInfo返回参数结构体
 */
export interface DescribeTableBasicInfoResponse {
  /**
   * 表元数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableBasicInfoList?: Array<TableBasicInfo>
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskInstancesStatus返回参数结构体
 */
export interface DescribeTaskInstancesStatusResponse {
  /**
   * 实例列表
   */
  Data?: Array<DescribeTaskInstancesStatusDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流调度信息
 */
export interface WorkflowScheduleDtoDs {
  /**
   * <p>项目ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creater?: string
  /**
   * <p>修改时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>延迟时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime?: number
  /**
   * <p>启动时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartupTime?: number
  /**
   * <p>任务依赖</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfDepend?: string
  /**
   * <p>开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>指定运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * <p>调度周期时间单位</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>调度周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * <p>Cron表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression?: string
  /**
   * <p>执行时间左闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime?: string
  /**
   * <p>执行时间右闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime?: string
  /**
   * <p>实例初始化策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceInitStrategy?: string
  /**
   * <p>工作流依赖</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyWorkflow?: string
  /**
   * <p>调度计划</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc?: string
  /**
   * <p>工作流首次提交时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstSubmitTime?: string
  /**
   * <p>工作流最近提交时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestSubmitTime?: string
  /**
   * <p>日历调度是否开启</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalendarOpen?: string
  /**
   * <p>日历调度名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalendarName?: string
  /**
   * <p>日历调度id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalendarId?: string
  /**
   * <p>时区配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
  /**
   * <p>分钟任务相位偏移</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinuteOffset?: number
}

/**
 * dlc建表属性
 */
export interface Property {
  /**
   * key值
   */
  Key: string
  /**
   * value值
   */
  Value: string
}

/**
 * ModifyRuleTemplate请求参数结构体
 */
export interface ModifyRuleTemplateRequest {
  /**
   * 模板ID
   */
  TemplateId?: number
  /**
   * 模版类型：1-系统模版，2-用户自定义模版
   */
  Type?: number
  /**
   * 模板名称
   */
  Name?: string
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
   */
  QualityDim?: number
  /**
   * 源数据对象类型：1-常量，2-离线表级，3-离线字段级别
   */
  SourceObjectType?: number
  /**
   * 描述
   */
  Description?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
   */
  SourceEngineTypes?: Array<number | bigint>
  /**
   * 是否关联其它库表
   */
  MultiSourceFlag?: boolean
  /**
   * SQL 表达式
   */
  SqlExpression?: string
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 是否添加where参数
   */
  WhereFlag?: boolean
}

/**
 * DescribeTableDdl返回参数结构体
 */
export interface DescribeTableDdlResponse {
  /**
   * 表的DDL
   */
  Ddl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRuleExecStat返回参数结构体
 */
export interface DescribeRuleExecStatResponse {
  /**
   * 结果
   */
  Data?: RuleExecStat
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 周期单位统计
 */
export interface TaskByCycle {
  /**
   * num
注意：此字段可能返回 null，表示取不到有效值。
   */
  Number?: number
  /**
   * 周期单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
}

/**
 * DagInstances返回参数结构体
 */
export interface DagInstancesResponse {
  /**
   * 结果
   */
  Data?: CollectionInstanceOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 维度评分
 */
export interface DimensionScore {
  /**
   * 维度评分列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionScoreList: Array<DimensionScoreInfo>
}

/**
 * GetInstanceLog返回参数结构体
 */
export interface GetInstanceLogResponse {
  /**
   * 调度实例详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceLogVO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCodeTemplate请求参数结构体
 */
export interface CreateCodeTemplateRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 模版名
   */
  CodeTemplateName: string
  /**
   * 30Python，32DLC，50 DLC-PySpark
   */
  TaskType: number
  /**
   * 模版描述
   */
  CodeTemplateDesc?: string
  /**
   * 文件夹ID
   */
  FolderId?: string
  /**
   * Base64转化的脚本内容
   */
  Content?: string
  /**
   * 代码模板类型
   */
  ProductName?: string
}

/**
 * DescribeTableLineageInfo请求参数结构体
 */
export interface DescribeTableLineageInfoRequest {
  /**
   * 查询方向，INPUT,OUTPUT,BOTH枚举值
   */
  Direction: string
  /**
   * 表信息
   */
  Data: TableLineageInfo
  /**
   * 单次查询入度,默认 1
   */
  InputDepth?: number
  /**
   * 单次查询出度,默认 1
   */
  OutputDepth?: number
  /**
   * 额外参数（传递调用方信息）
   */
  ExtParams?: Array<LineageParamRecord>
  /**
   * 是否过滤临时表,默认true
   */
  IgnoreTemp?: boolean
  /**
   * 是否递归查询二级节点数目，默认为true
   */
  RecursiveSecond?: boolean
}

/**
 * CreateTaskFolder请求参数结构体
 */
export interface CreateTaskFolderRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 文件夹名称
   */
  FolderName: string
  /**
   * 工作流ID
   */
  WorkflowId: string
  /**
   * 父文件夹ID
   */
  ParentFolderId?: string
  /**
   * 目录分类，该值必传，枚举值如下：
ETL：数据集成
EMR：EMR
TBDS：TBDS
DLC：DLC
TDSQL：TDSQL
TCHOUSE：TCHOUSE
GENERAL：通用
TI_ONE：TI-ONE机器学习
ACROSS_WORKFLOWS：跨工作流
   */
  TaskNodeType?: string
}

/**
 * 引擎任务信息
 */
export interface EngineTaskInfo {
  /**
   * 引擎提交时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineSubmitTime?: string
  /**
   * 引擎执行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeTime?: string
  /**
   * 引擎执行总时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeTimeCost?: number
  /**
   * cu消耗
注意：此字段可能返回 null，表示取不到有效值。
   */
  CuConsume?: number
  /**
   * 该值表示任务预设资源，sql任务不需要预设资源，该值为-1
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceUsage?: number
  /**
   * 引擎名。在wedata侧若获取不到引擎名，则是wedata侧生成dlc标识，与dlc侧的引擎名存在不一致的情况

注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineName?: string
  /**
   * 引擎执行状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineExeStatus?: string
  /**
   * 任务种类
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskKind?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: string
  /**
   * 任务SQL语句
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskContent?: string
  /**
   * 数据扫描总 bytes
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputBytesSum?: number
  /**
   * shuffle read 总 bytes
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShuffleReadBytesSum?: number
  /**
   * shuffle read 总行数
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShuffleReadRecordsSum?: number
  /**
   * 输出总行数
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputRecordsSum?: number
  /**
   * 输出总 bytes
注意：此字段可能返回 null，表示取不到有效值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputBytesSum?: number
  /**
   * 输出文件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputFilesNum?: number
  /**
   * 输出小文件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputSmallFilesNum?: number
  /**
   * 执行等待时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitTime?: number
  /**
   * 查询结果时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryResultTime?: number
  /**
   * 入参
注意：此字段可能返回 null，表示取不到有效值。
   */
  CmdArgs?: string
  /**
   * 使用虚拟核心秒数
注意：此字段可能返回 null，表示取不到有效值。
   */
  VCoreSeconds?: number
  /**
   * 使用的内存秒数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemorySeconds?: number
  /**
   * EMR用户名
注意：此字段可能返回 null，表示取不到有效值。
   */
  EmrUserName?: string
  /**
   * 任务的查询ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryId?: string
  /**
   * 应用程序ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApplicationId?: string
}

/**
 * 任务信息简易版
 */
export interface TaskSimpleVo {
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流名
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 负责人名
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 主账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnId?: string
  /**
   * 子账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 租户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
}

/**
 * RemoveSchema请求参数结构体
 */
export interface RemoveSchemaRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称
   */
  DatabaseName: string
  /**
   * schema名称
   */
  SchemaName: string
}

/**
 * 集成节点详情
 */
export interface IntegrationNodeDetail {
  /**
   * 集成节点名称
   */
  Name?: string
  /**
   * 集成节点类型
   */
  NodeType?: string
  /**
   * 节点数据源类型
   */
  DataSourceType?: string
  /**
   * 节点描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 数据源id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 节点配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: Array<RecordField>
  /**
   * 节点扩展配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtConfig?: Array<RecordField>
  /**
   * 节点schema
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: Array<IntegrationNodeSchema>
  /**
   * 节点映射
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeMapping?: IntegrationNodeMapping
  /**
   * owner uin
   */
  OwnerUin?: string
}

/**
 * 资产标签
 */
export interface LabelTag {
  /**
   * 标签id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagId?: number
  /**
   * 标签名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagName?: string
  /**
   * 标签描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagDesc?: string
  /**
   * 标签值Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValueId?: number
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue?: string
  /**
   * 标签是否已删除
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagIsDeleted?: boolean
  /**
   * 标签值是否已删除
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValueIsDeleted?: boolean
}

/**
 * DescribeEvent返回参数结构体
 */
export interface DescribeEventResponse {
  /**
   * 事件
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: EventOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOpsMakePlanInstances请求参数结构体
 */
export interface DescribeOpsMakePlanInstancesRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 补录计划ID
   */
  PlanId: string
  /**
   * 补录任务ID
   */
  TaskId: string
  /**
   * 分页页码，默认值1
   */
  PageNumber?: number
  /**
   * 分页大小，默认值10
   */
  PageSize?: number
  /**
   * 实例状态列表
   */
  StateList?: Array<number | bigint>
}

/**
 * 值班人员
 */
export interface DutyPerson {
  /**
   * 值班人子账号id
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId: string
  /**
   * 值班人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName: string
  /**
   * 值班人员主账号用户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserId?: string
  /**
   * 值班人tenantId
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: number
  /**
   * 2023-11-02 08:00:00
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddTime?: string
  /**
   * 扩展字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
}

/**
 * 告警免打扰时间区间
 */
export interface AlarmQuietInterval {
  /**
   * ISO标准，1表示周一，7表示周日。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DaysOfWeek?: Array<number | bigint>
  /**
   * 开始时间，精度时分秒，格式 HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间，精度时分秒，格式 HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
}

/**
 * GenHiveTableDDLSql请求参数结构体
 */
export interface GenHiveTableDDLSqlRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 目标数据库
   */
  SinkDatabase: string
  /**
   * 节点id
   */
  Id?: string
  /**
   * 元数据类型(MYSQL、ORACLE)
   */
  MsType?: string
  /**
   * 数据源id
   */
  DatasourceId?: string
  /**
   * 来源库名
   */
  SourceDatabase?: string
  /**
   * 来源表名
   */
  TableName?: string
  /**
   * 目标表元数据类型(HIVE、GBASE)
   */
  SinkType?: string
  /**
   * 源端schema名称
   */
  SchemaName?: string
  /**
   * 上游节点的字段信息
   */
  SourceFieldInfoList?: Array<SourceFieldInfo>
  /**
   * 分区字段
   */
  Partitions?: Array<Partition>
  /**
   * 建表属性
   */
  Properties?: Array<Property>
  /**
   * 建表模式，0:向导模式，1:ddl
   */
  TableMode?: number
  /**
   * DLC表版本，v1/v2
   */
  TableVersion?: string
  /**
   * 是否upsert写入
   */
  UpsertFlag?: boolean
  /**
   * 表描述信息
   */
  TableComment?: string
  /**
   * 增加的文件数量阈值, 超过值将触发小文件合并
   */
  AddDataFiles?: number
  /**
   * 增加的Equality delete数量阈值, 超过值将触发小文件合并
   */
  AddEqualityDeletes?: number
  /**
   * 增加的Position delete数量阈值, 超过值将触发小文件合并
   */
  AddPositionDeletes?: number
  /**
   * 增加的delete file数量阈值
   */
  AddDeleteFiles?: number
  /**
   * 下游节点数据源ID
   */
  TargetDatasourceId?: string
  /**
   * dlc upsert主键
   */
  UpsertKeys?: Array<string>
  /**
   * dlc表治理信息
   */
  TableBaseInfo?: TableBaseInfo
  /**
   * 目标端schema名称
   */
  SinkSchemaName?: string
  /**
   * 获取源信息的环境
   */
  Env?: string
  /**
   * doris写入模式配置
   */
  WriteMode?: string
  /**
   * 任务类型 201（实时）， 202（离线）
   */
  TaskType?: number
  /**
   * 目标端table名称
   */
  SinkTableName?: string
}

/**
 * BatchCreateIntegrationTaskAlarms请求参数结构体
 */
export interface BatchCreateIntegrationTaskAlarmsRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 告警配置信息
   */
  TaskAlarmInfo: TaskAlarmInfo
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 质量评分
 */
export interface QualityScore {
  /**
   * 综合分数
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompositeScore: number
  /**
   * 评分分布
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScoringDistribution: Array<TableScoreStatisticsInfo>
  /**
   * 总表数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalTableNumber: number
}

/**
 * LockIntegrationTask返回参数结构体
 */
export interface LockIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集成标签
 */
export interface IntegrationTag {
  /**
   * key值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * GetJobStatus返回参数结构体
 */
export interface GetJobStatusResponse {
  /**
   * 异步任务id
   */
  JobId?: string
  /**
   * 是否已完成
   */
  Completed?: boolean
  /**
   * 任务状态,Success:成功,Fail:失败,Cancel:取消,Running:运行中
   */
  Status?: string
  /**
   * 创建时间时间戳,单位毫秒
   */
  CreateTime?: string
  /**
   * 错误信息
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询实例条件(新)
 */
export interface SearchConditionNew {
  /**
   * 查询框架，必选
   */
  Instance: SearchConditionInstanceNew
  /**
   * 查询关键字（任务Id精确匹配，任务名称模糊匹配），可选
   */
  Keyword?: string
  /**
   * 排序顺序（asc，desc）
   */
  Sort?: string
  /**
   * 排序列（costTime 运行耗时，startTime 开始时间，state 实例状态，curRunDate 数据时间）
   */
  SortCol?: string
}

/**
 * RenewWorkflowSchedulerInfoDs返回参数结构体
 */
export interface RenewWorkflowSchedulerInfoDsResponse {
  /**
   * <p>数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchResultDs
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchStopOpsTasks请求参数结构体
 */
export interface BatchStopOpsTasksRequest {
  /**
   * 批量停止任务的TaskId
   */
  TaskIdList: Array<string>
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 是否终止已生成的实例
   */
  KillInstance?: boolean
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
}

/**
 * DescribeFunctionTypes返回参数结构体
 */
export interface DescribeFunctionTypesResponse {
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Types?: Array<FunctionTypeOrKind>
  /**
   * 错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资产维度关联数据表字段结构定义
 */
export interface AssetDimTableColumn {
  /**
   * 表字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName?: string
  /**
   * 表字段中文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnNameCn?: string
  /**
   * 表字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnType?: string
  /**
   * 表字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnDescription?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表GUID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableGuid?: string
  /**
   * 表归属的数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表归属的Schema名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
}

/**
 * ModifyRuleTemplate返回参数结构体
 */
export interface ModifyRuleTemplateResponse {
  /**
   * 修改成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchRerunIntegrationTaskInstances返回参数结构体
 */
export interface BatchRerunIntegrationTaskInstancesResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 实际传的为taskId
   */
  TaskNames?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 待提交任务信息
 */
export interface DescribePendingSubmitTaskInfo {
  /**
   * <p>任务编号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>修改类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyType?: string
  /**
   * <p>任务状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStatus?: string
  /**
   * <p>提交预检查（Y/N）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmitPreCheck?: string
  /**
   * <p>提交预检查提交可能会失败的原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmitPreCheckDetailList?: Array<TaskSubmitPreCheckDetailInfo>
  /**
   * <p>资源组编号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * <p>任务类型id，取值范围：</p><ul><li>26 离线集成任务</li><li>30 Python任务</li><li>31 PySpark任务</li><li>34 HiveSQL任务</li><li>35 Shell任务</li><li>36 SparkSQL任务</li><li>21 JdbcSQL任务</li><li>23 TDSQL-PostgreSQL任务</li><li>32 DLCSQL任务</li><li>33 Impala任务</li><li>41 Kettle任务</li><li>42 Tchouse-X任务</li><li>43 TCHouse-X SQL任务</li><li>46 DLCSpark任务</li><li>50 DLC-PySpark任务</li><li>47 TiOne任务</li><li>48 Trino任务</li><li>39 Spark任务</li><li>92 MapReduce任务</li><li>38 Shell表单模式任务</li><li>130 BranchNode任务</li><li>131 MergeNode任务</li><li>132 Notebook任务</li><li>133 SSH任务</li><li>134 StarRocks任务</li><li>137 For-each任务</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * BatchUpdateIntegrationTasks返回参数结构体
 */
export interface BatchUpdateIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TaskLog返回参数结构体
 */
export interface TaskLogResponse {
  /**
   * 任务详细日志
   */
  LogContentList?: Array<LogContent>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表的单行记录中的字段名和值
 */
export interface TableRecordField {
  /**
   * 字段名称
   */
  Name: string
  /**
   * 字段值
   */
  Value: string
}

/**
 * 数据集成 - 告警免打扰时间
 */
export interface QuietPeriod {
  /**
   * 代表一周里的哪些天，1代表周一，7代表周日，以此类推
注意：此字段可能返回 null，表示取不到有效值。
   */
  DaysOfWeek?: Array<number | bigint>
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
}

/**
 * DescribeInstancesByExecutors返回参数结构体
 */
export interface DescribeInstancesByExecutorsResponse {
  /**
   * <p>实例状态统计结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ExecutorTaskInstanceCount>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 子任务记录
 */
export interface AdhocDetail {
  /**
   * 子任务记录Id
   */
  Id?: number
  /**
   * 脚本内容
   */
  ScriptContent?: string
  /**
   * 任务启动时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 任务结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 当前任务状态
   */
  Status?: string
  /**
   * 提交任务id
   */
  RecordId?: number
}

/**
 * DescribeInstanceLastLog请求参数结构体
 */
export interface DescribeInstanceLastLogRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 数据时间
   */
  CurRunDate: string
}

/**
 * DescribeEvent请求参数结构体
 */
export interface DescribeEventRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 事件名称
   */
  EventName: string
}

/**
 * 任务执行脚本
 */
export interface TaskScriptContent {
  /**
   * 脚本内容 base64编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContent: string
}

/**
 * 表质量分分页结果
 */
export interface TableQualityDetailPage {
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount: number
  /**
   * 表质量列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items: Array<TableQualityDetail>
}

/**
 * BatchCreateTaskVersionAsync请求参数结构体
 */
export interface BatchCreateTaskVersionAsyncRequest {
  /**
   * <p>任务信息</p>
   */
  Tasks: Array<BatchCreateTaskVersionDTO>
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>是否自动运行</p>
   */
  AutoRun?: boolean
  /**
   * <p>告警方式:email-邮件;sms-短信;wecom-企业微信</p>
   */
  AlarmWays?: string
  /**
   * <p>告警对象:1-项目管理员，2-任务责任人</p>
   */
  AlarmRecipientTypes?: string
  /**
   * <p>是否需要校验父任务已经提交到调度</p>
   */
  NeedCheckParentSubmitted?: boolean
  /**
   * <p>是否需要补录中间实例</p>
   */
  EnableMakeUp?: boolean
  /**
   * <p>指定审批人列表</p>
   */
  AssignApprovalList?: Array<string>
  /**
   * <p>任务缺失实例处理策略</p><p>MAKEUP:补录缺失的实例;FORCE_SUCCESS:将缺失的实例置成功;SKIP:不处理，忽略缺失的实例</p>
   */
  PerTaskMissingInstanceStrategy?: Array<TaskMissingInstanceStrategy>
}

/**
 * 任务类型基本信息
 */
export interface TaskTypeOpsDto {
  /**
   * 任务类型描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeDesc?: string
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeId?: number
  /**
   * 任务类型归类
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeSort?: string
}

/**
 * BatchModifyOpsOwners返回参数结构体
 */
export interface BatchModifyOpsOwnersResponse {
  /**
   * 返回批量操作成功个数、失败个数、操作总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchOperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取任务脚本内容返回体
 */
export interface GetPaginationTaskScriptResponseInfo {
  /**
   * <p>项目编号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>任务编号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>页内尺寸</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * <p>页码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNum?: number
  /**
   * <p>总页数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageTotal?: number
  /**
   * <p>分页内容</p><p>分页拉取全部代码内容后，先拼接，再Base64解码获取完整脚本内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Base64ScriptContent?: string
}

/**
 * 补录计划告警规则
 */
export interface MakePlanAlarmRule {
  /**
   * 告警的级别
1 -- 普通
2 -- 重要
3 -- 紧急
   */
  AlarmLevel?: number
  /**
   * 告警的类型，补录计划支持：
start：启动告警
failure：失败告警
success：成功告警
overtime：超过配置时间告警

   */
  AlarmTypes?: Array<string>
  /**
   * 告警超时时间
   */
  ExtInfo?: string
  /**
   * 告警接受人 升级人配置信息
   */
  AlarmGroup?: Array<AlarmGroup>
}

/**
 * DescribeDsTaskVersionList请求参数结构体
 */
export interface DescribeDsTaskVersionListRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 是否仅返回当前编辑版本
   */
  IsOnlyCurrentEditingVersion?: boolean
  /**
   * 是否仅只返回生产使用版本
   */
  IsOnlyProductVersion?: boolean
}

/**
 * CreateTaskAlarmRegular返回参数结构体
 */
export interface CreateTaskAlarmRegularResponse {
  /**
   * 告警ID
   */
  AlarmId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据集成大屏趋势图统计结果
 */
export interface IntegrationStatisticsTrendResult {
  /**
   * 统计属性名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatisticName?: Array<string>
  /**
   * 统计值
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatisticValue?: Array<number | bigint>
  /**
   * 统计项目
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatisticType?: string
}

/**
 * DeleteRuleTemplate请求参数结构体
 */
export interface DeleteRuleTemplateRequest {
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 模板Id列表
   */
  Ids?: Array<number | bigint>
}

/**
 * DescribeOpsMakePlanTasks请求参数结构体
 */
export interface DescribeOpsMakePlanTasksRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 补录计划ID
   */
  PlanId: string
  /**
   * 实例状态过滤条件
   */
  StateList?: Array<number | bigint>
  /**
   * 分页页码，默认值1
   */
  PageNumber?: number
  /**
   * 分页大小，默认值10
   */
  PageSize?: number
}

/**
 * 任务实例基本信息
 */
export interface TaskVersionInstance {
  /**
   * 实例版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceVersion?: number
  /**
   * 实例描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionDesc?: string
  /**
   * 0, "新增"，1, "修改"
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeType?: number
  /**
   * 版本提交人UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmitterUin?: string
  /**
   * 提交日期
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceDate?: string
  /**
   * 0, "未启用"，1, "启用(生产态)"
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceStatus?: number
}

/**
 * 元数据表详细信息
 */
export interface TableInfo {
  /**
   * 表Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表类型，view/table
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * 表databaseName
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginDatabaseName?: string
  /**
   * 表schemaName
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginSchemaName?: string
}

/**
 * 集成任务
 */
export interface IntegrationTaskInfo {
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>同步类型1.解决方案(整库迁移),2.单表同步</p>
   */
  SyncType?: number
  /**
   * <p>201.实时,202.离线</p>
   */
  TaskType?: number
  /**
   * <p>任务所属工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务调度id(oceanus or us等作业id)，非填项</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTaskId?: string
  /**
   * <p>inlong任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskGroupId?: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>创建人uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>操作人uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
  /**
   * <p>owner uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * <p>应用id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>0:新建(任务开发态默认状态)|1:未开始|2:操作中|3:运行中|4:暂停|5:任务停止中|6:停止|7:执行失败|20:异常|21:未知|</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>节点列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Nodes?: Array<IntegrationNodeInfo>
  /**
   * <p>执行资源id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorId?: string
  /**
   * <p>任务配置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: Array<RecordField>
  /**
   * <p>任务扩展配置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtConfig?: Array<RecordField>
  /**
   * <p>任务执行context信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecuteContext?: Array<RecordField>
  /**
   * <p>节点映射</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mappings?: Array<IntegrationNodeMapping>
  /**
   * <p>任务配置模式，0:画布 1:表单 3:脚本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskMode?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Incharge?: string
  /**
   * <p>离线新增参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OfflineTaskAddEntity?: OfflineTaskAddParam
  /**
   * <p>group name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * <p>inlong manager url</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InLongManagerUrl?: string
  /**
   * <p>stream id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InLongStreamId?: string
  /**
   * <p>version</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InLongManagerVersion?: string
  /**
   * <p>inlong dataproxy url</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyUrl?: Array<string>
  /**
   * <p>任务版本是否已提交运维</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Submit?: boolean
  /**
   * <p>数据源类型：MYSQL|POSTGRE|ORACLE|SQLSERVER|FTP|HIVE|HDFS|ICEBERG|KAFKA|HBASE|SPARK|VIRTUAL|TBASE|DB2|DM|GAUSSDB|GBASE|IMPALA|ES|S3_DATAINSIGHT|GREENPLUM|PHOENIX|SAP_HANA|SFTP|OCEANBASE|CLICKHOUSE|KUDU|VERTICA|REDIS|COS|DLC|DLCV1|DORIS|CKAFKA|DTS_KAFKA|S3|CDW|LOCAL|TDSQLC|TDSQL|TDSQL_MYSQL|MONGODB|INFORMIX|SYBASE|REST_API|SuperSQL|PRESTO|DR_SUM|TiDB|StarRocks|Trino|Kyuubi|GDB|TCHOUSE_X|TCHOUSE_P|TDSQL_POSTGRE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputDatasourceType?: string
  /**
   * <p>数据源类型：MYSQL|POSTGRE|ORACLE|SQLSERVER|FTP|HIVE|HDFS|ICEBERG|KAFKA|HBASE|SPARK|VIRTUAL|TBASE|DB2|DM|GAUSSDB|GBASE|IMPALA|ES|S3_DATAINSIGHT|GREENPLUM|PHOENIX|SAP_HANA|SFTP|OCEANBASE|CLICKHOUSE|KUDU|VERTICA|REDIS|COS|DLC|DLCV1|DORIS|CKAFKA|DTS_KAFKA|S3|CDW|LOCAL|TDSQLC|TDSQL|TDSQL_MYSQL|MONGODB|INFORMIX|SYBASE|REST_API|SuperSQL|PRESTO|DR_SUM|TiDB|StarRocks|Trino|Kyuubi|GDB|TCHOUSE_X|TCHOUSE_P|TDSQL_POSTGRE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputDatasourceType?: string
  /**
   * <p>读取条数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumRecordsIn?: number
  /**
   * <p>写入条数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumRecordsOut?: number
  /**
   * <p>读取延迟</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReaderDelay?: number
  /**
   * <p>重启次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumRestarts?: number
  /**
   * <p>任务创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>任务更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>任务最后一次运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastRunTime?: string
  /**
   * <p>任务停止时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StopTime?: string
  /**
   * <p>作业是否已提交</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasVersion?: boolean
  /**
   * <p>任务是否被锁定</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Locked?: boolean
  /**
   * <p>任务锁定人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Locker?: string
  /**
   * <p>耗费资源量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningCu?: number
  /**
   * <p>该任务关联的告警规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAlarmRegularList?: Array<string>
  /**
   * <p>实时任务资源分层情况： 0：进行中,1：成功 ,2：失败</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SwitchResource?: number
  /**
   * <p>实时任务读取阶段：0：全部全量,1：部分全量,2：全部增量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReadPhase?: number
  /**
   * <p>实时任务版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceVersion?: number
  /**
   * <p>离线任务导入到编排空间的任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArrangeSpaceTaskId?: string
  /**
   * <p>离线任务状态区分1.未提交2.已提交3.已导出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OfflineTaskStatus?: number
  /**
   * <p>导入到编排空间配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskImportInfo?: TaskImportInfo
  /**
   * <p>业务延迟</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessLatency?: number
  /**
   * <p>当前同步位点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurrentSyncPosition?: number
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagList?: Array<IntegrationTag>
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>任务子状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskSubType?: number
  /**
   * <p>是否存在SavePoint, 0-存在, 1-不存在, null 为未知</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NotExistsCheckPoint?: number
  /**
   * <p>savepiontPath</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SavePointId?: string
  /**
   * <p>savepiontId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SavePointPath?: string
  /**
   * <p>最近一次操作信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastOperateInfo?: LastOperateInfo
}

/**
 * DescribeProject请求参数结构体
 */
export interface DescribeProjectRequest {
  /**
   * 项目id。一般使用项目Id来查询，与projectName必须存在一个。
   */
  ProjectId?: string
  /**
   * 是否展示关联集群信息
   */
  DescribeClusters?: boolean
  /**
   * 是否展示关联执行组的信息，仅部分信息。
   */
  DescribeExecutors?: boolean
  /**
   * 默认不展示项目管理员信息
   */
  DescribeAdminUsers?: boolean
  /**
   * 默认不统计项目人员数量
   */
  DescribeMemberCount?: boolean
  /**
   * 默认不查询创建者的信息
   */
  DescribeCreator?: boolean
  /**
   * 项目名只在租户内唯一，一般用来转化为项目ID。
   */
  ProjectName?: string
}

/**
 * GetTaskInstance返回参数结构体
 */
export interface GetTaskInstanceResponse {
  /**
   * 调度实例详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceDetailVO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateIntegrationTask返回参数结构体
 */
export interface CreateIntegrationTaskResponse {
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
 * DescribeIntegrationTasks返回参数结构体
 */
export interface DescribeIntegrationTasksResponse {
  /**
   * 任务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfoSet?: Array<IntegrationTaskInfo>
  /**
   * 任务总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProjectUsers返回参数结构体
 */
export interface DeleteProjectUsersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAlarmReceiver请求参数结构体
 */
export interface DescribeAlarmReceiverRequest {
  /**
   * 告警ID
   */
  AlarmId: string
  /**
   * 当前页
   */
  PageNumber: number
  /**
   * 每页记录数
   */
  PageSize: number
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 类型
   */
  TaskType?: number
  /**
   * 告警接收人ID(逗号分隔)
   */
  AlarmRecipient?: string
  /**
   * 告警接收人姓名(逗号分隔)
   */
  AlarmRecipientName?: string
  /**
   * 告警时间
   */
  AlarmTime?: string
  /**
   * 消息ID
   */
  MessageId?: string
  /**
   * 告警记录id
   */
  RecordId?: number
  /**
   * 监控对象类型(1:所有任务,2:指定任务,3:指定责任人,4:指定资源组)
   */
  MonitorType?: number
}

/**
 * 函数提交版本信息
 */
export interface FunctionVersion {
  /**
   * 版本号：V0 V1 V2
   */
  Tag?: string
  /**
   * 提交人 ID
   */
  UserId?: string
  /**
   * 变更类型：ADD、MODIFY
   */
  Type?: string
  /**
   * 备注
   */
  Comment?: string
  /**
   * 提交时间: UTC 秒数
   */
  Timestamp?: string
  /**
   * 提交人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * 版本内容：json string 格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
}

/**
 * 调度运行实例实体
 */
export interface InstanceVO {
  /**
   * **实例唯一标识**
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * 文件夹名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 负责人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeList?: Array<string>
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskTypeOpsDto
  /**
   * **任务周期类型**
支持过滤多个，条件间为 或 的过滤关系
* O: ONEOFF_CYCLE
* Y: YEAR_CYCLE
* M: MONTH_CYCLE
* W: WEEK_CYCLE
* D: DAY_CYCLE
* H: HOUR_CYCLE
* I: MINUTE_CYCLE
* C: CRONTAB_CYCLE
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCycleType?: string
  /**
   * 实例数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 每次运行失败，下发重试次数限制
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit?: number
  /**
   * **失败重试次数**
再次使用 手动重跑 或 补录实例等方式触发运行时，会被重置为 0 后重新计数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: number
  /**
   * 累计运行次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRunNum?: number
  /**
   * **实例类型**

- 0 表示补录类型
- 1 表示周期实例
- 2 表示非周期实例
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceType?: number
  /**
   * **实例状态**

- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: number
  /**
   * 运行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 运行完成时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 耗费时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
  /**
   * 计划调度时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerTime?: string
  /**
   * 实例最近更新时间, 时间格式为 yyyy-MM-dd HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdateTime?: string
  /**
   * 执行资源组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * 资源组名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * 简要的任务失败信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobErrorMsg?: string
}

/**
 * DescribeStatisticInstanceStatusTrendOps返回参数结构体
 */
export interface DescribeStatisticInstanceStatusTrendOpsResponse {
  /**
   * 实例状态统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<InstanceStatisticInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MQPackageVO
 */
export interface MQPackageVO {
  /**
   * ckafka消息队列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 实例Id/集群Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 实例名称/集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceName?: string
  /**
   * 局域网Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 子网Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 资源状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 资源状态描述：保存创建失败，运行异常和更新失败的原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusDescription?: string
  /**
   * DataProxy规格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxySpec?: string
  /**
   * DataProxy数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyNum?: number
  /**
   * DataProxy状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyStatus?: number
  /**
   * DataProxy状态描述：保存创建失败，运行异常和更新失败的原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyStatusDescription?: string
  /**
   * 计费类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingType?: string
  /**
   * 资源到期时间，时间戳毫秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: number
  /**
   * 资源生命周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeTime?: number
}

/**
 * DescribeSchedulerTaskCntByStatus返回参数结构体
 */
export interface DescribeSchedulerTaskCntByStatusResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ScreenTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务扩展信息
 */
export interface TaskExtInfo {
  /**
   * 键
   */
  Key?: string
  /**
   * 值
   */
  Value?: string
}

/**
 * ModifyWorkflowInfo请求参数结构体
 */
export interface ModifyWorkflowInfoRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 责任人
   */
  Owner?: string
  /**
   * 责任人id
   */
  OwnerId?: string
  /**
   * 备注
   */
  WorkflowDesc?: string
  /**
   * 工作流名称
   */
  WorkflowName?: string
  /**
   * 所属文件夹id
   */
  FolderId?: string
  /**
   * 工作流所属用户分组id  若有多个,分号隔开: a;b;c
   */
  UserGroupId?: string
  /**
   * 工作流所属用户分组名称  若有多个,分号隔开: a;b;c
   */
  UserGroupName?: string
  /**
   * 工作流参数列表
   */
  WorkflowParams?: Array<ParamInfo>
  /**
   * 用于配置优化参数（线程、内存、CPU核数等），仅作用于Spark SQL节点。多个参数用英文分号分隔。
   */
  GeneralTaskParams?: Array<GeneralTaskParam>
}

/**
 * 补录计划
 */
export interface MakePlanOpsDto {
  /**
   * <p>补录计划ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PlanId?: string
  /**
   * <p>补录计划名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MakeName?: string
  /**
   * <p>项目ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>补录是否检查父任务状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckParent?: boolean
  /**
   * <p>是否使用任务原有自依赖配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SameSelfDependType?: boolean
  /**
   * <p>并行度，在SameSelfDependType为false时生效</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParallelNum?: number
  /**
   * <p>补录实例生成周期是否修改</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SameCycle?: boolean
  /**
   * <p>调度周期转换方式-原始周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceTaskCycle?: string
  /**
   * <p>调度周期转换方式-目标周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTaskCycle?: string
  /**
   * <p>调度周期转换方式-目标周期类型指定时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTaskAction?: number
  /**
   * <p>补录实例自定义参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MapParamList?: Array<StrToStrMap>
  /**
   * <p>补录扩展属性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MakeExtList?: Array<StrToStrMap>
  /**
   * <p>创建人ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorId?: string
  /**
   * <p>创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>补录任务ID集合</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskIdList?: Array<string>
  /**
   * <p>补录计划日期范围</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MakeDatetimeList?: Array<CreateMakeDatetimeInfo>
  /**
   * <p>补录计划说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>补录指定的调度资源组（ID）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerResourceGroup?: string
  /**
   * <p>补录指定的调度资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerResourceGroupName?: string
  /**
   * <p>补录指定的集成资源组（ID）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntegrationResourceGroup?: string
  /**
   * <p>补录指定的集成资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntegrationResourceGroupName?: string
  /**
   * <p>补录计划任务数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCount?: number
  /**
   * <p>补录计划实例完成百分数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompletePercent?: number
  /**
   * <p>补录计划实例成功百分数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessPercent?: number
  /**
   * <p>补录检查父任务类型。取值范围：</p><li> NONE: 全部不检查 </li><li> ALL: 检查全部上游父任务 </li><li> MAKE_SCOPE: 只在（当前补录计划）选中任务中检查 </li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckParentType?: string
  /**
   * <p>是否和原任务保持相同工作流自依赖属性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SameSelfWorkflowDependType?: boolean
  /**
   * <p>工作流自依赖类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfWorkflowDependency?: string
  /**
   * <p>补录时间顺序<br>NORMAL： 正常<br>ORDER ： 按照实例时间顺序执行<br>REVERSE： 实例数据时间逆序</p>
   */
  MakeDataTimeOrder?: string
  /**
   * <p>补录时间范围的时区</p>
   */
  ScheduleTimeZone?: string
  /**
   * <p>执行应用参数</p>
   */
  AppParam?: string
  /**
   * <p>补录计划时间范围的类型：<br>DATA_TIME：实例数据时间；SCHEDULE_TIME 计划调度时间</p>
   */
  TimeType?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>失败百分比</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailurePercent?: number
  /**
   * <p>补录计划的告警规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRule?: MakePlanAlarmRule
  /**
   * <p>运行类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunType?: number
  /**
   * <p>定时运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunDateTime?: string
  /**
   * <p>定时补录计划 或者 指定时间段补录 执行时间点的时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunScheduleTimeZone?: string
  /**
   * <p>指定时间段补录开始时间</p><p>参数格式：00:00 - 23:59</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunScheduleRangeStartTime?: string
  /**
   * <p>指定时间段补录结束时间</p><p>参数格式：00:00 - 23:59</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunScheduleRangeEndTime?: string
  /**
   * <p>指定时间段补录生效日，星期一到星期日，1-7</p><p>枚举值：</p><ul><li>星期一： 1</li><li>星期二： 2</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunScheduleRangeWeekDays?: Array<number | bigint>
  /**
   * <p>资源权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 可见</li><li>CAN_MANAGE： 可管理</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * DescribeBatchOperateTask返回参数结构体
 */
export interface DescribeBatchOperateTaskResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeBatchOperateTaskPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartIntegrationTask返回参数结构体
 */
export interface StartIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提交工作流实体
 */
export interface SubmitWorkflow {
  /**
   * 被提交的任务id集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskIds: Array<string>
  /**
   * 执行结果
   */
  Result: boolean
  /**
   * 执行情况备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc: string
  /**
   * 执行情况id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorId: string
}

/**
 * 表血缘节点
 */
export interface TableLineage {
  /**
   * <p>数据源id</p>
   */
  DatasourceId: string
  /**
   * <p>库名称</p>
   */
  DatabaseName: string
  /**
   * <p>表名称</p>
   */
  TableName: string
  /**
   * <p>catalog值,仅使用DLC且开启TcLake的支持,其他类型传空即可</p>
   */
  CatalogName?: string
  /**
   * <p>schema名称</p>
   */
  SchemaName?: string
  /**
   * <p>扩展参数</p>
   */
  ExtParams?: Array<ExtParam>
  /**
   * <p>table类型 TABLE｜VIEW</p>
   */
  TableType?: string
}

/**
 * BatchResumeIntegrationTasks请求参数结构体
 */
export interface BatchResumeIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 任务类型, 201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeTableMetasWithoutColumn返回参数结构体
 */
export interface DescribeTableMetasWithoutColumnResponse {
  /**
   * <p>表元数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableMetas?: Array<TableMetaNoColumn>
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
 * DeleteTaskAlarmRegular返回参数结构体
 */
export interface DeleteTaskAlarmRegularResponse {
  /**
   * 删除结果(true表示删除成功，false表示删除失败)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkflowById请求参数结构体
 */
export interface DeleteWorkflowByIdRequest {
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 删除后下游任务的处理方式，true:下游任务均正常运行 false:下游任务均运行失败
   */
  DeleteMode?: boolean
  /**
   * 删除任务后是否通知下游任务责任人, true:通知 false:不通知
   */
  EnableNotify?: boolean
}

/**
 * 基础信息
 */
export interface ProjectBaseInfoOpsRequest {
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 项目标识
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 是否admin
   */
  IsAdmin?: boolean
}

/**
 * EnableProject请求参数结构体
 */
export interface EnableProjectRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 模块名称
   */
  ModuleKey?: string
}

/**
 * DescribeEventCases请求参数结构体
 */
export interface DescribeEventCasesRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 事件实例目录,示例取值:
- 已过期: expired
- 未过期: consuming
- 全部: all

   */
  Category: string
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 每页数目
   */
  PageSize: number
  /**
   * 事件名称
   */
  EventName?: string
  /**
   * 事件类型
   * @deprecated
   */
  EventType?: string
  /**
   * 事件分割类型
   */
  EventSubType?: string
  /**
   * 事件广播类型
   * @deprecated
   */
  EventBroadcastType?: string
  /**
   * 事件实例状态,示例取值:
- 已消费: COMSUMED
- 已过期: EXPIRED
- 待消费: ACTIVE
- 消费中: CONSUMING
   * @deprecated
   */
  Status?: string
  /**
   * 事件实例最小创建时间
   */
  CreationTimeStart?: string
  /**
   * 事件实例最大创建时间
   */
  CreationTimeEnd?: string
  /**
   * 事件实例最小触发时间
   */
  EventTriggeredTimeStart?: string
  /**
   * 事件实例最大触发时间
   */
  EventTriggeredTimeEnd?: string
  /**
   * 事件实例最小消费时间
   */
  LogTimeStart?: string
  /**
   * 事件实例最大消费时间
   */
  LogTimeEnd?: string
  /**
   * 事件实例数据时间
   */
  Dimension?: string
  /**
   * 事件实例有效时间
   */
  TimeToLive?: string
  /**
   * 排序字段
   */
  SortItem?: string
  /**
   * 排序顺序
   */
  SortType?: string
  /**
   * 有效次数
   */
  ConsumeCount?: string
}

/**
 * DeleteRule返回参数结构体
 */
export interface DeleteRuleResponse {
  /**
   * 是否删除成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateWorkflowInfo请求参数结构体
 */
export interface UpdateWorkflowInfoRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 操作者名称
   */
  OperatorName: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 责任人
   */
  Owner?: string
  /**
   * 责任人id
   */
  OwnerId?: string
  /**
   * 备注
   */
  WorkflowDesc?: string
  /**
   * 工作流名称
   */
  WorkflowName?: string
  /**
   * 所属文件夹id
   */
  FolderId?: string
  /**
   * 工作流所属用户分组id  若有多个,分号隔开: a;b;c
   */
  UserGroupId?: string
  /**
   * 工作流所属用户分组名称  若有多个,分号隔开: a;b;c
   */
  UserGroupName?: string
  /**
   * 工作流参数列表
   */
  WorkflowParams?: Array<ParamInfo>
  /**
   * 用于配置优化参数（线程、内存、CPU核数等），仅作用于Spark SQL节点。多个参数用英文分号分隔。
   */
  GeneralTaskParams?: Array<GeneralTaskParam>
  /**
   * 工作流依赖，yes/no。开启后表示当前任务依赖本工作流上个周期的所有任务。仅支持当前任务所在工作流的任务全部为同周期的情况，如果非同周期则不生效，请在工作流-统一调度上进行配置。
   */
  DependencyWorkflow?: string
}

/**
 * 补录计划任务集合
 */
export interface MakePlanTaskOpsDtoCollection {
  /**
   * 记录总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 记录总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<MakePlanTaskOpsDto>
}

/**
 * 血缘列描述
 */
export interface SimpleColumnInfo {
  /**
   * 列ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
  /**
   * 限定名
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualifiedName: string
  /**
   * 列名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName: string
  /**
   * 列中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnNameCn: string
  /**
   * 列类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnType: string
  /**
   * 列描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
  /**
   * 前缀路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrefixPath: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId: string
  /**
   * 下游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownStreamCount: number
  /**
   * 上游数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpStreamCount: number
  /**
   * 关系参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelationParams: string
  /**
   * 参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params: string
  /**
   * 任务集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks: Array<string>
}

/**
 * CreateWorkflowDs请求参数结构体
 */
export interface CreateWorkflowDsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 工作流名称
   */
  WorkflowName: string
  /**
   * 文件夹ID
   */
  FolderId: string
  /**
   * 工作流描述
   */
  WorkflowDesc?: string
  /**
   * 工作流类型,取值示例

- cycle 周期工作流
- manual 手动工作流

   */
  WorkflowType?: string
}

/**
 * 用户生产工作流列表分页
 */
export interface WorkflowExtOpsDtoPage {
  /**
   * 记录总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<WorkflowExtOpsDto>
}

/**
 * DescribeTaskDetailDs返回参数结构体
 */
export interface DescribeTaskDetailDsResponse {
  /**
   * 任务详情1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TaskDsDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LineageProperty额外扩展参数
 */
export interface LineageProperty {
  /**
   * 属性名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 属性值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * CreateTask返回参数结构体
 */
export interface CreateTaskResponse {
  /**
   * 返回任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CommonId
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流标签（K-V），标签字典与数据资产标签一致
 */
export interface WorkflowLabel {
  /**
   * <p>标签ID，入参时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelId?: number
  /**
   * <p>标签名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelName?: string
  /**
   * <p>标签值ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueId?: number
  /**
   * <p>标签值名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
}

/**
 * ModifyIntegrationTask返回参数结构体
 */
export interface ModifyIntegrationTaskResponse {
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
 * BatchStopIntegrationTasks返回参数结构体
 */
export interface BatchStopIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 本次批量操作涉及成功任务，用于审计
   */
  TaskNames?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 监听者任务信息
 */
export interface EventListenerTaskInfo {
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName: string
  /**
   * <p>工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName: string
  /**
   * <p>任务类型id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId: number
  /**
   * <p>任务类型名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: string
  /**
   * <p>任务周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>事件名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName?: string
}

/**
 * DescribeApproveTypeList请求参数结构体
 */
export interface DescribeApproveTypeListRequest {
  /**
   * 类型key
   */
  Classification: string
}

/**
 * DeleteIntegrationNode返回参数结构体
 */
export interface DeleteIntegrationNodeResponse {
  /**
   * 删除返回是否成功标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBaseProject返回参数结构体
 */
export interface CreateBaseProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableProject请求参数结构体
 */
export interface DisableProjectRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 模块名称
   */
  ModuleKey?: string
}

/**
 * DescribeDataSourceInfoList请求参数结构体
 */
export interface DescribeDataSourceInfoListRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 页码
   */
  PageNumber?: number
  /**
   * 页数
   */
  PageSize?: number
  /**
   * 过滤条件（暂不支持）
   */
  Filters?: Filter
  /**
   * 排序配置
   */
  OrderFields?: OrderField
  /**
   * 数据源类型，MYSQL,TENCENT_MYSQL,TDSQL_MYSQL,HIVE,KAFKA,POSTGRE,CDW,ORACLE,SQLSERVER,FTP,HDFS,ICEBERG,HBASE,TDSQL,TDSQLC,SPARK,VIRTUAL,TBASE,DB2,DM,TDENGINE,GAUSSDB,GBASE,IMPALA,ES,TENCENT_ES,S3_DATAINSIGHT,GREENPLUM,PHOENIX,SAP_HANA,SFTP,OCEANBASE,CLICKHOUSE,TCHOUSE_C,KUDU,VERTICA,REDIS,COS,S3,DLC,DORIS,CKAFKA,TDMQ_PULSAR,MONGODB,TENCENT_MONGODB,FTP_FILE,HDFS_FILE,DTS_KAFKA,REST_API,FILE,TIDB,SYBASE,TCHOUSE_X,TDSQL_POSTGRE,TCHOUSE_P,TCHOUSE_D,STARROCKS,EMR_STARROCKS,TBDS_STARROCKS,TRINO,KYUUBI,GDB,INFLUXDB,BIG_QUERY,BLOB,FILESYSTEM,SHAREPOINT,KINGBASEES,HUDI等
   */
  Type?: string
  /**
   * 数据源名称过滤
   */
  DatasourceName?: string
}

/**
 * DescribeTaskInstancesStatus请求参数结构体
 */
export interface DescribeTaskInstancesStatusRequest {
  /**
   * 任务列表
   */
  RecordIdList: Array<string>
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 任务表粒度指标信息
 */
export interface TaskTableMetricInfo {
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 总记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRecordNum?: number
  /**
   * 总字节数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRecordByteNum?: number
  /**
   * 总脏记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalDirtyRecordNum?: number
  /**
   * Schema名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * topic名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Topic?: string
  /**
   * Collection名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Collection?: string
  /**
   * 数据源名称
   */
  DataSourceName?: string
  /**
   * 节点id
   */
  NodeId?: string
  /**
   * 逻辑库名
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicDatabase?: string
  /**
   * 逻辑表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicTable?: string
  /**
   * 逻辑schema名
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicSchema?: string
  /**
   * 物理表信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTableMetricInfos?: Array<TaskTableMetricInfo>
  /**
   * 同步状态，0-未知，1-正常， 2-异常
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyncStatus?: number
  /**
   * Target数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetDatabaseName?: string
  /**
   * Target表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTableName?: string
  /**
   * Write总记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WriteTotalRecordNum?: number
  /**
   * Write总字节数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WriteTotalRecordByteNum?: string
  /**
   * TargetSchema名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSchemaName?: string
  /**
   * Targettopic名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTopic?: string
  /**
   * TargetCollection名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetCollection?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetDataSourceName?: string
  /**
   * 节点id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetNodeId?: string
  /**
   * 读取条数的速度
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRecordSpeed?: number
  /**
   * 写入条数的速度
注意：此字段可能返回 null，表示取不到有效值。
   */
  WriteTotalRecordSpeed?: number
  /**
   * 异常原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExceptionReason?: string
}

/**
 * 批量执行结果
 */
export interface BatchResultDs {
  /**
   * 成功数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Success?: number
  /**
   * 失败数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Failed?: number
  /**
   * 总计
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
}

/**
 * DeleteDataModel返回参数结构体
 */
export interface DeleteDataModelResponse {
  /**
   * 是否销毁成功
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIntegrationNode请求参数结构体
 */
export interface DescribeIntegrationNodeRequest {
  /**
   * 节点id
   */
  Id: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType?: number
}

/**
 * 实例日志信息
 */
export interface InstanceLogList {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 数据时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 重试次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: string
  /**
   * 最后更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate?: string
  /**
   * 节点ip
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * 文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSize?: string
  /**
   * 原始文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginFileName?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 实例日志类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLogType?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 耗费时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
}

/**
 * SetTaskAlarmNew返回参数结构体
 */
export interface SetTaskAlarmNewResponse {
  /**
   * 返回批量操作成功个数、失败个数、操作总数
   */
  Data?: BatchOperateResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRelatedTasksByTaskId返回参数结构体
 */
export interface DescribeRelatedTasksByTaskIdResponse {
  /**
   * 查询到的直接上下游任务列表结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeRelatedTasksByTaskIdResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatasource返回参数结构体
 */
export interface DescribeDatasourceResponse {
  /**
   * 数据源对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DataSourceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量操作的结果返回
 */
export interface BatchOperationOpsDto {
  /**
   * 批量操作成功数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 批量操作失败数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedCount?: number
  /**
   * 批量操作的总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 异步操作记录的唯一id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncActionId?: string
}

/**
 * 规则执行配置
 */
export interface RuleExecConfig {
  /**
   * 计算队列名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueueName?: string
  /**
   * 执行资源组
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * 运行的执行引擎，不传时会请求该数据源下默认的执行引擎
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineType?: string
  /**
   * DLC执行引擎资源组
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcGroupName?: string
  /**
   * 引擎参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineParam?: string
}

/**
 * SuspendIntegrationTask返回参数结构体
 */
export interface SuspendIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListInstances请求参数结构体
 */
export interface ListInstancesRequest {
  /**
   * **项目ID**
   */
  ProjectId: string
  /**
   * **实例计划调度时间过滤条件**
过滤起始时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  ScheduleTimeFrom: string
  /**
   * **实例计划调度时间过滤条件**
过滤截止时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  ScheduleTimeTo: string
  /**
   * **页码，整型**
配合pageSize使用且不能小于1， 默认值1
   */
  PageNumber?: number
  /**
   * **每页数目，整型**
配合pageNumber使用且不能大于200, 默认值 10
   */
  PageSize?: number
  /**
   * **查询结果排序字段**

- SCHEDULE_DATE 表示 根据计划调度时间排序
- START_TIME 表示 根据实例开始执行时间排序
- END_TIME 表示 根据实例结束执行时间排序
- COST_TIME 表示 根据实例执行时长排序
   */
  SortColumn?: string
  /**
   * **实例排序方式**

- ASC 
- DESC
   */
  SortType?: string
  /**
   * **实例类型**

- 0 表示补录类型
- 1 表示周期实例
- 2 表示非周期实例
   */
  InstanceType?: number
  /**
   * **实例执行状态**
支持过滤多个，条件间为 或 的过滤关系

- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
   */
  InstanceStateList?: Array<number | bigint>
  /**
   * **任务类型Id**

- 支持过滤多个，条件间为 或 的过滤关系
- 可以通过接口 DescribeAllTaskType 获取项目支持的全部任务类型
   */
  TaskTypeIdList?: Array<number | bigint>
  /**
   * **任务周期类型**
支持过滤多个，条件间为 或 的过滤关系
* O: ONEOFF_CYCLE
* Y: YEAR_CYCLE
* M: MONTH_CYCLE
* W: WEEK_CYCLE
* D: DAY_CYCLE
* H: HOUR_CYCLE
* I: MINUTE_CYCLE
* C: CRONTAB_CYCLE
   */
  TaskCycleList?: Array<string>
  /**
   * **任务名称 或 任务ID**
支持模糊搜索过滤, 多个用 英文逗号, 分割
   */
  Keyword?: string
  /**
   * **任务负责人**
支持过滤多个，条件间为 或 的过滤关系
   */
  InChargeList?: Array<string>
  /**
   * **任务所属文件件**
支持过滤多个，条件间为 或 的过滤关系
可以通过接口 FindAllFolder 获取项目下的所有文件夹列表
   */
  TaskFolderIdList?: Array<string>
  /**
   * **任务所属工作流**
支持过滤多个，条件间为 或 的过滤关系
可以通过接口 DescribeOpsWorkflows 获取项目下的所有工作流列表
   */
  WorkflowIdList?: Array<string>
  /**
   * **执行资源组Id**
支持过滤多个，条件间为 或 的过滤关系
可以通过接口 DescribeNormalSchedulerExecutorGroups 获取项目下的所有调度资源组列表
可以通过接口 DescribeNormalIntegrationExecutorGroups 获取项目下的所有集成资源组列表
   */
  ExecutorGroupIdList?: Array<string>
  /**
   * **实例执行开始时间过滤条件**
过滤起始时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  StartTimeFrom?: string
  /**
   * **实例执行开始时间过滤条件**
过滤截止时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  StartTimeTo?: string
  /**
   * **时区**
timeZone, 默认UTC+8
   */
  ScheduleTimeZone?: string
  /**
   * **实例最近更新时间过滤条件**
过滤截止时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  LastUpdateTimeFrom?: string
  /**
   * **实例最近更新时间过滤条件**
过滤截止时间，时间格式为 yyyy-MM-dd HH:mm:ss
   */
  LastUpdateTimeTo?: string
}

/**
 * TaskVersionVO
 */
export interface TaskVersionDsDTO {
  /**
   * 版本ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionNum?: string
  /**
   * 版本备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionRemark?: string
  /**
   * 版本创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 版本创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 版本更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 最新调度计划变更时间 生产态存储
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastSchedulerCommitTime?: string
  /**
   * 版本是否正在使用
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedVersion?: number
  /**
   * 任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfo?: TaskDsDTO
  /**
   * 任务参数信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskParaInfo?: Array<ParameterTaskDsDto>
  /**
   * TaskInputParam输入参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInputParam?: Array<ParameterTaskInDsDto>
  /**
   * TaskOutputParam输出参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskOutputParam?: Array<ParameterTaskOutDsDto>
  /**
   * 任务上游依赖信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskLinkInfo?: Array<TaskLinkDsDTO>
  /**
   * 审批状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveStatus?: string
  /**
   * 审批人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveName?: string
  /**
   * 任务事件绑定
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskEventPublisher?: Array<EventPublisherDTO>
  /**
   * 任务产出登记信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRegisterOutputTable?: Array<TaskDataRegistryDTO>
  /**
   * 循环依赖信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCycleLinkInfo?: Array<TaskCycleLinkDTO>
  /**
   * 事件监听信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskEventListener?: Array<EventListenerDTO>
  /**
   * 审批时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApproveTime?: string
}

/**
 * RenewWorkflowOwnerDs请求参数结构体
 */
export interface RenewWorkflowOwnerDsRequest {
  /**
   * 工作流ID
   */
  ProjectId: string
  /**
   * 责任人
   */
  Owner: string
  /**
   * 责任人ID
   */
  OwnerId: string
  /**
   * 工作流ID列表
   */
  WorkflowIds: Array<string>
}

/**
 * DescribeSchedulerRunTimeInstanceCntByStatus返回参数结构体
 */
export interface DescribeSchedulerRunTimeInstanceCntByStatusResponse {
  /**
   * 响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<RuntimeInstanceCntTop>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateTaskFolder返回参数结构体
 */
export interface CreateTaskFolderResponse {
  /**
   * 任务文件夹Id，null则创建失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTaskScript返回参数结构体
 */
export interface ModifyTaskScriptResponse {
  /**
   * 详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CommonContent
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunForceSucScheduleInstances请求参数结构体
 */
export interface RunForceSucScheduleInstancesRequest {
  /**
   * 实例列表
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 检查父任务类型, true: 检查父任务; false: 不检查父任务
   */
  CheckFather?: boolean
  /**
   * 重跑类型, 1: 自身; 3: 孩子; 2: 自身以及孩子
   */
  RerunType?: string
  /**
   * 实例依赖方式, 1: 自依赖; 2: 任务依赖; 3: 自依赖及父子依赖
   */
  DependentWay?: string
  /**
   * 重跑忽略事件监听与否
   */
  SkipEventListening?: boolean
  /**
   * 下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 查询条件
   */
  SearchCondition?: InstanceApiOpsRequest
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
}

/**
 * DescribeQualityScore返回参数结构体
 */
export interface DescribeQualityScoreResponse {
  /**
   * 质量评分
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: QualityScore
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateTaskNew请求参数结构体
 */
export interface CreateTaskNewRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 任务名
   */
  TaskName: string
  /**
   * 26离线同步，30Python，31PySpark，32DLC，33Impala，34Hive SQL，35Shell，36Spark SQL，39Spark，40CDW PG，92MapReduce
   */
  TaskType: number
  /**
   * （必填参数）指定脚本内容，base64编码
   */
  Content: string
  /**
   * 扩展属性
   */
  TaskExt?: Array<TaskExtInfo>
  /**
   * 产品名称
   */
  ProductName?: string
  /**
   * 任务实例初始化策略
   */
  InstanceInitStrategy?: string
  /**
   * 画布坐标横轴
   */
  LeftCoordinate?: number
  /**
   * 画布坐标纵轴
   */
  TopCoordinate?: number
  /**
   * 工作流目录ID
   */
  TaskFolderId?: string
  /**
   * 代码模板ID
   */
  CodeTemplateId?: string
}

/**
 * 模版详情
 */
export interface CodeTemplateDetail {
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>模版名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeTemplateName?: string
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: number
  /**
   * <p>代码模版描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeTemplateDesc?: string
  /**
   * <p>文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>文件夹名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * <p>责任人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * <p>责任人id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * <p>扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ext?: TaskExtDsVO
  /**
   * <p>模版id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeTemplateId?: string
  /**
   * <p>最后更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdateTime?: string
  /**
   * <p>更新人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUser?: string
  /**
   * <p>更新人id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId?: string
  /**
   * <p>执行ip</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * <p>资源组id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup?: string
  /**
   * <p>是否提交</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Submit?: boolean
  /**
   * <p>模版脚本是否发生变化</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptChange?: boolean
  /**
   * <p>代码模版脚本，base64编码返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * DescribeDsParentFolderTree返回参数结构体
 */
export interface DescribeDsParentFolderTreeResponse {
  /**
   * 统一树结构返回属性列表
   */
  Data?: Array<PathNodeDsVO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 质量概览表排行元素
 */
export interface TopTableStatItem {
  /**
   * 表Id
   */
  TableId: string
  /**
   * 表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName: string
  /**
   * 数
   */
  Cnt: number
}

/**
 * DescribeEventConsumeTasks请求参数结构体
 */
export interface DescribeEventConsumeTasksRequest {
  /**
   * 事件实例ID
   */
  EventCaseId: string
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 每页数目
   */
  PageSize: number
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * DescribeDataSourceInfoList返回参数结构体
 */
export interface DescribeDataSourceInfoListResponse {
  /**
   * 总条数。
   */
  TotalCount?: number
  /**
   * 数据源信息列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceSet?: Array<DatasourceBaseInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 运维大屏实例状态统计和实例状态趋势
 */
export interface InstanceStatisticInfo {
  /**
   * 实例状态趋势状态统计
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountList?: Array<number | bigint>
  /**
   * 实例状态趋势时间分割
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeList?: Array<string>
  /**
   * 实例状态标识：WAITING_RUNNING、KILLING、FAILED、FAILED_TRYING、SUCCEED 分别表示等待执行、正在终止、失败、失败重试、成功，用于实例状态分布和实例状态趋势
   */
  InstanceStatus?: string
  /**
   * 用于实例状态分布计数
   */
  InstanceCount?: number
  /**
   * 当前展示时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowTime?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReportTime?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
}

/**
 * CommitRuleGroupTask请求参数结构体
 */
export interface CommitRuleGroupTaskRequest {
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 触发类型：1-手动触发，2-调度事件触发，3-周期调度触发
   */
  TriggerType?: number
  /**
   * 规则配置列表
   */
  ExecRuleConfig?: Array<RuleConfig>
  /**
   * 执行配置
   */
  ExecConfig?: RuleExecConfig
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 执行引擎类型，可选值：MYSQL, HIVE, SPARK, LIVY, DLC, GBASE, CDW_PG, TCHouse-P, DORIS, TCHouse-D
   */
  EngineType?: string
}

/**
 * CheckIntegrationNodeNameExists请求参数结构体
 */
export interface CheckIntegrationNodeNameExistsRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 节点名称
   */
  Name: string
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 节点ID
   */
  Id?: number
}

/**
 * 调度实例详情
 */
export interface InstanceLifeCycleVO {
  /**
   * 实例唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
  /**
   * **实例状态**

- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: number
  /**
   * **实例生命周期编号，标识实例的某一次执行**

例如：周期实例第一次运行的编号为0，用户后期又重跑了该实例，第二次执行的编号为1
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeRoundNum?: number
  /**
   * **实例运行触发类型**

- RERUN 表示重跑
- ADDITION 表示补录
- PERIODIC 表示周期
- APERIODIC 表示非周期
- RERUN_SKIP_RUN 表示重跑 - 空跑
- ADDITION_SKIP_RUN 表示补录 - 空跑
- PERIODIC_SKIP_RUN 表示周期 - 空跑
- APERIODIC_SKIP_RUN 表示非周期 - 空跑
- MANUAL_TRIGGER 表示手动触发
- RERUN_MANUAL_TRIGGER 表示手动触发 - 重跑
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunType?: string
  /**
   * 失败重试次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tries?: number
  /**
   * **实例生命周期列表**
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeCycleDetailList?: Array<InstanceLifeDetailDto>
  /**
   * **实例代码文件**
该文件内容为当次执行实例运行使用的代码，仅部分任务支持
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeFileName?: string
  /**
   * **下发执行ID**
统一执行平台下发执行到新版执行机标识某次执行的唯一ID，存量老执行机下发执行没有此ID。
如果不知道执行机版本是否支持此ID，可以联系腾讯云运维同学
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
  /**
   * 日志所在执行节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * 日志文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginFileName?: string
  /**
   * **实例日志类型**

- run: 运行; 
- kill: 终止
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogType?: string
  /**
   * 耗费时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CostTime?: string
}

/**
 * DescribeReportTaskDetail请求参数结构体
 */
export interface DescribeReportTaskDetailRequest {
  /**
   * 引擎任务id
   */
  EngineTaskId: string
}

/**
 * 注册模型别名
 */
export interface RegisteredModelAlias {
  /**
   * 别名的名称
   */
  Alias?: string
  /**
   * 别名指向的模型版本号
   */
  Version?: string
}

/**
 * DescribeWorkflowExecuteById返回参数结构体
 */
export interface DescribeWorkflowExecuteByIdResponse {
  /**
   * 工作流运行时间信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkFlowExecuteDtoByPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOpsMakePlans请求参数结构体
 */
export interface DescribeOpsMakePlansRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 分页数，默认值1
   */
  PageNumber?: number
  /**
   * 分页大小，默认值10
   */
  PageSize?: number
  /**
   * 补录计划ID
   */
  PlanId?: string
  /**
   * 补录计划名称
   */
  PlanName?: string
  /**
   * 补录任务名称
   */
  TaskName?: string
  /**
   * 补录任务ID
   */
  TaskId?: string
  /**
   * 补录计划创建者
   */
  Creator?: string
  /**
   * 补录计划最小创建时间
   */
  MinCreateTime?: string
  /**
   * 补录计划最大创建时间
   */
  MaxCreateTime?: string
  /**
   * 实例状态过滤条件
   */
  StateList?: Array<number | bigint>
  /**
   * 模糊查询关键字
   */
  Keyword?: string
}

/**
 * CreateOpsMakePlan请求参数结构体
 */
export interface CreateOpsMakePlanRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 补录计划名称
   */
  MakeName: string
  /**
   * 补录任务集合
   */
  TaskIdList: Array<string>
  /**
   * 补录计划日期范围
   */
  MakeDatetimeList: Array<CreateMakeDatetimeInfo>
  /**
   * 项目标识
   */
  ProjectIdent?: string
  /**
   * 补录是否检查父任务状态，默认不检查。不推荐使用，后续会废弃，推荐使用 CheckParentType。
   */
  CheckParent?: boolean
  /**
   * 补录检查父任务类型。取值范围：
<li> NONE: 全部不检查 </li>
<li> ALL: 检查全部上游父任务 </li>
<li> MAKE_SCOPE: 只在（当前补录计划）选中任务中检查 </li>
   */
  CheckParentType?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 已弃用。任务自依赖类型：parallel（并行），serial（无序串行），orderly（有序串行）
   */
  SelfDependence?: string
  /**
   * 并行度
   */
  ParallelNum?: number
  /**
   * 补录实例生成周期是否和原周期相同，默认为true
   */
  SameCycle?: boolean
  /**
   * 补录实例目标周期类型
   */
  TargetTaskCycle?: string
  /**
   * 补录实例目标周期类型指定时间
   */
  TargetTaskAction?: number
  /**
   * 补录实例自定义参数
   */
  MapParamList?: Array<StrToStrMap>
  /**
   * 创建人id
   */
  CreatorId?: string
  /**
   * 创建人
   */
  Creator?: string
  /**
   * 补录计划说明
   */
  Remark?: string
  /**
   * 是否使用任务原有自依赖配置，默认为true
   */
  SameSelfDependType?: boolean
  /**
   * 补录实例原始周期类型
   */
  SourceTaskCycle?: string
  /**
   * 补录指定的调度资源组（ID） 为空则表示使用任务原有调度执行资源组
   */
  SchedulerResourceGroup?: string
  /**
   * 补录指定的集成资源组（ID） 为空则表示使用任务原有集成执行资源组
   */
  IntegrationResourceGroup?: string
  /**
   * 补录指定的调度资源组名称 为空则表示使用任务原有调度执行资源组
   */
  SchedulerResourceGroupName?: string
  /**
   * 补录指定的集成资源组名称 为空则表示使用任务原有集成执行资源组
   */
  IntegrationResourceGroupName?: string
  /**
   * 补录扩展属性
   */
  MakeExtList?: Array<StrToStrMap>
  /**
   * 补录扩展属性
   */
  SameSelfWorkflowDependType?: boolean
  /**
   * 补录扩展属性
   */
  SelfWorkflowDependency?: string
  /**
   * 任务 TASK； 项目： PROJECT
   */
  MakeType?: string
  /**
   * 任务状态
   */
  StatusList?: string
  /**
   * 补录是否跳过事件检查
   */
  MakeCheckEventType?: string
}

/**
 * DescribeDimensionScore返回参数结构体
 */
export interface DescribeDimensionScoreResponse {
  /**
   * 维度评分
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DimensionScore
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 开发空间-上传脚本请求
 */
export interface ScriptRequestInfo {
  /**
   * 脚本路径
项目区1470575647377821696项目，f1目录下：
/datastudio/project/1470575647377821696/f1/sql1234.sql
个人区：
/datastudio/personal/sqlTTT.sql
   */
  FilePath?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 脚本版本
   */
  Version?: string
  /**
   * 操作类型
   */
  Operation?: string
  /**
   * 额外信息
   */
  ExtraInfo?: string
  /**
   * 桶名称
   */
  BucketName?: string
  /**
   * 所属地区
   */
  Region?: string
  /**
   * 文件扩展类型
   */
  FileExtensionType?: string
}

/**
 * DescribeOrganizationalFunctions返回参数结构体
 */
export interface DescribeOrganizationalFunctionsResponse {
  /**
   * 函数信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: Array<OrganizationalFunction>
  /**
   * 操作失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件夹列表
 */
export interface CollectionFolderOpsDto {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总页面数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页面数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<FolderOpsDto>
}

/**
 * FreezeTasksByWorkflowIds请求参数结构体
 */
export interface FreezeTasksByWorkflowIdsRequest {
  /**
   * 工作流id列表
   */
  WorkflowIds: Array<string>
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否终止已生成的实例
   */
  KillInstance?: boolean
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
}

/**
 * SubmitCustomFunction请求参数结构体
 */
export interface SubmitCustomFunctionRequest {
  /**
   * 函数唯一标识
   */
  FunctionId: string
  /**
   * 集群实例 ID
   */
  ClusterIdentifier: string
  /**
   * 备注信息
   */
  Comment: string
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * BatchDeleteOpsTasks返回参数结构体
 */
export interface BatchDeleteOpsTasksResponse {
  /**
   * 返回批量操作成功个数、失败个数、操作总数
   */
  Data?: BatchOperationOpsDto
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
 * CheckIntegrationTaskNameExists返回参数结构体
 */
export interface CheckIntegrationTaskNameExistsResponse {
  /**
   * true表示存在，false表示不存在
   */
  Data?: boolean
  /**
   * 任务名重复类型（0:未重复, 1:开发态重复, 2:生产态重复）
   */
  ExistsType?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例批量操作结果类
 */
export interface BatchOperateResultOpsDto {
  /**
   * 结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
  /**
   * 错误id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorId?: string
  /**
   * 错误说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorDesc?: string
  /**
   * 异步操作id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncActionId?: string
}

/**
 * DescribeTestRunningRecord请求参数结构体
 */
export interface DescribeTestRunningRecordRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 搜索关键词
   */
  SearchWord?: string
  /**
   * 搜索用户UIN
   */
  SearchUserUin?: string
  /**
   * 试运行记录创建时间
   */
  CreateTime?: string
  /**
   * 试运行记录最大创建结束时间
   */
  EndTime?: string
  /**
   * 试运行记录id
   */
  RecordIdList?: Array<number | bigint>
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 分页索引
   */
  PageIndex?: number
  /**
   * 状态列表  LAUNCHED:等待运行 RUNNING:运行中 KILLING:终止中 KILLED:已终止 SUCCESS:成功 FAILED:失败 SKIP_RUNNING 跳过运行 NEVER_RUN:未运行
   */
  StatusList?: Array<string>
  /**
   * 排序条件 排序的key：timeCost,startTime
   */
  OrderConditionList?: Array<OrderCondition>
}

/**
 * 数据质量阈值
 */
export interface ThresholdValue {
  /**
   * 阈值类型  1.低阈值  2.高阈值   3.普通阈值  4.枚举值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueType?: number
  /**
   * 阈值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * RegisterDsEventListener请求参数结构体
 */
export interface RegisterDsEventListenerRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务Id
   */
  Key: string
  /**
   * 事件类型，默认 REST_API
   */
  Type: string
  /**
   * 事件名称
   */
  EventName: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 配置信息，比如最长等待时间3天配置：[{"ParamKey":"maxWaitEventTime","ParamValue":"3"},{"ParamKey":"maxWaitEventTimeUnit","ParamValue":"DAYS"}]
   */
  Properties?: Array<ParamInfoDs>
  /**
   * 事件所属项目id
   */
  EventProjectId?: string
}

/**
 * DeleteRule请求参数结构体
 */
export interface DeleteRuleRequest {
  /**
   * 质量规则ID
   */
  RuleId?: number
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * 审批分类
 */
export interface ApproveType {
  /**
   * 申请分类key
   */
  Type: string
  /**
   * 类型名称
   */
  TypeName: string
  /**
   * 申请类型key
   */
  Classification: string
}

/**
 * 任务参数
 */
export interface TaskFormParams {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  MapParamList?: Array<ParamMapDsDto>
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 负责人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * 负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务类型
普通任务：dev
子任务：dev_container
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductName?: string
  /**
   * 如果最新保存版本和调度版本不一致，显示最新保存版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestSavedVersion?: string
  /**
   * 保存版本ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestSavedVersionId?: string
  /**
   * 任务状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
}

/**
 * SubmitCustomFunction返回参数结构体
 */
export interface SubmitCustomFunctionResponse {
  /**
   * 函数唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionId?: string
  /**
   * 错误提示
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableProject返回参数结构体
 */
export interface EnableProjectResponse {
  /**
   * 无
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实时任务实例当前的节点信息
 */
export interface RealTimeTaskInstanceNodeInfo {
  /**
   * 任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 实时任务实例节点信息列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceNodeInfoList?: Array<InstanceNodeInfo>
}

/**
 * DeleteResourceFiles返回参数结构体
 */
export interface DeleteResourceFilesResponse {
  /**
   * 资源批量删除结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 根据任务信息获取实例状态信息实例
 */
export interface ParamGetTaskInstancesStatusInfoResponseInstance {
  /**
   * 实例编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 记录编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: string
  /**
   * 任务编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
}

/**
 * DescribeFieldBasicInfo请求参数结构体
 */
export interface DescribeFieldBasicInfoRequest {
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤字段
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
}

/**
 * DescribeWorkflowByFordIds返回参数结构体
 */
export interface DescribeWorkflowByFordIdsResponse {
  /**
   * 工作流详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<WorkflowDsDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateOpsMakePlan返回参数结构体
 */
export interface CreateOpsMakePlanResponse {
  /**
   * 结果
   */
  Data?: CommonIdOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamTaskLogList返回参数结构体
 */
export interface DescribeStreamTaskLogListResponse {
  /**
   * <p>是否是全量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ListOver?: boolean
  /**
   * <p>日志集合</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogContentList?: Array<LogContentInfo>
  /**
   * <p>滚动查询游标</p>
   */
  Context?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据治理配置项
 */
export interface DlcDataGovernPolicy {
  /**
   * 数据排布治理项
注意：此字段可能返回 null，表示取不到有效值。
   */
  RewriteDataPolicy?: DlcRewriteDataInfo
  /**
   * 快照过期治理项
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredSnapshotsPolicy?: DlcExpiredSnapshotsInfo
  /**
   * 移除孤立文件治理项
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveOrphanFilesPolicy?: DlcRemoveOrphanFilesInfo
  /**
   * 合并元数据Manifests治理项
注意：此字段可能返回 null，表示取不到有效值。
   */
  MergeManifestsPolicy?: DlcMergeManifestsInfo
  /**
   * 是否集成库规则：default（默认继承）、none（不继承）
注意：此字段可能返回 null，表示取不到有效值。
   */
  InheritDataBase?: string
  /**
   * 治理规则类型，Customize: 自定义；Intelligence: 智能治理
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleType?: string
  /**
   * 治理引擎
注意：此字段可能返回 null，表示取不到有效值。
   */
  GovernEngine?: string
}

/**
 * DescribeRuleGroupExecResultsByPage返回参数结构体
 */
export interface DescribeRuleGroupExecResultsByPageResponse {
  /**
   * 规则组执行结果列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupExecResultPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRuleGroupsByPage返回参数结构体
 */
export interface DescribeRuleGroupsByPageResponse {
  /**
   * 规则组列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetIntegrationNodeColumnSchema请求参数结构体
 */
export interface GetIntegrationNodeColumnSchemaRequest {
  /**
   * 字段示例（json格式）
   */
  ColumnContent?: string
  /**
   * 数据源类型 MYSQL|HIVE|KAFKA|ES|MONGODB|REST_API|SYBASE|TIDB|DORIS|DM|
   */
  DatasourceType?: string
}

/**
 * DeleteWorkflowById返回参数结构体
 */
export interface DeleteWorkflowByIdResponse {
  /**
   * 删除结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: OperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DLC资源配置信息
 */
export interface AiopsDLCResourceConfigDto {
  /**
   * Driver资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  DriverSize?: string
  /**
   * Executor资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorSize?: string
  /**
   * Executor数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorNumbers?: string
  /**
   * 资源配置方式
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInherit?: string
}

/**
 * DeleteIntegrationNode请求参数结构体
 */
export interface DeleteIntegrationNodeRequest {
  /**
   * 节点id
   */
  Id: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 表的元数据信息
 */
export interface TableBasicInfo {
  /**
   * 表的全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 数据源全局唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 数据源名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据库名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 引擎/存储类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineType?: string
  /**
   * 表类型，视图，外部表等
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * 项目Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 所属项目英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 所属项目英中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 责任人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerId?: string
  /**
   * 责任人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * 存储位置
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageLocation?: number
  /**
   * 表描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 是否分区表，0-全量表 1-分区表
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartitionTable?: number
  /**
   * 分区字段list
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionColumns?: Array<string>
  /**
   * 存储格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageFormat?: string
  /**
   * 存储量，字节数
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * 存储量，单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSizeWithUnit?: string
  /**
   * 累计存储【MB】
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalSizeMb?: number
  /**
   * 副本数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReplicaCount?: number
  /**
   * 文件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileCount?: number
  /**
   * 分区总数（包含hive，iceberg）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionCount?: number
  /**
   * 分区字段数量（包含hive，iceberg）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionFieldCount?: number
  /**
   * 生命周期-分区保留天数【分区保留策略时有效】
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionExpireDays?: number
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
   * 存储位置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Location?: string
}

/**
 * DescribeAlarmEvents返回参数结构体
 */
export interface DescribeAlarmEventsResponse {
  /**
   * 告警事件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmEventInfoList?: Array<AlarmEventInfo>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyIntegrationNode返回参数结构体
 */
export interface ModifyIntegrationNodeResponse {
  /**
   * 节点id
   */
  Id?: string
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableContentPreview返回参数结构体
 */
export interface DescribeTableContentPreviewResponse {
  /**
   * <p>表的列名列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnNames?: Array<string>
  /**
   * <p>表的行数据列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableRecordSet?: Array<TableRecord>
  /**
   * <p>异步预览任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>异步预览结果状态: 0 初始化， 1 执行中， 2 执行成功</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncState?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TaskTypeExts参数
 */
export interface TaskTypeExtParamDsVO {
  /**
   * TaskTypeExts的Key
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeExtKey?: string
  /**
   * TaskTypeExts的Value
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeExtValue?: TaskTypeExtDsVO
}

/**
 * DescribeIntegrationStatisticsTaskStatusTrend请求参数结构体
 */
export interface DescribeIntegrationStatisticsTaskStatusTrendRequest {
  /**
   * 任务类型（实时：201，离线：202）
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 查询日期
   */
  QueryDate?: string
  /**
   * 资源组id
   */
  ExecutorGroupId?: string
}

/**
 * DescribeTableMeta请求参数结构体
 */
export interface DescribeTableMetaRequest {
  /**
   * 表唯一id
   */
  TableId: string
  /**
   * 按名称查询的条件
   */
  TableNameFilter?: TableNameFilter
  /**
   * 查询条件类型0按id，1按名称，默认为0
   */
  TableFilterType?: number
  /**
   * 查询字段列表
   */
  SearchNames?: Array<string>
}

/**
 * DescribeWorkflowInfoById返回参数结构体
 */
export interface DescribeWorkflowInfoByIdResponse {
  /**
   * 工作流调度详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkflowSchedulerOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 画布所需的信息
 */
export interface OpsTaskCanvasInfoList {
  /**
   * 画布任务信息
   */
  TasksList?: Array<OpsTaskCanvasDto>
  /**
   * 画布任务链接信息
   */
  LinksList?: Array<OpsTaskLinkInfoDto>
  /**
   * 画布循环依赖任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  CirculateTaskList?: Array<OpsTaskCanvasDto>
}

/**
 * SubmitTaskTestRun返回参数结构体
 */
export interface SubmitTaskTestRunResponse {
  /**
   * 提交运行jobid
   */
  JobId?: number
  /**
   * 运行记录id
   */
  RecordId?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 规则维度数统计
 */
export interface RuleDimStat {
  /**
   * 总数
   */
  TotalCnt: number
  /**
   * 维度统计数
   */
  DimCntList: Array<RuleDimCnt>
}

/**
 * UpdateProjectUserRole返回参数结构体
 */
export interface UpdateProjectUserRoleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRoleList请求参数结构体
 */
export interface DescribeRoleListRequest {
  /**
   * 返回所有角色。
   */
  ShowAllRoles?: boolean
  /**
   * 需要返回的角色类型(system,tenant,project)
   */
  IncludeRoleTypes?: Array<string>
  /**
   * 返回角色绑定人员统计，仅私有化版本支持
   */
  DescribeMemberCount?: boolean
  /**
   * 返回操作者信息，私有化多租户版本
   */
  DescribeOperator?: boolean
  /**
   * 系统角色
   */
  DescribeSystemRoleOnly?: boolean
  /**
   * 自定义角色
   */
  DescribeCustomRoleOnly?: boolean
  /**
   * 查看权限
   */
  DescribePrivileges?: boolean
  /**
   * 筛选角色id
   */
  RoleIds?: Array<string>
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 页码
   */
  PageNumber?: number
  /**
   * 分页信息
   */
  PageSize?: number
  /**
   * 查询字段
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderFields>
}

/**
 * 执行资源包
 */
export interface ExecutorResourcePackageInfo {
  /**
   * 资源包规格相关：资源包个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourcePackageNum: number
  /**
   * 资源包规格相关：cpu个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuNum: number
  /**
   * 资源包id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorResourcePackageId?: string
  /**
   * 资源包规格相关：内存大小，单位:G
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemSize?: number
  /**
   * 资源包状态， /**
     * 初始化中
     * /
    INIT(0),
    /**
     * 运行中
     * /
    RUNNING(1),
    /**
     * 运行异常
     * /
    RUNNING_FAILED(2),
    /**
     * 释放中
     * /
    DELETEING(3),
    /**
     * 已释放
     * /
    DELETED(4),
    /**
     * 创建中
     * /
    CREATING(5),
    /**
     * 创建失败
     * /
    CREATE_FAILED(6),
    /**
     * 更新中
     * /
    UPDATING(7),
    /**
     * 更新失败
     * /
    UPDATE_FAILED(8),
    /**
     * 已到期
     * /
    EXPIRED(9);
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 资源包状态描述：保存创建失败，运行异常和更新失败的原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusDescription?: string
  /**
   * 资源包到期时间，时间戳毫秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: number
  /**
   * 资源包额外属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtInfo?: ExecutorResourcePackageExtInfo
  /**
   * 绑定的项目id，可为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 资源组绑定的时间，时间戳毫秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectBindTime?: number
  /**
   * 资源包使用状态: cpu使用，内存使用及趋势
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourcePackageUsage?: ExecutorResourcePackageUsageInfo
  /**
   * 计费相关：产品资源id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductResourceIdList?: Array<number | bigint>
  /**
   * 生命周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeTime?: number
  /**
   * 私有网络Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * 私有网络名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcName?: string
  /**
   * 子网Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetId?: string
  /**
   * 子网名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetName?: string
  /**
   * 执行资源相关：资源规格描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceStandard?: string
  /**
   * 内存总数
   */
  TotalMemory?: number
}

/**
 * ModifyTaskAlarmRegular返回参数结构体
 */
export interface ModifyTaskAlarmRegularResponse {
  /**
   * 判断是否修改成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableMetasWithoutColumn请求参数结构体
 */
export interface DescribeTableMetasWithoutColumnRequest {
  /**
   * <p>分页页码</p>
   */
  PageNumber?: number
  /**
   * <p>分页大小</p>
   */
  PageSize?: number
  /**
   * <p>过滤字段:dbName-数据库名称bizCatalogIds-资产目录IDDataLayerUuid-数仓分层IDownerAccount-负责人IDassetStatus-资产状态：1-已上架 0-未上架assetLevel-资产等级：40-核心30-重要 20-一般 10-临时 msTypes-数据源类型：例如TENCENT_MYSQL-腾讯云MySQL，数据源类型ID可参考[  {    &quot;DisplayName&quot;: &quot;TCHouse-P&quot;,    &quot;Id&quot;: &quot;TCHOUSE_P&quot;  },  {    &quot;DisplayName&quot;: &quot;Iceberg&quot;,    &quot;Id&quot;: &quot;ICEBERG&quot;  },  {    &quot;DisplayName&quot;: &quot;Hive&quot;,    &quot;Id&quot;: &quot;HIVE&quot;  },  {    &quot;DisplayName&quot;: &quot;HBase&quot;,    &quot;Id&quot;: &quot;HBASE&quot;  },  {    &quot;DisplayName&quot;: &quot;DLC&quot;,    &quot;Id&quot;: &quot;DLC&quot;  },  {    &quot;DisplayName&quot;: &quot;腾讯云MySQL&quot;,    &quot;Id&quot;: &quot;TENCENT_MYSQL&quot;  },  {    &quot;DisplayName&quot;: &quot;TCHouse-D&quot;,    &quot;Id&quot;: &quot;TCHOUSE_D&quot;  },  {    &quot;DisplayName&quot;: &quot;TCHouse-C&quot;,    &quot;Id&quot;: &quot;TCHOUSE_C&quot;  },  {    &quot;DisplayName&quot;: &quot;EMR StarRocks&quot;,    &quot;Id&quot;: &quot;EMR_STARROCKS&quot;  },  {    &quot;DisplayName&quot;: &quot;Doris&quot;,    &quot;Id&quot;: &quot;DORIS&quot;  },  {    &quot;DisplayName&quot;: &quot;MySQL&quot;,    &quot;Id&quot;: &quot;MYSQL&quot;  },  {    &quot;DisplayName&quot;: &quot;Oracle&quot;,    &quot;Id&quot;: &quot;ORACLE&quot;  },  {    &quot;DisplayName&quot;: &quot;PostgreSQL&quot;,    &quot;Id&quot;: &quot;POSTGRE&quot;  },  {    &quot;DisplayName&quot;: &quot;SQL Server&quot;,    &quot;Id&quot;: &quot;SQLSERVER&quot;  },  {    &quot;DisplayName&quot;: &quot;TDSQL PostgreSQL&quot;,    &quot;Id&quot;: &quot;TDSQL_POSTGRE&quot;  },  {    &quot;DisplayName&quot;: &quot;Greenplum&quot;,    &quot;Id&quot;: &quot;GREENPLUM&quot;  },  {    &quot;DisplayName&quot;: &quot;StarRocks&quot;,    &quot;Id&quot;: &quot;STARROCKS&quot;  },  {    &quot;DisplayName&quot;: &quot;ClickHouse&quot;,    &quot;Id&quot;: &quot;CLICKHOUSE&quot;  },  {    &quot;DisplayName&quot;: &quot;INFLUXDB&quot;,    &quot;Id&quot;: &quot;INFLUXDB&quot;  },  {    &quot;DisplayName&quot;: &quot;达梦DM&quot;,    &quot;Id&quot;: &quot;DM&quot;  },  {    &quot;DisplayName&quot;: &quot;OceanBase&quot;,    &quot;Id&quot;: &quot;OCEANBASE&quot;  },  {    &quot;DisplayName&quot;: &quot;TDSQL MySQL&quot;,    &quot;Id&quot;: &quot;TDSQL_MYSQL&quot;  },  {    &quot;DisplayName&quot;: &quot;GaussDB&quot;,    &quot;Id&quot;: &quot;GAUSSDB&quot;  }]projectIds-归属项目IDkeyword-关键字，支持表名/表中文名/数据库名</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>排序字段</p>
   */
  OrderFields?: Array<OrderField>
}

/**
 * 实例检索条件
 */
export interface InstanceSearchCondition {
  /**
   * 任务调度周期类型
   */
  CycleList?: Array<string>
  /**
   * 起始时间
   */
  DateFrom?: string
  /**
   * 截止时间
   */
  DateTo?: string
  /**
   * 实例过滤条件
   */
  Instance?: InstanceCondition
  /**
   * 模糊查询关键字
   */
  Keyword?: string
  /**
   * 排序方式
   */
  Sort?: string
  /**
   * 排序字段
   */
  SortCol?: string
  /**
   * 实例状态类型
   */
  StateList?: Array<string>
}

/**
 * CreateRule返回参数结构体
 */
export interface CreateRuleResponse {
  /**
   * 规则
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Rule
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTaskLinks返回参数结构体
 */
export interface ModifyTaskLinksResponse {
  /**
   * 成功或者失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskRunHistory请求参数结构体
 */
export interface DescribeTaskRunHistoryRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 检索条件
   */
  SearchCondition: InstanceSearchCondition
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 分页页码
   */
  PageNumber: number
}

/**
 * BatchMakeUpIntegrationTasks请求参数结构体
 */
export interface BatchMakeUpIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 补数据开始时间
   */
  StartTime: string
  /**
   * 补数据结束时间
   */
  EndTime: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 离线实例
 */
export interface OfflineInstance {
  /**
   * 创建账号sub uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUin?: string
  /**
   * 操作账号sub uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
  /**
   * 主账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * 账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * 项目Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * 任务Id
   */
  TaskId?: string
  /**
   * 数据时间
   */
  CurRunDate?: string
  /**
   * 下发时间
   */
  IssueId?: string
  /**
   * 下发资源组id，非传入项
注意：此字段可能返回 null，表示取不到有效值。
   */
  InlongTaskId?: string
  /**
   * 资源组
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup?: string
  /**
   * 任务类型(1 调试运行,2 调度执行)
   */
  TaskRunType?: number
  /**
   * 实例状态 EVENT_LISTENING|DEPENDENCE|BEFORE_ASPECT|ALLOCATED|LAUNCHED|KILL|SNAP_STATE_SAVING|ISSUED|RUNNING|AFTER_ASPECT|PENDING|KILLING|FINAL_STATE_SAVING|FAILED|KILL_FAILED| COMPLETED|EXPIRED|KILL_EXPIRED|DELETED
   */
  State?: string
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 最后更新时间
   */
  UpdateTime?: string
  /**
   * 唯一key
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
}

/**
 * BatchCreateTaskVersion使用，描述任务信息
 */
export interface BatchCreateTaskVersionDTO {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * VersionRemark
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionRemark?: string
  /**
   * 文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
}

/**
 * CreateTaskVersionDs请求参数结构体
 */
export interface CreateTaskVersionDsRequest {
  /**
   * <p>任务id</p>
   */
  Task: BatchCreateTaskVersionDTO
  /**
   * <p>是否需要校验父任务已经提交到调度</p>
   */
  NeedCheckParentSubmitted: boolean
  /**
   * <p>是否自动运行</p>
   */
  AutoRun: boolean
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * <p>告警方式:email-邮件;sms-短信;wecom-企业微信</p>
   */
  AlarmWays?: string
  /**
   * <p>告警对象:1-项目管理员，2-任务责任人</p>
   */
  AlarmRecipientTypes?: string
  /**
   * <p>是否需要校验循环依赖，默认为 true，如果使用了 CheckTaskCycleLink 和 CheckTaskCycleConfiguration 两个接口校验成功可以传 false，后台服务器不再做校验</p>
   */
  EnableCheckTaskCycleLink?: boolean
  /**
   * <p>是否需要补录中间实例</p>
   */
  EnableMakeUp?: boolean
  /**
   * <p>指定审批人列表</p>
   */
  AssignApprovalList?: Array<string>
  /**
   * <p>MAKEUP:补录缺失的实例;FORCE_SUCCESS:将缺失的实例置成功;SKIP:不处理，忽略缺失的实例</p>
   */
  MissingInstanceStrategy?: string
  /**
   * foreach 任务本次要提交的子任务ID。不传表示提交全部子任务（与历史行为一致）；空数组表示只提交父任务（start/end 恒定提交）
   */
  SelectedSonTaskIds?: Array<string>
}

/**
 * DeleteOfflineTask请求参数结构体
 */
export interface DeleteOfflineTaskRequest {
  /**
   * 操作者name
   */
  OperatorName: string
  /**
   * 项目/工作空间id
   */
  ProjectId: string
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 虚拟任务标记(跟之前调度接口保持一致默认false)
   */
  VirtualFlag: boolean
}

/**
 * 超时弱依赖配置
 */
export interface DependencyConfigTimeoutDTO {
  /**
   * 超时类型
WAIT_TOTAL_TIMEOUT 等待总时长

RUNNING_TIMEOUT 运行时长

WAIT_TIME_POINT_TIMEOUT 等待超过配置时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeoutType?: string
  /**
   * 超时时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeoutValue?: number
  /**
   * 固定时间点
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeoutPoint?: string
}

/**
 * 权重信息
 */
export interface WeightInfo {
  /**
   * 权重
   */
  Weight: number
  /**
   * 维度类型 1：准确性，2：唯一性，3：完整性，4：一致性，5：及时性，6：有效性
   */
  QualityDim: number
}

/**
 * DescribeDatabaseByName返回参数结构体
 */
export interface DescribeDatabaseByNameResponse {
  /**
   * 数据库信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseMeta?: DatabaseMeta
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseInfoList返回参数结构体
 */
export interface DescribeDatabaseInfoListResponse {
  /**
   * 数据库列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseInfo?: Array<DatabaseInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDsFolder返回参数结构体
 */
export interface ModifyDsFolderResponse {
  /**
   * true代表成功，false代表失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容详情
 */
export interface CommonContent {
  /**
   * 详情内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content: string
}

/**
 * DescribeTableScoreTrend返回参数结构体
 */
export interface DescribeTableScoreTrendResponse {
  /**
   * 表得分趋势
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: QualityScoreTrend
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyIntegrationNode请求参数结构体
 */
export interface ModifyIntegrationNodeRequest {
  /**
   * 集成节点信息
   */
  NodeInfo: IntegrationNodeInfo
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务类型 "201. stream, 202. offline"
   */
  TaskType?: number
  /**
   * 区分画布模式和表单 "1. 画布, 2. 表单"模式
   */
  TaskMode?: number
}

/**
 * ModifyMonitorStatus返回参数结构体
 */
export interface ModifyMonitorStatusResponse {
  /**
   * 监控状态修改成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRuleTemplatesByPage返回参数结构体
 */
export interface DescribeRuleTemplatesByPageResponse {
  /**
   * 结果
   */
  Data?: RuleTemplatePage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeFunctionKinds返回参数结构体
 */
export interface DescribeFunctionKindsResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Kinds?: Array<FunctionTypeOrKind>
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTemplateDimCount返回参数结构体
 */
export interface DescribeTemplateDimCountResponse {
  /**
   * 维度统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<DimensionCount>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据源云梯连接状态
 */
export interface DataSourceConnectStatus {
  /**
   * id
   */
  Id?: number
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 数据源id
   */
  DatasourceId?: string
  /**
   * 连接结果
   */
  ConnectResult?: number
  /**
   * 错误信息
   */
  ConnectError?: string
  /**
   * 时间戳
   */
  Timestamp?: number
}

/**
 * 下游任务列表
 */
export interface SuccessorTaskInfo {
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 所属工作流id
   */
  WorkflowId?: string
  /**
   * 任务名
   */
  TaskName?: string
  /**
   * 层级，0表示当前任务
   */
  Layer?: number
  /**
   * 任务状态
   */
  Status?: string
  /**
   * 任务类型，-1表示跨流任务
   */
  TaskTypeId?: number
  /**
   * 责任人
   */
  InCharge?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 所属工作流名称
   */
  WorkflowName?: string
  /**
   * 周期单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit?: string
  /**
   * 调度计划
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc?: string
  /**
   * 任务类型描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeDesc?: string
  /**
   * 当前用户对该资源的权限列表
CAN_MANAGE 有修改操作权限
NO_PERMISSION 无权限
   */
  Privileges?: Array<string>
}

/**
 * DescribeFunctionTypes请求参数结构体
 */
export type DescribeFunctionTypesRequest = null

/**
 * 维度统计业务视图
 */
export interface DimensionCount {
  /**
   * 维度类型1：准确性，2：唯一性，3：完整性，4：一致性，5：及时性，6：有效性
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  DimType?: number
  /**
   * 统计值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * 维度类型1：准确性，2：唯一性，3：完整性，4：一致性，5：及时性，6：有效性
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityDim?: number
}

/**
 * aiops基础信息
 */
export interface AttributeItemDTO {
  /**
   * key
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * value
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * DeleteLink请求参数结构体
 */
export interface DeleteLinkRequest {
  /**
   * 当前项目Id
   */
  ProjectId: string
  /**
   * 边的源节点
   */
  TaskFrom: string
  /**
   * 边的目标节点
   */
  TaskTo: string
  /**
   * 当前工作流Id
   */
  WorkflowId: string
  /**
   * 边Id
   */
  Id: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
}

/**
 * DescribeInstanceLog返回参数结构体
 */
export interface DescribeInstanceLogResponse {
  /**
   * 返回结果
   */
  Data?: string
  /**
   * 返回结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceLogInfo?: IntegrationInstanceLog
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改审批单状态
 */
export interface ApproveModify {
  /**
   * 审批单id
   */
  ApproveId: string
  /**
   * 是否修改成功
   */
  Success: boolean
}

/**
 * DescribeOpsMakePlanTasks返回参数结构体
 */
export interface DescribeOpsMakePlanTasksResponse {
  /**
   * 补录计划任务分页查询结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: MakePlanTaskOpsDtoCollection
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetOfflineInstanceList请求参数结构体
 */
export interface GetOfflineInstanceListRequest {
  /**
   * 第几页
   */
  PageIndex: string
  /**
   * 每页几条
   */
  PageSize: number
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 无
   */
  SearchCondition?: SearchCondition
}

/**
 * DescribeDataAssets请求参数结构体
 */
export interface DescribeDataAssetsRequest {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 过滤字段名称
Name 取值如下
      keyword 搜索关键字
      bizCatalogIds 表示目录分类取值
      DataAssetType 数据资产类型枚举取值：ALL-全部类型、TABLE-数据表
      DatasourceType 数据源类型
      datasourceIds 数据源ID列表
      DatabaseName 数据库名称
      InCharge 负责人
      ProjectId 项目ID
      Label 标签
      ProjectId 数据资产归属的项目ID
      AssetLevel 等级 取值：ALL-全部，40-核心，30-重要，20-一般，10-临时
      OwnerMe 我负责的
      PermissionMe 我有权限的
      MyFavorite 我收藏的
   */
  Filters?: Array<Filter>
  /**
   * 排序字段列表
取值：
     Name： Table-按表名，LikeCount-按热度
     Direction： ASC, DESC
   */
  OrderFields?: Array<OrderField>
  /**
   * 页码，配合pageSize使用
   */
  PageNumber?: number
  /**
   * 每页数目，配合pageNumber使用
   */
  PageSize?: number
}

/**
 * ModifyMonitorStatus请求参数结构体
 */
export interface ModifyMonitorStatusRequest {
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 监控是否开启：0-关闭，1-开启
   */
  MonitorStatus?: boolean
}

/**
 * DescribeColumnLineage返回参数结构体
 */
export interface DescribeColumnLineageResponse {
  /**
   * 字段血缘信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnAggregationLineage?: ColumnAggregationLineage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集成离线任务实例信息
 */
export interface SchedulerTaskInstanceInfo {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 实例运行时间
   */
  CurRunDate: string
}

/**
 * DescribeIntegrationTask请求参数结构体
 */
export interface DescribeIntegrationTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
  /**
   * <p>项目id</p>
   */
  ProjectId: string
  /**
   * <p>任务类型，201: 实时集成任务,   202：离线集成任务，不传默认值为201 实时任务类型</p>
   */
  TaskType?: number
  /**
   * <p>提交版本号</p>
   */
  InstanceVersion?: number
  /**
   * <p>额外参数</p>
   */
  ExtConfig?: Array<RecordField>
}

/**
 * DescribeParentTask返回参数结构体
 */
export interface DescribeParentTaskResponse {
  /**
   * 任务详情1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<DependencyConfigDsDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DiagnoseRep
 */
export interface DiagnoseRep {
  /**
   * 诊断信息内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: Content
  /**
   * 诊断结果相关信息列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Table?: Table
}

/**
 * DescribeWorkflowListByProjectId返回参数结构体
 */
export interface DescribeWorkflowListByProjectIdResponse {
  /**
   * 根据项目id获取项目下所有工作流列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<WorkflowCanvasOpsDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteFilePath请求参数结构体
 */
export interface DeleteFilePathRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 资源ID
   */
  ResourceIds: Array<string>
  /**
   * 使用状态
- true
- false
   */
  UseStatus: string
  /**
   * 文件路径
   */
  FilePaths?: Array<string>
}

/**
 * 工作流调度详情
 */
export interface WorkflowSchedulerOpsDto {
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 延迟时间, unit=minute
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime?: number
  /**
   * 启动时间,unit=minute
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartupTime?: number
  /**
   * 任务自依赖类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfDepend?: string
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 指定运行时间, 指定时间：如周一：1
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * 调度周期类型，时间单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * 调度周期，间隔步长 unit=minute
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * 调度cron表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression?: string
  /**
   * 执行时间左闭区间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime?: string
  /**
   * 执行时间右闭区间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime?: string
  /**
   * 任务实例初始化策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceInitStrategy?: string
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流自依赖
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyWorkflow?: string
  /**
   * 调度计划释义
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc?: string
  /**
   * 工作流首次提交时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstSubmitTime?: string
  /**
   * 工作流最近提交时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestSubmitTime?: string
}

/**
 * DescribeRulesByPage请求参数结构体
 */
export interface DescribeRulesByPageRequest {
  /**
   * 分页序号
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * AlarmExtVO信息
 */
export interface AlarmExtDsVO {
  /**
   * 告警策略ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmId?: string
  /**
   * 扩展字段key
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropName?: string
  /**
   * 扩展字段value
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropValue?: string
  /**
   * 告警创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
}

/**
 * DescribeTopTableStat返回参数结构体
 */
export interface DescribeTopTableStatResponse {
  /**
   * 结果
   */
  Data?: TopTableStat
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDataServicePublishedApiDetail请求参数结构体
 */
export interface DescribeDataServicePublishedApiDetailRequest {
  /**
   * 服务Id
   */
  Id: string
  /**
   * 项目ID
   */
  ProjectId: string
}

/**
 * DescribeTaskTableMetricOverview请求参数结构体
 */
export interface DescribeTaskTableMetricOverviewRequest {
  /**
   * 任务TaskId
   */
  TaskId: string
  /**
   * 来源类型，支持枚举： SOURCE、SINK
   */
  NodeType: string
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 页大小
   */
  PageSize: number
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务类型：201. stream, 202. offline，当前只支持实时201
   */
  TaskType?: number
  /**
   * 根据SchemaName来模糊搜索
   */
  Filters?: Array<Filter>
  /**
   * 排序
   */
  OrderFields?: Array<OrderFields>
}

/**
 * 列血缘节点
 */
export interface ColumnLineage {
  /**
   * 数据源id
   */
  DatasourceId: string
  /**
   * database 名称
   */
  DatabaseName: string
  /**
   * 表名称
   */
  TableName: string
  /**
   * 列名称
   */
  ColumnName: string
  /**
   * catalog 名称
   */
  CatalogName?: string
  /**
   * schema 名称
   */
  SchemaName?: string
  /**
   * 扩展参数
   */
  ExtParams?: Array<ExtParam>
  /**
   * 表类型
   */
  TableType?: string
  /**
   * 列类型
   */
  ColumnType?: string
}

/**
 * DescribeDataSourceList请求参数结构体
 */
export interface DescribeDataSourceListRequest {
  /**
   * <p>页码</p>
   */
  PageNumber?: number
  /**
   * <p>返回数量</p>
   */
  PageSize?: number
  /**
   * <p>排序配置</p>
   */
  OrderFields?: Array<OrderField>
  /**
   * <p>可选过滤条件，Filter可选配置(参考): &quot;Name&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;数据源名称&quot; }, &quot;Type&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;类型&quot; }, &quot;ClusterId&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;集群id&quot; }, &quot;CategoryId&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;分类，项目或空间id&quot; }</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>项目ID</p>
   */
  ProjectId?: string
}

/**
 * 上游节点字段信息
 */
export interface SourceFieldInfo {
  /**
   * 字段名称
   */
  FieldName?: string
  /**
   * 字段类型
   */
  FieldType?: string
  /**
   * 字段别名
   */
  Alias?: string
  /**
   * 字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
}

/**
 * GetTaskInstance请求参数结构体
 */
export interface GetTaskInstanceRequest {
  /**
   * **项目ID**
   */
  ProjectId: string
  /**
   * **实例唯一标识**
   */
  InstanceKey: string
  /**
   * **时区**
timeZone, 默认UTC+8
   */
  ScheduleTimeZone?: string
}

/**
 * DeleteDsFolder请求参数结构体
 */
export interface DeleteDsFolderRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 文件夹ID
   */
  FolderId: string
}

/**
 * 函数类型或函数分类
 */
export interface FunctionTypeOrKind {
  /**
   * 名称
   */
  Name?: string
  /**
   * 函数分类英文名
   */
  ZhName?: string
  /**
   * 函数分类中文名
   */
  EnName?: string
}

/**
 * SaveCustomFunction返回参数结构体
 */
export interface SaveCustomFunctionResponse {
  /**
   * 函数唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionId?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Task Link 信息
 */
export interface TaskLinkDsDTO {
  /**
   * TaskTo信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTo?: string
  /**
   * TaskFrom信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFrom?: string
  /**
   * LinkType信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkType?: string
  /**
   * key
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkKey?: string
  /**
   * LinkId信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 父子任务之间的依赖关系
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkDependencyType?: string
  /**
   * 父子任务之间依赖偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset?: number
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 实体任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealFromTaskId?: string
  /**
   * 实体任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealFromTaskName?: string
  /**
   * 实体任务所属工作流
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealFromWorkflowId?: string
  /**
   * 实体任务所属工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealFromWorkflowName?: string
  /**
   * 实体任务所属项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealProjectId?: string
  /**
   * 实体任务所属项目标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealProjectIdent?: string
  /**
   * 实体任务所属项目名
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealProjectName?: string
  /**
   * 曲线类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurveType?: string
}

/**
 * 最近一次的操作信息
 */
export interface LastOperateInfo {
  /**
   * <p>任务事件</p>
   */
  TaskEvent?: string
  /**
   * <p>操作ID</p>
   */
  OperateId?: string
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * <p>创建时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatedTime?: string
}

/**
 * 任务提交记录
 */
export interface AdhocRecord {
  /**
   * 任务提交记录id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 脚本内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContent?: string
  /**
   * 任务提交时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 任务状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
}

/**
 * DescribeDataServicePublishedApiList返回参数结构体
 */
export interface DescribeDataServicePublishedApiListResponse {
  /**
   * 总条数
   */
  TotalCount?: number
  /**
   * 服务列表
   */
  DataSet?: Array<DescribeDataServicePublishedApiListResp>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TriggerDsEvent返回参数结构体
 */
export interface TriggerDsEventResponse {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchOpsDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 事件连续时间实例信息
 */
export interface EventBatchCaseDTO {
  /**
   * 事件实例id
   */
  CaseId?: string
  /**
   * 事件名
   */
  Name?: string
  /**
   * 事件触发起始时间
   */
  StartDimension?: string
  /**
   * 创建时间
   */
  CreationTs?: string
  /**
   * 消费者id
   */
  ConsumerId?: string
  /**
   * 描述信息
   */
  Description?: string
  /**
   * 事件触发结束时间
   */
  EndDimension?: string
  /**
   * 事件周期
   */
  EventSubType?: string
}

/**
 * CreateTask请求参数结构体
 */
export interface CreateTaskRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 任务名
   */
  TaskName: string
  /**
   * 26离线同步，30Python，31PySpark，32DLC，33Impala，34Hive SQL，35Shell，36Spark SQL，39Spark，40TCHouse-P，92MapReduce
   */
  TaskType: number
  /**
   * 扩展属性
   */
  TaskExt?: Array<TaskExtInfo>
}

/**
 * DescribeDatabaseMetas请求参数结构体
 */
export interface DescribeDatabaseMetasRequest {
  /**
   * 过滤字段，projectIds/msTypes/createTime/modifiedTime
   */
  Filters?: Array<Filter>
  /**
   * 排序字段，如name
   */
  OrderFields?: Array<OrderField>
  /**
   * pagesize
   */
  PageSize?: number
  /**
   * pageNumber
   */
  PageNumber?: number
}

/**
 * 表字段信息
 */
export interface SearchColumnDocVO {
  /**
   * 字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 字段中文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChineseName?: string
  /**
   * 字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 字段类型长度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Length?: number
  /**
   * 字段类型精度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Precision?: number
  /**
   * 字段类型scale
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scale?: number
  /**
   * 字段默认值
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue?: string
  /**
   * 字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 字段的顺序
注意：此字段可能返回 null，表示取不到有效值。
   */
  Position?: number
  /**
   * 是否为分区字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartition?: boolean
  /**
   * 列上的索引类型 主键: PRI,唯一索引: UNI,一般索引: MUL
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnKey?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * 字段使用说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  Specification?: string
}

/**
 * 简单Task信息
 */
export interface SimpleTaskInfo {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 任务名
   */
  TaskName: string
}

/**
 * DescribeIntegrationStatisticsRecordsTrend请求参数结构体
 */
export interface DescribeIntegrationStatisticsRecordsTrendRequest {
  /**
   * 任务类型（实时：201，离线：202）
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 查询日期
   */
  QueryDate?: string
}

/**
 * DescribeRealTimeTaskInstanceNodeInfo请求参数结构体
 */
export interface DescribeRealTimeTaskInstanceNodeInfoRequest {
  /**
   * 实时任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 数据地图-数据类目信息
 */
export interface BizCatalogsInfo {
  /**
   * 应用id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId: string
  /**
   * 类目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * 类目层级
注意：此字段可能返回 null，表示取不到有效值。
   */
  Level: number
  /**
   * 类目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 上级类目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId: number
  /**
   * 类目顺序
注意：此字段可能返回 null，表示取不到有效值。
   */
  Position: number
  /**
   * 类目名称英文
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameEn?: string
}

/**
 * 分页数据集
 */
export interface TaskCollectionParamDTO {
  /**
   * 总数据条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TaskFormParams>
}

/**
 * DescribeDependTaskLists返回参数结构体
 */
export interface DescribeDependTaskListsResponse {
  /**
   * 删除结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<TaskOpsDto>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目信息
 */
export interface BaseProject {
  /**
   * 项目标识，英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName: string
  /**
   * 项目显示名称，可以为中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName: string
  /**
   * 地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region: string
  /**
   * 项目的所在租户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 项目状态：0：禁用，1：启用，-3:禁用中，2：启用中
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 项目类型，SIMPLE：简单模式 STANDARD：标准模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   * 项目调度模式，task：任务模式 workflow：工作流模式
   */
  ScheduleMode?: string
}

/**
 * ModifyDataSource请求参数结构体
 */
export interface ModifyDataSourceRequest {
  /**
   * 数据源名称，在相同SpaceName下，数据源名称不能为空
   */
  Name: string
  /**
   * 数据源类别：绑定引擎、绑定数据库
   */
  Category: string
  /**
   * 数据源类型:枚举值
   */
  Type: string
  /**
   * 数据源ID
   */
  ID?: number
  /**
   * 业务侧数据源的配置信息扩展
   */
  BizParams?: string
  /**
   * 数据源的配置信息，以JSON KV存储，根据每个数据源类型不同，而KV存储信息不同
   */
  Params?: string
  /**
   * 数据源描述信息
   */
  Description?: string
  /**
   * 数据源展示名，为了可视化查看
   */
  Display?: string
  /**
   * 若数据源列表为绑定数据库，则为db名称
   */
  DatabaseName?: string
  /**
   * 数据源引擎的实例ID，如CDB实例ID
   */
  Instance?: string
  /**
   * 数据源数据源的可见性，1为可见、0为不可见。默认为1
   */
  Status?: number
  /**
   * 数据源所属的业务空间名称
   */
  ClusterId?: string
  /**
   * 是否采集
   */
  Collect?: string
  /**
   * 项目id
   */
  OwnerProjectId?: string
  /**
   * 项目名称
   */
  OwnerProjectName?: string
  /**
   * 项目中文名
   */
  OwnerProjectIdent?: string
  /**
   * cos bucket
   */
  COSBucket?: string
  /**
   * cos region
   */
  COSRegion?: string
  /**
   * 操作项目id
   */
  ProjectId?: string
  /**
   * 数据源开发环境配置
   */
  DevelopmentParams?: string
}

/**
 * CreateHiveTable返回参数结构体
 */
export interface CreateHiveTableResponse {
  /**
   * 建表是否成功
   */
  IsSuccess?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RuleTemplatePage 结果
 */
export interface RuleTemplatePage {
  /**
   * 记录数
   */
  TotalCount: number
  /**
   * 模版列表
   */
  Items: Array<RuleTemplate>
}

/**
 * ModifyDataSource返回参数结构体
 */
export interface ModifyDataSourceResponse {
  /**
   * 是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 值班表列表
 */
export interface DutyScheduleData {
  /**
   * 值班表Id
   */
  Id: number
  /**
   * 值班表名称
   */
  Name: string
  /**
   * 创建人
   */
  Creator: string
}

/**
 * DescribeTaskByStatusReport返回参数结构体
 */
export interface DescribeTaskByStatusReportResponse {
  /**
   * 任务上报趋势指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<TaskByStatus>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDimensionWeight请求参数结构体
 */
export interface ModifyDimensionWeightRequest {
  /**
   * 权重信息列表
   */
  WeightInfoList: Array<WeightInfo>
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否重刷历史数据
   */
  Refresh: boolean
}

/**
 * 补录计划日期范围
 */
export interface CreateMakeDatetimeInfo {
  /**
   * 开始日期
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartDate?: string
  /**
   * 结束日期
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndDate?: string
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
}

/**
 * 执行资源包额外信息
 */
export interface ExecutorResourcePackageExtInfo {
  /**
   * 集成资源组：InLong集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InlongGroupId?: string
  /**
   * 集成资源组：oceanus集群id
注意：此字段可能返回 null，表示取不到有效值。
   */
  OceanusClusterId?: string
  /**
   * 计费相关：产品资源id列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductResourceIdList?: Array<string>
  /**
   * 当前资源包对应订单是否发货成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  BillingSuccess?: boolean
  /**
   * apigw服务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApigwServiceId?: string
  /**
   * apigw服务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApigwServiceName?: string
  /**
   * 数据集成相关：dataProxy配置规格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxySpec?: number
  /**
   * dataProxy数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyNum?: number
  /**
   * dataProxy状态，同ExecutorGroupStatus
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataProxyStatus?: number
  /**
   * inlongManager地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  InLongManagerUrl?: string
  /**
   * inlong版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  InLongVersion?: string
  /**
   * 私有化资源组相关: 执行及机器ip列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorMachineIpList?: string
}

/**
 * 实例查询类型
 */
export interface InstanceApiOpsRequest {
  /**
   * 单个查询条件
   */
  Instance?: InstanceOpsDto
  /**
   * 排序字段，目前包含：重试次数，实例数据时间，运行耗时
   */
  SortCol?: string
  /**
   * 任务id列表
   */
  TaskIdList?: Array<string>
  /**
   * 按照taskName模糊查询
   */
  TaskNameList?: Array<string>
  /**
   * 文件夹列表
   */
  FolderList?: Array<string>
  /**
   * 升序或者降序
   */
  Sort?: string
  /**
   * 实例状态列表
   */
  StateList?: Array<number | bigint>
  /**
   * 实例类型列表
   */
  TaskTypeList?: Array<number | bigint>
  /**
   * 周期类型
   */
  CycleList?: Array<string>
  /**
   * 责任人
   */
  OwnerList?: Array<string>
  /**
   * 数据时间
   */
  DateFrom?: string
  /**
   * 数据时间
   */
  DateTo?: string
  /**
   * 实例入库时间
   */
  CreateTimeFrom?: string
  /**
   * 实例入库时间
   */
  CreateTimeTo?: string
  /**
   *  开始执行时间
   */
  StartFrom?: string
  /**
   *  开始执行时间
   */
  StartTo?: string
  /**
   * 所属工作流
   */
  WorkflowIdList?: Array<string>
  /**
   * 按照workflowName模糊查询
   */
  WorkflowNameList?: Array<string>
  /**
   * 关键字模糊查询
   */
  Keyword?: string
  /**
   * searchColumns是搜索的字段名列表
   */
  SearchColumns?: Array<string>
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 限制
   */
  Limit?: number
  /**
   * 任务类型映射关系, 存储任务类型id和任务类型描述信息
   */
  TaskTypeMap?: Array<TaskTypeMap>
  /**
   * 0 补录类型 1 周期实例 2 非周期实例
   */
  InstanceType?: string
  /**
   * 是否dag
   */
  DagDeal?: boolean
  /**
   *  1 父实例 2 子实例
   */
  DagType?: string
  /**
   * 1 自依赖 2 任务依赖  3 所有依赖
   */
  DagDependent?: string
  /**
   * dag深度 默认为1，取值 1-6
   */
  DagDepth?: number
  /**
   * 租户id
   */
  TenantId?: string
  /**
   * 根据当前数据时间或者是下一个数据时间查询, 默认当前数据时间
   */
  DataTimeCycle?: string
  /**
   * 资源组id,多个资源组id用英文逗号分隔
   */
  ExecutorGroupIdList?: Array<string>
  /**
   * true 只过滤重跑过的实例，false 忽略此过滤条件，结果集过滤条件中不包括是否重跑
   */
  OnlyRerun?: boolean
  /**
   * 时区
   */
  ScheduleTimeZone?: string
  /**
   * 计划调度时间
   */
  ScheduleTimeFrom?: string
  /**
   * 计划调度时间
   */
  ScheduleTimeTo?: string
  /**
   * 任务优先级过滤实例列表
   */
  RunPriorityList?: Array<number | bigint>
  /**
   * 实例调度周期筛选
   */
  InstanceCycleType?: Array<string>
}

/**
 * CreateCodeTemplate返回参数结构体
 */
export interface CreateCodeTemplateResponse {
  /**
   * 模版id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskLockStatus返回参数结构体
 */
export interface DescribeTaskLockStatusResponse {
  /**
   * 任务锁状态信息
   */
  TaskLockStatus?: TaskLockStatus
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 上报任务信息
 */
export interface ReportTaskListInfo {
  /**
   * 任务列表详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows?: Array<TaskInfoVo>
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNum?: number
  /**
   * 每页条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 总记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber?: number
}

/**
 * RemoveWorkflowDs请求参数结构体
 */
export interface RemoveWorkflowDsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 工作流ID
   */
  WorkflowId: string
  /**
   * 是否删除脚本
   */
  DeleteScript?: string
  /**
   * 删除是否通知下游
   */
  OperateIsInform?: string
  /**
   * 是否终止进行中的任务
   */
  DeleteMode?: string
}

/**
 * BatchKillIntegrationTaskInstances请求参数结构体
 */
export interface BatchKillIntegrationTaskInstancesRequest {
  /**
   * 实例信息
   */
  Instances: Array<SchedulerTaskInstanceInfo>
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DeleteTaskDs请求参数结构体
 */
export interface DeleteTaskDsRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 是否删除脚本
true：删除
false：不删除
不传默认false
   */
  DeleteScript?: boolean
  /**
   * 任务操作是否消息通知下游任务责任人true：通知
false：不通知
不传默认false
   */
  OperateInform?: boolean
  /**
   * 任务ID
和VirtualTaskId选填一个
   */
  TaskId?: string
  /**
   * 虚拟任务id
和TaskId选填一个

   */
  VirtualTaskId?: string
  /**
   * 虚拟任务标记
true：是虚拟任务
false：不是虚拟任务
不传默认false
   */
  VirtualFlag?: boolean
  /**
   * 任务删除方式
true：不针对下游任务实例进行强制失败
false：针对下游任务实例进行强制失败
不传默认false

   */
  DeleteMode?: boolean
}

/**
 * DescribeInstanceLogList请求参数结构体
 */
export interface DescribeInstanceLogListRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 数据时间
   */
  CurRunDate: string
}

/**
 * BatchStopOpsTasks返回参数结构体
 */
export interface BatchStopOpsTasksResponse {
  /**
   * 返回批量操作成功个数、失败个数、操作总数
   */
  Data?: BatchOperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例日志信息详情
 */
export interface InstanceLogInfoOpsDto {
  /**
   * <p>实例运行日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogInfo?: string
  /**
   * <p>实例运行提交的yarn日志地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  YarnLogInfo?: Array<string>
  /**
   * <p>实例运行产生的datax日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLogInfo?: string
  /**
   * <p>第三方任务运行日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThirdTaskRunLogInfo?: string
  /**
   * <p>第三方任务日志链接描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThirdTaskLogUrlDesc?: string
  /**
   * <p>日志行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LineCount?: number
  /**
   * <p>统一执行平台日志分页查询参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtInfo?: string
  /**
   * <p>日志分页查询，是否最后一页</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsEnd?: boolean
  /**
   * <p>文件大小</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSize?: string
  /**
   * <p>日志匹配节点信息</p>
   */
  MatchedBrokerIp?: string
  /**
   * <p>执行平台通用协议</p>
   */
  ExecutionExtendedProps?: Array<PairDto>
  /**
   * <p>日志诊断规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  LogDiagnosisRules?: LogDiagnosisRules
}

/**
 * DeleteFilePath返回参数结构体
 */
export interface DeleteFilePathResponse {
  /**
   * 文件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserFileList?: Array<UserFileInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表评分统计信息
 */
export interface TableScoreStatisticsInfo {
  /**
   * 等级 1、2、3、4、5
注意：此字段可能返回 null，表示取不到有效值。
   */
  Level: number
  /**
   * 占比
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scale: number
  /**
   * 表数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNumber: number
}

/**
 * DescribeDatabaseMeta请求参数结构体
 */
export interface DescribeDatabaseMetaRequest {
  /**
   * 数据源唯一Id
   */
  DatabaseId: string
}

/**
 * 错误处理结果信息
 */
export interface FailMessage {
  /**
   * 数据唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
}

/**
 * DescribeTableSelect返回参数结构体
 */
export interface DescribeTableSelectResponse {
  /**
   * 表的select语句
注意：此字段可能返回 null，表示取不到有效值。
   */
  Select?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunRerunScheduleInstances返回参数结构体
 */
export interface RunRerunScheduleInstancesResponse {
  /**
   * 结果
   */
  Data?: BatchOperateResultOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目扩展信息
 */
export interface WorkspaceExt {
  /**
   * 2670965482618679296
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * metrics
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * json
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * 依赖配置
 */
export interface DependencyConfig {
  /**
   * 周期运行依赖配置： HOUR,DAY,WEEK,MONTH,YEAR,CRONTAB,MINUTE,RANGE_DAY,RANGE_HOUR,RANGE_MINUTE,LIST_DAY,LIST_HOUR,LIST_MINUTE;
   */
  DependConfType: string
  /**
   * 依赖配置从属周期类型，CURRENT_HOUR，PREVIOUS_HOUR，CURRENT_DAY，PREVIOUS_DAY，PREVIOUS_WEEK，PREVIOUS_FRIDAY，PREVIOUS_WEEKEND，CURRENT_MONTH，PREVIOUS_MONTH，PREVIOUS_END_OF_MONTH，PREVIOUS_BEGIN_OF_MONTH，ALL_MONTH_OF_YEAR，ALL_DAY_OF_YEAR，CURRENT_YEAR，CURRENT，CURRENT_MINUTE，PREVIOUS_MINUTE_CYCLE，PREVIOUS_HOUR_CYCLE
   */
  SubordinateCyclicType: string
  /**
   * WAITING，等待（默认策略）EXECUTING:执行
   */
  DependencyStrategy: string
  /**
   * 父任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentTask?: TaskInnerInfo
  /**
   * 子任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SonTask?: TaskInnerInfo
  /**
   * 偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset?: string
}

/**
 * RobAndLockIntegrationTask请求参数结构体
 */
export interface RobAndLockIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务类型：201. stream,   202. offline
   */
  TaskType: number
}

/**
 * DescribeRealViewDatabasePage请求参数结构体
 */
export interface DescribeRealViewDatabasePageRequest {
  /**
   * 数据源ID
   */
  DatasourceId: number
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 排序字段类型：ASC/DESC
   */
  Asc?: boolean
  /**
   * 指定数据源链接方式，如hive jdbc或者metastore client
   */
  ConnectionType?: string
  /**
   * Keyword过滤
   */
  Keyword?: string
  /**
   * 【分页参数】页码
   */
  PageNumber?: number
  /**
   * 【分页参数】分页大小
   */
  PageSize?: number
  /**
   * 资源组ID
   */
  ResourceGroupId?: string
  /**
   * 资源组类型
   */
  ResourceType?: number
  /**
   * Sort
   */
  Sort?: string
  /**
   * catalog名称
   */
  CatalogName?: string
}

/**
 * GetPaginationTaskScript请求参数结构体
 */
export interface GetPaginationTaskScriptRequest {
  /**
   * 项目编号
   */
  ProjectId: string
  /**
   * 任务编号
   */
  TaskId: string
  /**
   * 页码（从1开始）
   */
  PageNum?: number
}

/**
 * 实例日志内容
 */
export interface InstanceLogVO {
  /**
   * 实例唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceKey?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * **实例状态**

- [0] 表示 等待事件
- [12] 表示 等待上游
- [6, 7, 9, 10, 18] 表示 等待运行
- [1, 19, 22] 表示 运行中
- [21] 表示 跳过运行
- [3] 表示 失败重试
- [8, 4, 5, 13] 表示 失败
- [2] 表示 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceState?: number
  /**
   * **实例运行触发类型**

- RERUN 表示重跑
- ADDITION 表示补录
- PERIODIC 表示周期
- APERIODIC 表示非周期
- RERUN_SKIP_RUN 表示重跑 - 空跑
- ADDITION_SKIP_RUN 表示补录 - 空跑
- PERIODIC_SKIP_RUN 表示周期 - 空跑
- APERIODIC_SKIP_RUN 表示非周期 - 空跑
- MANUAL_TRIGGER 表示手动触发
- RERUN_MANUAL_TRIGGER 表示手动触发 - 重跑
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunType?: string
  /**
   * 开始运行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 运行完成时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * **运行代码内容**
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeInfo?: string
  /**
   * **运行代码文件大小**
单位KB
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeFileSize?: string
  /**
   * 日志所在节点信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * **日志内容**
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogInfo?: string
  /**
   * **日志文件大小**
单位KB
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogFileSize?: string
  /**
   * **本次查询返回的日志行数**
注意：此字段可能返回 null，表示取不到有效值。
   */
  LineCount?: number
  /**
   * **分页查询日志时使用，无具体业务含义**

第一次查询时值为null 
第二次及以后查询时使用上一次查询返回信息中的ExtInfo字段值即可
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtInfo?: string
  /**
   * 日志分页查询，是否最后一页
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsEnd?: boolean
}

/**
 * ModifyTaskInfo返回参数结构体
 */
export interface ModifyTaskInfoResponse {
  /**
   * 执行结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据监测情况结果
 */
export interface DataCheckStat {
  /**
   * 表总数
   */
  TableTotal: number
  /**
   * 字段总数
   */
  ColumnTotal: number
  /**
   * 表配置检测数
   */
  TableConfig: number
  /**
   * 字段配置检测数
   */
  ColumnConfig: number
  /**
   * 表实际检测数
   */
  TableExec: number
  /**
   * 字段实际检测数
   */
  ColumnExec: number
}

/**
 * CreateRule请求参数结构体
 */
export interface CreateRuleRequest {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 规则组Id
   */
  RuleGroupId?: number
  /**
   * 规则名称
   */
  Name?: string
  /**
   * 数据表ID
   */
  TableId?: string
  /**
   * 规则模板列表
   */
  RuleTemplateId?: number
  /**
   * 规则类型：1-系统模版，2-自定义模版，3-自定义SQL
   */
  Type?: number
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
   */
  QualityDim?: number
  /**
   * 源字段详细类型，int、string
   */
  SourceObjectDataTypeName?: string
  /**
   * 源字段名称
   */
  SourceObjectValue?: string
  /**
   * 检测范围类型：1-全表，2-条件扫描
   */
  ConditionType?: number
  /**
   * 条件扫描WHERE条件表达式
   */
  ConditionExpression?: string
  /**
   * 自定义SQL
   */
  CustomSql?: string
  /**
   * 报警触发条件
   */
  CompareRule?: CompareRule
  /**
   * 告警级别：1-低，2-中，3-高
   */
  AlarmLevel?: number
  /**
   * 规则描述
   */
  Description?: string
  /**
   * 数据源Id
   */
  DatasourceId?: string
  /**
   * 数据库Id
   */
  DatabaseId?: string
  /**
   * 目标库Id
   */
  TargetDatabaseId?: string
  /**
   * 目标表Id
   */
  TargetTableId?: string
  /**
   * 目标过滤条件表达式
   */
  TargetConditionExpr?: string
  /**
   * 源字段与目标字段关联条件on表达式
   */
  RelConditionExpr?: string
  /**
   * 自定义模版sql表达式字段替换参数
   */
  FieldConfig?: RuleFieldConfig
  /**
   * 目标字段名称  CITY
   */
  TargetObjectValue?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
   */
  SourceEngineTypes?: Array<number | bigint>
}

/**
 * 集成节点schema
 */
export interface IntegrationNodeSchema {
  /**
   * schema id 随机唯一
   */
  Id: string
  /**
   * schema名称
   */
  Name: string
  /**
   * schema类型
   */
  Type: string
  /**
   * schema值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * schema拓展属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<RecordField>
  /**
   * schema别名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alias?: string
  /**
   * 字段备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * category
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
}

/**
 * DescribeColumnsMeta返回参数结构体
 */
export interface DescribeColumnsMetaResponse {
  /**
   * 分页返回的
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnMetaSet?: Array<ColumnMeta>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRuleExecResults返回参数结构体
 */
export interface DescribeRuleExecResultsResponse {
  /**
   * 规则执行结果列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleExecResultPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 质量评分趋势
 */
export interface QualityScoreTrend {
  /**
   * 周期平均分
注意：此字段可能返回 null，表示取不到有效值。
   */
  AverageScore: number
  /**
   * 日评分列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DailyScoreList: Array<DailyScoreInfo>
}

/**
 * 规则模版
 */
export interface RuleTemplate {
  /**
   * 规则模版ID
   */
  RuleTemplateId?: number
  /**
   * 规则模版名称
   */
  Name?: string
  /**
   * 规则模版描述
   */
  Description?: string
  /**
   * 模版类型：1-系统模版，2-用户自定义模版
   */
  Type?: number
  /**
   * 源数据对象类型：1-常量，2-离线表级，3-离线字段级别
   */
  SourceObjectType?: number
  /**
   * 规则适用的源数据对象类型（1：数值，2：字符串）
   */
  SourceObjectDataType?: number
  /**
   * 规则模版源侧内容，区分引擎，JSON 结构
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceContent?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceEngineTypes?: Array<number | bigint>
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityDim?: number
  /**
   * 规则支持的比较方式类型（1：固定值比较，大于、小于，大于等于等 2：波动值比较，绝对值、上升、下降）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareType?: number
  /**
   * 引用次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  CitationCount?: number
  /**
   * 创建人id
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: number
  /**
   * 创建人昵称
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * 更新时间yyyy-MM-dd HH:mm:ss
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 是否添加where参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WhereFlag?: boolean
  /**
   * 是否关联多个库表
注意：此字段可能返回 null，表示取不到有效值。
   */
  MultiSourceFlag?: boolean
  /**
   * 自定义模板SQL表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlExpression?: string
  /**
   * 模版子维度，0.父维度类型,1.一致性: 枚举范围一致性,2.一致性：数值范围一致性,3.一致性：字段数据相关性
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubQualityDim?: number
  /**
   * sql表达式解析对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResolvedSqlExpression?: SqlExpression
  /**
   * 支持的数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceTypes?: Array<number | bigint>
  /**
   * 创建人IdStr
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserIdStr?: string
}

/**
 * DeleteFile返回参数结构体
 */
export interface DeleteFileResponse {
  /**
   * 删除结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeIntegrationTask请求参数结构体
 */
export interface ResumeIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件类型(START, STOP, SUSPEND, RESUME, COMMIT, TIMESTAMP)
   */
  Event?: string
  /**
   * 额外参数
   */
  ExtConfig?: Array<RecordField>
  /**
   * 前端操作类型描述
   */
  EventDesc?: string
}

/**
 * DeleteCodeTemplate返回参数结构体
 */
export interface DeleteCodeTemplateResponse {
  /**
   * 是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TriggerDsEvent请求参数结构体
 */
export interface TriggerDsEventRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件实例信息
   */
  EventCaseList?: Array<EventCaseDTO>
  /**
   * 事件实例信息(连续时间)
   */
  EventBatchCaseList?: Array<EventBatchCaseDTO>
  /**
   * 触发时区
   */
  ScheduleTimeZone?: string
}

/**
 * 查询任务绑定的事件的响应
 */
export interface DescribeRelatedTasksByTaskIdResp {
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 单页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 任务直接关联的上下游任务列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedTaskList?: Array<RelatedTask>
}

/**
 * DescribePendingSubmitTaskList请求参数结构体
 */
export interface DescribePendingSubmitTaskListRequest {
  /**
   * 项目编号
   */
  ProjectId: string
  /**
   * 工作流编号
   */
  WorkflowId?: string
  /**
   * 任务编号列表
   */
  TaskIdList?: Array<string>
}

/**
 * ReportTaskLineage请求参数结构体
 */
export interface ReportTaskLineageRequest {
  /**
   * 上报渠道
   */
  ChannelType: string
  /**
   * 血缘任务
   */
  Task: LineageTask
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 表血缘关系
   */
  TableLineages?: Array<TableLineagePair>
  /**
   * 列血缘关系
   */
  ColumnLineages?: Array<ColumnLineagePair>
}

/**
 * 批量操作任务列表分页
 */
export interface DescribeTasksForCodeTemplatePage {
  /**
   * 总页码数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount: number
  /**
   * 内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TaskSimpleVo>
  /**
   * 总个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
}

/**
 * TriggerEvent返回参数结构体
 */
export interface TriggerEventResponse {
  /**
   * 成功或者失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchReturn
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务告警信息
 */
export interface TaskAlarmInfo {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 规则名称
   */
  RegularName: string
  /**
   * 规则状态(0表示关闭，1表示打开)
   */
  RegularStatus: number
  /**
   * 告警级别(0表示普通，1表示重要，2表示紧急)
   */
  AlarmLevel: number
  /**
   * 告警方式,多个用逗号隔开（1:邮件，2:短信，3:微信，4:语音，5:代表企业微信，6:http）
   */
  AlarmWay: string
  /**
   * 任务类型(201表示实时，202表示离线)
   */
  TaskType: number
  /**
   * ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 规则ID
   */
  RegularId?: string
  /**
   * 告警指标,0表示任务失败，1表示任务运行超时，2表示任务停止，3表示任务暂停
，4写入速度，5读取速度，6读取吞吐，7写入吞吐, 8脏数据字节数，9脏数据条数
   */
  AlarmIndicator?: number
  /**
   * 指标阈值(1表示离线任务第一次运行失败，2表示离线任务所有重试完成后失败)
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: number
  /**
   * 预计的超时时间(分钟级别)
注意：此字段可能返回 null，表示取不到有效值。
   */
  EstimatedTime?: number
  /**
   * 告警接收人ID，多个用逗号隔开
   */
  AlarmRecipientId?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creater?: string
  /**
   * 告警接收人昵称，多个用逗号隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientName?: string
  /**
   * 告警指标描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicatorDesc?: string
  /**
   * 实时任务告警需要的参数，1是大于2是小于
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: number
  /**
   * 节点id，多个逗号分隔
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
  /**
   * 节点名称，多个逗号分隔
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeName?: string
  /**
   * 指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicatorInfos?: Array<AlarmIndicatorInfo>
  /**
   * 告警接收人类型，0指定人员；1任务责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmRecipientType?: number
  /**
   * 免打扰时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  QuietPeriods?: Array<QuietPeriod>
  /**
   * 企业微信群Hook地址，多个hook地址使用,隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  WeComHook?: string
  /**
   * 最近操作时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 最近操作人Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
  /**
   * 关联任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskCount?: number
  /**
   * 监控对象类型,1:所有任务,2:指定任务,3:指定责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorType?: number
  /**
   * 监控对象列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorObjectIds?: Array<string>
  /**
   * 最近一次告警的实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestAlarmInstanceId?: string
  /**
   * 最近一次告警时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestAlarmTime?: string
  /**
   * 告警规则描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 飞书群Hook地址，多个hook地址使用,隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  LarkWebHooks?: string
  /**
   * 钉钉群Hook地址，多个hook地址使用,隔开
注意：此字段可能返回 null，表示取不到有效值。
   */
  DingDingWebHooks?: string
  /**
   * 业务类型, 0-非默认, 1-默认
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessType?: number
  /**
   * alarm message rule
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMessageRule?: string
  /**
   *  0- wedata, 1-inlong
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReportTarget?: number
  /**
   * 告警接收组
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmReceiverGroups?: Array<AlarmReceiverGroup>
  /**
   * 告警接收组标记，0代表历史版本，1代表新版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmReceiverGroupFlag?: number
}

/**
 * DescribeSchedulerTaskCntByStatus请求参数结构体
 */
export interface DescribeSchedulerTaskCntByStatusRequest {
  /**
   * 1
   */
  TaskType?: number
  /**
   * Y
   */
  TypeName?: string
  /**
   * 111
   */
  ProjectId?: string
  /**
   * 1
   */
  InCharge?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 项目ID列表，如果传了 ProjectIds ，ProjectId 不会生效
   */
  ProjectIds?: Array<string>
  /**
   * 资源组ID筛选
   */
  ResourceGroupIds?: Array<string>
}

/**
 * ModifyApproveStatus请求参数结构体
 */
export interface ModifyApproveStatusRequest {
  /**
   * 审批单ids
   */
  ApproveIds?: Array<string>
  /**
   * 审批备注
   */
  Remark?: string
  /**
   * 状态
   */
  Status?: string
}

/**
 * UpdateDataModelRegistryInfo返回参数结构体
 */
export interface UpdateDataModelRegistryInfoResponse {
  /**
   * 数语向wedata注册成功
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindingResource返回参数结构体
 */
export interface UnbindingResourceResponse {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<BooleanResponse>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOperateOpsTasks返回参数结构体
 */
export interface DescribeOperateOpsTasksResponse {
  /**
   * 任务列表信息
   */
  Data?: OpsTaskInfoPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceManagePathTrees请求参数结构体
 */
export interface DescribeResourceManagePathTreesRequest {
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 名字，供搜索
   */
  Name?: string
  /**
   * 文件类型
   */
  FileType?: string
  /**
   * 文件路径
   */
  FilePath?: string
  /**
   * 文件夹类型
personal 个人
project 项目
resource 资源
   */
  DirType?: string
}

/**
 * ModifyExecStrategy请求参数结构体
 */
export interface ModifyExecStrategyRequest {
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 监控类型：1-未配置，2-关联生产调度，3-离线周期检测
   */
  MonitorType?: number
  /**
   * 计算队列
   */
  ExecQueue?: string
  /**
   * 执行资源组ID
   */
  ExecutorGroupId?: string
  /**
   * 执行资源组名称
   */
  ExecutorGroupName?: string
  /**
   * 关联的生产调度任务列表
   */
  Tasks?: Array<ProdSchedulerTask>
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 离线周期模式下,生效日期-开始时间
   */
  StartTime?: string
  /**
   * 离线周期模式下,生效日期-结束时间
   */
  EndTime?: string
  /**
   * 周期类型：MINUTE-分钟，HOUR-小时，DAY-天，WEEK-周，MONTH-月，YEAR-年
   */
  CycleType?: string
  /**
   * 离线周期模式下,调度步长
   */
  CycleStep?: number
  /**
   * 离线周期模式下,指定时间
   */
  TaskAction?: string
  /**
   * 延时执行时间，单位分钟，可选: <0-1439
   */
  DelayTime?: number
  /**
   * 数据库Id
   */
  DatabaseId?: string
  /**
   * 数据源Id
   */
  DatasourceId?: string
  /**
   * 数据表Id
   */
  TableId?: string
  /**
   * 执行引擎类型，可选值：MYSQL, HIVE, SPARK, LIVY, DLC, GBASE, CDW_PG, TCHouse-P, DORIS, TCHouse-D
   */
  ExecEngineType?: string
  /**
   * 触发类型数组：1-手动触发，2-调度事件触发，3-周期调度触发
   */
  TriggerTypes?: Array<string>
}

/**
 * DescribeDutyScheduleDetails返回参数结构体
 */
export interface DescribeDutyScheduleDetailsResponse {
  /**
   * 值班日历信息
   */
  Data?: Array<DutyScheduleDetailsInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务集成信息
 */
export interface TaskLineageInfo {
  /**
   * 任务 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表 URI，格式：dsn.name
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableUri?: string
  /**
   * 表方向类型
    - 0 - table作为源表
    - 1 - table作为目标表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceId?: number
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceType?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 模型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
}

/**
 * DescribeTableQualityDetails返回参数结构体
 */
export interface DescribeTableQualityDetailsResponse {
  /**
   * 表质量分详情结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TableQualityDetailPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeExecutorGroupMetric请求参数结构体
 */
export interface DescribeExecutorGroupMetricRequest {
  /**
   * 执行资源组id
   */
  ExecutorGroupId: string
  /**
   * 使用趋势开始时间(毫秒)
   */
  TrendStartTime?: number
  /**
   * 使用趋势结束时间(毫秒)
   */
  TrendEndTime?: number
  /**
   * 执行资源组类型
   */
  ExecutorGroupType?: string
  /**
   * 执行资源类型
   */
  ExecutorResourceType?: string
  /**
   * 执行机ID
   */
  LoaderId?: string
  /**
   * 指标维度
   */
  MetricType?: string
  /**
   * 指标采集粒度
   */
  Granularity?: number
}

/**
 * DescribeProjectUsers请求参数结构体
 */
export interface DescribeProjectUsersRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 分页号
   */
  PageNumber: number
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 【过滤参数】自定义条件查询
   */
  Filters?: Array<FilterOptional>
  /**
   * 【排序参数】排序字段
   */
  OrderFields?: Array<OrderFieldOptional>
  /**
   * 是否项目管理员
   */
  IsProjectAdmin?: boolean
}

/**
 * 血缘任务
 */
export interface LineageTask {
  /**
   * 任务id
   */
  TaskId?: string
  /**
   * 任务类型
   */
  TaskType?: string
  /**
   * 任务来源
   */
  TaskSource?: string
  /**
   * 任务扩展参数
   */
  ExtParams?: Array<ExtParam>
}

/**
 * 返回命令id
 */
export interface CommonIdOpsDto {
  /**
   * 返回补录计划名称_ok
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 补录计划Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  MakeId?: string
}

/**
 * 文件夹属性
 */
export interface FolderDsDto {
  /**
   * <p>文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>文件夹名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>所属项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>父文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentsFolderId?: string
  /**
   * <p>工作流总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * <p>工作流列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Workflows?: Array<WorkflowCanvasOpsDto>
  /**
   * <p>子文件夹总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalFolders?: number
  /**
   * <p>子文件夹列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Folders?: Array<FolderDsDto>
  /**
   * <p>搜索类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FindType?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * BatchStopWorkflowsByIds返回参数结构体
 */
export interface BatchStopWorkflowsByIdsResponse {
  /**
   * 操作返回结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: OperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 规则组调度信息
 */
export interface RuleGroupSchedulerInfo {
  /**
   * 规则组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: number
  /**
   * 1:未配置 2:关联生产调度 3:离线周期检测
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorType: number
  /**
   * 开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime: string
  /**
   * 结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime: string
  /**
   * 循环类型简写
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType: string
  /**
   * 循环步长
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep: number
  /**
   * 循环类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleDesc: string
  /**
   * 离线周期检测下指定时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction: string
  /**
   * 离线周期检测下延迟时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime: number
  /**
   * 离线周期检测下注册到任务调度的任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleTaskId: string
  /**
   * 关联生产调度下关联的任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssociateTaskIds: Array<string>
}

/**
 * 数据源对象
 */
export interface DatasourceBaseInfo {
  /**
   * <p>若数据源列表为绑定数据库，则为db名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseNames?: Array<string>
  /**
   * <p>数据源描述信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>数据源ID</p>
   */
  ID?: number
  /**
   * <p>数据源引擎的实例ID，如CDB实例ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Instance?: string
  /**
   * <p>数据源名称，在相同SpaceName下，数据源名称不能为空</p>
   */
  Name?: string
  /**
   * <p>数据源引擎所属区域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>数据源类型:枚举值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>数据源所属的集群id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>数据源版本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * <p>数据源附带参数信息Params json字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamsString?: string
  /**
   * <p>区分数据源类型自定义源还是系统源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * <p>数据实例ip</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip?: string
  /**
   * <p>数据实例port</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port?: string
}

/**
 * 任务依赖边详情
 */
export interface LinkOpsDto {
  /**
   * 边的id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
  /**
   * 边的key
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkKey: string
  /**
   * 边的源节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFrom: string
  /**
   * 边的目标节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTo: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge: string
  /**
   * 父子任务之间的依赖关系
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkDependencyType: string
  /**
   * 父子任务之间依赖偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset: string
  /**
   * 边的类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkType: string
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId: string
}

/**
 * 合并元数据Manifests治理项
 */
export interface DlcMergeManifestsInfo {
  /**
   * 是否启用合并元数据Manifests文件治理项：enable、none
注意：此字段可能返回 null，表示取不到有效值。
   */
  MergeManifestsEnable?: string
  /**
   * 用于运行合并元数据Manifests文件治理项的引擎名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * 合并元数据Manifests文件治理运行周期，单位为分钟
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalMin?: number
}

/**
 * 编排空间试运行记录
查询执行日志 可调用DownloadLogByLine接口
 */
export interface TestRunningRecord {
  /**
   * <p>开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>试运行记录id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: number
  /**
   * <p>开发侧提交的jobid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: number
  /**
   * <p>执行平台jobid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionJobId?: string
  /**
   * <p>试运行记录名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordName?: string
  /**
   * <p>脚本内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContent?: string
  /**
   * <p>状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>耗时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeCost?: number
  /**
   * <p>用户uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserUin?: string
  /**
   * <p>主账户uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUin?: string
  /**
   * <p>子记录信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubRecordList?: Array<TestRunningSubRecord>
  /**
   * <p>结果或日志地域</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * <p>结果或日志桶名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketName?: string
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>脚本内容是否被截断</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContentTruncated?: boolean
}

/**
 * DescribeWorkflowListByProjectId请求参数结构体
 */
export interface DescribeWorkflowListByProjectIdRequest {
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * 告警指标
 */
export interface AlarmIndicatorInfo {
  /**
   * 指标id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 告警指标,0任务失败,1任务运行超时,2任务停止,3任务暂停, 4读取速度,5写入速度,6读取吞吐 7写入吞吐, 8脏数据字节数,9脏数据条数,10任务异常,11任务检测异常, 12重启次数, 13任务延时, 14近20分内的重启次数 15传输延迟,16业务延迟, 50离线包CPU使用率, 51离线包内存使用率, 52离线包并行度使用率, 53离线包排队中的实例数, 54实时包资源使用率, 55实时包运行中的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicator?: number
  /**
   * 告警指标描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicatorDesc?: string
  /**
   * 指标阈值，1表示离线任务第一次运行失败，2表示离线任务所有重试完成后失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: number
  /**
   * 预计的超时时间，分钟级别
注意：此字段可能返回 null，表示取不到有效值。
   */
  EstimatedTime?: number
  /**
   * 告警阈值的算子,1 大于,2 小于
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: number
  /**
   * 告警指标阈值单位：ms(毫秒)、s(秒)、min(分钟)
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmIndicatorUnit?: string
  /**
   * 告警周期
   */
  Duration?: number
  /**
   * 告警周期单位:hour,minute,day
   */
  DurationUnit?: string
  /**
   * 周期内最多告警次数
   */
  MaxTimes?: number
  /**
   * 指标阈值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: number
  /**
   * 时间范围单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorTimeRangeUnit?: string
  /**
   * 时间范围值
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorTimeRangeValue?: number
}

/**
 * DescribeDataServicePublishedApiDetail返回参数结构体
 */
export interface DescribeDataServicePublishedApiDetailResponse {
  /**
   * 服务详情
   */
  Data?: DescribeDataServicePublishedApiDetailResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunTasksByMultiWorkflow返回参数结构体
 */
export interface RunTasksByMultiWorkflowResponse {
  /**
   * 操作返回结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: OperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RegisterEvent返回参数结构体
 */
export interface RegisterEventResponse {
  /**
   * 成功或者失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchReturn
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CountOpsInstanceState返回参数结构体
 */
export interface CountOpsInstanceStateResponse {
  /**
   * 任务对应实例的状态统计
   */
  Data?: TaskInstanceCountDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订阅接收人
 */
export interface SubscribeReceiver {
  /**
   * 接收人Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReceiverUserId?: number
  /**
   * 接收人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReceiverName?: string
  /**
   * 接收人Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReceiverUserIdStr?: string
}

/**
 * DescribeLineageInfo请求参数结构体
 */
export interface DescribeLineageInfoRequest {
  /**
   * 实体原始唯一ID
   */
  ResourceOriId?: string
  /**
   * 实体类型
   */
  ResourceType?: string
  /**
   * 血缘唯一ID
   */
  QualifiedId?: string
  /**
   * 查询方向
   */
  Direction?: string
  /**
   * 查询入度
   */
  InputDepth?: number
  /**
   * 查询出度
   */
  OutputDepth?: number
  /**
   * 数据来源
   */
  Platform?: string
  /**
   * 血缘类型（分页使用）
   */
  LineageType?: string
  /**
   * 页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
}

/**
 * DescribeQualityScoreTrend请求参数结构体
 */
export interface DescribeQualityScoreTrendRequest {
  /**
   * 统计开始日期
   */
  StatisticsStartDate: number
  /**
   * 统计结束日期
   */
  StatisticsEndDate: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 数据来源id
   */
  DatasourceId?: string
  /**
   * 1:按全维度权重计算,2:按已配置维度权重计算,3:不按维度权重计算,默认1
   */
  ScoreType?: string
  /**
   * 过滤参数
   */
  Filters?: Array<Filter>
}

/**
 * 抢锁状态：是否可以抢锁和当前持锁人
 */
export interface RobLockState {
  /**
   * 是否可以抢锁
   */
  IsRob?: boolean
  /**
   * 当前持锁人
   */
  Locker?: string
}

/**
 * SubmitTaskTestRun请求参数结构体
 */
export interface SubmitTaskTestRunRequest {
  /**
   * taskId列表
   */
  TaskIds: string
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkFlowId?: string
  /**
   * 工作流名称
   */
  Name?: string
  /**
   * 工作流任务列表
   */
  Tasks?: Array<StageCloudApiRequest>
  /**
   * 备注
   */
  Description?: string
  /**
   * 运行参数，map的Json形式
   */
  RunParams?: string
  /**
   * 脚本内容
   */
  ScriptContent?: string
  /**
   * 版本号
   */
  VersionId?: string
  /**
   * 提交任务测试运行类型
   */
  SubmitTaskTestRunType?: string
}

/**
 * DescribeAlarmEvents请求参数结构体
 */
export interface DescribeAlarmEventsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 当前页
   */
  PageNumber: number
  /**
   * 每页记录数
   */
  PageSize: number
  /**
   * 过滤条件(key可以是：AlarmLevel,AlarmIndicator,KeyWord)
   */
  Filters?: Array<Filter>
  /**
   * 排序字段（AlarmTime）
   */
  OrderFields?: Array<OrderField>
  /**
   * 类型(201表示实时，202表示离线)
   */
  TaskType?: number
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 监控对象类型(1:所有任务,2:指定任务,3:指定责任人,4:指定资源组)
   */
  MonitorType?: number
}

/**
 * 质量检查对比结果
 */
export interface CompareResult {
  /**
   * 对比结果项列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items: Array<CompareResultItem>
  /**
   * 检测总行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRows: number
  /**
   * 检测通过行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PassRows: number
  /**
   * 检测不通过行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerRows: number
  /**
   * 比较关系
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeExpression?: string
}

/**
 * CheckAlarmRegularNameExist返回参数结构体
 */
export interface CheckAlarmRegularNameExistResponse {
  /**
   * 是否重名
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeManualTriggerRecordPage返回参数结构体
 */
export interface DescribeManualTriggerRecordPageResponse {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestFromSource?: string
  /**
   * <p>详情结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ManualTriggerRecordOpsDtoPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源管理-上传资源请求
 */
export interface UploadResourceRequestInfo {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 资源路径
   */
  FilePath: string
  /**
   * 桶名称
   */
  BucketName: string
  /**
   * 所属地区
   */
  Region: string
  /**
   * 是否为新资源
   */
  NewFile: boolean
  /**
   * 资源列表
   */
  FileList?: Array<string>
  /**
   * 资源大小列表
   */
  FileSizeList?: Array<string>
  /**
   * File Md5（适配私有化，公有云可以不传）
   */
  FileMd5?: string
  /**
   * 资源在对象存储上的实际路径
   */
  RemotePath?: string
}

/**
 * DeleteProjectParamDs请求参数结构体
 */
export interface DeleteProjectParamDsRequest {
  /**
   * 参数名
   */
  ParamKey: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * Content
 */
export interface Content {
  /**
   * 任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 诊断
注意：此字段可能返回 null，表示取不到有效值。
   */
  Diagnose?: string
  /**
   * 理由
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
  /**
   * 操作
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operation?: string
  /**
   * 链接
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
}

/**
 * 速度值对象
 */
export interface SpeedValue {
  /**
   * 带毫秒的时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time?: number
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Speed?: number
}

/**
 * 分组获取编排空间测试运行记录
 */
export interface DescribeTaskInstancesStatusDto {
  /**
   * 根据任务信息获取实例状态信息实例
注意：此字段可能返回 null，表示取不到有效值。
   */
  Instances?: Array<ParamGetTaskInstancesStatusInfoResponseInstance>
}

/**
 * RegisterDsEventListener返回参数结构体
 */
export interface RegisterDsEventListenerResponse {
  /**
   * 事件监听者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: EventListenerDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 概览趋势结果
 */
export interface RuleExecDateStat {
  /**
   * 统计日期
   */
  StatDate: string
  /**
   * 告警数
   */
  AlarmCnt: number
  /**
   * 阻塞数
   */
  PipelineCnt: number
}

/**
 * DescribeTenantProjects返回参数结构体
 */
export interface DescribeTenantProjectsResponse {
  /**
   * 项目列表
   */
  Data?: ProjectPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskAlarmRegulations请求参数结构体
 */
export interface DescribeTaskAlarmRegulationsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 当前页
   */
  PageNumber: number
  /**
   * 每页记录数
   */
  PageSize: number
  /**
   * 过滤条件(name有RegularStatus、AlarmLevel、AlarmIndicator、RegularName)
   */
  Filters?: Array<Filter>
  /**
   * 排序条件(RegularId)
   */
  OrderFields?: Array<OrderField>
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 任务类型(201代表实时任务，202代表离线任务)
   */
  TaskType?: number
}

/**
 * KillScheduleInstances请求参数结构体
 */
export interface KillScheduleInstancesRequest {
  /**
   * 实例列表
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 检查父任务类型, true: 检查父任务; false: 不检查父任务
   */
  CheckFather?: boolean
  /**
   * 重跑类型, 1: 自身; 3: 孩子; 2: 自身以及孩子
   */
  RerunType?: string
  /**
   * 实例依赖方式, 1: 自依赖; 2: 任务依赖; 3: 自依赖及父子依赖
   */
  DependentWay?: string
  /**
   * 重跑忽略事件监听与否
   */
  SkipEventListening?: boolean
  /**
   * 下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 查询条件
   */
  SearchCondition?: InstanceApiOpsRequest
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
  /**
   * 是否异步模式
   */
  AsyncMode?: boolean
}

/**
 * UnboundProjectExecutorResource返回参数结构体
 */
export interface UnboundProjectExecutorResourceResponse {
  /**
   * 是否绑定成功，失败返回异常
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLineageInfo返回参数结构体
 */
export interface DescribeLineageInfoResponse {
  /**
   * 血缘信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: LineageCommonInfoVO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTaskScript请求参数结构体
 */
export interface ModifyTaskScriptRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 存在脚本的任务必填（shell任务、Hive任务、python任务等），脚本内容 base64编码
   */
  ScriptContent?: string
  /**
   * 集成任务脚本配置
   */
  IntegrationNodeDetails?: Array<IntegrationNodeDetail>
}

/**
 * CreateCustomFunction返回参数结构体
 */
export interface CreateCustomFunctionResponse {
  /**
   * 函数唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionId?: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCodeTemplate请求参数结构体
 */
export interface UpdateCodeTemplateRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 模版id
   */
  CodeTemplateId: string
  /**
   * 模版名
   */
  CodeTemplateName: string
  /**
   * 责任人列表
   */
  InChargeId: string
  /**
   * 责任人名称
   */
  InCharge: string
  /**
   * 扩展属性
   */
  Ext: TaskExtDsVO
  /**
   * 执行机ip
   */
  BrokerIp?: string
  /**
   * 资源组id
   */
  ResourceGroup?: string
  /**
   * 模版描述
   */
  CodeTemplateDesc?: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 脚本是否发生变化
   */
  ScriptChange?: boolean
  /**
   * 转Base64的代码内容
   */
  Content?: string
}

/**
 * 实例统计信息展示
 */
export interface ScreenInstanceInfo {
  /**
   * 统计标示 0：全部、1：当前天、2：昨天
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountTag?: number
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalNum?: number
  /**
   * 运行中
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningNum?: number
  /**
   * 等待运行
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitRunningNum?: number
  /**
   * 等待上游
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyNum?: number
  /**
   * 等待事件
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitEventNum?: string
  /**
   * 正在终止
注意：此字段可能返回 null，表示取不到有效值。
   */
  StoppingNum?: number
  /**
   * 成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  SucceedNum?: number
  /**
   * 失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedNum?: number
  /**
   * 跳过运行总数
   */
  SkipRunningNum?: number
}

/**
 * 手动工作流触发运行记录分页查询
 */
export interface ManualTriggerRecordOpsDtoPage {
  /**
   * 页号
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 手动工作流触发运行记录
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ManualTriggerRecordOpsDto>
  /**
   * 总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
}

/**
 * DescribeOperateOpsTasks请求参数结构体
 */
export interface DescribeOperateOpsTasksRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 文件夹id，多个文件夹以逗号分隔
   */
  FolderIdList?: string
  /**
   * 工作流id，多个工作流id之间以英文字符逗号分隔
   */
  WorkFlowIdList?: string
  /**
   * 工作流名称，多个工作流名称之间以英文字符逗号分隔
   */
  WorkFlowNameList?: string
  /**
   * 任务名称，多个任务名称之间以英文字符逗号分隔
   */
  TaskNameList?: string
  /**
   * 任务id，多个任务id之间以英文字符逗号分隔
   */
  TaskIdList?: string
  /**
   * 页号
   */
  PageNumber?: string
  /**
   * 分页大小
   */
  PageSize?: string
  /**
   * 排序字段，支持字段为FirstSubmitTime和FirstRunTime，标识最近提交和首次执行事件
   */
  SortItem?: string
  /**
   * 排序类型。两种取值 DESC、ASC
   */
  SortType?: string
  /**
   * 责任人，多个责任人之间以英文字符逗号分隔
   */
  InChargeList?: string
  /**
   * 任务类型Id字符串，多个任务类型id之间以英文字符逗号分隔
   */
  TaskTypeIdList?: string
  /**
   * 任务状态字符串，多个任务状态之间以英文字符逗号分隔
   */
  StatusList?: string
  /**
   * 任务周期类型字符串，多个任务周期之间以英文字符逗号分隔
   */
  TaskCycleUnitList?: string
  /**
   * 任务所属产品类型
   */
  ProductNameList?: string
  /**
   * 数据源id或（仅针对离线同步任务）来源数据源id
   */
  SourceServiceId?: string
  /**
   * 数据源类型或（仅针对离线同步任务）来源数据源类型
   */
  SourceServiceType?: string
  /**
   * （仅针对离线同步任务）目标数据源id
   */
  TargetServiceId?: string
  /**
   * （仅针对离线同步任务）目标数据源类型
   */
  TargetServiceType?: string
  /**
   * 告警类型，多个类型以逗号分隔
   */
  AlarmType?: string
  /**
   * 资源组id,多个资源组id之间以英文字符逗号分隔
   */
  ExecutorGroupIdList?: string
  /**
   * 任务标签
   */
  TaskTags?: Array<TaskTag>
  /**
   * 查询关键字
   */
  KeyWord?: string
  /**
   * 实例生成方式
   */
  InitStrategy?: string
  /**
   * 额外请求的资源类型
   */
  RequestResourceTypes?: Array<string>
  /**
   * 项目ID列表
   */
  ProjectIds?: Array<string>
  /**
   * 黑名单任务ID列表，传了该值在筛选的时候会将列表中的任务ID剔除
   */
  BlackTaskIdList?: Array<string>
  /**
   * 时区
   */
  ScheduleTimeZone?: string
  /**
   * 根据任务优先级筛选
   */
  RunPriorityList?: Array<number | bigint>
  /**
   * 是否包含手动工作流
   */
  IncludeManualTask?: string
  /**
   * 是否检查权限
   */
  CheckPrivilege?: boolean
}

/**
 * DescribeBatchOperateTask请求参数结构体
 */
export interface DescribeBatchOperateTaskRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 页码
   */
  Page: string
  /**
   * 页号
   */
  Size: string
  /**
   * 状态列表
草稿：'NS'，'N','P','R'
运行：''Y'
停止：'F'
冻结：'O'
停止中：'T'
   */
  StatusList?: Array<string>
  /**
   * 责任人名列表
   */
  OwnerNameList?: Array<string>
  /**
   * 工作流列表
   */
  WorkflowIdList?: Array<string>
  /**
   * 任务名称搜索
   */
  TaskNameFilter?: string
  /**
   * 任务类型列表
   */
  TaskTypeList?: Array<string>
  /**
   * 文件夹列表
   */
  FordIdList?: Array<string>
  /**
   * 任务Id搜索
   */
  TaskIdFilter?: string
  /**
   * 责任人搜索
   */
  OwnerNameFilter?: string
  /**
   * 排序字段：
UpdateTime
CreateTime
   */
  SortItem?: string
  /**
   * asc:升序
desc:降序
   */
  SortType?: string
  /**
   * 引擎类型列表：三种
SparkJob
SparkSql
presto
   */
  DataEngineList?: Array<string>
  /**
   * 操作人名
   */
  UserId?: string
  /**
   * 1
   */
  OwnerId?: string
  /**
   * 1
   */
  TenantId?: string
  /**
   * 数据源ID列表
   */
  DatasourceIdList?: Array<string>
  /**
   * 数据源类型列表
   */
  DatasourceTypeList?: Array<string>
  /**
   * 调度单位类型列表
   */
  CycleUnitList?: Array<string>
  /**
   * 是否筛选出可提交的任务
   */
  CanSubmit?: boolean
  /**
   * 返回时间字段需要转换的时区
   */
  TimeZone?: string
  /**
   * 任务最后更新时间最小值，ISO8601格式，如2025-07-16T15:00:00+08:00
   */
  MinUpdateTime?: string
  /**
   * 任务最后更新时间最大值，ISO8601格式，如2025-07-17T15:00:00+08:00
   */
  MaxUpdateTime?: string
}

/**
 * DescribeTableMeta返回参数结构体
 */
export interface DescribeTableMetaResponse {
  /**
   * 表的元数据信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableMeta?: TableMeta
  /**
   * 生命周期信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifecycleInfo?: LifecycleInfo
  /**
   * 标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagVoteSumList?: Array<TagVoteSum>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表质量详情
 */
export interface TableQualityDetail {
  /**
   * 数据库id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表责任人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserId?: number
  /**
   * 表责任人名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserName?: string
  /**
   * 库得分
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseScore?: number
  /**
   * 表得分
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableScore?: number
  /**
   * 表环比
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastPeriodRatio?: number
  /**
   * 0或者未返回或者null：未定义，1：生产，2：开发
注意：此字段可能返回 null，表示取不到有效值。
   */
  DsEnvType?: number
  /**
   * 模式名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * 规则表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupTableId?: string
  /**
   * catalog名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
}

/**
 * DescribeOfflineTaskToken请求参数结构体
 */
export type DescribeOfflineTaskTokenRequest = null

/**
 * GetJobStatus请求参数结构体
 */
export interface GetJobStatusRequest {
  /**
   * 异步任务id
   */
  JobId: string
}

/**
 * DescribeRuleExecDetail请求参数结构体
 */
export interface DescribeRuleExecDetailRequest {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 规则执行id
   */
  RuleExecId?: number
}

/**
 * 资产维度信息结构定义
 */
export interface AssetDim {
  /**
   * 文件夹 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: number
  /**
   * 维度编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimCode?: string
  /**
   * 维度名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimName?: string
  /**
   * 维度描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 维度负责人UserId
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccount?: number
  /**
   * 维度负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 变更人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyUserId?: number
  /**
   * 维度最近修改人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyUser?: string
  /**
   * 修改时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 维度录入方式， 取值：manual-手动录入；dict-关联字典表；
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimType?: string
  /**
   * 枚举值数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValuePairCount?: number
  /**
   * 关联指标数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorPairCount?: number
  /**
   * 关联字段数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableColumnCount?: number
  /**
   * 维度 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimId?: number
  /**
   * 维度关联表字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimTableLink?: DimTableLink
  /**
   * 枚举值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValuePairs?: Array<Pair>
  /**
   * 维度关联字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableColumns?: Array<AssetDimTableColumn>
  /**
   * 关联指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceIndicatorIds?: Array<IndicatorBaseSimpleInfo>
  /**
   * 权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimPermission?: PermissionStatus
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目名称
   */
  ProjectName?: string
}

/**
 * DeleteResource请求参数结构体
 */
export interface DeleteResourceRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 资源ID
   */
  ResourceId: string
}

/**
 * RenewWorkflowOwnerDs返回参数结构体
 */
export interface RenewWorkflowOwnerDsResponse {
  /**
   * 执行结果
   */
  Data?: BatchResultDs
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RegisterEventListener请求参数结构体
 */
export interface RegisterEventListenerRequest {
  /**
   * 关键字，如果是任务，则传任务Id
   */
  Key: string
  /**
   * 事件名称
   */
  EventName: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件类型，默认 REST_API
   */
  Type?: string
  /**
   * 配置信息，比如最长等待时间1天配置json：{"maxWaitEventTime":1,"maxWaitEventTimeUnit":"DAYS"}
   */
  Properties?: string
}

/**
 * BatchRunOpsTask返回参数结构体
 */
export interface BatchRunOpsTaskResponse {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRealViewDatabasePage返回参数结构体
 */
export interface DescribeRealViewDatabasePageResponse {
  /**
   * 离线获取数据库列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DatabaseRealViewVOPageVO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckIntegrationNodeNameExists返回参数结构体
 */
export interface CheckIntegrationNodeNameExistsResponse {
  /**
   * 返回true代表存在，返回false代表不存在
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 告警分组信息
 */
export interface AlarmGroup {
  /**
   * 告警方式,1.邮件，2.短信，3.微信，4.语音，5.企业微信，6.Http，7.企业微信群；告警方式code列表（默认1.邮件）
   */
  AlarmWays?: Array<string>
  /**
   * 告警接收人类型：1.指定人员，2.任务责任人，3.值班表（默认1.指定人员）
   */
  AlarmRecipientType?: number
  /**
   * 告警接收人
   */
  AlarmRecipients?: Array<string>
  /**
   * 告警接收人ID
   */
  AlarmRecipientIds?: Array<string>
  /**
   * 告警升级人
   */
  AlarmEscalationRecipients?: Array<string>
  /**
   * 告警升级人ID
   */
  AlarmEscalationRecipientIds?: Array<string>
  /**
   * 告警升级间隔
   */
  AlarmEscalationInterval?: number
  /**
   * 告警通知疲劳度配置。
   */
  NotificationFatigue?: NotificationFatigue
  /**
   * 告警渠道规则 json 格式
   */
  AlarmMessageRule?: string
}

/**
 * 补录计划实例集合
 */
export interface MakePlanInstanceOpsDtoCollection {
  /**
   * 记录总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 记录总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<InstanceOpsDto>
}

/**
 * 指标列表简单结构
 */
export interface IndicatorBaseSimpleInfo {
  /**
   * ID
   */
  Id?: number
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  MeasureUnit?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorCode?: string
  /**
   * 业务负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizOwnerName?: string
  /**
   * 技术服务站名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechOwnerName?: string
  /**
   * 业务口径
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCaliber?: string
  /**
   * 指标类型（1-原子指标 2-衍生指标 3-复合指标）
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorType?: number
}

/**
 * DeleteTaskAlarmRegular请求参数结构体
 */
export interface DeleteTaskAlarmRegularRequest {
  /**
   * 主键ID
   */
  Id: string
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 任务类型(201表示实时任务，202表示离线任务)
   */
  TaskType?: number
}

/**
 * 对比规则
 */
export interface CompareRule {
  /**
   * 比较条件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<CompareRuleItem>
  /**
   * 周期性模板默认周期，单位秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * o 表示 或，a 表示 且，数字表示items下标
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeExpression?: string
}

/**
 * 比较条件
 */
export interface CompareRuleItem {
  /**
   * 比较类型 1.固定值  2.波动值  3.数值范围比较  4.枚举范围比较  5.不用比较
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareType?: number
  /**
   * 比较操作类型
<  <=  ==  =>  > !=
IRLCRO:在区间内(左闭右开)
IRLORC:在区间内(左开右闭)
IRLCRC:在区间内(左闭右闭)
IRLORO:在区间内(左开右开)
NRLCRO:不在区间内(左闭右开)
NRLORC:不在区间内(左开右闭)
NRLCRC:不在区间内(左闭右闭)
NRLORO:不在区间内(左开右开)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * 质量统计值类型 1.绝对值  2.上升 3. 下降  4._C包含   5. N_C不包含
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueComputeType?: number
  /**
   * 比较阈值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueList?: Array<ThresholdValue>
}

/**
 * DescribeInstanceLogFile请求参数结构体
 */
export interface DescribeInstanceLogFileRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>任务ID</p>
   */
  TaskId: string
  /**
   * <p>实例数据时间</p>
   */
  CurRunDate?: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * <p>执行机IP</p>
   */
  BrokerIp?: string
  /**
   * <p>日志文件名</p>
   */
  OriginFileName?: string
  /**
   * <p>执行平台下发执行id</p>
   */
  ExecutionJobId?: string
  /**
   * <p>日志级别，Info/Debug/Warn/Error/All</p>
   */
  LogLevelType?: string
  /**
   * <p>文件类型,Log/Code</p>
   */
  ExecutionFileType?: string
  /**
   * <p>生命周期为基础数据进行日志匹配。Dynamic=true动态获取日志链路中使用</p>
   */
  InstanceLifeDetailDtoList?: Array<InstanceLifeDetailDto>
  /**
   * <p>当前生命周期数</p>
   */
  CurrentLifeRound?: number
  /**
   * <p>最大生命周期数</p>
   */
  MaxLifeRound?: number
  /**
   * <p>当前生命周期重试次数</p>
   */
  Tries?: number
  /**
   * <p>动态获取日志信息标识</p>
   */
  Dynamic?: boolean
}

/**
 * 数据质量规则组订阅信息
 */
export interface RuleGroupSubscribe {
  /**
   * 规则组Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * 订阅接收人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Receivers?: Array<SubscribeReceiver>
  /**
   * 订阅方式：1-邮件，2-短信，3-微信，4-语音，5-企微，6-HTTP连接，7-飞书群，8-钉钉群
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscribeType?: Array<number | bigint>
  /**
   * 群机器人配置的webhook信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebHooks?: Array<SubscribeWebHook>
  /**
   * 规则Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleId?: number
  /**
   * 规则名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleName?: string
  /**
   * 发送对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMessageRule?: string
}

/**
 * LogDiagnosisRules
 */
export interface LogDiagnosisRules {
  /**
   * <p>id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>errorCode</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCode?: number
  /**
   * <p>createTime</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>lastUpdate</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate?: string
  /**
   * <p>owner</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * <p>异常概要</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorTitle?: string
  /**
   * <p>异常关键字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>异常原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorReason?: string
  /**
   * <p>解决办法</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorSolution?: string
  /**
   * <p>展示顺序</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorOrder?: string
  /**
   * <p>例子</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorExample?: string
  /**
   * <p>扩展说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtToolsUrl?: string
  /**
   * <p>异常级别</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorLevel?: string
  /**
   * <p>异常类型：用户/系统</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorTypeAggregation?: string
  /**
   * <p>异常系统类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorSystem?: string
  /**
   * <p>异常日志来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorLogSystem?: string
}

/**
 * 事件监听者信息
 */
export interface EventListenerDTO {
  /**
   * 关键字，一般为任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * REST_API、KAFKA
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTs: string
  /**
   * 配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertiesList: Array<ParamInfoDs>
  /**
   * 事件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName: string
  /**
   * 监听者任务信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfo: EventListenerTaskInfo
  /**
   * 事件所属项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventProjectId: string
}

/**
 * DescribeTableDdl请求参数结构体
 */
export interface DescribeTableDdlRequest {
  /**
   * 表ID
   */
  TableId: string
}

/**
 * DeleteTaskLineage请求参数结构体
 */
export interface DeleteTaskLineageRequest {
  /**
   * 任务信息
   */
  Task: LineageTask
  /**
   * wedata内部任务默认SQL
   */
  ChannelType: string
}

/**
 * DeleteOfflineTask返回参数结构体
 */
export interface DeleteOfflineTaskResponse {
  /**
   * 结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例日志信息
 */
export interface IntegrationInstanceLog {
  /**
   * 任务日志信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogInfo?: string
}

/**
 * 事件管理- 事件实体
 */
export interface EventDsDto {
  /**
   * 事件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 事件类型GENERAL、TIME_SERIES
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventType: string
  /**
   * 存活时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeToLive: number
  /**
   * 存活时间单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeUnit: string
  /**
   * 事件分割类型 SECOND、MIN、HOUR、DAY
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventSubType?: string
  /**
   * 事件广播类型SINGLE、BROADCAST
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventBroadcastType?: string
  /**
   * 时间格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionFormat?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTs?: string
  /**
   * 事件所属人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: string
  /**
   * 描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 事件监听者信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Listeners?: Array<EventListenerDTO>
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 事件消费有效次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValidConsumeCount?: number
  /**
   * 事件id
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventId?: string
  /**
   * bundleId
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * bundle信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
}

/**
 * DescribeDataAssets返回参数结构体
 */
export interface DescribeDataAssetsResponse {
  /**
   * 数据资产记录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSetRecords?: Array<DataSetRecord>
  /**
   * 总数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页数目
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorRecords?: Array<IndicatorBaseInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源池信息
 */
export interface ResourcePoolInfo {
  /**
   * 资源池id
   */
  ResourcePools?: Array<string>
  /**
   * 存储空间大小，单位 MB
   */
  StorageSize?: number
  /**
   * 存储文件数大小
   */
  StorageFileNum?: number
  /**
   * 集群id
   */
  ClusterId?: string
  /**
   * 存储类型，0 代表HDFS，1 代表OZONE
   */
  StorageType?: string
}

/**
 * 指定时间窗口实例耗时排行
 */
export interface RuntimeInstanceCntTop {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 任务周期类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit?: string
  /**
   * 实例状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * 耗时
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunTime?: number
  /**
   * 实例运行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunTime?: string
  /**
   * 等待调度耗时
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitScheduleTime?: number
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
}

/**
 * 列的元数据
 */
export interface ColumnMeta {
  /**
   * 字段英文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameEn?: string
  /**
   * 字段中文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameCn?: string
  /**
   * 字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 字段序号
注意：此字段可能返回 null，表示取不到有效值。
   */
  Position?: number
  /**
   * 是否为分区字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartition?: boolean
  /**
   * 字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * HBase列簇属性集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnFamiliesFieldSet?: Array<Pair>
  /**
   * 对应码表字典ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictionaryId?: string
  /**
   * 对应码表字典名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictionaryName?: string
  /**
   * 安全等级：名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LevelName?: string
  /**
   * 安全等级：值范围1-10
注意：此字段可能返回 null，表示取不到有效值。
   */
  LevelRank?: number
  /**
   * influxdb字段类别
注意：此字段可能返回 null，表示取不到有效值。
   */
  InfluxCategory?: string
  /**
   * 字段使用说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  Specification?: string
  /**
   * 目录名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoryName?: string
  /**
   * 源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginType?: string
  /**
   * 列绑定的指标信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorBase?: IndicatorBaseSimpleInfo
  /**
   * 列绑定的维度信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetDim?: AssetDim
}

/**
 * ModifyWorkflowSchedule返回参数结构体
 */
export interface ModifyWorkflowScheduleResponse {
  /**
   * 执行结果
   */
  Data?: BatchResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GenHiveTableDDLSql返回参数结构体
 */
export interface GenHiveTableDDLSqlResponse {
  /**
   * 生成的ddl语句
   */
  DDLSql?: string
  /**
   * 生成的ddl语句。与DDLSql相同含义，优先取Data，如果Data为空，则取DDLSql。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnlockIntegrationTask请求参数结构体
 */
export interface UnlockIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeRuleGroupTable请求参数结构体
 */
export interface DescribeRuleGroupTableRequest {
  /**
   * 表ID
   */
  TableId: string
}

/**
 * CheckAlarmRegularNameExist请求参数结构体
 */
export interface CheckAlarmRegularNameExistRequest {
  /**
   * 项目名称
   */
  ProjectId: string
  /**
   * 规则名称
   */
  AlarmRegularName: string
  /**
   * 任务ID
   * @deprecated
   */
  TaskId?: string
  /**
   * 主键ID
   */
  Id?: string
  /**
   * 任务类型:201.实时,202.离线
   */
  TaskType?: number
  /**
   * 监控对象类型(1:所有任务,2:指定任务,3:指定责任人,4:指定资源组)
   */
  MonitorType?: number
}

/**
 * ColumnItem
 */
export interface ColumnData {
  /**
   * ColumnName1
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName?: string
  /**
   * ColumnName1
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventProjectName?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurRunDate?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventType?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
}

/**
 * 无
 */
export interface StageCloudApiRequest {
  /**
   * 无
   */
  ClusterId?: string
  /**
   * 无
   */
  StageId?: string
  /**
   * 无
   */
  JobId?: string
  /**
   * 无
   */
  StageName?: string
  /**
   * 无
   */
  Type?: string
  /**
   * 无
   */
  Mode?: string
  /**
   * 无
   */
  Version?: string
  /**
   * 无
   */
  Queue?: string
  /**
   * 无
   */
  Content?: string
  /**
   * 无
   */
  Parameters?: Array<Property>
  /**
   * 无
   */
  Description?: string
  /**
   * 无
   */
  ProjectId?: string
  /**
   * 无
   */
  JobType?: string
  /**
   * 无
   */
  WorkFlowId?: string
}

/**
 * DescribeRealViewSchemaPage请求参数结构体
 */
export interface DescribeRealViewSchemaPageRequest {
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 每页记录数
   */
  PageSize: number
  /**
   * 数据库名称
   */
  DatabaseName: string
  /**
   * 数据源id
   */
  DatasourceId: string
  /**
   * 数据type
   */
  DataSourceType: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 环境信息
   */
  Env?: string
  /**
   * 项目model
   */
  Model?: string
  /**
   * dev的数据源Id
   */
  DevDatasourceId?: string
  /**
   * 过滤字段
   */
  Keyword?: string
}

/**
 * 表血缘关系对
 */
export interface TableLineagePair {
  /**
   * 血缘数据来源表
   */
  Sources: Array<TableLineage>
  /**
   * 血缘数据目标表
   */
  Target: TableLineage
}

/**
 * 规则执行结果
 */
export interface RuleExecResult {
  /**
   * <p>规则执行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleExecId?: number
  /**
   * <p>规则组执行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupExecId?: number
  /**
   * <p>规则组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * <p>规则ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleId?: number
  /**
   * <p>规则名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleName?: string
  /**
   * <p>规则类型 1.系统模版, 2.自定义模版, 3.自定义SQL</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleType?: number
  /**
   * <p>源字段详细类型，int string</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectDataTypeName?: string
  /**
   * <p>源字段名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectValue?: string
  /**
   * <p>条件扫描WHERE条件表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConditionExpression?: string
  /**
   * <p>检测结果（1:检测通过，2：触发规则，3：检测失败）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecResultStatus?: number
  /**
   * <p>触发结果，告警发送成功, 阻断任务成功</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerResult?: string
  /**
   * <p>对比结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareResult?: CompareResult
  /**
   * <p>模版名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateName?: string
  /**
   * <p>质量维度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityDim?: number
  /**
   * <p>目标表-库表名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetDBTableName?: string
  /**
   * <p>目标表-字段名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectValue?: string
  /**
   * <p>目标表-字段类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectDataType?: string
  /**
   * <p>自定义模版sql表达式参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldConfig?: RuleFieldConfig
  /**
   * <p>源字段与目标字段关联条件on表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelConditionExpr?: string
  /**
   * <p>执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>1/2/3:低/中/高</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmLevel?: number
  /**
   * <p>触发条件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerCondition?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupName?: string
  /**
   * <p>数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * <p>数据源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * <p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>模式名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * <p>表名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>判断是否屏蔽监控 0.屏蔽 1.不屏蔽</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupExist?: number
  /**
   * <p>数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: number
  /**
   * <p>数据表id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupTableId?: number
  /**
   * <p>监控方式 1.未配置, 2.关联生产调度, 3.离线周期检测</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorType?: number
  /**
   * <p>执行结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupType?: string
  /**
   * <p>编排任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AspectTaskId?: string
  /**
   * <p>目录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * <p>规则执行状态</p><p>枚举值：</p><ul><li>0： 初始状态</li><li>1： 运行中</li><li>2： 运行成功</li><li>3： 运行失败</li><li>4： 被杀死</li></ul>
   */
  RuleExecStatus?: number
}

/**
 * Table
 */
export interface Table {
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Column?: Array<ColumnItem>
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ColumnData>
}

/**
 * DescribeTasksForCodeTemplate请求参数结构体
 */
export interface DescribeTasksForCodeTemplateRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 页码，最小1
   */
  PageNumber: number
  /**
   * 单页大小，最小10，最大200
   */
  PageSize: number
  /**
   * 模板id
   */
  TemplateId: string
  /**
   * 工作流id列表
   */
  WorkflowIdList?: Array<string>
  /**
   * 责任人名列表
   */
  OwnerIdList?: Array<string>
  /**
   * 任务名
   */
  TaskName?: string
  /**
   * 排序提交，目前只支持workflowName
   */
  OrderCondition?: OrderCondition
}

/**
 * 任务信息
 */
export interface TaskDsDTO {
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>虚拟任务标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualTaskId?: string
  /**
   * <p>虚拟任务标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualFlag?: boolean
  /**
   * <p>任务名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>真实工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealWorkflowId?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>文件夹名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate?: string
  /**
   * <p>任务状态，取值范围：</p><ul><li>N 新建</li><li>Y 运行</li><li>F 停止</li><li>O 冻结</li><li>T 停止中</li><li>INVALID 已失效</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * <p>责任人用户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * <p>生效日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>结束日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>执行时间左闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime?: string
  /**
   * <p>执行时间右闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime?: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>步长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * <p>对于crontab类型调度配置其为用户输入 对于周期类型调度配置其为系统计算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression?: string
  /**
   * <p>延时调度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime?: number
  /**
   * <p>延时执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartupTime?: number
  /**
   * <p>重试等待时间,单位分钟</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryWait?: number
  /**
   * <p>是否可重试</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Retriable?: number
  /**
   * <p>调度扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * <p>运行次数限制</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit?: number
  /**
   * <p>运行优先级</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunPriority?: number
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskTypeDsVO
  /**
   * <p>指定的运行节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp?: string
  /**
   * <p>集群name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>最小数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinDateTime?: string
  /**
   * <p>最大数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxDateTime?: string
  /**
   * <p>运行耗时超时时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionTTL?: number
  /**
   * <p>是否自身依赖 是1 否2 并行3</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfDepend?: string
  /**
   * <p>LeftCoordinate坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate?: number
  /**
   * <p>TopCoordinate坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate?: number
  /**
   * <p>TaskExt信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskExt?: TaskExtDsVO
  /**
   * <p>taskExt 导入导出json使用 private Map  properties;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: string
  /**
   * <p>任务备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Notes?: string
  /**
   * <p>实例生成策略 T+1 表示当前周期生成上一周期数据时间任务实例 默认T+1 T+0 表示当前周期生成当前周期数据时间任务实例 T-1</p><pre><code> * 表示当前周期生成下一周期数据时间任务实例 * * service不做默认策略处理, 下沉到数据初始化默认T+1, service涉及到多个更新task的路径</code></pre>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceInitStrategy?: string
  /**
   * <p>资源池队列名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  YarnQueue?: string
  /**
   * <p>任务告警信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alarms?: Array<AlarmDsVO>
  /**
   * <p>alarmDTO 导入导出json使用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alarm?: string
  /**
   * <p>任务脚本是否发生变化</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptChange?: boolean
  /**
   * <p>任务版本是否已提交</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Submit?: boolean
  /**
   * <p>最新调度计划变更时间 仅生产态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastSchedulerCommitTime?: string
  /**
   * <p>仅生产态存储于生产态序列化任务信息, 减少base CPU重复密集计算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NormalizedJobStartTime?: string
  /**
   * <p>启动暂停的任务时，选择不补录中间实例，通过此字段来标识从哪个时间开始生成实例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecoverFreezeStartTime?: string
  /**
   * <p>源数据源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServer?: string
  /**
   * <p>目标数据源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServer?: string
  /**
   * <p>父子节点树</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<TaskDsDTO>
  /**
   * <p>创建者</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creater?: string
  /**
   * <p>分支，依赖关系，and/or, 默认and</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyRel?: string
  /**
   * <p>是否支持工作流依赖 yes / no 默认 no</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyWorkflow?: string
  /**
   * <p>支持事件监听器配置导入导出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventListenerConfig?: string
  /**
   * <p>支持事件触发器配置导入导出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventPublisherConfig?: string
  /**
   * <p>依赖配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyConfigList?: Array<DependencyConfigDsDTO>
  /**
   * <p>任务状态，取值范围：</p><ul><li>N 新建</li><li>Y 运行</li><li>F 停止</li><li>O 冻结</li><li>T 停止中</li><li>INVALID 已失效</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualTaskStatus?: string
  /**
   * <p>回收站还原提示语</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecycleTips?: string
  /**
   * <p>回收站所属用户</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecycleUser?: string
  /**
   * <p>新增 或 修改</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewOrUpdate?: string
  /**
   * <p>任务上游依赖信息 用于发布管理导入导出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: Array<ParameterTaskDsDto>
  /**
   * <p>任务上游依赖信息 用于发布管理导入导出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskLinkInfo?: Array<TaskLinkDsDTO>
  /**
   * <p>导入结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImportResult?: boolean
  /**
   * <p>导入失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImportErrMsg?: string
  /**
   * <p>任务内容 全部内容 配置内容 资源内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentType?: string
  /**
   * <p>是否导入提交运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAutoSubmit?: boolean
  /**
   * <p>上层产品 数据质量 / 数据开发 / ...</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductName?: string
  /**
   * <p>创建者账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnId?: string
  /**
   * <p>子账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * <p>租户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * <p>最后修改的人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUser?: string
  /**
   * <p>最后修改时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>最后修改的人的ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId?: string
  /**
   * <p>调度计划</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc?: string
  /**
   * <p>资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup?: string
  /**
   * <p>版本提交说明</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionDesc?: string
  /**
   * <p>编排-删除添加的链接</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkId?: string
  /**
   * <p>脚本引用关系</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserFileId?: string
  /**
   * <p>来源数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceId?: string
  /**
   * <p>来源数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceType?: string
  /**
   * <p>去向数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceId?: string
  /**
   * <p>去向数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceType?: string
  /**
   * <p>输入参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamInList?: Array<ParameterTaskInDsDto>
  /**
   * <p>输出参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamOutList?: Array<ParameterTaskOutDsDto>
  /**
   * <p>任务文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskFolderId?: string
  /**
   * <p>最大尝试次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxRetryAttempts?: number
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>数据源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceName?: string
  /**
   * <p>任务产出登记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRegisterOutputTable?: Array<TaskDataRegistryDTO>
  /**
   * <p>循环依赖配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleDependencyConfigList?: Array<TaskCycleLinkDTO>
  /**
   * <p>特殊警告信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Warning?: string
  /**
   * <p>0 正常调度 1 空跑调度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleRunType?: number
  /**
   * <p>0 并发度达到上限时，本次排队等待 1 并发度达到上限时，本次不执行，直接kill</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConcurrentStrategy?: number
  /**
   * <p>UTC+8;UDC-8</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * <p>引用的代码模版id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateId?: string
  /**
   * <p>允许重跑类 ALL 无论实例成功或者失败，都允许重跑 FAILURE 只有失败的实例允许重跑，成功的实例不允许重跑 NONE 无论成功或者失败，都不允许重跑</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowRedoType?: string
  /**
   * <p>BundleId<br>CI/CD工程生成的bundle唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>bundle信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>是否允许下游依赖 0 不允许 1 允许</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowDownstreamDependency?: number
  /**
   * <ul><li>任务依赖运行条件，默认为ALL_SUCCESS，暂时只支持工作流调度项目下配置</li><li>ALL_SUCCESS： 全部成功：所有上游依赖任务都达到终态时，进行依赖判断，如果上游全部都成功，则依赖判断成功，否则如果上游有一个跳过运行，则标记为跳过运行，其余情况标记为上游失败</li><li>ALL_FAILED：全部失败：所有上游依赖任务都达到终态时，进行依赖判断，如果上游状态都是失败或者上游失败，则依赖判断成功，否则就标记为跳过运行</li><li>ALL_DONE：全部完成：所有上游依赖任务都达到终态时，进行依赖判断，直接是依赖判断成功</li><li>ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行</li><li>ALL_SKIPPED：上游全部都跳过: 所有上游依赖任务都达到终态时，进行依赖判断，所有的上游都是跳过状态才算依赖判断成功，否则当前节点就是跳过运行</li><li>ONE_FAILED：至少一个失败: 上游只要有一个失败了，就进行依赖判断，且依赖判断成功，如果上游全部完成但是没有失败，则跳过运行</li><li>ONE_SUCCESS：至少一个成功：上游只要有一个成功，就进行依赖判断，且依赖判断成功，如果上游全部完成但是没有成功，则跳过运行</li><li>ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游</li><li>NONE_FAILED：上游全部完成，没有失败: 所有上游依赖任务都达到终态时，进行依赖判断，如果上游都是成功或者跳过运行，则依赖判断成功，否则标记为上游失败</li><li>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行</li><li>NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行</li><li>ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyTriggerPolicy?: string
  /**
   * <p>任务最后更新时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdateTimestamp?: number
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
  /**
   * <p>分钟任务相位偏移</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinuteOffset?: number
}

/**
 * CreateIntegrationTask请求参数结构体
 */
export interface CreateIntegrationTaskRequest {
  /**
   * 任务信息
   */
  TaskInfo: IntegrationTaskInfo
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * BatchRunOpsTask请求参数结构体
 */
export interface BatchRunOpsTaskRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 是否补录中间实例,0不补录;1补录
   */
  EnableMakeUp: number
  /**
   * 任务id列表
   */
  Tasks: Array<string>
}

/**
 * 字段变量
 */
export interface FieldConfig {
  /**
   * 字段key
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldKey?: string
  /**
   * 字段值
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldValue?: string
  /**
   * 字段值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldDataType?: string
  /**
   * 字段值变量信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueConfig?: ColumnValueConfig
}

/**
 * DescribeRealTimeTaskMetricOverview请求参数结构体
 */
export interface DescribeRealTimeTaskMetricOverviewRequest {
  /**
   * 要查看的实时任务的任务ID，可在任务列表页面中获得
   */
  TaskId: string
  /**
   * 要查看的项目ID
   */
  ProjectId: string
  /**
   * 开始时间
   */
  StartTime?: number
  /**
   * 结束时间
   */
  EndTime?: number
}

/**
 * DescribeTaskDetailDs请求参数结构体
 */
export interface DescribeTaskDetailDsRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 项目ID （必填属性）
   */
  ProjectId?: string
  /**
   * 已废弃，无需填写
   */
  TaskAlarmStatus?: number
}

/**
 * DescribeDatabaseMetas返回参数结构体
 */
export interface DescribeDatabaseMetasResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseMeta?: Array<DatabaseMeta>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 离线任务新增参数
 */
export interface OfflineTaskAddParam {
  /**
   * 名称
   */
  WorkflowName: string
  /**
   * 依赖：yes、no
   */
  DependencyWorkflow: string
  /**
   * 任务开始数据时间。非空。默认当前时间
   */
  StartTime: string
  /**
   * 任务结束数据时间。非空。默认当前时间
   */
  EndTime: string
  /**
   * 周期类型。一次性任务:6、分钟任务：1、小时任务：2、天任务：3、周任务：4、月任务：5、crontab任务：0
   */
  CycleType: number
  /**
   * 间隔，可选，默认1。非空。默认 1
   */
  CycleStep: number
  /**
   * 延时执行时间，单位分钟
   */
  DelayTime: number
  /**
   * 任务cron表达式，仅cron任务使用，其他时候默认为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression: string
  /**
   * 重试等待
   */
  RetryWait: number
  /**
   * 是否可以重试
   */
  Retriable: number
  /**
   * 重试限制
   */
  TryLimit: number
  /**
   * 优先级
   */
  RunPriority: number
  /**
   * 产品名称
   */
  ProductName: string
  /**
   * 1 有序串行 一次一个，排队 orderly 
2 无序串行 一次一个，不排队 serial  
3 并行 一次多个 parallel
   */
  SelfDepend: number
  /**
   * 时间指定，如月任务指定1，3号，则填入 1，3。非空。默认 ""
月任务：如具体1，3号则写 "1,3"，指定月末不可和具体号数一起输入，仅能为 "L"
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * 调度执行结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime?: string
  /**
   * 调度执行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime?: string
  /**
   * 是否自动提交
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAutoSubmit?: boolean
  /**
   * 实例生成方式，T_PLUS_0 当天任务当天调度 / T_PLUS_1 当天任务后一天调度
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceInitStrategy?: string
}

/**
 * DescribeBaseBizCatalogs请求参数结构体
 */
export type DescribeBaseBizCatalogsRequest = null

/**
 * FreezeTasksByWorkflowIds返回参数结构体
 */
export interface FreezeTasksByWorkflowIdsResponse {
  /**
   * 操作返回结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: OperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SubmitWorkflow请求参数结构体
 */
export interface SubmitWorkflowRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 提交的版本备注
   */
  VersionRemark: string
  /**
   * 是否启动调度
   */
  StartScheduling: boolean
}

/**
 * DescribeResourceManagePathTrees返回参数结构体
 */
export interface DescribeResourceManagePathTreesResponse {
  /**
   * 响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<ResourcePathTree>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDsFolder请求参数结构体
 */
export interface ModifyDsFolderRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 文件夹名称
   */
  FolderName: string
  /**
   * 文件夹Id
   */
  FolderId: string
  /**
   * 父文件夹ID
   */
  ParentsFolderId?: string
}

/**
 * RunRerunScheduleInstances请求参数结构体
 */
export interface RunRerunScheduleInstancesRequest {
  /**
   * 必填，实例列表，每项必填TaskId ，CurRunDate
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 必填，检查父任务类型, true: 检查父任务; false: 不检查父任务
   */
  CheckFather?: boolean
  /**
   * 必填，重跑类型, 1: 自身; 3: 孩子; 2: 自身以及孩子
   */
  RerunType?: string
  /**
   * 实例依赖方式, 1: 自依赖; 2: 任务依赖; 3: 自依赖及父子依赖
   */
  DependentWay?: string
  /**
   * 必填，重跑忽略事件监听与否
   */
  SkipEventListening?: boolean
  /**
   * 下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 查询条件
   */
  SearchCondition?: InstanceApiOpsRequest
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 必填，项目id
   */
  ProjectId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
  /**
   * 必填，是否异步模式
   */
  AsyncMode?: boolean
  /**
   * 是否检查上游任务： ALL（全部）、 MAKE_SCOPE（选中）、NONE （全部不检查）
   */
  CheckParentType?: string
  /**
   * 任务原有自依赖配置 true（是）、false（否）
   */
  SameSelfDependType?: boolean
  /**
   * 实例运行并发度
   */
  ParallelNum?: number
  /**
   * 任务原有自依赖配置 true（是）、false（否）
   */
  SameSelfWorkflowDependType?: boolean
  /**
   * 代表重新指定 的  是 或者 否  yes、 no
   */
  SelfWorkflowDependency?: string
  /**
   * 运行实例数据时间排序 0---正常  1--正序  2 – 逆序
   */
  DataTimeOrder?: number
  /**
   * 重跑参数
   */
  ReDoParams?: string
  /**
   * 重跑实例自定义参数
   */
  MapParamList?: Array<StrToStrMap>
  /**
   * 引擎应用执行参数
   */
  AppParam?: string
}

/**
 * 角色对象
 */
export interface SystemRole {
  /**
   * <p>角色id</p>
   */
  RoleId?: string
  /**
   * <p>角色名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>角色昵称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NameCn?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>角色权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privileges?: Array<RolePrivilege>
  /**
   * <p>方法路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MethodPaths?: Array<string>
  /**
   * <p>角色类型, 分为System,Tenant,Project,Commercial</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RoleType?: string
  /**
   * <p>是否系统默认</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemInit?: boolean
  /**
   * <p>自定义参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimeStr?: string
  /**
   * <p>创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
}

/**
 * 规则组关联表信息
 */
export interface RuleGroupTableInnerInfo {
  /**
   * 表ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName: string
  /**
   * 实例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId: string
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName: string
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType: number
  /**
   * 数据库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: number
  /**
   * 责任人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId: number
}

/**
 * DeleteIntegrationTask请求参数结构体
 */
export interface DeleteIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * SubmitSqlTask请求参数结构体
 */
export interface SubmitSqlTaskRequest {
  /**
   * 数据库类型
   */
  DatabaseType: string
  /**
   * 数据源Id
   */
  DatasourceId: number
  /**
   * 资源组Id
   */
  GroupId: string
  /**
   * 脚本文件id
   */
  ScriptId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 数据库名称
   */
  DatabaseName?: string
  /**
   * 执行引擎实例ID
   */
  EngineId?: string
  /**
   * 脚本内容
   */
  ScriptContent?: string
  /**
   * 资源队列
   */
  ResourceQueue?: string
  /**
   * 数据库类型
   */
  DatasourceType?: string
  /**
   * 计算资源名称
   */
  ComputeResource?: string
  /**
   * 高级运行参数
   */
  RunParams?: string
  /**
   * 高级设置
   */
  ConfParams?: string
  /**
   * 脚本内容是否base64加密
   */
  ScriptEncryption?: boolean
}

/**
 * 对比结果项
 */
export interface CompareResultItem {
  /**
   * 对比结果， 1为真 2为假
注意：此字段可能返回 null，表示取不到有效值。
   */
  FixResult: number
  /**
   * 质量sql执行结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultValue: string
  /**
   * 阈值列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<ThresholdValue>
  /**
   * 比较操作类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator: string
  /**
   * 比较类型：1-固定值, 2-波动值, 3-数值范围比较, 4-枚举范围比较, 5-不用比较, 6-字段数据相关性, 7-公平性
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareType: number
  /**
   * 值比较类型：1-绝对值, 2-上升, 3-下降, 4-范围内, 5-范围外, 6-公平率, 7-公平差
注意：此字段可能返回 null，表示取不到有效值。
   */
  ValueComputeType: number
}

/**
 * RegisterDsEventPublisher注册事件发布者参数
 */
export interface RegisterDsEventPublisherReq {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 任务id
   */
  Key?: string
  /**
   * 类型 REST_API、KAFKA
   */
  Type?: string
  /**
   * 配置信息
   */
  Properties?: Array<ParamInfoDs>
  /**
   * 描述信息
   */
  Description?: string
}

/**
 * 依赖配置
 */
export interface DependencyConfigDsDTO {
  /**
   * ParentTask任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentTask: TaskDsDTO
  /**
   * SonTask任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  SonTask: TaskDsDTO
  /**
   * the dependency config
注意：此字段可能返回 null，表示取不到有效值。
   */
  MainCyclicConfig: string
  /**
   * SubordinateCyclicConfig配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubordinateCyclicConfig: string
  /**
   * DependencyStrategy策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyStrategy: DependencyStrategyDs
  /**
   * 偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset?: string
}

/**
 * CreateIntegrationNode请求参数结构体
 */
export interface CreateIntegrationNodeRequest {
  /**
   * 集成节点信息
   */
  NodeInfo: IntegrationNodeInfo
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType?: number
}

/**
 * CreateCodeTemplateVersion请求参数结构体
 */
export interface CreateCodeTemplateVersionRequest {
  /**
   * 模版Id
   */
  CodeTemplateId: string
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 模版关联的任务以及调度参数设置
   */
  Tasks?: Array<TaskFormParams>
  /**
   * 代码模本脚本内置参数
   */
  OriginalParams?: Array<string>
  /**
   * 提交描述
   */
  VersionRemark?: string
  /**
   * true表示：针对新建、已下线状态的任务仅生成开发态保存版本，您可在任务中自行提交到生产。针对调度中、已暂停、已失效的任务生成开发态保存版本并提交到生产（即本次代码模板的改动在调度中生效）； 
false表示：针对所有状态的任务均仅生成开发态保存版本。
   */
  NeedSubmitScheduleForTemplate?: boolean
  /**
   * 指定审批人列表
   */
  AssignApprovalList?: Array<string>
}

/**
 * DescribeTablePartitions返回参数结构体
 */
export interface DescribeTablePartitionsResponse {
  /**
   * 分区详情列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePartitionSet?: Array<TablePartition>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableScoreTrend请求参数结构体
 */
export interface DescribeTableScoreTrendRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间 秒级时间戳
   */
  StatisticsStartDate: number
  /**
   * 结束时间 秒级时间戳
   */
  StatisticsEndDate: number
  /**
   * 表id
   */
  TableId: string
  /**
   * 1:按全维度权重计算,2:按已配置维度权重计算,3:不按维度权重计算,默认1
   */
  ScoreType?: string
}

/**
 * 规则执行结果分页
 */
export interface RuleExecResultPage {
  /**
   * 记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount: number
  /**
   * 规则执行结果
   */
  Items: Array<RuleExecResult>
}

/**
 * DescribeTaskByStatusReport请求参数结构体
 */
export interface DescribeTaskByStatusReportRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 时间类型
   */
  Type?: string
  /**
   * 类型
   */
  TaskType?: string
  /**
   * 类型名称
   */
  TypeName?: string
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 聚合单元，H小时
   */
  AggregationUnit?: string
  /**
   * 周期
   */
  CycleUnit?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 责任人
   */
  InCharge?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 项目ID列表，用于多项目实例趋势筛选，当指定了 ProjectIds 的时候，ProjectId 将只用来鉴权，不做筛选
   */
  ProjectIds?: Array<string>
}

/**
 * 扩展参数
 */
export interface ExtParam {
  /**
   * key
   */
  Key?: string
  /**
   * 具体值
   */
  Value?: string
}

/**
 * 实时任务同步速度趋势
 */
export interface RealTimeTaskSpeed {
  /**
   * 同步速度条/s列表
   */
  RecordsSpeedList?: Array<RecordsSpeed>
  /**
   * 同步速度字节/s列表
   */
  BytesSpeedList?: Array<BytesSpeed>
  /**
   * 日志条数速度
   */
  RecordsLogSpeed?: Array<RecordsSpeed>
  /**
   * 日志大小速度
   */
  BytesLogSpeed?: Array<BytesSpeed>
}

/**
 * DescribeSuccessorTaskInfoList请求参数结构体
 */
export interface DescribeSuccessorTaskInfoListRequest {
  /**
   * 任务id集合
   */
  TaskIds?: Array<string>
  /**
   * 项目id
   */
  ProjectId?: string
}

/**
 * BatchForceSuccessIntegrationTaskInstances请求参数结构体
 */
export interface BatchForceSuccessIntegrationTaskInstancesRequest {
  /**
   * 实例信息
   */
  Instances: Array<SchedulerTaskInstanceInfo>
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeRealTimeTaskInstanceNodeInfo返回参数结构体
 */
export interface DescribeRealTimeTaskInstanceNodeInfoResponse {
  /**
   * 实时任务实例节点相关信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealTimeTaskInstanceNodeInfo?: RealTimeTaskInstanceNodeInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceLogDetail返回参数结构体
 */
export interface DescribeInstanceLogDetailResponse {
  /**
   * <p>日志结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: InstanceLogInfoOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeApproveList请求参数结构体
 */
export interface DescribeApproveListRequest {
  /**
   * 审批分类key
   */
  ApproveClassification: string
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 分页数
   */
  PageNumber: number
  /**
   * 自定义条件查询
   */
  Filters?: Array<FilterOptional>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderFieldOptional>
}

/**
 * DescribeDutyScheduleList请求参数结构体
 */
export interface DescribeDutyScheduleListRequest {
  /**
   * 页码，默认1
   */
  PageNumber: number
  /**
   * 页大小，默认10
   */
  PageSize: number
  /**
   * 值班表名称
   */
  Name?: string
}

/**
 * DescribeTaskLineage返回参数结构体
 */
export interface DescribeTaskLineageResponse {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestFromSource?: string
  /**
   * 通过任务ID查询集成任务信息列表
   */
  TaskLineageInfos?: Array<TaskLineageInfoPair>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SubmitWorkflow返回参数结构体
 */
export interface SubmitWorkflowResponse {
  /**
   * 执行结果
   */
  Data?: SubmitWorkflow
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CommitRuleGroupTask返回参数结构体
 */
export interface CommitRuleGroupTaskResponse {
  /**
   * 规则组执行id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupExecResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 项目信息
 */
export interface Project {
  /**
   * 项目的所在租户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目标识，英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 项目显示名称，可以为中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
  /**
   * 地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 创建者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: BaseUser
  /**
   * 租户信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tenant?: BaseTenant
  /**
   * 项目的管理员
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdminUsers?: Array<BaseUser>
  /**
   * 项目关联的集群信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Clusters?: Array<BaseClusterInfo>
  /**
   * 项目的额外配置参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * 项目状态：0：禁用，1：启用，-3:禁用中，2：启用中
   */
  Status?: number
  /**
   * 项目类型，SIMPLE：简单模式 STANDARD：标准模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   * 二级菜单
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecondModuleList?: Array<string>
  /**
   * 项目负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: BaseUser
  /**
   * 项目扩展信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceExt?: Array<WorkspaceExt>
  /**
   * 创建时间时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTimestamp?: number
}

/**
 * DescribeRealTimeTaskMetricOverview返回参数结构体
 */
export interface DescribeRealTimeTaskMetricOverviewResponse {
  /**
   * 总读取记录数
   */
  TotalRecordNumOfRead?: number
  /**
   * 总读取字节数
   */
  TotalRecordByteNumOfRead?: number
  /**
   * 总写入记录数
   */
  TotalRecordNumOfWrite?: number
  /**
   * 总写入字节数 单位字节
   */
  TotalRecordByteNumOfWrite?: number
  /**
   * 总的脏记录数据
   */
  TotalDirtyRecordNum?: number
  /**
   * 总的脏字节数 单位字节
   */
  TotalDirtyRecordByte?: number
  /**
   * 运行时长 单位s
   */
  TotalDuration?: number
  /**
   * 开始运行时间
   */
  BeginRunTime?: string
  /**
   * 目前运行到的时间
   */
  EndRunTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOfflineTaskToken返回参数结构体
 */
export interface DescribeOfflineTaskTokenResponse {
  /**
   * 长连接临时token
   */
  Token?: string
  /**
   * 长连接临时token。与Token相同含义，优先取Data，Data为空时，取Token。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateTaskNew返回参数结构体
 */
export interface CreateTaskNewResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableInfoList返回参数结构体
 */
export interface DescribeTableInfoListResponse {
  /**
   * 表信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableInfo?: Array<TableInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeFormVersionParam返回参数结构体
 */
export interface DescribeFormVersionParamResponse {
  /**
   * 结果集
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TaskCollectionParamDTO
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveWorkflowDs返回参数结构体
 */
export interface RemoveWorkflowDsResponse {
  /**
   * 是否删除成功
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetOfflineDIInstanceList请求参数结构体
 */
export interface GetOfflineDIInstanceListRequest {
  /**
   * 第几页
   */
  PageIndex: number
  /**
   * 每页几条
   */
  PageSize: number
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 无
   */
  SearchCondition?: SearchConditionNew
}

/**
 * ModifyExecStrategy返回参数结构体
 */
export interface ModifyExecStrategyResponse {
  /**
   * 规则组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchStartIntegrationTasks请求参数结构体
 */
export interface BatchStartIntegrationTasksRequest {
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务id
   */
  TaskIds?: Array<string>
  /**
   * 批量运行集成任务，目前仅实时集成用到了这个参数
   */
  StartTaskInfoSet?: Array<StartTaskInfo>
}

/**
 * CreateCustomFunction请求参数结构体
 */
export interface CreateCustomFunctionRequest {
  /**
   * 枚举值：HIVE、SPARK、DLC
   */
  Type: string
  /**
   * 枚举值：ANALYSIS(函数)、ENCRYPTION(加密函数)、AGGREGATE(聚合函数)、LOGIC(逻辑函数)、DATE_AND_TIME(日期与时间函数)、MATH(数学函数)、CONVERSION(转换函数)、STRING(字符串函数)、IP_AND_DOMAIN(IP和域名函数)、WINDOW(窗口函数)、OTHER(其他函数)
   */
  Kind: string
  /**
   * 函数名称
   */
  Name: string
  /**
   * 集群实例引擎 ID
   */
  ClusterIdentifier: string
  /**
   * 数据库名称
   */
  DbName?: string
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 函数资源文件类型
   */
  FunctionResourceFileType?: string
}

/**
 * DescribeTableBasicInfo请求参数结构体
 */
export interface DescribeTableBasicInfoRequest {
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 过滤字段
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  OrderFields?: Array<OrderField>
}

/**
 * DescribeDatasource请求参数结构体
 */
export interface DescribeDatasourceRequest {
  /**
   * 对象唯一ID
   */
  Id: number
  /**
   * production：生产，development开发
   */
  Env?: string
}

/**
 * 规则运行情况结果
 */
export interface RuleExecStat {
  /**
   * 规则运行总数
   */
  TotalCnt: number
  /**
   * 环比规则运行总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTotalCnt: number
  /**
   * 规则运行总数占比
   */
  TotalCntRatio: number
  /**
   * 规则运行总数环比变化
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTotalCntRatio: number
  /**
   * 规则触发数
   */
  TriggerCnt: number
  /**
   * 环比规则触发数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTriggerCnt: number
  /**
   * 触发占总数占比
   */
  TriggerCntRatio: number
  /**
   * 环比规则触发数变化
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTriggerCntRatio: number
  /**
   * 规则报警数
   */
  AlarmCnt: number
  /**
   * 环比规则报警数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAlarmCnt: number
  /**
   * 报警占总数占比
   */
  AlarmCntRatio: number
  /**
   * 环比报警数变化
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAlarmCntRatio: number
  /**
   * 阻塞发生数
   */
  PipelineCnt: number
  /**
   * 环比阻塞发生数
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastPipelineCnt: number
  /**
   * 阻塞占总数占比
   */
  PipelineCntRatio: number
  /**
   * 环比阻塞发生数变化
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastPipelineCntRatio: number
}

/**
 * DescribeStatisticInstanceStatusTrendOps请求参数结构体
 */
export interface DescribeStatisticInstanceStatusTrendOpsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务类型Id
   */
  TaskTypeId?: string
  /**
   * 时间类型
   */
  TimeType?: string
  /**
   * 任务类型名称
   */
  TypeName?: string
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 资源组ID
   */
  ExecutionGroupId?: string
  /**
   * 资源组名称
   */
  ExecutionGroupName?: string
  /**
   * 1
   */
  InCharge?: string
  /**
   * 1
   */
  TaskType?: number
  /**
   * 1
   */
  StateList?: Array<number | bigint>
  /**
   * D代表天，H代表小时
   */
  AggregationUnit?: string
  /**
   * 1
   */
  AverageWindowSize?: number
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 项目ID列表，用于多项目实例趋势筛选，当指定了 ProjectIds 的时候，ProjectId 将只用来鉴权，不做筛选
   */
  ProjectIds?: Array<string>
  /**
   * 指定时间点，当统计时常为整天的时候使用，必须小于 24
   */
  TimePoint?: number
}

/**
 * 列血缘聚合信息
 */
export interface ColumnAggregationLineage {
  /**
   * 表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName: string
  /**
   * 父节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId: string
  /**
   * 元数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType: string
  /**
   * 字符串类型的父节点集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentSet: string
  /**
   * 字符串类型的子节点集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChildSet: string
  /**
   * 列信息集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnInfoSet: Array<SimpleColumnInfo>
}

/**
 * UnboundProjectExecutorResource请求参数结构体
 */
export interface UnboundProjectExecutorResourceRequest {
  /**
   * 执行资源组id
   */
  ExecutorGroupId: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 可选: 需要绑定的多个项目id, 若申明将带上ProjectId一起绑定
   */
  ProjectIdList?: Array<string>
  /**
   * 需要绑定项目的资源包id集合，为空则绑定整个资源组
   */
  ExecutorResourcePackageIds?: Array<string>
}

/**
 * DescribeTableSchemaInfo返回参数结构体
 */
export interface DescribeTableSchemaInfoResponse {
  /**
   * 查询到的SchemaInfo信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaInfoList?: Array<SchemaDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DiagnosePro返回参数结构体
 */
export interface DiagnoseProResponse {
  /**
   * 结果
   */
  Data?: DiagnoseRep
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeReportTaskDetail返回参数结构体
 */
export interface DescribeReportTaskDetailResponse {
  /**
   * 1
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ReportTaskDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateWorkflowOwner返回参数结构体
 */
export interface UpdateWorkflowOwnerResponse {
  /**
   * 响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchOperationOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLineageColumns请求参数结构体
 */
export interface DescribeLineageColumnsRequest {
  /**
   * 表id
   */
  TableId: string
}

/**
 * DescribeInstanceList返回参数结构体
 */
export interface DescribeInstanceListResponse {
  /**
   * 结果
   */
  Data?: string
  /**
   * 实例列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceList?: Array<InstanceList>
  /**
   * 总条数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOpsInstanceLogList请求参数结构体
 */
export interface DescribeOpsInstanceLogListRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 数据时间
   */
  CurRunDate: string
}

/**
 * UploadContent请求参数结构体
 */
export interface UploadContentRequest {
  /**
   * 脚本上传信息
   */
  ScriptRequestInfo: ScriptRequestInfo
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 项目id
   */
  ProjectId?: string
}

/**
 * StartIntegrationTask请求参数结构体
 */
export interface StartIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件类型(START, STOP, SUSPEND, RESUME, COMMIT, TIMESTAMP)
   */
  Event?: string
  /**
   * 额外参数
   */
  ExtConfig?: Array<RecordField>
  /**
   * 操作类型描述
   */
  EventDesc?: string
}

/**
 * DescribeProject返回参数结构体
 */
export interface DescribeProjectResponse {
  /**
   * 项目信息
   */
  Data?: Project
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopIntegrationTask请求参数结构体
 */
export interface StopIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeEventCases返回参数结构体
 */
export interface DescribeEventCasesResponse {
  /**
   * 事件实例分页查询结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: EventCaseAuditLogVOCollection
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 申请列表
 */
export interface DescribeApply {
  /**
   * 申请列表详情
   */
  Rows?: Array<Apply>
  /**
   * 总分页页码
   */
  TotalPageNumber?: number
  /**
   * 总个数
   */
  TotalCount?: number
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
}

/**
 * 键值对
 */
export interface KVPair {
  /**
   * 键名
注意：此字段可能返回 null，表示取不到有效值。
   */
  K: string
  /**
   * 值，请勿传SQL(请求会被视为攻击接口)，如果有需要，请将SQL进行Base64转码并解码。
注意：此字段可能返回 null，表示取不到有效值。
   */
  V: string
}

/**
 * CreateDataSource返回参数结构体
 */
export interface CreateDataSourceResponse {
  /**
   * 主键ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 状态趋势统计
 */
export interface TaskByStatus {
  /**
   * 统计值
注意：此字段可能返回 null，表示取不到有效值。
   */
  CountGroup?: string
  /**
   * 日期
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowTimeGroup?: string
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 周期单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit?: string
  /**
   * 1
   */
  ReportTime?: string
  /**
   * 1
   */
  Count?: number
}

/**
 * DescribeFolderWorkflowList返回参数结构体
 */
export interface DescribeFolderWorkflowListResponse {
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeFolderWorkflowListData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用记录字段，与服务端约定传入合法的键值对
 */
export interface RecordField {
  /**
   * 字段名称，拓展字段名称
   */
  Name?: string
  /**
   * 字段值，拓展字段值
   */
  Value?: string
}

/**
 * DescribeIntegrationVersionNodesInfo返回参数结构体
 */
export interface DescribeIntegrationVersionNodesInfoResponse {
  /**
   * 任务节点信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Nodes?: Array<IntegrationNodeInfo>
  /**
   * 任务映射信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mappings?: Array<IntegrationNodeMapping>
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
 * DescribeRules请求参数结构体
 */
export interface DescribeRulesRequest {
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 规则组id
   */
  RuleGroupId?: number
  /**
   * 执行引擎类型，可选值：MYSQL, HIVE, SPARK, LIVY, DLC, GBASE, CDW_PG, TCHouse-P, DORIS, TCHouse-D
   */
  EngineType?: string
}

/**
 * 父任务simple信息
 */
export interface AiopsSimpleTaskDto {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 任务状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 周期类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * 任务创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 配置策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigType?: string
  /**
   * 时间维度
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeDimension?: string
  /**
   * 实例范围
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceScope?: string
  /**
   * 执行策略
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExectuorPolicy?: string
}

/**
 * 质量规则执行策略
 */
export interface RuleGroupExecStrategy {
  /**
   * <p>规则组Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * 监控类型：1-未配置，2-关联生产调度，3-离线周期检测
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorType?: number
  /**
   * <p>计算队列</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecQueue?: string
  /**
   * <p>执行资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * <p>执行资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * <p>关联的生产调度任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<ProdSchedulerTask>
  /**
   * <p>周期开始时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>周期结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 周期类型：MINUTE-分钟，HOUR-小时，DAY-天，WEEK-周，MONTH-月，YEAR-年
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>延迟调度时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime?: number
  /**
   * <p>间隔</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep?: number
  /**
   * <p>时间指定</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction?: string
  /**
   * 执行引擎类型，可选值：MYSQL, HIVE, SPARK, LIVY, DLC, GBASE, CDW_PG, TCHouse-P, DORIS, TCHouse-D
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecEngineType?: string
  /**
   * <p>执行计划</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecPlan?: string
  /**
   * <p>规则id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleId?: number
  /**
   * <p>规则名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleName?: string
  /**
   * 触发类型数组：1-手动触发，2-调度事件触发，3-周期调度触发
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerTypes?: Array<string>
  /**
   * <p>DLC资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DlcGroupName?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupName?: string
  /**
   * <p>数据库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>schema名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * <p>表名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>数据源id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * <p>任务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * <p>任务监控参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupConfig?: RuleGroupConfig
  /**
   * <p>引擎参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineParam?: string
  /**
   * <p>catalog名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * <p>执行失败是否阻塞下游</p><p>枚举值：</p><ul><li>0： 失败不阻塞（默认）</li><li>1： 失败阻塞</li></ul><p>默认值：0</p><p>仅作用于“关联生产调度”类型的质量监控</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecFailBlock?: number
}

/**
 * ResumeIntegrationTask返回参数结构体
 */
export interface ResumeIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRule返回参数结构体
 */
export interface DescribeRuleResponse {
  /**
   * 规则详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Rule
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskScript请求参数结构体
 */
export interface DescribeTaskScriptRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId: string
}

/**
 * 数据质量规则分页
 */
export interface RulePage {
  /**
   * 记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 规则列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<Rule>
}

/**
 * ModifyTaskLinksDs返回参数结构体
 */
export interface ModifyTaskLinksDsResponse {
  /**
   * 成功或失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * linkID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LinkId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 元数据字段信息
 */
export interface SchemaDetail {
  /**
   * 列
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnKey?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DescribeRule请求参数结构体
 */
export interface DescribeRuleRequest {
  /**
   * 质量规则ID
   */
  RuleId?: number
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * ModifyTaskInfoDs请求参数结构体
 */
export interface ModifyTaskInfoDsRequest {
  /**
   * <p>项目Id</p>
   */
  ProjectId: string
  /**
   * <p>任务ID</p>
   */
  TaskId: string
  /**
   * <p>执行时间，单位分钟，天/周/月/年调度才有。比如天调度，每天的02:00点执行一次，delayTime就是120分钟</p>
   */
  DelayTime?: number
  /**
   * <p>启动时间：该字段已废弃，无需填写</p>
   */
  StartupTime?: number
  /**
   * <p>自依赖类型  1:有序串行 一次一个 排队  2: 无序串行 一次一个 不排队 3:并行 一次多个；暂不支持其他值</p>
   */
  SelfDepend?: number
  /**
   * <p>生效开始时间，格式 yyyy-MM-dd HH:mm:ss</p>
   */
  StartTime?: string
  /**
   * <p>生效结束时间，格式 yyyy-MM-dd HH:mm:ss</p>
   */
  EndTime?: string
  /**
   * <p>调度配置-弹性周期配置，小时/周/月/年调度才有，小时任务指定每天的0点3点4点跑，则为 0,3,4。设置该值时，请把CycleStep字段设置为1（如果原始值不为1）。</p>
   */
  TaskAction?: string
  /**
   * <p>周期类型  0:crontab类型, 1:分钟，2:小时，3:天，4:周，5:月，6:一次性，7:用户驱动，10:弹性周期 周,11:弹性周期 月,12:年,13:即时触发Instant类型，与正常周期调度任务逻辑隔离</p>
   */
  CycleType?: number
  /**
   * <p>小时和分钟任务才有；分钟任务：5、10、15、20、30，表示每隔5【或其他值】分钟执行一次；小时任务：1、2、3、4、5、6、7、8、9、10、11、12，表示每隔1【或其他值】小时执行一次。该值大于1时，请把TaskAction字段设置为空字符串。</p>
   */
  CycleStep?: number
  /**
   * <p>cron表达式  周期类型为crontab调度才需要</p>
   */
  CrontabExpression?: string
  /**
   * <p>执行时间左闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效</p>
   */
  ExecutionStartTime?: string
  /**
   * <p>执行时间右闭区间，格式：HH:mm  小时调度才有，例如小时任务, 每日固定区间生效</p>
   */
  ExecutionEndTime?: string
  /**
   * <p>任务名，该字段废弃，请勿使用该字段重命名任务</p>
   */
  TaskName?: string
  /**
   * <p>失败重试间隔,单位分钟，创建任务的时候已经给了默认值</p>
   */
  RetryWait?: number
  /**
   * <p>失败重试次数，创建任务的时候已经给了默认值</p>
   */
  TryLimit?: number
  /**
   * <p>是否可重试，0代码不可重试，1代表可以重试；暂不支持其他值</p>
   */
  Retriable?: number
  /**
   * <p>运行优先级，4高 5中 6低；暂不支持其他值</p>
   */
  RunPriority?: number
  /**
   * <p>任务的扩展配置</p>
   */
  TaskExt?: Array<TaskExtInfo>
  /**
   * <p>执行资源组Id，需要去资源管理服务上创建调度资源组，并且绑定cvm机器</p>
   */
  ResourceGroup?: string
  /**
   * <p>资源池队列名称</p>
   */
  YarnQueue?: string
  /**
   * <p>资源组下具体执行机，any 表示可以跑在任意一台。</p>
   */
  BrokerIp?: string
  /**
   * <p>责任人，多个责任人请用分号隔开</p>
   */
  InCharge?: string
  /**
   * <p>任务备注</p>
   */
  Notes?: string
  /**
   * <p>任务参数</p>
   */
  TaskParamInfos?: Array<ParamInfo>
  /**
   * <p>源数据源Id</p>
   */
  SourceServer?: string
  /**
   * <p>目标数据源Id</p>
   */
  TargetServer?: string
  /**
   * <p>是否支持工作流依赖 yes / no 默认 no</p>
   */
  DependencyWorkflow?: string
  /**
   * <p>依赖配置,仅可修改上游任务实例配置方法</p>
   */
  DependencyConfigDTOs?: Array<DependencyConfig>
  /**
   * <p>运行耗时超时时间分钟数</p>
   */
  ExecutionTTL?: number
  /**
   * <p>脚本是否改变</p>
   */
  ScriptChange?: boolean
  /**
   * <p>任务时区，仅支持整数时区配置</p>
   */
  ScheduleTimeZone?: string
  /**
   * <p>0 正常调度 1 空跑调度；暂不支持其他值</p>
   */
  ScheduleRunType?: number
  /**
   * <p>0 并发度达到上限时，本次排队等待 1 并发度达到上限时，本次不执行，直接kill；暂不支持其他值</p>
   */
  ConcurrentStrategy?: number
  /**
   * <p>shell任务发布事件</p>
   */
  RegisterDsEventPublisherRequest?: RegisterDsEventPublisherReq
  /**
   * <p>base64编码后脚本内容</p>
   */
  Content?: string
  /**
   * <p>分钟任务相位偏移</p>
   */
  MinuteOffset?: number
}

/**
 * 批量操作结果，带失败原因
 */
export interface BatchOpsDTO {
  /**
   * 总数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 成功数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 失败数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailCount?: number
  /**
   * 失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailMessageList?: Array<FailMessage>
}

/**
 * 属性配置
 */
export interface TaskExtDsVO {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<ParamInfoDs>
  /**
   * 任务试运行扩展业务属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  DryRunExtAttributes?: Array<AttributeItemDsVO>
  /**
   * 任务试运行动态传参
注意：此字段可能返回 null，表示取不到有效值。
   */
  DryRunParameter?: Array<AttributeItemDsVO>
}

/**
 * GetBatchDetailErrorLog返回参数结构体
 */
export interface GetBatchDetailErrorLogResponse {
  /**
   * 日志返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAlarmReceiver返回参数结构体
 */
export interface DescribeAlarmReceiverResponse {
  /**
   * 告警接收人列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmReceiverInfoList?: Array<AlarmReceiverInfo>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableLineageInfo返回参数结构体
 */
export interface DescribeTableLineageInfoResponse {
  /**
   * 表血缘信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableLineageBasicInfo?: TableLineageBaseInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 快照过期治理项
 */
export interface DlcExpiredSnapshotsInfo {
  /**
   * 是否启用快照过期治理项：enable、none
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredSnapshotsEnable?: string
  /**
   * 用于运行快照过期治理项的引擎名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * 需要保留的最近快照个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetainLast?: number
  /**
   * 过期指定天前的快照
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeforeDays?: number
  /**
   * 清理过期快照的并行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxConcurrentDeletes?: number
  /**
   * 快照过期治理运行周期，单位为分钟
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalMin?: number
}

/**
 * DescribeWorkflowCanvasInfo返回参数结构体
 */
export interface DescribeWorkflowCanvasInfoResponse {
  /**
   * 工作流调度详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkflowCanvasOpsDto
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRulesByPage返回参数结构体
 */
export interface DescribeRulesByPageResponse {
  /**
   * 规则质量列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RulePage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExecutorTaskInstanceCount
 */
export interface ExecutorTaskInstanceCount {
  /**
   * 执行资源组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * 数据开发中的任务类型绑定的资源组数量等待调度的任务实例数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulingTaskCount?: number
  /**
   * 数据开发中的任务类型绑定的资源组数量运行中的人物实例数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunningInstanceCount?: number
  /**
   * 数据开发中的任务类型绑定的资源组数量等待运行的任务实例数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitingInstanceCount?: number
  /**
   * 非离线开发调度中任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  OthersTaskTypeSchedulingTaskCount?: number
  /**
   * 非离线开发运行中实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  OthersTaskTypeRunningInstanceCount?: number
  /**
   * 非离线开发等待运行实例数
注意：此字段可能返回 null，表示取不到有效值。
   */
  OthersTaskTypeWaitingInstanceCount?: string
}

/**
 * AttributeItemVO参数
 */
export interface AttributeItemDsVO {
  /**
   * Key值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * Value值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * DescribeDatabaseMeta返回参数结构体
 */
export interface DescribeDatabaseMetaResponse {
  /**
   * 数据库元数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseMeta?: DatabaseMeta
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RuleDimCnt 规则维度统计
 */
export interface RuleDimCnt {
  /**
   * 1：准确性，2：唯一性，3：完整性，4：一致性，5：及时性，6：有效性
   */
  Dim: number
  /**
   * count 数
   */
  Cnt: number
}

/**
 * 批量操作的结果返回
 */
export interface BatchOperateResult {
  /**
   * 批量操作成功数
   */
  SuccessCount: number
  /**
   * 批量操作失败数
   */
  FailedCount: number
  /**
   * 批量操作的总数
   */
  TotalCount: number
}

/**
 * 值班表列表
 */
export interface DutySchedule {
  /**
   * 值班表列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows: Array<DutyScheduleData>
  /**
   * 总条数
   */
  TotalCount: number
  /**
   * 页号
   */
  PageNumber: number
  /**
   * 页大小
   */
  PageSize: number
  /**
   * 总页数
   */
  TotalPageNumber: number
}

/**
 * DescribeLineageColumns返回参数结构体
 */
export interface DescribeLineageColumnsResponse {
  /**
   * 元数据类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreType?: Array<string>
  /**
   * 元数据类型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetastoreTypeName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 字段列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnSet?: Array<ColumnLineageInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDimensionScore请求参数结构体
 */
export interface DescribeDimensionScoreRequest {
  /**
   * 统计日期 时间戳
   */
  StatisticsDate: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 数据来源id
   */
  DatasourceId?: string
  /**
   * 过滤参数
   */
  Filters?: Array<Filter>
}

/**
 * FindAllFolder请求参数结构体
 */
export interface FindAllFolderRequest {
  /**
   * 项目ID
   */
  ProjectId: string
}

/**
 * DescribeTableSchemaInfo请求参数结构体
 */
export interface DescribeTableSchemaInfoRequest {
  /**
   * 表名称
   */
  Name: string
  /**
   * 数据库名称
   */
  DatabaseName: string
  /**
   * 数据源的类型（例如MYSQL、HIVE、KAFKA等）
   */
  MsType: string
  /**
   * 数据源id
   */
  DatasourceId: string
  /**
   * 连接类型（示例值rpc）
   */
  ConnectionType?: string
  /**
   * 元数据Database下的Schema名称
   */
  SchemaName?: string
  /**
   * 项目空间ID
   */
  ProjectId?: string
  /**
   * 环境信息
   */
  Env?: string
  /**
   * 空间模式
   */
  Model?: string
  /**
   * 开发态的datasourceId
   */
  DevDatasourceId?: string
}

/**
 * BatchStartIntegrationTasks返回参数结构体
 */
export interface BatchStartIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 本次批量操作成功任务id，用于审计
   */
  TaskNames?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIntegrationVersionNodesInfo请求参数结构体
 */
export interface DescribeIntegrationVersionNodesInfoRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 该任务选定版本的存储路径：
DescribeDsTaskVersionList 或者 DescribeDsTaskVersionInfo 返回的对应的 TaskInfo.TaskExt.Properties 下 Base64.encode($region | $bucket | $ftp.file.name) 值
   */
  TaskVersionPath: string
  /**
   * 该任务选定版本id：
DescribeDsTaskVersionList 或者 DescribeDsTaskVersionInfo 返回的对应的 VersionId 取值
   */
  TaskVersion?: string
}

/**
 * DeleteCodeTemplate请求参数结构体
 */
export interface DeleteCodeTemplateRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 模版ID
   */
  CodeTemplateId: string
}

/**
 * DisableProject返回参数结构体
 */
export interface DisableProjectResponse {
  /**
   * 无
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSuccessorOpsTaskInfos请求参数结构体
 */
export interface DescribeSuccessorOpsTaskInfosRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeSchedulerInstanceStatus请求参数结构体
 */
export interface DescribeSchedulerInstanceStatusRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务类型ID
   */
  TaskTypeId?: string
  /**
   * 执行资源组ID
   */
  ExecutionGroupId?: string
  /**
   * 执行资源组名字
   */
  ExecutionGroupName?: string
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 责任人
   */
  InCharge?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 任务ID列表
   */
  ProjectIds?: Array<string>
}

/**
 * DescribeScheduleInstances请求参数结构体
 */
export interface DescribeScheduleInstancesRequest {
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
实例列表过滤条件
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 【已废弃参数，新用户接入无需关注】
检查父任务类型,  true: 检查父任务类型;  false: 不检查父任务类型
   */
  CheckFather?: boolean
  /**
   * 【已废弃参数，新用户接入无需关注】
重跑类型, 1: 仅重跑当前实例; 2: 重跑当前实例及其子实例; 3: 仅重跑子实例
   */
  RerunType?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
实例依赖方式, 1: 任务自依赖; 2: 任务上游依赖; 3: 自依赖及其上游依赖 
   */
  DependentWay?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
重跑时是否忽略事件监听
   */
  SkipEventListening?: boolean
  /**
   * 【已废弃参数，新用户接入无需关注】
下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 查询条件
   */
  SearchCondition?: InstanceApiOpsRequest
  /**
   * 【已废弃参数，新用户接入无需关注】
访问类型
   */
  OptType?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
操作者名称
   */
  OperatorName?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
操作者id
   */
  OperatorId?: string
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 【必要参数】
项目ID
   */
  ProjectIdent?: string
  /**
   * 【已废弃参数，新用户接入无需关注】
项目名称
   */
  ProjectName?: string
  /**
   * 【必要参数】
分页查询开始页页码，默认值为 1
   */
  PageIndex?: number
  /**
   * 【必要参数】
分页查询每页返回的结果行数，默认值为 10
   */
  PageSize?: number
  /**
   * 【已废弃参数，新用户接入无需关注】
数据总数
   */
  Count?: number
  /**
   * 【已废弃参数，新用户接入无需关注】
基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 【已废弃参数，新用户接入无需关注】
是否计算总数
   */
  IsCount?: boolean
  /**
   * 【已废弃参数，新用户接入无需关注】
项目ID列表，用于多项目实例列表筛选，请注意，该字段传入时 ProjectId 字段也必须传，且传入的 ProjectIds 中的项目ID必须是当前用户有权限的项目ID，否则会由于权限校验失败报错
   */
  ProjectIds?: Array<string>
}

/**
 * DescribeRealTimeTaskSpeed返回参数结构体
 */
export interface DescribeRealTimeTaskSpeedResponse {
  /**
   * 同步速度条/s列表
   */
  RecordsSpeedList?: Array<RecordsSpeed>
  /**
   * 同步速度字节/s列表
   */
  BytesSpeedList?: Array<BytesSpeed>
  /**
   * 同步速度，包括了RecordsSpeedList和BytesSpeedList
   */
  Data?: RealTimeTaskSpeed
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyWorkflowInfo返回参数结构体
 */
export interface ModifyWorkflowInfoResponse {
  /**
   * true代表成功，false代表失败
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeFolderWorkflowList请求参数结构体
 */
export interface DescribeFolderWorkflowListRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 父文件夹ID
   */
  ParentsFolderId: string
  /**
   * 关键字
   */
  KeyWords?: string
  /**
   * 页码，默认1
   */
  PageNumber?: number
  /**
   * 页大小，默认10
   */
  PageSize?: number
}

/**
 * 规则变量替换
 */
export interface RuleFieldConfig {
  /**
   * where变量
注意：此字段可能返回 null，表示取不到有效值。
   */
  WhereConfig?: Array<FieldConfig>
  /**
   * 库表变量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableConfig?: Array<TableConfig>
}

/**
 * CheckTaskNameExist返回参数结构体
 */
export interface CheckTaskNameExistResponse {
  /**
   * 结果
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSchedulerRunTimeInstanceCntByStatus请求参数结构体
 */
export interface DescribeSchedulerRunTimeInstanceCntByStatusRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 周期类型
   */
  CycleUnit?: string
  /**
   * 时间单元 eg: 12h
   */
  TimeUnit?: string
  /**
   * 开始日期：2023-03-02
   */
  StartTime?: string
  /**
   * 结束日前：2023-03-20
   */
  EndTime?: string
  /**
   * 任务类型
   */
  TaskType?: number
  /**
   * 责任人
   */
  InCharge?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 排序字段
   */
  SortItem?: string
  /**
   * 升序降序
   */
  SortType?: string
  /**
   * 项目ID列表，如果传了 ProjectIds，则 ProjectId 不会生效，用于多项目筛选
   */
  ProjectIds?: Array<string>
}

/**
 * 数据服务通用排序参数
 */
export interface DataServiceRequestListOrder {
  /**
   * 排序参数名称
取值： 
  CreateTime 表示按照创建时间排序
  ModifyTime 表示按照更新时间排序
   */
  Name?: string
  /**
   * 排序参数顺序
   */
  Direction?: string
}

/**
 * map
 */
export interface StrToStrMap {
  /**
   * k
注意：此字段可能返回 null，表示取不到有效值。
   */
  K?: string
  /**
   * v
注意：此字段可能返回 null，表示取不到有效值。
   */
  V?: string
}

/**
 * 工作流画布详情
 */
export interface WorkflowCanvasOpsDto {
  /**
   * <p>工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流详情描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowDesc?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>所属文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>所属文件夹ids</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderIds?: Array<string>
  /**
   * <p>任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<TaskOpsDto>
  /**
   * <p>任务依赖边列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Links?: Array<LinkOpsDto>
  /**
   * <p>工作流所属用户分组id,若有多个分号隔开: a;b;c</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroupId?: string
  /**
   * <p>工作流所属用户分组名称,若有多个分号隔开: a;b;c</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroupName?: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * <p>责任人UserId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>工作流类型，周期cycle，手动manual</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowType?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * 移除孤立文件治理项
 */
export interface DlcRemoveOrphanFilesInfo {
  /**
   * 是否启用移除孤立文件治理项：enable、none
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveOrphanFilesEnable?: string
  /**
   * 用于运行移除孤立文件治理项的引擎名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * 移除指定天前的孤立文件
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeforeDays?: number
  /**
   * 移除孤立文件的并行数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxConcurrentDeletes?: number
  /**
   * 移除孤立文件治理运行周期，单位为分钟
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalMin?: number
}

/**
 * 事件实例分页查询结果
 */
export interface EventCaseAuditLogVOCollection {
  /**
   * 结果总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * 当前页记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 分页数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<EventCaseAuditLogOptDto>
}

/**
 * BatchStopIntegrationTasks请求参数结构体
 */
export interface BatchStopIntegrationTasksRequest {
  /**
   * 任务id
   */
  TaskIds: Array<string>
  /**
   * 任务类型，201为实时任务，202为离线任务
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
}

/**
 * DescribeRuleTemplatesByPage请求参数结构体
 */
export interface DescribeRuleTemplatesByPageRequest {
  /**
   * 当前页
   */
  PageNumber: number
  /**
   * 每页记录数
   */
  PageSize: number
  /**
   * 工作空间ID
   */
  ProjectId: string
  /**
   * 通用排序字段
   */
  OrderFields?: Array<OrderField>
  /**
   * 通用过滤条件
   */
  Filters?: Array<Filter>
}

/**
 * 数据资产结构
 */
export interface DataSetRecord {
  /**
   * 资产 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetId?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 数据资产名称展示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameCn?: string
  /**
   * 数据资产名称展示名称EN
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameEn?: string
  /**
   * 资产描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 资产热度
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeatValue?: number
  /**
   * 标签列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelNames?: Array<string>
  /**
   * 负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 元数据采集类型：Table View Index
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaCrawlType?: string
  /**
   * 数据资产归属的项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 生命周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeTime?: number
  /**
   * 判断是否是分区表1 是 0否
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPartitionTable?: number
  /**
   * 表字段集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableRecordFieldSet?: Array<SearchColumnDocVO>
  /**
   * 表属性评分
注意：此字段可能返回 null，表示取不到有效值。
   */
  TablePropertyScore?: TablePropertyScore
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  MsType?: string
  /**
   * 数据存储大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * 数据资产等级
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetLevel?: number
  /**
   * 数据资产状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetStatus?: number
  /**
   * 数据目录ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogIds?: Array<string>
  /**
   * 数据目录名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogNames?: Array<string>
  /**
   * 数据源 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * 数据库 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 表 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 数据资产操作选项
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperateOption?: DataAssetOption
  /**
   * 数据库模式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: string
  /**
   * 环境，取值 prod或者 dev
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environment?: string
  /**
   * 是否为视图
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsView?: boolean
  /**
   * 数据来源技术类型
取值： HIVE/MYSQL/HBASE/KAFKA等
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechnologyType?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 项目展示名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectDisplayName?: string
  /**
   * 集群 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * 存储大小，已转为如9.31TB:
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSizeWithUnit?: string
  /**
   * 多数据源信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectDatasourceList?: Array<GovDatasourceInfo>
  /**
   * 集群名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterName?: string
  /**
   * 数据源Category: 系统源-CLUSTER, DB-自定义源
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataSourceCategory?: string
  /**
   * 采集任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectId?: number
  /**
   * 采集唯一性urn
注意：此字段可能返回 null，表示取不到有效值。
   */
  Urn?: string
  /**
   * 数据资产名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetName?: string
  /**
   * 资产运行状态： 任务运行状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetRunningStatus?: string
  /**
   * 任务类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId?: number
  /**
   * 资产运行时间， 任务最近执行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecuteTime?: string
  /**
   * 资产日志，任务资产取 自动转交日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetLog?: string
  /**
   * 资产类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetType?: string
  /**
   * 任务 Job名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobName?: string
  /**
   * 资产失效时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * 安全等级值范围1-10

注意：此字段可能返回 null，表示取不到有效值。
   */
  LevelRank?: number
  /**
   * 安全等级名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LevelName?: string
  /**
   * 资产编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetCode?: string
  /**
   * 责任人 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerAccount?: number
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * 最近访问时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastAccessTime?: string
  /**
   * 引擎侧创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerByEngine?: string
  /**
   * 数仓分层 UUID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerUuid?: string
  /**
   * 数仓分层名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLayerName?: string
  /**
   * 字段数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnCount?: number
  /**
   * 关键字搜索命中的表字段列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchHitColumns?: Array<SearchColumnDocVO>
  /**
   * 标签对象集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelTagList?: Array<LabelTag>
  /**
   * 模型别名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Aliases?: Array<RegisteredModelAlias>
  /**
   * 是否已经部署服务
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsDeployed?: boolean
  /**
   * 模型标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<RegisteredModelTag>
  /**
   * 模型类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelType?: string
  /**
   * 资产全称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullName?: string
  /**
   * Catalog名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace?: string
  /**
   * Catalog来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaFrom?: string
  /**
   * 引擎侧责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineOwner?: string
}

/**
 * RemoveDatabase请求参数结构体
 */
export interface RemoveDatabaseRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称
   */
  DatabaseName: string
}

/**
 * 数据库Schema信息
 */
export interface DatabaseSchemaIInfo {
  /**
   * schema名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginDatabaseName?: string
}

/**
 * 任务运维详情
 */
export interface TaskOpsDto {
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * <p>虚拟任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualTaskId: string
  /**
   * <p>虚拟任务标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualFlag: boolean
  /**
   * <p>任务名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName: string
  /**
   * <p>工作流id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId: string
  /**
   * <p>任务为虚拟任务时，任务所在的真实工作流Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RealWorkflowId: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName: string
  /**
   * <p>文件夹id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId: string
  /**
   * <p>文件夹名字</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * <p>最近更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastUpdate: string
  /**
   * <p>任务状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge: string
  /**
   * <p>责任人用户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId: string
  /**
   * <p>调度生效日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime: string
  /**
   * <p>调度结束日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime: string
  /**
   * <p>执行时间左闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime: string
  /**
   * <p>执行时间右闭区间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime: string
  /**
   * <p>周期类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType: string
  /**
   * <p>步长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleStep: number
  /**
   * <p>调度cron表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression: string
  /**
   * <p>延时执行时间，unit=分钟</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime: number
  /**
   * <p>开始执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartupTime: number
  /**
   * <p>重试等待时间, unit=分钟</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryWait: number
  /**
   * <p>是否可重试，1 代表可以重试</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryAble: number
  /**
   * <p>调度配置-弹性周期配置，小时/周/月/年调度才有，小时任务指定每天的0点3点4点跑，则为&#39;0,3,4&#39;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction: string
  /**
   * <p>运行次数限制</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TryLimit: number
  /**
   * <p>运行优先级</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunPriority: number
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType: TaskTypeOpsDto
  /**
   * <p>指定的运行节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerIp: string
  /**
   * <p>集群name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId: string
  /**
   * <p>最小数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinDateTime: string
  /**
   * <p>最大数据时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxDateTime: string
  /**
   * <p>运行耗时超时时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionTTL: number
  /**
   * <p>自依赖类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfDepend: string
  /**
   * <p>左侧坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate: number
  /**
   * <p>顶部坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate: number
  /**
   * <p>任务备注</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Notes: string
  /**
   * <p>任务初始化策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceInitStrategy: string
  /**
   * <p>计算队列</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  YarnQueue: string
  /**
   * <p>最新调度提交时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastSchedulerCommitTime: string
  /**
   * <p>按cron表达式计算的任务开始执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NormalizedJobStartTime: string
  /**
   * <p>调度计划描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerDesc: string
  /**
   * <p>计算资源组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroup: string
  /**
   * <p>任务创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator: string
  /**
   * <p>任务依赖类型 and、or</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyRel: string
  /**
   * <p>任务工作流依赖 yes、no</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependencyWorkflow: string
  /**
   * <p>事件监听配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventListenerConfig: string
  /**
   * <p>事件驱动配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventPublisherConfig: string
  /**
   * <p>虚拟任务状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualTaskStatus: string
  /**
   * <p>任务依赖边详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskLinkInfo: LinkOpsDto
  /**
   * <p>任务产品类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductName: string
  /**
   * <p>项目id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName: string
  /**
   * <p>主账户userId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnId: string
  /**
   * <p>用户userId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId: string
  /**
   * <p>租户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId: string
  /**
   * <p>更新人昵称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUser: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
  /**
   * <p>更新人userId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId: string
  /**
   * <p>任务类型id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId: number
  /**
   * <p>任务类型描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeDesc: string
  /**
   * <p>是否展示工作流</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowWorkflow: boolean
  /**
   * <p>首次提交时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstSubmitTime: string
  /**
   * <p>首次运行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstRunTime: string
  /**
   * <p>调度描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc: string
  /**
   * <p>周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleNum: number
  /**
   * <p>表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Crontab: string
  /**
   * <p>开始日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartDate: string
  /**
   * <p>结束日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndDate: string
  /**
   * <p>周期单位</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit: string
  /**
   * <p>初始化策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InitStrategy: string
  /**
   * <p>层级</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Layer: string
  /**
   * <p>来源数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceId: string
  /**
   * <p>来源数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceType: string
  /**
   * <p>目标数据源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceId: string
  /**
   * <p>目标数据源类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceType: string
  /**
   * <p>子任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TasksStr: string
  /**
   * <p>任务版本是否已提交</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Submit: boolean
  /**
   * <p>资源组id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupId?: string
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutorGroupName?: string
  /**
   * <p>任务扩展信息(目前返沪离线同步的任务详情)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskExtInfo?: string
  /**
   * <p>任务绑定的事件信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventListenerInfos?: Array<AiOpsEventListenerDTO>
  /**
   * <p>脚本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptInfo?: AiopsScriptInfo
  /**
   * <p>DLC资源配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DLCResourceConfig?: AiopsDLCResourceConfigDto
  /**
   * <p>父任务simple信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentTaskInfos?: AiopsSimpleTaskDto
  /**
   * <p>资源获取标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtResourceFlag?: ExtResourceFlagDto
  /**
   * <p>父任务simple信息(新)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewParentTaskInfos?: Array<AiopsSimpleTaskDto>
  /**
   * <p>任务自依赖类型：<br>yes： 任务需满足自依赖<br>no：任务无需满足自依赖</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelfWorkFlowDependType?: string
  /**
   * <p>允许重跑类型，ALL 表示无论实例运行成功还是失败都允许重跑，NONE表示无论成功或者失败都不允许重跑，FAILURE 表示只有运行失败才能重跑</p>
   */
  AllowRedoType?: string
  /**
   * <p>负责人Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>当前用户对该任务的权限列表， 当前支持<br>CAN_MANAGE : 有权限管理操作</p>
   */
  Privileges?: Array<string>
  /**
   * <p>bundle客户端唯一id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>bundle客户端信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>工作流类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowType?: string
  /**
   * <p>任务扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskExtDTO?: TaskExtOpsDto
  /**
   * <p>任务时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTimeZone?: string
  /**
   * <p>代理任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyTaskId?: string
  /**
   * <p>代理任务类型ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyTaskTypeId?: number
  /**
   * <p>对象权限</p><p>枚举值：</p><ul><li>CAN_MANAGE： 管理权限</li><li>CAN_VIEW： 只读权限</li><li>NO_PERMISSIONS： 无权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
}

/**
 * DeleteLink返回参数结构体
 */
export interface DeleteLinkResponse {
  /**
   * 是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RenewWorkflowSchedulerInfoDs请求参数结构体
 */
export interface RenewWorkflowSchedulerInfoDsRequest {
  /**
   * <p>项目ID</p>
   */
  ProjectId: string
  /**
   * <p>工作流ID</p>
   */
  WorkflowId: string
  /**
   * <p>延迟时间</p>
   */
  DelayTime?: number
  /**
   * <p>启动时间</p>
   */
  StartupTime?: number
  /**
   * <p>任务依赖</p>
   */
  SelfDepend?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>指定运行时间</p>
   */
  TaskAction?: string
  /**
   * <p>调度周期时间单位</p>
   */
  CycleType?: string
  /**
   * <p>调度周期</p>
   */
  CycleStep?: number
  /**
   * <p>执行时间左闭区间</p>
   */
  ExecutionStartTime?: string
  /**
   * <p>执行时间右闭区间</p>
   */
  ExecutionEndTime?: string
  /**
   * <p>任务初始化策略，T_PLUS_1、T_PLUS_0、T_MINUS_1</p>
   */
  InstanceInitStrategy?: string
  /**
   * <p>工作流依赖，yes or no</p>
   */
  DependencyWorkflow?: string
  /**
   * <p>CrontabExpression</p>
   */
  CrontabExpression?: string
  /**
   * <p>0：不修改<br>1：将任务的上游依赖配置改为默认值</p>
   */
  ModifyCycleValue?: string
  /**
   * <p>是否开启日历调度 1 开启 0关闭</p>
   */
  CalendarOpen?: string
  /**
   * <p>日历名称</p>
   */
  CalendarName?: string
  /**
   * <p>日历id</p>
   */
  CalendarId?: string
  /**
   * <p>时区</p>
   */
  ScheduleTimeZone?: string
  /**
   * <p>是否自动清理不支持的任务链接</p>
   */
  ClearLink?: boolean
  /**
   * <p>ModifyCycleValue为1的时候生效，表示默认修改的上游依赖-时间维度</p>
   */
  MainCyclicConfig?: string
  /**
   * <p>ModifyCycleValue为1的时候生效，表示默认修改的上游依赖-实例范围</p>
   */
  SubordinateCyclicConfig?: string
  /**
   * <p>分钟任务相位偏移</p>
   */
  MinuteOffset?: number
}

/**
 * 值班信息表
 */
export interface DutyScheduleDetailsInfo {
  /**
   * 值班日期
   */
  Day: string
  /**
   * 值班信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duty: Array<Duty>
}

/**
 * DescribeInstanceLastLog返回参数结构体
 */
export interface DescribeInstanceLastLogResponse {
  /**
   * 日志
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 过去七天（不算当天）表的热度值
 */
export interface TableHeat {
  /**
   * <p>表ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * <p>统计日期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DayTime?: string
  /**
   * <p>表热度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Heat?: number
  /**
   * <p>表热度最大值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxHeat?: number
}

/**
 * DescribeExecStrategy请求参数结构体
 */
export interface DescribeExecStrategyRequest {
  /**
   * 规则组Id
   */
  RuleGroupId?: number
  /**
   * 项目Id
   */
  ProjectId?: string
}

/**
 * 查询数据服务API的发布态信息详情出参
 */
export interface DescribeDataServicePublishedApiDetailResp {
  /**
   * <p>服务Api名称</p>
   */
  ApiName?: string
  /**
   * <p>服务请求Path</p>
   */
  PathUrl?: string
  /**
   * <p>服务责任人名称</p>
   */
  OwnerName?: string
  /**
   * <p>服务请求方式</p>
   */
  RequestType?: string
  /**
   * <p>服务标签名称集合</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiTagNames?: string
  /**
   * <p>服务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiDescription?: string
  /**
   * <p>服务请求返回示例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestExample?: string
  /**
   * <p>服务请求成功返回示例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestSuccess?: string
  /**
   * <p>服务请求失败返回示例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestError?: string
  /**
   * <p>服务请求参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestParam?: Array<DataServiceRequestParam>
  /**
   * <p>服务响应参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseParam?: Array<DataServiceResponseParam>
  /**
   * <p>最大qps</p>
   */
  MaxAllowQps?: number
  /**
   * <p>最大记录数</p>
   */
  MaxAllowPageSize?: number
  /**
   * <p>超时时间，单位ms</p>
   */
  TimeoutPeriod?: number
  /**
   * <p>ApiId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiId?: string
  /**
   * <p>认证方式</p><p>枚举值：</p><ul><li>0： 免认证</li><li>1： 应用认证</li><li>2： OAuth2.0认证</li></ul>
   */
  AuthType?: number
  /**
   * <p>请求地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GatewayApiUrl?: string
  /**
   * <p>服务Api状态 1:已上线  3:已下线</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiStatus?: number
  /**
   * <p>是否开启分页</p><p>枚举值：</p><ul><li>0： 开启分页</li><li>1： 未开启</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnablePage?: number
}

/**
 * CreateHiveTable请求参数结构体
 */
export interface CreateHiveTableRequest {
  /**
   * 数据源id
   */
  DatasourceId: string
  /**
   * 数据库名称
   */
  Database: string
  /**
   * base64转码之后的建表语句
   */
  DDLSql: string
  /**
   * 表权限 ，默认为0:项目共享;1:仅个人与管理员
   */
  Privilege: number
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 数据库类型
   */
  Type?: string
  /**
   * 责任人
   */
  Incharge?: string
  /**
   * 数据优化引擎
   */
  DataOptimizationResource?: string
  /**
   * 是否开启数据优化
   */
  SmartOptimizerWritten?: string
  /**
   * 数据优化针对的表
   */
  TableName?: string
  /**
   * 数据优化资源组
   */
  ResourceGroupName?: string
}

/**
 * 数据运维脚本信息
 */
export interface AiopsScriptInfo {
  /**
   * 脚本内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScriptContent: string
  /**
   * 脚本所在COS的路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosPath: string
  /**
   * 脚本所在COS的地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosRegion: string
  /**
   * 脚本所在COS的桶名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucketName: string
}

/**
 * BatchKillIntegrationTaskInstances返回参数结构体
 */
export interface BatchKillIntegrationTaskInstancesResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 实际传的为taskId
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskNames?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunTasksByMultiWorkflow请求参数结构体
 */
export interface RunTasksByMultiWorkflowRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 工作流id列表
   */
  WorkflowIds: Array<string>
  /**
   * 是否补录中间实例 0.不补录 1.补录实例
   */
  EnableMakeUp: number
}

/**
 * 注册模型标签
 */
export interface RegisteredModelTag {
  /**
   * tag key
   */
  Key?: string
  /**
   * tag value
   */
  Value?: string
}

/**
 * 事件监听器
 */
export interface EventListenerOpsDto {
  /**
   * 事件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventName?: string
  /**
   * 关键字，如果是任务，则是任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 触发方式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 事件属性
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTimestamp?: string
}

/**
 * CheckIntegrationTaskNameExists请求参数结构体
 */
export interface CheckIntegrationTaskNameExistsRequest {
  /**
   * 任务名称
   */
  TaskName: string
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 同步类型1.单表同步，2.解决方案
   */
  SyncType?: number
}

/**
 * DescribeWorkflowSchedulerInfoDs返回参数结构体
 */
export interface DescribeWorkflowSchedulerInfoDsResponse {
  /**
   * 数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: WorkflowScheduleDtoDs
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRuleGroupTable返回参数结构体
 */
export interface DescribeRuleGroupTableResponse {
  /**
   * 数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleGroupTable
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 日评分信息
 */
export interface DailyScoreInfo {
  /**
   * 统计日期 时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatisticsDate: number
  /**
   * 评分
注意：此字段可能返回 null，表示取不到有效值。
   */
  Score: number
}

/**
 * SuspendIntegrationTask请求参数结构体
 */
export interface SuspendIntegrationTaskRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 事件类型(START, STOP, SUSPEND, SUSPEND_WITHOUT_SP,RESUME, COMMIT, TIMESTAMP)
   */
  Event?: string
}

/**
 * 表的分区数据
 */
export interface TablePartition {
  /**
   * 分区名称
   */
  PartitionName?: string
  /**
   * 分区记录数
   */
  RecordCount?: number
  /**
   * 分区数据存储大小，字节数
   */
  StorageSize?: string
  /**
   * 分区创建时间
   */
  CreateTime?: string
  /**
   * 分区修改时间
   */
  ModifiedTime?: string
  /**
   * 分区数据存储大小，已转为适合的单位
   */
  StorageSizeWithUnit?: string
  /**
   * 文件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  NumFiles?: number
  /**
   * 平均文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  AverageFileSizeWithUnit?: string
}

/**
 * 任务提交预校验详细信息
 */
export interface TaskSubmitPreCheckDetailInfo {
  /**
   * 任务编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * 项目编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 责任人编号
注意：此字段可能返回 null，表示取不到有效值。
   */
  InChargeId?: string
  /**
   * 责任人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
}

/**
 * DescribeDependOpsTasks返回参数结构体
 */
export interface DescribeDependOpsTasksResponse {
  /**
   * 画布任务和链接信息
   */
  Data?: OpsTaskCanvasInfoList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRuleTemplate返回参数结构体
 */
export interface DeleteRuleTemplateResponse {
  /**
   * 删除成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据质量规则
 */
export interface Rule {
  /**
   * 规则ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleId?: number
  /**
   * 规则组ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleGroupId?: number
  /**
   * 数据表Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 规则名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 规则类型：1-系统模版，2-自定义模版，3-自定义SQL
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * 规则模板Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleTemplateId?: number
  /**
   * 规则模板概述
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleTemplateContent?: string
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityDim?: number
  /**
   * 源数据对象类型：1-常量，2-离线表级，3-离线字段级别
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectType?: number
  /**
   * 规则适用的源数据对象类型（1：数值，2：字符串）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectDataType?: number
  /**
   * 源字段详细类型，INT、STRING
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectDataTypeName?: string
  /**
   * 源字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceObjectValue?: string
  /**
   * 检测范围类型：1-全表，2-条件扫描
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConditionType?: number
  /**
   * 条件扫描WHERE条件表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConditionExpression?: string
  /**
   * 自定义SQL
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomSql?: string
  /**
   * 报警触发条件
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareRule?: CompareRule
  /**
   * 告警级别：1-低，2-中，3-高
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmLevel?: number
  /**
   * 规则描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 规则配置人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * 目标库Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetDatabaseId?: string
  /**
   * 目标库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetDatabaseName?: string
  /**
   * 目标表Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTableId?: string
  /**
   * 目标表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetTableName?: string
  /**
   * 目标字段过滤条件表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetConditionExpr?: string
  /**
   * 源字段与目标字段关联条件on表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelConditionExpr?: string
  /**
   * 自定义模版sql表达式参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldConfig?: RuleFieldConfig
  /**
   * 是否关联多表
注意：此字段可能返回 null，表示取不到有效值。
   */
  MultiSourceFlag?: boolean
  /**
   * 是否where参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  WhereFlag?: boolean
  /**
   * 模版原始SQL
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateSql?: string
  /**
   * 模版子维度：0.父维度类型,1.一致性: 枚举范围一致性,2.一致性：数值范围一致性,3.一致性：字段数据相关性
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubQualityDim?: number
  /**
   * 目标数据对象类型：1-常量，2-离线表级，3-离线字段级别
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectType?: number
  /**
   * 目标字段数据类型：1-数值，2-字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectDataType?: number
  /**
   * 目标字段详细类型，INT、STRING
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectDataTypeName?: string
  /**
   * 目标字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetObjectValue?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceEngineTypes?: Array<number | bigint>
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableOwnerName?: string
  /**
   * 执行策略信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecStrategy?: RuleGroupExecStrategy
  /**
   * 订阅信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subscription?: RuleGroupSubscribe
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 数据源 id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: number
  /**
   * 数据库 id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 监控是否开启：0-关闭，1-开启
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorStatus?: number
  /**
   * 触发条件
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerCondition?: string
  /**
   * 0或者未返回或者null：未定义，1：生产，2：开发
注意：此字段可能返回 null，表示取不到有效值。
   */
  DsEnvType?: number
  /**
   * 数据源类型：2-HIVE(EMR-Hive)，3-DLC，5-TCHouse-P，6-ICEBERG(EMR-Iceberg)，7-DORIS，8-TCHouse-D，9-EMR-StarRocks，11-TCHouse-X
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: number
  /**
   * 模式名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * 目标模式名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSchemaName?: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据库名称 
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailMsg?: string
  /**
   * 任务类型（同MonitorType）：1-未配置，2-关联生产调度，3-离线周期检测
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupType?: string
  /**
   * 编排任务id
注意：此字段可能返回 null，表示取不到有效值。
   */
  AspectTaskId?: string
  /**
   * 目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * 目标目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetCatalogName?: string
}

/**
 * DescribeRuleTemplate请求参数结构体
 */
export interface DescribeRuleTemplateRequest {
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 规则模板Id
   */
  TemplateId?: number
}

/**
 * 数据质量自定义规则时的sql表达式解析对象
 */
export interface SqlExpression {
  /**
   * sql表达式表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableExpressions?: Array<SqlExpressionTable>
  /**
   * sql表达式字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamExpressions?: Array<string>
  /**
   * 新增模型检测类系统模板sql中占位符集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemTemplateExpressions?: Array<string>
}

/**
 * DescribeTaskByCycle请求参数结构体
 */
export interface DescribeTaskByCycleRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 1
   */
  InCharge?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 项目ID列表筛选
   */
  ProjectIds?: Array<string>
  /**
   * 资源组ID列表筛选
   */
  ResourceGroupIds?: Array<string>
  /**
   * 任务类型ID筛选
   */
  TaskTypeIdList?: Array<string>
}

/**
 * DescribeProjectUsers返回参数结构体
 */
export interface DescribeProjectUsersResponse {
  /**
   * 项目列表
   */
  Data?: ProjectUsersPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Id包装对象
 */
export interface CommonId {
  /**
   * Id值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id: string
}

/**
 * CreateRuleTemplate请求参数结构体
 */
export interface CreateRuleTemplateRequest {
  /**
   * 模版类型：1-系统模版，2-用户自定义模版
   */
  Type?: number
  /**
   * 模板名称
   */
  Name?: string
  /**
   * 质量维度：1-准确性，2-唯一性，3-完整性，4-一致性，5-及时性，6-有效性
   */
  QualityDim?: number
  /**
   * 源数据对象类型：1-常量，2-离线表级，3-离线字段级别
   */
  SourceObjectType?: number
  /**
   * 模板描述
   */
  Description?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
   */
  SourceEngineTypes?: Array<number | bigint>
  /**
   * 是否关联其它库表
   */
  MultiSourceFlag?: boolean
  /**
   * SQL 表达式
   */
  SqlExpression?: string
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 是否添加where参数
   */
  WhereFlag?: boolean
}

/**
 * 数据排布治理项
 */
export interface DlcRewriteDataInfo {
  /**
   * 是否启用数据重排布治理项：enable（启动）、disable（不启用，默认）
注意：此字段可能返回 null，表示取不到有效值。
   */
  RewriteDataEnable?: string
  /**
   * 用于运行数据重排布治理项的引擎名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * 重排布任务执行的文件个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinInputFiles?: number
  /**
   * 数据重排布写后的数据文件大小，单位为字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetFileSizeBytes?: number
  /**
   * 数据重排布治理运行周期，单位为分钟
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalMin?: number
}

/**
 * 表一行数据
 */
export interface TableRecord {
  /**
   * 表一行数据，包含多个Field
   */
  TableRecordFieldSet: Array<TableRecordField>
}

/**
 * 分页查询工作流画布运行起止时间
 */
export interface WorkFlowExecuteDtoByPage {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * data
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<WorkFlowExecuteDto>
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
}

/**
 * SetTaskAlarmNew请求参数结构体
 */
export interface SetTaskAlarmNewRequest {
  /**
   * 设置任务超时告警和失败告警信息
   */
  AlarmInfoList: Array<AlarmInfo>
  /**
   * 项目Id
   */
  ProjectId: string
}

/**
 * 质量概览表排行结果
 */
export interface TopTableStat {
  /**
   * 告警表列表
   */
  AlarmTables: Array<TopTableStatItem>
  /**
   * 阻塞表列表
   */
  PipelineTables: Array<TopTableStatItem>
}

/**
 * DescribeCodeTemplateDetail请求参数结构体
 */
export interface DescribeCodeTemplateDetailRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 模版Id
   */
  CodeTemplateId: string
  /**
   * 是否需要返回脚本内容，默认false。
   */
  NeedReturnScriptContent?: boolean
}

/**
 * DescribeRuleExecDetail返回参数结构体
 */
export interface DescribeRuleExecDetailResponse {
  /**
   * 规则执行结果详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: RuleExecResultDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用过滤器
 */
export interface Filter {
  /**
   * <p>过滤字段名称</p>
   */
  Name?: string
  /**
   * <p>过滤值列表</p>
   */
  Values?: Array<string>
}

/**
 * 键值对
 */
export interface Pair {
  /**
   * 键名
   */
  Key: string
  /**
   * 值
   */
  Value: string
  /**
   *  唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
}

/**
 * DeleteIntegrationTask返回参数结构体
 */
export interface DeleteIntegrationTaskResponse {
  /**
   * 任务删除成功与否标识
   */
  Data?: boolean
  /**
   * 任务删除成功与否标识
0表示删除成功
1 表示失败，失败原因见 DeleteErrInfo
100 表示running or suspend task can't be deleted失败，失败原因也会写到DeleteErrInfo里面
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteFlag?: number
  /**
   * 删除失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteErrInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 建dlc表所需信息
 */
export interface TableBaseInfo {
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 数据表所属数据源名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceConnectionName?: string
  /**
   * 表备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableComment?: string
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 数据格式类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableFormat?: string
  /**
   * 用户昵称
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserAlias?: string
  /**
   * 建表用户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserSubUin?: string
  /**
   * 数据治理配置项
注意：此字段可能返回 null，表示取不到有效值。
   */
  GovernPolicy?: DlcDataGovernPolicy
  /**
   * 库数据治理是否关闭，关闭：true，开启：false
注意：此字段可能返回 null，表示取不到有效值。
   */
  DbGovernPolicyIsDisable?: string
}

/**
 * BatchCreateTaskVersionAsync返回参数结构体
 */
export interface BatchCreateTaskVersionAsyncResponse {
  /**
   * <p>批量操作返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: BatchTaskOperateNew
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 搜索条件
 */
export interface SearchConditionInstanceNew {
  /**
   * 执行空间，可选 
 "DRY_RUN"
   */
  ExecutionSpace: string
  /**
   * 业务产品，可选: <DATA_DEV / DATA_QUALITY / DATA_INTEGRATION，默认DATA_DEV。非空。默认 自身项目
   */
  ProductName?: string
  /**
   * 资源组信息，可选
   */
  ResourceGroup?: string
}

/**
 * DescribeInstanceByCycle请求参数结构体
 */
export interface DescribeInstanceByCycleRequest {
  /**
   * 1
   */
  ProjectId?: string
  /**
   * 1
   */
  TenantId?: string
}

/**
 * 值班信息
 */
export interface Duty {
  /**
   * 值班Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DutyScheduleId: number
  /**
   * 值班开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime: string
  /**
   * 值班结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime: string
  /**
   * 值班人员
注意：此字段可能返回 null，表示取不到有效值。
   */
  DutyPersons: Array<DutyPerson>
}

/**
 * 列血缘对
 */
export interface ColumnLineagePair {
  /**
   * 列血缘来源方
   */
  Sources: Array<ColumnLineage>
  /**
   * 列血缘目标方
   */
  Target: ColumnLineage
}

/**
 * DescribeThirdTaskRunLog请求参数结构体
 */
export interface DescribeThirdTaskRunLogRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 实例数据时间
   */
  CurRunDate: string
}

/**
 * DescribeIntegrationStatisticsTaskStatus返回参数结构体
 */
export interface DescribeIntegrationStatisticsTaskStatusResponse {
  /**
   * 统计结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusData?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * JudgeResourceFile请求参数结构体
 */
export interface JudgeResourceFileRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 资源路径
   */
  FilePath: string
}

/**
 * UploadResource返回参数结构体
 */
export interface UploadResourceResponse {
  /**
   * 资源文件信息列表
   */
  Data?: Array<UserFileDTONew>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTaskLinksDs请求参数结构体
 */
export interface ModifyTaskLinksDsRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 父任务ID
   */
  TaskFrom: string
  /**
   * 子任务ID
   */
  TaskTo: string
  /**
   * 子任务工作流
   */
  WorkflowId: string
  /**
   * 父任务工作流
   */
  RealFromWorkflowId: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
  /**
   * 父子任务之间的依赖关系
    正常的依赖父任务全部实例  启用
    normal_all(1),
    normal_first_one(2), 正常的依赖父任务 第一个
    normal_last_one(3), 正常的依赖父任务 最后一个
    normal_any_one(4), 正常的依赖父任务 任意一个
    normal_specific_one(5), 正常的依赖父任务 指定的一个
    self(6), 自身依赖，可能用不到

     非正常的依赖父任务全部实例  启用（向前依赖  明天)
    non_normal_all_forward(11),
    non_normal_first_one_forward(12), 非正常的依赖父任务 第一个
    non_normal_last_one_forward(13), 非正常的依赖父任务 最后一个
    non_normal_any_one_forward(14), 非正常的依赖父任务 任意一个
    non_normal_specific_one_forward(15),非正常的依赖父任务 指定一个

    非正常的依赖父任务全部实例  启用（向后依赖 昨天）
    non_normal_all_backward(21),
    non_normal_first_one_backward(22), 非正常的依赖父任务 第一个
    non_normal_last_one_backward(23), 非正常的依赖父任务 最后一个
    non_normal_any_one_backward(24), 非正常的依赖父任务 任意一个
    non_normal_specific_one_backward(25) 非正常的依赖父任务 指定一个
   */
  LinkDependencyType?: string
  /**
   * 额外的属性信息 如分支节点、归并节点信息
   */
  LinkExt?: string
}

/**
 * 通用排序字段名和排序方向
 */
export interface OrderCondition {
  /**
   * name
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 降序DESC; 升序ASC
注意：此字段可能返回 null，表示取不到有效值。
   */
  Direction: string
}

/**
 * ds参数map结构体
 */
export interface ParamMapDsDto {
  /**
   * k
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * v
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * DescribeOpsMakePlanInstances返回参数结构体
 */
export interface DescribeOpsMakePlanInstancesResponse {
  /**
   * 补录计划实例分页查询结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: MakePlanInstanceOpsDtoCollection
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseInfoList请求参数结构体
 */
export interface DescribeDatabaseInfoListRequest {
  /**
   * 过滤参数
   */
  Filters: Array<Filter>
  /**
   * 连接类型
   */
  ConnectionType: string
}

/**
 * CreateBaseProject请求参数结构体
 */
export interface CreateBaseProjectRequest {
  /**
   * 项目信息
   */
  Project: BaseProject
}

/**
 * DescribeRuleExecLog请求参数结构体
 */
export interface DescribeRuleExecLogRequest {
  /**
   * 规则执行Id
   */
  RuleExecId: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 规则组执行id
   */
  RuleGroupExecId: number
}

/**
 * DescribeIntegrationTask返回参数结构体
 */
export interface DescribeIntegrationTaskResponse {
  /**
   * <p>任务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfo?: IntegrationTaskInfo
  /**
   * <p>采集器统计信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentStatus?: AgentStatus
  /**
   * <p>任务版本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskVersion?: TaskVersionInstance
  /**
   * <p>历史实例信息</p>
   */
  TaskVersionList?: Array<RealtimeTaskInstanceVO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDataModel请求参数结构体
 */
export interface CreateDataModelRequest {
  /**
   * 云应用的实例id
   */
  CloudappId: string
  /**
   * 用户的子账号id
   */
  UserId: string
  /**
   * Wedata数据建模购买参数，包年包月类型单位，年：y，月：m，默认m
   */
  TimeUnit?: string
  /**
   * Wedata数据建模购买参数，购买时长，默认1
   */
  TimeSpan?: number
  /**
   * Wedata数据建模购买参数，是否自动续费，是：1，否：0，默认0
   */
  AutoRenewFlag?: number
  /**
   * Wedata数据建模购买参数，标准版：DATA_MODEL_STANDARD，企业版：DATA_MODEL_PRO，默认DATA_MODEL_STANDARD
   */
  DataModelVersion?: string
}

/**
 * DescribeCodeTemplateDetail返回参数结构体
 */
export interface DescribeCodeTemplateDetailResponse {
  /**
   * 代码详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CodeTemplateDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务告警通知疲劳度配置，包括通知次数、间隔、免打扰时间。
 */
export interface NotificationFatigue {
  /**
   * 通知次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  NotifyCount?: number
  /**
   * 通知间隔，单位分钟。
注意：此字段可能返回 null，表示取不到有效值。
   */
  NotifyInterval?: number
  /**
   * 免打扰时间，例如示例值每周一、周二的00:00到09:00免打扰
注意：此字段可能返回 null，表示取不到有效值。
   */
  QuietIntervals?: Array<AlarmQuietInterval>
}

/**
 * CreateHiveTableByDDL请求参数结构体
 */
export interface CreateHiveTableByDDLRequest {
  /**
   * 数据源ID
   */
  DatasourceId: string
  /**
   * 数据库
   */
  Database: string
  /**
   * 建hive表ddl的base64编码
   */
  DDLSql: string
  /**
   * 表权限 ，默认为0:项目共享;1:仅个人与管理员
   */
  Privilege: number
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 目标表类型(HIVE或GBASE)
   */
  Type: string
  /**
   * 责任人
   */
  Incharge?: string
  /**
   * schema名称
   */
  SchemaName?: string
  /**
   * 是否异步建表
   */
  Async?: boolean
  /**
   * 数据优化使用的资源
   */
  DataOptimizationResource?: string
  /**
   * 是否开启数据优化
   */
  SmartOptimizerWritten?: string
  /**
   * 数据优化表名
   */
  TableName?: string
  /**
   * 数据优化资源组
   */
  ResourceGroupName?: string
}

/**
 * DescribeFormVersionParam请求参数结构体
 */
export interface DescribeFormVersionParamRequest {
  /**
   * 项目Id
   */
  ProjectId: string
  /**
   * 模版Id
   */
  CodeTemplateId: string
  /**
   * 脚本中的参数
   */
  OriginalParams?: Array<string>
  /**
   * 页码
   */
  Page?: number
  /**
   * 页号
   */
  Size?: number
  /**
   * 来源 studio(Studio脚本)/codeTemplate(代码模版)
   */
  Source?: string
}

/**
 * 数据质量数据来源数据库
 */
export interface DatabaseInfo {
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据源Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 数据库id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 实例Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: number
  /**
   * 数据库原始名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginDatabaseName?: string
  /**
   * schema名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginSchemaName?: string
  /**
   * 0或者未返回.未定义，1.生产 2.开发
注意：此字段可能返回 null，表示取不到有效值。
   */
  DsEnvType?: number
  /**
   * EMR引擎部署方式：CVM/TKE
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterDeployType?: string
  /**
   * 模式名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * 是否展示目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowEnableCatalog?: boolean
}

/**
 * 表生命周期相关信息
 */
export interface LifecycleInfo {
  /**
   * 生命周期值，如果PartitionLifeCycle=custom时，表示自定义生命周期
注意：此字段可能返回 null，表示取不到有效值。
   */
  Lifecycle?: number
  /**
   * 列名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<string>
  /**
   * 日期格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateFormat?: Array<string>
}

/**
 * GetIntegrationNodeColumnSchema返回参数结构体
 */
export interface GetIntegrationNodeColumnSchemaResponse {
  /**
   * 字段列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schemas?: Array<IntegrationNodeSchema>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopIntegrationTask返回参数结构体
 */
export interface StopIntegrationTaskResponse {
  /**
   * 操作成功与否标识
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDsTaskVersionInfo请求参数结构体
 */
export interface DescribeDsTaskVersionInfoRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 版本
   */
  TaskVersion: string
  /**
   * 项目id
   */
  ProjectId?: string
}

/**
 * DescribeTableContentPreview请求参数结构体
 */
export interface DescribeTableContentPreviewRequest {
  /**
   * <p>表ID</p>
   */
  TableId: string
  /**
   * <p>组件类型枚举值，支持的值有 HDFS/HBASE/HIVE/KAFKA</p>
   */
  TechnologyType: string
  /**
   * <p>集群id</p>
   */
  ClusterId: string
  /**
   * <p>资源类型枚举值，支持的值有TOPIC/PATH/TABLE/DATABASE</p>
   */
  ResourceType: string
  /**
   * <p>表名</p>
   */
  TableName: string
  /**
   * <p>项目id</p>
   */
  ProjectId: string
  /**
   * <p>预览的行数，默认10行</p>
   */
  RowNum?: number
  /**
   * <p>数据库名，kafka或其他无数据库概念的不填</p>
   */
  DatabaseName?: string
  /**
   * <p>异步查询预览结果时填写</p>
   */
  TaskId?: string
  /**
   * <p>分区信息</p>
   */
  PartitionName?: string
  /**
   * <p>资源组ID</p>
   */
  ResourceGroupId?: string
  /**
   * <p>执行SQL</p>
   */
  Sql?: string
  /**
   * <p>引擎名</p>
   */
  EngineId?: string
  /**
   * <p>引擎类型详情</p><ul><li>SparkSQL：SparkSQL</li><li>PrestoSQL：Presto</li><li>SparkBatch：Spark作业</li><li>StandardPresto：Presto</li><li>StandardSpark：Spark</li></ul>
   */
  EngineTypeDetail?: string
  /**
   * <p>数据源ID</p>
   */
  DatasourceId?: number
}

/**
 * 任务信息
 */
export interface OpsTaskCanvasDto {
  /**
   * 任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName: string
  /**
   * 工作流id
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId: string
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName: string
  /**
   * 项目标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent: string
  /**
   * 任务状态，'Y','F','O','T','INVALID' 分别表示调度中、已停止、已暂停、停止中、已失效
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeId: number
  /**
   * 任务类型描述，其中任务类型id和任务类型描述的对应的关系为
20	通用数据同步任务
21	JDBC SQL
22	Tbase
25	数据ETL
30	Python
31	PySpark
34	Hive SQL
35	Shell
36	Spark SQL
37	HDFS到HBase
38	SHELL
39	Spark
45	DATA_QUALITY
55	THIVE到MYSQL
56	THIVE到PG
66	HDFS到PG
67	HDFS到Oracle
68	HDFS到MYSQL
69	FTP到HDFS
70	HIVE SQL
72	HIVE到HDFS
75	HDFS到HIVE
81	PYTHONSQL脚本
82	SPARKSCALA计算
83	虫洞任务
84	校验对账文件
85	HDFS到THIVE
86	TDW到HDFS
87	HDFS到TDW
88	校验对账文件
91	FLINK任务
92	MapReduce
98	custom topology
99	kafkatoHDFS
100	kafkatoHbase
101	MYSQL导入至HIVE(DX)
104	MYSQL到HIVE
105	HIVE到MYSQL
106	SQL SERVER到HIVE
107	HIVE到SQL SERVER
108	ORACLE到HIVE
109	HIVE到ORACLE
111	HIVE到MYSQL(NEW)
112	HIVE到PG
113	HIVE到PHOENIX
118	MYSQL到HDFS
119	PG到HDFS
120	ORACLE到HDFS
121	数据质量
10000	自定义业务
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeDesc: string
  /**
   * 项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId: string
  /**
   * 文件夹名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderName: string
  /**
   * 文件夹id
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId: string
  /**
   * 最近提交时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstSubmitTime: string
  /**
   * 首次运行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstRunTime: string
  /**
   * 调度计划展示描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc: string
  /**
   * 负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge: string
  /**
   * 调度周期类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleUnit: string
  /**
   * 画布x轴坐标点
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate: number
  /**
   * 画布y轴坐标点
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate: number
  /**
   * 跨工作流虚拟任务标识；true标识跨工作流任务；false标识本工作流任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  VirtualFlag: boolean
  /**
   * 弹性周期配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskAction: string
  /**
   * 延迟时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTime: number
  /**
   * 执行开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionStartTime?: string
  /**
   * 执行结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecutionEndTime?: string
  /**
   * 层级
注意：此字段可能返回 null，表示取不到有效值。
   */
  Layer?: string
  /**
   * 来源数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceId?: string
  /**
   * 来源数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServiceType?: string
  /**
   * 目标数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceId?: string
  /**
   * 目标数据源类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServiceType?: string
  /**
   * 任务告警类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmType?: string
  /**
   * 任务创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
}

/**
 * DescribeRuleTemplates请求参数结构体
 */
export interface DescribeRuleTemplatesRequest {
  /**
   * 模版类型：1-系统模版，2-用户自定义模版
   */
  Type?: number
  /**
   * 源数据对象类型：1-常量，2-离线表级，3-离线字段级别
   */
  SourceObjectType?: number
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 执行引擎多选（位运算数组）：2-HIVE，4-SPARK，8-LIVY，16-DLC，64-TCHouse-P，128-DORIS，256-TCHouse-D，512-EMR-StarRocks，1024-TCHouse-X
   */
  SourceEngineTypes?: Array<number | bigint>
}

/**
 * DescribeDataCheckStat返回参数结构体
 */
export interface DescribeDataCheckStatResponse {
  /**
   * 结果
   */
  Data?: DataCheckStat
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceDetailInfo请求参数结构体
 */
export interface DescribeInstanceDetailInfoRequest {
  /**
   * 任务ID
   */
  TaskId: string
  /**
   * 实例数据时间
   */
  CurRunDate: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 实例的第几次执行
   */
  LifeRound?: number
  /**
   * 生命周期查询起始index
   */
  LifeRoundStartIndex?: number
  /**
   * 生命周期查询批次数量
   */
  LifeRoundSize?: number
  /**
   * 生命周期总数，可省略
   */
  TotalLifeRound?: string
  /**
   * 动态加载日志标识
   */
  Dynamic?: boolean
}

/**
 * DescribeIntegrationStatisticsInstanceTrend请求参数结构体
 */
export interface DescribeIntegrationStatisticsInstanceTrendRequest {
  /**
   * 任务类型（实时：201，离线：202）
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 查询日期
   */
  QueryDate?: string
  /**
   * 资源组id
   */
  ExecutorGroupId?: string
}

/**
 * 查询数据源分页列表
 */
export interface ProjectPage {
  /**
   * 分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber: number
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize: number
  /**
   * 数据源列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows: Array<Project>
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount: number
  /**
   * 总分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber: number
}

/**
 * DescribeDsFolderTree返回参数结构体
 */
export interface DescribeDsFolderTreeResponse {
  /**
   * 统一树结构返回属性列表
   */
  Data?: Array<PathNodeDsVO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据开发-统一树结构返回属性
 */
export interface PathNodeDsVO {
  /**
   * PathNode ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * PathNode 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Title?: string
  /**
   * PathNode 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 父节点唯一标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentId?: string
  /**
   * 是否叶子节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsLeaf?: boolean
  /**
   * 子节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<PathNodeDsVO>
  /**
   * 业务参数 ,base64编译的json串，获取具体参数需要base64反编译
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
}

/**
 * DescribeWorkflowCanvasInfo请求参数结构体
 */
export interface DescribeWorkflowCanvasInfoRequest {
  /**
   * 工作流id
   */
  WorkflowId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 请求来源，WEB 前端；CLIENT 客户端
   */
  RequestFromSource?: string
}

/**
 * 参数参数
 */
export interface ParamInfoDs {
  /**
   * 参数名
   */
  ParamKey: string
  /**
   * 参数值
   */
  ParamValue: string
}

/**
 * DagInstances请求参数结构体
 */
export interface DagInstancesRequest {
  /**
   * 实例列表
   */
  Instances?: Array<InstanceOpsDto>
  /**
   * 检查父任务类型, true: 检查父任务; false: 不检查父任务
   */
  CheckFather?: boolean
  /**
   * 重跑类型, 1: 自身; 3: 孩子; 2: 自身以及孩子
   */
  RerunType?: string
  /**
   * 实例依赖方式, 1: 自依赖; 2: 任务依赖; 3: 自依赖及父子依赖
   */
  DependentWay?: string
  /**
   * 重跑忽略事件监听与否
   */
  SkipEventListening?: boolean
  /**
   * 下游实例范围 1: 所在工作流 2: 所在项目 3: 所有跨工作流依赖的项目
   */
  SonInstanceType?: string
  /**
   * 查询条件,当前接口需要把要查询的示例信息放在该字段
   */
  SearchCondition?: InstanceApiOpsRequest
  /**
   * 访问类型
   */
  OptType?: string
  /**
   * 操作者名称
   */
  OperatorName?: string
  /**
   * 操作者id
   */
  OperatorId?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 项目标志
   */
  ProjectIdent?: string
  /**
   * 项目名称
   */
  ProjectName?: string
  /**
   * 索引页码
   */
  PageIndex?: number
  /**
   * 页面大小
   */
  PageSize?: number
  /**
   * 数据总数
   */
  Count?: number
  /**
   * 基础请求信息
   */
  RequestBaseInfo?: ProjectBaseInfoOpsRequest
  /**
   * 是否计算总数
   */
  IsCount?: boolean
}

/**
 * DryRunDIOfflineTask返回参数结构体
 */
export interface DryRunDIOfflineTaskResponse {
  /**
   * 数据时间
   */
  CurrentRunDate?: string
  /**
   * 项目Id
   */
  ProjectId?: string
  /**
   * 任务状态
   */
  Status?: string
  /**
   * 任务Id
   */
  TaskId?: string
  /**
   * 任务实例唯一key
   */
  TaskInstanceKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件夹属性
 */
export interface FolderOpsDto {
  /**
   * 文件夹id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 文件夹名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 所属项目id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 更新时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 父文件夹id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentsFolderId?: string
  /**
   * 工作流总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 工作流列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Workflows?: Array<WorkflowCanvasOpsDto>
  /**
   * 子文件夹总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalFolders?: number
  /**
   * 子文件夹列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FoldersList?: string
  /**
   * 搜索类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FindType?: string
}

/**
 * 回收站文件通用请求
 */
export interface RecycleFileReq {
  /**
   * 文件id
   */
  ItemId?: string
  /**
   * 文件名
   */
  ItemName?: string
  /**
   * 文件类型
   */
  ItemType?: string
  /**
   * 业务来源类型
   */
  SourceType?: string
  /**
   * 工作空间id
   */
  CodeStudioWorkspaceId?: string
  /**
   * 权限范围
   */
  AccessScope?: string
  /**
   * 父目录ID
   */
  ParentFolderId?: string
  /**
   * 回收站中的路径
   */
  TrashPath?: string
  /**
   * 恢复：目标文件夹来源类型
   */
  TargetSourceType?: string
}

/**
 * DescribeTaskLockStatus请求参数结构体
 */
export interface DescribeTaskLockStatusRequest {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 任务类型：201. stream,   202. offline
   */
  TaskType: number
}

/**
 * DescribeRuleExecStat请求参数结构体
 */
export interface DescribeRuleExecStatRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间，时间戳到秒
   */
  BeginDate: string
  /**
   * 结束时间，时间戳到秒
   */
  EndDate: string
}

/**
 * GetPaginationTaskScript返回参数结构体
 */
export interface GetPaginationTaskScriptResponse {
  /**
   * 返回数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<GetPaginationTaskScriptResponseInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户文件信息
 */
export interface UserFileDTONew {
  /**
   * 资源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * 文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 文件类型，如 jar zip 等
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileExtensionType?: string
  /**
   * 文件上传类型，资源管理为 resource
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 文件MD5值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Md5Value?: string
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
   * 文件大小，单位为字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 本地路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPath?: string
  /**
   * 本地临时路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalTempPath?: string
  /**
   * 远程路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemotePath?: string
  /**
   * 文件拥有者名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 文件拥有者uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 文件深度
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathDepth?: string
  /**
   * 项目ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 附加信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * 本地临时压缩文件绝对路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZipPath?: string
  /**
   * 文件所属存储桶
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * 文件所属存储桶的地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
  /**
   * 删除用户名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteName?: string
  /**
   * 删除用户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeleteOwner?: string
  /**
   * 操作者id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * 操作者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorName?: string
  /**
   * 全路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullPath?: string
}

/**
 * GetInstanceLog请求参数结构体
 */
export interface GetInstanceLogRequest {
  /**
   * **项目ID**
   */
  ProjectId: string
  /**
   * **实例唯一标识**
   */
  InstanceKey: string
  /**
   * **实例生命周期编号，标识实例的某一次执行**

例如：周期实例第一次运行的编号为0，用户后期又重跑了该实例，第二次执行的编号为1
   */
  LifeRoundNum: number
  /**
   * **时区**
timeZone, 默认UTC+8
   */
  ScheduleTimeZone?: string
  /**
   * **日志所在执行机Ip**
   */
  BrokerIp?: string
  /**
   * **日志文件**
实例详情中 executionJobId 为空时，但 originFileName 不为空时，入参中必须包含 originFileName 与 brokerIp
如果 executionJobId 与 originFileName 都为空，则说明实例未下发执行或没有产生日志。例如分支节点 或 归并节点
   */
  OriginFileName?: string
  /**
   * **执行ID**

实例详情中 executionJobId 不为空时，入参中需包含executionJobId 。originFileName 与 brokerIp为非必要参数
   */
  ExecutionJobId?: string
  /**
   * **日志级别**
默认All

- Info
- Debug
- Warn
- Error
- All
   */
  LogLevel?: string
  /**
   * **获取日志的开始行 行号**
默认 1
   */
  StartLineNum?: number
  /**
   * **获取日志的结束行 行号**
默认 10000
   */
  EndLineCount?: number
  /**
   * **分页查询日志时使用，无具体业务含义**

第一次查询时值为null 
第二次及以后查询时使用上一次查询返回信息中的ExtInfo字段值即可
   */
  ExtInfo?: string
}

/**
 * 实时获取数据库列表 分页参数
 */
export interface DatabaseRealViewVOPageVO {
  /**
   * 分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 分页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 总个数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 总分页页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber?: number
  /**
   * 记录
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows?: Array<DatabaseRealViewVO>
  /**
   * 分页快照id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotId?: string
}

/**
 * 规则配置
 */
export interface RuleConfig {
  /**
   * 规则ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuleId?: number
  /**
   * 规则检测范围类型 1.全表  2.条件扫描
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConditionType?: number
  /**
   * 检测范围表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Condition?: string
  /**
   * 目标检测范围表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetCondition?: string
}

/**
 * 实时任务日志内容
 */
export interface LogContent {
  /**
   * 日志时间戳，单位毫秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time: number
  /**
   * 日志包id
注意：此字段可能返回 null，表示取不到有效值。
   */
  PkgId: string
  /**
   * 日志内容
   */
  Log: string
}

/**
 * 数据资产操作标记
 */
export interface DataAssetOption {
  /**
   * 是否拥有权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasPermission?: boolean
  /**
   * 是否已收藏
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasFavorite?: boolean
  /**
   * 其他的操作类型:
取值：
ProjectIdNull -当前表未设置归属项目；
NotCluster - 非系统源不支持权限申请；
ProjectDisabled - 当前项目已被禁用；
注意：此字段可能返回 null，表示取不到有效值。
   */
  OtherOperate?: string
  /**
   * 被收藏数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FavoriteCount?: number
  /**
   * 是否有修改业务权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasBizPermission?: boolean
  /**
   * 是否有修改归属项目权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasProjectPermission?: boolean
  /**
   * 用户无映射账户，请先完成账户映射后再来申请。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorTips?: string
}

/**
 * 基于资产的标签统计信息
 */
export interface TagVoteSum {
  /**
   * 标签id
   */
  TagId: number
  /**
   * 标签名
   */
  TagName: string
  /**
   * 该表该标签投票次数
   */
  VoteSum?: number
  /**
   * 当前用户对这张表是否加了该标签 true 已添加 false 未添加
   */
  Status?: boolean
  /**
   * 标签描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagDesc?: string
  /**
   * 标签值Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValueId?: number
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue?: string
  /**
   * 标签是否已删除
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagIsDeleted?: boolean
  /**
   * 标签值是否已删除
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValueIsDeleted?: boolean
}

/**
 * BatchCreateIntegrationTaskAlarms返回参数结构体
 */
export interface BatchCreateIntegrationTaskAlarmsResponse {
  /**
   * 操作成功的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedCount?: number
  /**
   * 任务总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIntegrationTasks请求参数结构体
 */
export interface DescribeIntegrationTasksRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 分页第n页
   */
  PageNumber: number
  /**
   * 分页大小
   */
  PageSize: number
  /**
   * 查询filter;默认查询任务的开发态，如需查询生产态任务需添加{"Values":["true"],"Name":"ProductionState"};如需查询查询任务状态需要查询生产态任务列表
   */
  Filters?: Array<Filter>
  /**
   * 排序字段信息
   */
  OrderFields?: Array<OrderField>
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 201. 实时同步, 202. 离线同步 默认实时
   */
  TaskType?: number
}

/**
 * DescribeDatabaseByName请求参数结构体
 */
export interface DescribeDatabaseByNameRequest {
  /**
   * 数据库名称
   */
  DatabaseName: string
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * schema名称
   */
  SchemaName?: string
  /**
   * 集群id
   */
  ClusterId?: string
}

/**
 * DescribeRuleGroup请求参数结构体
 */
export interface DescribeRuleGroupRequest {
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 数据来源ID
   */
  DatasourceId?: string
  /**
   * 数据表Id
   */
  TableId?: string
  /**
   * 项目ID
   */
  ProjectId?: string
  /**
   * 数据库ID
   */
  DatabaseId?: string
}

/**
 * ListBatchDetail请求参数结构体
 */
export interface ListBatchDetailRequest {
  /**
   * 批量操作历史Id
   */
  JobId: number
  /**
   * 项目Id
   */
  ProjectId?: string
}

/**
 * ModifyTaskName请求参数结构体
 */
export interface ModifyTaskNameRequest {
  /**
   * 名称
   */
  TaskName: string
  /**
   * id
   */
  TaskId: string
  /**
   * 项目/工作空间id
   */
  ProjectId: string
  /**
   * 备注
   */
  Notes?: string
}

/**
 * 指标查询出参
 */
export interface IndicatorBaseInfo {
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 指标编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorCode?: string
  /**
   * 指标类型（1-原子指标 2-衍生指标 3-复合指标）
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorType?: number
  /**
   * 业务负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizOwner?: string
  /**
   * 技术负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechOwner?: string
  /**
   * 业务口径
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCaliber?: string
  /**
   * 指标描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 等级：40-L4核心 30-L3重要 20-L2一般 10-L1临时
注意：此字段可能返回 null，表示取不到有效值。
   */
  Level?: number
  /**
   * 计算逻辑
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalLogic?: string
  /**
   * 计算频次
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalFreq?: string
  /**
   * 度量单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  MeasureUnit?: number
  /**
   * 精度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Accuracy?: number
  /**
   * 关联指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceIndicatorIds?: Array<IndicatorBaseSimpleInfo>
  /**
   * ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 维度列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionIds?: Array<AssetDimSimpleVO>
  /**
   * 文件夹ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 业务负责人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizOwnerName?: string
  /**
   * 技术负责人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  TechOwnerName?: string
  /**
   * 发布时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishTime?: string
  /**
   * 发布人
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishAccount?: string
  /**
   * 发布人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishAccountName?: string
  /**
   * 最后修订时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifyTime?: string
  /**
   * 最后修订人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifyAccount?: string
  /**
   * 最后修订人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifyAccountName?: string
  /**
   * 变更日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeLogList?: Array<ChangeLog>
  /**
   * 字段列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableColumns?: Array<AssetDimTableColumn>
  /**
   * 关联指标(包含多层级关联指标)
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllSourceIndicatorIds?: Array<IndicatorBaseInfo>
  /**
   * 资产guid
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetId?: string
  /**
   * 类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetType?: string
  /**
   * 资产编码
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetCode?: string
  /**
   * 被关联的指标
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedIndicatorIds?: Array<IndicatorBaseInfo>
  /**
   * 数据目录ID列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogIds?: Array<number | bigint>
  /**
   * 数据目录名称列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizCatalogNames?: Array<string>
  /**
   * 资产等级
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetLevel?: number
  /**
   * 资产发布状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetStatus?: number
  /**
   * 资产发布时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetPublishTime?: string
  /**
   * 资产发布人
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetPublishAccount?: string
  /**
   * 资产发布人名字
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetPublishAccountName?: string
  /**
   * 指标权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndicatorPermission?: PermissionStatus
  /**
   * 资产权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperateOption?: DataAssetOption
  /**
   * 项目 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * 项目名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
}

/**
 * DescribeTrendStat请求参数结构体
 */
export interface DescribeTrendStatRequest {
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 开始时间，时间戳到秒
   */
  BeginDate: string
  /**
   * 结束时间，时间戳到秒
   */
  EndDate: string
}

/**
 * 资源组/资源包使用趋势
 */
export interface ExecutorUsageTrendInfo {
  /**
   * 时间戳，单位：毫秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * CPU占用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuUsagePercent?: number
  /**
   * 内存占用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemUsagePercent?: number
  /**
   * 当前并发度使用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConcurrencyUsage?: number
  /**
   * oceanus CU使用百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  OceanusCuUsage?: number
}

/**
 * DescribeOpsInstanceLogList返回参数结构体
 */
export interface DescribeOpsInstanceLogListResponse {
  /**
   * 实例日志列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<InstanceLogInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTaskParamDs请求参数结构体
 */
export interface DescribeTaskParamDsRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 任务id
   */
  TaskId?: string
}

/**
 * DescribeApproveTypeList返回参数结构体
 */
export interface DescribeApproveTypeListResponse {
  /**
   * 获取审批分类列表
   */
  Data?: Array<ApproveType>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 规则组执行结果分页
 */
export interface RuleGroupExecResultPage {
  /**
   * 记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 规则组执行结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<RuleGroupExecResult>
}

/**
 * DescribeRuleGroupSubscription请求参数结构体
 */
export interface DescribeRuleGroupSubscriptionRequest {
  /**
   * 规则组ID
   */
  RuleGroupId?: number
  /**
   * 项目ID
   */
  ProjectId?: string
}

/**
 * 包含层级信息的函数
 */
export interface OrganizationalFunction {
  /**
   * 名称
   */
  Name?: string
  /**
   * 展示名称
   */
  DisplayName?: string
  /**
   * 层级路径
   */
  LayerPath?: string
  /**
   * 上级层级路径
   */
  ParentLayerPath?: string
  /**
   * 函数类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 函数分类：窗口函数、聚合函数、日期函数......
注意：此字段可能返回 null，表示取不到有效值。
   */
  Kind?: string
  /**
   * 函数种类：系统函数、自定义函数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * 函数状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 函数说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 函数用法
注意：此字段可能返回 null，表示取不到有效值。
   */
  Usage?: string
  /**
   * 函数参数说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamDesc?: string
  /**
   * 函数返回值说明
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReturnDesc?: string
  /**
   * 函数示例
注意：此字段可能返回 null，表示取不到有效值。
   */
  Example?: string
  /**
   * 集群实例引擎 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterIdentifier?: string
  /**
   * 函数 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FuncId?: string
  /**
   * 函数类名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClassName?: string
  /**
   * 函数资源列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceList?: Array<FunctionVersion>
  /**
   * 操作人 ID 列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUserIds?: Array<number | bigint>
  /**
   * 公有云 Owner ID 列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserIds?: Array<number | bigint>
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DbName?: string
  /**
   * 提交失败错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmitErrorMsg?: string
  /**
   * 模式名
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaName?: string
  /**
   * 函数命令格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  CommandFormat?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmitTimestamp?: string
  /**
   * 函数tag
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tag?: string
  /**
   * 操作人 ID 列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUserIdsStr?: Array<string>
  /**
   * 公有云 Owner ID 列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserIdsStr?: Array<string>
  /**
   * 数据库环境
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvType?: string
  /**
   * 函数资源文件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionResourceFileType?: string
}

/**
 * RemoveTable请求参数结构体
 */
export interface RemoveTableRequest {
  /**
   * 数据源id
   */
  DatasourceId: number
  /**
   * database名称
   */
  DatabaseName: string
  /**
   * schema名称
   */
  SchemaName: string
  /**
   * 表名称
   */
  TableName: string
}

/**
 * 通用排序字段
 */
export interface OrderField {
  /**
   * 排序字段名称
   */
  Name: string
  /**
   * 排序方向：ASC|DESC
   */
  Direction: string
}

/**
 * 任务类型
 */
export interface TaskTypeDsVO {
  /**
   * 任务类型id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeId?: number
  /**
   * TypeDesc描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeDesc?: string
  /**
   * 创建时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 服务器类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceServerType?: string
  /**
   * 目标服务器类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetServerType?: string
  /**
   * RunJarName名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunJarName?: string
  /**
   * Killable参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  KillAble?: number
  /**
   * TypeSort类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeSort?: string
  /**
   * InCharge参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  InCharge?: string
  /**
   * 节点对应任务类型运行上限（暂时不考虑）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BrokerParallelism?: number
  /**
   * 每个任务运行上限（暂时不考虑
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskParallelism?: number
  /**
   * 补录和重跑上限
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoRedoParallelism?: number
  /**
   * 0 为不可创建任务; >0 可创建任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  DowngradePriorityTries?: number
  /**
   * 重试等待时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryWait?: number
  /**
   * 重试次数（在任务属性配置中设置）
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryLimit?: number
  /**
   * DefaultAliveWait参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultAliveWait?: number
  /**
   * PollingSeconds秒数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PollingSeconds?: number
  /**
   * 参数列表xml
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamList?: string
  /**
   * TaskTypeExts参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeExtension?: Array<TaskTypeExtParamDsVO>
  /**
   * 对应文件类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileType?: string
  /**
   * 是否选择脚本路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelectFilePath?: boolean
  /**
   * classpath是否要排除掉common-lib，默认是0不排除
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExcludeCommonLib?: boolean
  /**
   * runner任务完成后需要触发的hook
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostHooks?: string
}

/**
 * BatchSuspendIntegrationTasks返回参数结构体
 */
export interface BatchSuspendIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProjectUsers请求参数结构体
 */
export interface DeleteProjectUsersRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 用户ID列表
   */
  UserIds: Array<string>
}

/**
 * 租户基础信息
 */
export interface BaseTenant {
  /**
   * 租户id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId: string
  /**
   * 租户标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantName: string
  /**
   * 租户显示名称，一般是中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName: string
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
  /**
   * 租户主账号
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserId: string
  /**
   * 租户的额外配置参数, json格式字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params: string
}

/**
 * DescribeWorkflowExecuteById请求参数结构体
 */
export interface DescribeWorkflowExecuteByIdRequest {
  /**
   * 项目ID
   */
  ProjectId: string
  /**
   * 工作流ID
   */
  WorkFlowIdList?: string
  /**
   * 分页大小
   */
  PageNumber?: number
  /**
   * 分页索引
   */
  PageSize?: number
}

/**
 * DescribeExecutorGroupMetric返回参数结构体
 */
export interface DescribeExecutorGroupMetricResponse {
  /**
   * 执行组指标信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ExecutorResourceGroupInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流信息
 */
export interface WorkflowDsDTO {
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * <p>责任人ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>项目ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectId?: string
  /**
   * <p>项目标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectIdent?: string
  /**
   * <p>项目名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProjectName?: string
  /**
   * <p>工作流描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowDesc?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>文件夹ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FolderId?: string
  /**
   * <p>SparkSQL参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SparkParams?: string
  /**
   * <p>任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<TaskDsDTO>
  /**
   * <p>任务链接列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Links?: Array<TaskLinkDsDTO>
  /**
   * <p>参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: Array<ParameterTaskDsDto>
  /**
   * <p>工作流类型, 取值示例</p><ul><li>cycle 周期工作流</li><li>manual 手动工作流</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowType?: string
  /**
   * <p>最近更新人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUser?: string
  /**
   * <p>最近更新人id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId?: string
  /**
   * <p>BundleId CI/CD工程生成的bundle唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>BundleId信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>运行账号ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecuteUserUin?: string
  /**
   * <p>运行账号名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecuteUserName?: string
  /**
   * <p>用户对该资源的最高权限</p><p>枚举值：</p><ul><li>NO_PERMISSIONS： 无权限</li><li>CAN_VIEW： 只读权限</li><li>CAN_MANAGE： 管理权限</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Privilege?: string
  /**
   * <p>工作流标签列表，仅工作流调度模式返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowLabels?: Array<WorkflowLabel>
  /**
   * <p>工作流调度触发方式</p><p>枚举值：</p><ul><li>TIME_TRIGGER： 定时触发</li><li>CONTINUE_RUN： 持续运行</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerMode?: string
}

/**
 * ModifyTaskInfoDs返回参数结构体
 */
export interface ModifyTaskInfoDsResponse {
  /**
   * <p>执行结果</p>
   */
  Data?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableLineage返回参数结构体
 */
export interface DescribeTableLineageResponse {
  /**
   * 表血缘信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableLineage?: TableLineageInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDsTaskVersionList返回参数结构体
 */
export interface DescribeDsTaskVersionListResponse {
  /**
   * 版本列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<TaskVersionDsDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提交任务数据结构
 */
export interface CommitTaskDataDto {
  /**
   * 任务审批ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskApproveId?: string
}

/**
 * 规则组分页
 */
export interface RuleGroupPage {
  /**
   * 查询结果总数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 规则组列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<RuleGroup>
  /**
   * 已开启监控任务数量（在查询结果总量中）
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorEnabledCount?: number
}

/**
 * DeleteDataModel请求参数结构体
 */
export interface DeleteDataModelRequest {
  /**
   * 云应用的实例id
   */
  CloudappId: string
  /**
   * 数据建模的实例id
   */
  DataModelId: string
  /**
   * 用户的子账号id
   */
  UserId: string
}

/**
 * DescribeApproveList返回参数结构体
 */
export interface DescribeApproveListResponse {
  /**
   * 待审批列表详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeApply
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIntegrationStatistics请求参数结构体
 */
export interface DescribeIntegrationStatisticsRequest {
  /**
   * 任务类型（实时：201，离线：202）
   */
  TaskType: number
  /**
   * 项目id
   */
  ProjectId: string
  /**
   * 查询日期
   */
  QueryDate?: string
}

/**
 * BatchMakeUpIntegrationTasks返回参数结构体
 */
export interface BatchMakeUpIntegrationTasksResponse {
  /**
   * 操作成功的任务数
   */
  SuccessCount?: number
  /**
   * 操作失败的任务数
   */
  FailedCount?: number
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 函数资源信息
 */
export interface FunctionResource {
  /**
   * 资源路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path: string
  /**
   * 无
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * 资源唯一标识
   */
  Id?: string
  /**
   * 资源 MD5 值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Md5?: string
  /**
   * 默认是 hdfs
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 任务锁的状态
 */
export interface TaskLockStatus {
  /**
   * 任务id
   */
  TaskId: string
  /**
   * 持锁者
   */
  Locker: string
  /**
   * 当前操作用户是否为持锁者，1表示为持锁者，0表示为不为持锁者
   */
  IsLocker: number
  /**
   * 是否可以抢锁，1表示可以抢锁，0表示不可以抢锁
   */
  IsRob: number
}

/**
 * 事件消费记录
 */
export interface EventCaseConsumeLogOptDto {
  /**
   * 消费ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumeLogId?: string
  /**
   * 事件案例ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventCaseId?: string
  /**
   * 消费者ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumerId?: string
  /**
   * 消费时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreationTimestamp?: string
  /**
   * 任务详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConsumerDetail?: TaskOpsDto
}
