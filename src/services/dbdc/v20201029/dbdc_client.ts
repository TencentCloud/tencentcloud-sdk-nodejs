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
  IsolateDBCustomNodeRequest,
  DescribeDBCustomDisasterRecoverGroupQuotaRequest,
  DescribeDBCustomClusterDetailResponse,
  DestroyDBCustomClusterRequest,
  ModifyDBCustomClusterAddonRequest,
  TaskResourceStatus,
  DescribeDBCustomClusterAddonsRequest,
  DescribeDBCustomClusterResourcesRequest,
  DBCustomAddonSpec,
  ModifyInstanceNameRequest,
  DescribeDBCustomClusterNodeConfigResponse,
  DescribeInstancesResponse,
  DeleteDBCustomDisasterRecoverGroupsResponse,
  ModifyDBCustomClusterAddonResponse,
  ResizeDBCustomNodeDiskResponse,
  StartDBCustomNodesResponse,
  DBCustomNodeTypeInfo,
  ModifyInstanceNameResponse,
  DBCustomAddon,
  DescribeDBCustomClusterNodeConfigRequest,
  DescribeDBCustomDisasterRecoverGroupQuotaResponse,
  StopDBCustomNodesResponse,
  DBCustomClusterAddon,
  ModifyDBCustomNodeAttributesResponse,
  CreateDBCustomClusterResponse,
  ModifyDBCustomDisasterRecoverGroupTagsRequest,
  DescribeDBCustomImagesRequest,
  ZoneInfo,
  Tag,
  DBCustomClusterNodeResource,
  CreateDBCustomClusterRequest,
  DescribeInstanceListResponse,
  ModifyDBCustomNodeTypeRequest,
  DescribeDBCustomDisasterRecoverGroupsRequest,
  ModifyDBCustomNodeSecurityGroupsResponse,
  Label,
  RemoveNodesFromDBCustomClusterResponse,
  DescribeDBCustomNodesResponse,
  DescribeDBCustomClusterResourcesResponse,
  ModifyDBCustomDisasterRecoverGroupTagsResponse,
  DescribeDBCustomClusterNodesRequest,
  DescribeInstanceListRequest,
  DescribeDBCustomClustersRequest,
  DescribeDBInstancesRequest,
  DescribeDBCustomNodeTypesResponse,
  AddNodesToDBCustomClusterRequest,
  DescribeHostListResponse,
  DescribeDBCustomClusterAddonsResponse,
  DescribeDBCustomRegionsRequest,
  ModifyDBCustomClusterTagsRequest,
  DescribeDBCustomTaskStatusResponse,
  ModifyDBCustomNodeTagsRequest,
  StopDBCustomNodesRequest,
  DescribeInstanceDetailResponse,
  ModifyDBCustomClusterNodeConfigResponse,
  CreateDBCustomDisasterRecoverGroupRequest,
  DeleteDBCustomNodesDisasterRecoverGroupResponse,
  DBInstanceDetail,
  ModifyDBCustomDisasterRecoverGroupAttributeResponse,
  DestroyDBCustomNodeRequest,
  Taint,
  DescribeDBCustomZonesRequest,
  ModifyDBCustomClusterNodeConfigRequest,
  HostDetail,
  CheckRoleAuthorizedRequest,
  ModifyDBCustomNodesDisasterRecoverGroupRequest,
  CreateDBCustomNodesRequest,
  DescribeDBCustomClusterAddonConfigResponse,
  DescribeDBCustomImagesResponse,
  ModifyDBCustomNodeTagsResponse,
  InstanceExpand,
  AddNodesToDBCustomClusterResponse,
  DestroyDBCustomClusterResponse,
  DescribeDBCustomClusterNodeResourcesRequest,
  ResourceTag,
  DataDisk,
  ModifyDBCustomNodesDisasterRecoverGroupResponse,
  ModifyDBCustomClusterAttributesRequest,
  DescribeDBCustomNodeTypesRequest,
  LoginSettings,
  SecurityGroup,
  DBCustomImage,
  DescribeDBCustomClusterNodeResourcesResponse,
  ModifyDBCustomClusterTagsResponse,
  DescribeDBCustomRegionsResponse,
  DescribeInstanceDetail,
  InstanceDeviceInfo,
  DescribeDBCustomClusterKubeconfigRequest,
  DescribeDBCustomDisasterRecoverGroupsResponse,
  RemoveNodesFromDBCustomClusterRequest,
  DescribeDBCustomClustersResponse,
  AddDBCustomClusterContainerSubnetsResponse,
  DeleteDBCustomNodesDisasterRecoverGroupRequest,
  CheckRoleAuthorizedResponse,
  DescribeInstancesRequest,
  DescribeDBCustomClusterDetailRequest,
  RenewDBCustomNodeRequest,
  Filter,
  IsolateDBCustomNodeResponse,
  DBCustomClusterNodeConfig,
  ResizeDBCustomNodeDiskRequest,
  MetaResource,
  DBCustomNode,
  ModifyDBCustomDisasterRecoverGroupAttributeRequest,
  ModifyDBCustomNodeTypeResponse,
  ResetDBCustomNodeRequest,
  RenewDBCustomNodeResponse,
  SystemDisk,
  DBCustomClusterNode,
  StartDBCustomNodesRequest,
  DescribeDBCustomAddonsRequest,
  DescribeDBCustomNodeSecurityGroupsResponse,
  DestroyDBCustomNodeResponse,
  DescribeDBCustomTaskStatusRequest,
  ModifyDBCustomClusterAttributesResponse,
  DeleteDBCustomDisasterRecoverGroupsRequest,
  DescribeDBCustomAddonsResponse,
  ApiServerNetwork,
  RegionInfo,
  DescribeDBCustomZonesResponse,
  CreateDBCustomDisasterRecoverGroupResponse,
  DescribeDBInstancesResponse,
  CreateDBCustomNodesResponse,
  RebootDBCustomNodesResponse,
  DescribeDBCustomNodeSecurityGroupsRequest,
  DescribeDBCustomClusterNodesResponse,
  DescribeInstanceDetailRequest,
  ModifyDBCustomNodeAttributesRequest,
  AddDBCustomClusterContainerSubnetsRequest,
  DescribeDBCustomClusterKubeconfigResponse,
  ContainerNetwork,
  DescribeHostListRequest,
  DescribeDBCustomNodesRequest,
  DisasterRecoverGroup,
  DBCustomCluster,
  DescribeDBCustomClusterAddonConfigRequest,
  DeviceInfo,
  ModifyDBCustomNodeSecurityGroupsRequest,
  PolicyRule,
  InstanceDetail,
  ResetDBCustomNodeResponse,
  RebootDBCustomNodesRequest,
} from "./dbdc_models"

/**
 * dbdc client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("dbdc.tencentcloudapi.com", "2020-10-29", clientConfig)
  }

  /**
   * 该接口（DestroyDBCustomNode）用于销毁 DB Custom 节点。
   */
  async DestroyDBCustomNode(
    req: DestroyDBCustomNodeRequest,
    cb?: (error: string, rep: DestroyDBCustomNodeResponse) => void
  ): Promise<DestroyDBCustomNodeResponse> {
    return this.request("DestroyDBCustomNode", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomDisasterRecoverGroups）用于查询 DB Custom 置放群组列表。
   */
  async DescribeDBCustomDisasterRecoverGroups(
    req: DescribeDBCustomDisasterRecoverGroupsRequest,
    cb?: (error: string, rep: DescribeDBCustomDisasterRecoverGroupsResponse) => void
  ): Promise<DescribeDBCustomDisasterRecoverGroupsResponse> {
    return this.request("DescribeDBCustomDisasterRecoverGroups", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomNodeAttributes）用于修改 DB Custom 节点的属性。
   */
  async ModifyDBCustomNodeAttributes(
    req: ModifyDBCustomNodeAttributesRequest,
    cb?: (error: string, rep: ModifyDBCustomNodeAttributesResponse) => void
  ): Promise<ModifyDBCustomNodeAttributesResponse> {
    return this.request("ModifyDBCustomNodeAttributes", req, cb)
  }

  /**
   * 该接口（AddNodesToDBCustomCluster）用于为 DB Custom 集群添加已存在的节点。
   */
  async AddNodesToDBCustomCluster(
    req: AddNodesToDBCustomClusterRequest,
    cb?: (error: string, rep: AddNodesToDBCustomClusterResponse) => void
  ): Promise<AddNodesToDBCustomClusterResponse> {
    return this.request("AddNodesToDBCustomCluster", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterResources）用于查询 DB Custom 集群的资源信息。
   */
  async DescribeDBCustomClusterResources(
    req: DescribeDBCustomClusterResourcesRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterResourcesResponse) => void
  ): Promise<DescribeDBCustomClusterResourcesResponse> {
    return this.request("DescribeDBCustomClusterResources", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomNodeSecurityGroups）用于查询 DB Custom 节点安全组信息。
   */
  async DescribeDBCustomNodeSecurityGroups(
    req: DescribeDBCustomNodeSecurityGroupsRequest,
    cb?: (error: string, rep: DescribeDBCustomNodeSecurityGroupsResponse) => void
  ): Promise<DescribeDBCustomNodeSecurityGroupsResponse> {
    return this.request("DescribeDBCustomNodeSecurityGroups", req, cb)
  }

  /**
   * 本接口用于查询独享集群详情
   */
  async DescribeInstanceDetail(
    req: DescribeInstanceDetailRequest,
    cb?: (error: string, rep: DescribeInstanceDetailResponse) => void
  ): Promise<DescribeInstanceDetailResponse> {
    return this.request("DescribeInstanceDetail", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomNodes）用于查询 DB Custom 节点列表。
   */
  async DescribeDBCustomNodes(
    req: DescribeDBCustomNodesRequest,
    cb?: (error: string, rep: DescribeDBCustomNodesResponse) => void
  ): Promise<DescribeDBCustomNodesResponse> {
    return this.request("DescribeDBCustomNodes", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomNodeSecurityGroups）用于修改 DB Custom 节点安全组。
   */
  async ModifyDBCustomNodeSecurityGroups(
    req: ModifyDBCustomNodeSecurityGroupsRequest,
    cb?: (error: string, rep: ModifyDBCustomNodeSecurityGroupsResponse) => void
  ): Promise<ModifyDBCustomNodeSecurityGroupsResponse> {
    return this.request("ModifyDBCustomNodeSecurityGroups", req, cb)
  }

  /**
   * 根据不同地域不同用户，获取集群列表信息
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 该接口（CreateDBCustomNodes）用于创建 DB Custom 节点(需支付)。
   */
  async CreateDBCustomNodes(
    req: CreateDBCustomNodesRequest,
    cb?: (error: string, rep: CreateDBCustomNodesResponse) => void
  ): Promise<CreateDBCustomNodesResponse> {
    return this.request("CreateDBCustomNodes", req, cb)
  }

  /**
   * 该接口（AddDBCustomClusterContainerSubnets）用于增加 DB Custom 集群的容器子网。
   */
  async AddDBCustomClusterContainerSubnets(
    req: AddDBCustomClusterContainerSubnetsRequest,
    cb?: (error: string, rep: AddDBCustomClusterContainerSubnetsResponse) => void
  ): Promise<AddDBCustomClusterContainerSubnetsResponse> {
    return this.request("AddDBCustomClusterContainerSubnets", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomClusterAddon）用于修改 DB Custom 集群中组件的配置。包括：开启/关闭集群中的某个组件，或者修改组件的运行配置。
   */
  async ModifyDBCustomClusterAddon(
    req: ModifyDBCustomClusterAddonRequest,
    cb?: (error: string, rep: ModifyDBCustomClusterAddonResponse) => void
  ): Promise<ModifyDBCustomClusterAddonResponse> {
    return this.request("ModifyDBCustomClusterAddon", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomImages）用于查询 DB Custom 可用的操作系统镜像列表。
   */
  async DescribeDBCustomImages(
    req: DescribeDBCustomImagesRequest,
    cb?: (error: string, rep: DescribeDBCustomImagesResponse) => void
  ): Promise<DescribeDBCustomImagesResponse> {
    return this.request("DescribeDBCustomImages", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterNodes）用于查询 DB Custom 集群中的节点列表。
   */
  async DescribeDBCustomClusterNodes(
    req: DescribeDBCustomClusterNodesRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterNodesResponse) => void
  ): Promise<DescribeDBCustomClusterNodesResponse> {
    return this.request("DescribeDBCustomClusterNodes", req, cb)
  }

  /**
   * 该接口（DestroyDBCustomCluster）用于销毁 DB Custom 集群。
   */
  async DestroyDBCustomCluster(
    req: DestroyDBCustomClusterRequest,
    cb?: (error: string, rep: DestroyDBCustomClusterResponse) => void
  ): Promise<DestroyDBCustomClusterResponse> {
    return this.request("DestroyDBCustomCluster", req, cb)
  }

  /**
   * 该接口（StopDBCustomNodes）用于关机 DB Custom 节点。
   */
  async StopDBCustomNodes(
    req: StopDBCustomNodesRequest,
    cb?: (error: string, rep: StopDBCustomNodesResponse) => void
  ): Promise<StopDBCustomNodesResponse> {
    return this.request("StopDBCustomNodes", req, cb)
  }

  /**
   * 该接口(DescribeDBCustomRegions) 用于查询 DB Custom 支持的地域列表。
   */
  async DescribeDBCustomRegions(
    req?: DescribeDBCustomRegionsRequest,
    cb?: (error: string, rep: DescribeDBCustomRegionsResponse) => void
  ): Promise<DescribeDBCustomRegionsResponse> {
    return this.request("DescribeDBCustomRegions", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterAddonConfig）用于查询 DB Custom 集群中组件的配置。
   */
  async DescribeDBCustomClusterAddonConfig(
    req: DescribeDBCustomClusterAddonConfigRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterAddonConfigResponse) => void
  ): Promise<DescribeDBCustomClusterAddonConfigResponse> {
    return this.request("DescribeDBCustomClusterAddonConfig", req, cb)
  }

  /**
   * 本接口用于修改集群名称
   */
  async ModifyInstanceName(
    req: ModifyInstanceNameRequest,
    cb?: (error: string, rep: ModifyInstanceNameResponse) => void
  ): Promise<ModifyInstanceNameResponse> {
    return this.request("ModifyInstanceName", req, cb)
  }

  /**
   * 该接口(DescribeDBCustomNodeTypes) 用于查询 DB Custom 节点支持的机型信息。
   */
  async DescribeDBCustomNodeTypes(
    req: DescribeDBCustomNodeTypesRequest,
    cb?: (error: string, rep: DescribeDBCustomNodeTypesResponse) => void
  ): Promise<DescribeDBCustomNodeTypesResponse> {
    return this.request("DescribeDBCustomNodeTypes", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomClusterTags）用于修改 DB Custom 集群绑定的标签。
   */
  async ModifyDBCustomClusterTags(
    req: ModifyDBCustomClusterTagsRequest,
    cb?: (error: string, rep: ModifyDBCustomClusterTagsResponse) => void
  ): Promise<ModifyDBCustomClusterTagsResponse> {
    return this.request("ModifyDBCustomClusterTags", req, cb)
  }

  /**
   * 本接口用于查询独享集群内的DB实例列表
   */
  async DescribeDBInstances(
    req: DescribeDBInstancesRequest,
    cb?: (error: string, rep: DescribeDBInstancesResponse) => void
  ): Promise<DescribeDBInstancesResponse> {
    return this.request("DescribeDBInstances", req, cb)
  }

  /**
   * 该接口（RenewDBCustomNode）用于给 DB Custom 节点续费，或者给已经隔离的实例解除隔离。
   */
  async RenewDBCustomNode(
    req: RenewDBCustomNodeRequest,
    cb?: (error: string, rep: RenewDBCustomNodeResponse) => void
  ): Promise<RenewDBCustomNodeResponse> {
    return this.request("RenewDBCustomNode", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomNodesDisasterRecoverGroup）用于修改 DB Custom 节点的置放群组。
   */
  async ModifyDBCustomNodesDisasterRecoverGroup(
    req: ModifyDBCustomNodesDisasterRecoverGroupRequest,
    cb?: (error: string, rep: ModifyDBCustomNodesDisasterRecoverGroupResponse) => void
  ): Promise<ModifyDBCustomNodesDisasterRecoverGroupResponse> {
    return this.request("ModifyDBCustomNodesDisasterRecoverGroup", req, cb)
  }

  /**
   * 该接口(DescribeDBCustomClusterDetail) 用于查询 DB Custom 集群的详情信息。
   */
  async DescribeDBCustomClusterDetail(
    req: DescribeDBCustomClusterDetailRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterDetailResponse) => void
  ): Promise<DescribeDBCustomClusterDetailResponse> {
    return this.request("DescribeDBCustomClusterDetail", req, cb)
  }

  /**
   * 该接口 (IsolateDBCustomNode) 用于隔离 DB Custom 节点。
   */
  async IsolateDBCustomNode(
    req: IsolateDBCustomNodeRequest,
    cb?: (error: string, rep: IsolateDBCustomNodeResponse) => void
  ): Promise<IsolateDBCustomNodeResponse> {
    return this.request("IsolateDBCustomNode", req, cb)
  }

  /**
   * 该接口（CreateDBCustomCluster）用于创建 DB Custom 集群。
   */
  async CreateDBCustomCluster(
    req: CreateDBCustomClusterRequest,
    cb?: (error: string, rep: CreateDBCustomClusterResponse) => void
  ): Promise<CreateDBCustomClusterResponse> {
    return this.request("CreateDBCustomCluster", req, cb)
  }

  /**
   * 该接口（DeleteDBCustomDisasterRecoverGroups）用于删除 DB Custom 置放群组。
   */
  async DeleteDBCustomDisasterRecoverGroups(
    req: DeleteDBCustomDisasterRecoverGroupsRequest,
    cb?: (error: string, rep: DeleteDBCustomDisasterRecoverGroupsResponse) => void
  ): Promise<DeleteDBCustomDisasterRecoverGroupsResponse> {
    return this.request("DeleteDBCustomDisasterRecoverGroups", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomClusterAttributes）用于修改 DB Custom 集群的属性。
   */
  async ModifyDBCustomClusterAttributes(
    req: ModifyDBCustomClusterAttributesRequest,
    cb?: (error: string, rep: ModifyDBCustomClusterAttributesResponse) => void
  ): Promise<ModifyDBCustomClusterAttributesResponse> {
    return this.request("ModifyDBCustomClusterAttributes", req, cb)
  }

  /**
   * 本接口用于查询独享集群实例列表
   */
  async DescribeInstanceList(
    req: DescribeInstanceListRequest,
    cb?: (error: string, rep: DescribeInstanceListResponse) => void
  ): Promise<DescribeInstanceListResponse> {
    return this.request("DescribeInstanceList", req, cb)
  }

  /**
   * 该接口（DeleteDBCustomNodesDisasterRecoverGroup）用于移除 DB Custom 节点的置放群组。
   */
  async DeleteDBCustomNodesDisasterRecoverGroup(
    req: DeleteDBCustomNodesDisasterRecoverGroupRequest,
    cb?: (error: string, rep: DeleteDBCustomNodesDisasterRecoverGroupResponse) => void
  ): Promise<DeleteDBCustomNodesDisasterRecoverGroupResponse> {
    return this.request("DeleteDBCustomNodesDisasterRecoverGroup", req, cb)
  }

  /**
   * 该接口（RebootDBCustomNodes）用于重启 DB Custom 节点。
   */
  async RebootDBCustomNodes(
    req: RebootDBCustomNodesRequest,
    cb?: (error: string, rep: RebootDBCustomNodesResponse) => void
  ): Promise<RebootDBCustomNodesResponse> {
    return this.request("RebootDBCustomNodes", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomAddons）用于查询 DB Custom 支持的组件列表。
   */
  async DescribeDBCustomAddons(
    req?: DescribeDBCustomAddonsRequest,
    cb?: (error: string, rep: DescribeDBCustomAddonsResponse) => void
  ): Promise<DescribeDBCustomAddonsResponse> {
    return this.request("DescribeDBCustomAddons", req, cb)
  }

  /**
   * 该接口（RemoveNodesFromDBCustomCluster）用于从 DB Custom 集群移出节点。
   */
  async RemoveNodesFromDBCustomCluster(
    req: RemoveNodesFromDBCustomClusterRequest,
    cb?: (error: string, rep: RemoveNodesFromDBCustomClusterResponse) => void
  ): Promise<RemoveNodesFromDBCustomClusterResponse> {
    return this.request("RemoveNodesFromDBCustomCluster", req, cb)
  }

  /**
     * 该接口（ModifyDBCustomNodeType）用于修改 DB Custom 节点配置。
修改节点配置过程中会重启节点。
     */
  async ModifyDBCustomNodeType(
    req: ModifyDBCustomNodeTypeRequest,
    cb?: (error: string, rep: ModifyDBCustomNodeTypeResponse) => void
  ): Promise<ModifyDBCustomNodeTypeResponse> {
    return this.request("ModifyDBCustomNodeType", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomDisasterRecoverGroupTags）用于修改 DB Custom 置放群组绑定的标签。
   */
  async ModifyDBCustomDisasterRecoverGroupTags(
    req: ModifyDBCustomDisasterRecoverGroupTagsRequest,
    cb?: (error: string, rep: ModifyDBCustomDisasterRecoverGroupTagsResponse) => void
  ): Promise<ModifyDBCustomDisasterRecoverGroupTagsResponse> {
    return this.request("ModifyDBCustomDisasterRecoverGroupTags", req, cb)
  }

  /**
   * 该接口（ResizeDBCustomNodeDisk）用于调整 DB Custom 节点磁盘容量。
   */
  async ResizeDBCustomNodeDisk(
    req: ResizeDBCustomNodeDiskRequest,
    cb?: (error: string, rep: ResizeDBCustomNodeDiskResponse) => void
  ): Promise<ResizeDBCustomNodeDiskResponse> {
    return this.request("ResizeDBCustomNodeDisk", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterNodeConfig）用于查询 DB Custom 集群内节点的配置信息。
   */
  async DescribeDBCustomClusterNodeConfig(
    req: DescribeDBCustomClusterNodeConfigRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterNodeConfigResponse) => void
  ): Promise<DescribeDBCustomClusterNodeConfigResponse> {
    return this.request("DescribeDBCustomClusterNodeConfig", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomDisasterRecoverGroupAttribute）用于修改 DB Custom 置放群组的属性。
   */
  async ModifyDBCustomDisasterRecoverGroupAttribute(
    req: ModifyDBCustomDisasterRecoverGroupAttributeRequest,
    cb?: (error: string, rep: ModifyDBCustomDisasterRecoverGroupAttributeResponse) => void
  ): Promise<ModifyDBCustomDisasterRecoverGroupAttributeResponse> {
    return this.request("ModifyDBCustomDisasterRecoverGroupAttribute", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterKubeconfig）用于查询 DB Custom 集群 Kubeconfig。
   */
  async DescribeDBCustomClusterKubeconfig(
    req: DescribeDBCustomClusterKubeconfigRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterKubeconfigResponse) => void
  ): Promise<DescribeDBCustomClusterKubeconfigResponse> {
    return this.request("DescribeDBCustomClusterKubeconfig", req, cb)
  }

  /**
   * 该接口（ResetDBCustomNode）用于重装 DB Custom 节点的操作系统。
   */
  async ResetDBCustomNode(
    req: ResetDBCustomNodeRequest,
    cb?: (error: string, rep: ResetDBCustomNodeResponse) => void
  ): Promise<ResetDBCustomNodeResponse> {
    return this.request("ResetDBCustomNode", req, cb)
  }

  /**
   * 本接口用于查询主机列表
   */
  async DescribeHostList(
    req: DescribeHostListRequest,
    cb?: (error: string, rep: DescribeHostListResponse) => void
  ): Promise<DescribeHostListResponse> {
    return this.request("DescribeHostList", req, cb)
  }

  /**
   * 该接口(DescribeDBCustomZones) 用于查询指定地域的 DB Custom 可用区列表。
   */
  async DescribeDBCustomZones(
    req?: DescribeDBCustomZonesRequest,
    cb?: (error: string, rep: DescribeDBCustomZonesResponse) => void
  ): Promise<DescribeDBCustomZonesResponse> {
    return this.request("DescribeDBCustomZones", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterNodeResources）用于查询 DB Custom 集群内节点的资源信息。
   */
  async DescribeDBCustomClusterNodeResources(
    req: DescribeDBCustomClusterNodeResourcesRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterNodeResourcesResponse) => void
  ): Promise<DescribeDBCustomClusterNodeResourcesResponse> {
    return this.request("DescribeDBCustomClusterNodeResources", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusterAddons）用于查询 DB Custom 集群的组件列表
   */
  async DescribeDBCustomClusterAddons(
    req: DescribeDBCustomClusterAddonsRequest,
    cb?: (error: string, rep: DescribeDBCustomClusterAddonsResponse) => void
  ): Promise<DescribeDBCustomClusterAddonsResponse> {
    return this.request("DescribeDBCustomClusterAddons", req, cb)
  }

  /**
   * 该接口（CreateDBCustomDisasterRecoverGroup）用于创建 DB Custom 置放群组。
   */
  async CreateDBCustomDisasterRecoverGroup(
    req: CreateDBCustomDisasterRecoverGroupRequest,
    cb?: (error: string, rep: CreateDBCustomDisasterRecoverGroupResponse) => void
  ): Promise<CreateDBCustomDisasterRecoverGroupResponse> {
    return this.request("CreateDBCustomDisasterRecoverGroup", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomClusterNodeConfig）用于修改 DB Custom 集群中节点的配置。
   */
  async ModifyDBCustomClusterNodeConfig(
    req: ModifyDBCustomClusterNodeConfigRequest,
    cb?: (error: string, rep: ModifyDBCustomClusterNodeConfigResponse) => void
  ): Promise<ModifyDBCustomClusterNodeConfigResponse> {
    return this.request("ModifyDBCustomClusterNodeConfig", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomDisasterRecoverGroupQuota）用于查询 DB Custom 置放群组配额。
   */
  async DescribeDBCustomDisasterRecoverGroupQuota(
    req?: DescribeDBCustomDisasterRecoverGroupQuotaRequest,
    cb?: (error: string, rep: DescribeDBCustomDisasterRecoverGroupQuotaResponse) => void
  ): Promise<DescribeDBCustomDisasterRecoverGroupQuotaResponse> {
    return this.request("DescribeDBCustomDisasterRecoverGroupQuota", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomTaskStatus）用于查询 DB Custom 任务的状态。
   */
  async DescribeDBCustomTaskStatus(
    req: DescribeDBCustomTaskStatusRequest,
    cb?: (error: string, rep: DescribeDBCustomTaskStatusResponse) => void
  ): Promise<DescribeDBCustomTaskStatusResponse> {
    return this.request("DescribeDBCustomTaskStatus", req, cb)
  }

  /**
   * 检查服务相关角色是否已创建
   */
  async CheckRoleAuthorized(
    req: CheckRoleAuthorizedRequest,
    cb?: (error: string, rep: CheckRoleAuthorizedResponse) => void
  ): Promise<CheckRoleAuthorizedResponse> {
    return this.request("CheckRoleAuthorized", req, cb)
  }

  /**
   * 该接口（ModifyDBCustomNodeTags）用于修改 DB Custom 节点绑定的标签。
   */
  async ModifyDBCustomNodeTags(
    req: ModifyDBCustomNodeTagsRequest,
    cb?: (error: string, rep: ModifyDBCustomNodeTagsResponse) => void
  ): Promise<ModifyDBCustomNodeTagsResponse> {
    return this.request("ModifyDBCustomNodeTags", req, cb)
  }

  /**
   * 该接口（StartDBCustomNodes）用于开机 DB Custom 节点。
   */
  async StartDBCustomNodes(
    req: StartDBCustomNodesRequest,
    cb?: (error: string, rep: StartDBCustomNodesResponse) => void
  ): Promise<StartDBCustomNodesResponse> {
    return this.request("StartDBCustomNodes", req, cb)
  }

  /**
   * 该接口（DescribeDBCustomClusters）为 DB Custom 集群列表查询接口。
   */
  async DescribeDBCustomClusters(
    req: DescribeDBCustomClustersRequest,
    cb?: (error: string, rep: DescribeDBCustomClustersResponse) => void
  ): Promise<DescribeDBCustomClustersResponse> {
    return this.request("DescribeDBCustomClusters", req, cb)
  }
}
