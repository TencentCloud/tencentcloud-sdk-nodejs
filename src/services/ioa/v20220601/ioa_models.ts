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
 * CreatePrivilegeCode请求参数结构体
 */
export interface CreatePrivilegeCodeRequest {
  /**
   * 必填；设备唯一标识符;
   */
  Mid: string
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
}

/**
 * 多网卡MAC地址等列表数据
 */
export interface DeviceNetworkCardBrief {
  /**
   * <p>MAC地址</p>
   */
  MacAddress?: string
  /**
   * <p>网卡名称</p>
   */
  NetworkCardName?: string
  /**
   * <p>网卡类型</p><p>枚举值：</p><ul><li>1： 物理网卡</li><li>2： 虚拟网卡</li></ul>
   */
  NetworkCardType?: number
  /**
   * <p>网卡状态</p><p>枚举值：</p><ul><li>1： 启用中</li><li>2： 未启用</li></ul>
   */
  NetworkCardStatus?: number
  /**
   * <p>IPv4地址</p>
   */
  Ipv4Address?: string
  /**
   * <p>IPv6地址</p>
   */
  Ipv6Address?: string
}

/**
 * 终端硬件信息列表响应详情
 */
export interface DescribeDeviceHardwareInfoListRspData {
  /**
   * 分页数据
   */
  Page?: Paging
  /**
   * 终端硬件信息数据数组
   */
  Items?: Array<DescribeDeviceHardwareInfoItem>
}

/**
 * DeleteAccountGroupResources请求参数结构体
 */
export interface DeleteAccountGroupResourcesRequest {
  /**
   * 资源集
   */
  ResourceList: Array<DeleteResourceData>
  /**
   * 账户组Id(只支持32位)
   */
  AccountGroupId: number
}

/**
 * DeleteDeliveryStrategy返回参数结构体
 */
export interface DeleteDeliveryStrategyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteINacNetDev返回参数结构体
 */
export interface DeleteINacNetDevResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据集
 */
export interface DescribeAccountResourcesData {
  /**
   * 资源对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeAccountResourcesItems>
}

/**
 * 页码
 */
export interface Paging {
  /**
   * 每页条数
   */
  PageSize?: number
  /**
   * 页码
   */
  PageNum?: number
  /**
   * 总页数
   */
  PageCount?: number
  /**
   * 记录总数
   */
  Total?: number
}

/**
 * 操作的设备列表
 */
export interface ModifyVirtualDeviceGroupsReqItem {
  /**
   * 设备mid
   */
  DeviceMid?: string
  /**
   * 操作标识  0:删除设备 1:添加设备
   */
  Operation?: number
}

/**
 * DescribeDeviceDetailList返回参数结构体
 */
export interface DescribeDeviceDetailListResponse {
  /**
   * 业务响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeDeviceDetailListPageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCompanyDirectoryConfig请求参数结构体
 */
export interface ModifyCompanyDirectoryConfigRequest {
  /**
   * <p>企业目录类型</p>
   */
  Type: string
  /**
   * <p>企业目录名</p>
   */
  Name: string
  /**
   * <p>使用 JSON 字符串表示的配置信息</p><p>调用此接口前，需要先调用DescribeCompanyDirectoryConfig获取完整的配置，然后对里面需要更新的配置进行修改，请求的时候必须传完整配置，否则可能导致配置缺失出现错误。如果是脱敏的信息，保持原样的脱敏格式提交，如果和脱敏格式不一致，会认为是新的配置值更新原有配置</p>
   */
  Config: string
  /**
   * <p>是否开启定时同步</p>
   */
  SyncEnable: boolean
  /**
   * <p>定时同步的策略，枚举值：支持每4小时（4hours）/每日定时（daily）/每周定时（weekly）</p>
   */
  SyncPolicy: string
  /**
   * <p>JSON 字符串，针对不同类型的同步策略，提取对应不同的值</p>
   */
  SyncPolicyParams: string
  /**
   * <p>是否同步创建认证源</p>
   */
  CreateAuthConfig: boolean
  /**
   * <p>是否在登录页展示</p>
   */
  DisplayOnLoginPage: boolean
  /**
   * <p>企业目录 ID</p>
   */
  Id?: number
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>名称多语言</p>
   */
  NameI18n?: Array<I18nString>
}

/**
 * ModifyBusinessResource请求参数结构体
 */
export interface ModifyBusinessResourceRequest {
  /**
   * <p>业务资源所在的模块id，没有资源模块先创建资源模块(只支持32位)</p>
   */
  AreaId: number
  /**
   * <p>业务资源优先级 1-65535(只支持32位)</p>
   */
  Levels: number
  /**
   * <p>业务资源协议类型,3：所有,2：UDP，1：TCP(只支持32位)</p>
   */
  Protocol: number
  /**
   * <p>业务资源地址(ip、域名、ip段)</p>
   */
  ServiceAddress: string
  /**
   * <p>修改业务资源的id(只支持32位)</p>
   */
  ServiceId: number
  /**
   * <p>业务资源名称，同一个资源模块下面不可重复</p>
   */
  ServiceName: string
  /**
   * <p>业务资源端口 all,1-65535</p>
   */
  ServicePort: string
  /**
   * <p>业务资源类型:ip,domain,ip_section，对应ip、域名、ip段</p>
   */
  ServiceType: string
  /**
   * <p>连通性检查测试间隔数值，最小为1，默认1(只支持32位)</p>
   */
  ConnectivityCheckInterval?: number
  /**
   * <p>连通性检查测试间隔单位 minutes/hours/days，默认hours</p>
   */
  ConnectivityCheckIntervalUnit?: string
  /**
   * <p>连通性检查开关，0-关闭 1-开启，默认1(只支持32位)</p>
   */
  ConnectivityCheckSwitch?: number
  /**
   * <p>资源描述</p>
   */
  Description?: string
  /**
   * <p>是否走代理,该参数不传，默认为0, 2：内外网直连，1：内网直连， 0：不启用代理配置(只支持32位)</p>
   */
  DirectConn?: number
  /**
   * <p>资源网络类型：1-内网资源 2-外网资源，默认1</p>
   */
  ServiceNetwork?: number
  /**
   * <p>URL审计证书ID列表，多个用分号分隔</p>
   */
  URLAuditId?: string
  /**
   * <p>URL审计开关：0-关闭 1-开启，默认0</p>
   */
  URLAuditState?: number
  /**
   * <p>URL审计路径，多个用分号分隔</p>
   */
  URLPath?: string
  /**
   * <p>是否启用L3网络：1-不启用 2-启用，默认1</p>
   */
  WireGuardTunnel?: number
}

/**
 * 业务响应数据
 */
export interface DescribeAccountVirtualGroupsPageData {
  /**
   * <p>分页公共对象</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
  /**
   * <p>列表账户虚拟组分页数据集</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeAccountVirtualGroupsData>
}

/**
 * 自动划分规则数据
 */
export interface ComplexRule {
  /**
   * 简单规则表达式
   */
  SimpleRules?: Array<SimpleRule>
  /**
   * 表达式间逻辑关系
   */
  Relation?: string
}

/**
 * DescribeDeviceHardwareInfoList返回参数结构体
 */
export interface DescribeDeviceHardwareInfoListResponse {
  /**
   * <p>分页的data数据</p>
   */
  Data?: DescribeDeviceHardwareInfoListRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceGrantedAccounts请求参数结构体
 */
export interface DescribeResourceGrantedAccountsRequest {
  /**
   * 账户组Id(只支持32位)
   */
  ResourceId?: number
}

/**
 * 终端硬件信息列表Item数据
 */
export interface DescribeDeviceHardwareInfoItem {
  /**
   * <p>设备ID</p>
   */
  Id?: number
  /**
   * <p>设备唯一标识符</p>
   */
  Mid?: string
  /**
   * <p>OS平台 0 Windows 1 Linux 2 macOS 4 Android 5 iOS</p>
   */
  OsType?: number
  /**
   * <p>终端名</p>
   */
  Name?: string
  /**
   * <p>终端用户名</p>
   */
  UserName?: string
  /**
   * <p>授权状态（ 4未授权 5已授权）</p>
   */
  Status?: number
  /**
   * <p>设备所属分组ID</p>
   */
  GroupId?: number
  /**
   * <p>设备所属分组名</p>
   */
  GroupName?: string
  /**
   * <p>设备所属分组路径</p>
   */
  GroupNamePath?: string
  /**
   * <p>最近登录账户的姓名</p>
   */
  AccountName?: string
  /**
   * <p>出口IP</p>
   */
  Ip?: string
  /**
   * <p>MAC地址</p>
   */
  MacAddr?: string
  /**
   * <p>CPU品牌型号</p>
   */
  Cpu?: string
  /**
   * <p>内存信息</p>
   */
  Memory?: string
  /**
   * <p>硬盘信息</p>
   */
  HardDiskSize?: string
  /**
   * <p>显示器品牌型号</p>
   */
  Monitor?: string
  /**
   * <p>终端备注名</p>
   */
  RemarkName?: string
  /**
   * <p>BiosUUID（启动盘标识符）</p>
   */
  BiosUuid?: string
  /**
   * <p>多网卡数据</p>
   */
  NetworkCards?: Array<DeviceNetworkCardBrief>
  /**
   * <p>多显卡数据</p>
   */
  VideoCards?: Array<DeviceVideoCardBrief>
  /**
   * <p>主板型号</p>
   */
  MainBoard?: string
  /**
   * <p>主板序列号</p>
   */
  BaseBoardSn?: string
  /**
   * <p>主板制造商</p>
   */
  BaseBoardManufacturer?: string
  /**
   * <p>声卡</p>
   */
  AudioCard?: string
}

/**
 * DescribeResourceGrantedAccountGroups请求参数结构体
 */
export interface DescribeResourceGrantedAccountGroupsRequest {
  /**
   * 资源或资源组Id;
   */
  ResourceId: number
}

/**
 * 条件
 */
export interface RulePayloadItem {
  /**
   * <p>条件字段名，须为该接口条件字段声明中已注册的 Key；与 Option、Value 组成叶子条件，Groups 为空时生效，未注册会返回字段未注册错误</p>
   */
  FieldKey?: string
  /**
   * <p>条件操作符。通用取值：eq、neq、like、nlike、ilike（包含文本，不区分大小写）、nilike、gt、lt、egt、elt、any（数组列）；like/ilike 按字面子串匹配，% 与 _ 会转义。具体字段可用操作符以该接口条件字段声明的子集为准，未声明的操作符会被拒绝</p>
   */
  Option?: string
  /**
   * <p>条件值列表，同一条件多个值之间按 OR 连接（等价 IN 语义）；为空时该条件被跳过；模糊匹配时自动包裹 % 并转义通配符</p>
   */
  Value?: Array<string>
  /**
   * <p>嵌套条件组，递归引用本结构；非空时本节点为分组节点，组内条件由本节点的 RelateOption 连接，叶子节点传空数组</p>
   */
  Groups?: Array<RulePayloadItem>
  /**
   * <p>组内条件关系操作符，取值 and 或 or，用于当前节点下多个子条件（含嵌套组）的连接；子条件多于 1 个时必须显式指定</p>
   */
  RelateOption?: string
  /**
   * <p>条件值类型，取值 string、int、float、bool、json；用于条件值的校验与转换</p>
   */
  ValueType?: string
}

/**
 * 终端详情响应对象集合
 */
export interface DescribeDeviceDetailListData {
  /**
   * <p>账号名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * <p>计算机名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComputerName?: string
  /**
   * <p>名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>用户组IdPath</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupIdPath?: string
  /**
   * <p>用户组id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupId?: number
  /**
   * <p>终端组名path</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupNamePath?: string
  /**
   * <p>Ip地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip?: string
  /**
   * <p>用户组名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupName?: string
  /**
   * <p>终端组IdPath</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupIdPath?: string
  /**
   * <p>唯一标识Mid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mid?: string
  /**
   * <p>IOA账号名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoaUserName?: string
  /**
   * <p>所在分组Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupId?: number
  /**
   * <p>所在分组Name</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * <p>Mac地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mac?: string
  /**
   * <p>软件版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * <p>用户组名Path</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupNamePath?: string
  /**
   * <p>列表Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
}

/**
 * DeleteAccountGroup请求参数结构体
 */
export interface DeleteAccountGroupRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * <p>分组或者目录id(只支持32位)</p>
   */
  AccountGroupId?: number
}

/**
 * I18nString 国际化字符串（对齐云API平台已注册数据结构 ID:131745，用途：入参/出参） 使用方式：通常以 repeated I18nString 数组承载多语言，一条元素装一种语言。 出参示例：[{"Lang":"zh-CN","Value":"策略名"},{"Lang":"en-US","Value":"Policy Name"}] 入参约定：客户端至少提供 zh-CN 一条；后端建议在业务层调用 i18n.MustZhCn 校验。
 */
export interface I18nString {
  /**
   * <p>语言枚举</p><p>枚举值：</p><ul><li>zh-CN： 简体中文</li><li>en-US： 英文</li></ul>
   */
  Lang?: string
  /**
   * <p>这是一段业务字符串</p>
   */
  Value?: string
}

/**
 * DescribeDevices返回参数结构体
 */
export interface DescribeDevicesResponse {
  /**
   * <p>分页的data数据</p>
   */
  Data?: DescribeDevicesPageRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 聚合软件-已安装终端列表
 */
export interface DescribeAggrSoftDeviceListData {
  /**
   * 分页公共对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  AggrSoftDeviceList?: Array<AggrSoftDeviceRow>
}

/**
 * 列表账户虚拟组分页数据集
 */
export interface DescribeAccountVirtualGroupsData {
  /**
   * <p>id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>分组id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupId?: number
  /**
   * <p>账户虚拟组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>源类型，手动、自动(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceType?: number
  /**
   * <p>扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * <p>用户总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserTotal?: number
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Itime?: string
  /**
   * <p>最后更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Utime?: string
}

/**
 * UnbindVirtualAccounts返回参数结构体
 */
export interface UnbindVirtualAccountsResponse {
  /**
   * <p>业务响应数据</p>
   */
  Data?: UnbindVirtualAccountData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GrantResourcesByVirtualGroups请求参数结构体
 */
export interface GrantResourcesByVirtualGroupsRequest {
  /**
   *
   */
  Operations: Array<GrantResourceOperationByVirtualGroups>
}

/**
 * 取消绑定账户虚拟组响应数据
 */
export interface UnbindVirtualAccountData {
  /**
   * <p>解绑失败明细（含失败原因）</p>
   */
  FailItems?: Array<BindVirtualAccountResultData>
  /**
   * <p>解绑成功明细（含幂等场景：本就未绑定的账号也归入成功）</p>
   */
  SuccessItems?: Array<BindVirtualAccountResultData>
}

/**
 * 账号分组信息
 */
export interface DescribeAccountGroupsData {
  /**
   * <p>账号分组名全路径，点分格式</p>
   */
  NamePath?: string
  /**
   * <p>账号分组ID全路径，数组格式</p>
   */
  IdPathArr?: Array<number | bigint>
  /**
   * <p>扩展信息</p>
   */
  ExtraInfo?: string
  /**
   * <p>最后更新时间</p>
   */
  Utime?: string
  /**
   * <p>父分组ID</p>
   */
  ParentId?: number
  /**
   * <p>源账号组织ID。使用第三方导入用户源时，记录该分组在源组织架构下的分组ID</p>
   */
  OrgId?: string
  /**
   * <p>分组名称</p>
   */
  Name?: string
  /**
   * <p>分组ID</p>
   */
  Id?: number
  /**
   * <p>分组描述</p>
   */
  Description?: string
  /**
   * <p>同步数据源</p>
   */
  Source?: number
  /**
   * <p>账号分组ID全路径，点分格式</p>
   */
  IdPath?: string
  /**
   * <p>创建时间</p>
   */
  Itime?: string
  /**
   * <p>父源账号组织ID。使用第三方导入用户源时，记录该分组在源组织架构下的分组ID</p>
   */
  ParentOrgId?: string
  /**
   * <p>导入类型</p>
   */
  ImportType?: string
  /**
   * <p>miniIAM id</p>
   */
  MiniIamId?: string
  /**
   * <p>该分组下含子组的所有用户总数</p>
   */
  UserTotal?: number
  /**
   * <p>是否叶子节点</p>
   */
  IsLeaf?: boolean
  /**
   * <p>是否该账户的直接权限</p>
   */
  ReadOnly?: boolean
  /**
   * <p>最新一次同步任务的结果</p>
   */
  LatestSyncResult?: string
  /**
   * <p>最新一次同步任务的结束时间</p>
   */
  LatestSyncTime?: string
  /**
   * <p>分组名称数组</p>
   */
  NamePathArr?: Array<string>
}

/**
 * 数据
 */
export interface DeliveryStrategyData {
  /**
   * <p>数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeliveryStrategyItem
}

/**
 * ModifyDeliveryStrategy返回参数结构体
 */
export interface ModifyDeliveryStrategyResponse {
  /**
   * <p>策略返回内容</p>
   */
  Data?: ModifyDeliveryStrategyData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccountGroups请求参数结构体
 */
export interface DescribeAccountGroupsRequest {
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
  /**
   * （仅SaaS版本适用）搜索范围：0-仅当前分组的直接子组，1-当前分组的所有子组。默认为0。
   */
  Deepin?: number
  /**
   * 查询条件

过滤参数
1、Name，string类型，按分组名过滤
是否必填：否
操作符: like

排序条件
1、Itime，string类型，按分组创建时间排序
是否必填：否
2、Utime，string类型，按分组更新时间排序
是否必填：否
   */
  Condition?: Condition
  /**
   * 父分组ID，获取该分组下的子组信息。默认查询全网根分组下子组信息。
   */
  ParentId?: number
}

/**
 * DescribeResourceGrantedVirtualGroups返回参数结构体
 */
export interface DescribeResourceGrantedVirtualGroupsResponse {
  /**
   * 查询的数据集合
   */
  Data?: DescribeResourceGrantedVirtualGroupsData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceVirtualGroups返回参数结构体
 */
export interface DescribeDeviceVirtualGroupsResponse {
  /**
   * 查询终端自定义分组的Data数据
   */
  Data?: DescribeDeviceVirtualGroupsPageRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBusinessResource返回参数结构体
 */
export interface CreateBusinessResourceResponse {
  /**
   * <p>创建业务资源响应的数据</p>
   */
  Data?: CreateBusinessResourceData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 列表虚拟组的账户分页数据集合
 */
export interface DescribeVirtualAccountsData {
  /**
   * <p>Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>用户账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * <p>用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * <p>账户分组Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupId?: number
  /**
   * <p>账户组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * <p>账户 ID（只支持 32 位）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountId?: number
  /**
   * <p>账户源(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Source?: number
  /**
   * <p>状态(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>账户namepath</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NamePath?: string
  /**
   * <p>账户扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Itime?: string
  /**
   * <p>更新时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Utime?: string
  /**
   * <p>多OU组信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroups?: Array<DescribeAccountAccountGroupsData>
  /**
   * <p>绑定PC端数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PcBindNum?: number
  /**
   * <p>绑定移动端数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MobileBindNum?: number
}

/**
 * DescribeAggrSoftCategorySoftList请求参数结构体
 */
export interface DescribeAggrSoftCategorySoftListRequest {
  /**
   * 过滤条件、分页参数<li>Name - String - 过滤支持：是 - 操作符:eq,neq,like,ilike,nlike - 排序支持：是 - 按类别名称过滤或排序。</li><li>CorpName - String - 过滤支持：是 - 操作符:eq,neq,like,ilike,nlike - 排序支持：是 - 按CorpName过滤或排序。</li><li>Version - String - 过滤支持：否 - 操作符:eq,like - 排序支持：是 - 按版本排序。</li><li>InstalledDeviceCount - int - 过滤支持：否 - 操作符:eq,like - 排序支持：是 - 按安装设备数量排序。</li><li>GenuineRate - float - 过滤支持：否 - 操作符:eq,like - 排序支持：是 - 按正版率排序。</li><li>AuthNum - int - 过滤支持：否 - 操作符:eq,like - 排序支持：是 - 按授权数量排序。</li><li>CategoryNamePath - String - 过滤支持：否 - 操作符:eq,like - 排序支持：是 - 按类别路径名排序。</li>
   */
  Condition?: Condition
  /**
   * 操作系统类型（0: win，1：linux，2: mac，4：android，5：ios 默认值0）
   */
  OsType?: number
}

/**
 * 分页的具体数据对象
 */
export interface DeviceNetworkInfo {
  /**
   * 本地地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalAddr?: string
  /**
   * 本地端口
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalPort?: number
  /**
   * 进程id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessId?: number
  /**
   * 进程名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessName?: string
  /**
   * 协议
注意：此字段可能返回 null，表示取不到有效值。
   */
  Protocol?: string
  /**
   * 远程地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoteAddr?: string
  /**
   * 远程端口
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemotePort?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: number
}

/**
 * DescribeAccountVirtualGroups请求参数结构体
 */
export interface DescribeAccountVirtualGroupsRequest {
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
  /**
   * <p>过滤条件、分页参数</p><li>Name - String - 是否必填：否 - 操作符: eq,like  - 排序支持：否- 按账号虚拟组名称过滤。</li>
   */
  Condition?: Condition
  /**
   * <p>顶层目录分组ID，表示要查询哪个目录下的虚拟组</p>
   */
  AccountGroupId?: number
}

/**
 * CreateDeviceVirtualGroup请求参数结构体
 */
export interface CreateDeviceVirtualGroupRequest {
  /**
   * 必填，终端自定义分组名
   */
  DeviceVirtualGroupName: string
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 详情
   */
  Description?: string
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
  /**
   * 分组类型（0:手动分组；非0为自动划分分组；具体枚举值为：1:自动每小时划分分组、2:自动每天划分分组、3:自定义时间划分分组； 默认值0）(只支持32位)
   */
  TimeType?: number
  /**
   * 选填，TimeType=3时的自动划分时间，其他情况为0（单位min）(只支持32位)
   */
  AutoMinute?: number
  /**
   * 选填，手动分组不填，自动划分分组的划分规则数据
   */
  AutoRules?: ComplexRule
}

/**
 * 获取账号列表响应的单个对象
 */
export interface DescribeLocalAccountsData {
  /**
   * <p>uid，数据库中唯一</p>
   */
  Id?: number
  /**
   * <p>账号，登录账号</p>
   */
  UserId?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>账号id，同Id字段</p>
   */
  AccountId?: number
  /**
   * <p>账号所在的分组id</p>
   */
  GroupId?: number
  /**
   * <p>账号所在的分组名称</p>
   */
  GroupName?: string
  /**
   * <p>账号所在的分组名称路径，用英文.分割</p>
   */
  NamePath?: string
  /**
   * <p>账号来源,0表示本地账号(只支持32位)</p>
   */
  Source?: number
  /**
   * <p>账号状态,0禁用，1启用(只支持32位)</p>
   */
  Status?: number
  /**
   * <p>账号的创建时间</p>
   */
  Itime?: string
  /**
   * <p>账号的最后更新时间</p>
   */
  Utime?: string
  /**
   * <p>账号的扩展信息，包含邮箱、手机号、身份证、职位等信息</p>
   */
  ExtraInfo?: string
  /**
   * <p>用户风险等级，枚举：none, low, middle, high</p>
   */
  RiskLevel?: string
  /**
   * <p>所属组</p>
   */
  AccountGroups?: Array<DescribeLocalAccountAccountGroupsData>
  /**
   * <p>绑定手机端设备数</p>
   */
  MobileBindNum?: number
  /**
   * <p>绑定Pc端设备数</p>
   */
  PcBindNum?: number
  /**
   * <p>账号在线状态 1：在线 2：离线</p>
   */
  OnlineStatus?: number
  /**
   * <p>账号活跃状态 1：活跃 2：非活跃</p>
   */
  ActiveStatus?: number
  /**
   * <p>账号登录时间</p>
   */
  LoginTime?: string
  /**
   * <p>账号登出时间</p>
   */
  LogoutTime?: string
}

/**
 * CreateDeviceTask请求参数结构体
 */
export interface CreateDeviceTaskRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 终端id
   */
  Mid?: string
}

/**
 * 业务响应数据
 */
export interface DeviceDetail {
  /**
   * <p>设备ID</p>
   */
  Id?: number
  /**
   * <p>设备唯一标识码，在ioa中每个设备有唯一标识码</p>
   */
  Mid?: string
  /**
   * <p>终端名（设备名）</p>
   */
  Name?: string
  /**
   * <p>设备所在分组ID</p>
   */
  GroupId?: number
  /**
   * <p>OS平台，0：Windows 、1： Linux、 2：macOS 、4： Android、 5: iOS。默认是0</p>
   */
  OsType?: number
  /**
   * <p>设备IP地址（出口IP）</p>
   */
  Ip?: string
  /**
   * <p>在线状态，2：在线、0或者1:离线</p>
   */
  OnlineStatus?: number
  /**
   * <p>客户端版本号-大整数</p>
   */
  Version?: string
  /**
   * <p>客户端版本号-点分字符串</p>
   */
  StrVersion?: string
  /**
   * <p>首次在线时间</p>
   */
  Itime?: string
  /**
   * <p>最后一次在线时间</p>
   */
  ConnActiveTime?: string
  /**
   * <p>设备是否加锁 ，1：锁定 0或者2：未锁定。</p>
   */
  Locked?: number
  /**
   * <p>设备本地IP列表, 包括IP</p>
   */
  LocalIpList?: string
  /**
   * <p>宿主机id（需要宿主机也安装iOA才能显示）</p>
   */
  HostId?: number
  /**
   * <p>设备所属分组名</p>
   */
  GroupName?: string
  /**
   * <p>设备所属分组路径</p>
   */
  GroupNamePath?: string
  /**
   * <p>未修复高危漏洞数(只支持32位)</p>
   */
  CriticalVulListCount?: number
  /**
   * <p>操作系统名称</p>
   */
  Os?: string
  /**
   * <p>操作系统位数</p>
   */
  OsBits?: number
  /**
   * <p>操作系统版本</p>
   */
  OsVersion?: string
  /**
   * <p>操作系统语言</p>
   */
  OsLanguage?: string
  /**
   * <p>操作系统安装时间</p>
   */
  OsInstallDate?: string
  /**
   * <p>设备名，和Name相同</p>
   */
  ComputerName?: string
  /**
   * <p>登录域名</p>
   */
  DomainName?: string
  /**
   * <p>MAC地址</p>
   */
  MacAddr?: string
  /**
   * <p>漏洞数</p>
   */
  VulCount?: number
  /**
   * <p>病毒风险数</p>
   */
  RiskCount?: number
  /**
   * <p>病毒库版本</p>
   */
  VirusVer?: string
  /**
   * <p>漏洞库版本</p>
   */
  VulVersion?: string
  /**
   * <p>系统修复引擎版本</p>
   */
  SysRepVersion?: string
  /**
   * <p>高危补丁列表</p>
   */
  VulCriticalList?: Array<string>
  /**
   * <p>标签</p>
   */
  Tags?: string
  /**
   * <p>终端用户名</p>
   */
  UserName?: string
  /**
   * <p>防火墙状态，不等于0表示开启</p>
   */
  FirewallStatus?: number
  /**
   * <p>SN序列号</p>
   */
  SerialNum?: string
  /**
   * <p>设备管控策略版本</p>
   */
  DeviceStrategyVer?: string
  /**
   * <p>NGN策略版本</p>
   */
  NGNStrategyVer?: string
  /**
   * <p>最近登录账户的账号(账号系统用户账号)</p>
   */
  IOAUserName?: string
  /**
   * <p>设备管控新策略</p>
   */
  DeviceNewStrategyVer?: string
  /**
   * <p>NGN策略新版本</p>
   */
  NGNNewStrategyVer?: string
  /**
   * <p>宿主机名称（需要宿主机也安装iOA才能显示）</p>
   */
  HostName?: string
  /**
   * <p>信息登记数据</p>
   */
  Profiles?: Array<DeviceProfile>
  /**
   * <p>主板序列号</p>
   */
  BaseBoardSn?: string
  /**
   * <p>绑定账户名称</p>
   */
  AccountUsers?: string
  /**
   * <p>身份策略版本</p>
   */
  IdentityStrategyVer?: string
  /**
   * <p>身份策略新版本</p>
   */
  IdentityNewStrategyVer?: string
  /**
   * <p>最近登录账号部门</p>
   */
  AccountGroupName?: string
  /**
   * <p>最近登录账户的姓名(账号系统用户姓名)</p>
   */
  AccountName?: string
  /**
   * <p>账号组id</p>
   */
  AccountGroupId?: number
  /**
   * <p>活跃状态 ，1： 活跃、 0： 不活跃</p>
   */
  ActiveStatus?: number
  /**
   * <p>最新登录时间</p>
   */
  LatestLoginTime?: string
  /**
   * <p>是否开启录屏权限，仅macOS， 0： 未开启 、1： 开启</p>
   */
  ScreenRecordingPermission?: number
  /**
   * <p>是否开启磁盘访问权限，仅macOS， 0： 未开启、 1： 开启</p>
   */
  DiskAccessPermission?: number
  /**
   * <p>安装状态（私有化：0: 已安装 1: 已卸载 ）（SaaS及一体化：0: 未知 1: 已安装 2: 已卸载）</p>
   */
  InstallationStatus?: number
  /**
   * <p>终端备注名</p>
   */
  RemarkName?: string
  /**
   * <p>BiosUUID（启动盘标识符）</p>
   */
  BiosUuid?: string
}

/**
 * DescribeAggrSoftDeviceList请求参数结构体
 */
export interface DescribeAggrSoftDeviceListRequest {
  /**
   * 过滤条件
   */
  Condition?: Condition
  /**
   * 软件名
   */
  Name?: string
  /**
   * 0:win 2:mac
   */
  OsType?: number
  /**
   * 分组ID
   */
  GroupId?: number
  /**
   * 分组类型 1-终端分组 2-组织架构(账号分组) 3/4-虚拟分组
   */
  GroupType?: number
}

/**
 * DeleteAccountGroup返回参数结构体
 */
export interface DeleteAccountGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSoftCensusListByDevice请求参数结构体
 */
export interface DescribeSoftCensusListByDeviceRequest {
  /**
   * 必填，终端分组ID
   */
  GroupId: number
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios  ）；默认值0
   */
  OsType?: number
  /**
   * 过滤条件、分页参数   <li>Name - String - 是否必填：否 - 操作符: eq,like,ilike  - 排序支持：否 - 备注：字段含义，终端名。</li> 	<li>UserName - String - 是否必填：否 - 操作符: eq,like,ilike  - 排序支持：否 - 备注：字段含义，终端用户名。</li> 	<li>IoaUserName - String - 是否必填：否 - 操作符: eq,like,ilike  - 排序支持：否 - 备注：字段含义，最近登录账号。</li> 	<li>Ip - String - 是否必填：否 - 操作符: eq,like,ilike  - 排序支持：否 - 备注：字段含义，IP地址。</li> 	<li>MacAddr - String - 是否必填：否 - 操作符: eq,like,ilike  - 排序支持：否 - 备注：字段含义，MAC地址。</li>
   */
  Condition?: Condition
}

/**
 * GrantedAccountItem
 */
export interface GrantedAccountItem {
  /**
   * 账户Id
   */
  AccountId?: number
  /**
   * 用户UserId
   */
  UserId?: string
  /**
   * 用户名称
   */
  UserName?: string
  /**
   * 所属分组Id
   */
  GroupId?: number
  /**
   * 分组路劲GroupIdPathArray
   */
  GroupIdPathArray?: Array<number | bigint>
  /**
   * 所属分组NamePathArray
   */
  GroupNamePathArray?: Array<string>
  /**
   * 目录id
   */
  MenuId?: number
  /**
   * 过期时间
   */
  ExpireTime?: number
  /**
   * 关联id
   */
  RelationId?: number
}

/**
 * 账号分组授权信息
 */
export interface DescribeResourceGrantedAccountGroupsData {
  /**
   * <p>授权信息</p>
   */
  Items?: Array<GrantedAccountGroupItem>
}

/**
 * DescribeResourceGrantedAccounts返回参数结构体
 */
export interface DescribeResourceGrantedAccountsResponse {
  /**
   * 查询的数据集合
   */
  Data?: DescribeResourceGrantedAccountsData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceGrantedAccountGroups返回参数结构体
 */
export interface DescribeResourceGrantedAccountGroupsResponse {
  /**
   * 查询的数据集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeResourceGrantedAccountGroupsData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建/编辑企业目录配置之后返回结果数据
 */
export interface DirectoryConfigResultData {
  /**
   * <p>企业目录 ID</p>
   */
  Id?: number
  /**
   * <p>企业目录名称</p>
   */
  Name?: string
  /**
   * <p>身份源配置 ID</p>
   */
  IdentifySourceId?: string
  /**
   * <p>是否同步创建了认证配置</p>
   */
  CreateAuthConfig?: boolean
  /**
   * <p>认证源配置 ID</p>
   */
  AuthSourceId?: string
  /**
   * <p>认证配置 ID</p>
   */
  AuthConfigId?: number
  /**
   * <p>认证策略 ID</p>
   */
  AuthPolicyId?: number
  /**
   * <p>认证支持的平台, PC 或 Mobile</p>
   */
  AuthSupportPlatforms?: Array<string>
  /**
   * <p>认证方式，授权认证/扫码认证 等</p>
   */
  AuthMethods?: Array<string>
  /**
   * <p>名称多语言支持</p>
   */
  NameI18n?: Array<I18nString>
}

/**
 * DescribeProfileFieldsMenu请求参数结构体
 */
export interface DescribeProfileFieldsMenuRequest {
  /**
   * <p>查找自动填写字段</p>
   */
  OnlyRule: boolean
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
}

/**
 * BindBusinessResourceConnectorGroup返回参数结构体
 */
export interface BindBusinessResourceConnectorGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLocalAccounts请求参数结构体
 */
export interface DescribeLocalAccountsRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 查询条件：过滤或排序
1、UserName，string类型，姓名
是否必填：否
过滤支持：是，支持eq、like、ilike
排序支持：否
2、UserId，string类型，账户
是否必填：否
过滤支持：是，支持eq、like、ilike
排序支持：否
3、Phone，string类型，手机号
是否必填：否
过滤支持：是，支持eq、like、ilike
排序支持：否
4、Email，string类型，邮箱
是否必填：否
过滤支持：是，支持eq、like、ilike
排序支持：否
   */
  Condition?: Condition
  /**
   * 获取账号的分组ID，不传默认获取全网根账号组
   */
  AccountGroupId?: number
  /**
   * 是否仅展示当前目录下用户 1： 递归显示 2：仅显示当前目录下用户
   */
  ShowFlag?: number
}

/**
 * CreateDeviceTask返回参数结构体
 */
export interface CreateDeviceTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCompanyDirectoryConfig请求参数结构体
 */
export interface CreateCompanyDirectoryConfigRequest {
  /**
   * <p>企业目录类型</p>
   */
  Type: string
  /**
   * <p>企业目录名</p>
   */
  Name: string
  /**
   * <p>配置是通过 SM2 加密再 Hex 之后的数据</p>
   */
  Config: string
  /**
   * <p>是否开启定时同步</p>
   */
  SyncEnable: boolean
  /**
   * <p>定时同步的策略，枚举值：支持每4小时（4hours）/每日定时（daily）/每周定时（weekly）</p>
   */
  SyncPolicy: string
  /**
   * <p>JSON 字符串，针对不同类型的同步策略，提取对应不同的值</p>
   */
  SyncPolicyParams: string
  /**
   * <p>是否同步创建认证源</p>
   */
  CreateAuthConfig: boolean
  /**
   * <p>是否在登录页展示</p>
   */
  DisplayOnLoginPage: boolean
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>使用场景：API 创建，快速上手，普通配置等</p>
   */
  Scene?: string
  /**
   * <p>名称多语言</p>
   */
  NameI18n?: Array<I18nString>
}

/**
 * GrantResourcesByAccountGroups请求参数结构体
 */
export interface GrantResourcesByAccountGroupsRequest {
  /**
   *
   */
  Operations: Array<GrantResourceOperationByAccountGroups>
}

/**
 * 获取账号列表响应的分页对象
 */
export interface DescribeLocalAccountsPage {
  /**
   * 公共分页对象
   */
  Page?: Paging
  /**
   * 获取账号列表响应的单个对象
   */
  Items?: Array<DescribeLocalAccountsData>
}

/**
 * 业务响应数据
 */
export interface DescribeSoftwareInformationPageData {
  /**
   * 软件详情响应对象集合
   */
  Items?: Array<SoftwareInformationData>
  /**
   * 分页公共对象
   */
  Page?: Paging
}

/**
 * 多项选择数据
 */
export interface OptionsItem {
  /**
   * <p>中文值</p>
   */
  ValueCh?: string
  /**
   * <p>英文值</p>
   */
  ValueEn?: string
  /**
   * <p>每一项的Key值</p>
   */
  OptionKey?: number
}

/**
 * ModifyDeviceTrustStatus返回参数结构体
 */
export interface ModifyDeviceTrustStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDLPFileDetectionTask请求参数结构体
 */
export interface CreateDLPFileDetectionTaskRequest {
  /**
   * 文件下载链接，要求公网可访问，GET方式访问后为文件
   */
  Url: string
  /**
   * 文件名，带后缀
   */
  FileName: string
  /**
   *  文件md5，传入相同md5会直接使用之前缓存的结果。

> 请注意：不同文件使用相同md5送检，会命中缓存得到旧的检测结果
   */
  FileMd5: string
  /**
   * 管理域实例ID，用于CAM管理域权限分配
   */
  DomainInstanceId?: string
  /**
   * 回调地址，暂时未使用
   */
  CallBackUrl?: string
}

/**
 * GrantedAccountItem
 */
export interface GrantedVirtualGroupItem {
  /**
   * 账户组Id
   */
  VirtualGroupId?: number
  /**
   * 分组名称
   */
  Name?: string
  /**
   * 描述信息
   */
  Description?: string
  /**
   * 目录id
   */
  AccountCount?: number
  /**
   * 过期时间
   */
  ExpireTime?: number
  /**
   * 关联id
   */
  RelationId?: number
}

/**
 * BindBusinessResourceConnectorGroup请求参数结构体
 */
export interface BindBusinessResourceConnectorGroupRequest {
  /**
   * <p>要绑定连接器的业务资源id，创建时候响应会返回，修改调用端自己获取传递</p>
   */
  ServiceId: number
  /**
   * <p>业务资源要绑定的连接器 ID，可通过查询连接器分组列表接口获取，或在控制台查看</p>
   */
  ConnectorGroupId: string
}

/**
 * 编辑的数据内容
 */
export interface DeliverServerItem {
  /**
   * <p>服务器id  (创建时忽略)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: number
  /**
   * <p>服务器名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>转发服务器地址类型 4:syslog, 2:kafka, 3:http(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>服务器描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>syslog服务器地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSyslogAddress?: string
  /**
   * <p>syslog协议类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSyslogProtocol?: string
  /**
   * <p>syslog协议端口(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetSyslogPort?: number
  /**
   * <p>syslog设备/Facility</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SyslogFacility?: string
  /**
   * <p>Kafka服务器地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetKafkaAddress?: string
  /**
   * <p>Kafka主题</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetKafkaTopic?: string
  /**
   * <p>Kafka版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaVersion?: string
  /**
   * <p>Kafka sasl用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaSaslUserName?: string
  /**
   * <p>Kafka sasl密码</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaSaslPassword?: string
  /**
   * <p>http服务器地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetHttpUrl?: string
  /**
   * <p>http服务超时时间(只支持32位)</p><p>单位：毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TargetHttpTimeout?: number
  /**
   * <p>连接器分组ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectorGroupId?: string
  /**
   * <p>连接器分组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectorGroupName?: string
  /**
   * <p>KAFKA是否启用SSL</p>
   */
  KafkaSSLEnable?: boolean
  /**
   * <p>跳过证书检查</p>
   */
  SSLSkipVerify?: boolean
}

/**
 * 资源集
 */
export interface DeleteResourceData {
  /**
   * 资源类型 ,1:资源 2:资源组(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceType: number
  /**
   * 资源或资源组Id(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId: number
}

/**
 * Radius列表
 */
export interface NetDevRadiusInfo {
  /**
   * <p>名称</p>
   */
  Name?: string
  /**
   * <p>IP地址</p>
   */
  Ip?: string
  /**
   * <p>员工认证端口</p>
   */
  EmployeeAuthPort?: number
  /**
   * <p>员工计费端口</p>
   */
  EmployeeAccountingPort?: number
  /**
   * <p>访客认证端口</p>
   */
  GuestAuthPort?: number
  /**
   * <p>访客计费端口</p>
   */
  GuestAccountingPort?: number
  /**
   * <p>有线计费端口</p>
   */
  WiredAccountingPort?: number
  /**
   * <p>有线认证端口</p>
   */
  WiredAuthPort?: number
}

/**
 * ModifyDeliveryServer返回参数结构体
 */
export interface ModifyDeliveryServerResponse {
  /**
   * <p>转发服务器返回内容</p>
   */
  Data?: ModifyDeliveryServerData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 软件统计响应对象集合
 */
export interface DescribeSoftCensusListByDeviceData {
  /**
   * <p>终端用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserName?: string
  /**
   * <p>mac地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MacAddr?: string
  /**
   * <p>终端计算机名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>终端组路径名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupNamePath?: string
  /**
   * <p>IP地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip?: string
  /**
   * <p>唯一标识Mid</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mid?: string
  /**
   * <p>企业账户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoaUserName?: string
  /**
   * <p>终端分组Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupId?: number
  /**
   * <p>终端组名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupName?: string
  /**
   * <p>终端列表Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>软件数量(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SoftNum?: number
  /**
   * <p>盗版风险（1=风险;2=未知）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyRisk?: number
  /**
   * <p>终端备注名</p>
   */
  RemarkName?: string
}

/**
 * 终端安全信息
 */
export interface DescribeDeviceSecurityInfoData {
  /**
   * <p>防火墙状态</p><p>枚举值：</p><ul><li>0：未开启</li><li>1：已开启</li></ul>
   */
  FirewallStatus?: number
  /**
   * <p>实时防护状态</p><p>枚举值：</p><ul><li>0：未开启</li><li>1：部分开启</li><li>2：已开启</li><li>-1：未知</li></ul>
   */
  RealTimeProtectionStatus?: number
  /**
   * <p>系统修复引擎版本</p>
   */
  SysRepVersion?: string
  /**
   * <p>病毒库版本</p>
   */
  VirusVer?: string
  /**
   * <p>漏洞库版本</p>
   */
  VulVersion?: string
}

/**
 * 设备显卡简要信息
 */
export interface DeviceVideoCardBrief {
  /**
   * <p>显卡名称</p>
   */
  VideoCardName?: string
}

/**
 * UnbindVirtualAccounts请求参数结构体
 */
export interface UnbindVirtualAccountsRequest {
  /**
   * <p>Comment: 虚拟组id;Required:true</p>
   */
  VirtualGroupId: number
  /**
   * <p>Comment: 要取消绑定的账户Id集合，这里的Id指的是DescribeLocalAccountsData结构体里返回的Id;Required:true</p>
   */
  AccountIdList?: Array<number | bigint>
  /**
   * <p>Comment: 要取消绑定的账户(目录MenuId+登录账号UserId)集合，与AccountIdList二选一或并用，查不到的账号会被跳过;Required:false</p>
   */
  AccountUserList?: Array<AccountUserIdItem>
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
}

/**
 * DescribeVirtualAccounts请求参数结构体
 */
export interface DescribeVirtualAccountsRequest {
  /**
   * <p>账户虚拟组Id(只支持32位)</p>
   */
  VirtualGroupId: number
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
  /**
   * <p>过滤条件、分页参数</p><li>UserName - String - 是否必填：否 - 操作符: eq,like  - 排序支持：否- 按用户名称过滤。</li><li>UserId - String - 是否必填：否 - 操作符: eq,like  - 排序支持：否- 按用户账号过滤。</li><li>Phone - String - 是否必填：否 - 操作符: eq,like  - 排序支持：否- 按电话过滤。</li>
   */
  Condition?: Condition
}

/**
 * ModifyBusinessResource返回参数结构体
 */
export interface ModifyBusinessResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBusinessResource请求参数结构体
 */
export interface CreateBusinessResourceRequest {
  /**
   * <p>业务资源所在的模块id，没有资源模块先创建资源模块(只支持32位)</p>
   */
  AreaId: number
  /**
   * <p>业务资源优先级 1-65535(只支持32位)</p>
   */
  Levels: number
  /**
   * <p>业务资源协议类型, 1:UDP, 2:TCP, 3:所有协议(只支持32位)</p>
   */
  Protocol: number
  /**
   * <p>业务资源地址(ip、域名、ip段)</p>
   */
  ServiceAddress: string
  /**
   * <p>业务资源名称，同一个资源模块下面不可重复</p>
   */
  ServiceName: string
  /**
   * <p>业务资源端口 all,1-65535</p>
   */
  ServicePort: string
  /**
   * <p>业务资源类型:ip,domain,ip_section，对应ip、域名、ip段</p>
   */
  ServiceType: string
  /**
   * <p>连通性检查测试间隔数值，最小为1，默认1(只支持32位)</p>
   */
  ConnectivityCheckInterval?: number
  /**
   * <p>连通性检查测试间隔单位 minutes/hours/days，默认hours</p>
   */
  ConnectivityCheckIntervalUnit?: string
  /**
   * <p>连通性检查开关，0-关闭 1-开启，默认1(只支持32位)</p>
   */
  ConnectivityCheckSwitch?: number
  /**
   * <p>资源描述</p>
   */
  Description?: string
  /**
   * <p>是否走代理,该参数不传，默认为0, 2：内外网直连，1：内网直连， 0：不启用代理配置(只支持32位)</p>
   */
  DirectConn?: number
  /**
   * <p>证书Id</p>
   */
  SSLCertId?: string
  /**
   * <p>资源网络类型：1-内网资源 2-外网资源，默认1</p>
   */
  ServiceNetwork?: number
  /**
   * <p>URL审计证书ID列表，多个用分号分隔</p>
   */
  URLAuditId?: string
  /**
   * <p>URL审计开关：0-关闭 1-开启，默认0</p><p>枚举值：</p><ul><li>0： 关闭</li><li>1： 开启</li></ul>
   */
  URLAuditState?: number
  /**
   * <p>URL审计路径，多个用分号分隔</p>
   */
  URLPath?: string
  /**
   * <p>是否启用L3网络：1-不启用 2-启用，默认1</p>
   */
  WireGuardTunnel?: number
}

/**
 * DescribeDeviceInfo请求参数结构体
 */
export interface DescribeDeviceInfoRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 终端id
   */
  Mid?: string
  /**
   * 查询类型  process_list network_list service_list
   */
  Type?: string
}

/**
 * DeleteBusinessResource返回参数结构体
 */
export interface DeleteBusinessResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExportSoftwareInformationList返回参数结构体
 */
export interface ExportSoftwareInformationListResponse {
  /**
   * 业务响应数据
   */
  Data?: ExportSoftwareDownloadUrlRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建业务资源响应的数据
 */
export interface CreateBusinessResourceData {
  /**
   * 创建成功的业务资源数据id
   */
  ServiceId?: number
}

/**
 * DescribePublicEncryptKey返回参数结构体
 */
export interface DescribePublicEncryptKeyResponse {
  /**
   * 获取公钥加密的key数据
   */
  Data?: DescribePublicEncryptKeyData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GrantResourcesByAccounts请求参数结构体
 */
export interface GrantResourcesByAccountsRequest {
  /**
   *
   */
  Operations: Array<GrantResourceOperationByAccounts>
}

/**
 * 查询文件检测结果响应数据
 */
export interface DescribeDLPFileDetectTaskResult {
  /**
   * 提交任务时的文件md5
   */
  FileMd5?: string
  /**
   * 提交任务时的文件名
   */
  FileName?: string
  /**
   * 检测执行状态：0未执行 1等待执行 2执行中 3执行失败 4执行完成
   */
  Status?: number
  /**
   * <p>FileAbstract:文件摘要<br>    FileAttr:文件属性<br>    FileCategory:命中分级分类 array<br>    FileContent:命中信息json(array)<br>                RuleId:规则Id<br>                RuleName:规则名称<br>                RuleLevel:规则等级<br>                Hits：命中词库内容<br>                    LibraryId：词库Id<br>                    LibraryType:词库类型<br>                    LibraryName:词库名称<br>                    Attribute: 命中属性 doc.Content文件内容|doc.FileSize文件大小|doc.Name文件名|doc.Type文件类型<br>                    String  待匹配内容<br>                    Content 命中内容<br>                HitsTotal 规则命中次数<br>    FileMd5 文件MD5<br>    FileName 文件名<br>    FileSize 文件大小<br>    FileType 文件后缀<br>    FileTypeName 文件类型名称<br>    FinalDataLevel 命中最高等级<br>    NodeId 节点唯一Id<br>    NodeIp 节点IP<br>    NodeName 节点名称<br>    OperateTime 文件操作时间<br>    Url 文件下载Url</p>
   */
  DetectResult?: string
  /**
   * 检测执行状态描述
   */
  Message?: string
}

/**
 * 查询文件检测结果响应数据
 */
export interface DescribeDLPFileDetectResultData {
  /**
   * 提交任务时的文件md5
   */
  FileMd5?: string
  /**
   * 提交任务时的文件名
   */
  FileName?: string
  /**
   * 状态：等待检测->正在检测->检测失败/检测成功。或任务不存在
   */
  Status?: string
  /**
   * 文件检测结果，json字符串。包含文件基本信息如type，path，md5以及命中的信息。其中State为检测状态，0为待解析文件，1为检测中，2为检测完成；FileAbstract为命中的上下文摘要信息，HitRuleid是命中的规则唯一ID，HitRuleCategoryId是规则分类唯一id，HitLevel是文件的等级，HitRuleDesc是规则的名称，HitContent是具体命中的规则以及词库信息，以及命中的内容。EngineConfigVersion是当前词库版本号
   */
  DetectResult?: string
}

/**
 * DescribeDeviceVirtualGroups请求参数结构体
 */
export interface DescribeDeviceVirtualGroupsRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 滤条件、分页参数 <li>Name - String - 是否必填：否 - 操作符: like  - 排序支持：否- 按终端自定义分组过滤。</li> <li>DeviceVirtualGroupName - String - 是否必填：否 - 操作符: like  - 排序支持：否- 按终端自定义分组过滤。</li>
   */
  Condition?: Condition
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
  /**
   * 非必填，自定义分组ids
   */
  VirtualGroupIds?: Array<number | bigint>
}

/**
 * DescribeDeviceChildGroups请求参数结构体
 */
export interface DescribeDeviceChildGroupsRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 过滤条件参数（字段含义请参考接口返回值）
- Name, 类型String，支持操作：【like，ilike】，支持排序




分页参数
- PageNum 从1开始，小于等于0时使用默认参数
- PageSize 最大值5000，最好不超过100
   */
  Condition?: Condition
  /**
   * 父分组id，默认0：表示获取全网终端分组
   */
  ParentId?: number
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
}

/**
 * 按版本聚合后的软件列表
 */
export interface AggrCategorySoftDetailRow {
  /**
   * <p>软件列表行序号（从 0 开始递增）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: number
  /**
   * <p>软件名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>盗版风险</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyRisk?: number
  /**
   * <p>系统平台</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OsType?: number
  /**
   * <p>企业名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CorpName?: string
  /**
   * <p>安装设备数量(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstalledDeviceNum?: number
  /**
   * <p>盗版安装设备数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyInstalledDeviceNum?: number
  /**
   * <p>已安装用户数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstalledUserNum?: number
  /**
   * <p>盗版软件用户数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyInstalledUserNum?: number
  /**
   * <p>授权总数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthNum?: number
  /**
   * <p>正版率</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GenuineRate?: number
  /**
   * <p>有新版本可升级的设备数量</p>
   */
  UpgradableDeviceNum?: number
  /**
   * <p>有新版本可升级的设备数量（下线废弃）</p>
   */
  UpgradeDeviceNum?: number
}

/**
 * DescribeDeviceInfo返回参数结构体
 */
export interface DescribeDeviceInfoResponse {
  /**
   * 业务响应数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeDeviceInfoRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 业务响应数据
 */
export interface CreatePrivilegeCodeRspData {
  /**
   * 特权码数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Code?: string
}

/**
 * profile开关配置
 */
export interface ProfileTips {
  /**
   * 配置id
   */
  Id?: number
  /**
   * 各开关值(json)
   */
  Value?: string
}

/**
 * 业务资源列表数据对象集合
 */
export interface DescribeBusinessResourceData {
  /**
   * <p>业务资源id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceId?: number
  /**
   * <p>业务资源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceName?: string
  /**
   * <p>资源类型:ip,domain,ip_section，对应ip，域名，ip段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceType?: string
  /**
   * <p>业务资源地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceAddress?: string
  /**
   * <p>业务资源端口 all,1-65535</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServicePort?: string
  /**
   * <p>业务资源创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>业务资源最后修改时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>说明字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Remark?: string
  /**
   * <p>资源模块ID(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaId?: number
  /**
   * <p>零信任网关id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartGateIds?: Array<number | bigint>
  /**
   * <p>业务资源协议类型,3：所有,2：UDP，1：TCP(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Protocol?: number
  /**
   * <p>业务资源等级(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Levels?: number
  /**
   * <p>零信任网关名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartGateNames?: string
  /**
   * <p>网关连通性(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DirectConn?: number
  /**
   * <p>网关连通性状态(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetectState?: number
  /**
   * <p>网关连通性信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetectInfo?: string
  /**
   * <p>网关连通性创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetectTime?: string
  /**
   * <p>绑定的连接器组Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectorGroupId?: string
  /**
   * <p>绑定的连接器组的名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnectorGroupName?: string
  /**
   * <p>资源连通性可达最后的检测时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReachableTime?: string
  /**
   * <p>资源连通性可达状态,0：未检测，1：未连通，2：已连通</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReachableState?: number
  /**
   * <p>访问类型:0-NGN 1-web(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessType?: number
  /**
   * <p>web资源-后端协议</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackendScheme?: string
  /**
   * <p>web资源-后端路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackendPath?: string
  /**
   * <p>web资源-前端协议</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrontScheme?: string
  /**
   * <p>web资源-前端host</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrontHost?: string
  /**
   * <p>web资源-前端host(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrontPort?: number
  /**
   * <p>web资源-前端路径 默认&quot;/&quot;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrontPath?: string
  /**
   * <p>web资源-是否禁用外网访问：0-可通过外网访问 1-不能通过外网访问(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisableFront?: number
  /**
   * <p>web资源-租户自定义域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomDomain?: string
  /**
   * <p>web资源-自定义host</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomHost?: string
  /**
   * <p>web资源-Cname状态(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CnameStatus?: number
  /**
   * <p>web资源-关联证书ID(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CertificateId?: number
  /**
   * <p>web资源类型：0-应用 1-API(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebGwResourceType?: number
  /**
   * <p>web资源-如果选择API类型资源，则需要配置密钥(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  APISecretId?: number
  /**
   * <p>所属资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaName?: string
  /**
   * <p>web资源-前端协议是HTTPS类型，需要配置证书</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SSLCertId?: string
  /**
   * <p>web资源-是否启用依赖地址：0-不启用 1-启用(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableDependentAddr?: number
  /**
   * <p>web资源-依赖地址的后端服务器地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DependentAddr?: string
  /**
   * <p>web免鉴权：1-鉴权 2-免鉴权</p>
   */
  WebGwNoAuth?: number
  /**
   * <p>通道类型</p><p>枚举值：</p><ul><li>vpc： vpc类型</li><li>native： 专线类型</li></ul><p>默认值：native</p>
   */
  ConnectorGroupType?: string
  /**
   * <p>域名后缀</p>
   */
  DomainSuffix?: string
  /**
   * <p>连通性检查开关，0-关闭 1-开启，默认1(只支持32位)</p>
   */
  ConnectivityCheckSwitch?: number
  /**
   * <p>连通性检查测试间隔数值，最小为1，默认1(只支持32位)</p>
   */
  ConnectivityCheckInterval?: number
  /**
   * <p>连通性检查测试间隔单位 minutes/hours/days，默认hours</p>
   */
  ConnectivityCheckIntervalUnit?: string
  /**
   * <p>URL审计开关：0-关闭 1-开启，默认0</p>
   */
  URLAuditState?: number
  /**
   * <p>URL审计证书ID列表，多个用分号分隔</p>
   */
  URLAuditId?: string
  /**
   * <p>URL审计路径，多个用分号分隔</p>
   */
  URLPath?: string
  /**
   * <p>检测方式：0-未检测 1-主动 2-流量</p>
   */
  ReachableType?: number
  /**
   * <p>API密钥名称</p>
   */
  APISecretName?: string
  /**
   * <p>API密钥Key</p>
   */
  APISecretKey?: string
  /**
   * <p>是否为敏感资源：0-否 1-是</p>
   */
  EnableSensitiveRes?: number
  /**
   * <p>用户接入IP限制开关：0-不启用 1-启用</p>
   */
  EnableIPPolicy?: number
  /**
   * <p>IP分组属性：0-白名单 1-黑名单</p>
   */
  IPPolicyAttr?: number
  /**
   * <p>IP分组ID列表</p>
   */
  IPPolicyIds?: Array<number | bigint>
  /**
   * <p>IP分组名称（分号分隔）</p>
   */
  IPPolicyNames?: string
  /**
   * <p>访问浏览器规则开关：0-不启用 1-启用</p>
   */
  EnableUserAgent?: number
  /**
   * <p>浏览器规则属性：0-白名单 1-黑名单</p>
   */
  UserAgentAttr?: number
  /**
   * <p>浏览器规则ID列表</p>
   */
  UserAgentIds?: Array<string>
  /**
   * <p>浏览器规则名称（分号分隔）</p>
   */
  UserAgentNames?: string
}

/**
 * 账户分组详情响应数据
 */
export interface DescribeAccountGroupsPageResp {
  /**
   * <p>账户分组响应对象集合</p>
   */
  Items?: Array<DescribeAccountGroupsData>
  /**
   * 分页公共对象
   */
  Page?: Paging
}

/**
 * 获取网络设备列表响应返回数据
 */
export interface DescribeINacNetDeviceListData {
  /**
   * <p>总数</p>
   */
  Count?: number
  /**
   * <p>网络设备列表</p>
   */
  NetDeviceList?: Array<NetDeviceDetail>
  /**
   * <p>Radius列表</p>
   */
  RadiusList?: Array<NetDevRadiusInfo>
}

/**
 * DescribeINacNetDeviceList请求参数结构体
 */
export interface DescribeINacNetDeviceListRequest {
  /**
   * <p>分页查询条件</p>
   */
  Condition?: Condition
}

/**
 * DescribeDeviceSecurityInfo请求参数结构体
 */
export interface DescribeDeviceSecurityInfoRequest {
  /**
   * <p>设备唯一标识符</p>
   */
  Mid: string
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
}

/**
 * DescribeDLPEdgeNodes返回参数结构体
 */
export interface DescribeDLPEdgeNodesResponse {
  /**
   * 业务响应数据
   */
  Data?: DescribeDLPEdgeNodesPageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeliveryStrategy返回参数结构体
 */
export interface DescribeDeliveryStrategyResponse {
  /**
   * <p>数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeliveryStrategyData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceGrantedVirtualGroups请求参数结构体
 */
export interface DescribeResourceGrantedVirtualGroupsRequest {
  /**
   * 资源ID
   */
  ResourceId?: number
  /**
   * 资源类型
   */
  ResourceType?: number
}

/**
 * FilterGroups 条件过滤组
 */
export interface FilterGroup {
  /**
   * Filters 条件过滤
   */
  Filters?: Array<Filter>
}

/**
 * DescribeBusinessResources请求参数结构体
 */
export interface DescribeBusinessResourcesRequest {
  /**
   * <p>滤条件、分页参数。分页内容不传，默认获取第1页，10条数据<br>排序条件</p><li>CreateTime - string - 是否必填：否 - 排序支持：是 - 按业务资源创建时间排序。</li><li>Levels - int - 是否必填：否 - 排序支持：是 - 按业务资源优先级排序。</li><li>ReachableState - int - 是否必填：否 - 排序支持：是 - 按业务资源连通性排序(私有化版本不支持)。</li>
   */
  Condition?: Condition
  /**
   * <p>资源模块Id</p>
   */
  AreaId?: number
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>搜索关键字</p>
   */
  Keywords?: string
  /**
   * <p>获取业务资源列表的开始时间，时间格式：2006-01-02</p>
   */
  StartTime?: string
  /**
   * <p>获取业务资源列表的结束时间，时间格式：2006-01-02</p>
   */
  EndTime?: string
  /**
   * <p>资源类型</p>
   */
  AccessType?: string
  /**
   * <p>web资源前端地址</p>
   */
  FrontAddr?: string
}

/**
 * ExportDeviceDownloadTask返回参数结构体
 */
export interface ExportDeviceDownloadTaskResponse {
  /**
   * 业务响应数据
   */
  Data?: DeviceDownloadTask
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSoftwareInformation请求参数结构体
 */
export interface DescribeSoftwareInformationRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * <p>终端唯一标识Mid</p>
   */
  Mid?: string
  /**
   * <p>过滤条件、分页参数</p><li>Name - String - 过滤支持：是 - 操作符:eq,like - 排序支持：是 。</li>
   */
  Condition?: Condition
  /**
   * <p>0:win 2:mac</p>
   */
  OsType?: number
}

/**
 * 业务响应数据
 */
export interface DescribeAggrSoftCategorySoftListData {
  /**
   * 分页公共对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
  /**
   * 总数(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 行数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  AggrSoftCategorySoftList?: Array<AggrCategorySoftDetailRow>
}

/**
 * 授权操作
 */
export interface GrantResourceOperationByAccounts {
  /**
   * 操作类型: 1-增加授权 2-删除授权;
   */
  OperationType: number
  /**
   * 资源或资源组Id
   */
  ResourceId: number
  /**
   * 资源类型 ,1:资源 2:资源组
   */
  ResourceType: number
  /**
   * 过期时间,时间戳(秒)
   */
  ExpireTime: number
  /**
   * 账号userid
   */
  AccountUserId: string
  /**
   * 账号目录ID
   */
  MenuId: number
}

/**
 * 业务响应数据
 */
export interface DescribeDLPEdgeNodesPageData {
  /**
   * 分页信息
   */
  Page?: Paging
  /**
   * 节点列表
   */
  Items?: Array<DescribeDLPEdgeNodesRspItem>
}

/**
 * 多OU组信息
 */
export interface DescribeAccountAccountGroupsData {
  /**
   * <p>组Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupId?: number
  /**
   * <p>组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupName?: string
  /**
   * <p>主组标识(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MasterFlag?: number
  /**
   * <p>组路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupNamePaths?: Array<string>
  /**
   * <p>组路径Id(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccountGroupPathIds?: Array<number | bigint>
}

/**
 * 条件筛选
 */
export interface RulePayload {
  /**
   * 条件组
注意：此字段可能返回 null，表示取不到有效值。
   */
  Groups?: Array<RulePayloadItem>
  /**
   * 条件关系 or/and
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelateOption?: string
}

/**
 * DescribeDeliveryStrategy请求参数结构体
 */
export interface DescribeDeliveryStrategyRequest {
  /**
   * <p>转发策略id</p>
   */
  ID?: number
}

/**
 * DescribeDLPFileDetectTaskResult返回参数结构体
 */
export interface DescribeDLPFileDetectTaskResultResponse {
  /**
   * 文件鉴定任务结果数据。详情查看具体数据结构
   */
  Data?: DescribeDLPFileDetectTaskResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDLPFileDetectTask返回参数结构体
 */
export interface CreateDLPFileDetectTaskResponse {
  /**
   * 创建文件鉴定任务数据
   */
  Data?: CreateDLPFileDetectTaskData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文件鉴定任务分页数据
 */
export interface CreateDLPFileDetectTaskData {
  /**
   * 任务请求唯一Id
   */
  TaskRequestId?: Array<string>
}

/**
 * 绑定虚拟组结果明细项
 */
export interface BindVirtualAccountResultData {
  /**
   * <p>账号Id（通过AccountIdList传入时回显）</p>
   */
  AccountId?: number
  /**
   * <p>目录ID（通过AccountUserList传入时回显，否则为0）</p>
   */
  MenuId?: number
  /**
   * <p>失败原因，仅失败项有值：ACCOUNT_NOT_FOUND / ACCOUNT_NOT_IN_GROUP / DB_ERROR</p>
   */
  Reason?: string
  /**
   * <p>登录账号（通过AccountUserList传入时回显，否则为空）</p>
   */
  UserId?: string
}

/**
 * DescribeINacNetDeviceList返回参数结构体
 */
export interface DescribeINacNetDeviceListResponse {
  /**
   * <p>返回数据</p>
   */
  Data?: DescribeINacNetDeviceListData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDLPEdgeNodes请求参数结构体
 */
export interface DescribeDLPEdgeNodesRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 过滤条件、分页参数<li>EdgeNodeName - string - 是否必填：否 - 操作符: ilike  - 排序支持：否- 按节点名称过滤。</li>
   */
  Condition?: Condition
}

/**
 * DescribeAccountVirtualGroups返回参数结构体
 */
export interface DescribeAccountVirtualGroupsResponse {
  /**
   * <p>业务响应数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeAccountVirtualGroupsPageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeliveryServer返回参数结构体
 */
export interface DescribeDeliveryServerResponse {
  /**
   * <p>数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DeliverServerItem
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GrantResourcesByAccounts返回参数结构体
 */
export interface GrantResourcesByAccountsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 软件详情响应对象集合
 */
export interface SoftwareInformationData {
  /**
   * 软件名称
   */
  Name?: string
  /**
   * 安装时间
   */
  InstallDate?: string
  /**
   * 软件列表id(只支持32位)
   */
  SoftwareId?: number
  /**
   * 唯一标识Mid
   */
  Mid?: string
  /**
   * 软件版本
   */
  Version?: string
  /**
   * 公司名
   */
  CorpName?: string
  /**
   * 列表Id(只支持32位)
   */
  Id?: number
  /**
   * 盗版风险（0:未支持，1:风险，2:未发现，3:未开启）
   */
  PiracyRisk?: number
  /**
   * 设备id
   */
  DeviceId?: number
  /**
   * 平台类型
   */
  OsType?: number
}

/**
 * DescribeBusinessResources返回参数结构体
 */
export interface DescribeBusinessResourcesResponse {
  /**
   * <p>业务资源分页返回对象</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeBusinessResourcePageRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 业务资源分页返回对象
 */
export interface DescribeBusinessResourcePageRsp {
  /**
   * 分页公共对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
  /**
   * 业务资源列表数据对象集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeBusinessResourceData>
}

/**
 * DeleteDeliveryStrategy请求参数结构体
 */
export interface DeleteDeliveryStrategyRequest {
  /**
   * <p>转发策略id</p>
   */
  ID?: number
}

/**
 * DescribeAggrSoftDetail请求参数结构体
 */
export interface DescribeAggrSoftDetailRequest {
  /**
   * 软件名称
   */
  Name?: string
  /**
   * 操作系统
   */
  OsType?: number
}

/**
 * 响应返回的data
 */
export interface CreateDeviceVirtualGroupRspData {
  /**
   * 返回的自定义分组id
   */
  Id?: number
}

/**
 * DescribeDLPEdgeNodeGroups请求参数结构体
 */
export interface DescribeDLPEdgeNodeGroupsRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 过滤条件
   */
  Condition?: Condition
}

/**
 * DescribeVirtualDevices返回参数结构体
 */
export interface DescribeVirtualDevicesResponse {
  /**
   * 返回的具体Data数据
   */
  Data?: DescribeVirtualDevicesPageRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceGrantedAccountsData
 */
export interface DescribeResourceGrantedAccountsData {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>授权信息</p>
   */
  Items?: Array<GrantedAccountItem>
}

/**
 * 资源对象
 */
export interface DescribeAccountResourcesItems {
  /**
   * 资源组id(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaId?: number
  /**
   * 描述
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 资源类型(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceType?: number
  /**
   * 资源id(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: number
  /**
   * 一般同id字段相同(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  FromSourceId?: number
  /**
   * 是否继承过来的资源
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInherited?: boolean
  /**
   * 资源过期时间(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: number
  /**
   * 账户组的namepath
注意：此字段可能返回 null，表示取不到有效值。
   */
  NamePath?: string
  /**
   * 访问类型:0-NGN 1-web(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessType?: number
  /**
   * 资源名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceName?: string
  /**
   * 继承开关状态(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInheritedSwitch?: number
  /**
   * 关系id(只支持32位)
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>所属资源组名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaName?: string
}

/**
 * CreateDLPFileDetectTask请求参数结构体
 */
export interface CreateDLPFileDetectTaskRequest {
  /**
   * 文件下载Url
   */
  DownloadUrl: string
  /**
   * 文件名
   */
  FileName: string
  /**
   * 文件Md5
   */
  FileMd5: string
  /**
   * 负载类型  1 从GroupId中选一节点 鉴定  2使用所有SelectNodeIds节点鉴定
   */
  BalanceType: number
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 选中节点唯一Id列表,BalanceType=2时必填
   */
  SelectNodeIds?: Array<string>
  /**
   * 节点组唯一Id,BalanceType=1时必填
   */
  GroupId?: string
}

/**
 * DescribeDLPFileDetectResult请求参数结构体
 */
export interface DescribeDLPFileDetectResultRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * <p>查询ID，即提交送检任务接口（CreateDLPFileDetectionTask）返回的任务ID（DLPFileDetectionTaskID）</p>
   */
  QueryID?: string
}

/**
 * ExportDeviceDownloadTask请求参数结构体
 */
export interface ExportDeviceDownloadTaskRequest {
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 分组id
   */
  GroupId?: number
  /**
   *  在线状态 2 在线 0，1 离线
   */
  OnlineStatus?: number
  /**
   * 导出顺序，接口返回的数据字段
   */
  ExportOrder?: string
  /**
   *  导出类型， 0：终端树；7:硬件信息列表导出；
   */
  ExportType?: number
  /**
   * 过滤条件。同DescribeDevices接口
   */
  Condition?: Condition
}

/**
 * 登记信息数据
 */
export interface ProfileFieldItem {
  /**
   * <p>键值id</p>
   */
  Id?: number
  /**
   * <p>排序key(只支持32位)</p>
   */
  Key?: number
  /**
   * <p>名称</p>
   */
  Title?: string
  /**
   * <p>输入类型(只支持32位)</p>
   */
  Type?: number
  /**
   * <p>是否必选(只支持32位)</p>
   */
  IsMust?: number
  /**
   * <p>是否显示(只支持32位)</p>
   */
  IsShow?: number
  /**
   * <p>是否自定义(只支持32位)</p>
   */
  IsCustom?: number
  /**
   * <p>下一个选项key(只支持32位)</p>
   */
  NextOptionKey?: number
  /**
   * <p>选项数据</p>
   */
  Options?: string
  /**
   * <p>是否覆盖(只支持32位)</p>
   */
  IsReplace?: number
  /**
   * <p>是否可以修改分组</p>
   */
  GroupEditable?: boolean
  /**
   * <p>是否有规则</p>
   */
  HasRules?: boolean
  /**
   * <p>规则id</p>
   */
  RuleId?: number
  /**
   * <p>名称-英文</p>
   */
  TitleEn?: string
  /**
   * <p>选项数据-英文</p>
   */
  OptionsEn?: string
  /**
   * <p>选项数据(包含中英文)</p>
   */
  OptionsItem?: Array<OptionsItem>
}

/**
 * CreateDeviceVirtualGroup返回参数结构体
 */
export interface CreateDeviceVirtualGroupResponse {
  /**
   * 响应返回的data
   */
  Data?: CreateDeviceVirtualGroupRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提交送检任务相应数据
 */
export interface CreateDLPFileDetectionTaskData {
  /**
   * 提交任务生成的id，也即requestID。用于后续查询
   */
  DLPFileDetectionTaskID?: string
}

/**
 * 查询返回终端自定义分组的Data数据
 */
export interface DescribeDeviceVirtualGroupsPageRsp {
  /**
   * 分页公共对象
   */
  Page?: Paging
  /**
   * 终端自定义分组列表数据
   */
  Items?: Array<DeviceVirtualDeviceGroupsDetail>
}

/**
 * CreateCompanyDirectoryConfig返回参数结构体
 */
export interface CreateCompanyDirectoryConfigResponse {
  /**
   * <p>创建企业目录配置的结果</p>
   */
  Data?: DirectoryConfigResultData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyINacNetDevConfig请求参数结构体
 */
export interface ModifyINacNetDevConfigRequest {
  /**
   * <p>设备ID</p>
   */
  Id?: number
  /**
   * <p>设备名称</p>
   */
  Name?: string
  /**
   * <p>IP地址</p>
   */
  Ip?: string
  /**
   * <p>MAC地址</p>
   */
  Mac?: string
  /**
   * <p>CoA端口</p>
   */
  CoAPort?: number
  /**
   * <p>开启能力类型（1:访客wifi, 2:员工wifi, 3:有线）</p>
   */
  UseType?: Array<number | bigint>
  /**
   * <p>认证地址</p>
   */
  AuthAddress?: string
  /**
   * <p>用户名字段</p>
   */
  UsernameField?: string
  /**
   * <p>密码字段</p>
   */
  PasswordField?: string
  /**
   * <p>品牌</p>
   */
  Brand?: string
  /**
   * <p>自定义字段</p>
   */
  CustomField?: string
}

/**
 * 聚合软件的已安装终端列表中的一行数据
 */
export interface AggrSoftDeviceRow {
  /**
   * <p>终端名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeviceName?: string
  /**
   * <p>最近登录账号</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastLoginAccount?: string
  /**
   * <p>终端用户名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeviceUserName?: string
  /**
   * <p>软件版本</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * <p>是否盗版</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyRisk?: number
  /**
   * <p>盗版原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyReason?: string
  /**
   * <p>安装时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstallTime?: string
  /**
   * <p>用户目录</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserPath?: string
  /**
   * <p>所在分组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroup?: string
  /**
   * <p>IP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IP?: string
  /**
   * <p>MAC</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MAC?: string
  /**
   * <p>使用时长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UseTime?: number
  /**
   * <p>设备ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeviceId?: number
  /**
   * <p>软件全名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FullSoftName?: string
  /**
   * <p>数据ID（唯一）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>该终端此款软件可升级到的目标版本号</p>
   */
  NewVersion?: string
  /**
   * <p>该软件对应运营配置的可升级id</p>
   */
  UpgradeSoftId?: number
  /**
   * <p>终端备注名</p>
   */
  RemarkName?: string
  /**
   * <p>软件id</p>
   */
  SoftwareId?: number
  /**
   * <p>0:win 2:mac</p>
   */
  OsType?: number
  /**
   * <p>所有权</p>
   */
  AssetType?: string
}

/**
 * 账户标识项(目录MenuId+登录账号UserId)，用于以(菜单目录、登录账号)代替账号Id标识账户
 */
export interface AccountUserIdItem {
  /**
   * <p>Comment: 账号所在目录ID(MenuId)，与accounts表menu_id一致，用于同一登录账号在不同目录下去重;Required:true</p>
   */
  MenuId?: number
  /**
   * <p>Comment: 登录账号(UserId)，对应DescribeLocalAccount -&gt; UserId;Required:true</p>
   */
  UserId?: string
}

/**
 * DeleteDeviceVirtualGroup返回参数结构体
 */
export interface DeleteDeviceVirtualGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 软件版本与安装数量
 */
export interface SoftVersionAndNum {
  /**
   * 软件版本
注意：此字段可能返回 null，表示取不到有效值。
   */
  Version?: string
  /**
   * 安装数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Num?: number
}

/**
 * 企业目录的配置数据
 */
export interface DirectoryConfigData {
  /**
   * <p>企业目录 ID</p>
   */
  Id?: number
  /**
   * <p>目录对应身份源类型</p><p>枚举值：</p><ul><li>WeCom： 企业微信</li><li>Lark： 飞书</li><li>DingTalk： 钉钉</li><li>MicrosoftEntraID： 微软 AAD</li></ul>
   */
  Type?: string
  /**
   * <p>企业目录名称</p>
   */
  Name?: string
  /**
   * <p>使用 JSON 字符串表示的配置信息</p>
   */
  Config?: string
  /**
   * <p>是否开启了定时同步</p>
   */
  SyncEnable?: boolean
  /**
   * <p>定时同步的策略</p><p>枚举值：</p><ul><li>4hours： 按创建时间开始的每 4 小时</li><li>daily： 每日</li><li>weekly： 每周</li></ul>
   */
  SyncPolicy?: string
  /**
   * <p>JSON 字符串，针对不同类型的同步策略，提取对应不同的值</p>
   */
  SyncPolicyParams?: string
  /**
   * <p>是否配置了同步创建认证配置</p>
   */
  CreateAuthConfig?: boolean
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>对应 Config 的配置 ID</p>
   */
  SourceId?: string
  /**
   * <p>是否在登录页展示</p>
   */
  DisplayOnLoginPage?: boolean
  /**
   * <p>名称多语言</p>
   */
  NameI18n?: Array<I18nString>
}

/**
 * 业务响应数据
 */
export interface DescribeDeviceDetailListPageData {
  /**
   * 终端详情响应对象集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeDeviceDetailListData>
  /**
   * 分页公共对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
}

/**
 * BindVirtualAccounts返回参数结构体
 */
export interface BindVirtualAccountsResponse {
  /**
   * <p>业务响应数据</p>
   */
  Data?: BindVirtualAccountData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDeliveryServer请求参数结构体
 */
export interface ModifyDeliveryServerRequest {
  /**
   * <p>编辑的数据内容</p>
   */
  Data?: DeliverServerItem
}

/**
 * DescribeProfileFieldsMenu返回参数结构体
 */
export interface DescribeProfileFieldsMenuResponse {
  /**
   * <p>描述字段数据</p>
   */
  Data?: DescribeProfileFieldsRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSoftwareInformation返回参数结构体
 */
export interface DescribeSoftwareInformationResponse {
  /**
   * <p>业务响应数据</p>
   */
  Data?: DescribeSoftwareInformationPageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GrantResourcesByAccountGroups返回参数结构体
 */
export interface GrantResourcesByAccountGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyVirtualDeviceGroups返回参数结构体
 */
export interface ModifyVirtualDeviceGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeliveryServer请求参数结构体
 */
export interface DescribeDeliveryServerRequest {
  /**
   * <p>服务器id</p>
   */
  ID?: number
}

/**
 * DescribeLocalAccounts返回参数结构体
 */
export interface DescribeLocalAccountsResponse {
  /**
   * 获取账号列表响应的分页对象
   */
  Data?: DescribeLocalAccountsPage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回的具体Data数据
 */
export interface DescribeVirtualDevicesPageRsp {
  /**
   * 数据分页信息
   */
  Paging?: Paging
  /**
   * 设备列表
   */
  Items?: Array<DeviceDetail>
}

/**
 * 这是一个多接口的公共数据结构，用于接口根据条件进行过滤和分页。具体支持哪些过滤条件，参考具体使用该结构的接口字段描述
 */
export interface Condition {
  /**
   * Filters 条件过滤
   */
  Filters?: Array<Filter>
  /**
   * FilterGroups 条件过滤组
   */
  FilterGroups?: Array<FilterGroup>
  /**
   * Sort 排序字段
   */
  Sort?: Sort
  /**
   * PageSize 每页获取数(只支持32位)
   */
  PageSize?: number
  /**
   * PageNum 获取第几页(只支持32位)
   */
  PageNum?: number
  /**
   * 复杂查询规则条件查询项（支持任意层级AND/OR组合）
注意：此字段可能返回 null，表示取不到有效值。
   */
  RulePayload?: RulePayload
  /**
   * 规则模式：0-使用旧的FilterGroups，1-使用新的RulePayload
注意：此字段可能返回 null，表示取不到有效值。
   */
  RulePayloadMode?: number
}

/**
 * DescribeAccountGroups返回参数结构体
 */
export interface DescribeAccountGroupsResponse {
  /**
   * 账号分组详情响应数据
   */
  Data?: DescribeAccountGroupsPageResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 终端自定义分组列表数据
 */
export interface DeviceVirtualDeviceGroupsDetail {
  /**
   * <p>终端自定义分组id</p>
   */
  Id?: number
  /**
   * <p>自定义分组名称</p>
   */
  DeviceVirtualGroupName?: string
  /**
   * <p>设备数</p>
   */
  DeviceCount?: number
  /**
   * <p>系统类型（0: win，1：linux，2: mac，4：android，5：ios  ）</p>
   */
  OsType?: number
  /**
   * <p>创建时间</p>
   */
  Itime?: string
  /**
   * <p>更新时间</p>
   */
  Utime?: string
}

/**
 * 分页的data数据
 */
export interface DescribeDevicesPageRsp {
  /**
   * 数据分页信息
   */
  Paging?: Paging
  /**
   * 业务响应数据
   */
  Items?: Array<DeviceDetail>
}

/**
 * DescribeSoftCensusListByDevice返回参数结构体
 */
export interface DescribeSoftCensusListByDeviceResponse {
  /**
   * 业务响应数据
   */
  Data?: DescribeSoftCensusListByDevicePageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDeliveryStrategy请求参数结构体
 */
export interface ModifyDeliveryStrategyRequest {
  /**
   * <p>策略名称</p>
   */
  Name?: string
  /**
   * <p>转发日志类型列表 身份安全:&quot;040201000000&quot;,资源访问日志:&quot;040203000000&quot;,客户端操作日志:&quot;040202000000&quot;,终端安全日志:&quot;040205000000&quot;,终端管控日志:&quot;040206000000&quot;,终端合规日志:&quot;040207000000&quot;,license授权日志:&quot;040212000000&quot;</p>
   */
  LogTypes?: Array<string>
  /**
   * <p>转发方式 0:syslog, 2:kafka, 3:http(只支持32位)</p>
   */
  Type?: number
  /**
   * <p>转发服务器id(只支持32位)</p>
   */
  ConfigId?: number
  /**
   * <p>转发策略描述</p>
   */
  Description?: string
  /**
   * <p>是否开启</p>
   */
  Enabled?: boolean
  /**
   * <p>转发策略id 创建时传递 编辑时候无需传递(只支持32位)</p>
   */
  ID?: number
}

/**
 * 边缘节点信息
 */
export interface DescribeDLPEdgeNodesRspItem {
  /**
   * 自增id，数据库中唯一
   */
  Id?: number
  /**
   * 节点分组唯一id
   */
  GroupId?: string
  /**
   * 节点id
   */
  EdgeNodeId?: string
  /**
   * 节点名称
   */
  EdgeNodeName?: string
  /**
   * 是否活跃/连通
   */
  IsActive?: boolean
  /**
   * 节点分组名称
   */
  GroupName?: string
  /**
   * 节点IP
   */
  Ip?: string
  /**
   * 节点版本
   */
  Version?: string
  /**
   * 是否支持升级连接器
   */
  IsUpgradeEnable?: boolean
  /**
   * 升级状态: 0(升级中) , 1(升级失败) 或 2(升级成功)
   */
  UpgradeStatus?: number
  /**
   * 升级状态描述
   */
  UpgradeDescription?: string
  /**
   * 规则版本
   */
  RuleVersion?: string
}

/**
 * 绑定账户虚拟组响应数据
 */
export interface BindVirtualAccountData {
  /**
   * <p>绑定失败明细（含失败原因）</p>
   */
  FailItems?: Array<BindVirtualAccountResultData>
  /**
   * <p>绑定成功明细（含幂等场景：已存在绑定的账号也归入成功）</p>
   */
  SuccessItems?: Array<BindVirtualAccountResultData>
}

/**
 * DeleteDeviceVirtualGroup请求参数结构体
 */
export interface DeleteDeviceVirtualGroupRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 必填，终端自定义分组id
   */
  DeviceVirtualGroupId?: number
  /**
   * 必填，系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
}

/**
 * 节点分组信息
 */
export interface DescribeDLPEdgeNodeGroupsRspItem {
  /**
   * <p>自增id，数据库中唯一</p>
   */
  Id?: number
  /**
   * <p>节点分组名称</p>
   */
  GroupName?: string
  /**
   * <p>节点分组id</p>
   */
  GroupId?: string
  /**
   * <p>包含边缘节点数量</p>
   */
  EdgeCount?: number
  /**
   * <p>分组中英文</p>
   */
  GroupNameI18n?: Array<I18nString>
}

/**
 * DescribeDLPEdgeNodeGroups返回参数结构体
 */
export interface DescribeDLPEdgeNodeGroupsResponse {
  /**
   * 业务响应数据
   */
  Data?: DescribeDLPEdgeNodeGroupsRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Filters 条件过滤
 */
export interface Filter {
  /**
   * 过滤字段
   */
  Field?: string
  /**
   * 过滤方式： eq:等于,net:不等于,like,nlike,gt:大于,lt:小于,egt:大于等于,elt:小于等于。具体支持哪些过滤方式，结合具体接口字段描述来定
   */
  Operator?: string
  /**
   * 过滤条件
   */
  Values?: Array<string>
}

/**
 * GrantResourcesByVirtualGroups返回参数结构体
 */
export interface GrantResourcesByVirtualGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 网络设备列表
 */
export interface NetDeviceDetail {
  /**
   * <p>设备ID</p>
   */
  Id?: number
  /**
   * <p>设备名称</p>
   */
  Name?: string
  /**
   * <p>IP地址</p>
   */
  Ip?: string
  /**
   * <p>MAC地址</p>
   */
  Mac?: string
  /**
   * <p>CoA端口</p>
   */
  CoAPort?: number
  /**
   * <p>开启能力类型（1:访客wifi, 2:员工wifi, 3:有线）</p>
   */
  UseType?: Array<number | bigint>
  /**
   * <p>共享密钥</p>
   */
  Secret?: string
  /**
   * <p>认证地址</p>
   */
  AuthAddress?: string
  /**
   * <p>用户名字段</p>
   */
  UsernameField?: string
  /**
   * <p>密码字段</p>
   */
  PasswordField?: string
  /**
   * <p>品牌</p>
   */
  Brand?: string
  /**
   * <p>自定义字段</p>
   */
  CustomField?: string
}

/**
 * 数据
 */
export interface DeliveryStrategyItem {
  /**
   * <p>策略名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>转发方式 0:syslog, 2:kafka, 3:http(只支持32位)</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>转发日志类型列表 身份安全:&quot;040201000000&quot;,资源访问日志:&quot;040203000000&quot;,客户端操作日志:&quot;040202000000&quot;,终端安全日志:&quot;040205000000&quot;,终端管控日志:&quot;040206000000&quot;,终端合规日志:&quot;040207000000&quot;,license授权日志:&quot;040212000000&quot;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogTypes?: Array<string>
  /**
   * <p>转发配置服务器名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigName?: string
  /**
   * <p>策略描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>转发策略id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: number
  /**
   * <p>转发服务器id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigId?: number
}

/**
 * ModifyDeviceTrustStatus请求参数结构体
 */
export interface ModifyDeviceTrustStatusRequest {
  /**
   * <p>设备状态，1表示拉黑，0表示加白</p>
   */
  Status: number
  /**
   * <p>设备MID列表</p>
   */
  DeviceIDList?: Array<string>
  /**
   * <p>设备拉黑有效期，UnixTime, 单位是 ms,0表示永久有效，默认值是0</p>
   */
  BlackStatusDeadline?: number
  /**
   * <p>DescribeAccuserList返回的Id 列表</p>
   */
  IdList?: Array<number | bigint>
  /**
   * <p>默认值：0，根据id更新，1根据DeviceIDList</p>
   */
  UpdateFlags?: number
}

/**
 * DescribeDeviceSecurityInfo返回参数结构体
 */
export interface DescribeDeviceSecurityInfoResponse {
  /**
   * <p>终端安全信息</p>
   */
  Data?: DescribeDeviceSecurityInfoData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAggrSoftDeviceList返回参数结构体
 */
export interface DescribeAggrSoftDeviceListResponse {
  /**
   * 已安装终端列表
   */
  Data?: DescribeAggrSoftDeviceListData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRootAccountGroup返回参数结构体
 */
export interface DescribeRootAccountGroupResponse {
  /**
   * 账号根分组响应详情
   */
  Data?: GetAccountGroupData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDeliveryServer返回参数结构体
 */
export interface DeleteDeliveryServerResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDirectAccountGroupResources返回参数结构体
 */
export interface DescribeDirectAccountGroupResourcesResponse {
  /**
   * 查询的数据集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeAccountResourcesData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 简单规则表达式
 */
export interface SimpleRule {
  /**
   * 规则表达式
   */
  Expressions?: Array<RuleExpression>
  /**
   * 表达式间逻辑关系
   */
  Relation?: string
}

/**
 * 创建网络设备响应返回数据
 */
export interface CreateINacNetDevData {
  /**
   * <p>新建设备ID</p>
   */
  Id?: number
}

/**
 * DeleteBusinessResource请求参数结构体
 */
export interface DeleteBusinessResourceRequest {
  /**
   * <p>删除的业务资源id数组(只支持32位)</p>
   */
  ServiceId: Array<number | bigint>
}

/**
 * CreateINacNetDev请求参数结构体
 */
export interface CreateINacNetDevRequest {
  /**
   * <p>设备名称</p>
   */
  Name?: string
  /**
   * <p>品牌</p>
   */
  Brand?: string
  /**
   * <p>IP地址</p>
   */
  Ip?: string
  /**
   * <p>MAC地址</p>
   */
  Mac?: string
  /**
   * <p>CoA端口</p>
   */
  CoAPort?: number
  /**
   * <p>开启能力类型（1:访客wifi, 2:员工wifi, 3:有线）</p>
   */
  UseType?: Array<number | bigint>
  /**
   * <p>认证地址</p>
   */
  AuthAddress?: string
  /**
   * <p>用户名字段</p>
   */
  UsernameField?: string
  /**
   * <p>密码字段</p>
   */
  PasswordField?: string
  /**
   * <p>自定义字段</p>
   */
  CustomField?: string
}

/**
 * DescribeDLPFileDetectTaskResult请求参数结构体
 */
export interface DescribeDLPFileDetectTaskResultRequest {
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
  /**
   * 任务请求Id
   */
  TaskRequestId?: string
}

/**
 * DescribeDeviceDetailList请求参数结构体
 */
export interface DescribeDeviceDetailListRequest {
  /**
   * 系统类型(只支持32位)
   */
  OsType?: number
  /**
   * 终端分组id(只支持32位)
   */
  GroupId?: number
  /**
   * 过滤条件、分页参数
<li>Name - String - 过滤支持：是 - 操作符:eq,like - 排序支持：是 。</li>
   */
  Condition?: Condition
}

/**
 * 分页的具体数据对象
 */
export interface DeviceServiceInfo {
  /**
   * 命令行
注意：此字段可能返回 null，表示取不到有效值。
   */
  CmdLine?: string
  /**
   * 内存
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 进程id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessId?: number
  /**
   * 启动类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartType?: number
  /**
   * 状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: number
  /**
   * 启动用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
}

/**
 * 所属组
 */
export interface DescribeLocalAccountAccountGroupsData {
  /**
   * <p>组Id(只支持32位)</p>
   */
  AccountGroupId?: number
}

/**
 * ExportSoftwareInformationList请求参数结构体
 */
export interface ExportSoftwareInformationListRequest {
  /**
   * 终端唯一标识Mid
   */
  Mid?: string
  /**
   * 过滤条件、分页参数
<li>Name - String - 过滤支持：是 - 操作符:eq,like - 排序支持：是 。</li>
   */
  Condition?: Condition
  /**
   * 系统类型0:win 2:mac
   */
  OsType?: number
}

/**
 * 业务响应数据
 */
export interface DescribeDeviceInfoRspData {
  /**
   * 分页的具体数据对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: Array<DeviceProcessInfo>
  /**
   * 分页的具体数据对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  NetworkList?: Array<DeviceNetworkInfo>
  /**
   * 分页的具体数据对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServiceList?: Array<DeviceServiceInfo>
}

/**
 * 获取公钥加密的key数据
 */
export interface DescribePublicEncryptKeyData {
  /**
   * <p>返回公钥，base64编码后返回，使用需要base64解码</p>
   */
  PublicEncryptKey?: string
}

/**
 * ModifyVirtualDeviceGroups请求参数结构体
 */
export interface ModifyVirtualDeviceGroupsRequest {
  /**
   * 必填，操作的设备列表数据
   */
  DeviceList: Array<ModifyVirtualDeviceGroupsReqItem>
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
  /**
   * 添加到的终端自定义分组id。和DeviceVirtualGroupIds互斥，必填其一，优先使用本参数
   */
  DeviceVirtualGroupId?: number
  /**
   * 要添加的终端自定义分组id列表
   */
  DeviceVirtualGroupIds?: Array<number | bigint>
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
}

/**
 * 业务响应数据
 */
export interface DescribeVirtualAccountsPageData {
  /**
   * <p>分页公共对象</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
  /**
   * <p>列表虚拟组的账户分页数据集合</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeVirtualAccountsData>
}

/**
 * 账号分组详情响应数据
 */
export interface GetAccountGroupData {
  /**
   * <p>分组名称全路径，点分格式</p>
   */
  NamePath?: string
  /**
   * <p>分组ID全路径，数组格式</p>
   */
  IdPathArr?: Array<number | bigint>
  /**
   * <p>分组扩展信息</p>
   */
  ExtraInfo?: string
  /**
   * <p>最后更新时间</p>
   */
  Utime?: string
  /**
   * <p>当前分组的父分组ID</p>
   */
  ParentId?: number
  /**
   * <p>源账号组ID，该字段仅适用于第三方同步的组织架构，通过OrgId-Id构成源组织架构分组ID-现组织架构分组ID映射关系</p>
   */
  OrgId?: string
  /**
   * <p>分组名称</p>
   */
  Name?: string
  /**
   * <p>分组ID</p>
   */
  Id?: number
  /**
   * <p>分组描述</p>
   */
  Description?: string
  /**
   * <p>分组导入源(只支持32位)</p>
   */
  Source?: number
  /**
   * <p>分组ID全路径，点分格式</p>
   */
  IdPath?: string
  /**
   * <p>创建时间</p>
   */
  Itime?: string
  /**
   * <p>父源账号组ID，该字段仅适用于第三方同步的组织架构</p>
   */
  ParentOrgId?: string
  /**
   * <p>导入信息,json格式</p>
   */
  Import?: string
  /**
   * <p>是否开启导入架构</p>
   */
  ImportEnable?: boolean
  /**
   * <p>导入类型</p>
   */
  ImportType?: string
  /**
   * <p>miniIAMId，MiniIAM源才有</p>
   */
  MiniIamId?: string
}

/**
 * Sort 排序字段
 */
export interface Sort {
  /**
   * 排序字段
   */
  Field?: string
  /**
   * 排序方式
   */
  Order?: string
}

/**
 * CreateINacNetDev返回参数结构体
 */
export interface CreateINacNetDevResponse {
  /**
   * <p>返回数据</p>
   */
  Data?: CreateINacNetDevData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCompanyDirectoryConfig返回参数结构体
 */
export interface ModifyCompanyDirectoryConfigResponse {
  /**
   * <p>编辑企业目录配置的结果</p>
   */
  Data?: DirectoryConfigResultData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 业务响应数据
 */
export interface DescribeDLPEdgeNodeGroupsRspData {
  /**
   * 分组信息
   */
  Items?: Array<DescribeDLPEdgeNodeGroupsRspItem>
  /**
   * 分页信息
   */
  Page?: Paging
}

/**
 * DescribeDirectAccountGroupResources请求参数结构体
 */
export interface DescribeDirectAccountGroupResourcesRequest {
  /**
   * 账户组Id(只支持32位)
   */
  AccountGroupId: number
}

/**
 * 分页的具体数据对象
 */
export interface DeviceProcessInfo {
  /**
   * 命令行
注意：此字段可能返回 null，表示取不到有效值。
   */
  CmdLine?: string
  /**
   * 内存
注意：此字段可能返回 null，表示取不到有效值。
   */
  Memory?: string
  /**
   * 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * 进程id
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessId?: number
  /**
   * 启动用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
}

/**
 * 业务响应数据
 */
export interface ExportSoftwareDownloadUrlRspData {
  /**
   * 下载的url
注意：此字段可能返回 null，表示取不到有效值。
   */
  DownloadURL?: string
  /**
   * 超过一定时间走异步任务
   */
  TaskId?: number
}

/**
 * DescribeCompanyDirectoryConfig返回参数结构体
 */
export interface DescribeCompanyDirectoryConfigResponse {
  /**
   * <p>企业目录配置详情</p>
   */
  Data?: DirectoryConfigData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeResourceGrantedAccountsData
 */
export interface DescribeResourceGrantedVirtualGroupsData {
  /**
   * <p>授权信息</p>
   */
  Items?: Array<GrantedVirtualGroupItem>
}

/**
 * 规则表达式
 */
export interface RuleExpression {
  /**
   * 规则元数据
   */
  Items?: Array<RuleItem>
  /**
   * 关系
   */
  Relation?: string
}

/**
 * DescribeRootAccountGroup请求参数结构体
 */
export type DescribeRootAccountGroupRequest = null

/**
 * 查询设备组子分组详情响应结构
 */
export interface DescribeDeviceChildGroupsRspData {
  /**
   * 返回的数组列表
   */
  Items?: Array<DeviceGroupDetail>
}

/**
 * 业务响应数据
 */
export interface DeviceDownloadTask {
  /**
   * 同步数据下载的url
   */
  DownloadURL?: string
  /**
   * 异步任务id，需要根据id去任务中心下载
   */
  TaskId?: number
}

/**
 * DescribePublicEncryptKey请求参数结构体
 */
export type DescribePublicEncryptKeyRequest = null

/**
 * DeleteDeliveryServer请求参数结构体
 */
export interface DeleteDeliveryServerRequest {
  /**
   * <p>服务器id</p>
   */
  ID?: number
}

/**
 * 返回的数组列表
 */
export interface DeviceGroupDetail {
  /**
   * <p>设备组id</p>
   */
  Id?: number
  /**
   * <p>设备组名称</p>
   */
  Name?: string
  /**
   * <p>设备组描述</p>
   */
  Description?: string
  /**
   * <p>父节点id</p>
   */
  ParentId?: number
  /**
   * <p>基于id的节点路径</p>
   */
  IdPath?: string
  /**
   * <p>基于名称的节点路径</p>
   */
  NamePath?: string
  /**
   * <p>分组锁定状态</p>
   */
  Locked?: number
  /**
   * <p>系统类型（0: win，1：linux，2: mac，4：android，5：ios   ）</p>
   */
  OsType?: number
  /**
   * <p>排序</p>
   */
  Sort?: number
  /**
   * <p>是否自动调整</p>
   */
  FromAuto?: number
  /**
   * <p>子节点数量</p>
   */
  Count?: number
  /**
   * <p>图标</p>
   */
  Icon?: string
  /**
   * <p>是否有ip</p>
   */
  WithIp?: number
  /**
   * <p>是否有组ip</p>
   */
  HasIp?: boolean
  /**
   * <p>是否是叶子节点</p>
   */
  IsLeaf?: boolean
  /**
   * <p>是否只读</p>
   */
  ReadOnly?: boolean
  /**
   * <p>对应绑定的账号id</p>
   */
  BindAccount?: number
  /**
   * <p>绑定账号的用户名</p>
   */
  BindAccountName?: string
}

/**
 * DescribeCompanyDirectoryConfig请求参数结构体
 */
export interface DescribeCompanyDirectoryConfigRequest {
  /**
   * <p>企业目录 ID</p>
   */
  Id?: number
}

/**
 * 业务响应数据
 */
export interface DescribeSoftCensusListByDevicePageData {
  /**
   * 软件统计响应对象集合
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DescribeSoftCensusListByDeviceData>
  /**
   * 分页公共对象
注意：此字段可能返回 null，表示取不到有效值。
   */
  Page?: Paging
}

/**
 * DeleteAccountGroupResources返回参数结构体
 */
export interface DeleteAccountGroupResourcesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDevices请求参数结构体
 */
export interface DescribeDevicesRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * <p>过滤条件参数（字段含义请参考接口返回值）</p><ul><li>Mid, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Name, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Itime, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>UserName, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>MacAddr, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>UserId, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Ip, 类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Tags，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>LocalIpList，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>SerialNum，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Version，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>StrVersion，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>RtpStatus，类型String，支持操作：【eq，like，ilike】，<strong>不支持排序</strong></li><li>HostName，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>IoaUserName，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>GroupName，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>CriticalVulListCount，<strong>类型Int</strong>，支持操作：【eq】，<strong>不支持排序</strong></li><li>RiskCount，<strong>类型Int</strong>，支持操作：【eq】，<strong>不支持排序</strong></li><li>VulVersion，类型String，支持操作：【eq，like，ilike】，<strong>不支持排序</strong></li><li>Virusver，类型String，支持操作：【eq，like，ilike】，<strong>不支持排序</strong></li><li>SysRepver，类型String，支持操作：【eq，like，ilike】，<strong>不支持排序</strong></li><li>BaseBoardSn，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Os，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>ConnActiveTime，类型String，支持操作：【eq，like，ilike】，<strong>不支持排序</strong></li><li>FirewallStatus，<strong>类型Int</strong>，支持操作：【eq】，<strong>不支持排序</strong></li><li>DomainName，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>SysRepVersion，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>VirusVer，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Cpu，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>Memory，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>HardDiskSize，类型String，支持操作：【eq，like，ilike】，支持排序</li><li>AccountName，类型String，支持操作：【like.ilike】，支持排序</li><li>AccountGroupName，类型String，支持操作：【like.ilike】，支持排序</li><li>profile_{FieldId}，类型String，支持操作：【eq,like,ilike】，不支持排序，根据信息登记数据查询，其中{FieldId}为信息登记的id，可通过DescribeProfileFieldsMenu接口获取</li></ul><p>分页参数</p><ul><li>PageNum 从1开始，小于等于0时使用默认参数</li><li>PageSize 最大值5000，最好不超过100</li></ul>
   */
  Condition?: Condition
  /**
   * <p>【和GroupIds必须有一个填写】设备分组id（需要和OsType匹配），下面是私有化场景下默认id：<br>id-名称-操作系统<br>1    全网终端    Win<br>2    未分组终端    Win<br>30000000    服务器    Win<br>40000101    全网终端    Linux<br>40000102    未分组终端    Linux<br>40000103    服务器    Linux<br>40000201    全网终端    macOS<br>40000202    未分组终端    macOS<br>40000203    服务器    macOS<br>40000401    全网终端    Android<br>40000402    未分组终端    Android<br>40000501    全网终端    iOS<br>40000502    未分组终端    iOS</p><p>SaaS需要调用分组接口DescribeDeviceChildGroups获取对应分组id</p>
   */
  GroupId?: number
  /**
   * <p>系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)，需要和GroupId或者GroupIds匹配</p>
   */
  OsType?: number
  /**
   * <p>在线状态 （2表示在线，0或者1表示离线）</p>
   */
  OnlineStatus?: number
  /**
   * <p>过滤条件--兼容旧接口,参数同Condition</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>排序字段--兼容旧接口,参数同Condition</p>
   */
  Sort?: Sort
  /**
   * <p>获取第几页--兼容旧接口,参数同Condition</p>
   */
  PageNum?: number
  /**
   * <p>每页获取数--兼容旧接口,参数同Condition</p>
   */
  PageSize?: number
  /**
   * <p>授权状态： 4基础授权 5高级授权</p>
   */
  Status?: number
  /**
   * <p>【和GroupId必须有一个填写】设备分组id列表（需要和OsType匹配）</p>
   */
  GroupIds?: Array<number | bigint>
}

/**
 * 规则元数据
 */
export interface RuleItem {
  /**
   * 字段名称
   */
  Key?: string
  /**
   * 操作关系（等于、不等于、包含、不包含）
   */
  Operate?: string
  /**
   * 内容
   */
  Value?: string
  /**
   * 内容，v2多值版本使用
   */
  Values?: Array<string>
}

/**
 * DescribeDeviceHardwareInfoList请求参数结构体
 */
export interface DescribeDeviceHardwareInfoListRequest {
  /**
   * <p>【必填】设备分组id（需要和OsType匹配），下面是私有化场景下默认id：id-名称-操作系统1    全网终端    Win2    未分组终端    Win30000000    服务器    Win40000101    全网终端    Linux40000102    未分组终端    Linux40000103    服务器    Linux40000201    全网终端    macOS40000202    未分组终端    macOS40000203    服务器    macOS40000401    全网终端    Android40000402    未分组终端    Android40000501    全网终端    iOS40000502    未分组终端    iOSSaaS需要调用分组接口DescribeDeviceChildGroups获取对应分组id</p>
   */
  GroupId: number
  /**
   * <p>【必填】系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本））(只支持32位)，需要和GroupId或者GroupIds匹配</p><p>枚举值：</p><ul><li>0： Windows</li><li>1： Linux</li><li>2： macOS</li><li>4： Android</li><li>5： iOS</li><li>-1： 全系统（SaaS一体化版本）</li></ul>
   */
  OsType: number
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * <p>过滤条件参数（字段含义请参考接口返回值）  - Name, 类型String，支持操作：【eq，like，ilike】，支持排序  - UserName, 类型String，支持操作：【eq，like，ilike】，支持排序  - IoaUserName，类型String，支持操作：【eq，like，ilike】，支持排序  - MacAddr, 类型String，支持操作：【eq，like，ilike】，支持排序  - Ip, 类型String，支持操作：【eq，like，ilike】，支持排序  - Mid, 类型String，支持操作：【eq，like，ilike】，支持排序  ，支持排序分页参数  - PageNum 从1开始，小于等于0时使用默认参数 - PageSize 最大值5000，最好不超过100</p>
   */
  Condition?: Condition
}

/**
 * 信息登记数据
 */
export interface DeviceProfile {
  /**
   * <p>值</p>
   */
  Value?: string
  /**
   * <p>属性ID(只支持32位)</p>
   */
  FieldId?: number
  /**
   * <p>设备唯一标识码</p>
   */
  Mid?: string
  /**
   * <p>名称</p>
   */
  Title?: string
  /**
   * <p>类型(只支持32位)</p>
   */
  Type?: number
  /**
   * <p>可选数据</p>
   */
  Options?: string
  /**
   * <p>必填数据</p>
   */
  IsMust?: string
  /**
   * <p>必填数据</p>
   */
  IsCustom?: string
}

/**
 * ModifyINacNetDevConfig返回参数结构体
 */
export interface ModifyINacNetDevConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteINacNetDev请求参数结构体
 */
export interface DeleteINacNetDevRequest {
  /**
   * <p>设备ID</p>
   */
  Id?: number
}

/**
 * 修改转发服务器返回数据
 */
export interface ModifyDeliveryServerData {
  /**
   * <p>服务器ID</p>
   */
  ID?: number
}

/**
 * DescribeAggrSoftDetail返回参数结构体
 */
export interface DescribeAggrSoftDetailResponse {
  /**
   * 数据
   */
  Data?: DescribeAggrSoftDetailData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVirtualAccounts返回参数结构体
 */
export interface DescribeVirtualAccountsResponse {
  /**
   * <p>业务响应数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: DescribeVirtualAccountsPageData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDLPFileDetectionTask返回参数结构体
 */
export interface CreateDLPFileDetectionTaskResponse {
  /**
   * 创建送检任务响应数据
   */
  Data?: CreateDLPFileDetectionTaskData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceChildGroups返回参数结构体
 */
export interface DescribeDeviceChildGroupsResponse {
  /**
   * 查询设备组子分组详情响应结构
   */
  Data?: DescribeDeviceChildGroupsRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述字段数据
 */
export interface DescribeProfileFieldsRspData {
  /**
   * <p>详情item</p>
   */
  Item?: Array<ProfileFieldItem>
  /**
   * <p>profile开关配置</p>
   */
  ProfileTips?: ProfileTips
}

/**
 * DescribeVirtualDevices请求参数结构体
 */
export interface DescribeVirtualDevicesRequest {
  /**
   * 管理域实例ID，用于CAM管理域权限分配。若企业未进行管理域的划分，可直接传入根域"1"，此时表示针对当前企业的全部设备和账号进行接口CRUD，具体CRUD的影响范围限制于相应接口的入参。
   */
  DomainInstanceId?: string
  /**
   * 过滤条件参数（字段含义请参考接口返回值）- Mid, 类型String，支持操作：【eq，like，ilike】，支持排序- Name, 类型String，支持操作：【eq，like，ilike】，支持排序- Itime, 类型String，支持操作：【eq，like，ilike】，支持排序- UserName, 类型String，支持操作：【eq，like，ilike】，支持排序- MacAddr, 类型String，支持操作：【eq，like，ilike】，支持排序- UserId, 类型String，支持操作：【eq，like，ilike】，支持排序- Ip, 类型String，支持操作：【eq，like，ilike】，支持排序- Tags，类型String，支持操作：【eq，like，ilike】，支持排序- LocalIpList，类型String，支持操作：【eq，like，ilike】，支持排序- SerialNum，类型String，支持操作：【eq，like，ilike】，支持排序- Version，类型String，支持操作：【eq，like，ilike】，支持排序- StrVersion，类型String，支持操作：【eq，like，ilike】，支持排序- RtpStatus，类型String，支持操作：【eq，like，ilike】，**不支持排序**- HostName，类型String，支持操作：【eq，like，ilike】，支持排序- IoaUserName，类型String，支持操作：【eq，like，ilike】，支持排序- GroupName，类型String，支持操作：【eq，like，ilike】，支持排序- CriticalVulListCount，**类型Int**，支持操作：【eq】，**不支持排序**- RiskCount，**类型Int**，支持操作：【eq】，**不支持排序**- VulVersion，类型String，支持操作：【eq，like，ilike】，**不支持排序**- Virusver，类型String，支持操作：【eq，like，ilike】，**不支持排序**- SysRepver，类型String，支持操作：【eq，like，ilike】，**不支持排序**- BaseBoardSn，类型String，支持操作：【eq，like，ilike】，支持排序- Os，类型String，支持操作：【eq，like，ilike】，支持排序- ConnActiveTime，类型String，支持操作：【eq，like，ilike】，**不支持排序**- FirewallStatus，**类型Int**，支持操作：【eq】，**不支持排序**- ProfileName，类型String，支持操作：【eq，like，ilike】，支持排序- DomainName，类型String，支持操作：【eq，like，ilike】，支持排序- SysRepVersion，类型String，支持操作：【eq，like，ilike】，支持排序- VirusVer，类型String，支持操作：【eq，like，ilike】，支持排序- Cpu，类型String，支持操作：【eq，like，ilike】，支持排序- Memory，类型String，支持操作：【eq，like，ilike】，支持排序- HardDiskSize，类型String，支持操作：【eq，like，ilike】，支持排序- HardwareChangeCount，**类型Int**，支持操作：【eq】，支持排序- AccountName，类型String，支持操作：【like.ilike】，支持排序- AccountGroupName，类型String，支持操作：【like.ilike】，支持排序- ScreenRecordingPermission，**类型Int**，支持操作：【eq】，支持排序- DiskAccessPermission，**类型Int**，支持操作：【eq】，支持排序分页参数- PageNum 从1开始，小于等于0时使用默认参数- PageSize 最大值5000，最好不超过100
   */
  Condition?: Condition
  /**
   * 终端自定义分组ID（0：获取租户全部自定义分组下的终端数据；其他值：获取具体ID分组下的终端数据）
   */
  DeviceVirtualGroupId?: number
  /**
   * 系统类型（0: win，1：linux，2: mac，4：android，5：ios，-1：全系统（SaaS一体化版本） ； 不传默认为0）(只支持32位)
   */
  OsType?: number
  /**
   * 选填，在线状态 （2表示在线，0或者1表示离线）
   */
  OnlineStatus?: number
}

/**
 * 授权操作
 */
export interface GrantResourceOperationByVirtualGroups {
  /**
   * 操作类型: 1-增加授权 2-删除授权;
   */
  OperationType: number
  /**
   * 资源或资源组Id
   */
  ResourceId: number
  /**
   * 资源类型 ,1:资源 2:资源组
   */
  ResourceType: number
  /**
   * 过期时间,时间戳(秒)
   */
  ExpireTime: number
  /**
   * 分组id
   */
  VirtualAccountGroupId: number
}

/**
 * DescribeDLPFileDetectResult返回参数结构体
 */
export interface DescribeDLPFileDetectResultResponse {
  /**
   * <p>文件鉴定任务结果数据。详情查看具体数据结构</p>
   */
  Data?: DescribeDLPFileDetectResultData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindVirtualAccounts请求参数结构体
 */
export interface BindVirtualAccountsRequest {
  /**
   * <p>Comment: 虚拟组id;Required:true</p>
   */
  VirtualGroupId: number
  /**
   * <p>Comment: 要绑定的账户Id集合，这里的Id指的是DescribeLocalAccountsData结构体里返回的Id;Required:true</p>
   */
  AccountIdList?: Array<number | bigint>
  /**
   * <p>Comment: 要绑定的账户(目录MenuId+登录账号UserId)集合，与AccountIdList二选一或并用，查不到的账号会被跳过;Required:false</p>
   */
  AccountUserList?: Array<AccountUserIdItem>
  /**
   * <p>管理域ID，用于表示管理员当前所处的管辖范围。若企业未进行管理域的划分，可直接传入根域&quot;1&quot;，此时表示针对当前企业的全部设备和账号进行接口CRUD。若企业配置了管理域划分，可结合当前管理员有权限管辖的域，传入对应的域 ID，域 ID 对应数值在页面「系统通用设置」-「管理员及权限」-「管理域列表」-“域ID”列</p>
   */
  DomainInstanceId?: string
}

/**
 * CreatePrivilegeCode返回参数结构体
 */
export interface CreatePrivilegeCodeResponse {
  /**
   * 业务响应数据
   */
  Data?: CreatePrivilegeCodeRspData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAggrSoftCategorySoftList返回参数结构体
 */
export interface DescribeAggrSoftCategorySoftListResponse {
  /**
   * 数据
   */
  Data?: DescribeAggrSoftCategorySoftListData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改转发策略返回数据
 */
export interface ModifyDeliveryStrategyData {
  /**
   * <p>策略ID</p>
   */
  ID?: number
}

/**
 * 聚合软件详情数据
 */
export interface DescribeAggrSoftDetailData {
  /**
   * 软件名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 平台
注意：此字段可能返回 null，表示取不到有效值。
   */
  OsType?: number
  /**
   * 盗版风险
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyRisk?: number
  /**
   * 厂商
注意：此字段可能返回 null，表示取不到有效值。
   */
  Corp?: string
  /**
   * 已安装版本分布
注意：此字段可能返回 null，表示取不到有效值。
   */
  SoftVersionDist?: Array<SoftVersionAndNum>
  /**
   * 盗版版本安装
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyVersionDist?: Array<SoftVersionAndNum>
  /**
   * 安装设备数
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstalledDeviceNum?: number
  /**
   * 盗版安装设备数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyInstalledDeviceNum?: number
  /**
   * 安装用户数
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstalledUserNum?: number
  /**
   * 盗版安装用户数
注意：此字段可能返回 null，表示取不到有效值。
   */
  PiracyInstalledUserNum?: number
  /**
   * 授权数
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthNum?: number
  /**
   * 正版率
注意：此字段可能返回 null，表示取不到有效值。
   */
  GenuineRate?: number
  /**
   * 有新版本可升级的设备数量
   */
  UpgradableDeviceNum?: number
  /**
   * 当前可升级的最新版本信息, 每一项均为json字符串
   */
  UpgradableVersions?: Array<string>
}

/**
 * 授权操作
 */
export interface GrantResourceOperationByAccountGroups {
  /**
   * 操作类型: 1-增加授权 2-删除授权;
   */
  OperationType: number
  /**
   * 资源或资源组Id
   */
  ResourceId: number
  /**
   * 资源类型 ,1:资源 2:资源组
   */
  ResourceType: number
  /**
   * 过期时间,时间戳(秒)
   */
  ExpireTime: number
  /**
   * 分组id
   */
  AccountGroupId: number
}

/**
 * 账号分组授权信息
 */
export interface GrantedAccountGroupItem {
  /**
   * <p>账户组Id</p>
   */
  AccountGroupId?: number
  /**
   * <p>分组名称</p>
   */
  Name?: string
  /**
   * <p>所属分组Id</p>
   */
  IdPathArray?: Array<number | bigint>
  /**
   * <p>所属分组NamePathArray</p>
   */
  NamePathArray?: Array<string>
  /**
   * <p>目录id</p>
   */
  AccountCount?: number
  /**
   * <p>过期时间</p>
   */
  ExpireTime?: number
  /**
   * <p>关联id</p>
   */
  RelationId?: number
}
