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
  BetaLabel,
  CustomGuardrailScopeInput,
  DeleteWafDomainsRequest,
  CustomGuardrailPolicyBinding,
  ListFilter,
  DescribeCloudNativeAPIGatewayNodesRequest,
  GovernanceAlias,
  DescribeCloudNativeAPIGatewayUpstreamRequest,
  CustomGuardrailBindableResource,
  AIGWIntentRoute,
  Metadata,
  AIGWTimeWindowConfig,
  ZookeeperReplica,
  AIGWBasicCredentialConfig,
  RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse,
  AIGWRerankMaxDocumentsConfig,
  KeyValue,
  CreateNativeGatewayServerGroupRequest,
  DescribeCloudNativeAPIGatewayCertificatesRequest,
  DeleteGovernanceLaneGroupsResponse,
  DeleteCloudNativeAPIGatewayResult,
  CloseWafProtectionRequest,
  DescribeWafProtectionRequest,
  DescribeCloudNativeAPIGatewayNodesResponse,
  CreateCloudNativeAPIGatewayResponse,
  ModifyCloudNativeAPIGatewayLLMModelServiceRequest,
  CNAPIGwConsumerGroupList,
  NetworkAccessControl,
  DescribePublicNetworkResult,
  DescribeGovernanceLaneGroupsResponse,
  NativeGatewayServiceSourceItem,
  CreateNativeGatewayServiceSourceResponse,
  CreateCloudNativeAPIGatewayServiceRequest,
  AIGWJWTCredentialConfig,
  ModifyConsoleNetworkRequest,
  PublicAddressConfig,
  SREInstance,
  CustomGuardrailPolicyFilter,
  DescribeCloudNativeAPIGatewayServicesRequest,
  CreateCloudNativeAPIGatewayLLMModelAPIRequest,
  GovernanceServiceDestination,
  DescribeCloudNativeAPIGatewayConsumerListRequest,
  DescribeAIGWCustomGuardrailCapabilitiesResponse,
  KongServiceWithRoutes,
  CreateCloudNativeAPIGatewayConsumerRequest,
  CreateCloudNativeAPIGatewayCanaryRuleResponse,
  CloudNativeAPIGatewayLLMModelAPI,
  CustomGuardrailResourceRefInput,
  ZooKeeperConfigInfo,
  DeleteGovernanceNamespacesResponse,
  Label,
  DescribeCloudNativeAPIGatewayRoutesResponse,
  DescribeWafProtectionResponse,
  DescribeZookeeperReplicasRequest,
  ModifyCloudNativeAPIGatewayCanaryRuleResponse,
  DescribeAutoScalerResourceStrategiesResponse,
  DescribeCloudNativeAPIGatewayResult,
  PolarisCLSTopicInfo,
  DeleteCloudNativeAPIGatewayRouteResponse,
  AIGWLogDesensitizeConfig,
  DeleteCloudNativeAPIGatewayLLMModelServiceResponse,
  DeleteCloudNativeAPIGatewayServiceRateLimitRequest,
  AIGWIntentRouteRule,
  CloudAPIGatewayCanaryRuleList,
  ModifyUpstreamNodeStatusRequest,
  CloudNativeAPIGatewayRateLimitDetail,
  DescribeConfigFileReleaseRequest,
  DescribeCloudNativeAPIGatewayConfigRequest,
  KongTarget,
  CustomGuardrailFieldMappingInput,
  AutoScalerPolicy,
  DescribeNacosServerInterfacesResponse,
  KVMapping,
  AIGWTokenLengthRoute,
  ExportAIGWCustomGuardrailHitsRequest,
  EnvInfo,
  ModifyCloudNativeAPIGatewayConsumerResponse,
  CloudNativeAPIGatewayStrategyCronScalerConfigParam,
  DeleteGovernanceInstancesRequest,
  CreateAIGWCustomGuardrailPolicyRequest,
  ConfigFileTemplate,
  CloudNativeAPIGatewayStrategy,
  CloudNativeAPIGatewayLLMModelFallbackRule,
  UpdateEngineInternetAccessResponse,
  DeleteCloudNativeAPIGatewayRouteRateLimitRequest,
  AutoScalerBehavior,
  AIGWCacheAwareRouteConfig,
  CreateCloudNativeAPIGatewayPublicNetworkResponse,
  DescribeUpstreamHealthCheckConfigRequest,
  ModifyGovernanceServicesRequest,
  DescribeConfigFileReleasesResponse,
  DescribeGovernanceAliasesResponse,
  AIGWIntentRouteTarget,
  DeleteCloudNativeAPIGatewayServiceRateLimitResponse,
  CreateGovernanceServicesRequest,
  CustomGuardrailFilterConfigPatch,
  CloudNativeAPIGatewayStrategyAutoScalerConfigMetric,
  CloudNativeAPIGatewayNode,
  CustomGuardrailHit,
  ModifyNetworkAccessStrategyResponse,
  ModifyAutoScalerResourceStrategyRequest,
  DescribeAIGWCustomGuardrailPolicyResult,
  UnbindAutoScalerResourceStrategyFromGroupsRequest,
  InternetConfig,
  AIGWSimpleSecretKey,
  DeleteCloudNativeAPIGatewayPublicNetworkRequest,
  ReleaseVersion,
  DescribeAIGWCustomGuardrailCapabilitiesRequest,
  DescribeAIGWCustomGuardrailHitsRequest,
  CreateConfigFileGroupResponse,
  CreateGovernanceAliasRequest,
  ModifyCloudNativeAPIGatewayServiceRequest,
  DescribeCNGWServicesWithRoutesRequest,
  KongServiceRoute,
  HostCertStatus,
  DescribeAutoScalerResourceStrategyBindingGroupsRequest,
  DescribeConfigFilesByGroupResponse,
  DeleteGovernanceLaneGroup,
  DescribeAutoScalerResourceStrategiesRequest,
  AIGWModelNameRoute,
  RuleFilter,
  ModifyAutoScalerResourceStrategyResponse,
  DeleteCloudNativeAPIGatewayCORSRequest,
  DeleteCloudNativeAPIGatewayConsumerRequest,
  CreateCloudNativeAPIGatewayServiceRateLimitResponse,
  DescribeGovernanceServiceContractsRequest,
  GovernanceInstanceUpdate,
  ConfigFilePersistent,
  KongUpstreamList,
  DescribeConfigFilesRequest,
  DeleteCloudNativeAPIGatewayRouteRequest,
  DescribeConfigFileReleasesRequest,
  ModifyCloudNativeAPIGatewayServiceRateLimitResponse,
  CloudNativeAPIGatewayStrategyAutoScalerConfig,
  CloudNativeAPIGatewayCanaryRuleCondition,
  DescribeGovernanceNamespacesRequest,
  DescribeSREInstancesResponse,
  AIGWOAuthCredentialConfig,
  DescribeCloudNativeAPIGatewayConsumerGroupResponse,
  AutoScalerRules,
  CreateWafDomainsRequest,
  CreateCloudNativeAPIGatewayServiceRateLimitRequest,
  AIGWLLMModelServiceSubRoute,
  ServiceGovernanceInfo,
  ModifyNativeGatewayServerGroupRequest,
  AIGWForwardDesensitizeConfig,
  ModifyConsoleNetworkResponse,
  DescribeWafDomainsResponse,
  DescribeSREInstanceAccessAddressRequest,
  KongUserTagKV,
  ModifyGovernanceLaneGroupsRequest,
  DescribeUpstreamHealthCheckConfigResponse,
  ModifyGovernanceInstancesResponse,
  DescribeAIGWCustomGuardrailPolicyListRequest,
  DescribeCloudNativeAPIGatewayLLMModelServicesResponse,
  DeleteCloudNativeAPIGatewayPublicNetworkResponse,
  CreateOrUpdateConfigFileAndReleaseRequest,
  ApolloEnvParam,
  DeleteNativeGatewayServiceSourceResponse,
  DescribeCloudNativeAPIGatewayServiceRateLimitRequest,
  CloudNativeAPIGatewayBalancedService,
  DescribeConfigFileGroupsResponse,
  CloudNativeAPIGatewayStrategyCronScalerConfig,
  UpdateEngineInternetAccessRequest,
  DescribeCloudNativeAPIGatewayConsumerGroupListResponse,
  DeleteNativeGatewayServerGroupResponse,
  AIGWRouteSessionAffinityConfig,
  ModifyCloudNativeAPIGatewayCertificateResponse,
  AIGWFallbackServiceItem,
  DescribeCloudNativeAPIGatewayIPRestrictionRequest,
  DescribeSREInstanceAccessAddressResponse,
  CreateConfigFileRequest,
  DescribeCloudNativeAPIGatewayCORSRequest,
  DescribeConfigFilesResponse,
  DeleteCloudNativeAPIGatewayConsumerResponse,
  CreateNativeGatewayServiceSourceRequest,
  AIGWKVMatch,
  CreateGovernanceLaneGroupsRequest,
  ListCloudNativeAPIGatewayStrategyResult,
  CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy,
  AddCloudNativeAPIGatewayConsumerInGroupResponse,
  AIGWRouteModelServiceConfig,
  AIGWTagFilter,
  GovernanceServiceInput,
  CloudNativeAPIGatewayLLMModelParamCheckInfo,
  ConfigFile,
  ModifyNativeGatewayServiceSourceRequest,
  CNAPIGwSecretKey,
  ModifyCloudNativeAPIGatewayLLMModelAPIResponse,
  MaintenanceWindow,
  KongServicePreview,
  DescribeAutoScalerResourceStrategyBindingGroupsResponse,
  DescribeNacosReplicasRequest,
  CreateCloudNativeAPIGatewayLLMModelServiceResponse,
  RemoveCloudNativeAPIGatewayConsumerInGroupRequest,
  InstanceTagInfo,
  UnbindAutoScalerResourceStrategyFromGroupsResponse,
  UpdateUpstreamTargetsResponse,
  AIGWCustomHeaderCredentialConfig,
  DescribeGovernanceServiceContractVersionsRequest,
  DescribeCloudNativeAPIGatewayCertificatesResponse,
  DeleteEngineRequest,
  KongUpstreamInfo,
  KongUpstreamPreview,
  ModifyCloudNativeAPIGatewaySecretKeyStatusResponse,
  CustomGuardrailPolicy,
  SourceInfo,
  ModifyCloudNativeAPIGatewaySecretKeyStatusRequest,
  DeleteGovernanceInstancesResponse,
  DescribeWafDomainsResult,
  BindAutoScalerResourceStrategyToGroupsResponse,
  ModifyConfigFilesRequest,
  ModifyGovernanceAliasRequest,
  ModifyNetworkAccessStrategyRequest,
  DescribeAIGWCustomGuardrailPolicyListResponse,
  CreateCloudNativeAPIGatewayRouteRateLimitRequest,
  EnvAddressInfo,
  ModifyCloudNativeAPIGatewayRouteResponse,
  DescribeCloudNativeAPIGatewayConsumerResponse,
  KongCertificatesPreview,
  DefaultKongRoute,
  ConfigFileRelease,
  KongRoutePreview,
  AIGWLoadBalanceConfig,
  CustomGuardrailSyncFailure,
  DescribeInstanceRegionInfo,
  GovernanceServiceContract,
  CreateGovernanceInstancesRequest,
  CustomGuardrailAuthConfigPatch,
  CustomGuardrailFilterConfig,
  BindAutoScalerResourceStrategyToGroupsRequest,
  DeleteCloudNativeAPIGatewayCertificateRequest,
  LimitRule,
  CustomGuardrailResourceRef,
  CreateCloudNativeAPIGatewayCertificateResponse,
  StorageOption,
  DescribeCloudNativeAPIGatewayRouteRateLimitRequest,
  AIGWLLMHealthCheckSetting,
  UpdateUpstreamHealthCheckConfigRequest,
  AIGWSensitiveWordRoute,
  DescribeConfigFileResponse,
  NacosReplica,
  AIGWAutoRouteRule,
  AccurateQpsThreshold,
  CreateCloudNativeAPIGatewaySecretKeyRequest,
  ModifyAIGWCustomGuardrailPolicyRequest,
  ZookeeperRegionMyIdInfo,
  DeleteCloudNativeAPIGatewayCORSResponse,
  GatewayServices,
  UpdateCloudNativeAPIGatewaySpecResponse,
  CloudNativeAPIGatewayConfig,
  KongServiceLightPreview,
  DescribeNativeGatewayServerGroupsRequest,
  DescribeGatewayInstancePortResult,
  ArgumentValue,
  DescribeGovernanceNamespacesResponse,
  DescribeConfigFilesByGroupRequest,
  DeleteGovernanceInstancesByHostResponse,
  PolarisLimiterAddress,
  EngineAdmin,
  DeleteEngineResponse,
  ServiceWafStatus,
  DeleteCloudNativeAPIGatewayResponse,
  CreateCloudNativeAPIGatewayCertificateRequest,
  ModifyCloudNativeAPIGatewayResponse,
  AIGWAllowedModel,
  CreateCloudNativeAPIGatewayPublicNetworkRequest,
  UpdateCloudNativeAPIGatewayResult,
  ServiceSelector,
  ExportAIGWCustomGuardrailHitsResponse,
  RouteWafStatus,
  AIGWAuthModelScopeItem,
  CustomGuardrailDecisionConfigInput,
  SourceInstanceVpcInfo,
  ModifyConfigFileGroupResponse,
  DescribeAllConfigFileTemplatesRequest,
  BetaLabelMatchString,
  KongServiceRouteList,
  RollbackConfigFileReleasesRequest,
  DescribeCloudNativeAPIGatewayInfoByIpResponse,
  CloudNativeAPIGatewayCanaryRule,
  CustomGuardrailAuthConfigInput,
  AIGWTokenLengthRouteRule,
  CloudNativeAPIGatewayLLMModelService,
  DescribeCloudNativeAPIGatewayServicesLightRequest,
  PublishConfigFilesResponse,
  UpdateCloudNativeAPIGatewayCertificateInfoRequest,
  BoundK8SInfo,
  DescribeCloudNativeAPIGatewayCertificateDetailsRequest,
  ConfigFileTag,
  GovernanceInstanceInput,
  CreateNativeGatewayServerGroupResponse,
  AddCloudNativeAPIGatewayConsumerGroupAuthRequest,
  DeleteConfigFileReleasesResponse,
  ModifyGovernanceInstancesRequest,
  GovernanceNamespace,
  ModifyCloudNativeAPIGatewayLLMModelServiceResponse,
  DeleteCloudNativeAPIGatewayCanaryRuleResponse,
  DeleteAIGWCustomGuardrailPolicyResponse,
  DeleteCloudNativeAPIGatewayIPRestrictionResponse,
  UpdateCloudNativeAPIGatewayCertificateInfoResponse,
  ModifyNetworkBasicInfoResponse,
  CreateOrModifyCloudNativeAPIGatewayCORSRequest,
  DescribeCloudNativeAPIGatewayResponse,
  ModifyCloudNativeAPIGatewayConsumerGroupResponse,
  CreateCloudNativeAPIGatewayRequest,
  CloudNativeAPIGatewayStrategyBindingGroupInfo,
  DescribeGovernanceServiceContractVersionsResponse,
  DescribeAIGWCustomGuardrailCapabilitiesResult,
  RoutingDestinationRuleLabel,
  DescribeCloudNativeAPIGatewaySecretKeyValueRequest,
  AIGWLatencyPriorityRouteRule,
  ModifyConfigFilesResponse,
  DescribeCloudNativeAPIGatewaySecretKeyResponse,
  DescribeAllConfigFileTemplatesResponse,
  ConfigFileGroupTag,
  DescribeConfigFileReleaseVersionsRequest,
  DescribeCloudNativeAPIGatewaySecretKeyListResponse,
  GovernanceServiceContractVersion,
  DescribeAIGWCustomGuardrailPolicyResponse,
  CreateCloudNativeAPIGatewayConsumerGroupRequest,
  DescribeAIGWCustomGuardrailBindableResourcesResponse,
  AIGWLogConfig,
  ModifyCloudNativeAPIGatewayRouteRateLimitRequest,
  KongActiveHealthCheck,
  ExternalRedis,
  ExportAIGWCustomGuardrailHitsResult,
  DescribeAIGWCustomGuardrailHitsResponse,
  ModifyCloudNativeAPIGatewayCertificateRequest,
  DeleteGovernanceAliasesResponse,
  GovernanceService,
  DeleteAutoScalerResourceStrategyRequest,
  DescribePublicNetworkRequest,
  DescribeCloudNativeAPIGatewayConsumerGroupRequest,
  CreateGovernanceInstancesResponse,
  DeleteCloudNativeAPIGatewayLLMModelAPIRequest,
  DescribeCNGWServicesWithRoutesResponse,
  CustomGuardrailScope,
  DescribeCloudNativeAPIGatewayLLMModelAPIsRequest,
  CreateGatewayServiceResult,
  DescribeInstanceInfoByIpResult,
  CreateGovernanceLaneGroupsResponse,
  CNAPIGwCreateCommonResult,
  CloudNativeAPIGatewayLLMModelServiceRoute,
  CNAPIGwConsumerGroup,
  Location,
  DescribeKongCORSResult,
  CustomGuardrailCapabilityLimits,
  ModifyCloudNativeAPIGatewayCanaryRuleRequest,
  DescribeCloudNativeAPIGatewayPortsResponse,
  TSEGatewaySelector,
  TagKVFilter,
  DeleteGovernanceNamespacesRequest,
  AIGWSmartBalanceConfig,
  CustomGuardrailAuthConfig,
  CustomGuardrailHitFilter,
  DescribeCloudNativeAPIGatewayConfigResponse,
  AIGWOIDCCredentialConfig,
  CreateCloudNativeAPIGatewayConsumerGroupResponse,
  DescribeCloudNativeAPIGatewayLLMModelAPIResponse,
  CreateCloudNativeAPIGatewayRouteResponse,
  TrafficGray,
  DeleteConfigFilesResponse,
  EngineRegionInfo,
  ConfigFileReleaseDeletion,
  ModifyAIGWCustomGuardrailPolicyResult,
  CustomGuardrailBehaviorConfig,
  DescribeCloudNativeAPIGatewayServiceRateLimitResponse,
  ModifyGovernanceNamespacesRequest,
  ModifyGovernanceAliasResponse,
  ListCloudNativeAPIGatewayStrategyBindingGroupInfoResult,
  AIGWCacheAwareRouteCandidate,
  CustomGuardrailServiceConfig,
  DeleteGovernanceInstancesByHostRequest,
  DescribeCloudNativeAPIGatewayIPRestrictionResponse,
  CreateCloudNativeAPIGatewayRouteRateLimitResponse,
  DescribeCloudNativeAPIGatewaysResponse,
  CreateGovernanceNamespacesResponse,
  DescribeCloudNativeAPIGatewayServicesResponse,
  UpstreamHealthCheckConfig,
  DescribeAIGWCustomGuardrailBindableResourcesRequest,
  DescribeCloudNativeAPIGatewayLLMModelServicesRequest,
  SourceInstanceAuth,
  DeleteAutoScalerResourceStrategyResponse,
  DescribeOneCloudNativeAPIGatewayServiceRequest,
  AIGWConsumerModelScope,
  DescribeCloudNativeAPIGatewayLLMModelAPIsResponse,
  AIGWLLMQuotaLimit,
  DeleteGovernanceAliasesRequest,
  CertificateInfo,
  DescribeCloudNativeAPIGatewayConsumerListResponse,
  ModifyAIGWCustomGuardrailPolicyResponse,
  CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest,
  ListCloudNativeAPIGatewayLLMModelService,
  RateLimitResponse,
  DescribeWafDomainsRequest,
  ModifyUpstreamNodeStatusResponse,
  OpenWafProtectionResponse,
  AIGWLLMQuotaFallbackTrigger,
  DescribeCloudNativeAPIGatewayRouteRateLimitResponse,
  CustomGuardrailFieldMappingPatch,
  AddCloudNativeAPIGatewayConsumerGroupAuthResponse,
  DescribeCloudNativeAPIGatewayRequest,
  DeleteConfigFileGroupRequest,
  KongCertificatesList,
  QpsThreshold,
  CreateCloudNativeAPIGatewayCanaryRuleRequest,
  OpenWafProtectionRequest,
  GovernanceInstance,
  DeleteCloudNativeAPIGatewaySecretKeyResponse,
  DescribeCloudNativeAPIGatewayRoutesRequest,
  CreateEngineResponse,
  ConfigFileGroup,
  DescribeCloudNativeAPIGatewayNodesResult,
  DescribeCloudNativeAPIGatewayLLMModelAPIRequest,
  CreateAIGWCustomGuardrailPolicyResponse,
  DescribeNacosServerInterfacesRequest,
  AgentSkill,
  ModifyCloudNativeAPIGatewayConsumerGroupRequest,
  AIGWQueryParamCredentialConfig,
  AIGWPriorityScheduleConfig,
  DescribeCloudNativeAPIGatewayCORSResponse,
  RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest,
  AIGWLatencyPriorityConfig,
  AIGWAISourceProbeInfo,
  DescribeSREInstancesRequest,
  LaneTrafficEntry,
  DescribeCloudNativeAPIGatewayInfoByIpRequest,
  DescribeZookeeperReplicasResponse,
  ModifyConfigFileGroupRequest,
  DescribePublicAddressConfigResponse,
  DescribeAIGWCustomGuardrailPolicyRequest,
  PublishConfigFilesRequest,
  AIGWAKSKCredentialConfig,
  DescribeConfigFileReleaseHistoriesRequest,
  ModifyCloudNativeAPIGatewayRequest,
  GovernanceLaneGroup,
  DescribeNativeGatewayServerGroupsResponse,
  ModifyNativeGatewayServerGroupResponse,
  DeleteCloudNativeAPIGatewayLLMModelServiceRequest,
  DeleteCloudNativeAPIGatewayConsumerGroupResponse,
  DescribeNativeGatewayServiceSourcesResponse,
  ListCloudNativeAPIGatewayResult,
  CreateCloudNativeAPIGatewayServiceResponse,
  ModifyGovernanceLaneGroupsResponse,
  CNAPIGwSecretKeyList,
  DeleteCloudNativeAPIGatewayRouteRateLimitResponse,
  DescribeAIGWCustomGuardrailHitsResult,
  CreateOrModifyCloudNativeAPIGatewayCORSResponse,
  DescribeConfigFileGroupsRequest,
  CreateGovernanceNamespacesRequest,
  ModifyCloudNativeAPIGatewayRouteRequest,
  CustomGuardrailBehaviorConfigInput,
  DeleteCloudNativeAPIGatewayIPRestrictionRequest,
  CustomGuardrailDecisionConfigPatch,
  CNAPIGwConsumer,
  CreateGovernanceAliasResponse,
  CloudNativeAPIGatewayNodeConfig,
  DeleteConfigFileGroupResponse,
  AIGWLengthLimitConfig,
  ConfigFilePublishInfo,
  DeleteCloudNativeAPIGatewayConsumerGroupRequest,
  DescribeCloudNativeAPIGatewayLLMModelServiceRequest,
  DescribeGovernanceAliasesRequest,
  APIKeyValidity,
  ModifyCloudNativeAPIGatewayServiceResponse,
  ExtendedMetadata,
  NacosServerInterface,
  DescribeInstanceTagInfosRequest,
  GovernanceNamespaceInput,
  DeleteGovernanceServicesResponse,
  DeleteCloudNativeAPIGatewaySecretKeyRequest,
  DeleteCloudNativeAPIGatewayCertificateResponse,
  DeleteCloudNativeAPIGatewayCanaryRuleRequest,
  GatewayInstanceSchemeAndPorts,
  CreatePublicNetworkResult,
  CreateCloudNativeAPIGatewayLLMModelServiceRequest,
  DescribeNativeGatewayServiceSourcesRequest,
  CLBMultiRegion,
  CreateWafDomainsResponse,
  DescribePublicAddressConfigRequest,
  CreateConfigFileGroupRequest,
  DescribeCloudNativeAPIGatewayUpstreamResponse,
  CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse,
  AIGWModelRewriteRule,
  KVPair,
  CNAPIGwConsumerList,
  UpdateUpstreamTargetsRequest,
  DeleteCloudNativeAPIGatewayServiceResponse,
  CustomGuardrailServiceConfigInput,
  DescribeConfigFileRequest,
  InstancePort,
  ModifyCloudNativeAPIGatewayConsumerRequest,
  DeleteNativeGatewayServerGroupRequest,
  DescribeCloudNativeAPIGatewayConsumerGroupListRequest,
  RollbackConfigFileReleasesResponse,
  ConfigFileReleaseHistory,
  DeleteNativeGatewayServerGroupResult,
  CustomGuardrailFilterConfigInput,
  DescribeNacosReplicasResponse,
  KongPassiveHealthCheck,
  CanaryPriorityRule,
  AIGWModelScope,
  VpcInfo,
  CloudNativeAPIGatewayVpcConfig,
  DescribeGovernanceInstancesResponse,
  ListCloudNativeAPIGatewayLLMModelAPI,
  ModifyGovernanceNamespacesResponse,
  AutoSecretKey,
  CreateConfigFileResponse,
  DescribeCloudNativeAPIGatewaysRequest,
  DescribeCloudNativeAPIGatewaySecretKeyListRequest,
  DescribeCloudNativeAPIGatewayConfigResult,
  GovernanceLaneRule,
  DeleteCloudNativeAPIGatewayServiceRequest,
  AIGWBearerTokenCredentialConfig,
  Argument,
  DescribeKongIpRestrictionResult,
  ServiceGatewaySelector,
  DescribePublicNetworkResponse,
  RemoveCloudNativeAPIGatewayConsumerInGroupResponse,
  ZookeeperRegionInfo,
  DescribeInstanceTagInfosResponse,
  DeleteConfigFilesRequest,
  DescribeGovernanceServicesResponse,
  CloseWafProtectionResponse,
  DescribeCloudNativeAPIGatewaySecretKeyValueResponse,
  UpdateCloudNativeAPIGatewaySpecRequest,
  CustomGuardrailFieldMapping,
  ModifyNetworkBasicInfoRequest,
  ModifyCloudNativeAPIGatewayServiceRateLimitRequest,
  DescribeCloudNativeAPIGatewayCanaryRulesResponse,
  CustomGuardrailServiceConfigPatch,
  NativeGatewayServerGroup,
  AIGWCrossServiceFallbackConfig,
  AIGWModelTimeWindow,
  DescribeZookeeperServerInterfacesResponse,
  AddCloudNativeAPIGatewayConsumerInGroupRequest,
  DescribeConfigFileReleaseVersionsResponse,
  CreateCloudNativeAPIGatewayConsumerResponse,
  DescribeAIGWCustomGuardrailPolicyListResult,
  CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy,
  DeleteCloudNativeAPIGatewayLLMModelAPIResponse,
  KongCertificate,
  DeleteCloudNativeAPIGatewayRequest,
  DescribeCloudNativeAPIGatewayCertificateDetailsResponse,
  CreateGovernanceServicesResponse,
  Filter,
  RestartSREInstanceRequest,
  CreateOrUpdateConfigFileAndReleaseResponse,
  DescribeOneCloudNativeAPIGatewayServiceResponse,
  DeleteNativeGatewayServiceSourceRequest,
  DescribeCloudNativeAPIGatewayServicesLightResponse,
  RestartSREInstanceResponse,
  DescribeZookeeperServerInterfacesRequest,
  DescribeGovernanceInstancesRequest,
  DescribeCloudNativeAPIGatewayLLMModelServiceResponse,
  DescribeCloudNativeAPIGatewaySecretKeyRequest,
  DeleteGovernanceLaneGroupsRequest,
  DeleteGovernanceServicesRequest,
  CustomGuardrailBehaviorConfigPatch,
  ModifyGovernanceServicesResponse,
  DeleteConfigFileReleasesRequest,
  CreateAutoScalerResourceStrategyRequest,
  AIGWCustomDesensitizeRule,
  CreateAIGWCustomGuardrailPolicyResult,
  KongServices,
  ModifyNativeGatewayServiceSourceResponse,
  AIGWAutoRouteConfig,
  DeleteAIGWCustomGuardrailPolicyResult,
  CreateCloudNativeAPIGatewayServerGroupResult,
  DescribeGovernanceServiceContractsResponse,
  UpdateUpstreamHealthCheckConfigResponse,
  KongServiceDetail,
  AIGWTimeWindowRule,
  ZookeeperServerInterface,
  DescribeCloudNativeAPIGatewayConsumerRequest,
  GovernanceInterfaceDescription,
  DescribePublicAddressConfigResult,
  CreateCloudNativeAPIGatewayRouteRequest,
  DescribeAIGWCustomGuardrailBindableResourcesResult,
  NativeGatewayServerGroups,
  CreateEngineRequest,
  DescribeGovernanceLaneGroupsRequest,
  CreateAutoScalerResourceStrategyResponse,
  DeleteWafDomainsResponse,
  CreateCloudNativeAPIGatewayResult,
  CustomGuardrailDecisionConfig,
  ModifyCloudNativeAPIGatewayRouteRateLimitResponse,
  DescribeConfigFileReleaseHistoriesResponse,
  DescribeCloudNativeAPIGatewayCanaryRulesRequest,
  CreateCloudNativeAPIGatewayLLMModelAPIResponse,
  DescribeCloudNativeAPIGatewayPortsRequest,
  DeleteAIGWCustomGuardrailPolicyRequest,
  DescribeGovernanceServicesRequest,
  ModifyCloudNativeAPIGatewayLLMModelAPIRequest,
  DescribeConfigFileReleaseResponse,
  DescribeWafProtectionResult,
  AIGWCAMCredentialConfig,
  CreateCloudNativeAPIGatewaySecretKeyResponse,
} from "./tse_models"

/**
 * tse client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("tse.tencentcloudapi.com", "2020-12-07", clientConfig)
  }

  /**
   * 删除消费者（被绑定到消费者组/密钥时需先解绑）。
   */
  async DeleteCloudNativeAPIGatewayConsumer(
    req: DeleteCloudNativeAPIGatewayConsumerRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayConsumerResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayConsumerResponse> {
    return this.request("DeleteCloudNativeAPIGatewayConsumer", req, cb)
  }

  /**
   * 删除泳道组
   */
  async DeleteGovernanceLaneGroups(
    req: DeleteGovernanceLaneGroupsRequest,
    cb?: (error: string, rep: DeleteGovernanceLaneGroupsResponse) => void
  ): Promise<DeleteGovernanceLaneGroupsResponse> {
    return this.request("DeleteGovernanceLaneGroups", req, cb)
  }

  /**
   * 获取云原生网关服务详情
   */
  async DescribeOneCloudNativeAPIGatewayService(
    req: DescribeOneCloudNativeAPIGatewayServiceRequest,
    cb?: (error: string, rep: DescribeOneCloudNativeAPIGatewayServiceResponse) => void
  ): Promise<DescribeOneCloudNativeAPIGatewayServiceResponse> {
    return this.request("DescribeOneCloudNativeAPIGatewayService", req, cb)
  }

  /**
   * 修改引擎公网访问配置
   */
  async UpdateEngineInternetAccess(
    req: UpdateEngineInternetAccessRequest,
    cb?: (error: string, rep: UpdateEngineInternetAccessResponse) => void
  ): Promise<UpdateEngineInternetAccessResponse> {
    return this.request("UpdateEngineInternetAccess", req, cb)
  }

  /**
     * 按一种业务资源类型分页查询绑定候选及 Route 占用情况。编辑策略时传 PolicyId 排除自身占用，选择时同时检查 Supported 和 Occupied。当前屏蔽的 Dify/Custom Agent、Legacy SSE MCP 不进入可绑定列表。创建策略时使用 ResourceId，不使用 RouteIds。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailBindableResources(
    req: DescribeAIGWCustomGuardrailBindableResourcesRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailBindableResourcesResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailBindableResourcesResponse> {
    return this.request("DescribeAIGWCustomGuardrailBindableResources", req, cb)
  }

  /**
   * 查询云原生网关的限流插件(服务)
   */
  async DescribeCloudNativeAPIGatewayServiceRateLimit(
    req: DescribeCloudNativeAPIGatewayServiceRateLimitRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayServiceRateLimitResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayServiceRateLimitResponse> {
    return this.request("DescribeCloudNativeAPIGatewayServiceRateLimit", req, cb)
  }

  /**
   * 更新云原生网关证书
   */
  async ModifyCloudNativeAPIGatewayCertificate(
    req: ModifyCloudNativeAPIGatewayCertificateRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayCertificateResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayCertificateResponse> {
    return this.request("ModifyCloudNativeAPIGatewayCertificate", req, cb)
  }

  /**
   * 删除公网网络配置
   */
  async DeleteCloudNativeAPIGatewayPublicNetwork(
    req: DeleteCloudNativeAPIGatewayPublicNetworkRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayPublicNetworkResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayPublicNetworkResponse> {
    return this.request("DeleteCloudNativeAPIGatewayPublicNetwork", req, cb)
  }

  /**
   * 查询治理中心服务别名列表
   */
  async DescribeGovernanceAliases(
    req: DescribeGovernanceAliasesRequest,
    cb?: (error: string, rep: DescribeGovernanceAliasesResponse) => void
  ): Promise<DescribeGovernanceAliasesResponse> {
    return this.request("DescribeGovernanceAliases", req, cb)
  }

  /**
   * 获取云原生网关服务健康检查配置
   */
  async DescribeUpstreamHealthCheckConfig(
    req: DescribeUpstreamHealthCheckConfigRequest,
    cb?: (error: string, rep: DescribeUpstreamHealthCheckConfigResponse) => void
  ): Promise<DescribeUpstreamHealthCheckConfigResponse> {
    return this.request("DescribeUpstreamHealthCheckConfig", req, cb)
  }

  /**
   * 修改 LLM 模型 API。AUTO 智能路由可通过 ModelServiceRoute.AutoRouteConfig.CompressionEnabled 开启智能压缩，要求 Chat 场景、网关不低于 3.9.9 且具备上下文压缩能力。CompressionStatus、CompressionError 为只读查询字段，提交时忽略。敏感信息路由可通过 SensitiveWordRoute.PolicyIds 引用已启用且覆盖该模型 API 的内容安全策略。
   */
  async ModifyCloudNativeAPIGatewayLLMModelAPI(
    req: ModifyCloudNativeAPIGatewayLLMModelAPIRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayLLMModelAPIResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayLLMModelAPIResponse> {
    return this.request("ModifyCloudNativeAPIGatewayLLMModelAPI", req, cb)
  }

  /**
   * 创建泳道组
   */
  async CreateGovernanceLaneGroups(
    req: CreateGovernanceLaneGroupsRequest,
    cb?: (error: string, rep: CreateGovernanceLaneGroupsResponse) => void
  ): Promise<CreateGovernanceLaneGroupsResponse> {
    return this.request("CreateGovernanceLaneGroups", req, cb)
  }

  /**
   * 删除配置文件分组
   */
  async DeleteConfigFileGroup(
    req: DeleteConfigFileGroupRequest,
    cb?: (error: string, rep: DeleteConfigFileGroupResponse) => void
  ): Promise<DeleteConfigFileGroupResponse> {
    return this.request("DeleteConfigFileGroup", req, cb)
  }

  /**
   * 创建服务治理中心配置文件组
   */
  async CreateConfigFileGroup(
    req: CreateConfigFileGroupRequest,
    cb?: (error: string, rep: CreateConfigFileGroupResponse) => void
  ): Promise<CreateConfigFileGroupResponse> {
    return this.request("CreateConfigFileGroup", req, cb)
  }

  /**
   * 删除引擎实例
   */
  async DeleteEngine(
    req: DeleteEngineRequest,
    cb?: (error: string, rep: DeleteEngineResponse) => void
  ): Promise<DeleteEngineResponse> {
    return this.request("DeleteEngine", req, cb)
  }

  /**
   * 修改治理中心服务
   */
  async ModifyGovernanceServices(
    req: ModifyGovernanceServicesRequest,
    cb?: (error: string, rep: ModifyGovernanceServicesResponse) => void
  ): Promise<ModifyGovernanceServicesResponse> {
    return this.request("ModifyGovernanceServices", req, cb)
  }

  /**
   * 获取云原生API网关实例列表
   */
  async DescribeCloudNativeAPIGateways(
    req: DescribeCloudNativeAPIGatewaysRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewaysResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewaysResponse> {
    return this.request("DescribeCloudNativeAPIGateways", req, cb)
  }

  /**
   * 创建云原生网关证书
   */
  async CreateCloudNativeAPIGatewayCertificate(
    req: CreateCloudNativeAPIGatewayCertificateRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayCertificateResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayCertificateResponse> {
    return this.request("CreateCloudNativeAPIGatewayCertificate", req, cb)
  }

  /**
   * 查询云原生网关服务列表
   */
  async DescribeCloudNativeAPIGatewayServices(
    req: DescribeCloudNativeAPIGatewayServicesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayServicesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayServicesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayServices", req, cb)
  }

  /**
   * 轻量查询云原生网关服务列表
   */
  async DescribeCloudNativeAPIGatewayServicesLight(
    req: DescribeCloudNativeAPIGatewayServicesLightRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayServicesLightResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayServicesLightResponse> {
    return this.request("DescribeCloudNativeAPIGatewayServicesLight", req, cb)
  }

  /**
     * 删除消费者密钥（被绑定时需先解绑）。
【消费者批量自动分配 API Key｜修改：新增未完成批次保护，字段不变】目标密钥属于批次且对应项处于 Pending/Running/Reconciling 时，删除返回 OperationDenied.BatchKeyPending。完成后仍执行原绑定/依赖删除检查；原 GatewayId/SecretKeyId 不变，成功不新增业务 Result。删除已生成密钥不改写批次历史成功，
【消费者 API Key 有效期 v1.0.7】删除私有消费者 ApiKey 后取消尚未发布的临期提醒；不重置一次性明文展示状态。批次历史成功不改写；批次查询仅脱敏，IncludeSecretValues=true 已停用。
     */
  async DeleteCloudNativeAPIGatewaySecretKey(
    req: DeleteCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("DeleteCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
   * 查询单个 LLM 模型服务详情
   */
  async DescribeCloudNativeAPIGatewayLLMModelService(
    req: DescribeCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 查询Zookeeper类型注册引擎实例副本信息
   */
  async DescribeZookeeperReplicas(
    req: DescribeZookeeperReplicasRequest,
    cb?: (error: string, rep: DescribeZookeeperReplicasResponse) => void
  ): Promise<DescribeZookeeperReplicasResponse> {
    return this.request("DescribeZookeeperReplicas", req, cb)
  }

  /**
   * 创建自定义安全服务策略。支持按方向审核、外部鉴权、送审窗口与优先级。3.9.9 起每个资源每项能力合计最多绑定 50 条策略，PII 按日志和转发分别计数。相同资源与策略重复绑定不重复占用。超过上限返回 LimitExceeded.LimitExceeded。
   */
  async CreateAIGWCustomGuardrailPolicy(
    req: CreateAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: CreateAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<CreateAIGWCustomGuardrailPolicyResponse> {
    return this.request("CreateAIGWCustomGuardrailPolicy", req, cb)
  }

  /**
   * 删除服务实例
   */
  async DeleteGovernanceInstances(
    req: DeleteGovernanceInstancesRequest,
    cb?: (error: string, rep: DeleteGovernanceInstancesResponse) => void
  ): Promise<DeleteGovernanceInstancesResponse> {
    return this.request("DeleteGovernanceInstances", req, cb)
  }

  /**
     * 查询当前控制面支持的协议分类、业务资源类型、审核方向及限制。会校验网关版本和插件可用性。Limits 是能力说明，不等于创建/修改策略可配置的字段，也不是逐个数据面实例的实时状态。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailCapabilities(
    req: DescribeAIGWCustomGuardrailCapabilitiesRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailCapabilitiesResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailCapabilitiesResponse> {
    return this.request("DescribeAIGWCustomGuardrailCapabilities", req, cb)
  }

  /**
   * 创建云原生网关的灰度规则
   */
  async CreateCloudNativeAPIGatewayCanaryRule(
    req: CreateCloudNativeAPIGatewayCanaryRuleRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayCanaryRuleResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayCanaryRuleResponse> {
    return this.request("CreateCloudNativeAPIGatewayCanaryRule", req, cb)
  }

  /**
   * 删除网关服务来源实例
   */
  async DeleteNativeGatewayServiceSource(
    req: DeleteNativeGatewayServiceSourceRequest,
    cb?: (error: string, rep: DeleteNativeGatewayServiceSourceResponse) => void
  ): Promise<DeleteNativeGatewayServiceSourceResponse> {
    return this.request("DeleteNativeGatewayServiceSource", req, cb)
  }

  /**
   * 查询云原生网关单个证书详情
   */
  async DescribeCloudNativeAPIGatewayCertificateDetails(
    req: DescribeCloudNativeAPIGatewayCertificateDetailsRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayCertificateDetailsResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayCertificateDetailsResponse> {
    return this.request("DescribeCloudNativeAPIGatewayCertificateDetails", req, cb)
  }

  /**
   * 创建或编辑云原生网关跨域配置
   */
  async CreateOrModifyCloudNativeAPIGatewayCORS(
    req: CreateOrModifyCloudNativeAPIGatewayCORSRequest,
    cb?: (error: string, rep: CreateOrModifyCloudNativeAPIGatewayCORSResponse) => void
  ): Promise<CreateOrModifyCloudNativeAPIGatewayCORSResponse> {
    return this.request("CreateOrModifyCloudNativeAPIGatewayCORS", req, cb)
  }

  /**
   * 查看弹性伸缩策略列表
   */
  async DescribeAutoScalerResourceStrategies(
    req: DescribeAutoScalerResourceStrategiesRequest,
    cb?: (error: string, rep: DescribeAutoScalerResourceStrategiesResponse) => void
  ): Promise<DescribeAutoScalerResourceStrategiesResponse> {
    return this.request("DescribeAutoScalerResourceStrategies", req, cb)
  }

  /**
   * 修改网关服务来源
   */
  async ModifyNativeGatewayServiceSource(
    req: ModifyNativeGatewayServiceSourceRequest,
    cb?: (error: string, rep: ModifyNativeGatewayServiceSourceResponse) => void
  ): Promise<ModifyNativeGatewayServiceSourceResponse> {
    return this.request("ModifyNativeGatewayServiceSource", req, cb)
  }

  /**
   * 修改云原生API网关实例网络基本信息，例如带宽以及描述、规格升级，只支持修改客户端公网/内网的信息。
   */
  async ModifyNetworkBasicInfo(
    req: ModifyNetworkBasicInfoRequest,
    cb?: (error: string, rep: ModifyNetworkBasicInfoResponse) => void
  ): Promise<ModifyNetworkBasicInfoResponse> {
    return this.request("ModifyNetworkBasicInfo", req, cb)
  }

  /**
   * 删除云原生网关证书
   */
  async DeleteCloudNativeAPIGatewayCertificate(
    req: DeleteCloudNativeAPIGatewayCertificateRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayCertificateResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayCertificateResponse> {
    return this.request("DeleteCloudNativeAPIGatewayCertificate", req, cb)
  }

  /**
     * 查询已有策略、脱敏鉴权配置、资源绑定与配置同步状态。Result 本身就是策略对象，不是 Result.Policy。密钥不返回明文，编辑时省略 ApiKey 即可保留。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailPolicy(
    req: DescribeAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailPolicyResponse> {
    return this.request("DescribeAIGWCustomGuardrailPolicy", req, cb)
  }

  /**
   * 查询服务契约定义列表
   */
  async DescribeGovernanceServiceContracts(
    req: DescribeGovernanceServiceContractsRequest,
    cb?: (error: string, rep: DescribeGovernanceServiceContractsResponse) => void
  ): Promise<DescribeGovernanceServiceContractsResponse> {
    return this.request("DescribeGovernanceServiceContracts", req, cb)
  }

  /**
   * 修改云原生网关证书信息
   */
  async UpdateCloudNativeAPIGatewayCertificateInfo(
    req: UpdateCloudNativeAPIGatewayCertificateInfoRequest,
    cb?: (error: string, rep: UpdateCloudNativeAPIGatewayCertificateInfoResponse) => void
  ): Promise<UpdateCloudNativeAPIGatewayCertificateInfoResponse> {
    return this.request("UpdateCloudNativeAPIGatewayCertificateInfo", req, cb)
  }

  /**
     * 查询消费者列表。

组织架构扩展：支持 SyncSourceId、WithoutSyncSource、Origin、Status；Origin 使用 manual/sync，Status 使用 active/disabled/soft_deleted。保留原筛选、分页、返回模型及字段。
     */
  async DescribeCloudNativeAPIGatewayConsumerList(
    req: DescribeCloudNativeAPIGatewayConsumerListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConsumerListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConsumerListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConsumerList", req, cb)
  }

  /**
   * 获取全量配置文件模板列表
   */
  async DescribeAllConfigFileTemplates(
    req: DescribeAllConfigFileTemplatesRequest,
    cb?: (error: string, rep: DescribeAllConfigFileTemplatesResponse) => void
  ): Promise<DescribeAllConfigFileTemplatesResponse> {
    return this.request("DescribeAllConfigFileTemplates", req, cb)
  }

  /**
   * 查询云原生API网关实例公网详情
   */
  async DescribePublicNetwork(
    req: DescribePublicNetworkRequest,
    cb?: (error: string, rep: DescribePublicNetworkResponse) => void
  ): Promise<DescribePublicNetworkResponse> {
    return this.request("DescribePublicNetwork", req, cb)
  }

  /**
   * 删除云原生网关的限流插件(服务)
   */
  async DeleteCloudNativeAPIGatewayServiceRateLimit(
    req: DeleteCloudNativeAPIGatewayServiceRateLimitRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayServiceRateLimitResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayServiceRateLimitResponse> {
    return this.request("DeleteCloudNativeAPIGatewayServiceRateLimit", req, cb)
  }

  /**
     * 先清理该策略的 Route 插件投影，再删除策略和绑定。清理失败返回 Result.Success=false，保留策略供排障后重试；不删除绑定的模型、MCP、Agent 或审核引擎服务。网关需满足最低版本 3.9.6，且已安装、启用并加载 cngw-ai-custom-guardrail。创建、修改、删除要求网关处于稳定 Running 状态，升级/回滚/撤销升级期间不能修改策略。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DeleteAIGWCustomGuardrailPolicy(
    req: DeleteAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: DeleteAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<DeleteAIGWCustomGuardrailPolicyResponse> {
    return this.request("DeleteAIGWCustomGuardrailPolicy", req, cb)
  }

  /**
   * 查询zookeeper服务接口列表
   */
  async DescribeZookeeperServerInterfaces(
    req: DescribeZookeeperServerInterfacesRequest,
    cb?: (error: string, rep: DescribeZookeeperServerInterfacesResponse) => void
  ): Promise<DescribeZookeeperServerInterfacesResponse> {
    return this.request("DescribeZookeeperServerInterfaces", req, cb)
  }

  /**
   * 查询单个 LLM 模型 API 详情。
   */
  async DescribeCloudNativeAPIGatewayLLMModelAPI(
    req: DescribeCloudNativeAPIGatewayLLMModelAPIRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelAPIResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelAPIResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelAPI", req, cb)
  }

  /**
   * 获取 WAF 防护域名
   */
  async DescribeWafDomains(
    req: DescribeWafDomainsRequest,
    cb?: (error: string, rep: DescribeWafDomainsResponse) => void
  ): Promise<DescribeWafDomainsResponse> {
    return this.request("DescribeWafDomains", req, cb)
  }

  /**
   * 删除配置文件
   */
  async DeleteConfigFiles(
    req: DeleteConfigFilesRequest,
    cb?: (error: string, rep: DeleteConfigFilesResponse) => void
  ): Promise<DeleteConfigFilesResponse> {
    return this.request("DeleteConfigFiles", req, cb)
  }

  /**
   * 查询消费者组详情。
   */
  async DescribeCloudNativeAPIGatewayConsumerGroup(
    req: DescribeCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 创建指定网关实例内的 LLM 模型服务。同一网关下 Name 唯一。可为明确请求 gzip 的供应商选择是否关闭上游压缩协商。
   */
  async CreateCloudNativeAPIGatewayLLMModelService(
    req: CreateCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("CreateCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 查询指定网关实例下的所有 LLM 模型 API 列表。支持按名称关键词模糊搜索、按过滤器筛选，以及分页查询。用于绑定场景时，可通过 ConsumerGroupId 和 UseToBind 参数筛选可绑定的模型 API。
   */
  async DescribeCloudNativeAPIGatewayLLMModelAPIs(
    req: DescribeCloudNativeAPIGatewayLLMModelAPIsRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelAPIsResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelAPIsResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelAPIs", req, cb)
  }

  /**
   * 更新弹性伸缩策略
   */
  async ModifyAutoScalerResourceStrategy(
    req: ModifyAutoScalerResourceStrategyRequest,
    cb?: (error: string, rep: ModifyAutoScalerResourceStrategyResponse) => void
  ): Promise<ModifyAutoScalerResourceStrategyResponse> {
    return this.request("ModifyAutoScalerResourceStrategy", req, cb)
  }

  /**
   * 查看实例的标签信息
   */
  async DescribeInstanceTagInfos(
    req: DescribeInstanceTagInfosRequest,
    cb?: (error: string, rep: DescribeInstanceTagInfosResponse) => void
  ): Promise<DescribeInstanceTagInfosResponse> {
    return this.request("DescribeInstanceTagInfos", req, cb)
  }

  /**
   * 发布配置文件
   */
  async PublishConfigFiles(
    req: PublishConfigFilesRequest,
    cb?: (error: string, rep: PublishConfigFilesResponse) => void
  ): Promise<PublishConfigFilesResponse> {
    return this.request("PublishConfigFiles", req, cb)
  }

  /**
   * 删除治理中心服务
   */
  async DeleteGovernanceServices(
    req: DeleteGovernanceServicesRequest,
    cb?: (error: string, rep: DeleteGovernanceServicesResponse) => void
  ): Promise<DeleteGovernanceServicesResponse> {
    return this.request("DeleteGovernanceServices", req, cb)
  }

  /**
   * 根据命名空间、组、名字查找配置文件
   */
  async DescribeConfigFile(
    req: DescribeConfigFileRequest,
    cb?: (error: string, rep: DescribeConfigFileResponse) => void
  ): Promise<DescribeConfigFileResponse> {
    return this.request("DescribeConfigFile", req, cb)
  }

  /**
   * 查询配置版本列表
   */
  async DescribeConfigFileReleases(
    req: DescribeConfigFileReleasesRequest,
    cb?: (error: string, rep: DescribeConfigFileReleasesResponse) => void
  ): Promise<DescribeConfigFileReleasesResponse> {
    return this.request("DescribeConfigFileReleases", req, cb)
  }

  /**
   * 删除 LLM 模型 API。
   */
  async DeleteCloudNativeAPIGatewayLLMModelAPI(
    req: DeleteCloudNativeAPIGatewayLLMModelAPIRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayLLMModelAPIResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayLLMModelAPIResponse> {
    return this.request("DeleteCloudNativeAPIGatewayLLMModelAPI", req, cb)
  }

  /**
   * 关闭 WAF 防护
   */
  async CloseWafProtection(
    req: CloseWafProtectionRequest,
    cb?: (error: string, rep: CloseWafProtectionResponse) => void
  ): Promise<CloseWafProtectionResponse> {
    return this.request("CloseWafProtection", req, cb)
  }

  /**
   * 创建云原生API网关实例
   */
  async CreateCloudNativeAPIGateway(
    req: CreateCloudNativeAPIGatewayRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayResponse> {
    return this.request("CreateCloudNativeAPIGateway", req, cb)
  }

  /**
   * 查询云原生网关的限流插件(路由)
   */
  async DescribeCloudNativeAPIGatewayRouteRateLimit(
    req: DescribeCloudNativeAPIGatewayRouteRateLimitRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayRouteRateLimitResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayRouteRateLimitResponse> {
    return this.request("DescribeCloudNativeAPIGatewayRouteRateLimit", req, cb)
  }

  /**
   * 修改云原生网关服务
   */
  async ModifyCloudNativeAPIGatewayService(
    req: ModifyCloudNativeAPIGatewayServiceRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayServiceResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayServiceResponse> {
    return this.request("ModifyCloudNativeAPIGatewayService", req, cb)
  }

  /**
   * 查看弹性伸缩策略绑定的网关分组
   */
  async DescribeAutoScalerResourceStrategyBindingGroups(
    req: DescribeAutoScalerResourceStrategyBindingGroupsRequest,
    cb?: (error: string, rep: DescribeAutoScalerResourceStrategyBindingGroupsResponse) => void
  ): Promise<DescribeAutoScalerResourceStrategyBindingGroupsResponse> {
    return this.request("DescribeAutoScalerResourceStrategyBindingGroups", req, cb)
  }

  /**
   * 查询云原生网关访问控制
   */
  async DescribeCloudNativeAPIGatewayIPRestriction(
    req: DescribeCloudNativeAPIGatewayIPRestrictionRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayIPRestrictionResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayIPRestrictionResponse> {
    return this.request("DescribeCloudNativeAPIGatewayIPRestriction", req, cb)
  }

  /**
   * 获取配置文件发布
   */
  async DescribeConfigFileRelease(
    req: DescribeConfigFileReleaseRequest,
    cb?: (error: string, rep: DescribeConfigFileReleaseResponse) => void
  ): Promise<DescribeConfigFileReleaseResponse> {
    return this.request("DescribeConfigFileRelease", req, cb)
  }

  /**
   * 查询服务治理中心命名空间列表
   */
  async DescribeGovernanceNamespaces(
    req: DescribeGovernanceNamespacesRequest,
    cb?: (error: string, rep: DescribeGovernanceNamespacesResponse) => void
  ): Promise<DescribeGovernanceNamespacesResponse> {
    return this.request("DescribeGovernanceNamespaces", req, cb)
  }

  /**
   * 查询服务下契约版本列表
   */
  async DescribeGovernanceServiceContractVersions(
    req: DescribeGovernanceServiceContractVersionsRequest,
    cb?: (error: string, rep: DescribeGovernanceServiceContractVersionsResponse) => void
  ): Promise<DescribeGovernanceServiceContractVersionsResponse> {
    return this.request("DescribeGovernanceServiceContractVersions", req, cb)
  }

  /**
   * 更新网关上游实例列表，仅支持IPList服务类型
   */
  async UpdateUpstreamTargets(
    req: UpdateUpstreamTargetsRequest,
    cb?: (error: string, rep: UpdateUpstreamTargetsResponse) => void
  ): Promise<UpdateUpstreamTargetsResponse> {
    return this.request("UpdateUpstreamTargets", req, cb)
  }

  /**
   * 创建云原生网关路由
   */
  async CreateCloudNativeAPIGatewayRoute(
    req: CreateCloudNativeAPIGatewayRouteRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayRouteResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayRouteResponse> {
    return this.request("CreateCloudNativeAPIGatewayRoute", req, cb)
  }

  /**
   * 查询 LLM 模型服务列表。
   */
  async DescribeCloudNativeAPIGatewayLLMModelServices(
    req: DescribeCloudNativeAPIGatewayLLMModelServicesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelServicesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelServicesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelServices", req, cb)
  }

  /**
   * 创建服务实例
   */
  async CreateGovernanceInstances(
    req: CreateGovernanceInstancesRequest,
    cb?: (error: string, rep: CreateGovernanceInstancesResponse) => void
  ): Promise<CreateGovernanceInstancesResponse> {
    return this.request("CreateGovernanceInstances", req, cb)
  }

  /**
   * 修改消费者组。
   */
  async ModifyCloudNativeAPIGatewayConsumerGroup(
    req: ModifyCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("ModifyCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 删除云原生网关的限流插件(路由)
   */
  async DeleteCloudNativeAPIGatewayRouteRateLimit(
    req: DeleteCloudNativeAPIGatewayRouteRateLimitRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayRouteRateLimitResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayRouteRateLimitResponse> {
    return this.request("DeleteCloudNativeAPIGatewayRouteRateLimit", req, cb)
  }

  /**
   * 删除配置发布
   */
  async DeleteConfigFileReleases(
    req: DeleteConfigFileReleasesRequest,
    cb?: (error: string, rep: DeleteConfigFileReleasesResponse) => void
  ): Promise<DeleteConfigFileReleasesResponse> {
    return this.request("DeleteConfigFileReleases", req, cb)
  }

  /**
   * 删除弹性伸缩策略
   */
  async DeleteAutoScalerResourceStrategy(
    req: DeleteAutoScalerResourceStrategyRequest,
    cb?: (error: string, rep: DeleteAutoScalerResourceStrategyResponse) => void
  ): Promise<DeleteAutoScalerResourceStrategyResponse> {
    return this.request("DeleteAutoScalerResourceStrategy", req, cb)
  }

  /**
   * 修改云原生网关路由
   */
  async ModifyCloudNativeAPIGatewayRoute(
    req: ModifyCloudNativeAPIGatewayRouteRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayRouteResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayRouteResponse> {
    return this.request("ModifyCloudNativeAPIGatewayRoute", req, cb)
  }

  /**
   * 删除网关实例分组
   */
  async DeleteNativeGatewayServerGroup(
    req: DeleteNativeGatewayServerGroupRequest,
    cb?: (error: string, rep: DeleteNativeGatewayServerGroupResponse) => void
  ): Promise<DeleteNativeGatewayServerGroupResponse> {
    return this.request("DeleteNativeGatewayServerGroup", req, cb)
  }

  /**
   * 获取云原生API网关实例端口信息
   */
  async DescribeCloudNativeAPIGatewayPorts(
    req: DescribeCloudNativeAPIGatewayPortsRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayPortsResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayPortsResponse> {
    return this.request("DescribeCloudNativeAPIGatewayPorts", req, cb)
  }

  /**
   * 查询云原生网关灰度规则列表
   */
  async DescribeCloudNativeAPIGatewayCanaryRules(
    req: DescribeCloudNativeAPIGatewayCanaryRulesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayCanaryRulesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayCanaryRulesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayCanaryRules", req, cb)
  }

  /**
   * 查询引擎实例访问地址
   */
  async DescribeSREInstanceAccessAddress(
    req: DescribeSREInstanceAccessAddressRequest,
    cb?: (error: string, rep: DescribeSREInstanceAccessAddressResponse) => void
  ): Promise<DescribeSREInstanceAccessAddressResponse> {
    return this.request("DescribeSREInstanceAccessAddress", req, cb)
  }

  /**
   * 根据命名空间、组名、名称、标签查询配置文件列表
   */
  async DescribeConfigFiles(
    req: DescribeConfigFilesRequest,
    cb?: (error: string, rep: DescribeConfigFilesResponse) => void
  ): Promise<DescribeConfigFilesResponse> {
    return this.request("DescribeConfigFiles", req, cb)
  }

  /**
   * 修改网关实例Konga网络配置
   */
  async ModifyConsoleNetwork(
    req: ModifyConsoleNetworkRequest,
    cb?: (error: string, rep: ModifyConsoleNetworkResponse) => void
  ): Promise<ModifyConsoleNetworkResponse> {
    return this.request("ModifyConsoleNetwork", req, cb)
  }

  /**
   * 查询Nacos类型引擎实例副本信息
   */
  async DescribeNacosReplicas(
    req: DescribeNacosReplicasRequest,
    cb?: (error: string, rep: DescribeNacosReplicasResponse) => void
  ): Promise<DescribeNacosReplicasResponse> {
    return this.request("DescribeNacosReplicas", req, cb)
  }

  /**
     * 创建消费者密钥。
【消费者批量自动分配 API Key｜修改：内部并发/配额逻辑，字段不变】消费者密钥单条创建在事务中使用与批量预留相同的实例写锁，配额检查使用当前锁定读，避免单条与批量并发绕过配额。仍是单条创建；原 GenerateType、请求字段、既有配额错误语义及 Result.Success/ID 不变，不增加 ConsumerIds/ClientToken。
【消费者 API Key 有效期 v1.0.7】私有消费者 ApiKey 新增可选 Validity。网关版本 >=3.9.9 省略时默认 90 个自然日、Asia/Shanghai；显式 Permanent 表示永久，旧版本省略保持永久、显式传入拒绝。System 新 Key 初始化一次性明文展示机会；Custom/KMS 不授予展示机会。有限期 KMS 依赖服务端同步能力。
     */
  async CreateCloudNativeAPIGatewaySecretKey(
    req: CreateCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<CreateCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("CreateCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
   * 查询网关服务来源实例列表
   */
  async DescribeNativeGatewayServiceSources(
    req: DescribeNativeGatewayServiceSourcesRequest,
    cb?: (error: string, rep: DescribeNativeGatewayServiceSourcesResponse) => void
  ): Promise<DescribeNativeGatewayServiceSourcesResponse> {
    return this.request("DescribeNativeGatewayServiceSources", req, cb)
  }

  /**
   * 根据公网IP查询云原生网关实例信息
   */
  async DescribeCloudNativeAPIGatewayInfoByIp(
    req: DescribeCloudNativeAPIGatewayInfoByIpRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayInfoByIpResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayInfoByIpResponse> {
    return this.request("DescribeCloudNativeAPIGatewayInfoByIp", req, cb)
  }

  /**
   * 修改云原生API网关实例分组基础信息
   */
  async ModifyNativeGatewayServerGroup(
    req: ModifyNativeGatewayServerGroupRequest,
    cb?: (error: string, rep: ModifyNativeGatewayServerGroupResponse) => void
  ): Promise<ModifyNativeGatewayServerGroupResponse> {
    return this.request("ModifyNativeGatewayServerGroup", req, cb)
  }

  /**
   * 创建 LLM 模型 API。AUTO 智能路由可通过 ModelServiceRoute.AutoRouteConfig.CompressionEnabled 开启智能压缩，要求 Chat 场景、网关不低于 3.9.9 且具备上下文压缩能力。CompressionStatus、CompressionError 为只读查询字段，提交时忽略。敏感信息路由可通过 SensitiveWordRoute.PolicyIds 引用已启用且覆盖该模型 API 的内容安全策略。
   */
  async CreateCloudNativeAPIGatewayLLMModelAPI(
    req: CreateCloudNativeAPIGatewayLLMModelAPIRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayLLMModelAPIResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayLLMModelAPIResponse> {
    return this.request("CreateCloudNativeAPIGatewayLLMModelAPI", req, cb)
  }

  /**
   * 查询云原生网关证书列表
   */
  async DescribeCloudNativeAPIGatewayCertificates(
    req: DescribeCloudNativeAPIGatewayCertificatesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayCertificatesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayCertificatesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayCertificates", req, cb)
  }

  /**
   * 修改云原生网关限流插件(服务)
   */
  async ModifyCloudNativeAPIGatewayServiceRateLimit(
    req: ModifyCloudNativeAPIGatewayServiceRateLimitRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayServiceRateLimitResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayServiceRateLimitResponse> {
    return this.request("ModifyCloudNativeAPIGatewayServiceRateLimit", req, cb)
  }

  /**
   * 修改云原生API网关实例基础信息
   */
  async ModifyCloudNativeAPIGateway(
    req: ModifyCloudNativeAPIGatewayRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayResponse> {
    return this.request("ModifyCloudNativeAPIGateway", req, cb)
  }

  /**
   * 创建网关服务来源
   */
  async CreateNativeGatewayServiceSource(
    req: CreateNativeGatewayServiceSourceRequest,
    cb?: (error: string, rep: CreateNativeGatewayServiceSourceResponse) => void
  ): Promise<CreateNativeGatewayServiceSourceResponse> {
    return this.request("CreateNativeGatewayServiceSource", req, cb)
  }

  /**
   * 将消费者从消费者组移除。
   */
  async RemoveCloudNativeAPIGatewayConsumerInGroup(
    req: RemoveCloudNativeAPIGatewayConsumerInGroupRequest,
    cb?: (error: string, rep: RemoveCloudNativeAPIGatewayConsumerInGroupResponse) => void
  ): Promise<RemoveCloudNativeAPIGatewayConsumerInGroupResponse> {
    return this.request("RemoveCloudNativeAPIGatewayConsumerInGroup", req, cb)
  }

  /**
   * 重启微服务引擎实例
   */
  async RestartSREInstance(
    req: RestartSREInstanceRequest,
    cb?: (error: string, rep: RestartSREInstanceResponse) => void
  ): Promise<RestartSREInstanceResponse> {
    return this.request("RestartSREInstance", req, cb)
  }

  /**
   * 创建治理中心服务别名
   */
  async CreateGovernanceAlias(
    req: CreateGovernanceAliasRequest,
    cb?: (error: string, rep: CreateGovernanceAliasResponse) => void
  ): Promise<CreateGovernanceAliasResponse> {
    return this.request("CreateGovernanceAlias", req, cb)
  }

  /**
   * 查询服务实例
   */
  async DescribeGovernanceInstances(
    req: DescribeGovernanceInstancesRequest,
    cb?: (error: string, rep: DescribeGovernanceInstancesResponse) => void
  ): Promise<DescribeGovernanceInstancesResponse> {
    return this.request("DescribeGovernanceInstances", req, cb)
  }

  /**
   * 查询治理中心服务列表
   */
  async DescribeGovernanceServices(
    req: DescribeGovernanceServicesRequest,
    cb?: (error: string, rep: DescribeGovernanceServicesResponse) => void
  ): Promise<DescribeGovernanceServicesResponse> {
    return this.request("DescribeGovernanceServices", req, cb)
  }

  /**
     * 按网关分页查询策略；Limit 必填，范围 1～100，Offset 默认 0。支持名称/描述搜索及配置过滤；同项多值 OR，不同过滤项 AND。Result.DataList 为策略数组。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailPolicyList(
    req: DescribeAIGWCustomGuardrailPolicyListRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailPolicyListResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailPolicyListResponse> {
    return this.request("DescribeAIGWCustomGuardrailPolicyList", req, cb)
  }

  /**
   * 删除云原生网关的灰度规则
   */
  async DeleteCloudNativeAPIGatewayCanaryRule(
    req: DeleteCloudNativeAPIGatewayCanaryRuleRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayCanaryRuleResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayCanaryRuleResponse> {
    return this.request("DeleteCloudNativeAPIGatewayCanaryRule", req, cb)
  }

  /**
   * 创建泳道组
   */
  async ModifyGovernanceLaneGroups(
    req: ModifyGovernanceLaneGroupsRequest,
    cb?: (error: string, rep: ModifyGovernanceLaneGroupsResponse) => void
  ): Promise<ModifyGovernanceLaneGroupsResponse> {
    return this.request("ModifyGovernanceLaneGroups", req, cb)
  }

  /**
   * 查询泳道组列表
   */
  async DescribeGovernanceLaneGroups(
    req: DescribeGovernanceLaneGroupsRequest,
    cb?: (error: string, rep: DescribeGovernanceLaneGroupsResponse) => void
  ): Promise<DescribeGovernanceLaneGroupsResponse> {
    return this.request("DescribeGovernanceLaneGroups", req, cb)
  }

  /**
   * 弹性伸缩策略批量解绑网关分组
   */
  async UnbindAutoScalerResourceStrategyFromGroups(
    req: UnbindAutoScalerResourceStrategyFromGroupsRequest,
    cb?: (error: string, rep: UnbindAutoScalerResourceStrategyFromGroupsResponse) => void
  ): Promise<UnbindAutoScalerResourceStrategyFromGroupsResponse> {
    return this.request("UnbindAutoScalerResourceStrategyFromGroups", req, cb)
  }

  /**
   * 修改云原生网关限流插件(路由)
   */
  async ModifyCloudNativeAPIGatewayRouteRateLimit(
    req: ModifyCloudNativeAPIGatewayRouteRateLimitRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayRouteRateLimitResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayRouteRateLimitResponse> {
    return this.request("ModifyCloudNativeAPIGatewayRouteRateLimit", req, cb)
  }

  /**
   * 查询某个配置所有版本信息
   */
  async DescribeConfigFileReleaseVersions(
    req: DescribeConfigFileReleaseVersionsRequest,
    cb?: (error: string, rep: DescribeConfigFileReleaseVersionsResponse) => void
  ): Promise<DescribeConfigFileReleaseVersionsResponse> {
    return this.request("DescribeConfigFileReleaseVersions", req, cb)
  }

  /**
   * 从资源（模型 API / MCP Server）移除消费者组授权。
   */
  async RemoveCloudNativeAPIGatewayConsumerGroupAuth(
    req: RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest,
    cb?: (error: string, rep: RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse) => void
  ): Promise<RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse> {
    return this.request("RemoveCloudNativeAPIGatewayConsumerGroupAuth", req, cb)
  }

  /**
   * 创建消费者组。
   */
  async CreateCloudNativeAPIGatewayConsumerGroup(
    req: CreateCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("CreateCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 删除云原生网关访问控制
   */
  async DeleteCloudNativeAPIGatewayIPRestriction(
    req: DeleteCloudNativeAPIGatewayIPRestrictionRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayIPRestrictionResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayIPRestrictionResponse> {
    return this.request("DeleteCloudNativeAPIGatewayIPRestriction", req, cb)
  }

  /**
   * 用于查询引擎实例列表
   */
  async DescribeSREInstances(
    req: DescribeSREInstancesRequest,
    cb?: (error: string, rep: DescribeSREInstancesResponse) => void
  ): Promise<DescribeSREInstancesResponse> {
    return this.request("DescribeSREInstances", req, cb)
  }

  /**
   * 根据group查询配置文件列表
   */
  async DescribeConfigFilesByGroup(
    req: DescribeConfigFilesByGroupRequest,
    cb?: (error: string, rep: DescribeConfigFilesByGroupResponse) => void
  ): Promise<DescribeConfigFilesByGroupResponse> {
    return this.request("DescribeConfigFilesByGroup", req, cb)
  }

  /**
   * 创建或编辑云原生网关访问控制
   */
  async CreateOrModifyCloudNativeAPIGatewayIPRestriction(
    req: CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest,
    cb?: (error: string, rep: CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse) => void
  ): Promise<CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse> {
    return this.request("CreateOrModifyCloudNativeAPIGatewayIPRestriction", req, cb)
  }

  /**
   * 获取 WAF 防护状态
   */
  async DescribeWafProtection(
    req: DescribeWafProtectionRequest,
    cb?: (error: string, rep: DescribeWafProtectionResponse) => void
  ): Promise<DescribeWafProtectionResponse> {
    return this.request("DescribeWafProtection", req, cb)
  }

  /**
   * 获取云原生API网关实例网络配置信息
   */
  async DescribeCloudNativeAPIGatewayConfig(
    req: DescribeCloudNativeAPIGatewayConfigRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConfigResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConfigResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConfig", req, cb)
  }

  /**
   * 创建治理中心命名空间
   */
  async CreateGovernanceNamespaces(
    req: CreateGovernanceNamespacesRequest,
    cb?: (error: string, rep: CreateGovernanceNamespacesResponse) => void
  ): Promise<CreateGovernanceNamespacesResponse> {
    return this.request("CreateGovernanceNamespaces", req, cb)
  }

  /**
     * 查询密钥详情（SecretValue 字段会被掩码）。
普通版批量新建密钥的生成来源扩展：新页面按需 IncludeCreationInfo=true，省略/false 保持原响应字段。原 GenerateType 不新增 Batch；批量记录仍为 System。
【消费者批量自动分配 API Key｜修改：可选参数及可选出参】增加可选 IncludeCreationInfo（默认 false）。仅 true 且 ResourceType=Consumer 时在原 Result 增加 CredentialGenerateType、CreationSource、BatchId 三个非必返字段；省略/false 保持旧响应。原字段、SecretValue 脱敏和单条详情结构不变。
【消费者 API Key 有效期 v1.0.7】消费者私有 ApiKey 返回 ExpireTime、ExpireDate、ExpireTimeZone、ReminderDays、ExpireVersion、ExpirationStatus、ExpirationSyncStatus、DisableReason、RecoveryTime，以及 CanRevealSecretValue。ExpireTime 为 UTC RFC3339 最后有效秒；原 Status 仍为 Enable/Disable，过期由 ExpirationStatus 表示。非适用类型不启用有效期能力。CanRevealSecretValue 仅为提示，明文读取时原子复核。
     */
  async DescribeCloudNativeAPIGatewaySecretKey(
    req: DescribeCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("DescribeCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
   * 将消费者添加到消费者组。
   */
  async AddCloudNativeAPIGatewayConsumerInGroup(
    req: AddCloudNativeAPIGatewayConsumerInGroupRequest,
    cb?: (error: string, rep: AddCloudNativeAPIGatewayConsumerInGroupResponse) => void
  ): Promise<AddCloudNativeAPIGatewayConsumerInGroupResponse> {
    return this.request("AddCloudNativeAPIGatewayConsumerInGroup", req, cb)
  }

  /**
   * 开启 WAF 防护
   */
  async OpenWafProtection(
    req: OpenWafProtectionRequest,
    cb?: (error: string, rep: OpenWafProtectionResponse) => void
  ): Promise<OpenWafProtectionResponse> {
    return this.request("OpenWafProtection", req, cb)
  }

  /**
   * 修改云原生网关的灰度规则
   */
  async ModifyCloudNativeAPIGatewayCanaryRule(
    req: ModifyCloudNativeAPIGatewayCanaryRuleRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayCanaryRuleResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayCanaryRuleResponse> {
    return this.request("ModifyCloudNativeAPIGatewayCanaryRule", req, cb)
  }

  /**
   * 创建云原生网关服务
   */
  async CreateCloudNativeAPIGatewayService(
    req: CreateCloudNativeAPIGatewayServiceRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayServiceResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayServiceResponse> {
    return this.request("CreateCloudNativeAPIGatewayService", req, cb)
  }

  /**
   * 删除云原生API网关实例
   */
  async DeleteCloudNativeAPIGateway(
    req: DeleteCloudNativeAPIGatewayRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayResponse> {
    return this.request("DeleteCloudNativeAPIGateway", req, cb)
  }

  /**
     * 查询密钥明文值（KMS 类型密钥不可获取）。
【消费者 API Key 有效期 v1.0.7】消费者 ApiKey 明文仅一次性读取：本期新建的私有 System/AutoWithConsumer（含批量 System）可由有权用户原子消费一次；Custom、KMS、升级前存量、Public/SourceDeleted 副本或已展示的 Key 拒绝。解密失败不消费，响应丢失不恢复机会。响应仍为 Result:string，禁止持久化、日志记录及自动重试。其它类型沿用原契约。
     */
  async DescribeCloudNativeAPIGatewaySecretKeyValue(
    req: DescribeCloudNativeAPIGatewaySecretKeyValueRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewaySecretKeyValueResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewaySecretKeyValueResponse> {
    return this.request("DescribeCloudNativeAPIGatewaySecretKeyValue", req, cb)
  }

  /**
   * 回滚配置发布
   */
  async RollbackConfigFileReleases(
    req: RollbackConfigFileReleasesRequest,
    cb?: (error: string, rep: RollbackConfigFileReleasesResponse) => void
  ): Promise<RollbackConfigFileReleasesResponse> {
    return this.request("RollbackConfigFileReleases", req, cb)
  }

  /**
   * 修改治理中心命名空间
   */
  async ModifyGovernanceNamespaces(
    req: ModifyGovernanceNamespacesRequest,
    cb?: (error: string, rep: ModifyGovernanceNamespacesResponse) => void
  ): Promise<ModifyGovernanceNamespacesResponse> {
    return this.request("ModifyGovernanceNamespaces", req, cb)
  }

  /**
   * 删除 LLM 模型服务（被模型 API 绑定时需先解绑）。
   */
  async DeleteCloudNativeAPIGatewayLLMModelService(
    req: DeleteCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("DeleteCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 删除治理中心服务别名
   */
  async DeleteGovernanceAliases(
    req: DeleteGovernanceAliasesRequest,
    cb?: (error: string, rep: DeleteGovernanceAliasesResponse) => void
  ): Promise<DeleteGovernanceAliasesResponse> {
    return this.request("DeleteGovernanceAliases", req, cb)
  }

  /**
   * 创建云原生网关引擎分组
   */
  async CreateNativeGatewayServerGroup(
    req: CreateNativeGatewayServerGroupRequest,
    cb?: (error: string, rep: CreateNativeGatewayServerGroupResponse) => void
  ): Promise<CreateNativeGatewayServerGroupResponse> {
    return this.request("CreateNativeGatewayServerGroup", req, cb)
  }

  /**
   * 创建弹性伸缩策略
   */
  async CreateAutoScalerResourceStrategy(
    req: CreateAutoScalerResourceStrategyRequest,
    cb?: (error: string, rep: CreateAutoScalerResourceStrategyResponse) => void
  ): Promise<CreateAutoScalerResourceStrategyResponse> {
    return this.request("CreateAutoScalerResourceStrategy", req, cb)
  }

  /**
     * 修改密钥启用状态。
【消费者批量自动分配 API Key｜修改：新增未完成批次保护，字段不变】目标密钥属于批次且对应项处于 Pending/Running/Reconciling 时，启用/禁用返回 OperationDenied.BatchKeyPending。完成后继续原状态修改；原 GatewayId/SecretKeyId/Status 与 Enable/Disable 枚举不变，成功不新增业务 Result。 
【消费者 API Key 有效期 v1.0.7】私有消费者 ApiKey 启用时在事务内复核最新期限，已过期即使当前 Status=Enable 也拒绝。过期 Key 续期到未来或永久后仍须显式 Enable；恢复成功清除禁用原因、记录 RecoveryTime，状态变更持久化下发任务。人工 Disable 写入 Manual；状态未改变不重复产生事件。
     */
  async ModifyCloudNativeAPIGatewaySecretKeyStatus(
    req: ModifyCloudNativeAPIGatewaySecretKeyStatusRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewaySecretKeyStatusResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewaySecretKeyStatusResponse> {
    return this.request("ModifyCloudNativeAPIGatewaySecretKeyStatus", req, cb)
  }

  /**
   * 获取配置文件发布历史列表
   */
  async DescribeConfigFileReleaseHistories(
    req: DescribeConfigFileReleaseHistoriesRequest,
    cb?: (error: string, rep: DescribeConfigFileReleaseHistoriesResponse) => void
  ): Promise<DescribeConfigFileReleaseHistoriesResponse> {
    return this.request("DescribeConfigFileReleaseHistories", req, cb)
  }

  /**
   * 创建配置文件
   */
  async CreateConfigFile(
    req: CreateConfigFileRequest,
    cb?: (error: string, rep: CreateConfigFileResponse) => void
  ): Promise<CreateConfigFileResponse> {
    return this.request("CreateConfigFile", req, cb)
  }

  /**
   * 修改云原生API网关实例Kong访问策略，支持白名单或者黑名单。 支持 AccessControlSource=reference 引用实例基础配置，与自定义 CIDR 互斥。
   */
  async ModifyNetworkAccessStrategy(
    req: ModifyNetworkAccessStrategyRequest,
    cb?: (error: string, rep: ModifyNetworkAccessStrategyResponse) => void
  ): Promise<ModifyNetworkAccessStrategyResponse> {
    return this.request("ModifyNetworkAccessStrategy", req, cb)
  }

  /**
     * 创建AI网关消费者。
【消费者 API Key 有效期 v1.0.7】SecretBindType=AutoGenerate 时 AutoSecretKey 支持可选 Validity，期限规则与单条创建一致。Explicit Existing/None 禁止传 AutoSecretKey；省略 SecretBindType 沿用旧绑定推断，不处理 AutoSecretKey。返回 ID 为消费者 ID，不是密钥 ID。
     */
  async CreateCloudNativeAPIGatewayConsumer(
    req: CreateCloudNativeAPIGatewayConsumerRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayConsumerResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayConsumerResponse> {
    return this.request("CreateCloudNativeAPIGatewayConsumer", req, cb)
  }

  /**
   * 获取云原生网关服务详情下的Upstream列表
   */
  async DescribeCloudNativeAPIGatewayUpstream(
    req: DescribeCloudNativeAPIGatewayUpstreamRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayUpstreamResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayUpstreamResponse> {
    return this.request("DescribeCloudNativeAPIGatewayUpstream", req, cb)
  }

  /**
     * 从网关 RuntimeEventLog 对应 CLS 主题分页查询审核记录，调用前需开启日志投递。按时间倒序返回，查询时间入参为 Unix 秒，记录 Timestamp 为 Unix 毫秒；同一流式业务请求可有多次审核记录。当前查询无导出接口的 1000 条截断限制，使用 Offset/Limit 翻页。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailHits(
    req: DescribeAIGWCustomGuardrailHitsRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailHitsResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailHitsResponse> {
    return this.request("DescribeAIGWCustomGuardrailHits", req, cb)
  }

  /**
   * 创建或更新配置文件并发布配置
   */
  async CreateOrUpdateConfigFileAndRelease(
    req: CreateOrUpdateConfigFileAndReleaseRequest,
    cb?: (error: string, rep: CreateOrUpdateConfigFileAndReleaseResponse) => void
  ): Promise<CreateOrUpdateConfigFileAndReleaseResponse> {
    return this.request("CreateOrUpdateConfigFileAndRelease", req, cb)
  }

  /**
   * 修改治理中心服务别名
   */
  async ModifyGovernanceAlias(
    req: ModifyGovernanceAliasRequest,
    cb?: (error: string, rep: ModifyGovernanceAliasResponse) => void
  ): Promise<ModifyGovernanceAliasResponse> {
    return this.request("ModifyGovernanceAlias", req, cb)
  }

  /**
   * 新建 WAF 防护域名
   */
  async CreateWafDomains(
    req: CreateWafDomainsRequest,
    cb?: (error: string, rep: CreateWafDomainsResponse) => void
  ): Promise<CreateWafDomainsResponse> {
    return this.request("CreateWafDomains", req, cb)
  }

  /**
   * 批量修改配置文件组
   */
  async ModifyConfigFileGroup(
    req: ModifyConfigFileGroupRequest,
    cb?: (error: string, rep: ModifyConfigFileGroupResponse) => void
  ): Promise<ModifyConfigFileGroupResponse> {
    return this.request("ModifyConfigFileGroup", req, cb)
  }

  /**
   * 查询消费者组平铺列表。普通查询在 GatewayVersion≥3.9.8 的 AI 网关中合并存量组、自定义部门和已配置同步源的部门（含暂停源）；其他网关保留原查询。默认排除系统根、未归属、软删除及旧组的重复投影，Status=soft_deleted 可显式查询暂留部门。UseToBind=true 或指定 ResourceId 时仍只查询原授权消费者组。统一分页顺序：存量组原 id 倒序、自定义部门、按 SourceId 字典序的同步部门；各来源内按 Name、ExternalId、ID 升序。组织变化导致本次查询无法一致读取时返回 OperationDenied（OrganizationSnapshotChanged），应重试本次请求。不新增 Revision 或跨请求快照保证。新行为需配套发布管控及 Kong common 插件。
   */
  async DescribeCloudNativeAPIGatewayConsumerGroupList(
    req: DescribeCloudNativeAPIGatewayConsumerGroupListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConsumerGroupListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConsumerGroupListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConsumerGroupList", req, cb)
  }

  /**
   * 创建引擎实例
   */
  async CreateEngine(
    req: CreateEngineRequest,
    cb?: (error: string, rep: CreateEngineResponse) => void
  ): Promise<CreateEngineResponse> {
    return this.request("CreateEngine", req, cb)
  }

  /**
   * 修改云原生网关上游实例节点健康状态
   */
  async ModifyUpstreamNodeStatus(
    req: ModifyUpstreamNodeStatusRequest,
    cb?: (error: string, rep: ModifyUpstreamNodeStatusResponse) => void
  ): Promise<ModifyUpstreamNodeStatusResponse> {
    return this.request("ModifyUpstreamNodeStatus", req, cb)
  }

  /**
   * 弹性伸缩策略批量绑定网关分组
   */
  async BindAutoScalerResourceStrategyToGroups(
    req: BindAutoScalerResourceStrategyToGroupsRequest,
    cb?: (error: string, rep: BindAutoScalerResourceStrategyToGroupsResponse) => void
  ): Promise<BindAutoScalerResourceStrategyToGroupsResponse> {
    return this.request("BindAutoScalerResourceStrategyToGroups", req, cb)
  }

  /**
   * 创建云原生网关限流插件(路由)
   */
  async CreateCloudNativeAPIGatewayRouteRateLimit(
    req: CreateCloudNativeAPIGatewayRouteRateLimitRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayRouteRateLimitResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayRouteRateLimitResponse> {
    return this.request("CreateCloudNativeAPIGatewayRouteRateLimit", req, cb)
  }

  /**
   * 删除 WAF 防护域名
   */
  async DeleteWafDomains(
    req: DeleteWafDomainsRequest,
    cb?: (error: string, rep: DeleteWafDomainsResponse) => void
  ): Promise<DeleteWafDomainsResponse> {
    return this.request("DeleteWafDomains", req, cb)
  }

  /**
   * 查询公网地址信息
   */
  async DescribePublicAddressConfig(
    req: DescribePublicAddressConfigRequest,
    cb?: (error: string, rep: DescribePublicAddressConfigResponse) => void
  ): Promise<DescribePublicAddressConfigResponse> {
    return this.request("DescribePublicAddressConfig", req, cb)
  }

  /**
   * 删除云原生网关服务
   */
  async DeleteCloudNativeAPIGatewayService(
    req: DeleteCloudNativeAPIGatewayServiceRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayServiceResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayServiceResponse> {
    return this.request("DeleteCloudNativeAPIGatewayService", req, cb)
  }

  /**
     * 从 RuntimeEventLog 对应 CLS 主题同步导出审核记录，需先开启投递。单次最多 1000 条，可选择 csv（默认）或 json；Result.Content 是 Base64 编码文件内容，不是下载链接。Truncated=true 时可能还有更多记录，请缩小时间范围分别导出。

本产品为 tse，版本为 2020-12-07。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async ExportAIGWCustomGuardrailHits(
    req: ExportAIGWCustomGuardrailHitsRequest,
    cb?: (error: string, rep: ExportAIGWCustomGuardrailHitsResponse) => void
  ): Promise<ExportAIGWCustomGuardrailHitsResponse> {
    return this.request("ExportAIGWCustomGuardrailHits", req, cb)
  }

  /**
   * 查询云原生网关路由列表
   */
  async DescribeCloudNativeAPIGatewayRoutes(
    req: DescribeCloudNativeAPIGatewayRoutesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayRoutesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayRoutesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayRoutes", req, cb)
  }

  /**
   * 根据条件分页查询配置文件组
   */
  async DescribeConfigFileGroups(
    req: DescribeConfigFileGroupsRequest,
    cb?: (error: string, rep: DescribeConfigFileGroupsResponse) => void
  ): Promise<DescribeConfigFileGroupsResponse> {
    return this.request("DescribeConfigFileGroups", req, cb)
  }

  /**
   * 获取云原生API网关实例信息
   */
  async DescribeCloudNativeAPIGateway(
    req: DescribeCloudNativeAPIGatewayRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayResponse> {
    return this.request("DescribeCloudNativeAPIGateway", req, cb)
  }

  /**
   * 删除云原生网关路由
   */
  async DeleteCloudNativeAPIGatewayRoute(
    req: DeleteCloudNativeAPIGatewayRouteRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayRouteResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayRouteResponse> {
    return this.request("DeleteCloudNativeAPIGatewayRoute", req, cb)
  }

  /**
   * 创建公网网络配置
   */
  async CreateCloudNativeAPIGatewayPublicNetwork(
    req: CreateCloudNativeAPIGatewayPublicNetworkRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayPublicNetworkResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayPublicNetworkResponse> {
    return this.request("CreateCloudNativeAPIGatewayPublicNetwork", req, cb)
  }

  /**
   * 修改消费者。
   */
  async ModifyCloudNativeAPIGatewayConsumer(
    req: ModifyCloudNativeAPIGatewayConsumerRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayConsumerResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayConsumerResponse> {
    return this.request("ModifyCloudNativeAPIGatewayConsumer", req, cb)
  }

  /**
   * 查询云原生网关服务和路由列表
   */
  async DescribeCNGWServicesWithRoutes(
    req: DescribeCNGWServicesWithRoutesRequest,
    cb?: (error: string, rep: DescribeCNGWServicesWithRoutesResponse) => void
  ): Promise<DescribeCNGWServicesWithRoutesResponse> {
    return this.request("DescribeCNGWServicesWithRoutes", req, cb)
  }

  /**
   * 修改自定义安全服务策略。支持按方向审核、外部鉴权、送审窗口与优先级。3.9.9 起每个资源每项能力合计最多绑定 50 条策略，PII 按日志和转发分别计数。相同资源与策略重复绑定不重复占用。超过上限返回 LimitExceeded.LimitExceeded。
   */
  async ModifyAIGWCustomGuardrailPolicy(
    req: ModifyAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: ModifyAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<ModifyAIGWCustomGuardrailPolicyResponse> {
    return this.request("ModifyAIGWCustomGuardrailPolicy", req, cb)
  }

  /**
   * 查询nacos服务接口列表
   */
  async DescribeNacosServerInterfaces(
    req: DescribeNacosServerInterfacesRequest,
    cb?: (error: string, rep: DescribeNacosServerInterfacesResponse) => void
  ): Promise<DescribeNacosServerInterfacesResponse> {
    return this.request("DescribeNacosServerInterfaces", req, cb)
  }

  /**
   * 修改配置文件
   */
  async ModifyConfigFiles(
    req: ModifyConfigFilesRequest,
    cb?: (error: string, rep: ModifyConfigFilesResponse) => void
  ): Promise<ModifyConfigFilesResponse> {
    return this.request("ModifyConfigFiles", req, cb)
  }

  /**
   * 修改云原生API网关实例的节点规格信息，例如节点扩缩容或者升降配
   */
  async UpdateCloudNativeAPIGatewaySpec(
    req: UpdateCloudNativeAPIGatewaySpecRequest,
    cb?: (error: string, rep: UpdateCloudNativeAPIGatewaySpecResponse) => void
  ): Promise<UpdateCloudNativeAPIGatewaySpecResponse> {
    return this.request("UpdateCloudNativeAPIGatewaySpec", req, cb)
  }

  /**
   * 创建治理中心服务
   */
  async CreateGovernanceServices(
    req: CreateGovernanceServicesRequest,
    cb?: (error: string, rep: CreateGovernanceServicesResponse) => void
  ): Promise<CreateGovernanceServicesResponse> {
    return this.request("CreateGovernanceServices", req, cb)
  }

  /**
   * 修改治理中心服务实例
   */
  async ModifyGovernanceInstances(
    req: ModifyGovernanceInstancesRequest,
    cb?: (error: string, rep: ModifyGovernanceInstancesResponse) => void
  ): Promise<ModifyGovernanceInstancesResponse> {
    return this.request("ModifyGovernanceInstances", req, cb)
  }

  /**
   * 修改 LLM 模型服务。
   */
  async ModifyCloudNativeAPIGatewayLLMModelService(
    req: ModifyCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("ModifyCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 删除治理中心命名空间
   */
  async DeleteGovernanceNamespaces(
    req: DeleteGovernanceNamespacesRequest,
    cb?: (error: string, rep: DeleteGovernanceNamespacesResponse) => void
  ): Promise<DeleteGovernanceNamespacesResponse> {
    return this.request("DeleteGovernanceNamespaces", req, cb)
  }

  /**
   * 删除云原生网关跨域插件
   */
  async DeleteCloudNativeAPIGatewayCORS(
    req: DeleteCloudNativeAPIGatewayCORSRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayCORSResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayCORSResponse> {
    return this.request("DeleteCloudNativeAPIGatewayCORS", req, cb)
  }

  /**
   * 获取云原生网关节点列表
   */
  async DescribeCloudNativeAPIGatewayNodes(
    req: DescribeCloudNativeAPIGatewayNodesRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayNodesResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayNodesResponse> {
    return this.request("DescribeCloudNativeAPIGatewayNodes", req, cb)
  }

  /**
     * 查询密钥列表。
普通版批量新建密钥的生成来源扩展：新页面按需 IncludeCreationInfo=true，省略/false 保持原响应字段。原 GenerateType 不新增 Batch；批量记录仍为 System。
【消费者批量自动分配 API Key｜修改：可选参数、可选出参及筛选】增加可选 IncludeCreationInfo（默认 false）。仅 true 且 ResourceType=Consumer 时在原 Result.SecretKeys[] 增加 CredentialGenerateType、CreationSource、BatchId 三个非必返字段；Result.TotalCount/SecretKeys 结构不变。Filters 新增 CredentialGenerateType、CreationSource，先过滤后计数分页，与是否返回来源字段独立；保留原 GenerateType 枚举和原分页上限。
【消费者 API Key 有效期 v1.0.7】消费者私有 ApiKey 支持 ExpirationStatus=Permanent/Valid/ExpiringSoon/Expired 筛选；与其它筛选 AND，同字段多值 OR。Result.ExpiringSoonCount 统计可见、启用、未过期且 7 天内到期的 Key，应用其它筛选但忽略 ExpirationStatus 和分页；TotalCount 应用全部筛选。UseToBind=true 排除已过期 Key。新增详情同源的有效期及一次性展示提示字段。
     */
  async DescribeCloudNativeAPIGatewaySecretKeyList(
    req: DescribeCloudNativeAPIGatewaySecretKeyListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewaySecretKeyListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewaySecretKeyListResponse> {
    return this.request("DescribeCloudNativeAPIGatewaySecretKeyList", req, cb)
  }

  /**
   * 创建云原生网关限流插件(服务)
   */
  async CreateCloudNativeAPIGatewayServiceRateLimit(
    req: CreateCloudNativeAPIGatewayServiceRateLimitRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayServiceRateLimitResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayServiceRateLimitResponse> {
    return this.request("CreateCloudNativeAPIGatewayServiceRateLimit", req, cb)
  }

  /**
   * 删除治理中心服务实例
   */
  async DeleteGovernanceInstancesByHost(
    req: DeleteGovernanceInstancesByHostRequest,
    cb?: (error: string, rep: DeleteGovernanceInstancesByHostResponse) => void
  ): Promise<DeleteGovernanceInstancesByHostResponse> {
    return this.request("DeleteGovernanceInstancesByHost", req, cb)
  }

  /**
   * 查询消费者详情。
   */
  async DescribeCloudNativeAPIGatewayConsumer(
    req: DescribeCloudNativeAPIGatewayConsumerRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConsumerResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConsumerResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConsumer", req, cb)
  }

  /**
   * 为资源（模型 API / MCP Server）添加消费者组授权。
   */
  async AddCloudNativeAPIGatewayConsumerGroupAuth(
    req: AddCloudNativeAPIGatewayConsumerGroupAuthRequest,
    cb?: (error: string, rep: AddCloudNativeAPIGatewayConsumerGroupAuthResponse) => void
  ): Promise<AddCloudNativeAPIGatewayConsumerGroupAuthResponse> {
    return this.request("AddCloudNativeAPIGatewayConsumerGroupAuth", req, cb)
  }

  /**
   * 查询云原生网关分组信息
   */
  async DescribeNativeGatewayServerGroups(
    req: DescribeNativeGatewayServerGroupsRequest,
    cb?: (error: string, rep: DescribeNativeGatewayServerGroupsResponse) => void
  ): Promise<DescribeNativeGatewayServerGroupsResponse> {
    return this.request("DescribeNativeGatewayServerGroups", req, cb)
  }

  /**
   * 更新云原生网关健康检查配置
   */
  async UpdateUpstreamHealthCheckConfig(
    req: UpdateUpstreamHealthCheckConfigRequest,
    cb?: (error: string, rep: UpdateUpstreamHealthCheckConfigResponse) => void
  ): Promise<UpdateUpstreamHealthCheckConfigResponse> {
    return this.request("UpdateUpstreamHealthCheckConfig", req, cb)
  }

  /**
   * 删除消费者组（被授权资源占用时返回 CheckItems）。
   */
  async DeleteCloudNativeAPIGatewayConsumerGroup(
    req: DeleteCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("DeleteCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 查询云原生网关跨域配置
   */
  async DescribeCloudNativeAPIGatewayCORS(
    req: DescribeCloudNativeAPIGatewayCORSRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayCORSResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayCORSResponse> {
    return this.request("DescribeCloudNativeAPIGatewayCORS", req, cb)
  }
}
