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
  ComputeDetail,
  StopInstanceRequest,
  DescribeServicesCallInfoResponse,
  TerminateInstancesResponse,
  CallInfo,
  ComputeInfo,
  ResizeInstanceDiskRequest,
  DescribeDeployTemplatesResponse,
  ComputeResource,
  RegionInfo,
  DescribeScenesResponse,
  RunInstancesRequest,
  NetworkSetting,
  DescribeInstancesResponse,
  SystemDisk,
  ServiceDetail,
  ProbeConfig,
  ModelDetail,
  DescribeRegionsResponse,
  DeleteServiceRequest,
  DeploymentConfig,
  StartInstanceResponse,
  InquirePriceDeleteServiceRequest,
  DescribeInstanceNetworkStatusResponse,
  DescribeApplicationsResponse,
  NetworkStatus,
  DescribeServiceLoginSettingsResponse,
  ServicePriceDetail,
  StartInstanceRequest,
  DeployInferServiceResponse,
  LoginSetting,
  DescribeMuskPromptsResponse,
  UpdateServiceConfigsResponse,
  RunInstancesResponse,
  DescribeServicesCallInfoRequest,
  StopInstanceResponse,
  SceneInfo,
  DeployInferServiceRequest,
  TcpSocketConfig,
  CreateInferServiceByTemplateRequest,
  ApplicationInfo,
  ImageInfo,
  ItemPriceDetail,
  DescribeRegionsRequest,
  DescribeServicesRequest,
  DescribeInstanceNetworkStatusRequest,
  MuskPromptInfo,
  UpdateInferServiceRenewFlagRequest,
  InquirePriceRunInstancesRequest,
  RoleStatusInfo,
  EnvParam,
  GetServicePodLogsResponse,
  DeleteServiceResponse,
  Instance,
  InquirePriceUpdateServiceConfigsRequest,
  CreateInferServiceByTemplateResponse,
  RenewInferServiceResponse,
  CreateMuskPromptResponse,
  ServiceMetaData,
  ResetInstancesPasswordRequest,
  ResetInstancesPasswordResponse,
  DescribeServiceLoginSettingsRequest,
  DescribeDeployTemplatesRequest,
  ResizeInstanceDiskResponse,
  InquirePriceUpdateServiceConfigsResponse,
  ProbeInfo,
  UpdateInferServiceRenewFlagResponse,
  DescribeModelsRequest,
  CreateMuskPromptRequest,
  ItemPrice,
  ServiceChargePrepaid,
  GetServicePodLogsRequest,
  InquirePriceRunInstancesResponse,
  TerminateInstancesRequest,
  StorageInfo,
  DescribeServicesResponse,
  InquirePriceDeleteServiceResponse,
  HiCacheInfo,
  ServiceRefundDetail,
  Price,
  DescribeMuskPromptsRequest,
  DescribeInstancesRequest,
  DescribeApplicationsRequest,
  CreateApplicationRequest,
  ContainerInfo,
  RenewInferServiceRequest,
  UpdateServiceConfigsRequest,
  COSStorage,
  DescribeScenesRequest,
  HyperParam,
  Filter,
  CreateApplicationResponse,
  DescribeModelsResponse,
  HttpConfig,
  TemplateDetail,
  LoginService,
  InstanceChargePrepaid,
} from "./hai_models"

/**
 * hai client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("hai.tencentcloudapi.com", "2023-08-12", clientConfig)
  }

  /**
   * 本接口（DescribeServiceLoginSettings）用于查询服务登录配置
   */
  async DescribeServiceLoginSettings(
    req: DescribeServiceLoginSettingsRequest,
    cb?: (error: string, rep: DescribeServiceLoginSettingsResponse) => void
  ): Promise<DescribeServiceLoginSettingsResponse> {
    return this.request("DescribeServiceLoginSettings", req, cb)
  }

  /**
   * 本接口（ResizeInstanceDisk）用于对指定HAI实例进行扩容云硬盘操作。
   */
  async ResizeInstanceDisk(
    req: ResizeInstanceDiskRequest,
    cb?: (error: string, rep: ResizeInstanceDiskResponse) => void
  ): Promise<ResizeInstanceDiskResponse> {
    return this.request("ResizeInstanceDisk", req, cb)
  }

  /**
   * 本接口(DescribeDeployTemplates)用于查询模型支持的部署模板。传入 ServiceId 时按当前服务占用过滤重装候选模板。
   */
  async DescribeDeployTemplates(
    req: DescribeDeployTemplatesRequest,
    cb?: (error: string, rep: DescribeDeployTemplatesResponse) => void
  ): Promise<DescribeDeployTemplatesResponse> {
    return this.request("DescribeDeployTemplates", req, cb)
  }

  /**
   * 修改包年包月推理服务自动续费开关。POSTPAID 服务返回 ServiceNotPrepaid。
   */
  async UpdateInferServiceRenewFlag(
    req: UpdateInferServiceRenewFlagRequest,
    cb?: (error: string, rep: UpdateInferServiceRenewFlagResponse) => void
  ): Promise<UpdateInferServiceRenewFlagResponse> {
    return this.request("UpdateInferServiceRenewFlag", req, cb)
  }

  /**
   * 本接口 (TerminateInstances) 用于主动退还实例。
   */
  async TerminateInstances(
    req: TerminateInstancesRequest,
    cb?: (error: string, rep: TerminateInstancesResponse) => void
  ): Promise<TerminateInstancesResponse> {
    return this.request("TerminateInstances", req, cb)
  }

  /**
   * 本接口 (DeleteService) 用于删除一个指定配置的实例。
   */
  async DeleteService(
    req: DeleteServiceRequest,
    cb?: (error: string, rep: DeleteServiceResponse) => void
  ): Promise<DeleteServiceResponse> {
    return this.request("DeleteService", req, cb)
  }

  /**
   * 本接口(UpdateServiceConfigs)用于更新服务配置。
   */
  async UpdateServiceConfigs(
    req: UpdateServiceConfigsRequest,
    cb?: (error: string, rep: UpdateServiceConfigsResponse) => void
  ): Promise<UpdateServiceConfigsResponse> {
    return this.request("UpdateServiceConfigs", req, cb)
  }

  /**
   * 本接口 (InquirePriceRunInstances) 用于实例询价。
   */
  async InquirePriceRunInstances(
    req: InquirePriceRunInstancesRequest,
    cb?: (error: string, rep: InquirePriceRunInstancesResponse) => void
  ): Promise<InquirePriceRunInstancesResponse> {
    return this.request("InquirePriceRunInstances", req, cb)
  }

  /**
   * 本接口(InquirePriceUpdateServiceConfigs)用于更新服务配置询价
   */
  async InquirePriceUpdateServiceConfigs(
    req?: InquirePriceUpdateServiceConfigsRequest,
    cb?: (error: string, rep: InquirePriceUpdateServiceConfigsResponse) => void
  ): Promise<InquirePriceUpdateServiceConfigsResponse> {
    return this.request("InquirePriceUpdateServiceConfigs", req, cb)
  }

  /**
   * 本接口（DescribeInstances）用户查询实例
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 获取prompt任务列表
   */
  async DescribeMuskPrompts(
    req: DescribeMuskPromptsRequest,
    cb?: (error: string, rep: DescribeMuskPromptsResponse) => void
  ): Promise<DescribeMuskPromptsResponse> {
    return this.request("DescribeMuskPrompts", req, cb)
  }

  /**
   * 本接口 (RunInstances) 用于创建一个或多个指定配置的实例。
   */
  async RunInstances(
    req: RunInstancesRequest,
    cb?: (error: string, rep: RunInstancesResponse) => void
  ): Promise<RunInstancesResponse> {
    return this.request("RunInstances", req, cb)
  }

  /**
   * 本接口(DeployInferService)用于部署推理服务
   */
  async DeployInferService(
    req: DeployInferServiceRequest,
    cb?: (error: string, rep: DeployInferServiceResponse) => void
  ): Promise<DeployInferServiceResponse> {
    return this.request("DeployInferService", req, cb)
  }

  /**
   * 本接口 (DescribeServciesCallInfo) 用于查询服务调用信息。
   */
  async DescribeServicesCallInfo(
    req: DescribeServicesCallInfoRequest,
    cb?: (error: string, rep: DescribeServicesCallInfoResponse) => void
  ): Promise<DescribeServicesCallInfoResponse> {
    return this.request("DescribeServicesCallInfo", req, cb)
  }

  /**
     * 本接口 (StartInstance) 用于主动启动实例。
‘运行中’、‘预付费’的实例不支持启动实例
     */
  async StartInstance(
    req: StartInstanceRequest,
    cb?: (error: string, rep: StartInstanceResponse) => void
  ): Promise<StartInstanceResponse> {
    return this.request("StartInstance", req, cb)
  }

  /**
   * 本接口 (ResetInstancesPassword) 用于重置实例的用户密码。
   */
  async ResetInstancesPassword(
    req: ResetInstancesPasswordRequest,
    cb?: (error: string, rep: ResetInstancesPasswordResponse) => void
  ): Promise<ResetInstancesPasswordResponse> {
    return this.request("ResetInstancesPassword", req, cb)
  }

  /**
   * 续费包年包月推理服务(PREPAID 专用)。POSTPAID 服务调用返回 PostpaidByHourNotSupportRenew。
   */
  async RenewInferService(
    req: RenewInferServiceRequest,
    cb?: (error: string, rep: RenewInferServiceResponse) => void
  ): Promise<RenewInferServiceResponse> {
    return this.request("RenewInferService", req, cb)
  }

  /**
   * 本接口（DescribeRegions）用于查询地域列表
   */
  async DescribeRegions(
    req?: DescribeRegionsRequest,
    cb?: (error: string, rep: DescribeRegionsResponse) => void
  ): Promise<DescribeRegionsResponse> {
    return this.request("DescribeRegions", req, cb)
  }

  /**
   * 本接口(GetServicePodLogs)用于查询推理服务Pod日志
   */
  async GetServicePodLogs(
    req: GetServicePodLogsRequest,
    cb?: (error: string, rep: GetServicePodLogsResponse) => void
  ): Promise<GetServicePodLogsResponse> {
    return this.request("GetServicePodLogs", req, cb)
  }

  /**
   * 本接口 (DescribeServices) 用于查询一个或多个服务
   */
  async DescribeServices(
    req: DescribeServicesRequest,
    cb?: (error: string, rep: DescribeServicesResponse) => void
  ): Promise<DescribeServicesResponse> {
    return this.request("DescribeServices", req, cb)
  }

  /**
   * 创建musk prompt 任务
   */
  async CreateMuskPrompt(
    req: CreateMuskPromptRequest,
    cb?: (error: string, rep: CreateMuskPromptResponse) => void
  ): Promise<CreateMuskPromptResponse> {
    return this.request("CreateMuskPrompt", req, cb)
  }

  /**
     * 本接口 (StopInstance) 用于主动关闭实例。
‘已关机’、‘预付费’的实例不支持关机
     */
  async StopInstance(
    req: StopInstanceRequest,
    cb?: (error: string, rep: StopInstanceResponse) => void
  ): Promise<StopInstanceResponse> {
    return this.request("StopInstance", req, cb)
  }

  /**
   * 本接口（CreateApplication）用于对HAI实例制作自定义应用。
   */
  async CreateApplication(
    req: CreateApplicationRequest,
    cb?: (error: string, rep: CreateApplicationResponse) => void
  ): Promise<CreateApplicationResponse> {
    return this.request("CreateApplication", req, cb)
  }

  /**
   * 本接口(DescribeModels)用于查询模型。传入 ServiceId 时按当前服务占用过滤重装候选模型。
   */
  async DescribeModels(
    req: DescribeModelsRequest,
    cb?: (error: string, rep: DescribeModelsResponse) => void
  ): Promise<DescribeModelsResponse> {
    return this.request("DescribeModels", req, cb)
  }

  /**
   * 本接口（DescribeApplications）用于查询应用
   */
  async DescribeApplications(
    req: DescribeApplicationsRequest,
    cb?: (error: string, rep: DescribeApplicationsResponse) => void
  ): Promise<DescribeApplicationsResponse> {
    return this.request("DescribeApplications", req, cb)
  }

  /**
   * 本接口（DescribeScenes）用于查询场景
   */
  async DescribeScenes(
    req: DescribeScenesRequest,
    cb?: (error: string, rep: DescribeScenesResponse) => void
  ): Promise<DescribeScenesResponse> {
    return this.request("DescribeScenes", req, cb)
  }

  /**
   * 本接口（DescribeInstanceNetworkStatus）用于查询实例的网络配置及消耗情况
   */
  async DescribeInstanceNetworkStatus(
    req: DescribeInstanceNetworkStatusRequest,
    cb?: (error: string, rep: DescribeInstanceNetworkStatusResponse) => void
  ): Promise<DescribeInstanceNetworkStatusResponse> {
    return this.request("DescribeInstanceNetworkStatus", req, cb)
  }

  /**
   * 本接口(CreateInferServiceByTemplate)用于根据模板创建服务
   */
  async CreateInferServiceByTemplate(
    req: CreateInferServiceByTemplateRequest,
    cb?: (error: string, rep: CreateInferServiceByTemplateResponse) => void
  ): Promise<CreateInferServiceByTemplateResponse> {
    return this.request("CreateInferServiceByTemplate", req, cb)
  }

  /**
   * 销毁包年包月推理服务-退款询价。POSTPAID服务不支持询价，返回UnsupportedOperation.NotSupportInquirePrice；PREPAID已隔离/欠费服务退款为0。
   */
  async InquirePriceDeleteService(
    req: InquirePriceDeleteServiceRequest,
    cb?: (error: string, rep: InquirePriceDeleteServiceResponse) => void
  ): Promise<InquirePriceDeleteServiceResponse> {
    return this.request("InquirePriceDeleteService", req, cb)
  }
}
