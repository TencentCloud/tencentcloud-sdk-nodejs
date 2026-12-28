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
  DeployConfigGroupVersionRequest,
  DescribeSecurityAPIResourceResponse,
  TopEntryValue,
  ModifyZoneWorkModeRequest,
  Compression,
  DescribeFunctionsResponse,
  RequestFieldsForException,
  DeleteL4ProxyRulesRequest,
  DescribeOriginGroupResponse,
  ModifySecurityJSInjectionRuleRequest,
  CreateLogAnalysisDownloadTaskResponse,
  DescribeSecurityIPGroupInfoResponse,
  AdaptiveFrequencyControl,
  DescribeAvailableCustomActionsForRuleEngineRequest,
  RenewFlag,
  DescribeWebSecurityTemplatesRequest,
  SecurityAction,
  IPReputation,
  InferenceProbe,
  CreateSecurityAPIServiceRequest,
  RateLimitingRules,
  DescribeMultiPathGatewayLineRequest,
  OriginACLEntity,
  SourceIDC,
  CompressionParameters,
  DescribeConfigGroupVersionDetailResponse,
  OriginDetail,
  InferenceHardwareSpecification,
  DescribeSecurityClientAttesterResponse,
  CustomVariable,
  MultiPathGatewayOriginACLInfo,
  DescribeTimingFunctionAnalysisDataResponse,
  HeaderAction,
  ModifyEdgeKVNamespaceRequest,
  PrepaidPlanParam,
  MinimalRequestBodyTransferRate,
  ManagedRuleAction,
  AccessURLRedirectQueryString,
  BrowserImpersonationDetectionRule,
  DescribeInferenceAPITokensRequest,
  ModifyFunctionRulePriorityRequest,
  ModifyAccelerationDomainResponse,
  DeleteSecurityAPIResourceRequest,
  ShieldParameters,
  FunctionRegionSelection,
  DescribeInferenceServiceMonitorDataResponse,
  DescribeHostsSettingResponse,
  OperateInferenceServiceRequest,
  DescribeWebSecurityTemplateResponse,
  Origin,
  DescribeRulesResponse,
  TimingDataRecord,
  CreateCLSIndexResponse,
  DescribeRealtimeLogDeliveryTasksRequest,
  DescribeOriginProtectionResponse,
  TCEOCaptchaOption,
  DescribeBillingDataRequest,
  LogFormat,
  DescribeEnvironmentsRequest,
  CreateInferenceServiceRequest,
  MultiPathGateway,
  DescribeAliasDomainsRequest,
  QUICParameters,
  ManagedRuleGroupMeta,
  RateLimitConfig,
  DescribeInferenceServiceDeploymentLogsResponse,
  CreateRealtimeLogDeliveryTaskRequest,
  ModifyAccelerationDomainStatusesResponse,
  DeployRecord,
  RuleExtraParameter,
  ModifyL7AccRulePriorityRequest,
  EdgeKVListRequest,
  SlowPostConfig,
  WebSocket,
  ModifyAccelerationDomainRequest,
  EdgeKVGetRequest,
  InferenceProbeTCPSocketConfig,
  ModifyContentIdentifierResponse,
  DeleteEdgeKVNamespaceResponse,
  DeleteSecurityAPIServiceResponse,
  RuleAndConditions,
  CreateAliasDomainRequest,
  InferenceScheduledScalingAction,
  CLSTopic,
  CreatePrefetchTaskRequest,
  ModifyL4ProxyStatusRequest,
  DescribeApplicationProxiesResponse,
  VanityNameServers,
  DescribeTopL7AnalysisDataRequest,
  CreateMultiPathGatewaySecretKeyResponse,
  DescribeAccelerationDomainsResponse,
  SwitchConfig,
  IdentifyZoneResponse,
  DescribeSecurityAPIServiceRequest,
  UpstreamRequestQueryString,
  CreateLogStoreResponse,
  DeleteJustInTimeTranscodeTemplatesRequest,
  ConfigGroupFunctionRegionSelection,
  ModifyLoadBalancerResponse,
  ModifyL4ProxyResponse,
  InferenceAutoScalingConfig,
  HealthChecker,
  CreateFunctionRuleRequest,
  InferenceServiceMonitorItem,
  InferenceTCRRepositoryConfig,
  RuleBranch,
  ComponentReference,
  ConfirmOriginACLUpdateResponse,
  ModifyEdgeKVNamespaceResponse,
  DescribeAliasDomainsResponse,
  EnvInfo,
  AudioTemplateInfo,
  ModifyLoadBalancerRequest,
  PlanInfo,
  DescribeTimingL7CacheDataRequest,
  ModifySecurityAPIResourceRequest,
  IPv6Parameters,
  CreateFunctionRequest,
  PrefetchOriginLimit,
  PostMaxSizeParameters,
  S3,
  DescribeDDoSAttackEventResponse,
  DescribeTimingL7OriginPullDataResponse,
  DescribeCustomGroupsResponse,
  ForceRedirect,
  InferenceServiceMonitorRecord,
  CodeAction,
  ZoneConfigParameters,
  CreateL7AccRulesResponse,
  SiteFailoverParameters,
  CachePrefresh,
  DescribePurgeTasksRequest,
  DescribeTimingL7AnalysisDataResponse,
  ImageOptimize,
  CreateL7AccRulesRequest,
  RealtimeLogDeliveryTask,
  DeleteFunctionReplicaResponse,
  RulesProperties,
  DescribeSecurityJSInjectionRuleResponse,
  OriginACLInfo,
  OriginGroupReference,
  DeleteLoadBalancerRequest,
  CacheKeyCookie,
  ModifyLogStoreRequest,
  DescribeInferenceServicesResponse,
  ExceptUserRule,
  SecEntry,
  ModifyCustomErrorPageResponse,
  ModifySecurityAPIServiceRequest,
  CreateInferenceAPITokenResponse,
  InferenceServiceDeploymentLogInfo,
  LogStoreDeliveryInfo,
  StandardDebugParameters,
  ConfigGroupVersionInfo,
  VerifyOwnershipResponse,
  DescribeSecurityIPGroupContentResponse,
  DescribeCustomGroupResponse,
  Sv,
  Rule,
  DownloadL4LogsRequest,
  SiteFailover,
  ZoneInfo,
  EdgeKVGetResponse,
  CAPTCHAPageChallenge,
  ModifyZoneSettingRequest,
  DetectLengthLimitRule,
  IPSSLConfig,
  DescribeL4ProxyResponse,
  OriginGroupHealthStatus,
  ModifyDnsRecordsResponse,
  BillingDataFilter,
  DeleteCustomErrorPageResponse,
  DescribeTimingL7CacheDataResponse,
  DescribeDefaultCertificatesRequest,
  DescribeZonesResponse,
  DeleteMultiPathGatewayRequest,
  DeleteCustomErrorPageRequest,
  CustomField,
  RangeOriginPullParameters,
  ModifyCustomGroupResponse,
  ApplyFreeCertificateResponse,
  FloatTimingTypeValue,
  BrowserImpersonationDetectionAction,
  CacheKeyHeader,
  DeleteZoneRequest,
  DeleteFunctionResponse,
  BotManagedRule,
  CurrentOriginACL,
  DescribeIPGroupReferencesResponse,
  CreateEdgeKVNamespaceRequest,
  SecurityConfig,
  CreateSecurityIPGroupRequest,
  CheckResourceRequest,
  ModifyPlanRequest,
  DescribeOriginACLResponse,
  SharedCNAMEInfo,
  DefaultDenySecurityActionParameters,
  DescribePrefetchTasksRequest,
  ModifyL4ProxyRulesRequest,
  DescribeRulesSettingRequest,
  EntityStatus,
  StatisticsRecord,
  SmartRoutingParameters,
  DisableOriginACLResponse,
  CreateFunctionRuleResponse,
  CreateMultiPathGatewaySecretKeyRequest,
  DeleteCustomGroupResponse,
  DescribeMultiPathGatewayRequest,
  PrivateParameter,
  CacheKeyConfigParameters,
  MaxNewSessionTriggerConfig,
  CreateOriginGroupRequest,
  ModifyDDoSProtectionRequest,
  DescribeDDoSProtectionResponse,
  CreateSecurityIPGroupResponse,
  CreateSharedCNAMEResponse,
  StatusCodeCacheParam,
  DeleteMultiPathGatewayResponse,
  DescribeAvailablePlansResponse,
  RateLimitTemplate,
  ConfigGroupWorkModeInfo,
  ContentCompressionParameters,
  AccelerationDomainCertificate,
  DescribeFunctionComponentBindingsResponse,
  DescribeSecurityTemplateBindingsRequest,
  DescribeInferenceAPITokensResponse,
  AlgDetectResult,
  EdgeKVListResponse,
  ModifySharedCNAMERequest,
  DefaultServerCertInfo,
  RuleEngineItem,
  ModifySecurityAPIServiceResponse,
  DescribeInferenceServiceInstancesRequest,
  OCSPStaplingParameters,
  CreateL4ProxyRulesRequest,
  DescribeDDoSAttackTopDataResponse,
  SubRule,
  ModifyPrefetchOriginLimitResponse,
  DescribeCustomGroupRequest,
  LoadBalancer,
  OperateInferenceDomainRequest,
  CustomExpressionField,
  DescribeFunctionReplicasResponse,
  CreateSecurityAPIServiceResponse,
  HostName,
  DeleteRulesRequest,
  ExceptUserRuleCondition,
  DeleteWebSecurityTemplateResponse,
  ModifyL7AccRuleRequest,
  MaxAge,
  DescribeCustomErrorPagesResponse,
  DeleteApplicationProxyResponse,
  AlgDetectRule,
  ModifyOriginACLRequest,
  DescribeSecurityAPIResourceRequest,
  OriginACLFamilyInfo,
  DiffIPWhitelist,
  DeleteSecurityIPGroupResponse,
  ModifyRuleRequest,
  DescribeSharedCNAMEResponse,
  RenewPlanRequest,
  DescribePrefetchTasksResponse,
  InferenceResourceConfig,
  ManagedRuleDetail,
  NextOriginACL,
  DescribeMultiPathGatewayRegionsRequest,
  DescribeZoneSettingRequest,
  AdvancedOriginRoutingParameters,
  ModifyL4ProxyStatusResponse,
  FileVerification,
  ModifyWebSecurityTemplateResponse,
  ModifySecurityPolicyRequest,
  CreateFunctionReplicaRequest,
  ModifySharedCNAMEResponse,
  DeleteL7AccRulesRequest,
  SmartRouting,
  CreateApplicationProxyResponse,
  BotUserRule,
  Task,
  CreateZoneRequest,
  CreateInferenceAPITokenRequest,
  LogStoreDataSource,
  DescribeSecurityIPGroupRequest,
  ZoneConfig,
  DescribeTimingL7OriginPullDataRequest,
  ModifyContentIdentifierRequest,
  CustomizedHeader,
  ModifyDDoSProtectionResponse,
  DescribeFunctionsRequest,
  DescribeLogAnalysisStatisticsResponse,
  ModifyDnsRecordsStatusRequest,
  ManagedRuleAutoUpdate,
  CustomRule,
  BotExtendAction,
  CustomAction,
  CreatePurgeTaskResponse,
  DeleteApplicationProxyRuleResponse,
  DescribeTopFunctionAnalysisDataRequest,
  URLPath,
  DeleteFunctionRulesResponse,
  ExceptionRules,
  ExceptConfig,
  RedirectActionParameters,
  DeleteOriginGroupRequest,
  DescribeDDoSProtectionRequest,
  AclCondition,
  DescribeJustInTimeTranscodeTemplatesResponse,
  Identification,
  RequestBodyTransferTimeout,
  L7OfflineLog,
  ModifyRuleResponse,
  ApplicationProxyRule,
  UpstreamCertInfo,
  Zone,
  HTTPUpstreamTimeoutParameters,
  DescribeCustomGroupReferencesRequest,
  DescribeRulesSettingResponse,
  BindSecurityTemplateToEntityResponse,
  BasicBotSettings,
  ModifyL4ProxyRulesResponse,
  DDoSAttackEvent,
  ClientIpHeader,
  DummyParseZoneFullConfigRequest,
  DescribeConfigGroupVersionDetailRequest,
  ModifyPlanResponse,
  DescribeAvailableOriginACLFamilyResponse,
  CnameStatus,
  DescribeLogAnalysisDownloadTasksResponse,
  WafConfig,
  BandwidthAbuseDefense,
  ServerCertInfo,
  DescribeZonesRequest,
  DescribeZoneConfigImportResultResponse,
  ModifyInferenceServiceRequest,
  ModifyFunctionComponentBindingsResponse,
  BindSharedCNAMEResponse,
  DeleteSharedCNAMERequest,
  CustomRules,
  ModifyRealtimeLogDeliveryTaskRequest,
  VideoTemplateInfo,
  TopDataRecord,
  HandleFunctionRuntimeEnvironmentResponse,
  DestroyPlanRequest,
  BlockIPActionParameters,
  CreatePlanRequest,
  DetectLengthLimitConfig,
  DescribeFunctionRuntimeEnvironmentRequest,
  IPGroup,
  CustomActionParameter,
  DescribeDnsRecordsRequest,
  CreatePrefetchTaskResponse,
  CreateSecurityJSInjectionRuleRequest,
  DescribeMultiPathGatewaysResponse,
  MaxAgeParameters,
  ModifyApplicationProxyRuleResponse,
  DeleteFunctionReplicaRequest,
  LogAnalysisDownloadTask,
  DDoS,
  ModifyL7AccRulePriorityResponse,
  DescribeZoneCustomVariablesResponse,
  APIService,
  CreateConfigGroupVersionResponse,
  ConfirmOriginACLUpdateRequest,
  CreateJustInTimeTranscodeTemplateResponse,
  DownloadL7LogsRequest,
  DNSPodDetail,
  RuleCodeActionParams,
  DescribeSecurityClientAttesterRequest,
  DescribeLogAnalysisDetailRequest,
  WebSocketParameters,
  RuleItem,
  SlowRateConfig,
  Cache,
  CustomTime,
  CreateInferenceServiceResponse,
  FunctionWeightedSelection,
  DetailHost,
  DescribeInferenceHardwareSpecificationsResponse,
  InferenceServiceConfig,
  TopEntry,
  JSInjectionRule,
  DescribeConfigGroupVersionsResponse,
  FunctionEnvironmentVariable,
  DeleteRealtimeLogDeliveryTaskResponse,
  RuleCondition,
  DescribeOverviewL7DataResponse,
  DescribeSecurityPolicyRequest,
  OriginGroup,
  DescribeTimingFunctionAnalysisDataRequest,
  DescribeEnvironmentsResponse,
  CacheParameters,
  OriginAuthenticationRequestProperties,
  ModifyRealtimeLogDeliveryTaskResponse,
  RateLimitUserRule,
  DescribeInferenceServiceDeploymentRecordsResponse,
  DescribeOriginACLRequest,
  CreatePlanForZoneRequest,
  DeviceProfile,
  ConfirmMultiPathGatewayOriginACLResponse,
  CreateJustInTimeTranscodeTemplateRequest,
  FunctionReplica,
  TimingDataItem,
  DescribeZoneCustomVariablesRequest,
  InferenceProbeGRPCConfig,
  ModifyFunctionRuleResponse,
  ModifyFunctionReplicaResponse,
  DescribeL7AccRulesRequest,
  ConfigGroupRuleEngineItem,
  DescribeFunctionRulesResponse,
  CacheKey,
  DownloadL4LogsResponse,
  DescribeMultiPathGatewayOriginACLResponse,
  BindSharedCNAMERequest,
  CreateCustomGroupResponse,
  IpTableConfig,
  ModifyApplicationProxyStatusRequest,
  DeleteOriginGroupResponse,
  ModifyOriginParameters,
  DescribeMultiPathGatewayRegionsResponse,
  HostCertInfo,
  DeleteEdgeKVNamespaceRequest,
  DescribeL4ProxyRequest,
  DescribeIdentificationsRequest,
  ModifyHostsCertificateResponse,
  DescribeSecurityAPIServiceResponse,
  InferenceProbeHTTPGetConfig,
  CreateAccelerationDomainRequest,
  BotRatings,
  ReferenceHolder,
  NormalAction,
  DenyActionParameters,
  TopDetailData,
  KVNamespace,
  DescribeZoneSettingResponse,
  CreateMultiPathGatewayResponse,
  DeleteJustInTimeTranscodeTemplatesResponse,
  SecurityHeadersToOrigin,
  DeleteRulesResponse,
  ModifyDnsRecordsRequest,
  DescribeLogAnalysisDetailResponse,
  CacheConfig,
  ClientAttestationRules,
  DescribeL7AccSettingRequest,
  DescribeEdgeKVNamespacesResponse,
  UpgradePlanResponse,
  AclConfig,
  IntelligenceRuleItem,
  JITVideoProcess,
  OfflineCache,
  IntelligenceRule,
  CreateLoadBalancerResponse,
  CreateConfigGroupVersionRequest,
  AclUserRule,
  DescribeLoadBalancerListRequest,
  IPExpireInfo,
  DescribeFunctionComponentBindingsRequest,
  AccessURLRedirectParameters,
  CacheConfigParameters,
  InferenceServiceDeploymentRecord,
  FunctionComponentBinding,
  DeleteCustomGroupRequest,
  CacheKeyParameters,
  ModifyFunctionResponse,
  ModifyMultiPathGatewayRequest,
  CustomGroupItem,
  CreateL4ProxyRulesResponse,
  DescribeOriginGroupRequest,
  KnownBotCategories,
  CreateSecurityClientAttesterRequest,
  DescribeIPRegionRequest,
  BindDomainInfo,
  TimingTypeValue,
  CreatePlanForZoneResponse,
  ClientAttester,
  ModifyL4ProxyRulesStatusResponse,
  CreateFunctionReplicaResponse,
  CheckCnameStatusResponse,
  ImportZoneConfigResponse,
  ModifyWebSecurityTemplateRequest,
  InferenceServiceInstance,
  DescribeWebSecurityTemplateRequest,
  ClientAttestationRule,
  CustomEndpoint,
  WebSecurityTemplates,
  AccountProtectionSettings,
  ModifyCustomErrorPageRequest,
  ModifyOriginACLResponse,
  VerifyOwnershipRequest,
  InferenceContainerConfigForModify,
  ResponseSpeedLimitParameters,
  ModifyMultiPathGatewayResponse,
  BotManagement,
  DeleteL4ProxyRequest,
  DeleteApplicationProxyRequest,
  ConfigGroupFunctionWeightedSelection,
  AccelerateMainlandParameters,
  ModifyZoneStatusRequest,
  UpstreamURLRewriteParameters,
  FailReason,
  ConfigGroupFunctionTrigger,
  ModifyHostsCertificateRequest,
  DescribeLogStoresRequest,
  ModifyOriginGroupResponse,
  DeleteAccelerationDomainsRequest,
  DescribeLogStoresResponse,
  RenewPlanResponse,
  CustomErrorPage,
  DescribeDeployHistoryRequest,
  Header,
  CreateMultiPathGatewayLineResponse,
  BillingData,
  ModifySecurityPolicyResponse,
  DescribePlansRequest,
  CreateSecurityJSInjectionRuleResponse,
  ModifyOriginGroupRequest,
  RefreshMultiPathGatewaySecretKeyResponse,
  DeleteZoneResponse,
  CreateRuleResponse,
  ModifyL7AccSettingResponse,
  InferenceScheduledScalingEffectiveRange,
  DescribeInferenceDomainsResponse,
  DeleteSecurityJSInjectionRuleResponse,
  ReturnCustomPageActionParameters,
  DescribeSecurityIPGroupContentRequest,
  BindZoneToPlanResponse,
  DeleteWebSecurityTemplateRequest,
  DescribeL7AccSettingResponse,
  UpstreamHTTP2Parameters,
  ModifyAliasDomainRequest,
  LogStore,
  OriginInfo,
  CreateDnsRecordRequest,
  ModifyCustomGroupRequest,
  BrowserImpersonationDetection,
  ModifyApplicationProxyRequest,
  DomainDDoSProtection,
  ModifyAliasDomainStatusRequest,
  DeleteFunctionRequest,
  BindSharedCNAMEMap,
  DeleteRealtimeLogDeliveryTaskRequest,
  RulesSettingAction,
  ForceRedirectHTTPSParameters,
  MutualTLS,
  ClientBehaviorDetection,
  DescribeLogAnalysisDownloadTasksRequest,
  ModifyApplicationProxyRuleRequest,
  InferenceManualInstanceConfig,
  CreateFunctionResponse,
  DescribeLoadBalancerListResponse,
  AlgDetectJS,
  SubRuleItem,
  DescribeL7AccRulesResponse,
  DeleteSecurityIPGroupRequest,
  OriginHealthStatus,
  CustomVariableOperationRuleBranch,
  Grpc,
  CreateAliasDomainResponse,
  CreateCustomGroupRequest,
  ClientIpCountry,
  DeleteSecurityClientAttesterRequest,
  DeleteApplicationProxyRuleRequest,
  HostsCertificate,
  ModifyL7AccRuleResponse,
  CustomVariableOperationRuleAction,
  FileAscriptionInfo,
  CreateRealtimeLogDeliveryTaskResponse,
  FloatTimingDataItem,
  DescribeTopL7CacheDataResponse,
  DescribeFunctionRuntimeEnvironmentResponse,
  DescribeInferenceServiceDeploymentLogsRequest,
  GrpcParameters,
  SetParameters,
  BotManagementCustomRules,
  MultiPathGatewayNextOriginACL,
  RuleChoicePropertiesItem,
  WafRule,
  DescribeSecurityTemplateBindingsResponse,
  SetContentIdentifierParameters,
  ModifyAliasDomainStatusResponse,
  CustomVariableOperationSubRule,
  DeleteFunctionRulesRequest,
  CreateInferenceDomainRequest,
  NoCache,
  DescribeLogAnalysisStatisticsRequest,
  ModifyFunctionRequest,
  ManagedRuleGroup,
  DummyParseZoneFullConfigResponse,
  BotSessionValidation,
  SecurityPolicy,
  AscriptionInfo,
  DescribeInferenceServiceDeploymentRecordsRequest,
  ModifySecurityClientAttesterResponse,
  CheckFreeCertificateVerificationResponse,
  FirstPartConfig,
  Waf,
  CreateApplicationProxyRuleRequest,
  JustInTimeTranscodeTemplate,
  ModifyInferenceServiceResponse,
  DDosProtectionConfig,
  CreateWebSecurityTemplateRequest,
  CreateL4ProxyRequest,
  InferenceEnvironmentVariable,
  CreatePlanResponse,
  DescribeApplicationProxiesRequest,
  DescribeContentQuotaRequest,
  MultiPathGatewayLine,
  AllowActionParameters,
  LogItem,
  InferenceResourceConfigForModify,
  Hsts,
  OwnershipVerification,
  CreateRuleRequest,
  DescribeCustomGroupReferencesResponse,
  DescribeSecurityPolicyResponse,
  Plan,
  DescribeInferenceServiceMonitorDataRequest,
  CreateApplicationProxyRuleResponse,
  OriginRecord,
  RateLimitingRule,
  CertificateInfo,
  CreateApplicationProxyRequest,
  ConfirmMultiPathGatewayOriginACLRequest,
  CC,
  HandleFunctionRuntimeEnvironmentRequest,
  ModifyL4ProxyRulesStatusRequest,
  DescribeCustomErrorPagesRequest,
  GatewayRegion,
  CachePrefreshParameters,
  RuleEngineCustomAction,
  Action,
  DescribeTimingL7AnalysisDataRequest,
  UpstreamFollowRedirectParameters,
  DeleteSecurityAPIServiceRequest,
  ApplicationProxy,
  ModifyApplicationProxyResponse,
  ModifySecurityIPGroupResponse,
  SecurityType,
  DeleteLogStoreResponse,
  ZoneSetting,
  ModifyL4ProxyRequest,
  DescribeSecurityJSInjectionRuleRequest,
  DropPageConfig,
  DescribeSecurityIPGroupInfoRequest,
  ExceptUserRuleScope,
  InferenceHealthCheckConfig,
  CreateLogAnalysisDownloadTaskRequest,
  PartialModule,
  DescribeZoneConfigImportResultRequest,
  ModifyApplicationProxyRuleStatusRequest,
  AccelerateType,
  DeliveryCondition,
  InferenceAPIToken,
  ExceptionRule,
  FollowOrigin,
  OperateInferenceDomainResponse,
  EdgeKVDeleteRequest,
  DescribeMultiPathGatewayResponse,
  IPRegionInfo,
  CustomGroupReference,
  DeleteLogStoreRequest,
  DestroyPlanResponse,
  DescribeInferenceServiceInstancesResponse,
  CreateSecurityAPIResourceRequest,
  TLSConfigParameters,
  QueryCondition,
  RuleRewriteActionParams,
  DescribeL4ProxyRulesResponse,
  ClientIPHeaderParameters,
  L4OfflineLog,
  ModifyAliasDomainResponse,
  DeleteDnsRecordsRequest,
  DescribeAvailableCustomActionsForRuleEngineResponse,
  OfflineCacheParameters,
  CustomActionParameters,
  DeleteAliasDomainRequest,
  DeleteAccelerationDomainsResponse,
  DescribeTopL7AnalysisDataResponse,
  DescribeInferenceDomainsRequest,
  DeleteMultiPathGatewayLineRequest,
  Resource,
  DDoSProtection,
  ModifyResponseHeaderParameters,
  DescribeOriginProtectionRequest,
  DeleteContentIdentifierResponse,
  DescribeHostsSettingRequest,
  CreateLogStoreRequest,
  DescribeDDoSAttackEventRequest,
  ModifyLogStoreResponse,
  ModifySecurityIPGroupRequest,
  DescribeFunctionReplicasRequest,
  ZoneFullConfig,
  IdentifyZoneRequest,
  ModifyZoneCustomVariablesResponse,
  VaryParameters,
  L4Proxy,
  AWSS3,
  SkipCondition,
  CreateSharedCNAMERequest,
  UpstreamHttp2,
  EnableOriginACLResponse,
  DeleteAliasDomainResponse,
  ComplianceRestriction,
  DeleteSecurityJSInjectionRuleRequest,
  BotConfig,
  DescribeTopFunctionAnalysisDataResponse,
  WebSecurity,
  NSDetail,
  EnableOriginACLRequest,
  CreateEdgeKVNamespaceResponse,
  ModifyZoneResponse,
  DeleteMultiPathGatewayLineResponse,
  ClientFiltering,
  DescribePrefetchOriginLimitRequest,
  DescribeTopL7CacheDataRequest,
  InferenceHardwareConfig,
  SessionRateControl,
  CreateLoadBalancerRequest,
  Https,
  DescribeOriginGroupHealthStatusRequest,
  DescribeContentIdentifiersRequest,
  ExportZoneConfigRequest,
  OriginGroupHealthStatusDetail,
  L4ProxyRule,
  NetworkErrorLoggingParameters,
  CacheKeyQueryString,
  ModifyMultiPathGatewayLineRequest,
  AdvancedFilter,
  DescribeDDoSAttackDataResponse,
  TemplateConfig,
  BotManagementActionOverrides,
  ErrorPageReference,
  DescribeIdentificationsResponse,
  BotManagementCustomRule,
  DeleteL4ProxyResponse,
  ModifyApplicationProxyRuleStatusResponse,
  DisableOriginACLRequest,
  TCCaptchaOption,
  ClientIPCountryParameters,
  DescribeInferenceServicesRequest,
  HostPolicy,
  IncreasePlanQuotaResponse,
  DescribeIPRegionResponse,
  DescribeAvailablePlansRequest,
  CustomVariableOperation,
  ModifyMultiPathGatewayStatusResponse,
  IPReputationGroup,
  EdgeKVDeleteResponse,
  DnsVerification,
  AlgDetectSession,
  ModifyZoneStatusResponse,
  DeleteContentIdentifierRequest,
  CreateInferenceDomainResponse,
  RefreshMultiPathGatewaySecretKeyRequest,
  CreateContentIdentifierRequest,
  OriginProtectionInfo,
  DeleteInferenceAPITokenRequest,
  ModifyPrefetchOriginLimitRequest,
  ModifyDnsRecordsStatusResponse,
  ModifySecurityJSInjectionRuleResponse,
  AliasDomain,
  ImportZoneConfigRequest,
  IpTableRule,
  DescribeDnsRecordsResponse,
  UserRiskProfile,
  ModifyFunctionRuleRequest,
  DescribeSecurityIPGroupResponse,
  IncreasePlanQuotaRequest,
  FunctionRule,
  UpstreamRequestCookie,
  NetworkErrorLogging,
  KeyValuePair,
  DescribeDDoSAttackTopDataRequest,
  Quic,
  DescribeDDoSAttackDataRequest,
  SlowAttackDefense,
  CreateCLSIndexRequest,
  DescribeRulesRequest,
  DescribeContentQuotaResponse,
  ModifyZoneSettingResponse,
  DownloadL7LogsResponse,
  AccelerationDomain,
  ContentIdentifier,
  CreateCustomizeErrorPageResponse,
  DescribeMultiPathGatewayOriginACLRequest,
  Ipv6,
  ApplyFreeCertificateRequest,
  StatusCodeCacheParameters,
  RewriteAction,
  TemplateScope,
  AICrawlerDetection,
  ErrorPage,
  APIResource,
  SecEntryValue,
  HTTP2Parameters,
  InferenceAffinityConfig,
  DescribeOverviewL7DataRequest,
  CreateMultiPathGatewayRequest,
  RuleNormalActionParams,
  DeleteSharedCNAMEResponse,
  ModifyMultiPathGatewaySecretKeyResponse,
  DescribeMultiPathGatewaySecretKeyRequest,
  DDoSBlockData,
  IPSSLSetting,
  ModifyFunctionComponentBindingsRequest,
  ModifyZoneCustomVariablesRequest,
  DescribeIPGroupReferencesRequest,
  DescribeAvailableOriginACLFamilyRequest,
  ModifyFunctionReplicaRequest,
  DescribeMultiPathGatewaysRequest,
  BotPortraitRule,
  DeleteL4ProxyRulesResponse,
  ModifyMultiPathGatewaySecretKeyRequest,
  L4ProxyRemoteAuth,
  DnsRecord,
  InferenceContainerConfig,
  OriginPrivateParameters,
  RuleEngineCustomActionParameterSchema,
  ModifyZoneWorkModeResponse,
  HSTSParameters,
  Tag,
  DeleteSecurityAPIResourceResponse,
  BindZoneToPlanRequest,
  DescribeCustomGroupsRequest,
  BotManagementLite,
  IPWhitelist,
  DescribeSharedCNAMERequest,
  AccessURLRedirectPort,
  ModifyZoneRequest,
  ModifyL7AccSettingRequest,
  ModifyFunctionRulePriorityResponse,
  CreateCustomizeErrorPageRequest,
  InferenceScheduledScalingPolicy,
  DescribeRealtimeLogDeliveryTasksResponse,
  ModifyApplicationProxyStatusResponse,
  DescribeInferenceHardwareSpecificationsRequest,
  DescribeMultiPathGatewayLineResponse,
  SessionIdAffinityConfig,
  OriginGroupInLoadBalancer,
  FunctionRuleCondition,
  HTTPResponseParameters,
  DescribeEdgeKVNamespacesRequest,
  UpstreamRequestParameters,
  ModifyMultiPathGatewayStatusRequest,
  DeleteSecurityClientAttesterResponse,
  TCRCEOption,
  ErrorPageParameters,
  NsVerification,
  AccelerateMainland,
  InferenceDomain,
  ChallengeActionParameters,
  SecurityPolicyTemplateInfo,
  StandardDebug,
  RateLimitTemplateDetail,
  AuthenticationParameters,
  BindSecurityTemplateToEntityRequest,
  RuleEngineSubRule,
  InferenceHardwareConfigForModify,
  ExportZoneConfigResponse,
  PostMaxSize,
  DescribeBillingDataResponse,
  Filter,
  CreateAccelerationDomainResponse,
  ModifyAccelerationDomainStatusesRequest,
  CreateZoneResponse,
  CreateL4ProxyResponse,
  CustomGroup,
  EdgeKVPutRequest,
  EdgeKVPutResponse,
  DeleteLoadBalancerResponse,
  DeleteL7AccRulesResponse,
  DescribeOriginGroupHealthStatusResponse,
  DescribeContentIdentifiersResponse,
  CacheConfigCustomTime,
  ManagedRules,
  SecurityTemplateBinding,
  DescribeMultiPathGatewaySecretKeyResponse,
  CreateSecurityAPIResourceResponse,
  OriginPullProtocolParameters,
  CacheTag,
  CreateSecurityClientAttesterResponse,
  SecurityWeightedAction,
  ModifyMultiPathGatewayLineResponse,
  DescribeDefaultCertificatesResponse,
  SemanticAnalysisRules,
  CreateOriginGroupResponse,
  CreateMultiPathGatewayLineRequest,
  IPGroupReference,
  ZoneCustomVariables,
  CreateContentIdentifierResponse,
  HostHeaderParameters,
  DescribeConfigGroupVersionsRequest,
  MultiPathGatewayCurrentOriginACL,
  OperateInferenceServiceResponse,
  DescribeL4ProxyRulesRequest,
  AiRule,
  Function,
  DropPageDetail,
  DescribeWebSecurityTemplatesResponse,
  KVNamespaceParameters,
  DescribePrefetchOriginLimitResponse,
  Quota,
  CheckCnameStatusRequest,
  CheckFreeCertificateVerificationRequest,
  DetectLengthLimitCondition,
  CheckResourceResponse,
  InferenceService,
  DeleteInferenceAPITokenResponse,
  ModifySecurityAPIResourceResponse,
  DescribePlansResponse,
  UpgradePlanRequest,
  CreatePurgeTaskRequest,
  DeleteDnsRecordsResponse,
  ModifyRequestHeaderParameters,
  InferenceScalingPolicy,
  CreateWebSecurityTemplateResponse,
  BotIntelligence,
  OriginCertificateVerify,
  SearchEngineBots,
  DescribePurgeTasksResponse,
  HttpDDoSProtection,
  CheckRegionHealthStatus,
  FrequentScanningProtection,
  DescribeFunctionRulesRequest,
  DeployConfigGroupVersionResponse,
  Addresses,
  RateLimitIntelligence,
  DescribeDeployHistoryResponse,
  DescribeJustInTimeTranscodeTemplatesRequest,
  QueryString,
  ModifySecurityClientAttesterRequest,
  DescribeAccelerationDomainsRequest,
  CreateDnsRecordResponse,
  DescribeTimingL4DataRequest,
  URLNormalizationParameters,
  DescribeTimingL4DataResponse,
  CNAMEDetail,
  OriginAuthenticationParameters,
  RuleEngineAction,
  VanityNameServersIps,
} from "./teo_models"

/**
 * teo client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("teo.tencentcloudapi.com", "2022-09-01", clientConfig)
  }

  /**
     * 当您需要停止 Edgeone 套餐的计费，可以通过该接口销毁计费套餐。
> 销毁计费套餐需要满足以下条件：
    1.套餐已过期（企业版套餐除外）；
    2.套餐下所有站点均已关闭或删除。

> 站点状态可以通过 [查询站点列表](https://cloud.tencent.com/document/product/1552/80713) 接口进行查询
停用站点可以通过 [切换站点状态](https://cloud.tencent.com/document/product/1552/80707) 接口将站点切换至关闭状态
删除站点可以通过 [删除站点](https://cloud.tencent.com/document/product/1552/80717) 接口将站点删除
     */
  async DestroyPlan(
    req: DestroyPlanRequest,
    cb?: (error: string, rep: DestroyPlanResponse) => void
  ): Promise<DestroyPlanResponse> {
    return this.request("DestroyPlan", req, cb)
  }

  /**
   * 在创建完站点后，并且站点为 NS 模式接入时，您可以通过本接口创建 DNS 记录。
   */
  async CreateDnsRecord(
    req: CreateDnsRecordRequest,
    cb?: (error: string, rep: CreateDnsRecordResponse) => void
  ): Promise<CreateDnsRecordResponse> {
    return this.request("CreateDnsRecord", req, cb)
  }

  /**
     * 导出站点配置接口，本接口支持用户根据需要的配置项进行配置导出，导出的配置用于导入站点配置接口（[ImportZoneConfig](https://cloud.tencent.com/document/product/1552/113229)）进行配置导入。

导出的配置内容根据配置文件大小采用以下两种返回方式：
- 不超过 10 MB：同时返回 Content（导出的配置内容）和 ContentDownloadUrl（配置文件下载链接）参数，您可以通过任一参数获取导出的配置内容。
- 超过 10 MB：仅返回 ContentDownloadUrl 参数，Content 为空。您可以通过 ContentDownloadUrl 返回的下载链接获取配置文件，具体下载方式请参考出参 ContentDownloadUrl 的参数描述。
     */
  async ExportZoneConfig(
    req: ExportZoneConfigRequest,
    cb?: (error: string, rep: ExportZoneConfigResponse) => void
  ): Promise<ExportZoneConfigResponse> {
    return this.request("ExportZoneConfig", req, cb)
  }

  /**
   * 批量查询内容标识符，可以根据 ID、描述、状态或者标签过滤。按照状态查询被删除的内容标识符仅保留三个月。该功能仅白名单开放。
   */
  async DescribeContentIdentifiers(
    req: DescribeContentIdentifiersRequest,
    cb?: (error: string, rep: DescribeContentIdentifiersResponse) => void
  ): Promise<DescribeContentIdentifiersResponse> {
    return this.request("DescribeContentIdentifiers", req, cb)
  }

  /**
   * 删除边缘函数，删除后函数无法恢复，关联的触发规则，环境变量和副本会一并删除。
   */
  async DeleteFunction(
    req: DeleteFunctionRequest,
    cb?: (error: string, rep: DeleteFunctionResponse) => void
  ): Promise<DeleteFunctionResponse> {
    return this.request("DeleteFunction", req, cb)
  }

  /**
     * 当源站资源更新，但节点缓存 TTL 未过期时，用户仍会访问到旧的资源，此时可以通过该接口实现节点资源更新。触发更新的方法有以下两种：<li>直接删除：不做任何校验，直接删除节点缓存，用户请求时触发回源拉取；</li><li>标记过期：将节点资源置为过期，用户请求时触发回源校验，即发送带有 If-None-Match 和 If-Modified-Since 头部的 HTTP 条件请求。若源站响应 200，则节点会回源拉取新的资源并更新缓存；若源站响应 304，则节点不会更新缓存；</li>

清除缓存任务详情请查看[清除缓存](https://cloud.tencent.com/document/product/1552/70759)。
     */
  async CreatePurgeTask(
    req: CreatePurgeTaskRequest,
    cb?: (error: string, rep: CreatePurgeTaskResponse) => void
  ): Promise<CreatePurgeTaskResponse> {
    return this.request("CreatePurgeTask", req, cb)
  }

  /**
   * 获取站点的独立 DDoS 防护信息。
   */
  async DescribeDDoSProtection(
    req: DescribeDDoSProtectionRequest,
    cb?: (error: string, rep: DescribeDDoSProtectionResponse) => void
  ): Promise<DescribeDDoSProtectionResponse> {
    return this.request("DescribeDDoSProtection", req, cb)
  }

  /**
   * 通过本接口查询用户创建的多通道安全加速网关（云上网关）的可用地域列表。
   */
  async DescribeMultiPathGatewayRegions(
    req: DescribeMultiPathGatewayRegionsRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewayRegionsResponse) => void
  ): Promise<DescribeMultiPathGatewayRegionsResponse> {
    return this.request("DescribeMultiPathGatewayRegions", req, cb)
  }

  /**
   * 本接口用于查询七层缓存分析时序类流量数据。此接口待废弃，请使用 <a href="https://cloud.tencent.com/document/product/1552/80648">DescribeTimingL7AnalysisData</a> 接口。
   */
  async DescribeTimingL7CacheData(
    req: DescribeTimingL7CacheDataRequest,
    cb?: (error: string, rep: DescribeTimingL7CacheDataResponse) => void
  ): Promise<DescribeTimingL7CacheDataResponse> {
    return this.request("DescribeTimingL7CacheData", req, cb)
  }

  /**
   * 为未购买套餐的站点购买套餐
   */
  async CreatePlanForZone(
    req: CreatePlanForZoneRequest,
    cb?: (error: string, rep: CreatePlanForZoneResponse) => void
  ): Promise<CreatePlanForZoneResponse> {
    return this.request("CreatePlanForZone", req, cb)
  }

  /**
   * 查询内容管理接口配额
   */
  async DescribeContentQuota(
    req: DescribeContentQuotaRequest,
    cb?: (error: string, rep: DescribeContentQuotaResponse) => void
  ): Promise<DescribeContentQuotaResponse> {
    return this.request("DescribeContentQuota", req, cb)
  }

  /**
   * 创建安全策略配置模板
   */
  async CreateWebSecurityTemplate(
    req: CreateWebSecurityTemplateRequest,
    cb?: (error: string, rep: CreateWebSecurityTemplateResponse) => void
  ): Promise<CreateWebSecurityTemplateResponse> {
    return this.request("CreateWebSecurityTemplate", req, cb)
  }

  /**
   * 通过本接口查询实时日志投递任务列表。
   */
  async DescribeRealtimeLogDeliveryTasks(
    req: DescribeRealtimeLogDeliveryTasksRequest,
    cb?: (error: string, rep: DescribeRealtimeLogDeliveryTasksResponse) => void
  ): Promise<DescribeRealtimeLogDeliveryTasksResponse> {
    return this.request("DescribeRealtimeLogDeliveryTasks", req, cb)
  }

  /**
   * 修改站点信息。
   */
  async ModifyZone(
    req: ModifyZoneRequest,
    cb?: (error: string, rep: ModifyZoneResponse) => void
  ): Promise<ModifyZoneResponse> {
    return this.request("ModifyZone", req, cb)
  }

  /**
   * 修改边缘函数，支持修改函数的内容及描述信息，修改且重新部署后，函数立刻生效。
   */
  async ModifyFunction(
    req: ModifyFunctionRequest,
    cb?: (error: string, rep: ModifyFunctionResponse) => void
  ): Promise<ModifyFunctionResponse> {
    return this.request("ModifyFunction", req, cb)
  }

  /**
   * 查询安全策略配置模板详情
   */
  async DescribeWebSecurityTemplate(
    req: DescribeWebSecurityTemplateRequest,
    cb?: (error: string, rep: DescribeWebSecurityTemplateResponse) => void
  ): Promise<DescribeWebSecurityTemplateResponse> {
    return this.request("DescribeWebSecurityTemplate", req, cb)
  }

  /**
   * 查询推理服务部署历史列表，返回每次部署的操作类型、状态、耗时、配置快照和是否为当前生效配置，支持分页和排序。
   */
  async DescribeInferenceServiceDeploymentRecords(
    req: DescribeInferenceServiceDeploymentRecordsRequest,
    cb?: (error: string, rep: DescribeInferenceServiceDeploymentRecordsResponse) => void
  ): Promise<DescribeInferenceServiceDeploymentRecordsResponse> {
    return this.request("DescribeInferenceServiceDeploymentRecords", req, cb)
  }

  /**
   * 创建边缘函数的触发规则。支持通过自定义过滤条件来决定是否需要执行函数，当需要执行函数时，提供了多种选择目标函数的方式，包括：直接指定，基于客户端归属地区选择和基于权重选择。
   */
  async CreateFunctionRule(
    req: CreateFunctionRuleRequest,
    cb?: (error: string, rep: CreateFunctionRuleResponse) => void
  ): Promise<CreateFunctionRuleResponse> {
    return this.request("CreateFunctionRule", req, cb)
  }

  /**
   * 删除边缘函数触发规则。
   */
  async DeleteFunctionRules(
    req: DeleteFunctionRulesRequest,
    cb?: (error: string, rep: DeleteFunctionRulesResponse) => void
  ): Promise<DeleteFunctionRulesResponse> {
    return this.request("DeleteFunctionRules", req, cb)
  }

  /**
   * 用于启用/停用四层代理转发规则状态，支持单条或者批量操作。
   */
  async ModifyL4ProxyRulesStatus(
    req: ModifyL4ProxyRulesStatusRequest,
    cb?: (error: string, rep: ModifyL4ProxyRulesStatusResponse) => void
  ): Promise<ModifyL4ProxyRulesStatusResponse> {
    return this.request("ModifyL4ProxyRulesStatus", req, cb)
  }

  /**
   * 用于验证站点所有权。
   */
  async IdentifyZone(
    req: IdentifyZoneRequest,
    cb?: (error: string, rep: IdentifyZoneResponse) => void
  ): Promise<IdentifyZoneResponse> {
    return this.request("IdentifyZone", req, cb)
  }

  /**
     * 查询默认证书列表
<p style="color: red;">注意：该旧版接口已停止更新迭代，后续新增功能将仅在新版接口中提供，旧版接口支持的原有能力将不受影响。如需查询域名配置的证书，请使用DescribeAccelerationDomains。</p>
     */
  async DescribeDefaultCertificates(
    req: DescribeDefaultCertificatesRequest,
    cb?: (error: string, rep: DescribeDefaultCertificatesResponse) => void
  ): Promise<DescribeDefaultCertificatesResponse> {
    return this.request("DescribeDefaultCertificates", req, cb)
  }

  /**
   * 本接口用以查询日志分析日志下载任务列表。注意：只保留最近三天的下载任务记录。
   */
  async DescribeLogAnalysisDownloadTasks(
    req: DescribeLogAnalysisDownloadTasksRequest,
    cb?: (error: string, rep: DescribeLogAnalysisDownloadTasksResponse) => void
  ): Promise<DescribeLogAnalysisDownloadTasksResponse> {
    return this.request("DescribeLogAnalysisDownloadTasks", req, cb)
  }

  /**
   * 更新多通道安全网关状态。
   */
  async ModifyMultiPathGatewayStatus(
    req: ModifyMultiPathGatewayStatusRequest,
    cb?: (error: string, rep: ModifyMultiPathGatewayStatusResponse) => void
  ): Promise<ModifyMultiPathGatewayStatusResponse> {
    return this.request("ModifyMultiPathGatewayStatus", req, cb)
  }

  /**
   * 本接口用于修改[规则引擎](https://cloud.tencent.com/document/product/1552/70901)中的规则，单次仅支持修改单条规则。
   */
  async ModifyL7AccRule(
    req: ModifyL7AccRuleRequest,
    cb?: (error: string, rep: ModifyL7AccRuleResponse) => void
  ): Promise<ModifyL7AccRuleResponse> {
    return this.request("ModifyL7AccRule", req, cb)
  }

  /**
   * 您可以通过本接口查看站点下的域名信息，包括加速域名、源站以及域名状态等信息。您可以查看站点下全部域名的信息，也可以指定过滤条件查询对应的域名信息。
   */
  async DescribeAccelerationDomains(
    req: DescribeAccelerationDomainsRequest,
    cb?: (error: string, rep: DescribeAccelerationDomainsResponse) => void
  ): Promise<DescribeAccelerationDomainsResponse> {
    return this.request("DescribeAccelerationDomains", req, cb)
  }

  /**
   * 查询边缘函数运行环境，包括环境变量。
   */
  async DescribeFunctionRuntimeEnvironment(
    req: DescribeFunctionRuntimeEnvironmentRequest,
    cb?: (error: string, rep: DescribeFunctionRuntimeEnvironmentResponse) => void
  ): Promise<DescribeFunctionRuntimeEnvironmentResponse> {
    return this.request("DescribeFunctionRuntimeEnvironment", req, cb)
  }

  /**
   * 查询客户端认证选项配置。
   */
  async DescribeSecurityClientAttester(
    req: DescribeSecurityClientAttesterRequest,
    cb?: (error: string, rep: DescribeSecurityClientAttesterResponse) => void
  ): Promise<DescribeSecurityClientAttesterResponse> {
    return this.request("DescribeSecurityClientAttester", req, cb)
  }

  /**
   * 修改源站组配置，新提交的源站记录将会覆盖原有源站组中的源站记录。
   */
  async ModifyOriginGroup(
    req: ModifyOriginGroupRequest,
    cb?: (error: string, rep: ModifyOriginGroupResponse) => void
  ): Promise<ModifyOriginGroupResponse> {
    return this.request("ModifyOriginGroup", req, cb)
  }

  /**
   * 用于删除 API 资源。
   */
  async DeleteSecurityAPIResource(
    req: DeleteSecurityAPIResourceRequest,
    cb?: (error: string, rep: DeleteSecurityAPIResourceResponse) => void
  ): Promise<DeleteSecurityAPIResourceResponse> {
    return this.request("DeleteSecurityAPIResource", req, cb)
  }

  /**
     * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [删除四层代理实例
](https://cloud.tencent.com/document/product/1552/103415) 。
     */
  async DeleteApplicationProxy(
    req: DeleteApplicationProxyRequest,
    cb?: (error: string, rep: DeleteApplicationProxyResponse) => void
  ): Promise<DeleteApplicationProxyResponse> {
    return this.request("DeleteApplicationProxy", req, cb)
  }

  /**
   * 本接口用于修改[站点加速](https://cloud.tencent.com/document/product/1552/96193)全局配置。
   */
  async ModifyL7AccSetting(
    req: ModifyL7AccSettingRequest,
    cb?: (error: string, rep: ModifyL7AccSettingResponse) => void
  ): Promise<ModifyL7AccSettingResponse> {
    return this.request("ModifyL7AccSetting", req, cb)
  }

  /**
   * 用于创建 API 资源。
   */
  async CreateSecurityAPIResource(
    req: CreateSecurityAPIResourceRequest,
    cb?: (error: string, rep: CreateSecurityAPIResourceResponse) => void
  ): Promise<CreateSecurityAPIResourceResponse> {
    return this.request("CreateSecurityAPIResource", req, cb)
  }

  /**
   * 通过本接口修改接入多通道安全加速网关的线路，包括 EdgeOne 四层代理线路、自定义线路。
   */
  async ModifyMultiPathGatewayLine(
    req: ModifyMultiPathGatewayLineRequest,
    cb?: (error: string, rep: ModifyMultiPathGatewayLineResponse) => void
  ): Promise<ModifyMultiPathGatewayLineResponse> {
    return this.request("ModifyMultiPathGatewayLine", req, cb)
  }

  /**
   * 用于启用/停用四层代理实例。
   */
  async ModifyL4ProxyStatus(
    req: ModifyL4ProxyStatusRequest,
    cb?: (error: string, rep: ModifyL4ProxyStatusResponse) => void
  ): Promise<ModifyL4ProxyStatusResponse> {
    return this.request("ModifyL4ProxyStatus", req, cb)
  }

  /**
   * 本接口（DownloadL7Logs）用于获取七层域名业务的离线日志下载链接。
   **注意：**仅当离线日志功能开启期间，EO 才会存储相关离线日志并提供下载服务。具体功能介绍请见[文档](https://cloud.tencent.com/document/product/1552/73660)。
   */
  async DownloadL7Logs(
    req: DownloadL7LogsRequest,
    cb?: (error: string, rep: DownloadL7LogsResponse) => void
  ): Promise<DownloadL7LogsResponse> {
    return this.request("DownloadL7Logs", req, cb)
  }

  /**
   * 创建内容标识符，可以设置描述、标签等信息，同时需要绑定企业版套餐用于统计计费数据；一个内容标识符只能绑定一个计费套餐，一个计费套餐可以绑定多个内容标识符。该功能仅限白名单开放。
   */
  async CreateContentIdentifier(
    req: CreateContentIdentifierRequest,
    cb?: (error: string, rep: CreateContentIdentifierResponse) => void
  ): Promise<CreateContentIdentifierResponse> {
    return this.request("CreateContentIdentifier", req, cb)
  }

  /**
   * 本接口用于查询站点下的七层加速域名/四层代理实例与回源 IP 网段的绑定关系，以及回源 IP 网段详情。如果您想通过自动化脚本定期获取回源 IP 网段的最新版本，可以较低频率（建议每三天一次）轮询本接口，若 NextOriginACL 字段有返回值，则将最新的回源 IP 网段同步到源站防火墙配置中。
   */
  async DescribeOriginACL(
    req: DescribeOriginACLRequest,
    cb?: (error: string, rep: DescribeOriginACLResponse) => void
  ): Promise<DescribeOriginACLResponse> {
    return this.request("DescribeOriginACL", req, cb)
  }

  /**
   * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [删除四层代理转发规则](https://cloud.tencent.com/document/product/1552/103414) 。
   */
  async DeleteApplicationProxyRule(
    req: DeleteApplicationProxyRuleRequest,
    cb?: (error: string, rep: DeleteApplicationProxyRuleResponse) => void
  ): Promise<DeleteApplicationProxyRuleResponse> {
    return this.request("DeleteApplicationProxyRule", req, cb)
  }

  /**
     * 当站点接入类型为 CNAME 接入类型时，要求该站点下的所有接入域名必须按照 EdgeOne 分配的指定 CNAME 域名完成 CNAME 记录配置。
您可以通过本接口获取 EdgeOne 为接入域名分配的指定 CNAME 域名，并且可以通过本接口完成对接入域名的 CNAME 配置状态的校验。
     */
  async CheckCnameStatus(
    req: CheckCnameStatusRequest,
    cb?: (error: string, rep: CheckCnameStatusResponse) => void
  ): Promise<CheckCnameStatusResponse> {
    return this.request("CheckCnameStatus", req, cb)
  }

  /**
   * 本接口用以查询日志分析日志详情，数据来自站点下实时日志推送任务目的地为 "log-analysis" 的任务推送的日志数据。
   */
  async DescribeLogAnalysisDetail(
    req: DescribeLogAnalysisDetailRequest,
    cb?: (error: string, rep: DescribeLogAnalysisDetailResponse) => void
  ): Promise<DescribeLogAnalysisDetailResponse> {
    return this.request("DescribeLogAnalysisDetail", req, cb)
  }

  /**
   * 删除指定 IP 组，如果有规则引用了 IP 组情况，则不允许删除。
   */
  async DeleteSecurityIPGroup(
    req: DeleteSecurityIPGroupRequest,
    cb?: (error: string, rep: DeleteSecurityIPGroupResponse) => void
  ): Promise<DeleteSecurityIPGroupResponse> {
    return this.request("DeleteSecurityIPGroup", req, cb)
  }

  /**
   * 获取使用 IP 分组的策略配置。
   */
  async DescribeIPGroupReferences(
    req: DescribeIPGroupReferencesRequest,
    cb?: (error: string, rep: DescribeIPGroupReferencesResponse) => void
  ): Promise<DescribeIPGroupReferencesResponse> {
    return this.request("DescribeIPGroupReferences", req, cb)
  }

  /**
   * 修改客户端认证选项。
   */
  async ModifySecurityClientAttester(
    req: ModifySecurityClientAttesterRequest,
    cb?: (error: string, rep: ModifySecurityClientAttesterResponse) => void
  ): Promise<ModifySecurityClientAttesterResponse> {
    return this.request("ModifySecurityClientAttester", req, cb)
  }

  /**
   * 本接口为旧版，EdgeOne 已对规则引擎相关接口全面升级，详情请参考 [ModifyL7AccSetting](https://cloud.tencent.com/document/product/1552/115817)。
   */
  async ModifyZoneSetting(
    req: ModifyZoneSettingRequest,
    cb?: (error: string, rep: ModifyZoneSettingResponse) => void
  ): Promise<ModifyZoneSettingResponse> {
    return this.request("ModifyZoneSetting", req, cb)
  }

  /**
   * 通过本接口创建多通道安全加速网关，包括云上网关（腾讯云创建和管理的网关）和自有网关（用户部署的私有网关），需要通过接口 DescribeMultiPathGateway，查询状态为 online 即创建成功。
   */
  async CreateMultiPathGateway(
    req: CreateMultiPathGatewayRequest,
    cb?: (error: string, rep: CreateMultiPathGatewayResponse) => void
  ): Promise<CreateMultiPathGatewayResponse> {
    return this.request("CreateMultiPathGateway", req, cb)
  }

  /**
   * 本接口（DownloadL4Logs）用于获取四层代理业务的离线日志下载链接。
   **注意：**仅当离线日志功能开启期间，EO 才会存储相关离线日志并提供下载服务。具体功能介绍请见[文档](https://cloud.tencent.com/document/product/1552/73660)。
   */
  async DownloadL4Logs(
    req: DownloadL4LogsRequest,
    cb?: (error: string, rep: DownloadL4LogsResponse) => void
  ): Promise<DownloadL4LogsResponse> {
    return this.request("DownloadL4Logs", req, cb)
  }

  /**
   * 创建预热任务
   */
  async CreatePrefetchTask(
    req: CreatePrefetchTaskRequest,
    cb?: (error: string, rep: CreatePrefetchTaskResponse) => void
  ): Promise<CreatePrefetchTaskResponse> {
    return this.request("CreatePrefetchTask", req, cb)
  }

  /**
     * 删除别称域名。
该功能仅企业版套餐支持，并且该功能当前仍在内测中，如需使用，请[联系我们](https://cloud.tencent.com/online-service?from=connect-us)。
     */
  async DeleteAliasDomain(
    req: DeleteAliasDomainRequest,
    cb?: (error: string, rep: DeleteAliasDomainResponse) => void
  ): Promise<DeleteAliasDomainResponse> {
    return this.request("DeleteAliasDomain", req, cb)
  }

  /**
   * 本接口（DescribeOverviewL7Data）用于查询七层监控类时序流量数据。此接口待废弃，请使用 <a href="https://cloud.tencent.com/document/product/1552/80648">DescribeTimingL7AnalysisData</a> 接口。
   */
  async DescribeOverviewL7Data(
    req: DescribeOverviewL7DataRequest,
    cb?: (error: string, rep: DescribeOverviewL7DataResponse) => void
  ): Promise<DescribeOverviewL7DataResponse> {
    return this.request("DescribeOverviewL7Data", req, cb)
  }

  /**
   * 用于修改共享 CNAME。当前仅支持修改共享 CNAME 的描述和设置 IP SSL类型的共享CNAME关联IP SSL 域名，共享 CNAME 本身创建后不支持修改。该功能白名单内测中。
   */
  async ModifySharedCNAME(
    req: ModifySharedCNAMERequest,
    cb?: (error: string, rep: ModifySharedCNAMEResponse) => void
  ): Promise<ModifySharedCNAMEResponse> {
    return this.request("ModifySharedCNAME", req, cb)
  }

  /**
     * 在创建完站点之后，您可以通过本接口创建加速域名。 

CNAME 模式接入时，若您未完成站点归属权校验，本接口将为您返回域名归属权验证信息，您可以单独对域名进行归属权验证，详情参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789)。
     */
  async CreateAccelerationDomain(
    req: CreateAccelerationDomainRequest,
    cb?: (error: string, rep: CreateAccelerationDomainResponse) => void
  ): Promise<CreateAccelerationDomainResponse> {
    return this.request("CreateAccelerationDomain", req, cb)
  }

  /**
   * 修改自定义组内容。GroupType 创建后不可修改，修改组内条目时，可通过 GroupItemOperation 指定替换、追加或移除操作。
   */
  async ModifyCustomGroup(
    req: ModifyCustomGroupRequest,
    cb?: (error: string, rep: ModifyCustomGroupResponse) => void
  ): Promise<ModifyCustomGroupResponse> {
    return this.request("ModifyCustomGroup", req, cb)
  }

  /**
   * 通过本接口创建接入多通道安全加速网关的线路。包括 EdgeOne 四层代理线路、自定义线路。
   */
  async CreateMultiPathGatewayLine(
    req: CreateMultiPathGatewayLineRequest,
    cb?: (error: string, rep: CreateMultiPathGatewayLineResponse) => void
  ): Promise<CreateMultiPathGatewayLineResponse> {
    return this.request("CreateMultiPathGatewayLine", req, cb)
  }

  /**
   * 本接口用于删除指定命名空间中的一个或多个键值对数据，支持批量删除。删除后数据不可恢复。
   */
  async EdgeKVDelete(
    req: EdgeKVDeleteRequest,
    cb?: (error: string, rep: EdgeKVDeleteResponse) => void
  ): Promise<EdgeKVDeleteResponse> {
    return this.request("EdgeKVDelete", req, cb)
  }

  /**
     * 修改别称域名。
该功能仅企业版套餐支持，并且该功能当前仍在内测中，如需使用，请[联系我们](https://cloud.tencent.com/online-service?from=connect-us)。
     */
  async ModifyAliasDomain(
    req: ModifyAliasDomainRequest,
    cb?: (error: string, rep: ModifyAliasDomainResponse) => void
  ): Promise<ModifyAliasDomainResponse> {
    return this.request("ModifyAliasDomain", req, cb)
  }

  /**
   * 该接口用于查询您有权限的站点信息。可根据不同查询条件筛选站点。
   */
  async DescribeZones(
    req: DescribeZonesRequest,
    cb?: (error: string, rep: DescribeZonesResponse) => void
  ): Promise<DescribeZonesResponse> {
    return this.request("DescribeZones", req, cb)
  }

  /**
   * 本接口用于在指定站点下创建 KV 命名空间。
   */
  async CreateEdgeKVNamespace(
    req: CreateEdgeKVNamespaceRequest,
    cb?: (error: string, rep: CreateEdgeKVNamespaceResponse) => void
  ): Promise<CreateEdgeKVNamespaceResponse> {
    return this.request("CreateEdgeKVNamespace", req, cb)
  }

  /**
     * 通过本接口删除 EdgeOne 日志库。通过传入  `ZoneId + LogStoreId` 删除指定日志库。
删除时会检查待删除的日志库  `LogStore.DataSources` 中是否还存在数据来源，若存在会拒绝删除并返回 `ResourceInUse.LogStoreInUse` 。
若需要删除存在数据来源的日志库，需要先进行数据来源清理，可根据 `LogStore.DataSources` 中的信息，通过 `DescribeRealtimeLogDeliveryTasks` 接口找到对应的实时日志推送任务，删除推送任务或者修改推送任务目的地。
     */
  async DeleteLogStore(
    req: DeleteLogStoreRequest,
    cb?: (error: string, rep: DeleteLogStoreResponse) => void
  ): Promise<DeleteLogStoreResponse> {
    return this.request("DeleteLogStore", req, cb)
  }

  /**
   * 创建推理 API Token，用于访问推理服务时进行鉴权，Token 内容仅在创建时返回一次，每个站点最多创建 100 个。
   */
  async CreateInferenceAPIToken(
    req: CreateInferenceAPITokenRequest,
    cb?: (error: string, rep: CreateInferenceAPITokenResponse) => void
  ): Promise<CreateInferenceAPITokenResponse> {
    return this.request("CreateInferenceAPIToken", req, cb)
  }

  /**
   * 本接口用于查询[规则引擎](https://cloud.tencent.com/document/product/1552/70901)的规则列表。
   */
  async DescribeL7AccRules(
    req: DescribeL7AccRulesRequest,
    cb?: (error: string, rep: DescribeL7AccRulesResponse) => void
  ): Promise<DescribeL7AccRulesResponse> {
    return this.request("DescribeL7AccRules", req, cb)
  }

  /**
   * 操作安全策略模板，支持将域名绑定或换绑到指定的策略模板，或者从指定的策略模板解绑。
   */
  async BindSecurityTemplateToEntity(
    req: BindSecurityTemplateToEntityRequest,
    cb?: (error: string, rep: BindSecurityTemplateToEntityResponse) => void
  ): Promise<BindSecurityTemplateToEntityResponse> {
    return this.request("BindSecurityTemplateToEntity", req, cb)
  }

  /**
     * 本接口用于修改站点的源站防护配置，支持以下操作：<li>**资源增删**：对七层加速域名/四层代理实例启用/关闭特定回源 IP 网段回源，适用于 **指定加入防护模式** 下的资源调整，未指定的资源不会发生变化；</li><li>**模式切换**：调整七层加速域名/四层代理实例的源站防护模式。切换为 all 后，会实时的将站点下的加速域名列表或四层代理实例自动加入到源站防护列表中，且后续的资源发生变化时也会自动进行调整，无需人工干预；切换为 specific 后，仅变更模式，已纳入防护的资源保持不变；</li><li>**网段版本切换**：对于开白的客户，支持切换到其他可用的源站防护 IP 网段版本，例如精简版，可以减少回源 IP 网段。</li>

指定加入防护模式使用说明：
<li>单次支持提交的七层加速域名的数量最大为 200，四层代理实例的数量最大为 100，支持七层加速域名/四层代理实例混合提交，总实例个数最大为 200;</li>
<li>当需要变更超过 200 个资源时，请通过本接口分批提交。例如：需要加入 500 个七层加速域名，先通过本接口提交 200 个域名，再分两次提交剩余的 300 个域名，每次不超过 200 个。</li>
     */
  async ModifyOriginACL(
    req: ModifyOriginACLRequest,
    cb?: (error: string, rep: ModifyOriginACLResponse) => void
  ): Promise<ModifyOriginACLResponse> {
    return this.request("ModifyOriginACL", req, cb)
  }

  /**
     * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [修改四层代理转发规则状态
](https://cloud.tencent.com/document/product/1552/103409) 。
     */
  async ModifyApplicationProxyRuleStatus(
    req: ModifyApplicationProxyRuleStatusRequest,
    cb?: (error: string, rep: ModifyApplicationProxyRuleStatusResponse) => void
  ): Promise<ModifyApplicationProxyRuleStatusResponse> {
    return this.request("ModifyApplicationProxyRuleStatus", req, cb)
  }

  /**
   * DescribePrefetchTasks 用于查询预热任务提交历史记录及执行进度，通过 CreatePrefetchTasks 接口提交的任务可通过此接口进行查询。
   */
  async DescribePrefetchTasks(
    req: DescribePrefetchTasksRequest,
    cb?: (error: string, rep: DescribePrefetchTasksResponse) => void
  ): Promise<DescribePrefetchTasksResponse> {
    return this.request("DescribePrefetchTasks", req, cb)
  }

  /**
   * 操作推理服务域名，支持停止、启用和删除推理服务域名，删除后的资源不可恢复。
   */
  async OperateInferenceDomain(
    req: OperateInferenceDomainRequest,
    cb?: (error: string, rep: OperateInferenceDomainResponse) => void
  ): Promise<OperateInferenceDomainResponse> {
    return this.request("OperateInferenceDomain", req, cb)
  }

  /**
   * 获取使用自定义组的安全策略配置。
   */
  async DescribeCustomGroupReferences(
    req: DescribeCustomGroupReferencesRequest,
    cb?: (error: string, rep: DescribeCustomGroupReferencesResponse) => void
  ): Promise<DescribeCustomGroupReferencesResponse> {
    return this.request("DescribeCustomGroupReferences", req, cb)
  }

  /**
   * 删除源站组，若源站组仍然被服务（例如：四层代理，域名服务，负载均衡，规则引起）引用，将不允许删除。
   */
  async DeleteOriginGroup(
    req: DeleteOriginGroupRequest,
    cb?: (error: string, rep: DeleteOriginGroupResponse) => void
  ): Promise<DeleteOriginGroupResponse> {
    return this.request("DeleteOriginGroup", req, cb)
  }

  /**
   * 查询负载均衡实例列表。负载均衡功能内测中，如您需要使用请 [联系我们](https://cloud.tencent.com/online-service)。
   */
  async DescribeLoadBalancerList(
    req: DescribeLoadBalancerListRequest,
    cb?: (error: string, rep: DescribeLoadBalancerListResponse) => void
  ): Promise<DescribeLoadBalancerListResponse> {
    return this.request("DescribeLoadBalancerList", req, cb)
  }

  /**
   * 创建安全 IP 组
   */
  async CreateSecurityIPGroup(
    req: CreateSecurityIPGroupRequest,
    cb?: (error: string, rep: CreateSecurityIPGroupResponse) => void
  ): Promise<CreateSecurityIPGroupResponse> {
    return this.request("CreateSecurityIPGroup", req, cb)
  }

  /**
   * 该接口可用于查询 IP 是否为 EdgeOne IP。
   */
  async DescribeIPRegion(
    req: DescribeIPRegionRequest,
    cb?: (error: string, rep: DescribeIPRegionResponse) => void
  ): Promise<DescribeIPRegionResponse> {
    return this.request("DescribeIPRegion", req, cb)
  }

  /**
   * 修改负载均衡实例配置。负载均衡功能内测中，如您需要使用请 [联系我们](https://cloud.tencent.com/online-service)。
   */
  async ModifyLoadBalancer(
    req: ModifyLoadBalancerRequest,
    cb?: (error: string, rep: ModifyLoadBalancerResponse) => void
  ): Promise<ModifyLoadBalancerResponse> {
    return this.request("ModifyLoadBalancer", req, cb)
  }

  /**
     * 当您需要使用高等级套餐才拥有的功能，可以通过本接口升级套餐，仅支持个人版，基础版套餐进行升级。
> 不同类型 Edgeone 计费套餐区别参考 [Edgeone计费套餐选型对比](https://cloud.tencent.com/document/product/1552/94165)
计费套餐升级规则以及资费详情参考 [Edgeone计费套餐升配说明](https://cloud.tencent.com/document/product/1552/95291)
如果需要将套餐升级至企业版，请 [联系我们](https://cloud.tencent.com/online-service)
     */
  async UpgradePlan(
    req: UpgradePlanRequest,
    cb?: (error: string, rep: UpgradePlanResponse) => void
  ): Promise<UpgradePlanResponse> {
    return this.request("UpgradePlan", req, cb)
  }

  /**
   * 批量删除加速域名
   */
  async DeleteAccelerationDomains(
    req: DeleteAccelerationDomainsRequest,
    cb?: (error: string, rep: DeleteAccelerationDomainsResponse) => void
  ): Promise<DeleteAccelerationDomainsResponse> {
    return this.request("DeleteAccelerationDomains", req, cb)
  }

  /**
   * 删除 JavaScript 注入规则。
   */
  async DeleteSecurityJSInjectionRule(
    req: DeleteSecurityJSInjectionRuleRequest,
    cb?: (error: string, rep: DeleteSecurityJSInjectionRuleResponse) => void
  ): Promise<DeleteSecurityJSInjectionRuleResponse> {
    return this.request("DeleteSecurityJSInjectionRule", req, cb)
  }

  /**
   * 通过本接口刷新多通道安全加速网关的密钥。客户基于接入密钥签名接入多通道安全加速网关。每个站点下只有一个密钥，可用于接入该站点下的所有网关，刷新密钥后，原始密钥会失效。
   */
  async RefreshMultiPathGatewaySecretKey(
    req: RefreshMultiPathGatewaySecretKeyRequest,
    cb?: (error: string, rep: RefreshMultiPathGatewaySecretKeyResponse) => void
  ): Promise<RefreshMultiPathGatewaySecretKeyResponse> {
    return this.request("RefreshMultiPathGatewaySecretKey", req, cb)
  }

  /**
   * 查询推理服务域名列表，返回域名的Cname地址、归属权验证和证书等相关信息。
   */
  async DescribeInferenceDomains(
    req: DescribeInferenceDomainsRequest,
    cb?: (error: string, rep: DescribeInferenceDomainsResponse) => void
  ): Promise<DescribeInferenceDomainsResponse> {
    return this.request("DescribeInferenceDomains", req, cb)
  }

  /**
     * 本接口用于创建实时日志投递任务。

**限制规则**

同一实体（七层域名、四层代理实例、边缘函数实例）在同一 `LogType` + `Area` 组合下，每种 `TaskType` 仅允许创建一个任务。不同 `LogType` 的互斥规则如下：

| LogType | 互斥的 TaskType |
| --- | --- |
| 四层代理日志、边缘函数运行日志 | `custom_endpoint`、`s3`、`aws_s3` 三选一 |

当 `TaskType` 为 `log_analysis` 或 `edgeone_logstore` 时：

- 仅支持 `LogType` 为 `l7-access-logs` 或 `web-attack`。
- 同一 `ZoneId` + `Area` 下，每种 `LogType` 仅允许创建一个任务，`log_analysis`  与 `edgeone_logstore` 两种类型互斥。

**建议**：创建前先通过 [DescribeRealtimeLogDeliveryTasks](https://cloud.tencent.com/document/product/1552/104110) 接口查询已有任务，避免重复添加。
     */
  async CreateRealtimeLogDeliveryTask(
    req: CreateRealtimeLogDeliveryTaskRequest,
    cb?: (error: string, rep: CreateRealtimeLogDeliveryTaskResponse) => void
  ): Promise<CreateRealtimeLogDeliveryTaskResponse> {
    return this.request("CreateRealtimeLogDeliveryTask", req, cb)
  }

  /**
   * 用于修改四层代理实例的配置。
   */
  async ModifyL4Proxy(
    req: ModifyL4ProxyRequest,
    cb?: (error: string, rep: ModifyL4ProxyResponse) => void
  ): Promise<ModifyL4ProxyResponse> {
    return this.request("ModifyL4Proxy", req, cb)
  }

  /**
   * 通过本接口查询 EdgeOne 日志库列表，支持通过日志库 ID（log-store-id）, 日志类型（log-type）， 数据区域（area）等多个查询条件进行数据过滤，查询支持分页。
   */
  async DescribeLogStores(
    req: DescribeLogStoresRequest,
    cb?: (error: string, rep: DescribeLogStoresResponse) => void
  ): Promise<DescribeLogStoresResponse> {
    return this.request("DescribeLogStores", req, cb)
  }

  /**
     * 该接口用于验证免费证书并获取免费证书申请结果。如果验证通过，可通过该接口查询到对应域名申请的免费证书信息，如果申请失败，该接口将返回对应的验证失败信息。
在触发[申请免费证书接口](https://cloud.tencent.com/document/product/1552/90437)后，您可以通过本接口检查免费证书申请结果。在免费证书申请成功后， 还需要通过[配置域名证书](https://cloud.tencent.com/document/product/1552/80764)接口配置，才能将免费证书部署至加速域上。
     */
  async CheckFreeCertificateVerification(
    req: CheckFreeCertificateVerificationRequest,
    cb?: (error: string, rep: CheckFreeCertificateVerificationResponse) => void
  ): Promise<CheckFreeCertificateVerificationResponse> {
    return this.request("CheckFreeCertificateVerification", req, cb)
  }

  /**
   * 用于修改四层代理转发规则，支持单条或者批量修改。
   */
  async ModifyL4ProxyRules(
    req: ModifyL4ProxyRulesRequest,
    cb?: (error: string, rep: ModifyL4ProxyRulesResponse) => void
  ): Promise<ModifyL4ProxyRulesResponse> {
    return this.request("ModifyL4ProxyRules", req, cb)
  }

  /**
   * 本接口用于修改[规则引擎](https://cloud.tencent.com/document/product/1552/70901)中规则列表的优先级，本接口需要传入站点 ID 下完整的规则 ID 列表，规则 ID 列表可以通过[查询七层加速规则](https://cloud.tencent.com/document/product/1552/115820)接口获取，最终优先级顺序将调整成规则 ID 列表的顺序，从前往后执行。
   */
  async ModifyL7AccRulePriority(
    req: ModifyL7AccRulePriorityRequest,
    cb?: (error: string, rep: ModifyL7AccRulePriorityResponse) => void
  ): Promise<ModifyL7AccRulePriorityResponse> {
    return this.request("ModifyL7AccRulePriority", req, cb)
  }

  /**
   * 查询站点的验证信息。
   */
  async DescribeIdentifications(
    req: DescribeIdentificationsRequest,
    cb?: (error: string, rep: DescribeIdentificationsResponse) => void
  ): Promise<DescribeIdentificationsResponse> {
    return this.request("DescribeIdentifications", req, cb)
  }

  /**
   * 操作推理服务，支持停止、启动和删除推理服务，删除后资源不可恢复。
   */
  async OperateInferenceService(
    req: OperateInferenceServiceRequest,
    cb?: (error: string, rep: OperateInferenceServiceResponse) => void
  ): Promise<OperateInferenceServiceResponse> {
    return this.request("OperateInferenceService", req, cb)
  }

  /**
   * 本接口用于查询边缘函数按照指定维度的 topN 数据。请注意本接口查询数据有 10 分钟左右延迟，建议拉取当前时间 10 分钟以前的数据。
   */
  async DescribeTopFunctionAnalysisData(
    req: DescribeTopFunctionAnalysisDataRequest,
    cb?: (error: string, rep: DescribeTopFunctionAnalysisDataResponse) => void
  ): Promise<DescribeTopFunctionAnalysisDataResponse> {
    return this.request("DescribeTopFunctionAnalysisData", req, cb)
  }

  /**
   * 您可以通过本接口批量修改 DNS 记录。
   */
  async ModifyDnsRecords(
    req: ModifyDnsRecordsRequest,
    cb?: (error: string, rep: ModifyDnsRecordsResponse) => void
  ): Promise<ModifyDnsRecordsResponse> {
    return this.request("ModifyDnsRecords", req, cb)
  }

  /**
   * 查询指定站点下的自定义组列表。本接口只返回每个自定义组前 500 个条目，如需查询组内完整条目请使用 DescribeSecurityCustomGroup 接口查询。
   */
  async DescribeCustomGroups(
    req: DescribeCustomGroupsRequest,
    cb?: (error: string, rep: DescribeCustomGroupsResponse) => void
  ): Promise<DescribeCustomGroupsResponse> {
    return this.request("DescribeCustomGroups", req, cb)
  }

  /**
   * 本接口用于列出指定命名空间下的所有键名，支持前缀过滤。通过 Cursor 实现游标遍历，返回下一个游标用于继续查询。适用于遍历命名空间中的所有键。
   */
  async EdgeKVList(
    req: EdgeKVListRequest,
    cb?: (error: string, rep: EdgeKVListResponse) => void
  ): Promise<EdgeKVListResponse> {
    return this.request("EdgeKVList", req, cb)
  }

  /**
     * 在 CNAME 接入模式下，您需要对站点或者域名的归属权进行验证，可以通过本接口触发验证。若站点通过归属权验证后，后续添加域名无需再验证。详情参考 [站点/域名归属权验证](https://cloud.tencent.com/document/product/1552/70789)。

在 NS 接入模式下，您也可以通过本接口来查询 NS 服务器是否切换成功，详情参考 [修改 DNS 服务器](https://cloud.tencent.com/document/product/1552/90452)。
     */
  async VerifyOwnership(
    req: VerifyOwnershipRequest,
    cb?: (error: string, rep: VerifyOwnershipResponse) => void
  ): Promise<VerifyOwnershipResponse> {
    return this.request("VerifyOwnership", req, cb)
  }

  /**
   * 本接口用于创建指定边缘函数的副本。创建副本后，当客户端请求匹配已配置的触发规则或默认域名时，您可以通过在请求头中添加 EO-Function-Replica-Name:[副本名称] 来访问特定的函数副本。每个函数默认支持创建两个副本。
   */
  async CreateFunctionReplica(
    req: CreateFunctionReplicaRequest,
    cb?: (error: string, rep: CreateFunctionReplicaResponse) => void
  ): Promise<CreateFunctionReplicaResponse> {
    return this.request("CreateFunctionReplica", req, cb)
  }

  /**
   * 在版本管理模式下，用于查询指定配置组的版本列表。版本管理功能内测中，当前仅白名单开放。
   */
  async DescribeConfigGroupVersions(
    req: DescribeConfigGroupVersionsRequest,
    cb?: (error: string, rep: DescribeConfigGroupVersionsResponse) => void
  ): Promise<DescribeConfigGroupVersionsResponse> {
    return this.request("DescribeConfigGroupVersions", req, cb)
  }

  /**
   * 本接口用于从指定命名空间中批量读取键的值，支持一次查询最多 20 个键。
   */
  async EdgeKVGet(
    req: EdgeKVGetRequest,
    cb?: (error: string, rep: EdgeKVGetResponse) => void
  ): Promise<EdgeKVGetResponse> {
    return this.request("EdgeKVGet", req, cb)
  }

  /**
   * 修改安全策略配置模板
   */
  async ModifyWebSecurityTemplate(
    req: ModifyWebSecurityTemplateRequest,
    cb?: (error: string, rep: ModifyWebSecurityTemplateResponse) => void
  ): Promise<ModifyWebSecurityTemplateResponse> {
    return this.request("ModifyWebSecurityTemplate", req, cb)
  }

  /**
   * 该接口用于分页查询指定 IP 组中的 IP 地址列表。当 IP 组中的 IP 地址数量超过 2000 个时，可以使用此接口进行分页查询，以获取完整的 IP 地址列表。
   */
  async DescribeSecurityIPGroupContent(
    req: DescribeSecurityIPGroupContentRequest,
    cb?: (error: string, rep: DescribeSecurityIPGroupContentResponse) => void
  ): Promise<DescribeSecurityIPGroupContentResponse> {
    return this.request("DescribeSecurityIPGroupContent", req, cb)
  }

  /**
   * 修改边缘函数触发规则，支持修改规则条件、执行函数以及描述信息。您可以先通过 DescribeFunctionRules 接口来获取需要修改的规则的 RuleId，然后传入修改后的规则内容，原规则内容会被覆盖式更新。
   */
  async ModifyFunctionRule(
    req: ModifyFunctionRuleRequest,
    cb?: (error: string, rep: ModifyFunctionRuleResponse) => void
  ): Promise<ModifyFunctionRuleResponse> {
    return this.request("ModifyFunctionRule", req, cb)
  }

  /**
     * 在版本管理模式下，用于获取版本的详细信息，包括版本 ID、描述、状态、创建时间、所属配置组信息以及版本配置文件的内容。

版本配置文件的内容根据文件大小采用以下两种返回方式：

- 不超过 10 MB：同时返回 Content（版本文件的内容）和 ContentDownloadUrl（版本文件的下载链接）参数，您可以通过任一参数获取版本配置文件的内容。
- 超过 10 MB：仅返回 ContentDownloadUrl 参数，Content 为空。您可以通过 ContentDownloadUrl 返回的下载链接获取版本配置文件，具体下载方式请参考出参 ContentDownloadUrl 的参数描述。
     */
  async DescribeConfigGroupVersionDetail(
    req: DescribeConfigGroupVersionDetailRequest,
    cb?: (error: string, rep: DescribeConfigGroupVersionDetailResponse) => void
  ): Promise<DescribeConfigGroupVersionDetailResponse> {
    return this.request("DescribeConfigGroupVersionDetail", req, cb)
  }

  /**
   * 本接口用于修改指定边缘函数副本的内容和描述。
   */
  async ModifyFunctionReplica(
    req: ModifyFunctionReplicaRequest,
    cb?: (error: string, rep: ModifyFunctionReplicaResponse) => void
  ): Promise<ModifyFunctionReplicaResponse> {
    return this.request("ModifyFunctionReplica", req, cb)
  }

  /**
     * 本接口用于配置回源限速限制，该功能白名单内测中。
可通过此接口创建、修改与删除预热回源限速限制，每个账号最多支持 100 条限制。
     */
  async ModifyPrefetchOriginLimit(
    req: ModifyPrefetchOriginLimitRequest,
    cb?: (error: string, rep: ModifyPrefetchOriginLimitResponse) => void
  ): Promise<ModifyPrefetchOriginLimitResponse> {
    return this.request("ModifyPrefetchOriginLimit", req, cb)
  }

  /**
     * 创建别称域名。
该功能仅企业版套餐支持，并且该功能当前仍在内测中，如需使用，请[联系我们](https://cloud.tencent.com/online-service?from=connect-us)。
     */
  async CreateAliasDomain(
    req: CreateAliasDomainRequest,
    cb?: (error: string, rep: CreateAliasDomainResponse) => void
  ): Promise<CreateAliasDomainResponse> {
    return this.request("CreateAliasDomain", req, cb)
  }

  /**
     * 修改别称域名状态。
该功能仅企业版套餐支持，并且该功能当前仍在内测中，如需使用，请[联系我们](https://cloud.tencent.com/online-service?from=connect-us)。
     */
  async ModifyAliasDomainStatus(
    req: ModifyAliasDomainStatusRequest,
    cb?: (error: string, rep: ModifyAliasDomainStatusResponse) => void
  ): Promise<ModifyAliasDomainStatusResponse> {
    return this.request("ModifyAliasDomainStatus", req, cb)
  }

  /**
   * 查询安全 IP 组的配置信息，包括安全 IP 组的 ID、名称和内容。本接口的查询结果中，每个 IP 组最多只返回 2000 个 IP / 网段。如果存在超过 2000 个 IP / 网段的超大 IP 组，请调用 DescribeSecurityIPGroupContent 进行分页查询。
   */
  async DescribeSecurityIPGroup(
    req: DescribeSecurityIPGroupRequest,
    cb?: (error: string, rep: DescribeSecurityIPGroupResponse) => void
  ): Promise<DescribeSecurityIPGroupResponse> {
    return this.request("DescribeSecurityIPGroup", req, cb)
  }

  /**
   * 用于创建四层代理实例规则，支持单条或者批量创建。
   */
  async CreateL4ProxyRules(
    req: CreateL4ProxyRulesRequest,
    cb?: (error: string, rep: CreateL4ProxyRulesResponse) => void
  ): Promise<CreateL4ProxyRulesResponse> {
    return this.request("CreateL4ProxyRules", req, cb)
  }

  /**
   * <p>本接口（<code>DescribeTimingL4Data</code>）用于查询四层时序数据列表。</p>
   */
  async DescribeTimingL4Data(
    req: DescribeTimingL4DataRequest,
    cb?: (error: string, rep: DescribeTimingL4DataResponse) => void
  ): Promise<DescribeTimingL4DataResponse> {
    return this.request("DescribeTimingL4Data", req, cb)
  }

  /**
   * 本接口用于查询七层缓存分析 topN 数据。此接口待废弃，请使用 <a href="https://cloud.tencent.com/document/product/1552/80646"> DescribeTopL7AnalysisData</a> 接口。
   */
  async DescribeTopL7CacheData(
    req: DescribeTopL7CacheDataRequest,
    cb?: (error: string, rep: DescribeTopL7CacheDataResponse) => void
  ): Promise<DescribeTopL7CacheDataResponse> {
    return this.request("DescribeTopL7CacheData", req, cb)
  }

  /**
     * 本接口为旧版本修改规则引擎接口，EdgeOne 于 2025 年 1 月 21 日已对规则引擎相关接口全面升级，新版本修改七层加速规则接口详情请参考 [ModifyL7AccRule](https://cloud.tencent.com/document/product/1552/115818)。
<p style="color: red;">注意：自 2025 年 1 月 21 日起，旧版接口停止更新迭代，后续新增功能将仅在新版接口中提供，旧版接口支持的原有能力将不受影响。为避免在使用旧版接口时出现数据字段冲突，建议您尽早迁移到新版规则引擎接口。</p>
     */
  async ModifyRule(
    req: ModifyRuleRequest,
    cb?: (error: string, rep: ModifyRuleResponse) => void
  ): Promise<ModifyRuleResponse> {
    return this.request("ModifyRule", req, cb)
  }

  /**
   * 通过本接口查询用户创建的多通道安全加速网关列表。支持翻页。
   */
  async DescribeMultiPathGateways(
    req: DescribeMultiPathGatewaysRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewaysResponse) => void
  ): Promise<DescribeMultiPathGatewaysResponse> {
    return this.request("DescribeMultiPathGateways", req, cb)
  }

  /**
   * 查询单个自定义组的详细信息，包含组内全量条目（通过 Limit/Offset 分页返回）。DescribeCustomGroups 列表接口每组最多返回前 500 个条目，如需获取全量条目，请使用本接口。GroupId 可通过 CreateCustomGroup 创建时返回或 DescribeCustomGroups 查询获取。
   */
  async DescribeCustomGroup(
    req: DescribeCustomGroupRequest,
    cb?: (error: string, rep: DescribeCustomGroupResponse) => void
  ): Promise<DescribeCustomGroupResponse> {
    return this.request("DescribeCustomGroup", req, cb)
  }

  /**
   * 查询站点下的 API 服务。
   */
  async DescribeSecurityAPIService(
    req: DescribeSecurityAPIServiceRequest,
    cb?: (error: string, rep: DescribeSecurityAPIServiceResponse) => void
  ): Promise<DescribeSecurityAPIServiceResponse> {
    return this.request("DescribeSecurityAPIService", req, cb)
  }

  /**
   * 您可以用本接口批量删除 DNS 记录。
   */
  async DeleteDnsRecords(
    req: DeleteDnsRecordsRequest,
    cb?: (error: string, rep: DeleteDnsRecordsResponse) => void
  ): Promise<DeleteDnsRecordsResponse> {
    return this.request("DeleteDnsRecords", req, cb)
  }

  /**
   * 查询自定义错误页列表。
   */
  async DescribeCustomErrorPages(
    req: DescribeCustomErrorPagesRequest,
    cb?: (error: string, rep: DescribeCustomErrorPagesResponse) => void
  ): Promise<DescribeCustomErrorPagesResponse> {
    return this.request("DescribeCustomErrorPages", req, cb)
  }

  /**
   * 修改Web&Bot安全配置。
   */
  async ModifySecurityPolicy(
    req: ModifySecurityPolicyRequest,
    cb?: (error: string, rep: ModifySecurityPolicyResponse) => void
  ): Promise<ModifySecurityPolicyResponse> {
    return this.request("ModifySecurityPolicy", req, cb)
  }

  /**
   * 通过本接口查询接入多通道安全加速网关的线路。包括直连、EdgeOne 四层代理线路、自定义线路。
   */
  async DescribeMultiPathGatewayLine(
    req: DescribeMultiPathGatewayLineRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewayLineResponse) => void
  ): Promise<DescribeMultiPathGatewayLineResponse> {
    return this.request("DescribeMultiPathGatewayLine", req, cb)
  }

  /**
   * 本接口用于删除[规则引擎](https://cloud.tencent.com/document/product/1552/70901)的规则，支持批量删除。
   */
  async DeleteL7AccRules(
    req: DeleteL7AccRulesRequest,
    cb?: (error: string, rep: DeleteL7AccRulesResponse) => void
  ): Promise<DeleteL7AccRulesResponse> {
    return this.request("DeleteL7AccRules", req, cb)
  }

  /**
   * 将未绑定套餐的站点绑定到已有套餐
   */
  async BindZoneToPlan(
    req: BindZoneToPlanRequest,
    cb?: (error: string, rep: BindZoneToPlanResponse) => void
  ): Promise<BindZoneToPlanResponse> {
    return this.request("BindZoneToPlan", req, cb)
  }

  /**
   * 本接口（DescribeDDoSAttackEvent）用于查询DDoS攻击事件列表。
   */
  async DescribeDDoSAttackEvent(
    req: DescribeDDoSAttackEventRequest,
    cb?: (error: string, rep: DescribeDDoSAttackEventResponse) => void
  ): Promise<DescribeDDoSAttackEventResponse> {
    return this.request("DescribeDDoSAttackEvent", req, cb)
  }

  /**
   * 用于删除四层代理转发规则，支持单条或者批量操作。
   */
  async DeleteL4ProxyRules(
    req: DeleteL4ProxyRulesRequest,
    cb?: (error: string, rep: DeleteL4ProxyRulesResponse) => void
  ): Promise<DeleteL4ProxyRulesResponse> {
    return this.request("DeleteL4ProxyRules", req, cb)
  }

  /**
   * 创建自定义响应页面。
   */
  async CreateCustomizeErrorPage(
    req: CreateCustomizeErrorPageRequest,
    cb?: (error: string, rep: CreateCustomizeErrorPageResponse) => void
  ): Promise<CreateCustomizeErrorPageResponse> {
    return this.request("CreateCustomizeErrorPage", req, cb)
  }

  /**
   * 修改加速域名信息
   */
  async ModifyAccelerationDomain(
    req: ModifyAccelerationDomainRequest,
    cb?: (error: string, rep: ModifyAccelerationDomainResponse) => void
  ): Promise<ModifyAccelerationDomainResponse> {
    return this.request("ModifyAccelerationDomain", req, cb)
  }

  /**
   * 用于创建四层代理实例。
   */
  async CreateL4Proxy(
    req: CreateL4ProxyRequest,
    cb?: (error: string, rep: CreateL4ProxyResponse) => void
  ): Promise<CreateL4ProxyResponse> {
    return this.request("CreateL4Proxy", req, cb)
  }

  /**
     * 当您的套餐绑定的站点数，或配置的 Web 防护 - 自定义规则 - 精准匹配策略的规则数，或 Web 防护 - 速率限制 - 精准速率限制模块的规则数达到套餐允许的配额上限，可以通过该接口增购对应配额。
> 该接口该仅支持企业版套餐。
     */
  async IncreasePlanQuota(
    req: IncreasePlanQuotaRequest,
    cb?: (error: string, rep: IncreasePlanQuotaResponse) => void
  ): Promise<IncreasePlanQuotaResponse> {
    return this.request("IncreasePlanQuota", req, cb)
  }

  /**
   * 该接口用于修改 API 资源。
   */
  async ModifySecurityAPIResource(
    req: ModifySecurityAPIResourceRequest,
    cb?: (error: string, rep: ModifySecurityAPIResourceResponse) => void
  ): Promise<ModifySecurityAPIResourceResponse> {
    return this.request("ModifySecurityAPIResource", req, cb)
  }

  /**
   * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [修改四层代理实例状态](https://cloud.tencent.com/document/product/1552/103408) 。
   */
  async ModifyApplicationProxyStatus(
    req: ModifyApplicationProxyStatusRequest,
    cb?: (error: string, rep: ModifyApplicationProxyStatusResponse) => void
  ): Promise<ModifyApplicationProxyStatusResponse> {
    return this.request("ModifyApplicationProxyStatus", req, cb)
  }

  /**
   * 删除负载均衡实例，若负载均衡示例被其他服务（例如：四层代理等）引用的时候，示例无法被删除，需要先解除引用关系。负载均衡功能内测中，如您需要使用请 [联系我们](https://cloud.tencent.com/online-service)。
   */
  async DeleteLoadBalancer(
    req: DeleteLoadBalancerRequest,
    cb?: (error: string, rep: DeleteLoadBalancerResponse) => void
  ): Promise<DeleteLoadBalancerResponse> {
    return this.request("DeleteLoadBalancer", req, cb)
  }

  /**
     * 创建推理服务域名，用于通过自定义域名访问推理服务，一个推理服务下最多支持创建 5 个自定义域名。
创建成功后，还需完成以下步骤，域名才能正常对外提供访问：
1. 校验域名 CNAME 配置状态，请参考 [CheckCnameStatus](https://cloud.tencent.com/document/api/1552/94491) 接口；
2. 验证归属权，请参考 [VerifyOwnership](https://cloud.tencent.com/document/api/1552/98879) 接口；
3. 配置域名证书，请参考 [ModifyHostsCertificate](https://cloud.tencent.com/document/api/1552/80764) 接口。
     */
  async CreateInferenceDomain(
    req: CreateInferenceDomainRequest,
    cb?: (error: string, rep: CreateInferenceDomainResponse) => void
  ): Promise<CreateInferenceDomainResponse> {
    return this.request("CreateInferenceDomain", req, cb)
  }

  /**
     * 本接口用于查询七层域名业务按照指定维度的 topN 数据。
注意：
1. 本接口查询数据有 10 分钟左右延迟，建议拉取当前时间 10 分钟以前的数据。
2. 本接口默认返回防护后的流量请求数据，用户可在 `Filters.mitigatedByWebSecurity` 中自定义查询已防护缓释的数据。
     */
  async DescribeTopL7AnalysisData(
    req: DescribeTopL7AnalysisDataRequest,
    cb?: (error: string, rep: DescribeTopL7AnalysisDataResponse) => void
  ): Promise<DescribeTopL7AnalysisDataResponse> {
    return this.request("DescribeTopL7AnalysisData", req, cb)
  }

  /**
   * 创建并部署边缘函数至 EdgeOne 的边缘节点。
   */
  async CreateFunction(
    req: CreateFunctionRequest,
    cb?: (error: string, rep: CreateFunctionResponse) => void
  ): Promise<CreateFunctionResponse> {
    return this.request("CreateFunction", req, cb)
  }

  /**
   * 本接口为旧版，如需调用请尽快迁移至新版，新版接口中将四层代理实例列表的查询和四层转发规则的查询拆分成两个接口，详情请参考 [查询四层代理实例列表](https://cloud.tencent.com/document/product/1552/103413) 和 [查询四层代理转发规则列表](https://cloud.tencent.com/document/product/1552/103412)。
   */
  async DescribeApplicationProxies(
    req: DescribeApplicationProxiesRequest,
    cb?: (error: string, rep: DescribeApplicationProxiesResponse) => void
  ): Promise<DescribeApplicationProxiesResponse> {
    return this.request("DescribeApplicationProxies", req, cb)
  }

  /**
   * 本接口用于查询回源限速限制，该功能白名单内测中。
   */
  async DescribePrefetchOriginLimit(
    req: DescribePrefetchOriginLimitRequest,
    cb?: (error: string, rep: DescribePrefetchOriginLimitResponse) => void
  ): Promise<DescribePrefetchOriginLimitResponse> {
    return this.request("DescribePrefetchOriginLimit", req, cb)
  }

  /**
     * 通过本接口创建 EdgeOne 日志库，创建时需要指定站点（`ZoneId`）、数据地区（`Area`）、日志类型（`LogType`）和日志留存时长（`RetentionDays`），创建成功会返回日志集 ID（`LogStoreId`）。
同一 `ZoneId` 在同一 `LogType` + `Area` 组合下，只允许创建一个日志库。
     */
  async CreateLogStore(
    req: CreateLogStoreRequest,
    cb?: (error: string, rep: CreateLogStoreResponse) => void
  ): Promise<CreateLogStoreResponse> {
    return this.request("CreateLogStore", req, cb)
  }

  /**
   * 通过本接口修改多通道安全加速网关信息，如名称、网关 ID、IP、端口等。
   */
  async ModifyMultiPathGateway(
    req: ModifyMultiPathGatewayRequest,
    cb?: (error: string, rep: ModifyMultiPathGatewayResponse) => void
  ): Promise<ModifyMultiPathGatewayResponse> {
    return this.request("ModifyMultiPathGateway", req, cb)
  }

  /**
   * 用于创建共享 CNAME，该功能白名单内测中。
   */
  async CreateSharedCNAME(
    req: CreateSharedCNAMERequest,
    cb?: (error: string, rep: CreateSharedCNAMEResponse) => void
  ): Promise<CreateSharedCNAMEResponse> {
    return this.request("CreateSharedCNAME", req, cb)
  }

  /**
   * 本接口用于多通道安全加速网关回源 IP 网段发生变更时，确认已将最新回源 IP 网段更新至源站防火墙。
   */
  async ConfirmMultiPathGatewayOriginACL(
    req: ConfirmMultiPathGatewayOriginACLRequest,
    cb?: (error: string, rep: ConfirmMultiPathGatewayOriginACLResponse) => void
  ): Promise<ConfirmMultiPathGatewayOriginACLResponse> {
    return this.request("ConfirmMultiPathGatewayOriginACL", req, cb)
  }

  /**
   * 查询 JavaScript 注入规则。
   */
  async DescribeSecurityJSInjectionRule(
    req: DescribeSecurityJSInjectionRuleRequest,
    cb?: (error: string, rep: DescribeSecurityJSInjectionRuleResponse) => void
  ): Promise<DescribeSecurityJSInjectionRuleResponse> {
    return this.request("DescribeSecurityJSInjectionRule", req, cb)
  }

  /**
   * 本接口用于修改指定 KV 命名空间的属性信息，当前支持修改命名空间描述。
   */
  async ModifyEdgeKVNamespace(
    req: ModifyEdgeKVNamespaceRequest,
    cb?: (error: string, rep: ModifyEdgeKVNamespaceResponse) => void
  ): Promise<ModifyEdgeKVNamespaceResponse> {
    return this.request("ModifyEdgeKVNamespace", req, cb)
  }

  /**
     * 本接口为旧版本创建规则引擎接口，EdgeOne 于 2025 年 1 月 21 日已对规则引擎相关接口全面升级，新版本创建七层加速规则接口详情请参考 [CreateL7AccRules](https://cloud.tencent.com/document/product/1552/115822)。
<p style="color: red;">注意：自 2025 年 1 月 21 日起，旧版接口停止更新迭代，后续新增功能将仅在新版接口中提供，旧版接口支持的原有能力将不受影响。为避免在使用旧版接口时出现数据字段冲突，建议您尽早迁移到新版规则引擎接口。</p>
     */
  async CreateRule(
    req: CreateRuleRequest,
    cb?: (error: string, rep: CreateRuleResponse) => void
  ): Promise<CreateRuleResponse> {
    return this.request("CreateRule", req, cb)
  }

  /**
     * 在版本管理模式下，用于创建指定配置组的新版本。

配置内容有两种提交方式，请根据待提交版本配置的大小通过 InputType 参数指定：

- InputType 为 Content（或不传）：仅适用于不超过 10 MB 的配置，通过本接口的 Content 参数直接提交版本配置。
- InputType 为 UploadId：适用于不超过 20 MB 的配置，一般在配置文件大小超过 10 MB 时使用。需先调用创建站点大配置文件上传链接接口（CreateLargeContentUpload）获取临时上传链接（UploadUrl）和上传编号（UploadId），并参考该接口出参 UploadUrl 的上传指引完成配置文件上传；上传完成后，将该接口返回的 UploadId 传入本接口的 UploadId 参数以完成创建指定配置组的新版本。
     */
  async CreateConfigGroupVersion(
    req: CreateConfigGroupVersionRequest,
    cb?: (error: string, rep: CreateConfigGroupVersionResponse) => void
  ): Promise<CreateConfigGroupVersionResponse> {
    return this.request("CreateConfigGroupVersion", req, cb)
  }

  /**
   * 检查资源是否存在
   */
  async CheckResource(
    req?: CheckResourceRequest,
    cb?: (error: string, rep: CheckResourceResponse) => void
  ): Promise<CheckResourceResponse> {
    return this.request("CheckResource", req, cb)
  }

  /**
   * 用于查询四层代理实例列表。
   */
  async DescribeL4Proxy(
    req: DescribeL4ProxyRequest,
    cb?: (error: string, rep: DescribeL4ProxyResponse) => void
  ): Promise<DescribeL4ProxyResponse> {
    return this.request("DescribeL4Proxy", req, cb)
  }

  /**
     * 通过本接口修改日志库。
根据站点ID （ZoneId）和日志库 ID（LogStoreId）可指定修改对应日志库的配置，待修改的日志库 ID 可通过 `DescribeLogStores` 接口进行查询。
当前可支持修改日志库内日志留存时长（RetentionDays）。
     */
  async ModifyLogStore(
    req: ModifyLogStoreRequest,
    cb?: (error: string, rep: ModifyLogStoreResponse) => void
  ): Promise<ModifyLogStoreResponse> {
    return this.request("ModifyLogStore", req, cb)
  }

  /**
     * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [修改四层代理实例
](https://cloud.tencent.com/document/product/1552/103411) 。
     */
  async ModifyApplicationProxy(
    req: ModifyApplicationProxyRequest,
    cb?: (error: string, rep: ModifyApplicationProxyResponse) => void
  ): Promise<ModifyApplicationProxyResponse> {
    return this.request("ModifyApplicationProxy", req, cb)
  }

  /**
     * EdgeOne 为您提供 CNAME、NS 和无域名接入三种接入方式，您需要先通过此接口完成站点创建。CNAME 和 NS 接入站点的场景可参考 [从零开始快速接入 EdgeOne](https://cloud.tencent.com/document/product/1552/87601); 无域名接入的场景可参考 [快速启用四层代理服务](https://cloud.tencent.com/document/product/1552/96051)。

> 建议您在账号下已存在套餐时调用本接口创建站点，请在入参时传入 PlanId ，直接将站点绑定至该套餐；不传入 PlanId 时，创建出来的站点会处于未激活状态，无法正常服务，您需要通过 [BindZoneToPlan](https://cloud.tencent.com/document/product/1552/83042) 完成套餐绑定之后，站点才可正常提供服务 。若您当前没有可绑定的套餐时，请前往控制台购买套餐完成站点创建。
     */
  async CreateZone(
    req: CreateZoneRequest,
    cb?: (error: string, rep: CreateZoneResponse) => void
  ): Promise<CreateZoneResponse> {
    return this.request("CreateZone", req, cb)
  }

  /**
   * 查询安全策略配置模板列表
   */
  async DescribeWebSecurityTemplates(
    req: DescribeWebSecurityTemplatesRequest,
    cb?: (error: string, rep: DescribeWebSecurityTemplatesResponse) => void
  ): Promise<DescribeWebSecurityTemplatesResponse> {
    return this.request("DescribeWebSecurityTemplates", req, cb)
  }

  /**
   * 本接口为旧版，EdgeOne 已对规则引擎相关接口全面升级，详情请参考 [RuleEngineAction](https://cloud.tencent.com/document/product/1552/80721#RuleEngineAction)。
   */
  async DescribeRulesSetting(
    req?: DescribeRulesSettingRequest,
    cb?: (error: string, rep: DescribeRulesSettingResponse) => void
  ): Promise<DescribeRulesSettingResponse> {
    return this.request("DescribeRulesSetting", req, cb)
  }

  /**
   * 查询当前账户可用套餐信息列表
   */
  async DescribeAvailablePlans(
    req?: DescribeAvailablePlansRequest,
    cb?: (error: string, rep: DescribeAvailablePlansResponse) => void
  ): Promise<DescribeAvailablePlansResponse> {
    return this.request("DescribeAvailablePlans", req, cb)
  }

  /**
   * 创建推理服务，支持设置服务名称、监听端口、容器镜像配置和资源配置，创建成功后提供推理访问地址。
   */
  async CreateInferenceService(
    req: CreateInferenceServiceRequest,
    cb?: (error: string, rep: CreateInferenceServiceResponse) => void
  ): Promise<CreateInferenceServiceResponse> {
    return this.request("CreateInferenceService", req, cb)
  }

  /**
   * 查询套餐信息列表，支持分页。
   */
  async DescribePlans(
    req: DescribePlansRequest,
    cb?: (error: string, rep: DescribePlansResponse) => void
  ): Promise<DescribePlansResponse> {
    return this.request("DescribePlans", req, cb)
  }

  /**
   * 创建客户端认证选项。
   */
  async CreateSecurityClientAttester(
    req: CreateSecurityClientAttesterRequest,
    cb?: (error: string, rep: CreateSecurityClientAttesterResponse) => void
  ): Promise<CreateSecurityClientAttesterResponse> {
    return this.request("CreateSecurityClientAttester", req, cb)
  }

  /**
     * 本接口用于管理站点级自定义变量，支持创建、修改和删除变量定义及变量运算。提交的列表将覆盖对应的现有配置；如需清空配置，请传入空列表。未传入的配置项保持不变。变量定义和变量运算的默认值均为空。

规则级自定义变量相关操作，请调用 CreateL7AccRules 或 ModifyL7AccRule 接口。
     */
  async ModifyZoneCustomVariables(
    req: ModifyZoneCustomVariablesRequest,
    cb?: (error: string, rep: ModifyZoneCustomVariablesResponse) => void
  ): Promise<ModifyZoneCustomVariablesResponse> {
    return this.request("ModifyZoneCustomVariables", req, cb)
  }

  /**
   * 本接口用于关闭站点的源站防护功能。停用后，相关资源不再仅使用「源站防护」提供的回源 IP 网段请求您的源站，同时停止发送回源 IP 网段更新通知。
   */
  async DisableOriginACL(
    req: DisableOriginACLRequest,
    cb?: (error: string, rep: DisableOriginACLResponse) => void
  ): Promise<DisableOriginACLResponse> {
    return this.request("DisableOriginACL", req, cb)
  }

  /**
   * 修改套餐配置。目前仅支持修改预付费套餐的自动续费开关。
   */
  async ModifyPlan(
    req: ModifyPlanRequest,
    cb?: (error: string, rep: ModifyPlanResponse) => void
  ): Promise<ModifyPlanResponse> {
    return this.request("ModifyPlan", req, cb)
  }

  /**
   * 删除指定的内容标识符。该功能仅白名单开放。
   */
  async DeleteContentIdentifier(
    req: DeleteContentIdentifierRequest,
    cb?: (error: string, rep: DeleteContentIdentifierResponse) => void
  ): Promise<DeleteContentIdentifierResponse> {
    return this.request("DeleteContentIdentifier", req, cb)
  }

  /**
   * 本接口用于查询边缘函数的副本列表。
   */
  async DescribeFunctionReplicas(
    req: DescribeFunctionReplicasRequest,
    cb?: (error: string, rep: DescribeFunctionReplicasResponse) => void
  ): Promise<DescribeFunctionReplicasResponse> {
    return this.request("DescribeFunctionReplicas", req, cb)
  }

  /**
   * 批量修改加速域名状态
   */
  async ModifyAccelerationDomainStatuses(
    req: ModifyAccelerationDomainStatusesRequest,
    cb?: (error: string, rep: ModifyAccelerationDomainStatusesResponse) => void
  ): Promise<ModifyAccelerationDomainStatusesResponse> {
    return this.request("ModifyAccelerationDomainStatuses", req, cb)
  }

  /**
   * 查询推理硬件规格列表，返回各规格的 CPU、内存、GPU 和显存等配置，创建服务时可从中选择所需规格。
   */
  async DescribeInferenceHardwareSpecifications(
    req: DescribeInferenceHardwareSpecificationsRequest,
    cb?: (error: string, rep: DescribeInferenceHardwareSpecificationsResponse) => void
  ): Promise<DescribeInferenceHardwareSpecificationsResponse> {
    return this.request("DescribeInferenceHardwareSpecifications", req, cb)
  }

  /**
   * 查询边缘函数触发规则列表，支持按照规则 ID、函数 ID、规则描述等条件进行过滤。
   */
  async DescribeFunctionRules(
    req: DescribeFunctionRulesRequest,
    cb?: (error: string, rep: DescribeFunctionRulesResponse) => void
  ): Promise<DescribeFunctionRulesResponse> {
    return this.request("DescribeFunctionRules", req, cb)
  }

  /**
   * 通过本接口删除实时日志投递任务。
   */
  async DeleteRealtimeLogDeliveryTask(
    req: DeleteRealtimeLogDeliveryTaskRequest,
    cb?: (error: string, rep: DeleteRealtimeLogDeliveryTaskResponse) => void
  ): Promise<DeleteRealtimeLogDeliveryTaskResponse> {
    return this.request("DeleteRealtimeLogDeliveryTask", req, cb)
  }

  /**
   * 创建 JavaScript 注入规则。
   */
  async CreateSecurityJSInjectionRule(
    req: CreateSecurityJSInjectionRuleRequest,
    cb?: (error: string, rep: CreateSecurityJSInjectionRuleResponse) => void
  ): Promise<CreateSecurityJSInjectionRuleResponse> {
    return this.request("CreateSecurityJSInjectionRule", req, cb)
  }

  /**
   * 用于开启，关闭站点。
   */
  async ModifyZoneStatus(
    req: ModifyZoneStatusRequest,
    cb?: (error: string, rep: ModifyZoneStatusResponse) => void
  ): Promise<ModifyZoneStatusResponse> {
    return this.request("ModifyZoneStatus", req, cb)
  }

  /**
   * 本接口用于在[规则引擎](https://cloud.tencent.com/document/product/1552/70901)中创建规则，支持批量创建。
   */
  async CreateL7AccRules(
    req: CreateL7AccRulesRequest,
    cb?: (error: string, rep: CreateL7AccRulesResponse) => void
  ): Promise<CreateL7AccRulesResponse> {
    return this.request("CreateL7AccRules", req, cb)
  }

  /**
   * DescribePurgeTasks 用于查询提交的 URL 刷新、目录刷新记录及执行进度，通过 CreatePurgeTasks 接口提交的任务均可通过此接口进行查询。
   */
  async DescribePurgeTasks(
    req: DescribePurgeTasksRequest,
    cb?: (error: string, rep: DescribePurgeTasksResponse) => void
  ): Promise<DescribePurgeTasksResponse> {
    return this.request("DescribePurgeTasks", req, cb)
  }

  /**
   * 修改推理服务，支持更新监听端口、请求路径、容器镜像、资源配置和描述信息，仅传入的参数会被修改，未传入的参数保持不变。
   */
  async ModifyInferenceService(
    req: ModifyInferenceServiceRequest,
    cb?: (error: string, rep: ModifyInferenceServiceResponse) => void
  ): Promise<ModifyInferenceServiceResponse> {
    return this.request("ModifyInferenceService", req, cb)
  }

  /**
   * 通过本接口查询多通道安全加速网关详情。如名称、网关 ID、IP、端口、类型等。
   */
  async DescribeMultiPathGateway(
    req: DescribeMultiPathGatewayRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewayResponse) => void
  ): Promise<DescribeMultiPathGatewayResponse> {
    return this.request("DescribeMultiPathGateway", req, cb)
  }

  /**
     * 本接口为旧版本删除规则引擎接口，EdgeOne 于 2025 年 1 月 21 日已对规则引擎相关接口全面升级，新版本删除七层加速规则接口详情请参考 [DeleteL7AccRules](https://cloud.tencent.com/document/product/1552/115821)。
<p style="color: red;">注意：自 2025 年 1 月 21 日起，旧版接口停止更新迭代，后续新增功能将仅在新版接口中提供，旧版接口支持的原有能力将不受影响。为避免在使用旧版接口时出现数据字段冲突，建议您尽早迁移到新版规则引擎接口。</p>
     */
  async DeleteRules(
    req: DeleteRulesRequest,
    cb?: (error: string, rep: DeleteRulesResponse) => void
  ): Promise<DeleteRulesResponse> {
    return this.request("DeleteRules", req, cb)
  }

  /**
   * 用于删除 API 服务。
   */
  async DeleteSecurityAPIService(
    req: DeleteSecurityAPIServiceRequest,
    cb?: (error: string, rep: DeleteSecurityAPIServiceResponse) => void
  ): Promise<DeleteSecurityAPIServiceResponse> {
    return this.request("DeleteSecurityAPIService", req, cb)
  }

  /**
   * 通过本接口删除多通道安全加速网关，包括自有网关和云上网关。
   */
  async DeleteMultiPathGateway(
    req: DeleteMultiPathGatewayRequest,
    cb?: (error: string, rep: DeleteMultiPathGatewayResponse) => void
  ): Promise<DeleteMultiPathGatewayResponse> {
    return this.request("DeleteMultiPathGateway", req, cb)
  }

  /**
   * 删除自定义响应页面。
   */
  async DeleteCustomErrorPage(
    req: DeleteCustomErrorPageRequest,
    cb?: (error: string, rep: DeleteCustomErrorPageResponse) => void
  ): Promise<DeleteCustomErrorPageResponse> {
    return this.request("DeleteCustomErrorPage", req, cb)
  }

  /**
     * 操作边缘函数运行环境，支持环境变量的相关设置。
设置环境变量后，可在函数代码和函数副本代码中使用，具体参考 [边缘函数引入环境变量](https://cloud.tencent.com/document/product/1552/109151#0151fd9a-8b0e-407b-ae37-54553a60ded6)。
     */
  async HandleFunctionRuntimeEnvironment(
    req: HandleFunctionRuntimeEnvironmentRequest,
    cb?: (error: string, rep: HandleFunctionRuntimeEnvironmentResponse) => void
  ): Promise<HandleFunctionRuntimeEnvironmentResponse> {
    return this.request("HandleFunctionRuntimeEnvironment", req, cb)
  }

  /**
   * 该接口用于修改 API 服务。
   */
  async ModifySecurityAPIService(
    req: ModifySecurityAPIServiceRequest,
    cb?: (error: string, rep: ModifySecurityAPIServiceResponse) => void
  ): Promise<ModifySecurityAPIServiceResponse> {
    return this.request("ModifySecurityAPIService", req, cb)
  }

  /**
   * 修改内容标识符，仅支持修改描述。该功能仅白名单开放。
   */
  async ModifyContentIdentifier(
    req: ModifyContentIdentifierRequest,
    cb?: (error: string, rep: ModifyContentIdentifierResponse) => void
  ): Promise<ModifyContentIdentifierResponse> {
    return this.request("ModifyContentIdentifier", req, cb)
  }

  /**
   * 删除安全策略配置模板
   */
  async DeleteWebSecurityTemplate(
    req: DeleteWebSecurityTemplateRequest,
    cb?: (error: string, rep: DeleteWebSecurityTemplateResponse) => void
  ): Promise<DeleteWebSecurityTemplateResponse> {
    return this.request("DeleteWebSecurityTemplate", req, cb)
  }

  /**
   * 创建自定义组。自定义组用于集中管理一组可复用的匹配条目，例如可以将多个 JA3/JA4 TLS 指纹保存为一个 TLS 指纹组，并在安全规则中直接引用该组，从而避免在多条规则中重复维护相同的指纹列表。
   */
  async CreateCustomGroup(
    req: CreateCustomGroupRequest,
    cb?: (error: string, rep: CreateCustomGroupResponse) => void
  ): Promise<CreateCustomGroupResponse> {
    return this.request("CreateCustomGroup", req, cb)
  }

  /**
   * 查询安全防护配置详情。
   */
  async DescribeSecurityPolicy(
    req: DescribeSecurityPolicyRequest,
    cb?: (error: string, rep: DescribeSecurityPolicyResponse) => void
  ): Promise<DescribeSecurityPolicyResponse> {
    return this.request("DescribeSecurityPolicy", req, cb)
  }

  /**
   * 删除客户端认证选项。
   */
  async DeleteSecurityClientAttester(
    req: DeleteSecurityClientAttesterRequest,
    cb?: (error: string, rep: DeleteSecurityClientAttesterResponse) => void
  ): Promise<DeleteSecurityClientAttesterResponse> {
    return this.request("DeleteSecurityClientAttester", req, cb)
  }

  /**
   * 查询指定站点下的 KV 命名空间列表，支持分页、排序和条件过滤。返回命名空间的基本信息、存储容量使用情况以及被引用关系。若查询不到数据，则返回空数组。
   */
  async DescribeEdgeKVNamespaces(
    req: DescribeEdgeKVNamespacesRequest,
    cb?: (error: string, rep: DescribeEdgeKVNamespacesResponse) => void
  ): Promise<DescribeEdgeKVNamespacesResponse> {
    return this.request("DescribeEdgeKVNamespaces", req, cb)
  }

  /**
     * 查询源站防护 IP 段控制域详细信息，包含版本号和具体IP网段信息等。
标准控制域和精简控制域主要区别在于提供的 IP 段数量差异，后者数量更少,但是使用上有些限制，具体限制请咨询产品。具体格式说明如下：
标准控制域：
<li>gaz：标准全球控制域；</li>
<li>mlc：标准中国控制域；</li>
<li>emc：标准海外(全球不含中国)控制域；</li>
精简控制域控制域：
<li>plat-gaz：精简全球控制域；</li>
<li>plat-mlc：精简中国控制域；</li>
<li>plat-emc：精简海外(全球不含中国)控制域；</li>
<li>plat-specific-gaz：定制版控全球可用区制域；</li>
<li>plat-specific-mlc：定制版控中国大陆可用区控制域；</li>
<li>plat-specific-emc：定制版控全球（不含中国大陆）可用区控制域；</li>
缩写说明：
<li>gaz：Global AZ Availability Zone;</li>
<li>mlc：mainlandChina;</li>
<li>emc：Exclude mainlandChina.</li>
     */
  async DescribeAvailableOriginACLFamily(
    req: DescribeAvailableOriginACLFamilyRequest,
    cb?: (error: string, rep: DescribeAvailableOriginACLFamilyResponse) => void
  ): Promise<DescribeAvailableOriginACLFamilyResponse> {
    return this.request("DescribeAvailableOriginACLFamily", req, cb)
  }

  /**
   * 修改边缘函数触发规则的优先级。
   */
  async ModifyFunctionRulePriority(
    req: ModifyFunctionRulePriorityRequest,
    cb?: (error: string, rep: ModifyFunctionRulePriorityResponse) => void
  ): Promise<ModifyFunctionRulePriorityResponse> {
    return this.request("ModifyFunctionRulePriority", req, cb)
  }

  /**
   * 本接口用于删除指定的 KV 命名空间。删除后命名空间内的所有键值对数据将被清空且不可恢复。若命名空间正被边缘函数引用，需先解除绑定关系后方可删除。
   */
  async DeleteEdgeKVNamespace(
    req: DeleteEdgeKVNamespaceRequest,
    cb?: (error: string, rep: DeleteEdgeKVNamespaceResponse) => void
  ): Promise<DeleteEdgeKVNamespaceResponse> {
    return this.request("DeleteEdgeKVNamespace", req, cb)
  }

  /**
   * 通过本接口修改接入多通道安全加速网关的密钥，客户基于接入密钥签名接入多通道安全加速网关，修改后原密钥失效。
   */
  async ModifyMultiPathGatewaySecretKey(
    req: ModifyMultiPathGatewaySecretKeyRequest,
    cb?: (error: string, rep: ModifyMultiPathGatewaySecretKeyResponse) => void
  ): Promise<ModifyMultiPathGatewaySecretKeyResponse> {
    return this.request("ModifyMultiPathGatewaySecretKey", req, cb)
  }

  /**
     * 本接口为旧版本查询规则引擎规则接口，EdgeOne 于 2025 年 1 月 21 日已对规则引擎相关接口全面升级，新版本查询七层加速规则接口详情请参考  [DescribeL7AccRules](https://cloud.tencent.com/document/product/1552/115820)。
<p style="color: red;">注意：自 2025 年 1 月 21 日起，旧版接口停止更新迭代，后续新增功能将仅在新版接口中提供，旧版接口支持的原有能力将不受影响。为避免在使用旧版接口时出现数据字段冲突，建议您尽早迁移到新版规则引擎接口。</p>
     */
  async DescribeRules(
    req: DescribeRulesRequest,
    cb?: (error: string, rep: DescribeRulesResponse) => void
  ): Promise<DescribeRulesResponse> {
    return this.request("DescribeRules", req, cb)
  }

  /**
   * 针对指定实时日志投递任务（task-id），在对应的腾讯云 CLS 日志主题中创建投递日志字段对应的键值索引。如果您在腾讯云 CLS 已经创建索引，本接口将采用合并的方式追加索引。
   */
  async CreateCLSIndex(
    req: CreateCLSIndexRequest,
    cb?: (error: string, rep: CreateCLSIndexResponse) => void
  ): Promise<CreateCLSIndexResponse> {
    return this.request("CreateCLSIndex", req, cb)
  }

  /**
   * 在版本管理模式下，用于查询生产/测试环境的版本发布历史。版本管理功能内测中，当前仅白名单开放。
   */
  async DescribeDeployHistory(
    req: DescribeDeployHistoryRequest,
    cb?: (error: string, rep: DescribeDeployHistoryResponse) => void
  ): Promise<DescribeDeployHistoryResponse> {
    return this.request("DescribeDeployHistory", req, cb)
  }

  /**
   * 本接口为旧版，如需调用请尽快迁移至新版 [创建四层代理实例](https://cloud.tencent.com/document/product/1552/103417) 。
   */
  async CreateApplicationProxy(
    req: CreateApplicationProxyRequest,
    cb?: (error: string, rep: CreateApplicationProxyResponse) => void
  ): Promise<CreateApplicationProxyResponse> {
    return this.request("CreateApplicationProxy", req, cb)
  }

  /**
   * 获取源站组列表
   */
  async DescribeOriginGroup(
    req: DescribeOriginGroupRequest,
    cb?: (error: string, rep: DescribeOriginGroupResponse) => void
  ): Promise<DescribeOriginGroupResponse> {
    return this.request("DescribeOriginGroup", req, cb)
  }

  /**
     * 本接口用于站点首次开启源站防护，启用后 EdgeOne 将会使用特定的回源 IP 网段为七层加速域名/四层代理实例回源。
本接口支持两种模式：**自动纳入防护模式** 和 **指定加入防护模式** 。<li>当使用 **自动纳入防护模式** 时（L7EnableMode/L4EnableMode 取值为 all），会实时的将站点下的加速域名列表和四层代理实例自动加入到源站防护列表中，无需人工干预；</li><li>当使用 **指定加入防护模式** 时（L7EnableMode/L4EnableMode 取值为 specific），需要人工指定期望加入到源站防护的资源，未指定的资源不会加入到源站防护列表中。如果有资源调整的需求，需要通过主动调用 ModifyOriginACL 接口来进行调整。</li>

指定加入防护模式使用说明：
<li>单次支持提交的七层加速域名的数量最大为 200，四层代理实例的数量最大为 100，支持七层加速域名/四层代理实例混合提交，总实例个数最大为 200;</li>
<li>当需要启用超过 200 个资源时，需要先通过本接口配置第一个分片的资源，再通过 ModifyOriginACL 接口进行分片配置。例如：需要加入 500 个七层加速域名，先使用本接口设置 200 个域名，再通过 ModifyOriginACL 接口分两次配置剩余的 300 个域名，每次上限不超过 200 个。</li>

注意：
- 开启的时候对开白的账户支持选择其他回源 IP 网段版本，例如精简版，来达到使用更少的 IP 网段回源效果。
- 调用本接口视为同意 [源站防护启用特别约定](https://cloud.tencent.com/document/product/1552/120141)；
- 回源 IP 网段会不定期变更，EdgeOne 将在回源 IP 网段变更前 14 天、前 7 天、前 3 天和前 1 天分别通过站内信、短信、邮件等一种或多种方式发起通知，为了能正常收到回源 IP 网段的变更通知，请务必确保您在 [腾讯云消息中心控制台](https://console.cloud.tencent.com/message)内，已勾选边缘安全加速平台 EO 的产品服务相关消息通知，并配置正确的消息接收人。配置方式请参考 [消息订阅管理](https://cloud.tencent.com/document/product/567/43476)。
     */
  async EnableOriginACL(
    req: EnableOriginACLRequest,
    cb?: (error: string, rep: EnableOriginACLResponse) => void
  ): Promise<EnableOriginACLResponse> {
    return this.request("EnableOriginACL", req, cb)
  }

  /**
   * 本接口（DescribeDDoSAttackTopData）用于查询DDoS攻击Top数据。
   */
  async DescribeDDoSAttackTopData(
    req: DescribeDDoSAttackTopDataRequest,
    cb?: (error: string, rep: DescribeDDoSAttackTopDataResponse) => void
  ): Promise<DescribeDDoSAttackTopDataResponse> {
    return this.request("DescribeDDoSAttackTopData", req, cb)
  }

  /**
   * 创建负载均衡实例。详情请参考 [快速创建负载均衡实例](https://cloud.tencent.com/document/product/1552/104223)。负载均衡功能内测中，如您需要使用请 [联系我们](https://cloud.tencent.com/online-service)。
   */
  async CreateLoadBalancer(
    req: CreateLoadBalancerRequest,
    cb?: (error: string, rep: CreateLoadBalancerResponse) => void
  ): Promise<CreateLoadBalancerResponse> {
    return this.request("CreateLoadBalancer", req, cb)
  }

  /**
   * 本接口用于查询多通道安全加速网关实例与回源 IP 网段的绑定关系，以及回源 IP 网段详情。若 MultiPathGatewayNextOriginACL 字段有返回值，则需要将最新的回源 IP 网段同步到源站防火墙配置中。
   */
  async DescribeMultiPathGatewayOriginACL(
    req: DescribeMultiPathGatewayOriginACLRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewayOriginACLResponse) => void
  ): Promise<DescribeMultiPathGatewayOriginACLResponse> {
    return this.request("DescribeMultiPathGatewayOriginACL", req, cb)
  }

  /**
   * 根据即时转码模板名字、模板类型或唯一标识，获取即时转码模板详情列表。返回结果包含符合条件的所有用户自定义模板及预置模板。
   */
  async DescribeJustInTimeTranscodeTemplates(
    req: DescribeJustInTimeTranscodeTemplatesRequest,
    cb?: (error: string, rep: DescribeJustInTimeTranscodeTemplatesResponse) => void
  ): Promise<DescribeJustInTimeTranscodeTemplatesResponse> {
    return this.request("DescribeJustInTimeTranscodeTemplates", req, cb)
  }

  /**
     * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [修改四层代理转发规则
](https://cloud.tencent.com/document/product/1552/103410) 。
     */
  async ModifyApplicationProxyRule(
    req: ModifyApplicationProxyRuleRequest,
    cb?: (error: string, rep: ModifyApplicationProxyRuleResponse) => void
  ): Promise<ModifyApplicationProxyRuleResponse> {
    return this.request("ModifyApplicationProxyRule", req, cb)
  }

  /**
   * 查询站点规则引擎操作可用的定制配置列表。
   */
  async DescribeAvailableCustomActionsForRuleEngine(
    req: DescribeAvailableCustomActionsForRuleEngineRequest,
    cb?: (error: string, rep: DescribeAvailableCustomActionsForRuleEngineResponse) => void
  ): Promise<DescribeAvailableCustomActionsForRuleEngineResponse> {
    return this.request("DescribeAvailableCustomActionsForRuleEngine", req, cb)
  }

  /**
   * 本接口用于查询[站点加速](https://cloud.tencent.com/document/product/1552/96193)全局配置。
   */
  async DescribeL7AccSetting(
    req: DescribeL7AccSettingRequest,
    cb?: (error: string, rep: DescribeL7AccSettingResponse) => void
  ): Promise<DescribeL7AccSettingResponse> {
    return this.request("DescribeL7AccSetting", req, cb)
  }

  /**
   * 创建源站组，以源站组的方式管理业务源站。此处配置的源站组可于**添加加速域名**和**四层代理**等功能中引用。
   */
  async CreateOriginGroup(
    req: CreateOriginGroupRequest,
    cb?: (error: string, rep: CreateOriginGroupResponse) => void
  ): Promise<CreateOriginGroupResponse> {
    return this.request("CreateOriginGroup", req, cb)
  }

  /**
   * 查询推理 API Token 列表，返回 Token 的 ID、名称、内容和创建时间，支持分页查询。
   */
  async DescribeInferenceAPITokens(
    req: DescribeInferenceAPITokensRequest,
    cb?: (error: string, rep: DescribeInferenceAPITokensResponse) => void
  ): Promise<DescribeInferenceAPITokensResponse> {
    return this.request("DescribeInferenceAPITokens", req, cb)
  }

  /**
     * 即时转码已经提供了预置转码模板，满足大部分的需求。如果有个性化的转码需求，可以通过本接口创建自定义的转码模板，最多可创建100个自定义转码模板。
为了确保即时转码效果的一致性，避免因 EO 缓存或 M3U8 分片处理过程中的模板变更导致视频输出异常，模板在创建后不可进行修改。
即时转码详细能力了解：[EdgeOne视频即时处理功能介绍](https://cloud.tencent.com/document/product/1552/111927)。
     */
  async CreateJustInTimeTranscodeTemplate(
    req: CreateJustInTimeTranscodeTemplateRequest,
    cb?: (error: string, rep: CreateJustInTimeTranscodeTemplateResponse) => void
  ): Promise<CreateJustInTimeTranscodeTemplateResponse> {
    return this.request("CreateJustInTimeTranscodeTemplate", req, cb)
  }

  /**
   * 本接口用于回源 IP 网段发生变更时，确认已将最新回源 IP 网段更新至源站防火墙。确认已更新至最新的回源 IP 网段后，相关变更通知将会停止推送。
   */
  async ConfirmOriginACLUpdate(
    req: ConfirmOriginACLUpdateRequest,
    cb?: (error: string, rep: ConfirmOriginACLUpdateResponse) => void
  ): Promise<ConfirmOriginACLUpdateResponse> {
    return this.request("ConfirmOriginACLUpdate", req, cb)
  }

  /**
   * 在版本管理模式下，用于版本发布，可通过 EnvId 将版本发布至测试环境或生产环境。版本管理功能内测中，当前仅白名单开放。
   */
  async DeployConfigGroupVersion(
    req: DeployConfigGroupVersionRequest,
    cb?: (error: string, rep: DeployConfigGroupVersionResponse) => void
  ): Promise<DeployConfigGroupVersionResponse> {
    return this.request("DeployConfigGroupVersion", req, cb)
  }

  /**
   * 查询共享CNAME列表，支持模糊搜索、分页、排序等。
   */
  async DescribeSharedCNAME(
    req: DescribeSharedCNAMERequest,
    cb?: (error: string, rep: DescribeSharedCNAMEResponse) => void
  ): Promise<DescribeSharedCNAMEResponse> {
    return this.request("DescribeSharedCNAME", req, cb)
  }

  /**
   * 本接口为旧版，EdgeOne 已对规则引擎相关接口全面升级，可通过 [DescribeL7AccSetting](https://cloud.tencent.com/document/product/1552/115819) 和 [DescribeL7AccRules](https://cloud.tencent.com/document/product/1552/115820) 来获取域名的详细配置。
   */
  async DescribeHostsSetting(
    req: DescribeHostsSettingRequest,
    cb?: (error: string, rep: DescribeHostsSettingResponse) => void
  ): Promise<DescribeHostsSettingResponse> {
    return this.request("DescribeHostsSetting", req, cb)
  }

  /**
   * 查询指定策略模板的绑定关系列表。
   */
  async DescribeSecurityTemplateBindings(
    req: DescribeSecurityTemplateBindingsRequest,
    cb?: (error: string, rep: DescribeSecurityTemplateBindingsResponse) => void
  ): Promise<DescribeSecurityTemplateBindingsResponse> {
    return this.request("DescribeSecurityTemplateBindings", req, cb)
  }

  /**
   * 用于删除四层代理实例。
   */
  async DeleteL4Proxy(
    req: DeleteL4ProxyRequest,
    cb?: (error: string, rep: DeleteL4ProxyResponse) => void
  ): Promise<DeleteL4ProxyResponse> {
    return this.request("DeleteL4Proxy", req, cb)
  }

  /**
   * 用于加速域名绑定或解绑共享 CNAME，该功能白名单内测中。
   */
  async BindSharedCNAME(
    req: BindSharedCNAMERequest,
    cb?: (error: string, rep: BindSharedCNAMEResponse) => void
  ): Promise<BindSharedCNAMEResponse> {
    return this.request("BindSharedCNAME", req, cb)
  }

  /**
   * 本接口用于修改站点下各配置模块的工作模式。站点各配置模块可按照配置组维度开启「版本管理模式」或「即时生效模式」，详情请参考 [版本管理](https://cloud.tencent.com/document/product/1552/113690)。
   */
  async ModifyZoneWorkMode(
    req: ModifyZoneWorkModeRequest,
    cb?: (error: string, rep: ModifyZoneWorkModeResponse) => void
  ): Promise<ModifyZoneWorkModeResponse> {
    return this.request("ModifyZoneWorkMode", req, cb)
  }

  /**
   * 通过本接口修改实时日志投递任务配置。本接口有如下限制：<li>不支持修改实时日志投递任务目的地类型（TaskType）；</li><li>不支持修改数据投递类型（LogType）</li><li>不支持修改数据投递区域（Area）</li><li>当原实时日志投递任务的目的地为腾讯云 CLS 时，不支持修改目的地详细配置，如日志集、日志主题。</li>
   */
  async ModifyRealtimeLogDeliveryTask(
    req: ModifyRealtimeLogDeliveryTaskRequest,
    cb?: (error: string, rep: ModifyRealtimeLogDeliveryTaskResponse) => void
  ): Promise<ModifyRealtimeLogDeliveryTaskResponse> {
    return this.request("ModifyRealtimeLogDeliveryTask", req, cb)
  }

  /**
     * 本接口用于查询站点级自定义变量配置，包括变量定义和变量运算。未配置时，变量定义和变量运算均返回空列表。

如需查询规则级自定义变量，请调用 DescribeL7AccRules 接口。
     */
  async DescribeZoneCustomVariables(
    req: DescribeZoneCustomVariablesRequest,
    cb?: (error: string, rep: DescribeZoneCustomVariablesResponse) => void
  ): Promise<DescribeZoneCustomVariablesResponse> {
    return this.request("DescribeZoneCustomVariables", req, cb)
  }

  /**
   * 查询推理服务监控数据，支持 CPU、内存、GPU、显存使用率和实例数量等指标，可指定时间范围和聚合粒度，最多查询最近 30 天的数据。
   */
  async DescribeInferenceServiceMonitorData(
    req: DescribeInferenceServiceMonitorDataRequest,
    cb?: (error: string, rep: DescribeInferenceServiceMonitorDataResponse) => void
  ): Promise<DescribeInferenceServiceMonitorDataResponse> {
    return this.request("DescribeInferenceServiceMonitorData", req, cb)
  }

  /**
     * 本接口为旧版本查询源站防护接口，EdgeOne 于 2025 年 6 月 27 日已对源站防护相关接口全面升级，新版本查询源站防护接口详情请参考 [DescribeOriginACL](https://cloud.tencent.com/document/product/1552/120408)。

<p style="color: red;">注意：自 2025 年 6 月 27 日起，旧版接口停止更新迭代，后续新增功能将仅在新版接口中提供。为避免在使用旧版接口时出现数据字段冲突，建议您尽早迁移到新版源站防护接口。</p>
     */
  async DescribeOriginProtection(
    req: DescribeOriginProtectionRequest,
    cb?: (error: string, rep: DescribeOriginProtectionResponse) => void
  ): Promise<DescribeOriginProtectionResponse> {
    return this.request("DescribeOriginProtection", req, cb)
  }

  /**
   * 本接口用于日志分析统计结果查询。用户在检索语句后追加 SQL 聚合语句（[检索条件] | [SQL语句]），后端执行聚合并返回列式统计结果（列定义 + 数据行）。
   */
  async DescribeLogAnalysisStatistics(
    req: DescribeLogAnalysisStatisticsRequest,
    cb?: (error: string, rep: DescribeLogAnalysisStatisticsResponse) => void
  ): Promise<DescribeLogAnalysisStatisticsResponse> {
    return this.request("DescribeLogAnalysisStatistics", req, cb)
  }

  /**
     * 完成域名创建之后，您可以为域名配置自有证书，也可以使用 EdgeOne 为您提供的 [免费证书](https://cloud.tencent.com/document/product/1552/90437)。
如果您需要配置自有证书，请先将证书上传至 [SSL证书控制台](https://console.cloud.tencent.com/certoverview)，然后在本接口中传入对应的证书 ID。详情参考 [部署自有证书至 EdgeOne 域名
](https://cloud.tencent.com/document/product/1552/88874)。
     */
  async ModifyHostsCertificate(
    req: ModifyHostsCertificateRequest,
    cb?: (error: string, rep: ModifyHostsCertificateResponse) => void
  ): Promise<ModifyHostsCertificateResponse> {
    return this.request("ModifyHostsCertificate", req, cb)
  }

  /**
     * 当您的套餐需要延长有效期，可以通过该接口进行续费。套餐续费仅支持个人版，基础版，标准版套餐。
> 费用详情可参考 [套餐费用](https://cloud.tencent.com/document/product/1552/94158)
     */
  async RenewPlan(
    req: RenewPlanRequest,
    cb?: (error: string, rep: RenewPlanResponse) => void
  ): Promise<RenewPlanResponse> {
    return this.request("RenewPlan", req, cb)
  }

  /**
   * 本接口为旧版，EdgeOne 已对规则引擎相关接口全面升级，详情请参考 [DescribeL7AccSetting](https://cloud.tencent.com/document/product/1552/115819)。
   */
  async DescribeZoneSetting(
    req: DescribeZoneSettingRequest,
    cb?: (error: string, rep: DescribeZoneSettingResponse) => void
  ): Promise<DescribeZoneSettingResponse> {
    return this.request("DescribeZoneSetting", req, cb)
  }

  /**
   * 查询站点下的 API 资源。
   */
  async DescribeSecurityAPIResource(
    req: DescribeSecurityAPIResourceRequest,
    cb?: (error: string, rep: DescribeSecurityAPIResourceResponse) => void
  ): Promise<DescribeSecurityAPIResourceResponse> {
    return this.request("DescribeSecurityAPIResource", req, cb)
  }

  /**
   * 查询站点配置项导入结果接口，本接口用于站点配置导入接口（ImportZoneConfig）的结果查询。
   */
  async DescribeZoneConfigImportResult(
    req: DescribeZoneConfigImportResultRequest,
    cb?: (error: string, rep: DescribeZoneConfigImportResultResponse) => void
  ): Promise<DescribeZoneConfigImportResultResponse> {
    return this.request("DescribeZoneConfigImportResult", req, cb)
  }

  /**
   * 用于创建 API 服务。
   */
  async CreateSecurityAPIService(
    req: CreateSecurityAPIServiceRequest,
    cb?: (error: string, rep: CreateSecurityAPIServiceResponse) => void
  ): Promise<CreateSecurityAPIServiceResponse> {
    return this.request("CreateSecurityAPIService", req, cb)
  }

  /**
   * 删除指定自定义组。若该组已被规则引用，则不允许删除，请先解除引用关系。
   */
  async DeleteCustomGroup(
    req: DeleteCustomGroupRequest,
    cb?: (error: string, rep: DeleteCustomGroupResponse) => void
  ): Promise<DeleteCustomGroupResponse> {
    return this.request("DeleteCustomGroup", req, cb)
  }

  /**
   * 查询推理服务列表，支持按服务名称、服务 ID、状态过滤，返回服务的配置、运行状态、实例数和推理访问地址等信息。
   */
  async DescribeInferenceServices(
    req: DescribeInferenceServicesRequest,
    cb?: (error: string, rep: DescribeInferenceServicesResponse) => void
  ): Promise<DescribeInferenceServicesResponse> {
    return this.request("DescribeInferenceServices", req, cb)
  }

  /**
     * 本接口为旧版，如需调用请尽快迁移至新版，详情请参考 [创建四层代理转发规则
](https://cloud.tencent.com/document/product/1552/103416) 。
     */
  async CreateApplicationProxyRule(
    req: CreateApplicationProxyRuleRequest,
    cb?: (error: string, rep: CreateApplicationProxyRuleResponse) => void
  ): Promise<CreateApplicationProxyRuleResponse> {
    return this.request("CreateApplicationProxyRule", req, cb)
  }

  /**
   * 修改 JavaScript 注入规则。
   */
  async ModifySecurityJSInjectionRule(
    req: ModifySecurityJSInjectionRuleRequest,
    cb?: (error: string, rep: ModifySecurityJSInjectionRuleResponse) => void
  ): Promise<ModifySecurityJSInjectionRuleResponse> {
    return this.request("ModifySecurityJSInjectionRule", req, cb)
  }

  /**
   * 通过本接口查询接入多通道安全加速网关的密钥，客户基于接入密钥签名接入多通道安全加速网关。
   */
  async DescribeMultiPathGatewaySecretKey(
    req: DescribeMultiPathGatewaySecretKeyRequest,
    cb?: (error: string, rep: DescribeMultiPathGatewaySecretKeyResponse) => void
  ): Promise<DescribeMultiPathGatewaySecretKeyResponse> {
    return this.request("DescribeMultiPathGatewaySecretKey", req, cb)
  }

  /**
   * 修改安全 IP 组。
   */
  async ModifySecurityIPGroup(
    req: ModifySecurityIPGroupRequest,
    cb?: (error: string, rep: ModifySecurityIPGroupResponse) => void
  ): Promise<ModifySecurityIPGroupResponse> {
    return this.request("ModifySecurityIPGroup", req, cb)
  }

  /**
   * 查询边缘函数列表，支持函数 ID、函数名称、描述等条件的过滤。
   */
  async DescribeFunctions(
    req: DescribeFunctionsRequest,
    cb?: (error: string, rep: DescribeFunctionsResponse) => void
  ): Promise<DescribeFunctionsResponse> {
    return this.request("DescribeFunctions", req, cb)
  }

  /**
   * 删除站点。
   */
  async DeleteZone(
    req: DeleteZoneRequest,
    cb?: (error: string, rep: DeleteZoneResponse) => void
  ): Promise<DeleteZoneResponse> {
    return this.request("DeleteZone", req, cb)
  }

  /**
     * 本接口用以查询七层域名业务的回源时序数据。
您可以选择通过指定查询维度 <code>DimensionName</code> 进行分组查询，返回多组时序数据，详细指引与使用限制请参考 [如何使用 API 实现单次调用中的分组查询](https://cloud.tencent.com/document/product/1552/127501)。
     */
  async DescribeTimingL7OriginPullData(
    req: DescribeTimingL7OriginPullDataRequest,
    cb?: (error: string, rep: DescribeTimingL7OriginPullDataResponse) => void
  ): Promise<DescribeTimingL7OriginPullDataResponse> {
    return this.request("DescribeTimingL7OriginPullData", req, cb)
  }

  /**
     * 申请免费证书时，如果您需要通过使用 DNS 委派验证或者文件验证进行申请，您可以调用该接口来进行发起证书申请并根据申请方式来获取对应的验证内容。调用接口的顺序如下：
第一步：调用 ApplyFreeCertificate，指定申请免费证书的校验方式，获取验证内容；
第二步：为相应域名按照验证内容配置；
第三步：调用CheckFreeCertificateVerification 验证，验证通过后即完成免费证书申请；
第四步：调用ModifyHostsCertificate，下发域名证书为使用 EdgeOne 免费证书配置。

申请方式的介绍可参考文档：[免费证书申请说明](https://cloud.tencent.com/document/product/1552/90437) 
说明：
- 仅 CNAME 接入模式可调用该接口来指定免费证书申请方式。NS/DNSPod 托管接入模式都是使用自动验证来申请免费证书，无需调用该接口。
- 如果您需要切换免费证书验证方式，您可以重新调用本接口通过修改 VerificationMethod 字段来进行变更。
- 同个域名只能申请一本免费证书，在调用本接口后，后台会触发申请免费证书相关任务，您需要在2 天内，完成域名验证信息的相关配置，然后完成证书验证。
     */
  async ApplyFreeCertificate(
    req: ApplyFreeCertificateRequest,
    cb?: (error: string, rep: ApplyFreeCertificateResponse) => void
  ): Promise<ApplyFreeCertificateResponse> {
    return this.request("ApplyFreeCertificate", req, cb)
  }

  /**
   * 在版本管理模式下，用于查询环境信息，可获取环境 ID、类型、当前生效版本等。版本管理功能内测中，当前仅白名单开放。
   */
  async DescribeEnvironments(
    req: DescribeEnvironmentsRequest,
    cb?: (error: string, rep: DescribeEnvironmentsResponse) => void
  ): Promise<DescribeEnvironmentsResponse> {
    return this.request("DescribeEnvironments", req, cb)
  }

  /**
     * 接口已废弃，将于 2024 年 6 月 30 日停止服务。请使用 [查询安全 IP 组
](https://cloud.tencent.com/document/product/1552/105866) 接口。

查询 IP 组的配置信息，包括 IP 组名称、 IP 组内容、 IP 组归属站点。
     */
  async DescribeSecurityIPGroupInfo(
    req: DescribeSecurityIPGroupInfoRequest,
    cb?: (error: string, rep: DescribeSecurityIPGroupInfoResponse) => void
  ): Promise<DescribeSecurityIPGroupInfoResponse> {
    return this.request("DescribeSecurityIPGroupInfo", req, cb)
  }

  /**
     * 若您需要使用 Edgeone 产品，您需要通过此接口创建计费套餐。
> 创建套餐后，您需要通过 [CreateZone](https://cloud.tencent.com/document/product/1552/80719) 完成创建站点，绑定套餐的流程，Edgeone 才能正常提供服务。
     */
  async CreatePlan(
    req: CreatePlanRequest,
    cb?: (error: string, rep: CreatePlanResponse) => void
  ): Promise<CreatePlanResponse> {
    return this.request("CreatePlan", req, cb)
  }

  /**
   * 您可以用过本接口查看站点下的 DNS 记录信息，包括 DNS 记录名、记录类型以及记录内容等信息，支持指定过滤条件查询对应的 DNS 记录信息。
   */
  async DescribeDnsRecords(
    req: DescribeDnsRecordsRequest,
    cb?: (error: string, rep: DescribeDnsRecordsResponse) => void
  ): Promise<DescribeDnsRecordsResponse> {
    return this.request("DescribeDnsRecords", req, cb)
  }

  /**
   * 修改站点的独立 DDoS 防护。
   */
  async ModifyDDoSProtection(
    req: ModifyDDoSProtectionRequest,
    cb?: (error: string, rep: ModifyDDoSProtectionResponse) => void
  ): Promise<ModifyDDoSProtectionResponse> {
    return this.request("ModifyDDoSProtection", req, cb)
  }

  /**
     * 本接口用以创建日志分析下载任务，创建完成后可通过 DescribeLogAnalysisDownloadTasks 接口查询下载任务。
注意：
1.单次最多支持下载 5000万条日志。
2.日志文件将保留 3 天。
3.同时存在多个任务时将按照任务创建时间依次处理。
     */
  async CreateLogAnalysisDownloadTask(
    req: CreateLogAnalysisDownloadTaskRequest,
    cb?: (error: string, rep: CreateLogAnalysisDownloadTaskResponse) => void
  ): Promise<CreateLogAnalysisDownloadTaskResponse> {
    return this.request("CreateLogAnalysisDownloadTask", req, cb)
  }

  /**
     * 导入站点配置接口，本接口支持站点配置文件的快速导入，发起导入后接口会返回对应的任务 ID（TaskId），用户需通过查询站点配置导入结果接口（[DescribeZoneConfigImportResult](https://cloud.tencent.com/document/product/1552/113231)）获取本次导入任务执行的结果。

配置内容支持以下两种提交方式，请根据待导入配置内容的大小通过 InputType 参数指定：

- InputType 为 Content（或不传）：仅适用于不超过 10 MB 的配置，通过本接口的 Content 参数直接提交待导入的配置内容。
- InputType 为 UploadId：适用于不超过 20 MB 的配置，一般在配置文件大小超过 10 MB 时使用。需先调用创建站点大配置文件上传链接接口（CreateLargeContentUpload）获取临时上传链接（UploadUrl）和上传编号（UploadId），并参考该接口出参 UploadUrl 的上传指引完成配置文件上传；上传完成后，将该接口返回的 UploadId 传入本接口的 UploadId 参数以完成配置的导入。
     */
  async ImportZoneConfig(
    req: ImportZoneConfigRequest,
    cb?: (error: string, rep: ImportZoneConfigResponse) => void
  ): Promise<ImportZoneConfigResponse> {
    return this.request("ImportZoneConfig", req, cb)
  }

  /**
     * 本接口用于查询七层域名业务的时序数据。
注意：
1. 本接口查询数据有 10 分钟左右延迟，建议拉取当前时间 10 分钟以前的数据。
2. 本接口默认返回防护后的流量请求数据，用户可在 `Filters.mitigatedByWebSecurity` 中自定义查询已防护缓释的数据。
     */
  async DescribeTimingL7AnalysisData(
    req: DescribeTimingL7AnalysisDataRequest,
    cb?: (error: string, rep: DescribeTimingL7AnalysisDataResponse) => void
  ): Promise<DescribeTimingL7AnalysisDataResponse> {
    return this.request("DescribeTimingL7AnalysisData", req, cb)
  }

  /**
   * 通过本接口创建接入多通道安全加速网关的密钥，客户基于接入密钥签名接入多通道安全加速网关。每个站点下只有一个密钥，可用于接入该站点下的所有网关，可通过接口 DescribeMultiPathGatewaySecretKey 查询。
   */
  async CreateMultiPathGatewaySecretKey(
    req: CreateMultiPathGatewaySecretKeyRequest,
    cb?: (error: string, rep: CreateMultiPathGatewaySecretKeyResponse) => void
  ): Promise<CreateMultiPathGatewaySecretKeyResponse> {
    return this.request("CreateMultiPathGatewaySecretKey", req, cb)
  }

  /**
   * 修改自定义响应页面。
   */
  async ModifyCustomErrorPage(
    req: ModifyCustomErrorPageRequest,
    cb?: (error: string, rep: ModifyCustomErrorPageResponse) => void
  ): Promise<ModifyCustomErrorPageResponse> {
    return this.request("ModifyCustomErrorPage", req, cb)
  }

  /**
   * 查询四层代理实例下的转发规则列表。
   */
  async DescribeL4ProxyRules(
    req: DescribeL4ProxyRulesRequest,
    cb?: (error: string, rep: DescribeL4ProxyRulesResponse) => void
  ): Promise<DescribeL4ProxyRulesResponse> {
    return this.request("DescribeL4ProxyRules", req, cb)
  }

  /**
   * 本接口（DescribeDDoSAttackData）用于查询DDoS攻击时序数据。
   */
  async DescribeDDoSAttackData(
    req: DescribeDDoSAttackDataRequest,
    cb?: (error: string, rep: DescribeDDoSAttackDataResponse) => void
  ): Promise<DescribeDDoSAttackDataResponse> {
    return this.request("DescribeDDoSAttackData", req, cb)
  }

  /**
   * 用于删除共享 CNAME，该功能白名单内测中。
   */
  async DeleteSharedCNAME(
    req: DeleteSharedCNAMERequest,
    cb?: (error: string, rep: DeleteSharedCNAMEResponse) => void
  ): Promise<DeleteSharedCNAMEResponse> {
    return this.request("DeleteSharedCNAME", req, cb)
  }

  /**
   * 修改边缘函数与组件的绑定关系，支持绑定（bind）、覆盖绑定（bind-override）、解绑（unbind）和重置绑定（rebind）四种操作模式。通过指定操作类型和组件列表，可实现对函数组件绑定关系的管理。
   */
  async ModifyFunctionComponentBindings(
    req: ModifyFunctionComponentBindingsRequest,
    cb?: (error: string, rep: ModifyFunctionComponentBindingsResponse) => void
  ): Promise<ModifyFunctionComponentBindingsResponse> {
    return this.request("ModifyFunctionComponentBindings", req, cb)
  }

  /**
   * 您可以通过本接口批量修改 DNS 记录的状态，批量对记录进行开启和停用。
   */
  async ModifyDnsRecordsStatus(
    req: ModifyDnsRecordsStatusRequest,
    cb?: (error: string, rep: ModifyDnsRecordsStatusResponse) => void
  ): Promise<ModifyDnsRecordsStatusResponse> {
    return this.request("ModifyDnsRecordsStatus", req, cb)
  }

  /**
   * 删除推理 API Token，删除后该 Token 立即失效，使用其访问推理服务的请求将无法通过鉴权。
   */
  async DeleteInferenceAPIToken(
    req: DeleteInferenceAPITokenRequest,
    cb?: (error: string, rep: DeleteInferenceAPITokenResponse) => void
  ): Promise<DeleteInferenceAPITokenResponse> {
    return this.request("DeleteInferenceAPIToken", req, cb)
  }

  /**
     * 查询别称域名信息列表。
该功能仅企业版套餐支持，并且该功能当前仍在内测中，如需使用，请[联系我们](https://cloud.tencent.com/online-service?from=connect-us)。
     */
  async DescribeAliasDomains(
    req: DescribeAliasDomainsRequest,
    cb?: (error: string, rep: DescribeAliasDomainsResponse) => void
  ): Promise<DescribeAliasDomainsResponse> {
    return this.request("DescribeAliasDomains", req, cb)
  }

  /**
   * 本接口用于查询指定边缘函数的组件绑定列表，支持分页和条件过滤，返回绑定的组件类型、变量名及配置参数等详细信息。当前支持的绑定组件类型为 KV 命名空间（kv_namespace）。
   */
  async DescribeFunctionComponentBindings(
    req: DescribeFunctionComponentBindingsRequest,
    cb?: (error: string, rep: DescribeFunctionComponentBindingsResponse) => void
  ): Promise<DescribeFunctionComponentBindingsResponse> {
    return this.request("DescribeFunctionComponentBindings", req, cb)
  }

  /**
   * 用于查询指定推理服务的实例列表，常用于查看推理服务的部署实例及其运行状态。
   */
  async DescribeInferenceServiceInstances(
    req: DescribeInferenceServiceInstancesRequest,
    cb?: (error: string, rep: DescribeInferenceServiceInstancesResponse) => void
  ): Promise<DescribeInferenceServiceInstancesResponse> {
    return this.request("DescribeInferenceServiceInstances", req, cb)
  }

  /**
   * 本接口用于删除指定的边缘函数副本。
   */
  async DeleteFunctionReplica(
    req: DeleteFunctionReplicaRequest,
    cb?: (error: string, rep: DeleteFunctionReplicaResponse) => void
  ): Promise<DeleteFunctionReplicaResponse> {
    return this.request("DeleteFunctionReplica", req, cb)
  }

  /**
   * 通过本接口删除接入多通道安全加速网关的线路，仅自定义线路支持删除。
   */
  async DeleteMultiPathGatewayLine(
    req: DeleteMultiPathGatewayLineRequest,
    cb?: (error: string, rep: DeleteMultiPathGatewayLineResponse) => void
  ): Promise<DeleteMultiPathGatewayLineResponse> {
    return this.request("DeleteMultiPathGatewayLine", req, cb)
  }

  /**
   * 通过本接口查询计费数据。
   */
  async DescribeBillingData(
    req: DescribeBillingDataRequest,
    cb?: (error: string, rep: DescribeBillingDataResponse) => void
  ): Promise<DescribeBillingDataResponse> {
    return this.request("DescribeBillingData", req, cb)
  }

  /**
   * 根据站点 id 下唯一的模板标识，删除相应的即时转码模板。
   */
  async DeleteJustInTimeTranscodeTemplates(
    req: DeleteJustInTimeTranscodeTemplatesRequest,
    cb?: (error: string, rep: DeleteJustInTimeTranscodeTemplatesResponse) => void
  ): Promise<DeleteJustInTimeTranscodeTemplatesResponse> {
    return this.request("DeleteJustInTimeTranscodeTemplates", req, cb)
  }

  /**
   * 本接口用于向指定命名空间写入键值对数据，支持设置过期时间。若键已存在则覆盖原有值，若不存在则创建新键值对。
   */
  async EdgeKVPut(
    req: EdgeKVPutRequest,
    cb?: (error: string, rep: EdgeKVPutResponse) => void
  ): Promise<EdgeKVPutResponse> {
    return this.request("EdgeKVPut", req, cb)
  }

  /**
   * 查询推理服务指定一次部署的日志，返回日志内容和产生时间，支持按时间范围检索、分页和排序。
   */
  async DescribeInferenceServiceDeploymentLogs(
    req: DescribeInferenceServiceDeploymentLogsRequest,
    cb?: (error: string, rep: DescribeInferenceServiceDeploymentLogsResponse) => void
  ): Promise<DescribeInferenceServiceDeploymentLogsResponse> {
    return this.request("DescribeInferenceServiceDeploymentLogs", req, cb)
  }

  /**
   * 本接口查询边缘函数分析的时序数据。请注意本接口查询数据有 10 分钟左右延迟，建议拉取当前时间 10 分钟以前的数据。
   */
  async DescribeTimingFunctionAnalysisData(
    req: DescribeTimingFunctionAnalysisDataRequest,
    cb?: (error: string, rep: DescribeTimingFunctionAnalysisDataResponse) => void
  ): Promise<DescribeTimingFunctionAnalysisDataResponse> {
    return this.request("DescribeTimingFunctionAnalysisData", req, cb)
  }

  /**
   * 本接口用于定义站点完整配置的结构，仅供查阅。注意：调用本接口不返回实际数据。
   */
  async DummyParseZoneFullConfig(
    req?: DummyParseZoneFullConfigRequest,
    cb?: (error: string, rep: DummyParseZoneFullConfigResponse) => void
  ): Promise<DummyParseZoneFullConfigResponse> {
    return this.request("DummyParseZoneFullConfig", req, cb)
  }

  /**
   * 查询负载均衡实例下源站组健康状态。负载均衡功能内测中，如您需要使用请 [联系我们](https://cloud.tencent.com/online-service)。
   */
  async DescribeOriginGroupHealthStatus(
    req: DescribeOriginGroupHealthStatusRequest,
    cb?: (error: string, rep: DescribeOriginGroupHealthStatusResponse) => void
  ): Promise<DescribeOriginGroupHealthStatusResponse> {
    return this.request("DescribeOriginGroupHealthStatus", req, cb)
  }
}
