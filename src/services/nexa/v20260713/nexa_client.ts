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
  DescribeWideTableEngineResponse,
  ReleaseIsolatedInstancesResponse,
  InstanceListItem,
  DescribeSpecsResponse,
  ConnectionEndpoint,
  AccountInfo,
  SaleRegionInfo,
  IsolateInstancesResponse,
  CreateInstancesRequest,
  DescribeVersionsRequest,
  SearchSpec,
  SaleZoneInfo,
  CreateInstanceAccountRequest,
  DestroyInstancesRequest,
  AnalysisSpec,
  DescribeInstanceEnginesResponse,
  DescribeSpecsRequest,
  DescribeSaleInfoRequest,
  DescribeInstanceNTSResponse,
  DescribeWideTableEngineRequest,
  ModifyInstanceAccountPasswordRequest,
  DescribeInstanceEnginesRequest,
  DescribeInstancesResponse,
  DescribeInstanceAccountsRequest,
  DescribeInstanceDetailResponse,
  DescribeInstanceDetailRequest,
  DescribeInstancesRequest,
  ReleaseIsolatedInstancesRequest,
  DescribeInstanceNTSRequest,
  DestroyInstancesResponse,
  CreateInstanceAccountResponse,
  NTSSpec,
  DescribeInstanceConnectionResponse,
  DescribeSaleInfoResponse,
  EngineConfig,
  AiEngineSpec,
  WideTableNodeInfo,
  DescribeInstanceAccountsResponse,
  IsolateInstancesRequest,
  VersionInfo,
  CreateInstancesResponse,
  WideTableSpec,
  DescribeVersionsResponse,
  DescribeInstanceConnectionRequest,
  ModifyInstanceAccountPasswordResponse,
  SpecItem,
} from "./nexa_models"

/**
 * nexa client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("nexa.tencentcloudapi.com", "2026-07-13", clientConfig)
  }

  /**
   * <p>查询当前可供购买和使用的内核版本列表。仅返回已开放使用且属于本产品的版本，新录入的版本排在前面</p>
   */
  async DescribeVersions(
    req?: DescribeVersionsRequest,
    cb?: (error: string, rep: DescribeVersionsResponse) => void
  ): Promise<DescribeVersionsResponse> {
    return this.request("DescribeVersions", req, cb)
  }

  /**
   * <p>查询指定实例下的数据库账号列表。不返回引擎内置账号（root、nexa）；支持按账号名精确筛选与分页，账号信息实时来自引擎</p>
   */
  async DescribeInstanceAccounts(
    req: DescribeInstanceAccountsRequest,
    cb?: (error: string, rep: DescribeInstanceAccountsResponse) => void
  ): Promise<DescribeInstanceAccountsResponse> {
    return this.request("DescribeInstanceAccounts", req, cb)
  }

  /**
   * <p>查询实例的 NTS 数据同步传输服务状态与规格。NTS 由 ntsmaster（固定 2 节点）与 nts 两个组件组成，两者共用一份 CPU/内存规格；未开启时 Status 为 disabled，规格与节点数均为 0</p>
   */
  async DescribeInstanceNTS(
    req: DescribeInstanceNTSRequest,
    cb?: (error: string, rep: DescribeInstanceNTSResponse) => void
  ): Promise<DescribeInstanceNTSResponse> {
    return this.request("DescribeInstanceNTS", req, cb)
  }

  /**
   * <p>修改指定实例下某个数据库账号的密码，修改后旧密码立即失效。内置 root 账号不允许通过本接口改密；账号不存在时返回 ResourceNotFound.Account</p>
   */
  async ModifyInstanceAccountPassword(
    req: ModifyInstanceAccountPasswordRequest,
    cb?: (error: string, rep: ModifyInstanceAccountPasswordResponse) => void
  ): Promise<ModifyInstanceAccountPasswordResponse> {
    return this.request("ModifyInstanceAccountPassword", req, cb)
  }

  /**
   * <p>在指定实例上创建数据库账号。账号在实例当前运行的数据面节点上执行创建，创建成功后自动授予全局全部权限（GRANT ALL PRIVILEGES ON *.*.*）；实例未运行到可连接状态或节点不可达时创建失败；同名同可登录主机（Host）的账号已存在时返回 InvalidParameterValue.AccountExists</p>
   */
  async CreateInstanceAccount(
    req: CreateInstanceAccountRequest,
    cb?: (error: string, rep: CreateInstanceAccountResponse) => void
  ): Promise<CreateInstanceAccountResponse> {
    return this.request("CreateInstanceAccount", req, cb)
  }

  /**
   * <p>隔离实例（批量）。把运行中的实例置为 isolated，隔离后实例不可访问但资源保留，可调用 ReleaseIsolatedInstances 解隔离。按状态 running 做条件更新：更新成功计入 SuccessInstanceIds；实例不存在、状态不是 running 或数据库报错均计入 FailedInstanceIds</p>
   */
  async IsolateInstances(
    req: IsolateInstancesRequest,
    cb?: (error: string, rep: IsolateInstancesResponse) => void
  ): Promise<IsolateInstancesResponse> {
    return this.request("IsolateInstances", req, cb)
  }

  /**
   * <p>查询当前支持售卖的地域和可用区信息，包括每个可用区支持的磁盘类型</p>
   */
  async DescribeSaleInfo(
    req?: DescribeSaleInfoRequest,
    cb?: (error: string, rep: DescribeSaleInfoResponse) => void
  ): Promise<DescribeSaleInfoResponse> {
    return this.request("DescribeSaleInfo", req, cb)
  }

  /**
   * <p>查询指定实例已启用的引擎配置，包括规格、节点数、内核版本、访问地址和创建时间。未启用的引擎不返回；宽表引擎未建成（creating 等中间态）时不返回</p>
   */
  async DescribeInstanceEngines(
    req: DescribeInstanceEnginesRequest,
    cb?: (error: string, rep: DescribeInstanceEnginesResponse) => void
  ): Promise<DescribeInstanceEnginesResponse> {
    return this.request("DescribeInstanceEngines", req, cb)
  }

  /**
   * <p>在指定地域与可用区下新开一套 Nexa 实例，异步执行：调用成功后立即返回实例ID列表与流程ID，实例状态置为 creating，资源创建、组件部署与初始化由后台流程完成，可调用 DescribeInstances 或 DescribeInstanceDetail 按 InstanceId 轮询直至 running。支持在创建时一并开通搜索引擎、分析引擎、宽表引擎、NTS 传输服务与 AI 计算引擎，并可启用 GooseFS 缓存加速。地域与可用区需为已开放售卖的组合（见 DescribeSaleInfo），Cpu 与 Memory 需命中 DescribeSpecs 返回的售卖档位。当前版本一次请求只创建一个实例。</p>
   */
  async CreateInstances(
    req: CreateInstancesRequest,
    cb?: (error: string, rep: CreateInstancesResponse) => void
  ): Promise<CreateInstancesResponse> {
    return this.request("CreateInstances", req, cb)
  }

  /**
   * <p>查询指定引擎在购买页可选的售卖规格，包括 CPU、内存、磁盘范围和节点数范围。宽表引擎（Engine=WideTable）的档位由上游 TDSQL-B 提供，查询依赖上游服务可用；其余引擎的档位由 Nexa 维护</p>
   */
  async DescribeSpecs(
    req: DescribeSpecsRequest,
    cb?: (error: string, rep: DescribeSpecsResponse) => void
  ): Promise<DescribeSpecsResponse> {
    return this.request("DescribeSpecs", req, cb)
  }

  /**
   * <p>销毁实例（批量）。对每个实例启动一个独立的异步销毁流程，流程内部调用云巢执行真实删除；调用成功即返回，实例状态随后收敛为 destroying → destroyed。销毁不可逆，数据按产品规则保留。当前实现注意：不存在的实例会被静默跳过且不报错，若没有任何实例启动销毁流程则返回空 FlowId；不校验实例当前状态，creating 中的实例也可发起销毁；批量时对实例ID排序去重后逐个启动，FlowId 为第一个实际启动成功的销毁流程ID，各实例进度请按 InstanceId 查询</p>
   */
  async DestroyInstances(
    req: DestroyInstancesRequest,
    cb?: (error: string, rep: DestroyInstancesResponse) => void
  ): Promise<DestroyInstancesResponse> {
    return this.request("DestroyInstances", req, cb)
  }

  /**
   * <p>查询实例所带宽表引擎的详情，包括集群实例ID、连接地址、状态、规格与逐节点磁盘明细。宽表引擎由 Nexa 代持创建外部 TDSQL-B 集群，未启用或未建成时返回 Enabled=false 且其余字段为空值；上游 TDSQL-B 不可达时不报错，返回 UpstreamUnreachable=true，上游来源的字段为零值，本地字段仍可用</p>
   */
  async DescribeWideTableEngine(
    req: DescribeWideTableEngineRequest,
    cb?: (error: string, rep: DescribeWideTableEngineResponse) => void
  ): Promise<DescribeWideTableEngineResponse> {
    return this.request("DescribeWideTableEngine", req, cb)
  }

  /**
   * <p>查询当前账号（按 AppId 隔离）下的实例列表，支持按实例ID、实例名称、状态筛选，并支持分页与排序；不传 Status 时默认排除已销毁（destroyed）的实例。</p>
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * <p>查询单个实例的详细信息，包括基础信息、规格、网络、各引擎配置、TDE 与 GooseFS 开关、当前状态可执行的操作，以及创建/更新/到期/隔离时间</p>
   */
  async DescribeInstanceDetail(
    req: DescribeInstanceDetailRequest,
    cb?: (error: string, rep: DescribeInstanceDetailResponse) => void
  ): Promise<DescribeInstanceDetailResponse> {
    return this.request("DescribeInstanceDetail", req, cb)
  }

  /**
     * <p>查询实例各引擎的接入地址和开通状态，结果按 Nexa、Search、Analysis 和 WideTable 四个引擎分别返回。</p>
<ul>
  <li>Nexa 引擎固定返回 4 种连接方式。默认连接方式随实例创建开通，其余连接方式需调用 EnableInstanceConnection 接口开启。</li>
  <li>Search、Analysis 和 WideTable 引擎未启用或尚未建成时，对应的连接列表为空数组。</li>
</ul>
     */
  async DescribeInstanceConnection(
    req: DescribeInstanceConnectionRequest,
    cb?: (error: string, rep: DescribeInstanceConnectionResponse) => void
  ): Promise<DescribeInstanceConnectionResponse> {
    return this.request("DescribeInstanceConnection", req, cb)
  }

  /**
   * <p>解隔离实例（批量）。把已隔离（isolated）的实例恢复为 running，恢复后实例重新可访问。按状态 isolated 做条件更新：更新成功计入 SuccessInstanceIds；实例不存在、状态不是 isolated 或数据库报错均计入 FailedInstanceIds</p>
   */
  async ReleaseIsolatedInstances(
    req: ReleaseIsolatedInstancesRequest,
    cb?: (error: string, rep: ReleaseIsolatedInstancesResponse) => void
  ): Promise<ReleaseIsolatedInstancesResponse> {
    return this.request("ReleaseIsolatedInstances", req, cb)
  }
}
