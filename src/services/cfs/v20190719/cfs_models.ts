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
 * CreateMigrationTask请求参数结构体
 */
export interface CreateMigrationTaskRequest {
  /**
   * <p>迁移任务名称</p>
   */
  TaskName: string
  /**
   * <p>迁移方式标志位，默认为0。0：桶迁移；1：清单迁移</p>
   */
  MigrationType: number
  /**
   * <p>迁移模式，默认为0。0: 全量迁移</p>
   */
  MigrationMode: number
  /**
   * <p>数据源账号的 SecretId</p>
   */
  SrcSecretId: string
  /**
   * <p>数据源账号的 SecretKey</p>
   */
  SrcSecretKey: string
  /**
   * <p>文件系统实例 ID，通过查询文件系统 <a href="https://cloud.tencent.com/document/product/582/38170">DescribeCfsFileSystems</a> 获取</p>
   */
  FileSystemId: string
  /**
   * <p>文件系统内目录路径，不涉及实际挂载子目录/根目录，无需以/cfs/作为前缀</p>
   */
  FsPath: string
  /**
   * <p>同名文件迁移时覆盖策略，默认为0。0: 最后修改时间优先；1: 全覆盖；2: 不覆盖</p>
   */
  CoverType: number
  /**
   * <p>数据源服务商</p><p>枚举值：</p><ul><li>COS： 腾讯云COS</li><li>OSS： 阿里云OSS</li><li>OBS： 华为云OBS</li><li>BOS： 百度云BOS</li><li>TOS： 火山引擎TOS</li></ul>
   */
  SrcService: string
  /**
   * <p>数据源桶名称；桶迁移时，BucketName 和 BucketAddress 必填其一，清单迁移时无需填写此参数</p>
   */
  BucketName?: string
  /**
   * <p>数据源桶地域</p>
   */
  BucketRegion?: string
  /**
   * <p>数据源桶地址；桶迁移时，BucketName 和 BucketAddress 必填其一，清单迁移时无需填写此参数</p>
   */
  BucketAddress?: string
  /**
   * <p>清单地址，迁移方式为清单迁移时必填</p>
   */
  ListAddress?: string
  /**
   * <p>目标文件系统名称</p>
   */
  FsName?: string
  /**
   * <p>源桶路径，默认为 /</p>
   */
  BucketPath?: string
  /**
   * <p>迁移方向；0：对象存储迁移至文件系统，1：文件系统迁移至对象存储。默认为0</p>
   */
  Direction?: number
}

/**
 * ScaleUpFileSystem返回参数结构体
 */
export interface ScaleUpFileSystemResponse {
  /**
   * <p>文件系统Id</p>
   */
  FileSystemId?: string
  /**
   * <p>扩容的目标容量（单位GiB）</p>
   */
  TargetCapacity?: number
  /**
   * <p>缓存空间扩容的目标容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。步长 40960 GiB（40TiB）。不传表示仅扩容容量空间、缓存空间保持不变</p><p>单位：GIB</p>
   */
  TargetCacheSize?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件系统快照统计
 */
export interface SnapshotStatistics {
  /**
   * 地域
   */
  Region?: string
  /**
   * 快照总个数
   */
  SnapshotNumber?: number
  /**
   * 快照总容量，单位是MiB
   */
  SnapshotSize?: number
}

/**
 * CreateLifecycleDataTask请求参数结构体
 */
export interface CreateLifecycleDataTaskRequest {
  /**
   * <p>文件系统唯一 ID</p>
   */
  FileSystemId: string
  /**
   * <p>生命周期任务类型；archive：沉降；restore：预热；release：数据释放；metaload：元数据加载</p>
   */
  Type: string
  /**
   * <p>任务名称</p>
   */
  TaskName: string
  /**
   * <p>需要沉降的路径或文件，仅支持传入1个路径，不允许为空。</p>
   */
  TaskPath?: string
  /**
   * <p>数据流动 ID ，该接口可以通过 DescribeDataFlow 查询</p>
   */
  DataFlowId?: string
  /**
   * <p>当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。  ture：覆盖  false：不覆盖（同时也不会释放热存数据）  为空时，默认为false</p>
   */
  IsOverwrite?: boolean
  /**
   * <p>数据清单文件路径，清单文件内每行为待处理文件的完整路径。所有路径（包括清单文件路径、清单文件内每行表示的待处理文件的路径）必须以 /cfs 开头，指向CFS文件系统内已存在的文件，与 TaskPath 参数二选一填写。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/lists/archive_list.txt</li><li>若挂载的是CFS子目录 /subdir，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/subdir/lists/archive_list.txt</li></ul>
   */
  ListPath?: string
}

/**
 * DescribeCfsPGroups返回参数结构体
 */
export interface DescribeCfsPGroupsResponse {
  /**
   * 权限组信息列表
   */
  PGroupList?: Array<PGroupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDataFlow返回参数结构体
 */
export interface ModifyDataFlowResponse {
  /**
   * 数据流动管理 ID
   */
  DataFlowId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLifecycleDataTask返回参数结构体
 */
export interface CreateLifecycleDataTaskResponse {
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSnapshotOperationLogs请求参数结构体
 */
export interface DescribeSnapshotOperationLogsRequest {
  /**
   * 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取
   */
  SnapshotId: string
  /**
   * 起始时间，格式“YYYY-MM-DD hh:mm:ss”
   */
  StartTime: string
  /**
   * 结束时间，格式“YYYY-MM-DD hh:mm:ss”
   */
  EndTime: string
}

/**
 * CreateLifecyclePolicyDownloadTask请求参数结构体
 */
export interface CreateLifecyclePolicyDownloadTaskRequest {
  /**
   * 任务Id
   */
  TaskId?: string
  /**
   * 下载文件的类型，包含 FileSuccessList，FileTotalList，FileFailedList
   */
  Type?: string
}

/**
 * CFS数据迁移任务信息
 */
export interface MigrationTaskInfo {
  /**
   * <p>迁移任务名称</p>
   */
  TaskName?: string
  /**
   * <p>迁移任务id</p>
   */
  TaskId?: string
  /**
   * <p>迁移方式标志位，默认为0。0: 桶迁移；1: 清单迁移</p>
   */
  MigrationType?: number
  /**
   * <p>迁移模式，默认为0。0: 全量迁移</p>
   */
  MigrationMode?: number
  /**
   * <p>数据源桶名称</p>
   */
  BucketName?: string
  /**
   * <p>数据源桶地域</p>
   */
  BucketRegion?: string
  /**
   * <p>数据源桶地址</p>
   */
  BucketAddress?: string
  /**
   * <p>清单地址</p>
   */
  ListAddress?: string
  /**
   * <p>文件系统实例名称</p>
   */
  FsName?: string
  /**
   * <p>文件系统实例Id</p>
   */
  FileSystemId?: string
  /**
   * <p>文件系统内目录路径，不涉及实际挂载子目录/根目录，无需以/cfs/作为前缀</p>
   */
  FsPath?: string
  /**
   * <p>同名文件迁移时覆盖策略，默认为0。0: 最后修改时间优先；1: 全覆盖；2: 不覆盖</p>
   */
  CoverType?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: number
  /**
   * <p>完成/终止时间</p>
   */
  EndTime?: number
  /**
   * <p>迁移状态。0: 已完成；1: 创建中；2: 运行中；3: 终止中；4: 已终止；5: 创建失败；6: 运行失败；7: 结束中；8: 删除中；9: 等待中</p>
   */
  Status?: number
  /**
   * <p>文件数量</p>
   */
  FileTotalCount?: number
  /**
   * <p>已迁移文件数量</p>
   */
  FileMigratedCount?: number
  /**
   * <p>迁移失败文件数量</p>
   */
  FileFailedCount?: number
  /**
   * <p>文件容量，单位Byte</p>
   */
  FileTotalSize?: number
  /**
   * <p>已迁移文件容量，单位Byte</p>
   */
  FileMigratedSize?: number
  /**
   * <p>迁移失败文件容量，单位Byte</p>
   */
  FileFailedSize?: number
  /**
   * <p>全部清单</p>
   */
  FileTotalList?: string
  /**
   * <p>已完成文件清单</p>
   */
  FileCompletedList?: string
  /**
   * <p>失败文件清单</p>
   */
  FileFailedList?: string
  /**
   * <p>源桶路径</p>
   */
  BucketPath?: string
  /**
   * <p>迁移方向。0: 对象存储迁移至文件系统，1: 文件系统迁移至对象存储。默认 0</p>
   */
  Direction?: number
  /**
   * <p>数据源服务商</p><p>枚举值：</p><ul><li>COS： 腾讯云COS</li><li>OSS： 阿里云OSS</li><li>OBS： 华为云OBS</li><li>BOS： 百度云BOS</li><li>TOS： 火山引擎TOS</li></ul>
   */
  SrcService?: string
}

/**
 * StopLifecycleDataTask请求参数结构体
 */
export interface StopLifecycleDataTaskRequest {
  /**
   * 任务ID
   */
  TaskId: string
}

/**
 * 文件系统客户端信息
 */
export interface FileSystemClient {
  /**
   * 文件系统IP地址
   */
  CfsVip?: string
  /**
   * 客户端IP地址
   */
  ClientIp?: string
  /**
   * 文件系统所属VPCID
   */
  VpcId?: string
  /**
   * 可用区名称，例如ap-beijing-1，参考[简介](https://cloud.tencent.com/document/api/582/38144)文档中的地域与可用区列表
   */
  Zone?: string
  /**
   * 可用区中文名称
   */
  ZoneName?: string
  /**
   * 该文件系统被挂载到客户端上的路径信息
   */
  MountDirectory?: string
}

/**
 * 自动删除策略配置信息
 */
export interface AutoDeletePolicy {
  /**
   * <p>策略 ID</p>
   */
  PolicyId?: string
  /**
   * <p>文件系统Id</p>
   */
  FileSystemId?: string
  /**
   * <p>自动清理策略名称</p>
   */
  PolicyName?: string
  /**
   * <p>待清理的路径</p>
   */
  Paths?: Array<string>
  /**
   * <p>自动清理策略状态</p><p>枚举值：</p><ul><li>enabling： 启用中</li><li>enabled： 已启用</li><li>disabling： 禁用中</li><li>disabed： 已禁用</li><li>deleting： 删除中</li><li>failed： 失败</li><li>creating： 创建中</li><li>updating： 修改中</li></ul>
   */
  Status?: string
  /**
   * <p>清理策略创建时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>策略更新时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  UpdateTime?: string
  /**
   * <p>策略所属地域</p>
   */
  Region?: string
  /**
   * <p>错误信息</p>
   */
  ErrMsg?: string
}

/**
 * CreateCfsFileSystem返回参数结构体
 */
export interface CreateCfsFileSystemResponse {
  /**
   * <p>文件系统创建时间</p>
   */
  CreationTime?: string
  /**
   * <p>用户自定义文件系统名称</p>
   */
  CreationToken?: string
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>文件系统状态，可能出现状态包括：“creating”  创建中, “create_failed” 创建失败, “available” 可用, “unserviced” 不可用, “upgrading” 升级中， “deleting” 删除中。</p>
   */
  LifeCycleState?: string
  /**
   * <p>文件系统已使用容量大小，单位为 Byte</p>
   */
  SizeByte?: number
  /**
   * <p>可用区 ID</p>
   */
  ZoneId?: number
  /**
   * <p>用户自定义文件系统名称</p>
   */
  FsName?: string
  /**
   * <p>文件系统是否加密</p>
   */
  Encrypted?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApplyPathLifecyclePolicy请求参数结构体
 */
export interface ApplyPathLifecyclePolicyRequest {
  /**
   * <p>生命周期管理策略ID</p>
   */
  LifecyclePolicyID: string
  /**
   * <p>生命周期管理策略所关联的目录路径列表，每个路径必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。</p><p>示例：</p><ul><li>若挂载的是CFS根目录 /，需关联挂载路径下的 test1/test2，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需关联挂载路径下的 test1/test2，则入参值为 /cfs/subdir/test1/test2</li></ul>
   */
  Paths?: Array<PathInfo>
}

/**
 * CreateAutoDeletePolicy请求参数结构体
 */
export interface CreateAutoDeletePolicyRequest {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId: string
  /**
   * <p>自动清理策略名称</p>
   */
  PolicyName: string
  /**
   * <p>自动清理策略路径列表</p>
   */
  Paths: Array<string>
}

/**
 * ModifyFileSystemAutoScaleUpRule请求参数结构体
 */
export interface ModifyFileSystemAutoScaleUpRuleRequest {
  /**
   * 文件系统 ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170)
   */
  FileSystemId: string
  /**
   * 扩容阈值，范围[10-90]
   */
  ScaleUpThreshold: number
  /**
   * 扩容后目标阈值，范围[10-90]，该值要小于 ScaleUpThreshold
   */
  TargetThreshold: number
  /**
   * 规则状态 0：关闭，1：开启；不传保留原状态
   */
  Status?: number
}

/**
 * ScaleUpFileSystem请求参数结构体
 */
export interface ScaleUpFileSystemRequest {
  /**
   * <p>文件系统ID，通过查询文件系统列表获取；<a href="https://cloud.tencent.com/document/product/582/38170">DescribeCfsFileSystems</a></p>
   */
  FileSystemId: string
  /**
   * <p>扩容的目标容量（单位GiB）</p>
   */
  TargetCapacity: number
  /**
   * <p>缓存空间扩容的目标容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。步长 40960 GiB（40TiB）。不传表示仅扩容容量空间、缓存空间保持不变</p><p>单位：GiB</p>
   */
  TargetCacheSize?: number
}

/**
 * CreateCfsPGroup请求参数结构体
 */
export interface CreateCfsPGroupRequest {
  /**
   * 权限组名称，1-64个字符且只能为中文，字母，数字，下划线或横线
   */
  Name: string
  /**
   * 权限组描述信息，1-255个字符
   */
  DescInfo?: string
}

/**
 * DescribeMigrationTasks返回参数结构体
 */
export interface DescribeMigrationTasksResponse {
  /**
   * 迁移任务的总数量
   */
  TotalCount?: number
  /**
   * 迁移任务详情
   */
  MigrationTasks?: Array<MigrationTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAutoSnapshotPolicies请求参数结构体
 */
export interface DescribeAutoSnapshotPoliciesRequest {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 分页码
   */
  Offset?: number
  /**
   * 页面长
   */
  Limit?: number
  /**
   * 过滤条件
   */
  Filters?: Array<Filter>
  /**
   * 升序，降序
   */
  Order?: string
  /**
   * 排序字段
   */
  OrderField?: string
}

/**
 * DescribeAvailableZoneInfo请求参数结构体
 */
export type DescribeAvailableZoneInfoRequest = null

/**
 * ModifyDataRetrieval请求参数结构体
 */
export interface ModifyDataRetrievalRequest {
  /**
   * <p>数据检索ID示例值：dataretrieval-123456</p>
   */
  DataRetrievalId: string
  /**
   * <p>数据检索名称示例值：DataDive</p>
   */
  DataRetrievalName?: string
  /**
   * <p>聚合检索条件 示例值：from entries|where size &gt;4096</p>
   */
  CompoundCondition?: string
  /**
   * <p>列表检索条件</p>
   */
  QueryCondition?: string
  /**
   * <p>数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一</p>
   */
  DayOfMonth?: string
  /**
   * <p>数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一</p>
   */
  DayOfWeek?: string
  /**
   * <p>重复时间点,0-23，小时</p>
   */
  Hour?: string
}

/**
 * DescribeMountTargets请求参数结构体
 */
export interface DescribeMountTargetsRequest {
  /**
   * 文件系统 ID，[查询文件系统列表](https://cloud.tencent.com/document/api/582/38170)可以获得id
   */
  FileSystemId: string
}

/**
 * CreateDataRetrieval返回参数结构体
 */
export interface CreateDataRetrievalResponse {
  /**
   * <p>数据检索ID示例值：dataretrieval-123456</p>
   */
  DataRetrievalId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDataFlow返回参数结构体
 */
export interface CreateDataFlowResponse {
  /**
   * <p>数据流动管理 ID</p>
   */
  DataFlowId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SignUpCfsService请求参数结构体
 */
export type SignUpCfsServiceRequest = null

/**
 * DeleteDataRetrieval请求参数结构体
 */
export interface DeleteDataRetrievalRequest {
  /**
   * <p>数据检索 ID。可通过 DescribeDataRetrieval 接口获取。</p>
   */
  DataRetrievalId: string
}

/**
 * SignUpCfsService返回参数结构体
 */
export interface SignUpCfsServiceResponse {
  /**
   * 该用户当前 CFS 服务的状态，creating 是开通中，created 是已开通
   */
  CfsServiceStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 快照策略信息
 */
export interface AutoSnapshotPolicyInfo {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 快照策略名称
   */
  PolicyName?: string
  /**
   * 快照策略创建时间
   */
  CreationTime?: string
  /**
   * 关联的文件系统个数
   */
  FileSystemNums?: number
  /**
   * 快照定期备份在一星期哪一天，该参数与DayOfMonth,IntervalDays互斥
   */
  DayOfWeek?: string
  /**
   * 快照定期备份在一天的哪一小时
   */
  Hour?: string
  /**
   * 是否激活定期快照功能,1代表已激活，0代表未激活
   */
  IsActivated?: number
  /**
   * 下一次触发快照时间
   */
  NextActiveTime?: string
  /**
   * 快照策略状态，available代表快照策略状态正常。这里只有一种状态
   */
  Status?: string
  /**
   * 账号ID
   */
  AppId?: number
  /**
   * 保留时间
   */
  AliveDays?: number
  /**
   * 地域
   */
  RegionName?: string
  /**
   * 文件系统信息
   */
  FileSystems?: Array<FileSystemByPolicy>
  /**
   * 快照定期备份在一个月的某个时间；该参数与DayOfWeek,IntervalDays互斥
注意：此字段可能返回 null，表示取不到有效值。
   */
  DayOfMonth?: string
  /**
   * 快照定期间隔天数，1-365 天；该参数与DayOfMonth,DayOfWeek互斥
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalDays?: number
  /**
   * 跨地域复制的快照保留时间，单位天
   */
  CrossRegionsAliveDays?: number
  /**
   * 快照策略标签
   */
  Tags?: Array<TagInfo>
}

/**
 * UpdateFileSystemBandwidthLimit返回参数结构体
 */
export interface UpdateFileSystemBandwidthLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAccessCert返回参数结构体
 */
export interface DeleteAccessCertResponse {
  /**
   * 凭证唯一标识
   */
  CertId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 入参权限组规则列表
 */
export interface InputPermissionGroupRules {
  /**
   * <p>允许访问的客户端IP</p>
   */
  AuthClientIp: string
  /**
   * <p>读写权限, ro为只读，rw为读写</p>
   */
  RWPermission: string
  /**
   * <p>用户权限。其中all_squash为所有访问用户都会被映射为匿名用户或用户组；no_all_squash为访问用户会先与本机用户匹配，匹配失败后再映射为匿名用户或用户组；root_squash为将来访的root用户映射为匿名用户或用户组；no_root_squash为来访的root用户保持root帐号权限。</p>
   */
  UserPermission: string
  /**
   * <p>规则优先级，1-100。 其中 1 为最高，100为最低</p>
   */
  Priority: number
  /**
   * <p>权限组规则备注</p><p>入参限制：1-255个字符</p>
   */
  RuleDescription?: string
}

/**
 * CreateLifecyclePolicyDownloadTask返回参数结构体
 */
export interface CreateLifecyclePolicyDownloadTaskResponse {
  /**
   * 下载路径
   */
  DownloadAddress?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsRules请求参数结构体
 */
export interface DescribeCfsRulesRequest {
  /**
   * 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取
   */
  PGroupId: string
}

/**
 * UpdateCfsFileSystemName请求参数结构体
 */
export interface UpdateCfsFileSystemNameRequest {
  /**
   * 文件系统 ID,通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取
   */
  FileSystemId: string
  /**
   * 用户自定义文件系统名称，64字节内的中文字母数字或者 _,-,与CreationToken 至少填一个
   */
  FsName?: string
}

/**
 * DeleteCfsPGroup请求参数结构体
 */
export interface DeleteCfsPGroupRequest {
  /**
   * 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取
   */
  PGroupId: string
}

/**
 * DescribeAccessCerts请求参数结构体
 */
export interface DescribeAccessCertsRequest {
  /**
   * <p>访问凭证描述</p>
   */
  CertDesc?: string
  /**
   * <p>访问凭证ID列表</p>
   */
  CertIds?: Array<string>
  /**
   * <p>起始位置</p>
   */
  Offset?: number
  /**
   * <p>长度</p>
   */
  Limit?: number
}

/**
 * DescribeLifecycleDataTask返回参数结构体
 */
export interface DescribeLifecycleDataTaskResponse {
  /**
   * 任务数组
   */
  LifecycleDataTask?: Array<LifecycleDataTaskInfo>
  /**
   * 查询结果总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsPGroup返回参数结构体
 */
export interface UpdateCfsPGroupResponse {
  /**
   * 权限组ID
   */
  PGroupId?: string
  /**
   * 权限组名称
   */
  Name?: string
  /**
   * 描述信息
   */
  DescInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsSnapshots返回参数结构体
 */
export interface DescribeCfsSnapshotsResponse {
  /**
   * 总个数
   */
  TotalCount?: number
  /**
   * 快照信息描述
   */
  Snapshots?: Array<SnapshotInfo>
  /**
   * 快照列表快照汇总
   */
  TotalSize?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindAutoSnapshotPolicy请求参数结构体
 */
export interface BindAutoSnapshotPolicyRequest {
  /**
   * 需要解绑的文件系统ID列表，用"," 分割，文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170)
   */
  AutoSnapshotPolicyId: string
  /**
   * 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取
   */
  FileSystemIds: string
}

/**
 * 数据检索信息
 */
export interface DataRetrievalInfo {
  /**
   * <p>数据检索策略名称</p>
   */
  DataRetrievalName?: string
  /**
   * <p>迁移任务id<br>示例值：migrate-001</p>
   */
  DataRetrievalId?: string
  /**
   * <p>文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems </p><p>获取示例值：cfs-xxxxxx</p>
   */
  FileSystemId?: string
  /**
   * <p>聚合检索条件</p>
   */
  CompoundCondition?: string
  /**
   * <p>创建时间<br>示例值：2023-01-09 15:03:57</p>
   */
  CreateTime?: string
  /**
   * <p>数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一</p>
   */
  DayOfWeek?: string
  /**
   * <p>数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一</p>
   */
  DayOfMonth?: string
  /**
   * <p>重复时间点,0-23，小时</p>
   */
  Hour?: string
  /**
   * <p>列表检索条件</p>
   */
  QueryCondition?: string
  /**
   * <p>修改时间</p><p>参数格式：2023-01-10 15:03:57</p>
   */
  UpdateTime?: string
}

/**
 * DescribeLifecyclePolicies请求参数结构体
 */
export interface DescribeLifecyclePoliciesRequest {
  /**
   * 生命周期管理策略名称
   */
  LifecyclePolicyName?: string
  /**
   * 每个分页包含的生命周期管理策略个数
   */
  PageSize?: number
  /**
   * 列表的分页页码
   */
  PageNumber?: number
  /**
   * 文件系统ID
   */
  FileSystemId?: string
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID?: string
}

/**
 * UnbindAccessCert请求参数结构体
 */
export interface UnbindAccessCertRequest {
  /**
   * 访问凭证ID
   */
  CertId: string
  /**
   * 文件系统 ID
   */
  FileSystemId: string
}

/**
 * DeleteAutoSnapshotPolicy请求参数结构体
 */
export interface DeleteAutoSnapshotPolicyRequest {
  /**
   * 快照策略ID，查询快照策略接口获取,[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208)
   */
  AutoSnapshotPolicyId: string
}

/**
 * CreateLifecyclePolicy返回参数结构体
 */
export interface CreateLifecyclePolicyResponse {
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsRule请求参数结构体
 */
export interface UpdateCfsRuleRequest {
  /**
   * <p>权限组 ID，可通过<a href="https://cloud.tencent.com/document/api/582/38157">DescribeCfsPGroups接口</a>获取</p>
   */
  PGroupId: string
  /**
   * <p>规则 ID，可通过<a href="https://cloud.tencent.com/document/api/582/38156">DescribeCfsRules</a>接口获取</p>
   */
  RuleId: string
  /**
   * <p>可以填写单个 IP 或者单个网段，例如 10.1.10.11 或者 10.10.1.0/24。默认来访地址为*表示允许所有。同时需要注意，此处需填写 CVM 的内网 IP。</p>
   */
  AuthClientIp?: string
  /**
   * <p>读写权限, 值为RO、RW；其中 RO 为只读，RW 为读写，不填默认为只读</p>
   */
  RWPermission?: string
  /**
   * <p>用户权限，值为all_squash、no_all_squash、root_squash、no_root_squash，默认值为root_squash<br>all_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。<br>no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。<br>root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。<br>no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息</p>
   */
  UserPermission?: string
  /**
   * <p>规则优先级，参数范围1-100。 其中 1 为最高，100为最低，默认值为100</p>
   */
  Priority?: number
  /**
   * <p>权限组规则备注说明</p><p>入参限制：1-255个字符</p>
   */
  RuleDescription?: string
}

/**
 * DescribeDataRetrievalTask请求参数结构体
 */
export interface DescribeDataRetrievalTaskRequest {
  /**
   * <p>开始时间。须早于 EndTime ，仅支持查询最近3个月内的任务数据</p><p>参数格式：2024-11-19 10:15:37</p>
   */
  StartTime: string
  /**
   * <p>结束时间。须晚于 StartTime ，仅支持查询最近3个月内的任务数据。</p><p>参数格式：2024-10-  19 10:15:37</p>
   */
  EndTime: string
  /**
   * <p>数据检索ID示例值：dataretrieval-123456</p>
   */
  DataRetrievalId: string
  /**
   * <p>分页的偏移量，默认值为0。 示例值：0</p>
   */
  Offset?: number
  /**
   * <p>分页单页限制数目，默认值为20，最大值100。 示例值：20</p>
   */
  Limit?: number
  /**
   * <p>DataRetrievalTaskID按照【数据检索任务id】进行过滤。类型：String</p>
   */
  Filters?: Array<Filter>
}

/**
 * StopLifecycleDataTask返回参数结构体
 */
export interface StopLifecycleDataTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUserQuota请求参数结构体
 */
export interface DeleteUserQuotaRequest {
  /**
   * <p>文件系统ID，通过查询文件系统列表获取；<a href="https://cloud.tencent.com/document/product/582/38170">DescribeCfsFileSystems</a></p>
   */
  FileSystemId: string
  /**
   * <p>指定配额类型，包括Uid（按用户ID限制）、Gid（按用户组ID限制）、Dir（按目录限制）</p>
   */
  UserType: string
  /**
   * <p>UID/GID信息，和DirectoryPath参数，两者必须填写一个</p>
   */
  UserId?: string
  /**
   * <p>需删除配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。该参数与 UserId 参数至少填写一个。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需删除挂载路径下 test1/test2 的配额，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需删除挂载路径下 test1/test2 的配额，则入参值为 /cfs/subdir/test1/test2</li></ul>
   */
  DirectoryPath?: string
}

/**
 * DescribeAvailableZoneInfo返回参数结构体
 */
export interface DescribeAvailableZoneInfoResponse {
  /**
   * <p>各可用区的资源售卖情况以及支持的存储类型、存储协议等信息</p>
   */
  RegionZones?: Array<AvailableRegion>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCfsSnapshot返回参数结构体
 */
export interface DeleteCfsSnapshotResponse {
  /**
   * 文件系统ID
   */
  SnapshotId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAccessCert返回参数结构体
 */
export interface UpdateAccessCertResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsFileSystemClients返回参数结构体
 */
export interface DescribeCfsFileSystemClientsResponse {
  /**
   * 客户端列表
   */
  ClientList?: Array<FileSystemClient>
  /**
   * 文件系统总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DoDirectoryOperation返回参数结构体
 */
export interface DoDirectoryOperationResponse {
  /**
   * <p>1:成功 0:失败。创建目录的操作，1表示创建成功，0表示创建失败。  确认目录是否存在的操作，1表示目录存在，0表示目录不存在。此外，创建目录操作若目录已存在，也会返回创建成功。</p>
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDataRetrieval返回参数结构体
 */
export interface ModifyDataRetrievalResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCfsSnapshot请求参数结构体
 */
export interface CreateCfsSnapshotRequest {
  /**
   * 文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170)
   */
  FileSystemId: string
  /**
   * 快照名称，支持不超过64字符长度，支持中文、数字、_、-
   */
  SnapshotName?: string
  /**
   * 快照标签
   */
  ResourceTags?: Array<TagInfo>
}

/**
 * DescribeBucketList请求参数结构体
 */
export interface DescribeBucketListRequest {
  /**
   * 数据源服务商。COS: 腾讯云COS，OSS: 阿里云OSS，OBS:华为云OBS
   */
  SrcService: string
  /**
   * 数据源账号的SecretId
   */
  SrcSecretId: string
  /**
   * 数据源账号的SecretKey
   */
  SrcSecretKey: string
}

/**
 * DeleteCfsRule请求参数结构体
 */
export interface DeleteCfsRuleRequest {
  /**
   * 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取
   */
  PGroupId: string
  /**
   * 规则 ID，可通过[DescribeCfsRules](https://cloud.tencent.com/document/api/582/38156)接口获取
   */
  RuleId: string
}

/**
 * ModifyAutoDeletePolicy返回参数结构体
 */
export interface ModifyAutoDeletePolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApplyPathLifecyclePolicy返回参数结构体
 */
export interface ApplyPathLifecyclePolicyResponse {
  /**
   * <p>有规则冲突时返回的已有冲突规则信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckResults?: Array<CheckResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据检索任务信息
 */
export interface DataRetrievalTaskInfo {
  /**
   * <p>数据检索任务ID<br>示例值：dataretrievaltask-123456</p>
   */
  DataRetrievalTaskID?: string
  /**
   * <p>迁移任务id<br>示例值：migrate-001</p>
   */
  DataRetrievalId?: string
  /**
   * <p>文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取示例值：cfs-xxxxxx</p>
   */
  FileSystemId?: string
  /**
   * <p>聚合检索条件<br>示例值：from entries|where size &gt;4096</p>
   */
  CompoundCondition?: string
  /**
   * <p>列表检索条件</p>
   */
  QueryCondition?: string
  /**
   * <p>创建时间<br>示例值：2023-01-09 15:03:57</p>
   */
  CreateTime?: string
  /**
   * <p>任务状态<br>已完成：completed<br>排队中：waiting<br>进行中：running<br>失败：failed</p>
   */
  State?: string
  /**
   * <p>文件数量<br>示例：1000</p>
   */
  FileNum?: number
  /**
   * <p>目录数量<br>示例：1000</p>
   */
  DirNum?: number
  /**
   * <p>总文件大小，单位KiB<br>示例：1024</p>
   */
  Size?: number
  /**
   * <p>文件清单下载地址<br>示例值：https://xx-12345.cos.ap-shanghai.myqcloud.com/list.csv</p>
   */
  FileList?: string
  /**
   * <p>检索错误提示。默认：Null，当Status为failed时，将提示信息展示给用户。</p>
   */
  ErrorInfo?: string
}

/**
 * UpdateCfsRule返回参数结构体
 */
export interface UpdateCfsRuleResponse {
  /**
   * <p>权限组 ID</p>
   */
  PGroupId?: string
  /**
   * <p>规则 ID</p>
   */
  RuleId?: string
  /**
   * <p>允许访问的客户端 IP 或者 IP 段</p>
   */
  AuthClientIp?: string
  /**
   * <p>读写权限</p>
   */
  RWPermission?: string
  /**
   * <p>用户权限</p>
   */
  UserPermission?: string
  /**
   * <p>优先级</p>
   */
  Priority?: number
  /**
   * <p>权限组规则备注描述</p>
   */
  RuleDescription?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteMigrationTask返回参数结构体
 */
export interface DeleteMigrationTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMountTargets返回参数结构体
 */
export interface DescribeMountTargetsResponse {
  /**
   * 挂载点详情
   */
  MountTargets?: Array<MountInfo>
  /**
   * 挂载点数量
   */
  NumberOfMountTargets?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLifecycleDataTask请求参数结构体
 */
export interface DescribeLifecycleDataTaskRequest {
  /**
   * 开始时间。须早于 EndTime ，仅支持查询最近3个月内的任务数据。
   */
  StartTime: string
  /**
   * 结束时间。须晚于 StartTime ，仅支持查询最近3个月内的任务数据。
   */
  EndTime: string
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * Offset 分页码
   */
  Offset?: number
  /**
   * Limit 页面大小
   */
  Limit?: number
  /**
   * 过滤条件，TaskName，FileSystemId，Type
   */
  Filters?: Array<Filter>
  /**
   * 文件系统版本；v3.1: pcfs/hifs v4.0:Turbo
   */
  CfsVersion?: string
}

/**
 * DescribeSnapshotOperationLogs返回参数结构体
 */
export interface DescribeSnapshotOperationLogsResponse {
  /**
   * 快照ID
   */
  SnapshotId?: string
  /**
   * 操作日志
   */
  SnapshotOperates?: Array<SnapshotOperateLog>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAutoDeletePolicy请求参数结构体
 */
export interface ModifyAutoDeletePolicyRequest {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId: string
  /**
   * <p>自动清理策略 ID</p>
   */
  PolicyId: string
  /**
   * <p>自动清理路径列表</p>
   */
  Paths?: Array<string>
  /**
   * <p>自动清理策略名称</p>
   */
  PolicyName?: string
  /**
   * <p>策略状态</p><p>枚举值：</p><ul><li>enabled： 启用</li><li>disabled： 禁用</li></ul>
   */
  Status?: string
}

/**
 * DescribeDataRetrieval返回参数结构体
 */
export interface DescribeDataRetrievalResponse {
  /**
   * <p>数据检索总数。</p>
   */
  TotalCount?: number
  /**
   * <p>数据检索策略的详细信息</p>
   */
  DataRetrievals?: Array<DataRetrievalInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCfsFileSystem请求参数结构体
 */
export interface DeleteCfsFileSystemRequest {
  /**
   * 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取。说明，进行删除文件系统操作前需要先调用 DeleteMountTarget 接口删除该文件系统的挂载点，否则会删除失败。
   */
  FileSystemId: string
}

/**
 * UpdateFileSystemBandwidthLimit请求参数结构体
 */
export interface UpdateFileSystemBandwidthLimitRequest {
  /**
   * 文件系统 ID,可通过[DescribeCfsFileSystems](https://cloud.tencent.com/document/api/582/38170)接口获取
   */
  FileSystemId: string
  /**
   * 文件系统带宽，仅吞吐型可填。单位MiB/s，最小为1GiB/s，最大200GiB/s。
   */
  BandwidthLimit: number
}

/**
 * DeleteLifecyclePolicy返回参数结构体
 */
export interface DeleteLifecyclePolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件系统配额信息
 */
export interface UserQuota {
  /**
   * <p>指定配额类型，包括Uid、Gid、Dir</p>
   */
  UserType: string
  /**
   * <p>UID/GID信息</p>
   */
  UserId: string
  /**
   * <p>容量硬限制，单位GiB</p>
   */
  CapacityHardLimit: number
  /**
   * <p>文件硬限制，单位个</p>
   */
  FileHardLimit: number
  /**
   * <p>文件系统ID</p>
   */
  FileSystemId: string
  /**
   * <p>容量使用，单位GiB</p>
   */
  CapacityUsed?: number
  /**
   * <p>文件使用个数，单位个</p>
   */
  FileUsed?: number
  /**
   * <p>需设置配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。不同目录之间不可存在包含关系。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/subdir/test1/test2</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DirectoryPath?: string
  /**
   * <p>配置规则状态，inavailable---配置中，available --已生效，deleting--删除中，deleted 已删除，failed--配置失败</p>
   */
  Status?: string
}

/**
 * CreateCfsPGroup返回参数结构体
 */
export interface CreateCfsPGroupResponse {
  /**
   * 权限组 ID
   */
  PGroupId?: string
  /**
   * 权限组名字
   */
  Name?: string
  /**
   * 权限组描述信息
   */
  DescInfo?: string
  /**
   * 已经与该权限组绑定的文件系统个数
   */
  BindCfsNum?: number
  /**
   * 权限组创建时间
   */
  CDate?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsServiceStatus请求参数结构体
 */
export type DescribeCfsServiceStatusRequest = null

/**
 * DescribeDataRetrieval请求参数结构体
 */
export interface DescribeDataRetrievalRequest {
  /**
   * <p>分页偏移量，默认值为 0。</p>
   */
  Offset?: number
  /**
   * <p>分页单页限制数目，默认值为 20，最大值为 100。</p>
   */
  Limit?: number
  /**
   * <p>过滤条件列表。支持的过滤字段：FileSystemId（文件系统 ID）、DataRetrievalId（数据检索 ID）、Name（数据检索名称，支持模糊搜索）。最多支持 10 个。</p>
   */
  Filters?: Array<Filter>
}

/**
 * 有规则冲突时返回的已有冲突规则信息列表
 */
export interface CheckResult {
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID: string
  /**
   * 文件系统ID
   */
  FileSystemId: string
  /**
   * 目录绝对路径
   */
  Path: string
  /**
   * 生命周期管理策略关联的管理规则列表
   */
  LifecycleRules: Array<LifecycleRule>
  /**
   * 目标路径
   */
  TargetPath: string
}

/**
 * DescribeAutoDeletePolicies请求参数结构体
 */
export interface DescribeAutoDeletePoliciesRequest {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>分页偏移量</p>
   */
  Offset?: number
  /**
   * <p>分页大小</p>
   */
  Limit?: number
}

/**
 * DeleteUserQuota返回参数结构体
 */
export interface DeleteUserQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteMigrationTask请求参数结构体
 */
export interface DeleteMigrationTaskRequest {
  /**
   * 迁移任务ID
   */
  TaskId: string
}

/**
 * 文件系统绑定权限组信息
 */
export interface PGroup {
  /**
   * 权限组ID
   */
  PGroupId?: string
  /**
   * 权限组名称
   */
  Name?: string
}

/**
 * SetUserQuota请求参数结构体
 */
export interface SetUserQuotaRequest {
  /**
   * <p>文件系统 ID,通过<a href="https://cloud.tencent.com/document/api/582/38170">查询文件系统列表</a>获取</p>
   */
  FileSystemId: string
  /**
   * <p>指定配额类型，包括Uid、Gid，Dir，分别代表用户配额，用户组配额，目录配额</p>
   */
  UserType: string
  /**
   * <p>UID/GID信息</p>
   */
  UserId?: string
  /**
   * <p>容量硬限制，单位GiB。设置范围10-10000000。</p>
   */
  CapacityHardLimit?: number
  /**
   * <p>文件硬限制</p><p>取值范围：[1000, 1000000000]</p><p>单位：个</p><p>默认值：无默认值</p>
   */
  FileHardLimit?: number
  /**
   * <p>需设置配额的目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。不同目录之间不可存在包含关系。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需对挂载路径下的 test1/test2 设置配额，则入参值为 /cfs/subdir/test1/test2</li></ul>
   */
  DirectoryPath?: string
}

/**
 * CreateAutoSnapshotPolicy返回参数结构体
 */
export interface CreateAutoSnapshotPolicyResponse {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DownloadAccessCert返回参数结构体
 */
export interface DownloadAccessCertResponse {
  /**
   * <p>访问凭证</p>
   */
  CertData?: string
  /**
   * <p>访问凭证ID</p>
   */
  CertId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyFileSystemAutoScaleUpRule返回参数结构体
 */
export interface ModifyFileSystemAutoScaleUpRuleResponse {
  /**
   * 文件系统 ID
   */
  FileSystemId?: string
  /**
   * 规则状态 0：关闭，1：开启
   */
  Status?: number
  /**
   * 扩容阈值，范围[10-90]
   */
  ScaleUpThreshold?: number
  /**
   * 扩容后达到阈值，范围[10-90]
   */
  TargetThreshold?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据流动信息
 */
export interface DataFlowInfo {
  /**
   * <p>数据流动管理 ID</p>
   */
  DataFlowId?: string
  /**
   * <p>数据流动名称</p>
   */
  DataFlowName?: string
  /**
   * <p>源端数据类型</p>
   */
  SourceStorageType?: string
  /**
   * <p>源端存储地址</p>
   */
  SourceStorageAddress?: string
  /**
   * <p>源端路径</p>
   */
  SourcePath?: string
  /**
   * <p>设置数据流动时指定的文件系统内目标路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/subdir/test1/test2</li></ul>
   */
  TargetPath?: string
  /**
   * <p>available：已生效<br>pending：配置中<br>unavailable：失效<br>deleting：删除中</p>
   */
  Status?: string
  /**
   * <p>创建时间</p>
   */
  CreationTime?: string
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>0：不开启自动更新</p><p>1：开启自动更新</p>
   */
  AutoRefresh?: number
  /**
   * <p>KafkaConsumer 消费时使用的Topic参数</p>
   */
  UserKafkaTopic?: string
  /**
   * <p>服务地址</p>
   */
  ServerAddr?: string
  /**
   * <p>Kafka消费用户名</p>
   */
  UserName?: string
  /**
   * <p>自动刷新的状态，available：已生效<br>pending：配置中<br>unavailable：失效</p>
   */
  AutoRefreshStatus?: string
  /**
   * <p>自动刷新开启时间</p>
   */
  AutoRefreshTime?: string
}

/**
 * 版本控制-类型数组
 */
export interface AvailableType {
  /**
   * <p>协议与售卖详情</p>
   */
  Protocols?: Array<AvailableProtoStatus>
  /**
   * <p>存储类型。返回值中 SD 为通用标准型存储， HP为通用性能型存储， TB为Turbo标准型， TP 为Turbo性能型。</p>
   */
  Type?: string
  /**
   * <p>是否支持预付费。返回值中 true 为支持、false 为不支持</p>
   */
  Prepayment?: boolean
  /**
   * <p>文件系统版本</p><p>枚举值：</p><ul><li>v1.5： 通用系列</li><li>v3.1： 通用系列（增强型）</li><li>v4.0： Turbo系列</li></ul>
   */
  Version?: string
}

/**
 * 生命周期管理策略信息
 */
export interface LifecyclePolicy {
  /**
   * <p>生命周期管理策略创建的时间</p>
   */
  CreateTime: string
  /**
   * <p>生命周期管理策略ID</p>
   */
  LifecyclePolicyID: string
  /**
   * <p>生命周期管理策略名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifecyclePolicyName: string
  /**
   * <p>生命周期管理策略关联的管理规则列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifecycleRules: Array<LifecycleRule>
  /**
   * <p>生命周期管理策略关联目录的绝对路径列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paths: Array<PathInfo>
}

/**
 * RunDataRetrievalTask返回参数结构体
 */
export interface RunDataRetrievalTaskResponse {
  /**
   * <p>数据检索任务 ID。</p>
   */
  DataRetrievalTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCfsSnapshot返回参数结构体
 */
export interface CreateCfsSnapshotResponse {
  /**
   * 文件系统快照id
   */
  SnapshotId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 生命周期管理策略关联的管理规则
 */
export interface LifecycleRule {
  /**
   * <p>数据转储后的存储类型。其中：InfrequentAccess：低频介质存储；ColdStorage：冷存储。</p>
   */
  StorageType: string
  /**
   * <p>数据转储文件类型。其中，BIG_FILE：超大文件；STD_FILE：普通文件；SMALL_FILE：小文件；ALL：所有文件。</p>
   */
  FileType: string
  /**
   * <p>数据转储行为。其中，Archive：沉降；Noarchive：不沉降。</p>
   */
  Action: string
  /**
   * <p>数据转储触发时间。由“DEFAULT_ATIME_”与“数字”组成，单位为天。当 Action 为 Noarchive，请保持为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Interval?: string
  /**
   * <p>数据转储文件最大规格。其数值需使用“数字+单位”格式进行表示，单位支持K（KiB）、M（MiB）、G（GiB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileMaxSize?: string
  /**
   * <p>数据转储文件最小规格。其数值需使用“数字+单位”格式进行表示，单位支持K（KiB）、M（MiB）、G（GiB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileMinSize?: string
  /**
   * <p>策略类型</p>
   */
  PolicyType?: string
  /**
   * <p>阈值范围[10-90]</p>
   */
  ExpireThreshold?: number
  /**
   * <p>阈值范围[10-90]</p>
   */
  TargetThreshold?: number
  /**
   * <p>当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。</p><p>ture：覆盖</p><p>false：不覆盖（同时也不会释放热存数据）</p><p>为空时，默认为false</p>
   */
  IsOverwrite?: boolean
  /**
   * <p>新建文件是否近实时同步至 S3。true：近实时同步（30 秒内）/ false：基于策略配置时间同步。默认 false。仅当 StorageType=ExternalStorage 时生效</p>
   */
  IsCreateRealTimeSync?: boolean
  /**
   * <p>修改文件是否近实时同步至 S3。true：近实时同步（30 秒内）/ false：基于策略配置时间同步。默认 false。仅当 StorageType=ExternalStorage 时生效。与 IsOverwrite 独立</p>
   */
  IsModifyRealTimeSync?: boolean
  /**
   * <p>删除文件是否同步至 S3。true：同步删除（30 秒内）/ false：不同步删除。默认 false。为 true 时要求目标 COS Bucket 已开启多版本。仅当 StorageType=ExternalStorage 时生效</p>
   */
  IsSyncDelete?: boolean
}

/**
 * DescribeCfsFileSystems返回参数结构体
 */
export interface DescribeCfsFileSystemsResponse {
  /**
   * <p>文件系统信息</p>
   */
  FileSystems?: Array<FileSystemInfo>
  /**
   * <p>文件系统总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCfsRule请求参数结构体
 */
export interface CreateCfsRuleRequest {
  /**
   * <p>权限组 ID，可通过<a href="https://cloud.tencent.com/document/api/582/38157">DescribeCfsPGroups接口</a>获取</p>
   */
  PGroupId: string
  /**
   * <p>可以填写单个 IP 或者单个网段，例如 10.1.10.11 或者 10.10.1.0/24。默认来访地址为*表示允许所有。同时需要注意，此处需填写 CVM 的内网 IP。</p>
   */
  AuthClientIp: string
  /**
   * <p>规则优先级，参数范围1-100。 其中 1 为最高，100为最低</p>
   */
  Priority: number
  /**
   * <p>读写权限, 值为 RO、RW；其中 RO 为只读，RW 为读写，不填默认为只读</p>
   */
  RWPermission?: string
  /**
   * <p>用户权限，值为 all_squash、no_all_squash、root_squash、no_root_squash。默认值为root_squash<br>all_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。<br>no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。<br>root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。<br>no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息</p>
   */
  UserPermission?: string
  /**
   * <p>权限组规则备注说明。</p><p>入参限制：1-255个字符</p>
   */
  RuleDescription?: string
}

/**
 * DeleteCfsFileSystem返回参数结构体
 */
export interface DeleteCfsFileSystemResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CFS文件系统访问凭证列表
 */
export interface CFSCerts {
  /**
   * <p>访问凭证ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertId?: string
  /**
   * <p>访问凭证描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertDesc?: string
  /**
   * <p>访问凭证状态:<br>Activating<br>Activated<br>Deactivating<br>Deactivated<br>Deleting<br>Deleted<br>Unknown</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>访问凭证创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorUin?: string
  /**
   * <p>访问凭证Hash</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertHash?: string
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
   * <p>访问凭证绑定的文件系统列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindFileSystems?: Array<CFSCertBindFileSystems>
  /**
   * <p>访问凭证类型</p>
   */
  Type?: string
}

/**
 * 对象存储桶
 */
export interface BucketInfo {
  /**
   * 桶名称
   */
  Name?: string
  /**
   * 桶所在地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
}

/**
 * DeleteDataFlow返回参数结构体
 */
export interface DeleteDataFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAccessCert请求参数结构体
 */
export interface CreateAccessCertRequest {
  /**
   * <p>证书描述，不超过64字符</p>
   */
  CertDesc: string
  /**
   * <p>凭证类型</p><p>枚举值：</p><ul><li>ssh： 通用系列文件系统凭证</li><li>gss： Turbo系列文件系统凭证</li></ul><p>默认值：ssh</p>
   */
  Type?: string
}

/**
 * 生命周期任务
 */
export interface LifecycleDataTaskInfo {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>init： 排队中</li><li>running： 执行中</li><li>finished： 已完成</li><li>failed： 失败</li><li>stopping： 停止中</li><li>stopped： 已停止</li></ul>
   */
  TaskStatus?: string
  /**
   * <p>任务创建时间</p>
   */
  CreationTime?: string
  /**
   * <p>任务结束时间</p>
   */
  FinishTime?: string
  /**
   * <p>文件总数</p>
   */
  FileTotalCount?: number
  /**
   * <p>处理成功文件数量</p>
   */
  FileSuccessedCount?: number
  /**
   * <p>当前已经失败的文件数</p>
   */
  FileFailedCount?: number
  /**
   * <p>文件容量，单位Byte</p>
   */
  FileTotalSize?: number
  /**
   * <p>已处理完成的文件容量，单位Byte</p>
   */
  FileSuccessedSize?: number
  /**
   * <p>已处理失败文件容量，单位Byte</p>
   */
  FileFailedSize?: number
  /**
   * <p>总文件列表</p>
   */
  FileTotalList?: string
  /**
   * <p>成功的文件列表</p>
   */
  FileSuccessedList?: string
  /**
   * <p>失败文件的列表</p>
   */
  FileFailedList?: string
  /**
   * <p>FileSystemId</p>
   */
  FileSystemId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务路径</p>
   */
  TaskPath?: string
  /**
   * <p>任务类型,archive:表示沉降任务，restore：表示拉取任务</p>
   */
  Type?: string
  /**
   * <p>数据流动Id</p>
   */
  DataFlowId?: string
  /**
   * <p>当CFSTurbo内的文件和外置存储存在同名情况时，是否覆盖。</p><p>ture：覆盖</p><p>false：不覆盖（同时也不会释放热存数据）<br>为空时，默认为false</p>
   */
  IsOverwrite?: boolean
  /**
   * <p>数据清单文件路径，清单文件内每行为待处理文件的完整路径。所有路径（包括清单文件路径、清单文件内每行表示的待处理文件的路径）必须以 /cfs 开头，指向CFS文件系统内已存在的文件，与 TaskPath 参数二选一填写。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/lists/archive_list.txt</li><li>若挂载的是CFS子目录 /subdir，清单文件位于挂载路径下的 lists/archive_list.txt，则入参值为 /cfs/subdir/lists/archive_list.txt</li></ul>
   */
  ListPath?: string
}

/**
 * DescribeLifecyclePolicies返回参数结构体
 */
export interface DescribeLifecyclePoliciesResponse {
  /**
   * 列表的分页页码
   */
  PageNumber?: number
  /**
   * 每个分页包含的生命周期管理策略个数
   */
  PageSize?: number
  /**
   * 生命周期管理策略总数
   */
  TotalCount?: number
  /**
   * 生命周期管理策略列表
   */
  LifecyclePolicies?: Array<LifecyclePolicy>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserQuota请求参数结构体
 */
export interface DescribeUserQuotaRequest {
  /**
   * 文件系统 ID,通过[查询文件系统列表](https://cloud.tencent.com/document/api/582/38170)获取
   */
  FileSystemId: string
  /**
   * 过滤条件。
UserType - Array of String - 是否必填：否 -（过滤条件）按配额类型过滤。(Uid|Gid|Dir，分别对应用户，用户组，目录 )
UserId- Array of String - 是否必填：否 -（过滤条件）按用户id过滤。
   */
  Filters?: Array<Filter>
  /**
   * Offset 分页码，默认值0
   */
  Offset?: number
  /**
   * Limit 页面大小，可填范围为大于0的整数，默认值是10
   */
  Limit?: number
}

/**
 * OverrideCfsRules返回参数结构体
 */
export interface OverrideCfsRulesResponse {
  /**
   * 权限组规则列表
   */
  RuleList?: Array<PGroupRuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件系统基本信息
 */
export interface FileSystemInfo {
  /**
   * <p>创建时间</p>
   */
  CreationTime?: string
  /**
   * <p>用户自定义名称</p>
   */
  CreationToken?: string
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>文件系统状态。取值范围：</p><ul><li>creating:创建中</li><li>mounting:挂载中</li><li>create_failed:创建失败</li><li>available:可使用</li><li>unserviced:停服中</li><li>upgrading:升级中</li></ul>
   */
  LifeCycleState?: string
  /**
   * <p>文件系统已使用容量。单位：Byte</p>
   */
  SizeByte?: number
  /**
   * <p>文件系统空间限制。单位:GiB</p>
   */
  SizeLimit?: number
  /**
   * <p>区域 ID</p>
   */
  ZoneId?: number
  /**
   * <p>区域名称</p>
   */
  Zone?: string
  /**
   * <p>文件系统协议类型, 支持 NFS,CIFS,TURBO</p>
   */
  Protocol?: string
  /**
   * <p>存储类型，HP：通用性能型；SD：通用标准型；TP:turbo性能型；TB：turbo标准型；THP：吞吐型</p>
   */
  StorageType?: string
  /**
   * <p>文件系统绑定的预付费存储包</p>
   */
  StorageResourcePkg?: string
  /**
   * <p>文件系统绑定的预付费带宽包（暂未支持）</p>
   */
  BandwidthResourcePkg?: string
  /**
   * <p>文件系统绑定权限组信息</p>
   */
  PGroup?: PGroup
  /**
   * <p>用户自定义名称</p>
   */
  FsName?: string
  /**
   * <p>文件系统是否加密,true：代表加密，false：非加密</p>
   */
  Encrypted?: boolean
  /**
   * <p>加密所使用的密钥，可以为密钥的 ID 或者 ARN</p>
   */
  KmsKeyId?: string
  /**
   * <p>应用ID</p>
   */
  AppId?: number
  /**
   * <p>文件系统吞吐上限，吞吐上限是根据文件系统当前已使用存储量、绑定的存储资源包以及吞吐资源包一同确定. 单位MiB/s</p>
   */
  BandwidthLimit?: number
  /**
   * <p>文件系统关联的快照策略</p>
   */
  AutoSnapshotPolicyId?: string
  /**
   * <p>文件系统处理快照状态,snapping：快照中，normal：正常状态</p>
   */
  SnapStatus?: string
  /**
   * <p>文件系统容量规格上限<br>单位:GiB</p>
   */
  Capacity?: number
  /**
   * <p>文件系统标签列表</p>
   */
  Tags?: Array<TagInfo>
  /**
   * <p>文件系统生命周期管理状态<br>NotAvailable：不可用<br>Available:可用</p>
   */
  TieringState?: string
  /**
   * <p>分层存储详情</p>
   */
  TieringDetail?: TieringDetailInfo
  /**
   * <p>文件系统自动扩容策略</p>
   */
  AutoScaleUpRule?: AutoScaleUpRule
  /**
   * <p>文件系统版本</p>
   */
  Version?: string
  /**
   * <p>额外性能信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExstraPerformanceInfo?: Array<ExstraPerformanceInfo>
  /**
   * <p>basic：标准版元数据类型<br>enhanced：增项版元数据类型</p>
   */
  MetaType?: string
  /**
   * <p>业务场景。</p><p>枚举值：</p><ul><li>AgentSandbox： 创建 AgentCFS</li></ul>
   */
  Scenario?: string
  /**
   * <p>过满删除容量占比，0.0 表示关闭</p><p>取值范围：[0.0, 1.0]</p>
   */
  FullDeleteCapacityUsage?: number
  /**
   * <p>过满删除最小存活时间，单位秒</p><p>单位：秒</p>
   */
  FullDeleteMinTtl?: number
  /**
   * <p>过期删除 TTL，单位秒，0 表示关闭</p><p>单位：秒</p>
   */
  ExpireDeleteTtl?: number
}

/**
 * DescribeDataFlow请求参数结构体
 */
export interface DescribeDataFlowRequest {
  /**
   * 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取
   */
  FileSystemId?: string
  /**
   * 数据流动 ID ，由创建数据流动返回
   */
  DataFlowId?: string
  /**
   * 每次查询返回值个数，默认20；最大100
   */
  Limit?: number
  /**
   * 偏移量，默认为0
   */
  Offset?: number
  /**
   * 文件系统版本；版本号：v1.5，v3.0，v3.1，v4.0
   */
  CfsVersion?: string
}

/**
 * BindAccessCert请求参数结构体
 */
export interface BindAccessCertRequest {
  /**
   * 访问凭证ID
   */
  CertId: string
  /**
   * 文件系统 ID
   */
  FileSystemId: string
}

/**
 * DescribeBucketList返回参数结构体
 */
export interface DescribeBucketListResponse {
  /**
   * 桶的数量
   */
  TotalCount?: number
  /**
   * 桶列表
   */
  BucketList?: Array<BucketInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CFS文件系统访问凭证绑定的文件系统列表
 */
export interface CFSCertBindFileSystems {
  /**
   * <p>文件系统ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSystemId?: string
  /**
   * <p>文件系统访问凭证状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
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
}

/**
 * UpdateCfsFileSystemName返回参数结构体
 */
export interface UpdateCfsFileSystemNameResponse {
  /**
   * 用户自定义文件系统名称
   */
  CreationToken?: string
  /**
   * 文件系统ID
   */
  FileSystemId?: string
  /**
   * 用户自定义文件系统名称
   */
  FsName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsSnapshotOverview返回参数结构体
 */
export interface DescribeCfsSnapshotOverviewResponse {
  /**
   * 统计信息
   */
  StatisticsList?: Array<SnapshotStatistics>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自动扩容规则
 */
export interface AutoScaleUpRule {
  /**
   * 自动扩容策略开启，关闭
   */
  Status?: string
  /**
   * 集群用量占比，到达这个值后开始扩容,范围[10-90]
   */
  ScaleThreshold?: number
  /**
   * 扩容后使用量跟集群总量比例,范围[10-90]
   */
  TargetThreshold?: number
}

/**
 * DeleteCfsSnapshot请求参数结构体
 */
export interface DeleteCfsSnapshotRequest {
  /**
   * 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取
   */
  SnapshotId?: string
  /**
   * 需要删除的文件系统快照ID 列表，快照ID，跟ID列表至少填一项
快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取
   */
  SnapshotIds?: Array<string>
}

/**
 * DescribeCfsFileSystemClients请求参数结构体
 */
export interface DescribeCfsFileSystemClientsRequest {
  /**
   * 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取
   */
  FileSystemId: string
  /**
   * Offset 分页码，默认为0
   */
  Offset?: number
  /**
   * Limit 页面大小，默认为10，最大值为100
   */
  Limit?: number
}

/**
 * OverrideCfsRules请求参数结构体
 */
export interface OverrideCfsRulesRequest {
  /**
   * 权限组 ID
   */
  PermissionGroupId: string
  /**
   * 权限组规则列表
   */
  RuleList: Array<InputPermissionGroupRules>
}

/**
 * CreateDataRetrieval请求参数结构体
 */
export interface CreateDataRetrievalRequest {
  /**
   * <p>文件系统实例 ID，通过查询文件系统 DescribeCfsFileSystems 获取 示例值：cfs-xxxxxx</p>
   */
  FileSystemId: string
  /**
   * <p>数据检索名称 示例值：DataDive</p>
   */
  DataRetrievalName: string
  /**
   * <p>聚合检索条件 示例值：from entries|where size &gt;4096</p>
   */
  CompoundCondition?: string
  /**
   * <p>列表检索条件</p>
   */
  QueryCondition?: string
  /**
   * <p>数据检索按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek二选一 示例值：1</p>
   */
  DayOfMonth?: string
  /**
   * <p>数据检索重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，二选一 示例值：2,3</p>
   */
  DayOfWeek?: string
  /**
   * <p>重复时间点,0-23，小时 示例值：1,3,5</p>
   */
  Hour?: string
}

/**
 * 版本控制-协议详情
 */
export interface AvailableProtoStatus {
  /**
   * 售卖状态。可选值有 sale_out 售罄、saling可售、no_saling不可销售
   */
  SaleStatus?: string
  /**
   * 协议类型。可选值有 NFS、CIFS、TURBO
   */
  Protocol?: string
}

/**
 * DescribeCfsFileSystems请求参数结构体
 */
export interface DescribeCfsFileSystemsRequest {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>私有网络（VPC） ID</p>
   */
  VpcId?: string
  /**
   * <p>子网 ID</p>
   */
  SubnetId?: string
  /**
   * <p>Offset 分页码,默认0</p>
   */
  Offset?: number
  /**
   * <p>Limit 页面大小，默认10</p>
   */
  Limit?: number
  /**
   * <p>用户自定义名称</p>
   */
  CreationToken?: string
  /**
   * <p>过滤条件。<br><br><li>Protocol - Array of String - 是否必填：否 -（过滤条件）按协议过滤。(NFS | CIFS | TURBO) </li><br><br><li>StorageType - Array of String - 是否必填：否 -（过滤条件）按存储类型过滤。(SD | HP | TB | TP | THP) </li><br><br><li>LifeCycleState - Array of String - 是否必填：否 -（过滤条件）按生命周期过滤。(creating | create_failed | available | deleting | delete_failed | upgrading | unserviced | expanding) </li><br><br><li>Zone - Array of String - 是否必填：否 -（过滤条件）按可用区过滤。(例如：ap-guangzhou-3) </li><br><br><li>IpAddress - Array of String - 是否必填：否 -（过滤条件）按导出点IP地址过滤。(例如：10.0.0.3) </li><br><br><li>PGroupId - Array of String - 是否必填：否 -（过滤条件）按权限组ID过滤。(例如：pgroup-xxxxxrxt) </li><br><br><li>PGroupName - Array of String - 是否必填：否 -（过滤条件）按权限组名称过滤。(例如：默认权限组) </li><br><br><li>Scenario- Array of String - 是否必填：否 -（过滤条件）按权限组名称过滤。(例如：AgentSandbox) </li></p>
   */
  Filters?: Array<Filter>
  /**
   * <p>标签</p>
   */
  Tags?: Array<TagInfo>
}

/**
 * 版本控制-区域数组
 */
export interface AvailableRegion {
  /**
   * 区域名称，如“ap-beijing”
   */
  Region?: string
  /**
   * 区域名称，如“bj”
   */
  RegionName?: string
  /**
   * 区域可用情况，当区域内至少有一个可用区处于可售状态时，取值为AVAILABLE，否则为UNAVAILABLE
   */
  RegionStatus?: string
  /**
   * 可用区数组
   */
  Zones?: Array<AvailableZone>
  /**
   * 区域中文名称，如“广州”
   */
  RegionCnName?: string
}

/**
 * CreateCfsFileSystem请求参数结构体
 */
export interface CreateCfsFileSystemRequest {
  /**
   * <p>可用区名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/213/15707?">查询可用区列表</a></p>
   */
  Zone: string
  /**
   * <p>网络类型</p><p>枚举值：</p><ul><li><p>VPC： 私有网络</p></li><li><p>CCN： 云联网</p></li><li><p>通用标准型/性能型（含增强型）、吞吐型请选择VPC</p></li><li><p>Turbo标准型/性能型可选VPC或CCN</p></li><li><p>当 Scenario=AgentSandbox 时，即创建 AgentCFS时无需传入，传入将被忽略。</p></li></ul>
   */
  NetInterface: string
  /**
   * <p>权限组 ID。权限组规定了一组可来访白名单及操作权限。</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/582/38157">DescribeCfsPGroups</a></p><ul><li>pgroupbasic 为【默认权限组】，【默认权限组】允许所有IP地址访问及读写权限。 </li><li>注意：当 Scenario=AgentSandbox 时，即创建 AgentCFS ，必须传入 pgroupbasic【默认权限组】，传其他值报错。</li></ul>
   */
  PGroupId: string
  /**
   * <p>文件系统协议类型</p><p>枚举值：</p><ul><li>NFS： 通用标准型（含增强型）、通用性能型（含增强型）支持创建此协议的实例</li><li>CIFS： 即SMB协议，仅部分可用区的通用标准型、吞吐型支持此协议。</li><li>TURBO： Turbo标准型/Turbo性能型/AgentCFS是支持创建此协议的实例</li></ul><p>默认值：NFS</p>
   */
  Protocol?: string
  /**
   * <p>文件系统存储类型其中 SD 为通用标准型存储， HP为通用性能型存储， TB为Turbo标准型， TP 为Turbo性能型。</p><p>枚举值：</p><ul><li>SD： 通用标准型（含增强型）。通用标准型 version = v1.5，通用标准型（增强型） version = v3.1。</li><li>HP： 通用性能型（含增强型）。通用性能型 version = v1.5，通用性能型（增强型） version = v3.1。</li><li>TB： Turbo标准型</li><li>TP： Turbo性能型</li><li>THP： 吞吐型</li></ul><p>默认值：SD</p>
   */
  StorageType?: string
  /**
   * <p>私有网络（VPC） ID，若网络类型选择的是VPC，该字段为必填。</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/215/15778">查询VPC列表</a></p><p>当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略。</p>
   */
  VpcId?: string
  /**
   * <p>子网 ID，若网络类型选择的是VPC，该字段为必填。</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/215/15784">查询子网列表</a></p><p>当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略。</p>
   */
  SubnetId?: string
  /**
   * <p>指定IP地址，仅VPC网络支持；若不填写、将在该子网下随机分配 IP，Turbo系列当前不支持指定</p>
   */
  MountIP?: string
  /**
   * <p>用户自定义文件系统名称</p>
   */
  FsName?: string
  /**
   * <p>文件系统是否加密，若留空则默认为不加密</p>
   */
  Encrypted?: boolean
  /**
   * <p>加密密钥 ID</p><p>仅通用系列文件系统加密时必须指定。通用系列文件系统加密为白名单功能，且非所有地域均支持，如需使用请提交工单申请。</p>
   */
  KmsKeyId?: string
  /**
   * <p>文件系统标签</p>
   */
  ResourceTags?: Array<TagInfo>
  /**
   * <p>用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性。用于保证请求幂等性的字符串失效时间为2小时。</p>
   */
  ClientToken?: string
  /**
   * <p>云联网ID， 若网络类型选择的是CCN，该字段为必填</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/215/19199">查询CCN列表</a></p><p>当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略</p>
   */
  CcnId?: string
  /**
   * <p>云联网中CFS使用的网段， 若网络类型选择的是CCN，该字段为必填，且不能和Ccn中已经绑定的网段冲突</p><p>当 Scenario=AgentSandbox 时，即创建 AgentCFS 时无需传入，传入将被忽略</p>
   */
  CidrBlock?: string
  /**
   * <p>文件系统容量，turbo系列必填</p><p>单位：GiB</p><p>Turbo标准型起售20TiB，即20480 GiB，扩容步长10TiB，即10240 GiB。Turbo性能型起售10TiB，即10240 GiB，扩容步长10TiB，即10240 GiB。</p>
   */
  Capacity?: number
  /**
   * <p>文件系统快照 ID</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/582/80206">DescribeCfsSnapshots</a></p>
   */
  SnapshotId?: string
  /**
   * <p>定期快照策略 ID</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/582/80208">DescribeAutoSnapshotPolicies</a></p>
   */
  AutoSnapshotPolicyId?: string
  /**
   * <p>是否开启自动扩容策略，仅turbo类型文件存储支持</p>
   */
  EnableAutoScaleUp?: boolean
  /**
   * <p>文件系统版本号。</p><p>枚举值：</p><ul><li>v1.5： 创建通用标准型/通用性能型文件系统</li><li>v3.1： 创建通用标准型（增强型）/通用性能型（增强型）文件系统，如需创建增强型，此为必填项。</li><li>v4.0： 创建Turbo标准型、Turbo性能型、吞吐型文件系统，非必填项</li></ul><p>创建通用标准型（增强型）、通用性能型（增强型）须加白主账号，如需使用请联系我们。</p>
   */
  CfsVersion?: string
  /**
   * <p>turbo文件系统元数据类型</p><p>枚举值：</p><ul><li>basic： 创建标准版元数据。</li><li>enhanced： 创建增强版元数据</li></ul><p>详情参见<a href="https://cloud.tencent.com/document/product/582/116836">Turbo 文件系统元数据类型</a></p>
   */
  MetaType?: string
  /**
   * <p>业务场景。</p><p>枚举值：</p><ul><li>AgentSandbox： 创建 AgentCFS 时必传</li></ul>
   */
  Scenario?: string
  /**
   * <p>容量型文件系统的缓存（NVMe）容量，单位 GiB。仅 StorageType=TVOL 时生效，其余类型传入将被忽略。起售 80TiB（81920 GiB），步长 40TiB（40960 GiB）。不传时按起售值 81920 创建。示例值：81920</p><p>单位：GiB</p>
   */
  CacheSize?: number
}

/**
 * 版本控制-可用区数组
 */
export interface AvailableZone {
  /**
   * 可用区名称
   */
  Zone?: string
  /**
   * 可用区ID
   */
  ZoneId?: number
  /**
   * 可用区中文名称
   */
  ZoneCnName?: string
  /**
   * Type数组
   */
  Types?: Array<AvailableType>
  /**
   * 可用区中英文名称
   */
  ZoneName?: string
}

/**
 * RunDataRetrievalTask请求参数结构体
 */
export interface RunDataRetrievalTaskRequest {
  /**
   * <p>数据检索 ID。可通过 DescribeDataRetrieval 接口获取。</p>
   */
  DataRetrievalId: string
}

/**
 * DescribeMigrationTasks请求参数结构体
 */
export interface DescribeMigrationTasksRequest {
  /**
   * 分页的偏移量，默认值为0。
   */
  Offset?: number
  /**
   * 分页单页限制数目，默认值为20，最大值100。
   */
  Limit?: number
  /**
   * <br><li> taskId按照【迁移任务id】进行过滤。类型：String必选：否<br></li><br><li>  taskName按照【迁移任务名字】进行模糊搜索过滤。类型：String必选：否每次请求的Filters的上限为10，Filter.Values的上限为100。</li>
   */
  Filters?: Array<Filter>
}

/**
 * 权限组规则列表
 */
export interface PGroupRuleInfo {
  /**
   * <p>规则ID</p>
   */
  RuleId?: string
  /**
   * <p>允许访问的客户端IP</p>
   */
  AuthClientIp?: string
  /**
   * <p>读写权限, ro为只读，rw为读写</p>
   */
  RWPermission?: string
  /**
   * <p>all_squash：所有访问用户（含 root 用户）都会被映射为匿名用户或用户组。<br>no_all_squash：所有访问用户（含 root 用户）均保持原有的 UID/GID 信息。<br>root_squash：将来访的 root 用户映射为匿名用户或用户组，非 root 用户保持原有的 UID/GID 信息。<br>no_root_squash：与 no_all_squash 效果一致，所有访问用户（含 root 用户）均保持原有的 UID/GID 信息</p>
   */
  UserPermission?: string
  /**
   * <p>规则优先级，1-100。 其中 1 为最高，100为最低</p>
   */
  Priority?: number
  /**
   * <p>权限组规则备注描述</p><p>参数格式：1-255个字符</p>
   */
  RuleDescription?: string
}

/**
 * 条件过滤
 */
export interface Filter {
  /**
   * 值
   */
  Values: Array<string>
  /**
   * 名称
   */
  Name: string
}

/**
 * UnbindAutoSnapshotPolicy请求参数结构体
 */
export interface UnbindAutoSnapshotPolicyRequest {
  /**
   * 需要解绑的文件系统ID列表，用"," 分割，文件系统ID，通过查询文件系统列表获取；[DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170)
   */
  FileSystemIds: string
  /**
   * 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取
   */
  AutoSnapshotPolicyId: string
}

/**
 * DescribeDataRetrievalTask返回参数结构体
 */
export interface DescribeDataRetrievalTaskResponse {
  /**
   * <p>数据检索任务总量 示例值：0</p>
   */
  TotalCount?: number
  /**
   * <p>检索任务详情</p>
   */
  DataRetrievalTasks?: Array<DataRetrievalTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsServiceStatus返回参数结构体
 */
export interface DescribeCfsServiceStatusResponse {
  /**
   * 该用户当前 CFS 服务的状态，none 为未开通，creating 为开通中，created 为已开通
   */
  CfsServiceStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 购买完额外性能之后的值
 */
export interface ExstraPerformanceInfo {
  /**
   * fixed: 最终值固定
   */
  Type?: string
  /**
   * 额外购买的CFS性能值，单位MB/s。
   */
  Performance?: number
}

/**
 * CreateAutoDeletePolicy返回参数结构体
 */
export interface CreateAutoDeletePolicyResponse {
  /**
   * <p>自动清理策略ID</p>
   */
  PolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsSnapshots请求参数结构体
 */
export interface DescribeCfsSnapshotsRequest {
  /**
   * 文件系统 ID，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取
   */
  FileSystemId?: string
  /**
   * 快照 ID
   */
  SnapshotId?: string
  /**
   * 分页起始位置，默认为0
   */
  Offset?: number
  /**
   * 页面长度，默认为20
   */
  Limit?: number
  /**
   * 过滤条件。
<br>SnapshotId - Array of String - 是否必填：否 -（过滤条件）按快照ID过滤。
<br>SnapshotName - Array of String - 是否必填：否 -（过滤条件）按照快照名称过滤。
<br>FileSystemId - Array of String - 是否必填：否 -（过滤条件）按文件系统ID过滤。
<br>FsName - Array of String - 是否必填：否 -（过滤条件）按文件系统名过滤。
<br>Status - Array of String - 是否必填：否 -（过滤条件）按照快照状态过滤。状态分类：creating：创建中 | available：运行中 | deleting：删除中 | rollbacking_new：由快照创建新文件系统中 | create-failed：创建失败。
<br>tag-key - Array of String - 是否必填：否 -（过滤条件）按照标签键进行过滤。
<br>tag:tag-key - Array of String - 是否必填：否 -（过滤条件）按照标签键值对进行过滤。 tag-key 使用具体的标签键进行替换。
   */
  Filters?: Array<Filter>
  /**
   * 按创建时间排序取值
   */
  OrderField?: string
  /**
   * 排序；升序或者降序
   */
  Order?: string
}

/**
 * UpdateCfsFileSystemSizeLimit返回参数结构体
 */
export interface UpdateCfsFileSystemSizeLimitResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAutoDeletePolicies返回参数结构体
 */
export interface DescribeAutoDeletePoliciesResponse {
  /**
   * <p>自动清理策略列表</p>
   */
  Policies?: Array<AutoDeletePolicy>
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
 * UpdateAutoSnapshotPolicy请求参数结构体
 */
export interface UpdateAutoSnapshotPolicyRequest {
  /**
   * 解绑的快照策略ID，可以通过[DescribeAutoSnapshotPolicies](https://cloud.tencent.com/document/api/582/80208) 查询获取
   */
  AutoSnapshotPolicyId: string
  /**
   * 快照策略名称，不超过64个字符
   */
  PolicyName?: string
  /**
   * 快照定期备份，按照星期一到星期日。 1代表星期一，7代表星期日，与DayOfMonth，IntervalDays 三者选一个
   */
  DayOfWeek?: string
  /**
   * 快照定期备份在一天的哪一小时
   */
  Hour?: string
  /**
   * 快照保留天数
   */
  AliveDays?: number
  /**
   * 是否激活定期快照功能；1代表激活，0代表未激活
   */
  IsActivated?: number
  /**
   * 定期快照在每月的第几天创建快照，该参数与DayOfWeek,IntervalDays 三者选一
   */
  DayOfMonth?: string
  /**
   * 间隔天数定期执行快照，该参数与DayOfWeek,DayOfMonth 三者选一
   */
  IntervalDays?: number
}

/**
 * UpdateCfsFileSystemSizeLimit请求参数结构体
 */
export interface UpdateCfsFileSystemSizeLimitRequest {
  /**
   * 文件系统容量限制大小，输入范围0-1073741824, 单位为GB；其中输入值为0时，表示不限制文件系统容量。
   */
  FsLimit: number
  /**
   * 文件系统 ID，此功能需要开白使用，请[提交工单](https://console.cloud.tencent.com/workorder/category?from=ticket-tab)进行申请。当前仅支持通用标准型文件系统设置存储容量上限。该参数通过[查询文件系统](https://cloud.tencent.com/document/product/582/38170)获取。
   */
  FileSystemId: string
}

/**
 * DeleteDataRetrieval返回参数结构体
 */
export interface DeleteDataRetrievalResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCfsRules返回参数结构体
 */
export interface DescribeCfsRulesResponse {
  /**
   * 权限组规则列表
   */
  RuleList?: Array<PGroupRuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsFileSystemPGroup返回参数结构体
 */
export interface UpdateCfsFileSystemPGroupResponse {
  /**
   * 权限组 ID
   */
  PGroupId?: string
  /**
   * 文件系统 ID
   */
  FileSystemId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindAccessCert返回参数结构体
 */
export interface BindAccessCertResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAutoSnapshotPolicy返回参数结构体
 */
export interface UpdateAutoSnapshotPolicyResponse {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 绑定快照策略的文件系统信息
 */
export interface FileSystemByPolicy {
  /**
   * 文件系统名称
   */
  CreationToken?: string
  /**
   * 文件系统ID
   */
  FileSystemId?: string
  /**
   * 文件系统大小，单位Byte
   */
  SizeByte?: number
  /**
   * 存储类型，HP：通用性能型；SD：通用标准型；TP:turbo性能型；TB：turbo标准型；THP：吞吐型
   */
  StorageType?: string
  /**
   * 快照总大小，单位GiB
   */
  TotalSnapshotSize?: number
  /**
   * 文件系统创建时间
   */
  CreationTime?: string
  /**
   * 文件系统所在区ID
   */
  ZoneId?: number
}

/**
 * 快照操作日志
 */
export interface SnapshotOperateLog {
  /**
   * 操作类型
CreateCfsSnapshot：创建快照
DeleteCfsSnapshot：删除快照
CreateCfsFileSystem：创建文件系统
UpdateCfsSnapshotAttribute：更新快照
   */
  Action?: string
  /**
   * 操作时间
   */
  ActionTime?: string
  /**
   * 操作名称
CreateCfsSnapshot
DeleteCfsSnapshot
CreateCfsFileSystem
UpdateCfsSnapshotAttribute
   */
  ActionName?: string
  /**
   * 操作者uin
   */
  Operator?: string
  /**
   * 1-任务进行中；2-任务成功；3-任务失败
   */
  Result?: number
}

/**
 * 快照信息
 */
export interface SnapshotInfo {
  /**
   * <p>创建快照时间</p>
   */
  CreationTime?: string
  /**
   * <p>快照名称</p>
   */
  SnapshotName?: string
  /**
   * <p>快照ID</p>
   */
  SnapshotId?: string
  /**
   * <p>快照状态，creating-创建中；available-运行中；deleting-删除中；rollbacking-new 创建新文件系统中；create-failed 创建失败</p>
   */
  Status?: string
  /**
   * <p>地域名称</p>
   */
  RegionName?: string
  /**
   * <p>文件系统ID</p>
   */
  FileSystemId?: string
  /**
   * <p>快照大小</p><p>单位：MiB</p>
   */
  Size?: number
  /**
   * <p>保留时长天</p>
   */
  AliveDay?: number
  /**
   * <p>快照进度百分比，1表示1% 范围1-100</p>
   */
  Percent?: number
  /**
   * <p>账号ID</p>
   */
  AppId?: number
  /**
   * <p>快照删除时间</p>
   */
  DeleteTime?: string
  /**
   * <p>文件系统名称</p>
   */
  FsName?: string
  /**
   * <p>快照标签</p>
   */
  Tags?: Array<TagInfo>
  /**
   * <p>快照类型，general为通用系列快照，turbo为Turbo系列快照</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotType?: string
  /**
   * <p>实际快照时间，反映快照对应文件系统某个时刻的数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotTime?: string
  /**
   * <p>快照完成时间</p>
   */
  FinishTime?: string
}

/**
 * 挂载点信息
 */
export interface MountInfo {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId?: string
  /**
   * <p>挂载点 ID</p>
   */
  MountTargetId?: string
  /**
   * <p>挂载点 IP</p>
   */
  IpAddress?: string
  /**
   * <p>挂载根目录</p>
   */
  FSID?: string
  /**
   * <p>挂载点状态，包括creating：创建中；available：运行中；<br>deleting：删除中；<br>create_failed： 创建失败</p>
   */
  LifeCycleState?: string
  /**
   * <p>网络类型，包括VPC,CCN</p>
   */
  NetworkInterface?: string
  /**
   * <p>私有网络 ID</p>
   */
  VpcId?: string
  /**
   * <p>私有网络名称</p>
   */
  VpcName?: string
  /**
   * <p>子网 Id</p>
   */
  SubnetId?: string
  /**
   * <p>子网名称</p>
   */
  SubnetName?: string
  /**
   * <p>CFS Turbo使用的云联网ID</p>
   */
  CcnID?: string
  /**
   * <p>云联网中CFS Turbo使用的网段</p>
   */
  CidrBlock?: string
  /**
   * <p>占用用户ip列表</p>
   */
  ServerList?: Array<string>
  /**
   * <p>是否占用超过200个ip</p>
   */
  ServerListTruncated?: boolean
}

/**
 * BindAutoSnapshotPolicy返回参数结构体
 */
export interface BindAutoSnapshotPolicyResponse {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsFileSystemPGroup请求参数结构体
 */
export interface UpdateCfsFileSystemPGroupRequest {
  /**
   * 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取
   */
  PGroupId: string
  /**
   * 文件系统 ID，通过[查询文件系统接口](https://cloud.tencent.com/document/api/582/38170)获取
   */
  FileSystemId: string
}

/**
 * DescribeAccessCerts返回参数结构体
 */
export interface DescribeAccessCertsResponse {
  /**
   * <p>访问凭证列表</p>
   */
  Certs?: Array<CFSCerts>
  /**
   * <p>访问凭证数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMigrationTask返回参数结构体
 */
export interface CreateMigrationTaskResponse {
  /**
   * <p>迁移任务 ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAutoSnapshotPolicy返回参数结构体
 */
export interface DeleteAutoSnapshotPolicyResponse {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DownloadAccessCert请求参数结构体
 */
export interface DownloadAccessCertRequest {
  /**
   * <p>访问凭证ID</p>
   */
  CertId: string
  /**
   * <p>凭证读写类型。其中，通用凭证控制仅支持下载读写凭证，配置 RO 下载将不生效，文件后缀为.pem；Turbo凭证支持下载读写凭证、只读凭证，文件后缀.key。</p><p>枚举值：</p><ul><li>RO： 只读凭证，仅Turbo系列文件系统支持，通用系列文件凭证配置后不生效。</li><li>RW： 读写凭证。</li></ul><p>默认值：RW</p>
   */
  AccessMode?: string
}

/**
 * DeleteCfsRule返回参数结构体
 */
export interface DeleteCfsRuleResponse {
  /**
   * 规则 ID
   */
  RuleId?: string
  /**
   * 权限组 ID
   */
  PGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAccessCert请求参数结构体
 */
export interface UpdateAccessCertRequest {
  /**
   * <p>访问凭证ID</p>
   */
  CertId: string
  /**
   * <p>访问凭证描述</p>
   */
  CertDesc: string
}

/**
 * UpdateCfsSnapshotAttribute返回参数结构体
 */
export interface UpdateCfsSnapshotAttributeResponse {
  /**
   * 文件系统快照ID
   */
  SnapshotId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsPGroup请求参数结构体
 */
export interface UpdateCfsPGroupRequest {
  /**
   * 权限组 ID，可通过[DescribeCfsPGroups接口](https://cloud.tencent.com/document/api/582/38157)获取
   */
  PGroupId: string
  /**
   * 权限组名称，1-64个字符且只能为中文，字母，数字，下划线或横线
   */
  Name?: string
  /**
   * 权限组描述信息，1-255个字符。 Name和Descinfo不能同时为空
   */
  DescInfo?: string
}

/**
 * DeleteDataFlow请求参数结构体
 */
export interface DeleteDataFlowRequest {
  /**
   * 数据流动管理 ID
   */
  DataFlowId: string
  /**
   * 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取
   */
  FileSystemId?: string
}

/**
 * ModifyLifecyclePolicy返回参数结构体
 */
export interface ModifyLifecyclePolicyResponse {
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SetUserQuota返回参数结构体
 */
export interface SetUserQuotaResponse {
  /**
   * <p>UID/GID信息</p>
   */
  UserId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Tag信息单元
 */
export interface TagInfo {
  /**
   * 标签键
   */
  TagKey: string
  /**
   * 标签值
   */
  TagValue: string
}

/**
 * DescribeCfsPGroups请求参数结构体
 */
export type DescribeCfsPGroupsRequest = null

/**
 * DeleteCfsPGroup返回参数结构体
 */
export interface DeleteCfsPGroupResponse {
  /**
   * 权限组 ID
   */
  PGroupId?: string
  /**
   * 用户 ID
   */
  AppId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCfsSnapshotAttribute请求参数结构体
 */
export interface UpdateCfsSnapshotAttributeRequest {
  /**
   * 快照ID，可以通过[DescribeCfsSnapshots](https://cloud.tencent.com/document/api/582/80206) 查询获取
   */
  SnapshotId: string
  /**
   * 文件系统快照名称，与AliveDays 必须填一个，快照名称，支持不超过64字符长度，支持中文、数字、_、-
   */
  SnapshotName?: string
  /**
   * 文件系统快照保留天数，与SnapshotName必须填一个，如果原来是永久保留时间，不允许修改成短期有效期
   */
  AliveDays?: number
}

/**
 * DescribeUserQuota返回参数结构体
 */
export interface DescribeUserQuotaResponse {
  /**
   * UserQuota条目总数
   */
  TotalCount?: number
  /**
   * UserQuota条目
   */
  UserQuotaInfo?: Array<UserQuota>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLifecyclePolicy请求参数结构体
 */
export interface ModifyLifecyclePolicyRequest {
  /**
   * 生命周期管理策略名称，中文/英文/数字/下划线/中划线的组合，不超过64个字符
   */
  LifecyclePolicyName: string
  /**
   * 生命周期管理策略关联的管理规则列表
   */
  LifecycleRules: Array<LifecycleRule>
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID: string
}

/**
 * DeleteLifecyclePolicy请求参数结构体
 */
export interface DeleteLifecyclePolicyRequest {
  /**
   * 生命周期管理策略ID
   */
  LifecyclePolicyID: string
}

/**
 * 分层存储详细信息
 */
export interface TieringDetailInfo {
  /**
   * <p>低频存储容量</p><p>单位：Byte, B, 字节</p>
   */
  TieringSizeInBytes?: number
  /**
   * <p>冷存储容量</p><p>单位：Byte, B, 字节</p>
   */
  SecondaryTieringSizeInBytes?: number
}

/**
 * UnbindAccessCert返回参数结构体
 */
export interface UnbindAccessCertResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLifecyclePolicy请求参数结构体
 */
export interface CreateLifecyclePolicyRequest {
  /**
   * 生命周期管理策略名称，中文/英文/数字/下划线/中划线的组合，不超过64个字符
   */
  LifecyclePolicyName: string
  /**
   * 生命周期管理策略关联的管理规则列表
   */
  LifecycleRules: Array<LifecycleRule>
}

/**
 * 权限组数组
 */
export interface PGroupInfo {
  /**
   * 权限组ID
   */
  PGroupId?: string
  /**
   * 权限组名称
   */
  Name?: string
  /**
   * 描述信息
   */
  DescInfo?: string
  /**
   * 创建时间
   */
  CDate?: string
  /**
   * 关联文件系统个数
   */
  BindCfsNum?: number
}

/**
 * CreateCfsRule返回参数结构体
 */
export interface CreateCfsRuleResponse {
  /**
   * <p>规则 ID</p>
   */
  RuleId?: string
  /**
   * <p>权限组 ID</p>
   */
  PGroupId?: string
  /**
   * <p>客户端 IP</p>
   */
  AuthClientIp?: string
  /**
   * <p>读写权限</p>
   */
  RWPermission?: string
  /**
   * <p>用户权限</p>
   */
  UserPermission?: string
  /**
   * <p>优先级</p>
   */
  Priority?: number
  /**
   * <p>权限组规则备注描述</p>
   */
  RuleDescription?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopMigrationTask返回参数结构体
 */
export interface StopMigrationTaskResponse {
  /**
   * 迁移任务Id
   */
  TaskId?: string
  /**
   * 迁移状态。0: 已完成；1: 创建中；2: 运行中；3: 终止中；4: 已终止；5: 创建失败；6: 运行失败；7: 结束中；8: 删除中；9: 等待中
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAccessCert返回参数结构体
 */
export interface CreateAccessCertResponse {
  /**
   * <p>凭证唯一标识</p>
   */
  CertId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopMigrationTask请求参数结构体
 */
export interface StopMigrationTaskRequest {
  /**
   * 迁移任务Id
   */
  TaskId: string
}

/**
 * DeleteAutoDeletePolicy请求参数结构体
 */
export interface DeleteAutoDeletePolicyRequest {
  /**
   * <p>文件系统 ID</p>
   */
  FileSystemId: string
  /**
   * <p>自动清理策略ID</p>
   */
  PolicyId: string
}

/**
 * DescribeAutoSnapshotPolicies返回参数结构体
 */
export interface DescribeAutoSnapshotPoliciesResponse {
  /**
   * 快照策略总个数
   */
  TotalCount?: number
  /**
   * 快照策略信息
   */
  AutoSnapshotPolicies?: Array<AutoSnapshotPolicyInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAccessCert请求参数结构体
 */
export interface DeleteAccessCertRequest {
  /**
   * 访问凭证ID
   */
  CertId: string
}

/**
 * ModifyDataFlow请求参数结构体
 */
export interface ModifyDataFlowRequest {
  /**
   * 数据流动管理 ID ，通过查询数据流动接口获取
   */
  DataFlowId: string
  /**
   * 文件系统 ID ，通过查询文件系统 [DescribeCfsFileSystems](https://cloud.tencent.com/document/product/582/38170) 获取
   */
  FileSystemId: string
  /**
   * 数据流动名称；支持不超过64字符长度，支持中文、数字、_、-
   */
  DataFlowName?: string
  /**
   * 密钥 ID
   */
  SecretId?: string
  /**
   * 密钥 key
   */
  SecretKey?: string
  /**
   * KafkaConsumer 消费时使用的Topic参数
   */
  UserKafkaTopic?: string
  /**
   * 服务地址
   */
  ServerAddr?: string
  /**
   * name
   */
  UserName?: string
  /**
   * Kafka消费用户密码
   */
  Password?: string
  /**
   * 元数据增量更新开关；1开启，0关闭
   */
  AutoRefresh?: number
}

/**
 * DescribeCfsSnapshotOverview请求参数结构体
 */
export type DescribeCfsSnapshotOverviewRequest = null

/**
 * UnbindAutoSnapshotPolicy返回参数结构体
 */
export interface UnbindAutoSnapshotPolicyResponse {
  /**
   * 快照策略ID
   */
  AutoSnapshotPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 生命周期管理策略关联目录的绝对路径
 */
export interface PathInfo {
  /**
   * 文件系统ID
   */
  FileSystemId: string
  /**
   * 目录绝对路径
   */
  Path: string
  /**
   * 数据流动Id
   */
  DataFlowId?: string
}

/**
 * CreateAutoSnapshotPolicy请求参数结构体
 */
export interface CreateAutoSnapshotPolicyRequest {
  /**
   * 快照重复时间点,0-23，小时
   */
  Hour: string
  /**
   * 策略名称,限制64个字符数量仅支持输入中文、字母、数字、_或-
   */
  PolicyName?: string
  /**
   * 快照重复日期，星期一到星期日。 1代表星期一、7代表星期天，与DayOfMonth，IntervalDays 三者选一
   */
  DayOfWeek?: string
  /**
   * 快照保留时长，单位天，默认永久0
   */
  AliveDays?: number
  /**
   * 快照按月重复，每月1-31号，选择一天，每月将在这一天自动创建快照；例如1 代表1号；与DayOfWeek，IntervalDays 三者选一
   */
  DayOfMonth?: string
  /**
   * 间隔天数，与DayOfWeek，DayOfMonth 三者选一
   */
  IntervalDays?: number
  /**
   * 快照策略标签
   */
  ResourceTags?: Array<TagInfo>
}

/**
 * CreateDataFlow请求参数结构体
 */
export interface CreateDataFlowRequest {
  /**
   * <p>文件系统 ID ，通过查询文件系统 <a href="https://cloud.tencent.com/document/product/582/38170">DescribeCfsFileSystems</a> 获取</p>
   */
  FileSystemId: string
  /**
   * <p>源端数据类型；包含S3_COS，S3_L5</p>
   */
  SourceStorageType: string
  /**
   * <p>源端存储地址</p>
   */
  SourceStorageAddress: string
  /**
   * <p>源端路径</p>
   */
  SourcePath: string
  /**
   * <p>设置数据流动时指定的文件系统内目标路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需将对象存储上的源端目录与挂载路径下的 test1/test2 建立映射关系，则入参值为 /cfs/subdir/test1/test2</li></ul>
   */
  TargetPath: string
  /**
   * <p>密钥 ID</p>
   */
  SecretId: string
  /**
   * <p>密钥 key</p>
   */
  SecretKey: string
  /**
   * <p>数据流动名称；支持不超过64字符长度，支持中文、数字、_、-</p>
   */
  DataFlowName?: string
  /**
   * <p>0：不开启自动更新  1：开启自动更新</p>
   */
  AutoRefresh?: number
  /**
   * <p>KafkaConsumer 消费时使用的Topic参数</p>
   */
  UserKafkaTopic?: string
  /**
   * <p>服务地址 示例值：kafkaconsumer-ap-beijing.cls.tencentyun.com:9095</p>
   */
  ServerAddr?: string
  /**
   * <p>Kafka消费用户名.示例值：name</p>
   */
  UserName?: string
  /**
   * <p>Kafka消费用户密码。默认${SecretId}#${SecretKey}。</p>
   */
  Password?: string
}

/**
 * DeleteAutoDeletePolicy返回参数结构体
 */
export interface DeleteAutoDeletePolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDataFlow返回参数结构体
 */
export interface DescribeDataFlowResponse {
  /**
   * 查询总数量
   */
  TotalCount?: number
  /**
   * 无
   */
  DataFlows?: Array<DataFlowInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DoDirectoryOperation请求参数结构体
 */
export interface DoDirectoryOperationRequest {
  /**
   * <p>文件系统 ID。当前仅 Turbo 系列文件系统支持调用此接口，通用系列文件系统（含增强型）不支持调用。</p>
   */
  FileSystemId: string
  /**
   * <p>create：创建目录，等同于mkdir。<br>check：确认目录是否存在，等同于stat。<br>move：对文件/目录进行重命名，等同于mv。</p>
   */
  OpetationType: string
  /**
   * <p>系统会默认递归创建路径中的所有父级目录。路径必须从 /cfs/ 开始，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。<br>示例：</p><ul><li><p>若操作为 create/check</p><ul><li>若挂载的是CFS根目录 /，需在挂载路径下创建/检查是否存在 test1/test2，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需在挂载路径下创建/检查是否存在 test1/test2，则入参值为 /cfs/subdir/test1/test2</li></ul></li><li><p>若操作为 move</p><ul><li>若挂载的是CFS根目录 /，需在挂载路径下移动 test1/test2 下的文件到 DestPath，则入参值为 /cfs/test1/test2</li><li>若挂载的是CFS子目录 /subdir，需在挂载路径下挂载路径下移动 test1/test2 下的文件到 DestPath，则入参值为 /cfs/subdir/test1/test2</li></ul></li></ul>
   */
  DirectoryPath: string
  /**
   * <p>创建目录的权限，若不传，默认为0755。若OperationType为 check，此值无实际意义。</p>
   */
  Mode?: string
  /**
   * <p>mv 操作的目标目录路径，必须以 /cfs/ 开头，代表文件存储实例内部的逻辑路径，而非本地挂载点路径。<br>示例：</p><ul><li>若挂载的是CFS根目录 /，需将 DirectoryPath 下的文件移动到挂载路径下的 test3/test4，则入参值为 /cfs/test3/test4</li><li>若挂载的是CFS子目录 /subdir，需将 DirectoryPath 下的文件移动到挂载路径下的 test3/test4，则入参值为 /cfs/subdir/ test3/test4</li></ul>
   */
  DestPath?: string
}
