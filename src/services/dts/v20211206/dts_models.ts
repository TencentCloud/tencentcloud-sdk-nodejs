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
 * ModifyCompareTask返回参数结构体
 */
export interface ModifyCompareTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSyncJobs返回参数结构体
 */
export interface DescribeSyncJobsResponse {
  /**
   * <p>任务数目</p>
   */
  TotalCount?: number
  /**
   * <p>任务详情数组</p>
   */
  JobList?: Array<SyncJobInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMigrationJob返回参数结构体
 */
export interface ModifyMigrationJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSyncCompareTask返回参数结构体
 */
export interface CreateSyncCompareTaskResponse {
  /**
   * 数据对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetConsumerGroupOffset返回参数结构体
 */
export interface ResetConsumerGroupOffsetResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMigrateRateLimit返回参数结构体
 */
export interface ModifyMigrateRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * IsolateMigrateJob返回参数结构体
 */
export interface IsolateMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订阅实例信息
 */
export interface SubscribeInfo {
  /**
   * <p>数据订阅的实例ID</p>
   */
  SubscribeId?: string
  /**
   * <p>数据订阅实例的名称</p>
   */
  SubscribeName?: string
  /**
   * <p>订阅实例发送数据的kafka topic</p>
   */
  Topic?: string
  /**
   * <p>订阅实例的类型，目前支持 cynosdbmysql,mariadb,mongodb,mysql,percona,tdpg,tdsqlpercona(tdsqlmysql)</p>
   */
  Product?: string
  /**
   * <p>订阅的数据库实例ID（如果订阅的是云数据库）如果实例不是腾讯云上的，此值为空。</p>
   */
  InstanceId?: string
  /**
   * <p>云数据库状态：running 运行中，isolated 已隔离，offline 已下线。如果不是云上，此值为空</p>
   */
  InstanceStatus?: string
  /**
   * <p>数据订阅生命周期状态，可能的值为：正常 normal, 隔离中 isolating, 已隔离 isolated, 下线中 offlining, 按量转包年包月中 post2PrePayIng, 待支付 pendingPayment</p>
   */
  Status?: string
  /**
   * <p>数据订阅状态，可能的值为：未启动 notStarted, 校验中 checking, 校验不通过 checkNotPass, 校验通过 checkPass, 启动中 starting, 运行中 running, 异常出错 error</p>
   */
  SubsStatus?: string
  /**
   * <p>上次修改时间，时间格式如：Y-m-d h:m:s</p>
   */
  ModifyTime?: string
  /**
   * <p>创建时间，时间格式如：Y-m-d h:m:s</p>
   */
  CreateTime?: string
  /**
   * <p>隔离时间，时间格式如：Y-m-d h:m:s。默认：0000-00-00 00:00:00</p>
   */
  IsolateTime?: string
  /**
   * <p>包年包月任务的到期时间，时间格式如：Y-m-d h:m:s。默认：0000-00-00 00:00:00</p>
   */
  ExpireTime?: string
  /**
   * <p>下线时间，时间格式如：Y-m-d h:m:s。默认：0000-00-00 00:00:00</p>
   */
  OfflineTime?: string
  /**
   * <p>计费方式，0 - 包年包月，1 - 按量计费</p>
   */
  PayType?: number
  /**
   * <p>自动续费标识。只有当 PayType=0，该值才有意义。枚举值：0-不自动续费，1-自动续费</p>
   */
  AutoRenewFlag?: number
  /**
   * <p>数据订阅实例所属地域</p>
   */
  Region?: string
  /**
   * <p>接入方式。枚举值：extranet(公网) vpncloud(vpn接入) dcg(专线接入) ccn(云联网) cdb(云数据库) cvm(云主机自建) intranet(自研上云) vpc(私有网络vpc)</p>
   */
  AccessType?: string
  /**
   * <p>数据库节点信息</p>
   */
  Endpoints?: Array<EndpointItem>
  /**
   * <p>数据订阅版本, 当前支持kafka和kafkaPro（专业版）</p>
   */
  SubscribeVersion?: string
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<TagItem>
  /**
   * <p>任务报错信息，如果有的话。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Errors?: Array<SubsErr>
  /**
   * <p>订阅实例规格</p>
   */
  InstanceClass?: string
  /**
   * <p>新版订阅消费端路由阶段</p>
   */
  ConsumerRoutePhase?: string
  /**
   * <p>源端实例的实际分片数，仅源端为TDSQL MySQL版且分片数大于1时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcShardCount?: number
  /**
   * <p>当前生效的计费分片数，返回条件同SrcShardCount</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BilledShardCount?: number
  /**
   * <p>下一计费周期生效的分片数，仅与当前生效值不同时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardCount?: number
  /**
   * <p>下一计费周期分片数的生效时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardTime?: string
  /**
   * <p>购买模式，仅待支付任务有意义。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PurchaseMode?: string
  /**
   * <p>待支付任务的自动释放时间，仅待支付任务返回。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingPaymentExpireTime?: string
  /**
   * <p>是否存在有效期内的未支付订单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasUnpaidOrder?: boolean
}

/**
 * ModifyMigrateJobSpec请求参数结构体
 */
export interface ModifyMigrateJobSpecRequest {
  /**
   * 任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 新实例规格大小，包括：micro、small、medium、large、xlarge、2xlarge
   */
  NewInstanceClass: string
}

/**
 * DeleteSyncCompareTask返回参数结构体
 */
export interface DeleteSyncCompareTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * IsolateSubscribe返回参数结构体
 */
export interface IsolateSubscribeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyConsumerGroupPassword请求参数结构体
 */
export interface ModifyConsumerGroupPasswordRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。

   */
  SubscribeId: string
  /**
   * 账号名称。实际的账户全称形如：account-#{SubscribeId}-#{AccountName}。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  AccountName: string
  /**
   * 消费组名称。实际的消费组全称形如：consumer-grp-#{SubscribeId}-#{ConsumerGroupName}。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  ConsumerGroupName: string
  /**
   * 新密码。字符长度不小于3，不大于32
   */
  NewPassword: string
}

/**
 * 当前步骤错误信息或者警告信息
 */
export interface StepTip {
  /**
   * 错误码
   */
  Code?: string
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 解决方式
   */
  Solution?: string
  /**
   * 帮助文档
   */
  HelpDoc?: string
  /**
   * 当前步骤跳过信息
   */
  SkipInfo?: string
}

/**
 * ModifySyncRateLimit返回参数结构体
 */
export interface ModifySyncRateLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSyncCompareTasks返回参数结构体
 */
export interface DescribeSyncCompareTasksResponse {
  /**
   * <p>数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>一致性校验任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<CompareTaskItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表级 DDL/DML 过滤信息
 */
export interface TableFilter {
  /**
   * 规则生效的表名
   */
  TableName: string
  /**
   * 表级 DDL/DML 过滤规则
   */
  OpFilter?: OpFilter
}

/**
 * DestroyMigrateJob请求参数结构体
 */
export interface DestroyMigrateJobRequest {
  /**
   * 任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId?: string
}

/**
 * CreateSyncCompareTask请求参数结构体
 */
export interface CreateSyncCompareTaskRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 数据对比任务名称，若为空则默认给CompareTaskId相同值
   */
  TaskName?: string
  /**
   * 数据对比对象模式，sameAsMigrate(全部迁移对象， 默认为此项配置)，custom(自定义模式)
   */
  ObjectMode?: string
  /**
   * 对比对象，当ObjectMode值为custom时，此项需要填写
   */
  Objects?: CompareObject
  /**
   * 一致性校验选项
   */
  Options?: CompareOptions
}

/**
 * 数据订阅kafka分区中checkpoint信息
 */
export interface OffsetTimeMap {
  /**
   * <p>kafka分区编号</p>
   */
  PartitionNo?: number
  /**
   * <p>kafka offset</p>
   */
  Offset?: number
}

/**
 * SkipCheckItem返回参数结构体
 */
export interface SkipCheckItemResponse {
  /**
   * 跳过的提示信息
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeSyncJob请求参数结构体
 */
export interface ResumeSyncJobRequest {
  /**
   * <p>同步任务id，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  JobId: string
}

/**
 * ModifySubscribeObjects请求参数结构体
 */
export interface ModifySubscribeObjectsRequest {
  /**
   * <p>数据订阅实例的ID，可通过<a href="https://cloud.tencent.com/document/product/571/102943">DescribeSubscribeJobs</a>接口获取。</p>
   */
  SubscribeId: string
  /**
   * <p>数据订阅的类型，非mongo任务的枚举值：0-全实例更新；1-数据更新；2-结构更新；3-数据更新+结构更新。mongo任务的枚举值：0-全实例更新；4-订阅单库；5-订阅单集合</p>
   */
  SubscribeObjectType: number
  /**
   * <p>修改后的订阅数据库表信息。会覆盖原来的订阅对象，所以除非 SubscribeObjectType = 0或2，否则该字段必填。</p>
   */
  Objects?: Array<ModifiedSubscribeObject>
  /**
   * <p>kafka分区策略。如果不填，默认不修改。如果填了，会覆盖原来的策略。</p>
   */
  DistributeRules?: Array<DistributeRule>
  /**
   * <p>默认分区策略。不满足DistributeRules中正则表达式的数据，将按照默认分区策略计算分区。<br>非mongo产品支持的默认策略: table-按表名分区，pk-按表名+主键分区。mongo的默认策略仅支持：collection-按集合名分区。<br>该字段与DistributeRules搭配使用。如果配置了DistributeRules，该字段也必填。如果配置了该字段，视为配置了一条DistributeRules，原来的分区策略也会被覆盖。</p>
   */
  DefaultRuleType?: string
  /**
   * <p>mongo输出聚合设置，mongo任务可选。如果不填，默认不修改。</p>
   */
  PipelineInfo?: Array<PipelineInfo>
}

/**
 * 数据订阅中kafka消费者组的分区分配情况。该数据是实时查询的，如果需要最新数据，需重新掉接口查询。
 */
export interface PartitionAssignment {
  /**
   * 消费者的clientId
   */
  ClientId: string
  /**
   * 该消费者正在消费的分区
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionNo: Array<number | bigint>
}

/**
 * 每个检查步骤里的具体检查项
 */
export interface DetailCheckItem {
  /**
   * 检查项的名称，如：源实例权限检查
   */
  CheckItemName?: string
  /**
   * 检查项详细内容
   */
  Description?: string
  /**
   * <p>检查项结果</p><p>枚举值：</p><ul><li>pass： 通过</li><li>failed： 失败</li><li>warning： 校验有警告，但仍通过</li><li>error： 执行出错</li><li>skipped： 已跳过</li><li>notStarted： 未执行</li></ul>
   */
  CheckResult?: string
  /**
   * 检查项失败原因
   */
  FailureReason?: string
  /**
   * 解决方案
   */
  Solution?: string
  /**
   * 运行报错日志
   */
  ErrorLog?: Array<string>
  /**
   * 详细帮助的文档链接
   */
  HelpDoc?: Array<string>
  /**
   * 跳过风险文案
   */
  SkipInfo?: string
  /**
   * <p>检查项 ID</p>
   */
  CheckItemId?: number
  /**
   * <p>conductor 检查类型</p>
   */
  CheckItemType?: string
  /**
   * <p>是否允许跳过</p><p>仅 true 时输出</p>
   */
  Skippable?: boolean
}

/**
 * mongodb行校验不一致详细信息
 */
export interface RowsCountDifference {
  /**
   * 数据库名
   */
  Db?: string
  /**
   * 集合
   */
  Table?: string
  /**
   * 源端行数
   */
  SrcCount?: number
  /**
   * 目标端行数
   */
  DstCount?: number
}

/**
 * pg owner不一致性详情
 */
export interface DifferenceOwnerDetail {
  /**
   * owner不一致总数
   */
  TotalCount?: number
  /**
   * owner不一致详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<OwnerDifference>
}

/**
 * DescribeSyncCompareTasks请求参数结构体
 */
export interface DescribeSyncCompareTasksRequest {
  /**
   * <p>任务 Id</p>
   */
  JobId: string
  /**
   * <p>分页设置，表示每页显示多少条任务，默认为 20</p>
   */
  Limit?: number
  /**
   * <p>分页偏移量</p>
   */
  Offset?: number
  /**
   * <p>校验任务 ID</p>
   */
  CompareTaskId?: string
  /**
   * <p>任务状态过滤，可能的值：created - 创建完成；readyRun - 等待运行；running - 运行中；success - 成功；stopping - 结束中；failed - 失败；canceled - 已终止</p>
   */
  Status?: Array<string>
}

/**
 * ResizeSyncJob返回参数结构体
 */
export interface ResizeSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopMigrateJob返回参数结构体
 */
export interface StopMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrateAccountList返回参数结构体
 */
export interface DescribeMigrateAccountListResponse {
  /**
   * <p>账号数量</p>
   */
  TotalCount?: number
  /**
   * <p>账号详情</p>
   */
  Items?: Array<SourceAccountItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSubscribeCheckJob请求参数结构体
 */
export interface CreateSubscribeCheckJobRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * ResumeMigrateJob返回参数结构体
 */
export interface ResumeMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySyncEndpointInfos返回参数结构体
 */
export interface ModifySyncEndpointInfosResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 校验不一致的表详情
 */
export interface DifferenceItem {
  /**
   * <p>数据库名</p>
   */
  Db?: string
  /**
   * <p>schema</p>
   */
  Schema?: string
  /**
   * <p>表名</p>
   */
  Table?: string
  /**
   * <p>分块号</p>
   */
  Chunk?: number
  /**
   * <p>源库数值</p>
   */
  SrcItem?: string
  /**
   * <p>目标库数值</p>
   */
  DstItem?: string
  /**
   * <p>索引名称</p>
   */
  IndexName?: string
  /**
   * <p>索引下边界</p>
   */
  LowerBoundary?: string
  /**
   * <p>索引上边界</p>
   */
  UpperBoundary?: string
  /**
   * <p>对比消耗时间,单位为 ms</p>
   */
  CostTime?: number
  /**
   * <p>完成时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  FinishedAt?: string
}

/**
 * CreateModifyCheckSyncJob请求参数结构体
 */
export interface CreateModifyCheckSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。
   */
  JobId: string
}

/**
 * IsolateSyncJob请求参数结构体
 */
export interface IsolateSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。
   */
  JobId: string
}

/**
 * PauseMigrateJob请求参数结构体
 */
export interface PauseMigrateJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * 不一致的表的校验结果详情。增量和全量都是这个结构，某些字段对增量没有意义，可以忽略。
 */
export interface CompareTableResult {
  /**
   * <p>库名</p>
   */
  Db?: string
  /**
   * <p>schema名</p>
   */
  Schema?: string
  /**
   * <p>表名</p>
   */
  Table?: string
  /**
   * <p>校验结果</p>
   */
  Conclusion?: string
  /**
   * <p>校验状态。仅全量阶段有意义</p>
   */
  Status?: string
  /**
   * <p>校验进度。仅全量阶段有意义</p>
   */
  Progress?: number
  /**
   * <p>不一致行数</p>
   */
  RowCount?: number
  /**
   * <p>该表开始校验的时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartedAt?: string
  /**
   * <p>该表校验结束的时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  FinishedAt?: string
  /**
   * <p>预计该表校验结束的时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  ExpectedAt?: string
  /**
   * <p>源端行数，如果是行数校验此值有意义</p>
   */
  SrcItem?: string
  /**
   * <p>目标端行数，如果是行数校验此值有意义</p>
   */
  DstItem?: string
}

/**
 * ContinueMigrateJob请求参数结构体
 */
export interface ContinueMigrateJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * DescribeMigrateGtidCompareReport请求参数结构体
 */
export interface DescribeMigrateGtidCompareReportRequest {
  /**
   * 任务id
   */
  JobId: string
  /**
   * 创建的校验任务id
   */
  CompareTaskId?: string
  /**
   * 是否需要展示不一致详情
   */
  NeedDiffDetail?: boolean
}

/**
 * ResetConsumerGroupOffset请求参数结构体
 */
export interface ResetConsumerGroupOffsetRequest {
  /**
   * <p>订阅实例id，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  SubscribeId: string
  /**
   * <p>订阅的kafka topic，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  TopicName: string
  /**
   * <p>消费组名称。实际的消费组全称形如：consumer-grp-#{SubscribeId}-#{ConsumerGroupName}。可通过<a href="https://cloud.tencent.com/document/api/571/102947">DescribeConsumerGroups</a>接口获取。</p>
   */
  ConsumerGroupName: string
  /**
   * <p>需要修改offset的分区编号，可通过<a href="https://cloud.tencent.com/document/api/571/102946">DescribeOffsetByTime</a>接口获取。</p>
   */
  PartitionNos: Array<number | bigint>
  /**
   * <p>重置方式。枚举值为 earliest-从最开始位置开始消费；latest-从最新位置开始消费；datetime-从指定时间前最近的checkpoint开始消费</p>
   */
  ResetMode: string
  /**
   * <p>当 <code>ResetMode</code> 为 <code>datetime</code> 时该项需要填。当 <code>DateTimeISOFormat=true</code> 时按 RFC 3339 传入（如 <code>2026-04-23T20:21:35+08:00</code>），否则按 <code>Y-m-d h:m:s</code>（北京时间）传入。如果不填，默认用 0 时间，效果与 <code>earliest</code> 相同。 </p><p>参数格式：2026-04-23T20:21:35+08:00</p>
   */
  ResetDatetime?: string
}

/**
 * ModifySyncRateLimit请求参数结构体
 */
export interface ModifySyncRateLimitRequest {
  /**
   * <p>同步任务ID，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  JobId: string
  /**
   * <p>同步任务全量导出线程数、有效值为 1-16</p>
   */
  DumpThread?: number
  /**
   * <p>同步任务全量导出的 Rps 限制、需要大于 0;对于mongodb最大值为20000，其他数据库最大值为50000000</p>
   */
  DumpRps?: number
  /**
   * <p>同步任务全量导入线程数、有效值为 1-16</p>
   */
  LoadThread?: number
  /**
   * <p>同步任务增量导入线程数、有效值为 1-128</p>
   */
  SinkerThread?: number
  /**
   * <p>同步任务全量导入的Rps</p>
   */
  LoadRps?: number
}

/**
 * DescribeCheckSyncJobResult请求参数结构体
 */
export interface DescribeCheckSyncJobResultRequest {
  /**
   * 同步实例id（即标识一个同步作业），形如sync-werwfs23，此值必填，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId?: string
}

/**
 * ModifySubscribeAutoRenewFlag返回参数结构体
 */
export interface ModifySubscribeAutoRenewFlagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroySyncJob返回参数结构体
 */
export interface DestroySyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 结构不一致详情
 */
export interface SchemaDifference {
  /**
   * 结构不一致的表所在库
   */
  Db?: string
  /**
   * 结构不一致的表所在schema
   */
  Schema?: string
  /**
   * 结构不一致的表
   */
  Table?: string
  /**
   * 源库表结构
   */
  SrcSchema?: string
  /**
   * 目标库表结构
   */
  DstSchema?: string
}

/**
 * 任务错误信息
 */
export interface ErrorInfoItem {
  /**
   * 错误码
   */
  Code?: string
  /**
   * 解决方案
   */
  Solution?: string
  /**
   * 错误日志信息
   */
  ErrorLog?: string
  /**
   * 文档提示
   */
  HelpDoc?: string
}

/**
 * IsolateMigrateJob请求参数结构体
 */
export interface IsolateMigrateJobRequest {
  /**
   * 任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * 库/表/视图级别的 DDL/DML 白名单
 */
export interface DBOpFilter {
  /**
   * 规则生效的库名
   */
  DbName: string
  /**
   * 库级 DDL/DML 过滤规则
   */
  OpFilter?: OpFilter
  /**
   * 表级 DDL/DML 过滤信息
   */
  Tables?: Array<TableFilter>
  /**
   * 视图级 DDL/DML 过滤信息
   */
  Views?: Array<ViewFilter>
}

/**
 * 表对象集合，当 TableMode 为 partial 时，此项需要填写
 */
export interface TableItem {
  /**
   * 迁移的表名，大小写敏感
   */
  TableName?: string
  /**
   * 迁移后的表名，当TableEditMode为rename时此项必填，注意此配置与TmpTables互斥，只能使用其中一种
   */
  NewTableName?: string
  /**
   * 迁移临时表，注意此配置与NewTableName互斥，只能使用其中一种。当配置的同步对象为表级别且TableEditMode为pt时此项有意义，针对pt-osc等工具在迁移过程中产生的临时表进行同步，需要提前将可能的临时表配置在这里，否则不会同步任何临时表。示例，如要对t1进行pt-osc操作，此项配置应该为["\_t1\_new","\_t1\_old"]；如要对t1进行gh-ost操作，此项配置应该为["\_t1\_ghc","\_t1\_gho","\_t1\_del"]，pt-osc与gh-ost产生的临时表可同时配置。
   */
  TmpTables?: Array<string>
  /**
   * 编辑表类型，rename(表映射)，pt(同步附加表)
   */
  TableEditMode?: string
}

/**
 * 表结构不一致信息
 */
export interface DifferenceSchemaDetail {
  /**
   * 表结构不一致的数量
   */
  TotalCount?: number
  /**
   * 表结构不一致信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SchemaDifference>
}

/**
 * ModifyCompareTaskName请求参数结构体
 */
export interface ModifyCompareTaskNameRequest {
  /**
   * 迁移任务 Id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  CompareTaskId: string
  /**
   * 一致性校验任务名称
   */
  TaskName: string
}

/**
 * CompleteMigrateJob返回参数结构体
 */
export interface CompleteMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrateDBInstances返回参数结构体
 */
export interface DescribeMigrateDBInstancesResponse {
  /**
   * <p>符合筛选条件的数量</p>
   */
  TotalCount?: number
  /**
   * <p>实例列表</p>
   */
  Instances?: Array<MigrateDBItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 存放配置时的额外信息
 */
export interface KeyValuePairOption {
  /**
   * 选项key
   */
  Key?: string
  /**
   * 选项value
   */
  Value?: string
}

/**
 * 数据不一致详情
 */
export interface DifferenceData {
  /**
   * 数据库名
   */
  Db?: string
  /**
   * 集合
   */
  Table?: string
  /**
   * 源端ID
   */
  SrcChunk?: string
  /**
   * 目标端ID
   */
  DstChunk?: string
  /**
   * 源端值
   */
  SrcItem?: string
  /**
   * 目标端值
   */
  DstItem?: string
  /**
   * 创建时间
   */
  CreatedAt?: string
  /**
   * 更新时间
   */
  UpdatedAt?: string
}

/**
 * DescribeSyncCompareDiffItems返回参数结构体
 */
export interface DescribeSyncCompareDiffItemsResponse {
  /**
   * <p>查询结果的数量</p>
   */
  TotalCount?: number
  /**
   * <p>查询结果详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DiffChunkItem>
  /**
   * <p>完整不一致详情下载URL，仅前端下载使用。</p>
   */
  DownloadUrl?: string
  /**
   * <p>完整不一致行数</p>
   */
  FullCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCheckSyncJob请求参数结构体
 */
export interface CreateCheckSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * StopSyncCompare请求参数结构体
 */
export interface StopSyncCompareRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId: string
  /**
   * 是否强制停止。如果填true，迁移任务增量阶段会跳过一致性校验产生的binlog，达到快速恢复任务的效果
   */
  ForceStop?: boolean
}

/**
 * DescribeModifyCheckSyncJobResult返回参数结构体
 */
export interface DescribeModifyCheckSyncJobResultResponse {
  /**
   * 校验任务执行状态，如：notStarted(未开始)、running(校验中)、failed(校验任务失败)、success(任务成功)
   */
  Status?: string
  /**
   * 校验的步骤总数
   */
  StepCount?: number
  /**
   * 当前所在步骤
   */
  StepCur?: number
  /**
   * 总体进度，范围为[0,100]
   */
  Progress?: number
  /**
   * 步骤详细信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepInfos?: Array<StepInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一致性校验任务额外参数
 */
export interface CompareKeyValuePairOpt {
  /**
   * 选项key
   */
  Key?: string
  /**
   * 选项value
   */
  Value?: string
}

/**
 * StartModifySyncJob返回参数结构体
 */
export interface StartModifySyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubscribeReturnable请求参数结构体
 */
export interface DescribeSubscribeReturnableRequest {
  /**
   * 数据订阅实例的ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * DescribeMigrationDetail请求参数结构体
 */
export interface DescribeMigrationDetailRequest {
  /**
   * <p>数据迁移任务ID，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  JobId: string
}

/**
 * StartSyncCompare请求参数结构体
 */
export interface StartSyncCompareRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId: string
}

/**
 * CreateConsumerGroup请求参数结构体
 */
export interface CreateConsumerGroupRequest {
  /**
   * 订阅实例id，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。

   */
  SubscribeId: string
  /**
   * 消费组名称，以数字、字母(大小写)或者_ - .开头，以数字、字母(大小写)结尾。实际生成的消费组全称形如：consumer-grp-#{SubscribeId}-#{ConsumerGroupName}
   */
  ConsumerGroupName: string
  /**
   * 账号名称。以数字、字母(大小写)或者_ - .开头，以数字、字母(大小写)结尾。实际生成的账户全称形如：account-#{SubscribeId}-#{AccountName}
   */
  AccountName: string
  /**
   * 消费组密码，长度必须大于3
   */
  Password: string
  /**
   * 消费组备注
   */
  Description?: string
}

/**
 * ResizeSyncJob请求参数结构体
 */
export interface ResizeSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
  /**
   * 任务规格，可选值包括micro,small,medium,large
   */
  NewInstanceClass: string
}

/**
 * mongodb行数校验不一致性详情结果
 */
export interface DifferenceRowDetail {
  /**
   * 不一致总数
   */
  TotalCount?: number
  /**
   * 不一致列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<RowsCountDifference>
}

/**
 * ModifySyncEndpointInfos请求参数结构体
 */
export interface ModifySyncEndpointInfosRequest {
  /**
   * 任务id
   */
  JobId: string
  /**
   * 修改后的源库分片信息。只有SetId、Ip、Port支持修改，其余字段保持不变
   */
  EndpointInfo: SyncDBEndpointInfos
}

/**
 * ModifySubscribeName返回参数结构体
 */
export interface ModifySubscribeNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据同步中的ddl同步处理
 */
export interface DdlOption {
  /**
   * ddl类型，如Database,Table,View,Index等
   */
  DdlObject?: string
  /**
   * ddl具体值，对于Database可取值[Create,Drop,Alter]<br>对于Table可取值[Create,Drop,Alter,Truncate,Rename]<br/>对于View可取值[Create,Drop]<br/>对于Index可取值[Create,Drop]
注意：此字段可能返回 null，表示取不到有效值。
   */
  DdlValue?: Array<string>
}

/**
 * 冲突处理里的详细描述
 */
export interface ConflictHandleOption {
  /**
   * 条件覆盖的列
   */
  ConditionColumn?: string
  /**
   * 条件覆盖操作，目前仅支持>
   */
  ConditionOperator?: string
  /**
   * 条件覆盖优先级处理，支持类型有>,<,=
   */
  ConditionOrderInSrcAndDst?: string
}

/**
 * mongo输出聚合设置。输出默认 Change Event
 */
export interface PipelineInfo {
  /**
   * 聚合运算符：$addFields、$match、$project、$replaceRoot、$redact、$replaceWith、$set、$unset。其中 $replaceWith、$set、$unset 只有当订阅实例是4.2及以上版本可选。
   */
  AggOp?: string
  /**
   * 聚合表达式。必须是json格式
   */
  AggCmd?: string
}

/**
 * ResumeSyncJob返回参数结构体
 */
export interface ResumeSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RecoverMigrateJob返回参数结构体
 */
export interface RecoverMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCompareTaskName返回参数结构体
 */
export interface ModifyCompareTaskNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 增量校验阶段的摘要信息
 */
export interface IncCompareAbstractInfo {
  /**
   * <p>增量起始位点</p>
   */
  StartPosition?: string
  /**
   * <p>增量当前位点</p>
   */
  CurrentPosition?: string
  /**
   * <p>已校验行数</p>
   */
  CheckedRecord?: number
  /**
   * <p>不一致行数</p>
   */
  DiffRecord?: number
  /**
   * <p>不一致表的数量</p>
   */
  DiffTable?: number
  /**
   * <p>时间范围增量校验起始时间，Unix 秒级时间戳</p><p>单位：秒</p>
   */
  StartPositionTime?: number
  /**
   * <p>时间范围增量校验当前进度时间，Unix 秒级时间戳</p><p>单位：秒</p>
   */
  CurrentPositionTime?: number
  /**
   * <p>跳过校验记录数：无主键表等场景未校验的记录数</p>
   */
  UnavailableRecord?: number
}

/**
 * 同步任务信息
 */
export interface SyncJobInfo {
  /**
   * <p>同步任务id，如：sync-btso140</p>
   */
  JobId?: string
  /**
   * <p>同步任务名</p>
   */
  JobName?: string
  /**
   * <p>付款方式，PostPay(按量付费)、PrePay(包年包月)</p>
   */
  PayMode?: string
  /**
   * <p>运行模式，Immediate(表示立即运行，默认为此项值)、Timed(表示定时运行)</p>
   */
  RunMode?: string
  /**
   * <p>期待运行时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  ExpectRunTime?: string
  /**
   * <p>支持的所有操作，待支付任务可返回PayEvent（去支付）</p>
   */
  AllActions?: Array<string>
  /**
   * <p>当前状态能进行的操作，待支付任务可返回PayEvent（去支付）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Actions?: Array<string>
  /**
   * <p>同步选项</p>
   */
  Options?: Options
  /**
   * <p>同步库表对象</p>
   */
  Objects?: Objects
  /**
   * <p>任务规格</p>
   */
  Specification?: string
  /**
   * <p>过期时间，格式为 yyyy-mm-dd hh:mm:ss</p>
   */
  ExpireTime?: string
  /**
   * <p>源端地域，如：ap-guangzhou等</p>
   */
  SrcRegion?: string
  /**
   * <p>源端数据库类型，mysql,tdsqlmysql,mariadb,cynosdbmysql(表示tdsql-c实例),tdstore,percona,postgresql,mongodb等。</p>
   */
  SrcDatabaseType?: string
  /**
   * <p>源端接入类型，cdb(云数据库)、cvm(云服务器自建)、vpc(私有网络)、extranet(外网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、intranet(自研上云)</p>
   */
  SrcAccessType?: string
  /**
   * <p>源端信息，单节点数据库使用</p>
   */
  SrcInfo?: Endpoint
  /**
   * <p>枚举值：cluster、single。源库为单节点数据库使用single，多节点使用cluster</p>
   */
  SrcNodeType?: string
  /**
   * <p>源端信息，若SrcNodeType=cluster，则源端信息在这个字段里，mongodb链路使用此参数透传。</p>
   */
  SrcInfos?: SyncDBEndpointInfos
  /**
   * <p>目标端地域，如：ap-guangzhou等</p>
   */
  DstRegion?: string
  /**
   * <p>目标端数据库类型，mysql,tdsqlmysql,mariadb,cynosdbmysql(表示tdsql-c实例),tdstore,percona,postgresql,mongodb等。</p>
   */
  DstDatabaseType?: string
  /**
   * <p>目标端接入类型，cdb(云数据库)、cvm(云主机自建)、vpc(私有网络)、extranet(外网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、intranet(自研上云)</p>
   */
  DstAccessType?: string
  /**
   * <p>目标端信息，单节点数据库使用</p>
   */
  DstInfo?: Endpoint
  /**
   * <p>枚举值：cluster、single。目标库为单节点数据库使用single，多节点使用cluster</p>
   */
  DstNodeType?: string
  /**
   * <p>目标端信息，若SrcNodeType=cluster，则源端信息在这个字段里，mongodb链路使用此参数透传。</p>
   */
  DstInfos?: SyncDBEndpointInfos
  /**
   * <p>创建时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  CreateTime?: string
  /**
   * <p>开始时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartTime?: string
  /**
   * <p>任务状态，UnInitialized(未初始化)、Initialized(已初始化)、Checking(校验中)、CheckPass(校验通过)、CheckNotPass(校验不通过)、ReadyRunning(准备运行)、Running(运行中)、Pausing(暂停中)、Paused(已暂停)、Stopping(停止中)、Stopped(已结束)、ResumableErr(任务错误)、Resuming(恢复中)、Failed(失败)、Released(已释放)、Resetting(重置中)、SwappingDirection(调反中)、Unknown(未知)</p>
   */
  Status?: string
  /**
   * <p>结束时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  EndTime?: string
  /**
   * <p>标签相关信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>同步任务运行步骤信息</p>
   */
  Detail?: SyncDetailInfo
  /**
   * <p>用于计费的状态，可能取值有：Normal(正常状态)、Resizing(变配中)、Renewing(续费中)、Isolating(隔离中)、Isolated(已隔离)、Offlining(下线中)、Offlined(已下线)、NotBilled(未计费)、Recovering(解隔离)、PostPay2Prepaying(按量计费转包年包月中)、PrePay2Postpaying(包年包月转按量计费中)、PendingPayment(待支付)</p>
   */
  TradeStatus?: string
  /**
   * <p>同步链路规格，如micro,small,medium,large</p>
   */
  InstanceClass?: string
  /**
   * <p>自动续费标识，当PayMode值为PrePay则此项配置有意义，取值为：1（表示自动续费）、0（不自动续费）</p>
   */
  AutoRenew?: number
  /**
   * <p>下线时间，格式为 yyyy-mm-dd hh:mm:ss</p>
   */
  OfflineTime?: string
  /**
   * <p>动态修改对象，修改任务的状态等</p>
   */
  OptObjStatus?: string
  /**
   * <p>自动重试时间段设置</p>
   */
  AutoRetryTimeRangeMinutes?: number
  /**
   * <p>全量导出可重入标识：enum::&quot;yes&quot;/&quot;no&quot;。yes表示当前任务可重入、no表示当前任务处于全量导出且不可重入阶段；如果在该值为no时重启任务导出流程不支持断点续传</p>
   */
  DumperResumeCtrl?: string
  /**
   * <p>同步拓扑。单向同步任务不返回该字段。</p><p>枚举值：</p><ul><li>oneWay： 单向同步</li><li>twoWay： 双向同步</li></ul>
   */
  SyncTopology?: string
  /**
   * <p>任务组id，组内正向、反向链路共用同一个值。单向同步任务不返回该字段</p>
   */
  GroupId?: string
  /**
   * <p>任务组内各链路的信息，仅双向同步任务的组记录返回该字段</p>
   */
  GroupMembers?: Array<SyncJobInfo>
  /**
   * <p>链路在任务组内的角色，仅GroupMembers内的成员记录返回该字段。</p><p>枚举值：</p><ul><li>forward： 正向链路</li><li>reverse： 反向链路</li></ul>
   */
  GroupMemberType?: string
  /**
   * <p>源端实例的实际分片数，仅源端为TDSQL MySQL版且分片数大于1时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcShardCount?: number
  /**
   * <p>当前生效的计费分片数，返回条件同SrcShardCount</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BilledShardCount?: number
  /**
   * <p>下一计费周期生效的分片数，仅与当前生效值不同时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardCount?: number
  /**
   * <p>下一计费周期分片数的生效时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardTime?: string
  /**
   * <p>购买模式，仅待支付任务有意义。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PurchaseMode?: string
  /**
   * <p>待支付任务的自动释放时间，仅待支付任务返回。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingPaymentExpireTime?: string
  /**
   * <p>是否存在有效期内的未支付订单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasUnpaidOrder?: boolean
}

/**
 * StartSubscribe请求参数结构体
 */
export interface StartSubscribeRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * DescribeSubscribeReturnable返回参数结构体
 */
export interface DescribeSubscribeReturnableResponse {
  /**
   * 实例是否支持退还/退货
   */
  IsReturnable?: boolean
  /**
   * 不支持退还的原因
   */
  ReturnFailMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMigrateRuntimeAttribute返回参数结构体
 */
export interface ModifyMigrateRuntimeAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOffsetByTime返回参数结构体
 */
export interface DescribeOffsetByTimeResponse {
  /**
   * <p>时间与Offset的对应</p>
   */
  Items?: Array<OffsetTimeMap>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PauseSyncJob请求参数结构体
 */
export interface PauseSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * CreateMigrateCheckJob返回参数结构体
 */
export interface CreateMigrateCheckJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySyncJobConfig请求参数结构体
 */
export interface ModifySyncJobConfigRequest {
  /**
   * 同步任务ID，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。
   */
  JobId: string
  /**
   * 修改后的同步对象
   */
  DynamicObjects?: Objects
  /**
   * 修改后的同步任务选项
   */
  DynamicOptions?: DynamicOptions
}

/**
 * ContinueMigrateJob返回参数结构体
 */
export interface ContinueMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMigrationService请求参数结构体
 */
export interface CreateMigrationServiceRequest {
  /**
   * <p>源实例数据库类型，如mysql,redis,percona,mongodb,postgresql,sqlserver,mariadb,cynosdbmysql(表示TDSQL-C MySQL数据库)tdsqlmysql,keewidb,tdstore</p><p>枚举值：</p><ul><li>mysql： MySQL数据库</li></ul>
   */
  SrcDatabaseType: string
  /**
   * <p>目标实例数据库类型，如mysql,redis,percona,mongodb,postgresql,sqlserver,mariadb,cynosdbmysql(表示TDSQL-C MySQL数据库)tdsqlmysql,keewidb,tdstore,tendis</p><p>枚举值：</p><ul><li>mysql： MySQL数据库</li></ul>
   */
  DstDatabaseType: string
  /**
   * <p>源实例地域，如：ap-guangzhou</p>
   */
  SrcRegion: string
  /**
   * <p>目标实例地域，如：ap-guangzhou。注意，目标地域必须和API请求地域保持一致。</p>
   */
  DstRegion: string
  /**
   * <p>实例规格，包括：small、medium、large、xlarge、2xlarge。当前未计费链路仅支持medium字段值。不同规格类型参考<a href="https://cloud.tencent.com/document/product/571/18736">计费概述</a></p>
   */
  InstanceClass?: string
  /**
   * <p>购买数量，范围为[1,15]，默认为1</p>
   */
  Count?: number
  /**
   * <p>迁移服务名称，最大长度128</p>
   */
  JobName?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>购买模式，默认为buyFirst。取值为configFirst时不产生费用，仅创建一个待支付的迁移任务并返回任务id，规格、标签等在确认购买时再指定。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置，默认值</li></ul>
   */
  PurchaseMode?: string
  /**
   * <p>源端实例的已购分片数，取值范围为[1,128]。源端为TDSQL MySQL版且按分片计费时必填，其他情况无需传入</p>
   */
  SrcShardCount?: number
}

/**
 * 不一致的表的校验结果
 */
export interface CompareTableInfo {
  /**
   * 不一致表的数量
   */
  TotalCount?: number
  /**
   * 不一致的表的校验结果详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<CompareTableResult>
}

/**
 * DescribeCompareTasks请求参数结构体
 */
export interface DescribeCompareTasksRequest {
  /**
   * <p>迁移任务 Id，可通过 <a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a> 接口获取。</p>
   */
  JobId: string
  /**
   * <p>分页设置，表示每页显示多少条任务，默认为 20</p>
   */
  Limit?: number
  /**
   * <p>分页偏移量</p>
   */
  Offset?: number
  /**
   * <p>校验任务 ID</p>
   */
  CompareTaskId?: string
  /**
   * <p>任务状态过滤，可能的值：created - 创建完成；readyRun - 等待运行；running - 运行中；success - 成功；stopping - 结束中；failed - 失败；canceled - 已终止</p>
   */
  Status?: Array<string>
}

/**
 * DestroyIsolatedSubscribe请求参数结构体
 */
export interface DestroyIsolatedSubscribeRequest {
  /**
   * 数据订阅实例的ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * ResetSubscribe返回参数结构体
 */
export interface ResetSubscribeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一致性对比对象配置
 */
export interface CompareObject {
  /**
   * <p>对象模式 整实例-all,部分对象-partial</p>
   */
  ObjectMode: string
  /**
   * <p>对象列表</p>
   */
  ObjectItems?: Array<CompareObjectItem>
  /**
   * <p>高级对象类型，目前只支持mongodb链路。如index(索引),shardkey(片键),schema(库表)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedObjects?: Array<string>
  /**
   * <p>透传额外参数，支持redis链路在一致性校验时可设置迁移过滤规则的子集。透传示例：<br>{<br>    &quot;Key&quot;: &quot;ComparePrefixCollect&quot;,    //需要校验的key前缀，集合元素必须小于等于配置迁移任务中PrefixCollect元素，若不传默认为PrefixCollect<br>    &quot;Value&quot;: &quot;["prefix-1","prefix-2"]&quot;    //key前缀值，值为array字符串<br>},<br>{<br>    &quot;Key&quot;: &quot;ComparePrefixFilter&quot;,    //校验时需要过滤的key前缀，集合元素必须大于等于配置迁移任务中PrefixFilter元素，若不传默认为PrefixFilter<br>    &quot;Value&quot;: &quot;["prefix-1","prefix-2","prefix-3","prefix-4"]&quot;    //key前缀值，值为array字符串<br>}</p>
   */
  ExtraAttr?: Array<CompareKeyValuePairOpt>
}

/**
 * DescribeCompareReport返回参数结构体
 */
export interface DescribeCompareReportResponse {
  /**
   * <p>一致性校验摘要信息</p>
   */
  Abstract?: CompareAbstractInfo
  /**
   * <p>一致性校验详细信息</p>
   */
  Detail?: CompareDetailInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSyncGtidCompareReport返回参数结构体
 */
export interface DescribeSyncGtidCompareReportResponse {
  /**
   * 校验结论
   */
  Conclusion?: string
  /**
   * 校验状态
   */
  Status?: string
  /**
   * 校验类型
   */
  Type?: string
  /**
   * 不一致详情
   */
  Detail?: Array<DifferenceDetails>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RecoverSyncJob返回参数结构体
 */
export interface RecoverSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务操作信息，包含迁移任务的所有操作列表，及迁移任务在当前状态下允许的操作列表
 */
export interface MigrateAction {
  /**
   * 任务的所有操作列表
   */
  AllAction?: Array<string>
  /**
   * 任务在当前状态下允许的操作列表
   */
  AllowedAction?: Array<string>
}

/**
 * ConfigureSubscribeJob返回参数结构体
 */
export interface ConfigureSubscribeJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConsumerGroups请求参数结构体
 */
export interface DescribeConsumerGroupsRequest {
  /**
   * <p>订阅实例id，可通过<a href="https://cloud.tencent.com/document/product/571/102943">DescribeSubscribeJobs</a>接口获取。</p>
   */
  SubscribeId: string
  /**
   * <p>返回记录的起始偏移量。默认0</p>
   */
  Offset?: number
  /**
   * <p>单次返回的记录数量。默认10</p>
   */
  Limit?: number
}

/**
 * kafka消费者组详情
 */
export interface GroupInfo {
  /**
   * <p>消费者组账号</p>
   */
  Account?: string
  /**
   * <p>消费者组名称</p>
   */
  ConsumerGroupName?: string
  /**
   * <p>消费者组备注</p>
   */
  Description?: string
  /**
   * <p>消费组偏移量。该字段是为了兼容以前单Partition的情况，取值为最后一个分区的偏移量。各分区的偏移量详见StateOfPartition字段</p>
   */
  ConsumerGroupOffset?: number
  /**
   * <p>消费组未消费的数据量。该字段是为了兼容以前单Partition的情况，取值为最后一个分区未消费的数据量。各分区未消费数据量详见StateOfPartition字段</p>
   */
  ConsumerGroupLag?: number
  /**
   * <p>消费延迟(单位为秒)</p>
   */
  Latency?: number
  /**
   * <p>各分区的消费状态</p>
   */
  StateOfPartition?: Array<MonitorInfo>
  /**
   * <p>消费者组创建时间。</p>
   */
  CreatedAt?: string
  /**
   * <p>消费者组修改时间。</p>
   */
  UpdatedAt?: string
  /**
   * <p>消费者组状态，包括Dead、Empty、Stable等，只有Dead和Empty两种状态可以执行reset操作</p>
   */
  ConsumerGroupState?: string
  /**
   * <p>每个消费者正在消费的分区</p>
   */
  PartitionAssignment?: Array<PartitionAssignment>
}

/**
 * DeleteCompareTask返回参数结构体
 */
export interface DeleteCompareTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例信息
 */
export interface DBEndpointInfo {
  /**
   * 实例所在地域
   */
  Region: string
  /**
   * 实例网络接入类型，如：extranet(外网)、ipv6(公网ipv6)、cvm(云服务器自建)、dcg(专线接入)、vpncloud(vpn接入的实例)、cdb(云数据库)、ccn(云联网)、intranet(自研上云)、vpc(私有网络)等，注意具体可选值依赖当前链路
   */
  AccessType: string
  /**
   * 实例数据库类型，如：mysql,redis,mongodb,postgresql,mariadb,percona 等
   */
  DatabaseType: string
  /**
   * 节点类型，simple表示普通节点、cluster表示集群节点；
对于mongo业务，取值为replicaset(mongodb副本集)、standalone(mongodb单节点)、cluster(mongodb集群)；
对于redis实例，simple(单节点)、cluster-cache(直连集群)、cluster-proxy(代理集群)；
   */
  NodeType: string
  /**
   * 实例具体的连接信息，如ip、port、接入方式等
   */
  Info: Array<DBInfo>
  /**
   * 实例服务提供商，如:"others","aliyun","aws"
   */
  Supplier?: string
  /**
   * 此参数为数组类型，可以传多个键值对结构对象。
MongoDB可定义如下的参数：
'AuthDatabase':'admin',    //认证库
'AuthFlag': "1",       //实例是否需要认证，"0": 不用认证；"1":需要认证
'AuthMechanism':"SCRAM-SHA-1",    //实例认证方式
"fetchMethod":"oplog",    //fetchMethod表示迁移方式，支持oplog、change_stream
"connectMode":"srv",    //外网srv连接模式
"EncryptedConnProtocol":"mongo_atlas_ssl"；    //加密连接方式
其中fetchMethod表示迁移方式，还可支持change_stream；EncryptedConnProtocol值为mongo_atlas_ssl表示使用atlas ssl连接方式。
   */
  ExtraAttr?: Array<KeyValuePairOption>
  /**
   * 数据库所属网络环境，AccessType为云联网(ccn)时必填， UserIDC表示用户IDC、TencentVPC表示腾讯云VPC；
   */
  DatabaseNetEnv?: string
  /**
   * tdsql连接方式：proxy-通过tdsql proxy主机访问各个set节点，注意只有在自研上云的网络环境下才能通过这种方式连接，Info中只需要提供proxy主机信息。set-直连set节点，如选择直连set方式，Info中需要正确填写proxy主机信息及所有set节点信息。源端是tdsqlmysql类型必填。
   */
  ConnectType?: string
  /**
   * 云联网网关所属账号，如果云联网网关为其他账号资源需要填写
   */
  CcnOwnerUin?: string
}

/**
 * ResumeSubscribe请求参数结构体
 */
export interface ResumeSubscribeRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * ModifySyncJobConfig返回参数结构体
 */
export interface ModifySyncJobConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 列选项
 */
export interface CompareColumnItem {
  /**
   * 列名
   */
  ColumnName?: string
}

/**
 * 数据块内不一致数据的详情信息
 */
export interface DiffChunkItem {
  /**
   * <p>数据库名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DBName?: string
  /**
   * <p>schema名</p>
   */
  SchemaName?: string
  /**
   * <p>数据表名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>分块号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChunkId?: number
  /**
   * <p>数据标识符，比如主键信息等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Identifier?: string
  /**
   * <p>不一致类型，可能的取值为：data - 两边数据不一致；srcLack - 源缺失；dstLack - 目标缺失</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiffType?: string
  /**
   * <p>表结构信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaInfo?: Array<string>
  /**
   * <p>源端数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcItem?: Array<string>
  /**
   * <p>目标端数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DstItem?: Array<string>
  /**
   * <p>完成时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishedAt?: string
}

/**
 * ModifySyncCompareTaskName返回参数结构体
 */
export interface ModifySyncCompareTaskNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubscribeDetail返回参数结构体
 */
export interface DescribeSubscribeDetailResponse {
  /**
   * <p>数据订阅的ID，形如subs-b6x64o31tm</p>
   */
  SubscribeId?: string
  /**
   * <p>数据订阅实例的名称</p>
   */
  SubscribeName?: string
  /**
   * <p>订阅的数据库类型，目前支持 cynosdbmysql(tdsql-c mysql版),mariadb,mongodb,mysql,percona,tdpg(tdsql postgresql版),tdsqlpercona(tdsql mysql版)</p>
   */
  Product?: string
  /**
   * <p>订阅的云数据库实例ID，只有订阅云数据库该值才有意义</p>
   */
  InstanceId?: string
  /**
   * <p>订阅的云数据库实例状态，只有订阅云数据库该值才有意义。可能值为：running, isolated, offline</p>
   */
  InstanceStatus?: string
  /**
   * <p>订阅任务计费状态，可能值为：正常normal, 隔离中isolating, 已隔离isolated, 下线中offlining, 按量转包年包月中 post2PrePayIng</p>
   */
  Status?: string
  /**
   * <p>订阅任务状态，可能值为：未启动notStarted, 校验中checking, 校验不通过checkNotPass, 校验通过checkPass, 启动中starting, 运行中running, 异常出错error</p>
   */
  SubsStatus?: string
  /**
   * <p>修改时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>Y-m-d h:m:s</code>（北京时间）。</p>
   */
  ModifyTime?: string
  /**
   * <p>创建时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>Y-m-d h:m:s</code>（北京时间）。</p>
   */
  CreateTime?: string
  /**
   * <p>隔离时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>Y-m-d h:m:s</code>（北京时间）。</p>
   */
  IsolateTime?: string
  /**
   * <p>包年包月任务的到期时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>Y-m-d h:m:s</code>（北京时间）。</p>
   */
  ExpireTime?: string
  /**
   * <p>下线时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>Y-m-d h:m:s</code>（北京时间）。</p>
   */
  OfflineTime?: string
  /**
   * <p>付费方式，可能值为：0-包年包月，1-按量计费</p>
   */
  PayType?: number
  /**
   * <p>自动续费标识。只有当 PayType=0，该值才有意义。枚举值：0-不自动续费，1-自动续费</p>
   */
  AutoRenewFlag?: number
  /**
   * <p>任务所在地域</p>
   */
  Region?: string
  /**
   * <p>Kafka topic</p>
   */
  Topic?: string
  /**
   * <p>Kafka服务Broker地址</p>
   */
  Broker?: string
  /**
   * <p>数据订阅的类型，当 Product 不为 mongodb 时，可能值为：all-全实例更新；dml-数据更新；ddl-结构更新；dmlAndDdl-数据更新+结构更新。当 Product 为 mongodb 时，可能值为 all-全实例更新；database-订阅单库；collection-订阅单集合</p>
   */
  SubscribeMode?: string
  /**
   * <p>订阅数据格式。如果为空则用的默认格式: mysql\cynosdbmysql\mariadb\percona\tdsqlpercona\tdpg是protobuf，mongo是json。当 DatabaseType 为 mysql和cynosdbmysql 时有三种可选协议：protobuf\avro\json。数据格式详情参考官网的消费demo文档</p>
   */
  Protocol?: string
  /**
   * <p>订阅的数据库表信息</p>
   */
  SubscribeObjects?: Array<SubscribeObject>
  /**
   * <p>kafka配置信息</p>
   */
  KafkaConfig?: SubscribeKafkaConfig
  /**
   * <p>订阅内置kafka的版本信息</p>
   */
  KafkaVersion?: string
  /**
   * <p>源数据库接入类型，如：extranet(公网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、cdb(云数据库)、cvm(云服务器自建)、intranet(自研上云)、vpc(私有网络vpc)。注意具体可选值依赖当前链路支持能力</p>
   */
  AccessType?: string
  /**
   * <p>接入类型信息</p>
   */
  Endpoints?: Array<EndpointItem>
  /**
   * <p>mongo输出聚合设置</p>
   */
  PipelineInfo?: Array<PipelineInfo>
  /**
   * <p>标签</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>订阅任务报错信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Errors?: Array<SubsErr>
  /**
   * <p>为业务添加的额外信息。参数名作key，参数值作value。<br>mysql选填参数：ProcessXA-是否处理XA事务，为true处理，其他不处理。<br>mongo选填参数：SubscribeType-订阅类型，目前只支持changeStream。</p>
   */
  ExtraAttr?: Array<KeyValuePairOption>
  /**
   * <p>数据订阅版本, 当前支持kafka和kafkaPro（专业版）</p>
   */
  SubscribeVersion?: string
  /**
   * <p>消费端地址所在vpc</p>
   */
  ConsumerVpcId?: string
  /**
   * <p>消费端地址所在子网</p>
   */
  ConsumerSubnetId?: string
  /**
   * <p>订阅实例规格</p>
   */
  InstanceClass?: string
  /**
   * <p>源端实例的实际分片数，仅源端为TDSQL MySQL版且分片数大于1时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcShardCount?: number
  /**
   * <p>当前生效的计费分片数，返回条件同SrcShardCount</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BilledShardCount?: number
  /**
   * <p>下一计费周期生效的分片数，仅与当前生效值不同时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardCount?: number
  /**
   * <p>下一计费周期分片数的生效时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextBilledShardTime?: string
  /**
   * <p>购买模式，仅待支付任务有意义。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PurchaseMode?: string
  /**
   * <p>待支付任务的自动释放时间，仅待支付任务返回。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingPaymentExpireTime?: string
  /**
   * <p>是否存在有效期内的未支付订单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasUnpaidOrder?: boolean
  /**
   * <p>消费接入点安全组 ids</p>
   */
  ConsumerSecurityGroupIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ContinueSyncJob返回参数结构体
 */
export interface ContinueSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 计费状态信息
 */
export interface TradeInfo {
  /**
   * <p>交易订单号</p>
   */
  DealName?: string
  /**
   * <p>上一次交易订单号</p>
   */
  LastDealName?: string
  /**
   * <p>实例规格，包括：micro、small、medium、large、xlarge、2xlarge等</p>
   */
  InstanceClass?: string
  /**
   * <p>计费任务状态， normal(计费或待计费)、resizing(变配中)、reversing(冲正中，比较短暂的状态)、isolating(隔离中，比较短暂的状态)、isolated(已隔离)、offlining(下线中)、offlined(已下线)、notBilled(未计费)、pendingPayment(待支付)</p>
   */
  TradeStatus?: string
  /**
   * <p>到期时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  ExpireTime?: string
  /**
   * <p>下线时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  OfflineTime?: string
  /**
   * <p>隔离时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  IsolateTime?: string
  /**
   * <p>下线原因</p>
   */
  OfflineReason?: string
  /**
   * <p>隔离原因</p>
   */
  IsolateReason?: string
  /**
   * <p>付费类型，包括：postpay(后付费)、prepay(预付费)</p>
   */
  PayType?: string
  /**
   * <p>任务计费类型，包括：billing(计费)、notBilling(不计费)、 promotions(促销活动中)</p>
   */
  BillingType?: string
}

/**
 * mongodb数据不一致性详情
 */
export interface DifferenceDataDetail {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * mongo数据不一致详细列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DifferenceData>
}

/**
 * StartSyncCompare返回参数结构体
 */
export interface StartSyncCompareResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConsumerGroup请求参数结构体
 */
export interface DeleteConsumerGroupRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。

   */
  SubscribeId: string
  /**
   * 消费组名称。实际的消费组全称形如：consumer-grp-#{SubscribeId}-#{ConsumerGroupName}。
请务必保证消费组名称正确。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  ConsumerGroupName: string
  /**
   * 账号名称。实际的账户全称形如：account-#{SubscribeId}-#{AccountName}。
请务必保证账户名称正确。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  AccountName: string
  /**
   *
   */
  BackendJobId?: string
}

/**
 * ModifySubscribeAutoRenewFlag请求参数结构体
 */
export interface ModifySubscribeAutoRenewFlagRequest {
  /**
   * 订阅实例ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
  /**
   * 自动续费标识。1-自动续费，0-不自动续费
   */
  AutoRenewFlag: number
}

/**
 * CompleteMigrateJob请求参数结构体
 */
export interface CompleteMigrateJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 完成任务的方式,仅支持旧版MySQL迁移任务。waitForSync-等待主从差距为0才停止,immediately-立即完成，不会等待主从差距一致。默认为waitForSync
   */
  CompleteMode?: string
}

/**
 * CreateConsumerGroup返回参数结构体
 */
export interface CreateConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopCompare请求参数结构体
 */
export interface StopCompareRequest {
  /**
   * 迁移任务 Id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  CompareTaskId: string
  /**
   * 是否强制停止。默认值为false，表示不强制停止；如果填true，同步任务增量阶段会跳过一致性校验产生的binlog，达到快速恢复任务的效果
   */
  ForceStop?: boolean
}

/**
 * 数据同步配置多节点数据库的节点信息。多节点数据库，如tdsqlmysql使用该结构；单节点数据库，如mysql使用Endpoint。
 */
export interface SyncDBEndpointInfos {
  /**
   * 数据库所在地域
   */
  Region: string
  /**
   * 实例网络接入类型，如：extranet(外网)、ipv6(公网ipv6)、cvm(云主机自建)、dcg(专线接入)、vpncloud(vpn接入的实例)、cdb(云数据库)、ccn(云联网)、intranet(自研上云)、vpc(私有网络)等，注意具体可选值依赖当前链路
   */
  AccessType: string
  /**
   * 实例数据库类型，如：mysql,redis,mongodb,postgresql,mariadb,percona 等
   */
  DatabaseType: string
  /**
   * 数据库信息。注意：如果数据库类型为tdsqlmysql，此处Endpoint数组的顺序应满足规则：proxy节点放在set节点之前。如果SrcConnectType选择proxy接入则只需要填写proxy节点即可。如果选择set接入，数组中第一个set节点必须是shardkey范围起始为0的分片
注意：此字段可能返回 null，表示取不到有效值。
   */
  Info: Array<Endpoint>
}

/**
 * StartModifySyncJob请求参数结构体
 */
export interface StartModifySyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * DescribeCheckSyncJobResult返回参数结构体
 */
export interface DescribeCheckSyncJobResultResponse {
  /**
   * 校验任务执行状态，如：notStarted(未开始)、running(校验中)、failed(校验任务失败)、success(任务成功)
   */
  Status?: string
  /**
   * 步骤总数
   */
  StepCount?: number
  /**
   * 当前所在步骤
   */
  StepCur?: number
  /**
   * 总体进度，范围为[0,100]
   */
  Progress?: number
  /**
   * 步骤信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepInfos?: Array<StepInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopSyncJob返回参数结构体
 */
export interface StopSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 迁移选项，描述任务如何执行迁移等一系列配置信息
 */
export interface MigrateOption {
  /**
   * <p>迁移对象选项，需要告知迁移服务迁移哪些库表对象</p>
   */
  DatabaseTable: DatabaseTableObject
  /**
   * <p>迁移类型，full(全量迁移)，structure(结构迁移)，fullAndIncrement(全量加增量迁移)， 默认为fullAndIncrement;注意redis,keewidb产品只支持fullAndIncrement类型。</p>
   */
  MigrateType?: string
  /**
   * <p>数据一致性校验选项， 默认为不开启一致性校验</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Consistency?: ConsistencyOption
  /**
   * <p>是否迁移账号，true(迁移账号)，false(不迁移账号)</p>
   */
  IsMigrateAccount?: boolean
  /**
   * <p>是否用源库Root账户覆盖目标库，值包括：false-不覆盖，true-覆盖，选择库表或者结构迁移时应该为false，注意只对旧版迁移有效</p>
   */
  IsOverrideRoot?: boolean
  /**
   * <p>是否在迁移时设置目标库只读(仅对mysql有效)，true(设置只读)、false(不设置只读，默认此值)</p>
   */
  IsDstReadOnly?: boolean
  /**
   * <p>其他附加信息，对于特定库可设置额外参数。<br>Redis可定义如下的参数:<br>[&quot;DstWriteMode&quot;:normal,     目标库写入模式,可取值clearData(清空目标实例数据)、overwrite(以覆盖写的方式执行任务)、normal(要求目标端为空，否则校验不通过) ，不显示指定默认以覆盖写的方式执行任务    &quot;IsDstReadOnly&quot;:true,     是否在迁移时设置目标库只读,true(设置只读)、false(不设置只读)     &quot;ClientOutputBufferHardLimit&quot;:512,     从机缓冲区的硬性容量限制(MB)     &quot;ClientOutputBufferSoftLimit&quot;:512,     从机缓冲区的软性容量限制(MB)     &quot;ClientOutputBufferPersistTime&quot;:60, 从机缓冲区的软性限制持续时间(秒)     &quot;ReplBacklogSize&quot;:512,     环形缓冲区容量限制(MB)     &quot;ReplTimeout&quot;:120，        复制超时时间(秒)     &quot;IsExpireKey&quot;:&quot;true&quot;,过期key自动淘汰]</p><p>Tidb可定义如下的参数<br>[&quot;tidb_increment_enable&quot;:true,     增量迁移开关,可取值true(开启增量,平台从下列ticdc_kafka_<em>字段提取用户自建Kafka配置)、false或不传(仅做结构+全量迁移,忽略所有ticdc_kafka_</em>字段) ,严格匹配字符串true(不区分大小写)才算开启    &quot;ticdc_kafka_broker&quot;:&quot;1.1.1.1:9092&quot;,     TiCDC输出的Kafka broker地址(用户自建Kafka,平台不负责创建/回收topic),增量开启时必填    &quot;ticdc_kafka_topic&quot;:&quot;tidb_topic&quot;,     TiCDC输出的Kafka topic,增量开启时必填(连通性测试场景可不填)    &quot;ticdc_kafka_data_format&quot;:&quot;open-protocol&quot;,     数据格式,可取值open-protocol(默认,不传时按此处理)、canal-json,其他值校验不通过    &quot;ticdc_kafka_security_protocol&quot;:&quot;PLAINTEXT&quot;,     传输层安全协议,可取值PLAINTEXT(默认,无认证,忽略下方认证字段)、SASL_PLAINTEXT、SASL_SSL,其他值校验不通过    &quot;ticdc_kafka_sasl_mechanism&quot;:&quot;SCRAM-SHA-256&quot;,     SASL认证机制,可取值SCRAM-SHA-256、SCRAM-SHA-512,当security_protocol为SASL_PLAINTEXT/SASL_SSL时必填    &quot;ticdc_kafka_username&quot;:&quot;user&quot;,     Kafka SASL用户名,当security_protocol为SASL_PLAINTEXT/SASL_SSL时必填    &quot;ticdc_kafka_password&quot;:&quot;password&quot;,     Kafka SASL密码,当security_protocol为SASL_PLAINTEXT/SASL_SSL时必填(不做trim,允许首尾空格)    &quot;ticdc_kafka_ssl_ca_base64_content&quot;:&quot;base64字符串&quot;,     base64编码的CA证书内容,仅security_protocol=SASL_SSL时使用,可选(为空表示信任系统根证书)]</p>
   */
  ExtraAttr?: Array<KeyValuePairOption>
  /**
   * <p>pgsql迁移分类：logical(逻辑迁移)、physical(物理迁移)</p>
   */
  MigrateWay?: string
  /**
   * <p>迁移配置阶段限速相关参数</p>
   */
  RateLimit?: RateLimit
  /**
   * <p>跳过报错的DDL策略</p>
   */
  SkipDdlOnError?: SkipDdlOnError
  /**
   * <p>账号列表</p>
   */
  AccountList?: Array<AccountOption>
}

/**
 * DescribeSubscribeDetail请求参数结构体
 */
export interface DescribeSubscribeDetailRequest {
  /**
   * <p>订阅实例ID，可通过<a href="https://cloud.tencent.com/document/product/571/102943">DescribeSubscribeJobs</a>接口获取。</p>
   */
  SubscribeId: string
}

/**
 * 跳过校验的表详情
 */
export interface SkippedDetail {
  /**
   * 跳过的表数量
   */
  TotalCount?: number
  /**
   * 跳过校验的表详情
   */
  Items?: Array<SkippedItem>
}

/**
 * DescribeCompareDiffItems返回参数结构体
 */
export interface DescribeCompareDiffItemsResponse {
  /**
   * <p>查询结果的数量</p>
   */
  TotalCount?: number
  /**
   * <p>完整不一致行数</p>
   */
  FullCount?: number
  /**
   * <p>完整不一致详情下载URL，仅前端下载使用。</p>
   */
  DownloadUrl?: string
  /**
   * <p>查询结果详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DiffChunkItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSubscribe返回参数结构体
 */
export interface CreateSubscribeResponse {
  /**
   * <p>数据订阅实例的ID数组</p>
   */
  SubscribeIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一致性校验选项
 */
export interface CompareOptions {
  /**
   * <p>对比方式：dataCheck(完整数据对比)、sampleDataCheck(抽样数据对比)、rowsCount(行数对比), 默认为dataCheck</p>
   */
  Method?: string
  /**
   * <p>抽样比例;范围0,100。默认为100</p>
   */
  SampleRate?: number
  /**
   * <p>线程数，取值1-8，默认为1</p>
   */
  ThreadCount?: number
  /**
   * <p>对比类型：builtin（内置校验）、independent（独立校验）。默认为builtin，mongodb及redis链路不支持独立校验。</p>
   */
  Type?: string
  /**
   * <p>校验类型，枚举值：structureCheck-结构校验(目前仅postgresql支持)、full-全量校验、increment-增量校验(如果勾选了增量校验，Method只能选dataCheck)、advanceObject-数据库信息校验(目前仅mongodb支持)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompareMode?: Array<string>
  /**
   * <p>复检次数</p>
   */
  ReCheckTime?: number
  /**
   * <p>复检时间间隔，单位为分钟，取值 1-60</p>
   */
  ReCheckInterval?: number
}

/**
 * ModifyMigrateName返回参数结构体
 */
export interface ModifyMigrateNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrationJobs返回参数结构体
 */
export interface DescribeMigrationJobsResponse {
  /**
   * <p>迁移任务数量</p>
   */
  TotalCount?: number
  /**
   * <p>迁移任务列表</p>
   */
  JobList?: Array<JobItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMigrationJob请求参数结构体
 */
export interface ModifyMigrationJobRequest {
  /**
   * <p>任务id，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  JobId: string
  /**
   * <p>运行模式，取值如：immediate(表示立即运行)、timed(表示定时运行)</p>
   */
  RunMode: string
  /**
   * <p>迁移任务配置选项，描述任务如何执行迁移等一系列配置信息；字段下的RateLimitOption不可配置、如果需要修改任务的限速信息、请在任务运行后通过ModifyMigrateRateLimit接口修改</p>
   */
  MigrateOption: MigrateOption
  /**
   * <p>源实例信息</p>
   */
  SrcInfo: DBEndpointInfo
  /**
   * <p>目标实例信息</p>
   */
  DstInfo: DBEndpointInfo
  /**
   * <p>迁移任务名称，最大长度128</p>
   */
  JobName?: string
  /**
   * <p>期待启动时间，当RunMode取值为timed时，此值必填。</p><p>参数格式：当 <code>DateTimeISOFormat=true</code> 时按 RFC 3339 传入（如 <code>2026-04-23T20:21:35+08:00</code>），否则按 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）传入</p>
   */
  ExpectRunTime?: string
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>自动重试的时间段、可设置5至720分钟、0表示不重试</p>
   */
  AutoRetryTimeRangeMinutes?: number
}

/**
 * StopCompare返回参数结构体
 */
export interface StopCompareResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyMigrateJob返回参数结构体
 */
export interface DestroyMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务步骤信息
 */
export interface ProcessProgress {
  /**
   * <p>步骤的状态， 包括：notStarted(未开始)、running(运行中)、success(成功)、failed(失败)等</p>
   */
  Status?: string
  /**
   * <p>进度信息</p>
   */
  Percent?: number
  /**
   * <p>总的步骤数</p>
   */
  StepAll?: number
  /**
   * <p>当前进行的步骤</p>
   */
  StepNow?: number
  /**
   * <p>当前步骤输出提示信息</p>
   */
  Message?: string
  /**
   * <p>步骤信息</p>
   */
  Steps?: Array<StepDetailInfo>
}

/**
 * SkipSyncCheckItem请求参数结构体
 */
export interface SkipSyncCheckItemRequest {
  /**
   * 任务id，如：sync-4ddgid2，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
  /**
   * 需要跳过校验项的步骤id，需要通过`DescribeCheckSyncJobResult`接口返回StepInfos[i].StepId字段获取，例如：["OptimizeCheck"]
   */
  StepIds: Array<string>
}

/**
 * DescribeModifyCheckSyncJobResult请求参数结构体
 */
export interface DescribeModifyCheckSyncJobResultRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * SkipSyncCheckItem返回参数结构体
 */
export interface SkipSyncCheckItemResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySubscribeName请求参数结构体
 */
export interface ModifySubscribeNameRequest {
  /**
   * 数据订阅实例的ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
  /**
   * 修改后的数据订阅实例的名称，长度限制为[1,60]
   */
  SubscribeName: string
}

/**
 * IsolateSyncJob返回参数结构体
 */
export interface IsolateSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMigrateCheckJob请求参数结构体
 */
export interface CreateMigrateCheckJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * ModifyConsumerGroupPassword返回参数结构体
 */
export interface ModifyConsumerGroupPasswordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySyncCompareTask返回参数结构体
 */
export interface ModifySyncCompareTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrationJobs请求参数结构体
 */
export interface DescribeMigrationJobsRequest {
  /**
   * <p>数据迁移任务ID，如：dts-amm1jw5q</p>
   */
  JobId?: string
  /**
   * <p>数据迁移任务名称</p>
   */
  JobName?: string
  /**
   * <p>数据迁移任务状态，可取值包括：created(创建完成)、checking(校验中)、checkPass(校验通过)、checkNotPass(校验不通过)、readyRun(准备运行)、running(任务运行中)、readyComplete(准备完成)、success(任务成功)、failed(任务失败)、stopping(中止中)、completing(完成中)</p>
   */
  Status?: Array<string>
  /**
   * <p>源实例ID，格式如：cdb-c1nl9rpv</p>
   */
  SrcInstanceId?: string
  /**
   * <p>源实例地域，如：ap-guangzhou</p>
   */
  SrcRegion?: string
  /**
   * <p>源实例数据库类型，如：sqlserver,mysql,mongodb,redis,tendis,keewidb,clickhouse,cynosdbmysql,percona,tdsqlpercona,mariadb,tdsqlmysql,postgresql</p>
   */
  SrcDatabaseType?: Array<string>
  /**
   * <p>源实例接入类型，值包括：extranet(外网)、vpncloud(云vpn接入的实例)、dcg(专线接入的实例)、ccn(云联网接入的实例)、cdb(云上cdb实例)、cvm(cvm自建实例)</p>
   */
  SrcAccessType?: Array<string>
  /**
   * <p>目标实例ID，格式如：cdb-c1nl9rpv</p>
   */
  DstInstanceId?: string
  /**
   * <p>目标实例地域，如：ap-guangzhou</p>
   */
  DstRegion?: string
  /**
   * <p>目标源实例数据库类型，如：sqlserver,mysql,mongodb,redis,tendis,keewidb,clickhouse,cynosdbmysql,percona,tdsqlpercona,mariadb,tdsqlmysql,postgresql</p>
   */
  DstDatabaseType?: Array<string>
  /**
   * <p>目标实例接入类型，值包括：extranet(外网)、vpncloud(云vpn接入的实例)、dcg(专线接入的实例)、ccn(云联网接入的实例)、cdb(云上cdb实例)、cvm(cvm自建实例)</p>
   */
  DstAccessType?: Array<string>
  /**
   * <p>任务运行模式，值包括：immediate(立即运行)，timed(定时运行)</p>
   */
  RunMode?: string
  /**
   * <p>排序方式，可能取值为asc、desc，默认按照创建时间倒序</p>
   */
  OrderSeq?: string
  /**
   * <p>返回实例数量，默认20，有效区间[1,100]</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>标签过滤</p>
   */
  TagFilters?: Array<TagFilter>
}

/**
 * 数据一致性校验结果
 */
export interface CompareTaskInfo {
  /**
   * 一致性校验任务Id
   */
  CompareTaskId?: string
  /**
   * 一致性校验结果，包括：unstart(未启动)、running(校验中)、canceled(已终止)、failed(校验任务失败)、inconsistent(不一致)、consistent(一致)、notexist(不存在校验任务)
   */
  Status?: string
}

/**
 * ModifyConsumerGroupDescription请求参数结构体
 */
export interface ModifyConsumerGroupDescriptionRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
  /**
   * 消费组名称。实际的消费组全称形如：consumer-grp-#{SubscribeId}-#{ConsumerGroupName}。
请务必保证消费组名称正确。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  ConsumerGroupName: string
  /**
   * 账户名称。实际的账户全称形如：account-#{SubscribeId}-#{AccountName}。
请务必保证账户名称正确。可通过[DescribeConsumerGroups](https://cloud.tencent.com/document/product/571/102947)接口获取。
   */
  AccountName: string
  /**
   * 修改之后的消费组描述
   */
  Description: string
}

/**
 * ContinueSyncJob请求参数结构体
 */
export interface ContinueSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * ModifySubscribeObjects返回参数结构体
 */
export interface ModifySubscribeObjectsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMigrationService返回参数结构体
 */
export interface CreateMigrationServiceResponse {
  /**
   * <p>下单成功随机生成的迁移任务id列表，形如：dts-c1f6rs21</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 目标端为kafka时添加的同步选项字段
 */
export interface KafkaOption {
  /**
   * <p>投递到kafka的数据类型，如Avro,Json,canal-pb,canal-json,debezium</p>
   */
  DataType?: string
  /**
   * <p>同步topic策略，如Single（集中投递到单topic）,Multi (自定义topic名称)</p>
   */
  TopicType?: string
  /**
   * <p>用于存储ddl的topic</p>
   */
  DDLTopicName?: string
  /**
   * <p>单topic和自定义topic的描述</p>
   */
  TopicRules?: Array<TopicRule>
  /**
   * <p>其他附加信息，对于特定数据类型可设置额外参数。比如针对Canal兼容的功能支持：&quot;canalOfficialFormat&quot;:&quot;on&quot;表示打开Canal兼容功能，默认不带。针对大消息跳过的功能支持：&quot;skipLargeMessage&quot;:&quot;on&quot;表示开启跳过大消息，默认不带；开启时需同时设置&quot;maxMessageSizeMB&quot;为1~100的正整数字符串，表示最大消息大小阈值（MB），超过该大小的消息将被跳过，默认不带。</p>
   */
  DataOption?: Array<KeyValuePairOption>
}

/**
 * DescribeMigrationCheckJob返回参数结构体
 */
export interface DescribeMigrationCheckJobResponse {
  /**
   * 校验任务执行状态，如：notStarted(未开始)、running(校验中)、failed(校验任务失败)、success(任务成功)
   */
  Status?: string
  /**
   * 校验任务结果输出简要信息
   */
  BriefMsg?: string
  /**
   * 检查步骤
   */
  StepInfo?: Array<CheckStep>
  /**
   * 校验结果，如：checkPass(校验通过)、checkNotPass(校验未通过)
   */
  CheckFlag?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopSyncJob请求参数结构体
 */
export interface StopSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * 数据不一致的表详情
 */
export interface DifferenceDetail {
  /**
   * 数据不一致的表数量
   */
  TotalCount?: number
  /**
   * 校验不一致的表详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DifferenceItem>
}

/**
 * 校验得出的不一致详情
 */
export interface DifferenceDetails {
  /**
   * 校验结果
   */
  Result?: string
  /**
   * 源库gtid set
   */
  SrcGtidSets?: string
  /**
   * 目标库gtid set
   */
  DstGtidSets?: string
  /**
   * 源库差异的gtid set
   */
  DiffSrc?: string
  /**
   * 源库中不一致的表
   */
  DiffSrcTables?: Array<string>
  /**
   * 目标库差异的gtid set
   */
  DiffDst?: string
  /**
   * 校验结束时间
   */
  CompareTimestamp?: string
  /**
   * 同步范围内的不一致表
   */
  DiffSrcTablesNeedSync?: Array<string>
  /**
   * 同步范围内是否存在不一致的表
   */
  DiffSrcIsNeedSync?: boolean
}

/**
 * 数据库信息
 */
export interface DBInfo {
  /**
   * <p>表示节点角色，针对分布式数据库，如mongodb中的mongos节点。tdsqlmysql的可选项：proxy表示节点类型为主机，set表示节点类型为节点。proxy类型必须填在数组第一项。tdsqlmysql类型的源/目标配置必填。</p>
   */
  Role?: string
  /**
   * <p>内核版本，针对mariadb的不同内核版本等</p>
   */
  DbKernel?: string
  /**
   * <p>实例的IP地址，对于公网、专线、VPN、云联网、自研上云、VPC等接入方式此项必填</p>
   */
  Host?: string
  /**
   * <p>实例的端口，对于公网、云主机自建、专线、VPN、云联网、自研上云、VPC等接入方式此项必填</p>
   */
  Port?: number
  /**
   * <p>实例的用户名</p>
   */
  User?: string
  /**
   * <p>实例的密码</p>
   */
  Password?: string
  /**
   * <p>CVM实例短ID，格式如：ins-olgl39y8；与云服务器控制台页面显示的实例ID相同；如果接入类型为云主机自建的方式，此项必填</p>
   */
  CvmInstanceId?: string
  /**
   * <p>VPN网关ID，格式如：vpngw-9ghexg7q；如果接入类型为vpncloud的方式，此项必填</p>
   */
  UniqVpnGwId?: string
  /**
   * <p>专线网关ID，格式如：dcg-0rxtqqxb；如果接入类型为专线接入的方式，此项必填</p>
   */
  UniqDcgId?: string
  /**
   * <p>数据库实例ID，格式如：cdb-powiqx8q；如果接入类型为云数据库的方式，此项必填</p>
   */
  InstanceId?: string
  /**
   * <p>云联网ID，如：ccn-afp6kltc 注意：此字段可能返回 null，表示取不到有效值。</p>
   */
  CcnGwId?: string
  /**
   * <p>私有网络ID，格式如：vpc-92jblxto；如果接入类型为vpc、vpncloud、ccn、dcg的方式，此项必填</p>
   */
  VpcId?: string
  /**
   * <p>私有网络下的子网ID，格式如：subnet-3paxmkdz；如果接入类型为vpc、vpncloud、ccn、dcg的方式，此项必填</p>
   */
  SubnetId?: string
  /**
   * <p>数据库版本，当实例为RDS实例时才有效，格式如：5.6或者5.7，默认为5.6</p>
   */
  EngineVersion?: string
  /**
   * <p>实例所属账号</p>
   */
  Account?: string
  /**
   * <p>跨账号迁移时的角色,只允许[a-zA-Z0-9-_]+</p>
   */
  AccountRole?: string
  /**
   * <p>资源所属账号 为空或self(表示本账号内资源)、other(表示其他账户资源)</p>
   */
  AccountMode?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpSecretId?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpSecretKey?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpToken?: string
  /**
   * <p>是否走加密传输、UnEncrypted表示不走加密传输，Encrypted表示走加密传输，默认UnEncrypted</p>
   */
  EncryptConn?: string
  /**
   * <p>tdsql的分片id。如节点类型为set必填。</p>
   */
  SetId?: string
  /**
   * <p>MongoDB专用。分片标识（如&quot;shard01&quot;），仅NodeType=cluster时生效，用于区分分片集群中不同的mongod节点</p>
   */
  Shard?: string
}

/**
 * 单topic和自定义topic的描述。投递到单topic时，该数组的最后一项会被视为默认分区策略，所有未匹配到的数据都会按该策略投递，默认策略只支持 投递至partition0、按表名、表名+主键三种。
 */
export interface TopicRule {
  /**
   * topic名。单topic时，所有的TopicName必须相同
   */
  TopicName?: string
  /**
   * topic分区策略，自定义topic时支持：Random（随机投递），集中投递到单Topic时支持：AllInPartitionZero（全部投递至partition0）、PartitionByTable(按表名分区)、PartitionByTableAndKey(按表名加主键分区)、PartitionByCols(按列分区)
   */
  PartitionType?: string
  /**
   * 库名匹配规则，如Regular（正则匹配）, Default(不符合匹配规则的剩余库)，数组中最后一项必须为‘Default’
   */
  DbMatchMode?: string
  /**
   * 库名，DbMatchMode=Regular时生效
   */
  DbName?: string
  /**
   * 表名匹配规则，如Regular（正则匹配）, Default(不符合匹配规则的剩余表)，数组中最后一项必须为‘Default’
   */
  TableMatchMode?: string
  /**
   * 表名，仅TableMatchMode=Regular时生效
   */
  TableName?: string
  /**
   * 按列分区时需要选择配置列名，可以选择多列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<string>
}

/**
 * DestroySyncJob请求参数结构体
 */
export interface DestroySyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * 视图对象
 */
export interface ViewItem {
  /**
   * 视图名称
   */
  ViewName?: string
  /**
   * 迁移后的视图名称
   */
  NewViewName?: string
}

/**
 * CreateCheckSyncJob返回参数结构体
 */
export interface CreateCheckSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSubscribeCheckJob返回参数结构体
 */
export interface CreateSubscribeCheckJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据库不一致的详情，mongodb业务用到
 */
export interface AdvancedObjectsItem {
  /**
   * 对象类型,可能得值有：account,index,shardkey,schema
   */
  ObjectType?: string
  /**
   * 源端分块
   */
  SrcChunk?: string
  /**
   * 目标端分块
   */
  DstChunk?: string
  /**
   * 源端值
   */
  SrcItem?: string
  /**
   * 目标端值
   */
  DstItem?: string
}

/**
 * 数据同步中的选项
 */
export interface Options {
  /**
   * <p>同步初始化选项，Data(全量数据初始化)、Structure(结构初始化)、Full(全量数据且结构初始化，默认)、None(仅增量)；mongodb链路只支持全量数据初始化或仅增量。</p>
   */
  InitType?: string
  /**
   * <p>同名表的处理，ReportErrorAfterCheck(前置校验并报错，默认)、ExecuteAfterIgnore(忽略并继续执行)</p>
   */
  DealOfExistSameTable?: string
  /**
   * <p>冲突处理选项，ReportError(报错，默认为该值)、Ignore(忽略)、Cover(覆盖)、ConditionCover(条件覆盖)</p>
   */
  ConflictHandleType?: string
  /**
   * <p>是否添加附加列</p>
   */
  AddAdditionalColumn?: boolean
  /**
   * <p>所要同步的DML和DDL的选项，Insert(插入操作)、Update(更新操作)、Delete(删除操作)、DDL(结构同步)， PartialDDL(自定义,和DdlOptions一起配合使用)。注意，这里至少需要包含DML中的一种。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OpTypes?: Array<string>
  /**
   * <p>冲突处理的详细选项，如条件覆盖中的条件行和条件操作</p>
   */
  ConflictHandleOption?: ConflictHandleOption
  /**
   * <p>DDL同步选项，具体描述要同步哪些DDL</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DdlOptions?: Array<DdlOption>
  /**
   * <p>kafka同步选项</p>
   */
  KafkaOption?: KafkaOption
  /**
   * <p>任务限速信息</p>
   */
  RateLimitOption?: RateLimitOption
  /**
   * <p>自动重试的时间窗口设置</p>
   */
  AutoRetryTimeRangeMinutes?: number
  /**
   * <p>同步到kafka链路指定位点。目前只支持时间格式：2023-12-20T19:24:23+08:00。如果没有指定位点，为空。</p>
   */
  StartPosition?: string
  /**
   * <p>同步到kafka链路是否过滤掉begin和commit消息。目前仅mysql2kafka链路支持</p>
   */
  FilterBeginCommit?: boolean
  /**
   * <p>同步到kafka链路是否过滤掉checkpoint消息。目前仅mysql2kafka链路支持</p>
   */
  FilterCheckpoint?: boolean
  /**
   * <p>跳过报错的DDL策略</p>
   */
  SkipDdlOnError?: SkipDdlOnError
}

/**
 * 一致性校验库表对象
 */
export interface CompareObjectItem {
  /**
   * <p>数据库名</p>
   */
  DbName: string
  /**
   * <p>数据库选择模式: all 为当前对象下的所有对象,partial 为部分对象</p>
   */
  DbMode: string
  /**
   * <p>schema名称</p>
   */
  SchemaName?: string
  /**
   * <p>表选择模式: all 为当前对象下的所有表对象,partial 为部分表对象</p>
   */
  TableMode?: string
  /**
   * <p>用于一致性校验的表配置，当 TableMode 为 partial 时，需要填写</p>
   */
  Tables?: Array<CompareTableItem>
  /**
   * <p>视图选择模式: all 为当前对象下的所有视图对象,partial 为部分视图对象(一致性校验不校验视图，当前参数未启作用)</p>
   */
  ViewMode?: string
  /**
   * <p>用于一致性校验的视图配置，当 ViewMode 为 partial 时， 需要填写(一致性校验不校验视图，当前参数未启作用)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Views?: Array<CompareViewItem>
}

/**
 * ConfigureSyncJob请求参数结构体
 */
export interface ConfigureSyncJobRequest {
  /**
   * <p>同步实例id（即标识一个同步作业），形如sync-werwfs23，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。双向同步任务须传主任务id。</p>
   */
  JobId: string
  /**
   * <p>源端接入类型，cdb(云数据库)、cvm(云服务器自建)、vpc(私有网络)、extranet(外网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、intranet(自研上云),注意具体可选值依赖当前链路</p>
   */
  SrcAccessType: string
  /**
   * <p>目标端接入类型，cdb(云数据库)、cvm(云服务器自建)、vpc(私有网络)、extranet(外网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、intranet(自研上云)、ckafka(CKafka实例),注意具体可选值依赖当前链路</p>
   */
  DstAccessType: string
  /**
   * <p>同步库表对象信息</p>
   */
  Objects: Objects
  /**
   * <p>同步任务名称，长度限制为[1,128]</p>
   */
  JobName?: string
  /**
   * <p>配置任务模式，默认值为fullMode</p><p>枚举值：</p><ul><li>fullMode： 正常模式</li></ul>
   */
  JobMode?: string
  /**
   * <p>运行模式，取值如：Immediate(表示立即运行，默认为此项值)、Timed(表示定时运行)</p>
   */
  RunMode?: string
  /**
   * <p>期待启动时间，当 <code>RunMode</code> 取值为 <code>Timed</code> 时此值必填。当 <code>DateTimeISOFormat=true</code> 时按 RFC 3339 传入（如 <code>2026-04-23T20:21:35+08:00</code>），否则按 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）传入</p>
   */
  ExpectRunTime?: string
  /**
   * <p>源端tdsql连接方式：proxy-通过tdsql proxy主机访问各个set节点，注意只有在自研上云的网络环境下才能通过这种方式连接，SrcInfos中只需要提供proxy主机信息。set-直连set节点，如选择直连set方式，需要正确填写proxy主机信息及所有set节点信息。源端是tdsqlmysql类型必填。</p>
   */
  SrcConnectType?: string
  /**
   * <p>源端信息，单机版类型数据库配置使用，且SrcNodeType传single。例如mysql、percona、mariadb等。</p>
   */
  SrcInfo?: Endpoint
  /**
   * <p>源端信息，分布式类型数据库配置使用，且SrcNodeType传cluster。例如分布式数据库tdsqlmysql等，mongodb使用此参数透传。</p>
   */
  SrcInfos?: SyncDBEndpointInfos
  /**
   * <p>枚举值：cluster、single。源库为单节点数据库使用single，多节点使用cluster</p>
   */
  SrcNodeType?: string
  /**
   * <p>目标端信息，单机版类型数据库配置使用，且SrcNodeType传single。例如mysql、percona、mariadb等。</p>
   */
  DstInfo?: Endpoint
  /**
   * <p>目标端信息，分布式类型数据库配置使用，且SrcNodeType传cluster。例如分布式数据库tdsqlmysql等，mongodb使用此参数透传。</p>
   */
  DstInfos?: SyncDBEndpointInfos
  /**
   * <p>枚举值：cluster、single。目标库为单节点数据库使用single，多节点使用cluster</p>
   */
  DstNodeType?: string
  /**
   * <p>同步任务选项</p>
   */
  Options?: Options
  /**
   * <p>反向链路的同步选项，仅SyncTopology为twoWay时有效。其中仅ConflictHandleType、ConflictHandleOption对反向链路生效，InitType需不传或传None(仅增量)，其余字段传入无效、由后端按正向配置自动生成。其他入参均作用于正向链路。</p>
   */
  ReverseOptions?: Options
  /**
   * <p>自动重试的时间段、可设置5至720分钟、0表示不重试</p>
   */
  AutoRetryTimeRangeMinutes?: number
  /**
   * <p>同步拓扑，须与任务创建时的拓扑一致，否则报错。不传视为oneWay。</p><p>枚举值：</p><ul><li>oneWay： 单向同步，默认值</li><li>twoWay： 双向同步</li></ul>
   */
  SyncTopology?: string
}

/**
 * pg对象owner不一致信息
 */
export interface OwnerDifference {
  /**
   * owner不一致的pg对象所在库
   */
  Db?: string
  /**
   * owner不一致的pg对象所在schema
   */
  Schema?: string
  /**
   * owner不一致的pg对象名
   */
  ObjectName?: string
  /**
   * owner不一致的pg对象类型
   */
  ObjectType?: string
  /**
   * 源库对象owner
   */
  SrcOwner?: string
  /**
   * 目标库对象owner
   */
  DstOwner?: string
}

/**
 * 订阅校验任务的各步骤信息。
 */
export interface SubscribeCheckStepInfo {
  /**
   * 步骤名称
   */
  StepName?: string
  /**
   * 步骤Id
   */
  StepId?: string
  /**
   * 步骤编号，从 1 开始
   */
  StepNo?: number
  /**
   * 当前步骤状态，可能值为 notStarted-未开始，running-运行中，finished-已完成，failed-失败，unknown-未知
   */
  Status?: string
  /**
   * 当前步骤进度
   */
  Percent?: number
  /**
   * 错误提示
   */
  Errors?: Array<SubscribeCheckStepTip>
  /**
   * 告警提示
   */
  Warnings?: Array<SubscribeCheckStepTip>
}

/**
 * 查询迁移实例列表的实例对象
 */
export interface MigrateDBItem {
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>实例名称</p>
   */
  InstanceName?: string
  /**
   * <p>实例Vip</p>
   */
  Vip?: string
  /**
   * <p>实例Vport</p>
   */
  Vport?: number
  /**
   * <p>是否可以作为迁移对象，1-可以，0-不可以</p>
   */
  Usable?: number
  /**
   * <p>不可以作为迁移对象的原因</p>
   */
  Hint?: string
  /**
   * <p>硬盘类型，仅Postgresql适用</p><p>枚举值：</p><ul><li>PHYSICAL_LOCAL_SSD： 本地SSD</li><li>CLOUD_PREMIUM： 高性能云硬盘</li><li>CLOUD_SSD： SSD云硬盘</li><li>CLOUD_HSSD： 增强型SSD云硬盘</li></ul>
   */
  StorageType?: string
}

/**
 * DescribeMigrateDBInstances请求参数结构体
 */
export interface DescribeMigrateDBInstancesRequest {
  /**
   * <p>数据库类型，如mysql,percona,mariadb,tdsqlmysql,mariadb,postgresql,cynosdbmysql,redis,tendis,keewidb,tdstore,mongodb,clickhouse,sqlserver等。</p>
   */
  DatabaseType: string
  /**
   * <p>实例作为迁移的源还是目标,src(表示源)，dst(表示目标)</p>
   */
  MigrateRole?: string
  /**
   * <p>云数据库实例ID，可通过对应业务实例列表获取实例信息。</p>
   */
  InstanceId?: string
  /**
   * <p>云数据库名称，可通过对应业务实例列表获取实例信息。</p>
   */
  InstanceName?: string
  /**
   * <p>返回数量限制</p>
   */
  Limit?: number
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>资源所属账号 为空值或self(表示本账号内资源)、other(表示其他账户资源)</p>
   */
  AccountMode?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpSecretId?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpSecretKey?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号迁移文档(https://cloud.tencent.com/document/product/571/54117)第4节中关于角色的定义。</p>
   */
  TmpToken?: string
}

/**
 * 校验任务运行详情
 */
export interface CheckStepInfo {
  /**
   * 任务开始时间
   */
  StartAt?: string
  /**
   * 任务结束时间
   */
  EndAt?: string
  /**
   * 任务步骤信息
   */
  Progress?: ProcessProgress
}

/**
 * 错误信息及告警信息对象
 */
export interface ProcessStepTip {
  /**
   * <p>提示信息</p>
   */
  Message?: string
  /**
   * <p>解决方案</p>
   */
  Solution?: string
  /**
   * <p>文档提示</p>
   */
  HelpDoc?: string
  /**
   * <p>检查项 ID</p>
   */
  CheckItemId?: number
  /**
   * <p>检查项名称</p>
   */
  CheckItemName?: string
  /**
   * <p>conductor 检查类型</p>
   */
  CheckItemType?: string
  /**
   * <p>检查项状态</p>
   */
  Status?: string
  /**
   * <p>是否允许跳过</p>
   */
  Skippable?: boolean
}

/**
 * ModifyCompareTask请求参数结构体
 */
export interface ModifyCompareTaskRequest {
  /**
   * 任务 Id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  CompareTaskId: string
  /**
   * 任务名称
   */
  TaskName?: string
  /**
   * 数据对比对象模式，sameAsMigrate(全部迁移对象， 默认为此项配置)、custom(自定义)，注意自定义对比对象必须是迁移对象的子集
   */
  ObjectMode?: string
  /**
   * 对比对象，若CompareObjectMode取值为custom，则此项必填
   */
  Objects?: CompareObject
  /**
   * 一致性校验选项
   */
  Options?: CompareOptions
}

/**
 * StopMigrateJob请求参数结构体
 */
export interface StopMigrateJobRequest {
  /**
   * <p>数据迁移任务ID，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  JobId: string
  /**
   * <p>任务结束时是否强制迁移高级对象，仅PG适用</p><p>枚举值：</p><ul><li>yes： 是</li><li>no： 否</li></ul>
   */
  MigrateAdvancedObject?: string
}

/**
 * 账号详情
 */
export interface AccountOption {
  /**
   * <p>源端账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcAccount?: string
  /**
   * <p>源端账号对应的权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcGrants?: string
  /**
   * <p>目标端账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DstAccount?: string
  /**
   * <p>目标端账号对应的权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DstGrants?: string
}

/**
 * RecoverSyncJob请求参数结构体
 */
export interface RecoverSyncJobRequest {
  /**
   * 同步实例id（即标识一个同步作业），形如sync-werwfs23，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。

   */
  JobId: string
}

/**
 * 订阅校验任务的提示信息
 */
export interface SubscribeCheckStepTip {
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code?: string
  /**
   * <p>错误或告警的详细信息</p>
   */
  Message?: string
  /**
   * <p>解决方式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Solution?: string
  /**
   * <p>帮助文档</p>
   */
  HelpDoc?: string
}

/**
 * 需要同步的库表对象
 */
export interface Database {
  /**
   * <p>需要迁移或同步的库名，当ObjectMode为Partial时，此项必填</p>
   */
  DbName?: string
  /**
   * <p>迁移或同步后的库名，默认与源库相同</p>
   */
  NewDbName?: string
  /**
   * <p>DB选择模式: All(为当前对象下的所有对象)，Partial(部分对象)，当Mode为Partial时，此项必填。注意，高级对象的同步不依赖此值，如果整库同步此处应该为All。</p>
   */
  DbMode?: string
  /**
   * <p>迁移或同步的 schema</p>
   */
  SchemaName?: string
  /**
   * <p>迁移或同步后的 schema name</p>
   */
  NewSchemaName?: string
  /**
   * <p>schema选择模式，pg和sqlserver需要使用</p><p>枚举值：</p><ul><li>All： 当前对象下的所有对象</li><li>Partial： 部分对象</li></ul>
   */
  SchemaMode?: string
  /**
   * <p>表选择模式: All(为当前对象下的所有对象)，Partial(部分对象)，当DBMode为Partial时此项必填，如果整库同步此处应该为All。</p>
   */
  TableMode?: string
  /**
   * <p>表图对象集合，当 TableMode 为 Partial 时，此项需要填写</p>
   */
  Tables?: Array<Table>
  /**
   * <p>视图选择模式: All 为当前对象下的所有视图对象,Partial 为部分视图对象，如果整库同步此处应该为All。</p>
   */
  ViewMode?: string
  /**
   * <p>视图对象集合，当 ViewMode 为 Partial 时， 此项需要填写</p>
   */
  Views?: Array<View>
  /**
   * <p>选择要同步的模式，Partial为部分，All为整选，如果整库同步此处应该为All。</p>
   */
  FunctionMode?: string
  /**
   * <p>FunctionMode取值为Partial时需要填写</p>
   */
  Functions?: Array<string>
  /**
   * <p>选择要同步的模式，Partial为部分，All为整选，如果整库同步此处应该为All。</p>
   */
  ProcedureMode?: string
  /**
   * <p>ProcedureMode取值为Partial时需要填写</p>
   */
  Procedures?: Array<string>
  /**
   * <p>触发器迁移模式，All(为当前对象下的所有对象)，Partial(部分对象)，如果整库同步此处应该为All。数据同步暂不支持此高级对象。</p>
   */
  TriggerMode?: string
  /**
   * <p>当TriggerMode为partial，指定要迁移的触发器名称</p>
   */
  Triggers?: Array<string>
  /**
   * <p>事件迁移模式，All(为当前对象下的所有对象)，Partial(部分对象)，如果整库同步此处应该为All。数据同步暂不支持此高级对象。</p>
   */
  EventMode?: string
  /**
   * <p>当EventMode为partial，指定要迁移的事件名称</p>
   */
  Events?: Array<string>
}

/**
 * 数据同步中的列信息
 */
export interface Column {
  /**
   * 列名
   */
  ColumnName?: string
  /**
   * 新列名
   */
  NewColumnName?: string
}

/**
 * 迁移任务列表
 */
export interface JobItem {
  /**
   * <p>数据迁移任务ID</p>
   */
  JobId?: string
  /**
   * <p>数据迁移任务名称</p>
   */
  JobName?: string
  /**
   * <p>任务创建(提交)时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  CreateTime?: string
  /**
   * <p>任务更新时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  UpdateTime?: string
  /**
   * <p>任务开始执行时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartTime?: string
  /**
   * <p>任务执行结束时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  EndTime?: string
  /**
   * <p>迁移任务错误信息</p>
   */
  BriefMsg?: string
  /**
   * <p>任务状态，取值为：creating(创建中)、created(创建完成)、checking(校验中)、checkPass(校验通过)、checkNotPass(校验不通过)、readyRun(准备运行)、running(任务运行)、readyComplete(准备完成)、success(任务成功)、failed(任务失败)、stopping(终止中)、completing(完成中)、pausing(暂停中)、manualPaused(已暂停)、resumableErr(可重试错误)、resuming(重试中)、unknown(未知状态)、error(任务错误)、canceled(已取消)</p>
   */
  Status?: string
  /**
   * <p>任务运行模式，值包括：immediate(立即运行)，timed(定时运行)</p>
   */
  RunMode?: string
  /**
   * <p>期待启动时间，当 <code>RunMode</code> 取值为 <code>timed</code> 时此值必填。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  ExpectRunTime?: string
  /**
   * <p>任务操作信息</p>
   */
  Action?: MigrateAction
  /**
   * <p>迁移执行过程信息</p>
   */
  StepInfo?: MigrateDetailInfo
  /**
   * <p>源实例信息</p>
   */
  SrcInfo?: DBEndpointInfo
  /**
   * <p>目标端信息</p>
   */
  DstInfo?: DBEndpointInfo
  /**
   * <p>数据一致性校验结果</p>
   */
  CompareTask?: CompareTaskInfo
  /**
   * <p>计费状态信息</p>
   */
  TradeInfo?: TradeInfo
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>自动重试时间段信息</p>
   */
  AutoRetryTimeRangeMinutes?: number
  /**
   * <p>全量导出可重入标识：enum::&quot;yes&quot;/&quot;no&quot;。yes表示当前任务可重入、no表示当前任务处于全量导出且不可重入阶段；如果在该值为no时重启任务导出流程不支持断点续传</p>
   */
  DumperResumeCtrl?: string
  /**
   * <p>源端实例的实际分片数，仅源端为TDSQL MySQL版且分片数大于1时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcShardCount?: number
  /**
   * <p>当前生效的计费分片数，返回条件同SrcShardCount</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BilledShardCount?: number
  /**
   * <p>购买模式，仅待支付任务有意义。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PurchaseMode?: string
  /**
   * <p>待支付任务的自动释放时间，仅待支付任务返回。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingPaymentExpireTime?: string
  /**
   * <p>是否存在有效期内的未支付订单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasUnpaidOrder?: boolean
}

/**
 * DestroyIsolatedSubscribe返回参数结构体
 */
export interface DestroyIsolatedSubscribeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据数据订阅的对象，用于修改订阅对象接口。与SubscribeObject结构类似，只是类型和参数名不同。
 */
export interface ModifiedSubscribeObject {
  /**
   * 订阅对象的类型，枚举值为：0-库，1-表(该值对于mongo任务来说，是集合) 。
注意：mongo只支持全实例、单库或者单集合订阅，因此该字段不要与SubscribeObjectType冲突。如：SubscribeObjectType=4，表示mongo单库订阅，那么该字段应该传0。
   */
  ObjectsType: number
  /**
   * 订阅数据库的名称
   */
  DatabaseName: string
  /**
   * 订阅数据库中表(或集合)的名称。如果 ObjectsType 为 1，那么此字段为必填，且不为空；
   */
  TableNames?: Array<string>
}

/**
 * 账号信息
 */
export interface SourceAccountItem {
  /**
   * <p>账号</p>
   */
  Account?: string
  /**
   * <p>权限</p>
   */
  Grants?: string
}

/**
 * DescribeSyncCompareDiffItems请求参数结构体
 */
export interface DescribeSyncCompareDiffItemsRequest {
  /**
   * <p>迁移任务 Id</p>
   */
  JobId: string
  /**
   * <p>校验任务 Id</p>
   */
  CompareTaskId: string
  /**
   * <p>数据库名</p>
   */
  DBName?: string
  /**
   * <p>schema名</p>
   */
  SchemaName?: string
  /**
   * <p>数据表名</p>
   */
  TableName?: string
  /**
   * <p>数据分块号</p>
   */
  ChunkId?: number
  /**
   * <p>分页条件，查询结果返回条数</p>
   */
  Limit?: number
  /**
   * <p>分页条件，查询的起始位置</p>
   */
  Offset?: number
}

/**
 * DescribeCompareTasks返回参数结构体
 */
export interface DescribeCompareTasksResponse {
  /**
   * <p>数量</p>
   */
  TotalCount?: number
  /**
   * <p>一致性校验列表</p>
   */
  Items?: Array<CompareTaskItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeSubscribe返回参数结构体
 */
export interface ResumeSubscribeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSyncJobs请求参数结构体
 */
export interface DescribeSyncJobsRequest {
  /**
   * <p>同步任务id，如sync-werwfs23，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  JobId?: string
  /**
   * <p>同步任务id列表，如[&quot;sync-n3gh7md9&quot;]</p>
   */
  JobIds?: Array<string>
  /**
   * <p>同步任务名</p>
   */
  JobName?: string
  /**
   * <p>排序字段，目前仅支持CreateTime字段排序</p>
   */
  Order?: string
  /**
   * <p>排序方式，升序为ASC，降序为DESC，默认为CreateTime降序</p>
   */
  OrderSeq?: string
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回同步任务实例数量，默认20，有效区间[1,100]</p>
   */
  Limit?: number
  /**
   * <p>状态集合，如Initialized(初始化),CheckPass(校验通过),Running(运行中),ResumableErr(恢复中),Stopped(已结束)</p>
   */
  Status?: Array<string>
  /**
   * <p>运行模式，如Immediate:立即运行，Timed:定时运行</p>
   */
  RunMode?: string
  /**
   * <p>任务类型，如mysql2mysql：msyql同步到mysql;可取值有mysql2mysql、mysql2kafka、tdsqlmysql2kafka、tdsqlmysql2tdsqlmysql、tdsqlmysql2mysql、mysql2tdsqlmysql、mysql2mariadb、mariadb2mariadb、mariadb2kafka、cynosdbmysql2kafka、cynosdbmysql2cynosdbmysql、cynosdbmysql2mysql、mysql2cynosdbmysql、mariadb2tdsqlmysql、tdsqlmysql2cynosdbmysql、cynosdbmysql2tdsqlmysql、tdstore2mysql、tdstore2percona、tdstore2mariadb、tdstore2cynosdbmysql、cynosdbmysql2mariadb、mariadb2cynosdbmysql、tdsqlmysql2mariadb、mariadb2mysql、percona2mariadb、postgresql2postgresql、tdstore2tdsqlmysql、mongodb2mongodb</p>
   */
  JobType?: string
  /**
   * <p>付费类型，PrePay：预付费，PostPay：后付费</p>
   */
  PayMode?: string
  /**
   * <p>tag</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>源端数据库连接信息，可以输入实例ID或者IP等</p>
   */
  SrcInfoPattern?: string
  /**
   * <p>目标端数据库连接信息，可以输入实例ID或者IP等</p>
   */
  DstInfoPattern?: string
}

/**
 * 同步任务的步骤信息
 */
export interface SyncDetailInfo {
  /**
   * <p>总步骤数</p>
   */
  StepAll?: number
  /**
   * <p>当前步骤</p>
   */
  StepNow?: number
  /**
   * <p>总体进度</p>
   */
  Progress?: number
  /**
   * <p>当前步骤进度，范围为[0-100]，若为-1表示当前步骤不支持查看进度</p>
   */
  CurrentStepProgress?: number
  /**
   * <p>同步两端数据量差距</p>
   */
  MasterSlaveDistance?: number
  /**
   * <p>同步两端时间差距</p>
   */
  SecondsBehindMaster?: number
  /**
   * <p>总体描述信息</p>
   */
  Message?: string
  /**
   * <p>详细步骤信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepInfos?: Array<StepInfo>
  /**
   * <p>不能发起内置校验的原因</p>
   */
  CauseOfCompareDisable?: string
  /**
   * <p>任务的错误和解决方案信息</p>
   */
  ErrInfo?: ErrInfo
  /**
   * <p>不能发起调反操作的原因，仅双向同步任务的组记录在不可调反时返回</p>
   */
  CauseOfSwapDisable?: string
}

/**
 * DescribeConsumerGroups返回参数结构体
 */
export interface DescribeConsumerGroupsResponse {
  /**
   * <p>指定实例下的消费者组总数</p>
   */
  TotalCount?: number
  /**
   * <p>消费者组列表</p>
   */
  Items?: Array<GroupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMigrateRateLimit请求参数结构体
 */
export interface ModifyMigrateRateLimitRequest {
  /**
   * <p>迁移任务 Id，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  JobId: string
  /**
   * <p>迁移任务全量导出线程数、有效值为 1-16</p>
   */
  DumpThread?: number
  /**
   * <p>迁移全量导出的 Rps 限制、需要大于 0</p>
   */
  DumpRps?: number
  /**
   * <p>全量导出Bps，单位MB/s，MongoDB专用，上限80</p>
   */
  DumpBps?: number
  /**
   * <p>迁移任务全量导入线程数、有效值为 1-16</p>
   */
  LoadThread?: number
  /**
   * <p>迁移任务增量导入线程数、有效值为 1-128</p>
   */
  SinkerThread?: number
  /**
   * <p>全量导入Rps限制</p>
   */
  LoadRps?: number
  /**
   * <p>导入BPS，单位MB/s。目前仅对redis生效，表示目标库单分片流量限制大小</p>
   */
  LoadBps?: number
  /**
   * <p>目标库分片数，目前仅对redis生效</p>
   */
  DstShardCount?: number
  /**
   * <p>增量导入Rps，MongoDB专用，上限30000</p>
   */
  SinkerRps?: number
  /**
   * <p>增量导入Bps，单位MB/s，MongoDB专用，上限120</p>
   */
  SinkerBps?: number
}

/**
 * 用于一致性校验的表配置
 */
export interface CompareTableItem {
  /**
   * 表名称
   */
  TableName?: string
  /**
   * column 模式，all 为全部，partial 表示部分(该参数仅对数据同步任务有效)
   */
  ColumnMode?: string
  /**
   * 当 ColumnMode 为 partial 时必填(该参数仅对数据同步任务有效)
   */
  Columns?: Array<CompareColumnItem>
  /**
   * 过滤条件
   */
  FilterCondition?: string
  /**
   * 时区选择。如 "+08:00", "-08:00", "+00:00"（空值等价于"+00:00"）
   */
  FilterTimeZone?: string
}

/**
 * 跳过报错DDL的策略
 */
export interface SkipDdlOnError {
  /**
   * <p>按表名跳过，支持精确 &quot;db.tbl&quot;、库通配 &quot;db.*&quot;、表通配 &quot;<em>.tbl&quot;、全通配 &quot;</em>&quot;</p>
   */
  Tables?: Array<string>
  /**
   * <p>按 MySQL 错误码（1~65535）跳过</p><p>取值范围：[1, 65535]</p>
   */
  ErrorCodes?: Array<number | bigint>
}

/**
 * DescribeSyncCompareReport返回参数结构体
 */
export interface DescribeSyncCompareReportResponse {
  /**
   * <p>一致性校验摘要信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Abstract?: CompareAbstractInfo
  /**
   * <p>一致性校验详细信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Detail?: CompareDetailInfo
  /**
   * <p>增量校验阶段的摘要</p>
   */
  IncAbstract?: IncCompareAbstractInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrateGtidCompareReport返回参数结构体
 */
export interface DescribeMigrateGtidCompareReportResponse {
  /**
   * 校验结论
   */
  Conclusion?: string
  /**
   * 校验状态
   */
  Status?: string
  /**
   * 校验类型
   */
  Type?: string
  /**
   * 不一致详情
   */
  Detail?: Array<DifferenceDetails>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ConfigureSyncJob返回参数结构体
 */
export interface ConfigureSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于一致性校验的视图配置
 */
export interface CompareViewItem {
  /**
   * 视图名
   */
  ViewName?: string
}

/**
 * 单个步骤的详细信息
 */
export interface StepInfo {
  /**
   * <p>步骤编号</p>
   */
  StepNo?: number
  /**
   * <p>步骤名</p>
   */
  StepName?: string
  /**
   * <p>步骤标号</p>
   */
  StepId?: string
  /**
   * <p>当前步骤状态,可能返回有 notStarted(未开始)、running(校验中)、failed(校验任务失败)、finished(完成)、skipped(跳过)、paused(暂停)</p>
   */
  Status?: string
  /**
   * <p>步骤开始时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartTime?: string
  /**
   * <p>完成时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  FinishTime?: string
  /**
   * <p>错误信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Errors?: Array<StepTip>
  /**
   * <p>警告信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Warnings?: Array<StepTip>
  /**
   * <p>当前步骤进度，范围为[0-100]，若为-1表示当前步骤不支持查看进度</p>
   */
  Progress?: number
}

/**
 * ModifyConsumerGroupDescription返回参数结构体
 */
export interface ModifyConsumerGroupDescriptionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据库不一致的详情，mongodb业务用到
 */
export interface DifferenceAdvancedObjectsDetail {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 不一致详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<AdvancedObjectsItem>
}

/**
 * 订阅的数据库表信息，用于配置和查询订阅任务接口。
 */
export interface SubscribeObject {
  /**
   * 订阅数据的类型，枚举值：database-数据库，table-数据库的表(如果 DatabaseType 为 mongodb，则表示集合)
   */
  ObjectType: string
  /**
   * 订阅的数据库名称
   */
  Database: string
  /**
   * 订阅数据库中表的名称。如果 DatabaseType 为 mongodb，填集合名。mongodb只支持订阅单库或者单集合。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: Array<string>
}

/**
 * ResumeMigrateJob请求参数结构体
 */
export interface ResumeMigrateJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 恢复任务的模式，目前的取值有：clearData 清空目标实例数据，overwrite 以覆盖写的方式执行任务，normal 跟正常流程一样，不做额外动作；注意，clearData、overwrite仅对redis生效，normal仅针对非redis链路生效
   */
  ResumeOption?: string
}

/**
 * PauseSyncJob返回参数结构体
 */
export interface PauseSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMigrateAccountList请求参数结构体
 */
export interface DescribeMigrateAccountListRequest {
  /**
   * <p>任务ID</p>
   */
  JobId: string
  /**
   * <p>账号</p>
   */
  Account?: string
  /**
   * <p>分页</p>
   */
  Limit?: number
  /**
   * <p>页大小</p>
   */
  Offset?: number
}

/**
 * DescribeSubscribeCheckJob请求参数结构体
 */
export interface DescribeSubscribeCheckJobRequest {
  /**
   * 数据订阅实例的 ID，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。
   */
  SubscribeId: string
}

/**
 * 数据同步view的描述
 */
export interface View {
  /**
   * view名
   */
  ViewName?: string
  /**
   * 预留字段、目前暂时不支持view的重命名
   */
  NewViewName?: string
}

/**
 * kafka消费者组的分区详情
 */
export interface MonitorInfo {
  /**
   * 当前分区的编号，从0开始
   */
  PartitionNo?: number
  /**
   * 当前分区的偏移量
   */
  ConsumerGroupOffset?: number
  /**
   * 当前分区未消费的数据量
   */
  ConsumerGroupLag?: number
  /**
   * 当前分区的消费延迟(单位为秒)
   */
  Latency?: number
}

/**
 * DescribeOffsetByTime请求参数结构体
 */
export interface DescribeOffsetByTimeRequest {
  /**
   * <p>数据订阅实例的 ID，可通过<a href="https://cloud.tencent.com/document/product/571/102943">DescribeSubscribeJobs</a>接口获取。</p>
   */
  SubscribeId: string
  /**
   * <p>时间。当 <code>DateTimeISOFormat=true</code> 时按 RFC 3339 传入（如 <code>2026-04-23T20:21:35+08:00</code>），否则按 <code>Y-m-d h:m:s</code>（北京时间）传入。如果输入时间比当前时间晚的多，相当于查询最新 offset；如果输入时间比当前时间早的多，相当于查询最老 offset；如果输入空，默认 0 时间，等价于查询最老 offset。</p><p>参数格式：2026-04-23T20:21:35+08:00</p>
   */
  Time: string
}

/**
 * ResetSyncJob请求参数结构体
 */
export interface ResetSyncJobRequest {
  /**
   * 需要重置的同步任务ID。
   */
  JobId: string
}

/**
 * StartCompare返回参数结构体
 */
export interface StartCompareResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据同步中的选项
 */
export interface DynamicOptions {
  /**
   * 所要同步的DML和DDL的选项，Insert(插入操作)、Update(更新操作)、Delete(删除操作)、DDL(结构同步)，PartialDDL(自定义,和DdlOptions一起起作用 )；必填、dts会用该值覆盖原有的值
   */
  OpTypes: Array<string>
  /**
   * DDL同步选项，具体描述要同步哪些DDL; 当OpTypes取值PartialDDL时、字段不能为空；必填、dts会用该值覆盖原有的值
   */
  DdlOptions: Array<DdlOption>
  /**
   * 冲突处理选项，ReportError(报错)、Ignore(忽略)、Cover(覆盖)、ConditionCover(条件覆盖); 目前目标端为kafka的链路不支持修改该配置
   */
  ConflictHandleType?: string
  /**
   * 冲突处理的详细选项，如条件覆盖中的条件行和条件操作；不能部分更新该选项的内部字段；有更新时、需要全量更新该字段
   */
  ConflictHandleOption?: ConflictHandleOption
  /**
   * 同步到kafka链路的kafka配置
   */
  KafkaOption?: KafkaOption
  /**
   * 同步到kafka链路是否过滤掉begin和commit消息。目前仅mysql2kafka链路支持
   */
  FilterBeginCommit?: boolean
  /**
   * 同步到kafka链路是否过滤掉checkpoint消息。目前仅mysql2kafka链路支持
   */
  FilterCheckpoint?: boolean
  /**
   * 同名表的处理，ReportErrorAfterCheck(前置校验并报错，默认)、ExecuteAfterIgnore(忽略并继续执行)
   */
  DealOfExistSameTable?: string
  /**
   * 仅增量任务重新设置指定位点
   */
  StartPosition?: string
}

/**
 * CreateCompareTask返回参数结构体
 */
export interface CreateCompareTaskResponse {
  /**
   * 数据对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 迁移和同步任务限速的详细信息
 */
export interface RateLimitOption {
  /**
   * <p>当前生效的全量导出线程数，配置任务时可调整该字段值，注意：如果不设置或设置为0则表示保持当前值，最大值为16</p>
   */
  CurrentDumpThread: number
  /**
   * <p>默认的全量导出线程数，该字段仅在出参有意义</p>
   */
  DefaultDumpThread: number
  /**
   * <p>当前生效的全量导出Rps，配置任务时可调整该字段值，注意：如果不设置或设置为0则表示保持当前值，最大值为50000000</p>
   */
  CurrentDumpRps: number
  /**
   * <p>默认的全量导出Rps，该字段仅在出参有意义</p>
   */
  DefaultDumpRps: number
  /**
   * <p>当前生效的全量导入线程数，配置任务时可调整该字段值，注意：如果不设置或设置为0则表示保持当前值，最大值为16</p>
   */
  CurrentLoadThread: number
  /**
   * <p>默认的全量导入线程数，该字段仅在出参有意义</p>
   */
  DefaultLoadThread: number
  /**
   * <p>当前生效的全量导入Rps，配置任务时可调整该字段值，注意：如果不设置或设置为0则表示保持当前值，最大值为50000000</p>
   */
  CurrentLoadRps: number
  /**
   * <p>默认的全量导入Rps，该字段仅在出参有意义</p>
   */
  DefaultLoadRps: number
  /**
   * <p>当前生效的增量导入线程数，配置任务时可调整该字段值，注意：如果不设置或设置为0则表示保持当前值，最大值为128</p>
   */
  CurrentSinkerThread: number
  /**
   * <p>默认的增量导入线程数，该字段仅在出参有意义</p>
   */
  DefaultSinkerThread: number
  /**
   * <p>enum:&quot;no&quot;/&quot;yes&quot;、no表示用户未设置过限速、yes表示设置过限速，该字段仅在出参有意义</p>
   */
  HasUserSetRateLimit: string
  /**
   * <p>默认的全量导出BPS，目前仅支持mongodb链路，单位MB/s</p>
   */
  DefaultDumpBps?: number
  /**
   * <p>增量导入RPS，目前仅支持mongodb链路，注意：如果不设置或设置为0则表示保持当前值</p>
   */
  CurrentSinkerRps?: number
  /**
   * <p>默认的增量导入RPS，目前仅支持mongodb链路</p>
   */
  DefaultSinkerRps?: number
  /**
   * <p>当前导入BPS，暂时只有redis在用，单位MB/s，注意：如果不设置或设置为0则表示保持当前值</p>
   */
  CurrentLoadBps?: number
  /**
   * <p>目标库分片数，暂时只有redis在用，注意：如果不设置或设置为0则表示保持当前值</p>
   */
  CurrentDstShardCount?: number
  /**
   * <p>全量导出BPS，目前仅支持mongodb链路，单位MB/s，注意：如果不设置或设置为0则表示保持当前值</p>
   */
  CurrentDumpBps?: number
  /**
   * <p>增量导入BPS，目前仅支持mongodb链路，单位MB/s，注意：如果不设置或设置为0则表示保持当前值</p>
   */
  CurrentSinkerBps?: number
  /**
   * <p>默认的增量导入BPS，目前仅支持mongodb链路，单位MB/s</p>
   */
  DefaultSinkerBps?: number
}

/**
 * SkipCheckItem请求参数结构体
 */
export interface SkipCheckItemRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 需要跳过校验项的步骤id，需要通过[DescribeMigrationCheckJob](https://cloud.tencent.com/document/product/571/82086)接口返回StepInfo[i].StepId字段获取，例如：["OptimizeCheck"]
   */
  StepIds: Array<string>
  /**
   * 当出现外键依赖检查导致校验不通过时、可以通过该字段选择是否迁移外键依赖，当StepIds包含ConstraintCheck且该字段值为shield时表示不迁移外键依赖、当StepIds包含ConstraintCheck且值为migrate时表示迁移外键依赖
   */
  ForeignKeyFlag?: string
}

/**
 * 一致性校验摘要信息
 */
export interface CompareAbstractInfo {
  /**
   * <p>校验配置参数</p>
   */
  Options?: CompareOptions
  /**
   * <p>一致性校验对比对象</p>
   */
  Objects?: CompareObject
  /**
   * <p>对比结论: same,different</p>
   */
  Conclusion?: string
  /**
   * <p>任务状态: success,failed</p>
   */
  Status?: string
  /**
   * <p>总的表数量</p>
   */
  TotalTables?: number
  /**
   * <p>已校验的表数量</p>
   */
  CheckedTables?: number
  /**
   * <p>不一致的表数量</p>
   */
  DifferentTables?: number
  /**
   * <p>跳过校验的表数量</p>
   */
  SkippedTables?: number
  /**
   * <p>预估表总数</p>
   */
  NearlyTableCount?: number
  /**
   * <p>不一致的数据行数量</p>
   */
  DifferentRows?: number
  /**
   * <p>源库行数，当对比类型为<strong>行数对比</strong>时此项有意义</p>
   */
  SrcSampleRows?: number
  /**
   * <p>目标库行数，当对比类型为<strong>行数对比</strong>时此项有意义</p>
   */
  DstSampleRows?: number
  /**
   * <p>开始时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartedAt?: string
  /**
   * <p>结束时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  FinishedAt?: string
}

/**
 * 视图级 DDL/DML 过滤信息
 */
export interface ViewFilter {
  /**
   * 规则生效的视图名
   */
  ViewName: string
  /**
   * 视图级 DDL/DML 过滤规则
   */
  OpFilter?: OpFilter
}

/**
 * 检查步骤
 */
export interface CheckStep {
  /**
   * 步骤编号
   */
  StepNo?: number
  /**
   * 步骤Id， 如：ConnectDBCheck、VersionCheck、SrcPrivilegeCheck等，具体校验项和源目标实例相关
   */
  StepId?: string
  /**
   * 步骤名称
   */
  StepName?: string
  /**
   * <p>检查步骤结果</p><p>枚举值：</p><ul><li>pass： 校验通过</li><li>failed： 校验失败</li><li>warning： 校验有告警，但仍通过</li><li>notStarted： 校验还未开始进行</li><li>blocked： 检验阻塞</li><li>error： 执行出错</li><li>skipped： 已跳过</li><li>running： 执行中</li></ul>
   */
  StepStatus?: string
  /**
   * 此检查步骤的错误消息
   */
  StepMessage?: string
  /**
   * 每个检查步骤里的具体检查项
   */
  DetailCheckItems?: Array<DetailCheckItem>
  /**
   * 是否已跳过
   */
  HasSkipped?: boolean
}

/**
 * 一致性校验对象信息
 */
export interface CompareTaskItem {
  /**
   * <p>任务id</p>
   */
  JobId?: string
  /**
   * <p>对比任务 Id</p>
   */
  CompareTaskId?: string
  /**
   * <p>对比任务名称</p>
   */
  TaskName?: string
  /**
   * <p>对比任务状态, 可能的值：created - 创建完成；readyRun - 等待运行；running - 运行中；success - 成功；stopping - 结束中；failed - 失败；canceled - 已终止</p>
   */
  Status?: string
  /**
   * <p>对比任务配置</p>
   */
  Config?: CompareObject
  /**
   * <p>对比任务校验详情</p>
   */
  CheckProcess?: ProcessProgress
  /**
   * <p>对比任务运行详情</p>
   */
  CompareProcess?: ProcessProgress
  /**
   * <p>对比结果, 可能的值：same - 一致；different - 不一致；skipAll - 跳过</p>
   */
  Conclusion?: string
  /**
   * <p>任务创建时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  CreatedAt?: string
  /**
   * <p>任务启动时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartedAt?: string
  /**
   * <p>对比结束时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  FinishedAt?: string
  /**
   * <p>对比类型，dataCheck(完整数据对比)、sampleDataCheck(抽样数据对比)、rowsCount(行数对比)</p>
   */
  Method?: string
  /**
   * <p>对比配置信息</p>
   */
  Options?: CompareOptions
  /**
   * <p>一致性校验提示信息</p>
   */
  Message?: string
}

/**
 * ModifyMigrateJobSpec返回参数结构体
 */
export interface ModifyMigrateJobSpecResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCompareDiffItems请求参数结构体
 */
export interface DescribeCompareDiffItemsRequest {
  /**
   * <p>迁移任务 Id</p>
   */
  JobId: string
  /**
   * <p>校验任务 Id</p>
   */
  CompareTaskId: string
  /**
   * <p>数据库名</p>
   */
  DBName?: string
  /**
   * <p>schema名</p>
   */
  SchemaName?: string
  /**
   * <p>数据表名</p>
   */
  TableName?: string
  /**
   * <p>数据分块号</p>
   */
  ChunkId?: number
  /**
   * <p>分页条件，查询结果返回条数</p>
   */
  Limit?: number
  /**
   * <p>分页条件，查询的起始位置</p>
   */
  Offset?: number
}

/**
 * CreateSyncJob返回参数结构体
 */
export interface CreateSyncJobResponse {
  /**
   * <p>同步任务ids</p>
   */
  JobIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据迁移限速配置对象
 */
export interface RateLimit {
  /**
   * <p>全量导出线程数，如果不设置或设置为0则表示保持当前值，最大值为16</p>
   */
  DumpThread?: number
  /**
   * <p>全量导出Rps，如果不设置或设置为0则表示保持当前值，最大值为50000000。支持mysql系相关链路、mongodb链路。</p>
   */
  DumpRps?: number
  /**
   * <p>全量导入线程数，如果不设置或设置为0则表示保持当前值，最大值为16</p>
   */
  LoadThread?: number
  /**
   * <p>全量导入Rps，如果不设置或设置为0则表示保持当前值，最大值为50000000</p>
   */
  LoadRps?: number
  /**
   * <p>增量导入线程数，如果不设置或设置为0则表示保持当前值，最大值为128</p>
   */
  SinkerThread?: number
  /**
   * <p>全量导入Bps（暂时只有redis产品生效），单位MB/s</p>
   */
  LoadBps?: number
  /**
   * <p>目标库分片数，目前暂时只有redis用</p>
   */
  DstShardCount?: number
  /**
   * <p>全量导出Bps（pg链路及MongoDB链路使用。MongoDB上限80），单位MB/s</p>
   */
  DumpBps?: number
  /**
   * <p>增量导入RPS限制，MongoDB专用。上限30000</p>
   */
  SinkerRps?: number
  /**
   * <p>增量导入BPS限制，单位MB/s，MongoDB专用。上限120</p>
   */
  SinkerBps?: number
}

/**
 * DDL/DML 过滤规则
 */
export interface OpFilter {
  /**
   * DML 白名单
   */
  OpTypes?: Array<string>
  /**
   * DDL 白名单
   */
  DdlOptions?: Array<DdlOption>
}

/**
 * ModifySyncCompareTaskName请求参数结构体
 */
export interface ModifySyncCompareTaskNameRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId: string
  /**
   * 一致性校验任务名称
   */
  TaskName: string
}

/**
 * CreateCompareTask请求参数结构体
 */
export interface CreateCompareTaskRequest {
  /**
   * 任务 Id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 数据对比任务名称，若为空则默认给CompareTaskId相同值
   */
  TaskName?: string
  /**
   * 数据对比对象模式，sameAsMigrate(全部迁移对象， 默认为此项配置)，custom(自定义模式)
   */
  ObjectMode?: string
  /**
   * 数据对比对象，当ObjectMode为custom时，此项需要填写。
   */
  Objects?: CompareObject
  /**
   * 一致性校验选项
   */
  Options?: CompareOptions
}

/**
 * 错误信息及其解决方案
 */
export interface ErrInfo {
  /**
   * 错误原因
   */
  Reason?: string
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 解决方案
   */
  Solution?: string
}

/**
 * StartCompare请求参数结构体
 */
export interface StartCompareRequest {
  /**
   * 迁移任务 ID，可通过 [DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084) 接口获取。

   */
  JobId: string
  /**
   * 对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9，可通过 [DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084) 接口获取。

   */
  CompareTaskId: string
}

/**
 * StopSyncCompare返回参数结构体
 */
export interface StopSyncCompareResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据订阅的实例节点信息
 */
export interface EndpointItem {
  /**
   * 源库所在地域。如果 AccessType 为 ccn，请填vpc所在地域，因为此时不知道源库在哪个地域。其他接入方式，请填订阅任务所在地域，因为确保订阅任务与源库在同一地域是最优的网络方案。
   */
  DatabaseRegion: string
  /**
   * 用户名
   */
  User: string
  /**
   * 密码。作为入参时必填，作为出参时为空。
   */
  Password: string
  /**
   * 目标实例ID。如果 AccessType 为 cdb，此项必填。配置InstanceId时会查询并校验实例信息。mysql的查询接口经过了鉴权，请确保子用户有 cdb:DescribeDBInstances 的接口权限。
   */
  InstanceId?: string
  /**
   * 云主机ID。如果 AccessType 为 cvm，此项必填。
   */
  CvmInstanceId?: string
  /**
   * 专线网关ID。如果 AccessType 为 dcg，此项必填。
   */
  UniqDcgId?: string
  /**
   * 云联网ID。如果 AccessType 为 ccn，此项必填。
   */
  CcnId?: string
  /**
   * vpn网关ID。如果 AccessType 为 vpncloud，此项必填。
   */
  UniqVpnGwId?: string
  /**
   * VpcID。如果 AccessType 为 dcg\ccn\vpncloud\vpc，此项必填。
   */
  VpcId?: string
  /**
   * 子网ID。如果 AccessType 为 dcg\ccn\vpncloud\vpc，此项必填。
   */
  SubnetId?: string
  /**
   * 数据库地址，支持域名与IP。如果 AccessType 为 dcg\ccn\vpncloud\vpc\extranet\intranet，此项必填。
   */
  HostName?: string
  /**
   * 数据库端口。如果 AccessType 为 dcg\ccn\vpncloud\vpc\extranet\intranet\cvm，此项必填。
   */
  Port?: number
  /**
   * 是否走加密传输，枚举值：UnEncrypted-不加密，Encrypted-加密。只有mysql支持，不填默认不加密，其他产品不填。
   */
  EncryptConn?: string
  /**
   * 数据库网络环境。如果 AccessType 为 ccn 此项必填。枚举值：UserIDC-自建idc，TencentVPC-腾讯云，Aws-aws，AliYun-阿里云，Others-其他。
   */
  DatabaseNetEnv?: string
  /**
   * 云联网网关所属的主账号uin、跨账号云联网需要。
   */
  CcnOwnerUin?: string
  /**
   * 为业务添加的额外信息。参数名作key，参数值作value。 
tdpg必填参数：PgDatabase-订阅的库名；
mongo选填参数：InstanceType-实例类型：replicaset-副本集，cluster-分片集，主要用于控制台跳转到mongo实例页面，如不填不影响任务运行；
全业务选填参数：EngineVersion-内核版本。
   */
  ExtraAttr?: Array<KeyValuePairOption>
  /**
   * 数据库为cynos、且是cynos集群内的一个子数据库实例时、该参数为该子实例的ID
   */
  ChildInstanceId?: string
  /**
   * 数据库为cynos、且是cynos集群内的一个子数据库实例时、该参数为该子实例的类型、例如：只读实例传ro、读写实例传rw
   */
  ChildInstanceType?: string
}

/**
 * DescribeMigrationCheckJob请求参数结构体
 */
export interface DescribeMigrationCheckJobRequest {
  /**
   * 任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * DescribeMigrationDetail返回参数结构体
 */
export interface DescribeMigrationDetailResponse {
  /**
   * <p>数据迁移任务ID</p>
   */
  JobId?: string
  /**
   * <p>数据迁移任务名称</p>
   */
  JobName?: string
  /**
   * <p>任务创建(提交)时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  CreateTime?: string
  /**
   * <p>任务更新时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  UpdateTime?: string
  /**
   * <p>任务开始执行时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  StartTime?: string
  /**
   * <p>任务执行结束时间。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  EndTime?: string
  /**
   * <p>迁移任务简要错误信息</p>
   */
  BriefMsg?: string
  /**
   * <p>任务状态，取值为：created(创建完成)、checking(校验中)、checkPass(校验通过)、checkNotPass(校验不通过)、readyRun(准备运行)、running(任务运行中)、readyComplete(准备完成)、success(任务成功)、failed(任务失败)、stopping(中止中)、completing(完成中)、<br>pausing(暂停中)、<br>manualPaused(已暂停)</p>
   */
  Status?: string
  /**
   * <p>任务操作信息</p>
   */
  Action?: MigrateAction
  /**
   * <p>迁移执行过程信息，在校验阶段显示校验过程步骤信息，在迁移阶段会显示迁移步骤信息</p>
   */
  StepInfo?: MigrateDetailInfo
  /**
   * <p>源实例信息</p>
   */
  SrcInfo?: DBEndpointInfo
  /**
   * <p>目标端信息</p>
   */
  DstInfo?: DBEndpointInfo
  /**
   * <p>数据一致性校验结果</p>
   */
  CompareTask?: CompareTaskInfo
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>运行模式，取值如：immediate(表示立即运行)、timed(表示定时运行)</p>
   */
  RunMode?: string
  /**
   * <p>期待启动时间，当 <code>RunMode</code> 取值为 <code>timed</code> 时此值必填。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式（如 <code>2026-04-23T20:21:35+08:00</code>），否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
   */
  ExpectRunTime?: string
  /**
   * <p>迁移选项，描述任务如何执行迁移等一系列配置信息</p>
   */
  MigrateOption?: MigrateOption
  /**
   * <p>校验任务运行详情</p>
   */
  CheckStepInfo?: CheckStepInfo
  /**
   * <p>描述计费相关的信息</p>
   */
  TradeInfo?: TradeInfo
  /**
   * <p>任务错误信息</p>
   */
  ErrorInfo?: Array<ErrorInfoItem>
  /**
   * <p>全量导出可重入标识：enum::&quot;yes&quot;/&quot;no&quot;。yes表示当前任务可重入、no表示当前任务处于全量导出且不可重入阶段；如果在该值为no时重启任务导出流程不支持断点续传</p>
   */
  DumperResumeCtrl?: string
  /**
   * <p>任务的限速信息</p>
   */
  RateLimitOption?: RateLimitOption
  /**
   * <p>源端实例的实际分片数，仅源端为TDSQL MySQL版且分片数大于1时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SrcShardCount?: number
  /**
   * <p>当前生效的计费分片数，返回条件同SrcShardCount</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BilledShardCount?: number
  /**
   * <p>购买模式，仅待支付任务有意义。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PurchaseMode?: string
  /**
   * <p>待支付任务的自动释放时间，仅待支付任务返回。当 <code>DateTimeISOFormat=true</code> 时返回 RFC 3339 格式，否则返回 <code>yyyy-mm-dd hh:mm:ss</code>（北京时间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingPaymentExpireTime?: string
  /**
   * <p>是否存在有效期内的未支付订单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasUnpaidOrder?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateModifyCheckSyncJob返回参数结构体
 */
export interface CreateModifyCheckSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySyncCompareTask请求参数结构体
 */
export interface ModifySyncCompareTaskRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId: string
  /**
   * 任务名称
   */
  TaskName?: string
  /**
   * 数据对比对象模式，sameAsMigrate(全部迁移对象， 默认为此项配置)、custom(自定义)，注意自定义对比对象必须是迁移对象的子集
   */
  ObjectMode?: string
  /**
   * 对比对象，若CompareObjectMode取值为custom，则此项必填
   */
  Objects?: CompareObject
  /**
   * 一致性校验选项
   */
  Options?: CompareOptions
}

/**
 * ModifyMigrateName请求参数结构体
 */
export interface ModifyMigrateNameRequest {
  /**
   * 迁移任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 修改后的迁移任务名
   */
  JobName: string
}

/**
 * CreateSubscribe请求参数结构体
 */
export interface CreateSubscribeRequest {
  /**
   * <p>订阅的数据库类型，目前支持 cynosdbmysql(tdsql-c mysql版),mariadb,mongodb,mysql,percona,tdpg(tdsql postgresql版),tdsqlpercona(tdsql mysql版)</p>
   */
  Product: string
  /**
   * <p>付费方式，枚举值：0-包年包月，1-按量计费</p>
   */
  PayType?: number
  /**
   * <p>购买时长。当 payType 为包年包月时，该项需要填，单位为月，最小值为 1，最大值为 120。不填默认1</p>
   */
  Duration?: number
  /**
   * <p>是否自动续费。当 payType 为包年包月时，该项需要填。枚举值：0-不自动续费，1-自动续费。默认不自动续费。按量计费设置该标识无效。</p>
   */
  AutoRenew?: number
  /**
   * <p>购买数量,默认为1，最大为10</p>
   */
  Count?: number
  /**
   * <p>实例资源标签</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>任务名，自定义，长度限制为[1,128]</p>
   */
  Name?: string
  /**
   * <p>数据订阅版本，目前支持kafka和kafkaPro（专业版），如果不填，默认kafkaPro</p>
   */
  SubscribeVersion?: string
  /**
   * <p>订阅实例规格，当前仅支持small、medium、large</p>
   */
  InstanceClass?: string
  /**
   * <p>购买模式，默认为buyFirst。取值为configFirst时不产生费用，仅创建一个待支付的订阅任务并返回任务id，付费模式、时长、标签等在确认购买时再指定，仅SubscribeVersion为kafkaPro时支持。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置，默认值</li></ul>
   */
  PurchaseMode?: string
  /**
   * <p>源端实例的已购分片数，取值范围为[1,128]。源端为TDSQL MySQL版且按分片计费时必填，其他情况无需传入</p>
   */
  SrcShardCount?: number
}

/**
 * StartSyncJob返回参数结构体
 */
export interface StartSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartMigrateJob请求参数结构体
 */
export interface StartMigrateJobRequest {
  /**
   * 数据迁移任务ID，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * StartSubscribe返回参数结构体
 */
export interface StartSubscribeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订阅任务的kafka分区规则。符合库名和表名正则表达式的数据将按照RuleType计算该条数据将被投递的kafka分区。如果配置了多个规则，将按照配置的顺序，第一条命中的规则生效。
 */
export interface DistributeRule {
  /**
   * 规则类型。非mongo产品的枚举值为: table-按表名分区，pk-按表名+主键分区，cols-按列名分区。mongo的枚举值为：collection-按集合名分区、collectionAndObjectId-按集合+主键分区。
   */
  RuleType: string
  /**
   * 库名匹配规则，请填写正则表达式
   */
  DbPattern: string
  /**
   * 表名匹配规则，如果 DatabaseType 为 mongodb，则匹配集合名
   */
  TablePattern: string
  /**
   * 列名。如果 RuleType 为 cols，此项必填。订阅任务会用该列的值计算分区。mongo没有按列分区，因此也不用传这个字段。
   */
  Columns?: Array<string>
}

/**
 * 同步的数据库对对象描述
 */
export interface Objects {
  /**
   * <p>同步对象类型 Partial(部分对象)</p>
   */
  Mode?: string
  /**
   * <p>同步对象，当 Mode 为 Partial 时，不为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Databases?: Array<Database>
  /**
   * <p>高级对象类型，如function、procedure。注意：如果要迁移同步高级对象，此配置中应该包含对应的高级对象类型。当需要同步高级对象时，初始化类型必须包含结构初始化类型，即任务的Options.InitType字段值为Structure或Full</p>
   */
  AdvancedObjects?: Array<string>
  /**
   * <p>此字段已废弃。对于临时表的同步应该使用Objects.Databases[n].Tables[n].TmpTables传入。</p>
   */
  OnlineDDL?: OnlineDDL
  /**
   * <p>库/表/视图级 DML/DDL 白名单</p>
   */
  DatabasesOpFilter?: Array<DBOpFilter>
}

/**
 * DescribeSyncCompareReport请求参数结构体
 */
export interface DescribeSyncCompareReportRequest {
  /**
   * <p>任务 Id</p>
   */
  JobId: string
  /**
   * <p>校验任务 Id</p>
   */
  CompareTaskId: string
  /**
   * <p>校验不一致结果的 limit</p>
   */
  DifferenceLimit?: number
  /**
   * <p>不一致的 Offset</p>
   */
  DifferenceOffset?: number
  /**
   * <p>搜索条件，不一致的库名</p>
   */
  DifferenceDB?: string
  /**
   * <p>搜索条件，不一致的表名</p>
   */
  DifferenceTable?: string
  /**
   * <p>未校验的 Limit</p>
   */
  SkippedLimit?: number
  /**
   * <p>未校验的 Offset</p>
   */
  SkippedOffset?: number
  /**
   * <p>搜索条件，未校验的库名</p>
   */
  SkippedDB?: string
  /**
   * <p>搜索条件，未校验的表名</p>
   */
  SkippedTable?: string
}

/**
 * DeleteConsumerGroup返回参数结构体
 */
export interface DeleteConsumerGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 迁移对象信息，在配置库表视图等对象信息时大小写敏感
 */
export interface DBItem {
  /**
   * <p>需要迁移或同步的库名，当ObjectMode为partial时，此项必填</p>
   */
  DbName?: string
  /**
   * <p>迁移或同步后的库名，默认与源库相同</p>
   */
  NewDbName?: string
  /**
   * <p>迁移或同步的 schema</p>
   */
  SchemaName?: string
  /**
   * <p>迁移或同步后的 schema name</p>
   */
  NewSchemaName?: string
  /**
   * <p>DB选择模式: all(为当前对象下的所有对象)，partial(部分对象)，当ObjectMode为partial时，此项必填</p>
   */
  DBMode?: string
  /**
   * <p>schema选择模式: all(为当前对象下的所有对象)，partial(部分对象)</p>
   */
  SchemaMode?: string
  /**
   * <p>表选择模式: all(为当前对象下的所有对象)，partial(部分对象)，当DBMode为partial时此项必填</p>
   */
  TableMode?: string
  /**
   * <p>表图对象集合，当 TableMode 为 partial 时，此项需要填写</p>
   */
  Tables?: Array<TableItem>
  /**
   * <p>视图选择模式: all 为当前对象下的所有视图对象,partial 为部分视图对象</p>
   */
  ViewMode?: string
  /**
   * <p>视图对象集合，当 ViewMode 为 partial 时， 此项需要填写</p>
   */
  Views?: Array<ViewItem>
  /**
   * <p>postgresql独有参数，角色选择模式: all 为当前对象下的所有角色对象,partial 为部分角色对象</p>
   */
  RoleMode?: string
  /**
   * <p>postgresql独有参数，当 RoleMode 为 partial 时， 此项需要填写</p>
   */
  Roles?: Array<RoleItem>
  /**
   * <p>选择要同步的模式，partial为部分，all为整选</p>
   */
  FunctionMode?: string
  /**
   * <p>选择要同步的模式，partial为部分，all为整选</p>
   */
  TriggerMode?: string
  /**
   * <p>选择要同步的模式，partial为部分，all为整选</p>
   */
  EventMode?: string
  /**
   * <p>选择要同步的模式，partial为部分，all为整选</p>
   */
  ProcedureMode?: string
  /**
   * <p>FunctionMode取值为partial时需要填写</p>
   */
  Functions?: Array<string>
  /**
   * <p>ProcedureMode取值为partial时需要填写</p>
   */
  Procedures?: Array<string>
  /**
   * <p>EventMode取值为partial时需要填写</p>
   */
  Events?: Array<string>
  /**
   * <p>TriggerMode取值为partial时需要填写</p>
   */
  Triggers?: Array<string>
}

/**
 * 订阅报错信息
 */
export interface SubsErr {
  /**
   * 报错信息
   */
  Message?: string
  /**
   * 报错原因
   */
  Reason?: string
  /**
   * 建议的修复方案
   */
  Solution?: string
}

/**
 * DeleteCompareTask请求参数结构体
 */
export interface DeleteCompareTaskRequest {
  /**
   * 迁移任务 Id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。
   */
  JobId: string
  /**
   * 对比任务 ID，形如：dts-8yv4w2i1-cmp-37skmii9。可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。
   */
  CompareTaskId: string
}

/**
 * 迁移执行过程信息
 */
export interface MigrateDetailInfo {
  /**
   * <p>总步骤数</p>
   */
  StepAll?: number
  /**
   * <p>当前步骤</p>
   */
  StepNow?: number
  /**
   * <p>主从差距，MB；只在任务正常，迁移或者同步的最后一步（追Binlog的阶段才有校），如果是非法值，返回-1</p>
   */
  MasterSlaveDistance?: number
  /**
   * <p>主从差距，秒；只在任务正常，迁移或者同步的最后一步（追Binlog的阶段才有校），如果是非法值，返回-1</p>
   */
  SecondsBehindMaster?: number
  /**
   * <p>步骤信息</p>
   */
  StepInfo?: Array<StepDetailInfo>
}

/**
 * ResetSyncJob返回参数结构体
 */
export interface ResetSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据同步中的描述源端和目的端的信息
 */
export interface Endpoint {
  /**
   * <p>地域英文名，如：ap-guangzhou</p>
   */
  Region?: string
  /**
   * <p>节点类型，proxy表示节点类型为主机，set表示节点类型为节点。proxy类型必须填在数组第一项。tdsqlmysql类型的源/目标配置必填</p>
   */
  Role?: string
  /**
   * <p>数据库内核类型，tdsql中用于区分不同内核：percona,mariadb,mysql。注意TDSQL-C MySQL、TDSQL PostgreSQL无需填写此项值。<br>特别强调，通过API调用创建配置任务时，对于tdsql需要根据所选的内核版本选择对应的内核类型，mariadb、percona、mysql，对应mariadb10.1，percona 5.7，mysql 8.0</p>
   */
  DbKernel?: string
  /**
   * <p>数据库实例ID，格式如：cdb-powiqx8q</p>
   */
  InstanceId?: string
  /**
   * <p>实例的IP地址，接入类型为非cdb时此项必填</p>
   */
  Ip?: string
  /**
   * <p>实例端口，接入类型为非cdb时此项必填</p>
   */
  Port?: number
  /**
   * <p>用户名，对于访问需要用户名密码认证的实例必填</p>
   */
  User?: string
  /**
   * <p>密码，对于访问需要用户名密码认证的实例必填</p>
   */
  Password?: string
  /**
   * <p>数据库名，数据库为cdwpg时，需要提供</p>
   */
  DbName?: string
  /**
   * <p>私有网络ID，对于私有网络、专线、VPN的接入方式此项必填，格式如：vpc-92jblxto</p>
   */
  VpcId?: string
  /**
   * <p>私有网络下的子网ID，对于私有网络、专线、VPN的接入方式此项必填，格式如：subnet-3paxmkdz</p>
   */
  SubnetId?: string
  /**
   * <p>CVM实例短ID，格式如：ins-olgl39y8，与云服务器控制台页面显示的实例ID相同。如果是CVM自建实例，需要传递此字段</p>
   */
  CvmInstanceId?: string
  /**
   * <p>专线网关ID，对于专线接入类型此项必填，格式如：dcg-0rxtqqxb</p>
   */
  UniqDcgId?: string
  /**
   * <p>VPN网关ID，对于vpn接入类型此项必填，格式如：vpngw-9ghexg7q</p>
   */
  UniqVpnGwId?: string
  /**
   * <p>云联网ID，对于云联网接入类型此项必填，如：ccn-afp6kltc</p>
   */
  CcnId?: string
  /**
   * <p>云厂商类型，当实例为RDS实例时，填写为aliyun, 其他情况均填写others，默认为others</p>
   */
  Supplier?: string
  /**
   * <p>数据库版本，当实例为RDS实例时才有效，其他实例忽略，格式如：5.6或者5.7，默认为5.6</p>
   */
  EngineVersion?: string
  /**
   * <p>实例所属账号，如果为跨账号实例此项必填</p>
   */
  Account?: string
  /**
   * <p>资源所属账号 为空或self(表示本账号内资源)、other(表示跨账号资源)</p>
   */
  AccountMode?: string
  /**
   * <p>跨账号同步时的角色，只允许[a-zA-Z0-9-_]+，如果为跨账号实例此项必填</p>
   */
  AccountRole?: string
  /**
   * <p>外部角色id</p>
   */
  RoleExternalId?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号同步文档(https://cloud.tencent.com/document/product/571/68729)第4节中关于角色的定义。</p>
   */
  TmpSecretId?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号同步文档(https://cloud.tencent.com/document/product/571/68729)第4节中关于角色的定义。</p>
   */
  TmpSecretKey?: string
  /**
   * <p>临时密钥Id，可通过申请扮演角色临时访问凭证获取临时密钥https://cloud.tencent.com/document/product/1312/48197，其中角色资源RoleArn的定义可参考DTS跨账号同步文档(https://cloud.tencent.com/document/product/571/68729)第4节中关于角色的定义。</p>
   */
  TmpToken?: string
  /**
   * <p>是否走加密传输、UnEncrypted表示不走加密传输，Encrypted表示走加密传输，默认UnEncrypted</p>
   */
  EncryptConn?: string
  /**
   * <p>数据库所属网络环境，AccessType为云联网(ccn)时必填， UserIDC表示用户IDC、TencentVPC表示腾讯云VPC；</p>
   */
  DatabaseNetEnv?: string
  /**
   * <p>数据库为跨账号云联网下的实例时、表示云联网所属主账号</p>
   */
  CcnOwnerUin?: string
  /**
   * <p>数据库为cynos、且是cynos集群内的一个子数据库实例时、该参数为该子实例的ID</p>
   */
  ChildInstanceId?: string
  /**
   * <p>数据库为cynos、且是cynos集群内的一个子数据库实例时、该参数为该子实例的类型、例如：只读实例传ro、读写实例传rw</p>
   */
  ChildInstanceType?: string
  /**
   * <p>tdsql的分片id。如节点类型为set必填。</p>
   */
  SetId?: string
}

/**
 * ConfigureSubscribeJob请求参数结构体
 */
export interface ConfigureSubscribeJobRequest {
  /**
   * <p>数据订阅实例的 ID，可通过<a href="https://cloud.tencent.com/document/product/571/82103">DescribeSyncJobs</a>接口获取。</p>
   */
  SubscribeId: string
  /**
   * <p>数据订阅的类型，当 DatabaseType 不为 mongodb 时，枚举值为：all-全实例更新；dml-数据更新；ddl-结构更新；dmlAndDdl-数据更新+结构更新。当 DatabaseType 为 mongodb 时，枚举值为 all-全实例更新；database-订阅单库；collection-订阅单集合</p>
   */
  SubscribeMode: string
  /**
   * <p>源数据库接入类型，如：extranet(公网)、vpncloud(vpn接入)、dcg(专线接入)、ccn(云联网)、cdb(云数据库)、cvm(云服务器自建)、intranet(自研上云)、vpc(私有网络vpc)。注意具体可选值依赖当前链路支持能力</p>
   */
  AccessType: string
  /**
   * <p>数据库节点信息</p>
   */
  Endpoints: Array<EndpointItem>
  /**
   * <p>Kafka配置</p>
   */
  KafkaConfig: SubscribeKafkaConfig
  /**
   * <p>订阅的数据库表信息，当 SubscribeMode 不为 all和ddl 时，SubscribeObjects 为必选参数</p>
   */
  SubscribeObjects?: Array<SubscribeObject>
  /**
   * <p>订阅数据格式，如：protobuf、json、avro。注意具体可选值依赖当前链路支持能力，数据格式详情参考官网的消费demo文档</p>
   */
  Protocol?: string
  /**
   * <p>mongo选填参数：输出聚合设置。</p>
   */
  PipelineInfo?: Array<PipelineInfo>
  /**
   * <p>为业务添加的额外信息。参数名作key，参数值作value。<br>mysql选填参数：ProcessXA-是否处理XA事务，填true处理，不填或填其他值不处理。<br>mongo选填参数：SubscribeType-订阅类型，目前只支持changeStream，不填也是默认changeStream。<br>其他业务暂没有可选参数。</p>
   */
  ExtraAttr?: Array<KeyValuePairOption>
  /**
   * <p>vpc id</p>
   */
  ConsumerVpcId?: string
  /**
   * <p>subnet id</p>
   */
  ConsumerSubnetId?: string
  /**
   * <p>消费接入点安全组 ids</p>
   */
  ConsumerSecurityGroupIds?: Array<string>
}

/**
 * DescribeSyncGtidCompareReport请求参数结构体
 */
export interface DescribeSyncGtidCompareReportRequest {
  /**
   * 任务id
   */
  JobId: string
  /**
   * 创建的校验任务id
   */
  CompareTaskId?: string
  /**
   * 是否需要展示不一致详情
   */
  NeedDiffDetail?: boolean
}

/**
 * DescribeSubscribeCheckJob返回参数结构体
 */
export interface DescribeSubscribeCheckJobResponse {
  /**
   * 订阅实例ID
   */
  SubscribeId?: string
  /**
   * 失败或者报错提示，成功则提示success。
   */
  Message?: string
  /**
   * 任务运行状态，可能值为 running(运行中),failed(失败),success(成功),unknown(未知状态)。
   */
  Status?: string
  /**
   * 当前总体进度，范围 0~100
   */
  Progress?: number
  /**
   * 校验总步骤数
   */
  StepAll?: number
  /**
   * 当前执行步骤
   */
  StepNow?: number
  /**
   * 各个步骤运行状态
   */
  Steps?: Array<SubscribeCheckStepInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色对象，postgresql独有参数
 */
export interface RoleItem {
  /**
   * 角色名称
   */
  RoleName?: string
  /**
   * 迁移后的角色名称
   */
  NewRoleName?: string
}

/**
 * 标签过滤
 */
export interface TagFilter {
  /**
   * 标签键值
   */
  TagKey: string
  /**
   * 标签值
   */
  TagValue?: Array<string>
}

/**
 * 步骤信息
 */
export interface StepDetailInfo {
  /**
   * <p>步骤序列</p>
   */
  StepNo?: number
  /**
   * <p>步骤展现名称</p>
   */
  StepName?: string
  /**
   * <p>步骤英文标识</p>
   */
  StepId?: string
  /**
   * <p>步骤状态:success(成功)、failed(失败)、running(执行中)、notStarted(未执行)、默认为notStarted</p>
   */
  Status?: string
  /**
   * <p>当前步骤开始的时间，格式为&quot;yyyy-mm-dd hh:mm:ss&quot;，该字段不存在或者为空是无意义 注意：此字段可能返回 null，表示取不到有效值。</p>
   */
  StartTime?: string
  /**
   * <p>完成时间</p>
   */
  FinishTime?: string
  /**
   * <p>步骤错误信息</p>
   */
  StepMessage?: string
  /**
   * <p>执行进度</p>
   */
  Percent?: number
  /**
   * <p>错误信息</p>
   */
  Errors?: Array<ProcessStepTip>
  /**
   * <p>告警提示</p>
   */
  Warnings?: Array<ProcessStepTip>
}

/**
 * CreateSyncJob请求参数结构体
 */
export interface CreateSyncJobRequest {
  /**
   * <p>源端数据库类型,如mysql,mariadb,percona,postgresql,cynosdbmysql(表示TDSQL-C MySQL),tdpg(TDSQL PostgreSQL版),tdsqlmysql,tdstore(表示TDSQL TDStore版),redis等。</p><p>枚举值：</p><ul><li>mysql： mysql类型数据库</li></ul>
   */
  SrcDatabaseType: string
  /**
   * <p>源端数据库所在地域,如ap-guangzhou</p>
   */
  SrcRegion: string
  /**
   * <p>目标端数据库类型,如mysql,mariadb,percona,cynosdbmysql(表示TDSQL-C MySQL),tdpg(TDSQL PostgreSQL版),tdsqlmysql,kafka,tdstore(表示TDSQL TDStore版),redis等。</p><p>枚举值：</p><ul><li>mysql： mysql类型数据库</li></ul>
   */
  DstDatabaseType: string
  /**
   * <p>目标端数据库所在地域,如ap-guangzhou</p>
   */
  DstRegion: string
  /**
   * <p>付款类型, 如：PrePay(表示包年包月)、PostPay(表示按时按量)</p>
   */
  PayMode?: string
  /**
   * <p>同步任务规格，Standard:标准版，目前仅支持Standard规格。</p>
   */
  Specification?: string
  /**
   * <p>购买时长（单位：月），当PayMode值为PrePay则此项配置有意义，默认为1月，取值范围为[1,100]</p>
   */
  TimeSpan?: number
  /**
   * <p>标签信息</p>
   */
  Tags?: Array<TagItem>
  /**
   * <p>一次购买的同步任务数量，取值范围为[1, 10]，默认为1</p>
   */
  Count?: number
  /**
   * <p>自动续费标识，当PayMode值为PrePay则此项配置有意义，取值为：1（表示自动续费）、0（不自动续费，默认为此值）</p>
   */
  AutoRenew?: number
  /**
   * <p>同步链路规格，如micro,small,medium,large，默认为medium</p>
   */
  InstanceClass?: string
  /**
   * <p>同步任务名称，长度限制为[1,128]</p>
   */
  JobName?: string
  /**
   * <p>同步拓扑，取值为twoWay时Count须为2，创建正向、反向两条链路，JobIds返回2个id，配置任务时传主任务id。仅支持mysql、cynosdbmysql两两组合的同地域链路。</p><p>枚举值：</p><ul><li>oneWay： 单向同步，默认值</li><li>twoWay： 双向同步</li></ul>
   */
  SyncTopology?: string
  /**
   * <p>创建类似任务的现有任务Id</p>
   */
  ExistedJobId?: string
  /**
   * <p>购买模式，默认为buyFirst。取值为configFirst时不产生费用，仅创建一个待支付的同步任务并返回任务id，规格、付费模式、时长、标签等在确认购买时再指定。</p><p>枚举值：</p><ul><li>configFirst： 先配置后购买</li><li>buyFirst： 先购买后配置，默认值</li></ul>
   */
  PurchaseMode?: string
  /**
   * <p>源端实例的已购分片数，取值范围为[1,128]。源端为TDSQL MySQL版且按分片计费时必填，其他情况无需传入</p>
   */
  SrcShardCount?: number
}

/**
 * 订阅的kafka分区数和分区规则。mariadb，percona，tdsqlmysql，tdpg不支持自定义分区，所以DistributeRules和DefaultRuleType可以不填，但是NumberOfPartitions是必填。
 */
export interface SubscribeKafkaConfig {
  /**
   * kafka分区数量，枚举值为1，4，8
   */
  NumberOfPartitions: number
  /**
   * 分区规则。当NumberOfPartitions > 1时，该项必填。
   */
  DistributeRules?: Array<DistributeRule>
  /**
   * 默认分区策略。当NumberOfPartitions > 1时，该项必填。不满足DistributeRules中正则表达式的数据，将按照默认分区策略计算分区。
非mongo产品的枚举值为: table-按表名分区，pk-按表名+主键分区。mongo的枚举值为：collection-按集合名分区。
该字段与DistributeRules搭配使用，如果配置了该字段，视为配置了一条DistributeRules。
   */
  DefaultRuleType?: string
}

/**
 * DescribeCompareReport请求参数结构体
 */
export interface DescribeCompareReportRequest {
  /**
   * <p>迁移任务 Id，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  JobId: string
  /**
   * <p>校验任务 Id，可通过<a href="https://cloud.tencent.com/document/product/571/82084">DescribeMigrationJobs</a>接口获取。</p>
   */
  CompareTaskId: string
  /**
   * <p>校验不一致结果的 limit</p>
   */
  DifferenceLimit?: number
  /**
   * <p>不一致的 Offset</p>
   */
  DifferenceOffset?: number
  /**
   * <p>搜索条件，不一致的库名</p>
   */
  DifferenceDB?: string
  /**
   * <p>搜索条件，不一致的表名</p>
   */
  DifferenceTable?: string
  /**
   * <p>未校验的 Limit</p>
   */
  SkippedLimit?: number
  /**
   * <p>未校验的 Offset</p>
   */
  SkippedOffset?: number
  /**
   * <p>搜索条件，未校验的库名</p>
   */
  SkippedDB?: string
  /**
   * <p>搜索条件，未校验的表名</p>
   */
  SkippedTable?: string
}

/**
 * 跳过校验的表详情
 */
export interface SkippedItem {
  /**
   * 数据库名
   */
  Db?: string
  /**
   * schema名
   */
  Schema?: string
  /**
   * 表名
   */
  Table?: string
  /**
   * 未发起检查的原因
   */
  Reason?: string
}

/**
 * IsolateSubscribe请求参数结构体
 */
export interface IsolateSubscribeRequest {
  /**
   * 订阅实例ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。
   */
  SubscribeId: string
}

/**
 * DeleteSyncCompareTask请求参数结构体
 */
export interface DeleteSyncCompareTaskRequest {
  /**
   * 任务 Id
   */
  JobId: string
  /**
   * 对比任务 ID，形如：sync-8yv4w2i1-cmp-37skmii9
   */
  CompareTaskId: string
}

/**
 * 标签
 */
export interface TagItem {
  /**
   * 标签键
   */
  TagKey?: string
  /**
   * 标签值
   */
  TagValue?: string
}

/**
 * RecoverMigrateJob请求参数结构体
 */
export interface RecoverMigrateJobRequest {
  /**
   * 任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
}

/**
 * OnlineDDL类型
 */
export interface OnlineDDL {
  /**
   * 状态，ON-启用，OFF-不启用。
   */
  Status: string
}

/**
 * DescribeSubscribeJobs返回参数结构体
 */
export interface DescribeSubscribeJobsResponse {
  /**
   * <p>符合查询条件的实例总数</p>
   */
  TotalCount?: number
  /**
   * <p>数据订阅实例的信息列表</p>
   */
  Items?: Array<SubscribeInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetSubscribe请求参数结构体
 */
export interface ResetSubscribeRequest {
  /**
   * 数据订阅实例的ID，可通过[DescribeSubscribeJobs](https://cloud.tencent.com/document/product/571/102943)接口获取。

   */
  SubscribeId: string
}

/**
 * 迁移对象选项，需要告知迁移服务迁移哪些库表对象
 */
export interface DatabaseTableObject {
  /**
   * 迁移对象类型 all(全实例)，partial(部分对象)
   */
  ObjectMode: string
  /**
   * 迁移对象，当 ObjectMode 为 partial 时，不为空
   */
  Databases?: Array<DBItem>
  /**
   * 高级对象类型，如trigger(触发器)、function(函数)、procedure(存储过程)、event(事件)。注意：如果要迁移同步高级对象，此配置中应该包含对应的高级对象类型。

> 当前支持高级对象迁移的场景为MySQL、TDSQL-CMySQL、MariaDB、Percona之间的数据迁移。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedObjects?: Array<string>
}

/**
 * ModifyMigrateRuntimeAttribute请求参数结构体
 */
export interface ModifyMigrateRuntimeAttributeRequest {
  /**
   * 迁移任务id，可通过[DescribeMigrationJobs](https://cloud.tencent.com/document/product/571/82084)接口获取。

   */
  JobId: string
  /**
   * 需要修改的属性，此结构设计为通用结构，用于屏蔽多个业务的定制属性。<br>例如对于Redis:<br>{<br>	 "Key": "DstWriteMode",	//目标库写入模式<br> 	"Value": "normal"	          //clearData(清空目标实例数据)、overwrite(以覆盖写的方式执行任务)、normal(跟正常流程一样，不做额外动作，默认为此值) <br>},<br>{<br/>	 "Key": "IsDstReadOnly",	//是否在迁移时设置目标库只读<br/> 	"Value": "true"	          //true(设置只读)、false(不设置只读) <br/>}
   */
  OtherOptions: Array<KeyValuePairOption>
}

/**
 * PauseMigrateJob返回参数结构体
 */
export interface PauseMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据同步库表信息描述
 */
export interface Table {
  /**
   * 表名
   */
  TableName?: string
  /**
   * 新表名
   */
  NewTableName?: string
  /**
   * 过滤条件
   */
  FilterCondition?: string
  /**
   * 是否同步表中所有列，All：当前表下的所有列,Partial(ModifySyncJobConfig接口里的对应字段ColumnMode暂不支持Partial)：当前表下的部分列，通过填充Columns字段详细表信息
   */
  ColumnMode?: string
  /**
   * 同步的列信息，当ColumnMode为Partial时，必填
   */
  Columns?: Array<Column>
  /**
   * 同步临时表，注意此配置与NewTableName互斥，只能使用其中一种。当配置的同步对象为表级别且TableEditMode为pt时此项有意义，针对pt-osc等工具在同步过程中产生的临时表进行同步，需要提前将可能的临时表配置在这里，否则不会同步任何临时表。示例，如要对t1进行pt-osc操作，此项配置应该为["\_t1\_new","\_t1\_old"]；如要对t1进行gh-ost操作，此项配置应该为["\_t1\_ghc","\_t1\_gho","\_t1\_del"]，pt-osc与gh-ost产生的临时表可同时配置。
   */
  TmpTables?: Array<string>
  /**
   * 编辑表类型，rename(表映射)，pt(同步附加表)
   */
  TableEditMode?: string
}

/**
 * StartSyncJob请求参数结构体
 */
export interface StartSyncJobRequest {
  /**
   * 同步任务id，可通过[DescribeSyncJobs](https://cloud.tencent.com/document/product/571/82103)接口获取。
   */
  JobId?: string
}

/**
 * 一致性校验详细信息
 */
export interface CompareDetailInfo {
  /**
   * <p>数据不一致的表详情</p>
   */
  Difference?: DifferenceDetail
  /**
   * <p>跳过校验的表详情</p>
   */
  Skipped?: SkippedDetail
  /**
   * <p>数据库不一致的详情，mongodb业务用到</p>
   */
  DifferenceAdvancedObjects?: DifferenceAdvancedObjectsDetail
  /**
   * <p>数据不一致的详情，mongodb业务用到</p>
   */
  DifferenceData?: DifferenceDataDetail
  /**
   * <p>数据行不一致的详情，mongodb业务用到</p>
   */
  DifferenceRow?: DifferenceRowDetail
  /**
   * <p>表结构不一致详情，pg用</p>
   */
  DifferenceSchema?: DifferenceSchemaDetail
  /**
   * <p>对象owner不一致详情，pg用</p>
   */
  DifferenceOwner?: DifferenceOwnerDetail
  /**
   * <p>全量阶段表的校验进度。该字段后续逐步取代Difference</p>
   */
  FullProgress?: CompareTableInfo
  /**
   * <p>增量阶段表的校验进度</p>
   */
  IncDifference?: CompareTableInfo
  /**
   * <p>增量阶段同步中表的信息</p>
   */
  InFlight?: CompareTableInfo
}

/**
 * DescribeSubscribeJobs请求参数结构体
 */
export interface DescribeSubscribeJobsRequest {
  /**
   * <p>订阅 ID 筛选，精确匹配</p>
   */
  SubscribeId?: string
  /**
   * <p>订阅 ID 筛选，精确匹配</p>
   */
  SubscribeIds?: Array<string>
  /**
   * <p>订阅名称，前缀模糊匹配</p>
   */
  SubscribeName?: string
  /**
   * <p>订阅的云上数据库实例的 ID，精确匹配</p>
   */
  InstanceId?: string
  /**
   * <p>订阅的topicName</p>
   */
  Topic?: string
  /**
   * <p>计费模式筛选，可能的值：0-包年包月，1-按量计费</p>
   */
  PayType?: number
  /**
   * <p>订阅的数据库产品，目前支持 cynosdbmysql,mariadb,mongodb,mysql,percona,tdpg,tdsqlpercona(tdsqlmysql)</p>
   */
  Product?: string
  /**
   * <p>数据订阅生命周期状态，可能的值为：正常 normal, 隔离中 isolating, 已隔离 isolated, 下线中 offlining，按量转包年包月中 post2PrePayIng, 待支付 pendingPayment</p>
   */
  Status?: Array<string>
  /**
   * <p>数据订阅状态，可能的值为：未启动 notStarted, 校验中 checking, 校验不通过 checkNotPass, 校验通过 checkPass, 启动中 starting, 运行中 running, 异常出错 error</p>
   */
  SubsStatus?: Array<string>
  /**
   * <p>返回记录的起始偏移量。默认0</p>
   */
  Offset?: number
  /**
   * <p>单次返回的记录数量。默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序方向，可选的值为&quot;DESC&quot;和&quot;ASC&quot;，默认为&quot;DESC&quot;，按创建时间逆序排序</p>
   */
  OrderDirection?: string
  /**
   * <p>tag 过滤条件，多个 TagFilter 之间关系为且</p>
   */
  TagFilters?: Array<TagFilter>
}

/**
 * StartMigrateJob返回参数结构体
 */
export interface StartMigrateJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据一致性校验选项， 默认为不开启一致性校验
 */
export interface ConsistencyOption {
  /**
   * 一致性检测类型: full(全量检测迁移对象)、noCheck(不检测)、notConfigured(未配置)
   */
  Mode?: string
  /**
   * 校验对象选择。枚举值：sameAsMigrate-与迁移同步任务相同、custom-用户自定义，搭配Objects操作
   */
  ObjectMode?: string
  /**
   * 校验对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Objects?: DatabaseTableObject
  /**
   * 校验配置
   */
  Options?: CompareOptions
}
