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
 * 计算资源接入方式信息
 */
export interface ComputeAccessInfo {
  /**
   * 接入连接详情
   */
  AccessConnectionDetail?: string
  /**
   * 接入方式类型。枚举值：0（未指定）、1（引擎 JDBC 连接）、2（引擎 ODBC 连接）
   */
  AccessType?: number
}

/**
 * 统一搜索返回结果
 */
export interface SearchResult {
  /**
   * <p>资产全名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullName?: string
  /**
   * <p>资产全局ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetGuid?: string
  /**
   * <p>各资产类别下的唯一ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetId?: string
  /**
   * <p>资产名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetName?: string
  /**
   * <p>资产类型，参见ListEntityTypeMetas返回的EntityType</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetType?: string
  /**
   * <p>用户活动</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserActivityInfo?: UserActivityInfo
  /**
   * <p>热度，值范围：[1,2,3,4]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Popularity?: string
  /**
   * <p>资产标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<TagInfo>
  /**
   * <p>责任人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: Owner
  /**
   * <p>最近更新时间，毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>工作空间ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>工作空间文件夹路径（废弃）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceFolderPath?: string
  /**
   * <p>高亮(废弃)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Highlighting?: Array<Highlighting>
  /**
   * <p>各类资产扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<KVPair>
  /**
   * <p>工作空间文件夹路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspacePath?: string
  /**
   * <p>字段信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldInfo?: Array<FieldInfo>
  /**
   * <p>废弃</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SignalLevel?: string
  /**
   * <p>热度值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PopularityQuantity?: string
  /**
   * <p>高亮</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HighlightingInfo?: HighlightingInfo
  /**
   * <p>字段标签列表，返回资产下所有字段上打的标签信息，用于展示字段级标签；每项包含 LabelId、LabelName、LabelType、FieldName、FieldType</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldTags?: Array<FieldTagInfo>
  /**
   * <p>资产别名列表。使用场景：仅指标、语义模型等业务资产支持多别名，其他资产类型返回空列表。前端可选择在资产名后面以【别名1、别名2】的形式展示</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Aliases?: Array<string>
  /**
   * <p>资产元数据来源。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。仅catalog类资产（CATALOG/SCHEMA/TABLE/VIEW/MODEL/VOLUME/FUNCTION/TABLE_COLUMN）返回该字段，非catalog类资产该字段为空字符串。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogSource?: string
}

/**
 * 批量查询标签名称和值响应
 */
export interface GetTagsRsp {
  /**
   * 响应消息
   */
  Message?: string
  /**
   * 标签信息结果列表，与请求 QueryItems 保持顺序对应
   */
  Items?: Array<TagInfoResult>
}

/**
 * CreateQuery请求参数结构体
 */
export interface CreateQueryRequest {
  /**
   * <p>SQL脚本名称，必填</p>
   */
  QueryName: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>父文件夹ID，根目录为空字符串。来源：ListFiles 接口返回的 FileId</p>
   */
  ParentFolderId: string
}

/**
 * 获取文件夹回包
 */
export interface GetFolderRsp {
  /**
   * <p>文件夹信息</p>
   */
  Folder?: FileNode
}

/**
 * ListTags请求参数结构体
 */
export interface ListTagsRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>标签ID列表（可选，精确过滤，多个ID用数组传入）<br>来源：ListTags 返回的 Items[].TagId 或 CreateTags 返回的 TagIds[]</p>
   */
  TagIds?: Array<string>
  /**
   * <p>标签名称列表（可选，精确查询，多个名称用数组传入；KeyWord 优先级更高）</p>
   */
  TagNames?: Array<string>
  /**
   * <p>管控状态过滤（可选，不传则不过滤）</p><p>枚举值：</p><ul><li>1：UNCONTROLLED：未管控</li><li>2：SYSTEM_CONTROLLED：系统定义已管控</li><li>3：CUSTOMER_CONTROLLED：用户自定义已管控</li></ul>
   */
  Control?: number
  /**
   * <p>标签类型列表（可选，多选，不传默认查询类型1和2）</p><p>枚举值：</p><ul><li>1：GOVERNANCE_LABEL：治理标签</li><li>2：CUSTOM_LABEL：自定义标签</li><li>3：PROPERTY_LABEL：属性标签</li><li>4：DESENSITIZATION_LABEL：脱敏标签</li></ul>
   */
  Types?: Array<number | bigint>
  /**
   * <p>排序方式列表（可选），不传默认按 ID 降序；每项格式为 "字段名 方向"</p><p>支持字段：</p><ul><li>CreateTime：创建时间</li><li>Id：标签ID</li></ul><p>支持方向：asc（升序）、desc（降序），不区分大小写</p><p>⚠️ 字段名或方向非法时返回参数错误</p>
   */
  OrderBy?: Array<string>
  /**
   * <p>来源类型筛选（可选，不传不过滤）</p><p>枚举值：</p><ul><li>1：系统标签（由系统初始化注入）</li><li>2：自定义标签（用户创建）</li></ul>
   */
  SourceTypes?: Array<number | bigint>
  /**
   * <p>安全规范筛选（可选，仅对 Type=4 脱敏标签有效，不传不过滤，大小写敏感）</p><p>枚举值：</p><ul><li>PII：个人身份信息</li><li>GDPR：欧盟通用数据保护条例</li><li>HIPAA：美国健康保险可携性和责任法案</li><li>PCI-DSS：支付卡行业数据安全标准</li><li>CCPA：加州消费者隐私法案</li><li>PDPA：个人数据保护法</li></ul>
   */
  SecurityTypes?: Array<string>
  /**
   * <p>策略关联状态筛选（可选，仅对 Type=4 脱敏标签有效）</p><p>枚举值：</p><ul><li>0：不过滤（默认）</li><li>1：已关联脱敏策略</li><li>2：未关联脱敏策略</li></ul>
   */
  PolicyBindStatus?: number
  /**
   * <p>是否查询租户共享标签（可选）：true-跨工作空间共享标签，false-当前工作空间标签</p>
   */
  Shared?: boolean
  /**
   * <p>页码（可选），从1开始，默认为1</p>
   */
  PageNumber?: number
  /**
   * <p>每页返回数量（可选），默认10，最小10，最大200</p>
   */
  PageSize?: number
  /**
   * <p>关键词（可选，模糊查询标签名称，优先级高于TagNames）</p>
   */
  Keyword?: string
}

/**
 * ListWorkspaceGroupUsers请求参数结构体
 */
export interface ListWorkspaceGroupUsersRequest {
  /**
   * <p>工作空间id</p>
   */
  WorkspaceId: string
  /**
   * <p>用户组ID，可通过 ListWorkspaceGroups 接口获取</p>
   */
  GroupId: string
  /**
   * <p>关键字，支持按用户名模糊搜索</p>
   */
  NameKeywords?: string
  /**
   * <p>用户UIN列表，按UIN精确筛选</p>
   */
  UserUins?: Array<string>
  /**
   * <p>&quot;OrderBys&quot;: [{&quot;Name&quot;: &quot;CreateTime&quot;, &quot;Direction&quot;: &quot;DESC&quot; }]</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p><p>取值范围：[1, 100]</p><p>默认值：10</p>
   */
  PageSize?: number
}

/**
 * 获取SQL脚本运行记录列表返回结果
 */
export interface ListQueryRunsRsp {
  /**
   * 运行记录列表
   */
  Items?: Array<QueryRun>
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 总个数
   */
  TotalCount?: string
  /**
   * 总分页页码
   */
  TotalPageNumber?: string
}

/**
 * 工作流完整配置
 */
export interface Workflow {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>工作流基本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaseInfo?: WorkflowBaseInfo
  /**
   * <p>工作流调度配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Trigger?: Array<WorkflowTriggerConfiguration>
  /**
   * <p>工作流参数列表 参数名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=&gt; 最长128个字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamList?: Array<ParamInfo>
  /**
   * <p>标签 标签名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=&gt;'，最长128个字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelList?: Array<LabelBrief>
  /**
   * <p>工作流告警配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alarm?: AlarmBrief
  /**
   * <p>监控指标配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorMetric?: MonitorMetricBrief
  /**
   * <p>工作流高级设置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvanceConfig?: WorkflowAdvanceConfig
  /**
   * <p>工作流任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskList?: Array<WorkflowTask>
  /**
   * <p>BundleId，可通过 Bundle 相关接口获取</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>Bundle信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>GIT配置ID，对应GetWorkspaceConfig接口中的ConfigKey</p>    -
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitConfigId?: string
  /**
   * <p>Git分支信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitBranch?: string
}

/**
 * UpdateWorkspaceGroupsTags返回参数结构体
 */
export interface UpdateWorkspaceGroupsTagsResponse {
  /**
   * <p>修改工作空间用户组标签响应</p>
   */
  Data?: UpdateWorkspaceGroupsTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取数据库名称列表响应
 */
export interface ListSchemaNamesRsp {
  /**
   * 数据库名列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<NameIdentifier>
  /**
   * 下页分页token信息(base64编码，包含offset、snapshotId等)
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * GetAssetTags请求参数结构体
 */
export interface GetAssetTagsRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>批量查询项列表（必填），每项指定资产类型和资产ID</p>
   */
  QueryItems: Array<AssetItem>
}

/**
 * 数据获取选项，用于get/list请求中控制响应返回哪些额外内容
 */
export interface FetchOption {
  /**
   * <p>是否在响应中返回权限列表，默认false</p>
   */
  FetchPermissions?: boolean
  /**
   * <p>是否获取特征表详情，当AssetType为TABLE时有效</p>
   */
  FetchFeatureTableDetail?: boolean
  /**
   * <p>按权限过滤，传入权限列表，仅返回当前用户拥有指定权限的实体。例如传入[&quot;SELECT_TABLE&quot;]则仅返回当前用户有SELECT_TABLE权限的实体。只对list接口生效，为空时不进行权限过滤</p>
   */
  FilterPermissions?: Array<string>
  /**
   * <p>是否在响应中返回负责人信息。不传或为true时返回负责人信息（默认返回），显式传false时不返回</p>
   */
  FetchOwners?: boolean
  /**
   * <p>是否将用户Uin转换为用户名(userName)。影响范围：Audit中的CreatorName/LastModifierName、MetaOwner中的OwnerName。不传或为true时执行转换（默认转换），显式传false时不转换</p>
   */
  FetchUserInfo?: boolean
  /**
   * <p>是否返回字段脱敏策略信息，默认不返回，传true则会查询表字段对应的字段脱敏策略信息</p>
   */
  FetchMask?: boolean
  /**
   * <p>是否返回标签信息，默认不返回。传true时，GetTable/ListTables/GetCatalog/ListCatalogs/GetSchema/ListSchemas/GetView/ListViews/GetFunction/ListFunctions/GetVolume/ListVolumes/GetModel/ListModels等接口会在对应实体中返回标签（Tags）字段</p>
   */
  FetchTags?: boolean
  /**
   * <p>是否返回字段关联的字典维度信息，默认不传，不返回</p>
   */
  FetchDimensions?: boolean
  /**
   * <p>是否获取tclake表的snapshots文件信息（文件大小、文件数量、最后修改时间）<br>各接口默认行为不同：</p><ul><li>GetTable：不传或未设置时默认获取（true），显式传 false 时跳过</li><li>GetTables：不传或未设置时默认不获取（false），显式传 true 时获取；获取会显著增加接口耗时</li></ul>
   */
  FetchTableFilesInfo?: boolean
}

/**
 * DeleteWorkflow返回参数结构体
 */
export interface DeleteWorkflowResponse {
  /**
   * <p>删除工作流响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteWorkflowRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SQL脚本运行结果字段信息
 */
export interface QueryResultColumn {
  /**
   * 字段名称
   */
  ColumnName?: string
  /**
   * 字段类型
   */
  ColumnType?: string
  /**
   * 字段注释（可选）
   */
  Comment?: string
}

/**
 * RevokeEntityPermission返回参数结构体
 */
export interface RevokeEntityPermissionResponse {
  /**
   * <p>响应数据</p>
   */
  Data?: RevokeEntityPermissionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 删除存储位置响应
 */
export interface DeleteLocationRsp {
  /**
   * 是否成功删除
   */
  Deleted?: boolean
}

/**
 * 创建标签值入参（CreateTagValues 接口 TagValues 列表的元素）
 */
export interface CreateTagValueInfo {
  /**
   * 标签值内容（必填）
   */
  TagValue: string
  /**
   * 标签值权重（可选，正整数，默认为 1）；值越小排序越靠前；不传或传入小于等于 0 的值时自动取默认值 1
   */
  Weight?: number
}

/**
 * UpdateWorkspace返回参数结构体
 */
export interface UpdateWorkspaceResponse {
  /**
   * <p>操作结果</p>
   */
  Data?: UpdateWorkspaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetLocation返回参数结构体
 */
export interface GetLocationResponse {
  /**
   * 返回结果
   */
  Data?: GetLocationRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GrantEntityPermission请求参数结构体
 */
export interface GrantEntityPermissionRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>授权列表，最多100条</p>
   */
  Grants: Array<PermissionGrantItem>
}

/**
 * UpdateWorkspaceGroupsRoles返回参数结构体
 */
export interface UpdateWorkspaceGroupsRolesResponse {
  /**
   * 修改工作空间用户组角色是否成功
   */
  Data?: PlatformStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkflow请求参数结构体
 */
export interface DeleteWorkflowRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>待删除的工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
}

/**
 * 创建schema的响应
 */
export interface CreateSchemaRsp {
  /**
   * schema信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: Schema
}

/**
 * （本对象在TaskType内已废弃，统一使用TaskType.TaskTypePropertyList）Notebook 类型任务扩展
 */
export interface TaskTypeNotebookExt {
  /**
   * <p>脚本来源。取值：SCRIPT_SOURCE_LOCAL（本地）/ SCRIPT_SOURCE_GIT（Git 仓库）/<br>SCRIPT_SOURCE_CFS（CFS 文件系统）/ SCRIPT_SOURCE_COS（COS 对象存储）/<br>SCRIPT_SOURCE_WORKSPACE（工作空间）</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Source?: string
  /**
   * <p>前端显示使用，对执行平台无意义</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  DisplayPath?: string
  /**
   * <p>Notebook 相对路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  NotebookPath?: string
  /**
   * <p>Notebook 绝对路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  NotebookAbsolutePath?: string
}

/**
 * DeleteModel返回参数结构体
 */
export interface DeleteModelResponse {
  /**
   * <p>删除结果</p>
   */
  Data?: DeleteModelRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单个资产打标项（BatchAttachAssetTag 接口 Items 列表的元素）
 */
export interface AttachAssetTagItem {
  /**
   * 资产类型（必填），如 TABLE、VIEW 等；来源：SearchAsset 返回的 Items[].AssetType
   */
  AssetType: string
  /**
   * 资产全局ID（必填）；来源：SearchAsset 返回的 Items[].AssetGuid
   */
  AssetGuid: string
  /**
   * 资产级标签列表（可选），单个资产上限50个
   */
  Tags?: Array<AttachTagInfo>
  /**
   * 字段级标签列表（可选），TagId=-1时视为清除标记
   */
  FieldTags?: Array<AssetFieldTagInfo>
}

/**
 * 修改表信息响应
 */
export interface UpdateTableRsp {
  /**
   * 更新后的表信息
   */
  Table?: TableInfo
}

/**
 * 创建工作空间响应
 */
export interface CreateWorkspaceRsp {
  /**
   * 创建成功的工作空间ID
   */
  WorkspaceId?: string
}

/**
 * RerunWorkflowRun返回参数结构体
 */
export interface RerunWorkflowRunResponse {
  /**
   * <p>重跑工作流响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: AsyncActionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Force级联下线时因无权限等原因被跳过下线的对象明细（design §3.6）
 */
export interface SemanticSkippedOfflineItem {
  /**
   * <p>对象类型：METRIC / MODEL / DIMENSION / ENTITY</p>
   */
  ItemType?: string
  /**
   * <p>对象ID</p>
   */
  ItemId?: number
  /**
   * <p>对象名称（label优先，name兜底），用于前端展示</p>
   */
  ItemName?: string
  /**
   * <p>跳过原因（如「当前用户没有该指标的Manage权限，已跳过下线」），面向前端提示的可读文案</p>
   */
  Reason?: string
}

/**
 * 标签
 */
export interface Tag {
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 标签类型，参考 LabelType 枚举：0=未知，1=治理标签，2=自定义标签，3=属性标签，4=脱敏标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
}

/**
 * 工作流调度配置。
 */
export interface WorkflowTriggerConfiguration {
  /**
   * <p>调度配置ID，创建时无需传入，由服务端生成</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerId?: string
  /**
   * <p>调度状态 启动：START，暂停：PAUSE</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerStatus?: string
  /**
   * <p>触发方式，</p><ul><li>定时触发：TIME_TRIGGER</li><li>持续运行：CONTINUE_RUN</li></ul><p>注意：</p><ul><li>TIME_TRIGGER 模式下，SchedulerStatus、SchedulerTimeZone、StartTime、EndTime、ConfigMode、CycleType、CrontabExpression 必填；</li><li>CONTINUE_RUN 模式下，AdvancedConfig必填；</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerMode?: string
  /**
   * <p>调度时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerTimeZone?: string
  /**
   * <p>调度生效时间，单位：毫秒时间戳。必须小于 EndTime</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>调度结束时间，单位：毫秒时间戳。必须大于 StartTime</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>配置方式，常规：COMMON，CRON表达式：CRON_EXPRESSION</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigMode?: string
  /**
   * <p>周期类型：支持的类型为 ONEOFF_CYCLE: 一次性 YEAR_CYCLE: 年 MONTH_CYCLE: 月 WEEK_CYCLE: 周 DAY_CYCLE: 天<br>HOUR_CYCLE: 小时 MINUTE_CYCLE: 分钟 CRONTAB_CYCLE: crontab表达式类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>cron表达式</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression?: string
  /**
   * <p>Json格式，对账使用</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * <p>高级配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedConfig?: WorkflowTriggerAdvancedConfiguration
  /**
   * <p>工作流调度文件到达方式配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileArrivalConfig?: FileArrivalConfig
}

/**
 * ListSchemas返回参数结构体
 */
export interface ListSchemasResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListSchemasRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateWorkflow请求参数结构体
 */
export interface CreateWorkflowRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流基本信息。必填，其中 WorkflowName 必填且工作空间内唯一</p>
   */
  BaseInfo: WorkflowBaseInfo
  /**
   * <p>工作流调度配置</p>
   */
  Trigger?: Array<WorkflowTriggerConfiguration>
  /**
   * <p>工作流参数列表</p>
   */
  ParamList?: Array<ParamInfo>
  /**
   * <p>标签列表</p>
   */
  LabelList?: Array<LabelBrief>
  /**
   * <p>工作流告警配置</p>
   */
  Alarm?: AlarmBrief
  /**
   * <p>监控指标配置。若告警条件中选择了监控告警，则本字段必填</p>
   */
  MonitorMetric?: MonitorMetricBrief
  /**
   * <p>工作流高级设置</p>
   */
  AdvanceConfig?: WorkflowAdvanceConfig
  /**
   * <p>工作流任务列表</p>
   */
  TaskList?: Array<WorkflowTask>
  /**
   * <p>BundleId，可通过 Bundle 相关接口获取</p>
   */
  BundleId?: string
  /**
   * <p>Bundle信息</p>
   */
  BundleInfo?: string
  /**
   * <p>Git配置ID，可通过 Git 配置相关接口获取</p>
   */
  GitConfigId?: string
  /**
   * <p>Git分支信息</p>
   */
  GitBranch?: string
}

/**
 * ListViews返回参数结构体
 */
export interface ListViewsResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListViewsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListVolumes请求参数结构体
 */
export interface ListVolumesRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>获取数量</p>
   */
  MaxResults: number
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>分页信息</p>
   */
  PageToken?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
}

/**
 * DeleteModel请求参数结构体
 */
export interface DeleteModelRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
}

/**
 * CreateFile返回参数结构体
 */
export interface CreateFileResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: FileInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务调度参数（运行/重跑工作流时的自定义参数）
 */
export interface TaskSchedulingParameterBrief {
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey?: string
  /**
   * 参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamValue?: string
}

/**
 * 资产级标签信息
 */
export interface AssetTagInfo {
  /**
   * 标签ID
   */
  TagId?: string
  /**
   * 标签名称
   */
  TagName?: string
  /**
   * 标签值ID，属性标签可为0；TagType=4时非必填
   */
  TagValueId?: string
  /**
   * 标签值；TagType=4时非必填
   */
  TagValue?: string
  /**
   * 标签是否已被删除（true=已删除，前端可据此置灰展示）
   */
  IsDeleted?: boolean
  /**
   * 标签类型；枚举值：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签
   */
  Type?: number
}

/**
 * GetQuery请求参数结构体
 */
export interface GetQueryRequest {
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>是否返回SQL脚本内容，true：返回，false：不返回，默认false</p>
   */
  IncludeContent?: boolean
  /**
   * <p>SQL脚本ID，与QueryPath二选一。来源CreateQuery / ListQueryRuns 接口返回的 QueryId</p>
   */
  QueryId?: string
  /**
   * <p>SQL脚本路径，与QueryId入参二选一</p>
   */
  QueryPath?: string
  /**
   * <p>版本id（不带就读当前版本）来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本</p>
   */
  VersionId?: string
}

/**
 * 标签列信息
 */
export interface Label {
  /**
   * 列名，可通过 GetTable 接口获取（返回 Table.Columns[].Name）
   */
  ColumnName?: string
  /**
   * 缺失值填充
   */
  MissingValueImputation?: string
  /**
   * 数据格式
   */
  Format?: string
}

/**
 * 资产级标签打标项（BatchAttachAssetTag 接口 Tags 列表的元素）
 */
export interface AttachTagInfo {
  /**
   * <p>标签ID（必填）；来源：ListTags 返回的 Items[].TagId；Type=2（自定义标签）且 CreateCustomTag=true 时可传 0，服务端按 TagName 自动创建</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagId: number
  /**
   * <p>标签名称；Type=2 且 CreateCustomTag=true 时必填，服务端按名称 findOrCreate；其他类型可选，仅用于日志/展示</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagName: string
  /**
   * <p>标签值ID；来源：ListTags 返回的 Items[].TagValues[].TagValueId；Type=1 必须已存在；Type=2 可传 0（按 TagValue 自动创建，每次只创建一个）；Type=3 可为 0；Type=4 传 0</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValueId: number
  /**
   * <p>标签值内容；Type=1 必须已存在；Type=2 非空时自动创建对应标签值；Type=3 可为空；Type=4 留空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagValue: string
  /**
   * <p>标签类型（必填）；枚举值：1-治理标签（标签和标签值必须已存在），2-自定义标签（CreateCustomTag=true 时自动创建），3-属性标签（只校验标签存在），4-脱敏标签（只校验标签存在，无标签值）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type: number
  /**
   * <p>是否自动创建自定义标签（仅 Type=2 有效）；true=TagName 不存在时自动创建，TagValue 非空时自动创建标签值；false=不自动创建，TagId 必须已存在</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateCustomTag: boolean
}

/**
 * UnbindWorkflowBundle返回参数结构体
 */
export interface UnbindWorkflowBundleResponse {
  /**
   * <p>解绑工作流Bundle信息响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: UnbindWorkflowBundleRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改控制台用户组响应
 */
export interface UpdateConsoleGroupRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * DeleteAnalysisSpace请求参数结构体
 */
export interface DeleteAnalysisSpaceRequest {
  /**
   * <p>分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。</p>
   */
  AnalysisSpaceId: string
  /**
   * <p>工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。</p>
   */
  WorkspaceId: string
}

/**
 * CreateModelVersion请求参数结构体
 */
export interface CreateModelVersionRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>地址</p>
   */
  Uri: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>别名列表</p>
   */
  Aliases?: Array<string>
  /**
   * <p>描述</p>
   */
  Comment?: string
  /**
   * <p>扩展信息</p>
   */
  Properties?: Array<KVPair>
}

/**
 * 修改工作空间用户组标签响应
 */
export interface UpdateWorkspaceGroupsTagsRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 查询存储位置详情响应
 */
export interface GetLocationRsp {
  /**
   * 存储位置详情
   */
  Location?: LocationInfo
  /**
   * COS 文件事件订阅明细（未订阅时为空）
   */
  FileEventSubscription?: CosEventSubscription
}

/**
 * 删除控制台用户组响应
 */
export interface DeleteConsoleGroupsRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 付费信息（OpenAPI）
 */
export interface PayInfoOpenAPI {
  /**
   * 自动续费。枚举值：0-手动续费（默认）、1-自动续费、2-明确不续费；后付费无需续费，固定 0
   */
  AutoRenew?: number
  /**
   * 购买/续费时长，包年包月必填，最少 1，最长 120
   */
  TimeSpan?: number
  /**
   * 时长单位。枚举值：m（月，默认）、y（年）；实时集群包年包月仅接受 m 或 y
   */
  TimeUnit?: string
}

/**
 * 授权实体权限响应
 */
export interface GrantEntityPermissionRsp {
  /**
   * 授权是否全部成功
   */
  AllSuccess?: boolean
  /**
   * 授权失败的项
   */
  FailedItems?: Array<PermissionFailItem>
}

/**
 * DeleteWorkspace返回参数结构体
 */
export interface DeleteWorkspaceResponse {
  /**
   * <p>操作结果</p>
   */
  Data?: DeleteWorkspaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetModel返回参数结构体
 */
export interface GetModelResponse {
  /**
   * <p>获取模型结果</p>
   */
  Data?: GetModelRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ### `TaskTypePropertyList` 中 `TaskTypeProperty` 针对不同任务类型需要填写不同的 key 和 value；

### 1. NOTEBOOK 任务类型

#### 属性配置

| 属性键       | 属性名称          | 描述                               | 是否必需                |
| ------------ | ----------------- | ---------------------------------- | ----------------------- |
| Source       | 来源              | 只支持填2或5,来源 2:GIT, 5:工作空间    | 是                      |
| NotebookPath | Notebook 相对路径 | Source为5时，需从（ListFiles）获取 | Source 为 2、5 时，必填 |

### 2. DATA_INTEGRATION 任务类型

#### 属性配置

| 属性键                | 属性名称             | 描述                                    | 是否必需 |
| --------------------- | -------------------- | --------------------------------------- | -------- |
| Source                | 来源                 | 必填:4,表示来源为COS                    | 是       |
| TemplatePath          | 数据接入任务配置路径 | 需从（ListBatchIngestionTasks）接口获取 | 是       |
| DataIntegrationTaskId | 数据接入任务ID       | 需从（ListBatchIngestionTasks）接口获取 | 是       |

### 3. RUN_WORKFLOW 任务类型

#### 属性配置

| 属性键     | 属性名称   | 描述                          | 是否必需 |
| ---------- | ---------- | ----------------------------- | -------- |
| WorkflowId | 选择工作流 | 需从（ListWorkflows）接口获取 | 是       |

### 4. SQL 任务类型

#### 属性配置

| 属性键          | 属性名称    | 描述                                          | 是否必需             |
| --------------- | ----------- | --------------------------------------------- | -------------------- |
| Source          | 来源        | 只支持填2或5,来源 2:GIT, 5:工作空间               | 是                   |
| SqlPath         | SQL脚本路径 | SQL脚本路径                                   | Source 为 2 时，必填 |
| CodeFileName    | 文件名称    | Source为5时，需从（ListReleasedQueries）接口获取 | 否                |
| CodeFileId      | 文件ID      | Source为5时，需从（ListReleasedQueries）接口获取 | Source 为 5 时，必填 |
| CodeFileVersion | 文件版本    | Source为5时，需从（ListReleasedQueries）接口获取 | 否                |

### 5. PYTHON 任务类型

#### 属性配置

| 属性键     | 属性名称       | 描述                                   | 是否必需 |
| ---------- | -------------- | -------------------------------------- | -------- |
| Source     | 来源           | 只支持填2或5,来源 2:GIT, 5:工作空间        | 是       |
| SourcePath | Python脚本路径 | Source为5时，需从（ListFiles）接口获取 | 是       |

### 6. DATA_QUALITY（质量监控）任务类型

#### 属性配置

| 属性键         | 属性名称         | 描述                                          | 是否必需 |
| -------------- | ---------------- | --------------------------------------------- | -------- |
| Source         | 来源             | 必填:4,表示来源为COS                          | 是       |
| TemplatePath   | 质量监控配置路径 | 需从（ListDataQualityTaskSummaries）接口获取  | 是       |
| SourceUniqueId | 质量监控ID       | 需从（ListDataQualityTaskSummaries）接口获取  | 是       |
| ExecutionType  | 执行类型         | 必填:SQL                                      | 是       |
| AfterAspect    | 质量任务后置切面 | 需从（ListDataQualityTaskSummaries）接口获取  | 否       |
| BeforeAspect   | 质量任务前置切面 | 需从（ListDataQualityTaskSummaries）接口获取  | 否       |

### 7. IF_ELSE 任务类型

#### 属性配置

| 属性键     | 属性名称 | 描述            | 是否必需 |
| ---------- | -------- | --------------- | -------- |
| Conditions | 条件列表 | IF-ELSE条件配置 | 是       |

### 8. FOR_EACH 任务类型

#### 属性配置

| 属性键         | 属性名称     | 描述                               | 是否必需 |
| -------------- | ------------ | ---------------------------------- | -------- |
| MaxConcurrency | 最大并发数   | 最大并发数，默认为1                | 是       |
| MaxIterations  | 最大迭代次数 | 最大迭代次数，默认1000             | 是       |
| LoopDataArray  | 循环参数     | JSON格式的数组，或 {{}} 包裹的变量 | 是       |

### 9. RAY_JOB（Ray作业）任务类型

#### 属性配置

| 属性键         | 属性名称             | 描述                               | 是否必需 |
| -------------- | -------------------- | ---------------------------------- | -------- |
| RunMode        | 运行方式             | 运行方式，取值：SERVERLESS（按需拉起集群）/ DEDICATED（提交到指定集群）。默认 DEDICATED | 是 |
| Entrypoint     | 入口指令             | 入口指令                           | 是       |
| JobConfig      | 任务配置             | 如存储配置 + 计算环境。传值请参考前端页面保存Ray作业任务时调用UpdateWorkflow。Image请调用DLC接口ListImages接口Url字段获取 | RunMode 为 SERVERLESS 时，必填 |
| ClusterId      | Ray 集群             | 需从所选计算资源下已配置的 Ray 集群（引擎）列表中选择，可通过计算资源相关接口获取 | RunMode 为 DEDICATED 时，必填 |
| Source         | 任务来源             | 任务来源，取值：1（本地文件）/ 5（工作空间） | 是 |
| JobPackage     | 任务来源文件地址     | 任务来源路径：Source 为 1 时存本地上传文件的 COS 地址（支持 .zip / .py 文件）；Source 为 5 时存所选工作空间文件/文件夹路径 | 是 |
| JobPackageName | 任务来源本地文件名   | 任务来源本地文件名                 | Source 为 1 时，必填 |
| CodeFileId     | 代码文件ID           | Source 为 5 时，需从工作空间文件选择组件获取所选文件/文件夹对应的ID | Source 为 5 时，必填 |
| WorkspaceEntryType | 工作空间入口类型 | Source 为 5 时，所选工作空间条目的类型：FILE（文件）/ FOLDER（文件夹），由前端选择器随选择目标自动写入 | Source 为 5 时，必填 |

### 10. DEPENDENCY_SENSOR（依赖检查）任务类型

#### 属性配置

| 属性键                      | 属性名称       | 描述                                                       | 是否必需 |
| --------------------------- | -------------- | ---------------------------------------------------------- | -------- |
| checkIntervalSeconds        | 检查间隔（秒） | 轮询检查间隔，数字字符串，取值 5~600，缺省默认 10          | 否       |
| workflowDependencyCondition | 依赖工作流配置 | 依赖条件 JSON 字符串，结构见下方说明                       | 是       |

> 说明：
> 1. 属性键大小写敏感，仅允许以上两个 key，不允许重复或出现未知 key。
> 2. 该任务类型不支持 `RuntimePropertyList`，传入会报错。

#### workflowDependencyCondition 结构

```json
{
  "condition": {
    "dependencies": [
      {
        "workflowId": "被依赖工作流ID",
        "workflowName": "工作流名称",
        "taskIds": [],
        "timeOffsetExpression": "${yyyyMMdd-1d}",
        "expectedState": "SUCCESS",
        "logicalRelWithPre": "and"
      }
    ]
  }
}
```

| 字段                 | 是否必需               | 描述                                                                 |
| -------------------- | ---------------------- | -------------------------------------------------------------------- |
| dependencies         | 是                     | 依赖项列表，1~20 项                                                  |
| workflowId           | 是                     | 被依赖工作流 ID，不能等于当前工作流自身 ID                           |
| workflowName         | 否                     | 工作流名称快照，仅用于回显，读取时以最新名称覆盖                     |
| taskIds              | 否                     | 本期必须为空数组（表示依赖整个工作流），传非空值会被忽略             |
| timeOffsetExpression | 是                     | 时间偏移表达式，格式见下                                             |
| expectedState        | 是                     | 期望上游状态，本期仅支持 `SUCCESS`                                   |
| logicalRelWithPre    | 首项可空，其余项必填   | 与前一项的逻辑关系，本期仅支持 `and`                                 |

**timeOffsetExpression 格式**：`${基础格式[±N单位]}`

- 基础格式：`yyyy` / `yyyyMM` / `yyyyMMdd` / `yyyyMMddHH` / `yyyyMMddHHmm` / `yyyyMMddHHmmss`
- 偏移单位（大小写敏感）：`y`（年）/ `M`（月）/ `w`（周）/ `d`（天）/ `H`（时）/ `m`（分）/ `s`（秒）
- 不允许包含空格
- 示例：`${yyyyMMdd}`、`${yyyyMMdd-1d}`、`${yyyyMM+1y}`

### 11. JAR（Spark Jar）任务类型

#### 属性配置

| 属性键       | 属性名称     | 描述                                                                                         | 是否必需 |
| ------------ | ------------ | -------------------------------------------------------------------------------------------- | -------- |
| Source       | 来源         | 只支持填 5，表示来源为工作空间                                                               | 是       |
| SourcePath   | Jar 文件路径 | 工作空间中 Jar 文件的完整路径，必须以 `.jar` 结尾（不区分大小写）                            | 是       |
| MainClass    | 主类         | 作业入口类全限定名，如 `com.example.JobMain`，长度 1~128                                     | 是       |
| ProgramArgs  | 程序参数     | 传给 main 方法的参数，单个字符串，多个参数以空格分隔，长度不超过 65536，支持 `${}` 参数      | 否       |
| EngineConfig | 引擎参数     | Spark 参数（SparkConfig，最多 100 项，key 唯一）及数据访问策略（RoleArn，数字字符串）        | 否       |

> 说明：
> 1. 仅支持作业集群（DATA_COMPUTE），不支持交互式集群。
> 2. 资源配置通过 `RuntimePropertyList` 传入，参见下方 RuntimePropertyList 说明（ResourceMode、ExecutorCU 等）。


### RuntimePropertyList
<p>任务运行参数列表，用于配置任务运行时的计算资源，与 TaskTypePropertyList（任务扩展属性）区分：TaskTypePropertyList 承载任务自身的业务配置（如脚本来源、路径等），RuntimePropertyList 承载任务运行时的资源配置（如资源模式、CU规格、Executor数量等）。</p>
<p>主要适用于需要配置计算资源的任务类型（如 NOTEBOOK、PYTHON）。</p>
<p>具体可填写的属性键以任务类型属性配置为准，可通过 ListWorkflowTaskTypeProperties 接口获取（propertyType 为 RUNTIME 的属性项）。常见运行参数键说明：</p>

| 属性键 | 属性名称 | 描述 | 必填性（联动条件满足时） | 默认值 |
| ---------- | -------------- | ---------------------------------- | -------- | -------- |
| ResourceMode | 资源模式 | 1：分布式；2：单节点 | 是 | 1 |
| ConfigType | 配置类型 | DEFAULT：默认配置；CUSTOM：自定义配置 | 是 | DEFAULT |
| ExecutorAllocation | Executor分配模式 | DYNAMIC：动态分配；FIXED：固定分配 | 是（分布式且自定义配置时） | DYNAMIC |
| ExecutorMinNum | Executor最小个数 | 正整数 | 是（动态分配时） | 1 |
| ExecutorMaxNum | Executor最大个数 | 正整数 | 是（动态分配时） | 1 |
| ExecutorFixedNum | Executor固定个数 | 正整数 | 否（固定分配时） | - |
| ExecutorCU | Executor资源规格 | small / medium / large / xlarge / 4xlarge | 否（分布式且自定义配置时） | - |
| DriverCU | Driver资源规格 | small / medium / large / xlarge / 4xlarge | 否（分布式且自定义配置时 或者单节点时） | - |
| ExecutorGPU | Executor GPU数量 | 0表示不使用GPU | 否（分布式且自定义配置时） | - |
| DriverGPU | Driver GPU数量 | 0表示不使用GPU | 否（分布式且自定义配置时） | - |
| Style | 配置样式 | UI / JSON | 是（自定义配置时） | UI |

<p>补充说明：</p>
<p>1. "必填性"指属性配置中的必填标记，仅当属性联动条件（如 ResourceMode=1 且 ConfigType=CUSTOM）满足时才触发必填校验；</p>
<p>2. ConfigType 为 DEFAULT（默认配置）时，需调用 ListComputeResourceOptions 接口获取所选计算资源的默认规格值，并将其填充到运行参数（ExecutorCU、DriverCU、ExecutorMinNum、ExecutorMaxNum 等）后传入；ConfigType 为 CUSTOM（自定义配置）时，运行参数由调用方自行指定；</p>
 */
export interface TaskType {
  /**
   * <p>任务类型：SQL：用于执行SQL查询和数据处理操作；DATA_INTEGRATION：用于离线数据接入操作；NOTEBOOK：用于运行Notebook脚本；RUN_WORKFLOW：用于执行嵌套工作流；PYTHON：用于运行Python脚本；RAY_JOB：用于运行Ray作业；DATA_QUALITY：用于数据质量监控；IF_ELSE：用于条件分支判断；FOR_EACH：用于循环遍历执行；</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeName?: string
  /**
   * <p>Notebook 类型扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Notebook?: TaskTypeNotebookExt
  /**
   * <p>任务扩展属性列表，具体填写参考TaskType.TaskPropertyList描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypePropertyList?: Array<TaskTypeProperty>
  /**
   * <p>运行时属性列表，具体填写参考TaskType.RuntimePropertyList描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RuntimePropertyList?: Array<TaskTypeProperty>
}

/**
 * GetFolder返回参数结构体
 */
export interface GetFolderResponse {
  /**
   * <p>文件夹详情结果</p>
   */
  Data?: GetFolderRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流列表项中的工作流任务节点简要信息
 */
export interface WorkflowTaskNodeBrief {
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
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
   * <p>任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeName?: string
  /**
   * <p>任务依赖列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnList?: Array<DependOnBrief>
  /**
   * <p>任务资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>任务资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>任务X坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate?: number
  /**
   * <p>任务Y坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate?: number
  /**
   * <p>任务重试策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRetryStrategy?: TaskRetryStrategy
  /**
   * <p>任务依赖运行条件</p><p>ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功<br>ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功<br>NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中<br>ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败<br>ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败<br>ALL_FAILED: 全部失败：所有上游依赖任务都失败<br>ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行<br>ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行<br>ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游<br>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行<br>NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行<br>ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行<br>ADVANCED:运行条件为高级模式时配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnRunCondition?: string
  /**
   * <p>高级依赖配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedDependencyConfig?: AdvancedDependencyConfig
  /**
   * <p>内嵌工作流任务节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTask?: WorkflowTaskNodeBrief
}

/**
 * CreateWorkflowRsp
 */
export interface CreateWorkflowRsp {
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
}

/**
 * 创建标签值单条结果
 */
export interface CreateTagValueResultItem {
  /**
   * 标签值内容（回填请求入参 TagValues[].TagValue）
   */
  TagValue?: string
  /**
   * 标签值 ID；Result=1 时非 0，Result=2 时为 0
   */
  TagValueId?: string
  /**
   * 处理结果状态码；1-成功，2-失败
   */
  Result?: number
  /**
   * 是否本次新增；true-本次新建，false-已存在复用
   */
  IsNewAdd?: boolean
  /**
   * 失败错误码（Result=2 时非空）
   */
  ErrorCode?: string
  /**
   * 失败错误文案（Result=2 时非空）
   */
  ErrorMessage?: string
}

/**
 * UpdateTable返回参数结构体
 */
export interface UpdateTableResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateTableRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询文件信息结果
 */
export interface ListFilesRsp {
  /**
   * <p>文件/文件夹节点列表</p>
   */
  Items?: Array<FileNode>
  /**
   * <p>当前页码</p>
   */
  PageNumber?: number
  /**
   * <p>每页条数</p>
   */
  PageSize?: number
  /**
   * <p>总条数</p>
   */
  TotalCount?: number
  /**
   * <p>总页数</p>
   */
  TotalPageNumber?: number
}

/**
 * 范围分区策略
 */
export interface RangePartitioning {
  /**
   * 分区字段
   */
  FieldName: string
  /**
   * 分区
   */
  Assignments: Array<RangePartition>
}

/**
 * ListLocations请求参数结构体
 */
export interface ListLocationsRequest {
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>存储位置名匹配模式，支持SQL LIKE语法</p>
   */
  LocationNamePattern?: string
  /**
   * <p>是否基于快照分页</p>
   */
  SnapshotBased?: boolean
  /**
   * <p>快照ID，首次查询时不传，后续传入上一次 ListLocations 响应返回的 SnapshotId</p>
   */
  SnapshotId?: string
  /**
   * <p>页码，从1开始，可选，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，取值范围 1~500</p>
   */
  PageSize?: number
}

/**
 * 获取数据目录详情的响应
 */
export interface GetCatalogRsp {
  /**
   * catalog详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Catalog?: Catalog
}

/**
 * ListWorkflows返回参数结构体
 */
export interface ListWorkflowsResponse {
  /**
   * <p>查询工作流列表响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListWorkflowsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建数据目录的响应
 */
export interface CreateCatalogRsp {
  /**
   * 新创建的数据目录的id
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogId?: string
  /**
   * 采集任务是否正常配置：仅确认任务已持久化时为 true；未开启、创建失败或无法确认时为 false。不包含首次执行结果，目录创建结果不受该字段影响。
   */
  MetaCollectTaskConfigured?: boolean
}

/**
 * GetTags 出参中标签信息结果
 */
export interface TagInfoResult {
  /**
   * 标签ID；对应 ListTags 返回的 Items[].TagId
   */
  TagId?: string
  /**
   * 标签名称；对应 ListTags 返回的 Items[].TagName
   */
  TagName?: string
  /**
   * 该标签下的标签值结果列表；请求时传了 TagValueIds 则仅返回对应值，未传则返回空列表
   */
  TagValues?: Array<TagValueResultItem>
}

/**
 * CreateAnalysisSpace请求参数结构体
 */
export interface CreateAnalysisSpaceRequest {
  /**
   * <p>工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。</p>
   */
  WorkspaceId: string
  /**
   * <p>分析空间名称（必填；同企业同 workspace 下唯一；1.UTF-8 不超过255字节（大约85个汉字。2.不含含/或\。3.ASCII 控制字符范围（0-31和 127）。4.去掉首尾空格后不能是.或..）</p>
   */
  Name: string
  /**
   * <p>分析空间描述（可选）</p>
   */
  Description?: string
  /**
   * <p>创建时同时绑定的资源列表，可选且不超过 30 条。支持 TABLE=数据表、SEMANTIC_MODEL=指标模型、ENTITY=本体实体、LOGICAL_VIEW=逻辑视图；每项传 ResourceType 和 ResourceId。</p>
   */
  Resources?: Array<AnalysisSpaceResourceItem>
  /**
   * <p>示例问题列表（可选；最多 20 条，单条长度不超过 500 字符）</p>
   */
  ExampleQuestions?: Array<string>
  /**
   * <p>分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景）</p>
   */
  SpaceType?: number
  /**
   * <p>TC资源选择计算资源id（通过listComputeResources接口获取）</p>
   */
  ComputeResourceId?: string
  /**
   * <p>计算资源类型标签（通过listComputeResources接口获取）</p>
   */
  ClusterType?: string
  /**
   * <p>嵌出页首页图片 URL（可选；华莱士嵌出界面优化需求）。展示位置：嵌出页首页中部品牌图区。前端上传图片后拿到 URL 再传给后端，后端仅做持久化，不校验图片内容。空串=未设置首页图片。</p>
   */
  HomepageImage?: string
  /**
   * <p>嵌出页首页欢迎语（可选；华莱士嵌出界面优化需求）。展示位置：嵌出页首页顶部标题下方。建议 ≤ 30 字，空串=首页不展示欢迎语。</p>
   */
  WelcomeMessage?: string
  /**
   * <p>用户头像（只接受cos白名单cos.wedata3.hos以及随机头像CDN：cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png）</p>
   */
  Avatar?: string
  /**
   * <p>是否在后台准备数据资产（可选，默认 false）：true 时请求内只做参数校验，智能体置为 PREPARING 后立即返回，资源校验、写入和知识库同步在后台完成，前端轮询 GetAnalysisSpace 的 PrepareStatus；不传保持同步行为</p>
   */
  AsyncPrepare?: boolean
  /**
   * <p>分析报告偏好：TRACEABLE=分析溯源，PRESENTATION=汇报与分享。不传时按当前租户默认规则处理。</p>
   */
  ReportStyle?: string
}

/**
 * 内嵌工作流迭代中的任务运行简要信息
 */
export interface InnerWorkflowTaskRunIterationBrief {
  /**
   * <p>任务运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowTaskRunId?: string
  /**
   * <p>迭代序号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IterationIndex?: string
  /**
   * <p>运行开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>运行结束时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunEndTime?: string
  /**
   * <p>运行状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * <p>运行时长，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunCostTime?: string
  /**
   * <p>运行参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskParams?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
}

/**
 * UpdateFolder返回参数结构体
 */
export interface UpdateFolderResponse {
  /**
   * <p>更新文件夹结果</p>
   */
  Data?: UpdateFolderRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RerunWorkflowRun请求参数结构体
 */
export interface RerunWorkflowRunRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
  /**
   * <p>工作流运行ID，可通过 ListWorkflowRuns 获取。必填</p>
   */
  WorkflowRunId: string
  /**
   * <p>运行类型。必填。取值：1 普通运行，2 高级运行</p>
   */
  RunType: number
  /**
   * <p>运行类型为高级运行时填写的自定义运行参数</p>
   */
  AdvancedParams?: Array<TaskSchedulingParameterBrief>
  /**
   * <p>本次需要重跑指定的任务ID集合，可通过 ListWorkflowTasks 获取，不传默认重跑该工作流下所有任务</p>
   */
  TaskIds?: Array<string>
  /**
   * <p>计划调度时间列表配置</p>
   */
  ScheduledTimeConfig?: ScheduledTimeConfig
}

/**
 * ListTags出参中标签值条目
 */
export interface TagValueItem {
  /**
   * 标签值主键ID
   */
  TagValueId?: string
  /**
   * 所属标签ID
   */
  TagId?: string
  /**
   * 标签值内容
   */
  TagValue?: string
  /**
   * 标签值权重，正整数；值越小排序越靠前，默认为1
   */
  Weight?: number
  /**
   * 创建人腾讯云子账号UIN
   */
  CreateUserUin?: string
  /**
   * 最后修改人腾讯云子账号UIN
   */
  UpdateUserUin?: string
  /**
   * 创建时间（毫秒时间戳）
   */
  CreateTime?: string
  /**
   * 更新时间（毫秒时间戳）
   */
  ModifyTime?: string
}

/**
 * 标签信息
 */
export interface LabelBrief {
  /**
   * 标签名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelKey?: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
  /**
   * 标签名称ID，可通过标签相关接口获取
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelKeyId?: string
  /**
   * 标签值ID，可通过标签相关接口获取
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueId?: string
}

/**
 * CreateLocation请求参数结构体
 */
export interface CreateLocationRequest {
  /**
   * COS 文件事件订阅配置，可选；不设置时不订阅（仅 COS 类型 Location 生效）。设置时先订阅 COS 桶事件投递到 CKafka 再创建 Location，创建失败自动回滚退订
   */
  FileEventSubscription?: CosEventSubscription
}

/**
 * 创建控制台用户组响应
 */
export interface CreateConsoleGroupRsp {
  /**
   * 创建成功的用户组 ID
   */
  GroupId?: string
}

/**
 * 责任人
 */
export interface Owner {
  /**
   * 用户ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 用户名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   *  0:USER, 1:GROUP
   */
  Type?: number
}

/**
 * ExportYaml响应
 */
export interface ExportYamlRsp {
  /**
   * <p>YAML</p>
   */
  YamlContent?: string
  /**
   * <p>类型</p>
   */
  AssetType?: string
  /**
   * <p>名称</p>
   */
  AssetName?: string
}

/**
 * 模型版本信息
 */
export interface ModelVersionInfo {
  /**
   * <p>版本号</p>
   */
  Version?: string
  /**
   * <p>模型版本uri</p>
   */
  Uri?: string
  /**
   * <p>描述信息</p>
   */
  Comment?: string
  /**
   * <p>扩展参数</p>
   */
  Properties?: Array<KVPair>
  /**
   * <p>别名</p>
   */
  Aliases?: Array<string>
  /**
   * <p>审计信息</p>
   */
  Audit?: Audit
  /**
   * <p>数据目录名</p>
   */
  CatalogName?: string
  /**
   * <p>Schema名</p>
   */
  SchemaName?: string
  /**
   * <p>模型名字</p>
   */
  ModelName?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<AssetTagVote>
  /**
   * <p>资产全局唯一ID</p>
   */
  AssetGuid?: string
}

/**
 * GetQuery返回参数结构体
 */
export interface GetQueryResponse {
  /**
   * <p>SQL脚本详情返回</p>
   */
  Data?: QueryRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetAnalysisSpace返回参数结构体
 */
export interface GetAnalysisSpaceResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetAnalysisSpaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetSemanticModel请求参数结构体
 */
export interface GetSemanticModelRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>模型ID，可通过ListSemanticModel接口获取</p>
   */
  Id?: string
  /**
   * <p>模型名称</p>
   */
  Name?: string
}

/**
 * 单个资产打标结果
 */
export interface AttachAssetTagResult {
  /**
   * 该资产打标是否成功
   */
  Success?: boolean
  /**
   * 失败时的错误信息，成功时为空
   */
  Message?: string
}

/**
 * 单个操作项的执行结果。 由 RunWorkflow / RerunWorkflowRun / KillWorkflowRun 共用： RunWorkflow—— WorkflowId / WorkflowName 有值，WorkflowRunId 为本次新创建的运行ID RerunWorkflowRun —— WorkflowId / WorkflowName / WorkflowRunId 均有值 KillWorkflowRun  —— WorkflowId / WorkflowName / WorkflowRunId 均有值
 */
export interface RunActionBrief {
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
   * 操作动作ID，用于追踪具体的执行动作
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunActionId?: string
  /**
   * 失败错误信息，操作失败时返回具体的错误描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * 操作状态，true 表示成功，false 表示失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  OpStatus?: boolean
  /**
   * 工作流运行ID。运行工作流场景为本次新创建的运行ID；重跑 / 终止场景为被操作的运行ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
}

/**
 * 获取视图名称列表响应
 */
export interface ListViewNamesRsp {
  /**
   * 视图名数组
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<NameIdentifier>
  /**
   * 下页分页token信息(base64编码，包含offset、snapshotId等)
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * 查询工作空间用户组用户列表响应
 */
export interface ListWorkspaceGroupUsersRsp {
  /**
   * <p>用户列表</p>
   */
  Items?: Array<GroupUserInfo>
  /**
   * <p>当前页码</p><p>默认值：1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p><p>默认值：10</p>
   */
  PageSize?: number
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>总页数</p>
   */
  TotalPageNumber?: number
}

/**
 * 创建定时任务响应
 */
export interface CreateScheduledTaskRsp {
  /**
   * 创建的任务详情
   */
  Task?: ScheduledTaskDetail
}

/**
 * 根据资产查询标签响应
 */
export interface GetAssetTagsRsp {
  /**
   * 资产标签查询结果列表
   */
  Items?: Array<AssetTagsResult>
  /**
   * 总数
   */
  TotalCount?: number
}

/**
 * GetWorkflowTaskRun请求参数结构体
 */
export interface GetWorkflowTaskRunRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>任务运行ID，可通过 ListWorkflowTaskRuns 获取。必填</p>
   */
  WorkflowTaskRunId: string
  /**
   * <p>内嵌工作流任务运行列表选项（仅限 FOR_EACH 任务使用）。非必填</p>
   */
  InnerWorkflowTaskRunListOption?: InnerWorkflowTaskRunListOption
}

/**
 * AddWorkspaceUsers请求参数结构体
 */
export interface AddWorkspaceUsersRequest {
  /**
   * <p>用户ID</p>
   */
  UserUins: Array<string>
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>角色ID，可通过 ListWorkspaceRoles 接口获取</p>
   */
  RoleIds: Array<string>
}

/**
 * 修改工作空间用户标签响应
 */
export interface UpdateWorkspaceUsersTagsRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 删除Schema的响应
 */
export interface DeleteSchemaRsp {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
}

/**
 * 资源绑定入参项。仅需传入 ResourceType 和 ResourceId；支持 TABLE、 SEMANTIC_MODEL、ENTITY、LOGICAL_VIEW，后端会按类型校验格式并反查对应上游资源。
 */
export interface AnalysisSpaceResourceItem {
  /**
   * <p>资源类型枚举：TABLE=数据表；SEMANTIC_MODEL=指标模型；ENTITY=本体实体；LOGICAL_VIEW=逻辑视图。其他值返回 InvalidParameter.InvalidParameter。</p>
   */
  ResourceType: string
  /**
   * <p>资源稳定唯一标识。TABLE 时为 catalog.schema.table 三段全名；SEMANTIC_MODEL 时为指标模型 ID 字符串；ENTITY 时为实体名称，例如 order_entity；LOGICAL_VIEW 时为逻辑视图 ID 的 int64 字符串形式。</p>
   */
  ResourceId: string
  /**
   * <p>直连TABLE类型数据的数据源id，非直连TABLE此字段为空</p>
   */
  ConnectionId?: string
  /**
   * <p>判断是否是外部数据（联邦型/直连型）-表专用</p>
   */
  IsExternal?: boolean
  /**
   * <p>数据目录来源。METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）</p>
   */
  CatalogSource?: string
}

/**
 * 字典项（key-value映射）
 */
export interface DictItem {
  /**
   * 字典键
   */
  Key?: string
  /**
   * 字典值
   */
  Value?: string
}

/**
 * ListQueryRuns返回参数结构体
 */
export interface ListQueryRunsResponse {
  /**
   * <p>获取SQL脚本运行记录列表返回结果</p>
   */
  Data?: ListQueryRunsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConsoleGroups请求参数结构体
 */
export interface DeleteConsoleGroupsRequest {
  /**
   * 要删除的用户组 ID 列表，单次最多100个；可通过 ListConsoleGroups 接口获取
   */
  GroupIds: Array<string>
}

/**
 * 获取数据目录列表响应
 */
export interface ListCatalogsRsp {
  /**
   * 数据目录列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<Catalog>
  /**
   * 下页分页token
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * GetWorkflow请求参数结构体
 */
export interface GetWorkflowRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
}

/**
 * 截断分区策略
 */
export interface TruncatePartitioning {
  /**
   * 字段名
   */
  FiledName: string
  /**
   * 截取长度
   */
  Width: string
}

/**
 * 删除分析空间响应
 */
export interface DeleteAnalysisSpaceRsp {
  /**
   * 已删除的分析空间唯一标识，与请求中的 AnalysisSpaceId 一致。
   */
  AnalysisSpaceId?: string
  /**
   * 是否删除成功
   */
  Status?: boolean
}

/**
 * ListAnalysisSpaces返回参数结构体
 */
export interface ListAnalysisSpacesResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListAnalysisSpacesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 维度简要信息
 */
export interface SimpleDimensionVO {
  /**
   * <p>维度ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>维度标识</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>维度标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Label?: string
  /**
   * <p>维度类型: 0-普通维度 1-时间维度 2-字典维度</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>维度描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>维度字段名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColName?: string
  /**
   * <p>维度参数JSON</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TypeParam?: DimensionTypeParamVO
  /**
   * <p>字典编码ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictCodeId?: string
  /**
   * <p>来源ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceId?: string
  /**
   * <p>来源表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source?: SourceVO
  /**
   * <p>负责人ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * <p>负责人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * <p>更新时间（毫秒时间戳）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>逻辑视图ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewId?: string
  /**
   * <p>逻辑视图名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewName?: string
  /**
   * <p>来源类型: 0-数据表 1-逻辑视图</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCategory?: number
  /**
   * <p>是否有该维度的查询权限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HasColumnPermission?: boolean
  /**
   * 维度关联的全部来源字段（指标详情/模型详情的维度展示用），物理表和逻辑视图均支持多个、可混合
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceList?: Array<DimensionSourceVO>
  /**
   * 关联来源数量（= SourceList 长度，单来源维度为 1）
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCount?: number
}

/**
 * UpdateSchema返回参数结构体
 */
export interface UpdateSchemaResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateSchemaRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFile请求参数结构体
 */
export interface CreateFileRequest {
  /**
   * <p>工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId</p>
   */
  WorkspaceId: string
  /**
   * <p>文件名，含后缀，最长 255 字节。不能以 . 或 .. 开头/结尾，不能含空格与控制字符</p>
   */
  FileName: string
  /**
   * <p>父文件夹路径，以 / 开头、末尾不带 /，根目录传 /。来源：ListFiles 接口返回的 Path</p>
   */
  ParentFolderPath?: string
  /**
   * <p>文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType</p>
   */
  FileType?: string
  /**
   * <p>文件运行配置</p>
   */
  FileConfig?: FileConfig
  /**
   * <p>绑定的 BundleId。来源：ListBundles 接口返回的 BundleId</p>
   */
  BundleId?: string
  /**
   * <p>绑定的 BundleInfo，JSON 字符串</p>
   */
  BundleInfo?: string
  /**
   * <p>文件初始内容。不传则按FileType 生成默认内容</p>
   */
  Storage?: FileStorage
  /**
   * 是否将 Storage 中的 ZIP 文件异步解压创建，默认 false。true 时异步作业由 Workspace 负责全生命周期，响应仅通过 AsyncOperation 返回作业信息（FileId 为空）；作业进度查询由基础平台 WS 接口实现，不在本协议中定义。
   */
  ExtractArchive?: boolean
}

/**
 * UpdateCompute返回参数结构体
 */
export interface UpdateComputeResponse {
  /**
   * <p>更新计算资源返回结果</p>
   */
  Data?: UpdateComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 简要指标
 */
export interface SimpleMetricVO {
  /**
   * 指标ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 指标英文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 指标标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Label?: string
  /**
   * 指标业务口径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 指标技术口径
注意：此字段可能返回 null，表示取不到有效值。
   */
  CalculateDescription?: string
  /**
   * 指标备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Note?: string
  /**
   * 指标等级: 0-未定义 1-T1 2-T2 3-T3
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricLevel?: number
  /**
   * 指标类型: 0-简单指标 1-派生指标 2-转化指标 3-比例指标 4-累积指标等
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * 技术负责人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DevelopOwnerId?: string
  /**
   * 技术负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DevelopOwnerName?: string
  /**
   * 业务负责人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessOwnerId?: string
  /**
   * 业务负责人名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessOwnerName?: string
  /**
   * 元数据状态: 3-草稿 1-已发布 2-已下线
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetadataStatus?: number
  /**
   * 指标首字母索引
注意：此字段可能返回 null，表示取不到有效值。
   */
  Index?: string
  /**
   * 偏移窗口
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffsetWindow?: OffsetWindowVO
  /**
   * 指标过滤条件
注意：此字段可能返回 null，表示取不到有效值。
   */
  Filter?: string
  /**
   * 来源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceId?: string
  /**
   * 依赖指标SourceId列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedSourceIdList?: Array<string>
  /**
   * <p>逻辑视图 ID（与 SourceId 二选一，SourceCategory=1 时有值）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewId?: string
  /**
   * <p>来源类型：0-数据源表 1-逻辑视图</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCategory?: number
  /**
   * <p>依赖的简单指标的 LogicalViewId 列表（仅衍生指标有值，与 RelatedSourceIdList 互补：衍生指标可同时依赖数据表指标和逻辑视图指标，前端需两个列表都读取才能拿到完整的依赖来源集合）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedLogicalViewIdList?: Array<string>
}

/**
 * 删除定时任务响应
 */
export interface DeleteScheduledTaskRsp {
  /**
   * 删除是否成功
   */
  Status?: boolean
}

/**
 * 查询会话任务状态的单条查询项
 */
export interface SessionStatusQueryItem {
  /**
   * 沙箱 Runtime ID
   */
  RuntimeId?: string
  /**
   * 对话 Session ID
   */
  SessionId?: string
}

/**
 * ListCatalogs返回参数结构体
 */
export interface ListCatalogsResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListCatalogsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取schema详情的响应
 */
export interface GetSchemaRsp {
  /**
   * schema详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Schema?: Schema
}

/**
 * 角色权限
 */
export interface RolePermission {
  /**
   * <p>模块ID，须为当前租户已开通的功能模块（叶子节点）的模块ID（层级编码字符串，如 101=快速开始、109=工作流、116101103=工作空间管理_角色权限），非法值返回 InvalidParameterValue。模块清单获取方式：调用 ListWorkspaceModules 接口查询工作空间模块列表，取返回 Items[].ModuleId 字段（IsLeaf 为 true 的叶子节点）；也可通过控制台「工作空间设置-角色权限」页面查看</p>
   */
  ModuleId?: string
  /**
   * <p>模块访问权限，单值：R=只读，RW=读写，RWD=读写删除，N=无权限</p>
   */
  Permissions?: string
}

/**
 * GetModelVersion返回参数结构体
 */
export interface GetModelVersionResponse {
  /**
   * <p>获取模型结果</p>
   */
  Data?: GetModelVersionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListConsoleUsers请求参数结构体
 */
export interface ListConsoleUsersRequest {
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，最小10，最大100</p>
   */
  PageSize?: number
  /**
   * <p>用户名称与 UIN 模糊匹配</p>
   */
  UserKeyword?: string
  /**
   * <p>用于过滤角色关联的用户</p><p>枚举值：</p><ul><li>2001： 控制台管理员</li><li>2002： 控制台成员</li></ul><p>可通过 ListConsoleRoles 接口获取</p>
   */
  RoleIds?: Array<string>
  /**
   * <p>多字段排序，如 [{Name: &#39;CreateTime&#39;, Direction: &#39;Desc&#39;}, {Name: &#39;UserName&#39;, Direction: &#39;Asc&#39;}]，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * UpdateModel返回参数结构体
 */
export interface UpdateModelResponse {
  /**
   * 返回结果
   */
  Data?: UpdateModelRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改标签响应
 */
export interface UpdateTagsRsp {
  /**
   * 响应消息
   */
  Message?: string
  /**
   * 受影响的标签ID列表
   */
  TagIds?: Array<string>
}

/**
 * GetView请求参数结构体
 */
export interface GetViewRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>View名称</p>
   */
  ViewName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * 数据源连接ID，可选（融合版新增字段）；非空 → 走分析版路径（CONNECTION），从直连数据源实时查询 view 详情；空 / 缺省 → 由 CatalogSource 决定路由，未传 CatalogSource 时默认走专业版 TCLake（METALAKE）路径
   */
  ConnectionId?: string
  /**
   * 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS；路由优先级：显式非空 CatalogSource > 非空 ConnectionId（视为 CONNECTION）> 默认 METALAKE；说明：CatalogSource 非空时，ConnectionId 将被忽略，仅当 CatalogSource 为空且 ConnectionId 非空时才按 CONNECTION 兜底路由。
   */
  CatalogSource?: string
}

/**
 * CreateSemanticModel请求参数结构体
 */
export interface CreateSemanticModelRequest {
  /**
   * <p>YAML</p>
   */
  YamlContent: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>异步开关,缺省false保持同步;true时始终返回TaskId+TaskStatus=RUNNING</p>
   */
  Async?: boolean
}

/**
 * 用户基础展示信息
 */
export interface StandardUserInfo {
  /**
   * 用户UIN
   */
  UserUin?: string
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 昵称
   */
  Nickname?: string
  /**
   * 0: 普通用户 1: entraId用户
   */
  UserTag?: string
}

/**
 * UpdateEntityPermission返回参数结构体
 */
export interface UpdateEntityPermissionResponse {
  /**
   * <p>响应数据</p>
   */
  Data?: UpdateEntityPermissionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateWorkflowRsp
 */
export interface UpdateWorkflowRsp {
  /**
   * 更新状态，true 表示成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * ListLocations返回参数结构体
 */
export interface ListLocationsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListLocationsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetTables返回参数结构体
 */
export interface GetTablesResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetTablesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetSchema请求参数结构体
 */
export interface GetSchemaRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * DeleteCompute返回参数结构体
 */
export interface DeleteComputeResponse {
  /**
   * 删除计算资源返回结果
   */
  Data?: DeleteComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签关联的脱敏策略简要信息（ListTags 返回的 Items[].MaskPolicy）
 */
export interface TagMaskPolicyBrief {
  /**
   * 脱敏策略 ID（前端用于跳转脱敏策略详情页）
   */
  PolicyId?: string
  /**
   * 脱敏策略名称
   */
  PolicyName?: string
  /**
   * 关联建立时间（13位时间戳）
   */
  BindTime?: string
}

/**
 * UpdateScheduledTask返回参数结构体
 */
export interface UpdateScheduledTaskResponse {
  /**
   * <p>更新后的定时任务详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: UpdateScheduledTaskRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Schema信息
 */
export interface Schema {
  /**
   * <p>schema名称</p>
   */
  Name: string
  /**
   * <p>描述。注意：此字段可能返回null，表示取不到有效值</p>
   */
  Comment?: string
  /**
   * <p>属性。注意：此字段可能返回null，表示取不到有效值</p>
   */
  Properties?: Array<KVPair>
  /**
   * <p>审计信息。注意：此字段可能返回null，表示取不到有效值</p>
   */
  Audit?: Audit
  /**
   * <p>owner信息</p>
   */
  MetaOwner?: MetaOwner
  /**
   * <p>资产全局唯一ID，通过WedataAssetUIDUtils.generateUID生成</p>
   */
  AssetGuid?: string
  /**
   * <p>当前用户对该schema的权限信息。注意：此字段可能返回null，请求中未开启FetchPermissions时不返回</p>
   */
  PermissionDetail?: PermissionDetail
  /**
   * <p>标签信息列表。注意：此字段可能返回null，请求中未开启FetchTags时不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * UpdateFolder请求参数结构体
 */
export interface UpdateFolderRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>待更新文件夹</p>
   */
  Folder?: FolderLocator
  /**
   * <p>操作类型</p><p>枚举值：</p><ul><li>1： 重命名</li><li>2： 移动</li></ul>
   */
  OperationType?: string
  /**
   * <p>重命名后的文件名，OperationType = 1时生效</p>
   */
  FolderName?: string
  /**
   * <p>移动的目的文件夹，OperationType = 2时生效</p>
   */
  TargetParent?: FolderLocator
}

/**
 * 维度来源绑定。一个维度可关联多个表/逻辑视图字段，每条绑定描述该来源下的字段信息；物理表和逻辑视图均支持多个、可混合。多来源必须在同一个目录（catalog）下，数据源与目录来源统一取顶层 DimensionVO 对应字段
 */
export interface DimensionSourceVO {
  /**
   * 绑定记录 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 来源类型：0-数据表 1-逻辑视图
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCategory?: number
  /**
   * 来源表信息（SourceCategory=0 时有值），含库名/表名/catalog
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source?: SourceVO
  /**
   * 逻辑视图 ID（SourceCategory=1 时有值）
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewId?: string
  /**
   * 逻辑视图名称（SourceCategory=1 时有值）
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewName?: string
  /**
   * 该来源下的维度字段名（各来源的列名可以不同）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColName?: string
  /**
   * 该来源下的字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColType?: string
  /**
   * 该来源下的字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColDesc?: string
  /**
   * 该来源下的虚拟字段表达式；非空即虚拟字段；多来源限定同一目录，数据源/目录来源见顶层 DimensionVO 对应字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  Expression?: string
  /**
   * 该来源下是否分区字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionCol?: boolean
  /**
   * 是否主绑定：字典取值来源、旧协议单值字段（ColName、Source）的取值来源；SourceList 中恰有一条为 true
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrimaryBinding?: boolean
}

/**
 * UpdateView请求参数结构体
 */
export interface UpdateViewRequest {
  /**
   * 数据目录名称，必填
   */
  CatalogName: string
  /**
   * 数据库名称，必填
   */
  SchemaName: string
  /**
   * View名，必填
   */
  ViewName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
  /**
   * 新名称，可选，为空表示不修改名称
   */
  NewName?: string
  /**
   * 新描述，可选，为空表示不修改注释
   */
  NewComment?: string
  /**
   * 数据源连接ID，可选（融合版新增字段）
   */
  ConnectionId?: string
  /**
   * 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS；路由优先级：显式非空 CatalogSource > 非空 ConnectionId（视为 CONNECTION）> 默认 METALAKE；行为说明：METALAKE 下发 tcLake 引擎（支持改视图名+描述）；CONNECTION 外接直连数据源不支持修改视图，一律返回 CATALOG_SOURCE_NOT_SUPPORTED；SETATS 待支持。
   */
  CatalogSource?: string
}

/**
 * DeleteAnalysisSpace返回参数结构体
 */
export interface DeleteAnalysisSpaceResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: DeleteAnalysisSpaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCatalog返回参数结构体
 */
export interface CreateCatalogResponse {
  /**
   * <p>创建catalog响应</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CreateCatalogRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteConsoleGroups返回参数结构体
 */
export interface DeleteConsoleGroupsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: DeleteConsoleGroupsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内嵌工作流任务运行详情（仅限 FOR_EACH 任务）
 */
export interface InnerWorkflowTaskRun {
  /**
   * 当前页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页大小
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
  /**
   * 迭代运行列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<InnerWorkflowTaskRunIteration>
  /**
   * 迭代次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  IterationCount?: number
  /**
   * 失败次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailureCount?: number
  /**
   * 成功次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuccessCount?: number
  /**
   * 内嵌工作流ID，可通过 ListWorkflows 获取
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerWorkflowId?: string
  /**
   * 内嵌任务ID，可通过 ListWorkflowTasks 获取
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTaskId?: string
  /**
   * 内嵌任务运行状态数量统计（实例业务枚举键值对列表）
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTaskRunBizEnumInfos?: Array<ScheduleBizEnumBrief>
}

/**
 * 查询会话任务状态响应
 */
export interface GetSessionStatusRsp {
  /**
   * 结果列表，与请求 Items 顺序一致
   */
  Items?: Array<SessionStatusItem>
}

/**
 * SQL脚本运行记录
 */
export interface QueryRun {
  /**
   * <p>结束时间戳(毫秒)</p>
   */
  EndTime?: string
  /**
   * <p>运行失败的错误信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>子查询执行记录</p>
   */
  Executions?: Array<QueryRunExecution>
  /**
   * <p>SQL脚本ID</p>
   */
  QueryId?: string
  /**
   * <p>运行记录ID</p>
   */
  RunId?: string
  /**
   * <p>运行记录名称</p>
   */
  RunName?: string
  /**
   * <p>开始时间戳(毫秒)</p>
   */
  StartTime?: string
  /**
   * <p>运行状态</p><p>枚举值：</p><ul><li>FAILED： 运行失败</li><li>RUNNING： 运行中</li></ul>
   */
  Status?: string
  /**
   * <p>执行耗时(毫秒)</p>
   */
  TimeCost?: string
  /**
   * <p>SQL语法标记快照：SPARK_SQL-Spark SQL语法(默认)，DORIS_SQL-Doris SQL语法</p><p>枚举值：</p><ul><li>SPARK_SQL： Spark SQL语法</li><li>DORIS_SQL： Doris SQL语法</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlSyntax?: string
}

/**
 * UpdateWorkspaceGroupsRoles请求参数结构体
 */
export interface UpdateWorkspaceGroupsRolesRequest {
  /**
   * 用户组ID，可通过 ListWorkspaceGroups 接口获取
   */
  GroupIds: Array<string>
  /**
   * 工作空间ID
   */
  WorkspaceId: string
  /**
   * 角色ID，可通过 ListWorkspaceRoles 接口获取
   */
  RoleIds: Array<string>
}

/**
 * 批量移除工作空间用户响应
 */
export interface RemoveWorkspaceUsersRsp {
  /**
   * <p>请求已完成处理；即使部分失败也为 true，逐个结果以 SuccessUins/FailItems 为准</p>
   */
  Status?: boolean
  /**
   * <p>移除成功的用户 UIN 列表</p>
   */
  SuccessUins?: Array<string>
  /**
   * <p>失败项列表（Item 为用户 UIN，FailReason 为失败原因）</p>
   */
  FailItems?: Array<CommonFailItem>
}

/**
 * DeleteVolume返回参数结构体
 */
export interface DeleteVolumeResponse {
  /**
   * <p>删除结果</p>
   */
  Data?: DeleteVolumeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 元数据采集调度配置
 */
export interface MetaCollectTriggerConfig {
  /**
   * <p>周期类型，必填。取值：</p><ul><li>ONE_TIME_CYCLE：一次性（不周期触发，创建时立即运行一次，CrontabExpression 不填）</li><li>HOUR_CYCLE：每小时，CrontabExpression 形如 0 30 * * * ?</li><li>DAY_CYCLE：每天，CrontabExpression 形如 0 0 2 * * ?</li><li>WEEK_CYCLE：每周，CrontabExpression 形如 0 0 2 ? * MON,THU</li><li>MONTH_CYCLE：每月，CrontabExpression 形如 0 0 2 1,15,L * ?</li></ul><p>不支持分钟级、年级周期；最小触发间隔 1 小时</p>
   */
  CycleType: string
  /**
   * <p>配置方式，选填。仅支持 COMMON（常规，按 CycleType 配置周期），不填默认 COMMON</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigMode?: string
  /**
   * <p>Cron 表达式（Quartz 6 段：秒 分 时 日 月 周），CycleType 非 ONE_TIME_CYCLE 时必填；须与 CycleType 及 Minute / Hour / WeekDays / MonthDays 明细一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CrontabExpression?: string
  /**
   * <p>调度时区（IANA 时区名），选填，如 Asia/Shanghai、UTC；不填默认 Asia/Shanghai</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchedulerTimeZone?: string
  /**
   * <p>调度生效起始时间（毫秒时间戳），选填，0 表示不限</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>调度生效截止时间（毫秒时间戳），选填，0 表示不限；非 0 时必须大于 StartTime</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>周期明细-分钟（0~59），选填；HOUR_CYCLE 时用于前端回显，须与 CrontabExpression 分钟位一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Minute?: number
  /**
   * <p>周期明细-小时（0~23），选填；DAY_CYCLE / WEEK_CYCLE / MONTH_CYCLE 时用于前端回显，须与 CrontabExpression 小时位一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hour?: number
  /**
   * <p>周期明细-星期，选填；WEEK_CYCLE 时用于前端回显。取值 1~7（1=周一 … 7=周日），须与 CrontabExpression 星期位一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WeekDays?: Array<number | bigint>
  /**
   * <p>周期明细-日期，选填；MONTH_CYCLE 时用于前端回显。取值 1~31，-1 表示月末（Cron 中的 L），须与 CrontabExpression 日期位一致</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonthDays?: Array<number | bigint>
}

/**
 * 更新工作空间角色结果
 */
export interface UpdateWorkspaceRoleResult {
  /**
   * 更新工作空间角色是否成功
   */
  Status?: boolean
}

/**
 * 分区结构
 */
export interface Partitioning {
  /**
   * 转换策略
   */
  Strategy?: string
  /**
   * 分桶策略参数
   */
  NumBuckets?: number
  /**
   * 字段名称
   */
  FieldNames?: Array<string>
  /**
   * 策略参数
   */
  Width?: number
  /**
   * 字段名称
   */
  FieldName?: Array<string>
  /**
   * 按年分区策略
   */
  YearPartitioning?: SingleFieldPartitioning
  /**
   * 按月分区策略
   */
  MonthPartitioning?: SingleFieldPartitioning
  /**
   * 按天分区策略
   */
  DayPartitioning?: SingleFieldPartitioning
  /**
   * 按小时分区策略
   */
  HourPartitioning?: SingleFieldPartitioning
  /**
   * 按字段分区策略
   */
  IdentityPartitioning?: SingleFieldPartitioning
  /**
   * 列表分区策略
   */
  ListPartitioning?: ListPartitioning
  /**
   * 范围分区策略
   */
  RangePartitioning?: RangePartitioning
  /**
   * 分桶分区策略
   */
  BucketPartitioning?: BucketPartitioning
  /**
   * 截断分区策略
   */
  TruncatePartitioning?: TruncatePartitioning
}

/**
 * DeleteFile请求参数结构体
 */
export interface DeleteFileRequest {
  /**
   * <p>工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId</p>
   */
  WorkspaceId: string
  /**
   * <p>文件 ID。来源：CreateFile / ListFiles / GetFile 接口返回的 FileId</p>
   */
  FileId: string
  /**
   * <p>文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType</p>
   */
  FileType?: string
}

/**
 * GetCatalog返回参数结构体
 */
export interface GetCatalogResponse {
  /**
   * <p>catalog详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetCatalogRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SQL脚本存储信息
 */
export interface QueryStorage {
  /**
   * <p>SQL脚本内容，Content 必须改传 base64</p>
   */
  Content?: string
  /**
   * <p>存储path</p>
   */
  StoragePath?: string
  /**
   * <p>存储类型，参考 platform_business.Workspace.StorageType</p><p>枚举值：</p><ul><li>1： 读/写请求中携带文件内容</li><li>2： 存储是cos</li></ul>
   */
  StorageType?: number
}

/**
 * ListConsoleGroups返回参数结构体
 */
export interface ListConsoleGroupsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListConsoleGroupsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetSemanticModel响应V4
 */
export interface GetSemanticModelRsp {
  /**
   * 语义模型详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Model?: SemanticModelVO
}

/**
 * 视图信息
 */
export interface ViewInfo {
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * 字段信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<ColumnInfo>
  /**
   * 属性值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<KVPair>
  /**
   * 编辑者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Audit?: Audit
  /**
   * owner信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaOwner?: MetaOwner
  /**
   * 资产全局唯一ID
   */
  AssetGuid?: string
  /**
   * 当前用户对该实体的权限信息
   */
  PermissionDetail?: PermissionDetail
  /**
   * 标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * CreateScheduledTask返回参数结构体
 */
export interface CreateScheduledTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: CreateScheduledTaskRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLocation请求参数结构体
 */
export interface DeleteLocationRequest {
  /**
   * 存储位置名，必填
   */
  LocationName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
}

/**
 * DisableSemanticModel请求参数结构体
 */
export interface DisableSemanticModelRequest {
  /**
   * <p>YAML</p>
   */
  YamlContent: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * 查询工作空间列表响应
 */
export interface ListWorkspacesRsp {
  /**
   * <p>工作空间列表</p>
   */
  Items?: Array<WorkspaceInfo>
  /**
   * <p>当前页码</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p>
   */
  PageSize?: number
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>总页数</p>
   */
  TotalPageNumber?: number
  /**
   * <p>是否控制台管理员</p>
   */
  IsConsoleAdmin?: boolean
}

/**
 * 范围分区
 */
export interface RangePartition {
  /**
   * 分区名
   */
  Name: string
  /**
   * 下界
   */
  Lower: Literal
  /**
   * 上界
   */
  Upper: Literal
  /**
   * 属性
   */
  Properties?: Array<KVPair>
}

/**
 * CreateSemanticModel返回参数结构体
 */
export interface CreateSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: YamlOpRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSchema请求参数结构体
 */
export interface DeleteSchemaRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。分析版catalog不支持删除schema，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * UpdateConsoleUsers请求参数结构体
 */
export interface UpdateConsoleUsersRequest {
  /**
   * <p>用户 UIN 列表，单次最多100个</p>
   */
  UserUins: Array<string>
  /**
   * <p>角色 ID 列表</p><p>枚举值：</p><ul><li>2001： 控制台管理员</li><li>2002： 控制台成员</li></ul><p>可通过 ListConsoleRoles 接口获取</p>
   */
  RoleIds: Array<string>
}

/**
 * ListScheduledTaskLogs请求参数结构体
 */
export type ListScheduledTaskLogsRequest = null

/**
 * GetWorkflowTaskRunRsp
 */
export interface GetWorkflowTaskRunRsp {
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>任务运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowTaskRunId?: string
  /**
   * <p>运行状态。取值参考工作流任务运行状态枚举，如 Pending / Running / Succeeded / Failed / Killed</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * <p>工作空间ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeName?: string
  /**
   * <p>任务版本ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskVersionId?: string
  /**
   * <p>触发类型</p><p>枚举值：</p><ul><li>Scheduler： 调度触发</li><li>Manual： 手动触发</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: string
  /**
   * <p>所属资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
  /**
   * <p>运行用户UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * <p>运行用户名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserName?: string
  /**
   * <p>创建人UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
  /**
   * <p>执行平台执行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * <p>创建时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>依赖任务完成时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependenceFinishedTime?: string
  /**
   * <p>运行开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>运行结束时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunEndTime?: string
  /**
   * <p>运行时长，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunCostTime?: string
  /**
   * <p>等待时长（依赖就绪到开始运行的等待耗时），单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitTime?: string
  /**
   * <p>下发执行平台时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IssueTime?: string
  /**
   * <p>时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeZone?: string
  /**
   * <p>依赖上游任务ID列表。保留字段，暂时返回为[]</p><p>保留字段，暂时返回为[]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnList?: Array<string>
  /**
   * <p>运行参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunParams?: string
  /**
   * <p>任务扩展信息，包含脚本路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeExtensions?: string
  /**
   * <p>任务X坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate?: number
  /**
   * <p>任务Y坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate?: number
  /**
   * <p>重试次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryTimes?: number
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>重跑次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RerunTimes?: number
  /**
   * <p>是否最新一次运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsLatestRun?: boolean
  /**
   * <p>资源组信息列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupInfoList?: Array<ResourceGroupInfo>
  /**
   * <p>错误消息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMessage?: string
  /**
   * <p>运行结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunResult?: string
  /**
   * <p>内嵌工作流任务运行详情（仅限 FOR_EACH 任务，其他任务类型不返回该字段）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerWorkflowTaskRun?: InnerWorkflowTaskRun
  /**
   * <p>计划调度时间</p><p>参数格式：毫秒时间戳（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduledTime?: string
  /**
   * <p>工作流调度文件到达方式配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileArrivalConfig?: FileArrivalConfig
  /**
   * <p>任务输出参数（JSON 字符串）。物理任务来自执行平台 BatchDescribeJobMetaData 的 ParamJson，质量任务取 RunResult。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputParams?: string
}

/**
 * 删除计算资源返回结果
 */
export interface DeleteComputeRsp {
  /**
   * 是否存在运行中的任务（强制删除场景下返回）
   */
  HasRunningTasks?: boolean
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 训练数据配置
 */
export interface TrainingData {
  /**
   * Catalog名称（必填，三段式第一部分），可通过 ListCatalogs 接口获取（返回 Items[].Name）
   */
  Catalog: string
  /**
   * Schema名称（必填，三段式第二部分），可通过 ListSchemas 接口获取（返回 Items[].Name）
   */
  Schema: string
  /**
   * Table名称（必填，三段式第三部分），可通过 ListTables 接口获取（返回 Items[].Name）
   */
  Table: string
  /**
   * 目标标签列（必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；分类为结果列、回归为标签列、时序预测为预测目标列
   */
  TargetLabel?: Label
  /**
   * 忽略的列（可选），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）
   */
  DiscardedLabels?: Array<Label>
  /**
   * 时序预测 时间列（可选，仅预测类型需要），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）
   */
  PredictionLabel?: Label
  /**
   * 时间间隔单位
   */
  EvaluationInterval?: string
  /**
   * 时序步长
   */
  ForecastHorizon?: number
  /**
   * 结果集Catalog名称（可选，三段式第一部分），可通过 ListCatalogs 接口获取（返回 Items[].Name）
   */
  StorageCatalog?: string
  /**
   * 结果集Schema名称（可选，三段式第二部分），可通过 ListSchemas 接口获取（返回 Items[].Name）
   */
  StorageSchema?: string
  /**
   * 结果集Table名称（可选，三段式第三部分），可通过 ListTables 接口获取（返回 Items[].Name）
   */
  StorageTable?: string
  /**
   * 选中的列（可选），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）
   */
  SelectedLabels?: Array<Label>
  /**
   * 特征查找配置
   */
  FeatureLookup?: Array<FeatureLookup>
}

/**
 * ListEntityPermissions请求参数结构体
 */
export interface ListEntityPermissionsRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>实体ID，目标资源的唯一标识，与 EntityType 对应；可通过对应资源类型的列表接口获取，如工作流可通过 ListWorkflows、文件/文件夹可通过 ListFiles、数据连接可通过 ListConnections、仪表盘可通过 ListDashboards、计算资源可通过 ListComputes、离线接入任务可通过 ListBatchIngestionTasks 获取。</p>
   */
  EntityId: string
  /**
   * <p>实体类型。取值范围可通过 ListEntityTypeMetas 接口查询（返回当前工作空间支持的全部实体类型），常见取值如 WORKFLOW（工作流）、FOLDER（文件夹）、FILE（文件）、DASHBOARD（仪表盘）等。</p><p>传入取值范围外的类型时，接口返回空列表而非报错。</p>
   */
  EntityType: string
  /**
   * <p>页码，默认1，小于1时按1处理</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量，默认10，取值范围为 [10,200]，越界时自动收敛到边界值</p>
   */
  PageSize?: number
}

/**
 * GetQueryRun请求参数结构体
 */
export interface GetQueryRunRequest {
  /**
   * <p>子查询执行ID（对应底层 JobExecutionId），必填。来源：ListQueryRuns 接口返回的 ExecutionId</p>
   */
  ExecutionId: string
  /**
   * <p>运行记录ID（对应底层 JobId），必填。来源：ListQueryRuns 接口返回的 RunId</p>
   */
  RunId: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
}

/**
 * 任务依赖简要信息
 */
export interface DependOnBrief {
  /**
   * 任务ID，可通过 ListWorkflowTasks 获取
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 任务名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
}

/**
 * 文件夹定位器
 */
export interface FolderLocator {
  /**
   * <p>节点id</p>
   */
  FolderId?: string
  /**
   * <p>节点path</p>
   */
  PathName?: string
}

/**
 * ListWorkspaceGroups返回参数结构体
 */
export interface ListWorkspaceGroupsResponse {
  /**
   * <p>工作空间用户组列表</p>
   */
  Data?: ListWorkspaceGroupsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateTableColumn请求参数结构体
 */
export interface UpdateTableColumnRequest {
  /**
   * <p>数据目录名称，必填</p>
   */
  CatalogName: string
  /**
   * <p>数据库名称，必填</p>
   */
  SchemaName: string
  /**
   * <p>表名，必填</p>
   */
  TableName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>字段描述列表，必填</p>
   */
  Columns: Array<ColumnBrief>
  /**
   * <p>数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 获取table列表响应
 */
export interface ListTablesRsp {
  /**
   * tabl列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TableInfo>
  /**
   * 下页分页token
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * 文件存储
 */
export interface FileStorage {
  /**
   * 存储类型
   */
  StorageType?: number
  /**
   * 存储路径
   */
  StoragePath?: string
  /**
   * 文件内容
   */
  Content?: string
}

/**
 * 修改数据卷信息响应
 */
export interface UpdateVolumeRsp {
  /**
   * 更新后的数据卷信息
   */
  Volume?: Volume
}

/**
 * 修改标签值入参
 */
export interface UpdateTagValueInfo {
  /**
   * 标签值ID（必填）；0 表示新增；来源：ListTags 返回的 Items[].TagValues[].TagValueId
   */
  TagValueId: number
  /**
   * 标签值内容（可选，不传则保持原值）
   */
  TagValue?: string
  /**
   * 标签值权重（可选，不传则保持原值）
   */
  Weight?: number
  /**
   * 删除标志：true-删除该标签值，false-保留
   */
  DeleteFlag?: boolean
}

/**
 * FeatureLookup
 */
export interface FeatureLookup {
  /**
   * 特征表全名（必填，三段式：catalog.schema.table_name），可通过 ListCatalogs、ListSchemas、ListTables 接口获取
   */
  TableName?: string
  /**
   * 关联键（必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；事实表中用于 join 特征表 primary key 的列名；事实表与特征表 PK 列名一致时填一个，不一致时数量需与特征表 PK 一致
   */
  LookupKey?: Array<string>
  /**
   * 时间戳关联键（可选，TimeSeries 特征表 / point-in-time join 时必填），列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）；时序预测场景下若不指定，运行时默认使用事实表的 TimestampColumn
   */
  TimestampLookupKey?: string
  /**
   * 特征列名列表，列名可通过 GetTable 接口获取（返回 Table.Columns[].Name）
   */
  FeatureNames?: Array<string>
}

/**
 * 直连目录创建后的自动元数据采集配置。
 */
export interface CatalogAutoCollectConfig {
  /**
   * 计算资源ID，必填；目录落库后由采集编排校验，资源可用性及网络等由采集流程校验。
   */
  ResourceGroupId: string
  /**
   * 采集调度配置，必填；复用现有 MetaCollectTriggerConfig，目录落库后由既有采集校验。
   */
  TriggerConfig: MetaCollectTriggerConfig
}

/**
 * ListScheduledTaskLogs返回参数结构体
 */
export interface ListScheduledTaskLogsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetAssetTags返回参数结构体
 */
export interface GetAssetTagsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetAssetTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateQuery请求参数结构体
 */
export interface UpdateQueryRequest {
  /**
   * <p>SQL脚本ID，必填 来源CreateQuery / ListQueryRuns 接口返回的 QueryId</p>
   */
  QueryId: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>SQL脚本配置</p>
   */
  QueryConfig?: QueryConfig
  /**
   * <p>SQL脚本存储信息</p>
   */
  Storage?: QueryStorage
}

/**
 * 监控指标配置
 */
export interface MonitorMetricBrief {
  /**
   * 监控指标 ID，创建时无需传入，由服务端生成
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorMetricId?: string
  /**
   * 告警的监控对象类型，如工作流、任务等，当前支持 1. WORKFLOW 2. TASK
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMonitorType?: string
  /**
   * 监控指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metrics?: Array<MonitorMetricItem>
}

/**
 * 参数键值对
 */
export interface ParamInfo {
  /**
   * 参数ID，创建时无需传入，由服务端生成
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamId?: string
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey?: string
  /**
   * 参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamValue?: string
}

/**
 * AddWorkspaceUsers返回参数结构体
 */
export interface AddWorkspaceUsersResponse {
  /**
   * <p>结果</p>
   */
  Data?: PlatformStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateFunction返回参数结构体
 */
export interface UpdateFunctionResponse {
  /**
   * 返回结果
   */
  Data?: UpdateFunctionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作空间信息
 */
export interface WorkspaceInfo {
  /**
   * 工作空间ID
   */
  WorkspaceId?: string
  /**
   * 工作空间名称
   */
  WorkspaceName?: string
  /**
   * 工作空间描述
   */
  Description?: string
  /**
   * 工作空间地域（如 ap-guangzhou）
   */
  WorkspaceRegion?: string
  /**
   * 工作空间状态：0=未指定 1=创建中 2=创建失败 3=正常运行中 4=已删除
   */
  Status?: number
  /**
   * 失败原因（Status=2 创建失败时有值）
   */
  ErrorReason?: string
  /**
   * 创建者信息
   */
  Creator?: StandardUserInfo
  /**
   * 创建时间，毫秒时间戳
   */
  CreateTime?: string
  /**
   * 更新时间，毫秒时间戳
   */
  UpdateTime?: string
  /**
   * 当前用户是否拥有该工作空间的访问权限
   */
  HasAccess?: boolean
}

/**
 * CreateCompute返回参数结构体
 */
export interface CreateComputeResponse {
  /**
   * <p>创建计算资源返回结果</p>
   */
  Data?: CreateComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkflowTaskRuns请求参数结构体
 */
export interface ListWorkflowTaskRunsRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>任务ID，可通过 ListWorkflowTasks 获取。非必填，精确匹配。与 WorkflowRunId 至少传一个：仅传 TaskId 时查询该任务的全部运行历史。</p>
   */
  TaskId?: string
  /**
   * <p>工作流运行ID，可通过 ListWorkflowRuns 获取。非必填，精确匹配。与 TaskId 至少传一个：仅传 WorkflowRunId 时查询该次工作流运行下的全部任务运行。</p>
   */
  WorkflowRunId?: string
  /**
   * <p>分页页码，从 1 开始。非必填，默认 1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小。非必填，默认 10，取值范围 [10, 200]</p>
   */
  PageSize?: number
}

/**
 * 列表分区策略
 */
export interface ListPartitioning {
  /**
   * 分区字段
   */
  FiledNames: Array<string>
  /**
   * 分区
   */
  Assignments: Array<ListPartition>
}

/**
 * CreateExperiment返回参数结构体
 */
export interface CreateExperimentResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: CreateExperimentRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkspaces请求参数结构体
 */
export interface ListWorkspacesRequest {
  /**
   * <p>工作空间ID精确匹配</p>
   */
  WorkspaceId?: string
  /**
   * <p>工作空间名称模糊匹配</p>
   */
  WorkspaceKeyword?: string
  /**
   * <p>工作空间状态过滤（多选）：0=未指定 1=创建中 2=创建失败 3=正常运行中 4=已删除</p>
   */
  StatusList?: Array<number | bigint>
  /**
   * <p>多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}]；传入单个即单字段排序，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，最小10，最大100</p>
   */
  PageSize?: number
  /**
   * <p>工作空间地域过滤（多选），如 ap-guangzhou</p>
   */
  WorkspaceRegion?: Array<string>
  /**
   * <p>创建者UIN过滤（多选）</p>
   */
  Creator?: Array<string>
}

/**
 * CreateModelVersion返回参数结构体
 */
export interface CreateModelVersionResponse {
  /**
   * <p>创建返回结果</p>
   */
  Data?: CreateModelVersionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流列表项的运行情况
 */
export interface WorkflowRunBrief {
  /**
   * 工作流运行ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
  /**
   * 运行开始时间，单位：毫秒时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>运行状态。CREATE(&quot;初始化&quot;),     QUEUED(&quot;等待中&quot;),     PENDING(&quot;准备中&quot;),     RUNNING(&quot;运行中&quot;),     SKIPPED(&quot;跳过运行&quot;),     SUCCESS(&quot;成功&quot;),     FAILED(&quot;失败&quot;),     TERMINATING(&quot;终止中&quot;),     TERMINATED(&quot;终止&quot;),     CANCELLED(&quot;被手动终止&quot;)等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * 运行错误码
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
}

/**
 * ListQueries请求参数结构体
 */
export interface ListQueriesRequest {
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>请求的数据页数，默认值为1，取值大于等于1</p>
   */
  PageNumber?: number
  /**
   * <p>每页显示的数据条数，默认值为10，最小值为10，最大值为200</p>
   */
  PageSize?: number
  /**
   * <p>要查询的起始更新时间戳(毫秒)，可选</p>
   */
  StartUpdateTime?: number
}

/**
 * catalog特征表详情
 */
export interface FeatureTableDetail {
  /**
   * <p>特征表主键字段列表</p>
   */
  PrimaryKeys?: Array<string>
  /**
   * <p>特征表时间戳字段名称</p>
   */
  TimestampField?: string
  /**
   * <p>在线特征表对应的来源表名称（离线表）</p>
   */
  SourceTableName?: string
  /**
   * <p>在线特征表关联的工作流ID</p>
   */
  WorkflowId?: string
  /**
   * <p>离线特征表对应生成的在线特征表名称</p>
   */
  OnlineTableName?: string
  /**
   * <p>离线特征表对应生成的在线特征表类型，取值：TENCENT_POSTGRESQL | REDIS），缺省 TENCENT_POSTGRESQL</p>
   */
  OnlineTableType?: string
  /**
   * <p>离线特征表对应生成的在线特征表ConnectionId</p>
   */
  ConnectionId?: string
}

/**
 * 简要逻辑视图信息
 */
export interface SimpleLogicalViewVO {
  /**
   * <p>逻辑视图ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>逻辑视图名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>逻辑视图描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
}

/**
 * DeleteScheduledTask返回参数结构体
 */
export interface DeleteScheduledTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: DeleteScheduledTaskRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 函数详情
 */
export interface FunctionInfo {
  /**
   * <p>函数名</p>
   */
  Name?: string
  /**
   * 函数类型，取值如JAVA、SCALA、PYTHON、SQL等
   */
  FunctionType?: string
  /**
   * 引擎类型，取值如SPARK、HIVE、PRESTO等
   */
  EngineType?: string
  /**
   * <p>类名</p>
   */
  ClassName?: string
  /**
   * <p>函数依赖的资源</p>
   */
  Resources?: Array<FunctionResource>
  /**
   * <p>描述</p>
   */
  Comment?: string
  /**
   * <p>属性</p>
   */
  Properties?: Array<KVPair>
  /**
   * <p>审计信息</p>
   */
  Audit?: Audit
  /**
   * <p>owner信息</p>
   */
  MetaOwner?: MetaOwner
  /**
   * <p>资产全局唯一ID</p>
   */
  AssetGuid?: string
  /**
   * <p>当前用户对该实体的权限信息</p>
   */
  PermissionDetail?: PermissionDetail
  /**
   * <p>标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回</p>
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * 控制台角色信息（对外标准版，与内部 Role 解耦）
 */
export interface ConsoleRoleInfo {
  /**
   * 角色基本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BasicInfo?: RoleBasicInfo
  /**
   * 角色元信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: RoleMetaData
  /**
   * 角色权限
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permissions?: Array<RolePermission>
}

/**
 * 控制台用户组成员信息（对外标准版，与内部 GroupUserInfo 解耦）
 */
export interface ConsoleGroupUserInfo {
  /**
   * 用户 UIN
   */
  UserUin?: string
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 昵称
   */
  Nickname?: string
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
 * ListScheduledTasks返回参数结构体
 */
export interface ListScheduledTasksResponse {
  /**
   * 定时任务列表分页结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListScheduledTasksRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 名称标识符，用于各层级（catalog/schema/table/view等）名称列表接口的返回条目
 */
export interface NameIdentifier {
  /**
   * <p>名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>命名空间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Namespace?: Array<string>
  /**
   * <p>元数据来源，取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。响应体始终返回具体来源值，不会返回CATALOG_SOURCE_ALL。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogSource?: string
  /**
   * <p>TCLAKE Catalog取值：（注册中0，待测试1，连接成功2，连接失败3，删除中4，已删除5）<br>SETATS Catalog取值：（Creating=30, Available=31, Deleted=32, Scaling=33, Isolated=34, Failed=35，未知=0）</p>
   */
  Status?: string
  /**
   * <p>数据源连接ID（仅 CONNECTION 来源时返回）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectionId?: string
  /**
   * <p>数据源连接名称（仅CatalogSource=CONNECTION）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectionName?: string
  /**
   * <p>数据源类型（仅 CONNECTION 来源时返回）</p>
   */
  ConnectionType?: string
}

/**
 * ListSchemaNames返回参数结构体
 */
export interface ListSchemaNamesResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListSchemaNamesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkflowRuns请求参数结构体
 */
export interface ListWorkflowRunsRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>分页页码，从 1 开始。非必填，默认 1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小。非必填，默认 10，取值范围 [10, 200]</p>
   */
  PageSize?: number
  /**
   * <p>工作流ID，精确匹配。非必填，单值</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/1835/138002">ListWorkflows</a> 返回值 <code>Data</code></p>
   */
  WorkflowId?: string
  /**
   * <p>工作流名称关键字，对 WorkflowName 做模糊匹配。非必填，单值</p>
   */
  WorkflowNameKeyword?: string
  /**
   * <p>运行创建时间下界，范围匹配（CreateTime &gt;= 本值），单位：毫秒时间戳。<br>非必填，单值，对应出参 WorkflowRun.CreateTime</p>
   */
  CreateStartTime?: string
  /**
   * <p>运行创建时间上界，范围匹配（CreateTime &lt;= 本值），单位：毫秒时间戳。<br>非必填，单值，对应出参 WorkflowRun.CreateTime</p>
   */
  CreateEndTime?: string
  /**
   * <p>运行状态，精确匹配。非必填，多选（多个值之间为 OR 关系）。运行状态。CREATE(&quot;初始化&quot;), QUEUED(&quot;等待中&quot;), PENDING(&quot;准备中&quot;), RUNNING(&quot;运行中&quot;), SKIPPED(&quot;跳过运行&quot;), SUCCESS(&quot;成功&quot;), FAILED(&quot;失败&quot;), TERMINATING(&quot;终止中&quot;), TERMINATED(&quot;终止&quot;), CANCELLED(&quot;被手动终止&quot;)等</p>
   */
  RunStates?: Array<string>
  /**
   * <p>错误码，精确匹配。非必填，多选（多个值之间为 OR 关系）</p>
   */
  ErrorCodeStrings?: Array<string>
  /**
   * <p>运行人UIN，精确匹配。非必填，多选（多个值之间为 OR 关系）</p>
   */
  RunUserUins?: Array<string>
  /**
   * <p>标签名称ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系）</p>
   */
  LabelKeyIds?: Array<string>
  /**
   * <p>标签值ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系）</p>
   */
  LabelValueIds?: Array<string>
  /**
   * <p>排序条件，多个之间按数组顺序表示优先级。非必填，默认按 CreateTime Desc。<br>可排序字段白名单：CreateTime、EndTime、RunCostTime</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * 字段信息
 */
export interface ColVO {
  /**
   * 字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColName?: string
  /**
   * 字段属性类型: 0-DIMENSION 1-MEASURE
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColAttributeType?: number
  /**
   * 字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColType?: string
  /**
   * 字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColDesc?: string
  /**
   * 是否分区字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionCol?: boolean
  /**
   * 字典表ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictCodeId?: string
  /**
   * 字典表中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictCodeName?: string
  /**
   * 时间精度: 1-YEAR 2-MONTH 3-DAY 4-HOUR 5-MINUTE 6-SECOND 7-MILLISECOND 8-WEEK 9-QUARTER -999-UNKNOW
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimePrecision?: number
  /**
   * 关联维度标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionName?: string
  /**
   * 关联维度名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DimensionLabel?: string
  /**
   * 是否选中
注意：此字段可能返回 null，表示取不到有效值。
   */
  Selected?: boolean
  /**
   * 是否表达式字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsExpression?: boolean
  /**
   * 表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Expression?: string
  /**
   * 表达式字段ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpressionId?: string
}

/**
 * 工作流基本信息（入参用）
 */
export interface WorkflowBaseInfo {
  /**
   * 工作流名称，长度不超过 1024
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 工作流ID，创建时无需传入，由服务端生成
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 工作流运行人UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 工作流负责人用户名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserName?: string
  /**
   * <p>创建人UIN。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错）</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  CreateUserUin?: string
}

/**
 * GetTags返回参数结构体
 */
export interface GetTagsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 删除数据目录描述的响应
 */
export interface DeleteCatalogRsp {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
}

/**
 * GetFile返回参数结构体
 */
export interface GetFileResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: FileInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListSemanticModels返回参数结构体
 */
export interface ListSemanticModelsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListSemanticModelsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListEntityPermissionScopes返回参数结构体
 */
export interface ListEntityPermissionScopesResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListEntityPermissionScopesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 偏移窗口
 */
export interface OffsetWindowVO {
  /**
   * 偏移窗口值
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffsetWindowValue?: string
  /**
   * 时间单位: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffsetWindowUnit?: number
}

/**
 * 创建计算资源返回结果
 */
export interface CreateComputeRsp {
  /**
   * [已废弃，请使用 ComputeResourceId] 创建成功返回的计算资源 ID；与 ComputeResourceId 双写同值
   */
  ResourceId?: string
  /**
   * 创建成功返回的计算资源 ID（规范命名，替代已废弃的 ResourceId）；与 ResourceId 双写同值
   */
  ComputeResourceId?: string
}

/**
 * 修改脱敏策略关联的 wrapper（三态语义：不传=保持/PolicyId非空=关联或更换/PolicyId空字符串=解绑）
 */
export interface UpdatePolicyAttaching {
  /**
   * 目标策略 ID；非空=关联/更换，空字符串=解绑；来源：ListDataMaskPolicies 返回的 Items[].PolicyId；一个脱敏标签同一时刻只能关联 1 个脱敏策略
   */
  PolicyId?: string
  /**
   * 关联调用方的工作空间 ID；关联/更换场景必填且禁止传 all；解绑场景可选
   */
  WorkspaceId?: string
}

/**
 * 查询工作流运行详情响应。
 */
export interface GetWorkflowRunRsp {
  /**
   * 工作流运行信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRun?: WorkflowRun
}

/**
 * 存储位置详情
 */
export interface LocationInfo {
  /**
   * 存储位置名
   */
  LocationName?: string
  /**
   * 存储位置URI
   */
  LocationUri?: string
  /**
   * 存储位置描述
   */
  Comment?: string
  /**
   * 存储位置属性
   */
  Properties?: Array<KVPair>
  /**
   * 审计信息
   */
  Audit?: Audit
}

/**
 * ListConsoleGroupUsers返回参数结构体
 */
export interface ListConsoleGroupUsersResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListConsoleGroupUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 更新location的操作单元，通过 UpdateType 指定操作类型
 */
export interface LocationUpdate {
  /**
   * 更新类型，取值：modify_location_name、modify_location_comment、modify_location_properties、modify_file_event_subscription（操作COS文件事件订阅，WeData侧联动不透传TCLake；配合请求顶层FileEventSubscription字段：有值=开启/编辑订阅，未设置=关闭订阅）
   */
  UpdateType: string
  /**
   * 新的备注，可选，UpdateType 为 modify_location_comment 时使用
   */
  NewComment?: string
  /**
   * 新增/修改的属性键值对列表，可选，UpdateType 为 modify_location_properties 时使用
   */
  SetProperties?: Array<KVPair>
  /**
   * 要移除的属性key列表，可选，UpdateType 为 modify_location_properties 时使用
   */
  RemoveProperties?: Array<string>
  /**
   * 新的名称，可选，UpdateType 为 modify_location_name 时使用
   */
  NewName?: string
}

/**
 * AddWorkspaceGroups返回参数结构体
 */
export interface AddWorkspaceGroupsResponse {
  /**
   * <p>添加结果</p>
   */
  Data?: PlatformStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量资产打标响应（仅出参）
 */
export interface BatchAttachAssetTagRsp {
  /**
   * 打标成功的资产数量
   */
  SuccessCount?: number
  /**
   * 打标失败的资产数量
   */
  FailureCount?: number
  /**
   * 各资产打标详细结果，与入参 Items 顺序一一对应
   */
  Results?: Array<AttachAssetTagResult>
}

/**
 * 查询工作空间详情响应
 */
export interface GetWorkspaceRsp {
  /**
   * 工作空间详情
   */
  WorkspaceInfo?: WorkspaceInfo
}

/**
 * 定时任务详情
 */
export interface ScheduledTaskDetail {
  /**
   * <p>定时任务唯一标识</p>
   */
  ScheduledTaskId?: string
  /**
   * <p>任务名称</p>
   */
  Name?: string
  /**
   * <p>任务提示词</p>
   */
  Prompt?: string
  /**
   * <p>六段 cron 表达式</p>
   */
  Schedule?: string
  /**
   * <p>任务状态：1=ACTIVE，2=PAUSED</p>
   */
  Status?: number
  /**
   * <p>会话类型：1=数据分析，2=数据工程</p>
   */
  SessionType?: number
  /**
   * <p>分析空间 ID</p>
   */
  AnalysisSpaceId?: string
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId?: string
  /**
   * <p>创建人 UIN</p>
   */
  CreateUserUin?: string
  /**
   * <p>创建时间，毫秒级 Unix 时间戳字符串</p>
   */
  CreateTime?: string
  /**
   * <p>最近修改时间，毫秒级 Unix 时间戳字符串</p>
   */
  ModifyTime?: string
  /**
   * <p>生效开始时间，上海时区本地零点的毫秒时间戳字符串；0 表示不传</p>
   */
  StartTime?: string
  /**
   * <p>生效结束时间，上海时区本地零点的毫秒时间戳字符串；0 表示不传</p>
   */
  EndTime?: string
  /**
   * <p>技能 ID 列表</p>
   */
  SkillIds?: string
  /**
   * <p>模型 ID</p>
   */
  ModelId?: string
  /**
   * <p>调度类型：1=每天，2=间隔，3=单次</p>
   */
  ScheduleType?: number
  /**
   * <p>最近修改人 UIN</p>
   */
  UpdateUserUin?: string
  /**
   * <p>mcpId列表（逗号分隔）</p>
   */
  MCPIds?: string
  /**
   * <p>标准时区</p>
   * @deprecated
   */
  Timezone?: string
  /**
   * <p>失败告警开关</p>
   */
  AlarmEnabled?: boolean
  /**
   * <p>告警渠道</p><p>参数格式：合法 JSON 数组（元素含 <code>notificationId</code>），≤512 字符</p>
   */
  AlarmChannels?: string
  /**
   * 结构化提示词块（块模式返回原始存储态：resource_link/image 块 Uri 为空、展示靠 Name/MimeType/MetaJson；外链块 Uri 为原值；string 模式不返回）
   */
  Prompts?: Array<ScheduledTaskPromptBlock>
  /**
   * <p>任务标签，英文逗号分隔；无标签时为空。</p>
   */
  Tags?: string
  /**
   * <p>实际生效的调度时区（IANA，如 Asia/Shanghai）。兼容期内与 Timezone 返回同值。</p>
   */
  TimeZone?: string
}

/**
 * 更新计算资源返回结果
 */
export interface UpdateComputeRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * CreateConsoleGroup请求参数结构体
 */
export interface CreateConsoleGroupRequest {
  /**
   * <p>用户组名称</p>
   */
  GroupName: string
  /**
   * <p>用户组别名</p>
   */
  GroupNickname?: string
  /**
   * <p>用户组描述</p>
   */
  Description?: string
}

/**
 * 删除SQL脚本响应
 */
export interface DeleteQueryRsp {
  /**
   * SQL脚本ID
   */
  QueryId?: string
  /**
   * 操作状态：true(成功) 或 false(失败)
   */
  Status?: boolean
}

/**
 * 控制台用户信息（规范化，与内部 UserDetailInfo 解耦）
 */
export interface ConsoleUserInfo {
  /**
   * 用户 UIN
   */
  UserUin?: string
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 昵称
   */
  Nickname?: string
  /**
   * 角色列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Roles?: Array<RoleBasicInfo>
  /**
   * 用户来源，group：用户组、user:用户
   */
  UserSource?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 是否主账号
   */
  IsOwner?: boolean
  /**
   * 0: 普通用户 1: entraId用户
   */
  UserTag?: number
  /**
   * 是否具有 admin 权限的子账号
   */
  IsAdmin?: boolean
}

/**
 * UpdateTable请求参数结构体
 */
export interface UpdateTableRequest {
  /**
   * <p>数据目录名称，必填</p>
   */
  CatalogName: string
  /**
   * <p>数据库名称，必填</p>
   */
  SchemaName: string
  /**
   * <p>表名，必填</p>
   */
  TableName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>新名称，可选，为空表示不修改名称</p>
   */
  NewName?: string
  /**
   * <p>新描述，可选，为空表示不修改注释</p>
   */
  NewComment?: string
  /**
   * <p>数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * UpdateFunction请求参数结构体
 */
export interface UpdateFunctionRequest {
  /**
   * 数据目录名称，必填
   */
  CatalogName: string
  /**
   * schema名称，必填
   */
  SchemaName: string
  /**
   * 函数名称，必填
   */
  FunctionName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
  /**
   * 新描述，可选，为空表示不修改注释
   */
  NewComment?: string
}

/**
 * 数据源
 */
export interface SourceVO {
  /**
   * <p>ID</p>
   */
  Id?: string
  /**
   * <p>目录名</p>
   */
  CatalogName?: string
  /**
   * <p>库名</p>
   */
  DatabaseName?: string
  /**
   * <p>表名</p>
   */
  TableName?: string
  /**
   * <p>数据源 ID</p>
   */
  DatasourceId?: string
  /**
   * <p>表类型。直连（AccessType=1）：数据源 ConnectionType（MYSQL / DORIS / ...）；非直连（AccessType=2）：TCC / SETATS</p>
   */
  TableType?: string
  /**
   * <p>接入类型：1=DIRECT（直连数据源）2=PLATFORM（非直连 / 平台接入）</p>
   */
  AccessType?: number
  /**
   * <p>数据源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
}

/**
 * 工作流任务运行信息
 */
export interface WorkflowTaskRun {
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>任务运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowTaskRunId?: string
  /**
   * <p>运行状态。如CREATE("初始化"), QUEUED("等待中"), PENDING("准备中"), RUNNING("运行中"), SKIPPED("跳过运行"), SUCCESS("成功"), FAILED("失败"), TERMINATING("终止中"), TERMINATED("终止"), CANCELLED("被手动终止")等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * <p>工作空间ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
  /**
   * <p>任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeName?: string
  /**
   * <p>任务版本ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskVersionId?: string
  /**
   * <p>触发类型</p><p>枚举值：</p><ul><li>Manual： 手动触发</li><li>Scheduler： 调度触发</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: string
  /**
   * <p>所属资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
  /**
   * <p>运行用户UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * <p>运行用户名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserName?: string
  /**
   * <p>创建人UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
  /**
   * <p>执行平台执行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId?: string
  /**
   * <p>创建时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>依赖任务完成时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependenceFinishedTime?: string
  /**
   * <p>运行开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>运行结束时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunEndTime?: string
  /**
   * <p>运行时长，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunCostTime?: string
  /**
   * <p>等待时长（依赖就绪到开始运行的等待耗时），单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WaitTime?: string
  /**
   * <p>下发执行平台时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IssueTime?: string
  /**
   * <p>时区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeZone?: string
  /**
   * <p>依赖上游任务ID列表。保留字段，暂时返回为[]</p><p>保留字段，暂时返回为[]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnList?: Array<string>
  /**
   * <p>运行参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunParams?: string
  /**
   * <p>任务扩展信息，包含脚本路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeExtensions?: string
  /**
   * <p>任务X坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate?: number
  /**
   * <p>任务Y坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate?: number
  /**
   * <p>重试次数，为 0 则表示首次运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryTimes?: number
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>重跑次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RerunTimes?: number
  /**
   * <p>是否最新一次运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsLatestRun?: boolean
  /**
   * <p>资源组信息列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupInfoList?: Array<ResourceGroupInfo>
  /**
   * <p>运行结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunResult?: string
  /**
   * <p>任务依赖运行条件</p><p>ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功<br>ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功<br>NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中<br>ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败<br>ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败<br>ALL_FAILED: 全部失败：所有上游依赖任务都失败<br>ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行<br>ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行<br>ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游<br>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行<br>NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行<br>ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行<br>ADVANCED:运行条件为高级模式时配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnRunCondition?: string
  /**
   * <p>高级依赖配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedDependencyConfig?: AdvancedDependencyConfig
  /**
   * <p>内嵌工作流任务信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTask?: InnerWorkflowTaskBrief
  /**
   * <p>计划调度时间</p><p>参数格式：毫秒时间戳，UTC</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduledTime?: string
  /**
   * <p>工作流调度文件到达方式配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileArrivalConfig?: FileArrivalConfig
  /**
   * <p>任务输出参数（JSON 字符串）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputParams?: string
}

/**
 * ListFeatureTableResp返回
 */
export interface ListFeatureTableResp {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: string
  /**
   * 返回列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<FeatureTable>
  /**
   * 下一页token，为空表示没有更多数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * 删除工作空间响应
 */
export interface DeleteWorkspaceRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 工作流列表项
 */
export interface WorkflowBrief {
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>创建人UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
  /**
   * <p>工作流负责人用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserName?: string
  /**
   * <p>工作流负责人UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserUin?: string
  /**
   * <p>工作流负责人展示名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerDisplayName?: string
  /**
   * <p>创建时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelList?: Array<LabelBrief>
  /**
   * <p>工作流调度配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Trigger?: Array<WorkflowTriggerConfiguration>
  /**
   * <p>工作流运行人UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * <p>工作流运行人用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserName?: string
  /**
   * <p>工作流任务节点列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskList?: Array<WorkflowTaskNodeBrief>
  /**
   * <p>工作流运行情况列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunList?: Array<WorkflowRunBrief>
  /**
   * <p>资源组信息列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupInfoList?: Array<ResourceGroupInfo>
  /**
   * <p>授权权限类型<br>PERMISSION_TYPE_UNSPECIFIED：未指定权限<br>MANAGE : 管理权限：包含所有操作权限<br>RUN : 运行权限：可执行实体<br>VIEW : 查看权限：可查看实体内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: string
  /**
   * <p>工作流绑定的 Bundle 唯一标识，未绑定时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>Bundle信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>Git配置ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitConfigId?: string
  /**
   * <p>Git分支信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitBranch?: string
}

/**
 * 索引结构
 */
export interface Index {
  /**
   * 字段键值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 字段名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  FieldNames?: Array<string>
  /**
   * 字段键值类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexType?: string
}

/**
 * 查询分析空间列表响应。分页元数据在前。
 */
export interface ListAnalysisSpacesRsp {
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 当前页大小
   */
  PageSize?: number
  /**
   * 满足条件的总条数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
  /**
   * 分析空间列表
   */
  Items?: Array<AnalysisSpaceListItem>
}

/**
 * 修改存储位置响应
 */
export interface UpdateLocationRsp {
  /**
   * 修改后的存储位置详情
   */
  Location?: LocationInfo
  /**
   * COS 文件事件订阅明细（未订阅时为空）
   */
  FileEventSubscription?: CosEventSubscription
}

/**
 * 文件元数据
 */
export interface FileMeta {
  /**
   * <p>文件id</p>
   */
  FileId?: string
  /**
   * <p>文件/文件夹名称</p>
   */
  FileName?: string
  /**
   * <p>文件类型</p>
   */
  FileType?: string
  /**
   * <p>创建时间，毫秒秒级时间戳</p><p>参数格式：时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：时间戳字符串</p>
   */
  UpdateTime?: string
  /**
   * <p>acl权限类型</p>
   */
  AllowActions?: Array<string>
  /**
   * <p>是否收藏</p>
   */
  IsFavorite?: boolean
  /**
   * <p>文件path</p>
   */
  PathName?: string
  /**
   * <p>是否系统创建</p>
   */
  IsSystemGenerated?: boolean
}

/**
 * SQL脚本配置
 */
export interface QueryConfig {
  /**
   * <p>SQL脚本高级配置，base64</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvanceConfig?: string
  /**
   * <p>SQL脚本默认catalog</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCatalog?: string
  /**
   * <p>SQL脚本默认schema</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultSchema?: string
  /**
   * <p>SQL脚本额外参数，json字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraParams?: string
  /**
   * <p>SQL脚本参数信息，json字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * <p>SQL脚本绑定的资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * <p>SQL脚本语法标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlSyntax?: string
  /**
   * <p>平台集群id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>默认 Catalog 的来源类型，用于区分默认 Catalog 属于哪一套 Catalog 体系，可选。长度上限 32。取值：METALAKE - TC Catalog（元数据湖 Catalog）；SETATS - Setats Catalog。空值/非法值时后端读取兜底为 METALAKE。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCatalogSource?: string
}

/**
 * 修改模型版本信息响应
 */
export interface UpdateModelVersionRsp {
  /**
   * 更新后的模型版本信息
   */
  ModelVersion?: ModelVersionInfo
}

/**
 * 删除view的响应
 */
export interface DeleteViewRsp {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
}

/**
 * DeleteTags返回参数结构体
 */
export interface DeleteTagsResponse {
  /**
   * 返回结果
   */
  Data?: DeleteTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteScheduledTask请求参数结构体
 */
export interface DeleteScheduledTaskRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * <p>定时任务唯一标识；由创建接口返回的 Task.ScheduledTaskId 获取</p>
   */
  ScheduledTaskId: string
}

/**
 * UpdateConsoleGroup请求参数结构体
 */
export interface UpdateConsoleGroupRequest {
  /**
   * <p>用户组 ID，可通过 ListConsoleGroups 接口获取</p>
   */
  GroupId: string
  /**
   * <p>修改标识：USER_GROUP_OPER_TYPE_ADD_USER(1)=添加成员、USER_GROUP_OPER_TYPE_DELETE_USER(2)=删除成员、USER_GROUP_OPER_TYPE_BASIC_INFO(3)=基础信息（别名和描述）</p>
   */
  OperType: number
  /**
   * <p>用户组名称</p>
   */
  GroupName?: string
  /**
   * <p>用户组别名</p>
   */
  GroupNickname?: string
  /**
   * <p>用户组描述</p>
   */
  Description?: string
  /**
   * <p>成员 UIN 列表（OperType 为添加/删除成员时使用），单次最多100个</p>
   */
  UserUins?: Array<string>
}

/**
 * 语义模型
 */
export interface SemanticModelVO {
  /**
   * ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Label?: string
  /**
   * 元数据状态: 3-草稿 1-已发布 2-已下线
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetadataStatus?: number
  /**
   * 负责人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerId?: string
  /**
   * 负责人
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 关联指标ID列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedMetricIdList?: Array<string>
  /**
   * 关联指标列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedMetricList?: Array<SimpleMetricVO>
  /**
   * 主节点
注意：此字段可能返回 null，表示取不到有效值。
   */
  MainNode?: SourceVO
  /**
   * 节点树
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeTree?: NodeTreeVO
  /**
   * 发布人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishUserId?: string
  /**
   * 发布人
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishUserName?: string
  /**
   * 发布时间（毫秒时间戳）
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishTime?: string
  /**
   * 应用ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TenantId?: string
  /**
   * 主账号ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserId?: string
  /**
   * 子账号ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 唯一ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UniqueId?: string
  /**
   * 读写权限: 0-只读 1-可读写
注意：此字段可能返回 null，表示取不到有效值。
   */
  PermissionStatus?: number
  /**
   * 表列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableList?: Array<SourceVO>
  /**
   * YAML ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  YamlId?: string
  /**
   * 创建来源类型: 0-表单创建 1-YAML创建
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateSourceType?: number
  /**
   * 创建人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserId?: string
  /**
   * 创建人
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserName?: string
  /**
   * 创建时间（毫秒时间戳）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新人ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserId?: string
  /**
   * 更新人
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserName?: string
  /**
   * 更新时间（毫秒时间戳）
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 工作空间ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * 工作空间名
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceName?: string
  /**
   * 目录ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogId?: string
  /**
   * 目录名
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * 权限点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  PermissionPoints?: Array<number | bigint>
  /**
   * 关联维度列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelatedDimensionList?: Array<SimpleDimensionVO>
  /**
   * 标签列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<TagRefVO>
  /**
   * 逻辑视图列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewList?: Array<SimpleLogicalViewVO>
  /**
   * <p>目录来源：TCC / SETATS；直连场景为空串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogSource?: string
  /**
   * 主表数据源类型：主表直连时为主表数据源类型（如 MYSQL / DORIS）；主表为逻辑视图时取主逻辑视图的数据源类型；平台接入（METALAKE / SETATS）或无主表时为空串
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceType?: string
}

/**
 * GetSemanticModel返回参数结构体
 */
export interface GetSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetSemanticModelRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分析空间列表项（精简视图；详情请调 GetAnalysisSpace）
 */
export interface AnalysisSpaceListItem {
  /**
   * <p>分析空间唯一标识。由 CreateAnalysisSpace 创建成功后返回；也可从 ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。</p>
   */
  AnalysisSpaceId?: string
  /**
   * <p>分析空间名称</p>
   */
  Name?: string
  /**
   * <p>分析空间描述</p>
   */
  Description?: string
  /**
   * <p>创建人 UIN</p>
   */
  CreateUserUin?: string
  /**
   * <p>创建时间，毫秒级 Unix 时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景）</p>
   */
  SpaceType?: number
  /**
   * <p>分析空间绑定计算资源id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputeResourceId?: string
  /**
   * <p>分析空间绑定计算资源类型标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterType?: string
  /**
   * <p>负责人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * <p>用户头像</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Avatar?: string
  /**
   * <p>最新更新人uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserUin?: string
  /**
   * <p>最新更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifyTime?: string
  /**
   * <p>健康度汇总（2026-11），用于列表页健康状态标签。</p>
   */
  Health?: AnalysisAgentHealth
  /**
   * <p>数据资产准备状态：READY / PREPARING / FAILED；PREPARING 时前端应禁用对话等入口</p>
   */
  PrepareStatus?: string
  /**
   * <p>最近一次准备失败的原因，仅 FAILED 时有值</p>
   */
  PrepareError?: string
  /**
   * <p>分析智能体绑定知识库id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KbId?: string
}

/**
 * 节点连接
 */
export interface EdgeVO {
  /**
   * 连接ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  EdgeId?: string
  /**
   * 来源节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceNodeId?: string
  /**
   * 来源handle
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceHandle?: string
  /**
   * 目标节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetNodeId?: string
  /**
   * 目标handle
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetHandle?: string
  /**
   * 关系列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  EdgeRelationList?: Array<EdgeRelationVO>
  /**
   * 连接类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  EdgeType?: string
  /**
   * join别名（YAML模型中joins[].name物化到edge的值；本体关系join_ref.name按此引用。非YAML创建或未命名时为空串）
注意：此字段可能返回 null，表示取不到有效值。
   */
  JoinName?: string
  /**
   * join描述（YAML模型中joins[].description物化到edge的值，可为空串）
注意：此字段可能返回 null，表示取不到有效值。
   */
  JoinDescription?: string
}

/**
 * 修改函数信息响应
 */
export interface UpdateFunctionRsp {
  /**
   * 更新后的函数信息
   */
  Function?: FunctionInfo
}

/**
 * GetWorkflow返回参数结构体
 */
export interface GetWorkflowResponse {
  /**
   * <p>获取工作流详细信息响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetWorkflowRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateTags请求参数结构体
 */
export interface UpdateTagsRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>要修改的标签列表（必填）</p>
   */
  Tags: Array<UpdateTagInfo>
}

/**
 * 用户/用户组标签维度信息（用户管理域独立结构，与通用 TagInfo 解耦，仅供用户/用户组标签接口使用）
 */
export interface UserTagInfo {
  /**
   * <p>标签维度ID。ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中必填，可通过 ListTags 接口出参 Items[].TagId 获取，也可通过 CreateTags 创建后获取；按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中无需传入；查询接口出参中回填。ID 不存在或已删除时接口报错 TagNotExist</p>
   */
  TagId?: string
  /**
   * <p>标签名称。按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中必填；ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中无需传入，服务端忽略；查询接口出参中回填</p>
   */
  TagName?: string
  /**
   * <p>该标签维度下绑定的标签值集合，元素结构见 TagValueInfo。ID 模式写接口中元素 TagValueId 必填；按名称模式接口中元素 TagValue 必填；查询接口出参中回填</p>
   */
  Values?: Array<TagValueInfo>
}

/**
 * 维度类型参数
 */
export interface DimensionTypeParamVO {
  /**
   * 时间单位: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW
注意：此字段可能返回 null，表示取不到有效值。
   */
  WindowUnit?: number
  /**
   * 时间格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeFormat?: string
  /**
   * 时间精度: 1-YEAR 2-MONTH 3-DAY 4-HOUR 5-MINUTE 6-SECOND 7-MILLISECOND 8-WEEK 9-QUARTER -999-UNKNOW
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimePrecision?: number
  /**
   * 字典表ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictCodeId?: string
  /**
   * 是否开始时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsStart?: boolean
  /**
   * 是否结束时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsEnd?: boolean
  /**
   * 字典项列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictItems?: Array<DictItemVO>
}

/**
 * DeleteVolume请求参数结构体
 */
export interface DeleteVolumeRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>数据卷名称</p>
   */
  VolumeName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
}

/**
 * 查询工作空间用户组列表响应
 */
export interface ListWorkspaceGroupsRsp {
  /**
   * 用户组列表
   */
  Items?: Array<WorkspaceGroupInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 高级依赖配置
 */
export interface AdvancedDependencyConfig {
  /**
   * 逻辑运算符号OR / AND
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * 任务运行条件规则列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Conditions?: Array<TaskRunConditionRule>
}

/**
 * ReadProductJson返回参数结构体
 */
export interface ReadProductJsonResponse {
  /**
   * <p>返回对象实体</p>
   */
  Data?: ReadProductJsonRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件详情
 */
export interface FileInfo {
  /**
   * <p>主账号 AppId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>工作空间 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>文件 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileId?: string
  /**
   * <p>文件名，含后缀</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * <p>文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileType?: string
  /**
   * <p>文件在工作空间中的完整路径，以 / 开头，如 /etl/daily/demo.ipynb</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>文件运行配置</p>
   */
  FileConfig?: FileConfig
  /**
   * <p>绑定的 BundleId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>绑定的 BundleInfo，JSON 字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>文件状态。active=正常，deleted=已删除</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>文件负责人用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserName?: string
  /**
   * <p>创建人子账号 Uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
  /**
   * <p>最近更新人子账号 Uin</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateUserUin?: string
  /**
   * <p>创建时间，毫秒级时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>最近更新时间，毫秒级时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>文件存储信息。仅当请求 IncludeContent=true 时返回内容</p>
   */
  Storage?: FileStorage
  /**
   * <p>当前调用方对该文件的权限点列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permissions?: string
  /**
   * <p>是否已发布</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReleaseStatus?: boolean
  /**
   * <p>资源模式。1=分布式，2=单节点</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceMode?: number
  /**
   * <p>ZIP 异步创建时透传 Workspace 作业信息；普通同步创建或其他复用该返回结构的接口不设置该字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncOperation?: AsyncOperation
  /**
   * <p>脚本版本ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VersionId?: string
}

/**
 * 任务运行条件规则
 */
export interface TaskRunConditionRule {
  /**
   * <p>上游任务ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpstreamTaskId?: string
  /**
   * <p>上游任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpstreamTaskName?: string
  /**
   * <p>任务可运行条件<br>支持的状态值： - SUCCESS: 成功 - FAILED: 失败 - UPSTREAM_FAILED: 上游失败 - EXCLUDED: 排除运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowedStates?: Array<string>
}

/**
 * ListSemanticModels响应
 */
export interface ListSemanticModelsRsp {
  /**
   * 模型列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<SemanticModelVO>
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * 页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * 已发布总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublishTotalCount?: number
  /**
   * 已下线总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisableTotalCount?: number
  /**
   * 满足查询条件的数据总页数
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPageNumber?: number
  /**
   * 模型列表，与 Models 字段内容相同
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SemanticModelVO>
}

/**
 * ListSchemaNames请求参数结构体
 */
export interface ListSchemaNamesRequest {
  /**
   * <p>数据目录名，必填</p>
   */
  CatalogName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，可选，默认10</p>
   */
  MaxResults?: string
  /**
   * <p>分页token信息(base64编码，包含offset、snapshotId等)</p>
   */
  PageToken?: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS</p>
   */
  CatalogSource?: string
}

/**
 * CreateModel请求参数结构体
 */
export interface CreateModelRequest {
  /**
   * catalog 信息
   */
  CatalogName: string
  /**
   * schema 信息
   */
  SchemaName: string
  /**
   * 模型名称
   */
  ModelName: string
  /**
   * 调用时所在workspace唯一id
   */
  WorkspaceId: string
  /**
   * 描述信息
   */
  Comment?: string
  /**
   * 扩展参数
   */
  Properties?: Array<KVPair>
}

/**
 * RemoveConsoleUsers请求参数结构体
 */
export interface RemoveConsoleUsersRequest {
  /**
   * <p>必填，待移除的用户 UIN 列表，单次最多10个</p>
   */
  UserUins: Array<string>
}

/**
 * ListEntityPermissions返回参数结构体
 */
export interface ListEntityPermissionsResponse {
  /**
   * <p>查询实体已授权列表返回结果</p>
   */
  Data?: ListEntityPermissionsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 删除标签响应
 */
export interface DeleteTagsRsp {
  /**
   * 响应消息
   */
  Message?: string
  /**
   * 物理删除成功的标签ID列表（治理标签转换为自定义标签，不在此列表中）
   */
  TagIds?: Array<string>
}

/**
 * GetVolume返回参数结构体
 */
export interface GetVolumeResponse {
  /**
   * <p>获取volume详情</p>
   */
  Data?: GetVolumeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建工作空间角色结果
 */
export interface CreateWorkspaceRoleResult {
  /**
   * 角色id
   */
  RoleId?: string
  /**
   * 创建工作空间角色是否成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * RunWorkflow返回参数结构体
 */
export interface RunWorkflowResponse {
  /**
   * <p>运行工作流响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: AsyncActionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopCompute请求参数结构体
 */
export interface StopComputeRequest {
  /**
   * 工作空间 ID
   */
  WorkspaceId: string
  /**
   * 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致
   */
  ComputeResourceId?: string
}

/**
 * RemoveWorkspaceGroups请求参数结构体
 */
export interface RemoveWorkspaceGroupsRequest {
  /**
   * <p>用户组ID列表，可通过 ListWorkspaceGroups 接口获取</p>
   */
  GroupIds: Array<string>
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * 高级运行参数（工作流高级运行时用户填入的参数）
 */
export interface AdvancedParameter {
  /**
   * 参数名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamKey?: string
  /**
   * 参数值
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamValue?: string
}

/**
 * ListWorkspaceRoles请求参数结构体
 */
export interface ListWorkspaceRolesRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>关键字，支持按角色名称模糊搜索</p>
   */
  NameKeyword?: string
  /**
   * <p>页码，从1开始，默认1</p><p>默认值：1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，取值范围为 [1,100]，越界时自动收敛到边界值</p><p>默认值：10</p>
   */
  PageSize?: number
}

/**
 * UpdateWorkspaceGroupsTags请求参数结构体
 */
export interface UpdateWorkspaceGroupsTagsRequest {
  /**
   * <p>必填，用户组ID列表，单次最多100个；可通过 ListWorkspaceGroups 接口获取</p>
   */
  GroupIds: Array<string>
  /**
   * <p>必填，工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>标签列表，覆盖写用户组的标签；传即覆盖更新，不传或为空则清除全部标签</p>
   */
  Tags?: Array<UserTagInfo>
}

/**
 * UpdateLocation请求参数结构体
 */
export interface UpdateLocationRequest {
  /**
   * 存储位置名，必填
   */
  LocationName: string
  /**
   * 更新location的操作列表，必填。通过 UpdateType 指定操作类型，支持的 UpdateType：modify_location_name（修改名称）、modify_location_comment（修改描述）、modify_location_properties（修改属性）、modify_file_event_subscription（操作COS文件事件订阅开关）
   */
  Updates: Array<LocationUpdate>
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
  /**
   * COS 文件事件订阅配置，可选；不设置时不改动现有订阅（仅 COS 类型 Location 生效）。设置时：先按新配置重新订阅（同桶覆盖写，幂等），再修改 Location 元数据。与 Updates 中的 modify_file_event_subscription 配合表达开关操作：Updates 含该类型且本字段有值=开启/编辑订阅；Updates 含该类型且本字段未设置=关闭订阅；Updates 不含该类型时维持默认语义（不设置不动、设置覆盖）
   */
  FileEventSubscription?: CosEventSubscription
}

/**
 * ListQueryRuns请求参数结构体
 */
export interface ListQueryRunsRequest {
  /**
   * <p>SQL脚本ID，必填。来源：CreateQuery / ListQueries 接口返回的 QueryId</p>
   */
  QueryId: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>结束时间戳(毫秒)，可选</p>
   */
  EndTime?: number
  /**
   * <p>请求的数据页数，默认值为1，取值大于等于1</p>
   */
  PageNumber?: number
  /**
   * <p>每页显示的数据条数，默认值为10，最小值为10，最大值为200</p>
   */
  PageSize?: number
  /**
   * <p>运行记录ID列表，可选（不传返回全部）来源：ListQueryRuns 接口返回的 RunId</p>
   */
  RunIds?: Array<string>
  /**
   * <p>起始时间戳(毫秒)，可选，默认查询近30天</p>
   */
  StartTime?: number
  /**
   * <p>SQL脚本版本ID，获取指定版本下的运行记录，可选。来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本</p>
   */
  VersionId?: string
}

/**
 * CreateVolume返回参数结构体
 */
export interface CreateVolumeResponse {
  /**
   * 创建返回数据卷信息
   */
  Data?: CreateVolumeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCatalog请求参数结构体
 */
export interface DeleteCatalogRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 创建模型返回数据
 */
export interface CreateModelRsp {
  /**
   * 模型信息
   */
  Model?: ModelInfo
}

/**
 * ListReleasedQueries请求参数结构体
 */
export interface ListReleasedQueriesRequest {
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>请求的数据页数，默认值为1，取值大于等于1</p>
   */
  PageNumber?: number
  /**
   * <p>每页显示的数据条数，默认值为10，最小值为10，最大值为200</p>
   */
  PageSize?: number
  /**
   * <p>SQL脚本名称，模糊搜索，可选</p>
   */
  QueryName?: string
}

/**
 * GetTags请求参数结构体
 */
export interface GetTagsRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>查询项列表（必填），每项指定 TagId 和 TagValueIds 的对应关系；来源：ListTags 返回的 Items[].TagId 和 Items[].TagValues[].TagValueId</p>
   */
  QueryItems: Array<TagValueQueryItem>
}

/**
 * 创建模型版本返回
 */
export interface CreateModelVersionRsp {
  /**
   * 创建成功
   */
  Created?: boolean
}

/**
 * ExportSemanticModel请求参数结构体
 */
export interface ExportSemanticModelRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>语义模型 ID，可通过 ListSemanticModels 接口获取</p>
   */
  SemanticModelId?: string
  /**
   * <p>指标 ID，可通过 ListMetrics 接口获取</p>
   */
  MetricId?: string
  /**
   * <p>维度 ID，可通过 ListDimensions 接口获取</p>
   */
  DimensionId?: string
  /**
   * <p>语义模型名称</p>
   */
  SemanticModelName?: string
  /**
   * <p>指标名称</p>
   */
  MetricName?: string
  /**
   * <p>维度名称</p>
   */
  DimensionName?: string
  /**
   * <p>实体 ID，可通过 wedata 云 API 的 ListEntities 接口获取，也可改传 EntityName（实体英文名称）</p>
   */
  EntityId?: string
  /**
   * <p>实体名称</p>
   */
  EntityName?: string
}

/**
 * SearchAsset返回参数结构体
 */
export interface SearchAssetResponse {
  /**
   * <p>返回信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: SearchAssetRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListAnalysisSpaces请求参数结构体
 */
export interface ListAnalysisSpacesRequest {
  /**
   * <p>工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。</p>
   */
  WorkspaceId: string
  /**
   * <p>分析空间类型过滤，枚举值：1=普通空间（默认），2=临时分析空间；null/0 视为 1</p>
   */
  SpaceType?: number
  /**
   * <p>页码，从 1 开始；未传默认 1，显式传入必须大于等于 1。</p>
   */
  PageNumber?: number
  /**
   * <p>每页数量；未传默认 10，显式传入必须在 10 到 200 之间。</p>
   */
  PageSize?: number
  /**
   * <p>名称关键字</p>
   */
  Keyword?: string
  /**
   * <p>分析空间id列表（通过listAnalysisSpace接口获取）</p>
   */
  AnalysisSpaceIds?: Array<string>
  /**
   * <p>起始更新时间，毫秒时间戳</p>
   */
  StartUpdateTime?: number
}

/**
 * GetTable返回参数结构体
 */
export interface GetTableResponse {
  /**
   * <p>表信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetTableRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签引用
 */
export interface TagRefVO {
  /**
   * 标签ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelId?: string
  /**
   * 标签值ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueId?: string
  /**
   * 标签名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelName?: string
  /**
   * 标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
  /**
   * 是否已失效
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stale?: boolean
}

/**
 * ListConsoleRoles请求参数结构体
 */
export interface ListConsoleRolesRequest {
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，最小10，最大100</p>
   */
  PageSize?: number
  /**
   * <p>角色名称或描述模糊匹配</p>
   */
  RoleKeyword?: string
}

/**
 * 获取数据目录名称列表响应
 */
export interface ListCatalogNamesRsp {
  /**
   * 数据目录名列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<NameIdentifier>
  /**
   * 下页分页token信息(base64编码，包含offset、snapshotId等)
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * 用户对资产的操作信息
 */
export interface UserActivityInfo {
  /**
   * 是否收藏
- true  是
- false 否
   */
  IsFavorite: boolean
  /**
   * 上次查看时间
   */
  LastViewTime: string
}

/**
 * 资产标识项（公共结构，用于标识一个资产）
 */
export interface AssetItem {
  /**
   * <p>资产类型（必填，大小写不敏感，服务端自动转大写处理）；来源：SearchAsset 返回的 Items[].AssetType</p><p>枚举值：</p><ul><li>CATALOG：目录</li><li>SCHEMA：模式</li><li>VOLUME：卷</li><li>TABLE：表</li><li>VIEW：视图</li><li>FUNCTION：函数</li><li>MODEL：模型</li><li>MODEL_VERSION：模型版本</li><li>NOTEBOOK_FILE：笔记本</li><li>DASHBOARD：仪表板</li><li>CHAT_BI：ChatBI空间</li><li>FILE：文件</li><li>FOLDER：文件夹</li><li>GIT_FOLDER：Git文件夹</li><li>SQL_FILE：SQL文件</li><li>WORKFLOW：工作流</li><li>SCIENCE_EXPERIENCE：实验</li><li>SCIENCE_ML_SERVER：模型服务</li><li>JOB：离线数据接入任务</li><li>STREAM_TASK：实时数据接入任务</li><li>AGENT：智能体</li><li>METRIC：指标</li><li>SEMANTIC_MODEL：语义模型</li></ul>
   */
  AssetType: string
  /**
   * 资产全局ID（必填）；来源：SearchAsset 返回的 Items[].AssetGuid
   */
  AssetGuid: string
}

/**
 * 通用错误信息
 */
export interface CommonFailItem {
  /**
   * <p>uin或者groupId</p>
   */
  Item?: string
  /**
   * <p>错误信息</p>
   */
  FailReason?: string
}

/**
 * PublishQuery返回参数结构体
 */
export interface PublishQueryResponse {
  /**
   * <p>发布SQL脚本返回</p>
   */
  Data?: PublishQueryRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字段级标签信息，用于资产打标时指定字段维度的标签（入参+出参共用）
 */
export interface FieldTagInfo {
  /**
   * 字段名称（必填）；清除标记场景（LabelId=-1）下为待清除字段名
   */
  FieldName: string
  /**
   * <p>标签ID</p><p>特殊值：-1 表示「清除标记」，仅在 BatchAttachAssetTag 接口中生效：服务端会清除该 FieldName 下所有已有字段标签。使用 -1 时 FieldName 必填，其余字段可留空。</p>
   */
  LabelId?: string
  /**
   * 标签名称（可选）
   */
  LabelName?: string
  /**
   * <p>标签类型</p><p>枚举值：</p><ul><li>1：GOVERNANCE_LABEL：治理标签</li><li>2：CUSTOM_LABEL：自定义标签</li><li>3：PROPERTY_LABEL：属性标签</li><li>4：DESENSITIZATION_LABEL：脱敏标签</li></ul><p>字段打标规则：非脱敏标签（1/2/3）时 LabelValue 必填；脱敏标签（4）时 LabelValue 可为空</p>
   */
  LabelType?: number
  /**
   * 字段类型（可选），如 string、int、bigint 等
   */
  FieldType?: string
  /**
   * 标签值ID（可选）；非脱敏标签（LabelType!=4）建议填充；属性标签（LabelType=3）可为0；脱敏标签（LabelType=4）及清除标记（LabelId=-1）场景可留空
   */
  LabelValueId?: string
  /**
   * 标签值；非脱敏标签（LabelType!=4）必填，例如治理/自定义/属性标签均需携带业务语义值；脱敏标签（LabelType=4）及清除标记（LabelId=-1）场景可为空
   */
  LabelValue?: string
}

/**
 * 修改视图信息响应
 */
export interface UpdateViewRsp {
  /**
   * 更新后的视图信息
   */
  View?: ViewInfo
}

/**
 * 通用标签信息（用于查询展示场景），适用于表标签、字段标签等各类资产标签的轻量展示，供GetTable等接口返回使用
 */
export interface CommonTagInfo {
  /**
   * 标签ID
   */
  LabelId?: string
  /**
   * 标签名称
   */
  LabelName?: string
  /**
   * 标签值ID，属性标签（LabelType=3）可为0
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValueId?: string
  /**
   * 标签值，脱敏标签（LabelType=4）时可为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
  /**
   * 标签类型，取值参考LabelType枚举定义：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签
   */
  Type?: number
  /**
   * 标签是否已删除。true表示该LabelId在meta_biz_label中查不到记录，标签已被物理删除；false（默认）表示标签仍存在
   */
  Deleted?: boolean
}

/**
 * 创建标签入参（CreateTags 接口 Tags 列表的元素）
 */
export interface CreateTagInfo {
  /**
   * <p>标签名称（必填，最大长度255）</p>
   */
  Name: string
  /**
   * <p>标签描述（可选，最大长度1000）</p>
   */
  Description?: string
  /**
   * <p>管控状态（可选，默认为 1 未管控）</p><p>枚举值：</p><ul><li>1：UNCONTROLLED：未管控</li><li>2：SYSTEM_CONTROLLED：系统定义已管控</li><li>3：CUSTOMER_CONTROLLED：用户自定义已管控</li></ul>
   */
  Control?: number
  /**
   * <p>标签值列表（可选）；Type=4（脱敏标签）时非必填</p>
   */
  TagValues?: Array<CreateTagValueInfo>
  /**
   * <p>标签类型</p><p>枚举值：</p><ul><li>1：治理标签</li><li>2：自定义标签</li><li>3：属性标签</li><li>4：脱敏标签</li></ul>
   */
  Type?: number
  /**
   * <p>标签来源类型</p><p>枚举值：</p><ul><li>1：系统标签</li><li>2：自定义标签</li></ul>
   */
  SourceType?: number
  /**
   * <p>安全规范类型列表，仅对脱敏标签（Type=4）有效</p><p>枚举值：PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA</p>
   */
  SecurityTypes?: Array<string>
  /**
   * <p>关联的脱敏策略ID（仅当 Type=4 脱敏标签时有效，可空）。空字符串=不关联策略，仅创建标签</p>
   */
  PolicyId?: string
  /**
   * <p>关联调用方的工作空间ID（仅当 PolicyId 非空时有效）</p>
   */
  PolicyBindingWorkspaceId?: string
}

/**
 * UpdateWorkspaceUsersRoles返回参数结构体
 */
export interface UpdateWorkspaceUsersRolesResponse {
  /**
   * <p>结果</p>
   */
  Data?: PlatformStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取table详情的响应
 */
export interface GetTableRsp {
  /**
   * table详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Table?: TableInfo
}

/**
 * ListConsoleRoles返回参数结构体
 */
export interface ListConsoleRolesResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListConsoleRolesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RevokeEntityPermission请求参数结构体
 */
export interface RevokeEntityPermissionRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>回收列表，最多100条</p>
   */
  Grants: Array<PermissionGrantItem>
}

/**
 * GrantEntityPermission返回参数结构体
 */
export interface GrantEntityPermissionResponse {
  /**
   * <p>响应数据</p>
   */
  Data?: GrantEntityPermissionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkspaceRoles返回参数结构体
 */
export interface ListWorkspaceRolesResponse {
  /**
   * <p>工作空间角色结果</p>
   */
  Data?: ListWorkspaceRolesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取模型版本结果
 */
export interface GetModelVersionRsp {
  /**
   * 模型详情
   */
  ModelVersion?: ModelVersionInfo
}

/**
 * 删除table的响应
 */
export interface DeleteTableRsp {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: boolean
}

/**
 * CreateConsoleGroup返回参数结构体
 */
export interface CreateConsoleGroupResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: CreateConsoleGroupRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLocation返回参数结构体
 */
export interface DeleteLocationResponse {
  /**
   * 返回结果
   */
  Data?: DeleteLocationRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字段信息
 */
export interface ColumnInfo {
  /**
   * 字段名称
   */
  Name: string
  /**
   * 字段类型
   */
  Type: string
  /**
   * 字段描述
   */
  Comment?: string
  /**
   * 字段设置
   */
  FieldSetting?: string
  /**
   * 是否为主键
   */
  IsPrimaryKey?: boolean
  /**
   * 字段策略
   */
  DataMaskStrategyInfo?: DataMaskStrategyInfo
  /**
   * 字段级标签列表，仅当请求中FetchOption.FetchTags=true时返回，默认不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
  /**
   * 字段关联的字典维度信息，仅当请求中FetchOption.FetchDictDimensions=true时返回，默认不返回；若该字段未关联任何字典维度则为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictDimension?: DictDimensionInfo
}

/**
 * 创建标签单条结果
 */
export interface CreateTagResultItem {
  /**
   * 标签名称（回填请求入参 Tags[].Name）
   */
  TagName?: string
  /**
   * 标签 ID；Result=1 时非 0，Result=2 时为 0
   */
  TagId?: string
  /**
   * 处理结果状态码；1-成功（含同名复用），2-失败
   */
  Result?: number
  /**
   * 是否本次新增；true-本次新建，false-同名已存在复用
   */
  IsNewAdd?: boolean
  /**
   * 失败错误码（Result=2 时非空）
   */
  ErrorCode?: string
  /**
   * 失败错误文案（Result=2 时非空）
   */
  ErrorMessage?: string
  /**
   * 该标签下的标签值创建结果（顺序与请求 Tags[i].TagValues[] 对应）
   */
  TagValues?: Array<CreateTagValueResultItem>
}

/**
 * 实体类型元数据
 */
export interface EntityTypeMeta {
  /**
   * 实体类型，参考 ListEntityTypeMetas 返回值为准
   */
  EntityType?: string
  /**
   * 显示名称
   */
  DisplayName?: string
}

/**
 * GetVolume请求参数结构体
 */
export interface GetVolumeRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>数据卷名称</p>
   */
  VolumeName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
}

/**
 * CreateWorkspaceRole返回参数结构体
 */
export interface CreateWorkspaceRoleResponse {
  /**
   * <p>创建工作空间角色返回</p>
   */
  Data?: CreateWorkspaceRoleResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddWorkspaceGroups请求参数结构体
 */
export interface AddWorkspaceGroupsRequest {
  /**
   * <p>用户组ID，可通过 ListConsoleGroups 接口获取</p>
   */
  GroupIds: Array<string>
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>角色ID，可通过 ListWorkspaceRoles 接口获取</p>
   */
  RoleIds: Array<string>
}

/**
 * UpdateTags返回参数结构体
 */
export interface UpdateTagsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListConsoleGroupUsers请求参数结构体
 */
export interface ListConsoleGroupUsersRequest {
  /**
   * <p>用户组 ID，可通过 ListConsoleGroups 接口获取</p>
   */
  GroupId: string
  /**
   * <p>用户名称或 UIN 模糊匹配</p>
   */
  UserKeyword?: string
  /**
   * <p>通过 UIN 批量查询用户信息</p>
   */
  UserUins?: Array<string>
  /**
   * <p>多字段排序，如 [{Name: &#39;CreateTime&#39;, Direction: &#39;Desc&#39;}, {Name: &#39;UserName&#39;, Direction: &#39;Asc&#39;}]，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，最小10，最大100</p>
   */
  PageSize?: number
}

/**
 * 角色完整信息
 */
export interface Role {
  /**
   * <p>角色基本信息</p>
   */
  BasicInfo?: RoleBasicInfo
  /**
   * <p>角色权限</p>
   */
  Permissions?: Array<RolePermission>
}

/**
 * GetView返回参数结构体
 */
export interface GetViewResponse {
  /**
   * <p>view详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetViewRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListSemanticModels请求参数结构体
 */
export interface ListSemanticModelsRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>模型ID列表，通过ListSemanticModels接口获取</p>
   */
  IdList?: Array<string>
  /**
   * <p>【已废弃，请改用 Keyword】为兼容存量调用方保留，与 Keyword 同时传时以 Keyword 为准</p><p>关键词</p>
   * @deprecated
   */
  KeyWord?: string
  /**
   * <p>关键词</p><p>规范拼写，替代 KeyWord；与 KeyWord 同时传时以本字段为准</p>
   */
  Keyword?: string
  /**
   * <p>负责人列表</p>
   */
  OwnerList?: Array<string>
  /**
   * <p>更新人列表</p>
   */
  UpdateUserList?: Array<string>
  /**
   * <p>开始更新时间</p>
   */
  StartUpdateTime?: string
  /**
   * <p>结束更新时间</p>
   */
  EndUpdateTime?: string
  /**
   * <p>元数据状态列表</p>
   */
  MetadataStatusList?: Array<number | bigint>
  /**
   * <p>排序方式</p>
   */
  OrderByUpdateTime?: string
  /**
   * <p>页码</p><p>页码，从 1 开始</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p><p>每页返回条数，取值范围 [10, 200]，默认 10</p>
   */
  PageSize?: number
  /**
   * <p>数据源 ID 筛选，关联 t_source.datasource_id（不传=不参与筛选），可通过ListConnections接口获取</p>
   */
  DatasourceId?: string
  /**
   * <p>筛选未关联任何数据源的语义模型（DatasourceId 为空且 FilterNullDatasource=true 时生效）</p>
   */
  FilterNullDatasource?: boolean
  /**
   * <p>目录来源筛选，可选，取值: METALAKE / SETATS（非法取值报 InvalidParameterValue）。按语义模型主表（main_source_id 对应 t_source 行）的 table_type 过滤，与 SemanticModelVO.CatalogSource 归一规则一致：SETATS 仅匹配主表非直连且 table_type = 'SETATS' 的模型；METALAKE 匹配主表非直连且 table_type 非 'SETATS'（含存量空/脏 table_type 兜底）的模型；直连主表 / 无主表（含主表为逻辑视图）的模型不匹配任何 CatalogSource 筛选值。不传或空串表示不参与筛选</p>
   */
  CatalogSource?: string
  /**
   * <p>仅筛选未关联任何业务域的语义模型，默认 false。模型标签未命中任何存活业务域标签。true 时忽略 DomainIdList（两者互斥）</p>
   */
  OrphanOnly?: boolean
  /**
   * <p>业务域 ID 列表，按业务域筛选。传入后通过业务域关联的标签反查命中的语义模型 ID 集合，与入参的 IdList 取并集进行查询。业务域 ID 可通过 wedata 云 API 的 ListOntologyDomains 接口获取</p>
   */
  DomainIdList?: Array<number | bigint>
  /**
   * <p>多字段排序参数列表，数组顺序即排序优先级，同一个 Name 不得重复。Name 当前仅支持 UpdateTime-按更新时间排序；Direction 取值：Asc-升序，Desc-降序。与 OrderByUpdateTime 同时传入时以 OrderBys 为准</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * RemoveWorkspaceGroups返回参数结构体
 */
export interface RemoveWorkspaceGroupsResponse {
  /**
   * <p>移除工作空间用户组是否成功</p>
   */
  Data?: PlatformStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateConsoleUsers返回参数结构体
 */
export interface UpdateConsoleUsersResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateConsoleUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateModel请求参数结构体
 */
export interface UpdateModelRequest {
  /**
   * 目录名称，必填
   */
  CatalogName: string
  /**
   * 模式名称，必填
   */
  SchemaName: string
  /**
   * 模型名称，必填
   */
  ModelName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
  /**
   * 新名称，可选，为空表示不修改名称
   */
  NewName?: string
  /**
   * 新注释，可选，为空表示不修改注释
   */
  NewComment?: string
}

/**
 * ListViewNames返回参数结构体
 */
export interface ListViewNamesResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListViewNamesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作空间用户信息
 */
export interface WorkspaceUserInfo {
  /**
   * <p>用户UIN</p>
   */
  UserUin?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>昵称</p>
   */
  Nickname?: string
  /**
   * <p>角色列表</p>
   */
  Roles?: Array<RoleBasicInfo>
  /**
   * <p>用户来源，group：用户组、user：用户</p>
   */
  UserSource?: string
  /**
   * <p>创建时间，毫秒时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间，毫秒时间戳</p>
   */
  UpdateTime?: string
  /**
   * <p>是否主账号</p>
   */
  IsOwner?: boolean
  /**
   * <p>0: 普通用户 1: entraId用户</p>
   */
  UserTag?: number
  /**
   * <p>是否具有 admin 权限的子账号</p>
   */
  IsAdmin?: boolean
  /**
   * <p>合并后标签（用户直绑 + 用户组继承）</p>
   */
  Tags?: Array<UserTagInfo>
  /**
   * <p>CAM用户绑定的手机号</p>
   */
  PhoneNum?: string
  /**
   * <p>CAM用户绑定的邮箱地址</p>
   */
  Email?: string
}

/**
 * GetTags 出参中标签值结果项
 */
export interface TagValueResultItem {
  /**
   * 标签值ID；对应 ListTags 返回的 Items[].TagValues[].TagValueId
   */
  TagValueId?: string
  /**
   * 标签值内容；对应 ListTags 返回的 Items[].TagValues[].TagValue
   */
  TagValue?: string
}

/**
 * 删除模型结果
 */
export interface DeleteModelRsp {
  /**
   * 是否删除成功
   */
  Result?: boolean
}

/**
 * CreateVolume请求参数结构体
 */
export interface CreateVolumeRequest {
  /**
   * catalog 信息
   */
  CatalogName: string
  /**
   * schema 信息
   */
  SchemaName: string
  /**
   * 数据卷名称
   */
  VolumeName: string
  /**
   * 调用时所在workspace唯一id
   */
  WorkspaceId: string
  /**
   * 描述信息
   */
  Comment?: string
  /**
   * 扩展参数
   */
  Properties?: Array<KVPair>
  /**
   * 存储位置
   */
  StorageLocation?: string
  /**
   * 数据卷类型
   */
  Type?: string
}

/**
 * ListEntityPermissionScopes请求参数结构体
 */
export interface ListEntityPermissionScopesRequest {
  /**
   * <p>实体类型</p><p>枚举值：</p><ul><li>WORKFLOW： 工作流</li><li>FOLDER： 文件夹</li><li>FILE： 文件</li><li>DASHBOARD： 仪表盘</li><li>COMPUTE_RESOURCE： 计算资源</li><li>NOTEBOOK_FILE： Notebook</li><li>SQL_FILE： SQL</li><li>JOB： 离线接入</li><li>CONNECTION： 数据连接</li><li>SCIENCE_EXPERIENCE： 模型实验</li><li>SCIENCE_ML_SERVER： 模型服务</li><li>CHAT_BI： 智能分析空间</li><li>STREAM_TASK： 实时接入</li><li>METRIC： 指标</li><li>AGENT： 智能体</li><li>DATABUDDY_BUSINESS_SPACE： Databuddy业务空间</li><li>SEMANTIC_MODEL： 语义模型</li><li>KNOWLEDGE_BASE： 知识库</li></ul>
   */
  EntityType: string
  /**
   * <p>工作空间ID(建议传)</p>
   */
  WorkspaceId?: string
}

/**
 * UpdateSemanticModel请求参数结构体
 */
export interface UpdateSemanticModelRequest {
  /**
   * <p>YAML</p>
   */
  YamlContent: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>异步开关,缺省false保持同步</p>
   */
  Async?: boolean
  /**
   * <p>强制下线开关,缺省false保持存量校验;Async+Force可组合</p>
   */
  Force?: boolean
}

/**
 * UpdateScheduledTask请求参数结构体
 */
export interface UpdateScheduledTaskRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * <p>定时任务唯一标识</p>
   */
  ScheduledTaskId: string
  /**
   * <p>本次编辑新上传的文件列表，在 Prompt 中通过占位符 [file:FileId/Name] 引用；只需传本次新增的文件，历史文件已在沙箱中无需重传。</p>
   */
  Files?: Array<ScheduledTaskFile>
  /**
   * <p>标准时区</p>
   * @deprecated
   */
  Timezone?: string
  /**
   * <p>失败告警开关</p>
   */
  AlarmEnabled?: boolean
  /**
   * <p>告警渠道</p>
   */
  AlarmChannels?: string
  /**
   * <p>结构化提示词块（PATCH：非空数组=块模式全量替换并按块引用重算附件；空/未传=不更新；与 Prompt 互斥）</p>
   */
  Prompts?: Array<ScheduledTaskPromptBlock>
  /**
   * <p>分析空间 ID（不传=保持原值；传空串=解除绑定，数据分析任务解除后执行时默认使用隐藏智能体；非空=改为该分析空间，须为当前工作空间下存在的分析空间）</p>
   */
  AnalysisSpaceId?: string
  /**
   * <p>调度时区（IANA，如 Asia/Shanghai）。不传保持原值，空串恢复部署地域默认时区；与 Timezone 同传时必须同值。</p>
   */
  TimeZone?: string
  /**
   * <p>任务标签（英文逗号分隔，最多 256 字符，不含控制字符；不传保留，空串清空，非空覆盖）。</p>
   */
  Tags?: string
}

/**
 * GetWorkspace返回参数结构体
 */
export interface GetWorkspaceResponse {
  /**
   * <p>工作空间详情</p>
   */
  Data?: GetWorkspaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveConsoleUsers返回参数结构体
 */
export interface RemoveConsoleUsersResponse {
  /**
   * <p>批量移除控制台用户结果</p>
   */
  Data?: RemoveConsoleUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateEntityPermission请求参数结构体
 */
export interface UpdateEntityPermissionRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>更新列表，最多100条</p>
   */
  Grants: Array<PermissionGrantItem>
}

/**
 * GetTables请求参数结构体
 */
export interface GetTablesRequest {
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>表的全名列表，格式为 catalogName.schemaName.tableName，必填，至少1条，最大20条</p>
   */
  FullNames: Array<string>
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，要求所有FullNames属于同一catalog（分析版额外约束）；空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * SQL脚本详情返回
 */
export interface QueryRsp {
  /**
   * <p>应用ID</p>
   */
  AppId?: string
  /**
   * <p>创建时间戳(毫秒)</p>
   */
  CreateTime?: string
  /**
   * <p>SQL脚本创建人UIN</p>
   */
  CreateUserUin?: string
  /**
   * <p>SQL脚本负责人UIN</p>
   */
  InchargeUserUin?: string
  /**
   * <p>父文件夹ID，根目录为空</p>
   */
  ParentFolderId?: string
  /**
   * <p>节点全路径，由各节点名称组成，如 /aaa/bbb/ccc.sql</p>
   */
  Path?: string
  /**
   * <p>权限信息</p>
   */
  Permissions?: string
  /**
   * <p>SQL脚本配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryConfig?: QueryConfig
  /**
   * <p>SQL脚本ID</p>
   */
  QueryId?: string
  /**
   * <p>SQL脚本名称</p>
   */
  QueryName?: string
  /**
   * <p>是否已发布</p>
   */
  ReleaseStatus?: boolean
  /**
   * <p>状态：active(活跃) 或 deleted(已删除)</p>
   */
  Status?: string
  /**
   * <p>SQL脚本存储信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Storage?: QueryStorage
  /**
   * <p>更新时间戳(毫秒)</p>
   */
  UpdateTime?: string
  /**
   * <p>SQL脚本最近一次操作人UIN</p>
   */
  UpdateUserUin?: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId?: string
}

/**
 * RemoveWorkspaceUsers返回参数结构体
 */
export interface RemoveWorkspaceUsersResponse {
  /**
   * <p>批量移除工作空间用户结果</p>
   */
  Data?: RemoveWorkspaceUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改控制台用户响应
 */
export interface UpdateConsoleUsersRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * ListEntityTypeMetas返回参数结构体
 */
export interface ListEntityTypeMetasResponse {
  /**
   * <p>查询实体类型元数据返回结果</p>
   */
  Data?: ListEntityTypeMetasRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListModels请求参数结构体
 */
export interface ListModelsRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>最大结果条数，默认10，取值1~10000</p>
   */
  MaxResults: number
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>分页信息</p>
   */
  PageToken?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
}

/**
 * 内嵌工作流单次迭代运行信息
 */
export interface InnerWorkflowTaskRunIteration {
  /**
   * <p>内嵌工作流运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
  /**
   * <p>迭代序号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IterationIndex?: string
  /**
   * <p>运行开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>运行结束时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunEndTime?: string
  /**
   * <p>运行状态（参考工作流运行状态枚举）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * <p>运行时长，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunCostTime?: string
  /**
   * <p>运行参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowParams?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
  /**
   * <p>内嵌工作流内部的任务运行</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTaskRun?: InnerWorkflowTaskRunIterationBrief
}

/**
 * 分析空间权限信息（仅供 UI 展示，非鉴权依据）。由 ACL v2 实时计算并回填；权限服务异常时为 null，前端应按最小权限兜底。
 */
export interface AnalysisSpacePermissionInfo {
  /**
   * 粗粒度权限，取值：USE=使用权限，EDIT=编辑权限，MANAGE=管理权限
   */
  Permission?: string
  /**
   * 细粒度权限点列表（当前通常为空数组）
   */
  AuthList?: Array<string>
}

/**
 * 表信息
 */
export interface TableInfo {
  /**
   * 表名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * 字段信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<ColumnInfo>
  /**
   * 属性值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<KVPair>
  /**
   * 分区
注意：此字段可能返回 null，表示取不到有效值。
   */
  Partitioning?: Array<Partitioning>
  /**
   * 索引
注意：此字段可能返回 null，表示取不到有效值。
   */
  Indexes?: Array<Index>
  /**
   * 编辑者
注意：此字段可能返回 null，表示取不到有效值。
   */
  Audit?: Audit
  /**
   * 表版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableFormat?: string
  /**
   * owner信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaOwner?: MetaOwner
  /**
   * 资产全局唯一ID
   */
  AssetGuid?: string
  /**
   * 总文件数
注意：此字段可能返回 null，表示取不到有效值。
   */
  FilesCount?: string
  /**
   * 总数据量大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  FilesSize?: string
  /**
   * 表类型

- Managed 内部
- External 外部
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * 特征表类型：Online-在线表 Offline-离线表 空字符串-非特征表
   */
  FeatureTableType?: string
  /**
   * 特征表详细信息，仅当FeatureTableType不为空时有值
   */
  FeatureTableDetail?: FeatureTableDetail
  /**
   * 当前用户对该实体的权限信息
   */
  PermissionDetail?: PermissionDetail
  /**
   * 表级标签列表，仅当请求中FetchOption.FetchTags=true时返回，默认不返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * git检出规则
 */
export interface SparseCheckoutConfig {
  /**
   * <p>是否启用稀疏检出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enabled?: boolean
  /**
   * <p>是否使用 cone 模式（推荐 true，按目录匹配更高效）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConeMode?: boolean
  /**
   * <p>稀疏检出路径列表（如 [&quot;src/module-a/&quot;, &quot;docs/&quot;]）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Patterns?: Array<string>
}

/**
 * UpdateWorkspaceRole请求参数结构体
 */
export interface UpdateWorkspaceRoleRequest {
  /**
   * 工作空间ID
   */
  WorkspaceId: string
  /**
   * 角色信息
   */
  BasicInfo: RoleBasicInfo
  /**
   * 功能点权限
   */
  Permissions?: Array<RolePermission>
}

/**
 * 回收实体权限响应
 */
export interface RevokeEntityPermissionRsp {
  /**
   * 是否全部成功回收
   */
  AllSuccess?: boolean
  /**
   * 回收失败的项
   */
  FailedItems?: Array<PermissionFailItem>
}

/**
 * 修改模型信息响应
 */
export interface UpdateModelRsp {
  /**
   * 更新后的模型信息
   */
  Model?: ModelInfo
}

/**
 * YAML操作响应
 */
export interface YamlOpRsp {
  /**
   * <p>成功</p>
   */
  Success?: boolean
  /**
   * <p>消息</p>
   */
  Message?: string
  /**
   * <p>汇总</p>
   */
  Summary?: YamlSummary
  /**
   * <p>模型</p>
   */
  Model?: YamlDetail
  /**
   * <p>维度</p>
   */
  Dimensions?: Array<YamlDetail>
  /**
   * <p>指标</p>
   */
  Metrics?: Array<YamlDetail>
  /**
   * <p>模型操作结果列表（YAML 用 models 数组写法时回填；YAML 用 model 单数写法时该字段为空，请读 Model）。model 与 models 在同一 YAML 内互斥；多 models 允许同时携带 metrics（通过 model_ref 归属）/ dimensions（与 model 解耦）</p>
   */
  Models?: Array<YamlDetail>
  /**
   * <p>实体操作结果列表（YAML 用 entities 数组写法时回填；YAML 用 entity 单数写法时该字段为空）。entity 与 entities 在同一 YAML 内互斥，不会同时出现</p>
   */
  Entities?: Array<YamlDetail>
  /**
   * <p>异步任务ID(Async=true时返回,同步为0)</p>
   */
  TaskId?: string
  /**
   * <p>任务状态 PENDING/RUNNING/SUCCESS/FAILED</p>
   */
  TaskStatus?: string
  /**
   * <p>错误摘要(仅FAILED时非空)</p>
   */
  ErrorMessage?: string
  /**
   * <p>Force级联下线时因无权限等原因被跳过下线的对象明细（design §3.6）。整体仍Success，这些对象未下线并在此逐项列出（含可读Reason）。同步/预算内异步等价响应均回填此字段。</p>
   */
  SkippedOfflineItems?: Array<SemanticSkippedOfflineItem>
}

/**
 * 列表分区
 */
export interface ListPartition {
  /**
   * 分区名
   */
  Name: string
  /**
   * 分区列表
   */
  List: Array<Literal>
  /**
   * 属性
   */
  Properties?: Array<KVPair>
}

/**
 * GetWorkspace请求参数结构体
 */
export interface GetWorkspaceRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * 查询控制台用户组列表响应
 */
export interface ListConsoleGroupsRsp {
  /**
   * 用户组列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ConsoleGroupInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 获取模型结果
 */
export interface GetModelRsp {
  /**
   * 模型详情
   */
  Model?: ModelInfo
}

/**
 * 创建标签的单个结果（CreateTags 返回的 Tags[] 元素）
 */
export interface TagIdRelation {
  /**
   * 创建的标签ID
   */
  TagId?: string
  /**
   * 该标签下创建的标签值ID列表
   */
  TagValueIds?: Array<string>
}

/**
 * 统一搜索出参
 */
export interface SearchAssetRsp {
  /**
   * 结果列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<SearchResult>
  /**
   * 分页token，不为空时表示还有下一页数据，作为参数PageToken传递
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * ListFiles请求参数结构体
 */
export interface ListFilesRequest {
  /**
   * <p>工作空间id</p>
   */
  WorkspaceId: string
  /**
   * <p>父目录，不填默认查询根节点</p>
   */
  Parent?: FolderLocator
  /**
   * <p>按文件类型过滤</p>
   */
  FileTypes?: Array<string>
  /**
   * <p>文件名模糊匹配</p>
   */
  NameKeyword?: string
  /**
   * <p>按所有者UIN过滤，多值为或关系</p>
   */
  OwnerUserUins?: Array<string>
  /**
   * <p>是否只列出文件夹，默认 false</p>
   */
  OnlyFolder?: boolean
  /**
   * <p>排序字段列表，如创建时间 [{Name: &#39;CreateTime&#39;, Direction: &#39;DESC&#39;}]，文件名称 [{Name: &#39;Name&#39;, Direction: &#39;ASC&#39;}]</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，默认1，最小值1</p>
   */
  PageNumber?: number
  /**
   * <p>每页条数，默认10，最小值10，最大值100</p><p>取值范围：[10, 100]</p>
   */
  PageSize?: number
}

/**
 * ListTableNames返回参数结构体
 */
export interface ListTableNamesResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListTableNamesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量异步操作的逐项结果
 */
export interface AsyncActionRsp {
  /**
   * 多个操作项的结果列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActionResults?: Array<RunActionBrief>
}

/**
 * CreateLocation返回参数结构体
 */
export interface CreateLocationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OneFlow 透传的 Workspace 异步文件操作信息；作业状态由 Workspace 持久化和维护
 */
export interface AsyncOperation {
  /**
   * 是否异步执行；ZIP 解压创建时为 true
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsAsync: boolean
  /**
   * Workspace 持久化的异步作业 ID，用于查询作业进度
注意：此字段可能返回 null，表示取不到有效值。
   */
  JobId: string
  /**
   * 调用方生成的提交幂等与链路追踪标识
注意：此字段可能返回 null，表示取不到有效值。
   */
  OperationId: string
  /**
   * 异步作业状态：0-未指定，1-已受理，2-解压中，3-回调处理中，4-成功，5-部分失败，6-失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: number
}

/**
 * UpdateWorkflow请求参数结构体
 */
export interface UpdateWorkflowRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>待更新的工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
  /**
   * <p>需要清空的字段名列表，用于将指定字段重置为空。每项为斜杠分隔的字段路径（如 /BaseInfo/Description、/ParamList:[参数ID]），路径段与 NewSetting 字段名一致；列表字段用 字段名:[主键值] 定位单个元素、不带 [] 表示清空整个列表；workflowId、workspaceId、baseInfo 等标识类受保护字段不可删除，路径无效或未命中将返回 InvalidParameterValue 报错。</p>
   */
  FieldToRemoveList?: Array<string>
  /**
   * <p>更新后的工作流配置，仅传入需要变更的部分即可</p>
   */
  NewSetting?: Workflow
}

/**
 * UpdateTableColumn返回参数结构体
 */
export interface UpdateTableColumnResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateTableColumnRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字段关联的字典维度信息，仅返回类型为DICT（字典维度）的维度关联
 */
export interface DictDimensionInfo {
  /**
   * 关联的标准字典代码ID
   */
  DictCodeId?: string
  /**
   * 字典项列表（key-value映射）
注意：此字段可能返回 null，表示取不到有效值。
   */
  DictItems?: Array<DictItem>
}

/**
 * UpdateModelVersion请求参数结构体
 */
export interface UpdateModelVersionRequest {
  /**
   * <p>目录名称，必填</p>
   */
  CatalogName: string
  /**
   * <p>模式名称，必填</p>
   */
  SchemaName: string
  /**
   * <p>模型名称，必填</p>
   */
  ModelName: string
  /**
   * <p>模型版本号，必填</p>
   */
  ModelVersion: number
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>要添加的别名，可选</p>
   */
  AddedAliases?: Array<string>
  /**
   * <p>要移除的别名，可选</p>
   */
  RemovedAliases?: Array<string>
  /**
   * <p>新注释，可选，为空表示不修改注释</p>
   */
  NewComment?: string
}

/**
 * 修改安全规范的 wrapper（区分未传与显式清空）；不传该字段=保持原值；传空数组=显式清空；传非空=覆盖更新
 */
export interface UpdateSecurityTypes {
  /**
   * 安全规范列表（覆盖更新；空数组 = 显式清空）；取值范围：PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA
   */
  SecurityTypes?: Array<string>
}

/**
 * BatchAttachAssetTag请求参数结构体
 */
export interface BatchAttachAssetTagRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>批量打标请求列表；每项指定一个资产及其标签信息</p>
   */
  Items?: Array<AttachAssetTagItem>
}

/**
 * 字段级标签打标项
 */
export interface AssetFieldTagInfo {
  /**
   * 标签ID；特殊值：-1表示清除标记，服务端清除该FieldName下所有字段标签
   */
  TagId?: number
  /**
   * 标签名称
   */
  TagName?: string
  /**
   * 标签类型；枚举值：1-治理标签，2-自定义标签，3-属性标签，4-脱敏标签
   */
  Type?: number
  /**
   * 字段名称
   */
  FieldName?: string
  /**
   * 字段类型，如string、int等
   */
  FieldType?: string
  /**
   * 标签值ID；属性标签可为0
   */
  TagValueId?: number
  /**
   * 标签值；非脱敏标签必填
   */
  TagValue?: string
}

/**
 * KillWorkflowRun返回参数结构体
 */
export interface KillWorkflowRunResponse {
  /**
   * <p>终止工作流的运行响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: AsyncActionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteFolder请求参数结构体
 */
export interface DeleteFolderRequest {
  /**
   * <p>工作空间id</p>
   */
  WorkspaceId: string
  /**
   * <p>待删除的文件夹</p>
   */
  Folder: FolderLocator
  /**
   * <p>软删除还是从回收站硬删除</p><p>枚举值：</p><ul><li>false： 软删除到回收站</li><li>true： 从回收站硬删除</li></ul>
   */
  ForceDelete?: boolean
}

/**
 * 模型列表返回
 */
export interface ListModelsRsp {
  /**
   * 模型列表
   */
  Items?: Array<ModelInfo>
  /**
   * 总数量
   */
  TotalCount?: string
  /**
   * 分页令牌
   */
  NextPageToken?: string
}

/**
 * 添加控制台用户响应
 */
export interface AddConsoleUsersRsp {
  /**
   * <p>操作是否成功</p>
   */
  Status?: boolean
}

/**
 * 更新文件夹回包
 */
export interface UpdateFolderRsp {
  /**
   * <p>更新文件夹结果，true为成功</p>
   */
  Status?: boolean
}

/**
 * 节点树
 */
export interface NodeTreeVO {
  /**
   * 节点列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeList?: Array<NodeVO>
  /**
   * 连接列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  EdgeList?: Array<EdgeVO>
}

/**
 * 获取已发布SQL脚本列表返回结果
 */
export interface ListReleasedQueriesRsp {
  /**
   * 已发布SQL脚本列表
   */
  Items?: Array<ReleasedQuery>
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 总个数
   */
  TotalCount?: string
  /**
   * 总分页页码
   */
  TotalPageNumber?: string
}

/**
 * 权限操作失败项（对齐 platform_business.FailItem{UserEntityPermission + FailReason}）
 */
export interface PermissionFailItem {
  /**
   * 失败的授权项
   */
  Grant?: PermissionGrantItem
  /**
   * 失败原因
   */
  FailReason?: string
}

/**
 * GetFile请求参数结构体
 */
export interface GetFileRequest {
  /**
   * <p>工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId</p>
   */
  WorkspaceId: string
  /**
   * <p>文件 ID。来源：CreateFile / ListFiles 接口返回的 FileId。与 FilePath 二选一</p>
   */
  FileId?: string
  /**
   * <p>文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType</p>
   */
  FileType?: string
  /**
   * <p>是否返回文件内容。true 时 Storage.Content 返回 base64 内容，默认 false</p>
   */
  IncludeContent?: boolean
  /**
   * <p>文件版本 ID。来源：ListCodeFileVersions 接口返回的 VersionId。不传则读取最新版本</p>
   */
  VersionId?: string
  /**
   * <p>文件完整路径，以 / 开头，如 /etl/daily/demo.ipynb。与 FileId 二选一</p>
   */
  FilePath?: string
}

/**
 * 定时任务提示词中引用的文件
 */
export interface ScheduledTaskFile {
  /**
   * <p>文件标识，与 Prompt 中占位符 [file:FileId/Name] 的 FileId 一致；仅支持 [A-Za-z0-9._-]</p>
   */
  FileId?: string
  /**
   * <p>文件名，与 Prompt 中占位符 [file:FileId/Name] 的 Name 一致</p>
   */
  Name?: string
  /**
   * <p>可下载的 COS 地址（允许携带签名），仅用于一次性写入沙箱</p>
   */
  CosUrl?: string
}

/**
 * ListReleasedQueries返回参数结构体
 */
export interface ListReleasedQueriesResponse {
  /**
   * <p>获取已发布SQL脚本列表返回结果</p>
   */
  Data?: ListReleasedQueriesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateScheduledTask请求参数结构体
 */
export interface CreateScheduledTaskRequest {
  /**
   * <p>工作空间 ID（通过listWorkSpaces接口获取）</p>
   */
  WorkspaceId: string
  /**
   * <p>任务名称，最大 256 字符</p>
   */
  Name: string
  /**
   * <p>六段 cron 表达式</p>
   */
  Schedule: string
  /**
   * <p>会话类型：1=数据分析，2=数据工程</p>
   */
  SessionType: number
  /**
   * <p>调度类型：1=每天，2=间隔，3=单次</p>
   */
  ScheduleType: number
  /**
   * <p>任务提示词（与 Prompts 二选一——结构化块模式下可不传本字段）</p><p>任务提示词</p>
   */
  Prompt?: string
  /**
   * <p>分析空间 ID（可选，含数据分析任务；通过 listAnalysisSpaces 接口获取）。不传时，执行前由后端默认创建隐藏智能体；传了则必须是当前工作空间下存在的分析空间</p>
   */
  AnalysisSpaceId?: string
  /**
   * <p>技能 ID 列表（通过listCustomSkills接口获取）</p>
   */
  SkillIds?: string
  /**
   * <p>模型 ID（通过listAIModels接口获取）</p>
   */
  ModelId?: string
  /**
   * <p>上海时区本地零点的毫秒时间戳字符串；0 表示不传</p>
   */
  StartTime?: string
  /**
   * <p>上海时区本地零点的毫秒时间戳字符串；0 表示不传</p>
   */
  EndTime?: string
  /**
   * <p>mcpid列表（mcpconnectionid），通过listMcpConnectors接口获取</p>
   */
  MCPIds?: string
  /**
   * <p>本次新上传的文件列表，在 Prompt 中通过占位符 [file:FileId/Name] 引用；创建时一次性写入任务沙箱 /root/uploads/{FileId}/{Name}，不落库。</p>
   */
  Files?: Array<ScheduledTaskFile>
  /**
   * <p>标准时区，如 <code>Asia/Shanghai</code></p>
   * @deprecated
   */
  Timezone?: string
  /**
   * <p>是否开启失败告警</p>
   */
  AlarmEnabled?: boolean
  /**
   * <p>告警渠道</p><p>参数格式：<code>AlarmEnabled=true</code> 时必填且必须是合法 JSON 数组（元素含 <code>notificationId</code>），≤512 字符</p>
   */
  AlarmChannels?: string
  /**
   * <p>结构化提示词块（与 ChatDataClaw prompt[] 对齐；与 Prompt 互斥，同传报错；文件类块的临时 URL 不可持久化，按 Name 与 Files 匹配转稳定引用）</p>
   */
  Prompts?: Array<ScheduledTaskPromptBlock>
  /**
   * <p>模板 Tags，英文逗号分隔，整体最多 256 字符；不传表示无标签。</p>
   */
  Tags?: string
  /**
   * <p>调度时区（IANA，如 Asia/Shanghai）。不传时使用部署地域默认时区；与 Timezone 同传时必须同值。</p>
   */
  TimeZone?: string
}

/**
 * 查询工作空间角色列表
 */
export interface ListWorkspaceRolesRsp {
  /**
   * <p>角色列表</p>
   */
  Items?: Array<Role>
  /**
   * <p>当前页码</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小</p>
   */
  PageSize?: number
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>总页数</p>
   */
  TotalPageNumber?: number
}

/**
 * UpdateWorkspace请求参数结构体
 */
export interface UpdateWorkspaceRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>工作空间名称，max_len=128</p>
   */
  WorkspaceName: string
  /**
   * <p>工作空间描述，max_len=300</p>
   */
  Description?: string
}

/**
 * UpdateSchema请求参数结构体
 */
export interface UpdateSchemaRequest {
  /**
   * <p>数据目录名称，必填</p>
   */
  CatalogName: string
  /**
   * <p>schema名称，必填</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>新描述，可选，为空表示不修改注释</p>
   */
  NewComment?: string
  /**
   * <p>数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。可通过 ListConnections 获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * CreateExperiment请求参数结构体
 */
export interface CreateExperimentRequest {
  /**
   * <p>工作空间ID（必填），可通过 ListWorkspaces 接口获取（返回 Items[].WorkspaceId）</p>
   */
  WorkspaceId: string
  /**
   * <p>实验名称（必填），同一工作空间内唯一</p>
   */
  Name: string
  /**
   * <p>实验类型（必填），取值：MACHINE_LEARNING（机器学习）/ CLASSIFICATION（分类）/ REGRESSION（回归）/ FORECASTING（时间序列预测）/ AGENT（智能体）。传入其他值将返回 InvalidParameter.ExperimentTypeInvalid</p>
   */
  Type: string
  /**
   * <p>实验描述（可选），建议长度不超过 1024 字符</p>
   */
  Description?: string
  /**
   * <p>Studio目录树文件夹节点ID（可选），即实验所在的目录节点，可通过 ListFiles 接口获取（返回 Items[].Node.FileId）</p>
   */
  StudioId?: string
  /**
   * <p>实验标签列表（可选），由调用方自定义的 key/value 键值对（key、value 均为字符串），无需从其他接口获取；系统保留标签 key 会被忽略</p>
   */
  Tags?: Array<ExperimentTag>
  /**
   * <p>AutoML配置（可选，仅 Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时需要），包含评估指标、搜索空间、最大运行时间/次数/并发等。未传时默认值：MaxRuntimeMinutes=60、MaxRunCount=100、MaxConcurrency=1；EvaluationMetric 与 SearchSpace 默认值见字段说明</p>
   */
  AutoMlConf?: AutoMlConf
  /**
   * <p>训练数据配置（可选，仅 AutoML 类型实验需要），指定训练数据表（Catalog.Schema.Table 三段式，可通过 ListCatalogs/ListSchemas/ListTables 接口获取）与目标标签列</p>
   */
  TrainingData?: TrainingData
  /**
   * <p>计算资源组ID（Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时必填，其他类型可选），指定实验运行所使用的计算资源，可通过 ListComputeResourceOptions 接口获取（返回 Resources[].BasicInfo.ResourceId）</p>
   */
  ResourceGroupId?: string
}

/**
 * DeleteSchema返回参数结构体
 */
export interface DeleteSchemaResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteSchemaRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkspaceRole返回参数结构体
 */
export interface DeleteWorkspaceRoleResponse {
  /**
   * 删除工作空间角色结果
   */
  Data?: DeleteWorkspaceRoleResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建实验响应
 */
export interface CreateExperimentRsp {
  /**
   * 创建的实验ID
   */
  ExperimentId?: string
}

/**
 * 分析智能体模型策略增量，V1 / V2 共用。
 */
export interface AnalysisAgentModelPolicyPatch {
  /**
   * 必填：ListAgentModels 编辑视图返回的 PolicyRevision，初始为 0。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpectedRevision: string
  /**
   * 未传保留原默认（若本次禁用它则改为 Auto）；空串或 Auto 模型 ID 表示显式选择 Auto。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultModelId: string
  /**
   * 只提交有变动的模型；未提交的模型配置不变。
   */
  Changes: Array<AnalysisAgentModelChange>
}

/**
 * ListCatalogNames返回参数结构体
 */
export interface ListCatalogNamesResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListCatalogNamesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 枚举项统计（如运行状态、错误码的数量分布）
 */
export interface ScheduleBizEnumBrief {
  /**
   * 枚举标签键
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelKey?: string
  /**
   * 枚举标签值
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelValue?: string
  /**
   * 枚举项统计数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
}

/**
 * 实验标签（调用方自定义的 key/value 键值对，非数据资产标签）
 */
export interface ExperimentTag {
  /**
   * 标签键（调用方自定义，系统保留 key 会被忽略）
   */
  Key?: string
  /**
   * 标签值（调用方自定义）
   */
  Value?: string
}

/**
 * CreateSchema返回参数结构体
 */
export interface CreateSchemaResponse {
  /**
   * <p>schema信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CreateSchemaRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFolder返回参数结构体
 */
export interface CreateFolderResponse {
  /**
   * <p>创建文件夹结果</p>
   */
  Data?: CreateFolderRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkflowsRsp
 */
export interface ListWorkflowsRsp {
  /**
   * 当前页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页大小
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
  /**
   * 工作流列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<WorkflowBrief>
}

/**
 * 查询实体已授权列表响应
 */
export interface ListEntityPermissionsRsp {
  /**
   * 权限授予列表
   */
  Items?: Array<PermissionGrant>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页条数
   */
  PageSize?: number
  /**
   * 总条数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 脱敏策略绑定的敏感标签（精简视图）。相比通用 CommonTagInfo，仅保留策略视角下必要的三字段，避免序列化冗余。Type 固定为 4（DESENSITIZATION_LABEL 脱敏标签）
 */
export interface DataMaskLabelInfo {
  /**
   * 敏感标签 ID，对应 catalog-manager meta_biz_label.id
   */
  LabelId?: string
  /**
   * 敏感标签名称，对应 catalog-manager meta_biz_label.name
   */
  LabelName?: string
  /**
   * 标签类型，固定值 4（DESENSITIZATION_LABEL 脱敏标签）。参考 enum LabelType：1=业务标签、2=技术标签、3=分类标签、4=脱敏标签
   */
  Type?: number
}

/**
 * DeleteTable请求参数结构体
 */
export interface DeleteTableRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>表名</p>
   */
  TableName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。分析版catalog不支持删除表，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * ListWorkspaceGroupUsers返回参数结构体
 */
export interface ListWorkspaceGroupUsersResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListWorkspaceGroupUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkspaceRole请求参数结构体
 */
export interface DeleteWorkspaceRoleRequest {
  /**
   * 工作空间ID
   */
  WorkspaceId: string
  /**
   * 角色ID，可通过 ListWorkspaceRoles 接口获取
   */
  RoleId: string
}

/**
 * AddConsoleUsers请求参数结构体
 */
export interface AddConsoleUsersRequest {
  /**
   * <p>角色 ID 列表，可通过 ListConsoleRoles 接口获取</p><p>枚举值：</p><ul><li>2001： 控制台管理员</li><li>2002： 控制台成员</li></ul>
   */
  RoleIds: Array<string>
  /**
   * <p>用户 UIN 列表，单次最多100个，与 UserNames 二选一必传，同时传入或均不传入将返回错误。仅支持添加 CAM 中已存在的账号。</p>
   */
  UserUins?: Array<string>
  /**
   * <p>要创建的角色SSO账号名列表，与 UserUins 二选一必传，同时传入或均不传入将返回错误</p><p>入参限制：字母、数字以及 +=,.@-_ 字符，最长 64 个字符</p>
   */
  UserNames?: Array<string>
  /**
   * <p>Cam角色ID</p><p>身份提供商类型为SAML，且支持控制台登录的角色ID，您可以调用GetRole接口获取Role id：https://cloud.tencent.com/document/product/598/36221</p>
   */
  CamRoleId?: string
}

/**
 * 任务重试策略
 */
export interface TaskRetryStrategy {
  /**
   * 最多重试次数，默认3
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxRetryTimes?: number
  /**
   * 重试之间等待时间，默认5
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryBetweenWaitTime?: number
  /**
   * 重试之间等待时间单位
毫秒：MILLISECOND秒：SECOND分钟（默认）：MINUTE小时：HOUR
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetryBetweenWaitTimeUnit?: string
  /**
   * 任务运行失败时重试开关，默认为true
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRunFailureRetrySwitch?: boolean
  /**
   * 任务运行超时时重试开关，默认为false
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRunTimeoutRetrySwitch?: boolean
}

/**
 * 创建分析空间响应（仅返回 Key，详情请调 GetAnalysisSpace）
 */
export interface CreateAnalysisSpaceRsp {
  /**
   * 新建分析空间唯一标识。请保存该值，用于后续 GetAnalysisSpace、UpdateAnalysisSpace、DeleteAnalysisSpace 及资源绑定相关接口。
   */
  AnalysisSpaceId?: string
  /**
   * <p>数据资产准备状态：同步执行时为 READY，后台准备时为 PREPARING</p>
   */
  PrepareStatus?: string
}

/**
 * ExportSemanticModel返回参数结构体
 */
export interface ExportSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ExportYamlRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListViews请求参数结构体
 */
export interface ListViewsRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，默认10</p>
   */
  MaxResults?: number
  /**
   * <p>分页token</p>
   */
  PageToken?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。可通过 ListConnections 获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 批量移除控制台用户响应
 */
export interface RemoveConsoleUsersRsp {
  /**
   * <p>请求已完成处理；即使部分失败也为 true，逐个结果以 SuccessUins/FailItems 为准</p>
   */
  Status?: boolean
  /**
   * <p>删除成功的用户 UIN 列表</p>
   */
  SuccessUins?: Array<string>
  /**
   * <p>失败项列表（Item 为用户 UIN，FailReason 为失败原因）</p>
   */
  FailItems?: Array<CommonFailItem>
}

/**
 * KillWorkflowRun请求参数结构体
 */
export interface KillWorkflowRunRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
  /**
   * <p>待终止的工作流运行ID列表，可通过 ListWorkflowRuns 获取</p>
   */
  WorkflowRunIds?: Array<string>
  /**
   * <p>是否终止该工作流下所有未进入终态的运行。非必填，默认 false</p>
   */
  KillAllRuns?: boolean
  /**
   * <p>是否只终止处于准备中（Pending）状态的运行，即已获得并发、任务尚未开始下发的运行；不包含排队等待并发中的运行。非必填，默认 false。仅在未指定 WorkflowRunIds 且 KillAllRuns未指定 或为 false 时生效</p>
   */
  OnlyKillPendingRuns?: boolean
}

/**
 * 搜索命中的高亮
 */
export interface Highlighting {
  /**
   * 名称
   */
  Name?: string
  /**
   * 描述
   */
  Comment?: string
  /**
   * 片段
   */
  TextFragments?: Array<Fragment>
}

/**
 * ListWorkflowTaskRuns返回参数结构体
 */
export interface ListWorkflowTaskRunsResponse {
  /**
   * <p>查询工作流任务历史运行列表响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListWorkflowTaskRunsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用bool返回
 */
export interface PlatformStatusRsp {
  /**
   * 通用返回
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * 获取SQL脚本运行记录结果返回
 */
export interface GetQueryRunRsp {
  /**
   * <p>执行内容</p>
   */
  Content?: string
  /**
   * <p>执行耗时(毫秒)</p>
   */
  CostTime?: string
  /**
   * <p>执行开始时间</p>
   */
  CreateTime?: string
  /**
   * <p>结果数据</p>
   */
  Data?: string
  /**
   * <p>结果文件路径</p>
   */
  ResultFilePath?: string
  /**
   * <p>结果字段列表</p>
   */
  ResultSchema?: Array<QueryResultColumn>
  /**
   * <p>结果总行数</p>
   */
  TotalCount?: string
  /**
   * <p>Dashboard 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DashboardConf?: string
}

/**
 * GetLocation请求参数结构体
 */
export interface GetLocationRequest {
  /**
   * 存储位置名，必填
   */
  LocationName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
}

/**
 * GetCompute返回参数结构体
 */
export interface GetComputeResponse {
  /**
   * 查询计算资源详情返回结果
   */
  Data?: GetComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnbindWorkflowBundleRsp
 */
export interface UnbindWorkflowBundleRsp {
  /**
   * 操作状态，true 表示成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * DeleteTags请求参数结构体
 */
export interface DeleteTagsRequest {
  /**
   * 工作空间ID（必填）
   */
  WorkspaceId: string
  /**
   * 要删除的标签ID列表（必填）；来源：ListTags 返回的 Items[].TagId
   */
  TagIds: Array<string>
}

/**
 * RunWorkflow请求参数结构体
 */
export interface RunWorkflowRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
  /**
   * <p>运行类型。必填。取值：1 普通运行，2 高级运行</p>
   */
  RunType: number
  /**
   * <p>运行类型为高级运行时填写的自定义运行参数</p>
   */
  AdvancedParams?: Array<TaskSchedulingParameterBrief>
  /**
   * <p>本次需要运行指定的任务ID集合，可通过 ListWorkflowTasks 获取，不传默认运行该工作流下所有任务</p>
   */
  TaskIds?: Array<string>
  /**
   * <p>幂等令牌。非必填，相同令牌的重复请求只会触发一次运行</p>
   */
  IdempotencyToken?: string
  /**
   * <p>计划调度时间列表配置</p>
   */
  ScheduledTimeConfig?: ScheduledTimeConfig
}

/**
 * GetModelVersion请求参数结构体
 */
export interface GetModelVersionRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>模型版本号</p>
   */
  ModelVersion: number
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
}

/**
 * DeleteSemanticModel返回参数结构体
 */
export interface DeleteSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: YamlOpRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetCompute请求参数结构体
 */
export interface GetComputeRequest {
  /**
   * 工作空间 ID
   */
  WorkspaceId: string
  /**
   * 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致
   */
  ComputeResourceId?: string
}

/**
 * 修改标签入参
 */
export interface UpdateTagInfo {
  /**
   * 标签ID（必填）；来源：ListTags 返回的 Items[].TagId 或 CreateTags 返回的 TagIds[]
   */
  TagId: number
  /**
   * 标签名称（可选；系统标签 SourceType=1 不可改）
   */
  Name?: string
  /**
   * 标签描述（可选）
   */
  Description?: string
  /**
   * 管控状态（可选，不传则保持原值不变）；枚举值：1-UNCONTROLLED，2-SYSTEM_CONTROLLED，3-CUSTOMER_CONTROLLED
   */
  Control?: number
  /**
   * 标签值列表（可选；系统标签 SourceType=1 不可改）；TagValues[].TagValueId 来源：ListTags 返回的 Items[].TagValues[].TagValueId（0 表示新增）
   */
  TagValues?: Array<UpdateTagValueInfo>
  /**
   * 安全规范变更（仅 Type=4 脱敏标签有效）；不传=保持原值；传 SecurityTypes.Values=[]（空数组）=显式清空；传非空=覆盖更新；枚举值：PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA
   */
  SecurityTypes?: UpdateSecurityTypes
  /**
   * 脱敏策略关联变更（仅 Type=4 脱敏标签有效）；不传=保持原关联不动；PolicyId 非空=关联/更换；PolicyId 空字符串=解绑；⚠️ 一个脱敏标签同一时刻只能关联 1 个脱敏策略
   */
  Policy?: UpdatePolicyAttaching
}

/**
 * 字段简要信息，用于批量修改表字段描述时传入
 */
export interface ColumnBrief {
  /**
   * 字段名称
   */
  Name: string
  /**
   * 字段类型
   */
  Type?: string
  /**
   * 描述配置
   */
  Comment?: string
}

/**
 * UpdateWorkspaceUsersTags请求参数结构体
 */
export interface UpdateWorkspaceUsersTagsRequest {
  /**
   * <p>必填，用户UIN列表，单次最多100个</p>
   */
  UserUins: Array<string>
  /**
   * <p>必填，工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>待更新的标签集合（标签维度及标签值通过 ID 指定），覆盖更新语义：传入后将被覆盖为目标用户的全部直绑标签，不传或传空数组则清空目标用户的所有直绑标签。每个元素中 TagId 必填，Values[].TagValueId 必填；传入的 TagValue、Source、GroupNames 服务端不读取，无需传入。标签维度与标签值可先通过 CreateTags / CreateTagValues 创建，再通过 ListTags 获取 ID（TagId 取 Items[].TagId，TagValueId 取 Items[].TagValues[].TagValueId）。</p>
   */
  Tags?: Array<UserTagInfo>
}

/**
 * UpdateWorkspaceUsersRoles请求参数结构体
 */
export interface UpdateWorkspaceUsersRolesRequest {
  /**
   * <p>用户ID</p>
   */
  UserUins: Array<string>
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>角色ID，可通过 ListWorkspaceRoles 接口获取</p>
   */
  RoleIds: Array<string>
}

/**
 * DeleteFile返回参数结构体
 */
export interface DeleteFileResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteFileResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteView返回参数结构体
 */
export interface DeleteViewResponse {
  /**
   * 操作结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteViewRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkflowRunsRsp
 */
export interface ListWorkflowRunsRsp {
  /**
   * 当前页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页大小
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
  /**
   * 工作流运行列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<WorkflowRun>
  /**
   * 工作流运行状态数量统计。
统计口径为当前筛选条件下的全量数据，不受 PageNumber / PageSize 影响
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizStateEnumInfos?: Array<ScheduleBizEnumBrief>
  /**
   * 工作流运行错误码数量统计。
统计口径为当前筛选条件下的全量数据，不受 PageNumber / PageSize 影响
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizErrorCodeEnumInfos?: Array<ScheduleBizEnumBrief>
}

/**
 * 获取数据表名称列表响应
 */
export interface ListTableNamesRsp {
  /**
   * 数据表名数组
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<NameIdentifier>
  /**
   * 下页分页token信息(base64编码，包含offset、snapshotId等)
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * UpdateAnalysisSpace请求参数结构体
 */
export interface UpdateAnalysisSpaceRequest {
  /**
   * <p>分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。</p>
   */
  AnalysisSpaceId: string
  /**
   * <p>工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。</p>
   */
  WorkspaceId: string
  /**
   * <p>示例问题列表（必填，采用全量覆盖语义）。调用方必须完整回传当前列表；传空数组 [] 表示清空。最多 20 条，单条长度不超过 500 字符。</p>
   */
  ExampleQuestions: Array<string>
  /**
   * <p>分析空间名称（可选；传入则更新；1.UTF-8 不超过255字节（大约85个汉字。2.不含/或\。3.ASCII 控制字符范围（0-31和 127）。4.去掉首尾空格后不能是.或..））</p>
   */
  Name?: string
  /**
   * <p>分析空间描述（可选；传入则更新）</p>
   */
  Description?: string
  /**
   * <p>分析空间计算资源id（通过listComputeResources接口获取）</p>
   */
  ComputeResourceId?: string
  /**
   * <p>计算资源类型标签（SPARK/DORIS）（通过listComputeResources接口获取）</p>
   */
  ClusterType?: string
  /**
   * <p>嵌出页首页图片 URL（可选；华莱士嵌出界面优化需求）。proto3 optional PATCH 三态：未传→不修改（保留原值）；显式传空串→清空首页图片（回到未上传态）；显式传非空→更新首页图片 URL。</p>
   */
  HomepageImage?: string
  /**
   * <p>嵌出页首页欢迎语（可选；华莱士嵌出界面优化需求）。proto3 optional PATCH 三态（语义同 HomepageImage）；建议 ≤ 30 字。</p>
   */
  WelcomeMessage?: string
  /**
   * <p>是否展示sql（0-不展示，1-展示），默认1</p>
   */
  ShowSql?: number
  /**
   * <p>用户头像（只接受cos白名单cos.wedata3.hos以及随机头像CDN：cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png）</p>
   */
  Avatar?: string
  /**
   * <p>分析报告偏好（可选）：TRACEABLE=分析溯源，PRESENTATION=汇报与分享；未传表示不修改。</p>
   */
  ReportStyle?: string
  /**
   * <p>未传不修改模型策略。提交时须携带版本及至少一项变更。</p>
   */
  ModelPolicyPatch?: AnalysisAgentModelPolicyPatch
}

/**
 * 列表条目：存储位置与其 COS 文件事件订阅平铺（前端无需二次取值/匹配）
 */
export interface ListLocationItem {
  /**
   * 存储位置详情
   */
  Location?: LocationInfo
  /**
   * COS 文件事件订阅明细（未订阅时为空，非空即已订阅）
   */
  FileEventSubscription?: CosEventSubscription
}

/**
 * ListEntityTypeMetas请求参数结构体
 */
export interface ListEntityTypeMetasRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>场景类型</p><p>枚举值：</p><ul><li>0： 未指定（默认，返回空）</li><li>1： 文件系统场景</li><li>2： 最近使用场景</li><li>3： 搜索场景</li><li>4： 收藏场景</li></ul>
   */
  SceneType?: number
}

/**
 * StopCompute返回参数结构体
 */
export interface StopComputeResponse {
  /**
   * 停止计算资源返回结果
   */
  Data?: StopComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 角色基础信息
 */
export interface RoleBasicInfo {
  /**
   * <p>角色ID，可通过 ListWorkspaceRoles / ListConsoleRoles 接口获取；创建/更新角色时无需填写（由系统自动生成，创建成功后从响应 Data.RoleId 获取）</p>
   */
  Id?: string
  /**
   * <p>角色名称</p>
   */
  Name?: string
  /**
   * <p>角色描述</p>
   */
  Description?: string
  /**
   * <p>显示名称</p>
   */
  DisplayName?: string
  /**
   * <p>角色类型：workspace=工作空间系统角色，workspace_custom=工作空间自定义角色，console=控制台角色；查询时返回，创建时无需填写（系统固定创建自定义角色）</p>
   */
  RoleType?: string
  /**
   * <p>角色来源（查询侧字段，创建时无需填写）：0=未指定，1=用户直绑，2=用户组继承，3=两者都有</p>
   */
  Source?: number
  /**
   * <p>继承来源的用户组名称列表（查询侧字段，创建时无需填写），Source=1 时为空</p>
   */
  GroupNames?: Array<string>
}

/**
 * 停止计算资源返回结果
 */
export interface StopComputeRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 函数资源
 */
export interface FunctionResource {
  /**
   * 资源类型，取值如file(文件)、jar(jar包)、archive(归档文件)等
   */
  ResourceType?: string
  /**
   * 资源路径
   */
  Uri?: string
}

/**
 * BatchAttachAssetTag返回参数结构体
 */
export interface BatchAttachAssetTagResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: BatchAttachAssetTagRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型信息
 */
export interface ModelInfo {
  /**
   * <p>模型名称</p>
   */
  Name: string
  /**
   * <p>catalog信息</p>
   */
  CatalogName: string
  /**
   * <p>schema 信息</p>
   */
  SchemaName: string
  /**
   * <p>模型描述</p>
   */
  Comment?: string
  /**
   * <p>最新版本号</p>
   */
  LatestVersion?: string
  /**
   * <p>扩展数据</p>
   */
  Properties?: Array<KVPair>
  /**
   * <p>审计数据</p>
   */
  Audit?: Audit
  /**
   * <p>责任人信息</p>
   */
  MetaOwner?: MetaOwner
  /**
   * <p>id</p>
   */
  Id?: string
  /**
   * <p>资产全局唯一ID</p>
   */
  AssetGuid?: string
  /**
   * <p>当前用户对该实体的权限信息</p>
   */
  PermissionDetail?: PermissionDetail
  /**
   * <p>标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * UpdateWorkflow返回参数结构体
 */
export interface UpdateWorkflowResponse {
  /**
   * <p>更新工作流响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: UpdateWorkflowRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * <p>嵌套工作流任务运行的查询选项。<br>PageNumber：页码，从 1 开始<br>PageSize：每页数量，最大 200<br>RunStates：按运行状态过滤，如 ["SUCCESS"]</p>
 */
export interface InnerWorkflowTaskRunListOption {
  /**
   * <p>分页页码，从 1 开始。非必填，默认 1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * <p>每页大小。非必填，默认 10，取值范围 [10, 200]</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * <p>迭代运行状态，精确匹配。非必填，多选（多个值之间为 OR 关系）。</p><p>可填 SUCCESS / FAILED 等，具体参考本接口出参 InnerWorkflowTaskRunIteration.RunState 字段返回值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStates?: Array<string>
}

/**
 * ListWorkspaceUsers返回参数结构体
 */
export interface ListWorkspaceUsersResponse {
  /**
   * <p>查询工作空间用户列表响应</p>
   */
  Data?: ListWorkspaceUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 任务类型属性键值对
 */
export interface TaskTypeProperty {
  /**
   * <p>属性键名。用于TaskType内的入参时，若不传或为空，该属性项被服务端静默忽略（不报错），等同于该属性未配置。合法 PropertyKey 清单请参考TaskType中描述。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertyKey?: string
  /**
   * <p>属性值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PropertyValue?: string
}

/**
 * ListTableNames请求参数结构体
 */
export interface ListTableNamesRequest {
  /**
   * <p>数据目录名，必填</p>
   */
  CatalogName: string
  /**
   * <p>数据库名，必填</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，可选，默认10</p>
   */
  MaxResults?: string
  /**
   * <p>分页token信息(base64编码，包含offset、snapshotId等)</p>
   */
  PageToken?: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS</p>
   */
  CatalogSource?: string
}

/**
 * 资产标签查询结果（GetAssetTags 接口 Items 列表的元素）
 */
export interface AssetTagsResult {
  /**
   * 资产类型；对应 SearchAsset 返回的 Items[].AssetType
   */
  AssetType?: string
  /**
   * 资产全局ID；对应 SearchAsset 返回的 Items[].AssetGuid
   */
  AssetGuid?: string
  /**
   * 该资产上挂载的资产级标签列表
   */
  Tags?: Array<AssetTagInfo>
}

/**
 * 工作流基本信息（出参用，含系统生成字段与负责人展示信息）
 */
export interface WorkflowBaseInfoDetail {
  /**
   * 工作流名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * 工作流ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * 创建人UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
  /**
   * 工作流运行人UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 工作流负责人用户名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserName?: string
  /**
   * 工作流负责人UIN
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerUserUin?: string
  /**
   * 工作流负责人展示名
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerDisplayName?: string
  /**
   * 创建时间，单位：毫秒时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 更新时间，单位：毫秒时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
}

/**
 * CreateTags返回参数结构体
 */
export interface CreateTagsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: CreateTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkflows请求参数结构体
 */
export interface ListWorkflowsRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>分页页码，从 1 开始。非必填，默认 1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小。非必填，默认 10，取值范围 [10, 200]</p>
   */
  PageSize?: number
  /**
   * <p>工作流名称关键字，对 WorkflowName 做模糊匹配。非必填，单值</p>
   */
  WorkflowNameKeyword?: string
  /**
   * <p>工作流名称，精确匹配。非必填，多选（多个值之间为 OR 关系）</p>
   */
  WorkflowNames?: Array<string>
  /**
   * <p>工作流ID，精确匹配。非必填，多选（多个值之间为 OR 关系）</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/1835/138002">ListWorkflows</a> 返回值 <code>Data</code></p>
   */
  WorkflowIds?: Array<string>
  /**
   * <p>工作流运行人UIN，精确匹配。非必填，多选（多个值之间为 OR 关系）</p>
   */
  RunUserUins?: Array<string>
  /**
   * <p>标签名称ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系）</p>
   */
  LabelKeyIds?: Array<string>
  /**
   * <p>标签值ID，精确匹配，可通过标签相关接口获取。非必填，多选（多个值之间为 OR 关系）</p>
   */
  LabelValueIds?: Array<string>
  /**
   * <p>快速筛选类型。非必填，单值，当前仅支持 MY_FAVORITE（我收藏的）</p>
   */
  QuickSelectionType?: string
  /**
   * <p>排序条件，多个之间按数组顺序表示优先级。非必填。可排序字段白名单：CreateTime</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * SQL脚本子查询执行记录
 */
export interface QueryRunExecution {
  /**
   * <p>子查询执行内容</p>
   */
  Content?: string
  /**
   * <p>结束执行时间(秒)</p>
   */
  EndTime?: string
  /**
   * <p>执行失败的错误信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>子查询执行ID</p>
   */
  ExecutionId?: string
  /**
   * <p>子查询名称</p>
   */
  ExecutionName?: string
  /**
   * <p>开始执行时间(秒)</p>
   */
  StartTime?: string
  /**
   * <p>子查询状态</p>
   */
  Status?: string
  /**
   * <p>执行耗时(毫秒)</p>
   */
  TimeCost?: string
}

/**
 * 创建标签响应
 */
export interface CreateTagsRsp {
  /**
   * 响应消息
   */
  Message?: string
  /**
   * 创建成功的标签ID列表
   */
  TagIds?: Array<string>
  /**
   * 标签与标签值的关联关系列表
   */
  Tags?: Array<TagIdRelation>
  /**
   * 每个标签的创建结果（顺序与请求 Tags[] 一一对应）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<CreateTagResultItem>
}

/**
 * PublishQuery请求参数结构体
 */
export interface PublishQueryRequest {
  /**
   * <p>SQL脚本ID，必填。来源：CreateQuery / ListQueries 接口返回的 QueryId</p>
   */
  QueryId: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>SQL脚本配置，可选</p>
   */
  QueryConfig?: QueryConfig
  /**
   * <p>SQL脚本存储信息（含脚本内容），可选</p>
   */
  Storage?: QueryStorage
}

/**
 * ListWorkflowRuns返回参数结构体
 */
export interface ListWorkflowRunsResponse {
  /**
   * <p>工作流运行列表响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListWorkflowRunsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListWorkspaceGroups请求参数结构体
 */
export interface ListWorkspaceGroupsRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>通过用户组ID批量查询；用户组ID可通过 ListWorkspaceGroups 接口获取</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>用户组名称模糊匹配</p>
   */
  GroupKeyword?: string
  /**
   * <p>用于过滤角色关联的用户组；可通过 ListWorkspaceRoles 接口获取</p>
   */
  RoleIds?: Array<string>
  /**
   * <p>多字段排序，如 [{Name: 'CreateTime', Direction: 'Desc'}]；传入单个即单字段排序，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，从1开始，默认1；小于1时按1处理</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，取值范围为 [1,100]，越界时自动收敛到边界值</p>
   */
  PageSize?: number
  /**
   * <p>用户组类型筛选。取值为枚举数值的字符串形式："0"=控制台系统类型（包含全部user）、"1"=控制台自定义类型、"2"=工作空间系统类型（包含工作空间全部user）、"3"=工作空间自定义类型</p>
   */
  GroupType?: string
}

/**
 * 创建模型返回数据
 */
export interface CreateVolumeRsp {
  /**
   * 数据卷信息
   */
  Volume?: Volume
}

/**
 * 数据卷返回信息
 */
export interface ListVolumesRsp {
  /**
   * 数据卷信息
   */
  Items?: Array<Volume>
  /**
   * 总数据卷数量
   */
  TotalCount?: string
  /**
   * 分页信息
   */
  NextPageToken?: string
}

/**
 * GetAnalysisSpace请求参数结构体
 */
export interface GetAnalysisSpaceRequest {
  /**
   * <p>分析空间唯一标识。可通过 CreateAnalysisSpace 的返回值、ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。</p>
   */
  AnalysisSpaceId: string
  /**
   * <p>工作空间 ID。可从当前 DataBuddy 工作空间上下文获取。</p>
   */
  WorkspaceId: string
}

/**
 * 修改表字段描述响应
 */
export interface UpdateTableColumnRsp {
  /**
   * 整体结果，true表示全部成功
   */
  Result?: boolean
  /**
   * 失败的字段列表（部分成功场景），全部成功时为空
   */
  FailedColumns?: Array<ColumnErrorMessages>
}

/**
 * 排序字段
 */
export interface OrderBy {
  /**
   * 排序方向，Asc（升序）或 Desc（降序），大小写不敏感
   */
  Direction?: string
  /**
   * 排序字段名
   */
  Name?: string
}

/**
 * 删除文件夹回包
 */
export interface DeleteFolderRsp {
  /**
   * <p>删除文件夹状态</p>
   */
  Status?: boolean
}

/**
 * DeleteTable返回参数结构体
 */
export interface DeleteTableResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteTableRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流高级设置
 */
export interface WorkflowAdvanceConfig {
  /**
   * 排队模式，决定运行数达到最大并发数上限时的处理方式。ON：排队等待，最长等待 48 小时，超时后自动跳过；OFF：直接跳过本次运行。取值：ON、OFF。非必填，默认 OFF
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueuingMode?: string
  /**
   * 同一工作流同时运行的实例数上限。默认值为 1，只能输入大于 0 的整数，输入非法值自动转换为 1。排队模式为 ON 或 OFF 时均生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxConcurrentNum?: number
}

/**
 * 单个监控指标
 */
export interface MonitorMetricItem {
  /**
   * 监控指标类型,有三种类型：1. RUN_DURATION（运行时长）2. WAIT_DURATION（等待时长）3. COMPLETION_TIME（完成时间）
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetricType?: string
  /**
   * 警告阈值，单位为毫秒级别，对于COMPLETION_TIME:从当日时间点00:00起算
注意：此字段可能返回 null，表示取不到有效值。
   */
  WarningThreshold?: string
  /**
   * 超时阈值，单位为毫秒级别，对于COMPLETION_TIME:从当日时间点00:00起算
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeoutThreshold?: string
}

/**
 * 分析智能体单个真实模型的变更。ModelId 去掉 custom-local: 前缀后不得重复。
 */
export interface AnalysisAgentModelChange {
  /**
   * 当前编辑者目录中的完整模型 ID，不能是 Auto。
   */
  ModelId: string
  /**
   * 未传保留原状态；允许禁用全部真实模型。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enabled: boolean
  /**
   * 未传保留原覆盖；空串清除覆盖；非空须为模型支持的强度档位。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultEffort: string
}

/**
 * CreateWorkflow返回参数结构体
 */
export interface CreateWorkflowResponse {
  /**
   * <p>创建工作流响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: CreateWorkflowRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 已发布SQL脚本信息
 */
export interface ReleasedQuery {
  /**
   * 节点路径，用/分隔
   */
  NodePath?: string
  /**
   * SQL脚本配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryConfig?: QueryConfig
  /**
   * SQL脚本ID
   */
  QueryId?: string
  /**
   * SQL脚本名称
   */
  QueryName?: string
  /**
   * 发布版本ID
   */
  VersionId?: string
}

/**
 * GetModel请求参数结构体
 */
export interface GetModelRequest {
  /**
   * <p>数据目录名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  SchemaName: string
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
}

/**
 * 告警组
 */
export interface AlarmGroup {
  /**
   * <p>通知渠道ID，可通过基础平台通知渠道相关接口获取</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelId?: string
  /**
   * <p>通知渠道名称，可以是用户组名称或邮箱地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelName?: string
  /**
   * <p>是否启用邮件渠道，默认值：false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsEmailChannel?: boolean
  /**
   * <p>告警条件列表。取值：<br>START：启动<br>SUCCESS：成功<br>FAILURE：失败<br>MONITOR_INDICATOR_ALARM：监控指标告警</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmConditions?: Array<string>
  /**
   * <p>通知渠道类型。取值：0 未指定，1 Email，2 Webhook，3 Teams，4 Slack</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelType?: number
}

/**
 * DeleteWorkflowRsp
 */
export interface DeleteWorkflowRsp {
  /**
   * 删除状态，true 表示成功
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * UpdateSemanticModel返回参数结构体
 */
export interface UpdateSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: YamlOpRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 计算资源基本信息
 */
export interface ComputeBasicInfo {
  /**
   * 集群类型（引擎内核类型）。枚举值：SPARK（Spark 集群）、RAY（Ray 集群）、Flink（实时集群）、DORIS（TCHouse-D 集群）
   */
  ClusterType?: string
  /**
   * <p>引擎 ID</p>
   */
  EngineId?: string
  /**
   * 根据计算资源状态映射的执行可用状态。枚举值：0 不可用、1 可用
   */
  ExecAvailableStatus?: number
  /**
   * <p>[已废弃，请使用 ComputeResourceId]（原描述：资源 ID）</p>
   */
  ResourceId?: string
  /**
   * <p>资源名称</p>
   */
  ResourceName?: string
  /**
   * 资源状态。枚举值：1 待创建、2 创建中、3 运行中、4 已停止、5 停止中、6 启动中、7 更新中、8 删除中、9 已删除、10 隔离中、11 已隔离、13 失败、14 续费中、15 待支付（12 未使用）
   */
  ResourceStatus?: number
  /**
   * 资源类型。枚举值：1（平台集群，仅 CPU，用于数据接入，不支持集群类型）、2（作业集群，批量作业运行）、3（交互式集群，即席分析，支持 Spark/Doris 等引擎内核，内核由 Config.ClusterType 指定）、4（实时集群，Flink 实时任务）
   */
  ResourceType?: number
  /**
   * <p>Flink SQL 任务开关状态（仅实时集群 ClusterType=Flink 有意义；值域与 Oceanus ClusterSession.Status 对齐）。0-未指定；1-未开启；2-开启中；3-已开启（可承接 Flink SQL 查询）；4-开启失败；5-关闭中。上游筛选口径：ResourceType=4 且 ClusterType=Flink 且 FlinkSQLStatus=3</p>
   */
  FlinkSQLStatus?: number
  /**
   * 计算资源 ID（规范命名，替代已废弃的 ResourceId）；与 ResourceId 双写同值
   */
  ComputeResourceId?: string
  /**
   * 计费模式。枚举值：postpaid（按量计费）、prepaid（包年包月）
   */
  BillType?: string
}

/**
 * ListScheduledTasks请求参数结构体
 */
export interface ListScheduledTasksRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
}

/**
 * 查询控制台用户列表响应
 */
export interface ListConsoleUsersRsp {
  /**
   * 用户列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ConsoleUserInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 用户组用户信息
 */
export interface GroupUserInfo {
  /**
   * <p>用户UIN</p>
   */
  UserUin?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>昵称</p>
   */
  Nickname?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
}

/**
 * 单字段分区
 */
export interface SingleFieldPartitioning {
  /**
   * 分区字段
   */
  FieldName: string
}

/**
 * ListWorkspaceUsers请求参数结构体
 */
export interface ListWorkspaceUsersRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>用户名称或 UIN 模糊匹配</p>
   */
  UserKeyword?: string
  /**
   * <p>角色ID列表，过滤角色关联的用户；可通过 ListWorkspaceRoles 接口获取</p>
   */
  RoleIds?: Array<string>
  /**
   * <p>用户UIN列表，按UIN精确筛选</p>
   */
  UserUins?: Array<string>
  /**
   * <p>排序字段列表，如 [{Name: CreateTime, Direction: DESC}]；传入单个即单字段排序，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
  /**
   * <p>页码，默认1，从1开始；小于1时按1处理</p>
   */
  PageNumber?: number
  /**
   * <p>每页条数，默认10，取值范围为 [1,100]，越界时自动收敛到边界值</p>
   */
  PageSize?: number
  /**
   * <p>扩展信息（首次请求为空，翻页请求带响应中的ExtendInfo。连续翻页且item涉及权限过滤等场景，用于定位下次offset）</p>
   */
  ExtendInfo?: string
}

/**
 * UpdateFile返回参数结构体
 */
export interface UpdateFileResponse {
  /**
   * <p>返回结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: FileInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建文件夹回包
 */
export interface CreateFolderRsp {
  /**
   * <p>文件夹 ID</p>
   */
  FolderId?: string
}

/**
 * UpdateWorkspaceUsersTags返回参数结构体
 */
export interface UpdateWorkspaceUsersTagsResponse {
  /**
   * <p>修改工作空间用户标签响应</p>
   */
  Data?: UpdateWorkspaceUsersTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartCompute请求参数结构体
 */
export interface StartComputeRequest {
  /**
   * 工作空间 ID
   */
  WorkspaceId: string
  /**
   * 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致
   */
  ComputeResourceId?: string
}

/**
 * DeleteCompute请求参数结构体
 */
export interface DeleteComputeRequest {
  /**
   * 工作空间 ID
   */
  WorkspaceId: string
  /**
   * 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致
   */
  ComputeResourceId?: string
  /**
   * 是否强制删除
   */
  ForceDelete?: boolean
}

/**
 * YAML操作汇总
 */
export interface YamlSummary {
  /**
   * 总数
   */
  TotalItems?: number
  /**
   * 成功
   */
  SuccessCount?: number
  /**
   * 失败
   */
  FailedCount?: number
  /**
   * 操作类型
   */
  OperationType?: string
}

/**
 * GetFileContent请求参数结构体
 */
export interface GetFileContentRequest {
  /**
   * <p>工作空间ID，必填，最大长度64</p>
   */
  WorkspaceId: string
  /**
   * <p>文件ID，FileId/FilePath 二选一，最大长度128；非空时优先生效</p>
   */
  FileId?: string
}

/**
 * 权限授予项（对齐 platform_business.UserEntityPermission{Subject + Entity + Permission}）
 */
export interface PermissionGrantItem {
  /**
   * 必填，用户UIN或用户组ID，max_len=64
   */
  PrincipalUin?: string
  /**
   * 必填，参考 web_standard_enum.proto -> PrincipalType（User / Group / Owner）
   */
  PrincipalType?: string
  /**
   * 必填，实体ID，max_len=128
   */
  EntityId?: string
  /**
   * 必填，实体类型，参考 ListEntityTypeMetas 返回值为准
   */
  EntityType?: string
  /**
   * 必填，参考 web_standard_enum.proto -> PermissionType（MANAGE / EDIT / RUN / VIEW / USE）
   */
  Permission?: string
}

/**
 * 字典项
 */
export interface DictItemVO {
  /**
   * 字典键
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 字典值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * DeleteFolder返回参数结构体
 */
export interface DeleteFolderResponse {
  /**
   * <p>删除文件夹结果</p>
   */
  Data?: DeleteFolderRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListConsoleGroups请求参数结构体
 */
export interface ListConsoleGroupsRequest {
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNumber?: number
  /**
   * <p>每页大小，默认10，最小10，最大100</p>
   */
  PageSize?: number
  /**
   * <p>通过用户组ID批量查询；用户组ID可通过 ListConsoleGroups 接口获取</p>
   */
  GroupIds?: Array<string>
  /**
   * <p>用户组名称模糊匹配</p>
   */
  GroupKeyword?: string
  /**
   * <p>多字段排序，如 [{Name: &#39;CreateTime&#39;, Direction: &#39;Desc&#39;}, {Name: &#39;UserName&#39;, Direction: &#39;Asc&#39;}]，默认按创建时间降序</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * 查询计算资源详情返回结果
 */
export interface GetComputeRsp {
  /**
   * 接入信息列表
   */
  AccessInfos?: Array<ComputeAccessInfo>
  /**
   * 基本信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  BasicInfo?: ComputeBasicInfo
  /**
   * 计费模式。枚举值：postpaid（按量计费）、prepaid（包年包月）
   */
  BillType?: string
  /**
   * 资源能力列表：当前调用者对该计算资源拥有的操作能力，由平台 ACL 权限按最高档位收敛后返回。取值：read（查看资源）、read1（备用查看标识，历史兼容字段，始终与 read 成对返回、语义相同且无独立业务含义，调用方按 read 判断即可）、edit（编辑资源配置）、delete（删除资源）、manage（管理资源，含授权、变配与绑定）、run（启动资源）、stop（停止资源）、use（使用资源提交任务）。返回规则：MANAGE 档返回 read/read1/delete/edit/manage/run/stop/use 共 8 项；EDIT 档返回 read/read1/edit/run/stop/use；USE 档返回 read/read1/use；VIEW 档返回 read/read1；无查看权限时 GetCompute 直接返回权限错误，不返回空列表
   */
  Capabilities?: Array<string>
  /**
   * 创建时间，Unix 时间戳（毫秒）
   */
  CreateTime?: string
  /**
   * 创建者
   */
  Creator?: string
  /**
   * 描述信息
   */
  Description?: string
  /**
   * 引擎 ID
   */
  EngineId?: string
  /**
   * 引擎地域
   */
  EngineRegion?: string
  /**
   * 到期时间，Unix 时间戳（毫秒）
   */
  ExpirationTime?: string
  /**
   * 付费信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  PayInfo?: PayInfoOpenAPI
  /**
   * 资源配置信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceConfig?: ComputeConfig
  /**
   * 更新时间，Unix 时间戳（毫秒）
   */
  UpdateTime?: string
}

/**
 * 计算资源配置信息
 */
export interface ComputeConfig {
  /**
   * <p>是否开启自动启停（默认 true）</p>
   */
  AutoStartStop?: boolean
  /**
   * <p>自动停止时间（秒），开启 AutoStartStop 后生效，集群空闲超过该时长自动挂起，传引擎时按分钟换算</p>
   */
  AutoStopSeconds?: number
  /**
   * <p>集群类型（引擎内核类型），仅 ResourceType=3（交互式集群）等支持集群类型的场景生效。枚举值：SPARK（Spark 集群，默认）、RAY（Ray 集群，DLC Serverless Ray）、Flink（Flink 实时集群）、DORIS（Doris 集群，TCHouse-D）。不传默认 SPARK；平台集群（ResourceType=1）不支持此参数，列表集群类型显示为空</p>
   */
  ClusterType?: string
  /**
   * <p>计算类型：枚举值 1-CPU（默认）、2-GPU；取值 2 时需同时传 InstanceType 和 InstanceCount</p>
   */
  ComputeType?: number
  /**
   * <p>扩展信息（JSON 字符串）</p>
   */
  Ext?: string
  /**
   * <p>GPU 机器数量，范围 [1, 50]</p>
   */
  InstanceCount?: number
  /**
   * <p>GPU 机器规格，如 GN10X.2XLARGE40</p>
   */
  InstanceType?: string
  /**
   * <p>是否支持机器学习：true-支持，false-不支持（默认 false）</p>
   */
  MLEnabled?: boolean
  /**
   * <p>最大 CU 数（仅数据接入/数据计算型可选，最小 1，最大 256，步长 1，且 max_cu &gt;= min_cu）</p>
   */
  MaxCU?: number
  /**
   * <p>数据分析型：单实例最大并发数（可选，最小 1，最大 512，步长 1，默认 32）</p>
   */
  MaxConcurrency?: number
  /**
   * <p>数据分析型: 实例个数，可选，最小 1，最大 200，步长 1</p>
   */
  MaxInstances?: number
  /**
   * <p>最小 CU 数（仅数据接入/数据计算型可选，最小 1，最大 256，步长 1）</p>
   */
  MinCU?: number
  /**
   * <p>交互式集群：最小实例数</p>
   */
  MinInstances?: number
  /**
   * <p>数据分析型：单实例配额（CU，可选，最小 1，最大 256，步长 1）</p>
   */
  SingleInstanceQuota?: number
  /**
   * <p>规格标识</p>
   */
  Spec?: string
  /**
   * <p>规格快照（JSON 字符串）</p>
   */
  SpecSnapshot?: string
  /**
   * <p>子网 ID</p>
   */
  SubnetId?: string
  /**
   * <p>VPC ID</p>
   */
  VpcId?: string
  /**
   * <p>计算资源id</p>
   */
  BoundResourceId?: string
  /**
   * <p>已绑定的计算资源 ID（规范命名，替代已废弃的 BoundResourceId）；空表示未绑定；与 BoundResourceId 双写同值</p>
   */
  BoundComputeResourceId?: string
  /**
   * <p>可用区</p>
   */
  Zone?: string
}

/**
 * SQL脚本简要信息
 */
export interface QueryBrief {
  /**
   * SQL脚本ID
   */
  QueryId?: string
  /**
   * 更新时间戳(毫秒)
   */
  UpdateTime?: string
}

/**
 * 获取SQL脚本列表返回结果
 */
export interface ListQueriesRsp {
  /**
   * SQL脚本列表
   */
  Items?: Array<QueryBrief>
  /**
   * 分页页码
   */
  PageNumber?: number
  /**
   * 分页大小
   */
  PageSize?: number
  /**
   * 总个数
   */
  TotalCount?: string
  /**
   * 总分页页码
   */
  TotalPageNumber?: string
}

/**
 * 工作流调度高级配置。
 */
export interface WorkflowTriggerAdvancedConfiguration {
  /**
   * <p>&lt;p&gt;该工作流下的所有任务重试模式，仅当TriggerMode为CONTINUE_RUN时有效。</p><p>枚举值：</p><ul><li>onFailure： 失败时自动重试</li><li>never： 从不重试</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRetryMode?: string
}

/**
 * 分桶分区策略
 */
export interface BucketPartitioning {
  /**
   * 分桶字段
   */
  FiledNames: Array<string>
  /**
   * 分桶数
   */
  NumBuckets: string
}

/**
 * 查询控制台角色列表响应
 */
export interface ListConsoleRolesRsp {
  /**
   * 角色列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ConsoleRoleInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 标签信息，入参时用于指定打标标签，出参时返回资产已打的标签（入参+出参共用）
 */
export interface TagInfo {
  /**
   * 标签ID（入参必填）
   */
  LabelId: string
  /**
   * 标签名称（入参必填）
   */
  LabelName: string
  /**
   * <p>标签类型（入参必填）</p><p>枚举值：</p><ul><li>1：GOVERNANCE_LABEL：治理标签（标签管理页手动创建）</li><li>2：CUSTOM_LABEL：自定义标签（打标时自动创建）</li><li>3：PROPERTY_LABEL：属性标签（Key-Value键值对）</li><li>4：DESENSITIZATION_LABEL：脱敏标签（与脱敏策略绑定）</li></ul>
   */
  Type: number
  /**
   * 标签值ID（可选）；属性标签可为0；LabelType=4（脱敏标签）时非必填
   */
  LabelValueId?: string
  /**
   * 标签值（可选）；LabelType=4（脱敏标签）时非必填
   */
  LabelValue?: string
  /**
   * 【仅出参，入参无需填写】标签是否已被物理删除（true=已删除）
   */
  IsDeleted?: boolean
  /**
   * 【仅入参，出参不返回】是否自动创建自定义标签（可选，默认 false）；true=当 LabelName 非空且标签不存在时，自动创建 LabelType=2（CUSTOM_LABEL）的自定义标签；false=仅使用已有标签打标，标签不存在时报错
   */
  CreateCustomLabel?: boolean
}

/**
 * ListConsoleUsers返回参数结构体
 */
export interface ListConsoleUsersResponse {
  /**
   * <p>控制台用户列表</p>
   */
  Data?: ListConsoleUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内嵌工作流任务简要信息（目前只有 FOR_EACH 工作流任务该字段才有值）
 */
export interface InnerWorkflowTaskBrief {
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
   * 任务类型名称，请参考数据结构TaskType中TaskTypeName字段描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskTypeName?: string
}

/**
 * 字段描述更新失败信息
 */
export interface ColumnErrorMessages {
  /**
   * 字段名称
   */
  Name?: string
  /**
   * 错误原因
   */
  ErrorMessage?: string
}

/**
 * 表达式字段
 */
export interface ExpressionVO {
  /**
   * 字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColName?: string
  /**
   * 字段类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColType?: string
  /**
   * 表达式
注意：此字段可能返回 null，表示取不到有效值。
   */
  Expression?: string
}

/**
 * 查询标签列表响应
 */
export interface ListTagsRsp {
  /**
   * 响应消息
   */
  Message?: string
  /**
   * 标签列表
   */
  Items?: Array<TagItem>
  /**
   * 满足查询条件的数据总条数
   */
  TotalCount?: number
  /**
   * 当前请求的数据页数
   */
  PageNumber?: number
  /**
   * 当前请求的数据页条数
   */
  PageSize?: number
  /**
   * 满足查询条件的数据总页数
   */
  TotalPageNumber?: number
}

/**
 * CreateCatalog请求参数结构体
 */
export interface CreateCatalogRequest {
  /**
   * <p>catalog名称</p>
   */
  Name: string
  /**
   * <p>catalog类型, 可选值TABLE、MODEL、VOLUME</p>
   */
  Type: string
  /**
   * <p>工作空间唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>描述</p>
   */
  Comment?: string
  /**
   * <p>connection 的 ID，通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（融合版新增字段），取值参考 CatalogSourceEnum：METALAKE（专业版）/ CONNECTION（分析版），不传时默认按 METALAKE 处理</p>
   */
  CatalogSource?: string
  /**
   * <p>连接侧数据目录名或数据库名，三段式数据源必填，二段式数据源（如 MySQL）不填。Doris/StarRocks/TChouse-D 等 MySQL 内核三段式数据源填写 external catalog 名称；PostgreSQL/Tencent PG/GaussDB/Hologres 等 PG 内核三段式数据源填写 databaseName；MySQL 等二段式数据源不填。</p>
   */
  ConnectionCatalogName?: string
  /**
   * 自动元数据采集配置，可选；仅适用于原接口创建 CONNECTION 直连目录，不参与目录创建逻辑。按外层 message presence 区分行为：未传时保持旧行为，仅创建目录，不创建采集任务；已传且配置合法时，目录创建成功后创建采集任务，并固定立即运行一次；显式传 {} 属于非法配置，但不阻塞目录创建、不回滚目录，目录保留且不创建采集任务。自动采集结果不扩展 CreateCatalogRsp；响应仍只返回 CatalogId。
   */
  AutoCollectConfig?: CatalogAutoCollectConfig
}

/**
 * 启动计算资源返回结果
 */
export interface StartComputeRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * 获取view列表响应
 */
export interface ListViewsRsp {
  /**
   * view列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ViewInfo>
  /**
   * 下页分页token
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * 查询实体类型元数据列表响应
 */
export interface ListEntityTypeMetasRsp {
  /**
   * 实体类型元数据列表
   */
  Items?: Array<EntityTypeMeta>
}

/**
 * ListQueries返回参数结构体
 */
export interface ListQueriesResponse {
  /**
   * <p>获取SQL脚本列表返回结果</p>
   */
  Data?: ListQueriesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * databuddy 产物json 响应
 */
export interface ReadProductJsonRsp {
  /**
   * <p>文件路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>文件大小</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: string
  /**
   * <p>文件内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Content?: string
  /**
   * <p>请求状态码 0-成功，其他-异常</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultCode?: number
  /**
   * <p>返回结果提示信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
}

/**
 * 告警配置
 */
export interface AlarmBrief {
  /**
   * 告警 ID，创建时无需传入，由服务端生成
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmId?: string
  /**
   * 告警的监控对象类型，如工作流、任务等，当前支持 1. WORKFLOW 2. TASK
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmMonitorType?: string
  /**
   * 告警组，最多 50 个
注意：此字段可能返回 null，表示取不到有效值。
   */
  AlarmGroups?: Array<AlarmGroup>
  /**
   * 被跳过时免打扰，默认值 false
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoNotDisturbWhenSkipped?: boolean
  /**
   * 被手动终止时免打扰，默认值 false
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoNotDisturbWhenManuallyTerminated?: boolean
  /**
   * 最后一次重试前免打扰，默认值 false
注意：此字段可能返回 null，表示取不到有效值。
   */
  DoNotDisturbUntilTheLastRetry?: boolean
}

/**
 * GetSessionStatus返回参数结构体
 */
export interface GetSessionStatusResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: GetSessionStatusRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户组脱敏规则，描述某个用户组对应的脱敏方法
 */
export interface DataMaskGroup {
  /**
   * 工作组 ID，对应 WeData 用户组 ID，必填，字符串类型。示例值："17738042827013749"
   */
  GroupId: string
  /**
   * 脱敏方法（策略类型），必填，直接透传给 DLC。合法值：MASK_SHOW_FIRST_4（保留前四个字符）、MASK_SHOW_LAST_4（保留后四个字符）、MASK_HASH（哈希脱敏）、MASK_DATE_SHOW_YEAR（日期脱敏保留年份）、MASK_NULL（置为 NULL）、MASK_DEFAULT（默认值脱敏）
   */
  StrategyType: string
  /**
   * 用户组名称
   */
  GroupName?: string
}

/**
 * SearchAsset请求参数结构体
 */
export interface SearchAssetRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，默认30，可选30～50</p>
   */
  MaxResults?: number
  /**
   * <p>关键字</p>
   */
  Keyword?: string
  /**
   * <p>资产类型列表，类型参见ListEntityTypeMetas的返回</p>
   */
  AssetTypes?: Array<string>
  /**
   * <p>分页token信息，取上一页返回NextPageToken</p>
   */
  PageToken?: string
  /**
   * <p>按资产负责人检索</p><ul><li>my 我负责的(包含my时其他uin不生效)</li><li>uin 指定用户uin</li></ul>
   */
  Owner?: Array<string>
  /**
   * <p>标签IDs，可通过 ListTags 获取</p>
   */
  TagIds?: Array<number | bigint>
  /**
   * <p>标签值IDs，可通过 ListTags 获取</p>
   */
  TagValueIds?: Array<number | bigint>
  /**
   * <p>更新时间，13位时间戳</p>
   */
  ModifiedTime?: string
  /**
   * <p>数据目录列表</p>
   */
  CatalogNames?: Array<string>
  /**
   * <p>工作空间路径筛选(非catalog类资产)</p>
   */
  WorkspacePaths?: Array<string>
  /**
   * <p>是否开启混合搜索</p>
   */
  EnableHybridSearch?: boolean
  /**
   * <p>字段标签ID列表（可选）。使用场景：根据字段上打的标签检索资产（表），返回包含该字段标签的资产。与 TagIds 的区别：TagIds 是表级标签过滤，FieldTagIds 是字段级标签过滤。规格要求：int64 数组，最多支持 20 个标签 ID 同时过滤。可通过 ListTags 获取</p>
   */
  FieldTagIds?: Array<number | bigint>
  /**
   * <p>排序，为空时默认按相关度倒排序</p><p>Name:<br>PopularityQuantity 热度</p><p>Direction:<br>Desc 降序<br>Asc 升序</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * CreateTags请求参数结构体
 */
export interface CreateTagsRequest {
  /**
   * <p>工作空间ID（必填）</p>
   */
  WorkspaceId: string
  /**
   * <p>要创建的标签列表（必填）</p>
   */
  Tags: Array<CreateTagInfo>
  /**
   * <p>请求来源（可选，内部标识，外部调用无需填写）</p>
   */
  Source?: string
  /**
   * <p>是否为租户共享标签（可选，默认false）；true=跨工作空间共享，false=当前工作空间私有</p>
   */
  Shared?: boolean
}

/**
 * CreateWorkspaceRole请求参数结构体
 */
export interface CreateWorkspaceRoleRequest {
  /**
   * <p>工作空间id</p>
   */
  WorkspaceId: string
  /**
   * <p>角色基础信息</p>
   */
  BasicInfo: RoleBasicInfo
  /**
   * <p>角色权限</p>
   */
  Permissions?: Array<RolePermission>
}

/**
 * 统一搜索字段信息
 */
export interface FieldInfo {
  /**
   * <p>字段名称</p>
   */
  Name?: string
  /**
   * <p>字段描述</p>
   */
  Comment?: string
  /**
   * <p>字段类型</p>
   */
  Type?: string
  /**
   * <p>语言类型</p>
   */
  Lang?: string
  /**
   * <p>字段内容或代码片段</p>
   */
  Content?: string
  /**
   * <p>字段采样值</p>
   */
  SampleValues?: Array<string>
}

/**
 * 删除模型结果
 */
export interface DeleteVolumeRsp {
  /**
   * 是否删除成功
   */
  Result?: boolean
}

/**
 * 定时任务结构化提示词块（与 ChatDataClaw prompt[] 对齐）：文件类块的临时签名 URL 不可持久化，后端按 Name 与 Files 匹配存稳定引用、执行时现签
 */
export interface ScheduledTaskPromptBlock {
  /**
   * 块类型：text / resource_link / image / resource（与对话 ChatDataClaw 一致；选表/选指标块暂不支持）
   */
  Type?: string
  /**
   * 文本内容（type=text 时必填非空）
   */
  Text?: string
  /**
   * 资源 URI（resource_link 块必填；为临时签名 URL，后端按 Name 与 Files 匹配转存稳定引用、执行时现签；纯外链原样存储，失效风险由调用方自担）
   */
  Uri?: string
  /**
   * 资源名（原始文件名；resource_link/image 块与 Files.Name 匹配的关键键）
   */
  Name?: string
  /**
   * 展示标题（可空）
   */
  Title?: string
  /**
   * MIME 类型
   */
  MimeType?: string
  /**
   * 前端 _meta 扁平结构的 JSON 字符串透传（含 base64 内嵌图片等；后端不解析、原样存储与回放）
   */
  MetaJson?: string
  /**
   * <p>选表块服务端字段：Catalog 来源（仅 uri=databuddy://table/... 有意义；仅供后端绑定分析空间，不透传 ACP）</p>
   */
  CatalogSource?: string
  /**
   * <p>选表块服务端字段：直连数据源连接 ID（与 CatalogSource 配套；仅供后端绑定分析空间，不透传 ACP）</p>
   */
  ConnectionId?: string
  /**
   * <p>选指标块服务端字段：指标模型 ID（非表 uri 的 resource_link 块；仅供后端写入分析空间，不透传 ACP）</p>
   */
  ResourceId?: string
}

/**
 * Notebook/Python单元格输出配置
 */
export interface FileOutputConf {
  /**
   * 单元格 ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  CellId?: string
  /**
   * Dashboard 图表配置，JSON 字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  DashboardConf?: string
  /**
   * 执行结果文件的预签名下载链接
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputPath?: string
}

/**
 * 标签和值的查询项，GetTags 接口 QueryItems 列表的元素（仅入参）
 */
export interface TagValueQueryItem {
  /**
   * 标签ID（必填）；来源：ListTags 返回的 Items[].TagId
   */
  TagId: string
  /**
   * 该标签下要查询的标签值ID列表（可选，不传则返回 TagValues 为空列表）；来源：ListTags 返回的 Items[].TagValues[].TagValueId
   */
  TagValueIds?: Array<string>
}

/**
 * DeleteQuery请求参数结构体
 */
export interface DeleteQueryRequest {
  /**
   * <p>SQL脚本ID，必填 来源CreateQuery / ListQueryRuns 接口返回的 QueryId</p>
   */
  QueryId: string
  /**
   * <p>工作空间ID，必填</p>
   */
  WorkspaceId: string
}

/**
 * 查询实体可授权权限范围响应
 */
export interface ListEntityPermissionScopesRsp {
  /**
   * 可授权的权限类型列表
   */
  Permissions?: Array<string>
}

/**
 * 扩展信息键值对
 */
export interface KVPair {
  /**
   * 键
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * EnableSemanticModel返回参数结构体
 */
export interface EnableSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: YamlOpRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFolder请求参数结构体
 */
export interface CreateFolderRequest {
  /**
   * <p>工作空间名称</p>
   */
  WorkspaceId: string
  /**
   * <p>文件夹名称</p>
   */
  FolderName: string
  /**
   * <p>文件夹类型</p><p>枚举值：</p><ul><li>FOLDER： 文件夹</li><li>GIT_FOLDER： git文件夹</li></ul>
   */
  FolderType: string
  /**
   * <p>父节点</p>
   */
  ParentFolder?: FolderLocator
  /**
   * <p>git配置，FolderType=GIT_FOLDER 时必填</p>
   */
  GitConfig?: GitRepoConfig
}

/**
 * UpdateCatalog返回参数结构体
 */
export interface UpdateCatalogResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateCatalogRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 更新定时任务响应
 */
export interface UpdateScheduledTaskRsp {
  /**
   * <p>定时任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Task?: ScheduledTaskDetail
}

/**
 * 获取schema列表响应
 */
export interface ListSchemasRsp {
  /**
   * schema列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<Schema>
  /**
   * 下页分页token
注意：此字段可能返回 null，表示取不到有效值。
   */
  NextPageToken?: string
}

/**
 * UpdateAnalysisSpace返回参数结构体
 */
export interface UpdateAnalysisSpaceResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateAnalysisSpaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateWorkspace请求参数结构体
 */
export interface CreateWorkspaceRequest {
  /**
   * <p>工作空间名称，max_len=128</p>
   */
  WorkspaceName: string
  /**
   * <p>工作空间地域（如 ap-guangzhou），max_len=64</p>
   */
  WorkspaceRegion: string
  /**
   * <p>工作空间描述，max_len=300</p>
   */
  Description?: string
}

/**
 * 文件删除结果
 */
export interface DeleteFileResult {
  /**
   * <p>被删除的文件 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileId?: string
  /**
   * <p>删除是否成功</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: boolean
}

/**
 * 高亮信息
 */
export interface HighlightingInfo {
  /**
   * <p>资产名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetName?: string
  /**
   * <p>资产全名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullName?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>代码片段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeFragments?: Array<Fragment>
  /**
   * <p>文本片段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextFragments?: Array<Fragment>
  /**
   * <p>标签(废弃)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<TagInfo>
  /**
   * <p>标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagFragments?: Array<TagInfo>
  /**
   * <p>别名高亮片段列表。使用场景：资产别名命中关键词时，返回带 <em></em> 标签的高亮片段供前端渲染</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AliasFragments?: Array<string>
}

/**
 * 更新实体权限响应
 */
export interface UpdateEntityPermissionRsp {
  /**
   * 是否全部成功
   */
  AllSuccess?: boolean
  /**
   * 失败的项
   */
  FailedItems?: Array<PermissionFailItem>
}

/**
 * 资产标签投票记录
 */
export interface AssetTagVote {
  /**
   * 主键ID
   */
  Id?: string
  /**
   * 资产类型，取值参考AssetType定义，如CATALOG、SCHEMA、TABLE、VIEW、MODEL、VOLUME、FUNCTION等
   */
  PropertyType?: string
  /**
   * 资产ID
   */
  PropertyId?: string
  /**
   * 标签ID
   */
  LabelId?: string
  /**
   * 标签名称
   */
  LabelName?: string
  /**
   * 标签值ID
   */
  LabelValueId?: string
  /**
   * 标签值
   */
  LabelValue?: string
  /**
   * 创建人
   */
  Creator?: string
  /**
   * 修改者
   */
  Modifier?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 修改时间
   */
  ModifiedTime?: string
  /**
   * 所有者账号
   */
  OwnerAccount?: string
  /**
   * 标签类型，取值：0=未知，1=治理标签，2=自定义标签，3=属性标签，4=脱敏标签
   */
  Type?: number
  /**
   * 是否删除
   */
  Deleted?: boolean
}

/**
 * 数据目录实体结构
 */
export interface Catalog {
  /**
   * <p>数据目录唯一id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * <p>数据目录名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>数据目录类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>数据目录描述信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>状态信息：注册中0，待测试1，连接成功2，连接失败3，删除中4，已删除5</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>数据目录属性</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Properties?: Array<KVPair>
  /**
   * <p>操作人</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Operator?: string
  /**
   * <p>责任人信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaOwner?: MetaOwner
  /**
   * <p>审计信息</p>
   */
  Audit?: Audit
  /**
   * <p>资产全局唯一ID</p>
   */
  AssetGuid?: string
  /**
   * <p>当前workspace权限级别，取值对应PermissionLevel，0-无权限，1-只读，2-读写</p>
   */
  CurrentWorkspacePermissionLevel?: number
  /**
   * <p>tccatalog属性中的tccatalog.identifier</p>
   */
  Identifier?: string
  /**
   * <p>当前用户对该实体的权限信息</p>
   */
  PermissionDetail?: PermissionDetail
  /**
   * <p>是否为外部数据目录（基于数据源连接创建的Catalog，如MYSQL、EMR_HIVE、TCHOUSE_D、POSTGRESQL、DLC等）。true:外部目录, false:内置目录（TABLE/MODEL/VOLUME）</p>
   */
  IsExternal?: boolean
  /**
   * <p>标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
  /**
   * <p>数据目录来源</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogSource?: string
  /**
   * <p>连接侧数据目录名或数据库名（仅分析版三段式数据源有值，二段式数据源为空字符串）。Doris/StarRocks/TChouse-D 等 MySQL 内核三段式数据源：external catalog 名称；PostgreSQL/Tencent PG/GaussDB/Hologres 等 PG 内核三段式数据源：databaseName；MySQL 等二段式数据源：空字符串。注意：此字段仅分析版（CatalogSource=CONNECTION）有效，专业版（METALAKE）不填充。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectionCatalogName?: string
}

/**
 * 分析智能体健康度汇总（列表页、详情页、检查页共用）。HealthStatus 由计数推导：Stale 或从未成功检查过返回 UNCHECKED；BlockerCount>0 返回 NEEDS_ACTION；SuggestionCount>0 返回 IMPROVABLE；否则 GOOD。
 */
export interface AnalysisAgentHealth {
  /**
   * 健康状态。取值：NEEDS_ACTION / IMPROVABLE / GOOD / UNCHECKED
   */
  HealthStatus?: string
  /**
   * 检查后智能体配置或绑定资产有变化，结果已过期
   */
  Stale?: boolean
  /**
   * BLOCKER 级别结论数
   */
  BlockerCount?: number
  /**
   * SUGGESTION 级别结论数
   */
  SuggestionCount?: number
  /**
   * HINT 级别结论数
   */
  HintCount?: number
  /**
   * 最近一次成功检查的完成时间，毫秒时间戳；从未成功检查过为 0
   */
  LastCheckTime?: string
  /**
   * 进行中的检查 ID；空串表示没有进行中的检查
   */
  RunningCheckId?: string
}

/**
 * 批量获取表元数据响应
 */
export interface GetTablesRsp {
  /**
   * 表信息列表。注意：仅返回当前workspace有权限的catalog下的表，无权限的表会被静默跳过
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<TableInfo>
}

/**
 * CreateModel返回参数结构体
 */
export interface CreateModelResponse {
  /**
   * 创建返回模型信息
   */
  Data?: CreateModelRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAnalysisSpace返回参数结构体
 */
export interface CreateAnalysisSpaceResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: CreateAnalysisSpaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteView请求参数结构体
 */
export interface DeleteViewRequest {
  /**
   * 数据目录名
   */
  CatalogName: string
  /**
   * 数据库名
   */
  SchemaName: string
  /**
   * View名称
   */
  ViewName: string
  /**
   * 调用时所在workspace唯一id
   */
  WorkspaceId: string
  /**
   * 数据源连接ID，可选（融合版新增字段）；分析版 catalog 不支持删除视图，传入非空（或 CatalogSource=CONNECTION）时返回 CATALOG_SOURCE_NOT_SUPPORTED。
   */
  ConnectionId?: string
  /**
   * 数据目录来源，可选（Setats 融合新增字段）；取值参考 CatalogSourceEnum；仅 METALAKE 支持删除视图，其它取值一律返回不支持错误。
   */
  CatalogSource?: string
}

/**
 * 创建脱敏策略时的策略信息
 */
export interface DataMaskStrategyInfo {
  /**
   * 策略名称，必填，长度 1~128 字符，同一项目下唯一
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyName: string
  /**
   * 用户组脱敏规则列表，必填，至少包含一条规则。每条规则描述某个用户组对应的脱敏方法
注意：此字段可能返回 null，表示取不到有效值。
   */
  Groups: Array<DataMaskGroup>
  /**
   * 策略类型，必填，直接透传给 DLC。合法值：MASK_SHOW_FIRST_4（保留前四个字符）、MASK_SHOW_LAST_4（保留后四个字符）、MASK_HASH（哈希脱敏）、MASK_DATE_SHOW_YEAR（日期脱敏保留年份）、MASK_NULL（置为 NULL）、MASK_DEFAULT（默认值脱敏）
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyType?: string
  /**
   * 策略描述，可选，最大 512 字符
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyDesc?: string
  /**
   * 策略ID
   */
  StrategyId?: string
  /**
   * 该脱敏策略当前绑定的敏感标签列表。使用场景：表详情弹窗回显“此策略关联了哪些敏感标签”，前端可 hover 展示。数据源：catalog-manager 域 meta_label_mask_policy_rel JOIN meta_biz_label，按 policy_id 反查。未关联任何敏感标签时为空数组。前置条件：仅当所在 ColumnInfo.DataMaskStrategyInfo 非空时才有查询意义。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Labels?: Array<DataMaskLabelInfo>
}

/**
 * 角色元数据
 */
export interface RoleMetaData {
  /**
   * 创建者
   */
  Creator?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新者
   */
  Updater?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
}

/**
 * 查询工作流任务运行列表响应。
 */
export interface ListWorkflowTaskRunsRsp {
  /**
   * 当前页码
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNumber?: number
  /**
   * 每页大小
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
  /**
   * 任务运行历史列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<WorkflowTaskRun>
}

/**
 * 分页查询存储位置列表响应
 */
export interface ListLocationsRsp {
  /**
   * 存储位置详情列表（Deprecated: 请使用 Items，平铺含订阅状态；前端切换完成后移除）
   */
  Locations?: Array<LocationInfo>
  /**
   * 结果总条数
   */
  TotalCount?: number
  /**
   * 快照ID
   */
  SnapshotId?: string
  /**
   * 存储位置 + 订阅平铺列表（与 Locations 同序同长，前端优先使用本字段）；订阅状态判断：FileEventSubscription 非空即已开启
   */
  Items?: Array<ListLocationItem>
  /**
   * 当前页码，与请求 PageNumber 一致，从1开始；请求未设置时回填默认值1
   */
  PageNumber?: number
  /**
   * 当前页大小，与请求 PageSize 一致；请求未设置时回填默认值10
   */
  PageSize?: number
}

/**
 * GetFileContent返回参数结构体
 */
export interface GetFileContentResponse {
  /**
   * <p>文件内容查询结果</p>
   */
  Data?: GetFileContentRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListVolumes返回参数结构体
 */
export interface ListVolumesResponse {
  /**
   * <p>接口返回信息</p>
   */
  Data?: ListVolumesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetSchema返回参数结构体
 */
export interface GetSchemaResponse {
  /**
   * <p>schema详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetSchemaRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签值信息
 */
export interface TagValueInfo {
  /**
   * <p>标签值ID。ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中必填，可通过 ListTags 接口出参 Items[].TagValues[].TagValueId 获取，也可通过 CreateTagValues 创建后获取；按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中无需传入；查询接口出参中回填。ID 不存在或已删除时接口报错 TagValueNotExist</p>
   */
  TagValueId?: string
  /**
   * <p>标签值内容。按名称模式接口（AttachWorkspaceUserTags / DetachWorkspaceUserTags）中必填；ID 模式写接口（UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags）中无需传入，服务端忽略；查询接口出参中回填</p>
   */
  TagValue?: string
  /**
   * <p>标签来源，枚举值：0=未指定 1=用户直绑 2=用户组继承 3=两者都有。仅查询接口出参中返回；所有写接口均无需传入，服务端忽略</p>
   */
  Source?: number
  /**
   * <p>继承来源的用户组名称列表（标签来源 Source=1 用户直绑时为空）。仅查询接口出参中返回；所有写接口均无需传入，服务端忽略</p>
   */
  GroupNames?: Array<string>
}

/**
 * ListCatalogNames请求参数结构体
 */
export interface ListCatalogNamesRequest {
  /**
   * <p>workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，可选，默认10</p>
   */
  MaxResults?: string
  /**
   * <p>分页token信息(base64编码，包含offset、snapshotId等)</p>
   */
  PageToken?: string
  /**
   * <p>catalog类型，参考CatalogType(当前支持：TABLE、MODEL、VOLUME)，可选，不填默认查询所有类型</p>
   */
  Types?: Array<string>
  /**
   * <p>数据目录来源筛选，取值参考CatalogSourceEnum(METALAKE/CONNECTION/SETATS)</p>
   */
  CatalogSources?: Array<string>
  /**
   * 数据源连接ID，可选。传入后仅返回该数据源下的 catalog/database；不传则不做过滤，返回全部数据。
   */
  ConnectionId?: string
}

/**
 * 修改 schema 信息响应
 */
export interface UpdateSchemaRsp {
  /**
   * <p>更新后的 schema 信息</p>
   */
  Schema?: Schema
}

/**
 * 会话任务状态单条结果
 */
export interface SessionStatusItem {
  /**
   * 对话 Session ID
   */
  SessionId?: string
  /**
   * 沙箱 Runtime ID
   */
  RuntimeId?: string
  /**
   * 任务运行状态: planning/working/pending/completed/failed
   */
  TaskStatus?: string
}

/**
 * ListWorkspaces返回参数结构体
 */
export interface ListWorkspacesResponse {
  /**
   * <p>工作空间列表</p>
   */
  Data?: ListWorkspacesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteWorkspace请求参数结构体
 */
export interface DeleteWorkspaceRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * StartCompute返回参数结构体
 */
export interface StartComputeResponse {
  /**
   * 启动计算资源返回结果
   */
  Data?: StartComputeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSchema请求参数结构体
 */
export interface CreateSchemaRequest {
  /**
   * <p>catalog名称</p>
   */
  CatalogName: string
  /**
   * <p>schema名称</p>
   */
  Name: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>描述</p>
   */
  Comment?: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。分析版catalog不支持创建schema，传入非空时服务端返回ANA_CATALOG_NOT_SUPPORTED错误。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 获取分析空间详情响应（仅基础信息，不含资源列表）。资源列表请调 ListAnalysisSpaceResources。
 */
export interface GetAnalysisSpaceRsp {
  /**
   * <p>分析空间唯一标识。由 CreateAnalysisSpace 创建成功后返回；也可从 ListAnalysisSpaces 列表项或 GetAnalysisSpace 返回值获取。</p>
   */
  AnalysisSpaceId?: string
  /**
   * <p>分析空间名称</p>
   */
  Name?: string
  /**
   * <p>分析空间描述（可能为空串）</p>
   */
  Description?: string
  /**
   * <p>创建人 UIN</p>
   */
  CreateUserUin?: string
  /**
   * <p>创建时间，毫秒级 Unix 时间戳（如 1784616382163）</p>
   */
  CreateTime?: string
  /**
   * <p>最近修改人 UIN</p>
   */
  UpdateUserUin?: string
  /**
   * <p>最近修改时间，毫秒级 Unix 时间戳（如 1784616382163）</p>
   */
  ModifyTime?: string
  /**
   * <p>示例问题列表（无示例问题时为空数组 []）</p>
   */
  ExampleQuestions?: Array<string>
  /**
   * <p>当前用户对该分析空间的权限信息（仅供 UI 展示，非鉴权依据）。权限服务异常时为 null，前端应按最小权限兜底</p>
   */
  PermissionInfo?: AnalysisSpacePermissionInfo
  /**
   * <p>绑定的私有知识库 ID（只要分析空间存在，此字段一定非空）</p>
   */
  KbId?: string
  /**
   * <p>分析空间类型，枚举值：1=普通空间（默认），2=临时分析空间（DataBuddy 一次性会话等临时场景）</p>
   */
  SpaceType?: number
  /**
   * <p>计算资源id</p>
   */
  ComputeResourceId?: string
  /**
   * <p>计算资源id类型（SPARK/DORIS）</p>
   */
  ClusterType?: string
  /**
   * <p>嵌出页首页图片 URL（华莱士嵌出界面优化需求）；空串表示未设置。DB 直读，展示在嵌出页首页中部品牌图区。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HomepageImage?: string
  /**
   * <p>嵌出页首页欢迎语（华莱士嵌出界面优化需求）；空串表示未设置（首页不展示）。DB 直读，展示在嵌出页首页顶部标题下方；建议 ≤ 30 字。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WelcomeMessage?: string
  /**
   * <p>sql是否展示（1-展示，0-不展示），默认1</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShowSql?: number
  /**
   * <p>负责人名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * <p>用户头像</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Avatar?: string
  /**
   * 健康度汇总（2026-11）；HealthStatus=UNCHECKED 表示从未成功检查过或结果已过期。
   */
  Health?: AnalysisAgentHealth
  /**
   * <p>数据资产准备状态：READY（就绪）/ PREPARING（准备中，不能对话、不能再次编辑资源）/ FAILED（准备失败，资源已回滚到提交前）</p>
   */
  PrepareStatus?: string
  /**
   * <p>最近一次准备失败的原因，仅 FAILED 时有值</p>
   */
  PrepareError?: string
  /**
   * <p>分析报告偏好：TRACEABLE=分析溯源，PRESENTATION=汇报与分享。</p>
   */
  ReportStyle?: string
}

/**
 * ListTables返回参数结构体
 */
export interface ListTablesResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListTablesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCatalog请求参数结构体
 */
export interface UpdateCatalogRequest {
  /**
   * <p>数据目录名称，必填</p>
   */
  CatalogName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>新描述，可选，为空表示不修改注释</p>
   */
  NewComment?: string
  /**
   * <p>数据源连接ID，可选。分析版catalog不支持写操作，传入非空时返回错误。</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * GetCatalog请求参数结构体
 */
export interface GetCatalogRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据目录id，通过ListCatalogs接口获取</p>
   */
  CatalogId?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 计划调度时间配置
 */
export interface ScheduledTimeConfig {
  /**
   * <p>调度时区，IANA 时区 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduledTimeZone?: string
  /**
   * <p>调度生效开始时间</p><p>参数格式：毫秒时间戳（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>调度生效结束时间</p><p>参数格式：毫秒时间戳（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>周期类型</p><p>枚举值：</p><ul><li>DAY_CYCLE： 天</li><li>HOUR_CYCLE： 小时</li><li>MINUTE_CYCLE： 分钟</li><li>WEEK_CYCLE： 周</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleType?: string
  /**
   * <p>周期步长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CycleNum?: number
}

/**
 * AddConsoleUsers返回参数结构体
 */
export interface AddConsoleUsersResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: AddConsoleUsersRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableSemanticModel请求参数结构体
 */
export interface EnableSemanticModelRequest {
  /**
   * <p>YAML</p>
   */
  YamlContent: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * ListViewNames请求参数结构体
 */
export interface ListViewNamesRequest {
  /**
   * <p>数据目录名，必填</p>
   */
  CatalogName: string
  /**
   * <p>数据库名，必填</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id，必填</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数，可选，默认10</p>
   */
  MaxResults?: string
  /**
   * <p>分页token信息(base64编码，包含offset、snapshotId等)</p>
   */
  PageToken?: string
  /**
   * <p>数据源连接ID，可选（融合版新增字段）</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，取值参考CatalogSourceEnum：METALAKE/CONNECTION/SETATS</p>
   */
  CatalogSource?: string
}

/**
 * 数值
 */
export interface Literal {
  /**
   * 数值
   */
  Value: string
  /**
   * 类型
   */
  DataType: string
}

/**
 * 节点关系
 */
export interface EdgeRelationVO {
  /**
   * 来源字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceNodeColName?: string
  /**
   * 目标字段名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetNodeColName?: string
  /**
   * 关系类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelationType?: string
}

/**
 * 元数据责任人信息数据结构
 */
export interface MetaOwner {
  /**
   * 元数据名称（全名）:catalog.schema.table
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullName?: string
  /**
   * 所有者类型:User
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerType?: string
  /**
   * 所有者:唯一标识(uin)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: string
  /**
   * 所有者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  OwnerName?: string
  /**
   * 数据目录来源，取值参考 CatalogSourceEnum：METALAKE / CONNECTION / SETATS。ListMetaOwners 走新参数 Catalogs 查询时，按入参回填；走旧参数 FullNames 查询时，按请求顶层 CatalogSource 回填（默认 METALAKE）
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogSource?: string
  /**
   * 数据源连接ID，与入参 Catalogs[].ConnectionId 对应。CatalogSource=CONNECTION 时返回该连接ID，用于区分同名目录的归属；METALAKE / SETATS 来源为空。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectionId?: string
}

/**
 * UnbindWorkflowBundle请求参数结构体
 */
export interface UnbindWorkflowBundleRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流ID，可通过 ListWorkflows 获取。必填</p>
   */
  WorkflowId: string
}

/**
 * 修改工作空间响应
 */
export interface UpdateWorkspaceRsp {
  /**
   * 操作是否成功
   */
  Status?: boolean
}

/**
 * PermissionGrant 权限授予（OpenAPI 规范字段），对齐 OpenAPI 权限 Grant 标准化格式
 */
export interface PermissionGrant {
  /**
   * 用户UIN或用户组ID
   */
  PrincipalUin?: string
  /**
   * 参考 web_standard_enum.proto -> PrincipalType（User / Group / Owner）
   */
  PrincipalType?: string
  /**
   * 用户名或用户组名
   */
  PrincipalName?: string
  /**
   * 参考 web_standard_enum.proto -> PermissionType（MANAGE / EDIT / RUN / VIEW / USE）
   */
  Permission?: string
  /**
   * 是否继承自父级
   */
  IsInherit?: boolean
  /**
   * 是否是实体拥有者
   */
  IsOwner?: boolean
  /**
   * 是否是系统管理员
   */
  IsAdmin?: boolean
}

/**
 * 控制台用户组信息（对外标准版，与内部 UserGroupRoleInfo 解耦）
 */
export interface ConsoleGroupInfo {
  /**
   * 用户组 ID
   */
  GroupId?: string
  /**
   * 用户组名称
   */
  GroupName?: string
  /**
   * 角色列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Roles?: Array<RoleBasicInfo>
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 用户组下用户数量
   */
  UserCount?: number
  /**
   * 用户组类型。取值为枚举数值的字符串形式："0"=控制台系统类型（包含全部user）、"1"=控制台自定义类型、"2"=工作空间系统类型、"3"=工作空间自定义类型
   */
  GroupType?: string
}

/**
 * 修改数据目录信息响应
 */
export interface UpdateCatalogRsp {
  /**
   * 是否成功
   */
  Result?: boolean
}

/**
 * UpdateWorkspaceRole返回参数结构体
 */
export interface UpdateWorkspaceRoleResponse {
  /**
   * 更新工作空间角色结果
   */
  Data?: UpdateWorkspaceRoleResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 更新分析空间响应
 */
export interface UpdateAnalysisSpaceRsp {
  /**
   * 已更新的分析空间唯一标识，与请求中的 AnalysisSpaceId 一致。
   */
  AnalysisSpaceId?: string
  /**
   * 仅提交模型策略时返回更新后的版本。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PolicyRevision?: string
}

/**
 * GetSessionStatus请求参数结构体
 */
export interface GetSessionStatusRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId?: string
  /**
   * <p>待查询的会话列表（支持传多个，传一条即单条查询）</p>
   */
  Items?: Array<SessionStatusQueryItem>
}

/**
 * ListFiles返回参数结构体
 */
export interface ListFilesResponse {
  /**
   * <p>文件列表结果</p>
   */
  Data?: ListFilesRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 工作流任务信息。 注意：本结构同时用于入参（CreateWorkflow / UpdateWorkflow）与出参（GetWorkflow）， 其中 CreateTime / UpdateTime / CreateUserUin 为系统生成字段，仅在出参中有值， 入参传值不生效（服务端忽略且不报错）。
 */
export interface WorkflowTask {
  /**
   * <p>任务参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamList?: Array<ParamInfo>
  /**
   * <p>任务依赖</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnList?: Array<DependOnBrief>
  /**
   * <p>任务ID，创建时无需传入，由服务端生成</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskName?: string
  /**
   * <p>任务类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: TaskType
  /**
   * <p>计算资源组ID，计算资源取值通过 ListComputeResourceOptions 接口获取，入参 ResourceTypes 需按任务类型传值：DATA_INTEGRATION 传 [1]（平台集群），PYTHON/NOTEBOOK/RAY_JOB/DATA_QUALITY/IF_ELSE 传 [2]（作业集群），SQL 传 [2,3]（交互式+作业集群），其余任务类型无需填写本字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>任务描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>任务告警</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alarm?: AlarmBrief
  /**
   * <p>监控指标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorMetric?: MonitorMetricBrief
  /**
   * <p>任务重试策略</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskRetryStrategy?: TaskRetryStrategy
  /**
   * <p>任依赖运行条件</p><ul><li>ALL_SUCCESS: 全部成功：所有上游依赖任务均已执行并成功</li><li>ONE_SUCCESS: 至少一个成功：至少有一个上游依赖任务成功</li><li>NONE_FAILED: 目前没有失败：没有依赖任务失败，并且至少有一个依赖任务在运行中</li><li>ALL_DONE: 全部完成：所有上游依赖任务均已执行并完成（无论成功或失败</li><li>ONE_FAILED: 至少一个失败：至少有一个上游依赖任务失败</li><li>ALL_FAILED: 全部失败：所有上游依赖任务都失败</li><li>ALL_DONE_AT_LEAST_ONE_SUCCESS：上游全部完成至少一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个成功，则依赖判断成功，否则就是跳过运行</li><li>ALL_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行</li><li>ONE_DONE：至少一个完成：上游只要有一个完成了，就进行依赖判断，且依赖判断成功，否则还是等待上游</li><li>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS：上游全部完成，没有失败，至少有一个成功: 所有上游依赖任务都达到终态时，进行依赖判断，上游没有一个失败且至少有一个成功的情况下，依赖判断成功，否则就是跳过运行</li><li>NONE_SKIPPED：上游全部完成，没有跳过运行: 所有上游依赖任务都达到终态时，进行依赖判断, 如果上游状态全部都是成功、失败、上游失败状态，则依赖判断成功，否则为跳过运行</li><li>ALL_DONE_AT_LEAST_ONE_FAILED：上游全部完成至少一个失败: 所有上游依赖任务都达到终态时，进行依赖判断，至少有一个失败，则依赖判断成功，否则就是跳过运行</li><li>ADVANCED:运行条件为高级模式时配置</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependOnRunCondition?: string
  /**
   * <p>任务X坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LeftCoordinate?: number
  /**
   * <p>任务Y坐标</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopCoordinate?: number
  /**
   * <p>任务高级运行参数，当DependOnRunCondition为ADVANCED时配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedDependencyConfig?: AdvancedDependencyConfig
  /**
   * <p>内嵌任务（FOR_EACH任务的子任务）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InnerTask?: WorkflowTask
  /**
   * <p>创建时间，单位：毫秒时间戳。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>更新时间，单位：毫秒时间戳。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>创建人UIN。系统生成字段，仅出参返回，入参无需传入（传入不生效，服务端忽略且不报错）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateUserUin?: string
}

/**
 * UpdateModelVersion返回参数结构体
 */
export interface UpdateModelVersionResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateModelVersionRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateLocation返回参数结构体
 */
export interface UpdateLocationResponse {
  /**
   * 返回结果
   */
  Data?: UpdateLocationRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件到达触发信息
 */
export interface FileArrivalConfig {
  /**
   * <p>运行命中的文件所在COS桶名</p><p>举例：dlc-sh-store-139153****</p><p>入参不填，如果填写则忽略；</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucket?: string
  /**
   * <p>运行命中的文件所在COS地域</p><p>举例：ap-shanghai</p><p>入参不填，如果填写则忽略；</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosRegion?: string
  /**
   * <p>文件存储路径</p><p>举例：cosn://dlc-sh-store-139153**** /test/</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileStoragePath?: string
  /**
   * <p>文件名匹配规则</p><p>举例：</p><ul><li>空: 当前监听范围内的全部文件</li><li><code>*.csv: 任意以 .csv 结尾的文件名</code></li><li><code>orders_*.csv: orders_ 开头且以 .csv 结尾的文件名</code></li><li>orders.csv: 精确匹配 orders.csv</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileNamePattern?: string
  /**
   * <p>是否包含子目录</p><p>默认值：false</p><p>是否递归匹配子目录，默认 false</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Recursive?: boolean
  /**
   * <p>最小触发间隔时间</p><p>参数格式：数字</p><p>默认值：300</p><p>单位：秒；默认 300秒（5 分钟）；60-86400 秒（1–1440 分钟）；两次触发之间的最小间隔。期间内到达的文件，需等待该时间结束后才会触发运行。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinTriggerIntervalTime?: string
  /**
   * <p>批次等待时间</p><p>参数格式：数字</p><p>默认值：120</p><p>单位：秒；默认 120秒（2 分钟）；60-3600 秒（1–60 分钟）；文件到达后等待该时长才触发运行。若等待期间再次有新文件到达，则重新开始计时。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BatchWaitTime?: string
}

/**
 * CreateQuery返回参数结构体
 */
export interface CreateQueryResponse {
  /**
   * <p>SQL脚本详情返回</p>
   */
  Data?: QueryRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * volume返回详情
 */
export interface GetVolumeRsp {
  /**
   * volume详情
   */
  Volume?: Volume
}

/**
 * 工作流运行信息
 */
export interface WorkflowRun {
  /**
   * <p>主账号ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: string
  /**
   * <p>工作流名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowName?: string
  /**
   * <p>工作流ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowId?: string
  /**
   * <p>工作流运行ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowRunId?: string
  /**
   * <p>工作空间ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>触发方式，Scheduler、ManualTrigger、Event (参考SchedulerTriggerType)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TriggerType?: string
  /**
   * <p>运行开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunStartTime?: string
  /**
   * <p>pending 状态开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingStartTime?: string
  /**
   * <p>queue 状态开始时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueueStartTime?: string
  /**
   * <p>运行结束时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunEndTime?: string
  /**
   * <p>终态时间，运行进入终态时都有值，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>运行时长，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunCostTime?: string
  /**
   * <p>并发排队花费时间，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueueCostTime?: string
  /**
   * <p>等待资源花费时间，单位：秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PendingCostTime?: string
  /**
   * <p>运行状态。CREATE(&quot;初始化&quot;),     QUEUED(&quot;等待中&quot;),     PENDING(&quot;准备中&quot;),     RUNNING(&quot;运行中&quot;),     SKIPPED(&quot;跳过运行&quot;),     SUCCESS(&quot;成功&quot;),     FAILED(&quot;失败&quot;),     TERMINATING(&quot;终止中&quot;),     TERMINATED(&quot;终止&quot;),     CANCELLED(&quot;被手动终止&quot;)等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunState?: string
  /**
   * <p>计算资源（任务的资源组ID集合）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupIds?: Array<string>
  /**
   * <p>运行用户UIN</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserUin?: string
  /**
   * <p>运行用户名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RunUserName?: string
  /**
   * <p>错误码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorCodeString?: string
  /**
   * <p>运行参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowParams?: string
  /**
   * <p>工作流版本ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowVersionId?: string
  /**
   * <p>当前工作流是否支持重跑</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SupportRerun?: boolean
  /**
   * <p>工作流运行创建时间，单位：毫秒时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>重跑次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RerunTimes?: number
  /**
   * <p>运行的任务范围，任务ID列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelectedTaskIds?: Array<string>
  /**
   * <p>资源组信息列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupInfoList?: Array<ResourceGroupInfo>
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelList?: Array<LabelBrief>
  /**
   * <p>父工作流运行ID 【由嵌套工作流触发独有】</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentWorkflowRunId?: string
  /**
   * <p>父工作流任务运行ID 【由嵌套工作流触发独有】</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentWorkflowTaskRunId?: string
  /**
   * <p>父工作流任务运行名称 【由嵌套工作流触发独有】</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParentWorkflowTaskRunName?: string
  /**
   * <p>授权权限类型<br>PERMISSION_TYPE_UNSPECIFIED：未指定权限<br>MANAGE : 管理权限：包含所有操作权限<br>RUN : 运行权限：可执行实体<br>VIEW : 查看权限：可查看实体内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Permission?: string
  /**
   * <p>工作流高级运行时用户填入的参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedParameters?: Array<AdvancedParameter>
  /**
   * <p>计划调度时间</p><p>参数格式：毫秒时间戳（UTC）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduledTime?: string
  /**
   * <p>工作流调度文件到达方式配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileArrivalConfig?: FileArrivalConfig
}

/**
 * 文件节点
 */
export interface FileNode {
  /**
   * <p>当前节点</p>
   */
  Node?: FileMeta
  /**
   * <p>父节点</p>
   */
  Parent?: FileMeta
  /**
   * <p>创建人</p>
   */
  Creator?: UserInfo
  /**
   * <p>拥有者</p>
   */
  Owner?: UserInfo
  /**
   * <p>节点类型</p>
   */
  NodeType?: string
  /**
   * <p>原始路径</p>
   */
  OriginPath?: string
  /**
   * <p>回收时间</p>
   */
  DeleteTime?: string
  /**
   * <p>文件git配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitConfig?: GitRepoConfig
}

/**
 * 资源组信息
 */
export interface ResourceGroupInfo {
  /**
   * <p>资源组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupId?: string
  /**
   * <p>资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupName?: string
  /**
   * <p>资源组状态</p><p>参数格式：0 // 未指定 1 // 待创建 2 // 创建中 3 // 运行中 4 // 已停止 5 // 停止中 6 // 启动中 7 // 更新中 8 // 删除中 9 // 已删除 10 // 用户主动启动 / 自动启动（有任务提交且自动启停开启） 11 // 可用: 仅存在于数据计算型 12 // 不可用: 仅存在于数据计算型 13 // 失败</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceGroupStatus?: string
}

/**
 * GetFolder请求参数结构体
 */
export interface GetFolderRequest {
  /**
   * <p>工作空间id</p>
   */
  WorkspaceId: string
  /**
   * <p>文件夹定位</p>
   */
  Folder: FolderLocator
}

/**
 * DeleteQuery返回参数结构体
 */
export interface DeleteQueryResponse {
  /**
   * <p>删除SQL脚本响应</p>
   */
  Data?: DeleteQueryRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 节点
 */
export interface NodeVO {
  /**
   * 节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
  /**
   * 节点类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeType?: string
  /**
   * 节点坐标
注意：此字段可能返回 null，表示取不到有效值。
   */
  Position?: string
  /**
   * 节点数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeData?: NodeDataVO
}

/**
 * UpdateFile请求参数结构体
 */
export interface UpdateFileRequest {
  /**
   * <p>工作空间 ID。来源：ListWorkspaces 接口返回的 WorkspaceId</p>
   */
  WorkspaceId: string
  /**
   * <p>文件 ID。来源：CreateFile / ListFiles / GetFile 接口返回的 FileId</p>
   */
  FileId: string
  /**
   * <p>文件运行配置。不传则不更新配置</p>
   */
  FileConfig?: FileConfig
  /**
   * <p>文件类型。取值：FILE（普通文件/脚本）、NOTEBOOK_FILE（Notebook）、SQL_FILE（SQL文件）。对应 common/domain/entity.proto EntityType</p>
   */
  FileType?: string
  /**
   * <p>绑定的 BundleId。来源：ListBundles 接口返回的 BundleId</p>
   */
  BundleId?: string
  /**
   * <p>绑定的 BundleInfo，JSON 字符串</p>
   */
  BundleInfo?: string
  /**
   * <p>文件内容。不传则不更新内容</p>
   */
  Storage?: FileStorage
  /**
   * <p>目标文件名，非空且与当前文件名不同时执行 rename 动作。长度不超过 SCRIPT_NAME_MAX_LENGTH，禁止以 . 或 .. 开头/结尾，禁止空格、双点、控制字符及 Linux 保留名（参考 docs/linux_filename_rules.md）。与 ExtensionType 一起校验后缀合法性</p>
   */
  FileName?: string
  /**
   * <p>目标父目录路径，非空时执行 move 动作。根目录传 /；与 FileName 可同时出现，语义为「移动+重命名」。与 CreateFile 的 ParentFolderPath 保持一致</p>
   */
  ParentFolderPath?: string
  /**
   * <p>目标父目录的 FileType。取值：FOLDER、GIT_FOLDER。仅当 ParentFolderPath 非空时使用；缺省时按解析出的父目录实际类型处理</p>
   */
  TargetFileType?: string
  /**
   * <p>动作类型（选填，默认取值1，未来版本会强制校验）。取值：1 = UPDATE_CONTENT（仅更新 FileConfig / Storage / Bundle*，禁止传 FileName / ParentFolderPath / TargetFileType）；2 = RENAME（仅重命名，必须传 FileName，禁止传 ParentFolderPath / FileConfig / Storage / Bundle*）；3 = MOVE（仅移动，必须传 ParentFolderPath，禁止传 FileName / FileConfig / Storage / Bundle*）。参数互斥校验失败会返回 ParamIllegal 错误</p>
   */
  UpdateAction?: number
}

/**
 * GetWorkflowRun请求参数结构体
 */
export interface GetWorkflowRunRequest {
  /**
   * <p>工作空间ID，可通过 ListWorkspaces 获取。必填</p>
   */
  WorkspaceId: string
  /**
   * <p>工作流运行ID，可通过 ListWorkflowRuns 获取。必填</p>
   */
  WorkflowRunId: string
}

/**
 * 用户基本信息
 */
export interface UserInfo {
  /**
   * <p>uin</p>
   */
  UserUin?: string
  /**
   * <p>子用户名称</p>
   */
  UserName?: string
  /**
   * <p>子用户昵称</p>
   */
  Nickname?: string
  /**
   * <p>0: 普通用户 1: entraId用户</p>
   */
  UserTag?: string
}

/**
 * ListFeatureTables返回参数结构体
 */
export interface ListFeatureTablesResponse {
  /**
   * <p>返回信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ListFeatureTableResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * COS 文件事件订阅配置（Location 与 COS 桶事件投递 CKafka 的联动）
 */
export interface CosEventSubscription {
  /**
   * CKafka 实例 ID，例如 ckafka-xxxxxxxx（订阅时必填）
   */
  InstanceId: string
  /**
   * CKafka 主题名称（订阅时必填）
   */
  TopicName: string
  /**
   * 服务角色名称，例如 COSNotifyRole（订阅时必填；服务端按当前租户拼接完整 ARN）
   */
  RoleArn: string
  /**
   * COS 存储桶所在地域，例如 ap-guangzhou（订阅时必填；过渡方案，后续可能改为服务端自动解析并移除）
   */
  Region: string
}

/**
 * ListCatalogs请求参数结构体
 */
export interface ListCatalogsRequest {
  /**
   * <p>工作空间唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数</p>
   */
  MaxResults?: number
  /**
   * <p>分页token</p>
   */
  PageToken?: string
  /**
   * <p>catalog类型，可填：TABLE、MODEL、VOLUME</p>
   */
  Types?: Array<string>
  /**
   * <p>是否只返回当前工作空间有权限的，false时会额外返回当前用户有权限管理的catalog</p>
   */
  CurrentWorkspaceOnly?: boolean
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * 数据目录来源筛选（融合版新增字段），取值参考 CatalogSourceEnum。空数组或不传→只查tclake；["METALAKE"]→只查tclake；["CONNECTION"]→只查分析版ana_catalog；["METALAKE","CONNECTION"]→合并返回
   */
  CatalogSources?: Array<string>
  /**
   * 数据源连接ID，可选。传入后仅返回该数据源下的 catalog/database；不传则不做过滤，返回全部数据。
   */
  ConnectionId?: string
}

/**
 * 文件运行配置
 */
export interface FileConfig {
  /**
   * <p>高级运行参数，变量替换用，map-json String,String</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Params?: string
  /**
   * <p>执行资源 ID。来源：ListComputeResources 接口返回的 ResourceId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * <p>默认 catalog</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCatalog?: string
  /**
   * <p>默认 schema</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultSchema?: string
  /**
   * <p>高级配置，JSON 字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvanceConfig?: string
  /**
   * <p>扩展参数，JSON 字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraParams?: string
  /**
   * <p>Notebook 交互控件定义，JSON 字符串</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Widgets?: string
  /**
   * <p>各单元格输出配置。仅 Get 出参返回，入参忽略</p>
   */
  OutputConf?: Array<FileOutputConf>
  /**
   * <p>SQL脚本语法标记</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlSyntax?: string
  /**
   * <p>平台集群id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>默认 Catalog 的来源类型，用于区分默认 Catalog 属于哪一套 Catalog 体系，可选。长度上限 32。取值：METALAKE - TC Catalog（元数据湖 Catalog）；SETATS - Setats Catalog。空值/非法值时后端读取兜底为 METALAKE。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultCatalogSource?: string
}

/**
 * ListTables请求参数结构体
 */
export interface ListTablesRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数</p>
   */
  MaxResults?: number
  /**
   * <p>分页token</p>
   */
  PageToken?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * 节点数据
 */
export interface NodeDataVO {
  /**
   * 数据源ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceId?: string
  /**
   * 数据源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatasourceName?: string
  /**
   * 数据目录名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CatalogName?: string
  /**
   * 库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: string
  /**
   * 库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 表ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableId?: string
  /**
   * 表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表中文名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableNameCn?: string
  /**
   * 表描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableDesc?: string
  /**
   * 表类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableType?: string
  /**
   * 是否主表
注意：此字段可能返回 null，表示取不到有效值。
   */
  MainNode?: boolean
  /**
   * 字段列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColList?: Array<ColVO>
  /**
   * 表达式列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpressionList?: Array<ExpressionVO>
  /**
   * 接入类型: 0-PLATFORM
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessType?: number
  /**
   * 来源类型: 0-数据表 1-逻辑视图
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceCategory?: number
  /**
   * 逻辑视图ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogicalViewId?: string
}

/**
 * 删除工作空间角色结果
 */
export interface DeleteWorkspaceRoleResult {
  /**
   * 删除工作空间角色是否成功
   */
  Status?: boolean
}

/**
 * UpdateConsoleGroup返回参数结构体
 */
export interface UpdateConsoleGroupResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: UpdateConsoleGroupRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVolume请求参数结构体
 */
export interface UpdateVolumeRequest {
  /**
   * 目录名称，必填
   */
  CatalogName: string
  /**
   * 模式名称，必填
   */
  SchemaName: string
  /**
   * 数据卷名称，必填
   */
  VolumeName: string
  /**
   * 调用时所在workspace唯一id，必填
   */
  WorkspaceId: string
  /**
   * 新名称，可选，为空表示不修改名称
   */
  NewName?: string
  /**
   * 新注释，可选，为空表示不修改注释
   */
  NewComment?: string
}

/**
 * GetQueryRun返回参数结构体
 */
export interface GetQueryRunResponse {
  /**
   * <p>获取SQL脚本运行记录结果返回</p>
   */
  Data?: GetQueryRunRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListFeatureTables请求参数结构体
 */
export interface ListFeatureTablesRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
  /**
   * <p>关键字</p>
   */
  Keyword?: string
  /**
   * <p>Catalog目录列表</p>
   */
  CatalogNames?: Array<string>
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<string>
  /**
   * <p>我负责的</p>
   */
  OwnerMe?: boolean
  /**
   * <p>最大结果条数，可选，取值1～50</p>
   */
  MaxResults?: number
  /**
   * <p>分页token信息(base64编码)，可选</p>
   */
  PageToken?: string
  /**
   * <p>排序，Name(CreateTime/ModifiedTime), Direction(Desc/Asc)</p>
   */
  OrderBys?: Array<OrderBy>
}

/**
 * 定时任务列表分页结果
 */
export interface ListScheduledTasksRsp {
  /**
   * <p>当前页任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tasks?: Array<ScheduledTaskDetail>
  /**
   * <p>符合筛选条件的任务总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * <p>当前页码（从 1 开始）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: number
  /**
   * <p>实际生效的每页数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
}

/**
 * DeleteSemanticModel请求参数结构体
 */
export interface DeleteSemanticModelRequest {
  /**
   * <p>YAML</p>
   */
  YamlContent: string
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * 代码片段
 */
export interface Fragment {
  /**
   * 字段名称
   */
  Name?: string
  /**
   * 字段类型
   */
  Type?: string
  /**
   * 表字段描述
   */
  Comment?: string
  /**
   * 片段内容
   */
  Content?: string
  /**
   * 片段语言
   */
  Lang?: string
}

/**
 * ListSchemas请求参数结构体
 */
export interface ListSchemasRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>最大结果条数</p>
   */
  MaxResults?: number
  /**
   * <p>分页token</p>
   */
  PageToken?: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * 数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径
   */
  ConnectionId?: string
  /**
   * 数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource > 非空ConnectionId（视为CONNECTION）> 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。
   */
  CatalogSource?: string
}

/**
 * 数据卷信息
 */
export interface Volume {
  /**
   * <p>名称</p>
   */
  Name: string
  /**
   * <p>catalog信息</p>
   */
  CatalogName: string
  /**
   * <p>schema 信息</p>
   */
  SchemaName: string
  /**
   * <p>模型描述</p>
   */
  Comment?: string
  /**
   * <p>存储位置</p>
   */
  StorageLocation?: string
  /**
   * <p>扩展数据</p>
   */
  Properties?: Array<KVPair>
  /**
   * <p>审计数据</p>
   */
  Audit?: Audit
  /**
   * 数据卷类型，取值：MANAGED(内部管理)、EXTERNAL(外部存储)
   */
  Type?: string
  /**
   * <p>责任人信息</p>
   */
  MetaOwner?: MetaOwner
  /**
   * <p>资产全局唯一ID</p>
   */
  AssetGuid?: string
  /**
   * <p>当前用户对该实体的权限信息</p>
   */
  PermissionDetail?: PermissionDetail
  /**
   * <p>标签信息列表。注意：仅当请求中 FetchTags=true 时返回，默认不返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<CommonTagInfo>
}

/**
 * YAML操作详情
 */
export interface YamlDetail {
  /**
   * 名称
   */
  Name?: string
  /**
   * 类型
   */
  ItemType?: string
  /**
   * 操作
   */
  OperationType?: string
  /**
   * 成功
   */
  Success?: boolean
  /**
   * 错误
   */
  ErrorMessage?: string
  /**
   * ID
   */
  Id?: string
}

/**
 * 查询工作空间用户列表响应
 */
export interface ListWorkspaceUsersRsp {
  /**
   * 用户列表
   */
  Items?: Array<WorkspaceUserInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
  /**
   * 扩展信息（连续翻页场景由服务端返回，下次翻页请求原样带上）
   */
  ExtendInfo?: string
}

/**
 * UpdateView返回参数结构体
 */
export interface UpdateViewResponse {
  /**
   * 返回结果
   */
  Data?: UpdateViewRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询控制台用户组成员列表响应
 */
export interface ListConsoleGroupUsersRsp {
  /**
   * 用户组成员列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<ConsoleGroupUserInfo>
  /**
   * 当前页码
   */
  PageNumber?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 总页数
   */
  TotalPageNumber?: number
}

/**
 * 审计信息
 */
export interface Audit {
  /**
   * 创建者。注意：此字段可能返回null，表示取不到有效值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Creator?: string
  /**
   * 创建时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedAt?: string
  /**
   * 最后修改者。注意：此字段可能返回null，表示取不到有效值
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifier?: string
  /**
   * 最后修改时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifiedAt?: string
  /**
   * 创建者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatorName?: string
  /**
   * 最后修改者名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastModifierName?: string
}

/**
 * DeleteCatalog返回参数结构体
 */
export interface DeleteCatalogResponse {
  /**
   * <p>操作结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeleteCatalogRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetWorkflowTaskRun返回参数结构体
 */
export interface GetWorkflowTaskRunResponse {
  /**
   * <p>查询任务运行详情响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetWorkflowTaskRunRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCompute请求参数结构体
 */
export interface CreateComputeRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * <p>计算资源名称，字母、数字、下划线，最大 128 字符</p>
   */
  ResourceName: string
  /**
   * 计算资源类型，必填，无默认值，需显式指定下列取值之一。枚举值：1（平台集群，仅 CPU，用于数据接入，不支持集群类型）、2（作业集群，批量作业运行）、3（交互式集群，即席分析，支持 Spark/Doris 等引擎内核，内核由 Config.ClusterType 指定）、4（实时集群，Flink 实时任务）。需创建带引擎内核的集群（如 Spark）请传 3，并配合 Config.ClusterType 字段
   */
  ResourceType: number
  /**
   * 计费模式。枚举值：postpaid（按量计费，默认值）、prepaid（包年包月）。规则：取值 prepaid 时必须同时传 PayInfo（TimeSpan 取 1~120）；取值 postpaid 时不应传 PayInfo；不传默认 postpaid
   */
  BillType?: string
  /**
   * <p>资源配置信息</p>
   */
  Config?: ComputeConfig
  /**
   * 资源创建方式，可选，不传默认为 0。枚举值：0（未指定）、1（仅创建，集群创建后不自动启动）、2（创建并启动，集群创建后自动拉起）。0 与 1 行为一致，均为仅创建；ResourceType=2（作业集群）时后端强制按 2 处理，此参数不生效
   */
  CreateType?: number
  /**
   * <p>描述信息，最大 300 字符，可选</p>
   */
  Description?: string
  /**
   * 引擎 ID，仅包年包月（BillType=prepaid）场景需要传入：Ray 集群传在 DLC 购买页预创建的引擎 ID，TCHouse-D（ClusterType=DORIS）集群传在 TCHouse-D 购买页预生成的集群 ID；按量计费（postpaid）场景无需传入，由平台自动创建引擎
   */
  EngineId?: string
  /**
   * 引擎镜像版本，可选。对应引擎镜像 ID，如 "Standard-S 1.1"、"Ai-Universal"。不传默认使用最新版本；传入时需在配置的镜像列表中存在，否则报错
   */
  EngineVersion?: string
  /**
   * 付费信息，仅 BillType=prepaid（包年包月）时必填，postpaid 时不应传。TimeSpan：购买时长，必填，1~120；TimeUnit：时长单位，m-月（默认）、y-年；AutoRenew：续费方式，0-手动续费（默认）、1-自动续费、2-明确不续费
   */
  PayInfo?: PayInfoOpenAPI
}

/**
 * 获取文件内容响应
 */
export interface GetFileContentRsp {
  /**
   * 文件ID；按 FilePath 查询时回显解析结果，便于调用方缓存
   */
  FileId?: string
  /**
   * 文件名，不含路径
   */
  FileName?: string
  /**
   * 文件全路径
   */
  FilePath?: string
  /**
   * 文件类型，参考 ListEntityTypeMetas 返回值为准
   */
  FileType?: string
  /**
   * 文件大小，字节
   */
  FileSize?: string
  /**
   * 文件内容，base64 编码
   */
  Content?: string
  /**
   * 内容编码方式，当前固定 base64
   */
  ContentEncoding?: string
}

/**
 * 实体权限信息，用于在get/list接口中返回当前用户对实体的权限列表
 */
export interface PermissionDetail {
  /**
   * 当前用户对该实体拥有的权限列表
   */
  Permissions?: Array<string>
  /**
   * catalog在工作空间上的权限信息（可选）。取值：WORKSPACE_READONLY（只读）或WORKSPACE_READWRITE（读写）
   */
  CatalogWorkspacePrivilege?: string
  /**
   * deny权限总列表（用户deny ∪ 角色deny ∪ 继承deny，已去重，已从Permissions中排除）
   */
  DenyPrivilegeList?: Array<string>
}

/**
 * GetWorkflowRun返回参数结构体
 */
export interface GetWorkflowRunResponse {
  /**
   * <p>查询工作流运行详情响应内容</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: GetWorkflowRunRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 发布SQL脚本返回
 */
export interface PublishQueryRsp {
  /**
   * 发布结果：true(成功) 或 false(失败)
   */
  Status?: boolean
}

/**
 * GetWorkflowRsp
 */
export interface GetWorkflowRsp {
  /**
   * <p>工作空间ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * <p>工作流基本信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BaseInfo?: WorkflowBaseInfoDetail
  /**
   * <p>工作流调度配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Trigger?: Array<WorkflowTriggerConfiguration>
  /**
   * <p>工作流参数列表 参数名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=&gt;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ParamList?: Array<ParamInfo>
  /**
   * <p>标签 标签名必填且只能包含数字、大小写字母、空格、.$@#!%^&amp;*()-_+=&gt;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelList?: Array<LabelBrief>
  /**
   * <p>工作流告警配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Alarm?: AlarmBrief
  /**
   * <p>监控指标配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorMetric?: MonitorMetricBrief
  /**
   * <p>工作流高级设置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvanceConfig?: WorkflowAdvanceConfig
  /**
   * <p>工作流任务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskList?: Array<WorkflowTask>
  /**
   * <p>工作流绑定的 Bundle唯一标识，未绑定时为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleId?: string
  /**
   * <p>Bundle信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BundleInfo?: string
  /**
   * <p>Git配置ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitConfigId?: string
  /**
   * <p>Git分支信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GitBranch?: string
}

/**
 * 工作空间用户组信息
 */
export interface WorkspaceGroupInfo {
  /**
   * <p>用户组ID</p>
   */
  GroupId?: string
  /**
   * <p>用户组名称</p>
   */
  GroupName?: string
  /**
   * <p>角色列表</p>
   */
  Roles?: Array<RoleBasicInfo>
  /**
   * <p>创建时间，毫秒时间戳</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间，毫秒时间戳</p>
   */
  UpdateTime?: string
  /**
   * <p>用户组下用户数量</p>
   */
  UserCount?: number
  /**
   * <p>用户组类型。取值为枚举数值的字符串形式：&quot;0&quot;=控制台系统类型（包含全部user）、&quot;1&quot;=控制台自定义类型、&quot;2&quot;=工作空间系统类型（包含工作空间全部user）、&quot;3&quot;=工作空间自定义类型</p>
   */
  GroupType?: string
  /**
   * <p>该组直接绑定的标签（不含继承）</p>
   */
  Tags?: Array<UserTagInfo>
}

/**
 * ListTags返回参数结构体
 */
export interface ListTagsResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: ListTagsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCompute请求参数结构体
 */
export interface UpdateComputeRequest {
  /**
   * <p>工作空间 ID</p>
   */
  WorkspaceId: string
  /**
   * 计算资源 ID，可通过 ListComputes 接口获取（返回字段 Items[].BasicInfo.ResourceId）。替代已废弃的 ResourceId；过渡期 ComputeResourceId 与 ResourceId 至少传一个，同时传时必须一致
   */
  ComputeResourceId?: string
  /**
   * <p>资源配置信息</p>
   */
  Config?: ComputeConfig
  /**
   * <p>描述信息</p>
   */
  Description?: string
  /**
   * <p>计算资源名称</p>
   */
  ResourceName?: string
  /**
   * <p>更新字段掩码，空列表表示全量更新，包含 &quot;Config&quot; 触发引擎变配</p>
   */
  UpdateFields?: Array<string>
}

/**
 * ListTags出参中标签条目
 */
export interface TagItem {
  /**
   * 标签主键ID
   */
  TagId?: string
  /**
   * 标签名称
   */
  TagName?: string
  /**
   * 标签描述
   */
  Description?: string
  /**
   * 工作空间：all-跨工作空间，其他值-工作空间隔离
   */
  WorkspaceId?: string
  /**
   * 管控状态；枚举值：1-UNCONTROLLED:未管控，2-SYSTEM_CONTROLLED:系统定义已管控，3-CUSTOMER_CONTROLLED:用户自定义已管控
   */
  Control?: number
  /**
   * 创建人腾讯云子账号UIN
   */
  CreateUserUin?: string
  /**
   * 最后修改人腾讯云子账号UIN
   */
  UpdateUserUin?: string
  /**
   * 创建时间（毫秒时间戳）
   */
  CreateTime?: string
  /**
   * 更新时间（毫秒时间戳）
   */
  ModifyTime?: string
  /**
   * 标签值列表；TagType=4（脱敏标签）时可为空
   */
  TagValues?: Array<TagValueItem>
  /**
   * 标签类型；枚举值：1-GOVERNANCE_LABEL:治理标签，2-CUSTOM_LABEL:自定义标签，3-PROPERTY_LABEL:属性标签，4-DESENSITIZATION_LABEL:脱敏标签
   */
  Type?: number
  /**
   * 标签来源类型：1-系统，2-自定义
   */
  SourceType?: number
  /**
   * 安全规范类型（仅Type=4有效）；枚举值：PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA
   */
  SecurityTypes?: Array<string>
  /**
   * 关联的脱敏策略简要信息（仅Type=4时回填）
   */
  MaskPolicy?: TagMaskPolicyBrief
  /**
   * 是否已软删进回收站（v3.5 新增）；ListTags 恒返回 false（回收站不通过 OpenAPI 暴露）
   */
  IsDeleted?: boolean
  /**
   * 删除人 UIN（仅 IsDeleted=true 时有值）
   */
  DeletedBy?: string
  /**
   * 删除时间（13 位毫秒时间戳，仅 IsDeleted=true 时有值；0 表示未知）
   */
  DeletedTime?: string
}

/**
 * git配置
 */
export interface GitRepoConfig {
  /**
   * <p>检出规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SparseCheckout?: SparseCheckoutConfig
  /**
   * <p>Git 仓库地址</p>
   */
  RepoUrl?: string
  /**
   * <p>分支名</p>
   */
  Branch?: string
  /**
   * <p>关联的 gitAuth 配置名称</p>
   */
  AuthConfigName?: string
}

/**
 * ListModels返回参数结构体
 */
export interface ListModelsResponse {
  /**
   * <p>返回信息</p>
   */
  Data?: ListModelsRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 获取view详情的响应
 */
export interface GetViewRsp {
  /**
   * view详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  View?: ViewInfo
}

/**
 * CreateWorkspace返回参数结构体
 */
export interface CreateWorkspaceResponse {
  /**
   * <p>创建成功的工作空间ID</p>
   */
  Data?: CreateWorkspaceRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVolume返回参数结构体
 */
export interface UpdateVolumeResponse {
  /**
   * 返回结果
   */
  Data?: UpdateVolumeRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveWorkspaceUsers请求参数结构体
 */
export interface RemoveWorkspaceUsersRequest {
  /**
   * <p>必填，待移除的用户 UIN 列表，用户 UIN 可通过 ListWorkspaceUsers 接口获取，单次最多10个</p>
   */
  UserUins: Array<string>
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId: string
}

/**
 * GetTable请求参数结构体
 */
export interface GetTableRequest {
  /**
   * <p>数据目录名</p>
   */
  CatalogName: string
  /**
   * <p>数据库名</p>
   */
  SchemaName: string
  /**
   * <p>表名</p>
   */
  TableName: string
  /**
   * <p>调用时所在workspace唯一id</p>
   */
  WorkspaceId: string
  /**
   * <p>数据获取选项，可选，控制是否返回权限信息及按权限过滤</p>
   */
  FetchOption?: FetchOption
  /**
   * <p>数据源连接ID，可选（融合版新增字段）。非空→走分析版路径，空/缺省→走专业版TcLake路径。通过ListConnections接口获取</p>
   */
  ConnectionId?: string
  /**
   * <p>数据目录来源，可选（Setats融合新增字段）。取值：METALAKE（专业版tclake）/ CONNECTION（分析版Linked Catalog）/ SETATS（Setats元数据）。路由优先级：显式非空CatalogSource &gt; 非空ConnectionId（视为CONNECTION）&gt; 默认METALAKE；CatalogSource非空时ConnectionId将被忽略。</p>
   */
  CatalogSource?: string
}

/**
 * AutoML配置（仅 Type 为 CLASSIFICATION/REGRESSION/FORECASTING 时需要）。未传时默认值：MaxRuntimeMinutes=60、MaxRunCount=100、MaxConcurrency=1；EvaluationMetric 与 SearchSpace 的默认值见字段说明
 */
export interface AutoMlConf {
  /**
   * 评估指标（必填）。取值范围随实验类型不同：CLASSIFICATION：auto/f1/log_loss/precision/accuracy/roc_auc/rmse/mae（默认 auto，等价 log_loss）；REGRESSION：auto/deviance/rmse/mae/r2/mse（默认 auto，等价 deviance）；FORECASTING：smape/mse/rmse/mae/mdape（默认 smape）
   */
  EvaluationMetric: string
  /**
   * 搜索空间算法框架列表（必填）。取值范围随实验类型不同：CLASSIFICATION、REGRESSION：sklearn/xgboost/lightgbm；FORECASTING：Prophet/ARIMA/Deep-AR。未传或为空时默认使用该实验类型支持的全部算法
   */
  SearchSpace: Array<string>
  /**
   * 最大运行时间（分钟），默认60
   */
  MaxRuntimeMinutes?: number
  /**
   * 最大运行次数，默认100
   */
  MaxRunCount?: number
  /**
   * 最大运行并发，默认1，最大100
   */
  MaxConcurrency?: number
}

/**
 * 特征表定义
 */
export interface FeatureTable {
  /**
   * 表名称
   */
  Name?: string
  /**
   * 全称
   */
  FullName?: string
  /**
   * 资产描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * 数据库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * 修改时间，iso8601格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  ModifiedTime?: string
  /**
   * 创建时间，iso8601格式
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * 责任人
注意：此字段可能返回 null，表示取不到有效值。
   */
  Owner?: Owner
  /**
   * 工作空间ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkspaceId?: string
  /**
   * 资产ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  AssetGuid?: string
}

/**
 * ReadProductJson请求参数结构体
 */
export interface ReadProductJsonRequest {
  /**
   * <p>工作空间ID</p>
   */
  WorkspaceId?: string
  /**
   * <p>沙盒runtimeId</p>
   */
  RuntimeId?: string
  /**
   * <p>沙盒sessionId</p>
   */
  SessionId?: string
}

/**
 * DisableSemanticModel返回参数结构体
 */
export interface DisableSemanticModelResponse {
  /**
   * <p>返回结果</p>
   */
  Data?: YamlOpRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateQuery返回参数结构体
 */
export interface UpdateQueryResponse {
  /**
   * <p>SQL脚本详情返回</p>
   */
  Data?: QueryRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
