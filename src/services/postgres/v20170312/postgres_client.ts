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
  TaskDetail,
  SetAutoRenewFlagRequest,
  DeleteBackupPlanResponse,
  DescribeAccountPrivilegesResponse,
  DescribeDatabasesRequest,
  DescribeDBXlogsRequest,
  DescribeAuditLogsRequest,
  ModifyDBProxySSLConfigRequest,
  DescribeMaintainTimeWindowRequest,
  DescribeAccountsRequest,
  DeleteReadOnlyGroupResponse,
  OpenDBExtranetAccessRequest,
  CreateInstancesRequest,
  SpecItemInfo,
  ModifyDBInstanceSSLConfigRequest,
  ParameterTemplate,
  DescribeDBProxySSLConfigResponse,
  CreateDBInstanceNetworkAccessResponse,
  DescribeAvailableRecoveryTimeResponse,
  CreateBaseBackupRequest,
  ModifyDBInstanceReadOnlyGroupResponse,
  ClassInfo,
  SwitchDBInstancePrimaryRequest,
  DescribeCloneDBInstanceSpecRequest,
  DescribeDBInstanceSecurityGroupsResponse,
  BackupPlan,
  RestoreDBInstanceObjectsResponse,
  ProxyNode,
  ModifyDBInstanceDeletionProtectionRequest,
  ProxyNodeCustom,
  CreateDBProxyAddressResponse,
  ProxyRoute,
  DeleteLogBackupResponse,
  ModifyReadOnlyGroupConfigRequest,
  BackupSummary,
  ClosePostgRESTServiceResponse,
  DescribeProductConfigRequest,
  RemoveDBInstanceFromReadOnlyGroupRequest,
  CreateAccountRequest,
  DescribeDBProxySSLConfigRequest,
  DescribeMaintainTimeWindowResponse,
  AuditLogFilter,
  DescribeDedicatedClustersResponse,
  RenewInstanceRequest,
  DescribeBackupOverviewRequest,
  DescribeMem0ServiceRequest,
  DescribeAuditInstanceListResponse,
  UpgradeDBInstanceMajorVersionResponse,
  ModifyBackupDownloadRestrictionRequest,
  DBInstanceNetInfo,
  BackupDownloadRestriction,
  ModifyDBInstanceDeploymentRequest,
  DeleteReadOnlyGroupNetworkAccessRequest,
  PolicyRule,
  DescribeBackupPlansRequest,
  ZoneInfo,
  ProxyAddress,
  OpenDBExtranetAccessResponse,
  CreateDatabaseRequest,
  Tag,
  DescribeBackupSummariesRequest,
  CreateBackupPlanRequest,
  ModifyDBInstancesProjectResponse,
  CloseDBProxyAddressRequest,
  CreateBaseBackupResponse,
  LockAccountResponse,
  CloneDBInstanceResponse,
  ClosePostgRESTServiceRequest,
  AddDBInstanceToReadOnlyGroupResponse,
  EncryptionKey,
  BaseBackup,
  CreateReadOnlyDBInstanceResponse,
  DescribeAvailableRecoveryTimeRequest,
  CloseAccountCAMRequest,
  DescribeDBProxySpecsResponse,
  DescribePostgRESTServiceRequest,
  CreateDBProxyAddressRequest,
  DescribeDBInstanceParametersRequest,
  ProxyGroupInfo,
  DescribeOrdersResponse,
  DescribeBackupDownloadURLResponse,
  ModifyBaseBackupExpireTimeResponse,
  ModifyMaintainTimeWindowResponse,
  CloseMem0ServiceResponse,
  InquiryPriceCreateDBInstancesResponse,
  DeleteAuditLogFileResponse,
  ResetAccountPasswordRequest,
  CreateDBInstanceNetworkAccessRequest,
  ModifySwitchTimePeriodResponse,
  TaskSet,
  AuditLogFile,
  InquiryPriceCreateDBInstancesRequest,
  DescribeDefaultParametersResponse,
  DescribeBackupPlansResponse,
  CloseDBProxyAddressResponse,
  ReadOnlyGroup,
  ModifyDBInstanceSpecRequest,
  ModifyAccountRemarkResponse,
  RefreshAccountPasswordRequest,
  OpenAccountCAMResponse,
  DescribeZonesRequest,
  SpecInfo,
  ModifyMaintainTimeWindowRequest,
  ModifyBackupDownloadRestrictionResponse,
  ParamVersionRelation,
  DescribeLogBackupsRequest,
  ModifyDBInstanceParametersRequest,
  CreateAuditLogFileResponse,
  ModifyPrivilege,
  OpenMem0ServiceResponse,
  DeleteDatabaseResponse,
  DestroyDBProxyRequest,
  DescribeDBInstanceAttributeRequest,
  ResetAccountPasswordResponse,
  RemoveDBInstanceFromReadOnlyGroupResponse,
  RawSlowQuery,
  ModifyDBProxyAddressRequest,
  DescribeDatabaseObjectsRequest,
  DescribeParameterTemplatesResponse,
  ParamSpecRelation,
  DatabaseObject,
  UpgradeDBInstanceKernelVersionRequest,
  OpenAuditServiceRequest,
  DestroyDBProxyResponse,
  SwitchDBInstancePrimaryResponse,
  ModifyReadOnlyDBInstanceWeightResponse,
  NetworkAccess,
  ModifyDBInstanceHAConfigRequest,
  DescribeAuditLogFilesResponse,
  DescribeTasksRequest,
  DeleteReadOnlyGroupNetworkAccessResponse,
  OpenPostgRESTServiceResponse,
  DescribeBackupSummariesResponse,
  DescribeDBErrlogsRequest,
  UnlockAccountResponse,
  DBBackup,
  DeleteBackupPlanRequest,
  CloneDBInstanceRequest,
  DeleteParameterTemplateRequest,
  DescribeClassesRequest,
  ModifyDBInstanceReadOnlyGroupRequest,
  DescribeParamsEventRequest,
  EventInfo,
  CreateInstancesResponse,
  AnalysisItems,
  Xlog,
  ModifyDBProxyResponse,
  DescribeDBBackupsResponse,
  DescribeRegionsRequest,
  DescribeSlowQueryListResponse,
  PgDeal,
  CreateReadOnlyGroupRequest,
  ModifyDBInstanceSSLConfigResponse,
  DescribeParamsEventResponse,
  CloseAuditServiceResponse,
  ModifyDBProxyRequest,
  ModifyDBInstanceSecurityGroupsRequest,
  CloseAuditServiceRequest,
  DescribeDedicatedClustersRequest,
  CreateReadOnlyGroupNetworkAccessRequest,
  EventItem,
  RestartDBInstanceRequest,
  DescribeDBInstanceHAConfigRequest,
  CreateParameterTemplateResponse,
  ParamInfo,
  DescribeLogBackupsResponse,
  Detail,
  SecurityGroup,
  IsolateDBInstancesResponse,
  CreateDBProxyResponse,
  InquiryPriceUpgradeDBInstanceRequest,
  DescribeDBInstanceHAConfigResponse,
  DescribeDatabaseObjectsResponse,
  IsolateDBInstancesRequest,
  ModifyDBInstanceNameRequest,
  DescribeDBInstanceSSLConfigResponse,
  CloseAccountCAMResponse,
  ReloadBalanceDBProxyNodeResponse,
  InquiryPriceRenewDBInstanceResponse,
  DescribeSlowQueryAnalysisRequest,
  ErrLogDetail,
  DescribeParameterTemplatesRequest,
  DestroyDBInstanceRequest,
  InquiryPriceRenewDBInstanceRequest,
  RenewInstanceResponse,
  DescribeBackupOverviewResponse,
  DescribeDBInstanceParametersResponse,
  OpenAccountCAMRequest,
  DescribeClassesResponse,
  LogFilter,
  DeleteDBInstanceNetworkAccessRequest,
  ModifyDBInstanceDeploymentResponse,
  UnlockAccountRequest,
  DBInstance,
  DeleteParameterTemplateResponse,
  ModifyReadOnlyDBInstanceWeightRequest,
  DescribeAuditInstanceListRequest,
  ModifyAccountPrivilegesResponse,
  DeleteDatabaseRequest,
  Database,
  DeleteReadOnlyGroupRequest,
  DescribeDBBackupsRequest,
  SetAutoRenewFlagResponse,
  RestartDBInstanceResponse,
  Filter,
  DescribeReadOnlyGroupsRequest,
  DescribeBackupDownloadURLRequest,
  ModifyParameterTemplateRequest,
  DescribePostgRESTServiceResponse,
  DescribeDBVersionsResponse,
  ModifyAuditServiceRequest,
  DatabasePrivilege,
  ProxySpecItem,
  ModifyDBInstanceSecurityGroupsResponse,
  CloseMem0ServiceRequest,
  DBNode,
  ModifyDBInstanceNameResponse,
  UpgradeDBInstanceMajorVersionRequest,
  CloseDBExtranetAccessResponse,
  DescribeBackupDownloadRestrictionResponse,
  CreateReadOnlyDBInstanceRequest,
  DescribeCloneDBInstanceSpecResponse,
  DescribeZonesResponse,
  ReloadBalanceDBProxyNodeRequest,
  DescribeDatabasesResponse,
  DescribeProductConfigResponse,
  DescribeOrdersRequest,
  OpenAuditServiceResponse,
  CloseDBExtranetAccessRequest,
  ModifyParameterTemplateResponse,
  DescribeDBProxyRequest,
  DescribeEncryptionKeysRequest,
  LogBackup,
  RebalanceReadOnlyGroupRequest,
  ModifyBackupPlanResponse,
  DeleteAccountRequest,
  AuditInstanceInfo,
  CreateReadOnlyGroupResponse,
  DeleteDBInstanceNetworkAccessResponse,
  DeliverSummary,
  ModifyAccountPrivilegesRequest,
  ModifyDBInstanceParametersResponse,
  ModifyReadOnlyGroupConfigResponse,
  ModifyDBProxySSLConfigResponse,
  AccountInfo,
  ModifyAccountRemarkRequest,
  DescribeParameterTemplateAttributesRequest,
  DescribeDBErrlogsResponse,
  AddDBInstanceToReadOnlyGroupRequest,
  ModifyBackupPlanRequest,
  DeleteBaseBackupRequest,
  ModifyDBProxyAddressResponse,
  ParamEntry,
  OpenPostgRESTServiceRequest,
  InquiryPriceUpgradeDBInstanceResponse,
  DisIsolateDBInstancesResponse,
  ModifyDatabaseOwnerResponse,
  CreateParameterTemplateRequest,
  DescribeDBInstanceSSLConfigRequest,
  CreateAuditLogFileRequest,
  DeleteAuditLogFileRequest,
  OpenMem0ServiceRequest,
  ModifySwitchTimePeriodRequest,
  CreateAccountResponse,
  DescribeSlowQueryListRequest,
  CreateDBProxyRequest,
  RegionInfo,
  ModifyDatabaseOwnerRequest,
  DisIsolateDBInstancesRequest,
  CreateBackupPlanResponse,
  LockAccountRequest,
  DescribeDBInstancesResponse,
  DescribeDBInstanceSecurityGroupsRequest,
  DescribeBackupDownloadRestrictionRequest,
  ModifyBaseBackupExpireTimeRequest,
  ModifyDBInstanceHAConfigResponse,
  CreateDatabaseResponse,
  RebalanceReadOnlyGroupResponse,
  DescribeMem0ServiceResponse,
  DescribeTasksResponse,
  DescribeSlowQueryAnalysisResponse,
  ModifyDBInstanceDeletionProtectionResponse,
  DedicatedCluster,
  DescribeDefaultParametersRequest,
  DurationAnalysis,
  DescribeDBProxyResponse,
  DescribeAccountPrivilegesRequest,
  DescribeReadOnlyGroupsResponse,
  RestoreDBInstanceObjectsRequest,
  DescribeAccountsResponse,
  ModifyDBInstanceChargeTypeRequest,
  DescribeDBInstancesRequest,
  DescribeParameterTemplateAttributesResponse,
  AuditLog,
  UpgradeDBInstanceKernelVersionResponse,
  DescribeDBVersionsRequest,
  LogInstanceInfo,
  ModifyDBInstancesProjectRequest,
  ModifyAuditServiceResponse,
  DestroyDBInstanceResponse,
  DescribeDBInstanceAttributeResponse,
  DescribeDBProxySpecsRequest,
  DeleteLogBackupRequest,
  DeleteBaseBackupResponse,
  DescribeAuditLogFilesRequest,
  Version,
  ModifyDBInstanceSpecResponse,
  RefreshAccountPasswordResponse,
  DescribeBaseBackupsResponse,
  DescribeDBXlogsResponse,
  ModifyDBInstanceChargeTypeResponse,
  DescribeBaseBackupsRequest,
  DescribeEncryptionKeysResponse,
  CreateReadOnlyGroupNetworkAccessResponse,
  DescribeRegionsResponse,
  DeleteAccountResponse,
  DescribeAuditLogsResponse,
} from "./postgres_models"

/**
 * postgres client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("postgres.tencentcloudapi.com", "2017-03-12", clientConfig)
  }

  /**
   * 本接口用于开启数据库账户的CAM验证服务。
   */
  async OpenAccountCAM(
    req: OpenAccountCAMRequest,
    cb?: (error: string, rep: OpenAccountCAMResponse) => void
  ): Promise<OpenAccountCAMResponse> {
    return this.request("OpenAccountCAM", req, cb)
  }

  /**
   * 本接口 (ModifyMaintainTimeWindow) 用于实例维护时间窗口的修改。
   */
  async ModifyMaintainTimeWindow(
    req: ModifyMaintainTimeWindowRequest,
    cb?: (error: string, rep: ModifyMaintainTimeWindowResponse) => void
  ): Promise<ModifyMaintainTimeWindowResponse> {
    return this.request("ModifyMaintainTimeWindow", req, cb)
  }

  /**
   * 本接口 (DescribeBackupDownloadURL) 用于查询指定备份集的下载地址，可包括全量备份集、增量日志备份集。
   */
  async DescribeBackupDownloadURL(
    req: DescribeBackupDownloadURLRequest,
    cb?: (error: string, rep: DescribeBackupDownloadURLResponse) => void
  ): Promise<DescribeBackupDownloadURLResponse> {
    return this.request("DescribeBackupDownloadURL", req, cb)
  }

  /**
   * 本接口用于查询指定代理连接地址的 SSL 配置信息，包括 SSL 是否开启、连接地址和 CA 证书下载地址。
   */
  async DescribeDBProxySSLConfig(
    req: DescribeDBProxySSLConfigRequest,
    cb?: (error: string, rep: DescribeDBProxySSLConfigResponse) => void
  ): Promise<DescribeDBProxySSLConfigResponse> {
    return this.request("DescribeDBProxySSLConfig", req, cb)
  }

  /**
   * 本接口（DescribePostgRestService）用于查询某个实例的PostgREST服务信息
   */
  async DescribePostgRESTService(
    req: DescribePostgRESTServiceRequest,
    cb?: (error: string, rep: DescribePostgRESTServiceResponse) => void
  ): Promise<DescribePostgRESTServiceResponse> {
    return this.request("DescribePostgRESTService", req, cb)
  }

  /**
   * 本接口（DescribeDefaultParameters）主要用于查询某个数据库版本和引擎支持的所有参数。
   */
  async DescribeDefaultParameters(
    req: DescribeDefaultParametersRequest,
    cb?: (error: string, rep: DescribeDefaultParametersResponse) => void
  ): Promise<DescribeDefaultParametersResponse> {
    return this.request("DescribeDefaultParameters", req, cb)
  }

  /**
   * 本接口（DescribeDBErrlogs）用于查询错误日志。
   */
  async DescribeDBErrlogs(
    req: DescribeDBErrlogsRequest,
    cb?: (error: string, rep: DescribeDBErrlogsResponse) => void
  ): Promise<DescribeDBErrlogsResponse> {
    return this.request("DescribeDBErrlogs", req, cb)
  }

  /**
   * 本接口用于关闭（删除）数据库代理的指定地址。接口为异步操作，返回 TaskId 供调用方通过 DescribeTasks 查询任务执行进度。约束：代理组至少保留一个地址，不允许删除最后一个地址。
   */
  async CloseDBProxyAddress(
    req: CloseDBProxyAddressRequest,
    cb?: (error: string, rep: CloseDBProxyAddressResponse) => void
  ): Promise<CloseDBProxyAddressResponse> {
    return this.request("CloseDBProxyAddress", req, cb)
  }

  /**
   * 本接口（DescribeBackupOverview）用于查询用户的备份概览信息。返回用户当前备份个数、备份占用容量、免费容量、收费容量等信息（容量单位为字节）。
   */
  async DescribeBackupOverview(
    req?: DescribeBackupOverviewRequest,
    cb?: (error: string, rep: DescribeBackupOverviewResponse) => void
  ): Promise<DescribeBackupOverviewResponse> {
    return this.request("DescribeBackupOverview", req, cb)
  }

  /**
   * 本接口用于查询数据库对象列表。例如查询test数据库下的模式列表。
   */
  async DescribeDatabaseObjects(
    req: DescribeDatabaseObjectsRequest,
    cb?: (error: string, rep: DescribeDatabaseObjectsResponse) => void
  ): Promise<DescribeDatabaseObjectsResponse> {
    return this.request("DescribeDatabaseObjects", req, cb)
  }

  /**
   * 本接口（ModifyAccountRemark）用于修改账号备注。
   */
  async ModifyAccountRemark(
    req: ModifyAccountRemarkRequest,
    cb?: (error: string, rep: ModifyAccountRemarkResponse) => void
  ): Promise<ModifyAccountRemarkResponse> {
    return this.request("ModifyAccountRemark", req, cb)
  }

  /**
   * 本接口（SetAutoRenewFlag）用于设置自动续费。
   */
  async SetAutoRenewFlag(
    req: SetAutoRenewFlagRequest,
    cb?: (error: string, rep: SetAutoRenewFlagResponse) => void
  ): Promise<SetAutoRenewFlagResponse> {
    return this.request("SetAutoRenewFlag", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceName）用于修改postgresql实例名字。
   */
  async ModifyDBInstanceName(
    req: ModifyDBInstanceNameRequest,
    cb?: (error: string, rep: ModifyDBInstanceNameResponse) => void
  ): Promise<ModifyDBInstanceNameResponse> {
    return this.request("ModifyDBInstanceName", req, cb)
  }

  /**
   * 本接口 (DescribeMaintainTimeWindow) 用于查询实例的维护时间窗口
   */
  async DescribeMaintainTimeWindow(
    req: DescribeMaintainTimeWindowRequest,
    cb?: (error: string, rep: DescribeMaintainTimeWindowResponse) => void
  ): Promise<DescribeMaintainTimeWindowResponse> {
    return this.request("DescribeMaintainTimeWindow", req, cb)
  }

  /**
   * 查询专属集群
   */
  async DescribeDedicatedClusters(
    req: DescribeDedicatedClustersRequest,
    cb?: (error: string, rep: DescribeDedicatedClustersResponse) => void
  ): Promise<DescribeDedicatedClustersResponse> {
    return this.request("DescribeDedicatedClusters", req, cb)
  }

  /**
   * 关闭数据库实例的审计功能
   */
  async CloseAuditService(
    req: CloseAuditServiceRequest,
    cb?: (error: string, rep: CloseAuditServiceResponse) => void
  ): Promise<CloseAuditServiceResponse> {
    return this.request("CloseAuditService", req, cb)
  }

  /**
   * 本接口（DeleteParameterTemplate）主要用于删除某个参数模板。
   */
  async DeleteParameterTemplate(
    req: DeleteParameterTemplateRequest,
    cb?: (error: string, rep: DeleteParameterTemplateResponse) => void
  ): Promise<DeleteParameterTemplateResponse> {
    return this.request("DeleteParameterTemplate", req, cb)
  }

  /**
   * 本接口（DescribeDBInstanceAttribute）用于查询实例的参数信息。
   */
  async DescribeDBInstanceParameters(
    req: DescribeDBInstanceParametersRequest,
    cb?: (error: string, rep: DescribeDBInstanceParametersResponse) => void
  ): Promise<DescribeDBInstanceParametersResponse> {
    return this.request("DescribeDBInstanceParameters", req, cb)
  }

  /**
   * 创建审计日志文件
   */
  async CreateAuditLogFile(
    req: CreateAuditLogFileRequest,
    cb?: (error: string, rep: CreateAuditLogFileResponse) => void
  ): Promise<CreateAuditLogFileResponse> {
    return this.request("CreateAuditLogFile", req, cb)
  }

  /**
   * 本接口（CreateDBInstanceNetworkAccess）用于创建实例网络。单个实例允许创建的网络配置最多为2套，最少为1套。
   */
  async CreateDBInstanceNetworkAccess(
    req: CreateDBInstanceNetworkAccessRequest,
    cb?: (error: string, rep: CreateDBInstanceNetworkAccessResponse) => void
  ): Promise<CreateDBInstanceNetworkAccessResponse> {
    return this.request("CreateDBInstanceNetworkAccess", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceSpec）用于修改实例规格，包括内存、磁盘、Cpu。
   */
  async ModifyDBInstanceSpec(
    req: ModifyDBInstanceSpecRequest,
    cb?: (error: string, rep: ModifyDBInstanceSpecResponse) => void
  ): Promise<ModifyDBInstanceSpecResponse> {
    return this.request("ModifyDBInstanceSpec", req, cb)
  }

  /**
   * 本接口（ModifyBackupDownloadRestriction）用于修改备份文件下载限制。
   */
  async ModifyBackupDownloadRestriction(
    req: ModifyBackupDownloadRestrictionRequest,
    cb?: (error: string, rep: ModifyBackupDownloadRestrictionResponse) => void
  ): Promise<ModifyBackupDownloadRestrictionResponse> {
    return this.request("ModifyBackupDownloadRestriction", req, cb)
  }

  /**
     * 本接口（DescribeTasks）用于查询任务列表，展示异步任务的执行进度。
注：本接口中展示的步骤为总结性步骤，可能伴随着版本迭代进行调整，不建议作为关键逻辑使用
     */
  async DescribeTasks(
    req: DescribeTasksRequest,
    cb?: (error: string, rep: DescribeTasksResponse) => void
  ): Promise<DescribeTasksResponse> {
    return this.request("DescribeTasks", req, cb)
  }

  /**
   * 修改代理地址配置
   */
  async ModifyDBProxyAddress(
    req: ModifyDBProxyAddressRequest,
    cb?: (error: string, rep: ModifyDBProxyAddressResponse) => void
  ): Promise<ModifyDBProxyAddressResponse> {
    return this.request("ModifyDBProxyAddress", req, cb)
  }

  /**
     * 本接口（DeleteDatabase）用于删除指定 PostgreSQL 实例中的数据库。删除操作会直接调用底层存储引擎执行，为保障数据安全和系统稳定，接口在执行前会进行多项前置校验。
使用限制

- 实例状态限制：仅允许对运行中的实例执行删除数据库操作。

- 只读实例限制：只读实例不支持删除数据库操作。由于只读实例的数据来源于主实例同步，不允许在只读侧执行库级别的删除变更。若对只读实例发起此请求，将直接被拦截并返回错误。

- 数据库名合法性限制：待删除的数据库名称必须通过以下校验，否则报错：
长度符合 PostgreSQL 命名规范
字符集合法（仅允许字母、数字、下划线，且不能以数字开头）
不能为系统保留库名（如 postgres、template0、template1 等）
不能为 PostgreSQL 关键字/保留字

- 不可逆操作：数据库一经删除，数据将无法恢复。执行前请确认已做好必要的数据备份。
     */
  async DeleteDatabase(
    req: DeleteDatabaseRequest,
    cb?: (error: string, rep: DeleteDatabaseResponse) => void
  ): Promise<DeleteDatabaseResponse> {
    return this.request("DeleteDatabase", req, cb)
  }

  /**
   * 本接口（OpenMem0Service）用于开启实例Mem0服务
   */
  async OpenMem0Service(
    req: OpenMem0ServiceRequest,
    cb?: (error: string, rep: OpenMem0ServiceResponse) => void
  ): Promise<OpenMem0ServiceResponse> {
    return this.request("OpenMem0Service", req, cb)
  }

  /**
   * 接口（DescribeDatabases）用来查询实例的数据库列表。
   */
  async DescribeDatabases(
    req: DescribeDatabasesRequest,
    cb?: (error: string, rep: DescribeDatabasesResponse) => void
  ): Promise<DescribeDatabasesResponse> {
    return this.request("DescribeDatabases", req, cb)
  }

  /**
   * 本接口 (DescribeParameterTemplates) 用于查询参数模板列表。
   */
  async DescribeParameterTemplates(
    req: DescribeParameterTemplatesRequest,
    cb?: (error: string, rep: DescribeParameterTemplatesResponse) => void
  ): Promise<DescribeParameterTemplatesResponse> {
    return this.request("DescribeParameterTemplates", req, cb)
  }

  /**
   * 本接口（DescribeProductConfig）用于查询售卖规格配置。**本接口属于早期接口，已停止功能迭代，推荐使用新接口**[DescribeClasses](https://cloud.tencent.com/document/api/409/89019)**替代**。
   */
  async DescribeProductConfig(
    req: DescribeProductConfigRequest,
    cb?: (error: string, rep: DescribeProductConfigResponse) => void
  ): Promise<DescribeProductConfigResponse> {
    return this.request("DescribeProductConfig", req, cb)
  }

  /**
   * 本接口（ReloadBalanceDBProxyNode）用于重新均衡数据库代理节点
   */
  async ReloadBalanceDBProxyNode(
    req: ReloadBalanceDBProxyNodeRequest,
    cb?: (error: string, rep: ReloadBalanceDBProxyNodeResponse) => void
  ): Promise<ReloadBalanceDBProxyNodeResponse> {
    return this.request("ReloadBalanceDBProxyNode", req, cb)
  }

  /**
   * 查询数据库账号对某数据库对象拥有的权限列表。
   */
  async DescribeAccountPrivileges(
    req: DescribeAccountPrivilegesRequest,
    cb?: (error: string, rep: DescribeAccountPrivilegesResponse) => void
  ): Promise<DescribeAccountPrivilegesResponse> {
    return this.request("DescribeAccountPrivileges", req, cb)
  }

  /**
   * 可对RO组进行网络的删除操作（网络数量至少保留1个）。
   */
  async DeleteReadOnlyGroupNetworkAccess(
    req: DeleteReadOnlyGroupNetworkAccessRequest,
    cb?: (error: string, rep: DeleteReadOnlyGroupNetworkAccessResponse) => void
  ): Promise<DeleteReadOnlyGroupNetworkAccessResponse> {
    return this.request("DeleteReadOnlyGroupNetworkAccess", req, cb)
  }

  /**
   * 支持实例的计费类型转换（目前仅支持按量计费转包年包月）
   */
  async ModifyDBInstanceChargeType(
    req: ModifyDBInstanceChargeTypeRequest,
    cb?: (error: string, rep: ModifyDBInstanceChargeTypeResponse) => void
  ): Promise<ModifyDBInstanceChargeTypeResponse> {
    return this.request("ModifyDBInstanceChargeType", req, cb)
  }

  /**
   * 解除数据库账号的锁定，解锁后账号可以登录数据库。
   */
  async UnlockAccount(
    req: UnlockAccountRequest,
    cb?: (error: string, rep: UnlockAccountResponse) => void
  ): Promise<UnlockAccountResponse> {
    return this.request("UnlockAccount", req, cb)
  }

  /**
   * 本接口 (DestroyDBInstance) 用于彻底销毁指定DBInstanceId对应的实例，销毁后实例数据将彻底删除，无法找回，调用前请仔细确认要操作的实例。只能销毁隔离中的实例。
   */
  async DestroyDBInstance(
    req: DestroyDBInstanceRequest,
    cb?: (error: string, rep: DestroyDBInstanceResponse) => void
  ): Promise<DestroyDBInstanceResponse> {
    return this.request("DestroyDBInstance", req, cb)
  }

  /**
   * 本接口（DescribeDBBackups）用于查询实例备份列表。**本接口属于早期接口，已停止功能迭代，推荐使用接口**[DescribeBaseBackups](https://cloud.tencent.com/document/api/409/89022)**替代**。
   */
  async DescribeDBBackups(
    req: DescribeDBBackupsRequest,
    cb?: (error: string, rep: DescribeDBBackupsResponse) => void
  ): Promise<DescribeDBBackupsResponse> {
    return this.request("DescribeDBBackups", req, cb)
  }

  /**
   * 此接口（DescribeSlowQueryAnalysis）用于统计指定时间范围内的所有慢查询，根据SQL语句抽象参数后，进行聚合分析，并返回同类SQL列表。
   */
  async DescribeSlowQueryAnalysis(
    req: DescribeSlowQueryAnalysisRequest,
    cb?: (error: string, rep: DescribeSlowQueryAnalysisResponse) => void
  ): Promise<DescribeSlowQueryAnalysisResponse> {
    return this.request("DescribeSlowQueryAnalysis", req, cb)
  }

  /**
   * 本接口 (InquiryPriceCreateDBInstances) 用于查询购买实例的价格信息。
   */
  async InquiryPriceCreateDBInstances(
    req: InquiryPriceCreateDBInstancesRequest,
    cb?: (error: string, rep: InquiryPriceCreateDBInstancesResponse) => void
  ): Promise<InquiryPriceCreateDBInstancesResponse> {
    return this.request("InquiryPriceCreateDBInstances", req, cb)
  }

  /**
   * 本接口（DescribeDBInstanceSecurityGroups）用于查询实例安全组。
   */
  async DescribeDBInstanceSecurityGroups(
    req: DescribeDBInstanceSecurityGroupsRequest,
    cb?: (error: string, rep: DescribeDBInstanceSecurityGroupsResponse) => void
  ): Promise<DescribeDBInstanceSecurityGroupsResponse> {
    return this.request("DescribeDBInstanceSecurityGroups", req, cb)
  }

  /**
   * 本接口（CreateBaseBackup）用于创建实例的数据备份。
   */
  async CreateBaseBackup(
    req: CreateBaseBackupRequest,
    cb?: (error: string, rep: CreateBaseBackupResponse) => void
  ): Promise<CreateBaseBackupResponse> {
    return this.request("CreateBaseBackup", req, cb)
  }

  /**
   * 本接口（DescribeParameterTemplateAttributes）用于查询某个参数模板的具体内容，包括基本信息和参数信息。
   */
  async DescribeParameterTemplateAttributes(
    req: DescribeParameterTemplateAttributesRequest,
    cb?: (error: string, rep: DescribeParameterTemplateAttributesResponse) => void
  ): Promise<DescribeParameterTemplateAttributesResponse> {
    return this.request("DescribeParameterTemplateAttributes", req, cb)
  }

  /**
   * 根据备份集或恢复目标时间，在原实例上恢复数据库相关对象，例如数据库、表。
   */
  async RestoreDBInstanceObjects(
    req: RestoreDBInstanceObjectsRequest,
    cb?: (error: string, rep: RestoreDBInstanceObjectsResponse) => void
  ): Promise<RestoreDBInstanceObjectsResponse> {
    return this.request("RestoreDBInstanceObjects", req, cb)
  }

  /**
   * 本接口（OpenPostgRestService）用于开启实例PostgREST服务
   */
  async OpenPostgRESTService(
    req: OpenPostgRESTServiceRequest,
    cb?: (error: string, rep: OpenPostgRESTServiceResponse) => void
  ): Promise<OpenPostgRESTServiceResponse> {
    return this.request("OpenPostgRESTService", req, cb)
  }

  /**
     * 本接口（DescribeDBInstanceHAConfig）用于查询实例HA配置信息。其中HA配置信息包括：
<li>允许备节点切换为主节点的条件配置</li>
<li>半同步实例使用同步复制或异步复制的条件配置</li>
     */
  async DescribeDBInstanceHAConfig(
    req: DescribeDBInstanceHAConfigRequest,
    cb?: (error: string, rep: DescribeDBInstanceHAConfigResponse) => void
  ): Promise<DescribeDBInstanceHAConfigResponse> {
    return this.request("DescribeDBInstanceHAConfig", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceDeployment）用于修改节点可用区部署方式，仅支持主实例。
   */
  async ModifyDBInstanceDeployment(
    req: ModifyDBInstanceDeploymentRequest,
    cb?: (error: string, rep: ModifyDBInstanceDeploymentResponse) => void
  ): Promise<ModifyDBInstanceDeploymentResponse> {
    return this.request("ModifyDBInstanceDeployment", req, cb)
  }

  /**
   * 本接口（RenewInstance）用于续费实例。
   */
  async RenewInstance(
    req: RenewInstanceRequest,
    cb?: (error: string, rep: RenewInstanceResponse) => void
  ): Promise<RenewInstanceResponse> {
    return this.request("RenewInstance", req, cb)
  }

  /**
   * 此接口用于创建数据库，需指定数据库名及所有者。
   */
  async CreateDatabase(
    req: CreateDatabaseRequest,
    cb?: (error: string, rep: CreateDatabaseResponse) => void
  ): Promise<CreateDatabaseResponse> {
    return this.request("CreateDatabase", req, cb)
  }

  /**
   * 此接口用于创建数据账号，返回的Oid为账号唯一标识。与数据库系统表pg_roles中记录的oid一致。
   */
  async CreateAccount(
    req: CreateAccountRequest,
    cb?: (error: string, rep: CreateAccountResponse) => void
  ): Promise<CreateAccountResponse> {
    return this.request("CreateAccount", req, cb)
  }

  /**
   * 本接口 (ModifyDBInstanceParameters) 用于修改实例参数。
   */
  async ModifyDBInstanceParameters(
    req: ModifyDBInstanceParametersRequest,
    cb?: (error: string, rep: ModifyDBInstanceParametersResponse) => void
  ): Promise<ModifyDBInstanceParametersResponse> {
    return this.request("ModifyDBInstanceParameters", req, cb)
  }

  /**
   * 本接口用于关闭数据库账户的CAM验证服务。
   */
  async CloseAccountCAM(
    req: CloseAccountCAMRequest,
    cb?: (error: string, rep: CloseAccountCAMResponse) => void
  ): Promise<CloseAccountCAMResponse> {
    return this.request("CloseAccountCAM", req, cb)
  }

  /**
   * 本接口（DescribeBaseBackups）用于查询数据备份列表。
   */
  async DescribeBaseBackups(
    req: DescribeBaseBackupsRequest,
    cb?: (error: string, rep: DescribeBaseBackupsResponse) => void
  ): Promise<DescribeBaseBackupsResponse> {
    return this.request("DescribeBaseBackups", req, cb)
  }

  /**
   * 本接口（DescribeAvailableRecoveryTime）用于查询实例可恢复的时间范围。
   */
  async DescribeAvailableRecoveryTime(
    req: DescribeAvailableRecoveryTimeRequest,
    cb?: (error: string, rep: DescribeAvailableRecoveryTimeResponse) => void
  ): Promise<DescribeAvailableRecoveryTimeResponse> {
    return this.request("DescribeAvailableRecoveryTime", req, cb)
  }

  /**
   * 本接口 (DescribeRegions) 用于查询售卖地域信息。
   */
  async DescribeRegions(
    req?: DescribeRegionsRequest,
    cb?: (error: string, rep: DescribeRegionsResponse) => void
  ): Promise<DescribeRegionsResponse> {
    return this.request("DescribeRegions", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceReadOnlyGroup）用于修改实例所属的只读组
   */
  async ModifyDBInstanceReadOnlyGroup(
    req: ModifyDBInstanceReadOnlyGroupRequest,
    cb?: (error: string, rep: ModifyDBInstanceReadOnlyGroupResponse) => void
  ): Promise<ModifyDBInstanceReadOnlyGroupResponse> {
    return this.request("ModifyDBInstanceReadOnlyGroup", req, cb)
  }

  /**
   * 用于克隆实例，支持指定备份集、指定时间点进行克隆。
   */
  async CloneDBInstance(
    req: CloneDBInstanceRequest,
    cb?: (error: string, rep: CloneDBInstanceResponse) => void
  ): Promise<CloneDBInstanceResponse> {
    return this.request("CloneDBInstance", req, cb)
  }

  /**
   * 本接口（DisIsolateDBInstances）用于解隔离实例
   */
  async DisIsolateDBInstances(
    req: DisIsolateDBInstancesRequest,
    cb?: (error: string, rep: DisIsolateDBInstancesResponse) => void
  ): Promise<DisIsolateDBInstancesResponse> {
    return this.request("DisIsolateDBInstances", req, cb)
  }

  /**
   * 本接口（DescribeDBVersions）用于查询支持的数据库版本。
   */
  async DescribeDBVersions(
    req: DescribeDBVersionsRequest,
    cb?: (error: string, rep: DescribeDBVersionsResponse) => void
  ): Promise<DescribeDBVersionsResponse> {
    return this.request("DescribeDBVersions", req, cb)
  }

  /**
   * 本接口（ModifyParameterTemplate）主要用于修改参数模板名称，描述等配置，也可用于管理参数模板中的参数列表。
   */
  async ModifyParameterTemplate(
    req: ModifyParameterTemplateRequest,
    cb?: (error: string, rep: ModifyParameterTemplateResponse) => void
  ): Promise<ModifyParameterTemplateResponse> {
    return this.request("ModifyParameterTemplate", req, cb)
  }

  /**
     * 本接口（CreateParameterTemplate）用于创建参数模板。可直接新建模板，也可复制已有模板或将实例当前的参数配置另存为模板。

- 复制模板时，传入 SourceTemplateId。
- 从实例另存时，传入 SourceInstanceId 和源实例所在的地域 Region。
- SourceTemplateId 和 SourceInstanceId 不能同时传入。以上三种方式均可通过 ParamList 指定参数值。
     */
  async CreateParameterTemplate(
    req: CreateParameterTemplateRequest,
    cb?: (error: string, rep: CreateParameterTemplateResponse) => void
  ): Promise<CreateParameterTemplateResponse> {
    return this.request("CreateParameterTemplate", req, cb)
  }

  /**
   * 本接口(CreateReadOnlyDBInstance)用于创建只读实例
   */
  async CreateReadOnlyDBInstance(
    req: CreateReadOnlyDBInstanceRequest,
    cb?: (error: string, rep: CreateReadOnlyDBInstanceResponse) => void
  ): Promise<CreateReadOnlyDBInstanceResponse> {
    return this.request("CreateReadOnlyDBInstance", req, cb)
  }

  /**
   * 本接口（DescribeMem0Service）用于查询某个实例的Mem0服务信息
   */
  async DescribeMem0Service(
    req: DescribeMem0ServiceRequest,
    cb?: (error: string, rep: DescribeMem0ServiceResponse) => void
  ): Promise<DescribeMem0ServiceResponse> {
    return this.request("DescribeMem0Service", req, cb)
  }

  /**
   * 查询审计日志文件
   */
  async DescribeAuditLogFiles(
    req: DescribeAuditLogFilesRequest,
    cb?: (error: string, rep: DescribeAuditLogFilesResponse) => void
  ): Promise<DescribeAuditLogFilesResponse> {
    return this.request("DescribeAuditLogFiles", req, cb)
  }

  /**
   * 本接口(DescribeBackupSummaries)用于查询实例备份的统计信息，返回以实例为维度的备份个数、占用容量等信息（容量单位为字节）。
   */
  async DescribeBackupSummaries(
    req: DescribeBackupSummariesRequest,
    cb?: (error: string, rep: DescribeBackupSummariesResponse) => void
  ): Promise<DescribeBackupSummariesResponse> {
    return this.request("DescribeBackupSummaries", req, cb)
  }

  /**
   * 本接口用于对开启CAM验证的账户执行手动刷新密码。
   */
  async RefreshAccountPassword(
    req: RefreshAccountPasswordRequest,
    cb?: (error: string, rep: RefreshAccountPasswordResponse) => void
  ): Promise<RefreshAccountPasswordResponse> {
    return this.request("RefreshAccountPassword", req, cb)
  }

  /**
   * 本接口（UpgradeDBInstanceMajorVersion）用于升级实例内核大版本，例如从PostgreSQL 12升级到PostgreSQL 15。
   */
  async UpgradeDBInstanceMajorVersion(
    req: UpgradeDBInstanceMajorVersionRequest,
    cb?: (error: string, rep: UpgradeDBInstanceMajorVersionResponse) => void
  ): Promise<UpgradeDBInstanceMajorVersionResponse> {
    return this.request("UpgradeDBInstanceMajorVersion", req, cb)
  }

  /**
   * 本接口(RebalanceReadOnlyGroup)用于重新均衡 RO 组内实例的负载。注意，RO 组内 RO 实例会有一次数据库连接瞬断，请确保应用程序能重连数据库，谨慎操作。
   */
  async RebalanceReadOnlyGroup(
    req: RebalanceReadOnlyGroupRequest,
    cb?: (error: string, rep: RebalanceReadOnlyGroupResponse) => void
  ): Promise<RebalanceReadOnlyGroupResponse> {
    return this.request("RebalanceReadOnlyGroup", req, cb)
  }

  /**
   * 本接口（DeletionProtection）用于开启或关闭实例销毁保护
   */
  async ModifyDBInstanceDeletionProtection(
    req: ModifyDBInstanceDeletionProtectionRequest,
    cb?: (error: string, rep: ModifyDBInstanceDeletionProtectionResponse) => void
  ): Promise<ModifyDBInstanceDeletionProtectionResponse> {
    return this.request("ModifyDBInstanceDeletionProtection", req, cb)
  }

  /**
   * 本接口（CreateReadOnlyGroupNetworkAccess）用于创建RO组的网络。创建网络的数量最多为2个。
   */
  async CreateReadOnlyGroupNetworkAccess(
    req: CreateReadOnlyGroupNetworkAccessRequest,
    cb?: (error: string, rep: CreateReadOnlyGroupNetworkAccessResponse) => void
  ): Promise<CreateReadOnlyGroupNetworkAccessResponse> {
    return this.request("CreateReadOnlyGroupNetworkAccess", req, cb)
  }

  /**
   * 本接口 （DescribeEncryptionKeys） 用于查询实例的密钥信息列表。
   */
  async DescribeEncryptionKeys(
    req: DescribeEncryptionKeysRequest,
    cb?: (error: string, rep: DescribeEncryptionKeysResponse) => void
  ): Promise<DescribeEncryptionKeysResponse> {
    return this.request("DescribeEncryptionKeys", req, cb)
  }

  /**
   * 本接口（ModifyDBInstancesProject）用于修改实例所属项目。
   */
  async ModifyDBInstancesProject(
    req: ModifyDBInstancesProjectRequest,
    cb?: (error: string, rep: ModifyDBInstancesProjectResponse) => void
  ): Promise<ModifyDBInstancesProjectResponse> {
    return this.request("ModifyDBInstancesProject", req, cb)
  }

  /**
   * 本接口（UpgradeDBInstanceKernelVersion）用于升级实例的内核版本号。
   */
  async UpgradeDBInstanceKernelVersion(
    req: UpgradeDBInstanceKernelVersionRequest,
    cb?: (error: string, rep: UpgradeDBInstanceKernelVersionResponse) => void
  ): Promise<UpgradeDBInstanceKernelVersionResponse> {
    return this.request("UpgradeDBInstanceKernelVersion", req, cb)
  }

  /**
   * 本接口（ResetAccountPassword）用于重置实例的账户密码。
   */
  async ResetAccountPassword(
    req: ResetAccountPasswordRequest,
    cb?: (error: string, rep: ResetAccountPasswordResponse) => void
  ): Promise<ResetAccountPasswordResponse> {
    return this.request("ResetAccountPassword", req, cb)
  }

  /**
   * 本接口（RestartDBInstance）用于重启实例。
   */
  async RestartDBInstance(
    req: RestartDBInstanceRequest,
    cb?: (error: string, rep: RestartDBInstanceResponse) => void
  ): Promise<RestartDBInstanceResponse> {
    return this.request("RestartDBInstance", req, cb)
  }

  /**
   * 查询审计实例列表
   */
  async DescribeAuditInstanceList(
    req: DescribeAuditInstanceListRequest,
    cb?: (error: string, rep: DescribeAuditInstanceListResponse) => void
  ): Promise<DescribeAuditInstanceListResponse> {
    return this.request("DescribeAuditInstanceList", req, cb)
  }

  /**
   * 可对实例进行网络的删除操作（实例内至少保留一个网络）。
   */
  async DeleteDBInstanceNetworkAccess(
    req: DeleteDBInstanceNetworkAccessRequest,
    cb?: (error: string, rep: DeleteDBInstanceNetworkAccessResponse) => void
  ): Promise<DeleteDBInstanceNetworkAccessResponse> {
    return this.request("DeleteDBInstanceNetworkAccess", req, cb)
  }

  /**
   * 本接口(DeleteReadOnlyGroup)用于删除指定的只读组
   */
  async DeleteReadOnlyGroup(
    req: DeleteReadOnlyGroupRequest,
    cb?: (error: string, rep: DeleteReadOnlyGroupResponse) => void
  ): Promise<DeleteReadOnlyGroupResponse> {
    return this.request("DeleteReadOnlyGroup", req, cb)
  }

  /**
   * 查询数据库审计日志
   */
  async DescribeAuditLogs(
    req: DescribeAuditLogsRequest,
    cb?: (error: string, rep: DescribeAuditLogsResponse) => void
  ): Promise<DescribeAuditLogsResponse> {
    return this.request("DescribeAuditLogs", req, cb)
  }

  /**
   * 本接口（DescribeDBXlogs）用于获取实例Xlog列表。 **本接口属于早期接口，已停止功能迭代，推荐使用接口**[DescribeLogBackups](https://cloud.tencent.com/document/api/409/89021)**替代**。
   */
  async DescribeDBXlogs(
    req: DescribeDBXlogsRequest,
    cb?: (error: string, rep: DescribeDBXlogsResponse) => void
  ): Promise<DescribeDBXlogsResponse> {
    return this.request("DescribeDBXlogs", req, cb)
  }

  /**
   * 本接口 (DescribeDBInstanceAttribute) 用于查询某个实例的详情信息。
   */
  async DescribeDBInstanceAttribute(
    req: DescribeDBInstanceAttributeRequest,
    cb?: (error: string, rep: DescribeDBInstanceAttributeResponse) => void
  ): Promise<DescribeDBInstanceAttributeResponse> {
    return this.request("DescribeDBInstanceAttribute", req, cb)
  }

  /**
     * 本接口（ModifyDBInstanceHAConfig）用于修改实例HA配置信息。其中HA配置信息包括：
<li>允许备节点切换为主节点的条件配置</li>
<li>半同步实例使用同步复制或异步复制的条件配置</li>
     */
  async ModifyDBInstanceHAConfig(
    req: ModifyDBInstanceHAConfigRequest,
    cb?: (error: string, rep: ModifyDBInstanceHAConfigResponse) => void
  ): Promise<ModifyDBInstanceHAConfigResponse> {
    return this.request("ModifyDBInstanceHAConfig", req, cb)
  }

  /**
   * 本接口（DeleteLogBackup）用于删除实例指定日志备份。
   */
  async DeleteLogBackup(
    req: DeleteLogBackupRequest,
    cb?: (error: string, rep: DeleteLogBackupResponse) => void
  ): Promise<DeleteLogBackupResponse> {
    return this.request("DeleteLogBackup", req, cb)
  }

  /**
   * 本接口（IsolateDBInstances）用于隔离实例。
   */
  async IsolateDBInstances(
    req: IsolateDBInstancesRequest,
    cb?: (error: string, rep: IsolateDBInstancesResponse) => void
  ): Promise<IsolateDBInstancesResponse> {
    return this.request("IsolateDBInstances", req, cb)
  }

  /**
   * 本接口（ModifyBaseBackupExpireTime）用于修改实例指定数据备份的过期时间。
   */
  async ModifyBaseBackupExpireTime(
    req: ModifyBaseBackupExpireTimeRequest,
    cb?: (error: string, rep: ModifyBaseBackupExpireTimeResponse) => void
  ): Promise<ModifyBaseBackupExpireTimeResponse> {
    return this.request("ModifyBaseBackupExpireTime", req, cb)
  }

  /**
   * 本接口（CreateReadOnlyGroup）用于创建只读组
   */
  async CreateReadOnlyGroup(
    req: CreateReadOnlyGroupRequest,
    cb?: (error: string, rep: CreateReadOnlyGroupResponse) => void
  ): Promise<CreateReadOnlyGroupResponse> {
    return this.request("CreateReadOnlyGroup", req, cb)
  }

  /**
   * 此接口（DescribeSlowQueryList）用于查询指定时间范围内的所有慢查询。
   */
  async DescribeSlowQueryList(
    req: DescribeSlowQueryListRequest,
    cb?: (error: string, rep: DescribeSlowQueryListResponse) => void
  ): Promise<DescribeSlowQueryListResponse> {
    return this.request("DescribeSlowQueryList", req, cb)
  }

  /**
   * 本接口（DescribeLogBackups）用于查询日志备份列表。
   */
  async DescribeLogBackups(
    req: DescribeLogBackupsRequest,
    cb?: (error: string, rep: DescribeLogBackupsResponse) => void
  ): Promise<DescribeLogBackupsResponse> {
    return this.request("DescribeLogBackups", req, cb)
  }

  /**
   * 本接口（ClosePostgRestService）用于关闭实例的PostgREST服务
   */
  async ClosePostgRESTService(
    req: ClosePostgRESTServiceRequest,
    cb?: (error: string, rep: ClosePostgRESTServiceResponse) => void
  ): Promise<ClosePostgRESTServiceResponse> {
    return this.request("ClosePostgRESTService", req, cb)
  }

  /**
   * 本接口（CloseDBExtranetAccess）用于关闭实例公网地址。
   */
  async CloseDBExtranetAccess(
    req: CloseDBExtranetAccessRequest,
    cb?: (error: string, rep: CloseDBExtranetAccessResponse) => void
  ): Promise<CloseDBExtranetAccessResponse> {
    return this.request("CloseDBExtranetAccess", req, cb)
  }

  /**
   * 本接口（AddDBInstanceToReadOnlyGroup）用于添加只读实例到只读组
   */
  async AddDBInstanceToReadOnlyGroup(
    req: AddDBInstanceToReadOnlyGroupRequest,
    cb?: (error: string, rep: AddDBInstanceToReadOnlyGroupResponse) => void
  ): Promise<AddDBInstanceToReadOnlyGroupResponse> {
    return this.request("AddDBInstanceToReadOnlyGroup", req, cb)
  }

  /**
   * 本接口（DescribeAccounts）用于查询实例的数据库账号列表。
   */
  async DescribeAccounts(
    req: DescribeAccountsRequest,
    cb?: (error: string, rep: DescribeAccountsResponse) => void
  ): Promise<DescribeAccountsResponse> {
    return this.request("DescribeAccounts", req, cb)
  }

  /**
   * 本接口（DescribeCloneDBInstanceSpec）用于查询克隆实例可选择的最小规格，包括SpecCode和磁盘。
   */
  async DescribeCloneDBInstanceSpec(
    req: DescribeCloneDBInstanceSpecRequest,
    cb?: (error: string, rep: DescribeCloneDBInstanceSpecResponse) => void
  ): Promise<DescribeCloneDBInstanceSpecResponse> {
    return this.request("DescribeCloneDBInstanceSpec", req, cb)
  }

  /**
   * 本接口 (DescribeDBInstances) 用于查询一个或多个实例的详细信息。
   */
  async DescribeDBInstances(
    req: DescribeDBInstancesRequest,
    cb?: (error: string, rep: DescribeDBInstancesResponse) => void
  ): Promise<DescribeDBInstancesResponse> {
    return this.request("DescribeDBInstances", req, cb)
  }

  /**
   * 本接口（DescribeBackupDownloadRestriction）用于查询备份文件下载限制。
   */
  async DescribeBackupDownloadRestriction(
    req?: DescribeBackupDownloadRestrictionRequest,
    cb?: (error: string, rep: DescribeBackupDownloadRestrictionResponse) => void
  ): Promise<DescribeBackupDownloadRestrictionResponse> {
    return this.request("DescribeBackupDownloadRestriction", req, cb)
  }

  /**
   * 本接口(ModifyReadOnlyGroupConfig)用于更新只读组配置信息
   */
  async ModifyReadOnlyGroupConfig(
    req: ModifyReadOnlyGroupConfigRequest,
    cb?: (error: string, rep: ModifyReadOnlyGroupConfigResponse) => void
  ): Promise<ModifyReadOnlyGroupConfigResponse> {
    return this.request("ModifyReadOnlyGroupConfig", req, cb)
  }

  /**
   * 本接口（RemoveDBInstanceFromReadOnlyGroup）用户将只读实例从只读组中移除
   */
  async RemoveDBInstanceFromReadOnlyGroup(
    req: RemoveDBInstanceFromReadOnlyGroupRequest,
    cb?: (error: string, rep: RemoveDBInstanceFromReadOnlyGroupResponse) => void
  ): Promise<RemoveDBInstanceFromReadOnlyGroupResponse> {
    return this.request("RemoveDBInstanceFromReadOnlyGroup", req, cb)
  }

  /**
   * 此接口用于创建备份策略。
   */
  async CreateBackupPlan(
    req: CreateBackupPlanRequest,
    cb?: (error: string, rep: CreateBackupPlanResponse) => void
  ): Promise<CreateBackupPlanResponse> {
    return this.request("CreateBackupPlan", req, cb)
  }

  /**
   * 本接口（DescribeParamsEvent）用于查询参数修改事件。
   */
  async DescribeParamsEvent(
    req: DescribeParamsEventRequest,
    cb?: (error: string, rep: DescribeParamsEventResponse) => void
  ): Promise<DescribeParamsEventResponse> {
    return this.request("DescribeParamsEvent", req, cb)
  }

  /**
   * 查询代理可售规格
   */
  async DescribeDBProxySpecs(
    req: DescribeDBProxySpecsRequest,
    cb?: (error: string, rep: DescribeDBProxySpecsResponse) => void
  ): Promise<DescribeDBProxySpecsResponse> {
    return this.request("DescribeDBProxySpecs", req, cb)
  }

  /**
   * 本接口（DescribeClasses）用于查询实例售卖规格。
   */
  async DescribeClasses(
    req: DescribeClassesRequest,
    cb?: (error: string, rep: DescribeClassesResponse) => void
  ): Promise<DescribeClassesResponse> {
    return this.request("DescribeClasses", req, cb)
  }

  /**
   * 本接口（DescribeOrders）用于查询订单信息。
   */
  async DescribeOrders(
    req: DescribeOrdersRequest,
    cb?: (error: string, rep: DescribeOrdersResponse) => void
  ): Promise<DescribeOrdersResponse> {
    return this.request("DescribeOrders", req, cb)
  }

  /**
     * 本接口（SwitchDBInstancePrimary）用于切换实例主备关系。
<li>通过主动发起切换，可以验证业务能否正确处理实例主备切换的场景</li>
<li>通过使用强制切换，可以在备节点延迟不满足切换条件时，强制发起主从切换</li>
<li>只有主实例可以执行该操作</li>
     */
  async SwitchDBInstancePrimary(
    req: SwitchDBInstancePrimaryRequest,
    cb?: (error: string, rep: SwitchDBInstancePrimaryResponse) => void
  ): Promise<SwitchDBInstancePrimaryResponse> {
    return this.request("SwitchDBInstancePrimary", req, cb)
  }

  /**
   * 本接口（ModifyReadOnlyDBInstanceWeight）用于修改只读实例权重
   */
  async ModifyReadOnlyDBInstanceWeight(
    req: ModifyReadOnlyDBInstanceWeightRequest,
    cb?: (error: string, rep: ModifyReadOnlyDBInstanceWeightResponse) => void
  ): Promise<ModifyReadOnlyDBInstanceWeightResponse> {
    return this.request("ModifyReadOnlyDBInstanceWeight", req, cb)
  }

  /**
   * 本接口（ModifyDBProxy）用于修改数据库代理（Proxy）。支持两种模式：①仅修改 Description 时同步生效，不下单，DealName 为空；②变更 Proxy 节点规格或数量（ProxyNodeCustom）时走计费下单流程，异步触发变配任务，返回 DealName。可通过 SwitchTag 控制变配执行时机。
   */
  async ModifyDBProxy(
    req: ModifyDBProxyRequest,
    cb?: (error: string, rep: ModifyDBProxyResponse) => void
  ): Promise<ModifyDBProxyResponse> {
    return this.request("ModifyDBProxy", req, cb)
  }

  /**
   * 本接口 (DescribeBackupPlans) 用于实例所有的备份计划查询
   */
  async DescribeBackupPlans(
    req: DescribeBackupPlansRequest,
    cb?: (error: string, rep: DescribeBackupPlansResponse) => void
  ): Promise<DescribeBackupPlansResponse> {
    return this.request("DescribeBackupPlans", req, cb)
  }

  /**
   * 删除审计日志文件
   */
  async DeleteAuditLogFile(
    req: DeleteAuditLogFileRequest,
    cb?: (error: string, rep: DeleteAuditLogFileResponse) => void
  ): Promise<DeleteAuditLogFileResponse> {
    return this.request("DeleteAuditLogFile", req, cb)
  }

  /**
   * 当升级完成后，对处于等待切换状态下的实例，强制实例立即切换。
   */
  async ModifySwitchTimePeriod(
    req: ModifySwitchTimePeriodRequest,
    cb?: (error: string, rep: ModifySwitchTimePeriodResponse) => void
  ): Promise<ModifySwitchTimePeriodResponse> {
    return this.request("ModifySwitchTimePeriod", req, cb)
  }

  /**
   * 本接口（OpenDBExtranetAccess）用于开通实例公网地址。
   */
  async OpenDBExtranetAccess(
    req: OpenDBExtranetAccessRequest,
    cb?: (error: string, rep: OpenDBExtranetAccessResponse) => void
  ): Promise<OpenDBExtranetAccessResponse> {
    return this.request("OpenDBExtranetAccess", req, cb)
  }

  /**
   * 修改数据库所有者
   */
  async ModifyDatabaseOwner(
    req: ModifyDatabaseOwnerRequest,
    cb?: (error: string, rep: ModifyDatabaseOwnerResponse) => void
  ): Promise<ModifyDatabaseOwnerResponse> {
    return this.request("ModifyDatabaseOwner", req, cb)
  }

  /**
   * 此接口用于删除数据库账号，需要同时输入Oid与UserName，避免误删。注：该接口可重入，如果账号已经不存在，调用此接口进行删除时不会报错。
   */
  async DeleteAccount(
    req: DeleteAccountRequest,
    cb?: (error: string, rep: DeleteAccountResponse) => void
  ): Promise<DeleteAccountResponse> {
    return this.request("DeleteAccount", req, cb)
  }

  /**
   * 本接口 (ModifyBackupPlan) 用于实例备份计划的修改，默认是在每天的凌晨开始全量备份，备份保留时长是7天。可以根据此接口指定时间进行实例的备份。
   */
  async ModifyBackupPlan(
    req: ModifyBackupPlanRequest,
    cb?: (error: string, rep: ModifyBackupPlanResponse) => void
  ): Promise<ModifyBackupPlanResponse> {
    return this.request("ModifyBackupPlan", req, cb)
  }

  /**
   * 本接口（CreateDBProxyAddress）用于为指定实例的数据库代理创建连接地址。该接口为异步接口，调用成功后返回 TaskId，可通过 DescribeTasks 接口查询任务执行进度。<p>支持同时配置读写分离策略，包括权重模式、路由分配、延迟剔除、故障转移等高级功能。</p>
   */
  async CreateDBProxyAddress(
    req: CreateDBProxyAddressRequest,
    cb?: (error: string, rep: CreateDBProxyAddressResponse) => void
  ): Promise<CreateDBProxyAddressResponse> {
    return this.request("CreateDBProxyAddress", req, cb)
  }

  /**
   * 修改数据库实例的审计功能
   */
  async ModifyAuditService(
    req: ModifyAuditServiceRequest,
    cb?: (error: string, rep: ModifyAuditServiceResponse) => void
  ): Promise<ModifyAuditServiceResponse> {
    return this.request("ModifyAuditService", req, cb)
  }

  /**
   * 本接口 (DescribeZones) 用于查询支持的可用区信息。
   */
  async DescribeZones(
    req: DescribeZonesRequest,
    cb?: (error: string, rep: DescribeZonesResponse) => void
  ): Promise<DescribeZonesResponse> {
    return this.request("DescribeZones", req, cb)
  }

  /**
   * 本接口用于查询实例SSL状态
   */
  async DescribeDBInstanceSSLConfig(
    req: DescribeDBInstanceSSLConfigRequest,
    cb?: (error: string, rep: DescribeDBInstanceSSLConfigResponse) => void
  ): Promise<DescribeDBInstanceSSLConfigResponse> {
    return this.request("DescribeDBInstanceSSLConfig", req, cb)
  }

  /**
   * 删除备份策略
   */
  async DeleteBackupPlan(
    req: DeleteBackupPlanRequest,
    cb?: (error: string, rep: DeleteBackupPlanResponse) => void
  ): Promise<DeleteBackupPlanResponse> {
    return this.request("DeleteBackupPlan", req, cb)
  }

  /**
   * 本接口（DestroyDBProxy）用于销毁指定的数据库代理（Proxy）。接口仅返回 RequestId，销毁动作由计费回调异步触发 ProxyDestroy 任务，内部统一完成「隔离 + 销毁」全部步骤（释放 VIP、解绑安全组、回收资源、上报计费等），用户无需先调用隔离接口。
   */
  async DestroyDBProxy(
    req: DestroyDBProxyRequest,
    cb?: (error: string, rep: DestroyDBProxyResponse) => void
  ): Promise<DestroyDBProxyResponse> {
    return this.request("DestroyDBProxy", req, cb)
  }

  /**
   * 本接口（InquiryPriceUpgradeDBInstance）用于查询升级实例的价格。只支持按量计费实例。
   */
  async InquiryPriceUpgradeDBInstance(
    req: InquiryPriceUpgradeDBInstanceRequest,
    cb?: (error: string, rep: InquiryPriceUpgradeDBInstanceResponse) => void
  ): Promise<InquiryPriceUpgradeDBInstanceResponse> {
    return this.request("InquiryPriceUpgradeDBInstance", req, cb)
  }

  /**
   * 修改某账号对某数据库对象的权限、修改账号类型。
   */
  async ModifyAccountPrivileges(
    req: ModifyAccountPrivilegesRequest,
    cb?: (error: string, rep: ModifyAccountPrivilegesResponse) => void
  ): Promise<ModifyAccountPrivilegesResponse> {
    return this.request("ModifyAccountPrivileges", req, cb)
  }

  /**
   * 本接口（InquiryPriceRenewDBInstance）用于查询续费实例的价格。
   */
  async InquiryPriceRenewDBInstance(
    req: InquiryPriceRenewDBInstanceRequest,
    cb?: (error: string, rep: InquiryPriceRenewDBInstanceResponse) => void
  ): Promise<InquiryPriceRenewDBInstanceResponse> {
    return this.request("InquiryPriceRenewDBInstance", req, cb)
  }

  /**
   * 本接口（ModifyDBInstanceSecurityGroups）用于修改实例安全组。
   */
  async ModifyDBInstanceSecurityGroups(
    req: ModifyDBInstanceSecurityGroupsRequest,
    cb?: (error: string, rep: ModifyDBInstanceSecurityGroupsResponse) => void
  ): Promise<ModifyDBInstanceSecurityGroupsResponse> {
    return this.request("ModifyDBInstanceSecurityGroups", req, cb)
  }

  /**
   * 本接口（DeleteBaseBackup）用于删除实例指定数据备份。
   */
  async DeleteBaseBackup(
    req: DeleteBaseBackupRequest,
    cb?: (error: string, rep: DeleteBaseBackupResponse) => void
  ): Promise<DeleteBaseBackupResponse> {
    return this.request("DeleteBaseBackup", req, cb)
  }

  /**
   * 本接口（CreateDBProxy）用于为指定的 PostgreSQL 实例创建数据库代理（Proxy）。走计费下单流程，下单成功后异步发起 Proxy 创建任务，同步返回订单号 DealName 与 Proxy 实例 ID ProxyGroupId。当前仅支持后付费按量计费。
   */
  async CreateDBProxy(
    req: CreateDBProxyRequest,
    cb?: (error: string, rep: CreateDBProxyResponse) => void
  ): Promise<CreateDBProxyResponse> {
    return this.request("CreateDBProxy", req, cb)
  }

  /**
   * 此接口用于锁定数据库账号，锁定后账号当前连接会断开，并且无法建立新连接。
   */
  async LockAccount(
    req: LockAccountRequest,
    cb?: (error: string, rep: LockAccountResponse) => void
  ): Promise<LockAccountResponse> {
    return this.request("LockAccount", req, cb)
  }

  /**
   * 本接口（ModifyDBProxySSLConfig）用于修改数据库代理连接地址的 SSL 配置。该接口为异步接口，调用成功后返回 TaskId，可通过 DescribeTasks 接口查询任务执行进度。<p>当前仅支持物理机（local）存储类型的代理开启 SSL。SSL 开启时需提供 ConnectAddress，且必须与代理地址的 Vip 保持一致。</p><p>当 SSL 状态与当前配置一致时，接口直接返回成功，TaskId 为 0，无需等待任务。</p>
   */
  async ModifyDBProxySSLConfig(
    req: ModifyDBProxySSLConfigRequest,
    cb?: (error: string, rep: ModifyDBProxySSLConfigResponse) => void
  ): Promise<ModifyDBProxySSLConfigResponse> {
    return this.request("ModifyDBProxySSLConfig", req, cb)
  }

  /**
   * 本接口（DescribeDBProxy）用于查询指定 PostgreSQL 实例下的数据库代理（Proxy）信息，包含 Proxy 节点列表与接入地址列表。可选传入 ProxyGroupId 精确查询某一 Proxy；不传则返回该实例下的全部 Proxy。
   */
  async DescribeDBProxy(
    req: DescribeDBProxyRequest,
    cb?: (error: string, rep: DescribeDBProxyResponse) => void
  ): Promise<DescribeDBProxyResponse> {
    return this.request("DescribeDBProxy", req, cb)
  }

  /**
   * 开启数据库实例的审计功能
   */
  async OpenAuditService(
    req: OpenAuditServiceRequest,
    cb?: (error: string, rep: OpenAuditServiceResponse) => void
  ): Promise<OpenAuditServiceResponse> {
    return this.request("OpenAuditService", req, cb)
  }

  /**
   * 本接口（DescribeReadOnlyGroups）用于查询只读组列表
   */
  async DescribeReadOnlyGroups(
    req: DescribeReadOnlyGroupsRequest,
    cb?: (error: string, rep: DescribeReadOnlyGroupsResponse) => void
  ): Promise<DescribeReadOnlyGroupsResponse> {
    return this.request("DescribeReadOnlyGroups", req, cb)
  }

  /**
     * 本接口 (CreateInstances) 用于创建一个或者多个PostgreSQL实例，通过此接口创建的实例无需进行初始化，可直接使用。
<li>实例创建成功后将自动开机启动，实例状态变为“运行中”。</li>
<li>预付费实例的购买会预先扣除本次实例购买所需金额，按小时后付费实例购买会预先冻结本次实例购买一小时内所需金额，在调用本接口前请确保账户余额充足。</li>
     */
  async CreateInstances(
    req: CreateInstancesRequest,
    cb?: (error: string, rep: CreateInstancesResponse) => void
  ): Promise<CreateInstancesResponse> {
    return this.request("CreateInstances", req, cb)
  }

  /**
   * 本接口（CloseMem0Service）用于关闭实例的Mem0服务
   */
  async CloseMem0Service(
    req: CloseMem0ServiceRequest,
    cb?: (error: string, rep: CloseMem0ServiceResponse) => void
  ): Promise<CloseMem0ServiceResponse> {
    return this.request("CloseMem0Service", req, cb)
  }

  /**
   * 本接口用于修改实例SSL配置，功能包含开启、关闭、修改SSL证书保护的连接地址。
   */
  async ModifyDBInstanceSSLConfig(
    req: ModifyDBInstanceSSLConfigRequest,
    cb?: (error: string, rep: ModifyDBInstanceSSLConfigResponse) => void
  ): Promise<ModifyDBInstanceSSLConfigResponse> {
    return this.request("ModifyDBInstanceSSLConfig", req, cb)
  }
}
