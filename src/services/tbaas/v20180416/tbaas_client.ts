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
  QueryChainMakerDemoBlockTransactionResponse,
  DescribeFabricTransactionResponse,
  QueryChainMakerBlockTransactionRequest,
  GetBlockTransactionListForUserResponse,
  ApplyChainMakerBatchUserCertResponse,
  ApplyUserCertRequest,
  SrvInvokeRequest,
  GetTransactionDetailForUserResponse,
  InvokeChainMakerDemoContractRequest,
  ApplyUserCertResponse,
  GetInvokeTxRequest,
  InvokeFabricChaincodeResponse,
  SignCertCsr,
  DownloadUserCertResponse,
  InviteConsortiumMemberResponse,
  AuthData,
  InvokeResponse,
  QueryFabricChaincodeResponse,
  GetTransactionDetailForUserRequest,
  InviteExternalMemberJoinFabricChannelRequest,
  GetBlockListResponse,
  GetBlockTransactionListForUserRequest,
  TransactionItem,
  AllocateGrouptoMemberRequest,
  ExportCrossRegionLocalConfigFileRequest,
  InvokeChainMakerContractResponse,
  SrvInvokeResponse,
  GetLatestTransactionListResponse,
  QueryChainMakerTransactionResponse,
  DownloadUserCertRequest,
  GetClusterSummaryResponse,
  QueryChainMakerDemoContractResponse,
  ExportCrossRegionLocalConfigFileResponse,
  PeerSet,
  ChainMakerTransactionResult,
  GetConsortiumMemberAuthDataRequest,
  GetLatestTransactionListRequest,
  DescribeFabricBlockResponse,
  QueryChainMakerDemoContractRequest,
  QueryChainMakerDemoTransactionResponse,
  ApplyChainMakerBatchUserCertRequest,
  QueryChainMakerDemoTransactionRequest,
  InvokeRequest,
  InviteConsortiumMemberJoinFabricChannelRequest,
  InviteExternalMemberJoinFabricChannelResponse,
  DescribeFabricTransactionRequest,
  ChainMakerContractResult,
  GetClusterSummaryRequest,
  Block,
  DescribeFabricBlockRequest,
  GetBlockListRequest,
  QueryFabricChaincodeRequest,
  AllocateGrouptoMemberResponse,
  InvokeFabricChaincodeRequest,
  GetConsortiumMemberAuthDataResponse,
  GetInvokeTxResponse,
  QueryChainMakerContractResponse,
  InviteConsortiumMemberJoinFabricChannelResponse,
  InviteConsortiumMemberRequest,
  InvokeChainMakerContractRequest,
  QueryChainMakerContractRequest,
  QueryChainMakerTransactionRequest,
  QueryChainMakerDemoBlockTransactionRequest,
  Transaction,
  QueryRequest,
  QueryChainMakerBlockTransactionResponse,
  InvokeChainMakerDemoContractResponse,
  QueryResponse,
  EndorserGroup,
} from "./tbaas_models"

/**
 * tbaas client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("tbaas.tencentcloudapi.com", "2018-04-16", clientConfig)
  }

  /**
   * 通过交易ID查询长安链交易
   */
  async QueryChainMakerTransaction(
    req: QueryChainMakerTransactionRequest,
    cb?: (error: string, rep: QueryChainMakerTransactionResponse) => void
  ): Promise<QueryChainMakerTransactionResponse> {
    return this.request("QueryChainMakerTransaction", req, cb)
  }

  /**
   * 批量申请长安链用户签名证书
   */
  async ApplyChainMakerBatchUserCert(
    req: ApplyChainMakerBatchUserCertRequest,
    cb?: (error: string, rep: ApplyChainMakerBatchUserCertResponse) => void
  ): Promise<ApplyChainMakerBatchUserCertResponse> {
    return this.request("ApplyChainMakerBatchUserCert", req, cb)
  }

  /**
   * 通过交易ID查询长安链体验网络交易
   */
  async QueryChainMakerDemoTransaction(
    req: QueryChainMakerDemoTransactionRequest,
    cb?: (error: string, rep: QueryChainMakerDemoTransactionResponse) => void
  ): Promise<QueryChainMakerDemoTransactionResponse> {
    return this.request("QueryChainMakerDemoTransaction", req, cb)
  }

  /**
   * 查询长安链指定高度区块的交易
   */
  async QueryChainMakerBlockTransaction(
    req: QueryChainMakerBlockTransactionRequest,
    cb?: (error: string, rep: QueryChainMakerBlockTransactionResponse) => void
  ): Promise<QueryChainMakerBlockTransactionResponse> {
    return this.request("QueryChainMakerBlockTransaction", req, cb)
  }

  /**
   * 邀请成员加入联盟
   */
  async InviteConsortiumMember(
    req: InviteConsortiumMemberRequest,
    cb?: (error: string, rep: InviteConsortiumMemberResponse) => void
  ): Promise<InviteConsortiumMemberResponse> {
    return this.request("InviteConsortiumMember", req, cb)
  }

  /**
   * 调用长安链合约查询
   */
  async QueryChainMakerContract(
    req: QueryChainMakerContractRequest,
    cb?: (error: string, rep: QueryChainMakerContractResponse) => void
  ): Promise<QueryChainMakerContractResponse> {
    return this.request("QueryChainMakerContract", req, cb)
  }

  /**
   * 查询长安链体验网络指定高度区块的交易
   */
  async QueryChainMakerDemoBlockTransaction(
    req: QueryChainMakerDemoBlockTransactionRequest,
    cb?: (error: string, rep: QueryChainMakerDemoBlockTransactionResponse) => void
  ): Promise<QueryChainMakerDemoBlockTransactionResponse> {
    return this.request("QueryChainMakerDemoBlockTransaction", req, cb)
  }

  /**
   * trustsql服务统一接口
   */
  async SrvInvoke(
    req: SrvInvokeRequest,
    cb?: (error: string, rep: SrvInvokeResponse) => void
  ): Promise<SrvInvokeResponse> {
    return this.request("SrvInvoke", req, cb)
  }

  /**
   * 获取Fabric某区块的详细信息
   */
  async DescribeFabricBlock(
    req: DescribeFabricBlockRequest,
    cb?: (error: string, rep: DescribeFabricBlockResponse) => void
  ): Promise<DescribeFabricBlockResponse> {
    return this.request("DescribeFabricBlock", req, cb)
  }

  /**
   * 新增交易
   */
  async Invoke(
    req: InvokeRequest,
    cb?: (error: string, rep: InvokeResponse) => void
  ): Promise<InvokeResponse> {
    return this.request("Invoke", req, cb)
  }

  /**
   * 获取区块链网络概要
   */
  async GetClusterSummary(
    req: GetClusterSummaryRequest,
    cb?: (error: string, rep: GetClusterSummaryResponse) => void
  ): Promise<GetClusterSummaryResponse> {
    return this.request("GetClusterSummary", req, cb)
  }

  /**
   * 为联盟成员分配组织
   */
  async AllocateGrouptoMember(
    req: AllocateGrouptoMemberRequest,
    cb?: (error: string, rep: AllocateGrouptoMemberResponse) => void
  ): Promise<AllocateGrouptoMemberResponse> {
    return this.request("AllocateGrouptoMember", req, cb)
  }

  /**
   * 获取fabric最新交易列表
   */
  async GetLatestTransactionList(
    req: GetLatestTransactionListRequest,
    cb?: (error: string, rep: GetLatestTransactionListResponse) => void
  ): Promise<GetLatestTransactionListResponse> {
    return this.request("GetLatestTransactionList", req, cb)
  }

  /**
   * 下载用户证书
   */
  async DownloadUserCert(
    req: DownloadUserCertRequest,
    cb?: (error: string, rep: DownloadUserCertResponse) => void
  ): Promise<DownloadUserCertResponse> {
    return this.request("DownloadUserCert", req, cb)
  }

  /**
   * 申请用户证书
   */
  async ApplyUserCert(
    req: ApplyUserCertRequest,
    cb?: (error: string, rep: ApplyUserCertResponse) => void
  ): Promise<ApplyUserCertResponse> {
    return this.request("ApplyUserCert", req, cb)
  }

  /**
   * 调用长安链合约执行交易
   */
  async InvokeChainMakerContract(
    req: InvokeChainMakerContractRequest,
    cb?: (error: string, rep: InvokeChainMakerContractResponse) => void
  ): Promise<InvokeChainMakerContractResponse> {
    return this.request("InvokeChainMakerContract", req, cb)
  }

  /**
   * Invoke异步调用结果查询
   */
  async GetInvokeTx(
    req: GetInvokeTxRequest,
    cb?: (error: string, rep: GetInvokeTxResponse) => void
  ): Promise<GetInvokeTxResponse> {
    return this.request("GetInvokeTx", req, cb)
  }

  /**
   * 获取成员认证信息
   */
  async GetConsortiumMemberAuthData(
    req: GetConsortiumMemberAuthDataRequest,
    cb?: (error: string, rep: GetConsortiumMemberAuthDataResponse) => void
  ): Promise<GetConsortiumMemberAuthDataResponse> {
    return this.request("GetConsortiumMemberAuthData", req, cb)
  }

  /**
   * 导出跨域互联本地配置文件
   */
  async ExportCrossRegionLocalConfigFile(
    req: ExportCrossRegionLocalConfigFileRequest,
    cb?: (error: string, rep: ExportCrossRegionLocalConfigFileResponse) => void
  ): Promise<ExportCrossRegionLocalConfigFileResponse> {
    return this.request("ExportCrossRegionLocalConfigFile", req, cb)
  }

  /**
   * 调用长安链体验网络合约查询
   */
  async QueryChainMakerDemoContract(
    req: QueryChainMakerDemoContractRequest,
    cb?: (error: string, rep: QueryChainMakerDemoContractResponse) => void
  ): Promise<QueryChainMakerDemoContractResponse> {
    return this.request("QueryChainMakerDemoContract", req, cb)
  }

  /**
   * 获取交易的详情
   */
  async GetTransactionDetailForUser(
    req: GetTransactionDetailForUserRequest,
    cb?: (error: string, rep: GetTransactionDetailForUserResponse) => void
  ): Promise<GetTransactionDetailForUserResponse> {
    return this.request("GetTransactionDetailForUser", req, cb)
  }

  /**
   * 调用Fabric用户合约查询
   */
  async QueryFabricChaincode(
    req: QueryFabricChaincodeRequest,
    cb?: (error: string, rep: QueryFabricChaincodeResponse) => void
  ): Promise<QueryFabricChaincodeResponse> {
    return this.request("QueryFabricChaincode", req, cb)
  }

  /**
   * 邀请外部成员加入Fabric通道
   */
  async InviteExternalMemberJoinFabricChannel(
    req: InviteExternalMemberJoinFabricChannelRequest,
    cb?: (error: string, rep: InviteExternalMemberJoinFabricChannelResponse) => void
  ): Promise<InviteExternalMemberJoinFabricChannelResponse> {
    return this.request("InviteExternalMemberJoinFabricChannel", req, cb)
  }

  /**
   * 邀请联盟成员加入Fabric通道
   */
  async InviteConsortiumMemberJoinFabricChannel(
    req: InviteConsortiumMemberJoinFabricChannelRequest,
    cb?: (error: string, rep: InviteConsortiumMemberJoinFabricChannelResponse) => void
  ): Promise<InviteConsortiumMemberJoinFabricChannelResponse> {
    return this.request("InviteConsortiumMemberJoinFabricChannel", req, cb)
  }

  /**
   * 获取Fabric交易的详细信息
   */
  async DescribeFabricTransaction(
    req: DescribeFabricTransactionRequest,
    cb?: (error: string, rep: DescribeFabricTransactionResponse) => void
  ): Promise<DescribeFabricTransactionResponse> {
    return this.request("DescribeFabricTransaction", req, cb)
  }

  /**
   * 调用长安链体验网络合约执行交易
   */
  async InvokeChainMakerDemoContract(
    req: InvokeChainMakerDemoContractRequest,
    cb?: (error: string, rep: InvokeChainMakerDemoContractResponse) => void
  ): Promise<InvokeChainMakerDemoContractResponse> {
    return this.request("InvokeChainMakerDemoContract", req, cb)
  }

  /**
   * 获取区块内交易列表
   */
  async GetBlockTransactionListForUser(
    req: GetBlockTransactionListForUserRequest,
    cb?: (error: string, rep: GetBlockTransactionListForUserResponse) => void
  ): Promise<GetBlockTransactionListForUserResponse> {
    return this.request("GetBlockTransactionListForUser", req, cb)
  }

  /**
   * 查看当前网络下的所有区块列表，分页展示
   */
  async GetBlockList(
    req: GetBlockListRequest,
    cb?: (error: string, rep: GetBlockListResponse) => void
  ): Promise<GetBlockListResponse> {
    return this.request("GetBlockList", req, cb)
  }

  /**
   * 调用Fabric用户合约执行交易
   */
  async InvokeFabricChaincode(
    req: InvokeFabricChaincodeRequest,
    cb?: (error: string, rep: InvokeFabricChaincodeResponse) => void
  ): Promise<InvokeFabricChaincodeResponse> {
    return this.request("InvokeFabricChaincode", req, cb)
  }

  /**
   * 查询交易
   */
  async Query(
    req: QueryRequest,
    cb?: (error: string, rep: QueryResponse) => void
  ): Promise<QueryResponse> {
    return this.request("Query", req, cb)
  }
}
