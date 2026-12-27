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
 * DeleteSkillShare请求参数结构体
 */
export interface DeleteSkillShareRequest {
  /**
   * <p>申请备注，必填（弹窗&quot;申请备注&quot;）</p>
   */
  ApplyRemark: string
  /**
   * <p>原 Skill ID，必填（前端无须感知 _shared 后缀）</p>
   */
  SkillId: string
  /**
   * <p>空间ID，必填</p>
   */
  SpaceId: string
  /**
   * <p>原版本 ID，必填（与 CreateSkillShare 上架时传的同一 version_id）</p>
   */
  VersionId: string
}

/**
 * ToolConfig
 */
export interface ToolConfig {
  /**
   * <p>API工具配置信息</p>
   */
  ApiToolConfig?: ApiToolConfig
  /**
   * <p>应用配置信息</p>
   */
  AppToolConfig?: AppToolConfig
  /**
   * <p>代码工具配置信息</p>
   */
  CodeToolConfig?: CodeToolConfig
  /**
   * <p>MCP工具配置信息</p>
   */
  MCPToolConfig?: MCPToolConfig
}

/**
 * SkillClassification Skill 分类与来源信息。
 */
export interface SkillClassification {
  /**
   * Skill 计费类型

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 免费 |
| 1 | 付费 |
   */
  BillingType: number
  /**
   * Skill 内置来源，仅在 create_type 为 SKILL_CREATE_TYPE_BUILTIN 时生效

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 占位 |
| 1 | ADP 专有 |
| 2 | 腾讯专有 |
| 3 | SkillHub |
| 99 | 其他 |
   */
  BuiltinSource: number
  /**
   * Skill 分类
   */
  CategoryKey: string
  /**
   * Skill 创建方式

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 占位 |
| 1 | 文件上传 |
| 2 | 由企业级共享流程生成 |
| 3 | AIGC 生成 |
| 99 | 内置 Skill |
   */
  CreateType: number
  /**
   * Skill 提供方类型

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 占位 |
| 1 | 官方 |
| 2 | 第三方 |
| 3 | 自定义 |
| 4 | 自定义企业级共享 |
   */
  ProviderType: number
  /**
   * Skill 来源链接
   */
  SourceLink: string
}

/**
 * 检索输入
 */
export interface SearchInput {
  /**
   * <p>图片 URL 列表</p>
   */
  ImageUrlList?: Array<string>
  /**
   * <p>问题</p>
   */
  Question?: string
  /**
   * <p>拆解的子问题列表</p>
   */
  SubQuestionList?: Array<string>
}

/**
 * Agent高级设置
 */
export interface AgentAdvancedConfig {
  /**
   * <p>最大推理轮数</p>
   */
  MaxReasoningRound?: number
}

/**
 * 最终 rerank 配置
 */
export interface FinalRerankConfig {
  /**
   * 模型名称
   */
  ModelName?: string
}

/**
 * PluginStatistics
 */
export interface PluginStatistics {
  /**
   * 插件调用量
   */
  CallCount?: number
  /**
   * 工具数量
   */
  ToolCount?: number
}

/**
 * 计费增值包用量信息
 */
export interface AddOnPackageInfo {
  /**
   * <p>增值包总量</p>
   */
  AddOnTotal?: number
  /**
   * <p>增值包用量</p>
   */
  AddOnUsage?: number
  /**
   * <p>专属并发总数</p>
   */
  ExclusiveConcurrency?: number
  /**
   * <p>资源包状态</p><p>枚举值：</p><ul><li>1： 可使</li><li>2： 已用完</li><li>3： 已过期</li></ul>
   */
  ResourceStatus?: number
  /**
   * <p>专属并发状态</p><p>枚举值：</p><ul><li>1： 可使</li><li>3： 已过期</li></ul>
   */
  ConcurrencyStatus?: number
  /**
   * <p>专属tpm</p>
   */
  ExclusiveTpm?: number
  /**
   * <p>专属tpm状态</p><p>枚举值：</p><ul><li>1： 可使</li><li>3： 已过期</li></ul>
   */
  ExclusiveTpmStatus?: number
  /**
   * <p>专属计算单元</p>
   */
  ExclusiveComputeUnit?: number
  /**
   * <p>专属计算单元状态</p><p>枚举值：</p><ul><li>1： 可使</li><li>3： 已过期</li><li>4： 已销毁</li><li>5： 已隔离</li><li>6： 未生效</li><li>7： 暂不可用（套餐包过期时）</li></ul>
   */
  ExclusiveComputeUnitStatus?: number
}

/**
 * RollbackRelease请求参数结构体
 */
export interface RollbackReleaseRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * release_id
   */
  ReleaseId: string
}

/**
 * 工作流的API参数
 */
export interface CustomVariable {
  /**
   * 参数名称
   */
  Name?: string
  /**
   * 参数的值
   */
  Value?: string
}

/**
 * DescribeModelList返回参数结构体
 */
export interface DescribeModelListResponse {
  /**
   * <p>模型列表</p>
   */
  ModelList?: Array<Model>
  /**
   * <p>模型总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型配置
 */
export interface AppModelConfig {
  /**
   * <p>AI一键优化模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiOptimizeModel: AIOptimizeModel
  /**
   * <p>实时文件解析模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileParseModel: FileParseModel
  /**
   * <p>生成模型配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GenerateModel: GenerateModel
  /**
   * <p>多模态问答模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MultiModalQaModel: MultiModalQAModel
  /**
   * <p>多模态理解模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MultiModalUnderstandingModel: MultiModalUnderstandingModel
  /**
   * <p>Prompt改写模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromptRewriteModel: PromptRewriteModel
  /**
   * <p>思考模型配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThinkModel: ThinkModel
  /**
   * <p>实时文档切分模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileSplitModel?: FileSplitModel
  /**
   * <p>表头拆分模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeaderExtractModel?: HeaderExtractModel
}

/**
 * 插件详情
 */
export interface Plugin {
  /**
   * <p>插件配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config?: PluginConfig
  /**
   * <p>创建时间，unix时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>插件运营管理信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operation?: PluginOperation
  /**
   * <p>插件id</p>
   */
  PluginId?: string
  /**
   * <p>插件版本号</p>
   */
  PluginVersion?: number
  /**
   * <p>插件基础信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Profile?: PluginProfile
  /**
   * <p>插件统计信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Statistics?: PluginStatistics
  /**
   * <p>插件状态，1:可用，2:不可用 </p><p>枚举值：</p><ul><li>1： 可用</li><li>2： 不可用</li></ul>
   */
  Status?: number
  /**
   * <p>工具列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolList?: Array<Tool>
  /**
   * <p>更新时间，Unix时间戳</p>
   */
  UpdateTime?: string
  /**
   * <p>用户维度的插件状态信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserState?: PluginUserState
}

/**
 * ApiKey鉴权配置
 */
export interface ApiKeyAuthConfig {
  /**
   * <p>密钥位置 HEADER/QUERY</p><p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 | Header鉴权 |<br>| 1 | Query鉴权 |</p>
   */
  KeyLocation: number
  /**
   * <p>密钥参数名</p>
   */
  KeyParamName: string
  /**
   * <p>密钥参数值</p>
   */
  KeyParamValue: string
  /**
   * <p>密钥值用途，未指定按允许工具调用处理</p><p>枚举值：</p><ul><li>1： 允许用于工具调用</li><li>2： 仅用于连接测试和获取工具列表</li></ul>
   */
  KeyValueUsage?: number
}

/**
 * Agent 插件凭据参数配置（变量模式）
 */
export interface AgentPluginCredentialParam {
  /**
   * <p>参数位置</p><p>枚举值：</p><ul><li>0： Header 鉴权</li><li>1： Query 鉴权</li></ul>
   */
  KeyLocation?: number
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <p>参数取值来源</p>
   */
  Input?: AgentInput
}

/**
 * QuestionAnswer 问题答案信息
 */
export interface ConversationQuestionAnswer {
  /**
   * <p>问题内容</p>
   */
  Question: string
  /**
   * <p>已选择的选项标签列表</p>
   */
  SelectedLabelList?: Array<string>
  /**
   * <p>已选择的选项标签列表</p>
   */
  SelectedLabels?: Array<string>
}

/**
 * DescribeConversation请求参数结构体
 */
export interface DescribeConversationRequest {
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
}

/**
 * Conversation 会话信息
 */
export interface Conversation {
  /**
   * <p>应用 ID</p>
   */
  AppId: string
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>创建时间</p>
   */
  CreateTime: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>更新时间</p>
   */
  UpdateTime: string
  /**
   * <p>会话标题</p>
   */
  Title?: string
  /**
   * <p>会话使用的用户端 AgentId</p>
   */
  AgentId?: string
  /**
   * <p>最后一次消息时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  LastMessageTime?: string
}

/**
 * 插件授权配置
 */
export interface AuthConfig {
  /**
   * <p>授权方式。</p><p>枚举值：</p><ul><li>0：无鉴权</li><li>1：API Key 鉴权</li><li>2：CAM 授权</li><li>3：OAuth 2.0 授权</li></ul>
   */
  AuthType: number
  /**
   * <p>API Key授权配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiKeyAuthConfig?: ApiKeyAuthConfig
  /**
   * <p>CAM授权配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CamAuthConfig?: CamAuthConfig
  /**
   * <p>OAuth2.0授权配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OAuthConfig?: OAuthConfig
  /**
   * <p>AccessKey授权配置</p>
   */
  AccessKeyAuthConfig?: AccessKeyAuthConfig
}

/**
 * AppShareAccessControl
 */
export interface AppShareAccessControl {
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_SHARE_ACCESS_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>APP_SHARE_ACCESS_TYPE_PUBLIC</td><td>1</td><td>公开访问(所有用户都可访问)</td></tr><tr><td>APP_SHARE_ACCESS_TYPE_INTERNAL</td><td>2</td><td>内部访问(仅企业用户可访问)</td></tr><tr><td>APP_SHARE_ACCESS_TYPE_ACCOUNT_WHITELIST</td><td>3</td><td>账号白名单(指定UIN/手机/邮箱/IP可访问)</td></tr></tbody></table>
   */
  AccessType?: number
  /**
   * <p>是否开启访问控制</p><p>枚举值：</p><ul><li>true： 启用</li><li>false： 禁用</li></ul>
   */
  Enabled?: boolean
  /**
   * <p>白名单信息</p>
   */
  Whitelist?: Array<AppShareWhitelistItem>
}

/**
 * DeletePromptTemplate请求参数结构体
 */
export interface DeletePromptTemplateRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId: string
}

/**
 * 知识库分类信息（含元数据配置）
 */
export interface KBCategory {
  /**
   * <p>是否可新增</p>
   */
  CanAdd?: boolean
  /**
   * <p>是否可删除</p>
   */
  CanDelete?: boolean
  /**
   * <p>是否可编辑</p>
   */
  CanEdit?: boolean
  /**
   * <p>分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>子分类列表</p>
   */
  ChildList?: Array<KBCategory>
  /**
   * <p>是否为叶子节点（无子分类）</p>
   */
  IsLeaf?: boolean
  /**
   * <p>分类对象的数量</p>
   */
  ItemCount?: number
  /**
   * <p>元数据配置（该分类被设置为元数据时的配置信息）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaValue?: MetaValue
  /**
   * <p>分类名称</p>
   */
  Name?: string
}

/**
 * 对话端自定义配置(所有模式共用,允许对话中动态修改配置)
 */
export interface DialogCustomConfig {
  /**
   * <p>是否开启对话端动态修改配置</p>
   */
  Enabled?: boolean
}

/**
 * DescribePromptTemplate返回参数结构体
 */
export interface DescribePromptTemplateResponse {
  /**
   * <p>提示词模板完整信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromptTemplate?: PromptTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMetricOverviewList返回参数结构体
 */
export interface DescribeMetricOverviewListResponse {
  /**
   * <p>所有域 Overview 统一出参：KPI 卡片列表，key 字符串标识指标，客户端按 resource_type 解析；key 白名单参考 platform.common.v2.MetricOverview 注释</p>
   */
  MetricList?: Array<MetricOverview>
  /**
   * <p>总记录数，等于 MetricList 长度，仅为列表接口一致性预留</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAppSummaryList请求参数结构体
 */
export interface DescribeAppSummaryListRequest {
  /**
   * 空间ID(必填)
   */
  SpaceId: string
  /**
   * 过滤条件(多个Filter之间为AND关系,同一Filter的多个Values为OR关系): - AppStatus: 应用状态,枚举值,精确匹配(APP_STATUS_OFFLINE=1/APP_STATUS_RUNNING=2/APP_STATUS_DISABLED=3) - AppMode: 应用模式,枚举值,精确匹配(APP_MODE_STANDARD=1/APP_MODE_AGENT=2/APP_MODE_SINGLE_WORKFLOW=3/APP_MODE_CLAW_AGENT=4)
   */
  FilterList?: Array<Filter>
  /**
   * 页码(从0开始)
   */
  PageNumber?: number
  /**
   * 每页数量(最大值:100)
   */
  PageSize?: number
  /**
   * 模糊查询
   */
  Query?: string
}

/**
 * ExecuteConfig
 */
export interface ExecuteConfig {
  /**
   * <p>Prompt配置</p>
   */
  PromptConfig?: AppTriggerPromptExecuteConfig
  /**
   * <p>工作流配置</p>
   */
  WorkflowConfig?: AppTriggerWorkflowExecuteConfig
}

/**
 * CreateLabel返回参数结构体
 */
export interface CreateLabelResponse {
  /**
   * <p>标签 ID</p>
   */
  LabelId?: string
  /**
   * <p>标签值（标准词 + 同义词列表，含后台生成的 term_id）</p>
   */
  TermList?: Array<LabelTerm>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Telegram渠道配置
 */
export interface TelegramChannelConfig {
  /**
   * <p>Telegram Bot Token</p>
   */
  BotToken?: string
}

/**
 * TriggerConfig
 */
export interface TriggerConfig {
  /**
   * <p>定时器配置</p>
   */
  ScheduledConfig?: AppTriggerScheduleConfig
  /**
   * <p>Webhook配置</p>
   */
  WebhookConfig?: AppTriggerWebhookConfig
}

/**
 * DescribeModelList请求参数结构体
 */
export interface DescribeModelListRequest {
  /**
   * <p>模型场景。0-不区分场景, 1-标准生成, 2-标准思考, 3-Agent思考, 4-多模态理解, 5-多模态问答, 6-改写, 7-长期记忆, 8-自然语言转SQL, 9-AI优化, 10-实时文件解析, 11-文件解析, 12-GraphRAG, 13-OpenClaw, 14-多模态Embedding, 15-Rerank, 16-文本Embedding, 17-Widget, 18-Claw模式, 19-工作流代码生成, 20-工作流大模型节点, 21-工作流节点专用向量化, 22-工作流参数提取, 23-工作流大模型知识问答, 24-工作流标签提取, 25-工作流意图识别, 26-工作流选项卡, 27-工作流逻辑判断, 28-文档生成问答, 29-知识库Schema</p><p>枚举值：</p><ul><li>0： 不区分场景</li><li>1： 标准生成</li><li>2： 标准思考</li><li>3： Agent思考</li><li>4： 多模态理解</li><li>5： 多模态问答</li><li>6： 改写</li><li>7： 长期记忆</li><li>8： 自然语言转SQL</li><li>9： AI优化</li><li>10： 实时文件解析</li><li>11： 文件解析</li><li>12： GraphRAG</li><li>13： OpenClaw</li><li>14： 多模态Embedding</li><li>15： Rerank</li><li>16： 文本Embedding</li><li>17： Widget</li><li>18： Claw模式</li><li>19： 工作流代码生成</li><li>20： 工作流大模型节点</li><li>21： 工作流节点专用向量化</li><li>22： 工作流参数提取</li><li>23： 工作流大模型知识问答</li><li>24： 工作流标签提取</li><li>25： 工作流意图识别</li><li>26： 工作流选项卡</li><li>27： 工作流逻辑判断</li><li>28： 文档生成问答</li><li>29： 知识库Schema</li></ul>
   */
  ModelScene: number
  /**
   * <p>过滤条件(多个 Filter 之间为 AND, 同一 Filter 多 Values 为 OR)<br>DeveloperName： 模型作者名称<br>ProviderName： 模型提供商名称<br>ProviderType：模型提供商类型</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码。从0开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认20，最大100</p>
   */
  PageSize?: number
  /**
   * <p>关键词模糊搜索</p>
   */
  Query?: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * DescribeMsgRecordCategoryList返回参数结构体
 */
export interface DescribeMsgRecordCategoryListResponse {
  /**
   * <p>消息记录分类树列表</p>
   */
  CategoryList?: Array<MsgRecordCategory>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteVariable返回参数结构体
 */
export interface DeleteVariableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLabelSummaryList返回参数结构体
 */
export interface DescribeLabelSummaryListResponse {
  /**
   * <p>标签列表</p>
   */
  LabelList?: Array<LabelSummary>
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
 * DescribeDoc返回参数结构体
 */
export interface DescribeDocResponse {
  /**
   * <p>文档链接（外部链接 + COS 链接）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DocLink?: DocLink
  /**
   * <p>解析配置（分割规则、内容过滤等）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParseConfig?: DocParseConfig
  /**
   * <p>文档基础信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: DocSummary
  /**
   * <p>开关配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: DocSwitch
  /**
   * <p>更新周期配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatePeriod?: DocUpdatePeriod
  /**
   * <p>用户访问配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserAccessConfig?: UserAccessConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SaveWorkflowDebugContext请求参数结构体
 */
export interface SaveWorkflowDebugContextRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>应用变量列表</p>
   */
  AppVariableValueList?: Array<AppVariableValue>
  /**
   * <p>会话ID</p>
   */
  SessionId?: string
  /**
   * <p>自定义用户ID</p>
   */
  UserId?: string
}

/**
 * API插件配置
 */
export interface ApiPluginConfig {
  /**
   * 授权配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthConfig?: AuthConfig
}

/**
 * 申诉中的配置 - 记录各配置项是否在申诉中
 */
export interface AppealingStatus {
  /**
   * 头像是否在申诉中
   */
  AvatarInAppeal: boolean
  /**
   * 兜底回复语是否在申诉中
   */
  FallbackReplyInAppeal: boolean
  /**
   * 欢迎语是否在申诉中
   */
  GreetingInAppeal: boolean
  /**
   * 应用名称是否在申诉中
   */
  NameInAppeal: boolean
  /**
   * 角色描述是否在申诉中
   */
  RoleInAppeal: boolean
}

/**
 * DescribeVariable返回参数结构体
 */
export interface DescribeVariableResponse {
  /**
   * 变量信息
   */
  Variable?: Variable
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLabel请求参数结构体
 */
export interface CreateLabelRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>标签名称（长度不小于 1 个字符）</p>
   */
  Name: string
  /**
   * <p>标签值（标准词 + 同义词列表），其中 term_id 由后台生成、创建时留空</p>
   */
  TermList?: Array<LabelTerm>
}

/**
 * CodeToolConfig
 */
export interface CodeToolConfig {
  /**
   * <p>代码</p>
   */
  Code?: string
  /**
   * <p>示例</p>
   */
  Example?: ToolExample
  /**
   * <p>输入参数</p>
   */
  Inputs?: Array<RequestParam>
  /**
   * <p>输出参数</p>
   */
  Outputs?: Array<ResponseParam>
}

/**
 * <p>模型状态</p>
 */
export interface ModelStatus {
  /**
   * <p>专属并发数</p>
   */
  Concurrency?: number
  /**
   * <p>是否专属并发</p>
   */
  IsExclusive?: boolean
  /**
   * <p>是否支持在智能工作台直接体验（模型广场详情页：依赖 space_id 动态判定；false 时前端置灰「立即体验」按钮）</p>
   */
  IsExperienceSupported?: boolean
  /**
   * <p>资源状态</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>RESOURCE_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>RESOURCE_STATUS_AVAILABLE</td><td>1</td><td>资源可用</td></tr><tr><td>RESOURCE_STATUS_EXHAUSTED</td><td>2</td><td>资源已用尽</td></tr></table>
   */
  ResourceStatus?: number
  /**
   * <p>调用 RPM 上限（当前账号维度：有配置取配置，无配置取默认；0 表示未获取到）</p>
   */
  RpmLimit?: string
  /**
   * <p>调用 TPM 上限（当前账号维度：有配置取配置，无配置取默认；0 表示未获取到）</p>
   */
  TpmLimit?: string
}

/**
 * Skill 企业共享配置。
 */
export interface SkillCorpShareConfig {
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SHARE_SCOPE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>SHARE_SCOPE_TYPE_ALL</td><td>1</td><td></td></tr><tr><td>SHARE_SCOPE_TYPE_ACCOUNT</td><td>2</td><td></td></tr><tr><td>SHARE_SCOPE_TYPE_SPACE</td><td>3</td><td></td></tr></tbody></table><p>枚举值：</p><ul><li>0： 未指定</li><li>1： 全企业共享</li><li>3： 按空间共享</li></ul>
   */
  ShareScope?: number
  /**
   * <p>共享范围信息，仅支持空间；StrId 为空间ID，Name 为空间名称</p>
   */
  ShareScopeList?: Array<Identity>
}

/**
 * ModifyPromptTemplate返回参数结构体
 */
export interface ModifyPromptTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMsgRecordList请求参数结构体
 */
export interface DescribeMsgRecordListRequest {
  /**
   * <p>应用 ID</p>
   */
  AppId: string
  /**
   * <ul><li><strong>ChannelType</strong> :   0-表示全部 2-体验页面（腾讯云）3-调试页面（腾讯云）4-体验页面（手机号）5-对话端API接入 6-应用评测 7-调试API&#39; 10000-微信服务号 10001-微信订阅号 10002-企微应用 10004-微信客服 10005-微信小程序 10006-腾讯元器 10007-应用宝 10009-企微智能机器人 10014-企微智能机器人 10011-LINE 10012-Telegram 10013-钉钉机器人 10016-飞书机器人 30000-定时任务 30001-触发器 </li><li><strong>FeedbackType</strong> :   反馈类型，-1-表示全部 0-未评价 1-点赞 2-点踩 </li><li><strong>QueryType</strong> :    检索类型（按平台约定取值）, SessionId-sessionID Question-问题  Answer-回复 Intent-意图 User-用户 </li><li><strong>Query</strong> : 对应QueryType输入的过滤条件 </li><li><strong>CategoryId</strong> :  分类ID </li><li><strong>ReplyMethod</strong> :  回复类型 0-全部回复类型  1-拒答问题回复 2-问答直接回复 3-审核失败回复 4-知识润色回复 6-工作流回复 8-图片理解回复 9-搜索引擎回复 10-大模型直接回复 11-兜底回复 </li><li><strong>StartTime</strong> : 开始时间，秒级时间戳 </li><li><strong>EndTime</strong>:  结束时间，秒级时间戳 </li><li><strong>Cursor</strong> : 游标信息，上一页取响应 PrevCursor，下一页取响应 NextCursor  </li><li><strong>Direction</strong> : 方向，next 下一页，prev 上一页</li><li><strong>CallResult</strong> : 调用结果：0 全部 / 1 成功 / 2 失败 / 3 用户取消 &lt;</li><li><strong>FailReason</strong> : 失败原因 0-全部  1-审核失败 2-达到QPM上限 3-达到TPM上限 4-达到并发上限  5-系统异常 </li><li><strong>Intent</strong> :  意图</li></ul>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码，从 0 开始；不传时按 0 处理</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，最大 100；不传或传 0 时按默认分页大小处理</p>
   */
  PageSize?: number
  /**
   * <p>排序条件，只支持按 CreateTime 排序</p>
   */
  Sort?: Sort
}

/**
 * WeeklyTime
 */
export interface WeeklyTime {
  /**
   * 时间
   */
  TimeOfDay?: string
  /**
   * 周几
   */
  Weekday?: number
}

/**
 * 资源用量聚合明细
 */
export interface UsageSummary {
  /**
   * <p>MODEL 域专属</p>
   */
  Model?: ModelUsageSummary
  /**
   * <p>PLATFORM 域专属</p>
   */
  Platform?: PlatformUsageSummary
  /**
   * <p>PLUGIN 域专属</p>
   */
  Plugin?: PluginUsageSummary
  /**
   * <p>来源 ID；CORP 视图=space_id（企业视图按 space 分组），SPACE 视图=app_id（uint64 字符串），APP 视图=app_id</p>
   */
  SourceId?: string
  /**
   * <p>来源名称；CORP 视图=space_name，SPACE 视图=app_name，APP 视图=app_name</p>
   */
  SourceName?: string
  /**
   * <p>视图类型，决定 SourceId/SourceName 的业务含义</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>VIEW_TYPE_UNSPECIFIED</td><td>0</td><td>未指定（无效值，请求勿传）</td></tr><tr><td>VIEW_TYPE_CORP</td><td>1</td><td>企业视图</td></tr><tr><td>VIEW_TYPE_SPACE</td><td>2</td><td>空间视图</td></tr><tr><td>VIEW_TYPE_APP</td><td>3</td><td>应用视图</td></tr></tbody></table>
   */
  ViewType?: number
}

/**
 * DescribeResourceUsageList返回参数结构体
 */
export interface DescribeResourceUsageListResponse {
  /**
   * <p>各项资源的配额与用量；每条记录均带资源类型（ResourceType）与计量单位（ResourceUnit），未购买的资源配额为 0</p>
   */
  ResourceUsage?: Array<ResourceUsage>
  /**
   * <p>包数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 应用沙箱中的云盘挂载配置。
 */
export interface FileVolumeMount {
  /**
   * <p>访问模式：RO=只读，RW=读写；必填。挂载到 /workdir 时只能使用 RW。</p>
   */
  AccessMode: string
  /**
   * <p>沙箱内的绝对挂载目录；/workdir 最多挂载一条且只能使用 RW。</p>
   */
  MountPath: string
  /**
   * <p>云盘标识</p>
   */
  VolumeId: string
  /**
   * <p>服务端生成的挂载标识，修改保留，新增可不传</p>
   */
  MountId?: string
  /**
   * <p>相对云盘 data 根目录的路径；空字符串表示挂载整个 data 根目录。</p>
   */
  RelativePath?: string
  /**
   * <p>云盘名称，仅在查询应用配置时由服务端补充，修改时忽略；不可获取时为空且不影响挂载配置</p>
   */
  VolumeName?: string
}

/**
 * 引用摘要（用于详情页展示，对应DB t_skill_reference）
 */
export interface SkillReferenceSummary {
  /**
   * <p>关联ID</p>
   */
  ReferenceId?: string
  /**
   * <p>关联名称</p>
   */
  ReferenceName?: string
  /**
   * <p>关联类型</p><p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 | 占位 |<br>| 1 | ClawPro |<br>| 2 | agent |</p>
   */
  ReferenceType?: number
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
  /**
   * <p>空间名称</p>
   */
  SpaceName?: string
  /**
   * <p>Reference实例拥有者</p>
   */
  Owner?: string
  /**
   * <p>应用标识</p>
   */
  AppIdentity?: AppIdentity
}

/**
 * BillingAttribute
 */
export interface BillingAttribute {
  /**
   * <p>属性名称</p>
   */
  Name?: string
  /**
   * <p>属性值</p>
   */
  Value?: string
}

/**
 * DescribeConcurrencyLimitDetailList返回参数结构体
 */
export interface DescribeConcurrencyLimitDetailListResponse {
  /**
   * <p>并发超限明细列表</p>
   */
  ConcurrencyLimitDetailList?: Array<ConcurrencyLimitDetail>
  /**
   * <p>总记录数，用于前端分页</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChannel请求参数结构体
 */
export interface DescribeChannelRequest {
  /**
   * <p>应用业务ID</p>
   */
  AppId: string
  /**
   * <p>渠道业务ID</p>
   */
  ChannelId: string
  /**
   * <p>渠道场景：0-B端场景，1-C端场景</p>
   */
  Scene?: number
}

/**
 * Agent 可编辑配置
 */
export interface AgentSpec {
  /**
   * <p>Agent基本配置</p>
   */
  Profile?: AgentProfile
  /**
   * <p>系统提示词</p>
   */
  Instructions?: string
  /**
   * <p>主模型配置</p>
   */
  Model?: AgentModelConfig
  /**
   * <p>工具信息</p>
   */
  ToolList?: Array<AgentToolConfig>
  /**
   * <p>插件信息</p>
   */
  PluginList?: Array<AgentPluginConfig>
  /**
   * <p>技能信息</p>
   */
  SkillList?: Array<AgentSkillConfig>
  /**
   * <p>高级设置</p>
   */
  AdvancedConfig?: AgentAdvancedConfig
  /**
   * <p>调用方执行的 Function Tool 列表</p><p>入参限制：仅在 C 端用户态 Agent 场景可用，B 端配置态 Agent  忽略该字段与</p>
   */
  ExternalToolList?: Array<AgentExternalToolConfig>
  /**
   * <p>子 Agent执行来源</p><p>枚举值：</p><ul><li>0： 应用内子 Agent</li><li>1： 引用已发布的应用</li></ul>
   */
  ProviderType?: number
  /**
   * <p>引用应用的Id</p>
   */
  ReferenceAppId?: string
  /**
   * <p>内置工具信息</p>
   */
  BuiltinToolList?: Array<AgentBuiltinToolConfig>
}

/**
 * ClawAgent配置
 */
export interface ClawAgentConfig {
  /**
   * <p>Agent团队协作配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentTeamConfig?: ClawAgentAgentTeamConfig
  /**
   * <p>长期记忆配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LongMemoryConfig?: ClawAgentLongMemoryConfig
  /**
   * <p>渠道上下文超时清空配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelContextTimeoutConfig?: ClawAgentChannelContextTimeoutConfig
}

/**
 * <p>模型限制信息</p>
 */
export interface ModelLimit {
  /**
   * <p>模型上下文长度展示文案（如 128K、1000K）</p>
   */
  ContextLengthDescription?: string
  /**
   * <p>模型对话框输入长度字符数限制</p>
   */
  InputLengthLimit?: number
  /**
   * <p>最大输入 Tokens 展示文案（如 960k，服务端格式化，未配置为空串）</p>
   */
  MaxInputTokensDescription?: string
  /**
   * <p>最大输出 Tokens 展示文案（如 64k，服务端格式化，未配置为空串）</p>
   */
  MaxOutputTokensDescription?: string
  /**
   * <p>模型提示词长度字符数限制</p>
   */
  PromptLengthLimit?: number
}

/**
 * 工具入参配置
 */
export interface ParamValueConfig {
  /**
   * <p>参数配置来源</p><p>取值范围：[0, 2]</p><p>默认值：1</p><p>用户指定数据来源</p>
   */
  ParamValueSource?: number
  /**
   * <p>用户指定数据</p>
   */
  FixedValue?: FixedValue
  /**
   * <p>系统参数来源</p>
   */
  SystemVariable?: SystemVariable
}

/**
 * 回复类型分布项
 */
export interface Distribution {
  /**
   * <p>该回复方式的调用次数</p>
   */
  CallCount?: string
  /**
   * <p>该回复方式在总调用次数中的占比（百分比，0~100，保留两位小数；无数据时全为 0，有数据时各项之和为 100）</p>
   */
  Percentage?: number
  /**
   * <p>回复方式名称（已按请求语言国际化；i18n 缺失时兜底为 reply_method 的枚举名）</p>
   */
  ReplyName?: string
}

/**
 * CreatePlugin请求参数结构体
 */
export interface CreatePluginRequest {
  /**
   * <p>插件基础资料</p>
   */
  Profile: PluginProfile
  /**
   * <p>插件类型配置</p>
   */
  Config: PluginConfig
  /**
   * <p>当前空间id</p>
   */
  SpaceId: string
  /**
   * <p>插件的工具列表</p>
   */
  ToolList?: Array<Tool>
  /**
   * <p>登录用户主账号(集成商模式必填)</p>
   */
  LoginUin?: string
  /**
   * <p>登录用户子账号(集成商模式必填)</p>
   */
  LoginSubAccountUin?: string
}

/**
 * 思考模型配置
 */
export interface ThinkModel {
  /**
   * 思考模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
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
 * CreateSSEToken请求参数结构体
 */
export interface CreateSSETokenRequest {
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>应用ID</p>
   */
  AppId?: string
}

/**
 * DescribeWorkflowRunSummaryList请求参数结构体
 */
export interface DescribeWorkflowRunSummaryListRequest {
  /**
   * <p>应用ID, 获取方法参看如何获取 <a href="https://cloud.tencent.com/document/product/1759/109469#4eecb8c1-6ce4-45f5-8fa2-b269449d8efa">AppId</a></p>
   */
  AppId: string
  /**
   * <p>每页数量(取值范围1-200)</p>
   */
  PageSize: number
  /**
   * <p>页码(必须大于0)</p>
   */
  PageNumber: number
  /**
   * <p>运行环境。1:开发域，2:生产域    -</p>
   */
  Domain: number
  /**
   * <p>参数过滤</p>
   */
  FilterList?: Array<Filter>
}

/**
 * RetryRelease请求参数结构体
 */
export interface RetryReleaseRequest {
  /**
   * 应用ID
   */
  AppId: string
  /**
   * 发布任务ID
   */
  ReleaseId: string
}

/**
 * 应用配置 - 用户可修改的所有配置
 */
export interface AppConfig {
  /**
   * 体验配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Experience: AppExperienceConfig
  /**
   * 欢迎语配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Greeting: AppGreetingConfig
  /**
   * 记忆配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory: AppMemoryConfig
  /**
   * 模式相关配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode: AppModeConfig
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: AppModelConfig
  /**
   * 联网搜索配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebSearch: AppWebSearchConfig
  /**
   * 工作流配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Workflow: AppWorkflowConfig
}

/**
 * 应用辅助信息 - 包含各类辅助状态和扩展信息(用户不可修改)
 */
export interface AppAuxiliaryInfo {
  /**
   * 申诉信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Appeal: AppAppeal
  /**
   * 搜索资源状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchResourceStatus: SearchResourceStatusInfo
  /**
   * 特殊状态信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpecialStatusInfo: SpecialStatusInfo
  /**
   * 子状态信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubStatus: AppSubStatusInfo
}

/**
 * ModifyLabel返回参数结构体
 */
export interface ModifyLabelResponse {
  /**
   * <p>修改后的标签值（标准词 + 同义词列表）</p>
   */
  TermList?: Array<LabelTerm>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyConversation请求参数结构体
 */
export interface ModifyConversationRequest {
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>登录用户子账号(集成商模式必填)</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>登录用户主账号(集成商模式必填)</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
  /**
   * 会话ID
   */
  ConversationId?: string
  /**
   * 会话标题
   */
  Title?: string
}

/**
 * CreateChannel返回参数结构体
 */
export interface CreateChannelResponse {
  /**
   * <p>渠道ID</p>
   */
  ChannelId?: string
  /**
   * <p>二维码URL（扫码类渠道创建后回填，其他场景为空）</p>
   */
  QrcodeUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNodeRunDetail请求参数结构体
 */
export interface DescribeNodeRunDetailRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>节点运行实例ID</p>
   */
  NodeRunId: string
}

/**
 * 意图达成信息
 */
export interface IntentAchievementInfo {
  /**
   * 描述
   */
  Description: string
  /**
   * 名称
   */
  Name: string
}

/**
 * DeleteCategory返回参数结构体
 */
export interface DeleteCategoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 检索结果负载
 */
export interface SearchResultPayload {
  /**
   * <p>图谱附加信息（JSON 字符串）</p>
   */
  GraphData?: string
  /**
   * <p>命中的图片 URL 列表</p>
   */
  ImageUrlList?: Array<string>
  /**
   * <p>表格附加信息（JSON 字符串）</p>
   */
  SheetInfo?: string
}

/**
 * MCP ResourceContents，chat-manage 侧不解析内部字段，仅结构透传
 */
export interface MCPResourceContents {
  /**
   * <p>二进制内容，与 text 二选一</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Blob?: string
  /**
   * <p>JSON：单个资源的 _meta 原文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Meta?: string
  /**
   * <p>MIME 类型，MCP App 的 HTML 为 text/html;profile=mcp-app</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MimeType?: string
  /**
   * <p>文本内容，与 blob 二选一</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Text?: string
  /**
   * <p>资源 URI</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uri?: string
}

/**
 * DescribeUsageDetailList返回参数结构体
 */
export interface DescribeUsageDetailListResponse {
  /**
   * <p>总记录数，用于前端分页</p>
   */
  TotalCount?: string
  /**
   * <p>资源调用时序明细列表</p>
   */
  UsageDetailList?: Array<UsageDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAppTrigger返回参数结构体
 */
export interface DescribeAppTriggerResponse {
  /**
   * <p>应用触发器信息</p>
   */
  Trigger?: AppTrigger
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceUsageList请求参数结构体
 */
export interface DescribeResourceUsageListRequest {
  /**
   * <p>空间 ID；当前版本忽略该参数，一律按企业维度聚合返回</p>
   */
  SpaceId?: string
}

/**
 * CallMCPTool请求参数结构体
 */
export interface CallMCPToolRequest {
  /**
   * <p>能力边界：一次请求只能调该 plugin 上的工具</p>
   */
  PluginId: string
  /**
   * <p>agent-exec 侧 thread</p>
   */
  ThreadId: string
  /**
   * <p>工具名，用于在 plugin 配置的 tool_list 中定位 tool_id</p>
   */
  ToolName: string
  /**
   * <p>JSON：工具入参原文，原样透传给 MCP Server</p>
   */
  Arguments?: string
}

/**
 * ModifyVariable返回参数结构体
 */
export interface ModifyVariableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKBSummaryList请求参数结构体
 */
export interface DescribeKBSummaryListRequest {
  /**
   * <p>工作空间 ID</p>
   */
  SpaceId: string
  /**
   * <p>通用过滤</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>关键词</p>
   */
  Query?: string
}

/**
 * Agent 技能入参
 */
export interface AgentSkillConfig {
  /**
   * <p>技能ID</p>
   */
  SkillId?: string
}

/**
 * ModifyAgent请求参数结构体
 */
export interface ModifyAgentRequest {
  /**
   * <p>应用Id</p>
   */
  AppId?: string
  /**
   * <p>Agent Id</p>
   */
  AgentId?: string
  /**
   * <p>修改后的Agent的信息</p>
   */
  Agent?: AgentSpec
  /**
   * <p>需要更新的字段路径，如 ["Profile.Name", "Profile.IconUrl", "Instructions", "Model", "ToolList", "PluginList", "SkillList", "AdvancedConfig"]</p>
   */
  UpdateMask?: FieldMask
}

/**
 * 工作流节点运行详情
 */
export interface NodeRunDetail {
  /**
   * <p>节点运行信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeRun?: NodeRun
  /**
   * <p>节点运行内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeRunContent?: NodeRunContent
  /**
   * <p>节点运行过程</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeRunExecution?: NodeRunExecution
  /**
   * <p>节点运行日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeRunLog?: NodeRunLog
  /**
   * <p>统计信息</p>
   */
  StatisticList?: Array<Statistic>
}

/**
 * 联网搜索配置(国际版使用)
 */
export interface AppWebSearchConfig {
  /**
   * API密钥
   */
  ApiKey: string
  /**
   * 是否开启
   */
  Enabled: boolean
  /**
   * 服务提供商
   */
  Provider: string
  /**
   * 返回结果数量
   */
  TopN: number
}

/**
 * Agent 基本配置
 */
export interface AgentProfile {
  /**
   * <p>Agent名称</p>
   */
  Name?: string
  /**
   * <p>图标URL</p>
   */
  IconUrl?: string
  /**
   * <p>Agent 角色：0=主 / 1=子</p>
   */
  Role?: number
  /**
   * <p>Agent 描述</p>
   */
  Description?: string
  /**
   * <p>应用名称</p>
   */
  AppName?: string
  /**
   * <p>开发者</p>
   */
  Developer?: string
  /**
   * <p>主AgentId，只读，不可通过修改接口进行变更</p>
   */
  ParentAgentId?: string
}

/**
 * 检索高级配置
 */
export interface SearchAdvancedConfig {
  /**
   * <p>最终 rerank 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinalRerankConfig?: FinalRerankConfig
  /**
   * <p>各知识库的检索配置</p>
   */
  KbRetrievalList?: Array<KBRetrievalConfig>
  /**
   * <p>检索知识类型：1=文档和问答，2=拒答<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SEARCH_KNOWLEDGE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SEARCH_KNOWLEDGE_TYPE_DOC_QA</td><td>1</td><td>文档和问答</td></tr><tr><td>SEARCH_KNOWLEDGE_TYPE_REJECTED_QUESTION</td><td>2</td><td>拒答</td></tr></tbody></table></p>
   */
  KnowledgeType?: number
  /**
   * <p>最终返回结果数</p>
   */
  RecallCount?: number
  /**
   * <p>图谱问题分解模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GraphDecomposeModel?: ModelDetailInfo
}

/**
 * 知识库空间共享信息
 */
export interface KBSpaceShare {
  /**
   * <p>是否已被其他空间引用</p>
   */
  IsSpaceShared?: boolean
  /**
   * <p>被引用空间信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SharedSpaceList?: Array<Identity>
  /**
   * <p>共享状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubStatus?: KBShareStatus
  /**
   * <p>是否允许操作</p>
   */
  Enable?: boolean
}

/**
 * 知识生效范围
 */
export interface KnowledgeScope {
  /**
   * <p>生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>适用范围（标签条件）</p>
   */
  LabelRefList?: Array<LabelRef>
}

/**
 * 引用的来源应用详情
 */
export interface ReferenceAppDetail {
  /**
   * <p>来源应用当前名称</p>
   */
  Name?: string
  /**
   * <p>来源应用模式</p><p>枚举值：</p><ul><li>1： 标准模式</li><li>2： Multi-Agent模式</li><li>3： 单工作流模式</li><li>4： Claw模式</li></ul>
   */
  AppMode?: number
  /**
   * <p>主 Agent 名称</p>
   */
  MainAgentName?: string
  /**
   * <p>子 Agent 名称列表</p>
   */
  SubAgentNameList?: Array<string>
  /**
   * <p>来源应用创建人</p>
   */
  Creator?: string
  /**
   * <p>来源应用修改时间</p>
   */
  UpdateTime?: string
}

/**
 * 微信公众号/小程序渠道配置
 */
export interface WechatChannelConfig {
  /**
   * <p>授权二维码URL（创建后回填）</p>
   */
  QrcodeUrl?: string
  /**
   * <p>公众号/小程序AppId（授权后回填）</p>
   */
  WechatAppId?: string
  /**
   * <p>公众号/小程序RefreshToken（授权后回填）</p>
   */
  WechatRefreshToken?: string
}

/**
 * RunAppTriggerNow请求参数结构体
 */
export interface RunAppTriggerNowRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * AppTriggerWebhookConfig
 */
export interface AppTriggerWebhookConfig {
  /**
   * <p>触发器webhook参数配置</p>
   */
  ParamSchemaConfig?: AppTriggerWebhookParamSchemaConfig
  /**
   * Webhook 来源扩展配置。通用 Webhook 不传；工蜂/TAPD 传对应配置及 OAuth 凭证，GongfengConfig 与 TAPDConfig 互斥且须与 WebhookProvider 一致。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebhookConfigExt?: AppTriggerWebhookConfigExt
  /**
   * <p>webhook的key</p>
   */
  WebhookKey?: string
  /**
   * Webhook 来源。0：未指定，兼容通用 Webhook；1：工蜂；2：TAPD。
   */
  WebhookProvider?: number
  /**
   * <p>webhook的密钥</p>
   */
  WebhookToken?: string
  /**
   * <p>webhook的地址</p>
   */
  WebhookUrl?: string
}

/**
 * MsgRecordSource
 */
export interface MsgRecordSource {
  /**
   * 对话消息的接入渠道类型：0=未指定, 1=坐席, 2=体验页面(腾讯云), 3=评测端对话, 4=体验页面(手机号), 5=对话端API接入, 6=评测任务对话, 10=工作流调试, 10000=微信公众号, 10001=微信服务号, 10002=企微应用, 10003=网页组件, 10004=微信客服, 10005=微信小程序, 10006=元器, 10007=应用宝, 10008=元宝, 10009=企微智能机器人, 10010=元器API, 10011=LINE, 10012=Telegram, 10100=电脑管家, 20001=荣耀智能体平台, 20002=小米应用商店；user_id（string）为该渠道下的访客唯一标识。
   */
  ChannelType?: number
  /**
   * 用户ID
   */
  FromId?: string
  /**
   * 消息发送者的用户来源类型：1=用户（访客/C端用户）, 2=机器人（AI回复）, 3=坐席（人工客服）；from_id（string）为该来源类型下的用户唯一标识 ID。
   */
  FromType?: number
  /**
   * 用户头像
   */
  UserAvatar?: string
  /**
   * 访客ID
   */
  UserId?: string
  /**
   * 访客名称
   */
  UserNickname?: string
}

/**
 * 表头拆分模型
 */
export interface HeaderExtractModel {
  /**
   * <p>实时文档解析模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * MsgRecordResult
 */
export interface MsgRecordResult {
  /**
   * 表示该条消息的调用结果：0=CALL_RESULT_UNKNOWN（全部/未知）, 1=CALL_RESULT_SUCCESS（成功）, 2=CALL_RESULT_FAILED（失败）；fail_reason（string）为调用失败时的失败原因描述。
   */
  CallResult?: number
  /**
   * 自定义变量，json字符串
   */
  CustomerVariable?: string
  /**
   * 失败原因
   */
  FailReason?: string
  /**
   * 首token耗时
   */
  FirstTokenLatency?: number
  /**
   * 输入token数
   */
  InputToken?: number
  /**
   * 输出token数
   */
  OutputToken?: number
  /**
   * 总token数
   */
  TotalToken?: number
  /**
   * 总token耗时
   */
  TotalTokenLatency?: number
}

/**
 * CreateVariable返回参数结构体
 */
export interface CreateVariableResponse {
  /**
   * variable_id
   */
  VariableId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopWorkflowRunList请求参数结构体
 */
export interface StopWorkflowRunListRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>工作流运行实例ID列表</p>
   */
  WorkflowRunIdList: Array<string>
}

/**
 * QA 相似问修改项
 */
export interface SimilarQuestionModifySpec {
  /**
   * <p>相似问内容（CREATE 与 UPDATE 必填）</p>
   */
  Content?: string
  /**
   * <p>操作类型：1=新增，2=修改，3=删除<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODIFY_ACTION_UNKNOWN</td><td>0</td><td></td></tr><tr><td>MODIFY_ACTION_CREATE</td><td>1</td><td>新增</td></tr><tr><td>MODIFY_ACTION_UPDATE</td><td>2</td><td>修改</td></tr><tr><td>MODIFY_ACTION_DELETE</td><td>3</td><td>删除</td></tr></tbody></table></p>
   */
  ModifyAction?: number
  /**
   * <p>相似问 ID（UPDATE 与 DELETE 必填）</p>
   */
  SimilarQuestionId?: string
}

/**
 * 分享链接信息(详情查询返回，用户不可修改部分；access_control 用户可修改部分由 ModifyApp 承载)
 */
export interface AppShareURLInfo {
  /**
   * 当前生效的访问控制配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessControl: AppShareAccessControl
  /**
   * 分享URL
   */
  ShareUrl: string
}

/**
 * <p>模型属性（支持工作流类型/AI 通话类型/是否关闭模型参数/是否支持深度思考/是否限时免费/是否默认模型等）</p>
 */
export interface ModelProperty {
  /**
   * <p>属性名称</p>
   */
  Name?: string
  /**
   * <p>属性值</p>
   */
  Value?: string
}

/**
 * 文档解析配置
 */
export interface DocParseConfig {
  /**
   * <p>内容过滤配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentFilter?: ContentFilter
  /**
   * <p>文档解析策略：1=OCR解析 2=智能解析 3=MLLM解析；不传默认智能解析<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOC_PARSE_STRATEGY_UNKNOWN</td><td>0</td><td>未指定，走服务端默认（智能解析）</td></tr><tr><td>DOC_PARSE_STRATEGY_OCR</td><td>1</td><td>OCR 解析</td></tr><tr><td>DOC_PARSE_STRATEGY_SMART</td><td>2</td><td>智能解析（按图片类型自动选择：数据图/思维导图/架构图/流程图用 MLLM，其他图片用 OCR）</td></tr><tr><td>DOC_PARSE_STRATEGY_MLLM</td><td>3</td><td>MLLM 解析</td></tr></tbody></table></p>
   */
  ParseStrategy?: number
  /**
   * <p>分割规则</p>
   */
  SplitRule?: string
}

/**
 * CreateRelease返回参数结构体
 */
export interface CreateReleaseResponse {
  /**
   * <p>need_approval</p>
   */
  NeedApproval?: boolean
  /**
   * <p>release_id</p>
   */
  ReleaseId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConflictQASummaryList返回参数结构体
 */
export interface DescribeConflictQASummaryListResponse {
  /**
   * <p>冲突问列表</p>
   */
  ConflictQaList?: Array<ConflictQASummary>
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
 * DescribeConversationList请求参数结构体
 */
export interface DescribeConversationListRequest {
  /**
   * <p>会话类型，传 CONVERSATION_TYPE_UNSPECIFIED 表示全部 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>关键词</p>
   */
  Keyword?: string
  /**
   * <p>限制数目（整型），配合Offset使用</p>
   */
  Limit?: number
  /**
   * <p>子账户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主账户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>偏移量（整型），配合Limit使用，从0开始</p>
   */
  Offset?: number
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
  /**
   * <p>用户端 AgentId，当需要查询基于用户端 AgentId 创建的会话时使用。传空表示查默认配置下的会话</p>
   */
  AgentId?: string
  /**
   * <p>是否使用AgentId筛选会话</p>
   */
  IgnoreAgentId?: boolean
}

/**
 * 模型详细信息
 */
export interface ModelDetailInfo {
  /**
   * 模型别名
   */
  Alias?: string
  /**
   * 历史对话条数限制
   */
  HistoryLimit?: number
  /**
   * 模型唯一 ID
   */
  ModelId?: string
  /**
   * 模型参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelParams?: ModelParams
}

/**
 * 安全输入组件
 */
export interface ConversationSecureInput {
  /**
   * <p>安全输入组件标题</p>
   */
  Title?: string
  /**
   * <p>安全输入项</p>
   */
  ItemList?: Array<ConversationSecureInputItem>
}

/**
 * DescribeConcurrencyLimitDetailList请求参数结构体
 */
export interface DescribeConcurrencyLimitDetailListRequest {
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：企业视图 / 空间视图/ 应用视图</p>
   */
  ViewScope: ViewScope
  /**
   * <p>扩展过滤。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：concurrency_type（qpm_tpm/dedicated，默认 qpm_tpm）、model_name（必填）、space_id、app_id/resource_id/source_id（应用ID，多选）、metric_source_type（METRIC_SOURCE_TYPE_* 枚举名或整数）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  PageSize?: number
}

/**
 * DescribeNodeRunDetail返回参数结构体
 */
export interface DescribeNodeRunDetailResponse {
  /**
   * <p>节点运行实例详情</p>
   */
  NodeRunDetail?: NodeRunDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP插件配置信息
 */
export interface MCPPluginConfig {
  /**
   * <p>MCP插件外部访问地址</p>
   */
  ExternalMCPServerUrl?: string
  /**
   * <p>MCP server地址</p>
   */
  MCPServerUrl?: string
  /**
   * <p>MCP传输类型: SSE/Streamable<br>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 | SSE + HTTP 模式 |<br>| 1 | Streamable HTTP 模式 |</p>
   */
  MCPTransport?: number
  /**
   * <p>MCP插件的header参数</p>
   */
  PluginHeader?: Array<PluginParam>
  /**
   * <p>MCP插件的query参数</p>
   */
  PluginQuery?: Array<PluginParam>
  /**
   * <p>SSE长连接超时时间，单位秒</p>
   */
  SSEReadTimeout?: number
  /**
   * <p>请求超时时间，单位秒</p>
   */
  Timeout?: number
  /**
   * <p>授权信息</p>
   */
  AuthConfig?: AuthConfig
  /**
   * <p>是否支持交互界面（MCP Apps），插件级标签，默认false</p>
   */
  SupportsApps?: boolean
}

/**
 * ReadMCPResource请求参数结构体
 */
export interface ReadMCPResourceRequest {
  /**
   * <p>能力边界：一次请求只能读该 plugin 的资源</p>
   */
  PluginId: string
  /**
   * <p>agent-exec 侧 thread</p>
   */
  ThreadId: string
  /**
   * <p>资源 URI，来源 tool 的 _meta.ui.resourceUri</p>
   */
  Uri: string
}

/**
 * DescribeAppStatisticsOverview请求参数结构体
 */
export interface DescribeAppStatisticsOverviewRequest {
  /**
   * <p>应用类型。可选值：APP_TYPE_RAG（RAG）、APP_TYPE_WORKFLOW（Workflow）、APP_TYPE_CLAW（Claw）、APP_TYPE_MULTIAGENT（MultiAgent）；本期仅 APP_TYPE_RAG 生效，其余为预留值，传入将返回 InvalidParameter</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TYPE_UNSPECIFIED</td><td>0</td><td>未指定（无效值，请求勿传）</td></tr><tr><td>APP_TYPE_RAG</td><td>1</td><td>RAG（本期唯一支持）</td></tr><tr><td>APP_TYPE_WORKFLOW</td><td>2</td><td>Workflow（预留，暂不支持）</td></tr><tr><td>APP_TYPE_CLAW</td><td>3</td><td>Claw（预留，暂不支持）</td></tr><tr><td>APP_TYPE_MULTIAGENT</td><td>4</td><td>MultiAgent（预留，暂不支持）</td></tr></tbody></table>
   */
  AppType: number
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：应用视图（VIEW_TYPE_APP），scope_id 填应用 ID（uint64 雪花 ID 的十进制字符串）</p>
   */
  ViewScope: ViewScope
  /**
   * <p>空间 ID</p><p>参数格式：<p>空间 ID</p></p><p>默认值：default_space</p>
   */
  SpaceId: string
  /**
   * <p>应用 ID</p><p>参数格式：</p><p>应用 ID</p><p></p><p>参考值：2099767969573745984</p>
   */
  AppId: string
  /**
   * <p>扩展过滤。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：space_id（空间 ID）、channel_type（调用方式/渠道类型，取值参考 trpc.adp.common.v2.ChannelType 枚举名）；channel_type 不传时按全部渠道聚合</p>
   */
  FilterList?: Array<Filter>
}

/**
 * CreateMsgRecordCategory返回参数结构体
 */
export interface CreateMsgRecordCategoryResponse {
  /**
   * <p>新建分类的业务 ID</p>
   */
  CategoryId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateQAList请求参数结构体
 */
export interface CreateQAListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>批量创建（数量：1~20）</p>
   */
  QaList: Array<QACreateSpec>
}

/**
 * DeleteVariable请求参数结构体
 */
export interface DeleteVariableRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * variable_id
   */
  VariableId: string
  /**
   * module_type。枚举值: 1:环境参数, 2:应用参数, 3:系统参数, -1:所有参数
   */
  ModuleType?: number
}

/**
 * ReleaseSkill返回参数结构体
 */
export interface ReleaseSkillResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AppTriggerInstance
 */
export interface AppTriggerInstance {
  /**
   * <p>应用id</p>
   */
  AppId?: string
  /**
   * <p>会话id</p>
   */
  ConversationId?: string
  /**
   * <p>触发器创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>结束时间</p>
   */
  FinishedAt?: string
  /**
   * <p>触发器运行实例id</p>
   */
  InstanceId?: string
  /**
   * <p>请求ID</p>
   */
  RequestId?: string
  /**
   * <p>结果码</p>
   */
  ResultCode?: string
  /**
   * <p>结果摘要</p>
   */
  ResultSummary?: string
  /**
   * <p>单次对话id</p>
   */
  RunId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_INSTANCE_SOURCE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_INSTANCE_SOURCE_APP_TRIGGER</td><td>1</td><td>来源于应用触发器</td></tr></tbody></table>
   */
  Source?: number
  /**
   * <p>触发器开始执行时间</p>
   */
  StartedAt?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>TIMER_RUN_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>TIMER_RUN_STATUS_PENDING</td><td>1</td><td>等待执行</td></tr><tr><td>TIMER_RUN_STATUS_RUNNING</td><td>2</td><td>执行中</td></tr><tr><td>TIMER_RUN_STATUS_RETRY_WAIT</td><td>3</td><td>等待重试</td></tr><tr><td>TIMER_RUN_STATUS_SUCCESS</td><td>4</td><td>成功</td></tr><tr><td>TIMER_RUN_STATUS_DEAD</td><td>5</td><td>失败终态 (重试耗尽 / 不可重试)</td></tr><tr><td>TIMER_RUN_STATUS_CANCELLED</td><td>6</td><td>被任务暂停/删除/修改取消</td></tr></tbody></table>
   */
  Status?: number
  /**
   * <p>TraceId，用于日志记录</p>
   */
  TraceId?: string
  /**
   * <p>触发器id</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
  /**
   * <p>工作流运行ID</p>
   */
  WorkflowRunId?: string
}

/**
 * ModifyDocList请求参数结构体
 */
export interface ModifyDocListRequest {
  /**
   * <p>待修改的文档 ID 列表（数量：1~20）</p>
   */
  DocIdList: Array<string>
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>归属分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>外部链接</p>
   */
  ExternalLink?: DocExternalLink
  /**
   * <p>标签列表</p>
   */
  LabelRefList?: LabelRefIdentityList
  /**
   * <p>开关配置</p>
   */
  Switch?: DocSwitch
}

/**
 * DescribeWorkflowRun返回参数结构体
 */
export interface DescribeWorkflowRunResponse {
  /**
   * <p>工作流运行实例详情</p>
   */
  WorkflowRun?: WorkflowRun
  /**
   * <p>节点列表</p>
   */
  NodeRunList?: Array<NodeRun>
  /**
   * <p>子工作流对应的NodePath</p>
   */
  SubWorkflowNodePath?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeWorkflowRun返回参数结构体
 */
export interface ResumeWorkflowRunResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConversation请求参数结构体
 */
export interface DeleteConversationRequest {
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
}

/**
 * ModifyConflictQA请求参数结构体
 */
export interface ModifyConflictQARequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>冲突组 ID（全局忽略时可不传）</p>
   */
  ConflictGroupId?: string
  /**
   * <p>是否全局忽略（忽略当前KB下所有待处理冲突问）</p>
   */
  IsIgnoreAll?: boolean
  /**
   * <p>决策涉及的 QA ID 列表（KEEP 与 DELETE 必填）</p>
   */
  QaIdList?: Array<string>
  /**
   * <p>冲突解决策略：1=保留，2=忽略，3=删除（全局忽略时可不传）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CONFLICT_RESOLUTION_UNKNOWN</td><td>0</td><td>-</td></tr><tr><td>CONFLICT_RESOLUTION_KEEP</td><td>1</td><td>保留</td></tr><tr><td>CONFLICT_RESOLUTION_IGNORE</td><td>2</td><td>忽略</td></tr><tr><td>CONFLICT_RESOLUTION_DELETE</td><td>3</td><td>删除</td></tr></tbody></table></p>
   */
  Resolution?: number
}

/**
 * 文档元信息
 */
export interface DocMetadata {
  /**
   * <p>文档字符数</p>
   */
  DocCharCount?: string
  /**
   * <p>文件名</p>
   */
  FileName?: string
  /**
   * <p>文件大小（字节）</p>
   */
  FileSize?: string
  /**
   * <p>文件类型/扩展名</p>
   */
  FileType?: string
  /**
   * <p>元数据引用字段名列表（用于显示文档哪些分类和属性被设置为元数据）</p>
   */
  RefFieldNameList?: Array<string>
  /**
   * <p>来源描述</p>
   */
  SourceDesc?: string
  /**
   * <p>文档来源类型：1=本地上传，2=网页链接，3=COS 对接，4=外部导入<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOC_SOURCE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>DOC_SOURCE_TYPE_LOCAL</td><td>1</td><td>本地上传</td></tr><tr><td>DOC_SOURCE_TYPE_URL</td><td>2</td><td>网页链接</td></tr><tr><td>DOC_SOURCE_TYPE_COS</td><td>3</td><td>COS 对接</td></tr><tr><td>DOC_SOURCE_TYPE_IMPORT</td><td>4</td><td>外部导入</td></tr></tbody></table></p>
   */
  SourceType?: number
}

/**
 * DescribeConflictQASummaryList请求参数结构体
 */
export interface DescribeConflictQASummaryListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>通用过滤（支持按 status 筛选 PENDING/RESOLVED）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * DescribeSkillSummaryList请求参数结构体
 */
export interface DescribeSkillSummaryListRequest {
  /**
   * 空间ID，必填
   */
  SpaceId: string
  /**
   * 仅查询当前用户收藏的 Skill
   */
  FavoriteOnly?: boolean
  /**
   *    过滤条件(多个Filter之间为AND关系,同一Filter的多个Values为OR关系):
   - SkillIdList: Skill ID列表,字符串数组,精确匹配
   - ProviderType: Skill 提供方类型,枚举值数组,精确匹配
     (SKILL_PROVIDER_TYPE_OFFICIAL=1/SKILL_PROVIDER_TYPE_THIRD_PARTY=2/SKILL_PROVIDER_TYPE_CUSTOM=3/SKILL_PROVIDER_TYPE_CUSTOM_SHARED=4)
   - CategoryKey: 分类标识,字符串数组,精确匹配
   - AnalysisStatus: 安全检测状态,枚举值数组,精确匹配
     (SKILL_ANALYSIS_PENDING=0/SKILL_ANALYSIS_RUNNING=1/SKILL_ANALYSIS_AVAILABLE=2/SKILL_ANALYSIS_UNAVAILABLE=3/SKILL_ANALYSIS_FAILED=4)
   - RiskLevel: 风险等级,枚举值数组,精确匹配
     (SKILL_RISK_NONE=0/SKILL_RISK_LOW=1/SKILL_RISK_MEDIUM=2/SKILL_RISK_HIGH=3)
- SkillStatus: Skill 维度发布状态,枚举值数组,精确匹配,多值之间 OR;仅在 Perspective=EDITOR/ALL 时有实际意义
(SKILL_STATUS_INITIALIZED=0/SKILL_STATUS_AUDITING=1/SKILL_STATUS_PENDING_RELEASE=2/SKILL_STATUS_RELEASED=3)
   - ShareStatus: 共享状态,枚举值数组,精确匹配,仅在ProviderType包含SKILL_PROVIDER_TYPE_CUSTOM/SKILL_PROVIDER_TYPE_CUSTOM_SHARED时生效
     (SHARE_STATUS_UNSHARED=0/SHARE_STATUS_SHARED=1/SHARE_STATUS_APPROVING=2)
   - Perspective: 视角枚举,字符串单值,Values 长度必须为 1,多值视为非法;仅在 ProviderType=SKILL_PROVIDER_TYPE_CUSTOM 时生效;不传默认 USER
     (USER=使用者视角,仅返回仅有使用权限的 Skill / EDITOR=编辑者视角,仅返回有编辑权限的 Skill / ALL=全量视角,返回有任一权限位的 Skill)
  - Creator: 创建者过滤,字符串单值,Values 长度必须为 1,多值视为非法;仅在 ProviderType=SKILL_PROVIDER_TYPE_CUSTOM 时生效
   当前仅支持占位符 "$self",表示仅返回当前调用者创建的 Skill
   后续如需扩展为指定身份,再在此处追加约定
   */
  FilterList?: Array<Filter>
  /**
   * 页码，从 0 开始
   */
  PageNumber?: number
  /**
   * 每页数量，最大值 100
   */
  PageSize?: number
  /**
   * 名称/展示名称模糊搜索
   */
  Query?: string
}

/**
 * 文档链接
 */
export interface DocLink {
  /**
   * <p>COS 链接地址，可用作预览和下载</p>
   */
  CosUrl?: string
  /**
   * <p>外部链接</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExternalLink?: DocExternalLink
}

/**
 * CopyApp返回参数结构体
 */
export interface CopyAppResponse {
  /**
   * new_app_id
   */
  NewAppId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent 插件凭据配置
 */
export interface AgentPluginCredentialConfig {
  /**
   * <p>插件鉴权值来源</p><p>枚举值：</p><ul><li>0： 未指定</li><li>1： 使用插件默认鉴权值，仅 APIKey/AccessKey 支持</li><li>2： 引用凭证</li><li>3： 引用变量</li></ul>
   */
  AuthValueSource?: number
  /**
   * <p>凭证ID</p><p>入参限制：AuthValueSource=2时必填</p>
   */
  CredentialId?: string
  /**
   * <p>参数配置</p>
   */
  ParamList?: Array<AgentPluginCredentialParam>
}

/**
 * SaveWorkflowToolNodeOutput请求参数结构体
 */
export interface SaveWorkflowToolNodeOutputRequest {
  /**
   * <p>回调Token</p><p>Request Header X-ADP-Callback-Token</p>
   */
  CallbackToken?: string
  /**
   * <p>回调结果</p>
   */
  Result?: string
}

/**
 * CallMCPTool返回参数结构体
 */
export interface CallMCPToolResponse {
  /**
   * <p>JSON：完整 CallToolResult 原文，含 structuredContent / isError / _meta</p>
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 连接器资源及上级链
 */
export interface ConnectorResource {
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>1： 空间（乐享知识库）</li><li>2： 文件夹</li><li>3： 文档或文件</li><li>4： 团队</li></ul>
   */
  Type?: number
  /**
   * <p>连接器侧资源 ID</p>
   */
  ResourceId?: string
  /**
   * <p>资源名称快照</p>
   */
  Name?: string
  /**
   * <p>祖先链快照，自顶向下且不含自身，最多 100 项；顶层资源为空。</p>
   */
  AncestorList?: Array<ConnectorResourceRef>
}

/**
 * ComplexBillingItem
 */
export interface ComplexBillingItem {
  /**
   * <p>复合计费维度信息</p>
   */
  BillingAttributeList?: Array<BillingAttribute>
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>UNKNOW</td><td>0</td><td></td></tr><tr><td>TOKEN</td><td>1</td><td>按token</td></tr><tr><td>PAGE_COUNT</td><td>2</td><td>按页数</td></tr><tr><td>TIMES</td><td>3</td><td>按次数</td></tr><tr><td>TIMES_THOUSAND</td><td>4</td><td>按千次数</td></tr><tr><td>SECOND</td><td>5</td><td>按时长</td></tr><tr><td>CHARACTER</td><td>6</td><td>按字符数</td></tr><tr><td>CHARACTER_THOUSAND</td><td>7</td><td>按千字符数</td></tr><tr><td>SHEET</td><td>8</td><td>按张</td></tr><tr><td>NUMBER</td><td>9</td><td>按个数</td></tr></tbody></table>
   */
  BillingUnit?: number
  /**
   * <p>现金价格</p><p>单位：元</p>
   */
  CashPrice?: number
  /**
   * <p>pu价格</p><p>单位：pu</p>
   */
  PuPrice?: number
}

/**
 * BackgroundImage 背景图片配置
 */
export interface BackgroundImage {
  /**
   * 亮度值
   */
  Brightness: number
  /**
   * 横图(pc)
   */
  LandscapeImageUrl: string
  /**
   * 原始图
   */
  OriginalImageUrl: string
  /**
   * 长图(手机)
   */
  PortraitImageUrl: string
  /**
   * 主题色
   */
  ThemeColor: string
}

/**
 * ModifyConflictQA返回参数结构体
 */
export interface ModifyConflictQAResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * <p>模型完整信息</p>
 */
export interface Model {
  /**
   * <p>模型徽章列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BadgeList?: Array<ModelBadge>
  /**
   * <p>模型作者信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeveloperInfo?: ModelDeveloperBasic
  /**
   * <p>模型限制信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LimitInfo?: ModelLimit
  /**
   * <p>模型基本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelBasic?: ModelBasic
  /**
   * <p>模型超参配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParameterList?: Array<ModelParameter>
  /**
   * <p>模型属性配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertyList?: Array<ModelProperty>
  /**
   * <p>模型提供商信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProviderInfo?: ModelProviderBasic
  /**
   * <p>模型状态信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusInfo?: ModelStatus
  /**
   * <p>模型标签列表</p>
   */
  TagList?: Array<string>
}

/**
 * 标准词校验项
 */
export interface LabelTermCheckResult {
  /**
   * 校验结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckResult?: CheckResult
  /**
   * 待校验的标准词
   */
  Term?: string
  /**
   * 已存在时返回对应标准词 ID
   */
  TermId?: string
}

/**
 * 搜索资源状态信息
 */
export interface SearchResourceStatusInfo {
  /**
   * 搜索资源状态: AVAILABLE(1)=资源可用, EXHAUSTED(2)=资源已用尽。枚举值: 1:资源可用, 2:资源已用尽
   */
  ResourceStatus: number
}

/**
 * 工具信息
 */
export interface ToolSummary {
  /**
   * <p>工具Id</p>
   */
  ToolId?: string
}

/**
 * CreateQAGenerationTask请求参数结构体
 */
export interface CreateQAGenerationTaskRequest {
  /**
   * <p>待生成 QA 的文档 ID 列表（数量：1~20）</p>
   */
  DocIdList: Array<string>
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
}

/**
 * 钉钉机器人渠道配置
 */
export interface DingTalkChannelConfig {
  /**
   * <p>钉钉机器人ClientId（AppKey）</p>
   */
  AppKey?: string
  /**
   * <p>钉钉机器人ClientSecret（AppSecret）</p>
   */
  AppSecret?: string
}

/**
 * AppVariableValue
 */
export interface AppVariableValue {
  /**
   * <p>变量ID</p>
   */
  VariableId?: string
  /**
   * <p>变量值</p>
   */
  VariableValue?: string
}

/**
 * DescribeSpaceList请求参数结构体
 */
export interface DescribeSpaceListRequest {
  /**
   * 支持空间名称模糊搜索
   */
  Query?: string
}

/**
 * AppTriggerRunLog
 */
export interface AppTriggerRunLog {
  /**
   * <p>会话id</p>
   */
  ConversationId?: string
  /**
   * <p>执行时间</p>
   */
  DurationMs?: string
  /**
   * <p>结束时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  EndTime?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_FIRE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_FIRE_TYPE_SCHEDULED</td><td>1</td><td>定时触发</td></tr><tr><td>APP_TRIGGER_FIRE_TYPE_WEBHOOK</td><td>2</td><td>Webhook 触发</td></tr><tr><td>APP_TRIGGER_FIRE_TYPE_MANUAL_RUN</td><td>3</td><td>手动立即执行</td></tr><tr><td>APP_TRIGGER_FIRE_TYPE_TEST_RUN</td><td>4</td><td>测试执行</td></tr></tbody></table>
   */
  FireType?: number
  /**
   * <p>触发实例id</p>
   */
  InstanceId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>TIMER_RUN_PUSH_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>TIMER_RUN_PUSH_STATUS_NONE</td><td>1</td><td>未配置推送</td></tr><tr><td>TIMER_RUN_PUSH_STATUS_WAITING</td><td>2</td><td>等待推送</td></tr><tr><td>TIMER_RUN_PUSH_STATUS_SUCCESS</td><td>3</td><td>推送成功</td></tr><tr><td>TIMER_RUN_PUSH_STATUS_FAILED</td><td>4</td><td>推送失败</td></tr></tbody></table>
   */
  PushStatus?: number
  /**
   * <p>结果码</p>
   */
  ResultCode?: string
  /**
   * <p>结果概要</p>
   */
  ResultSummary?: string
  /**
   * <p>单次对话id</p>
   */
  RunId?: string
  /**
   * <p>触发时间</p><p>参数格式：YYYY:MM:DD hh:mm:ss</p>
   */
  ScheduledFireTime?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>开始执行时间</p><p>参数格式：YYYY:MM:DD hh:mm:ss</p>
   */
  StartTime?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>TIMER_RUN_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>TIMER_RUN_STATUS_PENDING</td><td>1</td><td>等待执行</td></tr><tr><td>TIMER_RUN_STATUS_RUNNING</td><td>2</td><td>执行中</td></tr><tr><td>TIMER_RUN_STATUS_RETRY_WAIT</td><td>3</td><td>等待重试</td></tr><tr><td>TIMER_RUN_STATUS_SUCCESS</td><td>4</td><td>成功</td></tr><tr><td>TIMER_RUN_STATUS_DEAD</td><td>5</td><td>失败终态 (重试耗尽 / 不可重试)</td></tr><tr><td>TIMER_RUN_STATUS_CANCELLED</td><td>6</td><td>被任务暂停/删除/修改取消</td></tr></tbody></table>
   */
  Status?: number
  /**
   * <p>触发器id</p>
   */
  TriggerId?: string
  /**
   * <p>是否已读</p>
   */
  Unread?: boolean
  /**
   * <p>访客Id</p>
   */
  UserId?: string
  /**
   * <p>工作流运行id</p>
   */
  WorkflowRunId?: string
}

/**
 * Content 消息内容信息
 */
export interface ConversationContent {
  /**
   * <p>文本内容</p>
   */
  Text: string
  /**
   * <p>内容类型, text：文本,image：图片,file：文件,custom_variables：自定义输入参数信息,widget_action：widget动作信息</p>
   */
  Type: string
  /**
   * <p>自定义参数数据</p>
   */
  CustomParamList?: Array<string>
  /**
   * <p>自定义参数数据</p>
   */
  CustomParams?: Array<string>
  /**
   * <p>自定义变量数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomVariablesData?: string
  /**
   * <p>企业表单</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnterpriseCharts?: string
  /**
   * <p>文件信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  File?: ConversationFileInfo
  /**
   * <p>MCP-APP调用信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  McpApp?: ConversationMcpApp
  /**
   * <p>选项卡列表</p>
   */
  OptionCardList?: Array<string>
  /**
   * <p>选项卡列表</p>
   */
  OptionCards?: Array<string>
  /**
   * <p>选项卡模式 枚举值: 0-OPTION_MODE_SINGLE(单选), 1-OPTION_MODE_MULTI(多选)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptionMode?: number
  /**
   * <p>问卷信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Questionnaire?: ConversationQuestionnaire
  /**
   * <p>引用角标信息列表</p>
   */
  QuoteInfoList?: Array<ConversationQuoteInfo>
  /**
   * <p>引用角标信息列表</p>
   */
  QuoteInfos?: Array<ConversationQuoteInfo>
  /**
   * <p>参考来源列表</p>
   */
  ReferenceList?: Array<ConversationReference>
  /**
   * <p>参考来源列表</p>
   */
  References?: Array<ConversationReference>
  /**
   * <p>关联记录 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedRecordId?: string
  /**
   * <p>智能体任务列表</p>
   */
  TaskList?: Array<ConversationAgentTask>
  /**
   * <p>智能体任务列表</p>
   */
  Tasks?: Array<ConversationAgentTask>
  /**
   * <p>Widget 信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Widget?: ConversationWidget
  /**
   * <p>Widget 动作信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WidgetAction?: ConversationWidgetAction
  /**
   * <p>工作流输入参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowInput?: string
  /**
   * <p>安全输入组件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecureInput?: ConversationSecureInput
}

/**
 * CAM授权信息
 */
export interface CamAuthConfig {
  /**
   * <p>角色名称</p>
   */
  RoleName: string
  /**
   * <p>密钥位置 HEADER/QUERY</p><p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 | 头鉴权 |<br>| 1 | 请求信息鉴权 |</p>
   */
  KeyLocation?: number
  /**
   * <p>SecretId字段名称</p>
   */
  SecretIdName?: string
  /**
   * <p>SecretKey字段名称</p>
   */
  SecretKeyName?: string
  /**
   * <p>CAM Access Key 字段配置</p>
   */
  ParamList?: Array<AccessKeyParamConfig>
  /**
   * <p>是否支持CAM角色授权</p>
   */
  SupportRoleAuth?: boolean
}

/**
 * DescribeSkillReferenceList返回参数结构体
 */
export interface DescribeSkillReferenceListResponse {
  /**
   * <p>按 SkillRefType 分组的引用汇总：某类型 total_count = 0 时不入组（不返回空占位） 本期同时落 OPENCLAW / AGENT / CORP_ASSISTANT 三路</p>
   */
  ReferenceList?: Array<SkillReferenceGroup>
  /**
   * <p>当前用户是否允许强制删除有引用的Skill</p>
   */
  AllowForceModify?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * <p>连接器资源引用</p>
 */
export interface ConnectorResourceRef {
  /**
   * <p>连接器侧资源 ID</p>
   */
  ResourceId: string
  /**
   * <p>资源类型：1-空间（乐享知识库），2-文件夹，3-文档或文件，4-团队；0 无效。</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CONNECTOR_RESOURCE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定，不允许用于资源引用</td></tr><tr><td>CONNECTOR_RESOURCE_TYPE_WORKSPACE</td><td>1</td><td>空间；乐享个人知识库和团队知识库均为此类型</td></tr><tr><td>CONNECTOR_RESOURCE_TYPE_FOLDER</td><td>2</td><td>文件夹</td></tr><tr><td>CONNECTOR_RESOURCE_TYPE_DOC</td><td>3</td><td>文档或文件</td></tr><tr><td>CONNECTOR_RESOURCE_TYPE_GROUP</td><td>4</td><td>团队或群组</td></tr></tbody></table>
   */
  Type: number
  /**
   * <p>资源名称；请求中选填，不参与资源定位。</p>
   */
  Name?: string
}

/**
 * UnfavoritePlugin返回参数结构体
 */
export interface UnfavoritePluginResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKB请求参数结构体
 */
export interface CreateKBRequest {
  /**
   * <p>知识库类型（不可为 0，取值：1=默认知识库，2=共享知识库）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KB_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KB_TYPE_DEFAULT</td><td>1</td><td>默认知识库</td></tr><tr><td>KB_TYPE_SHARED</td><td>2</td><td>共享知识库</td></tr></tbody></table></p>
   */
  KbType: number
  /**
   * <p>工作空间 ID</p>
   */
  SpaceId: string
  /**
   * <p>可写属性</p>
   */
  Spec: KBSpec
  /**
   * <p>共享子类型：1=普通，2=公众号<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SHARED_KB_SUB_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SHARED_KB_SUB_TYPE_NORMAL</td><td>1</td><td>普通</td></tr><tr><td>SHARED_KB_SUB_TYPE_PUBLIC_ACCOUNT</td><td>2</td><td>公众号</td></tr></tbody></table></p>
   */
  SharedSubType?: number
}

/**
 * CreateWorkflowRun返回参数结构体
 */
export interface CreateWorkflowRunResponse {
  /**
   * <p>工作流运行实例的ID</p>
   */
  WorkflowRunId?: string
  /**
   * <p>创建时间（毫秒时间戳）</p>
   */
  CreateTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteMsgRecordCategory返回参数结构体
 */
export interface DeleteMsgRecordCategoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消息斜杠命令
 */
export interface CommandExecutionInfo {
  /**
   * <p>命令参数；一期为空</p>
   */
  Args?: string
  /**
   * <p>命令名，一期仅支持 goal</p>
   */
  Name?: string
  /**
   * <p>命令执行状态</p><p>枚举值：</p><ul><li>0： 未指定</li><li>1： 执行中：创建目标后进入执行状态</li><li>2： 已暂停：用户停止生成</li><li>3： 已完成：模型标记目标已达成</li><li>4： 已阻塞：模型标记遇到阻塞或系统熔断</li><li>5： 预算耗尽：执行步数预算耗尽</li><li>6： 失败：Run 执行出错或被审核中断</li></ul>
   */
  Status?: number
  /**
   * <p>命令结束原因</p>
   */
  Reason?: string
  /**
   * <p>命令运行步数</p>
   */
  Round?: number
  /**
   * <p>命令开始时间（毫秒级时间戳）</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  StartTime?: string
  /**
   * <p>命令结束时间（毫秒级时间戳）</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  EndTime?: string
  /**
   * <p>命令耗时（毫秒）</p>
   */
  ElapsedMs?: string
}

/**
 * 生成模型配置
 */
export interface GenerateModel {
  /**
   * 生成模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * FavoriteSkill返回参数结构体
 */
export interface FavoriteSkillResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SkillShare Skill 企业共享信息。
 */
export interface SkillShare {
  /**
   * <p>审批ID</p>
   */
  ApprovalId: string
  /**
   * <p>共享后关联的新 skill_id</p>
   */
  ShareSkillId: string
  /**
   * <p>共享版本，如 1.0.0</p>
   */
  ShareVersion: string
  /**
   * <p>共享版本ID</p>
   */
  ShareVersionId: string
  /**
   * <p>原 skill_id</p>
   */
  SkillId: string
  /**
   * <p>共享状态</p><p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 | 未共享 |<br>| 1 | 已共享 |<br>| 2 | 审批中 |</p>
   */
  Status: number
  /**
   * <p>企业共享范围</p>
   */
  CorpShareConfig?: SkillCorpShareConfig
}

/**
 * AppShareWhitelistItem
 */
export interface AppShareWhitelistItem {
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_UIN</td><td>1</td><td>UIN账号</td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_PHONE</td><td>2</td><td>手机号码</td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_EMAIL</td><td>3</td><td>邮箱地址</td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_IP</td><td>4</td><td>IP地址</td></tr><tr><td>APP_SHARE_WHITELIST_TYPE_RTX</td><td>5</td><td>RTX账号</td></tr></tbody></table>
   */
  Type?: number
  /**
   * <p>白名单数组信息</p><p>参数格式：白名单值</p>
   */
  Values?: Array<string>
}

/**
 * ModifyKB请求参数结构体
 */
export interface ModifyKBRequest {
  /**
   * <p>知识库 ID</p>
   */
  KbId: string
  /**
   * <p>可写属性（与 update_mask 配合使用）</p>
   */
  Spec: KBSpec
  /**
   * <p>字段掩码：指定要修改的字段（蛇形字段名），未列出的字段忽略</p>
   */
  UpdateMask: FieldMask
  /**
   * <p>扩展操作（用于承载无法归类到常规字段修改的特殊操作，例如触发超量恢复等；需在 update_mask 中同时传入 &#39;extend_fields&#39; 才会生效，取值参见 KBExtendedAction：1=触发恢复超量）</p>
   */
  ExtendFields?: KBModifyExtendFields
}

/**
 * CreateWebSocketToken请求参数结构体
 */
export interface CreateWebSocketTokenRequest {
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
}

/**
 * CreateWorkflowRun请求参数结构体
 */
export interface CreateWorkflowRunRequest {
  /**
   * <p>应用ID, 获取方法参看如何获取 <a href="https://cloud.tencent.com/document/product/1759/109469#4eecb8c1-6ce4-45f5-8fa2-b269449d8efa">AppId</a></p>
   */
  AppId: string
  /**
   * <p>运行环境。1:开发域，2:生产域</p>
   */
  Domain: number
  /**
   * <p>用户输入的内容</p>
   */
  Query?: string
  /**
   * <p>API参数配置</p>
   */
  CustomVariableList?: Array<CustomVariable>
  /**
   * <p>用户ID</p>
   */
  UserId?: string
}

/**
 * NodeRunExecution
 */
export interface NodeRunExecution {
  /**
   * <p>批次运行汇总</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BatchRunSummary?: BatchRunSummary
  /**
   * <p>结束时间（毫秒时间戳）</p>
   */
  EndTime?: string
  /**
   * <p>开始时间（毫秒时间戳）</p>
   */
  StartTime?: string
}

/**
 * DescribeQA请求参数结构体
 */
export interface DescribeQARequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>QA ID</p>
   */
  QaId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * DeleteSkill返回参数结构体
 */
export interface DeleteSkillResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Skill 异常通知。
 */
export interface SkillNotice {
  /**
   * 通知级别

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 占位 |
| 1 | 成功，字符串面："success" |
| 2 | 警告，字符串面："warning" |
| 3 | 错误，字符串面："error" |
   */
  Level?: number
  /**
   * 文案（i18n 后字符串）
   */
  NoticeContent?: string
  /**
   * 触发本通知的 Skill 版本ID
   */
  TriggerVersionId?: string
  /**
   * 通知类型 

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 占位 |
| 1 | 发布失败 |
| 2 | 共享审批被拒 |
   */
  Type?: number
}

/**
 * DescribeAgentReleasePreviewList请求参数结构体
 */
export interface DescribeAgentReleasePreviewListRequest {
  /**
   * <p>应用Id</p>
   */
  AppId: string
  /**
   * <p>页码</p>
   */
  PageNumber: number
  /**
   * <p>每页数量在1到200之间</p>
   */
  PageSize: number
  /**
   * <p>查询关键字, 用于模糊匹配标题</p>
   */
  Query?: string
  /**
   * <p>过滤条件</p><p>入参限制：支持 StartTime、EndTime、ActionList、ReleaseStatusList</p>
   */
  FilterList?: Array<Filter>
}

/**
 * 文档开关配置
 */
export interface DocSwitch {
  /**
   * <p>是否可下载</p>
   */
  DownloadEnabled?: boolean
  /**
   * <p>是否在参考来源中展示</p>
   */
  ReferEnabled?: boolean
}

/**
 * PauseAppTrigger请求参数结构体
 */
export interface PauseAppTriggerRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * UnfavoritePromptTemplate返回参数结构体
 */
export interface UnfavoritePromptTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 元数据值
 */
export interface MetaValue {
  /**
   * <p>元数据值名称（仅展示使用）</p>
   */
  Name?: string
  /**
   * <p>是否引用该类型下的全部值（true 时 ref_value_id 应为 0）</p>
   */
  RefAll?: boolean
  /**
   * <p>元数据引用的业务 ID（属性 ID、分类 ID 等）；ref_all=true 时该字段应为 0</p>
   */
  RefValueId?: string
  /**
   * <p>元数据使用场景：1=仅检索使用，2=检索和生成都使用<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>META_SCENE_UNKNOWN</td><td>0</td><td>未知</td></tr><tr><td>META_SCENE_SEARCH_ONLY</td><td>1</td><td>仅检索使用</td></tr><tr><td>META_SCENE_ALL</td><td>2</td><td>检索和生成都使用</td></tr></tbody></table></p>
   */
  Scene?: number
  /**
   * <p>元数据值类型：1=属性标签，2=文档分类，3=问答分类<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>META_VALUE_TYPE_UNKNOWN</td><td>0</td><td>未知</td></tr><tr><td>META_VALUE_TYPE_TAG</td><td>1</td><td>属性标签</td></tr><tr><td>META_VALUE_TYPE_DOC_CATEGORY</td><td>2</td><td>文档分类</td></tr><tr><td>META_VALUE_TYPE_QA_CATEGORY</td><td>3</td><td>问答分类</td></tr></tbody></table></p>
   */
  ValueType?: number
}

/**
 * 安全输入项目
 */
export interface ConversationSecureInputItem {
  /**
   * <p>安全输入项Key</p>
   */
  Key?: string
  /**
   * <p>安全输入项显示名称</p>
   */
  Label?: string
  /**
   * <p>安全输入项描述</p>
   */
  Description?: string
  /**
   * <p>安全输入项值</p>
   */
  Value?: string
  /**
   * <p>是否必填</p>
   */
  IsRequired?: boolean
}

/**
 * DescribePlugin返回参数结构体
 */
export interface DescribePluginResponse {
  /**
   * <p>插件详情</p>
   */
  Plugin?: Plugin
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * QA 创建规格（一次性输入的非持久化数据）
 */
export interface QACreateSpec {
  /**
   * <p>问题</p>
   */
  Question: string
  /**
   * <p>答案</p>
   */
  Answer?: string
  /**
   * <p>分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>关联文档 ID</p>
   */
  DocId?: string
  /**
   * <p>知识生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>适用范围（标签条件）</p>
   */
  LabelRefList?: Array<LabelRefIdentity>
  /**
   * <p>问题描述</p>
   */
  QuestionDescription?: string
  /**
   * <p>相似问列表</p>
   */
  SimilarQuestionList?: Array<string>
}

/**
 * 模型超参
 */
export interface ModelParameter {
  /**
   * <p>默认值</p>
   */
  DefaultValue?: string
  /**
   * <p>可选值列表</p>
   */
  EnumValueList?: Array<string>
  /**
   * <p>最大值（仅数值类型有效）</p>
   */
  MaxValue?: number
  /**
   * <p>最小值（仅数值类型有效）</p>
   */
  MinValue?: number
  /**
   * <p>超参名称</p>
   */
  Name?: string
  /**
   * <p>超参类型。1-浮点数, 2-整数, 3-字符串</p>
   */
  Type?: number
}

/**
 * Webhook 来源扩展配置。
 */
export interface AppTriggerWebhookConfigExt {
  /**
   * 访问外部平台的 OAuth 凭证 ID，不能为空。
   */
  CredentialId: string
  /**
   * <p>绑定凭证的只读摘要；创建和修改时忽略</p>
   */
  Credential?: AppTriggerWebhookCredential
  /**
   * 工蜂配置，仅 WebhookProvider=1 时使用，与 TAPDConfig 互斥。
   */
  GongfengConfig?: AppTriggerGongfengWebhookConfig
  /**
   * TAPD 配置，仅 WebhookProvider=2 时使用，与 GongfengConfig 互斥。
   */
  TAPDConfig?: AppTriggerTAPDWebhookConfig
}

/**
 * 过期策略（有效时间与超过有效时间后的行为）
 */
export interface ExpirationPolicy {
  /**
   * <p>有效时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EffectivePeriod?: EffectivePeriod
  /**
   * <p>超过有效时间后的行为：1=NOT_RETRIEVABLE 不可被检索，2=RETRIEVABLE 仍可被检索；永久有效时无意义<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>EXPIRE_BEHAVIOR_UNKNOWN</td><td>0</td><td>未指定（服务端按默认处理）</td></tr><tr><td>EXPIRE_BEHAVIOR_NOT_RETRIEVABLE</td><td>1</td><td>不可被检索（到期下架）</td></tr><tr><td>EXPIRE_BEHAVIOR_RETRIEVABLE</td><td>2</td><td>仍可被检索（到期不下架，仅标记时效范围）</td></tr></tbody></table></p>
   */
  ExpireBehavior?: number
}

/**
 * ManualOnlySchedule
 */
export interface ManualOnlySchedule {
  /**
   * 启用
   */
  Enabled?: boolean
}

/**
 * DescribeAccountList请求参数结构体
 */
export interface DescribeAccountListRequest {
  /**
   * <p>页码</p><p>从0开始</p>
   */
  PageNumber?: number
  /**
   * <p>分页数量</p><p>取值范围：[1, 100]</p><p>单位：个</p><p>最大100</p>
   */
  PageSize?: number
  /**
   * <p>参数过滤</p><p>支持SpaceId,NIckName 过滤查询</p>
   */
  FilterList?: Array<Filter>
}

/**
 * 微信客服渠道配置
 */
export interface WechatCustomerServiceChannelConfig {
  /**
   * <p>企业微信应用Secret</p>
   */
  AgentSecret?: string
  /**
   * <p>头像URL</p>
   */
  Avatar?: string
  /**
   * <p>回调配置</p>
   */
  Callback?: CallbackConfig
  /**
   * <p>客服账号ID</p>
   */
  CustomerServiceId?: string
  /**
   * <p>客服账号名称</p>
   */
  Name?: string
  /**
   * <p>客服形象二维码URL</p>
   */
  ShareCodeUrl?: string
  /**
   * <p>企业微信企业ID</p>
   */
  WecomCorpId?: string
}

/**
 * DescribeConversationList返回参数结构体
 */
export interface DescribeConversationListResponse {
  /**
   * <p>会话列表</p>
   */
  ConversationList?: Array<Conversation>
  /**
   * <p>会话列表</p>
   */
  Conversations?: Array<Conversation>
  /**
   * <p>总数</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多智能体配置
 */
export interface MultiAgentConfig {
  /**
   * Agent协同配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  AgentCollaboration: AgentCollaborationConfig
}

/**
 * CreateWebSocketToken返回参数结构体
 */
export interface CreateWebSocketTokenResponse {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>WebSocket Token</p>
   */
  Token?: string
  /**
   * <p>用户ID，在后续DescribeUserDialogConfig接口中会使用</p>
   */
  UserId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChannelList返回参数结构体
 */
export interface DescribeChannelListResponse {
  /**
   * <p>渠道列表</p>
   */
  ChannelList?: Array<Channel>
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
 * 统计信息
 */
export interface Statistic {
  /**
   * <p>首token耗时</p>
   */
  FirstTokenCostMs: number
  /**
   * <p>输入token数量</p>
   */
  InputTokens: number
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>输出token数量</p>
   */
  OutputTokens: number
  /**
   * <p>推理总耗时</p>
   */
  TotalCostMs: number
  /**
   * <p>输入+输出总token</p>
   */
  TotalTokens: number
}

/**
 * QA 分片高亮信息
 */
export interface QASegmentHighlight {
  /**
   * <p>高亮结束位置</p>
   */
  EndPos?: string
  /**
   * <p>高亮起始位置</p>
   */
  StartPos?: string
}

/**
 * DescribeSkillCategoryList返回参数结构体
 */
export interface DescribeSkillCategoryListResponse {
  /**
   * Skill 分类列表
   */
  CategoryList?: Array<SkillCategory>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单项计费资源的配额与用量
 */
export interface ResourceUsage {
  /**
   * <p>最近7天即将到期的额度</p><p>单位：无</p><p>默认值：0</p>
   */
  ExpiringQuota?: number
  /**
   * <p>配额上限；未购买时为 0；IsUnlimited 为 true 时该值无意义</p>
   */
  Quota?: number
  /**
   * <p>计量单位，同时决定 Quota/Used 的取值范围；枚举值：RESOURCE_UNIT_COUNT(1) 个、RESOURCE_UNIT_BYTE(2) 字节、RESOURCE_UNIT_PU(3) PU（仅此单位允许小数）、RESOURCE_UNIT_QPM(4) 次/分钟、RESOURCE_UNIT_TPM(5) token/分钟、RESOURCE_UNIT_CONCURRENCY(6) 并发路数、RESOURCE_UNIT_COMPUTE_UNIT(7) 计算单元</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>RESOURCE_UNIT_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>RESOURCE_UNIT_COUNT</td><td>1</td><td>个（成员、空间、应用、共享知识库数量等）</td></tr><tr><td>RESOURCE_UNIT_BYTE</td><td>2</td><td>字节（知识库容量、云盘容量）</td></tr><tr><td>RESOURCE_UNIT_PU</td><td>3</td><td>PU</td></tr><tr><td>RESOURCE_UNIT_QPM</td><td>4</td><td>次/分钟（应用接口 QPM）</td></tr><tr><td>RESOURCE_UNIT_TPM</td><td>5</td><td>token/分钟（专属 TPM）</td></tr><tr><td>RESOURCE_UNIT_CONCURRENCY</td><td>6</td><td>并发路数（专属并发）</td></tr><tr><td>RESOURCE_UNIT_COMPUTE_UNIT</td><td>7</td><td>计算单元（专属算力）</td></tr></tbody></table>
   */
  Unit?: number
  /**
   * <p>已用量；规格型资源（专属并发/专属 TPM/专属算力/应用接口 QPM）无用量概念，恒为 -1</p>
   */
  Used?: number
  /**
   * <p>计费资源类型</p><p>枚举值：</p><ul><li>1： 套餐包</li><li>2： PU（资源包 PU / PU 扩容包）</li><li>3： 空间数量（工作空间扩容包）</li><li>4： 成员数量（坐席包，基础账号）</li><li>5： 知识库存储容量（知识库扩容包）</li><li>6： 共享知识库数量（知识库数量扩容包）</li><li>7： 应用数量（应用数量扩容包）</li><li>8：  云盘存储容量（云盘容量扩容包）</li><li>9： 应用接口 QPM（应用接口 QPM 并发扩容包）</li><li>10： 专属并发（规格型，无用量）</li><li>11：  专属 TPM（规格型，无用量）</li><li>12： 专属算力/计算单元（规格型，无用量）</li></ul>
   */
  ResourceType?: number
  /**
   * <p>赠送额度</p><p>单位：无</p><p>默认值：0</p><p>单位：无</p>
   */
  SendQuota?: number
  /**
   * <p>套餐包额度</p><p>单位：无</p><p>默认值：0</p>
   */
  PlanQuota?: number
}

/**
 * 飞书机器人渠道配置
 */
export interface LarkChannelConfig {
  /**
   * <p>飞书机器人AppId</p>
   */
  AppId?: string
  /**
   * <p>飞书机器人AppSecret</p>
   */
  AppSecret?: string
}

/**
 * 查询时间范围（Unix 秒）
 */
export interface TimeRange {
  /**
   * <p>结束时间，Unix 秒</p>
   */
  EndTime: string
  /**
   * <p>开始时间，Unix 秒</p>
   */
  StartTime: string
}

/**
 * DescribeConsumptionDetailList返回参数结构体
 */
export interface DescribeConsumptionDetailListResponse {
  /**
   * <p>资源消耗明细列表</p>
   */
  ConsumptionDetailList?: Array<ConsumptionDetail>
  /**
   * <p>总记录数，用于前端分页</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 冲突问摘要信息
 */
export interface ConflictQASummary {
  /**
   * <p>冲突组 ID</p>
   */
  ConflictGroupId?: string
}

/**
 * ModifyChannel返回参数结构体
 */
export interface ModifyChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCategory请求参数结构体
 */
export interface DeleteCategoryRequest {
  /**
   * <p>待删除的分类 ID</p>
   */
  CategoryId: string
  /**
   * <p>分类类型（不可为 0，取值：1=文档分类，2=问答分类）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CATEGORY_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>CATEGORY_TYPE_DOC</td><td>1</td><td>文档分类</td></tr><tr><td>CATEGORY_TYPE_QA</td><td>2</td><td>问答分类</td></tr></tbody></table></p>
   */
  CategoryType: number
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
}

/**
 * 文档外部链接信息
 */
export interface DocExternalLink {
  /**
   * <p>外部链接地址</p>
   */
  ExternalUrl?: string
  /**
   * <p>是否替换原文展示</p>
   */
  ReplaceOriginEnabled?: boolean
}

/**
 * ClawAgent Agent团队协作配置
 */
export interface ClawAgentAgentTeamConfig {
  /**
   * <p>是否开启Agent团队协作</p>
   */
  Enabled?: boolean
  /**
   * <p>prompt内容</p>
   */
  PromptContent?: string
}

/**
 * DescribePromptTemplateCategoryList请求参数结构体
 */
export type DescribePromptTemplateCategoryListRequest = null

/**
 * 用户访问配置
 */
export interface UserAccessConfig {
  /**
   * <p>客户自定义知识 ID</p>
   */
  CustomerKnowledgeId?: string
  /**
   * <p>文档是否公开</p>
   */
  IsPublic?: boolean
}

/**
 * 工作流运行实例元数据
 */
export interface WorkflowRunMetadata {
  /**
   * 用户的输入
   */
  Query?: string
  /**
   * 主模型名称
   */
  MainModelName?: string
  /**
   * API参数配置
   */
  CustomVariableList?: Array<CustomVariable>
  /**
   * 工作流的流程图
   */
  WorkflowGraph?: string
}

/**
 * 实时文档切分模型
 */
export interface FileSplitModel {
  /**
   * <p>实时文档解析模型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * Agent 的插件信息
 */
export interface AgentPlugin {
  /**
   * <p>插件基本配置</p>
   */
  Config?: AgentPluginConfig
  /**
   * <p>插件名称</p>
   */
  Name?: string
  /**
   * <p>插件图标url</p>
   */
  IconUrl?: string
  /**
   * <p>插件描述</p>
   */
  Description?: string
  /**
   * <p>插件产品分类</p><p>枚举值：</p><ul><li>0： 普通插件</li><li>1： 连接器类插件</li></ul>
   */
  PluginClass?: number
  /**
   * <p>插件状态</p><p>枚举值：</p><ul><li>0： 未知</li><li>1： 可用</li><li>2： 不可用</li></ul>
   */
  Status?: number
  /**
   * <p>插件鉴权配置状态</p><p>枚举值：</p><ul><li>0： 不需要授权</li><li>1： 未配置</li><li>2： 已配置</li></ul>
   */
  AuthConfigStatus?: number
}

/**
 * ModifyConversation返回参数结构体
 */
export interface ModifyConversationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提示词模板基本信息
 */
export interface PromptTemplateProfile {
  /**
   * <p>分类</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: PromptTemplateCategory
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>模板名称</p>
   */
  Name?: string
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId?: string
  /**
   * <p>模板类型。1-预置模板, 2-自定义模板</p>
   */
  PromptTemplateType?: number
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
  /**
   * <p>审计信息</p>
   */
  Audit?: Audit
}

/**
 * 知识库容量信息
 */
export interface ByteCapacity {
  /**
   * <p>最大容量</p>
   */
  MaxCapacity?: string
  /**
   * <p>超量失效容量</p>
   */
  ExceededInvalidCapacity?: string
  /**
   * <p>已使用容量</p>
   */
  UsedCapacity?: string
}

/**
 * 检索计费信息
 */
export interface SearchBilling {
  /**
   * <p>计费标签列表</p>
   */
  BillingTagList?: Array<KVPair>
  /**
   * <p>计费子业务类型</p>
   */
  FinanceSubBusinessType?: string
}

/**
 * DeleteQAList返回参数结构体
 */
export interface DeleteQAListResponse {
  /**
   * <p>批量删除结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 节点运行的基本信息
 */
export interface NodeRun {
  /**
   * 节点运行的ID
   */
  NodeRunId?: string
  /**
   * 节点ID
   */
  NodeId?: string
  /**
   * 工作流运行实例的ID
   */
  WorkflowRunId?: string
  /**
   * 节点名称
   */
  NodeName?: string
  /**
   * 节点类型。
1： 开始节点
2：参数提取节点
3：大模型节点
4：知识问答节点
5：知识检索节点
6：标签提取节点
7：代码执行节点
8：工具节点
9：逻辑判断节点
10：回复节点
11：选项卡节点
12：循环节点
13：意图识别节点
14：工作流节点
15：插件节点
16：结束节点
17: 变量聚合节点数据
18: 批处理节点
19: 消息队列节点
20: 数据库节点
21: 变量赋值节点数据
22: 变量转换节点数据
23: Agent节点
24: 注释节点
25: 文件收集节点
26: 文本收集节点
27: Widget节点
   */
  NodeType?: number
  /**
   * 运行状态。1: 初始状态；2: 运行中；3: 运行成功； 4: 运行失败； 5: 已取消
   */
  Status?: number
  /**
   * 错误信息
   */
  FailMessage?: string
  /**
   * 消耗的总时间（毫秒）
   */
  TotalCostMs?: number
  /**
   * 消耗的token总数
   */
  TotalTokens?: number
  /**
   * 错误码
   */
  FailCode?: string
  /**
   * 分支下标的列表
   */
  BranchIndexList?: Array<number | bigint>
}

/**
 * 会话重置信息
 */
export interface ConversationResetInfo {
  /**
   * <p>最近一次重置的毫秒级时间戳</p>
   */
  ResetTime?: string
  /**
   * <p>最近一次重置边界；该记录及更早的记录不再作为对话上下文</p>
   */
  ResetThroughRecordId?: string
}

/**
 * QA 来源与关联文档信息
 */
export interface QASourceInfo {
  /**
   * <p>关联文档的生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  DocEffectiveDomain?: number
  /**
   * <p>关联文档 ID</p>
   */
  DocId?: string
  /**
   * <p>关联文档名称</p>
   */
  FileName?: string
  /**
   * <p>关联文档类型</p>
   */
  FileType?: string
  /**
   * <p>来源描述</p>
   */
  SourceDesc?: string
  /**
   * <p>来源类型：1=文档生成，2=批量导入，3=手动录入<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>QA_SOURCE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>QA_SOURCE_TYPE_DOC</td><td>1</td><td>文档生成</td></tr><tr><td>QA_SOURCE_TYPE_BATCH_IMPORT</td><td>2</td><td>批量导入</td></tr><tr><td>QA_SOURCE_TYPE_MANUAL</td><td>3</td><td>手动录入</td></tr></tbody></table></p>
   */
  SourceType?: number
}

/**
 * SaveWorkflowDebugContext返回参数结构体
 */
export interface SaveWorkflowDebugContextResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * WidgetAction 组件交互动作信息
 */
export interface ConversationWidgetAction {
  /**
   * <p>动作类型，非枚举类型，用户自定义</p>
   */
  ActionType: string
  /**
   * <p>动作载荷</p>
   */
  Payload: string
  /**
   * <p>组件 ID</p>
   */
  WidgetId: string
  /**
   * <p>组件运行 ID</p>
   */
  WidgetRunId: string
}

/**
 * 通用校验结果
 */
export interface CheckResult {
  /**
   * 是否通过校验
   */
  Passed?: boolean
  /**
   * 失败原因（passed=false 时填充）
   */
  Reason?: string
}

/**
 * QuoteInfo 参考来源索引信息
 */
export interface ConversationQuoteInfo {
  /**
   * <p>参考来源的索引值</p>
   */
  Index: number
  /**
   * <p>参考来源位置</p>
   */
  Position: number
}

/**
 * DeleteLabelList请求参数结构体
 */
export interface DeleteLabelListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>待删除标签 ID 列表（数量：1~20）</p>
   */
  LabelIdList: Array<string>
}

/**
 * DescribeSpaceList返回参数结构体
 */
export interface DescribeSpaceListResponse {
  /**
   * 总数
   */
  TotalCount?: string
  /**
   * 空间列表
   */
  SpaceList?: Array<Space>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LINE渠道配置
 */
export interface LineChannelConfig {
  /**
   * <p>LINE Channel Access Token</p>
   */
  AccessToken?: string
  /**
   * <p>LINE回调地址</p>
   */
  CallbackUrl?: string
  /**
   * <p>LINE Channel Secret</p>
   */
  ChannelSecret?: string
}

/**
 * 单次对话记录统计信息
 */
export interface ConversationRecordSummary {
  /**
   * <p>回复记录 ID，对应 messages 中回复消息的 record_id</p>
   */
  RecordId?: string
  /**
   * <p>用户提问记录 ID，对应 messages 中用户消息的 record_id</p>
   */
  RelatedRecordId?: string
  /**
   * <p>单次对话耗时信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeUsage?: ConversationRecordTimeUsage
  /**
   * <p>单次对话 token 消耗信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenUsage?: ConversationRecordTokenUsage
  /**
   * <p>单次对话失败信息；成功时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorInfo?: ConversationRecordErrorInfo
  /**
   * <p>单次员工助理对话当前状态</p><p>枚举值：</p><ul><li>pending： 待处理</li><li>processing： 处理中</li><li>success： 成功</li><li>failed： 失败</li><li>stop： 停止</li></ul>
   */
  Status?: string
}

/**
 * 单次对话耗时信息
 */
export interface ConversationRecordTimeUsage {
  /**
   * <p>单次对话总耗时，单位毫秒</p>
   */
  Elapsed?: string
  /**
   * <p>首 token 耗时，单位毫秒</p>
   */
  FirstTokenCost?: string
  /**
   * <p>模型推理总耗时，单位毫秒</p>
   */
  TotalCost?: string
}

/**
 * App 应用完整信息
 */
export interface App {
  /**
   * <p>辅助信息(子状态/审批/申诉/搜索资源/特殊状态等)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuxiliaryInfo: AppAuxiliaryInfo
  /**
   * <p>配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Config: AppConfig
  /**
   * <p>元数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadata: AppMetadata
  /**
   * <p>应用密钥信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretInfo: AppSecretInfo
  /**
   * <p>分享链接信息(含访问控制)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShareUrlInfo: AppShareURLInfo
  /**
   * <p>状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: AppStatusInfo
  /**
   * <p>企业共享配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CorpShareConfig?: CorpShareConfig
  /**
   * <p>应用引用的共享知识库列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SharedKbList?: Array<AppSharedKbInfo>
  /**
   * <p>portal共享配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PortalShareConfig?: PortalShareConfig
  /**
   * <p>应用挂载云盘</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileVolumeMountList?: Array<FileVolumeMount>
  /**
   * <p>A2A配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AConfig?: A2AConfig
}

/**
 * AppTriggerParamBindingValue
 */
export interface AppTriggerParamBindingValue {
  /**
   * <p>参数值</p>
   */
  ParamValue?: string
  /**
   * <p>应用变量名</p>
   */
  VariableName?: string
}

/**
 * DescribeAppTriggerRunLogList返回参数结构体
 */
export interface DescribeAppTriggerRunLogListResponse {
  /**
   * <p>日志列表</p>
   */
  RunLogList?: Array<AppTriggerRunLog>
  /**
   * <p>日志列表数量</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文档解析模型参数
 */
export interface FileParseModel {
  /**
   * 模型别名
   */
  Alias: string
  /**
   * 模型描述
   */
  Description: string
  /**
   * 增强模式
   */
  EnhancementMode: string
  /**
   * 模型唯一ID
   */
  ModelId: string
  /**
   * 模型类型
   */
  ModelProviderType: string
  /**
   * 是否启用公式增强
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableFormulaEnhancement?: boolean
  /**
   * 是否启用 LLM 增强
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableLLMEnhancement?: boolean
  /**
   * 是否输出 HTML 表格
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputHtmlTable?: boolean
  /**
   * 支持的文件类型列表
   */
  SupportedFileList?: Array<SupportedFileType>
}

/**
 * 应用申诉信息(用户不可修改)
 */
export interface AppAppeal {
  /**
   * 申诉中的配置项
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppealingStatus: AppealingStatus
}

/**
 * DescribeSkillCategoryList请求参数结构体
 */
export type DescribeSkillCategoryListRequest = null

/**
 * 数智人配置
 */
export interface DigitalHumanConfig {
  /**
   * 数智人形象资产id
   */
  AssetKey: string
  /**
   * 数智人图片
   */
  Avatar: string
  /**
   * 数智人形象名称
   */
  Name: string
  /**
   * 数智人预览地址
   */
  PreviewUrl: string
}

/**
 * IntervalSchedule
 */
export interface IntervalSchedule {
  /**
   * 开始时间
   */
  StartAt?: string
  /**
   * 
枚举值:
| 枚举值 | uint |
| --- | --- |
| INTERVAL_UNIT_UNSPECIFIED | 0 |
| INTERVAL_UNIT_HOUR | 1 |
| INTERVAL_UNIT_DAY | 2 |
   */
  Unit?: number
  /**
   * 值
   */
  Value?: number
}

/**
 * DescribeLatestRelease返回参数结构体
 */
export interface DescribeLatestReleaseResponse {
  /**
   * 是否有发布变更
   */
  IsChanged?: boolean
  /**
   * 发布信息
   */
  ReleaseSummary?: ReleaseSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 检索请求上下文信息
 */
export interface SearchContext {
  /**
   * <p>请求来源<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CALL_SOURCE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>CALL_SOURCE_RAG</td><td>1</td><td>标准模式</td></tr><tr><td>CALL_SOURCE_WORKFLOW</td><td>2</td><td>工作流</td></tr><tr><td>CALL_SOURCE_PLUGIN</td><td>3</td><td>插件</td></tr><tr><td>CALL_SOURCE_OPENCLAW</td><td>4</td><td>openclaw</td></tr><tr><td>CALL_SOURCE_RECALL_TEST</td><td>5</td><td>召回测试</td></tr><tr><td>CALL_SOURCE_RECALL_TEST_DIFF</td><td>6</td><td>召回测试在对比的场景，同样需要触发检索接口。区别这种case前端不需要更新最新配置。因为对比1，2，3 可能最后保存的是2</td></tr></tbody></table></p>
   */
  CallSource?: number
  /**
   * <p>adp域：1=开发域，2=生产域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>ADP_DOMAIN_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>ADP_DOMAIN_DEV</td><td>1</td><td>开发域</td></tr><tr><td>ADP_DOMAIN_PROD</td><td>2</td><td>生产域</td></tr></tbody></table></p>
   */
  Domain?: number
  /**
   * <p>访客 ID</p>
   */
  VisitorId?: string
  /**
   * <p>空间 ID</p>
   */
  SpaceId?: string
}

/**
 * ResponseParam
 */
export interface ResponseParam {
  /**
   * <p>变量描述</p>
   */
  Description?: string
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>OUTPUT_RENDER_REPLACE</td><td>0</td><td>覆盖（全量替换）</td></tr><tr><td>OUTPUT_RENDER_APPEND</td><td>1</td><td>增量追加</td></tr></tbody></table>
   */
  RenderMode?: number
  /**
   * <p>只对 OBJECT 或 ARRAY_OBJECT 类型有用</p>
   */
  SubParams?: Array<ResponseParam>
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>PARAM_TYPE_STRING</td><td>0</td><td>字符串</td></tr><tr><td>PARAM_TYPE_INT</td><td>1</td><td>整数</td></tr><tr><td>PARAM_TYPE_FLOAT</td><td>2</td><td>浮点数</td></tr><tr><td>PARAM_TYPE_BOOL</td><td>3</td><td>布尔值</td></tr><tr><td>PARAM_TYPE_OBJECT</td><td>4</td><td>对象</td></tr><tr><td>PARAM_TYPE_ARRAY_STRING</td><td>5</td><td>字符串数组</td></tr><tr><td>PARAM_TYPE_ARRAY_INT</td><td>6</td><td>整数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_FLOAT</td><td>7</td><td>浮点数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_BOOL</td><td>8</td><td>布尔值数组</td></tr><tr><td>PARAM_TYPE_ARRAY_OBJECT</td><td>9</td><td>对象数组</td></tr><tr><td>PARAM_TYPE_ARRAY_ARRAY</td><td>20</td><td>数组嵌套</td></tr><tr><td>PARAM_TYPE_NULL</td><td>99</td><td>空值</td></tr><tr><td>PARAM_TYPE_UNSPECIFIED</td><td>100</td><td>未指定类型，用于OneOf和AnyOf场景</td></tr></tbody></table>
   */
  Type?: number
}

/**
 * 单工作流配置
 */
export interface SingleWorkflowConfig {
  /**
   * <p>是否开启异步工作流</p>
   */
  AsyncWorkflow: boolean
  /**
   * <p>状态 发布状态(UNPUBLISHED: 待发布 PUBLISHING: 发布中 PUBLISHED: 已发布 PUBLISHED_FAIL:发布失败；DRAFT：待调试)</p>
   */
  Status: string
  /**
   * <p>工作流描述</p>
   */
  WorkflowDescription: string
  /**
   * <p>工作流Id</p>
   */
  WorkflowId: string
  /**
   * <p>工作流名称</p>
   */
  WorkflowName: string
  /**
   * <p>工作流是否启用</p>
   */
  Enabled?: boolean
}

/**
 * CreateSimilarQuestion返回参数结构体
 */
export interface CreateSimilarQuestionResponse {
  /**
   * <p>生成的相似问列表</p>
   */
  QuestionList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChannel返回参数结构体
 */
export interface DescribeChannelResponse {
  /**
   * <p>渠道信息（含spec）</p>
   */
  Channel?: Channel
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流运行实例时间信息
 */
export interface WorkflowRunTime {
  /**
   * 创建时间（毫秒时间戳）
   */
  CreateTime?: string
  /**
   * 开始时间（毫秒时间戳）
   */
  StartTime?: string
  /**
   * 结束时间（毫秒时间戳）
   */
  EndTime?: string
}

/**
 * QA 可修改字段集合（配合 update_mask 使用）
 */
export interface QAModifyFields {
  /**
   * <p>答案</p>
   */
  Answer?: string
  /**
   * <p>分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>关联文档 ID</p>
   */
  DocId?: string
  /**
   * <p>知识生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>是否采纳（校验通过）</p>
   */
  IsAccepted?: boolean
  /**
   * <p>适用范围（标签条件）</p>
   */
  LabelRefList?: Array<LabelRefIdentity>
  /**
   * <p>问题</p>
   */
  Question?: string
  /**
   * <p>问题描述</p>
   */
  QuestionDescription?: string
  /**
   * <p>相似问修改列表</p>
   */
  SimilarQuestionList?: Array<SimilarQuestionModifySpec>
}

/**
 * Agent 的插件基本配置
 */
export interface AgentPluginConfig {
  /**
   * <p>插件id</p>
   */
  PluginId?: string
  /**
   * <p>插件 Header 参数</p>
   */
  HeaderParameterList?: Array<AgentPluginParameter>
  /**
   * <p>插件 Query 参数</p>
   */
  QueryParameterList?: Array<AgentPluginParameter>
  /**
   * <p>是否使用CAM一键授权，仅 auth_type=2时生效</p>
   */
  EnableCamRoleAuth?: boolean
  /**
   * <p>授权类型</p><p>枚举值：</p><ul><li>0： 无鉴权</li><li>1： API Key</li><li>2： CAM授权</li><li>3： OAuth2.0授权</li></ul>
   */
  AuthType?: number
  /**
   * <p>OAuth 授权同意模式；0-开发者授权；1-使用者授权（仅在auth_type=3时生效）</p>
   */
  OAuthConsent?: number
  /**
   * <p>凭证配置</p>
   */
  CredentialConfig?: AgentPluginCredentialConfig
  /**
   * <p>连接器知识范围，目前仅支持腾讯乐享配置</p>
   */
  KnowledgeScope?: ConnectorKnowledgeScope
}

/**
 * 插件概要信息（用于插件列表）
 */
export interface PluginSummary {
  /**
   * <p>插件配置信息</p>
   */
  Config?: PluginConfig
  /**
   * <p>是否已配置共享</p>
   */
  IsShared?: boolean
  /**
   * <p>插件运营管理信息</p>
   */
  Operation?: PluginOperation
  /**
   * <p>插件id</p>
   */
  PluginId?: string
  /**
   * <p>插件基础信息</p>
   */
  Profile?: PluginProfile
  /**
   * <p>插件所属空间 ID；内置插件为空</p>
   */
  SpaceId?: string
  /**
   * <p>插件统计信息</p>
   */
  Statistics?: PluginStatistics
  /**
   * <p>插件状态，1:可用，2:不可用 </p><p>枚举值：</p><ul><li>1： 可用</li><li>2： 不可用</li></ul>
   */
  Status?: number
  /**
   * <p>工具信息</p>
   */
  ToolList?: Array<ToolSummary>
  /**
   * <p>用户维度的插件状态信息</p>
   */
  UserState?: PluginUserState
  /**
   * <p>更新时间，Unix时间戳</p><p>单位：秒</p>
   */
  UpdateTime?: string
}

/**
 * ModifyDocList返回参数结构体
 */
export interface ModifyDocListResponse {
  /**
   * <p>批量修改结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyMessageRecordFeedback返回参数结构体
 */
export interface ModifyMessageRecordFeedbackResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeQASummaryList请求参数结构体
 */
export interface DescribeQASummaryListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>过滤条件（多个 Filter 之间为 AND 关系，同一 Filter 的多个 Values 为 OR 关系）：Status-QA状态,枚举值,精确匹配; CategoryId-分类ID,精确匹配; SourceType-QA来源类型,枚举值,精确匹配; EffectiveDomain-生效作用域,精确匹配; DocId-关联文档ID,精确匹配;  CreateTime-创建时间,Unix秒,BETWEEN 传 [起始秒,结束秒]; UpdateTime-更新时间,Unix秒,BETWEEN 传 [起始秒,结束秒]</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>查询条件（关键词 + 查询范围）</p>
   */
  Query?: QAQuery
  /**
   * <p>开关配置</p>
   */
  SummaryListSwitch?: SummaryListSwitch
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * CreateWorkspaceCredential返回参数结构体
 */
export interface CreateWorkspaceCredentialResponse {
  /**
   * <p>存储类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType?: string
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP App 内容，供历史会话重建可交互 App
 */
export interface ConversationMcpApp {
  /**
   * <p>能力边界：一次请求只能读该 plugin 的资源</p>
   */
  PluginId?: string
  /**
   * <p>ui:// 资源，前端据此调 ReadMCPResource 拉 HTML</p>
   */
  ResourceUri?: string
  /**
   * <p>agent-exec 侧 thread</p>
   */
  ThreadId?: string
  /**
   * <p>JSON：完整 CallToolResult 原文，供历史会话重建时重放</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolResult?: string
}

/**
 * ModifyPlugin请求参数结构体
 */
export interface ModifyPluginRequest {
  /**
   * <p>插件id</p>
   */
  PluginId: string
  /**
   * <p>插件版本号</p>
   */
  PluginVersion: number
  /**
   * <p>插件基础资料</p>
   */
  Profile?: PluginProfile
  /**
   * <p>插件类型配置</p>
   */
  Config?: PluginConfig
  /**
   * <p>指定需要更新的字段，避免全量覆盖</p>
   */
  UpdateMask?: FieldMask
  /**
   * <p>插件的工具列表，mcp插件不传</p>
   */
  ToolList?: Array<Tool>
  /**
   * <p>登录用户主账号(集成商模式必填)</p>
   */
  LoginUin?: string
  /**
   * <p>登录用户子账号(集成商模式必填)</p>
   */
  LoginSubAccountUin?: string
}

/**
 * 重复文件处理规则
 */
export interface DeDuplicateStrategy {
  /**
   * <p>校验方式：1=按文档内容判断是否相同<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DUPLICATE_FILE_CHECK_TYPE_UNKNOWN</td><td>0</td><td>未知</td></tr><tr><td>DUPLICATE_FILE_CHECK_TYPE_COS_HASH</td><td>1</td><td>按文档内容（cos_hash）判断是否相同</td></tr></tbody></table></p>
   */
  CheckType?: number
  /**
   * <p>处理方式：1=返回报错，2=跳过并返回重复的文档 ID<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DUPLICATE_FILE_HANDLE_TYPE_UNKNOWN</td><td>0</td><td>未知</td></tr><tr><td>DUPLICATE_FILE_HANDLE_TYPE_RETURN_ERR</td><td>1</td><td>返回报错</td></tr><tr><td>DUPLICATE_FILE_HANDLE_TYPE_SKIP</td><td>2</td><td>跳过，返回重复的文档 ID</td></tr></tbody></table></p>
   */
  HandleType?: number
}

/**
 * DescribeAccountList返回参数结构体
 */
export interface DescribeAccountListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: string
  /**
   * <p>员工列表</p>
   */
  AccountList?: Array<AccountInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteChannel返回参数结构体
 */
export interface DeleteChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCP插件参数信息
 */
export interface PluginParam {
  /**
   * <p>参数配置是否隐藏不可见</p>
   */
  IsGlobalHidden?: boolean
  /**
   * <p>参数是否必填</p>
   */
  IsRequired?: boolean
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <p>参数值</p>
   */
  Value?: string
  /**
   * <p>默认值配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValueConfig?: ParamValueConfig
}

/**
 * 文档可修改字段集合（配合 update_mask 使用）
 */
export interface DocModifyFields {
  /**
   * <p>归属分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>外部链接</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExternalLink?: DocExternalLink
  /**
   * <p>标签列表</p>
   */
  LabelRefList?: Array<LabelRefIdentity>
  /**
   * <p>文档名</p>
   */
  Name?: string
  /**
   * <p>解析配置（分割规则、内容过滤等）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParseConfig?: DocParseConfig
  /**
   * <p>开关配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: DocSwitch
  /**
   * <p>更新周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatePeriod?: DocUpdatePeriod
  /**
   * <p>用户访问配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserAccessConfig?: UserAccessConfig
}

/**
 * 用户输入值
 */
export interface AgentUserInputValue {
  /**
   * <p>用户输入参数值</p>
   */
  ValueList?: Array<string>
}

/**
 * SkillProfile Skill 基础展示信息。
 */
export interface SkillProfile {
  /**
   * <p>创建时间（Unix秒）</p>
   */
  CreateTime: string
  /**
   * <p>创建者</p>
   */
  Creator: string
  /**
   * <p>Skill 描述</p>
   */
  Description: string
  /**
   * <p>Skill 展示描述</p>
   */
  DisplayDescription: string
  /**
   * <p>Skill 展示名称</p>
   */
  DisplayName: string
  /**
   * <p>Skill 图标</p>
   */
  IconUrl: string
  /**
   * <p>Skill 名称</p>
   */
  Name: string
  /**
   * <p>更新时间（Unix秒）</p>
   */
  UpdateTime: string
  /**
   * <p>空间</p>
   */
  SpaceId?: string
}

/**
 * DescribeMetricOverviewList请求参数结构体
 */
export interface DescribeMetricOverviewListRequest {
  /**
   * <p>看板域，必填，决定返回哪个域的 KPI 数据</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>RESOURCE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>RESOURCE_TYPE_MODEL</td><td>1</td><td>模型用量</td></tr><tr><td>RESOURCE_TYPE_PLUGIN</td><td>2</td><td>插件用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_PLATFORM</td><td>3</td><td>平台功能用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_MODEL_CONCURRENCY</td><td>4</td><td>模型并发超限（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_KB_CAPACITY</td><td>5</td><td>知识库容量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_USAGE_SUMMARY</td><td>6</td><td>用量汇总（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_RESOURCE_CONSUME</td><td>7</td><td>资源消耗（计费明细）（预留，暂不支持）</td></tr></tbody></table>
   */
  ResourceType: number
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：企业视图 / 空间视图</p>
   */
  ViewScope: ViewScope
  /**
   * <p>扩展过滤（resource_type=MODEL）。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：model_name（模型名）、user_id（用户ID）、space_id（空间ID）、resource_id/source_id（来源ID）、metric_source_type（METRIC_SOURCE_TYPE_* 枚举名或整数）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>空间 ID，用于服务端校验当前用户的空间权限；空间或应用视图需传入，企业视图可不传。VIEW_TYPE_SPACE 时应与 ViewScope.ScopeId 一致，VIEW_TYPE_APP 时须校验应用归属该空间；与 FilterList 的 space_id 同传须一致。服务端不得仅凭请求中的 SpaceId 授权</p>
   */
  SpaceId?: string
}

/**
 * ApiToolConfig
 */
export interface ApiToolConfig {
  /**
   * <p>请求体参数</p>
   */
  Body?: Array<RequestParam>
  /**
   * <p>示例</p>
   */
  Example?: ToolExample
  /**
   * <p>API插件外部调用地址</p>
   */
  ExternalApiUrl?: string
  /**
   * <p>Header</p>
   */
  Header?: Array<RequestParam>
  /**
   * <p>请求方式</p>
   */
  Method?: string
  /**
   * <p>输出</p>
   */
  Outputs?: Array<ResponseParam>
  /**
   * <p>查询参数</p>
   */
  Query?: Array<RequestParam>
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>STREAM_MODE_UNARY</td><td>0</td><td>非流式</td></tr><tr><td>STREAM_MODE_STREAMING</td><td>1</td><td>流式</td></tr></tbody></table>
   */
  StreamMode?: number
  /**
   * <p>地址</p>
   */
  Url?: string
}

/**
 * ModifyMessageRecordFeedback请求参数结构体
 */
export interface ModifyMessageRecordFeedbackRequest {
  /**
   * <p>需要反馈的消息记录ID</p>
   */
  RecordId: string
  /**
   * <p>消息记录所属应用的授权AppKey</p>
   */
  AppKey?: string
  /**
   * <p>反馈分值</p><p>枚举值：</p><ul><li>0： 取消点赞或点踩</li><li>1： 点赞</li><li>2： 点踩</li></ul>
   */
  Score?: number
  /**
   * <p>反馈的原因列表</p>
   */
  ReasonList?: Array<string>
  /**
   * <p>反馈的补充内容</p>
   */
  FeedbackContent?: string
  /**
   * <p>消息记录所属的应用ID</p>
   */
  AppId?: string
}

/**
 * ToolExample
 */
export interface ToolExample {
  /**
   * <p>请求参数</p>
   */
  Request?: string
  /**
   * <p>响应参数</p>
   */
  Response?: string
}

/**
 * DescribeAppTriggerRunLogList请求参数结构体
 */
export interface DescribeAppTriggerRunLogListRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>过滤参数</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码</p><p>取值范围：[1, 1000000]</p>
   */
  PageNumber?: number
  /**
   * <p>每页数据量</p><p>取值范围：[1, 100]</p>
   */
  PageSize?: number
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * 单项消耗计量
 */
export interface ResourceConsumption {
  /**
   * <p>功能标签，PLATFORM 场景取 PlatformBizType 枚举名称；MODEL/PLUGIN 场景为空</p>
   */
  Label?: string
  /**
   * <p>消耗计量单位</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOSAGE_UNIT_TOKEN</td><td>0</td><td>token（默认）</td></tr><tr><td>DOSAGE_UNIT_PAGE_COUNT</td><td>1</td><td>page_count（页数）</td></tr><tr><td>DOSAGE_UNIT_TIMES</td><td>2</td><td>times（次数）</td></tr><tr><td>DOSAGE_UNIT_SECOND</td><td>3</td><td>second（秒）</td></tr><tr><td>DOSAGE_UNIT_ITEM</td><td>4</td><td>item（条）</td></tr><tr><td>DOSAGE_UNIT_SHEET</td><td>5</td><td>sheet（张）</td></tr><tr><td>DOSAGE_UNIT_CHARACTER</td><td>6</td><td>character（字符）</td></tr><tr><td>DOSAGE_UNIT_GB</td><td>7</td><td>GB</td></tr><tr><td>DOSAGE_UNIT_NUMBER</td><td>8</td><td>number（个数）</td></tr><tr><td>DOSAGE_UNIT_MILL_SECOND</td><td>9</td><td>mill_second（毫秒）</td></tr></tbody></table>
   */
  Unit?: number
  /**
   * <p>消耗数值</p>
   */
  Value?: number
}

/**
 * <p>模型基本信息（已弃用，请使用 ModelProfile）</p>
 */
export interface ModelBasic {
  /**
   * <p>模型描述</p>
   */
  Description?: string
  /**
   * <p>模型图标地址</p>
   */
  IconUrl?: string
  /**
   * <p>模型ID</p>
   */
  ModelId?: string
  /**
   * <p>模型类型</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODEL_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>MODEL_TYPE_LLM</td><td>1</td><td>LLM模型</td></tr><tr><td>MODEL_TYPE_RERANK</td><td>2</td><td>Rerank模型</td></tr><tr><td>MODEL_TYPE_EMBEDDING</td><td>3</td><td>Embedding模型</td></tr><tr><td>MODEL_TYPE_FILE_PARSE</td><td>4</td><td>文档解析模型</td></tr></table>
   */
  ModelType?: number
  /**
   * <p>模型名称</p>
   */
  Name?: string
}

/**
 * DescribeKBSummaryList返回参数结构体
 */
export interface DescribeKBSummaryListResponse {
  /**
   * <p>知识库列表</p>
   */
  KbList?: Array<KBSummary>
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
 * ModifyApp请求参数结构体
 */
export interface ModifyAppRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>应用模式。枚举值: 1:标准模式, 2:Agent模式, 3:单工作流模式, 4:ClawAgent模式</p>
   */
  AppMode?: number
  /**
   * <p>应用头像</p>
   */
  Avatar?: string
  /**
   * <p>应用配置</p>
   */
  Config?: AppConfig
  /**
   * <p>应用描述</p>
   */
  Description?: string
  /**
   * <p>应用名称</p>
   */
  Name?: string
  /**
   * <p>引用的共享知识库ID列表(全量覆盖)</p>
   */
  SharedKbIdList?: Array<string>
  /**
   * <p>应用挂载云盘</p>
   */
  FileVolumeMountList?: Array<AppFileVolumeMount>
  /**
   * <p>字段掩码，指定需要更新的字段(Paths为空则不更新任何字段)。Paths枚举值：<br>【顶层】Name, Avatar, Description, AppMode, SharedKbIdList, FileVolumeMountList<br>【Greeting】Config.Greeting, Config.Greeting.Greeting, Config.Greeting.OpeningQuestionList<br>【Model】Config.Model, Config.Model.ThinkModel, Config.Model.GenerateModel, Config.Model.AiOptimizeModel, Config.Model.FileParseModel, Config.Model.PromptRewriteModel, Config.Model.MultiModalQaModel, Config.Model.MultiModalUnderstandingModel,Config.Model.FileSplitModel,Config.Model.HeaderExtractModel<br>【WebSearch】Config.WebSearch<br>【Memory】Config.Memory, Config.Memory.Enabled, Config.Memory.LongMemoryDay, Config.Memory.Model, Config.Memory.PromptMode, Config.Memory.PromptContent<br>【Mode】Config.Mode, Config.Mode.MultiAgentConfig, Config.Mode.SingleWorkflowConfig,Config.Mode.ClawAgentConfig<br> 【Mode.ClawAgentConfig】 Config.Mode.ClawAgentConfig.LongMemoryConfig, Config.Mode.ClawAgentConfig.AgentTeamConfig, Config.Mode.ClawAgentConfig.ChannelContextTimeoutConfig<br>【Experience】Config.Experience, Config.Experience.Conversation, Config.Experience.Role, Config.Experience.Advanced<br>【Experience.Conversation】Config.Experience.Conversation.AiCall, Config.Experience.Conversation.BackgroundImage, Config.Experience.Conversation.Method, Config.Experience.Conversation.FallbackReply, Config.Experience.Conversation.Recommended, Config.Experience.Conversation.InputBoxConfig, Config.Experience.Conversation.WebSearch,Config.Experience.Conversation.NewMessageInterrupt<br>【Experience.Conversation.AiCall】Config.Experience.Conversation.AiCall.VoiceInteract, Config.Experience.Conversation.AiCall.VoiceCall, Config.Experience.Conversation.AiCall.DigitalHuman<br>【Experience.Advanced】Config.Experience.Advanced.ContextRewrite, Config.Experience.Advanced.ImageTextRetrieval, Config.Experience.Advanced.IntentAchievement, Config.Experience.Advanced.ReplyFlexibility</p>
   */
  UpdateMask?: FieldMask
}

/**
 * DeleteQAList请求参数结构体
 */
export interface DeleteQAListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>待删除的 QA ID 列表（数量：1~20）</p>
   */
  QaIdList: Array<string>
}

/**
 * 对应 MCP 协议工具 _meta，承载 MCP Apps 工具的 UI 元信息（本期仅消费 resourceUri）
 */
export interface MCPToolMeta {
  /**
   * <p>工具的 UI 扩展元信息，对应 MCP 协议的 _meta.ui，声明工具关联的交互式界面资源（ResourceUri）及调用方可见性（Visibility）。仅当工具支持 MCP Apps 或声明了可见性时返回；纯文本工具该字段为空。详见 MCPToolUIMeta 结构定义。</p>
   */
  Ui?: MCPToolUIMeta
}

/**
 * CreateSpace返回参数结构体
 */
export interface CreateSpaceResponse {
  /**
   * 空间id
   */
  SpaceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文档导入规格（一次性输入的非持久化数据）
 */
export interface DocImportSpec {
  /**
   * <p>文件 ID（通过文件管理服务获取的文件标识，不可为空）</p>
   */
  FileId: string
  /**
   * <p>归属分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>重复文件处理规则列表</p>
   */
  DeDuplicateStrategyList?: Array<DeDuplicateStrategy>
  /**
   * <p>知识生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>外部链接</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExternalLink?: DocExternalLink
  /**
   * <p>适用范围（标签条件）</p>
   */
  LabelRefList?: Array<LabelRefIdentity>
  /**
   * <p>解析配置（分割规则、内容过滤等）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParseConfig?: DocParseConfig
  /**
   * <p>开关配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: DocSwitch
  /**
   * <p>更新周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatePeriod?: DocUpdatePeriod
  /**
   * <p>用户访问配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserAccessConfig?: UserAccessConfig
}

/**
 * CreateVariable请求参数结构体
 */
export interface CreateVariableRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * 变量信息
   */
  Variable?: Variable
}

/**
 * 消耗分类
 */
export interface ConsumptionClassification {
  /**
   * <p>消耗场景（如推理/训练/评测等）</p>
   */
  ConsumptionScene?: string
  /**
   * <p>消耗目标（如具体模型名/插件名/平台功能名）</p>
   */
  ConsumptionTarget?: string
  /**
   * <p>消耗类型，取值集合由业务方定义（如 model/plugin/platform 等）</p>
   */
  ConsumptionType?: string
  /**
   * <p>套餐包名称</p>
   */
  PackageName?: string
}

/**
 * 提示词模板摘要信息
 */
export interface PromptTemplateSummary {
  /**
   * <p>提示词模板Profile</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Profile?: PromptTemplateProfile
  /**
   * <p>标签列表</p>
   */
  LabelList?: Array<PromptTemplateLabel>
  /**
   * <p>是否已收藏</p>
   */
  IsFavorite?: boolean
  /**
   * <p>权限列表</p>
   */
  PermissionIdList?: Array<string>
}

/**
 * ExportQA请求参数结构体
 */
export interface ExportQARequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>过滤条件（多个 Filter 之间为 AND 关系，同一 Filter 的多个 Values 为 OR 关系）：Status-QA状态,枚举值,精确匹配; CategoryId-分类ID,精确匹配; SourceType-QA来源类型,枚举值,精确匹配; EffectiveDomain-生效作用域,精确匹配; DocId-关联文档ID,精确匹配; CreateTime-创建时间,Unix秒,BETWEEN 传 [起始秒,结束秒]; UpdateTime-更新时间,Unix秒,BETWEEN 传 [起始秒,结束秒]; QaId-QA ID列表,精确匹配,支持多值</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>查询条件（关键词 + 查询范围），与 DescribeQASummaryList 保持一致</p>
   */
  Query?: QAQuery
}

/**
 * DescribeSystemVariableList请求参数结构体
 */
export interface DescribeSystemVariableListRequest {
  /**
   * 应用ID
   */
  AppId?: string
}

/**
 * 定义工具的默认值
 */
export interface FixedValue {
  /**
   * <p>固定值</p>
   */
  Value?: string
}

/**
 * DescribeReleaseSummary返回参数结构体
 */
export interface DescribeReleaseSummaryResponse {
  /**
   * 发布信息
   */
  ReleaseSummary?: ReleaseSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * QA 摘要信息
 */
export interface QASummary {
  /**
   * <p>所属分类路径（包含分类 ID、从根节点开始的分类 ID 路径和分类名称路径）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoryPath?: CategoryPath
  /**
   * <p>知识生效范围</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KnowledgeScope?: KnowledgeScope
  /**
   * <p>生命周期信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Lifecycle?: QALifecycle
  /**
   * <p>元信息（问题/答案/大小统计）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadata?: QAMetadata
  /**
   * <p>操作者信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorInfo?: QAOperator
  /**
   * <p>QA ID</p>
   */
  QaId?: string
  /**
   * <p>相似问统计</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SimilarQuestion?: SimilarQuestionStat
  /**
   * <p>来源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceInfo?: QASourceInfo
}

/**
 * MCPToolConfig
 */
export interface MCPToolConfig {
  /**
   * <p>输入参数</p>
   */
  Inputs?: Array<RequestParam>
  /**
   * <p>输出参数</p>
   */
  Outputs?: Array<ResponseParam>
  /**
   * <p>工具meta信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Meta?: MCPToolMeta
  /**
   * <p>是否支持交互界面（MCP Apps），插件级标签  默认值：false</p>
   */
  SupportsApps?: boolean
}

/**
 * 有效期
 */
export interface EffectivePeriod {
  /**
   * <p>有效期结束时间（Unix 秒，0 表示永久有效）</p>
   */
  EndTime?: string
  /**
   * <p>有效期开始时间（Unix 秒）</p>
   */
  StartTime?: string
}

/**
 * SkillSummary 列表中的 Skill 摘要。
 */
export interface SkillSummary {
  /**
   * 分类信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClassificationInfo: SkillClassification
  /**
   * 当前版本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  CurrentVersionInfo: SkillVersion
  /**
   * 当前用户是否收藏
   */
  IsFavorite: boolean
  /**
   * 基础信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Profile: SkillProfile
  /**
   * Skill ID
   */
  SkillId: string
  /**
   * Skill 异常通知列表
   */
  NoticeList?: Array<SkillNotice>
  /**
   * 当前用户对该 Skill 的资源操作权限位列表；内置/共享 Skill 固定为空数组
   */
  PermissionIdList?: Array<string>
  /**
   * 共享信息；可能有两条，一条是已共享的，一条是审核中的
   */
  ShareList?: Array<SkillShare>
  /**
   * Skill状态 

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 初始化（无任何已发布版本，且最新版本处于 INITIALIZED/UNRELEASED） |
| 1 | 安全检测中（无任何已发布版本，且最新版本处于 AUDITING） |
| 2 | 待发布（无任何已发布版本，且最新版本处于 PENDING_RELEASE） |
| 3 | 已发布（存在任一 RELEASED 版本，吸收态） |
   */
  SkillStatus?: number
}

/**
 * DescribeLabel请求参数结构体
 */
export interface DescribeLabelRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>标签 ID</p>
   */
  LabelId: string
  /**
   * <p>通用过滤</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>滚动加载游标的标准词 ID（首次请求传 0，后续传上一页最后一条的 TermId）</p>
   */
  LastTermId?: string
  /**
   * <p>每次加载数量，默认 10，最大 100</p>
   */
  Limit?: number
  /**
   * <p>关键词搜索</p>
   */
  Query?: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * 企微机器人WebSocket接入配置
 */
export interface WecomRobotWebsocketAccess {
  /**
   * <p>绑定类型：1-扫码绑定，2-填写表单绑定</p>
   */
  BindType?: number
  /**
   * <p>企微机器人BotId</p>
   */
  BotId?: string
  /**
   * <p>企微机器人BotSecret</p>
   */
  BotSecret?: string
}

/**
 * [数据结构定义] Agent协同配置
 */
export interface AgentCollaborationConfig {
  /**
   * 协同方式。枚举值: 1:自由转交：Agent之间可自由传递任务, 2:工作流编排：基于预定义流程的协同, 3:Plan-and-Execute：规划与执行分离的协同模式
   */
  AgentCollaborationMode: number
  /**
   * 工作流Id
   */
  WorkflowId: string
  /**
   * 工作流名称
   */
  WorkflowName: string
}

/**
 * MsgRecordCategory
 */
export interface MsgRecordCategory {
  /**
   * <p>分类的业务 ID</p>
   */
  CategoryId?: string
  /**
   * <p>子分类列表，树形嵌套</p>
   */
  Children?: Array<MsgRecordCategory>
  /**
   * <p>分类名称</p>
   */
  Name?: string
  /**
   * <p>当前用户对该分类的操作权限</p>
   */
  Permission?: CategoryPermission
  /**
   * <p>该分类下消息记录的数量</p>
   */
  TotalCount?: string
}

/**
 * CreatePromptTemplate请求参数结构体
 */
export interface CreatePromptTemplateRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>提示词内容</p>
   */
  Spec: PromptTemplateSpec
}

/**
 * 摘要列表查询通用开关配置
 */
export interface SummaryListSwitch {
  /**
   * <p>是否显示元数据</p>
   */
  ShowMetadataEnabled?: boolean
}

/**
 * CheckLabel请求参数结构体
 */
export interface CheckLabelRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>待校验的标准词列表（数量：1~100）</p>
   */
  TermList: Array<string>
  /**
   * <p>标签 ID（在指定标签下校验标准词唯一性）</p>
   */
  LabelId?: string
}

/**
 * ModifySkill返回参数结构体
 */
export interface ModifySkillResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色配置
 */
export interface RoleConfig {
  /**
   * 角色描述
   */
  RoleDescription: string
}

/**
 * DescribeAuditLogList返回参数结构体
 */
export interface DescribeAuditLogListResponse {
  /**
   * <p>操作日志列表</p>
   */
  AuditLogList?: Array<AuditLog>
  /**
   * <p>es查询起始位置</p><p>用于入参查询下一页</p>
   */
  SearchAfter?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUsageDetailList请求参数结构体
 */
export interface DescribeUsageDetailListRequest {
  /**
   * <p>资源类型，限定为 RESOURCE_TYPE_MODEL / RESOURCE_TYPE_PLUGIN</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>RESOURCE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>RESOURCE_TYPE_MODEL</td><td>1</td><td>模型用量</td></tr><tr><td>RESOURCE_TYPE_PLUGIN</td><td>2</td><td>插件用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_PLATFORM</td><td>3</td><td>平台功能用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_MODEL_CONCURRENCY</td><td>4</td><td>模型并发超限（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_KB_CAPACITY</td><td>5</td><td>知识库容量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_USAGE_SUMMARY</td><td>6</td><td>用量汇总（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_RESOURCE_CONSUME</td><td>7</td><td>资源消耗（计费明细）（预留，暂不支持）</td></tr></tbody></table>
   */
  ResourceType: number
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：企业视图 / 空间视图 / 应用视图</p>
   */
  ViewScope: ViewScope
  /**
   * <p>扩展过滤（resource_type=MODEL）。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：model_name、user_id、space_id、resource_id/source_id、metric_source_type（METRIC_SOURCE_TYPE_* 或整数）、call_type（调用类型）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>空间 ID；空间或应用视图必传，由服务端校验空间权限</p>
   */
  SpaceId?: string
}

/**
 * DeleteDocList返回参数结构体
 */
export interface DeleteDocListResponse {
  /**
   * <p>批量删除结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeApp返回参数结构体
 */
export interface DescribeAppResponse {
  /**
   * <p>应用详情</p>
   */
  App?: App
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditLogMeta请求参数结构体
 */
export type DescribeAuditLogMetaRequest = null

/**
 * DeleteApp请求参数结构体
 */
export interface DeleteAppRequest {
  /**
   * <p>app_id</p>
   */
  AppId: string
  /**
   * <p>删除原因(非必填,审批时展示)</p>
   */
  Reason?: string
}

/**
 * DescribeAppSummaryList返回参数结构体
 */
export interface DescribeAppSummaryListResponse {
  /**
   * 应用摘要列表
   */
  AppSummaryList?: Array<AppSummary>
  /**
   * total_count
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ClawAgent长期记忆配置
 */
export interface ClawAgentLongMemoryConfig {
  /**
   * <p>是否开启长期记忆</p>
   */
  Enabled?: boolean
}

/**
 * FavoritePlugin请求参数结构体
 */
export interface FavoritePluginRequest {
  /**
   * <p>插件id</p>
   */
  PluginId: string
  /**
   * <p>当前空间id</p>
   */
  SpaceId: string
}

/**
 * 知识片段基础信息
 */
export interface KnowledgeSnippetProfile {
  /**
   * <p>内容</p>
   */
  Content?: string
  /**
   * <p>关联文档 ID</p>
   */
  DocId?: string
  /**
   * <p>文档名</p>
   */
  DocName?: string
  /**
   * <p>知识库 ID</p>
   */
  KbId?: string
  /**
   * <p>知识 ID</p>
   */
  KnowledgeId?: string
  /**
   * <p>问题</p>
   */
  Question?: string
  /**
   * <p>文档标题</p>
   */
  Title?: string
}

/**
 * 内容过滤配置（图片名称正则/最小宽高），缺省时不启用过滤
 */
export interface ContentFilter {
  /**
   * 图片最小高度（像素），小于则过滤；<=0 表示不启用
   */
  ImageMinHeight?: number
  /**
   * 图片最小宽度（像素），小于则过滤；<=0 表示不启用
   */
  ImageMinWidth?: number
  /**
   * 图片名称过滤规则（用分号 ';' 分隔的多条正则，如 'icon;notice;warning;info.*'）
   */
  ImageNamePatterns?: string
}

/**
 * ImportDocList返回参数结构体
 */
export interface ImportDocListResponse {
  /**
   * <p>批量导入结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeletePromptTemplate返回参数结构体
 */
export interface DeletePromptTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 支持的文件类型
 */
export interface SupportedFileType {
  /**
   * <p>描述信息</p>
   */
  Description: string
  /**
   * <p>文件类型（如 txt、pdf、jpg，建议用扩展名）</p>
   */
  FileExt: string
  /**
   * <p>文件大小限制（单位：字节）</p>
   */
  MaxSizeBytes: string
}

/**
 * SkillCategory Skill 分类信息。
 */
export interface SkillCategory {
  /**
   * 分类标识
   */
  CategoryKey: string
  /**
   * 分类名称
   */
  CategoryName: string
}

/**
 * QuestionOption 问题选项信息
 */
export interface ConversationQuestionOption {
  /**
   * <p>选项描述</p>
   */
  Description: string
  /**
   * <p>选项标签</p>
   */
  Label: string
}

/**
 * Agent 工具详情
 */
export interface AgentTool {
  /**
   * <p>工具配置字段</p>
   */
  Config?: AgentToolBasicConfig
  /**
   * <p>工具名称</p>
   */
  Name?: string
  /**
   * <p>工具状态</p><p>枚举值：</p><ul><li>1： 可用</li><li>2： 不可用</li><li>3： 已失效</li></ul>
   */
  Status?: number
  /**
   * <p>调用方式</p><p>枚举值：</p><ul><li>0： 非流式</li><li>1： 流式</li></ul>
   */
  StreamMode?: number
  /**
   * <p>工具访问模式</p><p>枚举值：</p><ul><li>0： 未指定</li><li>1： 只读</li><li>2： 写/删除</li></ul>
   */
  ToolAccessMode?: number
}

/**
 * ReleaseSkill请求参数结构体
 */
export interface ReleaseSkillRequest {
  /**
   * <p>SkillId</p>
   */
  SkillId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>版本ID</p>
   */
  VersionId: string
}

/**
 * DescribeVariable请求参数结构体
 */
export interface DescribeVariableRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * variable_id
   */
  VariableId: string
  /**
   * module_type。枚举值: 1:环境参数, 2:应用参数, 3:系统参数, -1:所有参数
   */
  ModuleType?: number
}

/**
 * 工作流运行实例基本信息
 */
export interface WorkflowRunProfile {
  /**
   * 应用ID
   */
  AppId?: string
  /**
   * 工作流运行实例的ID
   */
  WorkflowRunId?: string
  /**
   * 工作流ID
   */
  WorkflowId?: string
  /**
   * 名称
   */
  Name?: string
}

/**
 * 资源调用时序明细
 */
export interface UsageDetail {
  /**
   * <p>调用来源</p>
   */
  CallSource?: CallSource
  /**
   * <p>MODEL 类型的文档解析明细</p>
   */
  DocumentParse?: DocumentParseUsageDetail
  /**
   * <p>计量 ID，用于对账/回溯</p>
   */
  DosageId?: string
  /**
   * <p>调用时间戳（Unix 秒）</p>
   */
  EventTime?: string
  /**
   * <p>MODEL 域专属</p>
   */
  Model?: ModelUsageDetail
  /**
   * <p>PLUGIN 域专属</p>
   */
  Plugin?: PluginUsageDetail
  /**
   * <p>调用链路追踪 ID</p>
   */
  TraceId?: string
  /**
   * <p>用户 ID</p>
   */
  UserId?: string
}

/**
 * 微信ClawBot渠道配置
 */
export interface WechatClawBotChannelConfig {
  /**
   * <p>ClawBot机器人ID（扫码后回填）</p>
   */
  BotId?: string
  /**
   * <p>ClawBot机器人Token（扫码后回填）</p>
   */
  BotToken?: string
  /**
   * <p>二维码状态（wait/confirmed/expired）</p>
   */
  QrcodeStatus?: string
  /**
   * <p>二维码URL（创建后回填）</p>
   */
  QrcodeUrl?: string
  /**
   * <p>微信用户ID（扫码后回填）</p>
   */
  WechatUserId?: string
}

/**
 * 操作日志
 */
export interface AuditLog {
  /**
   * <p>员工信息</p>
   */
  AccountInfo?: AccountInfo
  /**
   * <p>应用业务id</p>
   */
  AppId?: string
  /**
   * <p>应用名称</p><p>操作日志触发时的名称</p>
   */
  AppName?: string
  /**
   * <p>操作时间</p><p>参数格式：秒时间戳</p>
   */
  OperateTime?: string
  /**
   * <p>操作类型</p>
   */
  Action?: string
  /**
   * <p>操作对象</p>
   */
  Biz?: string
  /**
   * <p>操作内容</p>
   */
  Content?: string
  /**
   * <p>操作唯一ID</p>
   */
  UniqueId?: string
}

/**
 * 工作流运行实例输出信息
 */
export interface WorkflowRunOutput {
  /**
   * 工作流输出
   */
  Output?: string
  /**
   * 当前的回复消息
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestMessage?: ReplyMessage
}

/**
 * UnfavoriteSkill请求参数结构体
 */
export interface UnfavoriteSkillRequest {
  /**
   * <p>SkillId</p>
   */
  SkillId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
}

/**
 * DescribeConversation返回参数结构体
 */
export interface DescribeConversationResponse {
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>会话 ID</p>
   */
  ConversationId?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type?: number
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>工作空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Workspace?: ConversationWorkspace
  /**
   * <p>会话标题</p>
   */
  Title?: string
  /**
   * <p>会话使用的用户端 AgentId</p>
   */
  AgentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AppTrigger
 */
export interface AppTrigger {
  /**
   * <p>Agent ID，scope=USER 时可选。</p>
   */
  AgentId?: string
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>执行配置</p>
   */
  ExecuteConfig?: ExecuteConfig
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_PROMPT</td><td>1</td><td>指令执行</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_WORKFLOW</td><td>2</td><td>工作流执行</td></tr></tbody></table>
   */
  ExecuteType?: number
  /**
   * <p>失败次数</p>
   */
  FailedCount?: string
  /**
   * <p>推送渠道配置</p>
   */
  PushConfig?: TimerPushConfig
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_STATUS_ENABLED</td><td>1</td><td>启用</td></tr><tr><td>APP_TRIGGER_STATUS_PAUSED</td><td>2</td><td>暂停</td></tr><tr><td>APP_TRIGGER_STATUS_DELETED</td><td>3</td><td>已删除</td></tr></tbody></table>
   */
  Status?: number
  /**
   * <p>成功次数</p>
   */
  SuccessCount?: string
  /**
   * <p>触发器配置</p>
   */
  TriggerConfig?: TriggerConfig
  /**
   * <p>触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>触发器名称</p>
   */
  TriggerName?: string
  /**
   * <p>触发器状态</p>
   */
  TriggerStatus?: TriggerStatus
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_TYPE_SCHEDULED</td><td>1</td><td>定时触发</td></tr><tr><td>APP_TRIGGER_TYPE_WEBHOOK</td><td>2</td><td>Webhook 触发</td></tr></tbody></table>
   */
  TriggerType?: number
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * DescribeAgentSummaryList返回参数结构体
 */
export interface DescribeAgentSummaryListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>Agent摘要信息</p>
   */
  AgentList?: Array<AgentSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteKB请求参数结构体
 */
export interface DeleteKBRequest {
  /**
   * <p>知识库 ID</p>
   */
  KbId: string
  /**
   * <p>工作空间 ID</p>
   */
  SpaceId?: string
}

/**
 * SkillVersion Skill 版本信息。
 */
export interface SkillVersion {
  /**
   * <p>检测信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnalysisInfo: SkillAnalysisInfo
  /**
   * <p>当前生效版本号</p>
   */
  Version: string
  /**
   * <p>当前生效版本ID</p>
   */
  VersionId: string
  /**
   * <p>Skill 版本发布流程状态：</p><pre><code>  - 0 INITIALIZED      初始化（版本初始态）  - 1 AUDITING         审核中（f_analysis_status ∈ {PENDING, RUNNING}）  - 2 PENDING_RELEASE  待发布（低/中风险，等用户确认上架）  - 3 RELEASED         已发布  - 4 UNRELEASED       未发布（HIGH / UNAVAILABLE / FAILED / 用户放弃，含历史&quot;不通过&quot;语义）与 SkillAnalysisStatus 解耦：前者是用户视角发布生命周期，后者是安全检测阶段。</code></pre>
   */
  VersionStatus?: number
  /**
   * <p>Skill包的md5信息</p>
   */
  SkillMd5?: string
  /**
   * <p>版本包地址</p>
   */
  SkillUrl?: string
  /**
   * <p>版本创建时间（Unix秒）</p>
   */
  CreateTime?: string
  /**
   * <p>skill md文档</p>
   */
  SkillMarkdownUrl?: string
  /**
   * <p>版本变更说明</p>
   */
  UpdateDesc?: string
  /**
   * <p>变更用户</p>
   */
  Updater?: string
}

/**
 * 模式配置 - 包含不同模式的独有配置
 */
export interface AppModeConfig {
  /**
   * 多智能体配置(Agent模式)
注意：此字段可能返回 null，表示取不到有效值。
   */
  MultiAgentConfig: MultiAgentConfig
  /**
   * 单工作流配置(单工作流模式)
注意：此字段可能返回 null，表示取不到有效值。
   */
  SingleWorkflowConfig: SingleWorkflowConfig
  /**
   * ClawAgent配置(ClawAgent模式)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClawAgentConfig?: ClawAgentConfig
}

/**
 * DescribeMsgRecordList返回参数结构体
 */
export interface DescribeMsgRecordListResponse {
  /**
   * <p>是否有更多页</p>
   */
  HasMore?: boolean
  /**
   * <p>消息记录列表</p>
   */
  MsgRecordList?: Array<MsgRecord>
  /**
   * <p>下一页游标信息</p>
   */
  NextCursor?: string
  /**
   * <p>上一页游标信息</p>
   */
  PrevCursor?: string
  /**
   * <p>符合条件的总记录数，用于前端分页显示</p>
   */
  TotalCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Tool
 */
export interface Tool {
  /**
   * <p>工具计费信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Billing?: ToolBilling
  /**
   * <p>工具调用次数</p><p>单位：次数</p>
   */
  CallCount?: number
  /**
   * <p>工具描述信息</p>
   */
  Description?: string
  /**
   * <p>工具名称</p>
   */
  Name?: string
  /**
   * <p>插件ID</p>
   */
  PluginId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>TOOL_ACCESS_MODE_UNKNOWN</td><td>0</td><td>未指定</td></tr><tr><td>TOOL_ACCESS_MODE_READ_ONLY</td><td>1</td><td>只读</td></tr><tr><td>TOOL_ACCESS_MODE_WRITE_DELETE</td><td>2</td><td>写/删除</td></tr></tbody></table>
   */
  ToolAccessMode?: number
  /**
   * <p>工具配置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ToolConfig?: ToolConfig
  /**
   * <p>工具ID</p>
   */
  ToolId?: string
}

/**
 * 模型资源用量聚合明细（MODEL 域专属）
 */
export interface ModelUsageSummary {
  /**
   * <p>调用次数（业务调用维度的顶层计数）</p>
   */
  CallCount?: number
  /**
   * <p>模型消耗 PU 总量（聚合维度内的 PU 消耗之和）</p>
   */
  ConsumptionPU?: number
  /**
   * <p>是否默认知识库</p>
   */
  IsDefaultKB?: boolean
  /**
   * <p>模型名称，标识使用的 AI 模型</p>
   */
  ModelName?: string
  /**
   * <p>MODEL 域消耗计量列表（权威字段）：按单位+label 分项列出每类计量。unit=TOKEN 时 label 区分 Token 子类别(input、output、avg、cache)，label 为空表示 total_tokens；unit=PAGE_COUNT 表示模型消耗页数</p>
   */
  ResourceConsumptionList?: Array<ResourceConsumption>
}

/**
 * DescribeQA返回参数结构体
 */
export interface DescribeQAResponse {
  /**
   * <p>分片高亮信息</p>
   */
  HighlightList?: Array<QASegmentHighlight>
  /**
   * <p>分片内容</p>
   */
  PageContent?: string
  /**
   * <p>问题描述</p>
   */
  QuestionDescription?: string
  /**
   * <p>相似问列表</p>
   */
  SimilarQuestionList?: Array<SimilarQuestion>
  /**
   * <p>基础信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: QASummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVariableList返回参数结构体
 */
export interface DescribeVariableListResponse {
  /**
   * total_count
   */
  TotalCount?: number
  /**
   * variable_list
   */
  VariableList?: Array<Variable>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签引用（出参用）
 */
export interface LabelRef {
  /**
   * <p>标签 ID</p>
   */
  LabelId?: string
  /**
   * <p>标签名称</p>
   */
  LabelName?: string
  /**
   * <p>标签标准词 ID 列表</p>
   */
  LabelTermIdList?: Array<string>
  /**
   * <p>标签标准词列表</p>
   */
  LabelTermList?: Array<string>
}

/**
 * ModifyQA请求参数结构体
 */
export interface ModifyQARequest {
  /**
   * <p>修改字段内容（与 update_mask 配合使用）</p>
   */
  Fields: QAModifyFields
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>QA ID</p>
   */
  QaId: string
  /**
   * <p>字段掩码：指定要修改的字段（支持的 Paths：Question, Answer, CategoryId, DocId, LabelRefList, QuestionDescription, ExpirationPolicy, SimilarQuestionList, EffectiveDomain, IsAccepted）</p>
   */
  UpdateMask: FieldMask
}

/**
 * 标签摘要
 */
export interface LabelSummary {
  /**
   * <p>标签 ID</p>
   */
  LabelId?: string
  /**
   * <p>元数据配置（该标签被设置为元数据时的配置信息）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaValue?: MetaValue
  /**
   * <p>标签名称</p>
   */
  Name?: string
  /**
   * <p>引用该标签的资源数</p>
   */
  RefCount?: number
  /**
   * <p>标签值（标准词 + 同义词列表）</p>
   */
  TermList?: Array<LabelTerm>
  /**
   * <p>标签值总数</p>
   */
  TermTotalCount?: number
}

/**
 * DescribeReleaseList请求参数结构体
 */
export interface DescribeReleaseListRequest {
  /**
   * 应用ID
   */
  AppId: string
  /**
   * 页码(从0开始)
   */
  PageNumber?: number
  /**
   * 每页数量(最大值:100)
   */
  PageSize?: number
}

/**
 * ModifySpace返回参数结构体
 */
export interface ModifySpaceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Reference 参考来源信息
 */
export interface ConversationReference {
  /**
   * <p>参考来源索引</p>
   */
  Index: number
  /**
   * <p>参考来源名称</p>
   */
  Name: string
  /**
   * <p>参考来源类型 枚举值: 0-APP_REFERENCE_TYPE_UNSPECIFIED(未指定), 1-APP_REFERENCE_TYPE_QA(问答), 2-APP_REFERENCE_TYPE_SEGMENT(分片), 3-APP_REFERENCE_TYPE_DOC(文档), 4-APP_REFERENCE_TYPE_WEB_SEARCH(Web 搜索), 5-APP_REFERENCE_TYPE_GRAPH_RAG(GraphRAG)</p>
   */
  Type: number
}

/**
 * MsgRecord
 */
export interface MsgRecord {
  /**
   * 答案
   */
  Answer?: string
  /**
   * 应用ID
   */
  AppId?: string
  /**
   * 分类ID
   */
  CategoryId?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 意图
   */
  Intent?: string
  /**
   * 意图分类
   */
  IntentCategory?: string
  /**
   * 是否是智能分类
   */
  IsSmart?: boolean
  /**
   * 问题
   */
  Question?: string
  /**
   * 记录ID
   */
  RecordId?: string
  /**
   * 表示消息的回复方式，枚举 ReplyMethod：0=未指定, 1=大模型直接回复, 2=保守回复, 3=拒答, 4=敏感回复, 5=问答对优先回复, 6=欢迎语, 7=并发超限, 8=全局干预知识, 9=任务流程过程回复, 10=任务流程答案, 11=搜索引擎, 12=知识润色, 13=图片理解, 14=实时文档, 15=澄清确认, 16=工作流回复, 17=工作流结束, 18=智能体回复, 19=多意图, 20=中断, 21=智能体计划预览, 22=智能体计划结果, 23=智能体结构化输出。
   */
  ReplyMethod?: number
  /**
   * 返回结果
   */
  Result?: MsgRecordResult
  /**
   * 分数
   */
  Score?: number
  /**
   * 会话ID
   */
  SessionId?: string
  /**
   * 来源
   */
  Source?: MsgRecordSource
  /**
   * trace_id
   */
  TraceId?: string
}

/**
 * 标签可修改字段集合（配合 update_mask 使用）
 */
export interface LabelModifyFields {
  /**
   * <p>标签名称</p>
   */
  Name?: string
  /**
   * <p>标准词增量修改列表（增/改/删）</p>
   */
  TermModifyList?: Array<LabelTermModifyItem>
}

/**
 * DeleteMsgRecordCategory请求参数结构体
 */
export interface DeleteMsgRecordCategoryRequest {
  /**
   * <p>应用 ID</p>
   */
  AppId: string
  /**
   * <p>待删除的分类业务 ID</p>
   */
  CategoryId: string
}

/**
 * Widget 组件内容信息
 */
export interface ConversationWidget {
  /**
   * <p>Base64 编码的原始 widget 数据</p>
   */
  EncodedWidget: string
  /**
   * <p>用户上次提交的 payload</p>
   */
  Payload: string
  /**
   * <p>widget 在正文中的位置</p>
   */
  Position: number
  /**
   * <p>widget 状态 JSON 数据</p>
   */
  State: string
  /**
   * <p>widget 视图数据</p>
   */
  View: string
  /**
   * <p>组件 ID</p>
   */
  WidgetId: string
  /**
   * <p>组件运行 ID</p>
   */
  WidgetRunId: string
}

/**
 * 工作流运行实例信息
 */
export interface WorkflowRun {
  /**
   * 工作流运行实例基本信息
   */
  WorkflowRunSummary?: WorkflowRunSummary
  /**
   * 工作流运行实例输出信息
   */
  WorkflowRunOutput?: WorkflowRunOutput
  /**
   * 工作流运行实例元数据
   */
  WorkflowRunMetadata?: WorkflowRunMetadata
}

/**
 * DescribeWorkflowRun请求参数结构体
 */
export interface DescribeWorkflowRunRequest {
  /**
   * <p>应用ID, 获取方法参看如何获取 <a href="https://cloud.tencent.com/document/product/1759/109469#4eecb8c1-6ce4-45f5-8fa2-b269449d8efa">AppId</a></p>
   */
  AppId: string
  /**
   * <p>工作流运行实例ID</p>
   */
  WorkflowRunId: string
  /**
   * <p>指定的子工作流对应的NodePath。 格式：[&lt;node_id&gt;[&lt;index&gt;].]*&lt;node_id&gt;[&lt;index&gt;]  此路径用于定位一个具体的工作流实例（Workflow Run），可以是主工作流实例或某个子工作流节点产生的子实例。 路径由点号（.）分隔的节点标识符组成，每个节点标识符格式为 节点ID[实例索引]。 节点ID (node_id)：子工作流所属的节点的ID。 实例索引 (index)：“实例索引” 在工作流节点的时候为空，循环、批处理节点非空，从1开始。 示例： &quot;&quot; 或 不设置 -&gt; 查询主工作流实例 (父工作流) &quot;node_id_a&quot; -&gt; 查询由主工作流中工作流节点node_id_a对应的子工作流实例 &quot;node_id_a.node_id_b[1]&quot; -&gt; 查询工作流节点node_id_a对应的子工作流的循环节点node_id_b的第1轮循环的子工作流运行状态</p>
   */
  SubWorkflowNodePath?: string
  /**
   * <p>是否需要返回工作流的流程图配置</p>
   */
  IncludeWorkflowGraph?: boolean
}

/**
 * 文档操作者信息
 */
export interface DocOperator {
  /**
   * <p>修改人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Modifier?: Operator
  /**
   * <p>操作权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: DocPermission
}

/**
 * DescribeDocSummaryList请求参数结构体
 */
export interface DescribeDocSummaryListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>过滤条件（多个 Filter 之间为 AND 关系，同一 Filter 的多个 Values 为 OR 关系）：Status-文档状态,枚举值,精确匹配; CategoryId-分类ID,精确匹配; SourceType-文档来源类型,枚举值,精确匹配; EffectiveDomain-生效作用域,精确匹配; IsCreatedQa-是否创建过问答,布尔值,true或false; CreateTime-创建时间,Unix秒,BETWEEN 传 [起始秒,结束秒]; UpdateTime-更新时间,Unix秒,BETWEEN 传 [起始秒,结束秒]</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>查询条件（关键词 + 查询范围）</p>
   */
  Query?: DocQuery
  /**
   * <p>开关配置</p>
   */
  SummaryListSwitch?: SummaryListSwitch
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * ModifyMsgRecordCategory返回参数结构体
 */
export interface ModifyMsgRecordCategoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnfavoritePlugin请求参数结构体
 */
export interface UnfavoritePluginRequest {
  /**
   * <p>插件id</p>
   */
  PluginId: string
  /**
   * <p>当前空间id</p>
   */
  SpaceId: string
}

/**
 * Agent 配置里面的模型定义
 */
export interface AgentModelConfig {
  /**
   * <p>模型唯一id</p>
   */
  ModelId?: string
  /**
   * <p>模型别名</p>
   */
  Alias?: string
  /**
   * <p>模型上下文长度字符限制</p>
   */
  ContextWordsLimit?: number
  /**
   * <p>指令长度字符限制</p>
   */
  InstructionsWordsLimit?: number
  /**
   * <p>模型参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelParameters?: ModelParams
}

/**
 * 模型调用明细
 */
export interface ModelUsageDetail {
  /**
   * <p>API Key 别名或脱敏值；禁止返回明文密钥</p>
   */
  ApiKeyDisplay?: string
  /**
   * <p>计费方式；非模型 API 或历史数据可为未指定；后付费不产生 PU</p>
   */
  BillingType?: number
  /**
   * <p>调用类型，来源于计费 scene_billing（与 filter.call_type 对应）</p>
   */
  CallType?: string
  /**
   * <p>本次调用消耗 PU 量</p>
   */
  ConsumptionPU?: number
  /**
   * <p>是否默认知识库，仅ResourceType=5（知识库容量）业务下有意义</p>
   */
  IsDefaultKB?: boolean
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * <p>MODEL 域单次调用的消耗计量列表（权威字段）：按单位+label 分项列出每类计量。unit=TOKEN 时 label 区分 Token 子类别(input、output、avg、cache)，label 为空表示 total_tokens；unit=PAGE_COUNT 表示模型消耗页数</p>
   */
  ResourceConsumptionList?: Array<ResourceConsumption>
}

/**
 * ModifyQAList请求参数结构体
 */
export interface ModifyQAListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>待修改的 QA ID 列表（数量：1~20）</p>
   */
  QaIdList: Array<string>
  /**
   * <p>分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>生效作用域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>是否采纳（校验通过）</p>
   */
  IsAccepted?: boolean
  /**
   * <p>适用范围（标签条件列表）</p>
   */
  LabelRefList?: LabelRefIdentityList
}

/**
 * CreateConversation返回参数结构体
 */
export interface CreateConversationResponse {
  /**
   * <p>会话 ID</p>
   */
  ConversationId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 回复消息
 */
export interface ReplyMessage {
  /**
   * 消息数组，包含多个消息对象
   */
  ContentList?: Array<ReplyContent>
}

/**
 * NodeRunLog
 */
export interface NodeRunLog {
  /**
   * <p>节点的日志。</p>
   */
  Log?: string
  /**
   * <p>节点的日志的完整内容的链接志（当Log内容超过限制的时候才有值）</p>
   */
  LogRef?: string
}

/**
 * DescribeSkillDetail请求参数结构体
 */
export interface DescribeSkillDetailRequest {
  /**
   * <p>skillID</p>
   */
  SkillId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>版本过滤条件(多个Filter之间为AND关系,同一Filter的多个Values为OR关系): - Perspective: 视角枚举,字符串单值,Values 长度必须为 1,多值视为非法;仅作用于详情返回的 version_list 裁剪,不决定接口本身可见性;不传默认 USER (USER=使用者视角,version_list 仅返回已上线版本 / EDITOR=编辑者视角,version_list 返回全部存活版本 / ALL=全量视角,同 EDITOR)</p>
   */
  VersionFilterList?: Array<Filter>
}

/**
 * 变量信息
 */
export interface Variable {
  /**
   * <p>默认文件名称</p>
   */
  DefaultFileName: string
  /**
   * <p>默认值</p>
   */
  DefaultValue: string
  /**
   * <p>变量描述</p>
   */
  Description: string
  /**
   * <p>变量模块类型</p><p>枚举值：</p><ul><li>0： API参数</li><li>1： 环境参数</li><li>2： 应用参数</li><li>3： 系统参数</li></ul>
   */
  ModuleType: number
  /**
   * <p>变量名称</p>
   */
  Name: string
  /**
   * <p>变量类型</p><p>枚举值：</p><ul><li>0： 字符串</li><li>1： 整数</li><li>2： 浮点数</li><li>3： 布尔值</li><li>4： 对象</li><li>5： 字符串数组</li><li>6： 整数数组</li><li>7： 浮点数数组</li><li>8： 布尔值数组</li><li>9： 对象数组</li><li>10： 文件</li><li>11： 文档</li><li>12： 图片</li><li>13： 音频</li><li>14： 视频</li><li>15： 文件数组</li><li>16： 文档数组</li><li>17： 图片数组</li><li>18： 音频数组</li><li>19： 视频数组</li><li>20： 数组的数组</li><li>21： 密钥</li></ul>
   */
  Type: number
  /**
   * <p>变量ID</p>
   */
  VariableId: string
  /**
   * <p>是否启用网络策略(仅环境变量生效)</p>
   */
  EnableEndpoints?: boolean
  /**
   * <p>网络策略列表(支持: 精确域名、*.通配子域名、可带协议/端口/路径前缀)</p>
   */
  EndpointList?: Array<string>
  /**
   * <p>是否内置变量</p>
   */
  IsBuiltin?: boolean
  /**
   * <p>是否可注入到沙箱环境</p>
   */
  EnableSandbox?: boolean
  /**
   * <p>值作用域</p><p>枚举值：</p><ul><li>0： 同一用户跨会话(默认): 同一用户的所有会话共用一份变量值</li><li>1： 仅当前会话: 变量值按会话隔离, 各会话互不影响</li></ul>
   */
  ValueScope?: number
}

/**
 * 时效性检索增强配置
 */
export interface ExpirationAwareness {
  /**
   * 是否启用时效性检索，开启后检索结果会结合知识的有效时间进行排序
   */
  Enabled?: boolean
}

/**
 * 企微机器人回调接入配置
 */
export interface WecomRobotCallbackAccess {
  /**
   * <p>回调配置</p>
   */
  Callback?: CallbackConfig
  /**
   * <p>机器人名称</p>
   */
  RobotName?: string
  /**
   * <p>企微企业ID</p>
   */
  WecomCorpId?: string
  /**
   * <p>企微机器人ID</p>
   */
  WecomRobotId?: string
}

/**
 * FavoriteSkill请求参数结构体
 */
export interface FavoriteSkillRequest {
  /**
   * <p>SkillId</p>
   */
  SkillId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
}

/**
 * 应用引用的共享知识库简要信息(查询时仅返回ID和名称)
 */
export interface AppSharedKbInfo {
  /**
   * 共享知识库ID
   */
  KbId: string
  /**
   * 共享知识库名称
   */
  KbName: string
}

/**
 * ModifyMsgRecordCategory请求参数结构体
 */
export interface ModifyMsgRecordCategoryRequest {
  /**
   * <p>应用 ID</p>
   */
  AppId: string
  /**
   * <p>待修改的分类业务 ID</p>
   */
  CategoryId: string
  /**
   * <p>修改后的分类名称</p>
   */
  Name: string
}

/**
 * ResetConversation返回参数结构体
 */
export interface ResetConversationResponse {
  /**
   * <p>重置时间，单位为ms</p>
   */
  ResetTime?: string
  /**
   * <p>重置前的最后一条记录的recordId</p>
   */
  ResetThroughRecordId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DailySchedule
 */
export interface DailySchedule {
  /**
   * 时间
   */
  TimeOfDay?: string
}

/**
 * Prompt改写配置
 */
export interface PromptRewriteModel {
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * Question 问卷问题信息
 */
export interface ConversationQuestion {
  /**
   * <p>问题序号</p>
   */
  Index: number
  /**
   * <p>问题内容</p>
   */
  Question: string
  /**
   * <p>是否必答</p>
   */
  Required: boolean
  /**
   * <p>问题类型 枚举值: 0-QUESTION_TYPE_UNSPECIFIED(未指定), 1-QUESTION_TYPE_SINGLE(单选), 2-QUESTION_TYPE_MULTIPLE(多选)</p>
   */
  Type: number
  /**
   * <p>选项列表</p>
   */
  OptionList?: Array<ConversationQuestionOption>
  /**
   * <p>选项列表</p>
   */
  Options?: Array<ConversationQuestionOption>
}

/**
 * ModifySpace请求参数结构体
 */
export interface ModifySpaceRequest {
  /**
   * 工作空间名称,长度最大30个字符
   */
  Name?: string
  /**
   * 空间描述，长度最大150个字符
   */
  Description?: string
  /**
   * 空间id
   */
  SpaceId?: string
  /**
   * 指定需要更新的字段，支持Name和Description
   */
  FieldMask?: FieldMask
}

/**
 * DescribePluginSummaryList请求参数结构体
 */
export interface DescribePluginSummaryListRequest {
  /**
   * <p>空间ID，查询空间内的插件列表时使用</p>
   */
  SpaceId: string
  /**
   * <p>过滤条件列表，支持 PluginKind、CategoryKey、PluginSource、PluginId、PluginClass、BillingType、AuthType、IsShared、IsCreatedByMe</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>是否只返回已收藏插件。取 true 时，仅返回当前用户已收藏的插件；取 false 或不传时不按收藏状态过滤。</p>
   */
  IsFavoriteOnly?: boolean
  /**
   * <p>插件展示场景。不传或取 0 时不限定场景。</p><p>枚举值：</p><ul><li>0：不限定场景</li><li>1：Agent 模式</li><li>2：工作流</li><li>3：智能工作台</li></ul>
   */
  Module?: number
  /**
   * <p>页码 从0开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p>
   */
  PageSize?: number
  /**
   * <p>查询内容 模糊匹配：插件名称/插件描述/工具名称/工具描述</p>
   */
  Query?: string
  /**
   * <p>排序方式。</p><p>枚举值：</p><ul><li>0：未指定，默认排序</li><li>1：按相关性排序</li><li>2：按更新时间排序</li><li>3：默认排序</li><li>4：按热度排序</li></ul>
   */
  SortType?: number
  /**
   * <p>筛选当前空间/企业共享插件</p><p>取值范围：[0, 2]</p>
   */
  PluginSpaceRelation?: number
}

/**
 * 应用级云盘挂载配置
 */
export interface AppFileVolumeMount {
  /**
   * <p>应用云盘配置</p>
   */
  FileVolumeMount?: FileVolumeMount
  /**
   * <p>1：新增 2：修改 3：删除</p>
   */
  Action?: number
}

/**
 * CreateApp返回参数结构体
 */
export interface CreateAppResponse {
  /**
   * <p>app_id</p>
   */
  AppId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 知识库修改扩展字段（用于触发特殊操作）
 */
export interface KBModifyExtendFields {
  /**
   * <p>扩展操作：1=触发恢复超量<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KB_EXTENDED_ACTION_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KB_EXTENDED_ACTION_RESUME_EXCEEDED</td><td>1</td><td>触发恢复超量（将知识库从超量状态恢复为正常状态）</td></tr></tbody></table></p>
   */
  Action?: number
}

/**
 * QA 检索配置
 */
export interface QARetrievalConfig {
  /**
   * 置信度阈值
   */
  Confidence?: number
  /**
   * 是否启用
   */
  Enabled?: boolean
  /**
   * 返回前 N 条
   */
  TopN?: number
}

/**
 * ES 配置
 */
export interface ESConfig {
  /**
   * <p>是否支持修改存储方式</p>
   */
  CanModify?: boolean
  /**
   * <p>ES 密码（加密后）</p>
   */
  EncryptedPassword?: string
  /**
   * <p>ES 集群 ID</p>
   */
  InstanceId?: string
  /**
   * <p>存储类型：1=默认存储，2=自定义存储<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>ES_STORAGE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>ES_STORAGE_TYPE_DEFAULT</td><td>1</td><td>默认存储</td></tr><tr><td>ES_STORAGE_TYPE_CUSTOM</td><td>2</td><td>自定义存储</td></tr></tbody></table></p>
   */
  StorageType?: number
  /**
   * <p>ES 用户名</p>
   */
  UserName?: string
}

/**
 * 操作日志元数据
 */
export interface AuditLogMetaField {
  /**
   * <p>操作日志元数据key</p>
   */
  Key?: string
  /**
   * <p>操作日志元数据Name</p>
   */
  Name?: string
}

/**
 * CreateQAList返回参数结构体
 */
export interface CreateQAListResponse {
  /**
   * <p>批量创建结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * <p>模型作者基本信息（已弃用）</p>
 */
export interface ModelDeveloperBasic {
  /**
   * <p>作者别名</p>
   */
  Alias?: string
  /**
   * <p>作者标识</p>
   */
  Name?: string
}

/**
 * ModifySkill请求参数结构体
 */
export interface ModifySkillRequest {
  /**
   * <p>SkillId</p>
   */
  SkillId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>skill描述</p>
   */
  DisplayDescription?: string
  /**
   * <p>skill名称</p>
   */
  DisplayName?: string
  /**
   * <p>skill包文件地址（zip）；传入则触发新版本生成，需与SkillVersion、UpdateDescription配套传入</p>
   */
  FileUrl?: string
  /**
   * <p>图标地址</p>
   */
  IconUrl?: string
  /**
   * <p>skill版本号（与FileUrl配套传入）</p>
   */
  SkillVersion?: string
  /**
   * <p>版本变更说明（与FileUrl配套传入）</p>
   */
  UpdateDescription?: string
}

/**
 * 体验配置
 */
export interface AppExperienceConfig {
  /**
   * 高级配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Advanced: AppAdvancedConf
  /**
   * 对话体验配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Conversation: ConversationExperience
  /**
   * 角色配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Role: RoleConfig
}

/**
 * DescribePromptTemplateSummaryList返回参数结构体
 */
export interface DescribePromptTemplateSummaryListResponse {
  /**
   * <p>提示词模板摘要列表</p>
   */
  PromptTemplateSummaryList?: Array<PromptTemplateSummary>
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
 * ResumeAppTrigger请求参数结构体
 */
export interface ResumeAppTriggerRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * 回复内容的详情
 */
export interface ReplyContent {
  /**
   * <p>消息内容类型<br>text：文本<br>image：图片<br>file：文件<br>option_cards：选项卡<br>custom_params：用户自定义业务参数<br>sandbox：云桌面<br>custom_variables：自定义输入参数<br>web_search: 网页搜索内容<br>file_collection：文件收集信息<br>widget：widget信息<br>widget_action：用户端widget动作信息</p>
   */
  Type?: string
  /**
   * <p>文本内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Text?: string
  /**
   * <p>选项卡信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptionCardList?: Array<string>
  /**
   * <p>文件收集信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileCollection?: ConversationFileCollection
  /**
   * <p>Widget信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Widget?: ConversationWidget
}

/**
 * QA 操作者信息
 */
export interface QAOperator {
  /**
   * <p>修改人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Modifier?: Operator
  /**
   * <p>操作权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: QAPermission
}

/**
 * 工蜂 Webhook 来源配置。
 */
export interface AppTriggerGongfengWebhookConfig {
  /**
   * <p>监听的工蜂事件标识，原值传递，1 至 20 个，如 push、merge_request。</p>
   */
  EventList: Array<string>
  /**
   * <p>工蜂项目 ID 或项目路径，不能为空。</p>
   */
  ProjectId: string
  /**
   * <p>分支规则列表，最多 20 个；空表示全部分支。</p>
   */
  BranchRuleList?: Array<string>
  /**
   * <p>合并请求动作标识，最多 20 个；监听 merge_request 时必填，如 open、merge。</p>
   */
  MRActionList?: Array<string>
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
}

/**
 * 标签引用列表
 */
export interface LabelRefIdentityList {
  /**
   * <p>标签引用列表</p>
   */
  ItemList?: Array<LabelRefIdentity>
}

/**
 * DescribePromptTemplateLabelList请求参数结构体
 */
export interface DescribePromptTemplateLabelListRequest {
  /**
   * <p>页码，从0开始</p>
   */
  PageNumber: number
  /**
   * <p>每页数目，最大100</p>
   */
  PageSize: number
  /**
   * <p>关键词模糊搜索</p>
   */
  Query?: string
}

/**
 * CreateRelease请求参数结构体
 */
export interface CreateReleaseRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>应用分享访问控制配置</p>
   */
  AppShareAccessControl?: AppShareAccessControl
  /**
   * <p>渠道ID列表</p>
   */
  ChannelIdList?: Array<string>
  /**
   * <p>企业共享配置</p>
   */
  CorpShareConfig?: CorpShareConfig
  /**
   * <p>发布描述</p>
   */
  Description?: string
  /**
   * <p>将默认知识库中，仅调试生效的知识批量变更为&quot;调试/发布都生效&quot;</p>
   */
  IsDevToRelease?: boolean
  /**
   * <p>是否同步发布为应用模板</p>
   */
  IsPublishAsTemplate?: boolean
  /**
   * <p>portal配置</p>
   */
  PortalShareConfig?: PortalShareConfig
  /**
   * <p>A2A配置</p>
   */
  A2AConfig?: A2AConfig
}

/**
 * CreateWorkspaceCredential请求参数结构体
 */
export interface CreateWorkspaceCredentialRequest {
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
}

/**
 * ModifyAppTrigger请求参数结构体
 */
export interface ModifyAppTriggerRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>触发器信息</p>
   */
  Trigger?: AppTrigger
  /**
   * <p>触发器唯一ID</p>
   */
  TriggerId?: string
  /**
   * <p>修改字段</p>
   */
  UpdateMask?: FieldMask
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * DescribeAppTriggerSummaryList返回参数结构体
 */
export interface DescribeAppTriggerSummaryListResponse {
  /**
   * <p>应用触发器数量</p>
   */
  TotalCount?: string
  /**
   * <p>应用触发器列表</p>
   */
  TriggerList?: Array<AppTriggerSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKB请求参数结构体
 */
export interface DescribeKBRequest {
  /**
   * <p>知识库 ID</p>
   */
  KbId: string
  /**
   * <p>工作空间 ID</p>
   */
  SpaceId?: string
}

/**
 * Agent 内置工具详情
 */
export interface AgentBuiltinTool {
  /**
   * <p>内置工具基础配置</p>
   */
  Config?: AgentBuiltinToolConfig
  /**
   * <p>工具展示名称</p>
   */
  DisplayName?: string
  /**
   * <p>工具描述</p>
   */
  Description?: string
  /**
   * <p>计费标识</p><p>枚举值：</p><ul><li>0： 免费</li><li>1： 限时免费</li><li>2： 官方收费</li></ul>
   */
  BillingType?: number
}

/**
 * CreateAgent请求参数结构体
 */
export interface CreateAgentRequest {
  /**
   * <p>应用Id</p>
   */
  AppId: string
  /**
   * <p>Agent 配置</p>
   */
  Agent?: AgentSpec
  /**
   * <p>Agent 类型，区分 B 端配置态 Agent 与 C 端用户态 Agent</p><p>枚举值：</p><ul><li>0： 配置端Agent</li><li>1： 用户态 Agent</li></ul>
   */
  Kind?: number
}

/**
 * 对话体验配置
 */
export interface ConversationExperience {
  /**
   * <p>AI通话配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiCall: AICallConfig
  /**
   * <p>背景图片配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundImage: BackgroundImage
  /**
   * <p>兜底回复开关</p>
   */
  EnableFallbackReply: boolean
  /**
   * <p>是否使用推荐问</p>
   */
  EnableRecommended: boolean
  /**
   * <p>是否使用联网搜索</p>
   */
  EnableWebSearch: boolean
  /**
   * <p>兜底回复语</p>
   */
  FallbackReply: string
  /**
   * <p>输入框配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputBoxConfig: InputBoxConfig
  /**
   * <p>输出方式。枚举值: 1:流式, 2:非流式</p>
   */
  Method: number
  /**
   * <p>推荐问生成prompt模式。枚举值: 1:仅结合知识库输出推荐问的prompt</p>
   */
  RecommendPromptMode: number
  /**
   * <p>新消息中断正在进行的消息</p>
   */
  EnableNewMessageInterrupt?: boolean
}

/**
 * DescribeSkillReferenceList请求参数结构体
 */
export interface DescribeSkillReferenceListRequest {
  /**
   * <p>Skill ID，必填</p>
   */
  SkillId: string
  /**
   * <p>空间ID，必填</p>
   */
  SpaceId: string
}

/**
 * DeletePlugin请求参数结构体
 */
export interface DeletePluginRequest {
  /**
   * <p>插件id</p>
   */
  PluginId: string
  /**
   * <p>登录用户主账号(集成商模式必填)</p>
   */
  LoginUin?: string
  /**
   * <p>登录用户子账号(集成商模式必填)</p>
   */
  LoginSubAccountUin?: string
}

/**
 * AI一键优化模型配置
 */
export interface AIOptimizeModel {
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * 检索过滤配置
 */
export interface SearchFilterConfig {
  /**
   * 是否仅检索选中标签，true:仅检索带有选中标签的知识，false:同时检索带有选中标签和不带任何标签的知识
   */
  OnlyRetrievalSelectedLabel?: boolean
  /**
   * 检索过滤
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchFilter?: SearchFilter
}

/**
 * CreateSimilarQuestion请求参数结构体
 */
export interface CreateSimilarQuestionRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>问题</p>
   */
  Question: string
  /**
   * <p>答案</p>
   */
  Answer?: string
}

/**
 * 单个知识库检索配置
 */
export interface KBRetrievalConfig {
  /**
   * 数据库检索配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  DbRetrievalConfig?: DBRetrievalConfig
  /**
   * 文档检索配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  DocRetrievalConfig?: DocRetrievalConfig
  /**
   * 知识库 ID
   */
  KbId?: string
  /**
   * 检索可选配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptionConfig?: RetrievalOption
  /**
   * QA 检索配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  QaRetrievalConfig?: QARetrievalConfig
  /**
   * rerank 配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  RerankConfig?: RerankConfig
  /**
   * 检索过滤配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchFilterConfig?: SearchFilterConfig
  /**
   * 检索策略：1=混合，2=语义，3=关键词，4=无<table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SEARCH_STRATEGY_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SEARCH_STRATEGY_TYPE_MIXING</td><td>1</td><td>混合检索</td></tr><tr><td>SEARCH_STRATEGY_TYPE_SEMANTIC</td><td>2</td><td>语义检索</td></tr><tr><td>SEARCH_STRATEGY_TYPE_KEYWORD</td><td>3</td><td>关键词检索</td></tr><tr><td>SEARCH_STRATEGY_TYPE_NONE</td><td>4</td><td>无语义/向量检索</td></tr></table>
   */
  StrategyType?: number
  /**
   * text2sql 模型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextToSqlModel?: ModelDetailInfo
}

/**
 * skill详情
 */
export interface SkillDetail {
  /**
   * 调用情况摘要
   */
  ReferenceSummaryList?: Array<SkillReferenceSummary>
  /**
   * Skill 摘要
   */
  SkillSummary?: SkillSummary
  /**
   * 版本列表
   */
  VersionList?: Array<SkillVersion>
}

/**
 * DescribePluginSummaryList返回参数结构体
 */
export interface DescribePluginSummaryListResponse {
  /**
   * <p>plugin_list</p>
   */
  PluginList?: Array<PluginSummary>
  /**
   * <p>total_count</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReadMCPResource返回参数结构体
 */
export interface ReadMCPResourceResponse {
  /**
   * <p>MCP resources/read 返回的资源内容</p>
   */
  Contents?: Array<MCPResourceContents>
  /**
   * <p>JSON：Resource 的 _meta 原文，MCP App 场景 Host 依据 ui.csp 强制 CSP 策略</p>
   */
  ResourceMeta?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 应用子状态信息
 */
export interface AppSubStatusInfo {
  /**
   * 审批记录ID (当sub_status_list包含PUBLISH_APPROVING时有效)
   */
  ApprovalId: string
  /**
   * 应用子状态列表 (可能同时处于多个子状态)
   */
  SubStatusList?: Array<number | bigint>
}

/**
 * 视图范围
 */
export interface ViewScope {
  /**
   * <p>视图类型；枚举值：VIEW_TYPE_CORP(1) 企业视图、VIEW_TYPE_SPACE(2) 空间视图、VIEW_TYPE_APP(3) 应用视图</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>VIEW_TYPE_UNSPECIFIED</td><td>0</td><td>未指定（无效值，请求勿传）</td></tr><tr><td>VIEW_TYPE_CORP</td><td>1</td><td>企业视图</td></tr><tr><td>VIEW_TYPE_SPACE</td><td>2</td><td>空间视图</td></tr><tr><td>VIEW_TYPE_APP</td><td>3</td><td>应用视图</td></tr></table>
   */
  ViewType: number
  /**
   * <p>视图范围 ID；VIEW_TYPE_CORP 留空；VIEW_TYPE_SPACE 填 space_id；VIEW_TYPE_APP 填 app_id（uint64 雪花 ID 的十进制字符串）</p>
   */
  ScopeId?: string
}

/**
 * CreateConversation请求参数结构体
 */
export interface CreateConversationRequest {
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>登录用户子账号(集成商模式必填)</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>登录用户主账号(集成商模式必填)</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
  /**
   * <p>用户端 AgnetId，当Claw模式开启了“允许在对话中动态修改配置”时可用</p>
   */
  AgentId?: string
}

/**
 * 调用方执行的 Function Tool 配置
 */
export interface AgentExternalToolConfig {
  /**
   * <p>工具类型</p><p>入参限制：目前仅支持 &quot;function&quot;</p>
   */
  Type?: string
  /**
   * <p>工具名称</p>
   */
  Name?: string
  /**
   * <p>工具描述</p>
   */
  Description?: string
  /**
   * <p>工具入参定义</p>
   */
  Parameters?: Array<RequestParam>
}

/**
 * DescribeDoc请求参数结构体
 */
export interface DescribeDocRequest {
  /**
   * <p>文档 ID</p>
   */
  DocId: string
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>字段掩码：当前支持的 Path：DocLink.CosUrl，其他未列举的字段默认都返回</p>
   */
  ReadMask?: FieldMask
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * 企微应用渠道配置
 */
export interface WecomAppChannelConfig {
  /**
   * <p>回调配置</p>
   */
  Callback?: CallbackConfig
  /**
   * <p>第三方企业ID</p>
   */
  ThirdChannelCorpId?: string
  /**
   * <p>第三方渠道ID</p>
   */
  ThirdChannelId?: string
  /**
   * <p>企微应用ID</p>
   */
  WecomAgentId?: string
  /**
   * <p>企微应用Secret</p>
   */
  WecomAgentSecret?: string
  /**
   * <p>企业ID</p>
   */
  WecomCorpId?: string
}

/**
 * DescribeMsgRecordCategoryList请求参数结构体
 */
export interface DescribeMsgRecordCategoryListRequest {
  /**
   * <p>应用 ID</p>
   */
  AppId: string
}

/**
 * 调用来源
 */
export interface CallSource {
  /**
   * <p>环境 UUID（来源于上报字段 channel_uuid）；公有云可为空，不能用 deployment_type 替代</p>
   */
  DeploymentUuid?: string
  /**
   * <p>空间 ID</p>
   */
  SpaceId?: string
  /**
   * <p>空间名称；空间不存在或查询失败时为空</p>
   */
  SpaceName?: string
  /**
   * <p>调用主体 ID，含义由 subject_type 决定（如 app_id、kb_id 等）</p>
   */
  SubjectId?: string
  /**
   * <p>调用主体名称</p>
   */
  SubjectName?: string
  /**
   * <p>调用主体类型：APP/KB/WIDGET/OPEN_CLAW/KB_RECALL_TEST/WORKBENCH/MODEL_API</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>METRIC_SOURCE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>METRIC_SOURCE_TYPE_APP</td><td>1</td><td>应用开发</td></tr><tr><td>METRIC_SOURCE_TYPE_KB</td><td>2</td><td>知识库</td></tr><tr><td>METRIC_SOURCE_TYPE_WIDGET</td><td>3</td><td>Widget</td></tr><tr><td>METRIC_SOURCE_TYPE_OPEN_CLAW</td><td>4</td><td>ClawPro</td></tr><tr><td>METRIC_SOURCE_TYPE_KB_RECALL_TEST</td><td>5</td><td>知识库召回测试</td></tr><tr><td>METRIC_SOURCE_TYPE_WORKBENCH</td><td>6</td><td>智能工作台</td></tr><tr><td>METRIC_SOURCE_TYPE_MODEL_API</td><td>7</td><td>模型 API 调用</td></tr></tbody></table>
   */
  SubjectType?: number
}

/**
 * 消耗用量
 */
export interface ConsumptionUsage {
  /**
   * <p>消耗PU</p>
   */
  ConsumptionPU?: number
  /**
   * <p>用量数值</p>
   */
  Usage?: number
  /**
   * <p>用量单位，枚举值 DosageUnit</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOSAGE_UNIT_TOKEN</td><td>0</td><td>token（默认）</td></tr><tr><td>DOSAGE_UNIT_PAGE_COUNT</td><td>1</td><td>page_count（页数）</td></tr><tr><td>DOSAGE_UNIT_TIMES</td><td>2</td><td>times（次数）</td></tr><tr><td>DOSAGE_UNIT_SECOND</td><td>3</td><td>second（秒）</td></tr><tr><td>DOSAGE_UNIT_ITEM</td><td>4</td><td>item（条）</td></tr><tr><td>DOSAGE_UNIT_SHEET</td><td>5</td><td>sheet（张）</td></tr><tr><td>DOSAGE_UNIT_CHARACTER</td><td>6</td><td>character（字符）</td></tr><tr><td>DOSAGE_UNIT_GB</td><td>7</td><td>GB</td></tr><tr><td>DOSAGE_UNIT_NUMBER</td><td>8</td><td>number（个数）</td></tr><tr><td>DOSAGE_UNIT_MILL_SECOND</td><td>9</td><td>mill_second（毫秒）</td></tr></tbody></table>
   */
  UsageUnit?: number
}

/**
 * AppTriggerPromptExecuteConfig
 */
export interface AppTriggerPromptExecuteConfig {
  /**
   * <p>触发器执行提示词</p>
   */
  ExecutePrompt?: string
  /**
   * <p>api参数绑定</p>
   */
  ParamBindingsApi?: AppTriggerParamBindingConfig
}

/**
 * DeleteSkillShare返回参数结构体
 */
export interface DeleteSkillShareResponse {
  /**
   * <p>是否走审批流（false 表示无需审批已直接执行下架）</p>
   */
  NeedApproval?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * A2AConfig
 */
export interface A2AConfig {
  /**
   * <p>企业共享开关</p>
   */
  Enabled?: boolean
}

/**
 * ModifyPromptTemplate请求参数结构体
 */
export interface ModifyPromptTemplateRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId: string
  /**
   * <p>要更新的字段掩码</p>
   */
  UpdateMask: FieldMask
  /**
   * <p>提示词规格</p>
   */
  Spec: PromptTemplateSpec
}

/**
 * ModifyCategory返回参数结构体
 */
export interface ModifyCategoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流运行实例的基本信息
 */
export interface WorkflowRunSummary {
  /**
   * <p>运行环境。1:开发域，2:生产域</p>
   */
  Domain?: number
  /**
   * <p>工作流运行实例基本信息</p>
   */
  WorkflowRunProfile?: WorkflowRunProfile
  /**
   * <p>工作流运行实例结果</p>
   */
  WorkflowRunResult?: WorkflowRunResult
  /**
   * <p>工作流运行实例时间信息</p>
   */
  WorkflowRunTime?: WorkflowRunTime
}

/**
 * 发布摘要信息
 */
export interface ReleaseSummary {
  /**
   * <p>创建时间 (Unix时间戳,秒级)</p>
   */
  CreateTime: string
  /**
   * <p>发布描述</p>
   */
  Description: string
  /**
   * <p>发布ID</p>
   */
  ReleaseId: string
  /**
   * <p>发布状态。枚举值: 1:待发布, 2:发布中, 3:发布成功, 4:发布失败, 5:审核中, 6:审核成功, 7:审核失败, 8:发布成功回调处理中, 9:发布暂停, 10:申诉审核中, 11:申诉审核通过, 12:申诉审核不通过</p>
   */
  Status: number
  /**
   * <p>状态描述</p>
   */
  StatusDescription: string
  /**
   * <p>应用分享访问控制</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppShareAccessControl?: AppShareAccessControl
  /**
   * <p>发布渠道ID列表</p>
   */
  ChannelIdList?: Array<string>
  /**
   * <p>企业共享配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CorpShareConfig?: CorpShareConfig
  /**
   * <p>portal配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PortalShareConfig?: PortalShareConfig
  /**
   * <p>A2A配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  A2AConfig?: A2AConfig
}

/**
 * QA 相似问
 */
export interface SimilarQuestion {
  /**
   * <p>相似问内容</p>
   */
  Content?: string
  /**
   * <p>是否 AI 生成</p>
   */
  IsAiGenerated?: boolean
  /**
   * <p>相似问 ID</p>
   */
  SimilarQuestionId?: string
}

/**
 * Agent 内置工具配置
 */
export interface AgentBuiltinToolConfig {
  /**
   * <p>工具名称</p>
   */
  Name?: string
  /**
   * <p>是否禁用该内置工具</p>
   */
  Disabled?: boolean
}

/**
 * Agent的工具基础配置
 */
export interface AgentToolBasicConfig {
  /**
   * <p>插件id</p>
   */
  PluginId?: string
  /**
   * <p>工具id</p>
   */
  ToolId?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>工具输入参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputList?: Array<AgentToolInputParameter>
  /**
   * <p>工具输出参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputList?: Array<AgentToolOutputParameter>
  /**
   * <p>工具Header参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeaderParameterList?: Array<AgentPluginParameter>
  /**
   * <p>工具Query参数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryParameterList?: Array<AgentPluginParameter>
  /**
   * <p>工具来源: 0-来自插件，1-来自工作流</p>
   */
  ToolSource?: number
  /**
   * <p>是否禁用</p>
   */
  IsDisabled?: boolean
}

/**
 * DescribeConflictQA返回参数结构体
 */
export interface DescribeConflictQAResponse {
  /**
   * <p>一个冲突组的详情列表</p>
   */
  ConflictQaList?: Array<ConflictQA>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 应用状态信息 - 运行时状态信息(用户不可修改)
 */
export interface AppStatusInfo {
  /**
   * <p>应用状态</p><p>枚举值：</p><ul><li>1： 未上线</li><li>2： 运行中</li><li>3： 停用</li><li>4： 导入中</li></ul>
   */
  Status: number
  /**
   * <p>状态描述</p>
   */
  StatusDescription: string
}

/**
 * ComplexBilling
 */
export interface ComplexBilling {
  /**
   * <p>复合计费列表</p>
   */
  ComplexList?: Array<ComplexBillingItem>
}

/**
 * 文档检索配置
 */
export interface DocRetrievalConfig {
  /**
   * 置信度阈值
   */
  Confidence?: number
  /**
   * 是否启用
   */
  Enabled?: boolean
  /**
   * 返回前 N 条
   */
  TopN?: number
}

/**
 * DescribeChannelList请求参数结构体
 */
export interface DescribeChannelListRequest {
  /**
   * <p>应用业务ID</p>
   */
  AppId: string
  /**
   * <p>渠道场景：0-B端场景，1-C端场景</p>
   */
  Scene?: number
  /**
   * <p>过滤条件（可选，支持ChannelType/ChannelStatus等维度）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码（从1开始）</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量（最大100）</p>
   */
  PageSize?: number
}

/**
 * SearchKnowledge返回参数结构体
 */
export interface SearchKnowledgeResponse {
  /**
   * <p>检索结果列表</p>
   */
  KnowledgeList?: Array<KnowledgeResult>
  /**
   * <p>消耗的 token 统计</p>
   */
  TokenUsageList?: Array<TokenUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConversation返回参数结构体
 */
export interface DeleteConversationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditLogMeta返回参数结构体
 */
export interface DescribeAuditLogMetaResponse {
  /**
   * <p>操作类型列表</p>
   */
  Actions?: Array<AuditLogMetaField>
  /**
   * <p>操作对象列表</p>
   */
  BizObjects?: Array<AuditLogMetaField>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FileInfo 文件信息
 */
export interface ConversationFileInfo {
  /**
   * <p>文件创建时间</p>
   */
  CreateTime: string
  /**
   * <p>文档业务 ID</p>
   */
  DocId: string
  /**
   * <p>文件名</p>
   */
  FileName: string
  /**
   * <p>文件大小</p>
   */
  FileSize: string
  /**
   * <p>文件类型</p>
   */
  FileType: string
  /**
   * <p>文件下载链接</p>
   */
  FileUrl: string
  /**
   * <p>文件审核状态</p><p>枚举值：</p><ul><li>1： 审核中</li><li>2： 审核通过</li><li>3： 审核不通过</li></ul>
   */
  AuditStatus?: number
  /**
   * <p>文件在沙箱中的原始路径</p>
   */
  LocalPath?: string
}

/**
 * DescribeCategoryList返回参数结构体
 */
export interface DescribeCategoryListResponse {
  /**
   * <p>分类列表</p>
   */
  CategoryList?: Array<KBCategory>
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
 * AppTriggerParamSchema
 */
export interface AppTriggerParamSchema {
  /**
   * <p>参数名</p>
   */
  ParamName?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>PARAM_TYPE_STRING</td><td>0</td><td>字符串</td></tr><tr><td>PARAM_TYPE_INT</td><td>1</td><td>整数</td></tr><tr><td>PARAM_TYPE_FLOAT</td><td>2</td><td>浮点数</td></tr><tr><td>PARAM_TYPE_BOOL</td><td>3</td><td>布尔值</td></tr><tr><td>PARAM_TYPE_OBJECT</td><td>4</td><td>对象</td></tr><tr><td>PARAM_TYPE_ARRAY_STRING</td><td>5</td><td>字符串数组</td></tr><tr><td>PARAM_TYPE_ARRAY_INT</td><td>6</td><td>整数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_FLOAT</td><td>7</td><td>浮点数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_BOOL</td><td>8</td><td>布尔值数组</td></tr><tr><td>PARAM_TYPE_ARRAY_OBJECT</td><td>9</td><td>对象数组</td></tr><tr><td>PARAM_TYPE_ARRAY_ARRAY</td><td>20</td><td>数组嵌套</td></tr><tr><td>PARAM_TYPE_NULL</td><td>99</td><td>空值</td></tr><tr><td>PARAM_TYPE_UNSPECIFIED</td><td>100</td><td>未指定类型，用于OneOf和AnyOf场景</td></tr></tbody></table>
   */
  ParamType?: number
  /**
   * <p>是否必选</p>
   */
  Required?: boolean
  /**
   * <p>子参数列表</p>
   */
  SubParamList?: Array<AppTriggerParamSchema>
}

/**
 * TimerPushConfig
 */
export interface TimerPushConfig {
  /**
   * <p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 |  |<br>| 1 | 不推送 |<br>| 2 | 微信公众号 |<br>| 3 | 企业微信 AI 机器人 |<br>| 4 | 企业微信 webhook 推送机器人 |<br>| 5 | 钉钉机器人 |<br>| 6 | 飞书机器人 |</p>
   */
  PushChannel?: number
  /**
   * <p>推送会话ID</p>
   */
  PushTargetId?: string
  /**
   * <p>枚举值:<br>| uint | 描述 |<br>| --- | --- |<br>| 0 |  |<br>| 1 | 用户 (微信公众号 openid) |<br>| 2 | 群聊 (企微机器人 chat_id) |</p>
   */
  PushTargetType?: number
  /**
   * <p>推送webhook的url</p>
   */
  PushWebhookUrl?: string
}

/**
 * 渠道规格（聚合场景/类型/名称/备注/配置）
 */
export interface ChannelSpec {
  /**
   * <p>渠道名称</p>
   */
  ChannelName?: string
  /**
   * <p>渠道类型，详见ChannelType枚举</p><p>枚举值：</p><ul><li>10000： 微信服务号(Wechat)</li><li>10002： 企微应用(WeComApp)</li><li>10004： 微信客服(WechatCustomerService)</li><li>10009： 企微智能机器人(WeComRobot)</li><li>10013： 钉钉机器人(DingTalk)</li><li>10014： 企微智能机器人WebSocket(WeComRobot)</li><li>10015： 微信ClawBot(WechatClawBot)</li><li>10011： LINE(Line)</li><li>10012： Telegram(Telegram)</li><li>10016： 飞书机器人(Lark) </li></ul><p>C端场景（Scene=1时）只支持10014和10015</p>
   */
  ChannelType?: number
  /**
   * <p>备注</p>
   */
  Description?: string
  /**
   * <p>钉钉机器人配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DingTalk?: DingTalkChannelConfig
  /**
   * <p>飞书机器人配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Lark?: LarkChannelConfig
  /**
   * <p>LINE配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Line?: LineChannelConfig
  /**
   * <p>渠道场景：0-B端场景，1-C端场景</p>
   */
  Scene?: number
  /**
   * <p>Telegram配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Telegram?: TelegramChannelConfig
  /**
   * <p>归属用户+Agent运行态标识（C端）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserAgent?: UserAgentReference
  /**
   * <p>微信公众号/小程序配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Wechat?: WechatChannelConfig
  /**
   * <p>微信ClawBot配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatClawBot?: WechatClawBotChannelConfig
  /**
   * <p>微信客服配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatCustomerService?: WechatCustomerServiceChannelConfig
  /**
   * <p>企微应用配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WecomApp?: WecomAppChannelConfig
  /**
   * <p>企微机器人配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WecomRobot?: WecomRobotChannelConfig
  /**
   * <p>共享群聊会话</p><p>false不共享群聊会话; true共享群聊会话</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShareGroupConversation?: boolean
  /**
   * <p>是否调试态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsDebug?: boolean
}

/**
 * Agent 工具入参
 */
export interface AgentToolConfig {
  /**
   * <p>工具配置</p>
   */
  Config?: AgentToolBasicConfig
}

/**
 * 文档查询条件
 */
export interface DocQuery {
  /**
   * <p>查询关键词（名称模糊搜索）</p>
   */
  Query?: string
  /**
   * <p>查询范围（query 作用的字段）：1=文件名，2=标签或标签值；支持多选，缺省时无效</p>
   */
  QueryScopeList?: Array<number | bigint>
}

/**
 * 提示词模板分类
 */
export interface PromptTemplateCategory {
  /**
   * 分类标识
   */
  Key?: string
  /**
   * 分类名称
   */
  Name?: string
}

/**
 * 知识库容量信息
 */
export interface KBCapacity {
  /**
   * <p>最大字符数</p>
   */
  MaxCharSize?: string
  /**
   * <p>超量字符数</p>
   */
  OverCharSize?: string
  /**
   * <p>已用字符数</p>
   */
  UsedCharSize?: string
  /**
   * <p>字符数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CharacterSize?: CharacterSize
  /**
   * <p>容量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ByteCapacity?: ByteCapacity
  /**
   * <p>知识库容量状态</p><p>枚举值：</p><ul><li>1： 正常</li><li>2： 超量但可用（pu 抵扣）</li><li>3： 超量不可用</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CapacityStatus?: number
}

/**
 * 相似问额外信息
 */
export interface SimilarQuestionExtra {
  /**
   * <p>相似问文本内容</p>
   */
  Content?: string
  /**
   * <p>相似问 ID</p>
   */
  SimilarQuestionId?: string
}

/**
 * DeleteDocList请求参数结构体
 */
export interface DeleteDocListRequest {
  /**
   * <p>待删除的文档 ID 列表（数量：1~20）</p>
   */
  DocIdList: Array<string>
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
}

/**
 * WeeklySchedule
 */
export interface WeeklySchedule {
  /**
   * 定时配置（星期）
   */
  Times?: Array<WeeklyTime>
}

/**
 * 模型参数
 */
export interface ModelParams {
  /**
   * <p>是否开启深度思考</p>
   */
  DeepThinking?: string
  /**
   * <p>频率惩罚</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrequencyPenalty?: number
  /**
   * <p>最大输出长度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxTokens?: number
  /**
   * <p>存在惩罚</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PresencePenalty?: number
  /**
   * <p>深度思考效果</p>
   */
  ReasoningEffort?: string
  /**
   * <p>重复惩罚</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepetitionPenalty?: number
  /**
   * <p>输出格式（text、json_object）</p>
   */
  ReplyFormat?: string
  /**
   * <p>seed 随机种子</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Seed?: number
  /**
   * <p>停止序列</p>
   */
  StopSequenceList?: Array<string>
  /**
   * <p>温度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Temperature?: number
  /**
   * <p>top_k</p>
   */
  TopK?: number
  /**
   * <p>top_p</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopP?: number
}

/**
 * FileCollection 文件收集信息
 */
export interface ConversationFileCollection {
  /**
   * <p>最大文件数量</p>
   */
  MaxFileCount: number
  /**
   * <p>支持的文件类型列表</p>
   */
  SupportedFileTypeList?: Array<string>
  /**
   * <p>支持的文件类型列表</p>
   */
  SupportedFileTypes?: Array<string>
}

/**
 * Agent输入值，支持直接赋值和引用
 */
export interface AgentInput {
  /**
   * <p>输入来源类型</p><p>枚举值：</p><ul><li>1： 用户输入</li><li>2： 系统变量</li><li>3： 自定义变量（API参数）</li><li>4： 环境变量</li><li>5： 应用变量</li><li>6： 工具参数</li></ul>
   */
  InputType?: number
  /**
   * <p>用户手写输入</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserInputValue?: AgentUserInputValue
  /**
   * <p>系统参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SystemVariable?: AgentSystemVariable
  /**
   * <p>自定义变量（API参数）</p>
   */
  CustomVariableId?: string
  /**
   * <p>环境变量参数</p>
   */
  EnvVariableId?: string
  /**
   * <p>应用变量参数</p>
   */
  AppVariableId?: string
}

/**
 * Agent 发布预览信息
 */
export interface AgentReleasePreview {
  /**
   * <p>AgentID</p>
   */
  AgentId?: string
  /**
   * <p>Agent名称</p>
   */
  Name?: string
  /**
   * <p>更新时间, unix 秒时间戳 (s)</p>
   */
  UpdateTime?: string
  /**
   * <p>状态, 状态值：1:新增, 2:修改, 3:删除</p>
   */
  Action?: number
  /**
   * <p>动作描述</p>
   */
  ActionDescription?: string
  /**
   * <p>发布消息</p>
   */
  Message?: string
  /**
   * <p>发布详情</p>
   */
  ReleaseList?: Array<AgentRelease>
}

/**
 * Agent 工具输出参数
 */
export interface AgentToolOutputParameter {
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <p>变量描述</p>
   */
  Description?: string
  /**
   * <p>参数类型</p><p>枚举值：</p><ul><li>0： STRING</li><li>1： INT</li><li>2： FLOAT</li><li>3： BOOL</li><li>4： OBJECT</li><li>5： ARRAY_STRING</li><li>6： ARRAY_INT</li><li>7： ARRAY_FLOAT</li><li>8： ARRAY_BOOL</li><li>9： ARRAY_OBJECT</li><li>20： ARRAY_ARRAY</li><li>99： NULL</li></ul>
   */
  Type?: number
  /**
   * <p>子参数，仅 OBJECT 或 ARRAY_OBJECT 类型时使用</p>
   */
  SubParameterList?: Array<AgentToolOutputParameter>
  /**
   * <p>解析方式</p>
   */
  RenderMode?: number
}

/**
 * CreateChannel请求参数结构体
 */
export interface CreateChannelRequest {
  /**
   * <p>应用业务ID</p>
   */
  AppId: string
  /**
   * <p>渠道规格（场景/类型/名称/备注/配置，必填）</p>
   */
  Spec?: ChannelSpec
}

/**
 * 通用身份信息（支持数字 ID 与字符串 ID 两种形态）
 */
export interface Identity {
  /**
   * 描述
   */
  Description?: string
  /**
   * 数字 ID
   */
  Id?: string
  /**
   * 名称
   */
  Name?: string
  /**
   * 字符串 ID
   */
  StrId?: string
}

/**
 * AccessKey鉴权配置
 */
export interface AccessKeyAuthConfig {
  /**
   * <p>Access Key字段配置</p>
   */
  ParamList?: Array<AccessKeyParamConfig>
  /**
   * <p>Access Key透传配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PassThroughConfig?: AccessKeyPassThroughConfig
  /**
   * <p>Access Key 使用模式</p><p>枚举值：</p><ul><li>1： Access Key透传</li></ul>
   */
  UsageMode?: number
}

/**
 * MessageExtraInfo 消息扩展信息
 */
export interface ConversationMessageExtraInfo {
  /**
   * <p>智能体图标</p>
   */
  AgentIcon: string
  /**
   * <p>智能体名称</p>
   */
  AgentName: string
  /**
   * <p>消息处理耗时</p>
   */
  Elapsed: string
  /**
   * <p>父消息 ID</p>
   */
  ParentMessageId: string
  /**
   * <p>关联记录 ID</p>
   */
  RelatedRecordId: string
  /**
   * <p>消息处理开始时间戳（毫秒）</p>
   */
  StartTime: string
  /**
   * <p>工具图标</p>
   */
  ToolIcon: string
  /**
   * <p>工具名称</p>
   */
  ToolName: string
  /**
   * <p>Trace ID</p>
   */
  TraceId: string
  /**
   * <p>是否可以反馈</p>
   */
  CanFeedback?: boolean
  /**
   * <p>是否可以点赞点踩</p>
   */
  CanRate?: boolean
  /**
   * <p>命令执行信息</p>
   */
  CommandExecutionInfo?: Array<CommandExecutionInfo>
  /**
   * <p>消息处理开始时间戳（毫秒）</p>
   */
  EndTime?: string
  /**
   * <p>是否已读</p>
   */
  HasRead?: boolean
  /**
   * <p>是否大模型生成</p>
   */
  IsModelGenerated?: boolean
  /**
   * <p>是否是子 Agent 的消息</p>
   */
  IsSubAgent?: boolean
  /**
   * <p>是否是 Agent Team 模式下的 teammate 成员</p>
   */
  IsTeammate?: boolean
  /**
   * <p>用户反馈标签列表</p>
   */
  ReasonList?: Array<string>
  /**
   * <p>回复方式</p>
   */
  ReplyMethod?: number
  /**
   * <p>用户打分</p>
   */
  Score?: number
  /**
   * <p>子 Agent 运行 Id</p>
   */
  SubAgentRunId?: string
  /**
   * <p>子 Agent 线程 ID</p>
   */
  SubAgentThreadId?: string
  /**
   * <p>Agent Team 模式下的 teammate 名称</p>
   */
  TeammateName?: string
  /**
   * <p>工作流节点名称</p>
   */
  WorkflowNodeName?: string
  /**
   * <p>工具描述</p>
   */
  ToolDescription?: string
}

/**
 * DescribeLabel返回参数结构体
 */
export interface DescribeLabelResponse {
  /**
   * <p>基础信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: LabelSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAppTrigger返回参数结构体
 */
export interface CreateAppTriggerResponse {
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteKB返回参数结构体
 */
export interface DeleteKBResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文档摘要信息
 */
export interface DocSummary {
  /**
   * <p>所属分类路径（包含分类 ID、从根节点开始的分类 ID 路径和分类名称路径）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CategoryPath?: CategoryPath
  /**
   * <p>文档 ID</p>
   */
  DocId?: string
  /**
   * <p>知识生效范围（聚合生效作用域 + 标签条件）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KnowledgeScope?: KnowledgeScope
  /**
   * <p>生命周期信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Lifecycle?: DocLifecycle
  /**
   * <p>元信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadata?: DocMetadata
  /**
   * <p>操作者信息（聚合修改人 + 操作权限）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperatorInfo?: DocOperator
  /**
   * <p>任务状态信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStatus?: DocTaskStatus
}

/**
 * 知识库可写属性集合（配合 update_mask 使用）
 */
export interface KBSpec {
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>ES 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsConfig?: ESConfig
  /**
   * <p>模型配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelConfig?: KBModelConfig
  /**
   * <p>知识库名称</p>
   */
  Name?: string
  /**
   * <p>所有者 ID</p>
   */
  OwnerId?: string
}

/**
 * 系统变量
 */
export interface SystemVariable {
  /**
   * 变量描述
   */
  Description: string
  /**
   * 变量名称
   */
  Name: string
}

/**
 * ModifyPlugin返回参数结构体
 */
export interface ModifyPluginResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeQASummaryList返回参数结构体
 */
export interface DescribeQASummaryListResponse {
  /**
   * <p>未采纳数量</p>
   */
  NotAcceptedCount?: number
  /**
   * <p>待校验数量</p>
   */
  PendingVerifyCount?: number
  /**
   * <p>QA 列表</p>
   */
  QaList?: Array<QASummary>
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
 * DescribeAppTriggerInstance返回参数结构体
 */
export interface DescribeAppTriggerInstanceResponse {
  /**
   * <p>应用触发器实例</p>
   */
  Instance?: AppTriggerInstance
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户+Agent归属引用
 */
export interface UserAgentReference {
  /**
   * <p>claw agent 运行态标识</p>
   */
  AgentId?: string
  /**
   * <p>归属用户标识</p>
   */
  UserId?: string
}

/**
 * CreateSkillShare请求参数结构体
 */
export interface CreateSkillShareRequest {
  /**
   * <p>必填，申请备注（弹窗&quot;申请备注&quot;）</p>
   */
  ApplyRemark: string
  /**
   * <p>必填，原skill_id</p>
   */
  SkillId: string
  /**
   * <p>空间ID，必填</p>
   */
  SpaceId: string
  /**
   * <p>必填，被共享的版本id（必须高于已共享版本）</p>
   */
  VersionId: string
  /**
   * <p>共享配置</p>
   */
  CorpShareConfig?: SkillCorpShareConfig
}

/**
 * 标准词（标签值的一项）
 */
export interface LabelTerm {
  /**
   * <p>同义词列表</p>
   */
  SynonymList?: Array<string>
  /**
   * <p>标准词</p>
   */
  Term?: string
  /**
   * <p>标准词 ID（由后台生成，创建时不传）</p>
   */
  TermId?: string
}

/**
 * DescribeWorkflowRunSummaryList返回参数结构体
 */
export interface DescribeWorkflowRunSummaryListResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>工作流运行实例列表</p>
   */
  WorkflowRunSummaryList?: Array<WorkflowRunSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资源消耗明细
 */
export interface ConsumptionDetail {
  /**
   * <p>消耗分类（类型/目标/场景/套餐包）</p>
   */
  Classification?: ConsumptionClassification
  /**
   * <p>消耗发生时间，Unix 秒</p>
   */
  EventTime?: string
  /**
   * <p>用量来源类型</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>METRIC_SOURCE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>METRIC_SOURCE_TYPE_APP</td><td>1</td><td>应用开发</td></tr><tr><td>METRIC_SOURCE_TYPE_KB</td><td>2</td><td>知识库</td></tr><tr><td>METRIC_SOURCE_TYPE_WIDGET</td><td>3</td><td>Widget</td></tr><tr><td>METRIC_SOURCE_TYPE_OPEN_CLAW</td><td>4</td><td>ClawPro</td></tr><tr><td>METRIC_SOURCE_TYPE_KB_RECALL_TEST</td><td>5</td><td>知识库召回测试</td></tr><tr><td>METRIC_SOURCE_TYPE_WORKBENCH</td><td>6</td><td>智能工作台</td></tr><tr><td>METRIC_SOURCE_TYPE_MODEL_API</td><td>7</td><td>模型 API 调用</td></tr></tbody></table>
   */
  MetricSourceType?: number
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>空间名称</p>
   */
  SpaceName?: string
  /**
   * <p>消耗用量（数值/单位/PU 消耗）</p>
   */
  Usage?: ConsumptionUsage
  /**
   * <p>用户名称</p>
   */
  UserName?: string
  /**
   * <p>明细所属空间 ID，无空间归属时为空</p>
   */
  SpaceId?: string
  /**
   * <p>明细对应的原始资源 ID，无资源归属时为空</p>
   */
  ResourceId?: string
}

/**
 * QA 生命周期信息
 */
export interface QALifecycle {
  /**
   * <p>创建时间（Unix 秒）</p>
   */
  CreateTime?: string
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>状态：1=待校验，2=未采纳，3=导入失败，4=审核中，5=审核失败，6=学习中，7=学习失败，8=导入完成，9=已过期，10=超量失效，11=超量失效恢复中，12=人工申诉中，13=人工申诉失败<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>QA_STATUS_UNKNOWN</td><td>0</td><td></td></tr><tr><td>QA_STATUS_PENDING_VERIFY</td><td>1</td><td>待校验</td></tr><tr><td>QA_STATUS_NOT_ACCEPTED</td><td>2</td><td>未采纳</td></tr><tr><td>QA_STATUS_IMPORT_FAIL</td><td>3</td><td>导入失败</td></tr><tr><td>QA_STATUS_AUDITING</td><td>4</td><td>审核中</td></tr><tr><td>QA_STATUS_AUDIT_FAIL</td><td>5</td><td>审核失败</td></tr><tr><td>QA_STATUS_LEARNING</td><td>6</td><td>学习中</td></tr><tr><td>QA_STATUS_LEARN_FAIL</td><td>7</td><td>学习失败</td></tr><tr><td>QA_STATUS_IMPORTED</td><td>8</td><td>导入完成</td></tr><tr><td>QA_STATUS_EXPIRED</td><td>9</td><td>已过期</td></tr><tr><td>QA_STATUS_QUOTA_INVALID</td><td>10</td><td>超量失效</td></tr><tr><td>QA_STATUS_QUOTA_RECOVERING</td><td>11</td><td>超量失效恢复中</td></tr><tr><td>QA_STATUS_MANUAL_APPEALING</td><td>12</td><td>人工申诉中</td></tr><tr><td>QA_STATUS_MANUAL_APPEAL_FAIL</td><td>13</td><td>人工申诉失败</td></tr></tbody></table></p>
   */
  Status?: number
  /**
   * <p>状态描述</p>
   */
  StatusDesc?: string
  /**
   * <p>状态附加信息</p>
   */
  StatusMessage?: string
  /**
   * <p>更新时间（Unix 秒）</p>
   */
  UpdateTime?: string
}

/**
 * 分类路径信息
 */
export interface CategoryPath {
  /**
   * <p>分类 ID</p>
   */
  CategoryId?: string
  /**
   * <p>从根节点开始的路径分类 ID 列表</p>
   */
  CategoryIdPath?: Array<string>
  /**
   * <p>从根节点开始的路径分类名称列表</p>
   */
  CategoryNamePath?: Array<string>
}

/**
 * ModifyDoc请求参数结构体
 */
export interface ModifyDocRequest {
  /**
   * <p>文档 ID</p>
   */
  DocId: string
  /**
   * <p>修改字段内容（不可为空，与 update_mask 配合使用）</p>
   */
  Fields: DocModifyFields
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>字段掩码：指定要修改的字段（支持的 Paths：Name, CategoryId, EffectiveDomain, LabelRefList, ExternalLink, ExpirationPolicy, UpdatePeriod, Switch, ParseConfig, UserAccessConfig）</p>
   */
  UpdateMask: FieldMask
}

/**
 * 欢迎语配置
 */
export interface AppGreetingConfig {
  /**
   * <p>欢迎语内容</p>
   */
  Greeting: string
  /**
   * <p>开场问题列表</p>
   */
  OpeningQuestionList?: Array<string>
}

/**
 * DescribeAppTriggerSummaryList请求参数结构体
 */
export interface DescribeAppTriggerSummaryListRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>参数过滤列表</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码</p><p>取值范围：[1, 1000000]</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p><p>取值范围：[1, 100]</p>
   */
  PageSize?: number
  /**
   * <p>模糊查询字符串</p>
   */
  Query?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * 文档操作权限信息
 */
export interface DocPermission {
  /**
   * <p>是否可删除</p>
   */
  CanDelete?: boolean
  /**
   * <p>是否可编辑</p>
   */
  CanEdit?: boolean
  /**
   * <p>是否可重新生成</p>
   */
  CanRestart?: boolean
  /**
   * <p>是否可重试</p>
   */
  CanRetry?: boolean
}

/**
 * 知识库容量信息
 */
export interface CharacterSize {
  /**
   * <p>最大字符数</p>
   */
  MaxCharSize?: string
  /**
   * <p>超量字符数</p>
   */
  OverCharSize?: string
  /**
   * <p>已用字符数</p>
   */
  UsedCharSize?: string
}

/**
 * 单条检索结果
 */
export interface KnowledgeResult {
  /**
   * <p>置信度</p>
   */
  Confidence?: number
  /**
   * <p>命中知识类型：1=问答，2=文档片段，3=数据库，4=图谱<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_SOURCE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_SOURCE_TYPE_QA</td><td>1</td><td>问答</td></tr><tr><td>KNOWLEDGE_SOURCE_TYPE_DOC</td><td>2</td><td>文档片段</td></tr><tr><td>KNOWLEDGE_SOURCE_TYPE_DB</td><td>3</td><td>数据库</td></tr><tr><td>KNOWLEDGE_SOURCE_TYPE_GRAPH</td><td>4</td><td>图谱</td></tr></tbody></table></p>
   */
  KnowledgeType?: number
  /**
   * <p>召回类型列表</p>
   */
  RecallTypeList?: Array<number | bigint>
  /**
   * <p>结果负载</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultPayload?: SearchResultPayload
  /**
   * <p>检索结果类型<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SEARCH_RESULT_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SEARCH_RESULT_TYPE_RETRIEVAL</td><td>1</td><td>普通检索结果</td></tr><tr><td>SEARCH_RESULT_TYPE_TEXT_TO_SQL</td><td>2</td><td>text2sql 结果</td></tr><tr><td>SEARCH_RESULT_TYPE_IMAGE_SEARCH_IMAGE</td><td>3</td><td></td></tr><tr><td>SEARCH_RESULT_TYPE_TEXT_SEARCH_IMAGE</td><td>4</td><td></td></tr></tbody></table></p>
   */
  ResultType?: number
  /**
   * <p>相似问额外信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SimilarQuestionExtra?: SimilarQuestionExtra
  /**
   * <p>知识片段基础信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnippetProfile?: KnowledgeSnippetProfile
  /**
   * <p>知识来源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceInfo?: KnowledgeSource
}

/**
 * ModifyAppTrigger返回参数结构体
 */
export interface ModifyAppTriggerResponse {
  /**
   * <p>工蜂/TAPD 触发器绑定的凭证；其他触发器不返回</p>
   */
  Credential?: AppTriggerWebhookCredential
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 员工信息
 */
export interface AccountInfo {
  /**
   * <p>员工子账号id</p>
   */
  AccountUin?: string
  /**
   * <p>员工昵称</p>
   */
  NickName?: string
  /**
   * <p>员工头像</p>
   */
  Avatar?: string
}

/**
 * CreateSkill请求参数结构体
 */
export interface CreateSkillRequest {
  /**
   * <p>Skill 创建方式，必填；仅允许</p><p>枚举值：</p><ul><li>1： FILE_UPLOAD（文件上传）</li><li>3： AIGC（AIGC生成）</li></ul>
   */
  CreateType: number
  /**
   * <p>skill包文件地址（zip）；FILE_UPLOAD / AIGC 均必填</p>
   */
  FileUrl: string
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>skill展示描述</p>
   */
  DisplayDescription?: string
  /**
   * <p>skill展示名称</p>
   */
  DisplayName?: string
  /**
   * <p>图标地址</p>
   */
  IconUrl?: string
  /**
   * <p>skill业务唯一标识名（同企业下唯一）；未传时从skill包解析</p>
   */
  Name?: string
  /**
   * <p>版本号</p>
   */
  SkillVersion?: string
  /**
   * <p>版本变更说明</p>
   */
  UpdateDescription?: string
}

/**
 * ResumeWorkflowRun请求参数结构体
 */
export interface ResumeWorkflowRunRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>工作流运行实例ID</p>
   */
  WorkflowRunId: string
  /**
   * <p>用户输入的内容</p>
   */
  Query?: string
  /**
   * <p>文件信息</p>
   */
  FileList?: Array<ConversationFileInfo>
}

/**
 * 提示词模板分类分组
 */
export interface PromptTemplateCategoryGroup {
  /**
   * 分类列表
   */
  CategoryList?: Array<PromptTemplateCategory>
  /**
   * 模块标识
   */
  Module?: string
}

/**
 * <p>排序条件</p>
 */
export interface Sort {
  /**
   * <p>排序字段名，如 create_time</p>
   */
  Name: string
  /**
   * <p>排序方向，1 升序，2 降序</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SORT_ORDER_INVALID</td><td>0</td><td>无效</td></tr><tr><td>SORT_ORDER_ASC</td><td>1</td><td>升序</td></tr><tr><td>SORT_ORDER_DESC</td><td>2</td><td>降序</td></tr></tbody></table>
   */
  Direction?: number
}

/**
 * CreateAgent返回参数结构体
 */
export interface CreateAgentResponse {
  /**
   * <p>Agent Id</p>
   */
  AgentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FavoritePlugin返回参数结构体
 */
export interface FavoritePluginResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 总览 KPI 卡片指标项
 */
export interface MetricOverview {
  /**
   * <p>指标键，取值参考 MetricOverview 注释中的 key 白名单</p>
   */
  Key?: string
  /**
   * <p>环比百分比，无环比时填 0</p>
   */
  Mom?: number
  /**
   * <p>指标单位，枚举值 DosageUnit；key 与 unit 的对应关系参考 MetricOverview 注释白名单</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOSAGE_UNIT_TOKEN</td><td>0</td><td>token（默认）</td></tr><tr><td>DOSAGE_UNIT_PAGE_COUNT</td><td>1</td><td>page_count（页数）</td></tr><tr><td>DOSAGE_UNIT_TIMES</td><td>2</td><td>times（次数）</td></tr><tr><td>DOSAGE_UNIT_SECOND</td><td>3</td><td>second（秒）</td></tr><tr><td>DOSAGE_UNIT_ITEM</td><td>4</td><td>item（条）</td></tr><tr><td>DOSAGE_UNIT_SHEET</td><td>5</td><td>sheet（张）</td></tr><tr><td>DOSAGE_UNIT_CHARACTER</td><td>6</td><td>character（字符）</td></tr><tr><td>DOSAGE_UNIT_GB</td><td>7</td><td>GB</td></tr><tr><td>DOSAGE_UNIT_NUMBER</td><td>8</td><td>number（个数）</td></tr><tr><td>DOSAGE_UNIT_MILL_SECOND</td><td>9</td><td>mill_second（毫秒）</td></tr></tbody></table>
   */
  Unit?: number
  /**
   * <p>指标数值</p>
   */
  Value?: number
}

/**
 * Agent 技能详情
 */
export interface AgentSkill {
  /**
   * <p>skillId</p>
   */
  SkillId?: string
  /**
   * <p>skill名称</p>
   */
  Name?: string
  /**
   * <p>技能描述</p>
   */
  Description?: string
  /**
   * <p>skill展示名称</p>
   */
  DisplayName?: string
  /**
   * <p>技能展示描述</p>
   */
  DisplayDescription?: string
  /**
   * <p>skill图标url</p>
   */
  IconUrl?: string
  /**
   * <p>Skill来源</p>
   */
  SourceType?: number
  /**
   * <p>Skill版本</p>
   */
  CurrentVersion?: string
}

/**
 * SearchKnowledge请求参数结构体
 */
export interface SearchKnowledgeRequest {
  /**
   * <p>检索高级配置</p>
   */
  AdvancedConfig: SearchAdvancedConfig
  /**
   * <p>检索输入</p>
   */
  Input: SearchInput
  /**
   * <p>检索上下文</p>
   */
  Context?: SearchContext
  /**
   * <p>计费信息</p>
   */
  SearchBilling?: SearchBilling
}

/**
 * 数据库检索配置
 */
export interface DBRetrievalConfig {
  /**
   * 是否启用
   */
  Enabled?: boolean
}

/**
 * <p>模型徽章（对外，用户端可见）：所有文案已渲染为最终展示内容，不暴露模板参数</p>
 */
export interface ModelBadge {
  /**
   * <p>展示文案（已渲染为最终文案）</p>
   */
  Text?: string
  /**
   * <p>样式主题</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODEL_BADGE_THEME_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>MODEL_BADGE_THEME_INFO</td><td>1</td><td>信息（蓝色）</td></tr><tr><td>MODEL_BADGE_THEME_SUCCESS</td><td>2</td><td>成功（绿色）</td></tr><tr><td>MODEL_BADGE_THEME_WARNING</td><td>3</td><td>警告（橙色）</td></tr><tr><td>MODEL_BADGE_THEME_DANGER</td><td>4</td><td>危险（红色）</td></tr></table>
   */
  Theme?: number
  /**
   * <p>tooltip 文案（已渲染为最终文案），为空则不展示</p>
   */
  Tips?: string
  /**
   * <p>徽章类型</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODEL_BADGE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>MODEL_BADGE_TYPE_FREE_TRIAL</td><td>1</td><td>限时免费</td></tr><tr><td>MODEL_BADGE_TYPE_DEPRECATING</td><td>2</td><td>即将下线</td></tr><tr><td>MODEL_BADGE_TYPE_NEW</td><td>3</td><td>新模型</td></tr><tr><td>MODEL_BADGE_TYPE_HOT</td><td>4</td><td>热门</td></tr></table>
   */
  Type?: number
}

/**
 * 知识库模型配置
 */
export interface KBModelConfig {
  /**
   * <p>Embedding 模型</p>
   */
  EmbeddingModel?: string
  /**
   * <p>QA 抽取模型</p>
   */
  QaExtractModel?: string
  /**
   * <p>Schema 生成模型</p>
   */
  SchemaModel?: string
}

/**
 * 标签标准词修改项（增量更新）
 */
export interface LabelTermModifyItem {
  /**
   * <p>操作类型（不可为 0，取值：1=新增，2=修改，3=删除）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODIFY_ACTION_UNKNOWN</td><td>0</td><td></td></tr><tr><td>MODIFY_ACTION_CREATE</td><td>1</td><td>新增</td></tr><tr><td>MODIFY_ACTION_UPDATE</td><td>2</td><td>修改</td></tr><tr><td>MODIFY_ACTION_DELETE</td><td>3</td><td>删除</td></tr></tbody></table></p>
   */
  ModifyAction: number
  /**
   * <p>同义词列表（CREATE 与 UPDATE 时传完整同义词集合，覆盖式更新）</p>
   */
  SynonymList?: Array<string>
  /**
   * <p>标准词（CREATE 与 UPDATE 必填，DELETE 可留空）</p>
   */
  Term?: string
  /**
   * <p>标准词 ID（UPDATE 与 DELETE 必填，CREATE 留空由后台生成）</p>
   */
  TermId?: string
}

/**
 * Token 使用统计
 */
export interface TokenUsage {
  /**
   * <p>completion token 数</p>
   */
  CompletionTokens?: number
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * <p>prompt token 数</p>
   */
  PromptTokens?: number
  /**
   * <p>总 token 数</p>
   */
  TotalTokens?: number
}

/**
 * 平台资源用量聚合明细（PLATFORM 域专属）
 */
export interface PlatformUsageSummary {
  /**
   * <p>PLATFORM 域消耗计量列表（权威字段）：按单位+label 分项列出每类计量，label 取 PlatformBizType 枚举名称字符串；典型如 unit=TIMES + label=PLATFORM_BIZ_TYPE_SECURITY_AUDIT/WEB_SEARCH/OPEN_CLAW/APP_INVOKE，unit=ITEM + label=PLATFORM_BIZ_TYPE_LONG_TERM_MEMORY</p>
   */
  ResourceConsumptionList?: Array<ResourceConsumption>
}

/**
 * DeleteLabelList返回参数结构体
 */
export interface DeleteLabelListResponse {
  /**
   * <p>批量删除结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 系统参数
 */
export interface AgentSystemVariable {
  /**
   * <p>系统参数名</p>
   */
  Name?: string
  /**
   * <p>对话历史轮数的配置；如果Input是系统变量中的“对话历史”时才使用；</p>
   */
  DialogHistoryLimit?: number
}

/**
 * 应用操作信息
 */
export interface AppOperation {
  /**
   * 创建人
   */
  Creator: string
  /**
   * 创建人UIN
   */
  CreatorUin: string
  /**
   * 创建人账号(私有化场景使用)
   */
  CreatorUserAccount: string
  /**
   * 修改时间 (Unix时间戳,秒级)
   */
  UpdateTime: string
  /**
   * 最后修改人
   */
  Updater: string
  /**
   * 修改人UIN
   */
  UpdaterUin: string
}

/**
 * PluginProfile
 */
export interface PluginProfile {
  /**
   * 插件作者
   */
  Author?: string
  /**
   * 插件描述
   */
  Description?: string
  /**
   * 插件图标url
   */
  IconUrl?: string
  /**
   * 插件名称
   */
  Name?: string
  /**
   * <p>插件产品分类</p><p>枚举值：</p><ul><li>0：普通插件</li><li>1：连接器类插件</li></ul>
   */
  PluginClass?: number
  /**
   * <p>插件类型</p><p>枚举值：</p><ul><li>0：API接口</li><li>1：代码</li><li>2：MCP</li><li>3：应用</li></ul>
   */
  PluginKind?: number
  /**
   * <p>插件来源</p><p>枚举值：</p><ul><li>0：自定义插件</li><li>1：官方插件</li><li>2：第三方插件</li></ul>
   */
  PluginSource?: number
}

/**
 * <p>触发器绑定凭证的摘要，不包含授权密钥</p>
 */
export interface AppTriggerWebhookCredential {
  /**
   * <p>凭证ID</p>
   */
  CredentialId?: string
  /**
   * <p>凭证名称；凭证不存在时为空</p>
   */
  Name?: string
  /**
   * <p>授权状态；0：未指定，凭证不存在或状态未知；1：未授权；2：已授权；3：已失效</p>
   */
  Status?: number
}

/**
 * DescribeLabelSummaryList请求参数结构体
 */
export interface DescribeLabelSummaryListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>通用过滤</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>关键词搜索</p>
   */
  Query?: string
  /**
   * <p>开关配置</p>
   */
  SummaryListSwitch?: SummaryListSwitch
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * CopyAgentFromApp请求参数结构体
 */
export interface CopyAgentFromAppRequest {
  /**
   * <p>应用Id</p>
   */
  AppId: string
  /**
   * <p>目标应用ID，kind=0时需传入</p>
   */
  TargetAppId?: string
  /**
   * <p>Agent 类型，区分 B 端配置态 Agent 与 C 端用户态 Agent</p><p>枚举值：</p><ul><li>0：  配置端Agent </li><li>1：  用户态 Agent</li></ul>
   */
  Kind?: number
}

/**
 * 提示词模板规格参数（创建/修改）
 */
export interface PromptTemplateSpec {
  /**
   * 分类标识
   */
  CategoryKey?: string
  /**
   * 自定义变量列表
   */
  CustomVariableList?: Array<string>
  /**
   * 描述
   */
  Description?: string
  /**
   * 标签ID列表
   */
  LabelIdList?: Array<string>
  /**
   * 模板名称
   */
  Name?: string
  /**
   * 提示词内容
   */
  PromptContent?: string
}

/**
 * 渠道上下文超时清空配置
 */
export interface ClawAgentChannelContextTimeoutConfig {
  /**
   * <p>是否开启渠道上下文超时清空</p>
   */
  Enabled?: boolean
  /**
   * <p>渠道上下文超时时长</p><p>取值范围：[1, 99]</p>
   */
  TimeoutHour?: number
}

/**
 * DescribeAgentReleasePreviewList返回参数结构体
 */
export interface DescribeAgentReleasePreviewListResponse {
  /**
   * <p>发布预览列表</p>
   */
  ReleaseList?: Array<AgentReleasePreview>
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
 * 文档解析单次调用明细
 */
export interface DocumentParseUsageDetail {
  /**
   * <p>应用 ID</p>
   */
  AppId?: string
  /**
   * <p>消耗资源数（PU）</p>
   */
  ConsumptionPu?: number
  /**
   * <p>文档 ID</p>
   */
  DocId?: string
  /**
   * <p>文档解析方式：离线文档解析、实时文档解析。上报值 OfflineUpload 对应离线文档解析；RealtimeUpload、RealTimeDocParse 对应实时文档解析</p>
   */
  DocUsageMethod?: string
  /**
   * <p>知识库 ID</p>
   */
  KbId?: string
  /**
   * <p>解析页数</p>
   */
  ParsedPageCount?: string
}

/**
 * DescribeSkillSummaryList返回参数结构体
 */
export interface DescribeSkillSummaryListResponse {
  /**
   * Skill 摘要列表
   */
  SkillSummaryList?: Array<SkillSummary>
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
 * DescribeConversationMessageList请求参数结构体
 */
export interface DescribeConversationMessageListRequest {
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>返回记录总数量，默认 10，最大 50。向前或向后查询时，不包含record_id指定记录的消息，查询方向中心向前后查询时，包含record_id指定的记录消息，返回记录数量为前后各limit / 2条，向上取整</p>
   */
  Limit?: number
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>查询锚点记录 ID</p>
   */
  RecordId?: string
  /**
   * <p>相对于 record_id 的查询方向 枚举值: 0-RECORD_QUERY_DIRECTION_UNSPECIFIED(未指定，兼容旧逻辑，默认向前查询), 1-RECORD_QUERY_DIRECTION_BACKWARD(从 record_id 向前查询更早的消息), 2-RECORD_QUERY_DIRECTION_FORWARD(从 record_id 向后查询更新的消息), 3-RECORD_QUERY_DIRECTION_BIDIRECTIONAL(以 record_id 为中心，同时向前后查询)</p>
   */
  RecordQueryDirection?: number
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
}

/**
 * DescribeKB返回参数结构体
 */
export interface DescribeKBResponse {
  /**
   * <p>关联的应用 ID 列表</p>
   */
  AppIdList?: Array<string>
  /**
   * <p>容量信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CapacityInfo?: KBCapacity
  /**
   * <p>ES 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsConfig?: ESConfig
  /**
   * <p>模型配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModelConfig?: KBModelConfig
  /**
   * <p>所有者信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: Operator
  /**
   * <p>知识库摘要信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: KBSummary
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDocSummaryList返回参数结构体
 */
export interface DescribeDocSummaryListResponse {
  /**
   * <p>文档列表</p>
   */
  DocList?: Array<DocSummary>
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
 * DescribeUsageSummaryList返回参数结构体
 */
export interface DescribeUsageSummaryListResponse {
  /**
   * <p>总记录数，用于前端分页</p>
   */
  TotalCount?: string
  /**
   * <p>资源用量聚合明细列表</p>
   */
  UsageSummaryList?: Array<UsageSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeReleaseList返回参数结构体
 */
export interface DescribeReleaseListResponse {
  /**
   * release_list
   */
  ReleaseList?: Array<ReleaseRecord>
  /**
   * total_count
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAgent请求参数结构体
 */
export interface DeleteAgentRequest {
  /**
   * <p>应用Id</p>
   */
  AppId: string
  /**
   * <p>待删除AgentId</p>
   */
  AgentId: string
  /**
   * 协作模式；0-Claw模式；1-Multi-Agent模式
   */
  CollaborationMode?: number
}

/**
 * RequestParam
 */
export interface RequestParam {
  /**
   * <p>AnyOf类型的参数</p>
   */
  AnyOf?: Array<RequestParam>
  /**
   * <p>默认值</p>
   */
  DefaultValue?: string
  /**
   * <p>参数描述</p>
   */
  Description?: string
  /**
   * <p>全局隐藏不可见（区别于Agent场景的agent_hidden），true-全局隐藏不可见，false-可见</p>
   */
  IsGlobalHidden?: boolean
  /**
   * <p>是否必选</p>
   */
  IsRequired?: boolean
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <p>OneOf类型的参数</p>
   */
  OneOf?: Array<RequestParam>
  /**
   * <p>子参数,ParamType 是OBJECT 或 ARRAY&lt;&gt;类型有用</p>
   */
  SubParams?: Array<RequestParam>
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>PARAM_TYPE_STRING</td><td>0</td><td>字符串</td></tr><tr><td>PARAM_TYPE_INT</td><td>1</td><td>整数</td></tr><tr><td>PARAM_TYPE_FLOAT</td><td>2</td><td>浮点数</td></tr><tr><td>PARAM_TYPE_BOOL</td><td>3</td><td>布尔值</td></tr><tr><td>PARAM_TYPE_OBJECT</td><td>4</td><td>对象</td></tr><tr><td>PARAM_TYPE_ARRAY_STRING</td><td>5</td><td>字符串数组</td></tr><tr><td>PARAM_TYPE_ARRAY_INT</td><td>6</td><td>整数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_FLOAT</td><td>7</td><td>浮点数数组</td></tr><tr><td>PARAM_TYPE_ARRAY_BOOL</td><td>8</td><td>布尔值数组</td></tr><tr><td>PARAM_TYPE_ARRAY_OBJECT</td><td>9</td><td>对象数组</td></tr><tr><td>PARAM_TYPE_ARRAY_ARRAY</td><td>20</td><td>数组嵌套</td></tr><tr><td>PARAM_TYPE_NULL</td><td>99</td><td>空值</td></tr><tr><td>PARAM_TYPE_UNSPECIFIED</td><td>100</td><td>未指定类型，用于OneOf和AnyOf场景</td></tr></tbody></table>
   */
  Type?: number
  /**
   * <p>默认值配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValueConfig?: ParamValueConfig
}

/**
 * 单次对话失败信息
 */
export interface ConversationRecordErrorInfo {
  /**
   * <p>对话失败错误码</p>
   */
  Code?: string
  /**
   * <p>对话失败错误信息</p>
   */
  Message?: string
}

/**
 * DescribeUsageSummaryList请求参数结构体
 */
export interface DescribeUsageSummaryListRequest {
  /**
   * <p>资源类型，限定为 MODEL / PLUGIN / PLATFORM</p><table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>RESOURCE_TYPE_UNSPECIFIED</td><td>0</td><td></td></tr><tr><td>RESOURCE_TYPE_MODEL</td><td>1</td><td>模型用量</td></tr><tr><td>RESOURCE_TYPE_PLUGIN</td><td>2</td><td>插件用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_PLATFORM（预留，暂不支持）</td><td>3</td><td>平台功能用量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_MODEL_CONCURRENCY</td><td>4</td><td>模型并发超限（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_KB_CAPACITY</td><td>5</td><td>知识库容量（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_USAGE_SUMMARY</td><td>6</td><td>用量汇总（预留，暂不支持）</td></tr><tr><td>RESOURCE_TYPE_RESOURCE_CONSUME</td><td>7</td><td>资源消耗（计费明细）（预留，暂不支持）</td></tr></tbody></table>
   */
  ResourceType: number
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：企业视图 / 空间视图 / 应用视图</p>
   */
  ViewScope: ViewScope
  /**
   * <p>扩展过滤（resource_type=MODEL）。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：model_name（模型名）、user_id（用户ID）、space_id（空间ID）、resource_id/source_id（来源ID）、metric_source_type（METRIC_SOURCE_TYPE_* 枚举名或整数）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>空间 ID，空间或应用视图必传；服务端据登录态校验空间权限</p>
   */
  SpaceId?: string
}

/**
 * Agent发布项目详情
 */
export interface AgentRelease {
  /**
   * <p>名称</p>
   */
  ItemName?: string
  /**
   * <p>更新时间, unix 秒时间戳 (s)</p>
   */
  UpdateTime?: string
  /**
   * <p>动作描述</p>
   */
  ActionDescription?: string
  /**
   * <p>变更为 测试</p>
   */
  ReleaseMessage?: string
}

/**
 * Agent 工具输入参数定义
 */
export interface AgentToolInputParameter {
  /**
   * <p>工具名称</p>
   */
  Name?: string
  /**
   * <p>工具描述</p>
   */
  Description?: string
  /**
   * <p>工具参数类型</p><p>枚举值：</p><ul><li>0： STRING</li><li>1： INT</li><li>2： FLOAT</li><li>3： BOOL</li><li>4： OBJECT</li><li>5： ARRAY_STRING</li><li>6： ARRAY_INT</li><li>7： ARRAY_FLOAT</li><li>8： ARRAY_BOOL</li><li>9： ARRAY_OBJECT</li><li>20： ARRAY_ARRAY</li><li>99： NULL</li></ul>
   */
  Type?: number
  /**
   * <p>是否必填</p>
   */
  IsRequired?: boolean
  /**
   * <p>子参数，仅 OBJECT 或 ARRAY&lt;&gt; 类型时使用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubParameterList?: Array<AgentToolInputParameter>
  /**
   * <p>模式下是否对模型隐藏</p>
   */
  IsHidden?: boolean
  /**
   * <p>OneOf类型的参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OneOfList?: Array<AgentToolInputParameter>
  /**
   * <p>AnyOf类型的参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnyOfList?: Array<AgentToolInputParameter>
  /**
   * <p>参数取值来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: AgentInput
}

/**
 * 知识库操作权限信息
 */
export interface KBPermission {
  /**
   * <p>是否可删除</p>
   */
  CanDelete?: boolean
  /**
   * <p>是否可编辑</p>
   */
  CanEdit?: boolean
  /**
   * <p>能否被共享</p>
   */
  CanShare?: boolean
  /**
   * <p>是否可查看</p>
   */
  CanView?: boolean
}

/**
 * RunAppTriggerNow返回参数结构体
 */
export interface RunAppTriggerNowResponse {
  /**
   * <p>应用触发器实例ID</p>
   */
  InstanceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConflictQA请求参数结构体
 */
export interface DescribeConflictQARequest {
  /**
   * <p>冲突组 ID</p>
   */
  ConflictGroupId: string
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * DescribeSkillDetail返回参数结构体
 */
export interface DescribeSkillDetailResponse {
  /**
   * <p>skill详情</p>
   */
  SkillDetail?: SkillDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 回调配置
 */
export interface CallbackConfig {
  /**
   * <p>回调AESKey</p>
   */
  CallbackAesKey?: string
  /**
   * <p>回调Token</p>
   */
  CallbackToken?: string
  /**
   * <p>回调URL</p>
   */
  CallbackUrl?: string
}

/**
 * DeleteAppTrigger请求参数结构体
 */
export interface DeleteAppTriggerRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * QA 操作权限信息
 */
export interface QAPermission {
  /**
   * <p>是否可校验（采纳/不采纳）</p>
   */
  CanAccept?: boolean
  /**
   * <p>是否可删除</p>
   */
  CanDelete?: boolean
  /**
   * <p>是否可编辑</p>
   */
  CanEdit?: boolean
}

/**
 * CreateQAGenerationTask返回参数结构体
 */
export interface CreateQAGenerationTaskResponse {
  /**
   * <p>任务 ID 列表</p>
   */
  TaskIdList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyApp返回参数结构体
 */
export interface ModifyAppResponse {
  /**
   * <p>app_id</p>
   */
  AppId?: string
  /**
   * <p>更新时间 (Unix时间戳,秒级)</p>
   */
  UpdateTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分类可修改字段集合（配合 update_mask 使用）
 */
export interface CategoryModifyFields {
  /**
   * <p>分类名</p>
   */
  Name?: string
}

/**
 * 通用操作结果项
 */
export interface OperationResult {
  /**
   * 资源 ID
   */
  Id?: string
  /**
   * 失败原因（succeeded=false 时填充）
   */
  Reason?: string
  /**
   * 是否成功
   */
  Succeeded?: boolean
}

/**
 * OnceSchedule
 */
export interface OnceSchedule {
  /**
   * 触发时间
   */
  FireTime?: string
}

/**
 * SaveWorkflowToolNodeOutput返回参数结构体
 */
export interface SaveWorkflowToolNodeOutputResponse {
  /**
   * <p>状态码</p><p>枚举值：</p><ul><li>0： 成功</li><li>1000： 失败</li></ul>
   */
  Code?: number
  /**
   * <p>错误描述</p>
   */
  Msg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * QA 查询条件
 */
export interface QAQuery {
  /**
   * <p>查询关键词（模糊搜索）</p>
   */
  Query?: string
  /**
   * <p>查询范围（query 作用的字段）：1=问题，2=标签或标签值，3=答案；支持多选，缺省时无效</p>
   */
  QueryScopeList?: Array<number | bigint>
}

/**
 * UnfavoriteSkill返回参数结构体
 */
export interface UnfavoriteSkillResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多模态问答模型配置
 */
export interface MultiModalQAModel {
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * CreateSpace请求参数结构体
 */
export interface CreateSpaceRequest {
  /**
   * 工作空间名称,长度最大30个字符
   */
  Name?: string
  /**
   * 空间描述，长度最大150个字符
   */
  Description?: string
}

/**
 * 对应 MCP 协议 _meta.ui，定义 MCP Apps 工具的交互界面元信息（本期仅消费 resourceUri，visibility）
 */
export interface MCPToolUIMeta {
  /**
   * <p>关联的 UI 资源 URI，ui:// scheme，格式为 ui://&lt;插件标识&gt;/&lt;资源名&gt;-&lt;版本&gt;。该字段是 MCP Apps 交互式界面的入口，非空时表示工具支持 Apps（&quot;文本 + 交互式界面&quot;展示），为空则为纯文本工具。由工具同步结果自动识别填充，不支持手工编辑。</p>
   */
  ResourceUri?: string
  /**
   * <p>工具的调用方可见性声明，取值范围：model（模型可调用）、app（应用界面可调用），可多选，如 [&quot;model&quot;,&quot;app&quot;]。与 ResourceUri 相互独立（SEP-1865），可单独存在，例如纯后端 app-only 工具为 [&quot;app&quot;]。当 ResourceUri 非空且本字段缺省时，按规范归一化为 [&quot;model&quot;,&quot;app&quot;]；存量非 Apps 工具保持为空。</p><p>枚举值：</p><ul><li>model： 支持model</li><li>app： 支持app</li></ul>
   */
  Visibility?: Array<string>
}

/**
 * ModifyDoc返回参数结构体
 */
export interface ModifyDocResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 检索过滤
 */
export interface SearchFilter {
  /**
   * 检索过滤类型<table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SEARCH_FILTER_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SEARCH_FILTER_TYPE_CUSTOMER_LABEL_VALUE</td><td>1</td><td>用户自定义标签值</td></tr><tr><td>SEARCH_FILTER_TYPE_CUSTOMER_LABEL_VALUE_ID</td><td>2</td><td>用户自定义标签值ID</td></tr><tr><td>SEARCH_FILTER_TYPE_DOC_ID</td><td>3</td><td>指定文档 ID 检索</td></tr><tr><td>SEARCH_FILTER_TYPE_DOC_CATEGORY_ID</td><td>4</td><td>指定文档分类 ID 检索</td></tr><tr><td>SEARCH_FILTER_TYPE_DB_TABLE_ID</td><td>5</td><td>指定数据库表 ID 检索</td></tr><tr><td>SEARCH_FILTER_TYPE_KB_SCHEMA_ID</td><td>6</td><td>指定知识库 schema ID</td></tr></table>
   */
  FilterType?: number
  /**
   * 过滤值列表，根据SearchFilterType取值1：传自定义标签值；2：传自定义标签值ID；3：传文档ID；4：传分类ID
   */
  FilterValueList?: Array<string>
  /**
   * 用户自定义标签 ID
   */
  LabelId?: string
  /**
   * 逻辑运算符：AND 或 OR<table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>LOGIC_OPR_NOOP</td><td>0</td><td></td></tr><tr><td>LOGIC_OPR_AND</td><td>1</td><td></td></tr><tr><td>LOGIC_OPR_OR</td><td>2</td><td></td></tr></table>
   */
  LogicOp?: number
  /**
   * 嵌套检索过滤
   */
  SearchFilterList?: Array<SearchFilter>
}

/**
 * DescribeCategoryList请求参数结构体
 */
export interface DescribeCategoryListRequest {
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>过滤条件（多个 Filter 之间为 AND 关系，同一 Filter 的多个 Values 为 OR 关系）：CategoryType-分类类型,枚举值,精确匹配(CATEGORY_TYPE_DOC=1/CATEGORY_TYPE_QA=2); ParentCategoryId-父分类ID,精确匹配</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>分页页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认 10，最大 100</p>
   */
  PageSize?: number
  /**
   * <p>关键词搜索</p>
   */
  Query?: string
  /**
   * <p>开关配置</p>
   */
  SummaryListSwitch?: SummaryListSwitch
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * FieldMask
 */
export interface FieldMask {
  /**
   * <p>参数名称</p><p>参数格式：需要获取的指定字段路径</p>
   */
  Paths?: Array<string>
}

/**
 * 知识库子状态信息
 */
export interface KBShareStatus {
  /**
   * <p>审批Id</p>
   */
  ApprovalId?: string
  /**
   * <p>审批/共享状态：1=PENDING 审批中，2=REJECTED 已驳回， 3=APPROVED 同意, 4=CANCELLED 已取消</p>
   */
  SubStatusList?: Array<number | bigint>
}

/**
 * AppTriggerWebhookParamSchemaConfig
 */
export interface AppTriggerWebhookParamSchemaConfig {
  /**
   * <p>触发器API参数列表</p>
   */
  SchemaList?: Array<AppTriggerParamSchema>
}

/**
 * Message 消息信息
 */
export interface ConversationMessage {
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>额外信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo: ConversationMessageExtraInfo
  /**
   * <p>消息图标</p>
   */
  Icon: string
  /**
   * <p>消息 ID</p>
   */
  MessageId: string
  /**
   * <p>消息名称</p>
   */
  Name: string
  /**
   * <p>记录 ID</p>
   */
  RecordId: string
  /**
   * <p>消息角色</p>
   */
  Role: string
  /**
   * <p>消息状态，pending:待执行，processing:处理中，success:已完成，failed:处理失败，stop:已取消</p>
   */
  Status: string
  /**
   * <p>状态描述</p>
   */
  StatusDesc: string
  /**
   * <p>消息标题</p>
   */
  Title: string
  /**
   * <p>消息内容列表</p>
   */
  ContentList?: Array<ConversationContent>
  /**
   * <p>消息内容列表</p>
   */
  Contents?: Array<ConversationContent>
  /**
   * <p>类型</p>
   */
  Type?: string
}

/**
 * FavoritePromptTemplate返回参数结构体
 */
export interface FavoritePromptTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopWorkflowRunList返回参数结构体
 */
export interface StopWorkflowRunListResponse {
  /**
   * <p>停止成功的运行实例ID列表</p>
   */
  SuccessIdList?: Array<string>
  /**
   * <p>停止失败的运行实例ID列表</p>
   */
  FailedIdList?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCategory返回参数结构体
 */
export interface CreateCategoryResponse {
  /**
   * <p>创建成功的分类 ID</p>
   */
  CategoryId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeNodeBatchRun请求参数结构体
 */
export interface DescribeNodeBatchRunRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>索引号</p>
   */
  Index?: number
  /**
   * <p>工作流节点ID</p>
   */
  NodeId?: string
  /**
   * <p>子工作流所属节点</p><p>node_id_a.node_id_b[1]</p>
   */
  SubWorkflowNodePath?: string
  /**
   * <p>工作流运行ID</p>
   */
  WorkflowRunId?: string
}

/**
 * 企微机器人渠道配置
 */
export interface WecomRobotChannelConfig {
  /**
   * <p>回调接入配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Callback?: WecomRobotCallbackAccess
  /**
   * <p>WebSocket长连接配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Websocket?: WecomRobotWebsocketAccess
}

/**
 * ImportDocList请求参数结构体
 */
export interface ImportDocListRequest {
  /**
   * <p>待导入文档列表（数量：1~20）</p>
   */
  DocList: Array<DocImportSpec>
  /**
   * <p>知识库 ID</p>
   */
  KbId: string
}

/**
 * DescribeConsumptionDetailList请求参数结构体
 */
export interface DescribeConsumptionDetailListRequest {
  /**
   * <p>查询时间范围（Unix 秒）</p>
   */
  TimeRange: TimeRange
  /**
   * <p>视图范围：企业视图 / 空间视图</p>
   */
  ViewScope: ViewScope
  /**
   * <p>扩展过滤。Filter 组合规则：多项 AND，同项 value_list OR。支持 Name：metric_source_type（METRIC_SOURCE_TYPE_* 或整数）、source_ids（多选来源ID）、resource_id/source_id（单选来源ID，source_ids 未传时生效）、space_id、user_id</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>页码，从 0 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，最大 100</p>
   */
  PageSize?: number
}

/**
 * 计费套餐包用量信息
 */
export interface ResourcePackageInfo {
  /**
   * <p>套餐类型</p><p>枚举值：</p><ul><li>1： 免费版</li><li>2： 专业版</li><li>3： 企业版</li></ul>
   */
  PackageType?: number
  /**
   * <p>资源包总量</p>
   */
  ResourceTotal?: number
  /**
   * <p>资源包用量</p>
   */
  ResourceUsage?: number
  /**
   * <p>知识库容量</p>
   */
  KnowledgeCapacity?: number
  /**
   * <p>知识库用量</p>
   */
  KnowledgeUsage?: number
  /**
   * <p>资源包状态</p><p>枚举值：</p><ul><li>1： 正常</li><li>3： 已到期</li><li>4： 即将到期</li></ul>
   */
  ResourceStatus?: number
  /**
   * <p>云盘容量</p><p>单位：GB</p>
   */
  CloudDiskCapacity?: number
  /**
   * <p>云盘用量</p><p>单位：GB</p>
   */
  CloudDiskUsage?: number
}

/**
 * DescribeVariableList请求参数结构体
 */
export interface DescribeVariableListRequest {
  /**
   * 应用ID
   */
  AppId: string
  /**
   * 过滤条件(支持: VariableIdList-变量ID列表, VariableType-变量类型)
   */
  FilterList?: Array<Filter>
  /**
   * 模块类型。枚举值: 1:环境参数, 2:应用参数, 3:系统参数, -1:所有参数
   */
  ModuleType?: number
  /**
   * 是否需要内部变量
   */
  NeedInternalVariable?: boolean
  /**
   * 页码(从0开始)
   */
  PageNumber?: number
  /**
   * 每页数量(最大值:100)
   */
  PageSize?: number
  /**
   * 查询关键词
   */
  Query?: string
}

/**
 * 通用操作人信息
 */
export interface Operator {
  /**
   * 用户 ID
   */
  UserId?: string
  /**
   * 用户姓名
   */
  UserName?: string
}

/**
 * ExportQA返回参数结构体
 */
export interface ExportQAResponse {
  /**
   * <p>导出任务 ID（通过 DescribeAsyncTaskStatus 查询完成状态）</p>
   */
  ExportTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePromptTemplate请求参数结构体
 */
export interface DescribePromptTemplateRequest {
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * DescribeConversationMessageList返回参数结构体
 */
export interface DescribeConversationMessageListResponse {
  /**
   * <p>第一个记录 ID</p>
   */
  FirstRecordId?: string
  /**
   * <p>更新消息方向是否还有更多</p>
   */
  HasMoreAfter?: boolean
  /**
   * <p>更早消息方向是否还有更多</p>
   */
  HasMoreBefore?: boolean
  /**
   * <p>最后一个记录 ID</p>
   */
  LastRecordId?: string
  /**
   * <p>消息列表</p>
   */
  MessageList?: Array<ConversationMessage>
  /**
   * <p>消息列表</p>
   * @deprecated
   */
  Messages?: Array<ConversationMessage>
  /**
   * <p>单次对话记录统计列表，与 message_list 通过 record_id / related_record_id 关联</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordSummaryList?: Array<ConversationRecordSummary>
  /**
   * <p>最近一次重置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResetInfo?: ConversationResetInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AppToolConfig
 */
export interface AppToolConfig {
  /**
   * <p>输入参数</p>
   */
  Inputs?: Array<RequestParam>
  /**
   * <p>输出参数</p>
   */
  Outputs?: Array<ResponseParam>
}

/**
 * 插件调用明细
 */
export interface PluginUsageDetail {
  /**
   * <p>连接器与工具名称</p>
   */
  PluginName?: string
  /**
   * <p>插件单次调用计量：TOKEN 总量用 total_tokens（兼容空 Label），输入/输出用 input/output；其余消耗量按 Unit 区分，PU 的 Label 为 total_pu</p>
   */
  ResourceConsumptionList?: Array<ResourceConsumption>
  /**
   * <p>工具名称</p>
   */
  ToolName?: string
}

/**
 * DescribeReleaseSummary请求参数结构体
 */
export interface DescribeReleaseSummaryRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * release_id
   */
  ReleaseId: string
}

/**
 * 工作流配置
 */
export interface AppWorkflowConfig {
  /**
   * 是否使用PDL
   */
  EnablePDL: boolean
}

/**
 * AgentTask 智能体任务信息
 */
export interface ConversationAgentTask {
  /**
   * <p>任务内容</p>
   */
  Content: string
  /**
   * <p>任务序号</p>
   */
  Index: string
  /**
   * <p>任务状态，pending:待执行，processing:处理中，success:已完成，failed:处理失败，stop:已取消</p>
   */
  Status: string
}

/**
 * CheckLabel返回参数结构体
 */
export interface CheckLabelResponse {
  /**
   * <p>校验结果列表</p>
   */
  CheckList?: Array<LabelTermCheckResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AppTriggerScheduleStatus
 */
export interface AppTriggerScheduleStatus {
  /**
   * <p>最近一次触发时间</p><p>参数格式：格式为YYYY-MM-DD hh:mm:ss</p>
   */
  LastFireTime?: string
  /**
   * <p>下一次触发时间</p><p>参数格式：格式为YYYY-MM-DD hh:mm:ss</p>
   */
  NextFireTime?: string
  /**
   * <p>触发方式</p>
   */
  PolicySummary?: string
}

/**
 * 通用键值对
 */
export interface KVPair {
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
 * DeleteSkill请求参数结构体
 */
export interface DeleteSkillRequest {
  /**
   * <p>Skill ID，必填</p>
   */
  SkillId: string
  /**
   * <p>空间ID，必填</p>
   */
  SpaceId: string
}

/**
 * DescribePlugin请求参数结构体
 */
export interface DescribePluginRequest {
  /**
   * <p>插件id</p>
   */
  PluginId: string
  /**
   * <p>当前空间id</p>
   */
  SpaceId: string
  /**
   * <p>获取指定字段</p>
   */
  FieldMask?: FieldMask
  /**
   * <p>插件展示场景。不传或取 0 时不限定场景。</p><p>枚举值：</p><ul><li>0：不限定场景</li><li>1：Agent 模式</li><li>2：工作流</li><li>3：智能工作台</li></ul>
   */
  Module?: number
}

/**
 * BatchRunSummary
 */
export interface BatchRunSummary {
  /**
   * 	失败数量
   */
  FailedCount?: number
  /**
   * 	成功数量
   */
  SuccessCount?: number
  /**
   * 总批次
   */
  TotalCount?: number
  /**
   * 失败的下标
   */
  FailedIndexList?: Array<number | bigint>
  /**
   * 	上一轮完成的批次
   */
  JustCompletedIndexList?: Array<number | bigint>
  /**
   * 运行中的下标
   */
  RunningIndexList?: Array<number | bigint>
  /**
   * 成功的下标
   */
  SuccessIndexList?: Array<number | bigint>
}

/**
 * 渠道信息
 */
export interface Channel {
  /**
   * <p>渠道ID</p>
   */
  ChannelId?: string
  /**
   * <p>渠道状态（仅B端）：1-未发布，2-运行中，3-已下线（与ConnectStatus互斥）</p>
   */
  ChannelStatus?: number
  /**
   * <p>连接状态（仅C端）：1-初始，2-连接成功，3-连接失败（与ChannelStatus互斥）</p>
   */
  ConnectStatus?: number
  /**
   * <p>创建时间（Unix秒）</p>
   */
  CreateTime?: string
  /**
   * <p>渠道规格</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Spec?: ChannelSpec
  /**
   * <p>更新时间（Unix秒）</p>
   */
  UpdateTime?: string
  /**
   * <p>最后更新人</p>
   */
  Updater?: string
}

/**
 * PortalShareConfig
 */
export interface PortalShareConfig {
  /**
   * <p>企业共享开关</p>
   */
  Enabled?: boolean
}

/**
 * PluginUserState
 */
export interface PluginUserState {
  /**
   * 是否已收藏该插件
   */
  IsFavorite?: boolean
  /**
   * 是否在插件白名单内
   */
  IsInWhiteList?: boolean
  /**
   * <p>白名单类型，用于表示当前用户是否可直接使用该插件。</p><p>枚举值：</p><ul><li>0：非白名单插件，全量开放</li><li>1：当前用户在白名单内</li><li>2：当前用户不在白名单内，需提交申请</li></ul>
   */
  WhiteListType?: number
}

/**
 * 文档生命周期信息
 */
export interface DocLifecycle {
  /**
   * <p>创建时间（Unix 秒）</p>
   */
  CreateTime?: string
  /**
   * <p>过期策略（有效时间与超过有效时间后的行为）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationPolicy?: ExpirationPolicy
  /**
   * <p>文档状态：1=解析中，2=解析失败，3=导入失败，4=审核中，5=审核失败，6=学习中，7=学习失败，8=导入完成，9=已过期，10=超量失效，11=超量失效恢复中，12=重命名审核失败，13=重命名申诉失败，14=人工申诉中，15=人工申诉失败<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>DOC_STATUS_UNKNOWN</td><td>0</td><td></td></tr><tr><td>DOC_STATUS_PARSING</td><td>1</td><td>解析中</td></tr><tr><td>DOC_STATUS_PARSE_FAIL</td><td>2</td><td>解析失败</td></tr><tr><td>DOC_STATUS_IMPORT_FAIL</td><td>3</td><td>导入失败</td></tr><tr><td>DOC_STATUS_AUDITING</td><td>4</td><td>审核中</td></tr><tr><td>DOC_STATUS_AUDIT_FAIL</td><td>5</td><td>审核失败</td></tr><tr><td>DOC_STATUS_LEARNING</td><td>6</td><td>学习中</td></tr><tr><td>DOC_STATUS_LEARN_FAIL</td><td>7</td><td>学习失败</td></tr><tr><td>DOC_STATUS_IMPORTED</td><td>8</td><td>导入完成</td></tr><tr><td>DOC_STATUS_EXPIRED</td><td>9</td><td>已过期</td></tr><tr><td>DOC_STATUS_QUOTA_INVALID</td><td>10</td><td>超量失效</td></tr><tr><td>DOC_STATUS_QUOTA_RECOVERING</td><td>11</td><td>超量失效恢复中</td></tr><tr><td>DOC_STATUS_RENAME_AUDIT_FAIL</td><td>12</td><td>重命名审核失败</td></tr><tr><td>DOC_STATUS_RENAME_APPEAL_FAIL</td><td>13</td><td>重命名申诉失败</td></tr><tr><td>DOC_STATUS_MANUAL_APPEALING</td><td>14</td><td>人工申诉中</td></tr><tr><td>DOC_STATUS_MANUAL_APPEAL_FAIL</td><td>15</td><td>人工申诉失败</td></tr></tbody></table></p>
   */
  Status?: number
  /**
   * <p>状态描述</p>
   */
  StatusDesc?: string
  /**
   * <p>状态附加信息</p>
   */
  StatusMessage?: string
  /**
   * <p>更新时间（Unix 秒）</p>
   */
  UpdateTime?: string
}

/**
 * 多模态理解模型配置
 */
export interface MultiModalUnderstandingModel {
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
}

/**
 * DescribeAppTrigger请求参数结构体
 */
export interface DescribeAppTriggerRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>应用触发器ID</p>
   */
  TriggerId?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * 工作流运行实例状态信息
 */
export interface WorkflowRunResult {
  /**
   * 运行状态。1: 排队中；2: 运行中；3: 运行成功；4: 运行失败； 5: 已取消
   */
  Status?: number
  /**
   * 错误信息
   */
  FailMessage?: string
  /**
   * 消耗的token总数
   */
  TotalTokens?: number
}

/**
 * PluginOperation
 */
export interface PluginOperation {
  /**
   * 是否允许外部调用
   */
  AllowExternalAccess?: boolean
  /**
   * <p>计费类型。</p><p>枚举值：</p><ul><li>0：免费</li><li>1：公测</li><li>2：官方收费</li></ul>
   */
  BillingType?: number
  /**
   * 插件分类标识
   */
  CategoryKey?: string
  /**
   * 插件概述
   */
  Introduction?: string
  /**
   * 是否精选
   */
  IsRecommended?: boolean
}

/**
 * CorpShareConfig
 */
export interface CorpShareConfig {
  /**
   * <p>企业共享开关</p>
   */
  Enabled?: boolean
  /**
   * <p>共享范围类型，1：企业全员，2：指定账户，3：指定空间</p>
   */
  ShareScope?: number
  /**
   * <p>企业共享应用标签</p>
   */
  TagIdList?: Array<string>
  /**
   * <p>共享范围信息(用户时StrId为uin,Name为用户名称;空间时StrId为空间ID,Name为空间名称)</p>
   */
  ShareScopeList?: Array<Identity>
}

/**
 * 应用摘要 - 列表查询返回的应用信息
 */
export interface AppSummary {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>应用模式。枚举值: 1:标准模式, 2:Agent模式, 3:单工作流模式, 4:ClawAgent模式</p>
   */
  AppMode: number
  /**
   * <p>应用头像</p>
   */
  Avatar: string
  /**
   * <p>应用名称</p>
   */
  Name: string
  /**
   * <p>操作信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperationInfo: AppOperation
  /**
   * <p>状态信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: AppStatusInfo
  /**
   * <p>子状态信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubStatus: AppSubStatusInfo
  /**
   * <p>资源操作权限</p>
   */
  PermissionIdList?: Array<string>
  /**
   * <p>应用描述信息</p>
   */
  Description?: string
}

/**
 * AppTriggerSummary
 */
export interface AppTriggerSummary {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_PROMPT</td><td>1</td><td>指令执行</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_WORKFLOW</td><td>2</td><td>工作流执行</td></tr></tbody></table>
   */
  ExecuteType?: number
  /**
   * <p>失败次数</p>
   */
  FailedCount?: string
  /**
   * <p>最近一次会话id</p>
   */
  LastSessionId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table><p>取值范围：[0, 2]</p>
   */
  Scope?: number
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_STATUS_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_STATUS_ENABLED</td><td>1</td><td>启用</td></tr><tr><td>APP_TRIGGER_STATUS_PAUSED</td><td>2</td><td>暂停</td></tr><tr><td>APP_TRIGGER_STATUS_DELETED</td><td>3</td><td>已删除</td></tr></tbody></table>
   */
  Status?: number
  /**
   * <p>成功次数</p>
   */
  SuccessCount?: string
  /**
   * <p>触发器id</p>
   */
  TriggerId?: string
  /**
   * <p>触发器名称</p>
   */
  TriggerName?: string
  /**
   * <p>触发器执行状态</p>
   */
  TriggerStatus?: TriggerStatus
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_TYPE_SCHEDULED</td><td>1</td><td>定时触发</td></tr><tr><td>APP_TRIGGER_TYPE_WEBHOOK</td><td>2</td><td>Webhook 触发</td></tr></tbody></table>
   */
  TriggerType?: number
  /**
   * <p>未读日志的数量</p>
   */
  UnreadRunLogCount?: string
  /**
   * <p>访客ID</p>
   */
  UserId?: string
  /**
   * Webhook 来源。0：未指定，兼容通用 Webhook；1：工蜂；2：TAPD。
   */
  WebhookProvider?: number
}

/**
 * Workspace 工作空间信息
 */
export interface ConversationWorkspace {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * <p>存储类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageType?: string
}

/**
 * 同一 SkillRefType 下的引用分组（含总数 + 引用详情列表）。 total_count 始终以未过滤的原始总量为准；reference_summary_list 受二次鉴权开关影响。
 */
export interface SkillReferenceGroup {
  /**
   * <p>该类型下的引用详情列表</p>
   */
  ReferenceSummaryList?: Array<SkillReferenceSummary>
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SKILL_REF_UNKNOWN</td><td>0</td><td>占位</td></tr><tr><td>SKILL_REF_OPENCLAW</td><td>1</td><td>openclaw</td></tr><tr><td>SKILL_REF_AGENT</td><td>2</td><td>agent</td></tr><tr><td>SKILL_REF_CORP_ASSISTANT</td><td>3</td><td>企业助手</td></tr></tbody></table>
   */
  ReferenceType?: number
  /**
   * <p>该类型下的引用总数</p>
   */
  TotalCount?: number
}

/**
 * 提示词模板标签
 */
export interface PromptTemplateLabel {
  /**
   * 标签内容
   */
  Content?: string
  /**
   * 标签ID
   */
  PromptTemplateLabelId?: string
  /**
   * 标签类型。1-系统标签, 2-自定义标签
   */
  PromptTemplateLabelType?: number
}

/**
 * DeleteSpace返回参数结构体
 */
export interface DeleteSpaceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAppTriggerInstance请求参数结构体
 */
export interface DescribeAppTriggerInstanceRequest {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>触发器运行实例ID</p>
   */
  InstanceId?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * 应用密钥信息
 */
export interface AppSecretInfo {
  /**
   * 应用密钥
   */
  AppKey: string
  /**
   * 创建时间
   */
  CreateTime: string
}

/**
 * Agent 详情
 */
export interface AgentDetail {
  /**
   * <p>Agent ID</p>
   */
  AgentId?: string
  /**
   * <p>Agent基本配置</p>
   */
  Profile?: AgentProfile
  /**
   * <p>系统提示词</p>
   */
  Instructions?: string
  /**
   * <p>模型信息</p>
   */
  Model?: AgentModelConfig
  /**
   * <p>工具详情</p>
   */
  ToolList?: Array<AgentTool>
  /**
   * <p>插件配置</p>
   */
  PluginList?: Array<AgentPlugin>
  /**
   * <p>技能详情</p>
   */
  SkillList?: Array<AgentSkill>
  /**
   * <p>高级配置</p>
   */
  AdvancedConfig?: AgentAdvancedConfig
  /**
   * <p>调用方执行的 Function Tool 列表</p><p>入参限制：仅在 C 端用户态 Agent 场景可用，B 端配置态 Agent 忽略该字段与</p>
   */
  ExternalToolList?: Array<AgentExternalToolConfig>
  /**
   * <p>子 Agent 执行来源</p><p>枚举值：</p><ul><li>0： 应用内子 Agent</li><li>1： 引用已发布的应用</li></ul>
   */
  ProviderType?: number
  /**
   * <p>引用应用的ID</p>
   */
  ReferenceAppId?: string
  /**
   * <p>引用应用状态，ProviderType=1 时有效</p><p>枚举值：</p><ul><li>0： 来源应用可用</li><li>1： 来源应用不可用</li><li>2： 无权限</li><li>3： 嵌套引用: 来源应用线上生效配置中已含应用类子 Agent</li></ul>
   */
  ReferenceAppStatus?: number
  /**
   * <p>引用应用详情，ProviderType=1 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReferenceApp?: ReferenceAppDetail
  /**
   * <p>内置工具列表</p>
   */
  BuiltinToolList?: Array<AgentBuiltinTool>
}

/**
 * 应用标识
 */
export interface AppIdentity {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>应用名称</p>
   */
  AppName?: string
  /**
   * <p>应用模式</p><p>枚举值：</p><ul><li>1： 标准模式</li><li>2： agent模式</li><li>3： 单工作流模式</li><li>4： ClawAgent模式</li></ul>
   */
  AppMode?: number
}

/**
 * QA 元信息
 */
export interface QAMetadata {
  /**
   * <p>答案</p>
   */
  Answer?: string
  /**
   * <p>问答字符数</p>
   */
  QaCharCount?: string
  /**
   * <p>问答大小（字节，含相似问）</p>
   */
  QaSize?: string
  /**
   * <p>问题</p>
   */
  Question?: string
  /**
   * <p>元数据引用字段名列表（用于显示问答哪些分类和属性被设置为元数据）</p>
   */
  RefFieldNameList?: Array<string>
}

/**
 * GraphRAG 配置
 */
export interface GraphRAG {
  /**
   * 是否启用
   */
  Enabled?: boolean
}

/**
 * ModifyQA返回参数结构体
 */
export interface ModifyQAResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateApp请求参数结构体
 */
export interface CreateAppRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>应用模式。枚举值: 1:标准模式, 2:Agent模式, 3:单工作流模式, 4:ClawAgent模式</p>
   */
  AppMode?: number
  /**
   * <p>应用头像</p>
   */
  Avatar?: string
  /**
   * <p>应用描述</p>
   */
  Description?: string
  /**
   * <p>应用名称</p>
   */
  Name?: string
}

/**
 * DeleteApp返回参数结构体
 */
export interface DeleteAppResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAppTrigger请求参数结构体
 */
export interface CreateAppTriggerRequest {
  /**
   * <p>Agent ID，scope=USER 时可选。</p>
   */
  AgentId?: string
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>应用触发器执行配置</p>
   */
  ExecuteConfig?: ExecuteConfig
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_PROMPT</td><td>1</td><td>指令执行</td></tr><tr><td>APP_TRIGGER_EXECUTE_TYPE_WORKFLOW</td><td>2</td><td>工作流执行</td></tr></tbody></table>
   */
  ExecuteType?: number
  /**
   * <p>第三方推送配置</p>
   */
  PushConfig?: TimerPushConfig
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>触发器配置</p>
   */
  TriggerConfig?: TriggerConfig
  /**
   * <p>触发器名字</p>
   */
  TriggerName?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_TYPE_SCHEDULED</td><td>1</td><td>定时触发</td></tr><tr><td>APP_TRIGGER_TYPE_WEBHOOK</td><td>2</td><td>Webhook 触发</td></tr></tbody></table>
   */
  TriggerType?: number
  /**
   * <p>访客ID</p>
   */
  UserId?: string
}

/**
 * AppTriggerWebhookStatus
 */
export interface AppTriggerWebhookStatus {
  /**
   * <p>推送Webbook地址</p>
   */
  WebhookUrl?: string
}

/**
 * 连接器知识范围
 */
export interface ConnectorKnowledgeScope {
  /**
   * <p>是否启用知识范围</p>
   */
  Enabled?: boolean
  /**
   * <p>已选资源列表，Enabled 为 true 时至少 1 项</p>
   */
  ResourceList?: Array<ConnectorResource>
}

/**
 * ResumeAppTrigger返回参数结构体
 */
export interface ResumeAppTriggerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Access Key 字段配置
 */
export interface AccessKeyParamConfig {
  /**
   * <p>Access Key 字段类型，1:AccessKeyId，2:AccessKeySecret，3:SessionToken</p>
   */
  FieldType?: number
  /**
   * <p>是否必填</p>
   */
  IsRequired?: boolean
  /**
   * <p>header/query 字段名</p>
   */
  ParamName?: string
  /**
   * <p>AccessKey密钥默认值，允许为空</p>
   */
  ParamValue?: string
}

/**
 * CreatePromptTemplateLabel请求参数结构体
 */
export interface CreatePromptTemplateLabelRequest {
  /**
   * <p>标签内容</p>
   */
  Content: string
}

/**
 * CategoryPermission
 */
export interface CategoryPermission {
  /**
   * <p>当前用户是否可新增子分类</p>
   */
  CanAdd?: boolean
  /**
   * <p>当前用户是否可删除该分类</p>
   */
  CanDelete?: boolean
  /**
   * <p>当前用户是否可编辑该分类</p>
   */
  CanEdit?: boolean
}

/**
 * DeletePromptTemplateLabel请求参数结构体
 */
export interface DeletePromptTemplateLabelRequest {
  /**
   * 标签ID
   */
  PromptTemplateLabelId: string
}

/**
 * 文档任务状态信息
 */
export interface DocTaskStatus {
  /**
   * <p>已完成的历史任务类型列表</p>
   */
  CompletedTaskTypeList?: Array<number | bigint>
  /**
   * <p>正在进行中的任务类型列表</p>
   */
  OngoingTaskTypeList?: Array<number | bigint>
}

/**
 * TAPD Webhook 来源配置。
 */
export interface AppTriggerTAPDWebhookConfig {
  /**
   * <p>监听的 TAPD 事件标识，原值传递，1 至 20 个，如 story::create、bug::update。</p>
   */
  EventList: Array<string>
  /**
   * <p>TAPD 项目 ID，不能为空。</p>
   */
  ProjectId: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
}

/**
 * ResetConversation请求参数结构体
 */
export interface ResetConversationRequest {
  /**
   * <p>会话 ID</p>
   */
  ConversationId: string
  /**
   * <p>会话类型 枚举值: 0-CONVERSATION_TYPE_UNSPECIFIED(未指定；列表查询时表示全部), 1-CONVERSATION_TYPE_VISITOR(访客端体验), 2-CONVERSATION_TYPE_EVALUATION(评测), 5-CONVERSATION_TYPE_API(API 接入), 10-CONVERSATION_TYPE_WORKFLOW(工作流调试), 20-CONVERSATION_TYPE_SHARE(分享链接)</p>
   */
  Type: number
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，应用密钥</p>
   */
  AppKey?: string
  /**
   * <p>子用户Uin</p>
   */
  LoginSubAccountUin?: string
  /**
   * <p>主用户Uin</p>
   */
  LoginUin?: string
  /**
   * <p>Type=CONVERSATION_TYPE_SHARE 时必填，分享码</p>
   */
  ShareCode?: string
  /**
   * <p>Type=CONVERSATION_TYPE_API 时必填，访客ID</p>
   */
  UserId?: string
}

/**
 * TimerScheduleConfig
 */
export interface TimerScheduleConfig {
  /**
   * cron配置
   */
  Cron?: CronSchedule
  /**
   * 每日触发
   */
  Daily?: DailySchedule
  /**
   * 固定间隔
   */
  Interval?: IntervalSchedule
  /**
   * 仅手动
   */
  ManualOnly?: ManualOnlySchedule
  /**
   * 单次
   */
  Once?: OnceSchedule
  /**
   * 
枚举值:
| uint | 描述 |
| --- | --- |
| 0 |  |
| 1 | 仅手动 |
| 2 | 每天 |
| 3 | 每周 |
| 4 | 按间隔 |
| 5 | 一次性 |
| 6 | Cron |
   */
  ScheduleType?: number
  /**
   * 时区
   */
  Timezone?: string
  /**
   * 每周固定时间触发
   */
  Weekly?: WeeklySchedule
}

/**
 * RollbackRelease返回参数结构体
 */
export interface RollbackReleaseResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OAuth2.0授权信息
 */
export interface OAuthConfig {
  /**
   * OAuth服务方授权页url地址
   */
  AuthorizationUrl?: string
  /**
   * 客户端ID
   */
  ClientId?: string
  /**
   * 客户端密钥
   */
  ClientSecret?: string
  /**
   * 请求授权的数据范围
   */
  ScopeList?: Array<string>
  /**
   * 获取access token的url地址
   */
  TokenUrl?: string
}

/**
 * ToolBilling
 */
export interface ToolBilling {
  /**
   * <p>基础计费信息</p>
   */
  BasicBilling?: BasicBilling
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>BILLING_TYPE_FREE</td><td>0</td><td>免费</td></tr><tr><td>BILLING_TYPE_LIMITED_FREE</td><td>1</td><td>限时免费</td></tr><tr><td>BILLING_TYPE_OFFICIAL_PAID</td><td>2</td><td>官方收费</td></tr><tr><td>BILLING_TYPE_OFFICIAL_PAID_OLD_FREE</td><td>3</td><td>官方收费（新/升级用户收费，存量老用户限时免费）</td></tr></tbody></table>
   */
  BillingType?: number
  /**
   * <p>复合类型计费信息</p>
   */
  ComplexBilling?: ComplexBilling
  /**
   * <p>双向计费信息</p>
   */
  DuplexBilling?: DuplexBilling
}

/**
 * BasicBilling
 */
export interface BasicBilling {
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>UNKNOW</td><td>0</td><td></td></tr><tr><td>TOKEN</td><td>1</td><td>按token</td></tr><tr><td>PAGE_COUNT</td><td>2</td><td>按页数</td></tr><tr><td>TIMES</td><td>3</td><td>按次数</td></tr><tr><td>TIMES_THOUSAND</td><td>4</td><td>按千次数</td></tr><tr><td>SECOND</td><td>5</td><td>按时长</td></tr><tr><td>CHARACTER</td><td>6</td><td>按字符数</td></tr><tr><td>CHARACTER_THOUSAND</td><td>7</td><td>按千字符数</td></tr><tr><td>SHEET</td><td>8</td><td>按张</td></tr><tr><td>NUMBER</td><td>9</td><td>按个数</td></tr></tbody></table>
   */
  BillingUnit?: number
  /**
   * <p>现金价格</p><p>单位：元</p>
   */
  CashPrice?: number
  /**
   * <p>PU价格</p><p>单位：pu</p>
   */
  PuPrice?: number
}

/**
 * DescribeApp请求参数结构体
 */
export interface DescribeAppRequest {
  /**
   * <p>应用ID</p>
   */
  AppId: string
  /**
   * <p>应用域: ADP_DOMAIN_DEV(1)=开发域, ADP_DOMAIN_PROD(2)=发布域。枚举值: 1:开发域, 2:生产域</p>
   */
  Domain?: number
  /**
   * <p>字段掩码，指定需要返回的字段(Paths为空则返回所有字段)。Paths枚举值：AppConfig(应用配置), SecretInfo(应用密钥信息), ShareUrlInfo(分享链接信息), SpecialStatusInfo(特殊状态信息), SearchResourceStatus(搜索资源状态), SharedKbList(应用引用的共享知识库列表),CorpShareConfig(企业共享配置), FileVolumeMountList(云盘挂载列表), A2AConfig(A2A启用配置)</p>
   */
  FieldMask?: FieldMask
  /**
   * <p>特殊状态类型(当FieldMask包含SpecialStatusInfo时必填)。枚举值: 1:回滚状态, 2:首次导入状态</p>
   */
  StatusType?: number
}

/**
 * DescribeResourceSummary请求参数结构体
 */
export type DescribeResourceSummaryRequest = null

/**
 * CreatePlugin返回参数结构体
 */
export interface CreatePluginResponse {
  /**
   * <p>插件id</p>
   */
  PluginId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLatestRelease请求参数结构体
 */
export interface DescribeLatestReleaseRequest {
  /**
   * app_id
   */
  AppId: string
}

/**
 * DeleteChannel请求参数结构体
 */
export interface DeleteChannelRequest {
  /**
   * <p>应用业务ID</p>
   */
  AppId: string
  /**
   * <p>渠道业务ID</p>
   */
  ChannelId: string
  /**
   * <p>渠道场景：0-B端场景，1-C端场景</p>
   */
  Scene?: number
}

/**
 * CronSchedule
 */
export interface CronSchedule {
  /**
   * cron表达式
   */
  Expression?: string
}

/**
 * CopyAgentFromApp返回参数结构体
 */
export interface CopyAgentFromAppResponse {
  /**
   * <p>主 Agent Id</p>
   */
  ParentAgentId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyQAList返回参数结构体
 */
export interface ModifyQAListResponse {
  /**
   * <p>批量修改结果</p>
   */
  ResultList?: Array<OperationResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 冲突 QA（冲突组中的单条 QA 快照）
 */
export interface ConflictQA {
  /**
   * <p>答案</p>
   */
  Answer?: string
  /**
   * <p>知识生效作用域：1=停用，2=仅开发域，3=仅发布域，4=全域<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_NONE</td><td>1</td><td>停用</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_DEV</td><td>2</td><td>仅开发域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_RELEASE</td><td>3</td><td>仅发布域</td></tr><tr><td>KNOWLEDGE_EFFECTIVE_DOMAIN_ALL</td><td>4</td><td>全域</td></tr></tbody></table></p>
   */
  EffectiveDomain?: number
  /**
   * <p>关联文档名称</p>
   */
  FileName?: string
  /**
   * <p>关联文档类型</p>
   */
  FileType?: string
  /**
   * <p>QA ID</p>
   */
  QaId?: string
  /**
   * <p>问题</p>
   */
  Question?: string
  /**
   * <p>来源类型：1=文档生成，2=批量导入，3=手动录入<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>QA_SOURCE_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>QA_SOURCE_TYPE_DOC</td><td>1</td><td>文档生成</td></tr><tr><td>QA_SOURCE_TYPE_BATCH_IMPORT</td><td>2</td><td>批量导入</td></tr><tr><td>QA_SOURCE_TYPE_MANUAL</td><td>3</td><td>手动录入</td></tr></tbody></table></p>
   */
  SourceType?: number
  /**
   * <p>更新时间（Unix 秒，用于排序判断新旧）</p>
   */
  UpdateTime?: string
}

/**
 * RetryRelease返回参数结构体
 */
export interface RetryReleaseResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能通话配置
 */
export interface AICallConfig {
  /**
   * 数智人配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  DigitalHuman: DigitalHumanConfig
  /**
   * 启用数智人
   */
  EnableDigitalHuman: boolean
  /**
   * 启用语音通话
   */
  EnableVoiceCall: boolean
  /**
   * 启用语音互动功能
   */
  EnableVoiceInteract: boolean
  /**
   * 音色配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Voice: VoiceConfig
}

/**
 * DescribeNodeBatchRun返回参数结构体
 */
export interface DescribeNodeBatchRunResponse {
  /**
   * <p>错误码</p>
   */
  FailCode?: string
  /**
   * <p>错误描述</p>
   */
  FailMessage?: string
  /**
   * <p>输入参数</p>
   */
  Input?: string
  /**
   * <p>输入参数Cos地址</p>
   */
  InputRef?: string
  /**
   * <p>输出参数</p>
   */
  Output?: string
  /**
   * <p>输出参数Cos地址</p>
   */
  OutputRef?: string
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>NODE_BATCH_RUN_STATUS_UNSPECIFIED</td><td>0</td><td>未定义</td></tr><tr><td>NODE_BATCH_RUN_STATUS_INIT</td><td>1</td><td>初始状态</td></tr><tr><td>NODE_BATCH_RUN_STATUS_RUNNING</td><td>2</td><td>运行中</td></tr><tr><td>NODE_BATCH_RUN_STATUS_SUCCESS</td><td>3</td><td>运行成功</td></tr><tr><td>NODE_BATCH_RUN_STATUS_FAILED</td><td>4</td><td>运行失败</td></tr><tr><td>NODE_BATCH_RUN_STATUS_CANCELED</td><td>5</td><td>已取消</td></tr><tr><td>NODE_BATCH_RUN_STATUS_WAITING_INPUT</td><td>6</td><td>待处理</td></tr></tbody></table>
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyChannel请求参数结构体
 */
export interface ModifyChannelRequest {
  /**
   * <p>应用业务ID</p>
   */
  AppId: string
  /**
   * <p>渠道业务ID</p>
   */
  ChannelId: string
  /**
   * <p>渠道场景：0-B端场景，1-C端场景</p>
   */
  Scene?: number
  /**
   * <p>待更新的渠道规格</p>
   */
  Spec?: ChannelSpec
  /**
   * <p>更新字段掩码,<br>B端(Scene=0)：支持：【spec.description&quot; ,&quot;spec.wecom_robot.callback.wecom_robot_id&quot;】<br>C端(Scene=1)：支持：【&quot;spec.description&quot; , &quot;spec.wecom_robot.websocket.bot_id&quot; ,&quot;spec.wecom_robot.websocket.bot_secret&quot;】</p>
   */
  UpdateMask?: FieldMask
}

/**
 * CreateSkillShare返回参数结构体
 */
export interface CreateSkillShareResponse {
  /**
   * <p>是否走了审批流（false表示无需审批已直接创建共享任务）</p>
   */
  NeedApproval?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表格增强配置
 */
export interface TableEnhancement {
  /**
   * 是否启用
   */
  Enabled?: boolean
}

/**
 * 知识来源信息
 */
export interface KnowledgeSource {
  /**
   * <p>是否为大数据</p>
   */
  IsBigData?: boolean
  /**
   * <p>是否为共享知识库</p>
   */
  IsShared?: boolean
  /**
   * <p>知识库名</p>
   */
  KbName?: string
}

/**
 * Agent摘要信息
 */
export interface AgentSummary {
  /**
   * <p>AgentId</p>
   */
  AgentId?: string
  /**
   * <p>Agent 身份画像</p>
   */
  Profile?: AgentProfile
  /**
   * <p>高级设置;scope=0 时返回</p>
   */
  AdvancedConfig?: AgentAdvancedConfig
  /**
   * <p>子 Agent 执行来源</p><p>枚举值：</p><ul><li>0： 应用内子 Agent</li><li>1： 引用已发布的应用</li></ul>
   */
  ProviderType?: number
  /**
   * <p>引用应用状态，ProviderType=1 时有效</p><p>枚举值：</p><ul><li>0： 来源应用可用</li><li>1： 来源应用不可用</li><li>2： 无权限</li><li>3： 嵌套引用: 来源应用线上生效配置中已含应用类子 Agent</li></ul>
   */
  ReferenceAppStatus?: number
}

/**
 * DeleteAppTrigger返回参数结构体
 */
export interface DeleteAppTriggerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 列表通用过滤条件（多个 Filter 之间为 AND 关系，同一 Filter 的多个 value_list 为 OR 关系；BETWEEN 时 value_list 必须恰好 2 个元素表示闭区间 [start, end]）
 */
export interface Filter {
  /**
   * 过滤字段名
   */
  Name?: string
  /**
   * 操作符，默认 IN（向后兼容）<table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>FILTER_OPERATOR_IN</td><td>0</td><td>属于 value_list（默认值，向后兼容；value_list 不可为空）</td></tr><tr><td>FILTER_OPERATOR_NOT_IN</td><td>1</td><td>不属于 value_list（value_list 不可为空）</td></tr><tr><td>FILTER_OPERATOR_BETWEEN</td><td>2</td><td>之间（闭区间 [start, end]；value_list 必须恰好 2 个元素，允许其一为空表示单边开区间）</td></tr></table>
   */
  Operator?: number
  /**
   * 过滤值数组
   */
  ValueList?: Array<string>
}

/**
 * DescribeResourceSummary返回参数结构体
 */
export interface DescribeResourceSummaryResponse {
  /**
   * <p>计费套餐包用量信息</p>
   */
  ResourcePackage?: ResourcePackageInfo
  /**
   * <p>计费增值包用量信息</p>
   */
  AddOnPackage?: AddOnPackageInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePromptTemplateLabel返回参数结构体
 */
export interface CreatePromptTemplateLabelResponse {
  /**
   * <p>提示词模板标签ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromptTemplateLabelId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * <p>模型提供商基本信息（已弃用，请使用 ModelProviderProfile）</p>
 */
export interface ModelProviderBasic {
  /**
   * <p>模型提供商别名</p>
   */
  Alias?: string
  /**
   * <p>模型提供商名称</p>
   */
  Name?: string
  /**
   * <p>模型提供商类型</p><table><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>MODEL_PROVIDER_TYPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>MODEL_PROVIDER_TYPE_SELF</td><td>1</td><td>自有提供商</td></tr><tr><td>MODEL_PROVIDER_TYPE_CUSTOM</td><td>2</td><td>自定义模型提供商</td></tr><tr><td>MODEL_PROVIDER_TYPE_THIRD</td><td>3</td><td>第三方模型提供商</td></tr></table>
   */
  ProviderType?: number
}

/**
 * ModifyLabel请求参数结构体
 */
export interface ModifyLabelRequest {
  /**
   * <p>修改字段内容（不可为空，与 update_mask 配合使用）</p>
   */
  Fields: LabelModifyFields
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>待修改的标签 ID</p>
   */
  LabelId: string
  /**
   * <p>字段掩码：指定要修改的字段（支持的 Paths：Name, TermModifyList）</p>
   */
  UpdateMask: FieldMask
}

/**
 * ModifyCategory请求参数结构体
 */
export interface ModifyCategoryRequest {
  /**
   * <p>待修改的分类 ID（必须大于 0）</p>
   */
  CategoryId: string
  /**
   * <p>分类类型（不可为 0，取值：1=文档分类，2=问答分类）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CATEGORY_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>CATEGORY_TYPE_DOC</td><td>1</td><td>文档分类</td></tr><tr><td>CATEGORY_TYPE_QA</td><td>2</td><td>问答分类</td></tr></tbody></table></p>
   */
  CategoryType: number
  /**
   * <p>修改字段内容（不可为空，与 update_mask 配合使用）</p>
   */
  Fields: CategoryModifyFields
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>字段掩码：指定要修改的字段（支持的 Paths：Name）</p>
   */
  UpdateMask: FieldMask
}

/**
 * CreatePromptTemplate返回参数结构体
 */
export interface CreatePromptTemplateResponse {
  /**
   * <p>提示词模板ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromptTemplateId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Access Key 透传配置
 */
export interface AccessKeyPassThroughConfig {
  /**
   * <p>Access Key 字段统一注入位置，0:Header，1:Query</p>
   */
  KeyLocation?: number
}

/**
 * FavoritePromptTemplate请求参数结构体
 */
export interface FavoritePromptTemplateRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId: string
}

/**
 * DeletePlugin返回参数结构体
 */
export interface DeletePluginResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AppTriggerParamBindingConfig
 */
export interface AppTriggerParamBindingConfig {
  /**
   * <p>绑定参数列表</p>
   */
  ParamList?: Array<AppTriggerParamBinding>
}

/**
 * CreateSkill返回参数结构体
 */
export interface CreateSkillResponse {
  /**
   * <p>创建成功后的skillID</p>
   */
  SkillId?: string
  /**
   * <p>创建成功后的版本ID</p>
   */
  VersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditLogList请求参数结构体
 */
export interface DescribeAuditLogListRequest {
  /**
   * <p>空间id</p>
   */
  SpaceId?: string
  /**
   * <p>每页数量</p><p>取值范围：[1, 100]</p>
   */
  Limit?: number
  /**
   * <p>es查询起始位置</p><p>对应接口返回SearchAfter</p>
   */
  SearchAfter?: Array<string>
  /**
   * <p>参数过滤</p><p>支持 Action,BizObject,Content<br>支持SpaceId,AccountUin,AppId(最多100个)<br>支持startTime,endTime(秒时间戳)</p>
   */
  FilterList?: Array<Filter>
}

/**
 * VoiceConfig
 */
export interface VoiceConfig {
  /**
   * 数智人音色key,需要和公有云音色id对齐
   */
  TimbreKey: string
  /**
   * 音色名称
   */
  VoiceName: string
  /**
   * 公有云音色id
   */
  VoiceType: number
}

/**
 * 文档更新周期配置
 */
export interface DocUpdatePeriod {
  /**
   * <p>是否开启周期性更新</p>
   */
  Enabled?: boolean
  /**
   * <p>更新周期（小时）</p>
   */
  PeriodHour?: number
}

/**
 * 输入框配置
 */
export interface InputBoxConfig {
  /**
   * 输入框按钮，1：上传图片、2：上传文档，3：腾讯文档，4：联网搜索
   */
  InputBoxButtons?: Array<number | bigint>
}

/**
 * 空间信息
 */
export interface Space {
  /**
   * <p>空间id</p>
   */
  SpaceId?: string
  /**
   * <p>空间名称</p>
   */
  Name?: string
  /**
   * <p>空间描述</p>
   */
  Description?: string
  /**
   * <p>空间权限</p>
   */
  PermissionIdList?: Array<string>
  /**
   * <p>创建时间</p><p>参数格式：秒时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：秒时间戳</p>
   */
  UpdateTime?: string
}

/**
 * 插件资源用量聚合明细（PLUGIN 域专属）
 */
export interface PluginUsageSummary {
  /**
   * <p>调用次数（业务调用维度的顶层计数）</p>
   */
  CallCount?: number
  /**
   * <p>PLUGIN 域消耗计量列表（权威字段）：按单位+label 分项列出每类计量。unit=TOKEN 时 label 区分 Token 子类别（input/output/avg_*），label 为空表示 total_tokens</p>
   */
  ResourceConsumptionList?: Array<ResourceConsumption>
}

/**
 * 应用元数据 - 基础标识和描述信息
 */
export interface AppMetadata {
  /**
   * 应用ID
   */
  AppId: string
  /**
   * 应用模式。枚举值: 1:标准模式, 2:Agent模式, 3:单工作流模式, 4:ClawAgent模式
   */
  AppMode: number
  /**
   * 应用头像
   */
  Avatar: string
  /**
   * 创建时间 (Unix时间戳,秒级)
   */
  CreateTime: string
  /**
   * 应用描述
   */
  Description: string
  /**
   * 应用名称
   */
  Name: string
  /**
   * 空间ID
   */
  SpaceId: string
  /**
   * 更新时间 (Unix时间戳,秒级)
   */
  UpdateTime: string
}

/**
 * UnfavoritePromptTemplate请求参数结构体
 */
export interface UnfavoritePromptTemplateRequest {
  /**
   * <p>空间ID</p>
   */
  SpaceId: string
  /**
   * <p>提示词模板ID</p>
   */
  PromptTemplateId: string
}

/**
 * CreateKB返回参数结构体
 */
export interface CreateKBResponse {
  /**
   * <p>创建后的知识库 ID</p>
   */
  KbId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 应用插件配置信息
 */
export interface AppPluginConfig {
  /**
   * 基于发布应用创建插件的应用ID
   */
  AppId: string
}

/**
 * AppTriggerScheduleConfig
 */
export interface AppTriggerScheduleConfig {
  /**
   * <p>触发器定时配置</p>
   */
  Schedule?: TimerScheduleConfig
}

/**
 * DescribePromptTemplateCategoryList返回参数结构体
 */
export interface DescribePromptTemplateCategoryListResponse {
  /**
   * <p>分类分组列表</p>
   */
  CategoryGroupList?: Array<PromptTemplateCategoryGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 记忆配置
 */
export interface AppMemoryConfig {
  /**
   * 是否开启长记忆
   */
  Enabled: boolean
  /**
   * 长记忆时长
   */
  LongMemoryDay: number
  /**
   * 模型配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model: ModelDetailInfo
  /**
   * prompt内容
   */
  PromptContent: string
  /**
   * 提示词模式。枚举值: 1:自定义
   */
  PromptMode: number
}

/**
 * TriggerStatus
 */
export interface TriggerStatus {
  /**
   * <p>定时器状态</p>
   */
  ScheduledStatus?: AppTriggerScheduleStatus
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>APP_TRIGGER_SCOPE_UNSPECIFIED</td><td>0</td><td>未指定</td></tr><tr><td>APP_TRIGGER_SCOPE_APP</td><td>1</td><td>B 端管理员</td></tr><tr><td>APP_TRIGGER_SCOPE_USER</td><td>2</td><td>C 端访客</td></tr></tbody></table>
   */
  Scope?: number
  /**
   * <p>访客id</p>
   */
  UserId?: string
  /**
   * <p>Webhook状态</p>
   */
  WebhookStatus?: AppTriggerWebhookStatus
}

/**
 * DescribeAgentSummaryList请求参数结构体
 */
export interface DescribeAgentSummaryListRequest {
  /**
   * <p>查询范围；0-单应用查询；1-跨应用查询</p>
   */
  Scope?: number
  /**
   * <p>应用Id，Scope=0 时为目标应用ID（必填）；scope=1 时无需填写</p>
   */
  AppId?: string
  /**
   * <p>过滤条件（name: "SearchWord", "SpaceId", "AgentSource", "AppId"）</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>每页数目</p>
   */
  PageSize?: number
  /**
   * <p>页码</p>
   */
  PageNumber?: number
}

/**
 * AppTriggerParamBinding
 */
export interface AppTriggerParamBinding {
  /**
   * <p>参数名字</p>
   */
  ParamName?: string
  /**
   * <p>参数类型</p><p>枚举值：</p><ul><li>0： 字符串</li><li>1： 整数</li><li>2： 浮点数</li><li>4： 对象</li><li>5： 字符串数组</li><li>6： 整数数组</li><li>7： 浮点数数组</li><li>8： 布尔值数组</li><li>3： 布尔值</li><li>9： 对象数组</li><li>10： 文件</li><li>11： 文档</li><li>12： 图片</li><li>13： 音频</li><li>14： 视频</li><li>15： 文件数组</li><li>16： 文档数组</li><li>17： 图片数组</li><li>18： 音频数组</li><li>19： 视频数组</li><li>20： 数组嵌套</li><li>22： 密钥</li><li>99： 空值</li><li>100： 未指定类型，用于OneOf和AnyOf场景</li></ul>
   */
  ParamType?: number
  /**
   * <p>参数值</p>
   */
  Value?: AppTriggerParamBindingValue
}

/**
 * 插件配置
 */
export interface PluginConfig {
  /**
   * API插件配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiPluginConfig?: ApiPluginConfig
  /**
   * 应用插件配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppPluginConfig?: AppPluginConfig
  /**
   * mcp插件配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  MCPPluginConfig?: MCPPluginConfig
}

/**
 * 重排配置
 */
export interface RerankConfig {
  /**
   * 是否启用
   */
  Enabled?: boolean
  /**
   * 模型名称
   */
  ModelName?: string
}

/**
 * CreateSSEToken返回参数结构体
 */
export interface CreateSSETokenResponse {
  /**
   * <p>SSE 鉴权 Token</p>
   */
  Token?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 并发超限明细
 */
export interface ConcurrencyLimitDetail {
  /**
   * <p>调用来源（subject_type 决定 subject_id/subject_name 的含义，如 APP 时 subject_id=app_id、subject_name=app_name）</p>
   */
  CallSource?: CallSource
  /**
   * <p>超限发生时间（Unix秒）</p>
   */
  EventTime?: string
  /**
   * <p>模型名称</p>
   */
  ModelName?: string
  /**
   * <p>请求内容（用户请求的原始查询文本）</p>
   */
  RequestQuery?: string
  /**
   * <p>空间 ID</p>
   */
  SpaceId?: string
}

/**
 * CreateMsgRecordCategory请求参数结构体
 */
export interface CreateMsgRecordCategoryRequest {
  /**
   * <p>分类名称</p>
   */
  Name: string
  /**
   * <p>应用 ID</p>
   */
  AppId: string
  /**
   * <p>父分类业务 ID，0 表示一级分类（未分类）</p>
   */
  ParentId?: string
}

/**
 * DescribeAppStatisticsOverview返回参数结构体
 */
export interface DescribeAppStatisticsOverviewResponse {
  /**
   * <p>首 tokens 平均耗时（毫秒）</p>
   */
  AvgFirstTokenTime?: string
  /**
   * <p>总 tokens 平均耗时（毫秒）</p>
   */
  AvgTotalTokenTime?: string
  /**
   * <p>应用调用成功率（百分比，0~100）</p>
   */
  CallSuccessRate?: number
  /**
   * <p>回复类型分布列表；按 app_type 统计，已补全所有回复方式并按固定顺序返回，无数据的回复方式 call_count 为 0</p>
   */
  ReplyTypeDistributionList?: Array<Distribution>
  /**
   * <p>总调用次数</p>
   */
  TotalCallCount?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePromptTemplateLabelList返回参数结构体
 */
export interface DescribePromptTemplateLabelListResponse {
  /**
   * <p>标签列表</p>
   */
  PromptTemplateLabelList?: Array<PromptTemplateLabel>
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
 * DescribeAgentDetail请求参数结构体
 */
export interface DescribeAgentDetailRequest {
  /**
   * <p>应用Id</p>
   */
  AppId?: string
  /**
   * <p>AgentId</p>
   */
  AgentId?: string
}

/**
 * Agent 插件参数配置
 */
export interface AgentPluginParameter {
  /**
   * <p>参数名称</p>
   */
  Name?: string
  /**
   * <p>是否必填</p>
   */
  IsRequired?: boolean
  /**
   * <p>输入的值</p>
   */
  Input?: AgentInput
}

/**
 * 通用审计信息（创建/修改人 + 时间）
 */
export interface Audit {
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>创建人</p>
   */
  Creator?: string
  /**
   * <p>创建人姓名</p>
   */
  CreatorName?: string
  /**
   * <p>最近修改人</p>
   */
  Operator?: string
  /**
   * <p>最近修改人姓名</p>
   */
  OperatorName?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
}

/**
 * CopyApp请求参数结构体
 */
export interface CopyAppRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * target_space_id
   */
  TargetSpaceId?: string
}

/**
 * CreateCategory请求参数结构体
 */
export interface CreateCategoryRequest {
  /**
   * <p>分类类型（不可为 0，取值：1=文档分类，2=问答分类）<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>CATEGORY_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>CATEGORY_TYPE_DOC</td><td>1</td><td>文档分类</td></tr><tr><td>CATEGORY_TYPE_QA</td><td>2</td><td>问答分类</td></tr></tbody></table></p>
   */
  CategoryType: number
  /**
   * <p>所属知识库 ID</p>
   */
  KbId: string
  /**
   * <p>分类名（长度：1~64 个字符）</p>
   */
  Name: string
  /**
   * <p>父分类 ID</p>
   */
  ParentCategoryId?: string
}

/**
 * DescribeAgentDetail返回参数结构体
 */
export interface DescribeAgentDetailResponse {
  /**
   * <p>Agent信息</p>
   */
  Agent?: AgentDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 节点运行的内容
 */
export interface NodeRunContent {
  /**
   * 输入变量信息
   */
  Input?: string
  /**
   * 输出变量信息
   */
  Output?: string
  /**
   * 原始输出信息。部分节点才有值，如工具节点、代码节点
   */
  OriginalOutput?: string
  /**
   * 节点输入的完整内容的链接。（当Input内容超过限制的时候此字段才有值）
   */
  InputRef?: string
  /**
   * 节点输出的完整内容的链接。（当Output内容超过限制的时候此字段才有值）
   */
  OutputRef?: string
  /**
   * 任务的原始输出的完整内容的链接。（当TaskOutput内容超过限制的时候此字段才有值）
   */
  OriginalOutputRef?: string
}

/**
 * 检索可选配置
 */
export interface RetrievalOption {
  /**
   * 时效性检索增强配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpirationAwareness?: ExpirationAwareness
  /**
   * GraphRAG配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  GraphRag?: GraphRAG
  /**
   * 表格增强配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableEnhancement?: TableEnhancement
}

/**
 * DeleteSpace请求参数结构体
 */
export interface DeleteSpaceRequest {
  /**
   * 空间id
   */
  SpaceId?: string
}

/**
 * [数据结构定义] 发布记录
 */
export interface ReleaseRecord {
  /**
   * 是否可导出
   */
  CanExport: boolean
  /**
   * 是否可回滚
   */
  CanRollback: boolean
  /**
   * 发布描述
   */
  Description: string
  /**
   * 发布失败数
   */
  FailCount: number
  /**
   * 失败原因
   */
  Reason: string
  /**
   * 发布ID
   */
  ReleaseId: string
  /**
   * 发布版本
   */
  ReleaseVersion: string
  /**
   * 发布状态。枚举值: 1:待发布, 2:发布中, 3:发布成功, 4:发布失败, 5:审核中, 6:审核成功, 7:审核失败, 8:发布成功回调处理中, 9:发布暂停, 10:申诉审核中, 11:申诉审核通过, 12:申诉审核不通过
   */
  Status: number
  /**
   * 状态描述
   */
  StatusDescription: string
  /**
   * 发布成功数
   */
  SuccessCount: number
  /**
   * 更新时间 (Unix时间戳,秒级)
   */
  UpdateTime: string
  /**
   * 发布人
   */
  Updater: string
  /**
   * 对比模式(创建时固化)。枚举值: 0:老版配置对比: 读 t_release_config, 调用 DescribeReleasePreviewList, 1:结构化对比: 读结构化快照, 调用 DescribeReleaseShapePreview
   */
  CompareMode?: number
}

/**
 * 单次对话 token 消耗信息
 */
export interface ConversationRecordTokenUsage {
  /**
   * <p>输入 token 总数</p>
   */
  InputTokens?: string
  /**
   * <p>输出 token 总数</p>
   */
  OutputTokens?: string
  /**
   * <p>消耗 token 总数</p>
   */
  TotalTokens?: string
  /**
   * <p>缓存命中 token 总数</p>
   */
  CachedTokens?: string
  /**
   * <p>推理 token 总数</p>
   */
  ReasoningTokens?: string
}

/**
 * SkillAnalysisInfo Skill 安全扫描信息。
 */
export interface SkillAnalysisInfo {
  /**
   * 安全检测状态

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 待检测 |
| 1 | 检测中 |
| 2 | 可用 |
| 3 | 不可用 |
| 4 | 检测失败 |
   */
  AnalysisStatus: number
  /**
   * 风险描述
   */
  RiskDescription: string
  /**
   * 风险等级

枚举值:
| uint | 描述 |
| --- | --- |
| 0 | 无风险 |
| 1 | 低风险 |
| 2 | 中风险 |
| 3 | 高风险 |
   */
  RiskLevel: number
  /**
   * 安全报告跳转url;
   */
  SecurityReportUrl: string
}

/**
 * 提示词模板完整信息
 */
export interface PromptTemplate {
  /**
   * <p>提示词模板Profile</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Profile?: PromptTemplateProfile
  /**
   * <p>自定义变量列表</p>
   */
  CustomVariableList?: Array<string>
  /**
   * <p>标签列表</p>
   */
  LabelList?: Array<PromptTemplateLabel>
  /**
   * <p>提示词内容</p>
   */
  PromptContent?: string
}

/**
 * AppTriggerWorkflowExecuteConfig
 */
export interface AppTriggerWorkflowExecuteConfig {
  /**
   * <p>工作流API参数绑定</p>
   */
  ParamBindingsApi?: AppTriggerParamBindingConfig
  /**
   * <p>工作流参数绑定</p>
   */
  ParamBindingsWorkflow?: AppTriggerParamBindingConfig
  /**
   * <p>工作流ID</p>
   */
  WorkflowId?: string
  /**
   * <p>工作流名字</p>
   */
  WorkflowName?: string
}

/**
 * 标签引用身份标识（入参用）
 */
export interface LabelRefIdentity {
  /**
   * <p>标签 ID</p>
   */
  LabelId?: string
  /**
   * <p>标签标准词 ID 列表</p>
   */
  LabelTermIdList?: Array<string>
}

/**
 * ModifyAgent返回参数结构体
 */
export interface ModifyAgentResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePromptTemplateSummaryList请求参数结构体
 */
export interface DescribePromptTemplateSummaryListRequest {
  /**
   * <p>页码，从0开始</p>
   */
  PageNumber: number
  /**
   * <p>每页数目，最大100</p>
   */
  PageSize: number
  /**
   * <p>过滤条件列表</p>
   */
  FilterList?: Array<Filter>
  /**
   * <p>是否只查询收藏的模板</p>
   */
  IsFavorite?: boolean
  /**
   * <p>关键词模糊搜索</p>
   */
  Query?: string
  /**
   * <p>空间ID</p>
   */
  SpaceId?: string
}

/**
 * Questionnaire 问卷信息
 */
export interface ConversationQuestionnaire {
  /**
   * <p>问卷标题</p>
   */
  Title: string
  /**
   * <p>答案列表</p>
   */
  AnswerList?: Array<ConversationQuestionAnswer>
  /**
   * <p>答案列表</p>
   */
  Answers?: Array<ConversationQuestionAnswer>
  /**
   * <p>问题列表</p>
   */
  QuestionList?: Array<ConversationQuestion>
  /**
   * <p>问题列表</p>
   */
  Questions?: Array<ConversationQuestion>
}

/**
 * QA 相似问统计
 */
export interface SimilarQuestionStat {
  /**
   * <p>相似问数量</p>
   */
  SimilarQuestionCount?: number
  /**
   * <p>相似问提示（展示一条相似问样例）</p>
   */
  SimilarQuestionTips?: string
}

/**
 * DescribeSystemVariableList返回参数结构体
 */
export interface DescribeSystemVariableListResponse {
  /**
   * system_variable_list
   */
  SystemVariableList?: Array<SystemVariable>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyVariable请求参数结构体
 */
export interface ModifyVariableRequest {
  /**
   * app_id
   */
  AppId: string
  /**
   * 变量信息
   */
  Variable?: Variable
}

/**
 * DeletePromptTemplateLabel返回参数结构体
 */
export interface DeletePromptTemplateLabelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 应用高级配置
 */
export interface AppAdvancedConf {
  /**
   * <p>是否开启上下文改写</p>
   */
  EnableContextRewrite: boolean
  /**
   * <p>是否开启图文检索</p>
   */
  EnableImageTextRetrieval: boolean
  /**
   * <p>回复灵活度</p>
   */
  ReplyFlexibility: number
  /**
   * <p>对话端自定义配置(所有模式共用,允许对话中动态修改配置)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DialogCustomConfig?: DialogCustomConfig
  /**
   * <p>意图达成优先级</p>
   */
  IntentAchievement?: Array<IntentAchievementInfo>
}

/**
 * 知识库摘要信息
 */
export interface KBSummary {
  /**
   * <p>关联的应用列表，仅共享知识库返回</p>
   */
  AppList?: Array<Identity>
  /**
   * <p>创建时间（Unix 秒）</p>
   */
  CreateTime?: string
  /**
   * <p>创建人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: Operator
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>文档数</p>
   */
  DocCount?: number
  /**
   * <p>是否超量</p>
   */
  IsExceeded?: boolean
  /**
   * <p>知识库 ID</p>
   */
  KbId?: string
  /**
   * <p>类型：1=默认知识库，2=共享知识库<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>KB_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>KB_TYPE_DEFAULT</td><td>1</td><td>默认知识库</td></tr><tr><td>KB_TYPE_SHARED</td><td>2</td><td>共享知识库</td></tr></tbody></table></p>
   */
  KbType?: number
  /**
   * <p>最后操作人，仅共享知识库返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatestOperator?: Operator
  /**
   * <p>知识库名称</p>
   */
  Name?: string
  /**
   * <p>操作权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: KBPermission
  /**
   * <p>处理中状态列表</p>
   */
  ProcessingFlagList?: Array<number | bigint>
  /**
   * <p>共享子类型：1=普通，2=公众号<table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>SHARED_KB_SUB_TYPE_UNKNOWN</td><td>0</td><td></td></tr><tr><td>SHARED_KB_SUB_TYPE_NORMAL</td><td>1</td><td>普通</td></tr><tr><td>SHARED_KB_SUB_TYPE_PUBLIC_ACCOUNT</td><td>2</td><td>公众号</td></tr></tbody></table></p>
   */
  SharedSubType?: number
  /**
   * <p>更新时间（Unix 秒）</p>
   */
  UpdateTime?: string
  /**
   * <p>知识库空间共享信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpaceShare?: KBSpaceShare
}

/**
 * PauseAppTrigger返回参数结构体
 */
export interface PauseAppTriggerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyKB返回参数结构体
 */
export interface ModifyKBResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DuplexBilling
 */
export interface DuplexBilling {
  /**
   * <table><tbody><tr><td>枚举项</td><td>枚举值</td><td>描述</td></tr><tr><td>UNKNOW</td><td>0</td><td></td></tr><tr><td>TOKEN</td><td>1</td><td>按token</td></tr><tr><td>PAGE_COUNT</td><td>2</td><td>按页数</td></tr><tr><td>TIMES</td><td>3</td><td>按次数</td></tr><tr><td>TIMES_THOUSAND</td><td>4</td><td>按千次数</td></tr><tr><td>SECOND</td><td>5</td><td>按时长</td></tr><tr><td>CHARACTER</td><td>6</td><td>按字符数</td></tr><tr><td>CHARACTER_THOUSAND</td><td>7</td><td>按千字符数</td></tr><tr><td>SHEET</td><td>8</td><td>按张</td></tr><tr><td>NUMBER</td><td>9</td><td>按个数</td></tr></tbody></table>
   */
  BillingUnit?: number
  /**
   * <p>输入现金价格</p><p>单位：元</p>
   */
  InputCashPrice?: number
  /**
   * <p>输入pu价格</p><p>单位：pu</p>
   */
  InputPuPrice?: number
  /**
   * <p>输出现金价格</p><p>单位：元</p>
   */
  OutputCashPrice?: number
  /**
   * <p>输出pu价格</p><p>单位：pu</p>
   */
  OutputPuPrice?: number
}

/**
 * 特殊状态信息
 */
export interface SpecialStatusInfo {
  /**
   * 状态 (0-不在特殊状态中, 1-在特殊状态中)。枚举值: 1:在特殊状态中
   */
  Status: number
}
