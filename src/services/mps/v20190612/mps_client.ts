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
  AiAnalysisTaskHorizontalToVerticalInput,
  EnhanceConfig,
  ModifySampleSnapshotTemplateResponse,
  ContainerDiagnoseResultItem,
  UnattachSecurityGroupInOutInfo,
  ModifyWatermarkTemplateRequest,
  CreateStreamPackageSSAIChannelRequest,
  DescribeInputRTPSettings,
  DescribeAigcAudioTaskRequest,
  AiRecognitionTaskAsrFullTextSegmentItem,
  DeleteStreamLinkFlowRequest,
  FrameRateConfig,
  ExtractBlindWatermarkRequest,
  CreateAiDramaTaskRequest,
  AiAnalysisTaskVideoComprehensionResult,
  DeleteStreamLinkSecurityGroupResponse,
  DeleteStreamPackageLinearAssemblyProgramsByChannelRequest,
  Metadata,
  AiAnalysisTaskClassificationInput,
  SvgWatermarkInput,
  AliasValueConf,
  CreateTranscodeTemplateRequest,
  ModelChatResponseMessage,
  FlowMediaVideo,
  LiveStreamAiQualityControlResultInfo,
  CreateOutputSRTSettings,
  MediaAiAnalysisHighlightItem,
  DeleteLiveRecordTemplateRequest,
  DescribeAnimatedGraphicsTemplatesRequest,
  DescribeStreamLinkSecurityGroupsResponse,
  AiReviewTaskProhibitedAsrResult,
  AdaptiveDynamicStreamingTemplate,
  MediaProcessTaskImageSpriteResult,
  CustomVariable,
  AiAnalysisTaskReelOutput,
  CloneViralRequest,
  SegmentSpecificInfo,
  DeleteAnimatedGraphicsTemplateResponse,
  AiReviewTaskProhibitedOcrResult,
  DescribeSmartSubtitleTemplatesRequest,
  AiRecognitionTaskAsrFullTextResultOutput,
  AsrHotwordsSetItem,
  AiRestorationConfig,
  DeleteScheduleResponse,
  AiCutoutConfig,
  DisableScheduleResponse,
  ManageTaskResponse,
  ModifyStreamPackageSSAIChannelRequest,
  BatchDeleteStreamLinkFlowRequest,
  FlowMediaInfo,
  DeleteWorkflowRequest,
  DescribeRTMPPullSourceAddress,
  DescribeOutputRTMPPullSettings,
  AwsS3FileUploadTrigger,
  AdBreakInfo,
  CreateAiFissionTaskResponse,
  DescribeAgentRecordTaskRequest,
  CreateAgentWhiteModelTaskRequest,
  ScheduleAnalysisTaskResult,
  ModifyOutputInfo,
  SmartSubtitleTaskAsrFullTextSegmentItem,
  MediaSnapshotByTimeOffsetItem,
  SmartSubtitleTaskAsrFullTextResult,
  NumberFormat,
  ModifySampleSnapshotTemplateRequest,
  AiReviewPoliticalOcrTaskInput,
  ModifyStreamPackageSourceLocationResponse,
  SmartSubtitleTaskTransTextResult,
  ManageTaskRequest,
  CreateSmartEraseTemplateRequest,
  FlowInOutResp,
  DescribeTextToSpeechAsyncTaskRequest,
  AigcAudioOutputVideoInfo,
  CreateWorkflowRequest,
  ModifyStreamLinkEventRequest,
  OcrWordsConfigureInfo,
  DescribeStreamLinkEventRequest,
  DescribeAsrHotwordsRequest,
  AudioTrackChannelInfo,
  AiAnalysisTaskCutoutOutput,
  DiagnoseResult,
  DescribeStreamPackageLinearAssemblyChannelsRequest,
  DescribeStreamPackageSourcesResponse,
  AiReviewTaskPoliticalOcrResult,
  ModifyAIAnalysisTemplateRequest,
  SmartSubtitlesResult,
  AiSampleWord,
  ModelChatInputImage,
  PoliticalOcrReviewTemplateInfo,
  CreateImageSpriteTemplateRequest,
  AigcAudioReferenceAudioInfo,
  LiveAiAnalysisDescriptionItem,
  MediaSnapshotByTimePicInfoItem,
  DescribeAigcImageTaskRequest,
  AddOnParameter,
  DeleteStreamPackageSSAIChannelRequest,
  UserDefineFaceReviewTemplateInfo,
  CreateInputHLSPullSettings,
  ChangeVoiceResponse,
  DeleteStreamLinkSecurityGroupRequest,
  WhiteModelContent,
  ContentReviewTemplateItem,
  ModifySmartEraseTemplateResponse,
  ModifyStreamLinkFlowResponse,
  DeleteAIRecognitionTemplateResponse,
  VideoEnhanceConfig,
  AiAnalysisTaskGenericOutput,
  DeleteContentReviewTemplateRequest,
  ActivateStreamPackageResponse,
  StartStreamLinkFlowResponse,
  DescribeStreamLinkFlowStatisticsResponse,
  TextWatermarkTemplateInput,
  AiReviewPoliticalTaskInput,
  ModifyContentReviewTemplateResponse,
  ModifyScheduleRequest,
  DescribeStreamPackageSourceLocationsRequest,
  MediaMetaData,
  CreateOutputRTPSettingsDestinations,
  DescribeStreamLinkActivateStateRequest,
  CreateOutputInfo,
  ResetWorkflowResponse,
  DubbingConfig,
  SRTFECFullOptions,
  MediaTranscodeItem,
  ClassificationConfigureInfo,
  MediaAiAnalysisClassificationItem,
  ModifyWordSampleResponse,
  AudioTemplateInfoForUpdate,
  ModifyStreamPackageSourceResponse,
  UpdateSmartEraseWatermarkConfig,
  CreateProjectResponse,
  ModifyProcessImageTemplateRequest,
  TaskOutputStorage,
  DeletePersonSampleRequest,
  DeleteProjectResponse,
  AiRecognitionTaskAsrWordsSegmentItem,
  DescribeStreamLinkFlowRealtimeStatusResponse,
  ParseLiveStreamProcessNotificationResponse,
  AiAnalysisTaskGenericResult,
  DescribeVideoDatabaseEntryTaskDetailRequest,
  SmartSubtitleTaskFullTextSegmentItem,
  UserDefineAsrTextReviewTemplateInfoForUpdate,
  CreateStreamPackageLinearAssemblyProgramRequest,
  SegmentDeliverInfo,
  AiRecognitionTaskInput,
  SmartSubtitleTaskTextResultOutput,
  AiAnalysisTaskFrameTagResult,
  HLSConfigureInfo,
  AudioTemplateInfo,
  DescribeBatchTaskDetailResponse,
  CoverConfigureInfo,
  RecognizeAudioResponse,
  AIRecognitionTemplateItem,
  AiReviewPornAsrTaskInput,
  AiRecognitionTaskFaceResult,
  StartStreamPackageLinearAssemblyChannelResponse,
  ModifyStreamPackageLinearAssemblyProgramResponse,
  CustomModel,
  CreateAdaptiveDynamicStreamingTemplateRequest,
  LLMDetectionResultItem,
  ChangeVoiceRequest,
  CreateInputRTMPPullSettings,
  TerrorismImgReviewTemplateInfoForUpdate,
  FailOverOption,
  AudioSRConfig,
  RawImageWatermarkInput,
  ImageEraseObjectConfig,
  CloneViralAIGC,
  ViewImage,
  DescribeImageSpriteTemplatesRequest,
  AIDubbingTaskOutput,
  FissionTaskInfo,
  DescribeEvent,
  TextWatermarkTemplateInputForUpdate,
  SubtitleTransResultItem,
  AiReviewTerrorismOcrTaskInput,
  AddOnAudio,
  AiRecognitionTaskOcrWordsResultInput,
  SlateInfo,
  DeleteWorkflowResponse,
  FlowMediaAudio,
  AiAnalysisTaskReelInput,
  CreateImageConfig,
  DeleteStreamPackageLinearAssemblyProgramRequest,
  QualityControlResult,
  AiComposeConfig,
  HdrConfig,
  AiExpansionConfig,
  MediaAiAnalysisDescriptionItem,
  ScheduleTask,
  DescribeInputRISTSettings,
  CreateStreamLinkEventRequest,
  DubbingSubtitleConfig,
  CreatePersonSampleRequest,
  ImageTaskInput,
  DescribeOutputHLSPullServerUrl,
  DescribeStreamLinkFlowSRTStatisticsRequest,
  MediaAiAnalysisCoverItem,
  CosInputInfo,
  CreateScheduleResponse,
  ModelChatCompletionUsage,
  LinearAssemblyProgramInfo,
  AiRecognitionTaskOcrWordsResultOutput,
  RemoveBlindWatermarkConfig,
  ModifyLiveRecordTemplateResponse,
  AiParagraphInfo,
  AudioSeparateConfig,
  DeleteAIRecognitionTemplateRequest,
  AigcAudioOutputAudioInfo,
  UpdateVoiceRequest,
  DescribeInputSRTSettings,
  AiAnalysisTaskCoverResult,
  WhiteModelUsage,
  AudioBeautifyConfig,
  TextToSpeechResponse,
  CreateStreamLinkSecurityGroupRequest,
  DescribeStreamLinkEventResponse,
  CreateAiDramaTaskResponse,
  CreateStreamLinkFlowResponse,
  AigcImageExtraParam,
  FlowRealtimeStatusSRT,
  DescribeAgentRecordTaskResponse,
  AiAnalysisTaskClassificationOutput,
  SRTAddressDestination,
  DescribeFlowId,
  AiReviewProhibitedOcrTaskOutput,
  DescribeMDPMPSUserInfoResponse,
  DeleteStreamPackageLinearAssemblyProgramsRequest,
  DisassociateSecurityGroupResponse,
  AiRecognitionTaskOcrFullTextResultOutput,
  AiAnalysisTaskHighlightResult,
  ProcessLiveStreamResponse,
  ComposeTransitionOperation,
  CreateAigcVideoTaskResponse,
  ModifyAdaptiveDynamicStreamingTemplateResponse,
  UserDefineAsrTextReviewTemplateInfo,
  SubtitleBoardConfig,
  ComposeTrackTime,
  AiSampleFaceInfo,
  MediaImageSpriteItem,
  CreateInputRTSPPullSettings,
  CreateVideoDatabaseEntryTaskRequest,
  CreateStreamLinkFlowRequest,
  CreateOutputSRTSettingsDestinations,
  CreateBlindWatermarkTemplateRequest,
  CreateAigcAudioTaskResponse,
  AgentStoreCosParam,
  SmartEraseTaskInput,
  RecognizeMediaForZhiXueRequest,
  MediaProcessTaskAdaptiveDynamicStreamingResult,
  OcrWordsConfigureInfoForUpdate,
  AiDramaInput,
  ModifyTranscodeTemplateRequest,
  ModifyStreamLinkOutputInfoRequest,
  OverrideEraseParameter,
  ModifyAdaptiveDynamicStreamingTemplateRequest,
  ModifyAIAnalysisTemplateResponse,
  DescribeWordSamplesResponse,
  UpdateProjectRequest,
  DescribeAIRecognitionTemplatesResponse,
  ScratchRepairConfig,
  FlowStatisticsArray,
  DescribeImageTaskDetailRequest,
  EditMediaResponse,
  PoliticalOcrReviewTemplateInfoForUpdate,
  OverrideAIDubbingParameter,
  WordResult,
  ExtractBlindWatermarkResponse,
  SSAIConf,
  TEHDConfig,
  CreateOutputRtmpSettingsDestinations,
  ComposeSubtitleStyle,
  MP4ConfigureInfo,
  TextToSpeechRequest,
  PornAsrReviewTemplateInfoForUpdate,
  LiveRecordTemplate,
  DescribeSnapshotByTimeOffsetTemplatesRequest,
  ScheduleRecognitionTaskResult,
  ModifyStreamLinkEventResponse,
  VideoComprehensionResultItem,
  ModifySnapshotByTimeOffsetTemplateResponse,
  WatermarkTemplate,
  ImageProcessTaskOutput,
  ComposeTargetInfo,
  DocToVideoWatermarkInfo,
  TaskStatData,
  EvaluationTaskInput,
  DescribeInputRTMPPullSettings,
  ParseNotificationRequest,
  DescribeAigcAudioTaskResponse,
  DisableScheduleRequest,
  AiAnalysisTaskHorizontalToVerticalResult,
  ConfigAliasesInfo,
  RTMPPullSourceAddress,
  CosOutputStorage,
  LiveStreamAiSmartSubtitleResultInfo,
  MediaProcessTaskAnimatedGraphicResult,
  ProcessMediaResponse,
  CreateWordSamplesResponse,
  CreateOutputRistSettings,
  CreateScheduleRequest,
  DescribeOutputRTMPSettings,
  DubbingTranslateConfig,
  ImageEraseConfig,
  CreateWordSamplesRequest,
  DescribeModelChatTaskResponse,
  CreateQualityControlTemplateRequest,
  SmartEraseWatermarkConfig,
  CreateStreamPackageSourceRequest,
  FaceConfigureInfo,
  DescribeStreamLinkEventsResponse,
  DescribeSmartEraseTemplatesRequest,
  CreateStreamPackageSSAIChannelResponse,
  StartStreamPackageLinearAssemblyChannelRequest,
  PoliticalAsrReviewTemplateInfoForUpdate,
  DescribeStreamLinkFlowStatisticsRequest,
  AiSampleFaceOperation,
  SvgWatermarkInputForUpdate,
  AiReviewTaskTerrorismOcrResult,
  SubtitleArea,
  DescribeAigcTaskListResponse,
  DescribeStreamPackageSSAIChannelRequest,
  Rules,
  AiRecognitionTaskOcrWordsResult,
  PornAsrReviewTemplateInfo,
  CloneViralContent,
  CreateAigcImageTaskResponse,
  ComposeVideoStream,
  LiveSmartSubtitleResult,
  ModifyStreamPackageSSAIChannelResponse,
  LLMDetectionIssue,
  ModelChatUrlInputInfo,
  ProhibitedAsrReviewTemplateInfoForUpdate,
  AiAnalysisTaskCutoutInput,
  ModifyAnimatedGraphicsTemplateResponse,
  ChannelAlertResp,
  DeleteAdaptiveDynamicStreamingTemplateRequest,
  AiRecognitionTaskOcrFullTextSegmentItem,
  EditMediaOutputConfig,
  ModifyPersonSampleResponse,
  ImageQualityConfig,
  ModifyStreamPackageSourceLocationRequest,
  AiQualityControlTaskInput,
  VideoDBEntryTaskResult,
  PornConfigureInfoForUpdate,
  CreateWorkflowResponse,
  AiReviewPornAsrTaskOutput,
  ComposeTransitionItem,
  DeleteStreamPackageSourceRequest,
  UnderstandImageConfig,
  DeleteAIAnalysisTemplateRequest,
  DescribeMDPMPSUserInfoRequest,
  SSAIChannelInfo,
  Speakers,
  WorkflowTrigger,
  CreateAgentRecordTaskRequest,
  DescribeBlindWatermarkTemplatesRequest,
  PureSubtitleTransResultOutput,
  DeleteVoiceRequest,
  CreateStreamLinkOutputInfoResponse,
  S3InputInfo,
  AigcTaskListItem,
  DescribeAsrHotwordsListRequest,
  AiAnalysisTaskDescriptionOutput,
  CloneVoiceResponse,
  RTPAddressDestination,
  DescribeStreamPackageLinearAssemblyProgramSchedulesResponse,
  DescribeAdaptiveDynamicStreamingTemplatesResponse,
  DescribeWatermarkTemplatesRequest,
  DescribeStreamPackageActivateStateRequest,
  MediaContentReviewOcrTextSegmentItem,
  DeleteBlindWatermarkTemplateResponse,
  AIDubbingTaskInput,
  SourceInfo,
  SmartSubtitleTaskResultInput,
  BatchStartStreamLinkFlowRequest,
  ImageWatermarkInput,
  CloneViralOutputOption,
  SRTFECSimpleOptions,
  BatchProcessMediaResponse,
  LiveRecordResult,
  AsrFullTextConfigureInfoForUpdate,
  ScheduleExecRuleTaskResult,
  LiveRecordFile,
  DescribeStreamPackageActivateStateResponse,
  ComposeSourceMedia,
  TagConfigureInfoForUpdate,
  DescribeStreamLinkEventAttachedFlowsRequest,
  CreatePersonSampleResponse,
  CreateContentReviewTemplateResponse,
  ModifyBlindWatermarkTemplateResponse,
  DescribeStreamPackageSSAIChannelsResponse,
  AIDubbingTaskResult,
  DescribeAIAnalysisTemplatesRequest,
  ProhibitedConfigureInfoForUpdate,
  ComposeEmptyItem,
  PidSelector,
  DeleteWordSamplesRequest,
  SRTSourceAddressReq,
  DescribeLiveRecordTemplatesResponse,
  EnableScheduleRequest,
  ModifyDocToVideoTaskStatusResponse,
  EnableWorkflowRequest,
  NameServer,
  RawTranscodeParameter,
  LiveStreamTaskNotifyConfig,
  VideoTemplateInfo,
  AudioDenoiseConfig,
  AudioEnhanceEditConfig,
  PornOcrReviewTemplateInfoForUpdate,
  DstSubtitleInput,
  AiReviewTaskPornOcrResult,
  DescribeLiveRecordTemplatesRequest,
  DescribeStreamLinkFlowRequest,
  AiFissionInput,
  DescribeStreamPackageSourceLocationResponse,
  CreateAigcAudioTaskRequest,
  MediaProcessTaskResult,
  DeleteStreamPackageLinearAssemblyChannelRequest,
  ScheduleQualityControlTaskResult,
  ModelChatContentPart,
  SubtitlePosition,
  DeleteQualityControlTemplateRequest,
  UsageDetail,
  ColorEnhanceConfig,
  ModelChatMediaInputInfo,
  DescribeOutputRTPSettings,
  ComposeAudioItem,
  AiReviewPornOcrTaskInput,
  LiveScheduleTask,
  AiAnalysisTaskFrameTagOutput,
  AiAnalysisTaskDubbingOutput,
  CreateModelChatTaskRequest,
  MediaAnimatedGraphicsItem,
  BeautyConfig,
  DescribeQualityControlTemplatesRequest,
  ModifyWordSampleRequest,
  EditMediaTask,
  AiRecognitionTaskFaceSegmentItem,
  DeleteStreamPackageSourceLocationResponse,
  CreateMediaEvaluationResponse,
  DescribeStreamPackageLinearAssemblyProgramRequest,
  AiAnalysisTaskTagResult,
  DescribeStreamPackageLinearAssemblyChannelAlertsRequest,
  AiAnalysisTaskDelLogoInput,
  DescribeAigcImageTaskResponse,
  MediaUsageItem,
  Activity,
  BatchStopStreamLinkFlowRequest,
  DeleteStreamPackageLinearAssemblyProgramsByChannelResponse,
  RTMPAddressDestination,
  PureSubtitleTransResult,
  AiAnalysisTaskTagOutput,
  SharpEnhanceConfig,
  CreateAsrHotwordsResponse,
  AiAnalysisTaskHighlightOutput,
  QualityControlItemConfig,
  CreateSnapshotByTimeOffsetTemplateRequest,
  CreateStreamLinkEventResponse,
  DeleteStreamLinkEventRequest,
  DescribeProcessImageTemplatesResponse,
  ProcessMediaRequest,
  SSAIUsageInfo,
  ModifyStreamPackageLinearAssemblyProgramRequest,
  ProcessImageResponse,
  DescribeRTSPPullSourceAddress,
  DescribeStreamPackageLinearAssemblyChannelAlertsResponse,
  QueryHunyuan3DTaskRequest,
  DashManifestInfo,
  VideoDramaCosInfo,
  DescribeOutputRTSPPullSettings,
  SourceAlert,
  CreateBlindWatermarkTemplateResponse,
  AiRecognitionTaskOcrFullTextResult,
  DescribeAgentWhiteModelTaskRequest,
  AiAnalysisTaskSegmentOutput,
  ModifyProcessImageTemplateResponse,
  ComposeVideoItem,
  LiveStreamOcrFullTextRecognitionResult,
  DeleteStreamPackageSSAIChannelResponse,
  MediaProcessTaskSnapshotByTimeOffsetResult,
  DeleteStreamPackageSourceResponse,
  DescribeOutputHLSPullSettings,
  AddBlindWatermarkConfig,
  CreateAigcVideoTaskRequest,
  AiRecognitionTaskTransTextResultInput,
  DescribeSchedulesResponse,
  ModifySubtitleEmbedTemplateRequest,
  ImageQualityEnhanceConfig,
  AiAnalysisTaskVideoRemakeOutput,
  DescribeStreamLinkRegionsResponse,
  DescribeVideoSearchTaskDetailResponse,
  AiAnalysisTaskSegmentResult,
  RawSmartSubtitleParameter,
  AiRecognitionTaskAsrFullTextResultInput,
  DescribeStreamLinkFlowRealtimeStatusRequest,
  AiRecognitionTaskAsrWordsResultOutput,
  LiveStreamOcrWordsRecognitionResult,
  LiveStreamProcessErrorInfo,
  DeleteStreamPackageLinearAssemblyChannelsResponse,
  MediaProcessTaskTranscodeResult,
  SnapshotByTimeOffsetTaskInput,
  ImageSpriteTaskInput,
  AigcImageInfo,
  DeleteContentReviewTemplateResponse,
  VODInputInfo,
  DesignVoiceAsyncRequest,
  ImageWatermarkTemplate,
  DescribeStreamPackageSSAIUsageRequest,
  ModifyQualityControlTemplateResponse,
  AsrWordsConfigureInfo,
  AiAnalysisTaskVideoRemakeInput,
  LiveStreamAsrWordsRecognitionResult,
  MediaAiAnalysisFrameTagItem,
  DiffusionEnhanceV2Config,
  SpliceInsertInfo,
  SourceTag,
  ModelChatInputAudio,
  DescribeModelChatTaskRequest,
  AiSamplePerson,
  FlowStatistics,
  BatchSmartSubtitlesResult,
  QueryProjectResponse,
  DescribeAigcTaskStatusResponse,
  MediaProcessTaskInput,
  CreateInputSRTSettings,
  DescribeDesignTaskRequest,
  DescribeGroupAttachFlowsByIdRequest,
  DescribeWorkflowsResponse,
  AsrWordsConfigureInfoForUpdate,
  SyncDubbingRequest,
  ScheduleSmartSubtitleTaskResult,
  DeleteImageSpriteTemplateResponse,
  DescribeContentReviewTemplatesResponse,
  EraseArea,
  BlindWatermarkEmbedInfo,
  DescribeStreamLinkActivateStateResponse,
  VideoTemplateInfoForUpdate,
  AnimatedGraphicsTemplate,
  CreateInput,
  CreateOutputRTMPSettings,
  SubmitHunyuan3DTaskRequest,
  HLSPullSourceAddress,
  DescribeStreamPackageSourceLocationRequest,
  QueryProjectRequest,
  EvaluationMediaInputInfo,
  DescribeContentReviewTemplatesRequest,
  ActivityPara,
  DescribeStreamPackageSourcesRequest,
  ModifyAsrHotwordsResponse,
  CreateStreamPackageLinearAssemblyChannelResponse,
  DescribeTextToSpeechAsyncTaskResponse,
  ModifyImageSpriteTemplateResponse,
  MediaContentReviewAsrTextSegmentItem,
  CreateInputRISTSettings,
  CreateWatermarkTemplateRequest,
  DocToVideoRegenerateInput,
  OutputReq,
  ManifestInfo,
  ComposeMediaItem,
  AdvancedSuperResolutionConfig,
  CreateMediaEvaluationRequest,
  BlindWatermarkTemplate,
  DetectVideoSubtitleAreaRequest,
  DescribePersonSamplesRequest,
  DescribeStreamPackageLinearAssemblyProgramsRequest,
  DescribeSubtitleEmbedTemplatesRequest,
  Project,
  OutputSRTSourceAddressResp,
  ClassificationConfigureInfoForUpdate,
  SecurityGroupInfo,
  DeleteAdaptiveDynamicStreamingTemplateResponse,
  StreamLinkRegionInfo,
  CreateVideoSearchTaskResponse,
  OutputInfo,
  CreateVideoSearchTaskRequest,
  LiveStreamTagRecognitionResult,
  ExecuteFunctionResponse,
  FlowRealtimeStatusRTP,
  DesignVoiceAsyncResponse,
  DeleteStreamPackageLinearAssemblyChannelsRequest,
  AnimatedGraphicTaskInput,
  LiveAiParagraphInfo,
  OutputAddress,
  LiveSmartSubtitlesTaskInput,
  CreateDocToVideoTaskRequest,
  LiveRecordTaskInput,
  ClipRangeInfo,
  AIAnalysisTemplateItem,
  AiRecognitionTaskObjectResultItem,
  AiDecomposeConfig,
  LiveStreamAiAnalysisResultInfo,
  ComposeMediaConfig,
  LiveStreamAiReviewImagePoliticalResult,
  PatternConfig,
  ModelChatTaskNotifyConfig,
  DeleteAIAnalysisTemplateResponse,
  DubbingOutputConfig,
  CreateQualityControlTemplateResponse,
  EmbeddingData,
  AigcAudioExtraParam,
  AiSampleTagOperation,
  RawSmartEraseParameter,
  SRTSourceAddressResp,
  CreateAIRecognitionTemplateResponse,
  DescribeInput,
  DeleteBlindWatermarkTemplateRequest,
  DeleteTranscodeTemplateRequest,
  AiReviewTerrorismTaskOutput,
  ModifyAsrHotwordsRequest,
  BatchStartStreamLinkFlowResponse,
  DisassociateSecurityGroupRequest,
  RecognizeMediaForZhiXueResponse,
  ProhibitedConfigureInfo,
  CreateProcessImageTemplateRequest,
  StopStreamLinkFlowRequest,
  DescribeStreamLinkFlowSRTStatisticsResponse,
  AiReviewTerrorismOcrTaskOutput,
  DescribeAsrHotwordsListResponse,
  AiAnalysisResult,
  SubtitleShadowConfig,
  DeleteVoiceResponse,
  BlindWatermarkInput,
  DescribeBlindWatermarkTemplatesResponse,
  ImageWatermarkInputForUpdate,
  TextToSpeechAsyncResponse,
  BatchSubTaskResult,
  AiAnalysisTaskGenericInput,
  MediaContentReviewSegmentItem,
  AigcStoreCosParam,
  DescribeAigcTaskStatusRequest,
  DescribeDesignTaskResponse,
  CreateProjectRequest,
  FlowVideo,
  AiRecognitionTaskOcrWordsResultItem,
  ModelChatInputVideo,
  AiAnalysisTaskReelResult,
  ProcessImageRequest,
  DeleteSampleSnapshotTemplateResponse,
  AiAnalysisTaskTagInput,
  AiAnalysisTaskDescriptionResult,
  DeleteSmartSubtitleTemplateResponse,
  ResetWorkflowRequest,
  ExtractBlindWatermarkTask,
  DeleteSubtitleEmbedTemplateRequest,
  AiRecognitionTaskObjectResultInput,
  PlaybackInfoReq,
  ModelChatInputFile,
  RecipeItem,
  UpdateSmartErasePrivacyConfig,
  AiReviewTaskTerrorismResult,
  DescribeOutput,
  LiveStreamAiReviewVoicePornResult,
  VideoRedrawInput,
  DeleteSmartEraseTemplateRequest,
  MediaContentReviewPoliticalSegmentItem,
  DeletePersonSampleResponse,
  StartStreamLinkFlowRequest,
  CreateSnapshotByTimeOffsetTemplateResponse,
  ExecRuleTaskData,
  ModifyStreamLinkOutputInfoResponse,
  ModifyContentReviewTemplateRequest,
  LiveStreamAiRecognitionResultItem,
  StopStreamLinkFlowResponse,
  DescribeOutputSRTSettings,
  ImageComposeCanvas,
  AiAnalysisTaskCoverOutput,
  AiContentReviewTaskInput,
  InputAddress,
  DeleteScheduleRequest,
  CreateAdaptiveDynamicStreamingTemplateResponse,
  DeleteSampleSnapshotTemplateRequest,
  TerrorismOcrReviewTemplateInfoForUpdate,
  DescribeTranscodeTemplatesResponse,
  ImageProcessOutputConfig,
  LiveStreamTransTextRecognitionResult,
  ImageSpriteTemplate,
  AiRecognitionTaskOcrFullTextSegmentTextItem,
  BlindWatermarkConfig,
  MosaicInput,
  DeleteAsrHotwordsResponse,
  DescribeAgentWhiteModelTaskResponse,
  QualityControlItem,
  TaskStatDataItem,
  SpekeDrm,
  DeleteStreamLinkFlowResponse,
  LiveStreamAsrFullTextRecognitionResult,
  AiReviewPornOcrTaskOutput,
  CreateAsrHotwordsRequest,
  AiAnalysisTaskHighlightInput,
  ModifyDocToVideoTaskStatusInput,
  ProhibitedAsrReviewTemplateInfo,
  WithdrawsWatermarkResponse,
  SegmentRecognitionItem,
  DescribeSubtitleEmbedTemplatesResponse,
  AiReviewPoliticalAsrTaskInput,
  DescribeStreamPackageSSAIChannelResponse,
  ActivateStreamPackageRequest,
  ActionConfigInfo,
  AiAnalysisTaskVideoComprehensionInput,
  ResilientStreamConf,
  DescribeSSAIActivateStateResponse,
  MediaAiAnalysisTagItem,
  TranscodeTemplate,
  TranslateConfigureInfo,
  ProgramAlertCounts,
  DescribeStreamPackageLinearAssemblyChannelRequest,
  DescribeCloneViralTaskResponse,
  TermBase,
  DescribeStreamLinkFlowMediaStatisticsResponse,
  DescribeStreamLinkFlowsResponse,
  PornOcrReviewTemplateInfo,
  CreateOutputInfoRTPSettings,
  AiReviewTaskPoliticalAsrResult,
  DescribeInputRTSPPullSettings,
  AiTryOnConfig,
  SubtitleTemplate,
  StopStreamPackageLinearAssemblyChannelResponse,
  DescribeFlow,
  CreateVideoDatabaseEntryTaskResponse,
  AiReviewProhibitedAsrTaskInput,
  DescribeMediaMetaDataResponse,
  SmartSubtitleTaskAsrFullTextResultOutput,
  TerrorismOcrReviewTemplateInfo,
  ExtractBlindWatermarkTaskConfig,
  DetectVideoSubtitleAreaResponse,
  EraseTimeArea,
  EditMediaTaskInput,
  DescribeSSAIActivateStateRequest,
  DubbingEmbedSubtitleConfig,
  AiReviewTaskPornResult,
  AiRecognitionTaskObjectResultOutput,
  AiAnalysisTaskDelLogoOutput,
  SpatialAudioConfig,
  DescribeBatchTaskDetailRequest,
  DescribeUsageDataResponse,
  AiReviewProhibitedAsrTaskOutput,
  LiveStreamFaceRecognitionResult,
  SmartEraseTaskResult,
  AssemblyUsageDetail,
  DescribeSampleSnapshotTemplatesRequest,
  CoverConfigureInfoForUpdate,
  DisableWorkflowResponse,
  DeleteStreamPackageLinearAssemblyProgramsResponse,
  ImageProcessTaskResult,
  AiAnalysisTaskClassificationResult,
  DescribeQualityControlTemplatesResponse,
  PoliticalImgReviewTemplateInfoForUpdate,
  FlowRealtimeStatusRTMP,
  UserDefineOcrTextReviewTemplateInfo,
  AdaptiveStreamTemplate,
  DescribeStreamPackageSourceRequest,
  DescribeStreamLinkEventsRequest,
  SmartSubtitleTaskFullTextResult,
  SmartErasePrivacyConfig,
  SmartSubtitleTemplateItem,
  CreateStreamLinkSecurityGroupResponse,
  ModifyAIRecognitionTemplateRequest,
  DocToVideoInput,
  ParseNotificationResponse,
  ModelChatDataInputInfo,
  ComposeImageOperation,
  CreateSampleSnapshotTemplateResponse,
  ParseLiveStreamProcessNotificationRequest,
  SuperResolutionConfig,
  CreateLiveRecordTemplateResponse,
  TrackSelector,
  VideoRedrawTaskInfo,
  ActivityResult,
  DescribeAsrHotwordsResponse,
  ModelChatMessageItem,
  DescribeInputHLSPullSettings,
  CreateSubtitleEmbedTemplateResponse,
  ImageTaskInfo,
  CreateStreamPackageSourceLocationResponse,
  QueryHunyuan3DTaskResponse,
  DeleteSmartSubtitleTemplateRequest,
  DescribeStreamPackageLinearAssemblyProgramSchedulesRequest,
  CreateAIAnalysisTemplateResponse,
  CreateSmartEraseTemplateResponse,
  MediaProcessTaskSampleSnapshotResult,
  OutputRISTSourceAddressResp,
  CreateAiFissionTaskRequest,
  CreateDocToVideoTaskResponse,
  ModifySmartSubtitleTemplateResponse,
  CreateVideoRedrawTaskRequest,
  S3OutputStorage,
  CosFileUploadTrigger,
  AiReviewPoliticalAsrTaskOutput,
  DescribeStreamPackageLinearAssemblyProgramsResponse,
  SpecificationDataItem,
  TEHDConfigForUpdate,
  VoiceUpdateFields,
  DescribeStreamPackageSourceResponse,
  EmbeddingDataRequest,
  WithdrawsWatermarkRequest,
  DeleteStreamLinkOutputRequest,
  OverrideTranscodeParameter,
  ModifyPersonSampleRequest,
  AigcVideoReferenceVideoInfo,
  AigcVideoReferenceSubjectInfo,
  AsrFullTextConfigureInfo,
  AiAnalysisTaskVideoRemakeResult,
  ArtifactRepairConfig,
  CreateAgentWhiteModelTaskResponse,
  SyncDubbingOutputOption,
  CreateAIRecognitionTemplateRequest,
  DescribeTaskDetailRequest,
  AiAnalysisTaskDubbingInput,
  ComposeCanvas,
  AiReviewPornTaskOutput,
  AiAnalysisTaskSegmentInput,
  AiAnalysisTaskVideoComprehensionOutput,
  AiRecognitionTaskAsrFullTextResult,
  ModifyAIRecognitionTemplateResponse,
  SourceLocationInfo,
  DescribeStreamPackageLinearAssemblyUsageRequest,
  PoliticalImgReviewTemplateInfo,
  ExecRulesTask,
  PoliticalConfigureInfo,
  ModifyAnimatedGraphicsTemplateRequest,
  DescribeOutputRTMPPullServerUrl,
  ModifyStreamLinkSecurityGroupRequest,
  AiRecognitionTaskOcrWordsSegmentItem,
  BatchProcessMediaRequest,
  FlowLogInfo,
  DeleteWordSamplesResponse,
  DescribeImageTasksResponse,
  DeleteStreamLinkOutputResponse,
  ImageEnhanceConfig,
  WatermarkInput,
  EnableWorkflowResponse,
  UpdateVoiceResponse,
  CloneViralCosInfo,
  AiSampleWordInfo,
  AdaptiveDynamicStreamingInfoItem,
  CreateStreamLinkOutputInfoRequest,
  ComposeMediaTrack,
  UserDefineConfigureInfoForUpdate,
  ProhibitedOcrReviewTemplateInfo,
  ImageEraseLogoConfig,
  ModifyStreamLinkInputRequest,
  ScheduleReviewTaskResult,
  ModifyStreamPackageSourceRequest,
  DescribeStreamLinkEventAttachedFlowsResponse,
  ModifyTranscodeTemplateResponse,
  LiveStreamRecordResultInfo,
  RuleConditionItem,
  ComposeStyles,
  ExpressionConfigInfo,
  CreateLiveRecordTemplateRequest,
  CreateContentReviewTemplateRequest,
  CreateVideoRedrawTaskResponse,
  AdaptiveDynamicStreamingTaskInput,
  ModifyQualityControlTemplateRequest,
  DescribeImageSpriteTemplatesResponse,
  FlowRealtimeStatusCommon,
  TaskNotifyConfig,
  UpdateProjectResponse,
  FaceEnhanceConfig,
  LiveStreamAiReviewImagePornResult,
  DeleteProjectRequest,
  AiAnalysisTaskFrameTagInput,
  MediaAiAnalysisFrameTagSegmentItem,
  AiRecognitionTaskAsrWordsResultItem,
  DescribeStreamLinkRegionsRequest,
  ImageTransformConfig,
  ModifySmartEraseTemplateRequest,
  StreamUrlDetail,
  ModifyStreamLinkInputResponse,
  VODOutputStorage,
  HeadTailParameter,
  DescribeStreamLinkFlowMediaStatisticsRequest,
  DescribeTaskDetailResponse,
  AiAnalysisTaskDubbingResult,
  PlaybackInfo,
  DeleteImageSpriteTemplateRequest,
  LiveScheduleLiveRecordTaskResult,
  SmartSubtitleTaskTransTextResultOutput,
  AiSampleFailFaceInfo,
  UserDefineFaceReviewTemplateInfoForUpdate,
  DescribeInputRTMPSettings,
  CreateProcessImageTemplateResponse,
  File3D,
  CloneViralPersona,
  AigcVideoReferenceAudioInfo,
  DeleteProcessImageTemplateResponse,
  DescribeStreamLinkSecurityGroupsRequest,
  QueryTaskFilter,
  OcrFullTextConfigureInfoForUpdate,
  SubtitleLayoutConfig,
  RawWatermarkParameter,
  FlowSRTInfo,
  AiRecognitionTaskOcrFullTextResultInput,
  ImageResizeConfig,
  TokensUsage,
  VoiceProfile,
  SubtitleOutlineConfig,
  AiStoryboardConfig,
  DeleteStreamLinkEventResponse,
  DescribeStreamPackageSourceAlertsRequest,
  DescribeTasksResponse,
  ModifyImageSpriteTemplateRequest,
  CreateStreamPackageSourceResponse,
  AiRecognitionTaskFaceResultInput,
  EditMediaRequest,
  AiReviewPoliticalTaskOutput,
  ModifyStreamLinkFlowRequest,
  AiReviewTaskPoliticalResult,
  SelectingSubtitleAreasConfig,
  BeautyEffectItemConfig,
  AiRecognitionTaskTransTextResultOutput,
  ModifySnapshotByTimeOffsetTemplateRequest,
  WorkflowInfo,
  SyncDubbingResponse,
  MediaInputInfo,
  AsrHotWordsConfigure,
  ImageAreaBoxInfo,
  DocToVideoBackgroundInfo,
  CloneViralReference,
  LiveStreamAiReviewResultItem,
  DescribeVideoSearchTaskDetailRequest,
  CreateInputRTPSettings,
  SmartEraseSubtitleConfig,
  DeleteLiveRecordTemplateResponse,
  SearchTaskResult,
  DescribeCloneViralTaskRequest,
  VoiceInfo,
  DescribeSnapshotByTimeOffsetTemplatesResponse,
  MediaVideoStreamItem,
  SmartSubtitleTaskBatchOutput,
  SnapshotByTimeOffsetTemplate,
  DeleteSnapshotByTimeOffsetTemplateResponse,
  ProhibitedOcrReviewTemplateInfoForUpdate,
  ModelChatCompletionChoice,
  DescribeTasksRequest,
  FaceConfigureInfoForUpdate,
  CreateTranscodeTemplateResponse,
  DescribeStreamLinkFlowResponse,
  AiRecognitionTaskAsrWordsResultInput,
  CreateStreamPackageLinearAssemblyChannelRequest,
  CreateAIAnalysisTemplateRequest,
  AiReviewTerrorismTaskInput,
  FlowRealtimeStatusItem,
  DescribeWorkflowsRequest,
  DescribeSchedulesRequest,
  MediaAudioStreamItem,
  LiveStreamAiReviewImageTerrorismResult,
  ProcessLiveStreamRequest,
  AiAnalysisTaskHorizontalToVerticalOutput,
  DescribeSmartEraseTemplatesResponse,
  CreateModelChatTaskResponse,
  TimeSpotCheck,
  AiReviewProhibitedOcrTaskInput,
  DeleteWatermarkTemplateRequest,
  ComposeSubtitleItem,
  DescribeWordSamplesRequest,
  DocToVideoCosInfo,
  AddOnSubtitle,
  AwsSQS,
  MediaSampleSnapshotItem,
  EvaluationTemplateInputInfo,
  DeleteAsrHotwordsRequest,
  CreateSmartSubtitleTemplateRequest,
  LiveStreamProcessTask,
  QualityControlData,
  DescribeOutputRISTSettings,
  DrmInfo,
  TextTranslationRequest,
  CloneViralResponse,
  LiveStreamAiRecognitionResultInfo,
  DescribeSampleSnapshotTemplatesResponse,
  DescribeProcessImageTemplatesRequest,
  ComposeImageItem,
  SubtitleEmbedConfig,
  TaskSimpleInfo,
  EmbeddingResultItem,
  AiContentReviewResult,
  LiveActivityResult,
  CreateAigcImageTaskRequest,
  TerrorismImgReviewTemplateInfo,
  ModifySubtitleEmbedTemplateResponse,
  ProgramAlertInfos,
  AsrHotwordsSet,
  AiAnalysisTaskHeadTailInput,
  DeleteSubtitleEmbedTemplateResponse,
  DescribeStreamPackageSSAIUsageResponse,
  QualityControlStrategy,
  DescribeTranscodeTemplatesRequest,
  DetectVideoWatermarkRequest,
  DescribeSmartSubtitleTemplatesResponse,
  LLMDetectionReport,
  DescribeUsageDataRequest,
  DeleteStreamPackageLinearAssemblyChannelResponse,
  BatchDeleteStreamLinkFlowResponse,
  SchedulesInfo,
  DisableWorkflowRequest,
  FrameRateWithDenConfig,
  PoliticalConfigureInfoForUpdate,
  DiffusionEnhanceConfig,
  VolumeBalanceConfig,
  DescribeWatermarkTemplatesResponse,
  DescribeStreamLinkFlowLogsRequest,
  TimeSignalInfo,
  ModifyStreamPackageLinearAssemblyChannelRequest,
  DeleteQualityControlTemplateResponse,
  CreateAnimatedGraphicsTemplateRequest,
  FrameTagConfigureInfo,
  RecognizeAudioSentence,
  ExecuteFunctionRequest,
  DescribeStreamLinkFlowLogsResponse,
  AiAnalysisTaskHeadTailOutput,
  DescribeVoicesResponse,
  ExtractBlindWatermarkConfig,
  DescribeVideoDatabaseEntryTaskDetailResponse,
  SimpleAesDrm,
  RawAIDubbingParameter,
  DeleteTranscodeTemplateResponse,
  ImageEncodeConfig,
  LiveStreamObjectRecognitionResult,
  DescribeStreamPackageSourceLocationsResponse,
  DescribeImageTaskDetailResponse,
  DescribePersonSamplesResponse,
  SourcePackageConf,
  DescribeStreamLinkFlowsRequest,
  AigcAudioReferenceVideoInfo,
  ModifyScheduleResponse,
  PornConfigureInfo,
  AiRecognitionTaskObjectSeqmentItem,
  ModifyInput,
  ImageDenoiseConfig,
  VideoDenoiseConfig,
  AiRecognitionTaskObjectResult,
  ActivateSSAIResponse,
  DescribeAIAnalysisTemplatesResponse,
  AigcVideoExtraParam,
  TagConfigureInfo,
  CloneVoiceRequest,
  AiRecognitionTaskAsrWordsResult,
  DescribeAigcVideoTaskRequest,
  AiAnalysisTaskHeadTailResult,
  CreateSampleSnapshotTemplateRequest,
  WorkflowTask,
  DescribeAigcVideoTaskResponse,
  DeleteSmartEraseTemplateResponse,
  AiReviewTaskPornAsrResult,
  ModifyStreamPackageLinearAssemblyChannelResponse,
  UserDefineOcrTextReviewTemplateInfoForUpdate,
  ModifyBlindWatermarkTemplateRequest,
  AiReviewPornTaskInput,
  UserDefineConfigureInfo,
  UrlInputInfo,
  ComposeAudioStream,
  DetectVideoWatermarkResponse,
  SmartSubtitleTaskTransTextSegmentItem,
  AddOnImageInput,
  DescribeVoicesRequest,
  ActivateSSAIRequest,
  AiRecognitionTaskFaceResultOutput,
  ImageComposeLayer,
  PornImgReviewTemplateInfoForUpdate,
  DescribeStreamPackageSSAIChannelsRequest,
  DescribeAdaptiveDynamicStreamingTemplatesRequest,
  CreateWatermarkTemplateResponse,
  PornImgReviewTemplateInfo,
  DeleteStreamPackageSourceLocationRequest,
  DescribeStreamPackageLinearAssemblyProgramResponse,
  AiReviewPoliticalOcrTaskOutput,
  OcrFullTextConfigureInfo,
  CreateStreamLinkInputRequest,
  TextTranslationResponse,
  ModifyStreamLinkSecurityGroupResponse,
  ModifyLiveRecordTemplateRequest,
  ImageProcessPrompt,
  ModifySmartSubtitleTemplateRequest,
  AiAnalysisTaskInput,
  DeleteAnimatedGraphicsTemplateRequest,
  DeleteSnapshotByTimeOffsetTemplateRequest,
  DescribeAnimatedGraphicsTemplatesResponse,
  FlowAudio,
  TerrorismConfigureInfoForUpdate,
  BeautyFilterItemConfig,
  ActivityResItem,
  LiveActivityResItem,
  UpdateSmartEraseSubtitleConfig,
  CreateSubtitleEmbedTemplateRequest,
  DescribeStreamPackageSourceAlertsResponse,
  DescribeStreamPackageLinearAssemblyChannelResponse,
  SearchValueInput,
  EditMediaFileInfo,
  AiAnalysisTaskDelLogoResult,
  SampleSnapshotTaskInput,
  LiveStreamAiReviewResultInfo,
  EnableScheduleResponse,
  ProgramScheduleInfo,
  TrackInfo,
  QualityControlTemplate,
  AssemblyUsageInfo,
  TerrorismConfigureInfo,
  CreateStreamPackageLinearAssemblyProgramResponse,
  ModifyDocToVideoTaskStatusRequest,
  PoliticalAsrReviewTemplateInfo,
  SubmitHunyuan3DTaskResponse,
  DeleteProcessImageTemplateRequest,
  SmartSubtitlesTaskInput,
  CreateAnimatedGraphicsTemplateResponse,
  TranslateConfigureInfoForUpdate,
  CreateAgentRecordTaskResponse,
  SampleSnapshotTemplate,
  RTSPPullSourceAddress,
  SubtitleEmbedTemplateItem,
  DescribeHLSPullSourceAddress,
  DeleteStreamPackageLinearAssemblyProgramResponse,
  AiPosterSuiteConfig,
  AudioEnhanceConfig,
  AiRecognitionTaskFaceResultItem,
  AiAnalysisTaskDescriptionInput,
  AiAnalysisTaskCoverInput,
  RecognizeAudioRequest,
  RegionInfo,
  StreamSelector,
  CreateStreamLinkInputResponse,
  ComposeAudioOperation,
  CreateSmartSubtitleTemplateResponse,
  TimeShiftInfo,
  TextToSpeechAsyncRequest,
  LiveStreamAiAnalysisResultItem,
  AiRecognitionTaskTransTextResult,
  SubtitleResult,
  DescribeGroupAttachFlowsByIdResponse,
  DescribeStreamPackageLinearAssemblyUsageResponse,
  BatchStopStreamLinkFlowResponse,
  LinearAssemblyChannelInfo,
  EditMediaTaskOutput,
  ProcessImageTemplate,
  HighlightSegmentItem,
  DescribeAigcTaskListRequest,
  AiAnalysisTaskCutoutResult,
  SmartEraseTemplateItem,
  CreateStreamPackageSourceLocationRequest,
  DeleteWatermarkTemplateResponse,
  VideoRedrawCosInfo,
  DescribeStreamPackageLinearAssemblyChannelsResponse,
  StopStreamPackageLinearAssemblyChannelRequest,
  DescribeOutputRTSPPullServerUrl,
  EmbeddingDataResponse,
  LowLightEnhanceConfig,
  DescribeMediaMetaDataRequest,
  DescribeImageTasksRequest,
  AigcVideoReferenceImageInfo,
  FrameTagConfigureInfoForUpdate,
  CreateImageSpriteTemplateResponse,
  DescribeAIRecognitionTemplatesRequest,
  TranscodeTaskInput,
  AiRecognitionTaskTransTextSegmentItem,
  AiRecognitionResult,
  ModifyWatermarkTemplateResponse,
  CloneViralProduct,
} from "./mps_models"

/**
 * mps client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("mps.tencentcloudapi.com", "2019-06-12", clientConfig)
  }

  /**
   * 查询智能字幕热词库
   */
  async DescribeAsrHotwords(
    req: DescribeAsrHotwordsRequest,
    cb?: (error: string, rep: DescribeAsrHotwordsResponse) => void
  ): Promise<DescribeAsrHotwordsResponse> {
    return this.request("DescribeAsrHotwords", req, cb)
  }

  /**
   * 创建用户自定义指定时间点截图模板，数量上限：16。
   */
  async CreateSnapshotByTimeOffsetTemplate(
    req: CreateSnapshotByTimeOffsetTemplateRequest,
    cb?: (error: string, rep: CreateSnapshotByTimeOffsetTemplateResponse) => void
  ): Promise<CreateSnapshotByTimeOffsetTemplateResponse> {
    return this.request("CreateSnapshotByTimeOffsetTemplate", req, cb)
  }

  /**
   * 实时查询流的当前状态
   */
  async DescribeStreamLinkFlowRealtimeStatus(
    req: DescribeStreamLinkFlowRealtimeStatusRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowRealtimeStatusResponse) => void
  ): Promise<DescribeStreamLinkFlowRealtimeStatusResponse> {
    return this.request("DescribeStreamLinkFlowRealtimeStatus", req, cb)
  }

  /**
   * 创建用户自定义转动图模板，数量上限：16。
   */
  async CreateAnimatedGraphicsTemplate(
    req: CreateAnimatedGraphicsTemplateRequest,
    cb?: (error: string, rep: CreateAnimatedGraphicsTemplateResponse) => void
  ): Promise<CreateAnimatedGraphicsTemplateResponse> {
    return this.request("CreateAnimatedGraphicsTemplate", req, cb)
  }

  /**
   * 删除用户自定义水印模板。
   */
  async DeleteWatermarkTemplate(
    req: DeleteWatermarkTemplateRequest,
    cb?: (error: string, rep: DeleteWatermarkTemplateResponse) => void
  ): Promise<DeleteWatermarkTemplateResponse> {
    return this.request("DeleteWatermarkTemplate", req, cb)
  }

  /**
   * 通过任务 ID 查询任务的执行状态和结果的详细信息（最多可以查询7天之内提交的任务）。
   */
  async DescribeBatchTaskDetail(
    req: DescribeBatchTaskDetailRequest,
    cb?: (error: string, rep: DescribeBatchTaskDetailResponse) => void
  ): Promise<DescribeBatchTaskDetailResponse> {
    return this.request("DescribeBatchTaskDetail", req, cb)
  }

  /**
   * 修改直播录制模板
   */
  async ModifyLiveRecordTemplate(
    req: ModifyLiveRecordTemplateRequest,
    cb?: (error: string, rep: ModifyLiveRecordTemplateResponse) => void
  ): Promise<ModifyLiveRecordTemplateResponse> {
    return this.request("ModifyLiveRecordTemplate", req, cb)
  }

  /**
   * 删除音色（通过音色克隆或设计创建的）。
   */
  async DeleteVoice(
    req: DeleteVoiceRequest,
    cb?: (error: string, rep: DeleteVoiceResponse) => void
  ): Promise<DeleteVoiceResponse> {
    return this.request("DeleteVoice", req, cb)
  }

  /**
     * 对视频进行编辑，生成一个新的视频。编辑的功能包括：
 

一、**剪辑任务**：简单的视频剪辑，如剪辑、拼接等
1. 对一个文件进行剪辑，生成一个新的视频；
2. 对多个文件进行拼接，生成一个新的视频；
3. 对多个文件进行剪辑，然后再拼接，生成一个新的视频。

二、**合成任务**：通过接口描述信息，合成一个新的视频。
1. 多轨道（视频、音频、字幕）、多类型元素（视频、图片、音频、文字、空）
2. 图像级别：贴图、缩放、任意角度旋转、镜像等
3. 音频级别：音量控制、淡入淡出、混音等
4. 视频级别：转场、倍数播放、拼接、剪切、字幕、画中画、音画分离、出入场动效等
     */
  async EditMedia(
    req: EditMediaRequest,
    cb?: (error: string, rep: EditMediaResponse) => void
  ): Promise<EditMediaResponse> {
    return this.request("EditMedia", req, cb)
  }

  /**
   * 查询媒体传输事件的配置信息。
   */
  async DescribeStreamLinkEvent(
    req: DescribeStreamLinkEventRequest,
    cb?: (error: string, rep: DescribeStreamLinkEventResponse) => void
  ): Promise<DescribeStreamLinkEventResponse> {
    return this.request("DescribeStreamLinkEvent", req, cb)
  }

  /**
   * 调用该接口用于创建AIGC生图片任务。
   */
  async CreateAigcImageTask(
    req: CreateAigcImageTaskRequest,
    cb?: (error: string, rep: CreateAigcImageTaskResponse) => void
  ): Promise<CreateAigcImageTaskResponse> {
    return this.request("CreateAigcImageTask", req, cb)
  }

  /**
   * 该接口用于根据素材 ID，删除素材样本。
   */
  async DeletePersonSample(
    req: DeletePersonSampleRequest,
    cb?: (error: string, rep: DeletePersonSampleResponse) => void
  ): Promise<DeletePersonSampleResponse> {
    return this.request("DeletePersonSample", req, cb)
  }

  /**
   * 创建ai视频裂变任务
   */
  async CreateAiFissionTask(
    req: CreateAiFissionTaskRequest,
    cb?: (error: string, rep: CreateAiFissionTaskResponse) => void
  ): Promise<CreateAiFissionTaskResponse> {
    return this.request("CreateAiFissionTask", req, cb)
  }

  /**
   * 同步接口，使用该接口从参考音频克隆音色。克隆/设计音色数量上限默认100
   */
  async CloneVoice(
    req: CloneVoiceRequest,
    cb?: (error: string, rep: CloneVoiceResponse) => void
  ): Promise<CloneVoiceResponse> {
    return this.request("CloneVoice", req, cb)
  }

  /**
   * 根据内容分析模板唯一标识，获取内容分析模板详情列表。返回结果包含符合条件的所有用户自定义内容分析模板及系统预置视频内容分析模板
   */
  async DescribeAIAnalysisTemplates(
    req: DescribeAIAnalysisTemplatesRequest,
    cb?: (error: string, rep: DescribeAIAnalysisTemplatesResponse) => void
  ): Promise<DescribeAIAnalysisTemplatesResponse> {
    return this.request("DescribeAIAnalysisTemplates", req, cb)
  }

  /**
   * 删除用户自定义智能字幕模板。
   */
  async DeleteSmartSubtitleTemplate(
    req: DeleteSmartSubtitleTemplateRequest,
    cb?: (error: string, rep: DeleteSmartSubtitleTemplateResponse) => void
  ): Promise<DeleteSmartSubtitleTemplateResponse> {
    return this.request("DeleteSmartSubtitleTemplate", req, cb)
  }

  /**
     * 从 CMQ 获取到消息后，从消息的 msgBody 字段中解析出 MPS 直播流处理事件通知的内容。
该接口不用于发起网络调用，而是用来帮助生成各个语言平台的 SDK，您可以参考 SDK 中的解析实现事件通知的解析。
     */
  async ParseLiveStreamProcessNotification(
    req: ParseLiveStreamProcessNotificationRequest,
    cb?: (error: string, rep: ParseLiveStreamProcessNotificationResponse) => void
  ): Promise<ParseLiveStreamProcessNotificationResponse> {
    return this.request("ParseLiveStreamProcessNotification", req, cb)
  }

  /**
   * 爆款复刻。输入爆款参考视频+商品图，生成风格/节奏对齐的视频
   */
  async CloneViral(
    req: CloneViralRequest,
    cb?: (error: string, rep: CloneViralResponse) => void
  ): Promise<CloneViralResponse> {
    return this.request("CloneViral", req, cb)
  }

  /**
   * 修改媒体包装SourceLocation信息。
   */
  async ModifyStreamPackageSourceLocation(
    req: ModifyStreamPackageSourceLocationRequest,
    cb?: (error: string, rep: ModifyStreamPackageSourceLocationResponse) => void
  ): Promise<ModifyStreamPackageSourceLocationResponse> {
    return this.request("ModifyStreamPackageSourceLocation", req, cb)
  }

  /**
   * 删除用户自定义转码模板。
   */
  async DeleteTranscodeTemplate(
    req: DeleteTranscodeTemplateRequest,
    cb?: (error: string, rep: DeleteTranscodeTemplateResponse) => void
  ): Promise<DeleteTranscodeTemplateResponse> {
    return this.request("DeleteTranscodeTemplate", req, cb)
  }

  /**
   * 通过任务 ID 查询任务的执行状态和结果的详细信息（最多可以查询7天之内提交的任务）。
   */
  async DescribeTaskDetail(
    req: DescribeTaskDetailRequest,
    cb?: (error: string, rep: DescribeTaskDetailResponse) => void
  ): Promise<DescribeTaskDetailResponse> {
    return this.request("DescribeTaskDetail", req, cb)
  }

  /**
   * 创建媒体包装频道。
   */
  async CreateStreamPackageSource(
    req: CreateStreamPackageSourceRequest,
    cb?: (error: string, rep: CreateStreamPackageSourceResponse) => void
  ): Promise<CreateStreamPackageSourceResponse> {
    return this.request("CreateStreamPackageSource", req, cb)
  }

  /**
   * 该接口用于根据应用场景、关键词、标签，分页查询关键词样本信息。
   */
  async DescribeWordSamples(
    req: DescribeWordSamplesRequest,
    cb?: (error: string, rep: DescribeWordSamplesResponse) => void
  ): Promise<DescribeWordSamplesResponse> {
    return this.request("DescribeWordSamples", req, cb)
  }

  /**
     * 对 URL视频链接 或 COS 中的媒体文件发起处理任务，功能包括：
- 音视频转码（例如普通转码、极速高清转码、音视频增强、添加明水印、添加数字水印）；
- 音视频转自适应码流；
- 视频转动图；
- 对视频按指定时间点截图；
- 对视频采样截图；
- 对视频截图雪碧图；
- 媒体质检（例如媒体格式诊断、音画内容检测、无参考打分，其中音画内容检测主要针对抖动、模糊、低光照、过曝光、花屏、噪点、马赛克、二维码等问题）;
- 智能字幕（例如生成字幕并翻译）；
- 智能擦除（例如去水印、去字幕、隐私保护）；
- 智能内容审核（例如鉴黄、敏感信息检测）；
- 智能内容分析（例如标签、分类、封面、按帧标签、拆条、集锦、片头片尾、游戏打点）；
- 智能内容识别（例如人脸、文本全文、文本关键词、语音全文、语音关键词、语音翻译、物体识别）；
     */
  async ProcessMedia(
    req: ProcessMediaRequest,
    cb?: (error: string, rep: ProcessMediaResponse) => void
  ): Promise<ProcessMediaResponse> {
    return this.request("ProcessMedia", req, cb)
  }

  /**
     * 修改用户自定义内容分析模板。

注意：模板 ID 10000 以下的为系统预置模板，不允许修改。
     */
  async ModifyAIAnalysisTemplate(
    req: ModifyAIAnalysisTemplateRequest,
    cb?: (error: string, rep: ModifyAIAnalysisTemplateResponse) => void
  ): Promise<ModifyAIAnalysisTemplateResponse> {
    return this.request("ModifyAIAnalysisTemplate", req, cb)
  }

  /**
   * 删除转自适应码流模板
   */
  async DeleteAdaptiveDynamicStreamingTemplate(
    req: DeleteAdaptiveDynamicStreamingTemplateRequest,
    cb?: (error: string, rep: DeleteAdaptiveDynamicStreamingTemplateResponse) => void
  ): Promise<DeleteAdaptiveDynamicStreamingTemplateResponse> {
    return this.request("DeleteAdaptiveDynamicStreamingTemplate", req, cb)
  }

  /**
   * 创建转自适应码流模板，数量上限：100。
   */
  async CreateAdaptiveDynamicStreamingTemplate(
    req: CreateAdaptiveDynamicStreamingTemplateRequest,
    cb?: (error: string, rep: CreateAdaptiveDynamicStreamingTemplateResponse) => void
  ): Promise<CreateAdaptiveDynamicStreamingTemplateResponse> {
    return this.request("CreateAdaptiveDynamicStreamingTemplate", req, cb)
  }

  /**
   * 禁用工作流。
   */
  async DisableWorkflow(
    req: DisableWorkflowRequest,
    cb?: (error: string, rep: DisableWorkflowResponse) => void
  ): Promise<DisableWorkflowResponse> {
    return this.request("DisableWorkflow", req, cb)
  }

  /**
   * 查询采样截图模板，支持根据条件，分页查询。
   */
  async DescribeSampleSnapshotTemplates(
    req: DescribeSampleSnapshotTemplatesRequest,
    cb?: (error: string, rep: DescribeSampleSnapshotTemplatesResponse) => void
  ): Promise<DescribeSampleSnapshotTemplatesResponse> {
    return this.request("DescribeSampleSnapshotTemplates", req, cb)
  }

  /**
   * 查询媒体传输流的媒体质量数据。
   */
  async DescribeStreamLinkFlowStatistics(
    req: DescribeStreamLinkFlowStatisticsRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowStatisticsResponse) => void
  ): Promise<DescribeStreamLinkFlowStatisticsResponse> {
    return this.request("DescribeStreamLinkFlowStatistics", req, cb)
  }

  /**
   * 批量删除媒体传输流。
   */
  async BatchDeleteStreamLinkFlow(
    req: BatchDeleteStreamLinkFlowRequest,
    cb?: (error: string, rep: BatchDeleteStreamLinkFlowResponse) => void
  ): Promise<BatchDeleteStreamLinkFlowResponse> {
    return this.request("BatchDeleteStreamLinkFlow", req, cb)
  }

  /**
   * 该接口用于修改关键词的应用场景、标签，关键词本身不可修改，如需修改，可删除重建。
   */
  async ModifyWordSample(
    req: ModifyWordSampleRequest,
    cb?: (error: string, rep: ModifyWordSampleResponse) => void
  ): Promise<ModifyWordSampleResponse> {
    return this.request("ModifyWordSample", req, cb)
  }

  /**
   * 获取直播录制模板
   */
  async DescribeLiveRecordTemplates(
    req: DescribeLiveRecordTemplatesRequest,
    cb?: (error: string, rep: DescribeLiveRecordTemplatesResponse) => void
  ): Promise<DescribeLiveRecordTemplatesResponse> {
    return this.request("DescribeLiveRecordTemplates", req, cb)
  }

  /**
   * 调用该接口，用于创建Agent白模任务。任务和产物只保留 14 天，如需长期保留请及时下载保存。
   */
  async CreateAgentWhiteModelTask(
    req: CreateAgentWhiteModelTaskRequest,
    cb?: (error: string, rep: CreateAgentWhiteModelTaskResponse) => void
  ): Promise<CreateAgentWhiteModelTaskResponse> {
    return this.request("CreateAgentWhiteModelTask", req, cb)
  }

  /**
   * 删除智能字幕热词库
   */
  async DeleteAsrHotwords(
    req: DeleteAsrHotwordsRequest,
    cb?: (error: string, rep: DeleteAsrHotwordsResponse) => void
  ): Promise<DeleteAsrHotwordsResponse> {
    return this.request("DeleteAsrHotwords", req, cb)
  }

  /**
   * 启用工作流。
   */
  async EnableWorkflow(
    req: EnableWorkflowRequest,
    cb?: (error: string, rep: EnableWorkflowResponse) => void
  ): Promise<EnableWorkflowResponse> {
    return this.request("EnableWorkflow", req, cb)
  }

  /**
   * 同步音色转换，根据输入音频和指定音色将输入音频转换为指定音色
   */
  async ChangeVoice(
    req: ChangeVoiceRequest,
    cb?: (error: string, rep: ChangeVoiceResponse) => void
  ): Promise<ChangeVoiceResponse> {
    return this.request("ChangeVoice", req, cb)
  }

  /**
   * 获取热词库列表
   */
  async DescribeAsrHotwordsList(
    req: DescribeAsrHotwordsListRequest,
    cb?: (error: string, rep: DescribeAsrHotwordsListResponse) => void
  ): Promise<DescribeAsrHotwordsListResponse> {
    return this.request("DescribeAsrHotwordsList", req, cb)
  }

  /**
   * 修改媒体传输的传输流配置信息。
   */
  async ModifyStreamLinkFlow(
    req: ModifyStreamLinkFlowRequest,
    cb?: (error: string, rep: ModifyStreamLinkFlowResponse) => void
  ): Promise<ModifyStreamLinkFlowResponse> {
    return this.request("ModifyStreamLinkFlow", req, cb)
  }

  /**
   * 删除用户自定义字幕压制模板。
   */
  async DeleteSubtitleEmbedTemplate(
    req: DeleteSubtitleEmbedTemplateRequest,
    cb?: (error: string, rep: DeleteSubtitleEmbedTemplateResponse) => void
  ): Promise<DeleteSubtitleEmbedTemplateResponse> {
    return this.request("DeleteSubtitleEmbedTemplate", req, cb)
  }

  /**
   * * 该接口用于查询任务列表；
   * 当列表数据比较多时，单次接口调用无法拉取整个列表，可通过 ScrollToken 参数，分批拉取；
   * 只能查询到最近七天（168小时）内的任务。
   */
  async DescribeTasks(
    req: DescribeTasksRequest,
    cb?: (error: string, rep: DescribeTasksResponse) => void
  ): Promise<DescribeTasksResponse> {
    return this.request("DescribeTasks", req, cb)
  }

  /**
   * 查询Programe信息列表。
   */
  async DescribeStreamPackageLinearAssemblyProgramSchedules(
    req: DescribeStreamPackageLinearAssemblyProgramSchedulesRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyProgramSchedulesResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyProgramSchedulesResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyProgramSchedules", req, cb)
  }

  /**
   * 删除媒体包装SourceLocation。
   */
  async DeleteStreamPackageSourceLocation(
    req: DeleteStreamPackageSourceLocationRequest,
    cb?: (error: string, rep: DeleteStreamPackageSourceLocationResponse) => void
  ): Promise<DeleteStreamPackageSourceLocationResponse> {
    return this.request("DeleteStreamPackageSourceLocation", req, cb)
  }

  /**
   * 批量启动媒体传输流。
   */
  async BatchStartStreamLinkFlow(
    req: BatchStartStreamLinkFlowRequest,
    cb?: (error: string, rep: BatchStartStreamLinkFlowResponse) => void
  ): Promise<BatchStartStreamLinkFlowResponse> {
    return this.request("BatchStartStreamLinkFlow", req, cb)
  }

  /**
   * 批量查询广告插入配置。
   */
  async DescribeStreamPackageSSAIChannels(
    req: DescribeStreamPackageSSAIChannelsRequest,
    cb?: (error: string, rep: DescribeStreamPackageSSAIChannelsResponse) => void
  ): Promise<DescribeStreamPackageSSAIChannelsResponse> {
    return this.request("DescribeStreamPackageSSAIChannels", req, cb)
  }

  /**
   * 查询媒体包装SourceLocation信息。
   */
  async DescribeStreamPackageSourceLocation(
    req: DescribeStreamPackageSourceLocationRequest,
    cb?: (error: string, rep: DescribeStreamPackageSourceLocationResponse) => void
  ): Promise<DescribeStreamPackageSourceLocationResponse> {
    return this.request("DescribeStreamPackageSourceLocation", req, cb)
  }

  /**
   * 批量删除媒体包装Channel。
   */
  async DeleteStreamPackageLinearAssemblyChannels(
    req: DeleteStreamPackageLinearAssemblyChannelsRequest,
    cb?: (error: string, rep: DeleteStreamPackageLinearAssemblyChannelsResponse) => void
  ): Promise<DeleteStreamPackageLinearAssemblyChannelsResponse> {
    return this.request("DeleteStreamPackageLinearAssemblyChannels", req, cb)
  }

  /**
   * 创建用户自定义转码模板，数量上限：1000
   */
  async CreateTranscodeTemplate(
    req: CreateTranscodeTemplateRequest,
    cb?: (error: string, rep: CreateTranscodeTemplateResponse) => void
  ): Promise<CreateTranscodeTemplateResponse> {
    return this.request("CreateTranscodeTemplate", req, cb)
  }

  /**
   * 快速探测视频文件的硬字幕区域
   */
  async DetectVideoSubtitleArea(
    req: DetectVideoSubtitleAreaRequest,
    cb?: (error: string, rep: DetectVideoSubtitleAreaResponse) => void
  ): Promise<DetectVideoSubtitleAreaResponse> {
    return this.request("DetectVideoSubtitleArea", req, cb)
  }

  /**
   * 创建媒体传输的传输流配置。
   */
  async CreateStreamLinkFlow(
    req: CreateStreamLinkFlowRequest,
    cb?: (error: string, rep: CreateStreamLinkFlowResponse) => void
  ): Promise<CreateStreamLinkFlowResponse> {
    return this.request("CreateStreamLinkFlow", req, cb)
  }

  /**
   * 删除用户自定义内容审核模板。
   */
  async DeleteContentReviewTemplate(
    req: DeleteContentReviewTemplateRequest,
    cb?: (error: string, rep: DeleteContentReviewTemplateResponse) => void
  ): Promise<DeleteContentReviewTemplateResponse> {
    return this.request("DeleteContentReviewTemplate", req, cb)
  }

  /**
   * 查询AIGC场景任务接口
   */
  async DescribeAigcTaskStatus(
    req: DescribeAigcTaskStatusRequest,
    cb?: (error: string, rep: DescribeAigcTaskStatusResponse) => void
  ): Promise<DescribeAigcTaskStatusResponse> {
    return this.request("DescribeAigcTaskStatus", req, cb)
  }

  /**
   * 调用该接口，用于创建Agent录制任务。
   */
  async CreateAgentRecordTask(
    req: CreateAgentRecordTaskRequest,
    cb?: (error: string, rep: CreateAgentRecordTaskResponse) => void
  ): Promise<CreateAgentRecordTaskResponse> {
    return this.request("CreateAgentRecordTask", req, cb)
  }

  /**
   * 图片处理任务查询接口。
   */
  async DescribeImageTasks(
    req: DescribeImageTasksRequest,
    cb?: (error: string, rep: DescribeImageTasksResponse) => void
  ): Promise<DescribeImageTasksResponse> {
    return this.request("DescribeImageTasks", req, cb)
  }

  /**
   * 剧集项目更新
   */
  async UpdateProject(
    req: UpdateProjectRequest,
    cb?: (error: string, rep: UpdateProjectResponse) => void
  ): Promise<UpdateProjectResponse> {
    return this.request("UpdateProject", req, cb)
  }

  /**
   * 修改广告插入配置。
   */
  async ModifyStreamPackageSSAIChannel(
    req: ModifyStreamPackageSSAIChannelRequest,
    cb?: (error: string, rep: ModifyStreamPackageSSAIChannelResponse) => void
  ): Promise<ModifyStreamPackageSSAIChannelResponse> {
    return this.request("ModifyStreamPackageSSAIChannel", req, cb)
  }

  /**
   * 频道线性组装用量查询
   */
  async DescribeStreamPackageLinearAssemblyUsage(
    req: DescribeStreamPackageLinearAssemblyUsageRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyUsageResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyUsageResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyUsage", req, cb)
  }

  /**
   * 本接口仅用于定制开发的特殊场景，除非云媒体处理客服人员主动告知您需要使用本接口，其它情况请勿调用。
   */
  async ExecuteFunction(
    req: ExecuteFunctionRequest,
    cb?: (error: string, rep: ExecuteFunctionResponse) => void
  ): Promise<ExecuteFunctionResponse> {
    return this.request("ExecuteFunction", req, cb)
  }

  /**
   * 删除图片处理模板
   */
  async DeleteProcessImageTemplate(
    req: DeleteProcessImageTemplateRequest,
    cb?: (error: string, rep: DeleteProcessImageTemplateResponse) => void
  ): Promise<DeleteProcessImageTemplateResponse> {
    return this.request("DeleteProcessImageTemplate", req, cb)
  }

  /**
   * 修改图片处理模板。
   */
  async ModifyProcessImageTemplate(
    req: ModifyProcessImageTemplateRequest,
    cb?: (error: string, rep: ModifyProcessImageTemplateResponse) => void
  ): Promise<ModifyProcessImageTemplateResponse> {
    return this.request("ModifyProcessImageTemplate", req, cb)
  }

  /**
   * 同步接口，返回语音识别结果
   */
  async RecognizeAudio(
    req: RecognizeAudioRequest,
    cb?: (error: string, rep: RecognizeAudioResponse) => void
  ): Promise<RecognizeAudioResponse> {
    return this.request("RecognizeAudio", req, cb)
  }

  /**
     * 对 URL视频链接批量发起处理任务，功能包括：
智能字幕（语音全文、语音热词、语音翻译）
     */
  async BatchProcessMedia(
    req: BatchProcessMediaRequest,
    cb?: (error: string, rep: BatchProcessMediaResponse) => void
  ): Promise<BatchProcessMediaResponse> {
    return this.request("BatchProcessMedia", req, cb)
  }

  /**
   * 删除媒体包装Channel。
   */
  async DeleteStreamPackageLinearAssemblyChannel(
    req: DeleteStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: DeleteStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<DeleteStreamPackageLinearAssemblyChannelResponse> {
    return this.request("DeleteStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 修改用户自定义转动图模板。
   */
  async ModifyAnimatedGraphicsTemplate(
    req: ModifyAnimatedGraphicsTemplateRequest,
    cb?: (error: string, rep: ModifyAnimatedGraphicsTemplateResponse) => void
  ): Promise<ModifyAnimatedGraphicsTemplateResponse> {
    return this.request("ModifyAnimatedGraphicsTemplate", req, cb)
  }

  /**
   * 通过任务 ID 查询任务的执行状态和结果的详细信息（最多可以查询7天之内提交的任务）。
   */
  async DescribeImageTaskDetail(
    req: DescribeImageTaskDetailRequest,
    cb?: (error: string, rep: DescribeImageTaskDetailResponse) => void
  ): Promise<DescribeImageTaskDetailResponse> {
    return this.request("DescribeImageTaskDetail", req, cb)
  }

  /**
   * 删除媒体传输流的输出配置。
   */
  async DeleteStreamLinkOutput(
    req: DeleteStreamLinkOutputRequest,
    cb?: (error: string, rep: DeleteStreamLinkOutputResponse) => void
  ): Promise<DeleteStreamLinkOutputResponse> {
    return this.request("DeleteStreamLinkOutput", req, cb)
  }

  /**
   * 快速探测视频文件是否包含水印
   */
  async DetectVideoWatermark(
    req: DetectVideoWatermarkRequest,
    cb?: (error: string, rep: DetectVideoWatermarkResponse) => void
  ): Promise<DetectVideoWatermarkResponse> {
    return this.request("DetectVideoWatermark", req, cb)
  }

  /**
   * 创建用户自定义内容审核模板，数量上限：50。
   */
  async CreateContentReviewTemplate(
    req: CreateContentReviewTemplateRequest,
    cb?: (error: string, rep: CreateContentReviewTemplateResponse) => void
  ): Promise<CreateContentReviewTemplateResponse> {
    return this.request("CreateContentReviewTemplate", req, cb)
  }

  /**
   * 查询媒体包装Program信息。
   */
  async DescribeStreamPackageLinearAssemblyProgram(
    req: DescribeStreamPackageLinearAssemblyProgramRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyProgramResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyProgramResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyProgram", req, cb)
  }

  /**
   * 批量删除媒体包装Source。
   */
  async DeleteStreamPackageSource(
    req: DeleteStreamPackageSourceRequest,
    cb?: (error: string, rep: DeleteStreamPackageSourceResponse) => void
  ): Promise<DeleteStreamPackageSourceResponse> {
    return this.request("DeleteStreamPackageSource", req, cb)
  }

  /**
   * 根据安全组反差关联的Flow信息。
   */
  async DescribeGroupAttachFlowsById(
    req: DescribeGroupAttachFlowsByIdRequest,
    cb?: (error: string, rep: DescribeGroupAttachFlowsByIdResponse) => void
  ): Promise<DescribeGroupAttachFlowsByIdResponse> {
    return this.request("DescribeGroupAttachFlowsById", req, cb)
  }

  /**
   * 创建用户自定义采样截图模板，数量上限：16。
   */
  async CreateSampleSnapshotTemplate(
    req: CreateSampleSnapshotTemplateRequest,
    cb?: (error: string, rep: CreateSampleSnapshotTemplateResponse) => void
  ): Promise<CreateSampleSnapshotTemplateResponse> {
    return this.request("CreateSampleSnapshotTemplate", req, cb)
  }

  /**
     * 删除用户自定义内容分析模板。

注意：模板 ID 为 10000 以下的为系统预置模板，不允许删除。
     */
  async DeleteAIAnalysisTemplate(
    req: DeleteAIAnalysisTemplateRequest,
    cb?: (error: string, rep: DeleteAIAnalysisTemplateResponse) => void
  ): Promise<DeleteAIAnalysisTemplateResponse> {
    return this.request("DeleteAIAnalysisTemplate", req, cb)
  }

  /**
   * 修改编排
   */
  async ModifySchedule(
    req: ModifyScheduleRequest,
    cb?: (error: string, rep: ModifyScheduleResponse) => void
  ): Promise<ModifyScheduleResponse> {
    return this.request("ModifySchedule", req, cb)
  }

  /**
   * 更新安全组。
   */
  async ModifyStreamLinkSecurityGroup(
    req: ModifyStreamLinkSecurityGroupRequest,
    cb?: (error: string, rep: ModifyStreamLinkSecurityGroupResponse) => void
  ): Promise<ModifyStreamLinkSecurityGroupResponse> {
    return this.request("ModifyStreamLinkSecurityGroup", req, cb)
  }

  /**
   * 获取媒体的元信息，包括视频画面宽、高、编码格式、时长、帧率等。
   */
  async DescribeMediaMetaData(
    req: DescribeMediaMetaDataRequest,
    cb?: (error: string, rep: DescribeMediaMetaDataResponse) => void
  ): Promise<DescribeMediaMetaDataResponse> {
    return this.request("DescribeMediaMetaData", req, cb)
  }

  /**
   * 根据任务ID查询视频检索任务的状态。
   */
  async DescribeVideoSearchTaskDetail(
    req: DescribeVideoSearchTaskDetailRequest,
    cb?: (error: string, rep: DescribeVideoSearchTaskDetailResponse) => void
  ): Promise<DescribeVideoSearchTaskDetailResponse> {
    return this.request("DescribeVideoSearchTaskDetail", req, cb)
  }

  /**
   * 智能媒体识别，包含表情和动作识别。仅用于智学，其他调用无效。
   */
  async RecognizeMediaForZhiXue(
    req: RecognizeMediaForZhiXueRequest,
    cb?: (error: string, rep: RecognizeMediaForZhiXueResponse) => void
  ): Promise<RecognizeMediaForZhiXueResponse> {
    return this.request("RecognizeMediaForZhiXue", req, cb)
  }

  /**
   * 批量查询媒体输入流的配置信息。
   */
  async DescribeStreamLinkFlows(
    req: DescribeStreamLinkFlowsRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowsResponse) => void
  ): Promise<DescribeStreamLinkFlowsResponse> {
    return this.request("DescribeStreamLinkFlows", req, cb)
  }

  /**
   * 同步接口。查询可用音色，支持通过类型、标签、语言等条件检索音色
   */
  async DescribeVoices(
    req: DescribeVoicesRequest,
    cb?: (error: string, rep: DescribeVoicesResponse) => void
  ): Promise<DescribeVoicesResponse> {
    return this.request("DescribeVoices", req, cb)
  }

  /**
   * 提交异步多模态理解任务，返回 TaskId
   */
  async CreateModelChatTask(
    req: CreateModelChatTaskRequest,
    cb?: (error: string, rep: CreateModelChatTaskResponse) => void
  ): Promise<CreateModelChatTaskResponse> {
    return this.request("CreateModelChatTask", req, cb)
  }

  /**
   * SSAI广告替换用量查询
   */
  async DescribeStreamPackageSSAIUsage(
    req: DescribeStreamPackageSSAIUsageRequest,
    cb?: (error: string, rep: DescribeStreamPackageSSAIUsageResponse) => void
  ): Promise<DescribeStreamPackageSSAIUsageResponse> {
    return this.request("DescribeStreamPackageSSAIUsage", req, cb)
  }

  /**
   * 修改媒体传输流的输出配置。
   */
  async ModifyStreamLinkOutputInfo(
    req: ModifyStreamLinkOutputInfoRequest,
    cb?: (error: string, rep: ModifyStreamLinkOutputInfoResponse) => void
  ): Promise<ModifyStreamLinkOutputInfoResponse> {
    return this.request("ModifyStreamLinkOutputInfo", req, cb)
  }

  /**
   * 修改用户自定义采样截图模板。
   */
  async ModifySampleSnapshotTemplate(
    req: ModifySampleSnapshotTemplateRequest,
    cb?: (error: string, rep: ModifySampleSnapshotTemplateResponse) => void
  ): Promise<ModifySampleSnapshotTemplateResponse> {
    return this.request("ModifySampleSnapshotTemplate", req, cb)
  }

  /**
   * 修改用户自定义智能字幕模板。
   */
  async ModifySmartSubtitleTemplate(
    req: ModifySmartSubtitleTemplateRequest,
    cb?: (error: string, rep: ModifySmartSubtitleTemplateResponse) => void
  ): Promise<ModifySmartSubtitleTemplateResponse> {
    return this.request("ModifySmartSubtitleTemplate", req, cb)
  }

  /**
   * 查询媒体包装线性组装频道信息。
   */
  async DescribeStreamPackageLinearAssemblyChannel(
    req: DescribeStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyChannelResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 重新设置一个已经存在且处于禁用状态的工作流。
   */
  async ResetWorkflow(
    req: ResetWorkflowRequest,
    cb?: (error: string, rep: ResetWorkflowResponse) => void
  ): Promise<ResetWorkflowResponse> {
    return this.request("ResetWorkflow", req, cb)
  }

  /**
   * 音色设计，根据prompt生成音色ID。克隆/设计音色数量上限默认100
   */
  async DesignVoiceAsync(
    req: DesignVoiceAsyncRequest,
    cb?: (error: string, rep: DesignVoiceAsyncResponse) => void
  ): Promise<DesignVoiceAsyncResponse> {
    return this.request("DesignVoiceAsync", req, cb)
  }

  /**
   * 启动媒体包装频道。
   */
  async StartStreamPackageLinearAssemblyChannel(
    req: StartStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: StartStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<StartStreamPackageLinearAssemblyChannelResponse> {
    return this.request("StartStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 删除媒体质检模板
   */
  async DeleteQualityControlTemplate(
    req: DeleteQualityControlTemplateRequest,
    cb?: (error: string, rep: DeleteQualityControlTemplateResponse) => void
  ): Promise<DeleteQualityControlTemplateResponse> {
    return this.request("DeleteQualityControlTemplate", req, cb)
  }

  /**
   * 提交混元 3D 任务。支持 ModelVersion=3.1 / 3.6 / 3.6-flash，并按输入维度（Prompt / ImageUrl / MultiViewImages）与 GenerateType 路由到 8 类下游模型。任务异步执行，成功后返回 TaskId，请调用 QueryHunyuan3DTask 轮询结果。参数合法性主要由下游模型校验，网关仅校验 GenerateType 枚举与请求格式；不适用的参数可能被忽略或导致下游返回错误。
   */
  async SubmitHunyuan3DTask(
    req: SubmitHunyuan3DTaskRequest,
    cb?: (error: string, rep: SubmitHunyuan3DTaskResponse) => void
  ): Promise<SubmitHunyuan3DTaskResponse> {
    return this.request("SubmitHunyuan3DTask", req, cb)
  }

  /**
     * 修改 AIGC 文档生视频任务状态。

包含 confirm（确认当前阶段）和 regenerate（重新生成当前阶段）两种动作含义。
     */
  async ModifyDocToVideoTaskStatus(
    req: ModifyDocToVideoTaskStatusRequest,
    cb?: (error: string, rep: ModifyDocToVideoTaskStatusResponse) => void
  ): Promise<ModifyDocToVideoTaskStatusResponse> {
    return this.request("ModifyDocToVideoTaskStatus", req, cb)
  }

  /**
   * 删除工作流。对于已启用的工作流，需要禁用后才能删除。
   */
  async DeleteWorkflow(
    req: DeleteWorkflowRequest,
    cb?: (error: string, rep: DeleteWorkflowResponse) => void
  ): Promise<DeleteWorkflowResponse> {
    return this.request("DeleteWorkflow", req, cb)
  }

  /**
   * 创建自定义字幕压制模板
   */
  async CreateSubtitleEmbedTemplate(
    req: CreateSubtitleEmbedTemplateRequest,
    cb?: (error: string, rep: CreateSubtitleEmbedTemplateResponse) => void
  ): Promise<CreateSubtitleEmbedTemplateResponse> {
    return this.request("CreateSubtitleEmbedTemplate", req, cb)
  }

  /**
     * 发起视频评测任务，功能包括：

1. 对一个原视频和多个转码后的视频进行评分。
2. 计算不同转码方式的 BD-Rate。
     */
  async CreateMediaEvaluation(
    req: CreateMediaEvaluationRequest,
    cb?: (error: string, rep: CreateMediaEvaluationResponse) => void
  ): Promise<CreateMediaEvaluationResponse> {
    return this.request("CreateMediaEvaluation", req, cb)
  }

  /**
   * 创建媒体质检模板，数量上限：50。
   */
  async CreateQualityControlTemplate(
    req: CreateQualityControlTemplateRequest,
    cb?: (error: string, rep: CreateQualityControlTemplateResponse) => void
  ): Promise<CreateQualityControlTemplateResponse> {
    return this.request("CreateQualityControlTemplate", req, cb)
  }

  /**
   * 修改用户自定义雪碧图模板。
   */
  async ModifyImageSpriteTemplate(
    req: ModifyImageSpriteTemplateRequest,
    cb?: (error: string, rep: ModifyImageSpriteTemplateResponse) => void
  ): Promise<ModifyImageSpriteTemplateResponse> {
    return this.request("ModifyImageSpriteTemplate", req, cb)
  }

  /**
   * 根据转码模板唯一标识，获取转码模板详情列表。返回结果包含符合条件的所有用户自定义模板及[系统预置转码模板](https://cloud.tencent.com/document/product/266/33476#.E9.A2.84.E7.BD.AE.E8.BD.AC.E7.A0.81.E6.A8.A1.E6.9D.BF)。
   */
  async DescribeTranscodeTemplates(
    req: DescribeTranscodeTemplatesRequest,
    cb?: (error: string, rep: DescribeTranscodeTemplatesResponse) => void
  ): Promise<DescribeTranscodeTemplatesResponse> {
    return this.request("DescribeTranscodeTemplates", req, cb)
  }

  /**
   * 查询SSAI开通状态
   */
  async DescribeSSAIActivateState(
    req?: DescribeSSAIActivateStateRequest,
    cb?: (error: string, rep: DescribeSSAIActivateStateResponse) => void
  ): Promise<DescribeSSAIActivateStateResponse> {
    return this.request("DescribeSSAIActivateState", req, cb)
  }

  /**
   * 创建媒体包装频道。
   */
  async CreateStreamPackageLinearAssemblyChannel(
    req: CreateStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: CreateStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<CreateStreamPackageLinearAssemblyChannelResponse> {
    return this.request("CreateStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 删除媒体传输的传输流配置。
   */
  async DeleteStreamLinkFlow(
    req: DeleteStreamLinkFlowRequest,
    cb?: (error: string, rep: DeleteStreamLinkFlowResponse) => void
  ): Promise<DeleteStreamLinkFlowResponse> {
    return this.request("DeleteStreamLinkFlow", req, cb)
  }

  /**
   * 启动媒体传输流。
   */
  async StartStreamLinkFlow(
    req: StartStreamLinkFlowRequest,
    cb?: (error: string, rep: StartStreamLinkFlowResponse) => void
  ): Promise<StartStreamLinkFlowResponse> {
    return this.request("StartStreamLinkFlow", req, cb)
  }

  /**
     * 发起图片处理，功能包括：
1. 格式转换；
2. 图像增强；
3. 图像擦除;
4. 数字水印；
5. 美颜滤镜；
     */
  async ProcessImage(
    req: ProcessImageRequest,
    cb?: (error: string, rep: ProcessImageResponse) => void
  ): Promise<ProcessImageResponse> {
    return this.request("ProcessImage", req, cb)
  }

  /**
   * 修改媒体传输流的输入信息。
   */
  async ModifyStreamLinkInput(
    req: ModifyStreamLinkInputRequest,
    cb?: (error: string, rep: ModifyStreamLinkInputResponse) => void
  ): Promise<ModifyStreamLinkInputResponse> {
    return this.request("ModifyStreamLinkInput", req, cb)
  }

  /**
   * 根据智能擦除模板唯一标识，获取智能擦除模板详情列表。返回结果包含符合条件的所有用户自定义智能擦除模板及系统预置智能擦除模板
   */
  async DescribeSmartEraseTemplates(
    req: DescribeSmartEraseTemplatesRequest,
    cb?: (error: string, rep: DescribeSmartEraseTemplatesResponse) => void
  ): Promise<DescribeSmartEraseTemplatesResponse> {
    return this.request("DescribeSmartEraseTemplates", req, cb)
  }

  /**
   * 创建媒体包装频道。
   */
  async CreateStreamPackageSourceLocation(
    req: CreateStreamPackageSourceLocationRequest,
    cb?: (error: string, rep: CreateStreamPackageSourceLocationResponse) => void
  ): Promise<CreateStreamPackageSourceLocationResponse> {
    return this.request("CreateStreamPackageSourceLocation", req, cb)
  }

  /**
   * 创建线性组装Program。
   */
  async CreateStreamPackageLinearAssemblyProgram(
    req: CreateStreamPackageLinearAssemblyProgramRequest,
    cb?: (error: string, rep: CreateStreamPackageLinearAssemblyProgramResponse) => void
  ): Promise<CreateStreamPackageLinearAssemblyProgramResponse> {
    return this.request("CreateStreamPackageLinearAssemblyProgram", req, cb)
  }

  /**
   * 创建自定义智能字幕模板
   */
  async CreateSmartSubtitleTemplate(
    req: CreateSmartSubtitleTemplateRequest,
    cb?: (error: string, rep: CreateSmartSubtitleTemplateResponse) => void
  ): Promise<CreateSmartSubtitleTemplateResponse> {
    return this.request("CreateSmartSubtitleTemplate", req, cb)
  }

  /**
   * 查询媒体传输所有地区。
   */
  async DescribeStreamLinkRegions(
    req?: DescribeStreamLinkRegionsRequest,
    cb?: (error: string, rep: DescribeStreamLinkRegionsResponse) => void
  ): Promise<DescribeStreamLinkRegionsResponse> {
    return this.request("DescribeStreamLinkRegions", req, cb)
  }

  /**
   * 同步语音合成，根据输入文本和指定音色生成语音
   */
  async TextToSpeech(
    req: TextToSpeechRequest,
    cb?: (error: string, rep: TextToSpeechResponse) => void
  ): Promise<TextToSpeechResponse> {
    return this.request("TextToSpeech", req, cb)
  }

  /**
   * 查询编排。
   */
  async DescribeSchedules(
    req: DescribeSchedulesRequest,
    cb?: (error: string, rep: DescribeSchedulesResponse) => void
  ): Promise<DescribeSchedulesResponse> {
    return this.request("DescribeSchedules", req, cb)
  }

  /**
   * 修改用户自定义智能擦除模板。
   */
  async ModifySmartEraseTemplate(
    req: ModifySmartEraseTemplateRequest,
    cb?: (error: string, rep: ModifySmartEraseTemplateResponse) => void
  ): Promise<ModifySmartEraseTemplateResponse> {
    return this.request("ModifySmartEraseTemplate", req, cb)
  }

  /**
   * 该接口用于根据素材 ID，修改素材样本信息，包括名称、描述的修改，以及五官、标签的添加、删除、重置操作。五官删除操作需保证至少剩余 1 张图片，否则，请使用重置操作。
   */
  async ModifyPersonSample(
    req: ModifyPersonSampleRequest,
    cb?: (error: string, rep: ModifyPersonSampleResponse) => void
  ): Promise<ModifyPersonSampleResponse> {
    return this.request("ModifyPersonSample", req, cb)
  }

  /**
   * 创建AIGC转绘任务
   */
  async CreateVideoRedrawTask(
    req: CreateVideoRedrawTaskRequest,
    cb?: (error: string, rep: CreateVideoRedrawTaskResponse) => void
  ): Promise<CreateVideoRedrawTaskResponse> {
    return this.request("CreateVideoRedrawTask", req, cb)
  }

  /**
   * 创建直播录制模板
   */
  async CreateLiveRecordTemplate(
    req: CreateLiveRecordTemplateRequest,
    cb?: (error: string, rep: CreateLiveRecordTemplateResponse) => void
  ): Promise<CreateLiveRecordTemplateResponse> {
    return this.request("CreateLiveRecordTemplate", req, cb)
  }

  /**
   * 查询音色设计任务（异步）结果
   */
  async DescribeDesignTask(
    req: DescribeDesignTaskRequest,
    cb?: (error: string, rep: DescribeDesignTaskResponse) => void
  ): Promise<DescribeDesignTaskResponse> {
    return this.request("DescribeDesignTask", req, cb)
  }

  /**
   * 停止线性组装频道。
   */
  async StopStreamPackageLinearAssemblyChannel(
    req: StopStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: StopStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<StopStreamPackageLinearAssemblyChannelResponse> {
    return this.request("StopStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 删除用户自定义转动图模板。
   */
  async DeleteAnimatedGraphicsTemplate(
    req: DeleteAnimatedGraphicsTemplateRequest,
    cb?: (error: string, rep: DeleteAnimatedGraphicsTemplateResponse) => void
  ): Promise<DeleteAnimatedGraphicsTemplateResponse> {
    return this.request("DeleteAnimatedGraphicsTemplate", req, cb)
  }

  /**
   * 剧集项目创建
   */
  async CreateProject(
    req: CreateProjectRequest,
    cb?: (error: string, rep: CreateProjectResponse) => void
  ): Promise<CreateProjectResponse> {
    return this.request("CreateProject", req, cb)
  }

  /**
   * 创建用户自定义数字水印模板。
   */
  async CreateBlindWatermarkTemplate(
    req: CreateBlindWatermarkTemplateRequest,
    cb?: (error: string, rep: CreateBlindWatermarkTemplateResponse) => void
  ): Promise<CreateBlindWatermarkTemplateResponse> {
    return this.request("CreateBlindWatermarkTemplate", req, cb)
  }

  /**
   * 批量查询安全组信息。
   */
  async DescribeStreamLinkSecurityGroups(
    req?: DescribeStreamLinkSecurityGroupsRequest,
    cb?: (error: string, rep: DescribeStreamLinkSecurityGroupsResponse) => void
  ): Promise<DescribeStreamLinkSecurityGroupsResponse> {
    return this.request("DescribeStreamLinkSecurityGroups", req, cb)
  }

  /**
   * 删除安全组。
   */
  async DeleteStreamLinkSecurityGroup(
    req: DeleteStreamLinkSecurityGroupRequest,
    cb?: (error: string, rep: DeleteStreamLinkSecurityGroupResponse) => void
  ): Promise<DeleteStreamLinkSecurityGroupResponse> {
    return this.request("DeleteStreamLinkSecurityGroup", req, cb)
  }

  /**
   * 创建用户自定义内容分析模板，数量上限：50。
   */
  async CreateAIAnalysisTemplate(
    req: CreateAIAnalysisTemplateRequest,
    cb?: (error: string, rep: CreateAIAnalysisTemplateResponse) => void
  ): Promise<CreateAIAnalysisTemplateResponse> {
    return this.request("CreateAIAnalysisTemplate", req, cb)
  }

  /**
   * 修改用户自定义字幕压制模板。
   */
  async ModifySubtitleEmbedTemplate(
    req: ModifySubtitleEmbedTemplateRequest,
    cb?: (error: string, rep: ModifySubtitleEmbedTemplateResponse) => void
  ): Promise<ModifySubtitleEmbedTemplateResponse> {
    return this.request("ModifySubtitleEmbedTemplate", req, cb)
  }

  /**
   * 修改媒体质检模板。
   */
  async ModifyQualityControlTemplate(
    req: ModifyQualityControlTemplateRequest,
    cb?: (error: string, rep: ModifyQualityControlTemplateResponse) => void
  ): Promise<ModifyQualityControlTemplateResponse> {
    return this.request("ModifyQualityControlTemplate", req, cb)
  }

  /**
   * 停止媒体传输流。
   */
  async StopStreamLinkFlow(
    req: StopStreamLinkFlowRequest,
    cb?: (error: string, rep: StopStreamLinkFlowResponse) => void
  ): Promise<StopStreamLinkFlowResponse> {
    return this.request("StopStreamLinkFlow", req, cb)
  }

  /**
   * 创建SSAI广告插入配置。
   */
  async CreateStreamPackageSSAIChannel(
    req: CreateStreamPackageSSAIChannelRequest,
    cb?: (error: string, rep: CreateStreamPackageSSAIChannelResponse) => void
  ): Promise<CreateStreamPackageSSAIChannelResponse> {
    return this.request("CreateStreamPackageSSAIChannel", req, cb)
  }

  /**
   * 查询线性组装频道信息列表。
   */
  async DescribeStreamPackageLinearAssemblyChannels(
    req: DescribeStreamPackageLinearAssemblyChannelsRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyChannelsResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyChannelsResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyChannels", req, cb)
  }

  /**
   * 查询媒体传输事件关联的所有媒体输入流的配置信息。
   */
  async DescribeStreamLinkEventAttachedFlows(
    req: DescribeStreamLinkEventAttachedFlowsRequest,
    cb?: (error: string, rep: DescribeStreamLinkEventAttachedFlowsResponse) => void
  ): Promise<DescribeStreamLinkEventAttachedFlowsResponse> {
    return this.request("DescribeStreamLinkEventAttachedFlows", req, cb)
  }

  /**
   * 根据智能字幕 模板唯一标识，获取智能字幕模板详情列表。返回结果包含符合条件的所有用户自定义智能字幕模板及系统预置智能字幕模板
   */
  async DescribeSmartSubtitleTemplates(
    req: DescribeSmartSubtitleTemplatesRequest,
    cb?: (error: string, rep: DescribeSmartSubtitleTemplatesResponse) => void
  ): Promise<DescribeSmartSubtitleTemplatesResponse> {
    return this.request("DescribeSmartSubtitleTemplates", req, cb)
  }

  /**
   * 修改用户自定义内容识别模板。
   */
  async ModifyAIRecognitionTemplate(
    req: ModifyAIRecognitionTemplateRequest,
    cb?: (error: string, rep: ModifyAIRecognitionTemplateResponse) => void
  ): Promise<ModifyAIRecognitionTemplateResponse> {
    return this.request("ModifyAIRecognitionTemplate", req, cb)
  }

  /**
   * 查询媒体包装Source信息。
   */
  async DescribeStreamPackageSource(
    req: DescribeStreamPackageSourceRequest,
    cb?: (error: string, rep: DescribeStreamPackageSourceResponse) => void
  ): Promise<DescribeStreamPackageSourceResponse> {
    return this.request("DescribeStreamPackageSource", req, cb)
  }

  /**
   * 查询指定时间点截图模板，支持根据条件，分页查询。
   */
  async DescribeSnapshotByTimeOffsetTemplates(
    req: DescribeSnapshotByTimeOffsetTemplatesRequest,
    cb?: (error: string, rep: DescribeSnapshotByTimeOffsetTemplatesResponse) => void
  ): Promise<DescribeSnapshotByTimeOffsetTemplatesResponse> {
    return this.request("DescribeSnapshotByTimeOffsetTemplates", req, cb)
  }

  /**
   * 修改用户自定义转码模板信息。
   */
  async ModifyTranscodeTemplate(
    req: ModifyTranscodeTemplateRequest,
    cb?: (error: string, rep: ModifyTranscodeTemplateResponse) => void
  ): Promise<ModifyTranscodeTemplateResponse> {
    return this.request("ModifyTranscodeTemplate", req, cb)
  }

  /**
   * 根据智能审核模板唯一标识，获取智能审核模板详情列表。返回结果包含符合条件的所有用户自定义模板及系统预置智能审核模板。
   */
  async DescribeContentReviewTemplates(
    req: DescribeContentReviewTemplatesRequest,
    cb?: (error: string, rep: DescribeContentReviewTemplatesResponse) => void
  ): Promise<DescribeContentReviewTemplatesResponse> {
    return this.request("DescribeContentReviewTemplates", req, cb)
  }

  /**
   * 批量查询媒体传输事件的配置信息。
   */
  async DescribeStreamLinkEvents(
    req: DescribeStreamLinkEventsRequest,
    cb?: (error: string, rep: DescribeStreamLinkEventsResponse) => void
  ): Promise<DescribeStreamLinkEventsResponse> {
    return this.request("DescribeStreamLinkEvents", req, cb)
  }

  /**
   * 智能字幕更新热词库接口
   */
  async ModifyAsrHotwords(
    req: ModifyAsrHotwordsRequest,
    cb?: (error: string, rep: ModifyAsrHotwordsResponse) => void
  ): Promise<ModifyAsrHotwordsResponse> {
    return this.request("ModifyAsrHotwords", req, cb)
  }

  /**
   * 查询媒体传输流的SRT质量数据。
   */
  async DescribeStreamLinkFlowSRTStatistics(
    req: DescribeStreamLinkFlowSRTStatisticsRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowSRTStatisticsResponse) => void
  ): Promise<DescribeStreamLinkFlowSRTStatisticsResponse> {
    return this.request("DescribeStreamLinkFlowSRTStatistics", req, cb)
  }

  /**
   * 创建媒体传输流的输出信息。
   */
  async CreateStreamLinkOutputInfo(
    req: CreateStreamLinkOutputInfoRequest,
    cb?: (error: string, rep: CreateStreamLinkOutputInfoResponse) => void
  ): Promise<CreateStreamLinkOutputInfoResponse> {
    return this.request("CreateStreamLinkOutputInfo", req, cb)
  }

  /**
   * 查询Programe信息列表。
   */
  async DescribeStreamPackageLinearAssemblyPrograms(
    req: DescribeStreamPackageLinearAssemblyProgramsRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyProgramsResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyProgramsResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyPrograms", req, cb)
  }

  /**
   * 模型embedding 接口
   */
  async EmbeddingData(
    req: EmbeddingDataRequest,
    cb?: (error: string, rep: EmbeddingDataResponse) => void
  ): Promise<EmbeddingDataResponse> {
    return this.request("EmbeddingData", req, cb)
  }

  /**
   * 删除用户自定义数字水印模板。
   */
  async DeleteBlindWatermarkTemplate(
    req: DeleteBlindWatermarkTemplateRequest,
    cb?: (error: string, rep: DeleteBlindWatermarkTemplateResponse) => void
  ): Promise<DeleteBlindWatermarkTemplateResponse> {
    return this.request("DeleteBlindWatermarkTemplate", req, cb)
  }

  /**
   * 查询用户自定义数字水印模板，支持根据条件，分页查询。
   */
  async DescribeBlindWatermarkTemplates(
    req: DescribeBlindWatermarkTemplatesRequest,
    cb?: (error: string, rep: DescribeBlindWatermarkTemplatesResponse) => void
  ): Promise<DescribeBlindWatermarkTemplatesResponse> {
    return this.request("DescribeBlindWatermarkTemplates", req, cb)
  }

  /**
   * 修改用户自定义水印模板，水印类型不允许修改。
   */
  async ModifyWatermarkTemplate(
    req: ModifyWatermarkTemplateRequest,
    cb?: (error: string, rep: ModifyWatermarkTemplateResponse) => void
  ): Promise<ModifyWatermarkTemplateResponse> {
    return this.request("ModifyWatermarkTemplate", req, cb)
  }

  /**
   * 使用检索值检索库中最接近检索值的若干视频。
   */
  async CreateVideoSearchTask(
    req: CreateVideoSearchTaskRequest,
    cb?: (error: string, rep: CreateVideoSearchTaskResponse) => void
  ): Promise<CreateVideoSearchTaskResponse> {
    return this.request("CreateVideoSearchTask", req, cb)
  }

  /**
   * 查询媒体传输开通状态。
   */
  async DescribeStreamLinkActivateState(
    req?: DescribeStreamLinkActivateStateRequest,
    cb?: (error: string, rep: DescribeStreamLinkActivateStateResponse) => void
  ): Promise<DescribeStreamLinkActivateStateResponse> {
    return this.request("DescribeStreamLinkActivateState", req, cb)
  }

  /**
   * 用于发起提取视频数字水印任务，提取结果可以通过DescribeTaskDetail查询。
   */
  async ExtractBlindWatermark(
    req: ExtractBlindWatermarkRequest,
    cb?: (error: string, rep: ExtractBlindWatermarkResponse) => void
  ): Promise<ExtractBlindWatermarkResponse> {
    return this.request("ExtractBlindWatermark", req, cb)
  }

  /**
   * 调用该接口，用于查询Agent录制任务的进度以及获取生成结果。
   */
  async DescribeAgentRecordTask(
    req: DescribeAgentRecordTaskRequest,
    cb?: (error: string, rep: DescribeAgentRecordTaskResponse) => void
  ): Promise<DescribeAgentRecordTaskResponse> {
    return this.request("DescribeAgentRecordTask", req, cb)
  }

  /**
   * 创建用户自定义雪碧图模板，数量上限：16。
   */
  async CreateImageSpriteTemplate(
    req: CreateImageSpriteTemplateRequest,
    cb?: (error: string, rep: CreateImageSpriteTemplateResponse) => void
  ): Promise<CreateImageSpriteTemplateResponse> {
    return this.request("CreateImageSpriteTemplate", req, cb)
  }

  /**
   * 该接口用于查询素材样本信息，支持根据素材 ID、名称、标签，分页查询。
   */
  async DescribePersonSamples(
    req: DescribePersonSamplesRequest,
    cb?: (error: string, rep: DescribePersonSamplesResponse) => void
  ): Promise<DescribePersonSamplesResponse> {
    return this.request("DescribePersonSamples", req, cb)
  }

  /**
   * 调用该接口，用于创建AI生视频任务。
   */
  async CreateAigcVideoTask(
    req: CreateAigcVideoTaskRequest,
    cb?: (error: string, rep: CreateAigcVideoTaskResponse) => void
  ): Promise<CreateAigcVideoTaskResponse> {
    return this.request("CreateAigcVideoTask", req, cb)
  }

  /**
   * 删除用户自定义内容识别模板。
   */
  async DeleteAIRecognitionTemplate(
    req: DeleteAIRecognitionTemplateRequest,
    cb?: (error: string, rep: DeleteAIRecognitionTemplateResponse) => void
  ): Promise<DeleteAIRecognitionTemplateResponse> {
    return this.request("DeleteAIRecognitionTemplate", req, cb)
  }

  /**
     * 对URL链接或COS中的视频发起入库任务。
可选在任务完成后向回调方发送任务完成状态信息。
     */
  async CreateVideoDatabaseEntryTask(
    req: CreateVideoDatabaseEntryTaskRequest,
    cb?: (error: string, rep: CreateVideoDatabaseEntryTaskResponse) => void
  ): Promise<CreateVideoDatabaseEntryTaskResponse> {
    return this.request("CreateVideoDatabaseEntryTask", req, cb)
  }

  /**
   * 查询线性组装Source告警信息。
   */
  async DescribeStreamPackageSourceAlerts(
    req: DescribeStreamPackageSourceAlertsRequest,
    cb?: (error: string, rep: DescribeStreamPackageSourceAlertsResponse) => void
  ): Promise<DescribeStreamPackageSourceAlertsResponse> {
    return this.request("DescribeStreamPackageSourceAlerts", req, cb)
  }

  /**
   * 该接口用于批量删除关键词样本。
   */
  async DeleteWordSamples(
    req: DeleteWordSamplesRequest,
    cb?: (error: string, rep: DeleteWordSamplesResponse) => void
  ): Promise<DeleteWordSamplesResponse> {
    return this.request("DeleteWordSamples", req, cb)
  }

  /**
   * 调用该接口，用于查询AIGC生视频任务的进度以及获取生成结果。
   */
  async DescribeAigcVideoTask(
    req: DescribeAigcVideoTaskRequest,
    cb?: (error: string, rep: DescribeAigcVideoTaskResponse) => void
  ): Promise<DescribeAigcVideoTaskResponse> {
    return this.request("DescribeAigcVideoTask", req, cb)
  }

  /**
   * 修改用户自定义数字水印模板，数字水印类型不允许修改。
   */
  async ModifyBlindWatermarkTemplate(
    req: ModifyBlindWatermarkTemplateRequest,
    cb?: (error: string, rep: ModifyBlindWatermarkTemplateResponse) => void
  ): Promise<ModifyBlindWatermarkTemplateResponse> {
    return this.request("ModifyBlindWatermarkTemplate", req, cb)
  }

  /**
   * 对已发起的任务进行管理。
   */
  async ManageTask(
    req: ManageTaskRequest,
    cb?: (error: string, rep: ManageTaskResponse) => void
  ): Promise<ManageTaskResponse> {
    return this.request("ManageTask", req, cb)
  }

  /**
   * Ai漫剧工作流，输入剧本，自动拆分分镜，生成Ai漫剧
   */
  async CreateAiDramaTask(
    req: CreateAiDramaTaskRequest,
    cb?: (error: string, rep: CreateAiDramaTaskResponse) => void
  ): Promise<CreateAiDramaTaskResponse> {
    return this.request("CreateAiDramaTask", req, cb)
  }

  /**
   * 查询Source信息列表。
   */
  async DescribeStreamPackageSources(
    req: DescribeStreamPackageSourcesRequest,
    cb?: (error: string, rep: DescribeStreamPackageSourcesResponse) => void
  ): Promise<DescribeStreamPackageSourcesResponse> {
    return this.request("DescribeStreamPackageSources", req, cb)
  }

  /**
   * 根据任务ID查询视频入库任务的状态。
   */
  async DescribeVideoDatabaseEntryTaskDetail(
    req: DescribeVideoDatabaseEntryTaskDetailRequest,
    cb?: (error: string, rep: DescribeVideoDatabaseEntryTaskDetailResponse) => void
  ): Promise<DescribeVideoDatabaseEntryTaskDetailResponse> {
    return this.request("DescribeVideoDatabaseEntryTaskDetail", req, cb)
  }

  /**
   * 根据工作流 ID，获取工作流详情列表。
   */
  async DescribeWorkflows(
    req: DescribeWorkflowsRequest,
    cb?: (error: string, rep: DescribeWorkflowsResponse) => void
  ): Promise<DescribeWorkflowsResponse> {
    return this.request("DescribeWorkflows", req, cb)
  }

  /**
   * 修改用户自定义指定时间点截图模板。
   */
  async ModifySnapshotByTimeOffsetTemplate(
    req: ModifySnapshotByTimeOffsetTemplateRequest,
    cb?: (error: string, rep: ModifySnapshotByTimeOffsetTemplateResponse) => void
  ): Promise<ModifySnapshotByTimeOffsetTemplateResponse> {
    return this.request("ModifySnapshotByTimeOffsetTemplate", req, cb)
  }

  /**
   * 查询线性组装频道告警信息。
   */
  async DescribeStreamPackageLinearAssemblyChannelAlerts(
    req: DescribeStreamPackageLinearAssemblyChannelAlertsRequest,
    cb?: (error: string, rep: DescribeStreamPackageLinearAssemblyChannelAlertsResponse) => void
  ): Promise<DescribeStreamPackageLinearAssemblyChannelAlertsResponse> {
    return this.request("DescribeStreamPackageLinearAssemblyChannelAlerts", req, cb)
  }

  /**
   * 剧集项目查询
   */
  async QueryProject(
    req: QueryProjectRequest,
    cb?: (error: string, rep: QueryProjectResponse) => void
  ): Promise<QueryProjectResponse> {
    return this.request("QueryProject", req, cb)
  }

  /**
   * 该接口用于批量创建关键词样本，样本用于通过OCR、ASR技术，进行不适宜内容识别、内容识别等视频处理。
   */
  async CreateWordSamples(
    req: CreateWordSamplesRequest,
    cb?: (error: string, rep: CreateWordSamplesResponse) => void
  ): Promise<CreateWordSamplesResponse> {
    return this.request("CreateWordSamples", req, cb)
  }

  /**
     * 对 COS 中指定 Bucket 的目录下上传的媒体文件，设置处理规则，包括：
1. 视频转码（带水印）；
2. 视频转动图；
3. 对视频按指定时间点截图；
4. 对视频采样截图；
5. 对视频截图雪碧图；
6. 对视频转自适应码流；
7. 智能内容审核（鉴黄、敏感信息检测）；
8. 智能内容分析（标签、分类、封面、按帧标签）；
9. 智能内容识别（人脸、文本全文、文本关键词、语音全文、语音关键词）。

注意：创建工作流成功后是禁用状态，需要手动启用。
     */
  async CreateWorkflow(
    req: CreateWorkflowRequest,
    cb?: (error: string, rep: CreateWorkflowResponse) => void
  ): Promise<CreateWorkflowResponse> {
    return this.request("CreateWorkflow", req, cb)
  }

  /**
   * 查询媒体封装用户开通情况。
   */
  async DescribeStreamPackageActivateState(
    req?: DescribeStreamPackageActivateStateRequest,
    cb?: (error: string, rep: DescribeStreamPackageActivateStateResponse) => void
  ): Promise<DescribeStreamPackageActivateStateResponse> {
    return this.request("DescribeStreamPackageActivateState", req, cb)
  }

  /**
   * 异步语音合成接口，支持长文本转语音
   */
  async TextToSpeechAsync(
    req: TextToSpeechAsyncRequest,
    cb?: (error: string, rep: TextToSpeechAsyncResponse) => void
  ): Promise<TextToSpeechAsyncResponse> {
    return this.request("TextToSpeechAsync", req, cb)
  }

  /**
   * 创建图片处理模板
   */
  async CreateProcessImageTemplate(
    req: CreateProcessImageTemplateRequest,
    cb?: (error: string, rep: CreateProcessImageTemplateResponse) => void
  ): Promise<CreateProcessImageTemplateResponse> {
    return this.request("CreateProcessImageTemplate", req, cb)
  }

  /**
   * 查询转自适应码流模板，支持根据条件，分页查询。
   */
  async DescribeAdaptiveDynamicStreamingTemplates(
    req: DescribeAdaptiveDynamicStreamingTemplatesRequest,
    cb?: (error: string, rep: DescribeAdaptiveDynamicStreamingTemplatesResponse) => void
  ): Promise<DescribeAdaptiveDynamicStreamingTemplatesResponse> {
    return this.request("DescribeAdaptiveDynamicStreamingTemplates", req, cb)
  }

  /**
     * 对 COS 中指定 Bucket 的目录下上传的媒体文件，设置处理规则，包括：
1. 视频转码（带水印）；
2. 视频转动图；
3. 对视频按指定时间点截图；
4. 对视频采样截图；
5. 对视频截图雪碧图；
6. 对视频转自适应码流；
7. 智能内容审核（鉴黄、敏感信息检测）；
8. 智能内容分析（标签、分类、封面、按帧标签）；
9. 智能内容识别（人脸、文本全文、文本关键词、语音全文、语音关键词）。
10. 媒体质检（直播流格式诊断、音画内容检测（抖动、模糊、低光照、过曝光、黑边、白边、黑屏、白屏、花屏、噪点、马赛克、二维码等）、无参考打分）
11. 智能字幕（语音全文、语音热词、语音翻译）
12. 智能擦除（去水印、去字幕、隐私保护）；

注意：创建编排成功后是禁用状态，需要手动启用。
     */
  async CreateSchedule(
    req: CreateScheduleRequest,
    cb?: (error: string, rep: CreateScheduleResponse) => void
  ): Promise<CreateScheduleResponse> {
    return this.request("CreateSchedule", req, cb)
  }

  /**
     * 该接口返回查询时间范围内每天使用的媒体处理用量信息。
   1. 可以查询最近365天内的媒体处理统计数据。
   2. 查询时间跨度不超过90天。
     */
  async DescribeUsageData(
    req: DescribeUsageDataRequest,
    cb?: (error: string, rep: DescribeUsageDataResponse) => void
  ): Promise<DescribeUsageDataResponse> {
    return this.request("DescribeUsageData", req, cb)
  }

  /**
   * 调用该接口，查询AIGC生图片任务进度以及获取生成结果。
   */
  async DescribeAigcImageTask(
    req: DescribeAigcImageTaskRequest,
    cb?: (error: string, rep: DescribeAigcImageTaskResponse) => void
  ): Promise<DescribeAigcImageTaskResponse> {
    return this.request("DescribeAigcImageTask", req, cb)
  }

  /**
   * 查询雪碧图模板，支持根据条件，分页查询。
   */
  async DescribeImageSpriteTemplates(
    req: DescribeImageSpriteTemplatesRequest,
    cb?: (error: string, rep: DescribeImageSpriteTemplatesResponse) => void
  ): Promise<DescribeImageSpriteTemplatesResponse> {
    return this.request("DescribeImageSpriteTemplates", req, cb)
  }

  /**
   * 查询爆款复刻任务结果
   */
  async DescribeCloneViralTask(
    req: DescribeCloneViralTaskRequest,
    cb?: (error: string, rep: DescribeCloneViralTaskResponse) => void
  ): Promise<DescribeCloneViralTaskResponse> {
    return this.request("DescribeCloneViralTask", req, cb)
  }

  /**
   * 查询用户自定义水印模板，支持根据条件，分页查询。
   */
  async DescribeWatermarkTemplates(
    req: DescribeWatermarkTemplatesRequest,
    cb?: (error: string, rep: DescribeWatermarkTemplatesResponse) => void
  ): Promise<DescribeWatermarkTemplatesResponse> {
    return this.request("DescribeWatermarkTemplates", req, cb)
  }

  /**
   * 创建用户自定义水印模板，数量上限：1000。
   */
  async CreateWatermarkTemplate(
    req: CreateWatermarkTemplateRequest,
    cb?: (error: string, rep: CreateWatermarkTemplateResponse) => void
  ): Promise<CreateWatermarkTemplateResponse> {
    return this.request("CreateWatermarkTemplate", req, cb)
  }

  /**
   * 调用该接口，用于创建AI生音频任务。
   */
  async CreateAigcAudioTask(
    req: CreateAigcAudioTaskRequest,
    cb?: (error: string, rep: CreateAigcAudioTaskResponse) => void
  ): Promise<CreateAigcAudioTaskResponse> {
    return this.request("CreateAigcAudioTask", req, cb)
  }

  /**
   * 修改媒体传输的事件配置信息。
   */
  async ModifyStreamLinkEvent(
    req: ModifyStreamLinkEventRequest,
    cb?: (error: string, rep: ModifyStreamLinkEventResponse) => void
  ): Promise<ModifyStreamLinkEventResponse> {
    return this.request("ModifyStreamLinkEvent", req, cb)
  }

  /**
   * 根据内容识别模板唯一标识，获取内容识别模板详情列表。返回结果包含符合条件的所有用户自定义内容识别模板及系统预置视频内容识别模板
   */
  async DescribeAIRecognitionTemplates(
    req: DescribeAIRecognitionTemplatesRequest,
    cb?: (error: string, rep: DescribeAIRecognitionTemplatesResponse) => void
  ): Promise<DescribeAIRecognitionTemplatesResponse> {
    return this.request("DescribeAIRecognitionTemplates", req, cb)
  }

  /**
     * 从 CMQ 获取到消息后，从消息的 msgBody 字段中解析出 MPS 事件通知的内容。
该接口不用于发起网络调用，而是用来帮助生成各个语言平台的 SDK，您可以参考 SDK 中的解析函数，实现事件通知的解析。
     */
  async ParseNotification(
    req: ParseNotificationRequest,
    cb?: (error: string, rep: ParseNotificationResponse) => void
  ): Promise<ParseNotificationResponse> {
    return this.request("ParseNotification", req, cb)
  }

  /**
   * 调用该接口，用于查询Agent录制任务的进度以及获取生成结果。
   */
  async DescribeAgentWhiteModelTask(
    req: DescribeAgentWhiteModelTaskRequest,
    cb?: (error: string, rep: DescribeAgentWhiteModelTaskResponse) => void
  ): Promise<DescribeAgentWhiteModelTaskResponse> {
    return this.request("DescribeAgentWhiteModelTask", req, cb)
  }

  /**
   * 修改媒体包装Program信息。
   */
  async ModifyStreamPackageLinearAssemblyProgram(
    req: ModifyStreamPackageLinearAssemblyProgramRequest,
    cb?: (error: string, rep: ModifyStreamPackageLinearAssemblyProgramResponse) => void
  ): Promise<ModifyStreamPackageLinearAssemblyProgramResponse> {
    return this.request("ModifyStreamPackageLinearAssemblyProgram", req, cb)
  }

  /**
   * 开通SSAI
   */
  async ActivateSSAI(
    req?: ActivateSSAIRequest,
    cb?: (error: string, rep: ActivateSSAIResponse) => void
  ): Promise<ActivateSSAIResponse> {
    return this.request("ActivateSSAI", req, cb)
  }

  /**
   * 提取视频中的盲水印。
   */
  async WithdrawsWatermark(
    req: WithdrawsWatermarkRequest,
    cb?: (error: string, rep: WithdrawsWatermarkResponse) => void
  ): Promise<WithdrawsWatermarkResponse> {
    return this.request("WithdrawsWatermark", req, cb)
  }

  /**
   * 调用该接口，用于查询AIGC生视频任务的进度以及获取生成结果。
   */
  async DescribeAigcAudioTask(
    req: DescribeAigcAudioTaskRequest,
    cb?: (error: string, rep: DescribeAigcAudioTaskResponse) => void
  ): Promise<DescribeAigcAudioTaskResponse> {
    return this.request("DescribeAigcAudioTask", req, cb)
  }

  /**
   * 修改媒体包装Source信息。
   */
  async ModifyStreamPackageSource(
    req: ModifyStreamPackageSourceRequest,
    cb?: (error: string, rep: ModifyStreamPackageSourceResponse) => void
  ): Promise<ModifyStreamPackageSourceResponse> {
    return this.request("ModifyStreamPackageSource", req, cb)
  }

  /**
   * 查询异步语音合成任务结果
   */
  async DescribeTextToSpeechAsyncTask(
    req: DescribeTextToSpeechAsyncTaskRequest,
    cb?: (error: string, rep: DescribeTextToSpeechAsyncTaskResponse) => void
  ): Promise<DescribeTextToSpeechAsyncTaskResponse> {
    return this.request("DescribeTextToSpeechAsyncTask", req, cb)
  }

  /**
   * 更新音色信息
   */
  async UpdateVoice(
    req: UpdateVoiceRequest,
    cb?: (error: string, rep: UpdateVoiceResponse) => void
  ): Promise<UpdateVoiceResponse> {
    return this.request("UpdateVoice", req, cb)
  }

  /**
   * 查询媒体输入流的配置信息。
   */
  async DescribeStreamLinkFlow(
    req: DescribeStreamLinkFlowRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowResponse) => void
  ): Promise<DescribeStreamLinkFlowResponse> {
    return this.request("DescribeStreamLinkFlow", req, cb)
  }

  /**
     * 创建 AIGC 文档生成视频任务
（使用 DescribeAigcTaskStatus 接口进行任务查询）
     */
  async CreateDocToVideoTask(
    req: CreateDocToVideoTaskRequest,
    cb?: (error: string, rep: CreateDocToVideoTaskResponse) => void
  ): Promise<CreateDocToVideoTaskResponse> {
    return this.request("CreateDocToVideoTask", req, cb)
  }

  /**
   * 删除用户自定义智能擦除模板。
   */
  async DeleteSmartEraseTemplate(
    req: DeleteSmartEraseTemplateRequest,
    cb?: (error: string, rep: DeleteSmartEraseTemplateResponse) => void
  ): Promise<DeleteSmartEraseTemplateResponse> {
    return this.request("DeleteSmartEraseTemplate", req, cb)
  }

  /**
   * 修改转自适应码流模板
   */
  async ModifyAdaptiveDynamicStreamingTemplate(
    req: ModifyAdaptiveDynamicStreamingTemplateRequest,
    cb?: (error: string, rep: ModifyAdaptiveDynamicStreamingTemplateResponse) => void
  ): Promise<ModifyAdaptiveDynamicStreamingTemplateResponse> {
    return this.request("ModifyAdaptiveDynamicStreamingTemplate", req, cb)
  }

  /**
   * 删除线性组装Program。
   */
  async DeleteStreamPackageLinearAssemblyProgram(
    req: DeleteStreamPackageLinearAssemblyProgramRequest,
    cb?: (error: string, rep: DeleteStreamPackageLinearAssemblyProgramResponse) => void
  ): Promise<DeleteStreamPackageLinearAssemblyProgramResponse> {
    return this.request("DeleteStreamPackageLinearAssemblyProgram", req, cb)
  }

  /**
   * 根据字幕压制模板唯一标识，获取字幕压制模板详情列表。返回结果包含符合条件的所有用户自定义字幕压制模板及系统预置字幕压制模板
   */
  async DescribeSubtitleEmbedTemplates(
    req: DescribeSubtitleEmbedTemplatesRequest,
    cb?: (error: string, rep: DescribeSubtitleEmbedTemplatesResponse) => void
  ): Promise<DescribeSubtitleEmbedTemplatesResponse> {
    return this.request("DescribeSubtitleEmbedTemplates", req, cb)
  }

  /**
   * 删除广告插入配置。
   */
  async DeleteStreamPackageSSAIChannel(
    req: DeleteStreamPackageSSAIChannelRequest,
    cb?: (error: string, rep: DeleteStreamPackageSSAIChannelResponse) => void
  ): Promise<DeleteStreamPackageSSAIChannelResponse> {
    return this.request("DeleteStreamPackageSSAIChannel", req, cb)
  }

  /**
   * 删除用户自定义指定时间点截图模板。
   */
  async DeleteSnapshotByTimeOffsetTemplate(
    req: DeleteSnapshotByTimeOffsetTemplateRequest,
    cb?: (error: string, rep: DeleteSnapshotByTimeOffsetTemplateResponse) => void
  ): Promise<DeleteSnapshotByTimeOffsetTemplateResponse> {
    return this.request("DeleteSnapshotByTimeOffsetTemplate", req, cb)
  }

  /**
   * 按 TaskId 查询多模态理解任务结果
   */
  async DescribeModelChatTask(
    req: DescribeModelChatTaskRequest,
    cb?: (error: string, rep: DescribeModelChatTaskResponse) => void
  ): Promise<DescribeModelChatTaskResponse> {
    return this.request("DescribeModelChatTask", req, cb)
  }

  /**
   * 启用自动化触发编排任务。
   */
  async EnableSchedule(
    req: EnableScheduleRequest,
    cb?: (error: string, rep: EnableScheduleResponse) => void
  ): Promise<EnableScheduleResponse> {
    return this.request("EnableSchedule", req, cb)
  }

  /**
   * 查询转动图模板列表，支持根据条件，分页查询。
   */
  async DescribeAnimatedGraphicsTemplates(
    req: DescribeAnimatedGraphicsTemplatesRequest,
    cb?: (error: string, rep: DescribeAnimatedGraphicsTemplatesResponse) => void
  ): Promise<DescribeAnimatedGraphicsTemplatesResponse> {
    return this.request("DescribeAnimatedGraphicsTemplates", req, cb)
  }

  /**
     * 对直播流媒体发起处理任务，功能包括：

* 智能内容审核（画面鉴黄、敏感信息检测、声音鉴黄）；
* 智能内容识别（人脸、文本全文、文本关键词、语音全文、语音关键词、语音实时翻译、物体识别、游戏打点）。
* 智能内容分析（拆条，集锦）。
* 质检（直播流格式诊断、音画内容检测（抖动、模糊、低光照、过曝光、黑边、白边、黑屏、白屏、花屏、噪点、马赛克、二维码等）、无参考打分）。
* 录制

直播流处理事件通知支持HTTP回调，也支持实时写入用户指定的消息队列 CMQ 中，用户从消息队列 CMQ 中获取事件通知结果，同时处理过程中存在输出文件的，会写入用户指定的输出文件的目标存储中。
     */
  async ProcessLiveStream(
    req: ProcessLiveStreamRequest,
    cb?: (error: string, rep: ProcessLiveStreamResponse) => void
  ): Promise<ProcessLiveStreamResponse> {
    return this.request("ProcessLiveStream", req, cb)
  }

  /**
   * 删除直播录制模板
   */
  async DeleteLiveRecordTemplate(
    req: DeleteLiveRecordTemplateRequest,
    cb?: (error: string, rep: DeleteLiveRecordTemplateResponse) => void
  ): Promise<DeleteLiveRecordTemplateResponse> {
    return this.request("DeleteLiveRecordTemplate", req, cb)
  }

  /**
   * 剧集项目删除接口
   */
  async DeleteProject(
    req: DeleteProjectRequest,
    cb?: (error: string, rep: DeleteProjectResponse) => void
  ): Promise<DeleteProjectResponse> {
    return this.request("DeleteProject", req, cb)
  }

  /**
   * 删除用户自定义采样截图模板。
   */
  async DeleteSampleSnapshotTemplate(
    req: DeleteSampleSnapshotTemplateRequest,
    cb?: (error: string, rep: DeleteSampleSnapshotTemplateResponse) => void
  ): Promise<DeleteSampleSnapshotTemplateResponse> {
    return this.request("DeleteSampleSnapshotTemplate", req, cb)
  }

  /**
   * 修改媒体包装Source信息。
   */
  async ModifyStreamPackageLinearAssemblyChannel(
    req: ModifyStreamPackageLinearAssemblyChannelRequest,
    cb?: (error: string, rep: ModifyStreamPackageLinearAssemblyChannelResponse) => void
  ): Promise<ModifyStreamPackageLinearAssemblyChannelResponse> {
    return this.request("ModifyStreamPackageLinearAssemblyChannel", req, cb)
  }

  /**
   * 文本翻译，使用 翻译字幕（附加语种）计费项，按1100字符（按照 Unicode 码点数 统计，hello 算5个字符，你好 算2个字符）/分钟折算到时长计费
   */
  async TextTranslation(
    req: TextTranslationRequest,
    cb?: (error: string, rep: TextTranslationResponse) => void
  ): Promise<TextTranslationResponse> {
    return this.request("TextTranslation", req, cb)
  }

  /**
   * 创建媒体封装用户。
   */
  async ActivateStreamPackage(
    req?: ActivateStreamPackageRequest,
    cb?: (error: string, rep: ActivateStreamPackageResponse) => void
  ): Promise<ActivateStreamPackageResponse> {
    return this.request("ActivateStreamPackage", req, cb)
  }

  /**
   * 查询混元 3D 任务结果。传入 SubmitHunyuan3DTask 返回的 TaskId 轮询任务状态：WAIT（排队或等待）、RUN（执行中）、DONE（成功，ResultFile3Ds 有值）、FAIL（失败，ErrorCode / ErrorMessage 有值）。任务执行失败走平铺 ErrorCode / ErrorMessage；接口调用本身的错误（如 TaskId 不存在）走 Response.Error 错误信封。
   */
  async QueryHunyuan3DTask(
    req: QueryHunyuan3DTaskRequest,
    cb?: (error: string, rep: QueryHunyuan3DTaskResponse) => void
  ): Promise<QueryHunyuan3DTaskResponse> {
    return this.request("QueryHunyuan3DTask", req, cb)
  }

  /**
   * 查询媒体传输流的媒体质量数据。
   */
  async DescribeStreamLinkFlowMediaStatistics(
    req: DescribeStreamLinkFlowMediaStatisticsRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowMediaStatisticsResponse) => void
  ): Promise<DescribeStreamLinkFlowMediaStatisticsResponse> {
    return this.request("DescribeStreamLinkFlowMediaStatistics", req, cb)
  }

  /**
   * 智能字幕新建热词库接口
   */
  async CreateAsrHotwords(
    req: CreateAsrHotwordsRequest,
    cb?: (error: string, rep: CreateAsrHotwordsResponse) => void
  ): Promise<CreateAsrHotwordsResponse> {
    return this.request("CreateAsrHotwords", req, cb)
  }

  /**
   * 批量删除线性组装Program。
   */
  async DeleteStreamPackageLinearAssemblyPrograms(
    req: DeleteStreamPackageLinearAssemblyProgramsRequest,
    cb?: (error: string, rep: DeleteStreamPackageLinearAssemblyProgramsResponse) => void
  ): Promise<DeleteStreamPackageLinearAssemblyProgramsResponse> {
    return this.request("DeleteStreamPackageLinearAssemblyPrograms", req, cb)
  }

  /**
   * 创建媒体传输的事件Event。
   */
  async CreateStreamLinkEvent(
    req: CreateStreamLinkEventRequest,
    cb?: (error: string, rep: CreateStreamLinkEventResponse) => void
  ): Promise<CreateStreamLinkEventResponse> {
    return this.request("CreateStreamLinkEvent", req, cb)
  }

  /**
   * 该接口用于创建素材样本，用于通过五官定位等技术，进行内容识别、内容不适宜等视频处理。
   */
  async CreatePersonSample(
    req: CreatePersonSampleRequest,
    cb?: (error: string, rep: CreatePersonSampleResponse) => void
  ): Promise<CreatePersonSampleResponse> {
    return this.request("CreatePersonSample", req, cb)
  }

  /**
   * 查询SourceLocation信息列表。
   */
  async DescribeStreamPackageSourceLocations(
    req: DescribeStreamPackageSourceLocationsRequest,
    cb?: (error: string, rep: DescribeStreamPackageSourceLocationsResponse) => void
  ): Promise<DescribeStreamPackageSourceLocationsResponse> {
    return this.request("DescribeStreamPackageSourceLocations", req, cb)
  }

  /**
   * 查询用户自定义媒体质检模板，支持根据条件，分页查询。
   */
  async DescribeQualityControlTemplates(
    req: DescribeQualityControlTemplatesRequest,
    cb?: (error: string, rep: DescribeQualityControlTemplatesResponse) => void
  ): Promise<DescribeQualityControlTemplatesResponse> {
    return this.request("DescribeQualityControlTemplates", req, cb)
  }

  /**
   * 创建安全组，数量限制5个。
   */
  async CreateStreamLinkSecurityGroup(
    req: CreateStreamLinkSecurityGroupRequest,
    cb?: (error: string, rep: CreateStreamLinkSecurityGroupResponse) => void
  ): Promise<CreateStreamLinkSecurityGroupResponse> {
    return this.request("CreateStreamLinkSecurityGroup", req, cb)
  }

  /**
   * 同步接口，返回克隆音色ID或合成音频结果。克隆/设计音色数量上限默认100
   */
  async SyncDubbing(
    req: SyncDubbingRequest,
    cb?: (error: string, rep: SyncDubbingResponse) => void
  ): Promise<SyncDubbingResponse> {
    return this.request("SyncDubbing", req, cb)
  }

  /**
   * 禁用自动化触发编排任务。
   */
  async DisableSchedule(
    req: DisableScheduleRequest,
    cb?: (error: string, rep: DisableScheduleResponse) => void
  ): Promise<DisableScheduleResponse> {
    return this.request("DisableSchedule", req, cb)
  }

  /**
   * 创建媒体传输的输入配置。
   */
  async CreateStreamLinkInput(
    req: CreateStreamLinkInputRequest,
    cb?: (error: string, rep: CreateStreamLinkInputResponse) => void
  ): Promise<CreateStreamLinkInputResponse> {
    return this.request("CreateStreamLinkInput", req, cb)
  }

  /**
   * 查询图片处理模板列表。
   */
  async DescribeProcessImageTemplates(
    req: DescribeProcessImageTemplatesRequest,
    cb?: (error: string, rep: DescribeProcessImageTemplatesResponse) => void
  ): Promise<DescribeProcessImageTemplatesResponse> {
    return this.request("DescribeProcessImageTemplates", req, cb)
  }

  /**
   * 批量解绑安全组下面关联的输入输出。
   */
  async DisassociateSecurityGroup(
    req: DisassociateSecurityGroupRequest,
    cb?: (error: string, rep: DisassociateSecurityGroupResponse) => void
  ): Promise<DisassociateSecurityGroupResponse> {
    return this.request("DisassociateSecurityGroup", req, cb)
  }

  /**
   * 创建自定义智能擦除模板
   */
  async CreateSmartEraseTemplate(
    req: CreateSmartEraseTemplateRequest,
    cb?: (error: string, rep: CreateSmartEraseTemplateResponse) => void
  ): Promise<CreateSmartEraseTemplateResponse> {
    return this.request("CreateSmartEraseTemplate", req, cb)
  }

  /**
   * 修改用户自定义内容审核模板。
   */
  async ModifyContentReviewTemplate(
    req: ModifyContentReviewTemplateRequest,
    cb?: (error: string, rep: ModifyContentReviewTemplateResponse) => void
  ): Promise<ModifyContentReviewTemplateResponse> {
    return this.request("ModifyContentReviewTemplate", req, cb)
  }

  /**
   * 创建用户自定义内容识别模板，数量上限：50。
   */
  async CreateAIRecognitionTemplate(
    req: CreateAIRecognitionTemplateRequest,
    cb?: (error: string, rep: CreateAIRecognitionTemplateResponse) => void
  ): Promise<CreateAIRecognitionTemplateResponse> {
    return this.request("CreateAIRecognitionTemplate", req, cb)
  }

  /**
   * 批量停止媒体传输流。
   */
  async BatchStopStreamLinkFlow(
    req: BatchStopStreamLinkFlowRequest,
    cb?: (error: string, rep: BatchStopStreamLinkFlowResponse) => void
  ): Promise<BatchStopStreamLinkFlowResponse> {
    return this.request("BatchStopStreamLinkFlow", req, cb)
  }

  /**
   * 查询AIGC任务列表详细信息
   */
  async DescribeAigcTaskList(
    req: DescribeAigcTaskListRequest,
    cb?: (error: string, rep: DescribeAigcTaskListResponse) => void
  ): Promise<DescribeAigcTaskListResponse> {
    return this.request("DescribeAigcTaskList", req, cb)
  }

  /**
   * 删除编排
   */
  async DeleteSchedule(
    req: DeleteScheduleRequest,
    cb?: (error: string, rep: DeleteScheduleResponse) => void
  ): Promise<DeleteScheduleResponse> {
    return this.request("DeleteSchedule", req, cb)
  }

  /**
   * 删除媒体传输的事件配置。
   */
  async DeleteStreamLinkEvent(
    req: DeleteStreamLinkEventRequest,
    cb?: (error: string, rep: DeleteStreamLinkEventResponse) => void
  ): Promise<DeleteStreamLinkEventResponse> {
    return this.request("DeleteStreamLinkEvent", req, cb)
  }

  /**
   * 批量删除同一Channel下的ID
   */
  async DeleteStreamPackageLinearAssemblyProgramsByChannel(
    req: DeleteStreamPackageLinearAssemblyProgramsByChannelRequest,
    cb?: (error: string, rep: DeleteStreamPackageLinearAssemblyProgramsByChannelResponse) => void
  ): Promise<DeleteStreamPackageLinearAssemblyProgramsByChannelResponse> {
    return this.request("DeleteStreamPackageLinearAssemblyProgramsByChannel", req, cb)
  }

  /**
   * 查询媒体传输流的日志信息。
   */
  async DescribeStreamLinkFlowLogs(
    req: DescribeStreamLinkFlowLogsRequest,
    cb?: (error: string, rep: DescribeStreamLinkFlowLogsResponse) => void
  ): Promise<DescribeStreamLinkFlowLogsResponse> {
    return this.request("DescribeStreamLinkFlowLogs", req, cb)
  }

  /**
   * 查询用户开通mps信息，是否开通/授权。
   */
  async DescribeMDPMPSUserInfo(
    req?: DescribeMDPMPSUserInfoRequest,
    cb?: (error: string, rep: DescribeMDPMPSUserInfoResponse) => void
  ): Promise<DescribeMDPMPSUserInfoResponse> {
    return this.request("DescribeMDPMPSUserInfo", req, cb)
  }

  /**
   * 查询广告插入配置。
   */
  async DescribeStreamPackageSSAIChannel(
    req: DescribeStreamPackageSSAIChannelRequest,
    cb?: (error: string, rep: DescribeStreamPackageSSAIChannelResponse) => void
  ): Promise<DescribeStreamPackageSSAIChannelResponse> {
    return this.request("DescribeStreamPackageSSAIChannel", req, cb)
  }

  /**
   * 删除雪碧图模板。
   */
  async DeleteImageSpriteTemplate(
    req: DeleteImageSpriteTemplateRequest,
    cb?: (error: string, rep: DeleteImageSpriteTemplateResponse) => void
  ): Promise<DeleteImageSpriteTemplateResponse> {
    return this.request("DeleteImageSpriteTemplate", req, cb)
  }
}
