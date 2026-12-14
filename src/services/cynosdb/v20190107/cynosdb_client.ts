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
  OfflineLibraDBClusterRequest,
  DeleteClusterSaveBackupResponse,
  ModifyLibraDBClusterDataSourceResponse,
  UpgradeProxyVersionResponse,
  DescribeInstanceCLSLogDeliveryResponse,
  LibraInstanceSet,
  ModifyMaintainPeriodConfigRequest,
  DescribeZonesRequest,
  BizTaskModifyInstanceParam,
  ModifyClusterReadOnlyResponse,
  ModifyClusterStorageRequest,
  DescribeVaultBackupClusterInfo,
  DescribeResourcePackageDetailResponse,
  ModifyLibraDBClusterDataSourceRequest,
  UpgradeInstanceRequest,
  SearchClusterTablesRequest,
  DescribeMaintainPeriodRequest,
  AccountParam,
  ModifyBackupDownloadRestrictionResponse,
  UpgradeClusterVersionResponse,
  WillDeleteItem,
  TransferClusterZoneResponse,
  DescribeClusterDatabaseTablesRequest,
  ModifyClusterBinlogRedoLogAutoCopyVaultRequest,
  DescribeClusterParamsResponse,
  RefundResourcePackageResponse,
  ModifyInstanceNameResponse,
  DescribeParamTemplatesRequest,
  DescribeBackupOverviewRequest,
  DescribeAuditInstanceListResponse,
  DescribeVaultBackupClusterInfoResponse,
  DescribeSlaveZonesResponse,
  DescribeProxiesResponse,
  DescribeInstanceServerlessQuotaRequest,
  DescribeLibraDBClustersResponse,
  InquirePriceMultiSpecRequest,
  RollbackRoGroupInfo,
  CreateClustersResponse,
  ProxyConfigInfo,
  CynosdbInstanceGrp,
  ModifyInstanceParamRequest,
  ModifyInstanceUpgradeLimitDaysResponse,
  CreateLibraDBClustersResponse,
  DatabaseTables,
  UserHostPrivilege,
  StopCLSDeliveryRequest,
  OpenWanRequest,
  ExportResourcePackageDeductDetailsResponse,
  DescribeClustersRequest,
  DescribeSQLExecutionPlanRequest,
  OpenReadOnlyInstanceExclusiveAccessResponse,
  SearchClusterDatabasesResponse,
  CreateParamTemplateRequest,
  DescribeBackupDownloadUserRestrictionRequest,
  BackupRegionAndIds,
  SearchClusterTablesResponse,
  DescribeClusterDetailRequest,
  RestartLibraDBInstanceRequest,
  CopyBackupToVaultResponse,
  ModifyResourcePackageNameRequest,
  UpgradeProxy,
  DescribeClusterPeriodScalePolicyResponse,
  OpenAIOptimizerRequest,
  ModifyBackupNameResponse,
  BackupFileInfo,
  UpgradeProxyRequest,
  DescribeClusterDetailDatabasesRequest,
  DescribeBinlogDownloadUrlResponse,
  DescribeLibraDBInstanceSpecsResponse,
  SparseBackupConfig,
  SwitchClusterVpcRequest,
  CloseProxyRequest,
  CloseSSLRequest,
  CynosdbInstance,
  DescribeClusterPasswordComplexityResponse,
  DescribeAuditRuleWithInstanceIdsRequest,
  DescribeClusterDatabasesResponse,
  ModifyLibraDBClusterNameRequest,
  ResetLibraDBClusterAccountPasswordResponse,
  ModifyInstanceData,
  DescribeInstanceParamsRequest,
  ModifyBinlogSaveDaysRequest,
  ProxySpec,
  AddInstancesResponse,
  DescribeSaveBackupClustersResponse,
  BackupLimitClusterRestriction,
  SlowQueriesItem,
  MonthDay,
  ModifyLibraDBClusterAccountHostResponse,
  DescribeIntegrateTaskRequest,
  DescribeBinlogListByVaultRequest,
  PolicyRule,
  ProxyGroupInfo,
  AssociateSecurityGroupsResponse,
  CreateProxyEndPointRequest,
  ModifyBackupDownloadUserRestrictionResponse,
  AddLibraDBInstancesResponse,
  AuditRuleTemplateInfo,
  DescribeParamTemplateDetailRequest,
  OpenReadOnlyInstanceExclusiveAccessRequest,
  AIOptimizerTaskData,
  DescribeRedoLogListByVaultItem,
  StartCLSDeliveryResponse,
  ParamItemInfo,
  UpgradeProxyResponse,
  DescribeClusterReadOnlyResponse,
  DescribeInstanceSpecsRequest,
  ModifyMaintainPeriodConfigResponse,
  ModifyClusterPeriodScalePolicyResponse,
  DescribeProxyNodesResponse,
  CreateIntegrateClusterRequest,
  ProxyNodeInfo,
  DescribeZonesResponse,
  GrantAccountPrivilegesRequest,
  ModifyParamTemplateRequest,
  OpenAuditServiceResponse,
  SnapshotBackupConfig,
  DescribeChangedParamsAfterUpgradeResponse,
  ModifyServerlessStrategyResponse,
  ProxyGroupRwInfo,
  ClusterServerlessQuotaConfig,
  DescribeAuditLogsRequest,
  InquirePriceCreateResponse,
  DescribeClusterReadOnlyRequest,
  DescribeIntegrateTaskResponse,
  CreateLibraDBClustersRequest,
  CreateClustersRequest,
  DescribeLibraDBInstanceSpecsRequest,
  DescribeClusterParamLogsRequest,
  CloseProxyResponse,
  DescribeResourcePackageSaleSpecRequest,
  UnbindClusterResourcePackagesResponse,
  DownloadLibraDBClusterListResponse,
  RollBackClusterResponse,
  OpenSSLRequest,
  DescribeVaultsRequest,
  CheckTransferClusterZoneResponse,
  DescribeClusterInstanceGrpsResponse,
  ModifyBackupConfigResponse,
  ModifyClusterDatabaseRequest,
  MigrateObject,
  DescribeResourcePackageDetailRequest,
  ClusterPeriodScalePolicy,
  InstanceCLSDeliveryInfo,
  InquirePriceMultiSpecResponse,
  DescribeRedoLogsRequest,
  LibraDBClusterSrcInfo,
  DescribeLibraDBInstanceDetailRequest,
  DescribeLibraDBClusterAccountAllPrivilegesRequest,
  DisassociateSecurityGroupsRequest,
  ModifyBackupNameRequest,
  ModifyLibraDBClusterAccountPrivilegeResponse,
  AuditRuleFilters,
  SparseBackupConfigRsp,
  DescribeClusterParamsRequest,
  DescribeVaultsItem,
  ModifyAccountHostResponse,
  DescribeAccountAllGrantPrivilegesRequest,
  DeleteCLSDeliveryRequest,
  DescribeLibraDBClusterAccountPrivilegesRequest,
  ProxyEndPointConfigInfo,
  CreateCLSDeliveryResponse,
  DescribeServerlessInstanceSpecsResponse,
  ManualBackupData,
  DescribeBinlogsRequest,
  DescribeSSLStatusResponse,
  InstanceAuditLogFilter,
  CancelClusterServerlessScalePlanRequest,
  ModifyLibraDBClusterReplicationObjectResponse,
  UpgradeProxyVersionRequest,
  SlaveZoneStockInfo,
  ModifyProxyRwSplitRequest,
  DescribeResourcePackageListResponse,
  DescribeLibraDBInstanceDetailResponse,
  DescribeInstanceSpecsByOperationTypeResponse,
  ObjectTask,
  ModifyAuditRuleTemplatesRequest,
  CreateClustersData,
  SaveBackupClusterInfo,
  DescribeProxiesRequest,
  ModifySnapBackupCrossRegionConfigRequest,
  ForwardInstanceInfo,
  ModifyParamItem,
  AssociateSecurityGroupsRequest,
  ParamTemplateListInfo,
  CloseProxyEndPointRequest,
  LibraDBInstanceInitInfo,
  DescribeBinlogsResponse,
  OpenAIOptimizerResponse,
  AuditInstanceInfo,
  AddClusterSlaveZoneResponse,
  DescribeProxySpecsResponse,
  BindClusterResourcePackagesRequest,
  IsolateInstanceResponse,
  ProxyEndPointItem,
  CopyClusterPasswordComplexityResponse,
  DescribeClusterTransparentEncryptInfoRequest,
  DescribeClusterLevelsRequest,
  DeleteVaultsResponse,
  MigrateOpt,
  GoodsSpec,
  DeleteParamTemplateRequest,
  DescribeLibraDBClusterAutoMapRuleRequest,
  RevokeAccountPrivilegesResponse,
  DescribeRedoLogsResponse,
  ServerlessSpec,
  ModifyBackupDownloadRestrictionRequest,
  DescribeClusterDetailDatabasesResponse,
  CreateParamTemplateResponse,
  LogFilter,
  DescribeAccountAllGrantPrivilegesResponse,
  ModifyDbVersionData,
  DatabasePrivileges,
  DescribeLibraDBClusterTableMappingRequest,
  DescribeSupportProxyVersionRequest,
  DescribeProxySpecsRequest,
  ResumeServerlessRequest,
  DeleteAuditLogFileResponse,
  InstanceNetInfo,
  ModifyClusterDatabaseResponse,
  InstanceParamItem,
  IsolateLibraDBInstanceRequest,
  DescribeVaultsResponse,
  TransferClusterPrepayToPostpayResponse,
  DescribeDBSecurityGroupsRequest,
  RollbackData,
  UnbindClusterResourcePackagesRequest,
  ModifyBackupDownloadUserRestrictionRequest,
  DescribeInstanceParamsResponse,
  IsolateInstanceRequest,
  SwitchClusterVpcResponse,
  DescribeRedoLogListByVaultResponse,
  Tag,
  RuleTemplateInfo,
  StopCLSDeliveryResponse,
  CreateAuditLogFileResponse,
  PauseServerlessResponse,
  CertDetail,
  DescribeInstanceDetailResponse,
  ProxyZoneStockInfo,
  GrantAccountPrivilegesResponse,
  DeleteAccountsResponse,
  RenewLibraDBClustersRequest,
  DescribeClusterServerlessScalePlansResponse,
  ServerlessQuotaConfig,
  CreateResourcePackageResponse,
  ModifyBinlogConfigRequest,
  ModifyLibraDBClusterNameResponse,
  DeleteLibraDBClusterAccountsRequest,
  SetRenewFlagResponse,
  CreateClusterDatabaseResponse,
  DescribeRedoLogListByVaultRequest,
  DescribeClustersResponse,
  DescribeBackupConfigResponse,
  AutoCopyConfig,
  DescribeParamTemplatesResponse,
  ProxyConfig,
  CheckItem,
  Addr,
  AddServerlessRoInstancesRequest,
  DescribeProjectSecurityGroupsRequest,
  ServerlessZoneStockInfo,
  DbInfo,
  DescribeBackupDownloadUrlRequest,
  InstanceAuditStatus,
  CancelTaskRequest,
  CopyClusterPasswordComplexityRequest,
  DescribeClusterInstanceGroupsResponse,
  CreateLibraDBClusterAccountsResponse,
  MigrateTableItem,
  CreateProxyEndPointResponse,
  DescribeSQLExecutionPlanResponse,
  NetAddr,
  DescribeClusterStorageAutoExpandRequest,
  DescribeBackupOverviewResponse,
  ReplayInstanceAuditLogRequest,
  ModifyClusterLevelRequest,
  MigrateDBItem,
  RegionInstanceSpecInfo,
  TransferClusterPrepayToPostpayRequest,
  ModifyAccountPrivilegesResponse,
  InquirePriceCreateRequest,
  ModifyLibraDBClusterAccountDescriptionRequest,
  ModifyAuditServiceRequest,
  DescribeLibraDBClusterDetailResponse,
  CancelTaskResponse,
  DescribeProxyZoneStocksResponse,
  ModifyClusterNameResponse,
  CrossRegionBackupItem,
  ExportInstanceSlowQueriesRequest,
  RestartLibraDBInstanceResponse,
  ModifySSLRequest,
  ResumeServerlessResponse,
  DeleteBackupVaultResponse,
  DescribeBackupDownloadUserRestrictionResponse,
  SaleZone,
  InstanceSet,
  ModifySnapBackupCrossRegionConfigResponse,
  SwitchProxyVpcResponse,
  ModifyLibraDBForwardConfigResponse,
  SlaveZoneAttrItem,
  OpenWanResponse,
  DeliverSummary,
  DescribeChangedParamsAfterUpgradeRequest,
  CLSInfo,
  DeleteBackupVaultRequest,
  AutoMapRule,
  SwitchProxyVpcRequest,
  RestartInstanceResponse,
  DescribeInstanceServerlessQuotaResponse,
  DescribeBinlogSaveDaysRequest,
  DescribeClusterTransparentEncryptInfoResponse,
  ActivateInstanceResponse,
  IsolateClusterRequest,
  AddInstancesRequest,
  InstanceServerlessQuotaInfo,
  ModifyVaultResponse,
  CynosdbInstanceDetail,
  DescribeBackupDownloadRestrictionRequest,
  LibraDBClusterDetail,
  ResourcePackage,
  DescribeInstanceErrorLogsRequest,
  DescribeInstanceDetailRequest,
  Package,
  InquirePriceModifyResponse,
  DeleteAccountsRequest,
  OpenClusterTransparentEncryptRequest,
  ReloadBalanceProxyNodeRequest,
  DescribeAccountsResponse,
  RollbackTimeRange,
  CreateClusterDatabaseRequest,
  OfflineInstanceRequest,
  AuditLog,
  CreateProxyResponse,
  BizTaskModifyParamsData,
  InstanceInitInfo,
  DescribeAuditLogFilesRequest,
  OpenClusterTransparentEncryptResponse,
  ModifyBackupConfigRequest,
  DisassociateSecurityGroupsResponse,
  DescribeClusterDatabasesRequest,
  OfflineLibraDBInstanceResponse,
  RenewLibraDBClustersResponse,
  VaultInfo,
  RemoveClusterSlaveZoneRequest,
  ModifyResourcePackagesDeductionPriorityRequest,
  OfflineLibraDBInstanceRequest,
  DescribeRollbackTimeRangeRequest,
  InquirePriceRenewRequest,
  DescribeAccountPrivilegesResponse,
  DescribeLibraDBClusterAccountsRequest,
  ProxyInstanceWeight,
  CreateResourcePackageRequest,
  CloseProxyEndPointResponse,
  DescribeBackupConfigRequest,
  ExchangeInstanceInfo,
  DescribeAccountsRequest,
  DescribeVaultBackupClusterInfoRequest,
  DescribeRollbackTimeRangeResponse,
  DescribeBinlogListByVaultItem,
  BinlogRegionInfo,
  DescribeClusterServerlessScalePlansRequest,
  DescribeAuditLogFilesResponse,
  SwitchClusterZoneResponse,
  ProxyConnectionPoolInfo,
  DescribeClusterPasswordComplexityRequest,
  QueryFilter,
  CreateAccountsResponse,
  CreateProxyEndPointsRequest,
  ModifyClusterGlobalEncryptionResponse,
  CheckTransferClusterZoneRequest,
  CloseWanResponse,
  ModifyProxyRwSplitResponse,
  DescribeInstancesResponse,
  SalePackageSpec,
  Account,
  ModifyResourcePackagesDeductionPriorityResponse,
  CloseWanRequest,
  AuditLogFilter,
  TableMappingObject,
  GoodsPrice,
  ModifyResourcePackageClustersRequest,
  RuleFilters,
  DescribeFlowResponse,
  CalculateBackupSaveSecExpiresRequest,
  ExportInstanceErrorLogsRequest,
  ExplainRow,
  DescribeLibraDBDataSourceRequest,
  ActivateInstanceRequest,
  ExecutionPlanDetail,
  DescribeLibraDBClusterTableMappingResponse,
  DescribeLibraDBForwardConfigRequest,
  CynosdbErrorLogItem,
  ModifyVipVportRequest,
  ParamItem,
  InstanceAbility,
  ModifyDBInstanceSecurityGroupsResponse,
  DescribeClusterParamLogsResponse,
  DescribeClusterInstanceGrpsRequest,
  DescribeResourcesByDealNameResponse,
  CreateAccountsRequest,
  DeleteAuditRuleTemplatesRequest,
  ExportInstanceSlowQueriesResponse,
  SetInstanceServerlessQuotaRequest,
  SwitchClusterZoneRequest,
  DescribeLibraDBClusterAutoMapRuleResponse,
  Ability,
  GdnTaskInfo,
  InquirePriceModifyRequest,
  BizTaskInfo,
  SetInstanceServerlessQuotaResponse,
  RemoveClusterSlaveZoneResponse,
  RenewClustersRequest,
  OpenClusterReadOnlyInstanceGroupAccessResponse,
  AIOptimizerStatus,
  QueryParamFilter,
  NewAccount,
  ModifyParamsData,
  CreateVaultResponse,
  BindInstanceInfo,
  DescribeAuditRuleWithInstanceIdsResponse,
  SetLibraDBClusterRenewFlagResponse,
  SearchClusterDatabasesRequest,
  ModifyProxyDescResponse,
  ReplicationObject,
  CreateIntegrateClusterResponse,
  DbTable,
  ModifyClusterSlaveZoneResponse,
  RollbackToNewClusterRequest,
  BinlogItem,
  ModifyProxyDescRequest,
  ReloadBalanceProxyNodeResponse,
  CreateVaultRequest,
  CloseAuditServiceResponse,
  SparsePeriodTime,
  ModifyParamTemplateResponse,
  ActivateLibraDBClusterResponse,
  BindClusterResourcePackagesResponse,
  LogRuleTemplateInfo,
  StartCLSDeliveryRequest,
  LibraClusterSet,
  CreateProxyRequest,
  DescribeBackupListByVaultItem,
  DescribeResourcePackageSaleSpecResponse,
  OpenClusterReadOnlyInstanceGroupAccessRequest,
  ModifyClusterPeriodScalePolicyRequest,
  QuerySimpleFilter,
  DescribeResourcesByDealNameRequest,
  DescribeLibraDBClusterAccountPrivilegesResponse,
  DescribeAuditInstanceListRequest,
  DescribeInstanceSlowQueriesResponse,
  DescribeInstancesRequest,
  CopyBackupToVaultRequest,
  CloseClusterPasswordComplexityResponse,
  DescribeBackupDownloadUrlResponse,
  TradePrice,
  DescribeBinlogConfigRequest,
  IsolateLibraDBClusterRequest,
  CreateAuditRuleTemplateRequest,
  ModifyClusterLevelResponse,
  PauseServerlessRequest,
  DescribeProxyNodesRequest,
  DescribeBinlogListByVaultResponse,
  CynosdbCluster,
  DataSourceItem,
  OfflineClusterResponse,
  ClusterTaskId,
  DeleteLibraDBClusterAccountsResponse,
  ModifyClusterGlobalEncryptionRequest,
  ModifyAccountHostRequest,
  DescribeFlowRequest,
  DescribeLibraDBDataSourceResponse,
  DescribeClusterDatabaseTablesResponse,
  ModifyAccountPrivilegesRequest,
  CreateBackupRequest,
  RedoLogItem,
  CreateCLSDeliveryRequest,
  DescribeMaintainPeriodResponse,
  DescribeBackupListResponse,
  DescribeServerlessStrategyResponse,
  UpgradeAnalysisInstanceVersionInfo,
  ModifyClusterParamRequest,
  ModifyClusterReadOnlyRequest,
  OfflineInstanceResponse,
  CreateAuditLogFileRequest,
  CalculateBackupSaveSecExpiresResponse,
  ModifyClusterSlaveZoneRequest,
  DescribeInstanceErrorLogsResponse,
  Objects,
  DescribeSupportProxyVersionResponse,
  DescribeLibraDBForwardConfigResponse,
  ZoneStockInfo4Libra,
  DeleteClusterDatabaseResponse,
  CynosdbClusterDetail,
  ActivateLibraDBInstanceResponse,
  CreateProxyEndPointsResponse,
  RestartInstanceRequest,
  PackageDetail,
  BackupLimitVpcItem,
  DescribeLibraDBClusterAccountsResponse,
  CreateClusterPeriodScalePolicyResponse,
  DescribeAccountPrivilegesRequest,
  DescribeInstanceSpecsByOperationTypeRequest,
  ModifyAccountParamsResponse,
  DescribeInstanceSpecsResponse,
  ClusterServerlessScalePlan,
  OpenSSLResponse,
  ModifyAuditServiceResponse,
  DescribeClusterDetailResponse,
  DescribeInstanceSlowQueriesRequest,
  ModifyResourcePackageClustersResponse,
  BackupVolumeInfo,
  InputAccount,
  DescribeSaveBackupClustersRequest,
  DescribeLibraDBClusterAccountAllPrivilegesResponse,
  RollBackClusterRequest,
  ModifyClusterBinlogRedoLogAutoCopyVaultResponse,
  ModifyClusterNameRequest,
  InstanceAuditRule,
  DescribeLibraDBClusterDetailRequest,
  ExchangeRoGroupInfo,
  IsolateLibraDBInstanceResponse,
  DeleteClusterPeriodScalePolicyRequest,
  RefundResourcePackageRequest,
  DescribeBinlogDownloadUrlRequest,
  ModifyInstanceNameRequest,
  RollbackInstanceInfo,
  DescribeClusterPeriodScalePolicyRequest,
  ModifyLibraDBClusterAccountPrivilegeRequest,
  DescribeProxyZoneStocksRequest,
  ModifySSLResponse,
  DescribeDBSecurityGroupsResponse,
  DeleteParamTemplateResponse,
  CreateClusterPeriodScalePolicyRequest,
  DownloadLibraDBClusterListRequest,
  ClusterInstanceDetail,
  CreateBackupVaultItem,
  ClusterSlaveData,
  OldAddrInfo,
  DescribeTasksResponse,
  OpenClusterPasswordComplexityRequest,
  DescribeAuditLogsResponse,
  PackagePriority,
  DescribeInstancesWithinSameClusterRequest,
  AddLibraDBInstancesRequest,
  ModifyBinlogConfigResponse,
  ModifyAccountDescriptionResponse,
  SetRenewFlagRequest,
  DescribeServerlessInstanceSpecsRequest,
  ActivateLibraDBClusterRequest,
  ProxyGroup,
  DescribeLibraDBSlowLogsRequest,
  AddClusterSlaveZoneRequest,
  CheckCreateLibraDBInstanceRequest,
  RollbackDatabase,
  DeleteLibraDBClusterRequest,
  DescribeTasksRequest,
  ModifyClusterStorageResponse,
  ModifyInstanceUpgradeLimitDaysRequest,
  ModifyLibraDBClusterAccountHostRequest,
  CloseClusterPasswordComplexityRequest,
  DescribeClusterLevelsResponse,
  DescribeIsolatedInstancesRequest,
  ModifyAccountParamsRequest,
  ResetAccountPasswordRequest,
  CheckCreateLibraDBInstanceResponse,
  AuditLogFile,
  DescribeAuditRuleTemplatesResponse,
  DeleteClusterDatabaseRequest,
  ProxyZone,
  RoAddr,
  IntegrateCreateClusterConfig,
  DeleteBackupResponse,
  DescribeProjectSecurityGroupsResponse,
  DeleteLibraDBClusterResponse,
  ParamDetail,
  OfflineClusterRequest,
  ResetAccountPasswordResponse,
  CreateLibraDBClusterAccountsRequest,
  DescribeClusterInstanceGroupsRequest,
  OpenAuditServiceRequest,
  ModifyResourcePackageNameResponse,
  DescribeBackupListRequest,
  ModifyAccountDescriptionRequest,
  IntegrateInstanceInfo,
  SwitchClusterLogBin,
  TransferStoragePrepayToPostpayRequest,
  ModifyVaultRequest,
  ExportInstanceErrorLogsResponse,
  DescribeLibraDBClustersRequest,
  LibraDBNodeInfo,
  ParamItemDetail,
  BinlogConfigInfo,
  IsolateClusterResponse,
  RenewClustersResponse,
  ModifyLibraDBForwardConfigRequest,
  BackupConfigInfo,
  RollbackTableInfo,
  RollbackProcessInfo,
  ModifyVipVportResponse,
  ModifyDBInstanceSecurityGroupsRequest,
  CloseAuditServiceRequest,
  ModifyLibraDBClusterReplicationObjectRequest,
  ModifyClusterPasswordComplexityResponse,
  UpgradeClusterVersionRequest,
  AuditInstanceFilters,
  ParamInfo,
  TransferStoragePrepayToPostpayResponse,
  ModifyClusterParamResponse,
  SecurityGroup,
  SetLibraDBClusterRenewFlagRequest,
  ModifyClusterPasswordComplexityRequest,
  SparseBackupConfigInfo,
  BackupLimitRestriction,
  DescribeLibraDBVersionRequest,
  ModifyInstanceParamResponse,
  LibraDBVersion,
  DeleteVaultsRequest,
  TaskProgressInfo,
  ResetLibraDBClusterAccountPasswordRequest,
  TemplateParamInfo,
  CreateBackupResponse,
  DescribeLibraDBVersionResponse,
  DescribeInstancesWithinSameClusterResponse,
  CancelClusterServerlessScalePlanResponse,
  RollbackToNewClusterResponse,
  LibraDBClusterSet,
  DeleteClusterSaveBackupRequest,
  DescribeSlaveZonesRequest,
  ModifyLibraDBClusterAccountDescriptionResponse,
  ReplayInstanceAuditLogResponse,
  BillingResourceInfo,
  InstanceNameWeight,
  DescribeBackupDownloadRestrictionResponse,
  DescribeInstanceCLSLogDeliveryRequest,
  UpgradeInstanceResponse,
  IsolateLibraDBClusterResponse,
  CreateAuditRuleTemplateResponse,
  DescribeResourcePackageListRequest,
  TransferClusterZoneRequest,
  CloseSSLResponse,
  OfflineLibraDBClusterResponse,
  RevokeAccountPrivilegesRequest,
  OpenClusterPasswordComplexityResponse,
  DescribeBackupListByVaultResponse,
  DescribeAuditRuleTemplatesRequest,
  InstanceSpec,
  AddServerlessRoInstancesResponse,
  ModifyServerlessStrategyRequest,
  DescribeBinlogConfigResponse,
  Module,
  RollbackTable,
  SaleRegion,
  DescribeSSLStatusRequest,
  ProxyVersionInfo,
  DeleteAuditLogFileRequest,
  DescribeIsolatedInstancesResponse,
  DescribeLibraDBSlowLogsResponse,
  ClusterParamModifyLog,
  LogicBackupConfigInfo,
  CynosdbInstanceGroup,
  ActivateLibraDBInstanceRequest,
  ExportResourcePackageDeductDetailsRequest,
  ModifiableInfo,
  TaskMaintainInfo,
  DescribeServerlessStrategyRequest,
  TablePrivileges,
  DescribeClusterStorageAutoExpandResponse,
  DescribeBinlogSaveDaysResponse,
  ModifyLibraDBClusterProjectRequest,
  DeleteClusterPeriodScalePolicyResponse,
  DeleteBackupRequest,
  ErrorLogItemExport,
  DeleteVaultTask,
  DescribeParamTemplateDetailResponse,
  ModifyBinlogSaveDaysResponse,
  ModifyLibraDBClusterProjectResponse,
  DeleteAuditRuleTemplatesResponse,
  ClusterReadOnlyValue,
  DescribeBackupListByVaultRequest,
  ZoneStockInfo,
  DeleteCLSDeliveryResponse,
  InquirePriceRenewResponse,
  ModifyAuditRuleTemplatesResponse,
} from "./cynosdb_models"

/**
 * cynosdb client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("cynosdb.tencentcloudapi.com", "2019-01-07", clientConfig)
  }

  /**
   * 本接口（CreateClusters）用于新购集群。
   */
  async CreateIntegrateCluster(
    req: CreateIntegrateClusterRequest,
    cb?: (error: string, rep: CreateIntegrateClusterResponse) => void
  ): Promise<CreateIntegrateClusterResponse> {
    return this.request("CreateIntegrateCluster", req, cb)
  }

  /**
   * 本接口（UpgradeProxyVersion）用于升级数据库代理版本。
   */
  async UpgradeProxyVersion(
    req: UpgradeProxyVersionRequest,
    cb?: (error: string, rep: UpgradeProxyVersionResponse) => void
  ): Promise<UpgradeProxyVersionResponse> {
    return this.request("UpgradeProxyVersion", req, cb)
  }

  /**
   * 本接口（DescribeInstanceSpecs）用于查询购买页可购买的实例规格。
   */
  async DescribeInstanceSpecs(
    req: DescribeInstanceSpecsRequest,
    cb?: (error: string, rep: DescribeInstanceSpecsResponse) => void
  ): Promise<DescribeInstanceSpecsResponse> {
    return this.request("DescribeInstanceSpecs", req, cb)
  }

  /**
   * 修改备份保险箱配置，包括名称、描述、保留时长、加密密钥、锁定时间等
   */
  async ModifyVault(
    req: ModifyVaultRequest,
    cb?: (error: string, rep: ModifyVaultResponse) => void
  ): Promise<ModifyVaultResponse> {
    return this.request("ModifyVault", req, cb)
  }

  /**
   * 回放实例审计日志
   */
  async ReplayInstanceAuditLog(
    req: ReplayInstanceAuditLogRequest,
    cb?: (error: string, rep: ReplayInstanceAuditLogResponse) => void
  ): Promise<ReplayInstanceAuditLogResponse> {
    return this.request("ReplayInstanceAuditLog", req, cb)
  }

  /**
   * 该接口（ModifyBinlogConfig）用于修改Binlog配置
   */
  async ModifyBinlogConfig(
    req: ModifyBinlogConfigRequest,
    cb?: (error: string, rep: ModifyBinlogConfigResponse) => void
  ): Promise<ModifyBinlogConfigResponse> {
    return this.request("ModifyBinlogConfig", req, cb)
  }

  /**
   * 查询集群透明加密信息
   */
  async DescribeClusterTransparentEncryptInfo(
    req: DescribeClusterTransparentEncryptInfoRequest,
    cb?: (error: string, rep: DescribeClusterTransparentEncryptInfoResponse) => void
  ): Promise<DescribeClusterTransparentEncryptInfoResponse> {
    return this.request("DescribeClusterTransparentEncryptInfo", req, cb)
  }

  /**
   * 本接口（CreateProxyEndPoint）用于创建数据库代理连接点。
   */
  async CreateProxyEndPoint(
    req: CreateProxyEndPointRequest,
    cb?: (error: string, rep: CreateProxyEndPointResponse) => void
  ): Promise<CreateProxyEndPointResponse> {
    return this.request("CreateProxyEndPoint", req, cb)
  }

  /**
   * 本接口（ModifyResourcePackageClusters）用于修改资源包与集群之间的绑定关系。
   */
  async ModifyResourcePackageClusters(
    req: ModifyResourcePackageClustersRequest,
    cb?: (error: string, rep: ModifyResourcePackageClustersResponse) => void
  ): Promise<ModifyResourcePackageClustersResponse> {
    return this.request("ModifyResourcePackageClusters", req, cb)
  }

  /**
   * 本接口（CreateAuditRuleTemplate）用于创建审计规则模板。
   */
  async CreateAuditRuleTemplate(
    req: CreateAuditRuleTemplateRequest,
    cb?: (error: string, rep: CreateAuditRuleTemplateResponse) => void
  ): Promise<CreateAuditRuleTemplateResponse> {
    return this.request("CreateAuditRuleTemplate", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBForwardConfig）用于修改只读分析实例自动转发参数
   */
  async ModifyLibraDBForwardConfig(
    req: ModifyLibraDBForwardConfigRequest,
    cb?: (error: string, rep: ModifyLibraDBForwardConfigResponse) => void
  ): Promise<ModifyLibraDBForwardConfigResponse> {
    return this.request("ModifyLibraDBForwardConfig", req, cb)
  }

  /**
   * 更新集群的周期弹性策略
   */
  async ModifyClusterPeriodScalePolicy(
    req: ModifyClusterPeriodScalePolicyRequest,
    cb?: (error: string, rep: ModifyClusterPeriodScalePolicyResponse) => void
  ): Promise<ModifyClusterPeriodScalePolicyResponse> {
    return this.request("ModifyClusterPeriodScalePolicy", req, cb)
  }

  /**
   * 查询保险箱内binlog备份
   */
  async DescribeBinlogListByVault(
    req: DescribeBinlogListByVaultRequest,
    cb?: (error: string, rep: DescribeBinlogListByVaultResponse) => void
  ): Promise<DescribeBinlogListByVaultResponse> {
    return this.request("DescribeBinlogListByVault", req, cb)
  }

  /**
   * 查询备份保险箱关联的集群信息列表
   */
  async DescribeVaultBackupClusterInfo(
    req: DescribeVaultBackupClusterInfoRequest,
    cb?: (error: string, rep: DescribeVaultBackupClusterInfoResponse) => void
  ): Promise<DescribeVaultBackupClusterInfoResponse> {
    return this.request("DescribeVaultBackupClusterInfo", req, cb)
  }

  /**
   * 本接口（DescribeClusterParamLogs）用于查询参数修改记录。
   */
  async DescribeClusterParamLogs(
    req: DescribeClusterParamLogsRequest,
    cb?: (error: string, rep: DescribeClusterParamLogsResponse) => void
  ): Promise<DescribeClusterParamLogsResponse> {
    return this.request("DescribeClusterParamLogs", req, cb)
  }

  /**
   * 本接口（DescribeBackupOverview）用于查询备份用量总览。
   */
  async DescribeBackupOverview(
    req: DescribeBackupOverviewRequest,
    cb?: (error: string, rep: DescribeBackupOverviewResponse) => void
  ): Promise<DescribeBackupOverviewResponse> {
    return this.request("DescribeBackupOverview", req, cb)
  }

  /**
   * 根据保险箱ID查询备份文件列表
   */
  async DescribeBackupListByVault(
    req: DescribeBackupListByVaultRequest,
    cb?: (error: string, rep: DescribeBackupListByVaultResponse) => void
  ): Promise<DescribeBackupListByVaultResponse> {
    return this.request("DescribeBackupListByVault", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceSecurityGroups）用于修改实例绑定的安全组。
   */
  async ModifyDBInstanceSecurityGroups(
    req: ModifyDBInstanceSecurityGroupsRequest,
    cb?: (error: string, rep: ModifyDBInstanceSecurityGroupsResponse) => void
  ): Promise<ModifyDBInstanceSecurityGroupsResponse> {
    return this.request("ModifyDBInstanceSecurityGroups", req, cb)
  }

  /**
   * 本接口（CloseAuditService）用于关闭 TDSQL-C MySQL 实例的数据库审计服务。
   */
  async CloseAuditService(
    req: CloseAuditServiceRequest,
    cb?: (error: string, rep: CloseAuditServiceResponse) => void
  ): Promise<CloseAuditServiceResponse> {
    return this.request("CloseAuditService", req, cb)
  }

  /**
   * 查询备份保险箱列表，支持分页、筛选和排序
   */
  async DescribeVaults(
    req: DescribeVaultsRequest,
    cb?: (error: string, rep: DescribeVaultsResponse) => void
  ): Promise<DescribeVaultsResponse> {
    return this.request("DescribeVaults", req, cb)
  }

  /**
   * 取消等待执行的任务
   */
  async CancelTask(
    req: CancelTaskRequest,
    cb?: (error: string, rep: CancelTaskResponse) => void
  ): Promise<CancelTaskResponse> {
    return this.request("CancelTask", req, cb)
  }

  /**
   * 本接口(OpenAIOptimizer)用于开启实例的AI优化器开关。
   */
  async OpenAIOptimizer(
    req: OpenAIOptimizerRequest,
    cb?: (error: string, rep: OpenAIOptimizerResponse) => void
  ): Promise<OpenAIOptimizerResponse> {
    return this.request("OpenAIOptimizer", req, cb)
  }

  /**
   * 本接口（DescribeSupportProxyVersion）用于查询支持的数据库代理版本。
   */
  async DescribeSupportProxyVersion(
    req: DescribeSupportProxyVersionRequest,
    cb?: (error: string, rep: DescribeSupportProxyVersionResponse) => void
  ): Promise<DescribeSupportProxyVersionResponse> {
    return this.request("DescribeSupportProxyVersion", req, cb)
  }

  /**
   * 本接口(CreateAuditLogFile)用于创建云数据库实例的审计日志文件。
   */
  async CreateAuditLogFile(
    req: CreateAuditLogFileRequest,
    cb?: (error: string, rep: CreateAuditLogFileResponse) => void
  ): Promise<CreateAuditLogFileResponse> {
    return this.request("CreateAuditLogFile", req, cb)
  }

  /**
   * 查询分析集群列表
   */
  async DescribeLibraDBClusters(
    req: DescribeLibraDBClustersRequest,
    cb?: (error: string, rep: DescribeLibraDBClustersResponse) => void
  ): Promise<DescribeLibraDBClustersResponse> {
    return this.request("DescribeLibraDBClusters", req, cb)
  }

  /**
   * 下载分析集群列表
   */
  async DownloadLibraDBClusterList(
    req: DownloadLibraDBClusterListRequest,
    cb?: (error: string, rep: DownloadLibraDBClusterListResponse) => void
  ): Promise<DownloadLibraDBClusterListResponse> {
    return this.request("DownloadLibraDBClusterList", req, cb)
  }

  /**
   * 查询从可用区
   */
  async DescribeSlaveZones(
    req: DescribeSlaveZonesRequest,
    cb?: (error: string, rep: DescribeSlaveZonesResponse) => void
  ): Promise<DescribeSlaveZonesResponse> {
    return this.request("DescribeSlaveZones", req, cb)
  }

  /**
   * 本接口（CloseProxyEndPoint）用于关闭数据库代理连接地址。
   */
  async CloseProxyEndPoint(
    req: CloseProxyEndPointRequest,
    cb?: (error: string, rep: CloseProxyEndPointResponse) => void
  ): Promise<CloseProxyEndPointResponse> {
    return this.request("CloseProxyEndPoint", req, cb)
  }

  /**
   * 本接口（CloseProxy）用于关闭集群的数据库代理服务。
   */
  async CloseProxy(
    req: CloseProxyRequest,
    cb?: (error: string, rep: CloseProxyResponse) => void
  ): Promise<CloseProxyResponse> {
    return this.request("CloseProxy", req, cb)
  }

  /**
   * 查询可支持的集群类型列表
   */
  async DescribeClusterLevels(
    req: DescribeClusterLevelsRequest,
    cb?: (error: string, rep: DescribeClusterLevelsResponse) => void
  ): Promise<DescribeClusterLevelsResponse> {
    return this.request("DescribeClusterLevels", req, cb)
  }

  /**
   * 本接口（OfflineCluster）用于销毁集群。
   */
  async OfflineCluster(
    req: OfflineClusterRequest,
    cb?: (error: string, rep: OfflineClusterResponse) => void
  ): Promise<OfflineClusterResponse> {
    return this.request("OfflineCluster", req, cb)
  }

  /**
   * 本接口（DescribeProxySpecs）用于查询数据库代理规格。
   */
  async DescribeProxySpecs(
    req: DescribeProxySpecsRequest,
    cb?: (error: string, rep: DescribeProxySpecsResponse) => void
  ): Promise<DescribeProxySpecsResponse> {
    return this.request("DescribeProxySpecs", req, cb)
  }

  /**
   * 变配预付费集群询价
   */
  async InquirePriceModify(
    req: InquirePriceModifyRequest,
    cb?: (error: string, rep: InquirePriceModifyResponse) => void
  ): Promise<InquirePriceModifyResponse> {
    return this.request("InquirePriceModify", req, cb)
  }

  /**
   * 将普通集群转换为Serverless集群
   */
  async SetInstanceServerlessQuota(
    req: SetInstanceServerlessQuotaRequest,
    cb?: (error: string, rep: SetInstanceServerlessQuotaResponse) => void
  ): Promise<SetInstanceServerlessQuotaResponse> {
    return this.request("SetInstanceServerlessQuota", req, cb)
  }

  /**
   * 该接口（DescribeClusterDetail）用于显示集群详情。
   */
  async DescribeClusterDetail(
    req: DescribeClusterDetailRequest,
    cb?: (error: string, rep: DescribeClusterDetailResponse) => void
  ): Promise<DescribeClusterDetailResponse> {
    return this.request("DescribeClusterDetail", req, cb)
  }

  /**
   * 本接口（DescribeTasks）用于查询任务列表。
   */
  async DescribeTasks(
    req: DescribeTasksRequest,
    cb?: (error: string, rep: DescribeTasksResponse) => void
  ): Promise<DescribeTasksResponse> {
    return this.request("DescribeTasks", req, cb)
  }

  /**
   * 本接口（DescribeBackupConfig）用于获取指定集群的备份配置信息，包括全量备份时间段、备份文件保留时间。
   */
  async DescribeBackupConfig(
    req: DescribeBackupConfigRequest,
    cb?: (error: string, rep: DescribeBackupConfigResponse) => void
  ): Promise<DescribeBackupConfigResponse> {
    return this.request("DescribeBackupConfig", req, cb)
  }

  /**
   * 本接口（DescribeBinlogDownloadUrl）用于查询 Binlog 的下载地址。
   */
  async DescribeBinlogDownloadUrl(
    req: DescribeBinlogDownloadUrlRequest,
    cb?: (error: string, rep: DescribeBinlogDownloadUrlResponse) => void
  ): Promise<DescribeBinlogDownloadUrlResponse> {
    return this.request("DescribeBinlogDownloadUrl", req, cb)
  }

  /**
   * 删除 TDSQL-C 分析集群
   */
  async DeleteLibraDBCluster(
    req: DeleteLibraDBClusterRequest,
    cb?: (error: string, rep: DeleteLibraDBClusterResponse) => void
  ): Promise<DeleteLibraDBClusterResponse> {
    return this.request("DeleteLibraDBCluster", req, cb)
  }

  /**
   * 本接口（CopyClusterPasswordComplexity）用于复制集群密码复杂度。
   */
  async CopyClusterPasswordComplexity(
    req: CopyClusterPasswordComplexityRequest,
    cb?: (error: string, rep: CopyClusterPasswordComplexityResponse) => void
  ): Promise<CopyClusterPasswordComplexityResponse> {
    return this.request("CopyClusterPasswordComplexity", req, cb)
  }

  /**
   * 添加serverless集群只读实例
   */
  async AddServerlessRoInstances(
    req: AddServerlessRoInstancesRequest,
    cb?: (error: string, rep: AddServerlessRoInstancesResponse) => void
  ): Promise<AddServerlessRoInstancesResponse> {
    return this.request("AddServerlessRoInstances", req, cb)
  }

  /**
   * 查询Serverless弹性扩容计划
   */
  async DescribeClusterServerlessScalePlans(
    req: DescribeClusterServerlessScalePlansRequest,
    cb?: (error: string, rep: DescribeClusterServerlessScalePlansResponse) => void
  ): Promise<DescribeClusterServerlessScalePlansResponse> {
    return this.request("DescribeClusterServerlessScalePlans", req, cb)
  }

  /**
   * 本接口（DescribeRedoLogs）用于查询redo日志列表。
   */
  async DescribeRedoLogs(
    req: DescribeRedoLogsRequest,
    cb?: (error: string, rep: DescribeRedoLogsResponse) => void
  ): Promise<DescribeRedoLogsResponse> {
    return this.request("DescribeRedoLogs", req, cb)
  }

  /**
   * 本接口（ModifyClusterStorage）用于调整包年包月存储容量。
   */
  async ModifyClusterStorage(
    req: ModifyClusterStorageRequest,
    cb?: (error: string, rep: ModifyClusterStorageResponse) => void
  ): Promise<ModifyClusterStorageResponse> {
    return this.request("ModifyClusterStorage", req, cb)
  }

  /**
   * 本接口（ActivateInstance）用于恢复已隔离的实例访问。
   */
  async ActivateInstance(
    req: ActivateInstanceRequest,
    cb?: (error: string, rep: ActivateInstanceResponse) => void
  ): Promise<ActivateInstanceResponse> {
    return this.request("ActivateInstance", req, cb)
  }

  /**
   * 本接口（DescribeProxyNodes）用于查询代理节点列表。
   */
  async DescribeProxyNodes(
    req: DescribeProxyNodesRequest,
    cb?: (error: string, rep: DescribeProxyNodesResponse) => void
  ): Promise<DescribeProxyNodesResponse> {
    return this.request("DescribeProxyNodes", req, cb)
  }

  /**
   * 续费集群
   */
  async RenewClusters(
    req: RenewClustersRequest,
    cb?: (error: string, rep: RenewClustersResponse) => void
  ): Promise<RenewClustersResponse> {
    return this.request("RenewClusters", req, cb)
  }

  /**
   * 本接口（SearchClusterDatabases）用于搜索集群数据库列表。
   */
  async SearchClusterDatabases(
    req: SearchClusterDatabasesRequest,
    cb?: (error: string, rep: SearchClusterDatabasesResponse) => void
  ): Promise<SearchClusterDatabasesResponse> {
    return this.request("SearchClusterDatabases", req, cb)
  }

  /**
   * 本接口（ReloadBalanceProxyNode）用于负载均衡数据库代理。
   */
  async ReloadBalanceProxyNode(
    req: ReloadBalanceProxyNodeRequest,
    cb?: (error: string, rep: ReloadBalanceProxyNodeResponse) => void
  ): Promise<ReloadBalanceProxyNodeResponse> {
    return this.request("ReloadBalanceProxyNode", req, cb)
  }

  /**
   * 本接口（TransferClusterZone）用于发起跨可用区迁移。
   */
  async TransferClusterZone(
    req: TransferClusterZoneRequest,
    cb?: (error: string, rep: TransferClusterZoneResponse) => void
  ): Promise<TransferClusterZoneResponse> {
    return this.request("TransferClusterZone", req, cb)
  }

  /**
   * 隔离 TDSQL-C 分析集群
   */
  async IsolateLibraDBCluster(
    req: IsolateLibraDBClusterRequest,
    cb?: (error: string, rep: IsolateLibraDBClusterResponse) => void
  ): Promise<IsolateLibraDBClusterResponse> {
    return this.request("IsolateLibraDBCluster", req, cb)
  }

  /**
   * 本接口（DisassociateSecurityGroups）用于安全组批量解绑云资源。
   */
  async DisassociateSecurityGroups(
    req: DisassociateSecurityGroupsRequest,
    cb?: (error: string, rep: DisassociateSecurityGroupsResponse) => void
  ): Promise<DisassociateSecurityGroupsResponse> {
    return this.request("DisassociateSecurityGroups", req, cb)
  }

  /**
   * 将备份文件复制到指定的备份保险箱
   */
  async CopyBackupToVault(
    req: CopyBackupToVaultRequest,
    cb?: (error: string, rep: CopyBackupToVaultResponse) => void
  ): Promise<CopyBackupToVaultResponse> {
    return this.request("CopyBackupToVault", req, cb)
  }

  /**
   * 本接口（ExportInstanceSlowQueries）用于导出实例慢日志。
   */
  async ExportInstanceSlowQueries(
    req: ExportInstanceSlowQueriesRequest,
    cb?: (error: string, rep: ExportInstanceSlowQueriesResponse) => void
  ): Promise<ExportInstanceSlowQueriesResponse> {
    return this.request("ExportInstanceSlowQueries", req, cb)
  }

  /**
   * 本接口（DeleteCLSDelivery）用于删除日志投递。
   */
  async DeleteCLSDelivery(
    req: DeleteCLSDeliveryRequest,
    cb?: (error: string, rep: DeleteCLSDeliveryResponse) => void
  ): Promise<DeleteCLSDeliveryResponse> {
    return this.request("DeleteCLSDelivery", req, cb)
  }

  /**
   * 本接口（DescribeChangedParamsAfterUpgrade）用于查询升降配运行参数对比。
   */
  async DescribeChangedParamsAfterUpgrade(
    req: DescribeChangedParamsAfterUpgradeRequest,
    cb?: (error: string, rep: DescribeChangedParamsAfterUpgradeResponse) => void
  ): Promise<DescribeChangedParamsAfterUpgradeResponse> {
    return this.request("DescribeChangedParamsAfterUpgrade", req, cb)
  }

  /**
   * 本接口（DescribeAccountPrivileges）用于查询账号已有权限。
   */
  async DescribeAccountPrivileges(
    req: DescribeAccountPrivilegesRequest,
    cb?: (error: string, rep: DescribeAccountPrivilegesResponse) => void
  ): Promise<DescribeAccountPrivilegesResponse> {
    return this.request("DescribeAccountPrivileges", req, cb)
  }

  /**
   * 本接口（OpenClusterReadOnlyInstanceGroupAccess）用于开启只读实例组接入。
   */
  async OpenClusterReadOnlyInstanceGroupAccess(
    req: OpenClusterReadOnlyInstanceGroupAccessRequest,
    cb?: (error: string, rep: OpenClusterReadOnlyInstanceGroupAccessResponse) => void
  ): Promise<OpenClusterReadOnlyInstanceGroupAccessResponse> {
    return this.request("OpenClusterReadOnlyInstanceGroupAccess", req, cb)
  }

  /**
   * 本接口（CloseClusterPasswordComplexity）用于关闭集群密码复杂度。
   */
  async CloseClusterPasswordComplexity(
    req: CloseClusterPasswordComplexityRequest,
    cb?: (error: string, rep: CloseClusterPasswordComplexityResponse) => void
  ): Promise<CloseClusterPasswordComplexityResponse> {
    return this.request("CloseClusterPasswordComplexity", req, cb)
  }

  /**
   * 本接口（RollBackCluster）用于集群回档。
   */
  async RollBackCluster(
    req: RollBackClusterRequest,
    cb?: (error: string, rep: RollBackClusterResponse) => void
  ): Promise<RollBackClusterResponse> {
    return this.request("RollBackCluster", req, cb)
  }

  /**
   * 下线分析集群
   */
  async OfflineLibraDBCluster(
    req: OfflineLibraDBClusterRequest,
    cb?: (error: string, rep: OfflineLibraDBClusterResponse) => void
  ): Promise<OfflineLibraDBClusterResponse> {
    return this.request("OfflineLibraDBCluster", req, cb)
  }

  /**
   * 此接口（DescribeBinlogSaveDays）用于查询集群的Binlog保留天数。
   */
  async DescribeBinlogSaveDays(
    req: DescribeBinlogSaveDaysRequest,
    cb?: (error: string, rep: DescribeBinlogSaveDaysResponse) => void
  ): Promise<DescribeBinlogSaveDaysResponse> {
    return this.request("DescribeBinlogSaveDays", req, cb)
  }

  /**
   * 本接口（SearchClusterTables）用于搜索集群数据表列表。
   */
  async SearchClusterTables(
    req: SearchClusterTablesRequest,
    cb?: (error: string, rep: SearchClusterTablesResponse) => void
  ): Promise<SearchClusterTablesResponse> {
    return this.request("SearchClusterTables", req, cb)
  }

  /**
   * 创建集群的周期弹性策略
   */
  async CreateClusterPeriodScalePolicy(
    req: CreateClusterPeriodScalePolicyRequest,
    cb?: (error: string, rep: CreateClusterPeriodScalePolicyResponse) => void
  ): Promise<CreateClusterPeriodScalePolicyResponse> {
    return this.request("CreateClusterPeriodScalePolicy", req, cb)
  }

  /**
   * 本接口（DescribeClusterInstanceGrps）用于查询实例组信息。 该接口已废弃，推荐使用DescribeClusterInstanceGroups
   */
  async DescribeClusterInstanceGrps(
    req: DescribeClusterInstanceGrpsRequest,
    cb?: (error: string, rep: DescribeClusterInstanceGrpsResponse) => void
  ): Promise<DescribeClusterInstanceGrpsResponse> {
    return this.request("DescribeClusterInstanceGrps", req, cb)
  }

  /**
   * 本接口（DescribeIsolatedInstances）用于查询回收站实例列表。
   */
  async DescribeIsolatedInstances(
    req: DescribeIsolatedInstancesRequest,
    cb?: (error: string, rep: DescribeIsolatedInstancesResponse) => void
  ): Promise<DescribeIsolatedInstancesResponse> {
    return this.request("DescribeIsolatedInstances", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBClusterReplicationObject）用于修改分析集群同步对象
   */
  async ModifyLibraDBClusterReplicationObject(
    req: ModifyLibraDBClusterReplicationObjectRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterReplicationObjectResponse) => void
  ): Promise<ModifyLibraDBClusterReplicationObjectResponse> {
    return this.request("ModifyLibraDBClusterReplicationObject", req, cb)
  }

  /**
   * 本接口（ModifyClusterName）用于修改集群名称。
   */
  async ModifyClusterName(
    req: ModifyClusterNameRequest,
    cb?: (error: string, rep: ModifyClusterNameResponse) => void
  ): Promise<ModifyClusterNameResponse> {
    return this.request("ModifyClusterName", req, cb)
  }

  /**
   * 修改分析集群名称
   */
  async ModifyLibraDBClusterName(
    req: ModifyLibraDBClusterNameRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterNameResponse) => void
  ): Promise<ModifyLibraDBClusterNameResponse> {
    return this.request("ModifyLibraDBClusterName", req, cb)
  }

  /**
   * 本接口（ModifyProxyRwSplit）用于配置数据库代理读写分离。
   */
  async ModifyProxyRwSplit(
    req: ModifyProxyRwSplitRequest,
    cb?: (error: string, rep: ModifyProxyRwSplitResponse) => void
  ): Promise<ModifyProxyRwSplitResponse> {
    return this.request("ModifyProxyRwSplit", req, cb)
  }

  /**
   * 续费分析集群
   */
  async RenewLibraDBClusters(
    req: RenewLibraDBClustersRequest,
    cb?: (error: string, rep: RenewLibraDBClustersResponse) => void
  ): Promise<RenewLibraDBClustersResponse> {
    return this.request("RenewLibraDBClusters", req, cb)
  }

  /**
   * 删除周期弹性策略
   */
  async DeleteClusterPeriodScalePolicy(
    req: DeleteClusterPeriodScalePolicyRequest,
    cb?: (error: string, rep: DeleteClusterPeriodScalePolicyResponse) => void
  ): Promise<DeleteClusterPeriodScalePolicyResponse> {
    return this.request("DeleteClusterPeriodScalePolicy", req, cb)
  }

  /**
   * 本接口（ModifyVipVport）用于修改实例组ip，端口。
   */
  async ModifyVipVport(
    req: ModifyVipVportRequest,
    cb?: (error: string, rep: ModifyVipVportResponse) => void
  ): Promise<ModifyVipVportResponse> {
    return this.request("ModifyVipVport", req, cb)
  }

  /**
   * 本接口（DeleteAuditRuleTemplates）用于删除审计规则模板。
   */
  async DeleteAuditRuleTemplates(
    req: DeleteAuditRuleTemplatesRequest,
    cb?: (error: string, rep: DeleteAuditRuleTemplatesResponse) => void
  ): Promise<DeleteAuditRuleTemplatesResponse> {
    return this.request("DeleteAuditRuleTemplates", req, cb)
  }

  /**
   * 本接口（ModifyProxyDesc）用于修改数据库代理描述。
   */
  async ModifyProxyDesc(
    req: ModifyProxyDescRequest,
    cb?: (error: string, rep: ModifyProxyDescResponse) => void
  ): Promise<ModifyProxyDescResponse> {
    return this.request("ModifyProxyDesc", req, cb)
  }

  /**
   * 修改集群Binlog和RedoLog自动拷贝到保险箱的配置
   */
  async ModifyClusterBinlogRedoLogAutoCopyVault(
    req: ModifyClusterBinlogRedoLogAutoCopyVaultRequest,
    cb?: (error: string, rep: ModifyClusterBinlogRedoLogAutoCopyVaultResponse) => void
  ): Promise<ModifyClusterBinlogRedoLogAutoCopyVaultResponse> {
    return this.request("ModifyClusterBinlogRedoLogAutoCopyVault", req, cb)
  }

  /**
   * 本接口（CreateParamTemplate）用于创建参数模板。
   */
  async CreateParamTemplate(
    req: CreateParamTemplateRequest,
    cb?: (error: string, rep: CreateParamTemplateResponse) => void
  ): Promise<CreateParamTemplateResponse> {
    return this.request("CreateParamTemplate", req, cb)
  }

  /**
   * 本接口（ModifyClusterSlaveZone）用于变更集群的备可用区。
   */
  async ModifyClusterSlaveZone(
    req: ModifyClusterSlaveZoneRequest,
    cb?: (error: string, rep: ModifyClusterSlaveZoneResponse) => void
  ): Promise<ModifyClusterSlaveZoneResponse> {
    return this.request("ModifyClusterSlaveZone", req, cb)
  }

  /**
   * 本接口（ModifyAccountParams）用于修改账号配置。
   */
  async ModifyAccountParams(
    req: ModifyAccountParamsRequest,
    cb?: (error: string, rep: ModifyAccountParamsResponse) => void
  ): Promise<ModifyAccountParamsResponse> {
    return this.request("ModifyAccountParams", req, cb)
  }

  /**
   * 本接口（ModifyClusterPasswordComplexity）用于修改/开启集群密码复杂度。
   */
  async ModifyClusterPasswordComplexity(
    req: ModifyClusterPasswordComplexityRequest,
    cb?: (error: string, rep: ModifyClusterPasswordComplexityResponse) => void
  ): Promise<ModifyClusterPasswordComplexityResponse> {
    return this.request("ModifyClusterPasswordComplexity", req, cb)
  }

  /**
   * 设置 TDSQL-C 分析集群是否续费
   */
  async SetLibraDBClusterRenewFlag(
    req: SetLibraDBClusterRenewFlagRequest,
    cb?: (error: string, rep: SetLibraDBClusterRenewFlagResponse) => void
  ): Promise<SetLibraDBClusterRenewFlagResponse> {
    return this.request("SetLibraDBClusterRenewFlag", req, cb)
  }

  /**
   * 本接口（CreateBackup）用于为集群创建手动备份。
   */
  async CreateBackup(
    req: CreateBackupRequest,
    cb?: (error: string, rep: CreateBackupResponse) => void
  ): Promise<CreateBackupResponse> {
    return this.request("CreateBackup", req, cb)
  }

  /**
   * 本接口（OfflineInstance）用于销毁实例。
   */
  async OfflineInstance(
    req: OfflineInstanceRequest,
    cb?: (error: string, rep: OfflineInstanceResponse) => void
  ): Promise<OfflineInstanceResponse> {
    return this.request("OfflineInstance", req, cb)
  }

  /**
   * 本接口（IsolateCluster）用于隔离集群。
   */
  async IsolateCluster(
    req: IsolateClusterRequest,
    cb?: (error: string, rep: IsolateClusterResponse) => void
  ): Promise<IsolateClusterResponse> {
    return this.request("IsolateCluster", req, cb)
  }

  /**
   * 本接口（DescribeInstancesWithinSameCluster）用于查询同一集群下实例列表
   */
  async DescribeInstancesWithinSameCluster(
    req: DescribeInstancesWithinSameClusterRequest,
    cb?: (error: string, rep: DescribeInstancesWithinSameClusterResponse) => void
  ): Promise<DescribeInstancesWithinSameClusterResponse> {
    return this.request("DescribeInstancesWithinSameCluster", req, cb)
  }

  /**
   * 本接口（RestartInstance）用于重启实例。
   */
  async RestartInstance(
    req: RestartInstanceRequest,
    cb?: (error: string, rep: RestartInstanceResponse) => void
  ): Promise<RestartInstanceResponse> {
    return this.request("RestartInstance", req, cb)
  }

  /**
   * 本接口（UpgradeProxy）用于升级数据库代理配置。
   */
  async UpgradeProxy(
    req: UpgradeProxyRequest,
    cb?: (error: string, rep: UpgradeProxyResponse) => void
  ): Promise<UpgradeProxyResponse> {
    return this.request("UpgradeProxy", req, cb)
  }

  /**
   * 查询只读分析引擎支持的版本列表
   */
  async DescribeLibraDBVersion(
    req?: DescribeLibraDBVersionRequest,
    cb?: (error: string, rep: DescribeLibraDBVersionResponse) => void
  ): Promise<DescribeLibraDBVersionResponse> {
    return this.request("DescribeLibraDBVersion", req, cb)
  }

  /**
   * 本接口（DescribeClusters）用于查询集群列表。
   */
  async DescribeClusters(
    req: DescribeClustersRequest,
    cb?: (error: string, rep: DescribeClustersResponse) => void
  ): Promise<DescribeClustersResponse> {
    return this.request("DescribeClusters", req, cb)
  }

  /**
   * 本接口（StopCLSDelivery）用于停止日志投递功能。
   */
  async StopCLSDelivery(
    req: StopCLSDeliveryRequest,
    cb?: (error: string, rep: StopCLSDeliveryResponse) => void
  ): Promise<StopCLSDeliveryResponse> {
    return this.request("StopCLSDelivery", req, cb)
  }

  /**
   * 本接口（CloseWan）用于关闭外网。
   */
  async CloseWan(
    req: CloseWanRequest,
    cb?: (error: string, rep: CloseWanResponse) => void
  ): Promise<CloseWanResponse> {
    return this.request("CloseWan", req, cb)
  }

  /**
   * 本接口（DescribeProjectSecurityGroups）用于查询项目安全组信息。
   */
  async DescribeProjectSecurityGroups(
    req: DescribeProjectSecurityGroupsRequest,
    cb?: (error: string, rep: DescribeProjectSecurityGroupsResponse) => void
  ): Promise<DescribeProjectSecurityGroupsResponse> {
    return this.request("DescribeProjectSecurityGroups", req, cb)
  }

  /**
   * 本接口（ModifyClusterDatabase）用于修改数据库的账号授权。
   */
  async ModifyClusterDatabase(
    req: ModifyClusterDatabaseRequest,
    cb?: (error: string, rep: ModifyClusterDatabaseResponse) => void
  ): Promise<ModifyClusterDatabaseResponse> {
    return this.request("ModifyClusterDatabase", req, cb)
  }

  /**
   * 本接口（ModifyAuditRuleTemplates）用于修改审计规则模板。
   */
  async ModifyAuditRuleTemplates(
    req: ModifyAuditRuleTemplatesRequest,
    cb?: (error: string, rep: ModifyAuditRuleTemplatesResponse) => void
  ): Promise<ModifyAuditRuleTemplatesResponse> {
    return this.request("ModifyAuditRuleTemplates", req, cb)
  }

  /**
   * 该接口用户查询当前地域用户级别设置的默认备份下载来源限制
   */
  async DescribeBackupDownloadUserRestriction(
    req: DescribeBackupDownloadUserRestrictionRequest,
    cb?: (error: string, rep: DescribeBackupDownloadUserRestrictionResponse) => void
  ): Promise<DescribeBackupDownloadUserRestrictionResponse> {
    return this.request("DescribeBackupDownloadUserRestriction", req, cb)
  }

  /**
   * 本接口（ModifyParamTemplate）用于修改用户参数模板。
   */
  async ModifyParamTemplate(
    req: ModifyParamTemplateRequest,
    cb?: (error: string, rep: ModifyParamTemplateResponse) => void
  ): Promise<ModifyParamTemplateResponse> {
    return this.request("ModifyParamTemplate", req, cb)
  }

  /**
   * 本接口（DescribeResourcesByDealName）用于查询订单关联实例。
   */
  async DescribeResourcesByDealName(
    req: DescribeResourcesByDealNameRequest,
    cb?: (error: string, rep: DescribeResourcesByDealNameResponse) => void
  ): Promise<DescribeResourcesByDealNameResponse> {
    return this.request("DescribeResourcesByDealName", req, cb)
  }

  /**
   * 查询 TDSQL-C 分析集群信息
   */
  async DescribeLibraDBClusterDetail(
    req: DescribeLibraDBClusterDetailRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterDetailResponse) => void
  ): Promise<DescribeLibraDBClusterDetailResponse> {
    return this.request("DescribeLibraDBClusterDetail", req, cb)
  }

  /**
   * 修改已绑定资源包抵扣优先级
   */
  async ModifyResourcePackagesDeductionPriority(
    req: ModifyResourcePackagesDeductionPriorityRequest,
    cb?: (error: string, rep: ModifyResourcePackagesDeductionPriorityResponse) => void
  ): Promise<ModifyResourcePackagesDeductionPriorityResponse> {
    return this.request("ModifyResourcePackagesDeductionPriority", req, cb)
  }

  /**
   * 本接口（DescribeInstanceParams）用于查询实例参数列表。
   */
  async DescribeInstanceParams(
    req: DescribeInstanceParamsRequest,
    cb?: (error: string, rep: DescribeInstanceParamsResponse) => void
  ): Promise<DescribeInstanceParamsResponse> {
    return this.request("DescribeInstanceParams", req, cb)
  }

  /**
   * 更换SSL证书
   */
  async ModifySSL(
    req: ModifySSLRequest,
    cb?: (error: string, rep: ModifySSLResponse) => void
  ): Promise<ModifySSLResponse> {
    return this.request("ModifySSL", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBClusterAccountDescription）用于修改分析集群账号描述
   */
  async ModifyLibraDBClusterAccountDescription(
    req: ModifyLibraDBClusterAccountDescriptionRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterAccountDescriptionResponse) => void
  ): Promise<ModifyLibraDBClusterAccountDescriptionResponse> {
    return this.request("ModifyLibraDBClusterAccountDescription", req, cb)
  }

  /**
   * 此接口（DescribeInstanceSlowQueries）用于查询实例慢日志详情。受到平台返回大小限制，当返回结果过大时，可能会对超过限制的内容进行截断。
   */
  async DescribeInstanceSlowQueries(
    req: DescribeInstanceSlowQueriesRequest,
    cb?: (error: string, rep: DescribeInstanceSlowQueriesResponse) => void
  ): Promise<DescribeInstanceSlowQueriesResponse> {
    return this.request("DescribeInstanceSlowQueries", req, cb)
  }

  /**
   * 该接口(DescribeProxyZoneStocks)查询数据库代理地域库存
   */
  async DescribeProxyZoneStocks(
    req: DescribeProxyZoneStocksRequest,
    cb?: (error: string, rep: DescribeProxyZoneStocksResponse) => void
  ): Promise<DescribeProxyZoneStocksResponse> {
    return this.request("DescribeProxyZoneStocks", req, cb)
  }

  /**
   * 本接口（DescribeParamTemplateDetail）用于查询用户参数模板详情。
   */
  async DescribeParamTemplateDetail(
    req: DescribeParamTemplateDetailRequest,
    cb?: (error: string, rep: DescribeParamTemplateDetailResponse) => void
  ): Promise<DescribeParamTemplateDetailResponse> {
    return this.request("DescribeParamTemplateDetail", req, cb)
  }

  /**
   * 本接口（DescribeClusterDatabases）用于获取集群数据库列表。
   */
  async DescribeClusterDatabases(
    req: DescribeClusterDatabasesRequest,
    cb?: (error: string, rep: DescribeClusterDatabasesResponse) => void
  ): Promise<DescribeClusterDatabasesResponse> {
    return this.request("DescribeClusterDatabases", req, cb)
  }

  /**
   * 本接口（ModifyClusterParam）用于修改集群参数。
   */
  async ModifyClusterParam(
    req: ModifyClusterParamRequest,
    cb?: (error: string, rep: ModifyClusterParamResponse) => void
  ): Promise<ModifyClusterParamResponse> {
    return this.request("ModifyClusterParam", req, cb)
  }

  /**
   * 本接口（CreateClusters）用于新购集群。
   */
  async CreateClusters(
    req: CreateClustersRequest,
    cb?: (error: string, rep: CreateClustersResponse) => void
  ): Promise<CreateClustersResponse> {
    return this.request("CreateClusters", req, cb)
  }

  /**
   * 该接口用于修改用户当前地域的备份文件限制下载来源，可以设置内外网均可下载、仅内网可下载，或内网指定的vpc、ip可以下载。
   */
  async ModifyBackupDownloadUserRestriction(
    req: ModifyBackupDownloadUserRestrictionRequest,
    cb?: (error: string, rep: ModifyBackupDownloadUserRestrictionResponse) => void
  ): Promise<ModifyBackupDownloadUserRestrictionResponse> {
    return this.request("ModifyBackupDownloadUserRestriction", req, cb)
  }

  /**
   * 本接口（CreateAccounts）用于创建用户账号。
   */
  async CreateAccounts(
    req: CreateAccountsRequest,
    cb?: (error: string, rep: CreateAccountsResponse) => void
  ): Promise<CreateAccountsResponse> {
    return this.request("CreateAccounts", req, cb)
  }

  /**
   * 本接口（TransferClusterPrepayToPostpay）用于将预付费集群转为后付费集群
   */
  async TransferClusterPrepayToPostpay(
    req: TransferClusterPrepayToPostpayRequest,
    cb?: (error: string, rep: TransferClusterPrepayToPostpayResponse) => void
  ): Promise<TransferClusterPrepayToPostpayResponse> {
    return this.request("TransferClusterPrepayToPostpay", req, cb)
  }

  /**
   * 本接口（RollbackToNewCluster）用于回档到新集群。
   */
  async RollbackToNewCluster(
    req: RollbackToNewClusterRequest,
    cb?: (error: string, rep: RollbackToNewClusterResponse) => void
  ): Promise<RollbackToNewClusterResponse> {
    return this.request("RollbackToNewCluster", req, cb)
  }

  /**
   * 本接口（CreateResourcePackage）用于新购资源包。
   */
  async CreateResourcePackage(
    req: CreateResourcePackageRequest,
    cb?: (error: string, rep: CreateResourcePackageResponse) => void
  ): Promise<CreateResourcePackageResponse> {
    return this.request("CreateResourcePackage", req, cb)
  }

  /**
   * 本接口(DescribeAuditLogFiles)用于查询云数据库实例的审计日志文件。
   */
  async DescribeAuditLogFiles(
    req: DescribeAuditLogFilesRequest,
    cb?: (error: string, rep: DescribeAuditLogFilesResponse) => void
  ): Promise<DescribeAuditLogFilesResponse> {
    return this.request("DescribeAuditLogFiles", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBClusterAccountPrivileges）用于查询分析集群账号权限
   */
  async DescribeLibraDBClusterAccountPrivileges(
    req: DescribeLibraDBClusterAccountPrivilegesRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterAccountPrivilegesResponse) => void
  ): Promise<DescribeLibraDBClusterAccountPrivilegesResponse> {
    return this.request("DescribeLibraDBClusterAccountPrivileges", req, cb)
  }

  /**
   * 本接口（DeleteClusterDatabase）用于删除数据库。
   */
  async DeleteClusterDatabase(
    req: DeleteClusterDatabaseRequest,
    cb?: (error: string, rep: DeleteClusterDatabaseResponse) => void
  ): Promise<DeleteClusterDatabaseResponse> {
    return this.request("DeleteClusterDatabase", req, cb)
  }

  /**
   * 本接口（SwitchClusterZone）用于切换集群的主备可用区。
   */
  async SwitchClusterZone(
    req: SwitchClusterZoneRequest,
    cb?: (error: string, rep: SwitchClusterZoneResponse) => void
  ): Promise<SwitchClusterZoneResponse> {
    return this.request("SwitchClusterZone", req, cb)
  }

  /**
   * 本接口（DeleteLibraDBClusterAccounts）用于删除分析集群账号
   */
  async DeleteLibraDBClusterAccounts(
    req: DeleteLibraDBClusterAccountsRequest,
    cb?: (error: string, rep: DeleteLibraDBClusterAccountsResponse) => void
  ): Promise<DeleteLibraDBClusterAccountsResponse> {
    return this.request("DeleteLibraDBClusterAccounts", req, cb)
  }

  /**
   * 查询集群内所有的周期弹性策略
   */
  async DescribeClusterPeriodScalePolicy(
    req: DescribeClusterPeriodScalePolicyRequest,
    cb?: (error: string, rep: DescribeClusterPeriodScalePolicyResponse) => void
  ): Promise<DescribeClusterPeriodScalePolicyResponse> {
    return this.request("DescribeClusterPeriodScalePolicy", req, cb)
  }

  /**
   * 本接口（ModifyMaintainPeriodConfig）用于修改维护时间配置。
   */
  async ModifyMaintainPeriodConfig(
    req: ModifyMaintainPeriodConfigRequest,
    cb?: (error: string, rep: ModifyMaintainPeriodConfigResponse) => void
  ): Promise<ModifyMaintainPeriodConfigResponse> {
    return this.request("ModifyMaintainPeriodConfig", req, cb)
  }

  /**
   * 本接口(IsolateLibraDBInstance)用于隔离的只读分析引擎实例。
   */
  async IsolateLibraDBInstance(
    req: IsolateLibraDBInstanceRequest,
    cb?: (error: string, rep: IsolateLibraDBInstanceResponse) => void
  ): Promise<IsolateLibraDBInstanceResponse> {
    return this.request("IsolateLibraDBInstance", req, cb)
  }

  /**
   * 本接口（AddInstances）用于集群添加实例。
   */
  async AddInstances(
    req: AddInstancesRequest,
    cb?: (error: string, rep: AddInstancesResponse) => void
  ): Promise<AddInstancesResponse> {
    return this.request("AddInstances", req, cb)
  }

  /**
   * 本接口（ResumeServerless）用于恢复 serverless 集群（启动暂停的集群）。
   */
  async ResumeServerless(
    req: ResumeServerlessRequest,
    cb?: (error: string, rep: ResumeServerlessResponse) => void
  ): Promise<ResumeServerlessResponse> {
    return this.request("ResumeServerless", req, cb)
  }

  /**
   * 本接口（ModifyInstanceUpgradeLimitDays）用于修改实例内核小版本的升级限制时间。
   */
  async ModifyInstanceUpgradeLimitDays(
    req: ModifyInstanceUpgradeLimitDaysRequest,
    cb?: (error: string, rep: ModifyInstanceUpgradeLimitDaysResponse) => void
  ): Promise<ModifyInstanceUpgradeLimitDaysResponse> {
    return this.request("ModifyInstanceUpgradeLimitDays", req, cb)
  }

  /**
   * 本接口（DeleteAccounts）用于删除用户账号。
   */
  async DeleteAccounts(
    req: DeleteAccountsRequest,
    cb?: (error: string, rep: DeleteAccountsResponse) => void
  ): Promise<DeleteAccountsResponse> {
    return this.request("DeleteAccounts", req, cb)
  }

  /**
   * 本接口（RevokeAccountPrivileges）用于批量回收账号权限。
   */
  async RevokeAccountPrivileges(
    req: RevokeAccountPrivilegesRequest,
    cb?: (error: string, rep: RevokeAccountPrivilegesResponse) => void
  ): Promise<RevokeAccountPrivilegesResponse> {
    return this.request("RevokeAccountPrivileges", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBClusterAccountPrivilege）用于修改分析集群账号权限
   */
  async ModifyLibraDBClusterAccountPrivilege(
    req: ModifyLibraDBClusterAccountPrivilegeRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterAccountPrivilegeResponse) => void
  ): Promise<ModifyLibraDBClusterAccountPrivilegeResponse> {
    return this.request("ModifyLibraDBClusterAccountPrivilege", req, cb)
  }

  /**
   * 根据操作类型查询实例规格
   */
  async DescribeInstanceSpecsByOperationType(
    req: DescribeInstanceSpecsByOperationTypeRequest,
    cb?: (error: string, rep: DescribeInstanceSpecsByOperationTypeResponse) => void
  ): Promise<DescribeInstanceSpecsByOperationTypeResponse> {
    return this.request("DescribeInstanceSpecsByOperationType", req, cb)
  }

  /**
   * 开通集群透明加密
   */
  async OpenClusterTransparentEncrypt(
    req: OpenClusterTransparentEncryptRequest,
    cb?: (error: string, rep: OpenClusterTransparentEncryptResponse) => void
  ): Promise<OpenClusterTransparentEncryptResponse> {
    return this.request("OpenClusterTransparentEncrypt", req, cb)
  }

  /**
   * 修改分析集群项目 ID
   */
  async ModifyLibraDBClusterProject(
    req: ModifyLibraDBClusterProjectRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterProjectResponse) => void
  ): Promise<ModifyLibraDBClusterProjectResponse> {
    return this.request("ModifyLibraDBClusterProject", req, cb)
  }

  /**
   * 本接口（DescribeParamTemplates）用于查询用户指定产品下的所有参数模板信息。
   */
  async DescribeParamTemplates(
    req: DescribeParamTemplatesRequest,
    cb?: (error: string, rep: DescribeParamTemplatesResponse) => void
  ): Promise<DescribeParamTemplatesResponse> {
    return this.request("DescribeParamTemplates", req, cb)
  }

  /**
   * 本接口（DeleteBackup）用于为集群删除手动备份，无法删除自动备份。
   */
  async DeleteBackup(
    req: DeleteBackupRequest,
    cb?: (error: string, rep: DeleteBackupResponse) => void
  ): Promise<DeleteBackupResponse> {
    return this.request("DeleteBackup", req, cb)
  }

  /**
   * 重启只读分析引擎
   */
  async RestartLibraDBInstance(
    req: RestartLibraDBInstanceRequest,
    cb?: (error: string, rep: RestartLibraDBInstanceResponse) => void
  ): Promise<RestartLibraDBInstanceResponse> {
    return this.request("RestartLibraDBInstance", req, cb)
  }

  /**
   * 批量删除备份保险箱
   */
  async DeleteVaults(
    req: DeleteVaultsRequest,
    cb?: (error: string, rep: DeleteVaultsResponse) => void
  ): Promise<DeleteVaultsResponse> {
    return this.request("DeleteVaults", req, cb)
  }

  /**
   * 查询serverless策略
   */
  async DescribeServerlessStrategy(
    req: DescribeServerlessStrategyRequest,
    cb?: (error: string, rep: DescribeServerlessStrategyResponse) => void
  ): Promise<DescribeServerlessStrategyResponse> {
    return this.request("DescribeServerlessStrategy", req, cb)
  }

  /**
   * 本接口（PauseServerless）用于暂停 serverless 集群。
   */
  async PauseServerless(
    req: PauseServerlessRequest,
    cb?: (error: string, rep: PauseServerlessResponse) => void
  ): Promise<PauseServerlessResponse> {
    return this.request("PauseServerless", req, cb)
  }

  /**
   * 本接口（ModifyAccountHost）用于修改账号主机。
   */
  async ModifyAccountHost(
    req: ModifyAccountHostRequest,
    cb?: (error: string, rep: ModifyAccountHostResponse) => void
  ): Promise<ModifyAccountHostResponse> {
    return this.request("ModifyAccountHost", req, cb)
  }

  /**
   * 本接口（ResetAccountPassword）用于修改数据库账号密码。
   */
  async ResetAccountPassword(
    req: ResetAccountPasswordRequest,
    cb?: (error: string, rep: ResetAccountPasswordResponse) => void
  ): Promise<ResetAccountPasswordResponse> {
    return this.request("ResetAccountPassword", req, cb)
  }

  /**
   * 本接口(DescribeInstanceDetail)用于查询实例详情。
   */
  async DescribeInstanceDetail(
    req: DescribeInstanceDetailRequest,
    cb?: (error: string, rep: DescribeInstanceDetailResponse) => void
  ): Promise<DescribeInstanceDetailResponse> {
    return this.request("DescribeInstanceDetail", req, cb)
  }

  /**
   * 本接口（DescribeAuditInstanceList）用于获取数据库审计的实例列表。
   */
  async DescribeAuditInstanceList(
    req: DescribeAuditInstanceListRequest,
    cb?: (error: string, rep: DescribeAuditInstanceListResponse) => void
  ): Promise<DescribeAuditInstanceListResponse> {
    return this.request("DescribeAuditInstanceList", req, cb)
  }

  /**
   * 本接口（GrantAccountPrivileges）用于批量授权账号权限。
   */
  async GrantAccountPrivileges(
    req: GrantAccountPrivilegesRequest,
    cb?: (error: string, rep: GrantAccountPrivilegesResponse) => void
  ): Promise<GrantAccountPrivilegesResponse> {
    return this.request("GrantAccountPrivileges", req, cb)
  }

  /**
   * 本接口（DescribeRollbackTimeRange）用于查询回档时间范围。
   */
  async DescribeRollbackTimeRange(
    req: DescribeRollbackTimeRangeRequest,
    cb?: (error: string, rep: DescribeRollbackTimeRangeResponse) => void
  ): Promise<DescribeRollbackTimeRangeResponse> {
    return this.request("DescribeRollbackTimeRange", req, cb)
  }

  /**
   * 本接口（DescribeFlow）用于查询任务流信息。
   */
  async DescribeFlow(
    req: DescribeFlowRequest,
    cb?: (error: string, rep: DescribeFlowResponse) => void
  ): Promise<DescribeFlowResponse> {
    return this.request("DescribeFlow", req, cb)
  }

  /**
   * 本接口（ModifyInstanceParam）用于修改实例参数。
   */
  async ModifyInstanceParam(
    req: ModifyInstanceParamRequest,
    cb?: (error: string, rep: ModifyInstanceParamResponse) => void
  ): Promise<ModifyInstanceParamResponse> {
    return this.request("ModifyInstanceParam", req, cb)
  }

  /**
   * 本接口（DescribeInstanceCLSLogDelivery）用于查询实例日志投递信息。
   */
  async DescribeInstanceCLSLogDelivery(
    req: DescribeInstanceCLSLogDeliveryRequest,
    cb?: (error: string, rep: DescribeInstanceCLSLogDeliveryResponse) => void
  ): Promise<DescribeInstanceCLSLogDeliveryResponse> {
    return this.request("DescribeInstanceCLSLogDelivery", req, cb)
  }

  /**
   * 本接口（SwitchProxyVpc）用于更换数据库代理vpc。
   */
  async SwitchProxyVpc(
    req: SwitchProxyVpcRequest,
    cb?: (error: string, rep: SwitchProxyVpcResponse) => void
  ): Promise<SwitchProxyVpcResponse> {
    return this.request("SwitchProxyVpc", req, cb)
  }

  /**
   * 修改集群级别
   */
  async ModifyClusterLevel(
    req: ModifyClusterLevelRequest,
    cb?: (error: string, rep: ModifyClusterLevelResponse) => void
  ): Promise<ModifyClusterLevelResponse> {
    return this.request("ModifyClusterLevel", req, cb)
  }

  /**
   * 本接口（BindClusterResourcePackages）用于为集群绑定资源包。
   */
  async BindClusterResourcePackages(
    req: BindClusterResourcePackagesRequest,
    cb?: (error: string, rep: BindClusterResourcePackagesResponse) => void
  ): Promise<BindClusterResourcePackagesResponse> {
    return this.request("BindClusterResourcePackages", req, cb)
  }

  /**
   * 查询Serverless实例可选规格
   */
  async DescribeServerlessInstanceSpecs(
    req: DescribeServerlessInstanceSpecsRequest,
    cb?: (error: string, rep: DescribeServerlessInstanceSpecsResponse) => void
  ): Promise<DescribeServerlessInstanceSpecsResponse> {
    return this.request("DescribeServerlessInstanceSpecs", req, cb)
  }

  /**
   * 本接口（DescribeAuditLogs）用于查询数据库审计日志。
   */
  async DescribeAuditLogs(
    req: DescribeAuditLogsRequest,
    cb?: (error: string, rep: DescribeAuditLogsResponse) => void
  ): Promise<DescribeAuditLogsResponse> {
    return this.request("DescribeAuditLogs", req, cb)
  }

  /**
   * 本接口（DescribeSaveBackupClusters）用于查询遗留备份集群信息。
   */
  async DescribeSaveBackupClusters(
    req: DescribeSaveBackupClustersRequest,
    cb?: (error: string, rep: DescribeSaveBackupClustersResponse) => void
  ): Promise<DescribeSaveBackupClustersResponse> {
    return this.request("DescribeSaveBackupClusters", req, cb)
  }

  /**
   * 本接口（DeleteClusterSaveBackup）用于为集群删除遗留备份
   */
  async DeleteClusterSaveBackup(
    req: DeleteClusterSaveBackupRequest,
    cb?: (error: string, rep: DeleteClusterSaveBackupResponse) => void
  ): Promise<DeleteClusterSaveBackupResponse> {
    return this.request("DeleteClusterSaveBackup", req, cb)
  }

  /**
   * 本接口（UnbindClusterResourcePackages）用于解除资源包与集群之间的绑定关系。
   */
  async UnbindClusterResourcePackages(
    req: UnbindClusterResourcePackagesRequest,
    cb?: (error: string, rep: UnbindClusterResourcePackagesResponse) => void
  ): Promise<UnbindClusterResourcePackagesResponse> {
    return this.request("UnbindClusterResourcePackages", req, cb)
  }

  /**
   * 本接口（DescribeProxies）用于查询数据库代理列表。
   */
  async DescribeProxies(
    req: DescribeProxiesRequest,
    cb?: (error: string, rep: DescribeProxiesResponse) => void
  ): Promise<DescribeProxiesResponse> {
    return this.request("DescribeProxies", req, cb)
  }

  /**
   * 本接口（ModifySnapBackupCrossRegionConfig）用于修改指定集群的快照备份跨地域配置。
   */
  async ModifySnapBackupCrossRegionConfig(
    req: ModifySnapBackupCrossRegionConfigRequest,
    cb?: (error: string, rep: ModifySnapBackupCrossRegionConfigResponse) => void
  ): Promise<ModifySnapBackupCrossRegionConfigResponse> {
    return this.request("ModifySnapBackupCrossRegionConfig", req, cb)
  }

  /**
   * 本接口(OfflineLibraDBInstance)用于下线的只读分析引擎实例。
   */
  async OfflineLibraDBInstance(
    req: OfflineLibraDBInstanceRequest,
    cb?: (error: string, rep: OfflineLibraDBInstanceResponse) => void
  ): Promise<OfflineLibraDBInstanceResponse> {
    return this.request("OfflineLibraDBInstance", req, cb)
  }

  /**
   * 本接口（OpenWan）用于开通外网。
   */
  async OpenWan(
    req: OpenWanRequest,
    cb?: (error: string, rep: OpenWanResponse) => void
  ): Promise<OpenWanResponse> {
    return this.request("OpenWan", req, cb)
  }

  /**
   * 本接口（AddLibraDBInstances）用于集群添加只读分析引擎
   */
  async AddLibraDBInstances(
    req: AddLibraDBInstancesRequest,
    cb?: (error: string, rep: AddLibraDBInstancesResponse) => void
  ): Promise<AddLibraDBInstancesResponse> {
    return this.request("AddLibraDBInstances", req, cb)
  }

  /**
   * 本接口（ActivateLibraDBInstance）用于解除已隔离的只读分析引擎实例。
   */
  async ActivateLibraDBInstance(
    req: ActivateLibraDBInstanceRequest,
    cb?: (error: string, rep: ActivateLibraDBInstanceResponse) => void
  ): Promise<ActivateLibraDBInstanceResponse> {
    return this.request("ActivateLibraDBInstance", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBClusterAccountHost）用于修改分析集群账号的可登录主机信息
   */
  async ModifyLibraDBClusterAccountHost(
    req: ModifyLibraDBClusterAccountHostRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterAccountHostResponse) => void
  ): Promise<ModifyLibraDBClusterAccountHostResponse> {
    return this.request("ModifyLibraDBClusterAccountHost", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBClusterAccountAllPrivileges）用于查询分析集群账号全部权限
   */
  async DescribeLibraDBClusterAccountAllPrivileges(
    req: DescribeLibraDBClusterAccountAllPrivilegesRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterAccountAllPrivilegesResponse) => void
  ): Promise<DescribeLibraDBClusterAccountAllPrivilegesResponse> {
    return this.request("DescribeLibraDBClusterAccountAllPrivileges", req, cb)
  }

  /**
   * 本接口（InquirePriceCreate）用于新购集群的价格查询。
   */
  async InquirePriceCreate(
    req: InquirePriceCreateRequest,
    cb?: (error: string, rep: InquirePriceCreateResponse) => void
  ): Promise<InquirePriceCreateResponse> {
    return this.request("InquirePriceCreate", req, cb)
  }

  /**
   * 本接口（AssociateSecurityGroups）用于安全组批量绑定云资源。
   */
  async AssociateSecurityGroups(
    req: AssociateSecurityGroupsRequest,
    cb?: (error: string, rep: AssociateSecurityGroupsResponse) => void
  ): Promise<AssociateSecurityGroupsResponse> {
    return this.request("AssociateSecurityGroups", req, cb)
  }

  /**
   * 本接口(DescribeLibraDBInstanceSpecs)用于查询只读分析引擎在该地域支持的规格列表信息
   */
  async DescribeLibraDBInstanceSpecs(
    req?: DescribeLibraDBInstanceSpecsRequest,
    cb?: (error: string, rep: DescribeLibraDBInstanceSpecsResponse) => void
  ): Promise<DescribeLibraDBInstanceSpecsResponse> {
    return this.request("DescribeLibraDBInstanceSpecs", req, cb)
  }

  /**
   * 本接口（DescribeClusterReadOnly）用于查询集群只读开关。
   */
  async DescribeClusterReadOnly(
    req: DescribeClusterReadOnlyRequest,
    cb?: (error: string, rep: DescribeClusterReadOnlyResponse) => void
  ): Promise<DescribeClusterReadOnlyResponse> {
    return this.request("DescribeClusterReadOnly", req, cb)
  }

  /**
   * 本接口（DescribeResourcePackageSaleSpec）用于查询资源包规格。
   */
  async DescribeResourcePackageSaleSpec(
    req: DescribeResourcePackageSaleSpecRequest,
    cb?: (error: string, rep: DescribeResourcePackageSaleSpecResponse) => void
  ): Promise<DescribeResourcePackageSaleSpecResponse> {
    return this.request("DescribeResourcePackageSaleSpec", req, cb)
  }

  /**
   * 本接口（ModifyAccountPrivileges）用于修改账号库表权限。
   */
  async ModifyAccountPrivileges(
    req: ModifyAccountPrivilegesRequest,
    cb?: (error: string, rep: ModifyAccountPrivilegesResponse) => void
  ): Promise<ModifyAccountPrivilegesResponse> {
    return this.request("ModifyAccountPrivileges", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBForwardConfig）用于查询分析引擎转发参数
   */
  async DescribeLibraDBForwardConfig(
    req: DescribeLibraDBForwardConfigRequest,
    cb?: (error: string, rep: DescribeLibraDBForwardConfigResponse) => void
  ): Promise<DescribeLibraDBForwardConfigResponse> {
    return this.request("DescribeLibraDBForwardConfig", req, cb)
  }

  /**
   * 本接口（DescribeAuditRuleWithInstanceIds）用于获取实例的审计规则。
   */
  async DescribeAuditRuleWithInstanceIds(
    req: DescribeAuditRuleWithInstanceIdsRequest,
    cb?: (error: string, rep: DescribeAuditRuleWithInstanceIdsResponse) => void
  ): Promise<DescribeAuditRuleWithInstanceIdsResponse> {
    return this.request("DescribeAuditRuleWithInstanceIds", req, cb)
  }

  /**
   * 查询实例SSL状态
   */
  async DescribeSSLStatus(
    req: DescribeSSLStatusRequest,
    cb?: (error: string, rep: DescribeSSLStatusResponse) => void
  ): Promise<DescribeSSLStatusResponse> {
    return this.request("DescribeSSLStatus", req, cb)
  }

  /**
   * 此接口（ExportInstanceErrorLogs）用于导出实例错误日志。
   */
  async ExportInstanceErrorLogs(
    req: ExportInstanceErrorLogsRequest,
    cb?: (error: string, rep: ExportInstanceErrorLogsResponse) => void
  ): Promise<ExportInstanceErrorLogsResponse> {
    return this.request("ExportInstanceErrorLogs", req, cb)
  }

  /**
   * 本接口（AddClusterSlaveZone）用于对集群开启多可用区部署。
   */
  async AddClusterSlaveZone(
    req: AddClusterSlaveZoneRequest,
    cb?: (error: string, rep: AddClusterSlaveZoneResponse) => void
  ): Promise<AddClusterSlaveZoneResponse> {
    return this.request("AddClusterSlaveZone", req, cb)
  }

  /**
   * 此接口（ModifyBackupName）用于修改备份文件备注名。
   */
  async ModifyBackupName(
    req: ModifyBackupNameRequest,
    cb?: (error: string, rep: ModifyBackupNameResponse) => void
  ): Promise<ModifyBackupNameResponse> {
    return this.request("ModifyBackupName", req, cb)
  }

  /**
   * 本接口（DescribeAccounts）用于查询数据库账号列表。
   */
  async DescribeAccounts(
    req: DescribeAccountsRequest,
    cb?: (error: string, rep: DescribeAccountsResponse) => void
  ): Promise<DescribeAccountsResponse> {
    return this.request("DescribeAccounts", req, cb)
  }

  /**
   * 本接口（CheckCreateLibraDBInstance）用于校验集群是否可以添加只读分析引擎实例
   */
  async CheckCreateLibraDBInstance(
    req: CheckCreateLibraDBInstanceRequest,
    cb?: (error: string, rep: CheckCreateLibraDBInstanceResponse) => void
  ): Promise<CheckCreateLibraDBInstanceResponse> {
    return this.request("CheckCreateLibraDBInstance", req, cb)
  }

  /**
   * 本接口（SetRenewFlag）用于设置实例的自动续费功能。
   */
  async SetRenewFlag(
    req: SetRenewFlagRequest,
    cb?: (error: string, rep: SetRenewFlagResponse) => void
  ): Promise<SetRenewFlagResponse> {
    return this.request("SetRenewFlag", req, cb)
  }

  /**
   * 本接口（DescribeClusterStorageAutoExpand）用于查询自动库容配置。
   */
  async DescribeClusterStorageAutoExpand(
    req: DescribeClusterStorageAutoExpandRequest,
    cb?: (error: string, rep: DescribeClusterStorageAutoExpandResponse) => void
  ): Promise<DescribeClusterStorageAutoExpandResponse> {
    return this.request("DescribeClusterStorageAutoExpand", req, cb)
  }

  /**
   * 本接口（InquirePriceRenew）用于查询续费集群价格。
   */
  async InquirePriceRenew(
    req: InquirePriceRenewRequest,
    cb?: (error: string, rep: InquirePriceRenewResponse) => void
  ): Promise<InquirePriceRenewResponse> {
    return this.request("InquirePriceRenew", req, cb)
  }

  /**
   * 本接口（DescribeIntegrateTask）用于查询集群任务。
   */
  async DescribeIntegrateTask(
    req: DescribeIntegrateTaskRequest,
    cb?: (error: string, rep: DescribeIntegrateTaskResponse) => void
  ): Promise<DescribeIntegrateTaskResponse> {
    return this.request("DescribeIntegrateTask", req, cb)
  }

  /**
   * 本接口（StartCLSDelivery）用于开启日志投递功能。
   */
  async StartCLSDelivery(
    req: StartCLSDeliveryRequest,
    cb?: (error: string, rep: StartCLSDeliveryResponse) => void
  ): Promise<StartCLSDeliveryResponse> {
    return this.request("StartCLSDelivery", req, cb)
  }

  /**
   * 取消Serverless集群的弹性计划
   */
  async CancelClusterServerlessScalePlan(
    req: CancelClusterServerlessScalePlanRequest,
    cb?: (error: string, rep: CancelClusterServerlessScalePlanResponse) => void
  ): Promise<CancelClusterServerlessScalePlanResponse> {
    return this.request("CancelClusterServerlessScalePlan", req, cb)
  }

  /**
   * 创建备份保险箱
   */
  async CreateVault(
    req: CreateVaultRequest,
    cb?: (error: string, rep: CreateVaultResponse) => void
  ): Promise<CreateVaultResponse> {
    return this.request("CreateVault", req, cb)
  }

  /**
   * 本接口(DescribeSQLExecutionPlan)用于查询执行计划详情
   */
  async DescribeSQLExecutionPlan(
    req: DescribeSQLExecutionPlanRequest,
    cb?: (error: string, rep: DescribeSQLExecutionPlanResponse) => void
  ): Promise<DescribeSQLExecutionPlanResponse> {
    return this.request("DescribeSQLExecutionPlan", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBForwardConfig）用于查看分析集群库表映射关系
   */
  async DescribeLibraDBClusterTableMapping(
    req: DescribeLibraDBClusterTableMappingRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterTableMappingResponse) => void
  ): Promise<DescribeLibraDBClusterTableMappingResponse> {
    return this.request("DescribeLibraDBClusterTableMapping", req, cb)
  }

  /**
   * 该接口用户查询当前地域用户设置的默认备份下载来源限制
   */
  async DescribeBackupDownloadRestriction(
    req: DescribeBackupDownloadRestrictionRequest,
    cb?: (error: string, rep: DescribeBackupDownloadRestrictionResponse) => void
  ): Promise<DescribeBackupDownloadRestrictionResponse> {
    return this.request("DescribeBackupDownloadRestriction", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBDataSource）用于查询分析集群的源实例信息
   */
  async DescribeLibraDBDataSource(
    req: DescribeLibraDBDataSourceRequest,
    cb?: (error: string, rep: DescribeLibraDBDataSourceResponse) => void
  ): Promise<DescribeLibraDBDataSourceResponse> {
    return this.request("DescribeLibraDBDataSource", req, cb)
  }

  /**
   * 获取table列表
   */
  async DescribeClusterDatabaseTables(
    req: DescribeClusterDatabaseTablesRequest,
    cb?: (error: string, rep: DescribeClusterDatabaseTablesResponse) => void
  ): Promise<DescribeClusterDatabaseTablesResponse> {
    return this.request("DescribeClusterDatabaseTables", req, cb)
  }

  /**
   * 解除分析集群隔离状态
   */
  async ActivateLibraDBCluster(
    req: ActivateLibraDBClusterRequest,
    cb?: (error: string, rep: ActivateLibraDBClusterResponse) => void
  ): Promise<ActivateLibraDBClusterResponse> {
    return this.request("ActivateLibraDBCluster", req, cb)
  }

  /**
   * 计算修改备份保留时长后将会过期删除的备份文件列表
   */
  async CalculateBackupSaveSecExpires(
    req: CalculateBackupSaveSecExpiresRequest,
    cb?: (error: string, rep: CalculateBackupSaveSecExpiresResponse) => void
  ): Promise<CalculateBackupSaveSecExpiresResponse> {
    return this.request("CalculateBackupSaveSecExpires", req, cb)
  }

  /**
   * 查询集群设置的serverless弹性配置
   */
  async DescribeInstanceServerlessQuota(
    req: DescribeInstanceServerlessQuotaRequest,
    cb?: (error: string, rep: DescribeInstanceServerlessQuotaResponse) => void
  ): Promise<DescribeInstanceServerlessQuotaResponse> {
    return this.request("DescribeInstanceServerlessQuota", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBSlowLogs）为只读分析引擎的慢 SQL 明细查询接口
   */
  async DescribeLibraDBSlowLogs(
    req: DescribeLibraDBSlowLogsRequest,
    cb?: (error: string, rep: DescribeLibraDBSlowLogsResponse) => void
  ): Promise<DescribeLibraDBSlowLogsResponse> {
    return this.request("DescribeLibraDBSlowLogs", req, cb)
  }

  /**
   * 本接口（DescribeBackupList）用于查询集群的备份文件列表。
   */
  async DescribeBackupList(
    req: DescribeBackupListRequest,
    cb?: (error: string, rep: DescribeBackupListResponse) => void
  ): Promise<DescribeBackupListResponse> {
    return this.request("DescribeBackupList", req, cb)
  }

  /**
   * 本接口（TransferStoragePrepayToPostpay）用于将预付费存储转为后付费存储
   */
  async TransferStoragePrepayToPostpay(
    req: TransferStoragePrepayToPostpayRequest,
    cb?: (error: string, rep: TransferStoragePrepayToPostpayResponse) => void
  ): Promise<TransferStoragePrepayToPostpayResponse> {
    return this.request("TransferStoragePrepayToPostpay", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBClusterAccounts）用于查询分析集群账号
   */
  async DescribeLibraDBClusterAccounts(
    req: DescribeLibraDBClusterAccountsRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterAccountsResponse) => void
  ): Promise<DescribeLibraDBClusterAccountsResponse> {
    return this.request("DescribeLibraDBClusterAccounts", req, cb)
  }

  /**
   * 本接口(ModifyAccountDescription)用于修改数据库账号描述信息。
   */
  async ModifyAccountDescription(
    req: ModifyAccountDescriptionRequest,
    cb?: (error: string, rep: ModifyAccountDescriptionResponse) => void
  ): Promise<ModifyAccountDescriptionResponse> {
    return this.request("ModifyAccountDescription", req, cb)
  }

  /**
   * 修改serverless策略
   */
  async ModifyServerlessStrategy(
    req: ModifyServerlessStrategyRequest,
    cb?: (error: string, rep: ModifyServerlessStrategyResponse) => void
  ): Promise<ModifyServerlessStrategyResponse> {
    return this.request("ModifyServerlessStrategy", req, cb)
  }

  /**
   * 本接口（CreateClusterDatabase）用于创建数据库。
   */
  async CreateClusterDatabase(
    req: CreateClusterDatabaseRequest,
    cb?: (error: string, rep: CreateClusterDatabaseResponse) => void
  ): Promise<CreateClusterDatabaseResponse> {
    return this.request("CreateClusterDatabase", req, cb)
  }

  /**
   * 本接口（OpenAuditService）用于为实例开通数据库审计服务。
   */
  async OpenAuditService(
    req: OpenAuditServiceRequest,
    cb?: (error: string, rep: OpenAuditServiceResponse) => void
  ): Promise<OpenAuditServiceResponse> {
    return this.request("OpenAuditService", req, cb)
  }

  /**
   * 本接口（ModifyClusterReadOnly）用于修改集群只读开关。
   */
  async ModifyClusterReadOnly(
    req: ModifyClusterReadOnlyRequest,
    cb?: (error: string, rep: ModifyClusterReadOnlyResponse) => void
  ): Promise<ModifyClusterReadOnlyResponse> {
    return this.request("ModifyClusterReadOnly", req, cb)
  }

  /**
   * 本接口（DeleteAuditLogFile）用于删除云数据库实例的审计日志文件。
   */
  async DeleteAuditLogFile(
    req: DeleteAuditLogFileRequest,
    cb?: (error: string, rep: DeleteAuditLogFileResponse) => void
  ): Promise<DeleteAuditLogFileResponse> {
    return this.request("DeleteAuditLogFile", req, cb)
  }

  /**
   * 本接口（DescribeAuditRuleTemplates）用于查询审计规则模板信息。
   */
  async DescribeAuditRuleTemplates(
    req: DescribeAuditRuleTemplatesRequest,
    cb?: (error: string, rep: DescribeAuditRuleTemplatesResponse) => void
  ): Promise<DescribeAuditRuleTemplatesResponse> {
    return this.request("DescribeAuditRuleTemplates", req, cb)
  }

  /**
   * 本接口（DescribeResourcePackageDetail）用于查询资源包使用详情。
   */
  async DescribeResourcePackageDetail(
    req: DescribeResourcePackageDetailRequest,
    cb?: (error: string, rep: DescribeResourcePackageDetailResponse) => void
  ): Promise<DescribeResourcePackageDetailResponse> {
    return this.request("DescribeResourcePackageDetail", req, cb)
  }

  /**
   * 本接口（ModifyBackupConfig）用于修改指定集群的备份配置。
   */
  async ModifyBackupConfig(
    req: ModifyBackupConfigRequest,
    cb?: (error: string, rep: ModifyBackupConfigResponse) => void
  ): Promise<ModifyBackupConfigResponse> {
    return this.request("ModifyBackupConfig", req, cb)
  }

  /**
   * 本接口（ModifyLibraDBClusterDataSource）用于修改 TDSQL-C 分析集群数据源
   */
  async ModifyLibraDBClusterDataSource(
    req: ModifyLibraDBClusterDataSourceRequest,
    cb?: (error: string, rep: ModifyLibraDBClusterDataSourceResponse) => void
  ): Promise<ModifyLibraDBClusterDataSourceResponse> {
    return this.request("ModifyLibraDBClusterDataSource", req, cb)
  }

  /**
   * 查询RedoLog备份
   */
  async DescribeRedoLogListByVault(
    req: DescribeRedoLogListByVaultRequest,
    cb?: (error: string, rep: DescribeRedoLogListByVaultResponse) => void
  ): Promise<DescribeRedoLogListByVaultResponse> {
    return this.request("DescribeRedoLogListByVault", req, cb)
  }

  /**
   * 本接口(DescribeInstances)用于查询实例列表。
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 该接口（DescribeBinlogConfig）用于查询binlog配置
   */
  async DescribeBinlogConfig(
    req: DescribeBinlogConfigRequest,
    cb?: (error: string, rep: DescribeBinlogConfigResponse) => void
  ): Promise<DescribeBinlogConfigResponse> {
    return this.request("DescribeBinlogConfig", req, cb)
  }

  /**
   * 从备份保险箱中删除指定的备份文件
   */
  async DeleteBackupVault(
    req: DeleteBackupVaultRequest,
    cb?: (error: string, rep: DeleteBackupVaultResponse) => void
  ): Promise<DeleteBackupVaultResponse> {
    return this.request("DeleteBackupVault", req, cb)
  }

  /**
   * 此接口（InquirePriceMultiSpec）用于批量询价
   */
  async InquirePriceMultiSpec(
    req: InquirePriceMultiSpecRequest,
    cb?: (error: string, rep: InquirePriceMultiSpecResponse) => void
  ): Promise<InquirePriceMultiSpecResponse> {
    return this.request("InquirePriceMultiSpec", req, cb)
  }

  /**
   * 本接口（UpgradeClusterVersion）用于更新内核小版本。
   */
  async UpgradeClusterVersion(
    req: UpgradeClusterVersionRequest,
    cb?: (error: string, rep: UpgradeClusterVersionResponse) => void
  ): Promise<UpgradeClusterVersionResponse> {
    return this.request("UpgradeClusterVersion", req, cb)
  }

  /**
   * 开启SSL加密
   */
  async OpenSSL(
    req: OpenSSLRequest,
    cb?: (error: string, rep: OpenSSLResponse) => void
  ): Promise<OpenSSLResponse> {
    return this.request("OpenSSL", req, cb)
  }

  /**
   * 本接口（DescribeResourcePackageList）用于查询资源包列表。
   */
  async DescribeResourcePackageList(
    req: DescribeResourcePackageListRequest,
    cb?: (error: string, rep: DescribeResourcePackageListResponse) => void
  ): Promise<DescribeResourcePackageListResponse> {
    return this.request("DescribeResourcePackageList", req, cb)
  }

  /**
   * 本接口（DescribeClusterParams）用于查询集群参数。
   */
  async DescribeClusterParams(
    req: DescribeClusterParamsRequest,
    cb?: (error: string, rep: DescribeClusterParamsResponse) => void
  ): Promise<DescribeClusterParamsResponse> {
    return this.request("DescribeClusterParams", req, cb)
  }

  /**
   * 修改分析集群账号密码
   */
  async ResetLibraDBClusterAccountPassword(
    req: ResetLibraDBClusterAccountPasswordRequest,
    cb?: (error: string, rep: ResetLibraDBClusterAccountPasswordResponse) => void
  ): Promise<ResetLibraDBClusterAccountPasswordResponse> {
    return this.request("ResetLibraDBClusterAccountPassword", req, cb)
  }

  /**
   * 本接口（CreateProxyEndPoints）用于批量创建数据库代理连接点。
   */
  async CreateProxyEndPoints(
    req: CreateProxyEndPointsRequest,
    cb?: (error: string, rep: CreateProxyEndPointsResponse) => void
  ): Promise<CreateProxyEndPointsResponse> {
    return this.request("CreateProxyEndPoints", req, cb)
  }

  /**
   * 本接口（RefundResourcePackage）用于资源包退款。
   */
  async RefundResourcePackage(
    req: RefundResourcePackageRequest,
    cb?: (error: string, rep: RefundResourcePackageResponse) => void
  ): Promise<RefundResourcePackageResponse> {
    return this.request("RefundResourcePackage", req, cb)
  }

  /**
   * 本接口(ModifyInstanceName)用于修改实例名称。
   */
  async ModifyInstanceName(
    req: ModifyInstanceNameRequest,
    cb?: (error: string, rep: ModifyInstanceNameResponse) => void
  ): Promise<ModifyInstanceNameResponse> {
    return this.request("ModifyInstanceName", req, cb)
  }

  /**
   * 本接口（DescribeMaintainPeriod）用于查询实例维护时间窗。
   */
  async DescribeMaintainPeriod(
    req: DescribeMaintainPeriodRequest,
    cb?: (error: string, rep: DescribeMaintainPeriodResponse) => void
  ): Promise<DescribeMaintainPeriodResponse> {
    return this.request("DescribeMaintainPeriod", req, cb)
  }

  /**
   * 资源包使用明细导出
   */
  async ExportResourcePackageDeductDetails(
    req: ExportResourcePackageDeductDetailsRequest,
    cb?: (error: string, rep: ExportResourcePackageDeductDetailsResponse) => void
  ): Promise<ExportResourcePackageDeductDetailsResponse> {
    return this.request("ExportResourcePackageDeductDetails", req, cb)
  }

  /**
   * 本接口（DescribeClusterDetailDatabases）用于查询数据库列表。
   */
  async DescribeClusterDetailDatabases(
    req: DescribeClusterDetailDatabasesRequest,
    cb?: (error: string, rep: DescribeClusterDetailDatabasesResponse) => void
  ): Promise<DescribeClusterDetailDatabasesResponse> {
    return this.request("DescribeClusterDetailDatabases", req, cb)
  }

  /**
   * 本接口(ModifyAuditService)用于修改云数据库审计日志保存时长、审计规则等服务配置。
   */
  async ModifyAuditService(
    req: ModifyAuditServiceRequest,
    cb?: (error: string, rep: ModifyAuditServiceResponse) => void
  ): Promise<ModifyAuditServiceResponse> {
    return this.request("ModifyAuditService", req, cb)
  }

  /**
   * 本接口（CheckTransferClusterZone）用于检查是否可以发起跨可用区迁移。
   */
  async CheckTransferClusterZone(
    req: CheckTransferClusterZoneRequest,
    cb?: (error: string, rep: CheckTransferClusterZoneResponse) => void
  ): Promise<CheckTransferClusterZoneResponse> {
    return this.request("CheckTransferClusterZone", req, cb)
  }

  /**
   * 本接口（DescribeZones）用于查询可售卖地域可用区信息。
   */
  async DescribeZones(
    req: DescribeZonesRequest,
    cb?: (error: string, rep: DescribeZonesResponse) => void
  ): Promise<DescribeZonesResponse> {
    return this.request("DescribeZones", req, cb)
  }

  /**
   * 本接口（DescribeBackupDownloadUrl）用于查询集群备份文件下载地址。
   */
  async DescribeBackupDownloadUrl(
    req: DescribeBackupDownloadUrlRequest,
    cb?: (error: string, rep: DescribeBackupDownloadUrlResponse) => void
  ): Promise<DescribeBackupDownloadUrlResponse> {
    return this.request("DescribeBackupDownloadUrl", req, cb)
  }

  /**
   * 本接口（SwitchClusterVpc）用于更换集群vpc。
   */
  async SwitchClusterVpc(
    req: SwitchClusterVpcRequest,
    cb?: (error: string, rep: SwitchClusterVpcResponse) => void
  ): Promise<SwitchClusterVpcResponse> {
    return this.request("SwitchClusterVpc", req, cb)
  }

  /**
   * 本接口(DescribeLibraDBInstanceDetail)用于查询只读分析引擎详情
   */
  async DescribeLibraDBInstanceDetail(
    req: DescribeLibraDBInstanceDetailRequest,
    cb?: (error: string, rep: DescribeLibraDBInstanceDetailResponse) => void
  ): Promise<DescribeLibraDBInstanceDetailResponse> {
    return this.request("DescribeLibraDBInstanceDetail", req, cb)
  }

  /**
   * 本接口（DescribeLibraDBClusterAutoMapRule）用于查看分析集群高级映射规则
   */
  async DescribeLibraDBClusterAutoMapRule(
    req: DescribeLibraDBClusterAutoMapRuleRequest,
    cb?: (error: string, rep: DescribeLibraDBClusterAutoMapRuleResponse) => void
  ): Promise<DescribeLibraDBClusterAutoMapRuleResponse> {
    return this.request("DescribeLibraDBClusterAutoMapRule", req, cb)
  }

  /**
   * 本接口（CreateProxy）用于开启集群的数据库代理。
   */
  async CreateProxy(
    req: CreateProxyRequest,
    cb?: (error: string, rep: CreateProxyResponse) => void
  ): Promise<CreateProxyResponse> {
    return this.request("CreateProxy", req, cb)
  }

  /**
   * 该接口用于修改用户当前地域的备份文件限制下载来源，可以设置内外网均可下载、仅内网可下载，或内网指定的vpc、ip可以下载。
   */
  async ModifyBackupDownloadRestriction(
    req: ModifyBackupDownloadRestrictionRequest,
    cb?: (error: string, rep: ModifyBackupDownloadRestrictionResponse) => void
  ): Promise<ModifyBackupDownloadRestrictionResponse> {
    return this.request("ModifyBackupDownloadRestriction", req, cb)
  }

  /**
   * 本接口（CreateCLSDelivery）用于创建日志投递。
   */
  async CreateCLSDelivery(
    req: CreateCLSDeliveryRequest,
    cb?: (error: string, rep: CreateCLSDeliveryResponse) => void
  ): Promise<CreateCLSDeliveryResponse> {
    return this.request("CreateCLSDelivery", req, cb)
  }

  /**
   * 此接口（ModifyBinlogSaveDays）用于修改集群Binlog保留天数。
   */
  async ModifyBinlogSaveDays(
    req: ModifyBinlogSaveDaysRequest,
    cb?: (error: string, rep: ModifyBinlogSaveDaysResponse) => void
  ): Promise<ModifyBinlogSaveDaysResponse> {
    return this.request("ModifyBinlogSaveDays", req, cb)
  }

  /**
   * 本接口（DescribeAccountAllGrantPrivileges）用于查询账号所有可授予的权限。
   */
  async DescribeAccountAllGrantPrivileges(
    req: DescribeAccountAllGrantPrivilegesRequest,
    cb?: (error: string, rep: DescribeAccountAllGrantPrivilegesResponse) => void
  ): Promise<DescribeAccountAllGrantPrivilegesResponse> {
    return this.request("DescribeAccountAllGrantPrivileges", req, cb)
  }

  /**
   * 本接口（OpenReadOnlyInstanceExclusiveAccess）用于开通只读实例独有访问接入组。
   */
  async OpenReadOnlyInstanceExclusiveAccess(
    req: OpenReadOnlyInstanceExclusiveAccessRequest,
    cb?: (error: string, rep: OpenReadOnlyInstanceExclusiveAccessResponse) => void
  ): Promise<OpenReadOnlyInstanceExclusiveAccessResponse> {
    return this.request("OpenReadOnlyInstanceExclusiveAccess", req, cb)
  }

  /**
   * 开关全局加密
   */
  async ModifyClusterGlobalEncryption(
    req: ModifyClusterGlobalEncryptionRequest,
    cb?: (error: string, rep: ModifyClusterGlobalEncryptionResponse) => void
  ): Promise<ModifyClusterGlobalEncryptionResponse> {
    return this.request("ModifyClusterGlobalEncryption", req, cb)
  }

  /**
   * 本接口（DescribeClusterPasswordComplexity）用于查看集群密码复杂度详情。
   */
  async DescribeClusterPasswordComplexity(
    req: DescribeClusterPasswordComplexityRequest,
    cb?: (error: string, rep: DescribeClusterPasswordComplexityResponse) => void
  ): Promise<DescribeClusterPasswordComplexityResponse> {
    return this.request("DescribeClusterPasswordComplexity", req, cb)
  }

  /**
   * 本接口（DeleteParamTemplate）用于删除用户创建的参数模板。
   */
  async DeleteParamTemplate(
    req: DeleteParamTemplateRequest,
    cb?: (error: string, rep: DeleteParamTemplateResponse) => void
  ): Promise<DeleteParamTemplateResponse> {
    return this.request("DeleteParamTemplate", req, cb)
  }

  /**
   * 创建 TDSQL-C 分析集群
   */
  async CreateLibraDBClusters(
    req: CreateLibraDBClustersRequest,
    cb?: (error: string, rep: CreateLibraDBClustersResponse) => void
  ): Promise<CreateLibraDBClustersResponse> {
    return this.request("CreateLibraDBClusters", req, cb)
  }

  /**
   * 本接口（UpgradeInstance）用于实例变配。
   */
  async UpgradeInstance(
    req: UpgradeInstanceRequest,
    cb?: (error: string, rep: UpgradeInstanceResponse) => void
  ): Promise<UpgradeInstanceResponse> {
    return this.request("UpgradeInstance", req, cb)
  }

  /**
   * 本接口（DescribeBinlogs）用来查询集群 Binlog 日志列表。
   */
  async DescribeBinlogs(
    req: DescribeBinlogsRequest,
    cb?: (error: string, rep: DescribeBinlogsResponse) => void
  ): Promise<DescribeBinlogsResponse> {
    return this.request("DescribeBinlogs", req, cb)
  }

  /**
   * 本接口（CreateLibraDBClusterAccounts）用于创建分析集群账号
   */
  async CreateLibraDBClusterAccounts(
    req: CreateLibraDBClusterAccountsRequest,
    cb?: (error: string, rep: CreateLibraDBClusterAccountsResponse) => void
  ): Promise<CreateLibraDBClusterAccountsResponse> {
    return this.request("CreateLibraDBClusterAccounts", req, cb)
  }

  /**
   * 本接口（DescribeClusterInstanceGrps）用于查询实例组信息。
   */
  async DescribeClusterInstanceGroups(
    req: DescribeClusterInstanceGroupsRequest,
    cb?: (error: string, rep: DescribeClusterInstanceGroupsResponse) => void
  ): Promise<DescribeClusterInstanceGroupsResponse> {
    return this.request("DescribeClusterInstanceGroups", req, cb)
  }

  /**
   * 本接口（DescribeDBSecurityGroups）用于查询实例安全组信息。
   */
  async DescribeDBSecurityGroups(
    req: DescribeDBSecurityGroupsRequest,
    cb?: (error: string, rep: DescribeDBSecurityGroupsResponse) => void
  ): Promise<DescribeDBSecurityGroupsResponse> {
    return this.request("DescribeDBSecurityGroups", req, cb)
  }

  /**
   * 本接口（OpenClusterPasswordComplexity）用于开启自定义密码复杂度功能。
   */
  async OpenClusterPasswordComplexity(
    req: OpenClusterPasswordComplexityRequest,
    cb?: (error: string, rep: OpenClusterPasswordComplexityResponse) => void
  ): Promise<OpenClusterPasswordComplexityResponse> {
    return this.request("OpenClusterPasswordComplexity", req, cb)
  }

  /**
   * 本接口（ModifyResourcePackageName）用于修改资源包名称。
   */
  async ModifyResourcePackageName(
    req: ModifyResourcePackageNameRequest,
    cb?: (error: string, rep: ModifyResourcePackageNameResponse) => void
  ): Promise<ModifyResourcePackageNameResponse> {
    return this.request("ModifyResourcePackageName", req, cb)
  }

  /**
   * 本接口（RemoveClusterSlaveZone）用于关闭集群多可用区部署。
   */
  async RemoveClusterSlaveZone(
    req: RemoveClusterSlaveZoneRequest,
    cb?: (error: string, rep: RemoveClusterSlaveZoneResponse) => void
  ): Promise<RemoveClusterSlaveZoneResponse> {
    return this.request("RemoveClusterSlaveZone", req, cb)
  }

  /**
   * 关闭SSL加密
   */
  async CloseSSL(
    req: CloseSSLRequest,
    cb?: (error: string, rep: CloseSSLResponse) => void
  ): Promise<CloseSSLResponse> {
    return this.request("CloseSSL", req, cb)
  }

  /**
   * 本接口（DescribeInstanceErrorLogs）用于查询实例错误日志列表。
   */
  async DescribeInstanceErrorLogs(
    req: DescribeInstanceErrorLogsRequest,
    cb?: (error: string, rep: DescribeInstanceErrorLogsResponse) => void
  ): Promise<DescribeInstanceErrorLogsResponse> {
    return this.request("DescribeInstanceErrorLogs", req, cb)
  }

  /**
   * 本接口(IsolateInstance)用于隔离实例。
   */
  async IsolateInstance(
    req: IsolateInstanceRequest,
    cb?: (error: string, rep: IsolateInstanceResponse) => void
  ): Promise<IsolateInstanceResponse> {
    return this.request("IsolateInstance", req, cb)
  }
}
