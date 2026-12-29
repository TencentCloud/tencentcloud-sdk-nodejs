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
 * DeleteAgent请求参数结构体
 */
export interface DeleteAgentRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
}

/**
 * A2A skill 列表项（出参用，来自 A2A card 解析结果）
 */
export interface A2ASkillItem {
  /**
   * A2A skill ID（加 A2A 前缀与内部 SkillId 概念区分）
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2ASkillId?: string
  /**
   * skill 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * skill 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * Agent 列表项（原 AgentSummary；Agent 级纯字段，不再内嵌版本信息）
 */
export interface AgentItem {
  /**
   * Agent 业务 ID（全局唯一，数字字符串形态）
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
  /**
   * Agent 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentName?: string
  /**
   * Agent 描述；未填写时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 头像 URL；未设置时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvatarUrl?: string
  /**
   * 创建时间，RFC3339 UTC 格式（如 2026-06-01T09:00:00Z）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * 更新时间，RFC3339 UTC 格式（如 2026-09-10T15:20:00Z）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * Agent 级 A2A 开关。false 恒输出（未开启不等于字段缺失）；A2AEndpoint / A2AStatus 由本接口在 A2A 开启时直接下发
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AEnabled?: boolean
  /**
   * 历史会话总数（t_managed_agent_sessions 未软删计数，含全部状态）。注意与 DescribeAgent.ActiveSessionCount（活跃会话数）口径不同
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionCount?: number
  /**
   * 最新版本的模型标识，取 latest_version_id 指向版本的 model；Agent 尚无版本时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   * 最新版本 ID（latest_version_id 转字符串，19 位雪花数字形态）；Agent 尚无版本时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestVersionId?: string
  /**
   * 最新版本名（可能为 default / test-N / prod-N 任意类型）；Agent 尚无版本时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestVersionName?: string
  /**
   * 对外 A2A card 发现地址（Agent Card JSON 地址），仅 A2AEnabled=true 的行下发；未注册 / registry 读失败时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AEndpoint?: string
  /**
   * A2A 注册态：DRAFT / REGISTERED / DISABLED / NONE / UNKNOWN，仅 A2AEnabled=true 的行下发，与 DescribeAgent.A2AConfig.A2AStatus 同枚举；用于「开关已开但地址尚未生成」的空态文案
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AStatus?: string
  /**
   * 公网链接访问开关。false 恒输出（未开启不等于字段缺失）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicApiEnabled?: boolean
  /**
   * 公网访问地址，仅 PublicApiEnabled=true 的行下发。固定拼法 https://{AgentId}-{region}.{endpoint_suffix}，与 DescribeAgentPublicAccess.Url 同规则；endpoint_suffix 未配置时为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicApiUrl?: string
  /**
   * 创建人 UIN（建号时落库的 sub_account_uin；主账号自建时为主账号 uin）。注意语义为「实际操作建号的账号」
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorUin?: string
  /**
   * 绑定的 OneID 企业账号 ID（数字字符串形态，如 1438693592234206274）；空=未绑定（缺省）。与 DescribeAgent.AgentInfo.AccountId 同源同语义；创建时可选传入，之后不可变
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountId?: string
  /**
   * 记忆开关。仅本企业自建的 Agent 下发，推送给本企业的 Agent 不下发；字段缺失 = 状态未知，不得当作关闭
注意：此字段可能返回 null，表示取不到有效值。
   */
  MemoryEnabled?: boolean
}

/**
 * 任务关联的 Agent 配置
 */
export interface AgentConfig {
  /**
   * <p>执行 Prompt（必填）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Prompt?: string
  /**
   * <p>Agent 唯一标识（引用 CreateAgent 创建的 Managed Agent，必填）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
}

/**
 * ModifyAgentRouting请求参数结构体
 */
export interface ModifyAgentRoutingRequest {
  /**
   * Agent 业务 ID
   */
  AgentId: string
  /**
   * 路由配置，覆盖式写入（与出参 AgentInfo.RoutingSet 命名对齐）
   */
  RoutingSet: Array<RoutingItem>
}

/**
 * CreateAgentVersion请求参数结构体
 */
export interface CreateAgentVersionRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Manifest v2.0 精简 manifest 原文（JSON 对象序列化后的字符串）</p>
   */
  Manifest: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>版本变更说明</p>
   */
  Description?: string
  /**
   * <p>沙箱模板 ID。可选；传入时模板须属于当前企业且可用（未删除、状态正常），绑定到新建的 test/prod 版本。</p>
   */
  SandboxTemplateId?: string
}

/**
 * ModifyAgentVersion请求参数结构体
 */
export interface ModifyAgentVersionRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>版本 ID（仅 default 或 test 版本可原地更新，prod 拒绝）</p>
   */
  VersionId: string
  /**
   * <p>Manifest v2.0 原文（可选；Manifest / Model / Description / SandboxTemplateId / ConnectorSet 五个可选字段至少提供一个）</p>
   */
  Manifest?: string
  /**
   * <p>模型标识（可选）</p>
   */
  Model?: string
  /**
   * <p>版本变更说明（可选）</p>
   */
  Description?: string
  /**
   * <p>沙箱模板 ID。可选，patch 语义：null 不修改；空串解绑（恢复系统默认模板）；非空时模板须属于当前企业且可用（未删除、状态正常）。</p>
   */
  SandboxTemplateId?: string
  /**
   * <p>该版本最终绑定的连接器集合（全量覆盖语义）：缺省 = 本次不改动连接器绑定；空数组 = 解绑全部连接器；非空 = 物化为 manifest v2 mcp_servers 网关条目，manifest 中不在本集合内的连接器条目会被移除（解绑在服务端闭环，无需调用方改写 Manifest）</p>
   */
  ConnectorSet?: Array<ConnectorRefInput>
}

/**
 * 冲突的一方
 */
export interface MemoryEvolutionSide {
  /**
   * 候选值：SIDE_1 / SIDE_2 / …
注意：此字段可能返回 null，表示取不到有效值。
   */
  Candidate?: string
  /**
   * 这一方的陈述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Statement?: string
  /**
   * 支持这一方的人数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportCount?: number
}

/**
 * DescribeAgentSession返回参数结构体
 */
export interface DescribeAgentSessionResponse {
  /**
   * 会话 ID
   */
  SessionId?: string
  /**
   * 会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀
   */
  SessionName?: string
  /**
   * Agent 业务 ID
   */
  AgentId?: string
  /**
   * Agent 名称
   */
  AgentName?: string
  /**
   * 版本 ID
   */
  VersionId?: string
  /**
   * 会话使用的版本名称（与 VersionId 区分：此为版本名，非 ID）
   */
  VersionName?: string
  /**
   * 版本状态：DRAFT / ENABLED / DISABLED
   */
  Status?: string
  /**
   * 创建者 Uin
   */
  Creator?: string
  /**
   * 连接器来源：ENTERPRISE_AGENT / ASSISTANT
   */
  Source?: string
  /**
   * 可用的聊天接入点列表（详情独有）
   */
  EndpointSet?: Array<ChatEndpoint>
  /**
   * 创建时间
   */
  CreatedTime?: string
  /**
   * 更新时间（RFC3339）
   */
  ModifiedTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAgentMemoryImport请求参数结构体
 */
export interface CreateAgentMemoryImportRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离</p>
   */
  VersionId: string
  /**
   * <p>记忆作用域：AGENT / USER</p>
   */
  Scope: string
  /**
   * <p>纯文本或 Markdown，最多 100000 个 Unicode 字符（按码点计），切分后最多 50 段。文件导入由前端读取 txt / md 内容后放入此字段</p>
   */
  Content: string
  /**
   * <p>防重复点击令牌，最长 64 个字符。相同令牌返回首次导入的结果。可空</p>
   */
  ClientToken?: string
}

/**
 * 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs；只叠加到当前会话，不改 Agent 发布版本、不影响其他会话。
 */
export interface SessionConfig {
  /**
   * 会话级 Skill 声明集合；不传=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Skills?: SessionConfigSkillSet
  /**
   * 会话级专家声明集合；不传=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Experts?: SessionConfigExpertSet
  /**
   * 会话级 MCP 声明集合（connectorId 简写或自定义 mcpJson）；不传=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mcp?: SessionConfigMCPSet
  /**
   * 会话级系统提示词调整；不传=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemPrompt?: SessionConfigSystemPrompt
  /**
   * 会话级临时模型覆盖（单值，只有覆盖语义）；空串=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   * 会话级环境变量集合；不传=不动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Envs?: SessionConfigEnvSet
}

/**
 * UnbindExternalAgent返回参数结构体
 */
export interface UnbindExternalAgentResponse {
  /**
   * 操作结果状态（大写枚举）：BOUND=已绑定 / UNBOUND=已解绑
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAgentMemoryImport返回参数结构体
 */
export interface CreateAgentMemoryImportResponse {
  /**
   * <p>导入 ID</p>
   */
  ImportId?: string
  /**
   * <p>回显</p>
   */
  Scope?: string
  /**
   * <p>受理状态：全部段已提交为 RUNNING；只提交了一部分为 PARTIAL_FAILED；一段都没提交上为 FAILED</p>
   */
  Status?: string
  /**
   * <p>切分后的总段数</p>
   */
  SegmentCount?: number
  /**
   * <p>已提交给平台的段数</p>
   */
  SubmittedCount?: number
  /**
   * <p>创建时间（RFC3339，UTC）</p>
   */
  CreatedTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSessionArtifactList请求参数结构体
 */
export interface DeleteSessionArtifactListRequest {
  /**
   * <p>会话ID</p>
   */
  SessionId?: string
  /**
   * <p>需要删除的物料ID集合</p>
   */
  ArtifactIds?: Array<string>
}

/**
 * Token用量
 */
export interface TokenUsage {
  /**
   * <p>输入Token</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputTokens?: number
  /**
   * <p>输出Token</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputTokens?: number
  /**
   * <p>总Token</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalTokens?: number
  /**
   * <p>统计口径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scope?: string
}

/**
 * DescribeAgentMemoryEvolutionList请求参数结构体
 */
export interface DescribeAgentMemoryEvolutionListRequest {
  /**
   * Agent 业务 ID
   */
  AgentId: string
  /**
   * Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离
   */
  VersionId: string
  /**
   * 按整体状态过滤：GENERATING / PENDING_REVIEW / SUBMITTING / SUCCEEDED / REJECTED / FAILED / EXPIRED；不传不过滤
   */
  Status?: string
  /**
   * 偏移量，从 0 开始，缺省 0
   */
  Offset?: number
  /**
   * 返回数量，缺省 20，最大 100
   */
  Limit?: number
}

/**
 * 连接器详情（主表 + 最新版本展开）。
 */
export interface ConnectorInfo {
  /**
   * <p>连接器 ID</p>
   */
  ConnectorId?: string
  /**
   * <p>连接器短标识（终身不变，跨版本稳定）</p>
   */
  ConnectorSlug?: string
  /**
   * <p>版本级连接器密钥</p>
   */
  ConnectorKey?: string
  /**
   * <p>连接器名称</p>
   */
  Name?: string
  /**
   * <p>连接器描述</p>
   */
  Description?: string
  /**
   * <p>头像 URL</p>
   */
  AvatarUrl?: string
  /**
   * <p>连接器来源：ENTERPRISE_AGENT / ASSISTANT</p>
   */
  Source?: string
  /**
   * <p>归属企业 ID</p>
   */
  EnterpriseId?: string
  /**
   * <p>连接器类型：MCP_SERVER / A2A / API_SERVICE / CUSTOM</p>
   */
  Type?: string
  /**
   * <p>上游服务地址</p>
   */
  ServiceUrl?: string
  /**
   * <p>授权方式列表：NONE / ONEID / OAUTH2_IDP / API_KEY / DYNAMIC_API_KEY。DYNAMIC_API_KEY 表示按每轮请求提供的动态字段，通过 HeaderMappings 注入出站 HTTP Header。</p>
   */
  AuthModes?: Array<string>
  /**
   * <p>最新版本号</p>
   */
  LatestVersionNo?: number
  /**
   * <p>连接器状态：ACTIVE / DISABLED</p>
   */
  Status?: string
  /**
   * <p>创建人 ID</p>
   */
  CreatorId?: string
  /**
   * <p>创建时间（ISO8601，UTC）</p>
   */
  CreatedTime?: string
  /**
   * <p>最后修改时间（ISO8601，UTC）</p>
   */
  ModifiedTime?: string
  /**
   * <p>VPC 网络配置 ID。为空表示该连接器通过公网访问 ServiceUrl。仅绑定 VPC 网络配置时本字段有值。</p>
   */
  VpcConfigId?: string
  /**
   * <p>展示名：console 老连接器目录（DescribeConsoleConnectorList）下发，取 registry data.display_name，老数据缺失时回落 Name；云上目录无独立展示名，省略不返回。Name 是存储名/选型回写键（含 scope 前缀），不承担展示职责。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
}

/**
 * 一条会话级 MCP 声明，connectorId 与 name+mcpJson 二选一
 */
export interface SessionConfigMCP {
  /**
   * 连接器 id（简写形态必填，与 mcpJson 互斥）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectorId?: string
  /**
   * 条目名（自定义形态必填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 自定义 MCP 配置原文（对象形态，≤64KB，{"mcpServers":{...}}）
注意：此字段可能返回 null，表示取不到有效值。
   */
  McpJson?: SessionConfigMCPJson
}

/**
 * CreateAgentVersionFromSource返回参数结构体
 */
export interface CreateAgentVersionFromSourceResponse {
  /**
   * <p>版本 ID</p>
   */
  VersionId?: string
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>版本类型：DEFAULT / TEST / PROD</p>
   */
  VersionType?: string
  /**
   * <p>版本变更说明</p>
   */
  Description?: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>Manifest v2.0 精简 manifest 原文（JSON 字符串）</p>
   */
  Manifest?: string
  /**
   * <p>版本状态：DRAFT / ENABLED / DISABLED</p>
   */
  Status?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。</p>
   */
  SandboxTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话物料结构
 */
export interface SessionArtifactDetail {
  /**
   * <p>物料ID</p>
   */
  ArtifactId?: string
  /**
   * <p>会话ID</p>
   */
  SessionId?: string
  /**
   * <p>AgentID</p>
   */
  AgentId?: string
  /**
   * <p>文件名</p>
   */
  FileName?: string
  /**
   * <p>文件沙箱内路径</p>
   */
  FilePath?: string
  /**
   * <p>文件字节数</p>
   */
  FileSizeBytes?: number
  /**
   * <p>文件摘要值(Sha256)</p>
   */
  FileSha256?: string
  /**
   * <p>物料状态</p><p>枚举值：</p><ul><li>PENDING： 处理中</li><li>READY： 准备完毕</li><li>FAILED： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>创建时间</p><p>参数格式：RFC3339 UTC</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p><p>参数格式：RFC3339 UTC</p>
   */
  UploadedTime?: string
  /**
   * <p>过期时间</p><p>参数格式：RFC3339 UTC</p>
   */
  ExpiredTime?: string
}

/**
 * 工具调用
 */
export interface MessageEventToolCall {
  /**
   * <p>调用ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolCallId?: string
  /**
   * <p>工具名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolName?: string
  /**
   * <p>状态 PENDING/IN_PROGRESS/SUCCEEDED/FAILED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>工具调用Input（已递归脱敏，JSON 字符串）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: string
  /**
   * <p>工具调用Output（已递归脱敏，JSON 字符串）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: string
  /**
   * <p>结束时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndedAt?: string
  /**
   * <p>耗时毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DurationMs?: number
  /**
   * <p>调用开始时间（RFC3339 格式）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartedAt?: string
  /**
   * 本次调用对应的业务专家 ID。
   */
  ExpertId?: string
  /**
   * 本次调用对应的专家名称。
   */
  ExpertName?: string
  /**
   * 执行时解析到的专家资源版本。
   */
  ExpertVersion?: string
  /**
   * CBC 子代理执行实例 ID，可用于查询该次专家调用的消息事件。
   */
  SubAgentId?: string
  /**
   * CBC 子代理定义名称。
   */
  SubAgentName?: string
  /**
   * 父会话中触发本次子代理执行的工具调用 ID。
   */
  ParentToolCallId?: string
}

/**
 * DescribeScheduledTask请求参数结构体
 */
export interface DescribeScheduledTaskRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
}

/**
 * 一级记忆（Agent 级或个人级）的概览与最近一次修改 / 导入
 */
export interface MemoryScopeSummary {
  /**
   * 调用者是否可见该级记忆。Agent 级仅创建人与管理员可见，其他人为 false 且不含任何内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Visible?: boolean
  /**
   * 平台已保存的概览，空串表示尚未生成或还没有记忆。只读已保存的，不触发重新生成，可能落后于最新写入
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: string
  /**
   * 概览的生成时间（RFC3339，UTC）；没有概览时不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  GeneratedTime?: string
  /**
   * 为 true 表示读取概览失败（平台暂时不可用），应提示稍后重试，不能当作“尚无概览”；最近一次修改 / 导入来自本地记录，不受影响
注意：此字段可能返回 null，表示取不到有效值。
   */
  SummaryUnavailable?: boolean
  /**
   * 最近一次对话修改；没修改过不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestEdit?: MemoryEditStatus
  /**
   * 最近一次导入；没导入过不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestImport?: MemoryImportStatus
}

/**
 * 一个冲突组
 */
export interface MemoryEvolutionConflict {
  /**
   * <p>冲突组 ID，只在所属进化记录下有效</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConflictGroupId?: string
  /**
   * <p>冲突点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Point?: string
  /**
   * <p>冲突的各方</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SideSet?: Array<MemoryEvolutionSide>
  /**
   * <p>默认候选：SIDE_N 或 REJECT</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCandidate?: string
  /**
   * <p>已选候选：SIDE_N，或 REJECT（整组驳回，不发布任何一方）；空串表示还没选</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChosenCandidate?: string
  /**
   * <p>是否已确认。批准前所有未被驳回的变更下的冲突组都必须已确认</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Confirmed?: boolean
}

/**
 * Agent 的能力介绍，有序块数组；未配置时不返回该字段，客户端回退 Agent 的 Description
 */
export interface CapabilityIntro {
  /**
   * <p>有序内容块，顺序即展示顺序；最多 8 块，图片块 ≤6，视频块 ≤1，序列化后不超过 32 KB</p>
   */
  Blocks?: Array<CapabilityBlock>
}

/**
 * 会话级 MCP 声明集合
 */
export interface SessionConfigMCPSet {
  /**
   * append（默认）追加 | override 覆盖
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * MCP 条目列表；缺省=不动，[]=按 mode 执行
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SessionConfigMCP>
}

/**
 * 消息事件
 */
export interface MessageEvent {
  /**
   * <p>序号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sequence?: number
  /**
   * <p>类型 USER/TOOL/ASSISTANT</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventType?: string
  /**
   * <p>发生时间 ISO8601</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OccurredAt?: string
  /**
   * <p>消息内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: MessageEventMessage
  /**
   * <p>工具调用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolCall?: MessageEventToolCall
}

/**
 * DescribeAgent请求参数结构体
 */
export interface DescribeAgentRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
}

/**
 * TriggerScheduledTask请求参数结构体
 */
export interface TriggerScheduledTaskRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
  /**
   * <p>覆盖 Prompt，为空则使用任务原 Prompt</p>
   */
  OverridePrompt?: string
}

/**
 * DescribeAgentMemorySummary返回参数结构体
 */
export interface DescribeAgentMemorySummaryResponse {
  /**
   * 回显
   */
  AgentId?: string
  /**
   * 回显
   */
  VersionId?: string
  /**
   * Agent 当前的记忆开关。关闭时已有概览照常返回
   */
  MemoryEnabled?: boolean
  /**
   * 该版本的共享记忆（Agent 级）。仅创建人与管理员可见
   */
  AgentMemory?: MemoryScopeSummary
  /**
   * 调用者本人的个人记忆，Visible 恒为 true
   */
  UserMemory?: MemoryScopeSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSessionArtifactList返回参数结构体
 */
export interface DescribeSessionArtifactListResponse {
  /**
   * <p>符合条件的物料总数（按 ID 批量时为实际命中数）</p>
   */
  TotalCount?: number
  /**
   * <p>返回的物料集合</p>
   */
  ArtifactSet?: Array<SessionArtifactDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentVersionList请求参数结构体
 */
export interface DescribeAgentVersionListRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>偏移量，从 0 开始</p>
   */
  Offset?: number
  /**
   * <p>返回数量，缺省为 20，最大 100</p>
   */
  Limit?: number
  /**
   * <p>过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系</p>
   */
  Filters?: Array<Filter>
}

/**
 * Skill 列表项（按列表页展示裁剪：名称/版本/描述/状态/操作五列 + 编排所需的 Source 与 DownloadUrl）
 */
export interface SkillItem {
  /**
   * <p>技能来源：builtin、custom</p>
   */
  Source?: string
  /**
   * <p>slug（仅 custom 返回）</p>
   */
  Name?: string
  /**
   * <p>展示名</p>
   */
  DisplayName?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>图标 URL</p>
   */
  Icon?: string
  /**
   * <p>是否启用</p>
   */
  Enabled?: boolean
  /**
   * <p>下载 URL</p>
   */
  DownloadUrl?: string
  /**
   * <p>技能标识</p>
   */
  SkillId?: string
  /**
   * <p>当前生效版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SkillVersion?: string
  /**
   * <p>创建时间</p><p>参数格式：YYYY-mm-dd HH:mm:ss</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-mm-dd HH:mm:ss</p>
   */
  UpdateTime?: string
  /**
   * <p>启停状态：enabled、disabled</p>
   */
  Status?: string
  /**
   * <p>扫描状态</p><p>枚举值：</p><ul><li>CHECKING： 检查中</li><li>INVALID： 失效</li><li>READY： 已准备</li></ul>
   */
  ScanStatus?: string
}

/**
 * DescribeMemoryEvolutionReviewList请求参数结构体
 */
export interface DescribeMemoryEvolutionReviewListRequest {
  /**
   * 过滤条件数组，多个 Filter 之间为 AND，同一 Filter 内多个 Values 为 OR。支持的 Name：Status（可多值，取值同整体状态，不传返回所有状态）、AgentId、EvolutionId
   */
  Filters?: Array<Filter>
  /**
   * 偏移量，从 0 开始，缺省 0
   */
  Offset?: number
  /**
   * 返回数量，缺省 20，最大 100
   */
  Limit?: number
}

/**
 * 连接器引用入参
 */
export interface ConnectorRefInput {
  /**
   * connector 主表 ID（雪花 ID 数字串）
   */
  ConnectorId?: string
}

/**
 * 会话列表项
 */
export interface SessionItem {
  /**
   * 会话 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionId?: string
  /**
   * 会话名称（AI 生成标题或用户改名；缺失时为空）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionName?: string
  /**
   * Agent 业务 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
  /**
   * Agent 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentName?: string
  /**
   * 会话使用的版本名称（与 VersionId 区分：此为版本名，非 ID；原 AgentVersion）
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionName?: string
  /**
   * 会话使用的 Agent 版本 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * 会话状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 创建者 Uin
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 会话来源
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source?: string
  /**
   * 创建时间（RFC3339）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * 更新时间（RFC3339）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
}

/**
 * 一次导入的状态
 */
export interface MemoryImportStatus {
  /**
   * <p>导入 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImportId?: string
  /**
   * <p>导入状态：RUNNING（处理中）/ SUCCEEDED（全部成功）/ PARTIAL_FAILED（部分段失败或未提交）/ FAILED（全部失败）/ NEEDS_REVIEW（待核对）。进入终态时概览已刷新（刷新重试用尽的情况除外）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>切分后的总段数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentCount?: number
  /**
   * <p>已提交给平台的段数；小于 SegmentCount 说明提交中途失败</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubmittedCount?: number
  /**
   * <p>平台处理成功的段数。不等于写入的条目数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SucceededCount?: number
  /**
   * <p>平台处理失败的段数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedCount?: number
  /**
   * <p>操作人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: MemberRef
  /**
   * <p>创建时间（RFC3339，UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>结束时间（RFC3339，UTC），未结束不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishedTime?: string
}

/**
 * DescribeExpertList请求参数结构体
 */
export interface DescribeExpertListRequest {
  /**
   * <p>专家来源，必填：BUILTIN（内置）/ CUSTOM（自建）</p>
   */
  Source: string
  /**
   * <p>标准过滤条件：ExpertId（精确，多值 OR，携带即按 ID 批量查询，忽略分页）/ Keyword（模糊）/ PublishStatus（DRAFT、PUBLISHED、ALL，仅 CUSTOM）/ ExpertType（AGENT 普通专家、TEAM 专家团）。ExpertType 只允许一个过滤条件且 Values 必须仅含一个值，不传则不增加形态过滤；可与 ExpertId 组合取交集，分页总数 TotalCount 为过滤后的匹配数。专家选择列表建议传 {&quot;Name&quot;:&quot;ExpertType&quot;,&quot;Values&quot;:[&quot;AGENT&quot;]}。CAPI 的 CUSTOM 目录仅有普通专家，按 TEAM 过滤返回空集。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>偏移量，从 0 开始，默认 0（按 ID 批量查询时忽略）</p>
   */
  Offset?: number
  /**
   * <p>每页数量，默认 20，最大 200（按 ID 批量查询时忽略）</p>
   */
  Limit?: number
}

/**
 * DescribeScheduledTaskLog请求参数结构体
 */
export interface DescribeScheduledTaskLogRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
  /**
   * <p>执行日志 ID</p>
   */
  LogId: string
}

/**
 * DescribeAgentVersion返回参数结构体
 */
export interface DescribeAgentVersionResponse {
  /**
   * <p>版本 ID</p>
   */
  VersionId?: string
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>版本类型：DEFAULT / TEST / PROD</p>
   */
  VersionType?: string
  /**
   * <p>版本变更说明</p>
   */
  Description?: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>Manifest v2.0 精简 manifest 原文（JSON 字符串）</p>
   */
  Manifest?: string
  /**
   * <p>版本状态：DRAFT / ENABLED / DISABLED</p>
   */
  Status?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。</p>
   */
  SandboxTemplateId?: string
  /**
   * <p>该版本累计承接的会话总数（历史累计值，只增不减）</p>
   */
  SessionCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteScheduledTask返回参数结构体
 */
export interface DeleteScheduledTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgentVersion返回参数结构体
 */
export interface ModifyAgentVersionResponse {
  /**
   * <p>版本 ID</p>
   */
  VersionId?: string
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>版本类型：DEFAULT / TEST / PROD</p>
   */
  VersionType?: string
  /**
   * <p>版本变更说明</p>
   */
  Description?: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>Manifest v2.0 精简 manifest 原文（JSON 字符串）</p>
   */
  Manifest?: string
  /**
   * <p>版本状态：DRAFT / ENABLED / DISABLED</p>
   */
  Status?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。</p>
   */
  SandboxTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话级系统提示词调整
 */
export interface SessionConfigSystemPrompt {
  /**
   * append（默认，拼在基础 SP 之后）| replace（整体替换基础 SP）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 追加或替换的内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
}

/**
 * 全局技能计数
 */
export interface SkillCounts {
  /**
   * 内置技能数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Builtin?: number
  /**
   * 自建技能数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Custom?: number
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
}

/**
 * 一条会话级专家声明
 */
export interface SessionConfigExpert {
  /**
   * 专家标识（必填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 专家来源：market（市场/内置）| custom（本企业自建），空=market
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source?: string
}

/**
 * DescribeExternalAgent请求参数结构体
 */
export interface DescribeExternalAgentRequest {
  /**
   * <p>TMA managed agent 业务 ID（CloudAgentID）</p>
   */
  AgentId: string
  /**
   * <p>已绑定的外部 A2A agent ID</p>
   */
  A2AAgentId: string
}

/**
 * CreateAgent请求参数结构体
 */
export interface CreateAgentRequest {
  /**
   * <p>Agent 名称</p>
   */
  AgentName: string
  /**
   * <p>Agent 描述</p>
   */
  Description?: string
  /**
   * <p>头像 URL</p>
   */
  AvatarUrl?: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>Manifest v2.0 原文（JSON 字符串），作为 default 版本初始内容。ConnectorSet 非空时 Manifest 不可为空，否则返回 InvalidParameter</p>
   */
  Manifest?: string
  /**
   * <p>该 Agent 最终绑定的连接器集合（全量覆盖语义）：缺省 = 不绑定连接器；非空 = 物化为 manifest v2 mcp_servers 网关条目。ConnectorSet 非空时 Manifest 不可为空，否则返回 InvalidParameter</p>
   */
  ConnectorSet?: Array<ConnectorRefInput>
  /**
   * <p>绑定的 OneID 企业账号 ID。非空时必须是当前主账号已在企业授权表（t_managed_agent_enterprise_authorization）中授权的租户，否则返回 UnauthorizedOperation.AccountNotAuthorized。绑定后不可修改。TrimSpace 后长度 1~64 字符</p>
   */
  AccountId?: string
  /**
   * <p>记忆开关</p>
   */
  MemoryEnabled?: boolean
  /**
   * <p>能力介绍（Agent 级属性，不跟版本）。结构为有序块数组 {Blocks:[...]}；缺省 / null / Blocks 为空数组 = 未配置，读侧回退 Description。最多 8 块、图片块 ≤6、视频块 ≤1、序列化后 ≤32 KB；图片/视频地址必须是 DescribeUploadCredential（Kind=PUBLIC）返回的 PublicUrl 前缀下的 http(s) 地址，否则返回 InvalidParameter.CapabilityIntro</p>
   */
  CapabilityIntro?: CapabilityIntro
}

/**
 * DescribeSessionArtifactDownloadUrl返回参数结构体
 */
export interface DescribeSessionArtifactDownloadUrlResponse {
  /**
   * <p>产物下载地址</p>
   */
  DownloadUrl?: string
  /**
   * <p>产物过期时间</p>
   */
  ExpiredTime?: string
  /**
   * <p>产物对应文件名</p>
   */
  FileName?: string
  /**
   * <p>产物文件大小</p>
   */
  FileSizeBytes?: number
  /**
   * <p>文件摘要</p>
   */
  FileSha256?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话级专家声明集合
 */
export interface SessionConfigExpertSet {
  /**
   * append（默认）追加 | override 覆盖
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 专家条目列表；缺省=不动，[]=按 mode 执行
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SessionConfigExpert>
}

/**
 * DescribeConnectorList返回参数结构体
 */
export interface DescribeConnectorListResponse {
  /**
   * 符合条件的连接器总数
   */
  TotalCount?: number
  /**
   * 连接器列表（分页后）；连接器挂调用方主账号 UIN 下，不挂 OneID 企业
   */
  ConnectorSet?: Array<ConnectorInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeExternalAgent返回参数结构体
 */
export interface DescribeExternalAgentResponse {
  /**
   * <p>外部 A2A agent ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AAgentId?: string
  /**
   * <p>外部 Agent 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>外部 A2A Server URL</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Endpoint?: string
  /**
   * <p>绑定记录 ID（已绑定时返回）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * <p>是否已绑定到当前 Agent</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bound?: boolean
  /**
   * <p>头像地址（取自 provider card 的 iconUrl；为空时前端回落首字母头像）</p>
   */
  IconUrl?: string
  /**
   * <p>外部 agent card 声明的版本号</p>
   */
  A2AVersion?: string
  /**
   * <p>A2A card skills 集合</p>
   */
  A2ASkillSet?: Array<A2ASkillItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 聊天接入点。EndpointType 现在就引入枚举：当前仅返回一个 PUBLIC 元素，将来新增私网端点与 VPC 属性为纯增量。
 */
export interface ChatEndpoint {
  /**
   * 接入点类型：PUBLIC（公网）/ PRIVATE（私网，预留）
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndpointType?: string
  /**
   * 接入点地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
}

/**
 * DeleteSessionArtifactList返回参数结构体
 */
export interface DeleteSessionArtifactListResponse {
  /**
   * <p>删除的物料数量</p>
   */
  DeletedCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSkillList请求参数结构体
 */
export interface DescribeSkillListRequest {
  /**
   * 技能来源，必填：BUILTIN（内置）/ CUSTOM（自建）/ AUTHORIZED（企业授权）。数据通路判别，非筛选条件
   */
  Source: string
  /**
   * 标准过滤条件：SkillId（精确，多值 OR ≤100，携带即按 ID 批量查询）/ Keyword（模糊）/ PublishStatus（DRAFT/PUBLISHED/ALL）/ Status（ENABLED/DISABLED/ALL）
   */
  Filters?: Array<Filter>
  /**
   * 偏移量，默认 0（按 ID 批量查询时忽略）
   */
  Offset?: number
  /**
   * 每页数量，默认 20，最大 200（按 ID 批量查询时忽略）
   */
  Limit?: number
  /**
   * 授权方企业账号标识；仅 Source=AUTHORIZED 时生效。不传则由后端用 Uin 推导全部已授权范围；未携带 SkillId 的分页查询必传
   */
  AccountId?: string
  /**
   * 仅 Source=AUTHORIZED 时生效。Agent 绑定了 OneID 租户时，授权集合强制收窄到绑定租户；显式传入的 AccountId 必须等于绑定值，否则请求被拒绝。绑定 Agent 的分页查询可不传 AccountId（服务端按绑定值收窄到单一授权方）
   */
  AgentId?: string
}

/**
 * CreateScheduledTask请求参数结构体
 */
export interface CreateScheduledTaskRequest {
  /**
   * <p>任务名称</p>
   */
  TaskName: string
  /**
   * <p>任务关联的 Agent 配置</p>
   */
  AgentConfig: AgentConfig
  /**
   * <p>Cron 表达式</p>
   */
  CronExpr: string
  /**
   * <p>任务描述</p>
   */
  Description?: string
  /**
   * <p>调度类型：CRON（按 Cron 周期执行，默认）或 ONCE（单次执行）</p>
   */
  FrequencyType?: string
  /**
   * <p>生效日期开始时间（YYYY-MM-DD 格式），可选，不传时不限制开始时间</p>
   */
  EffectiveStart?: string
  /**
   * <p>生效日期结束时间（YYYY-MM-DD 格式），可选，不传时不限制结束时间</p>
   */
  EffectiveEnd?: string
  /**
   * <p>投递目标集合（BOT_CHANNEL / WEBHOOK 可并存）</p>
   */
  DeliveryTargetSet?: Array<DeliveryTarget>
}

/**
 * DescribeExternalAgentList请求参数结构体
 */
export interface DescribeExternalAgentListRequest {
  /**
   * Agent 业务 ID（必填：绑定状态的归属主体）
   */
  AgentId: string
  /**
   * 标准过滤条件，支持的 Name：Bound（BOUND=仅已绑定 / UNBOUND=仅未绑定 / ALL=全部，缺省 ALL）
   */
  Filters?: Array<Filter>
  /**
   * 偏移量，从 0 开始，默认 0
   */
  Offset?: number
  /**
   * 每页数量，默认 20，最大 200
   */
  Limit?: number
  /**
   * 外部 Agent 列表查询关键字
   */
  DescribeExternalAgentList?: string
  /**
   * 版本 ID
   */
  VersionId?: string
}

/**
 * ModifyAgentSession请求参数结构体
 */
export interface ModifyAgentSessionRequest {
  /**
   * 会话 ID（必填）
   */
  SessionId: string
  /**
   * Agent 业务 ID（必填），用于归属校验，必须与会话原绑定的 Agent 一致
   */
  AgentId: string
  /**
   * 新的会话名称（可选）。去除首尾空白后需同时满足不超过 60 个字符且不超过 128 字节（约 42 个汉字），不允许纯空白；只在 SessionConfig 不传时必填
   */
  SessionName?: string
  /**
   * 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs。
   */
  SessionConfig?: SessionConfig
}

/**
 * DescribeScheduledTaskList返回参数结构体
 */
export interface DescribeScheduledTaskListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>任务列表（分页后）</p>
   */
  ScheduledTaskSet?: Array<ScheduledTaskSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserAccessToken返回参数结构体
 */
export interface DescribeUserAccessTokenResponse {
  /**
   * <p>OneID 颁发的用户级访问凭证</p>
   */
  AccessToken?: string
  /**
   * <p>凭证类型，目前固定 Bearer</p>
   */
  TokenType?: string
  /**
   * <p>凭证有效期，单位：秒</p>
   */
  ExpiresIn?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentList请求参数结构体
 */
export interface DescribeAgentListRequest {
  /**
   * 偏移量，从 0 开始
   */
  Offset?: number
  /**
   * 返回数量，缺省为 20，最大 100
   */
  Limit?: number
  /**
   * 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系。新增可取的 Name=MemoryEnabled：取值 true / false（不区分大小写，也接受 1 / 0），缺省不过滤；无法识别的值返回 InvalidParameterValue.InvalidMemoryEnabled，不会静默当作不过滤；false 包含功能上线前创建的存量 Agent
   */
  Filters?: Array<Filter>
  /**
   * 排序字段
   */
  SortBy?: string
  /**
   * 排序方向：ASC / DESC
   */
  SortDirection?: string
}

/**
 * DescribeAgentMemorySummary请求参数结构体
 */
export interface DescribeAgentMemorySummaryRequest {
  /**
   * Agent 业务 ID
   */
  AgentId: string
  /**
   * Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离
   */
  VersionId: string
}

/**
 * 定时任务执行日志列表项
 */
export interface ScheduledTaskLogSummary {
  /**
   * <p>执行日志 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogId?: string
  /**
   * <p>任务唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskKey?: string
  /**
   * <p>触发类型：MANUAL（手动）/ CRON（定时）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: string
  /**
   * <p>执行状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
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
   * <p>执行时长（毫秒）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DurationMs?: number
  /**
   * <p>投递状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeliveryStatus?: string
  /**
   * <p>关联会话 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionId?: string
  /**
   * <p>失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionName?: string
  /**
   * <p>执行结果预览（前 50 字符），仅用于列表页展示；完整结果请调用 DescribeScheduledTaskLog</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: string
  /**
   * <p>日志所属任务的创建者（内部用户 UUID，与过滤条件 UserId 同源）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
}

/**
 * 记忆接口里的用户标识
 */
export interface MemberRef {
  /**
   * 用户 ID：云上为子账号 Uin，云下为 WB 用户 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 用户 ID 类型：TENCENTCLOUD（云上子账号 Uin）/ UID（云下 WB 用户 ID）
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserIdType?: string
  /**
   * 展示名。仅云下 REST 返回（创建操作时快照）；云上不返回，由前端按用户 ID 反查
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayName?: string
}

/**
 * ModifyAgentMemoryEvolutionChange请求参数结构体
 */
export interface ModifyAgentMemoryEvolutionChangeRequest {
  /**
   * Agent 业务 ID
   */
  AgentId: string
  /**
   * Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离
   */
  VersionId: string
  /**
   * 进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回）
   */
  EvolutionId: string
  /**
   * 变更 ID（DescribeAgentMemoryEvolution 返回的 ChangeSet[].ChangeId）
   */
  ChangeId: string
  /**
   * 新标题；未传不改；去除首尾空白后不能为空，最长 200 个字符
   */
  Title?: string
  /**
   * 新正文；未传不改；不能为空，最长 10000 个字符
   */
  Body?: string
  /**
   * true 驳回本条（本轮不发布）；false 取消驳回；未传不改
   */
  Rejected?: boolean
  /**
   * 驳回原因，只在 Rejected=true 时使用，最长 512 个字符（超出截断）
   */
  RejectReason?: string
  /**
   * 给本条变更下的冲突组选边；同一冲突组不能重复
   */
  ConflictDecisionSet?: Array<MemoryConflictDecision>
}

/**
 * 变更的脱敏来源。不返回来源 Space（能反查到具体用户）
 */
export interface MemoryEvolutionSource {
  /**
   * 来源的领域标识（脱敏）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * 来源的主题标识（脱敏）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Topic?: string
}

/**
 * DescribeConnectorList请求参数结构体
 */
export interface DescribeConnectorListRequest {
  /**
   * 过滤条件数组，多个 Filter 之间为 AND 关系。支持 Name：Name（名称模糊匹配）/ Status（ACTIVE / DISABLED）/ Source（ENTERPRISE_AGENT / ASSISTANT）
   */
  Filters?: Array<Filter>
  /**
   * 已废弃：服务端不再读取，请使用 Offset/Limit。字段保留仅为过渡兼容，后续下线
   */
  PageNumber?: number
  /**
   * 已废弃：服务端不再读取，请使用 Offset/Limit。字段保留仅为过渡兼容，后续下线
   */
  PageSize?: number
  /**
   * 偏移量，0 基准，缺省 0（标准 CAPI 分页参数）
   */
  Offset?: number
  /**
   * 每页数量，取值 1-100，缺省 20（标准 CAPI 分页参数）
   */
  Limit?: number
}

/**
 * DescribeExternalAgentList返回参数结构体
 */
export interface DescribeExternalAgentListResponse {
  /**
   * 符合条件的外部 Agent 总数
   */
  TotalCount?: number
  /**
   * 外部 Agent 集合（可见卡片全集 ∪ URL 直连型存量 binding 的合并视图）
   */
  ExternalAgentSet?: Array<ExternalAgentInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentVersion请求参数结构体
 */
export interface DescribeAgentVersionRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>版本 ID</p>
   */
  VersionId: string
}

/**
 * MigrateAgentSession返回参数结构体
 */
export interface MigrateAgentSessionResponse {
  /**
   * <p>会话 ID（回显原值，保持不变）</p>
   */
  SessionId?: string
  /**
   * <p>迁移后的会话状态</p>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeScheduledTaskList请求参数结构体
 */
export interface DescribeScheduledTaskListRequest {
  /**
   * <p>偏移量，从 0 开始</p>
   */
  Offset?: number
  /**
   * <p>返回数量，缺省为 20，最大 100</p>
   */
  Limit?: number
  /**
   * <p>过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系。支持的 Filter.Name：TaskName（模糊）、Status（精确 0/1）、AgentId（精确）</p>
   */
  Filters?: Array<Filter>
}

/**
 * TriggerScheduledTask返回参数结构体
 */
export interface TriggerScheduledTaskResponse {
  /**
   * <p>本次触发产生的执行日志 ID</p>
   */
  LogId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgentMemoryEvolutionChange返回参数结构体
 */
export interface ModifyAgentMemoryEvolutionChangeResponse {
  /**
   * 修正后的该条变更
   */
  Change?: MemoryEvolutionChange
  /**
   * 修正后这一轮仍未确认的冲突组数
   */
  UnconfirmedConflictGroupCount?: number
  /**
   * 修正后这一轮被单条驳回的变更数
   */
  RejectedChangeCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAgentMemoryEvolutionReview请求参数结构体
 */
export interface CreateAgentMemoryEvolutionReviewRequest {
  /**
   * Agent 业务 ID
   */
  AgentId: string
  /**
   * Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离
   */
  VersionId: string
  /**
   * 进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回）
   */
  EvolutionId: string
  /**
   * 审批决定：APPROVE（发布所有未驳回的变更）/ REJECT（整轮驳回）
   */
  Decision: string
  /**
   * 审批理由，最长 512 个字符，可空
   */
  Reason?: string
  /**
   * 防重复点击令牌，最长 64 个字符。同一轮同一令牌只产生一次审批，之后返回首次的结果（可能已是终态）。可空
   */
  ClientToken?: string
}

/**
 * 一轮进化的概要
 */
export interface MemoryEvolution {
  /**
   * <p>进化记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvolutionId?: string
  /**
   * <p>整体状态：GENERATING（生成中）/ PENDING_REVIEW（待审）/ SUBMITTING（提交中）/ SUCCEEDED（成功）/ REJECTED（已驳回）/ FAILED（失败）/ EXPIRED（已过期）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>审核状态：PENDING（待审核）/ APPROVED（已通过）/ PARTIALLY_APPROVED（部分通过）/ REJECTED（已驳回）/ INVALID（已失效）。由 Status 与审批记录派生，不适用时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewStatus?: string
  /**
   * <p>生效状态：APPLYING（生效中）/ EFFECTIVE（已生效）/ PARTIALLY_EFFECTIVE（部分生效，暂无数据来源，现阶段不会出现）/ FAILED（生效失败）。不适用时不返回；调用方对未知取值需兜底</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EffectStatus?: string
  /**
   * <p>这一轮的变更总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeCount?: number
  /**
   * <p>被单条驳回（本轮不发布）的变更数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RejectedChangeCount?: number
  /**
   * <p>还没选边的冲突组数（被单条驳回的变更不计）。大于 0 时不能批准</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnconfirmedConflictGroupCount?: number
  /**
   * <p>创建时间（RFC3339，UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredTime?: string
}

/**
 * 跨 Agent 待办里的一轮进化：MemoryEvolution 的字段加上所属 Agent 与版本
 */
export interface MemoryEvolutionTodo {
  /**
   * <p>进化记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EvolutionId?: string
  /**
   * <p>整体状态：GENERATING（生成中）/ PENDING_REVIEW（待审）/ SUBMITTING（提交中）/ SUCCEEDED（成功）/ REJECTED（已驳回）/ FAILED（失败）/ EXPIRED（已过期）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>审核状态：PENDING（待审核）/ APPROVED（已通过）/ PARTIALLY_APPROVED（部分通过）/ REJECTED（已驳回）/ INVALID（已失效）。由 Status 与审批记录派生，不适用时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewStatus?: string
  /**
   * <p>生效状态：APPLYING（生效中）/ EFFECTIVE（已生效）/ PARTIALLY_EFFECTIVE（部分生效，暂无数据来源，现阶段不会出现）/ FAILED（生效失败）。不适用时不返回；调用方对未知取值需兜底</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EffectStatus?: string
  /**
   * <p>这一轮的变更总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeCount?: number
  /**
   * <p>被单条驳回（本轮不发布）的变更数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RejectedChangeCount?: number
  /**
   * <p>还没选边的冲突组数（被单条驳回的变更不计）。大于 0 时不能批准</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnconfirmedConflictGroupCount?: number
  /**
   * <p>创建时间（RFC3339，UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredTime?: string
  /**
   * <p>Agent 业务 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
  /**
   * <p>Agent 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentName?: string
  /**
   * <p>Agent 版本 ID（十进制字符串）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * <p>版本名称，如 prod-3</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionName?: string
}

/**
 * DescribeScheduledTask返回参数结构体
 */
export interface DescribeScheduledTaskResponse {
  /**
   * <p>任务 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskKey?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>任务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>关联 Agent ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
  /**
   * <p>Cron 表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CronExpr?: string
  /**
   * <p>任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>最近执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastRunTime?: string
  /**
   * <p>下次执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextRunTime?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * <p>任务 Agent 配置（Prompt/Model/AgentId）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentConfig?: AgentConfig
  /**
   * <p>生效日期开始时间（YYYY-MM-DD 格式），不传时不限制开始时间</p>
   */
  EffectiveStart?: string
  /**
   * <p>生效日期结束时间（YYYY-MM-DD 格式），不传时不限制结束时间</p>
   */
  EffectiveEnd?: string
  /**
   * <p>投递目标集合（BOT_CHANNEL / WEBHOOK 可并存）</p>
   */
  DeliveryTargetSet?: Array<DeliveryTarget>
  /**
   * <p>调度类型：CRON（周期）/ ONCE（单次）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrequencyType?: string
  /**
   * <p>人类可读的调度描述，按请求语言本地化（如 每天 09:00 / Daily at 09:00）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 定时任务执行聚合统计
 */
export interface ScheduledTaskLogStats {
  /**
   * <p>总执行次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>成功次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * <p>失败次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailedCount?: number
  /**
   * <p>平均执行时长（毫秒）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvgDurationMs?: number
}

/**
 * ModifyScheduledTask请求参数结构体
 */
export interface ModifyScheduledTaskRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务描述</p>
   */
  Description?: string
  /**
   * <p>任务关联的 Agent 配置</p>
   */
  AgentConfig?: AgentConfig
  /**
   * <p>Cron 表达式</p>
   */
  CronExpr?: string
  /**
   * <p>任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用）</p>
   */
  Status?: string
  /**
   * <p>生效日期开始时间（YYYY-MM-DD 格式），传空串清除，不传保持原值</p>
   */
  EffectiveStart?: string
  /**
   * <p>生效日期结束时间（YYYY-MM-DD 格式），传空串清除，不传保持原值</p>
   */
  EffectiveEnd?: string
  /**
   * <p>投递目标集合（部分更新时整体替换）</p>
   */
  DeliveryTargetSet?: Array<DeliveryTarget>
}

/**
 * DescribeAgentSessionList返回参数结构体
 */
export interface DescribeAgentSessionListResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 会话列表
   */
  SessionSet?: Array<SessionItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindExternalAgent请求参数结构体
 */
export interface UnbindExternalAgentRequest {
  /**
   * TMA managed agent 业务 ID
   */
  AgentId: string
  /**
   * 已绑定的外部 A2A agent ID
   */
  A2AAgentId?: string
  /**
   * 绑定记录 ID（自增 ID 字符串）
   */
  BindingId?: string
  /**
   * 版本 ID
   */
  VersionId?: string
}

/**
 * DescribeBuiltinModelList返回参数结构体
 */
export interface DescribeBuiltinModelListResponse {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 内置模型列表（分页后）
   */
  BuiltinModelSet?: Array<BuiltinModel>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMemoryEvolutionReviewList返回参数结构体
 */
export interface DescribeMemoryEvolutionReviewListResponse {
  /**
   * 满足过滤条件的总数
   */
  TotalCount?: number
  /**
   * 待审中 48 小时内到期的数量
   */
  ExpiringSoonCount?: number
  /**
   * 待办列表（分页后），最近创建的在前；空为 []
   */
  ReviewSet?: Array<MemoryEvolutionTodo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindExternalAgent返回参数结构体
 */
export interface BindExternalAgentResponse {
  /**
   * 操作结果状态（大写枚举）：BOUND=已绑定 / UNBOUND=已解绑
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 绑定记录 ID（自增 ID 字符串）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 投递目标
 */
export interface DeliveryTarget {
  /**
   * <p>投递类型：BOT_CHANNEL（IM 渠道投递）或 WEBHOOK（自定义回调）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>是否启用此投递目标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enabled?: boolean
  /**
   * <p>投递配置，按 Type 不同</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Options?: TargetOptions
}

/**
 * Agent 的 A2A 对外互通配置与注册态
 */
export interface A2AConfig {
  /**
   * Agent 级唯一 A2A 开关
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AEnabled?: boolean
  /**
   * 对外 A2A handle（已注册时；仅 DescribeAgent / ModifyAgentA2AConfig 填充）
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2APublicRef?: string
  /**
   * 对外 A2A card 发现地址（已注册时）
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AEndpoint?: string
  /**
   * 注册状态：DRAFT / REGISTERED / DISABLED / NONE / UNKNOWN
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AStatus?: string
}

/**
 * DescribeScheduledTaskLogList请求参数结构体
 */
export interface DescribeScheduledTaskLogListRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
  /**
   * <p>偏移量，从 0 开始</p>
   */
  Offset?: number
  /**
   * <p>返回数量，缺省为 20，最大 100</p>
   */
  Limit?: number
  /**
   * <p>是否返回聚合统计（Stats）</p>
   */
  WithStats?: boolean
  /**
   * <p>过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系</p>
   */
  Filters?: Array<Filter>
}

/**
 * DeleteScheduledTask请求参数结构体
 */
export interface DeleteScheduledTaskRequest {
  /**
   * <p>任务 ID</p>
   */
  TaskId: string
}

/**
 * 一条会话级 Skill 声明
 */
export interface SessionConfigSkill {
  /**
   * 资源来源：builtin（平台内置/市场）| custom（本企业自建）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 资源标识（必填）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 期望版本（可选，空=最新可用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * 授权方企业 ID（仅 authorized 使用，本期保留字段）
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthEnterpriseId?: string
}

/**
 * ModifyScheduledTask返回参数结构体
 */
export interface ModifyScheduledTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgent请求参数结构体
 */
export interface ModifyAgentRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Agent 名称（可选，仅传递需要更新的字段）</p>
   */
  AgentName?: string
  /**
   * <p>Agent 描述（可选）</p>
   */
  Description?: string
  /**
   * <p>头像 URL（可选）</p>
   */
  AvatarUrl?: string
  /**
   * <p>agent记忆功能开关</p>
   */
  MemoryEnabled?: boolean
  /**
   * <p>agent记忆进化开关</p>
   */
  MemoryEvolutionEnabled?: boolean
}

/**
 * CreateAgentMemoryEdit返回参数结构体
 */
export interface CreateAgentMemoryEditResponse {
  /**
   * <p>回显</p>
   */
  Scope?: string
  /**
   * <p>受理状态：通常 QUEUED；Scope=USER 且本人尚无记忆时为 NO_CHANGE；提交平台失败为 FAILED</p>
   */
  Status?: string
  /**
   * <p>Status=FAILED 时的失败原因</p>
   */
  FailureReason?: string
  /**
   * <p>创建时间（RFC3339，UTC）</p>
   */
  CreatedTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * A2A skill 录入项（注册外部 Agent 时传入）
 */
export interface A2ASkillInput {
  /**
   * <p>A2A skill ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2ASkillId?: string
  /**
   * <p>skill 名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>skill 描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<string>
  /**
   * <p>示例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Examples?: Array<string>
}

/**
 * BindExternalAgent请求参数结构体
 */
export interface BindExternalAgentRequest {
  /**
   * TMA managed agent 业务 ID（CloudAgentID）
   */
  AgentId: string
  /**
   * 已注册的外部 A2A agent ID
   */
  A2AAgentId: string
  /**
   * 版本 ID
   */
  VersionId?: string
}

/**
 * 直传 PUT 需要原样携带的请求头
 */
export interface UploadHeader {
  /**
   * <p>请求头名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>请求头取值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * 外部 Agent 列表/详情项
 */
export interface ExternalAgentInfo {
  /**
   * 外部 A2A agent ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AAgentId?: string
  /**
   * 外部 Agent 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 外部 A2A Server URL
注意：此字段可能返回 null，表示取不到有效值。
   */
  Endpoint?: string
  /**
   * 绑定记录 ID（已绑定时返回）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BindingId?: string
  /**
   * 是否已绑定到当前 Agent
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bound?: boolean
  /**
   * 头像地址（取自 provider card 的 iconUrl）
注意：此字段可能返回 null，表示取不到有效值。
   */
  IconUrl?: string
  /**
   * 外部 agent card 声明的版本号
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AVersion?: string
  /**
   * 子 Agent 的最新版本名，返回版本存储名（default / test-N / prod-N），非 V1/V2 展示名。取值规则：有正式版本（prod）时取最新 prod，否则取最新 test，再否则取 default。仅企业 Agent 来源返回（其 A2AVersion 恒为 default）；其他来源或查询失败时不返回。注意：不代表 A2A 调用时实际执行的版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestVersionName?: string
  /**
   * A2A card skills 集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2ASkillSet?: Array<A2ASkillItem>
}

/**
 * DescribeAgentList返回参数结构体
 */
export interface DescribeAgentListResponse {
  /**
   * 符合条件的 Agent 总数
   */
  TotalCount?: number
  /**
   * Agent 列表（分页后）；元素含 A2A / 公网 API 访问开关与地址、创建人 UIN、绑定的企业账号 ID
   */
  AgentSet?: Array<AgentItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAgent返回参数结构体
 */
export interface DeleteAgentResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgentA2AConfig返回参数结构体
 */
export interface ModifyAgentA2AConfigResponse {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>Agent 名称</p>
   */
  AgentName?: string
  /**
   * <p>Agent 描述</p>
   */
  Description?: string
  /**
   * <p>头像 URL</p>
   */
  AvatarUrl?: string
  /**
   * <p>是否调试 Agent</p>
   */
  IsDebug?: boolean
  /**
   * <p>创建时间（RFC3339）</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间（RFC3339）</p>
   */
  ModifiedTime?: string
  /**
   * <p>流量路由配置（VersionId 恒为字符串，防 JS 精度丢失）</p>
   */
  RoutingSet?: Array<RoutingItem>
  /**
   * <p>A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构）</p>
   */
  A2AConfig?: A2AConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云 API 通用过滤结构。多个 Filter 之间为 AND 关系；同一 Filter 内多个 Values 为 OR 关系。
 */
export interface Filter {
  /**
   * 过滤属性名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 过滤值列表（同一 Filter 内多个值为 OR 关系）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<string>
  /**
   * 是否精确匹配，默认 false（模糊匹配）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExactMatch?: boolean
}

/**
 * 内置模型信息
 */
export interface BuiltinModel {
  /**
   * 模型唯一标识
   */
  ModelId?: string
  /**
   * 模型名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 供应商，如 TENCENT、OPENAI、ANTHROPIC、DEEPSEEK 等
注意：此字段可能返回 null，表示取不到有效值。
   */
  Vendor?: string
  /**
   * 最大输出 Token 数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxOutputTokens?: number
  /**
   * 最大输入 Token 数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxInputTokens?: number
  /**
   * 是否支持函数调用（Tool Call）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportsToolCall?: boolean
  /**
   * 是否支持视觉（图片输入）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportsImages?: boolean
  /**
   * 模型是否支持思考。仅用于展示；能否配置思考强度以 ThinkingLevels 和 CanDisableThinking 为准
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportsThinking?: boolean
  /**
   * 可选的思考强度，取值：MINIMAL、LOW、MEDIUM、HIGH、XHIGH、MAX，数组顺序即展示顺序。不包含「关闭」，空数组表示不支持调整强度。在 Agent 版本 Manifest 中配置 thinking.level 时使用对应的小写值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThinkingLevels?: Array<string>
  /**
   * 模型默认的思考强度，取值同 ThinkingLevels；空字符串表示未声明。Agent 版本 Manifest 未配置 thinking 时按模型默认档位运行
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultThinkingLevel?: string
  /**
   * 是否支持关闭思考。为 true 时，可在 Agent 版本 Manifest 中配置 thinking.level 为 disabled
注意：此字段可能返回 null，表示取不到有效值。
   */
  CanDisableThinking?: boolean
  /**
   * 模型中文描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescriptionZh?: string
  /**
   * 模型英文描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescriptionEn?: string
  /**
   * 模型标签列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<string>
  /**
   * 支持的客户端列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Clients?: Array<string>
  /**
   * 服务接入地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceEndpoint?: string
  /**
   * 状态：ENABLED（已启用）/ DISABLED（已停用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 本企业内绑定该模型的 Agent 数（过滤软删除 Agent/版本与调试 Agent）
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentCount?: number
}

/**
 * DescribeUserAccessToken请求参数结构体
 */
export type DescribeUserAccessTokenRequest = null

/**
 * DescribeAgentSessionList请求参数结构体
 */
export interface DescribeAgentSessionListRequest {
  /**
   * 偏移量，从 0 开始
   */
  Offset?: number
  /**
   * 返回数量，缺省为 20，最大 100
   */
  Limit?: number
  /**
   * 排序字段
   */
  SortBy?: string
  /**
   * 排序方向：ASC / DESC
   */
  SortDirection?: string
  /**
   * 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系
   */
  Filters?: Array<Filter>
}

/**
 * 专家列表/详情项
 */
export interface ExpertItem {
  /**
   * <p>专家来源：builtin、custom</p>
   */
  Source?: string
  /**
   * <p>展示名</p>
   */
  DisplayName?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>图标 URL</p>
   */
  Icon?: string
  /**
   * <p>是否启用</p>
   */
  Enabled?: boolean
  /**
   * <p>下载 URL</p>
   */
  DownloadUrl?: string
  /**
   * <p>更新时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>启停状态：enabled、disabled</p>
   */
  Status?: string
  /**
   * <p>专家标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpertId?: string
  /**
   * <p>当前生效版本号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpertVersion?: string
}

/**
 * DescribeAgentMemoryEvolution请求参数结构体
 */
export interface DescribeAgentMemoryEvolutionRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离</p>
   */
  VersionId: string
  /**
   * <p>进化记录 ID（DescribeAgentMemoryEvolutionList / DescribeMemoryEvolutionReviewList 返回）</p>
   */
  EvolutionId: string
  /**
   * <p>偏移量，从 0 开始，缺省 0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，缺省 20，最大 100</p>
   */
  Limit?: number
}

/**
 * DescribeExpertList返回参数结构体
 */
export interface DescribeExpertListResponse {
  /**
   * <p>符合条件的专家总数（按 ID 批量时为实际命中数）</p>
   */
  TotalCount?: number
  /**
   * <p>专家列表</p>
   */
  ExpertSet?: Array<ExpertItem>
  /**
   * <p>全局计数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Counts?: ExpertCounts
  /**
   * <p>Agent 可绑定的专家数量上限，当前默认值为 5。</p>
   */
  MaxBindings?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一条会话级环境变量
 */
export interface SessionConfigEnv {
  /**
   * 环境变量名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 环境变量值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * 自定义请求头键值对
 */
export interface Header {
  /**
   * <p>请求头名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>请求头值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * DescribeSessionArtifactDownloadUrl请求参数结构体
 */
export interface DescribeSessionArtifactDownloadUrlRequest {
  /**
   * <p>物料ID</p>
   */
  ArtifactId: string
  /**
   * <p>产物过期时间</p><p>单位：s</p>
   */
  ExpiredSeconds?: number
}

/**
 * MigrateAgentSession请求参数结构体
 */
export interface MigrateAgentSessionRequest {
  /**
   * <p>待迁移的会话 ID（必填）</p>
   */
  SessionId: string
  /**
   * <p>目标 Agent 业务 ID（必填），必须与 Session 原 Agent 相同</p>
   */
  AgentId: string
  /**
   * <p>目标版本 ID（必填，字符串形式）。需归属同一 Agent 且未被废弃</p>
   */
  TargetVersionId: string
}

/**
 * DescribeAgent返回参数结构体
 */
export interface DescribeAgentResponse {
  /**
   * Agent 业务 ID
   */
  AgentId?: string
  /**
   * Agent 名称
   */
  AgentName?: string
  /**
   * Agent 描述
   */
  Description?: string
  /**
   * 头像 URL
   */
  AvatarUrl?: string
  /**
   * 是否调试 Agent
   */
  IsDebug?: boolean
  /**
   * 创建时间（RFC3339）
   */
  CreatedTime?: string
  /**
   * 更新时间（RFC3339）
   */
  ModifiedTime?: string
  /**
   * 当前活跃 session 数（ACTIVE/CREATING/MIGRATING，未软删）；仅 DescribeAgent 读路径填充，写路径回显不下发
   */
  ActiveSessionCount?: number
  /**
   * 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失）
   */
  RoutingSet?: Array<RoutingItem>
  /**
   * A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构）
   */
  A2AConfig?: A2AConfig
  /**
   * 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值
   */
  AccountId?: string
  /**
   * 创建人 UIN（建号时落库的 SubAccountUin；主账号自建时为主账号 Uin）。未记录时缺省
   */
  CreatorUin?: string
  /**
   * 记忆开关。读路径恒下发（含 false）；字段缺失 = 状态未知，不得当作关闭。仅 DescribeAgent 读路径填充，CreateAgent / ModifyAgent 回显不下发
   */
  MemoryEnabled?: boolean
  /**
   * Agent 进化开关，口径同 MemoryEnabled。当前只存标志，不产生外部副作用
   */
  MemoryEvolutionEnabled?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UploadSessionAttachment返回参数结构体
 */
export interface UploadSessionAttachmentResponse {
  /**
   * <p>会话产物 ID，随 ACP session/prompt 的 _meta[&quot;codebuddy.ai&quot;].artifactIds 下发；三种模式都会返回。</p>
   */
  ArtifactId?: string
  /**
   * <p>仅登记模式返回：COS 预签名上传地址。含签名凭据，禁止写日志或持久化。前端对该地址发 PUT，body 为文件本身。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UploadUrl?: string
  /**
   * <p>仅登记模式返回：PUT 必须原样携带的请求头。当前只含 Content-Type；Content-Length 由浏览器自动生成，其值必须等于登记时的 FileSize。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UploadHeaders?: Array<UploadHeader>
  /**
   * <p>仅登记模式返回：UploadUrl 的失效时间，RFC3339 UTC，默认登记后 30 分钟。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UploadExpiredTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMessageEventList返回参数结构体
 */
export interface DescribeMessageEventListResponse {
  /**
   * <p>消息事件列表</p>
   */
  MessageEventSet?: Array<MessageEvent>
  /**
   * <p>符合过滤条件的事件总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一次对话修改的状态
 */
export interface MemoryEditStatus {
  /**
   * <p>对话修改状态：QUEUED（排队）/ RUNNING（处理中）/ SUCCEEDED（完成）/ NO_CHANGE（无需修改，合法结果而非失败）/ FAILED（失败）/ NEEDS_REVIEW（待核对）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>失败原因，仅 FAILED / NEEDS_REVIEW 返回：DREAM_UNAVAILABLE / RATE_LIMITED / TASK_FAILED / RECEIPT_EXPIRED / SUBMIT_INTERRUPTED</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureReason?: string
  /**
   * <p>写入的条目数，仅 SUCCEEDED / NO_CHANGE 返回；0 是合法值（字段缺失与 0 含义不同）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EntriesWritten?: number
  /**
   * <p>指令的前 100 个字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstructionDigest?: string
  /**
   * <p>操作人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: MemberRef
  /**
   * <p>创建时间（RFC3339，UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>结束时间（RFC3339，UTC），未结束不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishedTime?: string
}

/**
 * CreateAgentVersion返回参数结构体
 */
export interface CreateAgentVersionResponse {
  /**
   * <p>版本 ID</p>
   */
  VersionId?: string
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>版本类型：DEFAULT / TEST / PROD</p>
   */
  VersionType?: string
  /**
   * <p>版本变更说明</p>
   */
  Description?: string
  /**
   * <p>模型标识</p>
   */
  Model?: string
  /**
   * <p>Manifest v2.0 精简 manifest 原文（JSON 字符串）</p>
   */
  Manifest?: string
  /**
   * <p>版本状态：DRAFT / ENABLED / DISABLED</p>
   */
  Status?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间</p>
   */
  ModifiedTime?: string
  /**
   * <p>绑定的沙箱模板 ID；未绑定时为空，创建会话沙箱使用系统默认模板。</p>
   */
  SandboxTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义 MCP 配置原文（JSON 对象，仅允许 mcpServers，形如 {"mcpServers":{...}}）
 */
export interface SessionConfigMCPJson {
  /**
   * mcpServers 映射（JSON Map：key 为 server 名，value 为 {type,url,headers} 对象）
注意：此字段可能返回 null，表示取不到有效值。
   */
  McpServers?: string
}

/**
 * 投递目标配置，按 Type 选用不同字段组
 */
export interface TargetOptions {
  /**
   * <p>渠道类型（BOT_CHANNEL 必填）：FEISHU / DINGTALK / QQ / WECOM_NEW / WECOM_AIBOT / WECHAT_KF</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelType?: string
  /**
   * <p>渠道标识（BOT_CHANNEL 必填）：飞书 appId / 钉钉 appKey / QQ appId / 企微 corpId:agentId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelId?: string
  /**
   * <p>回调 URL（WEBHOOK 必填）：仅允许 http/https，禁止内网地址（SSRF 防护）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
  /**
   * <p>自定义请求头列表，与默认 Content-Type: application/json 合并</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Headers?: Array<Header>
  /**
   * <p>HMAC-SHA256 签名密钥（WEBHOOK 可选）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Secret?: string
  /**
   * <p>接收目标 ID 集合（群 ID / 用户 ID / 频道 ID），BOT_CHANNEL 模式必填，至少一个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecipientIdSet?: Array<string>
}

/**
 * DescribeAgentMemoryEvolutionList返回参数结构体
 */
export interface DescribeAgentMemoryEvolutionListResponse {
  /**
   * 满足过滤条件的进化记录总数
   */
  TotalCount?: number
  /**
   * 进化记录列表（分页后），最近创建的在前；空为 []
   */
  EvolutionSet?: Array<MemoryEvolution>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSessionArtifactList请求参数结构体
 */
export interface DescribeSessionArtifactListRequest {
  /**
   * <p>会话ID</p>
   */
  SessionId?: string
  /**
   * <p>偏移量，从 0 开始，默认 0（按 ID 批量查询时忽略）</p>
   */
  Offset?: number
  /**
   * <p>每页数量，默认 20，最大 200（按 ID 批量查询时忽略）</p>
   */
  Limit?: number
  /**
   * <p>标准过滤条件：ArtifactId（精确，多值 OR，携带即按 ID 批量查询，忽略分页）/ Keyword（模糊）</p>
   */
  Filters?: Array<Filter>
}

/**
 * CreateAgent返回参数结构体
 */
export interface CreateAgentResponse {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>Agent 名称</p>
   */
  AgentName?: string
  /**
   * <p>Agent 描述</p>
   */
  Description?: string
  /**
   * <p>头像 URL</p>
   */
  AvatarUrl?: string
  /**
   * <p>是否调试 Agent</p>
   */
  IsDebug?: boolean
  /**
   * <p>创建时间（RFC3339）</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间（RFC3339）</p>
   */
  ModifiedTime?: string
  /**
   * <p>流量路由配置（VersionId 恒为字符串，防 JS 精度丢失）</p>
   */
  RoutingSet?: Array<RoutingItem>
  /**
   * <p>A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构）</p>
   */
  A2AConfig?: A2AConfig
  /**
   * <p>绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值</p>
   */
  AccountId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentSession请求参数结构体
 */
export interface DescribeAgentSessionRequest {
  /**
   * 会话 ID
   */
  SessionId: string
}

/**
 * CreateAgentMemoryEvolutionReview返回参数结构体
 */
export interface CreateAgentMemoryEvolutionReviewResponse {
  /**
   * 进化记录 ID
   */
  EvolutionId?: string
  /**
   * 审批 ID
   */
  ReviewId?: string
  /**
   * 审批状态：受理时恒为 SUBMITTING（整轮驳回也一样，后台首次跟踪后变为 REJECTED）；命中 ClientToken 时是首次审批当前的状态，可能已是终态
   */
  Status?: string
  /**
   * 发布的变更数，取自 kinfra 审批响应；响应没拿到时用最近一次拉全后的计数
   */
  AcceptedChangeCount?: number
  /**
   * 未发布（被单条驳回）的变更数
   */
  RejectedChangeCount?: number
  /**
   * 审批人
   */
  Reviewer?: MemberRef
  /**
   * 审批时间（RFC3339，UTC）
   */
  CreatedTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 路由项
 */
export interface RoutingItem {
  /**
   * 版本 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * 权重，(0, 1] 之间的浮点百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  Weight?: number
}

/**
 * 会话级环境变量集合
 */
export interface SessionConfigEnvSet {
  /**
   * append（默认）| override；env 仅同 key 覆盖
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 环境变量条目列表；缺省=不动，[]=按 mode 执行
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SessionConfigEnv>
}

/**
 * CreateAgentSession返回参数结构体
 */
export interface CreateAgentSessionResponse {
  /**
   * <p>会话 ID</p>
   */
  SessionId?: string
  /**
   * <p>可用的聊天接入点列表（当前仅含一个 PUBLIC 公网接入点；空数组 = 无可用接入点）</p>
   */
  EndpointSet?: Array<ChatEndpoint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消息内容
 */
export interface MessageEventMessage {
  /**
   * <p>文本内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
  /**
   * <p>Token用量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenUsage?: TokenUsage
  /**
   * <p>用户消息的有序内容块列表，包含文本和附件。</p><p>按顺序渲染各内容块；Type 为 TEXT 时显示 Text，为 ATTACHMENT 时可根据 FileName 和 ArtifactId 显示附件控件。有内容块时避免重复渲染 Content；内容块缺省时回退显示 Content。旧消息只有文件名时不能从文本推断附件 ID。</p>
   */
  ContentBlockSet?: Array<MessageEventContentBlock>
}

/**
 * DescribeScheduledTaskLogList返回参数结构体
 */
export interface DescribeScheduledTaskLogListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>执行日志列表（分页后）</p>
   */
  ScheduledTaskLogSet?: Array<ScheduledTaskLogSummary>
  /**
   * <p>聚合统计（WithStats=true 时返回）</p>
   */
  Stats?: ScheduledTaskLogStats
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgentA2AConfig请求参数结构体
 */
export interface ModifyAgentA2AConfigRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Agent 级唯一 A2A 开关</p>
   */
  A2AEnabled?: boolean
  /**
   * <p>A2A 技能集合（原 A2ASkills）</p>
   */
  A2ASkillSet?: Array<A2ASkillInput>
}

/**
 * 能力介绍的内容块，按 Type 取用对应字段：text 用 Text；image 用 URL/Alt；video 用 URL/Poster/Alt/DurationSeconds
 */
export interface CapabilityBlock {
  /**
   * <p>块类型：text / image / video，其他取值拒绝</p>
   */
  Type: string
  /**
   * <p>文字块正文；Type=text 时必填，最多 2000 字符，不得携带 URL/Poster</p>
   */
  Text?: string
  /**
   * <p>Url</p>
   */
  Url?: string
  /**
   * <p>图片替代文本 / 视频标题，最多 120 字符</p>
   */
  Alt?: string
  /**
   * <p>视频封面；Type=video 时 URL 与 Poster 至少一个，只有 Poster 表示仅封面预览</p>
   */
  Poster?: string
  /**
   * <p>视频时长（秒），仅展示用，0 表示未知，不能为负</p>
   */
  DurationSeconds?: number
}

/**
 * DescribeAgentMemoryEvolution返回参数结构体
 */
export interface DescribeAgentMemoryEvolutionResponse {
  /**
   * <p>进化记录 ID</p>
   */
  EvolutionId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>整体状态，取值同 MemoryEvolution.Status</p>
   */
  Status?: string
  /**
   * <p>审核状态，取值同 MemoryEvolution.ReviewStatus；不适用时不返回</p>
   */
  ReviewStatus?: string
  /**
   * <p>生效状态，取值同 MemoryEvolution.EffectStatus；不适用时不返回</p>
   */
  EffectStatus?: string
  /**
   * <p>创建时间（RFC3339，UTC）</p>
   */
  CreatedTime?: string
  /**
   * <p>到期时间（RFC3339，UTC），估算值：创建时间 + 72 小时</p>
   */
  ExpiredTime?: string
  /**
   * <p>还没选边的冲突组数（被单条驳回的变更不计）</p>
   */
  UnconfirmedConflictGroupCount?: number
  /**
   * <p>被单条驳回的变更数</p>
   */
  RejectedChangeCount?: number
  /**
   * <p>变更总数</p>
   */
  TotalCount?: number
  /**
   * <p>变更列表（分页后）；有冲突组的变更排在最前</p>
   */
  ChangeSet?: Array<MemoryEvolutionChange>
  /**
   * <p>为 true 表示变更暂时读取失败（只会出现在已结束的记录上），不能当作“这一轮没有变更”</p>
   */
  ChangesUnavailable?: boolean
  /**
   * <p>审批历史，最近的在前；空为 []</p>
   */
  ReviewHistorySet?: Array<MemoryEvolutionReview>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAgentSession请求参数结构体
 */
export interface CreateAgentSessionRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>指定版本 ID（可选）。非空且合法时固定使用该版本，跳过 routing_config 权重挑选；指定版本需归属同一 Agent 且未被废弃</p>
   */
  VersionId?: string
  /**
   * <p>会话创建来源，仅用于监控统计，不参与鉴权。</p><p>page 表示页面端，adk 表示 ADK/API；不传或无法识别时统计为 unknown。</p>
   */
  MetricEntry?: string
  /**
   * 会话级临时配置（可选），六类：Skills / Experts / Mcp / SystemPrompt / Model / Envs；只叠加到当前会话，不改 Agent 发布版本、不影响其他会话。
   */
  SessionConfig?: SessionConfig
}

/**
 * CreateAgentVersionFromSource请求参数结构体
 */
export interface CreateAgentVersionFromSourceRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>源版本 ID，同 Agent 下未 DISABLED 的任意版本</p>
   */
  SourceVersionId: string
  /**
   * <p>可选，覆盖源版本的 Model</p>
   */
  Model?: string
  /**
   * <p>可选，覆盖源版本的 Description</p>
   */
  Description?: string
  /**
   * <p>可选，完整 v2.0 manifest JSON 字符串；传入则整体覆盖源版本 manifest</p>
   */
  Manifest?: string
  /**
   * <p>沙箱模板 ID。可选，patch 语义：null 沿用源版本绑定的模板；空串解绑（恢复系统默认模板）；非空时模板须属于当前企业且可用（未删除、状态正常）。</p>
   */
  SandboxTemplateId?: string
}

/**
 * DescribeAgentVersionList返回参数结构体
 */
export interface DescribeAgentVersionListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>版本列表（原 VersionSet；集合名带实体前缀以区分 Skill 版本接口的同名字段）</p>
   */
  AgentVersionSet?: Array<AgentVersionItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgentSession返回参数结构体
 */
export interface ModifyAgentSessionResponse {
  /**
   * 会话 ID
   */
  SessionId?: string
  /**
   * 修改后的会话名称（已去除首尾空白）；只改配置时回显会话当前名称
   */
  SessionName?: string
  /**
   * 本次请求的 SessionConfig 是否已被服务端处理；请求带了配置且处理成功时为 true，未携带配置时缺省
   */
  SessionConfigProcessed?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent 版本列表项（原 AgentVersionSummary / AgentVersionBrief 合并，字段取并集）
 */
export interface AgentVersionItem {
  /**
   * 版本 ID（雪花算法生成的数字字符串，唯一标识）
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
  /**
   * 版本名称，形如 default / test-N / prod-N（N 为同类型版本的自增序号）
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionName?: string
  /**
   * 版本类型（服务端按 VersionName 派生）：DEFAULT（默认版本，可编辑）/ TEST（测试版本，可编辑）/ PROD（生产版本，内容冻结）
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionType?: string
  /**
   * 版本绑定的模型标识；未设置时缺省
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: string
  /**
   * 版本运行时使用的沙箱模板业务 ID；空字符串表示使用默认沙箱
注意：此字段可能返回 null，表示取不到有效值。
   */
  SandboxTemplateId?: string
  /**
   * 版本状态：DRAFT（草稿）/ ENABLED（已启用）/ DISABLED（已停用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>该版本累计承接的会话总数（历史累计值，只增不减）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionCount?: number
  /**
   * 创建时间，RFC3339 UTC 格式（如 2026-08-01T10:00:00Z）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * 更新时间，RFC3339 UTC 格式（如 2026-08-10T15:30:00Z）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * <p>版本发布说明；未填写时不下发该字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>版本发布人标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
}

/**
 * 消息中的文本片段或附件引用，按顺序组成用户可见内容。
 */
export interface MessageEventContentBlock {
  /**
   * <p>内容块类型，用于区分文本和附件。</p><p>枚举值：</p><ul><li>TEXT： 文本内容块，使用 Text 字段。</li><li>ATTACHMENT： 附件内容块，使用 ArtifactId 和 FileName 字段。</li></ul>
   */
  Type?: string
  /**
   * <p>文本内容块的文本；Type 为 TEXT 时用于按顺序展示用户输入。</p>
   */
  Text?: string
  /**
   * <p>附件对应的会话物料 ID，Type 为 ATTACHMENT 时用于识别附件并获取下载链接。</p>
   */
  ArtifactId?: string
  /**
   * <p>附件展示文件名，Type 为 ATTACHMENT 时可用于展示文件控件。</p>
   */
  FileName?: string
}

/**
 * DescribeBuiltinModelList请求参数结构体
 */
export interface DescribeBuiltinModelListRequest {
  /**
   * 偏移量，从 0 开始
   */
  Offset?: number
  /**
   * 返回数量，缺省为 20，最大 100
   */
  Limit?: number
  /**
   * 过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系
   */
  Filters?: Array<Filter>
  /**
   * OneID 企业账号 ID，可选。传入时拉取该账号对应企业的模型（要求当前主账号 UIN 已授权该账号），不传时使用服务配置的企业 ID
   */
  AccountId?: string
}

/**
 * DescribeScheduledTaskLog返回参数结构体
 */
export interface DescribeScheduledTaskLogResponse {
  /**
   * <p>执行日志 ID</p>
   */
  LogId?: string
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * <p>任务唯一标识</p>
   */
  TaskKey?: string
  /**
   * <p>关联会话 ID</p>
   */
  SessionId?: string
  /**
   * <p>触发类型：MANUAL（手动）/ CRON（定时）</p>
   */
  TriggerType?: string
  /**
   * <p>执行状态</p>
   */
  Status?: string
  /**
   * <p>本次执行 Prompt</p>
   */
  Prompt?: string
  /**
   * <p>执行输出内容（完整结果；列表接口 DescribeScheduledTaskLogList 仅返回前 50 字符预览）</p>
   */
  Result?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>执行时长（毫秒）</p>
   */
  DurationMs?: number
  /**
   * <p>投递状态</p>
   */
  DeliveryStatus?: string
  /**
   * <p>投递错误信息</p>
   */
  DeliveryError?: string
  /**
   * <p>创建时间</p>
   */
  CreatedTime?: string
  /**
   * <p>失败原因</p>
   */
  ErrorMessage?: string
  /**
   * <p>会话名称（AgentOS 侧生成的 AI 标题 / 用户改名）；缺失时为空，调用方可兜底展示 SessionId 后缀</p>
   */
  SessionName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话级 Skill 声明集合
 */
export interface SessionConfigSkillSet {
  /**
   * append（默认）追加 | override 覆盖
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * Skill 条目列表；缺省=不动，[]=按 mode 执行
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SessionConfigSkill>
}

/**
 * 一条待审变更
 */
export interface MemoryEvolutionChange {
  /**
   * <p>变更 ID，使用 kinfra 返回的 ID，只在所属进化记录下有效</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChangeId?: string
  /**
   * <p>变更操作：ADD / UPDATE / DELETE。UPDATE / DELETE 暂无目标条目 ID 与修改前正文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operation?: string
  /**
   * <p>领域标识（平台 kebab-case 标识，中文展示名的映射待定）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * <p>主题标识（平台 kebab-case 标识）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Topic?: string
  /**
   * <p>标题</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Title?: string
  /**
   * <p>正文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Body?: string
  /**
   * <p>变更理由</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rationale?: string
  /**
   * <p>支持这条变更的人数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportCount?: number
  /**
   * <p>true 表示本条在本轮不发布</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rejected?: boolean
  /**
   * <p>驳回原因，Rejected 为 true 时有值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RejectReason?: string
  /**
   * <p>脱敏来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceSet?: Array<MemoryEvolutionSource>
  /**
   * <p>冲突组；一条变更可以有多个</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConflictGroupSet?: Array<MemoryEvolutionConflict>
}

/**
 * UploadSessionAttachment请求参数结构体
 */
export interface UploadSessionAttachmentRequest {
  /**
   * <p>目标会话 ID。内容、登记、确认三种模式都必须传。</p>
   */
  SessionId: string
  /**
   * <p>文件名，含扩展名；服务端只取 basename，会剥掉路径。内容模式与登记模式必填，确认模式可省略。</p>
   */
  FileName?: string
  /**
   * <p>文件原始字节的标准 Base64（去掉 data:...;base64, 前缀），空字符串表示空文件。仅内容模式使用：与 FileSize、ArtifactId 三者互斥。受云 API 请求包 10 MB 限制，原文件约 7.5 MB 以内；更大的文件改用 FileSize 登记直传。</p>
   */
  FileContent?: string
  /**
   * <p>登记模式必填：声明的文件字节数，必须与实际上传的字节数一致，也是直传 PUT 的长度约束。与 FileContent、ArtifactId 互斥。超过服务端上限返回 InvalidParameterValue.AttachmentTooLarge。</p>
   */
  FileSize?: number
  /**
   * <p>确认模式必填：登记步骤返回的产物 ID。确认成功后该 ID 才能随 ACP session/prompt 引用。与 FileContent、FileSize 互斥；同一 ID 可重复确认（幂等）。</p>
   */
  ArtifactId?: string
  /**
   * <p>文件 MIME 类型，未知时可省略，省略时按扩展名推断。登记模式下该值写入直传签名，PUT 时必须原样带上同一个值，否则存储拒绝。</p>
   */
  ContentType?: string
}

/**
 * CreateScheduledTask返回参数结构体
 */
export interface CreateScheduledTaskResponse {
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * <p>任务唯一标识</p>
   */
  TaskKey?: string
  /**
   * <p>任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用）</p>
   */
  Status?: string
  /**
   * <p>下次执行时间</p>
   */
  NextRunTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSkillList返回参数结构体
 */
export interface DescribeSkillListResponse {
  /**
   * 符合条件的技能总数（按 ID 批量时为实际命中数）
   */
  TotalCount?: number
  /**
   * 技能列表（仅列表展示所需字段，完整信息走 DescribeSkill）
   */
  SkillSet?: Array<SkillItem>
  /**
   * 全局计数（不受 keyword 影响）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Counts?: SkillCounts
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAgent返回参数结构体
 */
export interface ModifyAgentResponse {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId?: string
  /**
   * <p>Agent 名称</p>
   */
  AgentName?: string
  /**
   * <p>Agent 描述</p>
   */
  Description?: string
  /**
   * <p>头像 URL</p>
   */
  AvatarUrl?: string
  /**
   * <p>是否调试 Agent</p>
   */
  IsDebug?: boolean
  /**
   * <p>创建时间（RFC3339）</p>
   */
  CreatedTime?: string
  /**
   * <p>更新时间（RFC3339）</p>
   */
  ModifiedTime?: string
  /**
   * <p>流量路由配置（VersionId 恒为字符串，防 JS 精度丢失）</p>
   */
  RoutingSet?: Array<RoutingItem>
  /**
   * <p>A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构）</p>
   */
  A2AConfig?: A2AConfig
  /**
   * <p>绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值</p>
   */
  AccountId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMessageEventList请求参数结构体
 */
export interface DescribeMessageEventListRequest {
  /**
   * <p>Session ID</p>
   */
  SessionId: string
  /**
   * <p>Agent ID</p>
   */
  AgentId: string
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认 100，最大 100</p>
   */
  Limit?: number
  /**
   * <p>过滤条件数组，多个 Filter 之间为 AND 关系，同一 Filter 内多个 Values 为 OR 关系</p>
   */
  Filters?: Array<Filter>
  /**
   *
   */
  SubAgentId?: string
}

/**
 * 定时任务列表项
 */
export interface ScheduledTaskSummary {
  /**
   * <p>任务 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务唯一标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskKey?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>关联 Agent ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentId?: string
  /**
   * <p>Cron 表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CronExpr?: string
  /**
   * <p>任务状态：ACTIVE（启用）/ PAUSED（暂停）/ DISABLED（停用）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>最近执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastRunTime?: string
  /**
   * <p>下次执行时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextRunTime?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
  /**
   * <p>任务 Agent 配置（Prompt/Model/AgentId）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentConfig?: AgentConfig
  /**
   * <p>任务描述，与 DescribeScheduledTask 详情同源；有描述返回原文，无描述返回空字符串并保留该键，最长 2000 字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>调度类型：CRON（周期）/ ONCE（单次）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrequencyType?: string
  /**
   * <p>人类可读的调度描述，按请求语言本地化（如 每天 09:00 / Daily at 09:00）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleDesc?: string
  /**
   * <p>任务创建者（内部用户 UUID，与过滤条件 UserId 同源）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
}

/**
 * 一次审批的历史记录
 */
export interface MemoryEvolutionReview {
  /**
   * 审批 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewId?: string
  /**
   * 审批决定：APPROVE / REJECT
注意：此字段可能返回 null，表示取不到有效值。
   */
  Decision?: string
  /**
   * 审批理由
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reason?: string
  /**
   * 审批人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Reviewer?: MemberRef
  /**
   * 这次审批的最终结果：SUCCEEDED / REJECTED / FAILED / NEEDS_REVIEW；跟踪中为空串
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: string
  /**
   * 审批时间（RFC3339，UTC）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedTime?: string
}

/**
 * 全局专家计数
 */
export interface ExpertCounts {
  /**
   * <p>内置专家数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Builtin?: number
  /**
   * <p>自建专家数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Custom?: number
  /**
   * <p>总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
}

/**
 * CreateAgentMemoryEdit请求参数结构体
 */
export interface CreateAgentMemoryEditRequest {
  /**
   * <p>Agent 业务 ID</p>
   */
  AgentId: string
  /**
   * <p>Agent 版本 ID（十进制字符串，与 DescribeAgentVersionList 返回的一致）。必须属于该 Agent；记忆按版本隔离</p>
   */
  VersionId: string
  /**
   * <p>记忆作用域：AGENT（该版本的共享记忆，仅创建人与管理员）/ USER（调用者本人的个人记忆）</p>
   */
  Scope: string
  /**
   * <p>自然语言指令。去除首尾空白后不能为空，且不超过 2000 个 Unicode 字符（按码点计）</p>
   */
  Instruction: string
  /**
   * <p>防重复点击令牌，最长 64 个字符。同一 Space 同一令牌只生成一条修改，之后返回首次的结果。可空</p>
   */
  ClientToken?: string
}

/**
 * ModifyAgentRouting返回参数结构体
 */
export interface ModifyAgentRoutingResponse {
  /**
   * Agent 业务 ID
   */
  AgentId?: string
  /**
   * Agent 名称
   */
  AgentName?: string
  /**
   * Agent 描述
   */
  Description?: string
  /**
   * 头像 URL
   */
  AvatarUrl?: string
  /**
   * 是否调试 Agent
   */
  IsDebug?: boolean
  /**
   * 创建时间（RFC3339）
   */
  CreatedTime?: string
  /**
   * 更新时间（RFC3339）
   */
  ModifiedTime?: string
  /**
   * 流量路由配置（VersionId 恒为字符串，防 JS 精度丢失）
   */
  RoutingSet?: Array<RoutingItem>
  /**
   * A2A 对外互通配置与注册态（只读回显；原四个平铺字段收进结构）
   */
  A2AConfig?: A2AConfig
  /**
   * 绑定的 OneID 企业账号 ID。允许为空：未绑定的存量与新建 Agent 该字段缺省，绑定后回显绑定值
   */
  AccountId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 对一个冲突组的选择
 */
export interface MemoryConflictDecision {
  /**
   * 冲突组 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConflictGroupId?: string
  /**
   * 选择：SIDE_N（N 为正整数），或 REJECT（整组驳回，不发布任何一方）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Candidate?: string
}
