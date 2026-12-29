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
 * DeleteL3Conn返回参数结构体
 */
export interface DeleteL3ConnResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetDevice返回参数结构体
 */
export interface GetDeviceResponse {
  /**
   * 设备详细信息
   */
  DeviceDetails?: DeviceDetails
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetMultiFlowStatistic返回参数结构体
 */
export interface GetMultiFlowStatisticResponse {
  /**
   * <p>批量设备流量信息</p>
   */
  FlowDetails?: Array<FlowDetails>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回上报的订单信息
 */
export interface OrderInfo {
  /**
   * 父账号uin
   */
  Uin?: string
  /**
   * 项目id
   */
  ProjectId?: string
  /**
   * 用量类型
   */
  PackageType?: string
  /**
   * 订单编号唯一标识符
   */
  OrderId?: string
  /**
   * 上报月份，默认当前月
   */
  ReportMonth?: string
  /**
   * 数据更新时间
   */
  Updated?: string
}

/**
 * 设备流量信息
 */
export interface FlowDetails {
  /**
   * 流量数据点
   */
  NetDetails?: Array<NetDetails>
  /**
   * 设备ID
   */
  DeviceId?: string
  /**
   * 流量最大值（单位：bytes）
   */
  MaxValue?: number
  /**
   * 流量平均值（单位：bytes）
   */
  AvgValue?: number
  /**
   * 流量总值（单位：bytes）
   */
  TotalValue?: number
}

/**
 * UpdateApplicationKey返回参数结构体
 */
export interface UpdateApplicationKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateL3Conn返回参数结构体
 */
export interface UpdateL3ConnResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateHardware返回参数结构体
 */
export interface UpdateHardwareResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 更新设备网络状态信息
 */
export interface UpdateNetInfo {
  /**
   * 网络类型：
0:数据
1:Wi-Fi
   */
  Type?: number
  /**
   * 启用/禁用
   */
  DataEnable?: boolean
  /**
   * 上行限速：bit
   */
  UploadLimit?: number
  /**
   * 下行限速：bit
   */
  DownloadLimit?: number
  /**
   * 网卡名
   */
  NetInfoName?: string
}

/**
 * UpdateL3Switch请求参数结构体
 */
export interface UpdateL3SwitchRequest {
  /**
   * <p>互通规则ID</p>
   */
  L3ConnId: string
  /**
   * <p>互通规则开关</p>
   */
  Enable?: boolean
}

/**
 * 接入点信息
 */
export interface AccessPointInfo {
  /**
   * <p>接入点运营商。</p>
   */
  Vendor?: string
  /**
   * <p>接入点地址。</p>
   */
  PublicAddr?: string
  /**
   * <p>接入点地域。</p>
   */
  Region?: string
  /**
   * <p>接入点大区。</p>
   */
  BigArea?: string
  /**
   * <p>接入点是否可用。</p><p>枚举值：</p><ul><li>true： 接入点可用</li><li>false： 接入点不可用</li></ul>
   */
  Available?: boolean
  /**
   * <p>集群ID</p>
   */
  GwGroupId?: string
}

/**
 * AddL3Conn请求参数结构体
 */
export interface AddL3ConnRequest {
  /**
   * <p>设置互通网段CIDR1，支持： 10.0.0.0 - 10.255.255.255，172.16.0.0 - 172.31.255.255，192.168.0.0 - 192.168.255.255</p>
   */
  Cidr1: string
  /**
   * <p>设置互通网段CIDR2，支持： 10.0.0.0 - 10.255.255.255，172.16.0.0 - 172.31.255.255，192.168.0.0 - 192.168.255.255</p>
   */
  Cidr2: string
  /**
   * <p>CIDR1对应的设备ID</p>
   */
  DeviceId1: string
  /**
   * <p>CIDR2对应的设备ID</p>
   */
  DeviceId2: string
  /**
   * <p>规则描述</p>
   */
  Description?: string
}

/**
 * OrderPerLicense返回参数结构体
 */
export interface OrderPerLicenseResponse {
  /**
   * 一次性授权License的资源ID
   */
  ResourceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GroupDeleteDevice请求参数结构体
 */
export interface GroupDeleteDeviceRequest {
  /**
   * 分组ID
   */
  GroupId: string
  /**
   * 待删除的设备列表
   */
  DeviceList: Array<string>
}

/**
 * GetFlowPackages请求参数结构体
 */
export interface GetFlowPackagesRequest {
  /**
   * <p>页码，从1开始</p>
   */
  PageNumber: number
  /**
   * <p>每页个数</p>
   */
  PageSize: number
  /**
   * <p>流量包的唯一资源ID</p>
   */
  ResourceId?: string
  /**
   * <p>流量包绑定的设备ID</p>
   */
  DeviceId?: string
  /**
   * <p>流量包状态，0：未生效，1：有效期内，2：已过期</p>
   */
  Status?: number
  /**
   * <p>生效时间在此时间之后</p>
   */
  ActiveTimeStart?: string
  /**
   * <p>生效时间在此时间之前</p>
   */
  ActiveTimeEnd?: string
}

/**
 * SetNotifyUrl返回参数结构体
 */
export interface SetNotifyUrlResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetCustomerGatewayClusterList返回参数结构体
 */
export interface GetCustomerGatewayClusterListResponse {
  /**
   * <p>集群列表。</p>
   */
  ClusterList?: Array<GatewayClusterInfo>
  /**
   * <p>集群总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateL3Cidr返回参数结构体
 */
export interface UpdateL3CidrResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateApplicationKey请求参数结构体
 */
export interface UpdateApplicationKeyRequest {
  /**
   * 应用的base64密钥字符串
   */
  MpApplicationKey: string
  /**
   * 应用ID
   */
  MpApplicationId: string
}

/**
 * AddApplication请求参数结构体
 */
export interface AddApplicationRequest {
  /**
   * 新建应用的应用名
   */
  MpApplicationName: string
  /**
   * 新建设备的备注
   */
  Remark?: string
  /**
   * 新建应用的base64密钥字符串，非必选，如果不填写则由系统自动生成
   */
  MpApplicationKey?: string
  /**
   * 接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。不填默认公有云网关。 具体含义： 公有云网关：即该设备只能接入公有云网关（就近接入） 自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入） 公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）
   */
  AccessScope?: number
}

/**
 * 三层互通规则信息
 */
export interface L3ConnInfo {
  /**
   * 互通规则ID
   */
  L3ConnId?: string
  /**
   * 互通设备ID
   */
  DeviceId1?: string
  /**
   * 互通规则CIDR
   */
  Cidr1?: string
  /**
   * 互通设备ID
   */
  DeviceId2?: string
  /**
   * 互通规则CIDR
   */
  Cidr2?: string
  /**
   * 互通规则启用状态
   */
  Enable?: boolean
  /**
   * 互通规则描述
   */
  Description?: string
}

/**
 * GetFlowPackages返回参数结构体
 */
export interface GetFlowPackagesResponse {
  /**
   * <p>流量包列表</p>
   */
  PackageList?: Array<FlowPackageInfo>
  /**
   * <p>总数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReportOrder请求参数结构体
 */
export interface ReportOrderRequest {
  /**
   * <p>订单编号唯一标识符</p>
   */
  OrderId: string
  /**
   * <p>项目id</p>
   */
  ProjectId?: string
  /**
   * <p>用量类型</p>
   */
  PackageType?: string
  /**
   * <p>上报月份，默认当前月</p>
   */
  ReportMonth?: string
}

/**
 * DeleteL3Conn请求参数结构体
 */
export interface DeleteL3ConnRequest {
  /**
   * 互通规则ID列表
   */
  L3ConnIdList: Array<string>
}

/**
 * 应用id列表
 */
export interface DelApplicationList {
  /**
   * 应用id
   */
  MpApplicationId: string
}

/**
 * GetVendorHardware返回参数结构体
 */
export interface GetVendorHardwareResponse {
  /**
   * 硬件信息列表
   */
  VendorHardware?: Array<VendorHardware>
  /**
   * 设备总数
   */
  Length?: number
  /**
   * 总页数
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetApplication返回参数结构体
 */
export interface GetApplicationResponse {
  /**
   * 应用ID
   */
  MpApplicationId?: string
  /**
   * 经过加密算法加密后的base64格式密钥
   */
  MpApplicationKey?: string
  /**
   * 应用名
   */
  MpApplicationName?: string
  /**
   * 设备的备注
   */
  Remark?: string
  /**
   * 接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。不填默认公有云网关。 具体含义： 公有云网关：即该设备只能接入公有云网关（就近接入） 自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入） 公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）
   */
  AccessScope?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetActiveDeviceCount返回参数结构体
 */
export interface GetActiveDeviceCountResponse {
  /**
   * <p>激活设备统计</p>
   */
  ActiveDeviceList?: Array<ActiveDeviceList>
  /**
   * <p>查询粒度，0:day, 1:week, 2:month, 不传默认为day</p>
   */
  Period?: number
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
  /**
   * <p>设备组</p>
   */
  DevGroup?: string
  /**
   * <p>license类型, 不传查询全部, 1: 租户月付，2：厂商月付，3：永久授权</p>
   */
  LicenseType?: string
  /**
   * <p>租户ID</p>
   */
  AppId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 目标IP信息
 */
export interface DestIpInfo {
  /**
   * <p>时间：s</p>
   */
  Time: string
  /**
   * <p>网关IP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GatewayIp: string
  /**
   * <p>网关地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GatewaySite: string
  /**
   * <p>目标IP数量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IpCount: number
  /**
   * <p>目标IP列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IpList: Array<string>
}

/**
 * 设备的基本信息
 */
export interface DeviceBaseInfo {
  /**
   * <p>设备唯一ID</p>
   */
  DeviceId?: string
  /**
   * <p>设备名称</p>
   */
  DeviceName?: string
  /**
   * <p>设备创建的时间，单位：ms</p>
   */
  CreateTime?: string
  /**
   * <p>设备最后在线时间，单位：ms</p>
   */
  LastTime?: string
  /**
   * <p>设备的备注</p>
   */
  Remark?: string
  /**
   * <p>接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。默认公有云网关。 具体含义： 公有云网关：即该设备只能接入公有云网关（就近接入） 自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入） 公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）</p>
   */
  AccessScope?: number
  /**
   * <p>license授权有效期 0：月度授权 1：永久授权</p>
   */
  LicensePayMode?: number
  /**
   * <p>付费方 0：厂商付费 1：客户付费</p>
   */
  Payer?: number
  /**
   * <p>设备分组ID</p>
   */
  GroupId?: string
  /**
   * <p>设备分组名称</p>
   */
  GroupName?: string
  /**
   * <p>设备无流量包处理方式，0: 按量付费，1: 截断加速</p>
   */
  FlowTrunc?: number
  /**
   * <p>设备sn</p>
   */
  Sn?: string
  /**
   * <p>厂商</p>
   */
  Vendor?: string
  /**
   * <p>可接入地域列表。</p>
   */
  AllowedRegions?: Array<string>
  /**
   * <p>设备生效的可接入自有网关集群 ID 列表（已按「分组优先」计算）</p>
   */
  AllowedClusterIds?: Array<string>
  /**
   * <p>生效配置来源：Device=设备自身配置；Group=所属分组配置；非客户自有网关设备为空串</p>
   */
  AccessClustersSource?: string
}

/**
 * ModifyPackageRenewFlag请求参数结构体
 */
export interface ModifyPackageRenewFlagRequest {
  /**
   * <p>流量包的唯一资源ID</p>
   */
  ResourceId: string
  /**
   * <p>自动续费标识。true代表自动续费，false代表不自动续费</p>
   */
  RenewFlag: boolean
}

/**
 * AddGroup请求参数结构体
 */
export interface AddGroupRequest {
  /**
   * 分组的名称
   */
  GroupName: string
  /**
   * 分组的描述
   */
  Description?: string
}

/**
 * ModifyDeviceAccessScope请求参数结构体
 */
export interface ModifyDeviceAccessScopeRequest {
  /**
   * <p>设备ID</p>
   */
  DeviceIds: Array<string>
  /**
   * <p>接入网关类型</p><p>枚举值：</p><ul><li>0： 公有云网关</li><li>1： 客户私有网关</li></ul><p>默认值：0</p><p>如果不传，则默认修改为接入公有云网关。</p>
   */
  AccessScope?: number
}

/**
 * GetGroupList请求参数结构体
 */
export interface GetGroupListRequest {
  /**
   * 每页显示记录数，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备
示例值：10
   */
  PageSize: number
  /**
   * 当前查看页码，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备
示例值：1
   */
  PageNumber: number
  /**
   * 搜索分组的关键字，为空时匹配所有分组
   */
  Keyword?: string
}

/**
 * 硬件信息
 */
export interface HardwareInfo {
  /**
   * <p>设备ID</p>
   */
  DeviceId?: string
  /**
   * <p>设备名称</p>
   */
  DeviceName?: string
  /**
   * <p>激活时间</p>
   */
  ActiveTime?: string
  /**
   * <p>最后在线时间</p>
   */
  LastOnlineTime?: string
  /**
   * <p>备注</p>
   */
  Description?: string
  /**
   * <p>厂商备注</p>
   */
  VendorDescription?: string
  /**
   * <p>license计费模式： 1，租户月付费 2，厂商月付费 3，license永久授权<br>注：后续将废弃此参数，新接入请使用LicensePayMode和Payer</p>
   */
  LicenseChargingMode?: number
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>硬件序列号</p>
   */
  SN?: string
  /**
   * <p>license授权有效期<br>0：月度授权<br>1：永久授权</p>
   */
  LicensePayMode?: number
  /**
   * <p>付费方<br>0：客户付费<br>1：厂商付费</p>
   */
  Payer?: number
  /**
   * <p>设备分组ID</p>
   */
  GroupId?: string
  /**
   * <p>设备分组名称</p>
   */
  GroupName?: string
  /**
   * <p>设备无流量包处理方式，0: 按量付费，1: 截断加速</p>
   */
  FlowTrunc?: number
  /**
   * <p>厂商设备ID</p>
   */
  HardwareId?: string
  /**
   * <p>接入环境</p><p>枚举值：</p><ul><li>0： 公有云网关</li><li>1： 自有网关</li></ul>
   */
  AccessScope?: number
  /**
   * <p>生效的可接入自有网关集群 ID 列表</p>
   */
  AllowedClusterIds?: Array<string>
  /**
   * <p>可接入集群配置来源</p>
   */
  AccessClustersSource?: string
  /**
   * <p>可接入网关地域</p>
   */
  AllowedRegions?: Array<string>
}

/**
 * DeleteApplication返回参数结构体
 */
export interface DeleteApplicationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetGroupDetail请求参数结构体
 */
export interface GetGroupDetailRequest {
  /**
   * <p>分组ID</p>
   */
  GroupId: string
  /**
   * <p>每页显示记录数。PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备</p>
   */
  PageSize: number
  /**
   * <p>页码。PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备</p>
   */
  PageNumber: number
  /**
   * <p>搜索关键字</p>
   */
  KeyWord?: string
}

/**
 * GroupDeleteDevice返回参数结构体
 */
export interface GroupDeleteDeviceResponse {
  /**
   * 分组中的设备数量
   */
  DeviceNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GroupAddDevice请求参数结构体
 */
export interface GroupAddDeviceRequest {
  /**
   * 分组ID
   */
  GroupId: string
  /**
   * 待添加的设备列表
   */
  DeviceList: Array<string>
}

/**
 * GetStatisticData返回参数结构体
 */
export interface GetStatisticDataResponse {
  /**
   * <p>文件地址url</p>
   */
  FilePath?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateApplicationInfo请求参数结构体
 */
export interface UpdateApplicationInfoRequest {
  /**
   * 应用ID
   */
  MpApplicationId: string
  /**
   * 新建应用的应用名
   */
  MpApplicationName?: string
  /**
   * 新建设备的备注
   */
  Remark?: string
  /**
   * 接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。不填默认公有云网关。 具体含义： 公有云网关：即该设备只能接入公有云网关（就近接入） 自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入） 公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）
   */
  AccessScope?: number
}

/**
 * DescribeAccessPointList请求参数结构体
 */
export interface DescribeAccessPointListRequest {
  /**
   * <p>地域列表</p>
   */
  Regions?: Array<string>
}

/**
 * UpdateCustomerGatewayCluster返回参数结构体
 */
export interface UpdateCustomerGatewayClusterResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddL3Conn返回参数结构体
 */
export interface AddL3ConnResponse {
  /**
   * <p>互通规则ID</p>
   */
  L3ConnId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetHardwareInfo请求参数结构体
 */
export interface GetHardwareInfoRequest {
  /**
   * <p>厂商名称</p>
   */
  Vendor: string
  /**
   * <p>设备SN序列号</p>
   */
  SN: string
}

/**
 * 网关信息
 */
export interface GatewayInfo {
  /**
   * <p>网关ID</p>
   */
  GatewayId?: string
  /**
   * <p>网关名称</p>
   */
  GatewayName?: string
  /**
   * <p>创建时间，单位：秒</p>
   */
  CreateTime?: number
  /**
   * <p>网关状态。0：正常，1：异常</p>
   */
  Status?: number
  /**
   * <p>网关实例数</p>
   */
  InstanceSize?: number
  /**
   * <p>网关内网IP。</p>
   */
  GatewayIp?: string
  /**
   * <p>用户名。</p>
   */
  Username?: string
  /**
   * <p>网关接入token。</p>
   */
  Token?: string
  /**
   * <p>网关注册URL。</p>
   */
  RegisterCenterUrl?: string
  /**
   * <p>网关上报URL。</p>
   */
  TelemetryUrl?: string
}

/**
 * GetFlowStatisticByGroup返回参数结构体
 */
export interface GetFlowStatisticByGroupResponse {
  /**
   * <p>流量详细信息</p>
   */
  NetDetails?: Array<NetDetails>
  /**
   * <p>查找时间段流量使用最大值（单位：byte）</p>
   */
  MaxValue?: number
  /**
   * <p>查找时间段流量使用平均值（单位：byte）</p>
   */
  AvgValue?: number
  /**
   * <p>查找时间段流量使用总量（单位：byte）</p>
   */
  TotalValue?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddGateway请求参数结构体
 */
export interface AddGatewayRequest {
  /**
   * <p>集群 ID。可通过 GetCustomerGatewayClusterList 接口获取。</p>
   */
  ClusterId: string
  /**
   * <p>网关登录用户名。最大 64 字符。</p>
   */
  Username: string
  /**
   * <p>网关登录密码。最大 128 字符。</p>
   */
  Password: string
  /**
   * <p>网关内网IP。</p>
   */
  GatewayIp: string
  /**
   * <p>地域标识。最大 32 字符。例如 ap-guangzhou。可通过 DescribeAccessPointList 接口获取。</p>
   */
  RegionId?: string
}

/**
 * GetNetMonitor返回参数结构体
 */
export interface GetNetMonitorResponse {
  /**
   * <p>监控数据</p>
   */
  MonitorData?: Array<MonitorData>
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;]<br>MC=中国大陆<br>AP=亚太<br>EU=欧洲<br>AM=美洲</p>
   */
  AccessRegion?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetNetMonitor请求参数结构体
 */
export interface GetNetMonitorRequest {
  /**
   * <p>设备id</p>
   */
  DeviceId: string
  /**
   * <p>开始时间</p>
   */
  BeginTime: number
  /**
   * <p>结束时间</p>
   */
  EndTime: number
  /**
   * <p>统计指标（上行速率：&quot;TxRate&quot;:bit/s，下行速率：&quot;RxRate&quot;:bit/s，丢包：&quot;Loss&quot;:%，时延：&quot;RTT&quot;:ms）</p>
   */
  Metrics: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
}

/**
 * ModifyDeviceAccessScope返回参数结构体
 */
export interface ModifyDeviceAccessScopeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFlowStatisticByName返回参数结构体
 */
export interface GetFlowStatisticByNameResponse {
  /**
   * <p>流量详细信息</p>
   */
  NetDetails?: Array<NetDetails>
  /**
   * <p>查找时间段流量使用最大值（单位：byte）</p>
   */
  MaxValue?: number
  /**
   * <p>查找时间段流量使用平均值（单位：byte）</p>
   */
  AvgValue?: number
  /**
   * <p>查找时间段流量使用总量（单位：byte）</p>
   */
  TotalValue?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReportOrder返回参数结构体
 */
export interface ReportOrderResponse {
  /**
   * <p>订单信息</p>
   */
  OrderInfo?: OrderInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFlowAlarmInfo请求参数结构体
 */
export type GetFlowAlarmInfoRequest = null

/**
 * GetVendorHardware请求参数结构体
 */
export interface GetVendorHardwareRequest {
  /**
   * 页码
   */
  PageNumber: number
  /**
   * 页面数量
   */
  PageSize: number
  /**
   * 关键字
   */
  Keyword?: string
  /**
   * 激活状态，
空：全部；
1:待激活；
2:已激活；
   */
  Status?: number
}

/**
 * CreateEncryptedKey请求参数结构体
 */
export type CreateEncryptedKeyRequest = null

/**
 * AddCustomerGatewayCluster请求参数结构体
 */
export interface AddCustomerGatewayClusterRequest {
  /**
   * <p>集群名称。最大 64 字符，支持字母、数字、中划线、下划线、点及中文。</p>
   */
  ClusterName: string
  /**
   * <p>部署大区标识。最大 32 字符。例如 CN 表示中国大陆。</p>
   */
  BigArea: string
  /**
   * <p>地域标识。最大 32 字符，例如 ap-guangzhou，具体取值可联系产品同学获取。</p>
   */
  RegionId?: string
}

/**
 * DeleteDevice请求参数结构体
 */
export interface DeleteDeviceRequest {
  /**
   * 删除设备的唯一ID
   */
  DeviceId: string
}

/**
 * GetGatewayList请求参数结构体
 */
export interface GetGatewayListRequest {
  /**
   * 页码，从1开始
   */
  PageNumber: number
  /**
   * 每页个数
   */
  PageSize: number
  /**
   * 网关名称
   */
  GatewayName?: string
}

/**
 * DeleteGroup请求参数结构体
 */
export interface DeleteGroupRequest {
  /**
   * 删除指定分组
   */
  GroupId: string
}

/**
 * CreateEncryptedKey返回参数结构体
 */
export interface CreateEncryptedKeyResponse {
  /**
   * 预置密钥
   */
  EncryptedKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateL3Switch返回参数结构体
 */
export interface UpdateL3SwitchResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccessRegions返回参数结构体
 */
export interface DescribeAccessRegionsResponse {
  /**
   * <p>地域信息列表</p>
   */
  RegionList?: Array<RegionInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateCustomerGatewayCluster请求参数结构体
 */
export interface UpdateCustomerGatewayClusterRequest {
  /**
   * <p>集群 ID。可通过 GetCustomerGatewayClusterList 接口获取。</p>
   */
  ClusterId: string
  /**
   * <p>公网访问 IP。最大 64 字符，需为合法的 IPv4 或 IPv6 地址。</p>
   */
  PublicIp: string
}

/**
 * GetL3ConnList返回参数结构体
 */
export interface GetL3ConnListResponse {
  /**
   * <p>互通规则列表</p>
   */
  L3ConnList?: Array<L3ConnInfo>
  /**
   * <p>互通规则总条数</p>
   */
  Length?: number
  /**
   * <p>总页数</p>
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCustomerGatewayCluster请求参数结构体
 */
export interface DeleteCustomerGatewayClusterRequest {
  /**
   * <p>集群 ID。可通过 GetCustomerGatewayClusterList 接口获取。</p>
   */
  ClusterId: string
}

/**
 * 分组的基本信息
 */
export interface GroupInfo {
  /**
   * <p>分组ID</p>
   */
  GroupId?: string
  /**
   * <p>分组名</p>
   */
  GroupName?: string
  /**
   * <p>分组创建的时间，单位：ms</p>
   */
  CreateTime?: string
  /**
   * <p>分组更新的时间，单位：ms</p>
   */
  UpdateTime?: string
  /**
   * <p>分组描述</p>
   */
  Description?: string
  /**
   * <p>分组中的设备数量</p>
   */
  DeviceNum?: number
  /**
   * <p>分组是否已配置可接入集群。</p><p>枚举值：</p><ul><li>0： 未配置</li><li>1： 已配置</li></ul><p>「未配置」与「已配置为空」两种状态下 AllowedClusterIds 均为空列表，需以本字段区分</p>
   */
  AccessClustersConfigured?: number
  /**
   * <p>分组配置的可接入自有网关集群 ID 列表；未配置或已配置为空均返回空列表</p>
   */
  AllowedClusterIds?: Array<string>
}

/**
 * AddApplication返回参数结构体
 */
export interface AddApplicationResponse {
  /**
   * 应用ID
   */
  MpApplicationId?: string
  /**
   * 经过加密算法加密后的base64格式密钥
   */
  MpApplicationKey?: string
  /**
   * 应用名
   */
  MpApplicationName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPackageRenewFlag返回参数结构体
 */
export interface ModifyPackageRenewFlagResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDeviceAccessRegions返回参数结构体
 */
export interface ModifyDeviceAccessRegionsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetDestIPByName返回参数结构体
 */
export interface GetDestIPByNameResponse {
  /**
   * 目标IP信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  DestIpInfo?: Array<DestIpInfo>
  /**
   * 接入区域。取值范围：['MC','AP','EU','AM'] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲
   */
  AccessRegion?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAccessRegions请求参数结构体
 */
export type DescribeAccessRegionsRequest = null

/**
 * DeleteGateway请求参数结构体
 */
export interface DeleteGatewayRequest {
  /**
   * <p>集群 ID。可通过 GetCustomerGatewayClusterList 接口获取。</p>
   */
  ClusterId: string
  /**
   * <p>网关ID。</p>
   */
  GatewayId: string
  /**
   * <p>网关内网IP。</p>
   */
  GatewayIp: string
}

/**
 * GetDevice请求参数结构体
 */
export interface GetDeviceRequest {
  /**
   * 搜索指定设备的id
   */
  DeviceId: string
}

/**
 * ActivateHardware返回参数结构体
 */
export interface ActivateHardwareResponse {
  /**
   * 完成激活的设备信息
   */
  HardwareInfo?: Array<ActivateHardware>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 客户自有网关集群信息
 */
export interface GatewayClusterInfo {
  /**
   * <p>集群 ID。</p>
   */
  ClusterId?: string
  /**
   * <p>集群名称。</p>
   */
  ClusterName?: string
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: number
  /**
   * <p>公网访问 IP。</p>
   */
  PublicIp?: string
  /**
   * <p>集群下网关实例数量。</p>
   */
  InstanceCount?: number
  /**
   * <p>网关列表。</p>
   */
  GatewayList?: Array<GatewayInfo>
  /**
   * <p>集群是否被禁用0：正常，1:禁用</p>
   */
  ManualIsolated?: number
  /**
   * <p>集群是否可用</p><p>枚举值：</p><ul><li>0： 可用</li><li>1： 不可用</li></ul>
   */
  Available?: number
}

/**
 * GetFlowStatisticByGroup请求参数结构体
 */
export interface GetFlowStatisticByGroupRequest {
  /**
   * <p>分组ID</p>
   */
  GroupId: string
  /**
   * <p>开始查找时间</p>
   */
  BeginTime: number
  /**
   * <p>截止时间</p>
   */
  EndTime: number
  /**
   * <p>流量种类（1：上行流量，2：下行流量， 3: 上下行总和）</p>
   */
  Type: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
  /**
   * <p>应用ID, 查询分组流量时无需使用。 查询应用流量时该字段为应用ID，GroupId 填写 &quot;-1&quot;</p>
   */
  MpApplicationId?: string
}

/**
 * GetDevices返回参数结构体
 */
export interface GetDevicesResponse {
  /**
   * 设备信息列表
   */
  DeviceInfos?: Array<DeviceBaseInfo>
  /**
   * 设备总记录条数
   */
  Length?: number
  /**
   * 总页数
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetPublicKey请求参数结构体
 */
export type GetPublicKeyRequest = null

/**
 * GetDestIPByName请求参数结构体
 */
export interface GetDestIPByNameRequest {
  /**
   * 设备名
   */
  DeviceName: string
  /**
   * 开始时间
   */
  BeginTime: number
  /**
   * 结束时间
   */
  EndTime: number
  /**
   * 网关类型。0：公有云网关；1：自有网关。不传默认为0。
   */
  GatewayType?: number
}

/**
 * GetDevices请求参数结构体
 */
export interface GetDevicesRequest {
  /**
   * 每页显示记录数，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备
   */
  PageSize: number
  /**
   * 当前查看页码，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备
   */
  PageNumber: number
  /**
   * 搜索设备的关键字（ID或者设备名），为空时匹配所有设备
   */
  Keyword?: string
  /**
   * DeviceType
不传：返回所有设备；
1:自有设备；
2:三方设备
   */
  DeviceType?: number
}

/**
 * GetStatisticDataByName请求参数结构体
 */
export interface GetStatisticDataByNameRequest {
  /**
   * <p>设备名。若不指定设备，可传&quot;-1&quot;</p>
   */
  DeviceName: string
  /**
   * <p>统计开始时间，单位：s</p>
   */
  BeginTime: number
  /**
   * <p>统计结束时间，单位：s</p>
   */
  EndTime: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
  /**
   * <p>设备名列表，最多10个设备，下载多个设备流量时使用，此时DeviceName可传&quot;-1&quot;</p>
   */
  DeviceList?: Array<string>
  /**
   * <p>设备分组ID，若不指定分组则不传，按分组下载数据时使用</p>
   */
  GroupId?: string
  /**
   * <p>应用ID，若不指定应用不填，按应用下载数据时使用</p>
   */
  MpApplicationId?: string
}

/**
 * SetNotifyUrl请求参数结构体
 */
export interface SetNotifyUrlRequest {
  /**
   * <p>告警通知回调url</p>
   */
  NotifyUrl: string
  /**
   * <p>告警通知回调key</p>
   */
  CallbackKey: string
  /**
   * <p>流量包的告警阈值，设置阈值时则Url和Key不能为空</p><p>单位：%</p>
   */
  AlarmValue?: number
}

/**
 * GetDevicePayMode请求参数结构体
 */
export interface GetDevicePayModeRequest {
  /**
   * 设备ID列表
   */
  DeviceIdList: Array<string>
}

/**
 * DeleteApplication请求参数结构体
 */
export interface DeleteApplicationRequest {
  /**
   * 应用id列表
   */
  MpApplicationIdList: Array<DelApplicationList>
}

/**
 * ModifyDeviceAccessRegions请求参数结构体
 */
export interface ModifyDeviceAccessRegionsRequest {
  /**
   * <p>设备ID</p>
   */
  DeviceIds: Array<string>
  /**
   * <p>接入地域</p>
   */
  AllowedRegions?: Array<string>
}

/**
 * 网卡流量指标数据
 */
export interface SlotNetInfo {
  /**
   * <p>网卡名</p>
   */
  NetInfoName?: string
  /**
   * <p>公网IP</p>
   */
  PublicIP?: string
  /**
   * <p>指标数据</p>
   */
  Current?: number
}

/**
 * 厂商硬件详细信息
 */
export interface VendorHardware {
  /**
   * 硬件id
   */
  HardwareId?: string
  /**
   * 硬件序列号
   */
  SN?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 激活状态， 空：全部； 1:待激活； 2:已激活
   */
  Status?: number
  /**
   * 激活时间
   */
  ActiveTime?: string
  /**
   * 厂商备注
   */
  Description?: string
  /**
   * 设备id
   */
  DeviceId?: string
  /**
   * license计费模式： 1，租户月付费 2，厂商月付费 3，license永久授权
注：设备为租户付费且未激活（未选择月付还是永久付费）时，此参数返回1，仅代表租户付费。后续将废弃此参数，新接入请使用LicensePayMode和Payer
   */
  LicenseChargingMode?: number
  /**
   * 最后在线时间
   */
  LastOnlineTime?: string
  /**
   * license授权有效期
0：月度授权
1：永久授权
-1：未知
   */
  LicensePayMode?: number
  /**
   * 付费方
0：客户付费
1：厂商付费
   */
  Payer?: number
}

/**
 * 设备网络状态信息
 */
export interface DeviceNetInfo {
  /**
   * <p>网络类型：<br>0:数据<br>1:Wi-Fi<br>2:有线</p>
   */
  Type?: number
  /**
   * <p>启用/禁用</p>
   */
  DataEnable?: boolean
  /**
   * <p>上行限速，单位bps</p>
   */
  UploadLimit?: string
  /**
   * <p>下行限速，单位bps</p>
   */
  DownloadLimit?: string
  /**
   * <p>接收实时速率</p><p>单位：bps</p>
   */
  DataRx?: number
  /**
   * <p>发送实时速率</p><p>单位：bps</p>
   */
  DataTx?: number
  /**
   * <p>运营商类型：<br>1: 中国移动；<br>2: 中国电信;<br>3: 中国联通</p>
   */
  Vendor?: number
  /**
   * <p>连接状态：<br>0:无连接<br>1:连接中<br>2:已连接</p>
   */
  State?: number
  /**
   * <p>公网IP</p>
   */
  PublicIp?: string
  /**
   * <p>信号强度/单位：dbm</p>
   */
  SignalStrength?: number
  /**
   * <p>数据网络类型：<br>-1 ：无效值<br>2：2G<br>3：3G<br>4：4G<br>5：5G</p>
   */
  Rat?: number
  /**
   * <p>网卡名</p>
   */
  NetInfoName?: string
  /**
   * <p>下行实时速率（浮点数类型代替上一版本DataRx的整型）</p><p>单位：bps</p>
   */
  DownRate?: number
  /**
   * <p>上行实时速率（浮点数类型代替上一版本TxRate的整型）</p><p>单位：bps</p>
   */
  UpRate?: number
}

/**
 * 网络详细信息
 */
export interface NetDetails {
  /**
   * 流量值（byte）
   */
  Current?: number
  /**
   * 时间点，单位：s
   */
  Time?: string
}

/**
 * 激活设备
 */
export interface ActivateHardware {
  /**
   * 厂商名称
   */
  Vendor: string
  /**
   * 设备SN序列号
   */
  SN: string
  /**
   * 设备名称
   */
  DeviceName: string
  /**
   * 备注
   */
  Description?: string
  /**
   * 设备密钥
   */
  DataKey?: string
  /**
   * 接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。不填默认公有云网关。 具体含义： 公有云网关：即该设备只能接入公有云网关（就近接入） 自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入） 公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）
   */
  AccessScope?: number
  /**
   * 当付费方为租户时，可选择租户license付费方式：
0，月度授权
1，永久授权
若不传则默认为月度授权。
当付费方为厂商时，此参数无效

   */
  LicensePayMode?: number
  /**
   * 设备分组ID
   */
  GroupId?: string
  /**
   * 设备分组名称，预留参数，需要分组时传入GroupId
   */
  GroupName?: string
  /**
   * 设备无流量包处理方式，0: 按量付费，1: 截断加速
   */
  FlowTrunc?: number
  /**
   * 激活后的设备ID
   */
  DeviceId?: string
}

/**
 * DownloadActiveDeviceCount返回参数结构体
 */
export interface DownloadActiveDeviceCountResponse {
  /**
   * <p>URL地址</p>
   */
  FilePath?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetHardwareList请求参数结构体
 */
export interface GetHardwareListRequest {
  /**
   * <p>页码</p>
   */
  PageNumber: number
  /**
   * <p>页面设备数量</p>
   */
  PageSize: number
  /**
   * <p>关键字</p>
   */
  Keyword?: string
}

/**
 * GetFlowStatisticByName请求参数结构体
 */
export interface GetFlowStatisticByNameRequest {
  /**
   * <p>设备名称</p>
   */
  DeviceName: string
  /**
   * <p>开始查找时间</p>
   */
  BeginTime: number
  /**
   * <p>截止时间</p>
   */
  EndTime: number
  /**
   * <p>流量种类（1：上行流量，2：下行流量，3：上下行总和）</p>
   */
  Type: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
  /**
   * <p>设备名列表，用于查询多设备流量，该字段启用时DeviceId可传&quot;-1&quot;</p>
   */
  DeviceList?: Array<string>
}

/**
 * DescribeAccessPointList返回参数结构体
 */
export interface DescribeAccessPointListResponse {
  /**
   * <p>接入点列表</p>
   */
  AccessPointList?: Array<AccessPointInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCustomerGatewayCluster返回参数结构体
 */
export interface AddCustomerGatewayClusterResponse {
  /**
   * <p>集群 ID。</p>
   */
  ClusterId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 设备详细信息
 */
export interface DeviceDetails {
  /**
   * <p>设备基本信息</p>
   */
  DeviceBaseInfo?: DeviceBaseInfo
  /**
   * <p>设备网络信息</p>
   */
  DeviceNetInfo?: Array<DeviceNetInfo>
  /**
   * <p>聚合服务器地址</p>
   */
  GatewaySite?: string
  /**
   * <p>业务下行速率</p><p>单位：bps</p>
   */
  BusinessDownRate?: number
  /**
   * <p>业务上行速率</p><p>单位：bps</p>
   */
  BusinessUpRate?: number
}

/**
 * GetHardwareInfo返回参数结构体
 */
export interface GetHardwareInfoResponse {
  /**
   * <p>license授权有效期<br>0：月度授权<br>1：永久授权<br>-1：未知</p>
   */
  LicensePayMode?: number
  /**
   * <p>付费方 0：客户付费 1：厂商付费</p>
   */
  Payer?: number
  /**
   * <p>硬件序列号</p>
   */
  SN?: string
  /**
   * <p>厂商名称</p>
   */
  Vendor?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFlowStatisticByRegion返回参数结构体
 */
export interface GetFlowStatisticByRegionResponse {
  /**
   * <p>流量详细信息</p>
   */
  NetDetails?: Array<NetDetails>
  /**
   * <p>查找时间段流量使用最大值（单位：byte）</p>
   */
  MaxValue?: number
  /**
   * <p>查找时间段流量使用平均值（单位：byte）</p>
   */
  AvgValue?: number
  /**
   * <p>查找时间段流量使用总量（单位：byte）</p>
   */
  TotalValue?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ActivateHardware请求参数结构体
 */
export interface ActivateHardwareRequest {
  /**
   * 待激活的设备列表
   */
  Hardware: Array<ActivateHardware>
}

/**
 * GetMultiFlowStatistic请求参数结构体
 */
export interface GetMultiFlowStatisticRequest {
  /**
   * <p>设备id列表，单次最多请求10个设备</p>
   */
  DeviceIds: Array<string>
  /**
   * <p>开始时间</p>
   */
  BeginTime: number
  /**
   * <p>结束时间</p>
   */
  EndTime: number
  /**
   * <p>统计流量类型（1：上行流量，2：下行流量， 3: 上下行总和）</p>
   */
  Type: number
  /**
   * <p>统计时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
}

/**
 * GetFlowAlarmInfo返回参数结构体
 */
export interface GetFlowAlarmInfoResponse {
  /**
   * 流量包的告警阈值
   */
  AlarmValue?: number
  /**
   * 告警通知回调url
   */
  NotifyUrl?: string
  /**
   * 告警通知回调key
   */
  CallbackKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFlowStatisticByRegion请求参数结构体
 */
export interface GetFlowStatisticByRegionRequest {
  /**
   * <p>开始查找时间</p>
   */
  BeginTime: number
  /**
   * <p>截止时间</p>
   */
  EndTime: number
  /**
   * <p>流量种类（1：上行流量，2：下行流量， 3: 上下行总和）</p>
   */
  Type: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。</p>
   */
  GatewayType: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
}

/**
 * OrderFlowPackage请求参数结构体
 */
export interface OrderFlowPackageRequest {
  /**
   * <p>流量包规格类型。可取值如下：<br>DEVICE_1_FLOW_20G、DEVICE_2_FLOW_50G、<br>DEVICE_3_FLOW_100G、<br>DEVICE_5_FLOW_500G，分别代表20G、50G、100G、500G档位的流量包。<br>档位也影响流量包可绑定的设备数量上限：<br>20G：最多绑定1个设备<br>50G：最多绑定2个设备<br>100G：最多绑定3个设备<br>500G：最多绑定5个设备</p>
   */
  PackageType: string
  /**
   * <p>流量包绑定的设备ID列表。捆绑设备个数上限取决于包的规格档位：<br>20G：最多绑定1个设备<br>50G：最多绑定2个设备<br>100G：最多绑定3个设备<br>500G：最多绑定5个设备</p>
   */
  DeviceList: Array<string>
  /**
   * <p>是否自动续费，该选项和流量截断冲突，只能开启一个</p>
   */
  AutoRenewFlag: boolean
  /**
   * <p>区域标识，0：中国境内，1：中国境外</p>
   */
  PackageRegion: number
  /**
   * <p>是否开启流量截断功能，该选项和自动续费冲突</p>
   */
  FlowTruncFlag?: boolean
  /**
   * <p>是否自动选择代金券，默认false。<br>有多张券时的选择策略：按照可支付订单全部金额的券，先到期的券，可抵扣金额最大的券，余额最小的券，现金券 这个优先级进行扣券，且最多只抵扣一张券。</p>
   */
  AutoVoucher?: boolean
  /**
   * <p>指定代金券ID。自动选择代金券时此参数无效。目前只允许传入一张代金券。<br>注：若指定的代金券不符合订单抵扣条件，则正常支付，不扣券</p>
   */
  VoucherIds?: Array<string>
}

/**
 * GetGroupDetail返回参数结构体
 */
export interface GetGroupDetailResponse {
  /**
   * <p>分组基本信息</p>
   */
  GroupInfo?: GroupInfo
  /**
   * <p>分组中设备列表</p>
   */
  DeviceInfos?: Array<DeviceBaseInfo>
  /**
   * <p>设备总记录条数</p>
   */
  Length?: number
  /**
   * <p>总页数</p>
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateGroup返回参数结构体
 */
export interface UpdateGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetL3ConnList请求参数结构体
 */
export interface GetL3ConnListRequest {
  /**
   * <p>每页显示记录数，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备</p>
   */
  PageSize: number
  /**
   * <p>当前查看页码，PageSize、PageNumber值均为-1 时，按照1页无限制条数匹配所有设备</p>
   */
  PageNumber: number
  /**
   * <p>搜索分组的DeviceId，为空时匹配所有分组</p>
   */
  DeviceId?: string
}

/**
 * 流量包信息
 */
export interface FlowPackageInfo {
  /**
   * 流量包的唯一资源ID
   */
  ResourceId?: string
  /**
   * 流量包所属的用户AppId
   */
  AppId?: number
  /**
   * 流量包规格类型。可取值如下：
DEVICE_1_FLOW_20G、DEVICE_2_FLOW_50G、
DEVICE_3_FLOW_100G、
DEVICE_5_FLOW_500G，分别代表20G、50G、100G、500G档位的流量包。
档位也影响流量包可绑定的设备数量上限：
20G：最多绑定1个设备
50G：最多绑定2个设备
100G：最多绑定3个设备
500G：最多绑定5个设备
   */
  PackageType?: string
  /**
   * 流量包状态，0：未生效，1：有效期内，2：已过期
   */
  Status?: number
  /**
   * 购买时间，Unix时间戳格式，单位：秒
   */
  CreateTime?: number
  /**
   * 生效时间，Unix时间戳格式，单位：秒
   */
  ActiveTime?: number
  /**
   * 过期时间，Unix时间戳格式，单位：秒
   */
  ExpireTime?: number
  /**
   * 流量包绑定的设备ID列表
   */
  DeviceList?: Array<string>
  /**
   * 流量包总容量，单位：MB
   */
  CapacitySize?: number
  /**
   * 流量包余量，单位：MB
   */
  CapacityRemain?: number
  /**
   * 自动续费标识。true代表自动续费，false代表不自动续费
   */
  RenewFlag?: boolean
  /**
   * 资源包变更状态，0：未发生变配；1：变配中；2：已变配或已续费
   */
  ModifyStatus?: number
  /**
   * 流量截断标识。true代表开启流量截断，false代表不开启流量截断
   */
  TruncFlag?: boolean
  /**
   * 流量包精确余量，单位：MB
   */
  CapacityRemainPrecise?: number
}

/**
 * DownloadActiveDeviceCount请求参数结构体
 */
export interface DownloadActiveDeviceCountRequest {
  /**
   * <p>查询粒度。0:day, 1:week, 2:month, 不传默认为day</p>
   */
  Period?: number
  /**
   * <p>开始时间。单位秒</p>
   */
  StartTime?: number
  /**
   * <p>结束时间。单位秒</p>
   */
  EndTime?: number
  /**
   * <p>设备组, 不传查询全部</p>
   */
  DevGroup?: string
  /**
   * <p>应用ID，指控制台上设备管理中的动态设备应用ID，不传查询全部。</p>
   */
  ApplicationId?: string
  /**
   * <p>license类型, 不传查询全部, 1: 租户月付，2：厂商月付，3：永久授权</p>
   */
  LicenseType?: number
}

/**
 * GetHardwareList返回参数结构体
 */
export interface GetHardwareListResponse {
  /**
   * <p>硬件信息列表</p>
   */
  HardwareInfos?: Array<HardwareInfo>
  /**
   * <p>硬件总数</p>
   */
  Length?: number
  /**
   * <p>总页数</p>
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddDevice请求参数结构体
 */
export interface AddDeviceRequest {
  /**
   * <p>新建设备的名称</p>
   */
  DeviceName: string
  /**
   * <p>新建设备的备注</p>
   */
  Remark?: string
  /**
   * <p>新建设备的base64密钥字符串，非必选，如果不填写则由系统自动生成</p>
   */
  DataKey?: string
  /**
   * <p>是否设置预置密钥。<br>true：设置预置密钥；<br>false：不设置预置密钥。</p>
   */
  Encrypted?: boolean
  /**
   * <p>接入环境。0：公有云网关；1：自有网关；2：公有云网关和自有网关。不填默认公有云网关。<br>具体含义：<br>公有云网关：即该设备只能接入公有云网关（就近接入）<br>自有网关：即该设备只能接入已经注册上线的自有网关（就近接入或固定ip接入）<br>公有云网关和自有网关：即该设备同时可以接入公有云网关和已经注册上线的自有网关（就近接入或固定ip接入）</p>
   */
  AccessScope?: number
  /**
   * <p>license付费方式：<br>0，月度授权<br>1，永久授权<br>若不传则默认为月度授权，永久授权设备需要调用OrderPerLicense接口支付授权费，否则设备无法使用</p>
   */
  LicensePayMode?: number
  /**
   * <p>设备分组名称，非必选，预留参数，需要分组时传入GroupId</p>
   */
  GroupName?: string
  /**
   * <p>设备分组ID，非必选，如果不填写则默认设备无分组</p>
   */
  GroupId?: string
  /**
   * <p>设备无流量包处理方式，0: 按量付费，1: 截断加速</p>
   */
  FlowTrunc?: number
}

/**
 * GetNetMonitorByName返回参数结构体
 */
export interface GetNetMonitorByNameResponse {
  /**
   * 监控数据
   */
  MonitorData?: Array<MonitorData>
  /**
   * 接入区域。取值范围：['MC','AP','EU','AM']
MC=中国大陆
AP=亚太
EU=欧洲
AM=美洲
   */
  AccessRegion?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OrderPerLicense请求参数结构体
 */
export interface OrderPerLicenseRequest {
  /**
   * 购买永久授权License的设备ID，如果是厂商未激活设备采用HardwareId
   */
  DeviceId: string
  /**
   * 设备类型，0: SDK，1: CPE，作为用户创建或激活设备时传0，作为厂商创建待激活设备时传1
   */
  Type: number
  /**
   * 购买失败后是否回滚（删除）设备，默认false，如果设备绑定了生效中的流量包则不能回滚。
   */
  RollBack?: boolean
  /**
   * 是否自动选择代金券，默认false。
有多张券时的选择策略：按照可支付订单全部金额的券，先到期的券，可抵扣金额最大的券，余额最小的券，现金券 这个优先级进行扣券，且最多只抵扣一张券。
   */
  AutoVoucher?: boolean
  /**
   * 指定代金券ID。自动选择代金券时此参数无效。目前只允许传入一张代金券。
注：若指定的代金券不符合订单抵扣条件，则正常支付，不扣券
   */
  VoucherIds?: Array<string>
}

/**
 * UpdateGroup请求参数结构体
 */
export interface UpdateGroupRequest {
  /**
   * 分组ID
   */
  GroupId: string
  /**
   * 分组备注
   */
  Description?: string
}

/**
 * GetFlowStatistic返回参数结构体
 */
export interface GetFlowStatisticResponse {
  /**
   * <p>流量详细信息</p>
   */
  NetDetails?: Array<NetDetails>
  /**
   * <p>查找时间段流量使用最大值（单位：byte）</p>
   */
  MaxValue?: number
  /**
   * <p>查找时间段流量使用平均值（单位：byte）</p>
   */
  AvgValue?: number
  /**
   * <p>查找时间段流量使用总量（单位：byte）</p>
   */
  TotalValue?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateHardware请求参数结构体
 */
export interface UpdateHardwareRequest {
  /**
   * 硬件ID
   */
  HardwareId: string
  /**
   * 硬件序列号
   */
  SN?: string
  /**
   * 设备备注
   */
  Description?: string
}

/**
 * 激活设备数统计
 */
export interface ActiveDeviceList {
  /**
   * 数量
   */
  Count?: number
  /**
   * 时间
   */
  Time?: string
}

/**
 * GetNetMonitorByName请求参数结构体
 */
export interface GetNetMonitorByNameRequest {
  /**
   * 设备名
   */
  DeviceName: string
  /**
   * 开始时间
   */
  BeginTime: number
  /**
   * 结束时间
   */
  EndTime: number
  /**
   * 统计指标（上行速率："TxRate":bit/s，下行速率："RxRate":bit/s，丢包："Loss":%，时延："RTT":ms）
   */
  Metrics: string
  /**
   * 网关类型。0：公有云网关；1：自有网关。不传默认为0。
   */
  GatewayType?: number
}

/**
 * GetGroupList返回参数结构体
 */
export interface GetGroupListResponse {
  /**
   * 设备信息列表
   */
  GroupInfos?: Array<GroupInfo>
  /**
   * 设备总记录条数
   */
  Length?: number
  /**
   * 总页数
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetGatewayList返回参数结构体
 */
export interface GetGatewayListResponse {
  /**
   * 网关列表
   */
  GatewayList?: Array<GatewayInfo>
  /**
   * 总个数
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateApplicationInfo返回参数结构体
 */
export interface UpdateApplicationInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OrderFlowPackage返回参数结构体
 */
export interface OrderFlowPackageResponse {
  /**
   * <p>流量包的唯一资源ID</p>
   */
  ResourceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDevice返回参数结构体
 */
export interface UpdateDeviceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 此数据结构用来展示可用地域信息。
 */
export interface RegionInfo {
  /**
   * <p>地域 ID。</p>
   */
  RegionId?: string
  /**
   * <p>地域名称。</p>
   */
  RegionName?: string
  /**
   * <p>地域英文缩写。</p>
   */
  RegionAbbr?: string
}

/**
 * GetCustomerGatewayClusterList请求参数结构体
 */
export interface GetCustomerGatewayClusterListRequest {
  /**
   * <p>按集群名称模糊匹配的关键字。最大 64 字符。</p>
   */
  Keyword?: string
  /**
   * <p>当前查看页码。</p>
   */
  PageNumber?: number
  /**
   * <p>每页显示记录数。</p>
   */
  PageSize?: number
}

/**
 * DeleteCustomerGatewayCluster返回参数结构体
 */
export interface DeleteCustomerGatewayClusterResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetMonitorDataByName返回参数结构体
 */
export interface GetMonitorDataByNameResponse {
  /**
   * <p>文件下载链接</p>
   */
  FilePath?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GroupAddDevice返回参数结构体
 */
export interface GroupAddDeviceResponse {
  /**
   * 分组中的设备数量
   */
  DeviceNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteGateway返回参数结构体
 */
export interface DeleteGatewayResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetStatisticData请求参数结构体
 */
export interface GetStatisticDataRequest {
  /**
   * <p>设备ID。若不指定设备，可传&quot;-1&quot;</p>
   */
  DeviceId: string
  /**
   * <p>统计开始时间，单位：s</p>
   */
  BeginTime: number
  /**
   * <p>统计结束时间，单位：s</p>
   */
  EndTime: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
  /**
   * <p>设备ID列表，最多10个设备，下载多个设备流量和时使用，此时DeviceId可传&quot;-1&quot;</p>
   */
  DeviceList?: Array<string>
  /**
   * <p>设备分组ID，可通过查询分组列表接口获取或在控制台分组页查看。若不指定分组则不传，按分组下载数据时使用</p>
   */
  GroupId?: string
}

/**
 * GetApplication请求参数结构体
 */
export interface GetApplicationRequest {
  /**
   * 应用id
   */
  MpApplicationId?: string
}

/**
 * UpdateDevice请求参数结构体
 */
export interface UpdateDeviceRequest {
  /**
   * 设备id
   */
  DeviceId: string
  /**
   * 设备名称
   */
  DeviceName?: string
  /**
   * 设备备注
   */
  Remark?: string
  /**
   * 更新设备网络信息
   */
  UpdateNetInfo?: Array<UpdateNetInfo>
  /**
   * 设备无流量包处理方式，0: 按量付费，1: 截断加速
   */
  FlowTrunc?: number
}

/**
 * DeleteGroup返回参数结构体
 */
export interface DeleteGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetPublicKey返回参数结构体
 */
export interface GetPublicKeyResponse {
  /**
   * 非对称公钥
   */
  PublicKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetStatisticDataByName返回参数结构体
 */
export interface GetStatisticDataByNameResponse {
  /**
   * <p>文件地址url</p>
   */
  FilePath?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddHardware返回参数结构体
 */
export interface AddHardwareResponse {
  /**
   * 硬件设备
   */
  Hardware?: Array<Hardware>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFlowStatistic请求参数结构体
 */
export interface GetFlowStatisticRequest {
  /**
   * <p>设备ID</p>
   */
  DeviceId: string
  /**
   * <p>开始查找时间</p>
   */
  BeginTime: number
  /**
   * <p>截止时间</p>
   */
  EndTime: number
  /**
   * <p>流量种类（1：上行流量，2：下行流量，3：上下行总和）</p>
   */
  Type: number
  /**
   * <p>时间粒度</p><p>枚举值：</p><ul><li>1： 按小时统计</li><li>2： 按天统计</li><li>3： 按分钟统计</li><li>4： 按5分钟统计</li></ul>
   */
  TimeGranularity: number
  /**
   * <p>接入区域。取值范围：[&#39;MC&#39;,&#39;AP&#39;,&#39;EU&#39;,&#39;AM&#39;] MC=中国大陆 AP=亚太 EU=欧洲 AM=美洲。不填代表全量区域。</p>
   */
  AccessRegion?: string
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
  /**
   * <p>设备ID列表，用于查询多设备流量，该字段启用时DeviceId可传&quot;-1&quot;</p>
   */
  DeviceList?: Array<string>
}

/**
 * AddDevice返回参数结构体
 */
export interface AddDeviceResponse {
  /**
   * <p>经过加密算法加密后的base64格式密钥</p>
   */
  DataKey?: string
  /**
   * <p>设备ID</p>
   */
  DeviceId?: string
  /**
   * <p>签名字符串</p>
   */
  Signature?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetDevicePayMode返回参数结构体
 */
export interface GetDevicePayModeResponse {
  /**
   * 结果信息
   */
  Result?: Array<DevicePayModeInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetActiveDeviceCount请求参数结构体
 */
export interface GetActiveDeviceCountRequest {
  /**
   * <p>查询粒度。0:day, 1:week, 2:month, 不传默认为day</p>
   */
  Period?: number
  /**
   * <p>开始时间。单位秒</p>
   */
  StartTime?: number
  /**
   * <p>结束时间。单位秒</p>
   */
  EndTime?: number
  /**
   * <p>设备组, 不传查询全部</p>
   */
  DevGroup?: string
  /**
   * <p>应用ID，指控制台上设备管理中的动态设备应用ID，不传查询全部。</p>
   */
  ApplicationId?: string
  /**
   * <p>license类型, 不传查询全部, 1: 租户月付，2：厂商月付，3：永久授权</p>
   */
  LicenseType?: number
}

/**
 * GetMonitorDataByName请求参数结构体
 */
export interface GetMonitorDataByNameRequest {
  /**
   * <p>设备名称</p>
   */
  DeviceName: string
  /**
   * <p>开始时间</p>
   */
  BeginTime: number
  /**
   * <p>结束时间</p>
   */
  EndTime: number
  /**
   * <p>网关类型。0：公有云网关；1：自有网关。不传默认为0。</p>
   */
  GatewayType?: number
}

/**
 * UpdateL3Conn请求参数结构体
 */
export interface UpdateL3ConnRequest {
  /**
   * 互通规则ID
   */
  L3ConnId: string
  /**
   * 互通规则备注
   */
  Description?: string
}

/**
 * 设备付费模式信息
 */
export interface DevicePayModeInfo {
  /**
   * 设备ID
   */
  DeviceId?: string
  /**
   * 付费模式。
1：预付费流量包
0：按流量后付费
   */
  PayMode?: number
  /**
   * 付费模式描述
   */
  PayModeDesc?: string
  /**
   * 流量包ID，仅当付费模式为流量包类型时才有。
   */
  ResourceId?: string
}

/**
 * 流量监控指标
 */
export interface MonitorData {
  /**
   * 时间点：s
   */
  Time?: string
  /**
   * 业务指标（bps/ms/%）
   */
  BusinessMetrics?: number
  /**
   * 网卡状态信息
   */
  SlotNetInfo?: Array<SlotNetInfo>
}

/**
 * DeleteDevice返回参数结构体
 */
export interface DeleteDeviceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddGateway返回参数结构体
 */
export interface AddGatewayResponse {
  /**
   * <p>网关ID。</p>
   */
  GatewayId?: string
  /**
   * <p>网关鉴权 Token。</p>
   */
  Token?: string
  /**
   * <p>网关注册地址。</p>
   */
  RegisterCenterUrl?: string
  /**
   * <p>网关上报地址。</p>
   */
  TelemetryUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddHardware请求参数结构体
 */
export interface AddHardwareRequest {
  /**
   * 硬件列表
   */
  Hardware: Array<Hardware>
}

/**
 * 新建Hardware入参
 */
export interface Hardware {
  /**
   * 硬件序列号
   */
  SN: string
  /**
   * license计费模式：
1，租户付费
2，厂商月付费
3，厂商永久授权
   */
  LicenseChargingMode: number
  /**
   * 设备描述
   */
  Description?: string
  /**
   * 硬件ID，入参无需传递
   */
  HardwareId?: string
}

/**
 * UpdateL3Cidr请求参数结构体
 */
export interface UpdateL3CidrRequest {
  /**
   * <p>互通规则ID</p>
   */
  L3ConnId: string
  /**
   * <p>互通规则CIDR</p>
   */
  Cidr1: string
  /**
   * <p>互通设备ID</p>
   */
  DeviceId1?: string
  /**
   * <p>互通设备ID</p>
   */
  DeviceId2?: string
  /**
   * <p>互通规则CIDR</p>
   */
  Cidr2?: string
}

/**
 * AddGroup返回参数结构体
 */
export interface AddGroupResponse {
  /**
   * 分组的唯一ID，仅做分组唯一区分
   */
  GroupId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
