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
  DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse,
  DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse,
  DescribeCloudNativeAPIGatewayResponse,
  AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse,
  CustomGuardrailPolicyBinding,
  DescribeCloudNativeAPIGatewayMCPToolGroupResponse,
  AIGWRedisConfig,
  CustomGuardrailBindableResource,
  DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response,
  DescribeAIGWLLMModelBillingCatalogsResponse,
  AIGWIntentRoute,
  AIGWTimeWindowConfig,
  AIGWBasicCredentialConfig,
  AIGWGatewayVerifyOAuthConfig,
  AIGWConsumerGroupBrief,
  DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest,
  RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse,
  AIGWRerankMaxDocumentsConfig,
  KeyValue,
  AIGWLLMCacheConfig,
  CNAPIGwAIServiceSourceList,
  DescribeCloudNativeAPIGatewayCertificatesRequest,
  DeleteCloudNativeAPIGatewayResult,
  AIGWACLSubject,
  AIGWDBMappingConfig,
  CreateCloudNativeAPIGatewayMCPRouteRequest,
  DescribeCloudNativeAPIGatewayMCPToolListRequest,
  CreateCloudNativeAPIGatewayResponse,
  ModifyCloudNativeAPIGatewayLLMModelServiceRequest,
  CNAPIGwConsumerGroupList,
  ModifyCloudNativeAPIGatewayMCPServerRequest,
  AIGWMCPServerList,
  AIGWJWTCredentialConfig,
  DescribeCloudNativeAPIGatewayLLMModelPriceListRequest,
  DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest,
  AIGWOIDCAuthPluginConfig,
  ModifyCloudNativeAPIGatewayMCPToolRequest,
  CustomGuardrailPolicyFilter,
  CreateCloudNativeAPIGatewayLLMModelAPIRequest,
  DescribeCloudNativeAPIGatewayConsumerListRequest,
  DescribeAIGWCustomGuardrailCapabilitiesResponse,
  KongServiceWithRoutes,
  CreateCloudNativeAPIGatewayConsumerRequest,
  CloudNativeAPIGatewayLLMModelAPI,
  CustomGuardrailResourceRefInput,
  AIGWQuota,
  DeleteCloudNativeAPIGatewayMCPToolGroupRequest,
  AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse,
  ListCloudNativeAPIGatewayLLMModelAPI,
  DescribeCloudNativeAPIGatewayResult,
  AIGWLogDesensitizeConfig,
  AIGWQuotaSubItem,
  AIGWMCPSessionConfig,
  DeleteCloudNativeAPIGatewayLLMModelServiceResponse,
  DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest,
  AIGWIntentRouteRule,
  DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse,
  AIGWQuotaList,
  DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest,
  KongTarget,
  CustomGuardrailFieldMappingInput,
  AIGWCreateMCPRouteResult,
  KVMapping,
  ApplyCloudNativeAPIGatewayLLMCacheRequest,
  DescribeAIGWMAGListRequest,
  AIGWTokenLengthRoute,
  CreateAIGWLLMAutoRouteRecommendationResponse,
  DescribeCloudNativeAPIGatewayMCPToolVersionListRequest,
  CNAPIGwAIServiceSource,
  DescribeCloudNativeAPIGatewayAIQuotaResponse,
  CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest,
  RollbackCloudNativeAPIGatewayMCPToolVersionRequest,
  CreateAIGWCustomGuardrailPolicyRequest,
  DeleteCloudNativeAPIGatewaySecretKeyResponse,
  AddAIGWConsumerAuthToResourceResponse,
  DescribeCloudNativeAPIGatewayMCPToolRequest,
  AIGWQuotaDetail,
  AIGWCacheAwareRouteConfig,
  AIGWModifyAIServiceSourceResult,
  AIGWConsumerGroupAIQuotaAllocationResult,
  ModifyCloudNativeAPIGatewayMCPServerStatusRequest,
  AIGWIntentRouteTarget,
  AIGWUpstreamTLSConfig,
  CustomGuardrailFilterConfigPatch,
  CustomGuardrailHit,
  DescribeAIGWCustomGuardrailPolicyResult,
  AIGWSimpleSecretKey,
  ModifyAIGWLLMModelAPIIPRestrictionRequest,
  AIGWOfficialModelPriceItem,
  DescribeCloudNativeAPIGatewayLLMModelPriceListResponse,
  DescribeAIGWCustomGuardrailCapabilitiesRequest,
  CNAPIGwMCPToolImportResult,
  DescribeAIGWCustomGuardrailHitsRequest,
  AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest,
  DescribeCNGWServicesWithRoutesRequest,
  HostCertStatus,
  AIGWToolGroupToolListResult,
  DescribeCloudNativeAPIGatewayMCPRouteListRequest,
  ModifyCloudNativeAPIGatewayMCPServerResponse,
  CheckCloudNativeAPIGatewayMCPRouteMatchRequest,
  AIGWModelNameRoute,
  DeleteCloudNativeAPIGatewayConsumerRequest,
  InternetConfig,
  AIGWConsumerGroupAIQuotaListResult,
  KongServiceRoute,
  CNAPIGwMCPToolList,
  AIGWOAuthCredentialConfig,
  AIGWLLMModelBillingItemDefinition,
  DescribeAIGWConsumerGroupAIQuotaListResponse,
  DescribeAIGWLLMModelBillingCatalogsRequest,
  AIGWExactCacheConfig,
  DescribeCloudNativeAPIGatewayMCPToolVersionListResponse,
  AIGWMCPToolVersionList,
  DescribeCloudNativeAPIGatewayConsumerGroupResponse,
  DescribeCloudNativeAPIGatewayAIServiceSourceListRequest,
  DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest,
  BindCloudNativeAPIGatewaySecretKeyRequest,
  DeleteCloudNativeAPIGatewayMCPToolGroupResponse,
  AIGWLLMModelServiceSubRoute,
  AIGWForwardDesensitizeConfig,
  DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse,
  KongUserTagKV,
  AIGWQuotaRelationListItem,
  DescribeCloudNativeAPIGatewayMCPServerListResponse,
  ModifyAIGWLLMModelAPIIPRestrictionResponse,
  ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request,
  DeleteCloudNativeAPIGatewayLLMCacheResponse,
  AIGWModelPriceDefaultPrice,
  DescribeAIGWCustomGuardrailPolicyListRequest,
  RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest,
  DescribeAIGWCustomGuardrailPolicyResponse,
  AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest,
  AIGWGatewayVerifyConfig,
  CreateCloudNativeAPIGatewayMCPToolRequest,
  DescribeCloudNativeAPIGatewayLLMModelServicesResponse,
  DescribeCloudNativeAPIGatewaySecretKeyListResponse,
  AIGWLLMTokenUsageItem,
  DescribeCloudNativeAPIGatewayConsumerGroupListResponse,
  AIGWRouteSessionAffinityConfig,
  ModifyCloudNativeAPIGatewayCertificateResponse,
  AIGWFallbackServiceItem,
  DescribeCloudNativeAPIGatewayIPRestrictionRequest,
  AIGWLLMParamRewriteAction,
  DeleteCloudNativeAPIGatewayConsumerResponse,
  AIGWKVMatch,
  DescribeCloudNativeAPIGatewayMCPServerAuthResponse,
  ModifyCloudNativeAPIGatewayLLMModelPriceRequest,
  RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest,
  CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy,
  AddCloudNativeAPIGatewayConsumerInGroupResponse,
  AIGWRouteModelServiceConfig,
  AIGWTagFilter,
  DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest,
  DescribeAIGWCustomGuardrailPolicyRequest,
  DescribeCloudNativeAPIGatewayMCPServerListRequest,
  CNAPIGwSecretKey,
  ModifyCloudNativeAPIGatewayLLMModelAPIResponse,
  KongServicePreview,
  UpdateCloudNativeAPIGatewayMCPToolsResponse,
  AIGWMAGList,
  CreateCloudNativeAPIGatewayLLMModelServiceResponse,
  UpdateCloudNativeAPIGatewayMCPToolsRequest,
  RemoveCloudNativeAPIGatewayConsumerInGroupRequest,
  AIGWHeaderRule,
  InstanceTagInfo,
  AIGWLLMModelPriceBillingItem,
  CreateCloudNativeAPIGatewayMCPToolGroupResponse,
  CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse,
  AIGWCustomHeaderCredentialConfig,
  DescribeCloudNativeAPIGatewayCertificatesResponse,
  KongUpstreamInfo,
  ModifyCloudNativeAPIGatewayMCPServerACLRequest,
  CustomGuardrailPolicy,
  DeleteCloudNativeAPIGatewayMCPRouteResponse,
  DescribeAIGWCustomGuardrailPolicyListResponse,
  DescribeCloudNativeAPIGatewayConsumerResponse,
  KongCertificatesPreview,
  DefaultKongRoute,
  DeleteCloudNativeAPIGatewayMCPToolVersionResponse,
  ModifyCloudNativeAPIGatewayMCPToolACLResponse,
  KongRoutePreview,
  AIGWLoadBalanceConfig,
  CustomGuardrailSyncFailure,
  AIGWMCPUpstreamInfoDetail,
  AIGWToolGroup,
  CustomGuardrailAuthConfigPatch,
  CustomGuardrailFilterConfig,
  CustomGuardrailServiceConfigPatch,
  DescribeAIGWConsumerGroupAIQuotaAllocationResponse,
  AIGWMCPToolVersion,
  CustomGuardrailResourceRef,
  CreateCloudNativeAPIGatewayCertificateResponse,
  ModifyCloudNativeAPIGatewayAIServiceSourceResponse,
  AIGWLLMHealthCheckSetting,
  AIGWSensitiveWordRoute,
  DescribeCloudNativeAPIGatewayMCPServerACLRequest,
  AIGWCrossServiceFallbackConfig,
  AIGWLLMIPRestrictionResult,
  CreateCloudNativeAPIGatewaySecretKeyRequest,
  ModifyAIGWCustomGuardrailPolicyRequest,
  ModifyCloudNativeAPIGatewayMCPToolACLRequest,
  AIGWHealthCheckSetting,
  DeleteCloudNativeAPIGatewayMCPRouteRequest,
  DeleteCloudNativeAPIGatewayLLMModelPriceRequest,
  RemoveAIGWConsumerAuthFromResourceResponse,
  AddAIGWAuthResourceToConsumerResponse,
  AIGWModifyAIQuotaResult,
  DescribeCloudNativeAPIGatewayMCPToolVersionResponse,
  DeleteCloudNativeAPIGatewayAIQuotaRequest,
  ModifyCloudNativeAPIGatewayLLMModelServiceResponse,
  CNAPIGwMCPTool,
  ModifyCloudNativeAPIGatewayAIServiceSourceRequest,
  ModifyCloudNativeAPIGatewayMCPRouteRequest,
  DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse,
  DeleteCloudNativeAPIGatewayResponse,
  CreateCloudNativeAPIGatewayCertificateRequest,
  DescribeCloudNativeAPIGatewayAIServiceSourceListResponse,
  ModifyCloudNativeAPIGatewayResponse,
  AIGWMCPRoute,
  AIGWMCPToolACLListResult,
  ExportAIGWCustomGuardrailHitsResponse,
  AIGWAuthModelScopeItem,
  CustomGuardrailDecisionConfigInput,
  AIGWLLMParamRewriteCondition,
  CreateCloudNativeAPIGatewayLLMModelPriceResponse,
  CreateCloudNativeAPIGatewayAIQuotaRequest,
  UnbindCloudNativeAPIGatewaySecretKeyResponse,
  CustomGuardrailAuthConfigInput,
  AIGWTokenLengthRouteRule,
  CloudNativeAPIGatewayLLMModelService,
  RollbackCloudNativeAPIGatewayMCPToolVersionResponse,
  DescribeCloudNativeAPIGatewayCertificateDetailsRequest,
  CheckCloudNativeAPIGatewayMCPToolVersionExistResponse,
  CheckCloudNativeAPIGatewayMCPRouteMatchResponse,
  ModifyCloudNativeAPIGatewayMCPServerAuthRequest,
  DescribeAIGWConsumerGroupAIQuotaListRequest,
  AddCloudNativeAPIGatewayConsumerGroupAuthRequest,
  ModifyCloudNativeAPIGatewayMCPToolGroupRequest,
  AIGWLLMModelPriceProvider,
  DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request,
  CreateCloudNativeAPIGatewayMCPToolResponse,
  ModifyCloudNativeAPIGatewayMCPToolGroupResponse,
  DeleteCloudNativeAPIGatewayAIQuotaResponse,
  DeleteAIGWCustomGuardrailPolicyResponse,
  DescribeAIGWLLMModelAPIIPRestrictionResponse,
  DeleteCloudNativeAPIGatewayIPRestrictionResponse,
  DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse,
  CustomGuardrailScopeInput,
  CompareCloudNativeAPIGatewayMCPToolVersionResponse,
  ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response,
  CreateCloudNativeAPIGatewayRequest,
  AIGWMCPUpstreamInfo,
  DeleteCloudNativeAPIGatewayMCPToolRequest,
  CreateAIGWMAGRequest,
  DescribeAIGWCustomGuardrailCapabilitiesResult,
  AIGWGroupToolItem,
  DescribeCloudNativeAPIGatewaySecretKeyValueRequest,
  AIGWLatencyPriorityRouteRule,
  AIGWChangeSummary,
  DescribeAIGWLLMModelAPIIPRestrictionRequest,
  DescribeCloudNativeAPIGatewaySecretKeyResponse,
  AIGWLLMCacheConfigList,
  CreateCloudNativeAPIGatewayMCPServerRequest,
  ModifyCloudNativeAPIGatewaySecretKeyResponse,
  AIGWAllowedModel,
  CreateCloudNativeAPIGatewayConsumerGroupRequest,
  AIGWMCPToolDBParam,
  DescribeAIGWCustomGuardrailBindableResourcesResponse,
  AIGWLogConfig,
  CNAPIGwAIServiceSourceInfo,
  DescribeCloudNativeAPIGatewayLLMModelServiceResponse,
  ExportAIGWCustomGuardrailHitsResult,
  DescribeAIGWCustomGuardrailHitsResponse,
  ModifyCloudNativeAPIGatewayCertificateRequest,
  ModifyCloudNativeAPIGatewayMCPRouteResponse,
  CheckCloudNativeAPIGatewayAIQuotaConflictResponse,
  DescribeCloudNativeAPIGatewayConsumerGroupRequest,
  AIGWLLMParamRewriteConfigV2,
  AIGWQuotaAlarmStatistics,
  DeleteCloudNativeAPIGatewayLLMModelAPIRequest,
  DescribeCNGWServicesWithRoutesResponse,
  CustomGuardrailScope,
  DescribeCloudNativeAPIGatewayLLMModelAPIsRequest,
  CNAPIGwCreateCommonResult,
  CloudNativeAPIGatewayLLMModelServiceRoute,
  DeleteAIGWLLMCustomModelResponse,
  CNAPIGwConsumerGroup,
  AIGWMCPServerACLResult,
  RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse,
  CustomGuardrailCapabilityLimits,
  CheckCloudNativeAPIGatewayAIQuotaConflictRequest,
  CreateCloudNativeAPIGatewayAIServiceSourceResponse,
  AIGWLLMModelPriceTier,
  ModifyCloudNativeAPIGatewayMCPRouteStatusResponse,
  AIGWSmartBalanceConfig,
  DescribeCloudNativeAPIGatewayMCPToolACLListRequest,
  CustomGuardrailAuthConfig,
  ApplyCloudNativeAPIGatewayLLMCacheResponse,
  CustomGuardrailHitFilter,
  AIGWOIDCCredentialConfig,
  CreateCloudNativeAPIGatewayConsumerGroupResponse,
  RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest,
  DescribeCloudNativeAPIGatewayLLMModelAPIResponse,
  AIGWMCPRouteListResult,
  AddAIGWConsumerAuthToResourceRequest,
  RemoveAIGWConsumerAuthFromResourceRequest,
  ModifyAIGWCustomGuardrailPolicyResult,
  CustomGuardrailBehaviorConfig,
  DescribeCloudNativeAPIGatewayLLMCacheResponse,
  AIGWCacheAwareRouteCandidate,
  CheckCloudNativeAPIGatewayMCPToolVersionExistRequest,
  CustomGuardrailServiceConfig,
  DescribeCloudNativeAPIGatewayLLMCacheListResponse,
  DescribeCloudNativeAPIGatewayIPRestrictionResponse,
  DescribeCloudNativeAPIGatewayMCPToolVersionRequest,
  DescribeAIGWCustomGuardrailBindableResourcesRequest,
  DescribeCloudNativeAPIGatewayLLMModelServicesRequest,
  AddAIGWAuthResourceToConsumerRequest,
  CreateCloudNativeAPIGatewayMCPServerResponse,
  ModifyCloudNativeAPIGatewayMCPToolResponse,
  RemoveCloudNativeAPIGatewayConsumerInGroupResponse,
  AIGWConsumerModelScope,
  DescribeCloudNativeAPIGatewayLLMModelAPIsResponse,
  AIGWSemanticCacheConfig,
  DescribeCloudNativeAPIGatewayMCPServerACLResponse,
  ModifyCloudNativeAPIGatewayAIQuotaRequest,
  CertificateInfo,
  DescribeCloudNativeAPIGatewayConsumerListResponse,
  ModifyAIGWCustomGuardrailPolicyResponse,
  ModifyCloudNativeAPIGatewaySecretKeyRequest,
  CreateAIGWLLMAutoRouteRecommendationRequest,
  DeleteAIGWMAGRequest,
  AIGWMCPToolACLItem,
  CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest,
  DescribeCloudNativeAPIGatewayAIQuotaListRequest,
  ListCloudNativeAPIGatewayLLMModelService,
  AIGWLLMQuotaFallbackTrigger,
  CustomGuardrailFieldMappingPatch,
  AddCloudNativeAPIGatewayConsumerGroupAuthResponse,
  DescribeCloudNativeAPIGatewayRequest,
  KongCertificatesList,
  AIGWMCPRouteCheckResult,
  DeleteCloudNativeAPIGatewayMCPServerRequest,
  CloudNativeAPIGatewayLLMModelFallbackRule,
  ExportAIGWCustomGuardrailHitsRequest,
  CreateCloudNativeAPIGatewayMCPRouteResponse,
  DescribeAIGWMAGRequest,
  DeleteCloudNativeAPIGatewayAIServiceSourceResponse,
  DescribeCloudNativeAPIGatewayLLMModelAPIRequest,
  DeleteCloudNativeAPIGatewayLLMCacheRequest,
  CreateAIGWCustomGuardrailPolicyResponse,
  ModifyCloudNativeAPIGatewayConsumerGroupRequest,
  AIGWQueryParamCredentialConfig,
  AIGWPriorityScheduleConfig,
  AIGWMCPServerParamRewriteConfig,
  AIGWLatencyPriorityConfig,
  AIGWAISourceProbeInfo,
  DeleteAIGWLLMCustomModelRequest,
  ModifyCloudNativeAPIGatewayMCPToolStatusRequest,
  ModifyCloudNativeAPIGatewayConsumerResponse,
  CloudNativeAPIGatewayLLMModelParamCheckInfo,
  AIGWAKSKCredentialConfig,
  ModifyCloudNativeAPIGatewayRequest,
  DeleteCloudNativeAPIGatewayAIServiceSourceRequest,
  ModifyAIGWMAGResponse,
  DescribeCloudNativeAPIGatewayMCPServerAuthRequest,
  DeleteCloudNativeAPIGatewayLLMModelServiceRequest,
  AIGWLLMModelBillingCatalog,
  DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest,
  DeleteCloudNativeAPIGatewayConsumerGroupResponse,
  AIGWMAGInfo,
  DeleteCloudNativeAPIGatewayMCPToolVersionRequest,
  BindCloudNativeAPIGatewaySecretKeyResponse,
  CNAPIGwSecretKeyList,
  DeleteCloudNativeAPIGatewayMCPToolResponse,
  DescribeAIGWCustomGuardrailHitsResult,
  AIGWLLMModelBillingCatalogsResult,
  ModifyAIGWMAGRequest,
  AIGWOAuthAuthPluginConfig,
  DescribeCloudNativeAPIGatewayMCPToolResponse,
  CustomGuardrailBehaviorConfigInput,
  Filter,
  DeleteCloudNativeAPIGatewayIPRestrictionRequest,
  CustomGuardrailDecisionConfigPatch,
  CloudNativeAPIGatewayNodeConfig,
  AIGWLLMModelPriceCreationResult,
  AIGWLengthLimitConfig,
  DescribeCloudNativeAPIGatewayConsumerRequest,
  DescribeCloudNativeAPIGatewayLLMModelServiceRequest,
  APIKeyValidity,
  AIGWMCPServerParamRewriteRule,
  AIGWLLMParamRewriteRuleV2,
  ModifyCloudNativeAPIGatewayMCPServerAuthResponse,
  DeleteCloudNativeAPIGatewaySecretKeyRequest,
  CreateAIGWMAGResponse,
  DeleteCloudNativeAPIGatewayCertificateResponse,
  CNAPIGwConsumer,
  CreateCloudNativeAPIGatewayLLMModelPriceRequest,
  AIGWModelPriceTimePeriodItem,
  DescribeCloudNativeAPIGatewayMCPServerResponse,
  CreateCloudNativeAPIGatewayLLMModelServiceRequest,
  ModifyCloudNativeAPIGatewayAIQuotaResponse,
  ListFilter,
  CNAPIGwMCPToolParam,
  ModifyCloudNativeAPIGatewayMCPServerACLResponse,
  CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse,
  AIGWJWTAuthPluginConfig,
  CNAPIGwMCPToolImportTaskResult,
  RemoveAIGWAuthResourceFromConsumerResponse,
  AIGWModelRewriteRule,
  ModifyCloudNativeAPIGatewayLLMModelPriceResponse,
  CNAPIGwConsumerList,
  CustomGuardrailServiceConfigInput,
  InstancePort,
  CreateCloudNativeAPIGatewayAIQuotaResponse,
  ModifyCloudNativeAPIGatewayConsumerRequest,
  DescribeCloudNativeAPIGatewayConsumerGroupListRequest,
  CustomGuardrailFilterConfigInput,
  AIGWMCPServerAuthResult,
  AIGWMCPToolDBConfig,
  DeleteCloudNativeAPIGatewayMCPServerResponse,
  AIGWModelScope,
  CNAPIGwParseMCPToolsResult,
  CloudNativeAPIGatewayVpcConfig,
  DescribeAIGWMAGListResponse,
  CreateCloudNativeAPIGatewayMCPToolGroupRequest,
  DescribeCloudNativeAPIGatewayMCPRouteListResponse,
  AutoSecretKey,
  AIGWLLMCacheConfigStatistics,
  ModifyCloudNativeAPIGatewayMCPServerStatusResponse,
  DescribeAIGWConsumerGroupAIQuotaAllocationRequest,
  AIGWLLMResourceDimension,
  DescribeCloudNativeAPIGatewaySecretKeyListRequest,
  AIGWBearerTokenCredentialConfig,
  CNAPIGwAIServiceSourceAuth,
  DescribeKongIpRestrictionResult,
  RemoveAIGWAuthResourceFromConsumerRequest,
  AIGWVDBConfig,
  AIGWCommonResult,
  AIGWLLMModelPrice,
  DescribeCloudNativeAPIGatewayMCPToolACLListResponse,
  CustomGuardrailFieldMapping,
  AIGWLLMTokenUsageStatisticsResult,
  DeleteCloudNativeAPIGatewayCertificateRequest,
  DescribeAIGWMAGResponse,
  AIGWAutoRouteRule,
  AIGWModelTimeWindow,
  DeleteAIGWMAGResponse,
  DescribeCloudNativeAPIGatewayLLMCacheRequest,
  CompareCloudNativeAPIGatewayMCPToolVersionRequest,
  AIGWESConfig,
  AddCloudNativeAPIGatewayConsumerInGroupRequest,
  CreateCloudNativeAPIGatewayConsumerResponse,
  DescribeAIGWCustomGuardrailPolicyListResult,
  CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy,
  DeleteCloudNativeAPIGatewayLLMModelAPIResponse,
  KongCertificate,
  DeleteCloudNativeAPIGatewayRequest,
  DescribeCloudNativeAPIGatewayCertificateDetailsResponse,
  AIGWLLMTokenUsageListResult,
  DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse,
  CNAPIGwMCPToolPreview,
  AIGWLLMModelPriceListResult,
  ModifyCloudNativeAPIGatewayConsumerGroupResponse,
  DescribeCloudNativeAPIGatewayLLMCacheListRequest,
  DescribeCloudNativeAPIGatewayMCPToolGroupRequest,
  DescribeCloudNativeAPIGatewayAIQuotaRequest,
  DescribeCloudNativeAPIGatewaySecretKeyRequest,
  AIGWMCPServerRequestRewriteConfig,
  RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse,
  ModifyCloudNativeAPIGatewayMCPToolStatusResponse,
  CustomGuardrailBehaviorConfigPatch,
  ModifyCloudNativeAPIGatewayMCPRouteStatusRequest,
  AIGWLLMQuotaLimit,
  AIGWCustomDesensitizeRule,
  CreateAIGWCustomGuardrailPolicyResult,
  AIGWAutoRouteConfig,
  CreateCloudNativeAPIGatewayAIServiceSourceRequest,
  DeleteAIGWCustomGuardrailPolicyResult,
  DeleteCloudNativeAPIGatewayLLMModelPriceResponse,
  UnbindCloudNativeAPIGatewaySecretKeyRequest,
  AIGWTimeWindowRule,
  DescribeCloudNativeAPIGatewayMCPToolListResponse,
  AIGWMAGDetail,
  DeleteCloudNativeAPIGatewayConsumerGroupRequest,
  AIGWTopConsumersItem,
  DescribeCloudNativeAPIGatewayMCPServerRequest,
  DescribeAIGWCustomGuardrailBindableResourcesResult,
  DescribeCloudNativeAPIGatewayAIQuotaListResponse,
  DescribeCloudNativeAPIGatewaySecretKeyValueResponse,
  CreateCloudNativeAPIGatewayResult,
  CustomGuardrailDecisionConfig,
  CreateCloudNativeAPIGatewayLLMModelAPIResponse,
  AIGWMCPServer,
  DeleteAIGWCustomGuardrailPolicyRequest,
  ModifyCloudNativeAPIGatewayLLMModelAPIRequest,
  AIGWCAMCredentialConfig,
  CreateCloudNativeAPIGatewaySecretKeyResponse,
} from "./cngw_models"

/**
 * cngw client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("cngw.tencentcloudapi.com", "2023-04-18", clientConfig)
  }

  /**
   * 删除AI 网关消费者（被绑定到消费者组/密钥时需先解绑）。
   */
  async DeleteCloudNativeAPIGatewayConsumer(
    req: DeleteCloudNativeAPIGatewayConsumerRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayConsumerResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayConsumerResponse> {
    return this.request("DeleteCloudNativeAPIGatewayConsumer", req, cb)
  }

  /**
     * 查询AI网关配额

支持 ConsumerGroup 配额，返回 ConsumerGroupPath、ConsumerGroupActive 及实际用量；失效组的规则仍可查询。
     */
  async DescribeCloudNativeAPIGatewayAIQuota(
    req: DescribeCloudNativeAPIGatewayAIQuotaRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayAIQuotaResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayAIQuotaResponse> {
    return this.request("DescribeCloudNativeAPIGatewayAIQuota", req, cb)
  }

  /**
     * 查询指定模型 API 的 IP 黑白名单配置。已配置时返回启用状态、名单类型和地址列表。

在支持空名单回包的管控版本中，未配置 IP 黑白名单或网关不支持该能力时，返回 Enable=false、AddressList=[]，并省略 RestrictionType。
     */
  async DescribeAIGWLLMModelAPIIPRestriction(
    req: DescribeAIGWLLMModelAPIIPRestrictionRequest,
    cb?: (error: string, rep: DescribeAIGWLLMModelAPIIPRestrictionResponse) => void
  ): Promise<DescribeAIGWLLMModelAPIIPRestrictionResponse> {
    return this.request("DescribeAIGWLLMModelAPIIPRestriction", req, cb)
  }

  /**
   * 删除模型API 缓存策略
   */
  async DeleteCloudNativeAPIGatewayLLMCache(
    req: DeleteCloudNativeAPIGatewayLLMCacheRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayLLMCacheResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayLLMCacheResponse> {
    return this.request("DeleteCloudNativeAPIGatewayLLMCache", req, cb)
  }

  /**
     * 按一种业务资源类型分页查询绑定候选及 Route 占用情况。编辑策略时传 PolicyId 排除自身占用，选择时同时检查 Supported 和 Occupied。当前屏蔽的 Dify/Custom Agent、Legacy SSE MCP 不进入可绑定列表。创建策略时使用 ResourceId，不使用 RouteIds。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailBindableResources(
    req: DescribeAIGWCustomGuardrailBindableResourcesRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailBindableResourcesResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailBindableResourcesResponse> {
    return this.request("DescribeAIGWCustomGuardrailBindableResources", req, cb)
  }

  /**
   * 分页查询模型API缓存策略列表
   */
  async DescribeCloudNativeAPIGatewayLLMCacheList(
    req: DescribeCloudNativeAPIGatewayLLMCacheListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMCacheListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMCacheListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMCacheList", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async RollbackCloudNativeAPIGatewayMCPToolVersion(
    req: RollbackCloudNativeAPIGatewayMCPToolVersionRequest,
    cb?: (error: string, rep: RollbackCloudNativeAPIGatewayMCPToolVersionResponse) => void
  ): Promise<RollbackCloudNativeAPIGatewayMCPToolVersionResponse> {
    return this.request("RollbackCloudNativeAPIGatewayMCPToolVersion", req, cb)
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
   * 查看 MCP Server ACL
   */
  async DescribeCloudNativeAPIGatewayMCPServerACL(
    req: DescribeCloudNativeAPIGatewayMCPServerACLRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPServerACLResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPServerACLResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPServerACL", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async CheckCloudNativeAPIGatewayMCPToolVersionExist(
    req: CheckCloudNativeAPIGatewayMCPToolVersionExistRequest,
    cb?: (error: string, rep: CheckCloudNativeAPIGatewayMCPToolVersionExistResponse) => void
  ): Promise<CheckCloudNativeAPIGatewayMCPToolVersionExistResponse> {
    return this.request("CheckCloudNativeAPIGatewayMCPToolVersionExist", req, cb)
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
   * 创建AI 网关MCP Server
   */
  async ModifyCloudNativeAPIGatewayMCPServerStatus(
    req: ModifyCloudNativeAPIGatewayMCPServerStatusRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPServerStatusResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPServerStatusResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPServerStatus", req, cb)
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
   * 查询单个 LLM 模型服务详情。
   */
  async DescribeCloudNativeAPIGatewayLLMModelService(
    req: DescribeCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 查询 AI 网关 Token 用量汇总。网关版本不低于 3.9.8 且 Dimension=ConsumerGroup 时，按历史归属对日志并集去重统计；无节点筛选则查询全部成功归属且祖先集合非空的日志，不依赖当前组织目录候选。返回一份汇总，TopConsumers 为空数组。 网关版本不低于 3.9.8 时，所有支持维度的消费者组筛选统一为 ConsumerGroupId / ConsumerGroupName，均按历史归属查询；旧 OrganizationNodeId / OrganizationNodeName 筛选不再接受。
   */
  async DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics(
    req: DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics", req, cb)
  }

  /**
   * 创建MCP Tool分组
   */
  async CreateCloudNativeAPIGatewayMCPToolGroup(
    req: CreateCloudNativeAPIGatewayMCPToolGroupRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayMCPToolGroupResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayMCPToolGroupResponse> {
    return this.request("CreateCloudNativeAPIGatewayMCPToolGroup", req, cb)
  }

  /**
     * 查询AI配额配置列表

支持按 ConsumerGroup 查询组自身配额，默认仍只查询 Consumer；返回组路径、有效状态及实际用量。上下级关联配额请使用 DescribeAIGWConsumerGroupAIQuotaList。
     */
  async DescribeCloudNativeAPIGatewayAIQuotaList(
    req: DescribeCloudNativeAPIGatewayAIQuotaListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayAIQuotaListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayAIQuotaListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayAIQuotaList", req, cb)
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
     * 查询当前控制面支持的协议分类、业务资源类型、审核方向及限制。会校验网关版本和插件可用性。Limits 是能力说明，不等于创建/修改策略可配置的字段，也不是逐个数据面实例的实时状态。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailCapabilities(
    req: DescribeAIGWCustomGuardrailCapabilitiesRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailCapabilitiesResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailCapabilitiesResponse> {
    return this.request("DescribeAIGWCustomGuardrailCapabilities", req, cb)
  }

  /**
     * 检查AI网关配额是否冲突

支持 ConsumerGroup。只检查同网关、同资源、同配额类型和同周期的规则是否已存在，停用规则也占用组合；Result=true 表示冲突，不检查上下级分配预算。
     */
  async CheckCloudNativeAPIGatewayAIQuotaConflict(
    req: CheckCloudNativeAPIGatewayAIQuotaConflictRequest,
    cb?: (error: string, rep: CheckCloudNativeAPIGatewayAIQuotaConflictResponse) => void
  ): Promise<CheckCloudNativeAPIGatewayAIQuotaConflictResponse> {
    return this.request("CheckCloudNativeAPIGatewayAIQuotaConflict", req, cb)
  }

  /**
   * 创建AI网关模型单价配置
   */
  async CreateCloudNativeAPIGatewayLLMModelPrice(
    req: CreateCloudNativeAPIGatewayLLMModelPriceRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayLLMModelPriceResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayLLMModelPriceResponse> {
    return this.request("CreateCloudNativeAPIGatewayLLMModelPrice", req, cb)
  }

  /**
   * 批量导入从OpenAPI文件中解析的MCP Tools
   */
  async UpdateCloudNativeAPIGatewayMCPTools(
    req: UpdateCloudNativeAPIGatewayMCPToolsRequest,
    cb?: (error: string, rep: UpdateCloudNativeAPIGatewayMCPToolsResponse) => void
  ): Promise<UpdateCloudNativeAPIGatewayMCPToolsResponse> {
    return this.request("UpdateCloudNativeAPIGatewayMCPTools", req, cb)
  }

  /**
   * 消费者组添加授权资源
   */
  async AddCloudNativeAPIGatewayAuthResourceToConsumerGroup(
    req: AddCloudNativeAPIGatewayAuthResourceToConsumerGroupRequest,
    cb?: (error: string, rep: AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse) => void
  ): Promise<AddCloudNativeAPIGatewayAuthResourceToConsumerGroupResponse> {
    return this.request("AddCloudNativeAPIGatewayAuthResourceToConsumerGroup", req, cb)
  }

  /**
   * 查询已启用且当前引擎兼容的多模态模型计费目录，用于选择模型、计价单位及固定计费项。
   */
  async DescribeAIGWLLMModelBillingCatalogs(
    req: DescribeAIGWLLMModelBillingCatalogsRequest,
    cb?: (error: string, rep: DescribeAIGWLLMModelBillingCatalogsResponse) => void
  ): Promise<DescribeAIGWLLMModelBillingCatalogsResponse> {
    return this.request("DescribeAIGWLLMModelBillingCatalogs", req, cb)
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

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailPolicy(
    req: DescribeAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailPolicyResponse> {
    return this.request("DescribeAIGWCustomGuardrailPolicy", req, cb)
  }

  /**
     * 添加密钥与资源的引用关系接口
【消费者批量自动分配 API Key｜修改：内部并发/配额逻辑，字段不变】ResourceType=Consumer 时与批量预留共用实例写锁，单消费者绑定配额使用当前锁定读。仍按原 SecretKeyId、ResourceIds 绑定；消费者目标最多一个，单密钥不能同时绑定多个消费者，成功仍返回 Result=true。此入口不新增 OperationDenied.BatchKeyPending；该错误属于下述四个变更入口的保护逻辑。
【消费者 API Key 有效期 v1.0.7】禁止绑定已过期的私有消费者 ApiKey；锁内重读并校验最新期限与权限，凭证创建/重建携带最新截止时间。绑定不重置明文展示机会；KMS 期限支持受服务端同步能力限制。
     */
  async BindCloudNativeAPIGatewaySecretKey(
    req: BindCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: BindCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<BindCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("BindCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
   * 上传插件前置操作，获取COS相关信息
   */
  async DeleteCloudNativeAPIGatewayMCPRoute(
    req: DeleteCloudNativeAPIGatewayMCPRouteRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayMCPRouteResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayMCPRouteResponse> {
    return this.request("DeleteCloudNativeAPIGatewayMCPRoute", req, cb)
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
     * 先清理该策略的 Route 插件投影，再删除策略和绑定。清理失败返回 Result.Success=false，保留策略供排障后重试；不删除绑定的模型、MCP、Agent 或审核引擎服务。网关需满足最低版本 3.9.6，且已安装、启用并加载 cngw-ai-custom-guardrail。创建、修改、删除要求网关处于稳定 Running 状态，升级/回滚/撤销升级期间不能修改策略。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DeleteAIGWCustomGuardrailPolicy(
    req: DeleteAIGWCustomGuardrailPolicyRequest,
    cb?: (error: string, rep: DeleteAIGWCustomGuardrailPolicyResponse) => void
  ): Promise<DeleteAIGWCustomGuardrailPolicyResponse> {
    return this.request("DeleteAIGWCustomGuardrailPolicy", req, cb)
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
   * 修改 LLM 模型单价配置
   */
  async ModifyCloudNativeAPIGatewayLLMModelPrice(
    req: ModifyCloudNativeAPIGatewayLLMModelPriceRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayLLMModelPriceResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayLLMModelPriceResponse> {
    return this.request("ModifyCloudNativeAPIGatewayLLMModelPrice", req, cb)
  }

  /**
   * 修改AI网关模型访问组。
   */
  async ModifyAIGWMAG(
    req: ModifyAIGWMAGRequest,
    cb?: (error: string, rep: ModifyAIGWMAGResponse) => void
  ): Promise<ModifyAIGWMAGResponse> {
    return this.request("ModifyAIGWMAG", req, cb)
  }

  /**
     * 查询指定模型 API 或模型服务的有序参数改写规则。

资源上仍是旧结构时，本次响应转换成有序规则返回，不会改写已保存的配置。未配置或配置不可读时不返回 Result。Schema 为 v2。Legacy 为 true 表示该配置或动作来自旧结构。
     */
  async DescribeCloudNativeAPIGatewayLLMParamRewritesV2(
    req: DescribeCloudNativeAPIGatewayLLMParamRewritesV2Request,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMParamRewritesV2Response> {
    return this.request("DescribeCloudNativeAPIGatewayLLMParamRewritesV2", req, cb)
  }

  /**
     * 查询消费者组详情。

组织架构扩展：ConsumerGroupId 同时支持原 cg-* 和组织部门 UUID；保留状态、数量、时间和描述逻辑。原普通组状态为 Enable/Disable，目录部门状态为 active/disabled/soft_deleted。
     */
  async DescribeCloudNativeAPIGatewayConsumerGroup(
    req: DescribeCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("DescribeCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 删除模型 API 和模型服务的关联关系
   */
  async DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService(
    req: DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest,
    cb?: (
      error: string,
      rep: DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse
    ) => void
  ): Promise<DeleteCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse> {
    return this.request("DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService", req, cb)
  }

  /**
   * 查询云原生网关 MCP Server 下所有 Tool 的 ACL 状态一览（含 Server ACLType 回显）。
   */
  async DescribeCloudNativeAPIGatewayMCPToolACLList(
    req: DescribeCloudNativeAPIGatewayMCPToolACLListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolACLListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolACLListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolACLList", req, cb)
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
   * 查询AI 网关MCP服务信息
   */
  async DescribeCloudNativeAPIGatewayMCPServer(
    req: DescribeCloudNativeAPIGatewayMCPServerRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPServerResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPServerResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPServer", req, cb)
  }

  /**
   * 查询 模型API 缓存策略
   */
  async DescribeCloudNativeAPIGatewayLLMCache(
    req: DescribeCloudNativeAPIGatewayLLMCacheRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMCacheResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMCacheResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMCache", req, cb)
  }

  /**
   * 删除指定网关实例下的自定义模型。
   */
  async DeleteAIGWLLMCustomModel(
    req: DeleteAIGWLLMCustomModelRequest,
    cb?: (error: string, rep: DeleteAIGWLLMCustomModelResponse) => void
  ): Promise<DeleteAIGWLLMCustomModelResponse> {
    return this.request("DeleteAIGWLLMCustomModel", req, cb)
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
     * 本接口用于更新云原生API网关中的SSL/TLS证书。支持两种证书来源：
- SSL平台证书（ssl）：通过指定CertId更新，证书由SSL证书平台统一管理
- 自定义证书（native）：通过直接上传证书私钥（Key）和证书PEM内容（Crt）进行更新

更新证书后，网关会自动加载新证书配置，已有路由的HTTPS配置不受影响。如需修改证书的绑定域名或名称，请使用UpdateCloudNativeAPIGatewayCertificateInfo接口。
     */
  async ModifyCloudNativeAPIGatewayCertificate(
    req: ModifyCloudNativeAPIGatewayCertificateRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayCertificateResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayCertificateResponse> {
    return this.request("ModifyCloudNativeAPIGatewayCertificate", req, cb)
  }

  /**
   * 上传插件前置操作，获取COS相关信息
   */
  async DescribeCloudNativeAPIGatewayMCPRouteList(
    req: DescribeCloudNativeAPIGatewayMCPRouteListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPRouteListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPRouteListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPRouteList", req, cb)
  }

  /**
   * 创建指定网关实例的 AUTO 路由推荐。
   */
  async CreateAIGWLLMAutoRouteRecommendation(
    req: CreateAIGWLLMAutoRouteRecommendationRequest,
    cb?: (error: string, rep: CreateAIGWLLMAutoRouteRecommendationResponse) => void
  ): Promise<CreateAIGWLLMAutoRouteRecommendationResponse> {
    return this.request("CreateAIGWLLMAutoRouteRecommendation", req, cb)
  }

  /**
   * 修改MCP服务配置
   */
  async ModifyCloudNativeAPIGatewayMCPServer(
    req: ModifyCloudNativeAPIGatewayMCPServerRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPServerResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPServerResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPServer", req, cb)
  }

  /**
   * 创建模型 API 和模型服务的关联关系
   */
  async CreateCloudNativeAPIGatewayLLMModelAPIBindModelService(
    req: CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceRequest,
    cb?: (
      error: string,
      rep: CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse
    ) => void
  ): Promise<CreateCloudNativeAPIGatewayLLMModelAPIBindModelServiceResponse> {
    return this.request("CreateCloudNativeAPIGatewayLLMModelAPIBindModelService", req, cb)
  }

  /**
   * AI网关查询MCP服务列表
   */
  async DescribeCloudNativeAPIGatewayMCPServerList(
    req: DescribeCloudNativeAPIGatewayMCPServerListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPServerListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPServerListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPServerList", req, cb)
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
   * 修改云原生网关AI服务来源
   */
  async ModifyCloudNativeAPIGatewayAIServiceSource(
    req: ModifyCloudNativeAPIGatewayAIServiceSourceRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayAIServiceSourceResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayAIServiceSourceResponse> {
    return this.request("ModifyCloudNativeAPIGatewayAIServiceSource", req, cb)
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
   * 删除MCP Tool 分组
   */
  async DeleteCloudNativeAPIGatewayMCPToolGroup(
    req: DeleteCloudNativeAPIGatewayMCPToolGroupRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayMCPToolGroupResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayMCPToolGroupResponse> {
    return this.request("DeleteCloudNativeAPIGatewayMCPToolGroup", req, cb)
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
   * 查询MCP Tool分组内 Tool 列表（分页）
   */
  async DescribeCloudNativeAPIGatewayMCPToolGroupToolList(
    req: DescribeCloudNativeAPIGatewayMCPToolGroupToolListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolGroupToolListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolGroupToolList", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async DescribeCloudNativeAPIGatewayMCPToolVersionList(
    req: DescribeCloudNativeAPIGatewayMCPToolVersionListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolVersionListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolVersionListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolVersionList", req, cb)
  }

  /**
   * 查看AI网关MCP Tool
   */
  async DescribeCloudNativeAPIGatewayMCPTool(
    req: DescribeCloudNativeAPIGatewayMCPToolRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPTool", req, cb)
  }

  /**
   * 查询 AI 网关LLM模型单价列表
   */
  async DescribeCloudNativeAPIGatewayLLMModelPriceList(
    req: DescribeCloudNativeAPIGatewayLLMModelPriceListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMModelPriceListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMModelPriceListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMModelPriceList", req, cb)
  }

  /**
   * 查询模型访问组列表。
   */
  async DescribeAIGWMAGList(
    req: DescribeAIGWMAGListRequest,
    cb?: (error: string, rep: DescribeAIGWMAGListResponse) => void
  ): Promise<DescribeAIGWMAGListResponse> {
    return this.request("DescribeAIGWMAGList", req, cb)
  }

  /**
   * 查询 AI 网关MCP Tool 列表
   */
  async DescribeCloudNativeAPIGatewayMCPToolList(
    req: DescribeCloudNativeAPIGatewayMCPToolListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolList", req, cb)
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
   * 修改消费者组。
   */
  async ModifyCloudNativeAPIGatewayConsumerGroup(
    req: ModifyCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("ModifyCloudNativeAPIGatewayConsumerGroup", req, cb)
  }

  /**
   * 查询云原生网关AI服务来源
   */
  async DescribeCloudNativeAPIGatewayAIServiceSourceList(
    req: DescribeCloudNativeAPIGatewayAIServiceSourceListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayAIServiceSourceListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayAIServiceSourceListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayAIServiceSourceList", req, cb)
  }

  /**
     * 修改AI网关配额

根据规则 Id 修改，不能更换资源绑定。除 GatewayId、Id 外均可选；仅停用时可清理失效组规则。ConsumerGroup 只支持 Reject，修改规则不强校验上下级分配预算。
     */
  async ModifyCloudNativeAPIGatewayAIQuota(
    req: ModifyCloudNativeAPIGatewayAIQuotaRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayAIQuotaResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayAIQuotaResponse> {
    return this.request("ModifyCloudNativeAPIGatewayAIQuota", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async DeleteCloudNativeAPIGatewayMCPToolVersion(
    req: DeleteCloudNativeAPIGatewayMCPToolVersionRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayMCPToolVersionResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayMCPToolVersionResponse> {
    return this.request("DeleteCloudNativeAPIGatewayMCPToolVersion", req, cb)
  }

  /**
   * 上传插件前置操作，获取COS相关信息
   */
  async ModifyCloudNativeAPIGatewayMCPRouteStatus(
    req: ModifyCloudNativeAPIGatewayMCPRouteStatusRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPRouteStatusResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPRouteStatusResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPRouteStatus", req, cb)
  }

  /**
   * 删除AI网关MCP服务
   */
  async DeleteCloudNativeAPIGatewayMCPServer(
    req: DeleteCloudNativeAPIGatewayMCPServerRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayMCPServerResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayMCPServerResponse> {
    return this.request("DeleteCloudNativeAPIGatewayMCPServer", req, cb)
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
   * 移除MCP Tool分组的Tools
   */
  async RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup(
    req: RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupRequest,
    cb?: (error: string, rep: RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse) => void
  ): Promise<RemoveCloudNativeAPIGatewayToolsFromMCPToolGroupResponse> {
    return this.request("RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup", req, cb)
  }

  /**
   * 创建云原生网关AI服务来源
   */
  async CreateCloudNativeAPIGatewayAIServiceSource(
    req: CreateCloudNativeAPIGatewayAIServiceSourceRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayAIServiceSourceResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayAIServiceSourceResponse> {
    return this.request("CreateCloudNativeAPIGatewayAIServiceSource", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async DescribeCloudNativeAPIGatewayMCPToolVersion(
    req: DescribeCloudNativeAPIGatewayMCPToolVersionRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolVersionResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolVersionResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolVersion", req, cb)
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
   * 修改 MCP Server Tool ACL
   */
  async ModifyCloudNativeAPIGatewayMCPToolACL(
    req: ModifyCloudNativeAPIGatewayMCPToolACLRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPToolACLResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPToolACLResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPToolACL", req, cb)
  }

  /**
   * 删除AI网关LLM模型单价配置
   */
  async DeleteCloudNativeAPIGatewayLLMModelPrice(
    req: DeleteCloudNativeAPIGatewayLLMModelPriceRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayLLMModelPriceResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayLLMModelPriceResponse> {
    return this.request("DeleteCloudNativeAPIGatewayLLMModelPrice", req, cb)
  }

  /**
   * 创建 模型API 缓存策略
   */
  async ApplyCloudNativeAPIGatewayLLMCache(
    req: ApplyCloudNativeAPIGatewayLLMCacheRequest,
    cb?: (error: string, rep: ApplyCloudNativeAPIGatewayLLMCacheResponse) => void
  ): Promise<ApplyCloudNativeAPIGatewayLLMCacheResponse> {
    return this.request("ApplyCloudNativeAPIGatewayLLMCache", req, cb)
  }

  /**
   * 删除云原生网关AI服务来源
   */
  async DeleteCloudNativeAPIGatewayAIServiceSource(
    req: DeleteCloudNativeAPIGatewayAIServiceSourceRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayAIServiceSourceResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayAIServiceSourceResponse> {
    return this.request("DeleteCloudNativeAPIGatewayAIServiceSource", req, cb)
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
     * 按网关分页查询策略；Limit 必填，范围 1～100，Offset 默认 0。支持名称/描述搜索及配置过滤；同项多值 OR，不同过滤项 AND。Result.DataList 为策略数组。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailPolicyList(
    req: DescribeAIGWCustomGuardrailPolicyListRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailPolicyListResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailPolicyListResponse> {
    return this.request("DescribeAIGWCustomGuardrailPolicyList", req, cb)
  }

  /**
   * 创建AI网关模型访问组。
   */
  async CreateAIGWMAG(
    req: CreateAIGWMAGRequest,
    cb?: (error: string, rep: CreateAIGWMAGResponse) => void
  ): Promise<CreateAIGWMAGResponse> {
    return this.request("CreateAIGWMAG", req, cb)
  }

  /**
   * 查询 MCP Server 的认证配置
   */
  async DescribeCloudNativeAPIGatewayMCPServerAuth(
    req: DescribeCloudNativeAPIGatewayMCPServerAuthRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPServerAuthResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPServerAuthResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPServerAuth", req, cb)
  }

  /**
   * 创建AI 网关消费者组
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
   * 上传插件前置操作，获取COS相关信息
   */
  async CreateCloudNativeAPIGatewayMCPRoute(
    req: CreateCloudNativeAPIGatewayMCPRouteRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayMCPRouteResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayMCPRouteResponse> {
    return this.request("CreateCloudNativeAPIGatewayMCPRoute", req, cb)
  }

  /**
   * 查询创建或修改消费者组配额时的配置参考。按同配额类型和同周期返回 AllocatedQuota 及可选 SuggestedQuotaLimit，不读取实际用量、不预占额度、不阻止保存。无有效配额祖先时省略 SuggestedQuotaLimit，表示无上级限额约束。要求网关不低于 3.9.8、目标组 active 且非系统未分组节点。
   */
  async DescribeAIGWConsumerGroupAIQuotaAllocation(
    req: DescribeAIGWConsumerGroupAIQuotaAllocationRequest,
    cb?: (error: string, rep: DescribeAIGWConsumerGroupAIQuotaAllocationResponse) => void
  ): Promise<DescribeAIGWConsumerGroupAIQuotaAllocationResponse> {
    return this.request("DescribeAIGWConsumerGroupAIQuotaAllocation", req, cb)
  }

  /**
   * 查询MCP Tool分组的详情
   */
  async DescribeCloudNativeAPIGatewayMCPToolGroup(
    req: DescribeCloudNativeAPIGatewayMCPToolGroupRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolGroupResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolGroupResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolGroup", req, cb)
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
   * 修改AI网关MCP Tool
   */
  async ModifyCloudNativeAPIGatewayMCPTool(
    req: ModifyCloudNativeAPIGatewayMCPToolRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPToolResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPToolResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPTool", req, cb)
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
     * 修改AI网关密钥
【消费者批量自动分配 API Key｜修改：新增未完成批次保护，字段不变】目标密钥属于批次且对应项处于 Pending/Running/Reconciling 时，编辑返回 OperationDenied.BatchKeyPending，提示等待批次完成。其他情况继续原编辑校验和行为；原 GatewayId/SecretKeyId/Name/Description 不变，成功不新增业务 Result。
【消费者 API Key 有效期 v1.0.7】本接口仅修改名称/描述，Name 仍必填；不接受任意 Validity 字段（含 null），修改有效期请调用 ModifyAIGWConsumerSecretKeyValidity。
     */
  async ModifyCloudNativeAPIGatewaySecretKey(
    req: ModifyCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("ModifyCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
   * 编辑配置参数改写规则
   */
  async ModifyCloudNativeAPIGatewayLLMParamRewritesV2(
    req: ModifyCloudNativeAPIGatewayLLMParamRewritesV2Request,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response) => void
  ): Promise<ModifyCloudNativeAPIGatewayLLMParamRewritesV2Response> {
    return this.request("ModifyCloudNativeAPIGatewayLLMParamRewritesV2", req, cb)
  }

  /**
     * 删除AI网关配额

按规则 Id 删除 Consumer 或 ConsumerGroup 配额；组织失效后仍可删除其规则。成功无业务 Result 字段。
     */
  async DeleteCloudNativeAPIGatewayAIQuota(
    req: DeleteCloudNativeAPIGatewayAIQuotaRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayAIQuotaResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayAIQuotaResponse> {
    return this.request("DeleteCloudNativeAPIGatewayAIQuota", req, cb)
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
   * 更新指定网关实例内的 LLM 模型服务，可调整该服务向上游请求压缩响应的协商方式。
   */
  async ModifyCloudNativeAPIGatewayLLMModelService(
    req: ModifyCloudNativeAPIGatewayLLMModelServiceRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayLLMModelServiceResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayLLMModelServiceResponse> {
    return this.request("ModifyCloudNativeAPIGatewayLLMModelService", req, cb)
  }

  /**
   * 上传插件前置操作，获取COS相关信息
   */
  async CheckCloudNativeAPIGatewayMCPRouteMatch(
    req: CheckCloudNativeAPIGatewayMCPRouteMatchRequest,
    cb?: (error: string, rep: CheckCloudNativeAPIGatewayMCPRouteMatchResponse) => void
  ): Promise<CheckCloudNativeAPIGatewayMCPRouteMatchResponse> {
    return this.request("CheckCloudNativeAPIGatewayMCPRouteMatch", req, cb)
  }

  /**
   * 为指定模型 API 启用、更新或关闭 IP 黑白名单。启用时须提供名单类型和 IP 地址列表。每次请求整体覆盖原配置。
   */
  async ModifyAIGWLLMModelAPIIPRestriction(
    req: ModifyAIGWLLMModelAPIIPRestrictionRequest,
    cb?: (error: string, rep: ModifyAIGWLLMModelAPIIPRestrictionResponse) => void
  ): Promise<ModifyAIGWLLMModelAPIIPRestrictionResponse> {
    return this.request("ModifyAIGWLLMModelAPIIPRestriction", req, cb)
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
   * 上传插件前置操作，获取COS相关信息
   */
  async ModifyCloudNativeAPIGatewayMCPRoute(
    req: ModifyCloudNativeAPIGatewayMCPRouteRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPRouteResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPRouteResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPRoute", req, cb)
  }

  /**
   * 修改云原生智能网关MCP Tool
   */
  async CompareCloudNativeAPIGatewayMCPToolVersion(
    req: CompareCloudNativeAPIGatewayMCPToolVersionRequest,
    cb?: (error: string, rep: CompareCloudNativeAPIGatewayMCPToolVersionResponse) => void
  ): Promise<CompareCloudNativeAPIGatewayMCPToolVersionResponse> {
    return this.request("CompareCloudNativeAPIGatewayMCPToolVersion", req, cb)
  }

  /**
   * 将消费者（Consumer）授权到指定资源，实现消费者维度认证。
   */
  async AddAIGWConsumerAuthToResource(
    req: AddAIGWConsumerAuthToResourceRequest,
    cb?: (error: string, rep: AddAIGWConsumerAuthToResourceResponse) => void
  ): Promise<AddAIGWConsumerAuthToResourceResponse> {
    return this.request("AddAIGWConsumerAuthToResource", req, cb)
  }

  /**
   * 修改 MCP Server ACL
   */
  async ModifyCloudNativeAPIGatewayMCPServerACL(
    req: ModifyCloudNativeAPIGatewayMCPServerACLRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPServerACLResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPServerACLResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPServerACL", req, cb)
  }

  /**
     * 从网关 RuntimeEventLog 对应 CLS 主题分页查询审核记录，调用前需开启日志投递。按时间倒序返回，查询时间入参为 Unix 秒，记录 Timestamp 为 Unix 毫秒；同一流式业务请求可有多次审核记录。当前查询无导出接口的 1000 条截断限制，使用 Offset/Limit 翻页。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async DescribeAIGWCustomGuardrailHits(
    req: DescribeAIGWCustomGuardrailHitsRequest,
    cb?: (error: string, rep: DescribeAIGWCustomGuardrailHitsResponse) => void
  ): Promise<DescribeAIGWCustomGuardrailHitsResponse> {
    return this.request("DescribeAIGWCustomGuardrailHits", req, cb)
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
   * 删除AI网关MCP Tool
   */
  async DeleteCloudNativeAPIGatewayMCPTool(
    req: DeleteCloudNativeAPIGatewayMCPToolRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayMCPToolResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayMCPToolResponse> {
    return this.request("DeleteCloudNativeAPIGatewayMCPTool", req, cb)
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
   * 按当前组与祖先或下级组与直属成员的关系查询实际配额规则、用量和告警。返回启用及停用规则，不为无规则资源补零，不返回 DefaultPolicy。先筛选再分页，告警统计覆盖完整关系范围。自定义和同步组织均按全部父边及全部成员归属确定范围，不按 IsPrimary 筛选，重复资源去重。网关版本不低于 3.9.8，失效组可读取规则。
   */
  async DescribeAIGWConsumerGroupAIQuotaList(
    req: DescribeAIGWConsumerGroupAIQuotaListRequest,
    cb?: (error: string, rep: DescribeAIGWConsumerGroupAIQuotaListResponse) => void
  ): Promise<DescribeAIGWConsumerGroupAIQuotaListResponse> {
    return this.request("DescribeAIGWConsumerGroupAIQuotaList", req, cb)
  }

  /**
   * 解除消费者与指定资源的认证授权关系。
   */
  async RemoveAIGWConsumerAuthFromResource(
    req: RemoveAIGWConsumerAuthFromResourceRequest,
    cb?: (error: string, rep: RemoveAIGWConsumerAuthFromResourceResponse) => void
  ): Promise<RemoveAIGWConsumerAuthFromResourceResponse> {
    return this.request("RemoveAIGWConsumerAuthFromResource", req, cb)
  }

  /**
   * AI网关修改MCP Tool上下线状态
   */
  async ModifyCloudNativeAPIGatewayMCPToolStatus(
    req: ModifyCloudNativeAPIGatewayMCPToolStatusRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPToolStatusResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPToolStatusResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPToolStatus", req, cb)
  }

  /**
     * 解绑密钥
【消费者批量自动分配 API Key｜修改：新增未完成批次保护，字段不变】目标密钥属于批次且对应项处于 Pending/Running/Reconciling 时，解绑返回 OperationDenied.BatchKeyPending。完成后继续原解绑；原 GatewayId/SecretKeyId/ResourceType/ResourceIds 不变，成功不新增业务 Result。解绑不改写批次历史成功，
【消费者 API Key 有效期 v1.0.7】解绑保留 Key 的有效期和提醒配置，不重置一次性明文展示状态。批次历史成功不改写；批次查询仅脱敏，IncludeSecretValues=true 已停用。
     */
  async UnbindCloudNativeAPIGatewaySecretKey(
    req: UnbindCloudNativeAPIGatewaySecretKeyRequest,
    cb?: (error: string, rep: UnbindCloudNativeAPIGatewaySecretKeyResponse) => void
  ): Promise<UnbindCloudNativeAPIGatewaySecretKeyResponse> {
    return this.request("UnbindCloudNativeAPIGatewaySecretKey", req, cb)
  }

  /**
     * 从 RuntimeEventLog 对应 CLS 主题同步导出审核记录，需先开启投递。单次最多 1000 条，可选择 csv（默认）或 json；Result.Content 是 Base64 编码文件内容，不是下载链接。Truncated=true 时可能还有更多记录，请缩小时间范围分别导出。

本产品为 cngw，版本为 2023-04-18。公共参数及签名按云 API 规范配置；在 API Explorer 选择目标环境，示例正文仅为业务参数，中文诊断示例以公共参数 Language=zh-CN 为前提。响应业务字段统一位于 Response.Result，Response.RequestId 为云 API 请求 ID；HTTP 成功不代表 Result.Success=true。示例 ID、域名和鉴权值均为占位内容，须替换为实际值。
     */
  async ExportAIGWCustomGuardrailHits(
    req: ExportAIGWCustomGuardrailHitsRequest,
    cb?: (error: string, rep: ExportAIGWCustomGuardrailHitsResponse) => void
  ): Promise<ExportAIGWCustomGuardrailHitsResponse> {
    return this.request("ExportAIGWCustomGuardrailHits", req, cb)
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
   * 获取云原生API网关实例信息
   */
  async DescribeCloudNativeAPIGateway(
    req: DescribeCloudNativeAPIGatewayRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayResponse> {
    return this.request("DescribeCloudNativeAPIGateway", req, cb)
  }

  /**
   * 查询批量导入MCP Tools的任务进度
   */
  async DescribeCloudNativeAPIGatewayMCPToolImportTask(
    req: DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolImportTask", req, cb)
  }

  /**
   * 修改AI网关消费者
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
   * 从OpenAPI文件中解析出可导入的MCP tools
   */
  async DescribeCloudNativeAPIGatewayMCPToolsFromFile(
    req: DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse> {
    return this.request("DescribeCloudNativeAPIGatewayMCPToolsFromFile", req, cb)
  }

  /**
   * 删除AI网关模型访问组。
   */
  async DeleteAIGWMAG(
    req: DeleteAIGWMAGRequest,
    cb?: (error: string, rep: DeleteAIGWMAGResponse) => void
  ): Promise<DeleteAIGWMAGResponse> {
    return this.request("DeleteAIGWMAG", req, cb)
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
   * 批量解除消费者与资源的授权关系
   */
  async RemoveAIGWAuthResourceFromConsumer(
    req: RemoveAIGWAuthResourceFromConsumerRequest,
    cb?: (error: string, rep: RemoveAIGWAuthResourceFromConsumerResponse) => void
  ): Promise<RemoveAIGWAuthResourceFromConsumerResponse> {
    return this.request("RemoveAIGWAuthResourceFromConsumer", req, cb)
  }

  /**
   * 查询模型API缓存策略配置汇总信息
   */
  async DescribeCloudNativeAPIGatewayLLMCacheOverview(
    req: DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMCacheOverview", req, cb)
  }

  /**
   * 消费者组移除授权资源
   */
  async RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup(
    req: RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupRequest,
    cb?: (
      error: string,
      rep: RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse
    ) => void
  ): Promise<RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroupResponse> {
    return this.request("RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup", req, cb)
  }

  /**
   * 批量授权指定消费者可访问的资源列表
   */
  async AddAIGWAuthResourceToConsumer(
    req: AddAIGWAuthResourceToConsumerRequest,
    cb?: (error: string, rep: AddAIGWAuthResourceToConsumerResponse) => void
  ): Promise<AddAIGWAuthResourceToConsumerResponse> {
    return this.request("AddAIGWAuthResourceToConsumer", req, cb)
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
   * 修改MCP Tool分组的信息
   */
  async ModifyCloudNativeAPIGatewayMCPToolGroup(
    req: ModifyCloudNativeAPIGatewayMCPToolGroupRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPToolGroupResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPToolGroupResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPToolGroup", req, cb)
  }

  /**
   * 添加Tools到MCP Tool分组
   */
  async AddCloudNativeAPIGatewayToolsToMCPToolGroup(
    req: AddCloudNativeAPIGatewayToolsToMCPToolGroupRequest,
    cb?: (error: string, rep: AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse) => void
  ): Promise<AddCloudNativeAPIGatewayToolsToMCPToolGroupResponse> {
    return this.request("AddCloudNativeAPIGatewayToolsToMCPToolGroup", req, cb)
  }

  /**
   * 创建AI网关MCP Tool
   */
  async CreateCloudNativeAPIGatewayMCPTool(
    req: CreateCloudNativeAPIGatewayMCPToolRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayMCPToolResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayMCPToolResponse> {
    return this.request("CreateCloudNativeAPIGatewayMCPTool", req, cb)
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
   * 修改 MCP Server 的认证配置
   */
  async ModifyCloudNativeAPIGatewayMCPServerAuth(
    req: ModifyCloudNativeAPIGatewayMCPServerAuthRequest,
    cb?: (error: string, rep: ModifyCloudNativeAPIGatewayMCPServerAuthResponse) => void
  ): Promise<ModifyCloudNativeAPIGatewayMCPServerAuthResponse> {
    return this.request("ModifyCloudNativeAPIGatewayMCPServerAuth", req, cb)
  }

  /**
   * 创建AI网关MCP Server
   */
  async CreateCloudNativeAPIGatewayMCPServer(
    req: CreateCloudNativeAPIGatewayMCPServerRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayMCPServerResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayMCPServerResponse> {
    return this.request("CreateCloudNativeAPIGatewayMCPServer", req, cb)
  }

  /**
   * 查询 AI 网关 Token 用量列表。网关版本不低于 3.9.8 且 Dimension=ConsumerGroup 时，未指定节点筛选则列出 Kong CP 当前目录的全部真实节点，包含同步、自定义、禁用及保留中的软删节点，排除合成展示节点。按当前名称、节点 UUID 升序，先分页节点再查询历史指标；无调用节点仍返回，Token 与请求数补零。节点指标包含历史下属，同一请求可计入多个组行，不能逐行相加作为网关总量。 网关版本不低于 3.9.8 时，所有支持维度的消费者组筛选统一为 ConsumerGroupId / ConsumerGroupName，均按历史归属查询；旧 OrganizationNodeId / OrganizationNodeName 筛选不再接受。
   */
  async DescribeCloudNativeAPIGatewayLLMTokenUsageList(
    req: DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest,
    cb?: (error: string, rep: DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse) => void
  ): Promise<DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse> {
    return this.request("DescribeCloudNativeAPIGatewayLLMTokenUsageList", req, cb)
  }

  /**
   * 查询模型访问组详情。
   */
  async DescribeAIGWMAG(
    req: DescribeAIGWMAGRequest,
    cb?: (error: string, rep: DescribeAIGWMAGResponse) => void
  ): Promise<DescribeAIGWMAGResponse> {
    return this.request("DescribeAIGWMAG", req, cb)
  }

  /**
     * 查询云原生消费者详情

组织架构扩展：保留原消费者详情与完整字段，ConsumerGroups 补齐对应组织成员关系；同步成员保持目录归属隔离。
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
     * 创建AI网关配额

支持消费者和消费者组配额。组配额要求网关版本不低于 3.9.8、组处于 active 且不是系统未分组节点；允许超过上下级预算建议保存。
     */
  async CreateCloudNativeAPIGatewayAIQuota(
    req: CreateCloudNativeAPIGatewayAIQuotaRequest,
    cb?: (error: string, rep: CreateCloudNativeAPIGatewayAIQuotaResponse) => void
  ): Promise<CreateCloudNativeAPIGatewayAIQuotaResponse> {
    return this.request("CreateCloudNativeAPIGatewayAIQuota", req, cb)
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
     * 删除AI网关消费者组

同步组仅在 soft_deleted 状态且全部依赖已清理后允许手动硬删除；ConsumerGroupId 使用组织 UUID。存在配额规则时须先删除规则，单纯停用不能解除依赖。硬删除时重新校验，依赖变化可能导致删除失败。
     */
  async DeleteCloudNativeAPIGatewayConsumerGroup(
    req: DeleteCloudNativeAPIGatewayConsumerGroupRequest,
    cb?: (error: string, rep: DeleteCloudNativeAPIGatewayConsumerGroupResponse) => void
  ): Promise<DeleteCloudNativeAPIGatewayConsumerGroupResponse> {
    return this.request("DeleteCloudNativeAPIGatewayConsumerGroup", req, cb)
  }
}
