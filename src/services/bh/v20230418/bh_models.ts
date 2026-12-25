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
 * ResetDeviceAccountPassword返回参数结构体
 */
export interface ResetDeviceAccountPasswordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUserDirectory返回参数结构体
 */
export interface CreateUserDirectoryResponse {
  /**
   * <p>目录Id</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 网络域
 */
export interface Domain {
  /**
   * <p>自增id</p>
   */
  Id?: number
  /**
   * <p>网络域id</p>
   */
  DomainId?: string
  /**
   * <p>网络域名称</p>
   */
  DomainName?: string
  /**
   * <p>堡垒机id</p>
   */
  ResourceId?: string
  /**
   * <p>ip或网段</p><p>参数格式：ip：192.168.0.1；网段 192.168.0.0/24</p>
   */
  WhiteIpSet?: Array<string>
  /**
   * <p>是否启用  默认 1启用 0禁用</p>
   */
  Enabled?: number
  /**
   * <p>状态 0-已断开  1-已连接</p>
   */
  Status?: number
  /**
   * <p>网络域创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>是否资源默认网络域 1-资源默认网络域 0-用户添加网络域</p>
   */
  Default?: number
}

/**
 * 认证信息
 */
export interface AccessInfo {
  /**
   * 地址
   */
  Ip?: string
  /**
   * 端口
   */
  Port?: number
  /**
   * 账号
   */
  User?: string
  /**
   * 密码
   */
  Password?: string
  /**
   * 唤起链接｜wss链接
   */
  AccessURL?: string
}

/**
 * ModifyResource返回参数结构体
 */
export interface ModifyResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceAccountPassword请求参数结构体
 */
export interface BindDeviceAccountPasswordRequest {
  /**
   * 主机账号ID
   */
  Id: number
  /**
   * 主机账号密码
   */
  Password: string
}

/**
 * DescribeOperationTask返回参数结构体
 */
export interface DescribeOperationTaskResponse {
  /**
   * 运维任务列表
   */
  OperationTasks?: Array<OperationTask>
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAcls请求参数结构体
 */
export interface DeleteAclsRequest {
  /**
   * 待删除的权限ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * ModifyOperationTask返回参数结构体
 */
export interface ModifyOperationTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableIntranetAccess返回参数结构体
 */
export interface DisableIntranetAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyOperationTask请求参数结构体
 */
export interface ModifyOperationTaskRequest {
  /**
   * 任务Id
   */
  Id: number
  /**
   * 任务名称
   */
  Name: string
  /**
   * 任务类型, 1 - 手工执行, 2 - 周期性自动执行
   */
  Type: number
  /**
   * 执行账号
   */
  Account: string
  /**
   * 超时时间,单位秒
   */
  Timeout: number
  /**
   * 执行脚本内容
   */
  Script: string
  /**
   * 执行主机集合，满足条件以下三个条件：1. 资产绑定可用的专业版或国密版堡垒机服务；2、资产类型为linux资产；3、用户具有资产权限，且资产添加了指定执行账号
   */
  DeviceIdSet: Array<number | bigint>
  /**
   * 执行间隔，单位天. 手工执行时无需传入
   */
  Period?: number
  /**
   * 首次执行日期，默认1970-01-01T08:00:01+08:00,手工执行时无需传入
   */
  FirstTime?: string
  /**
   * Script参数是否需要进行base64编码后传递，1-需要进行base64编码后传递，非1值-不需要进行base64编码后传递
   */
  Encoding?: number
}

/**
 * DescribeDeviceGroups返回参数结构体
 */
export interface DescribeDeviceGroupsResponse {
  /**
   * 资产组总数
   */
  TotalCount?: number
  /**
   * 资产组列表
   */
  GroupSet?: Array<Group>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同步的ioa用户组织信息
 */
export interface UserOrg {
  /**
   * <p>ioa用户组织id</p>
   */
  OrgId: number
  /**
   * <p>ioa用户组织名称</p>
   */
  OrgName: string
  /**
   * <p>ioa用户组织id路径</p>
   */
  OrgIdPath: string
  /**
   * <p>ioa用户组织名称路径</p>
   */
  OrgNamePath: string
  /**
   * <p>ioa用户组织id下的用户数</p>
   */
  UserTotal?: number
  /**
   * <p>组织绑定的用户组 id 列表</p>
   */
  BindGroupIds?: Array<number | bigint>
}

/**
 * DeleteCmdTemplates返回参数结构体
 */
export interface DeleteCmdTemplatesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUserDirectory请求参数结构体
 */
export interface DeleteUserDirectoryRequest {
  /**
   * 目录id集合
   */
  IdSet: Array<number | bigint>
}

/**
 * 修改密码任务信息
 */
export interface ChangePwdTaskInfo {
  /**
   * <p>id</p>
   */
  Id?: number
  /**
   * <p>任务id</p>
   */
  OperationId?: string
  /**
   * <p>任务名</p>
   */
  TaskName?: string
  /**
   * <p>所属部门信息</p>
   */
  Department?: Department
  /**
   * <p>改密方式。1：使用执行账号。2：修改自身密码</p>
   */
  ChangeMethod?: number
  /**
   * <p>执行账号</p>
   */
  RunAccount?: string
  /**
   * <p>密码生成策略</p>
   */
  AuthGenerationStrategy?: number
  /**
   * <p>密码长度</p>
   */
  PasswordLength?: number
  /**
   * <p>包含小写字母</p>
   */
  SmallLetter?: number
  /**
   * <p>包含大写字母</p>
   */
  BigLetter?: number
  /**
   * <p>包含数字</p>
   */
  Digit?: number
  /**
   * <p>包含的特殊字符，入参base64</p>
   */
  Symbol?: string
  /**
   * <p>改密完成通知。0-通知，1-不通知</p>
   */
  CompleteNotify?: number
  /**
   * <p>通知人邮箱</p>
   */
  NotifyEmails?: Array<string>
  /**
   * <p>加密附件密码</p>
   */
  FilePassword?: string
  /**
   * <p>需要改密的账户</p>
   */
  AccountSet?: Array<string>
  /**
   * <p>需要改密的主机</p>
   */
  DeviceSet?: Array<Device>
  /**
   * <p>任务类型：4手动，5自动</p>
   */
  Type?: number
  /**
   * <p>周期</p>
   */
  Period?: number
  /**
   * <p>首次执行时间</p>
   */
  FirstTime?: string
  /**
   * <p>下次执行时间</p>
   */
  NextTime?: string
  /**
   * <p>上次执行时间</p>
   */
  LastTime?: string
  /**
   * <p>改密任务状态，0-待执行，1-执行完成，2-执行失败，3-执行中，4-执行超时</p>
   */
  Status?: number
  /**
   * <p>改密任务类别</p><p>枚举值：</p><ul><li>0： Linux 类型改密任务</li><li>1： Windows 类型改密任务</li></ul><p>默认值：0</p>
   */
  Category?: number
  /**
   * <p>改密任务协议类型</p><p>枚举值：</p><ul><li>0： 未定义，Linux 改密任务类型默认值</li><li>1： Windows OpenSSH 协议</li></ul><p>默认值：0</p>
   */
  Protocol?: number
  /**
   * <p>改密协议端口号. Linux 改密协议类型端口号值为0</p><p>默认值：0</p>
   */
  Port?: number
}

/**
 * CreateChangePwdTask返回参数结构体
 */
export interface CreateChangePwdTaskResponse {
  /**
   * <p>任务id</p>
   */
  OperationId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLoginEvent请求参数结构体
 */
export interface DescribeLoginEventRequest {
  /**
   * 用户名，如果不包含其他条件时对user_name or real_name两个字段模糊查询
   */
  UserName?: string
  /**
   * 姓名，模糊查询
   */
  RealName?: string
  /**
   * 查询时间范围，起始时间
   */
  StartTime?: string
  /**
   * 查询时间范围，结束时间
   */
  EndTime?: string
  /**
   * 来源IP，模糊查询
   */
  SourceIp?: string
  /**
   * 登录入口：1-字符界面,2-图形界面，3-web页面, 4-API
   */
  Entry?: number
  /**
   * 登录入口：1-字符界面,2-图形界面，3-web页面, 4-API
   */
  EntrySet?: Array<number | bigint>
  /**
   * 操作结果，1-成功，2-失败
   */
  Result?: number
  /**
   * 操作结果，1-成功，2-失败
   */
  ResultSet?: Array<number | bigint>
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 分页每页记录数，默认20，最大200
   */
  Limit?: number
}

/**
 * 主机账号
 */
export interface DeviceAccount {
  /**
   * 账号ID
   */
  Id?: number
  /**
   * 主机ID
   */
  DeviceId?: number
  /**
   * 账号名
   */
  Account?: string
  /**
   * true-已托管密码，false-未托管密码
   */
  BoundPassword?: boolean
  /**
   * true-已托管私钥，false-未托管私钥
   */
  BoundPrivateKey?: boolean
  /**
   * 是否托管凭证, true-托管，false-未托管
   */
  BoundKubeconfig?: boolean
  /**
   * 是否为k8s资产管理账号
   */
  IsK8SManageAccount?: boolean
}

/**
 * BindDeviceAccountPassword返回参数结构体
 */
export interface BindDeviceAccountPasswordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChangePwdTaskDetail请求参数结构体
 */
export interface DescribeChangePwdTaskDetailRequest {
  /**
   * <p>改密任务Id</p>
   */
  OperationId: string
  /**
   * <p>所属部门ID</p><p>若未开启部门管理，不用设置该字段。来源：API接口 DescribeDepartments 结果返回的部门ID</p>
   */
  DepartmentId?: string
  /**
   * <p>过滤数组，支持：InstanceId 资产ID，DeviceName 资产名称，Ip 内外IP，Account 资产账号，LastChangeStatus 上次改密状态。</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页偏移位置，默认0</p>
   */
  Offset?: number
  /**
   * <p>每页条目。默认20</p>
   */
  Limit?: number
}

/**
 * DescribeDepartments返回参数结构体
 */
export interface DescribeDepartmentsResponse {
  /**
   * 部门列表
   */
  Departments?: Departments
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetDeviceAccountPassword请求参数结构体
 */
export interface ResetDeviceAccountPasswordRequest {
  /**
   * ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * DescribeAccessWhiteListRules返回参数结构体
 */
export interface DescribeAccessWhiteListRulesResponse {
  /**
   * 记录总数
   */
  TotalCount?: number
  /**
   * 访问白名单规则列表
   */
  AccessWhiteListRuleSet?: Array<AccessWhiteListRule>
  /**
   * 是否放开全部来源IP，如果为true，TotalCount为0，AccessWhiteListRuleSet为空
   */
  AllowAny?: boolean
  /**
   * 是否开启自动添加来源IP, 如果为true, 在开启访问白名单的情况下将自动添加来源IP
   */
  AllowAuto?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddUserGroupMembers请求参数结构体
 */
export interface AddUserGroupMembersRequest {
  /**
   * 用户组ID
   */
  Id: number
  /**
   * 成员用户ID集合
   */
  MemberIdSet: Array<number | bigint>
}

/**
 * CreateResource请求参数结构体
 */
export interface CreateResourceRequest {
  /**
   * <p>部署region</p>
   */
  DeployRegion: string
  /**
   * <p>部署堡垒机的VpcId</p>
   */
  VpcId: string
  /**
   * <p>部署堡垒机的SubnetId</p>
   */
  SubnetId: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>free： 免费版</li><li>standard： 标准版</li><li>pro： 专业版</li><li>gm： 国密版</li></ul>
   */
  ResourceEdition: string
  /**
   * <p>资源节点数</p>
   */
  ResourceNode: number
  /**
   * <p>计费周期</p>
   */
  TimeUnit: string
  /**
   * <p>计费时长</p>
   */
  TimeSpan: number
  /**
   * <p>计费模式 1预付费</p>
   */
  PayMode: number
  /**
   * <p>自动续费</p>
   */
  AutoRenewFlag: number
  /**
   * <p>零信任堡垒机功能包</p><p>枚举值：</p><ul><li>0： 不开通</li><li>1： 付费版（含 20 用户 / 10Mbps 带宽）</li></ul>
   */
  IOAResource?: number
  /**
   * <p>零信任用户扩展包，1 个 = 20 用户</p><p>取值范围：[0, 999]</p>
   */
  PackageIOAUserCount?: number
  /**
   * <p>零信任带宽扩展包，1 个 = 4Mbps</p><p>取值范围：[0, 509]</p>
   */
  PackageIOABandwidth?: number
  /**
   * <p>部署zone</p>
   */
  DeployZone?: string
  /**
   * <p>0非试用版，1试用版</p>
   */
  Trial?: number
  /**
   * <p>是否共享clb</p><p>枚举值：</p><ul><li>0： 不共享</li><li>1： 共享</li></ul><p>默认值：0</p><p>公有云传0</p>
   */
  ShareClb?: number
}

/**
 * ModifyAssetSyncFlag请求参数结构体
 */
export interface ModifyAssetSyncFlagRequest {
  /**
   * 是否开启资产自动同步，false-不开启，true-开启
   */
  AutoSync: boolean
}

/**
 * DescribeDevices返回参数结构体
 */
export interface DescribeDevicesResponse {
  /**
   * <p>资产总数</p>
   */
  TotalCount?: number
  /**
   * <p>资产信息列表</p>
   */
  DeviceSet?: Array<Device>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetDeviceAccountPrivateKey返回参数结构体
 */
export interface ResetDeviceAccountPrivateKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetUser返回参数结构体
 */
export interface ResetUserResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAccessWhiteListRule返回参数结构体
 */
export interface CreateAccessWhiteListRuleResponse {
  /**
   * 新建成功后返回的记录ID
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ImportExternalDevice返回参数结构体
 */
export interface ImportExternalDeviceResponse {
  /**
   * 资产ID列表
   */
  DeviceIdSet?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableExternalAccess返回参数结构体
 */
export interface DisableExternalAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUserGroupMembers请求参数结构体
 */
export interface DeleteUserGroupMembersRequest {
  /**
   * 用户组ID
   */
  Id: number
  /**
   * 需删除的成员用户ID集合
   */
  MemberIdSet: Array<number | bigint>
}

/**
 * RunChangePwdTask请求参数结构体
 */
export interface RunChangePwdTaskRequest {
  /**
   * 任务Id
   */
  OperationId: string
  /**
   * 部门id
   */
  DepartmentId?: string
  /**
   * 改密任务详情
   */
  Details?: Array<RunChangePwdTaskDetail>
}

/**
 * DescribeAccountGroups请求参数结构体
 */
export interface DescribeAccountGroupsRequest {
  /**
   * 是否递归查询，0为不递归，1为递归
   */
  DeepIn?: number
  /**
   * 父账号组ID, 默认0,查询根账号组下所有分组
   */
  ParentId?: number
  /**
   * 账号组名称，模糊查询
   */
  GroupName?: string
  /**
   * 分页查询，每页条数
   */
  PageSize?: number
  /**
   * 获取第几页的数据
   */
  PageNum?: number
}

/**
 * ModifyAssetSyncFlag返回参数结构体
 */
export interface ModifyAssetSyncFlagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSourceTypes返回参数结构体
 */
export interface DescribeSourceTypesResponse {
  /**
   * <p>认证源总数</p>
   */
  TotalCount?: number
  /**
   * <p>认证源信息</p>
   */
  SourceTypeSet?: Array<SourceType>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChangePwdTaskDetail返回参数结构体
 */
export interface DescribeChangePwdTaskDetailResponse {
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * <p>任务详情</p>
   */
  Details?: Array<ChangePwdTaskDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApproveTicket返回参数结构体
 */
export interface ApproveTicketResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUserGroups返回参数结构体
 */
export interface DeleteUserGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAccessWhiteListAutoStatus返回参数结构体
 */
export interface ModifyAccessWhiteListAutoStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDevice请求参数结构体
 */
export interface ModifyDeviceRequest {
  /**
   * 资产记录ID
   */
  Id: number
  /**
   * 管理端口
   */
  Port?: number
  /**
   * 资产所属组ID集合
   */
  GroupIdSet?: Array<number | bigint>
  /**
   * 资产所属部门ID
   */
  DepartmentId?: string
  /**
   * 网络域Id
   */
  DomainId?: string
}

/**
 * SearchFile请求参数结构体
 */
export interface SearchFileRequest {
  /**
   * <p>查询开始时间</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间</p>
   */
  EndTime?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>资产ID</p>
   */
  InstanceId?: string
  /**
   * <p>资产名称</p>
   */
  DeviceName?: string
  /**
   * <p>资产公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>资产内网IP</p>
   */
  PrivateIp?: string
  /**
   * <p>操作类型：1 - 文件上传，2 - 文件下载，3 - 文件删除，4 - 文件(夹)移动，5 - 文件(夹)重命名，6 - 新建文件夹，9 - 删除文件夹</p>
   */
  Method?: Array<number | bigint>
  /**
   * <p>可填写路径名或文件（夹）名</p>
   */
  FileName?: string
  /**
   * <p>1-已放行，  2-已阻断</p>
   */
  AuditAction?: Array<number | bigint>
  /**
   * <p>分页的页内记录数，默认为20，最大200</p>
   */
  Limit?: number
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
}

/**
 * ModifyAccessWhiteListRule返回参数结构体
 */
export interface ModifyAccessWhiteListRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAccessWhiteListRule请求参数结构体
 */
export interface CreateAccessWhiteListRuleRequest {
  /**
   * ip 10.10.10.1或者网段10.10.10.0/24，最小长度4字节，最大长度40字节。
   */
  Source: string
  /**
   * 备注信息，最小长度0字符，最大长度40字符。
   */
  Remark?: string
}

/**
 * 访问白名单规则
 */
export interface AccessWhiteListRule {
  /**
   * 规则ID
   */
  Id?: number
  /**
   * IP或者网段
   */
  Source?: string
  /**
   * 备注信息
   */
  Remark?: string
  /**
   * 修改时间
   */
  ModifyTime?: string
}

/**
 * 文件操作搜索结果
 */
export interface SearchFileBySidResult {
  /**
   * <p>会话Id</p>
   */
  Sid?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>实例Id</p>
   */
  InstanceId?: string
  /**
   * <p>资产账号</p>
   */
  Account?: string
  /**
   * <p>来源Ip</p>
   */
  FromIp?: string
  /**
   * <p>文件操作时间</p>
   */
  Time?: string
  /**
   * <p>1-上传文件 2-下载文件 3-删除文件 4-移动文件 5-重命名文件 6-新建文件夹 7-移动文件夹 8-重命名文件夹 9-删除文件夹</p>
   */
  Method?: number
  /**
   * <p>文件传输协议</p>
   */
  Protocol?: string
  /**
   * <p>method为上传、下载、删除时文件在服务器上的位置, 或重命名、移动文件前文件的位置</p>
   */
  FileCurr?: string
  /**
   * <p>method为重命名、移动文件时代表移动后的新位置.其他情况为null</p>
   */
  FileNew?: string
  /**
   * <p>文件大小</p><p>单位：Byte</p><p>仅method为上传文件、下载文件、删除文件时显示文件大小。其他情况为0</p>
   */
  Size?: number
  /**
   * <p>堡垒机拦截情况, 1-已放行，  2-已阻断</p>
   */
  Action?: number
  /**
   * <p>复核时间，当Action是3时，需有复核时间</p>
   */
  ConfirmTime?: string
  /**
   * <p>用户部门Id</p>
   */
  UserDepartmentId?: string
  /**
   * <p>用户部门name</p>
   */
  UserDepartmentName?: string
  /**
   * <p>设备部门id</p>
   */
  DeviceDepartmentId?: string
  /**
   * <p>设备部门name</p>
   */
  DeviceDepartmentName?: string
  /**
   * <p>签名值</p>
   */
  SignValue?: string
}

/**
 * SearchCommand请求参数结构体
 */
export interface SearchCommandRequest {
  /**
   * <p>搜索区间的开始时间</p>
   */
  StartTime: string
  /**
   * <p>搜索区间的结束时间，不填默认为开始时间到现在为止</p>
   */
  EndTime?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>资产实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>资产名称</p>
   */
  DeviceName?: string
  /**
   * <p>资产的公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>资产的内网IP</p>
   */
  PrivateIp?: string
  /**
   * <p>执行的命令</p>
   */
  Cmd?: string
  /**
   * <p>Cmd字段是前端传值是否进行base64.<br>0:否，1：是</p>
   */
  Encoding?: number
  /**
   * <p>根据拦截状态进行过滤：1 - 已放行，2 - 已阻断</p>
   */
  AuditAction?: Array<number | bigint>
  /**
   * <p>每页容量，默认20，最大200</p>
   */
  Limit?: number
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
}

/**
 * ImportExternalDevice请求参数结构体
 */
export interface ImportExternalDeviceRequest {
  /**
   * 资产参数列表
   */
  DeviceSet: Array<ExternalDevice>
  /**
   *  资产所属云账号id
   */
  AccountId?: number
}

/**
 * DescribeResources请求参数结构体
 */
export interface DescribeResourcesRequest {
  /**
   * <p>地域码, 如: ap-guangzhou</p>
   */
  ApCode?: string
  /**
   * <p>堡垒机开通时指定的VPC ID</p>
   */
  VpcId?: string
  /**
   * <p>资源ID集合，当传入ID集合时忽略 ApCode 和 VpcId</p>
   */
  ResourceIds?: Array<string>
  /**
   * <p>每页条目数量</p>
   */
  Limit?: number
  /**
   * <p>分页偏移位置</p>
   */
  Offset?: number
}

/**
 * BindDeviceResource返回参数结构体
 */
export interface BindDeviceResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUserDirectory请求参数结构体
 */
export interface CreateUserDirectoryRequest {
  /**
   * <p>目录id</p>
   */
  DirId: number
  /**
   * <p>目录名称</p>
   */
  DirName: string
  /**
   * <p>ioa分组信息</p>
   */
  UserOrgSet: Array<UserOrg>
  /**
   * <p>ioa关联用户源类型</p>
   */
  Source: number
  /**
   * <p>ioa关联用户源名称</p>
   */
  SourceName: string
  /**
   * <p>目录包含用户数</p>
   */
  UserCount?: number
  /**
   * <p>是否开启自动同步</p>
   */
  AutoSync?: boolean
  /**
   * <p>同步周期（5段式 crontab 表达式）</p>
   */
  SyncCron?: string
}

/**
 * EnableExternalAccess请求参数结构体
 */
export interface EnableExternalAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * DescribeSecuritySetting请求参数结构体
 */
export type DescribeSecuritySettingRequest = null

/**
 * DeleteUserGroupMembers返回参数结构体
 */
export interface DeleteUserGroupMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyReconnectionSetting返回参数结构体
 */
export interface ModifyReconnectionSettingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 高危命令模板
 */
export interface CmdTemplate {
  /**
   * 高危命令模板ID
   */
  Id?: number
  /**
   * 高危命令模板名称
   */
  Name?: string
  /**
   * 命令列表，命令之间用换行符（"\n"）分隔
   */
  CmdList?: string
  /**
   * 命令模板类型 1-内置 2-自定义
   */
  Type?: number
}

/**
 * 命令执行检索结果
 */
export interface SearchCommandResult {
  /**
   * <p>命令输入的时间</p>
   */
  Time?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>资产ID</p>
   */
  InstanceId?: string
  /**
   * <p>资产名称</p>
   */
  DeviceName?: string
  /**
   * <p>资产公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>资产内网IP</p>
   */
  PrivateIp?: string
  /**
   * <p>命令</p>
   */
  Cmd?: string
  /**
   * <p>命令执行情况，1--已放行，2--已阻断</p>
   */
  Action?: number
  /**
   * <p>命令所属的会话ID</p>
   */
  Sid?: string
  /**
   * <p>命令执行时间相对于所属会话开始时间的偏移量，单位ms</p>
   */
  TimeOffset?: number
  /**
   * <p>账号</p>
   */
  Account?: string
  /**
   * <p>source ip</p>
   */
  FromIp?: string
  /**
   * <p>该命令所属会话的会话开始时间</p>
   */
  SessionTime?: string
  /**
   * <p>该命令所属会话的会话开始时间（使用SessionTime）</p>
   */
  SessTime?: string
  /**
   * <p>复核时间</p>
   */
  ConfirmTime?: string
  /**
   * <p>部门id</p>
   */
  UserDepartmentId?: string
  /**
   * <p>用户部门名称</p>
   */
  UserDepartmentName?: string
  /**
   * <p>设备部门id</p>
   */
  DeviceDepartmentId?: string
  /**
   * <p>设备部门名称</p>
   */
  DeviceDepartmentName?: string
  /**
   * <p>会话大小</p><p>单位：Byte</p>
   */
  Size?: number
  /**
   * <p>签名值</p>
   */
  SignValue?: string
  /**
   * <p>资产类型</p>
   */
  DeviceKind?: string
}

/**
 * DescribeLDAPUnitSet请求参数结构体
 */
export interface DescribeLDAPUnitSetRequest {
  /**
   * <p>是否开启LDAP认证，true-开启</p>
   */
  Enable: boolean
  /**
   * <p>服务器地址</p>
   */
  Ip: string
  /**
   * <p>服务端口</p>
   */
  Port: number
  /**
   * <p>是否开启SSL，false-不开启，true-开启</p>
   */
  EnableSSL: boolean
  /**
   * <p>Base DN</p>
   */
  BaseDN: string
  /**
   * <p>管理员账号</p>
   */
  AdminAccount: string
  /**
   * <p>管理员密码</p>
   */
  AdminPassword: string
  /**
   * <p>用户名映射属性</p>
   */
  AttributeUserName: string
  /**
   * <p>部门过滤</p>
   */
  AttributeUnit: string
  /**
   * <p>备用服务器地址</p>
   */
  IpBackup?: string
  /**
   * <p>网络域Id</p>
   */
  DomainId?: string
  /**
   * <p>堡垒机实例ID</p>
   */
  ResourceId?: string
}

/**
 * CreateSyncUserTask返回参数结构体
 */
export interface CreateSyncUserTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 立即执行改密任务的入参
 */
export interface RunChangePwdTaskDetail {
  /**
   * <p>资产id</p>
   */
  DeviceId: number
  /**
   * <p>资产账号</p>
   */
  Account: string
}

/**
 * DescribeTickets请求参数结构体
 */
export interface DescribeTicketsRequest {
  /**
   * 状态：0待提交(草稿)，1待审批，2批准，3已执行，4驳回
   */
  StatusSet?: Array<number | bigint>
  /**
   * 工单类型：0-运维工单，1-权限工单
   */
  TicketType?: string
  /**
   * 过滤数组
   */
  Filters?: Array<Filter>
  /**
   * 资产过滤数组
   */
  DeviceFilters?: Array<Filter>
  /**
   * 部门id
   */
  DepartmentId?: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，默认20，最大500
   */
  Limit?: number
}

/**
 * CreateUserGroup请求参数结构体
 */
export interface CreateUserGroupRequest {
  /**
   * <p>用户组名，最大长度32字符</p>
   */
  Name: string
  /**
   * <p>用户组所属部门的ID，如：1.2.3</p><p>若未开启部门管理，不用设置该字段。来源：API接口 DescribeDepartments 结果返回的部门ID</p>
   */
  DepartmentId?: string
}

/**
 * 用于搜索文件传输记录等日志时按照protocol和method进行过滤
 */
export interface SearchFileTypeFilter {
  /**
   * 需要查询的文件传输类型，如SFTP/CLIP/RDP/RZSZ
   */
  Protocol: string
  /**
   * 在当前指定的protocol下进一步过滤具体操作类型,如剪贴板文件上传，剪贴板文件下载等
   */
  Method?: Array<number | bigint>
}

/**
 * DisableIntranetAccess请求参数结构体
 */
export interface DisableIntranetAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId?: string
}

/**
 * ReplaySession请求参数结构体
 */
export interface ReplaySessionRequest {
  /**
   * 会话Sid
   */
  Sid: string
}

/**
 * ModifyAuthModeSetting返回参数结构体
 */
export interface ModifyAuthModeSettingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceAccountPrivateKey返回参数结构体
 */
export interface BindDeviceAccountPrivateKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同步过来的ioa用户分组信息
 */
export interface IOAUserGroup {
  /**
   * <p>ioa用户组织id</p>
   */
  OrgId?: number
  /**
   * <p>ioa用户组织名称</p>
   */
  OrgName?: string
  /**
   * <p>ioa用户组织id路径</p>
   */
  OrgIdPath?: string
  /**
   * <p>ioa用户组织名称路径</p>
   */
  OrgNamePath?: string
  /**
   * <p>ioa关联用户源类型</p>
   */
  Source?: number
  /**
   * <p>用户所属目录</p>
   */
  UserDirName?: string
}

/**
 * SearchCommandBySid请求参数结构体
 */
export interface SearchCommandBySidRequest {
  /**
   * <p>会话Id</p>
   */
  Sid: string
  /**
   * <p>命令，可模糊搜索</p>
   */
  Cmd?: string
  /**
   * <p>Cmd字段是前端传值是否进行base64.<br>0:否，1：是</p>
   */
  Encoding?: number
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>每页容量，默认20，最大200</p>
   */
  Limit?: number
  /**
   * <p>根据拦截状态进行过滤，1-已放行，2-已阻断，3-复核</p>
   */
  AuditAction?: Array<number | bigint>
}

/**
 * SyncUserToIOA返回参数结构体
 */
export interface SyncUserToIOAResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceAccountKubeconfig请求参数结构体
 */
export interface BindDeviceAccountKubeconfigRequest {
  /**
   * <p>容器账号Id</p>
   */
  Id: number
  /**
   * <p>容器账号凭据</p>
   */
  Kubeconfig: string
  /**
   * <p>托管维度（未使用）</p>
   */
  ManageDimension?: number
}

/**
 * CreateDeviceGroup返回参数结构体
 */
export interface CreateDeviceGroupResponse {
  /**
   * 新建成功的资产组ID
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserGroupMembers请求参数结构体
 */
export interface DescribeUserGroupMembersRequest {
  /**
   * 用户组ID
   */
  Id: number
  /**
   * true - 查询已添加到该用户组的用户，false - 查询未添加到该用户组的用户
   */
  Bound: boolean
  /**
   * 用户名或用户姓名，最长64个字符，模糊查询
   */
  Name?: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，默认20, 最大500
   */
  Limit?: number
  /**
   * 所属部门ID
   */
  DepartmentId?: string
}

/**
 * DescribeDeviceCount请求参数结构体
 */
export interface DescribeDeviceCountRequest {
  /**
   * 地域码
   */
  ApCode?: string
  /**
   * 用户VPC实例ID
   */
  VpcId?: string
  /**
   * 堡垒机服务ID
   */
  ResourceId?: string
  /**
   * 资产类型,1-Linux, 2-Windows,3-MySQL,4-SqlServer 不传-全部
   */
  Kind?: number
  /**
   * 是否绑定服务,1-已绑定, 2-未绑定， 不传-全部
   */
  BindResource?: number
}

/**
 * 操作日志
 */
export interface OperationEvent {
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 姓名
   */
  RealName?: string
  /**
   * 操作时间
   */
  Time?: string
  /**
   * 来源IP
   */
  SourceIp?: string
  /**
   * 操作类型
   */
  Kind?: number
  /**
   * 具体操作内容
   */
  Operation?: string
  /**
   * 操作结果，1-成功，2-失败
   */
  Result?: number
  /**
   * 签名值
   */
  SignValue?: string
}

/**
 * 部门信息
 */
export interface Department {
  /**
   * <p>部门ID</p>
   */
  Id?: string
  /**
   * <p>部门名称，1 - 256个字符</p>
   */
  Name?: string
  /**
   * <p>部门管理员账号ID</p>
   */
  Managers?: Array<string>
  /**
   * <p>管理员用户</p>
   */
  ManagerUsers?: Array<DepartmentManagerUser>
}

/**
 * AccessDevices请求参数结构体
 */
export interface AccessDevicesRequest {
  /**
   * 资产的登录账号
   */
  Account: string
  /**
   * 运维端登录账号
   * @deprecated
   */
  LoginAccount?: string
  /**
   * 运维端登录密码
   * @deprecated
   */
  LoginPassword?: string
  /**
   * 资产ID
   */
  DeviceId?: number
  /**
   * 资源id(优先使用DeviceId)
   */
  InstanceId?: string
  /**
   * 未托管密码私钥时，填入
   */
  Password?: string
  /**
   * 未托管密码私钥时，填入
   */
  PrivateKey?: string
  /**
   * 未托管密码私钥时，填入
   */
  PrivateKeyPassword?: string
  /**
   * 客户端工具
   */
  Exe?: string
  /**
   * RDP挂载盘符驱动（mstsc支持）
   */
  Drivers?: Array<string>
  /**
   * 窗口宽度（RDP支持）
   */
  Width?: number
  /**
   * 窗口高度（RDP支持）
   */
  Height?: number
  /**
   * 是否内网访问（默认不是）
   */
  IntranetAccess?: boolean
  /**
   * 是否自动管理访问串，删掉过期的，新建可用的（默认false）
   */
  AutoManageAccessCredential?: boolean
}

/**
 * DescribeAccessWhiteListRules请求参数结构体
 */
export interface DescribeAccessWhiteListRulesRequest {
  /**
   * 用户ID集合，非必需，如果使用IdSet参数则忽略Name参数
   */
  IdSet?: Array<number | bigint>
  /**
   * 来源IP或网段，模糊查询，最大长度64字符
   */
  Name?: string
  /**
   * 分页偏移位置，默认0
   */
  Offset?: number
  /**
   * 每页条目数量，默认20
   */
  Limit?: number
}

/**
 * DescribeUserSyncStatus请求参数结构体
 */
export interface DescribeUserSyncStatusRequest {
  /**
   * 获取用户同步状态， 1-获取ioa用户同步状态
   */
  UserKind: number
}

/**
 * ModifyAccessWhiteListAutoStatus请求参数结构体
 */
export interface ModifyAccessWhiteListAutoStatusRequest {
  /**
   * <p>是否放开自动添加IP</p><p>枚举值：</p><ul><li>true： 放开</li><li>false： 不放开</li></ul>
   */
  AllowAuto: boolean
}

/**
 * ioa用户源信息
 */
export interface SourceType {
  /**
   * 账号组来源
   */
  Source?: number
  /**
   * 账号组来源类型
   */
  Type?: string
  /**
   * 账号组来源名称
   */
  Name?: string
  /**
   * 区分ioa原来和iam-mini
   */
  Target?: string
}

/**
 * ModifyUserGroup返回参数结构体
 */
export interface ModifyUserGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUser返回参数结构体
 */
export interface CreateUserResponse {
  /**
   * <p>新建用户的ID</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSourceTypes请求参数结构体
 */
export type DescribeSourceTypesRequest = null

/**
 * DeleteOperationTasks请求参数结构体
 */
export interface DeleteOperationTasksRequest {
  /**
   * 运维任务ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * 应用资产信息
 */
export interface AppAsset {
  /**
   * <p>应用资产id</p>
   */
  Id?: number
  /**
   * <p>实例id</p>
   */
  InstanceId?: string
  /**
   * <p>资产名称</p>
   */
  Name?: string
  /**
   * <p>应用服务器id</p>
   */
  DeviceId?: number
  /**
   * <p>应用服务器账号id</p>
   */
  DeviceAccountId?: number
  /**
   * <p>应用资产类型。1-web应用</p>
   */
  Kind?: number
  /**
   * <p>客户端工具路径</p>
   */
  ClientAppPath?: string
  /**
   * <p>客户端工具类型</p>
   */
  ClientAppKind?: string
  /**
   * <p>客户端工具启动参数</p>
   */
  ClientAppArgs?: Array<string>
  /**
   * <p>应用资产url</p>
   */
  Url?: string
  /**
   * <p>托管状态</p><p>枚举值：</p><ul><li>0： 未托管</li><li>1： 已托管</li></ul>
   */
  BindStatus?: number
  /**
   * <p>应用服务器实例id</p>
   */
  DeviceInstanceId?: string
  /**
   * <p>应用服务器名称</p>
   */
  DeviceName?: string
  /**
   * <p>应用服务器账号名称</p>
   */
  DeviceAccountName?: string
  /**
   * <p>堡垒机实例id</p>
   */
  ResourceId?: string
  /**
   * <p>堡垒机实例信息</p>
   */
  Resource?: Resource
  /**
   * <p>网络域id</p>
   */
  DomainId?: string
  /**
   * <p>网络域名称</p>
   */
  DomainName?: string
  /**
   * <p>资产组信息</p>
   */
  GroupSet?: Array<Group>
  /**
   * <p>资产所属部门</p>
   */
  Department?: Department
  /**
   * <p>账号数量</p>
   */
  AccountCount?: number
  /**
   * <p>代填类型</p><p>枚举值：</p><ul><li>0： 不支持代填</li><li>1： 元素定位代填</li></ul>
   */
  AgentInputType?: number
  /**
   * <p>是否自动提交</p><p>枚举值：</p><ul><li>0： 不自动提交</li><li>1： 自动提交</li></ul>
   */
  AgentInputSubmit?: number
  /**
   * <p>用户名输入框选择器类型</p><p>枚举值：</p><ul><li>id： html标签id属性</li><li>name： html标签name属性</li><li>selector： css选择器</li><li>xpath： xpath</li></ul>
   */
  UserNameType?: string
  /**
   * <p>用户名输入框选择器属性</p>
   */
  UserNameValue?: string
  /**
   * <p>密码输入框选择器类型</p><p>枚举值：</p><ul><li>id： html标签id属性</li><li>name： html标签name属性</li><li>selector： css选择器</li><li>xpath： xpath</li></ul>
   */
  PasswordType?: string
  /**
   * <p>密码输入框选择器属性</p>
   */
  PasswordValue?: string
  /**
   * <p>提交按钮选择器类型，为空表示不支持自动提交</p><p>枚举值：</p><ul><li>id： html标签id属性</li><li>name： html标签name属性</li><li>selector： css选择器</li><li>xpath： xpath</li></ul>
   */
  SubmitType?: string
  /**
   * <p>提交按钮选择器属性值</p>
   */
  SubmitValue?: string
}

/**
 * DescribeAssetSyncStatus返回参数结构体
 */
export interface DescribeAssetSyncStatusResponse {
  /**
   * 资产同步结果
   */
  Status?: AssetSyncStatus
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyChangePwdTask返回参数结构体
 */
export interface ModifyChangePwdTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserGroups请求参数结构体
 */
export interface DescribeUserGroupsRequest {
  /**
   * 用户组ID集合
   */
  IdSet?: Array<number | bigint>
  /**
   * 用户组名，模糊查询,长度：0-64字符
   */
  Name?: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，缺省20，最大500
   */
  Limit?: number
  /**
   * 部门ID，用于过滤属于某个部门的用户组
   */
  DepartmentId?: string
}

/**
 * DisableClientTcpAccess请求参数结构体
 */
export interface DisableClientTcpAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * DescribeUserDirectory返回参数结构体
 */
export interface DescribeUserDirectoryResponse {
  /**
   * <p>用户目录集</p>
   */
  UserDirSet?: Array<UserDirectory>
  /**
   * <p>用户目录集总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAcl请求参数结构体
 */
export interface CreateAclRequest {
  /**
   * <p>权限名称，最大32字符，不能包含空白字符</p>
   */
  Name: string
  /**
   * <p>是否开启磁盘映射</p>
   */
  AllowDiskRedirect: boolean
  /**
   * <p>是否允许任意账号登录</p>
   */
  AllowAnyAccount: boolean
  /**
   * <p>是否开启剪贴板文件上行</p>
   */
  AllowClipFileUp?: boolean
  /**
   * <p>是否开启剪贴板文件下行</p>
   */
  AllowClipFileDown?: boolean
  /**
   * <p>是否开启剪贴板文本（含图片）上行</p>
   */
  AllowClipTextUp?: boolean
  /**
   * <p>是否开启剪贴板文本（含图片）下行</p>
   */
  AllowClipTextDown?: boolean
  /**
   * <p>是否开启 SFTP 文件上传</p>
   */
  AllowFileUp?: boolean
  /**
   * <p>文件传输上传大小限制（预留参数，目前暂未使用）</p><p>单位：Byte</p>
   */
  MaxFileUpSize?: number
  /**
   * <p>是否开启 SFTP 文件下载</p>
   */
  AllowFileDown?: boolean
  /**
   * <p>文件传输下载大小限制（预留参数，目前暂未使用）</p><p>单位：Byte</p>
   */
  MaxFileDownSize?: number
  /**
   * <p>关联的用户ID集合</p>
   */
  UserIdSet?: Array<number | bigint>
  /**
   * <p>关联的用户组ID</p>
   */
  UserGroupIdSet?: Array<number | bigint>
  /**
   * <p>关联的资产ID集合</p>
   */
  DeviceIdSet?: Array<number | bigint>
  /**
   * <p>关联的应用资产ID集合</p>
   */
  AppAssetIdSet?: Array<number | bigint>
  /**
   * <p>关联的资产组ID</p>
   */
  DeviceGroupIdSet?: Array<number | bigint>
  /**
   * <p>关联的账号</p>
   */
  AccountSet?: Array<string>
  /**
   * <p>关联的高危命令模板ID</p>
   */
  CmdTemplateIdSet?: Array<number | bigint>
  /**
   * <p>关联高危DB模板ID</p>
   */
  ACTemplateIdSet?: Array<string>
  /**
   * <p>是否开启rdp磁盘映射文件上传</p>
   */
  AllowDiskFileUp?: boolean
  /**
   * <p>是否开启rdp磁盘映射文件下载</p>
   */
  AllowDiskFileDown?: boolean
  /**
   * <p>是否开启rz sz文件上传</p>
   */
  AllowShellFileUp?: boolean
  /**
   * <p>是否开启rz sz文件下载</p>
   */
  AllowShellFileDown?: boolean
  /**
   * <p>是否开启 SFTP 文件删除</p>
   */
  AllowFileDel?: boolean
  /**
   * <p>访问权限生效时间，如:&quot;2021-09-22T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateFrom?: string
  /**
   * <p>访问权限失效时间，如:&quot;2021-09-23T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateTo?: string
  /**
   * <p>访问权限所属部门的ID</p>
   */
  DepartmentId?: string
  /**
   * <p>是否允许使用访问串，默认允许</p>
   */
  AllowAccessCredential?: boolean
  /**
   * <p>是否允许键盘记录</p>
   */
  AllowKeyboardLogger?: boolean
  /**
   * <p>访问串有效期最大时长，秒数，允许使用访问串时需大于0且必须为86400整数倍</p>
   */
  MaxAccessCredentialDuration?: number
}

/**
 * DescribeLoginEvent返回参数结构体
 */
export interface DescribeLoginEventResponse {
  /**
   * 登录日志列表
   */
  LoginEventSet?: Array<LoginEvent>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchSubtaskResultById返回参数结构体
 */
export interface SearchSubtaskResultByIdResponse {
  /**
   * 记录数
   */
  TotalCount?: number
  /**
   * 运维子任务执行结果
   */
  SubtaskResult?: Array<SubtaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchSubtaskResultById请求参数结构体
 */
export interface SearchSubtaskResultByIdRequest {
  /**
   * 运维任务名称
   */
  Name?: string
  /**
   * 查询偏移
   */
  Offset?: number
  /**
   * 分页的页内记录数，默认为20，最大200
   */
  Limit?: number
  /**
   * 运维父任务执行日志ID
   */
  Id?: string
  /**
   * 运维父任务执行状态。1 - 执行中，2 - 成功，3 - 失败，4 - 超时
   */
  Status?: Array<number | bigint>
}

/**
 * CreateDeviceGroup请求参数结构体
 */
export interface CreateDeviceGroupRequest {
  /**
   * 资产组名，最大长度32字符
   */
  Name: string
  /**
   * 资产组所属部门ID，如：1.2.3
   */
  DepartmentId?: string
}

/**
 * DisableExternalAccess请求参数结构体
 */
export interface DisableExternalAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * DisableWebAccess请求参数结构体
 */
export interface DisableWebAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * RunOperationTask返回参数结构体
 */
export interface RunOperationTaskResponse {
  /**
   * 子任务Id
   */
  SubTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDeviceGroupMembers请求参数结构体
 */
export interface DeleteDeviceGroupMembersRequest {
  /**
   * 资产组ID
   */
  Id: number
  /**
   * 需要删除的资产ID集合
   */
  MemberIdSet: Array<number | bigint>
}

/**
 * 运维任务信息
 */
export interface OperationTask {
  /**
   * <p>运维任务主键ID</p>
   */
  Id?: number
  /**
   * <p>运维任务ID</p>
   */
  OperationId?: string
  /**
   * <p>运维任务名称</p>
   */
  Name?: string
  /**
   * <p>创建用户</p>
   */
  UserName?: string
  /**
   * <p>运维人员姓名</p>
   */
  RealName?: string
  /**
   * <p>任务类型，1 - 手工执行任务， 2 - 周期性任务</p>
   */
  Type?: number
  /**
   * <p>周期性任务执行间隔时间</p><p>单位：天</p>
   */
  Period?: number
  /**
   * <p>下次执行时间</p>
   */
  NextTime?: string
  /**
   * <p>首次执行时间</p>
   */
  FirstTime?: string
}

/**
 * SearchCommand返回参数结构体
 */
export interface SearchCommandResponse {
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>命令列表</p>
   */
  Commands?: Array<SearchCommandResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeChangePwdTask返回参数结构体
 */
export interface DescribeChangePwdTaskResponse {
  /**
   * <p>任务详情</p>
   */
  Tasks?: Array<ChangePwdTaskInfo>
  /**
   * <p>任务总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 系统安全设置
 */
export interface SecuritySetting {
  /**
   * 认证方式设置
   */
  AuthMode?: AuthModeSetting
  /**
   * 密码安全设置
   */
  Password?: PasswordSetting
  /**
   * 登录安全设置
   */
  Login?: LoginSetting
  /**
   * LDAP配置信息
   */
  LDAP?: LDAPSetting
  /**
   * OAuth配置信息
   */
  OAuth?: OAuthSetting
  /**
   * 国密认证方式设置
   */
  AuthModeGM?: AuthModeSetting
  /**
   * 资产重连次数
   */
  Reconnection?: ReconnectionSetting
  /**
   * 大区环境网络设置
   */
  EnvInternetAccess?: EnvInternetAccessSetting
}

/**
 * CreateOperationTask返回参数结构体
 */
export interface CreateOperationTaskResponse {
  /**
   * 运维任务ID
   */
  TaskId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAcl返回参数结构体
 */
export interface CreateAclResponse {
  /**
   * <p>新建成功的访问权限ID</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAcls返回参数结构体
 */
export interface DescribeAclsResponse {
  /**
   * <p>访问权限总数</p>
   */
  TotalCount?: number
  /**
   * <p>访问权限列表</p>
   */
  AclSet?: Array<Acl>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 部门列表
 */
export interface Departments {
  /**
   * 部门列表
   */
  DepartmentSet?: Array<Department>
  /**
   * 是否开启了部门管理 true - 已开启, false - 未开启
   */
  Enabled?: boolean
  /**
   * 当前操作UIN是否是根部门管理员
   */
  RootManager?: boolean
}

/**
 * DisableClientTcpAccess返回参数结构体
 */
export interface DisableClientTcpAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUser请求参数结构体
 */
export interface ModifyUserRequest {
  /**
   * <p>用户ID</p>
   */
  Id: number
  /**
   * <p>用户姓名，最大长度20个字符，不能包含空格</p>
   */
  RealName: string
  /**
   * <p>按照&quot;国家地区代码|手机号&quot;的格式输入。如: &quot;+86|xxxxxxxx&quot;</p>
   */
  Phone?: string
  /**
   * <p>电子邮件</p>
   */
  Email?: string
  /**
   * <p>用户生效时间，如:&quot;2021-09-22T00:00:00+00:00&quot;<br>生效、失效时间不填则用户长期有效</p>
   */
  ValidateFrom?: string
  /**
   * <p>用户失效时间，如:&quot;2021-09-23T00:00:00+00:00&quot;<br>生效、失效时间不填则用户长期有效</p>
   */
  ValidateTo?: string
  /**
   * <p>所属用户组ID集合</p>
   */
  GroupIdSet?: Array<number | bigint>
  /**
   * <p>认证方式，0 - 本地，1 - LDAP，2 - OAuth 不传则默认为0</p>
   */
  AuthType?: number
  /**
   * <p>访问时间段限制， 由0、1组成的字符串，长度168(7 × 24)，代表该用户在一周中允许访问的时间段。字符串中第N个字符代表在一周中的第N个小时， 0 - 代表不允许访问，1 - 代表允许访问</p>
   */
  ValidateTime?: string
  /**
   * <p>用户所属部门的ID，如1.2.3</p>
   */
  DepartmentId?: string
}

/**
 * CreateCmdTemplate返回参数结构体
 */
export interface CreateCmdTemplateResponse {
  /**
   * 新建成功后返回的记录ID
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteOperationTasks返回参数结构体
 */
export interface DeleteOperationTasksResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 命令集合
 */
export interface Command {
  /**
   * <p>命令</p>
   */
  Cmd?: string
  /**
   * <p>命令输入的时间</p>
   */
  Time?: string
  /**
   * <p>命令执行时间相对于所属会话开始时间的偏移量，单位ms</p>
   */
  TimeOffset?: number
  /**
   * <p>命令执行情况，1--已放行，2--已阻断，3--确认</p>
   */
  Action?: number
  /**
   * <p>会话id</p>
   */
  Sid?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>设备account</p>
   */
  Account?: string
  /**
   * <p>设备ip</p>
   */
  InstanceId?: string
  /**
   * <p>source ip</p>
   */
  FromIp?: string
  /**
   * <p>该命令所属会话的会话开始时间</p>
   */
  SessTime?: string
  /**
   * <p>该命令所属会话的会话开始时间</p>
   */
  SessionTime?: string
  /**
   * <p>复核时间</p>
   */
  ConfirmTime?: string
  /**
   * <p>用户部门id</p>
   */
  UserDepartmentId?: string
  /**
   * <p>用户部门name</p>
   */
  UserDepartmentName?: string
  /**
   * <p>设备部门id</p>
   */
  DeviceDepartmentId?: string
  /**
   * <p>设备部门name</p>
   */
  DeviceDepartmentName?: string
  /**
   * <p>会话大小</p>
   */
  Size?: number
  /**
   * <p>签名值</p>
   */
  SignValue?: string
  /**
   * <p>资产类型</p>
   */
  DeviceKind?: string
}

/**
 * ModifyAcl请求参数结构体
 */
export interface ModifyAclRequest {
  /**
   * <p>访问权限名称，最大32字符，不能包含空白字符</p>
   */
  Name: string
  /**
   * <p>是否开启磁盘映射</p>
   */
  AllowDiskRedirect: boolean
  /**
   * <p>是否允许任意账号登录</p>
   */
  AllowAnyAccount: boolean
  /**
   * <p>访问权限ID</p>
   */
  Id: number
  /**
   * <p>是否开启剪贴板文件上行，不传时默认为false</p>
   */
  AllowClipFileUp?: boolean
  /**
   * <p>是否开启剪贴板文件下行，不传时默认为false</p>
   */
  AllowClipFileDown?: boolean
  /**
   * <p>是否开启剪贴板文本（含图片）上行，不传时默认为false</p>
   */
  AllowClipTextUp?: boolean
  /**
   * <p>是否开启剪贴板文本（含图片）下行，不传时默认为false</p>
   */
  AllowClipTextDown?: boolean
  /**
   * <p>是否开启文件传输上传，不传时默认为false</p>
   */
  AllowFileUp?: boolean
  /**
   * <p>文件传输上传大小限制（预留参数，目前暂未使用），不传时默认为0</p><p>单位：Byte</p>
   */
  MaxFileUpSize?: number
  /**
   * <p>是否开启文件传输下载，不传时默认为false</p>
   */
  AllowFileDown?: boolean
  /**
   * <p>文件传输下载大小限制（预留参数，目前暂未使用），不传时默认为0</p><p>单位：Byte</p>
   */
  MaxFileDownSize?: number
  /**
   * <p>关联的用户ID</p>
   */
  UserIdSet?: Array<number | bigint>
  /**
   * <p>关联的用户组ID</p>
   */
  UserGroupIdSet?: Array<number | bigint>
  /**
   * <p>关联的资产ID</p>
   */
  DeviceIdSet?: Array<number | bigint>
  /**
   * <p>关联的应用资产ID集合，不传时表示不选择任何应用资产</p>
   */
  AppAssetIdSet?: Array<number | bigint>
  /**
   * <p>关联的资产组ID，不传时表示不选择任何资产组</p>
   */
  DeviceGroupIdSet?: Array<number | bigint>
  /**
   * <p>关联的资产账号，不传时表示不选择任何资产账号</p>
   */
  AccountSet?: Array<string>
  /**
   * <p>关联的高危命令模板ID，不传时表示不选择任何模板</p>
   */
  CmdTemplateIdSet?: Array<number | bigint>
  /**
   * <p>关联高危DB模板ID，不传时表示不选择任何模板</p>
   */
  ACTemplateIdSet?: Array<string>
  /**
   * <p>是否开启 RDP 磁盘映射文件上传，不传时默认为false</p>
   */
  AllowDiskFileUp?: boolean
  /**
   * <p>是否开启 RDP 磁盘映射文件下载，不传时默认为false</p>
   */
  AllowDiskFileDown?: boolean
  /**
   * <p>是否开启rz sz文件上传，不传时默认为false</p>
   */
  AllowShellFileUp?: boolean
  /**
   * <p>是否开启rz sz文件下载，不传时默认为false</p>
   */
  AllowShellFileDown?: boolean
  /**
   * <p>是否开启 SFTP 文件删除，不传时默认为false</p>
   */
  AllowFileDel?: boolean
  /**
   * <p>访问权限生效时间，如:&quot;2021-09-22T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateFrom?: string
  /**
   * <p>访问权限失效时间，如:&quot;2021-09-23T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateTo?: string
  /**
   * <p>权限所属部门的ID，如：1.2.3</p>
   */
  DepartmentId?: string
  /**
   * <p>是否允许使用访问串，不传时默认为true</p>
   */
  AllowAccessCredential?: boolean
  /**
   * <p>是否允许键盘记录，不传时默认为false</p>
   */
  AllowKeyboardLogger?: boolean
  /**
   * <p>访问串有效期最大时长，秒数，允许使用访问串时需大于0且必须为86400整数倍，不传时默认为9999天对应的秒数</p>
   */
  MaxAccessCredentialDuration?: number
}

/**
 * SearchAuditLog请求参数结构体
 */
export interface SearchAuditLogRequest {
  /**
   * 开始时间，不得早于当前时间的180天前
   */
  StartTime: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 操作类型
   */
  OperationSet?: Array<number | bigint>
  /**
   * 会话类型
   */
  ProtocolSet?: Array<string>
  /**
   * 偏移量
   */
  Offset?: number
  /**
   * 每页容量，默认为20，最大200
   */
  Limit?: number
}

/**
 * 密码要求设置。
 */
export interface PasswordSetting {
  /**
   * 密码最小长度，8-20，默认8。
   */
  MinLength?: number
  /**
   * 密码复杂度，0不限制，1包含字母和数字，2至少包括大写字母、小写字母、数字、特殊符号，默认2。
   */
  Complexity?: number
  /**
   * 密码有效期，0不限制，30天，90天，180天。
   */
  ValidTerm?: number
  /**
   * 检查最近n次密码设置是否存在相同密码，2-10，默认5。
   */
  CheckHistory?: number
}

/**
 * CreateResource返回参数结构体
 */
export interface CreateResourceResponse {
  /**
   * <p>实例Id</p>
   */
  ResourceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyResource请求参数结构体
 */
export interface ModifyResourceRequest {
  /**
   * <p>需要开通服务的资源ID</p>
   */
  ResourceId: string
  /**
   * <p>状态</p>
   * @deprecated
   */
  Status?: string
  /**
   * <p>实例版本</p>
   */
  ResourceEdition?: string
  /**
   * <p>资源节点数</p>
   */
  ResourceNode?: number
  /**
   * <p>自动续费</p>
   */
  AutoRenewFlag?: number
  /**
   * <p>带宽扩展包个数(4M)</p>
   */
  PackageBandwidth?: number
  /**
   * <p>授权点数扩展包个数(50点)</p>
   */
  PackageNode?: number
  /**
   * <p>日志投递</p>
   */
  LogDelivery?: number
  /**
   * <p>零信任堡垒机功能包</p><p>枚举值：</p><ul><li>0： 不开通</li><li>1： 付费版（含 20 用户 / 10Mbps 带宽）</li></ul><p>默认值：0</p>
   */
  IOAResource?: number
  /**
   * <p>零信任用户扩展包，1 个 = 20 用户</p><p>取值范围：[0, 999]</p>
   */
  PackageIOAUserCount?: number
  /**
   * <p>零信任带宽扩展包，1 个 = 4Mbps</p><p>取值范围：[0, 509]</p>
   */
  PackageIOABandwidth?: number
}

/**
 * DeleteUsers返回参数结构体
 */
export interface DeleteUsersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchCommandBySid返回参数结构体
 */
export interface SearchCommandBySidResponse {
  /**
   * <p>总记录数</p>
   */
  TotalCount?: number
  /**
   * <p>命令列表</p>
   */
  CommandSet?: Array<Command>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资产同步状态
 */
export interface AssetSyncStatus {
  /**
   * 上一次同步完成的时间
   */
  LastTime?: string
  /**
   * 上一次同步的结果。 0 - 从未进行, 1 - 成功， 2 - 失败
   */
  LastStatus?: number
  /**
   * 同步任务是否正在进行中
   */
  InProcess?: boolean
  /**
   * 任务错误消息
   */
  ErrMsg?: string
}

/**
 * DescribeResources返回参数结构体
 */
export interface DescribeResourcesResponse {
  /**
   * <p>堡垒机资源列表</p>
   */
  ResourceSet?: Array<Resource>
  /**
   * <p>堡垒机资源数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUsers请求参数结构体
 */
export interface DescribeUsersRequest {
  /**
   * 如果IdSet不为空，则忽略其他参数
   */
  IdSet?: Array<number | bigint>
  /**
   * 模糊查询，IdSet、UserName、Phone为空时才生效，对用户名和姓名进行模糊查询
   */
  Name?: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，默认20, 最大500
   */
  Limit?: number
  /**
   * 精确查询，IdSet为空时才生效
   */
  UserName?: string
  /**
   * 精确查询，IdSet、UserName为空时才生效。
大陆手机号直接填写，如果是其他国家、地区号码,按照"国家地区代码|手机号"的格式输入。如: "+852|xxxxxxxx"
   */
  Phone?: string
  /**
   * 邮箱，精确查询
   */
  Email?: string
  /**
   * 查询具有指定资产ID访问权限的用户
   */
  AuthorizedDeviceIdSet?: Array<number | bigint>
  /**
   * 查询具有指定应用资产ID访问权限的用户
   */
  AuthorizedAppAssetIdSet?: Array<number | bigint>
  /**
   * 认证方式，0 - 本地, 1 - LDAP, 2 - OAuth, 3-ioa 不传为全部
   */
  AuthTypeSet?: Array<number | bigint>
  /**
   * 部门ID，用于过滤属于某个部门的用户
   */
  DepartmentId?: string
  /**
   * 参数过滤数组

   */
  Filters?: Array<Filter>
  /**
   * 是否获取cam用户, 0-否，1-是
   */
  IsCamUser?: number
  /**
   * 用户来源，0-bh，1-ioa,不传为全部
   */
  UserFromSet?: Array<number | bigint>
}

/**
 * DeployResource请求参数结构体
 */
export interface DeployResourceRequest {
  /**
   * <p>需要开通服务的资源ID</p>
   */
  ResourceId: string
  /**
   * <p>需要开通服务的地域</p>
   */
  ApCode: string
  /**
   * <p>子网所在可用区</p>
   */
  Zone: string
  /**
   * <p>需要开通服务的VPC</p>
   */
  VpcId: string
  /**
   * <p>需要开通服务的子网ID，此字段即将废除，请填写DeploySubnets包含的子网</p>
   */
  SubnetId: string
  /**
   * <p>需要开通服务的子网网段，此字段即将废除，请填写DeploySubnets包含的子网</p>
   */
  CidrBlock: string
  /**
   * <p>需要开通服务的VPC名称</p>
   */
  VpcName?: string
  /**
   * <p>需要开通服务的VPC对应的网段</p>
   */
  VpcCidrBlock?: string
  /**
   * <p>需要开通服务的子网名称，此字段即将废除，请填写DeploySubnets包含的子网</p>
   */
  SubnetName?: string
  /**
   * <p>需要开通实例所属的CDC集群ID</p>
   */
  CdcClusterId?: string
  /**
   * <p>开通堡垒机指定共享的clbId</p>
   */
  ShareClbId?: string
  /**
   * <p>0-关闭web访问堡垒机，1-开启web访问堡垒机</p>
   */
  WebAccess?: number
  /**
   * <p>0-关闭客户端访问堡垒机，1-开启客户端访问堡垒机</p>
   */
  ClientAccess?: number
  /**
   * <p>0-关闭内网访问堡垒机，1-开启内网访问堡垒机</p>
   */
  IntranetAccess?: number
  /**
   * <p>0-关闭公网访问堡垒机，1-开启公网访问堡垒机</p>
   */
  ExternalAccess?: number
  /**
   * <p>开通堡垒机的子网信息，最多支持2个子网</p>
   */
  DeploySubnets?: Array<ParamInitResourceSubnet>
  /**
   * <p>开通内网访问的VPC ID</p>
   */
  IntranetVpcId?: string
  /**
   * <p>开通内网访问的VPC 网段</p>
   */
  IntranetVpcCidrBlock?: string
  /**
   * <p>开通内网访问的VPC名称</p>
   */
  IntranetVpcName?: string
  /**
   * <p>开通内网访问的子网信息，最多支持2个子网</p>
   */
  IntranetSubnets?: Array<ParamInitResourceSubnet>
}

/**
 * EnableClientTcpAccess返回参数结构体
 */
export interface EnableClientTcpAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资产同步标志
 */
export interface AssetSyncFlags {
  /**
   * 是否已完成角色授权
   */
  RoleGranted?: boolean
  /**
   * 是否已开启自动资产同步
   */
  AutoSync?: boolean
}

/**
 * CreateCmdTemplate请求参数结构体
 */
export interface CreateCmdTemplateRequest {
  /**
   * 模板名，最大长度32字符，不能包含空白字符
   */
  Name: string
  /**
   * 命令列表，\n分隔，最大长度32768字节
   */
  CmdList: string
  /**
   * 标识CmdList字段前端是否为base64加密传值.0:表示非base64加密1:表示是base64加密
   */
  Encoding?: number
}

/**
 * ModifyOAuthSetting请求参数结构体
 */
export interface ModifyOAuthSettingRequest {
  /**
   * 是否开启OAuth认证，false-不开启，true-开启。
   */
  Enable: boolean
  /**
   * OAuth认证方式。
   */
  AuthMethod?: string
  /**
   * OAuth认证客户端Id
   */
  ClientId?: string
  /**
   * OAuth认证客户端密钥
   */
  ClientSecret?: string
  /**
   * 获取OAuth认证授权码URL
   */
  CodeUrl?: string
  /**
   * 获取OAuth令牌URL
   */
  TokenUrl?: string
  /**
   * 获取OAuth用户信息URL
   */
  UserInfoUrl?: string
  /**
   * 使用Okta认证时指定范围。为空时默认使用 openid、profile、email。
   */
  Scopes?: Array<string>
}

/**
 * ModifyCmdTemplate返回参数结构体
 */
export interface ModifyCmdTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserDirectory返回参数结构体
 */
export interface ModifyUserDirectoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceCount返回参数结构体
 */
export interface DescribeDeviceCountResponse {
  /**
   * 主机总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetDeviceAccountPrivateKey请求参数结构体
 */
export interface ResetDeviceAccountPrivateKeyRequest {
  /**
   * ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * DeleteUserDirectory返回参数结构体
 */
export interface DeleteUserDirectoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAssetSyncJob返回参数结构体
 */
export interface CreateAssetSyncJobResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceAccountPrivateKey请求参数结构体
 */
export interface BindDeviceAccountPrivateKeyRequest {
  /**
   * 主机账号ID
   */
  Id: number
  /**
   * 主机账号私钥，最小长度128字节，最大长度8192字节
   */
  PrivateKey: string
  /**
   * 主机账号私钥口令，最大长度256字节
   */
  PrivateKeyPassword?: string
}

/**
 * DescribeDeviceCountSummary请求参数结构体
 */
export type DescribeDeviceCountSummaryRequest = null

/**
 * ModifyLDAPSetting请求参数结构体
 */
export interface ModifyLDAPSettingRequest {
  /**
   * <p>是否开启LDAP认证，false-不开启，true-开启</p>
   */
  Enable: boolean
  /**
   * <p>服务器地址</p>
   */
  Ip?: string
  /**
   * <p>备用服务器地址</p>
   */
  IpBackup?: string
  /**
   * <p>服务端口</p>
   */
  Port?: number
  /**
   * <p>是否开启SSL，false-不开启，true-开启</p>
   */
  EnableSSL?: boolean
  /**
   * <p>Base DN</p>
   */
  BaseDN?: string
  /**
   * <p>管理员账号</p>
   */
  AdminAccount?: string
  /**
   * <p>管理员密码</p>
   */
  AdminPassword?: string
  /**
   * <p>用户属性</p>
   */
  AttributeUser?: string
  /**
   * <p>用户名属性</p>
   */
  AttributeUserName?: string
  /**
   * <p>自动同步，false-不开启，true-开启</p>
   */
  AutoSync?: boolean
  /**
   * <p>覆盖用户信息，false-不开启，true-开启</p>
   */
  Overwrite?: boolean
  /**
   * <p>同步周期</p><p>取值范围：[30, 60000]</p><p>单位：分</p>
   */
  SyncPeriod?: number
  /**
   * <p>是否同步全部，false-不开启，true-开启</p>
   */
  SyncAll?: boolean
  /**
   * <p>同步OU列表，SyncAll为false时必传</p>
   */
  SyncUnitSet?: Array<string>
  /**
   * <p>组织单元属性</p>
   */
  AttributeUnit?: string
  /**
   * <p>用户姓名属性</p>
   */
  AttributeRealName?: string
  /**
   * <p>手机号属性</p>
   */
  AttributePhone?: string
  /**
   * <p>邮箱属性</p>
   */
  AttributeEmail?: string
  /**
   * <p>网络域Id</p>
   */
  DomainId?: string
  /**
   * <p>堡垒机实例ID</p>
   */
  ResourceId?: string
}

/**
 * ModifyChangePwdTask请求参数结构体
 */
export interface ModifyChangePwdTaskRequest {
  /**
   * <p>改密任务id</p>
   */
  OperationId: string
  /**
   * <p>改密资产id列表</p>
   */
  DeviceIdSet: Array<number | bigint>
  /**
   * <p>改密资产的账号列表</p>
   */
  AccountSet: Array<string>
  /**
   * <p>修改类型：1：修改任务信息  2：关联任务资产账号</p>
   */
  ModifyType: number
  /**
   * <p>改密方式。1：使用执行账号修改密码；2：修改自身密码</p>
   */
  ChangeMethod: number
  /**
   * <p>密码生成方式。 1:自动生成相同密码 2:自动生成不同密码 3:手动指定相同密码</p>
   */
  AuthGenerationStrategy: number
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>所属部门ID，&quot;1,2,3&quot;</p>
   */
  DepartmentId?: string
  /**
   * <p>任务的执行账号</p>
   */
  RunAccount?: string
  /**
   * <p>密码，手动指定密码时必传。</p>
   */
  Password?: string
  /**
   * <p>密码限制长度，自动生成密码必传。</p>
   */
  PasswordLength?: number
  /**
   * <p>密码包含小写字母，0：否，1：是。</p>
   */
  SmallLetter?: number
  /**
   * <p>密码包含大写字母，0：否，1：是。</p>
   */
  BigLetter?: number
  /**
   * <p>密码包含数字，0：否，1：是。</p>
   */
  Digit?: number
  /**
   * <p>密码包含的特殊字符（base64编码），包含：^[-_#();%~!+=]*$</p>
   */
  Symbol?: string
  /**
   * <p>改密完成通知。0：不通知 1：通知</p>
   */
  CompleteNotify?: number
  /**
   * <p>通知邮箱</p>
   */
  NotifyEmails?: Array<string>
  /**
   * <p>加密压缩文件密码</p>
   */
  FilePassword?: string
  /**
   * <p>任务类型， 4：手工执行  5：周期自动执行</p>
   */
  Type?: number
  /**
   * <p>周期任务周期，单位天（大于等于 1，小于等于 365）</p>
   */
  Period?: number
  /**
   * <p>周期任务首次执行时间</p>
   */
  FirstTime?: string
  /**
   * <p>改密任务类别</p><p>枚举值：</p><ul><li>0： Linux 类型改密任务</li><li>1： Windows 类型改密任务</li></ul><p>默认值：0</p>
   */
  Category?: number
  /**
   * <p>改密任务协议类型</p><p>枚举值：</p><ul><li>0： 未定义，Linux 改密任务类型默认值</li><li>1： Windows OpenSSH 协议</li></ul><p>默认值：0</p>
   */
  Protocol?: number
  /**
   * <p>改密协议端口号，Linux 改密类型协议端口号需设置为0</p><p>取值范围：[0, 65535]</p><p>默认值：0</p>
   */
  Port?: number
}

/**
 * CreateAssetSyncJob请求参数结构体
 */
export interface CreateAssetSyncJobRequest {
  /**
   * 同步资产类别，1 - 主机资产, 2 - 数据库资产，3-容器资产
   */
  Category: number
}

/**
 * 运维工单
 */
export interface Ticket {
  /**
   * <p>数据库主键</p>
   */
  Id?: number
  /**
   * <p>工单ID,id-s3ed4r5e</p>
   */
  TicketId?: string
  /**
   * <p>工单类型，0-运维访问工单，1-权限工单, 2-数据库变更工单,3-自动执行命令/脚本工单</p>
   */
  TicketType?: number
  /**
   * <p>acl权限</p>
   */
  Acl?: Acl
  /**
   * <p>运维开始时间</p>
   */
  StartTime?: string
  /**
   * <p>运维结束时间</p>
   */
  EndTime?: string
  /**
   * <p>工单状态，0待提交(草稿)，1待审批，2批准，3已执行，4驳回,5删除，6过期</p>
   */
  Status?: number
  /**
   * <p>申请时间</p>
   */
  ApplyTime?: string
  /**
   * <p>申请人用户Id</p>
   */
  ApplyUser?: number
  /**
   * <p>审批人uin</p>
   */
  ApproveUser?: string
  /**
   * <p>工单审批备注</p>
   */
  ApproveDesc?: string
  /**
   * <p>acl权限Id</p>
   */
  AclId?: number
  /**
   * <p>待审批状态下，可以审批的人</p>
   */
  ApproveUserSet?: Array<string>
  /**
   * <p>审批人信息</p>
   */
  ApproveUserInfoSet?: Array<DepartmentManagerUser>
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>申请权限</p>
   */
  Name?: string
  /**
   * <p>审批时间</p>
   */
  ApproveTime?: string
  /**
   * <p>部门ID</p>
   */
  DepartmentId?: string
  /**
   * <p>部门名称</p>
   */
  DepartmentName?: string
  /**
   * <p>部门Sequence</p>
   */
  DepartmentSequence?: number
  /**
   * <p>申请人用户名</p>
   */
  ApplyUserName?: string
  /**
   * <p>申请人真实姓名</p>
   */
  ApplyRealName?: string
  /**
   * <p>申请时间戳，微妙</p>
   */
  ApplyTimeVersion?: number
}

/**
 * 组信息，用于用户组、主机组
 */
export interface Group {
  /**
   * <p>组ID</p>
   */
  Id?: number
  /**
   * <p>组名称</p>
   */
  Name?: string
  /**
   * <p>所属部门信息</p>
   */
  Department?: Department
  /**
   * <p>个数</p>
   */
  Count?: number
}

/**
 * UnlockUser返回参数结构体
 */
export interface UnlockUserResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableWebAccess请求参数结构体
 */
export interface EnableWebAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * DescribeAssetSyncStatus请求参数结构体
 */
export interface DescribeAssetSyncStatusRequest {
  /**
   * 查询的资产同步类型。1 -主机资产， 2 - 数据库资产
   */
  Category: number
}

/**
 * 负载均衡
 */
export interface Clb {
  /**
   * 负载均衡IP
   */
  ClbIp?: string
}

/**
 * AccessDevices返回参数结构体
 */
export interface AccessDevicesResponse {
  /**
   * 认证信息
   */
  AccessInfo?: AccessInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUsers请求参数结构体
 */
export interface DeleteUsersRequest {
  /**
   * 待删除的用户ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * DeleteDeviceAccounts请求参数结构体
 */
export interface DeleteDeviceAccountsRequest {
  /**
   * 待删除的ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * SearchTaskResult请求参数结构体
 */
export interface SearchTaskResultRequest {
  /**
   * <p>搜索区间的开始时间，缺省时取结束时间前7天（含结束时间当日）</p>
   */
  StartTime?: string
  /**
   * <p>搜索区间的结束时间。未指定时，默认取当前时间</p>
   */
  EndTime?: string
  /**
   * <p>运维任务ID</p>
   */
  OperationId?: string
  /**
   * <p>运维任务名称</p>
   */
  Name?: string
  /**
   * <p>用户名，长度不超过20</p>
   */
  UserName?: string
  /**
   * <p>姓名，长度不超过20</p>
   */
  RealName?: string
  /**
   * <p>任务类型<br>1 手工运维任务<br>2 定时任务<br>3 账号推送任务</p>
   */
  TaskType?: Array<number | bigint>
  /**
   * <p>查询偏移</p>
   */
  Offset?: number
  /**
   * <p>分页的页内记录数，默认为20，最大200</p>
   */
  Limit?: number
  /**
   * <p>任务类别</p><p>枚举值：</p><ul><li>0： Linux 类型任务</li><li>1： Windows 类型任务</li></ul>
   */
  Category?: Array<number | bigint>
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>1： 执行中</li><li>2： 成功</li><li>3： 失败</li><li>4： 部分成功</li></ul>
   */
  Status?: Array<number | bigint>
}

/**
 * 认证方式设置
 */
export interface AuthModeSetting {
  /**
   * 双因子认证，0-不开启，1-OTP，2-短信
   */
  AuthMode?: number
}

/**
 * DeleteDeviceGroupMembers返回参数结构体
 */
export interface DeleteDeviceGroupMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDeviceGroup返回参数结构体
 */
export interface ModifyDeviceGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyOAuthSetting返回参数结构体
 */
export interface ModifyOAuthSettingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeOperationTask请求参数结构体
 */
export interface DescribeOperationTaskRequest {
  /**
   * 运维任务名称
   */
  Name?: string
  /**
   * 运维任务类型，1 - 手工执行任务， 2 - 周期性任务
   */
  Type?: number
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数，默认20
   */
  Limit?: number
}

/**
 * 登录安全设置
 */
export interface LoginSetting {
  /**
   * <p>登录会话超时时间</p><p>取值范围：[10, 1440]</p><p>单位：分</p><p>该字段准备废弃，推荐使用Timeout</p>
   */
  TimeOut: number
  /**
   * <p>连续密码错误次数，超过锁定账号，3-5</p>
   */
  LockThreshold: number
  /**
   * <p>账号锁定时长，10分钟，20分钟，30分钟</p>
   */
  LockTime: number
  /**
   * <p>用户多少天不活跃，账号自动锁定</p>
   */
  InactiveUserLock?: number
  /**
   * <p>运维账号单点登录开关：0-关闭，1-开启</p>
   */
  EnableSingleLogin?: number
  /**
   * <p>主机指纹校验开关</p><p>枚举值：</p><ul><li>0： 关闭</li><li>1： 开启</li></ul>
   */
  EnableDeviceFingerprintVerify?: number
  /**
   * <p>登录会话超时时间</p><p>取值范围：[10, 1440]</p><p>单位：分</p>
   */
  Timeout?: number
}

/**
 * DescribeLDAPUnitSet返回参数结构体
 */
export interface DescribeLDAPUnitSetResponse {
  /**
   * <p>ou 列表</p>
   */
  UnitSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserGroupMembers返回参数结构体
 */
export interface DescribeUserGroupMembersResponse {
  /**
   * 用户组成员总数
   */
  TotalCount?: number
  /**
   * 用户组成员列表
   */
  UserSet?: Array<User>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户目录信息
 */
export interface UserDirectory {
  /**
   * <p>目录id</p>
   */
  Id?: number
  /**
   * <p>ioa目录id</p>
   */
  DirId?: number
  /**
   * <p>ioa目录名称</p>
   */
  DirName?: string
  /**
   * <p>ioa关联用户源类型</p>
   */
  Source?: number
  /**
   * <p>ioa关联用户源名称</p>
   */
  SourceName?: string
  /**
   * <p>目录包含用户数</p>
   */
  UserTotal?: number
  /**
   * <p>目录接入时间</p>
   */
  CreateTime?: string
  /**
   * <p>目录下的组织细节信息</p>
   */
  UserOrgSet?: Array<UserOrg>
  /**
   * <p>是否开启自动同步</p>
   */
  AutoSync?: boolean
  /**
   * <p>同步周期（5段式 crontab 表达式）</p>
   */
  SyncCron?: string
  /**
   * <p>下次同步时间</p><p>参数格式：2026-06-05T11:30:00+08:00</p>
   */
  NextSyncTime?: string
}

/**
 * 运维子任务执行结果
 */
export interface SubtaskResult {
  /**
   * 执行日志ID
   */
  Id?: string
  /**
   * 执行主机实例ID
   */
  InstanceId?: string
  /**
   * 执行主机名称
   * @deprecated
   */
  Name?: string
  /**
   * 执行主机地域
   */
  ApCode?: string
  /**
   * 执行主机外网IP
   */
  PublicIp?: string
  /**
   * 执行主机内网IP
   */
  PrivateIp?: string
  /**
   * 运维任务状态 1 - 执行中，2 - 成功， 3 - 失败，4 - 超时
   */
  Status?: number
  /**
   * 运维任务失败原因
   */
  Reason?: string
  /**
   * 运维任务命令退出码
   */
  ExitCode?: number
  /**
   * 运维任务开始时间
   */
  StartTime?: string
  /**
   * 运维任务结束时间
   */
  EndTime?: string
  /**
   * 运维任务执行结果输出。默认超出16384字节的内容会被自动截断
   */
  StdOut?: string
  /**
   * 运维任务执行结果错误
   */
  StdErr?: string
  /**
   * 资产名
   */
  DeviceName?: string
  /**
   * 资产账号
   */
  Account?: string
}

/**
 * DescribeSecuritySetting返回参数结构体
 */
export interface DescribeSecuritySettingResponse {
  /**
   * 无
   */
  SecuritySetting?: SecuritySetting
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceGroups请求参数结构体
 */
export interface DescribeDeviceGroupsRequest {
  /**
   * 资产组ID集合
   */
  IdSet?: Array<number | bigint>
  /**
   * 资产组名，最长64个字符，模糊查询
   */
  Name?: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，缺省20，最大500
   */
  Limit?: number
  /**
   * 部门ID，用于过滤属于某个部门的资产组
   */
  DepartmentId?: string
}

/**
 * ModifyAccessWhiteListRule请求参数结构体
 */
export interface ModifyAccessWhiteListRuleRequest {
  /**
   * 白名单规则ID
   */
  Id: number
  /**
   * ip或网段信息，如10.10.10.1或10.10.10.0/24，最大长度40字节
   */
  Source: string
  /**
   * 备注信息，最大长度64字符。
   */
  Remark?: string
}

/**
 * SearchSessionCommand返回参数结构体
 */
export interface SearchSessionCommandResponse {
  /**
   * 记录总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAccessWhiteListRules请求参数结构体
 */
export interface DeleteAccessWhiteListRulesRequest {
  /**
   * 待删除的ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * CheckLDAPConnection请求参数结构体
 */
export interface CheckLDAPConnectionRequest {
  /**
   * <p>是否开启LDAP认证，必须为true</p>
   */
  Enable: boolean
  /**
   * <p>服务器地址</p>
   */
  Ip: string
  /**
   * <p>服务端口</p>
   */
  Port: number
  /**
   * <p>是否开启SSL，false-不开启，true-开启</p>
   */
  EnableSSL: boolean
  /**
   * <p>Base DN</p>
   */
  BaseDN: string
  /**
   * <p>管理员账号</p>
   */
  AdminAccount: string
  /**
   * <p>管理员密码</p>
   */
  AdminPassword: string
  /**
   * <p>备用服务器地址</p>
   */
  IpBackup?: string
  /**
   * <p>网络域id</p>
   */
  DomainId?: string
  /**
   * <p>用户名称映射属性</p>
   */
  AttributeUserName?: string
  /**
   * <p>堡垒机实例ID</p>
   */
  ResourceId?: string
}

/**
 * 用户信息
 */
export interface User {
  /**
   * 用户名,1 - 128个字符 必须以英文字母开头，只能由a-zA-Z0-9以及+=,.@_-组成，支持邮箱格式

   */
  UserName: string
  /**
   * 用户姓名， 最大20个字符，不能包含空白字符
   */
  RealName: string
  /**
   * 用户ID
   */
  Id?: number
  /**
   * 手机号码， 大陆手机号直接填写，如果是其他国家、地区号码,按照"国家地区代码|手机号"的格式输入。如: "+852|xxxxxxxx"
   */
  Phone?: string
  /**
   * 电子邮件
   */
  Email?: string
  /**
   * 用户生效时间，如:"2021-09-22T00:00:00+00:00"
生效、失效时间不填则用户长期有效
   */
  ValidateFrom?: string
  /**
   * 用户失效时间，如:"2021-09-22T00:00:00+00:00"
生效、失效时间不填则用户长期有效
   */
  ValidateTo?: string
  /**
   * 所属用户组列表
   */
  GroupSet?: Array<Group>
  /**
   * 认证方式，0 - 本地，1 - LDAP，2 - OAuth
   */
  AuthType?: number
  /**
   * 访问时间段限制， 由0、1组成的字符串，长度168(7 × 24)，代表该用户在一周中允许访问的时间段。字符串中第N个字符代表在一周中的第N个小时， 0 - 代表不允许访问，1 - 代表允许访问
   */
  ValidateTime?: string
  /**
   * 用户所属部门（用于出参）
   */
  Department?: Department
  /**
   * 用户所属部门（用于入参）
   */
  DepartmentId?: string
  /**
   * 激活状态 0 - 未激活 1 - 激活
   */
  ActiveStatus?: number
  /**
   * 锁定状态 0 - 未锁定 1 - 锁定
   */
  LockStatus?: number
  /**
   * ukey绑定状态 0 - 未绑定 1 - 已绑定
   */
  UKeyStatus?: number
  /**
   * 状态 与Filter中一致
   */
  Status?: string
  /**
   * 权限版本
   */
  AclVersion?: number
  /**
   * 用户来源，0-bh,1-ioa
   */
  UserFrom?: number
  /**
   * ioa同步过来的用户相关信息
   */
  IOAUserGroup?: IOAUserGroup
  /**
   * cam角色用户载体
   */
  RoleArn?: string
}

/**
 * ResetUser请求参数结构体
 */
export interface ResetUserRequest {
  /**
   * <p>用户ID集合</p>
   */
  IdSet: Array<number | bigint>
  /**
   * <p>重置类型</p><p>枚举值：</p><ul><li>0： 同时重置本地认证密码、OTP验证码</li><li>1： 仅重置本地认证密码</li><li>2： 仅重置OTP验证码</li></ul><p>默认值：0</p>
   */
  ResetType?: number
}

/**
 * 资产信息
 */
export interface Device {
  /**
   * <p>资产ID</p>
   */
  Id?: number
  /**
   * <p>实例ID，对应CVM、CDB等实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>资产名</p>
   */
  Name?: string
  /**
   * <p>公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>内网IP</p>
   */
  PrivateIp?: string
  /**
   * <p>地域编码</p>
   */
  ApCode?: string
  /**
   * <p>地域名称</p>
   */
  ApName?: string
  /**
   * <p>操作系统名称</p>
   */
  OsName?: string
  /**
   * <p>资产类型 1 - Linux, 2 - Windows, 3 - MySQL, 4 - SQLServer</p>
   */
  Kind?: number
  /**
   * <p>管理端口</p>
   */
  Port?: number
  /**
   * <p>所属资产组列表</p>
   */
  GroupSet?: Array<Group>
  /**
   * <p>资产绑定的账号数</p>
   */
  AccountCount?: number
  /**
   * <p>VPC ID</p>
   */
  VpcId?: string
  /**
   * <p>子网ID</p>
   */
  SubnetId?: string
  /**
   * <p>堡垒机服务信息，注意没有绑定服务时为null</p>
   */
  Resource?: Resource
  /**
   * <p>资产所属部门</p>
   */
  Department?: Department
  /**
   * <p>数据库资产的多节点</p>
   */
  IpPortSet?: Array<string>
  /**
   * <p>网络域Id</p>
   */
  DomainId?: string
  /**
   * <p>网络域名称</p>
   */
  DomainName?: string
  /**
   * <p>是否启用SSL，仅支持Redis资产。0：禁用 1：启用</p>
   */
  EnableSSL?: number
  /**
   * <p>已上传的SSL证书名称</p>
   */
  SSLCertName?: string
  /**
   * <p>IOA侧的资源ID</p>
   */
  IOAId?: number
  /**
   * <p>K8S集群托管维度。1-集群，2-命名空间，3-工作负载</p>
   */
  ManageDimension?: number
  /**
   * <p>K8S集群托管账号id</p>
   */
  ManageAccountId?: number
  /**
   * <p>K8S集群命名空间</p>
   */
  Namespace?: string
  /**
   * <p>K8S集群工作负载</p>
   */
  Workload?: string
  /**
   * <p>K8S集群pod已同步数量</p>
   */
  SyncPodCount?: number
  /**
   * <p>K8S集群pod总数量</p>
   */
  TotalPodCount?: number
  /**
   * <p>云账号id</p>
   */
  CloudAccountId?: number
  /**
   * <p>云账号名称</p>
   */
  CloudAccountName?: string
  /**
   * <p>云厂商类型1-腾讯云，2-阿里云</p>
   */
  ProviderType?: number
  /**
   * <p>云厂商名称</p>
   */
  ProviderName?: string
  /**
   * <p>同步的云资产状态，标记同步的资产的状态情况，0-已删除,1-正常,2-已隔离,3-已过期</p>
   */
  SyncCloudDeviceStatus?: number
  /**
   * <p>所属账号 AppId</p>
   */
  OwnerAppId?: number
  /**
   * <p>所属账号 UIN</p>
   */
  OwnerAccountUin?: string
  /**
   * <p>所属账号展示名</p>
   */
  OwnerAccountName?: string
}

/**
 * DeleteUserGroups请求参数结构体
 */
export interface DeleteUserGroupsRequest {
  /**
   * 待删除的用户组ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * CreateSyncUserTask请求参数结构体
 */
export interface CreateSyncUserTaskRequest {
  /**
   * 同步用户类型, 1-同步ioa用户
   */
  UserKind: number
}

/**
 * SearchSession返回参数结构体
 */
export interface SearchSessionResponse {
  /**
   * <p>记录数</p>
   */
  TotalCount?: number
  /**
   * <p>会话信息列表</p>
   */
  SessionSet?: Array<SessionResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccountGroups返回参数结构体
 */
export interface DescribeAccountGroupsResponse {
  /**
   * 账号组总数
   */
  TotalCount?: number
  /**
   * 账号组信息
   */
  AccountGroupSet?: Array<AccountGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceAccountKubeconfig返回参数结构体
 */
export interface BindDeviceAccountKubeconfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDeviceAccount返回参数结构体
 */
export interface CreateDeviceAccountResponse {
  /**
   * 新建成功后返回的记录ID
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主机参数，导入外部主机时使用
 */
export interface ExternalDevice {
  /**
   * 操作系统名称，只能是主机（Linux、Windows）、数据库（MySQL、SQL Server、MariaDB、PostgreSQL、MongoDBReplicaSet、MongoDBSharded、Redis）、容器（TKE、EKS）
   */
  OsName: string
  /**
   * IP地址
   */
  Ip: string
  /**
   * 管理端口
   */
  Port: number
  /**
   * 主机名，可为空
   */
  Name?: string
  /**
   * 资产所属的部门ID
   */
  DepartmentId?: string
  /**
   * 资产多节点：字段ip和端口
   */
  IpPortSet?: Array<string>
  /**
   * 是否启用SSL,1:启用 0：禁用，仅支持Redis资产
   */
  EnableSSL?: number
  /**
   * SSL证书，EnableSSL时必填
   */
  SSLCert?: string
  /**
   * SSL证书名称，EnableSSL时必填
   */
  SSLCertName?: string
  /**
   * 资产实例id
   */
  InstanceId?: string
  /**
   * 资产所属地域
   */
  ApCode?: string
  /**
   * 地域名称
   */
  ApName?: string
  /**
   * 资产所属VPC
   */
  VpcId?: string
  /**
   * 资产所属子网
   */
  SubnetId?: string
  /**
   * 公网IP
   */
  PublicIp?: string
}

/**
 * SearchSession请求参数结构体
 */
export interface SearchSessionRequest {
  /**
   * <p>内部Ip</p>
   */
  PrivateIp?: string
  /**
   * <p>外部Ip</p>
   */
  PublicIp?: string
  /**
   * <p>用户名，长度不超过20</p>
   */
  UserName?: string
  /**
   * <p>账号，长度不超过64</p>
   */
  Account?: string
  /**
   * <p>来源Ip</p>
   */
  FromIp?: string
  /**
   * <p>搜索区间的开始时间。若入参是Id，则非必传，否则为必传。</p>
   */
  StartTime?: string
  /**
   * <p>搜索区间的结束时间</p>
   */
  EndTime?: string
  /**
   * <p>会话协议类型，只能是1、2、3或4 对应关系为1-tui 2-gui 3-file 4-数据库。若入参是Id，则非必传，否则为必传。</p>
   */
  Kind?: number
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>分页的页内记录数，默认为20，最大200</p>
   */
  Limit?: number
  /**
   * <p>姓名，长度不超过20</p>
   */
  RealName?: string
  /**
   * <p>主机名，长度不超过64</p>
   */
  DeviceName?: string
  /**
   * <p>状态，1为活跃，2为结束，3为强制离线，4为其他错误，5暂停会话</p>
   */
  Status?: number
  /**
   * <p>状态，1为活跃，2为结束，3为强制离线</p>
   */
  StatusSet?: Array<number | bigint>
  /**
   * <p>会话Id</p><p>若该字段有设置值，则其他入参字段不作为搜索依据，仅按照入参Id作为过滤条件搜索会话</p>
   */
  Id?: string
  /**
   * <p>应用资产类型, 1-web</p>
   */
  AppAssetKindSet?: Array<number | bigint>
  /**
   * <p>应用资产Url</p>
   */
  AppAssetUrl?: string
  /**
   * <p>资产类型</p>
   */
  DeviceKind?: string
  /**
   * <p>资产类型 Linux, EKS,TKE</p>
   */
  DeviceKindSet?: Array<string>
}

/**
 * ModifyDeviceGroup请求参数结构体
 */
export interface ModifyDeviceGroupRequest {
  /**
   * 资产组名，最大长度32字符，不能为空
   */
  Name: string
  /**
   * 资产组ID
   */
  Id: number
  /**
   * 资产组所属部门ID，如：1.2.3
   */
  DepartmentId?: string
}

/**
 * DescribeDeviceCountSummary返回参数结构体
 */
export interface DescribeDeviceCountSummaryResponse {
  /**
   * 各种类型的资产总数
   */
  DeviceCountSet?: Array<DeviceCount>
  /**
   * 各种类型应用资产总数
   */
  AppAssetCountSet?: Array<DeviceCount>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述键值对过滤器，用于条件过滤查询
 */
export interface Filter {
  /**
   * 需要过滤的字段。
   */
  Name: string
  /**
   * 字段的过滤值。
若存在多个Filter时，Filter间的关系为逻辑与（AND）关系。
若同一个Filter存在多个Values，同一Filter下Values间的关系为逻辑或（OR）关系。
   */
  Values: Array<string>
}

/**
 * DescribeUsers返回参数结构体
 */
export interface DescribeUsersResponse {
  /**
   * 用户总数
   */
  TotalCount?: number
  /**
   * 用户列表
   */
  UserSet?: Array<User>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeployResource返回参数结构体
 */
export interface DeployResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLDAPSetting返回参数结构体
 */
export interface ModifyLDAPSettingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SyncDevicesToIOA返回参数结构体
 */
export interface SyncDevicesToIOAResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAssetSyncFlag请求参数结构体
 */
export type DescribeAssetSyncFlagRequest = null

/**
 * CreateUser请求参数结构体
 */
export interface CreateUserRequest {
  /**
   * <p>用户名, 3-20个字符, 必须以英文字母开头，且不能包含字母、数字、.、_、-以外的字符</p>
   */
  UserName: string
  /**
   * <p>用户姓名，最大长度20个字符，不能包含空白字符</p>
   */
  RealName: string
  /**
   * <p>按照&quot;国家地区代码|手机号&quot;的格式输入，如: &quot;+86|xxxxxxxx&quot;。手机号和邮箱参数至少传一项</p>
   */
  Phone?: string
  /**
   * <p>电子邮件。手机号和邮箱参数至少传一项</p>
   */
  Email?: string
  /**
   * <p>用户生效时间，如:&quot;2021-09-22T00:00:00+00:00&quot;<br>生效、失效时间不填则用户长期有效</p>
   */
  ValidateFrom?: string
  /**
   * <p>用户失效时间，如:&quot;2021-09-23T00:00:00+00:00&quot;<br>生效、失效时间不填则用户长期有效</p>
   */
  ValidateTo?: string
  /**
   * <p>所属用户组ID集合</p>
   */
  GroupIdSet?: Array<number | bigint>
  /**
   * <p>认证方式，0 - 本地， 1 - LDAP， 2 - OAuth 不传则默认为0</p>
   */
  AuthType?: number
  /**
   * <p>访问时间段限制， 由0、1组成的字符串，长度168(7 × 24)，代表该用户在一周中允许访问的时间段。字符串中第N个字符代表在一周中的第N个小时， 0 - 代表不允许访问，1 - 代表允许访问</p>
   */
  ValidateTime?: string
  /**
   * <p>所属部门ID，如：“1.2.3”</p>
   */
  DepartmentId?: string
}

/**
 * DescribeChangePwdTask请求参数结构体
 */
export interface DescribeChangePwdTaskRequest {
  /**
   * <p>过滤数组。过滤数组。Name支持以下值: OperationId 任务ID TaskName 任务名</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>所属部门ID</p>
   */
  DepartmentId?: string
  /**
   * <p>分页偏移量，默认0</p>
   */
  Offset?: number
  /**
   * <p>每页条目数量，默认20</p>
   */
  Limit?: number
  /**
   * <p>加密公钥</p><p>参数格式：SM2非压缩公钥</p><p>入参限制：130位HEX字符</p><p>传递此公钥时，会使用此公钥加密响应中的敏感信息，否则会使用默认加密策略加密。</p>
   */
  ClientPublicKey?: string
}

/**
 * 堡垒机实例部署的可用区
 */
export interface ResourceDeployZone {
  /**
   * <p>部署堡垒机的VpcId</p>
   */
  VpcId?: string
  /**
   * <p>部署堡垒机vpc的名称</p>
   */
  VpcName?: string
  /**
   * <p>部署堡垒机vpc的cidr</p>
   */
  VpcCidrBlock?: string
  /**
   * <p>部署堡垒机的子网Id</p>
   */
  SubnetId?: string
  /**
   * <p>部署堡垒机的子网名称</p>
   */
  SubnetName?: string
  /**
   * <p>子网cidr</p>
   */
  SubnetCidrBlock?: string
  /**
   * <p>部署堡垒机的地域</p>
   */
  Region?: string
  /**
   * <p>部署堡垒机的可用区</p>
   */
  Zone?: string
  /**
   * <p>子网的作用场景</p><p>枚举值：</p><ul><li>DEPLOY： 部署堡垒机的子网</li><li>INTERNAL： 开通内网访问的子网</li></ul>
   */
  SubnetUsageType?: string
}

/**
 * ModifyAuthModeSetting请求参数结构体
 */
export interface ModifyAuthModeSettingRequest {
  /**
   * 双因子认证，0-不开启（暂停使用），1-OTP，2-短信，3-USB Key（只有ResourceType=1且AuthModeGM不传时有效，其他情况不能为3）    
备注：AuthMode和AuthModeGM至少有一个有效传参
   */
  AuthMode?: number
  /**
   * 国密双因子认证，0-不开启（暂停使用），1-OTP，2-短信，3-USB Key
备注：AuthMode和AuthModeGM至少有一个有效传参，AuthModeGM优先级高于ResourceType
   */
  AuthModeGM?: number
  /**
   * 资源类型，0：普通（暂停使用，由AuthMode和AuthModeGM传参决定） 1：国密

   */
  ResourceType?: number
}

/**
 * DescribeOperationEvent请求参数结构体
 */
export interface DescribeOperationEventRequest {
  /**
   * 用户名，如果不包含其他条件时对user_name or real_name两个字段模糊查询
   */
  UserName?: string
  /**
   * 姓名，模糊查询
   */
  RealName?: string
  /**
   * 查询时间范围，起始时间
   */
  StartTime?: string
  /**
   * 查询时间范围，结束时间
   */
  EndTime?: string
  /**
   * 来源IP，模糊查询
   */
  SourceIp?: string
  /**
   * 操作类型，参考DescribeOperationType返回结果
   */
  Kind?: number
  /**
   * 操作类型，参考DescribeOperationType返回结果
   */
  KindSet?: Array<number | bigint>
  /**
   * 操作结果，1-成功，2-失败
   */
  Result?: number
  /**
   * 操作结果，1-成功，2-失败
   */
  ResultSet?: Array<number | bigint>
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 分页每页记录数，默认20，最大200
   */
  Limit?: number
}

/**
 * SetLDAPSyncFlag请求参数结构体
 */
export type SetLDAPSyncFlagRequest = null

/**
 * LDAP配置信息
 */
export interface LDAPSetting {
  /**
   * <p>是否开启LDAP认证，false-不开启，true-开启</p>
   */
  Enable?: boolean
  /**
   * <p>服务器地址</p>
   */
  Ip?: string
  /**
   * <p>备用服务器地址</p>
   */
  IpBackup?: string
  /**
   * <p>服务端口</p>
   */
  Port?: number
  /**
   * <p>是否开启SSL，false-不开启，true-开启</p>
   */
  EnableSSL?: boolean
  /**
   * <p>Base DN</p>
   */
  BaseDN?: string
  /**
   * <p>管理员账号</p>
   */
  AdminAccount?: string
  /**
   * <p>用户属性</p>
   */
  AttributeUser?: string
  /**
   * <p>用户名属性</p>
   */
  AttributeUserName?: string
  /**
   * <p>自动同步，false-不开启，true-开启</p>
   */
  AutoSync?: boolean
  /**
   * <p>覆盖用户信息，false-不开启，true-开启</p>
   */
  Overwrite?: boolean
  /**
   * <p>同步周期，30～60000之间的整数</p>
   */
  SyncPeriod?: number
  /**
   * <p>是否同步全部，false-不开启，true-开启</p>
   */
  SyncAll?: boolean
  /**
   * <p>同步OU列表</p>
   */
  SyncUnitSet?: Array<string>
  /**
   * <p>组织单元属性</p>
   */
  AttributeUnit?: string
  /**
   * <p>用户姓名属性</p>
   */
  AttributeRealName?: string
  /**
   * <p>手机号属性</p>
   */
  AttributePhone?: string
  /**
   * <p>邮箱属性</p>
   */
  AttributeEmail?: string
  /**
   * <p>请求LDAP服务的堡垒机实例</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
  /**
   * <p>网络域Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DomainId?: string
}

/**
 * ModifyDevice返回参数结构体
 */
export interface ModifyDeviceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUser返回参数结构体
 */
export interface ModifyUserResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询改密计划详情
 */
export interface ChangePwdTaskDetail {
  /**
   * 资产信息
   */
  Device?: Device
  /**
   * 资产账号
   */
  Account?: string
  /**
   * 上次改密结果。0-未改密  1-改密成功 2-改密失败,3-改密中，4-改密超时
   */
  LastChangeStatus?: number
  /**
   * 改密任务状态，0-待执行，1-执行完成，2-执行失败，3-执行中，4-执行超时
   */
  TaskStatus?: number
}

/**
 * EnableExternalAccess返回参数结构体
 */
export interface EnableExternalAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableClientTcpAccess请求参数结构体
 */
export interface EnableClientTcpAccessRequest {
  /**
   * 堡垒机id
   */
  ResourceId: string
}

/**
 * ModifyCmdTemplate请求参数结构体
 */
export interface ModifyCmdTemplateRequest {
  /**
   * 模板名，最长32字符，不能包含空白字符
   */
  Name: string
  /**
   * 命令列表，\n分隔，最长32768字节
   */
  CmdList: string
  /**
   * 命令模板ID
   */
  Id: number
  /**
   * CmdList字段前端是否base64传值。
0：否，1：是
   */
  Encoding?: number
  /**
   * 命令模板类型 1-内置模板 2-自定义模板
   */
  Type?: number
}

/**
 * CreateOperationTask请求参数结构体
 */
export interface CreateOperationTaskRequest {
  /**
   * 运维任务名称
   */
  Name: string
  /**
   * 运维任务类型,1 - 手工执行, 2 - 周期性自动执行
   */
  Type: number
  /**
   * 执行账号
   */
  Account: string
  /**
   * 超时时间,单位秒
   */
  Timeout: number
  /**
   * 执行脚本内容
   */
  Script: string
  /**
   * 执行主机集合，满足条件以下三个条件：1. 资产绑定可用的专业版或国密版堡垒机服务；2、资产类型为linux资产；3、用户具有资产权限，且资产添加了指定执行账号
   */
  DeviceIdSet: Array<number | bigint>
  /**
   * 执行间隔，单位天. 手工执行时无需传入
   */
  Period?: number
  /**
   * 首次执行日期 默认1970-01-01T08:00:01+08:00,手工执行时无需传入
   */
  FirstTime?: string
  /**
   * Script参数是否需要进行base64编码后传递，1-需要进行base64编码后传递，非1值-不需要进行base64编码后传递
   */
  Encoding?: number
}

/**
 * ModifyAcl返回参数结构体
 */
export interface ModifyAclResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCmdTemplates返回参数结构体
 */
export interface DescribeCmdTemplatesResponse {
  /**
   * 命令模板列表
   */
  CmdTemplateSet?: Array<CmdTemplate>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UnlockUser请求参数结构体
 */
export interface UnlockUserRequest {
  /**
   * 用户id
   */
  IdSet: Array<number | bigint>
}

/**
 * 文件传输检索结果
 */
export interface SearchFileResult {
  /**
   * <p>文件传输的时间</p>
   */
  Time?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>资产ID</p>
   */
  InstanceId?: string
  /**
   * <p>资产名称</p>
   */
  DeviceName?: string
  /**
   * <p>资产公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>资产内网IP</p>
   */
  PrivateIp?: string
  /**
   * <p>操作结果：1 - 已放行，2 - 已阻断</p>
   */
  Action?: number
  /**
   * <p>操作类型：1 - 文件上传，2 - 文件下载，3 - 文件删除，4 - 文件(夹)移动，5 - 文件(夹)重命名，6 - 新建文件夹，9 - 删除文件夹</p>
   */
  Method?: number
  /**
   * <p>下载的文件（夹）路径及名称</p>
   */
  FileCurr?: string
  /**
   * <p>上传或新建文件（夹）路径及名称</p>
   */
  FileNew?: string
  /**
   * <p>会话id</p>
   */
  Sid?: string
  /**
   * <p>账号</p>
   */
  Account?: string
  /**
   * <p>来源id</p>
   */
  FromIp?: string
  /**
   * <p>协议</p>
   */
  Protocol?: string
  /**
   * <p>文件大小</p><p>单位：Byte</p>
   */
  Size?: number
  /**
   * <p>复核时间</p>
   */
  ConfirmTime?: string
  /**
   * <p>用户部门id</p>
   */
  UserDepartmentId?: string
  /**
   * <p>用户部门name</p>
   */
  UserDepartmentName?: string
  /**
   * <p>设备部门id</p>
   */
  DeviceDepartmentId?: string
  /**
   * <p>设备部门name</p>
   */
  DeviceDepartmentName?: string
  /**
   * <p>签名值</p>
   */
  SignValue?: string
}

/**
 * EnableWebAccess返回参数结构体
 */
export interface EnableWebAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 回放所需字段信息
 */
export interface ReplayInformation {
  /**
   * 令牌
   */
  Token?: string
  /**
   * 会话开始时间
   */
  StartTime?: string
  /**
   * 回放链接
   */
  Address?: string
  /**
   * 回放类型 ，默认0， 1-rfb 2-mp4 3-ssh
   */
  ReplayType?: number
}

/**
 * 开通堡垒机的子网
 */
export interface ParamInitResourceSubnet {
  /**
   * <p>xa0子网id</p>
   */
  SubnetId: string
  /**
   * <p>子网名称</p>
   */
  SubnetName: string
  /**
   * <p>子网可用区</p>
   */
  Zone: string
  /**
   * <p>子网cidr</p>
   */
  SubnetCidrBlock: string
}

/**
 * CreateDeviceAccount请求参数结构体
 */
export interface CreateDeviceAccountRequest {
  /**
   * 主机记录ID
   */
  DeviceId: number
  /**
   * 账号名
   */
  Account: string
}

/**
 * AddDeviceGroupMembers返回参数结构体
 */
export interface AddDeviceGroupMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCmdTemplates请求参数结构体
 */
export interface DeleteCmdTemplatesRequest {
  /**
   * 待删除的ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * SetLDAPSyncFlag返回参数结构体
 */
export interface SetLDAPSyncFlagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 大区环境网络配置
 */
export interface EnvInternetAccessSetting {
  /**
   * true：不能访问公网
   */
  DisableExternalAccess?: boolean
  /**
   * true：不能创建数据下载权限
   */
  DisableDownloadDataAcl?: boolean
}

/**
 * DescribeUserGroups返回参数结构体
 */
export interface DescribeUserGroupsResponse {
  /**
   * 用户组总数
   */
  TotalCount?: number
  /**
   * 用户组列表
   */
  GroupSet?: Array<Group>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserDirectory请求参数结构体
 */
export interface DescribeUserDirectoryRequest {
  /**
   * <p>分页大小</p>
   */
  Limit?: number
  /**
   * <p>分页偏移</p>
   */
  Offset?: number
}

/**
 * SyncUserToIOA请求参数结构体
 */
export interface SyncUserToIOARequest {
  /**
   * 需要同步到ioa的本地用户的id集合
   */
  UserIdSet: Array<number | bigint>
}

/**
 * ioa账号组
 */
export interface AccountGroup {
  /**
   * 账号组id
   */
  Id?: number
  /**
   * 账号组名称
   */
  Name?: string
  /**
   * 账号组id路径
   */
  IdPath?: string
  /**
   * 账号组名称路径
   */
  NamePath?: string
  /**
   * 父账号组id
   */
  ParentId?: number
  /**
   * 账号组来源
   */
  Source?: number
  /**
   * 账号组下用户总数
   */
  UserTotal?: number
  /**
   * 是否叶子节点
   */
  IsLeaf?: boolean
  /**
   * 账号组导入类型
   */
  ImportType?: string
  /**
   * 账号组描述
   */
  Description?: string
  /**
   * 父源账号组织ID。使用第三方导入用户源时，记录该分组在源组织架构下的分组ID
   */
  ParentOrgId?: string
  /**
   * 源账号组织ID。使用第三方导入用户源时，记录该分组在源组织架构下的分组ID
   */
  OrgId?: string
  /**
   * 账号组是否已经接入，0表示未接入，1表示接入
   */
  Status?: number
}

/**
 * AddUserGroupMembers返回参数结构体
 */
export interface AddUserGroupMembersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceAccounts请求参数结构体
 */
export interface DescribeDeviceAccountsRequest {
  /**
   * <p>主机账号ID集合，非必需，如果使用IdSet则忽略其他过滤参数</p>
   */
  IdSet?: Array<number | bigint>
  /**
   * <p>主机账号名</p><p>模糊查询，不能单独出现，必须与入参 DeviceId 一起提交</p>
   */
  Account?: string
  /**
   * <p>主机ID，未使用IdSet时必须携带</p>
   */
  DeviceId?: number
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
  /**
   * <p>每页条目数量，默认20</p>
   */
  Limit?: number
}

/**
 * DescribeAssetSyncFlag返回参数结构体
 */
export interface DescribeAssetSyncFlagResponse {
  /**
   * 资产同步标志
   */
  AssetSyncFlags?: AssetSyncFlags
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserSyncStatus返回参数结构体
 */
export interface DescribeUserSyncStatusResponse {
  /**
   * 用户同步状态
   */
  Status?: AssetSyncStatus
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteChangePwdTask请求参数结构体
 */
export interface DeleteChangePwdTaskRequest {
  /**
   * 改密任务id列表
   */
  IdSet: Array<number | bigint>
}

/**
 * ModifyUserGroup请求参数结构体
 */
export interface ModifyUserGroupRequest {
  /**
   * 用户组ID
   */
  Id: number
  /**
   * 用户组名
   */
  Name: string
  /**
   * 用户组所属的部门ID，如：1.2.3
   */
  DepartmentId?: string
}

/**
 * 运维父任务执行结果
 */
export interface TaskResult {
  /**
   * <p>运维任务结果日志ID</p>
   */
  Id?: string
  /**
   * <p>运维任务ID</p>
   */
  OperationId?: string
  /**
   * <p>运维任务名称</p>
   */
  Name?: string
  /**
   * <p>执行任务来源IP</p>
   */
  FromIp?: string
  /**
   * <p>运维任务所属用户</p>
   */
  UserName?: string
  /**
   * <p>运维任务所属用户的姓名</p>
   */
  RealName?: string
  /**
   * <p>运维任务执行状态 1 - 执行中，2 - 成功，3 - 失败，4 - 部分失败</p>
   */
  Status?: number
  /**
   * <p>运维任务开始时间</p>
   */
  StartTime?: string
  /**
   * <p>运维任务结束时间</p>
   */
  EndTime?: string
  /**
   * <p>任务类别</p><p>枚举值：</p><ul><li>0： Linux 类型任务（默认类型）</li><li>1： Windows 类型任务</li></ul><p>默认值：0</p>
   */
  Category?: number
}

/**
 * CreateChangePwdTask请求参数结构体
 */
export interface CreateChangePwdTaskRequest {
  /**
   * <p>任务名</p>
   */
  TaskName: string
  /**
   * <p>资产id数组</p>
   */
  DeviceIdSet: Array<number | bigint>
  /**
   * <p>修改的账户数组</p>
   */
  AccountSet: Array<string>
  /**
   * <p>改密方式。1：使用执行账号修改密码；2：修改自身密码</p>
   */
  ChangeMethod: number
  /**
   * <p>认证生成方式。 1:自动生成相同密码 2:自动生成不同密码 3:手动指定相同密码</p>
   */
  AuthGenerationStrategy: number
  /**
   * <p>执行账号</p>
   */
  RunAccount?: string
  /**
   * <p>手动指定密码时必传</p>
   */
  Password?: string
  /**
   * <p>密码限制长度，长度大于 12 位</p>
   */
  PasswordLength?: number
  /**
   * <p>密码包含小写字母。0：否，1：是</p>
   */
  SmallLetter?: number
  /**
   * <p>密码包含大写字母。0：否，1：是</p>
   */
  BigLetter?: number
  /**
   * <p>密码包含数字。0：否，1：是</p>
   */
  Digit?: number
  /**
   * <p>密码包含的特殊字符（base64编码），包含：^[-_#();%~!+=]*$</p>
   */
  Symbol?: string
  /**
   * <p>改密完成通知。0：不通知<br>  1：通知</p>
   */
  CompleteNotify?: number
  /**
   * <p>通知邮箱</p>
   */
  NotifyEmails?: Array<string>
  /**
   * <p>加密压缩文件密码</p>
   */
  FilePassword?: string
  /**
   * <p>所属部门id。“1.2.3”</p>
   */
  DepartmentId?: string
  /**
   * <p>任务类型  4-手工执行  5-周期自动执行</p>
   */
  Type?: number
  /**
   * <p>执行周期，单位天（大于等于 1，小于等于 365）</p>
   */
  Period?: number
  /**
   * <p>周期任务首次执行时间</p>
   */
  FirstTime?: string
  /**
   * <p>改密任务类别</p><p>枚举值：</p><ul><li>0： Linux 类型改密任务</li><li>1： Windows 类型改密任务</li></ul><p>默认值：0</p>
   */
  Category?: number
  /**
   * <p>改密任务协议类型</p><p>枚举值：</p><ul><li>0： 未定义，Linux改密任务类型默认值</li><li>1： Windows OpenSSH 协议</li></ul><p>默认值：0</p>
   */
  Protocol?: number
  /**
   * <p>改密协议端口号. Linux 改密类型协议端口号需设置为0</p><p>取值范围：[0, 65535]</p><p>默认值：0</p>
   */
  Port?: number
}

/**
 * SearchTaskResult返回参数结构体
 */
export interface SearchTaskResultResponse {
  /**
   * <p>记录数</p>
   */
  TotalCount?: number
  /**
   * <p>运维任务执行结果</p>
   */
  TaskResult?: Array<TaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SyncDevicesToIOA请求参数结构体
 */
export interface SyncDevicesToIOARequest {
  /**
   * 资产ID集合。资产必须已绑定支持IOA功能的堡垒机实例。每次最多同步200个资产。
   */
  DeviceIdSet: Array<number | bigint>
}

/**
 * 登录日志
 */
export interface LoginEvent {
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>操作时间</p>
   */
  Time?: string
  /**
   * <p>来源IP</p>
   */
  SourceIp?: string
  /**
   * <p>登录入口：1-字符界面,2-图形界面，3-web页面, 4-API</p>
   */
  Entry?: number
  /**
   * <p>操作结果</p><p>枚举值：</p><ul><li>1： 成功</li><li>2： 失败</li><li>3： 失败（账号已锁定）</li></ul>
   */
  Result?: number
}

/**
 * OAuth认证配置
 */
export interface OAuthSetting {
  /**
   * 是否开启OAuth认证
   */
  Enable?: boolean
  /**
   * OAuth认证方式。
   */
  AuthMethod?: string
  /**
   * OAuth认证客户端Id。
   */
  ClientId?: string
  /**
   * 获取OAuth认证授权码URL。
   */
  CodeUrl?: string
  /**
   * 获取OAuth令牌URL。
   */
  TokenUrl?: string
  /**
   * 获取OAuth用户信息URL。
   */
  UserInfoUrl?: string
  /**
   * 使用Okta认证时指定范围。
   */
  Scopes?: Array<string>
}

/**
 * 运维资产重连次数
 */
export interface ReconnectionSetting {
  /**
   * 重连次数
   */
  ReconnectionMaxCount?: number
  /**
   * true：可以重连，false：不可以重连
   */
  Enable?: boolean
}

/**
 * DeleteChangePwdTask返回参数结构体
 */
export interface DeleteChangePwdTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUserGroup返回参数结构体
 */
export interface CreateUserGroupResponse {
  /**
   * <p>新建成功的用户组ID</p>
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDevices请求参数结构体
 */
export interface DeleteDevicesRequest {
  /**
   * 待删除的ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * DescribeDeviceAccounts返回参数结构体
 */
export interface DescribeDeviceAccountsResponse {
  /**
   * <p>记录总数</p>
   */
  TotalCount?: number
  /**
   * <p>账号信息列表</p>
   */
  DeviceAccountSet?: Array<DeviceAccount>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 资产数目
 */
export interface DeviceCount {
  /**
   * 资产类型
   */
  Kind?: number
  /**
   * 资产数目
   */
  Count?: number
}

/**
 * DescribeDomains请求参数结构体
 */
export interface DescribeDomainsRequest {
  /**
   * <p>每页条目数量，默认20，最大500</p>
   */
  Limit?: number
  /**
   * <p>条件过滤</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
}

/**
 * DescribeTickets返回参数结构体
 */
export interface DescribeTicketsResponse {
  /**
   * 运维工单总数
   */
  TotalCount?: number
  /**
   * 运维工单列表
   */
  TicketSet?: Array<Ticket>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCmdTemplates请求参数结构体
 */
export interface DescribeCmdTemplatesRequest {
  /**
   * 命令模板ID集合，非必需
   */
  IdSet?: Array<number | bigint>
  /**
   * 命令模板名，模糊查询，最大长度64字符
   */
  Name?: string
  /**
   * 命令模板类型 1-内置模板 2-自定义模板
   */
  Type?: number
  /**
   * 命令模板类型 1-内置模板 2-自定义模板
   */
  TypeSet?: Array<number | bigint>
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数量，默认20
   */
  Limit?: number
}

/**
 * EnableIntranetAccess请求参数结构体
 */
export interface EnableIntranetAccessRequest {
  /**
   * <p>堡垒机实例id</p>
   */
  ResourceId?: string
  /**
   * <p>开通内网访问的vpc id</p><p>vpc id 通过 vpc 接口 DescribeVpcs 查询获取</p>
   */
  VpcId?: string
  /**
   * <p>vpc名称</p>
   */
  VpcName?: string
  /**
   * <p>vpc地域</p>
   */
  VpcRegion?: string
  /**
   * <p>vpc的网段</p>
   */
  VpcCidrBlock?: string
  /**
   * <p>开通内网访问的subnet id</p>
   * @deprecated
   */
  SubnetId?: string
  /**
   * <p>内网ip的自定义域名，可为空</p>
   */
  DomainName?: string
  /**
   * <p>开通内网的子网信息</p>
   */
  IntranetSubnets?: Array<ParamInitResourceSubnet>
}

/**
 * DescribeAcls请求参数结构体
 */
export interface DescribeAclsRequest {
  /**
   * <p>访问权限ID集合</p>
   */
  IdSet?: Array<number | bigint>
  /**
   * <p>访问权限名称，模糊查询，最长64字符</p>
   */
  Name?: string
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
  /**
   * <p>每页条目数量，默认20，最大500</p>
   */
  Limit?: number
  /**
   * <p>是否根据Name进行精确查询，默认值false</p>
   */
  Exact?: boolean
  /**
   * <p>有访问权限的用户ID集合</p>
   */
  AuthorizedUserIdSet?: Array<number | bigint>
  /**
   * <p>有访问权限的资产ID集合</p>
   */
  AuthorizedDeviceIdSet?: Array<number | bigint>
  /**
   * <p>有访问权限的应用资产ID集合</p>
   */
  AuthorizedAppAssetIdSet?: Array<number | bigint>
  /**
   * <p>访问权限状态</p><p>枚举值：</p><ul><li>0： 所有状态</li><li>1： 已生效</li><li>2： 未生效</li><li>3： 已过期</li></ul><p>默认值：0</p>
   */
  Status?: number
  /**
   * <p>访问权限状态，1 - 已生效，2 - 未生效，3 - 已过期</p>
   */
  StatusSet?: Array<number | bigint>
  /**
   * <p>部门ID，用于过滤属于某个部门的访问权限</p>
   */
  DepartmentId?: string
  /**
   * <p>是否根据AuthorizedDeviceIdSet,对资产账号进行精确匹配，默认false, 设置true时，确保AuthorizedDeviceIdSet只有一个元素</p>
   */
  ExactAccount?: boolean
  /**
   * <p>过滤数组</p>
   */
  Filters?: Array<Filter>
}

/**
 * DeleteDevices返回参数结构体
 */
export interface DeleteDevicesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDeviceGroups请求参数结构体
 */
export interface DeleteDeviceGroupsRequest {
  /**
   * 待删除的资产组ID集合
   */
  IdSet: Array<number | bigint>
}

/**
 * DescribeDeviceGroupMembers返回参数结构体
 */
export interface DescribeDeviceGroupMembersResponse {
  /**
   * 资产组成员总数
   */
  TotalCount?: number
  /**
   * 资产组成员列表
   */
  DeviceSet?: Array<Device>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchAuditLog返回参数结构体
 */
export interface SearchAuditLogResponse {
  /**
   * 日志总数量
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAccessWhiteListStatus返回参数结构体
 */
export interface ModifyAccessWhiteListStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDepartments请求参数结构体
 */
export type DescribeDepartmentsRequest = null

/**
 * 搜索字符或图形会话时返回的SessionResul结构体
 */
export interface SessionResult {
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>姓名</p>
   */
  RealName?: string
  /**
   * <p>主机账号</p>
   */
  Account?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>会话大小</p><p>单位：Byte</p>
   */
  Size?: number
  /**
   * <p>设备ID</p>
   */
  InstanceId?: string
  /**
   * <p>设备名</p>
   */
  DeviceName?: string
  /**
   * <p>内部Ip</p>
   */
  PrivateIp?: string
  /**
   * <p>外部Ip</p>
   */
  PublicIp?: string
  /**
   * <p>来源Ip</p>
   */
  FromIp?: string
  /**
   * <p>会话持续时长</p><p>单位：秒</p>
   */
  Duration?: number
  /**
   * <p>该会话内命令数量 ，搜索图形会话时该字段无意义</p>
   */
  Count?: number
  /**
   * <p>该会话内高危命令数，搜索图形时该字段无意义</p>
   */
  DangerCount?: number
  /**
   * <p>会话状态，如1会话活跃  2会话结束  3强制离线  4其他错误</p>
   */
  Status?: number
  /**
   * <p>会话Id</p>
   */
  Id?: string
  /**
   * <p>设备所属的地域</p>
   */
  ApCode?: string
  /**
   * <p>会话协议</p>
   */
  Protocol?: string
  /**
   * <p>应用资产类型：1-web</p>
   */
  AppAssetKind?: number
  /**
   * <p>应用资产url</p>
   */
  AppAssetUrl?: string
  /**
   * <p>回放类型 默认0, 1-rfb 2-mp4 3-ssh</p>
   */
  ReplayType?: number
  /**
   * <p>会话资产类型</p>
   */
  DeviceKind?: string
  /**
   * <p>K8S集群命名空间</p>
   */
  Namespace?: string
  /**
   * <p>K8S集群工作负载</p>
   */
  Workload?: string
  /**
   * <p>K8S集群容器名称</p>
   */
  PodName?: string
  /**
   * <p>访问方式 1-直链 2-客户端 3-web 大部分情况下是2</p>
   */
  Mode?: number
  /**
   * <p>是否禁用会话监控。0-不禁用；1-禁用会话，仅展示中断；2-禁用会话，不展示中断</p>
   */
  DisableMonitor?: number
  /**
   * <p>实时入带宽，单位Mbps</p>
   */
  RealTimeBandwidthIn?: number
  /**
   * <p>实时出带宽，单位Mbps</p>
   */
  RealTimeBandwidthOut?: number
}

/**
 * 堡垒机服务信息
 */
export interface Resource {
  /**
   * <p>服务实例ID，如bh-saas-s3ed4r5e</p>
   */
  ResourceId?: string
  /**
   * <p>地域编码</p>
   */
  ApCode?: string
  /**
   * <p>服务实例规格信息</p>
   */
  SvArgs?: string
  /**
   * <p>VPC ID</p>
   */
  VpcId?: string
  /**
   * <p>服务规格对应的资产数</p>
   */
  Nodes?: number
  /**
   * <p>自动续费标记，0 - 表示默认状态，1 - 表示自动续费，2 - 表示明确不自动续费</p>
   */
  RenewFlag?: number
  /**
   * <p>过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>资源状态，0 - 未初始化，1 - 正常，2 - 隔离，3 - 销毁，4 - 初始化失败，5 - 初始化中</p>
   */
  Status?: number
  /**
   * <p>服务实例名，如T-Sec-堡垒机（SaaS型）</p>
   */
  ResourceName?: string
  /**
   * <p>定价模型ID</p>
   */
  Pid?: number
  /**
   * <p>资源创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>商品码, p_cds_dasb</p>
   */
  ProductCode?: string
  /**
   * <p>子商品码, sp_cds_dasb_bh_saas</p>
   */
  SubProductCode?: string
  /**
   * <p>可用区</p>
   */
  Zone?: string
  /**
   * <p>是否过期，true-过期，false-未过期</p>
   */
  Expired?: boolean
  /**
   * <p>是否开通，true-开通，false-未开通</p>
   */
  Deployed?: boolean
  /**
   * <p>开通服务的 VPC 名称</p>
   */
  VpcName?: string
  /**
   * <p>开通服务的 VPC 对应的网段</p>
   */
  VpcCidrBlock?: string
  /**
   * <p>开通服务的子网ID</p>
   */
  SubnetId?: string
  /**
   * <p>开通服务的子网名称</p>
   */
  SubnetName?: string
  /**
   * <p>开通服务的子网网段</p>
   */
  CidrBlock?: string
  /**
   * <p>外部IP</p>
   */
  PublicIpSet?: Array<string>
  /**
   * <p>内部IP</p>
   */
  PrivateIpSet?: Array<string>
  /**
   * <p>服务开通的高级功能列表，如:[DB]</p>
   */
  ModuleSet?: Array<string>
  /**
   * <p>已使用的授权点数</p>
   */
  UsedNodes?: number
  /**
   * <p>扩展点数</p>
   */
  ExtendPoints?: number
  /**
   * <p>带宽扩展包个数(4M)</p>
   */
  PackageBandwidth?: number
  /**
   * <p>授权点数扩展包个数(50点)</p>
   */
  PackageNode?: number
  /**
   * <p>日志投递规格信息</p>
   */
  LogDeliveryArgs?: string
  /**
   * <p>堡垒机资源LB</p>
   */
  ClbSet?: Array<Clb>
  /**
   * <p>网络域个数</p>
   */
  DomainCount?: number
  /**
   * <p>已经使用的网络域个数</p>
   */
  UsedDomainCount?: number
  /**
   * <p>开启的网络域个数（不包含默认网络域）</p>
   */
  EnabledDomainCount?: number
  /**
   * <p>0 非试用版，1 试用版</p>
   */
  Trial?: number
  /**
   * <p>日志投递规格信息</p>
   */
  LogDelivery?: string
  /**
   * <p>cdc集群id</p>
   */
  CdcClusterId?: string
  /**
   * <p>部署模式 默认0 0-cvm 1-tke</p>
   */
  DeployModel?: number
  /**
   * <p>0 默认值，非内网访问，1 内网访问，2 内网访问开通中，3 内网访问关闭中</p>
   */
  IntranetAccess?: number
  /**
   * <p>内网访问的ip</p>
   */
  IntranetPrivateIpSet?: Array<string>
  /**
   * <p>开通内网访问的vpc</p>
   */
  IntranetVpcId?: string
  /**
   * <p>开通内网访问的subnetId</p>
   * @deprecated
   */
  IntranetSubnetId?: string
  /**
   * <p>开通内网访问的子网集合</p>
   */
  IntranetSubnetIdSet?: Array<string>
  /**
   * <p>开通内网访问vpc的网段</p>
   */
  IntranetVpcCidr?: string
  /**
   * <p>堡垒机内网ip自定义域名</p>
   */
  DomainName?: string
  /**
   * <p>是否共享clb，true-共享clb，false-独享clb</p>
   */
  ShareClb?: boolean
  /**
   * <p>共享clb id</p>
   */
  OpenClbId?: string
  /**
   * <p>运营商信息</p>
   */
  LbVipIsp?: string
  /**
   * <p>linux资产命令行运维端口</p>
   */
  TUICmdPort?: number
  /**
   * <p>linux资产直连端口</p>
   */
  TUIDirectPort?: number
  /**
   * <p>1 默认值，web访问开启，0 web访问关闭，2 web访问开通中，3 web访问关闭中</p>
   */
  WebAccess?: number
  /**
   * <p>1 默认值，客户单访问开启，0 客户端访问关闭，2 客户端访问开通中，3 客户端访问关闭中</p>
   */
  ClientAccess?: number
  /**
   * <p>1 默认值，外网访问开启，0 外网访问关闭，2 外网访问开通中，3 外网访问关闭中</p>
   */
  ExternalAccess?: number
  /**
   * <p>0默认值。0-免费版（试用版）ioa，1-付费版ioa</p>
   */
  IOAResource?: number
  /**
   * <p>零信任堡垒机用户扩展包个数。1个扩展包对应20个用户数</p>
   */
  PackageIOAUserCount?: number
  /**
   * <p>零信任堡垒机带宽扩展包个数。一个扩展包表示4M带宽</p>
   */
  PackageIOABandwidth?: number
  /**
   * <p>堡垒机实例对应的零信任实例id</p>
   */
  IOAResourceId?: string
  /**
   * <p>资源类型 免费版/标准版/专业版 /国密版 free/standard/pro/gm</p>
   */
  ResourceEdition?: string
  /**
   * <p>计费周期 年：y，月：m，日：d，时：h，分：M，秒：s，一次性购买：p</p>
   */
  TimeUnit?: string
  /**
   * <p>计费时长</p>
   */
  TimeSpan?: number
  /**
   * <p>计费模式 0后付费，1预付费</p>
   */
  PayMode?: number
  /**
   * <p>计费侧地域</p>
   */
  BillingRegion?: string
  /**
   * <p>计费侧可用区</p>
   */
  BillingZone?: string
  /**
   * <p>部署的cvm个数</p>
   */
  DeployCvmCount?: number
  /**
   * <p>堡垒机实例的可用区信息</p>
   */
  ResourceZoneSet?: Array<ResourceDeployZone>
  /**
   * <p>多账号额度</p>
   */
  OrgAccountQuota?: number
}

/**
 * RunChangePwdTask返回参数结构体
 */
export interface RunChangePwdTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindDeviceResource请求参数结构体
 */
export interface BindDeviceResourceRequest {
  /**
   * 资产ID集合
   */
  DeviceIdSet: Array<number | bigint>
  /**
   * 堡垒机服务ID
   */
  ResourceId?: string
  /**
   * 网络域ID
   */
  DomainId?: string
  /**
   * K8S集群托管账号维度。1-集群，2-命名空间，3-工作负载
   */
  ManageDimension?: number
  /**
   * K8S集群托管账号id
   */
  ManageAccountId?: number
  /**
   * K8S集群托管账号名称
   */
  ManageAccount?: string
  /**
   * K8S集群托管账号凭证
   */
  ManageKubeconfig?: string
  /**
   * K8S集群托管的namespace
   */
  Namespace?: string
  /**
   * K8S集群托管的workload
   */
  Workload?: string
}

/**
 * CheckLDAPConnection返回参数结构体
 */
export interface CheckLDAPConnectionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyReconnectionSetting请求参数结构体
 */
export interface ModifyReconnectionSettingRequest {
  /**
   * 重试次数,取值范围：0-20
   */
  ReconnectionMaxCount: number
  /**
   * true：限制重连次数，false：不限制重连次数
   */
  Enable: boolean
}

/**
 * RunOperationTask请求参数结构体
 */
export interface RunOperationTaskRequest {
  /**
   * 运维任务ID
   */
  Id: number
}

/**
 * SearchFileBySid返回参数结构体
 */
export interface SearchFileBySidResponse {
  /**
   * <p>记录数</p>
   */
  TotalCount?: number
  /**
   * <p>某会话的文件操作列表</p>
   */
  SearchFileBySidResult?: Array<SearchFileBySidResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 访问权限
 */
export interface Acl {
  /**
   * <p>访问权限ID</p>
   */
  Id?: number
  /**
   * <p>访问权限名称</p>
   */
  Name?: string
  /**
   * <p>是否开启磁盘映射</p>
   */
  AllowDiskRedirect?: boolean
  /**
   * <p>是否开启剪贴板文件上行</p>
   */
  AllowClipFileUp?: boolean
  /**
   * <p>是否开启剪贴板文件下行</p>
   */
  AllowClipFileDown?: boolean
  /**
   * <p>是否开启剪贴板文本（目前含图片）上行</p>
   */
  AllowClipTextUp?: boolean
  /**
   * <p>是否开启剪贴板文本（目前含图片）下行</p>
   */
  AllowClipTextDown?: boolean
  /**
   * <p>是否开启文件传输上传</p>
   */
  AllowFileUp?: boolean
  /**
   * <p>文件传输上传大小限制（预留参数，暂未启用）</p><p>单位：Byte</p>
   */
  MaxFileUpSize?: number
  /**
   * <p>是否开启文件传输下载</p>
   */
  AllowFileDown?: boolean
  /**
   * <p>文件传输下载大小限制（预留参数，暂未启用）</p><p>单位：Byte</p>
   */
  MaxFileDownSize?: number
  /**
   * <p>是否允许任意账号登录</p>
   */
  AllowAnyAccount?: boolean
  /**
   * <p>关联的用户列表</p>
   */
  UserSet?: Array<User>
  /**
   * <p>关联的用户组列表</p>
   */
  UserGroupSet?: Array<Group>
  /**
   * <p>关联的资产列表</p>
   */
  DeviceSet?: Array<Device>
  /**
   * <p>关联的资产组列表</p>
   */
  DeviceGroupSet?: Array<Group>
  /**
   * <p>关联的账号列表</p>
   */
  AccountSet?: Array<string>
  /**
   * <p>关联的高危命令模板列表</p>
   */
  CmdTemplateSet?: Array<CmdTemplate>
  /**
   * <p>是否开启 RDP 磁盘映射文件上传</p>
   */
  AllowDiskFileUp?: boolean
  /**
   * <p>是否开启 RDP 磁盘映射文件下载</p>
   */
  AllowDiskFileDown?: boolean
  /**
   * <p>是否开启 rz sz 文件上传</p>
   */
  AllowShellFileUp?: boolean
  /**
   * <p>是否开启 rz sz 文件下载</p>
   */
  AllowShellFileDown?: boolean
  /**
   * <p>是否开启 SFTP 文件删除</p>
   */
  AllowFileDel?: boolean
  /**
   * <p>访问权限生效时间，如:&quot;2021-09-22T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateFrom?: string
  /**
   * <p>访问权限失效时间，如:&quot;2021-09-23T00:00:00+00:00&quot;<br>生效、失效时间不填则访问权限长期有效</p>
   */
  ValidateTo?: string
  /**
   * <p>访问权限状态，1 - 已生效，2 - 未生效，3 - 已过期</p>
   */
  Status?: number
  /**
   * <p>所属部门的信息</p>
   */
  Department?: Department
  /**
   * <p>是否允许使用访问串，默认允许</p>
   */
  AllowAccessCredential?: boolean
  /**
   * <p>关联的数据库高危命令列表</p>
   */
  ACTemplateSet?: Array<ACTemplate>
  /**
   * <p>关联的白命令命令</p>
   */
  WhiteCmds?: Array<string>
  /**
   * <p>是否允许记录键盘</p>
   */
  AllowKeyboardLogger?: boolean
  /**
   * <p>关联的应用资产列表</p>
   */
  AppAssetSet?: Array<AppAsset>
  /**
   * <p>权限类型 0-默认普通权限 1-工单权限,2-权限工单权限</p>
   */
  AclType?: number
  /**
   * <p>权限所属工单id</p>
   */
  TicketId?: string
  /**
   * <p>权限所属工单名称</p>
   */
  TicketName?: string
  /**
   * <p>访问串有效期最大时长，秒数，允许使用访问串时需大于0且必须为86400整数倍</p>
   */
  MaxAccessCredentialDuration?: number
}

/**
 * 资产标签
 */
export interface TagFilter {
  /**
   * 标签键
   */
  TagKey: string
  /**
   * 标签值
   */
  TagValue?: Array<string>
}

/**
 * DescribeDevices请求参数结构体
 */
export interface DescribeDevicesRequest {
  /**
   * <p>资产ID集合</p>
   */
  IdSet?: Array<number | bigint>
  /**
   * <p>资产名或资产IP，模糊查询</p>
   */
  Name?: string
  /**
   * <p>暂未使用</p>
   */
  Ip?: string
  /**
   * <p>地域码集合</p>
   */
  ApCodeSet?: Array<string>
  /**
   * <p>操作系统类型, 1 - Linux, 2 - Windows, 3 - MySQL, 4 - SQLServer</p>
   */
  Kind?: number
  /**
   * <p>分页偏移位置，默认值为0</p>
   */
  Offset?: number
  /**
   * <p>每页条目数量</p><p>取值范围：[0, 500]</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>有该资产访问权限的用户ID集合</p>
   */
  AuthorizedUserIdSet?: Array<number | bigint>
  /**
   * <p>过滤条件，资产绑定的堡垒机服务ID集合</p>
   */
  ResourceIdSet?: Array<string>
  /**
   * <p>可提供按照多种类型过滤, 1 - Linux, 2 - Windows, 3 - MySQL, 4 - SQLServer</p>
   */
  KindSet?: Array<number | bigint>
  /**
   * <p>资产是否包含托管账号。1，包含；0，不包含</p><p>已废弃</p>
   */
  ManagedAccount?: string
  /**
   * <p>过滤条件，可按照部门ID进行过滤</p>
   */
  DepartmentId?: string
  /**
   * <p>资产所属云账号id</p>
   */
  AccountIdSet?: Array<number | bigint>
  /**
   * <p>云厂商类型，1-腾讯云，2-阿里云</p>
   */
  ProviderTypeSet?: Array<number | bigint>
  /**
   * <p>同步的云资产状态，标记同步的资产的状态情况，0-已删除,1-正常,2-已隔离,3-已过期</p>
   */
  CloudDeviceStatusSet?: Array<number | bigint>
  /**
   * <p>过滤条件，可按照标签键、标签进行过滤。如果同时指定标签键和标签过滤条件，它们之间为“AND”的关系</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>过滤数组。支持的Name：<br>BindingStatus 绑定状态</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>所属成员 AppId</p>
   */
  OwnerAppIds?: Array<number | bigint>
}

/**
 * 部门管理员信息
 */
export interface DepartmentManagerUser {
  /**
   * 管理员Id
   */
  ManagerId?: string
  /**
   * 管理员姓名
   */
  ManagerName?: string
}

/**
 * 权限控制模板对象
 */
export interface ACTemplate {
  /**
   * 模板id
   */
  TemplateId?: string
  /**
   * 模板名称
   */
  TemplateName?: string
  /**
   * 模板描述
   */
  Description?: string
}

/**
 * ModifyAccessWhiteListStatus请求参数结构体
 */
export interface ModifyAccessWhiteListStatusRequest {
  /**
   * true：放开全部来源IP；false：不放开全部来源IP
   */
  AllowAny: boolean
}

/**
 * SearchSessionCommand请求参数结构体
 */
export interface SearchSessionCommandRequest {
  /**
   * 检索的目标命令，为模糊搜索
   */
  Cmd: string
  /**
   * 开始时间，不得早于当前时间的180天前
   */
  StartTime: string
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 默认值为20，最大200
   */
  Limit?: number
  /**
   * Cmd字段前端是否做base64加密
0：否，1：是
   */
  Encoding?: number
  /**
   * 结束时间
   */
  EndTime?: string
}

/**
 * SearchFileBySid请求参数结构体
 */
export interface SearchFileBySidRequest {
  /**
   * <p>会话Id</p><p>若该字段设置值，则其他入参字段不作为搜索依据，仅按照Id值作为唯一过滤条件搜索会话信息</p>
   */
  Sid: string
  /**
   * <p>是否创建审计日志,通过查看按钮调用时为true,其他为false</p>
   */
  AuditLog: boolean
  /**
   * <p>分页的页内记录数，默认为20，最大200</p>
   */
  Limit?: number
  /**
   * <p>可填写路径名或文件名</p>
   */
  FileName?: string
  /**
   * <p>分页用偏移量</p>
   */
  Offset?: number
  /**
   * <p>1-已放行，  2-已阻断</p>
   */
  AuditAction?: number
  /**
   * <p>1-已放行，  2-已阻断</p>
   */
  AuditActionSet?: Array<number | bigint>
  /**
   * <p>以Protocol和Method为条件查询</p>
   */
  TypeFilters?: Array<SearchFileTypeFilter>
}

/**
 * DescribeOperationEvent返回参数结构体
 */
export interface DescribeOperationEventResponse {
  /**
   * 操作日志列表
   */
  OperationEventSet?: Array<OperationEvent>
  /**
   * 总记录数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDomains返回参数结构体
 */
export interface DescribeDomainsResponse {
  /**
   * <p>网络域总数</p>
   */
  TotalCount?: number
  /**
   * <p>网络域列表</p>
   */
  DomainSet?: Array<Domain>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableIntranetAccess返回参数结构体
 */
export interface EnableIntranetAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserDirectory请求参数结构体
 */
export interface ModifyUserDirectoryRequest {
  /**
   * <p>目录id</p>
   */
  Id: number
  /**
   * <p>ioa分组信息</p>
   */
  UserOrgSet: Array<UserOrg>
  /**
   * <p>是否开启自动同步</p>
   */
  AutoSync?: boolean
  /**
   * <p>同步周期（5段式 crontab 表达式）</p>
   */
  SyncCron?: string
}

/**
 * DisableWebAccess返回参数结构体
 */
export interface DisableWebAccessResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReplaySession返回参数结构体
 */
export interface ReplaySessionResponse {
  /**
   * 回放所需信息
   */
  ReplayInfo?: ReplayInformation
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ApproveTicket请求参数结构体
 */
export interface ApproveTicketRequest {
  /**
   * 工单唯一id，数据库索引id
   */
  Id: number
  /**
   * 2-审批通过，4-审批驳回
   */
  Status: number
  /**
   * 审批意见
   */
  ApproveDesc: string
  /**
   * 申请时间戳，单位微妙
   */
  ApplyTimeVersion: number
  /**
   * 审批权限工单时，设置的有效期开始时间，默认为当前时间
   */
  StartTime?: string
  /**
   * 审批权限工单时，设置的有效期的结束时间，默认有限期为1天
   */
  EndTime?: string
  /**
   * 是否开启磁盘映射
   */
  AllowDiskRedirect?: boolean
  /**
   * 是否开启剪贴板文件上行
   */
  AllowClipFileUp?: boolean
  /**
   * 是否开启剪贴板文件下行
   */
  AllowClipFileDown?: boolean
  /**
   * 是否开启剪贴板文本（含图片）上行
   */
  AllowClipTextUp?: boolean
  /**
   * 是否开启剪贴板文本（含图片）下行
   */
  AllowClipTextDown?: boolean
  /**
   * 是否开启 SFTP 文件上传
   */
  AllowFileUp?: boolean
  /**
   * 文件传输上传大小限制（预留参数，目前暂未使用）
   */
  MaxFileUpSize?: number
  /**
   * 是否开启 SFTP 文件下载
   */
  AllowFileDown?: boolean
  /**
   * 文件传输下载大小限制（预留参数，目前暂未使用）
   */
  MaxFileDownSize?: number
  /**
   * 是否开启rdp磁盘映射文件上传
   */
  AllowDiskFileUp?: boolean
  /**
   * 是否开启rdp磁盘映射文件下载
   */
  AllowDiskFileDown?: boolean
  /**
   * 是否开启rz sz文件上传
   */
  AllowShellFileUp?: boolean
  /**
   * 是否开启rz sz文件下载
   */
  AllowShellFileDown?: boolean
  /**
   * 是否开启 SFTP 文件删除
   */
  AllowFileDel?: boolean
  /**
   * 是否允许使用访问串，默认允许
   */
  AllowAccessCredential?: boolean
  /**
   * 关联的高危命令模板ID
   */
  CmdTemplateIdSet?: Array<number | bigint>
  /**
   * 关联高危DB模板ID
   */
  ACTemplateIdSet?: Array<string>
  /**
   * 部门id
   */
  DepartmentId?: string
  /**
   * 是否允许键盘记录
   */
  AllowKeyboardLogger?: boolean
}

/**
 * DeleteAcls返回参数结构体
 */
export interface DeleteAclsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeviceGroupMembers请求参数结构体
 */
export interface DescribeDeviceGroupMembersRequest {
  /**
   * true - 查询已在该资产组的资产，false - 查询未在该资产组的资产
   */
  Bound: boolean
  /**
   * 资产组ID，Id和IdSet二选一
   */
  Id?: number
  /**
   * 资产组ID集合，传Id，IdSet不生效。
   */
  IdSet?: Array<number | bigint>
  /**
   * 资产名或资产IP，模糊查询
   */
  Name?: string
  /**
   * 主机绑定的堡垒机服务ID集合  未绑定的通过Filters进行传递
   */
  ResourceIdSet?: Array<string>
  /**
   * 分页偏移位置，默认值为0
   */
  Offset?: number
  /**
   * 每页条目数，默认20, 最大500
   */
  Limit?: number
  /**
   * 资产类型，1 - Linux，2 - Windows，3 - MySQL，4 - SQLServer
   */
  Kind?: number
  /**
   * 资产类型集合，1 - Linux，2 - Windows，3 - MySQL，4 - SQLServer
   */
  KindSet?: Array<number | bigint>
  /**
   * 所属部门ID
   */
  DepartmentId?: string
  /**
   * 过滤条件,支持 BindingStatus｜VpcId ｜InstanceId ｜DeviceAccount ｜ManageDimension｜DomainId｜Ip｜Name
   */
  Filters?: Array<Filter>
  /**
   * 过滤条件，可按照标签键、标签进行过滤。如果同时指定标签键和标签过滤条件，它们之间为“AND”的关系
   */
  TagFilters?: Array<TagFilter>
}

/**
 * DeleteDeviceGroups返回参数结构体
 */
export interface DeleteDeviceGroupsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddDeviceGroupMembers请求参数结构体
 */
export interface AddDeviceGroupMembersRequest {
  /**
   * 资产组ID
   */
  Id: number
  /**
   * 需要添加到资产组的资产ID集合
   */
  MemberIdSet: Array<number | bigint>
}

/**
 * DeleteDeviceAccounts返回参数结构体
 */
export interface DeleteDeviceAccountsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAccessWhiteListRules返回参数结构体
 */
export interface DeleteAccessWhiteListRulesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchFile返回参数结构体
 */
export interface SearchFileResponse {
  /**
   * <p>记录数</p>
   */
  TotalCount?: number
  /**
   * <p>文件操作列表</p>
   */
  Files?: Array<SearchFileResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
