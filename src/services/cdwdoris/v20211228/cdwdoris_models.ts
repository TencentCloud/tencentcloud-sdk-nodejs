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
 * DescribeInstanceUsedSubnets返回参数结构体
 */
export interface DescribeInstanceUsedSubnetsResponse {
  /**
   * 集群使用的vpc信息
   */
  VpcId?: string
  /**
   * 集群使用的subnet信息
   */
  UsedSubnets?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceNodes返回参数结构体
 */
export interface DescribeInstanceNodesResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 实例节点总数
   */
  InstanceNodesList?: Array<InstanceNode>
  /**
   * 节点类型
   */
  NodeRoles?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeClusterConfigsHistory返回参数结构体
 */
export interface DescribeClusterConfigsHistoryResponse {
  /**
   * 实例总数
   */
  TotalCount?: number
  /**
   * 配置文件修改历史
   */
  ClusterConfHistory?: Array<ClusterConfigsHistory>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceOperations请求参数结构体
 */
export interface DescribeInstanceOperationsRequest {
  /**
   * 集群ID
   */
  InstanceId: string
  /**
   * 分页参数，偏移量，从0开始
   */
  Offset?: number
  /**
   * 分页参数，每页数目，默认为10
   */
  Limit?: number
  /**
   * 开始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 计算组ID
   */
  ComputeGroupId?: string
}

/**
 * DescribeClusterConfigs返回参数结构体
 */
export interface DescribeClusterConfigsResponse {
  /**
   * 返回实例的配置文件相关的信息
   */
  ClusterConfList?: Array<ClusterConfigsInfoFromEMR>
  /**
   * 返回当前内核版本 如果不存在则返回空字符串
   */
  BuildVersion?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 是否包含CN节点
   */
  HasCN?: boolean
  /**
   * 实例已经存在的jar包列表
   */
  ExistingJarConfList?: Array<ClusterConfigsInfoFromEMR>
  /**
   * ipdb的文件大小 byte
   */
  IPDBFileSizeLimit?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScaleOutInstance返回参数结构体
 */
export interface ScaleOutInstanceResponse {
  /**
   * 流程ID
   */
  FlowId?: string
  /**
   * 集群ID
   */
  InstanceId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserPrivilegesV3返回参数结构体
 */
export interface ModifyUserPrivilegesV3Response {
  /**
   * <p>错误信息，为空就是没有错误</p>
   */
  ErrorMsg?: string
  /**
   * <p>集群id</p>
   */
  InstanceId?: string
  /**
   * <p>因库/表已删除而被跳过的目标；ErrorMsg 为空时不代表失败，前端需弹窗提示</p>
   */
  SkippedItems?: SkippedPrivilegeItem
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserPrivilegesV3请求参数结构体
 */
export interface ModifyUserPrivilegesV3Request {
  /**
   * <p>集群id</p>
   */
  InstanceId: string
  /**
   * <p>用户名</p>
   */
  UserName: string
  /**
   * <p>用户权限</p>
   */
  UserPrivileges?: UpdateUserPrivileges
  /**
   * <p>用户链接来自的 IP</p>
   */
  WhiteHost?: string
  /**
   * <p>更新类型，默认0，1为更新绑定计算组，2为更新默认计算组，4 为 GrantPrivileges, RevokePrivileges 接口专用批量授权</p><p>枚举值：</p><ul><li>0： 默认</li><li>1： 更新绑定计算组</li><li>2： 更新默认计算组</li><li>4： GrantPrivileges, RevokePrivileges 接口专用批量授权</li></ul>
   */
  UpdateType?: number
  /**
   * <p>需绑定计算组列表</p>
   */
  UpdateComputeGroups?: Array<string>
  /**
   * <p>默认计算组</p>
   */
  DefaultComputeGroup?: string
  /**
   * <p>0: 灵活场景 1: 固定场景</p>
   */
  ComputeGroupType?: number
  /**
   * <p>本次新增授权的库表，仅 UpdateType=4 时生效</p>
   */
  GrantPrivileges?: UpdateUserPrivileges
  /**
   * <p>本次取消授权的库表，仅 UpdateType=4 时生效</p>
   */
  RevokePrivileges?: UpdateUserPrivileges
}

/**
 * DestroyInstance请求参数结构体
 */
export interface DestroyInstanceRequest {
  /**
   * 集群ID
   */
  InstanceId: string
}

/**
 * 调度信息
 */
export interface ScheduleInfo {
  /**
   * 生效周期
   */
  EffectivePeriod?: string
  /**
   * 调度类型，不传该参数时为立即执行：
Day-天
Week-周
Month-月
Quarter-季度
Year-年
Once-单次

   */
  ScheduleType?: string
  /**
   * 执行调度的日期。调度类型为周和月时以英文逗号分隔；
调度类型为单次时，该值是个日期
   */
  ScheduleData?: string
  /**
   * 执行时间：时
   */
  ScheduleHour?: number
  /**
   * 执行时间：分
   */
  ScheduleMin?: number
  /**
   * 备份粒度：
All-全量
Database-按库
Table-按表
   */
  BackupScope?: string
  /**
   * 备份库：如果是按库备份，则需要该字段，库之间用英文逗号分割
   */
  BackupDatabase?: string
}

/**
 * 资源组绑定的用户信息，需要username和host信息进行授权
 */
export interface BindUser {
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 主机信息
   */
  Host?: string
}

/**
 * CancelBackupJob请求参数结构体
 */
export interface CancelBackupJobRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 需要取消的备份实例id
   */
  BackUpJobId?: number
}

/**
 * ModifyWorkloadGroup请求参数结构体
 */
export interface ModifyWorkloadGroupRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 修改的资源组信息
   */
  WorkloadGroup?: WorkloadGroupConfig
}

/**
 * 用户绑定资源组信息
 */
export interface UserWorkloadGroup {
  /**
   * test
   */
  UserName?: string
  /**
   * normal
   */
  WorkloadGroupName?: string
}

/**
 * DescribeSlowQueryRecordsDownload返回参数结构体
 */
export interface DescribeSlowQueryRecordsDownloadResponse {
  /**
   * cos地址
   */
  CosUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkloadGroup请求参数结构体
 */
export interface DeleteWorkloadGroupRequest {
  /**
   * <p>集群id</p>
   */
  InstanceId: string
  /**
   * <p>需要删除的资源组名称</p>
   */
  WorkloadGroupName?: string
  /**
   * <p>资源组归属的计算组ID</p>
   */
  ComputeGroup?: string
}

/**
 * 资源组相关配置
 */
export interface WorkloadGroupConfig {
  /**
   * <p>资源组名称</p>
   */
  WorkloadGroupName?: string
  /**
   * <p>CPU权重</p>
   */
  CpuShare?: number
  /**
   * <p>内存限制，所有资源组的内存限制值之和应该小于等于100</p>
   */
  MemoryLimit?: number
  /**
   * <p>是否允许超配分配</p>
   */
  EnableMemoryOverCommit?: boolean
  /**
   * <p>cpu硬限制</p>
   */
  CpuHardLimit?: string
  /**
   * <p>资源组归属的计算组ID</p>
   */
  ComputeGroup?: string
  /**
   * <p>4.1+ 新增；默认值为 0（不预留），根据业务可设为 5/10</p>
   */
  MinCpuPercent?: number
  /**
   * <p>4.1+ 新增；默认值为 0（不预留），根据业务可设为 5/10</p>
   */
  MinMemoryPercent?: number
  /**
   * <p>2.1+ 新增；不传走内核默认（Integer.MAX_VALUE=2147483647），建议按业务并发量配置</p>
   */
  MaxConcurrencyNum?: number
  /**
   * <p>2.1+ 新增；0=不排队，建议为 MaxConcurrencyNum 的 50%</p>
   */
  MaxQueueSize?: number
  /**
   * <p>2.1+ 新增；单位 ms，建议 5000（5s）</p>
   */
  QueueTimeout?: number
}

/**
 * 备份、迁移任务信息
 */
export interface BackupScheduleInfo {
  /**
   * <p>迁移类型：<br>1-远端集群迁移；2-COS迁移</p>
   */
  BackupType?: number
  /**
   * <p>当前任务现存实例数</p>
   */
  ExistCount?: number
  /**
   * <p>cos信息</p>
   */
  CosSourceInfo?: string
  /**
   * <p>doris信息</p>
   */
  DorisSourceInfo?: string
  /**
   * <p>恢复类型</p>
   */
  RestoreType?: number
  /**
   * <p>快照保留策略</p>
   */
  SnapshotRemainPolicy?: SnapshotRemainPolicy
  /**
   * <p>远程备份地域</p>
   */
  DataRemoteRegion?: string
  /**
   * <p>是否在宽限期内</p>
   */
  IsWithinGracePeriod?: boolean
  /**
   * <p>宽限期（天数）</p>
   */
  GracePeriod?: number
  /**
   * <p>宽限开始时间</p>
   */
  GraceStartTime?: string
  /**
   * <p>托管桶类型：standard-标准，多可用区-MAZ</p>
   */
  BucketType?: string
  /**
   * <p>是否开启安全锁：0-未开启，1-已开启</p>
   */
  EnableSecurityLock?: number
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>实例名</p>
   */
  InstanceName?: string
  /**
   * <p>实例状态</p>
   */
  InstanceStatus?: string
  /**
   * <p>实例状态描述</p>
   */
  InstanceStatusDesc?: string
  /**
   * <p>桶加密状态信息</p>
   */
  BucketEncryption?: BucketEncryptionInfo
}

/**
 * DescribeInstances返回参数结构体
 */
export interface DescribeInstancesResponse {
  /**
   * 实例总数
   */
  TotalCount?: number
  /**
   * 实例数组
   */
  InstancesList?: Array<InstanceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 客户提供cos认证信息。
 */
export interface CosSourceInfo {
  /**
   * cos认证中的Id
   */
  SecretId?: string
  /**
   * cos认证中的key
   */
  SecretKey?: string
  /**
   * cos认证中的路径
   */
  CosPath?: string
}

/**
 * ReduceInstance返回参数结构体
 */
export interface ReduceInstanceResponse {
  /**
   * 流程ID
   */
  FlowId?: string
  /**
   * 集群ID
   */
  InstanceId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCoolDownPolicy请求参数结构体
 */
export interface ModifyCoolDownPolicyRequest {
  /**
   * 集群id
   */
  InstanceId?: string
  /**
   * 策略名称
   */
  PolicyName?: string
  /**
   * cooldown_ttl
   */
  CoolDownTtl?: string
  /**
   * cooldown_datetime
   */
  CoolDownDatetime?: string
}

/**
 * DescribeBackUpTaskDetail请求参数结构体
 */
export interface DescribeBackUpTaskDetailRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 任务id
   */
  BackUpJobId: number
}

/**
 * RecoverBackUpJob请求参数结构体
 */
export interface RecoverBackUpJobRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 任务id
   */
  BackUpJobId: number
  /**
   * 恢复出来的新表副本数
   */
  ReplicationNum?: number
  /**
   * 恢复是否保持源表中的配置，1时表示保留源表中的配置
   */
  ReserveSourceConfig?: number
  /**
   * 0默认 1cos恢复
   * @deprecated
   */
  RecoverType?: number
  /**
   * CosSourceInfo对象
   * @deprecated
   */
  CosSourceInfo?: CosSourceInfo
  /**
   * 0默认 1定期执行
   * @deprecated
   */
  ScheduleType?: number
  /**
   * 年-月-日 时:分:秒
   * @deprecated
   */
  NextTime?: string
  /**
   * 调度名称
   * @deprecated
   */
  ScheduleName?: string
  /**
   * create update
   * @deprecated
   */
  OperationType?: string
  /**
   * 恢复粒度：All全量、Database按库、Table按表
   */
  RecoverScope?: string
  /**
   * 恢复库：如果是按库备份，则需要该字段，库之间用","分割
   */
  RecoverDatabase?: string
  /**
   * 1:恢复后，不保留降冷策略，数据变为热数据；
2:恢复后，沿用备份表的降冷策略；
0:默认值，该版本没有这个配置（2.1版本2.1.8之前；2.0版本2.0.16之前）
   */
  ReserveStoragePolicy?: number
}

/**
 * 磁盘规格描述
 */
export interface DiskSpec {
  /**
   * 磁盘类型，例如“CLOUD_SSD", "LOCAL_SSD"等
   */
  DiskType: string
  /**
   * 磁盘类型说明，例如"云SSD", "本地SSD"等
   */
  DiskDesc: string
  /**
   * 磁盘最小规格大小，单位G
   */
  MinDiskSize: number
  /**
   * 磁盘最大规格大小，单位G
   */
  MaxDiskSize: number
  /**
   * 磁盘数目
   */
  DiskCount: number
}

/**
 * DescribeInstanceOperations返回参数结构体
 */
export interface DescribeInstanceOperationsResponse {
  /**
   * 操作记录总数
   */
  TotalCount?: number
  /**
   * 操作记录具体数据
   */
  Operations?: Array<InstanceOperation>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserBindWorkloadGroup返回参数结构体
 */
export interface DescribeUserBindWorkloadGroupResponse {
  /**
   * 用户绑定资源组信息
   */
  UserBindInfos?: Array<UserWorkloadGroup>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScaleOutInstance请求参数结构体
 */
export interface ScaleOutInstanceRequest {
  /**
   * 集群ID
   */
  InstanceId: string
  /**
   * 角色（MATER/CORE），MASTER 对应 FE，CORE对应BE
   */
  Type: string
  /**
   * 节点数量
   */
  NodeCount: number
  /**
   * 扩容后集群高可用类型：0：非高可用，1：读高可用，2：读写高可用。
   */
  HaType?: number
  /**
   * 前端鉴权使用
   */
  CheckAuth?: boolean
}

/**
 * 更新用户权限结构体
 */
export interface UpdateUserPrivileges {
  /**
   * 是否设置catalog权限
   */
  IsSetGlobalCatalog?: boolean
}

/**
 * ModifyClusterConfigs请求参数结构体
 */
export interface ModifyClusterConfigsRequest {
  /**
   * 集群ID，例如cdwch-xxxx
   */
  InstanceId: string
  /**
   * 配置文件修改信息
   */
  ModifyConfContext: Array<ConfigSubmitContext>
  /**
   * 修改原因
   */
  Remark?: string
}

/**
 * DescribeInstanceState请求参数结构体
 */
export interface DescribeInstanceStateRequest {
  /**
   * 集群实例名称
   */
  InstanceId: string
}

/**
 * 网络信息
 */
export interface NetworkInfo {
  /**
   * 可用区
   */
  Zone?: string
  /**
   * 子网id
   */
  SubnetId?: string
  /**
   * 当前子网可用ip数
   */
  SubnetIpNum?: number
}

/**
 * 可用区描述信息
 */
export interface ZoneInfo {
  /**
   * 可用区名称，例如"ap-guangzhou-1"
   */
  Name?: string
  /**
   * 可用区描述信息，例如“广州一区”
   */
  Desc?: string
  /**
   * 可用区唯一标记
   */
  ZoneId?: number
  /**
   * Encrypted
   */
  Encrypt?: number
  /**
   * 是否为主力园区
   */
  Main?: boolean
  /**
   * 0表示未开通容器化，1表示已开通容器化
   */
  ContainerEnabled?: number
}

/**
 * DescribeAreaRegion返回参数结构体
 */
export interface DescribeAreaRegionResponse {
  /**
   * 地域列表
   */
  Items?: Array<RegionAreaInfo>
  /**
   * 前端规则描述
   */
  FrontEndRules?: Array<FrontEndRule>
  /**
   * 返回可用的白名单名称
   */
  AvailableWhiteListNames?: Array<string>
  /**
   * 隔离天数
   */
  IsolationDays?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteBackUpData请求参数结构体
 */
export interface DeleteBackUpDataRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 任务id
   */
  BackUpJobId?: number
  /**
   * 是否删除所有实例
   */
  IsDeleteAll?: boolean
  /**
   * true代表恢复删除隔离中的job 默认false就是删除
   */
  IsRecover?: boolean
}

/**
 * UpdateCoolDown返回参数结构体
 */
export interface UpdateCoolDownResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回配置的文件内容（key-value）
 */
export interface ConfigKeyValue {
  /**
   * key
   */
  KeyName?: string
  /**
   * 值
   */
  Value?: string
  /**
   * 备注
   */
  Message?: string
  /**
   * 1-只读，2-可修改但不可删除，3-可删除
   */
  Display?: number
  /**
   * 0不支持 1支持热更新
   */
  SupportHotUpdate?: number
}

/**
 * 标签描述
 */
export interface Tag {
  /**
   * 标签的键
   */
  TagKey: string
  /**
   * 标签的值
   */
  TagValue: string
}

/**
 * ResizeDisk返回参数结构体
 */
export interface ResizeDiskResponse {
  /**
   * 实例ID
   */
  InstanceId?: string
  /**
   * 流程ID
   */
  FlowId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OpenCoolDown请求参数结构体
 */
export interface OpenCoolDownRequest {
  /**
   * 集群id
   */
  InstanceId?: string
}

/**
 * DescribeCoolDownTableData请求参数结构体
 */
export interface DescribeCoolDownTableDataRequest {
  /**
   * 集群id
   */
  InstanceId?: string
  /**
   * 数据库名称
   */
  DatabaseName?: string
}

/**
 * CheckCoolDownWorkingVariableConfigCorrect返回参数结构体
 */
export interface CheckCoolDownWorkingVariableConfigCorrectResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyInstance返回参数结构体
 */
export interface ModifyInstanceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSlowQueryRecordsDownload请求参数结构体
 */
export interface DescribeSlowQueryRecordsDownloadRequest {
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 慢查询时间
   */
  QueryDurationMs: number
  /**
   * 开始时间
   */
  StartTime: string
  /**
   * 结束时间
   */
  EndTime: string
  /**
   * 排序参数
   */
  DurationMs?: string
  /**
   * 查询sql
   */
  Sql?: string
  /**
   * 排序参数
   */
  ReadRows?: string
  /**
   * 排序参数
   */
  ResultBytes?: string
  /**
   * 排序参数
   */
  MemoryUsage?: string
  /**
   * IsQuery条件
   */
  IsQuery?: number
  /**
   * 数据库名称
   */
  DbName?: Array<string>
  /**
   * catalog名称
   */
  CatalogName?: Array<string>
  /**
   * 排序字段
   */
  SortField?: string
  /**
   * 排序方式
   */
  SortOrder?: string
  /**
   * user
   */
  UserName?: string
  /**
   * 计算组列表
   */
  ComputeGroups?: Array<string>
}

/**
 * DescribeRestoreTaskDetail返回参数结构体
 */
export interface DescribeRestoreTaskDetailResponse {
  /**
   * 恢复任务进度详情
   */
  RestoreStatus?: Array<RestoreStatus>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNodeStatus请求参数结构体
 */
export interface ModifyNodeStatusRequest {
  /**
   * 集群ID，例如cdwch-xxxx
   */
  InstanceId: string
  /**
   * 节点信息
   */
  NodeInfos: Array<NodeInfos>
  /**
   * 节点操作
   */
  OperationCode: string
  /**
   * 超时时间（秒）
   */
  RestartTimeOut?: string
}

/**
 * RestartClusterForNode返回参数结构体
 */
export interface RestartClusterForNodeResponse {
  /**
   * <p>流程相关信息</p>
   */
  FlowId?: number
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CancelBackupJob返回参数结构体
 */
export interface CancelBackupJobResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAreaRegion请求参数结构体
 */
export interface DescribeAreaRegionRequest {
  /**
   * 是否是国际站
   */
  IsInternationalSite?: boolean
}

/**
 * 慢查询记录
 */
export interface SlowQueryRecord {
  /**
   * 查询用户
   */
  OsUser?: string
  /**
   * 查询ID
   */
  InitialQueryId?: string
  /**
   * SQL语句
   */
  Sql?: string
  /**
   * 开始时间
   */
  QueryStartTime?: string
  /**
   * 执行耗时
   */
  DurationMs?: number
  /**
   * 读取行数
   */
  ReadRows?: number
  /**
   * 读取字节数
   */
  ResultRows?: number
  /**
   * 结果字节数
   */
  ResultBytes?: number
  /**
   * 内存
   */
  MemoryUsage?: number
  /**
   * 初始查询IP
   */
  InitialAddress?: string
  /**
   * 数据库名
   */
  DbName?: string
  /**
   * 是否是查询，0：否，1：查询语句
   */
  IsQuery?: number
  /**
   * ResultBytes的MB格式
   */
  ResultBytesMB?: number
  /**
   * MemoryUsage的MB表示
   */
  MemoryUsageMB?: number
  /**
   * DurationMs的秒表示
   */
  DurationSec?: number
  /**
   * 状态
   */
  State?: string
  /**
   * Catalog  Name
   */
  CatalogName?: string
  /**
   * cpu执行时间
   */
  CpuTimeMs?: number
  /**
   * 计算组
   */
  ComputeGroup?: string
}

/**
 * DescribeInstanceNodes请求参数结构体
 */
export interface DescribeInstanceNodesRequest {
  /**
   * 集群实例ID
   */
  InstanceId: string
  /**
   * 集群角色类型，默认为 "data"数据节点
   */
  NodeRole?: string
  /**
   * 分页参数，第一页为0，第二页为10
   */
  Offset?: number
  /**
   * 分页参数，分页步长，默认为10
   */
  Limit?: number
  /**
   * 展现策略，All时显示所有
   */
  DisplayPolicy?: string
}

/**
 * 桶加密状态信息
 */
export interface BucketEncryptionInfo {
  /**
   * 是否已加密
   */
  IsEncrypted?: boolean
  /**
   * 加密类型：SSE-COS/SSE-KMS/disabled
   */
  EncryptionType?: string
  /**
   * 最后操作类型：enable/disable
   */
  LastOperation?: string
  /**
   * 最后更新时间
   */
  LastUpdateTime?: string
}

/**
 * 集群计费相关信息
 */
export interface ChargeProperties {
  /**
   * 计费类型，“PREPAID” 预付费，“POSTPAID_BY_HOUR” 后付费
   */
  ChargeType?: string
  /**
   * 是否自动续费，1表示自动续费开启
   */
  RenewFlag?: number
  /**
   * 计费时间长度
   */
  TimeSpan?: number
  /**
   * 计费时间单位，“m”表示月等
   */
  TimeUnit?: string
}

/**
 * DescribeWorkloadGroup请求参数结构体
 */
export interface DescribeWorkloadGroupRequest {
  /**
   * <p>集群id</p>
   */
  InstanceId: string
}

/**
 * DescribeCoolDownBackends请求参数结构体
 */
export interface DescribeCoolDownBackendsRequest {
  /**
   * 集群id
   */
  InstanceId?: string
}

/**
 * CheckCoolDownWorkingVariableConfigCorrect请求参数结构体
 */
export interface CheckCoolDownWorkingVariableConfigCorrectRequest {
  /**
   * 集群id
   */
  InstanceId?: string
}

/**
 * 集群操作描述
 */
export interface InstanceOperation {
  /**
   * 操作名称，例如“create_instance"、“scaleout_instance”等
   */
  Name?: string
  /**
   * 操作结果，“Success"表示成功，”Fail"表示失败
   */
  Result?: string
  /**
   * 操作名称描述，例如“创建”，“修改集群名称”等
   */
  Desc?: string
  /**
   * 操作级别，例如“Critical", "Normal"等
   */
  Level?: string
  /**
   * 操作级别描述，例如“高危”，“一般”等
   */
  LevelDesc?: string
  /**
   * 操作开始时间
   */
  StartTime?: string
  /**
   * 操作结束时间
   */
  EndTime?: string
  /**
   * 操作结果描述，例如“成功”，“失败”
   */
  ResultDesc?: string
  /**
   * 操作用户ID
   */
  OperateUin?: string
  /**
   * 操作对应的jobid
   */
  JobId?: number
  /**
   * 操作明细
   */
  OperationDetail?: string
  /**
   * 计算组id
   */
  ComputerGroupId?: string
}

/**
 * 备份表信息
 */
export interface BackupTableContent {
  /**
   * 数据库
   */
  Database: string
  /**
   * 表
   */
  Table: string
  /**
   * 表总字节数
   */
  TotalBytes: number
  /**
   * 表单个副本的大小
   */
  SingleReplicaBytes?: string
  /**
   * 备份状态
   */
  BackupStatus?: number
  /**
   * 备份的错误信息
   */
  BackupErrorMsg?: string
  /**
   * 该库表是否绑定降冷策略
   */
  IsOpenCoolDown?: boolean
}

/**
 * CreateInstanceNew返回参数结构体
 */
export interface CreateInstanceNewResponse {
  /**
   * <p>流程ID</p>
   */
  FlowId?: string
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSqlApis请求参数结构体
 */
export interface DescribeSqlApisRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * GetUsers：获取用户列表；
GetDatabases：获取数据库列表；
GetTables：获取数据库表列表；
GetUserPrivilegesV2：获取用户下的权限，粒度到表级别；
DeleteUser：删除用户；
GetCatalog：获取Catalog列表；
   */
  ApiType: string
  /**
   * 用户名称
   */
  UserName?: string
  /**
   * 用户链接来自的 IP
   */
  WhiteHost?: string
  /**
   * catalog名称
   */
  Catalog?: string
  /**
   * catalog集合
   */
  Catalogs?: Array<string>
  /**
   * 数据库名
   */
  DatabaseName?: string
  /**
   * 表名
   */
  TableName?: string
  /**
   * 用户名列表
   */
  UserNames?: Array<string>
}

/**
 * ModifySecurityGroups请求参数结构体
 */
export interface ModifySecurityGroupsRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 修改前的安全组信息
   */
  OldSecurityGroupIds?: Array<string>
  /**
   * 修改后的安全组信息
   */
  ModifySecurityGroupIds?: Array<string>
}

/**
 * 增量授权（UpdateType=4）时因库/表已被物理删除而被跳过的目标，后端已自动清理其残留权限，前端需弹窗提示用户
 */
export interface SkippedPrivilegeItem {
  /**
   * <p>数据目录（catalog）名称</p>
   */
  CatalogName?: string
  /**
   * <p>库名</p>
   */
  Database?: string
  /**
   * <p>表名；库级条目被跳过时该字段为空（Go 定义带 omitempty，为空时响应里整个字段不出现）</p>
   */
  Table?: string
  /**
   * <p>跳过原因，如 table not found, maybe already dropped、database not found, maybe already dropped、existence check failed, granting  skipped this round, please retry</p>
   */
  Reason?: string
}

/**
 * CreateInstanceNew请求参数结构体
 */
export interface CreateInstanceNewRequest {
  /**
   * <p>可用区</p>
   */
  Zone: string
  /**
   * <p>FE规格</p>
   */
  FeSpec: CreateInstanceSpec
  /**
   * <p>BE规格</p>
   */
  BeSpec: CreateInstanceSpec
  /**
   * <p>是否高可用</p>
   */
  HaFlag: boolean
  /**
   * <p>用户VPCID</p>
   */
  UserVPCId: string
  /**
   * <p>用户子网ID</p>
   */
  UserSubnetId: string
  /**
   * <p>产品版本号</p>
   */
  ProductVersion: string
  /**
   * <p>付费类型</p>
   */
  ChargeProperties: ChargeProperties
  /**
   * <p>实例名字</p>
   */
  InstanceName: string
  /**
   * <p>数据库密码</p>
   */
  DorisUserPwd: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>高可用类型：<br>0：非高可用（只有1个FE，FeSpec.CreateInstanceSpec.Count=1），<br>1：读高可用（至少需部署3个FE，FeSpec.CreateInstanceSpec.Count&gt;=3，且为奇数），<br>2：读写高可用（至少需部署5个FE，FeSpec.CreateInstanceSpec.Count&gt;=5，且为奇数）。</p>
   */
  HaType?: number
  /**
   * <p>表名大小写是否敏感，0：敏感；1：不敏感，以小写进行比较；2：不敏感，表名改为以小写存储</p>
   */
  CaseSensitive?: number
  /**
   * <p>是否开启多可用区</p>
   */
  EnableMultiZones?: boolean
  /**
   * <p>开启多可用区后，用户的所有可用区和子网信息</p>
   * @deprecated
   */
  UserMultiZoneInfos?: NetworkInfo
  /**
   * <p>开启多可用区后，用户的所有可用区和子网信息</p>
   */
  UserMultiZoneInfoArr?: Array<NetworkInfo>
  /**
   * <p>是否存算分离</p>
   */
  IsSSC?: boolean
  /**
   * <p>CU数</p>
   */
  SSCCU?: number
  /**
   * <p>缓存盘大小</p>
   * @deprecated
   */
  CacheDiskSize?: string
  /**
   * <p>缓存盘大小</p>
   */
  CacheDataDiskSize?: number
  /**
   * <p>缓存盘介质，仅存算分离（IsSSC=true）时有效：CLOUD_HSSD=增强型SSD，ELASTIC_REMOTE_SSD=单副本SSD</p>
   */
  CacheDiskType?: string
  /**
   * <p>磁盘加密</p><p>默认为0不加密，1表示加密</p>
   */
  DiskEncrypt?: number
}

/**
 * UpdateCoolDown请求参数结构体
 */
export interface UpdateCoolDownRequest {
  /**
   * 集群id
   */
  InstanceId?: string
  /**
   * 是否启用 0：不启用 1：启用
   */
  Enable?: number
  /**
   * 用户存放冷热分层数据Cos桶地址
   */
  Bucket?: string
}

/**
 * 冷热分层策略
 */
export interface CoolDownPolicyInfo {
  /**
   * 策略名称
   */
  PolicyName?: string
  /**
   * cooldown_ttl
   */
  CooldownDatetime?: string
  /**
   * cooldown_datetime
   */
  CooldownTtl?: string
}

/**
 * OpenCoolDownPolicy请求参数结构体
 */
export interface OpenCoolDownPolicyRequest {
  /**
   * 实例id
   */
  InstanceId?: string
  /**
   * db名称
   */
  DatabaseName?: string
  /**
   * table名称
   */
  TableName?: string
  /**
   * 操作类型
   */
  OperationType?: string
  /**
   * 逗号分隔 需要带上db的名字 db1.tb1,db1.tb2,db2.tb1
   */
  BatchOpenCoolDownTables?: string
  /**
   * 绑定的时候用 策略名称
   */
  PolicyName?: string
  /**
   * 逗号分隔 p1,p2,p3
   */
  BatchOpenCoolDownPartitions?: string
}

/**
 * 外部doris集群的连接信息
 */
export interface DorisSourceInfo {
  /**
   * doris集群的fe的ip
   */
  Host?: string
  /**
   * doris集群的fe的端口号
   */
  Port?: number
  /**
   * doris集群的账号
   */
  User?: string
  /**
   * base64编码的doris集群对应用户的密码
   */
  Password?: string
}

/**
 * OpenCoolDown返回参数结构体
 */
export interface OpenCoolDownResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集群内节点的规格磁盘规格描述
 */
export interface AttachCBSSpec {
  /**
   * 节点磁盘类型，例如“CLOUD_SSD”\"CLOUD_PREMIUM"
   */
  DiskType?: string
  /**
   * 磁盘容量，单位G
   */
  DiskSize?: number
  /**
   * 磁盘总数
   */
  DiskCount?: number
  /**
   * 描述
   */
  DiskDesc?: string
}

/**
 * 数据库审计
 */
export interface DataBaseAuditRecord {
  /**
   * 查询用户
   */
  OsUser?: string
  /**
   * 查询ID
   */
  InitialQueryId?: string
  /**
   * SQL语句
   */
  Sql?: string
  /**
   * 开始时间
   */
  QueryStartTime?: string
  /**
   * 执行耗时
   */
  DurationMs?: number
  /**
   * 读取行数
   */
  ReadRows?: number
  /**
   * 读取字节数
   */
  ResultRows?: number
  /**
   * 结果字节数
   */
  ResultBytes?: number
  /**
   * 内存
   */
  MemoryUsage?: number
  /**
   * 初始查询IP
   */
  InitialAddress?: string
  /**
   * 数据库
   */
  DbName?: string
  /**
   * sql类型
   */
  SqlType?: string
  /**
   * catalog名称
   */
  Catalog?: string
  /**
   * 状态
   */
  State?: string
  /**
   * 是否是查询
   */
  IsQuery?: boolean
  /**
   * 计算组
   */
  ComputeGroup?: string
}

/**
 * DescribeSlowQueryRecords返回参数结构体
 */
export interface DescribeSlowQueryRecordsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 记录列表
   */
  SlowQueryRecords?: Array<SlowQueryRecord>
  /**
   * 所有数据库名
   */
  DBNameList?: Array<string>
  /**
   * 所有catalog名
   */
  CatalogNameList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 集群的配置文件的修改历史
 */
export interface ClusterConfigsHistory {
  /**
   * 计算组id
   */
  ComputeGroupId?: string
  /**
   * 配置文件名称
   */
  FileName?: string
  /**
   * 修改后的配置文件内容，base64编码
   */
  NewConfValue?: string
  /**
   * 修改前的配置文件内容，base64编码
   */
  OldConfValue?: string
  /**
   * 修改原因
   */
  Remark?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 修改子账号id
   */
  UserUin?: string
}

/**
 * KV配置
 */
export interface InstanceConfigItem {
  /**
   * key
   */
  ConfKey: string
  /**
   * value
   */
  ConfValue: string
}

/**
 * CreateBackUpSchedule请求参数结构体
 */
export interface CreateBackUpScheduleRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 操作类型 create(创建) update(编辑修改)
   */
  OperationType: string
  /**
   * 编辑时需要传
   */
  ScheduleId?: number
  /**
   * 选择的星期 逗号分隔
废弃：使用ScheduleInfo
   * @deprecated
   */
  WeekDays?: string
  /**
   * 执行小时
废弃：使用ScheduleInfo
   * @deprecated
   */
  ExecuteHour?: number
  /**
   * 备份表列表
   */
  BackUpTables?: Array<BackupTableContent>
  /**
   * 0为默认。1时是对远端的doris进行备份，不周期，一次性
   * @deprecated
   */
  BackupType?: number
  /**
   * 远端doris集群的连接信息
   * @deprecated
   */
  DorisSourceInfo?: DorisSourceInfo
  /**
   * 0为周期备份。1时是立即备份。3时是定时备份。
   */
  BackupTimeType?: number
  /**
   * 0为默认。1时是备份完成后立即恢复
   * @deprecated
   */
  RestoreType?: number
  /**
   * 0为默认。1时是提供自定义的secret连接cos
   * @deprecated
   */
  AuthType?: number
  /**
   * cos认证的信息
   * @deprecated
   */
  CosSourceInfo?: CosSourceInfo
  /**
   * 调度任务名
   */
  ScheduleName?: string
  /**
   * 调度信息
   */
  ScheduleInfo?: ScheduleInfo
  /**
   * 更新任务状态：
3-暂停,
2-删除,
1-启动
   */
  UpdateStatus?: number
  /**
   * 当前任务的cos桶信息
   */
  CosBucket?: string
  /**
   * 快照保留策略
   */
  SnapshotRemainPolicy?: SnapshotRemainPolicy
  /**
   * 备份数据所在地域，当前地域应该为空
   */
  DataRemoteRegion?: string
  /**
   * 托管桶类型：standard-标准，maz-多可用区
   */
  BucketType?: string
  /**
   * 是否开启安全锁：0-未开启，1-开启
   */
  EnableSecurityLock?: number
  /**
   * 宽限期（天数）
   */
  GracePeriod?: number
}

/**
 * ActionAlterUser返回参数结构体
 */
export interface ActionAlterUserResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份实例中关于cos的信息
 */
export interface BackupCosInfo {
  /**
   * 备份文件所在的cos桶
   */
  CosBucket?: string
  /**
   * 备份文件所在的完整cos路径
   */
  CosPath?: string
  /**
   * 备份文件名称
   */
  SnapShotPath?: string
  /**
   * cos桶所在地域
   */
  Region?: string
}

/**
 * DescribeClusterConfigsHistory请求参数结构体
 */
export interface DescribeClusterConfigsHistoryRequest {
  /**
   * 集群id名称
   */
  InstanceId: string
  /**
   * 分页参数，第一页为0，第二页为10
   */
  Offset: number
  /**
   * 分页参数，分页步长，默认为10
   */
  Limit: number
  /**
   * 配置修改历史的时间范围开始
   */
  StartTime: string
  /**
   * 配置修改历史的时间范围结束
   */
  EndTime: string
  /**
   * 需要查询的配置文件名称数组，如果为空则查询全部历史记录。目前支持的配置文件名称有：
apache_hdfs_broker.conf、be.conf、fe.conf、core-site.xml、hdfs-site.xml、odbcinst.ini
   */
  ConfigFileNames?: Array<string>
  /**
   * 需要查询的计算组列表
   */
  ComputeGroupIds?: Array<string>
}

/**
 * CreateWorkloadGroup请求参数结构体
 */
export interface CreateWorkloadGroupRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 资源组配置
   */
  WorkloadGroup?: WorkloadGroupConfig
}

/**
 * DescribeInstanceNodesInfo请求参数结构体
 */
export interface DescribeInstanceNodesInfoRequest {
  /**
   * 集群id
   */
  InstanceID: string
}

/**
 * DescribeInstancesHealthState返回参数结构体
 */
export interface DescribeInstancesHealthStateResponse {
  /**
   * base64编码后的数据，包含了集群的健康信息
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSlowQueryRecords请求参数结构体
 */
export interface DescribeSlowQueryRecordsRequest {
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 慢查询时间
   */
  QueryDurationMs: number
  /**
   * 开始时间
   */
  StartTime: string
  /**
   * 结束时间
   */
  EndTime: string
  /**
   * 分页
   */
  PageSize: number
  /**
   * 分页
   */
  PageNum: number
  /**
   * 排序参数
   */
  DurationMs?: string
  /**
   * 数据库名称
   */
  DbName?: Array<string>
  /**
   * 是否是查询，0：否， 1：是
   */
  IsQuery?: number
  /**
   * catalog名称
   */
  CatalogName?: Array<string>
  /**
   * sql名
   */
  Sql?: string
  /**
   * ReadRows排序字段
   */
  ReadRows?: string
  /**
   * ResultBytes排序字段
   */
  ResultBytes?: string
  /**
   * MemoryUsage排序字段
   */
  MemoryUsage?: string
  /**
   * 排序字段
   */
  SortField?: string
  /**
   * 排序方式
   */
  SortOrder?: string
  /**
   * user
   */
  UserName?: string
  /**
   * 计算组列表
   */
  ComputeGroups?: Array<string>
}

/**
 * DescribeInstanceNodesRole返回参数结构体
 */
export interface DescribeInstanceNodesRoleResponse {
  /**
   * 错误码
   */
  ErrorMsg?: string
  /**
   * 节点总数
   */
  TotalCount?: number
  /**
   * 无
   */
  NodeInfos?: Array<NodeInfos>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyInstance返回参数结构体
 */
export interface DestroyInstanceResponse {
  /**
   * 流程ID
   */
  FlowId?: string
  /**
   * 集群ID
   */
  InstanceId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResizeDisk请求参数结构体
 */
export interface ResizeDiskRequest {
  /**
   * 集群ID
   */
  InstanceId: string
  /**
   * 角色（MATER/CORE），MASTER 对应 FE，CORE对应BE
   */
  Type: string
  /**
   * 云盘大小
   */
  DiskSize: number
}

/**
 * ModifyWorkloadGroupStatus请求参数结构体
 */
export interface ModifyWorkloadGroupStatusRequest {
  /**
   * <p>集群id</p>
   */
  InstanceId: string
  /**
   * <p>是否开启资源组：open-开启、close-关闭</p>
   */
  OperationType?: string
  /**
   * <p>rolling_restart滚动\restart立即，存算分离开通时的Pod重建方式，默认滚动</p>
   */
  RestartType?: string
}

/**
 * 实例可升级的内核版本信息及预约升级信息。
 */
export interface KernelUpgradeInfo {
  /**
   * <p>目标内核版本号</p>
   */
  TargetVersion?: string
  /**
   * <p>目标内核完整构建版本号</p>
   */
  TargetBuildVersion?: string
  /**
   * <p>内核版本升级内容说明</p>
   */
  UpgradeContent?: string
  /**
   * <p>升级风险提示</p>
   */
  RiskNotice?: string
  /**
   * <p>待执行的预约升级任务 ID</p>
   */
  TaskId?: number
  /**
   * <p>预约升级时间，格式为 YYYY-MM-DD HH:mm:ss</p>
   */
  ExecuteTime?: string
}

/**
 * CreateCoolDownPolicy请求参数结构体
 */
export interface CreateCoolDownPolicyRequest {
  /**
   * 集群id
   */
  InstanceId?: string
  /**
   * 策略名称
   */
  PolicyName?: string
  /**
   * cooldown_ttl
   */
  CoolDownTtl?: string
  /**
   * cooldown_datetime
   */
  CoolDownDatetime?: string
}

/**
 * DescribeSqlApis返回参数结构体
 */
export interface DescribeSqlApisResponse {
  /**
   * 返回的查询数据，大部分情况是list，也可能是bool
   */
  ReturnData?: string
  /**
   * 错误消息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyInstance请求参数结构体
 */
export interface ModifyInstanceRequest {
  /**
   * 实例Id
   */
  InstanceId: string
  /**
   * 新修改的实例名称
   */
  InstanceName: string
}

/**
 * DescribeSpec返回参数结构体
 */
export interface DescribeSpecResponse {
  /**
   * fe节点规格描述
   */
  MasterSpec?: Array<ResourceSpec>
  /**
   * be节点规格描述
   */
  CoreSpec?: Array<ResourceSpec>
  /**
   * 云盘列表
   */
  AttachCBSSpec?: Array<DiskSpec>
  /**
   * cn节点列表
   */
  CNSpec?: Array<ResourceSpec>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyInstanceKeyValConfigs返回参数结构体
 */
export interface ModifyInstanceKeyValConfigsResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * ID
   */
  FlowId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackUpSchedules返回参数结构体
 */
export interface DescribeBackUpSchedulesResponse {
  /**
   * <p>备份是否开启</p>
   */
  BackUpOpened?: boolean
  /**
   * <p>备份桶</p>
   */
  CosBucketName?: string
  /**
   * <p>备份的状态</p>
   */
  BackUpStatus?: number
  /**
   * <p>备份、迁移任务信息</p>
   */
  BackupScheduleInfos?: Array<BackupScheduleInfo>
  /**
   * <p>当前系统时间</p>
   */
  CurrentTime?: string
  /**
   * <p>桶加密状态信息</p>
   */
  BucketEncryption?: BucketEncryptionInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackUpTables返回参数结构体
 */
export interface DescribeBackUpTablesResponse {
  /**
   * 可备份表列表
   */
  AvailableTables?: Array<BackupTableContent>
  /**
   * msg
   */
  Msg?: string
  /**
   * 未知version
   */
  IsUnknownVersion?: boolean
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseAuditRecords返回参数结构体
 */
export interface DescribeDatabaseAuditRecordsResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 记录列表
   */
  SlowQueryRecords?: DataBaseAuditRecord
  /**
   * 记录列表
   */
  Records?: Array<DataBaseAuditRecord>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例节点描述信息
 */
export interface InstanceNode {
  /**
   * IP地址
   */
  Ip?: string
  /**
   * 机型，如 S1
   */
  Spec?: string
  /**
   * cpu核数
   */
  Core?: number
  /**
   * 内存大小
   */
  Memory?: number
  /**
   * 磁盘类型
   */
  DiskType?: string
  /**
   * 磁盘大小
   */
  DiskSize?: number
  /**
   * 所属clickhouse cluster名称
   */
  Role?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * rip
   */
  Rip?: string
  /**
   * FE节点角色
   */
  FeRole?: string
  /**
   * UUID
   */
  UUID?: string
  /**
   * 可用区
   */
  Zone?: string
  /**
   * 虚拟可用区
   */
  VirtualZone?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 计算组ID
   */
  ComputeGroupId?: string
}

/**
 * ModifyCoolDownPolicy返回参数结构体
 */
export interface ModifyCoolDownPolicyResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstancesHealthState请求参数结构体
 */
export interface DescribeInstancesHealthStateRequest {
  /**
   * 集群Id
   * @deprecated
   */
  InstanceID?: string
  /**
   * 为空：代表当前appId下所有集群 或者  某个集群Id
   */
  Input?: string
}

/**
 * NodeInfo
 */
export interface NodeInfo {
  /**
   * 用户IP
   */
  Ip?: string
  /**
   * 节点状态
   */
  Status?: number
  /**
   * 节点角色名
   */
  NodeName?: string
  /**
   * 组件名
   */
  ComponentName?: string
  /**
   * 节点角色
   */
  NodeRole?: string
  /**
   * 节点上次重启的时间
   */
  LastRestartTime?: string
  /**
   * 节点所在可用区
   */
  Zone?: string
  /**
   * Id
   */
  Id?: string
  /**
   * RIP
   */
  RIp?: string
  /**
   * 计算组ID
   */
  ComputeGroupId?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 虚拟可用区
   */
  VirtualZone?: string
  /**
   * 是否有fdb
   */
  HasFDB?: boolean
}

/**
 * 前端规则描述
 */
export interface FrontEndRule {
  /**
   * id序列
   */
  ID?: number
  /**
   * 规则名称
   */
  Name?: string
  /**
   * 详细规则
   */
  Rule?: string
}

/**
 * RestartClusterForConfigs返回参数结构体
 */
export interface RestartClusterForConfigsResponse {
  /**
   * <p>流程相关信息</p>
   */
  FlowId?: number
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例描述信息
 */
export interface InstanceInfo {
  /**
   * <p>集群实例ID, &quot;cdwdoris-xxxx&quot; 字符串类型</p>
   */
  InstanceId?: string
  /**
   * <p>集群实例名称</p>
   */
  InstanceName?: string
  /**
   * <p>状态,<br>Init  创建中<br>Serving   运行中<br>Isolated   已隔离<br>Changing  变更中</p>
   */
  Status?: string
  /**
   * <p>版本</p>
   */
  Version?: string
  /**
   * <p>地域, ap-guangzhou</p>
   */
  Region?: string
  /**
   * <p>可用区， ap-guangzhou-3</p>
   */
  Zone?: string
  /**
   * <p>私有网络名称</p>
   */
  VpcId?: string
  /**
   * <p>子网名称</p>
   */
  SubnetId?: string
  /**
   * <p>付费类型，&quot;hour&quot;, &quot;prepay&quot;</p>
   */
  PayMode?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>数据节点描述信息</p>
   */
  MasterSummary?: NodesSummary
  /**
   * <p>zookeeper节点描述信息</p>
   */
  CoreSummary?: NodesSummary
  /**
   * <p>高可用，&quot;true&quot; &quot;false&quot;</p>
   */
  HA?: string
  /**
   * <p>高可用类型：<br>0：非高可用<br>1：读高可用<br>2：读写高可用。</p>
   */
  HaType?: number
  /**
   * <p>访问地址，例如 &quot;10.0.0.1:9000&quot;</p>
   */
  AccessInfo?: string
  /**
   * <p>记录ID，数值型</p>
   */
  Id?: number
  /**
   * <p>regionId, 表示地域</p>
   */
  RegionId?: number
  /**
   * <p>可用区说明，例如 &quot;广州三区&quot;</p>
   */
  ZoneDesc?: string
  /**
   * <p>错误流程说明信息</p>
   */
  FlowMsg?: string
  /**
   * <p>状态描述，例如“运行中”等</p>
   */
  StatusDesc?: string
  /**
   * <p>自动续费标记</p>
   */
  RenewFlag?: boolean
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>监控信息</p>
   */
  Monitor?: string
  /**
   * <p>是否开通日志</p>
   */
  HasClsTopic?: boolean
  /**
   * <p>日志主题ID</p>
   */
  ClsTopicId?: string
  /**
   * <p>日志集ID</p>
   */
  ClsLogSetId?: string
  /**
   * <p>是否支持xml配置管理</p>
   */
  EnableXMLConfig?: number
  /**
   * <p>区域</p>
   */
  RegionDesc?: string
  /**
   * <p>弹性网卡地址</p>
   */
  Eip?: string
  /**
   * <p>冷热分层系数</p>
   */
  CosMoveFactor?: number
  /**
   * <p>external/local/yunti</p>
   */
  Kind?: string
  /**
   * <p>cos桶</p>
   */
  CosBucketName?: string
  /**
   * <p>cbs</p>
   */
  CanAttachCbs?: boolean
  /**
   * <p>小版本</p>
   */
  BuildVersion?: string
  /**
   * <p>组件信息<br>注：这里返回类型实际为map[string]struct类型，并非显示的string类型，可以参考“示例值”进行数据的解析。</p>
   */
  Components?: string
  /**
   * <p>判断审计日志表是否有catalog字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  IfExistCatalog?: number
  /**
   * <p>页面特性，用于前端屏蔽一些页面入口</p>
   */
  Characteristic?: Array<string>
  /**
   * <p>超时时间 单位s</p>
   */
  RestartTimeout?: string
  /**
   * <p>内核优雅重启超时时间，如果为-1说明未设置</p>
   */
  GraceShutdownWaitSeconds?: string
  /**
   * <p>表名大小写是否敏感，0：敏感；1：不敏感，以小写进行比较；2：不敏感，表名改为以小写存储</p>
   */
  CaseSensitive?: number
  /**
   * <p>用户是否可以绑定安全组</p>
   */
  IsWhiteSGs?: boolean
  /**
   * <p>已绑定的安全组信息</p>
   */
  BindSGs?: Array<string>
  /**
   * <p>是否为多可用区</p>
   */
  EnableMultiZones?: boolean
  /**
   * <p>用户可用区和子网信息</p>
   */
  UserNetworkInfos?: string
  /**
   * <p>是否启用冷热分层。0：未开启 1：已开启</p>
   */
  EnableCoolDown?: number
  /**
   * <p>冷热分层使用COS桶</p>
   */
  CoolDownBucket?: string
  /**
   * <p>实例扩展信息</p>
   */
  Details?: InstanceDetail
  /**
   * <p>是否启用DLC 0:关闭 1:开启</p>
   */
  EnableDlc?: number
  /**
   * <p>账户类型 0:普通用户 1:CAM用户</p>
   */
  AccountType?: number
  /**
   * <p>监控模式 0: 老监控 1：新监控</p>
   */
  MonitorMode?: number
  /**
   * <p>cn节点信息</p>
   */
  CNSummary?: NodesSummary
  /**
   * <p>计算组个数</p>
   */
  ComputeGroupCount?: number
  /**
   * <p>存算分离cos存储数据</p>
   */
  CosStorageSize?: number
  /**
   * <p>存算分离的指标 当是true 不支持新建计算组</p>
   */
  IsMasterNonVM?: boolean
  /**
   * <p>Cos容量包大小</p>
   */
  CosPkgCapacity?: number
  /**
   * <p>集群是否使用托管桶</p>
   */
  UseManagedBucket?: boolean
  /**
   * <p>集群类型</p>
   */
  InstanceType?: string
  /**
   * <p>对应主集群</p>
   */
  MasterInstance?: string
  /**
   * <p>对应备集群</p>
   */
  SlaveInstances?: Array<string>
  /**
   * <p>ccr服务部署节点ip</p>
   */
  SyncerIp?: string
  /**
   * <p>是否支持sql convertor</p>
   */
  EnableSqlConv?: number
  /**
   * <p>集群时区，默认+08:00</p>
   */
  TimeZone?: string
  /**
   * <p>缓存盘介质：任一计算组为单副本SSD即ELASTIC_REMOTE_SSD（不支持变配多可用区部署等），否则为默认计算组介质；非存算分离为空</p>
   */
  CacheDiskType?: string
  /**
   * <p>SSL指纹</p>
   */
  SslFingerprint?: string
  /**
   * <p>SSL过期时间</p>
   */
  SslExpireTime?: string
  /**
   * <p>SSL证书来源</p>
   */
  SslCertSource?: string
  /**
   * <p>内核升级信息</p>
   */
  KernelUpgradeInfo?: KernelUpgradeInfo
  /**
   * <p>集群是否开启内表 Ranger 鉴权</p>
   */
  RangerDorisEnabled?: boolean
}

/**
 * DescribeUserBindWorkloadGroup请求参数结构体
 */
export interface DescribeUserBindWorkloadGroupRequest {
  /**
   * 集群id
   */
  InstanceId?: string
}

/**
 * ScaleUpInstance请求参数结构体
 */
export interface ScaleUpInstanceRequest {
  /**
   * 集群ID
   */
  InstanceId: string
  /**
   * 节点规格
   */
  SpecName: string
  /**
   * 角色（MASTER/CORE），MASTER 对应 FE，CORE对应BE
   */
  Type: string
  /**
   * 前端鉴权使用，后端API调用传false，传true不会执行变配
   */
  CheckAuth?: boolean
  /**
   * 是否滚动重启
   */
  RollingRestart?: boolean
}

/**
 * DescribeInstances请求参数结构体
 */
export interface DescribeInstancesRequest {
  /**
   * 搜索的集群id名称
   */
  SearchInstanceId?: string
  /**
   * 搜索的集群name
   */
  SearchInstanceName?: string
  /**
   * 分页参数，第一页为0，第二页为10
   */
  Offset?: number
  /**
   * 分页参数，分页步长，默认为10
   */
  Limit?: number
  /**
   * 搜索标签列表，没匹配到则不过滤集群列表
   */
  SearchTags?: Array<SearchTags>
  /**
   * 0 : 存算一体,1：存算分离,2:ALL
   */
  InstanceType?: number
}

/**
 * DescribeBackUpSchedules请求参数结构体
 */
export interface DescribeBackUpSchedulesRequest {
  /**
   * <p>任务类型<br>0-不限制，或使用TypeFilters过滤；<br>1-备份恢复（包括周期备份和一次性备份）；<br>2-数据迁移（包括跨集群迁移和cos迁移）</p>
   */
  ApplicationType?: number
  /**
   * <p>创建人过滤器</p>
   */
  UsersFilters?: Array<string>
  /**
   * <p>任务类型过滤器。<br>0-周期；<br>1-一次性；<br>2-数据迁移(即3和4的合集)；<br>3-远端集群迁移；<br>4-COS迁移</p>
   */
  TypeFilters?: Array<number | bigint>
  /**
   * <p>任务状态过滤器</p>
   */
  StatusFilters?: Array<number | bigint>
  /**
   * <p>排序：<br>DESC-降序<br>ASC-升序</p>
   */
  OrderType?: string
  /**
   * <p>任务名过滤器</p>
   */
  ScheduleNameFilters?: string
  /**
   * <p>分页大小</p>
   */
  PageSize?: number
  /**
   * <p>页号</p>
   */
  PageNum?: number
  /**
   * <p>0-未加密；1-已加密</p>
   */
  EncryptionFilters?: Array<number | bigint>
  /**
   * <p>调度任务id过滤</p>
   */
  ScheduleId?: number
}

/**
 * DescribeClusterConfigs请求参数结构体
 */
export interface DescribeClusterConfigsRequest {
  /**
   * 集群实例ID
   */
  InstanceId: string
  /**
   *  0 公有云查询；1青鹅查询，青鹅查询显示所有需要展示的
   */
  ConfigType?: number
  /**
   * 模糊搜索关键字文件
   */
  FileName?: string
  /**
   * 0集群维度 1节点维度 2启动脚本 3计算组维度
   */
  ClusterConfigType?: number
  /**
   * eth0的ip地址
   */
  IPAddress?: string
  /**
   * 计算组id
   */
  ComputeGroupId?: string
}

/**
 * CreateCoolDownPolicy返回参数结构体
 */
export interface CreateCoolDownPolicyResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份快照保留策略
 */
export interface SnapshotRemainPolicy {
  /**
   * 0-不主动删除；1-超过指定时间周期自动删除；2-保留指定数据快照
   */
  Type?: number
  /**
   * 保留快照的时间
   */
  RemainDays?: number
  /**
   * 保留最新快照的数量
   */
  RemainLatestNum?: number
  /**
   * 天数单位
0：天
1：季度
2：年
   */
  RemainDaysUnit?: number
}

/**
 * ModifyWorkloadGroup返回参数结构体
 */
export interface ModifyWorkloadGroupResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRestoreTaskDetail请求参数结构体
 */
export interface DescribeRestoreTaskDetailRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 任务id
   */
  BackUpJobId: number
}

/**
 * CreateBackUpSchedule返回参数结构体
 */
export interface CreateBackUpScheduleResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyNodeStatus返回参数结构体
 */
export interface ModifyNodeStatusResponse {
  /**
   * 流程相关信息
   */
  FlowId?: number
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstance返回参数结构体
 */
export interface DescribeInstanceResponse {
  /**
   * 实例描述信息
   */
  InstanceInfo?: InstanceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackUpJob返回参数结构体
 */
export interface DescribeBackUpJobResponse {
  /**
   * <p>任务列表</p>
   */
  BackUpJobs?: Array<BackUpJobDisplay>
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>当前时间</p>
   */
  CurrentTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestartClusterForNode请求参数结构体
 */
export interface RestartClusterForNodeRequest {
  /**
   * <p>集群ID，例如cdwch-xxxx</p>
   */
  InstanceId: string
  /**
   * <p>配置文件名称</p>
   */
  ConfigName: string
  /**
   * <p>每次重启的批次</p>
   */
  BatchSize?: number
  /**
   * <p>重启节点</p>
   */
  NodeList?: Array<string>
  /**
   * <p>false表示非滚动重启，true表示滚动重启</p>
   */
  RollingRestart?: boolean
  /**
   * <p>滚动重启摘流等待时间，支持60、120、180秒，默认60秒</p>
   */
  GracefulWaitingTime?: number
}

/**
 * 备份任务的进度详情
 */
export interface BackupStatus {
  /**
   * 备份任务id
   */
  JobId?: number
  /**
   * 快照名称
   */
  SnapshotName?: string
  /**
   * 库名
   */
  DbName?: string
  /**
   * 状态
   */
  State?: string
  /**
   * 备份对象
   */
  BackupObjects?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 快照结束时间
   */
  SnapshotFinishedTime?: string
  /**
   * 上传结束时间
   */
  UploadFinishedTime?: string
  /**
   * 结束时间
   */
  FinishedTime?: string
  /**
   * 未完成任务
   */
  UnfinishedTasks?: string
  /**
   * 进度
   */
  Progress?: string
  /**
   * 错误信息
   */
  TaskErrMsg?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 超时信息
   */
  Timeout?: number
  /**
   * 备份实例id
   */
  BackupJobId?: number
  /**
   * 实例对应Snapshot的id
   */
  TaskId?: number
  /**
   * 上传大小
   */
  UploadBytes?: number
}

/**
 * 列表页搜索的标记列表
 */
export interface SearchTags {
  /**
   * 标签的键
   */
  TagKey?: string
  /**
   * 标签的值
   */
  TagValue?: string
  /**
   * 1表示只输入标签的键，没有输入值；非1则表示输入键时且输入值
   */
  AllValue?: number
}

/**
 * 新增或是修改用户
 */
export interface UserInfo {
  /**
   * 集群实例id
   */
  InstanceId: string
  /**
   * 用户名
   */
  UserName: string
  /**
   * base64加密后的密码
   */
  PassWord: string
  /**
   * 用户链接来自的 IP地址
   */
  WhiteHost?: string
  /**
   * 修改前用户链接来自的 IP
   */
  OldWhiteHost?: string
  /**
   * 描述
   */
  Describe?: string
  /**
   * 旧密码
   */
  OldPwd?: string
  /**
   * 绑定的子用户uin
   */
  CamUin?: string
  /**
   * ranger group id列表
   */
  CamRangerGroupIds?: Array<number | bigint>
  /**
   * 0: 灵活场景 1: 固定场景
   */
  ComputeGroupType?: number
}

/**
 * DescribeInstanceUsedSubnets请求参数结构体
 */
export interface DescribeInstanceUsedSubnetsRequest {
  /**
   * 集群id
   */
  InstanceId: string
}

/**
 * DescribeDatabaseAuditRecords请求参数结构体
 */
export interface DescribeDatabaseAuditRecordsRequest {
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 开始时间
   */
  StartTime: string
  /**
   * 结束时间
   */
  EndTime: string
  /**
   * 分页
   */
  PageSize: number
  /**
   * 分页
   */
  PageNum: number
  /**
   * 排序参数
   */
  OrderType?: string
  /**
   * 用户
   */
  User?: string
  /**
   * 数据库
   */
  DbName?: string
  /**
   * sql类型
   */
  SqlType?: string
  /**
   * sql语句
   */
  Sql?: string
  /**
   * 用户 （多选）
   */
  Users?: Array<string>
  /**
   * 数据库 （多选）
   */
  DbNames?: Array<string>
  /**
   * sql类型 （多选）
   */
  SqlTypes?: Array<string>
  /**
   * catalog名称（多选）
   */
  Catalogs?: Array<string>
  /**
   * 是否是查询
   */
  IsQuery?: Array<boolean>
  /**
   * 计算组列表
   */
  ComputeGroups?: Array<string>
}

/**
 * DescribeBackUpJobDetail返回参数结构体
 */
export interface DescribeBackUpJobDetailResponse {
  /**
   * 备份表详情
   */
  TableContents?: Array<BackupTableContent>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 是否是未知版本
   */
  IsUnknownVersion?: boolean
  /**
   * 返回对象用字符串表示
   */
  Msg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackUpJobDetail请求参数结构体
 */
export interface DescribeBackUpJobDetailRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 任务id
   */
  BackUpJobId: number
}

/**
 * DescribeCoolDownBackends返回参数结构体
 */
export interface DescribeCoolDownBackendsResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 节点信息列表
   */
  List?: Array<CoolDownBackend>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCoolDownPolicies返回参数结构体
 */
export interface DescribeCoolDownPoliciesResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 冷热分层策略列表
   */
  List?: Array<CoolDownPolicyInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableList请求参数结构体
 */
export interface DescribeTableListRequest {
  /**
   * 资源ID，建表所用的TCHouse-D资源ID。
   */
  InstanceId: string
  /**
   * 需要获取表列表的库
   */
  DbName: string
  /**
   * 使用该用户进行操作，该用户需要有对应的权限。如果该TCHouse-D集群使用CAM用户注册内核账户，则不需要填写
   */
  UserName?: string
  /**
   * 用户对应的密码。如果该TCHouse-D集群使用CAM用户注册内核账户，则不需要填写
   */
  PassWord?: string
  /**
   * 查询库所在的数据源，不填则默认为内部数据源（internal）。
   */
  CatalogName?: string
}

/**
 * DescribeWorkloadGroup返回参数结构体
 */
export interface DescribeWorkloadGroupResponse {
  /**
   * <p>资源组信息</p>
   */
  WorkloadGroups?: Array<WorkloadGroupConfig>
  /**
   * <p>是否开启资源组：开启-open、关闭-close</p>
   */
  Status?: string
  /**
   * <p>是否需要重建</p>
   */
  NeedPodRebuild?: boolean
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * <p>是否开启监控，0：未开启，1：开启</p>
   */
  MonitorStatus?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 冷热分层Table数据信息
 */
export interface CoolDownTableDataInfo {
  /**
   * 列：DatabaseName
   */
  DatabaseName?: string
  /**
   * 列：TableName
   */
  TableName?: string
  /**
   * 列：Size
   */
  Size?: string
  /**
   * 列：RemoteSize
   */
  RemoteSize?: string
}

/**
 * ModifySecurityGroups返回参数结构体
 */
export interface ModifySecurityGroupsResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSpec请求参数结构体
 */
export interface DescribeSpecRequest {
  /**
   * 地域信息，例如"ap-guangzhou-1"
   */
  Zone: string
  /**
   * 计费类型，PREPAID 包年包月，POSTPAID_BY_HOUR 按量计费
   */
  PayMode?: string
  /**
   * 多可用区
   */
  Zones?: Array<string>
  /**
   * 机型名称
   */
  SpecName?: string
  /**
   * 是否存算分离
   */
  IsSSC?: boolean
}

/**
 * 冷热分层backend节点信息
 */
export interface CoolDownBackend {
  /**
   * 字段：Host
   */
  Host?: string
  /**
   * 字段：DataUsedCapacity
   */
  DataUsedCapacity?: string
  /**
   * 字段：TotalCapacity
   */
  TotalCapacity?: string
  /**
   * 字段：RemoteUsedCapacity
   */
  RemoteUsedCapacity?: string
}

/**
 * DescribeBackUpTaskDetail返回参数结构体
 */
export interface DescribeBackUpTaskDetailResponse {
  /**
   * 备份任务进度详情
   */
  BackupStatus?: Array<BackupStatus>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OpenCoolDownPolicy返回参数结构体
 */
export interface OpenCoolDownPolicyResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 返回信息
   */
  QueryDocument?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReduceInstance请求参数结构体
 */
export interface ReduceInstanceRequest {
  /**
   * 集群ID
   */
  InstanceId: string
  /**
   * 节点列表
   */
  DelHosts: Array<string>
  /**
   * 角色（MATER/CORE），MASTER 对应 FE，CORE对应BE
   */
  Type: string
  /**
   * 缩容后集群高可用类型：0：非高可用，1：读高可用，2：读写高可用。
   */
  HaType: number
  /**
   * 前端鉴权使用
   */
  CheckAuth?: boolean
}

/**
 * DeleteWorkloadGroup返回参数结构体
 */
export interface DeleteWorkloadGroupResponse {
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Instance表detail字段
 */
export interface InstanceDetail {
  /**
   * 告警策略是否可用
   */
  EnableAlarmStrategy?: boolean
}

/**
 * DescribeCoolDownTableData返回参数结构体
 */
export interface DescribeCoolDownTableDataResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 冷热分层Table数据列表
   */
  List?: Array<CoolDownTableDataInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestartClusterForConfigs请求参数结构体
 */
export interface RestartClusterForConfigsRequest {
  /**
   * <p>集群ID，例如cdwch-xxxx</p>
   */
  InstanceId: string
  /**
   * <p>配置文件名称</p>
   */
  ConfigName: string
  /**
   * <p>grace_restart为优雅滚动重启 不填默认立刻重启</p>
   */
  OperationType?: string
  /**
   * <p>滚动重启摘流等待时间，支持60、120、180秒，默认60秒</p>
   */
  GracefulWaitingTime?: number
}

/**
 * 可用区的地域大类描述
 */
export interface RegionAreaInfo {
  /**
   * 大类地域信息，如"south_china", "east_china"等
   */
  Name: string
  /**
   * 对应Name的描述，例如“华南地区”，“华东地区”等
   */
  Desc: string
  /**
   * 具体地域列表1
   */
  Regions: Array<RegionInfo>
}

/**
 * ModifyWorkloadGroupStatus返回参数结构体
 */
export interface ModifyWorkloadGroupStatusResponse {
  /**
   * <p>错误信息</p>
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 配置文件修改信息
 */
export interface ConfigSubmitContext {
  /**
   * 配置文件名称
   */
  FileName: string
  /**
   * 配置文件新内容，base64编码
   */
  NewConfValue: string
  /**
   * 配置文件旧内容，base64编码
   */
  OldConfValue?: string
  /**
   * 文件路径
   */
  FilePath?: string
}

/**
 * 地域描述信息
 */
export interface RegionInfo {
  /**
   * 地域名称，例如“ap-guangzhou"
   */
  Name?: string
  /**
   * 地域描述，例如"广州”
   */
  Desc?: string
  /**
   * 地域唯一标记
   */
  RegionId?: number
  /**
   * 地域下所有可用区列表
   */
  Zones?: Array<ZoneInfo>
  /**
   * 该地域下集群数目
   */
  Count?: number
  /**
   * 0代表是国际站 1代表不是
   */
  IsInternationalSite?: number
  /**
   * 桶
   */
  Bucket?: string
  /**
   * 存算分离集群数
   */
  SSCCount?: number
  /**
   * 是否开通存算分离
   */
  EnableSSC?: boolean
}

/**
 * CreateWorkloadGroup返回参数结构体
 */
export interface CreateWorkloadGroupResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInstanceState返回参数结构体
 */
export interface DescribeInstanceStateResponse {
  /**
   * 集群状态 
 Init  创建中 
Serving   运行中 
Isolated   已隔离 
Changing  变更中
   */
  InstanceState?: string
  /**
   * 集群操作创建时间
   */
  FlowCreateTime?: string
  /**
   * 集群操作名称
   */
  FlowName?: string
  /**
   * 集群操作进度
   */
  FlowProgress?: number
  /**
   * 集群状态描述，例如：运行中
   */
  InstanceStateDesc?: string
  /**
   * 集群流程错误信息，例如：“创建失败，资源不足”
   */
  FlowMsg?: string
  /**
   * 流程ProcessId
   */
  ProcessId?: string
  /**
   * Job名称
   */
  JobName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCoolDownPolicies请求参数结构体
 */
export interface DescribeCoolDownPoliciesRequest {
  /**
   * 集群id
   */
  InstanceId?: string
}

/**
 * 资源规格描述信息
 */
export interface ResourceSpec {
  /**
   * <p>规格名称，例如“SCH1&quot;</p>
   */
  Name?: string
  /**
   * <p>cpu核数</p>
   */
  Cpu?: number
  /**
   * <p>内存大小，单位G</p>
   */
  Mem?: number
  /**
   * <p>分类标记，STANDARD/BIGDATA/HIGHIO分别表示标准型/大数据型/高IO</p>
   */
  Type?: string
  /**
   * <p>系统盘描述信息</p>
   */
  SystemDisk?: DiskSpec
  /**
   * <p>数据盘描述信息</p>
   */
  DataDisk?: DiskSpec
  /**
   * <p>最大节点数目限制</p>
   */
  MaxNodeSize?: number
  /**
   * <p>是否可用，false代表售罄</p>
   */
  Available?: boolean
  /**
   * <p>规格描述信息</p>
   */
  ComputeSpecDesc?: string
  /**
   * <p>cvm库存</p>
   */
  InstanceQuota?: number
  /**
   * <p>计算组ID自定义后缀。1到8位小写字母、数字或连字符，首尾须为字母或数字；不传则随机生成8位后缀。最终计算组ID格式为实例ID-后缀，同时作为内核计算组名</p>
   */
  ComputeGroupSuffix?: string
}

/**
 * ModifyClusterConfigs返回参数结构体
 */
export interface ModifyClusterConfigsResponse {
  /**
   * 流程相关信息
   */
  FlowId?: number
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 恢复任务信息
 */
export interface RestoreStatus {
  /**
   * 恢复任务id
   */
  JobId?: number
  /**
   * 恢复任务标签
   */
  Label?: string
  /**
   * 恢复任务时间戳
   */
  Timestamp?: string
  /**
   * 恢复任务所在库
   */
  DbName?: string
  /**
   * 恢复任务状态
   */
  State?: string
  /**
   * 恢复时是否允许导入
   */
  AllowLoad?: boolean
  /**
   * 副本数
   */
  ReplicationNum?: string
  /**
   * 副本数
   */
  ReplicaAllocation?: string
  /**
   * 恢复对象
   */
  RestoreObjects?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 元数据准备时间
   */
  MetaPreparedTime?: string
  /**
   * 快照结束时间
   */
  SnapshotFinishedTime?: string
  /**
   * 下载结束时间
   */
  DownloadFinishedTime?: string
  /**
   * 结束时间
   */
  FinishedTime?: string
  /**
   * 未完成任务
   */
  UnfinishedTasks?: string
  /**
   * 进度
   */
  Progress?: string
  /**
   * 错误信息
   */
  TaskErrMsg?: string
  /**
   * 状态
   */
  Status?: string
  /**
   * 作业超时时间
   */
  Timeout?: number
  /**
   * 是否保持源表中的副本数
   */
  ReserveReplica?: boolean
  /**
   * 是否保持源表中的动态分区
   */
  ReserveDynamicPartitionEnable?: boolean
  /**
   * 备份实例id
   */
  BackupJobId?: number
  /**
   * 实例对应snapshot的id
   */
  TaskId?: number
  /**
   * 恢复任务id
   */
  ID?: number
}

/**
 * DeleteBackUpData返回参数结构体
 */
export interface DeleteBackUpDataResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyInstanceKeyValConfigs请求参数结构体
 */
export interface ModifyInstanceKeyValConfigsRequest {
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 文件名称
   */
  FileName: string
  /**
   * 新增配置列表
   */
  AddItems?: Array<InstanceConfigItem>
  /**
   * 更新配置列表
   */
  UpdateItems?: Array<InstanceConfigItem>
  /**
   * 删除配置列表
   */
  DelItems?: Array<InstanceConfigItem>
  /**
   * 备注（50字以内）
   */
  Message?: string
  /**
   * 热更新列表
   */
  HotUpdateItems?: Array<InstanceConfigItem>
  /**
   * 删除配置列表
   */
  DeleteItems?: InstanceConfigItem
  /**
   * ip地址
   */
  IPAddress?: string
}

/**
 * 备份实例详情
 */
export interface BackUpJobDisplay {
  /**
   * <p>备份实例id</p>
   */
  JobId?: number
  /**
   * <p>备份实例名</p>
   */
  Snapshot?: string
  /**
   * <p>备份数据量</p>
   */
  BackUpSize?: number
  /**
   * <p>备份单副本数据量</p>
   */
  BackUpSingleSize?: number
  /**
   * <p>实例创建时间</p>
   */
  BackUpTime?: string
  /**
   * <p>实例过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>实例状态</p>
   */
  JobStatus?: string
  /**
   * <p>0为默认。1时是对远端的doris进行备份，不周期，一次性</p>
   */
  BackupType?: number
  /**
   * <p>0为默认。1时是立即备份。2时是迁移</p>
   */
  BackupTimeType?: number
  /**
   * <p>远端doris的连接信息</p>
   */
  DorisSourceInfo?: DorisSourceInfo
  /**
   * <p>实例状态对应的数值</p>
   */
  JobStatusNum?: number
  /**
   * <p>备份实例中关于cos的信息</p>
   */
  BackupCosInfo?: BackupCosInfo
  /**
   * <p>是否使用的自定义桶</p>
   */
  IsUserDefineBucket?: boolean
  /**
   * <p>错误原因</p>
   */
  ErrorReason?: string
  /**
   * <p>快照保留策略</p>
   */
  SnapshotRemainPolicy?: SnapshotRemainPolicy
  /**
   * <p>隔离次数</p>
   */
  IsolationCount?: number
  /**
   * <p>是否开启安全锁</p>
   */
  EnableSecurityLock?: number
  /**
   * <p>宽限期天数</p>
   */
  GracePeriod?: number
  /**
   * <p>宽限期开始时间</p>
   */
  GraceStartTime?: string
  /**
   * <p>是否在宽限期内</p>
   */
  IsWithinGracePeriod?: boolean
  /**
   * <p>是否使用托管桶</p>
   */
  UseManagedBucket?: boolean
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>实例名称</p>
   */
  InstanceName?: string
  /**
   * <p>实例状态</p>
   */
  InstanceStatus?: string
  /**
   * <p>实例状态描述</p>
   */
  InstanceStatusDesc?: string
  /**
   * <p>备份远程桶地域</p>
   */
  DataRemoteRegion?: string
  /**
   * <p>桶加密状态信息</p>
   */
  BucketEncryption?: BucketEncryptionInfo
  /**
   * <p>备份任务创建时记录的加密类型：SSE-COS/SSE-KMS/disabled</p>
   */
  Encryption?: string
  /**
   * <p>是否开通加密存储：0-未开通，1-已开通</p>
   */
  EncryptionEnabled?: boolean
  /**
   * <p>任务调度id</p>
   */
  ScheduleId?: number
  /**
   * <p>总任务数（库数）</p>
   */
  TotalTasks?: number
  /**
   * <p>已完成任务数</p>
   */
  CompletedTasks?: number
  /**
   * <p>失败任务数</p>
   */
  FailedTasks?: number
  /**
   * <p>备份进度描述，如 3/5</p>
   */
  BackupProgress?: string
}

/**
 * ModifyUserBindWorkloadGroup返回参数结构体
 */
export interface ModifyUserBindWorkloadGroupResponse {
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于返回XML格式的配置文件和内容以及其他配置文件有关的信息
 */
export interface ClusterConfigsInfoFromEMR {
  /**
   * 计算组id
   */
  ComputeGroupId?: string
  /**
   * 配置文件名称
   */
  FileName?: string
  /**
   * 配置文件对应的相关属性信息
   */
  FileConf?: string
  /**
   * 配置文件对应的其他属性信息
   */
  KeyConf?: string
  /**
   * 配置文件的内容，base64编码
   */
  OriParam?: string
  /**
   * 用于表示当前配置文件是不是有过修改后没有重启，提醒用户需要重启
   */
  NeedRestart?: number
  /**
   * 配置文件路径
   */
  FilePath?: string
  /**
   * 配置文件kv值
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  FileKeyValues?: string
  /**
   * 配置文件kv值
   */
  FileKeyValuesNew?: Array<ConfigKeyValue>
}

/**
 * RecoverBackUpJob返回参数结构体
 */
export interface RecoverBackUpJobResponse {
  /**
   * 恢复任务总数量
   */
  TotalCount?: number
  /**
   * 重复的表名
   */
  DuplicateTables?: Array<string>
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableList返回参数结构体
 */
export interface DescribeTableListResponse {
  /**
   * 表名列表
   */
  TableNames?: Array<string>
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserBindWorkloadGroup请求参数结构体
 */
export interface ModifyUserBindWorkloadGroupRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 需要绑定资源组的用户信息，如果一个账户拥有多个主机信息，需要将这些信息都传入
   */
  BindUsers?: Array<BindUser>
  /**
   * 修改前绑定的资源组名称
   */
  OldWorkloadGroupName?: string
  /**
   * 修改后绑定的资源组名称
   */
  NewWorkloadGroupName?: string
}

/**
 * 节点角色描述信息
 */
export interface NodesSummary {
  /**
   * 机型，如 S1
   */
  Spec?: string
  /**
   * 节点数目
   */
  NodeSize?: number
  /**
   * cpu核数，单位个
   */
  Core?: number
  /**
   * 内存大小，单位G
   */
  Memory?: number
  /**
   * 磁盘大小，单位G
   */
  Disk?: number
  /**
   * 磁盘类型
   */
  DiskType?: string
  /**
   * 磁盘描述
   */
  DiskDesc?: string
  /**
   * 挂载云盘信息
   */
  AttachCBSSpec?: AttachCBSSpec
  /**
   * 子产品名称
   */
  SubProductType?: string
  /**
   * 规格核数
   */
  SpecCore?: number
  /**
   * 规格内存
   */
  SpecMemory?: number
  /**
   * 磁盘大小
   */
  DiskCount?: number
  /**
   * 是否加密
   */
  Encrypt?: number
  /**
   * 最大磁盘
   */
  MaxDiskSize?: number
}

/**
 * DescribeDatabaseAuditDownload请求参数结构体
 */
export interface DescribeDatabaseAuditDownloadRequest {
  /**
   * 实例ID
   */
  InstanceId: string
  /**
   * 开始时间
   */
  StartTime: string
  /**
   * 结束时间
   */
  EndTime: string
  /**
   * 分页
   */
  PageSize: number
  /**
   * 分页
   */
  PageNum: number
  /**
   * 排序参数
   */
  OrderType?: string
  /**
   * 用户
   */
  User?: string
  /**
   * 数据库
   */
  DbName?: string
  /**
   * sql类型
   */
  SqlType?: string
  /**
   * sql语句
   */
  Sql?: string
  /**
   * 用户 多选
   */
  Users?: Array<string>
  /**
   * 数据库 多选
   */
  DbNames?: Array<string>
  /**
   * sql类型 多选
   */
  SqlTypes?: Array<string>
  /**
   * catalog名称 （多选）
   */
  Catalogs?: Array<string>
  /**
   * 是否是查询
   */
  IsQuery?: Array<boolean>
  /**
   * 计算组列表
   */
  ComputeGroups?: Array<string>
}

/**
 * 集群规格
 */
export interface CreateInstanceSpec {
  /**
   * 规格名字
   */
  SpecName: string
  /**
   * 数量
   */
  Count: number
  /**
   * 云盘大小
   */
  DiskSize: number
}

/**
 * DescribeInstance请求参数结构体
 */
export interface DescribeInstanceRequest {
  /**
   * 集群实例ID
   */
  InstanceId: string
}

/**
 * DescribeBackUpJob请求参数结构体
 */
export interface DescribeBackUpJobRequest {
  /**
   * <p>集群id</p>
   */
  InstanceId: string
  /**
   * <p>任务类型：<br>0-不限制，或使用TypeFilters过滤；<br>1-备份恢复（包括周期备份和一次性备份）；<br>2-数据迁移（包括跨集群迁移和cos迁移）</p>
   */
  ApplicationType?: number
  /**
   * <p>任务类型过滤器</p>
   */
  TypeFilters?: Array<number | bigint>
  /**
   * <p>实例状态过滤器</p>
   */
  StatusFilters?: Array<number | bigint>
  /**
   * <p>任务名称过滤器</p>
   */
  ScheduleNameFilters?: string
  /**
   * <p>按照快照生成时间排序，默认DESC：<br>ASC-升序<br>DESC-降序</p>
   */
  OrderType?: string
  /**
   * <p>分页大小</p>
   */
  PageSize?: number
  /**
   * <p>页号</p>
   */
  PageNum?: number
  /**
   * <p>开始时间</p>
   */
  BeginTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>jobid的string类型</p>
   */
  JobIdFiltersStr?: string
  /**
   * <p>0-未加密；1-已加密</p>
   */
  EncryptionFilters?: Array<number | bigint>
}

/**
 * ActionAlterUser请求参数结构体
 */
export interface ActionAlterUserRequest {
  /**
   * 用户信息
   */
  UserInfo: UserInfo
  /**
   * api接口类型
   */
  ApiType: string
  /**
   * 用户权限类型 0:普通用户 1:管理员
   */
  UserPrivilege?: number
  /**
   * 计算组列表
   */
  ComputeGroups?: Array<string>
  /**
   * 集群ID
   */
  InstanceId?: string
}

/**
 * DescribeBackUpTables请求参数结构体
 */
export interface DescribeBackUpTablesRequest {
  /**
   * 集群id
   */
  InstanceId: string
  /**
   * 0为默认。1时是对远端的doris进行备份，不周期，一次性。2时为cos恢复，一次性
   */
  BackupType?: number
  /**
   * 远端doris集群的连接信息
   */
  DorisSourceInfo?: DorisSourceInfo
  /**
   * cos信息
   */
  CosSourceInfo?: CosSourceInfo
}

/**
 * DescribeInstanceNodesRole请求参数结构体
 */
export interface DescribeInstanceNodesRoleRequest {
  /**
   * 实例id
   */
  InstanceId: string
  /**
   * 过滤ip
   */
  IpFilter?: string
}

/**
 * DescribeDatabaseAuditDownload返回参数结构体
 */
export interface DescribeDatabaseAuditDownloadResponse {
  /**
   * 日志的cos地址
   */
  CosUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 节点信息列表
 */
export interface NodeInfos {
  /**
   * 节点名称
   */
  NodeName?: string
  /**
   * 节点状态
   */
  Status?: number
  /**
   * 节点ip
   */
  Ip?: string
  /**
   * 节点角色
   */
  NodeRole?: string
  /**
   * 组件名
   */
  ComponentName?: string
  /**
   * 上一次重启时间
   */
  LastRestartTime?: string
  /**
   * id
   */
  Id?: string
  /**
   * 可用区
   */
  Zone?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 计算组id
   */
  ComputeGroupId?: string
  /**
   * rip
   */
  RIp?: string
  /**
   * 虚拟可用区
   */
  VirtualZone?: string
  /**
   * 是否有fdb
   */
  HasFDB?: boolean
}

/**
 * DescribeInstanceNodesInfo返回参数结构体
 */
export interface DescribeInstanceNodesInfoResponse {
  /**
   * Be节点
   */
  BeNodes?: Array<string>
  /**
   * Fe节点
   */
  FeNodes?: Array<string>
  /**
   * Fe master节点
   */
  FeMaster?: string
  /**
   * Be节点信息
   */
  BeNodeInfos?: Array<NodeInfo>
  /**
   * Fe节点信息
   */
  FeNodeInfos?: Array<NodeInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScaleUpInstance返回参数结构体
 */
export interface ScaleUpInstanceResponse {
  /**
   * 流程ID
   */
  FlowId?: string
  /**
   * 实例ID
   */
  InstanceId?: string
  /**
   * 错误信息
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
