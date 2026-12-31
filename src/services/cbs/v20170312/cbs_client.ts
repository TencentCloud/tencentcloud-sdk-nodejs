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
  AttachRemoteDisksResponse,
  ModifyRemoteDiskAttributesRequest,
  ModifyDiskExtraPerformanceRequest,
  SwitchParameterCreateRemoteDisksResponse,
  ModifyDiskAttributesResponse,
  DescribeDedicatedClusterDiskStatisticsResponse,
  DescribeDiskBackupsRequest,
  InquirePriceModifyDiskBackupQuotaRequest,
  AutoSnapshotPolicy,
  DetailPrice,
  ModifySnapshotsSharePermissionRequest,
  AttachRemoteDisksRequest,
  CopySnapshotCrossRegionsResponse,
  RemoteDiskDetail,
  DescribeSnapshotGroupsRequest,
  ModifyDiskBackupQuotaRequest,
  InquiryPriceCreateDisksResponse,
  BindAutoSnapshotPolicyRequest,
  CreateSnapshotResponse,
  DescribeAutoSnapshotPoliciesRequest,
  InquirePriceRenewRemoteDisksRequest,
  TerminateRemoteDisksRequest,
  DescribeRemoteDisksRequest,
  ModifySnapshotsSharePermissionResponse,
  DescribeRemoteDisksResponse,
  DeleteDiskBackupsRequest,
  DescribeRemoteDiskConfigQuotaResponse,
  InitializeDisksResponse,
  DescribeDiskStoragePoolRequest,
  DescribeDiskBackupsResponse,
  SnapshotCopyResult,
  RenewDiskRequest,
  DescribeRemoteDisksDeniedActionsRequest,
  InquirePriceModifyDiskExtraPerformanceResponse,
  AdvancedRetentionPolicy,
  CreateDisksRequest,
  AttachDisksRequest,
  GetSnapOverviewResponse,
  DescribeDiskAssociatedAutoSnapshotPolicyRequest,
  DescribeSnapshotsRequest,
  ModifyAutoSnapshotPolicyAttributeRequest,
  DiskBackup,
  DescribeDiskConfigQuotaResponse,
  SwitchParameterCreateRemoteDisksRequest,
  ApplyDiskBackupResponse,
  InquiryPriceResizeDiskResponse,
  Tag,
  ResizeDiskResponse,
  Disk,
  TerminateDisksResponse,
  ApplySnapshotResponse,
  DetachDisksRequest,
  DescribeSnapshotGroupsResponse,
  DescribeSnapshotOverviewResponse,
  ModifyDisksChargeTypeResponse,
  CreateSnapshotRequest,
  DescribeInstancesDiskNumRequest,
  DescribeSnapshotSharePermissionResponse,
  ModifyDiskBackupQuotaResponse,
  InquiryPriceRenewDisksRequest,
  DescribeSnapshotSharePermissionRequest,
  ModifyDiskSecurityConfigurationsResponse,
  CreateSnapshotGroupRequest,
  DeleteDiskBackupsResponse,
  DeleteSnapshotsRequest,
  ModifyDisksRenewFlagResponse,
  SwitchParameterRenewRemoteDisksRequest,
  CopyAutoSnapshotPolicyCrossAccountResponse,
  DescribeDedicatedClusterDiskStatisticsRequest,
  DeleteAutoSnapshotPoliciesResponse,
  DescribeDisksResponse,
  Placement,
  DeleteSnapshotsResponse,
  ModifyDisksRenewFlagRequest,
  ModifySnapshotAttributeResponse,
  CopyAutoSnapshotPolicyCrossAccountRequest,
  ModifyDiskAttributesRequest,
  DescribeRemoteDisksDeniedActionsResponse,
  CreateAutoSnapshotPolicyResponse,
  DetachRemoteDisksResponse,
  DescribeDiskSecurityConfigurationsRequest,
  Image,
  ModifyAutoSnapshotPolicyAttributeResponse,
  TerminateDisksRequest,
  CdcSize,
  DescribeInstancesDiskNumResponse,
  DeleteDiskSecurityConfigurationsResponse,
  DefaultEncryptionInput,
  InquirePriceCreateRemoteDisksRequest,
  ResizeDiskRequest,
  ApplyDiskBackupRequest,
  ModifyDisksChargeTypeRequest,
  InitializeDisksRequest,
  RenewRemoteDiskResponse,
  DiskConfig,
  GetSnapOverviewRequest,
  ModifyDiskSecurityConfigurationsRequest,
  ModifySnapshotAttributeRequest,
  UnbindAutoSnapshotPolicyRequest,
  DescribeRemoteDiskConfigQuotaRequest,
  CreateDiskBackupResponse,
  InquirePriceModifyDiskBackupQuotaResponse,
  DeleteAutoSnapshotPoliciesRequest,
  DiskChargePrepaid,
  DeleteSnapshotGroupResponse,
  RemoteDiskChargePrepaid,
  ApplySnapshotGroupResponse,
  DescribeSnapshotOverviewRequest,
  Filter,
  InquiryPriceCreateDisksRequest,
  DescribeSnapshotsResponse,
  Snapshot,
  CreateDisksResponse,
  AttachDisksResponse,
  CreateDiskBackupRequest,
  InquirePriceCreateRemoteDisksResponse,
  DeleteSnapshotGroupRequest,
  SnapshotGroup,
  BindAutoSnapshotPolicyResponse,
  SwitchParameterRenewRemoteDisksResponse,
  DeleteDiskSecurityConfigurationsRequest,
  DescribeDisksRequest,
  DetachDisksResponse,
  DedicatedClusterDiskStatistic,
  DefaultEncryption,
  ModifyRemoteDiskAttributesResponse,
  CreateRemoteDisksResponse,
  InquiryPriceRenewDisksResponse,
  SharePermission,
  DescribeDiskStoragePoolResponse,
  Policy,
  InquirePriceRenewRemoteDisksResponse,
  ModifyDiskExtraPerformanceResponse,
  RenewRemoteDiskRequest,
  InquirePriceModifyDiskExtraPerformanceRequest,
  InquiryPriceResizeDiskRequest,
  DescribeDiskConfigQuotaRequest,
  DescribeDiskAssociatedAutoSnapshotPolicyResponse,
  ApplySnapshotGroupRequest,
  CreateRemoteDisksRequest,
  AutoMountConfiguration,
  CopySnapshotCrossRegionsRequest,
  PrepayPrice,
  RenewDiskResponse,
  TerminateRemoteDisksResponse,
  DescribeDiskSecurityConfigurationsResponse,
  DescribeAutoSnapshotPoliciesResponse,
  Cdc,
  ApplyDisk,
  UnbindAutoSnapshotPolicyResponse,
  AttachDetail,
  CreateAutoSnapshotPolicyRequest,
  CreateSnapshotGroupResponse,
  Price,
  DetachRemoteDisksRequest,
  ApplySnapshotRequest,
} from "./cbs_models"

/**
 * cbs client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("cbs.tencentcloudapi.com", "2017-03-12", clientConfig)
  }

  /**
     * 本接口（ModifyDiskExtraPerformance）用于调整云硬盘额外的性能。

* 目前仅支持增强型SSD云硬盘(CLOUD_HSSD)和极速型SSD云硬盘（CLOUD_TSSD）。
     */
  async ModifyDiskExtraPerformance(
    req: ModifyDiskExtraPerformanceRequest,
    cb?: (error: string, rep: ModifyDiskExtraPerformanceResponse) => void
  ): Promise<ModifyDiskExtraPerformanceResponse> {
    return this.request("ModifyDiskExtraPerformance", req, cb)
  }

  /**
   * 本接口(DeleteDiskSecurityConfigurations)用于删除用户云盘安全配置
   */
  async DeleteDiskSecurityConfigurations(
    req: DeleteDiskSecurityConfigurationsRequest,
    cb?: (error: string, rep: DeleteDiskSecurityConfigurationsResponse) => void
  ): Promise<DeleteDiskSecurityConfigurationsResponse> {
    return this.request("DeleteDiskSecurityConfigurations", req, cb)
  }

  /**
     * 本接口（ApplyDiskBackup）用于回滚备份点到原云硬盘。

* 仅支持回滚到原云硬盘上。对于数据盘备份点，如果您需要复制备份点数据到其它云硬盘上，请先使用[CreateSnapshot](/document/product/362/15648) 将备份点转换为快照，然后使用[CreateDisks](/document/product/362/16312) 接口创建新的弹性云硬盘，将快照数据复制到新购云硬盘上。
* 用于回滚的备份点必须处于NORMAL状态。备份点状态可以通过[DescribeDiskBackups](/document/product/362/80278)接口查询，见输出参数中BackupState字段解释。
* 如果是弹性云硬盘，则云硬盘必须处于未挂载状态，云硬盘挂载状态可以通[DescribeDisks](/document/product/362/16315)接口查询，见Attached字段解释；如果是随实例一起购买的非弹性云硬盘，则实例必须处于关机状态，实例状态可以通过[DescribeInstancesStatus](/document/product/213/15738)接口查询。
     */
  async ApplyDiskBackup(
    req: ApplyDiskBackupRequest,
    cb?: (error: string, rep: ApplyDiskBackupResponse) => void
  ): Promise<ApplyDiskBackupResponse> {
    return this.request("ApplyDiskBackup", req, cb)
  }

  /**
     * 本接口（CopySnapshotCrossRegions）用于快照跨地域复制。

* 本接口为异步接口，当跨地域复制的请求下发成功后会返回一个新的快照ID，此时快照未立即复制到目标地域，可请求目标地域的[DescribeSnapshots](/document/product/362/15647)接口查询新快照的状态，判断是否复制完成。如果快照的状态为“NORMAL”，表示快照复制完成。
* 本接口实现的快照跨地域复制操作将产生跨地域流量，预计2025年第三季度会针对此功能进行商业化计费；请留意后续站内信公告，避免产生预期外扣费。
     */
  async CopySnapshotCrossRegions(
    req: CopySnapshotCrossRegionsRequest,
    cb?: (error: string, rep: CopySnapshotCrossRegionsResponse) => void
  ): Promise<CopySnapshotCrossRegionsResponse> {
    return this.request("CopySnapshotCrossRegions", req, cb)
  }

  /**
     * 本接口（DescribeInstancesDiskNum）用于查询实例已挂载云硬盘数量。

* 支持批量操作，当传入多个云服务器实例ID，返回结果会分别列出每个云服务器挂载的云硬盘数量。
     */
  async DescribeInstancesDiskNum(
    req: DescribeInstancesDiskNumRequest,
    cb?: (error: string, rep: DescribeInstancesDiskNumResponse) => void
  ): Promise<DescribeInstancesDiskNumResponse> {
    return this.request("DescribeInstancesDiskNum", req, cb)
  }

  /**
   * 本接口（InquiryPriceResizeDisk）用于扩容云硬盘询价。
   */
  async InquiryPriceResizeDisk(
    req: InquiryPriceResizeDiskRequest,
    cb?: (error: string, rep: InquiryPriceResizeDiskResponse) => void
  ): Promise<InquiryPriceResizeDiskResponse> {
    return this.request("InquiryPriceResizeDisk", req, cb)
  }

  /**
   * 本接口（InquirePriceModifyDiskExtraPerformance）用于调整云硬盘额外性能询价。
   */
  async InquirePriceModifyDiskExtraPerformance(
    req: InquirePriceModifyDiskExtraPerformanceRequest,
    cb?: (error: string, rep: InquirePriceModifyDiskExtraPerformanceResponse) => void
  ): Promise<InquirePriceModifyDiskExtraPerformanceResponse> {
    return this.request("InquirePriceModifyDiskExtraPerformance", req, cb)
  }

  /**
     * 本接口（DescribeAutoSnapshotPolicies）用于查询定期快照策略。

* 可以根据定期快照策略ID、名称或者状态等信息来查询定期快照策略的详细信息，不同条件之间为与(AND)的关系，过滤信息详细请见过滤器`Filter`。
* 如果参数为空，返回当前用户一定数量（`Limit`所指定的数量，默认为20）的定期快照策略表。
     */
  async DescribeAutoSnapshotPolicies(
    req: DescribeAutoSnapshotPoliciesRequest,
    cb?: (error: string, rep: DescribeAutoSnapshotPoliciesResponse) => void
  ): Promise<DescribeAutoSnapshotPoliciesResponse> {
    return this.request("DescribeAutoSnapshotPolicies", req, cb)
  }

  /**
   * 该接口用于续费弹性单副本SSD硬盘。用户发起续费下单后，由计费系统完成扣费和到期时间更新。
   */
  async RenewRemoteDisk(
    req: RenewRemoteDiskRequest,
    cb?: (error: string, rep: RenewRemoteDiskResponse) => void
  ): Promise<RenewRemoteDiskResponse> {
    return this.request("RenewRemoteDisk", req, cb)
  }

  /**
   * 本接口用于销毁一个或多个弹性单副本SSD硬盘。仅支持弹性盘类型，且要求硬盘处于 INITED 或 UNINIT 状态。
   */
  async TerminateRemoteDisks(
    req: TerminateRemoteDisksRequest,
    cb?: (error: string, rep: TerminateRemoteDisksResponse) => void
  ): Promise<TerminateRemoteDisksResponse> {
    return this.request("TerminateRemoteDisks", req, cb)
  }

  /**
   * 该接口用于获取续费弹性单副本SSD硬盘的订单参数，生成的订单参数由前端透传到计费系统用于续费。
   */
  async SwitchParameterRenewRemoteDisks(
    req?: SwitchParameterRenewRemoteDisksRequest,
    cb?: (error: string, rep: SwitchParameterRenewRemoteDisksResponse) => void
  ): Promise<SwitchParameterRenewRemoteDisksResponse> {
    return this.request("SwitchParameterRenewRemoteDisks", req, cb)
  }

  /**
   * 本接口用于创建弹性单副本SSD硬盘并自动挂载到指定实例。弹性盘在创建时就需要绑定目标实例，计费回调后由CBS自身完成装箱+挂载的全流程。
   */
  async CreateRemoteDisks(
    req: CreateRemoteDisksRequest,
    cb?: (error: string, rep: CreateRemoteDisksResponse) => void
  ): Promise<CreateRemoteDisksResponse> {
    return this.request("CreateRemoteDisks", req, cb)
  }

  /**
     * 本接口（AttachDisks）用于挂载云硬盘。
 
* 支持批量操作，将多块云盘挂载到同一云主机。如果多个云盘中存在不允许挂载的云盘，则操作不执行，返回特定的错误码。
* 本接口为异步接口，当挂载云盘的请求成功返回时，表示后台已发起挂载云盘的操作，可通过接口[DescribeDisks](/document/product/362/16315)来查询对应云盘的状态，如果云盘的状态由“ATTACHING”变为“ATTACHED”，则为挂载成功。
     */
  async AttachDisks(
    req: AttachDisksRequest,
    cb?: (error: string, rep: AttachDisksResponse) => void
  ): Promise<AttachDisksResponse> {
    return this.request("AttachDisks", req, cb)
  }

  /**
   * 本接口用于查询已购买的单副本SSD硬盘列表。可根据单副本SSD硬盘ID、类型、状态等条件过滤查询结果。
   */
  async DescribeRemoteDisks(
    req: DescribeRemoteDisksRequest,
    cb?: (error: string, rep: DescribeRemoteDisksResponse) => void
  ): Promise<DescribeRemoteDisksResponse> {
    return this.request("DescribeRemoteDisks", req, cb)
  }

  /**
     * 本接口（RenewDisk）用于续费云硬盘。

* 只支持预付费的云硬盘。云硬盘类型可以通过[DescribeDisks](/document/product/362/16315)接口查询，见输出参数中DiskChargeType字段解释。
* 支持与挂载实例一起续费的场景，需要在[DiskChargePrepaid](/document/product/362/15669#DiskChargePrepaid)参数中指定CurInstanceDeadline，此时会按对齐到子机续费后的到期时间来续费。
     */
  async RenewDisk(
    req: RenewDiskRequest,
    cb?: (error: string, rep: RenewDiskResponse) => void
  ): Promise<RenewDiskResponse> {
    return this.request("RenewDisk", req, cb)
  }

  /**
   * 本接口（ModifyDisksRenewFlag）用于修改云硬盘续费标识，支持批量修改。
   */
  async ModifyDisksRenewFlag(
    req: ModifyDisksRenewFlagRequest,
    cb?: (error: string, rep: ModifyDisksRenewFlagResponse) => void
  ): Promise<ModifyDisksRenewFlagResponse> {
    return this.request("ModifyDisksRenewFlag", req, cb)
  }

  /**
   * 本接口（CreateSnapshotGroup）用于创建快照组。
   * 创建快照组的云硬盘列表必须挂载在同一实例上；
   * 可选择挂载在实例上的全部或部分盘创建快照组。
   */
  async CreateSnapshotGroup(
    req: CreateSnapshotGroupRequest,
    cb?: (error: string, rep: CreateSnapshotGroupResponse) => void
  ): Promise<CreateSnapshotGroupResponse> {
    return this.request("CreateSnapshotGroup", req, cb)
  }

  /**
   * 该接口用于获取创建弹性单副本SSD硬盘的订单参数，生成的订单参数由前端透传到计费系统用于发货。创建时必须指定云服务器实例。
   */
  async SwitchParameterCreateRemoteDisks(
    req: SwitchParameterCreateRemoteDisksRequest,
    cb?: (error: string, rep: SwitchParameterCreateRemoteDisksResponse) => void
  ): Promise<SwitchParameterCreateRemoteDisksResponse> {
    return this.request("SwitchParameterCreateRemoteDisks", req, cb)
  }

  /**
   * 本接口（DeleteSnapshotGroup）用于删除快照组，一次调用仅支持删除一个快照组。
   * 默认会删除快照组内的所有快照；
   * 如果快照组内的快照有关联镜像，则删除失败，所有快照均不会删除；如果需要同时删除快照绑定的镜像，可传入参数DeleteBindImages等于true。
   */
  async DeleteSnapshotGroup(
    req: DeleteSnapshotGroupRequest,
    cb?: (error: string, rep: DeleteSnapshotGroupResponse) => void
  ): Promise<DeleteSnapshotGroupResponse> {
    return this.request("DeleteSnapshotGroup", req, cb)
  }

  /**
   * 批量删除指定的云硬盘备份点。
   */
  async DeleteDiskBackups(
    req: DeleteDiskBackupsRequest,
    cb?: (error: string, rep: DeleteDiskBackupsResponse) => void
  ): Promise<DeleteDiskBackupsResponse> {
    return this.request("DeleteDiskBackups", req, cb)
  }

  /**
   * 该接口用于查询创建弹性单副本SSD硬盘的价格。支持预付费和后付费两种计费类型的询价。
   */
  async InquirePriceCreateRemoteDisks(
    req: InquirePriceCreateRemoteDisksRequest,
    cb?: (error: string, rep: InquirePriceCreateRemoteDisksResponse) => void
  ): Promise<InquirePriceCreateRemoteDisksResponse> {
    return this.request("InquirePriceCreateRemoteDisks", req, cb)
  }

  /**
   * 查询云服务器独享集群云硬盘统计信息。
   */
  async DescribeDedicatedClusterDiskStatistics(
    req: DescribeDedicatedClusterDiskStatisticsRequest,
    cb?: (error: string, rep: DescribeDedicatedClusterDiskStatisticsResponse) => void
  ): Promise<DescribeDedicatedClusterDiskStatisticsResponse> {
    return this.request("DescribeDedicatedClusterDiskStatistics", req, cb)
  }

  /**
     * 本接口（ModifyAutoSnapshotPolicyAttribute）用于修改定期快照策略属性。

* 可通过该接口修改定期快照策略的执行策略、名称、是否激活等属性。
* 修改保留天数时必须保证不与是否永久保留属性冲突，否则整个操作失败，以特定的错误码返回。
     */
  async ModifyAutoSnapshotPolicyAttribute(
    req: ModifyAutoSnapshotPolicyAttributeRequest,
    cb?: (error: string, rep: ModifyAutoSnapshotPolicyAttributeResponse) => void
  ): Promise<ModifyAutoSnapshotPolicyAttributeResponse> {
    return this.request("ModifyAutoSnapshotPolicyAttribute", req, cb)
  }

  /**
     * 本接口（InquiryPriceCreateDisks）用于创建云硬盘询价。

* 支持查询创建多块云硬盘的价格，此时返回结果为总价格。
     */
  async InquiryPriceCreateDisks(
    req: InquiryPriceCreateDisksRequest,
    cb?: (error: string, rep: InquiryPriceCreateDisksResponse) => void
  ): Promise<InquiryPriceCreateDisksResponse> {
    return this.request("InquiryPriceCreateDisks", req, cb)
  }

  /**
     * 本接口（DescribeDiskBackups）用于查询备份点的详细信息。

根据备份点ID、创建备份点的云硬盘ID、创建备份点的云硬盘类型等对结果进行过滤，不同条件之间为与(AND)的关系，过滤信息详细请见过滤器Filter。
如果参数为空，返回当前用户一定数量（Limit所指定的数量，默认为20）的备份点列表。
     */
  async DescribeDiskBackups(
    req: DescribeDiskBackupsRequest,
    cb?: (error: string, rep: DescribeDiskBackupsResponse) => void
  ): Promise<DescribeDiskBackupsResponse> {
    return this.request("DescribeDiskBackups", req, cb)
  }

  /**
   * 本接口用于查询单副本SSD硬盘机型搭配配额。可根据机型族、机型规格、可用区、付费方式等条件过滤查询结果。
   */
  async DescribeRemoteDiskConfigQuota(
    req: DescribeRemoteDiskConfigQuotaRequest,
    cb?: (error: string, rep: DescribeRemoteDiskConfigQuotaResponse) => void
  ): Promise<DescribeRemoteDiskConfigQuotaResponse> {
    return this.request("DescribeRemoteDiskConfigQuota", req, cb)
  }

  /**
   * 本接口（ApplySnapshotGroup）用于回滚快照组，将实例恢复到创建快照组时刻的状态。
   * 1.可选择快照组全部或部分盘进行回滚；
   * 2.如果回滚的盘中包含已挂载的盘，要求这些盘必须挂载在同一实例上，且要求该实例已关机才能回滚；
   * 3.回滚为异步操作，接口返回成功不代表回滚成功，可通过调DescribeSnapshotGroups接口查询快照组的状态。
   */
  async ApplySnapshotGroup(
    req: ApplySnapshotGroupRequest,
    cb?: (error: string, rep: ApplySnapshotGroupResponse) => void
  ): Promise<ApplySnapshotGroupResponse> {
    return this.request("ApplySnapshotGroup", req, cb)
  }

  /**
     * 本接口（DeleteAutoSnapshotPolicies）用于删除定期快照策略。

*  支持批量操作。如果多个定期快照策略存在无法删除的，则操作不执行，以特定错误码返回。
     */
  async DeleteAutoSnapshotPolicies(
    req: DeleteAutoSnapshotPoliciesRequest,
    cb?: (error: string, rep: DeleteAutoSnapshotPoliciesResponse) => void
  ): Promise<DeleteAutoSnapshotPoliciesResponse> {
    return this.request("DeleteAutoSnapshotPolicies", req, cb)
  }

  /**
     * 重新初始化云硬盘至云硬盘初始创建时的状态。使用云硬盘的重新初始化功能时需要注意以下4点：
1. 如果云硬盘是由快照创建的，则重新初始化会通过此快照重新回滚此云硬盘，即将云硬盘恢复为与快照一致的状态；
2. 如果云硬盘不是通过快照创建的，则重新初始化会清空此云硬盘的数据；请在重新初始化云硬盘前检查并备份必要的数据；
3. 当前仅未挂载的、非共享属性的数据盘云硬盘支持重新初始化；
4. 当创建此云硬盘的原始快照被删除时，不再支持重新初始化此云硬盘。
     */
  async InitializeDisks(
    req: InitializeDisksRequest,
    cb?: (error: string, rep: InitializeDisksResponse) => void
  ): Promise<InitializeDisksResponse> {
    return this.request("InitializeDisks", req, cb)
  }

  /**
     * 本接口（DescribeDisks）用于查询云硬盘列表。

* 可以根据云硬盘ID、云硬盘类型或者云硬盘状态等信息来查询云硬盘的详细信息，不同条件之间为与(AND)的关系，过滤信息详细请见过滤器`Filter`。
* 如果参数为空，返回当前用户一定数量（`Limit`所指定的数量，默认为20）的云硬盘列表。
     */
  async DescribeDisks(
    req: DescribeDisksRequest,
    cb?: (error: string, rep: DescribeDisksResponse) => void
  ): Promise<DescribeDisksResponse> {
    return this.request("DescribeDisks", req, cb)
  }

  /**
   * 本接口（DescribeSnapshotGroups）用于查询快照组列表。
   * 可以根据快照组ID、快照组状态、快照组关联的快照ID等来查询快照组列表，不同条件之间为与(AND)的关系，过滤信息详细请见过滤器`Filter`。
   * 如果参数为空，返回当前用户一定数量（`Limit`所指定的数量，默认为20）的快照组列表。
   */
  async DescribeSnapshotGroups(
    req: DescribeSnapshotGroupsRequest,
    cb?: (error: string, rep: DescribeSnapshotGroupsResponse) => void
  ): Promise<DescribeSnapshotGroupsResponse> {
    return this.request("DescribeSnapshotGroups", req, cb)
  }

  /**
   * 此接口 (ModifyDiskBackupQuota) 用于修改云硬盘备份点配额。
   */
  async ModifyDiskBackupQuota(
    req: ModifyDiskBackupQuotaRequest,
    cb?: (error: string, rep: ModifyDiskBackupQuotaResponse) => void
  ): Promise<ModifyDiskBackupQuotaResponse> {
    return this.request("ModifyDiskBackupQuota", req, cb)
  }

  /**
     * 本接口（CreateDisks）用于创建云硬盘。

* 预付费云盘的购买会预先扣除本次云盘购买所需金额，在调用本接口前请确保账户余额充足。
* 本接口支持传入数据盘快照来创建云盘，实现将快照数据复制到新购云盘上。
* 本接口为异步接口，当创建请求下发成功后会返回一个新建的云盘ID列表，此时云盘的创建并未立即完成。可以通过调用[DescribeDisks](/document/product/362/16315)接口根据DiskId查询对应云盘，如果能查到云盘，且状态为'UNATTACHED'或'ATTACHED'，则表示创建成功。
     */
  async CreateDisks(
    req: CreateDisksRequest,
    cb?: (error: string, rep: CreateDisksResponse) => void
  ): Promise<CreateDisksResponse> {
    return this.request("CreateDisks", req, cb)
  }

  /**
   * 针对白名单内用户实现自动快照策略的跨账号复制功能
   */
  async CopyAutoSnapshotPolicyCrossAccount(
    req: CopyAutoSnapshotPolicyCrossAccountRequest,
    cb?: (error: string, rep: CopyAutoSnapshotPolicyCrossAccountResponse) => void
  ): Promise<CopyAutoSnapshotPolicyCrossAccountResponse> {
    return this.request("CopyAutoSnapshotPolicyCrossAccount", req, cb)
  }

  /**
   * * 只支持修改弹性云盘的项目ID。随云主机创建的云硬盘项目ID与云主机联动。是否是弹性云盘可以通过[DescribeDisks](/document/product/362/16315)接口查询，见输出参数中Portable字段解释。
   * “云硬盘名称”仅为方便用户自己管理之用，腾讯云并不以此名称作为提交工单或是进行云盘管理操作的依据。
   * 支持批量操作，如果传入多个云盘ID，则所有云盘修改为同一属性。如果存在不允许操作的云盘，则操作不执行，以特定错误码返回。
   */
  async ModifyDiskAttributes(
    req: ModifyDiskAttributesRequest,
    cb?: (error: string, rep: ModifyDiskAttributesResponse) => void
  ): Promise<ModifyDiskAttributesResponse> {
    return this.request("ModifyDiskAttributes", req, cb)
  }

  /**
     * 本接口（DeleteSnapshots）用于删除快照。

* 快照必须处于NORMAL状态，快照状态可以通过[DescribeSnapshots](/document/product/362/15647)接口查询，见输出参数中SnapshotState字段解释。
* 支持批量操作。如果多个快照存在无法删除的快照，则操作不执行，以特定的错误码返回。
     */
  async DeleteSnapshots(
    req: DeleteSnapshotsRequest,
    cb?: (error: string, rep: DeleteSnapshotsResponse) => void
  ): Promise<DeleteSnapshotsResponse> {
    return this.request("DeleteSnapshots", req, cb)
  }

  /**
   * 本接口用于查询一个或多个单副本SSD硬盘的操作限制列表。
   */
  async DescribeRemoteDisksDeniedActions(
    req: DescribeRemoteDisksDeniedActionsRequest,
    cb?: (error: string, rep: DescribeRemoteDisksDeniedActionsResponse) => void
  ): Promise<DescribeRemoteDisksDeniedActionsResponse> {
    return this.request("DescribeRemoteDisksDeniedActions", req, cb)
  }

  /**
     * 本接口（ModifySnapshotAttribute）用于修改指定快照的属性。

* 本接口支持修改快照名称及到期时间，以及将非永久快照修改为永久快照。
* “快照名称”仅为方便用户管理之用，腾讯云并不以此名称作为提交工单或是进行快照管理操作的依据。
     */
  async ModifySnapshotAttribute(
    req: ModifySnapshotAttributeRequest,
    cb?: (error: string, rep: ModifySnapshotAttributeResponse) => void
  ): Promise<ModifySnapshotAttributeResponse> {
    return this.request("ModifySnapshotAttribute", req, cb)
  }

  /**
   * 本接口用于修改单副本SSD硬盘的属性，包括硬盘名称和项目ID。
   */
  async ModifyRemoteDiskAttributes(
    req: ModifyRemoteDiskAttributesRequest,
    cb?: (error: string, rep: ModifyRemoteDiskAttributesResponse) => void
  ): Promise<ModifyRemoteDiskAttributesResponse> {
    return this.request("ModifyRemoteDiskAttributes", req, cb)
  }

  /**
   * 该接口用于查询续费弹性单副本SSD硬盘的价格。
   */
  async InquirePriceRenewRemoteDisks(
    req: InquirePriceRenewRemoteDisksRequest,
    cb?: (error: string, rep: InquirePriceRenewRemoteDisksResponse) => void
  ): Promise<InquirePriceRenewRemoteDisksResponse> {
    return this.request("InquirePriceRenewRemoteDisks", req, cb)
  }

  /**
   * 本接口（DescribeDiskAssociatedAutoSnapshotPolicy）用于查询云盘绑定的定期快照策略。
   */
  async DescribeDiskAssociatedAutoSnapshotPolicy(
    req: DescribeDiskAssociatedAutoSnapshotPolicyRequest,
    cb?: (error: string, rep: DescribeDiskAssociatedAutoSnapshotPolicyResponse) => void
  ): Promise<DescribeDiskAssociatedAutoSnapshotPolicyResponse> {
    return this.request("DescribeDiskAssociatedAutoSnapshotPolicy", req, cb)
  }

  /**
   * 本接口用于从云服务器实例上卸载一个或多个弹性单副本SSD硬盘。仅支持弹性盘类型。
   */
  async DetachRemoteDisks(
    req: DetachRemoteDisksRequest,
    cb?: (error: string, rep: DetachRemoteDisksResponse) => void
  ): Promise<DetachRemoteDisksResponse> {
    return this.request("DetachRemoteDisks", req, cb)
  }

  /**
     * 本接口（BindAutoSnapshotPolicy）用于绑定云硬盘到指定的定期快照策略。

* 每个地域下的定期快照策略配额限制请参考文档[定期快照](/document/product/362/8191)。
* 当已绑定定期快照策略的云硬盘处于未使用状态（即弹性云盘未挂载或非弹性云盘的主机处于关机状态）将不会创建定期快照。
     */
  async BindAutoSnapshotPolicy(
    req: BindAutoSnapshotPolicyRequest,
    cb?: (error: string, rep: BindAutoSnapshotPolicyResponse) => void
  ): Promise<BindAutoSnapshotPolicyResponse> {
    return this.request("BindAutoSnapshotPolicy", req, cb)
  }

  /**
     * 本接口（DescribeSnapshots）用于查询快照的详细信息。

* 根据快照ID、创建快照的云硬盘ID、创建快照的云硬盘类型等对结果进行过滤，不同条件之间为与(AND)的关系，过滤信息详细请见过滤器`Filter`。
*  如果参数为空，返回当前用户一定数量（`Limit`所指定的数量，默认为20）的快照列表。
     */
  async DescribeSnapshots(
    req: DescribeSnapshotsRequest,
    cb?: (error: string, rep: DescribeSnapshotsResponse) => void
  ): Promise<DescribeSnapshotsResponse> {
    return this.request("DescribeSnapshots", req, cb)
  }

  /**
   * 本接口(DescribeDiskSecurityConfigurations)用来查询用户云硬盘安全配置
   */
  async DescribeDiskSecurityConfigurations(
    req: DescribeDiskSecurityConfigurationsRequest,
    cb?: (error: string, rep: DescribeDiskSecurityConfigurationsResponse) => void
  ): Promise<DescribeDiskSecurityConfigurationsResponse> {
    return this.request("DescribeDiskSecurityConfigurations", req, cb)
  }

  /**
   * 本接口（DescribeSnapshotSharePermission）用于查询快照的分享信息。
   */
  async DescribeSnapshotSharePermission(
    req: DescribeSnapshotSharePermissionRequest,
    cb?: (error: string, rep: DescribeSnapshotSharePermissionResponse) => void
  ): Promise<DescribeSnapshotSharePermissionResponse> {
    return this.request("DescribeSnapshotSharePermission", req, cb)
  }

  /**
     * 本接口（CreateAutoSnapshotPolicy）用于创建定期快照策略。

* 每个地域可创建的定期快照策略数量限制请参考文档[定期快照](/document/product/362/8191)。
* 每个地域可创建的快照有数量和容量的限制，具体请见腾讯云控制台快照页面提示，如果快照超配额，定期快照创建会失败。
     */
  async CreateAutoSnapshotPolicy(
    req: CreateAutoSnapshotPolicyRequest,
    cb?: (error: string, rep: CreateAutoSnapshotPolicyResponse) => void
  ): Promise<CreateAutoSnapshotPolicyResponse> {
    return this.request("CreateAutoSnapshotPolicy", req, cb)
  }

  /**
     * 本接口 (ModifyDisksChargeType) 用于切换云硬盘的计费模式。

非弹性云硬盘不支持此接口，请通过修改实例计费模式接口将实例连同非弹性云硬盘一起转换。
     */
  async ModifyDisksChargeType(
    req: ModifyDisksChargeTypeRequest,
    cb?: (error: string, rep: ModifyDisksChargeTypeResponse) => void
  ): Promise<ModifyDisksChargeTypeResponse> {
    return this.request("ModifyDisksChargeType", req, cb)
  }

  /**
     * 本接口（TerminateDisks）用于退还云硬盘。

* 不再使用的云盘，可通过本接口主动退还。
* 本接口支持退还预付费云盘和按小时后付费云盘。按小时后付费云盘可直接退还，预付费云盘需符合退还规则。
* 支持批量操作，每次请求批量云硬盘的上限为100。如果批量云盘存在不允许操作的，请求会以特定错误码返回。
     */
  async TerminateDisks(
    req: TerminateDisksRequest,
    cb?: (error: string, rep: TerminateDisksResponse) => void
  ): Promise<TerminateDisksResponse> {
    return this.request("TerminateDisks", req, cb)
  }

  /**
   * 本接口（DescribeDiskConfigQuota）用于查询云硬盘配额。
   */
  async DescribeDiskConfigQuota(
    req: DescribeDiskConfigQuotaRequest,
    cb?: (error: string, rep: DescribeDiskConfigQuotaResponse) => void
  ): Promise<DescribeDiskConfigQuotaResponse> {
    return this.request("DescribeDiskConfigQuota", req, cb)
  }

  /**
     * 本接口（UnbindAutoSnapshotPolicy）用于解除云硬盘绑定的定期快照策略。

* 支持批量操作，可一次解除多个云盘与同一定期快照策略的绑定。 
* 如果传入的云盘未绑定到当前定期快照策略，接口将自动跳过，仅解绑与当前定期快照策略绑定的云盘。
     */
  async UnbindAutoSnapshotPolicy(
    req: UnbindAutoSnapshotPolicyRequest,
    cb?: (error: string, rep: UnbindAutoSnapshotPolicyResponse) => void
  ): Promise<UnbindAutoSnapshotPolicyResponse> {
    return this.request("UnbindAutoSnapshotPolicy", req, cb)
  }

  /**
   * 为云硬盘创建一个备份点。
   */
  async CreateDiskBackup(
    req: CreateDiskBackupRequest,
    cb?: (error: string, rep: CreateDiskBackupResponse) => void
  ): Promise<CreateDiskBackupResponse> {
    return this.request("CreateDiskBackup", req, cb)
  }

  /**
     * 本接口（DescribeDiskStoragePool）查询用户的云硬盘独享集群列表。

* 可以根据独享集群ID(CdcId)、可用区(zone)等信息来查询和过滤云硬盘独享集群详细信息，不同的过滤条件之间为与(AND)的关系，过滤信息详细请见过滤器`Filter`。
* 如果参数为空，返回当前用户一定数量（`Limit`所指定的数量，默认为20）的云硬盘独享集群列表。
     */
  async DescribeDiskStoragePool(
    req: DescribeDiskStoragePoolRequest,
    cb?: (error: string, rep: DescribeDiskStoragePoolResponse) => void
  ): Promise<DescribeDiskStoragePoolResponse> {
    return this.request("DescribeDiskStoragePool", req, cb)
  }

  /**
     * 本接口（ApplySnapshot）用于回滚快照到原云硬盘。

* 仅支持回滚到原云硬盘上。对于数据盘快照，如果您需要复制快照数据到其它云硬盘上，请使用[CreateDisks](/document/product/362/16312)接口创建新的弹性云盘，将快照数据复制到新购云盘上。 
* 用于回滚的快照必须处于NORMAL状态。快照状态可以通过[DescribeSnapshots](/document/product/362/15647)接口查询，见输出参数中SnapshotState字段解释。
* 如果是弹性云盘，则云盘必须处于未挂载状态，云硬盘挂载状态可以通过[DescribeDisks](/document/product/362/16315)接口查询，见Attached字段解释；如果是随实例一起购买的非弹性云盘，则实例必须处于关机状态，实例状态可以通过[DescribeInstancesStatus](/document/product/213/15738)接口查询。
     */
  async ApplySnapshot(
    req: ApplySnapshotRequest,
    cb?: (error: string, rep: ApplySnapshotResponse) => void
  ): Promise<ApplySnapshotResponse> {
    return this.request("ApplySnapshot", req, cb)
  }

  /**
   * 本接口（InquirePricePriceModifyDiskBackupQuota）用于修改云硬盘备份点配额询价。
   */
  async InquirePriceModifyDiskBackupQuota(
    req: InquirePriceModifyDiskBackupQuotaRequest,
    cb?: (error: string, rep: InquirePriceModifyDiskBackupQuotaResponse) => void
  ): Promise<InquirePriceModifyDiskBackupQuotaResponse> {
    return this.request("InquirePriceModifyDiskBackupQuota", req, cb)
  }

  /**
     * 本接口（ModifySnapshotsSharePermission）用于修改快照分享信息。

分享快照后，被分享账户可以通过该快照创建云硬盘。
* 每个快照最多可分享给50个账户。
* 分享快照无法更改名称，描述，仅可用于创建云硬盘。
* 只支持分享到对方账户相同地域。
* 仅支持分享数据盘快照。
     */
  async ModifySnapshotsSharePermission(
    req: ModifySnapshotsSharePermissionRequest,
    cb?: (error: string, rep: ModifySnapshotsSharePermissionResponse) => void
  ): Promise<ModifySnapshotsSharePermissionResponse> {
    return this.request("ModifySnapshotsSharePermission", req, cb)
  }

  /**
   * 该接口用于查询用户快照使用概览，包括快照总容量、计费容量等信息。
   */
  async DescribeSnapshotOverview(
    req?: DescribeSnapshotOverviewRequest,
    cb?: (error: string, rep: DescribeSnapshotOverviewResponse) => void
  ): Promise<DescribeSnapshotOverviewResponse> {
    return this.request("DescribeSnapshotOverview", req, cb)
  }

  /**
   * 本接口(ModifyDiskSecurityConfigurations)用于修改云硬盘安全配置
   */
  async ModifyDiskSecurityConfigurations(
    req: ModifyDiskSecurityConfigurationsRequest,
    cb?: (error: string, rep: ModifyDiskSecurityConfigurationsResponse) => void
  ): Promise<ModifyDiskSecurityConfigurationsResponse> {
    return this.request("ModifyDiskSecurityConfigurations", req, cb)
  }

  /**
     * 本接口（DetachDisks）用于卸载云硬盘。

* 支持批量操作，卸载挂载在同一主机上的多块云盘。如果多块云盘中存在不允许卸载的云盘，则操作不执行，返回特定的错误码。
* 本接口为异步接口，当请求成功返回时，云盘并未立即从主机卸载，可通过接口[DescribeDisks](/document/product/362/16315)来查询对应云盘的状态，如果云盘的状态由“ATTACHED”变为“UNATTACHED”，则为卸载成功。
     */
  async DetachDisks(
    req: DetachDisksRequest,
    cb?: (error: string, rep: DetachDisksResponse) => void
  ): Promise<DetachDisksResponse> {
    return this.request("DetachDisks", req, cb)
  }

  /**
     * 为进一步规范化API命名，该接口决定预下线，新接口命名为：DescribeSnapshotOverview

获取快照概览信息
     */
  async GetSnapOverview(
    req?: GetSnapOverviewRequest,
    cb?: (error: string, rep: GetSnapOverviewResponse) => void
  ): Promise<GetSnapOverviewResponse> {
    return this.request("GetSnapOverview", req, cb)
  }

  /**
   * 本接口用于挂载一个或多个弹性单副本SSD硬盘到指定的云服务器实例上。仅支持弹性盘类型。
   */
  async AttachRemoteDisks(
    req: AttachRemoteDisksRequest,
    cb?: (error: string, rep: AttachRemoteDisksResponse) => void
  ): Promise<AttachRemoteDisksResponse> {
    return this.request("AttachRemoteDisks", req, cb)
  }

  /**
     * 本接口（ResizeDisk）用于扩容云硬盘。

* 只支持扩容弹性云盘。云硬盘类型可以通过[DescribeDisks](/document/product/362/16315)接口查询，见输出参数中Portable字段解释。非弹性云硬盘需通过[ResizeInstanceDisks](/document/product/213/15731)接口扩容。
* 本接口为异步接口，接口成功返回时，云盘并未立即扩容到指定大小，可通过接口[DescribeDisks](/document/product/362/16315)来查询对应云盘的状态，如果云盘的状态为“EXPANDING”，表示正在扩容中。
     */
  async ResizeDisk(
    req: ResizeDiskRequest,
    cb?: (error: string, rep: ResizeDiskResponse) => void
  ): Promise<ResizeDiskResponse> {
    return this.request("ResizeDisk", req, cb)
  }

  /**
     * 本接口（CreateSnapshot）用于对指定云盘创建快照。

* 只有具有快照能力的云硬盘才能创建快照。云硬盘是否具有快照能力可由[DescribeDisks](/document/product/362/16315)接口查询，见SnapshotAbility字段。
* 可创建快照数量限制见[产品使用限制](https://cloud.tencent.com/doc/product/362/5145)。
* 当前支持将备份点转化为普通快照，转化之后可能会收取快照使用费用，备份点不保留，其占用的备份点配额也将被释放。
     */
  async CreateSnapshot(
    req: CreateSnapshotRequest,
    cb?: (error: string, rep: CreateSnapshotResponse) => void
  ): Promise<CreateSnapshotResponse> {
    return this.request("CreateSnapshot", req, cb)
  }

  /**
     * 本接口（InquiryPriceRenewDisks）用于续费云硬盘询价。

* 只支持查询预付费模式的弹性云盘续费价格。
* 支持与挂载实例一起续费的场景，需要在[DiskChargePrepaid](/document/product/362/15669#DiskChargePrepaid)参数中指定CurInstanceDeadline，此时会按对齐到实例续费后的到期时间来续费询价。
* 支持为多块云盘指定不同的续费时长，此时返回的价格为多块云盘续费的总价格。
     */
  async InquiryPriceRenewDisks(
    req: InquiryPriceRenewDisksRequest,
    cb?: (error: string, rep: InquiryPriceRenewDisksResponse) => void
  ): Promise<InquiryPriceRenewDisksResponse> {
    return this.request("InquiryPriceRenewDisks", req, cb)
  }
}
