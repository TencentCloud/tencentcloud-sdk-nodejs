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
  GroupInfoMember,
  PartitionOffset,
  DescribeACLRequest,
  DescribeTopicSyncReplicaResponse,
  FetchMessageByOffsetRequest,
  DescribeConnectResourceResp,
  AuthorizeTokenResponse,
  IcebergConnectParam,
  EsParam,
  DescribeAclRuleResponse,
  DtsParam,
  CancelAuthorizationTokenRequest,
  MongoDBParam,
  DeleteTopicRequest,
  FetchMessageListByOffsetRequest,
  Region,
  CreateAclRuleRequest,
  RouteFilter,
  DescribeInstancesDetailResponse,
  InstanceRoute,
  DescribeTaskStatusRequest,
  DescribeAclRuleRequest,
  RestartDatahubTaskRequest,
  JgwOperateResponse,
  MqttParam,
  BrokerTopicFlowData,
  CreateSystemMaintenanceTimeRequest,
  Tag,
  ModifyAclRuleResponse,
  CreateMetaDataAndOffsetSyncDatahubTaskRequest,
  RecordMapping,
  SecurityGroupRoute,
  MongoDBModifyConnectParam,
  FetchMessageListByOffsetResponse,
  DeleteRouteTriggerTimeRequest,
  CreatePostPaidInstanceRequest,
  ModifyInstanceAttributesConfig,
  AuthorizeTokenRequest,
  RenewCkafkaInstanceResponse,
  CreatePartitionResponse,
  MySQLParam,
  Partitions,
  DescribeTopicResponse,
  ConsumerGroupResponse,
  CreateTopicIpWhiteListResponse,
  FailureParam,
  CreateTopicRequest,
  DeleteAclResponse,
  DynamicRetentionTime,
  InstanceDetailResponse,
  DescribeDatahubGroupOffsetsResponse,
  InquiryPublicNetworkParam,
  DeleteConnectResourceResponse,
  RestartDatahubTaskResponse,
  CreateMetaAndDataSyncDatahubTaskRequest,
  BatchContent,
  ScfParam,
  DescribeTopicRequest,
  IsolatedInstancePreRequest,
  PostgreSQLModifyConnectParam,
  ModifyAclRuleRequest,
  Group,
  PrometheusResult,
  ModifyRoutineMaintenanceTaskRequest,
  Instance,
  DescribeInstanceAttributesResponse,
  TopicDetailResponse,
  MariaDBModifyConnectParam,
  DisassociateRoutesSecurityGroupRequest,
  CreateTopicResponse,
  KafkaConnectParam,
  DatahubTaskInfo,
  UpgradeBrokerVersionResponse,
  DescribeConsumerGroupResponse,
  CreateInstancePostData,
  DescModifyType,
  ExternalAccessInfoWrapper,
  InstanceAttributesResponse,
  DescribeDatahubTopicsResponse,
  TopicParam,
  KafkaParam,
  Connection,
  BatchCreateAclResponse,
  ModifyAccessPolicyResponse,
  IpWhitelistDTO,
  DeleteRouteRequest,
  MongoDBConnectParam,
  RowParam,
  DateParam,
  ScalingDownResp,
  PrivateLinkParam,
  DescribeGroupInfoResponse,
  CreateTopicResp,
  TaskStatusResponse,
  DescribeGroup,
  SecurityGroupRouteOperateResp,
  DescribeTopicDetailRequest,
  DescribeGroupOffsetsResponse,
  ConsumerRecord,
  DeleteGroupResponse,
  CreateTokenResponse,
  DescribeGroupOffsetsRequest,
  DescribeDatahubTopicResp,
  InstanceDetail,
  ThrottleRuleResult,
  InstanceQuotaConfigResp,
  DescribeTopicDetailResponse,
  SecurityGroupRouteResp,
  LatestBrokerVersion,
  DeleteAclRequest,
  DeleteThrottleRuleRequest,
  RouteDTO,
  DescribeDatahubTaskResponse,
  FetchLatestDatahubMessageListRequest,
  PauseDatahubTaskResponse,
  CreateConnectResourceResponse,
  SubscribedInfo,
  SplitParam,
  DescribeAccessPolicyRequest,
  InquiryDetailPrice,
  InquireCkafkaPriceResp,
  DescribeDatahubTasksResponse,
  FetchMessageByOffsetResponse,
  RegexReplaceParam,
  DescribeSecurityGroupRoutesResponse,
  AclRule,
  DescribeACLResponse,
  CreateMetaDataAndOffsetSyncDatahubTaskResponse,
  TopicMessageHeapRanking,
  InquireCkafkaPriceRequest,
  DescribeCkafkaZoneRequest,
  SaleInfo,
  IcebergParam,
  GroupResponse,
  FetchMessageListByTimestampRequest,
  DeleteConnectResourceRequest,
  DescribeTopicAttributesResponse,
  CreateConsumerResponse,
  RouteResponse,
  DescribeGroupResponse,
  TopicSubscribeGroup,
  DeleteUserResponse,
  CreateAclRequest,
  CreateConnectResourceRequest,
  ModifyRouteSecurityGroupsResponse,
  CreateDatahubTaskRes,
  ModifyInstanceAttributesResponse,
  DescribeConnectInfoResultDTO,
  CreateMetaSyncDatahubTaskRequest,
  TopicInSyncReplicaInfo,
  DescribeRegionRequest,
  CreateThrottleRuleRequest,
  ModifyRouteSecurityGroupsRequest,
  DtsConnectParam,
  ModifyAccessPolicyRequest,
  GroupOffsetResponse,
  AclResponse,
  MapParam,
  CtsdbConnectParam,
  ModifyInstanceAttributesRequest,
  ConsumerGroupSpeed,
  CreateAclRuleResponse,
  TableMapping,
  FetchDatahubMessageByOffsetResponse,
  DeleteDatahubTaskRequest,
  FieldParam,
  ModifyConnectResourceResponse,
  DescribeGroupRequest,
  InstanceScalingDownRequest,
  CreateCdcClusterRequest,
  DescribeInstancesDetailRequest,
  JsonPathReplaceParam,
  PrometheusDTO,
  CreateConsumerRequest,
  CreateDatahubTopicResponse,
  MqttConnectParam,
  FetchDatahubMessageByOffsetRequest,
  TopicInSyncReplicaResult,
  DescribeDatahubGroupOffsetsRequest,
  InquiryBasePrice,
  GroupInfoResponse,
  BatchModifyGroupOffsetsRequest,
  AssociateRoutesSecurityGroupRequest,
  InstanceResponse,
  DatahubTopicDTO,
  ModifyInstancePreRequest,
  ClsParam,
  TopicPartitionDO,
  AnalyseParam,
  BatchModifyTopicInfo,
  Price,
  EsModifyConnectParam,
  DescribeTypeInstancesRequest,
  SendMessageRequest,
  KVParam,
  BatchModifyTopicAttributesRequest,
  RenewCkafkaInstanceResp,
  DescribeDatahubTaskRes,
  DescribePrometheusRequest,
  FetchMessageListByTimestampResponse,
  DeleteInstancePostResponse,
  ModifyDatahubTopicRequest,
  CreateMetaAndDataSyncDatahubTaskResponse,
  DescribeDatahubTopicsResp,
  ModifyDatahubTaskResponse,
  InstanceVersion,
  DescribeConnectResourcesResponse,
  DescribeCkafkaVersionResponse,
  TopicDetail,
  DropCls,
  DeleteUserRequest,
  BatchModifyTopicResultDTO,
  DescribeTopicAttributesRequest,
  ConsumerGroup,
  DescribeDatahubTaskRequest,
  FetchLatestDatahubMessageListResponse,
  GroupOffsetPartition,
  DescribeDatahubTasksRes,
  DescribeInstancesResponse,
  BatchModifyTopicAttributesResponse,
  FilterMapParam,
  EsRecordMapping,
  TopicFlowRanking,
  GroupInfoTopics,
  TopicResult,
  UpgradeBrokerVersionRequest,
  CreateInstancePreData,
  EsConnectParam,
  CtsdbModifyConnectParam,
  DynamicDiskConfig,
  DorisModifyConnectParam,
  ZoneInfo,
  DescribeTopicSubscribeGroupResponse,
  DeleteAclRuleRequest,
  DescribeTypeInstancesResponse,
  ModifyConnectResourceRequest,
  SQLServerConnectParam,
  CreateTokenRequest,
  TdwParam,
  DescribeCvmInfoRequest,
  CdcClusterResponse,
  DescribeTaskStatusResponse,
  DescribeModifyTypeRequest,
  CreateUserResponse,
  BrokerTopicData,
  BatchAnalyseParam,
  DeleteInstancePostRequest,
  DescribeTopicProduceConnectionRequest,
  MariaDBParam,
  CreateMetaSyncDatahubTaskResponse,
  SubstrParam,
  DescribeTopicSubscribeGroupRequest,
  DeleteGroupSubscribeTopicRequest,
  DtsModifyConnectParam,
  InstanceConfigDO,
  DeleteAclRuleResponse,
  UserResponse,
  DescribeGroupInfoRequest,
  DescribeConnectResourcesResp,
  DescribeDatahubTopicsRequest,
  DescribeUserResponse,
  CosParam,
  ZoneResponse,
  DescribeThrottleRulesResponse,
  DeleteInstancePreRequest,
  ClickHouseSchema,
  ConsumerGroupTopic,
  TransformsParam,
  PauseDatahubTaskRequest,
  DescribeInstancesRequest,
  DescribeCkafkaZoneResponse,
  ModifyInstancePreResponse,
  CreateUserRequest,
  TopicAttributesResponse,
  InstanceChargeParam,
  CreateInstancePreResponse,
  CheckCdcClusterRequest,
  CvmAndIpInfo,
  TopicFlowRankingResult,
  InstanceScalingDownResponse,
  DescribeRouteRequest,
  CreatePostPaidInstanceResponse,
  ValueParam,
  LowercaseParam,
  DescribeAccessPolicyResponse,
  DatahubTaskIdRes,
  DescribeRouteResponse,
  ModifyDatahubTopicResponse,
  PostgreSQLParam,
  CtsdbParam,
  CreateTopicIpWhiteListRequest,
  MariaDBConnectParam,
  ResumeDatahubTaskResponse,
  ModifyTopicAttributesRequest,
  CreateInstancePreRequest,
  DeleteTopicResponse,
  ConnectResourceResourceIdResp,
  InquiryDiskParam,
  PostgreSQLConnectParam,
  MySQLModifyConnectParam,
  SQLServerParam,
  ReplaceParam,
  BatchCreateAclRequest,
  ResumeDatahubTaskRequest,
  DescribeConnectResourcesRequest,
  CreatePartitionRequest,
  InstanceDeleteResponse,
  DescribeInstanceAttributesRequest,
  Assignment,
  IcebergDatabaseInfo,
  UrlDecodeParam,
  CancelAuthorizationTokenResponse,
  MySQLConnectParam,
  CreateRouteRequest,
  SQLServerModifyConnectParam,
  DatahubResource,
  ClickHouseParam,
  CreateInstancePreResp,
  ClickHouseModifyConnectParam,
  DescribePrometheusResponse,
  SMTParam,
  CheckCdcClusterResponse,
  DescribeDatahubTasksRequest,
  DescribeTopicFlowRankingRequest,
  DorisConnectParam,
  Topic,
  BatchModifyGroupOffsetsResponse,
  CreateDatahubTopicRequest,
  CreateInstancePostResp,
  IsolatedInstancePreResponse,
  DescribeDatahubTopicResponse,
  DescribeThrottleRulesRequest,
  CreateCdcClusterResponse,
  OperateResponseData,
  ClusterInfo,
  DeleteGroupRequest,
  CreateThrottleRuleResponse,
  ModifyThrottleRuleResponse,
  DescribeConnectResourceRequest,
  DeleteRouteResponse,
  CreatePrometheusResponse,
  GroupOffsetTopic,
  ModifyGroupOffsetsResponse,
  Partition,
  CreateAclResponse,
  TransformParam,
  DisassociateRoutesSecurityGroupResponse,
  ModifyThrottleRuleRequest,
  DeleteInstancePreResponse,
  AssociateRoutesSecurityGroupResponse,
  DatahubTopicResp,
  DescribeCvmInfoResponse,
  DescribeRegionResponse,
  DeleteRouteTriggerTimeResponse,
  DealInstanceDTO,
  ThrottleRuleDetail,
  DescribeConnectResource,
  DescribeUserRequest,
  DescribeModifyTypeResponse,
  DescribeDatahubTopicRequest,
  Config,
  ModifyPasswordRequest,
  DeleteDatahubTopicRequest,
  ModifyTopicAttributesResponse,
  DescribeConsumerGroupRequest,
  VipEntity,
  DescribeTopicProduceConnectionResponse,
  User,
  DeleteDatahubTopicResponse,
  SendMessageResponse,
  ModifyRoutineMaintenanceTaskResponse,
  DescribeConnectResourceResponse,
  Filter,
  DescribeSecurityGroupRoutesRequest,
  ModifyPasswordResponse,
  DeleteGroupSubscribeTopicResponse,
  InquireCkafkaPriceResponse,
  CreateSystemMaintenanceTimeResponse,
  ListCvmAndIpInfoRsp,
  CreateRouteResponse,
  DeleteThrottleRuleResponse,
  DeleteDatahubTaskResponse,
  EventBusParam,
  DescribeTopicFlowRankingResponse,
  CreateDatahubTaskRequest,
  InquiryPrice,
  ModifyGroupOffsetsRequest,
  Route,
  AclRuleInfo,
  RenewCkafkaInstanceRequest,
  Acl,
  TopicRetentionTimeConfigRsp,
  SecondaryAnalyseParam,
  CreateDatahubTaskResponse,
  ClickHouseConnectParam,
  DescribeTopicSyncReplicaRequest,
  ModifyDatahubTaskRequest,
  CreatePrometheusRequest,
  AclRuleResp,
  DescribeCkafkaVersionRequest,
} from "./ckafka_models"

/**
 * ckafka client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("ckafka.tencentcloudapi.com", "2019-08-19", clientConfig)
  }

  /**
   * 获取消费分组信息
   */
  async DescribeGroupInfo(
    req: DescribeGroupInfoRequest,
    cb?: (error: string, rep: DescribeGroupInfoResponse) => void
  ): Promise<DescribeGroupInfoResponse> {
    return this.request("DescribeGroupInfo", req, cb)
  }

  /**
   * 本接口用于获取实例对应后端CVM信息，包括cvmId和ip等。用于专业版，标准版返回数据为空
   */
  async DescribeCvmInfo(
    req: DescribeCvmInfoRequest,
    cb?: (error: string, rep: DescribeCvmInfoResponse) => void
  ): Promise<DescribeCvmInfoResponse> {
    return this.request("DescribeCvmInfo", req, cb)
  }

  /**
   * 连接器实例同步任务-元数据同步
   */
  async CreateMetaSyncDatahubTask(
    req: CreateMetaSyncDatahubTaskRequest,
    cb?: (error: string, rep: CreateMetaSyncDatahubTaskResponse) => void
  ): Promise<CreateMetaSyncDatahubTaskResponse> {
    return this.request("CreateMetaSyncDatahubTask", req, cb)
  }

  /**
   * 预付费实例变配接口，调整磁盘，带宽,  分区
   */
  async ModifyInstancePre(
    req: ModifyInstancePreRequest,
    cb?: (error: string, rep: ModifyInstancePreResponse) => void
  ): Promise<ModifyInstancePreResponse> {
    return this.request("ModifyInstancePre", req, cb)
  }

  /**
   * 通过HTTP接入层发送消息
   */
  async SendMessage(
    req: SendMessageRequest,
    cb?: (error: string, rep: SendMessageResponse) => void
  ): Promise<SendMessageResponse> {
    return this.request("SendMessage", req, cb)
  }

  /**
   * 删除连接器连接
   */
  async DeleteConnectResource(
    req: DeleteConnectResourceRequest,
    cb?: (error: string, rep: DeleteConnectResourceResponse) => void
  ): Promise<DeleteConnectResourceResponse> {
    return this.request("DeleteConnectResource", req, cb)
  }

  /**
   * 删除消费分组订阅的topic(消费分组必须是Empty 状态)
   */
  async DeleteGroupSubscribeTopic(
    req: DeleteGroupSubscribeTopicRequest,
    cb?: (error: string, rep: DeleteGroupSubscribeTopicResponse) => void
  ): Promise<DeleteGroupSubscribeTopicResponse> {
    return this.request("DeleteGroupSubscribeTopic", req, cb)
  }

  /**
   * 查询用户信息
   */
  async DescribeUser(
    req: DescribeUserRequest,
    cb?: (error: string, rep: DescribeUserResponse) => void
  ): Promise<DescribeUserResponse> {
    return this.request("DescribeUser", req, cb)
  }

  /**
   * 获取Datahub消费分组offset
   */
  async DescribeDatahubGroupOffsets(
    req: DescribeDatahubGroupOffsetsRequest,
    cb?: (error: string, rep: DescribeDatahubGroupOffsetsResponse) => void
  ): Promise<DescribeDatahubGroupOffsetsResponse> {
    return this.request("DescribeDatahubGroupOffsets", req, cb)
  }

  /**
   * 查询消费分组信息
   */
  async DescribeConsumerGroup(
    req: DescribeConsumerGroupRequest,
    cb?: (error: string, rep: DescribeConsumerGroupResponse) => void
  ): Promise<DescribeConsumerGroupResponse> {
    return this.request("DescribeConsumerGroup", req, cb)
  }

  /**
   * 创建ckafka主题
   */
  async CreateTopic(
    req: CreateTopicRequest,
    cb?: (error: string, rep: CreateTopicResponse) => void
  ): Promise<CreateTopicResponse> {
    return this.request("CreateTopic", req, cb)
  }

  /**
   * 查询连接器任务详情
   */
  async DescribeDatahubTask(
    req: DescribeDatahubTaskRequest,
    cb?: (error: string, rep: DescribeDatahubTaskResponse) => void
  ): Promise<DescribeDatahubTaskResponse> {
    return this.request("DescribeDatahubTask", req, cb)
  }

  /**
   * 用于查询cdc-ckafka任务状态
   */
  async CheckCdcCluster(
    req: CheckCdcClusterRequest,
    cb?: (error: string, rep: CheckCdcClusterResponse) => void
  ): Promise<CheckCdcClusterResponse> {
    return this.request("CheckCdcCluster", req, cb)
  }

  /**
   * 获取Topic流量排行，消费者流量排行
   */
  async DescribeTopicFlowRanking(
    req: DescribeTopicFlowRankingRequest,
    cb?: (error: string, rep: DescribeTopicFlowRankingResponse) => void
  ): Promise<DescribeTopicFlowRankingResponse> {
    return this.request("DescribeTopicFlowRanking", req, cb)
  }

  /**
   * 修改ACL策略，目前只支持预设规则的是否应用到新增topic这一项的修改
   */
  async ModifyAclRule(
    req: ModifyAclRuleRequest,
    cb?: (error: string, rep: ModifyAclRuleResponse) => void
  ): Promise<ModifyAclRuleResponse> {
    return this.request("ModifyAclRule", req, cb)
  }

  /**
   * 本接口用于增加主题中的分区
   */
  async CreatePartition(
    req: CreatePartitionRequest,
    cb?: (error: string, rep: CreatePartitionResponse) => void
  ): Promise<CreatePartitionResponse> {
    return this.request("CreatePartition", req, cb)
  }

  /**
   * 查询最新消息列表
   */
  async FetchLatestDatahubMessageList(
    req: FetchLatestDatahubMessageListRequest,
    cb?: (error: string, rep: FetchLatestDatahubMessageListResponse) => void
  ): Promise<FetchLatestDatahubMessageListResponse> {
    return this.request("FetchLatestDatahubMessageList", req, cb)
  }

  /**
   * 创建最高权限的token
   */
  async CreateToken(
    req: CreateTokenRequest,
    cb?: (error: string, rep: CreateTokenResponse) => void
  ): Promise<CreateTokenResponse> {
    return this.request("CreateToken", req, cb)
  }

  /**
   * 删除预付费实例，该接口会对实例执行隔离并删除的动作，执行成功后实例会被直接删除销毁。通过调用API删除不会对连接器和任务进行关联预检查，直接进行实例销毁。
   */
  async DeleteInstancePre(
    req: DeleteInstancePreRequest,
    cb?: (error: string, rep: DeleteInstancePreResponse) => void
  ): Promise<DeleteInstancePreResponse> {
    return this.request("DeleteInstancePre", req, cb)
  }

  /**
   * 用户账户下获取实例列表详情
   */
  async DescribeInstancesDetail(
    req: DescribeInstancesDetailRequest,
    cb?: (error: string, rep: DescribeInstancesDetailResponse) => void
  ): Promise<DescribeInstancesDetailResponse> {
    return this.request("DescribeInstancesDetail", req, cb)
  }

  /**
   * 连接器实例同步任务-同步元数据、消息数据、消费微点
   */
  async CreateMetaDataAndOffsetSyncDatahubTask(
    req: CreateMetaDataAndOffsetSyncDatahubTaskRequest,
    cb?: (error: string, rep: CreateMetaDataAndOffsetSyncDatahubTaskResponse) => void
  ): Promise<CreateMetaDataAndOffsetSyncDatahubTaskResponse> {
    return this.request("CreateMetaDataAndOffsetSyncDatahubTask", req, cb)
  }

  /**
   * 连接器实例同步任务-元数据、消息同步
   */
  async CreateMetaAndDataSyncDatahubTask(
    req: CreateMetaAndDataSyncDatahubTaskRequest,
    cb?: (error: string, rep: CreateMetaAndDataSyncDatahubTaskResponse) => void
  ): Promise<CreateMetaAndDataSyncDatahubTaskResponse> {
    return this.request("CreateMetaAndDataSyncDatahubTask", req, cb)
  }

  /**
   * 按量实例缩容
   */
  async InstanceScalingDown(
    req: InstanceScalingDownRequest,
    cb?: (error: string, rep: InstanceScalingDownResponse) => void
  ): Promise<InstanceScalingDownResponse> {
    return this.request("InstanceScalingDown", req, cb)
  }

  /**
   * 获取主题属性
   */
  async DescribeTopicAttributes(
    req: DescribeTopicAttributesRequest,
    cb?: (error: string, rep: DescribeTopicAttributesResponse) => void
  ): Promise<DescribeTopicAttributesResponse> {
    return this.request("DescribeTopicAttributes", req, cb)
  }

  /**
   * 根据时间戳查询消息列表
   */
  async FetchMessageListByTimestamp(
    req: FetchMessageListByTimestampRequest,
    cb?: (error: string, rep: FetchMessageListByTimestampResponse) => void
  ): Promise<FetchMessageListByTimestampResponse> {
    return this.request("FetchMessageListByTimestamp", req, cb)
  }

  /**
   * 恢复连接器任务
   */
  async ResumeDatahubTask(
    req: ResumeDatahubTaskRequest,
    cb?: (error: string, rep: ResumeDatahubTaskResponse) => void
  ): Promise<ResumeDatahubTaskResponse> {
    return this.request("ResumeDatahubTask", req, cb)
  }

  /**
   * 添加 ACL 规则
   */
  async CreateAclRule(
    req: CreateAclRuleRequest,
    cb?: (error: string, rep: CreateAclRuleResponse) => void
  ): Promise<CreateAclRuleResponse> {
    return this.request("CreateAclRule", req, cb)
  }

  /**
   * 添加用户
   */
  async CreateUser(
    req: CreateUserRequest,
    cb?: (error: string, rep: CreateUserResponse) => void
  ): Promise<CreateUserResponse> {
    return this.request("CreateUser", req, cb)
  }

  /**
   * 修改密码
   */
  async ModifyPassword(
    req: ModifyPasswordRequest,
    cb?: (error: string, rep: ModifyPasswordResponse) => void
  ): Promise<ModifyPasswordResponse> {
    return this.request("ModifyPassword", req, cb)
  }

  /**
   * 修改路由安全组关联
   */
  async ModifyRouteSecurityGroups(
    req: ModifyRouteSecurityGroupsRequest,
    cb?: (error: string, rep: ModifyRouteSecurityGroupsResponse) => void
  ): Promise<ModifyRouteSecurityGroupsResponse> {
    return this.request("ModifyRouteSecurityGroups", req, cb)
  }

  /**
   * 查询ACL规则列表
   */
  async DescribeAclRule(
    req: DescribeAclRuleRequest,
    cb?: (error: string, rep: DescribeAclRuleResponse) => void
  ): Promise<DescribeAclRuleResponse> {
    return this.request("DescribeAclRule", req, cb)
  }

  /**
   * 获取实例Prometheus信息
   */
  async DescribePrometheus(
    req: DescribePrometheusRequest,
    cb?: (error: string, rep: DescribePrometheusResponse) => void
  ): Promise<DescribePrometheusResponse> {
    return this.request("DescribePrometheus", req, cb)
  }

  /**
   * 实例限流规则相关接口
   */
  async CreateThrottleRule(
    req: CreateThrottleRuleRequest,
    cb?: (error: string, rep: CreateThrottleRuleResponse) => void
  ): Promise<CreateThrottleRuleResponse> {
    return this.request("CreateThrottleRule", req, cb)
  }

  /**
   * broker版本升级
   */
  async UpgradeBrokerVersion(
    req: UpgradeBrokerVersionRequest,
    cb?: (error: string, rep: UpgradeBrokerVersionResponse) => void
  ): Promise<UpgradeBrokerVersionResponse> {
    return this.request("UpgradeBrokerVersion", req, cb)
  }

  /**
   * 查询连接器任务列表
   */
  async DescribeDatahubTasks(
    req: DescribeDatahubTasksRequest,
    cb?: (error: string, rep: DescribeDatahubTasksResponse) => void
  ): Promise<DescribeDatahubTasksResponse> {
    return this.request("DescribeDatahubTasks", req, cb)
  }

  /**
   * 绑定路由安全组
   */
  async AssociateRoutesSecurityGroup(
    req: AssociateRoutesSecurityGroupRequest,
    cb?: (error: string, rep: AssociateRoutesSecurityGroupResponse) => void
  ): Promise<AssociateRoutesSecurityGroupResponse> {
    return this.request("AssociateRoutesSecurityGroup", req, cb)
  }

  /**
   * 修改DIP主题属性
   */
  async ModifyDatahubTopic(
    req: ModifyDatahubTopicRequest,
    cb?: (error: string, rep: ModifyDatahubTopicResponse) => void
  ): Promise<ModifyDatahubTopicResponse> {
    return this.request("ModifyDatahubTopic", req, cb)
  }

  /**
   * 根据位点查询消息列表
   */
  async FetchMessageListByOffset(
    req: FetchMessageListByOffsetRequest,
    cb?: (error: string, rep: FetchMessageListByOffsetResponse) => void
  ): Promise<FetchMessageListByOffsetResponse> {
    return this.request("FetchMessageListByOffset", req, cb)
  }

  /**
   * 创建DIP主题
   */
  async CreateDatahubTopic(
    req: CreateDatahubTopicRequest,
    cb?: (error: string, rep: CreateDatahubTopicResponse) => void
  ): Promise<CreateDatahubTopicResponse> {
    return this.request("CreateDatahubTopic", req, cb)
  }

  /**
   * 取消授权token
   */
  async CancelAuthorizationToken(
    req: CancelAuthorizationTokenRequest,
    cb?: (error: string, rep: CancelAuthorizationTokenResponse) => void
  ): Promise<CancelAuthorizationTokenResponse> {
    return this.request("CancelAuthorizationToken", req, cb)
  }

  /**
   * 删除DIP主题
   */
  async DeleteDatahubTopic(
    req: DeleteDatahubTopicRequest,
    cb?: (error: string, rep: DeleteDatahubTopicResponse) => void
  ): Promise<DeleteDatahubTopicResponse> {
    return this.request("DeleteDatahubTopic", req, cb)
  }

  /**
   * 创建连接器连接
   */
  async CreateConnectResource(
    req: CreateConnectResourceRequest,
    cb?: (error: string, rep: CreateConnectResourceResponse) => void
  ): Promise<CreateConnectResourceResponse> {
    return this.request("CreateConnectResource", req, cb)
  }

  /**
   * 根据指定offset位置的消息
   */
  async FetchDatahubMessageByOffset(
    req: FetchDatahubMessageByOffsetRequest,
    cb?: (error: string, rep: FetchDatahubMessageByOffsetResponse) => void
  ): Promise<FetchDatahubMessageByOffsetResponse> {
    return this.request("FetchDatahubMessageByOffset", req, cb)
  }

  /**
   * 删除ACL
   */
  async DeleteAcl(
    req: DeleteAclRequest,
    cb?: (error: string, rep: DeleteAclResponse) => void
  ): Promise<DeleteAclResponse> {
    return this.request("DeleteAcl", req, cb)
  }

  /**
   * 获取实例属性
   */
  async DescribeInstanceAttributes(
    req: DescribeInstanceAttributesRequest,
    cb?: (error: string, rep: DescribeInstanceAttributesResponse) => void
  ): Promise<DescribeInstanceAttributesResponse> {
    return this.request("DescribeInstanceAttributes", req, cb)
  }

  /**
   * 删除实例限流规则
   */
  async DeleteThrottleRule(
    req: DeleteThrottleRuleRequest,
    cb?: (error: string, rep: DeleteThrottleRuleResponse) => void
  ): Promise<DeleteThrottleRuleResponse> {
    return this.request("DeleteThrottleRule", req, cb)
  }

  /**
   * 获取Topic 副本详情信息
   */
  async DescribeTopicSyncReplica(
    req: DescribeTopicSyncReplicaRequest,
    cb?: (error: string, rep: DescribeTopicSyncReplicaResponse) => void
  ): Promise<DescribeTopicSyncReplicaResponse> {
    return this.request("DescribeTopicSyncReplica", req, cb)
  }

  /**
   * 给实例授权token
   */
  async AuthorizeToken(
    req: AuthorizeTokenRequest,
    cb?: (error: string, rep: AuthorizeTokenResponse) => void
  ): Promise<AuthorizeTokenResponse> {
    return this.request("AuthorizeToken", req, cb)
  }

  /**
   * 解绑路由安全组
   */
  async DisassociateRoutesSecurityGroup(
    req: DisassociateRoutesSecurityGroupRequest,
    cb?: (error: string, rep: DisassociateRoutesSecurityGroupResponse) => void
  ): Promise<DisassociateRoutesSecurityGroupResponse> {
    return this.request("DisassociateRoutesSecurityGroup", req, cb)
  }

  /**
   * 获取DIP主题属性
   */
  async DescribeDatahubTopic(
    req: DescribeDatahubTopicRequest,
    cb?: (error: string, rep: DescribeDatahubTopicResponse) => void
  ): Promise<DescribeDatahubTopicResponse> {
    return this.request("DescribeDatahubTopic", req, cb)
  }

  /**
   * 用于查看ckafka的可用区列表
   */
  async DescribeCkafkaZone(
    req: DescribeCkafkaZoneRequest,
    cb?: (error: string, rep: DescribeCkafkaZoneResponse) => void
  ): Promise<DescribeCkafkaZoneResponse> {
    return this.request("DescribeCkafkaZone", req, cb)
  }

  /**
   * 连接器任务异常时，重启连接器任务
   */
  async RestartDatahubTask(
    req: RestartDatahubTaskRequest,
    cb?: (error: string, rep: RestartDatahubTaskResponse) => void
  ): Promise<RestartDatahubTaskResponse> {
    return this.request("RestartDatahubTask", req, cb)
  }

  /**
   * 创建，变更系统维护时间
   */
  async CreateSystemMaintenanceTime(
    req: CreateSystemMaintenanceTimeRequest,
    cb?: (error: string, rep: CreateSystemMaintenanceTimeResponse) => void
  ): Promise<CreateSystemMaintenanceTimeResponse> {
    return this.request("CreateSystemMaintenanceTime", req, cb)
  }

  /**
   * 查看路由信息
   */
  async DescribeRoute(
    req: DescribeRouteRequest,
    cb?: (error: string, rep: DescribeRouteResponse) => void
  ): Promise<DescribeRouteResponse> {
    return this.request("DescribeRoute", req, cb)
  }

  /**
   * 修改实例公网IP白名单列表接口
   */
  async ModifyAccessPolicy(
    req: ModifyAccessPolicyRequest,
    cb?: (error: string, rep: ModifyAccessPolicyResponse) => void
  ): Promise<ModifyAccessPolicyResponse> {
    return this.request("ModifyAccessPolicy", req, cb)
  }

  /**
   * 修改连接器任务
   */
  async ModifyDatahubTask(
    req: ModifyDatahubTaskRequest,
    cb?: (error: string, rep: ModifyDatahubTaskResponse) => void
  ): Promise<ModifyDatahubTaskResponse> {
    return this.request("ModifyDatahubTask", req, cb)
  }

  /**
   * 查询连接器连接详情
   */
  async DescribeConnectResource(
    req: DescribeConnectResourceRequest,
    cb?: (error: string, rep: DescribeConnectResourceResponse) => void
  ): Promise<DescribeConnectResourceResponse> {
    return this.request("DescribeConnectResource", req, cb)
  }

  /**
   * 续费Ckafka实例, 目前只支持国内站包年包月实例续费
   */
  async RenewCkafkaInstance(
    req: RenewCkafkaInstanceRequest,
    cb?: (error: string, rep: RenewCkafkaInstanceResponse) => void
  ): Promise<RenewCkafkaInstanceResponse> {
    return this.request("RenewCkafkaInstance", req, cb)
  }

  /**
   * 批量设置主题属性
   */
  async BatchModifyTopicAttributes(
    req: BatchModifyTopicAttributesRequest,
    cb?: (error: string, rep: BatchModifyTopicAttributesResponse) => void
  ): Promise<BatchModifyTopicAttributesResponse> {
    return this.request("BatchModifyTopicAttributes", req, cb)
  }

  /**
   * 删除路由
   */
  async DeleteRoute(
    req: DeleteRouteRequest,
    cb?: (error: string, rep: DeleteRouteResponse) => void
  ): Promise<DeleteRouteResponse> {
    return this.request("DeleteRoute", req, cb)
  }

  /**
   * 本接口用于修改主题属性。
   */
  async ModifyTopicAttributes(
    req: ModifyTopicAttributesRequest,
    cb?: (error: string, rep: ModifyTopicAttributesResponse) => void
  ): Promise<ModifyTopicAttributesResponse> {
    return this.request("ModifyTopicAttributes", req, cb)
  }

  /**
   * 创建主题ip白名单
   */
  async CreateTopicIpWhiteList(
    req: CreateTopicIpWhiteListRequest,
    cb?: (error: string, rep: CreateTopicIpWhiteListResponse) => void
  ): Promise<CreateTopicIpWhiteListResponse> {
    return this.request("CreateTopicIpWhiteList", req, cb)
  }

  /**
   * 查询实例版本信息
   */
  async DescribeCkafkaVersion(
    req: DescribeCkafkaVersionRequest,
    cb?: (error: string, rep: DescribeCkafkaVersionResponse) => void
  ): Promise<DescribeCkafkaVersionResponse> {
    return this.request("DescribeCkafkaVersion", req, cb)
  }

  /**
   * 设置Groups 消费分组offset
   */
  async ModifyGroupOffsets(
    req: ModifyGroupOffsetsRequest,
    cb?: (error: string, rep: ModifyGroupOffsetsResponse) => void
  ): Promise<ModifyGroupOffsetsResponse> {
    return this.request("ModifyGroupOffsets", req, cb)
  }

  /**
   * 设置实例属性
   */
  async ModifyInstanceAttributes(
    req: ModifyInstanceAttributesRequest,
    cb?: (error: string, rep: ModifyInstanceAttributesResponse) => void
  ): Promise<ModifyInstanceAttributesResponse> {
    return this.request("ModifyInstanceAttributes", req, cb)
  }

  /**
   * 删除消费组
   */
  async DeleteGroup(
    req: DeleteGroupRequest,
    cb?: (error: string, rep: DeleteGroupResponse) => void
  ): Promise<DeleteGroupResponse> {
    return this.request("DeleteGroup", req, cb)
  }

  /**
   * 删除后付费实例，通过调用API删除不会对连接器和任务进行关联预检查，直接进行实例销毁。
   */
  async DeleteInstancePost(
    req: DeleteInstancePostRequest,
    cb?: (error: string, rep: DeleteInstancePostResponse) => void
  ): Promise<DeleteInstancePostResponse> {
    return this.request("DeleteInstancePost", req, cb)
  }

  /**
   * 枚举ACL
   */
  async DescribeACL(
    req: DescribeACLRequest,
    cb?: (error: string, rep: DescribeACLResponse) => void
  ): Promise<DescribeACLResponse> {
    return this.request("DescribeACL", req, cb)
  }

  /**
   * 创建实例(预付费包年包月),  仅支持创建专业版实例
   */
  async CreateInstancePre(
    req: CreateInstancePreRequest,
    cb?: (error: string, rep: CreateInstancePreResponse) => void
  ): Promise<CreateInstancePreResponse> {
    return this.request("CreateInstancePre", req, cb)
  }

  /**
   * 查询任务状态
   */
  async DescribeTaskStatus(
    req: DescribeTaskStatusRequest,
    cb?: (error: string, rep: DescribeTaskStatusResponse) => void
  ): Promise<DescribeTaskStatusResponse> {
    return this.request("DescribeTaskStatus", req, cb)
  }

  /**
   * 当前接口用来替代 CreateInstancePost 接口。创建按量计费实例。通常用于 SDK 或云 API 控制台调用接口，创建后付费 CKafka 实例。调用接口与在 CKafka 控制台购买按量付费实例效果相同。
   */
  async CreatePostPaidInstance(
    req: CreatePostPaidInstanceRequest,
    cb?: (error: string, rep: CreatePostPaidInstanceResponse) => void
  ): Promise<CreatePostPaidInstanceResponse> {
    return this.request("CreatePostPaidInstance", req, cb)
  }

  /**
   * 批量添加ACL策略
   */
  async BatchCreateAcl(
    req: BatchCreateAclRequest,
    cb?: (error: string, rep: BatchCreateAclResponse) => void
  ): Promise<BatchCreateAclResponse> {
    return this.request("BatchCreateAcl", req, cb)
  }

  /**
   * 创建连接器任务
   */
  async CreateDatahubTask(
    req: CreateDatahubTaskRequest,
    cb?: (error: string, rep: CreateDatahubTaskResponse) => void
  ): Promise<CreateDatahubTaskResponse> {
    return this.request("CreateDatahubTask", req, cb)
  }

  /**
   * 删除ACL规则
   */
  async DeleteAclRule(
    req: DeleteAclRuleRequest,
    cb?: (error: string, rep: DeleteAclRuleResponse) => void
  ): Promise<DeleteAclRuleResponse> {
    return this.request("DeleteAclRule", req, cb)
  }

  /**
   * 获取实例限流规则列表
   */
  async DescribeThrottleRules(
    req: DescribeThrottleRulesRequest,
    cb?: (error: string, rep: DescribeThrottleRulesResponse) => void
  ): Promise<DescribeThrottleRulesResponse> {
    return this.request("DescribeThrottleRules", req, cb)
  }

  /**
   * 删除用户
   */
  async DeleteUser(
    req: DeleteUserRequest,
    cb?: (error: string, rep: DeleteUserResponse) => void
  ): Promise<DeleteUserResponse> {
    return this.request("DeleteUser", req, cb)
  }

  /**
   * 查询topic 生产端连接信息
   */
  async DescribeTopicProduceConnection(
    req: DescribeTopicProduceConnectionRequest,
    cb?: (error: string, rep: DescribeTopicProduceConnectionResponse) => void
  ): Promise<DescribeTopicProduceConnectionResponse> {
    return this.request("DescribeTopicProduceConnection", req, cb)
  }

  /**
     * 接口请求域名：https://ckafka.tencentcloudapi.com
本接口（DescribeTopic）用于在用户获取消息队列 CKafka 实例的主题列表
     */
  async DescribeTopic(
    req: DescribeTopicRequest,
    cb?: (error: string, rep: DescribeTopicResponse) => void
  ): Promise<DescribeTopicResponse> {
    return this.request("DescribeTopic", req, cb)
  }

  /**
   * 隔离预付费实例，该接口会对实例执行隔离的动作，执行成功后实例会被隔离
   */
  async IsolatedInstancePre(
    req: IsolatedInstancePreRequest,
    cb?: (error: string, rep: IsolatedInstancePreResponse) => void
  ): Promise<IsolatedInstancePreResponse> {
    return this.request("IsolatedInstancePre", req, cb)
  }

  /**
   * 查询连接器连接列表
   */
  async DescribeConnectResources(
    req: DescribeConnectResourcesRequest,
    cb?: (error: string, rep: DescribeConnectResourcesResponse) => void
  ): Promise<DescribeConnectResourcesResponse> {
    return this.request("DescribeConnectResources", req, cb)
  }

  /**
   * 查询实例变配类型
   */
  async DescribeModifyType(
    req: DescribeModifyTypeRequest,
    cb?: (error: string, rep: DescribeModifyTypeResponse) => void
  ): Promise<DescribeModifyTypeResponse> {
    return this.request("DescribeModifyType", req, cb)
  }

  /**
   * 暂停连接器任务
   */
  async PauseDatahubTask(
    req: PauseDatahubTaskRequest,
    cb?: (error: string, rep: PauseDatahubTaskResponse) => void
  ): Promise<PauseDatahubTaskResponse> {
    return this.request("PauseDatahubTask", req, cb)
  }

  /**
   * 创建消费者组
   */
  async CreateConsumer(
    req: CreateConsumerRequest,
    cb?: (error: string, rep: CreateConsumerResponse) => void
  ): Promise<CreateConsumerResponse> {
    return this.request("CreateConsumer", req, cb)
  }

  /**
   * 本接口（DescribeTypeInstances）用于在用户账户下获取指定类型消息队列 CKafka 实例列表
   */
  async DescribeTypeInstances(
    req: DescribeTypeInstancesRequest,
    cb?: (error: string, rep: DescribeTypeInstancesResponse) => void
  ): Promise<DescribeTypeInstancesResponse> {
    return this.request("DescribeTypeInstances", req, cb)
  }

  /**
   * 查询DIP主题列表
   */
  async DescribeDatahubTopics(
    req: DescribeDatahubTopicsRequest,
    cb?: (error: string, rep: DescribeDatahubTopicsResponse) => void
  ): Promise<DescribeDatahubTopicsResponse> {
    return this.request("DescribeDatahubTopics", req, cb)
  }

  /**
   * 获取安全组路由信息列表
   */
  async DescribeSecurityGroupRoutes(
    req: DescribeSecurityGroupRoutesRequest,
    cb?: (error: string, rep: DescribeSecurityGroupRoutesResponse) => void
  ): Promise<DescribeSecurityGroupRoutesResponse> {
    return this.request("DescribeSecurityGroupRoutes", req, cb)
  }

  /**
   * 删除连接器任务
   */
  async DeleteDatahubTask(
    req: DeleteDatahubTaskRequest,
    cb?: (error: string, rep: DeleteDatahubTaskResponse) => void
  ): Promise<DeleteDatahubTaskResponse> {
    return this.request("DeleteDatahubTask", req, cb)
  }

  /**
   * 枚举消费分组(精简版)
   */
  async DescribeGroup(
    req: DescribeGroupRequest,
    cb?: (error: string, rep: DescribeGroupResponse) => void
  ): Promise<DescribeGroupResponse> {
    return this.request("DescribeGroup", req, cb)
  }

  /**
   * 本接口（DescribeInstances）用于在用户账户下获取消息队列 CKafka 实例列表
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 添加实例路由
   */
  async CreateRoute(
    req: CreateRouteRequest,
    cb?: (error: string, rep: CreateRouteResponse) => void
  ): Promise<CreateRouteResponse> {
    return this.request("CreateRoute", req, cb)
  }

  /**
   * 修改限流规则接口
   */
  async ModifyThrottleRule(
    req: ModifyThrottleRuleRequest,
    cb?: (error: string, rep: ModifyThrottleRuleResponse) => void
  ): Promise<ModifyThrottleRuleResponse> {
    return this.request("ModifyThrottleRule", req, cb)
  }

  /**
   * 查询实例公网IP白名单列表接口
   */
  async DescribeAccessPolicy(
    req: DescribeAccessPolicyRequest,
    cb?: (error: string, rep: DescribeAccessPolicyResponse) => void
  ): Promise<DescribeAccessPolicyResponse> {
    return this.request("DescribeAccessPolicy", req, cb)
  }

  /**
   * 获取主题列表详情（仅控制台调用）
   */
  async DescribeTopicDetail(
    req: DescribeTopicDetailRequest,
    cb?: (error: string, rep: DescribeTopicDetailResponse) => void
  ): Promise<DescribeTopicDetailResponse> {
    return this.request("DescribeTopicDetail", req, cb)
  }

  /**
   * 根据指定offset位置的消息
   */
  async FetchMessageByOffset(
    req: FetchMessageByOffsetRequest,
    cb?: (error: string, rep: FetchMessageByOffsetResponse) => void
  ): Promise<FetchMessageByOffsetResponse> {
    return this.request("FetchMessageByOffset", req, cb)
  }

  /**
   * 编辑连接器连接
   */
  async ModifyConnectResource(
    req: ModifyConnectResourceRequest,
    cb?: (error: string, rep: ModifyConnectResourceResponse) => void
  ): Promise<ModifyConnectResourceResponse> {
    return this.request("ModifyConnectResource", req, cb)
  }

  /**
   * 添加 ACL 策略
   */
  async CreateAcl(
    req: CreateAclRequest,
    cb?: (error: string, rep: CreateAclResponse) => void
  ): Promise<CreateAclResponse> {
    return this.request("CreateAcl", req, cb)
  }

  /**
   * 查询订阅某主题消息分组信息
   */
  async DescribeTopicSubscribeGroup(
    req: DescribeTopicSubscribeGroupRequest,
    cb?: (error: string, rep: DescribeTopicSubscribeGroupResponse) => void
  ): Promise<DescribeTopicSubscribeGroupResponse> {
    return this.request("DescribeTopicSubscribeGroup", req, cb)
  }

  /**
   * 设置自动化运维属性
   */
  async ModifyRoutineMaintenanceTask(
    req: ModifyRoutineMaintenanceTaskRequest,
    cb?: (error: string, rep: ModifyRoutineMaintenanceTaskResponse) => void
  ): Promise<ModifyRoutineMaintenanceTaskResponse> {
    return this.request("ModifyRoutineMaintenanceTask", req, cb)
  }

  /**
   * 添加普罗米修斯监控
   */
  async CreatePrometheus(
    req: CreatePrometheusRequest,
    cb?: (error: string, rep: CreatePrometheusResponse) => void
  ): Promise<CreatePrometheusResponse> {
    return this.request("CreatePrometheus", req, cb)
  }

  /**
   * 修改删除路由延迟触发时间
   */
  async DeleteRouteTriggerTime(
    req: DeleteRouteTriggerTimeRequest,
    cb?: (error: string, rep: DeleteRouteTriggerTimeResponse) => void
  ): Promise<DeleteRouteTriggerTimeResponse> {
    return this.request("DeleteRouteTriggerTime", req, cb)
  }

  /**
   * 批量修改消费组offset
   */
  async BatchModifyGroupOffsets(
    req: BatchModifyGroupOffsetsRequest,
    cb?: (error: string, rep: BatchModifyGroupOffsetsResponse) => void
  ): Promise<BatchModifyGroupOffsetsResponse> {
    return this.request("BatchModifyGroupOffsets", req, cb)
  }

  /**
   * 获取消费分组offset
   */
  async DescribeGroupOffsets(
    req: DescribeGroupOffsetsRequest,
    cb?: (error: string, rep: DescribeGroupOffsetsResponse) => void
  ): Promise<DescribeGroupOffsetsResponse> {
    return this.request("DescribeGroupOffsets", req, cb)
  }

  /**
   * 枚举地域信息
   */
  async DescribeRegion(
    req: DescribeRegionRequest,
    cb?: (error: string, rep: DescribeRegionResponse) => void
  ): Promise<DescribeRegionResponse> {
    return this.request("DescribeRegion", req, cb)
  }

  /**
   * 用于cdc的专用ckafka集群
   */
  async CreateCdcCluster(
    req: CreateCdcClusterRequest,
    cb?: (error: string, rep: CreateCdcClusterResponse) => void
  ): Promise<CreateCdcClusterResponse> {
    return this.request("CreateCdcCluster", req, cb)
  }

  /**
   * 异步删除 Ckafka 实例主题（Topic）。接口被调用后 Topic 会先进入删除中状态，之后由后台异步删。
   */
  async DeleteTopic(
    req: DeleteTopicRequest,
    cb?: (error: string, rep: DeleteTopicResponse) => void
  ): Promise<DeleteTopicResponse> {
    return this.request("DeleteTopic", req, cb)
  }

  /**
   * Ckafka实例购买/续费询价
   */
  async InquireCkafkaPrice(
    req: InquireCkafkaPriceRequest,
    cb?: (error: string, rep: InquireCkafkaPriceResponse) => void
  ): Promise<InquireCkafkaPriceResponse> {
    return this.request("InquireCkafkaPrice", req, cb)
  }
}
