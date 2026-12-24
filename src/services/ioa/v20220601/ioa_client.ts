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
  CreatePrivilegeCodeRequest,
  DeviceNetworkCardBrief,
  DescribeDeviceHardwareInfoListRspData,
  DeleteAccountGroupResourcesRequest,
  DeleteDeliveryStrategyResponse,
  DeleteINacNetDevResponse,
  DescribeAccountResourcesData,
  Paging,
  ModifyVirtualDeviceGroupsReqItem,
  DescribeDeviceDetailListResponse,
  ModifyCompanyDirectoryConfigRequest,
  ModifyBusinessResourceRequest,
  DescribeAccountVirtualGroupsPageData,
  ComplexRule,
  DescribeDeviceHardwareInfoListResponse,
  DescribeResourceGrantedAccountsRequest,
  DescribeDeviceHardwareInfoItem,
  DescribeResourceGrantedAccountGroupsRequest,
  RulePayloadItem,
  DescribeDeviceDetailListData,
  DeleteAccountGroupRequest,
  I18nString,
  DescribeDevicesResponse,
  DescribeAggrSoftDeviceListData,
  DescribeAccountVirtualGroupsData,
  UnbindVirtualAccountsResponse,
  GrantResourcesByVirtualGroupsRequest,
  UnbindVirtualAccountData,
  DescribeAccountGroupsData,
  DeliveryStrategyData,
  ModifyDeliveryStrategyResponse,
  DescribeAccountGroupsRequest,
  DescribeResourceGrantedVirtualGroupsResponse,
  DescribeDeviceVirtualGroupsResponse,
  CreateBusinessResourceResponse,
  DescribeVirtualAccountsData,
  DescribeAggrSoftCategorySoftListRequest,
  DeviceNetworkInfo,
  DescribeAccountVirtualGroupsRequest,
  CreateDeviceVirtualGroupRequest,
  DescribeLocalAccountsData,
  CreateDeviceTaskRequest,
  DeviceDetail,
  DescribeAggrSoftDeviceListRequest,
  DeleteAccountGroupResponse,
  DescribeSoftCensusListByDeviceRequest,
  GrantedAccountItem,
  DescribeResourceGrantedAccountGroupsData,
  DescribeResourceGrantedAccountsResponse,
  DescribeResourceGrantedAccountGroupsResponse,
  DirectoryConfigResultData,
  DescribeProfileFieldsMenuRequest,
  BindBusinessResourceConnectorGroupResponse,
  DescribeLocalAccountsRequest,
  CreateDeviceTaskResponse,
  CreateCompanyDirectoryConfigRequest,
  GrantResourcesByAccountGroupsRequest,
  DescribeLocalAccountsPage,
  DescribeSoftwareInformationPageData,
  OptionsItem,
  ModifyDeviceTrustStatusResponse,
  CreateDLPFileDetectionTaskRequest,
  GrantedVirtualGroupItem,
  BindBusinessResourceConnectorGroupRequest,
  DeliverServerItem,
  DeleteResourceData,
  NetDevRadiusInfo,
  ModifyDeliveryServerResponse,
  DescribeSoftCensusListByDeviceData,
  DescribeDeviceSecurityInfoData,
  DeviceVideoCardBrief,
  UnbindVirtualAccountsRequest,
  DescribeVirtualAccountsRequest,
  ModifyBusinessResourceResponse,
  CreateBusinessResourceRequest,
  DescribeDeviceInfoRequest,
  DeleteBusinessResourceResponse,
  ExportSoftwareInformationListResponse,
  CreateBusinessResourceData,
  DescribePublicEncryptKeyResponse,
  GrantResourcesByAccountsRequest,
  DescribeDLPFileDetectTaskResult,
  DescribeDLPFileDetectResultData,
  DescribeDeviceVirtualGroupsRequest,
  DescribeDeviceChildGroupsRequest,
  AggrCategorySoftDetailRow,
  DescribeDeviceInfoResponse,
  CreatePrivilegeCodeRspData,
  ProfileTips,
  DescribeBusinessResourceData,
  DescribeAccountGroupsPageResp,
  DescribeINacNetDeviceListData,
  DescribeINacNetDeviceListRequest,
  DescribeDeviceSecurityInfoRequest,
  DescribeDLPEdgeNodesResponse,
  DescribeDeliveryStrategyResponse,
  DescribeResourceGrantedVirtualGroupsRequest,
  FilterGroup,
  DescribeBusinessResourcesRequest,
  ExportDeviceDownloadTaskResponse,
  DescribeSoftwareInformationRequest,
  DescribeAggrSoftCategorySoftListData,
  GrantResourceOperationByAccounts,
  DescribeDLPEdgeNodesPageData,
  DescribeAccountAccountGroupsData,
  RulePayload,
  DescribeDeliveryStrategyRequest,
  DescribeDLPFileDetectTaskResultResponse,
  CreateDLPFileDetectTaskResponse,
  CreateDLPFileDetectTaskData,
  BindVirtualAccountResultData,
  DescribeINacNetDeviceListResponse,
  DescribeDLPEdgeNodesRequest,
  DescribeAccountVirtualGroupsResponse,
  DescribeDeliveryServerResponse,
  GrantResourcesByAccountsResponse,
  SoftwareInformationData,
  DescribeBusinessResourcesResponse,
  DescribeBusinessResourcePageRsp,
  DeleteDeliveryStrategyRequest,
  DescribeAggrSoftDetailRequest,
  CreateDeviceVirtualGroupRspData,
  DescribeDLPEdgeNodeGroupsRequest,
  DescribeVirtualDevicesResponse,
  DescribeResourceGrantedAccountsData,
  DescribeAccountResourcesItems,
  CreateDLPFileDetectTaskRequest,
  DescribeDLPFileDetectResultRequest,
  ExportDeviceDownloadTaskRequest,
  ProfileFieldItem,
  CreateDeviceVirtualGroupResponse,
  CreateDLPFileDetectionTaskData,
  DescribeDeviceVirtualGroupsPageRsp,
  CreateCompanyDirectoryConfigResponse,
  ModifyINacNetDevConfigRequest,
  AggrSoftDeviceRow,
  AccountUserIdItem,
  DeleteDeviceVirtualGroupResponse,
  SoftVersionAndNum,
  DirectoryConfigData,
  DescribeDeviceDetailListPageData,
  BindVirtualAccountsResponse,
  ModifyDeliveryServerRequest,
  DescribeProfileFieldsMenuResponse,
  DescribeSoftwareInformationResponse,
  GrantResourcesByAccountGroupsResponse,
  ModifyVirtualDeviceGroupsResponse,
  DescribeDeliveryServerRequest,
  DescribeLocalAccountsResponse,
  DescribeVirtualDevicesPageRsp,
  Condition,
  DescribeAccountGroupsResponse,
  DeviceVirtualDeviceGroupsDetail,
  DescribeDevicesPageRsp,
  DescribeSoftCensusListByDeviceResponse,
  ModifyDeliveryStrategyRequest,
  DescribeDLPEdgeNodesRspItem,
  BindVirtualAccountData,
  DeleteDeviceVirtualGroupRequest,
  DescribeDLPEdgeNodeGroupsRspItem,
  DescribeDLPEdgeNodeGroupsResponse,
  Filter,
  GrantResourcesByVirtualGroupsResponse,
  NetDeviceDetail,
  DeliveryStrategyItem,
  ModifyDeviceTrustStatusRequest,
  DescribeDeviceSecurityInfoResponse,
  DescribeAggrSoftDeviceListResponse,
  DescribeRootAccountGroupResponse,
  DeleteDeliveryServerResponse,
  DescribeDirectAccountGroupResourcesResponse,
  SimpleRule,
  CreateINacNetDevData,
  DeleteBusinessResourceRequest,
  CreateINacNetDevRequest,
  DescribeDLPFileDetectTaskResultRequest,
  DescribeDeviceDetailListRequest,
  DeviceServiceInfo,
  DescribeLocalAccountAccountGroupsData,
  ExportSoftwareInformationListRequest,
  DescribeDeviceInfoRspData,
  DescribePublicEncryptKeyData,
  ModifyVirtualDeviceGroupsRequest,
  DescribeVirtualAccountsPageData,
  GetAccountGroupData,
  Sort,
  CreateINacNetDevResponse,
  ModifyCompanyDirectoryConfigResponse,
  DescribeDLPEdgeNodeGroupsRspData,
  DescribeDirectAccountGroupResourcesRequest,
  DeviceProcessInfo,
  ExportSoftwareDownloadUrlRspData,
  DescribeCompanyDirectoryConfigResponse,
  DescribeResourceGrantedVirtualGroupsData,
  RuleExpression,
  DescribeRootAccountGroupRequest,
  DescribeDeviceChildGroupsRspData,
  DeviceDownloadTask,
  DescribePublicEncryptKeyRequest,
  DeleteDeliveryServerRequest,
  DeviceGroupDetail,
  DescribeCompanyDirectoryConfigRequest,
  DescribeSoftCensusListByDevicePageData,
  DeleteAccountGroupResourcesResponse,
  DescribeDevicesRequest,
  RuleItem,
  DescribeDeviceHardwareInfoListRequest,
  DeviceProfile,
  ModifyINacNetDevConfigResponse,
  DeleteINacNetDevRequest,
  ModifyDeliveryServerData,
  DescribeAggrSoftDetailResponse,
  DescribeVirtualAccountsResponse,
  CreateDLPFileDetectionTaskResponse,
  DescribeDeviceChildGroupsResponse,
  DescribeProfileFieldsRspData,
  DescribeVirtualDevicesRequest,
  GrantResourceOperationByVirtualGroups,
  DescribeDLPFileDetectResultResponse,
  BindVirtualAccountsRequest,
  CreatePrivilegeCodeResponse,
  DescribeAggrSoftCategorySoftListResponse,
  ModifyDeliveryStrategyData,
  DescribeAggrSoftDetailData,
  GrantResourceOperationByAccountGroups,
  GrantedAccountGroupItem,
} from "./ioa_models"

/**
 * ioa client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("ioa.tencentcloudapi.com", "2022-06-01", clientConfig)
  }

  /**
   * 聚合软件的已安装终端列表
   */
  async DescribeAggrSoftDeviceList(
    req: DescribeAggrSoftDeviceListRequest,
    cb?: (error: string, rep: DescribeAggrSoftDeviceListResponse) => void
  ): Promise<DescribeAggrSoftDeviceListResponse> {
    return this.request("DescribeAggrSoftDeviceList", req, cb)
  }

  /**
   * 获取企业目录配置
   */
  async DescribeCompanyDirectoryConfig(
    req: DescribeCompanyDirectoryConfigRequest,
    cb?: (error: string, rep: DescribeCompanyDirectoryConfigResponse) => void
  ): Promise<DescribeCompanyDirectoryConfigResponse> {
    return this.request("DescribeCompanyDirectoryConfig", req, cb)
  }

  /**
   * 添加资源授权到账号组
   */
  async GrantResourcesByAccounts(
    req: GrantResourcesByAccountsRequest,
    cb?: (error: string, rep: GrantResourcesByAccountsResponse) => void
  ): Promise<GrantResourcesByAccountsResponse> {
    return this.request("GrantResourcesByAccounts", req, cb)
  }

  /**
   * 删除终端自定义分组，私有化调用path为：/capi/Assets/Device/DeleteDeviceVirtualGroup
   */
  async DeleteDeviceVirtualGroup(
    req: DeleteDeviceVirtualGroupRequest,
    cb?: (error: string, rep: DeleteDeviceVirtualGroupResponse) => void
  ): Promise<DeleteDeviceVirtualGroupResponse> {
    return this.request("DeleteDeviceVirtualGroup", req, cb)
  }

  /**
   * 创建终端导出任务，私有化调用path为：capi/Assets/Device/ExportDeviceDownloadTask
   */
  async ExportDeviceDownloadTask(
    req: ExportDeviceDownloadTaskRequest,
    cb?: (error: string, rep: ExportDeviceDownloadTaskResponse) => void
  ): Promise<ExportDeviceDownloadTaskResponse> {
    return this.request("ExportDeviceDownloadTask", req, cb)
  }

  /**
   * 创建或编辑日志转发服务器，私有化调用path为：capi/LogCenter/DeliveryLog/ModifyDeliveryServer
   */
  async ModifyDeliveryServer(
    req: ModifyDeliveryServerRequest,
    cb?: (error: string, rep: ModifyDeliveryServerResponse) => void
  ): Promise<ModifyDeliveryServerResponse> {
    return this.request("ModifyDeliveryServer", req, cb)
  }

  /**
   * 创建获取终端进程网络服务信息任务，私有化调用path为：capi/Assets/Device/DescribeDeviceInfo
   */
  async CreateDeviceTask(
    req: CreateDeviceTaskRequest,
    cb?: (error: string, rep: CreateDeviceTaskResponse) => void
  ): Promise<CreateDeviceTaskResponse> {
    return this.request("CreateDeviceTask", req, cb)
  }

  /**
   * 查看指定终端的软件详情列表,私有化调用path为：capi/Software/DescribeSoftwareInformation
   */
  async DescribeSoftwareInformation(
    req: DescribeSoftwareInformationRequest,
    cb?: (error: string, rep: DescribeSoftwareInformationResponse) => void
  ): Promise<DescribeSoftwareInformationResponse> {
    return this.request("DescribeSoftwareInformation", req, cb)
  }

  /**
   * 删除对应的业务资源，会进行权限校验,私有化调用path为：capi/GatewayResource/DeleteBusinessResource
   */
  async DeleteBusinessResource(
    req: DeleteBusinessResourceRequest,
    cb?: (error: string, rep: DeleteBusinessResourceResponse) => void
  ): Promise<DeleteBusinessResourceResponse> {
    return this.request("DeleteBusinessResource", req, cb)
  }

  /**
   * 列表账户组直接关联的资源，私有化调用path为：capi/NGN/DescribeResourceGrantedAccounts
   */
  async DescribeResourceGrantedAccountGroups(
    req: DescribeResourceGrantedAccountGroupsRequest,
    cb?: (error: string, rep: DescribeResourceGrantedAccountGroupsResponse) => void
  ): Promise<DescribeResourceGrantedAccountGroupsResponse> {
    return this.request("DescribeResourceGrantedAccountGroups", req, cb)
  }

  /**
   * 创建文件鉴定任务，私有化调用path为：capi/DlpOpenApi/CreateDLPFileDetectTask
   */
  async CreateDLPFileDetectTask(
    req: CreateDLPFileDetectTaskRequest,
    cb?: (error: string, rep: CreateDLPFileDetectTaskResponse) => void
  ): Promise<CreateDLPFileDetectTaskResponse> {
    return this.request("CreateDLPFileDetectTask", req, cb)
  }

  /**
   * 关联账户到虚拟组上，支持批量，私有化调用path为：capi/Assets/BindVirtualAccount，从7.x版本开始支持
   */
  async BindVirtualAccounts(
    req: BindVirtualAccountsRequest,
    cb?: (error: string, rep: BindVirtualAccountsResponse) => void
  ): Promise<BindVirtualAccountsResponse> {
    return this.request("BindVirtualAccounts", req, cb)
  }

  /**
   * 编辑企业目录配置
   */
  async ModifyCompanyDirectoryConfig(
    req: ModifyCompanyDirectoryConfigRequest,
    cb?: (error: string, rep: ModifyCompanyDirectoryConfigResponse) => void
  ): Promise<ModifyCompanyDirectoryConfigResponse> {
    return this.request("ModifyCompanyDirectoryConfig", req, cb)
  }

  /**
   * 创建企业目录配置
   */
  async CreateCompanyDirectoryConfig(
    req: CreateCompanyDirectoryConfigRequest,
    cb?: (error: string, rep: CreateCompanyDirectoryConfigResponse) => void
  ): Promise<CreateCompanyDirectoryConfigResponse> {
    return this.request("CreateCompanyDirectoryConfig", req, cb)
  }

  /**
   * 创建或编辑日志转发策略，私有化调用path为：capi/LogCenter/DeliveryLog/ModifyDeliveryStrategy
   */
  async ModifyDeliveryStrategy(
    req: ModifyDeliveryStrategyRequest,
    cb?: (error: string, rep: ModifyDeliveryStrategyResponse) => void
  ): Promise<ModifyDeliveryStrategyResponse> {
    return this.request("ModifyDeliveryStrategy", req, cb)
  }

  /**
   * 创建终端自定义分组，私有化调用path为：/capi/Assets/Device/CreateDeviceVirtualGroup
   */
  async CreateDeviceVirtualGroup(
    req: CreateDeviceVirtualGroupRequest,
    cb?: (error: string, rep: CreateDeviceVirtualGroupResponse) => void
  ): Promise<CreateDeviceVirtualGroupResponse> {
    return this.request("CreateDeviceVirtualGroup", req, cb)
  }

  /**
   * 查询文件鉴定任务结果
   */
  async DescribeDLPFileDetectTaskResult(
    req: DescribeDLPFileDetectTaskResultRequest,
    cb?: (error: string, rep: DescribeDLPFileDetectTaskResultResponse) => void
  ): Promise<DescribeDLPFileDetectTaskResultResponse> {
    return this.request("DescribeDLPFileDetectTaskResult", req, cb)
  }

  /**
   * 查询终端描述字段数据,私有化调用path为：capi/Assets/Device/DescribeProfileFieldsMenu
   */
  async DescribeProfileFieldsMenu(
    req: DescribeProfileFieldsMenuRequest,
    cb?: (error: string, rep: DescribeProfileFieldsMenuResponse) => void
  ): Promise<DescribeProfileFieldsMenuResponse> {
    return this.request("DescribeProfileFieldsMenu", req, cb)
  }

  /**
   * 转发策略详情，私有化调用path为：capi/LogCenter/DeliveryLog/DescribeDeliveryStrategy
   */
  async DescribeDeliveryStrategy(
    req: DescribeDeliveryStrategyRequest,
    cb?: (error: string, rep: DescribeDeliveryStrategyResponse) => void
  ): Promise<DescribeDeliveryStrategyResponse> {
    return this.request("DescribeDeliveryStrategy", req, cb)
  }

  /**
   * 管理员在目录管理页面删除一个分组，私有化调用path为：capi/Assets/DeleteAccountGroup
   */
  async DeleteAccountGroup(
    req: DeleteAccountGroupRequest,
    cb?: (error: string, rep: DeleteAccountGroupResponse) => void
  ): Promise<DeleteAccountGroupResponse> {
    return this.request("DeleteAccountGroup", req, cb)
  }

  /**
   * 取消关联账户到虚拟组上，支持批量，私有化调用path为：capi/Assets/UnbindVirtualAccount，从7.x版本开始支持
   */
  async UnbindVirtualAccounts(
    req: UnbindVirtualAccountsRequest,
    cb?: (error: string, rep: UnbindVirtualAccountsResponse) => void
  ): Promise<UnbindVirtualAccountsResponse> {
    return this.request("UnbindVirtualAccounts", req, cb)
  }

  /**
   * 导出基于指定终端查看软件信息详情列表查询,私有化调用path为：capi/Software/ExportSoftwareInformationList
   */
  async ExportSoftwareInformationList(
    req: ExportSoftwareInformationListRequest,
    cb?: (error: string, rep: ExportSoftwareInformationListResponse) => void
  ): Promise<ExportSoftwareInformationListResponse> {
    return this.request("ExportSoftwareInformationList", req, cb)
  }

  /**
   * 提交送检任务
   */
  async CreateDLPFileDetectionTask(
    req: CreateDLPFileDetectionTaskRequest,
    cb?: (error: string, rep: CreateDLPFileDetectionTaskResponse) => void
  ): Promise<CreateDLPFileDetectionTaskResponse> {
    return this.request("CreateDLPFileDetectionTask", req, cb)
  }

  /**
   * 修改网络设备配置
   */
  async ModifyINacNetDevConfig(
    req: ModifyINacNetDevConfigRequest,
    cb?: (error: string, rep: ModifyINacNetDevConfigResponse) => void
  ): Promise<ModifyINacNetDevConfigResponse> {
    return this.request("ModifyINacNetDevConfig", req, cb)
  }

  /**
   * 生成特权码，私有化调用path为：capi/Assets/Device/CreatePrivilegeCode，生成的特权码、卸载码，仅对该设备当天有效
   */
  async CreatePrivilegeCode(
    req: CreatePrivilegeCodeRequest,
    cb?: (error: string, rep: CreatePrivilegeCodeResponse) => void
  ): Promise<CreatePrivilegeCodeResponse> {
    return this.request("CreatePrivilegeCode", req, cb)
  }

  /**
   * 列表虚拟组的账户
   */
  async DescribeVirtualAccounts(
    req: DescribeVirtualAccountsRequest,
    cb?: (error: string, rep: DescribeVirtualAccountsResponse) => void
  ): Promise<DescribeVirtualAccountsResponse> {
    return this.request("DescribeVirtualAccounts", req, cb)
  }

  /**
   * 查询账号根分组详情。对应“用户与授权管理”里内置不可见的全网根账号组，所有新建的目录，都挂在该全网根账号组下。
   */
  async DescribeRootAccountGroup(
    req?: DescribeRootAccountGroupRequest,
    cb?: (error: string, rep: DescribeRootAccountGroupResponse) => void
  ): Promise<DescribeRootAccountGroupResponse> {
    return this.request("DescribeRootAccountGroup", req, cb)
  }

  /**
   * webservice查询文件检测结果
   */
  async DescribeDLPFileDetectResult(
    req: DescribeDLPFileDetectResultRequest,
    cb?: (error: string, rep: DescribeDLPFileDetectResultResponse) => void
  ): Promise<DescribeDLPFileDetectResultResponse> {
    return this.request("DescribeDLPFileDetectResult", req, cb)
  }

  /**
   * 列表账户组直接关联的资源，私有化调用path为：capi/NGN/DescribeResourceGrantedAccounts
   */
  async DescribeResourceGrantedAccounts(
    req: DescribeResourceGrantedAccountsRequest,
    cb?: (error: string, rep: DescribeResourceGrantedAccountsResponse) => void
  ): Promise<DescribeResourceGrantedAccountsResponse> {
    return this.request("DescribeResourceGrantedAccounts", req, cb)
  }

  /**
   * 聚合的分类软件列表
   */
  async DescribeAggrSoftCategorySoftList(
    req: DescribeAggrSoftCategorySoftListRequest,
    cb?: (error: string, rep: DescribeAggrSoftCategorySoftListResponse) => void
  ): Promise<DescribeAggrSoftCategorySoftListResponse> {
    return this.request("DescribeAggrSoftCategorySoftList", req, cb)
  }

  /**
   * 查询边缘节点列表，私有化调用path为：capi/DlpOpenApi/DescribeDLPEdgeNodes
   */
  async DescribeDLPEdgeNodes(
    req: DescribeDLPEdgeNodesRequest,
    cb?: (error: string, rep: DescribeDLPEdgeNodesResponse) => void
  ): Promise<DescribeDLPEdgeNodesResponse> {
    return this.request("DescribeDLPEdgeNodes", req, cb)
  }

  /**
   * saas版本，创建/修改业务资源后，调用绑定连接器接口，私有化调用path为：capi/GatewayResource/BindBusinessResourceConnectorGroup
   */
  async BindBusinessResourceConnectorGroup(
    req: BindBusinessResourceConnectorGroupRequest,
    cb?: (error: string, rep: BindBusinessResourceConnectorGroupResponse) => void
  ): Promise<BindBusinessResourceConnectorGroupResponse> {
    return this.request("BindBusinessResourceConnectorGroup", req, cb)
  }

  /**
   * 删除转发策略，私有化调用path为：capi/LogCenter/DeliveryLog/DeleteDeliveryStrategy
   */
  async DeleteDeliveryStrategy(
    req: DeleteDeliveryStrategyRequest,
    cb?: (error: string, rep: DeleteDeliveryStrategyResponse) => void
  ): Promise<DeleteDeliveryStrategyResponse> {
    return this.request("DeleteDeliveryStrategy", req, cb)
  }

  /**
   * 列表账户虚拟组，支持分页，名称搜索，私有化调用path为：capi/Assets/DescribeAccountVirtualGroups，从7.x版本开始支持
   */
  async DescribeAccountVirtualGroups(
    req: DescribeAccountVirtualGroupsRequest,
    cb?: (error: string, rep: DescribeAccountVirtualGroupsResponse) => void
  ): Promise<DescribeAccountVirtualGroupsResponse> {
    return this.request("DescribeAccountVirtualGroups", req, cb)
  }

  /**
   * 列表账户组直接关联的资源，私有化调用path为：capi/NGN/DescribeDirectAccountGroupResources
   */
  async DescribeDirectAccountGroupResources(
    req: DescribeDirectAccountGroupResourcesRequest,
    cb?: (error: string, rep: DescribeDirectAccountGroupResourcesResponse) => void
  ): Promise<DescribeDirectAccountGroupResourcesResponse> {
    return this.request("DescribeDirectAccountGroupResources", req, cb)
  }

  /**
   * 添加资源授权到账号组
   */
  async GrantResourcesByAccountGroups(
    req: GrantResourcesByAccountGroupsRequest,
    cb?: (error: string, rep: GrantResourcesByAccountGroupsResponse) => void
  ): Promise<GrantResourcesByAccountGroupsResponse> {
    return this.request("GrantResourcesByAccountGroups", req, cb)
  }

  /**
   * 创建网络设备
   */
  async CreateINacNetDev(
    req: CreateINacNetDevRequest,
    cb?: (error: string, rep: CreateINacNetDevResponse) => void
  ): Promise<CreateINacNetDevResponse> {
    return this.request("CreateINacNetDev", req, cb)
  }

  /**
   * 创建业务资源，会对一些必填参数进行校验和参数合法性校验，创建业务资源时，先调用下校验相同业务资源接口，看资源是不是有冲突。创建时也会做校验，但没有返回对应的异常信息
   */
  async CreateBusinessResource(
    req: CreateBusinessResourceRequest,
    cb?: (error: string, rep: CreateBusinessResourceResponse) => void
  ): Promise<CreateBusinessResourceResponse> {
    return this.request("CreateBusinessResource", req, cb)
  }

  /**
   * 聚合的软件详情
   */
  async DescribeAggrSoftDetail(
    req: DescribeAggrSoftDetailRequest,
    cb?: (error: string, rep: DescribeAggrSoftDetailResponse) => void
  ): Promise<DescribeAggrSoftDetailResponse> {
    return this.request("DescribeAggrSoftDetail", req, cb)
  }

  /**
   * 获取终端进程网络服务信息，私有化调用path为：capi/Assets/Device/DescribeDeviceInfo
   */
  async DescribeDeviceInfo(
    req: DescribeDeviceInfoRequest,
    cb?: (error: string, rep: DescribeDeviceInfoResponse) => void
  ): Promise<DescribeDeviceInfoResponse> {
    return this.request("DescribeDeviceInfo", req, cb)
  }

  /**
   * 获取用于RSA加密的公钥，对敏感数据进行加密传输。
   */
  async DescribePublicEncryptKey(
    req?: DescribePublicEncryptKeyRequest,
    cb?: (error: string, rep: DescribePublicEncryptKeyResponse) => void
  ): Promise<DescribePublicEncryptKeyResponse> {
    return this.request("DescribePublicEncryptKey", req, cb)
  }

  /**
   * 查询满足条件的查询终端硬件信息列表，私有化调用path为：/capi/Assets/Device/DescribeDeviceHardwareInfoList
   */
  async DescribeDeviceHardwareInfoList(
    req: DescribeDeviceHardwareInfoListRequest,
    cb?: (error: string, rep: DescribeDeviceHardwareInfoListResponse) => void
  ): Promise<DescribeDeviceHardwareInfoListResponse> {
    return this.request("DescribeDeviceHardwareInfoList", req, cb)
  }

  /**
   * 删除转发服务器，私有化调用path为：capi/LogCenter/DeliveryLog/DeleteDeliveryServer
   */
  async DeleteDeliveryServer(
    req: DeleteDeliveryServerRequest,
    cb?: (error: string, rep: DeleteDeliveryServerResponse) => void
  ): Promise<DeleteDeliveryServerResponse> {
    return this.request("DeleteDeliveryServer", req, cb)
  }

  /**
   * 查询指定终端的病毒库版本、漏洞库版本、系统修复引擎版本、防火墙状态和实时防护状态
   */
  async DescribeDeviceSecurityInfo(
    req: DescribeDeviceSecurityInfoRequest,
    cb?: (error: string, rep: DescribeDeviceSecurityInfoResponse) => void
  ): Promise<DescribeDeviceSecurityInfoResponse> {
    return this.request("DescribeDeviceSecurityInfo", req, cb)
  }

  /**
   * 以分页的方式查询账号分组列表
   */
  async DescribeAccountGroups(
    req: DescribeAccountGroupsRequest,
    cb?: (error: string, rep: DescribeAccountGroupsResponse) => void
  ): Promise<DescribeAccountGroupsResponse> {
    return this.request("DescribeAccountGroups", req, cb)
  }

  /**
     * 不使用了

基于软件查看终端详情列表,私有化调用path为：capi/Software/DescribeDeviceDetailList
     */
  async DescribeDeviceDetailList(
    req: DescribeDeviceDetailListRequest,
    cb?: (error: string, rep: DescribeDeviceDetailListResponse) => void
  ): Promise<DescribeDeviceDetailListResponse> {
    return this.request("DescribeDeviceDetailList", req, cb)
  }

  /**
   * 给接入设备加黑加白,私有化调用path为：capi/NGN/ModifyDeviceTrustStatus
   */
  async ModifyDeviceTrustStatus(
    req: ModifyDeviceTrustStatusRequest,
    cb?: (error: string, rep: ModifyDeviceTrustStatusResponse) => void
  ): Promise<ModifyDeviceTrustStatusResponse> {
    return this.request("ModifyDeviceTrustStatus", req, cb)
  }

  /**
   * 转发服务器详情，私有化调用path为：capi/LogCenter/DescribeDeliveryServer
   */
  async DescribeDeliveryServer(
    req: DescribeDeliveryServerRequest,
    cb?: (error: string, rep: DescribeDeliveryServerResponse) => void
  ): Promise<DescribeDeliveryServerResponse> {
    return this.request("DescribeDeliveryServer", req, cb)
  }

  /**
   * 获取账号列表，支持分页，模糊搜索，私有化调用path为：/capi/Assets/Account/DescribeLocalAccounts
   */
  async DescribeLocalAccounts(
    req: DescribeLocalAccountsRequest,
    cb?: (error: string, rep: DescribeLocalAccountsResponse) => void
  ): Promise<DescribeLocalAccountsResponse> {
    return this.request("DescribeLocalAccounts", req, cb)
  }

  /**
   * 修改业务资源，会对一些必填参数进行校验和参数合法性校验，修改业务资源时，先调用下校验相同业务资源接口，看资源是不是有冲突。修改时也会做校验，但没有返回对应的异常信息
   */
  async ModifyBusinessResource(
    req: ModifyBusinessResourceRequest,
    cb?: (error: string, rep: ModifyBusinessResourceResponse) => void
  ): Promise<ModifyBusinessResourceResponse> {
    return this.request("ModifyBusinessResource", req, cb)
  }

  /**
   * 查询边缘节点分组，私有化调用path为：capi/Connectors/DescribeDLPEdgeNodeGroups
   */
  async DescribeDLPEdgeNodeGroups(
    req: DescribeDLPEdgeNodeGroupsRequest,
    cb?: (error: string, rep: DescribeDLPEdgeNodeGroupsResponse) => void
  ): Promise<DescribeDLPEdgeNodeGroupsResponse> {
    return this.request("DescribeDLPEdgeNodeGroups", req, cb)
  }

  /**
   * 删除账户组资源授权，私有化调用path为：capi/NGN/DeleteAccountGroupResources
   */
  async DeleteAccountGroupResources(
    req: DeleteAccountGroupResourcesRequest,
    cb?: (error: string, rep: DeleteAccountGroupResourcesResponse) => void
  ): Promise<DeleteAccountGroupResourcesResponse> {
    return this.request("DeleteAccountGroupResources", req, cb)
  }

  /**
   * 查询满足条件的终端数据详情，私有化调用path为：/capi/Assets/Device/DescribeDevices
   */
  async DescribeDevices(
    req: DescribeDevicesRequest,
    cb?: (error: string, rep: DescribeDevicesResponse) => void
  ): Promise<DescribeDevicesResponse> {
    return this.request("DescribeDevices", req, cb)
  }

  /**
   * 查询终端自定义分组列表，私有化调用path为：/capi/Assets/Device/DescribeDeviceVirtualGroups
   */
  async DescribeDeviceVirtualGroups(
    req: DescribeDeviceVirtualGroupsRequest,
    cb?: (error: string, rep: DescribeDeviceVirtualGroupsResponse) => void
  ): Promise<DescribeDeviceVirtualGroupsResponse> {
    return this.request("DescribeDeviceVirtualGroups", req, cb)
  }

  /**
   * 添加资源授权到账号组
   */
  async GrantResourcesByVirtualGroups(
    req: GrantResourcesByVirtualGroupsRequest,
    cb?: (error: string, rep: GrantResourcesByVirtualGroupsResponse) => void
  ): Promise<GrantResourcesByVirtualGroupsResponse> {
    return this.request("GrantResourcesByVirtualGroups", req, cb)
  }

  /**
   * 查看终端树下的软件列表,私有化调用path为：capi/Software/DescribeSoftCensusListByDevice
   */
  async DescribeSoftCensusListByDevice(
    req: DescribeSoftCensusListByDeviceRequest,
    cb?: (error: string, rep: DescribeSoftCensusListByDeviceResponse) => void
  ): Promise<DescribeSoftCensusListByDeviceResponse> {
    return this.request("DescribeSoftCensusListByDevice", req, cb)
  }

  /**
   * 查询设备组子分组详情，私有化调用path为：capi/Assets/Device/DescribeDeviceChildGroups
   */
  async DescribeDeviceChildGroups(
    req: DescribeDeviceChildGroupsRequest,
    cb?: (error: string, rep: DescribeDeviceChildGroupsResponse) => void
  ): Promise<DescribeDeviceChildGroupsResponse> {
    return this.request("DescribeDeviceChildGroups", req, cb)
  }

  /**
   * 删除网络设备
   */
  async DeleteINacNetDev(
    req: DeleteINacNetDevRequest,
    cb?: (error: string, rep: DeleteINacNetDevResponse) => void
  ): Promise<DeleteINacNetDevResponse> {
    return this.request("DeleteINacNetDev", req, cb)
  }

  /**
   * 终端自定义分组批量增减终端，私有化调用path为：/capi/Assets/Device/ModifyVirtualDeviceGroups
   */
  async ModifyVirtualDeviceGroups(
    req: ModifyVirtualDeviceGroupsRequest,
    cb?: (error: string, rep: ModifyVirtualDeviceGroupsResponse) => void
  ): Promise<ModifyVirtualDeviceGroupsResponse> {
    return this.request("ModifyVirtualDeviceGroups", req, cb)
  }

  /**
   * 获取业务资源列表
   */
  async DescribeBusinessResources(
    req: DescribeBusinessResourcesRequest,
    cb?: (error: string, rep: DescribeBusinessResourcesResponse) => void
  ): Promise<DescribeBusinessResourcesResponse> {
    return this.request("DescribeBusinessResources", req, cb)
  }

  /**
   * 获取网络设备列表
   */
  async DescribeINacNetDeviceList(
    req: DescribeINacNetDeviceListRequest,
    cb?: (error: string, rep: DescribeINacNetDeviceListResponse) => void
  ): Promise<DescribeINacNetDeviceListResponse> {
    return this.request("DescribeINacNetDeviceList", req, cb)
  }

  /**
   * 列表账户组直接关联的资源，私有化调用path为：capi/NGN/DescribeResourceGrantedVirtualGroups
   */
  async DescribeResourceGrantedVirtualGroups(
    req: DescribeResourceGrantedVirtualGroupsRequest,
    cb?: (error: string, rep: DescribeResourceGrantedVirtualGroupsResponse) => void
  ): Promise<DescribeResourceGrantedVirtualGroupsResponse> {
    return this.request("DescribeResourceGrantedVirtualGroups", req, cb)
  }

  /**
   * 展示自定义分组终端列表，私有化调用path为：/capi/Assets/DescribeVirtualDevices
   */
  async DescribeVirtualDevices(
    req: DescribeVirtualDevicesRequest,
    cb?: (error: string, rep: DescribeVirtualDevicesResponse) => void
  ): Promise<DescribeVirtualDevicesResponse> {
    return this.request("DescribeVirtualDevices", req, cb)
  }
}
