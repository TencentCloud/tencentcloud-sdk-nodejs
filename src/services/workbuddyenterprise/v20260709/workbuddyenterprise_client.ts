/* eslint-disable @typescript-eslint/no-unused-vars */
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
import { AbstractClient } from "../../../common/abstract_client"
import { ClientConfig } from "../../../common/interface"
import {
  DeleteAgentRequest,
  A2ASkillItem,
  AgentItem,
  AgentConfig,
  ModifyAgentRoutingRequest,
  CreateAgentVersionRequest,
  ModifyAgentVersionRequest,
  MemoryEvolutionSide,
  DescribeAgentSessionResponse,
  CreateAgentMemoryImportRequest,
  SessionConfig,
  UnbindExternalAgentResponse,
  CreateAgentMemoryImportResponse,
  DeleteSessionArtifactListRequest,
  TokenUsage,
  DescribeAgentMemoryEvolutionListRequest,
  ConnectorInfo,
  SessionConfigMCP,
  CreateAgentVersionFromSourceResponse,
  SessionArtifactDetail,
  MessageEventToolCall,
  DescribeScheduledTaskRequest,
  MemoryScopeSummary,
  MemoryEvolutionConflict,
  CapabilityIntro,
  SessionConfigMCPSet,
  MessageEvent,
  DescribeAgentRequest,
  TriggerScheduledTaskRequest,
  DescribeAgentMemorySummaryResponse,
  DescribeSessionArtifactListResponse,
  DescribeAgentVersionListRequest,
  SkillItem,
  DescribeMemoryEvolutionReviewListRequest,
  ConnectorRefInput,
  SessionItem,
  MemoryImportStatus,
  DescribeExpertListRequest,
  DescribeScheduledTaskLogRequest,
  DescribeAgentVersionResponse,
  DeleteScheduledTaskResponse,
  ModifyAgentVersionResponse,
  SessionConfigSystemPrompt,
  SkillCounts,
  SessionConfigExpert,
  DescribeExternalAgentRequest,
  CreateAgentRequest,
  DescribeSessionArtifactDownloadUrlResponse,
  SessionConfigExpertSet,
  DescribeConnectorListResponse,
  DescribeExternalAgentResponse,
  ChatEndpoint,
  DeleteSessionArtifactListResponse,
  DescribeSkillListRequest,
  CreateScheduledTaskRequest,
  DescribeExternalAgentListRequest,
  ModifyAgentSessionRequest,
  DescribeScheduledTaskListResponse,
  DescribeUserAccessTokenResponse,
  DescribeAgentListRequest,
  DescribeAgentMemorySummaryRequest,
  ScheduledTaskLogSummary,
  MemberRef,
  ModifyAgentMemoryEvolutionChangeRequest,
  MemoryEvolutionSource,
  DescribeConnectorListRequest,
  DescribeExternalAgentListResponse,
  DescribeAgentVersionRequest,
  MigrateAgentSessionResponse,
  DescribeScheduledTaskListRequest,
  TriggerScheduledTaskResponse,
  ModifyAgentMemoryEvolutionChangeResponse,
  CreateAgentMemoryEvolutionReviewRequest,
  MemoryEvolution,
  MemoryEvolutionTodo,
  DescribeScheduledTaskResponse,
  ScheduledTaskLogStats,
  ModifyScheduledTaskRequest,
  DescribeAgentSessionListResponse,
  UnbindExternalAgentRequest,
  DescribeBuiltinModelListResponse,
  DescribeMemoryEvolutionReviewListResponse,
  BindExternalAgentResponse,
  DeliveryTarget,
  A2AConfig,
  DescribeScheduledTaskLogListRequest,
  DeleteScheduledTaskRequest,
  SessionConfigSkill,
  ModifyScheduledTaskResponse,
  ModifyAgentRequest,
  CreateAgentMemoryEditResponse,
  A2ASkillInput,
  BindExternalAgentRequest,
  UploadHeader,
  ExternalAgentInfo,
  DescribeAgentListResponse,
  DeleteAgentResponse,
  ModifyAgentA2AConfigResponse,
  Filter,
  BuiltinModel,
  DescribeUserAccessTokenRequest,
  DescribeAgentSessionListRequest,
  ExpertItem,
  DescribeAgentMemoryEvolutionRequest,
  DescribeExpertListResponse,
  SessionConfigEnv,
  Header,
  DescribeSessionArtifactDownloadUrlRequest,
  MigrateAgentSessionRequest,
  DescribeAgentResponse,
  UploadSessionAttachmentResponse,
  DescribeMessageEventListResponse,
  MemoryEditStatus,
  CreateAgentVersionResponse,
  SessionConfigMCPJson,
  TargetOptions,
  DescribeAgentMemoryEvolutionListResponse,
  DescribeSessionArtifactListRequest,
  CreateAgentResponse,
  DescribeAgentSessionRequest,
  CreateAgentMemoryEvolutionReviewResponse,
  RoutingItem,
  SessionConfigEnvSet,
  CreateAgentSessionResponse,
  MessageEventMessage,
  DescribeScheduledTaskLogListResponse,
  ModifyAgentA2AConfigRequest,
  CapabilityBlock,
  DescribeAgentMemoryEvolutionResponse,
  CreateAgentSessionRequest,
  CreateAgentVersionFromSourceRequest,
  DescribeAgentVersionListResponse,
  ModifyAgentSessionResponse,
  AgentVersionItem,
  MessageEventContentBlock,
  DescribeBuiltinModelListRequest,
  DescribeScheduledTaskLogResponse,
  SessionConfigSkillSet,
  MemoryEvolutionChange,
  UploadSessionAttachmentRequest,
  CreateScheduledTaskResponse,
  DescribeSkillListResponse,
  ModifyAgentResponse,
  DescribeMessageEventListRequest,
  ScheduledTaskSummary,
  MemoryEvolutionReview,
  ExpertCounts,
  CreateAgentMemoryEditRequest,
  ModifyAgentRoutingResponse,
  MemoryConflictDecision,
} from "./workbuddyenterprise_models"

/**
 * workbuddyenterprise client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("workbuddyenterprise.tencentcloudapi.com", "2026-07-09", clientConfig)
  }

  /**
   * 查询指定企业下的连接器列表（PageNumber/PageSize 分页，支持名称模糊与状态、来源过滤）。
   */
  async DescribeConnectorList(
    req: DescribeConnectorListRequest,
    cb?: (error: string, rep: DescribeConnectorListResponse) => void
  ): Promise<DescribeConnectorListResponse> {
    return this.request("DescribeConnectorList", req, cb)
  }

  /**
   * 解除外部 agent 与 managed agent 的绑定
   */
  async UnbindExternalAgent(
    req: UnbindExternalAgentRequest,
    cb?: (error: string, rep: UnbindExternalAgentResponse) => void
  ): Promise<UnbindExternalAgentResponse> {
    return this.request("UnbindExternalAgent", req, cb)
  }

  /**
   * 查询单个 Agent 会话详情：返回会话基础信息（会话名称 / Agent / 版本 / 状态 / 来源 / 发起人）与可用的聊天接入点列表（EndpointSet）。数据面鉴权走 DescribeUserAccessToken 的用户级访问令牌。
   */
  async DescribeAgentSession(
    req: DescribeAgentSessionRequest,
    cb?: (error: string, rep: DescribeAgentSessionResponse) => void
  ): Promise<DescribeAgentSessionResponse> {
    return this.request("DescribeAgentSession", req, cb)
  }

  /**
   * 分页查询 Expert 列表，支持关键词、分类、发布状态过滤。
   */
  async DescribeExpertList(
    req: DescribeExpertListRequest,
    cb?: (error: string, rep: DescribeExpertListResponse) => void
  ): Promise<DescribeExpertListResponse> {
    return this.request("DescribeExpertList", req, cb)
  }

  /**
   * 查询单条自动化任务执行日志的详细信息。
   */
  async DescribeScheduledTaskLog(
    req: DescribeScheduledTaskLogRequest,
    cb?: (error: string, rep: DescribeScheduledTaskLogResponse) => void
  ): Promise<DescribeScheduledTaskLogResponse> {
    return this.request("DescribeScheduledTaskLog", req, cb)
  }

  /**
   * 向已有会话上传一份附件。调用方需要具备该会话的写入权限。文件内容使用标准 Base64 编码，保存成功后返回产物 ID，可在该会话的下一条消息中引用。
   */
  async UploadSessionAttachment(
    req: UploadSessionAttachmentRequest,
    cb?: (error: string, rep: UploadSessionAttachmentResponse) => void
  ): Promise<UploadSessionAttachmentResponse> {
    return this.request("UploadSessionAttachment", req, cb)
  }

  /**
   * 查询单个版本的详细信息，包括 Manifest、Model、状态等。
   */
  async DescribeAgentVersion(
    req: DescribeAgentVersionRequest,
    cb?: (error: string, rep: DescribeAgentVersionResponse) => void
  ): Promise<DescribeAgentVersionResponse> {
    return this.request("DescribeAgentVersion", req, cb)
  }

  /**
   * 列某 managed agent 绑定的外部 agent 列表
   */
  async DescribeExternalAgentList(
    req: DescribeExternalAgentListRequest,
    cb?: (error: string, rep: DescribeExternalAgentListResponse) => void
  ): Promise<DescribeExternalAgentListResponse> {
    return this.request("DescribeExternalAgentList", req, cb)
  }

  /**
   * 跨 Agent 的待审列表：调用者作为创建人或管理员、且已开启记忆的所有 Agent 下的进化记录，供管理台首页待办与侧栏角标使用。云下普通成员只看自己创建的 Agent，超管与云上调用者不收敛。数据来自 WMA 待办表，不实时查询 kinfra，最多滞后一个发现周期（默认 15 分钟加抖动）。角标取数传 Limit=1 只读 TotalCount（Limit=0 按默认 20 条处理）。
   */
  async DescribeMemoryEvolutionReviewList(
    req: DescribeMemoryEvolutionReviewListRequest,
    cb?: (error: string, rep: DescribeMemoryEvolutionReviewListResponse) => void
  ): Promise<DescribeMemoryEvolutionReviewListResponse> {
    return this.request("DescribeMemoryEvolutionReviewList", req, cb)
  }

  /**
   * 修改会话名称、更新会话级配置，或两者同时进行。
   */
  async ModifyAgentSession(
    req: ModifyAgentSessionRequest,
    cb?: (error: string, rep: ModifyAgentSessionResponse) => void
  ): Promise<ModifyAgentSessionResponse> {
    return this.request("ModifyAgentSession", req, cb)
  }

  /**
   * 查询指定 Agent 下的版本列表，支持分页和版本类型过滤。
   */
  async DescribeAgentVersionList(
    req: DescribeAgentVersionListRequest,
    cb?: (error: string, rep: DescribeAgentVersionListResponse) => void
  ): Promise<DescribeAgentVersionListResponse> {
    return this.request("DescribeAgentVersionList", req, cb)
  }

  /**
   * 按 Scope 提交一条自然语言修改指令，立即返回受理状态，最终结果通过 DescribeAgentMemorySummary 的 LatestEdit 查看。Scope=AGENT 仅创建人与管理员；Scope=USER 修改调用者本人的个人记忆，本人尚无记忆时直接返回 NO_CHANGE 且不创建 Space。同一 Space 的修改串行排队。记忆已关闭的 Agent 不接受修改。
   */
  async CreateAgentMemoryEdit(
    req: CreateAgentMemoryEditRequest,
    cb?: (error: string, rep: CreateAgentMemoryEditResponse) => void
  ): Promise<CreateAgentMemoryEditResponse> {
    return this.request("CreateAgentMemoryEdit", req, cb)
  }

  /**
   * 将指定会话迁移到目标版本。SessionID / RuntimeID 保持不变，通过 AgentOS UpdateSession 在原沙箱上更新 manifest 到新版本；AgentId 必须与原 Session 一致（禁止跨 Agent 迁移）；ChatToken 复用旧值不轮转。
   */
  async MigrateAgentSession(
    req: MigrateAgentSessionRequest,
    cb?: (error: string, rep: MigrateAgentSessionResponse) => void
  ): Promise<MigrateAgentSessionResponse> {
    return this.request("MigrateAgentSession", req, cb)
  }

  /**
   * 删除指定的物料，删除后不可恢复。
   */
  async DeleteSessionArtifactList(
    req: DeleteSessionArtifactListRequest,
    cb?: (error: string, rep: DeleteSessionArtifactListResponse) => void
  ): Promise<DeleteSessionArtifactListResponse> {
    return this.request("DeleteSessionArtifactList", req, cb)
  }

  /**
   * 覆盖式写入 Agent 路由配置（版本权重）。所有 VersionId 必须属于同一 Agent 且未弃用；允许空数组（下线 Agent 对外流量）；非空时权重总和须等于 1。
   */
  async ModifyAgentRouting(
    req: ModifyAgentRoutingRequest,
    cb?: (error: string, rep: ModifyAgentRoutingResponse) => void
  ): Promise<ModifyAgentRoutingResponse> {
    return this.request("ModifyAgentRouting", req, cb)
  }

  /**
   * 创建自动化任务。AgentConfig 由上游传入，managed-agent 仅做协议透传。
   */
  async CreateScheduledTask(
    req: CreateScheduledTaskRequest,
    cb?: (error: string, rep: CreateScheduledTaskResponse) => void
  ): Promise<CreateScheduledTaskResponse> {
    return this.request("CreateScheduledTask", req, cb)
  }

  /**
   * 分页查询 Skill 列表，支持关键词、分类、发布状态过滤。
   */
  async DescribeSkillList(
    req: DescribeSkillListRequest,
    cb?: (error: string, rep: DescribeSkillListResponse) => void
  ): Promise<DescribeSkillListResponse> {
    return this.request("DescribeSkillList", req, cb)
  }

  /**
   * 分页查询企业下所有会话（跨 Agent）：支持按 SessionId / Status / AgentId / UserId 过滤，按创建 / 更新时间排序，返回会话摘要列表。
   */
  async DescribeAgentSessionList(
    req: DescribeAgentSessionListRequest,
    cb?: (error: string, rep: DescribeAgentSessionListResponse) => void
  ): Promise<DescribeAgentSessionListResponse> {
    return this.request("DescribeAgentSessionList", req, cb)
  }

  /**
   * 查询当前企业的内置模型列表，支持分页与过滤，内置模型由平台预置，企业可按需启用/停用。过滤字段支持：ModelId（模型ID，模糊）、Name（模型名称，模糊）、Vendor（供应商，模糊）、Status（状态，精确：enabled/disabled）。出参中的 SupportsThinking、ThinkingLevels、DefaultThinkingLevel、CanDisableThinking 描述模型的思考能力，用于配置 Agent 版本 Manifest 中的 thinking。
   */
  async DescribeBuiltinModelList(
    req: DescribeBuiltinModelListRequest,
    cb?: (error: string, rep: DescribeBuiltinModelListResponse) => void
  ): Promise<DescribeBuiltinModelListResponse> {
    return this.request("DescribeBuiltinModelList", req, cb)
  }

  /**
   * 整轮批准或驳回，仅 Agent 创建人与管理员可调用。批准发布所有未被单条驳回的变更，整轮驳回全部不发布。提交时实时校验：这一轮必须仍在待审；批准时重新拉取变更，确认没有未确认的冲突组（整轮驳回不受限）。批准不等于已写入：受理时 Status 恒为 SUBMITTING，后台跟踪到 SUCCEEDED 才算生效。同一轮的修正与审批按序处理；ClientToken 防止重复点击产生两次审批。记忆已关闭的 Agent 不接受审批。
   */
  async CreateAgentMemoryEvolutionReview(
    req: CreateAgentMemoryEvolutionReviewRequest,
    cb?: (error: string, rep: CreateAgentMemoryEvolutionReviewResponse) => void
  ): Promise<CreateAgentMemoryEvolutionReviewResponse> {
    return this.request("CreateAgentMemoryEvolutionReview", req, cb)
  }

  /**
   * 修改 Agent 基础信息（名称、描述、头像）。AgentName / Description / AvatarUrl 均为可选，仅传递需要更新的字段。
   */
  async ModifyAgent(
    req: ModifyAgentRequest,
    cb?: (error: string, rep: ModifyAgentResponse) => void
  ): Promise<ModifyAgentResponse> {
    return this.request("ModifyAgent", req, cb)
  }

  /**
     * 创建一个新的 Managed Agent，同时自动生成 default 版本。配置采用 Manifest v2.0。

Manifest v2.0结构见数据结构 AgentManifest，字段明细与校验规则见[《Agent Manifest 字段说明》](https://cloud.tencent.com/document/product/1831/139534)。
     */
  async CreateAgent(
    req: CreateAgentRequest,
    cb?: (error: string, rep: CreateAgentResponse) => void
  ): Promise<CreateAgentResponse> {
    return this.request("CreateAgent", req, cb)
  }

  /**
   * 修正一条待审变更：标题与正文、冲突选边、驳回或取消驳回本条，仅 Agent 创建人与管理员可调用。Title / Body / Rejected 未传即不改，至少要有一项改动；RejectReason 只在 Rejected=true 时使用。这一轮必须仍在待审。修正与审批按 Run 串行，另一个操作进行中时返回 ResourceInUse.MemoryEvolutionBusy。成功后返回修正后的该条变更与重新拉全计算的计数。不开放 Domain / Topic 编辑。
   */
  async ModifyAgentMemoryEvolutionChange(
    req: ModifyAgentMemoryEvolutionChangeRequest,
    cb?: (error: string, rep: ModifyAgentMemoryEvolutionChangeResponse) => void
  ): Promise<ModifyAgentMemoryEvolutionChangeResponse> {
    return this.request("ModifyAgentMemoryEvolutionChange", req, cb)
  }

  /**
   * 部分更新自动化任务配置（Patch 语义：仅传递需要更新的字段），支持启停状态切换。
   */
  async ModifyScheduledTask(
    req: ModifyScheduledTaskRequest,
    cb?: (error: string, rep: ModifyScheduledTaskResponse) => void
  ): Promise<ModifyScheduledTaskResponse> {
    return this.request("ModifyScheduledTask", req, cb)
  }

  /**
   * 基于源版本创建新版本：Manifest / Model / Description 传入即整体覆盖，未传则沿用源版本。
   */
  async CreateAgentVersionFromSource(
    req: CreateAgentVersionFromSourceRequest,
    cb?: (error: string, rep: CreateAgentVersionFromSourceResponse) => void
  ): Promise<CreateAgentVersionFromSourceResponse> {
    return this.request("CreateAgentVersionFromSource", req, cb)
  }

  /**
   * 一次返回该版本两级记忆的概览，以及最近一次对话修改与最近一次导入。Agent 级（AgentMemory）仅创建人与管理员可见，其他人只返回 Visible=false 且不含任何内容；个人级（UserMemory）恒为调用者本人，管理员也看不到他人的。只读平台已保存的概览，不触发重新生成，不创建 Space。记忆关闭时已有概览照常返回并带 MemoryEnabled=false。
   */
  async DescribeAgentMemorySummary(
    req: DescribeAgentMemorySummaryRequest,
    cb?: (error: string, rep: DescribeAgentMemorySummaryResponse) => void
  ): Promise<DescribeAgentMemorySummaryResponse> {
    return this.request("DescribeAgentMemorySummary", req, cb)
  }

  /**
   * 分页查询自动化任务列表，支持按任务名称、状态、Agent 过滤。
   */
  async DescribeScheduledTaskList(
    req: DescribeScheduledTaskListRequest,
    cb?: (error: string, rep: DescribeScheduledTaskListResponse) => void
  ): Promise<DescribeScheduledTaskListResponse> {
    return this.request("DescribeScheduledTaskList", req, cb)
  }

  /**
   * 把外部 agent 绑定到某 managed agent
   */
  async BindExternalAgent(
    req: BindExternalAgentRequest,
    cb?: (error: string, rep: BindExternalAgentResponse) => void
  ): Promise<BindExternalAgentResponse> {
    return this.request("BindExternalAgent", req, cb)
  }

  /**
   * 审批详情：变更列表、冲突组、单条驳回状态与审批历史，仅 Agent 创建人与管理员可调用。变更由服务端向 kinfra 拉全后在内存里分页（Offset / Limit 分页的是 ChangeSet），并顺带刷新计数。待审的记录读取变更失败时直接返回 ResourceUnavailable.MemoryBackend；已结束的记录读取失败时 ChangesUnavailable=true。来源只含脱敏后的 domain / topic，不返回来源 Space。
   */
  async DescribeAgentMemoryEvolution(
    req: DescribeAgentMemoryEvolutionRequest,
    cb?: (error: string, rep: DescribeAgentMemoryEvolutionResponse) => void
  ): Promise<DescribeAgentMemoryEvolutionResponse> {
    return this.request("DescribeAgentMemoryEvolution", req, cb)
  }

  /**
   * 分页查询会话物料列表。
   */
  async DescribeSessionArtifactList(
    req: DescribeSessionArtifactListRequest,
    cb?: (error: string, rep: DescribeSessionArtifactListResponse) => void
  ): Promise<DescribeSessionArtifactListResponse> {
    return this.request("DescribeSessionArtifactList", req, cb)
  }

  /**
   * 查询某 managed agent 绑定的单个外部 agent 详情
   */
  async DescribeExternalAgent(
    req: DescribeExternalAgentRequest,
    cb?: (error: string, rep: DescribeExternalAgentResponse) => void
  ): Promise<DescribeExternalAgentResponse> {
    return this.request("DescribeExternalAgent", req, cb)
  }

  /**
   * 查询单个自动化任务的详细信息。
   */
  async DescribeScheduledTask(
    req: DescribeScheduledTaskRequest,
    cb?: (error: string, rep: DescribeScheduledTaskResponse) => void
  ): Promise<DescribeScheduledTaskResponse> {
    return this.request("DescribeScheduledTask", req, cb)
  }

  /**
   * 手动触发一次自动化任务执行，返回执行日志 ID。
   */
  async TriggerScheduledTask(
    req: TriggerScheduledTaskRequest,
    cb?: (error: string, rep: TriggerScheduledTaskResponse) => void
  ): Promise<TriggerScheduledTaskResponse> {
    return this.request("TriggerScheduledTask", req, cb)
  }

  /**
   * 为指定 Agent 创建新的会话，返回会话 ID 和聊天凭证。
   */
  async CreateAgentSession(
    req: CreateAgentSessionRequest,
    cb?: (error: string, rep: CreateAgentSessionResponse) => void
  ): Promise<CreateAgentSessionResponse> {
    return this.request("CreateAgentSession", req, cb)
  }

  /**
   * 获取会话物料下载链接。
   */
  async DescribeSessionArtifactDownloadUrl(
    req: DescribeSessionArtifactDownloadUrlRequest,
    cb?: (error: string, rep: DescribeSessionArtifactDownloadUrlResponse) => void
  ): Promise<DescribeSessionArtifactDownloadUrlResponse> {
    return this.request("DescribeSessionArtifactDownloadUrl", req, cb)
  }

  /**
   * 修改 Agent 的 A2A 配置。A2AEnabled 是 Agent 级唯一开关，与具体版本和流量分发策略无关。
   */
  async ModifyAgentA2AConfig(
    req: ModifyAgentA2AConfigRequest,
    cb?: (error: string, rep: ModifyAgentA2AConfigResponse) => void
  ): Promise<ModifyAgentA2AConfigResponse> {
    return this.request("ModifyAgentA2AConfig", req, cb)
  }

  /**
   * 该版本的进化记录，仅 Agent 创建人与管理员可调用。打开时服务端先立即向 kinfra 拉取一次（按 Space 限频，拉取失败不影响列表，返回已有数据）。Status=PENDING_REVIEW 时的 TotalCount 是“进化记录”页签红点的数据源。记忆关闭时仍可查看已有记录。
   */
  async DescribeAgentMemoryEvolutionList(
    req: DescribeAgentMemoryEvolutionListRequest,
    cb?: (error: string, rep: DescribeAgentMemoryEvolutionListResponse) => void
  ): Promise<DescribeAgentMemoryEvolutionListResponse> {
    return this.request("DescribeAgentMemoryEvolutionList", req, cb)
  }

  /**
   * 按 Session 分页查询消息事件
   */
  async DescribeMessageEventList(
    req: DescribeMessageEventListRequest,
    cb?: (error: string, rep: DescribeMessageEventListResponse) => void
  ): Promise<DescribeMessageEventListResponse> {
    return this.request("DescribeMessageEventList", req, cb)
  }

  /**
     * 原地更新 default 或 test 版本的 Manifest / Model / Description / SandboxTemplateId / ConnectorSet，五个可选字段至少提供一个。ConnectorSet 为全量覆盖语义：缺省表示不改动连接器绑定；空数组表示解绑全部连接器。
Manifest v2.0结构见数据结构 AgentManifest，字段明细与校验规则见[《Agent Manifest 字段说明》](https://cloud.tencent.com/document/product/1831/139534)。
     */
  async ModifyAgentVersion(
    req: ModifyAgentVersionRequest,
    cb?: (error: string, rep: ModifyAgentVersionResponse) => void
  ): Promise<ModifyAgentVersionResponse> {
    return this.request("ModifyAgentVersion", req, cb)
  }

  /**
   * 查询单个 Agent 的详细信息，包括基础配置和路由配置。
   */
  async DescribeAgent(
    req: DescribeAgentRequest,
    cb?: (error: string, rep: DescribeAgentResponse) => void
  ): Promise<DescribeAgentResponse> {
    return this.request("DescribeAgent", req, cb)
  }

  /**
   * 分页查询自动化任务执行日志列表，支持状态和时间范围过滤，可选返回聚合统计。
   */
  async DescribeScheduledTaskLogList(
    req: DescribeScheduledTaskLogListRequest,
    cb?: (error: string, rep: DescribeScheduledTaskLogListResponse) => void
  ): Promise<DescribeScheduledTaskLogListResponse> {
    return this.request("DescribeScheduledTaskLogList", req, cb)
  }

  /**
   * 根据调用者的 Uin / SubAccountUin 调用 OneID 换取用户级 access_token。换取到的 token 是 OneID 用户身份的短期凭证，供调用方以用户身份访问 OneID 开平接口。默认开启 JIT，SubAccountUin 不存在时自动在目标企业下创建影子用户。
   */
  async DescribeUserAccessToken(
    req?: DescribeUserAccessTokenRequest,
    cb?: (error: string, rep: DescribeUserAccessTokenResponse) => void
  ): Promise<DescribeUserAccessTokenResponse> {
    return this.request("DescribeUserAccessToken", req, cb)
  }

  /**
   * 删除指定的 Agent 及其所有版本。删除后不可恢复。
   */
  async DeleteAgent(
    req: DeleteAgentRequest,
    cb?: (error: string, rep: DeleteAgentResponse) => void
  ): Promise<DeleteAgentResponse> {
    return this.request("DeleteAgent", req, cb)
  }

  /**
   * 删除指定的自动化任务。删除后不可恢复。
   */
  async DeleteScheduledTask(
    req: DeleteScheduledTaskRequest,
    cb?: (error: string, rep: DeleteScheduledTaskResponse) => void
  ): Promise<DeleteScheduledTaskResponse> {
    return this.request("DeleteScheduledTask", req, cb)
  }

  /**
     * 完全新建版本：外部准备完整 Manifest 后直接传入，不引用任何已有版本。
Manifest v2.0结构见数据结构 AgentManifest，字段明细与校验规则见[《Agent Manifest 字段说明》](https://cloud.tencent.com/document/product/1831/139534)。
     */
  async CreateAgentVersion(
    req: CreateAgentVersionRequest,
    cb?: (error: string, rep: CreateAgentVersionResponse) => void
  ): Promise<CreateAgentVersionResponse> {
    return this.request("CreateAgentVersion", req, cb)
  }

  /**
   * 查询当前企业的 Agent 列表，支持分页、过滤和排序。
   */
  async DescribeAgentList(
    req: DescribeAgentListRequest,
    cb?: (error: string, rep: DescribeAgentListResponse) => void
  ): Promise<DescribeAgentListResponse> {
    return this.request("DescribeAgentList", req, cb)
  }

  /**
   * 按 Scope 导入文本：后端切分（每段不超过 9000 个字符）并按顺序逐段写入，立即返回受理结果，进度通过 DescribeAgentMemorySummary 的 LatestImport 查看。Content 最多 100000 个 Unicode 字符，切分后最多 50 段。同一 Space 上一次导入未结束时返回 ResourceInUse.MemoryImportRunning。重试：重新提交同一段文本即可，24 小时内已成功的段由平台去重复用，只重写失败的段。
   */
  async CreateAgentMemoryImport(
    req: CreateAgentMemoryImportRequest,
    cb?: (error: string, rep: CreateAgentMemoryImportResponse) => void
  ): Promise<CreateAgentMemoryImportResponse> {
    return this.request("CreateAgentMemoryImport", req, cb)
  }
}
