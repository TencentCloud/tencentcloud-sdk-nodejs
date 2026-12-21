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
  DescribeLLMWafDLPRulesResponse,
  ApiSecCustomEventRule,
  AddLLMSdkAccessResponse,
  ModifyUserLevelResponse,
  ApiSecEventChange,
  DescribeLogHistogramRequest,
  DescribeSkillSecScanResultResponse,
  CreateBatchIpAccessControlResponse,
  ModifyWebshellStatusRequest,
  WafRuleLimit,
  DescribeUserClbWafRegionsResponse,
  TLSCiphers,
  AddAntiFakeUrlRequest,
  SkillAppSecResult,
  DescribeOwaspWhiteRulesResponse,
  DescribeApiListVersionTwoResponse,
  DescribeAfterPayInstancesRequest,
  Object,
  DescribePeakValueResponse,
  PathItem,
  ProductInfo,
  DescribeAntiLeakageItem,
  LoadBalancerPackageNew,
  DescribeOwaspWhiteRulesRequest,
  SearchLogResponse,
  DescribeLLMWafProtectRulesResponse,
  ModifyUserSignatureClassResponse,
  UpdateProtectionModesResponse,
  LLMDetectResult,
  ModifyApiSecSensitiveRuleResponse,
  CCRuleItem,
  DescribeCertificateVerifyResultResponse,
  CustomPageItem,
  ModifyApiAnalyzeStatusRequest,
  InstanceBriefInfo,
  DescribeWafAutoDenyRulesRequest,
  MajorEventsProPkg,
  GenerateDealsAndPayNewRequest,
  QueryClientMsgRequest,
  DeleteCustomWhiteRuleResponse,
  DeleteLLMSdkAccessRequest,
  ModifyBotSceneStatusResponse,
  DescribeAreaBanAreasResponse,
  LLMHourBillDetailItem,
  ConditionInfo,
  MajorEventsPkg,
  DescribeLLMContentRuleListResponse,
  DescribeDomainRulesRequest,
  DescribeScanIpRequest,
  DeleteAccessExportResponse,
  ModifyLLMWafProtectRuleResponse,
  DescribeModuleStatusResponse,
  AccessKeyValueInfo,
  LLMOptionsItem,
  DescribeLogHistogramResponse,
  KVInt,
  ProtectGroupInfo,
  AddAntiInfoLeakRulesRequest,
  BotToken,
  AddBlockPageResponse,
  UpdateRateLimitV2Request,
  DeleteAttackWhiteRuleResponse,
  LLMRisks,
  CreateProtectGroupResponse,
  DescribeWebshellStatusRequest,
  LogItems,
  GetAttackHistogramResponse,
  KeyWordInfo,
  FiltersItemNew,
  DeleteExportResponse,
  PiechartItem,
  DeleteHostResponse,
  ModifyApiAnalyzeStatusResponse,
  RemoveBypassAllRuleResponse,
  ModifyProtectGroupResponse,
  LLMHourBillTrendItem,
  ModifyAttackWhiteRuleRequest,
  DeleteBatchCustomRuleRequest,
  DescribeBotUCBRuleRsp,
  ModifyObjectsRequest,
  MiniPkg,
  BatchDomainResult,
  ModifyAreaBanStatusRequest,
  SpartaProtectionPort,
  ModifyOwaspWhiteRuleRequest,
  ApiSecCustomSensitiveRule,
  DescribeSessionRequest,
  DescribePolicyStatusRequest,
  BotSecurityPkg,
  DescribeAccessFastAnalysisRequest,
  UCBActionProportion,
  DeleteIpAccessControlRequest,
  DeleteRateLimitsV2Request,
  GlobalSceneInfo,
  DescribeDomainCountInfoResponse,
  ModifyHostModeRequest,
  ModifyAntiInfoLeakRuleStatusRequest,
  ModifyLLMKeywordLibraryRequest,
  CreateDealsRequest,
  DescribeCiphersDetailResponse,
  DescribeCustomRuleListRequest,
  DeleteIpAccessControlV2Response,
  PostAttackDownloadTaskResponse,
  ClawRiskItem,
  DescribeOwaspRulesResponse,
  StrategyForAntiInfoLeak,
  AddSpartaProtectionResponse,
  DescribeUserDomainInfoRequest,
  HybridPkg,
  IpAccessControlData,
  PostAttackDownloadTaskRequest,
  DescribeDomainDetailsClbResponse,
  SSEClientMessage,
  DeleteBatchCustomWhiteRuleRequest,
  ApiSecSceneRule,
  DescribeHostResponse,
  RateLimitCommonRsp,
  AddBypassAllRuleResponse,
  ModifyWafAutoDenyRulesResponse,
  DescribeUserSignatureRuleResponse,
  AccessValueInfo,
  Rule,
  DescribePostCKafkaFlowsResponse,
  ModifyLLMKeywordLibraryResponse,
  AddBlockPageRequest,
  RemoveBypassAllRuleRequest,
  ModifyOwaspDomainUpdateStatusRequest,
  DescribeLLMSdkAccessResponse,
  ModifyInstanceAttackLogPostResponse,
  UpsertCCRuleResponse,
  DescribeHostRequest,
  GenerateDealsAndPayNewResponse,
  DeleteCustomRuleRequest,
  DescribeUserSignatureRuleV2Request,
  ModifyApiSecEventChangeRequest,
  DescribePostCLSFlowsRequest,
  JobDateTime,
  DescribeHostsRequest,
  ModifyCustomWhiteRuleStatusRequest,
  ModifyAreaBanRuleRequest,
  ModifyLLMStatusRequest,
  UpdateRateLimitV2Response,
  ClbWafRegionItem,
  DescribeFindDomainListRequest,
  ModifyInstanceElasticModeResponse,
  BotIdDetail,
  DescribePostCLSFlowsResponse,
  TargetEntity,
  DescribeBotSceneUCBRuleRequest,
  ApiSecKey,
  ModifyApiSecSensitiveRuleRequest,
  DescribeCustomWhiteRuleResponse,
  ModifySpartaProtectionRequest,
  LLMImageTrendItem,
  DeleteAttackDownloadRecordRequest,
  ModifyUserSignatureRuleResponse,
  DescribeAntiFakeRulesRequest,
  DescribeVipInfoRequest,
  DescribeExportsResponse,
  ImportIpAccessControlRequest,
  DescribeFindDomainListResponse,
  DeleteSessionResponse,
  HistogramInfo,
  DescribeAccessIndexResponse,
  DescribeWafAutoDenyStatusResponse,
  ModifyUserSignatureRuleRequest,
  SearchAccessLogRequest,
  CreatePostCKafkaFlowResponse,
  FieldWriteConfig,
  LLMTokenUsage,
  DeleteBlockPageRequest,
  ModifyWafThreatenIntelligenceResponse,
  DescribeUserDomainInfoResponse,
  AddResponsePageRequest,
  MatchOption,
  ModifyOwaspRuleTypeActionResponse,
  LoadBalancer,
  PostCLSFlowInfo,
  LogInfo,
  CdcCluster,
  DescribeCustomRulesRspRuleListItem,
  ModifyAntiInfoLeakRulesResponse,
  DeleteBotSceneUCBRuleRequest,
  ModifyObjectRequest,
  BotIdConfig,
  DeleteHostRequest,
  ModifyIpAccessControlRequest,
  ApiEventSample,
  AddCustomWhiteRuleResponse,
  DescribeLLMWafProtectRulesRequest,
  ModifyBatchCustomWhiteRuleStatusRequest,
  DescribeLLMContentRuleListRequest,
  ModifyUserSignatureClassRequest,
  HostDel,
  DescribeModuleStatusRequest,
  DescribeLLMSdkAccessRequest,
  DeleteRateLimitsV2Response,
  DeleteAttackWhiteRuleRequest,
  CreateRateLimitV2Request,
  CreateProtectGroupRequest,
  DeleteLLMContentRuleRequest,
  CreatePostCLSFlowResponse,
  DescribeHostsResponse,
  DescribeAccessIndexRequest,
  BotDataFilter,
  DomainInfo,
  GetAttackDownloadRecordsRequest,
  DescribeDomainsResponse,
  DescribeQClawContentSecCheckRequest,
  BotActionScopeRuleEntry,
  UploadSkillSecScanRequest,
  AddAntiFakeUrlResponse,
  SearchAttackLogResponse,
  ModifySpartaProtectionModeResponse,
  UrlDetectResult,
  DescribeAfterPayInstancesResponse,
  DescribeUserCdcClbWafRegionsResponse,
  SwitchElasticModeResponse,
  AccessRuleInfo,
  DescribeAreaBanRuleResponse,
  CCRuleLists,
  BatchOperateUserSignatureRulesResponse,
  TopicInfo,
  ModifyAreaBanAreasResponse,
  GenerateLLMSecAnswerRequest,
  ApiAsset,
  QueryBypassAllStatusRequest,
  DeleteLLMKeywordLibraryResponse,
  DescribeCCRuleListRequest,
  EnableClientMsgRequest,
  ResponseCode,
  ValueLevel,
  SkillLinkSecResult,
  PeakPointsItem,
  TopicExtendInfo,
  ModifyAttackWhiteRuleResponse,
  ModifyLLMContentRuleStatusResponse,
  SearchAccessLogResponse,
  DescribeAntiInfoLeakageRulesRequest,
  CreateHostResponse,
  Tag,
  AddBatchCustomWhiteRuleResponse,
  AddBatchCustomRuleResponse,
  EnableRateLimitsV2Request,
  ModifyBotStatusRequest,
  ModifyHostFlowModeRequest,
  GetOrganizationRoleResponse,
  CustomHeader,
  LLMSensitiveValueLevel,
  CreateHostRequest,
  ModifyInstanceAttackLogPostRequest,
  GetInstanceQpsLimitResponse,
  CreateAndUpdateBatchCCRuleRequest,
  DescribeApiSecSensitiveRuleListRequest,
  ModifyCustomWhiteRuleResponse,
  SearchItem,
  DescribePortsResponse,
  ApiPkg,
  ModifyBotSceneStatusRequest,
  DescribeAreaBanSupportAreasResponse,
  DescribeBatchCustomRuleListResponse,
  TigaMainClassMode,
  DeleteBotSceneUCBRuleResponse,
  LLMTokenTrendItem,
  AnonymousInfo,
  DescribeUserSignatureClassResponse,
  DescribePortsRequest,
  DeleteOwaspWhiteRuleRequest,
  DescribeCustomPageResponse,
  ModifyLLMWafDLPRuleResponse,
  AreaBanRule,
  DescribeTlsVersionRequest,
  RuleItem,
  DealData,
  LLMBillItemFee,
  ModifyBatchCustomRuleStatusResponse,
  DeleteBatchCustomWhiteRuleResponse,
  DescribeApiSecEventListRequest,
  DescribeDomainDetailsSaasRequest,
  ApiDataFilter,
  DeleteBatchCustomRuleResponse,
  DescribeDomainCountInfoRequest,
  CreateDealsGoodsDetail,
  ApiDetailSampleHistory,
  WafThreatenIntelligenceDetails,
  DescribeDomainWhiteRulesRequest,
  ModifyLLMWafToolCallRuleResponse,
  QueryClientMsgResponse,
  DescribePeakPointsResponse,
  ModifyInstanceRenewFlagRequest,
  ModifyLLMSdkAccessRequest,
  UserWhiteRuleItem,
  DescribeBotSceneUCBRuleResponse,
  TokenDisplaySetting,
  GoodsDetailNew,
  DescribeAreaBanSupportAreasRequest,
  GoodsDetail,
  DeleteIpAccessControlResponse,
  DescribeLLMKeywordLibraryRequest,
  ToolCallResult,
  BatchIpAccessControlItem,
  UserWhiteRule,
  PortInfo,
  AddResponsePageResponse,
  AddAttackWhiteRuleRequest,
  ModifyProtectionLevelResponse,
  ApiSecSensitiveRule,
  JWTConfig,
  UCBEntryValue,
  DescribeApiDetailRequest,
  AddBypassAllRuleRequest,
  ExportAccessInfo,
  DescribeIpAccessControlRequest,
  CreateRateLimitV2Response,
  PromptDetectResult,
  ModifyOwaspRuleTypeActionRequest,
  ModifyWafThreatenIntelligenceRequest,
  Strategy,
  DescribeApiListVersionTwoRequest,
  ModifyInstanceQpsLimitResponse,
  ReqUserRule,
  DescribeLLMHourBillDetailResponse,
  DescribeIpHitItemsRequest,
  GoodNews,
  ModifyBotSceneUCBRuleRequest,
  ScanIpInfo,
  DeleteLLMSdkAccessResponse,
  DescribeUserSignatureRuleRequest,
  DeleteOwaspRuleStatusResponse,
  ModifyProtectionStatusResponse,
  GenerateLLMSecAnswerResponse,
  CreateExportResponse,
  DescribeUserClbWafRegionsRequest,
  AddLLMSdkAccessRequest,
  DescribePostCKafkaFlowsRequest,
  CreatePostCKafkaFlowRequest,
  DescribeBotSceneListResponse,
  AddAntiInfoLeakRulesResponse,
  EnableLimitRuleItem,
  AddCustomWhiteRuleRequest,
  AddDomainWhiteRuleRequest,
  DeleteAntiInfoLeakRuleResponse,
  IpHitItem,
  UserSignatureRule,
  DownloadAttackRecordInfo,
  ApiSecSensitiveWhiteField,
  DescribeRuleLimitResponse,
  DeleteProtectGroupRequest,
  QueryBypassAllStatusResponse,
  LimitPath,
  TLSVersion,
  DescribeBatchCustomWhiteRulesResponse,
  ModifyOwaspRuleTypeLevelRequest,
  DeleteResponsePageResponse,
  GetInstanceQpsLimitRequest,
  LLMMonPkg,
  ModifyOwaspDomainUpdateStatusResponse,
  ModifyHostRequest,
  DescribeLLMWafToolCallRulesResponse,
  ApiSecExcludeRule,
  ModifyProtectGroupRequest,
  DestroyPostCKafkaFlowRequest,
  DescribeHistogramResponse,
  RCEExtendPkg,
  DeleteSpartaProtectionResponse,
  ClbObject,
  CreateOwaspWhiteRuleRequest,
  SkillScanRuleHit,
  CreateAccessExportRequest,
  ModifyBotSceneUCBRuleResponse,
  DescribeIpHitItemsResponse,
  ModifyHostResponse,
  ModifyLLMWafDLPRuleRequest,
  DescribeCustomPageRequest,
  DescribeCertificateVerifyResultRequest,
  DescribeUserCdcClbWafRegionsRequest,
  ParamCompareList,
  DeleteAttackDownloadRecordResponse,
  CreateIpAccessControlRequest,
  DescribeFlowTrendRequest,
  DescribeWafAutoDenyStatusRequest,
  ApiSecAttackSource,
  BotSceneMatchCondition,
  DescribeAreaBanAreasRequest,
  AddDomainWhiteRuleResponse,
  RCEPkg,
  DescribeIpAccessControlResponse,
  ModifyProtectionStatusRequest,
  CCRuleData,
  DescribeBatchCustomWhiteRulesRequest,
  DescribeInstancesResponse,
  ModifyLLMWafToolCallRuleRequest,
  AccessRuleTagInfo,
  ModifyInstanceQpsLimitRequest,
  InOutputUCBRuleEntry,
  DestroyPostCLSFlowResponse,
  SkillScanUploadData,
  ApiSecExtractRule,
  UpsertCCAutoStatusResponse,
  ModifyOwaspRuleStatusResponse,
  ModifyGenerateDealsResponse,
  UpsertSessionResponse,
  AccessLogItem,
  SwitchDomainRulesRequest,
  DeleteSessionRequest,
  LLMKeywordLibrary,
  SearchAttackLogRequest,
  ModifyIpAccessControlResponse,
  AddCustomRuleResponse,
  DescribeFlowTrendResponse,
  BatchCustomRuleListItem,
  DescribeApiSecEventDetailResponse,
  CreateIpAccessControlResponse,
  UpsertIpAccessControlRequest,
  BotSceneActionRule,
  SessionItem,
  DeleteProtectGroupDomainRequest,
  FraudPkg,
  DescribeAccessExportsRequest,
  DescribeCustomWhiteRuleRequest,
  DeleteAntiFakeUrlResponse,
  DescribeBotIdRuleResponse,
  CreateAreaBanRuleRequest,
  Area,
  DescribeUserLevelResponse,
  ModifyHostModeResponse,
  IpAccessControlParam,
  IntentContent,
  TokenValidation,
  DescribeBotIdRuleRequest,
  AfterPayInstanceInfo,
  DescribeCustomRuleListResponse,
  TagInfo,
  BotIdStat,
  BotSceneInfo,
  HostRecord,
  DescribeAutoDenyIPResponse,
  SwitchDomainRulesResponse,
  QpsData,
  ModifyCustomRuleResponse,
  LogItem,
  ApiSecPrivilegeRule,
  IpAccessControlItem,
  FreshAntiFakeUrlResponse,
  DeleteSpartaProtectionRequest,
  UserDomainInfo,
  ModifyBatchCustomRuleStatusRequest,
  DescribeAntiFakeRulesResponse,
  BotMonitorPkg,
  ModifyBatchCustomRuleRequest,
  DescribeApiAggregateTopNRequest,
  GetOrganizationRoleRequest,
  CreateAndUpdateBatchCCRuleResponse,
  DescribeTopicsRequest,
  BatchCustomRuleListData,
  FreshAntiFakeUrlRequest,
  ApiNameOp,
  CreateAreaBanRuleResponse,
  ModifyProtectionLevelRequest,
  GetAttackTotalCountRequest,
  DeleteDomainWhiteRulesResponse,
  DescribeAttackOverviewResponse,
  AddAreaBanAreasRequest,
  ModifyBatchIpAccessControlResponse,
  DescribeCCRuleListResponse,
  ModifyBatchCustomWhiteRuleStatusResponse,
  EnableRateLimitsV2Response,
  DescribeCCAutoStatusRequest,
  ModifyAntiFakeUrlRequest,
  DescribeDomainDetailsClbRequest,
  TimedJob,
  SwitchElasticModeRequest,
  DomainPackageNew,
  DescribeCustomPageRuleResponse,
  ModifyBotStatusResponse,
  ModifyCustomRuleStatusResponse,
  CreateExportRequest,
  DomainRuleId,
  DescribeProtectionModesRequest,
  ModifyBatchIpAccessControlRequest,
  DescribeOwaspRuleTypesRequest,
  DescribeCCAutoStatusResponse,
  ModifyCustomRuleStatusRequest,
  OwaspRuleType,
  AccessHistogramItem,
  ModifySpartaProtectionModeRequest,
  RedirectInfo,
  ModifyCustomRuleRequest,
  DescribeAttackOverviewRequest,
  DescribeUserLevelRequest,
  InstanceInfo,
  DescribeUserSignatureRuleV2Response,
  HostStatus,
  ModifyAntiFakeUrlResponse,
  DescribeBatchIpAccessControlRequest,
  DescribeInstancesRequest,
  ModifyBotIdRuleRequest,
  ModifyAntiInfoLeakRulesRequest,
  DescribeUserSignatureClassRequest,
  AccessLogInfo,
  ExportInfo,
  OwaspWhiteRule,
  CommonRspData,
  DescribeBatchIpAccessControlResponse,
  DescribeDomainDetailsSaasResponse,
  DeleteExportRequest,
  ExportLLMKeywordLibRequest,
  ModifyAntiInfoLeakRuleStatusResponse,
  UpdateProtectionModesRequest,
  LimitRuleV2,
  AddBatchCustomRuleRequest,
  ModifyAreaBanStatusResponse,
  ModifyOwaspRuleStatusRequest,
  DeleteIpAccessControlV2Request,
  DeleteBatchIpAccessControlResponse,
  LLMPkg,
  DescribeTopAttackDomainRequest,
  DescribeAccessFastAnalysisResponse,
  SkillRuleCatalogItem,
  DescribeProtectGroupResponse,
  ModifyDomainIpv6StatusResponse,
  UploadSkillSecScanResponse,
  DescribeHostLimitResponse,
  DeleteAntiFakeUrlRequest,
  DescribeSpartaProtectionInfoRequest,
  CacheUrlItems,
  ModifyUserSignatureRuleV2Request,
  ModifyBatchCustomWhiteRuleRequest,
  ModifyWebshellStatusResponse,
  AccessFullTextInfo,
  ModifyUserLevelRequest,
  DeleteProtectGroupDomainResponse,
  DescribeCCRuleRequest,
  ModifyDomainsCLSStatusRequest,
  BatchOperateUserSignatureRulesRequest,
  IntentDetectResult,
  GetAttackDownloadRecordsResponse,
  DeleteProtectGroupResponse,
  DescribeAreaBanRuleRequest,
  DescribeApiDetailResponse,
  VipInfo,
  DescribeAccessHistogramResponse,
  DeleteOwaspRuleStatusRequest,
  ModifyHostFlowModeResponse,
  ModifyBatchCustomRuleResponse,
  DescribeBotSceneListRequest,
  Goods,
  ModifyLLMSdkAccessResponse,
  UpsertIpAccessControlResponse,
  DescribeAccessHistogramRequest,
  NetworkConfig,
  LimitWindow,
  BotScoreRuleEntry,
  DescribeWafThreatenIntelligenceRequest,
  DescribeAccessExportsResponse,
  DeleteCustomRuleResponse,
  SkillScanCapabilityTag,
  ModifyOwaspRuleTypeLevelResponse,
  UpstreamRule,
  DeleteBlockPageResponse,
  DescribeHistogramRequest,
  DeleteCCRuleResponse,
  DescribeAreaBanAreasRsp,
  UpsertCCRuleRequest,
  DescribeApiSecEventListResponse,
  ModifyLLMStatusResponse,
  TokenRuleEntry,
  ModifyAreaBanRuleResponse,
  DescribeDomainsRequest,
  ModifyDomainPostActionRequest,
  BotPkg,
  UpsertCCAutoStatusRequest,
  DescribeProtectionModesResponse,
  DescribeApiSecEventDetailRequest,
  DescribeWafAutoDenyRulesResponse,
  ModifyInstanceNameResponse,
  ModifyDomainPostActionResponse,
  RefreshAccessCheckResultRequest,
  IpHitItemsData,
  ApiGuardContent,
  WebshellStatus,
  DescribeSpartaProtectionInfoResponse,
  DescribeRateLimitsV2Response,
  ModifyModuleStatusRequest,
  DeleteLLMContentRuleResponse,
  ModifyUserSignatureRuleV2Response,
  AccessLogItems,
  ModifyInstanceNameRequest,
  DescribeCiphersDetailRequest,
  DedicatedIPPkg,
  ModifyBatchCustomWhiteRuleResponse,
  DescribeProtectGroupRequest,
  ModifyDomainsCLSStatusResponse,
  ModifyDomainWhiteRuleRequest,
  DescribeLLMContentSecCheckResponse,
  DescribePeakPointsRequest,
  AddBatchCustomWhiteRuleRequest,
  DescribeTopAttackDomainResponse,
  DescribeAntiInfoLeakRulesStrategyItem,
  ApiParameterType,
  BotStatPointItem,
  SkillVirusDetectionResult,
  ApiSecSensitiveWhiteRule,
  CreatePostCLSFlowRequest,
  SessionData,
  CCRuleItems,
  ModifyDomainIpv6StatusRequest,
  SkillScanQueryData,
  DescribeAttackWhiteRuleRequest,
  LLMSdkAccessItem,
  DescribeAntiInfoLeakageRulesResponse,
  AddAreaBanAreasResponse,
  DescribeScanIpResponse,
  CustomPageRuleItem,
  OwaspRule,
  GetAttackHistogramRequest,
  RuleList,
  SecretInfo,
  ImageResult,
  DescribeAttackTypeRequest,
  CategoryGroup,
  ModifyCustomWhiteRuleRequest,
  DeleteCustomWhiteRuleRequest,
  ModifyInstanceRenewFlagResponse,
  DescribeSkillSecScanResultRequest,
  ModifyOwaspRuleTypeStatusResponse,
  SkillContentSecResult,
  AddAttackWhiteRuleResponse,
  DescribeApiAggregateTopNResponse,
  DescribeCustomPageRuleRequest,
  DescribeWafThreatenIntelligenceResponse,
  DescribeTopicsResponse,
  BatchCustomWhiteRule,
  PortItem,
  DeleteOwaspWhiteRuleResponse,
  LimitHeaderName,
  DomainsPartInfo,
  DescribeAutoDenyIPRequest,
  RuleType,
  AddSpartaProtectionRequest,
  DescribeBatchCustomRuleListRequest,
  DescribeExportsRequest,
  ModifyAreaBanAreasRequest,
  ModifyModuleStatusResponse,
  DeleteResponsePageRequest,
  RuleDetail,
  InOutputBotUCBRule,
  AttackLogInfo,
  ModifyHostStatusResponse,
  DescribeApiSecSensitiveRuleListResponse,
  ModifyOwaspRuleTypeStatusRequest,
  SkillScanItem,
  QPSPackageNew,
  LogHistogramInfo,
  DeleteDomainWhiteRulesRequest,
  DescribeDomainVerifyResultRequest,
  ApiEvent,
  CreateDealsGoods,
  TokenRuleEntryValue,
  DescribeLLMWafToolCallRulesRequest,
  LimitHeader,
  ModifyOwaspWhiteRuleResponse,
  ModifyLLMWafProtectRuleRequest,
  ModifyBotIdRuleResponse,
  ModifyApiSecEventChangeResponse,
  CreateAccessExportResponse,
  ModifyCustomWhiteRuleStatusResponse,
  AccessFieldValueRatioInfo,
  BatchIpAccessControlData,
  ModifyAntiFakeUrlStatusRequest,
  DeleteLLMKeywordLibraryRequest,
  DescribePeakValueRequest,
  BotQPS,
  DestroyPostCLSFlowRequest,
  DescribeLLMHourBillDetailRequest,
  DescribePolicyStatusResponse,
  Column,
  CdcRegion,
  ApiNameMethod,
  GetAttackTotalCountResponse,
  DescribeDomainRulesResponse,
  DescribeLLMWafDLPRulesRequest,
  CreateDealsResponse,
  DescribeOwaspRulesRequest,
  EnableClientMsgResponse,
  DestroyPostCKafkaFlowResponse,
  ModifyLLMContentRuleStatusRequest,
  DescribeDomainVerifyResultResponse,
  AddCustomRuleRequest,
  DeleteCCRuleRequest,
  DescribeAttackTypeResponse,
  ApiSecSceneRuleEntry,
  CreateBatchIpAccessControlRequest,
  DescribeCCRuleResponse,
  ModifyGenerateDealsRequest,
  ModifyDomainWhiteRuleResponse,
  ModifyObjectResponse,
  ModifyObjectsResponse,
  ModifyAntiFakeUrlStatusResponse,
  DescribeOwaspRuleTypesResponse,
  ModifyInstanceElasticModeRequest,
  AutoDenyDetail,
  ModifyLLMContentRuleRequest,
  DeleteBatchIpAccessControlRequest,
  DescribeWebshellStatusResponse,
  ModifyLLMContentRuleResponse,
  FindAllDomainDetail,
  DeleteAntiInfoLeakRuleRequest,
  DescribeBotSceneOverviewResponse,
  DescribeVipInfoResponse,
  DescribeLLMKeywordLibraryResponse,
  ModifySpartaProtectionResponse,
  ProtectGroupDomainInfo,
  TokenVerifyRule,
  BotTopItem,
  DescribeRuleLimitRequest,
  UrlHitInfo,
  LimitMethod,
  ImportIpAccessControlResponse,
  DeleteAccessExportRequest,
  DescribeTlsVersionResponse,
  DescribeDomainWhiteRulesResponse,
  DescribeLLMContentSecCheckRequest,
  ModifyWafAutoDenyRulesRequest,
  DescribeSessionResponse,
  SearchLogRequest,
  DescribeBotSceneOverviewRequest,
  DescribeRateLimitsV2Request,
  CronJob,
  PostCKafkaFlowInfo,
  UpsertSessionRequest,
  DescribeHostLimitRequest,
  ClbDomainsInfo,
  DescribeObjectsResponse,
  ExportLLMKeywordLibResponse,
  MiniExtendPkg,
  CreateOwaspWhiteRuleResponse,
  DomainURI,
  DescribeAttackWhiteRuleResponse,
  DescribeQClawContentSecCheckResponse,
  AccessRuleKeyValueInfo,
  DescribeObjectsRequest,
  FilterCls,
  ModifyHostStatusRequest,
  RefreshAccessCheckResultResponse,
} from "./waf_models"

/**
 * waf client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("waf.tencentcloudapi.com", "2018-01-25", clientConfig)
  }

  /**
   * 切换防篡改开关
   */
  async ModifyAntiFakeUrlStatus(
    req: ModifyAntiFakeUrlStatusRequest,
    cb?: (error: string, rep: ModifyAntiFakeUrlStatusResponse) => void
  ): Promise<ModifyAntiFakeUrlStatusResponse> {
    return this.request("ModifyAntiFakeUrlStatus", req, cb)
  }

  /**
   * 查询指定域名TOP N攻击类型
   */
  async DescribeAttackType(
    req: DescribeAttackTypeRequest,
    cb?: (error: string, rep: DescribeAttackTypeResponse) => void
  ): Promise<DescribeAttackTypeResponse> {
    return this.request("DescribeAttackType", req, cb)
  }

  /**
   * [自定义规则]-批量删除接口
   */
  async DeleteBatchCustomRule(
    req: DeleteBatchCustomRuleRequest,
    cb?: (error: string, rep: DeleteBatchCustomRuleResponse) => void
  ): Promise<DeleteBatchCustomRuleResponse> {
    return this.request("DeleteBatchCustomRule", req, cb)
  }

  /**
   * 更新大模型内容安全规则
   */
  async ModifyLLMContentRule(
    req: ModifyLLMContentRuleRequest,
    cb?: (error: string, rep: ModifyLLMContentRuleResponse) => void
  ): Promise<ModifyLLMContentRuleResponse> {
    return this.request("ModifyLLMContentRule", req, cb)
  }

  /**
   * 查询业务和攻击概要趋势
   */
  async DescribePeakPoints(
    req: DescribePeakPointsRequest,
    cb?: (error: string, rep: DescribePeakPointsResponse) => void
  ): Promise<DescribePeakPointsResponse> {
    return this.request("DescribePeakPoints", req, cb)
  }

  /**
   * 查询 DLP 规则
   */
  async DescribeLLMWafDLPRules(
    req: DescribeLLMWafDLPRulesRequest,
    cb?: (error: string, rep: DescribeLLMWafDLPRulesResponse) => void
  ): Promise<DescribeLLMWafDLPRulesResponse> {
    return this.request("DescribeLLMWafDLPRules", req, cb)
  }

  /**
   * 批量cc规则配置接口
   */
  async CreateAndUpdateBatchCCRule(
    req: CreateAndUpdateBatchCCRuleRequest,
    cb?: (error: string, rep: CreateAndUpdateBatchCCRuleResponse) => void
  ): Promise<CreateAndUpdateBatchCCRuleResponse> {
    return this.request("CreateAndUpdateBatchCCRule", req, cb)
  }

  /**
   * 获取一个clbwaf域名详情
   */
  async DescribeDomainDetailsClb(
    req: DescribeDomainDetailsClbRequest,
    cb?: (error: string, rep: DescribeDomainDetailsClbResponse) => void
  ): Promise<DescribeDomainDetailsClbResponse> {
    return this.request("DescribeDomainDetailsClb", req, cb)
  }

  /**
   * 本接口用于获取日志下载任务列表
   */
  async DescribeExports(
    req: DescribeExportsRequest,
    cb?: (error: string, rep: DescribeExportsResponse) => void
  ): Promise<DescribeExportsResponse> {
    return this.request("DescribeExports", req, cb)
  }

  /**
   * 批量编辑自定义规则接口
   */
  async ModifyBatchCustomRule(
    req: ModifyBatchCustomRuleRequest,
    cb?: (error: string, rep: ModifyBatchCustomRuleResponse) => void
  ): Promise<ModifyBatchCustomRuleResponse> {
    return this.request("ModifyBatchCustomRule", req, cb)
  }

  /**
   * 添加信息防泄漏规则
   */
  async AddAntiInfoLeakRules(
    req: AddAntiInfoLeakRulesRequest,
    cb?: (error: string, rep: AddAntiInfoLeakRulesResponse) => void
  ): Promise<AddAntiInfoLeakRulesResponse> {
    return this.request("AddAntiInfoLeakRules", req, cb)
  }

  /**
   * 本接口用于获取访问日志索引配置信息
   */
  async DescribeAccessIndex(
    req?: DescribeAccessIndexRequest,
    cb?: (error: string, rep: DescribeAccessIndexResponse) => void
  ): Promise<DescribeAccessIndexResponse> {
    return this.request("DescribeAccessIndex", req, cb)
  }

  /**
   * 查询 LLM 规则请求
   */
  async DescribeLLMWafProtectRules(
    req: DescribeLLMWafProtectRulesRequest,
    cb?: (error: string, rep: DescribeLLMWafProtectRulesResponse) => void
  ): Promise<DescribeLLMWafProtectRulesResponse> {
    return this.request("DescribeLLMWafProtectRules", req, cb)
  }

  /**
   * 按照条件查询展示攻击总次数
   */
  async GetAttackTotalCount(
    req: GetAttackTotalCountRequest,
    cb?: (error: string, rep: GetAttackTotalCountResponse) => void
  ): Promise<GetAttackTotalCountResponse> {
    return this.request("GetAttackTotalCount", req, cb)
  }

  /**
   * 导入IP黑白名单
   */
  async ImportIpAccessControl(
    req: ImportIpAccessControlRequest,
    cb?: (error: string, rep: ImportIpAccessControlResponse) => void
  ): Promise<ImportIpAccessControlResponse> {
    return this.request("ImportIpAccessControl", req, cb)
  }

  /**
   * 增加精准白名单规则
   */
  async AddCustomWhiteRule(
    req: AddCustomWhiteRuleRequest,
    cb?: (error: string, rep: AddCustomWhiteRuleResponse) => void
  ): Promise<AddCustomWhiteRuleResponse> {
    return this.request("AddCustomWhiteRule", req, cb)
  }

  /**
   * 修改大模型防护的模块开关状态，支持总开关及各子模块独立开关的开启/关闭操作。开启前需确保实例已购买大模型防护能力，未购买时开启操作会返回 AuthFailure.ErrCodeNoPurchased 错误。
   */
  async ModifyLLMStatus(
    req: ModifyLLMStatusRequest,
    cb?: (error: string, rep: ModifyLLMStatusResponse) => void
  ): Promise<ModifyLLMStatusResponse> {
    return this.request("ModifyLLMStatus", req, cb)
  }

  /**
   * Waf IP黑白名单Delete接口（建议使用DeleteIpAccessControlV2来替换当前接口）
   */
  async DeleteIpAccessControl(
    req: DeleteIpAccessControlRequest,
    cb?: (error: string, rep: DeleteIpAccessControlResponse) => void
  ): Promise<DeleteIpAccessControlResponse> {
    return this.request("DeleteIpAccessControl", req, cb)
  }

  /**
   * 删除用户规则引擎白名单
   */
  async DeleteOwaspWhiteRule(
    req: DeleteOwaspWhiteRuleRequest,
    cb?: (error: string, rep: DeleteOwaspWhiteRuleResponse) => void
  ): Promise<DeleteOwaspWhiteRuleResponse> {
    return this.request("DeleteOwaspWhiteRule", req, cb)
  }

  /**
   * 修改用户防护规则，开启关闭具体的某条规则
   */
  async ModifyUserSignatureRule(
    req: ModifyUserSignatureRuleRequest,
    cb?: (error: string, rep: ModifyUserSignatureRuleResponse) => void
  ): Promise<ModifyUserSignatureRuleResponse> {
    return this.request("ModifyUserSignatureRule", req, cb)
  }

  /**
   * 更新规则类型的防护等级
   */
  async ModifyOwaspRuleTypeLevel(
    req: ModifyOwaspRuleTypeLevelRequest,
    cb?: (error: string, rep: ModifyOwaspRuleTypeLevelResponse) => void
  ): Promise<ModifyOwaspRuleTypeLevelResponse> {
    return this.request("ModifyOwaspRuleTypeLevel", req, cb)
  }

  /**
   * 获取地域封禁配置包括地域封禁开关，设置封禁的地区信息
   */
  async DescribeAreaBanAreas(
    req: DescribeAreaBanAreasRequest,
    cb?: (error: string, rep: DescribeAreaBanAreasResponse) => void
  ): Promise<DescribeAreaBanAreasResponse> {
    return this.request("DescribeAreaBanAreas", req, cb)
  }

  /**
   * 编辑自定义规则
   */
  async ModifyCustomRule(
    req: ModifyCustomRuleRequest,
    cb?: (error: string, rep: ModifyCustomRuleResponse) => void
  ): Promise<ModifyCustomRuleResponse> {
    return this.request("ModifyCustomRule", req, cb)
  }

  /**
   * 查询是否开启透传客户端信息
   */
  async QueryClientMsg(
    req: QueryClientMsgRequest,
    cb?: (error: string, rep: QueryClientMsgResponse) => void
  ): Promise<QueryClientMsgResponse> {
    return this.request("QueryClientMsg", req, cb)
  }

  /**
   * 设置负载均衡型WAF防护域名的流量模式，切换镜像模式和清洗模式
   */
  async ModifyHostFlowMode(
    req: ModifyHostFlowModeRequest,
    cb?: (error: string, rep: ModifyHostFlowModeResponse) => void
  ): Promise<ModifyHostFlowModeResponse> {
    return this.request("ModifyHostFlowMode", req, cb)
  }

  /**
   * 设置套餐实例的弹性qps上限
   */
  async ModifyInstanceQpsLimit(
    req: ModifyInstanceQpsLimitRequest,
    cb?: (error: string, rep: ModifyInstanceQpsLimitResponse) => void
  ): Promise<ModifyInstanceQpsLimitResponse> {
    return this.request("ModifyInstanceQpsLimit", req, cb)
  }

  /**
   * 修改 Tool Call 规则
   */
  async ModifyLLMWafToolCallRule(
    req: ModifyLLMWafToolCallRuleRequest,
    cb?: (error: string, rep: ModifyLLMWafToolCallRuleResponse) => void
  ): Promise<ModifyLLMWafToolCallRuleResponse> {
    return this.request("ModifyLLMWafToolCallRule", req, cb)
  }

  /**
   * api资产列表
   */
  async DescribeApiListVersionTwo(
    req: DescribeApiListVersionTwoRequest,
    cb?: (error: string, rep: DescribeApiListVersionTwoResponse) => void
  ): Promise<DescribeApiListVersionTwoResponse> {
    return this.request("DescribeApiListVersionTwo", req, cb)
  }

  /**
   * waf斯巴达-获取防护域名信息
   */
  async DescribeSpartaProtectionInfo(
    req: DescribeSpartaProtectionInfoRequest,
    cb?: (error: string, rep: DescribeSpartaProtectionInfoResponse) => void
  ): Promise<DescribeSpartaProtectionInfoResponse> {
    return this.request("DescribeSpartaProtectionInfo", req, cb)
  }

  /**
   * 描述WAF自动封禁IP详情,对齐自动封堵状态
   */
  async DescribeAutoDenyIP(
    req: DescribeAutoDenyIPRequest,
    cb?: (error: string, rep: DescribeAutoDenyIPResponse) => void
  ): Promise<DescribeAutoDenyIPResponse> {
    return this.request("DescribeAutoDenyIP", req, cb)
  }

  /**
   * 删除精准白名单规则
   */
  async DeleteCustomWhiteRule(
    req: DeleteCustomWhiteRuleRequest,
    cb?: (error: string, rep: DeleteCustomWhiteRuleResponse) => void
  ): Promise<DeleteCustomWhiteRuleResponse> {
    return this.request("DeleteCustomWhiteRule", req, cb)
  }

  /**
   * 查询下载攻击日志任务记录列表
   */
  async GetAttackDownloadRecords(
    req?: GetAttackDownloadRecordsRequest,
    cb?: (error: string, rep: GetAttackDownloadRecordsResponse) => void
  ): Promise<GetAttackDownloadRecordsResponse> {
    return this.request("GetAttackDownloadRecords", req, cb)
  }

  /**
   * 获取Api请求详情信息
   */
  async DescribeApiDetail(
    req: DescribeApiDetailRequest,
    cb?: (error: string, rep: DescribeApiDetailResponse) => void
  ): Promise<DescribeApiDetailResponse> {
    return this.request("DescribeApiDetail", req, cb)
  }

  /**
   * 查询扫描ip
   */
  async DescribeScanIp(
    req: DescribeScanIpRequest,
    cb?: (error: string, rep: DescribeScanIpResponse) => void
  ): Promise<DescribeScanIpResponse> {
    return this.request("DescribeScanIp", req, cb)
  }

  /**
   * 获取Api安全模块的访问日志聚合topN
   */
  async DescribeApiAggregateTopN(
    req: DescribeApiAggregateTopNRequest,
    cb?: (error: string, rep: DescribeApiAggregateTopNResponse) => void
  ): Promise<DescribeApiAggregateTopNResponse> {
    return this.request("DescribeApiAggregateTopN", req, cb)
  }

  /**
   * 上传Skill ZIP文件，触发异步安全检测
   */
  async UploadSkillSecScan(
    req: UploadSkillSecScanRequest,
    cb?: (error: string, rep: UploadSkillSecScanResponse) => void
  ): Promise<UploadSkillSecScanResponse> {
    return this.request("UploadSkillSecScan", req, cb)
  }

  /**
   * 解除门神规则的状态锁
   */
  async DeleteOwaspRuleStatus(
    req: DeleteOwaspRuleStatusRequest,
    cb?: (error: string, rep: DeleteOwaspRuleStatusResponse) => void
  ): Promise<DeleteOwaspRuleStatusResponse> {
    return this.request("DeleteOwaspRuleStatus", req, cb)
  }

  /**
   * 创建CKafka投递流任务
   */
  async CreatePostCKafkaFlow(
    req: CreatePostCKafkaFlowRequest,
    cb?: (error: string, rep: CreatePostCKafkaFlowResponse) => void
  ): Promise<CreatePostCKafkaFlowResponse> {
    return this.request("CreatePostCKafkaFlow", req, cb)
  }

  /**
   * 删除自定义规则
   */
  async DeleteCustomRule(
    req: DeleteCustomRuleRequest,
    cb?: (error: string, rep: DeleteCustomRuleResponse) => void
  ): Promise<DeleteCustomRuleResponse> {
    return this.request("DeleteCustomRule", req, cb)
  }

  /**
   * llmwaf-sdk新增接入配置接口
   */
  async AddLLMSdkAccess(
    req: AddLLMSdkAccessRequest,
    cb?: (error: string, rep: AddLLMSdkAccessResponse) => void
  ): Promise<AddLLMSdkAccessResponse> {
    return this.request("AddLLMSdkAccess", req, cb)
  }

  /**
   * 添加一键bypass能力支持,直接添加APPID
   */
  async AddBypassAllRule(
    req?: AddBypassAllRuleRequest,
    cb?: (error: string, rep: AddBypassAllRuleResponse) => void
  ): Promise<AddBypassAllRuleResponse> {
    return this.request("AddBypassAllRule", req, cb)
  }

  /**
   * 编辑防篡改url
   */
  async ModifyAntiFakeUrl(
    req: ModifyAntiFakeUrlRequest,
    cb?: (error: string, rep: ModifyAntiFakeUrlResponse) => void
  ): Promise<ModifyAntiFakeUrlResponse> {
    return this.request("ModifyAntiFakeUrl", req, cb)
  }

  /**
   * 编辑SaaS型WAF域名配置
   */
  async ModifySpartaProtection(
    req: ModifySpartaProtectionRequest,
    cb?: (error: string, rep: ModifySpartaProtectionResponse) => void
  ): Promise<ModifySpartaProtectionResponse> {
    return this.request("ModifySpartaProtection", req, cb)
  }

  /**
     * 接口无用，没有人调用

修改实例的QPS弹性计费开关
     */
  async ModifyInstanceElasticMode(
    req: ModifyInstanceElasticModeRequest,
    cb?: (error: string, rep: ModifyInstanceElasticModeResponse) => void
  ): Promise<ModifyInstanceElasticModeResponse> {
    return this.request("ModifyInstanceElasticMode", req, cb)
  }

  /**
   * 本接口用于获取日志主题列表，支持分页
   */
  async DescribeTopics(
    req: DescribeTopicsRequest,
    cb?: (error: string, rep: DescribeTopicsResponse) => void
  ): Promise<DescribeTopicsResponse> {
    return this.request("DescribeTopics", req, cb)
  }

  /**
   * 修改ip惩罚规则
   */
  async ModifyWafAutoDenyRules(
    req: ModifyWafAutoDenyRulesRequest,
    cb?: (error: string, rep: ModifyWafAutoDenyRulesResponse) => void
  ): Promise<ModifyWafAutoDenyRulesResponse> {
    return this.request("ModifyWafAutoDenyRules", req, cb)
  }

  /**
   * 批量修改防护对象
   */
  async ModifyObjects(
    req: ModifyObjectsRequest,
    cb?: (error: string, rep: ModifyObjectsResponse) => void
  ): Promise<ModifyObjectsResponse> {
    return this.request("ModifyObjects", req, cb)
  }

  /**
   * 查询saas和clb的域名信息
   */
  async DescribeUserDomainInfo(
    req?: DescribeUserDomainInfoRequest,
    cb?: (error: string, rep: DescribeUserDomainInfoResponse) => void
  ): Promise<DescribeUserDomainInfoResponse> {
    return this.request("DescribeUserDomainInfo", req, cb)
  }

  /**
   * Waf  CC V2 Delete接口
   */
  async DeleteCCRule(
    req: DeleteCCRuleRequest,
    cb?: (error: string, rep: DeleteCCRuleResponse) => void
  ): Promise<DeleteCCRuleResponse> {
    return this.request("DeleteCCRule", req, cb)
  }

  /**
   * 解除防护对象组中的域名绑定
   */
  async DeleteProtectGroupDomain(
    req: DeleteProtectGroupDomainRequest,
    cb?: (error: string, rep: DeleteProtectGroupDomainResponse) => void
  ): Promise<DeleteProtectGroupDomainResponse> {
    return this.request("DeleteProtectGroupDomain", req, cb)
  }

  /**
   * 取得信息防泄漏规则列表
   */
  async DescribeAntiInfoLeakageRules(
    req: DescribeAntiInfoLeakageRulesRequest,
    cb?: (error: string, rep: DescribeAntiInfoLeakageRulesResponse) => void
  ): Promise<DescribeAntiInfoLeakageRulesResponse> {
    return this.request("DescribeAntiInfoLeakageRules", req, cb)
  }

  /**
   * 本接口用于搜索WAF访问日志
   */
  async SearchAccessLog(
    req: SearchAccessLogRequest,
    cb?: (error: string, rep: SearchAccessLogResponse) => void
  ): Promise<SearchAccessLogResponse> {
    return this.request("SearchAccessLog", req, cb)
  }

  /**
   * 修改批量精准白名单规则
   */
  async ModifyBatchCustomWhiteRule(
    req: ModifyBatchCustomWhiteRuleRequest,
    cb?: (error: string, rep: ModifyBatchCustomWhiteRuleResponse) => void
  ): Promise<ModifyBatchCustomWhiteRuleResponse> {
    return this.request("ModifyBatchCustomWhiteRule", req, cb)
  }

  /**
   * 描述WAF威胁情报封禁模块配置详情
   */
  async DescribeWafThreatenIntelligence(
    req?: DescribeWafThreatenIntelligenceRequest,
    cb?: (error: string, rep: DescribeWafThreatenIntelligenceResponse) => void
  ): Promise<DescribeWafThreatenIntelligenceResponse> {
    return this.request("DescribeWafThreatenIntelligence", req, cb)
  }

  /**
   * 添加自定义拦截页面，每个用户最多允许添加5个自定义拦截页面，添加完后需要审核通过才可以应用到域名。
   */
  async AddBlockPage(
    req: AddBlockPageRequest,
    cb?: (error: string, rep: AddBlockPageResponse) => void
  ): Promise<AddBlockPageResponse> {
    return this.request("AddBlockPage", req, cb)
  }

  /**
   * 删除一键bypass规则
   */
  async RemoveBypassAllRule(
    req?: RemoveBypassAllRuleRequest,
    cb?: (error: string, rep: RemoveBypassAllRuleResponse) => void
  ): Promise<RemoveBypassAllRuleResponse> {
    return this.request("RemoveBypassAllRule", req, cb)
  }

  /**
   * 场景化后Bot获取UCB自定义规则策略
   */
  async DescribeBotSceneUCBRule(
    req: DescribeBotSceneUCBRuleRequest,
    cb?: (error: string, rep: DescribeBotSceneUCBRuleResponse) => void
  ): Promise<DescribeBotSceneUCBRuleResponse> {
    return this.request("DescribeBotSceneUCBRule", req, cb)
  }

  /**
   * Waf  IP封堵状态查询
   */
  async DescribeIpHitItems(
    req: DescribeIpHitItemsRequest,
    cb?: (error: string, rep: DescribeIpHitItemsResponse) => void
  ): Promise<DescribeIpHitItemsResponse> {
    return this.request("DescribeIpHitItems", req, cb)
  }

  /**
   * api分析页面开关
   */
  async ModifyApiAnalyzeStatus(
    req: ModifyApiAnalyzeStatusRequest,
    cb?: (error: string, rep: ModifyApiAnalyzeStatusResponse) => void
  ): Promise<ModifyApiAnalyzeStatusResponse> {
    return this.request("ModifyApiAnalyzeStatus", req, cb)
  }

  /**
   * 本接口仅创建下载任务，任务返回的下载地址，请用户调用DescribeExports查看任务列表。其中有下载地址CosPath参数。参考文档https://cloud.tencent.com/document/product/614/56449
   */
  async CreateExport(
    req: CreateExportRequest,
    cb?: (error: string, rep: CreateExportResponse) => void
  ): Promise<CreateExportResponse> {
    return this.request("CreateExport", req, cb)
  }

  /**
   * 查询多种条件的聚类分析
   */
  async DescribeHistogram(
    req: DescribeHistogramRequest,
    cb?: (error: string, rep: DescribeHistogramResponse) => void
  ): Promise<DescribeHistogramResponse> {
    return this.request("DescribeHistogram", req, cb)
  }

  /**
   * 获取域名的webshell状态
   */
  async DescribeWebshellStatus(
    req: DescribeWebshellStatusRequest,
    cb?: (error: string, rep: DescribeWebshellStatusResponse) => void
  ): Promise<DescribeWebshellStatusResponse> {
    return this.request("DescribeWebshellStatus", req, cb)
  }

  /**
   * 计费资源购买、续费下单接口
   */
  async GenerateDealsAndPayNew(
    req: GenerateDealsAndPayNewRequest,
    cb?: (error: string, rep: GenerateDealsAndPayNewResponse) => void
  ): Promise<GenerateDealsAndPayNewResponse> {
    return this.request("GenerateDealsAndPayNew", req, cb)
  }

  /**
   * 信息防泄漏删除规则
   */
  async DeleteAntiInfoLeakRule(
    req: DeleteAntiInfoLeakRuleRequest,
    cb?: (error: string, rep: DeleteAntiInfoLeakRuleResponse) => void
  ): Promise<DeleteAntiInfoLeakRuleResponse> {
    return this.request("DeleteAntiInfoLeakRule", req, cb)
  }

  /**
   * 添加规则引擎白名单
   */
  async CreateOwaspWhiteRule(
    req: CreateOwaspWhiteRuleRequest,
    cb?: (error: string, rep: CreateOwaspWhiteRuleResponse) => void
  ): Promise<CreateOwaspWhiteRuleResponse> {
    return this.request("CreateOwaspWhiteRule", req, cb)
  }

  /**
   * 修改地域封禁中的地域信息
   */
  async ModifyAreaBanAreas(
    req: ModifyAreaBanAreasRequest,
    cb?: (error: string, rep: ModifyAreaBanAreasResponse) => void
  ): Promise<ModifyAreaBanAreasResponse> {
    return this.request("ModifyAreaBanAreas", req, cb)
  }

  /**
   * 更新规则的开关
   */
  async ModifyOwaspRuleStatus(
    req: ModifyOwaspRuleStatusRequest,
    cb?: (error: string, rep: ModifyOwaspRuleStatusResponse) => void
  ): Promise<ModifyOwaspRuleStatusResponse> {
    return this.request("ModifyOwaspRuleStatus", req, cb)
  }

  /**
   * 删除自定义拦截页面，所有应用了该拦截页面的域名都会自动删除该拦截页面。
   */
  async DeleteBlockPage(
    req: DeleteBlockPageRequest,
    cb?: (error: string, rep: DeleteBlockPageResponse) => void
  ): Promise<DeleteBlockPageResponse> {
    return this.request("DeleteBlockPage", req, cb)
  }

  /**
   * Waf IP黑白名单编辑接口
   */
  async ModifyIpAccessControl(
    req: ModifyIpAccessControlRequest,
    cb?: (error: string, rep: ModifyIpAccessControlResponse) => void
  ): Promise<ModifyIpAccessControlResponse> {
    return this.request("ModifyIpAccessControl", req, cb)
  }

  /**
   * 获取WAF地域封禁支持的地域列表
   */
  async DescribeAreaBanSupportAreas(
    req?: DescribeAreaBanSupportAreasRequest,
    cb?: (error: string, rep: DescribeAreaBanSupportAreasResponse) => void
  ): Promise<DescribeAreaBanSupportAreasResponse> {
    return this.request("DescribeAreaBanSupportAreas", req, cb)
  }

  /**
   * 修改实例攻击日志投递开关，企业版及以上版本可以开通，否则返回错误
   */
  async ModifyInstanceAttackLogPost(
    req: ModifyInstanceAttackLogPostRequest,
    cb?: (error: string, rep: ModifyInstanceAttackLogPostResponse) => void
  ): Promise<ModifyInstanceAttackLogPostResponse> {
    return this.request("ModifyInstanceAttackLogPost", req, cb)
  }

  /**
   * 获取各个模块具体的规格限制
   */
  async DescribeRuleLimit(
    req: DescribeRuleLimitRequest,
    cb?: (error: string, rep: DescribeRuleLimitResponse) => void
  ): Promise<DescribeRuleLimitResponse> {
    return this.request("DescribeRuleLimit", req, cb)
  }

  /**
   * 删除自定义响应页面，所有应用了该响应页面的域名都会自动删除该响应页面。
   */
  async DeleteResponsePage(
    req: DeleteResponsePageRequest,
    cb?: (error: string, rep: DeleteResponsePageResponse) => void
  ): Promise<DeleteResponsePageResponse> {
    return this.request("DeleteResponsePage", req, cb)
  }

  /**
   * API安全事件详情查询接口
   */
  async DescribeApiSecEventDetail(
    req: DescribeApiSecEventDetailRequest,
    cb?: (error: string, rep: DescribeApiSecEventDetailResponse) => void
  ): Promise<DescribeApiSecEventDetailResponse> {
    return this.request("DescribeApiSecEventDetail", req, cb)
  }

  /**
   * 查询用户所有域名的详细信息
   */
  async DescribeDomains(
    req: DescribeDomainsRequest,
    cb?: (error: string, rep: DescribeDomainsResponse) => void
  ): Promise<DescribeDomainsResponse> {
    return this.request("DescribeDomains", req, cb)
  }

  /**
     * clb-waf 设置防护域名WAF开关
支持批量操作。
     */
  async ModifyHostStatus(
    req: ModifyHostStatusRequest,
    cb?: (error: string, rep: ModifyHostStatusResponse) => void
  ): Promise<ModifyHostStatusResponse> {
    return this.request("ModifyHostStatus", req, cb)
  }

  /**
   * 编辑精准白名单
   */
  async ModifyCustomWhiteRule(
    req: ModifyCustomWhiteRuleRequest,
    cb?: (error: string, rep: ModifyCustomWhiteRuleResponse) => void
  ): Promise<ModifyCustomWhiteRuleResponse> {
    return this.request("ModifyCustomWhiteRule", req, cb)
  }

  /**
   * 增加批量精准白名单规则
   */
  async AddBatchCustomWhiteRule(
    req: AddBatchCustomWhiteRuleRequest,
    cb?: (error: string, rep: AddBatchCustomWhiteRuleResponse) => void
  ): Promise<AddBatchCustomWhiteRuleResponse> {
    return this.request("AddBatchCustomWhiteRule", req, cb)
  }

  /**
   * 【接口复用】场景化后更新Bot的UCB自定义规则，两个调用位置：1.BOT全局白名单 2.BOT场景配置
   */
  async ModifyBotSceneUCBRule(
    req: ModifyBotSceneUCBRuleRequest,
    cb?: (error: string, rep: ModifyBotSceneUCBRuleResponse) => void
  ): Promise<ModifyBotSceneUCBRuleResponse> {
    return this.request("ModifyBotSceneUCBRule", req, cb)
  }

  /**
   * 查询sdk接入配置
   */
  async DescribeLLMSdkAccess(
    req: DescribeLLMSdkAccessRequest,
    cb?: (error: string, rep: DescribeLLMSdkAccessResponse) => void
  ): Promise<DescribeLLMSdkAccessResponse> {
    return this.request("DescribeLLMSdkAccess", req, cb)
  }

  /**
   * 查询单个saaswaf域名详情
   */
  async DescribeDomainDetailsSaas(
    req: DescribeDomainDetailsSaasRequest,
    cb?: (error: string, rep: DescribeDomainDetailsSaasResponse) => void
  ): Promise<DescribeDomainDetailsSaasResponse> {
    return this.request("DescribeDomainDetailsSaas", req, cb)
  }

  /**
   * 删除批量精准白名单规则
   */
  async DeleteBatchCustomWhiteRule(
    req: DeleteBatchCustomWhiteRuleRequest,
    cb?: (error: string, rep: DeleteBatchCustomWhiteRuleResponse) => void
  ): Promise<DeleteBatchCustomWhiteRuleResponse> {
    return this.request("DeleteBatchCustomWhiteRule", req, cb)
  }

  /**
   * Waf IP黑白名单Upsert接口（建议使用CreateIpAccessControl、ModifyIpAccessControl来替换当前接口）
   */
  async UpsertIpAccessControl(
    req: UpsertIpAccessControlRequest,
    cb?: (error: string, rep: UpsertIpAccessControlResponse) => void
  ): Promise<UpsertIpAccessControlResponse> {
    return this.request("UpsertIpAccessControl", req, cb)
  }

  /**
   * 创建CLS投递流任务
   */
  async CreatePostCLSFlow(
    req: CreatePostCLSFlowRequest,
    cb?: (error: string, rep: CreatePostCLSFlowResponse) => void
  ): Promise<CreatePostCLSFlowResponse> {
    return this.request("CreatePostCLSFlow", req, cb)
  }

  /**
   * 生成攻击日志的产生时间柱状图
   */
  async GetAttackHistogram(
    req: GetAttackHistogramRequest,
    cb?: (error: string, rep: GetAttackHistogramResponse) => void
  ): Promise<GetAttackHistogramResponse> {
    return this.request("GetAttackHistogram", req, cb)
  }

  /**
   * 信息防泄漏切换规则开关
   */
  async ModifyAntiInfoLeakRuleStatus(
    req: ModifyAntiInfoLeakRuleStatusRequest,
    cb?: (error: string, rep: ModifyAntiInfoLeakRuleStatusResponse) => void
  ): Promise<ModifyAntiInfoLeakRuleStatusResponse> {
    return this.request("ModifyAntiInfoLeakRuleStatus", req, cb)
  }

  /**
   * 修改域名列表的访问日志开关
   */
  async ModifyDomainsCLSStatus(
    req: ModifyDomainsCLSStatusRequest,
    cb?: (error: string, rep: ModifyDomainsCLSStatusResponse) => void
  ): Promise<ModifyDomainsCLSStatusResponse> {
    return this.request("ModifyDomainsCLSStatus", req, cb)
  }

  /**
   * 获取用户特征规则列表
   */
  async DescribeUserSignatureRuleV2(
    req: DescribeUserSignatureRuleV2Request,
    cb?: (error: string, rep: DescribeUserSignatureRuleV2Response) => void
  ): Promise<DescribeUserSignatureRuleV2Response> {
    return this.request("DescribeUserSignatureRuleV2", req, cb)
  }

  /**
   * 获取CKafka投递流任务列表
   */
  async DescribePostCKafkaFlows(
    req: DescribePostCKafkaFlowsRequest,
    cb?: (error: string, rep: DescribePostCKafkaFlowsResponse) => void
  ): Promise<DescribePostCKafkaFlowsResponse> {
    return this.request("DescribePostCKafkaFlows", req, cb)
  }

  /**
   * 根据过滤条件查询VIP信息
   */
  async DescribeVipInfo(
    req: DescribeVipInfoRequest,
    cb?: (error: string, rep: DescribeVipInfoResponse) => void
  ): Promise<DescribeVipInfoResponse> {
    return this.request("DescribeVipInfo", req, cb)
  }

  /**
   * 批量更改自研版限流规则开关
   */
  async EnableRateLimitsV2(
    req: EnableRateLimitsV2Request,
    cb?: (error: string, rep: EnableRateLimitsV2Response) => void
  ): Promise<EnableRateLimitsV2Response> {
    return this.request("EnableRateLimitsV2", req, cb)
  }

  /**
   * 批量黑白名单删除接口
   */
  async DeleteBatchIpAccessControl(
    req: DeleteBatchIpAccessControlRequest,
    cb?: (error: string, rep: DeleteBatchIpAccessControlResponse) => void
  ): Promise<DeleteBatchIpAccessControlResponse> {
    return this.request("DeleteBatchIpAccessControl", req, cb)
  }

  /**
   * 删除负载均衡型域名，支持批量操作。
   */
  async DeleteHost(
    req: DeleteHostRequest,
    cb?: (error: string, rep: DeleteHostResponse) => void
  ): Promise<DeleteHostResponse> {
    return this.request("DeleteHost", req, cb)
  }

  /**
   * 本接口用于访问日志的快速分析
   */
  async DescribeAccessFastAnalysis(
    req: DescribeAccessFastAnalysisRequest,
    cb?: (error: string, rep: DescribeAccessFastAnalysisResponse) => void
  ): Promise<DescribeAccessFastAnalysisResponse> {
    return this.request("DescribeAccessFastAnalysis", req, cb)
  }

  /**
   * 添加（编辑）地域封禁中的地域信息
   */
  async CreateAreaBanRule(
    req: CreateAreaBanRuleRequest,
    cb?: (error: string, rep: CreateAreaBanRuleResponse) => void
  ): Promise<CreateAreaBanRuleResponse> {
    return this.request("CreateAreaBanRule", req, cb)
  }

  /**
   * 修改实例的自动续费开关
   */
  async ModifyInstanceRenewFlag(
    req: ModifyInstanceRenewFlagRequest,
    cb?: (error: string, rep: ModifyInstanceRenewFlagResponse) => void
  ): Promise<ModifyInstanceRenewFlagResponse> {
    return this.request("ModifyInstanceRenewFlag", req, cb)
  }

  /**
   * 开关开启后，会将客户端的ip和port透传到后端
   */
  async EnableClientMsg(
    req: EnableClientMsgRequest,
    cb?: (error: string, rep: EnableClientMsgResponse) => void
  ): Promise<EnableClientMsgResponse> {
    return this.request("EnableClientMsg", req, cb)
  }

  /**
   * 销毁CKafka投递流任务
   */
  async DestroyPostCKafkaFlow(
    req: DestroyPostCKafkaFlowRequest,
    cb?: (error: string, rep: DestroyPostCKafkaFlowResponse) => void
  ): Promise<DestroyPostCKafkaFlowResponse> {
    return this.request("DestroyPostCKafkaFlow", req, cb)
  }

  /**
   * 获取证书的检查结果
   */
  async DescribeCertificateVerifyResult(
    req: DescribeCertificateVerifyResultRequest,
    cb?: (error: string, rep: DescribeCertificateVerifyResultResponse) => void
  ): Promise<DescribeCertificateVerifyResultResponse> {
    return this.request("DescribeCertificateVerifyResult", req, cb)
  }

  /**
   * Waf IP黑白名单最新版本删除接口
   */
  async DeleteIpAccessControlV2(
    req: DeleteIpAccessControlV2Request,
    cb?: (error: string, rep: DeleteIpAccessControlV2Response) => void
  ): Promise<DeleteIpAccessControlV2Response> {
    return this.request("DeleteIpAccessControlV2", req, cb)
  }

  /**
   * 切换弹性的开关
   */
  async SwitchElasticMode(
    req: SwitchElasticModeRequest,
    cb?: (error: string, rep: SwitchElasticModeResponse) => void
  ): Promise<SwitchElasticModeResponse> {
    return this.request("SwitchElasticMode", req, cb)
  }

  /**
   * 删除词库列表
   */
  async DeleteLLMKeywordLibrary(
    req: DeleteLLMKeywordLibraryRequest,
    cb?: (error: string, rep: DeleteLLMKeywordLibraryResponse) => void
  ): Promise<DeleteLLMKeywordLibraryResponse> {
    return this.request("DeleteLLMKeywordLibrary", req, cb)
  }

  /**
   * Waf  CC V2 Query接口
   */
  async DescribeCCRule(
    req: DescribeCCRuleRequest,
    cb?: (error: string, rep: DescribeCCRuleResponse) => void
  ): Promise<DescribeCCRuleResponse> {
    return this.request("DescribeCCRule", req, cb)
  }

  /**
   * 用户修改自定义词库
   */
  async ModifyLLMKeywordLibrary(
    req: ModifyLLMKeywordLibraryRequest,
    cb?: (error: string, rep: ModifyLLMKeywordLibraryResponse) => void
  ): Promise<ModifyLLMKeywordLibraryResponse> {
    return this.request("ModifyLLMKeywordLibrary", req, cb)
  }

  /**
   * 本接口用于构建日志数量直方图
   */
  async DescribeLogHistogram(
    req: DescribeLogHistogramRequest,
    cb?: (error: string, rep: DescribeLogHistogramResponse) => void
  ): Promise<DescribeLogHistogramResponse> {
    return this.request("DescribeLogHistogram", req, cb)
  }

  /**
   * 批量自定义规则列表接口
   */
  async DescribeBatchCustomRuleList(
    req: DescribeBatchCustomRuleListRequest,
    cb?: (error: string, rep: DescribeBatchCustomRuleListResponse) => void
  ): Promise<DescribeBatchCustomRuleListResponse> {
    return this.request("DescribeBatchCustomRuleList", req, cb)
  }

  /**
   * 获取业务和攻击概览峰值
   */
  async DescribePeakValue(
    req: DescribePeakValueRequest,
    cb?: (error: string, rep: DescribePeakValueResponse) => void
  ): Promise<DescribePeakValueResponse> {
    return this.request("DescribePeakValue", req, cb)
  }

  /**
   * 获取api安全敏感规则列表
   */
  async DescribeApiSecSensitiveRuleList(
    req: DescribeApiSecSensitiveRuleListRequest,
    cb?: (error: string, rep: DescribeApiSecSensitiveRuleListResponse) => void
  ): Promise<DescribeApiSecSensitiveRuleListResponse> {
    return this.request("DescribeApiSecSensitiveRuleList", req, cb)
  }

  /**
   * 添加自定义响应页面，每个用户最多允许添加5个自定义响应页面，添加完后需要审核通过才可以应用到域名。
   */
  async AddResponsePage(
    req: AddResponsePageRequest,
    cb?: (error: string, rep: AddResponsePageResponse) => void
  ): Promise<AddResponsePageResponse> {
    return this.request("AddResponsePage", req, cb)
  }

  /**
   * 查询规则引擎的规则类型列表
   */
  async DescribeOwaspRuleTypes(
    req: DescribeOwaspRuleTypesRequest,
    cb?: (error: string, rep: DescribeOwaspRuleTypesResponse) => void
  ): Promise<DescribeOwaspRuleTypesResponse> {
    return this.request("DescribeOwaspRuleTypes", req, cb)
  }

  /**
   * 修改域名新规则状态
   */
  async ModifyOwaspDomainUpdateStatus(
    req: ModifyOwaspDomainUpdateStatusRequest,
    cb?: (error: string, rep: ModifyOwaspDomainUpdateStatusResponse) => void
  ): Promise<ModifyOwaspDomainUpdateStatusResponse> {
    return this.request("ModifyOwaspDomainUpdateStatus", req, cb)
  }

  /**
   * 删除攻击日志下载任务记录
   */
  async DeleteAttackDownloadRecord(
    req: DeleteAttackDownloadRecordRequest,
    cb?: (error: string, rep: DeleteAttackDownloadRecordResponse) => void
  ): Promise<DeleteAttackDownloadRecordResponse> {
    return this.request("DeleteAttackDownloadRecord", req, cb)
  }

  /**
   * 修改 LLM 规则
   */
  async ModifyLLMWafProtectRule(
    req: ModifyLLMWafProtectRuleRequest,
    cb?: (error: string, rep: ModifyLLMWafProtectRuleResponse) => void
  ): Promise<ModifyLLMWafProtectRuleResponse> {
    return this.request("ModifyLLMWafProtectRule", req, cb)
  }

  /**
   * 添加地域封禁中的地域信息
   */
  async AddAreaBanAreas(
    req: AddAreaBanAreasRequest,
    cb?: (error: string, rep: AddAreaBanAreasResponse) => void
  ): Promise<AddAreaBanAreasResponse> {
    return this.request("AddAreaBanAreas", req, cb)
  }

  /**
   * 攻击总览
   */
  async DescribeAttackOverview(
    req: DescribeAttackOverviewRequest,
    cb?: (error: string, rep: DescribeAttackOverviewResponse) => void
  ): Promise<DescribeAttackOverviewResponse> {
    return this.request("DescribeAttackOverview", req, cb)
  }

  /**
   * 获取集团账号角色
   */
  async GetOrganizationRole(
    req?: GetOrganizationRoleRequest,
    cb?: (error: string, rep: GetOrganizationRoleResponse) => void
  ): Promise<GetOrganizationRoleResponse> {
    return this.request("GetOrganizationRole", req, cb)
  }

  /**
   * 查看CLB/TSE防护对象列表
   */
  async DescribeObjects(
    req: DescribeObjectsRequest,
    cb?: (error: string, rep: DescribeObjectsResponse) => void
  ): Promise<DescribeObjectsResponse> {
    return this.request("DescribeObjects", req, cb)
  }

  /**
   * 更新规则类型的防护模式
   */
  async ModifyOwaspRuleTypeAction(
    req: ModifyOwaspRuleTypeActionRequest,
    cb?: (error: string, rep: ModifyOwaspRuleTypeActionResponse) => void
  ): Promise<ModifyOwaspRuleTypeActionResponse> {
    return this.request("ModifyOwaspRuleTypeAction", req, cb)
  }

  /**
   * 编辑规则引擎白名单
   */
  async ModifyOwaspWhiteRule(
    req: ModifyOwaspWhiteRuleRequest,
    cb?: (error: string, rep: ModifyOwaspWhiteRuleResponse) => void
  ): Promise<ModifyOwaspWhiteRuleResponse> {
    return this.request("ModifyOwaspWhiteRule", req, cb)
  }

  /**
   * api安全事件列表
   */
  async DescribeApiSecEventList(
    req: DescribeApiSecEventListRequest,
    cb?: (error: string, rep: DescribeApiSecEventListResponse) => void
  ): Promise<DescribeApiSecEventListResponse> {
    return this.request("DescribeApiSecEventList", req, cb)
  }

  /**
   * clb-waf中获取防护域名列表
   */
  async DescribeHosts(
    req: DescribeHostsRequest,
    cb?: (error: string, rep: DescribeHostsResponse) => void
  ): Promise<DescribeHostsResponse> {
    return this.request("DescribeHosts", req, cb)
  }

  /**
   * 添加SaaS型WAF防护域名
   */
  async AddSpartaProtection(
    req: AddSpartaProtectionRequest,
    cb?: (error: string, rep: AddSpartaProtectionResponse) => void
  ): Promise<AddSpartaProtectionResponse> {
    return this.request("AddSpartaProtection", req, cb)
  }

  /**
   * 批量自定义规则开关接口
   */
  async ModifyBatchCustomRuleStatus(
    req: ModifyBatchCustomRuleStatusRequest,
    cb?: (error: string, rep: ModifyBatchCustomRuleStatusResponse) => void
  ): Promise<ModifyBatchCustomRuleStatusResponse> {
    return this.request("ModifyBatchCustomRuleStatus", req, cb)
  }

  /**
   * 获取防护状态以及生效的实例id
   */
  async DescribePolicyStatus(
    req: DescribePolicyStatusRequest,
    cb?: (error: string, rep: DescribePolicyStatusResponse) => void
  ): Promise<DescribePolicyStatusResponse> {
    return this.request("DescribePolicyStatus", req, cb)
  }

  /**
   * 导出词库文件
   */
  async ExportLLMKeywordLib(
    req: ExportLLMKeywordLibRequest,
    cb?: (error: string, rep: ExportLLMKeywordLibResponse) => void
  ): Promise<ExportLLMKeywordLibResponse> {
    return this.request("ExportLLMKeywordLib", req, cb)
  }

  /**
   * 获取BOT场景列表与概览
   */
  async DescribeBotSceneList(
    req: DescribeBotSceneListRequest,
    cb?: (error: string, rep: DescribeBotSceneListResponse) => void
  ): Promise<DescribeBotSceneListResponse> {
    return this.request("DescribeBotSceneList", req, cb)
  }

  /**
   * 查询Top5的攻击域名
   */
  async DescribeTopAttackDomain(
    req: DescribeTopAttackDomainRequest,
    cb?: (error: string, rep: DescribeTopAttackDomainResponse) => void
  ): Promise<DescribeTopAttackDomainResponse> {
    return this.request("DescribeTopAttackDomain", req, cb)
  }

  /**
   * bot子场景开关
   */
  async ModifyBotSceneStatus(
    req: ModifyBotSceneStatusRequest,
    cb?: (error: string, rep: ModifyBotSceneStatusResponse) => void
  ): Promise<ModifyBotSceneStatusResponse> {
    return this.request("ModifyBotSceneStatus", req, cb)
  }

  /**
   * 配置WAF威胁情报封禁模块详情
   */
  async ModifyWafThreatenIntelligence(
    req: ModifyWafThreatenIntelligenceRequest,
    cb?: (error: string, rep: ModifyWafThreatenIntelligenceResponse) => void
  ): Promise<ModifyWafThreatenIntelligenceResponse> {
    return this.request("ModifyWafThreatenIntelligence", req, cb)
  }

  /**
   * 编辑负载均衡型WAF防护域名配置
   */
  async ModifyHost(
    req: ModifyHostRequest,
    cb?: (error: string, rep: ModifyHostResponse) => void
  ): Promise<ModifyHostResponse> {
    return this.request("ModifyHost", req, cb)
  }

  /**
   * 批量IP黑白名单新增接口
   */
  async ModifyBatchIpAccessControl(
    req: ModifyBatchIpAccessControlRequest,
    cb?: (error: string, rep: ModifyBatchIpAccessControlResponse) => void
  ): Promise<ModifyBatchIpAccessControlResponse> {
    return this.request("ModifyBatchIpAccessControl", req, cb)
  }

  /**
   * 查询Tiga引擎规则类型及状态
   */
  async DescribeUserSignatureClass(
    req: DescribeUserSignatureClassRequest,
    cb?: (error: string, rep: DescribeUserSignatureClassResponse) => void
  ): Promise<DescribeUserSignatureClassResponse> {
    return this.request("DescribeUserSignatureClass", req, cb)
  }

  /**
   * Bot_V2 bot总开关更新
   */
  async ModifyBotStatus(
    req: ModifyBotStatusRequest,
    cb?: (error: string, rep: ModifyBotStatusResponse) => void
  ): Promise<ModifyBotStatusResponse> {
    return this.request("ModifyBotStatus", req, cb)
  }

  /**
   * 批量新增自定义规则接口
   */
  async AddBatchCustomRule(
    req: AddBatchCustomRuleRequest,
    cb?: (error: string, rep: AddBatchCustomRuleResponse) => void
  ): Promise<AddBatchCustomRuleResponse> {
    return this.request("AddBatchCustomRule", req, cb)
  }

  /**
   * 开启、关闭WAF开关
   */
  async ModifyProtectionStatus(
    req: ModifyProtectionStatusRequest,
    cb?: (error: string, rep: ModifyProtectionStatusResponse) => void
  ): Promise<ModifyProtectionStatusResponse> {
    return this.request("ModifyProtectionStatus", req, cb)
  }

  /**
   * 获取防护对象组详情
   */
  async DescribeProtectGroup(
    req: DescribeProtectGroupRequest,
    cb?: (error: string, rep: DescribeProtectGroupResponse) => void
  ): Promise<DescribeProtectGroupResponse> {
    return this.request("DescribeProtectGroup", req, cb)
  }

  /**
   * Saas型WAF接入查询加密套件信息
   */
  async DescribeCiphersDetail(
    req?: DescribeCiphersDetailRequest,
    cb?: (error: string, rep: DescribeCiphersDetailResponse) => void
  ): Promise<DescribeCiphersDetailResponse> {
    return this.request("DescribeCiphersDetail", req, cb)
  }

  /**
   * 获取规则引擎白名单列表
   */
  async DescribeOwaspWhiteRules(
    req: DescribeOwaspWhiteRulesRequest,
    cb?: (error: string, rep: DescribeOwaspWhiteRulesResponse) => void
  ): Promise<DescribeOwaspWhiteRulesResponse> {
    return this.request("DescribeOwaspWhiteRules", req, cb)
  }

  /**
   * 删除大模型内容防护规则
   */
  async DeleteLLMContentRule(
    req: DeleteLLMContentRuleRequest,
    cb?: (error: string, rep: DeleteLLMContentRuleResponse) => void
  ): Promise<DeleteLLMContentRuleResponse> {
    return this.request("DeleteLLMContentRule", req, cb)
  }

  /**
   * 修改防护域名的地域封禁状态
   */
  async ModifyAreaBanStatus(
    req: ModifyAreaBanStatusRequest,
    cb?: (error: string, rep: ModifyAreaBanStatusResponse) => void
  ): Promise<ModifyAreaBanStatusResponse> {
    return this.request("ModifyAreaBanStatus", req, cb)
  }

  /**
   * 查询关键词列表
   */
  async DescribeLLMKeywordLibrary(
    req: DescribeLLMKeywordLibraryRequest,
    cb?: (error: string, rep: DescribeLLMKeywordLibraryResponse) => void
  ): Promise<DescribeLLMKeywordLibraryResponse> {
    return this.request("DescribeLLMKeywordLibrary", req, cb)
  }

  /**
   * 获取防篡改url
   */
  async DescribeAntiFakeRules(
    req: DescribeAntiFakeRulesRequest,
    cb?: (error: string, rep: DescribeAntiFakeRulesResponse) => void
  ): Promise<DescribeAntiFakeRulesResponse> {
    return this.request("DescribeAntiFakeRules", req, cb)
  }

  /**
   * 获取发现域名列表接口
   */
  async DescribeFindDomainList(
    req: DescribeFindDomainListRequest,
    cb?: (error: string, rep: DescribeFindDomainListResponse) => void
  ): Promise<DescribeFindDomainListResponse> {
    return this.request("DescribeFindDomainList", req, cb)
  }

  /**
   * 获取CLS投递流任务列表
   */
  async DescribePostCLSFlows(
    req: DescribePostCLSFlowsRequest,
    cb?: (error: string, rep: DescribePostCLSFlowsResponse) => void
  ): Promise<DescribePostCLSFlowsResponse> {
    return this.request("DescribePostCLSFlows", req, cb)
  }

  /**
   * 查询单实例、单日的按小时账单明细，包含账单预估总额、分项费用、分时趋势和分时明细
   */
  async DescribeLLMHourBillDetail(
    req: DescribeLLMHourBillDetailRequest,
    cb?: (error: string, rep: DescribeLLMHourBillDetailResponse) => void
  ): Promise<DescribeLLMHourBillDetailResponse> {
    return this.request("DescribeLLMHourBillDetail", req, cb)
  }

  /**
   * 本接口用于访问日志柱状趋势图
   */
  async DescribeAccessHistogram(
    req: DescribeAccessHistogramRequest,
    cb?: (error: string, rep: DescribeAccessHistogramResponse) => void
  ): Promise<DescribeAccessHistogramResponse> {
    return this.request("DescribeAccessHistogram", req, cb)
  }

  /**
     * 查询后付费实例列表。响应结构与 DescribeInstances 保持一致，全量返回实例字段（含各类套餐包信息），并额外填充 LLMTokenUsage（当天 token 消耗量与近 7 天趋势）。

针对按量后付费基础安全实例（Edition 为 sparta-waf / clb-waf），额外返回实例维度的实时统计，用于控制台「实例管理」页展示：
1. DomainCount：实时去重后的接入域名数（含云原生防护对象默认虚拟域名）；
2. ExpertRuleCount：实时开启的专家规则数，口径为接入域名数 × 1；
3. CustomRuleCount：该实例下所有接入域名的实时自定义规则条数之和。

注意事项：
- 上述 3 个字段均为调用时刻的实时快照，非按小时的计费计量值；
- 与账单接口 DescribeWafPostpaidBillDetail 返回的小时计量值（DomainUsage / ExpertUsage / CustomUsage）可能存在差异：账单侧按自然小时计量、包含小时内已删除的规则，且自定义规则在多实例共用同一域名时会平分并向上取整，而本接口不做平分、不含已删除规则；
- Edition 为 llm-sdk-waf 等非基础安全实例无域名接入与规则概念，上述 3 个字段固定为 0。
     */
  async DescribeAfterPayInstances(
    req: DescribeAfterPayInstancesRequest,
    cb?: (error: string, rep: DescribeAfterPayInstancesResponse) => void
  ): Promise<DescribeAfterPayInstancesResponse> {
    return this.request("DescribeAfterPayInstances", req, cb)
  }

  /**
   * 批量IP黑白名单新增接口
   */
  async CreateBatchIpAccessControl(
    req: CreateBatchIpAccessControlRequest,
    cb?: (error: string, rep: CreateBatchIpAccessControlResponse) => void
  ): Promise<CreateBatchIpAccessControlResponse> {
    return this.request("CreateBatchIpAccessControl", req, cb)
  }

  /**
   * 获取LLM大模型内容防护规则
   */
  async DescribeLLMContentRuleList(
    req?: DescribeLLMContentRuleListRequest,
    cb?: (error: string, rep: DescribeLLMContentRuleListResponse) => void
  ): Promise<DescribeLLMContentRuleListResponse> {
    return this.request("DescribeLLMContentRuleList", req, cb)
  }

  /**
   * 查询SaaS型WAF支持的TLS版本
   */
  async DescribeTlsVersion(
    req?: DescribeTlsVersionRequest,
    cb?: (error: string, rep: DescribeTlsVersionResponse) => void
  ): Promise<DescribeTlsVersionResponse> {
    return this.request("DescribeTlsVersion", req, cb)
  }

  /**
   * 编辑信息防泄漏规则
   */
  async ModifyAntiInfoLeakRules(
    req: ModifyAntiInfoLeakRulesRequest,
    cb?: (error: string, rep: ModifyAntiInfoLeakRulesResponse) => void
  ): Promise<ModifyAntiInfoLeakRulesResponse> {
    return this.request("ModifyAntiInfoLeakRules", req, cb)
  }

  /**
   * Waf IP黑白名单新增接口
   */
  async CreateIpAccessControl(
    req: CreateIpAccessControlRequest,
    cb?: (error: string, rep: CreateIpAccessControlResponse) => void
  ): Promise<CreateIpAccessControlResponse> {
    return this.request("CreateIpAccessControl", req, cb)
  }

  /**
   * 添加防篡改url
   */
  async AddAntiFakeUrl(
    req: AddAntiFakeUrlRequest,
    cb?: (error: string, rep: AddAntiFakeUrlResponse) => void
  ): Promise<AddAntiFakeUrlResponse> {
    return this.request("AddAntiFakeUrl", req, cb)
  }

  /**
   * 获取waf流量访问趋势
   */
  async DescribeFlowTrend(
    req: DescribeFlowTrendRequest,
    cb?: (error: string, rep: DescribeFlowTrendResponse) => void
  ): Promise<DescribeFlowTrendResponse> {
    return this.request("DescribeFlowTrend", req, cb)
  }

  /**
   * 查询Tiga引擎大类规则及其防护模式
   */
  async DescribeProtectionModes(
    req: DescribeProtectionModesRequest,
    cb?: (error: string, rep: DescribeProtectionModesResponse) => void
  ): Promise<DescribeProtectionModesResponse> {
    return this.request("DescribeProtectionModes", req, cb)
  }

  /**
   * 大模型请求内容和响应内容审核接口
   */
  async DescribeQClawContentSecCheck(
    req: DescribeQClawContentSecCheckRequest,
    cb?: (error: string, rep: DescribeQClawContentSecCheckResponse) => void
  ): Promise<DescribeQClawContentSecCheckResponse> {
    return this.request("DescribeQClawContentSecCheck", req, cb)
  }

  /**
   * 创建限流规则
   */
  async CreateRateLimitV2(
    req: CreateRateLimitV2Request,
    cb?: (error: string, rep: CreateRateLimitV2Response) => void
  ): Promise<CreateRateLimitV2Response> {
    return this.request("CreateRateLimitV2", req, cb)
  }

  /**
   * 在负载均衡型WAF的添加、编辑域名配置的时候，需要展示负载均衡型WAF（clb-waf)支持的地域列表，通过DescribeUserClbWafRegions既可以获得当前对客户已经开放的地域列表
   */
  async DescribeUserClbWafRegions(
    req: DescribeUserClbWafRegionsRequest,
    cb?: (error: string, rep: DescribeUserClbWafRegionsResponse) => void
  ): Promise<DescribeUserClbWafRegionsResponse> {
    return this.request("DescribeUserClbWafRegions", req, cb)
  }

  /**
   * 计费资源购买、续费下单接口
   */
  async CreateDeals(
    req: CreateDealsRequest,
    cb?: (error: string, rep: CreateDealsResponse) => void
  ): Promise<CreateDealsResponse> {
    return this.request("CreateDeals", req, cb)
  }

  /**
   * 修改域名规则白名单
   */
  async ModifyDomainWhiteRule(
    req: ModifyDomainWhiteRuleRequest,
    cb?: (error: string, rep: ModifyDomainWhiteRuleResponse) => void
  ): Promise<ModifyDomainWhiteRuleResponse> {
    return this.request("ModifyDomainWhiteRule", req, cb)
  }

  /**
   * 开启或禁用访问控制（自定义策略）
   */
  async ModifyCustomRuleStatus(
    req: ModifyCustomRuleStatusRequest,
    cb?: (error: string, rep: ModifyCustomRuleStatusResponse) => void
  ): Promise<ModifyCustomRuleStatusResponse> {
    return this.request("ModifyCustomRuleStatus", req, cb)
  }

  /**
   * 供用户控制台调用，删除Tiga规则引擎白名单。
   */
  async DeleteAttackWhiteRule(
    req: DeleteAttackWhiteRuleRequest,
    cb?: (error: string, rep: DeleteAttackWhiteRuleResponse) => void
  ): Promise<DeleteAttackWhiteRuleResponse> {
    return this.request("DeleteAttackWhiteRule", req, cb)
  }

  /**
   * 新建防护对象组
   */
  async CreateProtectGroup(
    req: CreateProtectGroupRequest,
    cb?: (error: string, rep: CreateProtectGroupResponse) => void
  ): Promise<CreateProtectGroupResponse> {
    return this.request("CreateProtectGroup", req, cb)
  }

  /**
   * Waf  CC V2 Upsert接口
   */
  async UpsertCCRule(
    req: UpsertCCRuleRequest,
    cb?: (error: string, rep: UpsertCCRuleResponse) => void
  ): Promise<UpsertCCRuleResponse> {
    return this.request("UpsertCCRule", req, cb)
  }

  /**
   * Waf ip黑白名单查询
   */
  async DescribeIpAccessControl(
    req: DescribeIpAccessControlRequest,
    cb?: (error: string, rep: DescribeIpAccessControlResponse) => void
  ): Promise<DescribeIpAccessControlResponse> {
    return this.request("DescribeIpAccessControl", req, cb)
  }

  /**
   * 获取Bot场景全局概览
   */
  async DescribeBotSceneOverview(
    req: DescribeBotSceneOverviewRequest,
    cb?: (error: string, rep: DescribeBotSceneOverviewResponse) => void
  ): Promise<DescribeBotSceneOverviewResponse> {
    return this.request("DescribeBotSceneOverview", req, cb)
  }

  /**
   * 供用户控制台调用，增加Tiga规则引擎白名单。
   */
  async AddAttackWhiteRule(
    req: AddAttackWhiteRuleRequest,
    cb?: (error: string, rep: AddAttackWhiteRuleResponse) => void
  ): Promise<AddAttackWhiteRuleResponse> {
    return this.request("AddAttackWhiteRule", req, cb)
  }

  /**
   * 获取防护配置中的访问控制策略列表
   */
  async DescribeCustomRuleList(
    req: DescribeCustomRuleListRequest,
    cb?: (error: string, rep: DescribeCustomRuleListResponse) => void
  ): Promise<DescribeCustomRuleListResponse> {
    return this.request("DescribeCustomRuleList", req, cb)
  }

  /**
   * 获取域名概况
   */
  async DescribeDomainCountInfo(
    req?: DescribeDomainCountInfoRequest,
    cb?: (error: string, rep: DescribeDomainCountInfoResponse) => void
  ): Promise<DescribeDomainCountInfoResponse> {
    return this.request("DescribeDomainCountInfo", req, cb)
  }

  /**
     * 本接口用于检索分析日志，使用该接口时请注意如下事项：
1. 该接口除受默认接口请求频率限制外，针对单个日志主题，查询并发数不能超过15。
2. 检索语法建议使用CQL语法规则，请使用SyntaxRule参数，将值设置为1。
3. API返回数据包最大49MB，建议启用 gzip 压缩（HTTP Request Header Accept-Encoding:gzip）。
     */
  async SearchLog(
    req: SearchLogRequest,
    cb?: (error: string, rep: SearchLogResponse) => void
  ): Promise<SearchLogResponse> {
    return this.request("SearchLog", req, cb)
  }

  /**
   * 更新Tiga引擎下大类规则的防护模式
   */
  async UpdateProtectionModes(
    req: UpdateProtectionModesRequest,
    cb?: (error: string, rep: UpdateProtectionModesResponse) => void
  ): Promise<UpdateProtectionModesResponse> {
    return this.request("UpdateProtectionModes", req, cb)
  }

  /**
   * 更改防护等级
   */
  async ModifyProtectionLevel(
    req: ModifyProtectionLevelRequest,
    cb?: (error: string, rep: ModifyProtectionLevelResponse) => void
  ): Promise<ModifyProtectionLevelResponse> {
    return this.request("ModifyProtectionLevel", req, cb)
  }

  /**
   * SaaS型WAF删除防护域名
   */
  async DeleteSpartaProtection(
    req: DeleteSpartaProtectionRequest,
    cb?: (error: string, rep: DeleteSpartaProtectionResponse) => void
  ): Promise<DeleteSpartaProtectionResponse> {
    return this.request("DeleteSpartaProtection", req, cb)
  }

  /**
   * 切换域名的规则开关
   */
  async SwitchDomainRules(
    req: SwitchDomainRulesRequest,
    cb?: (error: string, rep: SwitchDomainRulesResponse) => void
  ): Promise<SwitchDomainRulesResponse> {
    return this.request("SwitchDomainRules", req, cb)
  }

  /**
   * 编辑SAAS型接入的紧急CC防护状态
   */
  async UpsertCCAutoStatus(
    req: UpsertCCAutoStatusRequest,
    cb?: (error: string, rep: UpsertCCAutoStatusResponse) => void
  ): Promise<UpsertCCAutoStatusResponse> {
    return this.request("UpsertCCAutoStatus", req, cb)
  }

  /**
   * 查询该用户是否被加入了全局的bypass列表
   */
  async QueryBypassAllStatus(
    req?: QueryBypassAllStatusRequest,
    cb?: (error: string, rep: QueryBypassAllStatusResponse) => void
  ): Promise<QueryBypassAllStatusResponse> {
    return this.request("QueryBypassAllStatus", req, cb)
  }

  /**
   * 更新规则类型的开关
   */
  async ModifyOwaspRuleTypeStatus(
    req: ModifyOwaspRuleTypeStatusRequest,
    cb?: (error: string, rep: ModifyOwaspRuleTypeStatusResponse) => void
  ): Promise<ModifyOwaspRuleTypeStatusResponse> {
    return this.request("ModifyOwaspRuleTypeStatus", req, cb)
  }

  /**
   * 销毁CLS投递流任务
   */
  async DestroyPostCLSFlow(
    req: DestroyPostCLSFlowRequest,
    cb?: (error: string, rep: DestroyPostCLSFlowResponse) => void
  ): Promise<DestroyPostCLSFlowResponse> {
    return this.request("DestroyPostCLSFlow", req, cb)
  }

  /**
   * Waf 批量防护IP黑白名单查询
   */
  async DescribeBatchIpAccessControl(
    req: DescribeBatchIpAccessControlRequest,
    cb?: (error: string, rep: DescribeBatchIpAccessControlResponse) => void
  ): Promise<DescribeBatchIpAccessControlResponse> {
    return this.request("DescribeBatchIpAccessControl", req, cb)
  }

  /**
   * 查询 Tool Call 规则
   */
  async DescribeLLMWafToolCallRules(
    req: DescribeLLMWafToolCallRulesRequest,
    cb?: (error: string, rep: DescribeLLMWafToolCallRulesResponse) => void
  ): Promise<DescribeLLMWafToolCallRulesResponse> {
    return this.request("DescribeLLMWafToolCallRules", req, cb)
  }

  /**
   * 返回ip惩罚规则详细信息
   */
  async DescribeWafAutoDenyRules(
    req: DescribeWafAutoDenyRulesRequest,
    cb?: (error: string, rep: DescribeWafAutoDenyRulesResponse) => void
  ): Promise<DescribeWafAutoDenyRulesResponse> {
    return this.request("DescribeWafAutoDenyRules", req, cb)
  }

  /**
   * 根据文件Hash查询Skill安全检测结果
   */
  async DescribeSkillSecScanResult(
    req: DescribeSkillSecScanResultRequest,
    cb?: (error: string, rep: DescribeSkillSecScanResultResponse) => void
  ): Promise<DescribeSkillSecScanResultResponse> {
    return this.request("DescribeSkillSecScanResult", req, cb)
  }

  /**
   * 查询规则引擎的规则列表
   */
  async DescribeOwaspRules(
    req: DescribeOwaspRulesRequest,
    cb?: (error: string, rep: DescribeOwaspRulesResponse) => void
  ): Promise<DescribeOwaspRulesResponse> {
    return this.request("DescribeOwaspRules", req, cb)
  }

  /**
   * 设置waf防护状态
   */
  async ModifySpartaProtectionMode(
    req: ModifySpartaProtectionModeRequest,
    cb?: (error: string, rep: ModifySpartaProtectionModeResponse) => void
  ): Promise<ModifySpartaProtectionModeResponse> {
    return this.request("ModifySpartaProtectionMode", req, cb)
  }

  /**
   * 删除CC攻击的session设置
   */
  async DeleteSession(
    req: DeleteSessionRequest,
    cb?: (error: string, rep: DeleteSessionResponse) => void
  ): Promise<DeleteSessionResponse> {
    return this.request("DeleteSession", req, cb)
  }

  /**
   * 获取域名的规则白名单
   */
  async DescribeDomainWhiteRules(
    req: DescribeDomainWhiteRulesRequest,
    cb?: (error: string, rep: DescribeDomainWhiteRulesResponse) => void
  ): Promise<DescribeDomainWhiteRulesResponse> {
    return this.request("DescribeDomainWhiteRules", req, cb)
  }

  /**
   * llmwaf-sdk边界接入配置接口
   */
  async ModifyLLMSdkAccess(
    req: ModifyLLMSdkAccessRequest,
    cb?: (error: string, rep: ModifyLLMSdkAccessResponse) => void
  ): Promise<ModifyLLMSdkAccessResponse> {
    return this.request("ModifyLLMSdkAccess", req, cb)
  }

  /**
   * 设置域名的webshell状态。
   */
  async ModifyWebshellStatus(
    req: ModifyWebshellStatusRequest,
    cb?: (error: string, rep: ModifyWebshellStatusResponse) => void
  ): Promise<ModifyWebshellStatusResponse> {
    return this.request("ModifyWebshellStatus", req, cb)
  }

  /**
   * 展示自定义页面的引用规则
   */
  async DescribeCustomPageRule(
    req: DescribeCustomPageRuleRequest,
    cb?: (error: string, rep: DescribeCustomPageRuleResponse) => void
  ): Promise<DescribeCustomPageRuleResponse> {
    return this.request("DescribeCustomPageRule", req, cb)
  }

  /**
   * llmwaf-sdk删除接入配置接口
   */
  async DeleteLLMSdkAccess(
    req: DeleteLLMSdkAccessRequest,
    cb?: (error: string, rep: DeleteLLMSdkAccessResponse) => void
  ): Promise<DeleteLLMSdkAccessResponse> {
    return this.request("DeleteLLMSdkAccess", req, cb)
  }

  /**
   * 本接口用于删除日志下载任务
   */
  async DeleteExport(
    req: DeleteExportRequest,
    cb?: (error: string, rep: DeleteExportResponse) => void
  ): Promise<DeleteExportResponse> {
    return this.request("DeleteExport", req, cb)
  }

  /**
   * 获取防护配置中的精准白名单策略列表
   */
  async DescribeCustomWhiteRule(
    req: DescribeCustomWhiteRuleRequest,
    cb?: (error: string, rep: DescribeCustomWhiteRuleResponse) => void
  ): Promise<DescribeCustomWhiteRuleResponse> {
    return this.request("DescribeCustomWhiteRule", req, cb)
  }

  /**
   * clb-waf获取防护域名详情
   */
  async DescribeHost(
    req: DescribeHostRequest,
    cb?: (error: string, rep: DescribeHostResponse) => void
  ): Promise<DescribeHostResponse> {
    return this.request("DescribeHost", req, cb)
  }

  /**
   * 大模型安全代答生成接口。当用户输入命中内容安全风险检测规则时，调用本接口由大模型实时生成安全合规的替代回答。
   */
  async GenerateLLMSecAnswer(
    req: GenerateLLMSecAnswerRequest,
    cb?: (error: string, rep: GenerateLLMSecAnswerResponse) => void
  ): Promise<GenerateLLMSecAnswerResponse> {
    return this.request("GenerateLLMSecAnswer", req, cb)
  }

  /**
   * 修改用户防护规则，开启关闭具体的某条规则
   */
  async ModifyUserSignatureRuleV2(
    req: ModifyUserSignatureRuleV2Request,
    cb?: (error: string, rep: ModifyUserSignatureRuleV2Response) => void
  ): Promise<ModifyUserSignatureRuleV2Response> {
    return this.request("ModifyUserSignatureRuleV2", req, cb)
  }

  /**
   * 本接口用于获取访问日志导出列表
   */
  async DescribeAccessExports(
    req: DescribeAccessExportsRequest,
    cb?: (error: string, rep: DescribeAccessExportsResponse) => void
  ): Promise<DescribeAccessExportsResponse> {
    return this.request("DescribeAccessExports", req, cb)
  }

  /**
   * 添加域名的首先验证是否购买了套餐，是否没有达到购买套餐的限制，域名是否已经添加
   */
  async DescribeHostLimit(
    req: DescribeHostLimitRequest,
    cb?: (error: string, rep: DescribeHostLimitResponse) => void
  ): Promise<DescribeHostLimitResponse> {
    return this.request("DescribeHostLimit", req, cb)
  }

  /**
   * 获取套餐实例的弹性qps上限
   */
  async GetInstanceQpsLimit(
    req: GetInstanceQpsLimitRequest,
    cb?: (error: string, rep: GetInstanceQpsLimitResponse) => void
  ): Promise<GetInstanceQpsLimitResponse> {
    return this.request("GetInstanceQpsLimit", req, cb)
  }

  /**
   * 获取地域封禁规则配置
   */
  async DescribeAreaBanRule(
    req: DescribeAreaBanRuleRequest,
    cb?: (error: string, rep: DescribeAreaBanRuleResponse) => void
  ): Promise<DescribeAreaBanRuleResponse> {
    return this.request("DescribeAreaBanRule", req, cb)
  }

  /**
   * 本接口用于删除访问日志导出
   */
  async DeleteAccessExport(
    req: DeleteAccessExportRequest,
    cb?: (error: string, rep: DeleteAccessExportResponse) => void
  ): Promise<DeleteAccessExportResponse> {
    return this.request("DeleteAccessExport", req, cb)
  }

  /**
   * 获取批量精准白名单的规则列表
   */
  async DescribeBatchCustomWhiteRules(
    req: DescribeBatchCustomWhiteRulesRequest,
    cb?: (error: string, rep: DescribeBatchCustomWhiteRulesResponse) => void
  ): Promise<DescribeBatchCustomWhiteRulesResponse> {
    return this.request("DescribeBatchCustomWhiteRules", req, cb)
  }

  /**
   * 删除域名规则白名单
   */
  async DeleteDomainWhiteRules(
    req: DeleteDomainWhiteRulesRequest,
    cb?: (error: string, rep: DeleteDomainWhiteRulesResponse) => void
  ): Promise<DeleteDomainWhiteRulesResponse> {
    return this.request("DeleteDomainWhiteRules", req, cb)
  }

  /**
   * 获取添加域名操作的结果
   */
  async DescribeDomainVerifyResult(
    req: DescribeDomainVerifyResultRequest,
    cb?: (error: string, rep: DescribeDomainVerifyResultResponse) => void
  ): Promise<DescribeDomainVerifyResultResponse> {
    return this.request("DescribeDomainVerifyResult", req, cb)
  }

  /**
   * 切换大模型内容防护规则开关
   */
  async ModifyLLMContentRuleStatus(
    req: ModifyLLMContentRuleStatusRequest,
    cb?: (error: string, rep: ModifyLLMContentRuleStatusResponse) => void
  ): Promise<ModifyLLMContentRuleStatusResponse> {
    return this.request("ModifyLLMContentRuleStatus", req, cb)
  }

  /**
   * 供用户控制台调用，修改Tiga规则引擎白名单。
   */
  async ModifyAttackWhiteRule(
    req: ModifyAttackWhiteRuleRequest,
    cb?: (error: string, rep: ModifyAttackWhiteRuleResponse) => void
  ): Promise<ModifyAttackWhiteRuleResponse> {
    return this.request("ModifyAttackWhiteRule", req, cb)
  }

  /**
   * 本接口用于创建访问日志导出
   */
  async CreateAccessExport(
    req: CreateAccessExportRequest,
    cb?: (error: string, rep: CreateAccessExportResponse) => void
  ): Promise<CreateAccessExportResponse> {
    return this.request("CreateAccessExport", req, cb)
  }

  /**
   * 新版本CLS接口存在参数变化，query改成了query_string支持lucence语法接口搜索查询。
   */
  async SearchAttackLog(
    req: SearchAttackLogRequest,
    cb?: (error: string, rep: SearchAttackLogResponse) => void
  ): Promise<SearchAttackLogResponse> {
    return this.request("SearchAttackLog", req, cb)
  }

  /**
   * 查询用户所有实例的详细信息
   */
  async DescribeInstances(
    req: DescribeInstancesRequest,
    cb?: (error: string, rep: DescribeInstancesResponse) => void
  ): Promise<DescribeInstancesResponse> {
    return this.request("DescribeInstances", req, cb)
  }

  /**
   * 删除防护对象组
   */
  async DeleteProtectGroup(
    req: DeleteProtectGroupRequest,
    cb?: (error: string, rep: DeleteProtectGroupResponse) => void
  ): Promise<DeleteProtectGroupResponse> {
    return this.request("DeleteProtectGroup", req, cb)
  }

  /**
   * 增加访问控制（自定义策略）
   */
  async AddCustomRule(
    req: AddCustomRuleRequest,
    cb?: (error: string, rep: AddCustomRuleResponse) => void
  ): Promise<AddCustomRuleResponse> {
    return this.request("AddCustomRule", req, cb)
  }

  /**
   * 获取用户防护规则等级
   */
  async DescribeUserLevel(
    req: DescribeUserLevelRequest,
    cb?: (error: string, rep: DescribeUserLevelResponse) => void
  ): Promise<DescribeUserLevelResponse> {
    return this.request("DescribeUserLevel", req, cb)
  }

  /**
   * 提供给clb等使用的waf实例下单接口，目前只支持clb旗舰版实例的下单，该接口会进行入参校验，然后调用是否为收购用户，然后调用计费接口下单。目前只支持预付费下单
   */
  async ModifyGenerateDeals(
    req: ModifyGenerateDealsRequest,
    cb?: (error: string, rep: ModifyGenerateDealsResponse) => void
  ): Promise<ModifyGenerateDealsResponse> {
    return this.request("ModifyGenerateDeals", req, cb)
  }

  /**
   * 修改实例的名称
   */
  async ModifyInstanceName(
    req: ModifyInstanceNameRequest,
    cb?: (error: string, rep: ModifyInstanceNameResponse) => void
  ): Promise<ModifyInstanceNameResponse> {
    return this.request("ModifyInstanceName", req, cb)
  }

  /**
   * 设置某个domain下基础安全模块的开关
   */
  async ModifyModuleStatus(
    req: ModifyModuleStatusRequest,
    cb?: (error: string, rep: ModifyModuleStatusResponse) => void
  ): Promise<ModifyModuleStatusResponse> {
    return this.request("ModifyModuleStatus", req, cb)
  }

  /**
   * 大模型请求内容和响应内容审核接口
   */
  async DescribeLLMContentSecCheck(
    req: DescribeLLMContentSecCheckRequest,
    cb?: (error: string, rep: DescribeLLMContentSecCheckResponse) => void
  ): Promise<DescribeLLMContentSecCheckResponse> {
    return this.request("DescribeLLMContentSecCheck", req, cb)
  }

  /**
   * 在CDC场景下，负载均衡型WAF的添加、编辑域名配置的时候，需要展示CDC负载均衡型WAF（cdc-clb-waf)支持的地域列表，通过DescribeUserCdcClbWafRegions既可以获得当前对客户已经开放的地域列表
   */
  async DescribeUserCdcClbWafRegions(
    req?: DescribeUserCdcClbWafRegionsRequest,
    cb?: (error: string, rep: DescribeUserCdcClbWafRegionsResponse) => void
  ): Promise<DescribeUserCdcClbWafRegionsResponse> {
    return this.request("DescribeUserCdcClbWafRegions", req, cb)
  }

  /**
   * 添加（编辑）地域封禁中的地域信息
   */
  async ModifyAreaBanRule(
    req: ModifyAreaBanRuleRequest,
    cb?: (error: string, rep: ModifyAreaBanRuleResponse) => void
  ): Promise<ModifyAreaBanRuleResponse> {
    return this.request("ModifyAreaBanRule", req, cb)
  }

  /**
   * 删除自研版限流规则
   */
  async DeleteRateLimitsV2(
    req: DeleteRateLimitsV2Request,
    cb?: (error: string, rep: DeleteRateLimitsV2Response) => void
  ): Promise<DeleteRateLimitsV2Response> {
    return this.request("DeleteRateLimitsV2", req, cb)
  }

  /**
     * 废弃接口

描述WAF自动封禁模块详情
     */
  async DescribeWafAutoDenyStatus(
    req?: DescribeWafAutoDenyStatusRequest,
    cb?: (error: string, rep: DescribeWafAutoDenyStatusResponse) => void
  ): Promise<DescribeWafAutoDenyStatusResponse> {
    return this.request("DescribeWafAutoDenyStatus", req, cb)
  }

  /**
   * Waf 会话定义查询接口
   */
  async DescribeSession(
    req: DescribeSessionRequest,
    cb?: (error: string, rep: DescribeSessionResponse) => void
  ): Promise<DescribeSessionResponse> {
    return this.request("DescribeSession", req, cb)
  }

  /**
   * 更新自研版限流规则
   */
  async UpdateRateLimitV2(
    req: UpdateRateLimitV2Request,
    cb?: (error: string, rep: UpdateRateLimitV2Response) => void
  ): Promise<UpdateRateLimitV2Response> {
    return this.request("UpdateRateLimitV2", req, cb)
  }

  /**
   * 开启或禁用精准白名单
   */
  async ModifyCustomWhiteRuleStatus(
    req: ModifyCustomWhiteRuleStatusRequest,
    cb?: (error: string, rep: ModifyCustomWhiteRuleStatusResponse) => void
  ): Promise<ModifyCustomWhiteRuleStatusResponse> {
    return this.request("ModifyCustomWhiteRuleStatus", req, cb)
  }

  /**
   * 获取BotId规则列表1
   */
  async DescribeBotIdRule(
    req: DescribeBotIdRuleRequest,
    cb?: (error: string, rep: DescribeBotIdRuleResponse) => void
  ): Promise<DescribeBotIdRuleResponse> {
    return this.request("DescribeBotIdRule", req, cb)
  }

  /**
   * 创建搜索下载攻击日志任务，使用CLS新版本的搜索下载getlog接口
   */
  async PostAttackDownloadTask(
    req: PostAttackDownloadTaskRequest,
    cb?: (error: string, rep: PostAttackDownloadTaskResponse) => void
  ): Promise<PostAttackDownloadTaskResponse> {
    return this.request("PostAttackDownloadTask", req, cb)
  }

  /**
   * 获取Saas型WAF防护端口列表
   */
  async DescribePorts(
    req: DescribePortsRequest,
    cb?: (error: string, rep: DescribePortsResponse) => void
  ): Promise<DescribePortsResponse> {
    return this.request("DescribePorts", req, cb)
  }

  /**
   * 编辑防护对象组
   */
  async ModifyProtectGroup(
    req: ModifyProtectGroupRequest,
    cb?: (error: string, rep: ModifyProtectGroupResponse) => void
  ): Promise<ModifyProtectGroupResponse> {
    return this.request("ModifyProtectGroup", req, cb)
  }

  /**
   * clb-waf设置防护域名防护状态
   */
  async ModifyHostMode(
    req: ModifyHostModeRequest,
    cb?: (error: string, rep: ModifyHostModeResponse) => void
  ): Promise<ModifyHostModeResponse> {
    return this.request("ModifyHostMode", req, cb)
  }

  /**
   * 修改域名投递状态
   */
  async ModifyDomainPostAction(
    req: ModifyDomainPostActionRequest,
    cb?: (error: string, rep: ModifyDomainPostActionResponse) => void
  ): Promise<ModifyDomainPostActionResponse> {
    return this.request("ModifyDomainPostAction", req, cb)
  }

  /**
   * 查询各个waf基础安全模块的开关状态，看每个模块是否开启
   */
  async DescribeModuleStatus(
    req: DescribeModuleStatusRequest,
    cb?: (error: string, rep: DescribeModuleStatusResponse) => void
  ): Promise<DescribeModuleStatusResponse> {
    return this.request("DescribeModuleStatus", req, cb)
  }

  /**
   * 修改llmwaf DLP 规则
   */
  async ModifyLLMWafDLPRule(
    req: ModifyLLMWafDLPRuleRequest,
    cb?: (error: string, rep: ModifyLLMWafDLPRuleResponse) => void
  ): Promise<ModifyLLMWafDLPRuleResponse> {
    return this.request("ModifyLLMWafDLPRule", req, cb)
  }

  /**
   * 修改防护对象
   */
  async ModifyObject(
    req: ModifyObjectRequest,
    cb?: (error: string, rep: ModifyObjectResponse) => void
  ): Promise<ModifyObjectResponse> {
    return this.request("ModifyObject", req, cb)
  }

  /**
   * 删除防篡改url
   */
  async DeleteAntiFakeUrl(
    req: DeleteAntiFakeUrlRequest,
    cb?: (error: string, rep: DeleteAntiFakeUrlResponse) => void
  ): Promise<DeleteAntiFakeUrlResponse> {
    return this.request("DeleteAntiFakeUrl", req, cb)
  }

  /**
   * 根据多条件查询CC规则
   */
  async DescribeCCRuleList(
    req: DescribeCCRuleListRequest,
    cb?: (error: string, rep: DescribeCCRuleListResponse) => void
  ): Promise<DescribeCCRuleListResponse> {
    return this.request("DescribeCCRuleList", req, cb)
  }

  /**
   * 展示自定义页面
   */
  async DescribeCustomPage(
    req: DescribeCustomPageRequest,
    cb?: (error: string, rep: DescribeCustomPageResponse) => void
  ): Promise<DescribeCustomPageResponse> {
    return this.request("DescribeCustomPage", req, cb)
  }

  /**
   * clb-waf中添加防护域名
   */
  async CreateHost(
    req: CreateHostRequest,
    cb?: (error: string, rep: CreateHostResponse) => void
  ): Promise<CreateHostResponse> {
    return this.request("CreateHost", req, cb)
  }

  /**
   * 场景化后删除Bot的UCB自定义规则
   */
  async DeleteBotSceneUCBRule(
    req: DeleteBotSceneUCBRuleRequest,
    cb?: (error: string, rep: DeleteBotSceneUCBRuleResponse) => void
  ): Promise<DeleteBotSceneUCBRuleResponse> {
    return this.request("DeleteBotSceneUCBRule", req, cb)
  }

  /**
     * 新增或更新WAF会话（Session）定义
说明：SessionID传-1时为新增，传已有ID时为更新。每个域名最多支持10条会话规则。
     */
  async UpsertSession(
    req: UpsertSessionRequest,
    cb?: (error: string, rep: UpsertSessionResponse) => void
  ): Promise<UpsertSessionResponse> {
    return this.request("UpsertSession", req, cb)
  }

  /**
   * 修改api安全敏感检测规则
   */
  async ModifyApiSecSensitiveRule(
    req: ModifyApiSecSensitiveRuleRequest,
    cb?: (error: string, rep: ModifyApiSecSensitiveRuleResponse) => void
  ): Promise<ModifyApiSecSensitiveRuleResponse> {
    return this.request("ModifyApiSecSensitiveRule", req, cb)
  }

  /**
   * 获取SAAS型接入的紧急CC防护状态
   */
  async DescribeCCAutoStatus(
    req: DescribeCCAutoStatusRequest,
    cb?: (error: string, rep: DescribeCCAutoStatusResponse) => void
  ): Promise<DescribeCCAutoStatusResponse> {
    return this.request("DescribeCCAutoStatus", req, cb)
  }

  /**
   * 获取用户特征规则列表
   */
  async DescribeUserSignatureRule(
    req: DescribeUserSignatureRuleRequest,
    cb?: (error: string, rep: DescribeUserSignatureRuleResponse) => void
  ): Promise<DescribeUserSignatureRuleResponse> {
    return this.request("DescribeUserSignatureRule", req, cb)
  }

  /**
   * 批量操作tiga子规则
   */
  async BatchOperateUserSignatureRules(
    req: BatchOperateUserSignatureRulesRequest,
    cb?: (error: string, rep: BatchOperateUserSignatureRulesResponse) => void
  ): Promise<BatchOperateUserSignatureRulesResponse> {
    return this.request("BatchOperateUserSignatureRules", req, cb)
  }

  /**
   * 刷新防篡改url
   */
  async FreshAntiFakeUrl(
    req: FreshAntiFakeUrlRequest,
    cb?: (error: string, rep: FreshAntiFakeUrlResponse) => void
  ): Promise<FreshAntiFakeUrlResponse> {
    return this.request("FreshAntiFakeUrl", req, cb)
  }

  /**
   * 拉取域名的防护规则列表
   */
  async DescribeDomainRules(
    req: DescribeDomainRulesRequest,
    cb?: (error: string, rep: DescribeDomainRulesResponse) => void
  ): Promise<DescribeDomainRulesResponse> {
    return this.request("DescribeDomainRules", req, cb)
  }

  /**
   * api安全状态变更接口
   */
  async ModifyApiSecEventChange(
    req: ModifyApiSecEventChangeRequest,
    cb?: (error: string, rep: ModifyApiSecEventChangeResponse) => void
  ): Promise<ModifyApiSecEventChangeResponse> {
    return this.request("ModifyApiSecEventChange", req, cb)
  }

  /**
   * 刷新接入检查的结果，后台会生成接入检查任务
   */
  async RefreshAccessCheckResult(
    req: RefreshAccessCheckResultRequest,
    cb?: (error: string, rep: RefreshAccessCheckResultResponse) => void
  ): Promise<RefreshAccessCheckResultResponse> {
    return this.request("RefreshAccessCheckResult", req, cb)
  }

  /**
   * 查询限流规则列表接口
   */
  async DescribeRateLimitsV2(
    req: DescribeRateLimitsV2Request,
    cb?: (error: string, rep: DescribeRateLimitsV2Response) => void
  ): Promise<DescribeRateLimitsV2Response> {
    return this.request("DescribeRateLimitsV2", req, cb)
  }

  /**
   * 切换Tiga引擎规则类型的生效开关
   */
  async ModifyUserSignatureClass(
    req: ModifyUserSignatureClassRequest,
    cb?: (error: string, rep: ModifyUserSignatureClassResponse) => void
  ): Promise<ModifyUserSignatureClassResponse> {
    return this.request("ModifyUserSignatureClass", req, cb)
  }

  /**
   * 增加域名规则白名单
   */
  async AddDomainWhiteRule(
    req: AddDomainWhiteRuleRequest,
    cb?: (error: string, rep: AddDomainWhiteRuleResponse) => void
  ): Promise<AddDomainWhiteRuleResponse> {
    return this.request("AddDomainWhiteRule", req, cb)
  }

  /**
   * 切换ipv6开关
   */
  async ModifyDomainIpv6Status(
    req: ModifyDomainIpv6StatusRequest,
    cb?: (error: string, rep: ModifyDomainIpv6StatusResponse) => void
  ): Promise<ModifyDomainIpv6StatusResponse> {
    return this.request("ModifyDomainIpv6Status", req, cb)
  }

  /**
   * 更新批量精准白名单规则
   */
  async ModifyBatchCustomWhiteRuleStatus(
    req: ModifyBatchCustomWhiteRuleStatusRequest,
    cb?: (error: string, rep: ModifyBatchCustomWhiteRuleStatusResponse) => void
  ): Promise<ModifyBatchCustomWhiteRuleStatusResponse> {
    return this.request("ModifyBatchCustomWhiteRuleStatus", req, cb)
  }

  /**
   * 获取用户规则白名单列表
   */
  async DescribeAttackWhiteRule(
    req: DescribeAttackWhiteRuleRequest,
    cb?: (error: string, rep: DescribeAttackWhiteRuleResponse) => void
  ): Promise<DescribeAttackWhiteRuleResponse> {
    return this.request("DescribeAttackWhiteRule", req, cb)
  }

  /**
   * 修改用户防护规则等级
   */
  async ModifyUserLevel(
    req: ModifyUserLevelRequest,
    cb?: (error: string, rep: ModifyUserLevelResponse) => void
  ): Promise<ModifyUserLevelResponse> {
    return this.request("ModifyUserLevel", req, cb)
  }

  /**
   * 修改Bot-ID规则配置1
   */
  async ModifyBotIdRule(
    req: ModifyBotIdRuleRequest,
    cb?: (error: string, rep: ModifyBotIdRuleResponse) => void
  ): Promise<ModifyBotIdRuleResponse> {
    return this.request("ModifyBotIdRule", req, cb)
  }
}
