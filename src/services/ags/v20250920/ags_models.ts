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
 * DeleteSessionSpace返回参数结构体
 */
export interface DeleteSessionSpaceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 已购买GPU资源详细信息
 */
export interface GPUResource {
  /**
   * <p>GPU 资源 ID，与沙箱 InstanceId、底层 VM ID 不同。</p>
   */
  ResourceId?: string
  /**
   * <p>所属 GPU 资源组 ID。</p>
   */
  ResourceGroupId?: string
  /**
   * <p>GPU资源状态，大小写敏感：Delivering（准备中）、Active（已生效）、Isolated（已隔离）、Destroying（释放中）。不返回 Destroyed 和补偿完成的 Failed。</p>
   */
  State?: string
  /**
   * <p>占用状态，大小写敏感：Idle（可领取）、Allocating（领取中）、InUse（使用中）、Returning（归还中）、Unavailable（暂不可用）。不能根据 InstanceId 是否存在判断是否空闲。</p>
   */
  AllocationState?: string
  /**
   * <p>已绑定的最终 AGS 沙箱实例 ID；尚未绑定或未占用时可能不返回。</p>
   */
  InstanceId?: string
  /**
   * <p>生效时间，未生效时可能不返回。</p>
   */
  ActiveAt?: string
  /**
   * <p>到期时间，未生效时可能不返回。</p>
   */
  ExpireAt?: string
  /**
   * <p>续费标记：0 不自动续费，1 自动续费，2 不再续费。</p>
   */
  RenewFlag?: number
  /**
   * <p>安全的状态原因标识；空串表示无额外原因，PhysicalUnavailable 表示物理状态不可用，BindingPending 表示绑定身份尚待确认。未知值应作状态确认中处理。</p>
   */
  StatusReason?: string
}

/**
 * Deployment 对 Sandbox Instance 的亲和配置。
 */
export interface AffinityConfiguration {
  /**
   * <p>Affinity 模式。</p><p>枚举值：</p><ul><li>BEST_EFFORT：优先复用原 Instance，不可用时允许改选。</li><li>STRICT：只复用原 Instance，不可用时失败且不改选。</li><li>EXCLUSIVE：一个 Affinity ID 独占一个 Instance，不能迁移。</li></ul><p>缺失或空字符串表示关闭 Affinity。</p>
   */
  Mode?: string
  /**
   * <p>请求和响应使用的 Affinity Header 名称。必须符合 HTTP field-name token 语法，长度为 1..128 个 ASCII 字节，且不能使用平台保留 Header。</p>
   */
  HeaderName?: string
}

/**
 * 镜像仓库配置
 */
export interface ImageRegistryConfig {
  /**
   * <p>registry 凭证资源 ID，作为唯一 credential 字段</p>
   */
  CredentialId?: string
  /**
   * <p>registry 只能通过用户 VPC 访问时传入</p>
   */
  NetworkConfig?: ImageRegistryNetworkConfig
}

/**
 * ApproveRegistryRecord请求参数结构体
 */
export interface ApproveRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Version ID。</p>
   */
  VersionId: string
  /**
   * <p>动作留言；非空。</p>
   */
  Comment: string
}

/**
 * AppendEvent返回参数结构体
 */
export interface AppendEventResponse {
  /**
   * <p>事件信息。</p>
   */
  Event?: EventInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRegistryRecord返回参数结构体
 */
export interface DescribeRegistryRecordResponse {
  /**
   * <p>Record 元数据和全部 Label。</p>
   */
  Record?: CloudRecord
  /**
   * <p>根据 VersionId / Label 解析得到的完整 Version。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: CloudRecordVersion
  /**
   * <p>解析方式：DEFAULT_STABLE / LABEL / VERSION_ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResolvedBy?: string
  /**
   * <p>通过 Label 解析（ResolvedBy=LABEL 或 DEFAULT_STABLE）时返回该 Label 名称，例如 stable。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResolvedLabel?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源状态计数；四项之和为组内 TotalCount，不含已销毁和补偿完成的失败资源。
 */
export interface GPUResourceStateCount {
  /**
   * <p>准备中的资源数量，单位台。</p>
   */
  Delivering?: number
  /**
   * <p>已生效的资源数量，单位台；不等于当前可领取数量。</p>
   */
  Active?: number
  /**
   * <p>已隔离的资源数量，单位台。</p>
   */
  Isolated?: number
  /**
   * <p>正在释放的资源数量，单位台。</p>
   */
  Destroying?: number
}

/**
 * DescribeQuotaOverview请求参数结构体
 */
export interface DescribeQuotaOverviewRequest {
  /**
   * <p>分页偏移量，从 0 开始，默认值为 0，必须大于等于 0。</p><p>单位：偏移量</p>
   */
  Offset?: number
  /**
   * <p>每页返回的配额组数量</p><p>单位：个</p>
   */
  Limit?: number
  /**
   * <p>配额组过滤条件</p>
   */
  Filters?: Array<Filter>
}

/**
 * AGENT_SKILLS 内容来源。Type 判别 MANUAL 与 TAR_PACKAGE 两种模式。
 */
export interface CloudSkillSourceInput {
  /**
   * <p>来源类型。MANUAL：直接提交 SKILL.md 文本；TAR_PACKAGE：由服务端签发 COS PUT 预签名 URL，客户端上传后由服务端异步校验。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * <p>SKILL.md 原文；Type=MANUAL 时必填非空；Type=TAR_PACKAGE 时不得提供。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SkillMd?: string
}

/**
 * CreatePreCacheImageTask返回参数结构体
 */
export interface CreatePreCacheImageTaskResponse {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像 Digest</p>
   */
  ImageDigest?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>。</p>
   */
  ImageRegistryType?: string
  /**
   * <p>预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。</p><p>使用此 ID 调用 DescribePreCacheImageTask 查询进度。查询镜像卷时，同时指定 PreCacheType 为 image_volume。</p>
   */
  PreCacheImageId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 沙箱自动重启配置，用于设置最大重启次数、重启计数重置间隔和最大基础退避间隔。各字段均为可选，启动实例时按字段覆盖工具配置；未指定的字段继承工具配置或使用服务默认策略。仅在重启策略允许自动重启时生效。
 */
export interface RestartConfiguration {
  /**
   * <p>业务容器连续异常时允许的最大自动重启次数</p><p>取值范围：[0, 2147483647]</p><p>默认值：5</p><p>0 表示不限次数。启动实例时优先继承工具配置。显式启用自动重启且实例和工具均未设置此项时，默认最多重启 5 次。每次判断是否重启前，若距上次记录的重启时间已达到 StableDurationSeconds，则先将重启计数清零。</p>
   */
  MaxRestarts?: number
  /**
   * <p>自动重启计数的重置间隔</p><p>取值范围：[1, 2147483647]</p><p>单位：秒</p><p>判断是否重启时，若距上次记录的重启时间已达到该间隔，则先将重启计数清零。此间隔按经过的时间计算，不要求期间每次探测都成功。实例和工具均未设置时，使用运行节点的配置。</p>
   */
  StableDurationSeconds?: number
  /**
   * <p>连续自动重启时基础退避间隔的上限</p><p>取值范围：[1, 2147483647]</p><p>单位：秒</p><p>该上限在加入随机抖动前生效，实际等待时间可能超过该值。初始退避间隔由运行节点配置决定，不受该上限限制。首次重启前若没有历史重启记录，无需等待退避间隔。实例和工具均未设置时，使用运行节点的配置。</p>
   */
  MaxIntervalSeconds?: number
}

/**
 * 主账号资源信息
 */
export interface QuotaResourceInfo {
  /**
   * <p>沙箱工具配额或当前用量</p><p>单位：个</p>
   */
  SandboxTools?: number
  /**
   * <p>沙箱实例配额或当前用量</p><p>单位：个</p>
   */
  SandboxInstances?: number
  /**
   * <p>暂停实例配额或当前用量</p><p>单位：个</p>
   */
  PausedInstances?: number
  /**
   * <p>暂停实例配额或当前用量。目前只在主账号中返回</p><p>单位：核</p>
   */
  CPUCores?: number
  /**
   * <p>内存配额或当前用量</p><p>单位：GiB</p>
   */
  MemoryGiB?: number
  /**
   * <p>最大镜像预热并发处理数量</p><p>单位：个</p>
   */
  PreCacheImageConcurrency?: number
}

/**
 * CFS 存储模板；PathPattern 表达派生规则
 */
export interface CfsSpec {
  /**
   * <p>CFS 或 Agent CFS 文件系统 ID。</p><p>参数格式：以 cfs- 开头。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSystemId: string
  /**
   * <p>CFS 文件系统内的路径模板。</p><p>参数格式：支持 ${reuse_key} 变量，派生时替换为实际复用键。</p><p>入参限制：新建存储模板时必须包含 ${reuse_key}。</p><p>历史固定路径模板仍兼容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PathPattern: string
}

/**
 * CreateVolume请求参数结构体
 */
export interface CreateVolumeRequest {
  /**
   * <p>数据卷名称</p>
   */
  VolumeName: string
  /**
   * <p>访问模式：ReadWriteOnce、ReadWriteMany 或 ReadOnlyMany</p><p>枚举值：</p><ul><li>ReadWriteOnce： 单实例独占读写</li><li>ReadWriteMany： 多实例共享读写</li><li>ReadOnlyMany： 多实例共享只读</li></ul>
   */
  AccessMode: string
  /**
   * <p>存储类型，例如 Cos、Cfs、AgentBucket；StorageSpec 或 Storage 中对应类型的字段必须与该值一致；Volume 必填，模板派生 Volume 从 VolumeTemplate 继承</p><p>枚举值：</p><ul><li>Cos： 使用 Cos 作为 Volume 存储后端</li><li>Cfs： 使用 Cfs 作为存储后端</li></ul>
   */
  StorageType: string
  /**
   * <p>Volume 的真实存储信息</p>
   */
  Storage: Storage
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>幂等 Token，最长 64 字符</p>
   */
  ClientToken?: string
  /**
   * <p>访问底层存储使用的角色 ARN （暂未使用，目前使用沙箱工具的角色ARN）</p>
   */
  StorageRoleArn?: string
}

/**
 * DeletePreCacheImageCleanupPolicy返回参数结构体
 */
export interface DeletePreCacheImageCleanupPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeSandboxInstance请求参数结构体
 */
export interface ResumeSandboxInstanceRequest {
  /**
   * <p>沙箱实例ID</p>
   */
  InstanceId: string
  /**
   * <p>超时时间，超过这个时间就自动回收实例。支持格式：5m、300s、1h 等，默认 5m。最小 30s，最大 24h</p>
   */
  Timeout?: string
}

/**
 * UpdatePreCacheImageCleanupPolicy请求参数结构体
 */
export interface UpdatePreCacheImageCleanupPolicyRequest {
  /**
   * <p>清理策略ID</p>
   */
  CleanupPolicyId: string
  /**
   * <p>清理策略名</p>
   */
  Name?: string
  /**
   * <p>镜像仓库地址</p><p>入参限制：精准匹配，不传或空串表示不限，最多 255 字符</p>
   */
  RegistryHost?: string
  /**
   * <p>镜像仓库名</p><p>入参限制：正则匹配，最多 256 字符，编译后指令数不超过 128，账号全部启用策略合计不超过 1280。不传或空串表示全部 Repo。</p>
   */
  RepoPattern?: string
  /**
   * <p>闲置过期时间</p><p>参数格式：正数 m/h/d</p>
   */
  IdleTTL?: string
  /**
   * <p>策略启用配置</p><p>枚举值：</p><ul><li>true： 启用策略</li><li>false： 禁用策略</li></ul><p>默认值：true</p>
   */
  Enabled?: boolean
}

/**
 * ModifySessionSpace返回参数结构体
 */
export interface ModifySessionSpaceResponse {
  /**
   * <p>修改后的会话空间信息。</p>
   */
  SessionSpace?: SessionSpaceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePreCacheImageTask请求参数结构体
 */
export interface DescribePreCacheImageTaskRequest {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code> 。</p><p>枚举值：</p><ul><li>enterprise： tcr 企业容器镜像服务</li><li>personal： ccr 个人容器镜像服务</li></ul>
   */
  ImageRegistryType?: string
  /**
   * <p>镜像 Digest</p>
   */
  ImageDigest?: string
  /**
   * <p>预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。</p><p>查询镜像卷时须指定 PreCacheType 为 image_volume。按 ID 查询时不可同时传入 Image、ImageDigest、ImageRegistryType、Scopes 或 ImageRegistryConfig。</p>
   */
  PreCacheImageId?: string
  /**
   * <p>镜像预热类型</p><p>枚举值：</p><ul><li>image： 镜像预热</li><li>image_volume： 镜像卷预热</li></ul><p>默认值：image</p>
   */
  PreCacheType?: string
}

/**
 * 资产版本支持的 Harness 引擎与具体版本。HarnessEngine 和 HarnessEngineVersion 原样使用 DescribeHarnessEngineList 返回的选项，两个字段共同确定兼容性。
 */
export interface HarnessVersionReference {
  /**
   * <p>Harness 引擎标识，原样使用 DescribeHarnessEngineList 返回的 HarnessEngine，例如 pi。</p><p>参数格式：必填，1 至 128 字符，区分大小写，不含空白、通配符或范围表达式。与同一对象的 HarnessEngineVersion 共同标识支持的版本。</p>
   */
  HarnessEngine: string
  /**
   * <p>Harness 引擎的具体版本，原样使用 DescribeHarnessEngineList 返回的 HarnessEngineVersion，例如 1.3.0。</p><p>参数格式：必填，1 至 128 字符，区分大小写，不含空白、通配符或版本范围。必须与同一个对象的 HarnessEngine 精确匹配；不能只比较版本号，也不自行拼接标识。</p>
   */
  HarnessEngineVersion: string
}

/**
 * 已购买 GPU 资源组的固定规格及展示元数据。
 */
export interface GPUResourceGroupSpec {
  /**
   * <p>GPU 类型标识，例如 5090d。</p>
   */
  GPUType?: string
  /**
   * <p>GPU 类型展示名称；为空时使用 GPUType 展示。</p>
   */
  GPUTypeAlias?: string
  /**
   * <p>单台实例全部 GPU 的总显存，单位 GiB；不需要再乘 GPUNum。0 表示展示元数据未维护。</p>
   */
  GPUMemoryGiB?: number
  /**
   * <p>单台实例 CPU 核数。</p>
   */
  CPU?: number
  /**
   * <p>单台实例主机内存，单位 GiB；不是 GPU 显存。</p>
   */
  Memory?: number
  /**
   * <p>单台实例的 GPU 卡数。</p>
   */
  GPUNum?: number
}

/**
 * Registry Record 对象。Record 只保存元数据；协议描述符与内容状态请通过 Version 相关接口获取。
 */
export interface CloudRecord {
  /**
   * <p>Record ID；格式 <code>rec-</code> + 8 位小写字母/数字。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId: string
  /**
   * <p>所属 Registry ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryId: string
  /**
   * <p>Record 名称；同一 Registry 内可重复。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>描述。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
  /**
   * <p>协议描述符类型；创建后不可变。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescriptorType: string
  /**
   * <p>生命周期状态。ACTIVE：可用；DELETED：软删除墓碑，不再参与常规查询、下发或版本配额。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LifecycleStatus: string
  /**
   * <p>创建时间，ISO 8601 UTC。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * <p>最近一次更新时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
  /**
   * <p>所属租户 AppId。</p><p>普通模式返回，MARKETPLACE 模式不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>创建者主账号 UIN。</p><p>普通模式返回，MARKETPLACE 模式不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>创建者子账号 UIN；主账号直接创建时为空。</p><p>普通模式返回，MARKETPLACE 模式不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorSubAccountUin?: string
  /**
   * <p>Record 下未删除 Version 数量。</p><p>MARKETPLACE 模式仅统计市场可读版本。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionCount?: number
  /**
   * <p>Record 下所有 Label Name（含未绑定 Label），包括系统 Label（stable / latest）和自定义 Label。仅名称，不含 VersionId、更新时间或操作者。</p><p>MARKETPLACE 模式仅统计市场可读版本。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelSet?: Array<string>
}

/**
 * DescribeDeployment返回参数结构体
 */
export interface DescribeDeploymentResponse {
  /**
   * <p>完整 Deployment。</p>
   */
  Deployment?: Deployment
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RejectRegistryRecord返回参数结构体
 */
export interface RejectRegistryRecordResponse {
  /**
   * <p>更新后的 Version。</p>
   */
  Version?: CloudRecordVersion
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SecurityContext 包含将应用于容器的安全配置。
 */
export interface SecurityContext {
  /**
   * <p>是否开启特权</p><p>默认值：true</p>
   */
  Privileged?: boolean
  /**
   * <p>Capabilities 指的是可以添加到正在运行的容器中或从中移除的 POSIX capabilities。</p>
   */
  Capabilities?: Capabilities
}

/**
 * 腾讯云自定义标签。
 */
export interface CloudTag {
  /**
   * <p>自定义标签键；不可使用 qcs:、project 或项目预留前缀，且不可包含首尾空格。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * <p>自定义标签值，不可包含首尾空格。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value: string
}

/**
 * 沙箱自定义 dns 配置
 */
export interface DNSConfig {
  /**
   * <p>DNS 服务器地址</p><p>参数格式：需要有效 IP 地址</p><p>默认值：10.0.0.1</p>
   */
  Servers: Array<string>
  /**
   * <p>搜索域(对应 resolv.conf 的 search 指令)</p>
   */
  Searches?: Array<string>
  /**
   * <p>配置项(对应  resolv.conf 选项)</p>
   */
  Options?: Array<string>
}

/**
 * ModifyDeployment请求参数结构体
 */
export interface ModifyDeploymentRequest {
  /**
   * <p>待修改的 Deployment ID。</p>
   */
  DeploymentId: string
  /**
   * <p>完整替换伸缩配置；提供时必须包含全部三个成员。</p>
   */
  ScalingConfiguration?: ScalingConfiguration
  /**
   * <p>完整替换生命周期配置；提供时必须包含全部两个成员。</p>
   */
  LifecycleConfiguration?: LifecycleConfiguration
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
}

/**
 * DescribeRegistryRecordList请求参数结构体
 */
export interface DescribeRegistryRecordListRequest {
  /**
   * <p>RegistryId 必填。大写常量 MARKETPLACE 表示服务端主 YAML marketplace.registry_ids 配置的工具市场；真实 reg-xxx 表示具体 Registry。省略、空字符串、null 或其他大小写均拒绝。市场读取要求已认证身份，只返回配置来源内未删除、已审批的可读版本，文件还须 READY 和有效制品；不回退私有目录。</p>
   */
  RegistryId: string
  /**
   * <p>分页起始偏移，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>分页条数，默认 20，最大 100。</p>
   */
  Limit?: number
  /**
   * <p>过滤条件。支持 Filter.Name：<code>name</code>/<code>search</code>（按 Record Name 模糊搜索）；其他名称返回 <code>InvalidParameter.Filters.Name</code>。</p>
   */
  Filters?: Array<CloudFilter>
}

/**
 * Registry 对象。包含注册中心的基本信息与 Record 计数。
 */
export interface CloudRegistry {
  /**
   * <p>Registry ID；格式 <code>reg-</code> + 8 位小写字母/数字。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryId: string
  /**
   * <p>Registry 同一 AppId + Region 唯一名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>描述。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description: string
  /**
   * <p>审批模式；AUTO 自动通过，MANUAL 需人工审批；创建时确定，不可修改。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApprovalMode: string
  /**
   * <p>Registry 所在腾讯云地域，如 <code>ap-guangzhou</code>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region: string
  /**
   * <p>Registry 状态。ACTIVE / ARCHIVED。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * <p>创建时间，ISO 8601 UTC，如 <code>2026-08-11T10:00:00Z</code>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * <p>最近一次更新时间，ISO 8601 UTC。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime: string
  /**
   * <p>Registry 下 Record 总数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordCount: number
  /**
   * <p>权威读取的腾讯云自定义标签，按 Key、Value 稳定排序；无标签时固定返回空数组，不返回 null。</p>
   */
  Tags: Array<CloudTag>
  /**
   * <p>Stable Label 已绑定的 Record 数量。Approved Version 数量和可对外消费的 Record 数量已不再等价。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishedRecordCount?: number
  /**
   * <p>所属租户 AppId。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>创建者主账号 UIN。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>创建者子账号 UIN；主账号直接创建时为空字符串。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorSubAccountUin?: string
}

/**
 * 沙箱快照
 */
export interface SandboxSnapshot {
  /**
   * <p>沙箱快照 ID</p>
   */
  SnapshotId?: string
  /**
   * <p>沙箱快照名称</p>
   */
  SnapshotName?: string
  /**
   * <p>源沙箱实例 ID，沙箱快照由其派生</p>
   */
  SourceInstanceId?: string
  /**
   * <p>制作快照时是否包含内存状态</p>
   */
  MemoryIncluded?: boolean
  /**
   * <p>沙箱快照状态</p><p>枚举值：</p><ul><li>ACTIVE： 可用</li><li>DELETING： 删除中</li><li>DELETED： 已删除</li></ul>
   */
  Status?: string
  /**
   * <p>用于说明沙箱快照处于该状态的原因</p>
   */
  StatusReason?: string
  /**
   * <p>云资源标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>创建时间</p><p>参数格式：ISO8601</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：ISO8601</p>
   */
  UpdateTime?: string
}

/**
 * UpdateRegistry返回参数结构体
 */
export interface UpdateRegistryResponse {
  /**
   * <p>更新后的 Registry 详情。</p>
   */
  Registry?: CloudRegistry
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApproveRegistryRecord返回参数结构体
 */
export interface ApproveRegistryRecordResponse {
  /**
   * <p>更新后的 Version。</p>
   */
  Version?: CloudRecordVersion
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSession请求参数结构体
 */
export interface DeleteSessionRequest {
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>用户 ID。可通过调用方业务系统接口获取。</p>
   */
  UserId: string
  /**
   * <p>会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。</p>
   */
  SessionId: string
  /**
   * <p>Agent ID。可选。</p>
   * @deprecated
   */
  AgentId?: string
}

/**
 * ResumeSandboxInstance返回参数结构体
 */
export interface ResumeSandboxInstanceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AcquireSandboxInstanceToken请求参数结构体
 */
export interface AcquireSandboxInstanceTokenRequest {
  /**
   * <p>沙箱实例ID，生成的访问Token将仅可用于访问此沙箱实例</p>
   */
  InstanceId: string
}

/**
 * ModifyGPUResourceGroup返回参数结构体
 */
export interface ModifyGPUResourceGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Record 的版本信息，包含不可变描述符、来源配置与审批状态。DescribeRegistryRecordVersionList 另返回所属 Record 当前的 Name、Description、DescriptorType 展示投影；这些展示字段不属于版本快照，其他接口可不返回。
 */
export interface CloudRecordVersion {
  /**
   * <p>Version ID；格式 <code>rv-</code> + 8 位小写字母/数字。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * <p>所属 Record ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: string
  /**
   * <p>Version 递增序号（1 起）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Revision?: number
  /**
   * <p>Version 状态。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>审批模式；创建时锁定，后续变更 Registry 审批模式不影响本 Version。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApprovalMode?: string
  /**
   * <p>所属租户 AppId。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * <p>创建者主账号 UIN。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * <p>创建时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>最近一次更新时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>Version 别名（可选）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionName?: string
  /**
   * <p>协议描述符对象。（JSON 字符串形式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Descriptors?: string
  /**
   * <p>内容来源。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceType?: string
  /**
   * <p>规范化来源配置对象。（JSON 字符串形式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceConfig?: string
  /**
   * <p>内容状态。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentStatus?: string
  /**
   * <p>READY 内容 SHA-256。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentSHA256?: string
  /**
   * <p>READY 内容字节数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentSizeBytes?: number
  /**
   * <p>配置内容规范化后的 SHA-256（用于幂等去重）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigSHA256?: string
  /**
   * <p>创建者子账号 UIN。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorSubAccountUin?: string
  /**
   * <p>Version 历次审批动作。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApprovalActions?: Array<CloudVersionApprovalAction>
  /**
   * <p>文件内容就绪时间，UTC RFC3339 格式。</p><p>仅 TAR_PACKAGE 或 FILE 来源且 ContentStatus=READY 的版本返回；其他来源或未就绪文件为空。Skill 沿用现有 TAR 内容校验机制，Plugin 仅确认文件大小和完整性。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentReadyTime?: string
  /**
   * <p>本次 Version 的变更原因，最大 4096 字符；不可修改。Revision 1 或未填写时返回空字符串。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeLog?: string
  /**
   * <p>当前绑定该 Version 的 Label Name 列表（例如 stable / latest 或自定义 Label 名称）。未绑定 Label 不在此返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelSet?: Array<string>
  /**
   * <p>该资产版本支持的 Harness 引擎与具体版本对象列表。</p><p>参数格式：元素为 HarnessVersionReference，包含必填的 HarnessEngine 和 HarnessEngineVersion，原样使用 DescribeHarnessEngineList 返回值；每个字段 1 至 128 字符，最多 128 项，按二元组区分大小写去重。不使用拼接标识、通配符或版本范围。</p><p>默认值：[]</p><p>随版本创建，不继承。省略或空列表表示未声明，不代表支持所有 Harness。旧字符串快照按未声明返回 []，不推断引擎，不匹配兼容筛选。supported_harness_engine 和 supported_harness_version 必须同时传入并精确匹配同一个对象；Managed Harness 按目标引擎与版本二元组校验。</p>
   */
  SupportedHarnessVersions?: Array<HarnessVersionReference>
  /**
   * <p>版本元数据的 Name/Value 对象数组。</p><p>参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。</p><p>默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.&lt;key&gt; 按完整小写名称精确筛选，规则不变。</p>
   */
  Metadata?: Array<MetadataEntry>
  /**
   * <p>所属 Record 当前的名称。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，用于卡片展示。</p><p>展示投影不保存到不可变版本快照；其他返回版本信息的接口可不包含此字段。</p>
   */
  Name?: string
  /**
   * <p>所属 Record 当前的描述。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，允许为空字符串。</p><p>Record 描述更新后，列表查询同步反映新值，包括空字符串；固定 VersionId、Descriptors 和其他版本内容不变。其他返回版本信息的接口可不包含此字段。</p>
   */
  Description?: string
  /**
   * <p>所属 Record 的底层资产类型。仅 DescribeRegistryRecordVersionList 在普通模式和市场模式中返回，用于卡片展示及 descriptor_type 筛选。</p><p>取值包括 MCP、A2A、AGUI、CUSTOM、AGENT_SKILLS 和 PLUGIN。不新增 Kind 或 TOOL 类型；此展示投影不保存到版本快照，其他返回版本信息的接口可不包含此字段。</p>
   */
  DescriptorType?: string
}

/**
 * DescribeAPIKeyList返回参数结构体
 */
export interface DescribeAPIKeyListResponse {
  /**
   * API密钥简略信息列表。
   */
  APIKeySet?: Array<APIKeyInfo>
  /**
   * 列表中API密钥数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PreviewRegistryRecord返回参数结构体
 */
export interface PreviewRegistryRecordResponse {
  /**
   * <p>只读元数据预览结果对象（JSON 字符串形式）。字段：StatusCode（远端 HTTP 状态码，必返）、Body（远端响应体截断字符串，必返）、HasUpdate（Boolean，必返；远端内容按 Sync 相同的规范化规则处理后是否与请求 Version 配置不同；Error 非空时固定返回 false，此时不表示远端没有变化）、Error（调用错误信息，可选）。</p>
   */
  PreviewResult?: string
  /**
   * <p>实际预览的 Version ID（由 VersionId / Label 解析得到）。</p>
   */
  ResolvedVersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSession请求参数结构体
 */
export interface CreateSessionRequest {
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>用户 ID。可通过调用方业务系统接口获取。</p>
   */
  UserId: string
  /**
   * <p>Agent ID。可选。</p>
   * @deprecated
   */
  AgentId?: string
  /**
   * <p>会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。</p>
   */
  SessionId?: string
  /**
   * <p>会话标题，最大长度 256 字符。</p>
   */
  Title?: string
  /**
   * <p>初始会话状态。</p>
   */
  State?: SessionState
  /**
   * <p>创建会话时设置的初始元数据，以键值对数组形式表示。每个元素包含 Metadata 名称和对应值。</p><p>入参限制：本参数可选，最多支持 64 项。Name 不能为空或重复，最大长度为 253 字节；Value 最大长度为 1024 字节，允许为空字符串。Metadata 序列化后的总大小不能超过 64 KiB。</p>
   */
  Metadata?: Array<MetadataVar>
}

/**
 * DescribeDeployment请求参数结构体
 */
export interface DescribeDeploymentRequest {
  /**
   * <p>待查询的 Deployment ID。</p>
   */
  DeploymentId: string
}

/**
 * DescribeSandboxSnapshotList请求参数结构体
 */
export interface DescribeSandboxSnapshotListRequest {
  /**
   * <p>待查询的沙箱快照 ID 列表</p>
   */
  SnapshotIds?: Array<string>
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量，与 NextToken 参数互斥</p>
   */
  Offset?: number
  /**
   * <p>返回数量上限</p>
   */
  Limit?: number
  /**
   * <p>分页偏移 token，与 Offset 参数互斥</p>
   */
  NextToken?: string
  /**
   * <p>每次调用返回的最大结果数。如果查询返回的时候有NextToken返回，您可以使用NextToken值获取更多页结果， 当NextToke返回空或者返回的结果数量小于MaxResults时，表示没有更多数据了。允许的最大页面大小为 100。</p>
   */
  MaxResults?: number
}

/**
 * 资源配置
 */
export interface ResourceConfiguration {
  /**
   * <p>cpu 资源量</p>
   */
  CPU?: string
  /**
   * <p>内存资源量</p>
   */
  Memory?: string
  /**
   * <p>自定义磁盘大小</p><p>枚举值：</p><ul><li>1Gi： 1Gi</li><li>5Gi： 5Gi</li><li>10Gi： 10Gi</li><li>20Gi： 20Gi</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Storage?: string
  /**
   * <p>关联的GPU资源组ID</p>
   */
  GPUResourceGroupId?: string
}

/**
 * DescribeSessionSpace返回参数结构体
 */
export interface DescribeSessionSpaceResponse {
  /**
   * <p>查询到的会话空间信息。</p>
   */
  SessionSpace?: SessionSpaceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSandboxTool返回参数结构体
 */
export interface CreateSandboxToolResponse {
  /**
   * <p>创建的沙箱工具 ID</p>
   */
  ToolId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Version 一次审批动作条目。
 */
export interface CloudVersionApprovalAction {
  /**
   * <p>动作 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActionId?: string
  /**
   * <p>动作类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActionType?: string
  /**
   * <p>动作发起者类型。USER 用户；SYSTEM 系统自动通过。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActorType?: string
  /**
   * <p>发起者主账号 UIN。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActorUin?: string
  /**
   * <p>发起者子账号 UIN。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActorSubAccountUin?: string
  /**
   * <p>动作留言。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>发生时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>对应云 API 请求的 RequestId。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestId?: string
}

/**
 * 沙箱工具VPC相关配置
 */
export interface VPCConfig {
  /**
   * <p>VPC子网ID列表</p>
   */
  SubnetIds?: Array<string>
  /**
   * <p>安全组ID列表</p>
   */
  SecurityGroupIds?: Array<string>
}

/**
 * CreateRegistry返回参数结构体
 */
export interface CreateRegistryResponse {
  /**
   * <p>创建成功的 Registry ID。</p>
   */
  RegistryId?: string
  /**
   * <p>Registry 详细信息。</p>
   */
  Registry?: CloudRegistry
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteVolumeTemplate请求参数结构体
 */
export interface DeleteVolumeTemplateRequest {
  /**
   * <p>稳定 VolumeTemplate ID，格式 volt-xxxxxxxx</p>
   */
  VolumeTemplateId?: string
  /**
   * <p>Template 名称 </p><p>和 VolumeTemplateId 二选一</p>
   */
  VolumeTemplateName?: string
}

/**
 * DeleteAPIKey请求参数结构体
 */
export interface DeleteAPIKeyRequest {
  /**
   * 需要删除的API密钥ID
   */
  KeyId: string
}

/**
 * 健康检查探针配置
 */
export interface ProbeConfiguration {
  /**
   * HTTP GET 探测配置
   */
  HttpGet?: HttpGetAction
  /**
   * 健康检查就绪超时
   */
  ReadyTimeoutMs?: number
  /**
   * 健康检查单次探测超时
   */
  ProbeTimeoutMs?: number
  /**
   * 健康检查间隔
   */
  ProbePeriodMs?: number
  /**
   * 健康检查成功阈值
   */
  SuccessThreshold?: number
  /**
   * 健康检查失败阈值
   */
  FailureThreshold?: number
}

/**
 * DescribeAsyncTask返回参数结构体
 */
export interface DescribeAsyncTaskResponse {
  /**
   * <p>任务状态。NOT_FOUND 表示未找到匹配任务，PROCESSING 表示处理中，SUCCEEDED 表示成功，FAILED 表示失败。失败时可查看 AsyncTask.Error。</p>
   */
  TaskStatus?: string
  /**
   * <p>匹配的异步任务信息。TaskStatus 为 NOT_FOUND 时不返回此字段。</p>
   */
  AsyncTask?: AsyncTask
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDeployment请求参数结构体
 */
export interface DeleteDeploymentRequest {
  /**
   * <p>待删除的 Deployment ID。</p>
   */
  DeploymentId: string
}

/**
 * GetSkillPackageUploadURL请求参数结构体
 */
export interface GetSkillPackageUploadURLRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Version ID；格式 <code>rv-</code> + 8 位小写字母/数字。</p>
   */
  VersionId: string
}

/**
 * UpdateSandboxTool请求参数结构体
 */
export interface UpdateSandboxToolRequest {
  /**
   * <p>沙箱工具ID</p>
   */
  ToolId: string
  /**
   * <p>沙箱工具描述，最大长度200字符</p>
   */
  Description?: string
  /**
   * <p>网络配置</p>
   */
  NetworkConfiguration?: NetworkConfiguration
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>沙箱工具自定义配置</p>
   */
  CustomConfiguration?: CustomConfiguration
  /**
   * <p>桌面电脑环境类沙箱配置</p>
   */
  ComputerConfiguration?: ComputerConfiguration
  /**
   * <p>按挂载名称更新沙箱工具已有镜像卷的镜像来源和镜像内目录。</p><p>入参限制：每项须提供已有镜像卷的 Name，以及 StorageSource.Image 中的 Reference 和 ImageRegistryType。同一请求中的 Name 须唯一。Reference 须包含镜像标签或 SHA-256 摘要。</p><p>取值参考：[{&quot;Name&quot;:&quot;runtime&quot;,&quot;StorageSource&quot;:{&quot;Image&quot;:{&quot;Reference&quot;:&quot;ccr.ccs.tencentyun.com/example/runtime:v2&quot;,&quot;ImageRegistryType&quot;:&quot;personal&quot;,&quot;SubPath&quot;:&quot;assets&quot;}}}]</p><p>省略本参数或传空数组时保留原配置。SubPath 省略时保留原目录，传空字符串时使用镜像根目录，传非空路径时使用指定目录。工具沿用原有 MountPath 和 ReadOnly，镜像摘要由服务解析。</p>
   */
  StorageMounts?: Array<StorageMount>
  /**
   *
   */
  LogConfiguration?: LogConfiguration
}

/**
 * SyncRegistryRecord请求参数结构体
 */
export interface SyncRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>可选。指定要同步的目标 Version；与 Label 互斥；均省略时使用 Stable。</p>
   */
  VersionId?: string
  /**
   * <p>可选。指定要同步的目标 Label；与 VersionId 互斥；均省略时使用 Stable。Label 在请求开始时只解析一次。</p>
   */
  Label?: string
  /**
   * <p>可选，最大 4096 字符。若同步创建新 Version，将写入新 Version 的 ChangeLog；省略时保存为空。</p>
   */
  ChangeLog?: string
}

/**
 * DescribeSessionSpaces返回参数结构体
 */
export interface DescribeSessionSpacesResponse {
  /**
   * <p>会话空间列表。</p>
   */
  SessionSpaces?: Array<SessionSpaceInfo>
  /**
   * <p>满足查询条件的会话空间总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRegistryRecordVersionList返回参数结构体
 */
export interface DescribeRegistryRecordVersionListResponse {
  /**
   * <p>筛选和分页后的版本数组。普通模式指定 RecordId 时按 Revision 降序，普通跨 Record 查询与市场查询均按 CreateTime 降序、VersionId 升序。</p><p>市场模式只返回公开字段。支持此版本契约的后端返回 SupportedHarnessVersions 和 Metadata 数组，未设置时返回空数组。Metadata 的每项由字符串 Name 和 Value 组成。无匹配时返回空数组。</p>
   */
  VersionSet?: Array<CloudRecordVersion>
  /**
   * <p>符合条件的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSandboxSnapshot返回参数结构体
 */
export interface DeleteSandboxSnapshotResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVolumeTemplateList返回参数结构体
 */
export interface DescribeVolumeTemplateListResponse {
  /**
   * <p>模板列表</p>
   */
  VolumeTemplateSet?: Array<VolumeTemplate>
  /**
   * <p>符合过滤条件且调用者有权限访问的 VolumeTemplate 总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePreCacheImageCleanupPolicy返回参数结构体
 */
export interface CreatePreCacheImageCleanupPolicyResponse {
  /**
   * <p>清理策略详情</p>
   */
  CleanupPolicy?: PreCacheImageCleanupPolicy
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePreCacheImageList请求参数结构体
 */
export interface DescribePreCacheImageListRequest {
  /**
   * <p>查询过滤条件。支持 pre-cache-image-id、image、image-digest、image-registry-type、status 和 source-type。</p><p>入参限制：最多传入 10 项。仅普通镜像支持 pre-cache-image-repository-id，镜像卷不支持该条件。</p><p>不同条件之间为“且”，同一条件的多个取值之间为“或”。image 按前缀匹配，不传 status 时返回所有状态。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>返回数据列数</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  MaxResults?: number
  /**
   * <p>NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。</p>
   */
  NextToken?: string
  /**
   * <p>默认 false；仅控制是否返回精确总数</p>
   */
  NeedTotalCount?: boolean
  /**
   * <p>返回数量</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>普通分页的起始偏移量</p><p>默认值：0</p><p>取值为非负整数，查询镜像卷时最大为 20000。与 Limit 配合使用，不能与 MaxResults 或 NextToken 同时使用。</p>
   */
  Offset?: number
  /**
   * <p>预热资源类型</p><p>枚举值：</p><ul><li>image： 普通镜像</li><li>image_volume： 镜像卷</li></ul><p>默认值：image</p><p>查询镜像卷时请指定 image_volume。一次仅查询一种资源。</p>
   */
  PreCacheType?: string
}

/**
 * DescribeRegistryRecordVersionList请求参数结构体
 */
export interface DescribeRegistryRecordVersionListRequest {
  /**
   * <p>父 Registry ID，与 RecordId 同时省略或为空字符串时使用市场查询；两者均非空时使用普通查询。</p><p>市场查询仅返回服务端 marketplace.registry_ids 配置来源的未删除资产的 APPROVED 版本；文件还需 READY 且制品可用。普通查询保持 AppID 隔离和原 CAM 权限，即使显式指定官方 Registry 也按普通权限处理。仅一个 ID 非空返回 InvalidParameter。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。市场和普通 Registry 查询均可省略，提供时仅查询该 Record 的版本。</p><p>省略时查询 RegistryId 所选范围内的可读版本。查询各 Record 的稳定版本时显式传 Filters 的 label=stable。</p>
   */
  RecordId?: string
  /**
   * <p>分页起始偏移，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>分页条数，默认 20，最大 100。</p>
   */
  Limit?: number
  /**
   * <p>过滤条件。两种模式默认支持 label、search、descriptor_type、supported_harness_engine、supported_harness_version、metadata. 前缀、status、source_type；record_id 和 version_id 仅支持市场模式。</p><p>同 key 多值 OR，不同 key AND。supported_harness_engine 与 supported_harness_version 必须同时提供，分别对 HarnessEngine 和 HarnessEngineVersion 区分大小写精确匹配，并命中 SupportedHarnessVersions 中同一个对象；禁止跨元素组合，未声明兼容性时不匹配，只提供其中一个返回 InvalidParameter.Filters。search 仅允许单个关键词，匹配 Record 名称或描述；label 匹配当前绑定版本。metadata. 后完整小写文本作为顶层 key，按字符串值精确匹配，不解析嵌套路径。status 支持 PREPARING/PENDING_APPROVAL/APPROVED/REJECTED/CANCELED；source_type 支持 MANUAL/URL_IMPORT/TAR_PACKAGE/FILE。未知或重复 key、空 Values、非法值拒绝。无 Filters 不默认 stable，市场默认浏览显式传 label=stable；筛选不能扩大可读范围。</p>
   */
  Filters?: Array<CloudFilter>
}

/**
 * 变配异步任务详情
 */
export interface AsyncTaskResizeDetails {
  /**
   * <p>是否保留进程内存。当前仅支持 false，恢复后需重新启动业务进程。</p>
   */
  PreserveMemory?: boolean
  /**
   * <p>本次变配前的主容器规格。</p>
   */
  SourceResources?: ResizeResources
  /**
   * <p>本次变配请求指定的主容器目标规格。</p>
   */
  TargetResources?: ResizeResources
}

/**
 * CreateDeployment请求参数结构体
 */
export interface CreateDeploymentRequest {
  /**
   * <p>唯一的 Deployment 名称，必须符合 DNS-1123 命名规范，创建后不可修改。</p>
   */
  DeploymentName: string
  /**
   * <p>用于关联 Sandbox Tool 的标识，格式为 sdt- 加 8 位小写 base36 字符。</p>
   */
  ToolId?: string
  /**
   * <p>伸缩配置；省略的成员由服务端补全默认值。</p>
   */
  ScalingConfiguration?: ScalingConfiguration
  /**
   * <p>空闲生命周期配置；省略的成员由服务端补全默认值。</p>
   */
  LifecycleConfiguration?: LifecycleConfiguration
  /**
   * <p>Affinity 配置；省略或空 Mode 表示不启用。</p>
   */
  AffinityConfiguration?: AffinityConfiguration
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
}

/**
 * Volume 真实存储信息；Cos、Cfs 等类型字段必须且只能设置一个
 */
export interface Storage {
  /**
   * <p>真实 COS 存储来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cos?: CosSource
  /**
   * <p>真实 CFS 存储来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cfs?: CfsSource
  /**
   * <p>AgentCBS 配置</p>
   */
  AgentCbs?: AgentCbsSource
}

/**
 * UpdateVolume返回参数结构体
 */
export interface UpdateVolumeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件存储配置
 */
export interface CfsStorageSource {
  /**
   * CFS资源ID
   */
  FileSystemId?: string
  /**
   * CFS挂载路径
   */
  Path?: string
}

/**
 * CreatePreCacheImageCleanupPolicy请求参数结构体
 */
export interface CreatePreCacheImageCleanupPolicyRequest {
  /**
   * <p>策略名</p>
   */
  Name: string
  /**
   * <p>闲置过期时间</p><p>参数格式：正数 m/h/d</p>
   */
  IdleTTL: string
  /**
   * <p>镜像仓库地址</p><p>入参限制：精准匹配，不传或空串表示不限，最多 255 字符</p>
   */
  RegistryHost?: string
  /**
   * <p>镜像仓库名</p><p>入参限制：正则匹配，最多 256 字符，编译后指令数不超过 128，账号全部启用策略合计不超过 1280；不传或空串表示全部 Repo</p>
   */
  RepoPattern?: string
  /**
   * <p>策略启用配置</p><p>枚举值：</p><ul><li>true： 启用策略</li><li>false： 禁用策略</li></ul><p>默认值：true</p>
   */
  Enabled?: boolean
}

/**
 * CreateVolumeTemplate返回参数结构体
 */
export interface CreateVolumeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 对 VolumeTemplate 的引用
 */
export interface VolumeTemplateRef {
  /**
   * <p>VolumeTemplate 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeTemplateName: string
  /**
   * <p>复用键，可为字面量或 ${metadata.xxx}</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReuseKey?: string
}

/**
 * StopSandboxInstance请求参数结构体
 */
export interface StopSandboxInstanceRequest {
  /**
   * 沙箱实例ID
   */
  InstanceId: string
}

/**
 * GetSkillPackageDownloadURL请求参数结构体
 */
export interface GetSkillPackageDownloadURLRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID；必须 AGENT_SKILLS 且 ContentStatus=READY。</p>
   */
  RecordId: string
  /**
   * <p>可选。指定要下载的 Version；与 Label 互斥；均省略时使用 Stable。</p>
   */
  VersionId?: string
  /**
   * <p>可选。指定要下载的 Label 目标；与 VersionId 互斥；均省略时使用 Stable。</p>
   */
  Label?: string
}

/**
 * DeletePreCacheImageCleanupPolicy请求参数结构体
 */
export interface DeletePreCacheImageCleanupPolicyRequest {
  /**
   * <p>清理策略ID</p>
   */
  CleanupPolicyId: string
}

/**
 * DescribeSandboxToolList返回参数结构体
 */
export interface DescribeSandboxToolListResponse {
  /**
   * 沙箱工具列表
   */
  SandboxToolSet?: Array<SandboxTool>
  /**
   * 符合条件的沙箱工具总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * COS 存储源配置
 */
export interface CosSource {
  /**
   * COS 访问 Endpoint
注意：此字段可能返回 null，表示取不到有效值。
   */
  Endpoint: string
  /**
   * COS Bucket 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketName: string
  /**
   * 已固化的 COS Bucket 路径，不包含模板变量
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketPath: string
}

/**
 * UpdateSandboxInstance请求参数结构体
 */
export interface UpdateSandboxInstanceRequest {
  /**
   * <p>沙箱实例ID</p>
   */
  InstanceId: string
  /**
   * 手动设置实例还需运行多久，如 5m、300s、1h。未传入时保持原设置；传入后从本次设置开始重新计时。仅正在运行、且未设置为永久运行的实例可修改。修改时不会缩短已获得的自动续期时间。
   */
  Timeout?: string
  /**
   * 实例元数据。
   */
  Metadata?: Array<MetadataVar>
}

/**
 * CreateSandboxSnapshot返回参数结构体
 */
export interface CreateSandboxSnapshotResponse {
  /**
   * <p>沙箱快照</p>
   */
  Snapshot?: SandboxSnapshot
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGPUResourceGroups返回参数结构体
 */
export interface DescribeGPUResourceGroupsResponse {
  /**
   * 匹配的资源组列表；无匹配时为 []。
   */
  ResourceGroups?: Array<GPUResourceGroup>
  /**
   * 匹配的资源组总数，分页前计算。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeQuotaOverview返回参数结构体
 */
export interface DescribeQuotaOverviewResponse {
  /**
   * <p>主账号配额上限及全账号当前用量</p>
   */
  AccountQuotaOverview?: AccountQuotaOverview
  /**
   * <p>当前分页下的配额组配额与用量列表。没有数据时返回空数组。</p>
   */
  QuotaGroupSet?: Array<QuotaGroupOverview>
  /**
   * <p>满足过滤条件的配额组总数，不受当前分页大小影响。</p><p>单位：个</p>
   */
  TotalCount?: number
  /**
   * <p>本次查询完成时间，格式为 RFC3339</p>
   */
  DataTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResizeSandboxInstance请求参数结构体
 */
export interface ResizeSandboxInstanceRequest {
  /**
   * <p>待变配的自定义沙箱实例 ID。</p>
   */
  InstanceId: string
  /**
   * <p>主容器的目标规格。需同时指定 CPU 和内存。</p>
   */
  Resources: ResizeResources
  /**
   * <p>是否保留进程内存。当前仅支持传入 false，运行中的实例会重启，进程内存不会保留。</p>
   */
  PreserveMemory: boolean
  /**
   * <p>用于保证请求幂等性的客户端令牌，区分大小写，最长 64 个字符。重试同一请求时请保持令牌和请求参数不变。</p>
   */
  ClientToken?: string
}

/**
 * UpdateSandboxTool返回参数结构体
 */
export interface UpdateSandboxToolResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件内容数据信息
 */
export interface InlineDataInfo {
  /**
   * 媒体类型，最大长度 128 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MimeType?: string
  /**
   * Base64 编码数据，最大长度 8192 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: string
}

/**
 * DescribeRegistryRecord请求参数结构体
 */
export interface DescribeRegistryRecordRequest {
  /**
   * <p>RegistryId 必填。大写常量 MARKETPLACE 表示服务端主 YAML marketplace.registry_ids 配置的工具市场；真实 reg-xxx 表示具体 Registry。省略、空字符串、null 或其他大小写均拒绝。市场读取要求已认证身份，只返回配置来源内未删除、已审批的可读版本，文件还须 READY 和有效制品；不回退私有目录。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Version ID，与 Label 互斥。指定时返回该 Version；均省略时等价于 Label=stable。</p>
   */
  VersionId?: string
  /**
   * <p>Label 名称，与 VersionId 互斥。指定时返回 Label 当前指向的 Version；均省略时等价于 stable。</p>
   */
  Label?: string
}

/**
 * AgentCbs 配置
 */
export interface AgentCbsSpec {
  /**
   * <p>AgentCBS 数据盘容量。</p><p>参数格式：无前导零的正整数加 Gi 后缀。</p><p>入参限制：容量须符合支持的容量档位；新建模板时不得超过账号在当前地域的生效上限。</p>
   */
  Capacity?: string
}

/**
 * CancelRegistryRecord请求参数结构体
 */
export interface CancelRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Version ID。</p>
   */
  VersionId: string
  /**
   * <p>动作留言；非空。</p>
   */
  Comment: string
}

/**
 * 沙箱工具结构体
 */
export interface SandboxTool {
  /**
   * <p>沙箱工具唯一标识符</p>
   */
  ToolId: string
  /**
   * <p>沙箱工具名称，长度 1-50 字符，支持中英文、数字、下划线。同一 AppId 下沙箱工具名称必须唯一</p>
   */
  ToolName?: string
  /**
   * <p>沙箱工具类型，取值：browser（浏览器工具）、code-interpreter（代码解释器工具）、computer（计算机控制工具）、mobile（移动设备工具）</p>
   */
  ToolType?: string
  /**
   * <p>沙箱工具状态，取值：CREATING（创建中）、ACTIVE（可用）、DELETING（删除中）、FAILED（失败）</p>
   */
  Status?: string
  /**
   * <p>沙箱工具描述信息，最大长度 200 字符</p>
   */
  Description?: string
  /**
   * <p>是否常驻沙箱</p>
   */
  Persistent?: boolean
  /**
   * <p>默认超时时间，支持格式：5m、300s、1h 等，不指定则使用系统默认值（5 分钟）。最大 24 小时</p>
   */
  DefaultTimeoutSeconds?: number
  /**
   * <p>网络配置</p>
   */
  NetworkConfiguration?: NetworkConfiguration
  /**
   * <p>标签规格，包含资源标签绑定关系。用于为沙箱工具绑定标签，支持多种资源类型的标签绑定</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>沙箱工具创建时间，格式：ISO8601</p>
   */
  CreateTime?: string
  /**
   * <p>沙箱工具更新时间，格式：ISO8601</p>
   */
  UpdateTime?: string
  /**
   * <p>沙箱工具绑定角色ARN</p>
   */
  RoleArn?: string
  /**
   * <p>沙箱工具中实例存储挂载配置</p>
   */
  StorageMounts?: Array<StorageMount>
  /**
   * <p>沙箱工具自定义配置</p>
   */
  CustomConfiguration?: CustomConfigurationDetail
  /**
   * <p>沙箱工具日志推送相关配置</p>
   */
  LogConfiguration?: LogConfiguration
  /**
   * <p>桌面电脑环境类沙箱配置</p>
   */
  ComputerConfiguration?: ComputerConfiguration
  /**
   * <p>用于说明沙箱工具处于该状态的原因</p>
   */
  StatusReason?: string
}

/**
 * DescribeVolumeList返回参数结构体
 */
export interface DescribeVolumeListResponse {
  /**
   * <p>当前分页中符合过滤条件且调用者有权限访问的数据卷列表。</p><p>按创建时间降序排列；创建时间相同时按数据卷 ID 降序排列。无匹配数据时返回空列表。</p>
   */
  VolumeSet?: Array<Volume>
  /**
   * <p>符合过滤条件且调用者有权限访问的 Volume 总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * API密钥简略信息
 */
export interface APIKeyInfo {
  /**
   * <p>API密钥名称</p>
   */
  Name?: string
  /**
   * <p>API密钥ID</p>
   */
  KeyId?: string
  /**
   * <p>密钥状态。可以为API_KEY_STATUS_ACTIVE，或API_KEY_STATUS_INACTIVE</p>
   */
  Status?: string
  /**
   * <p>隐藏部分字符的API密钥，方便用户辨认</p>
   */
  MaskedKey?: string
  /**
   * <p>API密钥创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>API密钥最后使用时间</p><p>参数格式：遵循RFC3339规范的UTC时间格式，例如2025-09-12T09:05:00Z</p><p>密钥从未使用过时不返回该字段；使用时间异步聚合更新，存在分钟级延迟。</p>
   */
  LastUsedAt?: string
}

/**
 * GetSkillPackageDownloadURL返回参数结构体
 */
export interface GetSkillPackageDownloadURLResponse {
  /**
   * <p>COS GET 预签名 URL；带 response-content-disposition；默认 TTL 5 分钟；bearer 凭证禁止持久化。</p>
   */
  DownloadURL?: string
  /**
   * <p>URL 过期时间。</p>
   */
  ExpireTime?: string
  /**
   * <p>服务端记录的 SHA-256；下载后应本地自检。</p>
   */
  SHA256?: string
  /**
   * <p>解析出的 Version ID（Stable Version）。</p>
   */
  ResolvedVersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSandboxToolList请求参数结构体
 */
export interface DescribeSandboxToolListRequest {
  /**
   * 沙箱工具ID列表，指定要查询的工具。如果为空则查询所有工具。最大支持100个ID
   */
  ToolIds?: Array<string>
  /**
   * 偏移量，默认为0
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100
   */
  Limit?: number
  /**
   * 过滤条件。支持 access-policy-id 按关联的访问策略 ID 反向查询；其他过滤条件沿用沙箱工具列表接口约定。
   */
  Filters?: Array<Filter>
}

/**
 * 挂载存储配置
 */
export interface StorageSource {
  /**
   * <p>对象存储桶配置</p>
   */
  Cos?: CosStorageSource
  /**
   * <p>镜像卷配置</p>
   */
  Image?: ImageStorageSource
  /**
   * <p>文件存储配置</p>
   */
  Cfs?: CfsStorageSource
  /**
   * <p>AgentBucket 存储配置</p>
   */
  AgentBucket?: AgentBucketStorageSource
}

/**
 * DeleteSandboxTool请求参数结构体
 */
export interface DeleteSandboxToolRequest {
  /**
   * 沙箱工具ID
   */
  ToolId: string
}

/**
 * CreateAPIKey请求参数结构体
 */
export interface CreateAPIKeyRequest {
  /**
   * API密钥名称，方便用户记忆
   */
  Name?: string
}

/**
 * DeleteSandboxTool返回参数结构体
 */
export interface DeleteSandboxToolResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateVolumeTemplate请求参数结构体
 */
export interface CreateVolumeTemplateRequest {
  /**
   * <p>volume 模板名称</p>
   */
  VolumeTemplateName: string
  /**
   * <p>访问模式：ReadWriteOnce、ReadWriteMany 或 ReadOnlyMany</p><p>枚举值：</p><ul><li>ReadWriteOnce： 单实例独占读写</li><li>ReadWriteMany： 多实例共享读写</li><li>ReadOnlyMany： 多实例共享只读</li></ul>
   */
  AccessMode: string
  /**
   * <p>回收策略：Retain 或 Delete</p><p>枚举值：</p><ul><li>Retain： 派生出的 Volume 在被沙箱使用后会保留</li><li>Delete： 派生出的 Volume 在沙箱删除后会跟随删除</li></ul>
   */
  ReclaimPolicy: string
  /**
   * <p>模板存储规格；内部类型字段与 StorageType 一致</p>
   */
  StorageSpec: StorageSpec
  /**
   * <p>存储类型，例如 Cos、Cfs、AgentBucket、AgentCBS；StorageSpec 或 Storage 中对应类型的字段必须与该值一致</p>
   */
  StorageType: string
  /**
   * <p>派生 Volume 名称模板，可包含 ${reuse_key}</p>
   */
  VolumeNamePattern?: string
  /**
   * <p>预留容量字段，COS/CFS 不生效</p>
   */
  DefaultCapacity?: string
  /**
   * <p>访问底层存储使用的角色 ARN</p>
   */
  StorageRoleArn?: string
  /**
   * <p>资源标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>幂等 Token，最长 64 字符</p>
   */
  ClientToken?: string
}

/**
 * DeleteSandboxSnapshot请求参数结构体
 */
export interface DeleteSandboxSnapshotRequest {
  /**
   * <p>待删除的沙箱快照 ID</p>
   */
  SnapshotId: string
}

/**
 * CreateRegistryRecord返回参数结构体
 */
export interface CreateRegistryRecordResponse {
  /**
   * <p>新 Record ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: string
  /**
   * <p>新建的 Record 详情。</p>
   */
  Record?: CloudRecord
  /**
   * <p>本次创建的 Revision 1 Version 详情。</p>
   */
  Version?: CloudRecordVersion
  /**
   * <p>文件上传预签名 URL。使用文件上传方式创建 Skill 或 Plugin 版本时返回；Plugin 文件使用 application/octet-stream 上传。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UploadURL?: string
  /**
   * <p>文件上传链接的过期时间，使用文件上传方式创建 Skill 或 Plugin 版本时返回。</p><p>参数格式：ISO 8601 UTC，例如 2026-10-21T15:30:08Z。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>文件版本的内容状态，使用文件上传方式创建 Skill 或 Plugin 版本时返回。创建上传会话后通常为 UPLOADING；文件处理完成后为 READY，失败为 FAILED。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述会话空间的完整信息。会话空间是用户状态、会话和事件的上级资源及隔离边界，同一个会话只能属于一个会话空间。
 */
export interface SessionSpaceInfo {
  /**
   * <p>会话空间唯一标识，由服务端生成，最大长度为 128 个字符。调用方不应自行构造或解析。</p>
   */
  SpaceId?: string
  /**
   * <p>会话空间名称，用于标识会话空间的业务用途，最大长度为 128 个字符。</p>
   */
  Name?: string
  /**
   * <p>会话空间描述，用于说明业务用途和使用范围，最大长度为 512 个字符。为空时该字段可能不返回</p>
   */
  Description?: string
  /**
   * <p>会话空间当前状态。</p><p>枚举值：</p><ul><li>Active： 正常可用</li><li>Deleting： 正在删除</li></ul>
   */
  Status?: string
  /**
   * <p>是否为系统默认会话空间。true 表示默认会话空间，false 表示普通会话空间。默认会话空间不允许删除。</p>
   */
  Default?: boolean
  /**
   * <p>会话空间创建时间，采用 ISO 8601/RFC 3339 格式。</p>
   */
  CreateTime?: string
  /**
   * <p>会话空间最后更新时间，采用 ISO 8601/RFC 3339 格式。</p>
   */
  UpdateTime?: string
}

/**
 * DescribePreCacheImageList返回参数结构体
 */
export interface DescribePreCacheImageListResponse {
  /**
   * <p>镜像预热总数</p>
   */
  TotalCount?: number
  /**
   * <p>镜像预热列表</p>
   */
  PreCacheImageList?: Array<PreCacheImage>
  /**
   * <p>如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。</p>
   */
  NextToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话信息
 */
export interface SessionInfo {
  /**
   * <p>会话 ID。</p>
   */
  SessionId?: string
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId?: string
  /**
   * <p>Session 快照状态</p>
   */
  State?: SessionState
  /**
   * <p>会话元数据，以键值对数组形式表示。每个元素包含 Metadata 名称和对应值，最多支持 64 项。</p>
   */
  Metadata?: Array<MetadataVar>
  /**
   * <p>Agent ID。</p>
   * @deprecated
   */
  AgentId?: string
  /**
   * <p>用户 ID。</p>
   */
  UserId?: string
  /**
   * <p>会话标题。</p>
   */
  Title?: string
  /**
   * <p>事件数量。</p>
   */
  EventCount?: number
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间。</p>
   */
  UpdateTime?: string
}

/**
 * ModifySession请求参数结构体
 */
export interface ModifySessionRequest {
  /**
   * <p>会话所属的 SessionSpace ID。</p>
   */
  SpaceId: string
  /**
   * <p>会话所属的用户 ID。</p>
   */
  UserId: string
  /**
   * <p>待修改的会话 ID。</p>
   */
  SessionId: string
  /**
   * <p>修改后的会话标题。</p><p>入参限制：本参数可选，最大长度为 255 个字符。</p><p>不传表示保持原会话标题不变，传空字符串表示清空会话标题。Title 与 Metadata 至少传入一项。</p>
   */
  Title?: string
  /**
   * <p>修改后的完整会话元数据，以键值对数组形式表示。</p><p>入参限制：本参数可选，最多支持 64 项。Name 不能为空或重复，最大长度为 253 字节；Value 最大长度为 1024 字节，允许为空字符串。Metadata 序列化后的总大小不能超过 64 KiB。</p><p>不传表示保持原 Metadata 不变；传空数组表示清空全部 Metadata；传非空数组表示使用传入内容全量覆盖原 Metadata。Metadata 与 Title 至少传入一项。</p>
   */
  Metadata?: Array<MetadataVar>
}

/**
 * 沙箱自定义配置
 */
export interface CustomConfiguration {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code></p><p>枚举值：</p><ul><li>enterprise： tcr 企业容器镜像服务</li><li>personal： ccr 个人容器镜像服务</li></ul>
   */
  ImageRegistryType?: string
  /**
   * <p>启动命令</p>
   */
  Command?: Array<string>
  /**
   * <p>启动参数</p>
   */
  Args?: Array<string>
  /**
   * <p>环境变量</p>
   */
  Env?: Array<EnvVar>
  /**
   * <p>端口配置</p>
   */
  Ports?: Array<PortConfiguration>
  /**
   * <p>资源配置</p>
   */
  Resources?: ResourceConfiguration
  /**
   * <p>探针配置</p>
   */
  Probe?: ProbeConfiguration
  /**
   * <p>沙箱 DNS 配置</p>
   */
  DNSConfig?: DNSConfig
  /**
   * <p>沙箱安全上下文</p>
   */
  SecurityContext?: SecurityContext
  /**
   * <p>业务容器运行期间的存活探针</p><p>入参限制：仅支持 HTTP GET，必须指定 HttpGet 的路径和端口。</p><p>启动实例时，省略此项会继承工具配置，指定此项会整体替换工具的存活探针。更新工具仅影响后续新启动的实例。重启策略为 Never 时仅保存配置。</p>
   */
  LivenessProbe?: LivenessProbeConfiguration
  /**
   * <p>业务容器重启策略</p><p>枚举值：</p><ul><li>Always： 存活探测连续失败达到阈值时，按重启配置自动重启业务容器。</li><li>Never： 不自动重启业务容器。当前仅保存存活探针配置，不执行业务存活探测。</li></ul><p>启动实例时，实例指定的策略优先，未指定时沿用工具策略。合并后若已指定 LivenessProbe 或 RestartConfig 且未指定策略，按 Always 处理。三项均未设置时沿用原有规则。</p>
   */
  RestartPolicy?: string
  /**
   * <p>业务容器自动重启的次数限制和退避配置</p><p>启动实例时，未指定的字段沿用工具配置。自动重启需要有效的存活探针。重启策略为 Never 时仅保存配置。</p>
   */
  RestartConfig?: RestartConfiguration
}

/**
 * GPU 资源组元数据及统计；资源组是管理集合，期限和续费标记逐台保存。
 */
export interface GPUResourceGroup {
  /**
   * GPU 资源组 ID。
   */
  ResourceGroupId?: string
  /**
   * 资源组名称。
   */
  Name?: string
  /**
   * 资源组固定规格；已下架规格的已购组仍可查询。
   */
  Spec?: GPUResourceGroupSpec
  /**
   * 当前资源统计。
   */
  Statistics?: GPUResourceGroupStatistics
}

/**
 * 日志源配置
 */
export interface LogSources {
  /**
   * <p>需要采集的日志文件路径，必须是 /logs/ 目录下的文件，不支持子目录，最大支持 10 个文件。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Files?: Array<string>
}

/**
 * ModifyGPUResourceGroup请求参数结构体
 */
export interface ModifyGPUResourceGroupRequest {
  /**
   * GPU 资源组 ID，必填、非空，最多 64 字节。
   */
  ResourceGroupId: string
  /**
   * 新的资源组名称；去除首尾空白后不能为空，最多 128 字节，UTF-8 中文通常占 3 字节。
   */
  Name: string
}

/**
 * DescribeRegistry请求参数结构体
 */
export interface DescribeRegistryRequest {
  /**
   * <p>Registry ID。</p>
   */
  RegistryId: string
}

/**
 * DeleteRegistry返回参数结构体
 */
export interface DeleteRegistryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDeployment返回参数结构体
 */
export interface CreateDeploymentResponse {
  /**
   * <p>已创建并完成默认值物化的 Deployment。</p>
   */
  Deployment?: Deployment
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 业务主容器存活探针。仅支持 HTTP GET，配置时必须指定 HttpGet 的路径和端口。配置 LivenessProbe、RestartPolicy 或 RestartConfig 中任一项时，若工具与实例配置合并后的重启策略为 Always（含默认值），必须提供有效的 LivenessProbe。Never 时仅保存探针配置，不执行存活探测。初始延迟、超时、周期以秒计，默认分别为 30、3、10。成功阈值固定为 1，失败阈值默认 3。
 */
export interface LivenessProbeConfiguration {
  /**
   * <p>HTTP GET 探测配置</p>
   */
  HttpGet: HttpGetAction
  /**
   * <p>业务容器开始运行后，首次存活探测前的等待时间</p><p>取值范围：[1, 2147483647]</p><p>单位：秒</p><p>默认值：30</p>
   */
  InitialDelaySeconds?: number
  /**
   * <p>单次 HTTP 存活探测的超时时间</p><p>取值范围：[1, 2147483647]</p><p>单位：秒</p><p>默认值：3</p><p>填写超过 5 秒的值时，实际按 5 秒执行。</p>
   */
  TimeoutSeconds?: number
  /**
   * <p>相邻两次存活探测的时间间隔</p><p>取值范围：[1, 2147483647]</p><p>单位：秒</p><p>默认值：10</p><p>填写小于 10 秒的值时，实际按 10 秒执行。</p>
   */
  PeriodSeconds?: number
  /**
   * <p>判定存活探测成功所需的连续成功次数，仅支持 1</p><p>默认值：1</p>
   */
  SuccessThreshold?: number
  /**
   * <p>判定业务容器存活探测失败所需的连续失败次数</p><p>取值范围：[1, 2147483647]</p><p>默认值：3</p><p>填写 1 或 2 时按 3 次生效。达到阈值后，系统根据重启策略和重启次数上限决定是否重启业务容器。</p>
   */
  FailureThreshold?: number
}

/**
 * DescribeSandboxInstanceList返回参数结构体
 */
export interface DescribeSandboxInstanceListResponse {
  /**
   * <p>沙箱实例列表</p>
   */
  InstanceSet?: Array<SandboxInstance>
  /**
   * <p>符合条件的实例总数</p>
   */
  TotalCount?: number
  /**
   * <p>如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。每个分页令牌在 24 小时后过期。</p>
   */
  NextToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 事件信息
 */
export interface EventInfo {
  /**
   * <p>事件 ID。为空时由服务生成。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventId?: string
  /**
   * <p>调用 ID，最大长度 128 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InvocationId?: string
  /**
   * <p>事件作者，最大长度 128 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Author?: string
  /**
   * <p>事件内容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: EventContentInfo
  /**
   * <p>事件动作信息。StateDelta 为 JSON 对象字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Actions?: EventActionsInfo
  /**
   * <p>事件元数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadata?: string
  /**
   * <p>事件扩展信息 JSON 对象字符串，最大长度 8192 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Extensions?: string
  /**
   * <p>错误码，最大长度 128 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCode?: string
  /**
   * <p>错误信息，最大长度 2048 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>事件时间。</p>
   */
  Timestamp?: string
}

/**
 * GetSkillPackageUploadURL返回参数结构体
 */
export interface GetSkillPackageUploadURLResponse {
  /**
   * <p>Version 详情（Revision 不变）。</p>
   */
  Version?: CloudRecordVersion
  /**
   * <p>新的 COS PUT 预签名 URL。</p>
   */
  UploadURL?: string
  /**
   * <p>重试后的内容状态。</p>
   */
  ContentStatus?: string
  /**
   * <p>UploadURL 过期时间。</p>
   */
  ExpireTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSessionSpace返回参数结构体
 */
export interface CreateSessionSpaceResponse {
  /**
   * <p>创建成功后的会话空间完整信息。</p><p>接口成功时一定返回；接口失败时返回 Error，不会返回该字段。</p>
   */
  SessionSpace?: SessionSpaceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVolumeTemplate请求参数结构体
 */
export interface UpdateVolumeTemplateRequest {
  /**
   * <p>稳定 VolumeTemplate ID，格式 volt-xxxxxxxx</p>
   */
  VolumeTemplateId?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>默认容量</p>
   */
  DefaultCapacity?: string
  /**
   * <p>Template 名称</p><p>和VolumeTemplateId 二选一</p>
   */
  VolumeTemplateName?: string
}

/**
 * DescribeGPUResources请求参数结构体
 */
export interface DescribeGPUResourcesRequest {
  /**
   * <p>按资源组 ID 过滤，可省略，最多 64 字节。</p>
   */
  ResourceGroupId?: string
  /**
   * <p>按GPU资源 ID 过滤，最多 500 个，每个为非空字符串且最多 64 字节；值之间为 OR，与其他条件为 AND。</p>
   */
  ResourceIds?: Array<string>
  /**
   * <p>按GPU状态过滤，可省略。大小写敏感：Delivering、Active、Isolated、Destroying。</p>
   */
  State?: string
  /**
   * <p>按占用状态过滤，可省略。大小写敏感：Idle、Allocating、InUse、Returning、Unavailable。</p>
   */
  AllocationState?: string
  /**
   * <p>分页偏移量，默认为 0，必须大于等于 0。</p>
   */
  Offset?: number
  /**
   * <p>每页条数，省略或传 0 时取 100；非零取值范围 1–500。</p>
   */
  Limit?: number
}

/**
 * 沙箱工具日志推送CLS相关配置
 */
export interface CLSConfig {
  /**
   * 沙箱工具日志推送所使用的CLS日志主题ID
   */
  TopicId?: string
}

/**
 * UpdateRegistry请求参数结构体
 */
export interface UpdateRegistryRequest {
  /**
   * <p>Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>新的描述；必填；最长 4096。</p>
   */
  Description: string
}

/**
 * 预热镜像自动清理策略
 */
export interface PreCacheImageCleanupPolicy {
  /**
   * <p>自动清理策略ID</p>
   */
  CleanupPolicyId?: string
  /**
   * <p>自动清理策略名</p>
   */
  Name?: string
  /**
   * <p>策略启用配置</p>
   */
  Enabled?: boolean
  /**
   * <p>镜像仓库地址</p><p>精准匹配，空串表示不限域名</p>
   */
  RegistryHost?: string
  /**
   * <p>镜像仓库名</p><p>正则匹配，匹配 命名空间/仓库 完整路径，非锚定子串匹配，语法与 TCR 预热触发器一致；空串表示全部 Repo</p>
   */
  RepoPattern?: string
  /**
   * <p>闲置过期清理时间</p><p>规范化正数时长，例如 7d</p>
   */
  IdleTTL?: string
  /**
   * <p>策略创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>策略最近更新时间</p>
   */
  UpdateTime?: string
}

/**
 * DescribeSessions返回参数结构体
 */
export interface DescribeSessionsResponse {
  /**
   * <p>符合条件的会话总数。</p>
   */
  TotalCount?: number
  /**
   * <p>会话列表。</p>
   */
  Sessions?: Array<SessionInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeploymentList请求参数结构体
 */
export interface DescribeDeploymentListRequest {
  /**
   * <p>分页偏移量，默认 0，必须大于等于 0。</p>
   */
  Offset?: number
  /**
   * <p>分页返回数量，默认 20，范围 1..200。</p>
   */
  Limit?: number
  /**
   * <p>查询过滤条件。</p><p>Filter.Name 枚举值：</p><ul><li>deployment-id：按 DeploymentId 精确匹配</li><li>deployment-name：按 DeploymentName 精确匹配</li><li>deployment-name-like：按 DeploymentName 进行普通文本包含匹配，%、_ 等字符没有通配语义</li><li>tool-id：按 ToolId 精确匹配</li><li>status：按 Deployment 状态精确匹配，支持 ACTIVE、DELETING、DELETE_FAILED</li></ul><p>所有匹配均区分大小写。不同 Filter 之间为 AND，同一 Filter 的 Values 之间为 OR。</p>
   */
  Filters?: Array<Filter>
}

/**
 * DescribeRegistryAuditLogList请求参数结构体
 */
export interface DescribeRegistryAuditLogListRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId?: string
  /**
   * <p>Version ID；仅过滤 Version 维度动作，可选。</p>
   */
  VersionId?: string
  /**
   * <p>Action 精确过滤（如 <code>record.version.create</code>），可选。</p>
   */
  ActionFilter?: string
  /**
   * <p>发起者过滤（主账号 UIN 或子账号 UIN），可选。</p>
   */
  Actor?: string
  /**
   * <p>起始时间；ISO 8601，可选。</p>
   */
  StartTime?: string
  /**
   * <p>结束时间；ISO 8601，可选。</p>
   */
  EndTime?: string
  /**
   * <p>分页起始偏移，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>分页条数，默认 20，最大 100。</p>
   */
  Limit?: number
}

/**
 * DescribeVolumeList请求参数结构体
 */
export interface DescribeVolumeListRequest {
  /**
   * <p>数据卷 ID 精确过滤列表。</p><p>参数格式：数据卷 ID 以 vol- 开头，请使用创建或查询接口返回的完整 ID。</p><p>入参限制：最多 100 个 ID，单个 ID 最长 64 个字符。</p><p>VolumeIds 非空时优先按 ID 查询，VolumeNames 不参与过滤；Filters 仍然生效。</p>
   */
  VolumeIds?: Array<string>
  /**
   * <p>数据卷名称精确过滤列表，名称在当前账号内解析。</p><p>入参限制：最多 100 个名称，单个名称最长 128 个字符。</p><p>仅在 VolumeIds 为空时按名称查询；Filters 仍然生效。</p>
   */
  VolumeNames?: Array<string>
  /**
   * <p>数据卷过滤条件。支持 volume-name（数据卷名称）、status（状态）、volume-template-id（来源存储模板 ID）、tag-key（标签键）、tag-value（标签值）及 tag:标签键（指定标签键的值）。</p><p>入参限制：最多 10 个过滤条件；每个条件的 Name 最长 64 个字符，Values 为 1～10 项，单项最长 256 个字符。status 支持 CREATING、ACTIVE、DELETING、DELETED、FAILED。</p><p>不同过滤名称之间为 AND；同名过滤条件的 Values 合并去重，值之间为 OR。标签过滤对独立数据卷使用自身标签，对模板派生数据卷使用模板标签。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页偏移量，从 0 开始。</p><p>默认值：0</p><p>取值须为非负整数。</p>
   */
  Offset?: number
  /**
   * <p>单次返回的数据卷数量上限。</p><p>取值范围：[1, 100]</p><p>默认值：20</p><p>未传入或传入 0 时按默认值 20 处理。</p>
   */
  Limit?: number
}

/**
 * 用于描述事件中心中的一条事件记录，包含事件标识、所属资源、事件类型、级别、发生时间、原因及业务扩展信息。
 */
export interface EventItem {
  /**
   * <p>事件唯一标识，用于区分事件及识别重复投递。聚合模式下为该聚合结果代表事件的标识。</p>
   */
  EventId?: string
  /**
   * <p>事件来源。</p>
   */
  Source?: string
  /**
   * <p>事件关联的对象类型。</p>
   */
  ObjectType?: string
  /**
   * <p>事件关联的对象 ID。</p>
   */
  ObjectId?: string
  /**
   * <p>事件级别。Normal 表示正常事件，Warning 表示告警事件。</p>
   */
  EventLevel?: string
  /**
   * <p>事件类型。</p>
   */
  EventType?: string
  /**
   * <p>事件原因标识，无原因信息时不返回。例如 Manual 表示通过停止接口主动停止，包括人工、脚本或 SDK 调用，不代表一定由人工操作。</p>
   */
  Reason?: string
  /**
   * <p>事件的说明文本。建议使用 EventType 和 Reason 判断事件类型及原因，不依赖说明文本进行业务判断。</p>
   */
  Message?: string
  /**
   * <p>事件扩展信息，以 JSON 字符串返回。当前 Sandbox 事件包含 ToolId、ToolType，以及可选的 ToolName。调用方需解析 JSON 字符串后读取扩展字段。</p>
   */
  Extensions?: string
  /**
   * <p>事件发生时间，RFC3339 格式。仅 Raw 模式返回。</p>
   */
  OccurredAt?: string
  /**
   * <p>当前查询范围内，该聚合结果包含的去重事件数。仅 Aggregate 模式返回。当前生命周期事件逐条展示，该值为 1。</p>
   */
  Count?: number
  /**
   * <p>当前查询范围内，该聚合结果中最早的事件发生时间，RFC3339 格式。仅 Aggregate 模式返回，不代表该对象历史上的首次事件时间。</p>
   */
  FirstOccurredAt?: string
  /**
   * <p>当前查询范围内，该聚合结果中最近的事件发生时间，RFC3339 格式。仅 Aggregate 模式返回，不代表该对象此后不会再发生事件。</p>
   */
  LastOccurredAt?: string
}

/**
 * PauseSandboxInstance请求参数结构体
 */
export interface PauseSandboxInstanceRequest {
  /**
   * <p>沙箱实例ID</p>
   */
  InstanceId: string
  /**
   * <p>可选。带内存暂停，恢复后保留进程和内存状态。true=带内存；false=仅磁盘；不传=系统默认（当前默认 true，带内存）。</p>
   */
  Memory?: boolean
}

/**
 * RejectRegistryRecord请求参数结构体
 */
export interface RejectRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Version ID。</p>
   */
  VersionId: string
  /**
   * <p>动作留言；非空。</p>
   */
  Comment: string
}

/**
 * 异步任务错误信息
 */
export interface AsyncTaskError {
  /**
   * <p>任务失败的错误码。FailedOperation.ResizeRolledBack 表示变配失败，实例已回退至原规格。</p>
   */
  Code?: string
  /**
   * <p>任务失败的原因，可结合错误码判断是否需要检查实例状态后再重试。</p>
   */
  Message?: string
}

/**
 * COS 存储模板；BucketPathPattern 表达派生规则
 */
export interface CosSpec {
  /**
   * <p>COS 访问域名。</p><p>填写 default 时，系统生成默认访问域名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Endpoint: string
  /**
   * <p>COS 存储桶名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketName: string
  /**
   * <p>COS 存储桶内的路径模板。</p><p>参数格式：支持 ${reuse_key} 变量，派生时替换为实际复用键。</p><p>入参限制：新建存储模板时必须包含 ${reuse_key}。</p><p>历史固定路径模板仍兼容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketPathPattern: string
}

/**
 * DescribeRegistryRecordList返回参数结构体
 */
export interface DescribeRegistryRecordListResponse {
  /**
   * <p>Record 对象数组。</p>
   */
  RecordSet?: Array<CloudRecord>
  /**
   * <p>符合条件的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 审计日志条目。记录 Registry / Record / Version 维度的动作。
 */
export interface CloudAuditLog {
  /**
   * <p>审计日志 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuditLogId: string
  /**
   * <p>所属 Registry ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegistryId: string
  /**
   * <p>动作发起者（主账号 UIN 或子账号 UIN）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Actor: string
  /**
   * <p>Action 名称，等同 X-TC-Action。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Action: string
  /**
   * <p>动作脱敏摘要对象；使用云 API 字段命名，字段随 Action 而变；不包含凭据、预签名 URL 或完整 Descriptor。（JSON 字符串形式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Details: string
  /**
   * <p>动作发生时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime: string
  /**
   * <p>关联 Record ID；仅 Record / Version 相关动作。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordId?: string
  /**
   * <p>关联 Version ID；仅 Version 相关动作。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
}

/**
 * UpdateRegistryRecord请求参数结构体
 */
export interface UpdateRegistryRecordRequest {
  /**
   * <p>Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>Record 描述，可选。Record 更新模式下允许，允许空字符串清空；Version 创建模式禁止。</p>
   */
  Description?: string
  /**
   * <p>新 Version 的展示名，可选。仅 Version 创建模式允许。</p>
   */
  VersionName?: string
  /**
   * <p>新 Version 的变更原因，最大 4096 字符，可选。仅 Version 创建模式允许。</p>
   */
  ChangeLog?: string
  /**
   * <p>Version 创建模式：现有 Record 的 DescriptorType=MCP 时可提交。</p>
   */
  MCPSource?: CloudMCPSourceInput
  /**
   * <p>Version 创建模式：现有 Record 的 DescriptorType=A2A 或 AGUI 时可提交。</p>
   */
  AgentSource?: CloudAgentSourceInput
  /**
   * <p>Version 创建模式：现有 Record 的 DescriptorType=AGENT_SKILLS 时可提交。</p>
   */
  SkillSource?: CloudSkillSourceInput
  /**
   * <p>Version 创建模式：现有 Record 的 DescriptorType=CUSTOM 时可提交，必须是 JSON object 字符串。</p>
   */
  CustomDescriptors?: string
  /**
   * <p>Record 更新模式：Label 变更列表，最多 32 条，同一次请求中 Label Name 不可重复。</p>
   */
  LabelMutations?: Array<CloudRecordLabelMutation>
  /**
   * <p>Skill 或 Plugin 后续版本的文件来源。PLUGIN 可使用 FILE 上传新文件，或使用 VERSION 复用同一 Record 的 READY 制品；Skill 仅通过 VERSION 复用现有文件。与其他内容来源互斥。</p><p>VERSION 只提交 Type、SourceVersionId；Metadata 和 SupportedHarnessVersions 由本次请求单独声明，不继承来源版本。</p>
   */
  FileSource?: CloudFileSourceInput
  /**
   * <p>资产版本支持的 Harness 引擎与具体版本列表。每个元素同时包含 HarnessEngine 和 HarnessEngineVersion，取值原样使用 DescribeHarnessEngineList 返回的选项。</p><p>入参限制：最多 128 个元素；两个字段均必填，长度 1～128，区分大小写，不允许空白、通配符或版本范围。按完整配对去重；不接受字符串数组或 null。</p><p>省略或空数组表示未声明兼容性，不表示兼容全部。仅随新 Version 写入，后续修改需创建新 Version。筛选时 supported_harness_engine 与 supported_harness_version 必须同时传入，并在同一元素中精确匹配。</p>
   */
  SupportedHarnessVersions?: Array<HarnessVersionReference>
  /**
   * <p>版本元数据的 Name/Value 对象数组。</p><p>参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。</p><p>默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.&lt;key&gt; 按完整小写名称精确筛选，规则不变。</p>
   */
  Metadata?: Array<MetadataEntry>
}

/**
 * DeletePreCacheImage返回参数结构体
 */
export interface DeletePreCacheImageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAPIKey返回参数结构体
 */
export interface CreateAPIKeyResponse {
  /**
   * 用户传入的API密钥名称，方便用户记忆
   */
  Name?: string
  /**
   * 生成的API密钥，仅返回此一次，后续无法获取
   */
  APIKey?: string
  /**
   * API密钥ID
   */
  KeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSession请求参数结构体
 */
export interface DescribeSessionRequest {
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>用户 ID。可通过调用方业务系统接口获取。</p>
   */
  UserId: string
  /**
   * <p>会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。</p>
   */
  SessionId: string
  /**
   * <p>Agent ID。可选。</p>
   * @deprecated
   */
  AgentId?: string
  /**
   * <p>返回最近事件数量，默认为 0，最大值为 200。</p>
   */
  NumRecentEvents?: number
  /**
   * <p>事件起始时间，RFC3339 格式，最大长度 64 字符。</p>
   */
  AfterTimestamp?: string
}

/**
 * AcquireDeploymentToken请求参数结构体
 */
export interface AcquireDeploymentTokenRequest {
  /**
   * <p>目标 ACTIVE Deployment 的稳定 ID。</p>
   */
  DeploymentId: string
}

/**
 * 对 Volume 的引用，其中 Name 或 Id 之一必须不为空
 */
export interface VolumeRef {
  /**
   * <p>Volume 名称；服务端在当前认证 AppId 下解析为稳定 VolumeId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeName?: string
  /**
   * <p>稳定 Volume ID，格式 vol-xxxxxxxx</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeId?: string
}

/**
 * DescribeEvents返回参数结构体
 */
export interface DescribeEventsResponse {
  /**
   * <p>事件列表。</p>
   */
  Events?: Array<EventInfo>
  /**
   * <p>符合条件的事件总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeploymentList返回参数结构体
 */
export interface DescribeDeploymentListResponse {
  /**
   * <p>当前页完整 Deployment；无匹配时为空数组。</p>
   */
  DeploymentSet?: Array<Deployment>
  /**
   * <p>应用 Filters 后、分页前的结果总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 组内当前资源统计。可用/占用是额外维度，不能与 StateCounts 相加。
 */
export interface GPUResourceGroupStatistics {
  /**
   * <p>组内当前资源总数，单位台；不含已销毁和补偿完成的失败资源。</p>
   */
  TotalCount?: number
  /**
   * <p>Active、无占用且物理状态当前可领取的资源数量，单位台。</p>
   */
  AvailableCount?: number
  /**
   * <p>仍被占用或绑定的资源数量，含领取中、使用中及归还未完成，单位台。</p>
   */
  AllocatedCount?: number
  /**
   * <p>资源状态计数，四项之和等于本组 TotalCount。</p>
   */
  StateCounts?: GPUResourceStateCount
}

/**
 * DescribeRegistry返回参数结构体
 */
export interface DescribeRegistryResponse {
  /**
   * <p>Registry 详情。</p>
   */
  Registry?: CloudRegistry
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VolumeTemplate 存储规格；Cos、Cfs 等类型字段必须且只能设置一个
 */
export interface StorageSpec {
  /**
   * <p>COS 模板存储规格。</p><p>入参限制：StorageType 为 Cos 时使用，与 Cfs、AgentCbs 互斥。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cos?: CosSpec
  /**
   * <p>CFS 模板存储规格。</p><p>入参限制：StorageType 为 Cfs 时使用，与 Cos、AgentCbs 互斥。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Cfs?: CfsSpec
  /**
   * <p>AgentCBS 模板存储规格。</p><p>入参限制：StorageType 为 AgentCbs 时使用，与 Cos、Cfs 互斥。</p>
   */
  AgentCbs?: AgentCbsSpec
}

/**
 * ModifySessionSpace请求参数结构体
 */
export interface ModifySessionSpaceRequest {
  /**
   * <p>需要修改的会话空间唯一标识。</p>
   */
  SpaceId: string
  /**
   * <p>修改后的会话空间名称。</p>
   */
  Name: string
  /**
   * <p>修改后的会话空间描述。</p>
   */
  Description?: string
}

/**
 * CreateSessionSpace请求参数结构体
 */
export interface CreateSessionSpaceRequest {
  /**
   * <p>会话空间名称，用于标识会话空间的业务用途。</p><p>入参限制：必填；去除首尾空白后不能为空；最大长度为 128 个字符。</p><p>建议名称包含业务和环境信息，便于识别和管理。</p>
   */
  Name: string
  /**
   * <p>会话空间描述，用于补充说明会话空间的业务用途。</p><p>入参限制：选填；最大长度为 512 个字符。</p><p>未传入时创建为空描述。</p>
   */
  Description?: string
  /**
   * <p>创建 SessionSpace 时为资源绑定标签。</p>
   */
  Tags?: Array<Tag>
}

/**
 * DeleteAPIKey返回参数结构体
 */
export interface DeleteAPIKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRegistryList请求参数结构体
 */
export interface DescribeRegistryListRequest {
  /**
   * <p>分页起始偏移，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>分页条数，默认 20，最大 100。</p>
   */
  Limit?: number
  /**
   * <p>过滤条件。Name 支持：<code>name</code>/<code>search</code>（模糊）、<code>archived</code>/<code>status</code>（true/false/all）、<code>tag-key</code> 和 <code>tag:&lt;key&gt;</code>；最多 6 个标签过滤组，每个标签过滤组最多 10 个 Values，同 Key 多值为 OR，不同 Key 为 AND。</p>
   */
  Filters?: Array<CloudFilter>
}

/**
 * OSWorld 内置版本配置
 */
export interface OSWorldConfiguration {
  /**
   * <p>指定内置 OSWorld 版本</p><p>枚举值：</p><ul><li>osworld1： osworld v1</li><li>osworld2： osworld v2</li></ul><p>默认值：osworld1</p>
   */
  Version?: string
}

/**
 * WAA初始化脚本配置
 */
export interface InitScript {
  /**
   * <p>脚本内容类型。可选值为 powershell、python。未配置时默认为 powershell。使用 python 时，镜像需预装 Python 3。</p><p>枚举值：</p><ul><li>powershell： 脚本内容为powershell，不填写即为默认powershell</li><li>python： 脚本内容为python</li></ul>
   */
  Type?: string
  /**
   * <p>UTF-8 编码的脚本正文，最大 32 KiB（32,768 字节），不能包含空字符（NUL）。启动实例时显式传入空字符串 &quot;&quot; 可禁用本次脚本。</p>
   */
  Content?: string
  /**
   * <p>脚本执行的超时时间，单位为秒。取值为 1 至 300 的整数，未配置时默认为 300 秒。</p><p>取值范围：[1, 300]</p><p>单位：秒</p>
   */
  TimeoutSeconds?: number
}

/**
 * 沙箱自定义配置详细信息
 */
export interface CustomConfigurationDetail {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code>。</p><p>枚举值：</p><ul><li>enterprise： TCR 企业容器镜像服务</li><li>personal： CCR 个人容器镜像服务</li></ul>
   */
  ImageRegistryType?: string
  /**
   * <p>镜像 Digest</p>
   */
  ImageDigest?: string
  /**
   * <p>启动命令</p>
   */
  Command?: Array<string>
  /**
   * <p>启动参数</p>
   */
  Args?: Array<string>
  /**
   * <p>环境变量</p>
   */
  Env?: Array<EnvVar>
  /**
   * <p>端口配置</p>
   */
  Ports?: Array<PortConfiguration>
  /**
   * <p>资源配置</p>
   */
  Resources?: ResourceConfiguration
  /**
   * <p>探针配置</p>
   */
  Probe?: ProbeConfiguration
  /**
   * <p>沙箱 DNS 配置</p>
   */
  DNSConfig?: DNSConfig
  /**
   * <p>沙箱安全上下文</p>
   */
  SecurityContext?: SecurityContext
  /**
   * <p>已保存的业务容器 HTTP 存活探针配置</p><p>未声明时省略此字段。重启策略为 Never 时，返回配置不代表正在执行存活探测。</p>
   */
  LivenessProbe?: LivenessProbeConfiguration
  /**
   * <p>已保存的业务容器重启策略</p><p>枚举值：</p><ul><li>Always： 存活探测连续失败达到阈值时，按重启配置自动重启业务容器。</li><li>Never： 不自动重启业务容器。当前仅保存存活探针配置，不执行业务存活探测。</li></ul><p>未声明策略时可省略此字段。</p>
   */
  RestartPolicy?: string
  /**
   * <p>已保存的业务容器自动重启配置</p><p>未指定的子字段不返回。MaxRestarts 为 0 表示重启次数不限。</p>
   */
  RestartConfig?: RestartConfiguration
}

/**
 * DescribePreCacheImageCleanupPolicyList请求参数结构体
 */
export interface DescribePreCacheImageCleanupPolicyListRequest {
  /**
   * <p>策略 ID 列表</p><p>入参限制：最多 100 个，每个 1～64 字符；指定时 Offset、Limit、Filters 不生效，不存在或已删除的 ID 被忽略</p>
   */
  CleanupPolicyIds?: Array<string>
  /**
   * <p>过滤器</p><p>入参限制：Filter={Name:String,Values:String[]}；最多 10 个 Filter，每个 Filter 的 Name 和 Values 必填，Values 最多 10 个、每个最多 255 字符</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移值</p><p>默认值：0</p>
   */
  Offset?: number
  /**
   * <p>返回数量限制</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  Limit?: number
}

/**
 * 自定义沙箱实例需要调整的 CPU 和内存规格配置。
- CPU 配置。例如 2 表示 2 核，2000m 表示 2000 毫核
- 内存配置。例如 4Gi 或 4096Mi
 */
export interface ResizeResources {
  /**
   * <p>沙箱实例主容器的 CPU 规格。可按核或毫核指定，例如 2 和 2000m 均表示 2 核。</p>
   */
  CPU: string
  /**
   * <p>沙箱实例主容器的内存规格。使用 Gi 或 Mi 指定，例如 4Gi 和 4096Mi 均表示 4 GiB。</p>
   */
  Memory: string
}

/**
 * DescribeAPIKeyList请求参数结构体
 */
export type DescribeAPIKeyListRequest = null

/**
 * DeleteRegistry请求参数结构体
 */
export interface DeleteRegistryRequest {
  /**
   * <p>Registry ID。</p>
   */
  RegistryId: string
}

/**
 * 异步任务详情
 */
export interface AsyncTaskDetails {
  /**
   * <p>沙箱实例变配任务详情，包含原规格、目标规格及是否保留内存。</p>
   */
  Resize?: AsyncTaskResizeDetails
}

/**
 * DeleteVolumeTemplate返回参数结构体
 */
export interface DeleteVolumeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteVolume请求参数结构体
 */
export interface DeleteVolumeRequest {
  /**
   * <p>稳定 Volume ID，格式 vol-xxxxxxxx</p>
   */
  VolumeId?: string
  /**
   * <p>volume 名称</p><p> 和 VolumeId 二选一</p>
   */
  VolumeName?: string
}

/**
 * 镜像预热产物
 */
export interface PreCacheImage {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像 Digest</p>
   */
  ImageDigest?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code> 。</p><p>枚举值：</p><ul><li>enterprise： tcr 企业容器镜像服务</li><li>personal： ccr 个人容器镜像服务</li></ul>
   */
  ImageRegistryType?: string
  /**
   * <p>镜像预热状态</p>
   */
  Status?: string
  /**
   * <p>镜像预热创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>镜像预热ID</p>
   */
  PreCacheImageId?: string
  /**
   * <p>镜像预热来源</p><p>枚举值：</p><ul><li>AUTO： Sandbox Tool / Instance 自动预热</li><li>EXPLICIT： 手动预热</li><li>TCR_AUTO： TCR自动预热</li></ul>
   */
  SourceType?: string
  /**
   * <p>镜像预热存储大小</p><p>单位：Byte</p>
   */
  CachedImageSizeBytes?: number
  /**
   * <p>镜像预热完成时间</p>
   */
  ReadyTime?: string
  /**
   * <p>该预热镜像最近一次被沙箱实例使用时间</p>
   */
  LastUsedTime?: string
  /**
   * <p>镜像预热闲置过期清理配置</p>
   */
  IdleTTL?: string
  /**
   * <p>预计镜像预热过期清理时间</p>
   */
  ExpireTime?: string
  /**
   * <p>镜像仓库ID</p>
   */
  PreCacheImageRepositoryId?: string
}

/**
 * DescribeGPUResources返回参数结构体
 */
export interface DescribeGPUResourcesResponse {
  /**
   * <p>GPU 资源列表；每台一条，无匹配时为 []。</p>
   */
  Resources?: Array<GPUResource>
  /**
   * <p>筛选后、分页前的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVolumeTemplate返回参数结构体
 */
export interface UpdateVolumeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Session 快照状态
 */
export interface SessionState {
  /**
   * <p>自定义状态 JSON 对象字符串</p>
   */
  CustomState?: string
}

/**
 * 镜像仓库网络配置
 */
export interface ImageRegistryNetworkConfig {
  /**
   * <p>镜像仓库所在vpc，ImageRegistryNetworkConfig 非空时必填</p>
   */
  VpcId?: string
  /**
   * <p>镜像仓库所在subnet，ImageRegistryNetworkConfig 非空时必填</p>
   */
  SubnetId?: string
  /**
   * <p>可以访问镜像仓库的安全组，ImageRegistryNetworkConfig 非空时必填</p>
   */
  SecurityGroupId?: string
}

/**
 * AgentCbs 配置
 */
export interface AgentCbsSource {
  /**
   * <p>AgentCbs 数据盘容量</p>
   */
  Capacity: string
}

/**
 * 沙箱实例存储挂载配置可选项，用于覆盖沙箱工具的存储配置的部分选项，并提供子路径挂载配置。
 */
export interface MountOption {
  /**
   * 指定沙箱工具中的存储配置名称
   */
  Name?: string
  /**
   * 沙箱实例本地挂载路径（可选），默认继承工具中的存储配置
   */
  MountPath?: string
  /**
   * 沙箱实例存储挂载子路径（可选）
   */
  SubPath?: string
  /**
   * 沙箱实例存储挂载读写权限（可选），默认继承工具存储配置
   */
  ReadOnly?: boolean
}

/**
 * CreateSession返回参数结构体
 */
export interface CreateSessionResponse {
  /**
   * <p>会话信息。</p>
   */
  Session?: SessionInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartSandboxInstance返回参数结构体
 */
export interface StartSandboxInstanceResponse {
  /**
   * <p>创建的沙箱实例完整信息</p>
   */
  Instance?: SandboxInstance
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGPUResourceGroups请求参数结构体
 */
export interface DescribeGPUResourceGroupsRequest {
  /**
   * 过滤条件，最多 10 项，Name 不可重复，每项 Values 为 1–10 个值。不同 Name 为 AND、同一 Values 为 OR。支持 resource-group-id（精确 ID）、resource-group-name（精确名称）、resource-group-name-like（普通文本子串，% 和 _ 不作为通配符）、gpu-type、gpu-num、cpu、memory。ID/GPUType 最多 64 字节，名称最多 128 字节；gpu-num 为正整数字符串，cpu/memory 为正数字符串，单位核/GiB。
   */
  Filters?: Array<Filter>
  /**
   * 分页偏移量，默认为 0，必须大于等于 0。
   */
  Offset?: number
  /**
   * 每页条数，省略或传 0 时取 100；非零取值范围 1–500。
   */
  Limit?: number
}

/**
 * DescribeSessionSpace请求参数结构体
 */
export interface DescribeSessionSpaceRequest {
  /**
   * <p>需要查询的会话空间唯一标识。</p><p>入参限制：必填，不能为空。</p><p>可通过 CreateSessionSpace 或 DescribeSessionSpaces 获取，不应自行构造。</p>
   */
  SpaceId: string
}

/**
 * DescribeGPUResourceSpecs请求参数结构体
 */
export interface DescribeGPUResourceSpecsRequest {
  /**
   * <p>GPU 类型标识，例如 5090d；指定时必须同时提供 CPU、Memory、GPUNum。</p>
   */
  GPUType?: string
  /**
   * <p>CPU 核数，必须为正数；与 GPUType、Memory、GPUNum 同时提供。</p>
   */
  CPU?: number
  /**
   * <p>主机内存 GiB，必须为正数；与 GPUType、CPU、GPUNum 同时提供。</p>
   */
  Memory?: number
  /**
   * <p>单台 GPU 卡数，必须为正整数；与 GPUType、CPU、Memory 同时提供。</p>
   */
  GPUNum?: number
  /**
   * <p>分页偏移量，默认为 0，必须大于等于 0。</p>
   */
  Offset?: number
  /**
   * <p>每页条数，省略或传 0 时取 100；非零取值范围 1–500。</p>
   */
  Limit?: number
}

/**
 * UpdatePreCacheImageCleanupPolicy返回参数结构体
 */
export interface UpdatePreCacheImageCleanupPolicyResponse {
  /**
   * <p>清理策略详情</p>
   */
  CleanupPolicy?: PreCacheImageCleanupPolicy
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分辨率配置
 */
export interface Resolution {
  /**
   * <p>桌面分辨率的宽度，单位为像素。取值范围为 640–4096，含边界。</p><p>单位：像素</p>
   */
  Width?: number
  /**
   * <p>桌面分辨率的高度，单位为像素。取值范围为 480–2160，含边界。</p><p>单位：像素</p>
   */
  Height?: number
}

/**
 * DescribeSandboxInstanceList请求参数结构体
 */
export interface DescribeSandboxInstanceListRequest {
  /**
   * <p>沙箱实例ID列表，指定要查询的实例。如果为空则查询所有实例。最大支持100个ID</p>
   */
  InstanceIds?: Array<string>
  /**
   * <p>沙箱工具ID，指定时查询该沙箱模板下的实例，为空则查询所有沙箱模板的实例</p>
   */
  ToolId?: string
  /**
   * <p>偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为100</p>
   */
  Limit?: number
  /**
   * <p>过滤条件</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>每次调用返回的最大结果数。如果查询返回的时候有NextToken返回，您可以使用NextToken值获取更多页结果， 当NextToke返回空或者返回的结果数量小于MaxResults时，表示没有更多数据了。允许的最大页面大小为 100。</p>
   */
  MaxResults?: number
  /**
   * <p>如果NextToken返回非空字符串 ，表示还有更多可用结果。 NextToken是每个页面唯一的分页令牌。使用返回的令牌再次调用以检索下一页。需要保持所有其他参数不变。每个分页令牌在 24 小时后过期。</p>
   */
  NextToken?: string
  /**
   * <p>是否返回符合当前查询条件的沙箱实例总数，仅在使用 MaxResults/NextToken 分页时生效。设置为 true 时，首次请求（NextToken 为空）计算并返回精确的 TotalCount；后续使用 NextToken 翻页时返回首次请求计算的 TotalCount，分页期间该值保持不变。重新发起不带 NextToken 的请求时将重新计算。使用 NextToken 翻页时，本参数及其他查询参数必须与首次请求保持一致。默认值为 false，此时 TotalCount 返回 0。</p>
   */
  NeedTotalCount?: boolean
}

/**
 * 沙箱网络配置
 */
export interface NetworkConfiguration {
  /**
   * 网络模式（当前支持 PUBLIC, VPC, SANDBOX）
   */
  NetworkMode: string
  /**
   * VPC网络相关配置
   */
  VpcConfig?: VPCConfig
}

/**
 * DescribeGPUResourceSpecs返回参数结构体
 */
export interface DescribeGPUResourceSpecsResponse {
  /**
   * <p>可售规格与额度列表；无可售规格时为 []。</p>
   */
  GPUResourceSpecSet?: Array<GPUResourceSpec>
  /**
   * <p>筛选后、分页前的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent Record 内容来源。Type 判别 MANUAL 与 URL_IMPORT。
 */
export interface CloudAgentSourceInput {
  /**
   * <p>来源类型。MANUAL：直接提交 Agent Descriptors JSON 文本；URL_IMPORT：从远端 Agent Card / AGUI 端点导入。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * <p>Type=MANUAL 时必填；值为通用 JSON object 文本；A2A 标准校验或 AGUI/CUSTOM 规则由后端执行。（JSON 字符串形式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Descriptors?: string
  /**
   * <p>A2A：Agent Card URL；AGUI：Runtime Endpoint URL。Type=URL_IMPORT 时必填，HTTPS。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndpointURL?: string
}

/**
 * 镜像卷挂载源配置
 */
export interface ImageStorageSource {
  /**
   * <p>镜像地址</p>
   */
  Reference?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>。</p>
   */
  ImageRegistryType?: string
  /**
   * <p>镜像内部的路径</p>
   */
  SubPath?: string
  /**
   * <p>镜像 Digest，请求时无需传入</p>
   */
  Digest?: string
}

/**
 * CFS 存储源配置
 */
export interface CfsSource {
  /**
   * CFS 文件系统 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSystemId: string
  /**
   * 已固化的 CFS 路径，不包含模板变量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path: string
}

/**
 * DescribeRegistryAuditLogList返回参数结构体
 */
export interface DescribeRegistryAuditLogListResponse {
  /**
   * <p>Record 维度的审计日志。</p>
   */
  AuditLogSet?: Array<CloudAuditLog>
  /**
   * <p>符合条件的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AcquireSandboxInstanceToken返回参数结构体
 */
export interface AcquireSandboxInstanceTokenResponse {
  /**
   * <p>访问Token</p>
   */
  Token?: string
  /**
   * <p>过期时间</p>
   */
  ExpiresAt?: string
  /**
   * <p>除管控面envd端口(49983)以外端口的访问Token</p>
   */
  TrafficToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主账号配额总览
 */
export interface AccountQuotaOverview {
  /**
   * <p>主账号各资源维度的配额上限</p>
   */
  Quota?: QuotaResourceInfo
  /**
   * <p>主账号各资源维度的当前用量</p>
   */
  Usage?: QuotaResourceInfo
}

/**
 * 用于记录 Agent Bucket 的 Storage Source
 */
export interface AgentBucketStorageSource {
  /**
   * <p>用于传入 AgentBucket 的 LibraryID</p>
   */
  LibraryId?: string
  /**
   * <p>用于传入 AgentBucket 的 spaceId</p>
   */
  SpaceId?: string
  /**
   * <p>用于传入 AgentBucket 的 AccessDomain</p>
   */
  AccessDomain?: string
}

/**
 * 版本元数据的字符串名称和值。Name 必须非空、小写且在同一 Metadata 数组内唯一；重复名称不允许覆盖。
 */
export interface MetadataEntry {
  /**
   * <p>元数据名称。</p><p>参数格式：非空小写字符串，同一 Metadata 数组内唯一，不自动转换大小写。重复名称返回 InvalidParameter，即使 Value 相同也拒绝。</p>
   */
  Name: string
  /**
   * <p>元数据的字符串值。</p><p>参数格式：允许空字符串，保留大小写，不支持嵌套对象、数组、数字、布尔值或 null。publisher 的 Value 为发布者展示名称。</p>
   */
  Value: string
}

/**
 * DeletePreCacheImage请求参数结构体
 */
export interface DeletePreCacheImageRequest {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像摘要。按镜像参数定位时，请使用创建预热任务返回的 ImageDigest。</p>
   */
  ImageDigest?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code> 。</p><p>枚举值：</p><ul><li>enterprise： tcr 企业容器镜像服务</li><li>personal： ccr 个人容器镜像服务</li></ul>
   */
  ImageRegistryType?: string
  /**
   * <p>预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。</p><p>按 ID 卸载镜像卷须同时指定 PreCacheType 为 image_volume。也可改用 Image、ImageDigest 和 ImageRegistryType 三个参数定位，两种方式互斥。</p>
   */
  PreCacheImageId?: string
  /**
   * <p>预热资源类型</p><p>枚举值：</p><ul><li>image： 普通镜像</li><li>image_volume： 镜像卷</li></ul><p>默认值：image</p><p>卸载镜像卷时请指定 image_volume。仅卸载当前账号的预热记录，保留底层镜像卷，资源被引用时不能卸载。</p>
   */
  PreCacheType?: string
}

/**
 * Record Label 变更操作项。Operation=SET 时可携带 VersionId；DELETE 时禁止 VersionId。
 */
export interface CloudRecordLabelMutation {
  /**
   * <p>操作类型。SET：创建或移动 Label；DELETE：删除自定义 Label（stable/latest 保留 Label 禁止删除）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operation: string
  /**
   * <p>Label 名称，长度 1..63，格式 ^[a-z][a-z0-9._-]{0,62}$，按小写规范化。stable、latest 为系统保留 Label。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>目标 Version ID。SET 时可选：省略表示未绑定（自定义 Label 允许，stable 禁止）；DELETE 时禁止携带。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * <p>变更原因，最大 1024 字符，可选。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
}

/**
 * waa自定义配置项
 */
export interface WAAConfiguration {
  /**
   * <p>自定义waa镜像ID</p>
   */
  ImageId?: string
  /**
   * <p>WAA 沙箱的桌面分辨率配置，单位为像素。</p>
   */
  Resolution?: Resolution
  /**
   * <p>WAA 沙箱实例的一次性初始化脚本，在实例交付前执行。</p>
   */
  InitScript?: InitScript
}

/**
 * DescribeSandboxSnapshotList返回参数结构体
 */
export interface DescribeSandboxSnapshotListResponse {
  /**
   * <p>查询到的沙箱快照列表</p>
   */
  SnapshotSet?: Array<SandboxSnapshot>
  /**
   * <p>查询到的沙箱快照数量</p>
   */
  TotalCount?: number
  /**
   * <p>分页偏移 token，可用于下一次查询</p>
   */
  NextToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PauseSandboxInstance返回参数结构体
 */
export interface PauseSandboxInstanceResponse {
  /**
   * <p>目标沙箱实例当前的状态</p><p>枚举值：</p><ul><li>PAUSING： 正在暂停中</li><li>PAUSED： 已暂停</li><li>PAUSE_FAILED： 暂停失败</li></ul>
   */
  InstanceStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSandboxInstances请求参数结构体
 */
export interface DescribeSandboxInstancesRequest {
  /**
   * <p>沙箱实例ID列表，指定要查询的实例。如果为空则查询所有实例。最大支持100个ID</p>
   */
  InstanceIds: Array<string>
}

/**
 * 沙箱实例对象存储挂载配置
 */
export interface CosStorageSource {
  /**
   * 对象存储访问域名
   */
  Endpoint?: string
  /**
   * 对象存储桶名称
   */
  BucketName?: string
  /**
   * 对象存储桶路径，必须为以/起始的绝对路径
   */
  BucketPath?: string
}

/**
 * StartSandboxInstance请求参数结构体
 */
export interface StartSandboxInstanceRequest {
  /**
   * <p>沙箱工具 ID，与 ToolName 至少有一个要填</p>
   */
  ToolId?: string
  /**
   * <p>沙箱工具名称，与 ToolId 至少有一个要填</p>
   */
  ToolName?: string
  /**
   * <p>待克隆的源沙箱 ID</p>
   */
  SourceInstanceId?: string
  /**
   * <p>待启动的沙箱快照 ID</p>
   */
  SnapshotId?: string
  /**
   * <p>超时时间，超过这个时间就自动回收实例。支持格式：5m、300s、1h 等，默认 5m。最小 30s，最大 24h</p>
   */
  Timeout?: string
  /**
   * <p>幂等性 Token，长度不超过 64 字符</p>
   */
  ClientToken?: string
  /**
   * <p>沙箱实例存储挂载配置</p>
   */
  MountOptions?: Array<MountOption>
  /**
   * <p>沙箱实例自定义配置</p>
   */
  CustomConfiguration?: CustomConfiguration
  /**
   * <p>沙箱访问认证模式</p><p>枚举值：</p><ul><li>DEFAULT： 默认，即TOKEN认证</li><li>TOKEN： Token认证，即所有端口访问都需携带Token</li><li>NONE： 免认证，即所有端口访问无需携带Token</li><li>PUBLIC： 公开模式，即ENVD管理端口（49983）访问需携带Token，其他端口无需携带Token</li></ul><p>默认值：DEFAULT</p>
   */
  AuthMode?: string
  /**
   * <p>沙箱元数据</p>
   */
  Metadata?: Array<MetadataVar>
  /**
   * <p>启动沙箱实例时追加挂载规则，仅支持 volume、cfs、cos、image</p>
   */
  StorageMounts?: Array<StorageMount>
  /**
   * <p>实例启动模式。DEFAULT：使用原有同步创建流程，为默认值；WAIT_UNTIL_HEALTHY：使用持久化后台创建流程，受理后可能返回 STARTING，需查询实例状态确认最终结果，当前仅支持WAA沙箱和GPU沙箱。</p>
   */
  StartMode?: string
  /**
   * <p>桌面电脑环境类沙箱配置</p>
   */
  ComputerConfiguration?: ComputerConfiguration
  /**
   * <p>指定配额组</p>
   */
  QuotaGroupId?: string
}

/**
 * CancelRegistryRecord返回参数结构体
 */
export interface CancelRegistryRecordResponse {
  /**
   * <p>更新后的 Version。</p>
   */
  Version?: CloudRecordVersion
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSessionSpaces请求参数结构体
 */
export interface DescribeSessionSpacesRequest {
  /**
   * <p>分页查询的起始偏移量。</p>
   */
  Offset?: number
  /**
   * <p>单次分页查询返回的会话空间数量。</p>
   */
  Limit?: number
  /**
   * <p>会话空间筛选条件列表，支持按空间 ID 精确匹配、名称精确或模糊匹配、描述模糊匹配。同一 Filter 内多个 Values 之间为 OR，不同 Filter 之间为 AND。不传或传空数组时不增加筛选限制。</p><p>入参限制：Filter.Name 支持 space-id、name、name-like、description-like，不可重复。name 与 name-like 不可同时提供。Values 不可为空数组，筛选值不可为空或纯空白。匹配区分大小写，包含匹配中的 %、_ 按普通字符处理，不具有通配含义。</p><p>例如 Name 为 name-like，Values 为 [&quot;客服&quot;,&quot;测试&quot;]，表示查询名称包含“客服”或“测试”的会话空间。</p>
   */
  Filters?: Array<Filter>
}

/**
 * 沙箱实例结构体信息
 */
export interface SandboxInstance {
  /**
   * <p>沙箱实例唯一标识符</p>
   */
  InstanceId: string
  /**
   * <p>所属沙箱工具 ID</p>
   */
  ToolId: string
  /**
   * <p>所属沙箱工具名称</p>
   */
  ToolName: string
  /**
   * <p>实例状态：STARTING（启动中）、RUNNING（运行中）、STOPPING（停止中）、STOPPED（已停止）、STOP_FAILED（停止失败）、FAILED（失败状态）、RESIZING（规格配置更新中）</p><p>枚举值：</p><ul><li>STARTING： 启动中</li><li>RUNNING： 运行中</li><li>STOPPING： 停止中</li><li>STOPPED： 已停止</li><li>STOP_FAILED： 停止失败</li><li>FAILED： 失败状态</li><li>RESIZING： 规格配置更新中</li></ul>
   */
  Status: string
  /**
   * <p>是否常驻实例</p>
   */
  Persistent?: boolean
  /**
   * <p>超时时间（秒），null 表示无超时设置</p>
   */
  TimeoutSeconds?: number
  /**
   * <p>过期时间（ISO 8601 格式），null 表示无过期时间</p>
   */
  ExpiresAt?: string
  /**
   * <p>停止原因：manual（手动）、timeout（超时）、error（错误）、system（系统），仅在状态为 STOPPED、STOP_FAILED 或 FAILED 时有值。当 provider 停止失败时，状态为 STOP_FAILED，原因为 error</p>
   */
  StopReason?: string
  /**
   * <p>创建时间（ISO 8601 格式）</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间（ISO 8601 格式）</p>
   */
  UpdateTime?: string
  /**
   * <p>存储挂载选项</p>
   */
  MountOptions?: Array<MountOption>
  /**
   * <p>沙箱实例自定义配置</p>
   */
  CustomConfiguration?: CustomConfigurationDetail
  /**
   * <p>桌面电脑环境类沙箱配置</p>
   */
  ComputerConfiguration?: ComputerConfiguration
  /**
   * <p>网络模式</p><p>枚举值：</p><ul><li>PUBLIC： 公网访问</li><li>SANDBOX： 无网络</li><li>INTERNAL_SERVICE： 腾讯云内部公共服务</li></ul><p>可以覆盖工具级别的网络配置。但如果一个工具本身就不支持 VPC 网络，那么即便在实例设置里选了 VPC 模式，也是无效的</p>
   */
  NetworkMode?: string
  /**
   * <p>沙箱实例元数据</p>
   */
  Metadata?: Array<MetadataVar>
  /**
   * <p>沙箱访问认证模式</p><p>枚举值：</p><ul><li>DEFAULT： 默认，即 TOKEN 认证</li><li>TOKEN： Token认证，即所有端口访问都需携带TOKEN</li><li>NONE： 免认证，即所有端口访问无需携带TOKEN</li><li>PUBLIC： 公开模式，即ENVD管理端口（49983）访问需携带TOKEN，其他端口无需携带TOKEN</li></ul><p>默认值：DEFAULT</p>
   */
  AuthMode?: string
  /**
   * <p>表示发起实例启动并取得该实例的账号 UIN</p>
   */
  SubAccountUin?: string
}

/**
 * 可以添加到正在运行的容器中或从中移除的 POSIX POSIX capabilities。
 */
export interface Capabilities {
  /**
   * <p>要添加的capabilities</p><p>取值参考：[&quot;SYS_ADMIN&quot;]</p>
   */
  Add?: Array<string>
  /**
   * <p>要移除的capabilities</p><p>取值参考：[&quot;ALL&quot;]</p>
   */
  Drop?: Array<string>
}

/**
 * UpdateVolume请求参数结构体
 */
export interface UpdateVolumeRequest {
  /**
   * <p>稳定 Volume ID，格式 vol-xxxxxxxx</p>
   */
  VolumeId?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>volume 名称</p><p> 和 VolumeId 二选一</p>
   */
  VolumeName?: string
}

/**
 * 异步任务
 */
export interface AsyncTask {
  /**
   * <p>异步任务 ID。变配任务的 ID 由 ResizeSandboxInstance 接口返回。</p>
   */
  TaskId?: string
  /**
   * <p>异步任务类型。SANDBOX_INSTANCE_RESIZE 表示沙箱实例变配。</p>
   */
  TaskType?: string
  /**
   * <p>任务关联的资源 ID。变配任务中为沙箱实例 ID。</p>
   */
  ResourceId?: string
  /**
   * <p>任务创建时间，采用 RFC 3339 格式，使用 UTC 时间。</p>
   */
  CreateTime?: string
  /**
   * <p>任务结束时间，采用 RFC 3339 格式，使用 UTC 时间。任务尚未结束时不返回。</p>
   */
  FinishTime?: string
  /**
   * <p>任务失败时返回的错误码和错误描述。</p>
   */
  Error?: AsyncTaskError
  /**
   * <p>与任务类型对应的执行详情。沙箱实例变配任务可查看 Resize 字段。</p>
   */
  Details?: AsyncTaskDetails
}

/**
 * 沙箱工具中实例存储挂载配置
 */
export interface StorageMount {
  /**
   * <p>存储挂载配置名称</p>
   */
  Name?: string
  /**
   * <p>存储配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSource?: StorageSource
  /**
   * <p>沙箱实例本地挂载路径</p>
   */
  MountPath?: string
  /**
   * <p>存储挂载读写权限配置，默认为false</p>
   */
  ReadOnly?: boolean
  /**
   * <p>Volume的引用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Volume?: VolumeRef
  /**
   * <p>VolumeTemplate 的引用以及派生规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeTemplate?: VolumeTemplateRef
}

/**
 * CreateVolume返回参数结构体
 */
export interface CreateVolumeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 桌面电脑环境类沙箱配置
 */
export interface ComputerConfiguration {
  /**
   * <p>waa沙箱工具配置</p>
   */
  WAAConfiguration?: WAAConfiguration
  /**
   * <p>配置内置 OSWorld</p>
   */
  OSWorldConfiguration?: OSWorldConfiguration
}

/**
 * DescribeRegistryList返回参数结构体
 */
export interface DescribeRegistryListResponse {
  /**
   * <p>Registry 对象数组。</p>
   */
  RegistrySet?: Array<CloudRegistry>
  /**
   * <p>符合条件的总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateRegistryRecord返回参数结构体
 */
export interface UpdateRegistryRecordResponse {
  /**
   * <p>更新后的 Record。</p>
   */
  Record?: CloudRecord
  /**
   * <p>Version 创建模式返回：本次创建的新 Version。</p>
   */
  Version?: CloudRecordVersion
  /**
   * <p>Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UploadURL?: string
  /**
   * <p>Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>Version 创建模式且 SkillSource.Type=TAR_PACKAGE 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSessionSpace请求参数结构体
 */
export interface DeleteSessionSpaceRequest {
  /**
   * <p>需要删除的会话空间唯一标识。</p>
   */
  SpaceId: string
}

/**
 * 沙箱工具日志采集相关配置
 */
export interface LogConfiguration {
  /**
   * <p>日志推送CLS的配置。</p>
   */
  CLSConfig?: CLSConfig
  /**
   * <p>日志源配置</p>
   */
  LogSources?: LogSources
}

/**
 * AcquireDeploymentToken返回参数结构体
 */
export interface AcquireDeploymentTokenResponse {
  /**
   * <p>只用于目标 Deployment 数据面入口的短期 bearer Token，格式为 dpt_ 加非空、无 padding 的 Base64URL opaque 后缀。</p>
   */
  Token?: string
  /**
   * <p>Token 的绝对过期时间，UTC、秒精度 RFC3339 格式。</p>
   */
  ExpiresAt?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSessions请求参数结构体
 */
export interface DescribeSessionsRequest {
  /**
   * <p>查询的会话空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>Agent ID 列表，最多支持 100 个。</p>
   * @deprecated
   */
  AgentIds?: Array<string>
  /**
   * <p>用户 ID 列表，最多支持 100 个。</p>
   */
  UserIds?: Array<string>
  /**
   * <p>分页偏移量，默认为 0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为 20，最大值为 100。</p>
   */
  Limit?: number
  /**
   * <p>会话 ID 列表，最多支持 100 个。</p>
   */
  SessionIds?: Array<string>
  /**
   * <p>会话筛选条件列表，支持 Metadata 精确匹配、标题精确匹配和标题模糊匹配。同一 Filter 内多个 Values 之间为 OR，不同 Filter 之间为 AND。不传或传空数组时不增加筛选限制。</p><p>入参限制：最多传入 10 个 Filter，每个 Filter 最多支持 100 个 Values。Filter.Name 不可重复，支持 metadata:MetadataKey、title、title-like；title 与 title-like 不可同时提供。标题筛选值不可为空或纯空白。匹配区分大小写，标题包含匹配中的 %、_ 按普通字符处理，不具有通配含义。</p><p>例如 Name 为 title-like，Values 为 [&quot;客服&quot;,&quot;测试&quot;]，表示查询标题包含“客服”或“测试”的会话。Name 为 metadata:env，Values 为 [&quot;dev&quot;,&quot;test&quot;]，表示按 Metadata env 的值精确筛选。标题条件与 Metadata、SessionIds、UserIds 筛选条件可组合使用，条件之间为 AND。筛选在分页前执行，TotalCount 为符合条件的会话总数。</p>
   */
  Filters?: Array<Filter>
}

/**
 * CreateSandboxTool请求参数结构体
 */
export interface CreateSandboxToolRequest {
  /**
   * <p>沙箱工具名称，长度 1-50 字符，支持英文、数字、下划线和连接线。同一 AppId 下沙箱工具名称必须唯一</p>
   */
  ToolName: string
  /**
   * <p>沙箱工具类型，目前支持：browser、code-interpreter、custom等</p><p>枚举值：</p><ul><li>browser： browser</li><li>code-interpreter： code-interpreter</li><li>mobile： mobile</li><li>osworld： osworld</li><li>custom： custom</li><li>swebench： swebench</li><li>aio： aio</li><li>android-world： android-world</li><li>waa： waa</li></ul>
   */
  ToolType: string
  /**
   * <p>网络配置</p>
   */
  NetworkConfiguration: NetworkConfiguration
  /**
   * <p>沙箱工具描述，最大长度 200 字符</p>
   */
  Description?: string
  /**
   * <p>默认超时时间，支持格式：5m、300s、1h 等，不指定则使用系统默认值（5 分钟）。最大 24 小时</p>
   */
  DefaultTimeout?: string
  /**
   * <p>标签规格，为沙箱工具绑定标签，支持多种资源类型的标签绑定</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>幂等性 Token，长度不超过 64 字符</p>
   */
  ClientToken?: string
  /**
   * <p>角色ARN</p>
   */
  RoleArn?: string
  /**
   * <p>沙箱工具存储配置</p>
   */
  StorageMounts?: Array<StorageMount>
  /**
   * <p>沙箱工具自定义配置</p>
   */
  CustomConfiguration?: CustomConfiguration
  /**
   * <p>桌面电脑环境类沙箱配置</p>
   */
  ComputerConfiguration?: ComputerConfiguration
  /**
   * <p>沙箱工具日志推送相关配置</p>
   */
  LogConfiguration?: LogConfiguration
  /**
   * <p>常驻沙箱标识</p>
   */
  Persistent?: boolean
}

/**
 * HTTP GET 探测动作配置
 */
export interface HttpGetAction {
  /**
   * 路径
   */
  Path?: string
  /**
   * 端口
   */
  Port?: number
  /**
   * 协议
   */
  Scheme?: string
}

/**
 * DescribePreCacheImageTask返回参数结构体
 */
export interface DescribePreCacheImageTaskResponse {
  /**
   * <p>镜像地址</p>
   */
  Image?: string
  /**
   * <p>镜像 Digest</p>
   */
  ImageDigest?: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>。</p>
   */
  ImageRegistryType?: string
  /**
   * <p>普通镜像或镜像卷的预热状态。</p><p>枚举值：</p><ul><li>Pending： 等待预热</li><li>Processing： 预热中</li><li>Success： 预热成功</li><li>Failed： 预热失败</li><li>Cancelled： 已取消</li><li>Deleted： 已删除或已卸载</li><li>Isolated： 已隔离，仅适用于普通镜像</li></ul>
   */
  Status?: string
  /**
   * <p>镜像预热状态描述</p>
   */
  Message?: string
  /**
   * <p>镜像预热创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>预热资源 ID。普通镜像以 pcimg- 开头，镜像卷以 pcvol- 开头。</p><p>命中已登记的预热资源时返回。仅按镜像参数查到尚未登记的结果时，不返回此字段。</p>
   */
  PreCacheImageId?: string
  /**
   * <p>镜像预热资源的来源类型，取值为 EXPLICIT、AUTO</p><p>枚举值：</p><ul><li>EXPLICIT： 手动创建</li><li>AUTO： 自动创建</li><li>TCR_AUTO： TCR自动预热</li></ul>
   */
  SourceType?: string
  /**
   * <p>镜像预热存储大小</p><p>单位：Byte</p>
   */
  CachedImageSizeBytes?: number
  /**
   * <p>镜像预热完成时间</p>
   */
  ReadyTime?: string
  /**
   * <p>该预热镜像最近一次被沙箱实例使用时间</p>
   */
  LastUsedTime?: string
  /**
   * <p>镜像预热闲置清理时间</p><p>枚举值：</p><ul><li>inherit： 继承账号配置的自动清理策略</li><li>0： 永不自动清理</li><li>正整数加 m/h/d： 空闲相应时间后自动清理</li></ul>
   */
  IdleTTL?: string
  /**
   * <p>预计过期清理时间</p>
   */
  ExpireTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRegistryRecord返回参数结构体
 */
export interface DeleteRegistryRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRegistryRecord请求参数结构体
 */
export interface CreateRegistryRecordRequest {
  /**
   * <p>所属 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record 名称，长度 1..255，同一租户、Registry 内按规范化 Name 唯一（大小写不敏感）；软删除后允许复用。</p>
   */
  Name: string
  /**
   * <p>资产类型。取值包括 MCP、A2A、AGUI、CUSTOM、AGENT_SKILLS 和 PLUGIN。Record 创建后不可修改。PLUGIN 按通用文件资产保存，由运行端解析和加载。</p>
   */
  DescriptorType: string
  /**
   * <p>Record 描述，最大 4096 字符，可选，默认空。</p>
   */
  Description?: string
  /**
   * <p>Revision 1 的展示名称，可选。</p>
   */
  VersionName?: string
  /**
   * <p>DescriptorType=MCP 时必填，其他类型禁止。</p>
   */
  MCPSource?: CloudMCPSourceInput
  /**
   * <p>DescriptorType=A2A 或 AGUI 时必填，其他类型禁止。</p>
   */
  AgentSource?: CloudAgentSourceInput
  /**
   * <p>DescriptorType=AGENT_SKILLS 时必填，其他类型禁止。</p>
   */
  SkillSource?: CloudSkillSourceInput
  /**
   * <p>DescriptorType=CUSTOM 时必填，其他类型禁止。内容必须是 JSON object 字符串；服务端解析后写入 CloudRecordVersion.Descriptors，Version 的 SourceType 固定为 MANUAL、SourceConfig 固定为空对象。</p>
   */
  CustomDescriptors?: string
  /**
   * <p>Plugin 通用文件来源。DescriptorType=PLUGIN 时必填，其他类型禁止。</p><p>入参限制：Create 仅支持 Type=FILE；声明 SizeBytes 为 1..54525952 字节，可选 SHA256 为 64 位小写十六进制摘要。</p><p>Registry 保存原始文件，不校验插件内容格式或语义；由运行端解析和加载。Skill 继续使用原 SkillSource。</p>
   */
  FileSource?: CloudFileSourceInput
  /**
   * <p>本版本支持的 HarnessVersionReference 对象列表；每项包含 HarnessEngine 和 HarnessEngineVersion，原样使用 DescribeHarnessEngineList 返回的选项。</p><p>入参限制：两个字段均必填，各为 1 至 128 字符的精确值，区分大小写，不含空白、通配符或版本范围；最多 128 项，按引擎与版本二元组去重。不接受旧字符串数组、null、缺少字段或额外字段。</p><p>省略或空数组表示未声明，不继承前一版本，不代表支持所有 Harness。兼容性按同一对象的引擎与版本共同判断。修改兼容声明需创建新 Version，文件资产可通过 FileSource.Type=VERSION 复用制品。</p>
   */
  SupportedHarnessVersions?: Array<HarnessVersionReference>
  /**
   * <p>版本元数据的 Name/Value 对象数组。</p><p>参数格式：每项仅包含必填的 Name、Value 两个字符串字段。Name 非空、小写且数组内唯一，不自动转换；重复 Name 即使 Value 相同也返回 InvalidParameter。Value 允许空字符串，保留大小写；不接受嵌套对象、数组或非字符串值。</p><p>默认值：空数组 []。创建新版本时省略或 [] 均为空，不继承；null、JSON 字符串和原生对象非法。响应按 Name 升序返回，旧 SQL NULL 归一为 []。服务内部使用 map[string]string，数据库 JSON 列保存对象。publisher 表示发布者展示名称；metadata.&lt;key&gt; 按完整小写名称精确筛选，规则不变。</p>
   */
  Metadata?: Array<MetadataEntry>
}

/**
 * 沙箱存储
 */
export interface Volume {
  /**
   * <p>数据卷唯一标识。</p><p>参数格式：以 vol- 开头，后接 UUID 字符串。</p><p>请使用接口返回的完整 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeId: string
  /**
   * <p>Volume 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeName: string
  /**
   * <p>数据卷访问模式。</p><p>枚举值：</p><ul><li>ReadWriteOnce： 同一个数据卷同一时间仅允许一个沙箱实例读写挂载。</li><li>ReadWriteMany： 允许多个沙箱实例同时读写挂载同一个数据卷。</li><li>ReadOnlyMany： 允许多个沙箱实例同时只读挂载同一个数据卷。</li></ul><p>访问模式约束同一个数据卷的并发挂载能力。AgentCBS 数据卷使用 ReadWriteOnce。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessMode: string
  /**
   * <p>数据卷回收策略。</p><p>枚举值：</p><ul><li>Retain： 沙箱实例停止后保留数据卷。</li><li>Delete： 沙箱实例停止后自动删除模板派生的 ReadWriteOnce 数据卷记录；不会删除 COS/CFS 底层数据。</li></ul><p>独立创建的数据卷使用 Retain；模板派生数据卷继承模板策略。ReadWriteMany 和 ReadOnlyMany 数据卷不会因单个实例停止而自动回收。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReclaimPolicy: string
  /**
   * <p>数据卷生命周期状态。</p><p>枚举值：</p><ul><li>CREATING： 创建中。</li><li>ACTIVE： 可供引用和挂载。</li><li>DELETING： 删除中。</li><li>DELETED： 已删除。</li><li>FAILED： 创建失败。</li></ul><p>该字段不区分已挂载和未挂载；ReadWriteOnce 数据卷的当前挂载实例见 MountedInstanceId。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * <p>数据卷存储类型。</p><p>枚举值：</p><ul><li>Cos： COS 对象存储。</li><li>Cfs： CFS 文件存储，包含 AgentCFS。</li><li>AgentCbs： AgentCBS 数据盘。</li></ul><p>Storage 中的对应成员与该值一致。AgentCFS 使用 Cfs 类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType: string
  /**
   * <p>真实存储信息；内部类型字段与 StorageType 一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Storage: Storage
  /**
   * <p>派生数据卷的来源存储模板 ID。</p><p>参数格式：volt-xxxxxxxx。</p><p>仅模板派生的数据卷返回；独立创建的数据卷不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeTemplateId?: string
  /**
   * <p>模板派生数据卷实际使用的复用键。</p><p>与来源模板共同标识派生卷的复用身份，独立创建的数据卷不返回。未显式指定复用键时，ReadWriteOnce 使用系统生成的唯一键，ReadWriteMany 和 ReadOnlyMany 使用 <code>__shared__</code>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReuseKey?: string
  /**
   * <p>AgentCBS 数据盘容量。</p><p>参数格式：正整数后接 Gi，不包含前导零。</p><p>仅 AgentCbs 类型使用该字段；COS/CFS 数据卷不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Capacity?: string
  /**
   * <p>Standalone 自有标签；派生 Volume 投影模板标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>数据卷创建时间。</p><p>参数格式：UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedAt?: string
  /**
   * <p>数据卷更新时间。</p><p>参数格式：UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatedAt?: string
  /**
   * <p>数据卷预留的存储访问角色 ARN。</p><p>当前仅保存并返回该配置，不作为数据卷存储凭证来源；实际凭证仍使用 SandboxTool.RoleArn。未配置时不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageRoleArn?: string
  /**
   * <p>当前挂载该 ReadWriteOnce 数据卷的沙箱实例 ID。</p><p>未挂载或访问模式不是 ReadWriteOnce 时不返回。</p>
   */
  MountedInstanceId?: string
}

/**
 * DescribeEventCenterEvents返回参数结构体
 */
export interface DescribeEventCenterEventsResponse {
  /**
   * <p>本次查询返回的事件明细或聚合结果列表。无匹配结果时返回空数组。</p>
   */
  Events?: Array<EventItem>
  /**
   * <p>符合查询条件的结果总数，不受 Offset 和 Limit 影响。Raw 模式为去重后的事件总数，Aggregate 模式为聚合结果总数。</p>
   */
  TotalCount?: number
  /**
   * <p>本次查询实际使用的开始时间，RFC3339 格式，包含该时间点。</p>
   */
  StartTime?: string
  /**
   * <p>本次查询实际使用的结束时间，RFC3339 格式，不包含该时间点。</p>
   */
  EndTime?: string
  /**
   * <p>本次查询实际使用的模式。</p><p>枚举值：</p><ul><li>Raw： 明细模式。</li><li>Aggregate： 聚合模式。</li></ul>
   */
  Mode?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySession返回参数结构体
 */
export interface ModifySessionResponse {
  /**
   * <p>修改后的完整会话信息。</p>
   */
  Session?: SessionInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 当前地域可售 GPU 规格与当前租户可购买额度。
 */
export interface GPUResourceSpec {
  /**
   * <p>GPU 类型标识，例如 5090d。</p>
   */
  GPUType?: string
  /**
   * <p>GPU 类型展示名称；为空时使用 GPUType 展示。</p>
   */
  GPUTypeAlias?: string
  /**
   * <p>单台实例全部 GPU 的总显存，单位 GiB；不需要再乘 GPUNum。0 表示展示元数据未维护。</p>
   */
  GPUMemoryGiB?: number
  /**
   * <p>单台实例 CPU 核数。</p>
   */
  CPU?: number
  /**
   * <p>单台实例主机内存，单位 GiB；不是 GPU 显存。</p>
   */
  Memory?: number
  /**
   * <p>单台实例的 GPU 卡数。</p>
   */
  GPUNum?: number
  /**
   * <p>当前可购买数量，单位台，不是卡数；0 表示确认无额度，null 表示额度未知。实际购买时仍会重新校验。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvailableCount?: number
}

/**
 * UpdateSandboxInstance返回参数结构体
 */
export interface UpdateSandboxInstanceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Deployment 稳定访问入口定义
 */
export interface Deployment {
  /**
   * <p>Deployment 稳定 ID，格式为 dpl- 加 8 位小写 base36 字符。</p>
   */
  DeploymentId?: string
  /**
   * <p>唯一且创建后不可修改的名称，必须符合 DNS-1123 命名规范。</p>
   */
  DeploymentName?: string
  /**
   * <p>用于关联 Sandbox Tool 的标识，格式为 sdt- 加 8 位小写 base36 字符。</p>
   */
  ToolId?: string
  /**
   * <p>完整的活跃容量配置。</p>
   */
  ScalingConfiguration?: ScalingConfiguration
  /**
   * <p>完整的空闲生命周期配置。</p>
   */
  LifecycleConfiguration?: LifecycleConfiguration
  /**
   * <p>可选 Affinity 配置；未启用时省略。</p>
   */
  AffinityConfiguration?: AffinityConfiguration
  /**
   * <p>Deployment 控制面状态。</p><p>枚举值：</p><ul><li>ACTIVE：入口可用。</li><li>DELETING：入口已关闭并正在异步删除。</li><li>DELETE_FAILED：最近一次异步删除失败，可再次调用 DeleteDeployment。</li></ul>
   */
  Status?: string
  /**
   * <p>DELETE_FAILED 状态下 1..1024 个 UTF-8 字节的安全失败摘要，格式为 {Code}[.{SubCode}]: {Message}；其他状态省略。</p>
   */
  StatusReason?: string
  /**
   * <p>创建时间，UTC、秒精度 RFC3339 格式。</p>
   */
  CreatedTime?: string
  /**
   * <p>最近一次成功公共配置写入或 Deployment 状态迁移时间，UTC、秒精度 RFC3339 格式。</p>
   */
  UpdatedTime?: string
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
}

/**
 * DeleteDeployment返回参数结构体
 */
export interface DeleteDeploymentResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVolumeTemplateList请求参数结构体
 */
export interface DescribeVolumeTemplateListRequest {
  /**
   * <p>VolumeTemplate ID 精确过滤列表，单次最多 100 个，格式为 volt-xxxxxxxx</p>
   */
  VolumeTemplateIds?: Array<string>
  /**
   * <p>VolumeTemplate 名称精确过滤列表</p>
   */
  VolumeTemplateNames?: Array<string>
  /**
   * <p>通用过滤条件；不同 Filter 之间为 AND，同一 Filter 的 Values 之间为 OR</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页偏移量，从 0 开始，默认值为 0</p>
   */
  Offset?: number
  /**
   * <p>单次返回数量，默认值为 20，最大值为 100</p>
   */
  Limit?: number
}

/**
 * SyncRegistryRecord返回参数结构体
 */
export interface SyncRegistryRecordResponse {
  /**
   * <p>同步结果：UNCHANGED（远端无变化）/ VERSION_CREATED（远端有变化，已生成新 Version）/ FAILED（同步失败）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyncStatus?: string
  /**
   * <p>作为同步来源解析出的 Version ID（可能由 Label 解析而来）；不为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResolvedVersionId?: string
  /**
   * <p>SyncStatus=VERSION_CREATED 时返回：本次新建的 Version。</p>
   */
  CreatedVersion?: CloudRecordVersion
  /**
   * <p>SyncStatus=VERSION_CREATED 时返回：同步后的最新 Record。</p>
   */
  Record?: CloudRecord
  /**
   * <p>最后一次同步时间，ISO 8601 UTC。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastSyncTime?: string
  /**
   * <p>失败错误码；SyncStatus=FAILED 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCode?: string
  /**
   * <p>失败错误信息；SyncStatus=FAILED 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteVolume返回参数结构体
 */
export interface DeleteVolumeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSession返回参数结构体
 */
export interface DescribeSessionResponse {
  /**
   * <p>会话信息。</p>
   */
  Session?: SessionInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRegistryRecord请求参数结构体
 */
export interface DeleteRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>可选。传入时只删除 Record 下指定 Version（软删除）；省略时删除整个 Record。显式传入空字符串或 null 返回 InvalidParameter.VersionId，不得回退为删除整个 Record。</p>
   */
  VersionId?: string
  /**
   * <p>删除原因，最大 1024 字符。删除单个 Version 时必填；删除整个 Record 时可选。</p>
   */
  Reason?: string
}

/**
 * 多模态内容片段信息
 */
export interface EventPartInfo {
  /**
   * 文本内容，最大长度 8192 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Text?: string
  /**
   * 是否为思考内容。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Thought?: boolean
  /**
   * 工具调用信息，JSON 字符串，最大长度 8192 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionCall?: string
  /**
   * 工具返回信息，JSON 字符串，最大长度 8192 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionResponse?: string
  /**
   * 内联数据。
注意：此字段可能返回 null，表示取不到有效值。
   */
  InlineData?: InlineDataInfo
}

/**
 * 标签
 */
export interface Tag {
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
 * DescribeEventCenterEvents请求参数结构体
 */
export interface DescribeEventCenterEventsRequest {
  /**
   * <p>事件筛选条件，用于按事件来源、对象、类型、级别及工具等信息查询事件。</p><p>入参限制：最多支持 12 个筛选条件，同名筛选条件不可重复；每个条件支持 1～20 个值，每个值非空且不超过 256 字节。</p><p>支持的筛选字段：Source、ObjectType、ObjectId、EventType、EventLevel、Reason、EventId、ToolId、ToolType、Message。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>查询开始时间，包含该时间点。</p><p>参数格式：RFC3339 格式，例如 2026-10-23T13:28:00Z。</p><p>入参限制：必须早于 EndTime，且不能早于当前时间前 7 天。</p><p>默认值：不传时默认为 EndTime 前 1 小时。</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，不包含该时间点。</p><p>参数格式：RFC3339 格式，例如 2026-10-23T14:28:00Z。</p><p>入参限制：必须晚于 StartTime，不应晚于当前时间。</p><p>默认值：不传时默认为当前时间。</p><p>查询范围为 [StartTime, EndTime)。</p>
   */
  EndTime?: string
  /**
   * <p>分页偏移量。</p><p>取值范围：[0, 10000]</p><p>默认值：0</p><p>Raw 模式按去重后的事件分页，Aggregate 模式按聚合结果分页。</p>
   */
  Offset?: number
  /**
   * <p>单次返回的最大结果条数。</p><p>取值范围：[1, 100]</p><p>默认值：10</p>
   */
  Limit?: number
  /**
   * <p>事件结果的时间排序方向。</p><p>枚举值：</p><ul><li>Asc： 按时间升序排列，较早的事件在前。</li><li>Desc： 按时间降序排列，较新的事件在前。默认值。</li></ul><p>默认值：Desc</p><p>Raw 模式按事件发生时间排序；Aggregate 模式按聚合结果最近发生时间排序。</p>
   */
  Order?: string
  /**
   * <p>事件查询模式。</p><p>枚举值：</p><ul><li>Raw： 明细模式，返回去重后的事件明细。默认值。</li><li>Aggregate： 聚合模式，返回聚合结果及事件数量、首次和最近发生时间；生命周期事件仍逐条展示。</li></ul><p>默认值：Raw</p><p>Raw 返回去重后的事件明细；Aggregate 返回聚合结果。</p>
   */
  Mode?: string
}

/**
 * StopSandboxInstance返回参数结构体
 */
export interface StopSandboxInstanceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Deployment 活跃容量配置
 */
export interface ScalingConfiguration {
  /**
   * <p>活跃 Sandbox Instance 下限，必须大于等于 0。</p>
   */
  MinInstanceCount?: number
  /**
   * <p>活跃 Sandbox Instance 上限，必须大于等于 1，并且不小于 MinInstanceCount。</p>
   */
  MaxInstanceCount?: number
  /**
   * <p>每个活跃 Sandbox Instance 同时持有的 Deployment 请求或连接 Lease 上限，必须大于等于 1。</p>
   */
  MaxInstanceRequestConcurrency?: number
}

/**
 * CreateSandboxSnapshot请求参数结构体
 */
export interface CreateSandboxSnapshotRequest {
  /**
   * <p>待制作快照的沙箱实例 ID</p>
   */
  InstanceId?: string
  /**
   * <p>快照名称</p>
   */
  SnapshotName?: string
  /**
   * <p>制作快照时是否包含内存状态</p>
   */
  Memory?: boolean
  /**
   * <p>云资源标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>幂等 token</p>
   */
  ClientToken?: string
}

/**
 * AppendEvent请求参数结构体
 */
export interface AppendEventRequest {
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>用户 ID。可通过调用方业务系统接口获取。</p>
   */
  UserId: string
  /**
   * <p>会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。</p>
   */
  SessionId: string
  /**
   * <p>事件内容。</p>
   */
  Event: EventInfo
  /**
   * <p>Agent ID。可选。</p>
   * @deprecated
   */
  AgentId?: string
}

/**
 * DescribeAsyncTask请求参数结构体
 */
export interface DescribeAsyncTaskRequest {
  /**
   * <p>异步任务 ID。查询变配结果时，传入 ResizeSandboxInstance 返回的 ResizeTaskId。未传入时须同时指定 TaskType 和 ResourceId。</p>
   */
  TaskId?: string
  /**
   * <p>异步任务类型。沙箱实例变配使用 SANDBOX_INSTANCE_RESIZE。按实例查询时须同时指定 ResourceId。</p>
   */
  TaskType?: string
  /**
   * <p>任务关联的资源 ID。查询沙箱实例变配任务时填写实例 ID，并指定 TaskType。未指定 TaskId 时返回该实例最近一次变配任务。</p>
   */
  ResourceId?: string
}

/**
 * 配额组资源信息
 */
export interface QuotaGroupOverview {
  /**
   * <p>配额组关联的标签键值</p>
   */
  Tag?: Tag
  /**
   * <p>配额组名称</p>
   */
  Name?: string
  /**
   * <p>配额组各资源维度的配额上限</p>
   */
  Quota?: QuotaResourceInfo
  /**
   * <p>配额组各资源维度的当前用量</p>
   */
  Usage?: QuotaResourceInfo
  /**
   * <p>创建时间</p><p>参数格式：RFC3339 格式</p>
   */
  CreateTime?: string
  /**
   * <p>最后更新时间</p><p>参数格式：RFC3339 格式</p>
   */
  UpdateTime?: string
}

/**
 * DeleteSession返回参数结构体
 */
export interface DeleteSessionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 沙箱存储模板
 */
export interface VolumeTemplate {
  /**
   * <p>存储模板 ID。</p><p>参数格式：volt-xxxxxxxx。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeTemplateId: string
  /**
   * <p>存储模板名称。</p><p>参数格式：仅支持小写字母、数字、连字符（-）和下划线（_），且必须以小写字母或数字开头。</p><p>入参限制：长度为 1～128 个字符；同一账号内未删除的模板名称不可重复。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeTemplateName: string
  /**
   * <p>派生数据卷的访问模式。</p><p>入参限制：AgentCBS 仅支持 ReadWriteOnce。</p><p>枚举值：</p><ul><li>ReadWriteOnce： 同一数据卷同一时间仅允许一个沙箱实例挂载，可读写。</li><li>ReadWriteMany： 支持多个沙箱实例读写。</li><li>ReadOnlyMany： 支持多个沙箱实例只读挂载。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessMode: string
  /**
   * <p>派生数据卷的回收策略。</p><p>入参限制：AgentCBS 仅支持 Retain。</p><p>枚举值：</p><ul><li>Retain： 实例停止后保留数据卷。</li><li>Delete： 实例停止后回收其使用的派生 ReadWriteOnce 数据卷记录，不删除 COS/CFS 中的实际数据。</li></ul><p>ReadWriteMany 和 ReadOnlyMany 数据卷不随单个实例停止自动回收。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReclaimPolicy: string
  /**
   * <p>存储模板状态。</p><p>枚举值：</p><ul><li>CREATING： 创建中。</li><li>ACTIVE： 可用。</li><li>DELETING： 删除中。</li><li>FAILED： 创建失败。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: string
  /**
   * <p>存储模板的存储规格。</p><p>入参限制：Cos、Cfs、AgentCbs 必须且只能设置一个，并与 StorageType 对应。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSpec: StorageSpec
  /**
   * <p>存储类型。</p><p>入参限制：StorageSpec 中对应类型的字段必须与本字段一致。</p><p>枚举值：</p><ul><li>Cos： COS 对象存储。</li><li>Cfs： CFS 文件存储。</li><li>AgentCbs： AgentCBS 数据盘。</li></ul><p>Agent CFS 同样使用 Cfs 类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType: string
  /**
   * <p>派生数据卷的名称模板。</p><p>参数格式：支持 ${reuse_key} 变量，不支持其他变量。新建模板的派生卷名称为“模板名称-替换复用键后的名称模板”。</p><p>入参限制：最长 256 个字符。新建存储模板时必须且只能包含一次 ${reuse_key}；最终派生的数据卷名称不得超过 128 个字符。</p><p>历史模板仍兼容原有命名规则。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeNamePattern?: string
  /**
   * <p>AgentCBS 模板的兼容容量字段。</p><p>参数格式：AgentCBS 容量使用无前导零的正整数加 Gi 后缀。</p><p>入参限制：创建 AgentCBS 模板时应使用 StorageSpec.AgentCbs.Capacity；同时填写本字段时，两者必须一致。</p><p>更新时可通过本字段调整模板容量，仅影响此后新生成的数据卷，复用已有数据卷时容量不变。COS/CFS 不使用本字段限制容量。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCapacity?: string
  /**
   * <p>预留的存储访问角色 ARN。</p><p>入参限制：AgentCBS 不支持填写本字段。</p><p>当前不作为挂载鉴权角色的来源。COS 挂载使用沙箱工具的 RoleArn。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageRoleArn?: string
  /**
   * <p>存储模板的资源标签。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>存储模板创建时间。</p><p>参数格式：采用 UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedAt?: string
  /**
   * <p>存储模板更新时间。</p><p>参数格式：采用 UTC 时间，格式为 YYYY-MM-DDTHH:mm:ssZ。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatedAt?: string
}

/**
 * Deployment 管理的 Sandbox Instance 的空闲生命周期配置
 */
export interface LifecycleConfiguration {
  /**
   * <p>Sandbox Instance 没有活跃 Deployment 请求或连接后进入 IdleAction 的秒数，必须大于等于 30。</p>
   */
  IdleTimeoutSeconds?: number
  /**
   * <p>空闲处理动作。</p><p>枚举值：</p><ul><li>STOP：停止并释放 Sandbox Instance。</li><li>PAUSE：暂停并保留 Sandbox Instance 状态。</li></ul>
   */
  IdleAction?: string
}

/**
 * DeleteGPUResourceGroup返回参数结构体
 */
export interface DeleteGPUResourceGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PreviewRegistryRecord请求参数结构体
 */
export interface PreviewRegistryRecordRequest {
  /**
   * <p>父 Registry ID。</p>
   */
  RegistryId: string
  /**
   * <p>Record ID。</p>
   */
  RecordId: string
  /**
   * <p>可选。指定要预览的目标 Version；与 Label 互斥；均省略时使用 Stable。</p>
   */
  VersionId?: string
  /**
   * <p>可选。指定要预览的目标 Label；与 VersionId 互斥；均省略时使用 Stable。</p>
   */
  Label?: string
}

/**
 * 通用过滤条件。Name 为字段名，Values 为字段候选值；字段间 AND、Values 内 OR。
 */
export interface CloudFilter {
  /**
   * <p>过滤字段名。DescribeRegistryList 支持 <code>name</code> / <code>search</code>（模糊搜索）与 <code>archived</code> / <code>status</code>（true / false / all）；DescribeRegistryRecordList 支持 <code>name</code> / <code>search</code>（模糊）、<code>descriptor-type</code>、<code>lifecycle-status</code>（精确）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name: string
  /**
   * <p>过滤字段候选值列表；至少 1 项。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values: Array<string>
}

/**
 * DescribeEvents请求参数结构体
 */
export interface DescribeEventsRequest {
  /**
   * <p>会话所属空间 ID。</p>
   */
  SpaceId: string
  /**
   * <p>用户 ID。可通过调用方业务系统接口获取。</p>
   */
  UserId: string
  /**
   * <p>会话 ID。可通过 CreateSession 或 DescribeSessions 接口获取。</p>
   */
  SessionId: string
  /**
   * <p>Agent ID。可选。</p>
   * @deprecated
   */
  AgentId?: string
  /**
   * <p>事件作者。取值示例：user、assistant、tool。</p>
   */
  Author?: string
  /**
   * <p>起始时间，仅返回该时间之后的事件，使用 RFC3339 格式，最大长度 64 字符。</p>
   */
  AfterTimestamp?: string
  /**
   * <p>分页偏移量，默认为 0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为 50，最大值为 200。</p>
   */
  Limit?: number
}

/**
 * 事件内容信息
 */
export interface EventContentInfo {
  /**
   * 角色，最大长度 64 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Role?: string
  /**
   * 内容片段列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Parts?: Array<EventPartInfo>
}

/**
 * 端口配置
 */
export interface PortConfiguration {
  /**
   * 端口名
   */
  Name?: string
  /**
   * 端口
   */
  Port?: number
  /**
   * 协议
   */
  Protocol?: string
}

/**
 * 过滤列表规则
 */
export interface Filter {
  /**
   * 属性名称, 若存在多个Filter时，Filter间的关系为逻辑与（AND）关系。
   */
  Name?: string
  /**
   * 属性值, 若同一个Filter存在多个Values，同一Filter下Values间的关系为逻辑或（OR）关系。
   */
  Values?: Array<string>
}

/**
 * DescribeSandboxInstances返回参数结构体
 */
export interface DescribeSandboxInstancesResponse {
  /**
   * <p>沙箱实例列表</p>
   */
  InstanceSet?: Array<SandboxInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用文件来源。FILE 用于 Plugin 原始文件上传，SizeBytes 必填，SHA256 可选；VERSION 仅用于 UpdateRegistryRecord 复用同一 Record 的 READY 文件版本，仅填写 SourceVersionId。与其他来源互斥，不校验插件格式或语义。
 */
export interface CloudFileSourceInput {
  /**
   * <p>通用文件来源类型，区分大小写。</p><p>枚举值：</p><ul><li>FILE： 创建 Plugin 文件版本，必须填写 SizeBytes，SHA256 可选；随后通过预签名 PUT 链接上传原始文件。</li><li>VERSION： 仅 UpdateRegistryRecord 支持，复用同一 Skill 或 Plugin Record 的 READY 文件版本，仅填写 SourceVersionId。</li></ul><p>Registry 不做 Plugin 文件内容格式或语义校验，由运行端解析加载。VERSION 不继承来源版本的 Metadata 和 SupportedHarnessVersions。</p>
   */
  Type: string
  /**
   * <p>待上传 Plugin 文件的原始字节数。FILE 时必填，VERSION 时禁止填写。</p><p>取值范围：[1, 54525952]</p><p>单位：字节</p><p>上限 52 MiB，服务端校验实际上传文件的字节数；不推断文件格式。</p>
   */
  SizeBytes?: number
  /**
   * <p>期望的文件 SHA-256 摘要。FILE 时可选，VERSION 时禁止填写。</p><p>参数格式：64 位小写十六进制字符串。</p><p>提供时服务端计算实际文件摘要并比对；省略时仍计算摘要并在 READY 版本的 ContentSHA256 中返回。</p>
   */
  SHA256?: string
  /**
   * <p>用于复用文件内容的来源 Version ID。</p><p>参数格式：rv- 前缀的 Version ID。</p><p>入参限制：VERSION 时必填，FILE 时禁止填写。只能在 UpdateRegistryRecord 中引用同一 Record 下未删除、内容 READY 且存在可用制品的 Skill 或 Plugin 文件版本。</p><p>只复用文件，不继承来源版本的 Metadata 和 SupportedHarnessVersions；不能跨 Record 或跨 Registry 复用。</p>
   */
  SourceVersionId?: string
}

/**
 * CreateRegistry请求参数结构体
 */
export interface CreateRegistryRequest {
  /**
   * <p>同一 AppId + Region 唯一、长度 1–255</p>
   */
  Name: string
  /**
   * <p>描述文本；最长 4096。</p>
   */
  Description?: string
  /**
   * <p>审批模式；创建时确定，创建后不可修改；省略时默认为 AUTO，枚举值区分大小写。</p>
   */
  ApprovalMode?: string
  /**
   * <p>创建时绑定的腾讯云自定义标签；Key 不可重复；最多 10 个。</p>
   */
  Tags?: Array<CloudTag>
}

/**
 * DeleteGPUResourceGroup请求参数结构体
 */
export interface DeleteGPUResourceGroupRequest {
  /**
   * 待删除的 GPU 资源组 ID，必填、非空，最多 64 字节。资源组必须属于当前租户，且已清空有效 GPU 实例、占用绑定和关联沙箱工具。
   */
  ResourceGroupId: string
}

/**
 * ModifyDeployment返回参数结构体
 */
export interface ModifyDeploymentResponse {
  /**
   * <p>修改后的完整 Deployment。</p>
   */
  Deployment?: Deployment
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePreCacheImageTask请求参数结构体
 */
export interface CreatePreCacheImageTaskRequest {
  /**
   * <p>镜像地址。仅支持 repository:tag、repository@sha256:&lt;64 位摘要&gt; 或 repository:tag@sha256:&lt;64 位摘要&gt;。</p>
   */
  Image: string
  /**
   * <p>镜像仓库类型：<code>enterprise</code>、<code>personal</code>、<code>custom</code></p><p>枚举值：</p><ul><li>enterprise： tcr 企业容器镜像服务</li><li>personal： ccr 个人容器镜像服务</li></ul>
   */
  ImageRegistryType: string
  /**
   * <p>镜像仓库配置</p>
   */
  ImageRegistryConfig?: ImageRegistryConfig
  /**
   * <p>镜像预热类型</p><p>枚举值：</p><ul><li>image： 镜像预热</li><li>image_volume： 镜像卷预热</li></ul><p>默认值：image</p>
   */
  PreCacheType?: string
  /**
   * <p>镜像或镜像卷的闲置清理设置。</p><p>枚举值：</p><ul><li>inherit： 继承账号配置的自动清理策略</li><li>0： 永不自动清理</li><li>正整数加 m/h/d： 空闲相应时间后自动清理</li></ul><p>默认值：inherit</p><p>新建资源时，未传此参数则继承账号策略。重复预热并复用已有资源时，未传此参数则保留原设置。</p>
   */
  IdleTTL?: string
}

/**
 * DescribePreCacheImageCleanupPolicyList返回参数结构体
 */
export interface DescribePreCacheImageCleanupPolicyListResponse {
  /**
   * <p>清理策略集合</p>
   */
  CleanupPolicySet?: Array<PreCacheImageCleanupPolicy>
  /**
   * <p>返回策略数</p><p>单位：个</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * metadata 项
 */
export interface MetadataVar {
  /**
   * <p>元数据名</p>
   */
  Name?: string
  /**
   * <p>元数据值</p>
   */
  Value?: string
}

/**
 * MCP Record 内容来源。Type 判别 MANUAL 与 URL_IMPORT。
 */
export interface CloudMCPSourceInput {
  /**
   * <p>来源类型。MANUAL：直接提交 MCP Descriptors JSON 文本；URL_IMPORT：从远端 MCP server.json URL 导入。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: string
  /**
   * <p>Type=MANUAL 时必填；值为完整 MCP server.json 对象的 JSON 文本；完整 MCP 2025-12-11 标准校验由后端执行。（JSON 字符串形式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Descriptors?: string
  /**
   * <p>远端 MCP server.json URL；HTTPS。Type=URL_IMPORT 时必填。Version 从远端 initialize.serverInfo.version 观测获得，无需请求参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndpointURL?: string
}

/**
 * 环境变量
 */
export interface EnvVar {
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
 * ResizeSandboxInstance返回参数结构体
 */
export interface ResizeSandboxInstanceResponse {
  /**
   * <p>变配任务 ID。返回该 ID 表示请求已受理。将其作为 TaskId 传给 DescribeAsyncTask 可查询执行结果。</p>
   */
  ResizeTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent 状态切换事件信息
 */
export interface EventActionsInfo {
  /**
   * 状态增量，JSON 字符串，最大长度 8192 字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StateDelta?: string
}
