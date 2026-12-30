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
 * CreateFileBackupSource返回参数结构体
 */
export interface CreateFileBackupSourceResponse {
  /**
   * <p>备份源 ID（bs-xxx）</p>
   */
  BackupSourceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCopyPairsDeniedActions返回参数结构体
 */
export interface DescribeCopyPairsDeniedActionsResponse {
  /**
   * 复制对操作掩码列表，返回每个复制对被禁止执行的操作
   */
  CopyPairDeniedActionSet?: Array<CopyPairDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份详情
 */
export interface BackupDetail {
  /**
   * 备份组ID
   */
  BackupId?: string
  /**
   * 实例ID
   */
  InstanceId?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 备份策略ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoBackupPolicyId?: string
  /**
   * 备份和云盘绑定关系
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupBindDisk?: Array<ApplyDisk>
}

/**
 * DescribeFileBackupPlans请求参数结构体
 */
export interface DescribeFileBackupPlansRequest {
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li><li>CreatedTime： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>过滤条件。支持: instance-id, plan-id, plan-name, status, auto-backup-policy-id</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM 文件备份</li><li>CFS_AGENT： 文件系统备份</li><li>COS_AGENT： COS备份</li></ul><p>默认值：CVM_AGENT</p>
   */
  ResourceType?: string
}

/**
 * ReportGatewayHeartbeat返回参数结构体
 */
export interface ReportGatewayHeartbeatResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCopyPairs请求参数结构体
 */
export interface DescribeCopyPairsRequest {
  /**
   * <p>要查询复制对的类型，可选值：DISK、INSTANCE、CFS</p>
   */
  CopyPairType: string
  /**
   * <p>要查询复制对ID列表</p>
   */
  CopyPairIds?: Array<string>
  /**
   * <p>过滤条件。</p><ul><li>copy-pair-id - Array of String - 是否必填：否 - 按复制对ID过滤。实例复制对（入参 CopyPairType 为 INSTANCE）取值格式为 cvmcopypair-xxxxxxxx，云硬盘/文件系统复制对取值格式为 copypair-xxxxxxxx，格式非法将报错。</li><li>copy-pair-name - Array of String - 是否必填：否 - 按复制对名称过滤，模糊匹配，多个取值之间为“或”关系。</li><li>copy-pair-state - Array of String - 是否必填：否 - 按复制对状态过滤，取值：CREATING（创建中）、INIT（初始化）、RUNNING（启动中）、FULL_COPYING（全量复制中）、INC_COPYING（增量同步中）、COPY_FAILED（复制失败）、STOPPED（已停止）、SWITCHING（故障切换中）、SWITCH_SUCCESS（故障切换成功）、SWITCH_FAILED（故障切换失败）、REVERSE_WATTING（切换方向待启动）、TORECYCLE（待回收）、DELETED（已删除）。传入 TORECYCLE 时额外返回处于隔离状态的复制对；未传 TORECYCLE 时不返回隔离状态的复制对。取值非法将报错。</li><li>source-resource-id - Array of String - 是否必填：否 - 按源端资源ID过滤，取值形态由入参 CopyPairType 决定：DISK 为云硬盘ID、CFS 为文件系统ID、INSTANCE 为实例ID。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-resource-id - Array of String - 是否必填：否 - 按目标端资源ID过滤，取值形态同 source-resource-id。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>protected-resource-id - Array of String - 是否必填：否 - 按受保护资源ID过滤，仅在入参 CopyPairType 为 INSTANCE（按源实例ID匹配）或 CFS（按源文件系统ID匹配）时生效。</li><li>disaster-recovery-site-pair-id - Array of String - 是否必填：否 - 按容灾站点对ID过滤，取值格式为 sitepair-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-protect-group-id - Array of String - 是否必填：否 - 按容灾保护组ID过滤，取值格式为 pg-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-type - Array of String - 是否必填：否 - 按容灾类型过滤，取值：CROSS_ZONE（跨可用区容灾）、CROSS_REGION（跨地域容灾）、CROSS_CLOUD（跨云容灾）。取值非法将报错。</li><li>create-from - Array of String - 是否必填：否 - 按复制对创建端过滤，取值：LOCAL（本端创建）、PEER（对端创建）。取值非法将报错。</li><li>source-zone - Array of String - 是否必填：否 - 按源端可用区过滤，取值为当前地域的可用区ID（如 ap-guangzhou-1），取值非法将报错。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-zone - Array of String - 是否必填：否 - 按目标端可用区过滤，取值为可用区ID；因可能为其他地域的可用区，不做取值校验。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>source-region - Array of String - 是否必填：否 - 按源端地域过滤，取值为地域ID（如 ap-guangzhou）；因可能为其他云的地域，不做取值校验。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-region - Array of String - 是否必填：否 - 按目标端地域过滤，取值为当前配置支持的地域ID，取值非法将报错。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>query-protected-resource - Array of String - 是否必填：否 - 查询本端受保护资源，取值：true、false（不区分大小写）。该过滤条件一经传入即生效，筛选出对端创建的正向复制对、本端创建的反向复制对以及全部跨可用区复制对；传 true 与传 false 效果相同。</li><li>if-can-failover - Array of String - 是否必填：否 - 按是否可执行故障切换过滤，取值：true、false（不区分大小写）。传 true 返回存在保护点且状态为 INC_COPYING、SWITCH_FAILED、STOPPED 的复制对，传 false 返回其余复制对；true 与 false 同时传入时该过滤条件不生效，返回全部复制对。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>输出结果按升序还是降序，可选值：ASC、DESC</p>
   */
  Order?: string
  /**
   * <p>输出结果的排序字段，可选值：CREATE_TIME</p>
   */
  OrderField?: string
  /**
   * <p>是否要查询保护时间点列表，默认 false。当设置为 true 时，必须同时传入 CopyPairIds 参数。</p>
   */
  QueryProtectionTime?: boolean
  /**
   * <p>是否查询跨云+非跨云全部复制对，默认 false</p>
   */
  GetAllCopyPair?: boolean
  /**
   * <p>是否要查询 CVM 创建参数（仅对延迟创建模式且目标 CVM 未创建的复制对生效），默认为true。为 true 时，每条 deferred_create=1 AND target_cvm_created=0 的 CVM 复制对出参会附带 CvmCreateParams 字段</p>
   */
  QueryCvmCreateParams?: boolean
  /**
   * <p>复制对创建来源过滤。不传则查询所有；传 LOCAL 仅查本端创建的复制对，传 PEER 仅查对端创建的复制对。</p><p>枚举值：</p><ul><li>LOCAL： 仅查本端创建的复制对</li><li>PEER： 仅查对端创建的复制对</li></ul>
   */
  CreateFrom?: string
}

/**
 * DescribeBackupVaultsDeniedActions请求参数结构体
 */
export interface DescribeBackupVaultsDeniedActionsRequest {
  /**
   * 备份库ID列表
   */
  VaultIds: Array<string>
}

/**
 * 备份高级保留策略
 */
export interface AdvancedRetentionPolicy {
  /**
   * 保留设定天数中的每天最新的一个备份
   */
  Days: number
  /**
   * 保留设置周中的每周最新的一个备份
   */
  Weeks: number
  /**
   * 保留设置月内的每月最新的一个备份
   */
  Months: number
  /**
   * 保留设置年内的每年最新的一个备份
   */
  Years: number
}

/**
 * UnbindAutoBackupPolicy请求参数结构体
 */
export type UnbindAutoBackupPolicyRequest = null

/**
 * DescribeCopyPairsDeniedActions请求参数结构体
 */
export interface DescribeCopyPairsDeniedActionsRequest {
  /**
   * 复制对ID列表
   */
  CopyPairIds: Array<string>
  /**
   * 要查询复制对的类型，枚举值：DISK（云硬盘）、INSTANCE（云服务器）、CFS（文件存储）
   */
  CopyPairType: string
}

/**
 * DescribeFileBackupSources返回参数结构体
 */
export interface DescribeFileBackupSourcesResponse {
  /**
   * <p>符合条件的总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>数据源详情</p>
   */
  BackupSourceSet?: Array<FileBackupSource>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述了 “基础” 服务相关的信息
 */
export interface BasicServicesSettings {
  /**
   * 是否开启基础服务。取值范围：TRUE（开启）/FALSE（不开启）。默认取值：TRUE。
   */
  Enabled?: boolean
}

/**
 * 描述了 “云安全” 服务相关的信息
 */
export interface RunSecurityServiceEnabled {
  /**
   * 是否开启该服务。取值范围：TRUE（开启）/FALSE（不开启）。默认取值：TRUE。
   */
  Enabled?: boolean
}

/**
 * ModifyCopyPairAttribute请求参数结构体
 */
export interface ModifyCopyPairAttributeRequest {
  /**
   * <p>要修改属性的复制对ID</p>
   */
  CopyPairId: string
  /**
   * <p>要修改的复制对类型，可选值：INSTANCE。</p><p>枚举值：</p><ul><li>INSTANCE： CVM复制对</li></ul>
   */
  CopyPairType?: string
  /**
   * <p>修改复制对名称（长度最大支持 64 个字符）</p>
   */
  CopyPairName?: string
  /**
   * <p>容灾端实例类型（仅容灾端CVM未创建时可修改）</p>
   */
  InstanceType?: string
  /**
   * <p>容灾端实例VPC IP（仅容灾端CVM未创建时可修改）</p>
   */
  PrivateIpAddress?: string
  /**
   * <p>是否使用默认IP，与PrivateIpAddress互斥，不能同时使用（仅容灾端CVM未创建时可修改）</p>
   */
  UseDefaultPrivateIp?: boolean
  /**
   * <p>实例登录设置，需要修改的时候才传（仅容灾端CVM未创建时可修改）</p>
   */
  LoginSettings?: LoginSettings
  /**
   * <p>是否自动生成密码，与LoginSettings互斥，不能同时使用（仅容灾端CVM未创建时可修改）</p>
   */
  UseDefaultPassword?: boolean
  /**
   * <p>容灾端 CVM Host Name，传空字符串代表改为默认生成（仅容灾端CVM未创建时可修改）</p>
   */
  HostName?: string
}

/**
 * 整机备份计划
 */
export interface BackupPlan {
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>备份策略ID</p>
   */
  AutoBackupPolicyId?: string
  /**
   * <p>修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>APP ID。<b>仅运营端查询（AppId=1）时返回</b>；普通租户查询的响应中不包含该字段。</p>
   */
  AppId?: number
  /**
   * <p>备份数量</p>
   */
  BackupCount?: number
  /**
   * <p>上次执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTriggerTime?: string
  /**
   * <p>上次执行错误信息，如果为空表示上次执行成功。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastTriggerError?: string
  /**
   * <p>备份计划最近一次备份的执行状态。该字段反映最近一次备份动作的结果，而非当前备份组的状态；备份点被删除不会改变该结果。若该备份计划从未触发过备份，则返回 null。</p><p>枚举值：</p><ul><li>SUCCESS： 最近一次备份成功</li><li>CREATING： 最近一次备份进行中</li><li>FAILED： 最近一次备份失败</li></ul><p>默认值：null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestBackupState?: string
}

/**
 * 过滤条件
 */
export interface FilterModel {
  /**
   * 过滤器名，此参数必填。
   */
  Name?: string
  /**
   * 过滤器值，此参数必填。
   */
  Values?: Array<string>
}

/**
 * 云盘信息
 */
export interface DiskModel {
  /**
   * <p>云盘类型</p>
   */
  DiskType?: string
  /**
   * <p>云盘大小（单位GB，范围 (0, 32000]）</p>
   */
  DiskSize?: number
  /**
   * <p>是否随实例删除（仅 DataDisks 元素能传）</p>
   */
  DeleteWithInstance?: boolean
}

/**
 * DeleteAutoBackupPolicies返回参数结构体
 */
export interface DeleteAutoBackupPoliciesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunCopyPairTasks请求参数结构体
 */
export interface RunCopyPairTasksRequest {
  /**
   * 复制对ID列表
   */
  CopyPairIds: Array<string>
  /**
   * 要启动复制对的类型（DISK/INSTANCE/CFS）
   */
  CopyPairType: string
}

/**
 * DeleteFileBackupPlans请求参数结构体
 */
export interface DeleteFileBackupPlansRequest {
  /**
   * <p>备份计划 ID 列表</p>
   */
  PlanIds: Array<string>
}

/**
 * 共同备份点信息
 */
export interface CommonBackupPoint {
  /**
   * 共同时间点（精确到小时）
   */
  BackupCommonTime?: string
  /**
   * 共同备份点信息
   */
  BackupDetailSet?: Array<BackupDetail>
}

/**
 * DescribeBackupVaults请求参数结构体
 */
export interface DescribeBackupVaultsRequest {
  /**
   * <p>备份库ID列表</p>
   */
  VaultIds?: Array<string>
  /**
   * <p>过滤条件，支持vault-id、vault-name、status</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p><p>取值范围：[1, 100]</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * CreateAutoBackupPolicy请求参数结构体
 */
export interface CreateAutoBackupPolicyRequest {
  /**
   * <p>定期备份的执行策略。</p>
   */
  Policy: Array<Policy>
  /**
   * <p>通过该定期备份策略创建的备份是否永久保留。false表示非永久保留，true表示永久保留，默认为false。</p>
   */
  IsPermanent?: boolean
  /**
   * <p>定期备份策略的名称。</p>
   */
  AutoBackupPolicyName?: string
  /**
   * <p>是否激活定期备份策略。</p>
   */
  IsActivated?: boolean
  /**
   * <p>通过定期备份策略创建出的备份保留时间。本参数与 RetentionMonths、RetentionAmount 互斥，不可同时传入。当 IsPermanent 为 false 或不传时，RetentionDays / RetentionMonths / RetentionAmount / AdvancedRetentionPolicy 必须传入至少一项有效值。</p>
   */
  RetentionDays?: number
  /**
   * <p>该定期备份策略创建的备份可以保留的月数。本参数与 RetentionDays、RetentionAmount 互斥，不可同时传入。当 IsPermanent 为 false 或不传时，RetentionDays / RetentionMonths / RetentionAmount / AdvancedRetentionPolicy 必须传入至少一项有效值。</p>
   */
  RetentionMonths?: number
  /**
   * <p>通过该定期备份策略最多保留的备份个数，超过该个数限制后自动删除最先创建的备份。本参数与 RetentionDays、RetentionMonths互斥，不可同时传入。当 IsPermanent 为 false 或不传时，RetentionDays / RetentionMonths / RetentionAmount / AdvancedRetentionPolicy 必须传入至少一项有效值。</p>
   */
  RetentionAmount?: number
  /**
   * <p>备份存储类型。COMMON表示走普通模式（不需要备份库），VAULT表示走备份库（必须关联一个备份库）。默认为COMMON</p>
   */
  StorageType?: string
  /**
   * <p>备份库ID，创建agent备份策略时必须指定。当StorageType为VAULT时必传。</p>
   */
  VaultId?: string
  /**
   * <p>定期备份高级保留策略，该参数不可与 IsPermanent 参数冲突。当 IsPermanent 为 false 或不传、且未传入 RetentionDays / RetentionMonths / RetentionAmount 时，必须传入本参数。</p>
   */
  AdvancedRetentionPolicy?: AdvancedRetentionPolicy
}

/**
 * ModifySitePairAttribute请求参数结构体
 */
export interface ModifySitePairAttributeRequest {
  /**
   * 要修改属性的容灾站点id
   */
  SitePairId: string
  /**
   * 容灾站点名称
   */
  SitePairName?: string
}

/**
 * RunCopyPairTasks返回参数结构体
 */
export interface RunCopyPairTasksResponse {
  /**
   * 已启动复制任务的复制对ID列表
   */
  CopyPairIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 跨云信息
 */
export interface CrossCloudDetails {
  /**
   * 源端云名称（跨云对端云名称）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCloudName?: string
  /**
   * 目标端云名称（跨云本端云名称）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetCloudName?: string
  /**
   * 源端云AppId
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceAppId?: number
  /**
   * 源端云主账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceUin?: string
  /**
   * 源端云子账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceSubAccountUin?: string
  /**
   * 源端云用户名
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceUserName?: string
  /**
   * 目标端云AppId
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetAppId?: number
  /**
   * 目标端云主账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetUin?: string
  /**
   * 目标端云子账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSubAccountUin?: string
  /**
   * 对端云的地域显示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerRegionName?: string
  /**
   * 对端云的可用区显示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerZoneName?: string
  /**
   * 对端云的VPC显示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerVpcName?: string
}

/**
 * CreateFileBackupSource请求参数结构体
 */
export interface CreateFileBackupSourceRequest {
  /**
   * <p>资源类型（值域=BrcProductType）：云上仅 CFS_AGENT；云下 LOCAL_CVM_AGENT / LOCAL_CFS_AGENT / LOCAL_COS_AGENT。本接口不支持 CVM_AGENT/COS_AGENT。</p><p>枚举值：</p><ul><li>CFS_AGENT： 文件系统备份</li><li>LOCAL_CVM_AGENT： 云下本地虚拟机/物理机备份</li><li>LOCAL_CFS_AGENT： 云下本地NAS备份</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储备份</li></ul>
   */
  ResourceType: string
  /**
   * <p>云上资源 ID：ResourceType=CFS_AGENT 时必填，为 CFS 文件系统 ID（cfs-xxx）；云下资源（LOCAL_*_AGENT）无需传入</p>
   */
  ResourceId?: string
  /**
   * <p>备份源名称，最长128个字符</p>
   */
  BackupSourceName?: string
  /**
   * <p>备份代理与资源网络打通所用 VPC ID：云上 CFS_AGENT 作为网络锚点（可选，缺省经挂载点解析）；云下为代理部署 VPC</p>
   */
  VpcId?: string
  /**
   * <p>备份代理与资源网络打通所用子网 ID：云上 CFS_AGENT 作为网络锚点（可选，缺省经挂载点解析）；云下为代理部署子网</p>
   */
  SubnetId?: string
  /**
   * <p>云下 NAS 连接配置，ResourceType=LOCAL_CFS_AGENT 时必填；云上 CFS_AGENT 可选，不传则后端自动解析挂载，传入则以自定义挂载命令覆盖挂载段</p>
   */
  FileStorageConfig?: FileStorageConfig
}

/**
 * CreateDisasterRecoveryVpcMapping返回参数结构体
 */
export interface CreateDisasterRecoveryVpcMappingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 容灾演练组
 */
export interface DisasterRecoveryDrillGroup {
  /**
   * 资源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 用户ID
   */
  AppId?: number
  /**
   * 账户uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * 子账户uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 容灾站点对ID
   */
  SitePairId?: string
  /**
   * 保护组ID
   */
  ProtectGroupId?: string
  /**
   * 演练组ID
   */
  DrillGroupId?: string
  /**
   * 演练组名称
   */
  DrillGroupName?: string
  /**
   * 演练组类型。枚举值：DISK / INSTANCE / CFS。
   */
  DrillGroupType?: string
  /**
   * 恢复时间点
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecoveryTime?: string
  /**
   * 演练VPC
   */
  DrillVpc?: string
  /**
   * 演练安全组
注意：此字段可能返回 null，表示取不到有效值。
   */
  DrillSecurityGroup?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 生命周期状态。枚举值：NORMAL / DELETED。
   */
  LifeState?: string
  /**
   * 容灾类型。枚举值：CROSS_ZONE / CROSS_REGION 等。
   */
  DisasterRecoveryType?: string
  /**
   * 复制技术。枚举值：SYN（同步）/ ASYN（异步）。
   */
  CopyType?: string
  /**
   * 对端云名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerCloudName?: string
  /**
   * 本地云名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalCloudName?: string
  /**
   * 生产地域
   */
  SourceRegion?: string
  /**
   * 生产可用区
   */
  SourceZone?: string
  /**
   * 生产端VPC
   */
  SourceVpc?: string
  /**
   * 演练地域
   */
  DrillRegion?: string
  /**
   * 演练可用区
   */
  DrillZone?: string
  /**
   * 数据方向。枚举值：POSITIVE（正向）/ REVERSE（反向）。
   */
  DataDirection?: string
  /**
   * 绑定的演练资源数量。
   */
  BindDrilledResourceCount?: number
  /**
   * 演练资源状态分布（key 为状态名如 FAILED / SUCCESS，value 为该状态数量）。
   */
  DrilledResourceStatusSet?: Array<DrilledResourceStatus>
}

/**
 * 备份库操作掩码
 */
export interface VaultDeniedAction {
  /**
   * 备份库实例ID
   */
  VaultId?: string
  /**
   * 被禁止的操作列表
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * ModifySitePairAttribute返回参数结构体
 */
export interface ModifySitePairAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReportJobProgress请求参数结构体
 */
export type ReportJobProgressRequest = null

/**
 * 单个备份的操作掩码。
 */
export interface BackupDeniedAction {
  /**
   * 备份ID。
   */
  BackupId?: string
  /**
   * 具体的备份操作掩码列表。
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * ModifyDrillGroupAttribute请求参数结构体
 */
export interface ModifyDrillGroupAttributeRequest {
  /**
   * 要修改属性的容灾演练组id。
   */
  DrillGroupId: string
  /**
   * 修改容灾演练组名称（长度最大支持 64 个字符）
   */
  DrillGroupName?: string
}

/**
 * ModifyFileBackupAttribute请求参数结构体
 */
export interface ModifyFileBackupAttributeRequest {
  /**
   * 备份ID
   */
  BackupId: string
  /**
   * <p>备份的名称，最长128个字符</p>
   */
  BackupName?: string
  /**
   * 是否为永久保留的备份。
   */
  IsPermanent?: boolean
  /**
   * 备份到期时间，ISO 8601 格式字符串，如 2026-01-01T00:00:00+08:00。
   */
  Deadline?: string
}

/**
 * DeleteDisasterRecoverySitePairs返回参数结构体
 */
export interface DeleteDisasterRecoverySitePairsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDisasterRecoverySitePairsDeniedActions返回参数结构体
 */
export interface DescribeDisasterRecoverySitePairsDeniedActionsResponse {
  /**
   * 每个容灾策略对应的禁止操作集合，返回顺序与入参 SitePairIds 一致
   */
  SitePairDeniedActionSet?: Array<SitePairDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 受保护实例信息
 */
export interface ProtectInstance {
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>客户端ID</p>
   */
  AgentId?: string
  /**
   * <p>客户端版本</p>
   */
  AgentVersion?: string
  /**
   * <p>客户端状态</p>
   */
  AgentStatus?: string
  /**
   * <p>最后心跳时间</p>
   */
  LastHeartbeatTime?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>最新备份点中记录的 CVM 基础信息</p>
   */
  ExtraInfo?: string
  /**
   * <p>该实例可用备份点数量</p>
   */
  BackupCount?: number
  /**
   * <p>实例名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceName?: string
  /**
   * <p>最近一次备份时间</p>
   */
  LatestBackupTime?: string
  /**
   * <p>离线原因</p>
   */
  OfflineReason?: string
  /**
   * <p>备份数据量，单位为字节</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupSize?: number
  /**
   * <p>产品存储类型。CFS 资源返回文件系统存储类型；非 CFS 资源无存储类型，返回资源类型标识。</p><p>枚举值：</p><ul><li>SD： 文件系统通用标准型存储</li><li>HP： 文件系统通用性能性存储</li><li>TB： 文件系统Turbo标准型存储</li><li>TP： 文件系统Turbo性能型存储</li><li>THP： 文件系统Turbo吞吐型存储</li><li>CVM_AGENT： CVM 资源（非 CFS 资源时返回）</li><li>COS_AGENT： COS 资源（非 CFS 资源时返回）</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductType?: string
}

/**
 * DeleteDrillPairs请求参数结构体
 */
export interface DeleteDrillPairsRequest {
  /**
   * 要删除演练对的类型，其类型枚举跟复制对保持一致。枚举值：DISK / INSTANCE / CFS。
   */
  DrillPairType: string
  /**
   * 要删除的演练对列表。长度范围 [1, 10]。
   */
  DrillPairIds?: Array<string>
  /**
   * 要删除的演练组id列表。
   */
  DrillGroupIds?: Array<string>
  /**
   * 是否一并删除演练CFS/CVM/DISK演练资源。
   */
  DeleteDrillResource?: boolean
}

/**
 * DescribeFileRestoreTasks请求参数结构体
 */
export interface DescribeFileRestoreTasksRequest {
  /**
   * <p>过滤条件。</p><ul><li>task-id - Array of String - 是否必填：否 - 按恢复任务ID过滤。</li><li>backup-id - Array of String - 是否必填：否 - 按恢复所用的备份点ID过滤。</li><li>instance-id - Array of String - 是否必填：否 - 按恢复任务的备份源所属数据源过滤。支持两类取值：① 数据源ID（如 bs-xxx），按恢复任务创建时记录的数据源快照精确匹配，数据源移除后重新添加会生成新的数据源ID，新ID不会匹配到此前已创建的恢复任务；② 云资源ID，支持 CVM 实例ID（如 ins-xxx）、CFS 文件系统ID（如 cfs-xxx）、COS 存储桶名称，按资源匹配，同一资源多次添加为数据源所产生的恢复任务均会命中。多个取值之间为“或”关系。未直接记录来源的存量恢复任务，通过其所使用的备份点反查命中。</li><li>target-instance-id - Array of String - 是否必填：否 - 按恢复目标所属数据源过滤。支持两类取值：① 数据源ID（如 bs-xxx），按恢复任务创建时记录的目标数据源快照精确匹配，数据源移除后重新添加会生成新的数据源ID，新ID不会匹配到此前已创建的恢复任务；② 云资源ID，支持 CVM 实例ID（如 ins-xxx）、CFS 文件系统ID（如 cfs-xxx）、COS 存储桶名称，按资源匹配，同一资源多次作为恢复目标所产生的恢复任务均会命中。多个取值之间为“或”关系。</li><li>status - Array of String - 是否必填：否 - 按恢复任务状态过滤，取值：creating（创建中）、running（恢复中）、success（成功）、failed（失败）、cancelled（已取消）、create_failed（创建失败）。</li><li>resource-type - Array of String - 是否必填：否 - 按资源类型过滤，取值：CVM_AGENT（CVM 文件备份）、CFS_AGENT（文件系统备份）、COS_AGENT（COS 备份）。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li><li>CreatedTime： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM文件备份</li><li>CFS_AGENT： 文件系统备份</li><li>COS_AGENT： COS备份</li><li>LOCAL_CVM_AGENT： 云下本地虚拟机/物理机备份</li><li>LOCAL_CFS_AGENT： 云下本地NAS备份</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储备份</li></ul><p>默认值：CVM_AGENT</p>
   */
  ResourceType?: string
}

/**
 * DescribeBackupPlans请求参数结构体
 */
export interface DescribeBackupPlansRequest {
  /**
   * 过滤条件，支持instance-id和auto-backup-policy-id
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认0
   */
  Offset?: number
  /**
   * 返回数量，默认20，最大100
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * 删除演练对结果
 */
export interface DeleteDrillPairResult {
  /**
   * 演练对ID。
   */
  DrillPairId?: string
  /**
   * 删除结果码。成功为 Success，失败为对应错误码（如 InternalError.ComponentError）。
   */
  Code?: string
  /**
   * 删除结果描述信息，成功时为空串。
   */
  Message?: string
}

/**
 * DescribeBackupGroups请求参数结构体
 */
export interface DescribeBackupGroupsRequest {
  /**
   * <p>过滤条件。</p><ul><li>backup-group-id - Array of String - 是否必填：否 - 按备份组ID过滤。</li><li>backup-group-name - Array of String - 是否必填：否 - 按备份组名称过滤，支持模糊匹配，多个取值之间为“或”关系。</li><li>backup-group-state - Array of String - 是否必填：否 - 按备份组状态过滤，取值：NORMAL（正常）、CREATING（创建中）、ROLLBACKING（回滚中）、TORECYCLE（待回收）。</li><li>backup-id - Array of String - 是否必填：否 - 按备份组内的备份ID过滤。</li><li>instance-id - Array of String - 是否必填：否 - 按备份组所属实例ID过滤，如 ins-xxx。</li><li>auto-backup-policy-id - Array of String - 是否必填：否 - 按创建备份组的定期备份策略ID过滤。</li><li>create-time-range - Array of String - 是否必填：否 - 按创建时间范围过滤，需传入 2 个取值（起始时间、结束时间），格式为 YYYY-MM-DD HH:MM:SS。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded；其中 create-time-range 另有特定的取值数量要求，以该过滤条件的说明为准。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认0
   */
  Offset?: number
  /**
   * 返回数量，默认20，最大500
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * DescribeBackupGroupRollbackTasks请求参数结构体
 */
export interface DescribeBackupGroupRollbackTasksRequest {
  /**
   * <p>过滤条件。</p><ul><li>task-id - Array of String - 是否必填：否 - 按恢复任务ID过滤。</li><li>backup-group-id - Array of String - 是否必填：否 - 按备份组ID过滤。</li><li>source-instance-id - Array of String - 是否必填：否 - 按源实例ID过滤，如 ins-xxx。</li><li>target-instance-id - Array of String - 是否必填：否 - 按目标实例ID过滤，如 ins-xxx。</li><li>instance-id - Array of String - 是否必填：否 - 按实例ID过滤，同时匹配源实例和目标实例。</li><li>status - Array of String - 是否必填：否 - 按恢复任务状态过滤，取值：init（初始化）、migrating（恢复中）、done（已完成）、failed（失败）、partialSuccess（部分成功）。</li><li>rollback-type - Array of String - 是否必填：否 - 按恢复类型过滤，取值：ORIGINAL（原实例恢复）、NEW（新建实例恢复）。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * ModifyAutoBackupPolicyAttribute返回参数结构体
 */
export interface ModifyAutoBackupPolicyAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeFileBackupsDeniedActions请求参数结构体
 */
export interface DescribeFileBackupsDeniedActionsRequest {
  /**
   * 要查询的文件备份ID列表
   */
  BackupIds: Array<string>
}

/**
 * ModifyFileBackupPlan请求参数结构体
 */
export interface ModifyFileBackupPlanRequest {
  /**
   * <p>备份计划ID，此参数必填。</p>
   */
  PlanId?: string
  /**
   * <p>备份策略ID</p>
   * @deprecated
   */
  PolicyId?: string
  /**
   * <p>计划名称，最长128个字符</p>
   */
  PlanName?: string
  /**
   * <p>备份路径列表，0~20 个。不传表示不修改；传空数组时 CVM/CFS 计划按 ["/"]（根目录）处理，COS 计划按整桶处理；COS 计划最多 1 个对象前缀。</p>
   */
  BackupPaths?: Array<string>
  /**
   * <p>包含文件类型，0~20 个。每项为点开头的扩展名（如 .log、.tar.gz），最长 64 字符，仅允许字母、数字与点，不支持通配符（如 *.log 非法）。</p><p>示例值：[&quot;.log&quot;]</p>
   */
  IncludeFileTypes?: Array<string>
  /**
   * <p>排除文件路径列表，0~20 个</p>
   */
  ExcludePatterns?: Array<string>
  /**
   * <p>是否排除系统目录</p>
   */
  ExcludeSystemDirectories?: boolean
  /**
   * <p>备份库ID</p>
   * @deprecated
   */
  BackupStorageId?: string
  /**
   * <p>计划状态，可选值：normal（正常）、paused（暂停）</p>
   */
  Status?: string
  /**
   * <p>是否备份对象ACL（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
   */
  EnableObjectAcl?: boolean
  /**
   * <p>是否备份对象标签（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
   */
  EnableObjectTags?: boolean
}

/**
 * 数据源操作掩码
 */
export interface BackupSourceDeniedAction {
  /**
   * <p>数据源ID</p>
   */
  BackupSourceId?: string
  /**
   * <p>操作掩码列表</p>
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * RunInstancesWithBackupGroup请求参数结构体
 */
export interface RunInstancesWithBackupGroupRequest {
  /**
   * <p>备份组ID</p>
   */
  BackupGroupId: string
  /**
   * <p>公网带宽相关信息设置</p>
   */
  InternetAccessible?: InternetAccessible
}

/**
 * DeleteDisasterRecoveryProtectGroups请求参数结构体
 */
export interface DeleteDisasterRecoveryProtectGroupsRequest {
  /**
   * 删除容灾保护组ID列表，最多10个
   */
  ProtectGroups: Array<string>
}

/**
 * 演练对操作掩码
 */
export interface DrillPairDeniedAction {
  /**
   * 演练对ID
   */
  DrillPairId?: string
  /**
   * 被禁止的操作列表（Action名称数组）
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * 保护资源类型个数统计
 */
export interface ProtectedResourceStatus {
  /**
   * 状态
   */
  Status?: string
  /**
   * 数量
   */
  Count?: number
}

/**
 * CreateBackupGroup请求参数结构体
 */
export interface CreateBackupGroupRequest {
  /**
   * 需要创建备份组的云硬盘ID列表。
   */
  DiskIds: Array<string>
  /**
   * 备份组的名称
   */
  BackupGroupName?: string
  /**
   * 指定备份组到期时间，ISO 8601 格式字符串，如 2026-01-01T00:00:00+08:00。如果未传入该参数，默认为永久保留。
   */
  Deadline?: string
}

/**
 * CreateSecurityGroupMapping请求参数结构体
 */
export interface CreateSecurityGroupMappingRequest {
  /**
   * 生产端实例绑定的安全组ID
   */
  SrcSecurityGroupId: string
  /**
   * 容灾端实例绑定的安全组ID
   */
  TargetSecurityGroupId: string
  /**
   * 安全组映射所属的站点对ID。
   */
  SitePairId: string
}

/**
 * 产品受保护统计信息
 */
export interface ResourceProtectStat {
  /**
   * 受保护资源数
   */
  ProtectedCount?: number
  /**
   * 资源总数
   */
  TotalCount?: number
}

/**
 * ModifyCopyPairAttribute返回参数结构体
 */
export interface ModifyCopyPairAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云盘 KMS 相关信息
 */
export interface DiskKmsInfo {
  /**
   * <p>生产端云盘ID</p>
   */
  SourceDiskId?: string
  /**
   * <p>目标端云盘使用的 KMS ID，只有生产端为加密盘时需要传，不传使用默认 KMS。</p>
   */
  TargetKmsKeyId?: string
}

/**
 * DescribeFileBackupSourcesDeniedActions请求参数结构体
 */
export interface DescribeFileBackupSourcesDeniedActionsRequest {
  /**
   * <p>数据源ID</p>
   */
  BackupSourceIds?: Array<string>
}

/**
 * DescribeBackupGroupsDeniedActions返回参数结构体
 */
export interface DescribeBackupGroupsDeniedActionsResponse {
  /**
   * 备份组不允许操作信息
   */
  BackupGroupDeniedActionSet?: Array<BackupGroupDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVpcMappings返回参数结构体
 */
export interface DescribeVpcMappingsResponse {
  /**
   * 符合条件的VPC映射规则总数
   */
  TotalCount?: number
  /**
   * VPC映射规则列表
   */
  VpcMappingSet?: Array<VpcMapping>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 容灾保护组信息
 */
export interface ProtectGroup {
  /**
   * 用户AppId
   */
  AppId?: number
  /**
   * 保护组ID
   */
  ProtectGroupId?: string
  /**
   * 保护组名称
   */
  ProtectGroupName?: string
  /**
   * 保护组类型（产品类型，如 DISK/CFS/INSTANCE）
   */
  ProtectGroupType?: string
  /**
   * 所属容灾策略ID
   */
  SitePairId?: string
  /**
   * 所属容灾策略名称
   */
  SitePairName?: string
  /**
   * RPO时间（单位秒）
   */
  RecoveryPointObjective?: number
  /**
   * 生产地域（当 DataDirection=REVERSE 时会与 TargetRegion 自动轮转，保持用户视角一致）
   */
  SourceRegion?: string
  /**
   * 生产可用区（REVERSE 时与 TargetZone 自动轮转）
   */
  SourceZone?: string
  /**
   * 生产端VPC（REVERSE 时与 TargetVpc 自动轮转）
   */
  SourceVpc?: string
  /**
   * 容灾地域（REVERSE 时与 SourceRegion 自动轮转）
   */
  TargetRegion?: string
  /**
   * 容灾可用区
   */
  TargetZone?: string
  /**
   * 容灾端VPC
   */
  TargetVpc?: string
  /**
   * 复制技术（SYN 同步 / ASY 异步）
   */
  CopyType?: string
  /**
   * 容灾类型（CROSS_ZONE 跨可用区 / CROSS_REGION 跨地域 / CROSS_CLOUD 跨云）
   */
  DisasterRecoveryType?: string
  /**
   * 数据复制方向（POSITIVE 正向 / REVERSE 反向）
   */
  DataDirection?: string
  /**
   * 跨云场景对端云名称（仅 DisasterRecoveryType=CROSS_CLOUD 时返回）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerCloudName?: string
  /**
   * 创建来源（LOCAL 本端创建 / PEER 对端创建）
   */
  CreateFrom?: string
  /**
   * 生命周期状态
   */
  LifeState?: string
  /**
   * 创建保护组的账户主账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * 创建保护组的子账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
  /**
   * 绑定的已保护资源数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindProtectedResourceCount?: number
  /**
   * RPO 异常（超过 15 分钟未同步）的复制对数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorRecoveryPointObjectiveCount?: number
  /**
   * 已保护资源状态统计，key 为复制对状态，value 为该状态下的资源数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtectedResourceStatusSet?: Array<ProtectedResourceStatus>
}

/**
 * RunInstancesWithBackupGroup返回参数结构体
 */
export interface RunInstancesWithBackupGroupResponse {
  /**
   * <p>创建的实例ID</p>
   */
  InstanceIdSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAutoBackupPolicies请求参数结构体
 */
export interface DescribeAutoBackupPoliciesRequest {
  /**
   * <p>过滤条件，支持以下Name：</p><ul><li>auto-backup-policy-id - 按定期备份策略ID过滤，如abp-xxx。</li><li>auto-backup-policy-state - 按定期备份策略状态过滤，如NORMAL。</li><li>auto-backup-policy-name - 按定期备份策略名称过滤，支持模糊匹配。</li><li>tag - 按标签键值对过滤，需包含Key和/或Value。</li><li>tag-key - 按标签键过滤。</li><li>tag-value - 按标签值过滤。</li><li>tag:tag-key - 按指定标签键的标签值过滤。</li><li>vault-id - 按备份库ID过滤。</li><li>storage-type - 按存储类型过滤：COMMON（普通模式）、VAULT（备份库模式）。</li></ul>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大1000</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * 描述了实例的抽象位置，包括其所在的可用区，所属的项目，宿主机等（仅CDH产品可用）
 */
export interface Placement {
  /**
   * 实例所属的可用区 ID。该参数也可以通过调用 [DescribeZones]的返回值中的Zone字段来获取。
   */
  Zone: string
  /**
   * 实例所属项目ID。
   */
  ProjectId?: number
  /**
   * 实例所属的专用宿主机ID列表。如果您有购买专用宿主机并且指定了该参数，则您购买的实例就会随机的部署在这些专用宿主机上。仅用于出参，当前暂不支持。
   */
  HostId?: string
  /**
   * 实例所属的专用宿主机ID列表，仅用于入参。如果您有购买专用宿主机并且指定了该参数，则您购买的实例就会随机的部署在这些专用宿主机上。
   */
  HostIds?: Array<string>
  /**
   * 实例所属项目名。
   */
  ProjectName?: string
}

/**
 * DeleteBackupGroups返回参数结构体
 */
export interface DeleteBackupGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份点信息
 */
export interface BackupInfo {
  /**
   * <p>备份点ID</p>
   */
  BackupId?: string
  /**
   * <p>备份名称</p>
   */
  BackupName?: string
  /**
   * <p>所属计划ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PlanId?: string
  /**
   * <p>策略ID</p>
   */
  AspInstanceId?: string
  /**
   * <p>资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>备份状态，取值如下：<br>0 备份完成<br>1 创建中（备份进行中）<br>2 部分成功（指定的备份路径中部分目录不存在）<br>3 恢复中（该备份点正在被恢复任务使用）<br>92  已取消<br>98 创建失败<br>99 已删除<br>100 删除中<br>101 待回收（欠费隔离，由 life_state=isolated 派生，仅对外展示不落库）</p>
   */
  Status?: number
  /**
   * <p>备份路径</p>
   */
  BackupPaths?: Array<string>
  /**
   * <p>包含文件类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncludeFileTypes?: Array<string>
  /**
   * <p>排除路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExcludePatterns?: Array<string>
  /**
   * <p>是否排除系统目录</p>
   */
  ExcludeSystemDirectories?: boolean
  /**
   * <p>备份库ID</p>
   */
  VaultId?: string
  /**
   * <p>扫描文件数</p>
   */
  ScannedFileCount?: number
  /**
   * <p>扫描大小(字节)</p>
   */
  ScannedSize?: number
  /**
   * <p>扫描大小(格式化)</p>
   */
  ScannedSizeFormatted?: string
  /**
   * <p>已备份文件数量</p>
   */
  BackupFileCount?: number
  /**
   * <p>已备份大小(字节)</p>
   */
  BackupSize?: number
  /**
   * <p>已备份大小(格式化)</p>
   */
  BackupSizeFormatted?: string
  /**
   * <p>备份进度(0-100)</p>
   */
  Progress?: number
  /**
   * <p>任务ID</p>
   */
  JobId?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>是否为永久保留</p>
   */
  IsPermanent?: boolean
  /**
   * <p>到期时间</p>
   */
  Deadline?: string
  /**
   * <p>不存在的路径信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NonExistSourcePaths?: Array<string>
  /**
   * <p>备份失败原因</p>
   */
  FailReason?: string
  /**
   * <p>备份所属AppId</p>
   */
  AppId?: number
  /**
   * <p>备份类型</p>
   */
  ResourceType?: string
  /**
   * <p>cos备份场景使用，标识是否清单生成中</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInventoryPending?: boolean
  /**
   * <p>是否备份对象ACL（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableObjectAcl?: boolean
  /**
   * <p>是否备份对象标签（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableObjectTags?: boolean
  /**
   * <p>云上资源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CloudResourceId?: string
  /**
   * <p>产品存储类型。CFS 资源返回文件系统存储类型；非 CFS 资源无存储类型，返回资源类型标识。</p><p>枚举值：</p><ul><li>SD： 文件系统通用标准型存储</li><li>HP： 文件系统通用性能性存储</li><li>TB： 文件系统Turbo标准型存储</li><li>TP： 文件系统Turbo性能型存储</li><li>THP： 文件系统Turbo吞吐型存储</li><li>CVM_AGENT： CVM 资源（非 CFS 资源时返回）</li><li>COS_AGENT： COS 资源（非 CFS 资源时返回）</li><li>LOCAL_CVM_AGENT： 云下本地虚拟机/物理机备份（非 CFS 资源时返回）</li><li>LOCAL_CFS_AGENT： 云下本地NAS备份（非 CFS 资源时返回）</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储备份（非 CFS 资源时返回）</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductType?: string
  /**
   * <p>备份完成量（归档阶段实际完成的数据量 archive.bytes_done），与 ScannedSize 同量纲。旧备份点（上线前）该值为 0。</p><p>单位：字节（B），未做 MB 换算</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupCompletedSize?: number
  /**
   * <p>备份完成量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupCompletedSizeFormatted?: string
}

/**
 * DescribeBackupPlans返回参数结构体
 */
export interface DescribeBackupPlansResponse {
  /**
   * 符合条件的总数量。
   */
  TotalCount?: number
  /**
   * 备份列表详情。
   */
  BackupPlanSet?: Array<BackupPlan>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份的执行策略详情
 */
export interface Policy {
  /**
   * 选定周一到周日中需要创建备份的日期，取值范围：[0, 6]。0表示周日触发，1表示周一触发，依次类推。
   */
  DayOfWeek?: Array<number | bigint>
  /**
   * 指定定期备份策略的触发时间。单位为小时，取值范围：[0, 23]。00:00 ~ 23:00 共 24 个时间点可选，1表示 01:00，依此类推。
   */
  Hour?: Array<number | bigint>
  /**
   * 指定每月从月初到月底需要触发定期备份的日期,取值范围：[1, 31]，1-31分别表示每月的具体日期，比如5表示每月的5号。注：若设置29、30、31等部分月份不存在的日期，则对应不存在日期的月份会跳过不打定期备份。
   */
  DayOfMonth?: Array<number | bigint>
  /**
   * 指定创建定期备份的间隔天数，取值范围：[1, 365]，例如设置为5，则间隔5天即触发定期备份创建。注：当选择按天备份时，理论上第一次备份的时间为备份策略创建当天。如果当天备份策略创建的时间已经晚于设置的备份时间，那么将会等到第二个备份周期再进行第一次备份。
   */
  IntervalDays?: number
}

/**
 * ModifyBackupVaultAttribute返回参数结构体
 */
export interface ModifyBackupVaultAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyFileBackupSource返回参数结构体
 */
export interface ModifyFileBackupSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteFileBackupSources返回参数结构体
 */
export interface DeleteFileBackupSourcesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFileBackup返回参数结构体
 */
export interface CreateFileBackupResponse {
  /**
   * <p>备份Id</p>
   */
  BackupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApplyBackupGroup返回参数结构体
 */
export interface ApplyBackupGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述实例的备份信息
 */
export interface BackupInstance {
  /**
   * <p>实例绑定的定期备份策略列表。</p>
   */
  AutoBackupPolicyIdSet?: Array<string>
  /**
   * <p>实例ID。</p>
   */
  InstanceId?: string
  /**
   * <p>用户AppId。</p>
   */
  AppId?: number
  /**
   * <p>实例最新备份时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestBackupTime?: string
  /**
   * <p>实例的备份组ID列表。</p>
   */
  BackupGroupIdSet?: Array<string>
  /**
   * <p>修改时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>实例名称</p>
   */
  InstanceName?: string
  /**
   * <p>备份数据量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupSizeMb?: number
}

/**
 * DescribeFileBackups请求参数结构体
 */
export interface DescribeFileBackupsRequest {
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CreatedTime： 创建时间</li><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>DESC： 降序排序</li><li>ASC： 升序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>过滤条件。</p><ul><li>backup-id - Array of String - 是否必填：否 - 按备份点ID过滤。</li><li>plan-id - Array of String - 是否必填：否 - 按备份计划ID过滤。</li><li>instance-id - Array of String - 是否必填：否 - 按备份点所属数据源过滤。支持两类取值：① 数据源ID（如 bs-xxx），按备份点创建时记录的数据源快照精确匹配，数据源移除后重新添加会生成新的数据源ID，新ID不会匹配到此前已创建的备份点；② 云资源ID，支持 CVM 实例ID（如 ins-xxx）、CFS 文件系统ID（如 cfs-xxx）、COS 存储桶名称，按资源匹配，同一资源多次添加为数据源所产生的备份点均会命中。多个取值之间为“或”关系。</li><li>resource-id - Array of String - 是否必填：否 - 按备份点所属数据源过滤。支持两类取值：① 数据源ID（如 bs-xxx），按备份点创建时记录的数据源快照精确匹配，数据源移除后重新添加会生成新的数据源ID，新ID不会匹配到此前已创建的备份点；② 云资源ID，支持 CVM 实例ID（如 ins-xxx）、CFS 文件系统ID（如 cfs-xxx）、COS 存储桶名称，按资源匹配，同一资源多次添加为数据源所产生的备份点均会命中。多个取值之间为“或”关系。</li><li>status - Array of String - 是否必填：否 - 按备份点状态过滤，支持状态码或状态名（不区分大小写），取值：0 或 NORMAL/SUCCESS（备份完成）、1 或 CREATING/RUNNING（备份中）、2 或 PARTIAL_SUCCESS（部分成功）、3 或 RESTORING（恢复中）、92 或 CANCELED/CANCELLED（已取消）、98 或 CREATE_FAILED/FAILED（创建失败）、101 或 TORECYCLE（待回收）。</li><li>backup-type - Array of String - 是否必填：否 - 按备份类型过滤，取值：full（全量备份）、inc（增量备份）。</li><li>resource-type - Array of String - 是否必填：否 - 按资源类型过滤，取值：CVM_AGENT（CVM 文件备份）、CFS_AGENT（文件系统备份）、COS_AGENT（COS 备份）。</li><li>backup-storage-id - Array of String - 是否必填：否 - 按备份库ID过滤。</li><li>auto-backup-policy-id - Array of String - 是否必填：否 - 按创建备份点的定期备份策略ID过滤。</li><li>product-type - Array of String - 是否必填：否 - 按产品存储类型过滤，取值：SD、HP、TB、TP、THP（文件系统存储类型），CVM_AGENT、COS_AGENT（非文件系统资源）。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM文件备份</li><li>CFS_AGENT： 文件系统备份</li><li>COS_AGENT： COS备份</li><li>LOCAL_CVM_AGENT： 云下本地虚拟机/物理机备份</li><li>LOCAL_CFS_AGENT： 云下本地NAS备份</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储备份</li></ul><p>默认值：CVM_AGENT</p>
   */
  ResourceType?: string
}

/**
 * DescribeBackupInstances返回参数结构体
 */
export interface DescribeBackupInstancesResponse {
  /**
   * <p>符合条件的受保护实例总数量</p>
   */
  TotalCount?: number
  /**
   * <p>符合条件的受保护实例详情</p>
   */
  BackupInstanceSet?: Array<BackupInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCopyPairs返回参数结构体
 */
export interface DescribeCopyPairsResponse {
  /**
   * <p>符合条件的复制对总数</p>
   */
  TotalCount?: number
  /**
   * <p>复制对列表。</p>
   */
  CopyPairSet?: Array<CopyPair>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSecurityGroupMapping返回参数结构体
 */
export interface DeleteSecurityGroupMappingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDisasterRecoverySitePair返回参数结构体
 */
export interface CreateDisasterRecoverySitePairResponse {
  /**
   * 容灾站点对ID
   */
  SitePairId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteBackupVaults返回参数结构体
 */
export interface DeleteBackupVaultsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCommonBackupPoints请求参数结构体
 */
export interface DescribeCommonBackupPointsRequest {
  /**
   * 实例列表
   */
  InstanceIds: Array<string>
}

/**
 * DescribeFileBackupObjects请求参数结构体
 */
export interface DescribeFileBackupObjectsRequest {
  /**
   * <p>备份实例ID</p>
   */
  BackupId: string
  /**
   * <p>浏览路径</p>
   */
  Path?: string
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认50，最大1000</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>name： 文件名称</li></ul><p>默认值：name</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>asc： 升序排序</li><li>desc： 降序排序</li></ul><p>默认值：asc</p>
   */
  Order?: string
  /**
   * <p>返回模式</p><p>枚举值：</p><ul><li>all： 返回目录和文件</li><li>dir： 仅返回目录</li><li>file： 仅返回文件（含符号连接）</li></ul>
   */
  ObjectType?: string
}

/**
 * DescribeFileBackupSourcesDeniedActions返回参数结构体
 */
export interface DescribeFileBackupSourcesDeniedActionsResponse {
  /**
   * <p>数据源操作掩码</p>
   */
  BackupSourceDeniedActionSet?: Array<BackupSourceDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDisasterRecoverySitePair请求参数结构体
 */
export interface CreateDisasterRecoverySitePairRequest {
  /**
   * 容灾策略的容灾类型，跨地域：CROSS_REGION，或跨可用区：CROSS_ZONE
   */
  DisasterRecoveryType: string
  /**
   * 生产站点地域
   */
  SourceRegion: string
  /**
   * 容灾策略生产站点可用区
   */
  SourceZone: string
  /**
   * 容灾站点地域
   */
  TargetRegion: string
  /**
   * 容灾策略容灾站点可用区
   */
  TargetZone: string
  /**
   * 容灾策略生产vpc
   */
  SourceVpc: string
  /**
   * 容灾策略容灾vpc
   */
  TargetVpc: string
  /**
   * 容灾策略所属产品类型，包括DISK、CFS、INSTANCE
   */
  SitePairProductType: string
  /**
   * 容灾策略的名称，最大长度为60个字符。
   */
  SitePairName?: string
  /**
   * 容灾策略复制技术SYN/ASY
   */
  CopyType?: string
}

/**
 * DescribeDisks返回参数结构体
 */
export interface DescribeDisksResponse {
  /**
   * 符合条件的云盘总数
   */
  TotalCount?: number
  /**
   * 云盘详情列表
   */
  DiskInfoSet?: Array<DiskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePriceCreateCopyPairs请求参数结构体
 */
export interface DescribePriceCreateCopyPairsRequest {
  /**
   * 每个复制对的容量列表，长度 1~10。数组长度即为询价的复制对个数，每个元素对应一个复制对的容量
   */
  DataCapacities: Array<number | bigint>
}

/**
 * CreateDisasterRecoveryProtectGroup请求参数结构体
 */
export interface CreateDisasterRecoveryProtectGroupRequest {
  /**
   * 所属容灾站点对id
   */
  SitePairId: string
  /**
   * 容灾保护组的产品类型
   */
  ProtectGroupType: string
  /**
   * 容灾保护组预期rpo, 单位分钟（当前仅支持15分钟）
   */
  RecoveryPointObjective: number
  /**
   * 容灾保护组的名称，最大长度不能超60个字符。
   */
  ProtectGroupName?: string
  /**
   * 数据复制方向， ['POSITIVE', 'REVERSE']
   */
  DataDirection?: string
}

/**
 * CreateInstanceCopyPair请求参数结构体
 */
export interface CreateInstanceCopyPairRequest {
  /**
   * <p>所属保护组</p>
   */
  ProtectGroupId: string
  /**
   * <p>目标端CVM创建参数列表（1~10 个）</p>
   */
  CreateTargetInstanceParameters: Array<CreateInstanceModel>
  /**
   * <p>复制对名称，不传则新名称为&quot;未命名&quot;</p>
   */
  InstanceCopyPairName?: string
  /**
   * <p>用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性</p>
   */
  ClientToken?: string
  /**
   * <p>用户期望的RPO，单位分钟，目前仅支持15分钟</p>
   */
  RecoveryPointObjective?: number
}

/**
 * ReportGatewayHeartbeat请求参数结构体
 */
export type ReportGatewayHeartbeatRequest = null

/**
 * DeleteDisasterRecoverySitePairs请求参数结构体
 */
export interface DeleteDisasterRecoverySitePairsRequest {
  /**
   * 删除容灾策略ID列表
   */
  SitePairIds: Array<string>
}

/**
 * 受保护资源信息
 */
export interface ProtectedResource {
  /**
   * 资源类型（与请求 SitePairType 一致，如 DISK/CFS/INSTANCE）
   */
  ResourceType?: string
  /**
   * 该类型下被保护的源端资源ID列表（DISK:disk-xxx / CFS:cfs-xxx / INSTANCE:ins-xxx）
   */
  ResourceIdSet?: Array<string>
}

/**
 * 复制对操作掩码
 */
export interface CopyPairDeniedAction {
  /**
   * 复制对ID
   */
  CopyPairId?: string
  /**
   * 被禁止的操作列表（Action名称数组）
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * CreateFileBackup请求参数结构体
 */
export interface CreateFileBackupRequest {
  /**
   * <p>资源ID（单个）：CVM 场景传实例ID（ins-xxx），CFS 场景传文件系统ID（cfs-xxx），COS 场景传源桶名称。</p>
   */
  ResourceId: string
  /**
   * <p>计划ID</p>
   */
  PlanId?: string
  /**
   * <p>备份路径列表，0~20 个。不传或传空数组时，CVM/CFS 默认 ["/"]（根目录），COS 默认整桶；COS 最多 1 个对象前缀。</p>
   */
  BackupPaths?: Array<string>
  /**
   * <p>包含文件类型（CVM/CFS/COS 通用）。每项为点开头的扩展名（如 .log、.tar.gz），最长 64 字符，仅允许字母、数字与点，不支持通配符（如 *.log 非法）。传空列表表示不过滤文件类型。</p><p>示例值：[&quot;.log&quot;,&quot;.conf&quot;]</p>
   */
  IncludeFileTypes?: Array<string>
  /**
   * <p>排除文件路径列表，0~20 个</p>
   */
  ExcludePatterns?: Array<string>
  /**
   * <p>是否排除系统目录</p>
   */
  ExcludeSystemDirectories?: boolean
  /**
   * <p>备份库ID，此参数必填。</p>
   */
  BackupStorageId?: string
  /**
   * <p>备份到期时间</p>
   */
  Deadline?: string
  /**
   * <p>备份名称，最长128个字符；不传或为空时系统自动生成</p>
   */
  BackupName?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM文件备份</li><li>CFS_AGENT： 文件系统备份</li><li>COS_AGENT： COS备份</li></ul><p>默认值：CVM_AGENT</p>
   */
  ResourceType?: string
  /**
   * <p>是否备份对象ACL（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul><p>默认值：false</p>
   */
  EnableObjectAcl?: boolean
  /**
   * <p>是否备份对象标签（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul><p>默认值：false</p>
   */
  EnableObjectTags?: boolean
}

/**
 * DescribeFileBackupObjects返回参数结构体
 */
export interface DescribeFileBackupObjectsResponse {
  /**
   * <p>当前路径下包含的目录信息</p>
   */
  DirList?: Array<FileInfo>
  /**
   * <p>当前路径下包含的文件信息</p>
   */
  FileList?: Array<FileInfo>
  /**
   * <p>当前路径下包含的目录及文件总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云下NAS存储备份连接配置
 */
export interface FileStorageConfig {
  /**
   * <p>挂载云下 NAS 的自定义命令（敏感信息，加密存储；LOCAL_CFS_AGENT 的资源定位键）</p>
   */
  MountCommand: string
}

/**
 * DescribeFileRestoreTasks返回参数结构体
 */
export interface DescribeFileRestoreTasksResponse {
  /**
   * <p>符合条件的总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>恢复任务列表详情。</p>
   */
  RestoreTaskSet?: Array<RestoreTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeFileBackupPlans返回参数结构体
 */
export interface DescribeFileBackupPlansResponse {
  /**
   * <p>符合条件的计划总数量</p>
   */
  TotalCount?: number
  /**
   * <p>符合条件的计划详情</p>
   */
  PlanSet?: Array<PlanInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份组详情
 */
export interface BackupGroup {
  /**
   * <p>备份组ID。</p>
   */
  BackupGroupId?: string
  /**
   * <p>备份组创建进度。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Percent?: number
  /**
   * <p>备份和云盘绑定关系</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupBindDisk?: Array<ApplyDisk>
  /**
   * <p>备份组名称。</p>
   */
  BackupGroupName?: string
  /**
   * <p>备份组状态。NORMAL: 正常；CREATING: 创建中；ROLLBACKING: 回滚中</p>
   */
  BackupGroupState?: string
  /**
   * <p>修改时间</p>
   */
  ModifyTime?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>用户AppId。</p>
   */
  AppId?: number
  /**
   * <p>是否为永久备份组。</p>
   */
  IsPermanent?: boolean
  /**
   * <p>备份组的到期时间。如果为永久备份组，则取值为null。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeadlineTime?: string
  /**
   * <p>创建备份组的实例ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * <p>创建备份组时刻实例的详情，只包括创建备份成功的盘信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceDetails?: string
  /**
   * <p>创建人名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountName?: string
  /**
   * <p>主账号uin。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * <p>创建备份的子账号uin。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * <p>创建当前备份的定期备份策略ID，为null则为手动创建的备份。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoBackupPolicyId?: string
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
}

/**
 * ModifyDrillPairAttribute返回参数结构体
 */
export interface ModifyDrillPairAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackupVaults返回参数结构体
 */
export interface DescribeBackupVaultsResponse {
  /**
   * <p>符合条件的总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>备份库列表详情。</p>
   */
  BackupVaultSet?: Array<BackupVault>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBackupVaultAttribute请求参数结构体
 */
export interface ModifyBackupVaultAttributeRequest {
  /**
   * 备份库ID
   */
  VaultId: string
  /**
   * 备份库名称
   */
  VaultName?: string
  /**
   * 备份库描述
   */
  Description?: string
}

/**
 * DescribeDrillPairsDeniedActions请求参数结构体
 */
export interface DescribeDrillPairsDeniedActionsRequest {
  /**
   * 要查询演练对的类型，枚举值：DISK（云硬盘）、INSTANCE（云服务器）、CFS（文件存储）
   */
  DrillPairType: string
  /**
   * 演练对ID列表
   */
  DrillPairIds: Array<string>
}

/**
 * 复制对信息
 */
export interface CopyPair {
  /**
   * 用户ID
   */
  AppId?: number
  /**
   * 复制对ID（CVM 类型为 cvmcopypair-xxxxxxxx，DISK/CFS 类型为 copypair-xxxxxxxx）
   */
  CopyPairId?: string
  /**
   * 复制对名称
   */
  CopyPairName?: string
  /**
   * 所属容灾站点对ID
   */
  SitePairId?: string
  /**
   * 所属容灾站点对名称
   */
  SitePairName?: string
  /**
   * 保护组ID
   */
  ProtectGroupId?: string
  /**
   * 保护组名称
   */
  ProtectGroupName?: string
  /**
   * 复制对状态。可选值：INIT、RUNNING、FULL_COPYING、INC_COPYING、NORMAL、DOWN、DEGRADE 等
   */
  CopyPairState?: string
  /**
   * 复制对类型。可选值：DISK、INSTANCE、CFS
   */
  CopyPairType?: string
  /**
   * 生产地域
   */
  SourceRegion?: string
  /**
   * 生产可用区
   */
  SourceZone?: string
  /**
   * 生产端VPC
   */
  SourceVpc?: string
  /**
   * 容灾地域
   */
  TargetRegion?: string
  /**
   * 容灾可用区
   */
  TargetZone?: string
  /**
   * 容灾端VPC
   */
  TargetVpc?: string
  /**
   * 生产资源ID。CVM 类型为源 InstanceId（ins-xxx）；DISK 类型为源 DiskId（disk-xxx）；CFS 类型为源 FilesystemId（cfs-xxx）
   */
  SourceResourceId?: string
  /**
   * 容灾资源ID。语义同 SourceResourceId（CVM/DISK/CFS）。延迟创建模式且 CVM 未真实创建时为占位符 drp-xxx，CVM 创建后为真实 ins-xxx
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetResourceId?: string
  /**
   * 生产站点盘挂载的实例ID（DISK 类型时为挂载的 CVM ins-xxx；INSTANCE 类型时与 SourceResourceId 一致）
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 所属CVM复制对ID（仅 DISK 类型且其 CVM 复制对存在时返回）
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceCopyPairId?: string
  /**
   * 复制进度。CVM 类型为所有挂载磁盘进度的平均值；DISK/CFS 类型为本盘进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Percent?: number
  /**
   * 最新保护时间点。当 CopyPairState=FULL_COPYING 时为 null（首次全量未完成）
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestProtectionTime?: string
  /**
   * RPO（秒）
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecoveryPointObjective?: number
  /**
   * 数据方向。可选值：POSITIVE（正向）、REVERSE（反向，failover 后）。后端在 REVERSE 时已自动轮转 src/target 字段
   */
  DataDirection?: string
  /**
   * 创建来源。可选值：LOCAL（本地侧创建）、PEER（对端创建）
   */
  CreateFrom?: string
  /**
   * 容灾类型。可选值：CROSS_ZONE（跨可用区）、CROSS_REGION（跨地域）、CROSS_CLOUD（跨云）
   */
  DisasterRecoveryType?: string
  /**
   * 对端云名称（仅跨云场景）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerCloudName?: string
  /**
   * 是否在回滚中（0/1）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rollbacking?: number
  /**
   * 回滚进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  RollbackPercent?: number
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 创建账户 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * 创建协作者 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 演练组ID（用于演练组内过滤存量复制对，无演练时为 null）
注意：此字段可能返回 null，表示取不到有效值。
   */
  DrillGroupId?: string
  /**
   * 保护时间点列表（仅当 QueryProtectionTime=true 时返回）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtectionTimeSet?: Array<string>
  /**
   * CVM下挂载磁盘的复制对列表（仅 CopyPairType=INSTANCE 时返回）
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskCopyPairSet?: Array<DiskCopyPairForCvm>
  /**
   * 是否为延迟创建模式（创建后固定不变）。仅 CVM 复制对返回
   */
  DeferredCreate?: boolean
  /**
   * 目标 CVM 是否已真实创建（首次 failover 完成后置 true）。仅 CVM 复制对返回
   */
  TargetCvmCreated?: boolean
  /**
   * CVM 创建参数（JSON 字符串）。仅当请求传 QueryCvmCreateParams=true 且复制对处于 deferred_create=1 AND target_cvm_created=0 时返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  CvmCreateParams?: string
}

/**
 * DescribeDisasterRecoverySupportRegion返回参数结构体
 */
export interface DescribeDisasterRecoverySupportRegionResponse {
  /**
   * <p>符合条件的支持的生产地域配置总数。</p>
   */
  TotalCount?: number
  /**
   * <p>支持的生产地域配置详情列表。</p>
   */
  SupportRegionSet?: Array<SupportRegionInfo>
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
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 演练组关联的演练资源的状态数量统计
 */
export interface DrilledResourceStatus {
  /**
   * 演练组关联的演练资源的状态
   */
  ResourceStatus?: string
  /**
   * 演练组关联演练资源处于某个状态的数量
   */
  ResourceCount?: number
}

/**
 * 文件备份资源
 */
export interface BackupResourceInfo {
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM文件备份</li><li>COS_AGENT： COS备份</li><li>CFS_AGENT： CFS文件备份</li><li>INSTANCE： CVM整机备份</li><li>LOCAL_CVM_AGENT： 云下本地虚拟机/物理机文件备份</li><li>LOCAL_CFS_AGENT： 云下本地NAS备份</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储备份</li></ul><p>注：未登记的存量内部值可能原样返回。</p>
   */
  ResourceType?: string
  /**
   * <p>资源ID</p>
   */
  ResourceIds?: Array<string>
}

/**
 * ReportJobProgress返回参数结构体
 */
export interface ReportJobProgressResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件备份概览数据
 */
export interface FileBackupOverview {
  /**
   * <p>备份点总数</p>
   */
  BackupCount?: number
  /**
   * <p>创建中数量</p>
   */
  CreatingBackupCount?: number
  /**
   * <p>失败数量</p>
   */
  FailedBackupCount?: number
  /**
   * <p>已完成数量</p>
   */
  SuccessBackupCount?: number
  /**
   * <p>恢复中的总数量</p>
   */
  RestoringBackupCount?: number
  /**
   * <p>备份总容量</p>
   */
  BackupSizeMb?: number
  /**
   * <p>受保护资源数</p>
   */
  BackupResourceCount?: number
}

/**
 * 备份计划详情
 */
export interface PlanInfo {
  /**
   * <p>备份计划ID</p>
   */
  PlanId?: string
  /**
   * <p>计划关联的实例ID</p>
   */
  ResourceIds?: Array<string>
  /**
   * <p>计划名称</p>
   */
  PlanName?: string
  /**
   * <p>备份路径列表，1~20 个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupPaths?: Array<string>
  /**
   * <p>包含文件类型，0~20 个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IncludeFileTypes?: Array<string>
  /**
   * <p>排除文件路径列表，0~20 个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExcludePatterns?: Array<string>
  /**
   * <p>是否排除系统目录</p>
   */
  ExcludeSystemDirectories?: boolean
  /**
   * <p>备份库ID</p>
   */
  VaultId?: string
  /**
   * <p>备份计划状态</p>
   */
  Status?: string
  /**
   * <p>策略ID</p>
   */
  AspId?: string
  /**
   * <p>策略名称</p>
   */
  AspName?: string
  /**
   * <p>策略详情</p>
   */
  AspPolicy?: AspInfo
  /**
   * <p>最近一次执行时间</p>
   */
  LastExecuteTime?: string
  /**
   * <p>下次触发时间</p>
   */
  NextTriggerTime?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>最近一次执行错误信息</p>
   */
  LastTriggerError?: string
  /**
   * <p>备份数量</p>
   */
  BackupCount?: number
  /**
   * <p>流控信息</p>
   */
  FlowControlSettings?: Array<FlowControlRule>
  /**
   * <p>是否备份对象ACL（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableObjectAcl?: boolean
  /**
   * <p>是否备份对象标签（仅COS备份支持）</p><p>枚举值：</p><ul><li>true： 是</li><li>false： 否</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableObjectTags?: boolean
  /**
   * <p>产品存储类型</p><p>枚举值：</p><ul><li>SD： 文件系统通用标准型存储</li><li>HP： 文件系统通用性能性存储</li><li>TB： 文件系统Turbo标准型存储</li><li>TP： 文件系统Turbo性能型存储</li><li>THP： 文件系统Turbo吞吐型存储</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProductType?: string
  /**
   * <p>备份计划最近一次备份的执行状态。该字段反映最近一次备份动作的结果，而非当前备份组的状态；备份点被删除不会改变该结果。若该备份计划从未触发过备份，则返回 null。</p><p>枚举值：</p><ul><li>SUCCESS： 最近一次备份成功</li><li>CREATING： 最近一次备份进行中</li><li>FAILED： 最近一次备份失败</li></ul><p>默认值：null</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestBackupState?: string
}

/**
 * DeleteFileBackups返回参数结构体
 */
export interface DeleteFileBackupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindAutoBackupPolicy请求参数结构体
 */
export interface BindAutoBackupPolicyRequest {
  /**
   * <p>备份策略ID</p>
   */
  AutoBackupPolicyId: string
  /**
   * <p>实例ID列表</p>
   */
  InstanceIds?: Array<string>
}

/**
 * DescribeDisasterRecoverySitePairs返回参数结构体
 */
export interface DescribeDisasterRecoverySitePairsResponse {
  /**
   * <p>有效的容灾策略数量。</p>
   */
  TotalCount?: number
  /**
   * <p>容灾策略列表。</p>
   */
  SitePairSet?: Array<SitePair>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFileBackupPlan返回参数结构体
 */
export interface CreateFileBackupPlanResponse {
  /**
   * <p>备份计划 ID 列表</p>
   */
  PlanIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFileBackupPlan请求参数结构体
 */
export interface CreateFileBackupPlanRequest {
  /**
   * <p>备份策略ID</p>
   */
  PolicyId: string
  /**
   * <p>备份库ID</p>
   */
  BackupStorageId?: string
  /**
   * <p>计划名称，最长128个字符；不传时默认为 Untitled</p>
   */
  PlanName?: string
  /**
   * <p>实例配置列表，1~20 项，此参数必填。</p>
   */
  Resources?: Array<ResourcePlan>
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>CVM_AGENT： CVM文件备份</li><li>CFS_AGENT： 文件系统备份</li><li>COS_AGENT： COS备份</li></ul><p>默认值：CVM_AGENT</p>
   */
  ResourceType?: string
}

/**
 * ReportAgentMetrics返回参数结构体
 */
export interface ReportAgentMetricsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyFileBackupAttribute返回参数结构体
 */
export interface ModifyFileBackupAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份源/恢复目标详情
 */
export interface FileBackupSource {
  /**
   * <p>数据源ID</p>
   */
  BackupSourceId?: string
  /**
   * <p>数据源名称</p>
   */
  BackupSourceName?: string
  /**
   * <p>数据源类型</p><p>枚举值：</p><ul><li>CFS_AGENT： 腾讯云文件存储</li><li>LOCAL_CVM_AGENT： 本地服务器文件（云下虚拟机/物理机）</li><li>LOCAL_CFS_AGENT： 非腾讯云文件存储（云下本地 NAS）</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储</li></ul>
   */
  ResourceType?: string
  /**
   * <p>备份客户端状态。仅本地服务器文件（LOCAL_CVM_AGENT）场景有值，其余资源类型为空串。</p><p>枚举值：</p><ul><li>online： 已安装在线</li><li>offline： 已安装离线</li><li>uninstalled： 未安装</li><li>installing： 安装中</li><li>unknown： 未知（agent_status 缺失时兜底）</li></ul>
   */
  AgentStatus?: string
  /**
   * <p>备份点数量</p>
   */
  BackupCount?: number
  /**
   * <p>最近备份时间</p>
   */
  LatestBackupTime?: string
  /**
   * <p>数据源注册信息</p>
   */
  MediaConfig?: MediaConfig
  /**
   * <p>数据源对应的腾讯云资源ID</p>
   */
  CloudResourceId?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>数据源对应的产品类型。CFS 资源返回文件系统存储类型；非 CFS 资源无存储类型，返回资源类型标识（resourceType）。</p><p>枚举值：</p><ul><li>SD： CFS标准型</li><li>HP： CFS性能型</li><li>TB： CFS Turbo标准型</li><li>TP： CFS Turbo性能型</li><li>THP： CFS Turbo吞吐型</li><li>CFS_AGENT： 腾讯云文件存储（非 CFS 存储类型时返回）</li><li>LOCAL_CVM_AGENT： 本地服务器（非 CFS 时返回）</li><li>LOCAL_CFS_AGENT： 非腾讯云文件存储（非 CFS 时返回）</li><li>LOCAL_COS_AGENT： 云下/第三方对象存储（非 CFS 时返回）</li></ul>
   */
  ProductType?: string
}

/**
 * 描述了实例登录相关配置与信息。
 */
export interface LoginSettings {
  /**
   * 实例登录密码。不同操作系统类型密码复杂度限制不一样，具体如下：Linux 实例密码必须 8-30 位，推荐使用 12 位以上密码，不能以"/"开头，至少包含以下字符中的三种不同字符，字符种类：小写字母 a-z、大写字母 A-Z、数字 0-9、特殊字符 ()`~!@#$%^&*-+=_|{}[]:;'<>,.?/。Windows 实例密码必须 12-30 位，不能以"/"开头且不包括用户名，至少包含以下字符中的三种不同字符，字符种类：小写字母 a-z、大写字母 A-Z、数字 0-9、特殊字符 ()`~!@#$%^&*-+=_|{}[]:;' <>,.?/。若不指定该参数，则由系统随机生成密码，并通过站内信方式通知到用户。
   */
  Password?: string
  /**
   * 密钥ID列表。关联密钥后，就可以通过对应的私钥来访问实例；KeyId可通过接口 [DescribeKeyPairs](https://cloud.tencent.com/document/api/213/15699) 获取，密钥与密码不能同时指定，同时Windows操作系统不支持指定密钥。当前仅支持购买的时候指定一个密钥。
   */
  KeyIds?: Array<string>
  /**
   * 保持镜像的原始设置。该参数与 Password 或 KeyIds.N 不能同时指定。只有使用自定义镜像、共享镜像或外部导入镜像创建实例时才能指定该参数为 TRUE。取值范围：TRUE（表示保持镜像的登录设置）/FALSE（表示不保持镜像的登录设置）。默认取值：FALSE。
   */
  KeepImageLogin?: string
}

/**
 * 备份组的操作掩码
 */
export interface BackupGroupDeniedAction {
  /**
   * 备份组ID
   */
  BackupGroupId?: string
  /**
   * 拒绝的操作
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * CreateDisasterRecoveryProtectGroup返回参数结构体
 */
export interface CreateDisasterRecoveryProtectGroupResponse {
  /**
   * 创建的容灾保护组ID
   */
  ProtectGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述了实例的增强服务启用情况与其设置，如云安全，云监控等实例 Agent
 */
export interface EnhancedService {
  /**
   * 开启云安全服务。若不指定该参数，则默认开启云安全服务。
   */
  SecurityService?: RunSecurityServiceEnabled
  /**
   * 开启云监控服务。若不指定该参数，则默认开启云监控服务。
   */
  MonitorService?: RunSecurityServiceEnabled
  /**
   * 安装 tat-agent。若不指定该参数，则默认逻辑与 CVM 控制台一致：境外地域不安装、境内非 GPU 机型默认安装、境内 GPU 机型默认不安装。
   */
  AutomationService?: AutomationServiceEnabled
  /**
   * 开启基础服务。
   */
  BasicService?: BasicServicesSettings
}

/**
 * 受保护资源概览
 */
export interface ProtectedResourceOverview {
  /**
   * <p>受保护资源总数</p>
   */
  TotalProtectedCount?: number
  /**
   * <p>总资源数</p>
   */
  TotalResourceCount?: number
  /**
   * <p>CVM整机备份受保护统计</p>
   */
  Cvm?: ResourceProtectStat
  /**
   * <p>CVM文件备份受保护统计</p>
   */
  CFS?: ResourceProtectStat
  /**
   * <p>CFS文件备份受保护统计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CFSAgent?: ResourceProtectStat
  /**
   * <p>COS备份受保护统计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  COSAgent?: ResourceProtectStat
  /**
   * <p>非腾讯云虚拟机备份受保护统计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalCVMAgent?: ResourceProtectStat
  /**
   * <p>非腾讯云文件存储备份受保护统计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalCFSAgent?: ResourceProtectStat
}

/**
 * 备份组回滚任务
 */
export interface BackupGroupRollbackTask {
  /**
   * 备份组回滚任务
   */
  TaskId?: string
  /**
   * 源实例ID
   */
  SourceInstanceId?: string
  /**
   * 目标实例ID
   */
  TargetInstanceId?: string
  /**
   * 备份组ID
   */
  BackupGroupId?: string
  /**
   * 恢复类型：ORIGINAL-原实例恢复，NEW-新实例恢复
   */
  RollbackType?: string
  /**
   * 任务状态。取值包括"init"、"migrating"、"done"、"failed"。
   */
  Status?: string
  /**
   * 进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  Percent?: number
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
   * APP ID
   */
  AppId?: number
  /**
   * 备份点名称
   */
  BackupGroupName?: string
  /**
   * 恢复失败原因
   */
  FailReason?: string
}

/**
 * CreateBackupGroup返回参数结构体
 */
export interface CreateBackupGroupResponse {
  /**
   * 备份组ID。
   */
  BackupGroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 可用区级容灾规则，描述某个生产可用区可容灾到的目标可用区集合。
 */
export interface SupportZoneRule {
  /**
   * 生产可用区。
   */
  SourceZone?: string
  /**
   * 是否支持容灾到生产地域内的全部可用区。true 时 TargetZones 可忽略。
   */
  IsAllZoneSupport?: boolean
  /**
   * 目标可用区列表。当 IsAllZoneSupport=false 时枚举具体可容灾到的可用区。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetZones?: Array<string>
}

/**
 * DescribeDisasterRecoveryOverview返回参数结构体
 */
export interface DescribeDisasterRecoveryOverviewResponse {
  /**
   * 跨所有地域聚合后的容灾总览数据
   */
  DisasterRecoveryOverview?: DisasterRecoveryOverview
  /**
   * 按地域拆分的容灾总览列表
   */
  OverviewInRegionSet?: Array<DisasterRecoveryOverview>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAutoBackupPolicies返回参数结构体
 */
export interface DescribeAutoBackupPoliciesResponse {
  /**
   * <p>符合条件的总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>备份策略列表详情。</p>
   */
  AutoBackupPolicySet?: Array<AutoBackupPolicy>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFileRestoreTask请求参数结构体
 */
export interface CreateFileRestoreTaskRequest {
  /**
   * <p>待恢复的备份ID</p>
   */
  BackupId: string
  /**
   * <p>目标实例ID</p>
   */
  TargetResourceId: string
  /**
   * <ol><li>恢复路径列表（1-500项）；2. CVM和CFS文件备份不传则使用备份点中所有路径，COS备份该参数必填；3. 必须是绝对路径；</li></ol>
   */
  RestorePaths?: Array<string>
  /**
   * <p>目标位置</p><ol><li>不传则恢复到原始路径</li><li>cos恢复时不能以【/】开头</li></ol>
   */
  TargetLocation?: string
  /**
   * <p>冲突处理策略：skip-跳过/&quot;         &quot;overwrite-覆盖/newer-保留较新的版本/&quot;         &quot;if_changed-内容变化时覆盖，默认overwrite</p>
   */
  ConflictStrategy?: string
}

/**
 * 备份的执行策略信息
 */
export interface AspInfo {
  /**
   * 备份策略ID
   */
  AspId?: string
  /**
   * 备份策略名称
   */
  AspName?: string
  /**
   * 备份策略状态
   */
  AspState?: string
  /**
   * 备份策略执行详情
   */
  Policy?: Array<Policy>
  /**
   * 备份策略是否使能
   */
  IsActivated?: boolean
  /**
   * 是否永久保留
   */
  IsPermanent?: boolean
  /**
   * 保留时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetentionDays?: number
  /**
   * 创建时间
   */
  CreateTime?: string
}

/**
 * 备份库类型统计
 */
export interface TypeCount {
  /**
   * 备份库类型
   */
  Type?: string
  /**
   * 备份库数量
   */
  Count?: number
}

/**
 * DescribeFileBackupsDeniedActions返回参数结构体
 */
export interface DescribeFileBackupsDeniedActionsResponse {
  /**
   * 备份的操作掩码。
   */
  BackupDeniedActionSet?: Array<BackupDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份不能执行的接口。
 */
export interface DeniedAction {
  /**
   * 不能操作的接口名。
   */
  Action?: string
  /**
   * 接口不能操作的原因。
   */
  Message?: string
  /**
   * 接口不能操作对应提示的错误码。
   */
  Code?: string
}

/**
 * DescribeDisasterRecoveryProtectGroups请求参数结构体
 */
export interface DescribeDisasterRecoveryProtectGroupsRequest {
  /**
   * <p>要查询的容灾保护组产品类型，枚举值：DISK / INSTANCE / CFS。</p>
   */
  ProtectGroupType: string
  /**
   * <p>要查询的容灾保护组ID列表。</p>
   */
  ProtectGroupIds?: Array<string>
  /**
   * <p>过滤条件。</p><ul><li>disaster-recovery-protect-group-id - Array of String - 是否必填：否 - 按容灾保护组ID过滤，取值格式为 pg-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-protect-group-name - Array of String - 是否必填：否 - 按容灾保护组名称过滤，模糊匹配，多个取值之间为“或”关系。</li><li>disaster-recovery-site-pair-id - Array of String - 是否必填：否 - 按容灾站点对ID过滤，取值格式为 sitepair-xxxxxxxx，格式非法将报错。</li><li>source-resource-id - Array of String - 是否必填：否 - 按保护组内复制对的源端资源ID过滤，取值形态由入参 ProtectGroupType 决定：DISK 为云硬盘ID、CFS 为文件系统ID、INSTANCE 为实例ID。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-resource-id - Array of String - 是否必填：否 - 按保护组内复制对的目标端资源ID过滤，取值形态同 source-resource-id。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>disaster-recovery-type - Array of String - 是否必填：否 - 按容灾类型过滤，取值：CROSS_ZONE（跨可用区容灾）、CROSS_REGION（跨地域容灾）、CROSS_CLOUD（跨云容灾）。取值非法将报错。</li><li>source-zone - Array of String - 是否必填：否 - 按源端可用区过滤，取值为当前地域的可用区ID（如 ap-guangzhou-1），取值非法将报错。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-zone - Array of String - 是否必填：否 - 按目标端可用区过滤，取值为可用区ID；因可能为其他地域的可用区，不做取值校验。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>source-region - Array of String - 是否必填：否 - 按源端地域过滤，取值为地域ID（如 ap-guangzhou）；因可能为其他云的地域，不做取值校验。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li><li>target-region - Array of String - 是否必填：否 - 按目标端地域过滤，取值为地域ID；因可能为其他云的地域，不做取值校验。后端自动兼容数据方向：正向复制按源端匹配，反向复制按目标端匹配。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。</p>
   */
  Limit?: number
  /**
   * <p>输出结果按升序还是降序</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>输出结果的排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * 备份库信息
 */
export interface BackupVault {
  /**
   * 备份库ID
   */
  VaultId?: string
  /**
   * 备份库名称
   */
  VaultName?: string
  /**
   * 备份库描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 备份库状态：READ_WRITE / READ_ONLY / UNAVAILABLE / DELETING
   */
  Status?: string
  /**
   * 加密方式：NONE / SSE-COS / SSE-KMS
注意：此字段可能返回 null，表示取不到有效值。
   */
  EncryptType?: string
  /**
   * KMS密钥ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  KmsKeyId?: string
  /**
   * 备份库类型：COMMON
   */
  VaultType?: string
  /**
   * 关联的备份策略按类型统计
   */
  BackupPolicySet?: Array<TypeCount>
  /**
   * 备份点按类型统计（不含已删除）
   */
  BackupSet?: Array<TypeCount>
  /**
   * 地域信息
   */
  Region?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 源端数据量
   */
  SourceDataSize?: number
  /**
   * 存储库数据量
   */
  VaultDataSize?: number
}

/**
 * UnbindAutoBackupPolicy返回参数结构体
 */
export interface UnbindAutoBackupPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopCopyPairTasks返回参数结构体
 */
export interface StopCopyPairTasksResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例Id与备份计划映射信息
 */
export interface ResourcePlan {
  /**
   * <p>云服务器实例 ID</p>
   */
  ResourceId: string
  /**
   * <p>备份路径，[0,20]</p>
   */
  BackupPaths?: Array<string>
  /**
   * <p>包含文件类型，0~20 个。每项为点开头的扩展名（如 .log、.tar.gz），最长 64 字符，仅允许字母、数字与点，不支持通配符（如 *.log 非法）。</p><p>示例值：[&quot;.log&quot;]</p>
   */
  IncludeFileTypes?: Array<string>
  /**
   * <p>排除路径，[0,20]</p>
   */
  ExcludePatterns?: Array<string>
  /**
   * <p>是否排除系统目录</p>
   */
  ExcludeSystemDirectories?: boolean
  /**
   * <p>是否立即触发全量备份</p>
   */
  ExecuteImmediately?: boolean
  /**
   * <p>cos备份是否备份ACL</p>
   */
  EnableObjectAcl?: boolean
  /**
   * <p>cos备份是否备份tag</p>
   */
  EnableObjectTags?: boolean
}

/**
 * CreateInstanceDrillPairs返回参数结构体
 */
export interface CreateInstanceDrillPairsResponse {
  /**
   * 演练对ID列表
   */
  DrillPairIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteBackupGroups请求参数结构体
 */
export interface DeleteBackupGroupsRequest {
  /**
   * 备份组ID列表。
   */
  BackupGroupIds: Array<string>
}

/**
 * CreateInstanceCopyPair返回参数结构体
 */
export interface CreateInstanceCopyPairResponse {
  /**
   * <p>创建的CVM复制对ID列表</p>
   */
  CopyPairIds?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述容灾云硬盘的详情，如云硬盘的镜像格式。
 */
export interface DiskInfo {
  /**
   * 云硬盘ID
   */
  DiskId?: string
  /**
   * 云盘的镜像格式。QCOW2:  qcow2格式，这种格式的云盘不能用于容灾；RAW：raw格式，可以用于容灾。
   */
  ImageFormat?: string
}

/**
 * FinishFailoverCopyPairs请求参数结构体
 */
export interface FinishFailoverCopyPairsRequest {
  /**
   * <p>复制对ID列表。长度范围 [1, 50]。当 CopyPairType=INSTANCE 时传 CVM 复制对ID，否则传云盘/CFS 复制对ID。</p>
   */
  CopyPairIds: Array<string>
  /**
   * <p>要完成切换的复制对类型。枚举值：DISK / INSTANCE / CFS。</p>
   */
  CopyPairType: string
}

/**
 * DescribeDisasterRecoverySupportRegion请求参数结构体
 */
export interface DescribeDisasterRecoverySupportRegionRequest {
  /**
   * <p>状态过滤：valid（生效）/ invalid（停用）；为空则同时返回生效与停用的全部记录。</p>
   */
  Status?: string
}

/**
 * CreateDisasterRecoveryVpcMapping请求参数结构体
 */
export interface CreateDisasterRecoveryVpcMappingRequest {
  /**
   * 源端VPC ID
   */
  SourceVpcId: string
  /**
   * 源端子网ID
   */
  SourceSubnetId: string
  /**
   * 目标端VPC ID
   */
  TargetVpcId: string
  /**
   * 目标端子网ID
   */
  TargetSubnetId: string
  /**
   * 站点对ID
   */
  SitePairId: string
}

/**
 * DescribeBackupVaultsDeniedActions返回参数结构体
 */
export interface DescribeBackupVaultsDeniedActionsResponse {
  /**
   * 备份库不允许操作信息
   */
  BackupVaultDeniedActionSet?: Array<VaultDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 定期备份策略的详细信息
 */
export interface AutoBackupPolicy {
  /**
   * <p>定期备份策略是否激活。</p>
   */
  IsActivated?: boolean
  /**
   * <p>使用该定期备份策略创建出来的备份是否永久保留。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsPermanent?: boolean
  /**
   * <p>使用该定期备份策略创建出来的备份是否永久保留。</p>
   */
  NextTriggerTime?: string
  /**
   * <p>NORMAL</p>
   */
  AutoBackupPolicyState?: string
  /**
   * <p>备份策略的名称。</p>
   */
  AutoBackupPolicyName?: string
  /**
   * <p>定期备份的执行策略。</p>
   */
  Policy?: Array<Policy>
  /**
   * <p>备份策略ID。</p>
   */
  AutoBackupPolicyId?: string
  /**
   * <p>备份策略的创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>使用该定期备份策略创建出来的备份保留天数。</p>
   */
  RetentionDays?: number
  /**
   * <p>用户AppId。</p>
   */
  AppId?: number
  /**
   * <p>定期备份策略绑定的实例ID列表。</p>
   */
  InstanceIdSet?: Array<string>
  /**
   * <p>使用该定期备份策略创建的备份最大保留月数</p>
   */
  RetentionMonths?: number
  /**
   * <p>使用该定期备份策略创建的备份最大保留数量</p>
   */
  RetentionAmount?: number
  /**
   * <p>创建人。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountName?: string
  /**
   * <p>主账号uin。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * <p>子账号uin。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * <p>策略存储类型</p>
   */
  StorageType?: string
  /**
   * <p>备份库ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VaultId?: string
  /**
   * <p>高级保留策略</p>
   */
  AdvancedRetentionPolicy?: AdvancedRetentionPolicy
  /**
   * <p>备份资源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackupResourceInfos?: Array<BackupResourceInfo>
}

/**
 * 恢复任务信息
 */
export interface RestoreTask {
  /**
   * <p>恢复任务 ID</p>
   */
  TaskId?: string
  /**
   * <p>关联备份点 ID</p>
   */
  BackupId?: string
  /**
   * <p>源实例 ID</p>
   */
  ResourceId?: string
  /**
   * <p>目标实例 ID</p>
   */
  TargetResourceId?: string
  /**
   * <p>恢复路径列表</p>
   */
  RestorePaths?: Array<string>
  /**
   * <p>目标恢复位置</p>
   */
  TargetLocation?: string
  /**
   * <p>任务状态</p>
   */
  Status?: string
  /**
   * <p>需恢复文件总数</p>
   */
  TotalFileCount?: number
  /**
   * <p>需恢复数据总量（字节）</p>
   */
  TotalSize?: number
  /**
   * <p>需恢复数据总量（格式化：1024 进制，保留两位小数，单位 B/KiB/MiB/GiB/TiB/PiB，如 &quot;1.50 GiB&quot;）</p>
   */
  TotalSizeFormatted?: string
  /**
   * <p>已恢复文件数</p>
   */
  RestoreFileCount?: number
  /**
   * <p>已恢复数据量（字节）</p>
   */
  RestoreSize?: number
  /**
   * <p>已恢复数据量（格式化，口径同 TotalSizeFormatted，如 &quot;512.00 MiB&quot;）</p>
   */
  RestoreSizeFormatted?: string
  /**
   * <p>恢复进度（0-100）</p>
   */
  Progress?: number
  /**
   * <p>关联 Job ID</p>
   */
  JobId?: string
  /**
   * <p>任务开始时间（ISO 格式）</p>
   */
  StartTime?: string
  /**
   * <p>任务结束时间</p>
   */
  EndTime?: string
  /**
   * <p>任务创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>恢复任务失败原因</p>
   */
  FailReason?: string
  /**
   * <p>冲突处理策略：skip-跳过/overwrite-覆盖/newer-保留最新版本/if_changed-内容变化时覆盖</p>
   */
  ConflictStrategy?: string
  /**
   * <p>是否为原路径恢复</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsOriginalPath?: boolean
  /**
   * <p>源端腾讯云资源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CloudResourceId?: string
  /**
   * <p>目标端腾讯云资源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetCloudResourceId?: string
}

/**
 * CreateFileRestoreTask返回参数结构体
 */
export interface CreateFileRestoreTaskResponse {
  /**
   * <p>恢复任务ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDrillPairAttribute请求参数结构体
 */
export interface ModifyDrillPairAttributeRequest {
  /**
   * 要修改属性的容灾演练对id
   */
  DrillPairId: string
  /**
   * 修改容灾演练对名称（长度最大支持 64 个字符）
   */
  DrillPairName?: string
}

/**
 * DeleteFileBackupSources请求参数结构体
 */
export interface DeleteFileBackupSourcesRequest {
  /**
   * <p>备份源 ID 列表（bs-xxx/cfs-xxx/ins-xxx），单次最多 100 个</p>
   */
  BackupSourceIds: Array<string>
}

/**
 * CreateAutoBackupPolicy返回参数结构体
 */
export interface CreateAutoBackupPolicyResponse {
  /**
   * <p>定期备份策略ID。</p>
   */
  AutoBackupPolicyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDisasterRecoveryProtectGroups返回参数结构体
 */
export interface DescribeDisasterRecoveryProtectGroupsResponse {
  /**
   * <p>符合条件的容灾保护组总数</p>
   */
  TotalCount?: number
  /**
   * <p>容灾保护组列表</p>
   */
  ProtectGroupSet?: Array<ProtectGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSecurityGroupMappings请求参数结构体
 */
export interface DescribeSecurityGroupMappingsRequest {
  /**
   * 安全组映射所属的站点对ID。
   */
  SitePairId: string
  /**
   * <p>过滤条件。</p><ul><li>src-security-group-id - Array of String - 是否必填：否 - 按源端安全组ID过滤，精确匹配，多个取值之间为“或”关系。</li><li>target-security-group-id - Array of String - 是否必填：否 - 按目标端安全组ID过滤，精确匹配，多个取值之间为“或”关系。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为500。关于Limit的更进一步介绍请参考 API 简介中的相关小节
   */
  Limit?: number
  /**
   * 输出结果按升序还是降序，可选值：ASC、DESC
   */
  Order?: string
  /**
   * 输出结果的排序字段，可选值：CREATE_TIME
   */
  OrderField?: string
}

/**
 * CreateBackupVault请求参数结构体
 */
export interface CreateBackupVaultRequest {
  /**
   * 备份库名称
   */
  VaultName?: string
  /**
   * 备份库描述
   */
  Description?: string
  /**
   * 加密方式: NONE/SSE-COS/SSE-KMS
   */
  EncryptType?: string
  /**
   * KMS密钥ID（SSE-KMS时使用）
   */
  KmsKeyId?: string
}

/**
 * DeleteCopyPairs请求参数结构体
 */
export interface DeleteCopyPairsRequest {
  /**
   * 要删除的复制对ID列表（长度 1~10）
   */
  CopyPairIds: Array<string>
  /**
   * 要删除复制对的类型，可选值：DISK、INSTANCE、CFS
   */
  CopyPairType: string
  /**
   * 是否一并删除容灾站点云盘，默认 true（容灾盘数据可能处于中间状态，保留也无法正常使用）
   */
  DeleteTargetResource?: boolean
}

/**
 * DeleteSecurityGroupMapping请求参数结构体
 */
export interface DeleteSecurityGroupMappingRequest {
  /**
   * 要删除安全组映射所属的站点对ID
   */
  SitePairId: string
  /**
   * 要删除的安全组映射ID列表
   */
  SecurityGroupMappingIds: Array<string>
}

/**
 * 创建cvm参数
 */
export interface CreateInstanceModel {
  /**
   * <p>源CVM ID</p>
   */
  SourceInstanceId: string
  /**
   * <p>实例计费模式</p>
   */
  InstanceChargeType: string
  /**
   * <p>实例所在的位置。通过该参数可以指定实例所属可用区，所属项目等属性。</p>
   */
  Placement: Placement
  /**
   * <p>镜像ID</p>
   */
  ImageId: string
  /**
   * <p>指定系统盘规格</p>
   */
  SystemDisk: DiskModel
  /**
   * <p>预付费模式，即包年包月相关参数设置。通过该参数可以指定包年包月实例的购买时长、是否设置自动续费等属性。若指定实例的付费模式为预付费则该参数必传。</p>
   */
  InstanceChargePrepaid?: InstanceChargePrepaid
  /**
   * <p>实例类型</p>
   */
  InstanceType?: string
  /**
   * <p>指定数据盘规格列表</p>
   */
  DataDisks?: Array<DiskModel>
  /**
   * <p>私有网络相关信息配置</p>
   */
  VirtualPrivateCloud?: VirtualPrivateCloud
  /**
   * <p>公网带宽相关信息设置</p>
   */
  InternetAccessible?: InternetAccessible
  /**
   * <p>实例显示名称。不传则新实例名为&quot;未命名&quot;。最大长度不能超60个字节。</p>
   */
  InstanceName?: string
  /**
   * <p>实例登录设置</p>
   */
  LoginSettings?: LoginSettings
  /**
   * <p>增强服务配置</p>
   */
  EnhancedService?: EnhancedService
  /**
   * <p>竞价实例最高出价</p>
   */
  SpotPrice?: string
  /**
   * <p>实例主机名</p>
   */
  HostName?: string
  /**
   * <p>提供给实例使用的用户数据</p>
   */
  UserData?: string
  /**
   * <p>放置群组ID</p>
   */
  DisasterRecoverGroupIds?: Array<string>
  /**
   * <p>关机计费模式，默认关机收费（KEEP_CHARGING / STOP_CHARGING），仅 CreateInstanceCopyPair 场景生效</p>
   */
  StoppedMode?: string
  /**
   * <p>容灾演练使用的复制对ID，仅 CreateInstanceDrillPairs 场景生效</p>
   */
  CopyPairId?: string
  /**
   * <p>容灾演练的恢复时间点，仅 CreateInstanceDrillPairs 场景生效</p>
   */
  RecoveryTime?: string
  /**
   * <p>创建复制对场景使用，目标端加密盘使用的 KMS ID 信息，只有生产端 CVM 包含加密盘时需要传。</p>
   */
  DiskKmsInfos?: Array<DiskKmsInfo>
  /**
   * <p>实例所属安全组。若不指定该参数，则绑定指定项目下的默认安全组，如默认安全组不存在则将自动创建。</p>
   */
  SecurityGroupIds?: Array<string>
}

/**
 * 文件信息
 */
export interface FileInfo {
  /**
   * 完整路径：浏览路径 + "/" + 名称（浏览根目录时为 "/名称"）
   */
  Path?: string
  /**
   * 文件大小，单位是Bytes
   */
  Size?: number
  /**
   * 文件mtime
   */
  ModifyTime?: number
  /**
   * 文件ctime
   */
  ChangeTime?: number
  /**
   * 文件类型。取值包含"dir"、"file"、"symlink"
   */
  Type?: string
}

/**
 * 数据源配置信息
 */
export interface MediaConfig {
  /**
   * <p>所属 VPC ID。云上 CFS 介质为注册期解析的挂载点网络归属，云下介质为注册时落库值。</p>
   */
  VpcId?: string
  /**
   * <p>所属子网 ID。云上 CFS 介质为注册期解析的挂载点网络归属，云下介质为注册时落库值。</p>
   */
  SubnetId?: string
  /**
   * <p>挂载命令。仅云下 NAS（LOCAL_CFS_AGENT）类型回显完整挂载命令，其余类型为空串。</p><p>默认值：&quot;&quot;</p>
   */
  MountCommand?: string
  /**
   * <p>可用区。</p>
   */
  Zone?: string
  /**
   * <p>该子网已被占用的 IP 列表（由 VpcId、SubnetId 反查得到的跨租户 ENI 占用 IP）。</p>
   */
  OccupiedSubnetIps?: Array<string>
  /**
   * <p>CFS 文件系统场景；AgentSandbox 标识 AgentCFS，其余值或空串表示普通 TurboFS。</p><p>参数格式：AgentSandbox</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scenario?: string
  /**
   * <p>挂载点网络形态；CCN 标识挂载点位于 CFS 大账号网络，VPC 或空串表示租户网络。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NetworkInterface?: string
  /**
   * <p>CCN 挂载点关联的云联网 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CcnId?: string
}

/**
 * 演练对
 */
export interface DrillPair {
  /**
   * 用户ID
   */
  AppId?: number
  /**
   * 演练对ID
   */
  DrillPairId?: string
  /**
   * 演练对名称
   */
  DrillPairName?: string
  /**
   * 演练对状态。枚举值：RUNNING / SUCCESS / FAILED 等。
   */
  DrillPairState?: string
  /**
   * 容灾站点对ID
   */
  SitePairId?: string
  /**
   * 云硬盘复制对ID
   */
  CopyPairId?: string
  /**
   * 生产地域
   */
  SourceRegion?: string
  /**
   * 生产可用区
   */
  SourceZone?: string
  /**
   * 容灾地域
   */
  TargetRegion?: string
  /**
   * 容灾可用区
   */
  TargetZone?: string
  /**
   * 生产站点盘ID
   */
  SourceResourceId?: string
  /**
   * 演练资源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetResourceId?: string
  /**
   * 演练对的类型。枚举值：DISK / INSTANCE / CFS。
   */
  DrillPairType?: string
  /**
   * 演练资源容量（GB）。
   */
  Size?: number
  /**
   * 演练的容灾点
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecoveryTime?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 演练结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 是否正在回滚。0 - 未回滚，1 - 回滚中。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rollbacking?: number
  /**
   * 回滚进度百分比（0-100）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RollbackPercent?: number
  /**
   * 创建定期备份策略的账户uin ID信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * 创建定期备份策略的子账户uin ID信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 保护组ID
   */
  ProtectGroupId?: string
  /**
   * 演练组ID
   */
  DrillGroupId?: string
  /**
   * 复制对名称。
   */
  CopyPairName?: string
  /**
   * 演练组名称。
   */
  DrillGroupName?: string
}

/**
 * DescribeDisasterRecoveryOverview请求参数结构体
 */
export interface DescribeDisasterRecoveryOverviewRequest {
  /**
   * 要查询的产品/复制对的类型，枚举值：• DISK：云硬盘类型复制对• INSTANCE：CVM 实例复制对• CFS：文件存储复制对• ALL：聚合当前支持的类型；默认为CFS
   */
  CopyPairType?: string
}

/**
 * ModifyAutoBackupPolicyAttribute请求参数结构体
 */
export interface ModifyAutoBackupPolicyAttributeRequest {
  /**
   * 备份策略id
   */
  AutoBackupPolicyId: string
  /**
   * 定期备份的执行策略。
   */
  Policy?: Array<Policy>
  /**
   * 通过该定期备份策略创建的备份是否永久保留。false表示非永久保留，true表示永久保留，默认为false。
   */
  IsPermanent?: boolean
  /**
   * 定期备份策略的名称。
   */
  AutoBackupPolicyName?: string
  /**
   * 是否激活定期备份策略。
   */
  IsActivated?: boolean
  /**
   * 通过定期备份策略创建出的备份保留时间。
   */
  RetentionDays?: number
  /**
   * 该定期备份策略创建的备份可以保留的月数，该参数不可与IsPermanent/RetentionDays参数冲突。
   */
  RetentionMonths?: number
  /**
   * 通过该定期备份策略最多保留的备份个数，超过该个数限制后自动删除最先创建的备份，该参数不可与IsPermanent参数冲突。
   */
  RetentionAmount?: number
  /**
   * 备份存储类型。SNAPSHOT表示走快照（不需要备份库），VAULT表示走备份库（必须关联一个备份库）。默认为SNAPSHOT
   */
  StorageType?: string
  /**
   * 备份库ID，创建agent备份策略时必须指定。当StorageType为VAULT时必传。
   */
  VaultId?: string
  /**
   * 定期备份高级保留策略，该参数不可与IsPermanent参数冲突。
   */
  AdvancedRetentionPolicy?: AdvancedRetentionPolicy
}

/**
 * DeleteCopyPairs返回参数结构体
 */
export interface DeleteCopyPairsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDisasterRecoverySitePairs请求参数结构体
 */
export interface DescribeDisasterRecoverySitePairsRequest {
  /**
   * <p>要查询的容灾策略产品类型。取值范围：INSTANCE 。</p><p>枚举值：</p><ul><li>INSTANCE： CVM站点对</li></ul>
   */
  SitePairType: string
  /**
   * <p>要查询的容灾策略ID列表。</p>
   */
  SitePairIds?: Array<string>
  /**
   * <p>过滤条件。</p><ul><li>disaster-recovery-site-pair-id - Array of String - 是否必填：否 - 按容灾站点对ID过滤，取值格式为 sitepair-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-site-pair-name - Array of String - 是否必填：否 - 按容灾站点对名称过滤，模糊匹配，多个取值之间为“或”关系。</li><li>disaster-recovery-site-pair-state - Array of String - 是否必填：否 - 按容灾站点对状态过滤，取值：NORMAL（可用）。已删除的站点对不会返回。</li><li>disaster-recovery-type - Array of String - 是否必填：否 - 按容灾类型过滤，取值：CROSS_ZONE（跨可用区容灾）、CROSS_REGION（跨地域容灾）、CROSS_CLOUD（跨云容灾）。取值非法将报错。</li><li>create-from - Array of String - 是否必填：否 - 按站点对创建端过滤，取值：LOCAL（本端创建）、PEER（对端创建）。</li><li>source-zone - Array of String - 是否必填：否 - 按源端可用区过滤，取值为可用区ID（如 ap-guangzhou-1）；因可能为其他地域的可用区，不做取值校验。</li><li>target-zone - Array of String - 是否必填：否 - 按目标端可用区过滤，取值为可用区ID；因可能为其他地域的可用区，不做取值校验。</li><li>source-region - Array of String - 是否必填：否 - 按源端地域过滤，取值为地域ID（如 ap-guangzhou）；因可能为其他云的地域，不做取值校验。</li><li>target-region - Array of String - 是否必填：否 - 按目标端地域过滤，取值为地域ID；因可能为其他云的地域，不做取值校验。</li><li>source-cloud-name - Array of String - 是否必填：否 - 按源端云名称过滤，仅在入参 IsCrossCloud 为 true 时支持，其余场景传入将报错。</li><li>target-cloud-name - Array of String - 是否必填：否 - 按目标端云名称过滤，仅在入参 IsCrossCloud 为 true 时支持，其余场景传入将报错。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。</p>
   */
  Limit?: number
  /**
   * <p>输出结果按升序还是降序，DESC表示降序，ASC表示升序</p>
   */
  Order?: string
  /**
   * <p>输出结果的排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * DeleteBackupVaults请求参数结构体
 */
export interface DeleteBackupVaultsRequest {
  /**
   * 备份库 ID 列表
   */
  VaultIds: Array<string>
}

/**
 * DeleteDisasterRecoveryVpcMapping请求参数结构体
 */
export interface DeleteDisasterRecoveryVpcMappingRequest {
  /**
   * 删除容灾vpc映射主键id列表
   */
  VpcMappingIds: Array<number | bigint>
}

/**
 * 保护组操作掩码
 */
export interface ProtectGroupDeniedAction {
  /**
   * 保护组ID
   */
  ProtectGroupId?: string
  /**
   * 被禁止的操作列表（Action名称数组）
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * DescribeDisks请求参数结构体
 */
export interface DescribeDisksRequest {
  /**
   * 要查询信息的云盘ID列表
   */
  DiskIds: Array<string>
  /**
   * 云盘所在地域
   */
  DiskRegion: string
}

/**
 * CreateInstanceDrillPairs请求参数结构体
 */
export interface CreateInstanceDrillPairsRequest {
  /**
   * 所属容灾保护组
   */
  ProtectGroupId: string
  /**
   * 演练组vpc
   */
  DrillPairGroupVpc: string
  /**
   * 文件系统复制对名称,不传则新名称为“未命名”
   */
  DrillPairGroupName?: string
  /**
   * 用于保证请求幂等性的字符串。该字符串由客户生成，需保证不同请求之间唯一，最大值不超过64个ASCII字符。若不指定该参数，则无法保证请求的幂等性
   */
  CreationToken?: string
  /**
   * 指定创建入哪个演练组
   */
  DrillPairGroupId?: string
  /**
   * 创建目标演练实例的参数列表
   */
  CreateTargetInstanceParameters?: Array<CreateInstanceModel>
}

/**
 * DeleteFileBackupPlans返回参数结构体
 */
export interface DeleteFileBackupPlansResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackupGroupsDeniedActions请求参数结构体
 */
export interface DescribeBackupGroupsDeniedActionsRequest {
  /**
   * 备份组列表
   */
  BackupGroupIds: Array<string>
}

/**
 * FinishFailoverCopyPairs返回参数结构体
 */
export interface FinishFailoverCopyPairsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeJobs请求参数结构体
 */
export type DescribeJobsRequest = null

/**
 * ModifyFileBackupPlan返回参数结构体
 */
export interface ModifyFileBackupPlanResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBackupAttribute请求参数结构体
 */
export interface ModifyBackupAttributeRequest {
  /**
   * 备份ID。该字段的取值取决于ResourceType：当ResourceType=CVM（默认）时，需传入备份组ID（BackupGroupId），可通过DescribeBackupGroups（查询备份组列表）查询
   */
  BackupId: string
  /**
   * 备份的名称。
   */
  BackupName?: string
  /**
   * 是否为永久保留的备份。
   */
  IsPermanent?: boolean
  /**
   * <p>备份到期时间，ISO 8601 格式字符串，如 2026-01-01T00:00:00+08:00。</p><p><b>注意</b>：COS / CSP 类型备份不支持修改到期时间——传入该值后不会生效，备份仍按永久保留处理。</p>
   */
  Deadline?: string
}

/**
 * DescribeBackupInstances请求参数结构体
 */
export interface DescribeBackupInstancesRequest {
  /**
   * <p>过滤条件。;instance-id - Array of String - 是否必填：否 -（过滤条件）按实例ID过滤。;auto-backup-policy-id - Array of String - 是否必填：否 -（过滤条件）按照实例绑定的定期备份策略过滤。;auto-backup-policy-name - Array of String - 是否必填：否 -（过滤条件）按照云硬盘绑定的定期备份策略名称过滤。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大500</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * DeleteDisasterRecoveryProtectGroups返回参数结构体
 */
export interface DeleteDisasterRecoveryProtectGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBackupAttribute返回参数结构体
 */
export interface ModifyBackupAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProtectGroupAttribute请求参数结构体
 */
export interface ModifyProtectGroupAttributeRequest {
  /**
   * 要修改属性的保护组id
   */
  ProtectGroupId: string
  /**
   * 保护组名称
   */
  ProtectGroupName?: string
}

/**
 * DescribeProtectedInstances返回参数结构体
 */
export interface DescribeProtectedInstancesResponse {
  /**
   * <p>符合条件的受保护实例总数量</p>
   */
  TotalCount?: number
  /**
   * <p>符合条件的受保护实例详情</p>
   */
  InstanceSet?: Array<ProtectInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyFileBackupSource请求参数结构体
 */
export interface ModifyFileBackupSourceRequest {
  /**
   * <p>备份源 ID（bs-xxx/cfs-xxx/ins-xxx）</p>
   */
  BackupSourceId: string
  /**
   * <p>备份源新名称，最长128个字符；与 FileStorageConfig 至少传入其一</p>
   */
  BackupSourceName?: string
  /**
   * <p>新的云下 NAS 连接配置（结构体，覆盖式更新）；对 LOCAL_CFS_AGENT 与云上 CFS_AGENT 均生效</p>
   */
  FileStorageConfig?: FileStorageConfig
}

/**
 * CreateBackupVault返回参数结构体
 */
export interface CreateBackupVaultResponse {
  /**
   * 备份库唯一ID
   */
  VaultId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 整机备份（CVM 备份组）概览数据
 */
export interface InstanceBackupOverview {
  /**
   * 整机备份点总数
   */
  BackupCount?: number
  /**
   * 创建中数量
   */
  CreatingBackupCount?: number
  /**
   * 失败数量
   */
  FailedBackupCount?: number
  /**
   * 已完成数量
   */
  SuccessBackupCount?: number
  /**
   * 恢复中的总数量
   */
  RestoringBackupCount?: number
  /**
   * 整机备份总容量
   */
  BackupSizeMb?: number
  /**
   * 受保护 CVM 资源数
   */
  BackupResourceCount?: number
}

/**
 * DescribeDrillPairsDeniedActions返回参数结构体
 */
export interface DescribeDrillPairsDeniedActionsResponse {
  /**
   * 演练对操作掩码列表，返回每个演练对被禁止执行的操作
   */
  DrillPairDeniedActionSet?: Array<DrillPairDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProtectGroupsDeniedActions请求参数结构体
 */
export interface DescribeProtectGroupsDeniedActionsRequest {
  /**
   * 保护组ID列表
   */
  ProtectGroupIds: Array<string>
}

/**
 * 单个容灾策略的禁止操作集合
 */
export interface SitePairDeniedAction {
  /**
   * 容灾策略ID
   */
  SitePairId?: string
  /**
   * 该容灾策略当前被禁止执行的操作列表
   */
  DeniedActions?: Array<DeniedAction>
}

/**
 * CreateSecurityGroupMapping返回参数结构体
 */
export interface CreateSecurityGroupMappingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApplyBackupGroup请求参数结构体
 */
export interface ApplyBackupGroupRequest {
  /**
   * 回滚的备份组ID。
   */
  BackupGroupId: string
  /**
   * 回滚的备份ID、云硬盘ID列表。
   */
  ApplyDisks: Array<ApplyDisk>
  /**
   * 回滚备份前是否执行自动关机，如果回滚的盘挂载在实例上且实例处于运行状态，可传入该参数。
   */
  AutoStopInstance?: boolean
  /**
   * 回滚备份完成后是否执行自动开机。
   */
  AutoStartInstance?: boolean
}

/**
 * DeleteDisasterRecoveryVpcMapping返回参数结构体
 */
export interface DeleteDisasterRecoveryVpcMappingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProtectGroupsDeniedActions返回参数结构体
 */
export interface DescribeProtectGroupsDeniedActionsResponse {
  /**
   * 保护组操作掩码列表，返回每个保护组被禁止执行的操作
   */
  ProtectGroupDeniedActionSet?: Array<ProtectGroupDeniedAction>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopCopyPairTasks请求参数结构体
 */
export interface StopCopyPairTasksRequest {
  /**
   * 复制对ID列表
   */
  CopyPairIds: Array<string>
  /**
   * 复制对类型（DISK/INSTANCE/CFS）
   */
  CopyPairType: string
}

/**
 * 复制对价格明细项
 */
export interface CopyPairPriceDetail {
  /**
   * 计费项目标识名称。取值：InstanceCount（容灾CVM实例数）、InstanceDataCapacity（容灾CVM实例数据量）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PriceName?: string
  /**
   * 计费项目展示名称（跟随语言环境翻译）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PriceTitle?: string
  /**
   * 该计费项每小时原价，单位：元
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPrice?: number
  /**
   * 该计费项每小时折扣价，单位：元
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPriceDiscount?: number
  /**
   * 该计费项的折扣，100 表示无折扣
注意：此字段可能返回 null，表示取不到有效值。
   */
  Discount?: number
  /**
   * 计价单元，固定为 HOUR
   */
  ChargeUnit?: string
}

/**
 * DeleteFileBackups请求参数结构体
 */
export type DeleteFileBackupsRequest = null

/**
 * cvm的盘复制对信息
 */
export interface DiskCopyPairForCvm {
  /**
   * 云硬盘复制对ID
   */
  CopyPairId?: string
  /**
   * 云硬盘复制对名称
   */
  CopyPairName?: string
  /**
   * 生产端云硬盘ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceResourceId?: string
  /**
   * 容灾端云硬盘ID（延迟创建模式且 CVM 未真实创建时被脱敏为空字符串）
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetResourceId?: string
  /**
   * 创建时间
   */
  CreateTime?: string
}

/**
 * DescribeDrillPairs返回参数结构体
 */
export interface DescribeDrillPairsResponse {
  /**
   * 有效的容灾演练对数量。
   */
  TotalCount?: number
  /**
   * 容灾演练对列表。
   */
  DrillPairSet?: Array<DrillPair>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDrillGroupAttribute返回参数结构体
 */
export interface ModifyDrillGroupAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDrillPairs请求参数结构体
 */
export interface DescribeDrillPairsRequest {
  /**
   * 要查询演练对的类型。枚举值：DISK / INSTANCE / CFS。
   */
  DrillPairType: string
  /**
   * 要查询演练对ID列表。
   */
  DrillPairIds?: Array<string>
  /**
   * <p>过滤条件。</p><ul><li>drill-pair-id - Array of String - 是否必填：否 - 按演练对ID过滤，取值格式为 drillpair-xxxxxxxx，格式非法将报错。</li><li>drill-pair-name - Array of String - 是否必填：否 - 按演练对名称过滤，模糊匹配，多个取值之间为“或”关系。</li><li>drill-pair-state - Array of String - 是否必填：否 - 按演练对状态过滤，取值：CREATING（演练中）、NORMAL（演练成功）、FAILED（演练失败）。取值非法将报错。</li><li>copy-pair-id - Array of String - 是否必填：否 - 按演练对所属复制对ID过滤，取值格式为 copypair-xxxxxxxx，格式非法将报错。</li><li>drill-group-id - Array of String - 是否必填：否 - 按演练组ID过滤，取值格式为 dg-xxxxxxxx，格式非法将报错。</li><li>protect-group-id - Array of String - 是否必填：否 - 按容灾保护组ID过滤，取值格式为 pg-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-site-pair-id - Array of String - 是否必填：否 - 按容灾站点对ID过滤，取值格式为 sitepair-xxxxxxxx，格式非法将报错。</li><li>source-resource-id - Array of String - 是否必填：否 - 按源端资源ID过滤，取值形态由入参 DrillPairType 决定：DISK 为云硬盘ID、CFS 为文件系统ID、INSTANCE 为实例ID。</li><li>target-resource-id - Array of String - 是否必填：否 - 按演练产生的资源ID过滤，取值形态同 source-resource-id。</li><li>disaster-recovery-type - Array of String - 是否必填：否 - 按容灾类型过滤，取值：CROSS_ZONE（跨可用区容灾）、CROSS_REGION（跨地域容灾）、CROSS_CLOUD（跨云容灾）。取值非法将报错。</li><li>source-zone - Array of String - 是否必填：否 - 按源端可用区过滤，取值为当前地域的可用区ID（如 ap-guangzhou-1），取值非法将报错。</li><li>target-zone - Array of String - 是否必填：否 - 按目标端可用区过滤，取值为可用区ID；因可能为其他地域的可用区，不做取值校验。</li><li>target-region - Array of String - 是否必填：否 - 按目标端地域过滤，取值为当前配置支持的地域ID，取值非法将报错。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。
   */
  Limit?: number
  /**
   * 输出结果按升序还是降序。枚举值：ASC / DESC。
   */
  Order?: string
  /**
   * 输出结果的排序字段。枚举值：CREATE_TIME / END_TIME。
   */
  OrderField?: string
}

/**
 * DeleteAutoBackupPolicies请求参数结构体
 */
export interface DeleteAutoBackupPoliciesRequest {
  /**
   * 备份策略 ID 列表
   */
  AutoBackupPolicyIds: Array<string>
}

/**
 * 安全组映射详情
 */
export interface SecurityGroupMapping {
  /**
   * 安全组映射ID
   */
  SecurityGroupMappingId?: string
  /**
   * 安全组映射所属的站点对ID
   */
  SitePairId?: string
  /**
   * 生产端安全组ID
   */
  SourceSecurityGroupId?: string
  /**
   * 容灾端安全组ID
   */
  TargetSecurityGroupId?: string
  /**
   * 安全组映射的生命状态；NORMAL:正常。
   */
  LifeState?: string
}

/**
 * RunFailoverCopyPairs返回参数结构体
 */
export interface RunFailoverCopyPairsResponse {
  /**
   * <p>故障切换任务ID</p>
   */
  TaskId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProtectGroupAttribute返回参数结构体
 */
export interface ModifyProtectGroupAttributeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDisasterRecoveryDrillGroups请求参数结构体
 */
export interface DescribeDisasterRecoveryDrillGroupsRequest {
  /**
   * 要查询的容灾演练组产品类型。枚举值：DISK / INSTANCE / CFS。
   */
  DrillGroupType: string
  /**
   * 要查询的容灾演练组ID列表。
   */
  DrillGroupIds?: Array<string>
  /**
   * <p>过滤条件。</p><ul><li>disaster-recovery-drill-group-id - Array of String - 是否必填：否 - 按演练组ID过滤，取值格式为 dg-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-drill-group-name - Array of String - 是否必填：否 - 按演练组名称过滤，模糊匹配，多个取值之间为“或”关系。</li><li>disaster-recovery-drill-group-state - Array of String - 是否必填：否 - 按演练组状态过滤，取值：NORMAL（可用）。已删除的演练组不会返回。</li><li>disaster-recovery-site-pair-id - Array of String - 是否必填：否 - 按容灾站点对ID过滤，取值格式为 sitepair-xxxxxxxx，格式非法将报错。</li><li>disaster-recovery-protect-group-id - Array of String - 是否必填：否 - 按容灾保护组ID过滤，取值格式为 pg-xxxxxxxx，格式非法将报错。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。
   */
  Limit?: number
  /**
   * 输出结果按升序还是降序。枚举值：ASC / DESC。
   */
  Order?: string
  /**
   * 输出结果的排序字段。枚举值：CREATE_TIME。
   */
  OrderField?: string
}

/**
 * DescribeBackupGroups返回参数结构体
 */
export interface DescribeBackupGroupsResponse {
  /**
   * 符合条件的总数量。
   */
  TotalCount?: number
  /**
   * 备份列表详情。
   */
  BackupGroupSet?: Array<BackupGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDisasterRecoveryDrillGroups返回参数结构体
 */
export interface DescribeDisasterRecoveryDrillGroupsResponse {
  /**
   * 有效的容灾演练组数量。
   */
  TotalCount?: number
  /**
   * 容灾演练组列表。
   */
  DrillGroupSet?: Array<DisasterRecoveryDrillGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackupOverviewGeneral请求参数结构体
 */
export interface DescribeBackupOverviewGeneralRequest {
  /**
   * <p>是否查询全部地域。false-仅当前地域（默认），true-全部地域汇总</p>
   */
  AllRegions?: boolean
}

/**
 * BindAutoBackupPolicy返回参数结构体
 */
export interface BindAutoBackupPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 流控规则
 */
export interface FlowControlRule {
  /**
   * 流控开始时间
   */
  StartTime?: string
  /**
   * 流控结束时间
   */
  EndTime?: string
  /**
   * 流控规则最大带宽，单位MB/s
   */
  MaxBandwidthMBps?: number
}

/**
 * 站点对信息
 */
export interface SitePair {
  /**
   * 用户AppId
   */
  AppId?: number
  /**
   * 容灾策略ID
   */
  SitePairId?: string
  /**
   * 容灾策略名称
   */
  SitePairName?: string
  /**
   * 容灾策略类型（产品类型，如 DISK/CFS/INSTANCE 等）
   */
  SitePairType?: string
  /**
   * 容灾策略状态
   */
  SitePairState?: string
  /**
   * 生产地域
   */
  SourceRegion?: string
  /**
   * 生产可用区
   */
  SourceZone?: string
  /**
   * 容灾地域
   */
  TargetRegion?: string
  /**
   * 容灾可用区
   */
  TargetZone?: string
  /**
   * 生产端VPC
   */
  SourceVpc?: string
  /**
   * 容灾端VPC
   */
  TargetVpc?: string
  /**
   * 复制技术（SYN 同步 / ASY 异步）
   */
  CopyType?: string
  /**
   * 容灾类型（CROSS_ZONE 跨可用区 / CROSS_REGION 跨地域 / CROSS_CLOUD 跨云）
   */
  DisasterRecoveryType?: string
  /**
   * 创建来源（LOCAL 本端创建 / PEER 对端创建）
   */
  CreateFrom?: string
  /**
   * 创建容灾策略的账户主账号 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountUin?: string
  /**
   * 创建容灾策略的子账户 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubAccountUin?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 已绑定的保护组数量
   */
  BindProtectGroupCount?: number
  /**
   * RPO 异常的复制对ID列表（最近一次保护点距今超过15分钟的复制对）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorRecoveryPointObjectiveCopyPairSet?: Array<string>
  /**
   * 已保护的资源列表（按资源类型分组）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtectedResourceSet?: Array<ProtectedResource>
  /**
   * 已保护资源的状态统计，key 为复制对状态，value 为该状态下的资源数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtectedResourceStatusSet?: Array<ProtectedResourceStatus>
  /**
   * 跨云场景下的额外信息（仅 IsCrossCloud=true 时返回，非跨云为 null）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrossCloudDetails?: CrossCloudDetails
}

/**
 * 支持的生产地域配置详情，包含支持类型与可用区粒度规则。
 */
export interface SupportRegionInfo {
  /**
   * 生产地域。
   */
  SourceRegion?: string
  /**
   * 支持类型：REGION（地域级，整个生产地域均支持容灾）；ZONE（可用区级，按 SupportZoneRules 控制粒度）。
   */
  SupportType?: string
  /**
   * 配置状态：valid（生效）/ invalid（停用）。
   */
  Status?: string
  /**
   * 可用区级容灾规则列表。仅当 SupportType=ZONE 时有效；REGION 类型时该字段返回空数组。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportZoneRules?: Array<SupportZoneRule>
}

/**
 * RunFailoverCopyPairs请求参数结构体
 */
export interface RunFailoverCopyPairsRequest {
  /**
   * <p>复制对ID列表</p>
   */
  CopyPairIds: Array<string>
  /**
   * <p>复制对类型，枚举值：INSTANCE。</p><p>枚举值：</p><ul><li>INSTANCE： CVM复制对</li></ul>
   */
  CopyPairType: string
  /**
   * <p>切换类型，支持WAIT和NOW</p>
   */
  FailoverType: string
  /**
   * <p>故障切换成功后是否自动关机生产端实例，默认为true</p>
   */
  StopSourceInstance?: boolean
}

/**
 * DescribeFileBackups返回参数结构体
 */
export interface DescribeFileBackupsResponse {
  /**
   * <p>符合条件的备份点总数量</p>
   */
  TotalCount?: number
  /**
   * <p>符合条件的备份点详情</p>
   */
  BackupSet?: Array<BackupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述了 “tat-agent” 相关的信息
 */
export interface AutomationServiceEnabled {
  /**
   * 是否开启该服务。取值范围：TRUE（开启）/FALSE（不开启）。默认取值：TRUE。
   */
  Enabled?: boolean
}

/**
 * DescribeFileBackupSources请求参数结构体
 */
export interface DescribeFileBackupSourcesRequest {
  /**
   * <p>过滤条件容器。支持 Name：backup-source-id（bs-xxx 视图ID 单查详情模式，非 bs- 前缀 PARAM_ERROR，凭证字段一律为空）/ cloud-resource-id（腾讯云资源 ID 精确过滤，如cfs-xxx，命中注册行 cloudResourceId 列）/ resource-type（CFS_AGENT / LOCAL_CVM_AGENT / LOCAL_CFS_AGENT / LOCAL_COS_AGENT，非法值 PARAM_ERROR）/backup-type（备份类型大类综合过滤，CVM/CFS/COS，映 resource-type 组合：CFS→CFS_AGENT+LOCAL_CFS_AGENT与 resource-type 同传取交集，非法值 PARAM_ERROR）/backup-source-name（资源名称模糊匹配，与出 BackupSourceName 对齐；多关键词 OR，每个关键词 LIK 模糊匹配）；非法 Name 一律 PARAM_ERROR。</p><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
}

/**
 * 备份策略概览
 */
export interface BackupPolicyOverview {
  /**
   * 自动备份策略总数
   */
  TotalCount?: number
  /**
   * 已绑定资源的策略数
   */
  BoundCount?: number
  /**
   * 未绑定任何资源的策略数
   */
  UnboundCount?: number
}

/**
 * 容灾总览数据
 */
export interface DisasterRecoveryOverview {
  /**
   * 地域 ID
   */
  Region?: string
  /**
   * 站点对总数
   */
  SitePairCount?: number
  /**
   * 跨地域站点对数
   */
  SitePairCrossRegionCount?: number
  /**
   * 跨可用区站点对数
   */
  SitePairCrossZoneCount?: number
  /**
   * 跨云站点对数
   */
  SitePairCrossCloudCount?: number
  /**
   * 保护组总数
   */
  ProtectGroupCount?: number
  /**
   * 跨地域保护组数
   */
  ProtectGroupCrossRegionCount?: number
  /**
   * 跨可用区保护组数
   */
  ProtectGroupCrossZoneCount?: number
  /**
   * 跨云保护组数
   */
  ProtectGroupCrossCloudCount?: number
  /**
   * 复制对总数
   */
  CopyPairCount?: number
  /**
   * RPO 正常的复制对数
   */
  CopyPairSuccessRPOCount?: number
  /**
   * RPO 异常的复制对数
   */
  CopyPairErrorRPOCount?: number
  /**
   * 演练对总数
   */
  DrillPairCount?: number
  /**
   * 演练中
   */
  DrillPairDrillingCount?: number
  /**
   * 演练失败
   */
  DrillPairFailedCount?: number
  /**
   * 演练成功
   */
  DrillPairSuccessCount?: number
  /**
   * 受保护资源总数
   */
  ProtectedResourceCount?: number
  /**
   * 受保护资源-复制中
   */
  ProtectedResourceCopyingCount?: number
  /**
   * 受保护资源-已停止/初始化
   */
  ProtectedResourceStoppedCount?: number
  /**
   * 切换失败
   */
  FailoverFailedCount?: number
}

/**
 * DescribeBackupGroupRollbackTasks返回参数结构体
 */
export interface DescribeBackupGroupRollbackTasksResponse {
  /**
   * <p>符合条件的总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>备份组恢复详情。</p>
   */
  RollbackTaskSet?: Array<BackupGroupRollbackTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述了VPC相关信息，包括子网，IP信息等
 */
export interface VirtualPrivateCloud {
  /**
   * 私有网络ID，形如 vpc-xxxxxxxx。私有网络ID可通过登录控制台查询，也可通过调用接口 [DescribeVpcEx]的返回值中的unVpcId字段获取。
   */
  VpcId: string
  /**
   * 私有网络子网ID，形如 subnet-xxxxxxxx。私有网络子网ID可通过登录控制台查询，也可通过调用接口 [DescribeSubnets](https://cloud.tencent.com/document/api/215/15784) 的返回值中的 unSubnetId 字段获取。
   */
  SubnetId: string
  /**
   * 私有网络子网名称。
   */
  SubnetName?: string
  /**
   * 是否用作公网网关。公网网关只有在实例拥有公网IP以及处于私有网络下时才能正常使用。取值范围：true（用作公网网关）/false（不作为公网网关），默认取值：false。
   */
  AsVpcGateway?: boolean
  /**
   * 私有网络子网 IP 数组，在创建实例、修改实例 vpc 属性操作中可使用此参数。当前仅批量创建多台实例时支持传入相同子网的多个 IP。
   */
  PrivateIpAddresses?: Array<string>
  /**
   * 私有网络名称，仅做展示用。
   */
  VpcName?: string
  /**
   * 为弹性网卡指定随机生成的 IPv6 地址数量。
   */
  Ipv6AddressCount?: number
}

/**
 * DescribeSecurityGroupMappings返回参数结构体
 */
export interface DescribeSecurityGroupMappingsResponse {
  /**
   * 符合条件的记录总数。
   */
  TotalCount?: number
  /**
   * 安全组映射详情。
   */
  SecurityGroupMappingSet?: Array<SecurityGroupMapping>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDrillPairs返回参数结构体
 */
export interface DeleteDrillPairsResponse {
  /**
   * 删除演练对的逐条结果列表。
   */
  DeleteDrillPairResultSet?: Array<DeleteDrillPairResult>
  /**
   * 成功标记为删除的演练组ID列表。
   */
  DeleteDrillPairGroupSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVpcMappings请求参数结构体
 */
export interface DescribeVpcMappingsRequest {
  /**
   * 要查询的站点对id
   */
  SitePairId: string
  /**
   * <p>过滤条件。</p><ul><li>source-vpc-id - Array of String - 是否必填：否 - 按源端私有网络ID过滤，精确匹配，多个取值之间为“或”关系。</li><li>target-vpc-id - Array of String - 是否必填：否 - 按目标端私有网络ID过滤，精确匹配，多个取值之间为“或”关系。</li><li>source-subnet-id - Array of String - 是否必填：否 - 按源端子网ID过滤，精确匹配，多个取值之间为“或”关系。</li><li>target-subnet-id - Array of String - 是否必填：否 - 按目标端子网ID过滤，精确匹配，多个取值之间为“或”关系。</li></ul><p>说明：单个过滤条件的 Values 数量上限为 100，超出将返回 InvalidParameterValue.LimitExceeded。</p>
   */
  Filters?: Array<FilterModel>
  /**
   * 偏移量，默认为0。关于Offset的更进一步介绍请参考 API 简介中的相关小节。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。关于Limit的更进一步介绍请参考 API 简介中的相关小节。
   */
  Limit?: number
}

/**
 * 复制对价格信息
 */
export interface CopyPairPrice {
  /**
   * 后付费每小时原价，单位：元
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPrice?: number
  /**
   * 高精度后付费每小时原价，单位：元（字符串形式，避免精度丢失）
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPriceHigh?: string
  /**
   * 后付费每小时折扣价，单位：元
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPriceDiscount?: number
  /**
   * 高精度后付费每小时折扣价，单位：元（字符串形式，避免精度丢失）
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnitPriceDiscountHigh?: string
  /**
   * 折扣，100 表示无折扣，80 表示 8 折
注意：此字段可能返回 null，表示取不到有效值。
   */
  Discount?: number
  /**
   * 计价单元，固定为 HOUR（按小时计费）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChargeUnit?: string
  /**
   * 计费项目明细列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetailPrices?: Array<CopyPairPriceDetail>
}

/**
 * 备份库概览
 */
export interface BackupVaultOverview {
  /**
   * 备份库总数
   */
  TotalCount?: number
  /**
   * 备份库总存储量（已用容量），单位 MB
   */
  TotalSizeMb?: number
}

/**
 * DescribeBackupOverviewGeneral返回参数结构体
 */
export interface DescribeBackupOverviewGeneralResponse {
  /**
   * <p>整机备份（CVM 备份组）概览数据</p>
   */
  InstanceBackupOverview?: InstanceBackupOverview
  /**
   * <p>CVM文件备份概览数据</p>
   */
  FileBackupOverview?: FileBackupOverview
  /**
   * <p>备份策略概览</p>
   */
  BackupPolicyOverview?: BackupPolicyOverview
  /**
   * <p>备份库概览</p>
   */
  BackupVaultOverview?: BackupVaultOverview
  /**
   * <p>受保护资源概览</p>
   */
  ProtectedResourceOverview?: ProtectedResourceOverview
  /**
   * <p>CFS文件备份概览数据</p>
   */
  CFSAgentBackupOverview?: FileBackupOverview
  /**
   * <p>COS备份概览数据</p>
   */
  COSAgentBackupOverview?: FileBackupOverview
  /**
   * <p>非腾讯云虚拟机备份概览数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalCVMAgentBackupOverview?: FileBackupOverview
  /**
   * <p>非腾讯云文件存储备份概览数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalCFSAgentBackupOverview?: FileBackupOverview
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 备份组备份和云盘绑定信息
 */
export interface ApplyDisk {
  /**
   * 备份ID
   */
  BackupId?: string
  /**
   * 云盘ID
   */
  DiskId?: string
}

/**
 * 站点对vpc映射信息
 */
export interface VpcMapping {
  /**
   * 映射规则主键ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 所属容灾策略ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SitePairId?: string
  /**
   * 源端VPC ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceVpc?: string
  /**
   * 源端子网ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceSubnet?: string
  /**
   * 目标端VPC ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetVpc?: string
  /**
   * 目标端子网ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSubnet?: string
  /**
   * 映射状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 生命周期状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifeState?: string
}

/**
 * ReportAgentMetrics请求参数结构体
 */
export type ReportAgentMetricsRequest = null

/**
 * 描述了实例的公网可访问性，声明了实例的公网使用计费模式，最大带宽等
 */
export interface InternetAccessible {
  /**
   * <p>网络计费类型。取值范围：BANDWIDTH_PREPAID（预付费按带宽结算）、TRAFFIC_POSTPAID_BY_HOUR（流量按小时后付费）、BANDWIDTH_POSTPAID_BY_HOUR（带宽按小时后付费）、BANDWIDTH_PACKAGE（带宽包用户）。默认取值：非带宽包用户默认与子机付费类型保持一致。</p>
   */
  InternetChargeType?: string
  /**
   * <p>公网出带宽上限，单位：Mbps。默认值：0Mbps。不同机型带宽上限范围不一致，具体限制详见购买网络带宽。</p>
   */
  InternetMaxBandwidthOut?: number
  /**
   * <p>是否分配公网IP。取值范围：true（表示分配公网IP）/false（表示不分配公网IP）。当公网带宽大于0Mbps时，可自由选择开通与否，默认开通公网IP；当公网带宽为0，则不允许分配公网IP。该参数仅在 RunInstances 接口中作为入参使用。</p>
   */
  PublicIpAssigned?: boolean
  /**
   * <p>网络模式：常规BGP线路：&quot;BGP&quot;、移动:&quot;CMCC&quot;、电信:&quot;CTCC&quot;、联通:&quot;CUCC&quot;。</p><p>枚举值：</p><ul><li>BGP： 常规BGP线路</li><li>CMCC： 移动线路</li><li>CTCC： 电信线路</li><li>CUCC： 联通线路</li></ul>
   */
  InternetServiceProvider?: string
  /**
   * <p>带宽包 ID，计费类型为 BANDWIDTH_PACKAGE 时必传</p>
   */
  BandwidthPackageId?: string
}

/**
 * DescribeProtectedInstances请求参数结构体
 */
export interface DescribeProtectedInstancesRequest {
  /**
   * <p>偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大100</p>
   */
  Limit?: number
  /**
   * <p>排序字段</p><p>枚举值：</p><ul><li>CREATE_TIME： 创建时间</li><li>CreatedTime： 创建时间</li></ul><p>默认值：CREATE_TIME</p>
   */
  OrderField?: string
  /**
   * <p>排序方式</p><p>枚举值：</p><ul><li>ASC： 升序排序</li><li>DESC： 降序排序</li></ul><p>默认值：DESC</p>
   */
  Order?: string
  /**
   * <p>过滤条件。支持: instance-id, agent-status</p>
   */
  Filters?: Array<FilterModel>
}

/**
 * DescribeDisasterRecoverySitePairsDeniedActions请求参数结构体
 */
export interface DescribeDisasterRecoverySitePairsDeniedActionsRequest {
  /**
   * 要查询的容灾策略ID列表，单个ID格式为 sitepair-xxxxxxxx
   */
  SitePairIds: Array<string>
}

/**
 * DescribeCommonBackupPoints返回参数结构体
 */
export interface DescribeCommonBackupPointsResponse {
  /**
   * 符合条件的总数量。
   */
  TotalCount?: number
  /**
   * 共同备份点详情。
   */
  CommonBackupPointSet?: Array<CommonBackupPoint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述了实例的计费模式
 */
export interface InstanceChargePrepaid {
  /**
   * 购买实例的时长，单位：月。取值范围：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 36。
   */
  Period: number
  /**
   * 自动续费标识。取值范围：NOTIFY_AND_AUTO_RENEW（通知过期且自动续费）、NOTIFY_AND_MANUAL_RENEW（通知过期不自动续费）、DISABLE_NOTIFY_AND_MANUAL_RENEW（不通知过期不自动续费）。
   */
  RenewFlag?: string
}

/**
 * DescribePriceCreateCopyPairs返回参数结构体
 */
export interface DescribePriceCreateCopyPairsResponse {
  /**
   * 复制对价格列表，与入参一一对应
   */
  CopyPairPrices?: Array<CopyPairPrice>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
