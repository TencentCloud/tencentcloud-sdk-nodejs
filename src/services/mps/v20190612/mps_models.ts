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

/**
 * 智能横转竖任务输入类型
 */
export interface AiAnalysisTaskHorizontalToVerticalInput {
  /**
   * <p>视频智能横转竖模板 ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 音视频增强配置
 */
export interface EnhanceConfig {
  /**
   * 视频增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoEnhance?: VideoEnhanceConfig
  /**
   * 音频增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioEnhance?: AudioEnhanceConfig
}

/**
 * ModifySampleSnapshotTemplate返回参数结构体
 */
export interface ModifySampleSnapshotTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 容器格式诊断结果
 */
export interface ContainerDiagnoseResultItem {
  /**
   * 诊断出的异常类别，取值范围：
DecodeParamException：解码参数异常
TimeStampException：时间戳异常
FrameException： 帧率异常
StreamStatusException：流状态异常
StreamInfo：流信息异常
StreamAbnormalCharacteristics：流特征异常
DecodeException：解码异常
HLSRequirements：HLS 格式异常
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * 诊断出的具体异常类型，取值如下：

VideoResolutionChanged：视频分辨率变化
AudioSampleRateChanged：音频采样率变化
AudioChannelsChanged：音频通道数变化
ParameterSetsChanged：流参数集信息发生变化
DarOrSarInvalid：视频的宽高比异常
TimestampFallback：DTS时间戳回退
DtsJitter：DTS抖动过大
PtsJitter：PTS抖动过大
AACDurationDeviation：AAC帧时间戳间隔不合理
AudioDroppingFrames：音频丢帧
VideoDroppingFrames：视频丢帧
AVTimestampInterleave：音视频交织不合理
PtsLessThanDts：媒体流的 pts 小于 dts
ReceiveFpsJitter：网络接收帧率抖动过大
ReceiveFpsTooSmall：网络接收视频帧率过小
FpsJitter：通过PTS计算得到的流帧率抖动过大
StreamOpenFailed：流打开失败
StreamEnd：流结束
StreamParseFailed：流解析失败
VideoFirstFrameNotIdr：首帧不是IDR帧
StreamNALUError：NALU起始码错误
TsStreamNoAud：mpegts的H26x流缺失 AUD NALU
AudioStreamLack：无音频流
VideoStreamLack：无视频流
LackAudioRecover：缺失音频流恢复
LackVideoRecover：缺失视频流恢复
VideoBitrateOutofRange：视频流码率(kbps)超出范围
AudioBitrateOutofRange：音频流码率(kbps)超出范围
VideoDecodeFailed：视频解码错误
AudioDecodeFailed：音频解码错误
AudioOutOfPhase：双通道音频相位相反
VideoDuplicatedFrame：视频流中存在重复帧
AudioDuplicatedFrame：音频流中存在重复帧
VideoRotation：视频画面旋转
TsMultiPrograms：MPEG2-TS流有多个program
Mp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求
HLSBadM3u8Format：无效的m3u8文件
HLSInvalidMasterM3u8：无效的main m3u8文件
HLSInvalidMediaM3u8：无效的media m3u8文件
HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数
HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数
HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITY
HLSMediaSegmentsStreamNumChange：切片的流数目发生变化
HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITY
HLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITY
TimecodeTrackExist：MP4存在tmcd轨道
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 诊断出的异常级别，取值范围：
Fatal：影响后续播放和解析，
Error： 可能会影响播放，
Warning： 可能会有潜在风险，但不一定会影响播放，
Notice：比较重要的流信息，
Info：一般性的流信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SeverityLevel?: string
  /**
   * 警告出现的时间点，形式如 “2022-12-25T13:14:16Z”
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateTimeSet?: Array<string>
  /**
   * 时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimestampSet?: Array<number>
}

/**
 * 安全组解绑输入/输出请求信息。
 */
export interface UnattachSecurityGroupInOutInfo {
  /**
   * 该安全组关联的FlowId。
   */
  FlowId: string
  /**
   * 要解绑的输入/输出ID。
   */
  InOutId: string
  /**
   * 输入/输出类型，可选值：
Input：输入
Output：输出。
   */
  InOutType: string
  /**
   * Flow所在的Region，和input共用。
   */
  FlowRegion: string
}

/**
 * ModifyWatermarkTemplate请求参数结构体
 */
export interface ModifyWatermarkTemplateRequest {
  /**
   * 水印模板唯一标识。
   */
  Definition: number
  /**
   * 水印模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 原点位置，可选值：
<li>TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；</li>
<li>TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；</li>
<li>BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；</li>
<li>BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。</li>
   */
  CoordinateOrigin?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。</li>
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。</li>
   */
  YPos?: string
  /**
   * 图片水印模板，该字段仅对图片水印模板有效。
   */
  ImageTemplate?: ImageWatermarkInputForUpdate
  /**
   * 文字水印模板，该字段仅对文字水印模板有效。
   */
  TextTemplate?: TextWatermarkTemplateInputForUpdate
  /**
   * SVG水印模板，当 Type 为 svg，该字段必填。当 Type 为 image 或 text，该字段无效。
   */
  SvgTemplate?: SvgWatermarkInputForUpdate
}

/**
 * CreateStreamPackageSSAIChannel请求参数结构体
 */
export interface CreateStreamPackageSSAIChannelRequest {
  /**
   * 广告插入配置名称，全局唯一，不能与其他频道重复。
   */
  Name: string
  /**
   * 源流地址前缀
   */
  ContentSource: string
  /**
   * 广告插入配置
   */
  SSAIInfo: SSAIConf
}

/**
 * 查询输入的RTP配置信息。
 */
export interface DescribeInputRTPSettings {
  /**
   * <p>是否FEC。</p>
   */
  FEC: string
  /**
   * <p>空闲超时时间。</p>
   */
  IdleTimeout: number
}

/**
 * DescribeAigcAudioTask请求参数结构体
 */
export interface DescribeAigcAudioTaskRequest {
  /**
   * <p>创建AIGC生视频任务时，返回的任务ID。</p>
   */
  TaskId: string
}

/**
 * 语音全文识别片段。
 */
export interface AiRecognitionTaskAsrFullTextSegmentItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>识别文本。</p>
   */
  Text?: string
  /**
   * <p>字词时间戳信息。</p>
   */
  Wordlist?: Array<WordResult>
}

/**
 * DeleteStreamLinkFlow请求参数结构体
 */
export interface DeleteStreamLinkFlowRequest {
  /**
   * 传输流Id。
   */
  FlowId: string
}

/**
 * 插帧帧率配置
 */
export interface FrameRateConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 帧率，取值范围：[0, 100]，单位：Hz。
默认值 0。
注意：对于转码，该参数会覆盖 VideoTemplate 内部的 Fps。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Fps?: number
}

/**
 * ExtractBlindWatermark请求参数结构体
 */
export interface ExtractBlindWatermarkRequest {
  /**
   * <p>数字水印类型，可选值：</p><li>blind-basic：基础版权数字水印；</li><li>blind-abseq：ab序列版权数字水印；</li><li>blind-vega：vega数字水印；</li>
   */
  Type: string
  /**
   * <p>媒体处理的文件输入信息。</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>提取数字水印任务配置</p>
   */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
}

/**
 * CreateAiDramaTask请求参数结构体
 */
export interface CreateAiDramaTaskRequest {
  /**
   * <p>ai漫剧输入</p>
   */
  Input: AiDramaInput
  /**
   * <p>用户cos信息</p>
   */
  CosInfo?: VideoDramaCosInfo
}

/**
 * 视频（音频）理解结果
 */
export interface AiAnalysisTaskVideoComprehensionResult {
  /**
   * 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败
   */
  ErrCode?: number
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 视频（音频）理解输入
   */
  Input?: AiAnalysisTaskVideoComprehensionInput
  /**
   * 视频（音频）理解输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskVideoComprehensionOutput
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表
   */
  ErrCodeExt?: string
  /**
   * 任务进度
   */
  Progress?: number
  /**
   * 任务开始执行的时间，采用 ISO 日期格式。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕时间，采用 ISO 日期格式。
   */
  FinishTime?: string
}

/**
 * DeleteStreamLinkSecurityGroup返回参数结构体
 */
export interface DeleteStreamLinkSecurityGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamPackageLinearAssemblyProgramsByChannel请求参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramsByChannelRequest {
  /**
   * <p>频道的ID</p>
   */
  ChannelID: string
  /**
   * <p>需要删除的Id数组</p>
   */
  IDs: Array<string>
}

/**
 * Metadata。
 */
export interface Metadata {
  /**
   * Key。
   */
  Key?: string
  /**
   * Value。
   */
  Value?: string
}

/**
 * 智能分类任务输入类型
 */
export interface AiAnalysisTaskClassificationInput {
  /**
   * <p>视频智能分类模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * SVG水印模板输入参数
 */
export interface SvgWatermarkInput {
  /**
   * 水印的宽度，支持 px，%，W%，H%，S%，L% 六种格式：
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素；当填 0px 且
 Height 不为 0px 时，表示水印的宽度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的宽度取原始 SVG 图像的宽度；</li>
<li>当字符串以 W% 结尾，表示水印 Width 为视频宽度的百分比大小，如 10W% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 H% 结尾，表示水印 Width 为视频高度的百分比大小，如 10H% 表示 Width 为视频高度的 10%；</li>
<li>当字符串以 S% 结尾，表示水印 Width 为视频短边的百分比大小，如 10S% 表示 Width 为视频短边的 10%；</li>
<li>当字符串以 L% 结尾，表示水印 Width 为视频长边的百分比大小，如 10L% 表示 Width 为视频长边的 10%；</li>
<li>当字符串以 % 结尾时，含义同 W%。</li>
默认值为 10W%。
   */
  Width?: string
  /**
   * 水印的高度，支持 px，W%，H%，S%，L% 六种格式：
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；当填 0px 且
 Width 不为 0px 时，表示水印的高度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的高度取原始 SVG 图像的高度；</li>
<li>当字符串以 W% 结尾，表示水印 Height 为视频宽度的百分比大小，如 10W% 表示 Height 为视频宽度的 10%；</li>
<li>当字符串以 H% 结尾，表示水印 Height 为视频高度的百分比大小，如 10H% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 S% 结尾，表示水印 Height 为视频短边的百分比大小，如 10S% 表示 Height 为视频短边的 10%；</li>
<li>当字符串以 L% 结尾，表示水印 Height 为视频长边的百分比大小，如 10L% 表示 Height 为视频长边的 10%；</li>
<li>当字符串以 % 结尾时，含义同 H%。</li>
默认值为 0px。
   */
  Height?: string
}

/**
 * Alias-value配置信息。
 */
export interface AliasValueConf {
  /**
   * Alias。
   */
  Alias?: string
  /**
   * Value。
   */
  Value?: string
}

/**
 * CreateTranscodeTemplate请求参数结构体
 */
export interface CreateTranscodeTemplateRequest {
  /**
   * <p>封装格式，可选值：mp4、flv、hls、ts、webm、mkv、mxf、mov、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。</p>
   */
  Container: string
  /**
   * <p>转码模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>是否去除视频数据，可选值：</p><li>0：保留</li><li>1：去除</li>默认值：0。
   */
  RemoveVideo?: number
  /**
   * <p>是否去除音频数据，可选值：</p><li>0：保留</li><li>1：去除</li>默认值：0。
   */
  RemoveAudio?: number
  /**
   * <p>视频流配置参数，当 RemoveVideo 为 0，该字段必填。</p>
   */
  VideoTemplate?: VideoTemplateInfo
  /**
   * <p>音频流配置参数，当 RemoveAudio 为 0，该字段必填。</p>
   */
  AudioTemplate?: AudioTemplateInfo
  /**
   * <p>极速高清转码参数。</p>
   */
  TEHDConfig?: TEHDConfig
  /**
   * <p>音视频增强配置。</p>
   */
  EnhanceConfig?: EnhanceConfig
  /**
   * <p>扩展参数，序列化的 json 字符串。</p>
   */
  StdExtInfo?: string
}

/**
 * 模型回复消息体。
 */
export interface ModelChatResponseMessage {
  /**
   * <p>角色标识</p><p>枚举值：</p><ul><li>assistant： 模型消息</li><li>user： 用户消息</li><li>system： 系统消息</li></ul>
   */
  Role?: string
  /**
   * <p>模型生成的识别文本</p>
   */
  Content?: string
}

/**
 * 传输流媒体的视频数据。
 */
export interface FlowMediaVideo {
  /**
   * 帧率。
   */
  Fps: number
  /**
   * 码率，单位是bps。
   */
  Rate: number
  /**
   * 视频Pid。
   */
  Pid: number
  /**
   * 标志同一次推流。
   */
  SessionId: string
}

/**
 * 直播流媒体质检结果
 */
export interface LiveStreamAiQualityControlResultInfo {
  /**
   * 内容质检结果列表。
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  QualityControlResults?: Array<QualityControlResult>
  /**
   * 格式诊断结果列表。
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  DiagnoseResults?: Array<DiagnoseResult>
  /**
   * 内容质检结果列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityControlResultSet?: Array<QualityControlResult>
  /**
   * 格式诊断结果列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiagnoseResultSet?: Array<DiagnoseResult>
}

/**
 * 创建媒体传输流的输出的SRT配置。
 */
export interface CreateOutputSRTSettings {
  /**
   * 转推的目标地址，当Mode为CALLER时必填，且只能填1组。
   */
  Destinations: Array<CreateOutputSRTSettingsDestinations>
  /**
   * 转推SRT的流Id，可选大小写字母、数字和特殊字符（.#!:&,=_-），长度为0~512。
   */
  StreamId?: string
  /**
   * 转推SRT的延迟，默认120，单位ms，范围为[0, 3000]。此参数同时设置了发送方和接收方的延迟（recvlatency和peerlatency）为相同的值。建议配置为至少3倍RTT，以确保在网络拥塞时能够有效处理数据包的重传和确认
   */
  Latency?: number
  /**
   * 转推SRT的接收延迟，默认120，单位ms，范围为[0, 3000]。 此参数表示接收方用于缓存数据包的时间长度
   */
  RecvLatency?: number
  /**
   * 转推SRT的对端延迟，默认120，单位ms，范围为[0, 3000]。 此参数由发送方设置，用于告知接收方其期望的延迟缓冲时间
   */
  PeerLatency?: number
  /**
   * 转推SRT的对端空闲超时时间，默认5000，单位ms，范围为[1000, 10000]。 如果连接在设定的超时时间内没有活动，将会被关闭
   */
  PeerIdleTimeout?: number
  /**
   * 转推SRT的加密密钥，默认为空，表示不加密。只可填ascii码值，长度为[10, 79]。
   */
  Passphrase?: string
  /**
   * 转推SRT的密钥长度，默认为0，可选[0|16|24|32]。
   */
  PbKeyLen?: number
  /**
   * SRT模式，可选[LISTENER|CALLER]，默认为CALLER。
   */
  Mode?: string
  /**
   * SRT FEC 设置
   */
  FEC?: SRTFECFullOptions
}

/**
 * 智能精彩片段信息
 */
export interface MediaAiAnalysisHighlightItem {
  /**
   * 智能精彩集锦地址。
   */
  HighlightPath?: string
  /**
   * 智能精彩集锦封面地址。
   */
  CovImgPath?: string
  /**
   * 智能精彩集锦的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
  /**
   * 智能精彩集锦持续时间。
   */
  Duration?: number
  /**
   * 智能精彩集锦子片段列表。
   */
  SegmentSet?: Array<HighlightSegmentItem>
  /**
   * 智能精彩集锦地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HighlightUrl?: string
  /**
   * 智能精彩集锦封面地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CovImgUrl?: string
}

/**
 * DeleteLiveRecordTemplate请求参数结构体
 */
export interface DeleteLiveRecordTemplateRequest {
  /**
   * 录制模板唯一标识。
   */
  Definition: number
}

/**
 * DescribeAnimatedGraphicsTemplates请求参数结构体
 */
export interface DescribeAnimatedGraphicsTemplatesRequest {
  /**
   * 转动图模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 转动图模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * DescribeStreamLinkSecurityGroups返回参数结构体
 */
export interface DescribeStreamLinkSecurityGroupsResponse {
  /**
   * 安全组信息列表。
   */
  Infos?: Array<SecurityGroupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Asr 文字鉴任违禁务结果类型
 */
export interface AiReviewTaskProhibitedAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Asr 文字鉴违禁任务输入。
   */
  Input?: AiReviewProhibitedAsrTaskInput
  /**
   * 内容审核 Asr 文字鉴违禁任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewProhibitedAsrTaskOutput
}

/**
 * 转自适应码流模板详情
 */
export interface AdaptiveDynamicStreamingTemplate {
  /**
   * <p>转自适应码流模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>模板类型，取值范围：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>转自适应码流模板名称。</p>
   */
  Name?: string
  /**
   * <p>转自适应码流模板描述信息。</p>
   */
  Comment?: string
  /**
   * <p>转自适应码流格式，取值范围：</p><li>HLS，</li><li>MPEG-DASH。</li>
   */
  Format?: string
  /**
   * <p>转自适应码流输入流参数信息，最多输入10路流。</p>
   */
  StreamInfos?: Array<AdaptiveStreamTemplate>
  /**
   * <p>是否禁止视频低码率转高码率，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  DisableHigherVideoBitrate?: number
  /**
   * <p>是否禁止视频分辨率转高分辨率，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  DisableHigherVideoResolution?: number
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>是否为纯音频，0表示视频，1表示纯音频</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PureAudio?: number
  /**
   * <p>分片类型，可选值：</p><li>ts-segment：HLS+TS 切片</li><li>ts-byterange：HLS+TS byte range</li><li>mp4-segment：HLS+MP4 切片</li><li>mp4-byterange：HLS/DASH+MP4 byte range</li><li>ts-packed-audio：TS+Packed Audio</li><li>mp4-packed-audio：MP4+Packed Audio</li>DASH格式下SegmentType只能为mp4-byterange<p>默认值：ts-segment<br>注：自适应码流的hls分片格式以此字段为准</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentType?: string
}

/**
 * 对视频截雪碧图任务结果类型
 */
export interface MediaProcessTaskImageSpriteResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 对视频截雪碧图任务的输入。
   */
  Input?: ImageSpriteTaskInput
  /**
   * 对视频截雪碧图任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaImageSpriteItem
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * 自定义描述变量
 */
export interface CustomVariable {
  /**
   * <p>用户自定义变量类型。</p><p>参数格式：PascalCase格式。</p><p>不能为UserPrompt。默认平台模板未适配自定义内容，如需适配需提交工单。</p>
   */
  Type?: string
  /**
   * <p>自定义变量描述。</p>
   */
  Description?: string
}

/**
 * AI解说二创结果信息
 */
export interface AiAnalysisTaskReelOutput {
  /**
   * <p>解说视频路径。</p>
   */
  VideoPath?: string
  /**
   * <p>解说视频FileId。</p>
   */
  VideoFileId?: string
  /**
   * <p>解说视频路径列表。</p><p><strong>注意</strong>：</p><ol><li>当返回一个文件时，<code>VideoPath</code>返回一个文件路径，<code>VideoPaths</code>也会填充同样路径的一个元素。</li><li>当返回多个文件时，<code>VideoPath</code>返回为空字符串，<code>VideoPaths</code>返回多文件路径列表。</li></ol>
   */
  VideoPaths?: Array<string>
  /**
   * <p>解说视频FileId列表。</p><p><strong>注意</strong>：</p><ol><li>当返回一个文件时，<code>VideoFileId</code>返回一个文件FileId，<code>VideoFileIds</code>也会填充同样FileId的一个元素。</li><li>当返回多个文件时，<code>VideoFileId</code>返回为空字符串，<code>VideoFileIds</code>返回多文件FileId列表。</li></ol>
   */
  VideoFileIds?: Array<string>
  /**
   * <p>脚本文件路径</p>
   */
  ScriptPath?: string
  /**
   * <p>脚本文件FileId。</p>
   */
  ScriptFileId?: string
  /**
   * <p>多个脚本文件路径</p>
   */
  ScriptPaths?: Array<string>
  /**
   * <p>解说视频存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>输出视频字幕文件</p>
   */
  OutputSubtitlePath?: string
  /**
   * <p>多个输出视频字幕文件，与输出的VideoPaths对应</p>
   */
  OutputSubtitlePaths?: Array<string>
}

/**
 * CloneViral请求参数结构体
 */
export interface CloneViralRequest {
  /**
   * <p>爆款视频Url</p>
   */
  VideoUrl: string
  /**
   * <p>处理类型</p><p>枚举值：</p><ul><li>script ： 脚本级爆款复刻</li><li>motion： 动作级爆款复刻</li><li>depth： 深度估计</li></ul>
   */
  Mode?: string
  /**
   * <p>产品信息。除深度提取外，其他模式必填</p>
   */
  Product?: CloneViralProduct
  /**
   * <p>AIGC生视频相关参数</p>
   */
  AIGCParam?: CloneViralAIGC
  /**
   * <p>内容/风格相关参数</p>
   */
  ContentParam?: CloneViralContent
  /**
   * <p>模特形象</p>
   */
  Persona?: CloneViralPersona
  /**
   * <p>输出相关参数</p>
   */
  Output?: CloneViralOutputOption
  /**
   * <p>其他参考素材（如背景、服装）</p>
   */
  Reference?: CloneViralReference
}

/**
 * 切片特殊配置信息。
 */
export interface SegmentSpecificInfo {
  /**
   * 启动分片时长开关，可选值：
on：打开
off：关闭
默认off
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 启动时分片时长，单位：秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragmentTime?: number
  /**
   * 生效分片数，表示前FragmentEndNum个分片以FragmentTime时长切片，取值>=1
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragmentEndNum?: number
}

/**
 * DeleteAnimatedGraphicsTemplate返回参数结构体
 */
export interface DeleteAnimatedGraphicsTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Ocr 文字鉴任违禁务结果类型
 */
export interface AiReviewTaskProhibitedOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Ocr 文字鉴违禁任务输入。
   */
  Input?: AiReviewProhibitedOcrTaskInput
  /**
   * 内容审核 Ocr 文字鉴违禁任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewProhibitedOcrTaskOutput
}

/**
 * DescribeSmartSubtitleTemplates请求参数结构体
 */
export interface DescribeSmartSubtitleTemplatesRequest {
  /**
   * 智能字幕模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，不填则返回所有，可选值：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 智能字幕模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 字幕处理类型：
- 0：ASR识别字幕
- 1：纯字幕翻译
   */
  ProcessType?: number
}

/**
 * 语音全文识别结果。
 */
export interface AiRecognitionTaskAsrFullTextResultOutput {
  /**
   * 语音全文识别片段列表。
   */
  SegmentSet?: Array<AiRecognitionTaskAsrFullTextSegmentItem>
  /**
   * 字幕文件地址。
   */
  SubtitlePath?: string
  /**
   * 字幕文件存储位置。
   * @deprecated
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 单个热词信息
 */
export interface AsrHotwordsSetItem {
  /**
   * 热词的序号
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * 热词文本
注意：此字段可能返回 null，表示取不到有效值。
   */
  Text?: string
  /**
   * 词语权重，取值范围 1-10,11,100
注意：此字段可能返回 null，表示取不到有效值。
   */
  Weight?: number
}

/**
 * 大模型修复
 */
export interface AiRestorationConfig {
  /**
   * <p>能力配置开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>强度类型</p><p>枚举值：</p><ul><li>weak： 弱</li><li>normal： 中</li><li>strong： 强</li></ul><p>默认值：normal</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DeleteSchedule返回参数结构体
 */
export interface DeleteScheduleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能抠图配置。
 */
export interface AiCutoutConfig {
  /**
   * <p>能力配置开关，可选值：  ON：开启； OFF：关闭。 默认值：ON。</p>
   */
  Switch?: string
  /**
   * <p>抠图目标类型指定：&quot;foreground&quot;（默认）/ &quot;pattern&quot;</p>
   */
  Type?: string
  /**
   * <p>图案抠图配置。仅在Type为pattern时生效。</p>
   */
  PatternConfig?: PatternConfig
  /**
   * <p>抠图模型选择。</p><p>枚举值：</p><ul><li>cutout-1.0-lite： 基础版，速度最快</li><li>cutout-1.0-flash： 标准版，质量-速度平衡</li></ul>
   */
  Model?: string
}

/**
 * DisableSchedule返回参数结构体
 */
export interface DisableScheduleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ManageTask返回参数结构体
 */
export interface ManageTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyStreamPackageSSAIChannel请求参数结构体
 */
export interface ModifyStreamPackageSSAIChannelRequest {
  /**
   * 广告插入配置名称，全局唯一，不能与其他频道重复。
   */
  Name: string
  /**
   * 通配广告源地址。
   */
  ContentSource: string
  /**
   * 广告插入配置信息。
   */
  SSAIInfo: SSAIConf
  /**
   * 广告插入配置ID。
   */
  ID: string
}

/**
 * BatchDeleteStreamLinkFlow请求参数结构体
 */
export interface BatchDeleteStreamLinkFlowRequest {
  /**
   * EventId。
   */
  EventId: string
  /**
   * Event关联的流Id数组，如果不传默认删除Event下面的所有媒体传输流。
   */
  FlowIds?: Array<string>
}

/**
 * 传输流的媒体数据。
 */
export interface FlowMediaInfo {
  /**
   * 时间戳，单位是秒。
   */
  Timestamp: number
  /**
   * 总带宽。
   */
  Network: number
  /**
   * 传输流的视频数据。
   */
  Video: Array<FlowMediaVideo>
  /**
   * 传输流的音频数据。
   */
  Audio: Array<FlowMediaAudio>
  /**
   * 标志同一次推流。
   */
  SessionId: string
  /**
   * 客户端IP。
   */
  ClientIp: string
}

/**
 * DeleteWorkflow请求参数结构体
 */
export interface DeleteWorkflowRequest {
  /**
   * 工作流 ID。
   */
  WorkflowId: number
}

/**
 * 查询输入的RTMP配置信息。
 */
export interface DescribeRTMPPullSourceAddress {
  /**
   * RTMP源站的TcUrl地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TcUrl: string
  /**
   * RTMP源站的StreamKey。
RTMP源站地址拼接规则为：$TcUrl/$StreamKey。
   */
  StreamKey: string
}

/**
 * 查询输出的RTMP拉流配置信息。
 */
export interface DescribeOutputRTMPPullSettings {
  /**
   * 拉流地址列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerUrls: Array<DescribeOutputRTMPPullServerUrl>
}

/**
 * AWS S3 文件是上传触发器。
 */
export interface AwsS3FileUploadTrigger {
  /**
   * 绑定的 AWS S3 存储桶。
   */
  S3Bucket: string
  /**
   * 绑定的桶所在 AWS 区域，目前支持：  
us-east-1  
eu-west-3
   */
  S3Region: string
  /**
   * 绑定的输入路径目录，必须为绝对路径，即以 `/` 开头和结尾。如`/movie/201907/`，不填代表根目录`/`。
   */
  Dir?: string
  /**
   * 允许触发的文件格式列表，如 ["mp4", "flv", "mov"]。不填代表所有格式的文件都可以触发工作流。
   */
  Formats?: Array<string>
  /**
   * 绑定的 AWS S3 存储桶的秘钥ID。
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretId?: string
  /**
   * 绑定的 AWS S3 存储桶的秘钥Key。
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretKey?: string
  /**
   * 绑定的 AWS S3 存储桶对应的 SQS事件队列。
注意：队列和桶需要在同一区域。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AwsSQS?: AwsSQS
}

/**
 * AdBreakInfo。
 */
export interface AdBreakInfo {
  /**
   * SourceLocationId。
   */
  SourceLocationId?: string
  /**
   * VodSourceName。
   */
  VodSourceName?: string
  /**
   * Offset。
   */
  Offset?: number
  /**
   * MessageType，分SpliceInsert和TimeSignal。
   */
  MessageType?: string
  /**
   * TimeSignalConf。
   */
  TimeSignalConf?: TimeSignalInfo
  /**
   * SpliceInsertConf。
   */
  SpliceInsertConf?: SpliceInsertInfo
  /**
   * Metadatas。
   */
  Metadatas?: Array<Metadata>
  /**
   * SourceLocationName。
   */
  SourceLocationName?: string
}

/**
 * CreateAiFissionTask返回参数结构体
 */
export interface CreateAiFissionTaskResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentRecordTask请求参数结构体
 */
export interface DescribeAgentRecordTaskRequest {
  /**
   * <p>创建Agent录制任务时，返回的任务ID。</p>
   */
  TaskId: string
}

/**
 * CreateAgentWhiteModelTask请求参数结构体
 */
export interface CreateAgentWhiteModelTaskRequest {
  /**
   * <p>模型档位</p><p>枚举值：</p><ul><li>PRO： 极致质量</li><li>FLASH： 均衡主力</li><li>LITE： 快速草稿</li></ul>
   */
  Model: string
  /**
   * <p>输入内容片段（至少一项）</p>
   */
  Content: Array<WhiteModelContent>
  /**
   * <p>续写所基于的前一个任务 ID；空表示新建。</p>
   */
  PreviousTaskId?: string
  /**
   * <p>画面宽高比，形如 &quot;16:9&quot;， “4:3”， “1:1”；可空。</p>
   */
  AspectRatio?: string
}

/**
 * 编排视频分析任务结果类型
 */
export interface ScheduleAnalysisTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 分析任务的输入。
   */
  Input?: AiAnalysisTaskInput
  /**
   * 分析任务的输出。
   */
  Output?: Array<AiAnalysisResult>
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * 修改Output配置。
 */
export interface ModifyOutputInfo {
  /**
   * <p>需要修改的Output的Id。</p>
   */
  OutputId: string
  /**
   * <p>输出的名称。</p>
   */
  OutputName: string
  /**
   * <p>输出的描述。</p>
   */
  Description: string
  /**
   * <p>输出的转推协议，支持SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST。</p>
   */
  Protocol: string
  /**
   * <p>输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出。</p>
   */
  OutputKind?: string
  /**
   * <p>转推SRT的配置。</p>
   */
  SRTSettings?: CreateOutputSRTSettings
  /**
   * <p>转推RTP的配置。</p>
   */
  RTPSettings?: CreateOutputInfoRTPSettings
  /**
   * <p>转推RTMP的配置。</p>
   */
  RTMPSettings?: CreateOutputRTMPSettings
  /**
   * <p>IP白名单列表，格式为CIDR，如0.0.0.0/0。<br>当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。</p>
   */
  AllowIpList?: Array<string>
  /**
   * <p>最大拉流并发数，最大4，默认4。</p>
   */
  MaxConcurrent?: number
  /**
   * <p>绑定的安全组 ID。 仅支持关联一组安全组。</p>
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>可用区</p>
   */
  Zones?: Array<string>
  /**
   * <p>转推RIST的配置。</p>
   */
  RISTSettings?: CreateOutputRistSettings
  /**
   * <p>输出类型：Internet/TencentCSS/StreamLive</p>
   */
  OutputType?: string
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道</p>
   * @deprecated
   */
  PidSelector?: PidSelector
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道</p>
   */
  StreamSelector?: StreamSelector
  /**
   * <p>描述当前输出是禁用状态还是启用状态</p><p>枚举值：</p><ul><li>ENABLED： 启用</li><li>DISABLED： 禁用</li></ul><p>默认值：ENABLED</p>
   */
  State?: string
}

/**
 * 语音全文识别片段。
 */
export interface SmartSubtitleTaskAsrFullTextSegmentItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>识别文本。</p>
   */
  Text?: string
  /**
   * <p>字词时间戳信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Wordlist?: Array<WordResult>
  /**
   * <p>说话人ID（如启用说话人识别）</p>
   */
  SpeakerId?: string
}

/**
 * 点播文件指定时间点截图信息
 */
export interface MediaSnapshotByTimeOffsetItem {
  /**
   * 指定时间点截图规格，参见[指定时间点截图参数模板](https://cloud.tencent.com/document/product/266/33480#.E6.97.B6.E9.97.B4.E7.82.B9.E6.88.AA.E5.9B.BE.E6.A8.A1.E6.9D.BF)。
   */
  Definition?: number
  /**
   * 同一规格的截图信息集合，每个元素代表一张截图。
   */
  PicInfoSet?: Array<MediaSnapshotByTimePicInfoItem>
  /**
   * 指定时间点截图文件的存储位置。
   */
  Storage?: TaskOutputStorage
}

/**
 * 语音全文识别结果。
 */
export interface SmartSubtitleTaskAsrFullTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 语音全文识别任务输入信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: SmartSubtitleTaskResultInput
  /**
   * 语音全文识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: SmartSubtitleTaskAsrFullTextResultOutput
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * 输出文件名的`{number}`变量的规则。
 */
export interface NumberFormat {
  /**
   * `{number}`变量的起始值，默认为0。
   */
  InitialValue?: number
  /**
   * `{number}`变量的增长步长，默认为1。
   */
  Increment?: number
  /**
   * `{number}`变量的最小长度，不足时补占位符。默认为1。
   */
  MinLength?: number
  /**
   * `{number}`变量的长度不足时，补充的占位符。默认为"0"。
   */
  PlaceHolder?: string
}

/**
 * ModifySampleSnapshotTemplate请求参数结构体
 */
export interface ModifySampleSnapshotTemplateRequest {
  /**
   * 采样截图模板唯一标识。
   */
  Definition: number
  /**
   * 采样截图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 采样截图类型，取值：
<li>Percent：按百分比。</li>
<li>Time：按时间间隔。</li>
   */
  SampleType?: string
  /**
   * 采样间隔。
<li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li>
<li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval?: number
  /**
   * 图片格式，取值为 jpg、png、webp。
   */
  Format?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType?: string
}

/**
 * 内容审核 Ocr 文字敏感任务输入参数类型
 */
export interface AiReviewPoliticalOcrTaskInput {
  /**
   * 模板 ID。
   */
  Definition: number
}

/**
 * ModifyStreamPackageSourceLocation返回参数结构体
 */
export interface ModifyStreamPackageSourceLocationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 翻译结果。
 */
export interface SmartSubtitleTaskTransTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 翻译任务输入信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: SmartSubtitleTaskResultInput
  /**
   * 翻译任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: SmartSubtitleTaskTransTextResultOutput
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * ManageTask请求参数结构体
 */
export interface ManageTaskRequest {
  /**
   * 操作类型，取值范围：
<ul>
<li>Abort：终止任务。使用说明：
<ul><li>若 [任务类型](/document/product/862/37614#3.-.E8.BE.93.E5.87.BA.E5.8F.82.E6.95.B0) 为直播流处理任务（LiveStreamProcessTask），支持终止 [任务状态](/document/product/862/37614#3.-.E8.BE.93.E5.87.BA.E5.8F.82.E6.95.B0) 为等待中（WAITING）或处理中（PROCESSING）的任务；</li>
<li>否则，对于其他 [任务类型](/document/product/862/37614#3.-.E8.BE.93.E5.87.BA.E5.8F.82.E6.95.B0)，只支持终止 [任务状态](/document/product/862/37614#3.-.E8.BE.93.E5.87.BA.E5.8F.82.E6.95.B0) 为等待中（WAITING）的任务。</li></ul>
</li></ul>
   */
  OperationType: string
  /**
   * 视频处理的任务 ID。
   */
  TaskId: string
}

/**
 * CreateSmartEraseTemplate请求参数结构体
 */
export interface CreateSmartEraseTemplateRequest {
  /**
   * <p>智能擦除模板名称长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType: string
  /**
   * <p>智能擦除模板描述信息长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>字幕擦除配置，EraseType取subtitle时必填且仅此时生效。</p>
   */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置，EraseType取watermark时必填且仅此时生效。</p>
   */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置，EraseType取privacy时必填且仅此时生效。</p>
   */
  ErasePrivacyConfig?: SmartErasePrivacyConfig
}

/**
 * 查询Flow的配置信息。
 */
export interface FlowInOutResp {
  /**
   * 流Id。
   */
  FlowId?: string
  /**
   * 流名称。
   */
  FlowName?: string
  /**
   * 该Flow关联的媒体传输事件EventId。
   */
  EventId?: string
  /**
   * 媒体传输输入流所属的区域，取值和InputRegion相同。
   */
  FlowRegion?: string
  /**
   * 当返回是输出类型时非空，output所在Region。
   */
  OutputRegion?: string
  /**
   * EventName。
   */
  EventName?: string
  /**
   * InOutType为Input有效。
   */
  InputName?: string
  /**
   * InOutType为Output有效。
   */
  OutputName?: string
  /**
   * Input或者Output的Id。
   */
  InOutId?: string
  /**
   * 输入/输出类型，可选值：
Input：输入
Outpu：输出。
   */
  InOutType?: string
}

/**
 * DescribeTextToSpeechAsyncTask请求参数结构体
 */
export interface DescribeTextToSpeechAsyncTaskRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * Aigc生音频任务，输出的视频信息。
 */
export interface AigcAudioOutputVideoInfo {
  /**
   * <p>视频URL。</p>
   */
  Url?: string
  /**
   * <p>视频时长。</p>
   */
  Duration?: number
}

/**
 * CreateWorkflow请求参数结构体
 */
export interface CreateWorkflowRequest {
  /**
   * <p>工作流名称，最多128字符。同一个用户该名称唯一。</p>
   */
  WorkflowName: string
  /**
   * <p>工作流绑定的触发规则，当上传视频命中该规则到该对象时即触发工作流。</p>
   */
  Trigger: WorkflowTrigger
  /**
   * <p>媒体处理的文件输出存储位置。不填则继承 Trigger 中的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。如<code>/movie/201907/</code>。<br>如果不填，表示与触发文件所在的目录一致。</p>
   */
  OutputDir?: string
  /**
   * <p>媒体处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>视频内容审核类型任务参数。</p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>视频内容识别类型任务参数。</p>
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>任务的事件通知配置，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>工作流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TaskPriority?: number
}

/**
 * ModifyStreamLinkEvent请求参数结构体
 */
export interface ModifyStreamLinkEventRequest {
  /**
   * 媒体传输事件Event Id。
   */
  EventId: string
  /**
   * 需要修改的事件名称。
   */
  EventName: string
  /**
   * Event的描述信息。
   */
  Description?: string
}

/**
 * 文本关键词识别控制参数。
 */
export interface OcrWordsConfigureInfo {
  /**
   * 文本关键词识别任务开关，可选值：
<li>ON：开启文本关键词识别任务；</li>
<li>OFF：关闭文本关键词识别任务。</li>
   */
  Switch: string
  /**
   * 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
}

/**
 * DescribeStreamLinkEvent请求参数结构体
 */
export interface DescribeStreamLinkEventRequest {
  /**
   * <p>媒体传输事件ID。</p>
   */
  EventId: string
}

/**
 * DescribeAsrHotwords请求参数结构体
 */
export interface DescribeAsrHotwordsRequest {
  /**
   * 需要查询的热词库 id
   **注意：HotwordsId 与 Name 必须选择填写一个，如果同时填写，HotwordsId 优先级高于 Name**
   */
  HotwordsId?: string
  /**
   * 热词库名称，
   **注意：HotwordsId 与 Name 必须选择填写一个，如果同时填写，HotwordsId 优先级高于 Name**
   */
  Name?: string
  /**
   * 分页偏移量，默认值：0。

   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 热词排序字段，目前可选值为

- Default：默认文件中的顺序
- Weight：权重排序
- Lexical：热词文本排序
   */
  OrderBy?: string
  /**
   * 热词排序顺序 0：升序（默认） 1：降序
   */
  OrderType?: number
}

/**
 * 音轨信息
 */
export interface AudioTrackChannelInfo {
  /**
   * 是否开启混音，可选值：
0：表示不开启混音
1：表示开启混音
默认值：0
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelsRemix?: number
  /**
   * 合并音轨输入类型，可选值：
track：表示使用音轨id；
track_channel： 表示使用音轨id和声道id；
默认：track。
注意：如果原视频是多声道，建议使用track_channel。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelectType?: string
  /**
   * 音轨信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputTrackInfo?: Array<TrackInfo>
}

/**
 * 视频抠图结果信息
 */
export interface AiAnalysisTaskCutoutOutput {
  /**
   * 视频智能抠图文件路径。
   */
  Path?: string
  /**
   * 视频智能抠图的存储位置。
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 诊断结果项。
 */
export interface DiagnoseResult {
  /**
   * 诊断出的异常类别，取值范围：
DecodeParamException：解码参数异常
TimeStampException：时间戳异常
FrameException： 帧率异常
StreamStatusException：流状态异常
StreamInfo：流信息异常
StreamAbnormalCharacteristics：流特征异常
DecodeException：解码异常
HLSRequirements：HLS 格式异常
注意：此字段可能返回 null，表示取不到有效值。
   */
  Category?: string
  /**
   * 诊断出的具体异常类型，取值如下：

VideoResolutionChanged：视频分辨率变化
AudioSampleRateChanged：音频采样率变化
AudioChannelsChanged：音频通道数变化
ParameterSetsChanged：流参数集信息发生变化
DarOrSarInvalid：视频的宽高比异常
TimestampFallback：DTS时间戳回退
DtsJitter：DTS抖动过大
PtsJitter：PTS抖动过大
AACDurationDeviation：AAC帧时间戳间隔不合理
AudioDroppingFrames：音频丢帧
VideoDroppingFrames：视频丢帧
AVTimestampInterleave：音视频交织不合理
PtsLessThanDts：媒体流的 pts 小于 dts
ReceiveFpsJitter：网络接收帧率抖动过大
ReceiveFpsTooSmall：网络接收视频帧率过小
FpsJitter：通过PTS计算得到的流帧率抖动过大
StreamOpenFailed：流打开失败
StreamEnd：流结束
StreamParseFailed：流解析失败
VideoFirstFrameNotIdr：首帧不是IDR帧
StreamNALUError：NALU起始码错误
TsStreamNoAud：mpegts的H26x流缺失 AUD NALU
AudioStreamLack：无音频流
VideoStreamLack：无视频流
LackAudioRecover：缺失音频流恢复
LackVideoRecover：缺失视频流恢复
VideoBitrateOutofRange：视频流码率(kbps)超出范围
AudioBitrateOutofRange：音频流码率(kbps)超出范围
VideoDecodeFailed：视频解码错误
AudioDecodeFailed：音频解码错误
AudioOutOfPhase：双通道音频相位相反
VideoDuplicatedFrame：视频流中存在重复帧
AudioDuplicatedFrame：音频流中存在重复帧
VideoRotation：视频画面旋转
TsMultiPrograms：MPEG2-TS流有多个program
Mp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求
HLSBadM3u8Format：无效的m3u8文件
HLSInvalidMasterM3u8：无效的main m3u8文件
HLSInvalidMediaM3u8：无效的media m3u8文件
HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数
HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数
HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITY
HLSMediaSegmentsStreamNumChange：切片的流数目发生变化
HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITY
HLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITY
TimecodeTrackExist：MP4存在tmcd轨道
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 诊断出异常开始的PTS时间戳。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * 诊断出的异常描述。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * 诊断到异常的北京时间，采用 ISO 日期格式。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DateTime?: string
  /**
   * 诊断出的异常级别，取值范围：
Fatal：影响后续播放和解析，
Error： 可能会影响播放，
Warning： 可能会有潜在风险，但不一定会影响播放，
Notice：比较重要的流信息，
Info：一般性的流信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SeverityLevel?: string
}

/**
 * DescribeStreamPackageLinearAssemblyChannels请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelsRequest {
  /**
   * 页数，取值范围为[1, 1000]。
   */
  PageNum?: number
  /**
   * 每页大小，取值范围为[1, 1000]。
   */
  PageSize?: number
}

/**
 * DescribeStreamPackageSources返回参数结构体
 */
export interface DescribeStreamPackageSourcesResponse {
  /**
   * Source列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<SourceInfo>
  /**
   * 页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Ocr 文字敏感任务结果类型
 */
export interface AiReviewTaskPoliticalOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS，FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Ocr 文字敏感任务输入。
   */
  Input?: AiReviewPoliticalOcrTaskInput
  /**
   * 内容审核 Ocr 文字敏感任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPoliticalOcrTaskOutput
}

/**
 * ModifyAIAnalysisTemplate请求参数结构体
 */
export interface ModifyAIAnalysisTemplateRequest {
  /**
   * 视频内容分析模板唯一标识。
   */
  Definition: number
  /**
   * 视频内容分析模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 视频内容分析模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 智能分类任务控制参数。
   */
  ClassificationConfigure?: ClassificationConfigureInfoForUpdate
  /**
   * 智能标签任务控制参数。
   */
  TagConfigure?: TagConfigureInfoForUpdate
  /**
   * 智能封面任务控制参数。
   */
  CoverConfigure?: CoverConfigureInfoForUpdate
  /**
   * 智能按帧标签任务控制参数。
   */
  FrameTagConfigure?: FrameTagConfigureInfoForUpdate
}

/**
 * 智能字幕结果。
 */
export interface SmartSubtitlesResult {
  /**
   * 任务的类型，取值范围：
- AsrFullTextRecognition：语音全文识别
- TransTextRecognition：语音翻译
- PureSubtitleTrans:   纯字幕翻译
- OcrFullTextRecognition：文字提取字幕
   */
  Type?: string
  /**
   * 语音全文识别结果，当 Type 为
 AsrFullTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrFullTextTask?: SmartSubtitleTaskAsrFullTextResult
  /**
   * 翻译结果，当 Type 为

TransTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransTextTask?: SmartSubtitleTaskTransTextResult
  /**
   * 当翻译类型为：PureSubtitleTrans 是返回纯字幕文件翻译结果。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PureSubtitleTransTask?: PureSubtitleTransResult
  /**
   * 文字提取字幕结果，当 Type 为
 OcrFullTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrFullTextTask?: SmartSubtitleTaskFullTextResult
}

/**
 * AI 样本管理，关键词输出信息。
 */
export interface AiSampleWord {
  /**
   * 关键词。
   */
  Keyword?: string
  /**
   * 关键词标签。
   */
  TagSet?: Array<string>
  /**
   * 关键词应用场景。
   */
  UsageSet?: Array<string>
  /**
   * 创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
}

/**
 * 图片输入配置。
 */
export interface ModelChatInputImage {
  /**
   * <p>媒体文件输入</p>
   */
  InputInfo: ModelChatMediaInputInfo
}

/**
 * 文本涉敏任务控制参数
 */
export interface PoliticalOcrReviewTemplateInfo {
  /**
   * 文本涉敏任务开关，可选值：
<li>ON：开启文本涉敏任务；</li>
<li>OFF：关闭文本涉敏任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * CreateImageSpriteTemplate请求参数结构体
 */
export interface CreateImageSpriteTemplateRequest {
  /**
   * <p>采样类型，取值：</p><li>Percent：按百分比。</li><li>Time：按时间间隔。</li>
   */
  SampleType: string
  /**
   * <p>采样间隔。</p><li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li><li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval: number
  /**
   * <p>雪碧图中小图的行数。</p>
   */
  RowCount: number
  /**
   * <p>雪碧图中小图的列数。</p>
   */
  ColumnCount: number
  /**
   * <p>雪碧图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Width?: number
  /**
   * <p>雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>默认值：black 。
   */
  FillType?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>图片格式，取值为 jpg、png、webp。默认为 jpg。</p>
   */
  Format?: string
}

/**
 * 参考音频信息。
 */
export interface AigcAudioReferenceAudioInfo {
  /**
   * <p>参考音频URL信息。需外网可访问。</p>
   */
  AudioUrl?: string
  /**
   * <p>参考类型。</p>
   */
  ReferenceType?: string
}

/**
 * 直播摘要结果信息。
 */
export interface LiveAiAnalysisDescriptionItem {
  /**
   * 分段结果。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paragraphs?: Array<LiveAiParagraphInfo>
}

/**
 * 指定时间点截图信息
 */
export interface MediaSnapshotByTimePicInfoItem {
  /**
   * 该张截图对应视频文件中的时间偏移，单位为秒。
   */
  TimeOffset?: number
  /**
   * 该张截图的路径。
   */
  Path?: string
  /**
   * 截图如果被打上了水印，被打水印的模板 ID 列表。
   */
  WaterMarkDefinition?: Array<number | bigint>
}

/**
 * DescribeAigcImageTask请求参数结构体
 */
export interface DescribeAigcImageTaskRequest {
  /**
   * 创建的AIGC生图片任务ID。
   */
  TaskId: string
}

/**
 * 图片处理附加输入参数。
 */
export interface AddOnParameter {
  /**
   * 附加图片输入。
   */
  ImageSet?: Array<AddOnImageInput>
  /**
   * 图片处理输出配置。
   */
  OutputConfig?: ImageProcessOutputConfig
  /**
   * 图片处理附加 prompt，只针对某些场景可用。
   */
  ExtPrompt?: Array<ImageProcessPrompt>
}

/**
 * DeleteStreamPackageSSAIChannel请求参数结构体
 */
export interface DeleteStreamPackageSSAIChannelRequest {
  /**
   * 需要删除的广告插入配置ID。
   */
  ID: string
}

/**
 * 用户自定义人物审核任务控制参数
 */
export interface UserDefineFaceReviewTemplateInfo {
  /**
   * 用户自定义人物审核任务开关，可选值：
<li>ON：开启自定义人物审核任务；</li>
<li>OFF：关闭自定义人物审核任务。</li>
   */
  Switch: string
  /**
   * 用户自定义人物过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 创建的输入HLS拉流的配置信息。
 */
export interface CreateInputHLSPullSettings {
  /**
   * HLS源站的源站地址，有且只能有一个。
   */
  SourceAddresses: Array<HLSPullSourceAddress>
}

/**
 * ChangeVoice返回参数结构体
 */
export interface ChangeVoiceResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>结果音频的base64编码，默认mp3格式</p>
   */
  AudioData?: string
  /**
   * <p>结果音频url，有效期24小时</p>
   */
  AudioUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamLinkSecurityGroup请求参数结构体
 */
export interface DeleteStreamLinkSecurityGroupRequest {
  /**
   * 安全组 ID。
   */
  Id: string
}

/**
 * 白模输入内容
 */
export interface WhiteModelContent {
  /**
   * <p>片段类型</p><p>枚举值：</p><ul><li>text： 提示词</li><li>image_url： 参考图片URL</li><li>blender_url： blender工程文件URL</li></ul>
   */
  Type?: string
  /**
   * <p>文本内容（type=&quot;text&quot; 时必填）</p>
   */
  Text?: string
  /**
   * <p>URL地址内容</p>
   */
  Url?: string
}

/**
 * 内容审核模板详情
 */
export interface ContentReviewTemplateItem {
  /**
   * 内容审核模板唯一标识。
   */
  Definition?: number
  /**
   * 内容审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 内容审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 鉴黄控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornConfigure?: PornConfigureInfo
  /**
   * 涉敏控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismConfigure?: TerrorismConfigureInfo
  /**
   * 涉敏控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalConfigure?: PoliticalConfigureInfo
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProhibitedConfigure?: ProhibitedConfigureInfo
  /**
   * 用户自定义内容审核控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserDefineConfigure?: UserDefineConfigureInfo
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 模板类型，取值范围：
* Preset：系统预置模板；
* Custom：用户自定义模板。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * ModifySmartEraseTemplate返回参数结构体
 */
export interface ModifySmartEraseTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyStreamLinkFlow返回参数结构体
 */
export interface ModifyStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAIRecognitionTemplate返回参数结构体
 */
export interface DeleteAIRecognitionTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频增强配置
 */
export interface VideoEnhanceConfig {
  /**
   * <p>插帧帧率配置（旧）。新用户建议使用FrameRateWithDen配置插帧帧率，支持分数，且效果更好。注意，FrameRate 与FrameRateWithDen 只能二选一，同时配置可能导致任务失败。源帧率大于等于目标帧率时能力不会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameRate?: FrameRateConfig
  /**
   * <p>超分配置。源分辨率高于目标分辨率时不对视频做处理。注意与大模型增强不可同时开启。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperResolution?: SuperResolutionConfig
  /**
   * <p>HDR配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hdr?: HdrConfig
  /**
   * <p>视频降噪配置。注意与大模型增强不可同时开启。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: VideoDenoiseConfig
  /**
   * <p>综合增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageQualityEnhance?: ImageQualityEnhanceConfig
  /**
   * <p>色彩增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorEnhance?: ColorEnhanceConfig
  /**
   * <p>低光照增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LowLightEnhance?: LowLightEnhanceConfig
  /**
   * <p>去划痕配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScratchRepair?: ScratchRepairConfig
  /**
   * <p>去伪影（毛刺）配置。注意大模型、综合增强、去毛刺三项里最多配置一项</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArtifactRepair?: ArtifactRepairConfig
  /**
   * <p>增强场景配置，可选值：</p><li>common（通用），通用增强参数，适用于各种视频类型的基础优化参数，提升整体画质。</li><li>AIGC，整体分辨率提升，利用AI技术提升视频整体分辨率，增强画面清晰度。</li><li>short_play（短剧 &amp; AI 仿真人剧），增强面部与字幕细节，突出人物面部表情细节和字幕清晰度，提升观剧体验。</li><li>ai_comic（AI漫剧），增强漫画风格画面细节。</li><li>short_video（短视频），优化复杂多样的画质问题，针对短视频的复杂场景，优化画质，解决多种视觉问题。</li><li>game（游戏视频），修复运动模糊，提升细节，重点提升游戏细节清晰度，恢复运动模糊区域，使游戏画面内容更清晰，更丰富。</li><li>HD_movie_series（超高清影视剧），获得超高清流畅效果，针对广电/OTT超高清视频的诉求，生成4K 60fps HDR的超高清标准视频。支持广电场景格式标准要求。</li><li>LQ_material（低清素材/老片修复），整体分辨率提升，针对老旧视频由于拍摄年代较久存在的分辨率不足、模糊失真、划痕损伤和色温等问题进行专门优化。</li><li>lecture（秀场/电商/大会/讲座），美化提升面部效果，针对秀场/电商/大会/讲座等存在人物进行讲解的场景，进行人脸区域、噪声消除、毛刺处理的专门优化。</li><li>填空字符串代表不使用增强场景</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceSceneType?: string
  /**
   * <p>大模型增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiffusionEnhance?: DiffusionEnhanceConfig
  /**
   * <p>新插帧帧率配置，支持分数。注意与FrameRate二选一。源帧率大于等于目标帧率时能力不会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameRateWithDen?: FrameRateWithDenConfig
  /**
   * <p>大模型修复配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiRestoration?: AiRestorationConfig
  /**
   * <p>大模型增强专业版配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiffusionEnhanceV2?: DiffusionEnhanceV2Config
}

/**
 * 智能分析通用结果信息
 */
export interface AiAnalysisTaskGenericOutput {
  /**
   * <p>存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>任务结果。</p>
   */
  Result?: string
}

/**
 * DeleteContentReviewTemplate请求参数结构体
 */
export interface DeleteContentReviewTemplateRequest {
  /**
   * 内容审核模板唯一标识。
   */
  Definition: number
}

/**
 * ActivateStreamPackage返回参数结构体
 */
export interface ActivateStreamPackageResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartStreamLinkFlow返回参数结构体
 */
export interface StartStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamLinkFlowStatistics返回参数结构体
 */
export interface DescribeStreamLinkFlowStatisticsResponse {
  /**
   * 传输流的媒体数据列表。
   */
  Infos?: Array<FlowStatisticsArray>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文字水印模板
 */
export interface TextWatermarkTemplateInput {
  /**
   * 字体类型，目前可以支持两种：
<li>simkai.ttf：可以支持中文和英文；</li>
<li>arial.ttf：仅支持英文。</li>
   */
  FontType: string
  /**
   * 字体大小，格式：Npx，N 为数值。N的取值范围：[0,1] 和 [8, 4096]
   */
  FontSize: string
  /**
   * 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。
   */
  FontColor: string
  /**
   * 文字透明度，取值范围：(0, 1]
<li>0：完全透明</li>
<li>1：完全不透明</li>
默认值：1。
   */
  FontAlpha: number
  /**
   * 文字内容，长度不超过100个字符。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextContent?: string
}

/**
 * 内容审核敏感任务输入参数类型
 */
export interface AiReviewPoliticalTaskInput {
  /**
   * 模板 ID。
   */
  Definition: number
}

/**
 * ModifyContentReviewTemplate返回参数结构体
 */
export interface ModifyContentReviewTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySchedule请求参数结构体
 */
export interface ModifyScheduleRequest {
  /**
   * <p>编排唯一标识。</p>
   */
  ScheduleId: number
  /**
   * <p>编排名称。</p>
   */
  ScheduleName?: string
  /**
   * <p>编排绑定的触发规则。</p>
   */
  Trigger?: WorkflowTrigger
  /**
   * <p>编排任务列表。<br>注意：内部不允许部分更新，如果需要更新需全量提交编排任务列表。</p>
   */
  Activities?: Array<Activity>
  /**
   * <p>媒体处理的文件输出存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。<br>注意：如果设置为空，则表示取消老配置的OutputDir值。</p>
   */
  OutputDir?: string
  /**
   * <p>任务的事件通知配置。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>资源ID，需要保证对应资源是开启状态。</p>
   */
  ResourceId?: string
}

/**
 * DescribeStreamPackageSourceLocations请求参数结构体
 */
export interface DescribeStreamPackageSourceLocationsRequest {
  /**
   * 页数，取值范围为[1, 1000]。
   */
  PageNum?: number
  /**
   * 每页大小，取值范围为[1, 1000]。
   */
  PageSize?: number
}

/**
 * 点播媒体文件元信息
 */
export interface MediaMetaData {
  /**
   * 上传的媒体文件大小（视频为 HLS 时，大小是 m3u8 和 ts 文件大小的总和），单位：字节。
   */
  Size?: number
  /**
   * 容器类型，例如 m4a，mp4 等。
   */
  Container?: string
  /**
   * 视频流码率平均值与音频流码率平均值之和，单位：bps。
   */
  Bitrate?: number
  /**
   * 视频流高度的最大值，单位：px。
   */
  Height?: number
  /**
   * 视频流宽度的最大值，单位：px。
   */
  Width?: number
  /**
   * 视频时长，单位：秒。
   */
  Duration?: number
  /**
   * 视频拍摄时的选择角度，单位：度。
   */
  Rotate?: number
  /**
   * 视频流信息。
   */
  VideoStreamSet?: Array<MediaVideoStreamItem>
  /**
   * 音频流信息。
   */
  AudioStreamSet?: Array<MediaAudioStreamItem>
  /**
   * 视频时长，单位：秒。
   */
  VideoDuration?: number
  /**
   * 音频时长，单位：秒。
   */
  AudioDuration?: number
}

/**
 * 创建媒体传输流的输出的RTP的目标地址。
 */
export interface CreateOutputRTPSettingsDestinations {
  /**
   * <p>转推的目标IP。</p>
   */
  Ip: string
  /**
   * <p>转推的目标端口。</p>
   */
  Port: number
}

/**
 * DescribeStreamLinkActivateState请求参数结构体
 */
export type DescribeStreamLinkActivateStateRequest = null

/**
 * 创建输出的配置信息。
 */
export interface CreateOutputInfo {
  /**
   * <p>输出的名称。</p>
   */
  OutputName: string
  /**
   * <p>输出描述。</p>
   */
  Description: string
  /**
   * <p>输出的转推协议，支持SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST。</p>
   */
  Protocol: string
  /**
   * <p>输出地区。</p>
   */
  OutputRegion: string
  /**
   * <p>输出类型：Internet/TencentCSS</p>
   */
  OutputType?: string
  /**
   * <p>输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出</p>
   */
  OutputKind?: string
  /**
   * <p>输出的SRT的配置。</p>
   */
  SRTSettings?: CreateOutputSRTSettings
  /**
   * <p>输出的RTMP的配置。</p>
   */
  RTMPSettings?: CreateOutputRTMPSettings
  /**
   * <p>输出的RTP的配置。</p>
   */
  RTPSettings?: CreateOutputInfoRTPSettings
  /**
   * <p>IP白名单列表，格式为CIDR，如0.0.0.0/0。<br>当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。</p>
   */
  AllowIpList?: Array<string>
  /**
   * <p>最大拉流并发数，最大4，默认4。</p>
   */
  MaxConcurrent?: number
  /**
   * <p>绑定的输入安全组 ID。</p>
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>可用区，output最多只支持输入一个可用区。</p>
   */
  Zones?: Array<string>
  /**
   * <p>输出的RIST的配置。</p>
   */
  RISTSettings?: CreateOutputRistSettings
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道。PidSelector 与 TrackSelector 只能存在一个</p>
   * @deprecated
   */
  PidSelector?: PidSelector
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道。PidSelector 与 TrackSelector 只能存在一个</p>
   */
  StreamSelector?: StreamSelector
  /**
   * <p>描述当前输出是禁用状态还是启用状态</p><p>枚举值：</p><ul><li>ENABLED： 启用</li><li>DISABLED： 禁用</li></ul><p>默认值：ENABLED</p>
   */
  State?: string
}

/**
 * ResetWorkflow返回参数结构体
 */
export interface ResetWorkflowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * dubbing任务配置
 */
export interface DubbingConfig {
  /**
   * <p>配音类型，可选值：FullAutoEmotionClone：全自动高情感克隆配音；RoleBasedSmartDubbing：按角色智能配音；SingleVoice：指定单一音色；</p>
   */
  DubbingMode: string
  /**
   * <p>背景音音量，范围0-100</p><p>默认值：80</p>
   */
  BackgroundVolume?: number
  /**
   * <p>二次微调开关，可选值：<br>ON: 开启二次微调；<br>OFF: 不开启二次微调；</p><p>默认值：OFF</p><p>仅 RoleBasedSmartDubbing 时允许设为 ON</p>
   */
  SecondaryTuning?: string
  /**
   * <p>指定音色</p><p>仅 SingleVoice 时有效且 Create 必填</p>
   */
  VoiceId?: string
  /**
   * <p>配音版本，可选值：v1，v2</p><p>默认值：v2</p><p>只在（FullAutoEmotionClone：全自动高情感克隆配音）模式下生效</p>
   */
  DubbingVersion?: string
}

/**
 * SRT FEC 高级配置
 */
export interface SRTFECFullOptions {
  /**
   * 是否开启 FEC
   */
  Enable?: boolean
  /**
   * FEC 数据包 Layout 列数量. 取值范围>0
   */
  Cols?: number
  /**
   * FEC 数据包 Layout 行数量. 取值范围 >=2 或者 <=-2
   */
  Rows?: number
  /**
   * FEC 开启的情况下，ARQ的策略。取值 "always", "onreq", "never"
   */
  ARQ?: string
  /**
   * FEC 数据包 Layout 组织形式，取值 "even", "staircase"
   */
  Layout?: string
}

/**
 * 转码信息
 */
export interface MediaTranscodeItem {
  /**
   * <p>转码后文件的目标存储。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>vod结果Fileld</p>
   */
  FileId?: string
  /**
   * <p>转码后的视频文件路径。</p>
   */
  Path?: string
  /**
   * <p>转码规格 ID，参见<a href="https://cloud.tencent.com/document/product/862/37042">转码参数模板</a>。</p>
   */
  Definition?: number
  /**
   * <p>视频流码率平均值与音频流码率平均值之和， 单位：bps。</p>
   */
  Bitrate?: number
  /**
   * <p>视频流高度的最大值，单位：px。</p>
   */
  Height?: number
  /**
   * <p>视频流宽度的最大值，单位：px。</p>
   */
  Width?: number
  /**
   * <p>媒体文件总大小（视频为 HLS 时，大小是 m3u8 和 ts 文件大小的总和），单位：字节。</p>
   */
  Size?: number
  /**
   * <p>视频时长，单位：秒。</p>
   */
  Duration?: number
  /**
   * <p>容器类型，例如 m4a，mp4 等。</p>
   */
  Container?: string
  /**
   * <p>视频的 md5 值。</p>
   */
  Md5?: string
  /**
   * <p>音频流信息。</p>
   */
  AudioStreamSet?: Array<MediaAudioStreamItem>
  /**
   * <p>视频流信息。</p>
   */
  VideoStreamSet?: Array<MediaVideoStreamItem>
  /**
   * <p>视频转码使用增强项说明，增强项解释</p><li>hdr：HDR配置</li><li>wd_fps：插帧帧率配置</li><li>video_super_resolution：    超分配置</li><li>repair：综合增强配置</li><li>denoise：视频降噪配置</li><li>color_enhance：色彩增强配置</li><li>scratch：去划痕配置</li><li>artifact：去伪影（毛刺）配置</li><li>sharp：细节增强配置</li><li>low_light：低光照增强配置</li><li>face_enhance：人脸增强配置</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CallBackExtInfo?: string
  /**
   * <p>MediaTranscodeItem</p>
   */
  Usage?: MediaUsageItem
}

/**
 * 智能分类任务控制参数
 */
export interface ClassificationConfigureInfo {
  /**
   * 智能分类任务开关，可选值：
<li>ON：开启智能分类任务；</li>
<li>OFF：关闭智能分类任务。</li>
   */
  Switch: string
}

/**
 * 智能分类结果
 */
export interface MediaAiAnalysisClassificationItem {
  /**
   * 智能分类的类别名称。
   */
  Classification?: string
  /**
   * 智能分类的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
}

/**
 * ModifyWordSample返回参数结构体
 */
export interface ModifyWordSampleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频流配置参数
 */
export interface AudioTemplateInfoForUpdate {
  /**
   * <p>音频流的编码格式。<br>当不需要对音频进行转码时，可选值为：</p><li>copy。</li>当外层参数 Container 为 mp3 时，可选值为：<li>mp3。</li>当外层参数 Container 为 ogg 或 flac 时，可选值为：<li>flac。</li>当外层参数 Container 为 m4a 时，可选值为：<li>aac；</li><li>ac3。</li>当外层参数 Container 为 mp4 或 flv 时，可选值为：<li>aac：更适合 mp4；</li><li>mp3：更适合 flv；</li><li>mp2。</li>当外层参数 Container 为 hls 时，可选值为：<li>aac；</li><li>mp3。</li>当外层参数 Container 为 wav时，可选值为：<li>pcm16, pcm24；</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Codec?: string
  /**
   * <p>音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。 当取值为 0，表示音频码率和原始音频保持一致。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bitrate?: number
  /**
   * <p>音频流的采样率，不同编码标准支持的采样率选项不同。填0代表使用源音频的采样率数值。<br>详细参考<a href="https://cloud.tencent.com/document/product/862/77166#f3b039f1-d817-4a96-b4e4-90132d31cd53">音频采样率支持范围文档</a><br>单位：Hz<br>注意：请确保源音频流的采样率在上述选项范围内，否则可能导致转码失败！</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SampleRate?: number
  /**
   * <p>音频通道方式，可选值：</p><li>0：声道数随源</li><li>1：单通道</li><li>2：双通道</li><li>6：5.1声道</li>当媒体的封装格式是音频格式（mp3）时，声道数不允许设为5.1声道。<p>默认值：2。<br>注意：设置音频声道随源时，如果转码音频编码格式不支持当前声道，转码任务可能会失败。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioChannel?: number
  /**
   * <p>指定输出要保留的音频轨道。默认是全部保留源的。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamSelects?: Array<number | bigint>
}

/**
 * ModifyStreamPackageSource返回参数结构体
 */
export interface ModifyStreamPackageSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除模板去水印配置
 */
export interface UpdateSmartEraseWatermarkConfig {
  /**
   * 水印擦除方式。
**自动擦除：**通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。
当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。
**指定区域擦除：**针对位置较固定的静态水印，建议您直接指定擦除区域。
当您选择指定区域擦除时，请至少传入一个指定区域。

- auto 自动擦除
- custom 指定区域擦除
   */
  WatermarkEraseMethod?: string
  /**
   * 水印擦除模型。
基础版：效果一般，性价比高，适合动画或背景较干净的视频。
高级版：效果更好，适合短剧等现实风格视频。
- basic 基础版
- advanced 高级版
   */
  WatermarkModel?: string
  /**
   * 自动擦除自定义区域。
对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。
注意，当擦除方式为custom时，此参数将不会生效。清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  AutoAreas?: Array<EraseArea>
  /**
   * 指定擦除自定义区域。
对选定区域，在选定时间段内不进行检测识别直接进行擦除。
注意：清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  CustomAreas?: Array<EraseTimeArea>
}

/**
 * CreateProject返回参数结构体
 */
export interface CreateProjectResponse {
  /**
   * <p>项目id</p>
   */
  ProjectId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProcessImageTemplate请求参数结构体
 */
export interface ModifyProcessImageTemplateRequest {
  /**
   * 图片处理模板唯一标识。
   */
  Definition: number
  /**
   * 图片处理模板名称，长度限制：64个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制256个字符。
   */
  Comment?: string
  /**
   * 图片处理模板参数。
   */
  ProcessImageTemplate?: ImageTaskInput
}

/**
 * 媒体处理输出对象信息。
 */
export interface TaskOutputStorage {
  /**
   * <p>媒体处理输出对象存储位置的类型，支持：</p><li>COS：COS存储</li><li>AWS-S3：AWS 存储，只适用于AWS任务，且要求同区域</li><li> VOD：点播存储 </li>
   */
  Type: string
  /**
   * <p>当 Type 为 COS 时有效，则该项为必填，表示媒体处理 COS 输出位置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosOutputStorage?: CosOutputStorage
  /**
   * <p>当 Type 为 AWS-S3 时有效，则该项为必填，表示媒体处理 AWS S3 输出位置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3OutputStorage?: S3OutputStorage
  /**
   * <p>当 Type 为 VOD 时有效，则该项为必填，表示媒体处理点播存储输出位置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VODOutputStorage?: VODOutputStorage
}

/**
 * DeletePersonSample请求参数结构体
 */
export interface DeletePersonSampleRequest {
  /**
   * 素材 ID。
   */
  PersonId: string
}

/**
 * DeleteProject返回参数结构体
 */
export interface DeleteProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音识别片段。
 */
export interface AiRecognitionTaskAsrWordsSegmentItem {
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
}

/**
 * DescribeStreamLinkFlowRealtimeStatus返回参数结构体
 */
export interface DescribeStreamLinkFlowRealtimeStatusResponse {
  /**
   * 查询时间，单位s。
   */
  Timestamp?: number
  /**
   * 实时数据信息列表。
   */
  Datas?: Array<FlowRealtimeStatusItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ParseLiveStreamProcessNotification返回参数结构体
 */
export interface ParseLiveStreamProcessNotificationResponse {
  /**
   * 直播流处理结果类型，包含：
<li>AiReviewResult：内容审核结果；</li>
<li>AiRecognitionResult：内容识别结果；</li>
<li>LiveRecordResult：直播录制结果；</li>
<li>AiQualityControlResult：媒体质检结果；</li>
<li>AiAnalysisResult：内容分析结果；</li>
<li>AiSmartSubtitleResult：智能字幕结果；</li>
<li>ProcessEof：直播流处理结束。</li>
   */
  NotificationType?: string
  /**
   * 视频处理任务 ID。
   */
  TaskId?: string
  /**
   * 直播流处理错误信息，当 NotificationType 为 ProcessEof 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessEofInfo?: LiveStreamProcessErrorInfo
  /**
   * 内容审核结果，当 NotificationType 为 AiReviewResult 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiReviewResultInfo?: LiveStreamAiReviewResultInfo
  /**
   * 内容识别结果，当 NotificationType 为 AiRecognitionResult 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiRecognitionResultInfo?: LiveStreamAiRecognitionResultInfo
  /**
   * 内容分析结果，当 NotificationType 为 AiAnalysisResult 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiAnalysisResultInfo?: LiveStreamAiAnalysisResultInfo
  /**
   * 媒体质检结果，当 NotificationType 为 AiQualityControlResult 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiQualityControlResultInfo?: LiveStreamAiQualityControlResultInfo
  /**
   * 直播录制结果，当 NotificationType 为 LiveRecordResult 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveRecordResultInfo?: LiveStreamRecordResultInfo
  /**
   * 智能字幕结果，当 NotificationType 为 AiSmartSubtitleResult 时有效。
   */
  AiSmartSubtitleResultInfo?: LiveStreamAiSmartSubtitleResultInfo
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。
   */
  SessionContext?: string
  /**
   * - 过期时间，事件通知签名过期 UNIX 时间戳。 - 来自媒体处理的消息通知默认过期时间是10分钟，如果一条消息通知中的 Timestamp 值所指定的时间已经过期，则可以判定这条通知无效，进而可以防止网络重放攻击。 - Timestamp 的格式为十进制 UNIX 时间戳，即从1970年01月01日（UTC/GMT 的午夜）开始所经过的秒数。
   */
  Timestamp?: number
  /**
   * 事件通知安全签名 Sign = MD5（Timestamp + NotifyKey）。说明：媒体处理把Timestamp 和 TaskNotifyConfig 里面的NotifyKey 进行字符串拼接后通过 MD5 计算得出 Sign 值，并将其放在通知消息里，您的后台服务器在收到通知消息后可以根据同样的算法确认 Sign 是否正确，进而确认消息是否确实来自媒体处理后台。
   */
  Sign?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能分析通用结果类型
 */
export interface AiAnalysisTaskGenericResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>SUCCESS： 成功</li><li>FAIL： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>错误码，0：成功，其他值：失败。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>智能分析任务输入。</p>
   */
  Input?: AiAnalysisTaskGenericInput
  /**
   * <p>智能分析任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskGenericOutput
}

/**
 * DescribeVideoDatabaseEntryTaskDetail请求参数结构体
 */
export interface DescribeVideoDatabaseEntryTaskDetailRequest {
  /**
   * 待查询的任务Id
   */
  TaskId: string
}

/**
 * 智能字幕识别片段。
 */
export interface SmartSubtitleTaskFullTextSegmentItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>识别文本。</p>
   */
  Text?: string
  /**
   * <p>翻译文本。</p>
   */
  Trans?: string
  /**
   * <p>说话人ID</p>
   */
  SpeakerId?: string
}

/**
 * 用户自定义语音审核任务控制参数
 */
export interface UserDefineAsrTextReviewTemplateInfoForUpdate {
  /**
   * 用户自定语音审核任务开关，可选值：
<li>ON：开启自定义语音审核任务；</li>
<li>OFF：关闭自定义语音审核任务。</li>
   */
  Switch?: string
  /**
   * 用户自定义语音过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义语音关键词素材时需要添加对应标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * CreateStreamPackageLinearAssemblyProgram请求参数结构体
 */
export interface CreateStreamPackageLinearAssemblyProgramRequest {
  /**
   * <p>Program名称。</p>
   */
  Name: string
  /**
   * <p>绑定的channel。</p>
   */
  AttachedChannel: string
  /**
   * <p>编排的目标source的类型，分直播Live和点播VOD。Tier为Basic时只支持VOD，Tier为Standard时支持Live和VOD</p>
   */
  SourceType?: string
  /**
   * <p>关联的source location。</p>
   */
  SourceLocationId?: string
  /**
   * <p>关联的直播or点播，source名称，location下全局唯一。</p>
   */
  SourceName?: string
  /**
   * <p>PlaybackConf。</p>
   */
  PlaybackConf?: PlaybackInfoReq
  /**
   * <p>AdBreaks，只有source类型为Vod时有效。</p>
   */
  AdBreaks?: Array<AdBreakInfo>
  /**
   * <p>VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持</p>
   */
  VodAcquisitionMethod?: string
}

/**
 * SourceLocation垫片配置。
 */
export interface SegmentDeliverInfo {
  /**
   * 默认内容源地址。
   */
  DefaultSegmentUrl?: string
  /**
   * 自定义服务器地址。
   */
  NameServers?: Array<NameServer>
}

/**
 * 视频内容识别输入参数类型
 */
export interface AiRecognitionTaskInput {
  /**
   * 视频智能识别模板 ID 。
   */
  Definition: number
  /**
   * 用户扩展字段，一般场景不用填。
   */
  UserExtPara?: string
}

/**
 * 智能字幕识别结果。
 */
export interface SmartSubtitleTaskTextResultOutput {
  /**
   * <p>智能字幕识别片段列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentSet?: Array<SmartSubtitleTaskFullTextSegmentItem>
  /**
   * <p>识别字幕结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecognizeSubtitleResult?: Array<SubtitleResult>
  /**
   * <p>翻译字幕结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransSubtitleResult?: Array<SubtitleResult>
  /**
   * <p>字幕文件存储位置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 智能按帧标签结果类型
 */
export interface AiAnalysisTaskFrameTagResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>智能按帧标签任务输入。</p>
   */
  Input?: AiAnalysisTaskFrameTagInput
  /**
   * <p>智能按帧标签任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskFrameTagOutput
}

/**
 * HLS配置参数
 */
export interface HLSConfigureInfo {
  /**
   * 单个 TS 文件时长，单位：秒，取值范围 5-30 秒。

不填默认为 30 秒。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ItemDuration?: number
  /**
   * 录制周期，单位：秒，取值范围 10 分钟到  12 小时。

不填默认为 10分钟（3600 秒）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Interval?: number
  /**
   * 续录等待时间，单位：秒。取值范围为60秒-1800秒。
不填默认为0（不启用续录）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContinueTimeout?: number
}

/**
 * 音频流配置参数
 */
export interface AudioTemplateInfo {
  /**
   * <p>音频流的编码格式。<br>当不需要对音频进行转码时，可选值为：</p><li>copy。</li>当外层参数 Container 为 mp3 时，可选值为：<li>mp3。</li>当外层参数 Container 为 ogg 或 flac 时，可选值为：<li>flac。</li>当外层参数 Container 为 m4a 时，可选值为：<li>aac；</li><li>ac3。</li>当外层参数 Container 为 mp4 或 flv 时，可选值为：<li>aac：更适合 mp4；</li><li>mp3：更适合 flv；</li><li>mp2。</li>当外层参数 Container 为 hls 时，可选值为：<li>aac；</li><li>mp3;</li><li>eac3：自适应转码音轨合并时使用。</li>当外层参数 Container 为 wav时，可选值为：<li>pcm16, pcm24；</li>
   */
  Codec: string
  /**
   * <p>音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。<br>当取值为 0，表示音频码率和原始音频保持一致。<br>注意：如果使用自适应转码音轨合并TrackChannelInfo参数，取值范围：<br>1）、不能填0；<br>2）、Codec为：aac时，取值范围：[26, 256];<br>3）、Codec为：ac3时，取值范围：[26, 640];<br>4)、Codec为：eac3时，取值范围：[26, 6144]，备注：当SampleRate为44100HZ，最大值为：5644，当SampleRate为48000HZ，最大值为：6144，</p>
   */
  Bitrate: number
  /**
   * <p>音频流的采样率，不同编码标准支持的采样率选项不同。填0代表使用源音频的采样率数值。<br>详细参考<a href="https://cloud.tencent.com/document/product/862/77166#f3b039f1-d817-4a96-b4e4-90132d31cd53">音频采样率支持范围文档</a><br>单位：Hz<br>注意：请确保源音频流的采样率在上述选项范围内，否则可能导致转码失败！</p>
   */
  SampleRate: number
  /**
   * <p>音频通道方式，可选值：</p><li>0：声道数随源</li><li>1：单通道</li><li>2：双通道</li><li>6：5.1声道</li>当媒体的封装格式是音频格式（mp3）时，声道数不允许设为5.1声道。<p>默认值：2。<br>注意：设置音频声道随源时，如果转码音频编码格式不支持当前声道，转码任务可能会失败。</p>
   */
  AudioChannel?: number
  /**
   * <p>合并音轨信息。<br>注意：此字段只是自适应转码生效，</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrackChannelInfo?: AudioTrackChannelInfo
  /**
   * <p>音频轨道语言，比如：chi、eng  注意：（1）遵循 ISO 639-2；（2）仅适用于自适应码流模板；（3）值为 source 表示保留源language</p>
   */
  AudioLanguage?: string
  /**
   * <p>音频轨道名称，比如：中文、English  注意：（1）仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符；（2）仅适用于自适应码流模板；（3）值为source表示保留源name</p>
   */
  AudioName?: string
  /**
   * <p>默认音频轨道。为true时指定当前音轨为默认音轨轨道，最多可指定1条默认轨道。  </p><p>默认值：false</p>
   */
  DefaultTrack?: boolean
}

/**
 * DescribeBatchTaskDetail返回参数结构体
 */
export interface DescribeBatchTaskDetailResponse {
  /**
   * 任务类型，目前取值有：
<li>BatchTask：视频工作流批量处理任务。</li>
   */
  TaskType?: string
  /**
   * 任务状态，取值：
<li>WAITING：等待中；</li>
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 任务的创建时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
  /**
   * 媒体处理任务 ID。
   */
  TaskId?: string
  /**
   * 视频处理任务信息，仅当 TaskType 为 BatchTask，该字段有值。
   */
  BatchTaskResult?: BatchSubTaskResult
  /**
   * 任务的事件通知信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * 任务流的优先级，取值范围为 [-10, 10]。
   */
  TasksPriority?: number
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。
   */
  SessionContext?: string
  /**
   * 扩展信息字段，仅用于特定场景。
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能封面任务控制参数
 */
export interface CoverConfigureInfo {
  /**
   * 智能封面任务开关，可选值：
<li>ON：开启智能封面任务；</li>
<li>OFF：关闭智能封面任务。</li>
   */
  Switch: string
}

/**
 * RecognizeAudio返回参数结构体
 */
export interface RecognizeAudioResponse {
  /**
   * 整段音频的识别结果
   */
  Text?: string
  /**
   * 音频长度，单位秒
   */
  AudioLength?: number
  /**
   * 分句的识别结果
   */
  Sentence?: Array<RecognizeAudioSentence>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频内容识别模板详情
 */
export interface AIRecognitionTemplateItem {
  /**
   * 视频内容识别模板唯一标识。
   */
  Definition?: number
  /**
   * 视频内容识别模板名称。
   */
  Name?: string
  /**
   * 视频内容识别模板描述信息。
   */
  Comment?: string
  /**
   * 人脸识别控制参数。
   */
  FaceConfigure?: FaceConfigureInfo
  /**
   * 文本全文识别控制参数。
   */
  OcrFullTextConfigure?: OcrFullTextConfigureInfo
  /**
   * 文本关键词识别控制参数。
   */
  OcrWordsConfigure?: OcrWordsConfigureInfo
  /**
   * 语音全文识别控制参数。
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfo
  /**
   * 语音翻译控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateConfigure?: TranslateConfigureInfo
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 模板类型，取值范围：
* Preset：系统预置模板；
* Custom：用户自定义模板。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 内容审核 Asr 文字鉴黄任务输入参数类型
 */
export interface AiReviewPornAsrTaskInput {
  /**
   * 鉴黄模板 ID。
   */
  Definition?: number
}

/**
 * 人脸识别结果。
 */
export interface AiRecognitionTaskFaceResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 人脸识别任务输入信息。
   */
  Input?: AiRecognitionTaskFaceResultInput
  /**
   * 人脸识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskFaceResultOutput
}

/**
 * StartStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface StartStreamPackageLinearAssemblyChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyStreamPackageLinearAssemblyProgram返回参数结构体
 */
export interface ModifyStreamPackageLinearAssemblyProgramResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 商品裂变模特信息
 */
export interface CustomModel {
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男性</li><li>female： 女性</li><li>any： 不限</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄范围</p><p>枚举值：</p><ul><li>teen： 青年</li><li>young_adult： 成年</li><li>middle_aged： 中年</li><li>mature： 成熟</li></ul>
   */
  Age?: string
  /**
   * <p>外貌</p><p>枚举值：</p><ul><li>caucasian： 白人</li><li>asian： 亚裔</li><li>latino： 拉丁裔</li><li>african： 非裔</li><li>middle_eastern： 中东</li></ul>
   */
  Appearance?: string
  /**
   * <p>身材</p><p>枚举值：</p><ul><li>slim： 苗条</li><li>standard： 标准</li><li>athletic： 健壮</li><li>chubby： 丰满</li></ul>
   */
  BodyType?: string
}

/**
 * CreateAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface CreateAdaptiveDynamicStreamingTemplateRequest {
  /**
   * 自适应转码格式，取值范围：
<li>HLS，</li>
<li>MPEG-DASH。</li>
   */
  Format: string
  /**
   * 转自适应码流输出子流参数信息，最多输出10路子流。
注意：各个子流的帧率必须保持一致；如果不一致，采用第一个子流的帧率作为输出帧率。
   */
  StreamInfos: Array<AdaptiveStreamTemplate>
  /**
   * 模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 是否禁止视频低码率转高码率，取值范围：
<li>0：否，</li>
<li>1：是。</li>
默认为否。
   */
  DisableHigherVideoBitrate?: number
  /**
   * 是否禁止视频分辨率转高分辨率，取值范围：
<li>0：否，</li>
<li>1：是。</li>
默认为否。
   */
  DisableHigherVideoResolution?: number
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 是否为纯音频，0表示视频模板，1表示纯音频模板
当值为1：
1. StreamInfos.N.RemoveVideo=1
2. StreamInfos.N.RemoveAudio=0
3. StreamInfos.N.Video.Codec=copy
当值为0：
1. StreamInfos.N.Video.Codec不能为copy
2. StreamInfos.N.Video.Fps不能为null
注意：
此值只是区分模板类型，任务使用RemoveAudio和RemoveVideo的值
   */
  PureAudio?: number
  /**
   * 分片类型，可选值： <li>ts-segment：HLS+TS 切片</li> <li>ts-byterange：HLS+TS byte range</li> <li>mp4-segment：HLS+MP4 切片</li> <li>mp4-byterange：HLS/DASH+MP4 byte range</li> <li>ts-packed-audio：HLS+TS+Packed Audio 切片</li> <li>mp4-packed-audio：HLS+MP4+Packed Audio 切片</li> <li>ts-ts-segment：HLS+TS+TS 切片</li> <li>ts-ts-byterange：HLS+TS+TS byte range</li> <li>mp4-mp4-segment：HLS+MP4+MP4 切片</li> <li>mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range</li> <li>ts-packed-audio-byterange：HLS+TS+Packed Audio byte range</li> <li>mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range</li> 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-byterange或mp4-mp4-byterange。
   */
  SegmentType?: string
}

/**
 * LLM 大模型单个检测项的聚合结果
 */
export interface LLMDetectionResultItem {
  /**
   * <p>检测分类。</p><p>枚举值：</p><ul><li>AIGCQualityCharacteristics： AIGC 质量特征</li></ul>
   */
  Category?: string
  /**
   * <p>检测分组。</p><p>枚举值：</p><ul><li>AIGCAuthenticity： AIGC 真实性，包括人体合理性、物理合理性、跨帧一致性等</li><li>AIGCTechQuality： AIGC 技术质量，包括画幅、黑边、强行竖屏等</li></ul>
   */
  Group?: string
  /**
   * <p>检测类型名称。</p><p>枚举值：</p><ul><li>BodyPoseCheck： 人体姿态合理性，属于 AIGCAuthenticity</li><li>BodyDetailCheck： 人体细节合理性，包括手指数、五官对称等，属于 AIGCAuthenticity</li><li>PhysicRulesCheck： 物理规律合理性，包括透视、光影、重力等，属于 AIGCAuthenticity</li><li>ObjectConsistencyCheck： 跨帧物体一致性，属于 AIGCAuthenticity</li><li>FormatCheck： 画幅、黑边、强行竖屏等格式问题，属于 AIGCTechQuality</li></ul>
   */
  Type?: string
  /**
   * <p>整体质量得分，范围 [0, 100]，越高越好。</p>
   */
  Score?: number
  /**
   * <p>判断置信度，范围 [0, 100]，越高表示越确定。</p>
   */
  Confidence?: number
  /**
   * <p>检测发现的问题列表，无问题时为空。</p>
   */
  IssueSet?: Array<LLMDetectionIssue>
}

/**
 * ChangeVoice请求参数结构体
 */
export interface ChangeVoiceRequest {
  /**
   * <p>待转换音频base64编码</p>
   */
  AudioData?: string
  /**
   * <p>待转换音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>输出相关参数</p>
   */
  Output?: SyncDubbingOutputOption
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 创建的输入RTMP拉流的配置信息。
 */
export interface CreateInputRTMPPullSettings {
  /**
   * RTMP源站的源站地址，有且只能有一个。
   */
  SourceAddresses: Array<RTMPPullSourceAddress>
}

/**
 * 画面涉敏任务控制参数。
 */
export interface TerrorismImgReviewTemplateInfoForUpdate {
  /**
   * <p>画面涉敏任务开关，可选值：</p><li>ON：开启画面涉敏任务；</li><li>OFF：关闭画面涉敏任务。</li>
   */
  Switch?: string
  /**
   * <p>画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>guns：武器枪支；</li><li>crowd：人群聚集；</li><li>bloody：血腥画面；</li><li>police：警察部队；</li><li>banners：涉敏旗帜；</li><li>militant：武装分子；</li><li>explosion：爆炸火灾；</li><li>terrorists：涉敏人物；</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * type FailOverOption struct 
{ FailOverType string json:"FailOverType" // 新增 冷/热备 COLDSTANDBY、HOTSTANDBY }
 */
export interface FailOverOption {
  /**
   * 热备
   */
  FailOverType?: string
}

/**
 * 音频超分配置
 */
export interface AudioSRConfig {
  /**
   * <p>能力配置开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>音频超分类型</p><p>枚举值：</p><ul><li>premium_hd： 臻品高清版</li><li>premium_master： 臻品母带版</li></ul><p>默认值：premium_hd</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>目标采样率</p><p>枚举值：</p><ul><li>44100： 44.1kHz</li><li>48000： 48kHz</li><li>64000： 64kHz</li><li>88200： 88.2kHz</li><li>96000： 96kHz</li><li>192000： 192kHz</li></ul><p>默认值：48000</p><p>其中 192kHz 仅臻品母带版才可以使用</p>
   */
  Value?: number
}

/**
 * 图片水印模板输入参数
 */
export interface RawImageWatermarkInput {
  /**
   * 水印图片的输入内容。支持 jpeg、png 图片格式。
   */
  ImageContent: MediaInputInfo
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>
默认值：10%。
   */
  Width?: string
  /**
   * 水印的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。</li>
默认值：0px，表示 Height 按照原始水印图片的宽高比缩放。
   */
  Height?: string
  /**
   * 水印重复类型。使用场景：水印为动态图像。取值范围：
<li>once：动态水印播放完后，不再出现；</li>
<li>repeat_last_frame：水印播放完后，停留在最后一帧；</li>
<li>repeat：水印循环播放，直到视频结束（默认值）。</li>
   */
  RepeatType?: string
}

/**
 * 图像通用物体擦除配置
 */
export interface ImageEraseObjectConfig {
  /**
   * <p>能力配置开关，可选值：</p><p>ON：开启；<br>OFF：关闭。<br>默认值：ON。</p>
   */
  Switch?: string
  /**
   * <p>涂抹擦除的mask文件输入信息</p>
   */
  MaskInfo?: MediaInputInfo
  /**
   * <p>不同擦除能力的模型档位，可选值：</p><p>枚举值：</p><p>erase-lite： 偏向擦除速度和性价比<br>erase-flash： 偏向擦除效果</p>
   */
  Model?: string
  /**
   * <p>当需要进行场景化自动擦除，设定需要擦除的对象。</p>
   */
  ErasePrompt?: string
}

/**
 * 爆款复刻 AIGC 生视频相关参数
 */
export interface CloneViralAIGC {
  /**
   * <p>视频时长</p><p>取值范围：[4, 30]</p><p>指定时取值范围随档位不同：flash 为 4-15, pro 为 4-30。</p>
   */
  Duration?: number
  /**
   * <p>宽高比。可选 9:16、16:9、3:4、4:3、1:1、21:9、adaptive（自适应参考视频，flash 档不支持）。</p>
   */
  AspectRatio?: string
  /**
   * <p>分辨率。支持720p（默认）/1080p</p>
   */
  Resolution?: string
  /**
   * <p>模式。可选 pro（专业版）、 flash（高级版，默认）</p>
   */
  ModelTier?: string
  /**
   * <p>深度估计结果是否含音频， 默认不含</p>
   */
  DepthWithAudio?: boolean
}

/**
 * 多视角图生 3D 场景下，MultiViewImages 数组中的单个视角。
 */
export interface ViewImage {
  /**
   * <p>视角类型</p><p>枚举值：</p><ul><li>front： 正视图（必填）</li><li>back： 背视图</li><li>left： 左视图</li><li>right： 右视图</li><li>top： 顶视图</li><li>bottom： 底视图</li><li>left_front： 左前 45 度</li><li>right_front： 右前 45 度</li></ul><p>MultiViewImages 数组长度 2 至 8；必须包含 front 视角；除 front 外至少提供 1 个其他视角；同一 ViewType 不允许重复；每项必须提供 ViewImageUrl。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ViewType: string
  /**
   * <p>图片 URL（http/https）。支持 jpeg / jpg / png / webp，要求分辨率大于 128x128、大小小于 10MB；不支持 Base64。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ViewImageUrl: string
}

/**
 * DescribeImageSpriteTemplates请求参数结构体
 */
export interface DescribeImageSpriteTemplatesRequest {
  /**
   * 雪碧图模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 雪碧图模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * AI配音结果信息
 */
export interface AIDubbingTaskOutput {
  /**
   * <p>基于画面提取的字幕文件路径。</p>
   */
  OriginSubtitlePath?: string
  /**
   * <p>基于画面提取的字幕翻译文件路径。</p>
   */
  TranslateSubtitlePath?: string
  /**
   * <p>音色克隆后的视频文件地址</p>
   */
  VoiceClonedVideo?: string
  /**
   * <p>音色克隆的标注文件地址</p>
   */
  VoiceClonedMarkFile?: string
  /**
   * <p>视频输出路径。</p>
   */
  VideoPath?: string
  /**
   * <p>基于画面提取的字幕文件FileId。</p>
   */
  OriginSubtitleFileId?: string
  /**
   * <p>基于画面提取的字幕翻译文件FileId    。</p>
   */
  TranslateSubtitleFileId?: string
  /**
   * <p>标记文件路径。</p>
   */
  SpeakerPath?: string
  /**
   * <p>标记文件Fileid。</p>
   */
  SpeakerFileId?: string
  /**
   * <p>擦除视频输出FileId。</p>
   */
  EraseVideoFileId?: string
  /**
   * <p>擦除视频输出路径。</p>
   */
  EraseVideoPath?: string
  /**
   * <p>译文配音音频文件路径。</p>
   */
  DstAudioPath?: string
  /**
   * <p>译文配音音频文件FileId。</p>
   */
  DstAudioFileId?: string
  /**
   * <p>音色克隆编辑信息</p><p>用于音色克隆二次修改的编辑信息</p>
   */
  DubbingEditInfoUrl?: string
  /**
   * <p>擦除的字幕位置。<strong>注意</strong>：仅对字幕提取且开启返回字幕位置时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitlePos?: SubtitlePosition
  /**
   * <p>AI配音任务输出文件的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 商品裂变任务信息
 */
export interface FissionTaskInfo {
  /**
   * <p>视频输出时长</p><p>取值范围：[4, 15]</p><p>单位：秒</p><p>默认值：15</p>
   */
  Duration?: number
  /**
   * <p>模型档位</p><p>枚举值：</p><ul><li>standard： 标准版</li><li>flagship： 旗舰版</li></ul>
   */
  ModelTier?: string
  /**
   * <p>视频画面比例</p><p>枚举值：</p><ul><li>9:16： 9:16</li><li>16:9： 16:9</li><li>1:1： 1:1</li><li>3:4： 3:4</li><li>4:3： 4:3</li></ul>
   */
  Ratio?: string
  /**
   * <p>输出分辨率</p><p>枚举值：</p><ul><li>720p： 720p</li><li>1080p： 1080p</li><li>2k： 2k</li><li>4k： 4k</li></ul>
   */
  Resolution?: string
  /**
   * <p>目标市场</p><p>枚举值：</p><ul><li>north_america： 北美</li><li>europe： 欧洲</li><li>china： 中国</li><li>japan： 日本</li><li>korea： 韩国</li><li>southeast_asia： 东南亚</li><li>brazil： 巴西</li><li>global： 全球</li><li>other： 其他</li></ul><p>影响默认出镜模特族裔与本地化风格；未指定 CustomModel 时按市场自动决定人种</p>
   */
  Market?: string
  /**
   * <p>口播/字幕语言</p><p>枚举值：</p><ul><li>english： 英文</li><li>chinese： 中文</li><li>japanese： 日语</li><li>korean： 韩语</li><li>spanish： 西班牙语</li><li>portuguese： 葡萄牙语</li><li>music_only： 纯音乐无口播</li></ul>
   */
  Language?: string
  /**
   * <p>视频类型</p><p>枚举值：</p><ul><li>ugc： UGC种草</li><li>talk： 产品口播</li><li>display： 产品展示（纯商品、无人声）</li><li>unboxing： 开箱分享</li><li>reaction： 反应展示</li></ul>
   */
  VideoType?: string
  /**
   * <p>裂变数量</p><p>取值范围：[0, 1]</p><p>单位：个</p>
   */
  SplitCount?: number
  /**
   * <p>定制出镜模特</p>
   */
  CustomModel?: CustomModel
}

/**
 * 查询Event的配置信息。
 */
export interface DescribeEvent {
  /**
   * Event的名称。
   */
  EventName: string
  /**
   * Event的Id，唯一标识一个event。
   */
  EventId: string
  /**
   * Event创建时间，格式为yyyy-MM-ddTHH:mm:ssZ。
   */
  CreateTime: string
  /**
   * Event的描述。
   */
  Description: string
  /**
   * Event的状态信息
0：未运行
1：运行中
   */
  Status: number
  /**
   * Event关联的Flow列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AttachedFlowGroup: Array<DescribeFlowId>
}

/**
 * 文字水印模板
 */
export interface TextWatermarkTemplateInputForUpdate {
  /**
   * 字体类型，目前可以支持两种：
<li>simkai.ttf：可以支持中文和英文；</li>
<li>arial.ttf：仅支持英文。</li>
   */
  FontType?: string
  /**
   * 字体大小，格式：Npx，N 为数值。N的取值范围：[0,1] 和 [8, 4096]
   */
  FontSize?: string
  /**
   * 字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。
   */
  FontColor?: string
  /**
   * 文字透明度，取值范围：(0, 1]
<li>0：完全透明</li>
<li>1：完全不透明</li>
   */
  FontAlpha?: number
  /**
   * 文字内容，长度不超过100个字符。
   */
  TextContent?: string
}

/**
 * 字幕翻译输出结果
 */
export interface SubtitleTransResultItem {
  /**
   * <p>翻译标识：</p><ul><li>Success</li><li>Error</li></ul>
   */
  Status?: string
  /**
   * <p>源语言（如&quot;en&quot;）</p>
   */
  TransSrc?: string
  /**
   * <p>目标语言（如&quot;zh&quot;）</p>
   */
  TransDst?: string
  /**
   * <p>字幕文件地址</p>
   */
  Path?: string
  /**
   * <p>翻译字幕压制视频路径。</p>
   */
  SubtitleEmbedPath?: string
  /**
   * <p>字幕文件FileId。</p>
   */
  SubtitleFileId?: string
  /**
   * <p>翻译字幕压制视频FileId</p>
   */
  SubtitleEmbedFileId?: string
}

/**
 * 内容审核 Ocr 文字敏感任务输入参数类型
 */
export interface AiReviewTerrorismOcrTaskInput {
  /**
   * 模板 ID。
   */
  Definition: number
}

/**
 * 外挂音频。
 */
export interface AddOnAudio {
  /**
   * <p>音频文件输入信息。注意：（1）音频流的编码格式支持：aac、ac3、eac3、flac、opus和mp3；（2）当转自适应码流模板中设置的切片类型为ts的时候，音频流的编码格式不能为flac。</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>音轨名称，如：中文、English。注意：仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符。</p>
   */
  AudioName?: string
  /**
   * <p>音轨语言，如：chi、eng，遵循 ISO 639-2</p>
   */
  AudioLanguage?: string
  /**
   * <p>默认音频轨道。为true时指定当前音频为默认音频轨道，最多可指定1条默认音频轨道。</p><p>默认值：false</p>
   */
  DefaultTrack?: boolean
}

/**
 * 文本关键词识别输入。
 */
export interface AiRecognitionTaskOcrWordsResultInput {
  /**
   * 文本关键词识别模板 ID。
   */
  Definition?: number
}

/**
 * 线性组装频道垫片配置。
 */
export interface SlateInfo {
  /**
   * source location的ID。
   */
  SourceLocationId?: string
  /**
   * 对应的vod垫片内容源名称。
   */
  VodSourceName?: string
}

/**
 * DeleteWorkflow返回参数结构体
 */
export interface DeleteWorkflowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 传输流媒体的音频数据。
 */
export interface FlowMediaAudio {
  /**
   * 帧率。
   */
  Fps: number
  /**
   * 码率，单位是bps。
   */
  Rate: number
  /**
   * 音频Pid。
   */
  Pid: number
  /**
   * 标志同一次推流。
   */
  SessionId: string
}

/**
 * 智能成片任务输入类型
 */
export interface AiAnalysisTaskReelInput {
  /**
   * <p>智能成片模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 生图任务。
 */
export interface CreateImageConfig {
  /**
   * <p>生图模型</p><p>枚举值：</p><ul><li>scene-image-lite： 场景生图 lite 模型</li></ul>
   */
  Model: string
  /**
   * <p>生图指令</p>
   */
  Prompt: string
  /**
   * <p>输出图片的分辨率，可取值：1K/2K/4K。</p><p>默认值：1K</p>
   */
  Resolution?: string
  /**
   * <p>输出图片的宽高比，可取值：</p><ul><li>1:1</li><li>2:3</li><li>3:2</li><li>3:4</li><li>4:3</li><li>4:5</li><li>5:4</li><li>9:16</li><li>16:9</li></ul><p>默认值：1:1</p>
   */
  AspectRatio?: string
  /**
   * <p>附加参数。</p>
   */
  AdditionalParameters?: string
}

/**
 * DeleteStreamPackageLinearAssemblyProgram请求参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramRequest {
  /**
   * Program id。
   */
  Id: string
}

/**
 * 质检异常项。
 */
export interface QualityControlResult {
  /**
   * 异常类型，取值范围：
Jitter：抖动，
Blur：模糊，
LowLighting：低光照，
HighLighting：过曝，
CrashScreen：花屏，
BlackWhiteEdge：黑白边，
SolidColorScreen：纯色屏，
Noise：噪点，
Mosaic：马赛克，
QRCode：二维码，
AppletCode：小程序码，
BarCode：条形码，
LowVoice：低音，
HighVoice：爆音，
NoVoice：静音，
LowEvaluation：视频无参考评分（MOS）低于阈值，
AudioEvaluation：音频无参考评分（MOS）低于阈值，
AudioNoise：音频噪声。
   */
  Type?: string
  /**
   * 质检结果项。
   */
  QualityControlItems?: Array<QualityControlItem>
}

/**
 * 图片处理图层融合配置
 */
export interface AiComposeConfig {
  /**
   * <p>能力配置开关。</p><li>ON：开启（默认值）；</li><li>OFF：关闭。</li>
   */
  Switch?: string
  /**
   * <p>合成模型。可选值：compose-1.0-lite（默认值，可不传）。</p>
   */
  Model?: string
  /**
   * <p>画布定义。可省略：省略时取 ZIndex 最小的图层（底层图层）的自然尺寸。</p>
   */
  Canvas?: ImageComposeCanvas
  /**
   * <p>图层列表，图层的唯一来源。至少 1 层、最多 20 层。</p>
   */
  Layers?: Array<ImageComposeLayer>
}

/**
 * HDR配置
 */
export interface HdrConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>HDR10</li>
<li>HLG</li>
默认值：HDR10。
注意：video的编码方式需要为h264或h265；
注意：视频编码位深为10。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 智能扩图配置。
 */
export interface AiExpansionConfig {
  /**
   * <p>能力配置开关，可选值：  ON：开启； OFF：关闭。 默认值：ON。</p>
   */
  Switch?: string
  /**
   * <p>扩图目标比例，需与 Width 或 Height 之一搭配使用，用于推算另一边（Width、Height 都指定时忽略）</p><p>入参限制：当前支持&quot;1:1&quot; &quot;3:2&quot; &quot;2:3&quot; &quot;3:4&quot; &quot;4:3&quot; &quot;4:5&quot; &quot;5:4&quot; &quot;9:16&quot; &quot;16:9&quot; &quot;21:9&quot;</p>
   */
  AspectRatio?: string
  /**
   * <p>目标宽度，需与 Height 或 AspectRatio 搭配使用。 宽、高中较短的一边不能超过 2048（最大 4096×2048）</p><p>取值范围：[128, 4096]</p>
   */
  Width?: number
  /**
   * <p>目标高度。需与 Width 或 AspectRatio 搭配使用。 宽、高中较短的一边不能超过 2048（最大 4096×2048）</p><p>取值范围：[128, 4096]</p>
   */
  Height?: number
}

/**
 * 智能描述信息
 */
export interface MediaAiAnalysisDescriptionItem {
  /**
   * 智能描述。
   */
  Description?: string
  /**
   * 智能描述的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
  /**
   * 智能描述标题
   */
  Title?: string
  /**
   * 智能描述关键词
   */
  Keywords?: Array<string>
  /**
   * 分段结果。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Paragraphs?: Array<AiParagraphInfo>
  /**
   * 摘要思维导图地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  MindMapUrl?: string
  /**
   * 摘要思维导图路径。
   */
  MindMapPath?: string
  /**
   * 视频字幕文件路径。
   */
  SubtitlePath?: string
  /**
   * 摘要文件存储位置。
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 编排任务信息
 */
export interface ScheduleTask {
  /**
   * <p>编排任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务流状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>源异常时返回对应异常Message，否则请使用各个具体任务的 Message。</p>
   */
  Message?: string
  /**
   * <p>媒体处理的目标文件信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputInfo?: MediaInputInfo
  /**
   * <p>原始视频的元信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * <p>编排任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActivityResultSet?: Array<ActivityResult>
}

/**
 * 查询输入的RIST配置信息。
 */
export interface DescribeInputRISTSettings {
  /**
   * RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。
   */
  Mode?: string
  /**
   * RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。
   */
  Profile?: string
  /**
   * RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120
   */
  Buffer?: number
}

/**
 * CreateStreamLinkEvent请求参数结构体
 */
export interface CreateStreamLinkEventRequest {
  /**
   * 事件名称。
   */
  EventName: string
  /**
   * 事件描述。
   */
  Description?: string
}

/**
 * dubbing任务翻译配置
 */
export interface DubbingSubtitleConfig {
  /**
   * <p>字幕来源。</p><p>枚举值：</p><ul><li>OCR： OCR文本识别，识别视频画面上的文本。</li><li>ASR： ASR语音识别，识别视频语音对话。</li><li>External： 外部字幕文件，提供原文/译文字幕URL。</li></ul>
   */
  SubtitleSource?: string
  /**
   * <p>使用ASR辅助OCR。</p><p>枚举值：</p><ul><li>ON： 开启使用ASR辅助OCR。</li><li>OFF： 不开启使用ASR辅助OCR。</li></ul><p>默认值：OFF</p><p>仅 SubtitleSource=OCR 时允许设为 ON</p>
   */
  AsrAssistOcr?: string
  /**
   * <p>擦除原字幕。</p><p>枚举值：</p><ul><li>ON： 擦除原字幕。</li><li>OFF： 保留原字幕。</li></ul><p>默认值：OFF</p><p>SubtitleSource=External 时不允许设为 ON</p>
   */
  EraseOriginalSubtitle?: string
  /**
   * <p>字幕位置信息。</p>
   */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig
}

/**
 * CreatePersonSample请求参数结构体
 */
export interface CreatePersonSampleRequest {
  /**
   * 素材名称，长度限制：20 个字符。
   */
  Name: string
  /**
   * 素材应用场景，可选值：
1. Recognition：用于内容识别，等价于 Recognition.Face。
2. Review：用于不适宜内容识别，等价于 Review.Face。
3. All：包含以上全部，等价于 1+2。
   */
  Usages: Array<string>
  /**
   * 素材描述，长度限制：1024 个字符。
   */
  Description?: string
  /**
   * 素材图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串，仅支持 jpeg、png 图片格式。数组长度限制：5 张图片。
注意：图片必须是单人像五官较清晰的照片，像素不低于 200*200。
   */
  FaceContents?: Array<string>
  /**
   * 素材标签<li>数组长度限制：20 个标签；</li><li>单个标签长度限制：128 个字符。</li>
   */
  Tags?: Array<string>
}

/**
 * 图片任务输入参数
 */
export interface ImageTaskInput {
  /**
   * <p>图片编码配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EncodeConfig?: ImageEncodeConfig
  /**
   * <p>图片增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: ImageEnhanceConfig
  /**
   * <p>图片擦除配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EraseConfig?: ImageEraseConfig
  /**
   * <p>盲水印配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlindWatermarkConfig?: BlindWatermarkConfig
  /**
   * <p>美颜配置。</p>
   */
  BeautyConfig?: BeautyConfig
  /**
   * <p>图片基础转换能力。</p>
   */
  TransformConfig?: ImageTransformConfig
  /**
   * <p>Ai 换装配置。</p>
   */
  AiTryOnConfig?: AiTryOnConfig
  /**
   * <p>Ai套图配置。</p>
   */
  AiPosterSuiteConfig?: AiPosterSuiteConfig
  /**
   * <p>生图任务配置</p>
   */
  CreateImageConfig?: CreateImageConfig
  /**
   * <p>Ai抠图配置</p>
   */
  AiCutoutConfig?: AiCutoutConfig
  /**
   * <p>Ai扩图配置</p>
   */
  AiExpansionConfig?: AiExpansionConfig
  /**
   * <p>Ai分镜拆解配置</p>
   */
  AiStoryboardConfig?: AiStoryboardConfig
  /**
   * <p>图片理解配置</p>
   */
  UnderstandImageConfig?: UnderstandImageConfig
  /**
   * <p>图片质量评估配置</p>
   */
  ImageQualityConfig?: ImageQualityConfig
  /**
   * <p>图层融合配置。</p>
   */
  AiComposeConfig?: AiComposeConfig
  /**
   * <p>图层分离配置。</p>
   */
  AiDecomposeConfig?: AiDecomposeConfig
}

/**
 * 查询输出的HLS拉流URL信息。
 */
export interface DescribeOutputHLSPullServerUrl {
  /**
   * HLS拉流地址的Url。
   */
  Url: string
}

/**
 * DescribeStreamLinkFlowSRTStatistics请求参数结构体
 */
export interface DescribeStreamLinkFlowSRTStatisticsRequest {
  /**
   * 传输流ID。
   */
  FlowId: string
  /**
   * 输入或输出类型，可选[input|output]。
   */
  Type: string
  /**
   * 输入或输出Id。
   */
  InputOutputId: string
  /**
   * 主通道或备通道，可选[0|1]。
   */
  Pipeline: string
  /**
   * 统计的开始时间，默认为前一小时，最多支持查询近7天。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  StartTime: string
  /**
   * 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  EndTime: string
  /**
   * 查询间隔，可选[5s|1min|5min|15min]。
   */
  Period: string
  /**
   * 对端客户端或者服务端的IP地址
   */
  RemoteIp?: string
}

/**
 * 智能封面信息
 */
export interface MediaAiAnalysisCoverItem {
  /**
   * 智能封面存储路径。
   */
  CoverPath?: string
  /**
   * 智能封面的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
}

/**
 * 媒体处理 COS 对象信息。
 */
export interface CosInputInfo {
  /**
   * 媒体处理对象文件所在的 COS Bucket 名，如 TopRankVideo-125xxx88。
   */
  Bucket: string
  /**
   * 媒体处理对象文件所在的 COS Bucket 所属园区，如 ap-chongqing。
   */
  Region: string
  /**
   * 媒体处理对象文件的输入路径，如`/movie/201907/WildAnimal.mov`。
   */
  Object: string
}

/**
 * CreateSchedule返回参数结构体
 */
export interface CreateScheduleResponse {
  /**
   * <p>编排 ID。</p>
   */
  ScheduleId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模型调用的 token 用量统计。
 */
export interface ModelChatCompletionUsage {
  /**
   * <p>输入 token 数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PromptTokens?: number
  /**
   * <p>输出 token 数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompletionTokens?: number
  /**
   * <p>总 token 数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalTokens?: number
}

/**
 * 频道线性组装program信息。
 */
export interface LinearAssemblyProgramInfo {
  /**
   * <p>program名称。</p>
   */
  Name?: string
  /**
   * <p>编排的目标source的类型，分直播和点播。</p>
   */
  SourceType?: string
  /**
   * <p>关联的source location id。</p>
   */
  SourceLocationId?: string
  /**
   * <p>SourceId，唯一标识一个source。</p>
   */
  SourceId?: string
  /**
   * <p>关联的直播or点播，source名称，location下全局唯一。</p>
   */
  SourceName?: string
  /**
   * <p>绑定的channel。</p>
   */
  AttachedChannel?: string
  /**
   * <p>播放配置。</p>
   */
  PlaybackConf?: PlaybackInfo
  /**
   * <p>AdBreaks。</p>
   */
  AdBreaks?: Array<AdBreakInfo>
  /**
   * <p>Id。</p>
   */
  Id?: string
  /**
   * <p>Region。</p>
   */
  Region?: string
  /**
   * <p>SourceLocation名称。</p>
   */
  SourceLocationName?: string
  /**
   * <p>VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持</p>
   */
  VodAcquisitionMethod?: string
}

/**
 * 文本关键词识别输出。
 */
export interface AiRecognitionTaskOcrWordsResultOutput {
  /**
   * 文本关键词识别结果集。
   */
  ResultSet: Array<AiRecognitionTaskOcrWordsResultItem>
}

/**
 * 移除盲水印配置
 */
export interface RemoveBlindWatermarkConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
}

/**
 * ModifyLiveRecordTemplate返回参数结构体
 */
export interface ModifyLiveRecordTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分段信息。
 */
export interface AiParagraphInfo {
  /**
   * 分段摘要
注意：此字段可能返回 null，表示取不到有效值。
   */
  Summary?: string
  /**
   * 分段标题
   */
  Title?: string
  /**
   * 分段关键词
   */
  Keywords?: Array<string>
  /**
   * 分段起始时间点，秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTimeOffset?: number
  /**
   * 分段结束时间点，秒
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTimeOffset?: number
}

/**
 * 音频分离配置
 */
export interface AudioSeparateConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 场景类型，可选值：
<li>normal：人声背景声场景</li>
<li>music：演唱伴奏场景</li>
默认值：normal。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 输出音轨，可选值：
<li>vocal：输出人声</li>
<li>background：应用场景为normal时输出背景声，应用场景为music时输出伴奏</li>
默认值：vocal。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Track?: string
}

/**
 * DeleteAIRecognitionTemplate请求参数结构体
 */
export interface DeleteAIRecognitionTemplateRequest {
  /**
   * 视频内容识别模板唯一标识。
   */
  Definition: number
}

/**
 * Aigc生音频任务，输出的音频信息。
 */
export interface AigcAudioOutputAudioInfo {
  /**
   * <p>音频URl。</p>
   */
  Url?: string
  /**
   * <p>音频时长。</p>
   */
  Duration?: number
}

/**
 * UpdateVoice请求参数结构体
 */
export interface UpdateVoiceRequest {
  /**
   * <p>音色Id</p>
   */
  VoiceId: string
  /**
   * <p>更新音色字段</p>
   */
  VoiceFields: VoiceUpdateFields
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 查询输入的SRT配置信息。
 */
export interface DescribeInputSRTSettings {
  /**
   * SRT模式。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 流Id。
   */
  StreamId?: string
  /**
   * 延迟。
   */
  Latency?: number
  /**
   * 接收延迟。
   */
  RecvLatency?: number
  /**
   * 对端延迟。
   */
  PeerLatency?: number
  /**
   * 对端空闲超时时间。
   */
  PeerIdleTimeout?: number
  /**
   * 解密密钥。
   */
  Passphrase?: string
  /**
   * 密钥长度。
   */
  PbKeyLen?: number
  /**
   * SRT对端地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceAddresses?: Array<SRTSourceAddressResp>
  /**
   * FEC  设置
   */
  FEC?: SRTFECSimpleOptions
}

/**
 * 智能封面结果类型
 */
export interface AiAnalysisTaskCoverResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>智能封面任务输入。</p>
   */
  Input?: AiAnalysisTaskCoverInput
  /**
   * <p>智能封面任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskCoverOutput
}

/**
 * 白模用量汇总
 */
export interface WhiteModelUsage {
  /**
   * <p>上下文输入累计</p>
   */
  InputTokens?: number
  /**
   * <p>原始输入里命中缓存的部分（input_tokens 的子集）</p>
   */
  CachedReadTokens?: number
  /**
   * <p>新写入缓存的部分（input_tokens 的子集）</p>
   */
  CacheWriteTokens?: number
  /**
   * <p>模型输出累计</p>
   */
  OutputTokens?: number
  /**
   * <p>总的上下文累计</p>
   */
  TotalTokens?: number
}

/**
 * 音量美化配置
 */
export interface AudioBeautifyConfig {
  /**
   * <p>能力配置开关，可选值：</p><li>ON：开启；</li><li>OFF：关闭。</li>默认值：ON。
   */
  Switch?: string
  /**
   * <p>类型，可多选，可选值：</p><li>declick：杂音去除</li><li>deesser：齿音压制</li>默认值：declick。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Types?: Array<string>
}

/**
 * TextToSpeech返回参数结构体
 */
export interface TextToSpeechResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>合成音频的base64编码，默认wav格式</p>
   */
  AudioData?: string
  /**
   * <p>合成音频url，有效期24小时</p>
   */
  AudioUrl?: string
  /**
   * <p>扩展信息，json字符串  duration: 结果音频时长，单位秒</p>
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateStreamLinkSecurityGroup请求参数结构体
 */
export interface CreateStreamLinkSecurityGroupRequest {
  /**
   * 安全组名称，限制大小写、数字和下划线，Region下唯一。
   */
  Name: string
  /**
   * 白名单列表，数量限制[1, 10]。
   */
  Whitelist: Array<string>
}

/**
 * DescribeStreamLinkEvent返回参数结构体
 */
export interface DescribeStreamLinkEventResponse {
  /**
   * <p>媒体传输事件的配置信息。</p>
   */
  Info: DescribeEvent
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAiDramaTask返回参数结构体
 */
export interface CreateAiDramaTaskResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateStreamLinkFlow返回参数结构体
 */
export interface CreateStreamLinkFlowResponse {
  /**
   * 创建的Flow信息。
   */
  Info?: DescribeFlow
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于AIGC创作图片时用到的扩展参数信息。
 */
export interface AigcImageExtraParam {
  /**
   * <p>指定所生成视频的宽高比。</p><p>不同模型支持的宽高比:</p><ol><li>Kling 2.1支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。</li><li>Kling 3.0支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。</li><li>Kling 3.0-Omni支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。</li><li>Kling O1支持：16:9、9:16、1:1、4:3、3:4、3:2、2:3、21:9。</li><li>Vidu q2支持：16:9、9:16、1:1、3:4、4:3、21:9、2:3、3:2。</li><li>MJ v7的宽高比需要在 prompt 中进行指定。</li></ol><p>注：具体模型的宽高比参数，可查看相应模型官网获取更完整描述。</p>
   */
  AspectRatio?: string
  /**
   * <p>指定图片输出分辨率。</p><p>支持该参数的模型：<br>支持选择: 720P, 1080P, 2K, 4K。</p><ol><li>wand-vega-image模型支持的分辨率:1K, 2K, 4K。</li></ol>
   */
  Resolution?: string
  /**
   * <p>是否添加图标水印。默认不加。1-添加，0-不添加。</p><p>取值范围：[0, 1]</p><p>默认值：0</p>
   */
  LogoAdd?: number
  /**
   * <p>指定图片的输出格式，支持jpeg, png。</p>
   */
  OutputFormat?: string
}

/**
 * 流状态实时查询接口的SRT信息。
 */
export interface FlowRealtimeStatusSRT {
  /**
   * 延迟，单位为ms。
   */
  Latency: number
  /**
   * RTT，单位为ms。
   */
  RTT: number
  /**
   * 实时发包数或者收包数。
   */
  Packets: number
  /**
   * 丢包率。
   */
  PacketLossRate: number
  /**
   * 重传率。
   */
  RetransmitRate: number
  /**
   * 实时丢包数。
   */
  DroppedPackets: number
  /**
   * 是否加密，On|Off。
   */
  Encryption: string
}

/**
 * DescribeAgentRecordTask返回参数结构体
 */
export interface DescribeAgentRecordTaskResponse {
  /**
   * <p>任务当前状态。 </p><p>枚举值：</p><ul><li>WAITING： 等待中</li><li>RUNNING： 执行中</li><li>SUCCESS： 成功</li><li>FAILED： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>当任务状态为 FAILED 时，返回失败信息。</p>
   */
  ErrorMessage?: string
  /**
   * <p>当任务状态为 SUCCESS 时，返回录制文件Url列表。</p>
   */
  RecordUrls?: Array<string>
  /**
   * <p>直播状态</p><p>枚举值：</p><ul><li>LIVE： 直播中</li><li>PAUSED： 直播暂停</li><li>ENDED： 直播结束</li></ul>
   */
  LiveStatus?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能分类结果信息
 */
export interface AiAnalysisTaskClassificationOutput {
  /**
   * 视频智能分类列表。
   */
  ClassificationSet: Array<MediaAiAnalysisClassificationItem>
}

/**
 * 转推的目标地址信息。
 */
export interface SRTAddressDestination {
  /**
   * <p>目标地址的IP。</p>
   */
  Ip?: string
  /**
   * <p>目标地址的端口。</p>
   */
  Port?: number
}

/**
 * Event管理的Flow列表
 */
export interface DescribeFlowId {
  /**
   * FlowId，唯一标识一个flow。
   */
  FlowId: string
  /**
   * flow所在的区域名称。
   */
  Region: string
}

/**
 * Ocr 文字涉违禁信息
 */
export interface AiReviewProhibitedOcrTaskOutput {
  /**
   * Ocr 文字涉违禁评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字涉违禁结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉违禁嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
}

/**
 * DescribeMDPMPSUserInfo返回参数结构体
 */
export interface DescribeMDPMPSUserInfoResponse {
  /**
   * 用户状态，取值为：
<li> InvalidMpsUser：未开通mps；</li>
<li>Normal：正常 ；</li>
<li> Closed：下线；</li>
<li> Arrearage：欠费停服</li>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamPackageLinearAssemblyPrograms请求参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramsRequest {
  /**
   * Program id列表。
   */
  Ids: Array<string>
}

/**
 * DisassociateSecurityGroup返回参数结构体
 */
export interface DisassociateSecurityGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本全文识别输出。
 */
export interface AiRecognitionTaskOcrFullTextResultOutput {
  /**
   * 文本全文识别结果集。
   */
  SegmentSet: Array<AiRecognitionTaskOcrFullTextSegmentItem>
}

/**
 * 智能精彩片段结果类型
 */
export interface AiAnalysisTaskHighlightResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能精彩片段任务输入。
   */
  Input?: AiAnalysisTaskHighlightInput
  /**
   * 智能精彩片段任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskHighlightOutput
}

/**
 * ProcessLiveStream返回参数结构体
 */
export interface ProcessLiveStreamResponse {
  /**
   * <p>任务 ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编辑/合成任务 元素转场信息。
 */
export interface ComposeTransitionOperation {
  /**
   * 转场类型。

图像的转场操作，用于两个视频片段图像间的转场处理：
<li>ImageFadeInFadeOut：图像淡入淡出。</li>
<li>BowTieHorizontal：水平蝴蝶结。</li>
<li>BowTieVertical：垂直蝴蝶结。</li>
<li>ButterflyWaveScrawler：晃动。</li>
<li>Cannabisleaf：枫叶。</li>
<li>Circle：弧形收放。</li>
<li>CircleCrop：圆环聚拢。</li>
<li>Circleopen：椭圆聚拢。</li>
<li>Crosswarp：横向翘曲。</li>
<li>Cube：立方体。</li>
<li>DoomScreenTransition：幕布。</li>
<li>Doorway：门廊。</li>
<li>Dreamy：波浪。</li>
<li>DreamyZoom：水平聚拢。</li>
<li>FilmBurn：火烧云。</li>
<li>GlitchMemories：抖动。</li>
<li>Heart：心形。</li>
<li>InvertedPageCurl：翻页。</li>
<li>Luma：腐蚀。</li>
<li>Mosaic：九宫格。</li>
<li>Pinwheel：风车。</li>
<li>PolarFunction：椭圆扩散。</li>
<li>PolkaDotsCurtain：弧形扩散。</li>
<li>Radial：雷达扫描。</li>
<li>RotateScaleFade：上下收放。</li>
<li>Squeeze：上下聚拢。</li>
<li>Swap：放大切换。</li>
<li>Swirl：螺旋。</li>
<li>UndulatingBurnOutSwirl：水流蔓延。</li>
<li>Windowblinds：百叶窗。</li>
<li>WipeDown：向下收起。</li>
<li>WipeLeft：向左收起。</li>
<li>WipeRight：向右收起。</li>
<li>WipeUp：向上收起。</li>
<li>ZoomInCircles：水波纹。</li> 
音频的转场操作，用于两个音频片段间的转场处理：
<li>AudioFadeInFadeOut：声音淡入淡出。</li>
   */
  Type: string
}

/**
 * CreateAigcVideoTask返回参数结构体
 */
export interface CreateAigcVideoTaskResponse {
  /**
   * <p>任务创建成功后，返回的任务ID。<br>调用查询接口，轮询获取任务进度及生成结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface ModifyAdaptiveDynamicStreamingTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户自定义语音审核任务控制参数
 */
export interface UserDefineAsrTextReviewTemplateInfo {
  /**
   * 用户自定语音审核任务开关，可选值：
<li>ON：开启自定义语音审核任务；</li>
<li>OFF：关闭自定义语音审核任务。</li>
   */
  Switch: string
  /**
   * 用户自定义语音过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义语音关键词素材时需要添加对应标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 字幕压制模块背景配置
 */
export interface SubtitleBoardConfig {
  /**
   * <p>字幕压制模块背景配置开关，0关闭，1开启，默认0</p>
   */
  SubtitleBoardConfigSwitch?: number
  /**
   * <p>字幕背景底板的x轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[-4096,4096]。- 百分比：N%，N范围：[-100,100]；例如10%表示字幕背景底板x坐标=10%*源视频宽度。默认值：0px。注意：坐标轴原点位于源视频的中轴线底部，字幕底板的基准点在其中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  BoardX?: number
  /**
   * <p>BoardX单位, 0 像素，1百分比，默认为0，像素</p>
   */
  BoardXUnit?: number
  /**
   * <p>字幕背景底板的y轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕背景底板y坐标=10%*源视频高度。不传表示不开启字幕背景底板。注意：坐标轴原点位于源视频的中轴线底部，字幕背景底板的基准点在其中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  BoardY?: number
  /**
   * <p>BoardY单位, 0 像素，1百分比，默认为0，像素</p>
   */
  BoardYUnit?: number
  /**
   * <p>底板的宽度，正整数。</p><ul><li>代表像素时，取值范围：[0,4096]。</li><li>代表百分数时，[0, 100]。<br>开启底板且不填此值时，默认源视频宽像素的90%。</li></ul>
   */
  BoardWidth?: number
  /**
   * <p>底板的宽度单位，0 像素，1百分比，默认为0，像素</p>
   */
  BoardWidthUnit?: number
  /**
   * <p>底板的高度，正整数。</p><ul><li>代表像素时，取值范围：[0,4096]。</li><li>代表百分数时，[0, 100]。<br>开启底板且不填此值时，默认为源视频高像素的15%。</li></ul>
   */
  BoardHeight?: number
  /**
   * <p>底板的高度单位，0 像素，1百分比，默认为0，像素</p>
   */
  BoardHeightUnit?: number
  /**
   * <p>底板颜色。格式：0xRRGGBB，<br>默认值：0x000000（黑色）。</p>
   */
  BoardColor?: string
  /**
   * <p>字幕背景板透明度，取值范围：[0, 1]</p><li>0：完全透明</li><li>1：完全不透明</li>默认值：0.8。
   */
  BoardAlpha?: number
}

/**
 * 视频编辑/合成任务 对应元素在目标视频轨道上的时间信息。
 */
export interface ComposeTrackTime {
  /**
   * 元素在轨道上的起始时间，时间点支持：
<li>以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；</li>
注意：不填则默认为前一个元素的结束时间，此时可以通过 ComposeEmptyItem 元素来进行占位，实现轨道起始时间设置。
   */
  Start?: string
  /**
   * 元素时长，时间支持：
<li>以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；</li>
默认：取对应 ComposeSourceMedia 媒体的有效时长（即 EndTime-StartTime），没有 ComposeSourceMedia 则默认为 1 秒。
   */
  Duration?: string
}

/**
 * AI 样本管理，人脸信息。
 */
export interface AiSampleFaceInfo {
  /**
   * 人脸图片 ID。
   */
  FaceId?: string
  /**
   * 人脸图片地址。
   */
  Url?: string
}

/**
 * 雪碧图信息
 */
export interface MediaImageSpriteItem {
  /**
   * 雪碧图规格，参见[雪碧图参数模板](https://cloud.tencent.com/document/product/266/33480#.E9.9B.AA.E7.A2.A7.E5.9B.BE.E6.A8.A1.E6.9D.BF)。
   */
  Definition?: number
  /**
   * 雪碧图小图的高度。
   */
  Height?: number
  /**
   * 雪碧图小图的宽度。
   */
  Width?: number
  /**
   * 每一张雪碧图大图里小图的数量。
   */
  TotalCount?: number
  /**
   * 每一张雪碧图大图的路径。
   */
  ImagePathSet?: Array<string>
  /**
   * 雪碧图子图位置与时间关系的 WebVtt 文件路径。WebVtt 文件表明了各个雪碧图小图对应的时间点，以及在雪碧大图里的坐标位置，一般被播放器用于实现预览。
   */
  WebVttPath?: string
  /**
   * 雪碧图文件的存储位置。
   */
  Storage?: TaskOutputStorage
}

/**
 * 创建的输入RTSP拉流的配置信息。
 */
export interface CreateInputRTSPPullSettings {
  /**
   * RTSP源站的源站地址，有且只能有一个。
   */
  SourceAddresses: Array<RTSPPullSourceAddress>
}

/**
 * CreateVideoDatabaseEntryTask请求参数结构体
 */
export interface CreateVideoDatabaseEntryTaskRequest {
  /**
   * 待入库视频信息
   */
  InputInfo: MediaInputInfo
  /**
   * 可选，入库任务完成后向指定的回调地址传递任务结果，目前仅支持URL
   */
  TaskNotifyConfig?: TaskNotifyConfig
}

/**
 * CreateStreamLinkFlow请求参数结构体
 */
export interface CreateStreamLinkFlowRequest {
  /**
   * 流名称。
   */
  FlowName: string
  /**
   * 最大带宽，单位bps，可选[10000000, 20000000, 50000000]。
   */
  MaxBandwidth: number
  /**
   * 流的输入组。
   */
  InputGroup?: Array<CreateInput>
  /**
   * 该Flow关联的媒体传输事件ID，每个flow只能关联一个Event。
   */
  EventId?: string
  /**
   * 流的输出组。
   */
  OutputGroup?: Array<CreateOutputInfo>
}

/**
 * 创建媒体传输流的输出SRT的目标地址。
 */
export interface CreateOutputSRTSettingsDestinations {
  /**
   * 输出的IP或域名。
   */
  Ip: string
  /**
   * 输出的端口。
   */
  Port: number
}

/**
 * CreateBlindWatermarkTemplate请求参数结构体
 */
export interface CreateBlindWatermarkTemplateRequest {
  /**
   * 数字水印类型，可选值：<li>blind-basic：基础版权数字水印；</li><li>blind-nagra：NAGRA水印；</li>
   */
  Type: string
  /**
   * 数字水印文字内容，长度不超过64个字符，NAGRA水印类型的模板创建后不支持修改文字内容。
   */
  TextContent: string
  /**
   * 数字水印模板名称，支持中文、英文、数字、_、-和. 六种格式，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 数字水印模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 数字水印强度。
default: 默认，高清画质和抗性平衡
stronger:画质清晰，抗性较强
strongest:画质一般，抗性最强
   */
  Strength?: string
}

/**
 * CreateAigcAudioTask返回参数结构体
 */
export interface CreateAigcAudioTaskResponse {
  /**
   * <p>任务创建成功后，返回的任务ID。<br>调用查询接口，轮询获取任务进度及生成结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent结果文件上传COS时，需传入的信息。 需创建并授权MPS_QcsRole角色。
 */
export interface AgentStoreCosParam {
  /**
   * <p>存储至 cos 的 bucket 桶名称。需要cos存储时，该值必填。 示例值：bucket。</p>
   */
  CosBucketName?: string
  /**
   * <p>存储至 cos 的 bucket 区域。与bucket所属区域相同，上传cos时必填。 示例值：ap-guangzhou</p>
   */
  CosBucketRegion?: string
  /**
   * <p>存储至 cos 的 bucket 路径。<br>可选。<br>示例值：my_file</p>
   */
  CosBucketPath?: string
}

/**
 * 智能擦除任务
 */
export interface SmartEraseTaskInput {
  /**
   * 智能擦除模板id。
   */
  Definition?: number
  /**
   * 智能擦除自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能擦除参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RawParameter?: RawSmartEraseParameter
  /**
   * 智能擦除自定义参数，当 Definition 不填 0 时有效。 当填写了该结构中的部分擦除参数时，将使用填写的参数覆盖智能擦除模板中的参数。 该参数用于高度定制场景，建议您仅使用 Definition 指定智能擦除参数。
   */
  OverrideParameter?: OverrideEraseParameter
  /**
   * 文件的目标存储，不填则继承上层的 OutputStorage 值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 文件的输出路径，可以为相对路径或者绝对路径。
若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。
相对路径示例：
<li>文件名_{变量名}.{format}</li>
<li>文件名.{format}</li>
绝对路径示例：
<li>/自定义路径/文件名_{变量名}.{format}</li>

**注意**：目前不支持`BatchProcessMedia`接口。
   */
  OutputObjectPath?: string
}

/**
 * RecognizeMediaForZhiXue请求参数结构体
 */
export interface RecognizeMediaForZhiXueRequest {
  /**
   * 输入媒体文件存储信息。
   */
  InputInfo: MediaInputInfo
  /**
   * 表情识别参数配置。默认开启。
   */
  ExpressionConfig?: ExpressionConfigInfo
  /**
   * 动作识别参数配置。默认开启。
   */
  ActionConfig?: ActionConfigInfo
}

/**
 * 对视频转自适应码流任务结果类型
 */
export interface MediaProcessTaskAdaptiveDynamicStreamingResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode: number
  /**
   * <p>错误信息。</p>
   */
  Message: string
  /**
   * <p>对视频转自适应码流任务的输入。</p>
   */
  Input: AdaptiveDynamicStreamingTaskInput
  /**
   * <p>对视频转自适应码流任务的输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output: AdaptiveDynamicStreamingInfoItem
  /**
   * <p>任务开始执行的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeginProcessTime?: string
  /**
   * <p>任务执行完毕的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
}

/**
 * 文本关键词识别控制参数。
 */
export interface OcrWordsConfigureInfoForUpdate {
  /**
   * 文本关键词识别任务开关，可选值：
<li>ON：开启文本关键词识别任务；</li>
<li>OFF：关闭文本关键词识别任务。</li>
   */
  Switch?: string
  /**
   * 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
}

/**
 * Ai自动生成漫剧的输入
 */
export interface AiDramaInput {
  /**
   * <p>ai漫剧剧本</p><p>参数格式：无</p><p>入参限制：无</p>
   */
  Script: string
  /**
   * <p>ai漫剧风格</p><p>枚举值：</p><ul><li>chinese_ink_wash： 国风水墨</li><li>fantasy_cyberpunk： 奇幻赛博朋克</li><li>japanese_anime_2d： 日漫二次元</li></ul><p>默认值：chinese_ink_wash</p><p>枚举值：</p><ul><li>realistic_live_action： 真人写实</li><li>chinese_ink_wash： 国风水墨</li><li>fantasy_cyberpunk： 奇幻赛博朋克</li><li>japanese_anime_2d： 日漫二次元</li></ul><p>默认值：chinese_ink_wash</p>
   */
  Style: string
  /**
   * <p>宽高比</p><p>枚举值：</p><ul><li>16:9： 16:9</li><li>9:16： 9:16</li></ul><p>默认值：16:9</p>
   */
  Ratio: string
  /**
   * <p>输出视频分辨率</p><p>枚举值：</p><ul><li>720p： 720p</li><li>1080p： 1080p</li></ul><p>默认值：720p</p>
   */
  Resolution: string
}

/**
 * ModifyTranscodeTemplate请求参数结构体
 */
export interface ModifyTranscodeTemplateRequest {
  /**
   * <p>转码模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p>封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。</p>
   */
  Container?: string
  /**
   * <p>转码模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>是否去除视频数据，可选值：</p><li>0：保留</li><li>1：去除</li>
   */
  RemoveVideo?: number
  /**
   * <p>是否去除音频数据，可选值：</p><li>0：保留</li><li>1：去除</li>
   */
  RemoveAudio?: number
  /**
   * <p>视频流配置参数。</p>
   */
  VideoTemplate?: VideoTemplateInfoForUpdate
  /**
   * <p>音频流配置参数。</p>
   */
  AudioTemplate?: AudioTemplateInfoForUpdate
  /**
   * <p>极速高清转码参数。</p>
   */
  TEHDConfig?: TEHDConfigForUpdate
  /**
   * <p>音视频增强参数。</p>
   */
  EnhanceConfig?: EnhanceConfig
}

/**
 * ModifyStreamLinkOutputInfo请求参数结构体
 */
export interface ModifyStreamLinkOutputInfoRequest {
  /**
   * 流Id。
   */
  FlowId: string
  /**
   * 需要修改的Output配置。
   */
  Output: ModifyOutputInfo
}

/**
 * 智能擦除自定义参数
 */
export interface OverrideEraseParameter {
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType?: string
  /**
   * <p>字幕擦除配置；<br>当EraseType值为：subtitle，此字段为必填参数</p>
   */
  EraseSubtitleConfig?: UpdateSmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置；<br>当EraseType值为：watermark，此字段为必填参数</p>
   */
  EraseWatermarkConfig?: UpdateSmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置；<br>当EraseType值为：privacy，此字段为必填参数</p>
   */
  ErasePrivacyConfig?: UpdateSmartErasePrivacyConfig
  /**
   * <p>擦除压制字幕模板id。</p>
   * @deprecated
   */
  SubtitleEmbedId?: number
}

/**
 * ModifyAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface ModifyAdaptiveDynamicStreamingTemplateRequest {
  /**
   * 转自适应码流模板唯一标识。
   */
  Definition: number
  /**
   * 模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 转自适应码流格式，取值范围：
<li>HLS，</li>
<li>MPEG-DASH。</li>
   */
  Format?: string
  /**
   * 是否禁止视频低码率转高码率，取值范围：
<li>0：否，</li>
<li>1：是。</li>
   */
  DisableHigherVideoBitrate?: number
  /**
   * 是否禁止视频分辨率转高分辨率，取值范围：
<li>0：否，</li>
<li>1：是。</li>
   */
  DisableHigherVideoResolution?: number
  /**
   * 转自适应码流输入流参数信息，最多输入10路流。
注意：
1、各个流的帧率必须保持一致；如果不一致，采用第一个流的帧率作为输出帧率。
2、修改子流信息时需要全量修改添加所有字段值，否则没填字段会使用默认值。
   */
  StreamInfos?: Array<AdaptiveStreamTemplate>
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 是否为纯音频，0表示视频模板，1表示纯音频模板
当值为1：
1. StreamInfos.N.RemoveVideo=1
2. StreamInfos.N.RemoveAudio=0
3. StreamInfos.N.Video.Codec=copy
当值为0：
1. StreamInfos.N.Video.Codec不能为copy
2. StreamInfos.N.Video.Fps不能为null
注意：
此值只是区分模板类型，任务使用RemoveAudio和RemoveVideo的值
   */
  PureAudio?: number
  /**
   * 分片类型，可选值： <li>ts-segment：HLS+TS 切片</li> <li>ts-byterange：HLS+TS byte range</li> <li>mp4-segment：HLS+MP4 切片</li> <li>mp4-byterange：HLS/DASH+MP4 byte range</li> <li>ts-packed-audio：HLS+TS+Packed Audio 切片</li> <li>mp4-packed-audio：HLS+MP4+Packed Audio 切片</li> <li>ts-ts-segment：HLS+TS+TS 切片</li> <li>ts-ts-byterange：HLS+TS+TS byte range</li> <li>mp4-mp4-segment：HLS+MP4+MP4 切片</li> <li>mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range</li> <li>ts-packed-audio-byterange：HLS+TS+Packed Audio byte range</li> <li>mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range</li> 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-byterange或mp4-mp4-byterange。
   */
  SegmentType?: string
}

/**
 * ModifyAIAnalysisTemplate返回参数结构体
 */
export interface ModifyAIAnalysisTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWordSamples返回参数结构体
 */
export interface DescribeWordSamplesResponse {
  /**
   * 符合条件的记录总数。
   */
  TotalCount?: number
  /**
   * 关键词信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WordSet?: Array<AiSampleWord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateProject请求参数结构体
 */
export interface UpdateProjectRequest {
  /**
   * <p>项目id</p>
   */
  ProjectId: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>项目术语表</p>
   */
  TermBase?: Array<TermBase>
  /**
   * <p>项目描述</p>
   */
  Description?: string
  /**
   * <p>角色列表</p>
   */
  Speakers?: Array<Speakers>
}

/**
 * DescribeAIRecognitionTemplates返回参数结构体
 */
export interface DescribeAIRecognitionTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 视频内容识别模板详情列表。
   */
  AIRecognitionTemplateSet?: Array<AIRecognitionTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 去划痕配置
 */
export interface ScratchRepairConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 强度，取值范围：0.0~1.0。
默认：0.0。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Intensity?: number
}

/**
 * 流的统计数据列表。
 */
export interface FlowStatisticsArray {
  /**
   * 时间戳。
   */
  Timestamp: number
  /**
   * 每个会话的统计数据。
   */
  FlowStatistics: Array<FlowStatistics>
}

/**
 * DescribeImageTaskDetail请求参数结构体
 */
export interface DescribeImageTaskDetailRequest {
  /**
   * <p>图片处理任务的任务 ID。</p>
   */
  TaskId: string
}

/**
 * EditMedia返回参数结构体
 */
export interface EditMediaResponse {
  /**
   * <p>编辑视频的任务 ID，可以通过该 ID 查询编辑任务的状态。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本涉敏任务控制参数。
 */
export interface PoliticalOcrReviewTemplateInfoForUpdate {
  /**
   * 文本涉敏任务开关，可选值：
<li>ON：开启文本涉敏任务；</li>
<li>OFF：关闭文本涉敏任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * AI配音自定义参数
 */
export interface OverrideAIDubbingParameter {
  /**
   * <p>翻译配置信息。</p>
   */
  TranslateConfig?: DubbingTranslateConfig
  /**
   * <p>字幕配置信息。</p>
   */
  SubtitleConfig?: DubbingSubtitleConfig
  /**
   * <p>配音配置信息。</p>
   */
  DubbingConfig?: DubbingConfig
  /**
   * <p>输出配置信息。</p>
   */
  OutputConfig?: DubbingOutputConfig
}

/**
 * 字词信息。
 */
export interface WordResult {
  /**
   * 字词文本。
   */
  Word?: string
  /**
   * 字词起始时间戳，单位秒。
   */
  Start?: number
  /**
   * 字词结束时间戳，单位秒。
   */
  End?: number
  /**
   * 翻译文本
   */
  Trans?: string
}

/**
 * ExtractBlindWatermark返回参数结构体
 */
export interface ExtractBlindWatermarkResponse {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SSAI广告插入配置。
 */
export interface SSAIConf {
  /**
   * <p>广告决策服务器URL(ADS)。注意：填了AdsUrl会自动代替覆盖AdsUrls[0]</p>
   */
  AdsUrl?: string
  /**
   * <p>广告决策服务器URL数组(ADS)</p>
   */
  AdsUrls?: Array<string>
  /**
   * <p>参数配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConfigAliases?: Array<ConfigAliasesInfo>
  /**
   * <p>是否开启广告标记透传。</p>
   */
  AdMarkerPassthrough?: boolean
  /**
   * <p>如何处理广告中的标记,可选值[1-2]：<br>1:所有SCTE-35类型标记全部处理-all（默认）<br>2:SCTE-35enhanced，解析部分类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SCTE35AdType?: number
  /**
   * <p>默认广告url。</p>
   */
  SlateAd?: string
  /**
   * <p>未填充的最大时长，单位：秒。</p>
   */
  Threshold?: number
  /**
   * <p>是否开启mpd location, true对应enable， false对应disable。</p>
   */
  DashMPDLocation?: boolean
  /**
   * <p>被视作广告的标记类型，可选值[1-8]：</p><ol><li>Splice insert<br>2.Provider advertisement</li><li>Distributor advertisement</li><li>Provider placement opportunity</li><li>Distributor placement opportunity</li><li>Break</li><li>Provider overlay placement opportunity</li><li>Distributor overlay placement opportunity。</li></ol>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdTriggers?: Array<number | bigint>
  /**
   * <p>被视作广告的分发限制类型，可选值[1-4]：<br>1:None<br>2:Restricted（默认） 3:Unrestricted<br>4.Both</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeliveryRestrictions?: number
  /**
   * <p>源流CDN前缀，需要以http://或者https://开头。</p>
   */
  SourceCDNPrefix?: string
  /**
   * <p>广告CDN前缀，需要以http://或者https://开头。</p>
   */
  AdCDNPrefix?: string
  /**
   * <p>预加载广告决策服务地址。注意：填了PreRollAdsUrl会自动代替覆盖PreRollAdsUrls[0]</p>
   */
  PreRollAdsUrl?: string
  /**
   * <p>预加载广告决策服务地址数组</p>
   */
  PreRollAdsUrls?: Array<string>
  /**
   * <p>预加载广告最大允许时长，0-3600。</p>
   */
  PreRollMaxAllowedDuration?: number
  /**
   * <p>是否开启多次请求ADS,开启后将优先请求ADS，请求失败后再请求兜底广告</p>
   */
  MultiRequest?: boolean
  /**
   * <p>dash周期类型：SinglePeriod 或 MultiPeriod，默认 MultiPeriod</p>
   */
  DashOriginManifestType?: string
  /**
   * <p>广告为空时是否插入Slate，默认开启(true)</p>
   */
  SlateOnEmptyVast?: boolean
  /**
   * <p>SCTE marker duration，默认180，范围0-3600</p>
   */
  SCTEMarkerDuration?: number
  /**
   * <p>安全组Id</p>
   */
  SecurityGroupId?: string
}

/**
 * 极速高清参数配置。
 */
export interface TEHDConfig {
  /**
   * 极速高清类型，可选值：
<li>TEHD-100：极速高清-100（视频极速高清）。</li>
<li>TEHD-200：极速高清-200（音频极速高清）。</li>
不填代表不启用极速高清。
   */
  Type: string
  /**
   * 视频码率上限，当 Type 指定了极速高清类型时有效。
不填或填0表示不设视频码率上限。
   */
  MaxVideoBitrate?: number
}

/**
 * 创建媒体传输流的输出的RTMP的目标地址。
 */
export interface CreateOutputRtmpSettingsDestinations {
  /**
   * 转推的URL，格式如：rtmp://domain/live。
   */
  Url: string
  /**
   * 转推的StreamKey，格式如：stream?key=value。
   */
  StreamKey: string
}

/**
 * 视频编辑/合成任务 字幕样式。
 */
export interface ComposeSubtitleStyle {
  /**
   * 字幕高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。</li>
默认为 FontSize 大小。
   */
  Height?: string
  /**
   * 字幕距离下边框距离，支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。</li>
默认：0px
   */
  MarginBottom?: string
  /**
   * 字体类型，支持：
<li>SimHei：黑体（默认）。</li>
<li>SimSun：宋体。</li>
   */
  FontType?: string
  /**
   * 字体大小，支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。</li>
默认：2%
   */
  FontSize?: string
  /**
   * 是否使用粗体，和字体相关，可选值：
<li>0：否（默认）。</li>
<li>1：是。</li>
   */
  FontBold?: number
  /**
   * 是否使用斜体，和字体相关，可选值：
<li>0：否（默认）。</li>
<li>1：是。</li>
   */
  FontItalic?: number
  /**
   * 字体颜色，格式：#RRGGBBAA。  
默认值：0x000000FF（黑色）。  
注意：其中 AA 部分指的是透明度，为可选。

   */
  FontColor?: string
  /**
   * 文字对齐方式：
<li>Center：居中（默认）。</li>
<li>Left：左对齐。</li>
<li>Right：右对齐。</li>
   */
  FontAlign?: string
  /**
   * 用于字幕对齐留白：
<li>FontAlign=Left 时，表示距离左边距离。</li>
<li>FontAlign=Right时，表示距离右边距离。</li>
支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示为画布宽度的百分比大小，如 10% 表示为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。</li>
   */
  FontAlignMargin?: string
  /**
   * 字体边框宽度，支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示为画布高度的百分比大小，如 10% 表示为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示单位为像素，如 100px 表示为100像素。</li>
默认： 0，表示不需要边框。
   */
  BorderWidth?: string
  /**
   * 边框颜色，当 BorderWidth 不为 0 时生效，其值格式和 FontColor 一致。
   */
  BorderColor?: string
  /**
   * 文字底色，其值格式和 FontColor 一致。  
默认为空， 表示不使用底色。
   */
  BottomColor?: string
}

/**
 * MP4配置参数
 */
export interface MP4ConfigureInfo {
  /**
   * 录制周期，单位：秒，取值范围 10 分钟到720分钟。默认值：60分钟（3600秒）。
   */
  Interval?: number
}

/**
 * TextToSpeech请求参数结构体
 */
export interface TextToSpeechRequest {
  /**
   * <p>语音合成文本</p>
   */
  Text: string
  /**
   * <p>音色ID</p>
   */
  VoiceId: string
  /**
   * <p>文本语言。不填默认自动识别<br>当前支持语言：<br>zh 中文 (Chinese)<br>en 英语 (English)<br>ja 日语 (Japanese)<br>de 德语 (German)<br>fr 法语 (French)<br>ko 韩语 (Korean)<br>ru 俄语 (Russian)<br>uk 乌克兰语 (Ukrainian)<br>pt 葡萄牙语 (Portuguese)<br>it 意大利语 (Italian)<br>es 西班牙语 (Spanish)<br>id 印度尼西亚语 (Indonesian)<br>nl 荷兰语 (Dutch)<br>tr 土耳其语 (Turkish)<br>fil 菲律宾语 (Filipino)<br>ms 马来语 (Malay)<br>el 希腊语 (Greek)<br>fi 芬兰语 (Finnish)<br>hr 克罗地亚语 (Croatian)<br>sk 斯洛伐克语 (Slovak)<br>pl 波兰语 (Polish)<br>sv 瑞典语 (Swedish)<br>hi 印地语 (Hindi)<br>bg 保加利亚语 (Bulgarian)<br>ro 罗马尼亚语 (Romanian)<br>ar 阿拉伯语 (Arabic)<br>cs 捷克语 (Czech)<br>da 丹麦语 (Danish)<br>ta 泰米尔语 (Tamil)<br>hun 匈牙利语（Hungarian）<br>vi 越南语（Vietnamese）<br>no 挪威语（Norwegian）<br>yue 粤语（Cantonese）<br>th 泰语（Thai）<br>he 希伯来语（Hebrew）<br>ca 加泰罗尼亚语（Catalan）<br>nn 尼诺斯克语（Nynorsk）<br>af 阿非利卡语（Afrikaans）<br>fa 波斯语（Persian）<br>sl 斯洛文尼亚语（Slovenian）</p>
   */
  TextLang?: string
  /**
   * <p>输出相关参数</p>
   */
  Output?: SyncDubbingOutputOption
  /**
   * <p>扩展参数，json字符串</p><p><strong>synExt</strong> Object 语音合成扩展参数<br>   <strong>duration</strong> Float 合成音频时长（单位秒），默认不控制时长。示例：5.2<br>   <strong>format</strong> String 输出音频格式，默认wav，支持wav、mp3<br>   <strong>sampleRate</strong> Integer 合成音频采样率，默认16000，支持[8000,16000,22050,24000,32000,44100]</p>
   */
  ExtParam?: string
}

/**
 * 语音鉴黄任务控制参数。
 */
export interface PornAsrReviewTemplateInfoForUpdate {
  /**
   * 语音鉴黄任务开关，可选值：
<li>ON：开启语音鉴黄任务；</li>
<li>OFF：关闭语音鉴黄任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 直播录制模板详情
 */
export interface LiveRecordTemplate {
  /**
   * <p>录制模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>HLS 配置参数</p>
   */
  HLSConfigure?: HLSConfigureInfo
  /**
   * <p>MP4配置参数</p>
   */
  MP4Configure?: MP4ConfigureInfo
  /**
   * <p>录制模板名称。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息。</p>
   */
  Comment?: string
  /**
   * <p>模板类型，取值：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。</p>
   */
  RecordType?: string
}

/**
 * DescribeSnapshotByTimeOffsetTemplates请求参数结构体
 */
export interface DescribeSnapshotByTimeOffsetTemplatesRequest {
  /**
   * <p>指定时间点截图模板唯一标识过滤条件，数组长度限制：100。</p>
   */
  Definitions?: Array<number | bigint>
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>模板类型过滤条件，可选值：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>指定时间点截图模板标识过滤条件，长度限制：64 个字符。</p>
   */
  Name?: string
}

/**
 * 编排视频识别任务结果类型
 */
export interface ScheduleRecognitionTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 识别任务的输入。
   */
  Input?: AiRecognitionTaskInput
  /**
   * 识别任务的输出。
   */
  Output?: Array<AiRecognitionResult>
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * ModifyStreamLinkEvent返回参数结构体
 */
export interface ModifyStreamLinkEventResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频分镜理解结果
 */
export interface VideoComprehensionResultItem {
  /**
   * 分镜片段起始时间（单位：秒）

   */
  StartTime?: number
  /**
   * 分镜片段结束时间（单位：秒）
   */
  EndTime?: number
  /**
   * 分镜片段标题
   */
  Title?: string
  /**
   * 分镜片段信息描述
   */
  Description?: string
  /**
   * 分镜片段关键词
   */
  Keywords?: Array<string>
}

/**
 * ModifySnapshotByTimeOffsetTemplate返回参数结构体
 */
export interface ModifySnapshotByTimeOffsetTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 水印模板详情
 */
export interface WatermarkTemplate {
  /**
   * 水印模板唯一标识。
   */
  Definition?: number
  /**
   * 水印类型，取值：
<li>image：图片水印；</li>
<li>text：文字水印。</li>
   */
  Type?: string
  /**
   * 水印模板名称。
   */
  Name?: string
  /**
   * 模板描述信息。
   */
  Comment?: string
  /**
   * 水印图片原点距离视频图像原点的水平位置。
<li>当字符串以 % 结尾，表示水印 Left 为视频宽度指定百分比的位置，如 10% 表示 Left 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Left 为视频宽度指定像素的位置，如 100px 表示 Left 为 100 像素。</li>
   */
  XPos?: string
  /**
   * 水印图片原点距离视频图像原点的垂直位置。
<li>当字符串以 % 结尾，表示水印 Top 为视频高度指定百分比的位置，如 10% 表示 Top 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Top 为视频高度指定像素的位置，如 100px 表示 Top 为 100 像素。</li>
   */
  YPos?: string
  /**
   * 图片水印模板，仅当 Type 为 image，该字段有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageTemplate?: ImageWatermarkTemplate
  /**
   * 文字水印模板，仅当 Type 为 text，该字段有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextTemplate?: TextWatermarkTemplateInput
  /**
   * SVG 水印模板，当 Type 为 svg，该字段有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SvgTemplate?: SvgWatermarkInput
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 原点位置，可选值：
<li>TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；</li>
<li>TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；</li>
<li>BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；</li>
<li>BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。</li>
   */
  CoordinateOrigin?: string
}

/**
 * 图片处理结果信息
 */
export interface ImageProcessTaskOutput {
  /**
   * <p>输出文件的路径。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>输出文件的存储位置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>输出文件的URL。</p>
   */
  SignedUrl?: string
  /**
   * <p>图生文任务的处理结果。</p>
   */
  Content?: string
  /**
   * <p>VOD标准版FileId</p>
   */
  FileId?: string
}

/**
 * 视频编辑/合成任务 目标视频信息。
 */
export interface ComposeTargetInfo {
  /**
   * 封装容器格式，可选值：
<li>mp4：视频文件（默认）。</li>
<li>mp3：纯音频文件。</li>
   */
  Container?: string
  /**
   * 是否去除视频数据，可选值：
<li>0：保留（默认）。</li>
<li>1：去除。</li>
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留（默认）。</li>
<li>1：去除。</li>
   */
  RemoveAudio?: number
  /**
   * 输出视频流信息。
   */
  VideoStream?: ComposeVideoStream
  /**
   * 输出音频流信息。
   */
  AudioStream?: ComposeAudioStream
}

/**
 * AIGC 文档生成视频水印图片信息
 */
export interface DocToVideoWatermarkInfo {
  /**
   * <p>用于生成视频的水印图片 URL。</p>
   */
  ImageUrl?: string
  /**
   * <p>水印图片位置。</p><p>枚举值：</p><ul><li>top-left： 左上角</li><li>top-right： 右上角</li><li>bottom-left： 左下角</li><li>bottom-right： 右下角</li></ul>
   */
  Position?: string
}

/**
 * 任务统计数据。
 */
export interface TaskStatData {
  /**
   * 任务类型。
<li>Transcode: 转码</li>
<li>Enhance: 增强</li>
<li>AIAnalysis: 智能分析</li>
<li>AIRecognition: 智能识别</li>
<li>AIReview: 内容审核</li>
<li>Snapshot: 截图</li>
<li>AnimatedGraphics: 转动图</li>
<li>ImageProcess: 图片处理</li>
   */
  TaskType?: string
  /**
   * 任务数统计数据概览。
<li>Transcode：用量单位为秒</li>
<li>Enhance：用量单位为秒</li>
<li>AIAnalysis：用量单位为秒</li>
<li>AIRecognition：用量单位为秒</li>
<li>AIReview：用量单位为秒</li>
<li>Snapshot：用量单位为张</li>
<li>AnimatedGraphics: 用量单位为秒</li>
<li>ImageProcess: 用量单位为张</li>
   */
  Summary?: Array<TaskStatDataItem>
  /**
   * 不同规格任务统计数据详情。

1、转码规格：
<li>Audio：纯音频</li>
<li>Remuxing：转封装</li>
<li>其他转码规格：{TYPE}.{CODEC}.{SPECIFICATION}</li>  其中 TYPE 取值
    Standard：普通转码
    TESHD-10：视频极速高清
    TESHD-20：音频极速高清
    TESHD-30：音视频极速高清
    TESHD-30-SDK：音视频极速高清SDK按时长计费
    TESHD-30-SDKCores：音视频极速高清SDK按核心数计费
    Edit：视频编辑
  其中 CODEC 取值
    H264：H.264 编码
    H265：H.265 编码
    AV1：AV1 编码
    MV-HEVC：MV-HEVC 编码
  其中 SPECIFICATION 取值
    SD：标清
    HD：高清
    FHD：全高清
    2K：2K
    4K：4K
例如 TESHD-10.H265.HD 表示 H.265 编码方式高清极速高清转码

2、增强规格：视频增强格式：{TYPE}.{CODEC}.{SPECIFICATION}.{FPS}，其中 CODEC 和 SPECIFICATION 同转码，FPS在原子类型时才存在；音频增强格式：{TYPE}。
增强TYPE 取值：
<li>Enhance：通用增强类型，可能是任意一种原子增强类型</li>
<li>原子增强类型</li>  视频原子增强类型取值：
    Sdr2hdr：SDR2HDR
    SuperResolution：超分
    InsertFrame：插帧
    ComprehensiveEnhancement：综合增强
    NoiseReduction：视频降噪
    ColorEnhancement：色彩增强
    RemoveScratches：去划痕
    Deburr：去毛刺
    DetailEnhancement：细节增强
    LightEnhancement：低光照增强
    FaceEnhancement：人脸增强
  音频原子增强类型取值：
    AudioNoiseReduction
    VolumeBalance
    AudioBeautify
    AudioSeparation

3、截图规格：
<li>ImageSprite：雪碧图</li>
<li>SampleSnapshot：采样截图</li>
<li>SnapshotByTime：时间点截图</li>
4、图片处理规格：{TYPE}.{CODEC}.{SPECIFICATION}
<li> ImageCompression：图片编码</li>
<li> ImageSuperResolution：图片超分</li>
<li> EnhanceImageColor：图片色彩增强</li>
5、智能分析规格：
<li>AIAnalysis：分析大类</li>
<li>VideoTag：视频标签</li>
<li>VideoClassification：视频分类</li>
<li>SmartCover：智能封面</li>
<li>FrameLabel：帧标签</li>
<li>VideoSplit：视频拆条</li>
<li>Highlights：精彩集锦</li>
<li>OpeningAndEnding：片头片尾</li>
6、智能识别规格：
<li>AIRecognition：识别大类</li>
<li>FaceRecognition：人脸识别</li>
<li>TextRecognition：文字识别</li>
<li>ObjectRecognition：物体识别</li>
<li>VoiceRecognition：语音识别</li>
<li>VoiceTranslation：语音翻译</li>
7、内容审核、转动图无细分规格。
   */
  Details?: Array<SpecificationDataItem>
}

/**
 * 评测任务输入参数类型
 */
export interface EvaluationTaskInput {
  /**
   * 评测任务类型，可选 NORMAL、BD_RATE
   */
  TaskType: string
  /**
   * 评测类型，可选 PSNR、SSIM、VMAF、VMAF_NEG
   */
  EvaluationTypeSet: Array<string>
  /**
   * 评测范围类型，可选 ALL（全部时长）、TIME（指定时长范围）、FRAME（指定帧数范围）
   */
  EvaluationRangeType?: string
  /**
   * 对比视频信息。
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  ContrastInfoSet?: Array<MediaInputInfo>
  /**
   * 对比视频信息。
   */
  ContrastMediaSet?: Array<EvaluationMediaInputInfo>
  /**
   * 对比转码模板信息。
   */
  ContrastTemplateSet?: Array<EvaluationTemplateInputInfo>
  /**
   * 开始评测时间，单位秒，当 EvaluationRangeType 为 TIME 时有效。
   */
  StartTime?: number
  /**
   * 结束评测时间，单位秒，当 EvaluationRangeType 为 TIME 时有效。
   */
  EndTime?: number
  /**
   * 评测开始帧，默认从0开始，当 EvaluationRangeType 为FRAME 时有效。
   */
  StartFrameIndex?: number
  /**
   * 评测结束帧，默认为视频中可以参与评测的最后一帧，当 EvaluationRangeType 为 FRAME 时有效。
   */
  EndFrameIndex?: number
  /**
   * 分辨率对齐模式，默认对齐到低分辨率的视频，可选 ALIGN_HIGH_RESOLUTION、ALIGN_LOW_RESOLUTION
   */
  ResolutionAlignmentMode?: string
  /**
   * 指定码率评测，当评测任务类型为 BD_RATE 有效。
   */
  BitrateSet?: Array<number | bigint>
  /**
   * 指定 vcrf 评测，当评测任务类型为 BD_RATE 有效。
   */
  VCRFSet?: Array<number | bigint>
}

/**
 * 查询输入的RTMP配置信息。
 */
export interface DescribeInputRTMPPullSettings {
  /**
   * RTMP源站地址信息。
   */
  SourceAddresses: Array<DescribeRTMPPullSourceAddress>
}

/**
 * ParseNotification请求参数结构体
 */
export interface ParseNotificationRequest {
  /**
   * 从 CMQ 获取到的事件通知内容。
   */
  Content: string
}

/**
 * DescribeAigcAudioTask返回参数结构体
 */
export interface DescribeAigcAudioTaskResponse {
  /**
   * <p>任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。</p>
   */
  Status?: string
  /**
   * <p>当任务状态为 FAIL时，返回失败信息。</p>
   */
  Message?: string
  /**
   * <p>输出的音频信息。</p>
   */
  AudioInfos?: Array<AigcAudioOutputAudioInfo>
  /**
   * <p>输出的视频信息，仅视频配音等场景会输出。</p>
   */
  VideoInfos?: Array<AigcAudioOutputVideoInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableSchedule请求参数结构体
 */
export interface DisableScheduleRequest {
  /**
   * <p>编排唯一标识。</p>
   */
  ScheduleId: number
}

/**
 * 智能横转竖结果类型
 */
export interface AiAnalysisTaskHorizontalToVerticalResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCode?: number
  /**
   * 错误信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 智能横转竖任务输入
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: AiAnalysisTaskHorizontalToVerticalInput
  /**
   * 智能横转竖任务输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskHorizontalToVerticalOutput
}

/**
 * 参数配置。
 */
export interface ConfigAliasesInfo {
  /**
   * 参数名。
   */
  ParamName?: string
  /**
   * alias-value配置。
   */
  AliasValueList?: Array<AliasValueConf>
}

/**
 * 创建的输入RTMP拉流源站配置信息。
 */
export interface RTMPPullSourceAddress {
  /**
   * RTMP源站的TcUrl地址。
   */
  TcUrl: string
  /**
   * RTMP源站的StreamKey信息。
   */
  StreamKey: string
}

/**
 * 媒体处理 COS 输出对象信息。
 */
export interface CosOutputStorage {
  /**
   * 媒体处理生成的文件输出的目标 Bucket 名，如 TopRankVideo-125xxx88。如果不填，表示继承上层。
   */
  Bucket?: string
  /**
   * 媒体处理生成的文件输出的目标 Bucket 的园区，如 ap-chongqing。如果不填，表示继承上层。
   */
  Region?: string
}

/**
 * 直播智能字幕结果
 */
export interface LiveStreamAiSmartSubtitleResultInfo {
  /**
   * 直播智能字幕任务结果列表。
   */
  SmartSubtitleResult?: Array<LiveSmartSubtitleResult>
}

/**
 * 转动图任务结果类型
 */
export interface MediaProcessTaskAnimatedGraphicResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>转动图任务的输入。</p>
   */
  Input?: AnimatedGraphicTaskInput
  /**
   * <p>转动图任务的输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaAnimatedGraphicsItem
  /**
   * <p>任务开始执行的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeginProcessTime?: string
  /**
   * <p>任务执行完毕的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
}

/**
 * ProcessMedia返回参数结构体
 */
export interface ProcessMediaResponse {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateWordSamples返回参数结构体
 */
export interface CreateWordSamplesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建媒体传输流的输出的RIST配置。
 */
export interface CreateOutputRistSettings {
  /**
   * RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。
   */
  Mode?: string
  /**
   * RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。
   */
  Profile?: string
  /**
   * RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120
   */
  Buffer?: number
}

/**
 * CreateSchedule请求参数结构体
 */
export interface CreateScheduleRequest {
  /**
   * <p>编排名称，最多128字符。同一个用户该名称唯一。</p>
   */
  ScheduleName: string
  /**
   * <p>编排绑定的触发规则，当上传视频命中该规则到该对象时即触发编排。</p>
   */
  Trigger: WorkflowTrigger
  /**
   * <p>编排任务列表。</p>
   */
  Activities: Array<Activity>
  /**
   * <p>媒体处理的文件输出存储位置。不填则继承 Trigger 中的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理生成的文件输出的目标目录，必须以 / 开头和结尾。如<code>/movie/201907/</code>。<br>如果不填，表示与触发文件所在的目录一致。</p>
   */
  OutputDir?: string
  /**
   * <p>任务的事件通知配置，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
}

/**
 * 查询输出的RTMP配置信息。
 */
export interface DescribeOutputRTMPSettings {
  /**
   * 空闲超时时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  IdleTimeout: number
  /**
   * Chunk大小。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChunkSize: number
  /**
   * 转推RTMP的目标地址信息列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Destinations: Array<RTMPAddressDestination>
}

/**
 * dubbing任务翻译配置
 */
export interface DubbingTranslateConfig {
  /**
   * <p>源语言。</p>
   */
  VideoSrcLanguage: string
  /**
   * <p>翻译目标语言。</p>
   */
  TranslateDstLanguage: string
  /**
   * <p>智能简化译文。</p><p>枚举值：</p><ul><li>ON： 开启智能简化译文。</li><li>OFF： 关闭智能简化译文。</li></ul><p>默认值：OFF</p>
   */
  SimplifyTranslation?: string
}

/**
 * 图片擦除参数
 */
export interface ImageEraseConfig {
  /**
   * <p>图标擦除配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageEraseLogo?: ImageEraseLogoConfig
  /**
   * <p>通用图像物体擦除</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageEraseObject?: ImageEraseObjectConfig
}

/**
 * CreateWordSamples请求参数结构体
 */
export interface CreateWordSamplesRequest {
  /**
   * <b>关键词应用场景，可选值：</b>
1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；
2. Recognition.Asr：通过音频识别技术，进行内容识别；
3. Review.Ocr：通过光学字符识别技术，进行不适宜内容识别；
4. Review.Asr：通过音频识别技术，进行不适宜内容识别；
<b>可合并简写为：</b>
5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；
6. Review：通过光学字符识别技术、音频识别技术，进行不适宜内容识别，等价于 3+4；
7. All：通过光学字符识别技术、音频识别技术，进行内容识别、不适宜内容识别，等价于 1+2+3+4。
   */
  Usages: Array<string>
  /**
   * 关键词，数组长度限制：100。
   */
  Words: Array<AiSampleWordInfo>
}

/**
 * DescribeModelChatTask返回参数结构体
 */
export interface DescribeModelChatTaskResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>响应生成时间</p>
   */
  Created?: number
  /**
   * <p>错误描述</p>
   */
  Msg?: string
  /**
   * <p>响应 ID</p>
   */
  Id?: string
  /**
   * <p>响应对象类型标识</p>
   */
  Object?: string
  /**
   * <p>模型名称</p>
   */
  Model?: string
  /**
   * <p>候选回复数组</p>
   */
  Choices?: Array<ModelChatCompletionChoice>
  /**
   * <p>token 用量统计</p>
   */
  Usage?: ModelChatCompletionUsage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateQualityControlTemplate请求参数结构体
 */
export interface CreateQualityControlTemplateRequest {
  /**
   * 媒体质检模板名称，长度限制：64 个字符。
   */
  Name: string
  /**
   * 媒体质检控制参数。
   */
  QualityControlItemSet: Array<QualityControlItemConfig>
  /**
   * 媒体质检模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 录制文件格式。可选值：
<li>PNG: PNG图片</li>
   */
  RecordFormat?: string
  /**
   * 媒体质检抽检策略。
   */
  Strategy?: QualityControlStrategy
}

/**
 * 智能擦除模板去水印配置
 */
export interface SmartEraseWatermarkConfig {
  /**
   * 水印擦除方式。
**自动擦除：**通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。
当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。
**指定区域擦除：**针对位置较固定的静态水印，建议您直接指定擦除区域。
当您选择指定区域擦除时，请至少传入一个指定区域。

- auto 自动擦除
- custom 指定区域擦除
   */
  WatermarkEraseMethod: string
  /**
   * 水印擦除模型。
基础版：效果一般，性价比高，适合动画或背景较干净的视频。
高级版：效果更好，适合短剧等现实风格视频。
- basic 基础版
- advanced 高级版
   */
  WatermarkModel: string
  /**
   * 自动擦除自定义区域。
对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。
注意，当擦除方式为custom时，此参数将不会生效。修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  AutoAreas?: Array<EraseArea>
  /**
   * 指定擦除自定义区域。
对选定区域，在选定时间段内不进行检测识别直接进行擦除。
注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  CustomAreas?: Array<EraseTimeArea>
}

/**
 * CreateStreamPackageSource请求参数结构体
 */
export interface CreateStreamPackageSourceRequest {
  /**
   * 该source所属的location id，必填且唯一绑定一个location。
   */
  AttachedLocation: string
  /**
   * Source名称，在location下面全局唯一。
   */
  Name: string
  /**
   * 区分直播Live和点播VOD source类型，可选值：Live、VOD。
   */
  Type: string
  /**
   * source具体配置。
   */
  PackageConfs?: Array<SourcePackageConf>
  /**
   * sourcetag标签，ADS可以根据Source Tag信息，返回更精准的广告
   */
  SourceTags?: Array<SourceTag>
}

/**
 * 人脸识别任务控制参数
 */
export interface FaceConfigureInfo {
  /**
   * 人脸识别任务开关，可选值：
<li>ON：开启智能人脸识别任务；</li>
<li>OFF：关闭智能人脸识别任务。</li>
   */
  Switch: string
  /**
   * 人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。默认 95 分。取值范围：0 - 100。
   */
  Score?: number
  /**
   * 默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：
<li>entertainment：娱乐明星；</li>
<li>sport：体育明星；</li>
<li>politician：敏感人物。</li>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * 用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。
标签个数最多 100 个，每个标签长度最多 16 个字符。
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * 人物库选择，可选值：
<li>Default：使用默认人物库；</li>
<li>UserDefine：使用用户自定义人物库。</li>
<li>All：同时使用默认人物库和用户自定义人物库。</li>
默认值：All，使用系统默认人物库及用户自定义人物库。
   */
  FaceLibrary?: string
}

/**
 * DescribeStreamLinkEvents返回参数结构体
 */
export interface DescribeStreamLinkEventsResponse {
  /**
   * <p>媒体传输事件的配置信息列表。</p>
   */
  Infos?: Array<DescribeEvent>
  /**
   * <p>当前页数。</p>
   */
  PageNum?: number
  /**
   * <p>每页大小。</p>
   */
  PageSize?: number
  /**
   * <p>总数量。</p>
   */
  TotalNum?: number
  /**
   * <p>总页数。</p>
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSmartEraseTemplates请求参数结构体
 */
export interface DescribeSmartEraseTemplatesRequest {
  /**
   * <p>智能擦除模板唯一标识过滤条件，数组长度限制：100。</p>
   */
  Definitions?: Array<number | bigint>
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>模板类型过滤条件，不填则返回所有，可选值：</p><ul><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li></ul>
   */
  Type?: string
  /**
   * <p>智能擦除模板擦除类型过滤条件。</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType?: string
  /**
   * <p>智能擦除模板名过滤条件，长度限制：64 个字符。</p>
   */
  Name?: string
}

/**
 * CreateStreamPackageSSAIChannel返回参数结构体
 */
export interface CreateStreamPackageSSAIChannelResponse {
  /**
   * 创建的广告插入配置信息。
   */
  Info?: SSAIChannelInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface StartStreamPackageLinearAssemblyChannelRequest {
  /**
   * Channel ID。
   */
  Id: string
}

/**
 * 语音涉敏任务控制参数。
 */
export interface PoliticalAsrReviewTemplateInfoForUpdate {
  /**
   * 语音涉敏任务开关，可选值：
<li>ON：开启语音涉敏任务；</li>
<li>OFF：关闭语音涉敏任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeStreamLinkFlowStatistics请求参数结构体
 */
export interface DescribeStreamLinkFlowStatisticsRequest {
  /**
   * 传输流ID。
   */
  FlowId: string
  /**
   * 输入或输出类型，可选[input|output]。
   */
  Type: string
  /**
   * 输入或输出Id。
   */
  InputOutputId: string
  /**
   * 主通道或备通道，可选[0|1]。
   */
  Pipeline: string
  /**
   * 查询间隔，可选[5s|1min|5min|15min]。
   */
  Period: string
  /**
   * 统计的开始时间，默认为前一小时，最多支持查询近7天。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  StartTime: string
  /**
   * 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  EndTime: string
  /**
   * 对端客户端或者服务端的IP地址
   */
  RemoteIp?: string
}

/**
 * AI 样本管理，人脸数据操作。
 */
export interface AiSampleFaceOperation {
  /**
   * 操作类型，可选值：add（添加）、delete（删除）、reset（重置）。重置操作将清空该人物已有人脸数据，并添加 FaceContents 指定人脸数据。
   */
  Type: string
  /**
   * 人脸 ID 集合，当 Type为delete 时，该字段必填。
   */
  FaceIds?: Array<string>
  /**
   * 人脸图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串集合。
<li>当 Type为add 或 reset 时，该字段必填；</li>
<li>数组长度限制：5 张图片。</li>
注意：图片必须是单人像正面人脸较清晰的照片，像素不低于 200*200。
   */
  FaceContents?: Array<string>
}

/**
 * SVG水印模板输入参数
 */
export interface SvgWatermarkInputForUpdate {
  /**
   * 水印的宽度，支持 px，%，W%，H%，S%，L% 六种格式：
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素；当填 0px 且
 Height 不为 0px 时，表示水印的宽度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的宽度取原始 SVG 图像的宽度；</li>
<li>当字符串以 W% 结尾，表示水印 Width 为视频宽度的百分比大小，如 10W% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 H% 结尾，表示水印 Width 为视频高度的百分比大小，如 10H% 表示 Width 为视频高度的 10%；</li>
<li>当字符串以 S% 结尾，表示水印 Width 为视频短边的百分比大小，如 10S% 表示 Width 为视频短边的 10%；</li>
<li>当字符串以 L% 结尾，表示水印 Width 为视频长边的百分比大小，如 10L% 表示 Width 为视频长边的 10%；</li>
<li>当字符串以 % 结尾时，含义同 W%。</li>
默认值为 10W%。
   */
  Width?: string
  /**
   * 水印的高度，支持 px，%，W%，H%，S%，L% 六种格式：
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；当填 0px 且
 Width 不为 0px 时，表示水印的高度按原始 SVG 图像等比缩放；当 Width、Height 都填 0px 时，表示水印的高度取原始 SVG 图像的高度；</li>
<li>当字符串以 W% 结尾，表示水印 Height 为视频宽度的百分比大小，如 10W% 表示 Height 为视频宽度的 10%；</li>
<li>当字符串以 H% 结尾，表示水印 Height 为视频高度的百分比大小，如 10H% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 S% 结尾，表示水印 Height 为视频短边的百分比大小，如 10S% 表示 Height 为视频短边的 10%；</li>
<li>当字符串以 L% 结尾，表示水印 Height 为视频长边的百分比大小，如 10L% 表示 Height 为视频长边的 10%；</li>
<li>当字符串以 % 结尾时，含义同 H%。
默认值为 0px。</li>
   */
  Height?: string
}

/**
 * 内容审核 Ocr 文字敏感任务结果类型
 */
export interface AiReviewTaskTerrorismOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Ocr 文字敏感任务输入。
   */
  Input?: AiReviewTerrorismOcrTaskInput
  /**
   * 内容审核 Ocr 文字敏感任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewTerrorismOcrTaskOutput
}

/**
 * 自动探测硬字幕区域中，表示字幕区域坐标的数据结构。同时包含置信度。
 */
export interface SubtitleArea {
  /**
   * <p>检测到的字幕区域</p>
   */
  Area?: EraseArea
  /**
   * <p>检测区域的置信度</p><p>取值范围：[0, 100]</p>
   */
  Confidence?: number
}

/**
 * DescribeAigcTaskList返回参数结构体
 */
export interface DescribeAigcTaskListResponse {
  /**
   * <p>当前任务待返回总数</p>
   */
  Total?: number
  /**
   * <p>开始查询页</p>
   */
  PageNum?: number
  /**
   * <p>当前页要获取数据条目数</p>
   */
  PageSize?: number
  /**
   * <p>任务详情数据</p>
   */
  Tasks?: Array<AigcTaskListItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageSSAIChannel请求参数结构体
 */
export interface DescribeStreamPackageSSAIChannelRequest {
  /**
   * 广告插入配置ID。
   */
  ID: string
}

/**
 * 任务判断条件
 */
export interface Rules {
  /**
   * 判断条件id
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
  /**
   * 判断条件配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  Conditions?: Array<RuleConditionItem>
  /**
   * 条件列表的链接符号，取值如下：

- &&：逻辑与
- ||：逻辑或
   */
  Linker?: string
  /**
   * 满足判断条件执行节点索引；
注意：此字段可能返回 null，表示取不到有效值。
   */
  RearDriveIndexs?: Array<number | bigint>
}

/**
 * 文本关键识别结果。
 */
export interface AiRecognitionTaskOcrWordsResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 文本关键词识别任务输入信息。
   */
  Input?: AiRecognitionTaskOcrWordsResultInput
  /**
   * 文本关键词识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskOcrWordsResultOutput
}

/**
 * 语音鉴黄任务控制参数
 */
export interface PornAsrReviewTemplateInfo {
  /**
   * 语音鉴黄任务开关，可选值：
<li>ON：开启语音鉴黄任务；</li>
<li>OFF：关闭语音鉴黄任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 爆款复刻内容/风格参数
 */
export interface CloneViralContent {
  /**
   * <p>自定义提示词，对生成视频的要求</p>
   */
  UserPrompt?: string
  /**
   * <p>生成视频的目标语言，默认不指定，支持zh / en / ja / ko / es / pt / instrumental（纯音乐无口播）</p>
   */
  Language?: string
  /**
   * <p>目标市场，默认不指定。可选north_america / europe / china / japan / korea / sea / brazil</p>
   */
  Market?: string
  /**
   * <p>裂变程度。exact/low/medium/high，默认exact 1:1复刻</p>
   */
  FissionLevel?: string
}

/**
 * CreateAigcImageTask返回参数结构体
 */
export interface CreateAigcImageTaskResponse {
  /**
   * <p>返回的任务ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编辑/合成任务 视频流信息。
 */
export interface ComposeVideoStream {
  /**
   * 视频流的编码方式，可选值：
<li>H.264：H.264 编码（默认）。</li>
   */
  Codec?: string
  /**
   * 视频帧率，取值范围：[0, 60]，单位：Hz。  
默认值：0，表示和第一个视频帧率一致。
   */
  Fps?: number
  /**
   * 参考码率，单位 kbps，范围：50~35000。
如果设置，编码时会尽量按该码率进行编码。
如果不设置，服务将通过画面复杂度自动采用合适的码率。
   */
  Bitrate?: number
}

/**
 * 直播智能字幕结果
 */
export interface LiveSmartSubtitleResult {
  /**
   * 识别文本。
   */
  Text?: string
  /**
   * 翻译片段起始的 PTS 时间，单位：秒。
   */
  StartPTSTime?: number
  /**
   * 翻译片段终止的 PTS 时间，单位：秒。
   */
  EndPTSTime?: number
  /**
   * 翻译文本。
   */
  Trans?: string
  /**
   * 翻译开始UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 翻译结束UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 稳态标记。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SteadyState?: boolean
  /**
   * websocket与trtc实时翻译的UserId
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
}

/**
 * ModifyStreamPackageSSAIChannel返回参数结构体
 */
export interface ModifyStreamPackageSSAIChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LLM 大模型检测发现的单条问题
 */
export interface LLMDetectionIssue {
  /**
   * <p>问题分类标签。</p>
   */
  Tag?: string
  /**
   * <p>问题描述。</p>
   */
  Description?: string
  /**
   * <p>该问题的质量得分，范围 [0, 100]。</p>
   */
  Score?: number
  /**
   * <p>该问题的判断置信度，范围 [0, 100]。</p>
   */
  Confidence?: number
  /**
   * <p>问题起始时间（毫秒）。</p>
   */
  StartTimeMs?: number
  /**
   * <p>问题结束时间（毫秒）</p>
   */
  EndTimeMs?: number
  /**
   * <p>附加数据（JSON 格式），如严重程度等补充信息。</p>
   */
  ExtraData?: string
}

/**
 * 多模态理解URL输入
 */
export interface ModelChatUrlInputInfo {
  /**
   * <p>Url输入</p>
   */
  Url: string
}

/**
 * 语音违禁任务控制参数
 */
export interface ProhibitedAsrReviewTemplateInfoForUpdate {
  /**
   * 语音违禁任务开关，可选值：
<li>ON：开启语音违禁任务；</li>
<li>OFF：关闭语音违禁任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 智能抠图任务输入类型
 */
export interface AiAnalysisTaskCutoutInput {
  /**
   * <p>视频智能抠图模板 ID。</p>
   */
  Definition: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * ModifyAnimatedGraphicsTemplate返回参数结构体
 */
export interface ModifyAnimatedGraphicsTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 线性组装频道告警返回信息。
 */
export interface ChannelAlertResp {
  /**
   * Program告警聚合信息。
   */
  ProgramAlertCounts?: Array<ProgramAlertCounts>
  /**
   * Program告警明细信息。
   */
  ProgramAlertInfos?: Array<ProgramAlertInfos>
}

/**
 * DeleteAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface DeleteAdaptiveDynamicStreamingTemplateRequest {
  /**
   * 自适应转码模板唯一标识。
   */
  Definition: number
}

/**
 * 文本全文识别片段。
 */
export interface AiRecognitionTaskOcrFullTextSegmentItem {
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别片段结果集。
   */
  TextSet?: Array<AiRecognitionTaskOcrFullTextSegmentTextItem>
}

/**
 * 编辑视频的结果文件输出配置。
 */
export interface EditMediaOutputConfig {
  /**
   * 封装格式，可选值：mp4、hls、mov、flv、avi。默认是 mp4。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Container?: string
  /**
   * 剪辑模式，可选值：
normal（默认）：精准编辑
fast：快速编辑，处理速度更快但精准度一定程度降低
注意：fast只支持单文件，normal默认输出转码格式是h264
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * ModifyPersonSample返回参数结构体
 */
export interface ModifyPersonSampleResponse {
  /**
   * 素材信息。
   */
  Person?: AiSamplePerson
  /**
   * 处理失败的五官信息。
   */
  FailFaceInfoSet?: Array<AiSampleFailFaceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片质量评估任务。
 */
export interface ImageQualityConfig {
  /**
   * <p>图片质量评估维度</p><p>枚举值：</p><ul><li>Brightness： 亮度评估</li><li>Contrast： 对比度评估</li><li>Sharpness： 清晰度评估</li><li>IQA： 综合质量评估</li></ul>
   */
  Attributes: Array<string>
}

/**
 * ModifyStreamPackageSourceLocation请求参数结构体
 */
export interface ModifyStreamPackageSourceLocationRequest {
  /**
   * SourceLocation Id。
   */
  Id: string
  /**
   * 修改后的名称。
   */
  Name?: string
  /**
   * 基准URL。
   */
  BaseUrl?: string
  /**
   * 是否开启补片。
   */
  SegmentDeliverEnable?: boolean
  /**
   * 补片配置。
   */
  SegmentDeliverConf?: SegmentDeliverInfo
  /**
   * 是否开启package分发分片，默认开启。
   */
  SegmentDeliverUsePackageEnable?: boolean
}

/**
 * 媒体质检输入参数类型
 */
export interface AiQualityControlTaskInput {
  /**
   * 媒体质检模板 ID 。
可以直接使用预设模板，也可以在控制台自定义模板。预设模板如下：
- 10：开启所有质检项；
- 20：仅开启格式诊断对应质检项；
- 30：仅开启无参考打分对应质检项；
- 40：仅开启画面质量对应质检项。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Definition?: number
  /**
   * 渠道扩展参数json序列化字符串。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelExtPara?: string
}

/**
 * 视频检索入库任务的结果
 */
export interface VideoDBEntryTaskResult {
  /**
   * 入库的视频ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoId?: string
}

/**
 * 鉴黄任务控制参数。
 */
export interface PornConfigureInfoForUpdate {
  /**
   * 画面鉴黄控制参数。
   */
  ImgReviewInfo?: PornImgReviewTemplateInfoForUpdate
  /**
   * 语音鉴黄控制参数。
   */
  AsrReviewInfo?: PornAsrReviewTemplateInfoForUpdate
  /**
   * 文本鉴黄控制参数。
   */
  OcrReviewInfo?: PornOcrReviewTemplateInfoForUpdate
}

/**
 * CreateWorkflow返回参数结构体
 */
export interface CreateWorkflowResponse {
  /**
   * <p>工作流 ID。</p>
   */
  WorkflowId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Asr 文字涉黄信息
 */
export interface AiReviewPornAsrTaskOutput {
  /**
   * Asr 文字涉黄评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Asr 文字涉黄结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Asr 文字有涉黄嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
}

/**
 * 视频编辑/合成任务 转场元素信息。
 */
export interface ComposeTransitionItem {
  /**
   * 元素时长，时间支持：<li>以 s 结尾，表示时间点单位为秒，如 3s 表示时间点为第3秒。</li>
默认：1s
注意：
<li>必须是整数s，否则向下取整。</li>
<li>转场 前后必须紧挨着两个不为 Empty 的元素。</li>
<li>转场 Duration 必须小于前一个元素的 Duration，同时必须小于后一个元素的 Duration。</li>
<li>进行转场处理的两个元素，第二个元素在轨道上的起始时间会自动调整为前一个元素的结束时间减去转场的 Duration。</li>
   */
  Duration?: string
  /**
   * 转场操作列表。
默认：淡入淡出。
注意：图像转场操作和音频转场操作各自最多支持一个。
   */
  Transitions?: Array<ComposeTransitionOperation>
}

/**
 * DeleteStreamPackageSource请求参数结构体
 */
export interface DeleteStreamPackageSourceRequest {
  /**
   * Source Id。
   */
  Id: string
}

/**
 * 图片理解任务。
 */
export interface UnderstandImageConfig {
  /**
   * <p>图片理解模型</p><p>枚举值：</p><ul><li>understand-1.0-lite： 轻量理解模型</li><li>understand-1.0-flash： 质量-速度平衡理解模型</li><li>understand-1.0-pro： 高质量理解模型</li></ul>
   */
  Model: string
  /**
   * <p>图片理解指令</p>
   */
  Prompt: string
  /**
   * <p>图片理解模型参数，类型为 JSON 字符串。</p>
   */
  Parameters?: string
}

/**
 * DeleteAIAnalysisTemplate请求参数结构体
 */
export interface DeleteAIAnalysisTemplateRequest {
  /**
   * 视频内容分析模板唯一标识。
   */
  Definition: number
}

/**
 * DescribeMDPMPSUserInfo请求参数结构体
 */
export type DescribeMDPMPSUserInfoRequest = null

/**
 * 广告插入频道配置信息。
 */
export interface SSAIChannelInfo {
  /**
   * <p>频道ID，全局唯一标识。</p>
   */
  ID?: string
  /**
   * <p>频道名称。</p>
   */
  Name?: string
  /**
   * <p>广告源信息。</p>
   */
  ContentSource?: string
  /**
   * <p>播放地址。兼容旧版本参数，推荐使用HlsPlaybackPrefix或DashPlaybackPrefix</p>
   */
  PlaybackPrefix?: string
  /**
   * <p>hls播放地址</p>
   */
  HlsPlaybackPrefix?: string
  /**
   * <p>dash播放地址</p>
   */
  DashPlaybackPrefix?: string
  /**
   * <p>广告插入SSAI配置信息。</p>
   */
  SSAIInfo?: SSAIConf
  /**
   * <p>地域信息。</p>
   */
  Region?: string
  /**
   * <p>用于clickthrough地址</p>
   */
  SessionInitPrefix?: string
}

/**
 * 角色列表
 */
export interface Speakers {
  /**
   * <p>角色唯一标识</p>
   */
  SpeakerId: string
  /**
   * <p>绑定的音色 ID</p>
   */
  VoiceId: string
  /**
   * <p>性别：male / female，默认 male</p>
   */
  Gender?: string
  /**
   * <p>年龄段：child / teenager / youth / middle_aged/ senior，默认 youth</p>
   */
  AgeGroup?: string
  /**
   * <p>角色描述</p>
   */
  Description?: string
  /**
   * <p>角色人名术语表</p>
   */
  NameTerms?: Array<TermBase>
}

/**
 * 输入规则，当上传视频命中该规则时，即触发工作流。
 */
export interface WorkflowTrigger {
  /**
   * 触发器的类型，可选值：
<li>CosFileUpload：COS触发</li>
<li>AwsS3FileUpload：AWS触发，目前只支持转码任务。只有编排支持，工作流不支持。  </li>


   */
  Type: string
  /**
   * 当 Type 为 CosFileUpload 时必填且有效，为 COS 触发规则。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosFileUploadTrigger?: CosFileUploadTrigger
  /**
   * 当 Type 为 AwsS3FileUpload 时必填且有效，为 AWS S3 触发规则。

注意：目前AWS的S3、对应触发队列SQS、回调队列SQS的秘钥需要一致。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AwsS3FileUploadTrigger?: AwsS3FileUploadTrigger
}

/**
 * CreateAgentRecordTask请求参数结构体
 */
export interface CreateAgentRecordTaskRequest {
  /**
   * <p>直播间URL</p>
   */
  LiveRoomUrl: string
  /**
   * <p>最长录制时长</p><p>单位：分</p><p>最长支持720分</p>
   */
  MaxDurationMinutes: number
  /**
   * <p>文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。</p>
   */
  StoreCosParam: AgentStoreCosParam
  /**
   * <p>定时录制开始时刻</p><p>参数格式：2026-07-03T12:10:28.065902+08:00</p><p>空表示提交后立即开始录制；非空表示从该时刻开始录制</p>
   */
  StartTime?: string
  /**
   * <p>中断策略</p><p>枚举值：</p><ul><li>STOP_ON_INTERRUPT： 直播流中断后立即结束录制</li><li>CONTINUE_UNTIL_END： 直播流中断时忽略中断，继续录制直到任务结束时间</li></ul><p>默认值：STOP_ON_INTERRUPT</p>
   */
  InterruptPolicy?: string
}

/**
 * DescribeBlindWatermarkTemplates请求参数结构体
 */
export interface DescribeBlindWatermarkTemplatesRequest {
  /**
   * 数字水印模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 数字水印模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 数字水印类型，可选值：<li>blind-basic：基础版权数字水印；</li><li>blind-nagra：Nagra取证水印；</li>
   */
  Type?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数
<li>默认值：10；</li>
<li>最大值：100。</li>
   */
  Limit?: number
}

/**
 * 翻译详细输出结果
 */
export interface PureSubtitleTransResultOutput {
  /**
   * 字幕文件存储位置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 多语言翻译的结果集合
   */
  SubtitleResults?: Array<SubtitleTransResultItem>
}

/**
 * DeleteVoice请求参数结构体
 */
export interface DeleteVoiceRequest {
  /**
   * <p>音色Id</p>
   */
  VoiceId: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * CreateStreamLinkOutputInfo返回参数结构体
 */
export interface CreateStreamLinkOutputInfoResponse {
  /**
   * 创建后的Output信息。
   */
  Info?: DescribeOutput
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AWS S3存储输入
 */
export interface S3InputInfo {
  /**
   * <p>S3 bucket。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3Bucket: string
  /**
   * <p>S3 bucket 对应的区域，目前支持：<br>us-east-1<br>eu-west-3</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3Region: string
  /**
   * <p>S3 bucket 中的媒体资源路径。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3Object: string
  /**
   * <p>AWS 内网访问 媒体资源的密钥id。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretId?: string
  /**
   * <p>AWS 内网访问 媒体资源的密钥key。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretKey?: string
}

/**
 * Aigc任务详细信息
 */
export interface AigcTaskListItem {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务类型</p><p>枚举值：</p><ul><li>VideoRedraw： 转绘任务</li><li>AIDrama： AI漫剧任务</li></ul>
   */
  TaskType?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>PENDING： 任务等待调度</li><li>RUNNING： 任务运行中</li><li>FINISHED： 任务执行成功</li><li>STOP： 任务被中止</li><li>FAILED： 任务失败</li><li>TIMEOUT： 任务超时</li></ul>
   */
  TaskStatus?: string
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>任务开始调度时间</p>
   */
  ScheduledTime?: string
  /**
   * <p>任务结束时间</p>
   */
  FinishedTime?: string
  /**
   * <p>任务结果Url</p>
   */
  Urls?: Array<string>
  /**
   * <p>任务执行错误码</p>
   */
  TaskResultCode?: number
  /**
   * <p>任务执行错误信息</p>
   */
  TaskResultMsg?: string
  /**
   * <p>输出视频的分辨率</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Resolution?: string
  /**
   * <p>输出视频的宽高比</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ratio?: string
  /**
   * <p>任务请求包</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestBody?: string
  /**
   * <p>任务其他信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfo?: string
  /**
   * <p>任务子状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stage?: string
}

/**
 * DescribeAsrHotwordsList请求参数结构体
 */
export interface DescribeAsrHotwordsListRequest {
  /**
   * 检索参数，根据热词库 id 查询
   */
  HotwordsId?: string
  /**
   * 检索参数，根据热词库名称查询
   */
  Name?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认返回所有热词库
   */
  Limit?: number
  /**
   * 热词排序顺序

0：升序（默认）
1：降序
   */
  OrderType?: number
  /**
   * 根据某个字段排序，默认使用创建时间，使用非法字段视为默认情况

- CreateTime：创建时间排序
- UpdateTime：更新时间排序
- Name：热词库名称排序
- WordCount：热词数量排序
- HotwordsId：热词库 id 排序
   */
  OrderBy?: string
  /**
   * 0 临时热词 1 文件热词
   */
  Types?: Array<number | bigint>
}

/**
 * 智能描述结果信息
 */
export interface AiAnalysisTaskDescriptionOutput {
  /**
   * 视频智能描述列表。
   */
  DescriptionSet: Array<MediaAiAnalysisDescriptionItem>
}

/**
 * CloneVoice返回参数结构体
 */
export interface CloneVoiceResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>克隆生成的音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>合成音频的base64编码</p>
   */
  AudioData?: string
  /**
   * <p>合成音频Url，有效期24小时</p>
   */
  AudioUrl?: string
  /**
   * <p>扩展信息，json字符串</p>
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 转推的RTP目标地址信息。
 */
export interface RTPAddressDestination {
  /**
   * <p>转推的目标地址的IP。</p>
   */
  Ip: string
  /**
   * <p>转推的目标地址的端口。</p>
   */
  Port: number
}

/**
 * DescribeStreamPackageLinearAssemblyProgramSchedules返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramSchedulesResponse {
  /**
   * Program的调度列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<LinearAssemblyProgramInfo>
  /**
   * 页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAdaptiveDynamicStreamingTemplates返回参数结构体
 */
export interface DescribeAdaptiveDynamicStreamingTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 转自适应码流模板详情列表。
   */
  AdaptiveDynamicStreamingTemplateSet?: Array<AdaptiveDynamicStreamingTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWatermarkTemplates请求参数结构体
 */
export interface DescribeWatermarkTemplatesRequest {
  /**
   * 水印模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 水印类型过滤条件，可选值：
<li>image：图片水印；</li>
<li>text：文字水印。</li>
   */
  Type?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数
<li>默认值：10；</li>
<li>最大值：100。</li>
   */
  Limit?: number
  /**
   * 水印模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * DescribeStreamPackageActivateState请求参数结构体
 */
export type DescribeStreamPackageActivateStateRequest = null

/**
 * 内容审核 Ocr 文字审核嫌疑片段
 */
export interface MediaContentReviewOcrTextSegmentItem {
  /**
   * 嫌疑片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 嫌疑片段结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 嫌疑片段置信度。
   */
  Confidence?: number
  /**
   * 嫌疑片段审核结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 嫌疑关键词列表。
   */
  KeywordSet?: Array<string>
  /**
   * 嫌疑文字出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * DeleteBlindWatermarkTemplate返回参数结构体
 */
export interface DeleteBlindWatermarkTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI配音任务
 */
export interface AIDubbingTaskInput {
  /**
   * <p>AI配音模板id。</p>
   */
  Definition?: number
  /**
   * <p>AI配音自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定配音参数。</p>
   */
  RawParameter?: RawAIDubbingParameter
  /**
   * <p>AI配音自定义参数，当 Definition 不填 0 时有效。 当填写了该结构中的部分配音参数时，将使用填写的参数覆盖AI配音模板中的参数。 该参数用于高度定制场景，建议您仅使用 Definition 指定配音参数。</p>
   */
  OverrideParameter?: OverrideAIDubbingParameter
  /**
   * <p>文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>外部源字幕文件信息。</p>
   */
  SrcSubtitleInfo?: MediaInputInfo
  /**
   * <p>外部字幕文件信息，译文字幕。</p>
   */
  DstSubtitleInfos?: Array<DstSubtitleInput>
  /**
   * <p>文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li><p><strong>注意</strong>：目前不支持<code>BatchProcessMedia</code>接口。</p>
   */
  OutputObjectPath?: string
  /**
   * <p>AI配音扩展参数，序列化的 json 字符串。</p>
   */
  ExtendedParameter?: string
  /**
   * <p>关联剧集ID。<br>注意：配音模式为按角色智能配音时此值生效。</p>
   */
  DramaId?: string
}

/**
 * 源信息。
 */
export interface SourceInfo {
  /**
   * 名称。
   */
  Name?: string
  /**
   * source类型，区分直播Live和点播Vod。
   */
  Type?: string
  /**
   * 源配置。
   */
  PackageConf?: Array<SourcePackageConf>
  /**
   * ID。
   */
  Id?: string
  /**
   * 创建时间戳。
   */
  CreateTime?: number
  /**
   * 更新时间戳。
   */
  UpdateTime?: number
  /**
   * Region。
   */
  Region?: string
  /**
   * 源标签
   */
  SourceTags?: Array<SourceTag>
}

/**
 * 智能字幕翻译的输入。
 */
export interface SmartSubtitleTaskResultInput {
  /**
   * <p>智能字幕模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>智能字幕自定义参数，当 Definition 填 0 时有效。<br>该参数用于高度定制场景，建议您优先使用 Definition 指定智能字幕参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RawParameter?: RawSmartSubtitleParameter
  /**
   * <p>扩展参数。</p>
   */
  UserExtPara?: string
}

/**
 * BatchStartStreamLinkFlow请求参数结构体
 */
export interface BatchStartStreamLinkFlowRequest {
  /**
   * EventId。
   */
  EventId: string
  /**
   * Event关联的流Id数组，如果不传默认启动Event下面的所有媒体传输流。
   */
  FlowIds?: Array<string>
}

/**
 * 图片水印模板输入参数
 */
export interface ImageWatermarkInput {
  /**
   * 水印图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。支持 jpeg、png 图片格式。
   */
  ImageContent: string
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。取值范围为[8, 4096]。</li>
当宽高都不填或者为0时，默认为 10%。
   */
  Width?: string
  /**
   * 水印的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。取值范围为0或[8, 4096]。</li>
默认值：0px，表示 Height 按照原始水印图片的宽高比缩放。
   */
  Height?: string
  /**
   * 水印重复类型。使用场景：水印为动态图像。取值范围：
<li>once：动态水印播放完后，不再出现；</li>
<li>repeat_last_frame：水印播放完后，停留在最后一帧；</li>
<li>repeat：水印循环播放，直到视频结束（默认值）。</li>
   */
  RepeatType?: string
}

/**
 * 爆款复刻输出配置
 */
export interface CloneViralOutputOption {
  /**
   * <p>输出类型。默认url</p><p>枚举值：</p><ul><li>url： 临时链接，有效期24小时</li><li>cos： 指定cos桶和路径</li></ul>
   */
  Type?: string
  /**
   * <p>自定义cos信息</p>
   */
  CosInfo?: CloneViralCosInfo
}

/**
 * SRT FEC 设置
 */
export interface SRTFECSimpleOptions {
  /**
   * 是否开启 FEC
   */
  Enable?: boolean
}

/**
 * BatchProcessMedia返回参数结构体
 */
export interface BatchProcessMediaResponse {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播录制结果
 */
export interface LiveRecordResult {
  /**
   * 直播录制文件的目标存储。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 直播录制文件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileList?: Array<LiveRecordFile>
}

/**
 * 语音全文识别任务控制参数
 */
export interface AsrFullTextConfigureInfoForUpdate {
  /**
   * 语音全文识别任务开关，可选值：
<li>ON：开启智能语音全文识别任务；</li>
<li>OFF：关闭智能语音全文识别任务。</li>
   */
  Switch?: string
  /**
   * 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件。</li>
   */
  SubtitleFormat?: string
  /**
   * 视频源语言。
   */
  SourceLanguage?: string
}

/**
 * 媒体质检任务结果类型
 */
export interface ScheduleExecRuleTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 条件判断任务的输入。
   */
  Input?: ExecRulesTask
  /**
   * 条件判断任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: ExecRuleTaskData
}

/**
 * 直播录制输出文件信息
 */
export interface LiveRecordFile {
  /**
   * 直播录制文件地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
  /**
   * 直播录制文件大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 直播录制文件时长
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duration?: number
  /**
   * 直播录制文件开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 直播录制文件结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
}

/**
 * DescribeStreamPackageActivateState返回参数结构体
 */
export interface DescribeStreamPackageActivateStateResponse {
  /**
   * 用户已激活为0，否则为非0。
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编辑/合成任务  媒体素材源信息。
 */
export interface ComposeSourceMedia {
  /**
   * 媒体对应的素材ID，即 FileInfos 列表中对应素材的 ID。
   */
  FileId: string
  /**
   * 媒体位于素材的起始时间，时间点支持 s、% 两种格式：
<li>当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；</li>
<li>当字符串以 % 结尾，表示时间点为素材时长的百分比大小，如10%表示时间点为素材第10% 的时刻。</li>
默认：0s
   */
  StartTime?: string
  /**
   * 媒体位于素材的结束时间，和 StartTime 构成媒体在源素材的时间区间，时间点支持 s、% 两种格式：
<li>当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；</li>
<li>当字符串以 % 结尾，表示时间点为素材时长的百分比大小，如10%表示时间点为素材第10%的时间。</li>
默认：如果对应轨道时长有设置，则默认轨道时长，否则为素材时长，无时长的素材默认为 1 秒。
注意：至少需要大于 StartTime 0.02 秒。

   */
  EndTime?: string
}

/**
 * 智能标签任务控制参数
 */
export interface TagConfigureInfoForUpdate {
  /**
   * 智能标签任务开关，可选值：
<li>ON：开启智能标签任务；</li>
<li>OFF：关闭智能标签任务。</li>
   */
  Switch?: string
}

/**
 * DescribeStreamLinkEventAttachedFlows请求参数结构体
 */
export interface DescribeStreamLinkEventAttachedFlowsRequest {
  /**
   * EventId。
   */
  EventId: string
  /**
   * 当前页数，默认1。
   */
  PageNum?: number
  /**
   * 每页大小，默认1000。
   */
  PageSize?: number
}

/**
 * CreatePersonSample返回参数结构体
 */
export interface CreatePersonSampleResponse {
  /**
   * 素材信息。
   */
  Person?: AiSamplePerson
  /**
   * 处理失败的五官定位信息。
   */
  FailFaceInfoSet?: Array<AiSampleFailFaceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateContentReviewTemplate返回参数结构体
 */
export interface CreateContentReviewTemplateResponse {
  /**
   * 内容审核模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyBlindWatermarkTemplate返回参数结构体
 */
export interface ModifyBlindWatermarkTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageSSAIChannels返回参数结构体
 */
export interface DescribeStreamPackageSSAIChannelsResponse {
  /**
   * 广告插入配置信息。
   */
  Infos?: Array<SSAIChannelInfo>
  /**
   * 页码。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总条目数。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI配音任务结果
 */
export interface AIDubbingTaskResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>AI配音任务输入。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: AIDubbingTaskInput
  /**
   * <p>AI配音任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AIDubbingTaskOutput
  /**
   * <p>任务进度。</p>
   */
  Progress?: number
  /**
   * <p>任务开始执行的时间，采用 ISO 日期格式。</p>
   */
  BeginProcessTime?: string
  /**
   * <p>任务执行完毕的时间，采用 ISO 日期格式。</p>
   */
  FinishTime?: string
}

/**
 * DescribeAIAnalysisTemplates请求参数结构体
 */
export interface DescribeAIAnalysisTemplatesRequest {
  /**
   * 视频内容分析模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，不填则返回所有，可选值：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 视频内容分析模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * 违禁任务控制参数
 */
export interface ProhibitedConfigureInfoForUpdate {
  /**
   * 语音违禁控制参数。
   */
  AsrReviewInfo?: ProhibitedAsrReviewTemplateInfoForUpdate
  /**
   * 文本违禁控制参数。
   */
  OcrReviewInfo?: ProhibitedOcrReviewTemplateInfoForUpdate
}

/**
 * 视频编辑/合成任务 空白占位元素信息。
 */
export interface ComposeEmptyItem {
  /**
   * 元素时长，时间支持：
<li>以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒。</li>
   */
  Duration: string
}

/**
 * 对于含有多个音/视频轨的流，可以指定需要使用的轨道
 */
export interface PidSelector {
  /**
   * 对于含有多音轨的流, 可以通过输入PID来指定需要使用的音轨，PID可以输入1到8191之间的正整数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioPID?: Array<number | bigint>
  /**
   * 对于含有多个视频轨的流，可以通过输入PID来指定需要使用的视频轨，PID可以输入1到8191之间的正整数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoPID?: Array<number | bigint>
}

/**
 * DeleteWordSamples请求参数结构体
 */
export interface DeleteWordSamplesRequest {
  /**
   * <p>关键词，数组长度限制：100 个词。</p>
   */
  Keywords: Array<string>
}

/**
 * SRT输入源地址。
 */
export interface SRTSourceAddressReq {
  /**
   * 对端IP或域名。
   */
  Ip: string
  /**
   * 对端端口。
   */
  Port: number
}

/**
 * DescribeLiveRecordTemplates返回参数结构体
 */
export interface DescribeLiveRecordTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 录制模板详情列表。
   */
  LiveRecordTemplateSet?: Array<LiveRecordTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableSchedule请求参数结构体
 */
export interface EnableScheduleRequest {
  /**
   * 编排唯一标识。
   */
  ScheduleId: number
}

/**
 * ModifyDocToVideoTaskStatus返回参数结构体
 */
export interface ModifyDocToVideoTaskStatusResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableWorkflow请求参数结构体
 */
export interface EnableWorkflowRequest {
  /**
   * 工作流 ID。
   */
  WorkflowId: number
}

/**
 * 自定义服务器信息。
 */
export interface NameServer {
  /**
   * 名称。
   */
  Name?: string
  /**
   * 地址。
   */
  Url?: string
}

/**
 * 自定义转码的规格参数。
 */
export interface RawTranscodeParameter {
  /**
   * 封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a。其中，mp3、flac、ogg、m4a 为纯音频文件。
   */
  Container: string
  /**
   * 是否去除视频数据，取值：
<li>0：保留；</li>
<li>1：去除。</li>
默认值：0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，取值：
<li>0：保留；</li>
<li>1：去除。</li>
默认值：0。
   */
  RemoveAudio?: number
  /**
   * 视频流配置参数，当 RemoveVideo 为 0，该字段必填。
   */
  VideoTemplate?: VideoTemplateInfo
  /**
   * 音频流配置参数，当 RemoveAudio 为 0，该字段必填。
   */
  AudioTemplate?: AudioTemplateInfo
  /**
   * 极速高清转码参数。
   */
  TEHDConfig?: TEHDConfig
  /**
   * 扩展参数，序列化的 json 字符串。
   */
  StdExtInfo?: string
  /**
   * 音视频增强配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: EnhanceConfig
  /**
   * 字幕参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleTemplate?: SubtitleTemplate
}

/**
 * 任务处理的事件通知配置。
 */
export interface LiveStreamTaskNotifyConfig {
  /**
   * 通知类型：
TDMQ-CMQ：消息队列
"URL"： 指定URL时HTTP回调推送到 NotifyUrl 指定的地址，回调协议http+json，包体内容同[解析直播事件通知接口](https://cloud.tencent.com/document/product/862/39229) 的输出参数

<font color="red"> 注：不填或为空时不发送回调，如需回调需填写对应类型值。 </font>
   */
  NotifyType?: string
  /**
   * HTTP回调地址，NotifyType为URL时必填。
   */
  NotifyUrl?: string
  /**
   * 有 Queue 和 Topic 两种模型。
   */
  CmqModel?: string
  /**
   * TDMQ-CMQ 的园区，如 sh，bj 等。
   */
  CmqRegion?: string
  /**
   * 当模型为 Queue 时有效，表示接收事件通知的 TDMQ-CMQ 的队列名。
   */
  QueueName?: string
  /**
   * 当模型为 Topic 时有效，表示接收事件通知的 TDMQ-CMQ 的主题名。
   */
  TopicName?: string
  /**
   * 用于生成回调签名的 Key。
注意：此字段可能返回 null，表示取不到有效值。
   */
  NotifyKey?: string
}

/**
 * 视频流配置参数
 */
export interface VideoTemplateInfo {
  /**
   * 视频流的编码格式，可选值：
<li>h264：H.264 编码</li>
<li>h265：H.265 编码</li>
<li>h266：H.266 编码</li>
<li>av1：AOMedia Video 1 编码</li>
<li>vp8：VP8 编码</li>
<li>vp9：VP9 编码</li>
<li>mpeg2：MPEG2 编码</li>
<li>dnxhd：DNxHD 编码</li>
<li>mv-hevc：MV-HEVC 编码</li>

注意：av1 编码容器目前只支持 mp4 ，webm，mkv。
注意：H.266 编码容器目前只支持 mp4 ，hls，ts，mov。
注意：VP8、VP9编码容器目前只支持webm，mkv。
注意：MPEG2、dnxhd 编码容器目前只支持mxf。
注意：MV-HEVC编码容器目前只支持mp4，hls，mov。其中hls格式只支持mp4分片格式。且要求输入源为全景视频（带多视角）。
   */
  Codec: string
  /**
   * 视频帧率，取值范围：
当FpsDenominator的值为空时，范围：[0, 120]，单位：Hz；
当FpsDenominator的值不为空时，Fps/FpsDenominator的范围：[0,120]
当取值为 0，表示帧率和原始视频保持一致。
   */
  Fps: number
  /**
   * 视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。
当取值为 0，表示视频码率和原始视频保持一致。
   */
  Bitrate: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
注意：自适应模式时，Width不能小于Height。
   */
  ResolutionAdaptive?: string
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
注意：Codec为MV-HEVC时可以支持到7680
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
注意：Codec为MV-HEVC时可以支持到7680
   */
  Height?: number
  /**
   * 关键帧 I 帧之间的间隔，允许按帧或秒自定义GOP长度，取值范围：0 和 [1, 100000]，
当填 0 或不填时，系统将自动设置 gop 长度。
   */
  Gop?: number
  /**
   * Gop数值单位，可选值：
frame：表示帧
second：表示秒
默认值：frame
注意：此字段可能返回 null，表示取不到有效值。
   */
  GopUnit?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。</li>
<li>smarttailor：智能剪裁：智能选取视频画面，来保证画面比例裁剪。</li>
默认值：black 。
   */
  FillType?: string
  /**
   * 视频的恒定码率控制因子，取值范围为[0, 51]，不填表示“自动”。如果没有特殊需求，建议不指定该参数。
当Mode参数设置为VBR时，如果同时配置了Vcrf值，MPS将在VBR模式下处理视频，同时考虑Vcrf和Bitrate参数的设置，以平衡视频质量、码率、转码效率和文件大小。
当Mode参数设置为CRF，Bitrate设置将失效，编码将根据Vcrf值进行。
当Mode参数选择ABR或CBR时，无需配置Vcrf值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Vcrf?: number
  /**
   * 分片平均时长，范围：（0-10]，单位：秒
不填表示自动，将根据视频的GOP等特征自动选择合适的分片时长。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsTime?: number
  /**
   * hls 分片类型，可选值 ：
<li>0：HLS+TS 切片</li>
<li>2：HLS+TS byte range</li>
<li>7：HLS+MP4 切片</li>
<li>5：HLS+MP4 byte range</li>
默认值：0
注意：该字段用于普通/极速高清转码设置，对自适应码流不生效，如需给自适应码流配置分片类型，可以使用外层字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentType?: number
  /**
   * 帧率分母部分
注意：值必须大于0
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsDenominator?: number
  /**
   * 3D视频拼接方式，仅mv-hevc，3D视频生效，可选值：
<li>side_by_side：原视频内容左右排列布局</li>
<li>top_bottom：原视频内容上下排列布局</li>
计费将按照切分后的分辨率尺寸上报用量及计费；
默认值:side_by_side
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stereo3dType?: string
  /**
   * Profile，适用于不同场景。
baseline: 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。
main: 主流Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。
high: 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。
default：随原视频自动填充。    

仅编码标准选择h264时出现该配置， 支持 baseline/main/high，默认为：default
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoProfile?: string
  /**
   * 编码器级别，默认为自动（""）
若编码标准选择H264: 支持以下选项：""，1 , 1.1 , 1.2 , 1.3 , 2 , 2.1 , 2.2 , 3 , 3.1 , 3.2 , 4 , 4.1 , 4.2 , 5 , 5.1
若编码标准选择H265: 支持以下选项：""，1 , 2 , 2.1 , 3 , 3.1 , 4 , 4.1 , 5 , 5.1 , 5.2 , 6 , 6.1 , 6.2 , 8.5
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoLevel?: string
  /**
   * 参考帧之间的B帧数，默认选自动，支持 0 - 16
注意：不填表示使用自动
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bframes?: number
  /**
   * 码率控制模式：可选值：
VBR（Variable Bit Rate）：动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。
ABR（Average Bit Rate）：平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。
CBR（Constant Bit Rate）：恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。
VCRF（Constant Rate Factor）：恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。
默认选择 VBR
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 显示高宽比，可选值：[1:1，2:1，default]
默认值：default
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sar?: string
  /**
   * 自适应I帧决策，开启后，媒体处理将自动识别视频中不同场景之间的过渡点（通常是视觉上显著不同的帧，比如从一个镜头切换到另一个镜头），在这些点自适应插入关键帧（I帧），从而提高视频的随机访问性和编码效率。可选值：
0：关闭自适应I帧决策 
1：使用自适应I帧决策
默认值：0
注意：此字段可能返回 null，表示取不到有效值。
   */
  NoScenecut?: number
  /**
   * 比特位：支持8/10，默认为8
注意：此字段可能返回 null，表示取不到有效值。
   */
  BitDepth?: number
  /**
   * 保持原始时间戳：可选值：
0：表示关闭
1：表示打开
默认是关闭
注意：此字段可能返回 null，表示取不到有效值。
   */
  RawPts?: number
  /**
   * 按比例压缩码率，开启后，将根据比例来调整输出视频的码率。填写压缩率后，系统会根据视频源码率自动计算目标输出码率。压缩率范围0-100
不填此值表示不开启，默认不开启
注意：此字段可能返回 null，表示取不到有效值。
   */
  Compress?: number
  /**
   * 启动时分片时长
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentSpecificInfo?: SegmentSpecificInfo
  /**
   * 模板是否开启场景化 
0：不开启 
1：开启 
默认值：0	
注意：只有此字段值为1时，SceneType和CompressType字段的值才会生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScenarioBased?: number
  /**
   * 视频场景化，可选值： 
normal：通用转码场景：通用转码压缩场景。
pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 
materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 
ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 
e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 
educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。 
默认值：normal
注意：要使用此值ScenarioBased的值必须为1，否则此值不生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  SceneType?: string
  /**
   * 转码策略，可选值： 
ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 
standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 
high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 
low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 
默认值：standard_compress 
注：若需要在电视上观看视频，不建议使用ultra_compress策略。ultra_compress策略计费标准为极速高清转码 + 音视频增强-去毛刺。
注意：要使用此值ScenarioBased的值必须为1，否则此值不生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompressType?: string
}

/**
 * 音频降噪配置
 */
export interface AudioDenoiseConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
}

/**
 * 音频增强编辑
 */
export interface AudioEnhanceEditConfig {
  /**
   * <p>能力配置开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>音频编辑类型</p><p>枚举值：</p><ul><li>restore： 修复</li></ul><p>开关开启时，必须显式指定枚举值</p>
   */
  Type?: string
}

/**
 * 文本鉴黄任务控制参数。
 */
export interface PornOcrReviewTemplateInfoForUpdate {
  /**
   * 文本鉴黄任务开关，可选值：
<li>ON：开启文本鉴黄任务；</li>
<li>OFF：关闭文本鉴黄任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * AI配音外部翻译字幕信息
 */
export interface DstSubtitleInput {
  /**
   * <p>外部翻译字幕信息。</p>
   */
  DstSubtitleInfo?: MediaInputInfo
}

/**
 * 内容审核 Ocr 文字鉴黄任务结果类型
 */
export interface AiReviewTaskPornOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Ocr 文字鉴黄任务输入。
   */
  Input?: AiReviewPornOcrTaskInput
  /**
   * 内容审核 Ocr 文字鉴黄任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPornOcrTaskOutput
}

/**
 * DescribeLiveRecordTemplates请求参数结构体
 */
export interface DescribeLiveRecordTemplatesRequest {
  /**
   * 录制模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，不填则返回所有，可选值：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 录制模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * DescribeStreamLinkFlow请求参数结构体
 */
export interface DescribeStreamLinkFlowRequest {
  /**
   * 流Id。
   */
  FlowId: string
}

/**
 * 视频裂变输入
 */
export interface AiFissionInput {
  /**
   * <p>视频裂变参考图url</p>
   */
  ImageUrls: Array<string>
  /**
   * <p>视频裂变商品信息参考文案</p>
   */
  Text?: string
}

/**
 * DescribeStreamPackageSourceLocation返回参数结构体
 */
export interface DescribeStreamPackageSourceLocationResponse {
  /**
   * SourceLocation信息。
   */
  Info?: SourceLocationInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAigcAudioTask请求参数结构体
 */
export interface CreateAigcAudioTaskRequest {
  /**
   * <p>模型名称。生音乐当前支持的模型: GL、MiniMaxMusic、EL、Mureka。</p>
   */
  ModelName?: string
  /**
   * <p>指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。<br>模型GL支持的版本号：3.0-clip、3.0-pro。<br>模型MiniMaxMusic支持的版本号：2.0、2.5、2.6， 3.0。<br>模型EL支持的版本号: compose_v2、sound_t2s_v2。<br>模型Mureka支持的版本号: song_8、song_9、song_9.5、instrumental_8、instrumental_9、instrumental_9.5。</p>
   */
  ModelVersion?: string
  /**
   * <p>指定场景生音频。音乐: music。</p>
   */
  SceneType?: string
  /**
   * <p>生成音乐的描述。(注：最大支持2000字符)。</p>
   */
  Prompt?: string
  /**
   * <p>参考视频信息。仅部分模型支持。</p><ol><li>Kling的视频生音效。</li><li>EL的视频配背景音乐。</li></ol>
   */
  VideoInfos?: Array<AigcAudioReferenceVideoInfo>
  /**
   * <p>传入参考音频信息。</p><ol><li>MiniMaxMusic的翻唱功能使用。</li></ol><p>比如传入音频生成音乐时需要传入。</p>
   */
  AudioInfos?: Array<AigcAudioReferenceAudioInfo>
  /**
   * <p>文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。</p>
   */
  StoreCosParam?: AigcStoreCosParam
  /**
   * <p>用于传入要求的额外参数。</p>
   */
  ExtraParameters?: AigcAudioExtraParam
  /**
   * <p>用于传入一些模型需要的特殊场景参数，Json格式序列化成字符串。<br>示例MinimaxMusic模型传入歌词时：<br>{"lyric":{"小马在快乐奔跑，花儿在开放"}}</p><ol><li>MiniMaxMusic生纯音乐参数使用示例: &quot;AdditionalParameters&quot;:&quot;{"is_instrumental":true}&quot;。<br>支持的透传参数有: lyrics，is_instrumental，aigc_watermark，sample_rate，bitrate。</li><li>EL生音乐支持透传的参数有:<br>PromptInfluence，WithTimestamps，CompositionPlan，ForceInstrumental等参数。</li><li>Mureka模型支持的透传参数有：<br>n: 指定输出音频文件数。<br>非instrumental版本支持：lyrics，gender，reference_id，melody_id。<br>instrumental版本支持：instrumental_id。</li></ol>
   */
  AdditionalParameters?: string
  /**
   * <p>接口操作者名称。</p>
   */
  Operator?: string
}

/**
 * 任务查询结果类型
 */
export interface MediaProcessTaskResult {
  /**
   * 任务的类型，可以取的值有：
<li>Transcode：转码</li>
<li>AnimatedGraphics：转动图</li>
<li>SnapshotByTimeOffset：时间点截图</li>
<li>SampleSnapshot：采样截图</li>
<li>ImageSprites：雪碧图</li>
<li>CoverBySnapshot：截图做封面</li>
<li>AdaptiveDynamicStreaming：自适应码流</li>
   */
  Type?: string
  /**
   * 视频转码任务的查询结果，当任务类型为 Transcode 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeTask?: MediaProcessTaskTranscodeResult
  /**
   * 视频转动图任务的查询结果，当任务类型为 AnimatedGraphics 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnimatedGraphicTask?: MediaProcessTaskAnimatedGraphicResult
  /**
   * 对视频按时间点截图任务的查询结果，当任务类型为 SnapshotByTimeOffset 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetTask?: MediaProcessTaskSnapshotByTimeOffsetResult
  /**
   * 对视频采样截图任务的查询结果，当任务类型为 SampleSnapshot 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SampleSnapshotTask?: MediaProcessTaskSampleSnapshotResult
  /**
   * 对视频截雪碧图任务的查询结果，当任务类型为 ImageSprite 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageSpriteTask?: MediaProcessTaskImageSpriteResult
  /**
   * 转自适应码流任务查询结果，当任务类型为 AdaptiveDynamicStreaming 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveDynamicStreamingTask?: MediaProcessTaskAdaptiveDynamicStreamingResult
}

/**
 * DeleteStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyChannelRequest {
  /**
   * 频道id。
   */
  Id: string
}

/**
 * 媒体质检任务结果类型
 */
export interface ScheduleQualityControlTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 媒体质检任务的输入。
   */
  Input?: AiQualityControlTaskInput
  /**
   * 媒体质检任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: QualityControlData
  /**
   * 任务执行进度。
   */
  Progress?: number
}

/**
 * 消息内容片段。
 */
export interface ModelChatContentPart {
  /**
   * <p>内容类型</p><p>枚举值：</p><ul><li>text： 文本内容</li><li>input_image： 图片输入</li><li>input_video： 视频输入</li><li>input_audio： 音频输入</li><li>input_file： 文件输入</li></ul>
   */
  Type: string
  /**
   * <p>文本消息</p><p>Type=text 时必填</p>
   */
  Text?: string
  /**
   * <p>图片输入</p><p>Type=input_image 时必填</p>
   */
  InputImage?: ModelChatInputImage
  /**
   * <p>视频输入</p><p>Type=input_video 时必填</p>
   */
  InputVideo?: ModelChatInputVideo
  /**
   * <p>音频输入</p><p>Type=input_audio 时必填</p>
   */
  InputAudio?: ModelChatInputAudio
  /**
   * <p>文件输入</p><p>Type=input_file 时必填</p>
   */
  InputFile?: ModelChatInputFile
}

/**
 * 字幕位置信息
 */
export interface SubtitlePosition {
  /**
   * 居中位置时Y的坐标值
   */
  CenterY?: number
}

/**
 * DeleteQualityControlTemplate请求参数结构体
 */
export interface DeleteQualityControlTemplateRequest {
  /**
   * 媒体质检模板唯一标识。
   */
  Definition: number
}

/**
 * 广告配置及广告类型维度下的SSAI用量详情
 */
export interface UsageDetail {
  /**
   * <p>广告配置uniq_id</p>
   */
  UniqId?: string
  /**
   * <p>广告配置id</p>
   */
  ChannelId?: string
  /**
   * <p>广告配置名称</p>
   */
  ChannelName?: string
  /**
   * <p>广告类型</p>
   */
  AdType?: string
  /**
   * <p>广告请求成功数</p>
   */
  AdRequestSuccess?: number
  /**
   * <p>广告请求失败数</p>
   */
  AdRequestFail?: number
  /**
   * <p>广告曝光数</p>
   */
  Impression?: number
  /**
   * <p>广告开始播放数</p>
   */
  Start?: number
  /**
   * <p>广告播放到1/4处数</p>
   */
  FirstQuarter?: number
  /**
   * <p>广告播放到1/2处数</p>
   */
  Midpoint?: number
  /**
   * <p>广告播放到3/4处数</p>
   */
  ThirdQuarter?: number
  /**
   * <p>广告播放完成数</p>
   */
  Complete?: number
  /**
   * <p>中贴广告标记时间</p>
   */
  AdMarkerTime?: number
  /**
   * <p>中贴个性化替换时间</p>
   */
  ReplacedTime?: number
  /**
   * <p>中贴个性化广告填充率</p>
   */
  MidFillRate?: number
  /**
   * <p>前贴广告请求数</p>
   */
  PreReqNum?: number
  /**
   * <p>前贴广告替换数</p>
   */
  PreReplacedNum?: number
  /**
   * <p>前贴广告替换率</p>
   */
  PreReplaceRate?: number
  /**
   * <p>在清单中发现了广告标记次数</p>
   */
  ADMarkerFound?: number
  /**
   * <p>向ADS请求广告次数</p>
   */
  MakeAdsRequest?: number
  /**
   * <p>从ADS收到VAST返回次数</p>
   */
  VASTResponse?: number
  /**
   * <p>成功填充了广告次数</p>
   */
  FilledAvail?: number
  /**
   * <p>执行广告替换时遇到问题次数</p>
   */
  WarningNoAd?: number
  /**
   * <p>ADS返回超时次数</p>
   */
  ErrorAdsTimeout?: number
  /**
   * <p>ADS 返回了一个空的 VAST 响应次数</p>
   */
  EmptyVASTResponse?: number
  /**
   * <p>ADS 返回了一个空的VMAP 响应次数</p>
   */
  EmptyVMAPResponse?: number
  /**
   * <p>日期</p>
   */
  Date?: string
  /**
   * <p>开始时间</p>
   */
  StartTime?: string
  /**
   * <p>结束时间</p>
   */
  EndTime?: string
}

/**
 * 色彩增强配置
 */
export interface ColorEnhanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>weak</li>
<li>normal</li>
<li>strong</li>
默认值：weak。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 多模态理解媒体文件输入
 */
export interface ModelChatMediaInputInfo {
  /**
   * <p>输入类型</p><p>枚举值：</p><ul><li>URL： Url输入</li><li>DATA： Base64输入</li></ul>
   */
  Type: string
  /**
   * <p>URL输入配置</p>
   */
  UrlInputInfo?: ModelChatUrlInputInfo
  /**
   * <p>Base64输入配置</p>
   */
  DataInputInfo?: ModelChatDataInputInfo
}

/**
 * 查询输出的RTP配置信息。
 */
export interface DescribeOutputRTPSettings {
  /**
   * 转推RTP的目标地址信息列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Destinations?: Array<RTPAddressDestination>
  /**
   * 是否FEC。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FEC?: string
  /**
   * 空闲超时时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  IdleTimeout?: number
}

/**
 * 视频编辑/合成任务 音频元素信息。
 */
export interface ComposeAudioItem {
  /**
   * 元素对应媒体信息。
   */
  SourceMedia: ComposeSourceMedia
  /**
   * 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。
   */
  TrackTime?: ComposeTrackTime
  /**
   * 对音频进行操作，如静音等。
   */
  AudioOperations?: Array<ComposeAudioOperation>
}

/**
 * 内容审核 Ocr 文字鉴黄任务输入参数类型
 */
export interface AiReviewPornOcrTaskInput {
  /**
   * 鉴黄模板 ID。
   */
  Definition?: number
}

/**
 * 直播编排任务信息
 */
export interface LiveScheduleTask {
  /**
   * 直播编排任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。
   */
  ErrCode?: number
  /**
   * 源异常时返回对应异常Message，否则请使用各个具体任务的 Message。
   */
  Message?: string
  /**
   * 直播流 URL。
   */
  Url?: string
  /**
   * 直播编排任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveActivityResultSet?: Array<LiveActivityResult>
}

/**
 * 智能按帧标签结果信息
 */
export interface AiAnalysisTaskFrameTagOutput {
  /**
   * 视频按帧标签列表。
   */
  SegmentSet: Array<MediaAiAnalysisFrameTagSegmentItem>
}

/**
 * 智能译制结果信息
 */
export interface AiAnalysisTaskDubbingOutput {
  /**
   * <p>译制视频路径。</p>
   */
  VideoPath?: string
  /**
   * <p>标记文件路径</p>
   */
  SpeakerPath?: string
  /**
   * <p>音色id</p>
   */
  VoiceId?: string
  /**
   * <p>译制视频存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>额外结果，目前包含字幕文件结果 Url</p>
   */
  ExtraOutput?: string
  /**
   * <p>译制视频FileId。</p>
   */
  VideoFileId?: string
  /**
   * <p>标记文件FileId。</p>
   */
  SpeakerFileId?: string
}

/**
 * CreateModelChatTask请求参数结构体
 */
export interface CreateModelChatTaskRequest {
  /**
   * <p>模型标识</p>
   */
  Model: string
  /**
   * <p>对话消息数组</p>
   */
  Messages?: Array<ModelChatMessageItem>
  /**
   * <p>回调通知配置</p>
   */
  TaskNotifyConfig?: ModelChatTaskNotifyConfig
}

/**
 * 视频转动图结果信息
 */
export interface MediaAnimatedGraphicsItem {
  /**
   * 转动图文件的存储位置。
   */
  Storage?: TaskOutputStorage
  /**
   * 转动图的文件路径。
   */
  Path?: string
  /**
   * 转动图模板 ID，参见[转动图参数模板](https://cloud.tencent.com/document/product/862/77168#.E8.BD.AC.E5.8A.A8.E5.9B.BE.E6.A8.A1.E6.9D.BF.5B.5D(id.3Amove))。
   */
  Definition?: number
  /**
   * 动图格式，如 gif。
   */
  Container?: string
  /**
   * 动图的高度，单位：px。
   */
  Height?: number
  /**
   * 动图的宽度，单位：px。
   */
  Width?: number
  /**
   * 动图码率，单位：bps。
   */
  Bitrate?: number
  /**
   * 动图大小，单位：字节。
   */
  Size?: number
  /**
   * 动图的md5值。
   */
  Md5?: string
  /**
   * 动图在视频中的起始时间偏移，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 动图在视频中的结束时间偏移，单位：秒。
   */
  EndTimeOffset?: number
}

/**
 * 美颜配置
 */
export interface BeautyConfig {
  /**
   * <p>美颜效果</p>
   */
  BeautyEffectItems?: Array<BeautyEffectItemConfig>
  /**
   * <p>美颜滤镜</p>
   */
  BeautyFilterItems?: Array<BeautyFilterItemConfig>
  /**
   * <p>美颜类型</p><p>枚举值：</p><ul><li>auto： 智能自动美颜</li></ul><p>传入美颜参数时，忽略该参数。</p>
   */
  Type?: string
}

/**
 * DescribeQualityControlTemplates请求参数结构体
 */
export interface DescribeQualityControlTemplatesRequest {
  /**
   * 媒体质检模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数
<li>默认值：10；</li>
<li>最大值：100。</li>
   */
  Limit?: number
  /**
   * "Preset"：预设，Custom":自定义模板
   */
  Type?: string
  /**
   * 媒体质检模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * ModifyWordSample请求参数结构体
 */
export interface ModifyWordSampleRequest {
  /**
   * 关键词，长度限制：128 个字符。
   */
  Keyword: string
  /**
   * <b>关键词应用场景，可选值：</b>
1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；
2. Recognition.Asr：通过音频识别技术，进行内容识别；
3. Review.Ocr：通过光学字符识别技术，进行不适宜的内容识别；
4. Review.Asr：通过音频识别技术，进行不适宜的音频识别；
<b>可合并简写为：</b>
5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；
6. Review：通过光学字符识别技术、音频识别技术，进行不适宜的内容识别，等价于 3+4；
7. All：包含以上全部，等价于 1+2+3+4。
   */
  Usages?: Array<string>
  /**
   * 标签操作信息。
   */
  TagOperationInfo?: AiSampleTagOperation
}

/**
 * 编辑视频任务信息
 */
export interface EditMediaTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码
<li>0：成功；</li>
<li>其他值：失败。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 视频编辑任务的输入。
   */
  Input?: EditMediaTaskInput
  /**
   * 视频编辑任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: EditMediaTaskOutput
}

/**
 * 人脸识别结果片段
 */
export interface AiRecognitionTaskFaceSegmentItem {
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * DeleteStreamPackageSourceLocation返回参数结构体
 */
export interface DeleteStreamPackageSourceLocationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMediaEvaluation返回参数结构体
 */
export interface CreateMediaEvaluationResponse {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageLinearAssemblyProgram请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramRequest {
  /**
   * program id。
   */
  Id: string
}

/**
 * 智能标签结果类型
 */
export interface AiAnalysisTaskTagResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能标签任务输入。
   */
  Input?: AiAnalysisTaskTagInput
  /**
   * 智能标签任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskTagOutput
}

/**
 * DescribeStreamPackageLinearAssemblyChannelAlerts请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelAlertsRequest {
  /**
   * 频道ID。
   */
  ChannelId: string
  /**
   * 查询开始时间，Unix时间戳，支持最近七天的查询。
   */
  StartTime?: number
  /**
   * 查询结束时间，Unix时间戳，支持最近七天的查询。
   */
  EndTime?: number
}

/**
 * 智能擦除任务输入类型
 */
export interface AiAnalysisTaskDelLogoInput {
  /**
   * <p>视频智能擦除模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * DescribeAigcImageTask返回参数结构体
 */
export interface DescribeAigcImageTaskResponse {
  /**
   * 任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。
   */
  Status?: string
  /**
   * 当任务状态为 DONE时，返回的图片Url列表，图片存储12小时，请尽快取走使用。
   */
  ImageUrls?: Array<string>
  /**
   * 当任务状态为 FAIL时，返回失败信息。
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC用量数据展示
 */
export interface MediaUsageItem {
  /**
   * <p>输入图片数</p><p>单位：个数</p>
   */
  InputImageCount?: number
  /**
   * <p>输入秒数</p><p>单位：秒</p>
   */
  InputSeconds?: number
  /**
   * <p>输出秒数</p><p>单位：秒</p>
   */
  OutputSeconds?: number
  /**
   * <p>总秒数</p><p>单位：秒</p>
   */
  TotalSeconds?: number
}

/**
 * 编排原子任务
 */
export interface Activity {
  /**
   * <p>原子任务类型：</p><li>input: 起始节点</li><li>output：终止节点</li><li>action-trans：转码</li><li>action-samplesnapshot：采样截图</li><li>action-AIAnalysis: 分析</li><li>action-AIRecognition：识别</li><li>action-aiReview：审核</li><li>action-animated-graphics：转动图</li><li>action-image-sprite：雪碧图</li><li>action-snapshotByTimeOffset: 时间点截图</li><li>action-adaptive-substream：自适应码流</li><li>action-AIQualityControl：媒体质检</li><li>action-SmartSubtitles：智能字幕</li><li>action-exec-rules：判断规则</li><li>action-SmartErase：智能擦除</li>
   */
  ActivityType: string
  /**
   * <p>前驱节点索引数组。<br>注意：创建和修改编排时，该参数无效，由服务端自动生成。</p>
   */
  PredriveIndex?: Array<number | bigint>
  /**
   * <p>后驱节点索引数组</p>
   */
  ReardriveIndex?: Array<number | bigint>
  /**
   * <p>原子任务参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ActivityPara?: ActivityPara
}

/**
 * BatchStopStreamLinkFlow请求参数结构体
 */
export interface BatchStopStreamLinkFlowRequest {
  /**
   * EventId。
   */
  EventId: string
  /**
   * 流Id，如果不传默认停止Event下所有的媒体传输流。
   */
  FlowIds?: Array<string>
}

/**
 * DeleteStreamPackageLinearAssemblyProgramsByChannel返回参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramsByChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RTMP转推的目标地址信息。
 */
export interface RTMPAddressDestination {
  /**
   * 转推RTMP的目标Url，格式如'rtmp://domain/live'。
   */
  Url: string
  /**
   * 转推RTMP的目标StreamKey，格式如'steamid?key=value'。
   */
  StreamKey: string
}

/**
 * 纯字幕翻译结果
 */
export interface PureSubtitleTransResult {
  /**
   * 任务状态（有以下三种）： 
- PROCESSING
- SUCCESS 
- FAIL
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 翻译任务输入信息。
   */
  Input?: SmartSubtitleTaskResultInput
  /**
   * 纯字幕翻译输出结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: PureSubtitleTransResultOutput
  /**
   * 任务进度。
   */
  Progress?: number
}

/**
 * 智能标签结果信息
 */
export interface AiAnalysisTaskTagOutput {
  /**
   * 视频智能标签列表。
   */
  TagSet: Array<MediaAiAnalysisTagItem>
}

/**
 * 细节增强配置
 */
export interface SharpEnhanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 强度，取值范围：0.0~1.0。
默认：0.0。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Intensity?: number
}

/**
 * CreateAsrHotwords返回参数结构体
 */
export interface CreateAsrHotwordsResponse {
  /**
   * <p>热词库 id</p>
   */
  HotwordsId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能精彩片段结果信息
 */
export interface AiAnalysisTaskHighlightOutput {
  /**
   * 视频智能精彩片段列表。
   */
  HighlightSet?: Array<MediaAiAnalysisHighlightItem>
  /**
   * 精彩片段的存储位置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 质检项配置
 */
export interface QualityControlItemConfig {
  /**
   * 质检项名称。质检项取值如下：
<li>LowEvaluation：视频无参考评分（MOS）</li>
<li>AudioEvaluation：音频无参考评分（MOS）</li>
<li>Mosaic：马赛克检测</li>
<li>CrashScreen：花屏检测</li>
<li>Blur：模糊检测</li>
<li>Jitter：抖动检测</li>
<li>Noise：噪点检测</li>
<li>QRCode：二维码检测</li>
<li>BarCode：条形码检测</li>
<li>AppletCode：小程序码检测</li>
<li>BlackWhiteEdge：黑白边检测</li>
<li>SolidColorScreen：纯色屏检测</li>
<li>LowLighting：低光照</li>
<li>HighLighting：过曝</li>
<li>NoVoice：静音检测</li>
<li>LowVoice：低音检测</li>
<li>HighVoice：爆音检测</li>
<li>AudioNoise：音频噪声检测</li>
<li>VideoResolutionChanged：视频分辨率变化</li>
<li>AudioSampleRateChanged：音频采样率变化</li>
<li>AudioChannelsChanged：音频通道数变化</li>
<li>ParameterSetsChanged：流参数集信息发生变化</li>
<li>DarOrSarInvalid：视频的宽高比异常</li>
<li>TimestampFallback：DTS时间戳回退</li>
<li>DtsJitter：DTS抖动过大</li>
<li>PtsJitter：PTS抖动过大</li>
<li>AACDurationDeviation：AAC帧时间戳间隔不合理</li>
<li>AudioDroppingFrames：音频丢帧</li>
<li>VideoDroppingFrames：视频丢帧</li>
<li>AVTimestampInterleave：音视频交织不合理</li>
<li>PtsLessThanDts：媒体流的 pts 小于 dts</li>
<li>ReceiveFpsJitter：网络接收帧率抖动过大</li>
<li>ReceiveFpsTooSmall：网络接收视频帧率过小</li>
<li>FpsJitter：通过PTS计算得到的流帧率抖动过大</li>
<li>StreamOpenFailed：流打开失败</li>
<li>StreamEnd：流结束</li>
<li>StreamParseFailed：流解析失败</li>
<li>VideoFirstFrameNotIdr：首帧不是IDR帧</li>
<li>StreamNALUError：NALU起始码错误</li>
<li>TsStreamNoAud：mpegts的H26x流缺失 AUD NALU</li>
<li>AudioStreamLack：无音频流</li>
<li>VideoStreamLack：无视频流</li>
<li>LackAudioRecover：缺失音频流恢复</li>
<li>LackVideoRecover：缺失视频流恢复</li>
<li>VideoBitrateOutofRange：视频流码率(kbps)超出范围</li>
<li>AudioBitrateOutofRange：音频流码率(kbps)超出范围</li>
<li>VideoDecodeFailed：视频解码错误</li>
<li>AudioDecodeFailed：音频解码错误</li>
<li>AudioOutOfPhase：双通道音频相位相反</li>
<li>VideoDuplicatedFrame：视频流中存在重复帧</li>
<li>AudioDuplicatedFrame：音频流中存在重复帧</li>
<li>VideoRotation：视频画面旋转</li>
<li>TsMultiPrograms：MPEG2-TS流有多个program</li>
<li>Mp4InvalidCodecFourcc：MP4中codec fourcc不符合Apple HLS要求</li>
<li>HLSBadM3u8Format：无效的m3u8文件</li>
<li>HLSInvalidMasterM3u8：无效的main m3u8文件</li>
<li>HLSInvalidMediaM3u8：无效的media m3u8文件</li>
<li>HLSMasterM3u8Recommended：main m3u8缺少标准推荐的参数</li>
<li>HLSMediaM3u8Recommended：media m3u8缺少标准推荐的参数</li>
<li>HLSMediaM3u8DiscontinuityExist：media m3u8存在EXT-X-DISCONTINUITY</li>
<li>HLSMediaSegmentsStreamNumChange：切片的流数目发生变化</li>
<li>HLSMediaSegmentsPTSJitterDeviation：切片间PTS跳变且没有EXT-X-DISCONTINUITY</li>
<li>HLSMediaSegmentsDTSJitterDeviation：切片间DTS跳变且没有EXT-X-DISCONTINUITY</li>
<li>TimecodeTrackExist：MP4存在tmcd轨道</li>
   */
  Type: string
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 采样方式，取值范围：
- Time：根据时间间隔采样。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sampling?: string
  /**
   * 采样间隔时间，单位：ms。
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntervalTime?: number
  /**
   * 异常持续时间，单位：ms。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duration?: number
  /**
   * 检测项对应的阈值，不同检测项对应阈值不同。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Threshold?: string
}

/**
 * CreateSnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface CreateSnapshotByTimeOffsetTemplateRequest {
  /**
   * 指定时间点截图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 图片格式，取值可以为 jpg、png、webp。默认为 jpg。
   */
  Format?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType?: string
}

/**
 * CreateStreamLinkEvent返回参数结构体
 */
export interface CreateStreamLinkEventResponse {
  /**
   * 创建的Event信息。
   */
  Info?: DescribeEvent
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamLinkEvent请求参数结构体
 */
export interface DeleteStreamLinkEventRequest {
  /**
   * 媒体传输事件Id，删除前需要保证该Event关联的所有Flow都已经删除。
   */
  EventId: string
}

/**
 * DescribeProcessImageTemplates返回参数结构体
 */
export interface DescribeProcessImageTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 图片处理模板详情列表。
   */
  ProcessImageTemplateSet?: Array<ProcessImageTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ProcessMedia请求参数结构体
 */
export interface ProcessMediaRequest {
  /**
   * <p>媒体处理的文件输入信息。</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。<br>注意：当InputInfo.Type为URL时，该参数是必填项</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理生成的文件输出的目标目录，必选以 / 开头和结尾，如<code>/movie/201907/</code>。<br>如果不填，表示与 InputInfo 中文件所在的目录一致。</p>
   */
  OutputDir?: string
  /**
   * <p>编排ID。<br>注意1：对于OutputStorage、OutputDir参数：</p><li>当服务编排中子任务节点配置了OutputStorage、OutputDir时，该子任务节点中配置的输出作为子任务的输出。</li><li>当服务编排中子任务节点没有配置OutputStorage、OutputDir时，若创建任务接口（ProcessMedia）有指定输出，将覆盖原有编排的默认输出。</li><li>即输出设置的优先级：编排子任务节点 &gt; 任务接口指定 &gt; 对应编排内的配置 </li>注意2：对于TaskNotifyConfig参数，若创建任务接口（ProcessMedia）有设置，将覆盖原有编排的默认回调。<p>注意3：编排的 Trigger 只是用来自动化触发场景，在手动发起的请求中已经配置的 Trigger 无意义。</p>
   */
  ScheduleId?: number
  /**
   * <p>媒体处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>视频内容审核类型任务参数。</p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>视频内容识别类型任务参数。</p>
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>媒体质检类型任务参数。</p>
   */
  AiQualityControlTask?: AiQualityControlTaskInput
  /**
   * <p>智能字幕</p>
   */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput
  /**
   * <p>智能擦除类型任务参数</p>
   */
  SmartEraseTask?: SmartEraseTaskInput
  /**
   * <p>AI配音类型任务参数</p>
   */
  AIDubbingTask?: AIDubbingTaskInput
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>任务流的优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。</p>
   */
  TasksPriority?: number
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不传该参数或者参数为空字符串则本次请求不做去重操作。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务类型，默认Online</p><li> Online：实时任务</li><li> Offline：闲时任务，不保证实效性，默认3天内处理完</li>
   */
  TaskType?: string
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
  /**
   * <p>媒体编排任务组<br>注意：填写此参数ScheduleId字段将失效，Activities优先级大于ScheduleId</p>
   */
  Activities?: Array<Activity>
  /**
   * <p>是否跳过元信息获取，可选值：<br>0：表示不跳过<br>1：表示跳过<br>默认值：0</p>
   */
  SkipMateData?: number
}

/**
 * SSAI用量信息
 */
export interface SSAIUsageInfo {
  /**
   * 广告请求成功次数
   */
  AdRequestSuccess?: number
  /**
   * 广告请求失败次数
   */
  AdRequestFail?: number
  /**
   * 曝光次数
   */
  Impression?: number
  /**
   * 中贴个性化广告填充率
   */
  MidFillRate?: number
  /**
   * 中贴广告标记时间
   */
  AdMarkerTime?: number
  /**
   * 中贴个性化替换时间
   */
  ReplacedTime?: number
  /**
   * 前贴广告替换率
   */
  PreReplaceRate?: number
  /**
   * 前贴广告请求数
   */
  PreReqNum?: number
  /**
   * 前贴广告替换数
   */
  PreReplacedNum?: number
  /**
   * 各广告配置用量详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsageDetails?: Array<UsageDetail>
}

/**
 * ModifyStreamPackageLinearAssemblyProgram请求参数结构体
 */
export interface ModifyStreamPackageLinearAssemblyProgramRequest {
  /**
   * <p>Program Id。</p>
   */
  Id: string
  /**
   * <p>修改后的名称。</p>
   */
  Name?: string
  /**
   * <p>编排的目标source的类型，分直播和点播。Tier为Basic时只支持VOD，Tier为Standard时支持Live和VOD</p>
   */
  SourceType?: string
  /**
   * <p>关联的source location。</p>
   */
  SourceLocationId?: string
  /**
   * <p>关联的直播or点播，source名称，location下全局唯一。</p>
   */
  SourceName?: string
  /**
   * <p>PlaybackConf。</p>
   */
  PlaybackConf?: PlaybackInfoReq
  /**
   * <p>AdBreaks。</p>
   */
  AdBreaks?: Array<AdBreakInfo>
  /**
   * <p>VOD获取方式，支持PreCaching和DynamicUpdating，默认PreCaching，仅Linear频道支持</p>
   */
  VodAcquisitionMethod?: string
}

/**
 * ProcessImage返回参数结构体
 */
export interface ProcessImageResponse {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询输入的RTSP配置信息。
 */
export interface DescribeRTSPPullSourceAddress {
  /**
   * RTSP源站的Url地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url: string
}

/**
 * DescribeStreamPackageLinearAssemblyChannelAlerts返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelAlertsResponse {
  /**
   * 频道告警信息。
   */
  Infos?: ChannelAlertResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * QueryHunyuan3DTask请求参数结构体
 */
export interface QueryHunyuan3DTaskRequest {
  /**
   * <p>任务 ID（SubmitHunyuan3DTask 返回的 TaskId）。必填；为空时返回 ResourceNotFound.TaskId。</p>
   */
  TaskId?: string
}

/**
 * Type为DASH时manifest配置使用的字段。
 */
export interface DashManifestInfo {
  /**
   * 每个清单的总持续时间（以秒为单位）。[30, 3600]，类型：整数，默认值60。
   */
  Windows?: number
  /**
   * 播放器在缓冲区中保持的最小缓存时间（以秒为单位）。[2, 60]，类型：整数，默认值30。
   */
  MinBufferTime?: number
  /**
   * 播放器在请求更新清单之前应等待的最短时间（以秒为单位）。[2, 60]，类型：整数，默认值2。
   */
  MinUpdatePeriod?: number
  /**
   * 播放器启播时距离最新直播时间点的时间，是一个回退量（以秒为单位）。[2, 60]，类型：整数，默认值10。
   */
  SuggestedPresentationDelay?: number
}

/**
 * aigc cos信息，存储用户请求时填写的cos信息，存放结果
 */
export interface VideoDramaCosInfo {
  /**
   * <p>cos通地域</p>
   */
  CosBucketRegion?: string
  /**
   * <p>cos桶名称</p>
   */
  CosBucketName?: string
  /**
   * <p>cos桶路径</p>
   */
  CosBucketPath?: string
}

/**
 * 查询输出的RTSP拉流配置信息。
 */
export interface DescribeOutputRTSPPullSettings {
  /**
   * RTSP拉流地址列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerUrls: Array<DescribeOutputRTSPPullServerUrl>
}

/**
 * 线性组装Location告警信息
 */
export interface SourceAlert {
  /**
   * Source ID。
   */
  SourceId?: string
  /**
   * Source名称。
   */
  SourceName?: string
  /**
   * 告警事件码。
   */
  Code?: number
  /**
   * 告警分类。
   */
  Category?: string
  /**
   * 告警消息。
   */
  Message?: string
  /**
   * 更新时间。
   */
  LastModifiedTime?: number
}

/**
 * CreateBlindWatermarkTemplate返回参数结构体
 */
export interface CreateBlindWatermarkTemplateResponse {
  /**
   * 数字水印模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本全文识别结果。
 */
export interface AiRecognitionTaskOcrFullTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 文本全文识别任务输入信息。
   */
  Input?: AiRecognitionTaskOcrFullTextResultInput
  /**
   * 文本全文识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskOcrFullTextResultOutput
}

/**
 * DescribeAgentWhiteModelTask请求参数结构体
 */
export interface DescribeAgentWhiteModelTaskRequest {
  /**
   * <p>创建Agent白模任务时，返回的任务ID。</p>
   */
  TaskId: string
}

/**
 * 智能拆条结果信息
 */
export interface AiAnalysisTaskSegmentOutput {
  /**
   * 智能拆条子片段列表。
   */
  SegmentSet?: Array<SegmentRecognitionItem>
  /**
   * 视频摘要，离线场景用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Abstract?: string
}

/**
 * ModifyProcessImageTemplate返回参数结构体
 */
export interface ModifyProcessImageTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编辑/合成任务 视频元素信息。
 */
export interface ComposeVideoItem {
  /**
   * 元素对应媒体信息。
   */
  SourceMedia: ComposeSourceMedia
  /**
   * 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。
   */
  TrackTime?: ComposeTrackTime
  /**
   * 元素中心点距离画布原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 XPos 单位为像素，如 100px 表示 XPos 为100像素。</li>
默认：50%。
   */
  XPos?: string
  /**
   * 元素中心点距离画布原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 YPos 单位为像素，如 100px 表示 YPos 为100像素。</li>
默认：50%。
   */
  YPos?: string
  /**
   * 视频片段的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 Width 单位为像素，如 100px 表示 Width 为100像素。</li>
为空（或0） 的场景：
<li>当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按源素材比例缩放。</li>
<li>当 Width 非空，Height 为空，则 Height 按源素材比例缩放。</li>
   */
  Width?: string
  /**
   * 元素的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 Height 单位为像素，如 100px 表示 Height 为100像素。</li>
为空（或0） 的场景：
<li>当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按源素材比例缩放。</li>
<li>当 Width 非空，Height 为空，则 Height 按源素材比例缩放。</li>
   */
  Height?: string
  /**
   * 对图像画面进行的操作，如图像旋转等。
   */
  ImageOperations?: Array<ComposeImageOperation>
  /**
   * 对音频进行操作，如静音等。
   */
  AudioOperations?: Array<ComposeAudioOperation>
}

/**
 * 直播识别 Ocr 全文识别
 */
export interface LiveStreamOcrFullTextRecognitionResult {
  /**
   * 语音文本。
   */
  Text?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * DeleteStreamPackageSSAIChannel返回参数结构体
 */
export interface DeleteStreamPackageSSAIChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 对视频按指定时间点截图任务结果类型
 */
export interface MediaProcessTaskSnapshotByTimeOffsetResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 对视频按指定时间点截图任务输入。
   */
  Input?: SnapshotByTimeOffsetTaskInput
  /**
   * 对视频按指定时间点截图任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaSnapshotByTimeOffsetItem
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * DeleteStreamPackageSource返回参数结构体
 */
export interface DeleteStreamPackageSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询输出的HLS拉流配置信息。
 */
export interface DescribeOutputHLSPullSettings {
  /**
   * HLS拉流地址列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ServerUrls: Array<DescribeOutputHLSPullServerUrl>
}

/**
 * 增加盲水印配置
 */
export interface AddBlindWatermarkConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 盲水印嵌入数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  EmbedInfo?: BlindWatermarkEmbedInfo
}

/**
 * CreateAigcVideoTask请求参数结构体
 */
export interface CreateAigcVideoTaskRequest {
  /**
   * <p>模型名称。<br>当前支持的模型列表:<br>Hunyuan，<br>wand-vega-video，<br>Hailuo，<br>Kling，<br>Vidu，<br>PixVerse，<br>Mingmou，<br>H2。</p>
   */
  ModelName?: string
  /**
   * <p>指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。</p><ol><li>Hunyuan，可选 [1.5]。</li><li>wand-vega-video, 可选[1.0-lite]。</li><li>Hailuo，可选 [02、2.3、2.3-fast、H3、H3-Max]。</li><li>Kling，可选 [2.5、O1、2.6、3.0、3.0-Omni、3.0-turbo、4.0、4.0-Omni]。</li><li>Vidu，可选 [q2、q2-pro、q2-turbo、q3-pro、q3-turbo、q3、q3-mix、q4-preview]。</li><li>PixVerse，可选 [v5.6、v6、c1]。</li><li>H2，可选 [1.0、1.1]。</li></ol>
   */
  ModelVersion?: string
  /**
   * <p>指定场景生成视频。<br>注意：仅部分模型支持指定场景。</p><ol><li>Kling支持：动作控制，motion_control；数字人，avatar_i2v；对口型，lip_sync。</li><li>Mingmou支持：横转竖，land2port。</li><li>Vidu支持：特效模板，template_effect。</li><li>Hunyuan支持: 3d世界模型, 3d_scene；涉及的返回文件非视频。</li></ol>
   */
  SceneType?: string
  /**
   * <p>生成视频的描述。当未传入图片时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>用于描述您想要阻止模型生成的内容。<br>注意：部分模型支持。<br>例如：<br>顶部照明、明亮的色彩。<br>人物、动物。<br>多辆汽车、风。</p>
   */
  NegativePrompt?: string
  /**
   * <p>默认取值为False，模型会严格地遵循指令。<br>如果需要更精细的prompt获得最佳效果，可将此参数设置为True，将自动优化传入的prompt，以提升生成质量。</p>
   */
  EnhancePrompt?: boolean
  /**
   * <p>用于指导视频生成的图片 URL。该URL需外网可访问。<br>注意：</p><ol><li>推荐图片大小不超过10M，不同模型大小限制不相同，可查看相应模型官网获取更完整描述。</li><li>支持的图片格式：jpeg、png。</li></ol>
   */
  ImageUrl?: string
  /**
   * <p>模型将以此参数传入的图片作为尾帧画面来生成视频。<br>支持此参数的模型：</p><ol><li>Kling，O1、3.0、3.0-Omni、4.0、4.0-Omni 支持首尾帧。</li><li>Kling，2.5、2.6 在 Resolution:1080P 的情况下支持首尾帧。</li><li>Vidu，q2-pro、q2-turbo、q3-pro、q3-turbo 支持首尾帧。</li><li>PixVerse，v5.6、v6、c1 支持首尾帧。</li><li>Hailuo，02 支持首尾帧。</li><li>wand-vega-video，1.0-lite 支持首尾帧。</li></ol><p>注意：</p><ol><li>推荐图片大小不超过10M，各模型限制不同。</li><li>支持的图片格式：jpeg、png。</li></ol>
   */
  LastImageUrl?: string
  /**
   * <p>包含多张素材资源图片的列表，用于描述模型在生成视频时要使用的资源图片。</p><p>支持多图输入的模型：</p><ol><li>Vidu，q2、q2-pro、q3-turbo、q3、q3-mix、q4-preview 支持多图参考生视频。<ol><li>q2、q2-pro、q3-turbo、q3、q3-mix 支持上传 1-7 张图片，可通过 ImageInfos 里面的 ReferenceType 作为主体 id 来传入。</li><li>q4-preview 支持上传 1-15 张图片。</li></ol></li><li>wand-vega-video，1.0-lite支持最多9张参考图。</li><li>Kling，O1、3.0-Omni、4.0-Omni 支持多图参考生视频。<ol><li>Kling O1、3.0-Omni 支持上传 1-7 张图片。当有参考视频时，支持上传 0-4 张图片。</li><li>Kling 4.0-Omni 支持最多 10 张图片。</li></ol></li><li>PixVerse，v5.6、v6、c1 支持多图参考生视频。支持上传 1-7 张图片，需要通过 ImageInfos 里面的 Text 字段传入图片名称。</li><li>H2，1.0 支持多图参数生视频。支持上传 1-9 张图片。当有参考视频时，支持上传 0-5 张图片。</li><li>Hailuo H3、H3-Max 支持上传 1-9 张图片。</li></ol><p>注意：</p><ol><li>图片大小不超过10M。</li><li>支持的图片格式：jpeg、png。</li></ol>
   */
  ImageInfos?: Array<AigcVideoReferenceImageInfo>
  /**
   * <p>目前仅 Kling O1、Kling 3.0-Omni、Kling 4.0-Omni、Vidu q2-pro、H2 1.0、Hailuo H3、Hailuo H3-Max 支持参考视频信息传入。</p><ol><li>Kling O1、3.0-Omni 可作为特征参考视频，也可作为待编辑视频，默认为待编辑视频；可选择性保留视频原声。</li><li>Vidu q2-pro 支持视频参考。</li><li>H2 1.0 支持视频参考。</li><li>Kling 4.0-Omni 可作为特征参考视频，也可作为待编辑视频。最多添加 1 段待编辑视频。</li><li>Hailuo H3、Hailuo H3-Max 支持视频参考。</li></ol>
   */
  VideoInfos?: Array<AigcVideoReferenceVideoInfo>
  /**
   * <p>部分模型支持参考音频传入，使用URL传入。</p>
   */
  AudioInfos?: Array<AigcVideoReferenceAudioInfo>
  /**
   * <p>主体信息。</p>
   */
  SubjectInfos?: Array<AigcVideoReferenceSubjectInfo>
  /**
   * <p>生成视频的时长。<br>注意：</p><ol><li>Kling，默认：5 秒。<ul><li>O1 支持 3-10 秒。</li><li>3.0-Omni 支持 3-15 秒，当使用视频参考时只支持 3-10 秒。</li><li>3.0 支持 3-15 秒。</li><li>4.0、4.0-Omni 支持 3-30 秒。</li><li>其他版本支持 5、10 秒。</li></ul></li><li>wand-vega-video, 1.0-lite支持：4-15秒。</li><li>Hailuo 的 std 模式可支持 6、10 秒，其他仅 6 秒。默认：6 秒。<ul><li>Hailuo H3 支持 4-15 秒。</li><li>Hailuo H3-Max 支持 5-15 秒。</li></ul></li><li>Vidu，默认：5 秒。<ul><li>q3-pro、q3-turbo、q3、q3-mix、q4-preview 支持 3-16 秒。</li><li>q2-pro、q2-turbo、q2 支持 1-10 秒。 </li></ul></li><li>PixVerse，默认：5 秒。<ul><li>v5.6 支持 5、8、10 秒。</li><li>v6、c1 支持 1-15 秒。</li></ul></li><li>H2，支持 3-15 秒，默认 ：5 秒。</li></ol>
   */
  Duration?: number
  /**
   * <p>用于传入要求的额外参数。</p>
   */
  ExtraParameters?: AigcVideoExtraParam
  /**
   * <p>文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。</p>
   */
  StoreCosParam?: AigcStoreCosParam
  /**
   * <p>用于传入一些模型需要的特殊场景参数、分镜prompt等，Json格式序列化成字符串。<br>示例：<br>{"camera_control":{"type":"simple"}}</p>
   */
  AdditionalParameters?: string
  /**
   * <p>接口操作者名称。</p>
   */
  Operator?: string
}

/**
 * 翻译的输入。
 */
export interface AiRecognitionTaskTransTextResultInput {
  /**
   * 翻译模板 ID。
   */
  Definition?: number
}

/**
 * DescribeSchedules返回参数结构体
 */
export interface DescribeSchedulesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 编排信息数组。
   */
  ScheduleInfoSet?: Array<SchedulesInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySubtitleEmbedTemplate请求参数结构体
 */
export interface ModifySubtitleEmbedTemplateRequest {
  /**
   * <p>字幕压制模板唯一标识</p>
   */
  Definition: number
  /**
   * <p>字幕压制名称<br>长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>字幕压制模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>字幕压制相关配置</p>
   */
  SubtitleEmbedConfig?: SubtitleEmbedConfig
}

/**
 * 综合增强配置
 */
export interface ImageQualityEnhanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>weak</li>
<li>normal</li>
<li>strong</li>
默认值：weak。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 视频去重结果信息
 */
export interface AiAnalysisTaskVideoRemakeOutput {
  /**
   * 视频智能去重文件路径
   */
  Path?: string
  /**
   * 智能视频去重的存储位置
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * DescribeStreamLinkRegions返回参数结构体
 */
export interface DescribeStreamLinkRegionsResponse {
  /**
   * 媒体传输地区信息。
   */
  Info?: StreamLinkRegionInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeVideoSearchTaskDetail返回参数结构体
 */
export interface DescribeVideoSearchTaskDetailResponse {
  /**
   * 查询的任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 查询的任务的状态，可能为WAITING、PROCESSING、FAIL、SUCCESS。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 查询的任务的结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchTaskResults?: Array<SearchTaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 拆条结果类型
 */
export interface AiAnalysisTaskSegmentResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 拆条任务输入。
   */
  Input?: AiAnalysisTaskSegmentInput
  /**
   * 拆条任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskSegmentOutput
}

/**
 * 自定义智能字幕参数
 */
export interface RawSmartSubtitleParameter {
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType: number
  /**
   * <p>智能字幕视频源语言<br>OCR识别仅支持以下语言：<br><code>zh_en</code>：中英<br><code>multi</code>：其他<br>ASR识别和纯字幕翻译当前支持以下语言：<br><code>auto</code>：自动识别<br><code>zh</code>：简体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>vi</code>：越南语<br><code>ms</code>：马来语<br><code>id</code>：印度尼西亚语<br><code>fil</code>：菲律宾语<br><code>th</code>：泰语<br><code>pt</code>：葡萄牙语<br><code>tr</code>：土耳其语<br><code>ar</code>：阿拉伯语<br><code>es</code>：西班牙语<br><code>hi</code>：印地语<br><code>fr</code>：法语<br><code>de</code>：德语<br><code>it</code>：意大利语<br><code>zh_dialect</code>：中文方言<br><code>zh_en</code>：中英<br><code>yue</code>：粤语<br><code>ru</code>：俄语<br><code>prime_zh</code>：中英方言<br><code>af-ZA</code>：南非荷兰语（南非）<br><code>sq-AL</code>：阿尔巴尼亚语（阿尔巴尼亚）<br><code>am-ET</code>：阿姆哈拉语（埃塞俄比亚）<br><code>ar-DZ</code>：阿拉伯语（阿尔及利亚）<br><code>ar-BH</code>：阿拉伯语（巴林）<br><code>ar-EG</code>：阿拉伯语（埃及）<br><code>ar-IQ</code>：阿拉伯语（伊拉克）<br><code>ar-IL</code>：阿拉伯语（以色列）<br><code>ar-JO</code>：阿拉伯语（约旦）<br><code>ar-KW</code>：阿拉伯语（科威特）<br><code>ar-LB</code>：阿拉伯语（黎巴嫩）<br><code>ar-MR</code>：阿拉伯语（毛里塔尼亚）<br><code>ar-MA</code>：阿拉伯语（摩洛哥）<br><code>ar-OM</code>：阿拉伯语（阿曼）<br><code>ar-QA</code>：阿拉伯语（卡塔尔）<br><code>ar-SA</code>：阿拉伯语（沙特阿拉伯）<br><code>ar-PS</code>：阿拉伯语（巴勒斯坦国）<br><code>ar-SY</code>：阿拉伯语（叙利亚）<br><code>ar-TN</code>：阿拉伯语（突尼斯）<br><code>ar-AE</code>：阿拉伯语（阿拉伯联合酋长国）<br><code>ar-YE</code>：阿拉伯语（也门）<br><code>hy-AM</code>：亚美尼亚语（亚美尼亚）<br><code>az-AZ</code>：阿塞拜疆语（阿塞拜疆）<br><code>eu-ES</code>：巴斯克语（西班牙）<br><code>bn-BD</code>：孟加拉语（孟加拉）<br><code>bn-IN</code>：孟加拉语（印度）<br><code>bs-BA</code>：波斯尼亚语（波斯尼亚和黑塞哥维那）<br><code>bg-BG</code>：保加利亚语（保加利亚）<br><code>my-MM</code>：缅甸语（缅甸）<br><code>ca-ES</code>：加泰罗尼亚语（西班牙）<br><code>hr-HR</code>：克罗地亚语（克罗地亚）<br><code>cs-CZ</code>：捷克语（捷克共和国）<br><code>da-DK</code>：丹麦语（丹麦）<br><code>nl-BE</code>：荷兰语（比利时）<br><code>nl-NL</code>：荷兰语（荷兰）<br><code>en-AU</code>：英语（澳大利亚）<br><code>en-CA</code>：英语（加拿大）<br><code>en-GH</code>：英语（加纳）<br><code>en-HK</code>：英语（中国香港）<br><code>en-IN</code>：英语（印度）<br><code>en-IE</code>：英语（爱尔兰）<br><code>en-KE</code>：英语（肯尼亚）<br><code>en-NZ</code>：英语（新西兰）<br><code>en-NG</code>：英语（尼日利亚）<br><code>en-PK</code>：英语（巴基斯坦）<br><code>en-PH</code>：英语（菲律宾）<br><code>en-SG</code>：英语（新加坡）<br><code>en-ZA</code>：英语（南非）<br><code>en-TZ</code>：英语（坦桑尼亚）<br><code>en-GB</code>：英语（英国）<br><code>en-US</code>：英语（美国）<br><code>et-EE</code>：爱沙尼亚语（爱沙尼亚）<br><code>fil-PH</code>：菲律宾语（菲律宾）<br><code>fi-FI</code>：芬兰语（芬兰）<br><code>fr-BE</code>：法语（比利时）<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fr-CH</code>：法语（瑞士）<br><code>gl-ES</code>：加利西亚语（西班牙）<br><code>ka-GE</code>：格鲁吉亚语（格鲁吉亚）<br><code>el-GR</code>：希腊语（希腊）<br><code>gu-IN</code>：古吉拉特语（印度）<br><code>iw-IL</code>：希伯来语（以色列）<br><code>hi-IN</code>：印地语（印度）<br><code>hu-HU</code>：匈牙利语（匈牙利）<br><code>is-IS</code>：冰岛语（冰岛）<br><code>id-ID</code>：印度尼西亚语（印度尼西亚）<br><code>it-IT</code>：意大利语（意大利）<br><code>it-CH</code>：意大利语（瑞士）<br><code>ja-JP</code>：日语（日本）<br><code>jv-ID</code>：爪哇语（印度尼西亚）<br><code>kn-IN</code>：卡纳达语（印度）<br><code>kk-KZ</code>：哈萨克语（哈萨克斯坦）<br><code>km-KH</code>：高棉语（柬埔寨）<br><code>rw-RW</code>：卢旺达语（卢旺达）<br><code>ko-KR</code>：韩语（韩国）<br><code>lo-LA</code>：老挝语（老挝）<br><code>lv-LV</code>：拉脱维亚语（拉脱维亚）<br><code>lt-LT</code>：立陶宛语（立陶宛）<br><code>mk-MK</code>：马其顿语（北马其顿）<br><code>ms-MY</code>：马来语（马来西亚）<br><code>ml-IN</code>：马拉雅拉姆语（印度）<br><code>mr-IN</code>：马拉地语（印度）<br><code>mn-MN</code>：蒙古语（蒙古）<br><code>ne-NP</code>：尼泊尔语（尼泊尔）<br><code>no-NO</code>：博克马尔挪威语（挪威）<br><code>fa-IR</code>：波斯语（伊朗）<br><code>pl-PL</code>：波兰语（波兰）<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>ro-RO</code>：罗马尼亚语（罗马尼亚）<br><code>ru-RU</code>：俄语（俄罗斯）<br><code>sr-RS</code>：塞尔维亚语（塞尔维亚）<br><code>si-LK</code>：僧伽罗语（斯里兰卡）<br><code>sk-SK</code>：斯洛伐克语（斯洛伐克）<br><code>sl-SI</code>：斯洛文尼亚语（斯洛文尼亚）<br><code>st-ZA</code>：南索托语（南非）<br><code>es-AR</code>：西班牙语（阿根廷）<br><code>es-BO</code>：西班牙语（玻利维亚）<br><code>es-CL</code>：西班牙语（智利）<br><code>es-CO</code>：西班牙语（哥伦比亚）<br><code>es-CR</code>：西班牙语（哥斯达黎加）<br><code>es-DO</code>：西班牙语（多米尼加共和国）<br><code>es-EC</code>：西班牙语（厄瓜多尔）<br><code>es-SV</code>：西班牙语（萨尔瓦多）<br><code>es-GT</code>：西班牙语（危地马拉）<br><code>es-HN</code>：西班牙语（洪都拉斯）<br><code>es-MX</code>：西班牙语（墨西哥）<br><code>es-NI</code>：西班牙语（尼加拉瓜）<br><code>es-PA</code>：西班牙语（巴拿马）<br><code>es-PY</code>：西班牙语（巴拉圭）<br><code>es-PE</code>：西班牙语（秘鲁）<br><code>es-PR</code>：西班牙语（波多黎各）<br><code>es-ES</code>：西班牙语（西班牙）<br><code>es-US</code>：西班牙语（美国）<br><code>es-UY</code>：西班牙语（乌拉圭）<br><code>es-VE</code>：西班牙语（委内瑞拉）<br><code>su-ID</code>：巽他语（印度尼西亚）<br><code>sw-KE</code>：斯瓦希里语（肯尼亚）<br><code>sw-TZ</code>：斯瓦希里语（坦桑尼亚）<br><code>sv-SE</code>：瑞典语（瑞典）<br><code>ta-IN</code>：泰米尔语（印度）<br><code>ta-MY</code>：泰米尔语（马来西亚）<br><code>ta-SG</code>：泰米尔语（新加坡）<br><code>ta-LK</code>：泰米尔语（斯里兰卡）<br><code>te-IN</code>：泰卢固语（印度）<br><code>th-TH</code>：泰语（泰国）<br><code>ts-ZA</code>：聪加语（南非）<br><code>tr-TR</code>：土耳其语（土耳其）<br><code>uk-UA</code>：乌克兰语（乌克兰）<br><code>ur-IN</code>：乌尔都语（印度）<br><code>ur-PK</code>：乌尔都语（巴基斯坦）<br><code>uz-UZ</code>：乌兹别克语（乌兹别克斯坦）<br><code>ve-ZA</code>：文达语（南非）<br><code>vi-VN</code>：越南语（越南）<br><code>xh-ZA</code>：科萨语（南非）<br><code>zu-ZA</code>：祖鲁语（南非）</p>
   */
  VideoSrcLanguage: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译和OCR识别翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleFormat?: string
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateSwitch?: string
  /**
   * <p>字幕翻译目标语言<br>当TranslateSwitch为ON的时候生效，翻译语言列表：<br><code>ab</code>：阿布哈兹语<br><code>ace</code>：亚齐语<br><code>ach</code>：阿乔利语<br><code>af</code>：南非荷兰语<br><code>ak</code>：契维语（阿坎语）<br><code>am</code>：Amharic<br><code>ar</code>：阿拉伯语<br><code>as</code>：阿萨姆语<br><code>ay</code>：艾马拉语<br><code>az</code>：阿塞拜疆语<br><code>ba</code>：巴什基尔语<br><code>ban</code>：巴厘语<br><code>bbc</code>：巴塔克托巴语<br><code>bem</code>：Bemba<br><code>bew</code>：Betawi<br><code>bg</code>：保加利亚语<br><code>bho</code>：博杰普尔语<br><code>bik</code>：Bikol<br><code>bm</code>：班巴拉语<br><code>bn</code>：孟加拉语<br><code>br</code>：布列塔尼语<br><code>bs</code>：波斯尼亚语<br><code>btx</code>：巴塔克卡罗语<br><code>bts</code>：巴塔克西马隆贡语<br><code>bua</code>：布里亚特语<br><code>ca</code>：加泰罗尼亚语<br><code>ceb</code>：宿务语<br><code>cgg</code>：Kiga<br><code>chm</code>：草原马里语<br><code>ckb</code>：库尔德语（索拉尼语）<br><code>cnh</code>：哈卡钦语<br><code>co</code>：科西嘉语<br><code>crh</code>：克里米亚鞑靼语<br><code>crs</code>：塞舌尔克里奥尔语<br><code>cs</code>：捷克语<br><code>cv</code>：楚瓦什语<br><code>cy</code>：威尔士语<br><code>da</code>：丹麦语<br><code>de</code>：德语<br><code>din</code>：Dinka<br><code>doi</code>：多格来语<br><code>dov</code>：敦贝语<br><code>dv</code>：第维埃语<br><code>dz</code>：宗卡语<br><code>ee</code>：Ewe<br><code>el</code>：希腊语<br><code>en</code>：英语<br><code>eo</code>：世界语<br><code>es</code>：西班牙语<br><code>et</code>：爱沙尼亚语<br><code>eu</code>：巴斯克语<br><code>fa</code>：波斯语<br><code>ff</code>：富拉语<br><code>fi</code>：芬兰语<br><code>fil</code>：菲律宾语（塔加拉语）<br><code>fj</code>：斐济语<br><code>fr</code>：法语<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fy</code>：弗里斯兰语<br><code>ga</code>：爱尔兰语<br><code>gaa</code>：加 (Ga) 语<br><code>gd</code>：苏格兰盖尔语<br><code>gl</code>：加利西亚语<br><code>gn</code>：瓜拉尼语<br><code>gom</code>：贡根语<br><code>gu</code>：古吉拉特语<br><code>gv</code>：马恩岛语<br><code>ha</code>：Hausa<br><code>haw</code>：夏威夷语<br><code>he</code>：希伯来语<br><code>hi</code>：印地语<br><code>hil</code>：希利盖农语<br><code>hmn</code>：苗语<br><code>hr</code>：克罗地亚语<br><code>hrx</code>：洪斯吕克语<br><code>ht</code>：海地克里奥尔语<br><code>hu</code>：匈牙利语<br><code>hy</code>：亚美尼亚语<br><code>id</code>：印度尼西亚语<br><code>ig</code>：Igbo<br><code>ilo</code>：伊洛果语<br><code>is</code>：冰岛语<br><code>it</code>：意大利语<br><code>iw</code>：希伯来语<br><code>ja</code>：日语<br><code>jv</code>：爪哇语<br><code>ka</code>：格鲁吉亚语<br><code>kk</code>：哈萨克语<br><code>km</code>：高棉语<br><code>kn</code>：卡纳达语<br><code>ko</code>：韩语<br><code>kri</code>：Krio<br><code>ku</code>：库尔德语（库尔曼吉语）<br><code>ktu</code>：吉土巴语<br><code>ky</code>：吉尔吉斯语<br><code>la</code>：拉丁语<br><code>lb</code>：卢森堡语<br><code>lg</code>：干达语（卢干达语）<br><code>li</code>：林堡语<br><code>lij</code>：利古里亚语<br><code>lmo</code>：伦巴第语<br><code>ln</code>：林加拉语<br><code>lo</code>：老挝语<br><code>lt</code>：立陶宛语<br><code>ltg</code>：拉特加莱语<br><code>luo</code>：Luo<br><code>lus</code>：米佐语<br><code>lv</code>：拉脱维亚语<br><code>mai</code>：迈蒂利语<br><code>mak</code>：马卡萨<br><code>mg</code>：马尔加什语<br><code>mi</code>：毛利语<br><code>min</code>：米南语<br><code>mk</code>：马其顿语<br><code>ml</code>：马拉雅拉姆语<br><code>mn</code>：蒙古语<br><code>mr</code>：马拉地语<br><code>ms</code>：马来语<br><code>mt</code>：马耳他语<br><code>my</code>：缅甸语<br><code>ne</code>：尼泊尔语<br><code>new</code>：尼瓦尔语<br><code>nl</code>：荷兰语<br><code>no</code>：挪威语<br><code>nr</code>：恩德贝莱语（南部）<br><code>nso</code>：北索托语（塞佩蒂语）<br><code>nus</code>：努尔语<br><code>ny</code>：齐切瓦语（尼扬贾语）<br><code>oc</code>：奥克斯坦语<br><code>om</code>：Oromo<br><code>or</code>：奥里亚语<br><code>pa</code>：旁遮普语<br><code>pag</code>：邦阿西楠语<br><code>pam</code>：邦板牙语<br><code>pap</code>：Papiamento<br><code>pl</code>：波兰语<br><code>ps</code>：Pashto<br><code>pt</code>：葡萄牙语<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>qu</code>：克丘亚语<br><code>ro</code>：罗马尼亚语<br><code>rom</code>：罗姆语<br><code>rn</code>：Rundi<br><code>ru</code>：俄语<br><code>rw</code>：卢旺达语<br><code>sa</code>：梵语<br><code>scn</code>：西西里语<br><code>sd</code>：信德语<br><code>sg</code>：Sango<br><code>shn</code>：掸语<br><code>si</code>：僧伽罗语<br><code>sk</code>：斯洛伐克语<br><code>sl</code>：斯洛文尼亚语<br><code>sm</code>：萨摩亚语<br><code>sn</code>：修纳语<br><code>so</code>：索马里语<br><code>sq</code>：阿尔巴尼亚语<br><code>sr</code>：塞尔维亚语<br><code>ss</code>：斯瓦特语<br><code>st</code>：塞索托语<br><code>su</code>：巽他语<br><code>sv</code>：瑞典语<br><code>sw</code>：斯瓦希里语<br><code>szl</code>：西里西亚语<br><code>ta</code>：泰米尔语<br><code>te</code>：泰卢固语<br><code>tet</code>：德顿语<br><code>tg</code>：塔吉克语<br><code>th</code>：泰语<br><code>ti</code>：提格里尼亚语<br><code>tk</code>：土库曼语<br><code>tn</code>：茨瓦纳语<br><code>tr</code>：土耳其语<br><code>ts</code>：聪加语<br><code>tt</code>：鞑靼语<br><code>ug</code>：维吾尔语<br><code>uk</code>：乌克兰语<br><code>ur</code>：乌尔都语<br><code>uz</code>：乌兹别克语<br><code>vi</code>：越南语<br><code>xh</code>：科萨语<br><code>yi</code>：意第绪语<br><code>yo</code>：约鲁巴语<br><code>yua</code>：尤卡坦玛雅语<br><code>yue</code>：粤语<br><code>zh</code>：简体中文<br><code>zh-TW</code>：中文（繁体）<br><code>zu</code>：祖鲁语</p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateDstLanguage?: string
  /**
   * <p>ASR热词库参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrHotWordsConfigure?: AsrHotWordsConfigure
  /**
   * <p>自定义参数</p>
   */
  ExtInfo?: string
  /**
   * <p>字幕处理类型：</p><ul><li>0：ASR识别字幕</li><li>1：纯字幕翻译</li><li>2：OCR识别字幕</li></ul><p><strong>注意</strong>：不传的情况下默认类型为 ASR识别字幕</p>
   */
  ProcessType?: number
  /**
   * <p>字幕OCR提取框选区域配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig
  /**
   * <p>压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>说话人识别模式，可选值：<br>0：表示不开启说话人识别；<br>1：表示开启说话人识别；<br>默认值：0</p>
   */
  SpeakerMode?: number
  /**
   * <p>说话人识别输出到字幕文件，可选值：<br>0：表示不输出到字幕文件；<br>1：表示输出到vtt字幕文件<br>注意：使用此参数SpeakerMode的值不能为0；<br>默认值：0</p>
   */
  SpeakerLabel?: number
}

/**
 * 语音全文识别的输入。
 */
export interface AiRecognitionTaskAsrFullTextResultInput {
  /**
   * 语音全文识别模板 ID。
   */
  Definition?: number
}

/**
 * DescribeStreamLinkFlowRealtimeStatus请求参数结构体
 */
export interface DescribeStreamLinkFlowRealtimeStatusRequest {
  /**
   * 流ID。
   */
  FlowId: string
  /**
   * 输入id数组，如果输入输出数组都为空，则代表全量查询。
   */
  InputIds?: Array<string>
  /**
   * 输出id数组，如果输入输出数组都为空，则代表全量查询。
   */
  OutputIds?: Array<string>
}

/**
 * 语音关键词识别输出。
 */
export interface AiRecognitionTaskAsrWordsResultOutput {
  /**
   * 语音关键词识别结果集。
   */
  ResultSet: Array<AiRecognitionTaskAsrWordsResultItem>
}

/**
 * 直播 AI Ocr 单词识别结果
 */
export interface LiveStreamOcrWordsRecognitionResult {
  /**
   * 文本关键词。
   */
  Word?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoords?: Array<number | bigint>
}

/**
 * 直播流处理错误信息
 */
export interface LiveStreamProcessErrorInfo {
  /**
   * 错误码：
<li>0表示没有错误；</li>
<li>非0表示错误，请参考 Message 错误信息。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
}

/**
 * DeleteStreamPackageLinearAssemblyChannels返回参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyChannelsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 转码任务结果类型
 */
export interface MediaProcessTaskTranscodeResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 转码任务的输入。
   */
  Input?: TranscodeTaskInput
  /**
   * 转码任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaTranscodeItem
  /**
   * 转码进度，取值范围 [0-100]
   */
  Progress?: number
}

/**
 * 对视频按指定时间点截图任务输入参数类型
 */
export interface SnapshotByTimeOffsetTaskInput {
  /**
   * <p>指定时间点截图模板 ID。</p>
   */
  Definition: number
  /**
   * <p>截图时间点列表，时间点支持 s、% 两种格式：</p><li>当字符串以 s 结尾，表示时间点单位为秒，如 3.5s 表示时间点为第3.5秒；</li><li>当字符串以 % 结尾，表示时间点为视频时长的百分比大小，如10%表示时间点为视频前第10%的时间。</li>
   */
  ExtTimeOffsetSet?: Array<string>
  /**
   * <p>截图时间点列表，单位为<font color="red">秒</font>。此参数已不再建议使用，建议您使用 ExtTimeOffsetSet 参数。</p>
   */
  TimeOffsetSet?: Array<number>
  /**
   * <p>水印列表，支持多张图片或文字水印，最大可支持 10 张。</p>
   */
  WatermarkSet?: Array<WatermarkInput>
  /**
   * <p>时间点截图后文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>时间点截图后图片文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：<code>{inputName}_snapshotByTimeOffset_{definition}_{number}.{format}</code>。
   */
  OutputObjectPath?: string
  /**
   * <p>时间点截图后输出路径中的<code>{number}</code>变量的规则。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectNumberFormat?: NumberFormat
  /**
   * <p>扩展参数。</p>
   */
  ExtInfo?: string
}

/**
 * 对视频截雪碧图任务输入参数类型
 */
export interface ImageSpriteTaskInput {
  /**
   * <p>雪碧图模板 ID。</p>
   */
  Definition: number
  /**
   * <p>截取雪碧图后文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>截取雪碧图后，雪碧图图片文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：<code>{inputName}_imageSprite_{definition}_{number}.{format}</code>。
   */
  OutputObjectPath?: string
  /**
   * <p>截取雪碧图后，Web VTT 文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：<code>{inputName}_imageSprite_{definition}.{format}</code>。</p>
   */
  WebVttObjectName?: string
  /**
   * <p>截取雪碧图后输出路径中的<code>{number}</code>变量的规则。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectNumberFormat?: NumberFormat
  /**
   * <p>扩展参数。</p>
   */
  ExtInfo?: string
}

/**
 * 用于AIGC创作的图片信息。
 */
export interface AigcImageInfo {
  /**
   * 用于指导视频生成的图片 URL。该URL需外网可访问。同时允许爬虫拉取。
   */
  ImageUrl?: string
  /**
   * 参考类型。
注意：
1. 当模型使用Vidu的q2多参考生图时，也可用于指定主体id。
2. 当使用GV模型时，可作为参考方式,可选asset(素材)、style(风格)。
   */
  ReferenceType?: string
}

/**
 * DeleteContentReviewTemplate返回参数结构体
 */
export interface DeleteContentReviewTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体处理 VOD 对象信息。
 */
export interface VODInputInfo {
  /**
   * <p>媒体处理对象文件所在的 <em>Bucket ID</em></p>
   */
  Bucket?: string
  /**
   * <p>媒体处理对象文件所在的 Bucket 所属园区</p>
   */
  Region?: string
  /**
   * <p>媒体处理对象文件的输入路径</p>
   */
  Object?: string
  /**
   * <p>点播应用Id。</p>
   */
  SubAppId?: number
  /**
   * <p>是否使用VOD标准版。<br>注意：不填表示使用VOD专业版。</p><p>枚举值：</p><ul><li>0： 使用VOD专业版</li><li>1： 使用VOD标准版，可使用FileId发起任务</li></ul><p>默认值：0</p>
   */
  VodBasic?: number
  /**
   * <p>VOD标准版FileId</p>
   */
  FileId?: string
}

/**
 * DesignVoiceAsync请求参数结构体
 */
export interface DesignVoiceAsyncRequest {
  /**
   * <p>音色描述</p>
   */
  Prompt: string
  /**
   * <p>音色属性</p>
   */
  VoiceProfile?: VoiceProfile
  /**
   * <p>试听音频文本。长度不超过500</p>
   */
  Text?: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 图片水印模板
 */
export interface ImageWatermarkTemplate {
  /**
   * 水印图片地址。
   */
  ImageUrl?: string
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>
   */
  Width?: string
  /**
   * 水印的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；</li>
0px：表示 Height 按照 Width 对视频宽度的比例缩放。
   */
  Height?: string
  /**
   * 水印重复类型。使用场景：水印为动态图像。取值范围：
<li>once：动态水印播放完后，不再出现；</li>
<li>repeat_last_frame：水印播放完后，停留在最后一帧；</li>
<li>repeat：水印循环播放，直到视频结束。</li>
   */
  RepeatType?: string
}

/**
 * DescribeStreamPackageSSAIUsage请求参数结构体
 */
export interface DescribeStreamPackageSSAIUsageRequest {
  /**
   * 起始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
  /**
   * 需要查询的channel_id
   */
  ChannelIds?: Array<string>
  /**
   * 需要查询的广告类型。可选Pre-roll/Mid-roll/VOD；若为空，默认查询所有类型
   */
  Types?: Array<string>
  /**
   * 维度，可选值：summary对应false；detail 对应true
   */
  Dimension?: boolean
}

/**
 * ModifyQualityControlTemplate返回参数结构体
 */
export interface ModifyQualityControlTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音关键词识别控制参数。
 */
export interface AsrWordsConfigureInfo {
  /**
   * 语音关键词识别任务开关，可选值：
<li>ON：开启语音关键词识别任务；</li>
<li>OFF：关闭语音关键词识别任务。</li>
   */
  Switch: string
  /**
   * 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
}

/**
 * 视频去重任务输入类型
 */
export interface AiAnalysisTaskVideoRemakeInput {
  /**
   * <p>视频智能去重模板 ID</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 直播 AI Asr 单词识别结果
 */
export interface LiveStreamAsrWordsRecognitionResult {
  /**
   * 语音关键词。
   */
  Word?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
}

/**
 * 智能按帧标签结果信息
 */
export interface MediaAiAnalysisFrameTagItem {
  /**
   * 按帧标签名称。
   */
  Tag?: string
  /**
   * 按帧标签名称的分类列表，CategorySet.N 表示第 N+1级分类。
比如 Tag 为“塔楼”时，CategorySet 包含两个元素：CategorySet.0 为“场景”，CategorySet.1为 “建筑”，表示按帧标签为“塔楼”，且第1级分类是“场景”，第2级分类是“建筑”。
   */
  CategorySet?: Array<string>
  /**
   * 按帧标签的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
}

/**
 * 大模型增强-专业版
 */
export interface DiffusionEnhanceV2Config {
  /**
   * <p>能力配置开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>强度类型</p><p>枚举值：</p><ul><li>weak： 弱</li><li>normal： 中</li><li>strong： 强</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * SpliceInsertInfo。
 */
export interface SpliceInsertInfo {
  /**
   * EventID。
   */
  EventID?: string
  /**
   * AvailNum。
   */
  AvailNum?: string
  /**
   * AvailExpected。
   */
  AvailExpected?: string
  /**
   * ProgramID。
   */
  ProgramID?: string
}

/**
 * type SourceTag struct {
	Key   string `json:"Key"`
	Value string `json:"Value"`
}
 */
export interface SourceTag {
  /**
   * sourcetag的key，支持1-50位的大写字母、数字、下划线、中划线
   */
  Key?: string
  /**
   * sourcetag的value，支持1-200位的字母、数字下划线、中划线、英文句号、百分号（%）
   */
  Value?: string
}

/**
 * 音频输入配置。
 */
export interface ModelChatInputAudio {
  /**
   * <p>媒体文件输入</p>
   */
  InputInfo: ModelChatMediaInputInfo
  /**
   * <p>音频格式</p>
   */
  Format?: string
}

/**
 * DescribeModelChatTask请求参数结构体
 */
export interface DescribeModelChatTaskRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * AI 样本管理，人物信息。
 */
export interface AiSamplePerson {
  /**
   * <p>人物 ID。</p>
   */
  PersonId?: string
  /**
   * <p>人物名称。</p>
   */
  Name?: string
  /**
   * <p>人物描述。</p>
   */
  Description?: string
  /**
   * <p>人脸信息。</p>
   */
  FaceInfoSet?: Array<AiSampleFaceInfo>
  /**
   * <p>人物标签。</p>
   */
  TagSet?: Array<string>
  /**
   * <p>应用场景。</p>
   */
  UsageSet?: Array<string>
  /**
   * <p>创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * 流的统计数据。
 */
export interface FlowStatistics {
  /**
   * 会话Id。
   */
  SessionId: string
  /**
   * 对端IP。
   */
  ClientIp: string
  /**
   * 总带宽。
   */
  Network: number
  /**
   * 视频数据。
   */
  Video: Array<FlowVideo>
  /**
   * 音频数据。
   */
  Audio: Array<FlowAudio>
}

/**
 * 智能字幕结果。
 */
export interface BatchSmartSubtitlesResult {
  /**
   * 智能字幕任务输入信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: SmartSubtitleTaskResultInput
  /**
   * 智能字幕输出信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Outputs?: Array<SmartSubtitleTaskBatchOutput>
}

/**
 * QueryProject返回参数结构体
 */
export interface QueryProjectResponse {
  /**
   * <p>符合条件的总数量</p>
   */
  Total?: number
  /**
   * <p>项目数据</p>
   */
  Data?: Array<Project>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAigcTaskStatus返回参数结构体
 */
export interface DescribeAigcTaskStatusResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务状态描述</p><p>枚举值：</p><ul><li>PENDING： 任务等待调度</li><li>RUNNING： 任务运行中</li><li>FINISHED： 任务执行成功</li><li>STOP： 任务被中止</li><li>FAILED： 任务失败</li><li>TIMEOUT： 任务超时</li></ul>
   */
  TaskStatus?: string
  /**
   * <p>输出url</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputUrl?: string
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>任务调度时间</p>
   */
  ScheduledTime?: string
  /**
   * <p>任务完成时间</p>
   */
  FinishedTime?: string
  /**
   * <p>任务错误码</p>
   */
  TaskResultCode?: number
  /**
   * <p>任务返回错误信息</p>
   */
  TaskResultMsg?: string
  /**
   * <p>请求结构体</p>
   */
  RequestBody?: string
  /**
   * <p>任务类型</p>
   */
  TaskType?: string
  /**
   * <p>任务其他信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskInfo?: string
  /**
   * <p>任务子状态</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stage?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体处理任务类型
 */
export interface MediaProcessTaskInput {
  /**
   * 视频转码任务列表。
   */
  TranscodeTaskSet?: Array<TranscodeTaskInput>
  /**
   * 视频转动图任务列表。
   */
  AnimatedGraphicTaskSet?: Array<AnimatedGraphicTaskInput>
  /**
   * 对视频按时间点截图任务列表。
   */
  SnapshotByTimeOffsetTaskSet?: Array<SnapshotByTimeOffsetTaskInput>
  /**
   * 对视频采样截图任务列表。
   */
  SampleSnapshotTaskSet?: Array<SampleSnapshotTaskInput>
  /**
   * 对视频截雪碧图任务列表。
   */
  ImageSpriteTaskSet?: Array<ImageSpriteTaskInput>
  /**
   * 转自适应码流任务列表。
   */
  AdaptiveDynamicStreamingTaskSet?: Array<AdaptiveDynamicStreamingTaskInput>
}

/**
 * 创建的输入SRT的配置信息。
 */
export interface CreateInputSRTSettings {
  /**
   * SRT模式，可选[LISTENER|CALLER]，默认为LISTENER。
   */
  Mode?: string
  /**
   * 流Id，可选大小写字母、数字和特殊字符（.#!:&,=_-），长度为0~512。具体格式可以参考：https://github.com/Haivision/srt/blob/master/docs/features/access-control.md#standard-keys。
   */
  StreamId?: string
  /**
   * 延迟，默认120，单位ms，范围为[0, 3000]。
   */
  Latency?: number
  /**
   * 接收延迟，默认120，单位ms，范围为[0, 3000]。
   */
  RecvLatency?: number
  /**
   * 对端延迟，默认120，单位ms，范围为[0, 3000]。
   */
  PeerLatency?: number
  /**
   * 对端超时时间，默认5000，单位ms，范围为[1000, 10000]。
   */
  PeerIdleTimeout?: number
  /**
   * 解密密钥，默认为空，表示不加密。只可填ascii码值，长度为[10, 79]。
   */
  Passphrase?: string
  /**
   * 密钥长度，默认为0，可选[0|16|24|32]。
   */
  PbKeyLen?: number
  /**
   * SRT对端地址，当Mode为CALLER时必填，且只能填1组。
   */
  SourceAddresses?: Array<SRTSourceAddressReq>
  /**
   * SRT FEC 设置
   */
  FEC?: SRTFECSimpleOptions
}

/**
 * DescribeDesignTask请求参数结构体
 */
export interface DescribeDesignTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * DescribeGroupAttachFlowsById请求参数结构体
 */
export interface DescribeGroupAttachFlowsByIdRequest {
  /**
   * 媒体传输安全组ID。
   */
  Id?: string
}

/**
 * DescribeWorkflows返回参数结构体
 */
export interface DescribeWorkflowsResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>工作流信息数组。</p>
   */
  WorkflowInfoSet?: Array<WorkflowInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音关键词识别控制参数。
 */
export interface AsrWordsConfigureInfoForUpdate {
  /**
   * 语音关键词识别任务开关，可选值：
<li>ON：开启语音关键词识别任务；</li>
<li>OFF：关闭语音关键词识别任务。</li>
   */
  Switch?: string
  /**
   * 关键词过滤标签，指定需要返回的关键词的标签。如果未填或者为空，则全部结果都返回。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
}

/**
 * SyncDubbing请求参数结构体
 */
export interface SyncDubbingRequest {
  /**
   * <p>合成文本，语音合成时必填，文本长度不超过2000字符</p>
   */
  Text?: string
  /**
   * <p>文本语言，不填默认中文。<br>当前支持语言：<br>zh    中文 (Chinese)<br>en    英语 (English)<br>ja    日语 (Japanese)<br>de    德语 (German)<br>fr    法语 (French)<br>ko    韩语 (Korean)<br>ru    俄语 (Russian)<br>uk    乌克兰语 (Ukrainian)<br>pt    葡萄牙语 (Portuguese)<br>it    意大利语 (Italian)<br>es    西班牙语 (Spanish)<br>id    印度尼西亚语 (Indonesian)<br>nl    荷兰语 (Dutch)<br>tr    土耳其语 (Turkish)<br>fil    菲律宾语 (Filipino)<br>ms    马来语 (Malay)<br>el    希腊语 (Greek)<br>fi    芬兰语 (Finnish)<br>hr    克罗地亚语 (Croatian)<br>sk    斯洛伐克语 (Slovak)<br>pl    波兰语 (Polish)<br>sv    瑞典语 (Swedish)<br>hi    印地语 (Hindi)<br>bg    保加利亚语 (Bulgarian)<br>ro    罗马尼亚语 (Romanian)<br>ar    阿拉伯语 (Arabic)<br>cs    捷克语 (Czech)<br>da    丹麦语 (Danish)<br>ta    泰米尔语 (Tamil)<br>hun    匈牙利语（Hungarian）<br>vi    越南语（Vietnamese）<br>no    挪威语（Norwegian）<br>yue    粤语（Cantonese）<br>th    泰语（Thai）<br>he    希伯来语（Hebrew）<br>ca    加泰罗尼亚语（Catalan）<br>nn    尼诺斯克语（Nynorsk）<br>af    阿非利卡语（Afrikaans）<br>fa    波斯语（Persian）<br>sl    斯洛文尼亚语（Slovenian）</p>
   */
  TextLang?: string
  /**
   * <p>音色Id，指定音色合成时填写，支持系统音色和克隆音色。</p>
   */
  VoiceId?: string
  /**
   * <p>克隆音频base64编码。</p>
   */
  AudioData?: string
  /**
   * <p>克隆音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>克隆音频语言，默认中文。<br>当前支持语言同TextLang</p>
   */
  AudioLang?: string
  /**
   * <p>音色属性</p>
   */
  VoiceProfile?: VoiceProfile
  /**
   * <p>输出相关参数</p><p>可以指定输出形式等。默认输出音频base64。</p>
   */
  Output?: SyncDubbingOutputOption
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
  /**
   * <p>扩展参数，json字符串</p><p><strong>synExt</strong>    Object    语音合成扩展参数<br>  <strong>duration</strong>    Float    合成音频时长（单位秒），默认不控制时长。示例：5.2<br>  <strong>sampleRate</strong>    Integer    合成音频采样率，默认16000，支持[8000,16000,22050,24000,32000,44100]<br>  <strong>pitch</strong>    Integer    音调，默认0原音色输出，取值[-12, 12]<br><strong>cloneExt</strong>    Object    音色克隆扩展参数<br>  <strong>timeRanges</strong>    Float[][]    指定克隆音频时间范围（单位秒），默认取音频前20s。示例：[[5.2, 10], [45, 59.8]]</p>
   */
  ExtParam?: string
}

/**
 * 编排智能字幕任务结果类型
 */
export interface ScheduleSmartSubtitleTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 识别任务的输入。
   */
  Input?: SmartSubtitlesTaskInput
  /**
   * 识别任务的输出。
   */
  Output?: Array<SmartSubtitlesResult>
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * DeleteImageSpriteTemplate返回参数结构体
 */
export interface DeleteImageSpriteTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeContentReviewTemplates返回参数结构体
 */
export interface DescribeContentReviewTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 内容审核模板详情列表。
   */
  ContentReviewTemplateSet?: Array<ContentReviewTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除，擦除区域坐标配置。
区域由左上角与右下角点的坐标确定。
坐标原点为画面左上角，坐标点可使用像素值或百分比单位指定。
对自动擦除区域：
当单位为%时，坐标范围为[0,1]；
当单位为px时，X值范围为 [0，视频画面宽度]，Y值范围为 [0，视频画面高度]
对指定擦除区域：
当单位为%时，坐标范围为[0,1)；
当单位为px时，X值范围为 [0，视频画面宽度]，Y值范围为 [0，视频画面高度]
 */
export interface EraseArea {
  /**
   * <p>区域左上角X坐标。<br>如当Unit取1即使用百分比单位时，0.05表示区域左上角离整个画面左上角的横向距离为画面宽度的5%。</p>
   */
  LeftTopX: number
  /**
   * <p>区域左上角Y坐标。<br>如当Unit取1即使用百分比单位时，0.1表示区域左上角离整个画面左上角的纵向距离为画面高度的10%。</p>
   */
  LeftTopY: number
  /**
   * <p>区域右下角X坐标。<br>如当Unit取1即使用百分比单位时，0.75表示区域右下角离整个画面左上角的横向距离为画面宽度的75%。</p>
   */
  RightBottomX: number
  /**
   * <p>区域右下角Y坐标。<br>如当Unit取1即使用百分比单位时，0.9表示区域右下角离整个画面左上角的纵向距离为画面高度的90%。</p>
   */
  RightBottomY: number
  /**
   * <p>坐标单位</p><ul><li>1 百分比</li><li>2 像素值</li></ul>
   */
  Unit: number
}

/**
 * 嵌入盲水印配置
 */
export interface BlindWatermarkEmbedInfo {
  /**
   * <p>盲水印文字，经过URL安全的Base64编码的数据。Base64解码之后，少于12Byte将会填充0x00到12Byte，超过12Byte将会截断为12Byte。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EmbedText?: string
}

/**
 * DescribeStreamLinkActivateState返回参数结构体
 */
export interface DescribeStreamLinkActivateStateResponse {
  /**
   * 用户已激活为0，否则为非0。
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频流配置参数
 */
export interface VideoTemplateInfoForUpdate {
  /**
   * 视频流的编码格式，可选值：
<li>h264：H.264 编码</li>
<li>h265：H.265 编码</li>
<li>h266：H.266 编码</li>
<li>av1：AOMedia Video 1 编码</li>
<li>vp8：VP8 编码</li>
<li>vp9：VP9 编码</li>
<li>mpeg2：MPEG2 编码</li>
<li>dnxhd：DNxHD 编码</li>
<li>mv-hevc：MV-HEVC 编码</li>

注意：av1 编码容器目前只支持 mp4 ，webm，mkv。
注意：H.266 编码容器目前只支持 mp4 ，hls，ts，mov。
注意：VP8、VP9编码容器目前只支持webm，mkv。
注意：MPEG2、dnxhd 编码容器目前只支持mxf。
注意：MV-HEVC编码容器目前只支持mp4，hls，mov。其中hls格式只支持mp4分片格式。且要求输入源为全景视频（带多视角）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Codec?: string
  /**
   * 视频帧率，取值范围：
当FpsDenominator的值为空时，范围：[0, 120]，单位：Hz；
当FpsDenominator的值不为空时，Fps/FpsDenominator的范围：[0,120]
当取值为 0，表示帧率和原始视频保持一致。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Fps?: number
  /**
   * 视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。
当取值为 0，表示视频码率和原始视频保持一致。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bitrate?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
注意：自适应模式时，Width不能小于Height。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResolutionAdaptive?: string
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
注意：Codec为MV-HEVC时可以支持到7680
注意：此字段可能返回 null，表示取不到有效值。
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
注意：Codec为MV-HEVC时可以支持到7680
注意：此字段可能返回 null，表示取不到有效值。
   */
  Height?: number
  /**
   * 关键帧 I 帧之间的间隔，允许按帧或秒自定义GOP长度，取值范围：0 和 [1, 100000]。
当填 0 时，系统将自动设置 gop 长度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gop?: number
  /**
   * Gop数值单位，可选值： 
frame：表示帧 
second：表示秒
默认值：frame
注意：此字段可能返回 null，表示取不到有效值。
   */
  GopUnit?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
 <li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。</li>
<li>smarttailor：智能剪裁：智能选取视频画面，来保证画面比例裁剪。</li>
默认值：black 。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FillType?: string
  /**
   * 视频的恒定码率控制因子，取值范围为[0, 51]，不填表示“自动”。如果没有特殊需求，建议不指定该参数。
当Mode参数设置为VBR时，如果同时配置了Vcrf值，MPS将在VBR模式下处理视频，同时考虑Vcrf和Bitrate参数的设置，以平衡视频质量、码率、转码效率和文件大小。
当Mode参数设置为CRF，Bitrate设置将失效，编码将根据Vcrf值进行。
当Mode参数选择ABR或CBR时，无需配置Vcrf值。
注意：需要修改为自动时，填100

注意：此字段可能返回 null，表示取不到有效值。
   */
  Vcrf?: number
  /**
   * 内容自适应编码。可选值：
<li>0：不开启</li>
<li>1：开启</li>
默认值: 0.   当开启该参数时，将会自适应生成多个不同分辨率，不同码率的码流， 其中VideoTemplate的宽和高为多个码流中的最大分辨率，VideoTemplate中的码率为多个码流中的最高码率， VideoTemplate中的vcrf为多个码流中的最高质量。 当不设置分辨率、码率和vcrf时， ContentAdaptStream 参数生成的最高分辨率为视频源的分辨率，视频质量为接近vmaf95分。 若要开启该参数或了解计费细节, 请联系您的腾讯云商务。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ContentAdaptStream?: number
  /**
   * 分片平均时长，取值范围：（0-10]，单位：秒
默认值：10
注意：只在封装格式HLS时使用
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsTime?: number
  /**
   * hls 分片类型，可选值：
<li>0：HLS+TS 切片</li>
<li>2：HLS+TS byte range</li>
<li>7：HLS+MP4 切片</li>
<li>5：HLS+MP4 byte range</li>
默认值：0
注意：该字段用于普通/极速高清转码设置，对自适应码流不生效，如需给自适应码流配置分片类型，可以使用外层字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentType?: number
  /**
   * 帧率分母部分
注意：值必须大于0
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsDenominator?: number
  /**
   * 3D视频拼接方式，仅mv-hevc，3D视频生效，可选值：
<li>side_by_side：原视频内容左右排列布局</li>
<li>top_bottom：原视频内容上下排列布局</li>
计费将按照切分后的分辨率尺寸上报用量及计费；
默认值:side_by_side
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stereo3dType?: string
  /**
   * Profile，适用于不同场景。 
baseline: 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。 
main: 主流Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。 
high: 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。
default：随原视频自动填充

仅编码标准选择h264时出现该配置，默认为：default
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoProfile?: string
  /**
   * 编码器级别，默认为自动（""）
若编码标准选择H264: 支持以下选项：""，1 , 1.1 , 1.2 , 1.3 , 2 , 2.1 , 2.2 , 3 , 3.1 , 3.2 , 4 , 4.1 , 4.2 , 5 , 5.1 
若编码标准选择H265: 支持以下选项：""，1 , 2 , 2.1 , 3 , 3.1 , 4 , 4.1 , 5 , 5.1 , 5.2 , 6 , 6.1 , 6.2 , 8.5
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoLevel?: string
  /**
   * 最大连续B帧数，默认选自动，支持 0 - 16和-1
注意：
-1表示修改为自动值	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bframes?: number
  /**
   * 码率控制模式：可选值： 
VBR（Variable Bit Rate）：动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。 
ABR（Average Bit Rate）：平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。 
CBR（Constant Bit Rate）：恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。 
VCRF（Constant Rate Factor）：恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。 
默认选择 VBR
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 显示高宽比，可选值：[1:1，2:1，default]
默认值：default
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sar?: string
  /**
   * 自适应I帧决策，开启后，媒体处理将自动识别视频中不同场景之间的过渡点（通常是视觉上显著不同的帧，比如从一个镜头切换到另一个镜头），在这些点自适应插入关键帧（I帧），从而提高视频的随机访问性和编码效率。可选值： 
0：关闭自适应I帧决策 
1：使用自适应I帧决策 
默认值：0	
注意：此字段可能返回 null，表示取不到有效值。
   */
  NoScenecut?: number
  /**
   * 比特位：支持8/10，默认为8	
注意：此字段可能返回 null，表示取不到有效值。
   */
  BitDepth?: number
  /**
   * 保持原始时间戳：可选值： 
0：表示关闭 
1：表示打开 
默认是关闭	
注意：此字段可能返回 null，表示取不到有效值。
   */
  RawPts?: number
  /**
   * 按比例压缩码率，开启后，将根据比例来调整输出视频的码率。填写压缩率后，系统会根据视频源码率自动计算目标输出码率。压缩率范围0-100，可选值：[0-100]和-1 
注意：-1表示修改为自动	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Compress?: number
  /**
   * 启动时分片时长
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentSpecificInfo?: SegmentSpecificInfo
  /**
   * 模板是否开启场景化 
0：不开启 
1：开启 
默认值：0	
注意：只有此字段值为1时，SceneType和CompressType字段的值才会生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScenarioBased?: number
  /**
   * 视频场景化，可选值： 
normal：通用转码场景：通用转码压缩场景 pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 
materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 
ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 
e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 
educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。
默认值：normal
注意：要使用此值ScenarioBased的值必须为1，否则此值不生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  SceneType?: string
  /**
   * 转码策略，可选值： 
ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 
standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 
high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 
low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 
默认值：standard_compress 
注：若需要在电视上观看视频，不建议使用ultra_compress策略。ultra_compress策略计费标准为极速高清转码 + 音视频增强-去毛刺。
注意：要使用此值ScenarioBased的值必须为1，否则此值不生效
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompressType?: string
}

/**
 * 转动图模板详情。
 */
export interface AnimatedGraphicsTemplate {
  /**
   * 转动图模板唯一标识。
   */
  Definition?: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 转动图模板名称。
   */
  Name?: string
  /**
   * 转动图模板描述。
   */
  Comment?: string
  /**
   * 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 动图格式。
   */
  Format?: string
  /**
   * 帧率。
   */
  Fps?: number
  /**
   * 图片质量。
   */
  Quality?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
}

/**
 * 创建输入的配置信息。
 */
export interface CreateInput {
  /**
   * 输入名称，可填大小写、数字和下划线，长度为[1, 32]。
   */
  InputName: string
  /**
   * 输入的协议，可选[SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST]。
   */
  Protocol: string
  /**
   * 输入描述，长度为[0, 255]。
   */
  Description?: string
  /**
   * 输入的IP白名单，格式为CIDR。
   */
  AllowIpList?: Array<string>
  /**
   * 输入的SRT配置信息。
   */
  SRTSettings?: CreateInputSRTSettings
  /**
   * 输入的RTP配置信息。
   */
  RTPSettings?: CreateInputRTPSettings
  /**
   * 输入的主备开关，可选[OPEN|CLOSE]，默认为CLOSE。
   */
  FailOver?: string
  /**
   * 输入的RTMP_PULL配置信息。
   */
  RTMPPullSettings?: CreateInputRTMPPullSettings
  /**
   * 输入的RTSP_PULL配置信息。
   */
  RTSPPullSettings?: CreateInputRTSPPullSettings
  /**
   * 输入的HLS_PULL配置信息。
   */
  HLSPullSettings?: CreateInputHLSPullSettings
  /**
   * 延播平滑吐流配置信息。
   */
  ResilientStream?: ResilientStreamConf
  /**
   * 绑定的输入安全组 ID。
   */
  SecurityGroupIds?: Array<string>
  /**
   * 可用区，非必填，如果开启容灾必须输入两个不同的可用区，否则最多只允许输入一个可用区。
   */
  Zones?: Array<string>
  /**
   * 输入的RIST配置信息。
   */
  RISTSettings?: CreateInputRISTSettings
  /**
   * 输入节点的地区
   */
  InputRegion?: string
  /**
   * 冷热备相关
   */
  FailOverOption?: FailOverOption
}

/**
 * 创建媒体传输流的输出的RTMP配置。
 */
export interface CreateOutputRTMPSettings {
  /**
   * 转推的目标地址，可填1~2个。
   */
  Destinations: Array<CreateOutputRtmpSettingsDestinations>
  /**
   * RTMP的Chunk大小，范围为[4096, 40960]。
   */
  ChunkSize?: number
}

/**
 * SubmitHunyuan3DTask请求参数结构体
 */
export interface SubmitHunyuan3DTaskRequest {
  /**
   * <p>指定模型版本号，决定按意图路由到的下游模型。未传时默认 3.1。</p><p>枚举值：</p><ul><li>3.1： 混元 v3.1 系列（兼容旧请求）</li><li>3.6： 混元 v3.6 旗舰版，支持 1000 至 2000000 面，纹理支持 2k/4k/8k（默认 4k）</li><li>3.6-flash： 混元 v3.6 极速版，支持 1000 至 2000000 面，纹理支持 2k/4k（默认 2k），生成速度约为旗舰版 1/3</li></ul><p>兼容带 v 前缀的写法（如 v3.6-flash）。</p>
   */
  ModelVersion?: string
  /**
   * <p>文生 3D 的提示词。输入维度为 Prompt 时必填，适用于 text2gen（GenerateType 为 Normal 或未传）与 text2geometry（GenerateType=Geometry）场景；建议单次聚焦单一主体。</p>
   */
  Prompt?: string
  /**
   * <p>图生 3D 的参考图片 URL（http/https）。适用于 image2gen / image2geometry，以及配合 MeshUrl 的 image2texture（图生纹理）。支持 jpeg / jpg / png / webp，要求分辨率大于 128x128、大小小于 10MB。不支持 Base64；与 Prompt 同时传入时按 ImageUrl 处理，与 MultiViewImages 同时传入时以 MultiViewImages 为准。</p>
   */
  ImageUrl?: string
  /**
   * <p>多视角图生 3D 的视角图片数组。适用于 views2gen / views2geometry / views2texture。数量要求 2 至 8 张，必须包含 front 视角，且除 front 外至少提供 1 个其他视角；同一 ViewType 不允许重复；每项必须提供 ViewImageUrl。图片要求同 ImageUrl：jpeg / jpg / png / webp，分辨率大于 128x128，大小小于 10MB。与 ImageUrl 同时传入时以 MultiViewImages 为准。</p>
   */
  MultiViewImages?: Array<ViewImage>
  /**
   * <p>生成类型，默认 Normal。与输入维度组合路由到下游模型：</p><ul><li>Normal： 生成完整 3D 资产（几何 + 纹理）；Prompt 对应 text2gen，ImageUrl 对应 image2gen，MultiViewImages 对应 views2gen</li><li>Geometry： 只生成几何体（无纹理）；Prompt 对应 text2geometry，ImageUrl 对应 image2geometry，MultiViewImages 对应 views2geometry</li><li>Texture： 只生成纹理，需同时提供 MeshUrl；ImageUrl 对应 image2texture，MultiViewImages 对应 views2texture</li></ul><p>传了 MeshUrl 时最终生效值强制为 Texture。网关仅校验该字段枚举，传入 Normal / Geometry / Texture 之外的值返回 InvalidParameter.InvalidGenerateType。</p>
   */
  GenerateType?: string
  /**
   * <p>已有 3D 模型的 URL，仅支持 .glb / .obj 后缀；其他后缀不会下发。</p><p>传了 MeshUrl 后最终生效 GenerateType 强制为 Texture，并需同时提供 ImageUrl（路由到 image2texture）或 MultiViewImages（路由到 views2texture）。</p>
   */
  MeshUrl?: string
  /**
   * <p>是否输出 PBR 材质（基于物理的渲染）。默认 false。适用于 Normal（gen）与 Texture 场景；Geometry 场景不涉及纹理。</p>
   */
  EnablePBR?: boolean
  /**
   * <p>生成的目标面数（建议值）。仅 Normal / Geometry 场景生效，Texture 场景忽略。配合 FaceStrictMode=true 可按目标面数强制生成。</p><p>取值范围与默认值随 ModelVersion 不同：</p><ul><li>3.1： 取值范围 [3000, 1500000]，默认 500000</li><li>3.6 / 3.6-flash： 取值范围 [1000, 2000000]，默认 2000000</li></ul><p>Query 回显该字段时，未传按 500000 回显。</p>
   */
  FaceCount?: number
  /**
   * <p>是否保留已有模型的 UV 展开。默认 false。仅 Texture 场景（配合 MeshUrl，image2texture / views2texture）支持。</p>
   */
  KeepUV?: boolean
  /**
   * <p>除默认返回的 OBJ / GLB 外附加输出的格式。当前仅支持 FBX（映射下游 enable_fbx_url=true），其他值不会下发。仅 Normal（gen）模型支持；Geometry / Texture 场景不生效。</p>
   */
  ResultFormat?: string
  /**
   * <p>随机种子，取值范围 [1, 4294967295]；传 0 或不传时随机。适用于 Normal / Geometry 场景；Texture 场景不生效。</p>
   */
  Seed?: number
  /**
   * <p>文生 3D 的纹理风格，默认空串（不带风格）。可选值：qinghuaci、china_style、sculpture、cartoon、cyberpunk。仅文生场景（text2gen / text2geometry）生效。</p>
   */
  Style?: string
  /**
   * <p>是否按 FaceCount 强制生成面数：true 严格按目标面数生成，false 由模型按几何误差调整面数。默认 false。适用于 3.6 / 3.6-flash 的 Normal（gen）与 Geometry 场景；3.1 与 Texture 场景不生效。</p>
   */
  FaceStrictMode?: boolean
  /**
   * <p>纹理贴图偏好：true 优先减少接缝，false 优先保留细节。默认 false。适用于 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景；Geometry 场景不生效。</p>
   */
  SeamLess?: boolean
  /**
   * <p>纹理贴图分辨率。可选值：2k、4k、8k。</p><ul><li>3.6： 支持 2k / 4k / 8k，默认 4k</li><li>3.6-flash： 支持 2k / 4k，默认 2k（不支持 8k）</li></ul><p>仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexRes?: string
  /**
   * <p>纹理贴图格式。可选值：png、jpeg、jpg、webp。默认 jpeg。仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexFmt?: string
  /**
   * <p>是否将输入图中的光照效果烘焙到贴图：true 保留原图光影，false 去除光照生成固有色贴图。默认 false。仅 3.6 / 3.6-flash 的 Normal（gen）与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  BakeLighting?: boolean
  /**
   * <p>AO（环境光遮蔽）强度，取值范围 [0, 1]，默认 0。支持范围：3.6 为 views2gen（Normal）与 views2texture；3.6-flash 为 text2gen / image2gen / views2gen（Normal）与 image2texture / views2texture。Geometry 及其他模型不生效。</p>
   */
  AoStrength?: number
  /**
   * <p>是否额外输出 RMA 贴图。默认 false。仅 3.6 / 3.6-flash 的 image2texture / views2texture 支持；其他模型不生效。</p>
   */
  AddRma?: boolean
  /**
   * <p>业务自定义水印内容，生成在图片右下角。去除换行与空格后最多 16 个字符。支持 3.6 / 3.6-flash 的 gen（Normal）、text2geometry 及 image2texture / views2texture；image2geometry / views2geometry 不支持。</p>
   */
  Footnote?: string
  /**
   * <p>客户自有 COS 存储桶转存参数。传入后 Query 返回的模型文件与预览图 URL 会转存到指定桶并改写为桶内 URL；不传则使用服务端默认桶转存。需提前创建并授权对应角色。</p>
   */
  StoreCosParam?: AigcStoreCosParam
}

/**
 * 创建的输入HLS拉流源站配置信息。
 */
export interface HLSPullSourceAddress {
  /**
   * HLS源站的Url地址。
   */
  Url: string
}

/**
 * DescribeStreamPackageSourceLocation请求参数结构体
 */
export interface DescribeStreamPackageSourceLocationRequest {
  /**
   * SourceLocation Id。
   */
  Id: string
}

/**
 * QueryProject请求参数结构体
 */
export interface QueryProjectRequest {
  /**
   * <p>项目id</p>
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>页码，从 1 开始，默认 1</p>
   */
  Page?: number
  /**
   * <p>每页数量，默认 20</p>
   */
  PageSize?: number
}

/**
 * 视频评测任务的视频来源信息
 */
export interface EvaluationMediaInputInfo {
  /**
   * 对比视频的来源 ID，当评测任务的类型为 BD_RATE 且对比视频来自用户输入时有效；当对比视频来自转码模板时为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceId?: string
  /**
   * 对比视频的输入信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputInfo?: MediaInputInfo
}

/**
 * DescribeContentReviewTemplates请求参数结构体
 */
export interface DescribeContentReviewTemplatesRequest {
  /**
   * 智能审核模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：50。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，不填则返回所有，可选值：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 智能审核模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * 编排原子任务
 */
export interface ActivityPara {
  /**
   * <p>视频转码任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeTask?: TranscodeTaskInput
  /**
   * <p>视频转动图任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnimatedGraphicTask?: AnimatedGraphicTaskInput
  /**
   * <p>视频按时间点截图任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetTask?: SnapshotByTimeOffsetTaskInput
  /**
   * <p>视频采样截图任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SampleSnapshotTask?: SampleSnapshotTaskInput
  /**
   * <p>视频截雪碧图任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageSpriteTask?: ImageSpriteTaskInput
  /**
   * <p>转自适应码流任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveDynamicStreamingTask?: AdaptiveDynamicStreamingTaskInput
  /**
   * <p>视频内容审核类型任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容分析类型任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>视频内容识别类型任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>媒体质检任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityControlTask?: AiQualityControlTaskInput
  /**
   * <p>任务条件判断</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecRulesTask?: ExecRulesTask
  /**
   * <p>智能字幕任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput
  /**
   * <p>智能擦除任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartEraseTask?: SmartEraseTaskInput
  /**
   * <p>AI配音任务。</p>
   */
  AIDubbingTask?: AIDubbingTaskInput
}

/**
 * DescribeStreamPackageSources请求参数结构体
 */
export interface DescribeStreamPackageSourcesRequest {
  /**
   * 页数，取值范围为[1, 1000]。
   */
  PageNum?: number
  /**
   * 每页大小，取值范围为[1, 1000]。
   */
  PageSize?: number
  /**
   * Location Id，查询该location下面所有source。
   */
  LocationId?: string
  /**
   * Source的类型，分直播Live和点播VOD。
   */
  Type?: string
}

/**
 * ModifyAsrHotwords返回参数结构体
 */
export interface ModifyAsrHotwordsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface CreateStreamPackageLinearAssemblyChannelResponse {
  /**
   * channel信息。
   */
  Info?: LinearAssemblyChannelInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTextToSpeechAsyncTask返回参数结构体
 */
export interface DescribeTextToSpeechAsyncTaskResponse {
  /**
   * <p>错误码，成功时返回0，处理中返回100</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>success： 成功</li><li>fail： 失败</li><li>processing： 处理中</li></ul>
   */
  Status?: string
  /**
   * <p>合成音频url</p>
   */
  AudioUrl?: string
  /**
   * <p>使用的音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>扩展信息</p>
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyImageSpriteTemplate返回参数结构体
 */
export interface ModifyImageSpriteTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Asr 文字审核嫌疑片段
 */
export interface MediaContentReviewAsrTextSegmentItem {
  /**
   * 嫌疑片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 嫌疑片段结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 嫌疑片段置信度。
   */
  Confidence?: number
  /**
   * 嫌疑片段审核结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 嫌疑关键词列表。
   */
  KeywordSet?: Array<string>
}

/**
 * 创建的输入RIST的配置信息。
 */
export interface CreateInputRISTSettings {
  /**
   * RIST模式，可选[LISTENER]，默认为LISTENER。
   */
  Mode?: string
  /**
   * RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。
   */
  Profile?: string
  /**
   * RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120
   */
  Buffer?: number
}

/**
 * CreateWatermarkTemplate请求参数结构体
 */
export interface CreateWatermarkTemplateRequest {
  /**
   * 水印类型，可选值：
<li>image：图片水印；</li>
<li>text：文字水印；</li>
<li>svg：SVG 水印。</li>
   */
  Type: string
  /**
   * 水印模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 原点位置，可选值：
<li>TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；</li>
<li>TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；</li>
<li>BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；</li>
<li>BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。</li>
默认值：TopLeft。
   */
  CoordinateOrigin?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。</li>
默认值：0px。
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。</li>
默认值：0px。
   */
  YPos?: string
  /**
   * 图片水印模板，仅当 Type 为 image，该字段必填且有效。
   */
  ImageTemplate?: ImageWatermarkInput
  /**
   * 文字水印模板，仅当 Type 为 text，该字段必填且有效。
   */
  TextTemplate?: TextWatermarkTemplateInput
  /**
   * SVG 水印模板，仅当 Type 为 svg，该字段必填且有效。
   */
  SvgTemplate?: SvgWatermarkInput
}

/**
 * AIGC 文档生视频任务重新生成的输入信息
 */
export interface DocToVideoRegenerateInput {
  /**
   * <p>重新生成的范围。</p><p>枚举值：</p><ul><li>full： 该阶段全量重新生成（例如：修改整体的场景数量）</li><li>scenes： 按场景局部重新生成（例如：修改某场景的具体内容）</li></ul>
   */
  Scope: string
  /**
   * <p>重新生成时的提示词。</p>
   */
  Prompt: string
  /**
   * <p>按页局部重新生成时的目标页 ID 数组。仅 Scope=scenes 时必填。不可重复，单次重新生成最多 5 页。</p>
   */
  SceneIds?: Array<string>
}

/**
 * 线性组装output信息。
 */
export interface OutputReq {
  /**
   * 输出类型，区分HLS DASH。
   */
  Type?: string
  /**
   * output group名称，可以和source的group名称对应关联起来。
   */
  GroupName?: string
  /**
   * channel program调度后输出的文件名。
   */
  ManifestName?: string
  /**
   * Type为HLS时manifest配置使用的字段。
   */
  ManifestConf?: ManifestInfo
  /**
   * Type为DASH时manifest配置使用的字段。
   */
  DashManifestConf?: DashManifestInfo
}

/**
 * 线性组装频道配置。
 */
export interface ManifestInfo {
  /**
   * <p>单位秒。</p>
   */
  Windows?: number
  /**
   * <p>打到output广告标签的格式，可选Date Range、Enhanced SCTE-35和Standard SCTE-35。</p>
   */
  AdMarkupType?: string
}

/**
 * 视频编辑/合成任务 轨道元素信息。
 */
export interface ComposeMediaItem {
  /**
   * <p>元素类型。取值有：</p><li>Video：视频元素。</li><li>Audio：音频元素。</li><li>Image：图片元素。</li><li>Transition：转场元素。</li><li>Subtitle：字幕元素。</li><li>Empty：空白元素。</li>
   */
  Type: string
  /**
   * <p>视频元素，当 Type = Video 时有效。</p>
   */
  Video?: ComposeVideoItem
  /**
   * <p>音频元素，当 Type = Audio 时有效。</p>
   */
  Audio?: ComposeAudioItem
  /**
   * <p>图片元素，当 Type = Image 时有效。</p>
   */
  Image?: ComposeImageItem
  /**
   * <p>转场元素，当 Type = Transition 时有效。</p>
   */
  Transition?: ComposeTransitionItem
  /**
   * <p>字幕元素，当&nbsp;Type = Subtitle 时有效。</p>
   */
  Subtitle?: ComposeSubtitleItem
  /**
   * <p>空白元素，当 Type = Empty 时有效。用于时间轴的占位。</p>
   */
  Empty?: ComposeEmptyItem
}

/**
 * 超分配置
 */
export interface AdvancedSuperResolutionConfig {
  /**
   * <p>能力配置开关，可选值：</p><li>ON：开启；</li><li>OFF：关闭。</li>默认值：ON。
   */
  Switch?: string
  /**
   * <p>高级超分类型。</p><p>枚举值：</p><ul><li>standard： 通用超分</li><li>super： 高级超分super版</li><li>ultra： 高级超分ultra版</li><li>fidelity： 高级超分fidelity版</li><li>fidelity_v2： 高级超分fidelity_v2版</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>输出图片模式，默认percent。</p><li> aspect: 超分至指定宽高的较大矩形。</li><li> fixed: 超分至固定宽高，强制缩放。</li><li> percent: 超分倍率，可以为小数。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * <p>超分倍率，可以为小数。<br>注意：当Mode等于percent时使用。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Percent?: number
  /**
   * <p>目标图片宽度，不能超过4096。<br>注意：当Mode等于aspect或fixed时，优先使用此配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Width?: number
  /**
   * <p>目标图片高度，不能超过4096。<br>注意：当Mode等于aspect或fixed时，优先使用此配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Height?: number
  /**
   * <p>目标图片长边长度，不能超过4096。<br>注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LongSide?: number
  /**
   * <p>目标图片短边长度，不能超过4096。<br>注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShortSide?: number
}

/**
 * CreateMediaEvaluation请求参数结构体
 */
export interface CreateMediaEvaluationRequest {
  /**
   * <p>评测的原文件输入信息。目前输入对象的类型有 COS 和 URL。</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>评测任务参数。</p>
   */
  EvaluationTask: EvaluationTaskInput
  /**
   * <p>评测的输出文件的目标存储。不填则继承 InputInfo 中的存储位置。目前输出对象存储位置的类型有COS。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>评测生成文件的输出目录，必选以 / 开头和结尾，如/movie/201907/。 如果不填，表示与 InputInfo 中文件所在的目录一致。</p>
   */
  OutputDir?: string
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>任务优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。</p>
   */
  TasksPriority?: number
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 数字水印模板详情
 */
export interface BlindWatermarkTemplate {
  /**
   * 数字水印模板唯一标识。
   */
  Definition?: number
  /**
   * 数字水印类型，可选值：<li>blind-basic：基础版权数字水印；</li><li>blind-nagra：NAGRA取证水印；</li>
   */
  Type?: string
  /**
   * 数字水印模板名称。
   */
  Name?: string
  /**
   * 数字水印模板文本内容，长度不超过64个字符。
   */
  TextContent?: string
  /**
   * 数字水印模板描述信息。
   */
  Comment?: string
  /**
   * 数字水印模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 数字水印模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 数字水印强度。 default: 默认，高清画质和抗性平衡 stronger:画质清晰，抗性较强 strongest:画质一般，抗性最强
   */
  Strength?: string
}

/**
 * DetectVideoSubtitleArea请求参数结构体
 */
export interface DetectVideoSubtitleAreaRequest {
  /**
   * <p>输入信息，当前仅支持 URL、COS</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>视频的语言，如果明确知道视频的语言可以填写，提高识别准确率。</p><p>枚举值：</p><ul><li>zh_en： 中英</li><li>en： 英语</li><li>ja： 日语</li><li>ko： 韩语</li></ul>
   */
  VideoLanguage?: string
  /**
   * <p>扩展参数，默认不填</p>
   */
  UserExtPara?: string
}

/**
 * DescribePersonSamples请求参数结构体
 */
export interface DescribePersonSamplesRequest {
  /**
   * 拉取的素材类型，可选值：
<li>UserDefine：用户自定义素材库；</li>
<li>Default：系统默认素材库。</li>

默认值：UserDefine，拉取用户自定义素材库素材。
说明：如果是拉取系统默认素材库，只能使用素材名字或者素材 ID + 素材名字的方式进行拉取，且人脸图片只返回一张。
   */
  Type?: string
  /**
   * 素材 ID，数组长度限制：100。
   */
  PersonIds?: Array<string>
  /**
   * 素材名称，数组长度限制：20。
   */
  Names?: Array<string>
  /**
   * 素材标签，数组长度限制：20。
   */
  Tags?: Array<string>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：100，最大值：100。
   */
  Limit?: number
}

/**
 * DescribeStreamPackageLinearAssemblyPrograms请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramsRequest {
  /**
   * 页数，取值范围为[1, 1000]。
   */
  PageNum?: number
  /**
   * 每页大小，取值范围为[1, 10000]。
   */
  PageSize?: number
  /**
   * 查询某个Channel下面的所有Program。
   */
  ChannelId?: string
  /**
   * 按Name过滤，模糊匹配
   */
  Name?: string
}

/**
 * DescribeSubtitleEmbedTemplates请求参数结构体
 */
export interface DescribeSubtitleEmbedTemplatesRequest {
  /**
   * <p>智能字幕模板唯一标识过滤条件，数组长度限制：100。</p>
   */
  Definitions?: Array<number | bigint>
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>模板类型过滤条件，不填则返回所有，可选值：</p><ul><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li></ul>
   */
  Type?: string
  /**
   * <p>字幕压制模板标识过滤条件，长度限制：64 个字符。</p>
   */
  Name?: string
}

/**
 * 剧集项目信息
 */
export interface Project {
  /**
   * <p>项目id</p>
   */
  ProjectId?: string
  /**
   * <p>项目名称</p>
   */
  ProjectName?: string
  /**
   * <p>项目描述</p>
   */
  Description?: string
  /**
   * <p>项目术语库</p>
   */
  TermBase?: Array<TermBase>
  /**
   * <p>角色列表</p>
   */
  Speakers?: Array<Speakers>
  /**
   * <p>创建时间（Unix 时间戳）</p>
   */
  CreatedAt?: number
  /**
   * <p>更新时间（Unix 时间戳）</p>
   */
  UpdatedAt?: number
}

/**
 * SRT输出的监听地址。
 */
export interface OutputSRTSourceAddressResp {
  /**
   * 监听IP。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip: string
  /**
   * 监听端口。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port: number
}

/**
 * 智能分类任务控制参数
 */
export interface ClassificationConfigureInfoForUpdate {
  /**
   * 智能分类任务开关，可选值：
<li>ON：开启智能分类任务；</li>
<li>OFF：关闭智能分类任务。</li>
   */
  Switch?: string
}

/**
 * 安全组信息。
 */
export interface SecurityGroupInfo {
  /**
   * <p>安全组 ID。</p>
   */
  Id?: string
  /**
   * <p>安全组名称。</p>
   */
  Name?: string
  /**
   * <p>白名单列表。</p>
   */
  Whitelist?: Array<string>
  /**
   * <p>绑定的输入流列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OccupiedInputs?: Array<string>
  /**
   * <p>安全组地址。</p>
   */
  Region?: string
  /**
   * <p>绑定的输出流列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OccupiedOutputs?: Array<string>
}

/**
 * DeleteAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface DeleteAdaptiveDynamicStreamingTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体传输的地区信息。
 */
export interface StreamLinkRegionInfo {
  /**
   * 媒体直传输的地区信息列表。
   */
  Regions: Array<RegionInfo>
}

/**
 * CreateVideoSearchTask返回参数结构体
 */
export interface CreateVideoSearchTaskResponse {
  /**
   * 检索任务的Id，用于后续查询任务状态和返回任务结果时标识任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 线性组装output信息。
 */
export interface OutputInfo {
  /**
   * HLS DASH。
   */
  Type?: string
  /**
   * output group名称，可以和source的group名称对应关联起来。
   */
  GroupName?: string
  /**
   * channel program调度后输出的文件名。
   */
  ManifestName?: string
  /**
   * Type为HLS时manifest配置使用的字段。
   */
  ManifestConf?: ManifestInfo
  /**
   * 播放地址。
   */
  PlaybackURL?: string
  /**
   * Type为DASH时manifest配置使用的字段。
   */
  DashManifestConf?: DashManifestInfo
}

/**
 * CreateVideoSearchTask请求参数结构体
 */
export interface CreateVideoSearchTaskRequest {
  /**
   * 用于检索任务的输入
   */
  SearchValueInput: SearchValueInput
  /**
   * 返回视频的最大数量，取值范围[1,20]，将返回最相近的前Limit条视频,默认为5
   */
  Limit?: number
  /**
   * 可选，用于检索任务完成后向回调方发送检索结果，目前仅支持URL方式
   */
  TaskNotifyConfig?: TaskNotifyConfig
}

/**
 * 直播 AI 打点识别结果
 */
export interface LiveStreamTagRecognitionResult {
  /**
   * 打点事件。
   */
  Id?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
}

/**
 * ExecuteFunction返回参数结构体
 */
export interface ExecuteFunctionResponse {
  /**
   * <p>处理结果打包后的字符串，具体与后台一同协调。</p>
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 流状态实时查询接口的RTP流状态信息
 */
export interface FlowRealtimeStatusRTP {
  /**
   * 传输的包个数
   */
  Packets: number
}

/**
 * DesignVoiceAsync返回参数结构体
 */
export interface DesignVoiceAsyncResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>任务id，查询任务时使用</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamPackageLinearAssemblyChannels请求参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyChannelsRequest {
  /**
   * 频道id列表。
   */
  Ids: Array<string>
}

/**
 * 转动图任务类型。
 */
export interface AnimatedGraphicTaskInput {
  /**
   * <p>视频转动图模板 ID。</p>
   */
  Definition: number
  /**
   * <p>动图在视频中的开始时间，单位为秒。</p>
   */
  StartTimeOffset: number
  /**
   * <p>动图在视频中的结束时间，单位为秒。</p>
   */
  EndTimeOffset: number
  /**
   * <p>转动图后文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>转动图后文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：<code>{inputName}_animatedGraphic_{definition}.{format}</code>。
   */
  OutputObjectPath?: string
  /**
   * <p>扩展参数。</p>
   */
  ExtInfo?: string
}

/**
 * 分段信息。
 */
export interface LiveAiParagraphInfo {
  /**
   * 分段摘要
   */
  Summary?: string
  /**
   * 分段标题
   */
  Title?: string
  /**
   * 分段关键词
   */
  Keywords?: Array<string>
  /**
   * 分段起始时间点，秒
   */
  StartTimeOffset?: number
  /**
   * 分段结束时间点，秒
   */
  EndTimeOffset?: number
  /**
   * 直播切片对应直播起始时间点，采用 ISO 日期格式。
   */
  BeginTime?: string
  /**
   * 直播切片对应直播结束时间点，采用 ISO 日期格式。
   */
  EndTime?: string
}

/**
 * 输出的出口的地址。
 */
export interface OutputAddress {
  /**
   * 出口IP。
   */
  Ip: string
}

/**
 * 直播智能字幕输入结构体
 */
export interface LiveSmartSubtitlesTaskInput {
  /**
   * 智能字幕模板 ID 。
   */
  Definition?: number
  /**
   * 用户扩展字段，一般场景不用填。
   */
  UserExtPara?: string
}

/**
 * CreateDocToVideoTask请求参数结构体
 */
export interface CreateDocToVideoTaskRequest {
  /**
   * <p>AIGC文档生成视频的输入信息</p>
   */
  Input: DocToVideoInput
  /**
   * <p>用户cos信息，用于保存生成结果</p>
   */
  CosInfo?: DocToVideoCosInfo
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
}

/**
 * 直播录制任务输入参数类型
 */
export interface LiveRecordTaskInput {
  /**
   * 直播录制模板 ID。
   */
  Definition: number
  /**
   * 直播录制后文件的目标存储，不填则继承上层的 OutputStorage 值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 直播录制后文件的输出路径。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputObjectPath?: string
}

/**
 * 垫片配置。
 */
export interface ClipRangeInfo {
  /**
   * vod类型有效，内容有效起始时间，可选Entire和SpecifyTimeRange。
   */
  Type?: string
  /**
   * 偏移量,Type为SpecifyTimeRange时有效。
   */
  Offset?: number
  /**
   * 开始偏移量,Type为SpecifyTimeRange时有效。
   */
  StartOffset?: number
  /**
   * 结束偏移量,Type为SpecifyTimeRange时有效。
   */
  EndOffset?: number
}

/**
 * AI 智能分析模板详情
 */
export interface AIAnalysisTemplateItem {
  /**
   * 智能分析模板唯一标识。
   */
  Definition?: number
  /**
   * 智能分析模板名称。
   */
  Name?: string
  /**
   * 智能分析模板描述信息。
   */
  Comment?: string
  /**
   * 智能分类任务控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClassificationConfigure?: ClassificationConfigureInfo
  /**
   * 智能标签任务控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagConfigure?: TagConfigureInfo
  /**
   * 智能封面任务控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverConfigure?: CoverConfigureInfo
  /**
   * 智能按帧标签任务控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameTagConfigure?: FrameTagConfigureInfo
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 模板类型，取值范围：
* Preset：系统预置模板；
* Custom：用户自定义模板。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 单个物体识别结果。
 */
export interface AiRecognitionTaskObjectResultItem {
  /**
   * 识别的物体名称。
   */
  Name?: string
  /**
   * 物体出现的片段列表。
   */
  SegmentSet?: Array<AiRecognitionTaskObjectSeqmentItem>
}

/**
 * 智能图层拆分配置。
 */
export interface AiDecomposeConfig {
  /**
   * <p>能力配置开关。</p><p>枚举值：</p><ul><li>ON： 开启图层分离功能。</li><li>OFF： 关闭图层分离功能。</li></ul><p>默认值：ON</p>
   */
  Switch?: string
  /**
   * <p>预期拆层数量。</p><p>取值范围：[2, 17]</p>
   */
  Layers?: number
  /**
   * <p>提示词。</p>
   */
  Prompt?: string
  /**
   * <p>模型名称。</p><p>枚举值：</p><ul><li>decompose-1.0-flash： 1.0版本 flash模型</li></ul>
   */
  Model?: string
}

/**
 * 直播流分析结果
 */
export interface LiveStreamAiAnalysisResultInfo {
  /**
   * 直播分析子任务结果，支持：
<li>直播拆条</li>
<li>直播高光集锦</li>
<li>直播摘要</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResultSet?: Array<LiveStreamAiAnalysisResultItem>
}

/**
 * 视频编辑/合成任务 信息。

关于 轨道、元素、时间轴 关系示意图：

![image](https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/EditMedia-Compose-Track-Item.png)
 */
export interface ComposeMediaConfig {
  /**
   * 合成目标视频信息。
   */
  TargetInfo?: ComposeTargetInfo
  /**
   * 合成目标视频的画布信息。
   */
  Canvas?: ComposeCanvas
  /**
   * 全局样式，和轨道 Tracks 配合使用，用于定于样式，如字幕样式。
   */
  Styles?: Array<ComposeStyles>
  /**
   * 用于描述合成视频的轨道列表，包括：视频、音频、图片、文字等元素组成的多个轨道信息。关于轨道和时间：
<ul><li>轨道时间轴即为目标视频时间轴。</li><li>时间轴上相同时间点的不同轨道上的元素会重叠：</li><ul><li>视频、图片、文字：按轨道顺序进行图像的叠加，轨道顺序靠前的在上面。</li><li>音频 ：进行混音。</li></ul></ul>注意：同一轨道中各个元素（除字幕元素外）的轨道时间不能重叠。
   */
  Tracks?: Array<ComposeMediaTrack>
}

/**
 * 直播 AI 内容审核图片敏感结果
 */
export interface LiveStreamAiReviewImagePoliticalResult {
  /**
   * 嫌疑片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 嫌疑片段结束的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 嫌疑片段敏感分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴黄结果建议，取值范围：
<li>pass</li>
<li>review</li>
<li>block</li>
   */
  Suggestion?: string
  /**
   * 视频敏感结果标签，取值范围：
<li>politician：敏感人物。</li>
<li>violation_photo：违规图标。</li>
   */
  Label?: string
  /**
   * 敏感人物、违规图标名字。
   */
  Name?: string
  /**
   * 敏感人物、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * 印花提取配置。
 */
export interface PatternConfig {
  /**
   * <p>透明度阈值</p><p>取值范围：[0, 255]</p><p>默认值：30</p>
   */
  TransparencyThreshold?: number
  /**
   * <p>不透明阈值，必须大于TransparencyThreshold</p><p>取值范围：[0, 255]</p><p>默认值：127</p>
   */
  OpaqueThreshold?: number
  /**
   * <p>边缘采样步数，默认5</p><p>取值范围：[1, 10]</p>
   */
  EdgeSamplingStep?: number
  /**
   * <p>边缘扩展步数，默认5</p>
   */
  EdgeExpansionStep?: number
  /**
   * <p>边缘融合强度，默认0.5</p><p>取值范围：[0, 1.0]</p>
   */
  EdgeBlendingIntensity?: number
}

/**
 * 多模态理解任务的事件通知配置。
 */
export interface ModelChatTaskNotifyConfig {
  /**
   * <p>回调 URL</p>
   */
  NotifyUrl?: string
}

/**
 * DeleteAIAnalysisTemplate返回参数结构体
 */
export interface DeleteAIAnalysisTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * dubbing任务输出配置
 */
export interface DubbingOutputConfig {
  /**
   * <p>输出方式</p><p>枚举值：</p><ul><li>FinalVideoOnly： 默认，仅成片视频</li><li>AudioAndSubtitle： 译文音频+译文字幕</li><li>Custom： 自定义</li></ul><p>默认值：FinalVideoOnly</p><p>使用外部字幕时无译文音频+字幕返回</p>
   */
  OutputMode?: string
  /**
   * <p>输出成片视频开关</p><p>枚举值：</p><ul><li>ON： 打开</li><li>OFF： 关闭</li></ul><p>默认值：ON</p><p>仅 Custom 模式生效</p>
   */
  OutputFinalVideo?: string
  /**
   * <p>输出字幕文件（同时包含原语音字幕、目标语言字幕）开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  OutputSubtitle?: string
  /**
   * <p>输出译文配音音频开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p><p>仅 Custom 模式生效</p>
   */
  OutputDstAudio?: string
  /**
   * <p>压制字幕配置信息。</p>
   */
  EmbedSubtitleConfig?: DubbingEmbedSubtitleConfig
}

/**
 * CreateQualityControlTemplate返回参数结构体
 */
export interface CreateQualityControlTemplateResponse {
  /**
   * 媒体质检模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * embedding 接口的输入:
Type   数据类型,现在只支持text
Data  数据内容，当前只支持为文本
 */
export interface EmbeddingData {
  /**
   * <p>数据类型</p><p>枚举值：</p><ul><li>text： 文本</li></ul>
   */
  Type: string
  /**
   * <p>数据内容，当Type 为text时，为文本字符串</p>
   */
  Data: string
}

/**
 * Aigc生音频扩展参数。
 */
export interface AigcAudioExtraParam {
  /**
   * <p>资源id，根据具体需要填写。</p>
   */
  ResourceId?: string
  /**
   * <p>指定的音频输出格式。</p>
   */
  OutputAudioFormat?: string
}

/**
 * AI 样本管理，标签操作。
 */
export interface AiSampleTagOperation {
  /**
   * <p>操作类型，可选值：add（添加）、delete（删除）、reset（重置）。</p>
   */
  Type: string
  /**
   * <p>标签，长度限制：128 个字符。</p>
   */
  Tags: Array<string>
}

/**
 * 智能擦除自定义参数
 */
export interface RawSmartEraseParameter {
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType: string
  /**
   * <p>字幕擦除配置；<br>当EraseType值为：subtitle，此字段为必填参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置；<br>当EraseType值为：watermark，此字段为必填参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置；<br>当EraseType值为：privacy，此字段为必填参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErasePrivacyConfig?: SmartErasePrivacyConfig
  /**
   * <p>擦除字幕压制模板id。</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>压制配置，默认开启1, 把字幕压制回原字幕位置。</p>
   */
  UseOriginalPos?: number
  /**
   * <p>压制配置，默认开启1, 开启后使用原字幕字号。</p>
   */
  UseOriginalSize?: number
}

/**
 * SRT输入源地址。
 */
export interface SRTSourceAddressResp {
  /**
   * 对端IP。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip: string
  /**
   * 对端端口。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port: number
}

/**
 * CreateAIRecognitionTemplate返回参数结构体
 */
export interface CreateAIRecognitionTemplateResponse {
  /**
   * 视频内容识别模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询输入配置信息。
 */
export interface DescribeInput {
  /**
   * <p>输入Id。</p>
   */
  InputId?: string
  /**
   * <p>输入名称。</p>
   */
  InputName?: string
  /**
   * <p>输入描述。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>输入协议。</p>
   */
  Protocol?: string
  /**
   * <p>输入地址列表。</p>
   */
  InputAddressList?: Array<InputAddress>
  /**
   * <p>输入IP白名单列表。</p>
   */
  AllowIpList?: Array<string>
  /**
   * <p>输入的SRT配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SRTSettings?: DescribeInputSRTSettings
  /**
   * <p>输入的RTP配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTPSettings?: DescribeInputRTPSettings
  /**
   * <p>输入的地区。</p>
   */
  InputRegion?: string
  /**
   * <p>输入的RTMP配置信息。</p>
   */
  RTMPSettings?: DescribeInputRTMPSettings
  /**
   * <p>输入的主备开关。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailOver?: string
  /**
   * <p>输入的RTMP_PULL配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTMPPullSettings?: DescribeInputRTMPPullSettings
  /**
   * <p>输入的RTSP_PULL配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTSPPullSettings?: DescribeInputRTSPPullSettings
  /**
   * <p>输入的HLS_PULL配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HLSPullSettings?: DescribeInputHLSPullSettings
  /**
   * <p>延播平滑吐流配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResilientStream?: ResilientStreamConf
  /**
   * <p>绑定的输入安全组 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>可用区配置，开启容灾情况下最多有两个，顺序和pipeline 0、1对应，否则最多只有一个可用区。</p>
   */
  Zones?: Array<string>
  /**
   * <p>输入的RIST配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RISTSettings?: DescribeInputRISTSettings
  /**
   * <p>输入模块配置相关的URL信息，包含提供的推流地址，或者配置的第三方源流地址</p>
   */
  StreamUrls?: Array<StreamUrlDetail>
}

/**
 * DeleteBlindWatermarkTemplate请求参数结构体
 */
export interface DeleteBlindWatermarkTemplateRequest {
  /**
   * 数字水印模板唯一标识。
   */
  Definition: number
}

/**
 * DeleteTranscodeTemplate请求参数结构体
 */
export interface DeleteTranscodeTemplateRequest {
  /**
   * 转码模板唯一标识。
   */
  Definition: number
}

/**
 * 涉敏信息
 */
export interface AiReviewTerrorismTaskOutput {
  /**
   * 视频涉敏评分，分值为0到100。
   */
  Confidence: number
  /**
   * 涉敏结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion: string
  /**
   * 视频涉敏结果标签，取值范围：
<li>guns：武器枪支。</li>
<li>crowd：人群聚集。</li>
<li>police：警察部队。</li>
<li>bloody：血腥画面。</li>
<li>banners：涉敏旗帜。</li>
<li>militant：武装分子。</li>
<li>explosion：爆炸火灾。</li>
<li>terrorists：涉敏人物。</li>
<li>scenario：涉敏画面。</li>
   */
  Label: string
  /**
   * 有涉敏嫌疑的视频片段列表。
   */
  SegmentSet: Array<MediaContentReviewSegmentItem>
}

/**
 * ModifyAsrHotwords请求参数结构体
 */
export interface ModifyAsrHotwordsRequest {
  /**
   * 热词库 id 
如果热词库是临时热词：Name 和 Content 至少填一个 
如果热词库是文件热词：Name、FileContent 和 FileName 至少填一个 

   */
  HotwordsId: string
  /**
   * 热词库名称
   */
  Name?: string
  /**
   * 热词库文本
   */
  Content?: string
  /**
   * 热词库文件的 base64 的内容，Type 为 1 必选



   */
  FileContent?: string
  /**
   * 热词文件上传时的文件名
   */
  FileName?: string
}

/**
 * BatchStartStreamLinkFlow返回参数结构体
 */
export interface BatchStartStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisassociateSecurityGroup请求参数结构体
 */
export interface DisassociateSecurityGroupRequest {
  /**
   * 媒体传输安全组ID。
   */
  Id?: string
  /**
   * 要解绑的输入输出信息列表。
   */
  UnattachInOutInfos?: Array<UnattachSecurityGroupInOutInfo>
}

/**
 * RecognizeMediaForZhiXue返回参数结构体
 */
export interface RecognizeMediaForZhiXueResponse {
  /**
   * 任务 ID，可以通过该 ID 查询任务状态和结果。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 违禁任务控制参数
 */
export interface ProhibitedConfigureInfo {
  /**
   * 语音违禁控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrReviewInfo?: ProhibitedAsrReviewTemplateInfo
  /**
   * 文本违禁控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrReviewInfo?: ProhibitedOcrReviewTemplateInfo
}

/**
 * CreateProcessImageTemplate请求参数结构体
 */
export interface CreateProcessImageTemplateRequest {
  /**
   * 图片处理模板。
   */
  ProcessImageTemplate: ImageTaskInput
  /**
   * 图片处理模板名称，长度限制：64个字符。
   */
  Name?: string
  /**
   * 图片处理模板描述信息，长度限制：256个字符。
   */
  Comment?: string
  /**
   * 图片处理模板拓展参数。
   */
  StdExtInfo?: string
}

/**
 * StopStreamLinkFlow请求参数结构体
 */
export interface StopStreamLinkFlowRequest {
  /**
   * 流Id。
   */
  FlowId: string
}

/**
 * DescribeStreamLinkFlowSRTStatistics返回参数结构体
 */
export interface DescribeStreamLinkFlowSRTStatisticsResponse {
  /**
   * 传输流的SRT质量数据列表。
   */
  Infos?: Array<FlowSRTInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Ocr 文字涉敏信息
 */
export interface AiReviewTerrorismOcrTaskOutput {
  /**
   * Ocr 文字涉敏评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字涉敏结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉敏嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
}

/**
 * DescribeAsrHotwordsList返回参数结构体
 */
export interface DescribeAsrHotwordsListResponse {
  /**
   * 总热词库数量
   */
  TotalCount?: number
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认返回所有热词库
   */
  Limit?: number
  /**
   * 热词库列表
   */
  AsrHotwordsSet?: Array<AsrHotwordsSet>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能分析结果
 */
export interface AiAnalysisResult {
  /**
   * <p>任务的类型，可以取的值有：</p><li>Classification：智能分类</li><li>Cover：智能封面</li><li>Tag：智能标签</li><li>FrameTag：智能按帧标签</li><li>Highlight：智能精彩集锦</li><li>DeLogo：智能擦除</li><li>Description：大模型摘要</li><li>Dubbing：智能译制</li><li>VideoRemake: 视频去重</li><li>VideoComprehension: 视频（音频）理解</li><li>Cutout：视频抠图</li><li>Reel：智能成片</li>
   */
  Type?: string
  /**
   * <p>视频内容分析智能分类任务的查询结果，当任务类型为 Classification 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClassificationTask?: AiAnalysisTaskClassificationResult
  /**
   * <p>视频内容分析智能封面任务的查询结果，当任务类型为 Cover 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverTask?: AiAnalysisTaskCoverResult
  /**
   * <p>视频内容分析智能标签任务的查询结果，当任务类型为 Tag 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagTask?: AiAnalysisTaskTagResult
  /**
   * <p>视频内容分析智能按帧标签任务的查询结果，当任务类型为 FrameTag 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameTagTask?: AiAnalysisTaskFrameTagResult
  /**
   * <p>视频内容分析集锦任务的查询结果，当任务类型为 Highlight时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HighlightTask?: AiAnalysisTaskHighlightResult
  /**
   * <p>视频内容分析智能擦除任务的查询结果，当任务类型为 DeLogo 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeLogoTask?: AiAnalysisTaskDelLogoResult
  /**
   * <p>视频内容分析拆条任务的查询结果，当任务类型为 SegmentRecognition 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentTask?: AiAnalysisTaskSegmentResult
  /**
   * <p>视频内容分析片头片尾任务的查询结果，当任务类型为 HeadTailRecognition 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeadTailTask?: AiAnalysisTaskHeadTailResult
  /**
   * <p>视频内容分析摘要任务的查询结果，当任务类型为 Description 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescriptionTask?: AiAnalysisTaskDescriptionResult
  /**
   * <p>视频内容分析横转竖任务的查询结果，当任务类型为 HorizontalToVertical 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HorizontalToVerticalTask?: AiAnalysisTaskHorizontalToVerticalResult
  /**
   * <p>视频内容分析译制任务的查询结果，当任务类型为 Dubbing 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DubbingTask?: AiAnalysisTaskDubbingResult
  /**
   * <p>视频内容分析去重任务的查询结果，当任务类型为 VideoRemake 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoRemakeTask?: AiAnalysisTaskVideoRemakeResult
  /**
   * <p>视频（音频）理解任务的查询结果，当任务类型为 VideoComprehension 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoComprehensionTask?: AiAnalysisTaskVideoComprehensionResult
  /**
   * <p>视频内容分析智能抠图任务的查询结果，当任务类型为Cutout时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CutoutTask?: AiAnalysisTaskCutoutResult
  /**
   * <p>视频内容分析AI解说二创任务的查询结果，当任务类型为Reel时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReelTask?: AiAnalysisTaskReelResult
  /**
   * <p>智能分析通用任务的查询结果，当任务类型为Generic时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GenericTask?: AiAnalysisTaskGenericResult
}

/**
 * 字幕压制模块文字阴影配置
 */
export interface SubtitleShadowConfig {
  /**
   * <p>文字阴影配置开关，0关闭，1开启，默认0</p>
   */
  SubtitleShadowConfigSwitch?: number
  /**
   * <p>阴影宽度，默认单位像素，底层默认值为0，无阴影</p>
   */
  ShadowWidth?: number
  /**
   * <p>阴影宽度单位， 0 像素，1百分比，默认为0，像素</p>
   */
  ShadowWidthUnit?: number
  /**
   * <p>阴影颜色。6位16进制RGB。不填默认黑色（有设置阴影的情况下）</p>
   */
  ShadowColor?: string
  /**
   * <p>阴影透明度。(0，1] 正浮点数。不填默认1，完全不透明（有设置阴影的情况下）</p>
   */
  ShadowAlpha?: number
}

/**
 * DeleteVoice返回参数结构体
 */
export interface DeleteVoiceResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体处理任务中的数字水印参数类型
 */
export interface BlindWatermarkInput {
  /**
   * 数字水印模板ID
   */
  Definition: number
}

/**
 * DescribeBlindWatermarkTemplates返回参数结构体
 */
export interface DescribeBlindWatermarkTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 数字水印模板详情列表。
   */
  BlindWatermarkTemplateSet?: Array<BlindWatermarkTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片水印模板输入参数
 */
export interface ImageWatermarkInputForUpdate {
  /**
   * 水印图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。支持 jpeg、png 图片格式。
   */
  ImageContent?: string
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。取值范围为[8, 4096]。</li>
   */
  Width?: string
  /**
   * 水印的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素。取值范围为0或[8, 4096]。</li>

   */
  Height?: string
  /**
   * 水印重复类型。使用场景：水印为动态图像。取值范围：
<li>once：动态水印播放完后，不再出现；</li>
<li>repeat_last_frame：水印播放完后，停留在最后一帧；</li>
<li>repeat：水印循环播放，直到视频结束。</li>
   */
  RepeatType?: string
}

/**
 * TextToSpeechAsync返回参数结构体
 */
export interface TextToSpeechAsyncResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>任务ID，使用该ID查询结果</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量任务子任务结果
 */
export interface BatchSubTaskResult {
  /**
   * 批量任务输入信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputInfos?: Array<MediaInputInfo>
  /**
   * 原始视频的元信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Metadatas?: Array<MediaMetaData>
  /**
   * 智能字幕任务的执行结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartSubtitlesTaskResult?: BatchSmartSubtitlesResult
}

/**
 * 智能分析通用任务输入类型
 */
export interface AiAnalysisTaskGenericInput {
  /**
   * <p>智能分析模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 内容审核涉黄/涉敏嫌疑片段
 */
export interface MediaContentReviewSegmentItem {
  /**
   * 嫌疑片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 嫌疑片段结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 嫌疑片段涉黄分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴黄结果标签。
   */
  Label?: string
  /**
   * 嫌疑片段鉴黄结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
 PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * Aigc结果文件上传COS时，需传入的信息。需创建并授权MPS_QcsRole角色。
 */
export interface AigcStoreCosParam {
  /**
   * 存储至 COS 的 bucket 桶名称（含 appid 后缀）。需要转存至客户 COS 时必填。示例值：bucket-1250000000。
   */
  CosBucketName?: string
  /**
   * 存储至 COS 的 bucket 区域，需与 bucket 所属区域一致。需要转存至客户 COS 时必填。示例值：ap-guangzhou。
   */
  CosBucketRegion?: string
  /**
   * 存储至 COS 的 bucket 路径前缀，可选。为空时按任务 ID 命名；以 / 结尾时作为目录前缀；否则作为文件名前缀。示例值：my_file。
   */
  CosBucketPath?: string
}

/**
 * DescribeAigcTaskStatus请求参数结构体
 */
export interface DescribeAigcTaskStatusRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * DescribeDesignTask返回参数结构体
 */
export interface DescribeDesignTaskResponse {
  /**
   * <p>错误码，成功时返回0，处理中返回100</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>success： 成功</li><li>fail： 失败</li><li>processing： 处理中</li></ul>
   */
  Status?: string
  /**
   * <p>音色id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VoiceId?: string
  /**
   * <p>试听音频Url</p>
   */
  AudioUrl?: string
  /**
   * <p>扩展信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateProject请求参数结构体
 */
export interface CreateProjectRequest {
  /**
   * <p>项目名称</p>
   */
  ProjectName: string
  /**
   * <p>项目术语表</p>
   */
  TermBase?: Array<TermBase>
  /**
   * <p>项目描述</p>
   */
  Description?: string
  /**
   * <p>角色列表</p>
   */
  Speakers?: Array<Speakers>
}

/**
 * 流的视频数据。
 */
export interface FlowVideo {
  /**
   * 帧率。
   */
  Fps: number
  /**
   * 码率，单位是bps。
   */
  Rate: number
  /**
   * 音频Pid。
   */
  Pid: number
}

/**
 * 文本关键词识别结果。
 */
export interface AiRecognitionTaskOcrWordsResultItem {
  /**
   * 文本关键词。
   */
  Word?: string
  /**
   * 文本关键出现的片段列表。
   */
  SegmentSet?: Array<AiRecognitionTaskOcrWordsSegmentItem>
}

/**
 * 视频输入配置。
 */
export interface ModelChatInputVideo {
  /**
   * <p>媒体文件输入</p>
   */
  InputInfo: ModelChatMediaInputInfo
}

/**
 * AI解说二创结果类型
 */
export interface AiAnalysisTaskReelResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * AI解说二创任务输入。
   */
  Input?: AiAnalysisTaskReelInput
  /**
   * AI解说二创任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskReelOutput
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 媒体处理类错误码 列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCodeExt?: string
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
  /**
   * 任务开始执行的时间，采用 ISO 日期格式。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 ISO 日期格式。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
}

/**
 * ProcessImage请求参数结构体
 */
export interface ProcessImageRequest {
  /**
   * <p>图片处理的文件输入信息。</p>
   */
  InputInfo?: MediaInputInfo
  /**
   * <p>图片处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>图片处理生成的文件输出的路径。如果不填表示与 InputInfo 中文件所在的目录一致。如果是目录，如<code>/image/201907/</code>，表示继承原文件名输出到该目录。</p>
   */
  OutputDir?: string
  /**
   * <p>输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：{inputName}.{format}。
   */
  OutputPath?: string
  /**
   * <p>图片处理模板唯一标识。<br>图片模板功能内测中，如需使用请提交工单申请。</p>
   */
  Definition?: number
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
  /**
   * <p>图片处理参数。</p>
   */
  ImageTask?: ImageTaskInput
  /**
   * <p>图片处理编排场景 ID。</p><ul><li>30000：文字水印擦除</li><li>30010：图片扩展</li><li>30100：换装场景</li><li>30030：印花提取</li><li>30040：图片修复</li></ul>
   */
  ScheduleId?: number
  /**
   * <p>图片处理附加参数。</p>
   */
  AddOnParameter?: AddOnParameter
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p><ul><li>当前仅支持 URL 形式回调。</li></ul>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>图片处理拓展参数。</p>
   */
  StdExtInfo?: string
}

/**
 * DeleteSampleSnapshotTemplate返回参数结构体
 */
export interface DeleteSampleSnapshotTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能标签任务输入类型
 */
export interface AiAnalysisTaskTagInput {
  /**
   * <p>视频智能标签模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 智能描述结果类型
 */
export interface AiAnalysisTaskDescriptionResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能描述任务输入。
   */
  Input?: AiAnalysisTaskDescriptionInput
  /**
   * 智能描述任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskDescriptionOutput
}

/**
 * DeleteSmartSubtitleTemplate返回参数结构体
 */
export interface DeleteSmartSubtitleTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResetWorkflow请求参数结构体
 */
export interface ResetWorkflowRequest {
  /**
   * <p>工作流 ID。</p>
   */
  WorkflowId: number
  /**
   * <p>工作流名称，最多128字符。同一个用户该名称唯一。</p>
   */
  WorkflowName: string
  /**
   * <p>工作流绑定的触发规则，当上传视频命中该规则到该对象时即触发工作流。</p>
   */
  Trigger: WorkflowTrigger
  /**
   * <p>视频处理的文件输出配置。不填则继承 Trigger 中的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>视频处理生成的文件输出的目标目录，必须以 / 开头和结尾，如<code>/movie/201907/</code>。<br>如果不填，表示与触发文件所在的目录一致，即<code>{inputDir}</code>。</p>
   */
  OutputDir?: string
  /**
   * <p>视频处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>视频内容审核类型任务参数。</p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>视频内容识别类型任务参数。</p>
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>工作流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TaskPriority?: number
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
}

/**
 * 提取视频数字水印任务信息
 */
export interface ExtractBlindWatermarkTask {
  /**
   * 媒体处理任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>WAITING：等待中；</li>
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，0 表示成功，其他值表示失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 媒体处理的目标文件信息。
   */
  InputInfo?: MediaInputInfo
  /**
   * 数字水印类型，可选值：<li>blind-basic：基础版权数字水印；</li> <li>blind-ab：ab版权数字水印；</li>
   */
  Type?: string
  /**
   * 标记是否检测到水印，如果该参数为true， Result字段将返回水印提取结果，如果该参数为false，Result字段不会返回。
   */
  IsDetected?: boolean
  /**
   * 提取出的数字水印内容，当没有检测到水印时该字段不会返回。
   */
  Result?: string
  /**
   * 提取数字水印配置。
   */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig
}

/**
 * DeleteSubtitleEmbedTemplate请求参数结构体
 */
export interface DeleteSubtitleEmbedTemplateRequest {
  /**
   * <p>字幕压制模板唯一标识。</p>
   */
  Definition: number
}

/**
 * 物体识别任务输入类型。
 */
export interface AiRecognitionTaskObjectResultInput {
  /**
   * 物体识别模板 ID。
   */
  Definition?: number
}

/**
 * program播放配置请求。
 */
export interface PlaybackInfoReq {
  /**
   * program启动方式，直播只支持Absolute，点播还支持Relative。PlaybackMode类型为Linear的VOD支持Absolute和Relative。PlaybackMode类型为Loop的VOD只支持Relative
   */
  TransitionType?: string
  /**
   * unix时间戳，absolute场景下program的开始执行时间。最多大于当前90天（7776000）。
   */
  StartTime?: number
  /**
   * program持续时间，单位毫秒，直播有效。支持600000-86400000。默认600000。
   */
  Duration?: number
  /**
   * 和所选program的插入顺序关系，分After和Before。
   */
  RelativePosition?: string
  /**
   * 所选的插入参考program id。
   */
  RelativeProgramId?: string
  /**
   * 垫片配置。
   */
  ClipRangeConf?: ClipRangeInfo
}

/**
 * 文件输入配置。
 */
export interface ModelChatInputFile {
  /**
   * <p>媒体文件输入</p>
   */
  InputInfo: ModelChatMediaInputInfo
  /**
   * <p>文件名</p>
   */
  Filename?: string
}

/**
 * 套图图片信息
 */
export interface RecipeItem {
  /**
   * <p>子图类型</p><p>枚举值：</p><ul><li>hero： 商品主图</li><li>detail： 商品细节图</li><li>selling： 核心卖点图</li><li>atmosphere： 场景氛围图</li><li>angles： 多角度图</li><li>scene： 使用场景图</li></ul>
   */
  Theme?: string
  /**
   * <p>对应子图数量。</p><p>取值范围：[1, 4]</p><p>单位：张</p><p>单种子图最多4张，子图总数必须在4-12张范围内。</p>
   */
  Num?: number
}

/**
 * 智能擦除模板隐私保护配置
 */
export interface UpdateSmartErasePrivacyConfig {
  /**
   * 隐私保护擦除方式。
- blur 模糊
- mosaic 马赛克
   */
  PrivacyModel?: string
  /**
   * 隐私保护目标，（在API Explorer上使用时无需传入数组，添加相应项并填入对应值即可）。
- face 人脸
- plate 车牌
   */
  PrivacyTargets?: Array<string>
}

/**
 * 内容审核涉敏任务结果类型
 */
export interface AiReviewTaskTerrorismResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核涉敏任务输入。
   */
  Input?: AiReviewTerrorismTaskInput
  /**
   * 内容审核涉敏任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewTerrorismTaskOutput
}

/**
 * 查询输出的配置信息。
 */
export interface DescribeOutput {
  /**
   * <p>输出Id。</p>
   */
  OutputId?: string
  /**
   * <p>输出名称。</p>
   */
  OutputName?: string
  /**
   * <p>输出类型。</p>
   */
  OutputType?: string
  /**
   * <p>输出模块类型，包括Pinpoint（单点输出，最多支持四路并发输出）；MultiMesh（多路输出，支持大于四路的并发输出，目前可以达到200路）。默认类型为 Pinpoint 输出。对于单个 Flow 一个区域最多只能有一个 MultiMesh 输出。</p>
   */
  OutputKind?: string
  /**
   * <p>输出描述。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>输出协议。</p>
   */
  Protocol?: string
  /**
   * <p>输出的出口地址信息列表。</p>
   */
  OutputAddressList?: Array<OutputAddress>
  /**
   * <p>输出的地区。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputRegion?: string
  /**
   * <p>输出的SRT配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SRTSettings?: DescribeOutputSRTSettings
  /**
   * <p>输出的RTP配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTPSettings?: DescribeOutputRTPSettings
  /**
   * <p>输出的RTMP配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTMPSettings?: DescribeOutputRTMPSettings
  /**
   * <p>输出的RTMP拉流配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTMPPullSettings?: DescribeOutputRTMPPullSettings
  /**
   * <p>CIDR白名单列表。<br>当Protocol为RTMP_PULL有效，为空代表不限制客户端IP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowIpList?: Array<string>
  /**
   * <p>输出的RTSP拉流配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTSPPullSettings?: DescribeOutputRTSPPullSettings
  /**
   * <p>输出的HLS拉流配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HLSPullSettings?: DescribeOutputHLSPullSettings
  /**
   * <p>最大拉流并发数，最大为4，默认4。</p>
   */
  MaxConcurrent?: number
  /**
   * <p>绑定的安全组 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>可用区，output目前最多只支持一个。</p>
   */
  Zones?: Array<string>
  /**
   * <p>输出的RIST配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RISTSettings?: DescribeOutputRISTSettings
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道</p>
   * @deprecated
   */
  PidSelector?: PidSelector
  /**
   * <p>输出模块配置，相关的URL，包括提供的拉流地址，或者配置的输出到第三方的转推地址</p>
   */
  StreamUrls?: Array<StreamUrlDetail>
  /**
   * <p>对于含有多个音/视频轨的流，可以指定需要使用的轨道</p>
   */
  StreamSelector?: StreamSelector
  /**
   * <p>启用或者禁用输出</p><p>枚举值：</p><ul><li>DISABLED： 禁用</li><li>ENABLED： 启用</li></ul>
   */
  State?: string
}

/**
 * 直播 AI 内容审核声音鉴黄结果
 */
export interface LiveStreamAiReviewVoicePornResult {
  /**
   * 嫌疑片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 嫌疑片段结束的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 嫌疑片段涉黄分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴黄结果建议，取值范围：
<li>pass</li>
<li>review</li>
<li>block</li>
   */
  Suggestion?: string
  /**
   * 视频鉴黄结果标签，取值范围：
<li>sexual_moan：呻吟。</li>
   */
  Label?: string
}

/**
 * 视频转绘的输入源
 */
export interface VideoRedrawInput {
  /**
   * <p>输入待转绘的视频URL</p>
   */
  Url: string
}

/**
 * DeleteSmartEraseTemplate请求参数结构体
 */
export interface DeleteSmartEraseTemplateRequest {
  /**
   * 智能擦除模板唯一标识。
   */
  Definition: number
}

/**
 * 内容审核涉敏嫌疑片段
 */
export interface MediaContentReviewPoliticalSegmentItem {
  /**
   * 嫌疑片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 嫌疑片段结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 嫌疑片段涉敏分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段涉敏结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 涉敏人物、违规图标名字。
   */
  Name?: string
  /**
   * 嫌疑片段涉敏结果标签。内容审核模板[画面涉敏任务控制参数](https://cloud.tencent.com/document/api/862/37615#PoliticalImgReviewTemplateInfo)里 LabelSet 参数与此参数取值范围的对应关系：
violation_photo：
<li>violation_photo：违规图标。</li>
politician：
<li>nation_politician：国家领导人；</li>
<li>province_politician: 省部级领导人；</li>
<li>bureau_politician：厅局级领导人；</li>
<li>county_politician：县处级领导人；</li>
<li>rural_politician：乡科级领导人；</li>
<li>sensitive_politician：涉敏人物；</li>
<li>foreign_politician：国外领导人。</li>
entertainment：
<li>sensitive_entertainment：敏感娱乐人物。</li>
sport：
<li>sensitive_sport：敏感体育人物。</li>
entrepreneur：
<li>sensitive_entrepreneur：敏感商业人物。</li>
scholar：
<li>sensitive_scholar：敏感教育学者。</li>
celebrity：
<li>sensitive_celebrity：敏感知名人物；</li>
<li>historical_celebrity：历史知名人物。</li>
military：
<li>sensitive_military：敏感军事人物。</li>
   */
  Label?: string
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
 PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 涉敏人物、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * DeletePersonSample返回参数结构体
 */
export interface DeletePersonSampleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartStreamLinkFlow请求参数结构体
 */
export interface StartStreamLinkFlowRequest {
  /**
   * 流Id。
   */
  FlowId: string
}

/**
 * CreateSnapshotByTimeOffsetTemplate返回参数结构体
 */
export interface CreateSnapshotByTimeOffsetTemplateResponse {
  /**
   * 时间点截图模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 条件判断输出
 */
export interface ExecRuleTaskData {
  /**
   * 质检条件判断需要执行的节点索引。
   */
  RearDriveIndex?: Array<number | bigint>
}

/**
 * ModifyStreamLinkOutputInfo返回参数结构体
 */
export interface ModifyStreamLinkOutputInfoResponse {
  /**
   * 修改后的Output配置。
   */
  Info?: DescribeOutput
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyContentReviewTemplate请求参数结构体
 */
export interface ModifyContentReviewTemplateRequest {
  /**
   * 内容审核模板唯一标识。
   */
  Definition: number
  /**
   * 内容审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 内容审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 令人反感的信息的控制参数。
   */
  PornConfigure?: PornConfigureInfoForUpdate
  /**
   * 令人不安全的信息的控制参数。
   */
  TerrorismConfigure?: TerrorismConfigureInfoForUpdate
  /**
   * 令人不适宜的控制参数。
   */
  PoliticalConfigure?: PoliticalConfigureInfoForUpdate
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
注意：此参数尚未支持。
   */
  ProhibitedConfigure?: ProhibitedConfigureInfoForUpdate
  /**
   * 用户自定义内容审核控制参数。
   */
  UserDefineConfigure?: UserDefineConfigureInfoForUpdate
}

/**
 * 直播流 AI 识别结果
 */
export interface LiveStreamAiRecognitionResultItem {
  /**
   * 结果的类型，取值范围：
<li>FaceRecognition：人脸识别，</li>
<li>AsrWordsRecognition：语音关键词识别，</li>
<li>OcrWordsRecognition：文本关键词识别，</li>
<li>AsrFullTextRecognition：语音全文识别，</li>
<li>OcrFullTextRecognition：文本全文识别。</li>
<li>TransTextRecognition：语音翻译。</li>
<li>ObjectRecognition：目标检测。</li>
<li>TagRecognition：精彩打点。</li>
   */
  Type?: string
  /**
   * 人脸识别结果，当 Type 为
FaceRecognition 时有效。
   */
  FaceRecognitionResultSet?: Array<LiveStreamFaceRecognitionResult>
  /**
   * 语音关键词识别结果，当 Type 为
AsrWordsRecognition 时有效。
   */
  AsrWordsRecognitionResultSet?: Array<LiveStreamAsrWordsRecognitionResult>
  /**
   * 文本关键词识别结果，当 Type 为
OcrWordsRecognition 时有效。
   */
  OcrWordsRecognitionResultSet?: Array<LiveStreamOcrWordsRecognitionResult>
  /**
   * 语音全文识别结果，当 Type 为
AsrFullTextRecognition 时有效。
   */
  AsrFullTextRecognitionResultSet?: Array<LiveStreamAsrFullTextRecognitionResult>
  /**
   * 文本全文识别结果，当 Type 为
OcrFullTextRecognition 时有效。
   */
  OcrFullTextRecognitionResultSet?: Array<LiveStreamOcrFullTextRecognitionResult>
  /**
   * 翻译结果，当Type 为 TransTextRecognition 时有效。
   */
  TransTextRecognitionResultSet?: Array<LiveStreamTransTextRecognitionResult>
  /**
   * 目标检测结果，当Type为 ObjectRecognition 时有效。
   */
  ObjectRecognitionResultSet?: Array<LiveStreamObjectRecognitionResult>
  /**
   * 打点结果，当Type 为 TagRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TagRecognitionResultSet?: Array<LiveStreamTagRecognitionResult>
}

/**
 * StopStreamLinkFlow返回参数结构体
 */
export interface StopStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询输出的SRT配置信息。
 */
export interface DescribeOutputSRTSettings {
  /**
   * <p>转推的目标的地址信息列表，SRT模式为CALLER时使用。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Destinations?: Array<SRTAddressDestination>
  /**
   * <p>流Id。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamId?: string
  /**
   * <p>延迟。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Latency?: number
  /**
   * <p>接收延迟。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecvLatency?: number
  /**
   * <p>对端延迟。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerLatency?: number
  /**
   * <p>对端空闲超时时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeerIdleTimeout?: number
  /**
   * <p>加密密钥。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Passphrase?: string
  /**
   * <p>加密密钥长度。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PbKeyLen?: number
  /**
   * <p>SRT模式。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * <p>服务器监听地址，SRT模式为LISTENER时使用。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceAddresses?: Array<OutputSRTSourceAddressResp>
  /**
   * <p>FEC 配置</p>
   */
  FEC?: SRTFECFullOptions
}

/**
 * 图片处理图层融合功能画布参数
 */
export interface ImageComposeCanvas {
  /**
   * <p>画布宽度，取值范围 [1, 10240]，需与 Height 同时设置。</p>
   */
  Width?: number
  /**
   * <p>画布高度，取值范围 [1, 10240]，需与 Width 同时设置。</p>
   */
  Height?: number
  /**
   * <p>画布底色，统一为 8 位十六进制 #RRGGBBAA（含 alpha），原样作为画布底色。缺省 #00000000（全透明）。示例：#FFFFFFFF 不透明白、#FFFFFF80 半透明白。</p><p>输出格式不支持透明通道时（如 JPEG），透明区域按该底色的 RGB 塌陷；缺省值会得到黑底，需要白底请显式传    #FFFFFFFF。</p>
   */
  Background?: string
}

/**
 * 智能封面结果信息
 */
export interface AiAnalysisTaskCoverOutput {
  /**
   * 智能封面列表。
   */
  CoverSet: Array<MediaAiAnalysisCoverItem>
  /**
   * 智能封面的存储位置。
   */
  OutputStorage: TaskOutputStorage
}

/**
 * 智能内容审核任务类型
 */
export interface AiContentReviewTaskInput {
  /**
   * 视频内容审核模板 ID。
   */
  Definition: number
}

/**
 * 输入地址信息。
 */
export interface InputAddress {
  /**
   * <p>输入地址的IP。</p>
   */
  Ip: string
  /**
   * <p>输入地址的端口。</p>
   */
  Port: number
}

/**
 * DeleteSchedule请求参数结构体
 */
export interface DeleteScheduleRequest {
  /**
   * 编排唯一标识。
   */
  ScheduleId: number
}

/**
 * CreateAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface CreateAdaptiveDynamicStreamingTemplateResponse {
  /**
   * 自适应转码模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSampleSnapshotTemplate请求参数结构体
 */
export interface DeleteSampleSnapshotTemplateRequest {
  /**
   * 采样截图模板唯一标识。
   */
  Definition: number
}

/**
 * 文本涉敏任务控制参数
 */
export interface TerrorismOcrReviewTemplateInfoForUpdate {
  /**
   * 文本涉敏任务开关，可选值：
<li>ON：开启文本涉敏任务；</li>
<li>OFF：关闭文本涉敏任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeTranscodeTemplates返回参数结构体
 */
export interface DescribeTranscodeTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 转码模板详情列表。
   */
  TranscodeTemplateSet?: Array<TranscodeTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片处理编排输出配置。
 */
export interface ImageProcessOutputConfig {
  /**
   * 输出图片的宽高比。可以配合ImageWidth 和 ImageHeight 使用，规则如下：

1. 仅指定 AspectRatio 时，根据原图输入进行自适应调整。
2. 指定 AspectRatio 和 ImageWidth 时，ImageHeight  由两者计算得出，反亦是如此。
3. 当AspectRatio、ImageWidth、ImageHeight 同时指定的时候，优先使用ImageWidth、ImageHeight。

可取值：1:1、3:2、2:3、3:4、4:3、4:5、5:4、9:16、16:9、21:9

支持该参数 ScheduleId: 30010(扩图)
   */
  AspectRatio?: string
  /**
   * 图片输出高度，单位：像素。
   */
  ImageHeight?: number
  /**
   * 图片输出宽度，单位：像素。
   */
  ImageWidth?: number
  /**
   * 图片输出分辨率，取值：1K/2K/4K。
   */
  ImageSize?: string
  /**
   * 图片输出编码格式，可取值：PNG、JPG、WEBP、HEIF、AVIF。
   */
  Format?: string
  /**
   * 图片质量，对于某些输出格式可用，只有Format 有效的情况下生效，取值范围 0-100。
   */
  Quality?: number
}

/**
 * 直播实时翻译结果
 */
export interface LiveStreamTransTextRecognitionResult {
  /**
   * 识别文本。
   */
  Text?: string
  /**
   * 翻译片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 翻译片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 翻译片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 翻译文本。
   */
  Trans?: string
  /**
   * 翻译开始UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 翻译结束UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 稳态标记。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SteadyState?: boolean
  /**
   * websocket与trtc实时翻译的UserId
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
}

/**
 * 雪碧图模板详情
 */
export interface ImageSpriteTemplate {
  /**
   * 雪碧图模板唯一标识。
   */
  Definition?: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 雪碧图模板名称。
   */
  Name?: string
  /**
   * 雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 采样类型。
   */
  SampleType?: string
  /**
   * 采样间隔。
   */
  SampleInterval?: number
  /**
   * 雪碧图中小图的行数。
   */
  RowCount?: number
  /**
   * 雪碧图中小图的列数。
   */
  ColumnCount?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
默认值：black 。
   */
  FillType?: string
  /**
   * 模板描述信息。
   */
  Comment?: string
  /**
   * 图片格式。
   */
  Format?: string
}

/**
 * 文本全文识别片段。
 */
export interface AiRecognitionTaskOcrFullTextSegmentTextItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。</p>
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * <p>识别文本。</p>
   */
  Text?: string
}

/**
 * 盲水印配置
 */
export interface BlindWatermarkConfig {
  /**
   * 增加盲水印
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddBlindWatermark?: AddBlindWatermarkConfig
  /**
   * 提取盲水印
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractBlindWatermark?: ExtractBlindWatermarkConfig
  /**
   * 移除盲水印
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveBlindWatermark?: RemoveBlindWatermarkConfig
}

/**
 * 媒体处理任务中的马赛克参数类型
 */
export interface MosaicInput {
  /**
   * <p>原点位置，目前仅支持：</p><li>TopLeft：表示坐标原点位于视频图像左上角，马赛克原点为图片或文字的左上角。</li>默认值：TopLeft。
   */
  CoordinateOrigin?: string
  /**
   * <p>马赛克原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：</p><li>当字符串以 % 结尾，表示马赛克 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；</li><li>当字符串以 px 结尾，表示马赛克 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。</li>默认值：0px。
   */
  XPos?: string
  /**
   * <p>马赛克原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：</p><li>当字符串以 % 结尾，表示马赛克 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；</li><li>当字符串以 px 结尾，表示马赛克 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。</li>默认值：0px。
   */
  YPos?: string
  /**
   * <p>马赛克的宽度。支持 %、px 两种格式：</p><li>当字符串以 % 结尾，表示马赛克 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li><li>当字符串以 px 结尾，表示马赛克 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>默认值：10%。
   */
  Width?: string
  /**
   * <p>马赛克的高度。支持 %、px 两种格式：</p><li>当字符串以 % 结尾，表示马赛克 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li><li>当字符串以 px 结尾，表示马赛克 Height 单位为像素，如 100px 表示 Height 为 100 像素。</li>默认值：10%。
   */
  Height?: string
  /**
   * <p>马赛克的起始时间偏移，单位：秒。不填或填0，表示马赛克从画面出现时开始显现。</p><li>不填或填0，表示马赛克从画面开始就出现；</li><li>当数值大于0时（假设为 n），表示马赛克从画面开始的第 n 秒出现；</li><li>当数值小于0时（假设为 -n），表示马赛克从离画面结束 n 秒前开始出现。</li>
   */
  StartTimeOffset?: number
  /**
   * <p>马赛克的结束时间偏移，单位：秒。</p><li>不填或填0，表示马赛克持续到画面结束；</li><li>当数值大于0时（假设为 n），表示马赛克持续到第 n 秒时消失；</li><li>当数值小于0时（假设为 -n），表示马赛克持续到离画面结束 n 秒前消失。</li>
   */
  EndTimeOffset?: number
}

/**
 * DeleteAsrHotwords返回参数结构体
 */
export interface DeleteAsrHotwordsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAgentWhiteModelTask返回参数结构体
 */
export interface DescribeAgentWhiteModelTaskResponse {
  /**
   * <p>任务当前状态。 </p><p>枚举值：</p><ul><li>processing： 执行中</li><li>success： 成功</li><li>failed： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>当任务状态为 FAILED 时，返回失败信息。</p>
   */
  ErrorMessage?: string
  /**
   * <p>视频产物的 URL 地址</p>
   */
  VideoUrl?: string
  /**
   * <p>Blender 工程产物的 URL 地址。</p>
   */
  BlenderUrl?: string
  /**
   * <p>简报产物的 URL 地址。</p>
   */
  BriefUrl?: string
  /**
   * <p>用量汇总；未记账时为空。</p>
   */
  Usage?: WhiteModelUsage
  /**
   * <p>渲染时长。</p><p>单位：秒</p>
   */
  RenderDuration?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 质检结果项
 */
export interface QualityControlItem {
  /**
   * 置信度，取值范围是 0 到 100。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Confidence?: number
  /**
   * 出现的起始时间戳，秒。
   */
  StartTimeOffset?: number
  /**
   * 出现的结束时间戳，秒。
   */
  EndTimeOffset?: number
  /**
   * 区域坐标(px)，即左上角坐标、右下角坐标。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * 任务统计数据，包括任务数和用量。
 */
export interface TaskStatDataItem {
  /**
   * 数据所在时间区间的开始时间，使用 ISO 日期格式。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。
   */
  Time?: string
  /**
   * 任务数。
   */
  Count?: number
  /**
   * 任务用量。
   */
  Usage?: number
}

/**
 * FairPlay，WideVine，PlayReady 等Drm加密方式。
 */
export interface SpekeDrm {
  /**
   * <p>资源标记，该字段内容为用户自定义；<br>支持1-128个字符的数字、字母、下划线(<code>_</code>)、中划线(-)。<br>该字段对应Speke请求中的cid字段。<br>注：不同DRM厂商对该字段的限制有所区别（如：华曦达不支持该字段带<code>_</code>），具体规则请与DRM厂商进行确认。</p>
   */
  ResourceId: string
  /**
   * <p>DRM厂商访问地址，该字段内容从DRM厂商获取。</p><p>注: 不同DRM厂商对子流的数量限制不一样，如 PallyCon 限制不能超过5条子流，DRMtoday厂商最多仅支持9条子流加密</p>
   */
  KeyServerUrl: string
  /**
   * <p>加密初始化向量(十六进制32字节字符串)，该字段内容为用户自定义。</p>
   */
  Vector: string
  /**
   * <p>加密方式，可选值：<br>cbcs：PlayReady，Widevine，FairPlay，WideVine+FairPlay，Widevine+Playready，Playready+Fairplay，Widevine+Playready+Fairplay支持；<br>cenc：PlayReady，Widevine，Widevine+Playready支持；</p><p>若不填<br>FairPlay 默认cbcs;<br>PlayReady，Widevine 默认cenc;<br>WideVine+FairPlay，Playready+Fairplay，Widevine+Playready+Fairplay默认cbcs;<br>Widevine+Playready默认cenc;</p>
   */
  EncryptionMethod?: string
  /**
   * <p>子流加密规则，默认 preset0<br>preset0：全部子流使用同一个key加密；<br>preset1：每个子流使用不同的key加密；</p>
   */
  EncryptionPreset?: string
}

/**
 * DeleteStreamLinkFlow返回参数结构体
 */
export interface DeleteStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播识别 Asr 全文识别
 */
export interface LiveStreamAsrFullTextRecognitionResult {
  /**
   * 识别文本。
   */
  Text?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别开始UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * 识别结束UTC时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * 稳态标记。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SteadyState?: boolean
  /**
   * websocket与trtc识别结果的UserId
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
}

/**
 * Ocr 文字涉黄信息
 */
export interface AiReviewPornOcrTaskOutput {
  /**
   * Ocr 文字涉黄评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字涉黄结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉黄嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
}

/**
 * CreateAsrHotwords请求参数结构体
 */
export interface CreateAsrHotwordsRequest {
  /**
   * <p>0 临时热词 1 文件热词</p>
   */
  Type: number
  /**
   * <p>热词库名称</p>
   */
  Name: string
  /**
   * <p>热词库文本，Type为 0 必选</p>
   */
  Content?: string
  /**
   * <p>热词库文件的 base64 的内容（可携带 data URI），Type 为 1 必选</p>
   */
  FileContent?: string
  /**
   * <p>上传的文件名</p>
   */
  FileName?: string
}

/**
 * 智能精彩片段任务输入类型
 */
export interface AiAnalysisTaskHighlightInput {
  /**
   * <p>视频智能精彩片段模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 修改 AIGC 文档生视频任务状态输入
 */
export interface ModifyDocToVideoTaskStatusInput {
  /**
   * <p>修改动作类型。</p><p>枚举值：</p><ul><li>confirm： 确认已完成阶段并推进下一阶段</li><li>regenerate： 重新生成指定阶段</li></ul>
   */
  Action: string
  /**
   * <p>修改目标阶段。</p><p>枚举值：</p><ul><li>STAGE_1：<br>Action=confirm 时：确认大纲、继续生成后续配音、动画效果、字幕；<br>Action=regenerate 时：重新生成大纲。</li></ul><ul><li>STAGE_2：<br>Action=confirm 时：确认生成的配音、动画效果、字幕，生成最终成片；<br>Action=regenerate 时：重新生成配音、动画效果、字幕。</li></ul>
   */
  Stage: string
  /**
   * <p>需要进行修改的目标任务 ID。</p>
   */
  SourceTaskId: string
  /**
   * <p>重新生成参数。</p><p>仅 Action=regenerate 时必填。</p>
   */
  Regenerate?: DocToVideoRegenerateInput
}

/**
 * 语音违禁任务控制参数
 */
export interface ProhibitedAsrReviewTemplateInfo {
  /**
   * 语音违禁任务开关，可选值：
<li>ON：开启语音违禁任务；</li>
<li>OFF：关闭语音违禁任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * WithdrawsWatermark返回参数结构体
 */
export interface WithdrawsWatermarkResponse {
  /**
   * 任务 ID，可以通过该 ID 查询任务状态和结果。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能拆条片段。
 */
export interface SegmentRecognitionItem {
  /**
   * 置信度。
   */
  Confidence?: number
  /**
   * 片段起始时间偏移。
   */
  StartTimeOffset?: number
  /**
   * 片段结束时间偏移。
   */
  EndTimeOffset?: number
  /**
   * 拆条片段URL。
   */
  SegmentUrl?: string
  /**
   * 拆条片段封面。
   */
  CovImgUrl?: string
  /**
   * 分段标题。
   */
  Title?: string
  /**
   * 分段概要。
   */
  Summary?: string
  /**
   * 分段关键词。
   */
  Keywords?: Array<string>
  /**
   * 直播切片对应直播起始时间点，采用 ISO 日期格式。
   */
  BeginTime?: string
  /**
   * 直播切片对应直播结束时间点，采用 ISO 日期格式。
   */
  EndTime?: string
  /**
   * 直播拆条用，音频url。
   */
  AudioUrl?: string
  /**
   * 直播拆条用，音频对应起始时间戳；
   */
  AudioBeginTime?: number
  /**
   * 直播拆条用，音频对应结束时间戳。
   */
  AudioEndTime?: number
  /**
   * 直播拆条用，人物位置参考信息用于横转竖。
   */
  PersonPositionUrl?: string
  /**
   * 指定人物ID。
   */
  PersonId?: string
}

/**
 * DescribeSubtitleEmbedTemplates返回参数结构体
 */
export interface DescribeSubtitleEmbedTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>字幕压制模板详情列表。</p>
   */
  SubtitleEmbedTemplateSet?: Array<SubtitleEmbedTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Asr 文字敏感任务输入参数类型
 */
export interface AiReviewPoliticalAsrTaskInput {
  /**
   * 模板 ID。
   */
  Definition: number
}

/**
 * DescribeStreamPackageSSAIChannel返回参数结构体
 */
export interface DescribeStreamPackageSSAIChannelResponse {
  /**
   * 广告插入配置信息。
   */
  Info?: SSAIChannelInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ActivateStreamPackage请求参数结构体
 */
export type ActivateStreamPackageRequest = null

/**
 * 动作识别参数配置
 */
export interface ActionConfigInfo {
  /**
   * 动作识别任务开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * 视频（音频）理解任务输入
 */
export interface AiAnalysisTaskVideoComprehensionInput {
  /**
   * <p>视频（音频）理解模板ID</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 延播平滑吐流配置。
 */
export interface ResilientStreamConf {
  /**
   * 是否开启延播平滑吐流，true开启，false不开启，默认不开启。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: boolean
  /**
   * 延播时间，单位秒，目前支持的范围为10~300秒。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BufferTime?: number
}

/**
 * DescribeSSAIActivateState返回参数结构体
 */
export interface DescribeSSAIActivateStateResponse {
  /**
   * SSAI开通状态，0表示正常开通，-1表示未开通
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能标签结果信息
 */
export interface MediaAiAnalysisTagItem {
  /**
   * 标签名称。
   */
  Tag?: string
  /**
   * 标签的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
  /**
   * 根据不同类型决定
   */
  SpecialInfo?: string
}

/**
 * 转码模板详情
 */
export interface TranscodeTemplate {
  /**
   * <p>转码模板唯一标识。</p>
   */
  Definition?: string
  /**
   * <p>封装格式，取值：mp4、flv、hls、mp3、flac、ogg。</p>
   */
  Container?: string
  /**
   * <p>转码模板名称。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息。</p>
   */
  Comment?: string
  /**
   * <p>模板类型，取值：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>是否去除视频数据，取值：</p><li>0：保留；</li><li>1：去除。</li>
   */
  RemoveVideo?: number
  /**
   * <p>是否去除音频数据，取值：</p><li>0：保留；</li><li>1：去除。</li>
   */
  RemoveAudio?: number
  /**
   * <p>视频流配置参数，仅当 RemoveVideo 为 0，该字段有效。</p>
   */
  VideoTemplate?: VideoTemplateInfo
  /**
   * <p>音频流配置参数，仅当 RemoveAudio 为 0，该字段有效 。</p>
   */
  AudioTemplate?: AudioTemplateInfo
  /**
   * <p>极速高清转码参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TEHDConfig?: TEHDConfig
  /**
   * <p>封装格式过滤条件，可选值：</p><li>Video：视频格式，可以同时包含视频流和音频流的封装格式；</li><li>PureAudio：纯音频格式，只能包含音频流的封装格式。</li>
   */
  ContainerType?: string
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>音视频增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: EnhanceConfig
  /**
   * <p>转码模板别名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AliasName?: string
}

/**
 * 语音翻译任务控制参数
 */
export interface TranslateConfigureInfo {
  /**
   * 语音翻译任务开关，可选值：
<li>ON：开启智能语音翻译任务；</li>
<li>OFF：关闭智能语音翻译任务。</li>
   */
  Switch: string
  /**
   * 视频源语言。
   */
  SourceLanguage?: string
  /**
   * 翻译目标语言。
   */
  DestinationLanguage?: string
  /**
   * 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleFormat?: string
}

/**
 * 线性组装Program聚合告警信息
 */
export interface ProgramAlertCounts {
  /**
   * <p>Program ID。</p>
   */
  ProgramId?: string
  /**
   * <p>Program名称。</p>
   */
  ProgramName?: string
  /**
   * <p>告警分类。</p>
   */
  Category?: string
  /**
   * <p>出现次数</p>
   */
  Count?: number
  /**
   * <p>更新时间。</p>
   */
  LastModifiedTime?: number
}

/**
 * DescribeStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelRequest {
  /**
   * 频道id。
   */
  Id: string
}

/**
 * DescribeCloneViralTask返回参数结构体
 */
export interface DescribeCloneViralTaskResponse {
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>WAIT： 等待中</li><li>RUN： 执行中</li><li>FAIL： 任务失败</li><li>DONE： 任务成功</li></ul>
   */
  Status?: string
  /**
   * <p>失败时返回错误信息</p>
   */
  Message?: string
  /**
   * <p>当任务状态为 DONE时，返回视频Url列表，视频存储24小时</p>
   */
  VideoUrls?: Array<string>
  /**
   * <p>任务请求体</p>
   */
  RequestBody?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 术语表
 */
export interface TermBase {
  /**
   * <p>术语原语言</p>
   */
  Src: string
  /**
   * <p>术语目标语言</p>
   */
  Dst: string
  /**
   * <p>术语源语言，支持：&quot;ab&quot;: &quot;阿布哈兹语&quot;,    &quot;ace&quot;: &quot;亚齐语&quot;,    &quot;ach&quot;: &quot;阿乔利语&quot;,    &quot;af&quot;: &quot;南非荷兰语&quot;,    &quot;ak&quot;: &quot;契维语（阿坎语）&quot;,    &quot;am&quot;: &quot;Amharic&quot;,    &quot;ar&quot;: &quot;阿拉伯语&quot;,    &quot;as&quot;: &quot;阿萨姆语&quot;,    &quot;ay&quot;: &quot;艾马拉语&quot;,    &quot;az&quot;: &quot;阿塞拜疆语&quot;,    &quot;ba&quot;: &quot;巴什基尔语&quot;,    &quot;ban&quot;: &quot;巴厘语&quot;,    &quot;bbc&quot;: &quot;巴塔克托巴语&quot;,    &quot;bem&quot;: &quot;Bemba&quot;,    &quot;bew&quot;: &quot;Betawi&quot;,    &quot;bg&quot;: &quot;保加利亚语&quot;,    &quot;bho&quot;: &quot;博杰普尔语&quot;,    &quot;bik&quot;: &quot;Bikol&quot;,    &quot;bm&quot;: &quot;班巴拉语&quot;,    &quot;bn&quot;: &quot;孟加拉语&quot;,    &quot;br&quot;: &quot;布列塔尼语&quot;,    &quot;bs&quot;: &quot;波斯尼亚语&quot;,    &quot;btx&quot;: &quot;巴塔克卡罗语&quot;,    &quot;bts&quot;: &quot;巴塔克西马隆贡语&quot;,    &quot;bua&quot;: &quot;布里亚特语&quot;,    &quot;ca&quot;: &quot;加泰罗尼亚语&quot;,    &quot;ceb&quot;: &quot;宿务语&quot;,    &quot;cgg&quot;: &quot;Kiga&quot;,    &quot;chm&quot;: &quot;草原马里语&quot;,    &quot;ckb&quot;: &quot;库尔德语（索拉尼语）&quot;,    &quot;cnh&quot;: &quot;哈卡钦语&quot;,    &quot;co&quot;: &quot;科西嘉语&quot;,    &quot;crh&quot;: &quot;克里米亚鞑靼语&quot;,    &quot;crs&quot;: &quot;塞舌尔克里奥尔语&quot;,    &quot;cs&quot;: &quot;捷克语&quot;,    &quot;cv&quot;: &quot;楚瓦什语&quot;,    &quot;cy&quot;: &quot;威尔士语&quot;,    &quot;da&quot;: &quot;丹麦语&quot;,    &quot;de&quot;: &quot;德语&quot;,    &quot;din&quot;: &quot;Dinka&quot;,    &quot;doi&quot;: &quot;多格来语&quot;,    &quot;dov&quot;: &quot;敦贝语&quot;,    &quot;dv&quot;: &quot;第维埃语&quot;,    &quot;dz&quot;: &quot;宗卡语&quot;,    &quot;ee&quot;: &quot;Ewe&quot;,    &quot;el&quot;: &quot;希腊语&quot;,    &quot;en&quot;: &quot;英语&quot;,    &quot;eo&quot;: &quot;世界语&quot;,    &quot;es&quot;: &quot;西班牙语&quot;,    &quot;et&quot;: &quot;爱沙尼亚语&quot;,    &quot;eu&quot;: &quot;巴斯克语&quot;,    &quot;fa&quot;: &quot;波斯语&quot;,    &quot;ff&quot;: &quot;富拉语&quot;,    &quot;fi&quot;: &quot;芬兰语&quot;,    &quot;fil&quot;: &quot;菲律宾语（塔加拉语）&quot;,    &quot;fj&quot;: &quot;斐济语&quot;,    &quot;fr&quot;: &quot;法语&quot;,    &quot;fr-CA&quot;: &quot;法语（加拿大）&quot;,    &quot;fr-FR&quot;: &quot;法语（法国）&quot;,    &quot;fy&quot;: &quot;弗里斯兰语&quot;,    &quot;ga&quot;: &quot;爱尔兰语&quot;,    &quot;gaa&quot;: &quot;加 (Ga) 语&quot;,    &quot;gd&quot;: &quot;苏格兰盖尔语&quot;,    &quot;gl&quot;: &quot;加利西亚语&quot;,    &quot;gn&quot;: &quot;瓜拉尼语&quot;,    &quot;gom&quot;: &quot;贡根语&quot;,    &quot;gu&quot;: &quot;古吉拉特语&quot;,    &quot;gv&quot;: &quot;马恩岛语&quot;,    &quot;ha&quot;: &quot;Hausa&quot;,    &quot;haw&quot;: &quot;夏威夷语&quot;,    &quot;he&quot;: &quot;希伯来语&quot;,    &quot;hi&quot;: &quot;印地语&quot;,    &quot;hil&quot;: &quot;希利盖农语&quot;,    &quot;hmn&quot;: &quot;苗语&quot;,    &quot;hr&quot;: &quot;克罗地亚语&quot;,    &quot;hrx&quot;: &quot;洪斯吕克语&quot;,    &quot;ht&quot;: &quot;海地克里奥尔语&quot;,    &quot;hu&quot;: &quot;匈牙利语&quot;,    &quot;hy&quot;: &quot;亚美尼亚语&quot;,    &quot;id&quot;: &quot;印度尼西亚语&quot;,    &quot;ig&quot;: &quot;Igbo&quot;,    &quot;ilo&quot;: &quot;伊洛果语&quot;,    &quot;is&quot;: &quot;冰岛语&quot;,    &quot;it&quot;: &quot;意大利语&quot;,    &quot;iw&quot;: &quot;希伯来语&quot;,    &quot;ja&quot;: &quot;日语&quot;,    &quot;jv&quot;: &quot;爪哇语&quot;,    &quot;jw&quot;: &quot;爪哇语&quot;,    &quot;ka&quot;: &quot;格鲁吉亚语&quot;,    &quot;kk&quot;: &quot;哈萨克语&quot;,    &quot;km&quot;: &quot;高棉语&quot;,    &quot;kn&quot;: &quot;卡纳达语&quot;,    &quot;ko&quot;: &quot;韩语&quot;,    &quot;kri&quot;: &quot;Krio&quot;,    &quot;ku&quot;: &quot;库尔德语（库尔曼吉语）&quot;,    &quot;ktu&quot;: &quot;吉土巴语&quot;,    &quot;ky&quot;: &quot;吉尔吉斯语&quot;,    &quot;la&quot;: &quot;拉丁语&quot;,    &quot;lb&quot;: &quot;卢森堡语&quot;,    &quot;lg&quot;: &quot;干达语（卢干达语）&quot;,    &quot;li&quot;: &quot;林堡语&quot;,    &quot;lij&quot;: &quot;利古里亚语&quot;,    &quot;lmo&quot;: &quot;伦巴第语&quot;,    &quot;ln&quot;: &quot;林加拉语&quot;,    &quot;lo&quot;: &quot;老挝语&quot;,    &quot;lt&quot;: &quot;立陶宛语&quot;,    &quot;ltg&quot;: &quot;拉特加莱语&quot;,    &quot;luo&quot;: &quot;Luo&quot;,    &quot;lus&quot;: &quot;米佐语&quot;,    &quot;lv&quot;: &quot;拉脱维亚语&quot;,    &quot;mai&quot;: &quot;迈蒂利语&quot;,    &quot;mak&quot;: &quot;马卡萨&quot;,    &quot;mg&quot;: &quot;马尔加什语&quot;,    &quot;mi&quot;: &quot;毛利语&quot;,    &quot;min&quot;: &quot;米南语&quot;,    &quot;mk&quot;: &quot;马其顿语&quot;,    &quot;ml&quot;: &quot;马拉雅拉姆语&quot;,    &quot;mn&quot;: &quot;蒙古语&quot;,    &quot;mr&quot;: &quot;马拉地语&quot;,    &quot;ms&quot;: &quot;马来语&quot;,    &quot;mt&quot;: &quot;马耳他语&quot;,    &quot;my&quot;: &quot;缅甸语&quot;,    &quot;ne&quot;: &quot;尼泊尔语&quot;,    &quot;new&quot;: &quot;尼泊尔语（尼瓦尔语）&quot;,    &quot;nl&quot;: &quot;荷兰语&quot;,    &quot;no&quot;: &quot;挪威语&quot;,    &quot;nr&quot;: &quot;恩德贝莱语（南部）&quot;,    &quot;nso&quot;: &quot;北索托语（塞佩蒂语）&quot;,    &quot;nus&quot;: &quot;努尔语&quot;,    &quot;ny&quot;: &quot;齐切瓦语（尼扬贾语）&quot;,    &quot;oc&quot;: &quot;奥克斯坦语&quot;,    &quot;om&quot;: &quot;Oromo&quot;,    &quot;or&quot;: &quot;奥里亚语（奥里亚）&quot;,    &quot;pa&quot;: &quot;旁遮普语&quot;,    &quot;pag&quot;: &quot;邦阿西楠语&quot;,    &quot;pam&quot;: &quot;邦板牙语&quot;,    &quot;pap&quot;: &quot;Papiamento&quot;,    &quot;pl&quot;: &quot;波兰语&quot;,    &quot;ps&quot;: &quot;Pashto&quot;,    &quot;pt&quot;: &quot;葡萄牙语&quot;,    &quot;pt-BR&quot;: &quot;葡萄牙语（巴西）&quot;,    &quot;pt-PT&quot;: &quot;葡萄牙语（葡萄牙）&quot;,    &quot;qu&quot;: &quot;克丘亚语&quot;,    &quot;ro&quot;: &quot;罗马尼亚语&quot;,    &quot;rom&quot;: &quot;罗姆语&quot;,    &quot;rn&quot;: &quot;Rundi&quot;,    &quot;ru&quot;: &quot;俄语&quot;,    &quot;rw&quot;: &quot;卢旺达语&quot;,    &quot;sa&quot;: &quot;梵语&quot;,    &quot;scn&quot;: &quot;西西里语&quot;,    &quot;sd&quot;: &quot;信德语&quot;,    &quot;sg&quot;: &quot;Sango&quot;,    &quot;shn&quot;: &quot;掸语&quot;,    &quot;si&quot;: &quot;僧伽罗语&quot;,    &quot;sk&quot;: &quot;斯洛伐克语&quot;,    &quot;sl&quot;: &quot;斯洛文尼亚语&quot;,    &quot;sm&quot;: &quot;萨摩亚语&quot;,    &quot;sn&quot;: &quot;修纳语&quot;,    &quot;so&quot;: &quot;索马里语&quot;,    &quot;sq&quot;: &quot;阿尔巴尼亚语&quot;,    &quot;sr&quot;: &quot;塞尔维亚语&quot;,    &quot;ss&quot;: &quot;斯瓦特语&quot;,    &quot;st&quot;: &quot;塞索托语&quot;,    &quot;su&quot;: &quot;巽他语&quot;,    &quot;sv&quot;: &quot;瑞典语&quot;,    &quot;sw&quot;: &quot;斯瓦希里语&quot;,    &quot;szl&quot;: &quot;西里西亚语&quot;,    &quot;ta&quot;: &quot;泰米尔语&quot;,    &quot;te&quot;: &quot;泰卢固语&quot;,    &quot;tet&quot;: &quot;德顿语&quot;,    &quot;tg&quot;: &quot;塔吉克语&quot;,    &quot;th&quot;: &quot;泰语&quot;,    &quot;ti&quot;: &quot;提格里尼亚语&quot;,    &quot;tk&quot;: &quot;土库曼语&quot;,    &quot;tl&quot;: &quot;菲律宾语（塔加拉语）&quot;,    &quot;tn&quot;: &quot;茨瓦纳语&quot;,    &quot;tr&quot;: &quot;土耳其语&quot;,    &quot;ts&quot;: &quot;聪加语&quot;,    &quot;tt&quot;: &quot;鞑靼语&quot;,    &quot;ug&quot;: &quot;维吾尔语&quot;,    &quot;uk&quot;: &quot;乌克兰语&quot;,    &quot;ur&quot;: &quot;乌尔都语&quot;,    &quot;uz&quot;: &quot;乌兹别克语&quot;,    &quot;vi&quot;: &quot;越南语&quot;,    &quot;xh&quot;: &quot;科萨语&quot;,    &quot;yi&quot;: &quot;意第绪语&quot;,    &quot;yo&quot;: &quot;约鲁巴语&quot;,    &quot;yua&quot;: &quot;尤卡坦玛雅语&quot;,    &quot;yue&quot;: &quot;粤语&quot;,    &quot;zh&quot;: &quot;简体中文&quot;,    &quot;zh-TW&quot;: &quot;中文（繁体）&quot;,    &quot;zu&quot;: &quot;祖鲁语&quot;</p>
   */
  SrcLanguage?: string
  /**
   * <p>术语目标语言，支持：&quot;ab&quot;: &quot;阿布哈兹语&quot;,    &quot;ace&quot;: &quot;亚齐语&quot;,    &quot;ach&quot;: &quot;阿乔利语&quot;,    &quot;af&quot;: &quot;南非荷兰语&quot;,    &quot;ak&quot;: &quot;契维语（阿坎语）&quot;,    &quot;am&quot;: &quot;Amharic&quot;,    &quot;ar&quot;: &quot;阿拉伯语&quot;,    &quot;as&quot;: &quot;阿萨姆语&quot;,    &quot;ay&quot;: &quot;艾马拉语&quot;,    &quot;az&quot;: &quot;阿塞拜疆语&quot;,    &quot;ba&quot;: &quot;巴什基尔语&quot;,    &quot;ban&quot;: &quot;巴厘语&quot;,    &quot;bbc&quot;: &quot;巴塔克托巴语&quot;,    &quot;bem&quot;: &quot;Bemba&quot;,    &quot;bew&quot;: &quot;Betawi&quot;,    &quot;bg&quot;: &quot;保加利亚语&quot;,    &quot;bho&quot;: &quot;博杰普尔语&quot;,    &quot;bik&quot;: &quot;Bikol&quot;,    &quot;bm&quot;: &quot;班巴拉语&quot;,    &quot;bn&quot;: &quot;孟加拉语&quot;,    &quot;br&quot;: &quot;布列塔尼语&quot;,    &quot;bs&quot;: &quot;波斯尼亚语&quot;,    &quot;btx&quot;: &quot;巴塔克卡罗语&quot;,    &quot;bts&quot;: &quot;巴塔克西马隆贡语&quot;,    &quot;bua&quot;: &quot;布里亚特语&quot;,    &quot;ca&quot;: &quot;加泰罗尼亚语&quot;,    &quot;ceb&quot;: &quot;宿务语&quot;,    &quot;cgg&quot;: &quot;Kiga&quot;,    &quot;chm&quot;: &quot;草原马里语&quot;,    &quot;ckb&quot;: &quot;库尔德语（索拉尼语）&quot;,    &quot;cnh&quot;: &quot;哈卡钦语&quot;,    &quot;co&quot;: &quot;科西嘉语&quot;,    &quot;crh&quot;: &quot;克里米亚鞑靼语&quot;,    &quot;crs&quot;: &quot;塞舌尔克里奥尔语&quot;,    &quot;cs&quot;: &quot;捷克语&quot;,    &quot;cv&quot;: &quot;楚瓦什语&quot;,    &quot;cy&quot;: &quot;威尔士语&quot;,    &quot;da&quot;: &quot;丹麦语&quot;,    &quot;de&quot;: &quot;德语&quot;,    &quot;din&quot;: &quot;Dinka&quot;,    &quot;doi&quot;: &quot;多格来语&quot;,    &quot;dov&quot;: &quot;敦贝语&quot;,    &quot;dv&quot;: &quot;第维埃语&quot;,    &quot;dz&quot;: &quot;宗卡语&quot;,    &quot;ee&quot;: &quot;Ewe&quot;,    &quot;el&quot;: &quot;希腊语&quot;,    &quot;en&quot;: &quot;英语&quot;,    &quot;eo&quot;: &quot;世界语&quot;,    &quot;es&quot;: &quot;西班牙语&quot;,    &quot;et&quot;: &quot;爱沙尼亚语&quot;,    &quot;eu&quot;: &quot;巴斯克语&quot;,    &quot;fa&quot;: &quot;波斯语&quot;,    &quot;ff&quot;: &quot;富拉语&quot;,    &quot;fi&quot;: &quot;芬兰语&quot;,    &quot;fil&quot;: &quot;菲律宾语（塔加拉语）&quot;,    &quot;fj&quot;: &quot;斐济语&quot;,    &quot;fr&quot;: &quot;法语&quot;,    &quot;fr-CA&quot;: &quot;法语（加拿大）&quot;,    &quot;fr-FR&quot;: &quot;法语（法国）&quot;,    &quot;fy&quot;: &quot;弗里斯兰语&quot;,    &quot;ga&quot;: &quot;爱尔兰语&quot;,    &quot;gaa&quot;: &quot;加 (Ga) 语&quot;,    &quot;gd&quot;: &quot;苏格兰盖尔语&quot;,    &quot;gl&quot;: &quot;加利西亚语&quot;,    &quot;gn&quot;: &quot;瓜拉尼语&quot;,    &quot;gom&quot;: &quot;贡根语&quot;,    &quot;gu&quot;: &quot;古吉拉特语&quot;,    &quot;gv&quot;: &quot;马恩岛语&quot;,    &quot;ha&quot;: &quot;Hausa&quot;,    &quot;haw&quot;: &quot;夏威夷语&quot;,    &quot;he&quot;: &quot;希伯来语&quot;,    &quot;hi&quot;: &quot;印地语&quot;,    &quot;hil&quot;: &quot;希利盖农语&quot;,    &quot;hmn&quot;: &quot;苗语&quot;,    &quot;hr&quot;: &quot;克罗地亚语&quot;,    &quot;hrx&quot;: &quot;洪斯吕克语&quot;,    &quot;ht&quot;: &quot;海地克里奥尔语&quot;,    &quot;hu&quot;: &quot;匈牙利语&quot;,    &quot;hy&quot;: &quot;亚美尼亚语&quot;,    &quot;id&quot;: &quot;印度尼西亚语&quot;,    &quot;ig&quot;: &quot;Igbo&quot;,    &quot;ilo&quot;: &quot;伊洛果语&quot;,    &quot;is&quot;: &quot;冰岛语&quot;,    &quot;it&quot;: &quot;意大利语&quot;,    &quot;iw&quot;: &quot;希伯来语&quot;,    &quot;ja&quot;: &quot;日语&quot;,    &quot;jv&quot;: &quot;爪哇语&quot;,    &quot;jw&quot;: &quot;爪哇语&quot;,    &quot;ka&quot;: &quot;格鲁吉亚语&quot;,    &quot;kk&quot;: &quot;哈萨克语&quot;,    &quot;km&quot;: &quot;高棉语&quot;,    &quot;kn&quot;: &quot;卡纳达语&quot;,    &quot;ko&quot;: &quot;韩语&quot;,    &quot;kri&quot;: &quot;Krio&quot;,    &quot;ku&quot;: &quot;库尔德语（库尔曼吉语）&quot;,    &quot;ktu&quot;: &quot;吉土巴语&quot;,    &quot;ky&quot;: &quot;吉尔吉斯语&quot;,    &quot;la&quot;: &quot;拉丁语&quot;,    &quot;lb&quot;: &quot;卢森堡语&quot;,    &quot;lg&quot;: &quot;干达语（卢干达语）&quot;,    &quot;li&quot;: &quot;林堡语&quot;,    &quot;lij&quot;: &quot;利古里亚语&quot;,    &quot;lmo&quot;: &quot;伦巴第语&quot;,    &quot;ln&quot;: &quot;林加拉语&quot;,    &quot;lo&quot;: &quot;老挝语&quot;,    &quot;lt&quot;: &quot;立陶宛语&quot;,    &quot;ltg&quot;: &quot;拉特加莱语&quot;,    &quot;luo&quot;: &quot;Luo&quot;,    &quot;lus&quot;: &quot;米佐语&quot;,    &quot;lv&quot;: &quot;拉脱维亚语&quot;,    &quot;mai&quot;: &quot;迈蒂利语&quot;,    &quot;mak&quot;: &quot;马卡萨&quot;,    &quot;mg&quot;: &quot;马尔加什语&quot;,    &quot;mi&quot;: &quot;毛利语&quot;,    &quot;min&quot;: &quot;米南语&quot;,    &quot;mk&quot;: &quot;马其顿语&quot;,    &quot;ml&quot;: &quot;马拉雅拉姆语&quot;,    &quot;mn&quot;: &quot;蒙古语&quot;,    &quot;mr&quot;: &quot;马拉地语&quot;,    &quot;ms&quot;: &quot;马来语&quot;,    &quot;mt&quot;: &quot;马耳他语&quot;,    &quot;my&quot;: &quot;缅甸语&quot;,    &quot;ne&quot;: &quot;尼泊尔语&quot;,    &quot;new&quot;: &quot;尼泊尔语（尼瓦尔语）&quot;,    &quot;nl&quot;: &quot;荷兰语&quot;,    &quot;no&quot;: &quot;挪威语&quot;,    &quot;nr&quot;: &quot;恩德贝莱语（南部）&quot;,    &quot;nso&quot;: &quot;北索托语（塞佩蒂语）&quot;,    &quot;nus&quot;: &quot;努尔语&quot;,    &quot;ny&quot;: &quot;齐切瓦语（尼扬贾语）&quot;,    &quot;oc&quot;: &quot;奥克斯坦语&quot;,    &quot;om&quot;: &quot;Oromo&quot;,    &quot;or&quot;: &quot;奥里亚语（奥里亚）&quot;,    &quot;pa&quot;: &quot;旁遮普语&quot;,    &quot;pag&quot;: &quot;邦阿西楠语&quot;,    &quot;pam&quot;: &quot;邦板牙语&quot;,    &quot;pap&quot;: &quot;Papiamento&quot;,    &quot;pl&quot;: &quot;波兰语&quot;,    &quot;ps&quot;: &quot;Pashto&quot;,    &quot;pt&quot;: &quot;葡萄牙语&quot;,    &quot;pt-BR&quot;: &quot;葡萄牙语（巴西）&quot;,    &quot;pt-PT&quot;: &quot;葡萄牙语（葡萄牙）&quot;,    &quot;qu&quot;: &quot;克丘亚语&quot;,    &quot;ro&quot;: &quot;罗马尼亚语&quot;,    &quot;rom&quot;: &quot;罗姆语&quot;,    &quot;rn&quot;: &quot;Rundi&quot;,    &quot;ru&quot;: &quot;俄语&quot;,    &quot;rw&quot;: &quot;卢旺达语&quot;,    &quot;sa&quot;: &quot;梵语&quot;,    &quot;scn&quot;: &quot;西西里语&quot;,    &quot;sd&quot;: &quot;信德语&quot;,    &quot;sg&quot;: &quot;Sango&quot;,    &quot;shn&quot;: &quot;掸语&quot;,    &quot;si&quot;: &quot;僧伽罗语&quot;,    &quot;sk&quot;: &quot;斯洛伐克语&quot;,    &quot;sl&quot;: &quot;斯洛文尼亚语&quot;,    &quot;sm&quot;: &quot;萨摩亚语&quot;,    &quot;sn&quot;: &quot;修纳语&quot;,    &quot;so&quot;: &quot;索马里语&quot;,    &quot;sq&quot;: &quot;阿尔巴尼亚语&quot;,    &quot;sr&quot;: &quot;塞尔维亚语&quot;,    &quot;ss&quot;: &quot;斯瓦特语&quot;,    &quot;st&quot;: &quot;塞索托语&quot;,    &quot;su&quot;: &quot;巽他语&quot;,    &quot;sv&quot;: &quot;瑞典语&quot;,    &quot;sw&quot;: &quot;斯瓦希里语&quot;,    &quot;szl&quot;: &quot;西里西亚语&quot;,    &quot;ta&quot;: &quot;泰米尔语&quot;,    &quot;te&quot;: &quot;泰卢固语&quot;,    &quot;tet&quot;: &quot;德顿语&quot;,    &quot;tg&quot;: &quot;塔吉克语&quot;,    &quot;th&quot;: &quot;泰语&quot;,    &quot;ti&quot;: &quot;提格里尼亚语&quot;,    &quot;tk&quot;: &quot;土库曼语&quot;,    &quot;tl&quot;: &quot;菲律宾语（塔加拉语）&quot;,    &quot;tn&quot;: &quot;茨瓦纳语&quot;,    &quot;tr&quot;: &quot;土耳其语&quot;,    &quot;ts&quot;: &quot;聪加语&quot;,    &quot;tt&quot;: &quot;鞑靼语&quot;,    &quot;ug&quot;: &quot;维吾尔语&quot;,    &quot;uk&quot;: &quot;乌克兰语&quot;,    &quot;ur&quot;: &quot;乌尔都语&quot;,    &quot;uz&quot;: &quot;乌兹别克语&quot;,    &quot;vi&quot;: &quot;越南语&quot;,    &quot;xh&quot;: &quot;科萨语&quot;,    &quot;yi&quot;: &quot;意第绪语&quot;,    &quot;yo&quot;: &quot;约鲁巴语&quot;,    &quot;yua&quot;: &quot;尤卡坦玛雅语&quot;,    &quot;yue&quot;: &quot;粤语&quot;,    &quot;zh&quot;: &quot;简体中文&quot;,    &quot;zh-TW&quot;: &quot;中文（繁体）&quot;,    &quot;zu&quot;: &quot;祖鲁语&quot;</p>
   */
  DstLanguage?: string
}

/**
 * DescribeStreamLinkFlowMediaStatistics返回参数结构体
 */
export interface DescribeStreamLinkFlowMediaStatisticsResponse {
  /**
   * 传输流的媒体数据列表。
   */
  Infos?: Array<FlowMediaInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamLinkFlows返回参数结构体
 */
export interface DescribeStreamLinkFlowsResponse {
  /**
   * 流的配置信息列表。
   */
  Infos?: Array<DescribeFlow>
  /**
   * 当前页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本鉴黄任务控制参数
 */
export interface PornOcrReviewTemplateInfo {
  /**
   * 文本鉴黄任务开关，可选值：
<li>ON：开启文本鉴黄任务；</li>
<li>OFF：关闭文本鉴黄任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 创建媒体传输流的输出的RTP配置。
 */
export interface CreateOutputInfoRTPSettings {
  /**
   * 转推的目标地址，可填1~2个。
   */
  Destinations: Array<CreateOutputRTPSettingsDestinations>
  /**
   * 只能填none。
   */
  FEC: string
  /**
   * 空闲超时时间，单位ms。
   */
  IdleTimeout: number
}

/**
 * 内容审核 Asr 文字敏感任务结果类型
 */
export interface AiReviewTaskPoliticalAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Asr 文字敏感任务输入。
   */
  Input?: AiReviewPoliticalAsrTaskInput
  /**
   * 内容审核 Asr 文字敏感任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPoliticalAsrTaskOutput
}

/**
 * 查询输入的RTSP配置信息。
 */
export interface DescribeInputRTSPPullSettings {
  /**
   * RTSP源站地址信息。
   */
  SourceAddresses: Array<DescribeRTSPPullSourceAddress>
}

/**
 * 虚拟试穿任务配置。
 */
export interface AiTryOnConfig {
  /**
   * <p>换装模型，取值：</p><ul><li>tryon-1.0-lite</li><li>tryon-1.0-flash</li><li>tryon-1.0-pro</li></ul>
   */
  Model: string
  /**
   * <p>换装指令。</p><p>为空时使用内置指令。</p>
   */
  Prompt?: string
  /**
   * <p>输出图片分辨率，取值：</p><ul><li>1K</li><li>2K</li><li>4K</li></ul><p>默认值：1K</p>
   */
  Resolution?: string
}

/**
 * 字幕流配置参数。
 */
export interface SubtitleTemplate {
  /**
   * <p>要压制到视频中的字幕文件地址。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * <p>指定要压制到视频中的字幕轨道，Streamindex的取值从0开始，0表示使用源视频中的第一条字幕轨。如果指定了Path，则优先使用Path。Path 和 StreamIndex 至少指定一个。</p><ul><li>注意：StreamIndex必须与源文件中的字幕轨索引一致。例如，源文件中的字幕轨为stream#0:3，则StreamIndex应为3，否则可能导致任务处理失败。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamIndex?: number
  /**
   * <p>要压制到视频中的字幕文件的输入信息，目前仅支持存储在COS的字幕文件</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleFileInput?: MediaInputInfo
  /**
   * <p>压制字幕字体文件的输入信息，目前仅支持url和cos。都填时url优先于cos。填了FontFileInput时FontFileInput优先于FontType</p>
   */
  FontFileInput?: MediaInputInfo
  /**
   * <p>字体类型，支持：</p><li>hei.ttf：黑体</li><li>song.ttf：宋体</li><li>kai.ttf（推荐）或 simkai.ttf：楷体</li><li>msyh.ttf：微软雅黑</li><li>msyhbd.ttf：微软雅黑加粗</li><li>hkjgt.ttf：华康金刚体</li><li>dhttx.ttf：典黑体特细</li><li>xqgdzt.ttf：喜鹊古字典体</li><li>qpcyt.ttf：巧拼超圆体</li><li>arial.ttf：仅支持英文</li><li>dinalternate.ttf：DIN Alternate Bold</li><li>helveticalt.ttf：Helvetica</li><li>helveticains.ttf：Helvetica Inserat</li><li>trajanpro.ttf：TrajanPro-Bold</li><li>korean.ttf：韩语</li><li>japanese.ttf：日语</li><li>thai.ttf：泰语</li><li>roboto.ttf：Roboto</li><li>notosans.ttf：NotoSans</li><li>notosansthai.ttf：泰语NotoSansThai</li><li>sarabun.ttf：泰语Sarabun</li><li>kanit.ttf：泰语Kanit</li><li>charmonman.ttf：泰语Charmonman</li><li>notonaskharabic.ttf：阿拉伯语NotoNaskhArabic</li><li>notosansdevanagari.ttf：印度语NotoSansDevanagari</li><li>notosanstc.ttf：粤语思源黑体NotoSansTC</li><li>notosanskr.ttf：韩语NotoSansKR</li><li>gothica1.ttf：韩语GothicA1</li><li>nanummyeongjo.ttf：韩语NanumMyeongjo</li><li>notosansjp.ttf：日语NotoSansJP</li><li>notoserifjp.ttf：日语NotoSerifJP</li><li>shipporimincho.ttf：日语ShipporiMincho</li>默认：hei.ttf 黑体。<br>注意：<li>楷体推荐使用kai.ttf</li><li>填了FontFileInput时FontFileInput优先</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FontType?: string
  /**
   * <p>字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：- 像素：Npx，N范围：(0,4096]。- 百分比：N%，N范围：(0,100]；例如10%表示字幕字体大小=10%*源视频高度。不填且字幕文件无设置时，默认源视频高度的5%。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FontSize?: string
  /**
   * <p>字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FontColor?: string
  /**
   * <p>文字透明度，取值范围：(0, 1]</p><li>0：完全透明</li><li>1：完全不透明</li>默认值：1。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FontAlpha?: number
  /**
   * <p>字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%<em>源视频高度。默认值：源视频高度</em>4%。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  YPos?: string
  /**
   * <p>字幕背景底板的y轴坐标位置；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕背景底板y坐标=10%*源视频高度。不传表示不开启字幕背景底板。注意：坐标轴原点位于源视频的中轴线底部，字幕背景底板的基准点在其中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoardY?: string
  /**
   * <p>底板的宽度，正整数。</p><ul><li>代表像素时，取值范围：[0,4096]。</li><li>代表百分数时，[0, 100]。<br>开启底板且不填此值时，默认源视频宽像素的90%。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoardWidth?: number
  /**
   * <p>底板的高度，正整数。</p><ul><li>代表像素时，取值范围：[0,4096]。</li><li>代表百分数时，[0, 100]。<br>开启底板且不填此值时，默认为源视频高像素的15%。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoardHeight?: number
  /**
   * <p>底板颜色。格式：0xRRGGBB，<br>默认值：0x000000（黑色）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoardColor?: string
  /**
   * <p>字幕背景板透明度，取值范围：[0, 1]</p><li>0：完全透明</li><li>1：完全不透明</li>默认值：0.8。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoardAlpha?: number
  /**
   * <p>描边宽度。浮点数。</p><ul><li>代表像素值时， [0, 1000]。</li><li>代表百分数时，[0, 100]。<br>不填默认源视频高度的0.3%。</li></ul>
   */
  OutlineWidth?: number
  /**
   * <p>描边颜色。6位16进制RGB。不填默认黑色。</p>
   */
  OutlineColor?: string
  /**
   * <p>描边透明度。(0，1] 正浮点数。不填默认1，完全不透明</p>
   */
  OutlineAlpha?: number
  /**
   * <p>阴影宽度。浮点数。</p><ul><li>代表像素值时， [0, 1000]。</li><li>代表百分数时，[0, 100]。<br>不填默认无阴影。</li></ul>
   */
  ShadowWidth?: number
  /**
   * <p>阴影颜色。6位16进制RGB。不填默认黑色（有设置阴影的情况下）</p>
   */
  ShadowColor?: string
  /**
   * <p>阴影透明度。(0，1] 正浮点数。不填默认1，完全不透明（有设置阴影的情况下）</p>
   */
  ShadowAlpha?: number
  /**
   * <p>行间距。正整数。</p><ul><li>代表像素值时， [0, 1000]。</li><li>代表百分数时，[0, 100]。不填默认0。</li></ul>
   */
  LineSpacing?: number
  /**
   * <p>对齐方式，取值：top: 顶部对齐，字幕顶部按位置固定，底部随行数变化。bottom: 底部对齐，字幕底部按位置固定，顶部随行数变化。不填默认底部对齐。</p>
   */
  Alignment?: string
  /**
   * <p>默认0。为1时BoardWidth代表百分之几，以视频宽为基准</p>
   */
  BoardWidthUnit?: number
  /**
   * <p>默认0。为1时BoardHeight代表百分之几，以视频高为基准</p>
   */
  BoardHeightUnit?: number
  /**
   * <p>默认0。为1时OutlineWidth代表百分之几，以视频高为基准</p>
   */
  OutlineWidthUnit?: number
  /**
   * <p>默认0。为1时ShadowWidth代表百分之几，以视频高为基准</p>
   */
  ShadowWidthUnit?: number
  /**
   * <p>默认0。为1时LineSpacing代表百分之几，以视频高为基准</p>
   */
  LineSpacingUnit?: number
}

/**
 * StopStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface StopStreamPackageLinearAssemblyChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询Flow的配置信息。
 */
export interface DescribeFlow {
  /**
   * <p>流Id。</p>
   */
  FlowId?: string
  /**
   * <p>流名称。</p>
   */
  FlowName?: string
  /**
   * <p>流状态，目前有IDLE/RUNNING。</p>
   */
  State?: string
  /**
   * <p>最大带宽值。</p>
   */
  MaxBandwidth?: number
  /**
   * <p>输入组。</p>
   */
  InputGroup?: Array<DescribeInput>
  /**
   * <p>输出组。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputGroup?: Array<DescribeOutput>
  /**
   * <p>该Flow关联的媒体传输事件EventId。</p>
   */
  EventId?: string
  /**
   * <p>媒体传输输入流所属的区域，取值和InputRegion相同。</p>
   */
  Region?: string
  /**
   * <p>该Flow允许创建的输入协议</p>
   */
  AllowedInputProtocols?: Array<string>
  /**
   * <p>该Flow允许创建的输出协议</p>
   */
  AllowedOutputProtocols?: Array<string>
}

/**
 * CreateVideoDatabaseEntryTask返回参数结构体
 */
export interface CreateVideoDatabaseEntryTaskResponse {
  /**
   * 任务ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Asr 文字鉴违禁任务输入参数类型
 */
export interface AiReviewProhibitedAsrTaskInput {
  /**
   * 鉴违禁模板 ID。
   */
  Definition?: number
}

/**
 * DescribeMediaMetaData返回参数结构体
 */
export interface DescribeMediaMetaDataResponse {
  /**
   * <p>媒体元信息。</p>
   */
  MetaData?: MediaMetaData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音全文识别结果。
 */
export interface SmartSubtitleTaskAsrFullTextResultOutput {
  /**
   * <p>语音全文识别片段列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentSet?: Array<SmartSubtitleTaskAsrFullTextSegmentItem>
  /**
   * <p>字幕文件路径</p>
   */
  Path?: string
  /**
   * <p>字幕文件地址。</p>
   */
  SubtitlePath?: string
  /**
   * <p>识别字幕结果信息。</p>
   */
  SubtitleInfo?: SubtitleResult
  /**
   * <p>字幕文件存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
}

/**
 * 文本涉敏任务控制参数
 */
export interface TerrorismOcrReviewTemplateInfo {
  /**
   * 文本涉敏任务开关，可选值：
<li>ON：开启文本涉敏任务；</li>
<li>OFF：关闭文本涉敏任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 提取视频转码数字水印任务配置
 */
export interface ExtractBlindWatermarkTaskConfig {
  /**
   * 当提取数字水印类型为blind-abseq时有效，用于指定输入视频的切片时长，单位：毫秒。
如果不填默认切片时长为5秒。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentDuration: number
}

/**
 * DetectVideoSubtitleArea返回参数结构体
 */
export interface DetectVideoSubtitleAreaResponse {
  /**
   * <p>视频宽度</p><p>单位：px</p>
   */
  Width?: number
  /**
   * <p>视频高度</p><p>单位：px</p>
   */
  Height?: number
  /**
   * <p>识别到的字幕框，识别不到结果为空</p>
   */
  Result?: Array<SubtitleArea>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除，指定擦除区域配置。
对指定时间段内的指定区域直接进行擦除。
当BeginMs和EndMs均取0时对整个视频内的指定区域直接进行擦除。
 */
export interface EraseTimeArea {
  /**
   * 开始时间，单位:毫秒
   */
  BeginMs: number
  /**
   * 结束时间，单位:毫秒
   */
  EndMs: number
  /**
   * 时间段内擦除区域列表
   */
  Areas: Array<EraseArea>
}

/**
 * 编辑视频任务的输入。
 */
export interface EditMediaTaskInput {
  /**
   * 输入的视频文件信息。
   */
  FileInfoSet?: Array<EditMediaFileInfo>
}

/**
 * DescribeSSAIActivateState请求参数结构体
 */
export type DescribeSSAIActivateStateRequest = null

/**
 * dubbing任务压制字幕配置
 */
export interface DubbingEmbedSubtitleConfig {
  /**
   * <p>压制字幕id。</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>沿用原字幕位置。</p><p>默认值：1</p>
   */
  UseOriginalPos?: number
  /**
   * <p>沿用原字幕字号。</p><p>默认值：1</p>
   */
  UseOriginalSize?: number
}

/**
 * 内容审核鉴黄任务结果类型
 */
export interface AiReviewTaskPornResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核鉴黄任务输入。
   */
  Input?: AiReviewPornTaskInput
  /**
   * 内容审核鉴黄任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPornTaskOutput
}

/**
 * 智能物体识别输出。
 */
export interface AiRecognitionTaskObjectResultOutput {
  /**
   * 智能物体识别结果集。
   */
  ResultSet: Array<AiRecognitionTaskObjectResultItem>
}

/**
 * 智能擦除结果信息
 */
export interface AiAnalysisTaskDelLogoOutput {
  /**
   * <p>擦除后文件的路径。</p>
   */
  Path?: string
  /**
   * <p>擦除后文件的存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>基于画面提取的字幕文件路径。</p>
   */
  OriginSubtitlePath?: string
  /**
   * <p>基于画面提取的字幕翻译文件路径。</p>
   */
  TranslateSubtitlePath?: string
  /**
   * <p>擦除的字幕位置。<strong>注意</strong>：仅对字幕提取且开启返回字幕位置时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitlePos?: SubtitlePosition
  /**
   * <p>音色克隆后的视频文件地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VoiceClonedVideo?: string
  /**
   * <p>音色克隆的标注文件地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VoiceClonedMarkFile?: string
  /**
   * <p>仅做擦除的视频结果路径</p>
   */
  ErasedVideoPath?: string
  /**
   * <p>音色克隆编辑信息</p><p>用于音色克隆二次修改的编辑信息</p>
   */
  DubbingEditInfoUrl?: string
  /**
   * <p>擦除后文件的FileId。</p>
   */
  FileId?: string
  /**
   * <p>基于画面提取的字幕文件FileId。</p>
   */
  OriginSubtitleFileId?: string
  /**
   * <p>基于画面提取的字幕翻译文件FileId    。</p>
   */
  TranslateSubtitleFileId?: string
}

/**
 * 空间音频配置
 */
export interface SpatialAudioConfig {
  /**
   * <p>能力配置开关</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>空间音频类型</p><p>枚举值：</p><ul><li>premium_immersive： 臻品全景声</li></ul><p>默认值：premium_immersive</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DescribeBatchTaskDetail请求参数结构体
 */
export interface DescribeBatchTaskDetailRequest {
  /**
   * 视频处理任务的任务 ID。
   */
  TaskId: string
}

/**
 * DescribeUsageData返回参数结构体
 */
export interface DescribeUsageDataResponse {
  /**
   * <p>媒体处理统计数据概览，展示所查询任务的概览以及详细数据。</p>
   */
  Data?: Array<TaskStatData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Asr 文字涉违禁信息
 */
export interface AiReviewProhibitedAsrTaskOutput {
  /**
   * Asr 文字涉违禁评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Asr 文字涉违禁结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Asr 文字有涉违禁嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
}

/**
 * 直播 AI 人脸识别结果
 */
export interface LiveStreamFaceRecognitionResult {
  /**
   * 人物唯一标识 ID。
   */
  Id?: string
  /**
   * 人物名称。
   */
  Name?: string
  /**
   * 人物库类型，表示识别出的人物来自哪个人物库：
<li>Default：默认人物库；</li><li>UserDefine：用户自定义人物库。</li>
   */
  Type?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * 智能擦除任务结果
 */
export interface SmartEraseTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能擦除输入。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: SmartEraseTaskInput
  /**
   * 智能擦除任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskDelLogoOutput
  /**
   * 任务进度。
   */
  Progress?: number
  /**
   * 任务开始执行的时间，采用 ISO 日期格式。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 ISO 日期格式。
   */
  FinishTime?: string
}

/**
 * 线性组装信息查询
 */
export interface AssemblyUsageDetail {
  /**
   * <p>频道id</p>
   */
  ChannelID?: string
  /**
   * <p>日期</p>
   */
  Date?: string
  /**
   * <p>查询开始时间</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间</p>
   */
  EndTime?: string
  /**
   * <p>持续时间</p>
   */
  Duration?: number
  /**
   * <p>频道类型</p>
   */
  ChannelTier?: string
  /**
   * <p>频道名称</p>
   */
  ChannelName?: string
}

/**
 * DescribeSampleSnapshotTemplates请求参数结构体
 */
export interface DescribeSampleSnapshotTemplatesRequest {
  /**
   * 采样截图模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 采样截图模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * 智能封面任务控制参数
 */
export interface CoverConfigureInfoForUpdate {
  /**
   * 智能封面任务开关，可选值：
<li>ON：开启智能封面任务；</li>
<li>OFF：关闭智能封面任务。</li>
   */
  Switch?: string
}

/**
 * DisableWorkflow返回参数结构体
 */
export interface DisableWorkflowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamPackageLinearAssemblyPrograms返回参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片处理任务结果类型
 */
export interface ImageProcessTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrMsg?: string
  /**
   * 错误信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 转码任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: ImageProcessTaskOutput
  /**
   * 转码进度，取值范围 [0-100]
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * 智能分类任务结果类型
 */
export interface AiAnalysisTaskClassificationResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>智能分类任务输入。</p>
   */
  Input?: AiAnalysisTaskClassificationInput
  /**
   * <p>智能分类任务输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskClassificationOutput
}

/**
 * DescribeQualityControlTemplates返回参数结构体
 */
export interface DescribeQualityControlTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 媒体质检模板详情列表。
   */
  QualityControlTemplateSet?: Array<QualityControlTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 画面涉敏任务控制参数。
 */
export interface PoliticalImgReviewTemplateInfoForUpdate {
  /**
   * <p>画面涉敏任务开关，可选值：</p><li>ON：开启画面涉敏任务；</li><li>OFF：关闭画面涉敏任务。</li>
   */
  Switch?: string
  /**
   * <p>画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>violation_photo：违规图标；</li><li>politician：涉敏人物；</li><li>entertainment：娱乐人物；</li><li>sport：体育人物；</li><li>entrepreneur：商业人物；</li><li>scholar：教育学者；</li><li>celebrity：知名人物；</li><li>military：军事人物。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 流状态实时查询接口的RTMP信息。
 */
export interface FlowRealtimeStatusRTMP {
  /**
   * 视频帧率。
   */
  VideoFPS: number
  /**
   * 音频帧率。
   */
  AudioFPS: number
}

/**
 * 用户自定义文本审核任务控制参数
 */
export interface UserDefineOcrTextReviewTemplateInfo {
  /**
   * <p>用户自定义文本审核任务开关，可选值：</p><li>ON：开启自定义文本审核任务；</li><li>OFF：关闭自定义文本审核任务。</li>
   */
  Switch: string
  /**
   * <p>用户自定义文本过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。<br>标签个数最多 10 个，每个标签长度最多 16 个字符。</p>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 自适应转码流参数模板
 */
export interface AdaptiveStreamTemplate {
  /**
   * 音频参数信息。
   */
  Audio: AudioTemplateInfo
  /**
   * 视频参数信息。
   */
  Video?: VideoTemplateInfo
  /**
   * 是否移除音频流，取值范围：
<li>0：否，</li>
<li>1：是。</li>
   */
  RemoveAudio?: number
  /**
   * 是否移除视频流，取值范围：
<li>0：否，</li>
<li>1：是。</li>
   */
  RemoveVideo?: number
  /**
   * 音频参数信息列表。
注意：参数只在自适应转码使用音轨合并多音轨时使用, 参数数组长度最大为64。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioList?: Array<AudioTemplateInfo>
}

/**
 * DescribeStreamPackageSource请求参数结构体
 */
export interface DescribeStreamPackageSourceRequest {
  /**
   * Source Id。
   */
  Id: string
}

/**
 * DescribeStreamLinkEvents请求参数结构体
 */
export interface DescribeStreamLinkEventsRequest {
  /**
   * <p>当前页数，默认1。</p>
   */
  PageNum?: number
  /**
   * <p>每页大小，默认10。</p>
   */
  PageSize?: number
}

/**
 * 智能字幕全文识别结果。
 */
export interface SmartSubtitleTaskFullTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能字幕任务输入信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: SmartSubtitleTaskResultInput
  /**
   * 智能字幕任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: SmartSubtitleTaskTextResultOutput
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * 智能擦除模板隐私保护配置
 */
export interface SmartErasePrivacyConfig {
  /**
   * 隐私保护擦除方式。
- blur 模糊
- mosaic 马赛克
   */
  PrivacyModel: string
  /**
   * 隐私保护目标，（在API Explorer上使用时无需传入数组，添加相应项并填入对应值即可）。
- face 人脸
- plate 车牌
   */
  PrivacyTargets: Array<string>
}

/**
 * 智能字幕模板详情
 */
export interface SmartSubtitleTemplateItem {
  /**
   * <p>智能字幕模板唯一标识</p>
   */
  Definition?: number
  /**
   * <p>智能字幕模板名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>智能字幕模板描述信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>模板类型，取值范围：</p><ul><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>ASR热词库参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrHotWordsConfigure?: AsrHotWordsConfigure
  /**
   * <p>模板关联热词库名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrHotWordsLibraryName?: string
  /**
   * <p>智能字幕视频源语言列表：</p><p><code>zh</code>：简体中文<br><code>yue</code>：中文粵语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>zh_dialect</code>：中文方言<br><code>prime_zh</code>：中英方言<br><code>zh_en</code>：中英<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>fr</code>：法语<br><code>es</code>：西班牙语<br><code>it</code>：意大利语<br><code>de</code>：德语<br><code>tr</code>：土耳其语<br><code>ru</code>：俄语<br><code>pt</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>vi</code>：越南语<br><code>id</code>：印度尼西亚语<br><code>ms</code>：马来语<br><code>th</code>：泰语<br><code>ar</code>：阿拉伯语<br><code>hi</code>：印地语<br><code>fil</code>：菲律宾语<br><code>auto</code>：自动识别（仅在纯字幕翻译中支持）</p>
   */
  VideoSrcLanguage?: string
  /**
   * <p>智能字幕文件格式</p><ul><li>vtt: WebVTT 格式</li><li>srt: SRT格式</li><li>original：与源字幕文件一致（用于纯字幕翻译模板）</li><li>不填或填空：不生成字幕文件</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleFormat?: string
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType?: number
  /**
   * <p>字幕翻译开关<br>ON: 开启翻译<br>OFF: 关闭翻译</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateSwitch?: string
  /**
   * <p>字幕翻译目标语言<br>当TranslateSwitch为ON的时候生效<br><code>zh</code>：简体中文<br><code>zh-TW</code>：繁体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>fr</code>：法语<br><code>es</code>：西班牙语<br><code>it</code>：意大利语<br><code>de</code>：德语<br><code>tr</code>：土耳其语<br><code>ru</code>：俄语<br><code>pt</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>vi</code>：越南语<br><code>id</code>：印度尼西亚语<br><code>ms</code>：马来语<br><code>th</code>：泰语<br><code>ar</code>：阿拉伯语<br><code>hi</code>：印地语<br><code>fil</code>：菲律宾语</p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateDstLanguage?: string
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>智能字幕预设模板别名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AliasName?: string
  /**
   * <p>字幕处理类型：</p><ul><li>0：ASR识别字幕</li><li>1：纯字幕翻译</li><li>2:  OCR识别字幕</li></ul>
   */
  ProcessType?: number
  /**
   * <p>字幕OCR提取框选区域配置信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig
  /**
   * <p>字幕压制模板id</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>说话人识别模式，可选值：<br>0：表示不开启说话人识别；<br>1：表示开启说话人识别；<br>默认值：0</p>
   */
  SpeakerMode?: number
  /**
   * <p>说话人识别输出到字幕文件，可选值：<br>0：表示不输出到字幕文件；<br>1：表示输出到vtt字幕文件<br>注意：使用此参数SpeakerMode的值不能为0；<br>默认值：0</p>
   */
  SpeakerLabel?: number
}

/**
 * CreateStreamLinkSecurityGroup返回参数结构体
 */
export interface CreateStreamLinkSecurityGroupResponse {
  /**
   * 安全组 ID。
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAIRecognitionTemplate请求参数结构体
 */
export interface ModifyAIRecognitionTemplateRequest {
  /**
   * 视频内容识别模板唯一标识。
   */
  Definition: number
  /**
   * 视频内容识别模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 视频内容识别模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 人脸识别控制参数。
   */
  FaceConfigure?: FaceConfigureInfoForUpdate
  /**
   * 文本全文识别控制参数。
   */
  OcrFullTextConfigure?: OcrFullTextConfigureInfoForUpdate
  /**
   * 文本关键词识别控制参数。
   */
  OcrWordsConfigure?: OcrWordsConfigureInfoForUpdate
  /**
   * 语音全文识别控制参数。
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfoForUpdate
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfoForUpdate
  /**
   * 语音翻译控制参数。
   */
  TranslateConfigure?: TranslateConfigureInfoForUpdate
}

/**
 * AIGC 文档生成视频输入
 */
export interface DocToVideoInput {
  /**
   * <p>用于生成视频的文档链接。</p><p>支持的文档类型：pdf、pptx、docx、png、jpg<br>文档数量限制：3个<br>文档大小限制：10MB<br>文档页数限制：100页</p>
   */
  FileUrl: Array<string>
  /**
   * <p>用于生成视频的prompt信息。</p><p>prompt长度限制：2000字符。</p>
   */
  Prompt: string
  /**
   * <p>文档生成视频模型版本号</p><p>枚举值：</p><ul><li>1.0： 1.0</li><li>1.0-lite： 1.0-lite</li></ul><p>默认值：1.0</p>
   */
  ModelVersion?: string
  /**
   * <p>文档生成视频模型名称</p><p>枚举值：</p><ul><li>WAND： WAND</li></ul><p>默认值：WAND</p>
   */
  ModelName?: string
  /**
   * <p>生成视频的宽高比。</p><p>枚举值：</p><ul><li>16:9： 16:9</li><li>9:16： 9:16</li><li>1:1： 1:1</li></ul><p>默认值：16:9</p>
   */
  Ratio?: string
  /**
   * <p>生成视频的语言。</p><p>枚举值：</p><ul><li>zh： 中文</li><li>en： 英文</li><li>ja： 日语</li><li>ko： 韩语</li><li>ru： 俄语</li><li>fr： 法语</li><li>es： 西班牙语</li><li>de： 德语</li></ul><p>默认值：zh</p>
   */
  Language?: string
  /**
   * <p>生成视频的时长参考。</p><p>非准确的视频时长，仅供大模型参考生成。</p><p>取值范围：[15, 1200]</p><p>单位：秒</p>
   */
  ReferenceDuration?: number
  /**
   * <p>是否开启AI配音功能。</p><p>默认值：false</p>
   */
  EnableTTS?: boolean
  /**
   * <p>音色ID。仅开启AI配音功能时有效。</p>
   */
  VoiceId?: string
  /**
   * <p>是否开启 PPTX 保真复刻模式。</p><p>开启状态下，会尽可能复刻输入 PPTX 文档的内容，无法完美复刻。<br>暂时无法复刻动画效果，</p><p>开启状态下，需保证输入文档中至少有一个 PPTX 文档。<br>如果有多个 PPTX 文档，则只会对首个文档进行保真复刻。</p><p>默认值：false</p>
   */
  PPTXFidelity?: boolean
  /**
   * <p>生成视频的模式。</p><p>枚举值：</p><ul><li>stage： 确认后生成模式</li><li>auto： 端到端直接生成模式</li></ul>
   */
  Mode?: string
  /**
   * <p>用于生成视频的背景图片信息。</p><p>仅在 PreserveLayout 为 false 时起作用。</p>
   */
  Background?: DocToVideoBackgroundInfo
  /**
   * <p>用于生成视频的水印图片信息。</p><p>仅在 PreserveLayout 为 false 时起作用。</p>
   */
  Watermark?: DocToVideoWatermarkInfo
  /**
   * <p>是否开启字幕生成。</p><p>默认值：false</p>
   */
  EnableCaption?: boolean
}

/**
 * ParseNotification返回参数结构体
 */
export interface ParseNotificationResponse {
  /**
   * 支持事件类型，目前取值有：
<li>WorkflowTask：视频工作流处理任务。</li>
<li>EditMediaTask：视频编辑任务。</li>
<li>ScheduleTask：编排任务。</li>
   */
  EventType?: string
  /**
   * 视频处理任务信息，仅当 EventType 为 WorkflowTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowTaskEvent?: WorkflowTask
  /**
   * 视频编辑任务信息，仅当 EventType 为 EditMediaTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EditMediaTaskEvent?: EditMediaTask
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。
   */
  SessionContext?: string
  /**
   * 编排任务信息，仅当 EventType 为 ScheduleTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTaskEvent?: ScheduleTask
  /**
   * - 过期时间，事件通知签名过期 UNIX 时间戳。
- 来自媒体处理的消息通知默认过期时间是10分钟，如果一条消息通知中的 Timestamp 值所指定的时间已经过期，则可以判定这条通知无效，进而可以防止网络重放攻击。
- Timestamp 的格式为十进制 UNIX 时间戳，即从1970年01月01日（UTC/GMT 的午夜）开始所经过的秒数。

   */
  Timestamp?: number
  /**
   * 事件通知安全签名 Sign = MD5（Timestamp + NotifyKey）。说明：媒体处理把Timestamp 和 TaskNotifyConfig 里面的NotifyKey 进行字符串拼接后通过 MD5 计算得出 Sign 值，并将其放在通知消息里，您的后台服务器在收到通知消息后可以根据同样的算法确认 Sign 是否正确，进而确认消息是否确实来自媒体处理后台。
   */
  Sign?: string
  /**
   * 批量处理任务信息，仅当 EventType 为 BatchTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BatchTaskEvent?: BatchSubTaskResult
  /**
   * 数字水印提取任务信息，仅当 EventType 为 ExtractBlindWatermark，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractBlindWatermarkTask?: ExtractBlindWatermarkTask
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多模态理解Base64输入
 */
export interface ModelChatDataInputInfo {
  /**
   * <p>Base64输入</p>
   */
  Data: string
}

/**
 * 视频编辑/合成任务 视频图像转换操作。
 */
export interface ComposeImageOperation {
  /**
   * 类型，取值有：
<li>Rotate：图像旋转。</li>
<li>Flip：图像翻转。</li>
   */
  Type: string
  /**
   * 当 Type = Rotate 时有效。图像以中心点为原点进行旋转的角度，取值范围0~360。
   */
  RotateAngle?: number
  /**
   * 当 Type = Flip 时有效。图像翻转动作，取值有： 
<li>Horizental：水平翻转，即左右镜像。</li>
<li>Vertical：垂直翻转，即上下镜像。</li>
   */
  FlipType?: string
}

/**
 * CreateSampleSnapshotTemplate返回参数结构体
 */
export interface CreateSampleSnapshotTemplateResponse {
  /**
   * 采样截图模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ParseLiveStreamProcessNotification请求参数结构体
 */
export interface ParseLiveStreamProcessNotificationRequest {
  /**
   * 从 CMQ 获取到的直播流事件通知内容。
   */
  Content: string
}

/**
 * 超分配置
 */
export interface SuperResolutionConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>lq：针对低清晰度有较多噪声视频的超分；</li>
<li>hq：针对高清晰度视频超分。</li>
默认值：lq。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 超分倍数，可选值：
<li>2：目前只支持 2 倍超分。</li>
默认值：2。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
}

/**
 * CreateLiveRecordTemplate返回参数结构体
 */
export interface CreateLiveRecordTemplateResponse {
  /**
   * 录制模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频轨道选择
 */
export interface TrackSelector {
  /**
   * 视频轨道序号，从1开始.
   */
  VideoIndex?: Array<number | bigint>
  /**
   * 音频轨道序号，从1开始.
   */
  AudioIndex?: Array<number | bigint>
}

/**
 * Aigc 转绘、替换等任务参数
 */
export interface VideoRedrawTaskInfo {
  /**
   * <p>转绘视频风格，如动漫、赛博朋克、水墨等</p><p>默认值：动漫风</p>
   */
  Style?: string
}

/**
 * 编排任务输出
 */
export interface ActivityResult {
  /**
   * <p>原子任务类型。</p><li>Transcode：转码。</li><li>SampleSnapshot：采样截图。</li><li>AnimatedGraphics：转动图。</li><li>SnapshotByTimeOffset：时间点截图。</li><li>ImageSprites：雪碧图。</li><li>AdaptiveDynamicStreaming：自适应码流。</li><li>AiContentReview：内容审核。</li><li>AIRecognition：智能识别。</li><li>AIAnalysis：智能分析。</li><li>AiQualityControl：媒体质检。</li><li>SmartSubtitles：智能字幕。</li><li>SmartErase：智能擦除。</li><li>Dubbing: AI配音</li>
   */
  ActivityType?: string
  /**
   * <p>原子任务输出。</p>
   */
  ActivityResItem?: ActivityResItem
}

/**
 * DescribeAsrHotwords返回参数结构体
 */
export interface DescribeAsrHotwordsResponse {
  /**
   * 需要查询的热词库 id
   */
  HotwordsId?: string
  /**
   * 当前热词库 id 状态，为 0 表示查询的时刻，没有模板绑定这个热词库，可以删除
   */
  Status?: number
  /**
   * 热词库的名称
   */
  Name?: string
  /**
   * 临时热词库为 0，返回创建时候的字符串
文件热词库为 1，返回创建是上传的文件内容


   */
  Type?: number
  /**
   * 热词文件上传时的文件名
   */
  FileName?: string
  /**
   * 查询返回的热词库列表
   */
  HotWords?: Array<AsrHotwordsSetItem>
  /**
   * 热词库文本，根据 Type 区分
如果 Type 为 0，是热词库字符串
如果 Type 是 1，是热词库文本文件的文件内容 base64 编码
   */
  Content?: string
  /**
   * 当前热词库包含的词语数量
   */
  WordCount?: number
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 热词库创建时间 ISOUTC 格式 "2006-01-02T15:04:05Z"
   */
  CreateTime?: string
  /**
   * 热词库修改时间 ISOUTC 格式 "2006-01-02T15:04:05Z"
   */
  UpdateTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单条对话消息，定义对话中的角色与内容。
 */
export interface ModelChatMessageItem {
  /**
   * <p>角色</p><p>枚举值：</p><ul><li>system： 系统消息</li><li>user： 用户消息</li><li>assistant： 模型消息</li></ul>
   */
  Role: string
  /**
   * <p>输入内容</p>
   */
  Content: Array<ModelChatContentPart>
}

/**
 * 查询输入的HLS配置信息。
 */
export interface DescribeInputHLSPullSettings {
  /**
   * HLS源站地址信息。
   */
  SourceAddresses: Array<DescribeHLSPullSourceAddress>
}

/**
 * CreateSubtitleEmbedTemplate返回参数结构体
 */
export interface CreateSubtitleEmbedTemplateResponse {
  /**
   * <p>字幕压制模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片处理任务概览。
 */
export interface ImageTaskInfo {
  /**
   * <p>图片处理任务TaskId。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>FINISH： 任务结束</li><li>PROCESSING： 任务处理中</li></ul>
   */
  Status?: string
  /**
   * <p>输入文件。</p>
   */
  Input?: string
  /**
   * <p>创建时间。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  CreateTime?: string
  /**
   * <p>开始处理时间。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  BeginProcessTime?: string
  /**
   * <p>结束时间。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  FinishTime?: string
  /**
   * <p>子任务失败标识。</p>
   */
  SubTaskHasFailed?: boolean
}

/**
 * CreateStreamPackageSourceLocation返回参数结构体
 */
export interface CreateStreamPackageSourceLocationResponse {
  /**
   * SourceLocation信息。
   */
  Info?: SourceLocationInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * QueryHunyuan3DTask返回参数结构体
 */
export interface QueryHunyuan3DTaskResponse {
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>WAIT： 已排队，等待执行</li><li>RUN： 正在执行</li><li>DONE： 已成功完成，ResultFile3Ds 有值</li><li>FAIL： 已失败，ErrorCode / ErrorMessage 有值</li></ul>
   */
  Status?: string
  /**
   * <p>任务进度百分比，范围 0 至 100。WAIT 排队阶段可能不返回；RUN 为当前进度；DONE 固定为 100；FAIL 时可能为 0。</p>
   */
  Progress?: number
  /**
   * <p>仅 Status=FAIL 时有值，字符串错误码（如 InternalError.ModelInference）。任务执行失败使用平铺 ErrorCode / ErrorMessage，不使用 Response.Error。</p>
   */
  ErrorCode?: string
  /**
   * <p>仅 Status=FAIL 时有值，详细失败文案。</p>
   */
  ErrorMessage?: string
  /**
   * <p>仅 Status=DONE 时有值，产物文件列表。可能包含 GLB、OBJ、OBJ_ZIP；Submit 指定 ResultFormat=FBX 时额外包含 FBX；纯几何模型通常只返回 GLB。传了 StoreCosParam 时 URL 会改写为转存后的 COS URL。</p>
   */
  ResultFile3Ds?: Array<File3D>
  /**
   * <p>任务 ID（与 SubmitHunyuan3DTask 返回的 TaskId 一致）。</p>
   */
  TaskId?: string
  /**
   * <p>任务类型</p><p>枚举值：</p><ul><li>text_to_3d： 文生3D</li><li>image_to_3d： 图生3D</li><li>multiview_to_3d： 多视图生3D</li><li>mesh_to_texture： 网格生纹理</li><li>mesh_to_geometry： 网格生几何</li></ul><p>按 Submit 输入推导，优先级 MeshUrl &gt; MultiViewImages &gt; ImageUrl &gt; Prompt：MeshUrl 对应 mesh_to_texture / mesh_to_geometry，MultiViewImages 对应 multiview_to_3d，ImageUrl 对应 image_to_3d，Prompt 对应 text_to_3d。</p>
   */
  TaskType?: string
  /**
   * <p>文生场景下输入的 Prompt；非文生场景不返回。</p>
   */
  Prompt?: string
  /**
   * <p>单图场景下输入的图片 URL（ImageUrl）；非单图场景不返回。</p>
   */
  RefImage?: string
  /**
   * <p>多视角场景下输入的图片列表（结构同 Submit 的 MultiViewImages）；非多视角场景不返回。</p>
   */
  MultiViewImages?: Array<ViewImage>
  /**
   * <p>任务创建时间，UTC RFC3339 格式（如 2026-09-15T03:56:40Z）。</p>
   */
  CreateTime?: string
  /**
   * <p>任务更新时间，UTC RFC3339 格式（如 2026-09-15T04:00:14Z）。</p>
   */
  UpdateTime?: string
  /**
   * <p>提交任务的目标面数回显；未传时按 500000 回显。</p>
   */
  FaceCount?: number
  /**
   * <p>实际生效的生成类型（未传时为 Normal；传了 MeshUrl 时强制为 Texture）。</p><p>枚举值：</p><ul><li>Normal： 生成完整 3D 资产（几何 + 纹理）</li><li>Geometry： 只生成几何体（无纹理，输出速度更快）</li><li>Texture： 只生成纹理（需要传 MeshUrl）</li></ul>
   */
  GenerateType?: string
  /**
   * <p>仅任务处于本地排队且尚未下发时返回；数值越小越靠前，0 表示队首、即将被调度。未返回表示任务已下发或位置未知（可稍后重试查询）。</p>
   */
  QueuePosition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSmartSubtitleTemplate请求参数结构体
 */
export interface DeleteSmartSubtitleTemplateRequest {
  /**
   * 智能字幕模板唯一标识。
   */
  Definition: number
}

/**
 * DescribeStreamPackageLinearAssemblyProgramSchedules请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramSchedulesRequest {
  /**
   * 查询某个Channel下面的所有Program。
   */
  ChannelId: string
  /**
   * 窗口时长信息，单位秒。最大7776000s
   */
  TimeWindow?: number
  /**
   * 页数，取值范围为[1, 10000]。
   */
  PageNum?: number
  /**
   * 每页大小，取值范围为[1, 1000]。
   */
  PageSize?: number
}

/**
 * CreateAIAnalysisTemplate返回参数结构体
 */
export interface CreateAIAnalysisTemplateResponse {
  /**
   * 视频内容分析模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSmartEraseTemplate返回参数结构体
 */
export interface CreateSmartEraseTemplateResponse {
  /**
   * <p>智能擦除模板唯一标识</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 对视频做采样截图任务结果类型
 */
export interface MediaProcessTaskSampleSnapshotResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 对视频做采样截图任务输入。
   */
  Input?: SampleSnapshotTaskInput
  /**
   * 对视频做采样截图任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaSampleSnapshotItem
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
}

/**
 * RIST输出的监听地址。
 */
export interface OutputRISTSourceAddressResp {
  /**
   * 监听IP。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ip?: string
  /**
   * 监听端口。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port?: number
}

/**
 * CreateAiFissionTask请求参数结构体
 */
export interface CreateAiFissionTaskRequest {
  /**
   * <p>ai视频裂变输入信息</p>
   */
  Input: AiFissionInput
  /**
   * <p>用户cos信息</p>
   */
  CosInfo?: VideoDramaCosInfo
  /**
   * <p>ai视频裂变任务信息</p>
   */
  TaskInfo?: FissionTaskInfo
}

/**
 * CreateDocToVideoTask返回参数结构体
 */
export interface CreateDocToVideoTaskResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySmartSubtitleTemplate返回参数结构体
 */
export interface ModifySmartSubtitleTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateVideoRedrawTask请求参数结构体
 */
export interface CreateVideoRedrawTaskRequest {
  /**
   * <p>输入待转绘视频url信息</p>
   */
  Input: VideoRedrawInput
  /**
   * <p>用户cos信息，用于保存生成结果</p>
   */
  CosInfo?: VideoRedrawCosInfo
  /**
   * <p>ai转绘任务信息</p>
   */
  TaskInfo?: VideoRedrawTaskInfo
}

/**
 * AWS S3 输出位置
 */
export interface S3OutputStorage {
  /**
   * <p>S3 bucket。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3Bucket: string
  /**
   * <p>S3 bucket 对应的区域。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3Region: string
  /**
   * <p>AWS 内网上传 媒体资源的密钥id。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretId?: string
  /**
   * <p>AWS 内网上传 媒体资源的密钥key。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretKey?: string
}

/**
 * 绑定到 COS 的输入规则。
 */
export interface CosFileUploadTrigger {
  /**
   * <p>工作流绑定的 COS Bucket 名，如 TopRankVideo-125xxx88。</p>
   */
  Bucket: string
  /**
   * <p>工作流绑定的 COS Bucket 所属园区，如 aap-chongqing。</p>
   */
  Region: string
  /**
   * <p>工作流绑定的输入路径目录，必须为绝对路径，即以 <code>/</code> 开头和结尾。如<code>/movie/201907/</code>，不填代表根目录<code>/</code>。</p>
   */
  Dir?: string
  /**
   * <p>支持的所有格式如下：</p><ul><li><p>视频文件扩展名，支持以下选择，共15种：<br><code>.mp4</code>、<code>.avi</code>、<code>.mov</code>、<code>.wmv</code>、<code>.flv</code>、<code>.mkv</code>、<code>.mpg</code>、<code>.mpeg</code>、<code>.rm</code>、<code>.rmvb</code>、<code>.asf</code>、<code>.3gp</code>、<code>.webm</code>、<code>.ts</code>、<code>.m4v</code></p></li><li><p>音频文件扩展名，支持以下选择，共7种：<br><code>.mp3</code>、<code>.wav</code>、<code>.aac</code>、<code>.flac</code>、<code>.ogg</code>、<code>.m4a</code>、<code>.amr</code></p></li><li><p>字幕文件扩展名，支持以下选择，共2种：<br><code>.vtt</code>、<code>.srt</code></p></li><li><p><code>*</code>：支持任意文件格式</p></li><li><p>不传或者传空列表：支持系统预设文件格式（视频：<code>.mp4</code>、<code>.ts</code>、<code>.flv</code>、<code>.wmv</code>、<code>.asf</code>、<code>.rm</code>、<code>.rmvb</code>、<code>.mpg</code>、<code>.mpeg</code>、<code>.3gp</code>、<code>.mov</code>、<code>.webm</code>、<code>.mkv</code>、<code>.avi</code>、<code>.m4v</code>，音频：<code>.mp3</code>、<code>.m4a</code>、<code>.flac</code>、<code>.ogg</code>、<code>.wav</code>、<code>.amr</code>、<code>.aac</code>，字幕：<code>.vtt</code>、<code>.srt</code>）</p></li></ul><p><strong>注意</strong>：</p><ol><li>如果传入的格式列表中有<code>*</code>则表示为支持任意文件格式。</li><li>扩展名传入时带不带<code>.</code>都可以，比如 <code>.mp4</code> 或 <code>mp4</code> 均支持。</li><li>自定义文件扩展名需满足数字、字母字符，长度在[1,64]范围内。</li></ol>
   */
  Formats?: Array<string>
}

/**
 * Asr 文字敏感信息
 */
export interface AiReviewPoliticalAsrTaskOutput {
  /**
   * Asr 文字敏感评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Asr 文字敏感结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Asr 文字敏感嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
}

/**
 * DescribeStreamPackageLinearAssemblyPrograms返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramsResponse {
  /**
   * Program列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<LinearAssemblyProgramInfo>
  /**
   * 页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 指定规格任务统计数据。
 */
export interface SpecificationDataItem {
  /**
   * <p>任务规格。</p>
   */
  Specification: string
  /**
   * <p>统计数据。</p>
   */
  Data: Array<TaskStatDataItem>
}

/**
 * 极速高清参数配置。
 */
export interface TEHDConfigForUpdate {
  /**
   * 极速高清类型，可选值：
<li>TEHD-100：极速高清-100（视频极速高清）。</li>
<li>TEHD-200：极速高清-200（音频极速高清）。</li>
不填代表不修改。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 视频码率上限，不填代表不修改。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxVideoBitrate?: number
}

/**
 * 音色更新字段
 */
export interface VoiceUpdateFields {
  /**
   * <p>音色名</p>
   */
  Name?: string
  /**
   * <p>音色描述</p>
   */
  Description?: string
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男</li><li>female： 女</li><li>unknown： 未知</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄</p><p>枚举值：</p><ul><li>child： 儿童</li><li>teenager： 少年</li><li>youth： 青年</li><li>middle_aged： 中年</li><li>senior： 老年</li><li>unknown： 未知</li></ul>
   */
  Age?: string
  /**
   * <p>语言</p>
   */
  Languages?: Array<string>
  /**
   * <p>标签</p>
   */
  Labels?: Array<string>
  /**
   * <p>场景</p>
   */
  Scenes?: Array<string>
  /**
   * <p>试听音频</p>
   */
  AudioUrl?: string
}

/**
 * DescribeStreamPackageSource返回参数结构体
 */
export interface DescribeStreamPackageSourceResponse {
  /**
   * Source信息。
   */
  Info?: SourceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EmbeddingData请求参数结构体
 */
export interface EmbeddingDataRequest {
  /**
   * <p>embedding 的模型，现在只支持 text_embedding_v1</p><p>枚举值：</p><ul><li>text_embedding_v1： 文本embedding的模型，可以填写Prompt</li></ul>
   */
  Model: string
  /**
   * <p>embedding的输入</p>
   */
  Files: Array<EmbeddingData>
  /**
   * <p>embedding 的输入prompt</p>
   */
  Prompt?: string
}

/**
 * WithdrawsWatermark请求参数结构体
 */
export interface WithdrawsWatermarkRequest {
  /**
   * 输入媒体文件存储信息。
   */
  InputInfo: MediaInputInfo
  /**
   * 任务的事件通知信息，不填代表不获取事件通知。
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * DeleteStreamLinkOutput请求参数结构体
 */
export interface DeleteStreamLinkOutputRequest {
  /**
   * 流Id。
   */
  FlowId: string
  /**
   * 输出Id。
   */
  OutputId: string
}

/**
 * 自定义转码的规格参数。用于覆盖模板中对应参数值。
 */
export interface OverrideTranscodeParameter {
  /**
   * 封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a。其中，mp3、flac、ogg、m4a 为纯音频文件。
   */
  Container?: string
  /**
   * 是否去除视频数据，取值：
<li>0：保留；</li>
<li>1：去除。</li>
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，取值：
<li>0：保留；</li>
<li>1：去除。</li>
   */
  RemoveAudio?: number
  /**
   * 视频流配置参数。
   */
  VideoTemplate?: VideoTemplateInfoForUpdate
  /**
   * 音频流配置参数。
   */
  AudioTemplate?: AudioTemplateInfoForUpdate
  /**
   * 极速高清转码参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TEHDConfig?: TEHDConfigForUpdate
  /**
   * 字幕流配置参数。
   */
  SubtitleTemplate?: SubtitleTemplate
  /**
   * 外挂音轨参数。
   */
  AddonAudioStream?: Array<MediaInputInfo>
  /**
   * 转码扩展字段。
   */
  StdExtInfo?: string
  /**
   * 要插入的字幕文件。
   */
  AddOnSubtitles?: Array<AddOnSubtitle>
}

/**
 * ModifyPersonSample请求参数结构体
 */
export interface ModifyPersonSampleRequest {
  /**
   * 素材 ID。
   */
  PersonId: string
  /**
   * 名称，长度限制：128 个字符。
   */
  Name?: string
  /**
   * 描述，长度限制：1024 个字符。
   */
  Description?: string
  /**
   * 素材应用场景，可选值：
1. Recognition：用于内容识别，等价于 Recognition.Face。
2. Review：用于不适宜的内容识别，等价于 Review.Face。
3. All：用于内容识别、不适宜的内容识别，等价于 1+2。
   */
  Usages?: Array<string>
  /**
   * 五官操作信息。
   */
  FaceOperationInfo?: AiSampleFaceOperation
  /**
   * 标签操作信息。
   */
  TagOperationInfo?: AiSampleTagOperation
}

/**
 * 用于AIGC视频生成的参考视频素材。
 */
export interface AigcVideoReferenceVideoInfo {
  /**
   * <p>参考视频url。需要外网可访问。<br>可作为特征参考视频，也可作为待编辑视频，默认为待编辑视频；可选择性保留视频原声<br>通过ReferType参数区分参考视频类型：feature为特征参考视频，base为待编辑视频<br>参考视频为待编辑视频时，不能定义视频首尾帧。</p>
   */
  VideoUrl?: string
  /**
   * <p>通过ReferType参数区分参考视频类型：feature为特征参考视频，base为待编辑视频。</p>
   */
  ReferType?: string
  /**
   * <p>通过KeepOriginalSound参数选择是否保留视频原声，yes为保留，no为不保留；当前参数对特征参考视频（feature）也生效。</p>
   */
  KeepOriginalSound?: string
}

/**
 * 参考主体信息。
对于Vidu模型：
Id -> server_id， 通过主体创建接口获取的主体ID。
name -> 主体ID， 后续通过@主体ID方式使用。

对于Kling模型:
id -> element_id， 主体ID, 通过主体创建接口获取的主体ID。
 */
export interface AigcVideoReferenceSubjectInfo {
  /**
   * <p>参考主体的 ID。</p>
   */
  Id?: string
  /**
   * <p>主体名称。</p>
   */
  Name?: string
  /**
   * <p>主体音色ID。</p>
   */
  VoiceId?: string
  /**
   * <p>主体图片列表。</p>
   */
  ImageUrls?: Array<string>
  /**
   * <p>主体视频列表。</p>
   */
  VideoUrls?: Array<string>
}

/**
 * 语音全文识别任务控制参数
 */
export interface AsrFullTextConfigureInfo {
  /**
   * 语音全文识别任务开关，可选值：
<li>ON：开启智能语音全文识别任务；</li>
<li>OFF：关闭智能语音全文识别任务。</li>
   */
  Switch: string
  /**
   * 生成的字幕文件格式，不填或者填空字符串表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件。</li>
   */
  SubtitleFormat?: string
  /**
   * 视频源语言。
   */
  SourceLanguage?: string
}

/**
 * 视频去重结果数据结构
 */
export interface AiAnalysisTaskVideoRemakeResult {
  /**
   * 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败
   */
  ErrCode?: number
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 去重任务输入
   */
  Input?: AiAnalysisTaskVideoRemakeInput
  /**
   * 去重任务输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskVideoRemakeOutput
}

/**
 * 去伪影（毛刺）配置
 */
export interface ArtifactRepairConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>weak</li>
<li>strong</li>
默认值：weak。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * CreateAgentWhiteModelTask返回参数结构体
 */
export interface CreateAgentWhiteModelTaskResponse {
  /**
   * <p>任务创建成功后，返回的任务ID。<br>调用查询接口，轮询获取任务进度及生成结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同步配音输出参数设置
 */
export interface SyncDubbingOutputOption {
  /**
   * <p>合成结果输出类型</p><p>枚举值：</p><ul><li>data： 音频base64编码</li><li>url： 音频url，有效期24小时</li></ul>
   */
  Type?: string
}

/**
 * CreateAIRecognitionTemplate请求参数结构体
 */
export interface CreateAIRecognitionTemplateRequest {
  /**
   * 视频内容识别模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 视频内容识别模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 人脸识别控制参数。
   */
  FaceConfigure?: FaceConfigureInfo
  /**
   * 文本全文识别控制参数。
   */
  OcrFullTextConfigure?: OcrFullTextConfigureInfo
  /**
   * 文本关键词识别控制参数。
   */
  OcrWordsConfigure?: OcrWordsConfigureInfo
  /**
   * 语音全文识别控制参数。
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfo
  /**
   * 语音翻译控制参数。
   */
  TranslateConfigure?: TranslateConfigureInfo
}

/**
 * DescribeTaskDetail请求参数结构体
 */
export interface DescribeTaskDetailRequest {
  /**
   * 视频处理任务的任务 ID。
   */
  TaskId: string
}

/**
 * 智能译制任务输入类型
 */
export interface AiAnalysisTaskDubbingInput {
  /**
   * <p>视频译制模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 视频编辑/合成任务画布信息。
 */
export interface ComposeCanvas {
  /**
   * 背景颜色对应的 RGB 参考值，取值格式： #RRGGBB，如 #F0F0F0 。 
默认值：#000000（黑色）。
   */
  Color?: string
  /**
   * 画布宽度，即输出视频的宽度，取值范围：0~ 3840，单位：px。  
默认值：0，表示和第一个视频宽度一致。
   */
  Width?: number
  /**
   * 画布高度，即输出视频的高度，取值范围：0~ 3840，单位：px。  
默认值：0，表示和第一个视频高度一致。
   */
  Height?: number
}

/**
 * 鉴黄结果信息
 */
export interface AiReviewPornTaskOutput {
  /**
   * 视频鉴黄评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 鉴黄结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 视频鉴黄结果标签，取值范围：
<li>porn：色情。</li>
<li>sexy：性感。</li>
<li>vulgar：低俗。</li>
<li>intimacy：亲密行为。</li>
   */
  Label?: string
  /**
   * 有涉黄嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewSegmentItem>
}

/**
 * 拆条任务输入类型
 */
export interface AiAnalysisTaskSegmentInput {
  /**
   * <p>拆条任务模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 视频（音频）理解输出内容结果信息
 */
export interface AiAnalysisTaskVideoComprehensionOutput {
  /**
   * 视频（音频）理解内容详情
   */
  VideoComprehensionAnalysisResult?: string
  /**
   * 视频（音频）理解扩展信息
   */
  VideoComprehensionExtInfo?: string
  /**
   * 视频分镜理解结果
   */
  VideoComprehensionResultList?: Array<VideoComprehensionResultItem>
}

/**
 * 语音全文识别结果。
 */
export interface AiRecognitionTaskAsrFullTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 语音全文识别任务输入信息。
   */
  Input?: AiRecognitionTaskAsrFullTextResultInput
  /**
   * 语音全文识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskAsrFullTextResultOutput
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * ModifyAIRecognitionTemplate返回参数结构体
 */
export interface ModifyAIRecognitionTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SourceLocation配置信息。
 */
export interface SourceLocationInfo {
  /**
   * <p>ID，唯一标识。</p>
   */
  Id?: string
  /**
   * <p>SourceLocation名称。</p>
   */
  Name?: string
  /**
   * <p>地域。</p>
   */
  Region?: string
  /**
   * <p>BaseUrl信息。</p>
   */
  BaseUrl?: string
  /**
   * <p>是否开启补片。</p>
   */
  SegmentDeliverEnable?: boolean
  /**
   * <p>补片配置。</p>
   */
  SegmentDeliverConf?: SegmentDeliverInfo
  /**
   * <p>绑定的直播source id列表。</p>
   */
  AttachedLiveSources?: Array<string>
  /**
   * <p>绑定的点播source id列表。</p>
   */
  AttachedVodSources?: Array<string>
  /**
   * <p>source location创建时间，Unix时间戳。</p>
   */
  CreateTime?: number
  /**
   * <p>source location最近一次修改时间，Unix时间戳。</p>
   */
  UpdateTime?: number
  /**
   * <p>是否开启package分发分片，默认开启。</p>
   */
  SegmentDeliverUsePackageEnable?: boolean
}

/**
 * DescribeStreamPackageLinearAssemblyUsage请求参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyUsageRequest {
  /**
   * 查询开始时间
   */
  StartTime?: string
  /**
   * 查询结束时间
   */
  EndTime?: string
  /**
   * 维度，可选值：summary对应false；detail 对应true
   */
  Dimension?: boolean
  /**
   * 要查询的频道ID列表
   */
  ChannelIds?: Array<string>
  /**
   * 要查询的频道类型，可选Basic/Standard；若为空，默认查询所有类型
   */
  ChannelTiers?: Array<string>
}

/**
 * 画面涉敏任务控制参数
 */
export interface PoliticalImgReviewTemplateInfo {
  /**
   * <p>画面涉敏任务开关，可选值：</p><li>ON：开启画面涉敏任务；</li><li>OFF：关闭画面涉敏任务。</li>
   */
  Switch: string
  /**
   * <p>画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>violation_photo：违规图标；</li><li>politician：涉敏人物；</li><li>entertainment：娱乐人物；</li><li>sport：体育人物；</li><li>entrepreneur：商业人物；</li><li>scholar：教育学者；</li><li>celebrity：知名人物；</li><li>military：军事人物。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 任务判断条件
 */
export interface ExecRulesTask {
  /**
   * 条件判断信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rules?: Array<Rules>
}

/**
 * 涉敏任务控制参数
 */
export interface PoliticalConfigureInfo {
  /**
   * 画面涉敏控制参数。
   */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfo
  /**
   * 语音涉敏控制参数。
   */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfo
  /**
   * 文本涉敏控制参数。
   */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfo
}

/**
 * ModifyAnimatedGraphicsTemplate请求参数结构体
 */
export interface ModifyAnimatedGraphicsTemplateRequest {
  /**
   * 转动图模板唯一标识。
   */
  Definition: number
  /**
   * 转动图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 动图格式，取值为 gif 和 webp。
   */
  Format?: string
  /**
   * 帧率，取值范围：[1, 30]，单位：Hz。
   */
  Fps?: number
  /**
   * 图片质量，取值范围：[1, 100]，默认值为 75。
   */
  Quality?: number
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * 查询输出的RTMP拉流URL信息。
 */
export interface DescribeOutputRTMPPullServerUrl {
  /**
   * RTMP拉流地址的tcUrl。
   */
  TcUrl: string
  /**
   * RTMP拉流地址的流key。
   */
  StreamKey: string
}

/**
 * ModifyStreamLinkSecurityGroup请求参数结构体
 */
export interface ModifyStreamLinkSecurityGroupRequest {
  /**
   * 安全组Id。
   */
  Id: string
  /**
   * 安全组名称，限制大小写、数字和下划线，长度[1, 32]，Region下唯一。
   */
  Name?: string
  /**
   * 白名单列表，最多10个。
   */
  Whitelist?: Array<string>
}

/**
 * 文本识别片段。
 */
export interface AiRecognitionTaskOcrWordsSegmentItem {
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * BatchProcessMedia请求参数结构体
 */
export interface BatchProcessMediaRequest {
  /**
   * <p>媒体处理的文件输入信息。</p>
   */
  InputInfo: Array<MediaInputInfo>
  /**
   * <p>媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。<br>注意：当InputInfo.Type为URL时，该参数是必填项，目前只支持COS输出</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理生成的文件输出的目标目录，必选以 / 开头和结尾，如<code>/movie/201907/</code>。<br>如果不填，表示与 InputInfo 中文件所在的目录一致。</p>
   */
  OutputDir?: string
  /**
   * <p>智能字幕</p>
   */
  SmartSubtitlesTask?: SmartSubtitlesTaskInput
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>任务流的优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。</p>
   */
  TasksPriority?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
  /**
   * <p>是否跳过元信息获取，可选值：<br>0：表示不跳过<br>1：表示跳过<br>默认值：0</p>
   */
  SkipMateData?: number
  /**
   * <p>执行模式，可选值：</p><li>Parallel: 并发执行</li><li>Serial: 串行执行</li>注意：默认并发执行。
   */
  TaskMode?: string
}

/**
 * 传输流日志信息。
 */
export interface FlowLogInfo {
  /**
   * <p>时间戳，单位为秒。</p>
   */
  Timestamp: number
  /**
   * <p>输入输出类型（input/output）。</p>
   */
  Type: string
  /**
   * <p>输入或输出Id。</p>
   */
  InputOutputId: string
  /**
   * <p>协议。</p>
   */
  Protocol: string
  /**
   * <p>事件代码。</p>
   */
  EventCode: string
  /**
   * <p>事件信息。</p>
   */
  EventMessage: string
  /**
   * <p>对端IP。</p>
   */
  RemoteIp: string
  /**
   * <p>对端端口。</p>
   */
  RemotePort: string
  /**
   * <p>主备通道，0为主通道，1为备通道。</p>
   */
  Pipeline: string
  /**
   * <p>输入或输出的名称。</p>
   */
  InputOutputName: string
}

/**
 * DeleteWordSamples返回参数结构体
 */
export interface DeleteWordSamplesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeImageTasks返回参数结构体
 */
export interface DescribeImageTasksResponse {
  /**
   * <p>符合过滤条件的记录总数。</p><p>单位：条</p>
   */
  TotalCount?: number
  /**
   * <p>翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空字符串，说明已无更多数据。</p>
   */
  ScrollToken?: string
  /**
   * <p>图片任务概要列表。</p>
   */
  TaskSet?: Array<ImageTaskInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteStreamLinkOutput返回参数结构体
 */
export interface DeleteStreamLinkOutputResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片增强参数
 */
export interface ImageEnhanceConfig {
  /**
   * 超分配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperResolution?: SuperResolutionConfig
  /**
   * 高级超分配置。
   */
  AdvancedSuperResolutionConfig?: AdvancedSuperResolutionConfig
  /**
   * 降噪配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: ImageDenoiseConfig
  /**
   * 综合增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageQualityEnhance?: ImageQualityEnhanceConfig
  /**
   * 色彩增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorEnhance?: ColorEnhanceConfig
  /**
   * 细节增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SharpEnhance?: SharpEnhanceConfig
  /**
   * 人脸增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FaceEnhance?: FaceEnhanceConfig
  /**
   * 低光照增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LowLightEnhance?: LowLightEnhanceConfig
}

/**
 * 媒体处理任务中的水印参数类型
 */
export interface WatermarkInput {
  /**
   * <p>水印模板 ID。</p>
   */
  Definition: number
  /**
   * <p>水印自定义参数，当 Definition 填 0 时有效。<br>该参数用于高度定制场景，建议您优先使用 Definition 指定水印参数。<br>水印自定义参数不支持截图打水印。</p>
   */
  RawParameter?: RawWatermarkParameter
  /**
   * <p>文字内容，长度不超过100个字符。仅当水印类型为文字水印时填写。<br>文字水印不支持截图打水印。</p>
   */
  TextContent?: string
  /**
   * <p>SVG 内容。长度不超过 2000000 个字符。仅当水印类型为 SVG 水印时填写。<br>SVG 水印不支持截图打水印。</p>
   */
  SvgContent?: string
  /**
   * <p>水印的起始时间偏移，单位：秒。不填或填0，表示水印从画面出现时开始显现。</p><li>不填或填0，表示水印从画面开始就出现；</li><li>当数值大于0时（假设为 n），表示水印从画面开始的第 n 秒出现；</li><li>当数值小于0时（假设为 -n），表示水印从离画面结束 n 秒前开始出现。</li>注：只用于视频场景，截图不支持。
   */
  StartTimeOffset?: number
  /**
   * <p>水印的结束时间偏移，单位：秒。</p><li>不填或填0，表示水印持续到画面结束；</li><li>当数值大于0时（假设为 n），表示水印持续到第 n 秒时消失；</li><li>当数值小于0时（假设为 -n），表示水印持续到离画面结束 n 秒前消失。</li>注：只用于视频场景，截图不支持。
   */
  EndTimeOffset?: number
}

/**
 * EnableWorkflow返回参数结构体
 */
export interface EnableWorkflowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVoice返回参数结构体
 */
export interface UpdateVoiceResponse {
  /**
   * <p>错误码，正确时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，正确时返回success</p>
   */
  Msg?: string
  /**
   * <p>更新后的音色信息</p>
   */
  Voice?: VoiceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 爆款复刻输出COS信息
 */
export interface CloneViralCosInfo {
  /**
   * <p>区域</p>
   */
  Region?: string
  /**
   * <p>COS桶</p>
   */
  Bucket?: string
  /**
   * <p>目录。空时默认根目录</p>
   */
  Dir?: string
}

/**
 * AI 样本管理，关键词输入信息。
 */
export interface AiSampleWordInfo {
  /**
   * 关键词，长度限制：20 个字符。
   */
  Keyword: string
  /**
   * 关键词标签
<li>数组长度限制：20 个标签；</li>
<li>单个标签长度限制：128 个字符。</li>
   */
  Tags?: Array<string>
}

/**
 * 转自适应码流信息
 */
export interface AdaptiveDynamicStreamingInfoItem {
  /**
   * 转自适应码流规格。
   */
  Definition?: number
  /**
   * 打包格式，可能为 HLS和 MPEG-DASH 两种。
   */
  Package?: string
  /**
   * 播放路径。
   */
  Path?: string
  /**
   * 自适应码流文件的存储位置。
   */
  Storage?: TaskOutputStorage
}

/**
 * CreateStreamLinkOutputInfo请求参数结构体
 */
export interface CreateStreamLinkOutputInfoRequest {
  /**
   * 传输流Id。
   */
  FlowId: string
  /**
   * 传输流的Output配置。
   */
  Output: CreateOutputInfo
}

/**
 * 视频编辑/合成任务 轨道信息。
 */
export interface ComposeMediaTrack {
  /**
   * 轨道类型，取值有：<ul><li>Video ：视频轨道。视频轨道可由以下元素组成：</li><ul><li>Video 元素</li><li>Image 元素</li><li>Transition 元素</li><li>Empty 元素</li></ul><li>Audio ：音频轨道。音频轨道可由以下元素组成：</li><ul><li>Audio 元素</li><li>Transition 元素</li><li>Empty 元素</li></ul><li>Title：文字轨道。文字轨道可由以下元素组成：</li><ul><li>Subtitle 元素</li></ul></ul>
   */
  Type: string
  /**
   * 轨道上的元素列表。
   */
  Items: Array<ComposeMediaItem>
}

/**
 * 用户自定义审核任务控制参数。
 */
export interface UserDefineConfigureInfoForUpdate {
  /**
   * 用户自定义人物审核控制参数。
   */
  FaceReviewInfo: UserDefineFaceReviewTemplateInfoForUpdate
  /**
   * 用户自定义语音审核控制参数。
   */
  AsrReviewInfo: UserDefineAsrTextReviewTemplateInfoForUpdate
  /**
   * 用户自定义文本审核控制参数。
   */
  OcrReviewInfo: UserDefineOcrTextReviewTemplateInfoForUpdate
}

/**
 * 文本违禁任务控制参数
 */
export interface ProhibitedOcrReviewTemplateInfo {
  /**
   * 文本违禁任务开关，可选值：
<li>ON：开启文本违禁任务；</li>
<li>OFF：关闭文本违禁任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 图标擦除配置
 */
export interface ImageEraseLogoConfig {
  /**
   * <p>能力配置开关，可选值：</p><li>ON：开启；</li><li>OFF：关闭。</li>默认值：ON。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * <p>需要擦除的多个框选区域，最多开启16个区域。<br>注意：此字段可能返回 null，表示取不到有效值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageAreaBoxes?: Array<ImageAreaBoxInfo>
  /**
   * <p>图片框选区域类型，可选值：</p><li>logo：图标；</li><li>text：文字；</li><li>watermark：水印；</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetectTypes?: Array<string>
  /**
   * <p>水印擦除能力档位，可选值：</p><p>枚举值：</p><ul><li>low： 快速擦除档位</li><li>mid： 擦除效果和速度均衡档位</li><li>high： 进阶擦除效果档位</li></ul><p>注意：根据擦除场景复杂度选择对应擦除档位。</p>
   */
  EraseStrength?: string
  /**
   * <p>擦除图像水印时，选择特定水印类型，可选值：</p><p>枚举值：</p><ul><li>corner_watermark： 擦除常规定点水印</li><li>tiled_watermark： 擦除全图平铺水印</li><li>auto_detect_type： 自动识别水印类型擦除</li><li>selected_watermark： 跳过自动擦除，按指定位置进行水印擦除</li></ul>
   */
  WatermarkType?: string
}

/**
 * ModifyStreamLinkInput请求参数结构体
 */
export interface ModifyStreamLinkInputRequest {
  /**
   * 流Id。
   */
  FlowId: string
  /**
   * 需要修改的Input信息。
   */
  Input: ModifyInput
}

/**
 * 编排视频审核任务结果类型
 */
export interface ScheduleReviewTaskResult {
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>审核任务的输入。</p>
   */
  Input?: AiContentReviewTaskInput
  /**
   * <p>审核任务的输出。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: Array<AiContentReviewResult>
  /**
   * <p>任务开始执行的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeginProcessTime?: string
  /**
   * <p>任务执行完毕的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
}

/**
 * ModifyStreamPackageSource请求参数结构体
 */
export interface ModifyStreamPackageSourceRequest {
  /**
   * Source Id。
   */
  Id: string
  /**
   * 修改后的名称。
   */
  Name?: string
  /**
   * 区分直播Live和点播VOD source类型。
   */
  Type?: string
  /**
   * source配置。
   */
  PackageConfs?: Array<SourcePackageConf>
  /**
   * ADS可以根据Source Tag信息，返回更精准的广告。
   */
  SourceTags?: Array<SourceTag>
}

/**
 * DescribeStreamLinkEventAttachedFlows返回参数结构体
 */
export interface DescribeStreamLinkEventAttachedFlowsResponse {
  /**
   * 流的配置信息列表。
   */
  Infos?: Array<DescribeFlow>
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTranscodeTemplate返回参数结构体
 */
export interface ModifyTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播流录制结果
 */
export interface LiveStreamRecordResultInfo {
  /**
   * 录制是否结束。
0：录制未结束，返回单个文件结果
1：录制结束，返回所有录制文件结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecordOver?: number
  /**
   * 文件列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileResults?: Array<LiveRecordFile>
}

/**
 * 规则条件配置。
 */
export interface RuleConditionItem {
  /**
   * 质检项条件对应的Key。
   */
  Key?: string
  /**
   * 条件对应的Value。
   */
  Value?: string
}

/**
 * 视频编辑/合成任务 样式信息。
 */
export interface ComposeStyles {
  /**
   * 样式 Id，用于和轨道元素中的样式关联。
注意：允许字母、数字、-、_ 组合，最长 32 字符。
   */
  Id: string
  /**
   * 样式类型，取值有：
<li>Subtitle：字幕样式。</li>
   */
  Type: string
  /**
   * 字幕样式信息，当 Type = Subtitle 时有效。
   */
  Subtitle?: ComposeSubtitleStyle
}

/**
 * 表情识别参数配置
 */
export interface ExpressionConfigInfo {
  /**
   * 表情识别任务开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * CreateLiveRecordTemplate请求参数结构体
 */
export interface CreateLiveRecordTemplateRequest {
  /**
   * HLS配置参数，和MP4Configure需要二选一必填。
   */
  HLSConfigure?: HLSConfigureInfo
  /**
   * MP4配置参数，和HLSConfigure需要二选一必填。
   */
  MP4Configure?: MP4ConfigureInfo
  /**
   * 录制模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。不填时默认值为video。
   */
  RecordType?: string
}

/**
 * CreateContentReviewTemplate请求参数结构体
 */
export interface CreateContentReviewTemplateRequest {
  /**
   * 内容审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 内容审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 鉴黄任务控制参数。
   */
  PornConfigure?: PornConfigureInfo
  /**
   * 涉暴任务控制参数。
   */
  TerrorismConfigure?: TerrorismConfigureInfo
  /**
   * 涉敏任务控制参数。
   */
  PoliticalConfigure?: PoliticalConfigureInfo
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
注意：此参数尚未支持。
   */
  ProhibitedConfigure?: ProhibitedConfigureInfo
  /**
   * 用户自定义内容审核控制参数。
   */
  UserDefineConfigure?: UserDefineConfigureInfo
}

/**
 * CreateVideoRedrawTask返回参数结构体
 */
export interface CreateVideoRedrawTaskResponse {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 对视频转自适应码流的输入参数类型
 */
export interface AdaptiveDynamicStreamingTaskInput {
  /**
   * <p>转自适应码流模板 ID。</p>
   */
  Definition: number
  /**
   * <p>水印列表，支持多张图片或文字水印，最大可支持 10 张。</p>
   */
  WatermarkSet?: Array<WatermarkInput>
  /**
   * <p>数字水印参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlindWatermark?: BlindWatermarkInput
  /**
   * <p>转自适应码流后文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>转自适应码流后，manifest 文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：{inputName}_adaptiveDynamicStreaming_{definition}.{format}。
   */
  OutputObjectPath?: string
  /**
   * <p>转自适应码流后，子流文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：<code>{inputName}_adaptiveDynamicStreaming_{definition}_{subStreamNumber}.{format}</code>。</p>
   */
  SubStreamObjectName?: string
  /**
   * <p>转自适应码流（仅 HLS）后，分片文件的输出路径，只能为相对路径。如果不填，则默认为相对路径：<code>{inputName}_adaptiveDynamicStreaming_{definition}_{subStreamNumber}_{segmentNumber}.{format}</code>。</p>
   */
  SegmentObjectName?: string
  /**
   * <p>外挂字幕功能，指定要插入的字幕文件。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddOnSubtitles?: Array<AddOnSubtitle>
  /**
   * <p>Drm信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DrmInfo?: DrmInfo
  /**
   * <p>自适应转码模板类型：<br>Common：音视频类型<br>PureAudio：纯音频类型</p>
   */
  DefinitionType?: string
  /**
   * <p>硬字幕（压制字幕）功能，指定字幕来源、字体大小、位置等字幕参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleTemplate?: SubtitleTemplate
  /**
   * <p>转码参数扩展字段</p>
   */
  StdExtInfo?: string
  /**
   * <p>指定pts时间的帧设为关键帧，并切片。单位毫秒（允许相对偏差&lt;=1ms）。当同时指定gop和切片时长时，会共同作用。注意需开启RawPts，保持帧率随源，并确保传入的pts时间在源中是有对应帧的。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeyPTSList?: Array<number | bigint>
  /**
   * <p>外挂音频功能，指定要插入的音频文件。</p>
   */
  AddOnAudios?: Array<AddOnAudio>
  /**
   * <p>非空时直接替换模板的 StreamInfos 字段，字段格式与创建自适应模板时的 StreamInfos 完全一致</p>
   */
  StdExtStreamInfos?: Array<AdaptiveStreamTemplate>
}

/**
 * ModifyQualityControlTemplate请求参数结构体
 */
export interface ModifyQualityControlTemplateRequest {
  /**
   * 媒体质检模板唯一标识。
   */
  Definition: number
  /**
   * 媒体质检模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 媒体质检配置参数。
   */
  QualityControlItemSet?: Array<QualityControlItemConfig>
  /**
   * 录制文件格式。可选值：
<li>PNG: PNG图片</li>
   */
  RecordFormat?: string
  /**
   * 媒体质检抽检策略。
   */
  Strategy?: QualityControlStrategy
}

/**
 * DescribeImageSpriteTemplates返回参数结构体
 */
export interface DescribeImageSpriteTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 雪碧图模板详情列表。
   */
  ImageSpriteTemplateSet?: Array<ImageSpriteTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实时流状态查询的通用状态信息。
 */
export interface FlowRealtimeStatusCommon {
  /**
   * 当前连接状态，Connected|Waiting|Idle。
   */
  State: string
  /**
   * 连接模式，Listener|Caller。
   */
  Mode: string
  /**
   * 已连接时长，单位为ms。
   */
  ConnectedTime: number
  /**
   * 实时码率，单位为bps。
   */
  Bitrate: number
  /**
   * 重试次数。
   */
  Reconnections: number
}

/**
 * 任务的事件通知配置。
 */
export interface TaskNotifyConfig {
  /**
   * <p>通知类型，可选值：</p><li>CMQ：已下线，建议切换到TDMQ-CMQ</li><li>TDMQ-CMQ：消息队列</li><li>URL：指定URL时HTTP回调推送到 NotifyUrl 指定的地址，回调协议http+json，包体内容同解析事件通知接口的输出参数 </li><li>SCF：不推荐使用，需要在控制台额外配置SCF</li><li>AWS-SQS：AWS 队列，只适用于 AWS 任务，且要求同区域</li><font color="red"> 注：不填或为空时默认 TDMQ-CMQ，如需采用其他类型需填写对应类型值；如果使用TDMQ-CMQ消息队列，任务回包过大可能会写入队列失败 </font>
   */
  NotifyType?: string
  /**
   * <p>工作流通知的模式，可取值有 Finish 和 Change，不填代表 Finish。</p>
   */
  NotifyMode?: string
  /**
   * <p>HTTP回调地址，NotifyType为URL时必填。</p>
   */
  NotifyUrl?: string
  /**
   * <p>CMQ或TDMQ-CMQ 的模型，有 Queue 和 Topic 两种。</p>
   */
  CmqModel?: string
  /**
   * <p>CMQ或TDMQ-CMQ 的园区，如 sh，bj 等。</p>
   */
  CmqRegion?: string
  /**
   * <p>当模型为 Topic 时有效，表示接收事件通知的 CMQ 或 TDMQ-CMQ 的主题名。</p>
   */
  TopicName?: string
  /**
   * <p>当模型为 Queue 时有效，表示接收事件通知的 CMQ 或 TDMQ-CMQ 的队列名。</p>
   */
  QueueName?: string
  /**
   * <p>AWS SQS 回调，NotifyType为 AWS-SQS 时必填。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AwsSQS?: AwsSQS
  /**
   * <p>用于生成回调签名的key。</p>
   */
  NotifyKey?: string
}

/**
 * UpdateProject返回参数结构体
 */
export interface UpdateProjectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 人脸增强配置
 */
export interface FaceEnhanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 强度，取值范围：0.0~1.0。
默认：0.0。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Intensity?: number
}

/**
 * 直播 AI 内容审核图片鉴黄结果
 */
export interface LiveStreamAiReviewImagePornResult {
  /**
   * 嫌疑片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 嫌疑片段结束的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 嫌疑片段涉黄分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴黄结果建议，取值范围：
<li>pass</li>
<li>review</li>
<li>block</li>
   */
  Suggestion?: string
  /**
   * 视频鉴黄结果标签，取值范围：
<li>porn：色情。</li>
<li>sexy：性感。</li>
<li>vulgar：低俗。</li>
<li>intimacy：亲密行为。</li>
   */
  Label?: string
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * DeleteProject请求参数结构体
 */
export interface DeleteProjectRequest {
  /**
   * <p>项目id</p>
   */
  ProjectId: string
}

/**
 * 智能按帧标签任务输入类型
 */
export interface AiAnalysisTaskFrameTagInput {
  /**
   * <p>视频智能按帧标签模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 按帧标签片段列表
 */
export interface MediaAiAnalysisFrameTagSegmentItem {
  /**
   * 按帧标签起始的偏移时间。
   */
  StartTimeOffset?: number
  /**
   * 按帧标签结束的偏移时间。
   */
  EndTimeOffset?: number
  /**
   * 时间片段内的标签列表。
   */
  TagSet?: Array<MediaAiAnalysisFrameTagItem>
}

/**
 * 语音关键词识别结果。
 */
export interface AiRecognitionTaskAsrWordsResultItem {
  /**
   * 语音关键词。
   */
  Word?: string
  /**
   * 语音关键词出现的时间片段列表。
   */
  SegmentSet?: Array<AiRecognitionTaskAsrWordsSegmentItem>
}

/**
 * DescribeStreamLinkRegions请求参数结构体
 */
export type DescribeStreamLinkRegionsRequest = null

/**
 * 图片基础转换能力
 */
export interface ImageTransformConfig {
  /**
   * 图片缩放配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageResize?: ImageResizeConfig
}

/**
 * ModifySmartEraseTemplate请求参数结构体
 */
export interface ModifySmartEraseTemplateRequest {
  /**
   * <p>智能擦除模板唯一标识</p>
   */
  Definition: number
  /**
   * <p>智能擦除模板名称长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>智能擦除模板描述信息长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType?: string
  /**
   * <p>字幕擦除配置，EraseType取subtitle或者EraseType不填，对应模板原EraseType为subtitle时生效。</p>
   */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置，EraseType取watermark或者EraseType不填，对应模板原EraseType为watermark时生效。</p>
   */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置，EraseType取privacy或者EraseType不填，对应模板原EraseType为privacy时生效。</p>
   */
  ErasePrivacyConfig?: SmartErasePrivacyConfig
}

/**
 * 描述 URL 的完整信息
 */
export interface StreamUrlDetail {
  /**
   * 会描述运营商信息等
   */
  Label?: string
  /**
   * URL
   */
  Url?: string
  /**
   * Playback: 拉流播放地址； RelayDestination：转推目的地址；SourceCaptureUrl：回源拉流地址；IngestEndpoint：推流地址
   */
  Type?: string
}

/**
 * ModifyStreamLinkInput返回参数结构体
 */
export interface ModifyStreamLinkInputResponse {
  /**
   * 修改后的Input信息。
   */
  Info?: DescribeInput
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体处理 VOD输出对象信息。
 */
export interface VODOutputStorage {
  /**
   * <p>媒体处理生成的文件输出的目标 <em>Bucket ID</em></p>
   */
  Bucket?: string
  /**
   * <p>媒体处理生成的文件输出的目标 Bucket 的园区</p>
   */
  Region?: string
  /**
   * <p>点播应用Id</p>
   */
  SubAppId?: number
  /**
   * <p>任务输出是否使用VOD标准版。<br>注意：不填表示使用VOD专业版。</p><p>枚举值：</p><ul><li>0： 不使用VOD标准版</li><li>1： 使用VOD标准版</li></ul>
   */
  VodBasic?: number
  /**
   * <p>vod区域。<br>注意：对vod区域没有特殊要求的可以不填</p>
   */
  AccessRegion?: string
}

/**
 * 片头片尾参数
 */
export interface HeadTailParameter {
  /**
   * 片头列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeadSet?: Array<MediaInputInfo>
  /**
   * 片尾列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TailSet?: Array<MediaInputInfo>
}

/**
 * DescribeStreamLinkFlowMediaStatistics请求参数结构体
 */
export interface DescribeStreamLinkFlowMediaStatisticsRequest {
  /**
   * 传输流ID。
   */
  FlowId: string
  /**
   * 输入或输出类型，可选[input|output]。
   */
  Type: string
  /**
   * 输入或输出Id。
   */
  InputOutputId: string
  /**
   * 主通道或备通道，可选[0|1]。
   */
  Pipeline: string
  /**
   * 查询间隔，可选[5s|1min|5min|15min]。
   */
  Period: string
  /**
   * 统计的开始时间，默认为前一小时，最多支持查询近7天。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  StartTime: string
  /**
   * 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  EndTime: string
  /**
   * 对端客户端或者服务端的IP地址
   */
  RemoteIp?: string
}

/**
 * DescribeTaskDetail返回参数结构体
 */
export interface DescribeTaskDetailResponse {
  /**
   * 任务类型，目前取值有：<li>WorkflowTask：视频工作流处理任务。</li><li>EditMediaTask：视频编辑任务。</li><li>LiveStreamProcessTask：直播流处理任务。</li><li>ScheduleTask：编排处理任务。</li><li>EvaluationTask：评测任务。</li>
   */
  TaskType?: string
  /**
   * 任务状态，取值：
<li>WAITING：等待中；</li>
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 任务的创建时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  FinishTime?: string
  /**
   * 视频编辑任务信息，仅当 TaskType 为 EditMediaTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EditMediaTask?: EditMediaTask
  /**
   * 视频处理任务信息，仅当 TaskType 为 WorkflowTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WorkflowTask?: WorkflowTask
  /**
   * 直播流处理任务信息，仅当 TaskType 为 LiveStreamProcessTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveStreamProcessTask?: LiveStreamProcessTask
  /**
   * 提取数字水印任务信息，仅当 TaskType 为 ExtractBlindWatermark，该字段有值。
   */
  ExtractBlindWatermarkTask?: ExtractBlindWatermarkTask
  /**
   * 任务的事件通知信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * 任务流的优先级，取值范围为 [-10, 10]。
   */
  TasksPriority?: number
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长50个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长1000个字符。
   */
  SessionContext?: string
  /**
   * 扩展信息字段，仅用于特定场景。
   */
  ExtInfo?: string
  /**
   * 编排处理任务信息，仅当 TaskType 为 ScheduleTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleTask?: ScheduleTask
  /**
   * 直播编排处理任务信息，仅当 TaskType 为 LiveScheduleTask，该字段有值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveScheduleTask?: LiveScheduleTask
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能译制结果类型
 */
export interface AiAnalysisTaskDubbingResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能译制任务输入。
   */
  Input?: AiAnalysisTaskDubbingInput
  /**
   * 智能译制任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskDubbingOutput
}

/**
 * program播放配置。
 */
export interface PlaybackInfo {
  /**
   * <p>program持续时间，单位毫秒，直播有效。</p>
   */
  Duration?: number
  /**
   * <p>program启动方式，直播只支持Absolute，点播还支持Relative。</p>
   */
  TransitionType?: string
  /**
   * <p>unix时间戳，Absolute场景下program的开始执行时间。</p>
   */
  StartTime?: number
  /**
   * <p>和所选program的插入顺序关系，分After和Before。</p>
   */
  RelativePosition?: string
  /**
   * <p>所选的插入参考program id。</p>
   */
  RelativeProgramId?: string
  /**
   * <p>垫片配置。</p>
   */
  ClipRangeConf?: ClipRangeInfo
  /**
   * <p>RelativeProgramName。</p>
   */
  RelativeProgramName?: string
}

/**
 * DeleteImageSpriteTemplate请求参数结构体
 */
export interface DeleteImageSpriteTemplateRequest {
  /**
   * 雪碧图模板唯一标识。
   */
  Definition: number
}

/**
 * 直播编排直播录制任务结果类型
 */
export interface LiveScheduleLiveRecordTaskResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCode?: number
  /**
   * 错误信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Message?: string
  /**
   * 直播录制任务的输入。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Input?: LiveRecordTaskInput
  /**
   * 直播录制任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: LiveRecordResult
  /**
   * 任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeginProcessTime?: string
  /**
   * 任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
}

/**
 * 翻译结果。
 */
export interface SmartSubtitleTaskTransTextResultOutput {
  /**
   * <p>翻译片段列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentSet?: Array<SmartSubtitleTaskTransTextSegmentItem>
  /**
   * <p>字幕文件地址。</p>
   */
  SubtitlePath?: string
  /**
   * <p>智能字幕结果存储信息。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>字幕文件路径。</p>
   */
  Path?: string
  /**
   * <p>多语言翻译时返回翻译结果。</p>
   */
  SubtitleResults?: Array<SubtitleTransResultItem>
}

/**
 * AI 样本管理，处理失败的人脸信息
 */
export interface AiSampleFailFaceInfo {
  /**
   * 对应入参 FaceContents 中错误图片下标，从 0 开始。
   */
  Index?: number
  /**
   * 错误码，取值：
<li>0：成功；</li>
<li>其他：失败。</li>
   */
  ErrCode?: number
  /**
   * 错误描述。
   */
  Message?: string
}

/**
 * 用户自定义人物审核任务控制参数。
 */
export interface UserDefineFaceReviewTemplateInfoForUpdate {
  /**
   * 用户自定义人物审核任务开关，可选值：
<li>ON：开启自定义人物审核任务；</li>
<li>OFF：关闭自定义人物审核任务。</li>
   */
  Switch?: string
  /**
   * 用户自定义人物过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 查询输入的RTMP配置信息。
 */
export interface DescribeInputRTMPSettings {
  /**
   * RTMP的推流路径。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppName: string
  /**
   * RTMP的推流StreamKey。
RTMP的推流地址拼接规则为：rtmp://Ip:1935/AppName/StreamKey
   */
  StreamKey: string
}

/**
 * CreateProcessImageTemplate返回参数结构体
 */
export interface CreateProcessImageTemplateResponse {
  /**
   * 图片处理模板唯一标识
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Query 返回的单个产物文件
 */
export interface File3D {
  /**
   * <p>文件类型</p><p>枚举值：</p><ul><li>OBJ： 3D 通用交换格式（Wavefront OBJ）</li><li>OBJ_ZIP： OBJ 打包 ZIP（内含 obj、mtl 与贴图）</li><li>GLB： glTF 2.0 二进制</li><li>FBX： Autodesk FBX，仅 Submit 指定 ResultFormat=FBX 时返回</li></ul>
   */
  Type?: string
  /**
   * <p>文件下载 URL（临时签名，TTL 一般 24h）。若 Submit 传了 StoreCosParam 或默认转存成功，会改写为转存后的 COS URL。</p>
   */
  Url?: string
  /**
   * <p>预览图 URL（若有）。OBJ / GLB 主产物会携带；FBX / OBJ_ZIP 不携带。转存后同样会改写为 COS URL。</p>
   */
  PreviewImageUrl?: string
}

/**
 * 爆款复刻模特形象
 */
export interface CloneViralPersona {
  /**
   * <p>模特性别。male/female/any</p>
   */
  Gender?: string
  /**
   * <p>年龄段。teenager/youth/middle_aged/senior</p>
   */
  Age?: string
  /**
   * <p>外观特征。caucasian/asian/latino/african/middle_eastern</p>
   */
  Ethnicity?: string
  /**
   * <p>体型。slim / standard / athletic / chubby</p>
   */
  BodyType?: string
  /**
   * <p>人物图片</p>
   */
  Images?: Array<string>
}

/**
 * 参考音频信息。
 */
export interface AigcVideoReferenceAudioInfo {
  /**
   * <p>参考音频URL信息。需外网可访问。</p>
   */
  AudioUrl?: string
}

/**
 * DeleteProcessImageTemplate返回参数结构体
 */
export interface DeleteProcessImageTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamLinkSecurityGroups请求参数结构体
 */
export type DescribeStreamLinkSecurityGroupsRequest = null

/**
 * 查询AIGC任务列表过滤条件
 */
export interface QueryTaskFilter {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务类型</p><p>枚举值：</p><ul><li>RedrawVideo： 视频重绘</li><li>AIDrama： AI漫剧</li><li>DocGenVideo： 文档生视频</li><li>FissionVideo： 视频裂变</li></ul>
   */
  TaskType?: string
  /**
   * <p>任务状态</p>
   */
  TaskStatus?: string
  /**
   * <p>分辨率</p>
   */
  Resolution?: string
  /**
   * <p>宽高比</p>
   */
  Ratio?: string
  /**
   * <p>任务执行模式</p><p>枚举值：</p><ul><li>auto： 直接生成</li><li>phased： 确认后再生成</li></ul>
   */
  ExecuteMode?: string
  /**
   * <p>裂变任务视频类型过滤: ugc、talk、display、unboxing、reaction</p><p>枚举值：</p><ul><li>ugc： UGC种草</li><li>talk： 产品口播</li><li>display： 产品展示</li><li>unboxing： 开箱分享</li><li>reaction： 反应展示</li></ul>
   */
  VideoType?: string
  /**
   * <p>模型类型</p><p>枚举值：</p><ul><li>standard： 标准版</li><li>flagship： 高级版</li></ul>
   */
  ModelTier?: string
}

/**
 * 文本全文本识别任务控制参数
 */
export interface OcrFullTextConfigureInfoForUpdate {
  /**
   * 文本全文识别任务开关，可选值：
<li>ON：开启智能文本全文识别任务；</li>
<li>OFF：关闭智能文本全文识别任务。</li>
   */
  Switch?: string
}

/**
 * 字幕压制模块字幕排列配置
 */
export interface SubtitleLayoutConfig {
  /**
   * 字幕排列配置开关，0关闭，1开启，默认0
   */
  SubtitleLayoutConfigSwitch?: number
  /**
   * 行间距。正整数。
- 代表像素值时， [0, 1000]。
- 代表百分数时，[0, 100]。不填默认0。

   */
  LineSpacing?: number
  /**
   * LineSpacing单位，0 像素，1百分比，默认为0，像素

   */
  LineSpacingUnit?: number
  /**
   * 对齐方式，取值：top: 顶部对齐，字幕顶部按位置固定，底部随行数变化。bottom: 底部对齐，字幕底部按位置固定，顶部随行数变化。不填默认底部对齐。

   */
  Alignment?: string
}

/**
 * 自定义水印规格参数。
 */
export interface RawWatermarkParameter {
  /**
   * 水印类型，可选值：
<li>image：图片水印。</li>
   */
  Type: string
  /**
   * 原点位置，可选值：
<li>TopLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角。</li>
<li>TopRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；</li>
<li>BottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；</li>
<li>BottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下角。</li>
默认值：TopLeft。
   */
  CoordinateOrigin?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。</li>
默认值：0px。
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。</li>
默认值：0px。
   */
  YPos?: string
  /**
   * 图片水印模板，当 Type 为 image，该字段必填。当 Type 为 text，该字段无效。
   */
  ImageTemplate?: RawImageWatermarkInput
}

/**
 * 传输流的SRT质量数据。
 */
export interface FlowSRTInfo {
  /**
   * 时间戳，单位是秒。
   */
  Timestamp: number
  /**
   * 发送丢包率。
   */
  SendPacketLossRate: number
  /**
   * 发送重传率。
   */
  SendRetransmissionRate: number
  /**
   * 接收丢包率。
   */
  RecvPacketLossRate: number
  /**
   * 接收重传率。
   */
  RecvRetransmissionRate: number
  /**
   * 与对端的RTT时延。
   */
  RTT: number
  /**
   * 标志同一次推流。
   */
  SessionId: string
  /**
   * 发送弃包数。
   */
  SendPacketDropNumber: number
  /**
   * 接收弃包数。
   */
  RecvPacketDropNumber: number
}

/**
 * 文本全文识别输入。
 */
export interface AiRecognitionTaskOcrFullTextResultInput {
  /**
   * 文本全文识别模板 ID。
   */
  Definition?: number
}

/**
 * 图片缩放配置
 */
export interface ImageResizeConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启</li>
<li>OFF：关闭</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 输出图片模式，可选模式：
<li>percent: 指定缩放倍率，可以为小数</li>
<li>mfit: 缩放至指定宽高的较大矩形</li>
<li>lfit: 缩放至指定宽高的较小矩形</li>
<li>fill: 缩放至指定宽高的较大矩形，并居中裁剪指定宽高</li>
<li>pad: 缩放至指定宽高的较小矩形，并填充到指定宽高</li>
<li>fixed: 缩放至固定宽高，强制缩放</li>
默认值：percent。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mode?: string
  /**
   * 缩放倍率，可以为小数，当Mode为percent时使用。

默认值：1.0。
取值范围：[0.1，10.0]
注意：此字段可能返回 null，表示取不到有效值。
   */
  Percent?: number
  /**
   * 目标图片宽度。

取值范围：[1，16384]。
注意：此字段在Mode非percent时优先使用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Width?: number
  /**
   * 目标图片高度。

取值范围：[1，16384]。
注意：此字段在Mode非percent时优先使用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Height?: number
  /**
   * 目标图片长边。

取值范围：[1，16384]。
注意：此字段在Mode非percent且未配置Width和Height时使用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LongSide?: number
  /**
   * 目标图片短边。

取值范围：[1，16384]。
注意：此字段在Mode非percent且未配置Width和Height时使用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShortSide?: number
}

/**
 * token 的用量
 */
export interface TokensUsage {
  /**
   * <p>输入token量</p>
   */
  InputTokens?: number
  /**
   * <p>输出token量</p>
   */
  OutputTokens?: number
  /**
   * <p>总token量，一般是输入+输出</p>
   */
  TotalTokens?: number
}

/**
 * 音色属性
 */
export interface VoiceProfile {
  /**
   * <p>音色名</p>
   */
  Name?: string
  /**
   * <p>音色描述</p>
   */
  Description?: string
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男性</li><li>female： 女性</li><li>unknown： 未知</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄</p><p>枚举值：</p><ul><li>child： 儿童</li><li>teenager： 少年</li><li>youth： 青年</li><li>middle_aged： 中年</li><li>senior： 老年</li><li>unknown： 未知</li></ul>
   */
  Age?: string
  /**
   * <p>语言，当前支持：<br>zh 中文 (Chinese)<br>en 英语 (English)<br>ja 日语 (Japanese)<br>de 德语 (German)<br>fr 法语 (French)<br>ko 韩语 (Korean)<br>ru 俄语 (Russian)<br>uk 乌克兰语 (Ukrainian)<br>pt 葡萄牙语 (Portuguese)<br>it 意大利语 (Italian)<br>es 西班牙语 (Spanish)<br>id 印度尼西亚语 (Indonesian)<br>nl 荷兰语 (Dutch)<br>tr 土耳其语 (Turkish)<br>fil 菲律宾语 (Filipino)<br>ms 马来语 (Malay)<br>el 希腊语 (Greek)<br>fi 芬兰语 (Finnish)<br>hr 克罗地亚语 (Croatian)<br>sk 斯洛伐克语 (Slovak)<br>pl 波兰语 (Polish)<br>sv 瑞典语 (Swedish)<br>hi 印地语 (Hindi)<br>bg 保加利亚语 (Bulgarian)<br>ro 罗马尼亚语 (Romanian)<br>ar 阿拉伯语 (Arabic)<br>cs 捷克语 (Czech)<br>da 丹麦语 (Danish)<br>ta 泰米尔语 (Tamil)<br>hun 匈牙利语（Hungarian）<br>vi 越南语（Vietnamese）<br>no 挪威语（Norwegian）<br>yue 粤语（Cantonese）<br>th 泰语（Thai）<br>he 希伯来语（Hebrew）<br>ca 加泰罗尼亚语（Catalan）<br>nn 尼诺斯克语（Nynorsk）<br>af 阿非利卡语（Afrikaans）<br>fa 波斯语（Persian）<br>sl 斯洛文尼亚语（Slovenian）</p>
   */
  Languages?: Array<string>
  /**
   * <p>标签</p>
   */
  Labels?: Array<string>
  /**
   * <p>使用场景</p>
   */
  Scenes?: Array<string>
}

/**
 * 字幕压制模块文字描边配置
 */
export interface SubtitleOutlineConfig {
  /**
   * <p>文字描边配置开关，0关闭，1开启，默认0</p>
   */
  SubtitleOutlineConfigSwitch?: number
  /**
   * <p>描边宽度，默认单位像素，底层默认值为源视频高度的0.3%</p>
   */
  OutlineWidth?: number
  /**
   * <p>描边宽度单位，0 像素，1百分比，默认为0，像素</p>
   */
  OutlineWidthUnit?: number
  /**
   * <p>描边颜色。6位16进制RGB。不填默认黑色。</p>
   */
  OutlineColor?: string
  /**
   * <p>描边透明度。(0，1] 正浮点数。不填默认1，完全不透明</p>
   */
  OutlineAlpha?: number
}

/**
 * 智能分镜拆解配置。
 */
export interface AiStoryboardConfig {
  /**
   * <p>能力配置开关，可选值：  ON：开启； OFF：关闭。 默认值：ON。</p>
   */
  Switch?: string
  /**
   * <p>指定提取的分镜图的序号，从0开始计数，不填写则返回所有分镜图。</p>
   */
  ProcessIndex?: number
}

/**
 * DeleteStreamLinkEvent返回参数结构体
 */
export interface DeleteStreamLinkEventResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageSourceAlerts请求参数结构体
 */
export interface DescribeStreamPackageSourceAlertsRequest {
  /**
   * Source ID。
   */
  SourceId: string
  /**
   * 查询开始时间，Unix时间戳，支持最近七天的查询。
   */
  StartTime?: number
  /**
   * 查询结束时间，Unix时间戳，支持最近七天的查询。
   */
  EndTime?: number
}

/**
 * DescribeTasks返回参数结构体
 */
export interface DescribeTasksResponse {
  /**
   * 任务概要列表。
   */
  TaskSet?: Array<TaskSimpleInfo>
  /**
   * 翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空字符串，说明已无更多数据。
   */
  ScrollToken?: string
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyImageSpriteTemplate请求参数结构体
 */
export interface ModifyImageSpriteTemplateRequest {
  /**
   * <p>雪碧图模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p>雪碧图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Width?: number
  /**
   * <p>雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>采样类型，取值：</p><li>Percent：按百分比。</li><li>Time：按时间间隔。</li>
   */
  SampleType?: string
  /**
   * <p>采样间隔。</p><li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li><li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval?: number
  /**
   * <p>雪碧图中小图的行数。</p>
   */
  RowCount?: number
  /**
   * <p>雪碧图中小图的列数。</p>
   */
  ColumnCount?: number
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>默认值：black 。
   */
  FillType?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>图片格式，取值可以为 jpg、png、webp。</p>
   */
  Format?: string
}

/**
 * CreateStreamPackageSource返回参数结构体
 */
export interface CreateStreamPackageSourceResponse {
  /**
   * Source信息。
   */
  Info?: SourceInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 人脸识别输入。
 */
export interface AiRecognitionTaskFaceResultInput {
  /**
   * 人脸识别模板 ID。
   */
  Definition?: number
}

/**
 * EditMedia请求参数结构体
 */
export interface EditMediaRequest {
  /**
   * <p>输入的视频文件信息。</p>
   */
  FileInfos: Array<EditMediaFileInfo>
  /**
   * <p>媒体处理输出文件的目标存储。</p>
   */
  OutputStorage: TaskOutputStorage
  /**
   * <p>媒体处理输出文件的目标路径。</p><p>注意：对于复杂合成任务，路径中的文件名只可为数字、字母、-、_ 的组合，最长 64 个字符。</p>
   */
  OutputObjectPath: string
  /**
   * <p>【剪辑】任务生成的文件配置。</p>
   */
  OutputConfig?: EditMediaOutputConfig
  /**
   * <p>【合成】任务配置。</p><p>注意：当其不为空时，认为是合成任务，否则按剪辑任务处理。</p>
   */
  ComposeConfig?: ComposeMediaConfig
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>任务优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。</p>
   */
  TasksPriority?: number
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为帐号主资源ID。</p>
   */
  ResourceId?: string
}

/**
 * 涉敏信息
 */
export interface AiReviewPoliticalTaskOutput {
  /**
   * 视频涉敏评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 涉敏结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 视频涉敏结果标签。内容审核模板[画面涉敏任务控制参数](https://cloud.tencent.com/document/api/862/37615#AiReviewPoliticalTaskOutput)里 LabelSet 参数与此参数取值范围的对应关系：
violation_photo：
<li>violation_photo：违规图标。</li>
其他（即 politician/entertainment/sport/entrepreneur/scholar/celebrity/military）：
<li>politician：涉敏人物。</li>
   */
  Label?: string
  /**
   * 有涉敏嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewPoliticalSegmentItem>
}

/**
 * ModifyStreamLinkFlow请求参数结构体
 */
export interface ModifyStreamLinkFlowRequest {
  /**
   * 流Id。
   */
  FlowId: string
  /**
   * 需要修改的流名称。
   */
  FlowName: string
}

/**
 * 内容审核涉敏任务结果类型
 */
export interface AiReviewTaskPoliticalResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核涉敏任务输入。
   */
  Input?: AiReviewPoliticalTaskInput
  /**
   * 内容审核涉敏任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPoliticalTaskOutput
}

/**
 * 字幕OCR提取框选区域配置
 */
export interface SelectingSubtitleAreasConfig {
  /**
   * 自动选择自定义区域。
对选定区域，利用AI模型自动检测其中存在的选择目标并提取。
   */
  AutoAreas?: Array<EraseArea>
  /**
   * 示例视频或图片的宽，单位像素值
   */
  SampleWidth?: number
  /**
   * 示例视频或图片的高，单位像素值
   */
  SampleHeight?: number
}

/**
 * 美颜效果配置项
 */
export interface BeautyEffectItemConfig {
  /**
   * 类型名称。取值如下：
<li>Whiten：美白</li>
<li>BlackAlpha1：美黑</li>
<li>BlackAlpha2：较强美黑</li>
<li>FoundationAlpha2：美白-粉白</li>
<li>Clear：清晰度</li>
<li>Sharpen：锐化</li>
<li>Smooth：磨皮</li>
<li>BeautyThinFace：瘦脸</li>
<li>NatureFace：自然脸型</li>
<li>VFace：V脸</li>
<li>EnlargeEye：大眼</li>
<li>EyeLighten：亮眼</li>
<li>RemoveEyeBags：祛眼袋</li>
<li>ThinNose：瘦鼻</li>
<li>RemoveLawLine：祛法令纹</li>
<li>CheekboneThin：瘦颧骨</li>
<li>FaceFeatureLipsLut：口红</li>
<li>ToothWhiten：牙齿美白</li>
<li>FaceFeatureSoftlight：柔光</li>
<li>Makeup：美妆</li>
   */
  Type: string
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 效果强度，值范围：[0, 100]。
   */
  Value?: number
  /**
   * 附加资源路径。
   */
  ResourcePath?: string
  /**
   * 自定义参数。
   */
  ExtInfo?: string
}

/**
 * 翻译结果。
 */
export interface AiRecognitionTaskTransTextResultOutput {
  /**
   * <p>翻译片段列表。</p>
   */
  SegmentSet?: Array<AiRecognitionTaskTransTextSegmentItem>
  /**
   * <p>字幕文件地址。</p>
   */
  SubtitlePath?: string
}

/**
 * ModifySnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface ModifySnapshotByTimeOffsetTemplateRequest {
  /**
   * 指定时间点截图模板唯一标识。
   */
  Definition: number
  /**
   * 指定时间点截图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 图片格式，取值可以为 jpg、png、webp。
   */
  Format?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType?: string
}

/**
 * 工作流信息详情。
 */
export interface WorkflowInfo {
  /**
   * <p>工作流 ID。</p>
   */
  WorkflowId?: number
  /**
   * <p>工作流名称。</p>
   */
  WorkflowName?: string
  /**
   * <p>工作流状态，取值范围：</p><li>Enabled：已启用，</li><li>Disabled：已禁用。</li>
   */
  Status?: string
  /**
   * <p>工作流绑定的输入规则，当上传视频命中该规则到该对象时即触发工作流。</p>
   */
  Trigger?: WorkflowTrigger
  /**
   * <p>媒体处理的文件输出存储位置。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>媒体处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>视频内容审核类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容分析类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>视频内容识别类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>任务的事件通知信息，不填代表不获取事件通知。</p>
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * <p>任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TaskPriority?: number
  /**
   * <p>媒体处理生成的文件输出的目标目录，如<code>/movie/201907/</code>。</p>
   */
  OutputDir?: string
  /**
   * <p>工作流创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>工作流最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * SyncDubbing返回参数结构体
 */
export interface SyncDubbingResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>合成音频的base64编码，wav格式。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioData?: string
  /**
   * <p>合成音频url，有效期24小时</p>
   */
  AudioUrl?: string
  /**
   * <p>克隆的音色Id。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VoiceId?: string
  /**
   * <p>扩展信息，json字符串</p><p>duration: 结果音频时长，单位秒</p>
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体处理的输入对象信息。
 */
export interface MediaInputInfo {
  /**
   * 输入来源对象的类型，支持：
<li> COS：COS源</li>
<li> URL：URL源</li>
<li> AWS-S3：AWS 源，目前只支持转码任务 </li>
<li> VOD：点播专业版 </li>
   */
  Type: string
  /**
   * 当 Type 为 COS 时有效，则该项为必填，表示媒体处理 COS 对象信息。
   */
  CosInputInfo?: CosInputInfo
  /**
   * 当 Type 为 URL 时有效，则该项为必填，表示媒体处理 URL 对象信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UrlInputInfo?: UrlInputInfo
  /**
   * 当 Type 为 AWS-S3 时有效，则该项为必填，表示媒体处理 AWS S3 对象信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3InputInfo?: S3InputInfo
  /**
   * 当 Type 为 VOD 时有效，则该项为必填，表示媒体处理 点播专业版 对象信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VODInputInfo?: VODInputInfo
}

/**
 * 智能字幕热词参数
 */
export interface AsrHotWordsConfigure {
  /**
   * 热词开关
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
  /**
   * 热词库ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  LibraryId?: string
}

/**
 * 图片框选区域信息
 */
export interface ImageAreaBoxInfo {
  /**
   * 图片框选区域类型，可选值：
<li>logo：图标；</li>
<li>text：文字；</li>
默认值：logo。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 图片框选区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。注意：该字段最大值为4096。
示例值：[101, 85, 111, 95]
注意：此字段可能返回 null，表示取不到有效值。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 图片框选区域坐标，[x1, y1, x2, y2]，即左上角坐标、右下角坐标， 当AreaCoordSet未指定时生效。当表示像素时，该字段最大值为4096。
- [0.1, 0.1, 0.3, 0.3] :  表示比例 （数值小于1）
- [50, 50, 350, 280] : 表示像素 （数值大于等于1）
注意：此字段可能返回 null，表示取不到有效值。
   */
  BoundingBox?: Array<number>
  /**
   * BoundingBox字段单位。设置为0时，按照该字段规则自动选择单位；设置为1时，单位为比例；设置为2时，单位为像素。
   */
  BoundingBoxUnitType?: number
}

/**
 * AIGC 文档生成视频背景图片信息
 */
export interface DocToVideoBackgroundInfo {
  /**
   * <p>用于生成视频的背景图片 URL。</p>
   */
  ImageUrl?: string
}

/**
 * 动作级补充素材：服饰套装 / 背景
 */
export interface CloneViralReference {
  /**
   * <p>服饰套装参考图，多套按视频中的分段换装</p>
   */
  Outfits?: Array<string>
  /**
   * <p>背景/场景参考图</p>
   */
  Backgrounds?: Array<string>
}

/**
 * 直播流 AI 审核结果
 */
export interface LiveStreamAiReviewResultItem {
  /**
   * 审核结果的类型，可以取的值有：
<li>ImagePorn：图片鉴黄</li>
<li>ImageTerrorism：图片涉敏</li>
<li>ImagePolitical：图片涉敏</li>
<li>VoicePorn：声音违规</li>
   */
  Type?: string
  /**
   * 图片鉴黄的结果，当 Type 为 ImagePorn 时有效。
   */
  ImagePornResultSet?: Array<LiveStreamAiReviewImagePornResult>
  /**
   * 图片涉敏的结果，当 Type 为 ImageTerrorism 时有效。
   */
  ImageTerrorismResultSet?: Array<LiveStreamAiReviewImageTerrorismResult>
  /**
   * 图片涉敏的结果，当 Type 为 ImagePolitical 时有效。
   */
  ImagePoliticalResultSet?: Array<LiveStreamAiReviewImagePoliticalResult>
  /**
   * 声音违规的结果，当 Type 为 VoicePorn 时有效。
   */
  VoicePornResultSet?: Array<LiveStreamAiReviewVoicePornResult>
}

/**
 * DescribeVideoSearchTaskDetail请求参数结构体
 */
export interface DescribeVideoSearchTaskDetailRequest {
  /**
   * 待查询的任务Id
   */
  TaskId: string
}

/**
 * 创建输入的RTP配置信息。
 */
export interface CreateInputRTPSettings {
  /**
   * 默认为“none”，可选值['none']。
   */
  FEC?: string
  /**
   * 空闲超时时间，默认5000，单位ms，范围为[1000, 10000]。
   */
  IdleTimeout?: number
}

/**
 * 智能擦除模板去字幕配置
 */
export interface SmartEraseSubtitleConfig {
  /**
   * <p>字幕擦除方式。<br><strong>自动擦除：</strong>通过AI模型自动识别视频中的字幕文本内容，进行无痕化擦除，生成新的视频。但画面干扰、特殊字幕样式可能会带来一定漏擦误擦问题，可以通过指定区域擦除处理。<br>当使用自动擦除时，若您不指定AutoAreas，将对默认区域（画面中下部）进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。<br><strong>指定区域擦除：</strong>若您的字幕位置较固定，建议您直接指定擦除区域，最大程度减少漏擦的情况。<br>当您选择指定区域擦除时，请在CustomAreas中至少传入一个指定区域。</p><ul><li>auto 自动擦除</li><li>custom 指定区域擦除</li></ul>
   */
  SubtitleEraseMethod: string
  /**
   * <p>字幕擦除模型。<br><strong>标准版（推荐）：</strong>若您的字幕样式标准，通常建议选择该版本，细节无痕化效果更好。<br><strong>区域版：</strong>若您的字幕存在花体、阴影、动效等特殊样式，建议选择区域版，擦除面积更大，但细节效果不如标准版。</p><ul><li>standard 标准模型</li><li>area 区域模型</li></ul>
   */
  SubtitleModel: string
  /**
   * <p>是否开启OCR字幕提取，默认取OFF。<br>当且仅当SubtitleEraseMethod取auto时支持开启OCR字幕提取，开启后将识别自动擦除区域内出现时间最长且最稳定的文字区域为字幕区域，对字幕区域中的文字进行提取和擦除。</p><ul><li>ON 开启</li><li>OFF 关闭</li></ul>
   */
  OcrSwitch?: string
  /**
   * <p>字幕语言，用于指导OCR识别，默认取zh_en；仅当OcrSwitch取&quot;ON&quot;时生效。</p><ul><li>zh_en 中英文</li><li>multi 其他<br>其他具体支持识别如下语言：<br>中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语</li></ul>
   */
  SubtitleLang?: string
  /**
   * <p>字幕文件格式，默认取vtt；仅当OcrSwitch取&quot;ON&quot;时生效。</p><ul><li>srt srt格式</li><li>vtt WebVTT格式</li><li>当填写SubtitleEmbedId时可以取值空字符串，表示不输出字幕文件</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>是否开启字幕翻译，默认取OFF；仅当OcrSwitch取&quot;ON&quot;时生效。</p><ul><li>ON 开启</li><li>OFF 关闭</li></ul>
   */
  TransSwitch?: string
  /**
   * <p>字幕翻译目标语言，默认取en；仅当TransSwitch取&quot;ON&quot;时生效。<br>当前支持以下语言：<br>zh：简体中文<br>en：英语<br>ja：日语<br>ko：韩语<br>fr：法语<br>es：西班牙语<br>it：意大利语<br>de：德语<br>tr：土耳其语<br>ru：俄语<br>pt：葡萄牙语<br>vi：越南语<br>id：印度尼西亚语<br>ms：马来语<br>th：泰语<br>ar：阿拉伯语<br>hi：印地语</p>
   */
  TransDstLang?: string
  /**
   * <p>自动擦除自定义区域。<br>对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。<br>注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  AutoAreas?: Array<EraseArea>
  /**
   * <p>指定擦除自定义区域。<br>对选定区域，在选定时间段内不进行检测识别直接进行擦除。<br>注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  CustomAreas?: Array<EraseTimeArea>
  /**
   * <p>字幕压制模板id，只有开启OCR翻译时可以填写</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>压制配置，默认开启1, 把字幕压制回原字幕位置。只有开启OCR翻译时可以填写，取0时表示不开启压回原位</p>
   */
  UseOriginalPos?: number
  /**
   * <p>压制配置，默认开启1, 开启后使用原字幕字号。只有开启OCR翻译时可以填写，取0时表示不使用原字号</p>
   */
  UseOriginalSize?: number
}

/**
 * DeleteLiveRecordTemplate返回参数结构体
 */
export interface DeleteLiveRecordTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频检索的检索结果
 */
export interface SearchTaskResult {
  /**
   * 视频在本次检索中的得分，得分越高和检索值越相似，取值范围[0,1]
注意：此字段可能返回 null，表示取不到有效值。
   */
  Score?: number
  /**
   * 检索获得的视频ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoId?: string
}

/**
 * DescribeCloneViralTask请求参数结构体
 */
export interface DescribeCloneViralTaskRequest {
  /**
   * <p>创建爆款复刻任务返回的任务ID</p>
   */
  TaskId: string
}

/**
 * 音色信息
 */
export interface VoiceInfo {
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>音色名</p>
   */
  Name?: string
  /**
   * <p>音色描述信息</p>
   */
  Description?: string
  /**
   * <p>音色类别</p><p>枚举值：</p><ul><li>system： 系统音色</li></ul>
   */
  Category?: string
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男</li><li>female： 女</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄</p><p>枚举值：</p><ul><li>child： 儿童</li><li>teenager： 少年</li><li>youth： 青年</li><li>middle_aged： 中年</li><li>senior： 老年</li><li>unknown： 未知</li></ul>
   */
  Age?: string
  /**
   * <p>支持语种列表</p><p>如：en</p>
   */
  Languages?: Array<string>
  /**
   * <p>试听音频URL</p>
   */
  AudioUrl?: string
  /**
   * <p>标签列表</p><p>如：温柔</p>
   */
  Labels?: Array<string>
  /**
   * <p>推荐场景</p><p>如：教育</p>
   */
  Scenes?: Array<string>
  /**
   * <p>音色所属引擎</p>
   */
  Engine?: string
  /**
   * <p>音色创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>音色信息更新时间</p>
   */
  UpdatedAt?: string
}

/**
 * DescribeSnapshotByTimeOffsetTemplates返回参数结构体
 */
export interface DescribeSnapshotByTimeOffsetTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>指定时间点截图模板详情列表。</p>
   */
  SnapshotByTimeOffsetTemplateSet?: Array<SnapshotByTimeOffsetTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 点播文件视频流信息
 */
export interface MediaVideoStreamItem {
  /**
   * <p>视频流的码率，单位：bps。</p>
   */
  Bitrate?: number
  /**
   * <p>视频流的高度，单位：px。</p>
   */
  Height?: number
  /**
   * <p>视频流的宽度，单位：px。</p>
   */
  Width?: number
  /**
   * <p>视频流的编码格式，例如 h264。</p>
   */
  Codec?: string
  /**
   * <p>帧率，单位：hz。</p>
   */
  Fps?: number
  /**
   * <p>色彩空间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorPrimaries?: string
  /**
   * <p>色彩空间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorSpace?: string
  /**
   * <p>色彩空间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorTransfer?: string
  /**
   * <p>HDR类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HdrType?: string
  /**
   * <p>视频Codecs。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Codecs?: string
  /**
   * <p>视频时长。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duration?: number
  /**
   * <p>帧率分子部分</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsNumerator?: number
  /**
   * <p>帧率分母部分</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsDenominator?: number
}

/**
 * 智能字幕输出信息
 */
export interface SmartSubtitleTaskBatchOutput {
  /**
   * <p>任务进度。</p>
   */
  Progress?: number
  /**
   * <p>任务状态，有 PROCESSING，SUCCESS，WAITING 和 FAIL 四种。</p>
   */
  Status?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>翻译任务输出信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransTextTask?: SmartSubtitleTaskTransTextResultOutput
  /**
   * <p>语音全文识别任务输出信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrFullTextTask?: SmartSubtitleTaskAsrFullTextResultOutput
}

/**
 * 时间点截图模板详情
 */
export interface SnapshotByTimeOffsetTemplate {
  /**
   * <p>时间点截图模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>模板类型，取值范围：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>时间点截图模板名称。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息。</p>
   */
  Comment?: string
  /**
   * <p>截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Width?: number
  /**
   * <p>截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>图片格式。</p>
   */
  Format?: string
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充；</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充；</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
}

/**
 * DeleteSnapshotByTimeOffsetTemplate返回参数结构体
 */
export interface DeleteSnapshotByTimeOffsetTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本违禁任务控制参数
 */
export interface ProhibitedOcrReviewTemplateInfoForUpdate {
  /**
   * 文本违禁任务开关，可选值：
<li>ON：开启文本违禁任务；</li>
<li>OFF：关闭文本违禁任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 单条候选回复。
 */
export interface ModelChatCompletionChoice {
  /**
   * <p>候选回复在候选数组中的索引</p>
   */
  Index?: number
  /**
   * <p>结束原因</p>
   */
  FinishReason?: string
  /**
   * <p>模型回复消息体</p>
   */
  Message?: ModelChatResponseMessage
}

/**
 * DescribeTasks请求参数结构体
 */
export interface DescribeTasksRequest {
  /**
   * 任务状态过滤条件，可选值：
- WAITING（等待中）
- PROCESSING（处理中）
- FINISH（已完成）。
   */
  Status: string
  /**
   * 任务结束时子任务是否有失败。如果不传则忽略。
<li>false: 过滤子任务没有失败的任务；</li>
<li>true: 过滤子任务有失败的任务。</li>
   */
  SubTaskHasFailed?: boolean
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。
   */
  ScrollToken?: string
  /**
   * 查询任务开始时间
   */
  StartTime?: string
  /**
   * 查询任务结束时间。
   */
  EndTime?: string
}

/**
 * 人脸识别任务控制参数
 */
export interface FaceConfigureInfoForUpdate {
  /**
   * 人脸识别任务开关，可选值：
<li>ON：开启智能人脸识别任务；</li>
<li>OFF：关闭智能人脸识别任务。</li>
   */
  Switch?: string
  /**
   * 人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。取值范围：0-100。
   */
  Score?: number
  /**
   * 默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：
<li>entertainment：娱乐明星；</li>
<li>sport：体育明星；</li>
<li>politician：敏感人物。</li>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * 用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。
标签个数最多 100 个，每个标签长度最多 16 个字符。
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * 人物库选择，可选值：
<li>Default：使用默认人物库；</li>
<li>UserDefine：使用用户自定义人物库。</li>
<li>All：同时使用默认人物库和用户自定义人物库。</li>
   */
  FaceLibrary?: string
}

/**
 * CreateTranscodeTemplate返回参数结构体
 */
export interface CreateTranscodeTemplateResponse {
  /**
   * <p>转码模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamLinkFlow返回参数结构体
 */
export interface DescribeStreamLinkFlowResponse {
  /**
   * 流的配置信息。
   */
  Info?: DescribeFlow
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音关键词识别输入。
 */
export interface AiRecognitionTaskAsrWordsResultInput {
  /**
   * 语音关键词识别模板 ID。
   */
  Definition?: number
}

/**
 * CreateStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface CreateStreamPackageLinearAssemblyChannelRequest {
  /**
   * Channel名称。
   */
  Name: string
  /**
   * 定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排，可选值：Standard、Basic。
   */
  Tier?: string
  /**
   * 频道中的source切换的模式，分Linear线性和Loop循环，Basic只支持Linear，Standard两种都支持。
   */
  PlaybackMode?: string
  /**
   * 时移开启开关，只有Tier为Standard时有效。
   */
  TimeShiftEnable?: boolean
  /**
   * 时移配置，时移开关开启时有效。
   */
  TimeShiftConf?: TimeShiftInfo
  /**
   * 垫片配置，只有PlaybackMode为Linear时有效。
   */
  SlateConf?: SlateInfo
  /**
   * 输出配置。
   */
  Outputs?: Array<OutputReq>
}

/**
 * CreateAIAnalysisTemplate请求参数结构体
 */
export interface CreateAIAnalysisTemplateRequest {
  /**
   * 视频内容分析模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 视频内容分析模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 智能分类任务控制参数。
   */
  ClassificationConfigure?: ClassificationConfigureInfo
  /**
   * 智能标签任务控制参数。
   */
  TagConfigure?: TagConfigureInfo
  /**
   * 智能封面任务控制参数。
   */
  CoverConfigure?: CoverConfigureInfo
  /**
   * 智能按帧标签任务控制参数。
   */
  FrameTagConfigure?: FrameTagConfigureInfo
}

/**
 * 内容审核涉敏任务输入参数类型
 */
export interface AiReviewTerrorismTaskInput {
  /**
   * 模板 ID。
   */
  Definition: number
}

/**
 * 流状态实时查询接口的流状态信息
 */
export interface FlowRealtimeStatusItem {
  /**
   * 类型，Input|Output。
   */
  Type: string
  /**
   * 输入Id，如果Type为Input，此字段不为空。
   */
  InputId: string
  /**
   * 输出Id，如果Type为Output，此字段不为空。
   */
  OutputId: string
  /**
   * 流Id。
   */
  FlowId: string
  /**
   * 协议， SRT | RTMP。
   */
  Protocol: string
  /**
   * 共同状态信息。
   */
  CommonStatus: FlowRealtimeStatusCommon
  /**
   * 如果是SRT协议则有此字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SRTStatus: FlowRealtimeStatusSRT
  /**
   * 如果是RTMP协议则有此字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTMPStatus: FlowRealtimeStatusRTMP
  /**
   * 服务器IP。
   */
  ConnectServerIP: string
  /**
   * 如果是RTP协议则有此字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RTPStatus: FlowRealtimeStatusRTP
}

/**
 * DescribeWorkflows请求参数结构体
 */
export interface DescribeWorkflowsRequest {
  /**
   * <p>工作流 ID 过滤条件，数组长度限制：100。</p>
   */
  WorkflowIds?: Array<number | bigint>
  /**
   * <p>工作流状态，取值范围：</p><li>Enabled：已启用，</li><li>Disabled：已禁用。</li>不填此参数，则不区分工作流状态。
   */
  Status?: string
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
}

/**
 * DescribeSchedules请求参数结构体
 */
export interface DescribeSchedulesRequest {
  /**
   * 编排 ID 过滤条件，数组长度限制：100。
   */
  ScheduleIds?: Array<number | bigint>
  /**
   * 编排触发类型，可选值：
<li>CosFileUpload： 腾讯云 COS 文件上传触发</li>
<li>AwsS3FileUpload：Aws S3 文件上传触发。</li>
不填或者为空表示全部。
   */
  TriggerType?: string
  /**
   * 状态，取值范围：
<li>Enabled：已启用，</li>
<li>Disabled：已禁用。</li>
不填此参数，则不区编排状态。
   */
  Status?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
}

/**
 * 点播文件音频流信息
 */
export interface MediaAudioStreamItem {
  /**
   * 音频流的码率，单位：bps。
   */
  Bitrate?: number
  /**
   * 音频流的采样率，单位：hz。
   */
  SamplingRate?: number
  /**
   * 音频流的编码格式，例如 aac。
   */
  Codec?: string
  /**
   * 音频声道数，例如 2。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Channel?: number
  /**
   * 音频Codecs。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Codecs?: string
  /**
   * 音频响度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Loudness?: number
}

/**
 * 直播 AI 内容审核图片涉敏结果
 */
export interface LiveStreamAiReviewImageTerrorismResult {
  /**
   * 嫌疑片段起始的 PTS 时间，单位：秒。
   */
  StartPtsTime?: number
  /**
   * 嫌疑片段结束的 PTS 时间，单位：秒。
   */
  EndPtsTime?: number
  /**
   * 嫌疑片段涉敏分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段涉敏结果建议，取值范围：
<li>pass</li>
<li>review</li>
<li>block</li>
   */
  Suggestion?: string
  /**
   * 视频涉敏结果标签，取值范围：
<li>guns：武器枪支。</li>
<li>crowd：人群聚集。</li>
<li>police：警察部队。</li>
<li>bloody：血腥画面。</li>
<li>banners：涉敏旗帜。</li>
<li>militant：武装分子。</li>
<li>explosion：爆炸火灾。</li>
<li>terrorists：涉敏人物。</li>
   */
  Label?: string
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  PicUrlExpireTime?: string
}

/**
 * ProcessLiveStream请求参数结构体
 */
export interface ProcessLiveStreamRequest {
  /**
   * <p>直播流 URL（必须是直播流地址，支持 rtmp，hls 和 flv, trtc,webrtc,srt等）。<br>trtc地址如下：<br> trtc://trtc.rtc.qq.com/mps/<code>&lt;roomid&gt;</code>?sdkappid=<code>&lt;sdkappid&gt;</code>&amp;userid=<code>&lt;userid&gt;</code>&amp;usersig=<code>&lt;usersig&gt;</code><br><code>&lt;roomid&gt;</code> 为trtc的房间号id<br><code>&lt;sdkappid&gt;</code> 为trtc的sdk app id<br><code>&lt;userid&gt;</code> 为服务进入房间的用户id,可以区分谁是机器人<br><code>&lt;usersig&gt;</code> 为trtc 用户的签名</p><p>webrtc 支持LEB的直播流，地址获取请<a href="https://cloud.tencent.com/document/product/267/32720">参考</a></p><p>srt支持地址请<a href="https://ffmpeg.org/ffmpeg-protocols.html#srt">参考</a></p>
   */
  Url: string
  /**
   * <p>任务的事件通知信息，用于指定直播流处理的结果。</p>
   */
  TaskNotifyConfig: LiveStreamTaskNotifyConfig
  /**
   * <p>直播流处理输出文件的目标存储。如处理有文件输出，该参数为必填项。</p>
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>直播流处理生成的文件输出的目标目录，如<code>/movie/201909/</code>，如果不填为 <code>/</code> 目录。</p>
   */
  OutputDir?: string
  /**
   * <p>视频内容审核类型任务参数。</p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>视频内容识别类型任务参数。</p>
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>视频内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>媒体质检类型任务参数。</p>
   */
  AiQualityControlTask?: AiQualityControlTaskInput
  /**
   * <p>智能字幕任务参数。</p>
   */
  SmartSubtitlesTask?: LiveSmartSubtitlesTaskInput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>直播编排ID。<br>注意1：对于OutputStorage、OutputDir参数：</p><li>当服务编排中子任务节点配置了OutputStorage、OutputDir时，该子任务节点中配置的输出作为子任务的输出。</li><li>当服务编排中子任务节点没有配置OutputStorage、OutputDir时，若对直播流发起处理（ProcessLiveStream）有输出，将覆盖原有编排的默认输出。</li>注意2：对于TaskNotifyConfig参数，若创建任务接口（ProcessLiveStream）有设置，将覆盖原有编排的默认回调。
   */
  ScheduleId?: number
  /**
   * <p>资源ID，需要保证对应资源是开启状态。默认为账号主资源ID。</p>
   */
  ResourceId?: string
}

/**
 * 智能横转竖结果信息
 */
export interface AiAnalysisTaskHorizontalToVerticalOutput {
  /**
   * 视频智能横转竖列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Path?: string
  /**
   * 智能横转竖视频的存储位置
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 置信度。	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Confidence?: number
}

/**
 * DescribeSmartEraseTemplates返回参数结构体
 */
export interface DescribeSmartEraseTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>智能擦除模板详情列表。</p>
   */
  SmartEraseTemplateSet?: Array<SmartEraseTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateModelChatTask返回参数结构体
 */
export interface CreateModelChatTaskResponse {
  /**
   * <p>错误描述</p>
   */
  Msg?: string
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体质检的检测策略。
 */
export interface TimeSpotCheck {
  /**
   * 每次循环检测的时长。取值范围（单位s）：

- 最小值：10
- 最大值：86400

   */
  CheckDuration?: number
  /**
   * 抽检间隔，表示在一次检测结束后，等待多长时间后，再次检测。取值范围（单位 s）：
- 最小值：10
- 最大值：3600
   */
  CheckInterval?: number
  /**
   * 片头跳过时长。取值范围（单位 s）：
- 最小值：1
- 最大值：1800
   */
  SkipDuration?: number
  /**
   * 循环次数。取值范围:
- 最小值：0
- 最大值：1000

取值为 0 或为空时，表示循环至视频结束。
   */
  CirclesNumber?: number
}

/**
 * 内容审核 Ocr 文字鉴违禁任务输入参数类型
 */
export interface AiReviewProhibitedOcrTaskInput {
  /**
   * 鉴违禁模板 ID。
   */
  Definition?: number
}

/**
 * DeleteWatermarkTemplate请求参数结构体
 */
export interface DeleteWatermarkTemplateRequest {
  /**
   * 水印模板唯一标识。
   */
  Definition: number
}

/**
 * 视频编辑/合成任务 字幕元素信息。
 */
export interface ComposeSubtitleItem {
  /**
   * 字幕样式，Styles 列表中对应的 Subtitle样式的 ID。
   */
  StyleId: string
  /**
   * 字幕文本。<br/>注：长文本可能超出画面范围，建议使用 \n 进行换行。
   */
  Text: string
  /**
   * 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。
   */
  TrackTime?: ComposeTrackTime
}

/**
 * DescribeWordSamples请求参数结构体
 */
export interface DescribeWordSamplesRequest {
  /**
   * 关键词过滤条件，数组长度限制：100 个词。
   */
  Keywords?: Array<string>
  /**
   * <b>关键词应用场景过滤条件，可选值：</b>
1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；
2. Recognition.Asr：通过音频识别技术，进行内容识别；
3. Review.Ocr：通过光学字符识别技术，进行不适宜内容的识别；
4. Review.Asr：通过音频识别技术，进行不适宜内容的识别；
<b>可合并简写为：</b>
5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；
6. Review：通过光学字符识别技术、音频识别技术，进行不适宜内容的识别，等价于 3+4；
可多选，元素间关系为 or，即关键词的应用场景包含该字段集合中任意元素的记录，均符合该条件。
   */
  Usages?: Array<string>
  /**
   * 标签过滤条件，数组长度限制：20 个词。
   */
  Tags?: Array<string>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：100，最大值：100。
   */
  Limit?: number
}

/**
 * cos信息，存储用户请求时填写的cos信息，用于存放结果
 */
export interface DocToVideoCosInfo {
  /**
   * <p>cos桶地域</p>
   */
  CosBucketRegion?: string
  /**
   * <p>cos桶名称</p>
   */
  CosBucketName?: string
  /**
   * <p>cos桶路径</p>
   */
  CosBucketPath?: string
}

/**
 * 外挂字幕。
 */
export interface AddOnSubtitle {
  /**
   * <p>插入形式，可选值：</p><li>subtitle-stream：插入字幕轨道</li><li>close-caption-708：CEA-708字幕编码到SEI帧</li><li>close-caption-608：CEA-608字幕编码到SEI帧</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>字幕文件。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subtitle?: MediaInputInfo
  /**
   * <p>字幕名称    。<br>注意：仅支持中文、英文、数字、空格、下划线(_)、短横线(-)、句点(.)和中英文括号，长度不能超过64个字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleName?: string
  /**
   * <p>字幕语言，比如：eng</p>
   */
  SubtitleLanguage?: string
  /**
   * <p>字幕输出格式。取值{&quot;WebVTT&quot;,&quot;TTML&quot;}。<br>默认值：&quot;WebVTT&quot;</p>
   */
  OutputFormat?: string
  /**
   * <p>默认字幕轨道。为true时指定当前字幕为默认字幕轨道，最多可指定1条默认字幕轨道。<br>默认值：false</p>
   */
  DefaultTrack?: boolean
}

/**
 * Aws SQS 队列信息
 */
export interface AwsSQS {
  /**
   * SQS 队列区域。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SQSRegion: string
  /**
   * SQS 队列名称。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SQSQueueName: string
  /**
   * 读写SQS的秘钥id。
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretId?: string
  /**
   * 读写SQS的秘钥key。
注意：此字段可能返回 null，表示取不到有效值。
   */
  S3SecretKey?: string
}

/**
 * 采样截图信息
 */
export interface MediaSampleSnapshotItem {
  /**
   * <p>采样截图规格 ID，参见<a href="https://cloud.tencent.com/document/product/266/33480#.E9.87.87.E6.A0.B7.E6.88.AA.E5.9B.BE.E6.A8.A1.E6.9D.BF">采样截图参数模板</a>。</p>
   */
  Definition?: number
  /**
   * <p>采样方式，取值范围：</p><li>Percent：根据百分比间隔采样。</li><li>Time：根据时间间隔采样。</li>
   */
  SampleType?: string
  /**
   * <p>采样间隔</p><li>当 SampleType 为 Percent 时，该值表示多少百分比一张图。</li><li>当 SampleType 为 Time 时，该值表示多少时间间隔一张图，单位秒， 第一张图均为视频首帧。</li>
   */
  Interval?: number
  /**
   * <p>截图后文件的存储位置。</p>
   */
  Storage?: TaskOutputStorage
  /**
   * <p>生成的截图 path 列表。</p>
   */
  ImagePathSet?: Array<string>
  /**
   * <p>截图如果被打上了水印，被打水印的模板 ID 列表。</p>
   */
  WaterMarkDefinition?: Array<number | bigint>
}

/**
 * 在评测中使用的转码模板的信息
 */
export interface EvaluationTemplateInputInfo {
  /**
   * 转码模板的 ID。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Definition: number
}

/**
 * DeleteAsrHotwords请求参数结构体
 */
export interface DeleteAsrHotwordsRequest {
  /**
   * 删除的热词库 id
   */
  HotwordsId: string
}

/**
 * CreateSmartSubtitleTemplate请求参数结构体
 */
export interface CreateSmartSubtitleTemplateRequest {
  /**
   * <p>智能字幕模板名称<br>长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>智能字幕视频源语言</p><p>ASR识别和纯字幕翻译取值参考文档：<a href="https://cloud.tencent.com/document/product/862/116243#ASRlanguages">ASR 识别支持语种</a></p><p>下面列举部分常用取值</p><p><code>auto</code>：自动识别，<code>zh</code>：简体中文，<code>en</code>：英语，<code>ja</code>：日语，<code>ko</code>：韩语，<code>zh-PY</code>：中英粤，<code>zh_medical</code>：中文医疗，<code>vi</code>：越南语，<code>ms</code>：马来语，<code>id</code>：印度尼西亚语，<code>fil</code>：菲律宾语，<code>th</code>：泰语，<code>pt</code>：葡萄牙语，<code>tr</code>：土耳其语，<code>ar</code>：阿拉伯语，<code>es</code>：西班牙语，<code>hi</code>：印地语，<code>fr</code>：法语，<code>de</code>：德语，<code>it</code>：意大利语，<code>zh_dialect</code>：中文方言，<code>zh_en</code>：中英，<code>yue</code>：粤语，<code>ru</code>：俄语，<code>prime_zh</code>：中英方言</p><p>OCR 识别仅支持以下取值：</p><p><code>zh_en</code>：中英<br><code>multi</code>：其他</p><p>不同取值支持的语种参考文档：<a href="https://cloud.tencent.com/document/product/862/116243#OCRlanguages">OCR 识别支持语种</a></p>
   */
  VideoSrcLanguage: string
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType: number
  /**
   * <p>智能字幕模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>ASR热词库参数</p>
   */
  AsrHotWordsConfigure?: AsrHotWordsConfigure
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
   */
  TranslateSwitch?: string
  /**
   * <p>字幕翻译目标语言当TranslateSwitch为ON的时候生效，翻译语言列表：</p><p>ASR 提取翻译参考语种列表：<a href="https://cloud.tencent.com/document/product/862/116243#ASRlanguages">ASR 翻译支持语种</a><br>OCR 提取翻译参考语种列表：<a href="https://cloud.tencent.com/document/product/862/116243#OCRlanguages">OCR 翻译支持语种</a></p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p><p>部分常用语种示例：</p><p><code>ar</code>：阿拉伯语<br><code>en</code>：英语<br><code>fr</code>：法语<br><code>it</code>：意大利语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>ru</code>：俄语<br><code>th</code>：泰语<br><code>tr</code>：土耳其语<br><code>vi</code>：越南语<br><code>yue</code>：粤语<br><code>zh</code>：简体中文<br><code>zh-TW</code>：繁体中文</p>
   */
  TranslateDstLanguage?: string
  /**
   * <p>字幕处理类型：</p><ul><li>0：ASR识别字幕</li><li>1：纯字幕翻译</li><li>2：OCR识别字幕</li></ul><p><strong>注意</strong>：不传的情况下默认类型为 ASR识别字幕</p>
   */
  ProcessType?: number
  /**
   * <p>字幕OCR提取框选区域配置</p>
   */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig
  /**
   * <p>压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写。开启多个翻译语言时，不允许填写。</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>说话人识别开关，可选值：<br>0：表示不开启说话人识别；<br>1：表示开启说话人识别；<br>默认不开启说话人识别。</p>
   */
  SpeakerMode?: number
  /**
   * <p>说话人识别输出到字幕文件，可选值：<br>0：表示不输出到字幕文件；<br>1：表示输出到vtt字幕文件<br>注意：使用此参数SpeakerMode的值不能为0；<br>默认不输出到字幕文件。</p>
   */
  SpeakerLabel?: number
}

/**
 * 直播处理任务信息
 */
export interface LiveStreamProcessTask {
  /**
   * <p>媒体处理任务 ID。</p>
   */
  TaskId: string
  /**
   * <p>任务流状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败。</p>
   */
  ErrCode: number
  /**
   * <p>错误信息。</p>
   */
  Message: string
  /**
   * <p>直播流 URL。</p>
   */
  Url: string
}

/**
 * 媒体质检结果输出。
 */
export interface QualityControlData {
  /**
   * <p>为true时表示视频无音频轨。</p>
   */
  NoAudio?: boolean
  /**
   * <p>为true时表示视频无视频轨。</p>
   */
  NoVideo?: boolean
  /**
   * <p>视频无参考质量评分，百分制。</p>
   */
  QualityEvaluationScore?: number
  /**
   * <p>视频无参考质量评分，MOS分数。</p>
   */
  QualityEvaluationMeanOpinionScore?: number
  /**
   * <p>视频美学评分，范围：[0,100]。</p>
   */
  AestheticEvaluationScore?: number
  /**
   * <p>内容质检检出异常项。</p>
   */
  QualityControlResultSet?: Array<QualityControlResult>
  /**
   * <p>格式诊断检出异常项。</p>
   */
  ContainerDiagnoseResultSet?: Array<ContainerDiagnoseResultItem>
  /**
   * <p>LLM大模型AIGC质量检测结果。</p>
   */
  LLMDetectionReport?: LLMDetectionReport
}

/**
 * 查询输出的RIST拉流配置信息。
 */
export interface DescribeOutputRISTSettings {
  /**
   * RIST模式，可选[LISTENER|CALLER]，默认为LISTENER。
   */
  Mode?: string
  /**
   * RIST配置方案，可选[MAIN|SIMPLE]，默认为MAIN。
   */
  Profile?: string
  /**
   * RIST缓冲区大小，单位为毫秒。最小值为50毫秒，最大值为5000毫秒。默认值：120
   */
  Buffer?: number
  /**
   * 服务器监听地址，RIST模式为LISTENER时使用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceAddresses?: Array<OutputRISTSourceAddressResp>
}

/**
 * Drm 加密信息。
 */
export interface DrmInfo {
  /**
   * 加密类型：

- simpleaes
只能用于HLS，切片格式支持ts和mp4
只能使用切片模式，不能使用singlefile模式

- fairplay：
只能用于HLS，切片格式只能是mp4
可以使用切片模式或singlefile模式

- widevine：
可以用于HLS和DASH，切片格式只能是mp4
输出HLS：可以使用切片模式或singlefile模式
输出DASH：只能singlefile模式

- playready：
可以用于HLS和DASH，切片格式只能是mp4
输出HLS：可以使用切片模式或singlefile模式
输出DASH：只能singlefile模式

- widevine+fairplay，playready+fairplay，widevine+playready+fairplay:
 只能用于HLS，切片格式只能是mp4
 可以使用切片模式或singfile模式

- widevine+playready:
 可用于HLS、MPEG-DASH，切片格式只能是mp4
 HLS格式时，可以使用切片模式或singfile模式
 MPEG-DASH时，只能使用singlefile模式
   */
  Type: string
  /**
   * SimpleAes 加密信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SimpleAesDrm?: SimpleAesDrm
  /**
   * FairPlay，WideVine，PlayReady 加密信息。
   */
  SpekeDrm?: SpekeDrm
}

/**
 * TextTranslation请求参数结构体
 */
export interface TextTranslationRequest {
  /**
   * <p>待翻译的文本，文本统一使用utf-8格式编码，非utf-8格式编码字符会翻译失败，请传入有效文本，html标记等非常规翻译文本可能会翻译失败。单次请求的文本长度需要低于2000字符。</p>
   */
  SourceText: string
  /**
   * <p>源语言，支持：<br>    &quot;auto&quot;: &quot;自动识别（识别为一种语言）&quot;,<br>    &quot;ab&quot;: &quot;阿布哈兹语&quot;,<br>    &quot;ace&quot;: &quot;亚齐语&quot;,<br>    &quot;ach&quot;: &quot;阿乔利语&quot;,<br>    &quot;af&quot;: &quot;南非荷兰语&quot;,<br>    &quot;ak&quot;: &quot;契维语（阿坎语）&quot;,<br>    &quot;am&quot;: &quot;Amharic&quot;,<br>    &quot;ar&quot;: &quot;阿拉伯语&quot;,<br>    &quot;as&quot;: &quot;阿萨姆语&quot;,<br>    &quot;ay&quot;: &quot;艾马拉语&quot;,<br>    &quot;az&quot;: &quot;阿塞拜疆语&quot;,<br>    &quot;ba&quot;: &quot;巴什基尔语&quot;,<br>    &quot;ban&quot;: &quot;巴厘语&quot;,<br>    &quot;bbc&quot;: &quot;巴塔克托巴语&quot;,<br>    &quot;bem&quot;: &quot;Bemba&quot;,<br>    &quot;bew&quot;: &quot;Betawi&quot;,<br>    &quot;bg&quot;: &quot;保加利亚语&quot;,<br>    &quot;bho&quot;: &quot;博杰普尔语&quot;,<br>    &quot;bik&quot;: &quot;Bikol&quot;,<br>    &quot;bm&quot;: &quot;班巴拉语&quot;,<br>    &quot;bn&quot;: &quot;孟加拉语&quot;,<br>    &quot;br&quot;: &quot;布列塔尼语&quot;,<br>    &quot;bs&quot;: &quot;波斯尼亚语&quot;,<br>    &quot;btx&quot;: &quot;巴塔克卡罗语&quot;,<br>    &quot;bts&quot;: &quot;巴塔克西马隆贡语&quot;,<br>    &quot;bua&quot;: &quot;布里亚特语&quot;,<br>    &quot;ca&quot;: &quot;加泰罗尼亚语&quot;,<br>    &quot;ceb&quot;: &quot;宿务语&quot;,<br>    &quot;cgg&quot;: &quot;Kiga&quot;,<br>    &quot;chm&quot;: &quot;草原马里语&quot;,<br>    &quot;ckb&quot;: &quot;库尔德语（索拉尼语）&quot;,<br>    &quot;cnh&quot;: &quot;哈卡钦语&quot;,<br>    &quot;co&quot;: &quot;科西嘉语&quot;,<br>    &quot;crh&quot;: &quot;克里米亚鞑靼语&quot;,<br>    &quot;crs&quot;: &quot;塞舌尔克里奥尔语&quot;,<br>    &quot;cs&quot;: &quot;捷克语&quot;,<br>    &quot;cv&quot;: &quot;楚瓦什语&quot;,<br>    &quot;cy&quot;: &quot;威尔士语&quot;,<br>    &quot;da&quot;: &quot;丹麦语&quot;,<br>    &quot;de&quot;: &quot;德语&quot;,<br>    &quot;din&quot;: &quot;Dinka&quot;,<br>    &quot;doi&quot;: &quot;多格来语&quot;,<br>    &quot;dov&quot;: &quot;敦贝语&quot;,<br>    &quot;dv&quot;: &quot;第维埃语&quot;,<br>    &quot;dz&quot;: &quot;宗卡语&quot;,<br>    &quot;ee&quot;: &quot;Ewe&quot;,<br>    &quot;el&quot;: &quot;希腊语&quot;,<br>    &quot;en&quot;: &quot;英语&quot;,<br>    &quot;eo&quot;: &quot;世界语&quot;,<br>    &quot;es&quot;: &quot;西班牙语&quot;,<br>    &quot;et&quot;: &quot;爱沙尼亚语&quot;,<br>    &quot;eu&quot;: &quot;巴斯克语&quot;,<br>    &quot;fa&quot;: &quot;波斯语&quot;,<br>    &quot;ff&quot;: &quot;富拉语&quot;,<br>    &quot;fi&quot;: &quot;芬兰语&quot;,<br>    &quot;fil&quot;: &quot;菲律宾语（塔加拉语）&quot;,<br>    &quot;fj&quot;: &quot;斐济语&quot;,<br>    &quot;fr&quot;: &quot;法语&quot;,<br>    &quot;fr-CA&quot;: &quot;法语（加拿大）&quot;,<br>    &quot;fr-FR&quot;: &quot;法语（法国）&quot;,<br>    &quot;fy&quot;: &quot;弗里斯兰语&quot;,<br>    &quot;ga&quot;: &quot;爱尔兰语&quot;,<br>    &quot;gaa&quot;: &quot;加 (Ga) 语&quot;,<br>    &quot;gd&quot;: &quot;苏格兰盖尔语&quot;,<br>    &quot;gl&quot;: &quot;加利西亚语&quot;,<br>    &quot;gn&quot;: &quot;瓜拉尼语&quot;,<br>    &quot;gom&quot;: &quot;贡根语&quot;,<br>    &quot;gu&quot;: &quot;古吉拉特语&quot;,<br>    &quot;gv&quot;: &quot;马恩岛语&quot;,<br>    &quot;ha&quot;: &quot;Hausa&quot;,<br>    &quot;haw&quot;: &quot;夏威夷语&quot;,<br>    &quot;he&quot;: &quot;希伯来语&quot;,<br>    &quot;hi&quot;: &quot;印地语&quot;,<br>    &quot;hil&quot;: &quot;希利盖农语&quot;,<br>    &quot;hmn&quot;: &quot;苗语&quot;,<br>    &quot;hr&quot;: &quot;克罗地亚语&quot;,<br>    &quot;hrx&quot;: &quot;洪斯吕克语&quot;,<br>    &quot;ht&quot;: &quot;海地克里奥尔语&quot;,<br>    &quot;hu&quot;: &quot;匈牙利语&quot;,<br>    &quot;hy&quot;: &quot;亚美尼亚语&quot;,<br>    &quot;id&quot;: &quot;印度尼西亚语&quot;,<br>    &quot;ig&quot;: &quot;Igbo&quot;,<br>    &quot;ilo&quot;: &quot;伊洛果语&quot;,<br>    &quot;is&quot;: &quot;冰岛语&quot;,<br>    &quot;it&quot;: &quot;意大利语&quot;,<br>    &quot;iw&quot;: &quot;希伯来语&quot;,<br>    &quot;ja&quot;: &quot;日语&quot;,<br>    &quot;jv&quot;: &quot;爪哇语&quot;,<br>    &quot;jw&quot;: &quot;爪哇语&quot;,<br>    &quot;ka&quot;: &quot;格鲁吉亚语&quot;,<br>    &quot;kk&quot;: &quot;哈萨克语&quot;,<br>    &quot;km&quot;: &quot;高棉语&quot;,<br>    &quot;kn&quot;: &quot;卡纳达语&quot;,<br>    &quot;ko&quot;: &quot;韩语&quot;,<br>    &quot;kri&quot;: &quot;Krio&quot;,<br>    &quot;ku&quot;: &quot;库尔德语（库尔曼吉语）&quot;,<br>    &quot;ktu&quot;: &quot;吉土巴语&quot;,<br>    &quot;ky&quot;: &quot;吉尔吉斯语&quot;,<br>    &quot;la&quot;: &quot;拉丁语&quot;,<br>    &quot;lb&quot;: &quot;卢森堡语&quot;,<br>    &quot;lg&quot;: &quot;干达语（卢干达语）&quot;,<br>    &quot;li&quot;: &quot;林堡语&quot;,<br>    &quot;lij&quot;: &quot;利古里亚语&quot;,<br>    &quot;lmo&quot;: &quot;伦巴第语&quot;,<br>    &quot;ln&quot;: &quot;林加拉语&quot;,<br>    &quot;lo&quot;: &quot;老挝语&quot;,<br>    &quot;lt&quot;: &quot;立陶宛语&quot;,<br>    &quot;ltg&quot;: &quot;拉特加莱语&quot;,<br>    &quot;luo&quot;: &quot;Luo&quot;,<br>    &quot;lus&quot;: &quot;米佐语&quot;,<br>    &quot;lv&quot;: &quot;拉脱维亚语&quot;,<br>    &quot;mai&quot;: &quot;迈蒂利语&quot;,<br>    &quot;mak&quot;: &quot;马卡萨&quot;,<br>    &quot;mg&quot;: &quot;马尔加什语&quot;,<br>    &quot;mi&quot;: &quot;毛利语&quot;,<br>    &quot;min&quot;: &quot;米南语&quot;,<br>    &quot;mk&quot;: &quot;马其顿语&quot;,<br>    &quot;ml&quot;: &quot;马拉雅拉姆语&quot;,<br>    &quot;mn&quot;: &quot;蒙古语&quot;,<br>    &quot;mr&quot;: &quot;马拉地语&quot;,<br>    &quot;ms&quot;: &quot;马来语&quot;,<br>    &quot;mt&quot;: &quot;马耳他语&quot;,<br>    &quot;my&quot;: &quot;缅甸语&quot;,<br>    &quot;ne&quot;: &quot;尼泊尔语&quot;,<br>    &quot;new&quot;: &quot;尼泊尔语（尼瓦尔语）&quot;,<br>    &quot;nl&quot;: &quot;荷兰语&quot;,<br>    &quot;no&quot;: &quot;挪威语&quot;,<br>    &quot;nr&quot;: &quot;恩德贝莱语（南部）&quot;,<br>    &quot;nso&quot;: &quot;北索托语（塞佩蒂语）&quot;,<br>    &quot;nus&quot;: &quot;努尔语&quot;,<br>    &quot;ny&quot;: &quot;齐切瓦语（尼扬贾语）&quot;,<br>    &quot;oc&quot;: &quot;奥克斯坦语&quot;,<br>    &quot;om&quot;: &quot;Oromo&quot;,<br>    &quot;or&quot;: &quot;奥里亚语（奥里亚）&quot;,<br>    &quot;pa&quot;: &quot;旁遮普语&quot;,<br>    &quot;pag&quot;: &quot;邦阿西楠语&quot;,<br>    &quot;pam&quot;: &quot;邦板牙语&quot;,<br>    &quot;pap&quot;: &quot;Papiamento&quot;,<br>    &quot;pl&quot;: &quot;波兰语&quot;,<br>    &quot;ps&quot;: &quot;Pashto&quot;,<br>    &quot;pt&quot;: &quot;葡萄牙语&quot;,<br>    &quot;pt-BR&quot;: &quot;葡萄牙语（巴西）&quot;,<br>    &quot;pt-PT&quot;: &quot;葡萄牙语（葡萄牙）&quot;,<br>    &quot;qu&quot;: &quot;克丘亚语&quot;,<br>    &quot;ro&quot;: &quot;罗马尼亚语&quot;,<br>    &quot;rom&quot;: &quot;罗姆语&quot;,<br>    &quot;rn&quot;: &quot;Rundi&quot;,<br>    &quot;ru&quot;: &quot;俄语&quot;,<br>    &quot;rw&quot;: &quot;卢旺达语&quot;,<br>    &quot;sa&quot;: &quot;梵语&quot;,<br>    &quot;scn&quot;: &quot;西西里语&quot;,<br>    &quot;sd&quot;: &quot;信德语&quot;,<br>    &quot;sg&quot;: &quot;Sango&quot;,<br>    &quot;shn&quot;: &quot;掸语&quot;,<br>    &quot;si&quot;: &quot;僧伽罗语&quot;,<br>    &quot;sk&quot;: &quot;斯洛伐克语&quot;,<br>    &quot;sl&quot;: &quot;斯洛文尼亚语&quot;,<br>    &quot;sm&quot;: &quot;萨摩亚语&quot;,<br>    &quot;sn&quot;: &quot;修纳语&quot;,<br>    &quot;so&quot;: &quot;索马里语&quot;,<br>    &quot;sq&quot;: &quot;阿尔巴尼亚语&quot;,<br>    &quot;sr&quot;: &quot;塞尔维亚语&quot;,<br>    &quot;ss&quot;: &quot;斯瓦特语&quot;,<br>    &quot;st&quot;: &quot;塞索托语&quot;,<br>    &quot;su&quot;: &quot;巽他语&quot;,<br>    &quot;sv&quot;: &quot;瑞典语&quot;,<br>    &quot;sw&quot;: &quot;斯瓦希里语&quot;,<br>    &quot;szl&quot;: &quot;西里西亚语&quot;,<br>    &quot;ta&quot;: &quot;泰米尔语&quot;,<br>    &quot;te&quot;: &quot;泰卢固语&quot;,<br>    &quot;tet&quot;: &quot;德顿语&quot;,<br>    &quot;tg&quot;: &quot;塔吉克语&quot;,<br>    &quot;th&quot;: &quot;泰语&quot;,<br>    &quot;ti&quot;: &quot;提格里尼亚语&quot;,<br>    &quot;tk&quot;: &quot;土库曼语&quot;,<br>    &quot;tl&quot;: &quot;菲律宾语（塔加拉语）&quot;,<br>    &quot;tn&quot;: &quot;茨瓦纳语&quot;,<br>    &quot;tr&quot;: &quot;土耳其语&quot;,<br>    &quot;ts&quot;: &quot;聪加语&quot;,<br>    &quot;tt&quot;: &quot;鞑靼语&quot;,<br>    &quot;ug&quot;: &quot;维吾尔语&quot;,<br>    &quot;uk&quot;: &quot;乌克兰语&quot;,<br>    &quot;ur&quot;: &quot;乌尔都语&quot;,<br>    &quot;uz&quot;: &quot;乌兹别克语&quot;,<br>    &quot;vi&quot;: &quot;越南语&quot;,<br>    &quot;xh&quot;: &quot;科萨语&quot;,<br>    &quot;yi&quot;: &quot;意第绪语&quot;,<br>    &quot;yo&quot;: &quot;约鲁巴语&quot;,<br>    &quot;yua&quot;: &quot;尤卡坦玛雅语&quot;,<br>    &quot;yue&quot;: &quot;粤语&quot;,<br>    &quot;zh&quot;: &quot;简体中文&quot;,<br>    &quot;zh-TW&quot;: &quot;中文（繁体）&quot;,<br>    &quot;zu&quot;: &quot;祖鲁语&quot;</p>
   */
  Source: string
  /**
   * <p>目标语言，支持：<br>    &quot;ab&quot;: &quot;阿布哈兹语&quot;,<br>    &quot;ace&quot;: &quot;亚齐语&quot;,<br>    &quot;ach&quot;: &quot;阿乔利语&quot;,<br>    &quot;af&quot;: &quot;南非荷兰语&quot;,<br>    &quot;ak&quot;: &quot;契维语（阿坎语）&quot;,<br>    &quot;am&quot;: &quot;Amharic&quot;,<br>    &quot;ar&quot;: &quot;阿拉伯语&quot;,<br>    &quot;as&quot;: &quot;阿萨姆语&quot;,<br>    &quot;ay&quot;: &quot;艾马拉语&quot;,<br>    &quot;az&quot;: &quot;阿塞拜疆语&quot;,<br>    &quot;ba&quot;: &quot;巴什基尔语&quot;,<br>    &quot;ban&quot;: &quot;巴厘语&quot;,<br>    &quot;bbc&quot;: &quot;巴塔克托巴语&quot;,<br>    &quot;bem&quot;: &quot;Bemba&quot;,<br>    &quot;bew&quot;: &quot;Betawi&quot;,<br>    &quot;bg&quot;: &quot;保加利亚语&quot;,<br>    &quot;bho&quot;: &quot;博杰普尔语&quot;,<br>    &quot;bik&quot;: &quot;Bikol&quot;,<br>    &quot;bm&quot;: &quot;班巴拉语&quot;,<br>    &quot;bn&quot;: &quot;孟加拉语&quot;,<br>    &quot;br&quot;: &quot;布列塔尼语&quot;,<br>    &quot;bs&quot;: &quot;波斯尼亚语&quot;,<br>    &quot;btx&quot;: &quot;巴塔克卡罗语&quot;,<br>    &quot;bts&quot;: &quot;巴塔克西马隆贡语&quot;,<br>    &quot;bua&quot;: &quot;布里亚特语&quot;,<br>    &quot;ca&quot;: &quot;加泰罗尼亚语&quot;,<br>    &quot;ceb&quot;: &quot;宿务语&quot;,<br>    &quot;cgg&quot;: &quot;Kiga&quot;,<br>    &quot;chm&quot;: &quot;草原马里语&quot;,<br>    &quot;ckb&quot;: &quot;库尔德语（索拉尼语）&quot;,<br>    &quot;cnh&quot;: &quot;哈卡钦语&quot;,<br>    &quot;co&quot;: &quot;科西嘉语&quot;,<br>    &quot;crh&quot;: &quot;克里米亚鞑靼语&quot;,<br>    &quot;crs&quot;: &quot;塞舌尔克里奥尔语&quot;,<br>    &quot;cs&quot;: &quot;捷克语&quot;,<br>    &quot;cv&quot;: &quot;楚瓦什语&quot;,<br>    &quot;cy&quot;: &quot;威尔士语&quot;,<br>    &quot;da&quot;: &quot;丹麦语&quot;,<br>    &quot;de&quot;: &quot;德语&quot;,<br>    &quot;din&quot;: &quot;Dinka&quot;,<br>    &quot;doi&quot;: &quot;多格来语&quot;,<br>    &quot;dov&quot;: &quot;敦贝语&quot;,<br>    &quot;dv&quot;: &quot;第维埃语&quot;,<br>    &quot;dz&quot;: &quot;宗卡语&quot;,<br>    &quot;ee&quot;: &quot;Ewe&quot;,<br>    &quot;el&quot;: &quot;希腊语&quot;,<br>    &quot;en&quot;: &quot;英语&quot;,<br>    &quot;eo&quot;: &quot;世界语&quot;,<br>    &quot;es&quot;: &quot;西班牙语&quot;,<br>    &quot;et&quot;: &quot;爱沙尼亚语&quot;,<br>    &quot;eu&quot;: &quot;巴斯克语&quot;,<br>    &quot;fa&quot;: &quot;波斯语&quot;,<br>    &quot;ff&quot;: &quot;富拉语&quot;,<br>    &quot;fi&quot;: &quot;芬兰语&quot;,<br>    &quot;fil&quot;: &quot;菲律宾语（塔加拉语）&quot;,<br>    &quot;fj&quot;: &quot;斐济语&quot;,<br>    &quot;fr&quot;: &quot;法语&quot;,<br>    &quot;fr-CA&quot;: &quot;法语（加拿大）&quot;,<br>    &quot;fr-FR&quot;: &quot;法语（法国）&quot;,<br>    &quot;fy&quot;: &quot;弗里斯兰语&quot;,<br>    &quot;ga&quot;: &quot;爱尔兰语&quot;,<br>    &quot;gaa&quot;: &quot;加 (Ga) 语&quot;,<br>    &quot;gd&quot;: &quot;苏格兰盖尔语&quot;,<br>    &quot;gl&quot;: &quot;加利西亚语&quot;,<br>    &quot;gn&quot;: &quot;瓜拉尼语&quot;,<br>    &quot;gom&quot;: &quot;贡根语&quot;,<br>    &quot;gu&quot;: &quot;古吉拉特语&quot;,<br>    &quot;gv&quot;: &quot;马恩岛语&quot;,<br>    &quot;ha&quot;: &quot;Hausa&quot;,<br>    &quot;haw&quot;: &quot;夏威夷语&quot;,<br>    &quot;he&quot;: &quot;希伯来语&quot;,<br>    &quot;hi&quot;: &quot;印地语&quot;,<br>    &quot;hil&quot;: &quot;希利盖农语&quot;,<br>    &quot;hmn&quot;: &quot;苗语&quot;,<br>    &quot;hr&quot;: &quot;克罗地亚语&quot;,<br>    &quot;hrx&quot;: &quot;洪斯吕克语&quot;,<br>    &quot;ht&quot;: &quot;海地克里奥尔语&quot;,<br>    &quot;hu&quot;: &quot;匈牙利语&quot;,<br>    &quot;hy&quot;: &quot;亚美尼亚语&quot;,<br>    &quot;id&quot;: &quot;印度尼西亚语&quot;,<br>    &quot;ig&quot;: &quot;Igbo&quot;,<br>    &quot;ilo&quot;: &quot;伊洛果语&quot;,<br>    &quot;is&quot;: &quot;冰岛语&quot;,<br>    &quot;it&quot;: &quot;意大利语&quot;,<br>    &quot;iw&quot;: &quot;希伯来语&quot;,<br>    &quot;ja&quot;: &quot;日语&quot;,<br>    &quot;jv&quot;: &quot;爪哇语&quot;,<br>    &quot;jw&quot;: &quot;爪哇语&quot;,<br>    &quot;ka&quot;: &quot;格鲁吉亚语&quot;,<br>    &quot;kk&quot;: &quot;哈萨克语&quot;,<br>    &quot;km&quot;: &quot;高棉语&quot;,<br>    &quot;kn&quot;: &quot;卡纳达语&quot;,<br>    &quot;ko&quot;: &quot;韩语&quot;,<br>    &quot;kri&quot;: &quot;Krio&quot;,<br>    &quot;ku&quot;: &quot;库尔德语（库尔曼吉语）&quot;,<br>    &quot;ktu&quot;: &quot;吉土巴语&quot;,<br>    &quot;ky&quot;: &quot;吉尔吉斯语&quot;,<br>    &quot;la&quot;: &quot;拉丁语&quot;,<br>    &quot;lb&quot;: &quot;卢森堡语&quot;,<br>    &quot;lg&quot;: &quot;干达语（卢干达语）&quot;,<br>    &quot;li&quot;: &quot;林堡语&quot;,<br>    &quot;lij&quot;: &quot;利古里亚语&quot;,<br>    &quot;lmo&quot;: &quot;伦巴第语&quot;,<br>    &quot;ln&quot;: &quot;林加拉语&quot;,<br>    &quot;lo&quot;: &quot;老挝语&quot;,<br>    &quot;lt&quot;: &quot;立陶宛语&quot;,<br>    &quot;ltg&quot;: &quot;拉特加莱语&quot;,<br>    &quot;luo&quot;: &quot;Luo&quot;,<br>    &quot;lus&quot;: &quot;米佐语&quot;,<br>    &quot;lv&quot;: &quot;拉脱维亚语&quot;,<br>    &quot;mai&quot;: &quot;迈蒂利语&quot;,<br>    &quot;mak&quot;: &quot;马卡萨&quot;,<br>    &quot;mg&quot;: &quot;马尔加什语&quot;,<br>    &quot;mi&quot;: &quot;毛利语&quot;,<br>    &quot;min&quot;: &quot;米南语&quot;,<br>    &quot;mk&quot;: &quot;马其顿语&quot;,<br>    &quot;ml&quot;: &quot;马拉雅拉姆语&quot;,<br>    &quot;mn&quot;: &quot;蒙古语&quot;,<br>    &quot;mr&quot;: &quot;马拉地语&quot;,<br>    &quot;ms&quot;: &quot;马来语&quot;,<br>    &quot;mt&quot;: &quot;马耳他语&quot;,<br>    &quot;my&quot;: &quot;缅甸语&quot;,<br>    &quot;ne&quot;: &quot;尼泊尔语&quot;,<br>    &quot;new&quot;: &quot;尼泊尔语（尼瓦尔语）&quot;,<br>    &quot;nl&quot;: &quot;荷兰语&quot;,<br>    &quot;no&quot;: &quot;挪威语&quot;,<br>    &quot;nr&quot;: &quot;恩德贝莱语（南部）&quot;,<br>    &quot;nso&quot;: &quot;北索托语（塞佩蒂语）&quot;,<br>    &quot;nus&quot;: &quot;努尔语&quot;,<br>    &quot;ny&quot;: &quot;齐切瓦语（尼扬贾语）&quot;,<br>    &quot;oc&quot;: &quot;奥克斯坦语&quot;,<br>    &quot;om&quot;: &quot;Oromo&quot;,<br>    &quot;or&quot;: &quot;奥里亚语（奥里亚）&quot;,<br>    &quot;pa&quot;: &quot;旁遮普语&quot;,<br>    &quot;pag&quot;: &quot;邦阿西楠语&quot;,<br>    &quot;pam&quot;: &quot;邦板牙语&quot;,<br>    &quot;pap&quot;: &quot;Papiamento&quot;,<br>    &quot;pl&quot;: &quot;波兰语&quot;,<br>    &quot;ps&quot;: &quot;Pashto&quot;,<br>    &quot;pt&quot;: &quot;葡萄牙语&quot;,<br>    &quot;pt-BR&quot;: &quot;葡萄牙语（巴西）&quot;,<br>    &quot;pt-PT&quot;: &quot;葡萄牙语（葡萄牙）&quot;,<br>    &quot;qu&quot;: &quot;克丘亚语&quot;,<br>    &quot;ro&quot;: &quot;罗马尼亚语&quot;,<br>    &quot;rom&quot;: &quot;罗姆语&quot;,<br>    &quot;rn&quot;: &quot;Rundi&quot;,<br>    &quot;ru&quot;: &quot;俄语&quot;,<br>    &quot;rw&quot;: &quot;卢旺达语&quot;,<br>    &quot;sa&quot;: &quot;梵语&quot;,<br>    &quot;scn&quot;: &quot;西西里语&quot;,<br>    &quot;sd&quot;: &quot;信德语&quot;,<br>    &quot;sg&quot;: &quot;Sango&quot;,<br>    &quot;shn&quot;: &quot;掸语&quot;,<br>    &quot;si&quot;: &quot;僧伽罗语&quot;,<br>    &quot;sk&quot;: &quot;斯洛伐克语&quot;,<br>    &quot;sl&quot;: &quot;斯洛文尼亚语&quot;,<br>    &quot;sm&quot;: &quot;萨摩亚语&quot;,<br>    &quot;sn&quot;: &quot;修纳语&quot;,<br>    &quot;so&quot;: &quot;索马里语&quot;,<br>    &quot;sq&quot;: &quot;阿尔巴尼亚语&quot;,<br>    &quot;sr&quot;: &quot;塞尔维亚语&quot;,<br>    &quot;ss&quot;: &quot;斯瓦特语&quot;,<br>    &quot;st&quot;: &quot;塞索托语&quot;,<br>    &quot;su&quot;: &quot;巽他语&quot;,<br>    &quot;sv&quot;: &quot;瑞典语&quot;,<br>    &quot;sw&quot;: &quot;斯瓦希里语&quot;,<br>    &quot;szl&quot;: &quot;西里西亚语&quot;,<br>    &quot;ta&quot;: &quot;泰米尔语&quot;,<br>    &quot;te&quot;: &quot;泰卢固语&quot;,<br>    &quot;tet&quot;: &quot;德顿语&quot;,<br>    &quot;tg&quot;: &quot;塔吉克语&quot;,<br>    &quot;th&quot;: &quot;泰语&quot;,<br>    &quot;ti&quot;: &quot;提格里尼亚语&quot;,<br>    &quot;tk&quot;: &quot;土库曼语&quot;,<br>    &quot;tl&quot;: &quot;菲律宾语（塔加拉语）&quot;,<br>    &quot;tn&quot;: &quot;茨瓦纳语&quot;,<br>    &quot;tr&quot;: &quot;土耳其语&quot;,<br>    &quot;ts&quot;: &quot;聪加语&quot;,<br>    &quot;tt&quot;: &quot;鞑靼语&quot;,<br>    &quot;ug&quot;: &quot;维吾尔语&quot;,<br>    &quot;uk&quot;: &quot;乌克兰语&quot;,<br>    &quot;ur&quot;: &quot;乌尔都语&quot;,<br>    &quot;uz&quot;: &quot;乌兹别克语&quot;,<br>    &quot;vi&quot;: &quot;越南语&quot;,<br>    &quot;xh&quot;: &quot;科萨语&quot;,<br>    &quot;yi&quot;: &quot;意第绪语&quot;,<br>    &quot;yo&quot;: &quot;约鲁巴语&quot;,<br>    &quot;yua&quot;: &quot;尤卡坦玛雅语&quot;,<br>    &quot;yue&quot;: &quot;粤语&quot;,<br>    &quot;zh&quot;: &quot;简体中文&quot;,<br>    &quot;zh-TW&quot;: &quot;中文（繁体）&quot;,<br>    &quot;zu&quot;: &quot;祖鲁语&quot;</p>
   */
  Target: string
  /**
   * <p>用户拓展参数</p>
   */
  UserExtPara?: string
}

/**
 * CloneViral返回参数结构体
 */
export interface CloneViralResponse {
  /**
   * <p>任务状态，失败时返回FAIL</p>
   */
  Status?: string
  /**
   * <p>失败时返回错误信息</p>
   */
  Message?: string
  /**
   * <p>任务创建成功后，返回的任务ID。 调用查询接口，轮询获取任务进度及生成结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播流 AI 识别结果
 */
export interface LiveStreamAiRecognitionResultInfo {
  /**
   * 内容识别结果列表。
   */
  ResultSet: Array<LiveStreamAiRecognitionResultItem>
}

/**
 * DescribeSampleSnapshotTemplates返回参数结构体
 */
export interface DescribeSampleSnapshotTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 采样截图模板详情列表。
   */
  SampleSnapshotTemplateSet?: Array<SampleSnapshotTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProcessImageTemplates请求参数结构体
 */
export interface DescribeProcessImageTemplatesRequest {
  /**
   * 图片处理模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数 默认值：10；最大值：100。
   */
  Limit?: number
  /**
   * 图片处理模板标识过滤条件。
   */
  Name?: string
  /**
   * 排序方式，OrderBy设置后才有效，可选值：   0：升序   1：降序  默认 0。
   */
  OrderType?: number
  /**
   * 排序字段，可选值：  
Definition：模板唯一标识； 
默认值：创建时间。
   */
  OrderBy?: string
  /**
   * 模板类型过滤条件，可选值： <li>Preset：系统预置模板；</li> <li>Custom：用户自定义模板。</li>
   */
  Type?: string
}

/**
 * 视频编辑/合成任务 图片元素信息。
 */
export interface ComposeImageItem {
  /**
   * 元素对应媒体信息。
   */
  SourceMedia: ComposeSourceMedia
  /**
   * 元素在轨道时间轴上的时间信息，不填则紧跟上一个元素。
   */
  TrackTime?: ComposeTrackTime
  /**
   * 元素中心点距离画布原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 XPos 单位为像素，如 100px 表示 XPos 为100像素。</li>
默认：50%。
   */
  XPos?: string
  /**
   * 元素中心点距离画布原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 YPos 单位为像素，如 100px 表示 YPos 为100像素。</li>
默认：50%。
   */
  YPos?: string
  /**
   * 视频片段的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 Width 单位为像素，如 100px 表示 Width 为100像素。</li>
为空（或0） 的场景：
<li>当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按源素材比例缩放。</li>
<li>当 Width 非空，Height 为空，则 Height 按源素材比例缩放。</li>
   */
  Width?: string
  /**
   * 元素的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示元素 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示元素 Height 单位为像素，如 100px 表示 Height 为100像素。</li>
为空（或0） 的场景：
<li>当 Width、Height 均为空，则 Width 和 Height 取源素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按源素材比例缩放。</li>
<li>当 Width 非空，Height 为空，则 Height 按源素材比例缩放。</li>
   */
  Height?: string
  /**
   * 对图像画面进行的操作，如图像旋转等。
   */
  ImageOperations?: Array<ComposeImageOperation>
}

/**
 * 字幕压制模块配置
 */
export interface SubtitleEmbedConfig {
  /**
   * <p>字体类型，支持：</p><li>hei.ttf：黑体</li><li>song.ttf：宋体</li><li>kai.ttf（推荐）或 simkai.ttf：楷体</li><li>msyh.ttf：微软雅黑</li><li>msyhbd.ttf：微软雅黑加粗</li><li>hkjgt.ttf：华康金刚体</li><li>dhttx.ttf：典黑体特细</li><li>xqgdzt.ttf：喜鹊古字典体</li><li>qpcyt.ttf：巧拼超圆体</li><li>arial.ttf：仅支持英文</li><li>dinalternate.ttf：DIN Alternate Bold</li><li>helveticalt.ttf：Helvetica</li><li>helveticains.ttf：Helvetica Inserat</li><li>trajanpro.ttf：TrajanPro-Bold</li><li>korean.ttf：韩语</li><li>japanese.ttf：日语</li><li>thai.ttf：泰语</li><li>roboto.ttf：Roboto</li><li>notosans.ttf：NotoSans</li><li>notosansthai.ttf：泰语NotoSansThai</li><li>sarabun.ttf：泰语Sarabun</li><li>kanit.ttf：泰语Kanit</li><li>charmonman.ttf：泰语Charmonman</li><li>notonaskharabic.ttf：阿拉伯语NotoNaskhArabic</li><li>notosansdevanagari.ttf：印度语NotoSansDevanagari</li><li>notosanstc.ttf：粤语思源黑体NotoSansTC</li><li>notosanskr.ttf：韩语NotoSansKR</li><li>gothica1.ttf：韩语GothicA1</li><li>nanummyeongjo.ttf：韩语NanumMyeongjo</li><li>notosansjp.ttf：日语NotoSansJP</li><li>notoserifjp.ttf：日语NotoSerifJP</li><li>shipporimincho.ttf：日语ShipporiMincho</li>默认：hei.ttf 黑体。<br>注意：<li>楷体推荐使用kai.ttf</li><li>填了FontPath时FontPath优先</li>
   */
  FontType?: string
  /**
   * <p>自定义字体文件url地址，和CosInputInfo二选一</p>
   */
  FontPath?: string
  /**
   * <p>自定义字体文件cos地址</p>
   */
  CosInputInfo?: CosInputInfo
  /**
   * <p>字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：- 像素：Npx，N范围：(0,4096]。- 百分比：N%，N范围：(0,100]；例如10%表示字幕字体大小=10%*源视频高度。不填且字幕文件无设置时，默认源视频高度的5%。</p>
   */
  FontSize?: number
  /**
   * <p>FontSize单位, 0 像素，1百分比，默认为0，像素</p>
   */
  FontSizeUnit?: number
  /**
   * <p>字体颜色，格式：0xRRGGBB，默认值：0xFFFFFF（白色）。</p>
   */
  FontColor?: string
  /**
   * <p>文字透明度，取值范围：(0, 1]</p><li>0：完全透明</li><li>1：完全不透明</li>默认值：1。
   */
  FontAlpha?: number
  /**
   * <p>字幕x轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[-4096,4096]。- 百分比：N%，N范围：[-100,100]；例如10%表示字幕x坐标=10%*源视频宽度。默认值：0px。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  PosX?: number
  /**
   * <p>PosX单位, 0 像素，1百分比，默认为0，像素</p>
   */
  PosXUnit?: number
  /**
   * <p>字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：- 像素：Npx，N范围：[0,4096]。- 百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%<em>源视频高度。默认值：源视频高度</em>4%。注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  PosY?: number
  /**
   * <p>PosY单位, 0 像素，1百分比，默认为0，像素</p>
   */
  PosYUnit?: number
  /**
   * <p>背景配置</p>
   */
  SubtitleBoardConfig?: SubtitleBoardConfig
  /**
   * <p>排列配置</p>
   */
  SubtitleLayoutConfig?: SubtitleLayoutConfig
  /**
   * <p>文字描边配置</p>
   */
  SubtitleOutlineConfig?: SubtitleOutlineConfig
  /**
   * <p>文字阴影配置</p>
   */
  SubtitleShadowConfig?: SubtitleShadowConfig
  /**
   * <p>源视频尺寸的宽，单位像素值</p>
   */
  SampleWidth?: number
  /**
   * <p>源视频尺寸的高，单位像素值</p>
   */
  SampleHeight?: number
}

/**
 * 任务概要信息
 */
export interface TaskSimpleInfo {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务类型，包含：
<li> WorkflowTask：工作流处理任务；</li>
<li> EditMediaTask：视频编辑任务；</li>
<li> LiveProcessTask：直播处理任务。</li>
   */
  TaskType?: string
  /**
   * 任务创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 任务开始执行时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。若任务尚未开始，该字段为：0000-00-00T00:00:00Z。
   */
  BeginProcessTime?: string
  /**
   * 任务结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。若任务尚未完成，该字段为：0000-00-00T00:00:00Z。
   */
  FinishTime?: string
  /**
   * 子任务类型。
   */
  SubTaskTypes?: Array<string>
}

/**
 * embedding 的结果
 */
export interface EmbeddingResultItem {
  /**
   * <p>向量</p>
   */
  Result?: Array<number>
}

/**
 * 内容审核结果
 */
export interface AiContentReviewResult {
  /**
   * 任务的类型，可以取的值有：
<li>Porn：图片鉴黄</li>
<li>Terrorism：图片敏感</li>
<li>Political：图片敏感</li>
<li>Porn.Asr：Asr 文字鉴黄</li>
<li>Porn.Ocr：Ocr 文字鉴黄</li>
<li>Political.Asr：Asr 文字敏感</li>
<li>Political.Ocr：Ocr 文字敏感</li>
<li>Terrorism.Ocr：Ocr 文字敏感</li>
<li>Prohibited.Asr：Asr 文字鉴违禁</li>
<li>Prohibited.Ocr：Ocr 文字鉴违禁</li>
   */
  Type: string
  /**
   * 采样频率，即对视频每秒截取进行审核的帧数。
   */
  SampleRate: number
  /**
   * 审核的视频时长，单位：秒。
   */
  Duration: number
  /**
   * 视频内容审核智能画面鉴黄任务的查询结果，当任务类型为 Porn 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornTask: AiReviewTaskPornResult
  /**
   * 视频内容审核智能画面敏感任务的查询结果，当任务类型为 Terrorism 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismTask: AiReviewTaskTerrorismResult
  /**
   * 视频内容审核智能画面敏感任务的查询结果，当任务类型为 Political 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalTask: AiReviewTaskPoliticalResult
  /**
   * 视频内容审核 Asr 文字鉴黄任务的查询结果，当任务类型为 Porn.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornAsrTask: AiReviewTaskPornAsrResult
  /**
   * 视频内容审核 Ocr 文字鉴黄任务的查询结果，当任务类型为 Porn.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornOcrTask: AiReviewTaskPornOcrResult
  /**
   * 视频内容审核 Asr 文字敏感任务的查询结果，当任务类型为 Political.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalAsrTask: AiReviewTaskPoliticalAsrResult
  /**
   * 视频内容审核 Ocr 文字敏感任务的查询结果，当任务类型为 Political.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalOcrTask: AiReviewTaskPoliticalOcrResult
  /**
   * 视频内容审核 Ocr 文字敏感任务的查询结果，当任务类型为 Terrorism.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismOcrTask: AiReviewTaskTerrorismOcrResult
  /**
   * 视频内容审核 Asr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProhibitedAsrTask: AiReviewTaskProhibitedAsrResult
  /**
   * 视频内容审核 Ocr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProhibitedOcrTask: AiReviewTaskProhibitedOcrResult
}

/**
 * 直播编排任务输出
 */
export interface LiveActivityResult {
  /**
   * 原子任务类型。
<li>LiveRecord：直播录制。</li>
<li>AiQualityControl：媒体质检。</li>
   */
  ActivityType?: string
  /**
   * 原子任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveActivityResItem?: LiveActivityResItem
}

/**
 * CreateAigcImageTask请求参数结构体
 */
export interface CreateAigcImageTaskRequest {
  /**
   * <p>模型名称。当前支持的模型列表：Hunyuan，Qwen，Vidu，Kling，wand-vega-image。</p>
   */
  ModelName?: string
  /**
   * <p>指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。</p><ol><li>Hunyuan，可选 [3.5-preview、3.0]。</li><li>Vidu，可选 [q2]。</li><li>Kling，可选 [2.1、O1、3.0、3.0-Omni]。</li><li>Qwen，可选 [0925]。</li><li>wand-vega-image，可选[1.0-lite, 1.0-flash, 1.0-pro]。</li></ol>
   */
  ModelVersion?: string
  /**
   * <p>场景化生图使用，仅部分模型支持。</p><p>枚举值：</p><ul><li>3d_panorama： 全景图。仅Hunyuan支持。</li></ul>
   */
  SceneType?: string
  /**
   * <p>生成图片的描述。当未传入参考图片时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>用于描述您想要阻止模型生成的内容。 注意：部分模型支持。</p><p>例如：顶部照明、明亮的色彩、人物、动物、多辆汽车、风。</p>
   */
  NegativePrompt?: string
  /**
   * <p>默认取值为False，模型会严格地遵循指令。<br>如果需要更精细的prompt获得最佳效果，可将此参数设置为True，将自动优化传入的prompt，以提升生成质量。</p>
   */
  EnhancePrompt?: boolean
  /**
   * <p>用于传入参考的资源图片信息，默认支持传入一张图片。</p><p>支持多图输入的模型：</p><ol><li>Kling 2.1，可支持最多 4 张图片输入作为资源图。</li><li>Kling 3.0-Omni，可支持最多 10 张图片输入作为资源图。</li><li>Kling O1，可支持最多 10 张图片输入作为资源图。</li><li>Vidu q2，可支持最多 7 张图片输入作为资源图。</li><li>Hunyuan 3.5-preview 可最多支持5张参数图，3.0 可支持最多 3 张图片输入作为资源图。</li><li>wand-vega-image 最多支持10张，每张大小不超过20M。</li></ol><p>注意：</p><ol><li>推荐图片小于7M，各模型限制不同。</li><li>图片格式支持：jpeg, png, webp。</li></ol>
   */
  ImageInfos?: Array<AigcImageInfo>
  /**
   * <p>指定图片输出张数。目前默认支持输出 1 张。</p>
   */
  OutputImageCount?: number
  /**
   * <p>用于传入模型要求的额外参数。</p>
   */
  ExtraParameters?: AigcImageExtraParam
  /**
   * <p>用于传入一些模型需要的特殊场景参数，Json格式序列化成字符串。 </p><ol><li>Hunyuan 3.0，支持自由设置分辨率宽高，宽、高均在 [512, 2048] 像素范围内，宽高乘积 ≤ 1024x1024 像素。</li><li>Qwen 0925，支持自由设置分辨率宽高，合法总像素范围 [512x512=261632, 2048x2048=4194304]。</li><li>Hunyuan 3.5-preivew, 支持多轮编辑，可通过携带previous_task_id的方式来继续编辑图片。</li></ol><p>示例： {"size":"1024x1024"}， {"previous_task_id":"4-AigcVideo-56349234"}。</p>
   */
  AdditionalParameters?: string
  /**
   * <p>文件结果指定存储Cos桶信息。 注意：需开通Cos，创建并授权MPS_QcsRole角色。</p>
   */
  StoreCosParam?: AigcStoreCosParam
  /**
   * <p>接口操作者名称。</p>
   */
  Operator?: string
}

/**
 * 画面涉敏任务控制参数
 */
export interface TerrorismImgReviewTemplateInfo {
  /**
   * <p>画面涉敏任务开关，可选值：</p><li>ON：开启画面涉敏任务；</li><li>OFF：关闭画面涉敏任务。</li>
   */
  Switch: string
  /**
   * <p>画面涉敏过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>guns：武器枪支；</li><li>crowd：人群聚集；</li><li>bloody：血腥画面；</li><li>police：警察部队；</li><li>banners：涉敏旗帜；</li><li>militant：武装分子；</li><li>explosion：爆炸火灾；</li><li>terrorists：涉敏人物；</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 80 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * ModifySubtitleEmbedTemplate返回参数结构体
 */
export interface ModifySubtitleEmbedTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 线性组装program告警信息详情。
 */
export interface ProgramAlertInfos {
  /**
   * <p>频道ID。</p>
   */
  ChannelId?: string
  /**
   * <p>频道名称。</p>
   */
  ChannelName?: string
  /**
   * <p>ProgramName。</p>
   */
  ProgramId?: string
  /**
   * <p>ProgramName。</p>
   */
  ProgramName?: string
  /**
   * <p>告警事件码。</p>
   */
  Code?: number
  /**
   * <p>告警分类。</p>
   */
  Category?: string
  /**
   * <p>告警消息。</p>
   */
  Message?: string
  /**
   * <p>更新时间。</p>
   */
  LastModifiedTime?: number
}

/**
 * 热词库查询返回结果集
 */
export interface AsrHotwordsSet {
  /**
   * 热词库 Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  HotwordsId?: string
  /**
   * 当前热词库状态，数值表示绑定该热词库的智能字幕模板数量。
Status 为 0 ，表示该热词库没有被智能字幕模板引用可以删除；
Status 不为 0，表示该热词库不能被删除。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * 热词库名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 热词库中的热词数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  WordCount?: number
  /**
   * 热词文件上传时的文件名
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileName?: string
  /**
   * 热词库创建时间 ISOUTC 时间格式  2006-01-02T15:04:05Z
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 热词库创建时间 ISOUTC 时间格式  2006-01-02T15:04:05Z
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 0：临时热词库
1：文件热词库
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
}

/**
 * 片头片尾任务输入类型
 */
export interface AiAnalysisTaskHeadTailInput {
  /**
   * <p>片头片尾识别模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * DeleteSubtitleEmbedTemplate返回参数结构体
 */
export interface DeleteSubtitleEmbedTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageSSAIUsage返回参数结构体
 */
export interface DescribeStreamPackageSSAIUsageResponse {
  /**
   * SSAI用量信息
   */
  Info?: SSAIUsageInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体质检检测策略。
 */
export interface QualityControlStrategy {
  /**
   * 策略类型。取值：
- TimeSpotCheck
   */
  StrategyType?: string
  /**
   * 根据时间的抽检策略。
   */
  TimeSpotCheck?: TimeSpotCheck
}

/**
 * DescribeTranscodeTemplates请求参数结构体
 */
export interface DescribeTranscodeTemplatesRequest {
  /**
   * 转码模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 封装格式过滤条件，可选值：
<li>Video：视频格式，可以同时包含视频流和音频流的封装格式板；</li>
<li>PureAudio：纯音频格式，只能包含音频流的封装格式。</li>
   */
  ContainerType?: string
  /**
   * （建议使用TranscodeType代替）极速高清过滤条件，用于过滤普通转码或极速高清转码模板，可选值：
<li>Common：普通转码模板；</li>
<li>TEHD：极速高清模板。</li>
   */
  TEHDType?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型（替换旧版本 TEHDType），可选值：
<li>Common：普通转码模板；</li>
<li>TEHD：视频极速高清，老的类型（建议使用 TEHD-100） 。</li>
<li>TEHD-100：视频极速高清</li>
<li>TEHD-200：音频极速高清</li>
<li>Enhance：音视频增强模板。</li>
默认空，不限制类型。

   */
  TranscodeType?: string
  /**
   * 转码模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 视频场景化，可选值： 
normal：通用转码场景：通用转码压缩场景。 
pgc：PGC高清影视：压缩时会注重影视剧的观看体验，根据影视剧特性进行ROI编码，同时保留高质量的视频内容和音频。 
materials_video：高清素材：素材资源类场景，对画质要求极高，较多透明画面内容，在压缩的同时接近视觉无损。 
ugc：UGC内容：适用于广泛的UGC/短视频场景，针对短视频的特性优化编码码率， 画质提升，提升业务QOS/QOE指标。 
e-commerce_video：秀场/电商类：压缩时会强调细节清晰度和ROI区域提升，尤其注重保持人脸区域的画质。 
educational_video：教育类：压缩时会强调文字和图像的清晰度和可读性，以便学生更好地理解内容，确保讲解内容清晰传达。 
no_config：未配置。
   */
  SceneType?: string
  /**
   * 转码策略，可选值： 
ultra_compress：极致压缩：相比标准压缩，该策略能在保证一定画质的基础上最大限度压缩码率，极大节约带宽和存储成本。 
standard_compress：综合最优：平衡压缩率与画质，在保证主观画质没有明显降低的情况下尽可能压缩文件。该策略仅收取音视频极速高清转码费用。 
high_compress：码率优先：优先保证降低文件体积大小，可能有一定画质损失。该策略仅收取音视频极速高清转码费用。 
low_compress：画质优先：优先保证画质，压缩出来的文件体积可能相对较大。该策略仅收取音视频极速高清转码费用。 
no_config：未配置。
   */
  CompressType?: string
  /**
   * 增强场景配置，可选值：
<li>common（通用），通用增强参数，适用于各种视频类型的基础优化参数，提升整体画质。</li>
<li>AIGC，整体分辨率提升，利用AI技术提升视频整体分辨率，增强画面清晰度。</li>
<li>short_play（短剧），增强面部与字幕细节，突出人物面部表情细节和字幕清晰度，提升观剧体验。</li>
<li>short_video（短视频），优化复杂多样的画质问题，针对短视频的复杂场景，优化画质，解决多种视觉问题。</li>
<li>game（游戏视频），修复运动模糊，提升细节，重点提升游戏细节清晰度，恢复运动模糊区域，使游戏画面内容更清晰，更丰富。</li>
<li>HD_movie_series（超高清影视剧），获得超高清流畅效果，针对广电/OTT超高清视频的诉求，生成4K 60fps HDR的超高清标准视频。支持广电场景格式标准要求。</li>
<li>LQ_material（低清素材/老片修复），整体分辨率提升，针对老旧视频由于拍摄年代较久存在的分辨率不足、模糊失真、划痕损伤和色温等问题进行专门优化。</li>
<li>lecture（秀场/电商/大会/讲座），美化提升面部效果，针对秀场/电商/大会/讲座等存在人物进行讲解的场景，进行人脸区域、噪声消除、毛刺处理的专门优化。</li>
   */
  EnhanceSceneType?: string
  /**
   * 增强转码类型，可选值：
<li>Common（普通转码）</li>
<li>TEHD-100（极速高清视频转码）</li>
<li>TEHD-200（极速高清音频转码）</li>
   */
  EnhanceTranscodeType?: string
  /**
   * 增强类型，可选值：
<li>VideoEnhance（仅视频增强）</li>
<li>AudioEnhance（仅音频增强）</li>
<li>VideoAudioEnhance（视频音频增强都含）</li>
   */
  EnhanceType?: string
}

/**
 * DetectVideoWatermark请求参数结构体
 */
export interface DetectVideoWatermarkRequest {
  /**
   * <p>输入信息，当前仅支持 URL、COS</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>扩展参数，默认不填</p>
   */
  UserExtPara?: string
}

/**
 * DescribeSmartSubtitleTemplates返回参数结构体
 */
export interface DescribeSmartSubtitleTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 智能字幕模板详情列表。
   */
  SmartSubtitleTemplateSet?: Array<SmartSubtitleTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * LLM 大模型检测结果报告
 */
export interface LLMDetectionReport {
  /**
   * <p>检测结果数量。</p>
   */
  ResultCount?: number
  /**
   * <p>各检测项结果列表。</p>
   */
  ResultSet?: Array<LLMDetectionResultItem>
}

/**
 * DescribeUsageData请求参数结构体
 */
export interface DescribeUsageDataRequest {
  /**
   * <p>起始日期。使用 ISO 日期格式。</p>
   */
  StartTime: string
  /**
   * <p>结束日期，需大于等于起始日期。使用<a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p><p>参数格式：2019-07-16T06:21:28Z</p>
   */
  EndTime: string
  /**
   * <p>查询媒体处理任务类型，默认查询转码。</p><li>Transcode：转码</li><li>Enhance：增强</li><li>AIAnalysis：智能分析</li><li>AIRecognition：智能识别</li><li>AIReview：内容审核</li><li>Snapshot：截图</li><li>AnimatedGraphics：转动图</li><li>AiQualityControl：质检</li><li>Evaluation：视频评测</li><li>ImageProcess: 图片处理</li><li>AddBlindWatermark: 添加基础版权数字水印</li><li>AddNagraWatermark: 添加NAGRA数字水印</li><li>ExtractBlindWatermark: 提取基础版权数字水印</li><li>AIGCVideo: AIGC视频生成</li><li>AIGCImage: AIGC图片生成</li>
   */
  Types?: Array<string>
  /**
   * <p>媒体处理园区，默认返回 ap-guangzhou 园区。</p><li>ap-guangzhou：广州</li><li>ap-hongkong：中国香港</li><li>ap-taipei：中国台北</li><li>ap-singapore：新加坡</li><li>ap-mumbai：印度</li><li>ap-jakarta：雅加达</li><li>ap-seoul：首尔</li><li>ap-bangkok：泰国</li><li>ap-tokyo：日本</li><li>na-siliconvalley：美国硅谷</li><li>na-ashburn：弗吉尼亚</li><li>na-toronto：多伦多</li><li>sa-saopaulo：圣保罗</li><li>eu-frankfurt：法兰克福</li><li>eu-moscow：俄罗斯</li><li>aws：AWS</li>
   */
  ProcessRegions?: Array<string>
}

/**
 * DeleteStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchDeleteStreamLinkFlow返回参数结构体
 */
export interface BatchDeleteStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 编排详情。
 */
export interface SchedulesInfo {
  /**
   * 编排唯一标识。
   */
  ScheduleId?: number
  /**
   * 编排名称。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScheduleName?: string
  /**
   * 编排类型，可选值：
 <li>Preset：系统预置编排；</li>
<li>Custom：用户自定义编排。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 编排状态，取值范围：
Enabled：已启用，
Disabled：已禁用。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 编排绑定的触发规则。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Trigger?: WorkflowTrigger
  /**
   * 编排任务列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Activities?: Array<Activity>
  /**
   * 媒体处理的文件输出存储位置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 媒体处理生成的文件输出的目标目录。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputDir?: string
  /**
   * 任务的事件通知配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskNotifyConfig?: TaskNotifyConfig
  /**
   * 创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * 最后编辑时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * 资源ID，对于没有关联资源ID的，用账号主资源ID填充。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceId?: string
}

/**
 * DisableWorkflow请求参数结构体
 */
export interface DisableWorkflowRequest {
  /**
   * 工作流 ID。
   */
  WorkflowId: number
}

/**
 * 新插帧配置，支持分数帧率
 */
export interface FrameRateWithDenConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 帧率分子，取值范围：非负数，除以分母后小于120，单位：Hz。 默认值 0。 注意：对于转码，该参数会覆盖 VideoTemplate 内部的 Fps。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsNum?: number
  /**
   * 帧率分母，取值范围：大于等于1。 默认值 1。 注意：对于转码，该参数会覆盖 VideoTemplate 内部的 FpsDenominator。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsDen?: number
}

/**
 * 涉敏任务控制参数。
 */
export interface PoliticalConfigureInfoForUpdate {
  /**
   * 画面涉敏控制参数。
   */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfoForUpdate
  /**
   * 语音涉敏控制参数。
   */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfoForUpdate
  /**
   * 文本涉敏控制参数。
   */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfoForUpdate
}

/**
 * 大模型增强
 */
export interface DiffusionEnhanceConfig {
  /**
   * 能力配置开关，可选值：

ON：开启；
OFF：关闭。
默认，OFF。
   */
  Switch?: string
  /**
   * 强度类型，可选值：

weak
normal
strong
默认值：normal。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 音量均衡配置
 */
export interface VolumeBalanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>loudNorm：响度标准化</li>
<li>gainControl：减小突变</li>
默认值：loudNorm。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DescribeWatermarkTemplates返回参数结构体
 */
export interface DescribeWatermarkTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 水印模板详情列表。
   */
  WatermarkTemplateSet?: Array<WatermarkTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamLinkFlowLogs请求参数结构体
 */
export interface DescribeStreamLinkFlowLogsRequest {
  /**
   * 传输流Id。
   */
  FlowId: string
  /**
   * 统计的开始时间，默认为前一小时，最多支持查询近7天。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  StartTime: string
  /**
   * 统计的结束时间，默认为StartTime后一小时，最多支持查询24小时的数据。
UTC时间，如'2020-01-01T12:00:00Z'。
   */
  EndTime: string
  /**
   * 输入或输出类型，可选[input|output]。
   */
  Type: Array<string>
  /**
   * 主通道或备通道，可选[0|1]。
   */
  Pipeline: Array<string>
  /**
   * 每页大小，默认100，范围为[1, 1000]。
   */
  PageSize: number
  /**
   * 按Timestamp升序或降序排序，默认降序，可选[desc|asc]。
   */
  SortType?: string
  /**
   * 页码，默认1，范围为[1, 1000]。
   */
  PageNum?: number
}

/**
 * TimeSignalInfo。
 */
export interface TimeSignalInfo {
  /**
   * EventID。
   */
  EventID?: string
  /**
   * UPIDType。
   */
  UPIDType?: string
  /**
   * UPID。
   */
  UPID?: string
  /**
   * TypeID。
   */
  TypeID?: string
  /**
   * Num。
   */
  Num?: string
  /**
   * Expected。
   */
  Expected?: string
  /**
   * SubsegmentNum。
   */
  SubsegmentNum?: string
  /**
   * SubsegmentsExpected。
   */
  SubsegmentsExpected?: string
}

/**
 * ModifyStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface ModifyStreamPackageLinearAssemblyChannelRequest {
  /**
   * Channel Id。
   */
  Id: string
  /**
   * 修改后的名称。
   */
  Name?: string
  /**
   * 定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排。
   */
  Tier?: string
  /**
   * 频道中的source切换的模式，分Linear线性和Loop循环，直播只支持Linear。
   */
  PlaybackMode?: string
  /**
   * 时移开启开关。
   */
  TimeShiftEnable?: boolean
  /**
   * 时移配置。
   */
  TimeShiftConf?: TimeShiftInfo
  /**
   * 垫片配置。
   */
  SlateConf?: SlateInfo
  /**
   * 输出配置。
   */
  Outputs?: Array<OutputInfo>
}

/**
 * DeleteQualityControlTemplate返回参数结构体
 */
export interface DeleteQualityControlTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAnimatedGraphicsTemplate请求参数结构体
 */
export interface CreateAnimatedGraphicsTemplateRequest {
  /**
   * 帧率，取值范围：[1, 30]，单位：Hz。
   */
  Fps: number
  /**
   * 动图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 动图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 动图格式，取值为 gif 和 webp。默认为 gif。
   */
  Format?: string
  /**
   * 图片质量，取值范围：[1, 100]，默认值为 75。
   */
  Quality?: number
  /**
   * 转动图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * 智能按帧标签任务控制参数
 */
export interface FrameTagConfigureInfo {
  /**
   * 智能按帧标签任务开关，可选值：
<li>ON：开启智能按帧标签任务；</li>
<li>OFF：关闭智能按帧标签任务。</li>
   */
  Switch: string
}

/**
 * 识别音频单句结果
 */
export interface RecognizeAudioSentence {
  /**
   * 在音频中的起始时间，单位秒
   */
  Start?: number
  /**
   * 在音频中的截止时间，单位秒
   */
  End?: number
  /**
   * 音频识别结果
   */
  Text?: string
  /**
   * 字词时间戳结果
   */
  WordsInfo?: Array<WordResult>
}

/**
 * ExecuteFunction请求参数结构体
 */
export interface ExecuteFunctionRequest {
  /**
   * <p>调用后端接口名称。</p>
   */
  FunctionName: string
  /**
   * <p>接口参数，具体参数格式调用时与后端协调。</p>
   */
  FunctionArg: string
}

/**
 * DescribeStreamLinkFlowLogs返回参数结构体
 */
export interface DescribeStreamLinkFlowLogsResponse {
  /**
   * 日志信息列表。
   */
  Infos?: Array<FlowLogInfo>
  /**
   * 当前页码。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 片头片尾结果信息
 */
export interface AiAnalysisTaskHeadTailOutput {
  /**
   * 片头pts。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeadTimeOffset?: number
  /**
   * 片尾pts。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TailTimeOffset?: number
}

/**
 * DescribeVoices返回参数结构体
 */
export interface DescribeVoicesResponse {
  /**
   * <p>错误码，成功时返回0</p>
   */
  ErrorCode?: number
  /**
   * <p>错误信息，成功时返回success</p>
   */
  Msg?: string
  /**
   * <p>符合查询条件的音色总数</p>
   */
  TotalCount?: number
  /**
   * <p>可用音色列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Voices?: Array<VoiceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提取盲水印配置
 */
export interface ExtractBlindWatermarkConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Switch?: string
}

/**
 * DescribeVideoDatabaseEntryTaskDetail返回参数结构体
 */
export interface DescribeVideoDatabaseEntryTaskDetailResponse {
  /**
   * 查询的任务Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskId?: string
  /**
   * 查询的任务的状态，可能为WAITING、PROCESSING、FAIL、SUCCESS。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 查询的任务的结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoDBEntryTaskResults?: Array<VideoDBEntryTaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SimpleAes 加密信息。
 */
export interface SimpleAesDrm {
  /**
   * <p>请求解密秘钥uri地址。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Uri: string
  /**
   * <p>加密key(十六进制32字节字符串)。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key: string
  /**
   * <p>加密初始化向量(十六进制32字节字符串)。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Vector?: string
}

/**
 * AI配音自定义参数
 */
export interface RawAIDubbingParameter {
  /**
   * <p>翻译配置信息。</p>
   */
  TranslateConfig?: DubbingTranslateConfig
  /**
   * <p>字幕配置信息。</p>
   */
  SubtitleConfig?: DubbingSubtitleConfig
  /**
   * <p>配音配置信息。</p>
   */
  DubbingConfig?: DubbingConfig
  /**
   * <p>输出配置信息。</p>
   */
  OutputConfig?: DubbingOutputConfig
}

/**
 * DeleteTranscodeTemplate返回参数结构体
 */
export interface DeleteTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片编码格式参数
 */
export interface ImageEncodeConfig {
  /**
   * 图片格式，取值范围：JPEG、PNG、BMP、WebP，缺省为原图格式。不支持动画。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Format?: string
  /**
   * 图片的相对质量，取值范围：1 - 100，数值以原图质量为标准，缺省为原图质量。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Quality?: number
}

/**
 * 直播 AI 物体识别结果
 */
export interface LiveStreamObjectRecognitionResult {
  /**
   * 识别的物体名称。
   */
  Name?: string
  /**
   * 识别片段起始的 PTS 时间，单位：秒。
   */
  StartPtsOffset?: number
  /**
   * 识别片段终止的 PTS 时间，单位：秒。
   */
  EndPtsOffset?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 截图链接。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
}

/**
 * DescribeStreamPackageSourceLocations返回参数结构体
 */
export interface DescribeStreamPackageSourceLocationsResponse {
  /**
   * SourceLocation列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<SourceLocationInfo>
  /**
   * 页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeImageTaskDetail返回参数结构体
 */
export interface DescribeImageTaskDetailResponse {
  /**
   * <p>任务类型，目前取值有：</p><li>WorkflowTask：工作流处理任务。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskType?: string
  /**
   * <p>任务状态，取值：</p><li>WAITING：等待中；</li><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>任务失败时的错误码。</p>
   */
  ErrCode?: number
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">媒体处理类错误码</a> 列表。</p>
   */
  ErrMsg?: string
  /**
   * <p>任务异常Message。</p>
   */
  Message?: string
  /**
   * <p>图片处理任务的执行状态与结果。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageProcessTaskResultSet?: Array<ImageProcessTaskResult>
  /**
   * <p>任务的创建时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>任务执行完毕的时间，采用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FinishTime?: string
  /**
   * <p>模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>任务发起参数。</p>
   */
  ImageTask?: ImageTaskInput
  /**
   * <p>图片任务输入信息。</p>
   */
  InputInfo?: MediaInputInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePersonSamples返回参数结构体
 */
export interface DescribePersonSamplesResponse {
  /**
   * 符合条件的记录总数。
   */
  TotalCount?: number
  /**
   * 素材信息。
   */
  PersonSet?: Array<AiSamplePerson>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 源文件信息。
 */
export interface SourcePackageConf {
  /**
   * group名称，当channel为Linear模式并且选择了vod source的时候，该group 名称和channel output的输出组名称对应。
   */
  GroupName?: string
  /**
   * 类型，区分HLS和DASH，可选值：HLS、DASH。
   */
  Type?: string
  /**
   * 访问路径。
   */
  Path?: string
}

/**
 * DescribeStreamLinkFlows请求参数结构体
 */
export interface DescribeStreamLinkFlowsRequest {
  /**
   * 当前页数，默认1。
   */
  PageNum?: number
  /**
   * 每页大小，默认10。
   */
  PageSize?: number
}

/**
 * 用于AIGC视频生成的参考视频素材。
 */
export interface AigcAudioReferenceVideoInfo {
  /**
   * <p>参考视频url。需要外网可访问。</p>
   */
  VideoUrl?: string
}

/**
 * ModifySchedule返回参数结构体
 */
export interface ModifyScheduleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 鉴黄任务控制参数
 */
export interface PornConfigureInfo {
  /**
   * 画面鉴黄控制参数。
   */
  ImgReviewInfo?: PornImgReviewTemplateInfo
  /**
   * 语音鉴黄控制参数。
   */
  AsrReviewInfo?: PornAsrReviewTemplateInfo
  /**
   * 文本鉴黄控制参数。
   */
  OcrReviewInfo?: PornOcrReviewTemplateInfo
}

/**
 * 物体识别结果片段。
 */
export interface AiRecognitionTaskObjectSeqmentItem {
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * 修改输入信息的参数。
 */
export interface ModifyInput {
  /**
   * 输入Id。
   */
  InputId: string
  /**
   * 输入名称。
   */
  InputName: string
  /**
   * 输入描述。
   */
  Description: string
  /**
   * 允许的推流的IP，CIDR格式。
   */
  AllowIpList: Array<string>
  /**
   * SRT的配置信息。
   */
  SRTSettings: CreateInputSRTSettings
  /**
   * RTP的配置信息。
   */
  RTPSettings: CreateInputRTPSettings
  /**
   * 输入的协议，可选[SRT|RTP|RTMP|RTMP_PULL|RTSP_PULL|RIST]。	-
   */
  Protocol?: string
  /**
   * 输入的主备开关，可选[OPEN|CLOSE]。
   */
  FailOver?: string
  /**
   * RTMP_PULL的配置信息。
   */
  RTMPPullSettings?: CreateInputRTMPPullSettings
  /**
   * RTSP_PULL的配置信息。
   */
  RTSPPullSettings?: CreateInputRTSPPullSettings
  /**
   * HLS_PULL的配置信息。
   */
  HLSPullSettings?: CreateInputHLSPullSettings
  /**
   * 延播平滑吐流配置信息。
   */
  ResilientStream?: ResilientStreamConf
  /**
   * 绑定的输入安全组 ID。 仅支持关联一组安全组。
   */
  SecurityGroupIds?: Array<string>
  /**
   * 可用区，非必填，最多支持输入两个可用区，对于需改接口，只要第二个可用区会参与到资源分配。如果input开启容灾或者涉及RTSP_PULL协议切换时有效(会重新分配地址)。
   */
  Zones?: Array<string>
  /**
   * RIST的配置信息。
   */
  RISTSettings?: CreateInputRISTSettings
  /**
   * 输入节点的地区
   */
  InputRegion?: string
  /**
   * 冷热备相关
   */
  FailOverOption?: FailOverOption
}

/**
 * 图片降噪配置
 */
export interface ImageDenoiseConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>weak</li>
<li>strong</li>
默认值：weak。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 视频降噪配置
 */
export interface VideoDenoiseConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>weak</li>
<li>strong</li>
默认值：weak。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * 物体识别结果。
 */
export interface AiRecognitionTaskObjectResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 物体识别任务输入信息。
   */
  Input?: AiRecognitionTaskObjectResultInput
  /**
   * 物体识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskObjectResultOutput
}

/**
 * ActivateSSAI返回参数结构体
 */
export interface ActivateSSAIResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIAnalysisTemplates返回参数结构体
 */
export interface DescribeAIAnalysisTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 视频内容分析模板详情列表。
   */
  AIAnalysisTemplateSet?: Array<AIAnalysisTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于AIGC创作视频时用到的扩展参数信息。
 */
export interface AigcVideoExtraParam {
  /**
   * <p>生成视频的分辨率，分辨率与选择模型及设置的视频时长相关。 </p><p>不同模型支持的分辨率选项:</p><ol><li>Kling 720P(默认)，1080P。Kling 3.0、Kling 3.0-Omni 支持 4K。</li><li>Hailuo 768P(默认)，1080P。</li><li>Vidu 540P，720P(默认)，1080P。</li><li>PixVerse 540P，720P(默认)，1080P。</li><li>H2 720P，1080P(默认)。</li></ol><p>注意：除模型可支持的分辨率外，还可以生成 2K、4K分辨率。</p>
   */
  Resolution?: string
  /**
   * <p>指定所生成视频的宽高比。 </p><p>不同模型对于此参数的支持：</p><ol><li>Kling 仅文生视频支持, 16:9(默认值)、9:16、 1:1。</li><li>Hailuo 暂不支持。</li><li>Vidu 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、1:1]，其中仅 q2 支持 4:3、3:4。</li><li>PixVerse 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、1:1、2:3、3:2、21:9]，其中仅 v6、c1 支持 2:3、3:2、21:9。</li><li>H2 仅文生和参考图生视频支持 [16:9、9:16、4:3、3:4、4:5、5:4、1:1、21:9、9:21]。</li></ol><p>注：关于具体模型支持的宽高比例，可查看具体模型官网介绍获取更完整描述。</p>
   */
  AspectRatio?: string
  /**
   * <p>是否添加图标水印。</p><ol><li>Hailuo 支持此参数。</li><li>Kling 支持此参数。</li><li>Vidu 支持此参数。</li><li>H2 支持此参数。</li></ol>
   */
  LogoAdd?: number
  /**
   * <p>为视频生成音频。接受的值包括 true 或 false。 </p><p>支持此参数的模型：</p><ol><li>Vidu，仅 q3 系列模型支持该参数，默认 false。</li><li>PixVerse，默认 false。</li><li>Kling，默认 false。</li></ol>
   */
  EnableAudio?: boolean
  /**
   * <p>错峰模型，目前仅支持Vidu模型。<br>错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消。</p>
   */
  OffPeak?: boolean
  /**
   * <p>是否为生成的视频添加背景音乐。默认：false，可选值 true 、false。<br>注意：部分模型的版本支持。</p>
   */
  EnableBgm?: boolean
}

/**
 * 智能标签任务控制参数
 */
export interface TagConfigureInfo {
  /**
   * 智能标签任务开关，可选值：
<li>ON：开启智能标签任务；</li>
<li>OFF：关闭智能标签任务。</li>
   */
  Switch: string
}

/**
 * CloneVoice请求参数结构体
 */
export interface CloneVoiceRequest {
  /**
   * <p>克隆音频base64编码</p>
   */
  AudioData?: string
  /**
   * <p>克隆音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>克隆音频语言，默认中文。 当前支持语言同语音合成TextLang</p>
   */
  AudioLang?: string
  /**
   * <p>音色属性。音色查询和匹配使用</p>
   */
  VoiceProfile?: VoiceProfile
  /**
   * <p>试听文本</p>
   */
  Text?: string
  /**
   * <p>试听文本语言，不填默认自动检测。当前支持语言同语音合成</p>
   */
  TextLang?: string
  /**
   * <p>输出相关参数，可以指定输出音频形式等。默认输出音频base64。</p>
   */
  Output?: SyncDubbingOutputOption
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 语音关键词识别结果。
 */
export interface AiRecognitionTaskAsrWordsResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 语音关键词识别任务输入信息。
   */
  Input?: AiRecognitionTaskAsrWordsResultInput
  /**
   * 语音关键词识别任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskAsrWordsResultOutput
}

/**
 * DescribeAigcVideoTask请求参数结构体
 */
export interface DescribeAigcVideoTaskRequest {
  /**
   * 创建AIGC生视频任务时，返回的任务ID。
   */
  TaskId: string
}

/**
 * 片头片尾结果类型
 */
export interface AiAnalysisTaskHeadTailResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 片头片尾任务输入。
   */
  Input?: AiAnalysisTaskHeadTailInput
  /**
   * 片头片尾任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskHeadTailOutput
}

/**
 * CreateSampleSnapshotTemplate请求参数结构体
 */
export interface CreateSampleSnapshotTemplateRequest {
  /**
   * 采样截图类型，取值：
<li>Percent：按百分比。</li>
<li>Time：按时间间隔。</li>
   */
  SampleType: string
  /**
   * 采样间隔。
<li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li>
<li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval: number
  /**
   * 采样截图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 图片格式，取值为 jpg、png、webp。默认为 jpg。
   */
  Format?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType?: string
}

/**
 * 媒体处理任务信息
 */
export interface WorkflowTask {
  /**
   * <p>媒体处理任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务流状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>源异常时返回非0错误码，返回0 时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>源异常时返回对应异常Message，否则请使用各个具体任务的 Message。</p>
   */
  Message?: string
  /**
   * <p>媒体处理的目标文件信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InputInfo?: MediaInputInfo
  /**
   * <p>原始视频的元信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * <p>媒体处理任务的执行状态与结果。</p>
   */
  MediaProcessResultSet?: Array<MediaProcessTaskResult>
  /**
   * <p>视频内容审核任务的执行状态与结果。</p>
   */
  AiContentReviewResultSet?: Array<AiContentReviewResult>
  /**
   * <p>视频内容分析任务的执行状态与结果。</p>
   */
  AiAnalysisResultSet?: Array<AiAnalysisResult>
  /**
   * <p>视频内容识别任务的执行状态与结果。</p>
   */
  AiRecognitionResultSet?: Array<AiRecognitionResult>
  /**
   * <p>媒体质检任务的执行状态与结果。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiQualityControlTaskResult?: ScheduleQualityControlTaskResult
  /**
   * <p>智能字幕任务的执行结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartSubtitlesTaskResult?: Array<SmartSubtitlesResult>
  /**
   * <p>智能擦除任务的执行结果</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartEraseTaskResult?: SmartEraseTaskResult
  /**
   * <p>AI配音任务的执行结果。</p>
   */
  AiDubbingTaskResult?: AIDubbingTaskResult
}

/**
 * DescribeAigcVideoTask返回参数结构体
 */
export interface DescribeAigcVideoTaskResponse {
  /**
   * 任务当前状态。 WAIT：等待中， RUN：执行中， FAIL：任务失败， DONE：任务成功。
   */
  Status?: string
  /**
   * 当任务状态为 DONE时，返回视频Url列表，视频存储12小时，请尽快取走使用。
   */
  VideoUrls?: Array<string>
  /**
   * 输出视频的分辨率。示例：1080*720；
   */
  Resolution?: string
  /**
   * 当任务状态为 FAIL时，返回失败信息。
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSmartEraseTemplate返回参数结构体
 */
export interface DeleteSmartEraseTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容审核 Asr 文字鉴黄任务结果类型
 */
export interface AiReviewTaskPornAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 内容审核 Asr 文字鉴黄任务输入。
   */
  Input?: AiReviewPornAsrTaskInput
  /**
   * 内容审核 Asr 文字鉴黄任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiReviewPornAsrTaskOutput
}

/**
 * ModifyStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface ModifyStreamPackageLinearAssemblyChannelResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户自定义文本审核任务控制参数。
 */
export interface UserDefineOcrTextReviewTemplateInfoForUpdate {
  /**
   * <p>用户自定义文本审核任务开关，可选值：</p><li>ON：开启自定义文本审核任务；</li><li>OFF：关闭自定义文本审核任务。</li>
   */
  Switch?: string
  /**
   * <p>用户自定义文本过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。<br>标签个数最多 10 个，每个标签长度最多 16 个字符。</p>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * ModifyBlindWatermarkTemplate请求参数结构体
 */
export interface ModifyBlindWatermarkTemplateRequest {
  /**
   * 数字水印模板唯一标识。
   */
  Definition: number
  /**
   * 数字水印模板名称，支持 中文、英文、数字、_、-和. 六种格式，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 数字水印模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 数字水印文字内容，长度不超过64个字符，NAGRA水印类型的模板不支持修改文字内容。
   */
  TextContent?: string
  /**
   * 数字水印强度。 default: 默认，高清画质和抗性平衡 stronger:画质清晰，抗性较强 strongest:画质一般，抗性最强
   */
  Strength?: string
}

/**
 * 内容审核鉴黄任务输入参数类型
 */
export interface AiReviewPornTaskInput {
  /**
   * 鉴黄模板 ID。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Definition: number
}

/**
 * 用户自定义审核任务控制参数
 */
export interface UserDefineConfigureInfo {
  /**
   * 用户自定义人物审核控制参数。
   */
  FaceReviewInfo?: UserDefineFaceReviewTemplateInfo
  /**
   * 用户自定义语音审核控制参数。
   */
  AsrReviewInfo?: UserDefineAsrTextReviewTemplateInfo
  /**
   * 用户自定义文本审核控制参数。
   */
  OcrReviewInfo?: UserDefineOcrTextReviewTemplateInfo
}

/**
 * 媒体处理 URL 对象信息。
 */
export interface UrlInputInfo {
  /**
   * 视频的 URL。
   */
  Url: string
}

/**
 * 视频编辑/合成任务 音频流信息。
 */
export interface ComposeAudioStream {
  /**
   * 音频流的编码方式，可选值：
<li>AAC：AAC 编码（默认），用于容器为 mp4。</li>
<li>MP3：mp3 编码，用于容器为 mp3。</li>
   */
  Codec?: string
  /**
   * 音频流的采样率，单位：Hz，可选值：
<li>16000（默认）</li>
<li>32000</li>
<li>44100</li>
<li>48000</li>
   */
  SampleRate?: number
  /**
   * 声道数，可选值：
<li>1：单声道 。</li>
<li>2：双声道（默认）。</li>
   */
  AudioChannel?: number
  /**
   * 参考码率，单位 kbps，范围：26~10000。
如果设置，编码时会尽量按该码率进行编码。
如果不设置，服务将根据音频参数自动采用合适的码率。
   */
  Bitrate?: number
}

/**
 * DetectVideoWatermark返回参数结构体
 */
export interface DetectVideoWatermarkResponse {
  /**
   * <p>是否存在水印的置信度</p><p>取值范围：[0, 100]</p>
   */
  Confidence?: number
  /**
   * <p>视频中是否存在水印</p>
   */
  HasWatermark?: boolean
  /**
   * <p>关于水印的一些描述性说明</p>
   */
  Description?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 翻译片段。
 */
export interface SmartSubtitleTaskTransTextSegmentItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>识别文本。</p>
   */
  Text?: string
  /**
   * <p>翻译文本。</p>
   */
  Trans?: string
  /**
   * <p>字词时间戳信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Wordlist?: Array<WordResult>
  /**
   * <p>说话人ID（如启用说话人识别）</p>
   */
  SpeakerId?: string
}

/**
 * 图片处理编排中使用的输入参数。
 */
export interface AddOnImageInput {
  /**
   * <p>图片类型。</p>
   */
  Type?: string
  /**
   * <p>图片路径。</p>
   */
  Image?: MediaInputInfo
}

/**
 * DescribeVoices请求参数结构体
 */
export interface DescribeVoicesRequest {
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>音色类别</p><p>枚举值：</p><ul><li>system： 系统音色</li><li>clone： 克隆音色</li><li>design： 设计音色</li><li>all： 所有音色（默认）</li></ul>
   */
  VoiceType?: string
  /**
   * <p>音色名</p>
   */
  VoiceName?: string
  /**
   * <p>音色描述</p>
   */
  Description?: string
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男</li><li>female： 女</li><li>unknown： 未知</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄</p><p>枚举值：</p><ul><li>child： 儿童</li><li>teenager： 少年</li><li>youth： 青年</li><li>middle_aged： 中年</li><li>senior： 老年</li><li>unknown： 未知</li></ul>
   */
  Age?: string
  /**
   * <p>语言</p>
   */
  Languages?: Array<string>
  /**
   * <p>标签</p>
   */
  Labels?: Array<string>
  /**
   * <p>场景</p>
   */
  Scenes?: Array<string>
  /**
   * <p>分页查询页码。从1开始，默认1</p>
   */
  PageNum?: number
  /**
   * <p>页大小。不填默认返回所有符合条件数据</p>
   */
  PageSize?: number
  /**
   * <p>扩展参数，json字符串</p><p>其他筛选条件voiceName String 音色名，模糊匹配labels Array of String 标签，匹配包含这些标签的音色</p>
   */
  ExtParam?: string
}

/**
 * ActivateSSAI请求参数结构体
 */
export type ActivateSSAIRequest = null

/**
 * 智能人脸识别输出。
 */
export interface AiRecognitionTaskFaceResultOutput {
  /**
   * 智能人脸识别结果集。
   */
  ResultSet: Array<AiRecognitionTaskFaceResultItem>
}

/**
 * 图片处理图层融合功能图层数据结构
 */
export interface ImageComposeLayer {
  /**
   * <p>图层堆叠顺序，必填。同一请求内不可重复，数值越大越靠上（建议从 0 开始连续编号）。</p>
   */
  ZIndex?: number
  /**
   * <p>图层图片来源，必填。支持 URL / COS / AWS-S3 / VOD。</p>
   */
  InputInfo?: MediaInputInfo
  /**
   * <p>图层在画布中的位置与尺寸，必填。长度为 4 的数组 [X1, Y1, X2, Y2]：左上角 + 右下角坐标，要求 X2 &gt; X1、Y2 &gt;    Y1。</p><p>两种语义（与图片擦除能力的 BoundingBox 对齐）：</p><ul><li>像素：坐标值，取值范围 [-10240,    10240]，允许为负或超出画布（超出部分被裁掉）；</li><li>比例：各值 ∈ [-1, 1]，按画布宽高换算（x 乘画布宽、y    乘画布高）。</li></ul><p>图层会缩放填满该矩形；超出画布的部分一律裁掉，输出尺寸恒等于画布尺寸。</p>
   */
  BoundingBox?: Array<number>
  /**
   * <p>坐标单位，与图片擦除能力对齐。取值：</p><ul><li>0：自动判定（不传时的默认值）；</li><li>1：比例；</li><li>2：像素。</li></ul><p>自动判定规则：四个值全部大于 1 按像素解释、全部不大于 1 按比例解释；混合取值会返回InvalidParameter，建议始终显式指定。</p>
   */
  BoundingBoxUnitType?: number
}

/**
 * 画面鉴黄任务控制参数。
 */
export interface PornImgReviewTemplateInfoForUpdate {
  /**
   * 画面鉴黄任务开关，可选值：
<li>ON：开启画面鉴黄任务；</li>
<li>OFF：关闭画面鉴黄任务。</li>
   */
  Switch?: string
  /**
   * 画面鉴黄过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：
<li>porn：色情；</li>
<li>vulgar：低俗；</li>
<li>intimacy：亲密行为；</li>
<li>sexy：性感。</li>
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeStreamPackageSSAIChannels请求参数结构体
 */
export interface DescribeStreamPackageSSAIChannelsRequest {
  /**
   * 页码，默认1。
   */
  PageNum?: number
  /**
   * 每页大小，默认10。
   */
  PageSize?: number
}

/**
 * DescribeAdaptiveDynamicStreamingTemplates请求参数结构体
 */
export interface DescribeAdaptiveDynamicStreamingTemplatesRequest {
  /**
   * 转自适应码流模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 是否为纯音频，0表示视频，1表示纯音频
默认值：0
   */
  PureAudio?: number
  /**
   * 自适应转码模板标识过滤条件，长度限制：64 个字符
   */
  Name?: string
}

/**
 * CreateWatermarkTemplate返回参数结构体
 */
export interface CreateWatermarkTemplateResponse {
  /**
   * 水印模板唯一标识。
   */
  Definition?: number
  /**
   * 水印图片地址，仅当 Type 为 image，该字段有效。
   */
  ImageUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 画面鉴黄任务控制参数
 */
export interface PornImgReviewTemplateInfo {
  /**
   * 画面鉴黄任务开关，可选值：
<li>ON：开启画面鉴黄任务；</li>
<li>OFF：关闭画面鉴黄任务。</li>
   */
  Switch: string
  /**
   * 画面鉴黄过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：
<li>porn：色情；</li>
<li>vulgar：低俗；</li>
<li>intimacy：亲密行为；</li>
<li>sexy：性感。</li>
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 0 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DeleteStreamPackageSourceLocation请求参数结构体
 */
export interface DeleteStreamPackageSourceLocationRequest {
  /**
   * SourceLocation Id。
   */
  Id: string
}

/**
 * DescribeStreamPackageLinearAssemblyProgram返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyProgramResponse {
  /**
   * Program信息。
   */
  Info?: LinearAssemblyProgramInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Ocr 文字敏感信息
 */
export interface AiReviewPoliticalOcrTaskOutput {
  /**
   * Ocr 文字敏感评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字敏感结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有敏感嫌疑的视频片段列表。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
}

/**
 * 文本全文本识别任务控制参数
 */
export interface OcrFullTextConfigureInfo {
  /**
   * 文本全文识别任务开关，可选值：
<li>ON：开启智能文本全文识别任务；</li>
<li>OFF：关闭智能文本全文识别任务。</li>
   */
  Switch: string
}

/**
 * CreateStreamLinkInput请求参数结构体
 */
export interface CreateStreamLinkInputRequest {
  /**
   * <p>媒体传输流ID。</p>
   */
  FlowId: string
  /**
   * <p>流的输入组。</p>
   */
  InputGroup?: Array<CreateInput>
}

/**
 * TextTranslation返回参数结构体
 */
export interface TextTranslationResponse {
  /**
   * <p>翻译后的文本</p>
   */
  TargetText?: string
  /**
   * <p>源语言，详见入参Source</p>
   */
  Source?: string
  /**
   * <p>目标语言，详见入参Target</p>
   */
  Target?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyStreamLinkSecurityGroup返回参数结构体
 */
export interface ModifyStreamLinkSecurityGroupResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveRecordTemplate请求参数结构体
 */
export interface ModifyLiveRecordTemplateRequest {
  /**
   * 录制模板唯一标识。
   */
  Definition: number
  /**
   * HLS配置参数，和MP4Configure需要二选一必填。
   */
  HLSConfigure?: HLSConfigureInfo
  /**
   * MP4配置参数，和HLSConfigure需要二选一必填。
   */
  MP4Configure?: MP4ConfigureInfo
  /**
   * 录制模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 录制类型，取值为video（音视频录制）、audio（纯音频录制）、auto（自动探测）。
   */
  RecordType?: string
}

/**
 * 图片处理相关提示词。
 */
export interface ImageProcessPrompt {
  /**
   * <p>图片处理相关的prompt。</p>
   */
  Prompt?: string
  /**
   * <p>prompt 对应的 role。</p>
   */
  Role?: string
}

/**
 * ModifySmartSubtitleTemplate请求参数结构体
 */
export interface ModifySmartSubtitleTemplateRequest {
  /**
   * <p>智能字幕模板唯一标识</p>
   */
  Definition: number
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
   */
  TranslateSwitch?: string
  /**
   * <p>智能字幕模板名称<br>长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>智能字幕模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>智能字幕视频源语言<br>OCR识别仅支持以下语言：<br><code>zh_en</code>：中英<br><code>multi</code>：其他<br>ASR识别和纯字幕翻译当前支持以下语言：<br><code>auto</code>：自动识别<br><code>zh</code>：简体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>vi</code>：越南语<br><code>ms</code>：马来语<br><code>id</code>：印度尼西亚语<br><code>fil</code>：菲律宾语<br><code>th</code>：泰语<br><code>pt</code>：葡萄牙语<br><code>tr</code>：土耳其语<br><code>ar</code>：阿拉伯语<br><code>es</code>：西班牙语<br><code>hi</code>：印地语<br><code>fr</code>：法语<br><code>de</code>：德语<br><code>it</code>：意大利语<br><code>zh_dialect</code>：中文方言<br><code>zh_en</code>：中英<br><code>yue</code>：粤语<br><code>ru</code>：俄语<br><code>prime_zh</code>：中英方言<br><code>af-ZA</code>：南非荷兰语（南非）<br><code>sq-AL</code>：阿尔巴尼亚语（阿尔巴尼亚）<br><code>am-ET</code>：阿姆哈拉语（埃塞俄比亚）<br><code>ar-DZ</code>：阿拉伯语（阿尔及利亚）<br><code>ar-BH</code>：阿拉伯语（巴林）<br><code>ar-EG</code>：阿拉伯语（埃及）<br><code>ar-IQ</code>：阿拉伯语（伊拉克）<br><code>ar-IL</code>：阿拉伯语（以色列）<br><code>ar-JO</code>：阿拉伯语（约旦）<br><code>ar-KW</code>：阿拉伯语（科威特）<br><code>ar-LB</code>：阿拉伯语（黎巴嫩）<br><code>ar-MR</code>：阿拉伯语（毛里塔尼亚）<br><code>ar-MA</code>：阿拉伯语（摩洛哥）<br><code>ar-OM</code>：阿拉伯语（阿曼）<br><code>ar-QA</code>：阿拉伯语（卡塔尔）<br><code>ar-SA</code>：阿拉伯语（沙特阿拉伯）<br><code>ar-PS</code>：阿拉伯语（巴勒斯坦国）<br><code>ar-SY</code>：阿拉伯语（叙利亚）<br><code>ar-TN</code>：阿拉伯语（突尼斯）<br><code>ar-AE</code>：阿拉伯语（阿拉伯联合酋长国）<br><code>ar-YE</code>：阿拉伯语（也门）<br><code>hy-AM</code>：亚美尼亚语（亚美尼亚）<br><code>az-AZ</code>：阿塞拜疆语（阿塞拜疆）<br><code>eu-ES</code>：巴斯克语（西班牙）<br><code>bn-BD</code>：孟加拉语（孟加拉）<br><code>bn-IN</code>：孟加拉语（印度）<br><code>bs-BA</code>：波斯尼亚语（波斯尼亚和黑塞哥维那）<br><code>bg-BG</code>：保加利亚语（保加利亚）<br><code>my-MM</code>：缅甸语（缅甸）<br><code>ca-ES</code>：加泰罗尼亚语（西班牙）<br><code>hr-HR</code>：克罗地亚语（克罗地亚）<br><code>cs-CZ</code>：捷克语（捷克共和国）<br><code>da-DK</code>：丹麦语（丹麦）<br><code>nl-BE</code>：荷兰语（比利时）<br><code>nl-NL</code>：荷兰语（荷兰）<br><code>en-AU</code>：英语（澳大利亚）<br><code>en-CA</code>：英语（加拿大）<br><code>en-GH</code>：英语（加纳）<br><code>en-HK</code>：英语（中国香港）<br><code>en-IN</code>：英语（印度）<br><code>en-IE</code>：英语（爱尔兰）<br><code>en-KE</code>：英语（肯尼亚）<br><code>en-NZ</code>：英语（新西兰）<br><code>en-NG</code>：英语（尼日利亚）<br><code>en-PK</code>：英语（巴基斯坦）<br><code>en-PH</code>：英语（菲律宾）<br><code>en-SG</code>：英语（新加坡）<br><code>en-ZA</code>：英语（南非）<br><code>en-TZ</code>：英语（坦桑尼亚）<br><code>en-GB</code>：英语（英国）<br><code>en-US</code>：英语（美国）<br><code>et-EE</code>：爱沙尼亚语（爱沙尼亚）<br><code>fil-PH</code>：菲律宾语（菲律宾）<br><code>fi-FI</code>：芬兰语（芬兰）<br><code>fr-BE</code>：法语（比利时）<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fr-CH</code>：法语（瑞士）<br><code>gl-ES</code>：加利西亚语（西班牙）<br><code>ka-GE</code>：格鲁吉亚语（格鲁吉亚）<br><code>el-GR</code>：希腊语（希腊）<br><code>gu-IN</code>：古吉拉特语（印度）<br><code>iw-IL</code>：希伯来语（以色列）<br><code>hi-IN</code>：印地语（印度）<br><code>hu-HU</code>：匈牙利语（匈牙利）<br><code>is-IS</code>：冰岛语（冰岛）<br><code>id-ID</code>：印度尼西亚语（印度尼西亚）<br><code>it-IT</code>：意大利语（意大利）<br><code>it-CH</code>：意大利语（瑞士）<br><code>ja-JP</code>：日语（日本）<br><code>jv-ID</code>：爪哇语（印度尼西亚）<br><code>kn-IN</code>：卡纳达语（印度）<br><code>kk-KZ</code>：哈萨克语（哈萨克斯坦）<br><code>km-KH</code>：高棉语（柬埔寨）<br><code>rw-RW</code>：卢旺达语（卢旺达）<br><code>ko-KR</code>：韩语（韩国）<br><code>lo-LA</code>：老挝语（老挝）<br><code>lv-LV</code>：拉脱维亚语（拉脱维亚）<br><code>lt-LT</code>：立陶宛语（立陶宛）<br><code>mk-MK</code>：马其顿语（北马其顿）<br><code>ms-MY</code>：马来语（马来西亚）<br><code>ml-IN</code>：马拉雅拉姆语（印度）<br><code>mr-IN</code>：马拉地语（印度）<br><code>mn-MN</code>：蒙古语（蒙古）<br><code>ne-NP</code>：尼泊尔语（尼泊尔）<br><code>no-NO</code>：博克马尔挪威语（挪威）<br><code>fa-IR</code>：波斯语（伊朗）<br><code>pl-PL</code>：波兰语（波兰）<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>ro-RO</code>：罗马尼亚语（罗马尼亚）<br><code>ru-RU</code>：俄语（俄罗斯）<br><code>sr-RS</code>：塞尔维亚语（塞尔维亚）<br><code>si-LK</code>：僧伽罗语（斯里兰卡）<br><code>sk-SK</code>：斯洛伐克语（斯洛伐克）<br><code>sl-SI</code>：斯洛文尼亚语（斯洛文尼亚）<br><code>st-ZA</code>：南索托语（南非）<br><code>es-AR</code>：西班牙语（阿根廷）<br><code>es-BO</code>：西班牙语（玻利维亚）<br><code>es-CL</code>：西班牙语（智利）<br><code>es-CO</code>：西班牙语（哥伦比亚）<br><code>es-CR</code>：西班牙语（哥斯达黎加）<br><code>es-DO</code>：西班牙语（多米尼加共和国）<br><code>es-EC</code>：西班牙语（厄瓜多尔）<br><code>es-SV</code>：西班牙语（萨尔瓦多）<br><code>es-GT</code>：西班牙语（危地马拉）<br><code>es-HN</code>：西班牙语（洪都拉斯）<br><code>es-MX</code>：西班牙语（墨西哥）<br><code>es-NI</code>：西班牙语（尼加拉瓜）<br><code>es-PA</code>：西班牙语（巴拿马）<br><code>es-PY</code>：西班牙语（巴拉圭）<br><code>es-PE</code>：西班牙语（秘鲁）<br><code>es-PR</code>：西班牙语（波多黎各）<br><code>es-ES</code>：西班牙语（西班牙）<br><code>es-US</code>：西班牙语（美国）<br><code>es-UY</code>：西班牙语（乌拉圭）<br><code>es-VE</code>：西班牙语（委内瑞拉）<br><code>su-ID</code>：巽他语（印度尼西亚）<br><code>sw-KE</code>：斯瓦希里语（肯尼亚）<br><code>sw-TZ</code>：斯瓦希里语（坦桑尼亚）<br><code>sv-SE</code>：瑞典语（瑞典）<br><code>ta-IN</code>：泰米尔语（印度）<br><code>ta-MY</code>：泰米尔语（马来西亚）<br><code>ta-SG</code>：泰米尔语（新加坡）<br><code>ta-LK</code>：泰米尔语（斯里兰卡）<br><code>te-IN</code>：泰卢固语（印度）<br><code>th-TH</code>：泰语（泰国）<br><code>ts-ZA</code>：聪加语（南非）<br><code>tr-TR</code>：土耳其语（土耳其）<br><code>uk-UA</code>：乌克兰语（乌克兰）<br><code>ur-IN</code>：乌尔都语（印度）<br><code>ur-PK</code>：乌尔都语（巴基斯坦）<br><code>uz-UZ</code>：乌兹别克语（乌兹别克斯坦）<br><code>ve-ZA</code>：文达语（南非）<br><code>vi-VN</code>：越南语（越南）<br><code>xh-ZA</code>：科萨语（南非）<br><code>zu-ZA</code>：祖鲁语（南非）</p>
   */
  VideoSrcLanguage?: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType?: number
  /**
   * <p>ASR热词库参数</p>
   */
  AsrHotWordsConfigure?: AsrHotWordsConfigure
  /**
   * <p>字幕翻译目标语言<br>当TranslateSwitch为ON的时候生效，翻译语言列表：<br><code>ab</code>：阿布哈兹语<br><code>ace</code>：亚齐语<br><code>ach</code>：阿乔利语<br><code>af</code>：南非荷兰语<br><code>ak</code>：契维语（阿坎语）<br><code>am</code>：Amharic<br><code>ar</code>：阿拉伯语<br><code>as</code>：阿萨姆语<br><code>ay</code>：艾马拉语<br><code>az</code>：阿塞拜疆语<br><code>ba</code>：巴什基尔语<br><code>ban</code>：巴厘语<br><code>bbc</code>：巴塔克托巴语<br><code>bem</code>：Bemba<br><code>bew</code>：Betawi<br><code>bg</code>：保加利亚语<br><code>bho</code>：博杰普尔语<br><code>bik</code>：Bikol<br><code>bm</code>：班巴拉语<br><code>bn</code>：孟加拉语<br><code>br</code>：布列塔尼语<br><code>bs</code>：波斯尼亚语<br><code>btx</code>：巴塔克卡罗语<br><code>bts</code>：巴塔克西马隆贡语<br><code>bua</code>：布里亚特语<br><code>ca</code>：加泰罗尼亚语<br><code>ceb</code>：宿务语<br><code>cgg</code>：Kiga<br><code>chm</code>：草原马里语<br><code>ckb</code>：库尔德语（索拉尼语）<br><code>cnh</code>：哈卡钦语<br><code>co</code>：科西嘉语<br><code>crh</code>：克里米亚鞑靼语<br><code>crs</code>：塞舌尔克里奥尔语<br><code>cs</code>：捷克语<br><code>cv</code>：楚瓦什语<br><code>cy</code>：威尔士语<br><code>da</code>：丹麦语<br><code>de</code>：德语<br><code>din</code>：Dinka<br><code>doi</code>：多格来语<br><code>dov</code>：敦贝语<br><code>dv</code>：第维埃语<br><code>dz</code>：宗卡语<br><code>ee</code>：Ewe<br><code>el</code>：希腊语<br><code>en</code>：英语<br><code>eo</code>：世界语<br><code>es</code>：西班牙语<br><code>et</code>：爱沙尼亚语<br><code>eu</code>：巴斯克语<br><code>fa</code>：波斯语<br><code>ff</code>：富拉语<br><code>fi</code>：芬兰语<br><code>fil</code>：菲律宾语（塔加拉语）<br><code>fj</code>：斐济语<br><code>fr</code>：法语<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fy</code>：弗里斯兰语<br><code>ga</code>：爱尔兰语<br><code>gaa</code>：加 (Ga) 语<br><code>gd</code>：苏格兰盖尔语<br><code>gl</code>：加利西亚语<br><code>gn</code>：瓜拉尼语<br><code>gom</code>：贡根语<br><code>gu</code>：古吉拉特语<br><code>gv</code>：马恩岛语<br><code>ha</code>：Hausa<br><code>haw</code>：夏威夷语<br><code>he</code>：希伯来语<br><code>hi</code>：印地语<br><code>hil</code>：希利盖农语<br><code>hmn</code>：苗语<br><code>hr</code>：克罗地亚语<br><code>hrx</code>：洪斯吕克语<br><code>ht</code>：海地克里奥尔语<br><code>hu</code>：匈牙利语<br><code>hy</code>：亚美尼亚语<br><code>id</code>：印度尼西亚语<br><code>ig</code>：Igbo<br><code>ilo</code>：伊洛果语<br><code>is</code>：冰岛语<br><code>it</code>：意大利语<br><code>iw</code>：希伯来语<br><code>ja</code>：日语<br><code>jv</code>：爪哇语<br><code>ka</code>：格鲁吉亚语<br><code>kk</code>：哈萨克语<br><code>km</code>：高棉语<br><code>kn</code>：卡纳达语<br><code>ko</code>：韩语<br><code>kri</code>：Krio<br><code>ku</code>：库尔德语（库尔曼吉语）<br><code>ktu</code>：吉土巴语<br><code>ky</code>：吉尔吉斯语<br><code>la</code>：拉丁语<br><code>lb</code>：卢森堡语<br><code>lg</code>：干达语（卢干达语）<br><code>li</code>：林堡语<br><code>lij</code>：利古里亚语<br><code>lmo</code>：伦巴第语<br><code>ln</code>：林加拉语<br><code>lo</code>：老挝语<br><code>lt</code>：立陶宛语<br><code>ltg</code>：拉特加莱语<br><code>luo</code>：Luo<br><code>lus</code>：米佐语<br><code>lv</code>：拉脱维亚语<br><code>mai</code>：迈蒂利语<br><code>mak</code>：马卡萨<br><code>mg</code>：马尔加什语<br><code>mi</code>：毛利语<br><code>min</code>：米南语<br><code>mk</code>：马其顿语<br><code>ml</code>：马拉雅拉姆语<br><code>mn</code>：蒙古语<br><code>mr</code>：马拉地语<br><code>ms</code>：马来语<br><code>mt</code>：马耳他语<br><code>my</code>：缅甸语<br><code>ne</code>：尼泊尔语<br><code>new</code>：尼瓦尔语<br><code>nl</code>：荷兰语<br><code>no</code>：挪威语<br><code>nr</code>：恩德贝莱语（南部）<br><code>nso</code>：北索托语（塞佩蒂语）<br><code>nus</code>：努尔语<br><code>ny</code>：齐切瓦语（尼扬贾语）<br><code>oc</code>：奥克斯坦语<br><code>om</code>：Oromo<br><code>or</code>：奥里亚语<br><code>pa</code>：旁遮普语<br><code>pag</code>：邦阿西楠语<br><code>pam</code>：邦板牙语<br><code>pap</code>：Papiamento<br><code>pl</code>：波兰语<br><code>ps</code>：Pashto<br><code>pt</code>：葡萄牙语<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>qu</code>：克丘亚语<br><code>ro</code>：罗马尼亚语<br><code>rom</code>：罗姆语<br><code>rn</code>：Rundi<br><code>ru</code>：俄语<br><code>rw</code>：卢旺达语<br><code>sa</code>：梵语<br><code>scn</code>：西西里语<br><code>sd</code>：信德语<br><code>sg</code>：Sango<br><code>shn</code>：掸语<br><code>si</code>：僧伽罗语<br><code>sk</code>：斯洛伐克语<br><code>sl</code>：斯洛文尼亚语<br><code>sm</code>：萨摩亚语<br><code>sn</code>：修纳语<br><code>so</code>：索马里语<br><code>sq</code>：阿尔巴尼亚语<br><code>sr</code>：塞尔维亚语<br><code>ss</code>：斯瓦特语<br><code>st</code>：塞索托语<br><code>su</code>：巽他语<br><code>sv</code>：瑞典语<br><code>sw</code>：斯瓦希里语<br><code>szl</code>：西里西亚语<br><code>ta</code>：泰米尔语<br><code>te</code>：泰卢固语<br><code>tet</code>：德顿语<br><code>tg</code>：塔吉克语<br><code>th</code>：泰语<br><code>ti</code>：提格里尼亚语<br><code>tk</code>：土库曼语<br><code>tn</code>：茨瓦纳语<br><code>tr</code>：土耳其语<br><code>ts</code>：聪加语<br><code>tt</code>：鞑靼语<br><code>ug</code>：维吾尔语<br><code>uk</code>：乌克兰语<br><code>ur</code>：乌尔都语<br><code>uz</code>：乌兹别克语<br><code>vi</code>：越南语<br><code>xh</code>：科萨语<br><code>yi</code>：意第绪语<br><code>yo</code>：约鲁巴语<br><code>yua</code>：尤卡坦玛雅语<br><code>yue</code>：粤语<br><code>zh</code>：简体中文<br><code>zh-TW</code>：中文（繁体）<br><code>zu</code>：祖鲁语</p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p>
   */
  TranslateDstLanguage?: string
  /**
   * <p>字幕处理类型：</p><ul><li>0：ASR识别字幕</li><li>1：纯字幕翻译</li><li>2：OCR识别字幕</li></ul><p><strong>注意</strong>：不传的情况下，默认是ASR方式</p>
   */
  ProcessType?: number
  /**
   * <p>字幕OCR提取框选区域配置</p>
   */
  SelectingSubtitleAreasConfig?: SelectingSubtitleAreasConfig
  /**
   * <p>压制模板id，只有ProcessType为0或2（任务类型为ASR或OCR）时才允许填写。开启多个翻译语言时，不允许填写。</p>
   */
  SubtitleEmbedId?: number
  /**
   * <p>说话人识别开关，可选值：<br>0：表示不开启说话人识别；<br>1：表示开启说话人识别。</p>
   */
  SpeakerMode?: number
  /**
   * <p>说话人识别输出到字幕文件，可选值：<br>0：表示不输出到字幕文件；<br>1：表示输出到vtt字幕文件<br>注意：使用此参数SpeakerMode的值不能为0。</p>
   */
  SpeakerLabel?: number
}

/**
 * AI 视频智能分析输入参数类型
 */
export interface AiAnalysisTaskInput {
  /**
   * <p>视频内容分析模板 ID。</p>
   */
  Definition: number
  /**
   * <p>扩展参数，其值为序列化的 json字符串。<br>注意：此参数为定制需求参数，参考如下：<br><a href="https://cloud.tencent.com/document/product/862/101530">智能擦除</a><br><a href="https://cloud.tencent.com/document/product/862/112098">智能拆条</a><br><a href="https://cloud.tencent.com/document/product/862/107280">高光集锦</a><br><a href="https://cloud.tencent.com/document/product/862/112112">智能横转竖</a></p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtendedParameter?: string
}

/**
 * DeleteAnimatedGraphicsTemplate请求参数结构体
 */
export interface DeleteAnimatedGraphicsTemplateRequest {
  /**
   * 转动图模板唯一标识。
   */
  Definition: number
}

/**
 * DeleteSnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface DeleteSnapshotByTimeOffsetTemplateRequest {
  /**
   * 指定时间点截图模板唯一标识。
   */
  Definition: number
}

/**
 * DescribeAnimatedGraphicsTemplates返回参数结构体
 */
export interface DescribeAnimatedGraphicsTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 转动图模板详情列表。
   */
  AnimatedGraphicsTemplateSet?: Array<AnimatedGraphicsTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 流的音频数据。
 */
export interface FlowAudio {
  /**
   * 帧率。
   */
  Fps: number
  /**
   * 码率，单位是bps。
   */
  Rate: number
  /**
   * 音频Pid。
   */
  Pid: number
}

/**
 * 涉敏任务控制参数。
 */
export interface TerrorismConfigureInfoForUpdate {
  /**
   * 画面涉敏任务控制参数。
   */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfoForUpdate
  /**
   * 文本涉敏任务控制参数。
   */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfoForUpdate
}

/**
 * 美颜滤镜配置项
 */
export interface BeautyFilterItemConfig {
  /**
   * 类型名称。取值如下：

<li>Dongjing：东京</li>
<li>Qingjiaopian：轻胶片</li>
<li>Meiwei：美味</li>
   */
  Type: string
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 效果强度，值范围：[-100, 100]。
   */
  Value?: number
}

/**
 * 编排子任务输出
 */
export interface ActivityResItem {
  /**
   * <p>转码任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeTask?: MediaProcessTaskTranscodeResult
  /**
   * <p>转动图任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnimatedGraphicTask?: MediaProcessTaskAnimatedGraphicResult
  /**
   * <p>时间点截图任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetTask?: MediaProcessTaskSnapshotByTimeOffsetResult
  /**
   * <p>采样截图任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SampleSnapshotTask?: MediaProcessTaskSampleSnapshotResult
  /**
   * <p>雪碧图任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageSpriteTask?: MediaProcessTaskImageSpriteResult
  /**
   * <p>自适应码流任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveDynamicStreamingTask?: MediaProcessTaskAdaptiveDynamicStreamingResult
  /**
   * <p>识别任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RecognitionTask?: ScheduleRecognitionTaskResult
  /**
   * <p>审核任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewTask?: ScheduleReviewTaskResult
  /**
   * <p>分析任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnalysisTask?: ScheduleAnalysisTaskResult
  /**
   * <p>媒体质检任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityControlTask?: ScheduleQualityControlTaskResult
  /**
   * <p>条件判断任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecRuleTask?: ScheduleExecRuleTaskResult
  /**
   * <p>智能字幕任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartSubtitlesTask?: ScheduleSmartSubtitleTaskResult
  /**
   * <p>智能擦除任务输出</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmartEraseTask?: SmartEraseTaskResult
  /**
   * <p>AI配音任务输出。</p>
   */
  AIDubbingTask?: AIDubbingTaskResult
}

/**
 * 直播编排子任务输出
 */
export interface LiveActivityResItem {
  /**
   * 直播录制任务输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveRecordTask?: LiveScheduleLiveRecordTaskResult
  /**
   * 媒体质检任务输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveQualityControlTask?: ScheduleQualityControlTaskResult
}

/**
 * 智能擦除模板去字幕配置
 */
export interface UpdateSmartEraseSubtitleConfig {
  /**
   * 字幕擦除方式。
**自动擦除：**通过AI模型自动识别视频中的字幕文本内容，进行无痕化擦除，生成新的视频。但画面干扰、特殊字幕样式可能会带来一定漏擦误擦问题，可以通过指定区域擦除处理。
当使用自动擦除时，若您不指定AutoAreas，将对默认区域（画面中下部）进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。
**指定区域擦除：**若您的字幕位置较固定，建议您直接指定擦除区域，最大程度减少漏擦的情况。
当您选择指定区域擦除时，请在CustomAreas中至少传入一个指定区域。
- auto 自动擦除
- custom 指定区域擦除

   */
  SubtitleEraseMethod?: string
  /**
   * 字幕擦除模型。
**标准版（推荐）：**若您的字幕样式标准，通常建议选择该版本，细节无痕化效果更好。
**区域版：**若您的字幕存在花体、阴影、动效等特殊样式，建议选择区域版，擦除面积更大，但细节效果不如标准版。
- standard 标准模型
- area 区域模型
   */
  SubtitleModel?: string
  /**
   * 是否开启OCR字幕提取，默认取OFF。
当且仅当SubtitleEraseMethod取auto时支持开启OCR字幕提取，开启后将识别自动擦除区域内出现时间最长且最稳定的文字区域为字幕区域，对字幕区域中的文字进行提取和擦除。
- ON 开启
- OFF 关闭
   */
  OcrSwitch?: string
  /**
   * 字幕语言，用于指导OCR识别，默认取zh_en；仅当OcrSwitch取"ON"时生效。
- zh_en 中英文
- multi 其他
其他具体支持识别如下语言：
中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语


   */
  SubtitleLang?: string
  /**
   * 字幕文件格式，默认取vtt；仅当OcrSwitch取"ON"时生效。
- srt srt格式
- vtt WebVTT格式
   */
  SubtitleFormat?: string
  /**
   * 是否开启字幕翻译，默认取OFF；仅当OcrSwitch取"ON"时生效。
- ON 开启
- OFF 关闭
   */
  TransSwitch?: string
  /**
   * 字幕翻译目标语言，默认取en；仅当TransSwitch取"ON"时生效。
当前支持以下语言：
zh：简体中文
en：英语
ja：日语
ko：韩语
fr：法语
es：西班牙语
it：意大利语
de：德语
tr：土耳其语
ru：俄语
pt：葡萄牙语
vi：越南语
id：印度尼西亚语
ms：马来语
th：泰语
ar：阿拉伯语
hi：印地语
   */
  TransDstLang?: string
  /**
   * 自动擦除自定义区域。
对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。
注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  AutoAreas?: Array<EraseArea>
  /**
   * 指定擦除自定义区域。
对选定区域，在选定时间段内不进行检测识别直接进行擦除。
注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。
   */
  CustomAreas?: Array<EraseTimeArea>
}

/**
 * CreateSubtitleEmbedTemplate请求参数结构体
 */
export interface CreateSubtitleEmbedTemplateRequest {
  /**
   * <p>字幕压制模板名称<br>长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>字幕压制模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>字幕压制相关配置</p>
   */
  SubtitleEmbedConfig?: SubtitleEmbedConfig
}

/**
 * DescribeStreamPackageSourceAlerts返回参数结构体
 */
export interface DescribeStreamPackageSourceAlertsResponse {
  /**
   * Source告警信息。
   */
  Infos?: Array<SourceAlert>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageLinearAssemblyChannel返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelResponse {
  /**
   * Channel信息。
   */
  Info?: LinearAssemblyChannelInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频检索的检索输入
 */
export interface SearchValueInput {
  /**
   * 检索输入的类型，目前支持：
Text：文本检索
   */
  SearchValueType: string
  /**
   * 当SearchValueType为Text时有效且必填，用于检索视频的文本
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextInput?: string
}

/**
 * 编辑点播视频文件信息
 */
export interface EditMediaFileInfo {
  /**
   * 视频的输入信息。
   */
  InputInfo: MediaInputInfo
  /**
   * 【剪辑】任务生效，视频剪辑的起始时间偏移，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 【剪辑】任务生效，视频剪辑的结束时间偏移，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 【合成】任务必选，用于轨道元素中媒体关联源素材 ID。

注意：允许字母、数字、-、_ ，最长 32 字符
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: string
}

/**
 * 智能擦除结果类型
 */
export interface AiAnalysisTaskDelLogoResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0：成功，其他值：失败。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能擦除任务输入。
   */
  Input?: AiAnalysisTaskDelLogoInput
  /**
   * 智能擦除任务输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskDelLogoOutput
}

/**
 * 对视频做采样截图任务输入参数类型。
 */
export interface SampleSnapshotTaskInput {
  /**
   * <p>采样截图模板 ID。</p>
   */
  Definition: number
  /**
   * <p>水印列表，支持多张图片或文字水印，最大可支持 10 张。</p>
   */
  WatermarkSet?: Array<WatermarkInput>
  /**
   * <p>采样截图后文件的目标存储，不填则继承上层的 OutputStorage 值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * <p>采样截图后图片文件的输出路径，可以为相对路径或者绝对路径。<br>若需定义输出路径，路径需以<code>.{format}</code>结尾。变量名请参考 <a href="https://cloud.tencent.com/document/product/862/37039">文件名变量说明</a>。<br>相对路径示例：</p><li>文件名_{变量名}.{format}</li><li>文件名.{format}</li>绝对路径示例：<li>/自定义路径/文件名_{变量名}.{format}</li>如果不填，则默认为相对路径：<code>{inputName}_sampleSnapshot_{definition}_{number}.{format}</code>。
   */
  OutputObjectPath?: string
  /**
   * <p>采样截图后输出路径中的<code>{number}</code>变量的规则。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectNumberFormat?: NumberFormat
  /**
   * <p>扩展参数。</p>
   */
  ExtInfo?: string
}

/**
 * 直播流 AI 审核结果
 */
export interface LiveStreamAiReviewResultInfo {
  /**
   * 内容审核结果列表。
   */
  ResultSet: Array<LiveStreamAiReviewResultItem>
}

/**
 * EnableSchedule返回参数结构体
 */
export interface EnableScheduleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 该channel下面Program的调度信息。
 */
export interface ProgramScheduleInfo {
  /**
   * <p>program名称。</p>
   */
  ProgramName?: string
  /**
   * <p>program id。</p>
   */
  ProgramId?: string
  /**
   * <p>source类型。</p>
   */
  SourceType?: string
  /**
   * <p>source id。</p>
   */
  SourceId?: string
  /**
   * <p>source location的id。</p>
   */
  SourceLocationId?: string
  /**
   * <p>开始时间戳。</p>
   */
  StartTime?: number
  /**
   * <p>持续时长。</p>
   */
  Duration?: string
}

/**
 * 音轨信息
 */
export interface TrackInfo {
  /**
   * 音轨和声道数字，说明：
当：SelectType值为track，此值为整数类型，例如：1；
当：SelectType值为track_channel，此值为小数类型，例如：1.0；
默认值：1.0
注意：整数部分代表音轨序号，以小数部分代表声道。音轨序号即为音轨的stream index，支持输入0和正整数。小数部分最多支持2位小数，并且仅支持0-63，但是如果Codec为aac/eac3/ac3时，小数部分仅支持0-15。例如：对于stream index为1的音轨，1.0代表这个音轨的第1个声道，1.1代表这个音轨的第2个声道。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrackNum?: string
  /**
   * 声道音量大小，说明：
当：AudioChannel的值为1时，此数组长度为1，例如：[6]；
当：AudioChannel的值为2时，此数组长度为2，例如：[0,6]；
当：AudioChannel的值为6时，此数组长度大于2小于16，例如：[-60,0,0,6]。
此值数组值取值范围：[-60, 6]，其中-60代表静音、0代表保持原音量，6表示原音量增加一倍，默认值为-60。
注意：支持3位小数。

注意：此字段可能返回 null，表示取不到有效值。
   */
  ChannelVolume?: Array<number>
}

/**
 * 媒体质检模板详情
 */
export interface QualityControlTemplate {
  /**
   * <p>媒体质检模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>媒体质检模板名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>模板描述信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * <p>模板类型，取值：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>媒体质检配置参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityControlItemSet?: Array<QualityControlItemConfig>
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/862/37710#52">ISO 日期格式</a>。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
  /**
   * <p>媒体质检的抽检策略。</p>
   */
  Strategy?: QualityControlStrategy
}

/**
 * 线性组装用量查询响应
 */
export interface AssemblyUsageInfo {
  /**
   * 频道线性组装用量明细
   */
  AssemblyUsageDetails?: Array<AssemblyUsageDetail>
  /**
   * Basic频道类型总时长
   */
  SumBasicChannelDuration?: number
  /**
   * Standard频道类型总时长
   */
  SumStandardChannelDuration?: number
}

/**
 * 涉敏任务控制参数
 */
export interface TerrorismConfigureInfo {
  /**
   * 画面涉敏任务控制参数。
   */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfo
  /**
   * 文本涉敏任务控制参数。
   */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfo
}

/**
 * CreateStreamPackageLinearAssemblyProgram返回参数结构体
 */
export interface CreateStreamPackageLinearAssemblyProgramResponse {
  /**
   * <p>channel信息。</p>
   */
  Info?: LinearAssemblyProgramInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDocToVideoTaskStatus请求参数结构体
 */
export interface ModifyDocToVideoTaskStatusRequest {
  /**
   * <p>修改AIGC文档生视频任务状态的输入</p>
   */
  Input: ModifyDocToVideoTaskStatusInput
}

/**
 * 语音涉敏任务控制参数
 */
export interface PoliticalAsrReviewTemplateInfo {
  /**
   * 语音涉敏任务开关，可选值：
<li>ON：开启语音涉敏任务；</li>
<li>OFF：关闭语音涉敏任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当智能审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当智能审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * SubmitHunyuan3DTask返回参数结构体
 */
export interface SubmitHunyuan3DTaskResponse {
  /**
   * <p>任务 ID，用于调用 QueryHunyuan3DTask 查询任务结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProcessImageTemplate请求参数结构体
 */
export interface DeleteProcessImageTemplateRequest {
  /**
   * 图片处理模板唯一标识。
   */
  Definition?: number
}

/**
 * 智能字幕输入结构体
 */
export interface SmartSubtitlesTaskInput {
  /**
   * 智能字幕模板 ID 。
   */
  Definition?: number
  /**
   * 用户扩展字段，一般场景不用填。
   */
  UserExtPara?: string
  /**
   * 智能字幕自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能字幕参数。	
注意：此字段可能返回 null，表示取不到有效值。
   */
  RawParameter?: RawSmartSubtitleParameter
  /**
   * 媒体处理输出文件的目标存储。不填则继承 InputInfo 中的存储位置。 
**注意**：当InputInfo.Type为URL时，该参数是必填项。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 生成字幕文件的输出路径，可以为相对路径或者绝对路径。
若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。

相对路径示例:
- 文件名_{变量名}.{format}
- 文件名.{format}

绝对路径示例：
- /自定义路径/文件名_{变量名}.{format}

如果不填，则默认为相对路径: `{inputName}_smartsubtitle_{definition}.{format}`。
   */
  OutputObjectPath?: string
}

/**
 * CreateAnimatedGraphicsTemplate返回参数结构体
 */
export interface CreateAnimatedGraphicsTemplateResponse {
  /**
   * 转动图模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音翻译任务控制参数
 */
export interface TranslateConfigureInfoForUpdate {
  /**
   * 语音翻译任务开关，可选值：
<li>ON：开启智能语音翻译任务；</li>
<li>OFF：关闭智能语音翻译任务。</li>
   */
  Switch?: string
  /**
   * 视频源语言。
   */
  SourceLanguage?: string
  /**
   * 翻译目标语言。
   */
  DestinationLanguage?: string
  /**
   * 生成的字幕文件格式，填空字符串表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件。</li>
   */
  SubtitleFormat?: string
}

/**
 * CreateAgentRecordTask返回参数结构体
 */
export interface CreateAgentRecordTaskResponse {
  /**
   * <p>任务创建成功后，返回的任务ID。<br>调用查询接口，轮询获取任务进度及生成结果。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 采样截图模板详情
 */
export interface SampleSnapshotTemplate {
  /**
   * 采样截图模板唯一标识。
   */
  Definition?: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 采样截图模板名称。
   */
  Name?: string
  /**
   * 模板描述信息。
   */
  Comment?: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 图片格式。
   */
  Format?: string
  /**
   * 采样截图类型。
   */
  SampleType?: string
  /**
   * 采样间隔。
   */
  SampleInterval?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType?: string
}

/**
 * 创建的输入RTSP拉流源站配置信息。
 */
export interface RTSPPullSourceAddress {
  /**
   * RTSP源站的Url地址。
   */
  Url: string
}

/**
 * 字幕压制模板详情
 */
export interface SubtitleEmbedTemplateItem {
  /**
   * 字幕压制模板唯一标识
   */
  Definition?: number
  /**
   * 字幕压制模板名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 字幕压制模板描述信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Comment?: string
  /**
   * 模板类型，取值范围：
* Preset：系统预置模板；
* Custom：用户自定义模板。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 删除标记，0 未删除 1 删除
   */
  DeleteTag?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 字幕压制模块配置
   */
  SubtitleEmbedConfig?: SubtitleEmbedConfig
  /**
   * 字幕压制模板英文名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  AliasName?: string
}

/**
 * 查询输入的HLS配置信息。
 */
export interface DescribeHLSPullSourceAddress {
  /**
   * HLS源站的Url地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url: string
}

/**
 * DeleteStreamPackageLinearAssemblyProgram返回参数结构体
 */
export interface DeleteStreamPackageLinearAssemblyProgramResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能套图配置
 */
export interface AiPosterSuiteConfig {
  /**
   * <p>出图模式</p><p>枚举值：</p><ul><li>auto： 全自动模式。此模式下支持CustomVariables传入。</li><li>modify： 修改模式。此模式下需要在AddOnParameter.ExtPrompt字段提供对应描述。此模式下禁止CustomVariables传入。</li></ul><p>默认值：auto</p>
   */
  Mode?: string
  /**
   * <p>电商平台视觉模板id</p><p>如需个性化定制视觉模板，请提交工单。</p>
   */
  Definition?: number
  /**
   * <p>子图配置。</p>
   */
  Recipe?: Array<RecipeItem>
  /**
   * <p>子图文案语言。</p><p>枚举值：</p><ul><li>zh-CN： 简体中文</li><li>en-US： 美式英语</li></ul><p>默认值：zh-CN</p><p>如需支持更多语言输出，请提交工单。</p>
   */
  Language?: string
  /**
   * <p>子图比例。</p><p>枚举值：</p><ul><li>1:1： 1:1</li><li>3:4： 3:4</li><li>4:3： 4:3</li><li>9:16： 9:16</li><li>16:9： 16:9</li></ul><p>默认值：1:1</p>
   */
  PanelRatio?: string
  /**
   * <p>子图分辨率</p><p>枚举值：</p><ul><li>720： 720</li><li>1K： 1K</li><li>2K： 2K</li><li>4K： 4K</li></ul><p>默认值：1K</p>
   */
  PanelResolution?: string
  /**
   * <p>用户自定义变量。</p>
   */
  CustomVariables?: Array<CustomVariable>
  /**
   * <p>模型名称。</p><p>枚举值：</p><ul><li>suite-1.0-flash： suite-1.0-flash</li><li>suite-1.0-lite： suite-1.0-lite</li></ul>
   */
  Model?: string
}

/**
 * 音频增强配置
 */
export interface AudioEnhanceConfig {
  /**
   * <p>音频降噪配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: AudioDenoiseConfig
  /**
   * <p>音频分离配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Separate?: AudioSeparateConfig
  /**
   * <p>音量均衡配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeBalance?: VolumeBalanceConfig
  /**
   * <p>音频美化配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Beautify?: AudioBeautifyConfig
  /**
   * <p>音频增强编辑。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioEnhanceEdit?: AudioEnhanceEditConfig
  /**
   * <p>音频超分配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioSR?: AudioSRConfig
  /**
   * <p>空间音频配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpatialAudio?: SpatialAudioConfig
}

/**
 * 人脸识别结果
 */
export interface AiRecognitionTaskFaceResultItem {
  /**
   * 人物唯一标识 ID。
   */
  Id?: string
  /**
   * 人物库类型，表示识别出的人物来自哪个人物库：
<li>Default：默认人物库；</li>
<li>UserDefine：用户自定义人物库。</li>
   */
  Type?: string
  /**
   * 人物名称。
   */
  Name?: string
  /**
   * 人物出现的片段结果集。
   */
  SegmentSet?: Array<AiRecognitionTaskFaceSegmentItem>
  /**
   * 人物性别：
<li>Male：男性；</li>
<li>Female：女性。</li>
   */
  Gender?: string
  /**
   * 人物出生日期。
   */
  Birthday?: string
  /**
   * 人物职业或者职务。
   */
  Profession?: string
  /**
   * 人物毕业院校。
   */
  SchoolOfGraduation?: string
  /**
   * 人物简介。
   */
  Abstract?: string
  /**
   * 人物出生地或者籍贯。
   */
  PlaceOfBirth?: string
  /**
   * 人物类型：
<li>Politician：官员；</li>
<li>Artist：艺人。</li>
   */
  PersonType?: string
  /**
   * 敏感度标注：
<li>Normal：正常；</li>
<li>Sensitive：敏感。</li>
   */
  Remark?: string
  /**
   * 截图链接
   */
  Url?: string
}

/**
 * 智能分类任务输入类型
 */
export interface AiAnalysisTaskDescriptionInput {
  /**
   * <p>视频智能描述模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * 智能分类任务输入类型
 */
export interface AiAnalysisTaskCoverInput {
  /**
   * <p>视频智能封面模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>扩展参数。</p>
   */
  ExtendedParameter?: string
}

/**
 * RecognizeAudio请求参数结构体
 */
export interface RecognizeAudioRequest {
  /**
   * base64编码的音频数据
   */
  AudioData: string
  /**
   * 识别目标语言，为空默认 auto 自动识别语种。
注：如果自动识别语种识别效果不佳，可以指定语种提高准确率

当前支持语言：
auto: 自动识别
zh: 简体中文
en: 英语
ja: 日语
ko: 韩语
vi: 越南语
ms: 马来语
id: 印度尼西亚语
fil: 菲律宾语
th: 泰语
pt: 葡萄牙语
tr: 土耳其语
ar: 阿拉伯语
es: 西班牙语
hi: 印地语
fr: 法语
de: 德语
it: 意大利语
yue: 粤语
ru: 俄语
af: 南非荷兰语
sq: 阿尔巴尼亚语
am: 阿姆哈拉语
hy: 亚美尼亚语
az: 阿塞拜疆语
eu: 巴斯克语
bn: 孟加拉语
bs: 波斯尼亚语
bg: 保加利亚语
my: 缅甸语
ca: 加泰罗尼亚语
hr: 克罗地亚语
cs: 捷克语
da: 丹麦语
nl: 荷兰语
et: 爱沙尼亚语
fi: 芬兰语
gl: 加利西亚语
ka: 格鲁吉亚语
el: 希腊语
gu: 古吉拉特语
iw: 希伯来语
hu: 匈牙利语
is: 冰岛语
jv: 爪哇语
kn: 卡纳达语
kk: 哈萨克语
km: 高棉语
rw: 卢旺达语
lo: 老挝语
lv: 拉脱维亚语
lt: 立陶宛语
mk: 马其顿语
ml: 马拉雅拉姆语
mr: 马拉地语
mn: 蒙古语
ne: 尼泊尔语
no: 博克马尔挪威语
fa: 波斯语
pl: 波兰语
ro: 罗马尼亚语
sr: 塞尔维亚语
si: 僧伽罗语
sk: 斯洛伐克语
sl: 斯洛文尼亚语
st: 南索托语
su: 巽他语
sw: 斯瓦希里语
sv: 瑞典语
ta: 泰米尔语
te: 泰卢固语
ts: 聪加语
uk: 乌克兰语
ur: 乌尔都语
uz: 乌兹别克语
ve: 文达语
xh: 科萨语
zu: 祖鲁语

   */
  Source?: string
  /**
   * 音频数据格式，默认为 pcm

支持的格式：
pcm (16000 采样率的单声道 16 位采样 pcm 数据)
ogg-opus (16000 / 24000 / 48000 采样率的单声道 opus 编码的 ogg 数据)
   */
  AudioFormat?: string
  /**
   * 音频的采样率

支持的采样率：
pcm 16000
ogg-opus 16000 / 24000 / 48000
   */
  SampleRate?: number
  /**
   * 扩展参数，默认不填，特殊需求使用
   */
  UserExtPara?: string
}

/**
 * 地区信息。
 */
export interface RegionInfo {
  /**
   * 地区名称。
   */
  Name?: string
}

/**
 * 选择指定的音轨或者视频输出
 */
export interface StreamSelector {
  /**
   * 选择类型: PID | TRACK
   */
  SelectorType?: string
  /**
   * 根据 PID 配置选择器
   */
  PidSelector?: PidSelector
  /**
   * 根据 Track 配置选择器
   */
  TrackSelector?: TrackSelector
}

/**
 * CreateStreamLinkInput返回参数结构体
 */
export interface CreateStreamLinkInputResponse {
  /**
   * <p>创建的Flow信息。</p>
   */
  Info?: DescribeFlow
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编辑/合成任务 音频操作。
 */
export interface ComposeAudioOperation {
  /**
   * 音频操作类型，取值有：
<li>Volume：音量调节。</li>
   */
  Type: string
  /**
   *  当 Type = Volume 时有效。音量调节参数，取值范围: 0~5。 
<li>0 表示静音。</li>
<li>小于1 表示降低音量。</li>
<li>1 表示不变。</li>
<li>大于1表示升高音量。</li>
   */
  Volume?: number
}

/**
 * CreateSmartSubtitleTemplate返回参数结构体
 */
export interface CreateSmartSubtitleTemplateResponse {
  /**
   * <p>智能字幕模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 线性组装频道时移配置信息。
 */
export interface TimeShiftInfo {
  /**
   * 回看窗口，单位秒。
   */
  TimeWindows?: number
}

/**
 * TextToSpeechAsync请求参数结构体
 */
export interface TextToSpeechAsyncRequest {
  /**
   * <p>语音合成文本</p>
   */
  Text: string
  /**
   * <p>音色ID</p>
   */
  VoiceId: string
  /**
   * <p>文本语言，不填时默认自动探测</p>
   */
  TextLang?: string
  /**
   * <p>扩展参数，json字符串</p><p>synExt Object 语音合成扩展参数<br>  duration Float 合成音频时长，单位秒，示例：5.2<br>  sampleRate Integer 合成音频采样率，默认16000，支持[8000,16000,22050,32000,44100]<br>  pitch Integer 音调，默认0原音色输出，取值[-12, 12]</p><p>transExt Object 翻译扩展参数<br>  transInfo Object<br>   transDst String 目标语言，如en<br>  transRequirement String 翻译要求</p>
   */
  ExtParam?: string
}

/**
 * 直播流 AI 分析结果
 */
export interface LiveStreamAiAnalysisResultItem {
  /**
   * 结果的类型，取值范围：
<li>SegmentRecognition：拆条。</li>
<li>Highlight ：集锦。</li>
<li> Description：摘要。</li>
   */
  Type?: string
  /**
   * 拆条结果，当 Type 为
SegmentRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentResultSet?: Array<SegmentRecognitionItem>
  /**
   * 集锦结果，当Type 为 Highlight 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HighlightResultSet?: Array<MediaAiAnalysisHighlightItem>
  /**
   * 摘要结果，当Type 为 Description 时有效。
   */
  DescriptionResult?: LiveAiAnalysisDescriptionItem
}

/**
 * 翻译结果。
 */
export interface AiRecognitionTaskTransTextResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败（该字段已不推荐使用，建议使用新的错误码字段 ErrCodeExt）。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 翻译任务输入信息。
   */
  Input?: AiRecognitionTaskTransTextResultInput
  /**
   * 翻译任务输出信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiRecognitionTaskTransTextResultOutput
  /**
   * 任务进度。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
}

/**
 * 智能字幕结果
 */
export interface SubtitleResult {
  /**
   * <p>字幕文件语言</p>
   */
  Language?: string
  /**
   * <p>处理是否成功</p>
   */
  Status?: string
  /**
   * <p>字幕文件路径。</p>
   */
  Path?: string
  /**
   * <p>字幕压制视频路径。</p>
   */
  SubtitleEmbedPath?: string
  /**
   * <p>字幕文件FileId。</p>
   */
  SubtitleFileId?: string
  /**
   * <p>字幕压制视频FileId。</p>
   */
  SubtitleEmbedFileId?: string
}

/**
 * DescribeGroupAttachFlowsById返回参数结构体
 */
export interface DescribeGroupAttachFlowsByIdResponse {
  /**
   * 安全组反查的Flow信息列表。
   */
  Infos?: Array<FlowInOutResp>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageLinearAssemblyUsage返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyUsageResponse {
  /**
   * 线性组装用量详情
   */
  Info?: AssemblyUsageInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchStopStreamLinkFlow返回参数结构体
 */
export interface BatchStopStreamLinkFlowResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 线性组装频道信息。
 */
export interface LinearAssemblyChannelInfo {
  /**
   * <p>线性组装频道名称。</p>
   */
  Name?: string
  /**
   * <p>定义channel的特性，Standard支持直播和点播源，Basic只支持点播源编排。</p>
   */
  Tier?: string
  /**
   * <p>频道中的source切换的模式，分Linear线性和Loop循环，直播只支持Linear。</p>
   */
  PlaybackMode?: string
  /**
   * <p>时移配置，vod有效。</p>
   */
  TimeShiftConf?: TimeShiftInfo
  /**
   * <p>垫片配置。</p>
   */
  SlateConf?: SlateInfo
  /**
   * <p>output信息。</p>
   */
  Outputs?: Array<OutputInfo>
  /**
   * <p>该channel绑定的program列表。</p>
   */
  AttachedPrograms?: Array<string>
  /**
   * <p>program信息。</p>
   */
  ProgramSchedules?: Array<ProgramScheduleInfo>
  /**
   * <p>Id。</p>
   */
  Id?: string
  /**
   * <p>Region。</p>
   */
  Region?: string
  /**
   * <p>State。</p>
   */
  State?: string
  /**
   * <p>时移开启开关。</p>
   */
  TimeShiftEnable?: boolean
  /**
   * <p>channel创建时间，unix秒时间戳。</p>
   */
  CreateTime?: number
}

/**
 * 编辑视频任务的输出
 */
export interface EditMediaTaskOutput {
  /**
   * 编辑后文件的目标存储。
   */
  OutputStorage: TaskOutputStorage
  /**
   * 编辑后的视频文件路径。
   */
  Path: string
  /**
   * 编辑后的视频文件元信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
}

/**
 * 图片处理模板
 */
export interface ProcessImageTemplate {
  /**
   * 图片处理模板唯一标识。
   */
  Definition?: number
  /**
   * 图片处理模板名称。
   */
  Name?: string
  /**
   * 图片处理模板描述信息。
   */
  Comment?: string
  /**
   * 模板类型。
   */
  Type?: string
  /**
   * 图片处理模板配置参数。
   */
  ProcessImageConfig?: ImageTaskInput
  /**
   * 模板创建时间。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间。
   */
  UpdateTime?: string
}

/**
 * 智能精彩集锦片段列表。
 */
export interface HighlightSegmentItem {
  /**
   * 置信度。
   */
  Confidence?: number
  /**
   * 片段起始时间偏移。
   */
  StartTimeOffset?: number
  /**
   * 片段结束时间偏移。
   */
  EndTimeOffset?: number
  /**
   * 片段标签
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentTags?: Array<string>
  /**
   * 直播切片对应直播起始时间点，采用 ISO 日期格式。
   */
  BeginTime?: string
  /**
   * 直播切片对应直播结束时间点，采用 ISO 日期格式。
   */
  EndTime?: string
  /**
   * 集锦标题。
   */
  Title?: string
  /**
   * 集锦概要。
   */
  Summary?: string
}

/**
 * DescribeAigcTaskList请求参数结构体
 */
export interface DescribeAigcTaskListRequest {
  /**
   * <p>开始查询页</p>
   */
  PageNum?: number
  /**
   * <p>当前页要获取多少数据</p>
   */
  PageSize?: number
  /**
   * <p>查询过滤条件</p>
   */
  QueryTaskFilter?: QueryTaskFilter
}

/**
 * 视频智能抠图结果数据结构
 */
export interface AiAnalysisTaskCutoutResult {
  /**
   * 任务状态，有 `PROCESSING`，`SUCCESS` 和 `FAIL` 三种
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [媒体处理类错误码](https://cloud.tencent.com/document/product/862/50369#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息
   */
  Message?: string
  /**
   * 抠图任务输入
   */
  Input?: AiAnalysisTaskCutoutInput
  /**
   * 抠图任务输出
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: AiAnalysisTaskCutoutOutput
  /**
   * 任务进度
   */
  Progress?: number
  /**
   * 任务开始执行的时间，采用 ISO 日期格式。
   */
  BeginProcessTime?: string
  /**
   * 任务结束执行的时间，采用 ISO 日期格式。
   */
  FinishTime?: string
}

/**
 * 智能擦除模板详情
 */
export interface SmartEraseTemplateItem {
  /**
   * 智能擦除模板唯一标识
   */
  Definition?: number
  /**
   * 智能擦除模板名称
   */
  Name?: string
  /**
   * 智能擦除模板描述信息
   */
  Comment?: string
  /**
   * 模板类型，取值范围：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 擦除类型
- subtitle 去字幕
- watermark 去水印
- privacy 隐私保护
   */
  EraseType?: string
  /**
   * 字幕擦除配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  EraseSubtitleConfig?: SmartEraseSubtitleConfig
  /**
   * 水印擦除配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  EraseWatermarkConfig?: SmartEraseWatermarkConfig
  /**
   * 隐私保护配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErasePrivacyConfig?: SmartErasePrivacyConfig
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/862/37710#52)。
   */
  UpdateTime?: string
  /**
   * 智能擦除预设模板别名
   */
  AliasName?: string
}

/**
 * CreateStreamPackageSourceLocation请求参数结构体
 */
export interface CreateStreamPackageSourceLocationRequest {
  /**
   * SourceLocation名称。
   */
  Name: string
  /**
   * 基准URL。
   */
  BaseUrl: string
  /**
   * 是否开启补片。
   */
  SegmentDeliverEnable?: boolean
  /**
   * 补片配置。
   */
  SegmentDeliverConf?: SegmentDeliverInfo
  /**
   * 是否开启package分发分片，默认开启。
   */
  SegmentDeliverUsePackageEnable?: boolean
}

/**
 * DeleteWatermarkTemplate返回参数结构体
 */
export interface DeleteWatermarkTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * aigc cos信息，存储用户请求时填写的cos信息，存放结果
 */
export interface VideoRedrawCosInfo {
  /**
   * <p>cos桶地域</p>
   */
  CosBucketRegion?: string
  /**
   * <p>cos桶名称</p>
   */
  CosBucketName?: string
  /**
   * <p>cos桶路径</p>
   */
  CosBucketPath?: string
}

/**
 * DescribeStreamPackageLinearAssemblyChannels返回参数结构体
 */
export interface DescribeStreamPackageLinearAssemblyChannelsResponse {
  /**
   * Channel列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Infos?: Array<LinearAssemblyChannelInfo>
  /**
   * 页数。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopStreamPackageLinearAssemblyChannel请求参数结构体
 */
export interface StopStreamPackageLinearAssemblyChannelRequest {
  /**
   * Channel ID。
   */
  Id: string
}

/**
 * 查询输出的RTSP拉流URL信息。
 */
export interface DescribeOutputRTSPPullServerUrl {
  /**
   * RTSP拉流地址的Url。
   */
  Url: string
}

/**
 * EmbeddingData返回参数结构体
 */
export interface EmbeddingDataResponse {
  /**
   * <p>embedding 的结果</p>
   */
  Data?: Array<EmbeddingResultItem>
  /**
   * <p>embedding 的 token 用量</p>
   */
  Usage?: TokensUsage
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 低光照增强配置
 */
export interface LowLightEnhanceConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>normal</li>
默认值：normal。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
}

/**
 * DescribeMediaMetaData请求参数结构体
 */
export interface DescribeMediaMetaDataRequest {
  /**
   * <p>需要获取元信息的文件输入信息。</p>
   */
  InputInfo: MediaInputInfo
  /**
   * <p>指定为slow时，增加接口超时时间</p><p>枚举值：</p><ul><li>slow： 增加接口超时时间</li></ul>
   */
  Mode?: string
}

/**
 * DescribeImageTasks请求参数结构体
 */
export interface DescribeImageTasksRequest {
  /**
   * <p>任务状态过滤条件。</p>
   */
  Status: string
  /**
   * <p>返回记录条数。</p>
   */
  Limit?: number
  /**
   * <p>翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。</p>
   */
  ScrollToken?: string
  /**
   * <p>任务开始时间。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  StartTime?: string
  /**
   * <p>任务结束时间。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  EndTime?: string
  /**
   * <p>筛选子任务状态。</p>
   */
  SubTaskHasFailed?: boolean
}

/**
 * 用于AIGC生视频创作的参考图片信息。
 */
export interface AigcVideoReferenceImageInfo {
  /**
   * 用于指导视频生成的图片 URL。该URL需外网可访问。同时允许爬虫拉取。
   */
  ImageUrl?: string
  /**
   * 参考类型。
注意：
1. 当使用GV模型时，可作为参考方式,可选asset(素材)、style(风格)。
   */
  ReferenceType?: string
}

/**
 * 智能按帧标签任务控制参数
 */
export interface FrameTagConfigureInfoForUpdate {
  /**
   * 智能按帧标签任务开关，可选值：
<li>ON：开启智能按帧标签任务；</li>
<li>OFF：关闭智能按帧标签任务。</li>
   */
  Switch?: string
}

/**
 * CreateImageSpriteTemplate返回参数结构体
 */
export interface CreateImageSpriteTemplateResponse {
  /**
   * <p>雪碧图模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIRecognitionTemplates请求参数结构体
 */
export interface DescribeAIRecognitionTemplatesRequest {
  /**
   * 视频内容识别模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：50。
   */
  Limit?: number
  /**
   * 模板类型过滤条件，不填则返回所有，可选值：
   * Preset：系统预置模板；
   * Custom：用户自定义模板。
   */
  Type?: string
  /**
   * 视频内容识别模板标识过滤条件，长度限制：64 个字符。
   */
  Name?: string
}

/**
 * 转码任务输入参数类型
 */
export interface TranscodeTaskInput {
  /**
   * 视频转码模板 ID。
   */
  Definition: number
  /**
   * 视频转码自定义参数，当 Definition 填 0 时有效。
该参数用于高度定制场景，建议您优先使用 Definition 指定转码参数。
   */
  RawParameter?: RawTranscodeParameter
  /**
   * 视频转码自定义参数，当 Definition 不填 0 时有效。
当填写了该结构中的部分转码参数时，将使用填写的参数覆盖转码模板中的参数。
该参数用于高度定制场景，建议您仅使用 Definition 指定转码参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OverrideParameter?: OverrideTranscodeParameter
  /**
   * 水印列表，支持多张图片或文字水印，最大可支持 10 张。
   */
  WatermarkSet?: Array<WatermarkInput>
  /**
   * 数字水印参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlindWatermark?: BlindWatermarkInput
  /**
   * 马赛克列表，最大可支持 10 张。
   */
  MosaicSet?: Array<MosaicInput>
  /**
   * 转码后的视频的起始时间偏移，单位：秒。
<li>不填或填0，表示转码后的视频从原始视频的起始位置开始；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频从原始视频的第 n 秒位置开始；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频从原始视频结束 n 秒前的位置开始。</li>
   */
  StartTimeOffset?: number
  /**
   * 转码后视频的终止时间偏移，单位：秒。
<li>不填或填0，表示转码后的视频持续到原始视频的末尾终止；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频持续到原始视频第 n 秒时终止；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频持续到原始视频结束 n 秒前终止。</li>
   */
  EndTimeOffset?: number
  /**
   * 转码后文件的目标存储，不填则继承上层的 OutputStorage 值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OutputStorage?: TaskOutputStorage
  /**
   * 转码后主文件的输出路径，可以为相对路径或者绝对路径。
若需定义输出路径，路径需以`.{format}`结尾。变量名请参考 [文件名变量说明](https://cloud.tencent.com/document/product/862/37039)。
相对路径示例：
<li>文件名_{变量名}.{format}</li>
<li>文件名.{format}</li>
绝对路径示例：
<li>/自定义路径/文件名_{变量名}.{format}</li>
如果不填，则默认为相对路径：`{inputName}_transcode_{definition}.{format}`。

   */
  OutputObjectPath?: string
  /**
   * 转码后分片文件的输出路径（转码 HLS 时 ts 的路径），只能为相对路径。如果不填，则默认为：`{inputName}_transcode_{definition}_{number}.{format}`。
   */
  SegmentObjectName?: string
  /**
   * 转码后输出路径中的`{number}`变量的规则。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectNumberFormat?: NumberFormat
  /**
   * 片头片尾参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeadTailParameter?: HeadTailParameter
}

/**
 * 翻译片段。
 */
export interface AiRecognitionTaskTransTextSegmentItem {
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence?: number
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>识别文本。</p>
   */
  Text?: string
  /**
   * <p>翻译文本。</p>
   */
  Trans?: string
  /**
   * <p>字词时间戳信息。</p>
   */
  Wordlist?: Array<WordResult>
}

/**
 * 智能识别结果。
 */
export interface AiRecognitionResult {
  /**
   * 任务的类型，取值范围：
<li>FaceRecognition：人脸识别，</li>
<li>AsrWordsRecognition：语音关键词识别，</li>
<li>OcrWordsRecognition：文本关键词识别，</li>
<li>AsrFullTextRecognition：语音全文识别，</li>
<li>OcrFullTextRecognition：文本全文识别。</li>
<li>TransTextRecognition：语音翻译。</li>
   */
  Type?: string
  /**
   * 人脸识别结果，当 Type 为 
 FaceRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FaceTask?: AiRecognitionTaskFaceResult
  /**
   * 语音关键词识别结果，当 Type 为
 AsrWordsRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrWordsTask?: AiRecognitionTaskAsrWordsResult
  /**
   * 语音全文识别结果，当 Type 为
 AsrFullTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsrFullTextTask?: AiRecognitionTaskAsrFullTextResult
  /**
   * 文本关键词识别结果，当 Type 为
 OcrWordsRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrWordsTask?: AiRecognitionTaskOcrWordsResult
  /**
   * 文本全文识别结果，当 Type 为
 OcrFullTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  OcrFullTextTask?: AiRecognitionTaskOcrFullTextResult
  /**
   * 翻译结果，当 Type 为

TransTextRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransTextTask?: AiRecognitionTaskTransTextResult
  /**
   * 物体识别结果，当Type 为

ObjectRecognition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectTask?: AiRecognitionTaskObjectResult
}

/**
 * ModifyWatermarkTemplate返回参数结构体
 */
export interface ModifyWatermarkTemplateResponse {
  /**
   * 图片水印地址，仅当 ImageTemplate.ImageContent 非空，该字段有效。
   */
  ImageUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 爆款复刻产品信息
 */
export interface CloneViralProduct {
  /**
   * <p>产品图</p>
   */
  Images: Array<string>
  /**
   * <p>产品名</p>
   */
  Name?: string
  /**
   * <p>产品描述</p>
   */
  Description?: string
}
