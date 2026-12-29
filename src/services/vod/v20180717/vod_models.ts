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
 * ProcessMedia请求参数结构体
 */
export interface ProcessMediaRequest {
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。<br>FileId和MediaStoragePath必须提供其中一个。</p>
   */
  FileId?: string
  /**
   * <p>媒体的存储路径。<br>只有<a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的子应用可以通过MediaStoragePath发起任务。<br>FileId和MediaStoragePath必须提供其中一个。</p>
   */
  MediaStoragePath?: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>视频处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>音视频内容审核类型任务参数 *。<br><font color="red">* 不建议使用</font>，推荐使用 <a href="https://cloud.tencent.com/document/api/266/80283">音视频审核(ReviewAudioVideo)</a> 或 <a href="https://cloud.tencent.com/document/api/266/73217">图片审核(ReviewImage)</a>。</p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>音视频内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>音视频内容识别类型任务参数。</p>
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>任务流状态变更通知模式，可取值有 Finish，Change 和 None，不填代表 Finish。</p>
   */
  TasksNotifyMode?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
  /**
   * <p>FileID为空时有效，拉取Url生成新媒资产生新FileID，媒体处理产物将作为新媒资的附属产物。</p><p>注意：新媒资会产生存储费用</p>
   */
  Url?: string
  /**
   * <p>媒体处理转码结果输出为独立媒资, 开启该选项会使产物输出为独立媒资，生成全新FileID，目前仅TranscodeTask转码任务和AdaptiveDynamicStreamingTask自适应码流任务支持输出为独立媒资。</p><p>枚举值：</p><ul><li>ON： 开启</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p><p>注意：新媒资会产生存储费用，转码任务中片头片尾、溯源水印等暂不支持开启该选项。</p>
   */
  OutputAsIndependentMedia?: string
}

/**
 * 画布信息。制作视频时，如果源素材（视频或者图片）不能填满输出的视频窗口，将用设置的画布进行背景绘制。
 */
export interface Canvas {
  /**
   * 背景颜色，取值有：
<li>Black：黑色背景</li>
<li>White：白色背景</li>
默认值：Black。
   */
  Color?: string
  /**
   * 画布宽度，即输出视频的宽度，取值范围：0~ 3840，单位：px。
默认值：0，表示和第一个视频轨的第一个视频片段的视频宽度一致。
   */
  Width?: number
  /**
   * 画布高度，即输出视频的高度（或长边），取值范围：0~ 3840，单位：px。
默认值：0，表示和第一个视频轨的第一个视频片段的视频高度一致。
   */
  Height?: number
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
 * AIGC 生视频任务的输出媒体文件配置。
 */
export interface AigcVideoOutputConfig {
  /**
   * <p>存储模式</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出媒体文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>生成视频的时长，单位：秒。</p><li>当 ModelName 是 Kling，可选值为3-15，默认为 5；</li><li>当 ModelName 是 Hailuo，可选值为 6、10，默认为 6；当版本是H3时，可选值为4-15秒（整数）</li><li>当 ModelName 是 Vidu，可指定1-10；</li><li>当 ModelName 是 GV，可选值为 8，默认为 8；</li><li>当 ModelName 是 OS，可选值为 4、8、12，默认为 8；</li><li>当 ModelName 是 PixVerse，可指定1-15，默认为5；</li>
   */
  Duration?: number
  /**
   * <p>生成视频的分辨率。</p><li>当 ModelName 是 Kling，可选值为 720P、1080P，默认为 720P；</li><li>当 ModelName 是 Hailuo，可选值为 768P、1080P，默认为 768P；当版本是H3时，可选值为768P、1080P、2K、4K;</li><li>当 ModelName 是 Vidu，可选值为 720P、1080P，默认为 720P；</li><li>当 ModelName 是 GV，可选值为 720P、1080P，默认为 720P；</li><li>当 ModelName 是 OS，可选值为 720P；</li><li>当 ModelName 是 PixVerse，可选值为 540p、720p、1080p、2k、4k，默认为720p；</li>
   */
  Resolution?: string
  /**
   * <p>指定所生成视频的宽高比。</p><li>当 ModelName 是 Kling，当文生视频时，则可选值为 16:9、9:16、 1:1，默认为16:9；</li><li>当 ModelName 是 Vidu，当文生视频时和使用参考图片生成时，则可选值为 16:9、9:16、4:3、3:4、1:1，其中仅版本q2支持4:3、3:4</li><li>当 ModelName 是 GV，则可选值为 16:9、9:16，默认为 16:9；</li><li>当 ModelName 是 OS，当文生视频时，则可选值为 16:9、9:16，默认为 16:9；</li><li>当 ModelName 是 Hailuo，版本是H3，文生视频、参考生可选值21:9, 16:9, 4:3, 1:1, 3:4, 9:16，图生视频（即首尾帧视频）分辨率和图片一致。</li><li>当 ModelName 是PixVerse，则可选值为 16:9，4:3，1:1，3:4，9:16，2:3，3:2，21:9;</li>
   */
  AspectRatio?: string
  /**
   * <p>是否生成音频。支持的模型包括 GV、OS、Vidu、Jimeng、Kling。</p><p>枚举值：</p><ul><li>Enabled： 开启</li><li>Disabled： 关闭</li></ul><p>默认值：Disabled</p>
   */
  AudioGeneration?: string
  /**
   * <p>是否允许人物或人脸生成。取值有： <li>AllowAdult：允许生成成人；</li> <li>Disallowed：禁止在图片中包含人物或人脸；</li></p>
   */
  PersonGeneration?: string
  /**
   * <p>是否开启输入内容的合规性检查。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  InputComplianceCheck?: string
  /**
   * <p>是否开启输出内容的合规性检查。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  OutputComplianceCheck?: string
  /**
   * <p>是否启用视频增强。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li><br>说明：</p><ol><li>对于选择的分辨率超过模型可生成分辨率时，默认会启用增强。</li><li>对于模型可以直出的分辨率，也可以主动选择模型直出低分辨率，使用增强获得指定分辨率。</li></ol>
   */
  EnhanceSwitch?: string
  /**
   * <p>是否开启错峰。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  OffPeak?: string
  /**
   * <p>是否开启vidu智能插帧。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  FrameInterpolate?: string
  /**
   * <p>是否开启图标水印。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  LogoAdd?: string
  /**
   * <p>是否为生成的视频添加背景音乐。</p><p>枚举值：</p><ul><li>Enabled： 系统将从预设 BGM 库中自动挑选合适的音乐并添加。</li><li>Disabled： 不添加BGM。</li></ul><p>默认值：Disabled</p>
   */
  EnableBGM?: string
}

/**
 * CreateAigcVideoRedrawTask请求参数结构体
 */
export interface CreateAigcVideoRedrawTaskRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>AIGC 视频转绘任务的输入视频的文件信息。输入视频时长需短于 90 秒，大小在2GB内。</p>
   */
  FileInfo?: AigcVideoRedrawTaskInputFileInfo
  /**
   * <p>AIGC 视频转绘任务参数信息。</p>
   */
  TaskInfo?: AigcVideoRedrawTaskInfo
  /**
   * <p>AIGC 视频转绘任务的输出媒体文件配置。</p>
   */
  OutputConfig?: AigcVideoRedrawOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * 图片编码格式参数。
 */
export interface ImageSceneAigcEncodeConfig {
  /**
   * 图片格式，取值范围：JPEG、PNG，缺省为原图格式。不支持动画。
   */
  Format?: string
  /**
   * 图片的相对质量，取值范围：1 - 100，数值以原图质量为标准，缺省为原图质量。
   */
  Quality?: number
}

/**
 * 域名推送 CLS 目标。
 */
export interface DomainCLSTargetInfo {
  /**
   * 域名。
   */
  Domain?: string
  /**
   * 中国大陆地区的日志推送目标。
   */
  ChineseMainlandCLSTargetInfo?: AreaCLSTargetInfo
  /**
   * 中国大陆以外地区的日志推送目标。
   */
  OutsideChineseMainlandCLSTargetInfo?: AreaCLSTargetInfo
}

/**
 * 截图输出信息（2017 版）
 */
export interface SnapshotByTimeOffset2017 {
  /**
   * 错误码
<li>0：成功；</li>
<li>其他值：失败。</li>
   */
  ErrCode?: number
  /**
   * 截图的具体时间点，单位：毫秒。
   */
  TimeOffset?: number
  /**
   * 截图输出文件地址。
   */
  Url?: string
}

/**
 * CreateStorageRegion请求参数结构体
 */
export interface CreateStorageRegionRequest {
  /**
   * <p>待开通的存储地域，必须是系统支持的地域。</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/266/9760">已支持地域列表</a></p>
   */
  StorageRegion: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 语音全文识别片段。
 */
export interface AiRecognitionTaskAsrFullTextSegmentItem {
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别文本。
   */
  Text?: string
}

/**
 * 获取文件属性任务信息
 */
export interface DescribeFileAttributesTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 获取媒体文件属性任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: DescribeFileAttributesTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * ExtractBlindWatermark请求参数结构体
 */
export interface ExtractBlindWatermarkRequest {
  /**
   * 数字水印类型，可选值：<li>blind-basic：基础版权数字水印；</li><li>blind-trace：溯源ab序列水印；</li>
   */
  Type: string
  /**
   * 媒体处理的文件输入信息。
   */
  InputInfo: ExtractBlindWatermarkInputInfo
  /**
   * 添加水印时的点播应用 ID。注意不管是传入FILEID还是URL，都必须与添加水印时的SubAppId吻合才能提取到水印。
   */
  SubAppId: number
  /**
   * 提取数字水印任务配置
   */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig
  /**
   * 标识来源上下文，用于透传用户请求信息，在 ExtractBlindWatermarkComplete 回调和任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
}

/**
 * 音视频审核任务的输入。
 */
export interface ReviewAudioVideoTaskInput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 音视频审核模板 ID。
   */
  Definition?: number
  /**
   * 审核的内容，可选值：
<li>Media：原始音视频；</li>
<li>Cover：封面。</li>
   */
  ReviewContents?: Array<string>
}

/**
 * DescribeAllClass请求参数结构体
 */
export interface DescribeAllClassRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * AIGC 生图任务的输出。
 */
export interface AigcImageTaskOutput {
  /**
   * <p>AIGC 生图任务的输出文件信息。</p>
   */
  FileInfos?: Array<AigcImageTaskOutputFileInfo>
  /**
   * <p>AIGC 生图任务的用量。</p>
   */
  Usage?: AigcImageTaskUsage
  /**
   * <p>AIGC 生图任务的AVG用量。</p>
   */
  SvgUsage?: AigcImageTaskSvgUsage
}

/**
 * CreateAigcVideoRedrawTask返回参数结构体
 */
export interface CreateAigcVideoRedrawTaskResponse {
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
 * DescribeRoundPlays请求参数结构体
 */
export interface DescribeRoundPlaysRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>过滤条件：轮播播单标识，数组长度限制：100。</p>
   */
  RoundPlayIds?: Array<string>
  /**
   * <p>过滤条件，轮播播单状态，可选值： <li>Enabled：启动状态；</li> <li>Disabled：停止状态。</li></p>
   */
  Status?: string
  /**
   * <p>过滤条件：轮播播单创建时间。</p>
   */
  CreateTime?: TimeRange
  /**
   * <p>过滤条件：轮播播单更新时间。</p>
   */
  UpdateTime?: TimeRange
  /**
   * <p>翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。</p>
   */
  ScrollToken?: string
  /**
   * <p>分页偏移量，默认值：0。已经废弃，请根据 ScrollToken 参数进行分批次查询。</p>
   * @deprecated
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
}

/**
 * 审核信息。
 */
export interface ReviewInfo {
  /**
   * 审核模板 ID。
   */
  Definition?: number
  /**
   * 审核的结果建议，取值范围：
<li>pass：建议通过；</li>
<li>review：建议复审；</li>
<li>block：建议封禁。</li>
   */
  Suggestion?: string
  /**
   * 审核类型，当 Suggestion 为 review 或 block 时有效，格式为：Form.Label。
Form 表示违禁的形式，取值范围：
<li>Image：画面上的人物或图标；</li>
<li>OCR：画面上的文字；</li>
<li>ASR：语音中的文字；</li>
<li>Voice：声音。</li>
Label 表示违禁的标签，取值范围：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Ad：广告；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂；</li>
<li>Moan：娇喘。</li>
   */
  TypeSet?: Array<string>
  /**
   * 审核时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ReviewTime?: string
}

/**
 * WeChatMiniProgramPublish请求参数结构体
 */
export interface WeChatMiniProgramPublishRequest {
  /**
   * 媒体文件 ID。
   */
  FileId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 发布视频所对应的转码模板 ID，为 0 代表原始视频。支持的视频格式：
<li>当 SourceDefinition 为 0 时，视频格式支持 MP4、3GP 格式；</li>
<li>当 SourceDefinition 大于 0 时，视频格式支持 MP4、3GP 及 M3U8 格式。</li>不填默认值为 0。
   */
  SourceDefinition?: number
}

/**
 * 智能分类任务输入类型
 */
export interface AiAnalysisTaskClassificationInput {
  /**
   * 视频智能分类模板 ID。
   */
  Definition?: number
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
 * CreateTranscodeTemplate请求参数结构体
 */
export interface CreateTranscodeTemplateRequest {
  /**
   * <p>封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。</p>
   */
  Container: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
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
   * <p>切片类型，当 Container 为 hls 时有效，可选值：</p><li>ts：ts 切片；</li><li>fmp4：fmp4 切片。</li>默认值：ts。
   */
  SegmentType?: string
  /**
   * <p>扩展参数。</p>
   */
  StdExtInfo?: string
}

/**
 * MPS字幕压制模块配置
 */
export interface MPSSubtitleEmbedConfig {
  /**
   * <p>字体类型，支持：</p><li>hei.ttf：黑体</li><li>song.ttf：宋体</li><li>kai.ttf（推荐）或 simkai.ttf：楷体</li><li>msyh.ttf：微软雅黑</li><li>msyhbd.ttf：微软雅黑加粗</li><li>hkjgt.ttf：华康金刚体</li><li>dhttx.ttf：典黑体特细</li><li>xqgdzt.ttf：喜鹊古字典体</li><li>qpcyt.ttf：巧拼超圆体</li><li>arial.ttf：仅支持英文</li><li>dinalternate.ttf：DIN Alternate Bold</li><li>helveticalt.ttf：Helvetica</li><li>helveticains.ttf：Helvetica Inserat</li><li>trajanpro.ttf：TrajanPro-Bold</li><li>korean.ttf：韩语</li><li>japanese.ttf：日语</li><li>thai.ttf：泰语</li><li>roboto.ttf：Roboto</li><li>notosans.ttf：NotoSans</li><li>notosansthai.ttf：泰语NotoSansThai</li><li>sarabun.ttf：泰语Sarabun</li><li>kanit.ttf：泰语Kanit</li><li>charmonman.ttf：泰语Charmonman</li><li>notonaskharabic.ttf：阿拉伯语NotoNaskhArabic</li><li>notosansdevanagari.ttf：印度语NotoSansDevanagari</li><li>notosanstc.ttf：粤语思源黑体NotoSansTC</li><li>notosanskr.ttf：韩语NotoSansKR</li><li>gothica1.ttf：韩语GothicA1</li><li>nanummyeongjo.ttf：韩语NanumMyeongjo</li><li>notosansjp.ttf：日语NotoSansJP</li><li>notoserifjp.ttf：日语NotoSerifJP</li><li>shipporimincho.ttf：日语ShipporiMincho</li>默认：hei.ttf 黑体。<br>注意：<li>楷体推荐使用kai.ttf</li><li>填了FontPath时FontPath优先</li>
   */
  FontType?: string
  /**
   * <p>自定义字体文件url地址</p>
   */
  FontPath?: string
  /**
   * <p>字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：(0,4096]。</li><li>百分比：N%，N范围：(0,100]；例如10%表示字幕字体大小=10%*源视频高度。</li></ul><p>不填且字幕文件无设置时，默认源视频高度的5%。</p>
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
   * <p>字幕x轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：[-4096,4096]。</li><li>百分比：N%，N范围：[-100,100]；例如10%表示字幕x坐标=10%*源视频宽度。</li></ul><p>默认值：0px。<br>注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<br><img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  PosX?: number
  /**
   * <p>PosX单位, 0 像素，1百分比，默认为0，像素</p>
   */
  PosXUnit?: number
  /**
   * <p>字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：[0,4096]。</li><li>百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%*源视频高度。</li></ul><p>默认值：源视频高度*4%。<br>注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<br><img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  PosY?: number
  /**
   * <p>PosY单位, 0 像素，1百分比，默认为0，像素</p>
   */
  PosYUnit?: number
  /**
   * <p>背景配置</p>
   */
  SubtitleBoardConfig?: MPSSubtitleBoardConfig
  /**
   * <p>排列配置</p>
   */
  SubtitleLayoutConfig?: MPSSubtitleLayoutConfig
  /**
   * <p>文字描边配置</p>
   */
  SubtitleOutlineConfig?: MPSSubtitleOutlineConfig
  /**
   * <p>文字阴影配置</p>
   */
  SubtitleShadowConfig?: MPSSubtitleShadowConfig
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
 * 视频形象重制任务输出配置
 */
export interface VideoFaceSwapOutputConfig {
  /**
   * <p>存储模式</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。<li>默认值：0，表示其他分类。</li></p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
}

/**
 * 音频轨道上的音频片段信息。
 */
export interface AudioTrackItem {
  /**
   * 音频片段的媒体素材来源，可以是：
<li>点播的媒体文件 ID；</li>
<li>其他媒体文件的下载 URL。</li>
注意：当使用其他媒体文件的下载 URL 作为素材来源，且开启了访问控制（如防盗链）时，需要在 URL 携带访问控制参数（如防盗链签名）。
   */
  SourceMedia: string
  /**
   * 音频片段取自素材文件的起始时间，单位为秒。0 表示从素材开始位置截取。默认为0。
   */
  SourceMediaStartTime?: number
  /**
   * 音频片段的时长，单位为秒。默认和素材本身长度一致，表示截取全部素材。
   */
  Duration?: number
  /**
   * 音频片段目标时长，单位为秒。
<li>当 TargetDuration 不填或填0时，表示目标时长和 Duration 一致；</li>
<li>当 TargetDuration 取大于0的值时，将对音频片段做快进或慢放等处理，使得输出片段的时长等于 TargetDuration。</li>
   */
  TargetDuration?: number
  /**
   * 对音频片段进行的操作，如音量调节等。
   */
  AudioOperations?: Array<AudioTransform>
}

/**
 * 智能精彩片段信息
 */
export interface MediaAiAnalysisHighlightItem {
  /**
   * <p>智能精彩集锦地址。</p>
   */
  HighlightUrl?: string
  /**
   * <p>智能精彩集锦封面地址。</p>
   */
  CovImgUrl?: string
  /**
   * <p>智能精彩集锦的可信度，取值范围是 0 到 100。</p>
   */
  Confidence?: number
  /**
   * <p>智能精彩集锦持续时间。</p><p>单位：秒</p>
   */
  Duration?: number
  /**
   * <p>智能精彩集锦子片段列表，精彩集锦片段由这些子片段拼接生成。</p>
   */
  SegmentSet?: Array<HighlightSegmentItem>
}

/**
 * ProcessMediaByProcedure请求参数结构体
 */
export interface ProcessMediaByProcedureRequest {
  /**
   * <p><a href="https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E6.B5.81">任务流</a>名称。</p>
   */
  ProcedureName: string
  /**
   * <p>媒体文件 ID。<br>FileId和MediaStoragePath必须提供其中一个。</p>
   */
  FileId?: string
  /**
   * <p>媒体的存储路径。<br>只有<a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的子应用可以通过MediaStoragePath发起任务。<br>FileId和MediaStoragePath必须提供其中一个。</p>
   */
  MediaStoragePath?: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>任务流的优先级，数值越大优先级越高，取值范围是-10到10，不填代表0。</p>
   */
  TasksPriority?: number
  /**
   * <p>任务流状态变更通知模式，可取值有 Finish，Change 和 None，不填代表 Finish。</p>
   */
  TasksNotifyMode?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果 7 天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * DescribeAnimatedGraphicsTemplates请求参数结构体
 */
export interface DescribeAnimatedGraphicsTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
}

/**
 * LiveRealTimeClip返回参数结构体
 */
export interface LiveRealTimeClipResponse {
  /**
   * <p>剪辑后的视频播放 URL。</p>
   */
  Url?: string
  /**
   * <p>剪辑固化后的视频的媒体文件的唯一标识。</p>
   */
  FileId?: string
  /**
   * <p>剪辑固化后的视频任务流 ID。</p>
   */
  VodTaskId?: string
  /**
   * <p>剪辑后的视频元信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * <p><span id="p_segmentset">剪辑后的视频片段信息。</span></p>
   */
  SegmentSet?: Array<LiveRealTimeClipMediaSegmentInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核 Asr 文字鉴违禁任务结果类型
 */
export interface AiReviewTaskProhibitedAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Asr 文字鉴违禁任务输入。
   */
  Input?: AiReviewProhibitedAsrTaskInput
  /**
   * 音视频审核 Asr 文字鉴违禁任务输出。
   */
  Output?: AiReviewProhibitedAsrTaskOutput
  /**
   * 音视频审核 Asr 文字鉴违禁任务进度，取值范围 [0-100] 。
   */
  Progress?: number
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
   * <p>自适应转码格式，取值范围：</p><li>HLS。</li>
   */
  Format?: string
  /**
   * <p>DRM 类型，取值范围：</p><li>SimpleAES</li><li>Widevine</li><li>FairPlay</li><li>Widevine+FairPlay</li>如果取值为空字符串，代表不对视频做 DRM 保护。
   */
  DrmType?: string
  /**
   * <p>DRM 的密钥提供商，取值范围：</p><li>SDMC：华曦达；</li><li>VOD：云点播。</li>默认值为 VOD 。<p>华曦达服务后续逐步下线，请使用VOD DRM加密服务。</p>
   */
  DrmKeyProvider?: string
  /**
   * <p>DRM的加密类型，取值范围：{&quot;cbcs&quot;, &quot;cenc&quot;}</p>
   */
  DrmEncryptType?: string
  /**
   * <p>自适应转码输入流参数信息，最多输入10路流。</p>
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
   * <p>切片类型。</p><p>ts: HLS，内部映射为ts-segment</p><p>fmp4: HLS/DASH，HLS情况下内部映射为mp4-mp4-segment，DASH情况下内部映射为mp4-mp4-byterange</p><p>ts-segment：HLS+TS 切片</p><p>ts-byterange：HLS+TS byte range</p><p>mp4-segment：HLS+MP4 切片</p><p>mp4-byterange：HLS+MP4 byte range</p><p>ts-packed-audio：HLS+TS+Packed Audio 切片</p><p>mp4-packed-audio：HLS+MP4+Packed Audio 切片</p><p>ts-ts-segment：HLS+TS+TS 切片</p><p>ts-ts-byterange：HLS+TS+TS byte range</p><p>mp4-mp4-segment：HLS+MP4+MP4 切片</p><p>mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range</p><p>ts-packed-audio-byterange：HLS+TS+Packed Audio byte range</p><p>mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range<br> 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-mp4-byterange。</p>
   */
  SegmentType?: string
  /**
   * <p>切片平均时长</p><p>单位：秒</p><p>默认值：6</p><p>转自适应码流使用SegmentDuration设置分片时长，而非HlsTime字段.</p>
   */
  SegmentDuration?: number
}

/**
 * CloneViral请求参数结构体
 */
export interface CloneViralRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>参考视频，有且只能有一个。</p>
   */
  FileInfos?: Array<CloneViralInputFileInfo>
  /**
   * <p>生成模式。</p><p>枚举值：</p><ul><li>script： 脚本级爆款复刻。</li><li>motion： 动作级爆款复刻。</li></ul><p>默认值：script</p>
   */
  Mode?: string
  /**
   * <p>产品信息。当生成模式 为 script 和 motion 时必填。</p>
   */
  Product?: CloneViralProduct
  /**
   * <p>内容/风格相关参数。</p>
   */
  Content?: CloneViralContent
  /**
   * <p>模特形象相关参数。</p>
   */
  Persona?: CloneViralPersona
  /**
   * <p>其他参考素材（如背景、服装）。</p>
   */
  Reference?: CloneViralReference
  /**
   * <p>输出配置信息。</p>
   */
  OutputConfig?: CloneViralOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * 语音合成任务输入。
 */
export interface TextToSpeechAsyncInput {
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>语音合成文本</p>
   */
  Text?: string
  /**
   * <p>语音合成语言</p>
   */
  LanguageBoost?: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * DeleteJustInTimeTranscodeTemplate请求参数结构体
 */
export interface DeleteJustInTimeTranscodeTemplateRequest {
  /**
   * 模板名字。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * 音视频审核 Ocr 文字鉴违禁任务结果类型
 */
export interface AiReviewTaskProhibitedOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Ocr 文字鉴违禁任务输入。
   */
  Input?: AiReviewProhibitedOcrTaskInput
  /**
   * 音视频审核 Ocr 文字鉴违禁任务输出。
   */
  Output?: AiReviewProhibitedOcrTaskOutput
  /**
   * 音视频审核 Ocr 文字鉴违禁任务进度，取值范围 [0-100] 。
   */
  Progress?: number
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
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 语音全文识别结果。
 */
export interface AiRecognitionTaskAsrFullTextResultOutput {
  /**
   * 语音全文识别片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<AiRecognitionTaskAsrFullTextSegmentItem>
  /**
   * 语音全文识别片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 语音全文识别片段列表文件 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
  /**
   * 生成的字幕列表，对应 [语音全文识别任务控制参数](https://cloud.tencent.com/document/api/266/31773#AsrFullTextConfigureInfo) SubtitleFormats。
   */
  SubtitleSet?: Array<AiRecognitionTaskAsrFullTextResultOutputSubtitleItem>
  /**
   * 生成的字幕文件 Url，对应 [语音全文识别任务控制参数](https://cloud.tencent.com/document/api/266/31773#AsrFullTextConfigureInfo) SubtitleFormat。
   */
  SubtitleUrl?: string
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
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
  /**
   * Ocr 文字有涉违禁嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Ocr 文字有涉违禁嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * DescribeAigcFaceInfo请求参数结构体
 */
export interface DescribeAigcFaceInfoRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId: number
  /**
   * 需要获取人脸信息的输入视频信息，最多包含一个文件。
   */
  FileInfos?: Array<AigcFaceInputFileInfo>
}

/**
 * SetAigcWhitelist返回参数结构体
 */
export interface SetAigcWhitelistResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频画面噪点检测的控制参数。
 */
export interface NoiseConfigureInfo {
  /**
   * 视频画面噪点检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * DescribeAigcFaceInfoAsync返回参数结构体
 */
export interface DescribeAigcFaceInfoAsyncResponse {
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
 * ManageTask返回参数结构体
 */
export interface ManageTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateImageProcessingTemplate请求参数结构体
 */
export interface CreateImageProcessingTemplateRequest {
  /**
   * 图片处理操作数组，操作将以其在数组中的顺序执行。
<li>长度限制：10。</li>
   */
  Operations: Array<ImageOperation>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片处理模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * ModifyDefaultStorageRegion请求参数结构体
 */
export interface ModifyDefaultStorageRegionRequest {
  /**
   * 默认的存储地域，必须是已经开通的地域（通过 DescribeStorageRegions 接口查询）。
   */
  StorageRegion: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * ModifyEventConfig返回参数结构体
 */
export interface ModifyEventConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLLMComprehendTemplate请求参数结构体
 */
export interface DeleteLLMComprehendTemplateRequest {
  /**
   * 大模型理解模板的唯一标识
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * AIGC 生图任务的用量。
 */
export interface AigcImageTaskUsage {
  /**
   * <p>输入文本的 Token 数目。</p>
   */
  InputTextTokens?: number
  /**
   * <p>输入图片的 Token 数目</p>
   */
  InputImageTokens?: number
  /**
   * <p>输出图片的 Token 数目</p>
   */
  OutputImageTokens?: number
}

/**
 * AIGC 混元 3D 任务的输出媒体文件配置。
 */
export interface AigcHunyuan3DOutputConfig {
  /**
   * <p>存储模式。取值有： <li>Temporary：临时存储；</li>默认值：Temporary</p>
   */
  StorageMode?: string
}

/**
 * 音画质检测任务的输出。
 */
export interface QualityInspectTaskOutput {
  /**
   * <p>媒体文件是否无音频轨，取值范围：</p><li>0：否，即有音频轨；</li><li>1：是，即无音频轨。</li>
   */
  NoAudio?: number
  /**
   * <p>媒体文件是否无视频轨，取值范围：</p><li>0：否，即有视频轨；</li><li>1：是，即无视频轨。</li>
   */
  NoVideo?: number
  /**
   * <p>视频画面质量评分，取值范围：[0, 100]。</p>
   */
  QualityEvaluationScore?: number
  /**
   * <p>音画质检测出的异常项列表。</p>
   */
  QualityInspectResultSet?: Array<QualityInspectResultItem>
  /**
   * <p>视频无参考质量评分，MOS分数。</p>
   */
  QualityEvaluationMeanOpinionScore?: number
  /**
   * <p>视频美学评分，范围：[0,100]。</p>
   */
  AestheticEvaluationScore?: number
  /**
   * <p>格式诊断检出异常项。</p>
   */
  ContainerDiagnoseResultSet?: Array<QualityInspectContainerDiagnoseResultItem>
  /**
   * <p>LLM 大模型 AIGC 质量检测结果。</p>
   */
  LLMDetectionReport?: QualityInspectLLMDetectionReport
}

/**
 * 音画质重生任务的输入。
 */
export interface QualityEnhanceTaskInput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 音画质重生模板 ID。
   */
  Definition?: number
}

/**
 * 语音合成任务输出。
 */
export interface TextToSpeechAsyncOutput {
  /**
   * <p>合成音频结果URL</p>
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
   * <p>合成音频结果FileId</p>
   */
  FileId?: string
}

/**
 * CreateAigcAdvancedCustomElement请求参数结构体
 */
export interface CreateAigcAdvancedCustomElementRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>主体名称，不能超过20个字符。</p>
   */
  ElementName?: string
  /**
   * <p>主体描述，不能超过100个字符。</p>
   */
  ElementDescription?: string
  /**
   * <p>主体参考方式。通过视频定制的主体和通过图片定制的主体的可用范围不同。</p><p>枚举值：</p><ul><li>video_refer： 视频角色主体，此时将参考element_video_list定义主体外表。</li><li>image_refer： 多图主体，此时将参考element_image_list定义主体外表。</li></ul>
   */
  ReferenceType?: string
  /**
   * <p>主体音色，可绑定音色库中已有音色。</p><ul><li>当前参数为空时，当前主体不绑定音色。</li><li>仅视频定制的主体支持绑定音色。<br>音色 ID 可在云点播控制台的音色库页面查看，或通过查询音色列表（DescribeVoices）接口获取。</li></ul>
   */
  ElementVoiceId?: string
  /**
   * <p>主体参考视频，可通过视频设定主体及其细节。</p><ul><li>可上传有声视频，有声视频包含人声则触发音色定制（定制+入音色库+与主体绑定）</li><li>参考视频时当前参数必填，参考图片时当前参数无效</li><li>用key:value承载，如下：<br><pre><code>{  &quot;refer_videos&quot;:[    {      &quot;video_url&quot;:&quot;video_url_1&quot;    }  ]}</code></pre>● 视频格式仅支持MP4/MOV<br>● 仅支持时长介于3s～8s之间、宽高比例需为16:9或9:16的1080P视频<br>● 至多仅支持上传1段视频，视频大小不超过200MB<br>● video_url参数值不得为空</li></ul>
   */
  ElementVideoList?: string
  /**
   * <p>主体参考图，可通过多张图片设定主体及其细节。</p><ul><li>包括正面参考图和其他角度或特写参考图，其中：<ul><li>至少包括1张正面参考图，由frontal_image参数定义。</li><li>需包括1～3张其他参考图，需与正面参考图有差异，由image_url参数定义。</li></ul></li><li>用key:value承载，如下：<br><pre><code>{  &quot;frontal_image&quot;:&quot;image_url_0&quot;,  &quot;refer_images&quot;:[    {      &quot;image_url&quot;:&quot;image_url_1&quot;    },    {      &quot;image_url&quot;:&quot;image_url_2&quot;    },    {      &quot;image_url&quot;:&quot;image_url_3&quot;    }  ]}</code></pre></li></ul>
   */
  ElementImageList?: string
  /**
   * <p>为主体配置标签，一个主体可以配置多个标签。</p><ul><li>用key:value承载，其中具体如下：</li></ul><p><pre><code>[  {        &quot;tag_id&quot;: &quot;o_101&quot;  }, {        &quot;tag_id&quot;: &quot;o_102&quot;    }]</code></pre></p>
   */
  TagList?: string
  /**
   * <p>若已开通海外自定义主体库，可传入<code>True</code>使用海外自定义主体库。</p><p>枚举值：</p><ul><li>True： 使用海外自定义主体库。</li><li>False： 不使用海外自定义主体库。</li></ul>
   */
  DisableModeration?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
}

/**
 * 人脸识别的媒体信息
 */
export interface FaceRecognitionInfo {
  /**
   * <p>人脸识别任务列表</p>
   */
  FaceRecognitionTasks?: Array<FaceRecognitionTask>
}

/**
 * 画质重生目标参数
 */
export interface RebuildMediaTargetInfo {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 描述信息，最长 128 个字符。缺省描述信息为空。
   */
  Description?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
  /**
   * 输出文件封装格式，可选值：mp4、flv、hls。默认mp4。
   */
  Container?: string
  /**
   * 输出的视频信息。
   */
  VideoStream?: RebuildMediaTargetVideoStream
  /**
   * 输出的音频信息。
   */
  AudioStream?: RebuildMediaTargetAudioStream
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>

默认值：0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>

默认值：0。
   */
  RemoveAudio?: number
}

/**
 * ModifySampleSnapshotTemplate请求参数结构体
 */
export interface ModifySampleSnapshotTemplateRequest {
  /**
   * <p>采样截图模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>采样截图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>截图宽度（或长边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Width?: number
  /**
   * <p>截图高度（或短边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>采样截图类型，取值：</p><li>Percent：按百分比。</li><li>Time：按时间间隔。</li>
   */
  SampleType?: string
  /**
   * <p>采样间隔。</p><li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li><li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval?: number
  /**
   * <p>图片格式，取值为 jpg、png 和 webp。默认为 jpg。</p>
   */
  Format?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
}

/**
 * 音视频审核 Ocr 文字涉及令人不适宜信息的任务输入参数类型
 */
export interface AiReviewPoliticalOcrTaskInput {
  /**
   * 鉴别涉及令人不适宜信息的模板 ID。
   */
  Definition?: number
}

/**
 * ModifyJustInTimeTranscodeTemplate请求参数结构体
 */
export interface ModifyJustInTimeTranscodeTemplateRequest {
  /**
   * 模板名字。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 视频参数配置。
   */
  VideoConfigure?: VideoConfigureInfoForUpdate
  /**
   * 水印参数配置。
   */
  WatermarkConfigure?: WatermarkConfigureInfoForUpdate
  /**
   * 模板描述，长度限制256个字符。
   */
  Comment?: string
}

/**
 * DescribePrepaidProducts请求参数结构体
 */
export type DescribePrepaidProductsRequest = null

/**
 * ManageTask请求参数结构体
 */
export interface ManageTaskRequest {
  /**
   * 视频处理的任务 ID。
   */
  TaskId: string
  /**
   * 操作类型，取值范围：
<li>Abort：终止任务。只能终止已发起且状态为等待中（WAITING）的任务。</li>
   */
  OperationType: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * 要处理的源视频信息，视频名称、视频自定义 ID。
 */
export interface MediaInputInfo {
  /**
   * 视频 URL。
   */
  Url: string
  /**
   * 视频名称。
   */
  Name?: string
  /**
   * 视频自定义 ID。
   */
  Id?: string
}

/**
 * MPS压制字幕模板
 */
export interface MPSEmbedSubtitleTemplate {
  /**
   * <p>字幕压制模板名称<br>长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>字幕压制模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>字幕压制相关配置</p>
   */
  SubtitleEmbedConfig?: MPSSubtitleEmbedConfig
}

/**
 * 视频截取雪碧图任务，该结构仅用于对 2017 版[截取雪碧图](https://cloud.tencent.com/document/product/266/8101)接口发起的任务。
 */
export interface CreateImageSpriteTask2017 {
  /**
   * <p>截图雪碧图任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>错误码</p><li>0：成功；</li><li>其他值：失败。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>截取雪碧图文件 ID。</p>
   */
  FileId?: string
  /**
   * <p>雪碧图规格，参见<a href="https://cloud.tencent.com/document/product/266/33480#.E9.9B.AA.E7.A2.A7.E5.9B.BE.E6.A8.A1.E6.9D.BF">雪碧图截图模板</a>。</p>
   */
  Definition?: number
  /**
   * <p>雪碧图小图总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>截取雪碧图输出的地址。</p>
   */
  ImageSpriteUrlSet?: Array<string>
  /**
   * <p>雪碧图子图位置与时间关系 WebVtt 文件地址。</p>
   */
  WebVttUrl?: string
}

/**
 * DescribeImageReviewUsageData返回参数结构体
 */
export interface DescribeImageReviewUsageDataResponse {
  /**
   * 图片审核次数统计数据，展示查询时间范围内的图片审核次数的概览数据。
   */
  ImageReviewUsageDataSet?: Array<ImageReviewUsageDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片审核次数统计数据。
 */
export interface ImageReviewUsageDataItem {
  /**
   * 数据所在时间区间的开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。
   */
  Time: string
  /**
   * 次数。
   */
  Count: number
}

/**
 * 临时凭证
 */
export interface TempCertificate {
  /**
   * 临时安全证书 Id。
   */
  SecretId?: string
  /**
   * 临时安全证书 Key。
   */
  SecretKey?: string
  /**
   * Token 值。
   */
  Token?: string
  /**
   * 证书无效的时间，返回 Unix 时间戳，精确到秒。
   */
  ExpiredTime?: number
}

/**
 * RebuildMedia请求参数结构体
 */
export interface RebuildMediaRequest {
  /**
   * 媒体文件 ID。
   */
  FileId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 起始偏移时间，单位：秒，不填表示从视频开始截取。
   */
  StartTimeOffset?: number
  /**
   * 结束偏移时间，单位：秒，不填表示截取到视频末尾。
   */
  EndTimeOffset?: number
  /**
   * 画质修复控制参数。
   */
  RepairInfo?: RepairInfo
  /**
   * 智能插帧控制参数。
   */
  VideoFrameInterpolationInfo?: VideoFrameInterpolationInfo
  /**
   * 画面超分控制参数。
   */
  SuperResolutionInfo?: SuperResolutionInfo
  /**
   * 高动态范围类型控制参数。
   */
  HDRInfo?: HDRInfo
  /**
   * 视频降噪控制参数。
   */
  VideoDenoiseInfo?: VideoDenoiseInfo
  /**
   * 音频降噪控制参数。
   */
  AudioDenoiseInfo?: AudioDenoiseInfo
  /**
   * 色彩增强控制参数。
   */
  ColorInfo?: ColorEnhanceInfo
  /**
   * 细节增强控制参数。
   */
  SharpInfo?: SharpEnhanceInfo
  /**
   * 人脸增强控制参数。
   */
  FaceInfo?: FaceEnhanceInfo
  /**
   * 低光照控制参数。
   */
  LowLightInfo?: LowLightEnhanceInfo
  /**
   * 去划痕控制参数。
   */
  ScratchRepairInfo?: ScratchRepairInfo
  /**
   * 去伪影（毛刺）控制参数。
   */
  ArtifactRepairInfo?: ArtifactRepairInfo
  /**
   * 音画质重生输出目标参数。
   */
  TargetInfo?: RebuildMediaTargetInfo
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * 智能擦除模板去水印配置
 */
export interface MPSSmartEraseWatermarkConfig {
  /**
   * <p>水印擦除方式。 <strong>自动擦除：</strong>通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。 当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。 <strong>指定区域擦除：</strong>针对位置较固定的静态水印，建议您直接指定擦除区域。 当您选择指定区域擦除时，请至少传入一个指定区域。 - auto 自动擦除 - custom 指定区域擦除</p>
   */
  WatermarkEraseMethod: string
  /**
   * <p>水印擦除模型。 基础版：效果一般，性价比高，适合动画或背景较干净的视频。 高级版：效果更好，适合短剧等现实风格视频。 - basic 基础版 - advanced 高级版</p>
   */
  WatermarkModel: string
  /**
   * <p>自动擦除自定义区域。 对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。 注意，当擦除方式为custom时，此参数将不会生效。清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  AutoAreas?: Array<MPSEraseArea>
  /**
   * <p>指定擦除自定义区域。 对选定区域，在选定时间段内不进行检测识别直接进行擦除。 注意：清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  CustomAreas?: Array<MPSEraseTimeArea>
}

/**
 * 大模型解析分段摘要解析配置
 */
export interface LLMComprehendSummary {
  /**
   * 分段摘要任务开关，可选值：
- ON：开启分段摘要任务；
- OFF：关闭分段摘要任
   */
  Switch: string
  /**
   * 扩展参数，其值为序列化的 json字符串。可参考[扩展参数说明](/document/product/862/104493#note)
   */
  ExtendedParameter?: string
}

/**
 * DescribeDefaultDistributionConfig请求参数结构体
 */
export interface DescribeDefaultDistributionConfigRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 音视频审核 Ocr 文字涉及令人不适宜信息、违规任务结果类型
 */
export interface AiReviewTaskPoliticalOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Ocr 文字涉及令人不适宜信息的任务输入。
   */
  Input?: AiReviewPoliticalOcrTaskInput
  /**
   * 音视频审核 Ocr 文字涉及令人不适宜信息的任务输出。
   */
  Output?: AiReviewPoliticalOcrTaskOutput
  /**
   * 音视频审核 Ocr 文字涉及令人不适宜信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * 视频配音任务输入。
 */
export interface VideoDubbingAsyncInput {
  /**
   * <p>输入视频Url</p>
   */
  InputUrl?: string
  /**
   * <p>输入视频FileId</p>
   */
  InputFileId?: string
  /**
   * <p>视频源语言，默认zh</p>
   */
  SrcLanguage?: string
  /**
   * <p>视频目标语言，默认en</p>
   */
  DstLanguage?: string
  /**
   * <p>配音模型</p>
   */
  Model?: string
}

/**
 * 音画质重生任务
 */
export interface QualityEnhanceTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 音画质重生任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 音画质重生任务的输入。
   */
  Input?: QualityEnhanceTaskInput
  /**
   * 音画质重生任务的输出。
   */
  Output?: QualityEnhanceTaskOutput
  /**
   * 音画质重生输出视频的元信息。
   */
  MetaData?: MediaMetaData
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * 小程序音视频审核概要元信息
 */
export interface MediaMiniProgramReviewElem {
  /**
   * 音视频审核类型。 
<li>Porn：画面涉及令人反感的信息，</li>
<li>Porn.Ocr：文字涉及令人反感的信息，</li>
<li>Porn.Asr：声音涉及令人反感的信息，</li>
<li>Terrorism：画面涉及令人不安全的信息，</li>
<li>Political：画面涉及令人不适宜的信息，</li>
<li>Political.Ocr：文字涉及令人不适宜的信息，</li>
<li>Political.Asr：声音涉及令人不适宜的信息。</li>
   */
  Type?: string
  /**
   * 音视频审核意见。
<li>pass：确认正常，</li>
<li>block：确认违规，</li>
<li>review：疑似违规。</li>
   */
  Suggestion?: string
  /**
   * 音视频审核结果置信度。取值 0~100。
   */
  Confidence?: number
}

/**
 * AI 样本管理，关键词输出信息。
 */
export interface AiSampleWord {
  /**
   * <p>关键词。</p>
   */
  Keyword?: string
  /**
   * <p>关键词标签。</p>
   */
  TagSet?: Array<string>
  /**
   * <p>关键词应用场景。</p>
   */
  UsageSet?: Array<string>
  /**
   * <p>创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * 自定义视频转码参数。
 */
export interface OverrideTranscodeParameter {
  /**
   * <p>封装格式，可选值：mp4、flv、hls、mp3、flac、ogg、m4a、wav。其中，mp3、flac、ogg、m4a、wav 为纯音频文件。</p>
   */
  Container?: string
  /**
   * <p>是否去除视频数据，取值：<br>&lt;li&gt;0：保留；&lt;\li&gt;<br>&lt;li&gt;1：去除。&lt;\li&gt;</p>
   */
  RemoveVideo?: number
  /**
   * <p>是否去除音频数据，取值：<br>&lt;li&gt;0：保留；&lt;\li&gt;<br>&lt;li&gt;1：去除。&lt;\li&gt;</p>
   */
  RemoveAudio?: number
  /**
   * <p>视频流配置参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoTemplate?: VideoTemplateInfoForUpdate
  /**
   * <p>音频流配置参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioTemplate?: AudioTemplateInfoForUpdate
  /**
   * <p>极速高清转码配置参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TEHDConfig?: TEHDConfigForUpdate
  /**
   * <p>标准扩展字段，特殊用途使用。</p>
   */
  StdExtInfo?: string
}

/**
 * 文本鉴别涉及令人不适宜的信息的任务控制参数
 */
export interface PoliticalOcrReviewTemplateInfo {
  /**
   * 文本鉴别涉及令人不适宜的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人不适宜的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人不适宜的信息的任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * CreateImageSpriteTemplate请求参数结构体
 */
export interface CreateImageSpriteTemplateRequest {
  /**
   * 采样类型，取值：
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
   * 雪碧图中小图的行数。
注意：小图的行数会影响最终大图的高度，大图的高度最大为15000像素，其中大图的高度为小图行数与小图高度的乘积。
   */
  RowCount: number
  /**
   * 雪碧图中小图的列数。
注意：小图的列数会影响最终大图的宽度，大图的宽度最大为15000像素，其中大图的宽度为小图列数与小图宽度的乘积。
   */
  ColumnCount: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 雪碧图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁”或者“拉长”；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>默认值：black 。
   */
  FillType?: string
  /**
   * 雪碧图中小图的宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。注意：小图的宽度会影响最终大图的宽度，大图的宽度最大为15000像素，其中大图的宽度为小图列数与小图宽度的乘积。
   */
  Width?: number
  /**
   * 雪碧图中小图的高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。注意：小图的高度会影响最终大图的高度，大图的高度最大为15000像素，其中大图的高度为小图行数与小图高度的乘积。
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
   * 图片格式，取值：
<li> jpg：jpg 格式；</li>
<li> png：png 格式；</li>
<li> webp：webp 格式。</li>
默认值：jpg。
   */
  Format?: string
}

/**
 * 参考音频信息。
 */
export interface AigcAudioReferenceAudioInfo {
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：1. 推荐使用小于7M的图片；2. 图片格式的取值为：jpeg，jpg, png, webp。</p>
   */
  Type?: string
  /**
   * <p>音频文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。</p>
   */
  FileId?: string
  /**
   * <p>音频文件 URL，需要外网可访问。当 Type 取值为 Url 时，本参数有效。</p>
   */
  Url?: string
  /**
   * <p>参考类型。</p><p>枚举值：</p><ul><li>reference： 参考音乐控制音乐生成。</li><li>vocal： 参考音色控制音乐生成。</li><li>melody： 参考旋律控制音乐生成。</li></ul>
   */
  ReferenceType?: string
}

/**
 * 指定时间点截图信息
 */
export interface MediaSnapshotByTimePicInfoItem {
  /**
   * 该张截图对应视频文件中的时间偏移，单位为<font color=red>毫秒</font>。
   */
  TimeOffset?: number
  /**
   * 该张截图的 URL 地址。
   */
  Url?: string
  /**
   * 截图如果被打上了水印，被打水印的模板 ID 列表。
   */
  WaterMarkDefinition?: Array<number | bigint>
}

/**
 * DeleteProcessImageAsyncTemplate返回参数结构体
 */
export interface DeleteProcessImageAsyncTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户自定义人物音视频审核任务控制参数
 */
export interface UserDefineFaceReviewTemplateInfo {
  /**
   * 用户自定义人物音视频审核任务开关，可选值：
<li>ON：开启自定义人物音视频审核任务；</li>
<li>OFF：关闭自定义人物音视频审核任务。</li>
   */
  Switch: string
  /**
   * 用户自定义人物过滤标签，音视频审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * RefreshUrlCache请求参数结构体
 */
export interface RefreshUrlCacheRequest {
  /**
   * 刷新的 URL 列表，单次最多指定20个 URL。
   */
  Urls: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * AIGC场景化生图任务输入文件信息
 */
export interface SceneAigcVideoTaskInputFileInfo {
  /**
   * 输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 URL；</li>
   */
  Type?: string
  /**
   * 图片文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。当 Type 取值为 File 时，本参数有效。
说明：
1. 推荐使用小于7M的图片；
2. 图片格式的取值为：jpeg，jpg, png, webp。
   */
  FileId?: string
  /**
   * 可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。
说明：
1. 推荐使用小于7M的图片；
2. 图片格式的取值为：jpeg，jpg, png, webp。
   */
  Url?: string
}

/**
 * 人脸识别任务控制参数
 */
export interface FaceConfigureInfoForUpdate {
  /**
   * <p>人脸识别任务开关，可选值：</p><li>ON：开启智能人脸识别任务；</li><li>OFF：关闭智能人脸识别任务。</li>
   */
  Switch?: string
  /**
   * <p>人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。取值范围：0-100。</p>
   */
  Score?: number
  /**
   * <p>默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：</p><li>entertainment：娱乐明星；</li><li>sport：体育明星；</li><li>politician：相关人物。</li>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * <p>用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。<br>标签个数最多 100 个，每个标签长度最多 16 个字符。</p>
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * <p>人物库选择，可选值：</p><li>Default：使用默认人物库；</li><li>UserDefine：使用用户自定义人物库。</li><li>All：同时使用默认人物库和用户自定义人物库。</li>
   */
  FaceLibrary?: string
}

/**
 * DescribeAIAnalysisTemplates请求参数结构体
 */
export interface DescribeAIAnalysisTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容分析模板唯一标识过滤条件，数组长度最大值：100。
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
}

/**
 * 音视频审核模板详情
 */
export interface ContentReviewTemplateItem {
  /**
   * 音视频审核模板唯一标识。
   */
  Definition?: number
  /**
   * 音视频审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 音视频审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 鉴别涉及令人反感的信息的控制参数。
   */
  PornConfigure?: PornConfigureInfo
  /**
   * 鉴别涉及令人不安全的信息的控制参数。
   */
  TerrorismConfigure?: TerrorismConfigureInfo
  /**
   * 鉴别涉及令人不适宜的信息的控制参数。
   */
  PoliticalConfigure?: PoliticalConfigureInfo
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
   */
  ProhibitedConfigure?: ProhibitedConfigureInfo
  /**
   * 用户自定义音视频审核控制参数。
   */
  UserDefineConfigure?: UserDefineConfigureInfo
  /**
   * 音视频审核结果是否进入音视频审核墙（对音视频审核结果进行人工复核）的开关。
<li>ON：是；</li>
<li>OFF：否。</li>
   */
  ReviewWallSwitch?: string
  /**
   * 截帧间隔，单位为秒。当不填时，默认截帧间隔为 1 秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * AIGC 生图任务的输出文件信息。
 */
export interface AigcImageTaskOutputFileInfo {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li></p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 png、jpg 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出图片的元信息。</p>
   */
  MetaData?: MediaMetaData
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
   * 任务状态。取值：WAITING（等待中）、PROCESSING（处理中）、FINISH（已完成）、ABORTED（已终止）。
   */
  Status?: string
  /**
   * 视频 ID。
   */
  FileId?: string
  /**
   * 任务类型，取值：
<li>Procedure：视频处理任务；</li>
<li>EditMedia：视频编辑任务；</li>
<li>ReduceMediaBitrate：降码率任务；</li>
<li>WechatDistribute：微信发布任务；</li>
<li>ReviewAudioVideo：音视频审核任务；</li>
<li> MPSWorkflowTask：MPS 视频处理任务。</li>
兼容 2017 版的任务类型：
<li>Transcode：视频转码任务；</li>
<li>SnapshotByTimeOffset：视频截图任务；</li>
<li>Concat：视频拼接任务；</li>
<li>Clip：视频剪辑任务；</li>
<li>ImageSprites：截取雪碧图任务。</li>

   */
  TaskType?: string
  /**
   * 任务创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 任务开始执行时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。若任务尚未开始，该字段为空。
   */
  BeginProcessTime?: string
  /**
   * 任务结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。若任务尚未完成，该字段为空。
   */
  FinishTime?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息。
   */
  SessionContext?: string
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
 * 视频增强配置。
 */
export interface VideoEnhanceConfig {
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
<li>填空字符串代表不使用增强场景</li>
   */
  EnhanceScenarioType?: string
  /**
   * 超分配置。源分辨率高于目标分辨率时不对视频做处理。注意与大模型增强不可同时开启。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperResolution?: SuperResolutionInfo
  /**
   * HDR配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Hdr?: HDRInfo
  /**
   * 视频降噪配置。注意与大模型增强不可同时开启。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: VideoDenoiseInfo
  /**
   * 综合增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageQualityEnhance?: ImageQualityEnhanceInfo
  /**
   * 色彩增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorEnhance?: ColorEnhanceInfo
  /**
   * 低光照增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LowLightEnhance?: LowLightEnhanceInfo
  /**
   * 去划痕配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScratchRepair?: ScratchRepairInfo
  /**
   * 去伪影（毛刺）配置。注意大模型、综合增强、去毛刺三项里最多配置一项。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArtifactRepair?: ArtifactRepairInfo
  /**
   * 大模型增强配置。注意大模型、综合增强、去毛刺三项里最多配置一项。且不可与超分、降噪同时开启。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiffusionEnhance?: DiffusionEnhanceInfo
  /**
   * 插帧帧率配置，支持分数。注意与FrameRate二选一。源帧率大于等于目标帧率时能力不会生效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FrameRateWithDen?: FrameRateWithDenInfo
}

/**
 * DeleteContentReviewTemplate请求参数结构体
 */
export interface DeleteContentReviewTemplateRequest {
  /**
   * 内容审核模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * CreateAigcSubject返回参数结构体
 */
export interface CreateAigcSubjectResponse {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核涉及令人不适宜信息的任务输入参数类型
 */
export interface AiReviewPoliticalTaskInput {
  /**
   * 鉴别涉及令人不适宜信息的模板 ID。
   */
  Definition?: number
}

/**
 * VerifyDomainRecord返回参数结构体
 */
export interface VerifyDomainRecordResponse {
  /**
   * 是否验证成功。
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频操作
 */
export interface AudioTransform {
  /**
   * 音频操作类型，取值有：
<li>Volume：音量调节。</li>
   */
  Type: string
  /**
   * 音量调节参数， 当 Type = Volume 时有效。
   */
  VolumeParam?: AudioVolumeParam
}

/**
 * 视频转码任务信息，该结构仅用于对 2017 版[视频转码](https://cloud.tencent.com/document/product/266/7822)接口发起的任务。
 */
export interface TranscodeTask2017 {
  /**
   * 转码任务 ID。
   */
  TaskId?: string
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
   * 被转码文件 ID。
   */
  FileId?: string
  /**
   * 被转码文件名称。
   */
  FileName?: string
  /**
   * 视频时长，单位：秒。
   */
  Duration?: number
  /**
   * 封面地址。
   */
  CoverUrl?: string
  /**
   * 视频转码后生成的播放信息。
   */
  PlayInfoSet?: Array<TranscodePlayInfo2017>
}

/**
 * DescribeCurrentPlaylist返回参数结构体
 */
export interface DescribeCurrentPlaylistResponse {
  /**
   * <p>当前播放列表信息。</p>
   */
  CurrentPlaylist?: Array<RoundPlayFilePlayInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySuperPlayerConfig请求参数结构体
 */
export interface ModifySuperPlayerConfigRequest {
  /**
   * 播放器配置名称。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 播放的音视频类型，可选值：
<li>AdaptiveDynamicStream：自适应码流输出；</li>
<li>Transcode：转码输出；</li>
<li>Original：原始音视频。</li>
   */
  AudioVideoType?: string
  /**
   * 播放 DRM 保护的自适应码流开关：
<li>ON：开启，表示仅播放 DRM  保护的自适应码流输出；</li>
<li>OFF：关闭，表示播放未加密的自适应码流输出。</li>
   */
  DrmSwitch?: string
  /**
   * 允许输出的未加密的自适应码流模板 ID。
   */
  AdaptiveDynamicStreamingDefinition?: number
  /**
   * 允许输出的 DRM 自适应码流模板内容。
   */
  DrmStreamingsInfo?: DrmStreamingsInfoForUpdate
  /**
   * 允许输出的转码模板 ID。
   */
  TranscodeDefinition?: number
  /**
   * 允许输出的雪碧图模板 ID。
   */
  ImageSpriteDefinition?: number
  /**
   * 播放器对于不同分辨率的子流展示名字。
   */
  ResolutionNames?: Array<ResolutionNameInfo>
  /**
   * 播放时使用的域名。填 Default 表示使用[默认分发配置](https://cloud.tencent.com/document/product/266/33373)中的域名。
   */
  Domain?: string
  /**
   * 播放时使用的 Scheme。取值范围：
<li>Default：使用[默认分发配置](https://cloud.tencent.com/document/product/266/33373)中的 Scheme；</li>
<li>HTTP；</li>
<li>HTTPS。</li>
   */
  Scheme?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * 视频人物重建任务输出文件信息
 */
export interface VideoCharacterSwapOutputFileInfo {
  /**
   * <p>存储模式。</p><p>枚举值：</p><ul><li>Permanent： 永久存储。</li><li>Temporary： 临时存储。</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
}

/**
 * ResetProcedureTemplate请求参数结构体
 */
export interface ResetProcedureTemplateRequest {
  /**
   * <p>任务流名字</p>
   */
  Name: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>视频处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>AI 智能内容审核类型任务参数 *。<br><font color="red">*：该参数用于发起旧版审核，不建议使用。推荐使用 ReviewAudioVideoTask 参数发起审核。</font></p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>AI 智能内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>AI 内容识别类型任务参数。</p>
   */
  AiRecognitionTaskSet?: Array<AiRecognitionTaskInput>
  /**
   * <p>该参数已不推荐使用，建议使用 AiRecognitionTaskSet。</p>
   * @deprecated
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>音视频审核类型任务参数。</p>
   */
  ReviewAudioVideoTask?: ProcedureReviewAudioVideoTaskInput
  /**
   * <p>导入智能媒资知识库任务参数。</p>
   */
  ImportMediaKnowledgeTaskSet?: Array<ImportMediaKnowledgeTaskInput>
}

/**
 * 图片Ocr 文字鉴别信息的任务结果类型
 */
export interface ContentReviewOcrResult {
  /**
   * <p>Ocr 文字鉴别结果的评分，分值为0到100。</p>
   */
  Confidence?: number
  /**
   * <p>Ocr 文字鉴别的结果建议，取值范围：</p><li>pass；</li><li>review；</li><li>block。</li>
   */
  Suggestion?: string
  /**
   * <p>Ocr 文字鉴别的嫌疑关键词列表。</p>
   */
  KeywordSet?: Array<string>
  /**
   * <p>Ocr 文字鉴别的嫌疑文字出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。</p>
   */
  AreaCoordSet?: Array<number | bigint>
}

/**
 * ComposeMedia返回参数结构体
 */
export interface ComposeMediaResponse {
  /**
   * 制作媒体文件的任务 ID，可以通过该 ID 查询制作任务（任务类型为 MakeMedia）的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音色设计任务。
 */
export interface VideoDubbingAsyncTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>视频配音任务输入信息。</p>
   */
  Input?: VideoDubbingAsyncInput
  /**
   * <p>视频配音任务输出信息。</p>
   */
  Output?: VideoDubbingAsyncOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>拉取上传进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
}

/**
 * 轮播任务信息
 */
export interface RoundPlayInfo {
  /**
   * 轮播播单标识。
   */
  RoundPlayId?: string
  /**
   * 启播时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime?: string
  /**
   * 轮播列表。
   */
  RoundPlaylist?: Array<RoundPlayListItemInfo>
  /**
   * 轮播播单名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 轮播播单描述信息，长度限制：256 个字符。
   */
  Desc?: string
  /**
   * 播放状态，可选值：
<li>Enabled：启动状态；</li>
<li>Disabled：停止状态。</li>
默认值：Enabled。
   */
  Status?: string
  /**
   * 播放模式，可选值：
<li>Loop：循环播放播单；</li>
<li>Linear：单次播放，播单播放完停止播放。</li>
默认值：Loop。
   */
  PlayBackMode?: string
  /**
   * 轮播播放地址。
   */
  Url?: string
  /**
   * 创建时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  CreateTime?: string
  /**
   * 更新时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  UpdateTime?: string
  /**
   * 过期时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)，过期后将停止播单的播放。“9999-12-31T23:59:59+08:00”表示永不过期。
   */
  ExpiredTime?: string
}

/**
 * CloneVoiceSync请求参数结构体
 */
export interface CloneVoiceSyncRequest {
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>模型名，不填默认为MiniMax模型。</p> 枚举值： <ul><li>MiniMax</li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>克隆音频base64编码。</p>
   */
  AudioData?: string
  /**
   * <p>克隆音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>克隆文件FileID，AudioData及AudioUrl为空时有效</p>
   */
  AudioFileId?: string
  /**
   * <p>语言增强，如 "zh" "en" "auto"，默认 "auto"</p>
   */
  LanguageBoost?: string
  /**
   * <p><strong>ExtParam</strong> JSON 字符串字段，用于指定各模型的高级音色参数。</p><hr><h3 id="Clone">通用参数</h3><ul><li>text（string）：试听文本，最大 1000 字符；传入后返回试听音频 DemoAudio</li><li>tts_model（string）：试听文本合成模型，text 非空时必填；按 ModelName 模型系列白名单校验</li><li>text_lang（string）：试听文本语言，如 zh</li><li>voice_profile.name（string）：音色名称</li><li>voice_profile.description（string）：音色描述</li><li>voice_profile.gender（string）：性别，可选 male、female、unknown</li><li>voice_profile.age（string）：年龄段，可选 child、teenager、youth、middle_aged、senior、unknown</li><li>voice_profile.languages（array of string）：语言，如 ["zh"]</li><li>voice_profile.labels（array of string）：标签，如 ["磁性"]</li><li>voice_profile.scenes（array of string）：场景，如 ["解说"]</li></ul><hr><h3 id="CloneElevenLabs">ElevenLabs</h3><ul><li>voice_name（string）：音色名称；未传时回退取 voice_profile.name，两者都缺时使用默认名称</li><li>description（string）：音色描述；未传时回退取 voice_profile.description</li><li>labels（map&lt;string,string&gt;）：音色标签，官方推荐键 language、accent、gender、age；最多 16 项，键值各不超过 256 字节</li><li>remove_background_noise（boolean）：是否用音频隔离模型去除背景噪声，默认 false；样本本身无噪声时开启可能降低质量</li></ul><hr>
   */
  ExtParam?: string
}

/**
 * 人脸身份信息。
 */
export interface AigcFaceIdentityInfo {
  /**
   * 视频中的人脸 ID。同一个人脸在视频中间隔超过1s时会视作不同 ID。
   */
  FaceId?: string
  /**
   * 从视频中截取的人脸示意图。
   */
  FaceImage?: string
  /**
   * 该人脸可对口型区间的起点时间，可作为对口型最佳开始时间。单位：毫秒。
   */
  StartTime?: number
  /**
   * 该人脸可对口型区间的终点时间；注：此结果存在毫秒级误差，会长于实际区间终点。单位：毫秒。
   */
  EndTime?: number
}

/**
 * DeleteMPSTemplate请求参数结构体
 */
export interface DeleteMPSTemplateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要删除的 MPS 模板的类型。取值：</p><li>AIAnalysis: 创建智能分析模板。</li><li>SmartSubtitle: 创建智能字幕模板。</li><li>SmartErase: 创建智能擦除模板。</li><li>EmbedSubtitle: 字幕压制模板。</li>
   */
  TemplateType: string
  /**
   * <p>MPS 任务模板唯一标识。</p>
   */
  Definition: number
}

/**
 * DRM 自适应码流播放信息修改对象
 */
export interface DrmStreamingsInfoForUpdate {
  /**
   * 保护类型为 SimpleAES 的转自适应码流模板 ID。
   */
  SimpleAesDefinition?: number
  /**
   * 保护类型为 Widevine 的转自适应码流模板 ID。
   */
  WidevineDefinition?: number
  /**
   * 保护类型为 FairPlay 的转自适应码流模板 ID。
   */
  FairPlayDefinition?: number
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
 * 视频画面低光、过曝检测的控制参数。
 */
export interface AbnormalLightingConfigureInfoForUpdate {
  /**
   * 视频画面低光、过曝检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * AIGC 混元 3D 的参考图片信息。
 */
export interface AigcHunyuan3DReferenceImageInfo {
  /**
   * <p>输入的文件类型。取值有： <li>File：点播文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：图片格式的取值为：支持 jpg、jpeg、png、bmp、webp。</p>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：图片格式的取值为：支持 jpg、jpeg、png、bmp、webp。</p>
   */
  Url?: string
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
   * <p>音频流的编码格式。<br>当外层参数 Container 为 mp3 时，可选值为：</p><li>libmp3lame。</li>当外层参数 Container 为 ogg 或 flac 时，可选值为：<li>flac。</li>当外层参数 Container 为 m4a 时，可选值为：<li>libfdk_aac；</li><li>libmp3lame；</li><li>ac3。</li>当外层参数 Container 为 mp4 或 flv 时，可选值为：<li>libfdk_aac：更适合 mp4；</li><li>libmp3lame：更适合 flv；</li><li>mp2。</li>当外层参数 Container 为 hls 时，可选值为：<li>libfdk_aac。</li>当外层参数 Format 为 HLS 或 MPEG-DASH 时，可选值为：<li>libfdk_aac。</li>当外层参数 Container 为 wav 时，可选值为：<li>pcm16。</li>
   */
  Codec?: string
  /**
   * <p>音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。 当取值为 0，表示由云点播自动设置码率。</p>
   */
  Bitrate?: number
  /**
   * <p>音频流的采样率，可选值：</p><li>16000，仅当 Codec 为 pcm16 时可选。</li><li>32000</li><li>44100</li><li>48000</li>单位：Hz。
   */
  SampleRate?: number
  /**
   * <p>音频通道，可选值：</p><li>1：单通道</li><li>2：双通道</li><li>6：立体声</li><li>0：音频声道数和原始音频保持一致</li>当媒体的封装格式是音频格式时（flac，ogg，mp3，m4a）时，声道数不允许设为立体声。
   */
  AudioChannel?: number
  /**
   * <p>指定输出要保留的音频轨道。默认是全部保留源的。</p><p>仅当在参数 OverrideParameter 中指定时生效，其他情况下不生效。</p>
   */
  StreamSelects?: Array<number | bigint>
}

/**
 * DescribeDailyMediaPlayStat返回参数结构体
 */
export interface DescribeDailyMediaPlayStatResponse {
  /**
   * 播放统计数据。
   */
  DailyPlayStatInfoSet?: Array<DailyPlayStatInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义音色信息。
 */
export interface CustomVoiceInfo {
  /**
   * <p>音色 ID。</p>
   */
  VoiceId?: string
  /**
   * <p>音色信息。</p>
   */
  VoiceInfo?: string
}

/**
 * 大模型增强配置。
 */
export interface DiffusionEnhanceInfo {
  /**
   * 大模型增强开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
  /**
   * 强度类型，仅当大模型增强控制开关为 ON 时有效，可选值：
<li>weak：弱；</li>
<li>normal：正常；</li>
<li>strong：强。</li>
默认值：normal。
   */
  Type?: string
}

/**
 * 创建 AIGC 声音复刻任务信息。
 */
export interface CreateAigcAudioCloneTask {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 音频复刻任务的输入信息。</p>
   */
  Input?: CreateAigcAudioCloneInput
  /**
   * <p>AIGC 音频复刻任务的输出信息。</p>
   */
  Output?: CreateAigcAudioCloneOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 任务流模板音视频审核输入参数类型。
 */
export interface ProcedureReviewAudioVideoTaskInput {
  /**
   * 审核模板。
   */
  Definition: number
  /**
   * 审核的内容，可选值：
<li>Media：原始音视频；</li>
<li>Cover：封面。</li>
不填或填空数组时，默认为审核 Media。
   */
  ReviewContents?: Array<string>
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
 * CreateAigcAdvancedCustomElement返回参数结构体
 */
export interface CreateAigcAdvancedCustomElementResponse {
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
   * 字体大小，格式：Npx，N 为数值。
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
}

/**
 * 转场操作
 */
export interface TransitionOpertion {
  /**
   * <p>转场类型，取值有：</p><ul><li>图像的转场操作，用于两个视频片段图像间的转场处理：<ul><li>ImageFadeInFadeOut：图像淡入淡出。 </li><li>BowTieHorizontal：水平蝴蝶结。 </li><li>BowTieVertical：垂直蝴蝶结。 </li><li>ButterflyWaveScrawler：晃动。 </li><li>Cannabisleaf：枫叶。 </li><li>Circle：弧形收放。 </li><li>CircleCrop：圆环聚拢。 </li><li>Circleopen：椭圆聚拢。 </li><li>Crosswarp：横向翘曲。 </li><li>Cube：立方体。 </li><li>DoomScreenTransition：幕布。 </li><li>Doorway：门廊。 </li><li>Dreamy：波浪。 </li><li>DreamyZoom：水平聚拢。 </li><li>FilmBurn：火烧云。 </li><li>GlitchMemories：抖动。 </li><li>Heart：心形。 </li><li>InvertedPageCurl：翻页。 </li><li>Luma：腐蚀。 </li><li>Mosaic：九宫格。 </li><li>Pinwheel：风车。 </li><li>PolarFunction：椭圆扩散。 </li><li>PolkaDotsCurtain：弧形扩散。 </li><li>Radial：雷达扫描 </li><li>RotateScaleFade：上下收放。 </li><li>Squeeze：上下聚拢。 </li><li>Swap：放大切换。 </li><li>Swirl：螺旋。 </li><li>UndulatingBurnOutSwirl：水流蔓延。 </li><li>Windowblinds：百叶窗。 </li><li>WipeDown：向下收起。 </li><li>WipeLeft：向左收起。 </li><li>WipeRight：向右收起。 </li><li>WipeUp：向上收起。 </li><li>ZoomInCircles：水波纹。 </li></ul></li><li>音频的转场操作，用于两个音频片段间的转场处理：<ul><li>AudioFadeInFadeOut：声音淡入淡出。 </li></ul></li></ul>
   */
  Type: string
}

/**
 * 视频拆条识别任务控制参数
 */
export interface SegmentConfigureInfoForUpdate {
  /**
   * 视频拆条识别任务开关，可选值：
<li>ON：开启智能视频拆条识别任务；</li>
<li>OFF：关闭智能视频拆条识别任务。</li>
   */
  Switch?: string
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
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 视频画面质量评价的控制参数。
 */
export interface QualityEvaluationConfigureInfoForUpdate {
  /**
   * 视频画面质量评价开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
  /**
   * 视频画面质量评价过滤阈值，结果只返回低于该值的时间段。
   */
  Score?: number
}

/**
 * 视频内容识别输入参数类型
 */
export interface AiRecognitionTaskInput {
  /**
   * 视频智能识别模板 ID 。
   */
  Definition: number
}

/**
 * 即时转码视频模板更新配置。
 */
export interface VideoConfigureInfoForUpdate {
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 1920]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>

默认值：0。
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 1920]，单位：px。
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
   * 视频流的码率，取值范围：0 和 [128, 10000]，单位：kbps。
当取值为 0，表示由云点播自动设置码率。
   */
  Bitrate?: number
}

/**
 * 音视频审核任务的输出。
 */
export interface ReviewAudioVideoTaskOutput {
  /**
   * 音视频内容审核的结果建议，取值范围：
<li>pass：建议通过；</li>
<li>review：建议复审；</li>
<li>block：建议封禁。</li>
   */
  Suggestion?: string
  /**
   * 当 Suggestion 为 review 或 block 时有效，表示音视频最可能的违规的标签，取值范围：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Ad：广告；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂；</li>
<li>Moan：娇喘。</li>
   */
  Label?: string
  /**
   * 当 Suggestion 为 review 或 block 时有效，表示音视频最可能的违禁的形式，取值范围：
<li>Image：画面上的人物或图标；</li>
<li>OCR：画面上的文字；</li>
<li>ASR：语音中的文字；</li>
<li>Voice：声音。</li>
   */
  Form?: string
  /**
   * 有违规信息的嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 10个 元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<ReviewAudioVideoSegmentItem>
  /**
   * 涉及违规信息的嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 涉及违规信息的嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
  /**
   * 封面审核结果。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverReviewResult?: ReviewImageResult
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
 * 音频流配置参数
 */
export interface AudioTemplateInfo {
  /**
   * 音频流的编码格式。
当外层参数 Container 为 mp3 时，可选值为：
<li>libmp3lame。</li>
当外层参数 Container 为 ogg 或 flac 时，可选值为：
<li>flac。</li>
当外层参数 Container 为 m4a 时，可选值为：
<li>libfdk_aac；</li>
<li>libmp3lame；</li>
<li>ac3。</li>
当外层参数 Container 为 mp4 或 flv 时，可选值为：
<li>libfdk_aac：更适合 mp4；</li>
<li>libmp3lame：更适合 flv；</li>
<li>mp2。</li>
当外层参数 Container 为 hls 时，可选值为：
<li>libfdk_aac。</li>
当外层参数 Format 为 HLS 或 MPEG-DASH 时，可选值为：
<li>libfdk_aac。</li>
当外层参数 Container 为 wav 时，可选值为：
<li>pcm16。</li>
   */
  Codec: string
  /**
   * 音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。
当取值为 0，表示由云点播自动设置码率。
   */
  Bitrate: number
  /**
   * 音频流的采样率，可选值：
<li>16000，仅当 Codec 为 pcm16 时可选。</li>
<li>32000</li>
<li>44100</li>
<li>48000</li>
单位：Hz。
   */
  SampleRate: number
  /**
   * 音频通道，可选值：
<li>1：单通道</li>
<li>2：双通道</li>
<li>6：立体声</li>
<li>0：音频声道数和原始音频保持一致</li>
当媒体的封装格式是音频格式时（flac，ogg，mp3，m4a）时，声道数不允许设为立体声。
默认值：2。
   */
  AudioChannel?: number
}

/**
 * DeleteAigcAdvancedCustomElement请求参数结构体
 */
export interface DeleteAigcAdvancedCustomElementRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>AIGC 高级自定义主体的 ID</p>
   */
  ElementId: string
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
 * DescribeClientUploadAccelerationUsageData返回参数结构体
 */
export interface DescribeClientUploadAccelerationUsageDataResponse {
  /**
   * 客户端上传加速统计数据。
   */
  ClientUploadAccelerationUsageDataSet?: Array<StatDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyRebuildMediaTemplate请求参数结构体
 */
export interface ModifyRebuildMediaTemplateRequest {
  /**
   * 视频重生模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: string
  /**
   * 视频重生模板名称。
   */
  Name?: string
  /**
   * 视频重生模板描述。
   */
  Comment?: string
  /**
   * 视频重生视频控制信息。
   */
  RebuildVideoInfo?: RebuildVideoInfo
  /**
   * 视频重生音频控制信息。
   */
  RebuildAudioInfo?: RebuildAudioInfo
  /**
   * 输出目标视频控制信息。
   */
  TargetVideoInfo?: RebuildMediaTargetVideoStream
  /**
   * 输出目标音频控制信息。
   */
  TargetAudioInfo?: RebuildMediaTargetAudioStream
  /**
   * 输出文件封装格式，可选值：mp4、flv、hls。
   */
  Container?: string
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
   */
  RemoveAudio?: number
}

/**
 * ComposeMedia请求参数结构体
 */
export interface ComposeMediaRequest {
  /**
   * 输入的媒体轨道列表，包括视频、音频、图片等素材组成的多个轨道信息，其中：<li>输入的多个轨道在时间轴上和输出媒体文件的时间轴对齐；</li><li>时间轴上相同时间点的各个轨道的素材进行重叠，视频或者图片按轨道顺序进行图像的叠加，轨道顺序高的素材叠加在上面，音频素材进行混音；</li><li>视频、音频、图片，每一种类型的轨道最多支持 10 个。</li><li>所有类型的轨道上放置的媒体片段数量总和最多支持 500 个。</li>
   */
  Tracks: Array<MediaTrack>
  /**
   * 输出的媒体文件信息。
   */
  Output: ComposeMediaOutput
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 制作视频文件时使用的画布。
   */
  Canvas?: Canvas
  /**
   * 标识来源上下文，用于透传用户请求信息，在ComposeMediaComplete回调将返回该字段值，最长 1000个字符。
   */
  SessionContext?: string
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
}

/**
 * DescribeCLSTopics请求参数结构体
 */
export interface DescribeCLSTopicsRequest {
  /**
   * 日志集所属的地域，取值有： <li>ap-guangzhou：广州；</li> <li>ap-beijing：北京；</li> <li>ap-chengdu：成都；</li> <li>ap-chongqing：重庆；</li> <li>ap-nanjing：南京；</li> <li>ap-shanghai：上海；</li> <li>ap-singapore：新加坡。</li>
   */
  CLSRegion: string
  /**
   * 日志主题所属日志集 ID。
   */
  LogsetId: string
  /**
   * 日志主题 ID 列表。如果不填，表示查询所有的日志主题。
   */
  TopicIds?: Array<string>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：20，最大值：100。
   */
  Limit?: number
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
   * 模板类型，取值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 头尾识别控制参数。
   */
  HeadTailConfigure?: HeadTailConfigureInfo
  /**
   * 拆条识别控制参数。
   */
  SegmentConfigure?: SegmentConfigureInfo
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
<font color=red>注意：本参数已不再维护，推荐使用 AsrTranslateConfigure 参数发起语音翻译识别（当 DstLanguage 不填或填空字符串时，则不进行翻译，计费项和语音全文识别一致）。</font> 
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfo
  /**
   * 语音翻译识别控制参数。
   */
  AsrTranslateConfigure?: AsrTranslateConfigureInfo
  /**
   * 物体识别控制参数。
   */
  ObjectConfigure?: ObjectConfigureInfo
  /**
   * 截图时间间隔，单位：秒。
   */
  ScreenshotInterval?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * 音视频审核 Asr 文字涉及令人反感的信息的任务输入参数类型
 */
export interface AiReviewPornAsrTaskInput {
  /**
   * 鉴别涉及令人反感的信息的模板 ID。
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiRecognitionTaskFaceResultOutput
  /**
   * 人脸识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 人脸识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 人脸识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * CreateAigcCustomElement返回参数结构体
 */
export interface CreateAigcCustomElementResponse {
  /**
   * 主体ID。需自行记录下返回的主体ID。
   */
  ElementId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface CreateAdaptiveDynamicStreamingTemplateRequest {
  /**
   * <p>自适应转码格式，取值范围：</p><li>HLS；</li><li>MPEG-DASH。</li>
   */
  Format: string
  /**
   * <p>自适应转码输出子流参数信息，最多输出10路子流。<br>注意：各个子流的帧率必须保持一致；如果不一致，采用第一个子流的帧率作为输出帧率。</p>
   */
  StreamInfos: Array<AdaptiveStreamTemplate>
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>DRM 方案类型，取值范围：</p><li>SimpleAES</li><li>Widevine</li><li>FairPlay</li><li>Widevine+FairPlay</li>默认值为空字符串，如果取值为空字符串，代表不对视频做 DRM 保护。
   */
  DrmType?: string
  /**
   * <p>DRM 的密钥提供商，取值范围：</p><li>SDMC：华曦达；</li><li>VOD：云点播。</li>默认为 VOD 。<p>华曦达服务后续逐步下线，请使用VOD DRM加密服务。</p>
   */
  DrmKeyProvider?: string
  /**
   * <p>加密方式，可选值：<br>cbcs：Widevine，FairPlay，WideVine+FairPlay支持；<br>cenc：Widevine支持；   </p><p>若不填<br>FairPlay 默认cbcs;<br>Widevine 默认cenc;<br>WideVine+FairPlay默认cbcs;</p>
   */
  DrmEncryptType?: string
  /**
   * <p>是否禁止视频低码率转高码率，取值范围：</p><li>0：否，</li><li>1：是。</li>默认为否。
   */
  DisableHigherVideoBitrate?: number
  /**
   * <p>是否禁止视频分辨率转高分辨率，取值范围：</p><li>0：否，</li><li>1：是。</li>默认为否。
   */
  DisableHigherVideoResolution?: number
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>分片类型，可选值：<br>ts: HLS，内部映射为ts-segment</p><p>mp4: HLS/DASH，HLS情况下内部映射为mp4-mp4-segment，DASH情况下内部映射为mp4-mp4-byterange</p><p>ts-segment：HLS+TS 切片</p><p>ts-byterange：HLS+TS byte range</p><p>mp4-segment：HLS+MP4 切片</p><p>mp4-byterange：HLS+MP4 byte range</p><p>ts-packed-audio：HLS+TS+Packed Audio 切片</p><p>mp4-packed-audio：HLS+MP4+Packed Audio 切片</p><p>ts-ts-segment：HLS+TS+TS 切片</p><p>ts-ts-byterange：HLS+TS+TS byte range</p><p>mp4-mp4-segment：HLS+MP4+MP4 切片</p><p>mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range</p><p>ts-packed-audio-byterange：HLS+TS+Packed Audio byte range</p><p>mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range<br> 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-mp4-byterange。</p><p>FairPlay：只能用于HLS，切片格式只能是mp4或mp4-mp4-segment Widevine：可以用于HLS和DASH，HLS下切片格式只能是mp4或mp4-mp4-segment，DASH下切片格式只能是mp4或mp4-mp4-byterange<br>Widevine+FairPlay: 只能用于HLS，切片格式只能是mp4或mp4-mp4-segment</p>
   */
  SegmentType?: string
  /**
   * <p>切片时长。</p><p>取值范围：[1, 10]</p><p>单位：秒</p><p>默认值：6</p>
   */
  SegmentDuration?: number
}

/**
 * PushUrlCache返回参数结构体
 */
export interface PushUrlCacheResponse {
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 对视频做采样截图任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 采样截图任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 采样截图任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeDailyMediaPlayStat请求参数结构体
 */
export interface DescribeDailyMediaPlayStatRequest {
  /**
   * 媒体文件 ID 。
   */
  FileId: string
  /**
   * 起始日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。该参数仅日期部分有效。
   */
  StartDate: string
  /**
   * 结束日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。该参数仅日期部分有效。
   */
  EndDate: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 画面鉴别涉及令人不安全的信息的任务控制参数。
 */
export interface TerrorismImgReviewTemplateInfoForUpdate {
  /**
   * <p>画面鉴别涉及令人不安全的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人不安全的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人不安全的信息的任务。</li>
   */
  Switch?: string
  /**
   * <p>画面鉴别涉及令人不安全的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>guns：武器枪支；</li><li>crowd：人群聚集；</li><li>bloody：血腥画面；</li><li>police：警察部队；</li><li>banners：暴恐旗帜；</li><li>militant：武装分子；</li><li>explosion：爆炸火灾；</li><li>terrorists：暴恐人物；</li><li>scenario：暴恐画面。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 音频美化配置。
 */
export interface AudioBeautifyInfo {
  /**
   * 音频美化控制开关，可选值：
<li>ON：开启音频美化；</li>
<li>OFF：关闭音频美化。</li>
   */
  Switch: string
  /**
   * 类型，可多选，可选值：
<li>declick：杂音去除</li>
<li>deesser：齿音压制</li>
默认值：declick。
   */
  Types?: Array<string>
}

/**
 * 文本全文识别输出。
 */
export interface AiRecognitionTaskOcrFullTextResultOutput {
  /**
   * 文本全文识别结果集。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet: Array<AiRecognitionTaskOcrFullTextSegmentItem>
  /**
   * 文本全文识别结果集文件 URL。文件的内容为 JSON，数据结构与 ResultSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl: string
  /**
   * 文本全文识别结果集文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime: string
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
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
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
   * <p>音视频增强配置。</p>
   */
  EnhanceConfig?: EnhanceConfigForUpdate
  /**
   * <p>切片类型，当 Container 为 hls 时有效，可选值：</p><li>ts：ts 切片；</li><li>fmp4：fmp4 切片。</li>
   */
  SegmentType?: string
  /**
   * <p>扩展参数。</p>
   */
  StdExtInfo?: string
}

/**
 * ModifyMPSTemplate请求参数结构体
 */
export interface ModifyMPSTemplateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要修改的 MPS 模板的类型。</p><p>枚举值：</p><ul><li>AIAnalysis： 智能分析模板</li><li>SmartSubtitle： 智能字幕模板</li><li>SmartErase： 智能擦除模板</li><li>EmbedSubtitle： 字幕压制模板</li></ul>
   */
  TemplateType: string
  /**
   * <p>MPS 修改模板参数。该参数用于透传至媒体处理服务（MPS），从云点播侧修改用户自定义的 MPS 任务模板。<br> 目前仅支持通过此方式修改以下任务类型的模板：</p><ol><li>音视频增强：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/37578">修改转码模板</a>”接口中的 Name、Comment、RemoveVideo、RemoveAudio、VideoTemplate、AudioTemplate 和 EnhanceConfig 几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能分析：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/40246">修改内容分析模板</a>”接口中的Name、Comment、ClassificationConfigure、TagConfigure、CoverConfigure、FrameTagConfigure几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能字幕：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/117001">修改智能字幕模板</a>”接口中的Name、Comment、TranslateSwitch、VideoSrcLanguage、SubtitleFormat、SubtitleType、AsrHotWordsConfigure、TranslateDstLanguage、ProcessType几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能擦除：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/123732">修改智能擦除模板</a>”接口中的Name、Comment、EraseType、EraseSubtitleConfig、EraseWatermarkConfig、ErasePrivacyConfig几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li></ol>
   */
  MPSModifyTemplateParams?: string
  /**
   * <p>智能分析模板参数，MPSModifyTemplateParams为空时有效。</p>
   */
  AIAnalysisTemplate?: MPSAIAnalysisTemplateForUpdate
  /**
   * <p>智能字幕模板参数，MPSModifyTemplateParams为空时有效。</p>
   */
  SmartSubtitleTemplate?: MPSSmartSubtitleTemplateForUpdate
  /**
   * <p>智能擦除模板参数，MPSModifyTemplateParams为空时有效。</p>
   */
  SmartEraseTemplate?: MPSSmartEraseTemplateForUpdate
  /**
   * <p>字幕压制模板参数，MPSModifyTemplateParams为空时有效。</p>
   */
  EmbedSubtitleTemplate?: MPSEmbedSubtitleTemplateForUpdate
}

/**
 * MPS 媒体处理任务信息。
 */
export interface ProcessMediaByMPS {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。
   */
  ErrCode?: number
  /**
   * 错误信息。源异常时返回对应异常 Message，否则请使用各个具体任务的 Message。
   */
  Message?: string
  /**
   * MPS 视频处理任务。
   */
  SubTaskSet?: Array<MPSSubTaskResult>
}

/**
 * 编辑视频任务的输入。
 */
export interface EditMediaTaskInput {
  /**
   * 输入视频的来源类型，可以取的值为 File，Stream 两种。
   */
  InputType?: string
  /**
   * 输入的视频文件信息，当 InputType 为 File 时，该字段有值。
   */
  FileInfoSet?: Array<EditMediaFileInfo>
  /**
   * 输入的流信息，当 InputType 为 Stream 时，该字段有值。
   */
  StreamInfoSet?: Array<EditMediaStreamInfo>
}

/**
 * DescribeImageSpriteTemplates请求参数结构体
 */
export interface DescribeImageSpriteTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
}

/**
 * DeleteImageProcessingTemplate请求参数结构体
 */
export interface DeleteImageProcessingTemplateRequest {
  /**
   * 图片处理模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * MPS 任务模板详情。
 */
export interface MPSTemplate {
  /**
   * MPS 模板的类型。取值：
<li>Transcode: 转码模板。</li>
   */
  TaskType?: string
  /**
   * MPS 任务模板详情内容。
   */
  MPSTemplateInfo?: string
}

/**
 * DescribeDailyPlayStatFileList返回参数结构体
 */
export interface DescribeDailyPlayStatFileListResponse {
  /**
   * 播放统计文件列表。
   */
  PlayStatFileSet?: Array<PlayStatFileInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CLS日志主题信息。
 */
export interface CLSTopicInfo {
  /**
   * 日志主题 ID。
   */
  TopicId?: string
  /**
   * 日志主题名。
   */
  TopicName?: string
  /**
   * 日志集 ID。
   */
  LogsetId?: string
}

/**
 * MPS智能分析模板配置选项
 */
export interface MPSAIAnalysisConfigureInfo {
  /**
   * <p>智能分类任务开关，可选值： <li>ON：开启智能分类任务；</li> <li>OFF：关闭智能分类任务。</li></p>
   */
  Switch?: string
}

/**
 * 视频画面低光、过曝检测的控制参数。
 */
export interface AbnormalLightingConfigureInfo {
  /**
   * 视频画面低光、过曝检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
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
   * 字体大小，格式：Npx，N 为数值。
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
}

/**
 * SetVodDomainCertificate请求参数结构体
 */
export interface SetVodDomainCertificateRequest {
  /**
   * <p>域名。</p>
   */
  Domain: string
  /**
   * <p>本次接口调用的操作类型，可选值：</p><li>Set：设置域名的 HTTPS 所需证书；</li><li>Clear: 清空域名 HTTPS 配置，清空后该域名无法支持 HTTPS 访问。</li>
   */
  Operation: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p><a href="/document/product/400/7572">腾讯云SSL</a> 上传的证书 ID。清空域名 HTTPS 配置时无需填写该字段。</p>
   */
  CertID?: string
}

/**
 * DeleteSuperPlayerConfig请求参数结构体
 */
export interface DeleteSuperPlayerConfigRequest {
  /**
   * 播放器配置名称。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 音视频审核 Ocr 文字涉及令人不安全的信息的任务输入参数类型
 */
export interface AiReviewTerrorismOcrTaskInput {
  /**
   * 鉴别涉及令人不安全的信息的模板 ID。
   */
  Definition?: number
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
}

/**
 * 资源包中包含的资源。
 */
export interface ProductInstanceRecource {
  /**
   * 资源类型。
<li>Storage：存储资源包。</li>
<li>Traffic：流量资源包。</li>
<li>Transcode：普通转码资源包。</li>
<li>TESHD：极速高清转码资源包。</li>
<li>Review：音视频审核转码资源包。</li>
<li>MediaProcess：媒体处理时长资源包。</li>
   */
  ResourceType?: string
  /**
   * 资源包额度。
<li>音视频存储资源包，单位为字节。</li>
<li>音视频转码资源包，单位为秒。</li>
<li>音视频审核资源包，单位为秒。</li>
<li>音视频极速高清资源包，单位为秒。</li>
<li>音视频加速资源包，单位为字节。</li>
<li>媒体处理时长资源包，单位为秒。</li>
   */
  Amount?: number
  /**
   * 资源包余量。
<li>音视频存储资源包，单位为字节。</li>
<li>音视频转码资源包，单位为秒。</li>
<li>音视频审核资源包，单位为秒。</li>
<li>音视频极速高清资源包，单位为秒。</li>
<li>音视频加速资源包，单位为字节。</li>
<li>媒体处理时长资源包，单位为秒。</li>
   */
  Left?: number
}

/**
 * 场景化 AIGC 生图任务的输出文件信息。
 */
export interface SceneAigcImageTaskOutputFileInfo {
  /**
   * 存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li>

   */
  StorageMode?: string
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。

   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
  /**
   * 文件类型，例如 mp4、flv 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 媒体文件 ID。当 StorageMode 为 Permanent 时有效。
   */
  FileId?: string
  /**
   * 输出视频的元信息。当 StorageMode 为 Permanent 时有效。
   */
  MetaData?: MediaMetaData
}

/**
 * CreateAigcHunyuan3DTask请求参数结构体
 */
export interface CreateAigcHunyuan3DTaskRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>指定模型版本。</p><p>枚举值：</p><ul><li>3.1： 混元 v3.1 系列</li><li>3.6： 混元 v3.6 旗舰版，支持 1000 至 2000000 面，纹理支持 2k/4k/8k（默认 4k）</li><li>3.6-flash： 混元 v3.6 极速版，支持 1000 至 2000000 面，纹理支持 2k/4k（默认 2k），生成速度约为旗舰版 1/3。</li></ul><p>默认值：3.1</p>
   */
  ModelVersion?: string
  /**
   * <p>生成 3D 模型的参考图片信息。</p><p>入参限制：数组长度最大为1。</p><p>ImageInfos、MultiViewImageInfos、Prompt 三个入参各自互斥，有且只能填写一个。</p>
   */
  ImageInfos?: Array<AigcHunyuan3DReferenceImageInfo>
  /**
   * <p>用于生成 3D 模型的多视角图片信息。</p><p>入参限制：数组长度必须在2-8之间，且必须包含 front 视角。</p><p>ImageInfos、MultiViewImageInfos、Prompt 三个入参各自互斥，有且只能填写一个。</p>
   */
  MultiViewImageInfos?: Array<AigcHunyuan3DMultiViewImageInfo>
  /**
   * <p>生成 3D 模型的提示词。</p><p>入参限制：最长 1024 个 utf-8 字符。</p><p>ImageInfos、MultiViewImageInfos、Prompt 三个入参各自互斥，有且只能填写一个。</p>
   */
  Prompt?: string
  /**
   * <p>生成类型。</p><p>枚举值：</p><ul><li>Normal： 生成完整 3D 资产（几何 + 纹理）；</li><li>Geometry： 只生成几何体（无纹理，输出速度更快）；</li><li>Texture： 只生成纹理（需要填写 MeshInfos）</li></ul><p>默认值：Normal</p>
   */
  GenerateType?: string
  /**
   * <p>用于生成 3D 模型的参考 3D 模型。</p><p>入参限制：当填写 MeshInfos 时，则 GenerateType 取值必须为 Texture（贴纹理场景）。</p>
   */
  MeshInfos?: Array<AigcHunyuan3DMeshInfo>
  /**
   * <p>是否开启输出 PBR 材质。</p><p>枚举值：</p><ul><li>Enabled： 开启；</li><li>Disabled： 关闭。</li></ul><p>默认值：Disabled</p>
   */
  EnablePBR?: string
  /**
   * <p>面片数。仅 GenerateType 取值为 Normal  和 Geometry 时生效。</p><p>取值范围：[3000, 1500000]</p><p>默认值：500000</p>
   */
  FaceCount?: number
  /**
   * <p>是否保留 UV 展开。</p><p>枚举值：</p><ul><li>Enabled： 保留；</li><li>Disabled： 不保留。</li></ul><p>默认值：Disabled</p>
   */
  KeepUV?: string
  /**
   * <p>结果格式。除默认返回的 obj 和 glb 外，附加输出的一种格式。</p><p>枚举值：</p><ul><li>FBX： FBX 格式文件。</li></ul>
   */
  ResultFormat?: string
  /**
   * <p>随机种子，同一 Seed 输入下结果可复现。</p><p>取值范围：[0, 2147483647]</p>
   */
  Seed?: number
  /**
   * <p>风格控制词。</p>
   */
  Style?: string
  /**
   * <p>是否按 FaceCount 强制生成面数。</p><p>枚举值：</p><ul><li>Enabled： 强制。</li><li>Disabled： 不强制。</li></ul><p>默认值：Disabled</p><p>支持范围：3.6 / 3.6-flash 的 Normal（text2gen / image2gen / views2gen）与 Geometry（text2geometry / image2geometry / views2geometry）场景；3.1 与 Texture 场景不生效。</p>
   */
  FaceStrictMode?: string
  /**
   * <p>纹理贴图偏好，是否优先减少接缝。</p><p>枚举值：</p><ul><li>Enabled： 优先减少接缝。</li><li>Disabled： 优先保留细节。</li></ul><p>默认值：Disabled</p><p>支持范围：3.6 / 3.6-flash 的 Normal（text2gen / image2gen / views2gen）与 Texture（image2texture / views2texture）场景；Geometry 场景不生效。</p>
   */
  SeamLess?: string
  /**
   * <p>纹理贴图分辨率，可选值：2k、4k、8k。支持范围：3.6 支持 2k/4k/8k，默认 4k；3.6-flash 支持 2k/4k，默认 2k，不支持 8k。仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexRes?: string
  /**
   * <p>纹理贴图格式，可选值：png、jpeg、jpg、webp，默认 jpeg。支持范围：仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexFmt?: string
  /**
   * <p>是否将输入图中的光照效果烘焙到贴图。</p><p>枚举值：</p><ul><li>Enabled： 保留原图光影。</li><li>Disabled： 去除光照生成固有色贴图。</li></ul><p>默认值：Disabled</p><p>支持范围：仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  BakeLighting?: string
  /**
   * <p>AO（环境光遮蔽）强度。</p><p>取值范围：[0, 1]</p><p>默认值：0</p><p>支持范围：3.6 为 views2gen（Normal）与 views2texture；3.6-flash 为 text2gen / image2gen / views2gen（Normal）与 image2texture / views2texture。Geometry 及其他模型不生效。</p>
   */
  AoStrength?: number
  /**
   * <p>是否额外输出 RMA 贴图。</p><p>枚举值：</p><ul><li>Enabled： 输出。</li><li>Disabled： 不输出。</li></ul><p>默认值：Disabled</p><p>支持范围：仅 3.6 / 3.6-flash 的 image2texture / views2texture 支持；其他模型不生效。</p>
   */
  AddRma?: string
  /**
   * <p>业务自定义水印内容，生成在图片右下角。去除换行和空格后最多 16 个字符。支持范围：3.6 / 3.6-flash 的 gen（Normal：text2gen / image2gen / views2gen）、text2geometry 及 image2texture / views2texture；image2geometry / views2geometry 不支持。</p>
   */
  Footnote?: string
  /**
   * <p>任务的输出媒体文件配置。</p>
   */
  OutputConfig?: AigcHunyuan3DOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
}

/**
 * CreateAigcQuota返回参数结构体
 */
export interface CreateAigcQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProcedureTemplates请求参数结构体
 */
export interface DescribeProcedureTemplatesRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>任务流模板名字过滤条件，数组长度限制：100。</p>
   */
  Names?: Array<string>
  /**
   * <p>任务流模板类型过滤条件，可选值：</p><li>Preset：系统预置任务流模板；</li><li>Custom：用户自定义任务流模板。</li>
   */
  Type?: string
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>指定字段对返回结果进行升序或者降序。Sort.Field 目前只支持 CreateTime 。Sort.Order 为 desc（降序）或者 asc（升序）</p><p>入参限制：当前仅支持排序字段为CreateTime</p>
   */
  SortBy?: Array<SortBy>
}

/**
 * 视频深度估计输出存储配置。
 */
export interface VideoDepthEstimationOutputConfig {
  /**
   * <p>存储模式。可选值：Temporary（默认，产物临时存储 7 天，不返回 FileId）、Permanent（产物写入当前应用媒资库并返回 FileId）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageMode?: string
  /**
   * <p>输出媒资名称，仅 StorageMode 为 Permanent 时生效，不传默认为 depthVideoGenFile。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaName?: string
  /**
   * <p>输出媒资过期时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>，仅 StorageMode 为 Permanent 时生效。不传表示永不过期。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: string
  /**
   * <p>是否保留原视频音频，默认不保留原视频音频。</p><p>枚举值：</p><ul><li>ON： 保留音频</li><li>OFF： 不保留音频</li></ul>
   */
  KeepAudio?: string
}

/**
 * 音视频审核涉及令人反感的信息的任务输入参数类型
 */
export interface AiReviewPornTaskInput {
  /**
   * 鉴别涉及令人反感的信息的模板 ID。
   */
  Definition: number
}

/**
 * 视频画面抖动重影检测的控制参数。
 */
export interface JitterConfigureInfoForUpdate {
  /**
   * 视频画面抖动重影检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * 语音克隆任务。
 */
export interface CloneVoiceAsyncTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>音色克隆任务输入信息。</p>
   */
  Input?: CloneVoiceAsyncInput
  /**
   * <p>音色克隆任务输出信息。</p>
   */
  Output?: CloneVoiceAsyncOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>拉取上传进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
}

/**
 * CreateProcedureTemplate请求参数结构体
 */
export interface CreateProcedureTemplateRequest {
  /**
   * <p>任务流名字（支持中文，不超过20个字）。</p>
   */
  Name: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>视频处理类型任务参数。</p>
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>AI 内容审核类型任务参数 *。<font color="red">*该参数用于发起旧版审核，不建议使用。推荐使用 ReviewAudioVideoTask 参数发起审核。</font></p>
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>AI 内容分析类型任务参数。</p>
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>AI 内容识别类型任务参数。</p>
   */
  AiRecognitionTaskSet?: Array<AiRecognitionTaskInput>
  /**
   * <p>该参数已不推荐使用，建议使用 AiRecognitionTaskSet。</p>
   * @deprecated
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>音视频审核类型任务参数。</p>
   */
  ReviewAudioVideoTask?: ProcedureReviewAudioVideoTaskInput
  /**
   * <p>导入智能媒资知识库任务参数。</p>
   */
  ImportMediaKnowledgeTaskSet?: Array<ImportMediaKnowledgeTaskInput>
}

/**
 * 转动图任务结果类型
 */
export interface MediaProcessTaskAnimatedGraphicResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 转动图任务的输入。
   */
  Input?: AnimatedGraphicTaskInput
  /**
   * 转动图任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: MediaAnimatedGraphicsItem
  /**
   * 转动图任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 转动图任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 转动图任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DeleteAigcQuota请求参数结构体
 */
export interface DeleteAigcQuotaRequest {
  /**
   * <p><strong>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</strong></p>
   */
  SubAppId: number
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li><li>Text： AIGC 生文任务</li></ul>
   */
  QuotaType: string
  /**
   * <p>仅当QuotaType=Text时有效，用于选择需要进行配额限制ApiToken</p>
   */
  ApiToken?: string
}

/**
 * AIGC 统计数据
 */
export interface AigcUsageDataItem {
  /**
   * <p>AIGC规格。<br>取值有：</p><li>Qwen2.0</li><li>Hunyuan3.0_1K</li><li>Hunyuan3.0_2K</li><li>Hunyuan3.0_4K</li><li>Mingmou1.0_1K</li><li>Mingmou1.0_2K</li><li>Mingmou1.0_4K</li><li>ViduQ2_T2i_1080P</li><li>ViduQ2_T2i_2K</li><li>ViduQ2_T2i_4K</li><li>ViduQ2_I2i_1080P</li><li>ViduQ2_I2i_2K</li><li>ViduQ2_I2i_4K</li><li>ViduQ2_Refer2i_1080P</li><li>ViduQ2_Refer2i_2K</li><li>ViduQ2_Refer2i_4K</li><li>Kling2.1_T2i_1K2K</li><li>Kling2.1_T2i_4K</li><li>Kling2.1_Refer2i_1K</li><li>Kling2.1_Refer2i_2K</li><li>Kling2.1_Refer2i_4K</li><li>Veo3.1Standard</li><li>Veo3.1Fast</li><li>Kling2.0&amp;2.1std_720P</li><li>Kling2.0&amp;2.1pro_1080P</li><li>Kling2.5pro_720P</li><li>Kling2.5pro_1080P</li><li>KlingO1_720P</li><li>KlingO1_1080P</li><li>KlingO1_NoVideo_720P</li><li>KlingO1_NoVideo_1080P</li><li>Kling2.6</li><li>Kling2.6Sound</li><li>Kling2.6MotionControl_720P</li><li>Kling2.6MotionControl_1080P</li><li>Kling3.0_720P</li><li>Kling3.0Sound_720P</li><li>Kling3.0CustomVoice_720P</li><li>Kling3.0_1080P</li><li>Kling3.0Sound_1080P</li><li>Kling3.0CustomVoice_1080P</li><li>Kling3.0CustomVoice_2K</li><li>Kling3.0CustomVoice_4K</li><li>Kling3.0MotionControl_720P</li><li>Kling3.0MotionControl_1080P</li><li>Kling3.0MotionControl_2K</li><li>Kling3.0MotionControl_4K</li><li>Kling_Avatar_I2v_720P</li><li>Kling_Avatar_I2v_1080P</li><li>Kling_Identifyface</li><li>Hailuo02&amp;2.3_768P</li><li>Hailuo02&amp;2.3_1080P</li><li>Hailuo2.3fast_768P</li><li>Hailuo2.3fast_1080P</li><li>ViduQ2_720P</li><li>ViduQ2_720P_OffPeak</li><li>ViduQ2_1080P</li><li>ViduQ2_1080P_OffPeak</li><li>ViduQ2_Refer_540P</li><li>ViduQ2_Refer_540P_OffPeak</li><li>ViduQ2_Refer_720P</li><li>ViduQ2_Refer_720P_OffPeak</li><li>ViduQ2_Refer_1080P</li><li>ViduQ2_Refer_1080P_OffPeak</li><li>ViduQ2pro_720P</li><li>ViduQ2pro_720P_OffPeak</li><li>ViduQ2pro_1080P</li><li>ViduQ2pro_1080P_OffPeak</li><li>ViduQ2pro_Refer_720P</li><li>ViduQ2pro_Refer_720P_OffPeak</li><li>ViduQ2pro_Refer_720P</li><li>ViduQ2pro_Refer_720P_OffPeak</li><li>ViduQ2pro_Refer_1080P</li><li>ViduQ2pro_Refer_1080P_OffPeak</li><li>ViduQ2turbo_720P</li><li>ViduQ2turbo_720P_OffPeak</li><li>ViduQ2turbo_1080P</li><li>ViduQ2turbo_1080P_OffPeak</li><li>ViduQ3_Refer_720P</li><li>ViduQ3_Refer_720P_OffPeak</li><li>ViduQ3_Refer_1080P</li><li>ViduQ3_Refer_1080P_OffPeak</li><li>ViduQ3_Refer_2K</li><li>ViduQ3_Refer_2K_OffPeak</li><li>ViduQ3_Refer_4K</li><li>ViduQ3_Refer_4K_OffPeak</li><li>ViduQ3pro_540P</li><li>ViduQ3pro_540P_OffPeak</li><li>ViduQ3pro_720P</li><li>ViduQ3pro_720P_OffPeak</li><li>ViduQ3pro_1080P</li><li>ViduQ3pro_1080P_OffPeak</li><li>ViduQ3turbo_540P</li><li>ViduQ3turbo_540P_OffPeak</li><li>ViduQ3turbo_720P</li><li>ViduQ3turbo_720P_OffPeak</li><li>ViduQ3turbo_1080P</li><li>ViduQ3turbo_1080P_OffPeak</li><li>ViduQ3turbo_2K</li><li>ViduQ3turbo_2K_OffPeak</li><li>ViduQ3turbo_4K</li><li>ViduQ3turbo_4K_OffPeak</li><li>Vidu_TemplateEffect</li><li>Hunyuan1.5_720P</li><li>Hunyuan1.5_1080P</li><li>Mingmou1.0_720P</li><li>Mingmou1.0_1080P</li><li>ImageProductImage</li><li>ImageChangeClothes</li><li>VideoProductShowcase</li><li>ImageOutPainting</li><li>FaceInfo</li><li>CustomVoice</li><li>Subject</li><li>unknown</li>
   */
  Specification?: string
  /**
   * <p>用量数据。</p>
   */
  DataSet?: Array<TaskStatDataItem>
}

/**
 * 用于描述 MPS 视频处理任务中的返回文件结果。
 */
export interface MPSOutputFile {
  /**
   * <p>文件类型。用于标识 MPS 视频处理任务执行结果中的特定返回文件。<br>取值：<li>AiAnalysis.DeLogo.Video: 智能擦除任务中产生的擦除后视频文件，默认以原文件类型存储；</li><li>AiAnalysis.DeLogo.OriginSubtitle: 智能擦除任务中基于画面提取的字幕文件；</li><li>AiAnalysis.DeLogo.TranslateSubtitle: 智能擦除任务中基于画面提取的字幕翻译文件。</li><li>MediaProcess.Transcode.Video: 音视频增强任务中增强后的音视频文件，默认以转码文件类型存储。</li></p><li>AiAnalysis.HorizontalToVerticalTask.Video: 横转竖任务中生成的视频文件，默认以智能媒体文件类型存储。</li><li>AiAnalysis.VideoRemakeTask.Video: 智能去重任务中生成的视频文件，默认以智能媒体文件类型存储。</li><li>AiAnalysis.SegmentTask.Video: 智能拆条任务中生成的视频文件，默认以智能媒体文件类型存储。</li><li>SmartErase.Video: 智能擦除任务中生成的视频文件，默认以智能媒体文件类型存储。</li>
   */
  FileType?: string
  /**
   * 存储形式。用于表示该结果文件的存储形式，取值有：<li> Permanent：永久存储；</li><li> Temporary：临时存储。</li>
   */
  StorageMode?: string
  /**
   * 媒体文件 ID。当 Type 为 Permanent 时有效，表示该结果文件以视频媒资形式存储在点播平台中，字段值为视频媒资的 FileId。
   */
  FileId?: string
  /**
   * 结果文件的可下载 Url。
   */
  Url?: string
  /**
   * 转码规格 ID。当 FileType 等于 MediaProcess.Transcode.Video时有效，取值为0表示原始文件。
   */
  Definition?: string
  /**
   * 过期时间。当 StorageMode 为 Temporary 时有效，表示 Url 的过期时间，单位为秒。
   */
  ExpiredTime?: number
}

/**
 * 视频画面质量评价的控制参数。
 */
export interface QualityEvaluationConfigureInfo {
  /**
   * 视频画面质量评价检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
  /**
   * 视频画面质量评价过滤阈值，结果只返回低于该值的时间段，默认值为 60。
   */
  Score?: number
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
2. Review：用于内容不适宜，等价于 Review.Face。
3. All：包含以上全部，等价于 1+2。
   */
  Usages: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * 素材标签
<li>数组长度限制：20 个标签；</li>
<li>单个标签长度限制：128 个字符。</li>
   */
  Tags?: Array<string>
}

/**
 * 智能去除水印任务信息，仅当 TaskType 为 RemoveWatermark，该字段有值。
 */
export interface RemoveWatermarkTask {
  /**
   * 任务 ID 。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 智能去除水印任务的输入。
   */
  Input?: RemoveWaterMarkTaskInput
  /**
   * 智能去除水印任务的输出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: RemoveWaterMarkTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * 音视频处理任务信息
 */
export interface ProcedureTask {
  /**
   * 音视频处理任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 已弃用，请使用各个具体任务的 ErrCode。
   * @deprecated
   */
  ErrCode?: number
  /**
   * 已弃用，请使用各个具体任务的 Message。
   * @deprecated
   */
  Message?: string
  /**
   * 媒体文件 ID
<li>若流程由 [ProcessMedia](https://cloud.tencent.com/document/product/266/33427) 发起，该字段表示 [MediaInfo](https://cloud.tencent.com/document/product/266/31773#MediaInfo) 的 FileId；</li>
<li>若流程由 [ProcessMediaByUrl](https://cloud.tencent.com/document/product/266/33426) 发起，该字段表示 [MediaInputInfo](https://cloud.tencent.com/document/product/266/31773#MediaInputInfo) 的 Id。</li>
   */
  FileId?: string
  /**
   * 媒体文件名称
<li>若流程由 [ProcessMedia](https://cloud.tencent.com/document/product/266/33427) 发起，该字段表示 [MediaInfo](https://cloud.tencent.com/document/product/266/31773#MediaInfo) 的 BasicInfo.Name；</li>
<li>若流程由 [ProcessMediaByUrl](https://cloud.tencent.com/document/product/266/33426) 发起，该字段表示 [MediaInputInfo](https://cloud.tencent.com/document/product/266/31773#MediaInputInfo) 的 Name。</li>
   */
  FileName?: string
  /**
   * 媒体文件地址
<li>若流程由 [ProcessMedia](https://cloud.tencent.com/document/product/266/33427) 发起，该字段表示 [MediaInfo](https://cloud.tencent.com/document/product/266/31773#MediaInfo) 的 BasicInfo.MediaUrl；</li>
<li>若流程由 [ProcessMediaByUrl](https://cloud.tencent.com/document/product/266/33426) 发起，该字段表示 [MediaInputInfo](https://cloud.tencent.com/document/product/266/31773#MediaInputInfo) 的 Url。</li>
   */
  FileUrl?: string
  /**
   * 原始音视频的元信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * 音视频处理任务的执行状态与结果。
   */
  MediaProcessResultSet?: Array<MediaProcessTaskResult>
  /**
   * 音视频审核任务的执行状态与结果。
   */
  AiContentReviewResultSet?: Array<AiContentReviewResult>
  /**
   * 音视频内容分析任务的执行状态与结果。
   */
  AiAnalysisResultSet?: Array<AiAnalysisResult>
  /**
   * 音视频内容识别任务的执行状态与结果。
   */
  AiRecognitionResultSet?: Array<AiRecognitionResult>
  /**
   * 任务流的优先级，取值范围为 [-10, 10]。
   */
  TasksPriority?: number
  /**
   * 任务流状态变更通知模式。
<li>Finish：只有当任务流全部执行完毕时，才发起一次事件通知；</li>
<li>Change：只要任务流中每个子任务的状态发生变化，都进行事件通知；</li>
<li>None：不接受该任务流回调。</li>
   */
  TasksNotifyMode?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 操作者。取值范围：
<li>System: 表示系统触发。</li>
   */
  Operator?: string
  /**
   * 操作类型。取值范围：
<li>TSC: 表示使用极速高清进行智能降码。</li>
   */
  OperationType?: string
}

/**
 * ReviewAudioVideo请求参数结构体
 */
export interface ReviewAudioVideoRequest {
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。
   */
  FileId?: string
  /**
   * 媒体的存储路径。
只有[FileID + Path 模式](https://cloud.tencent.com/document/product/266/126825)的子应用可以通过MediaStoragePath发起任务。
FileId和MediaStoragePath必须提供其中一个。
   */
  MediaStoragePath?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 审核的内容，可选值有：
<li>Media：原始音视频；</li>
<li>Cover：封面。</li>
不填或填空数组时，默认为审核 Media。
   */
  ReviewContents?: Array<string>
  /**
   * 审核模板 ID，默认值为 10。取值范围：
<li>10：[预置模板](https://cloud.tencent.com/document/product/266/33476#.E9.A2.84.E7.BD.AE.E9.9F.B3.E8.A7.86.E9.A2.91.E5.AE.A1.E6.A0.B8.E6.A8.A1.E6.9D.BF.5B.5D(id.3Averify))，支持检测的违规标签包括色情（Porn）、暴力（Terror）、不适宜的信息（Polity）和娇喘（Moan）。</li>
   */
  Definition?: number
  /**
   * 任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 来源上下文，用于透传用户请求信息，音视频审核完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * 存储地域信息
 */
export interface StorageRegionInfo {
  /**
   * 存储地域。
   */
  Region?: string
  /**
   * 存储地域描述信息。
   */
  Description?: string
  /**
   * 状态，是否开通，取值有：
<li>opened：已经开通。</li>
<li>unopened：未开通。</li>
   */
  Status?: string
  /**
   * 是否默认的存储地域，true：是；false：否。
   */
  IsDefault?: boolean
  /**
   * 存储区域，取值有：
<li>Chinese Mainland：中国境内（不包含港澳台）。</li>
<li>Outside Chinese Mainland：中国境外。</li>
   */
  Area?: string
}

/**
 * 转场信息
 */
export interface MediaTransitionItem {
  /**
   * 转场持续时间，单位为秒。进行转场处理的两个媒体片段，第二个片段在轨道上的起始时间会自动进行调整，设置为前面一个片段的结束时间减去转场的持续时间。
   */
  Duration: number
  /**
   * 转场操作列表。图像转场操作和音频转场操作各自最多支持一个。
   * @deprecated
   */
  Transitions?: Array<TransitionOpertion>
  /**
   * 转场操作列表。图像转场操作和音频转场操作各自最多支持一个。
   */
  MediaTransitions?: Array<TransitionOperation>
}

/**
 * 智能封面信息
 */
export interface MediaAiAnalysisCoverItem {
  /**
   * 智能封面地址。
   */
  CoverUrl?: string
  /**
   * 智能封面的可信度，取值范围是 0 到 100。
   */
  Confidence?: number
}

/**
 * 自适应码流任务多语言字幕的输入参数。
 */
export interface ComplexAdaptiveDynamicStreamingTaskSubtitleInput {
  /**
   * 字幕 ID。该字幕必须归属于自适应码流任务的输入主媒体。
   */
  Id: string
  /**
   * 是否设置为自适应码流的默认字幕。取值：
<li>YES：设置为默认字幕；</li>
<li>NO：不设置为默认字幕（默认值）。</li>
   */
  Default?: string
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
 * 细节增强控制
 */
export interface SharpEnhanceInfo {
  /**
   * 细节增强控制开关，可选值：
<li>ON：开启细节增强；</li>
<li>OFF：关闭细节增强。</li>
   */
  Switch: string
  /**
   * 细节增强强度，仅当细节增强控制开关为 ON 时有效，取值范围：0.0~1.0。
默认：0.0。
   */
  Intensity?: number
}

/**
 * ModifySuperPlayerConfig返回参数结构体
 */
export interface ModifySuperPlayerConfigResponse {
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
   */
  WordSet?: Array<AiSampleWord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAigcFaceInfoAsync请求参数结构体
 */
export interface DescribeAigcFaceInfoAsyncRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要获取人脸信息的输入视频信息，最多包含一个文件。</p>
   */
  FileInfos?: Array<AigcFaceInputFileInfo>
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
}

/**
 * RefreshUrlCache返回参数结构体
 */
export interface RefreshUrlCacheResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频拼接任务信息，该结构仅用于对 2017 版[视频拼接](https://cloud.tencent.com/document/product/266/7821)接口发起的任务。
 */
export interface ConcatTask2017 {
  /**
   * 视频拼接任务 ID。
   */
  TaskId?: string
  /**
   * 视频拼接源文件信息。
   */
  FileInfoSet?: Array<ConcatFileInfo2017>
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
 * 异步获取 AIGC 人脸信息任务。
 */
export interface DescribeAigcFaceInfoAsyncTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p><p>参数格式：扩展错误码。</p><p>枚举值：</p><ul><li>RequestLimitExceeded： 调用超出并发限制。</li><li>InvalidParameterValue： 参数错误。</li><li>InternalError： 内部错误。</li><li>FailedOperation： 操作失败。</li></ul>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>异步获取 AIGC 人脸信息任务的输入信息。</p>
   */
  Input?: DescribeAigcFaceInfoAsyncInput
  /**
   * <p>异步获取 AIGC 人脸信息任务的输出信息。</p>
   */
  Output?: DescribeAigcFaceInfoAsyncOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * DeleteAIRecognitionTemplate请求参数结构体
 */
export interface DeleteAIRecognitionTemplateRequest {
  /**
   * 音视频内容识别模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 文件上传任务信息
 */
export interface FileUploadTask {
  /**
   * 文件唯一 ID。
   */
  FileId?: string
  /**
   * 上传完成后生成的媒体文件基础信息。
   */
  MediaBasicInfo?: MediaBasicInfo
  /**
   * 任务类型为 Procedure 的任务 ID。若视频[上传时指定要执行的任务(procedure)](https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E5.8F.91.E8.B5.B7)，当该任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。
   */
  ProcedureTaskId?: string
  /**
   * 任务类型为 ReviewAudioVideo 的任务 ID。若视频[上传时指定要执行的任务(procedure)](https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E5.8F.91.E8.B5.B7)，当该任务流模板指定了 ReviewAudioVideoTask 时，发起该任务。
   */
  ReviewAudioVideoTaskId?: string
  /**
   * 元信息。包括大小、时长、视频流信息、音频流信息等。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
}

/**
 * CreateKnowledgeBase返回参数结构体
 */
export interface CreateKnowledgeBaseResponse {
  /**
   * <p>创建成功后的知识库ID。</p>
   */
  KnowledgeBaseId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCDNStatDetails返回参数结构体
 */
export interface DescribeCDNStatDetailsResponse {
  /**
   * <p>每条数据的时间粒度，单位：分钟。</p>
   */
  DataInterval?: number
  /**
   * <p>CDN 用量数据。</p>
   */
  Data?: Array<StatDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AttachMediaSubtitles请求参数结构体
 */
export interface AttachMediaSubtitlesRequest {
  /**
   * 媒体文件唯一标识。
   */
  FileId: string
  /**
   * 操作。取值如下：
<li>Attach：关联字幕。</li>
<li>Detach：解除关联字幕。</li>
   */
  Operation: string
  /**
   * [转自适应码流模板号](https://cloud.tencent.com/document/product/266/34071#zsy)。
   */
  AdaptiveDynamicStreamingDefinition: number
  /**
   * 字幕的唯一标识。
   */
  SubtitleIds: Array<string>
  /**
   * 默认字幕的唯一标识。不填则不设置默认字幕。
   */
  DefaultSubtitleId?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 智能封面结果类型
 */
export interface AiAnalysisTaskCoverResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 智能封面任务输入。
   */
  Input?: AiAnalysisTaskCoverInput
  /**
   * 智能封面任务输出。
   */
  Output?: AiAnalysisTaskCoverOutput
  /**
   * 智能封面任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 智能封面任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 智能封面任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 大模型解析人脸识别配置
 */
export interface LLMComprehendFaceRecognitionForUpdate {
  /**
   * <p>人脸识别任务开关</p><p>枚举值：</p><ul><li>ON： 开启智能人脸识别任务</li><li>OFF： 关闭智能人脸识别任务</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
  /**
   * <p>人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果</p><p>取值范围：[0, 100]</p>
   */
  Score?: number
  /**
   * <p>默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。</p><p>枚举值：</p><ul><li>entertainment： 娱乐明星</li><li>sport： 体育明星</li><li>politician： 政治人物</li></ul>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * <p>用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。 </p><p>入参限制：标签个数最多 100 个，每个标签长度最多 16 个字符。</p>
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * <p>人物库选择</p><p>枚举值：</p><ul><li>Default： 使用默认人物库</li><li>UserDefine： 使用用户自定义人物库</li><li>All： 同时使用默认人物库和用户自定义人物库</li></ul><p>默认值：All</p>
   */
  FaceLibrary?: string
}

/**
 * DescribeEventConfig请求参数结构体
 */
export interface DescribeEventConfigRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 音视频审核 Ocr 文字的嫌疑片段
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
   * 嫌疑片段音视频审核的结果建议，取值范围：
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
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  PicUrlExpireTime?: string
}

/**
 * 输出的音频流信息
 */
export interface OutputAudioStream {
  /**
   * 音频流的编码格式，可选值：
<li>libfdk_aac：适合 mp4 文件。</li>
默认值：libfdk_aac。
   */
  Codec?: string
  /**
   * 音频流的采样率，可选值：
<li>16000</li>
<li>32000</li>
<li>44100</li>
<li>48000</li>
单位：Hz。
默认值：16000。
   */
  SampleRate?: number
  /**
   * 音频声道数，可选值：
<li>1：单声道 。</li>
<li>2：双声道</li>
默认值：2。
   */
  AudioChannel?: number
  /**
   * 音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。
当取值为 0，将自动设置音频码率。
   */
  Bitrate?: number
}

/**
 * ModifyLLMComprehendTemplate返回参数结构体
 */
export interface ModifyLLMComprehendTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 异步获取 AIGC 人脸信息输入。
 */
export interface DescribeAigcFaceInfoAsyncInput {
  /**
   * <p>需要获取人脸信息的输入视频信息。</p>
   */
  FileInfos?: Array<AigcFaceInputFileInfo>
}

/**
 * 智能分类结果信息
 */
export interface AiAnalysisTaskClassificationOutput {
  /**
   * 视频智能分类列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 ClassificationSetFileUrl 对应的文件中获取。
   */
  ClassificationSet: Array<MediaAiAnalysisClassificationItem>
  /**
   * 视频智能分类列表文件 URL。文件的内容为 JSON，数据结构与 ClassificationSet 字段一致。 （文件不会永久存储，到达 ClassificationSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  ClassificationSetFileUrl: string
  /**
   * 视频智能分类列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ClassificationSetFileUrlExpireTime: string
}

/**
 * 视频人物重建任务输出
 */
export interface VideoCharacterSwapOutput {
  /**
   * <p>视频任务重建任务输出文件信息。</p>
   */
  FileInfos?: Array<VideoCharacterSwapOutputFileInfo>
}

/**
 * CreateKnowledgeBase请求参数结构体
 */
export interface CreateKnowledgeBaseRequest {
  /**
   * <p>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId: number
  /**
   * <p>知识库名称。长度限制：1-64个字符。</p>
   */
  Name: string
  /**
   * <p>知识库描述。长度限制：最多256个字符。</p>
   */
  Description?: string
  /**
   * <p>知识库的索引类型</p><p>枚举值：</p><ul><li>Semantic： 语义索引</li><li>DNA： DNA 索引</li></ul><p>默认值：Semantic</p>
   */
  IndexType?: string
  /**
   * <p>允许入库的媒体类型</p><p>枚举值：</p><ul><li>Video： 视频</li><li>Image： 图片</li></ul><p>默认值：Video</p>
   */
  MediaType?: string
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
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 文件删除任务
 */
export interface FileDeleteTask {
  /**
   * <p>删除文件 ID 列表。</p>
   */
  FileIdSet?: Array<string>
  /**
   * <p>删除文件结果信息列表。</p>
   */
  FileDeleteResultInfo?: Array<FileDeleteResultItem>
}

/**
 * 标签键值。参考[标签](https://cloud.tencent.com/document/product/651)。
 */
export interface ResourceTag {
  /**
   * 标签键。
   */
  TagKey: string
  /**
   * 标签值。
   */
  TagValue: string
}

/**
 * ImportMediaKnowledge请求参数结构体
 */
export interface ImportMediaKnowledgeRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。</p>
   */
  FileId: string
  /**
   * <p>大模型理解模板的唯一标识</p>
   */
  Definition?: number
  /**
   * <p>知识库ID列表，留空时将使用默认知识库</p>
   */
  KnowledgeBaseIds?: Array<string>
  /**
   * <p>需要导入知识库任务类型，可选值有：</p><ul><li>AiAnalysis.DescriptionTask</li><li>SmartSubtitle.AsrFullTextTask</li></ul>
   * @deprecated
   */
  ImportTasks?: Array<string>
}

/**
 * 场景化 AIGC 生图配置。
 */
export interface AigcImageSceneInfo {
  /**
   * <p>AI生图场景类型，可选值：</p><ul><li><code>ai_try_on</code>：AI 换装。</li><li><code>product_image</code>：AI 生商品图。</li><li><code>outpainting</code>: AI 扩图。</li></ul><p>下列 <code>Type</code> 已废弃，后续不再更新：</p><ul><li><code>change_clothes</code></li><li><code>change_clothes_under</code></li><li><code>change_clothes_top_wear</code></li><li><code>change_clothes_bottom_wear</code></li><li><code>change_clothes_full_wear</code></li></ul>
   */
  Type: string
  /**
   * <p>当 Type 为 ai_try_on 时必填，表示 AI 换装配置参数。</p>
   */
  AiTryOnConfig?: AiTryOnConfig
  /**
   * <p><strong>已废弃，请使用AiTryOnConfig。</strong>当 Type 下列类型时，则该项为必填，表示AI 换衣生图配置参数：</p><ul><li>change_clothes</li><li>change_clothes_under</li></ul>
   */
  ChangeClothesConfig?: ChangeClothesConfig
  /**
   * <p>当 Type 为 product_image 时必填，表示AI 生商品图配置参数。</p>
   */
  ProductImageConfig?: ProductImageConfig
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 智能精彩片段任务输入。
   */
  Input?: AiAnalysisTaskHighlightInput
  /**
   * 智能精彩片段任务输出。
   */
  Output?: AiAnalysisTaskHighlightOutput
  /**
   * 智能精彩片段任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 智能精彩片段任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 智能精彩片段任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeEnhanceMediaTemplates返回参数结构体
 */
export interface DescribeEnhanceMediaTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 音画质重生模板详情列表。
   */
  RebuildMediaTemplateSet?: Array<RebuildMediaTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 播放器配置详情
 */
export interface PlayerConfig {
  /**
   * <p>播放器配置名字。</p>
   */
  Name?: string
  /**
   * <p>播放器配置类型，取值范围：</p><li>Preset：系统预置配置；</li><li>Custom：用户自定义配置。</li>
   */
  Type?: string
  /**
   * <p>播放的音视频类型，可选值有：</p><li>AdaptiveDynamicStream：自适应码流输出；</li><li>Transcode：转码输出；</li><li>Original：原始音视频。</li>
   */
  AudioVideoType?: string
  /**
   * <p>播放 DRM 保护的自适应码流开关：</p><li>ON：开启，表示仅播放 DRM  保护的自适应码流输出；</li><li>OFF：关闭，表示播放未加密的自适应码流输出。</li>
   */
  DrmSwitch?: string
  /**
   * <p>允许输出的未加密的自适应码流模板 ID。</p>
   */
  AdaptiveDynamicStreamingDefinition?: number
  /**
   * <p>允许输出的 DRM 自适应码流模板内容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DrmStreamingsInfo?: DrmStreamingsInfo
  /**
   * <p>允许输出的转码模板 ID。</p>
   */
  TranscodeDefinition?: number
  /**
   * <p>允许输出的雪碧图模板 ID。</p>
   */
  ImageSpriteDefinition?: number
  /**
   * <p>播放器对于不同分辨率的子流展示名字。</p>
   */
  ResolutionNameSet?: Array<ResolutionNameInfo>
  /**
   * <p>播放器配置创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>播放器配置最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>播放时使用的域名。值为 Default，表示使用<a href="https://cloud.tencent.com/document/product/266/33373">默认分发配置</a>中的域名。</p>
   */
  Domain?: string
  /**
   * <p>播放时使用的 Scheme。取值范围：</p><li>Default：使用[默认分发配置](https://cloud.tencent.com/document/product/266/33373)中的 Scheme；</li><li>HTTP；</li><li>HTTPS。</li>
   */
  Scheme?: string
  /**
   * <p>模板描述信息。</p>
   */
  Comment?: string
}

/**
 * CreateAigcVideoTask返回参数结构体
 */
export interface CreateAigcVideoTaskResponse {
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
 * ModifyAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface ModifyAdaptiveDynamicStreamingTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRebuildMediaTemplate返回参数结构体
 */
export interface CreateRebuildMediaTemplateResponse {
  /**
   * 视频重生模板 ID。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本关键词识别输出。
 */
export interface AiRecognitionTaskOcrWordsResultOutput {
  /**
   * 文本关键词识别结果集。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 ResultSetFileUrl 对应的文件中获取。
   */
  ResultSet: Array<AiRecognitionTaskOcrWordsResultItem>
  /**
   * 文本关键词识别结果集文件 URL。文件的内容为 JSON，数据结构与 ResultSet 字段一致。 （文件不会永久存储，到达ResultSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  ResultSetFileUrl: string
  /**
   * 文本关键词识别结果集文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ResultSetFileUrlExpireTime: string
}

/**
 * 智能按帧标签结果信息
 */
export interface AiAnalysisTaskFrameTagOutput {
  /**
   * 视频按帧标签列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet: Array<MediaAiAnalysisFrameTagSegmentItem>
  /**
   * 视频按帧标签列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl: string
  /**
   * 视频按帧标签列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime: string
}

/**
 * 图片理解信息。
 */
export interface ImageUnderstandingInfo {
  /**
   * 图片理解项集合。
   */
  ImageUnderstandingSet?: Array<ImageUnderstandingItem>
}

/**
 * 视频深度估计任务的输出信息。
 */
export interface VideoDepthEstimationOutput {
  /**
   * <p>输出文件的存储模式，取值：</p><li>Temporary：临时存储，文件默认 7 天后删除；</li><li>Permanent：永久存储，保存到点播媒资库。</li>
   */
  StorageMode?: string
  /**
   * <p>输出文件的媒体名称，仅 StorageMode 为 Permanent 时有值。</p>
   */
  MediaName?: string
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。<br><font color="red">注意：</font>StorageMode 为 Temporary 时，该字段为文件生成时间加 7 天。</p>
   */
  ExpireTime?: string
  /**
   * <p>输出文件的类型，取值 mp4。</p>
   */
  FileType?: string
  /**
   * <p>输出文件的媒体文件 ID，仅 StorageMode 为 Permanent 时有值。</p>
   */
  FileId?: string
  /**
   * <p>输出文件的播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
}

/**
 * 音画质检测任务信息。
 */
export interface QualityInspectTask {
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 音画质检测输入音视频的元信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * 音画质检测任务输入。
   */
  Input?: QualityInspectTaskInput
  /**
   * 音画质检测任务输出。
   */
  Output?: QualityInspectTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，音画质检测完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * 创建主体任务信息。
 */
export interface CreateAigcSubjectTask {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>FINISH： 已完成</li></ul>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>创建 AIGC 主体输入信息。</p>
   */
  Input?: CreateAigcSubjectInput
  /**
   * <p>创建 AIGC 主体输出信息。</p>
   */
  Output?: CreateAigcSubjectOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 图片模糊处理。
 */
export interface ImageBlur {
  /**
   * 图片模糊的操作类型。可选模式有：
<li>Gaussian : 高斯模糊。</li>
   */
  Type: string
  /**
   * 模糊半径，取值范围为1 - 50。当 Type 取值为 Gaussian 时此字段有效。
   */
  Radius?: number
  /**
   * 正态分布的标准差，必须大于0。当 Type 取值为 Gaussian 时此字段有效。
   */
  Sigma?: number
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
   * 点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。
   */
  SubAppId?: number
  /**
   * 数字水印模板名称，支持中文、英文、数字、_、-和. 六种格式，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 数字水印模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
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
 * ModifyVodDomainAccelerateConfig请求参数结构体
 */
export interface ModifyVodDomainAccelerateConfigRequest {
  /**
   * <p>需要设置加速配置的域名。</p>
   */
  Domain: string
  /**
   * <p>区域，可选值：</p><li>Chinese Mainland：中国境内（不包含港澳台）。</li><li>Outside Chinese Mainland: 中国境外。</li><li>Global: 全球范围。</li>
   */
  Area: string
  /**
   * <p>开启或者关闭所选区域的域名加速，可选值：</p><li>Enabled: 开启。</li><li>Disabled：关闭。</li>开启中国境内加速的域名，需要先[备案域名](/document/product/243/18905)。
   */
  Status: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 鉴别涉及令人不适宜的信息的控制参数。
 */
export interface PoliticalConfigureInfoForUpdate {
  /**
   * 画面鉴别涉及令人不适宜的信息的控制参数。
   */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfoForUpdate
  /**
   * 语音鉴别涉及令人不适宜的信息的控制参数。
   */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfoForUpdate
  /**
   * 文本鉴别涉及令人不适宜的信息的控制参数。
   */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfoForUpdate
}

/**
 * 主体参考信息。
 */
export interface ElementReferInfo {
  /**
   * 不同角度的主体参考图片URL。
图片格式支持.jpg / .jpeg / .png
图片文件大小不能超过10MB，图片宽高尺寸不小于300px，图片宽高比要在1:2.5 ~ 2.5:1之间。
   */
  ImageUrl?: string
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
 * 文件审核信息。
 */
export interface FileReviewInfo {
  /**
   * 媒体审核信息\*。

\* 只展示通过 [音视频审核(ReviewAudioVideo)](https://cloud.tencent.com/document/api/266/80283) 或 [图片审核(ReviewImage)](https://cloud.tencent.com/document/api/266/73217) 发起的审核结果信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaReviewInfo?: ReviewInfo
  /**
   * 媒体封面审核信息\*。

\* 只展示通过 [音视频审核(ReviewAudioVideo)](https://cloud.tencent.com/document/api/266/80283) 或 [图片审核(ReviewImage)](https://cloud.tencent.com/document/api/266/73217) 发起的审核结果信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverReviewInfo?: ReviewInfo
}

/**
 * MPS字幕压制模块字幕排列配置
 */
export interface MPSSubtitleLayoutConfig {
  /**
   * <p>字幕排列配置开关，0关闭，1开启，默认0</p>
   */
  SubtitleLayoutConfigSwitch?: number
  /**
   * <p>行间距。正整数。 - 代表像素值时， [0, 1000]。 - 代表百分数时，[0, 100]。不填默认0。</p>
   */
  LineSpacing?: number
  /**
   * <p>LineSpacing单位，0 像素，1百分比，默认为0，像素</p>
   */
  LineSpacingUnit?: number
  /**
   * <p>对齐方式，取值：top: 顶部对齐，字幕顶部按位置固定，底部随行数变化。bottom: 底部对齐，字幕底部按位置固定，顶部随行数变化。不填默认底部对齐。</p>
   */
  Alignment?: string
}

/**
 * 对视频截图做封面任务输出类型
 */
export interface CoverBySnapshotTaskOutput {
  /**
   * 封面 URL。
   */
  CoverUrl?: string
}

/**
 * 即时转码水印模板更新配置。
 */
export interface WatermarkConfigureInfoForUpdate {
  /**
   * 是否启用水印。可取值：
<li>ON：表示启用水印；</li>
<li>OFF：表示关闭水印。</li>
   */
  Switch?: string
  /**
   * 水印图片 Base64 编码后的字符串。支持 jpeg、png 图片格式。
   */
  ImageContent?: string
  /**
   * 水印的宽度。
<li>字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
   */
  Width?: string
  /**
   * 水印的高度。
<li>字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
   */
  Height?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%。
   */
  YPos?: string
}

/**
 * ModifyQualityInspectTemplate返回参数结构体
 */
export interface ModifyQualityInspectTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 生音效任务的输入。
 */
export interface AigcAudioTaskInput {
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>模型版本。</p>
   */
  ModelVersion?: string
  /**
   * <p>场景类型。取值如下：<li>当 ModelName 为 Kling 时，取值 motion_control 表示动作控制；</li><li>其他 ModelName 暂不支持。</li></p>
   */
  SceneType?: string
  /**
   * <p>生成视频的提示词。最大支持1000字符，当 FileInfos 为空时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>要阻止模型生成视频的提示词。最大支持1000字符。</p>
   */
  NegativePrompt?: string
  /**
   * <p>参考音频信息</p>
   */
  AudioInfos?: Array<AigcAudioReferenceAudioInfo>
  /**
   * <p>参考图片信息。</p>
   */
  ImageInfos?: Array<AigcAudioReferenceImageInfo>
  /**
   * <p>参考视频信息</p>
   */
  VideoInfos?: Array<AigcAudioReferenceVideoInfo>
  /**
   * <p>是否自动优化提示词。开启时将自动优化传入的Prompt，以提升生成质量。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  EnhancePrompt?: boolean
  /**
   * <p>AIGC 生图输出结果文件输出。</p>
   */
  OutputConfig?: AigcAudioOutputConfig
  /**
   * <p>额外参数</p>
   */
  AdditionalParameters?: string
}

/**
 * AIGC 单模型配额与用量信息。
 */
export interface AigcModelQuotaWithUsage {
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>模型版本。</p>
   */
  ModelVersion?: string
  /**
   * <p>任务的配额数。</p><p>单位：张/秒。</p><ul><li>当 QuotaType 为 Image 时，单位为张；</li><li>当 QuotaType 为 Video 时，单位为秒；</li></ul>
   */
  QuotaLimit?: number
  /**
   * <p>已经使用的用量数。</p><p>单位按 QuotaType 区分：</p><ul><li>当 QuotaType 为 Image 时，单位为张；</li><li>当 QuotaType 为 Video 时，单位为秒；</li></ul>
   */
  Usage?: number
}

/**
 * ModifyAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface ModifyAdaptiveDynamicStreamingTemplateRequest {
  /**
   * <p>自适应转码模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>自适应转码格式，取值范围：</p><li>HLS；</li><li>MPEG-DASH。</li>
   */
  Format?: string
  /**
   * <p>是否禁止视频低码率转高码率，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  DisableHigherVideoBitrate?: number
  /**
   * <p>是否禁止视频分辨率转高分辨率，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  DisableHigherVideoResolution?: number
  /**
   * <p>自适应转码输入流参数信息，最多输入10路流。<br>注意：各个流的帧率必须保持一致；如果不一致，采用第一个流的帧率作为输出帧率。</p>
   */
  StreamInfos?: Array<AdaptiveStreamTemplate>
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>分片类型，可选值：<br>ts: HLS，内部映射为ts-segment</p><p>mp4: HLS/DASH，HLS情况下内部映射为mp4-mp4-segment，DASH情况下内部映射为mp4-mp4-byterange</p><p>ts-segment：HLS+TS 切片</p><p>ts-byterange：HLS+TS byte range</p><p>mp4-segment：HLS+MP4 切片</p><p>mp4-byterange：HLS+MP4 byte range</p><p>ts-packed-audio：HLS+TS+Packed Audio 切片</p><p>mp4-packed-audio：HLS+MP4+Packed Audio 切片</p><p>ts-ts-segment：HLS+TS+TS 切片</p><p>ts-ts-byterange：HLS+TS+TS byte range</p><p>mp4-mp4-segment：HLS+MP4+MP4 切片</p><p>mp4-mp4-byterange：HLS/DASH+MP4+MP4 byte range</p><p>ts-packed-audio-byterange：HLS+TS+Packed Audio byte range</p><p>mp4-packed-audio-byterange：HLS+MP4+Packed Audio byte range<br> 默认值：ts-segment 注：自适应码流的分片格式以此字段为准。DASH格式下SegmentType只能为mp4-mp4-byterange。</p><p>FairPlay：只能用于HLS，切片格式只能是mp4或mp4-mp4-segment Widevine：可以用于HLS和DASH，HLS下切片格式只能是mp4或mp4-mp4-segment，DASH下切片格式只能是mp4或mp4-mp4-byterange Widevine+FairPlay: 只能用于HLS，切片格式只能是mp4或mp4-mp4-segment</p>
   */
  SegmentType?: string
  /**
   * <p>切片平均时长。</p><p>取值范围：[1, 10]</p><p>单位：秒</p>
   */
  SegmentDuration?: number
}

/**
 * ForbidMediaDistribution请求参数结构体
 */
export interface ForbidMediaDistributionRequest {
  /**
   * 媒体文件列表，每次最多可提交 20 条。
   */
  FileIds: Array<string>
  /**
   * forbid：禁播，recover：解禁。
   */
  Operation: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * 音视频内容识别模板详情列表。
   */
  AIRecognitionTemplateSet?: Array<AIRecognitionTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MPS智能分析模板输入
 */
export interface MPSAIAnalysisTemplate {
  /**
   * <p>视频内容分析模板名称，长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>视频内容分析模板描述信息，长度限制：256 个字符。</p>
   */
  Comment: string
  /**
   * <p>智能分类任务控制参数。</p>
   */
  ClassificationConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能标签任务控制参数。</p>
   */
  TagConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能封面任务控制参数。</p>
   */
  CoverConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能按帧标签任务控制参数。</p>
   */
  FrameTagConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能拆条任务控制参数。</p>
   */
  SplitConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能集锦任务控制参数。</p>
   */
  HighlightConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能片头片尾任务控制参数。</p>
   */
  OpeningAndEndingConfigure?: MPSAIAnalysisConfigureInfo
}

/**
 * EditMedia返回参数结构体
 */
export interface EditMediaResponse {
  /**
   * 编辑视频的任务 ID，可以通过该 ID 查询编辑任务（任务类型为 EditMedia）的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 异步配音输出参数设置
 */
export interface TextToSpeechAsyncOutputOption {
  /**
   * <p>合成结果输出类型</p><p>枚举值：</p><ul><li>fileId：生成新的点播fileId</li><li>url：音频url，有效期24小时</li></ul>
   */
  Type?: string
}

/**
 * 文本鉴别涉及令人不适宜的信息的任务控制参数。
 */
export interface PoliticalOcrReviewTemplateInfoForUpdate {
  /**
   * 文本鉴别涉及令人不适宜的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人不适宜的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人不适宜的信息的任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 视频处理任务的输出媒体文件信息
 */
export interface TaskOutputMediaInfo {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 转拉完成后生成的媒体文件基础信息。
   */
  MediaBasicInfo?: MediaBasicInfo
}

/**
 * ProcessMediaByUrl请求参数结构体
 */
export interface ProcessMediaByUrlRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * API 已经<font color='red'>不再维护</font>。推荐使用的替代 API 请参考接口描述。
   */
  InputInfo?: MediaInputInfo
  /**
   * 输出文件 COS 路径信息。
   */
  OutputInfo?: MediaOutputInfo
  /**
   * 视频内容审核类型任务参数。
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * 视频内容分析类型任务参数。
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * 视频内容识别类型任务参数。
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * 任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 任务流状态变更通知模式，可取值有 Finish，Change 和 None，不填代表 Finish。
   */
  TasksNotifyMode?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
}

/**
 * DescribeDailyMostPlayedStat返回参数结构体
 */
export interface DescribeDailyMostPlayedStatResponse {
  /**
   * 媒体文件播放统计信息。
   */
  DailyPlayStatInfoSet?: Array<DailyPlayStatInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 视频拆条任务配置信息。
 */
export interface SplitMediaTaskConfig {
  /**
   * 视频拆条起始的偏移时间，单位：秒。
<li>不填或填0，表示转码后的视频从原始视频的起始位置开始；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频从原始视频的第 n 秒位置开始；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频从原始视频结束 n 秒前的位置开始。</li>
   */
  StartTimeOffset?: number
  /**
   * 视频拆条结束的偏移时间，单位：秒。
<li>不填或填0，表示转码后的视频持续到原始视频的末尾终止；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频持续到原始视频第 n 秒时终止；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频持续到原始视频结束 n 秒前终止。</li>
   */
  EndTimeOffset?: number
  /**
   * [任务流](https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E6.B5.81)名称。要对生成的新视频自动执行任务流时填写。
   */
  ProcedureName?: string
  /**
   * 视频拆条输出信息。
   */
  OutputConfig?: SplitMediaOutputConfig
}

/**
 * 水印周期配置。
 */
export interface WatermarkCycleConfigForUpdate {
  /**
   * 水印在视频里第一次出现的播放时间点，单位：秒。
   */
  StartTime?: number
  /**
   * 在一个水印周期内，水印显示的持续时间，单位：秒。
   */
  DisplayDuration?: number
  /**
   * 一个水印周期的持续时间，单位：秒。
填 0 表示水印只持续一个水印周期（即在整个视频里只显示 DisplayDuration 秒）。
   */
  CycleDuration?: number
}

/**
 * 极速高清参数配置。
 */
export interface TEHDConfig {
  /**
   * 极速高清类型，可选值：<li>TEHD-100 表示极速高清-100;</li> <li>OFF 表示关闭极速高清。</li>不填表示 OFF。
   */
  Type: string
  /**
   * <p>视频码率上限，单位：kbps。当 Type 指定了极速高清类型时有效。<br>不填或填 0 表示由云点播自动设置码率上限。</p>
   */
  MaxVideoBitrate?: number
}

/**
 * 播放统计文件信息
 */
export interface PlayStatFileInfo {
  /**
   * 播放统计数据所属日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Date?: string
  /**
   * 播放统计文件的 URL 地址。播放统计文件内容为：
<li> date：播放日期。</li>
<li> file_id：视频文件 ID。</li>
<li> ip_count：去重后的客户端 IP 数。</li>
<li> flux：播放流量，单位：字节。</li>
<li> play_times：总的播放次数。</li>
<li> pc_play_times：PC 端播放次数。</li>
<li> mobile_play_times：移动端播放次数。</li>
<li> iphone_play_times：iPhone 端播放次数。</li>
<li> android_play_times：Android 端播放次数。</li>
<li> host_name	域名。</li>
   */
  Url?: string
}

/**
 * 视频形象信息
 */
export interface FaceSwapPerson {
  /**
   * <p>源人脸数组。需输入该人物的全部参考图（同一个人的不同角度/表情）。</p>
   */
  SrcImages: Array<string>
  /**
   * <p>目标人脸图。</p>
   */
  DstImage: string
}

/**
 * 对视频转自适应码流任务结果类型
 */
export interface MediaProcessTaskAdaptiveDynamicStreamingResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 转自适应码流任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 对视频转自适应码流任务的输入。
   */
  Input?: AdaptiveDynamicStreamingTaskInput
  /**
   * 对视频转自适应码流任务的输出。
   */
  Output?: AdaptiveDynamicStreamingInfoItem
  /**
   * 转自适应码流任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 转自适应码流任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 插帧帧率配置。
 */
export interface FrameRateWithDenInfo {
  /**
   * 插帧帧率配置控制开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
  /**
   * 帧率分子，取值范围：非负数，除以分母后小于100，单位：Hz。 默认值 0。 注意：对于转码，该参数会覆盖 VideoTemplate 内部的 Fps。
   */
  FpsNum?: number
  /**
   * 帧率分母，取值范围：大于等于1。 默认值 1。
   */
  FpsDen?: number
}

/**
 * DeleteTranscodeTemplate请求参数结构体
 */
export interface DeleteTranscodeTemplateRequest {
  /**
   * 转码模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 大模型解析文本转录解析配置
 */
export interface LLMComprehendAsrForUpdate {
  /**
   * 文本转录任务开关，可选值：
- ON：开启文本转录任务；
- OFF：关闭文本转录任务。
   */
  Switch?: string
}

/**
 * 溯源水印参数
 */
export interface TraceWatermarkInput {
  /**
   * 溯源水印任务开关，此字段必填，可选值：
<li>ON：开启溯源水印；</li>
<li>OFF：关闭溯源水印。</li>
   */
  Switch?: string
  /**
   * 该字段已废弃，请勿使用。
   * @deprecated
   */
  Definition?: number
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * 音视频审核片段。
 */
export interface ReviewAudioVideoSegmentItem {
  /**
   * 嫌疑片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 嫌疑片段结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 嫌疑片段涉及令人反感的信息的分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴别涉及违规信息的结果建议，取值范围：
<li>review：疑似违规，建议复审；</li>
<li>block：确认违规，建议封禁。</li>
   */
  Suggestion?: string
  /**
   * 嫌疑片段最可能的违规的标签，取值范围：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Ad：广告；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂；</li>
<li>Moan：娇喘。</li>
   */
  Label?: string
  /**
   * 违规子标签。
   */
  SubLabel?: string
  /**
   * 嫌疑片段违禁的形式，取值范围：
<li>Image：画面上的人物或图标；</li>
<li>OCR：画面上的文字；</li>
<li>ASR：语音中的文字；</li>
<li>Voice：声音。</li>
   */
  Form?: string
  /**
   * 当 Form 为 Image 或 OCR 时有效，表示嫌疑人物、图标或文字出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 当 Form 为 OCR 或 ASR 时有效，表示识别出来的 OCR 或 ASR 文本内容。
   */
  Text?: string
  /**
   * 当 Form 为 OCR 或 ASR 时有效，表示嫌疑片段命中的违规关键词列表。
   */
  KeywordSet?: Array<string>
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
 PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  PicUrlExpireTime?: string
}

/**
 * 点播文件视频转动图结果信息
 */
export interface MediaAnimatedGraphicsInfo {
  /**
   * 视频转动图结果信息
   */
  AnimatedGraphicsSet: Array<MediaAnimatedGraphicsItem>
}

/**
 * DescribeSnapshotByTimeOffsetTemplates请求参数结构体
 */
export interface DescribeSnapshotByTimeOffsetTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 指定时间点截图模板唯一标识过滤条件，数组长度限制：100。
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
}

/**
 * ModifyHeadTailTemplate返回参数结构体
 */
export interface ModifyHeadTailTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音画质检测的LLM 大模型检测发现的单条问题。
 */
export interface QualityInspectLLMDetectionIssue {
  /**
   * <p>问题分类标签。</p>
   */
  Tag?: string
  /**
   * <p>问题描述。</p>
   */
  Description?: string
  /**
   * <p>该问题的质量得分</p><p>取值范围：[0, 100]</p>
   */
  Score?: number
  /**
   * <p>该问题的判断置信度</p><p>取值范围：[0, 100]</p>
   */
  Confidence?: number
  /**
   * <p>问题起始时间。</p><p>单位：毫秒。</p>
   */
  StartTimeMs?: number
  /**
   * <p>问题结束时间。</p><p>单位：毫秒。</p>
   */
  EndTimeMs?: number
  /**
   * <p>附加数据（JSON 格式），如严重程度等补充信息。</p>
   */
  ExtraData?: string
}

/**
 * 预付费商品实例
 */
export interface ProductInstance {
  /**
   * <p>预付费商品实例类型，取值有：</p><li>StarterPackage：点播新手包。</li><li>MiniProgramPlugin：点播小程序插件。</li><li>ResourcePackage：点播资源包。</li>
   */
  ProductType?: string
  /**
   * <p>资源包实例起始日期。使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  StartTime?: string
  /**
   * <p>资源包实例过期日期。使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>资源包实例ID。对应每个资源包，系统会分配相应的资源。续费或者升级资源包时，需要带上这个资源ID。</p>
   */
  ProductInstanceId?: string
  /**
   * <p>系统最近一次扣除资源包的日期。使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  LastConsumeDate?: string
  /**
   * <p>资源包绑定 License 状态，取值有：</p><li>0：未绑定。</li><li>1：已绑定。</li>
   */
  BindStatus?: number
  /**
   * <p>预付费资源包实例中包含的资源包列表。</p>
   * @deprecated
   */
  ProductInstanceResourceSet?: Array<ProductInstanceRecource>
  /**
   * <p>预付费资源包实例中包含的资源包列表。</p>
   */
  ResourceSet?: Array<ProductInstanceResource>
  /**
   * <p>资源包实例的状态，取值有：</p><li>Effective：生效，可用于计费抵扣。</li><li>Isolated：隔离，不可用于计费抵扣。</li>
   */
  ProductInstanceStatus?: string
  /**
   * <p>资源包实例的可退还状态，取值有：</p><li>FullRefund：可全额退款。</li><li>Denied：不可退款。</li>
   */
  RefundStatus?: string
  /**
   * <p>自动续费状态，取值有：</p><li>Never：不自动续费。</li><li>Expire：到期自动续费。</li><li>ExpireOrUseOut：到期或用完自动续费。</li><li>NotSupport：不支持。</li>
   */
  RenewStatus?: string
}

/**
 * 画质修复控制参数
 */
export interface RepairInfo {
  /**
   * 画质修复控制开关，可选值：
<li>ON：开启画质修复；</li>
<li>OFF：关闭画质修复。</li>
   */
  Switch: string
  /**
   * 画质修复类型，仅当画质修复控制开关为 ON 时有效，可选值：
<li>weak：轻画质修复；</li>
<li>normal：正常画质修复；</li>
<li>strong：强画质修复。</li>
默认值：weak。
   */
  Type?: string
}

/**
 * CDN 日志信息
 */
export interface CdnLogInfo {
  /**
   * <p>日志所属日期， 格式为：yyyy-MM-dd ，如2018-03-01。</p>
   */
  Date?: string
  /**
   * <p>日志名称，格式为：日期小时-域名<br>如 example.com。</p>
   */
  Name?: string
  /**
   * <p>日志下载链接，24小时内下载有效。</p>
   */
  Url?: string
  /**
   * <p>日志起始时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  StartTime?: string
  /**
   * <p>日志结束时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  EndTime?: string
}

/**
 * 降码率任务转码结果类型
 */
export interface ReduceMediaBitrateTranscodeResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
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
   */
  Output?: MediaTranscodeItem
  /**
   * 转码进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 转码任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 转码任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 简单加密加解密密钥对。
 */
export interface SimpleAesEdkPair {
  /**
   * 加密后的数据密钥。
   */
  Edk?: string
  /**
   * 数据密钥。返回的数据密钥 DK 为 Base64 编码字符串。
   */
  Dk?: string
}

/**
 * 字幕信息。
 */
export interface MediaSubtitleInfo {
  /**
   * 字幕信息列表。
   */
  SubtitleSet: Array<MediaSubtitleItem>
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
 * DeleteLLMComprehendTemplate返回参数结构体
 */
export interface DeleteLLMComprehendTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 小程序音视频审核信息单元
 */
export interface MediaMiniProgramReviewInfoItem {
  /**
   * 模板id。小程序视频发布的视频所对应的转码模板ID，为0代表原始视频。
   */
  Definition?: number
  /**
   * 视频元信息。
   */
  MetaData?: MediaMetaData
  /**
   * 小程序音视频审核视频播放地址。
   */
  Url?: string
  /**
   * 小程序视频发布状态：
<li>Pass：成功。</li>
<li>Rejected：未通过。</li>
   */
  ReviewResult?: string
  /**
   * 小程序音视频审核元素。
   */
  ReviewSummary?: Array<MediaMiniProgramReviewElem>
}

/**
 * 视频处理任务统计数据。
 */
export interface TaskStatData {
  /**
   * 任务类型。
<li> Transcoding: 普通转码</li>
<li> Transcoding-TESHD: 极速高清转码</li>
<li> Editing: 视频编辑</li>
<li> Editing-TESHD: 极速高清视频编辑</li>
<li> AdaptiveBitrateStreaming: 自适应码流</li>
<li> ContentAudit: 内容审核</li>
<li> ContentRecognition: 内容识别</li>
<li> RemoveWatermark: 去水印</li>
<li> ExtractTraceWatermark: 提取水印</li>
<li> AddTraceWatermark: 添加水印</li>
<li> RebuildMedia: 音画质重生</li>
<li> QualityInspect: 音画质检测</li>
<li>Transcode: 转码，包含普通转码、极速高清和视频编辑（不推荐使用）</li>
<li>VoiceTranslation: 语音翻译</li>
<li>JITTranscoding: 即时转码</li>
<li>VideoSnapshot: 视频截图</li>
<li>JITEncryption: 即时加密</li>
   */
  TaskType?: string
  /**
   * 任务数统计数据概览，用量单位为秒。
   */
  Summary?: Array<TaskStatDataItem>
  /**
   * 不同规格任务统计数据详情。
转码规格：
<li>Remuxing: 转封装</li>
<li>Audio: 音频转码</li>
<li>Standard.H264.SD: H.264编码方式标清转码</li>
<li>Standard.H264.HD: H.264编码方式高清转码</li>
<li>Standard.H264.FHD: H.264编码方式全高清转码</li>
<li>Standard.H264.2K: H.264编码方式2K转码</li>
<li>Standard.H264.4K: H.264编码方式4K转码</li>
<li>Standard.H265.SD: H.265编码方式标清转码</li>
<li>Standard.H265.HD: H.265编码方式高清转码</li>
<li>Standard.H265.FHD: H.265编码方式全高清转码</li>
<li>Standard.H265.2K: H.265编码方式2K转码</li>
<li>Standard.H265.4K: H.265编码方式4K转码</li>
<li>TESHD-10.H264.SD: H.264编码方式标清极速高清转码</li>
<li>TESHD-10.H264.HD: H.264编码方式高清极速高清转码</li>
<li>TESHD-10.H264.FHD: H.264编码方式全高清极速高清转码</li>
<li>TESHD-10.H264.2K: H.264编码方式2K极速高清转码</li>
<li>TESHD-10.H264.4K: H.264编码方式4K极速高清转码</li>
<li>TESHD-10.H265.SD: H.265编码方式标清极速高清转码</li>
<li>TESHD-10.H265.HD: H.265编码方式高清极速高清转码</li>
<li>TESHD-10.H265.FHD: H.265编码方式全高清极速高清转码</li>
<li>TESHD-10.H265.2K: H.265编码方式2K极速高清转码</li>
<li>TESHD-10.H265.4K: H.265编码方式4K极速高清转码</li>
<li>Edit.Audio: 音频编辑</li>
<li>Edit.H264.SD: H.264编码方式标清视频编辑</li>
<li>Edit.H264.HD: H.264编码方式高清视频编辑</li>
<li>Edit.H264.FHD: H.264编码方式全高清视频编辑</li>
<li>Edit.H264.2K: H.264编码方式2K视频编辑</li>
<li>Edit.H264.4K: H.264编码方式4K视频编辑</li>
<li>Edit.H265.SD: H.265编码方式标清视频编辑</li>
<li>Edit.H265.HD: H.265编码方式高清视频编辑</li>
<li>Edit.H265.FHD: H.265编码方式全高清视频编辑</li>
<li>Edit.H265.2K: H.265编码方式2K视频编辑</li>
<li>Edit.H265.4K: H.265编码方式4K视频编辑</li>
<li>Edit.TESHD-10.H264.SD: H.264编码方式标清极速高清视频编辑</li>
<li>Edit.TESHD-10.H264.HD: H.264编码方式高清极速高清视频编辑</li>
<li>Edit.TESHD-10.H264.FHD: H.264编码方式全高清极速高清视频编辑</li>
<li>Edit.TESHD-10.H264.2K: H.264编码方式2K极速高清视频编辑</li>
<li>Edit.TESHD-10.H264.4K: H.264编码方式4K极速高清视频编辑</li>
<li>Edit.TESHD-10.H265.SD: H.265编码方式标清极速高清视频编辑</li>
<li>Edit.TESHD-10.H265.HD: H.265编码方式高清极速高清视频编辑</li>
<li>Edit.TESHD-10.H265.FHD: H.265编码方式全高清极速高清视频编辑</li>
<li>Edit.TESHD-10.H265.2K: H.265编码方式2K极速高清视频编辑</li>
<li>Edit.TESHD-10.H265.4K: H.265编码方式4K极速高清视频编辑</li>
去水印、音画质重生规格：
<li>480P: 短边 ≤ 480px</li>
<li>720P: 短边 ≤ 720px</li>
<li>1080P: 短边 ≤ 1080px</li>
<li>2K: 短边 ≤ 1440px</li>
<li>4K: 短边 ≤ 2160px</li>
<li>8K: 短边 ≤ 4320px</li>
<li>Audio: 音频</li>
即时转码规格：
<li>JITTranscoding.H264.SD: H.264编码方式标清即时转码</li>
<li>JITTranscoding.H264.HD: H.264编码方式高清即时转码</li>
<li>JITTranscoding.H264.FHD: H.264编码方式全高清即时转码</li>
<li>JITTranscoding.H264.2K: H.264编码方式2K即时转码</li>
<li>JITTranscoding.Audio: 音频即时转码</li>
<li>JITTranscoding.Copy: 转封装即时转码</li>
视频截图规格：
<li>SnapshotByTimeOffset: 时间点截图</li>
<li>SampleSnapshot: 采样截图</li>
<li>ImageSprite: 雪碧图</li>
   */
  Details?: Array<SpecificationDataItem>
}

/**
 * 音色克隆任务输出。
 */
export interface CloneVoiceAsyncOutput {
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>试听音频</p>
   */
  DemoAudio?: string
  /**
   * <p>扩展信息</p>
   */
  ExtInfo?: string
}

/**
 * CreateVodDomain请求参数结构体
 */
export interface CreateVodDomainRequest {
  /**
   * 需要接入点播的加速域名。注意：不支持填写泛域名。
   */
  Domain: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 需要开启 CDN 加速的区域：
<li>Chinese Mainland：中国境内（不包含港澳台）。</li>
<li>Outside Chinese Mainland: 中国境外。</li>
<li>Global: 全球范围。</li>
如果没有设置 AccelerateArea， 点播会根据用户在腾讯云设置的地域信息自动开通中国境内或者中国境外的 CDN 加速。开启中国境内加速的域名，需要先[备案域名](/document/product/243/18905)。
   */
  AccelerateArea?: string
  /**
   * 域名类型，取值有： <li>VOD：使用 VOD 产品分发的域名；</li> <li>EdgeOne：使用 EdgeOne 产品分发的域名。</li>不填默认取值为 VOD 。
   */
  Type?: string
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
 * DeleteRoundPlay请求参数结构体
 */
export interface DeleteRoundPlayRequest {
  /**
   * 轮播播单唯一标识。
   */
  RoundPlayId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * ModifyMediaInfo请求参数结构体
 */
export interface ModifyMediaInfoRequest {
  /**
   * <p>媒体文件唯一标识。</p>
   */
  FileId: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>媒体文件名称，最长 64 个字符。</p>
   */
  Name?: string
  /**
   * <p>媒体文件描述，最长 128 个字符。</p>
   */
  Description?: string
  /**
   * <p>媒体文件分类 ID。</p>
   */
  ClassId?: number
  /**
   * <p>媒体文件过期时间，采用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。填“9999-12-31T23:59:59Z”表示永不过期。过期后该媒体文件及其相关资源（转码结果、雪碧图等）将被永久删除。</p>
   */
  ExpireTime?: string
  /**
   * <p>视频封面图片文件（如 jpeg, png 等）进行 <a href="https://tools.ietf.org/html/rfc4648">Base64</a> 编码后的字符串，仅支持 gif、jpeg、png 三种图片格式。</p>
   */
  CoverData?: string
  /**
   * <p>新增的一组视频打点信息，如果某个偏移时间已存在打点，则会进行覆盖操作，单个媒体文件最多 100 个打点信息。同一个请求里，AddKeyFrameDescs 的时间偏移参数必须与 DeleteKeyFrameDescs 都不同。</p>
   */
  AddKeyFrameDescs?: Array<MediaKeyFrameDescItem>
  /**
   * <p>要删除的一组视频打点信息的时间偏移，单位：秒。同一个请求里，AddKeyFrameDescs 的时间偏移参数必须与 DeleteKeyFrameDescs 都不同。</p>
   */
  DeleteKeyFrameDescs?: Array<number>
  /**
   * <p>取值 1 表示清空视频打点信息，其他值无意义。<br>同一个请求里，ClearKeyFrameDescs 与 AddKeyFrameDescs 不能同时出现。</p>
   */
  ClearKeyFrameDescs?: number
  /**
   * <p>新增的一组标签，单个媒体文件最多 16 个标签，单个标签最多 32 个字符。同一个请求里，AddTags 参数必须与 DeleteTags 都不同。</p>
   */
  AddTags?: Array<string>
  /**
   * <p>要删除的一组标签。同一个请求里，AddTags 参数必须与 DeleteTags 都不同。</p>
   */
  DeleteTags?: Array<string>
  /**
   * <p>取值 1 表示清空媒体文件所有标签，其他值无意义。<br>同一个请求里，ClearTags 与 AddTags 不能同时出现。</p>
   */
  ClearTags?: number
  /**
   * <p>新增一组字幕。单个媒体文件最多 16 个字幕。同一个请求中，AddSubtitles 中指定的字幕 Id 必须与 DeleteSubtitleIds 都不相同。</p>
   */
  AddSubtitles?: Array<MediaSubtitleInput>
  /**
   * <p>待删除字幕的唯一标识。同一个请求中，AddSubtitles 中指定的字幕 Id 必须与 DeleteSubtitleIds 都不相同。</p>
   */
  DeleteSubtitleIds?: Array<string>
  /**
   * <p>取值 1 表示清空媒体文件所有的字幕信息，其他值无意义。<br>同一个请求里，ClearSubtitles 与 AddSubtitles不能同时出现。</p>
   */
  ClearSubtitles?: number
  /**
   * <p>待出库的知识库ID。</p>
   */
  DeleteKnowledgeBases?: Array<string>
  /**
   * <p>取值 1 表示从所有知识库中移除此媒体文件，其他值无意义。</p><p><br>同一个请求里，ClearKnowledgeBases 与 DeleteKnowledgeBases 不能同时出现。<p></p></p>
   */
  ClearKnowledgeBases?: number
}

/**
 * 画面超分控制参数
 */
export interface SuperResolutionInfo {
  /**
   * 画面超分控制开关，可选值：
<li>ON：开启画面超分；</li>
<li>OFF：关闭画面超分。</li>
   */
  Switch: string
  /**
   * 画面超分类型，仅当画面超分控制开关为 ON 时有效，可选值：
<li>lq：针对低清晰度有较多噪声视频的超分；</li>
<li>hq：针对高清晰度视频超分。</li>
默认值：lq。
   */
  Type?: string
  /**
   * 超分倍数，可选值：2。
默认值：2。
   */
  Size?: number
}

/**
 * 点播文件雪碧图信息
 */
export interface MediaImageSpriteInfo {
  /**
   * 特定规格的雪碧图信息集合，每个元素代表一套相同规格的雪碧图。
   */
  ImageSpriteSet: Array<MediaImageSpriteItem>
}

/**
 * EnhanceMediaQuality请求参数结构体
 */
export interface EnhanceMediaQualityRequest {
  /**
   * 音画质重生模板 ID。
针对典型的使用场景，云点播提供了多个[预置模板](https://cloud.tencent.com/document/product/266/102586#50604b3f-0286-4a10-a3f7-18218116aff7)。
   */
  Definition: number
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。
   */
  FileId?: string
  /**
   * 媒体的存储路径。
只有[FileID + Path 模式](https://cloud.tencent.com/document/product/266/126825)的子应用可以通过MediaStoragePath发起任务。
FileId和MediaStoragePath必须提供其中一个。
   */
  MediaStoragePath?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质重生后的媒体文件配置。
   */
  OutputConfig?: EnhanceMediaQualityOutputConfig
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
}

/**
 * DNA查重估计任务信息。
 */
export interface DNATask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>WAITING： 等待中</li><li>PROCESSING： 处理中</li><li>FINISH： 已完成</li></ul>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><p>40000：输入参数不合法，请检查输入参数；<br>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；<br>70000：内部服务错误，建议重试。</p>
   */
  ErrCode?: number
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>被检测的媒资 FileId。</p>
   */
  FileId?: string
  /**
   * <p>查重命中列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Output?: Array<DNATaskOutput>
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
   * 提取数字水印的文件输入信息。
   */
  InputInfo?: ExtractBlindWatermarkInputInfo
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
   * 溯源水印提取出的播放者的 ID，以十六进制表示，共6位。
   */
  ResultUV?: string
  /**
   * 提取数字水印配置。
   */
  ExtractBlindWatermarkConfig?: ExtractBlindWatermarkTaskConfig
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
}

/**
 * UpdateAigcApiToken请求参数结构体
 */
export interface UpdateAigcApiTokenRequest {
  /**
   * <p>要更新Api Key</p>
   */
  ApiToken: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>Merge（默认，对 ExtInfo JSON 按顶层 key 合并）、Overwrite（直接覆盖）</p>
   */
  ActionType?: string
  /**
   * <p>ip白名单和模型白名单在ExtInfo上，用json保存，分别字段是</p><p>（1）ip白名单<br>&quot;ip&quot;: {&quot;127.0.0.1&quot;:true}<br>不开启&quot;ip&quot;: {}<br>多组  {&quot;&#39;11.12.112.90&quot;:true,&quot;15.12.112.90&quot;:true}</p><p>（2）模型白名单<br>&quot;model&quot;: {&quot;deepseek-v4-pro&quot;:true}<br>不开启&quot;model&quot;: {}</p><p>（3）名称<br>&quot;name&quot;: &quot;test&quot;</p>
   */
  ExtInfo?: string
}

/**
 * 音色设计任务。
 */
export interface DesignVoiceAsyncTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>音色设计任务输入信息。</p>
   */
  Input?: DesignVoiceAsyncInput
  /**
   * <p>音色设计任务输出信息。</p>
   */
  Output?: DesignVoiceAsyncOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>拉取上传进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
}

/**
 * DescribeImageProcessingTemplates请求参数结构体
 */
export interface DescribeImageProcessingTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片处理模板标识列表。长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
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
 * ProcessMedia返回参数结构体
 */
export interface ProcessMediaResponse {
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
 * CreateWordSamples返回参数结构体
 */
export interface CreateWordSamplesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface DeleteAdaptiveDynamicStreamingTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 高级自定义主体信息
 */
export interface AigcAdvancedCustomElementInfo {
  /**
   * <p>主体 ID。</p>
   */
  Id?: string
  /**
   * <p>主体名字。</p>
   */
  Name?: string
  /**
   * <p>主体音色 ID。</p>
   */
  VoiceId?: string
  /**
   * <p>主体描述。</p>
   */
  Description?: string
  /**
   * <p>主体创建时间。格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  CreateTime?: string
}

/**
 * DescribeKnowledgeBases请求参数结构体
 */
export interface DescribeKnowledgeBasesRequest {
  /**
   * <p>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId: number
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：100，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>按知识库名称精确匹配筛选，不填则返回所有知识库。</p>
   */
  Name?: string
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
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
  /**
   * 截帧间隔，单位为秒，当不填时，默认截帧间隔为 1 秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
}

/**
 * DeleteVodDomain请求参数结构体
 */
export interface DeleteVodDomainRequest {
  /**
   * 要删除的点播加速域名。
   */
  Domain: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 视频画面模糊检测的控制参数。
 */
export interface BlurConfigureInfo {
  /**
   * 视频画面模糊检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * MPS智能字幕模板输入
 */
export interface MPSSmartSubtitleTemplateForUpdate {
  /**
   * <p>智能字幕模板唯一标识</p>
   */
  Definition: number
  /**
   * <p>智能字幕模板名称<br>长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>智能字幕模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment: string
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType: number
  /**
   * <p>智能字幕视频源语言<br>OCR识别仅支持以下语言：<br><code>zh_en</code>：中英<br><code>multi</code>：其他<br>ASR识别和纯字幕翻译当前支持以下语言：<br><code>auto</code>：自动识别<br><code>zh</code>：简体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>vi</code>：越南语<br><code>ms</code>：马来语<br><code>id</code>：印度尼西亚语<br><code>fil</code>：菲律宾语<br><code>th</code>：泰语<br><code>pt</code>：葡萄牙语<br><code>tr</code>：土耳其语<br><code>ar</code>：阿拉伯语<br><code>es</code>：西班牙语<br><code>hi</code>：印地语<br><code>fr</code>：法语<br><code>de</code>：德语<br><code>it</code>：意大利语<br><code>zh_dialect</code>：中文方言<br><code>zh_en</code>：中英<br><code>yue</code>：粤语<br><code>ru</code>：俄语<br><code>prime_zh</code>：中英方言<br><code>af-ZA</code>：南非荷兰语（南非）<br><code>sq-AL</code>：阿尔巴尼亚语（阿尔巴尼亚）<br><code>am-ET</code>：阿姆哈拉语（埃塞俄比亚）<br><code>ar-DZ</code>：阿拉伯语（阿尔及利亚）<br><code>ar-BH</code>：阿拉伯语（巴林）<br><code>ar-EG</code>：阿拉伯语（埃及）<br><code>ar-IQ</code>：阿拉伯语（伊拉克）<br><code>ar-IL</code>：阿拉伯语（以色列）<br><code>ar-JO</code>：阿拉伯语（约旦）<br><code>ar-KW</code>：阿拉伯语（科威特）<br><code>ar-LB</code>：阿拉伯语（黎巴嫩）<br><code>ar-MR</code>：阿拉伯语（毛里塔尼亚）<br><code>ar-MA</code>：阿拉伯语（摩洛哥）<br><code>ar-OM</code>：阿拉伯语（阿曼）<br><code>ar-QA</code>：阿拉伯语（卡塔尔）<br><code>ar-SA</code>：阿拉伯语（沙特阿拉伯）<br><code>ar-PS</code>：阿拉伯语（巴勒斯坦国）<br><code>ar-SY</code>：阿拉伯语（叙利亚）<br><code>ar-TN</code>：阿拉伯语（突尼斯）<br><code>ar-AE</code>：阿拉伯语（阿拉伯联合酋长国）<br><code>ar-YE</code>：阿拉伯语（也门）<br><code>hy-AM</code>：亚美尼亚语（亚美尼亚）<br><code>az-AZ</code>：阿塞拜疆语（阿塞拜疆）<br><code>eu-ES</code>：巴斯克语（西班牙）<br><code>bn-BD</code>：孟加拉语（孟加拉）<br><code>bn-IN</code>：孟加拉语（印度）<br><code>bs-BA</code>：波斯尼亚语（波斯尼亚和黑塞哥维那）<br><code>bg-BG</code>：保加利亚语（保加利亚）<br><code>my-MM</code>：缅甸语（缅甸）<br><code>ca-ES</code>：加泰罗尼亚语（西班牙）<br><code>hr-HR</code>：克罗地亚语（克罗地亚）<br><code>cs-CZ</code>：捷克语（捷克共和国）<br><code>da-DK</code>：丹麦语（丹麦）<br><code>nl-BE</code>：荷兰语（比利时）<br><code>nl-NL</code>：荷兰语（荷兰）<br><code>en-AU</code>：英语（澳大利亚）<br><code>en-CA</code>：英语（加拿大）<br><code>en-GH</code>：英语（加纳）<br><code>en-HK</code>：英语（中国香港）<br><code>en-IN</code>：英语（印度）<br><code>en-IE</code>：英语（爱尔兰）<br><code>en-KE</code>：英语（肯尼亚）<br><code>en-NZ</code>：英语（新西兰）<br><code>en-NG</code>：英语（尼日利亚）<br><code>en-PK</code>：英语（巴基斯坦）<br><code>en-PH</code>：英语（菲律宾）<br><code>en-SG</code>：英语（新加坡）<br><code>en-ZA</code>：英语（南非）<br><code>en-TZ</code>：英语（坦桑尼亚）<br><code>en-GB</code>：英语（英国）<br><code>en-US</code>：英语（美国）<br><code>et-EE</code>：爱沙尼亚语（爱沙尼亚）<br><code>fil-PH</code>：菲律宾语（菲律宾）<br><code>fi-FI</code>：芬兰语（芬兰）<br><code>fr-BE</code>：法语（比利时）<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fr-CH</code>：法语（瑞士）<br><code>gl-ES</code>：加利西亚语（西班牙）<br><code>ka-GE</code>：格鲁吉亚语（格鲁吉亚）<br><code>el-GR</code>：希腊语（希腊）<br><code>gu-IN</code>：古吉拉特语（印度）<br><code>iw-IL</code>：希伯来语（以色列）<br><code>hi-IN</code>：印地语（印度）<br><code>hu-HU</code>：匈牙利语（匈牙利）<br><code>is-IS</code>：冰岛语（冰岛）<br><code>id-ID</code>：印度尼西亚语（印度尼西亚）<br><code>it-IT</code>：意大利语（意大利）<br><code>it-CH</code>：意大利语（瑞士）<br><code>ja-JP</code>：日语（日本）<br><code>jv-ID</code>：爪哇语（印度尼西亚）<br><code>kn-IN</code>：卡纳达语（印度）<br><code>kk-KZ</code>：哈萨克语（哈萨克斯坦）<br><code>km-KH</code>：高棉语（柬埔寨）<br><code>rw-RW</code>：卢旺达语（卢旺达）<br><code>ko-KR</code>：韩语（韩国）<br><code>lo-LA</code>：老挝语（老挝）<br><code>lv-LV</code>：拉脱维亚语（拉脱维亚）<br><code>lt-LT</code>：立陶宛语（立陶宛）<br><code>mk-MK</code>：马其顿语（北马其顿）<br><code>ms-MY</code>：马来语（马来西亚）<br><code>ml-IN</code>：马拉雅拉姆语（印度）<br><code>mr-IN</code>：马拉地语（印度）<br><code>mn-MN</code>：蒙古语（蒙古）<br><code>ne-NP</code>：尼泊尔语（尼泊尔）<br><code>no-NO</code>：博克马尔挪威语（挪威）<br><code>fa-IR</code>：波斯语（伊朗）<br><code>pl-PL</code>：波兰语（波兰）<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>ro-RO</code>：罗马尼亚语（罗马尼亚）<br><code>ru-RU</code>：俄语（俄罗斯）<br><code>sr-RS</code>：塞尔维亚语（塞尔维亚）<br><code>si-LK</code>：僧伽罗语（斯里兰卡）<br><code>sk-SK</code>：斯洛伐克语（斯洛伐克）<br><code>sl-SI</code>：斯洛文尼亚语（斯洛文尼亚）<br><code>st-ZA</code>：南索托语（南非）<br><code>es-AR</code>：西班牙语（阿根廷）<br><code>es-BO</code>：西班牙语（玻利维亚）<br><code>es-CL</code>：西班牙语（智利）<br><code>es-CO</code>：西班牙语（哥伦比亚）<br><code>es-CR</code>：西班牙语（哥斯达黎加）<br><code>es-DO</code>：西班牙语（多米尼加共和国）<br><code>es-EC</code>：西班牙语（厄瓜多尔）<br><code>es-SV</code>：西班牙语（萨尔瓦多）<br><code>es-GT</code>：西班牙语（危地马拉）<br><code>es-HN</code>：西班牙语（洪都拉斯）<br><code>es-MX</code>：西班牙语（墨西哥）<br><code>es-NI</code>：西班牙语（尼加拉瓜）<br><code>es-PA</code>：西班牙语（巴拿马）<br><code>es-PY</code>：西班牙语（巴拉圭）<br><code>es-PE</code>：西班牙语（秘鲁）<br><code>es-PR</code>：西班牙语（波多黎各）<br><code>es-ES</code>：西班牙语（西班牙）<br><code>es-US</code>：西班牙语（美国）<br><code>es-UY</code>：西班牙语（乌拉圭）<br><code>es-VE</code>：西班牙语（委内瑞拉）<br><code>su-ID</code>：巽他语（印度尼西亚）<br><code>sw-KE</code>：斯瓦希里语（肯尼亚）<br><code>sw-TZ</code>：斯瓦希里语（坦桑尼亚）<br><code>sv-SE</code>：瑞典语（瑞典）<br><code>ta-IN</code>：泰米尔语（印度）<br><code>ta-MY</code>：泰米尔语（马来西亚）<br><code>ta-SG</code>：泰米尔语（新加坡）<br><code>ta-LK</code>：泰米尔语（斯里兰卡）<br><code>te-IN</code>：泰卢固语（印度）<br><code>th-TH</code>：泰语（泰国）<br><code>ts-ZA</code>：聪加语（南非）<br><code>tr-TR</code>：土耳其语（土耳其）<br><code>uk-UA</code>：乌克兰语（乌克兰）<br><code>ur-IN</code>：乌尔都语（印度）<br><code>ur-PK</code>：乌尔都语（巴基斯坦）<br><code>uz-UZ</code>：乌兹别克语（乌兹别克斯坦）<br><code>ve-ZA</code>：文达语（南非）<br><code>vi-VN</code>：越南语（越南）<br><code>xh-ZA</code>：科萨语（南非）<br><code>zu-ZA</code>：祖鲁语（南非）</p>
   */
  VideoSrcLanguage?: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
   */
  TranslateSwitch?: string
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
  SelectingSubtitleAreasConfig?: MPSSelectingSubtitleAreasConfig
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
 * UpdateVoice返回参数结构体
 */
export interface UpdateVoiceResponse {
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
 * 语音鉴别涉及令人不适宜的信息的任务控制参数。
 */
export interface PoliticalAsrReviewTemplateInfoForUpdate {
  /**
   * 语音鉴别涉及令人不适宜的信息的任务开关，可选值：
<li>ON：开启语音鉴别涉及令人不适宜的信息的任务；</li>
<li>OFF：关闭语音鉴别涉及令人不适宜的信息的任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当音视频审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当音视频审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 微信小程序发布任务类型
 */
export interface WechatMiniProgramPublishTaskInput {
  /**
   * 发布视频所对应的转码模板 ID，为 0 代表原始视频。
   */
  SourceDefinition: number
}

/**
 * SetCLSPushTarget请求参数结构体
 */
export interface SetCLSPushTargetRequest {
  /**
   * 域名。
   */
  Domain: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 要设置的中国大陆地区的日志推送目标。
   */
  ChineseMainlandCLSTargetInfo?: AreaCLSTargetInfo
  /**
   * 要设置的中国大陆以外地区的日志推送目标。
   */
  OutsideChineseMainlandCLSTargetInfo?: AreaCLSTargetInfo
}

/**
 * 大模型解析模板详情。
 */
export interface LLMComprehendTemplateItem {
  /**
   * <p>图片异步处理模板唯一标识。</p>
   */
  Definition?: number
  /**
   * <p>图片异步处理模板名称。</p>
   */
  Name?: string
  /**
   * <p>图片异步处理模板描述信息。</p>
   */
  Comment?: string
  /**
   * <p>模板类型</p><p>枚举值：</p><ul><li>Preset： 系统预置模板</li><li>Custom： 用户自定义模板</li></ul>
   */
  Type?: string
  /**
   * <p>解析级别，可选值为：</p><ul><li>Audio: 音频级解析</li><li>Video: 视频级解析</li></ul>
   */
  Level?: string
  /**
   * <p>分段摘要解析配置</p>
   */
  Summary?: LLMComprehendSummary
  /**
   * <p>文本转录解析配置</p>
   */
  Asr?: LLMComprehendAsr
  /**
   * <p>人脸识别解析配置</p>
   */
  FaceRecognition?: LLMComprehendFaceRecognition
  /**
   * <p>DNA解析配置</p>
   */
  DNA?: LLMComprehendDNA
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * AI 样本管理，人脸数据操作。
 */
export interface AiSampleFaceOperation {
  /**
   * <p>操作类型，可选值：add（添加）、delete（删除）、reset（重置）。重置操作将清空该人物已有人脸数据，并添加 FaceContents 指定人脸数据。</p>
   */
  Type: string
  /**
   * <p>人脸 ID 集合，当 Type为delete 时，该字段必填。</p>
   */
  FaceIds?: Array<string>
  /**
   * <p>人脸图片 <a href="https://tools.ietf.org/html/rfc4648">Base64</a> 编码后的字符串集合，仅支持 jpeg、png 图片格式。</p><li>当 Type为add 或 reset 时，该字段必填；</li><li>数组长度限制：5 张图片。</li>注意：图片必须是单人像正面人脸较清晰的照片，像素不低于 200*200。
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
<li>当字符串以 % 结尾时，含义同 H%。</li>
默认值为 0px。
   */
  Height?: string
  /**
   * 水印周期配置，用于配置水印周期性地显示与隐藏。
主要使用场景是：为了视频防遮标，在视频多个地方设置水印，这些水印按固定顺序周期性地显示与隐藏。
例如，设置 A、B、C、D 4 个水印分别位于视频的左上角、右上角、右下角、左下角处，视频开始时，{ A 显示 5 秒 -> B 显示 5 秒 -> C 显示 5 秒 -> D 显示 5 秒 } -> A 显示 5 秒 -> B 显示 5 秒 -> ...，任何时刻只显示一处水印。
花括号 {} 表示由 A、B、C、D 4 个水印组成的大周期，可以看出每个大周期持续 20 秒。
可以看出，A、B、C、D 都是周期性地显示 5 秒、隐藏 15 秒，且四者有固定的显示顺序。
此配置项即用来描述单个水印的周期配置。
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  CycleConfig?: WatermarkCycleConfigForUpdate
}

/**
 * 音视频审核 Ocr 文字鉴别涉及令人不安全的信息的任务结果类型
 */
export interface AiReviewTaskTerrorismOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Ocr 文字涉及令人不安全的信息的任务输入。
   */
  Input?: AiReviewTerrorismOcrTaskInput
  /**
   * 音视频审核 Ocr 文字涉及令人不安全的信息的任务输出。
   */
  Output?: AiReviewTerrorismOcrTaskOutput
  /**
   * 音视频审核 Ocr 文字涉及令人不安全的信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * DescribeProcessImageAsyncTemplates请求参数结构体
 */
export interface DescribeProcessImageAsyncTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片异步处理模板唯一标识过滤条件，数组长度最大值：100。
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
}

/**
 * AIGC 生图任务的输出媒体文件配置。
 */
export interface AigcImageOutputConfig {
  /**
   * <p>存储模式</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>生成图片的分辨率。各模型可选值：</p><ul><li>OG：1K、2K、4K，默认1K；</li><li>GG 2.5：1K、2K、4K，默认1K；</li><li>GG 3.0：1K、2K、4K，默认1K；</li><li>GG 3.1：720P、1K、2K、4K，默认1K；</li><li>Kling 2.1：1k、2k，默认1k；</li><li>Kling 3.0：1k、2k，默认1k；</li><li>Kling 3.0-Omni：1k、2k、4k，默认1k；</li><li>Kling O1：1k、2k、4k，默认1k；</li><li>SI 4.0：1K、2K、4K，默认1K；</li><li>SI 4.5：2K、4K，默认2K；</li><li>SI 5.0-lite：2K、3K，默认2K；</li><li>Vidu q2：1080p、2K、4K，默认1080p；</li><li>Hunyuan 3.0：暂不支持本字段，可通过<code>ExtInfo</code>字段设置分辨率；</li><li>Qwen 0925：暂不支持本字段，可通过<code>ExtInfo</code>字段设置分辨率；</li></ul>
   */
  Resolution?: string
  /**
   * <p>指定所生成图片的宽高比。</p><ul><li>OG：1:1, 3:2, 2:3, 3:4, 4:3, 16:9, 9:16, 21:9, 9:21；</li><li>GG 2.5：1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9；</li><li>GG 3.0：1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9；</li><li>GG 3.1：1:1, 1:4, 1:8, 2:3, 3:2, 3:4, 4:1, 4:3, 4:5, 5:4, 8:1, 9:16, 16:9, 21:9；</li><li>Kling 2.1：16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9；</li><li>Kling 3.0：16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9；</li><li>Kling 3.0-Omni：16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, auto；</li><li>Kling O1：16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, auto；</li><li>Vidu q2：16:9、9:16、1:1、3:4、4:3、21:9、2:3、3:2；</li><li>SI 4.0：<strong>不支持</strong>此参数，可通过prompt指定16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9；</li><li>SI 4.5：<strong>不支持</strong>此参数，可通过prompt指定16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9；</li><li>SI 5.0-lite：<strong>不支持</strong>此参数，可通过prompt指定16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9；</li><li>Hunyuan 3.0：不支持；</li><li>Qwen 2.0：不支持；</li><li>Qwen 0925：不支持；</li></ul>
   */
  AspectRatio?: string
  /**
   * <p>是否允许人物或人脸生成。取值有： <li>AllowAdult：允许生成成人；</li> <li>Disallowed：禁止在图片中包含人物或人脸；</li></p>
   */
  PersonGeneration?: string
  /**
   * <p>是否开启输入内容的合规性检查。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  InputComplianceCheck?: string
  /**
   * <p>是否开启输出内容的合规性检查。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  OutputComplianceCheck?: string
  /**
   * <p>生成图片张数。各模型可选值：</p><ul><li>Kling：可选值 1-9；</li><li>OG：可选值1-8；</li></ul><p><strong>其他模型不生效。</strong></p>
   */
  OutputImageCount?: number
  /**
   * <p>指定模型输出图片文件格式，若不指定则跟随模型默认值。可选值：</p><ul><li>jpeg</li><li>png</li></ul>
   */
  OutputFormat?: string
  /**
   * <p>是否开启图标水印，默认为Disabled。取值有：</p><ul><li>Enabled：开启；</li><li>Disabled：关闭；</li></ul>
   */
  LogoAdd?: string
}

/**
 * ProcessImageAsync请求参数结构体
 */
export interface ProcessImageAsyncRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要进行图片处理的FileId。不能与Url同时输入。</p>
   */
  FileId?: string
  /**
   * <p>需要进行图片处理的Url。不能与FileId同时输入。</p>
   */
  Url?: string
  /**
   * <p>需要进行图片处理的Base64，要求图片文件小于4MB。使用 Base64 时，请不要添加任何前缀如 <code>data:image/png;base64,</code>，只需提供 Base64 编码字符串本身。</p>
   */
  Base64?: string
  /**
   * <p>图片处理参数。</p>
   */
  ImageTaskInput?: ProcessImageAsyncTaskInput
  /**
   * <p>图片处理任务的输出媒体文件配置。</p>
   */
  OutputConfig?: ProcessImageAsyncOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * VideoFaceSwap请求参数结构体
 */
export interface VideoFaceSwapRequest {
  /**
   * <p>需编辑的输入视频 URL。</p>
   */
  Url: string
  /**
   * <p>需编辑的角色。</p>
   */
  Persons: Array<FaceSwapPerson>
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>编辑任务的输出媒体文件配置。</p>
   */
  OutputConfig?: VideoFaceSwapOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiRecognitionTaskOcrWordsResultOutput
  /**
   * 文本关键词识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 文本关键词识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 文本关键词识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 语音鉴别涉及令人反感的信息的任务控制参数
 */
export interface PornAsrReviewTemplateInfo {
  /**
   * 语音鉴别涉及令人反感的信息的任务开关，可选值：
<li>ON：开启语音鉴别涉及令人反感的信息的任务；</li>
<li>OFF：关闭语音鉴别涉及令人反感的信息的任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 爆款复刻内容/风格参数。
 */
export interface CloneViralContent {
  /**
   * <p>自定义提示词，对生成视频的要求。</p>
   */
  UserPrompt?: string
  /**
   * <p>生成视频的目标语言。</p><p>枚举值：</p><ul><li>zh： 中文。</li><li>en： 英文。</li><li>ja： 日文。</li><li>ko： 韩文。</li><li>es： 西班牙文。</li><li>pt： 葡萄牙文。</li><li>instrumental： 纯音乐无口播。</li></ul><p>默认值：不指定。</p>
   */
  Language?: string
  /**
   * <p>目标市场。</p><p>枚举值：</p><ul><li>north_america： 北美。</li><li>europe： 欧洲。</li><li>china： 中国。</li><li>japan： 日本。</li><li>korea： 韩国。</li><li>sea： 东南亚。</li><li>brazil： 巴西。</li></ul><p>默认值：不指定。</p>
   */
  Market?: string
  /**
   * <p>裂变程度。</p><p>枚举值：</p><ul><li>exact： 精准1:1复刻。</li><li>low： 低。</li><li>medium： 中等。</li><li>high： 高。</li></ul>
   */
  FissionLevel?: string
}

/**
 * CreateAigcImageTask返回参数结构体
 */
export interface CreateAigcImageTaskResponse {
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
 * 视频画面抖动重影检测的控制参数。
 */
export interface JitterConfigureInfo {
  /**
   * 视频画面抖动重影检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * 字幕信息。
 */
export interface MediaSubtitleItem {
  /**
   * 字幕的唯一标识。
   */
  Id?: string
  /**
   * 字幕名字。
   */
  Name?: string
  /**
   * 字幕语言。常见的取值如下：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>vi：越南语；</li>
<li>ms：马来语；</li>
<li>th：泰语；</li>
<li>pt：葡萄牙语；</li>
<li>tr：土耳其语；</li>
<li>ar：阿拉伯语；</li>
<li>es：西班牙语；</li>
<li>hi：印地语；</li>
<li>fr：法语。</li>
其他取值参考 [RFC5646](https://tools.ietf.org/html/rfc5646)
   */
  Language?: string
  /**
   * 字幕格式。取值范围如下：
<li>vtt</li>
   */
  Format?: string
  /**
   * 字幕 URL。
   */
  Url?: string
  /**
   * 字幕来源，取值范围：
<li>UserUploaded：用户上传；</li>
<li>AIRecognition：AI 识别，通过语音识别或语音翻译生成。</li>
   */
  Source?: string
}

/**
 * 音画质检测的控制参数配置。
 */
export interface QualityInspectConfig {
  /**
   * <p>检测项名称。</p><p>枚举值：</p><ul><li>LowEvaluation： 视频无参考评分（MOS）</li><li>AudioEvaluation： 音频无参考评分（MOS）</li><li>Mosaic： 马赛克检测</li><li>CrashScreen： 花屏检测</li><li>Blur： 模糊检测</li><li>Jitter： 抖动检测</li><li>Noise： 噪点检测</li><li>QRCode： 二维码检测</li><li>BarCode： 条形码检测</li><li>AppletCode： 小程序码检测</li><li>BlackWhiteEdge： 黑白边检测</li><li>SolidColorScreen： 纯色屏检测</li><li>LowLighting： 低光照</li><li>HighLighting： 过曝</li><li>NoVoice： 静音检测</li><li>LowVoice： 低音检测</li><li>HighVoice： 爆音检测</li><li>AudioNoise： 音频噪声检测</li><li>VideoResolutionChanged： 视频分辨率变化</li><li>AudioSampleRateChanged： 音频采样率变化</li><li>AudioChannelsChanged： 音频通道数变化</li><li>ParameterSetsChanged： 流参数集信息发生变化</li><li>DarOrSarInvalid： 视频的宽高比异常</li><li>TimestampFallback： DTS时间戳回退</li><li>DtsJitter： DTS抖动过大</li><li>PtsJitter： PTS抖动过大</li><li>AACDurationDeviation： AAC帧时间戳间隔不合理</li><li>AudioDroppingFrames： 音频丢帧</li><li>VideoDroppingFrames： 视频丢帧</li><li>AVTimestampInterleave： 音视频交织不合理</li><li>PtsLessThanDts： 媒体流的 pts 小于 dts</li><li>ReceiveFpsJitter： 网络接收帧率抖动过大</li><li>ReceiveFpsTooSmall： 网络接收视频帧率过小</li><li>FpsJitter： 通过PTS计算得到的流帧率抖动过大</li><li>StreamOpenFailed： 流打开失败</li><li>StreamEnd： 流结束</li><li>StreamParseFailed： 流解析失败</li><li>VideoFirstFrameNotIdr： 首帧不是IDR帧</li><li>StreamNALUError： NALU起始码错误</li><li>TsStreamNoAud： mpegts的H26x流缺失 AUD NALU</li><li>AudioStreamLack： 无音频流</li><li>VideoStreamLack： 无视频流</li><li>LackAudioRecover： 缺失音频流恢复</li><li>LackVideoRecover： 缺失视频流恢复</li><li>VideoBitrateOutofRange： 视频流码率(kbps)超出范围</li><li>AudioBitrateOutofRange： 音频流码率(kbps)超出范围</li><li>VideoDecodeFailed： 视频解码错误</li><li>AudioDecodeFailed： 音频解码错误</li><li>AudioOutOfPhase： 双通道音频相位相反</li><li>VideoDuplicatedFrame： 视频流中存在重复帧</li><li>AudioDuplicatedFrame： 音频流中存在重复帧</li><li>VideoRotation： 视频画面旋转</li><li>TsMultiPrograms： MPEG2-TS流有多个program</li><li>Mp4InvalidCodecFourcc： MP4中codec fourcc不符合Apple HLS要求</li><li>HLSBadM3u8Format： 无效的m3u8文件</li><li>HLSInvalidMasterM3u8： 无效的main m3u8文件</li><li>HLSInvalidMediaM3u8： 无效的media m3u8文件</li><li>HLSMasterM3u8Recommended： main m3u8缺少标准推荐的参数</li><li>HLSMediaM3u8Recommended： media m3u8缺少标准推荐的参数</li><li>HLSMediaM3u8DiscontinuityExist： media m3u8存在EXT-X-DISCONTINUITY</li><li>HLSMediaSegmentsStreamNumChange： 切片的流数目发生变化</li><li>HLSMediaSegmentsPTSJitterDeviation： 切片间PTS跳变且没有EXT-X-DISCONTINUITY</li><li>HLSMediaSegmentsDTSJitterDeviation： 切片间DTS跳变且没有EXT-X-DISCONTINUITY</li><li>TimecodeTrackExist： MP4存在tmcd轨道</li><li>BodyPoseCheck： 人体姿态异常</li><li>BodyDetailCheck： 人体细节异常</li><li>PhysicRulesCheck： 物理规律违反</li><li>ObjectConsistencyCheck： 物体一致性异常</li><li>FormatCheck： 格式异常</li><li>AudioReverb： 混响程度</li><li>AudioDiscontinuity： 音频不连续</li><li>AudioSpeechQuality： 语音清晰度</li><li>AudioHighLoudness： 响度失真</li><li>AudioLoudnessJitter： 音量变化剧烈</li><li>BackgroundMusic： 存在背景音乐</li><li>NoBackgroundMusic： 不存在背景音乐</li><li>VideoAesthetic： 视频美学评分</li><li>AudioVideoAsync： 音画不同步</li><li>AudioSubtitleAsync： 音频与字幕不同步</li></ul>
   */
  Type: string
  /**
   * <p>能力配置开关。</p><p>枚举值：</p><ul><li>ON： 开启。</li><li>OFF： 关闭。</li></ul><p>默认值：ON</p>
   */
  Switch?: string
  /**
   * <p>采样方式</p><p>枚举值：</p><ul><li>Time： 根据时间间隔采样。</li></ul>
   */
  Sampling?: string
  /**
   * <p>采样间隔时间</p><p>单位：毫秒。</p>
   */
  IntervalTime?: number
  /**
   * <p>异常持续时间。</p><p>单位：毫秒。</p>
   */
  Duration?: number
  /**
   * <p>检测项对应的阈值，不同检测项对应阈值不同。</p>
   */
  Threshold?: string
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
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * MPS字幕压制模块文字描边配置
 */
export interface MPSSubtitleOutlineConfig {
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
 * ModifyAnimatedGraphicsTemplate返回参数结构体
 */
export interface ModifyAnimatedGraphicsTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSceneAigcImageTask返回参数结构体
 */
export interface CreateSceneAigcImageTaskResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音翻译识别片段。
 */
export interface AiRecognitionTaskAsrTranslateSegmentItem {
  /**
   * 语音翻译识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 语音翻译识别片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 语音翻译识别片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 识别文本。
   */
  Text?: string
  /**
   * 翻译文本。
   */
  Translation?: string
}

/**
 * DeleteCLSTopic返回参数结构体
 */
export interface DeleteCLSTopicResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 场景化生视频任务的输出媒体文件配置。
 */
export interface SceneAigcVideoOutputConfig {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储，生成的图片文件将存储到云点播，可在事件通知中获取到 FileId；</li> <li>Temporary：临时存储，生成的图片文件不会存储到云点播，可在事件通知中获取到临时访问的 URL；</li><br>默认值：Temporary</p><p>当使用角色场景时，不支持指定为 Permanent。</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>指定所生成视频的宽高比。输入格式为 W:H。</p><ul><li>当生商品图场景时，可选：16:9、9:16。</li><li>当角色场景时，可选：21:9、16:9、9:16、4:3、3:4、1:1。</li></ul>
   */
  AspectRatio?: string
  /**
   * <p>生成视频时长。</p><ul><li>当使用生商品图场景时，可选值4、6、8秒。</li><li>当使用角色场景时，可选值为4到15秒。</li></ul>
   */
  Duration?: number
  /**
   * <p>分辨率。仅当角色场景时有效。取值如下：</p><ul><li>当 Model 是 character_scene_standard 时，支持 480P、720P、1080P、4K；</li><li>当 Model 是 character_scene_mini 时，支持 480P、720P；</li><li>当 Model 是 character_scene_fast 时，支持 720P。</li></ul>
   */
  Resolution?: string
}

/**
 * LiveRealTimeClip请求参数结构体
 */
export interface LiveRealTimeClipRequest {
  /**
   * <p>推流直播码。</p>
   */
  StreamId: string
  /**
   * <p>流剪辑的开始时间，格式参照 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  StartTime: string
  /**
   * <p>流剪辑的结束时间，格式参照 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  EndTime: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>是否固化。0 不固化，1 固化。默认不固化。</p>
   */
  IsPersistence?: number
  /**
   * <p>剪辑固化后的视频存储过期时间。格式参照 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。填“9999-12-31T23:59:59Z”表示永不过期。过期后该媒体文件及其相关资源（转码结果、雪碧图等）将被永久删除。仅 IsPersistence 为 1 时有效，默认剪辑固化的视频永不过期。</p>
   */
  ExpireTime?: string
  /**
   * <p>剪辑固化后的视频点播任务流处理，详见<a href="https://cloud.tencent.com/document/product/266/9759">上传指定任务流</a>。仅 IsPersistence 为 1 时有效。</p>
   */
  Procedure?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/31772">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>仅 IsPersistence 为 1 时有效。
   */
  ClassId?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，<a href="/document/product/266/7830">上传完成回调</a> 将返回该字段值，最长 250 个字符。仅 IsPersistence 为 1 时有效。</p>
   */
  SourceContext?: string
  /**
   * <p>会话上下文，用于透传用户请求信息，当指定 Procedure 参数后，<a href="/document/product/266/9636">任务流状态变更回调</a> 将返回该字段值，最长 1000 个字符。仅 IsPersistence 为 1 时有效。</p>
   */
  SessionContext?: string
  /**
   * <p>是否需要返回剪辑后的视频元信息。0 不需要，1 需要。默认不需要。</p>
   */
  MetaDataRequired?: number
  /**
   * <p>云点播中添加的用于时移播放的域名，必须在云直播已经<a href="https://cloud.tencent.com/document/product/266/52220#.E6.AD.A5.E9.AA.A43.EF.BC.9A.E5.85.B3.E8.81.94.E5.BD.95.E5.88.B6.E6.A8.A1.E6.9D.BF.3Ca-id.3D.22step3.22.3E.3C.2Fa.3E">关联录制模板和开通时移服务</a>。<strong>如果本接口的首次调用时间在 2021-01-01T00:00:00Z 之后，则此字段为必选字段。</strong></p>
   */
  Host?: string
  /**
   * <p>剪辑的直播流信息：</p><li>默认剪辑直播原始流。</li><li>当StreamInfo中指定的Type为Transcoding，则剪辑TemplateId对应的直播转码流。</li>
   */
  StreamInfo?: LiveRealTimeClipStreamInfo
  /**
   * <p>系统保留字段。</p>
   */
  ExtInfo?: string
}

/**
 * DeleteAdaptiveDynamicStreamingTemplate请求参数结构体
 */
export interface DeleteAdaptiveDynamicStreamingTemplateRequest {
  /**
   * 自适应转码模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * 视频轨的视频片段信息。
 */
export interface VideoTrackItem {
  /**
   * 视频片段的媒体素材来源，可以是：
<li>点播的媒体文件 ID；</li>
<li>其他媒体文件的下载 URL。</li>
注意：当使用其他媒体文件的下载 URL 作为素材来源，且开启了访问控制（如防盗链）时，需要在 URL 携带访问控制参数（如防盗链签名）。
   */
  SourceMedia: string
  /**
   * 视频片段取自素材文件的起始时间，单位为秒。默认为0。
   */
  SourceMediaStartTime?: number
  /**
   * 视频片段时长，单位为秒。默认取视频素材本身长度，表示截取全部素材。如果源文件是图片，Duration需要大于0。
   */
  Duration?: number
  /**
   * 视频片段目标时长，单位为秒。
<li>当 TargetDuration 不填或填0时，表示目标时长和 Duration 一致；</li>
<li>当 TargetDuration 取大于0的值时，将对视频片段做快进或慢放等处理，使得输出片段的时长等于 TargetDuration。</li>
   */
  TargetDuration?: number
  /**
   * 视频原点位置，取值有：
<li>Center：坐标原点为中心位置，如画布中心。</li>
默认值 ：Center。
   */
  CoordinateOrigin?: string
  /**
   * 视频片段原点距离画布原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示视频片段 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布口宽度的 10%。</li>
<li>当字符串以 px 结尾，表示视频片段 XPos 单位为像素，如 100px 表示 XPos 为100像素。</li>
默认值：0px。
   */
  XPos?: string
  /**
   * 视频片段原点距离画布原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示视频片段 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示视频片段 YPos 单位为像素，如 100px 表示 YPos 为100像素。</li>
默认值：0px。
   */
  YPos?: string
  /**
   * 视频片段的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示视频片段 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示视频片段 Width 单位为像素，如 100px 表示 Width 为100像素。</li>
<li>当 Width、Height 均为空，则 Width 和 Height 取视频素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按比例缩放</li>
<li>当 Width 非空，Height 为空，则 Height 按比例缩放。</li>
   */
  Width?: string
  /**
   * 视频片段的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示视频片段 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%；
</li><li>当字符串以 px 结尾，表示视频片段 Height 单位为像素，如 100px 表示 Height 为100像素。</li>
<li>当 Width、Height 均为空，则 Width 和 Height 取视频素材本身的 Width、Height。</li>
<li>当 Width 为空，Height 非空，则 Width 按比例缩放</li>
<li>当 Width 非空，Height 为空，则 Height 按比例缩放。</li>
   */
  Height?: string
  /**
   * 对音频进行操作，如静音等。
   */
  AudioOperations?: Array<AudioTransform>
  /**
   * 对图像进行的操作，如图像旋转等。
   */
  ImageOperations?: Array<ImageTransform>
}

/**
 * 色彩增强控制参数
 */
export interface ColorEnhanceInfo {
  /**
   * <p>色彩增强控制开关</p><p>枚举值：</p><ul><li>ON： 开启色彩增强</li><li>OFF： 关闭色彩增强</li></ul>
   */
  Switch: string
  /**
   * <p>色彩增强类型，仅当色彩增强控制开关为 ON 时有效，可选值：</p><li>weak：轻色彩增强；</li><li>normal：正常色彩增强；</li><li>strong：强色彩增强。</li>默认值：weak。
   */
  Type?: string
}

/**
 * DeleteEnhanceMediaTemplate返回参数结构体
 */
export interface DeleteEnhanceMediaTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 编辑视频的结果文件输出。
 */
export interface EditMediaOutputConfig {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 输出文件格式，可选值：mp4、hls。默认是 mp4。
   */
  Type?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
  /**
   * 输出的视频信息。
   */
  VideoStream?: EditMediaVideoStream
  /**
   * 极速高清转码参数。
   */
  TEHDConfig?: EditMediaTEHDConfig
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
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailFaceInfoSet?: Array<AiSampleFailFaceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAigcCustomElement请求参数结构体
 */
export interface CreateAigcCustomElementRequest {
  /**
   * 主体名称。不能超过20个字符
   */
  ElementName: string
  /**
   * 主体描述。

不能超过100个字符。
   */
  ElementDescription: string
  /**
   * 主体正面参考图。
支持传入图片URL（确保可访问）
图片格式支持.jpg / .jpeg / .png
图片文件大小不能超过10MB，图片宽高尺寸不小于300px，图片宽高比要在1:2.5 ~ 2.5:1之间。
   */
  ElementFrontalImage: string
  /**
   * 主体其他参考列表  可通过上传多张、不同角度的主体参考图来定义主体外观 至少上传1张参考图，至多上传3张参考图。
   */
  ElementReferList: Array<ElementReferInfo>
}

/**
 * 视频拆条任务信息。
 */
export interface SplitMediaTaskSegmentInfo {
  /**
   * 视频拆条任务输入信息。
   */
  Input?: SplitMediaTaskInput
  /**
   * 视频拆条任务输出信息。
   */
  Output?: TaskOutputMediaInfo
  /**
   * 任务类型为 Procedure 的任务 ID。若发起[视频拆条](https://cloud.tencent.com/document/api/266/51098)任务时，视频拆条任务信息列表指定了任务流模板(ProcedureName)，当该任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。
   */
  ProcedureTaskId?: string
  /**
   * 任务类型为 ReviewAudioVideo 的任务 ID。若发起[视频拆条](https://cloud.tencent.com/document/api/266/51098)任务时，视频拆条任务信息列表指定了任务流模板(ProcedureName)，当该任务流模板指定了 ReviewAudioVideoTask 时，发起该任务。
   */
  ReviewAudioVideoTaskId?: string
}

/**
 * 鉴别涉及令人反感的信息的任务控制参数。
 */
export interface PornConfigureInfoForUpdate {
  /**
   * 画面鉴别涉及令人反感的信息的控制参数。
   */
  ImgReviewInfo?: PornImgReviewTemplateInfoForUpdate
  /**
   * 语音鉴别涉及令人反感的信息的控制参数。
   */
  AsrReviewInfo?: PornAsrReviewTemplateInfoForUpdate
  /**
   * 文本鉴别涉及令人反感的信息的控制参数。
   */
  OcrReviewInfo?: PornOcrReviewTemplateInfoForUpdate
}

/**
 * Asr 文字涉及令人反感的信息
 */
export interface AiReviewPornAsrTaskOutput {
  /**
   * Asr 文字涉及令人反感的信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Asr 文字涉及令人反感的信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Asr 文字有涉及令人反感的信息的嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
  /**
   * Asr 文字有涉及令人反感的信息的嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Asr 文字有涉及令人反感的信息的嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 音色设计任务输入。
 */
export interface DesignVoiceAsyncInput {
  /**
   * <p>音色描述</p>
   */
  Prompt?: string
  /**
   * <p>音色信息</p>
   */
  VoiceSettings?: VoiceSettings
  /**
   * <p>试听文本</p>
   */
  PreviewText?: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 云点播中存储的文件。
 */
export interface FileContent {
  /**
   * 对象键。
   */
  Key?: string
  /**
   * 对象最后修改时间，为 ISO8601格式，例如2019-05-24T10:56:40Z。
   */
  LastModified?: string
  /**
   * 对象的实体标签（Entity Tag），是对象被创建时标识对象内容的信息标签，可用于检查对象的内容是否发生变化。
   */
  ETag?: string
  /**
   * 对象大小，单位为Byte。
   */
  Size?: number
  /**
   * 枚举值请参见[存储类型](https://cloud.tencent.com/document/product/436/33417)文档，例如 STANDARD_IA，ARCHIVE。
   */
  StorageClass?: string
  /**
   * 此文件对应的媒体文件的唯一标识。
   */
  FileId?: string
  /**
   * 文件分类： <li>Video: 视频文件</li> <li>Audio: 音频文件</li> <li>Image: 图片文件</li> <li>Other: 其他文件</li>
   */
  Category?: string
  /**
   * 可选值有：
 - OriginalFiles：原文件
- TranscodeFiles：转码文件
- AdaptiveDynamicStreamingFiles：转自适应码流文件
- SubtitleFiles：字幕文件
- SampleSnapshotFiles：采样截图文件
- ImageSpriteFiles：雪碧图截图文件
- SnapshotByTimeOffsetFiles：时间点截图文件

   */
  FileType?: string
  /**
   * 视频模板号，模板定义参见转码模板。
   */
  Definition?: number
  /**
   * 字幕ID。
仅当FileType=SubtitleFiles时有值。
   */
  SubtitleID?: string
}

/**
 * AIGC 生图任务信息
 */
export interface AigcImageTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p><p>枚举值：</p><ul><li>RequestLimitExceeded： 模型调用超出并发限制。</li><li>InvalidParameter.VoilationContent： 输入 prompt 违反内容安全策略。</li><li>InvalidParameterValue： 参数错误。</li><li>FailedOperation： 模型任务堆积。</li><li>InternalError： 内部错误。</li><li>InvalidParameter： 非法参数。</li><li>InvalidParameter.MediaFormat： 无效的媒体格式。</li><li>ContentModerationFailed： 内容审核未通过。</li><li>ResourceInsufficient： 资源不足。</li><li>ModelGenerateFailed： 模型生成失败。</li><li>ResourceNotFound： 资源不存在。</li><li>OperationCanceled： 操作已取消。</li><li>TaskTimeout： 任务超时。</li></ul>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 生图任务的输入信息。</p>
   */
  Input?: AigcImageTaskInput
  /**
   * <p>AIGC 生图任务的输出信息。</p>
   */
  Output?: AigcImageTaskOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * SimpleHlsClip返回参数结构体
 */
export interface SimpleHlsClipResponse {
  /**
   * <p>裁剪后的视频地址。</p>
   */
  Url?: string
  /**
   * <p>裁剪后的视频元信息。目前<code>Size</code>，<code>Rotate</code>，<code>VideoDuration</code>，<code>AudioDuration</code> 几个字段暂时缺省，没有真实数据。</p>
   */
  MetaData?: MediaMetaData
  /**
   * <p>剪辑固化后的视频的媒体文件的唯一标识。</p>
   */
  FileId?: string
  /**
   * <p>剪辑固化后的视频任务流 ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 生视频任务的输出文件信息。
 */
export interface AigcVideoTaskOutputFileInfo {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li><br>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4、flv 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>文件内容。当 UsageType 为 position_info 时有返回值。</p>
   */
  FileContent?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
  /**
   * <p>文件的用途类型。</p><p>枚举值：</p><ul><li>scene_url： 3D 场景文件，FileUrl 字段有返回值。</li><li>point_url： 点云文件，FileUrl 字段有返回值。</li><li>mesh_url： 原始网格模型文，FileUrl 字段有返回值。</li><li>mesh_simplified_url： 简化后的网格模型文件，FileUrl 字段有返回值。</li><li>position_info： 场景空间位置信息，FileContent 字段有返回值。</li><li>image_url： 生成的图片，FileUrl 字段有返回值。</li></ul>
   */
  UsageType?: string
}

/**
 * DeleteAIAnalysisTemplate请求参数结构体
 */
export interface DeleteAIAnalysisTemplateRequest {
  /**
   * 音视频内容分析模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 智能插帧控制参数
 */
export interface VideoFrameInterpolationInfo {
  /**
   * 智能插帧控制开关，可选值：
<li>ON：开启智能插帧；</li>
<li>OFF：关闭智能插帧。</li>
   */
  Switch: string
  /**
   * 智能插帧帧率，帧率范围为 (0, 100]，仅当智能插帧控制开关为 ON 时有效。默认跟源文件帧率一致。
   */
  Fps?: number
}

/**
 * EditMedia请求参数结构体
 */
export interface EditMediaRequest {
  /**
   * 输入视频的类型，可以取的值为  File，Stream 两种。
   */
  InputType: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 输入的视频文件信息，当 InputType 为 File 时必填。
   */
  FileInfos?: Array<EditMediaFileInfo>
  /**
   * 输入的流信息，当 InputType 为 Stream 时必填。
   */
  StreamInfos?: Array<EditMediaStreamInfo>
  /**
   * 编辑模板 ID，取值有 10，20，不填代表使用 10 模板。
<li>10：拼接时，以分辨率最高的输入为基准；</li>
<li>20：拼接时，以码率最高的输入为基准。</li>
   */
  Definition?: number
  /**
   * [任务流](https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E6.B5.81)名称，如果要对生成的新视频执行任务流时填写。
   */
  ProcedureName?: string
  /**
   * 编辑后生成的文件配置。
   */
  OutputConfig?: EditMediaOutputConfig
  /**
   * 标识来源上下文，用于透传用户请求信息，在EditMediaComplete回调和任务流状态变更回调将返回该字段值，最长 1000个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * CreateComplexAdaptiveDynamicStreamingTask请求参数结构体
 */
export interface CreateComplexAdaptiveDynamicStreamingTaskRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。</b>
   */
  SubAppId: number
  /**
   * 主媒体文件的媒体 ID。
   */
  FileId: string
  /**
   * 自适应码流参数，最大支持8个。
   */
  StreamParaSet: Array<ComplexAdaptiveDynamicStreamingTaskStreamPara>
  /**
   * 片头片尾列表，支持多片头片尾，最大可支持 4 个。如果填写了该字段，AudioSet 和 SubtitleSet 中指定的媒体的起始时间将会自动调整，和主媒体保持同步。
   */
  HeadTailSet?: Array<HeadTailTaskInput>
  /**
   * 多语言音频流参数，最大支持16个。每个数组元素对应自适应码流中的一条音频流。如果要将主媒体文件中的音频流添加到输出的自适应码流中，那么也需要在此处指定。数组中元素的顺序将决定自适应码流中的音频流顺序。如果输入的媒体文件同时带有视频流和音频流，那么视频流将被忽略。
   */
  AudioSet?: Array<ComplexAdaptiveDynamicStreamingTaskAudioInput>
  /**
   * 多语言字幕参数，最大可支持16个。每个数组元素对应自适应码流中的一条字幕流。数组中元素的顺序将决定自适应码流中的字幕流顺序。
   */
  SubtitleSet?: Array<ComplexAdaptiveDynamicStreamingTaskSubtitleInput>
}

/**
 * 语音翻译结果。
 */
export interface AiRecognitionTaskAsrTranslateResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 语音翻译任务输入信息。
   */
  Input?: AiRecognitionTaskAsrTranslateResultInput
  /**
   * 语音翻译任务输出信息。
   */
  Output?: AiRecognitionTaskAsrTranslateResultOutput
  /**
   * 语音翻译任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 语音翻译任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 语音翻译任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeFileAttributes返回参数结构体
 */
export interface DescribeFileAttributesResponse {
  /**
   * 任务 ID 。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ProcessImageAsync返回参数结构体
 */
export interface ProcessImageAsyncResponse {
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
 * License 请求次数统计数据。
 */
export interface LicenseUsageDataItem {
  /**
   * 数据所在时间区间的开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。
   */
  Time: string
  /**
   * License 请求次数。
   */
  Count: number
}

/**
 * 图片异步处理配置。
 */
export interface ProcessImageAsyncTask {
  /**
   * <p>图片转码输出配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EncodeConfig?: ImageEncodeConfig
  /**
   * <p>图片增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: ImageEnhanceConfig
  /**
   * <p>图片美颜配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BeautyConfig?: ImageBeautyConfig
  /**
   * <p>Ai抠图配置</p>
   */
  AiCutOutConfig?: AiCutOutConfig
}

/**
 * 画质重生输出的音频信息
 */
export interface RebuildMediaTargetAudioStream {
  /**
   * 音频流的编码格式。
当外层参数 Container 为 mp3 时，可选值为：
<li>libmp3lame。</li>
当外层参数 Container 为 ogg 或 flac 时，可选值为：
<li>flac。</li>
当外层参数 Container 为 m4a 时，可选值为：
<li>libfdk_aac；</li>
<li>libmp3lame；</li>
<li>ac3。</li>
当外层参数 Container 为 mp4 或 flv 时，可选值为：
<li>libfdk_aac：更适合 mp4；</li>
<li>libmp3lame：更适合 flv；</li>
<li>mp2。</li>
当外层参数 Container 为 hls 时，可选值为：
<li>libfdk_aac。</li>
   */
  Codec?: string
  /**
   * 音频流的码率，取值范围：0 和 [26, 256]，单位：kbps。
当取值为 0，表示由云点播自动设置码率。
   */
  Bitrate?: number
  /**
   * 音频流的采样率，可选值：
<li>32000</li>
<li>44100</li>
<li>48000</li>

单位：Hz。
   */
  SampleRate?: number
  /**
   * 音频通道方式，可选值：
<li>1：单通道</li>
<li>2：双通道</li>
<li>6：立体声</li>

当媒体的封装格式是音频格式时（flac，ogg，mp3，m4a）时，声道数不允许设为立体声。
默认值：2。
   */
  AudioChannel?: number
}

/**
 * DescribeBlindWatermarkTemplates请求参数结构体
 */
export interface DescribeBlindWatermarkTemplatesRequest {
  /**
   * 点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。
   */
  SubAppId?: number
  /**
   * 数字水印模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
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
 * 视频拼接源文件信息（2017 版）
 */
export interface ConcatFileInfo2017 {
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
   * 视频拼接源文件的 ID。
   */
  FileId?: string
  /**
   * 视频拼接源文件的地址。
   */
  FileUrl?: string
  /**
   * 视频拼接源文件的格式。
   */
  FileType?: string
}

/**
 * 图片智能内容识别任务结果
 */
export interface ContentReviewResult {
  /**
   * 结果类型，取值范围：
<li>Porn.Image：图片画面中的鉴别令人反感的信息结果；</li>
<li>Terrorism.Image：图片画面中的鉴别令人不安全的信息结果；</li>
<li>Political.Image：图片画面中的鉴别令人不适宜信息结果；</li>
<li>Porn.Ocr：图片 OCR 文字中的鉴别令人反感的信息结果；</li>
<li>Terrorism.Ocr：图片 OCR 文字中的鉴别令人不安全的信息结果；</li>
<li>Political.Ocr：图片 OCR 文字中的鉴别令人不适宜信息结果。</li>
   */
  Type?: string
  /**
   * 图片画面中的鉴别令人反感的信息结果，当 Type 为 Porn.Image 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornImageResult?: PornImageResult
  /**
   * 图片画面中的鉴别令人不安全的信息结果，当 Type 为 Terrorism.Image 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismImageResult?: TerrorismImageResult
  /**
   * 图片画面中的鉴别令人不适宜信息结果，当 Type 为 Political.Image 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalImageResult?: PoliticalImageResult
  /**
   * 图片 OCR 文字中的鉴别令人反感的信息结果，当 Type 为 Porn.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornOcrResult?: ContentReviewOcrResult
  /**
   * 图片 OCR 中的鉴别令人不安全的信息结果，当 Type 为 Terrorism.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismOcrResult?: ContentReviewOcrResult
  /**
   * 图片 OCR 文字中的鉴别令人不适宜信息结果，当 Type 为 Political.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalOcrResult?: ContentReviewOcrResult
}

/**
 * DescribeAigcAdvancedCustomElements返回参数结构体
 */
export interface DescribeAigcAdvancedCustomElementsResponse {
  /**
   * <p>AIGC 高级自定义主体信息。</p>
   */
  ElementSet?: Array<AigcAdvancedCustomElementInfo>
  /**
   * <p>记录总数。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 场景化 AIGC 生视频任务信息
 */
export interface SceneAigcVideoTaskInput {
  /**
   * 场景化生图参数配置。
   */
  SceneInfo?: AigcVideoSceneInfo
  /**
   * 输入图片列表。
   */
  FileInfos?: Array<SceneAigcVideoTaskInputFileInfo>
  /**
   * 场景化生图任务的输出媒体文件配置。
   */
  OutputConfig?: SceneAigcVideoOutputConfig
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 对视频截雪碧图任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 截雪碧图任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 截雪碧图任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeJustInTimeTranscodeTemplates返回参数结构体
 */
export interface DescribeJustInTimeTranscodeTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 模板详情列表。
   */
  JustInTimeTranscodeTemplateSet?: Array<JustInTimeTranscodeTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频画面花屏检测的控制参数。
 */
export interface CrashScreenConfigureInfo {
  /**
   * 视频画面花屏检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * CreateReviewTemplate请求参数结构体
 */
export interface CreateReviewTemplateRequest {
  /**
   * 需要返回的违规标签列表，可选值为：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂；</li>
<li>Ad：广告；</li>
<li>Moan：娇喘。</li>
   */
  Labels: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: string
  /**
   * 审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * DescribeMediaInfos返回参数结构体
 */
export interface DescribeMediaInfosResponse {
  /**
   * <p>媒体文件信息列表。</p>
   */
  MediaInfoSet?: Array<MediaInfo>
  /**
   * <p>不存在的文件 ID 列表。</p>
   */
  NotExistFileIdSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProcedureTemplate返回参数结构体
 */
export interface DeleteProcedureTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAigcQuota返回参数结构体
 */
export interface ModifyAigcQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAigcWhitelist返回参数结构体
 */
export interface DescribeAigcWhitelistResponse {
  /**
   * <p>AIGC任务类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li></ul>
   */
  AigcType?: string
  /**
   * <p>模型白名单开关</p><p>枚举值：</p><ul><li>ON： 打开，只有允许调用ModelWhitelist中列出的模型</li><li>OFF： 关闭，允许调用所有模型</li></ul>
   */
  ModelWhitelistSwitch?: string
  /**
   * <p>模型白名单列表</p>
   */
  ModelWhitelist?: Array<AigcWhitelistModel>
  /**
   * <p>IP白名单开关</p><p>枚举值：</p><ul><li>ON： 打开，只允许IpWhitelist中列出的IP段进行调用</li><li>OFF： 关闭，允许所有IP进行调用</li></ul>
   */
  IpWhitelistSwitch?: string
  /**
   * <p>IP白名单的CIDR列表</p>
   */
  IpWhitelist?: Array<string>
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
 * VideoDepthEstimation返回参数结构体
 */
export interface VideoDepthEstimationResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 小程序音视频审核信息
 */
export interface MediaMiniProgramReviewInfo {
  /**
   * 音视频审核信息列表。
   */
  MiniProgramReviewList: Array<MediaMiniProgramReviewInfoItem>
}

/**
 * ForbidMediaDistribution返回参数结构体
 */
export interface ForbidMediaDistributionResponse {
  /**
   * 不存在的文件 ID 列表。
   */
  NotExistFileIdSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * ExtractBlindWatermark返回参数结构体
 */
export interface ExtractBlindWatermarkResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeAdaptiveDynamicStreamingTemplates请求参数结构体
 */
export interface DescribeAdaptiveDynamicStreamingTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
}

/**
 * 创建自定义主体输入。
 */
export interface CreateAigcAdvancedCustomElementInput {
  /**
   * <p>主体名称。</p>
   */
  ElementName?: string
  /**
   * <p>主体描述。</p>
   */
  ElementDescription?: string
  /**
   * <p>主体参考方式。</p>
   */
  ReferenceType?: string
  /**
   * <p>主体音色。</p>
   */
  ElementVoiceId?: string
  /**
   * <p>主体参考视频。</p>
   */
  ElementVideoList?: string
  /**
   * <p>主体参考图。</p>
   */
  ElementImageList?: string
  /**
   * <p>主体配置标签。</p>
   */
  TagList?: string
}

/**
 * ModifyRoundPlay请求参数结构体
 */
export interface ModifyRoundPlayRequest {
  /**
   * 轮播播单唯一标识。
   */
  RoundPlayId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 启播时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime?: string
  /**
   * 轮播列表。
<li>数组长度限制：100。</li>
   */
  RoundPlaylist?: Array<RoundPlayListItemInfo>
  /**
   * 轮播播单名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 轮播播单描述信息，长度限制：256 个字符。
   */
  Desc?: string
  /**
   * 播放状态，可选值：<li>Disabled：停止播放。</li><li>Enabled：启播时长到达后启动播放。</li>
   */
  Status?: string
  /**
   * 播放模式，可选值：
<li>Loop：循环播放播单；</li>
<li>Linear：单次播放，播单播放完停止播放。</li>
   */
  PlayBackMode?: string
  /**
   * 过期时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)，过期后将停止播放。“9999-12-31T23:59:59+08:00”表示不过期。
   */
  ExpiredTime?: string
}

/**
 * 图片水印模板输入参数
 */
export interface ImageWatermarkInput {
  /**
   * 水印图片 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。支持 jpeg、png、gif 图片格式。
   */
  ImageContent: string
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。取值范围为[8, 4096]。</li>
默认值：10%。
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
  /**
   * 图片透明度，取值范围：[0, 100]
<li>0：完全不透明</li>
<li>100：完全透明</li>
默认值：0。
   */
  Transparency?: number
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * SVG 水印模板，该字段仅对 SVG 水印模板有效。
   */
  SvgTemplate?: SvgWatermarkInputForUpdate
}

/**
 * 创建 AIGC 声音复刻输入信息。
 */
export interface CreateAigcAudioCloneInput {
  /**
   * <p>原音频文件，模型将以此参数中传入的音频音色为示例对音色进行复刻。</p>
   */
  AudioFileInfo?: AigcAudioCloneInputFileInfo
  /**
   * <p>自定义的声音ID。</p>
   */
  VoiceId?: string
  /**
   * <p>复刻试听参数。</p>
   */
  Text?: string
  /**
   * <p>音色复刻示例音频。</p>
   */
  PromptAudioFileInfo?: AigcAudioCloneInputFileInfo
  /**
   * <p>示例音频对应的文本内容。</p>
   */
  PromptText?: string
  /**
   * <p>透传参数。</p>
   */
  Payload?: string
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
   * 字幕格式列表操作信息。
   */
  SubtitleFormatsOperation?: SubtitleFormatsOperation
  /**
   * 生成的字幕文件格式，<font color='red'>填空字符串</font>表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件；</li>
<li>srt：生成 SRT 字幕文件。</li>
<font color='red'>注意：此字段已废弃，建议使用 SubtitleFormatsOperation。</font>
   * @deprecated
   */
  SubtitleFormat?: string
  /**
   * 媒体源语言，取值范围：
<li>zh：中文普通话；</li>
<li>en：英语；</li>
<li>ja：日语；</li>
<li>zh-ca：粤语。</li>
   */
  SrcLanguage?: string
  /**
   * 指定字幕名称，长度限制：64 个字符。该值将用于播放器展示。
   */
  SubtitleName?: string
}

/**
 * 视频片头片尾识别结果。
 */
export interface AiRecognitionTaskHeadTailResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 视频片头片尾识别任务输入信息。
   */
  Input?: AiRecognitionTaskHeadTailResultInput
  /**
   * 视频片头片尾识别任务输出信息。
   */
  Output?: AiRecognitionTaskHeadTailResultOutput
  /**
   * 视频片头片尾识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 视频片头片尾识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 视频片头片尾识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 音画质重生音频控制控制信息。
 */
export interface RebuildAudioInfo {
  /**
   * 音频降噪控制参数。
   */
  AudioDenoiseInfo?: AudioDenoiseInfo
}

/**
 * 爆款复刻输出配置信息。
 */
export interface CloneViralOutputConfig {
  /**
   * <p>存储模式。</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天。</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId。</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出媒体文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。<li>默认值：0，表示其他分类。</li></p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>输出时长，必须为整数；0 表示跟随参考视频。</p><p>单位：秒。</p><p>未传或为 0 时跟随参考视频，非零时 flash 支持 4 至 15 秒、script+pro 支持 4 至 30 秒、motion+pro 支持 4 至 120 秒，且不能超过参考视频时长，负数、小数和超出当前模式档位范围的值均会报参数错误。</p>
   */
  Duration?: number
  /**
   * <p>分辨率。 </p><p>入参限制：支持 720P、1080P</p>
   */
  Resolution?: string
  /**
   * <p>宽高比。</p><p>入参限制：16:9、4:3、1:1、3:4、9:16、21:9、adaptive。adaptive 仅 pro 支持。为空时按参考视频方向选择。</p>
   */
  AspectRatio?: string
  /**
   * <p>模式。</p><p>枚举值：</p><ul><li>pro： 专业版</li><li>flash： 高级版</li></ul><p>默认值：flash</p>
   */
  ModelTier?: string
}

/**
 * RemoveWatermark返回参数结构体
 */
export interface RemoveWatermarkResponse {
  /**
   * 任务 ID 。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MPS智能擦除模板输入
 */
export interface MPSSmartEraseTemplateForUpdate {
  /**
   * <p>智能擦除模板唯一标识</p>
   */
  Definition: number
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
   * <p>字幕擦除配置，EraseType取subtitle或者EraseType不填，对应模板原EraseType为subtitle时生效。</p>
   */
  EraseSubtitleConfig?: MPSSmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置，EraseType取watermark或者EraseType不填，对应模板原EraseType为watermark时生效。</p>
   */
  EraseWatermarkConfig?: MPSSmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置，EraseType取privacy或者EraseType不填，对应模板原EraseType为privacy时生效。</p>
   */
  ErasePrivacyConfig?: MPSSmartErasePrivacyConfig
  /**
   * <p>示例视频或图片的宽，单位像素值</p>
   */
  SampleWidth?: number
  /**
   * <p>示例视频或图片的高，单位像素值</p>
   */
  SampleHeight?: number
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
   * 音视频内容审核模板唯一标识。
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
 * ModifyAnimatedGraphicsTemplate请求参数结构体
 */
export interface ModifyAnimatedGraphicsTemplateRequest {
  /**
   * 转动图模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 转动图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 动图宽度（或长边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Width?: number
  /**
   * 动图高度（或短边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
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
 * CreateAigcAudioClone请求参数结构体
 */
export interface CreateAigcAudioCloneRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>原音频文件（需要确保可访问） 模型将以此参数中传入的音频音色为示例对音色进行复刻。  </p><p>入参限制：注1：音频仅支持格式：mp3、m4a、wav； 注2：上传的音频文件的时长最少应不低于 10 秒，最长应不超过 5 分钟； 注3：上传的音频文件大小需不超过20mb； 注4：音频内容免涉版权，否则会被下架或销毁。</p>
   */
  AudioFileInfo: AigcAudioCloneInputFileInfo
  /**
   * <p>自定义的声音ID，示例：&quot;vidu01&quot;。</p><p>入参限制：</p><ul><li>自定义的 voice_id 长度范围[8,256];</li><li>首字符必须为英文字母;</li><li>允许数字、字母、横线、下划线;</li><li>末位字符不可为 -、_</li><li>voice_id 不可与已有 id 重复，否则会报错.</li></ul>
   */
  VoiceId: string
  /**
   * <p>复刻试听参数。</p><p>参数格式：限制 1000 字符以内，模型将使用复刻后的音色朗读本段文本内容，并返回试听音频链接。 注：试听将根据字符数正常收取语音合成费用。</p>
   */
  Text: string
  /**
   * <p>音色复刻示例音频。提供本参数将有助于增强语音合成的音色相似度和稳定性，若使用本参数，需同时上传一小段示例音频。</p><p>入参限制：注1：音频仅支持格式：mp3、m4a、wav； 注2：上传的音频文件的时长最少应小于 8 秒； 注3：上传的音频文件大小需不超过20mb。</p>
   */
  PromptAudioFileInfo?: AigcAudioCloneInputFileInfo
  /**
   * <p>示例音频对应的文本内容 需确保和音频内容一致，句末需有标点符号做结尾。</p>
   */
  PromptText?: string
  /**
   * <p>透传参数。  入参限制：不做任何处理，仅数据传输 注：最多 1048576个字符</p>
   */
  Payload?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * 创建 AIGC 音效任务信息。
 */
export interface AigcAudioTask {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p><p>枚举值：</p><ul><li>RequestLimitExceeded： 调用超出并发限制。</li><li>InvalidParameter.VoilationContent： 输入 prompt 违反内容安全策略。</li><li>InvalidParameterValue： 参数值错误。</li><li>FailedOperation： 模型任务堆积。</li><li>InternalError： 内部错误。</li><li>InvalidParameter： 非法参数。</li><li>InvalidParameter.MediaFormat： 无效的媒体格式。</li><li>ContentModerationFailed： 内容审核未通过。</li><li>ResourceInsufficient： 资源不足。</li><li>ModelGenerateFailed： 模型生成失败。</li><li>ResourceNotFound： 资源不存在。</li><li>OperationCanceled： 操作已取消。</li><li>TaskTimeout： 任务超时。</li></ul>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 音频任务的输入信息。</p>
   */
  Input?: AigcAudioTaskInput
  /**
   * <p>AIGC 音频任务的输出信息。</p>
   */
  Output?: AigcAudioTaskOutput
}

/**
 * 采样截图信息
 */
export interface MediaSampleSnapshotItem {
  /**
   * 采样截图规格 ID，参见[采样截图参数模板](https://cloud.tencent.com/document/product/266/33480#.E9.87.87.E6.A0.B7.E6.88.AA.E5.9B.BE.E6.A8.A1.E6.9D.BF)。
   */
  Definition?: number
  /**
   * 采样方式，取值范围：
<li>Percent：根据百分比间隔采样。</li>
<li>Time：根据时间间隔采样。</li>
   */
  SampleType?: string
  /**
   * 采样间隔
<li>当 SampleType 为 Percent 时，该值表示多少百分比一张图。</li>
<li>当 SampleType 为 Time 时，该值表示多少时间间隔一张图，单位秒， 第一张图均为视频首帧。</li>
   */
  Interval?: number
  /**
   * 生成的截图 url 列表。
   */
  ImageUrlSet?: Array<string>
  /**
   * 截图如果被打上了水印，被打水印的模板 ID 列表。
   */
  WaterMarkDefinition?: Array<number | bigint>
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
 * DeleteWordSamples请求参数结构体
 */
export interface DeleteWordSamplesRequest {
  /**
   * <p>关键词，数组长度限制：100 个词。</p>
   */
  Keywords: Array<string>
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * FastEditMedia返回参数结构体
 */
export interface FastEditMediaResponse {
  /**
   * 快速编辑后的视频的媒体文件的唯一标识。
   */
  FileId?: string
  /**
   * 快速编辑后的媒体播放地址。
   */
  Url?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 空的轨道片段，用来进行时间轴的占位。如需要两个音频片段之间有一段时间的静音，可以用 EmptyTrackItem 来进行占位。
 */
export interface EmptyTrackItem {
  /**
   * 持续时间，单位为秒。
   */
  Duration: number
}

/**
 * AIGC 音效任务的输出信息。
 */
export interface AigcAudioTaskOutput {
  /**
   * <p>输出音频信息</p>
   */
  AudioInfos?: Array<AigcAudioTaskOutputFileInfo>
  /**
   * <p>输出视频信息</p>
   */
  VideoInfos?: Array<AigcAudioTaskOutputFileInfo>
}

/**
 * AIGC 生视频任务输入的图片文件信息。
 */
export interface AigcVideoTaskInputFileInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li> <li>Base64：图片或视频转换的Base64字符串；</li></p>
   */
  Type?: string
  /**
   * <p>文件分类。取值为：</p><ul><li>Image: 图片；</li><li>Video: 视频；</li><li>Audio: 音频；</li></ul>
   */
  Category?: string
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：</p><ol><li>推荐使用小于10M的图片；</li><li>图片格式的取值为：jpeg，jpg, png。</li></ol>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。<br>说明：</p><ol><li>推荐使用小于10M的图片；</li><li>图片格式的取值为：jpeg，jpg, png。</li></ol>
   */
  Url?: string
  /**
   * <p>可访问的文件 Base64。当 Type 取值为 Base64 时，本参数有效。说明：</p><ol><li>所有文件的文件大小总和不能超过7MB，避免转为 Base64 后超出云API的10MB包大小上限；</li><li>图片格式应为：jpeg，jpg, png, webp。</li><li>视频格式应为：mp4, mov, avi。</li><li>不要有data:image/jpeg;base64,之类的前缀。</li></ol>
   */
  Base64?: string
  /**
   * <p>参考类型，GV、Kling、PixVerse模型适用。<br>注意：<br>当使用 GV 模型时，可作为参考方式，可选值：asset 表示素材、style 表示风格；<br>当使用 Kling 模型以及 Category 为 Video 时，可区分参考视频类型，feature 表示特征参考视频，base 表示待编辑视频；<br>当使用 PixVerse 模型时，可用于多图（主体）参考生模式，可选值：subject 表示主体、background 表示背景；</p>
   */
  ReferenceType?: string
  /**
   * <p>用法：Vidu主体Id。<br>Vidu主体Id：prompt可以通过 @主体Id 的方式使用。当 Category 为 Image 时有效。</p>
   */
  ObjectId?: string
  /**
   * <p>适用于 Vidu-q2 模型。<br>当全部图片携带主体 Id 时，可针对主体设置音色 Id。 当 Category 为 Image 时有效。音色列表：https://shengshu.feishu.cn/sheets/EgFvs6DShhiEBStmjzccr5gonOg</p>
   */
  VoiceId?: string
  /**
   * <p>是否保留视频原声。当 Category 为 Video 时有效。取值如下：</p><li>Enabled：保留</li><li>Disabled：不保留</li>
   */
  KeepOriginalSound?: string
  /**
   * <p>用于区分输入图像用于<strong>首（尾）帧生视频</strong>、<strong>图生视频</strong>或<strong>参考生视频</strong>。可选值：</p><ul><li>FirstFrame：用于首（尾）帧生视频的首帧 或 图生视频；</li><li>Reference：用于参考生视频；</li><li>LastFrame：用于首（尾）帧生视频的尾帧；</li></ul><p><strong>注意，默认是FirstFrame</strong></p>
   */
  Usage?: string
  /**
   * <p><strong>仅 PixVerse 模型的多图（主体）参考生模式生效</strong>，针对图片指定名字, 用来更精准效果。用法：当本字段值为“小猫”，在 Prompt 中使用 @小猫 精确描述场景。@Text 后必须有空格，如 @小猫 跑步。Prompt 中引用的名称必须与本字段完全一致。</p>
   */
  Text?: string
}

/**
 * 贴图轨上的贴图信息。
 */
export interface StickerTrackItem {
  /**
   * 贴图片段的媒体素材来源，可以是：
<li>点播的媒体文件 ID；</li>
<li>其他媒体文件的下载 URL。</li>
注意：当使用其他媒体文件的下载 URL 作为素材来源，且开启了访问控制（如防盗链）时，需要在 URL 携带访问控制参数（如防盗链签名）。
   */
  SourceMedia: string
  /**
   * 贴图的持续时间，单位为秒。
   */
  Duration: number
  /**
   * 贴图在轨道上的起始时间，单位为秒。
   */
  StartTime?: number
  /**
   * 原点位置，取值有：
<li>Center：坐标原点为中心位置，如画布中心。</li>
默认值：Center。
   */
  CoordinateOrigin?: string
  /**
   * 贴图原点距离画布原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示贴图 XPos 为画布宽度指定百分比的位置，如 10% 表示 XPos 为画布宽度的 10%。</li><li>当字符串以 px 结尾，表示贴图 XPos 单位为像素，如 100px 表示 XPos 为 100 像素。</li>
默认值：0px。
   */
  XPos?: string
  /**
   * 贴图原点距离画布原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示贴图 YPos 为画布高度指定百分比的位置，如 10% 表示 YPos 为画布高度的 10%。</li>
<li>当字符串以 px 结尾，表示贴图 YPos 单位为像素，如 100px 表示 YPos 为 100 像素。</li>
默认值：0px。
   */
  YPos?: string
  /**
   * 贴图的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示贴图 Width 为画布宽度的百分比大小，如 10% 表示 Width 为画布宽度的 10%。</li>
<li>当字符串以 px 结尾，表示贴图 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>
<li>当 Width、Height 均为空，则 Width 和 Height 取贴图素材本身的 Width、Height。</li>
<li>当 Width 为空0，Height 非空，则 Width 按比例缩放</li>
<li>当 Width 非空，Height 为空，则 Height 按比例缩放。</li>
   */
  Width?: string
  /**
   * <p>贴图的高度。支持 %、px 两种格式：</p><li>当字符串以 % 结尾，表示贴图 Height 为画布高度的百分比大小，如 10% 表示 Height 为画布高度的 10%。</li><li>当字符串以 px 结尾，表示贴图 Height 单位为像素，如 100px 表示 Height 为 100 像素。</li><li>当 Width、Height 均为空，则 Width 和 Height 取贴图素材本身的 Width、Height。</li><li>当 Width 为空，Height 非空，则 Width 按比例缩放</li><li>当 Width 非空，Height 为空，则 Height 按比例缩放。</li>
   */
  Height?: string
  /**
   * 对贴图进行的操作，如图像旋转等。
   */
  ImageOperations?: Array<ImageTransform>
}

/**
 * DescribeDrmDataKey返回参数结构体
 */
export interface DescribeDrmDataKeyResponse {
  /**
   * 密钥列表，包含加密的数据密钥。
   */
  KeyList?: Array<SimpleAesEdkPair>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAigcAdvancedCustomElements请求参数结构体
 */
export interface DescribeAigcAdvancedCustomElementsRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>分页返回的起始偏移量。将返回第 Offset 到第 Offset+Limit-1 条。</p><p>默认值：0</p><p>Offset 必须是 Limit 的整数倍。</p>
   */
  Offset?: number
  /**
   * <p>分页返回的记录条数。</p><p>取值范围：[1, 300]</p><p>默认值：10</p><p>Offset 必须是 Limit 的整数倍。</p>
   */
  Limit?: number
}

/**
 * 降码率任务信息
 */
export interface ReduceMediaBitrateTask {
  /**
   * 视频处理任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 媒体文件名称。
   */
  FileName?: string
  /**
   * 媒体文件地址。
   */
  FileUrl?: string
  /**
   * 原始视频的元信息。
   */
  MetaData?: MediaMetaData
  /**
   * 降码率任务执行状态与结果。
   */
  MediaProcessResultSet?: Array<ReduceMediaBitrateMediaProcessTaskResult>
  /**
   * 任务流的优先级，取值范围为 [-10, 10]。
   */
  TasksPriority?: number
  /**
   * 任务流状态变更通知模式。
<li>Finish：只有当任务流全部执行完毕时，才发起一次事件通知；</li>
<li>None：不接受该任务流回调。</li>
   */
  TasksNotifyMode?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
}

/**
 * DescribeMediaPlayStatDetails返回参数结构体
 */
export interface DescribeMediaPlayStatDetailsResponse {
  /**
   * 播放统计数据。
   */
  PlayStatInfoSet?: Array<PlayStatInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频流配置参数
 */
export interface VideoTemplateInfo {
  /**
   * <p>视频流的编码格式，可选值：</p><li>libx264：H.264 编码；</li><li>libx265：H.265 编码；</li><li>av1：AOMedia Video 1 编码；</li><li>H.266：H.266 编码。</li><font color="red">注意：</font><li> av1，H.266 编码容器目前只支持 mp4 ；</li><li> H.266 目前只支持恒定 CRF 码率控制方式。 </li>
   */
  Codec: string
  /**
   * <p>视频帧率，取值范围：[0, 100]，单位：Hz。<br>当取值为 0，表示帧率和原始视频保持一致。</p>
   */
  Fps: number
  /**
   * <p>视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。<br>当取值为 0，表示由云点播自动设置码率。</p>
   */
  Bitrate: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>视频流宽度（或长边）的最大值，取值范围：0 和 [128, 8192]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Width?: number
  /**
   * <p>视频流高度（或短边）的最大值，取值范围：0 和 [128, 8192]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。
   */
  Height?: number
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。</li>默认值：black 。
   */
  FillType?: string
  /**
   * <p>视频恒定码率控制因子，取值范围为[1, 51]。</p><p><font color="red">注意：</font></p><li>如果指定该参数，将使用 CRF 的码率控制方式做转码（视频码率将不再生效）；</li><li>当指定视频流编码格式为 H.266 时，该字段必填，推荐值为 28；</li><li>如果没有特殊需求，不建议指定该参数。</li>
   */
  Vcrf?: number
  /**
   * <p>关键帧 I 帧之间的间隔，取值范围：0 和 [1, 100000]，单位：帧数。<br>当填 0 或不填时，系统将自动设置 gop 长度。</p>
   */
  Gop?: number
  /**
   * <p>Gop数值单位。</p><p>枚举值：</p><ul><li>frame： 表示帧数。</li><li>second： 表示秒数。</li></ul><p>默认值：frame</p>
   */
  GopUnit?: string
  /**
   * <p>当原始视频为 HDR（High Dynamic Range）时，转码输出是否依然保持 HDR。取值范围：</p><li>ON: 如果原始文件是 HDR，则转码输出保持 HDR；否则转码输出为 SDR （Standard Dynamic Range）。</li><li>OFF: 无论原始文件是 HDR 还是 SDR，转码输出均为 SDR。</li>默认值：OFF。
   */
  PreserveHDRSwitch?: string
  /**
   * <p>编码标签，仅当视频流的编码格式为 H.265 编码时有效，可选值：</p><li>hvc1 表示 hvc1 标签；</li><li>hev1 表示 hev1 标签。 </li>默认值：hvc1。
   */
  CodecTag?: string
  /**
   * <p>码率控制模式。</p><p>枚举值：</p><ul><li>VBR： Variable Bit Rate，动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。</li><li>ABR： Average Bit Rate，平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。</li><li>CBR： Constant Bit Rate，恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。</li><li>VCRF： 恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。</li></ul><p>默认值：VBR</p>
   */
  Mode?: string
  /**
   * <p>参考帧之间的B帧数，默认为自动。</p><p>取值范围：[0, 16]</p>
   */
  Bframes?: number
  /**
   * <p>分片平均时长。0或不填表示自动，将根据视频的 GOP 等特征自动选择合适的分片时长。</p><p>取值范围：[0, 10]</p><p>单位：秒</p><p>只支持转码模板，暂不支持自适应码流模板。</p>
   */
  HlsTime?: number
  /**
   * <p>视频编码标准中对允许使用哪些编码工具或特性的一组预定义组合，适用于不同场景。</p><p>枚举值：</p><ul><li>baseline： 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。</li><li>main： 主流 Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。</li><li>high： 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。</li><li>default： 随原视频自动填充。  </li></ul><p>默认值：default</p><p>仅 Codec 为 libx264 时该配置项有效。</p>
   */
  VideoProfile?: string
}

/**
 * AIGC 生视频任务信息
 */
export interface AigcVideoTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p><p>枚举值：</p><ul><li>RequestLimitExceeded： 调用超出并发限制。</li><li>InvalidParameter.VoilationContent： 输入 prompt 违反内容安全策略。</li><li>InvalidParameterValue： 参数值错误。</li><li>FailedOperation： 模型任务堆积。</li><li>InternalError： 内部错误。</li><li>InvalidParameter： 非法参数。</li><li>InvalidParameter.MediaFormat： 无效的媒体格式。</li><li>ContentModerationFailed： 内容审核未通过。</li><li>ResourceInsufficient： 资源不足。</li><li>ModelGenerateFailed： 模型生成失败。</li><li>ResourceNotFound： 资源不存在。</li><li>OperationCanceled： 操作已取消。</li><li>TaskTimeout： 任务超时。</li></ul>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 生视频任务的输入信息。</p>
   */
  Input?: AigcVideoTaskInput
  /**
   * <p>AIGC 生视频任务的输出信息。</p>
   */
  Output?: AigcVideoTaskOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 文本鉴别涉及令人反感的信息的任务控制参数。
 */
export interface PornOcrReviewTemplateInfoForUpdate {
  /**
   * 文本鉴别涉及令人反感的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人反感的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人反感的信息的任务。</li>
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
 * 音视频审核 Ocr 文字涉及令人反感的信息的任务结果类型
 */
export interface AiReviewTaskPornOcrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Ocr 文字涉及令人反感的信息的任务输入。
   */
  Input?: AiReviewPornOcrTaskInput
  /**
   * Ocr 文字音视频审核涉及令人反感的信息的任务输出。
   */
  Output?: AiReviewPornOcrTaskOutput
  /**
   * Ocr 文字音视频审核涉及令人反感的信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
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
 * DescribeWatermarkTemplates请求参数结构体
 */
export interface DescribeWatermarkTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 水印类型过滤条件，可选值：
<li>image：图片水印；</li>
<li>text：文字水印；</li>
<li>svg：SVG 水印。</li>
   */
  Type?: string
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 水印模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 返回记录条数
<li>默认值：10；</li>
<li>最大值：100。</li>
   */
  Limit?: number
}

/**
 * 去伪影（毛刺）控制信息
 */
export interface ArtifactRepairInfo {
  /**
   * 去伪影（毛刺）控制开关，可选值：
<li>ON：开启去伪影（毛刺）；</li>
<li>OFF：关闭去伪影（毛刺）。</li>
   */
  Switch: string
  /**
   * 去伪影（毛刺）类型，仅当去伪影（毛刺）控制开关为 ON 时有效，可选值：
<li>weak：轻去伪影（毛刺）；</li>
<li>strong：强去伪影（毛刺）。</li>
默认值：weak。
   */
  Type?: string
}

/**
 * CreateAigcAudioTask请求参数结构体
 */
export interface CreateAigcAudioTaskRequest {
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: number
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>指定模型特定版本号。默认使用系统当前所支持的模型稳定版本。</p>
   */
  ModelVersion?: string
  /**
   * <p>指定场景，目前支持sfx（音效）、music（音乐）。</p>
   */
  SceneType?: string
  /**
   * <p>生成音频的描述</p>
   */
  Prompt?: string
  /**
   * <p>参考视频信息</p>
   */
  VideoInfos?: Array<AigcAudioReferenceVideoInfo>
  /**
   * <p>参考图片信息</p>
   */
  ImageInfos?: Array<AigcAudioReferenceImageInfo>
  /**
   * <p>传入参考音频信息。</p><p>比如传入音频生成音乐时需要传入。</p>
   */
  AudioInfos?: Array<AigcAudioReferenceAudioInfo>
  /**
   * <p>输出参数</p>
   */
  OutputConfig?: AigcAudioOutputConfig
  /**
   * <p>用于传入一些模型需要的特殊场景参数，Json格式序列化成字符串。<br>示例：<br>{"camera_control":{"type":"simple"}}</p>
   */
  AdditionalParameters?: string
}

/**
 * 对视频截图做封面任务输入参数类型
 */
export interface CoverBySnapshotTaskInput {
  /**
   * 指定时间点截图模板 ID。
   */
  Definition: number
  /**
   * 截图方式。包含：
<li>Time：依照时间点截图</li>
<li>Percent：依照百分比截图</li>
   */
  PositionType: string
  /**
   * 截图位置：
<li>对于依照时间点截图，该值表示指定视频第几秒的截图作为封面</li>
<li>对于依照百分比截图，该值表示使用视频百分之多少的截图作为封面</li>
   */
  PositionValue: number
  /**
   * 水印列表，支持多张图片或文字水印，最大可支持 10 张。
   */
  WatermarkSet?: Array<WatermarkInput>
}

/**
 * DescribeMediaProcessUsageData请求参数结构体
 */
export interface DescribeMediaProcessUsageDataRequest {
  /**
   * 起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 结束日期，需大于等于起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 查询视频处理任务类型，目前支持的任务类型包括：
<li> Transcoding: 普通转码</li>
<li> Transcoding-TESHD: 极速高清转码</li>
<li> Editing: 视频编辑</li>
<li> Editing-TESHD: 极速高清视频编辑</li>
<li> AdaptiveBitrateStreaming: 自适应码流</li>
<li> ContentAudit: 内容审核</li>
<li> ContentRecognition: 内容识别</li>
<li> RemoveWatermark: 去除水印</li>
<li> ExtractTraceWatermark: 提取水印</li>
<li> AddTraceWatermark: 添加水印</li>
<li> RebuildMedia: 音画质重生</li>
<li> QualityInspect: 音画质检测</li>
<li> VideoHighlight: 视频智能集锦</li>
<li> VideoTag: 视频智能标签</li>
<li> VideoClassification:  视频智能分类</li>
<li> VideoCover: 视频智能封面</li>
<li> VideoSegment: 视频智能拆条</li>
<li> VideoProduce: 视频制作</li>
<li> MediaCast: 媒体转推</li>
<li>Transcode: 转码，包含普通转码、极速高清和视频编辑（不推荐使用）</li>
<li>VoiceTranslation: 语音翻译</li>
<li>JITTranscoding: 即时转码</li>
<li>VideoSnapshot: 视频截图</li>
<li>JITEncryption: 即时加密</li>
<li>MediaEnhancement: 音视频增强</li>
<li>ImageCompression: 图片压缩</li>
<li>ImageEnhancement: 图片增强</li>
<li>ImageSuperResolution: 图片超分</li>
<li>ImageAdvanceCompression: 图片高级压缩</li>
<li>ImageUnderstanding: 图片理解</li>
<li>AddTraceWatermark: 添加溯源水印</li>
<li>AddBlindWatermark: 添加盲水印</li>
<li>AddNagraWatermark: 添加NAGRA数字水印</li>
<li>ExtractTraceWatermark: 提取溯源水印</li>
<li>ExtractBlindWatermark: 提取盲水印</li>
<li>ExtractNagraWatermark: 提取NAGRA数字水印</li>

   */
  Type?: string
}

/**
 * 音画质重生任务的输入。
 */
export interface RebuildMediaTaskInput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 起始偏移时间，单位：秒，不填表示从视频开始截取。
   */
  StartTimeOffset?: number
  /**
   * 结束偏移时间，单位：秒，不填表示截取到视频末尾。
   */
  EndTimeOffset?: number
  /**
   * 音画质重生模板号。
   */
  Definition?: number
  /**
   * 画质修复控制参数。
   */
  RepairInfo?: RepairInfo
  /**
   * 智能插帧控制参数。
   */
  VideoFrameInterpolationInfo?: VideoFrameInterpolationInfo
  /**
   * 画面超分控制参数。
   */
  SuperResolutionInfo?: SuperResolutionInfo
  /**
   * 高动态范围类型控制参数。
   */
  HDRInfo?: HDRInfo
  /**
   * 视频降噪控制参数。
   */
  VideoDenoiseInfo?: VideoDenoiseInfo
  /**
   * 音频降噪控制参数。
   */
  AudioDenoiseInfo?: AudioDenoiseInfo
  /**
   * 色彩增强控制参数。
   */
  ColorInfo?: ColorEnhanceInfo
  /**
   * 细节增强控制参数。
   */
  SharpInfo?: SharpEnhanceInfo
  /**
   * 人脸增强控制参数。
   */
  FaceInfo?: FaceEnhanceInfo
  /**
   * 低光照控制参数。
   */
  LowLightInfo?: LowLightEnhanceInfo
  /**
   * 去划痕控制参数。
   */
  ScratchRepairInfo?: ScratchRepairInfo
  /**
   * 去伪影（毛刺）控制参数。
   */
  ArtifactRepairInfo?: ArtifactRepairInfo
  /**
   * 音画质重生输出目标参数。
   */
  TargetInfo?: RebuildMediaTargetInfo
}

/**
 * 图片处理模板， 最多支持三次操作。例如：裁剪-缩略-裁剪。
 */
export interface ImageProcessingTemplate {
  /**
   * 图片处理模板唯一标识。
   */
  Definition?: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 图片处理模板名称。
   */
  Name?: string
  /**
   * 模板描述信息。
   */
  Comment?: string
  /**
   * 图片处理操作数组，操作将以数组顺序执行。
<li>长度限制：3。</li>
   */
  Operations?: Array<ImageOperation>
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
}

/**
 * AIGC 混元 3D 任务的输出信息。
 */
export interface AigcHunyuan3DTaskOutput {
  /**
   * <p>AIGC 混元 3D 任务的输出文件信息。</p>
   */
  FileInfos?: Array<AigcHunyuan3DTaskOutputFileInfo>
}

/**
 * 用户自定义音视频审核任务控制参数
 */
export interface UserDefineConfigureInfo {
  /**
   * 用户自定义人物音视频审核控制参数。
   */
  FaceReviewInfo?: UserDefineFaceReviewTemplateInfo
  /**
   * 用户自定义语音音视频审核控制参数。
   */
  AsrReviewInfo?: UserDefineAsrTextReviewTemplateInfo
  /**
   * 用户自定义文本音视频审核控制参数。
   */
  OcrReviewInfo?: UserDefineOcrTextReviewTemplateInfo
}

/**
 * 音画质检测的LLM大模型AIGC质量检测结果。
 */
export interface QualityInspectLLMDetectionReport {
  /**
   * <p>检测结果数量。</p>
   */
  ResultCount?: number
  /**
   * <p>各检测项结果列表。</p>
   */
  ResultSet?: Array<QualityInspectLLMDetectionResultItem>
}

/**
 * 视频画面噪点检测的控制参数。
 */
export interface NoiseConfigureInfoForUpdate {
  /**
   * 视频画面噪点检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * 直播录制信息
 */
export interface LiveRecordInfo {
  /**
   * <p>直播录制域名</p>
   */
  Domain?: string
  /**
   * <p>直播录制Path</p>
   */
  Path?: string
  /**
   * <p>直播录制流 ID。</p>
   */
  StreamId?: string
  /**
   * <p>录制起始时间，使用  <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  RecordStartTime?: string
  /**
   * <p>录制结束时间，使用  <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  RecordEndTime?: string
}

/**
 * DescribeAigcQuotas请求参数结构体
 */
export interface DescribeAigcQuotasRequest {
  /**
   * <p><strong>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</strong></p>
   */
  SubAppId: number
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li><li>Text： AIGC 生文任务</li></ul>
   */
  QuotaType: string
  /**
   * <p>仅当QuotaType=Text时有效，用于选择需要进行配额限制ApiToken</p>
   */
  ApiToken?: string
  /**
   * <p>分页返回的记录条数，将返回第 Offset 到第 Offset+Limit-1 条。<br>填 0 或不填时默认返回 10 条。</p><p>取值范围：[0, 100]</p><p>默认值：10</p>
   */
  Limit?: number
  /**
   * <p>分页返回的起始偏移量，默认值：0。将返回第 Offset 到第 Offset+Limit-1 条。</p><p>默认值：0</p>
   */
  Offset?: number
}

/**
 * 视频拆条片段。
 */
export interface AiRecognitionTaskSegmentSegmentItem {
  /**
   * 文件 ID。仅当处理的是点播文件并且拆条生成的子片段为点播文件时有效。
   */
  FileId?: string
  /**
   * 视频拆条片段 Url。
   */
  SegmentUrl?: string
  /**
   * 拆条片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 拆条片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 拆条片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 拆条封面图片 Url。
   */
  CovImgUrl?: string
  /**
   * 特殊字段，请忽略。
   */
  SpecialInfo?: string
}

/**
 * 取回视频任务信息
 */
export interface RestoreMediaTask {
  /**
   * 文件ID。
   */
  FileId?: string
  /**
   * 文件原始存储类型。
   */
  OriginalStorageClass?: string
  /**
   * 文件目标存储类型。对于临时取回，目标存储类型与原始存储类型相同。
   */
  TargetStorageClass?: string
  /**
   * 取回模式，取值：
<li>Expedited：极速模式</li>
<li>Standard：标准模式</li>
<li>Bulk：批量模式</li>
   */
  RestoreTier?: string
  /**
   * 临时取回副本有效期，单位：天。对于永久取回，取值为0。
   */
  RestoreDay?: number
  /**
   * 该字段已废弃。
   * @deprecated
   */
  Status?: number
  /**
   * 该字段已废弃。
   * @deprecated
   */
  Message?: string
}

/**
 * 音视频审核 Ocr 文字涉及令人反感的信息的任务输入参数类型
 */
export interface AiReviewPornOcrTaskInput {
  /**
   * 鉴别涉及令人反感的信息的模板 ID。
   */
  Definition?: number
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
 * CreateSuperPlayerConfig返回参数结构体
 */
export interface CreateSuperPlayerConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 输出的媒体文件信息。
 */
export interface ComposeMediaOutput {
  /**
   * 文件名称，最长 64 个字符。
   */
  FileName: string
  /**
   * 描述信息，最长 128 个字符。
   */
  Description?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
  /**
   * 封装格式，可选值：mp4、mp3。其中，mp3 为纯音频文件。
   */
  Container?: string
  /**
   * 输出的视频信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoStream?: OutputVideoStream
  /**
   * 输出的音频信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioStream?: OutputAudioStream
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值：0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值：0。
   */
  RemoveAudio?: number
}

/**
 * AIGC 混元 3D 任务的输入。
 */
export interface AigcHunyuan3DTaskInput {
  /**
   * <p>指定模型版本。</p><p>枚举值：</p><ul><li>3.1： 混元 v3.1 系列。</li><li>3.6： 混元 v3.6 旗舰版，支持 1000 至 2000000 面，纹理支持 2k/4k/8k（默认 4k）。</li><li>3.6-flash： 混元 v3.6 极速版，支持 1000 至 2000000 面，纹理支持 2k/4k（默认 2k），生成速度约为旗舰版 1/3。</li></ul><p>默认值：3.1</p>
   */
  ModelVersion?: string
  /**
   * <p>生成 3D 的参考图片信息。</p>
   */
  ImageInfos?: Array<AigcHunyuan3DReferenceImageInfo>
  /**
   * <p>用于生成 3D 模型的多视角图片信息。</p><p>数组长度必须在2-8之间，且必须包含 front 视角。</p>
   */
  MultiViewImageInfos?: Array<AigcHunyuan3DMultiViewImageInfo>
  /**
   * <p>生成 3D 模型的提示词。</p>
   */
  Prompt?: string
  /**
   * <p>生成类型。</p><p>枚举值：</p><ul><li>Normal： 生成完整 3D 资产（几何 + 纹理）；</li><li>Geometry： 只生成几何体（无纹理，输出速度更快）；</li><li>Texture： 只生成纹理（需要填写 MeshInfos）</li></ul>
   */
  GenerateType?: string
  /**
   * <p>用于生成 3D 模型的参考 3D 模型。</p>
   */
  MeshInfos?: Array<AigcHunyuan3DMeshInfo>
  /**
   * <p>是否开启输出 PBR 材质。</p><p>枚举值：</p><ul><li>Enabled： 开启；</li><li>Disabled： 关闭。</li></ul>
   */
  EnablePBR?: string
  /**
   * <p>面片数。仅 GenerateType 取值为 Normal  和 Geometry 时生效。</p>
   */
  FaceCount?: number
  /**
   * <p>是否保留 UV 展开。</p><p>枚举值：</p><ul><li>Enabled： 保留；</li><li>Disabled： 不保留。</li></ul>
   */
  KeepUV?: string
  /**
   * <p>结果格式。除默认返回的 obj 和 glb 外，附加输出的一种格式。</p><p>枚举值：</p><ul><li>FBX： FBX 格式文件。</li></ul>
   */
  ResultFormat?: string
  /**
   * <p>随机种子，同一 Seed 输入下结果可复现。</p>
   */
  Seed?: number
  /**
   * <p>风格控制词。</p>
   */
  Style?: string
  /**
   * <p>任务的输出媒体文件配置。</p>
   */
  OutputConfig?: AigcHunyuan3DOutputConfig
  /**
   * <p>是否按 FaceCount 强制生成面数。</p><p>枚举值：</p><ul><li>Enabled： 强制。</li><li>Disabled： 不强制。</li></ul><p>默认值：Disabled</p><p>支持范围：3.6 / 3.6-flash 的 Normal（text2gen / image2gen / views2gen）与 Geometry（text2geometry / image2geometry / views2geometry）场景；3.1 与 Texture 场景不生效。</p>
   */
  FaceStrictMode?: string
  /**
   * <p>纹理贴图偏好，是否优先减少接缝。</p><p>枚举值：</p><ul><li>Enabled： 优先减少接缝。</li><li>Disabled： 优先保留细节。</li></ul><p>默认值：Disabled</p><p>支持范围：3.6 / 3.6-flash 的 Normal（text2gen / image2gen / views2gen）与 Texture（image2texture / views2texture）场景；Geometry 场景不生效。</p>
   */
  SeamLess?: string
  /**
   * <p>纹理贴图分辨率，可选值：2k、4k、8k。支持范围：3.6 支持 2k/4k/8k，默认 4k；3.6-flash 支持 2k/4k，默认 2k，不支持 8k。仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexRes?: string
  /**
   * <p>纹理贴图格式，可选值：png、jpeg、jpg、webp，默认 jpeg。支持范围：仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  TexFmt?: string
  /**
   * <p>是否将输入图中的光照效果烘焙到贴图。</p><p>枚举值：</p><ul><li>Enabled： 保留原图光影。</li><li>Disabled： 去除光照生成固有色贴图。</li></ul><p>默认值：Disabled</p><p>支持范围：仅 3.6 / 3.6-flash 的 Normal 与 Texture 场景支持；Geometry 场景不生效。</p>
   */
  BakeLighting?: string
  /**
   * <p>AO（环境光遮蔽）强度。</p><p>取值范围：[0, 1]</p><p>默认值：0</p><p>支持范围：3.6 为 views2gen（Normal）与 views2texture；3.6-flash 为 text2gen / image2gen / views2gen（Normal）与 image2texture / views2texture。Geometry 及其他模型不生效。</p>
   */
  AoStrength?: number
  /**
   * <p>是否额外输出 RMA 贴图。</p><p>枚举值：</p><ul><li>Enabled： 输出。</li><li>Disabled： 不输出。</li></ul><p>默认值：Disabled</p><p>支持范围：仅 3.6 / 3.6-flash 的 image2texture / views2texture 支持；其他模型不生效。</p>
   */
  AddRma?: string
  /**
   * <p>业务自定义水印内容，生成在图片右下角。去除换行和空格后最多 16 个字符。支持范围：3.6 / 3.6-flash 的 gen（Normal：text2gen / image2gen / views2gen）、text2geometry 及 image2texture / views2texture；image2geometry / views2geometry 不支持。</p>
   */
  Footnote?: string
}

/**
 * CreateEnhanceMediaTemplate返回参数结构体
 */
export interface CreateEnhanceMediaTemplateResponse {
  /**
   * 音画质重生模板 ID。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒资智能知识库信息
 */
export interface KnowledgeBasesInfo {
  /**
   * <p>当前媒资当导入的知识库列表</p>
   */
  Bases?: Array<string>
  /**
   * <p>知识库中媒体分析信息</p>
   */
  KnowledgeAnalysisInfos?: Array<KnowledgeAnalysisInfo>
  /**
   * <p>当前媒资当导入的知识库列表，以及使用的解析模板等详细信息</p>
   */
  KnowledgeBaseDetails?: Array<KnowledgeBaseDetail>
}

/**
 * DeleteReviewTemplate返回参数结构体
 */
export interface DeleteReviewTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DNS解析验证信息
 */
export interface DNSVerifyInfo {
  /**
   * 子解析。
   */
  SubDomain?: string
  /**
   * 解析值。
   */
  Record?: string
  /**
   * 解析类型。
   */
  RecordType?: string
}

/**
 * 视频转动图结果信息
 */
export interface MediaAnimatedGraphicsItem {
  /**
   * 转动图的文件地址。
   */
  Url?: string
  /**
   * 转动图模板 ID，参见[转动图参数模板](https://cloud.tencent.com/document/product/266/33481#.3Cspan-id-.3D-.22zdt.22.3E.3C.2Fspan.3E.E8.BD.AC.E5.8A.A8.E5.9B.BE.E6.A8.A1.E6.9D.BF)。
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
 * 语音翻译的输入。
 */
export interface AiRecognitionTaskAsrTranslateResultInput {
  /**
   * 语音翻译模板 ID。
   */
  Definition?: number
}

/**
 * 全景录制信息
 */
export interface WebPageRecordInfo {
  /**
   * 全景录制地址。
   */
  RecordUrl?: string
  /**
   * 全景录制任务 ID。
   */
  RecordTaskId?: string
}

/**
 * DescribeCDNUsageData返回参数结构体
 */
export interface DescribeCDNUsageDataResponse {
  /**
   * <p>时间粒度，单位：分钟。</p>
   */
  DataInterval?: number
  /**
   * <p>CDN 统计数据。</p>
   */
  Data?: Array<StatDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 场景化 AIGC 生成视频任务的输出。
 */
export interface SceneAigcVideoTaskOutput {
  /**
   * AIGC 生视频任务的输出文件信息。
   */
  FileInfos?: Array<SceneAigcImageTaskOutputFileInfo>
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * <b>关键词应用场景，可选值：</b>
1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；
2. Recognition.Asr：通过音频识别技术，进行内容识别；
3. Review.Ocr：通过光学字符识别技术，进行不适宜的内容识别；
4. Review.Asr：通过音频识别技术，进行不适宜的内容识别；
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
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 编辑视频任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 视频编辑任务的输入。
   */
  Input?: EditMediaTaskInput
  /**
   * 视频编辑任务的输出。
   */
  Output?: EditMediaTaskOutput
  /**
   * 输出视频的元信息。
   */
  MetaData?: MediaMetaData
  /**
   * 任务类型为 Procedure 的任务 ID。若发起[编辑视频](https://cloud.tencent.com/document/api/266/34783)任务时指定了任务流模板(ProcedureName)，当该任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。
   */
  ProcedureTaskId?: string
  /**
   * 任务类型为 ReviewAudioVideo 的任务 ID。若发起[编辑视频](https://cloud.tencent.com/document/api/266/34783)任务时指定了任务流模板(ProcedureName)，当该任务流模板指定了 ReviewAudioVideoTask 时，发起该任务。
   */
  ReviewAudioVideoTaskId?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * CreateJustInTimeTranscodeTemplate返回参数结构体
 */
export interface CreateJustInTimeTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 即时转码水印模板配置。
 */
export interface WatermarkConfigureData {
  /**
   * 是否启用水印。可取值：
<li>ON：表示启用水印；</li>
<li>OFF：表示关闭水印。</li>
   */
  Switch?: string
  /**
   * 水印 Url。
   */
  Url?: string
  /**
   * 水印的宽度。
<li>字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
   */
  Width?: string
  /**
   * 水印的高度。
<li>字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
   */
  Height?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%。
   */
  YPos?: string
}

/**
 * DeleteMedia返回参数结构体
 */
export interface DeleteMediaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DeleteHeadTailTemplate请求参数结构体
 */
export interface DeleteHeadTailTemplateRequest {
  /**
   * 片头片尾模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 大模型解析人脸识别配置
 */
export interface LLMComprehendFaceRecognition {
  /**
   * <p>人脸识别任务开关</p><p>枚举值：</p><ul><li>ON： 开启智能人脸识别任务</li><li>OFF： 关闭智能人脸识别任务</li></ul><p>默认值：OFF</p>
   */
  Switch: string
  /**
   * <p>人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果</p><p>取值范围：[0, 100]</p><p>默认值：95</p>
   */
  Score?: number
  /**
   * <p>默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。</p><p>枚举值：</p><ul><li>entertainment： 娱乐明星</li><li>sport： 体育明星</li><li>politician： 政治人物</li></ul>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * <p>用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。 </p><p>入参限制：标签个数最多 100 个，每个标签长度最多 16 个字符。</p>
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * <p>人物库选择</p><p>枚举值：</p><ul><li>Default： 使用默认人物库</li><li>UserDefine： 使用用户自定义人物库</li><li>All： 同时使用默认人物库和用户自定义人物库</li></ul><p>默认值：All</p>
   */
  FaceLibrary?: string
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiAnalysisTaskTagOutput
  /**
   * 智能标签任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 智能标签任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 智能标签任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * SearchMedia返回参数结构体
 */
export interface SearchMediaResponse {
  /**
   * <p>符合搜索条件的记录总数。</p><li>最大值：5000。当命中记录数超过5000时，该字段将返回 5000，而非实际命中总数。</li>
   */
  TotalCount?: number
  /**
   * <p>媒体文件信息列表。</p>
   */
  MediaInfoSet?: Array<MediaInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * DescribeAigcApiTokens请求参数结构体
 */
export interface DescribeAigcApiTokensRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 智能去除水印任务的输出。
 */
export interface RemoveWaterMarkTaskOutput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 文件类型，例如 mp4、mp3 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 文件名称，最长 64 个字符。
   */
  MediaName?: string
  /**
   * 元信息。包括大小、时长、视频流信息、音频流信息等。
   */
  MetaData?: MediaMetaData
}

/**
 * ModifyMediaStorageClass请求参数结构体
 */
export interface ModifyMediaStorageClassRequest {
  /**
   * 媒体文件唯一标识列表，最大长度：100。
   */
  FileIds: Array<string>
  /**
   * 目标存储类型。可选值有：
<li> STANDARD：标准存储。</li>
<li> STANDARD_IA：低频存储。</li>
<li> ARCHIVE：归档存储。</li>
<li> DEEP_ARCHIVE：深度归档存储。</li>
   */
  StorageClass: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 取回模式。当文件的存储类型从归档或深度归档转换为标准存储时，需要指定取回（也称为解冻）操作的模式，具体说明请参考[数据取回及取回模式](https://cloud.tencent.com/document/product/266/56196#retake)。
当媒体文件目前的存储类型为归档存储时，有以下取值：
<li>Expedited：极速模式。</li>
<li>Standard：标准模式。</li>
<li>Bulk：批量模式。</li>
当媒体文件目前的存储类型为深度归档存储时，有以下取值：
<li>Standard：标准模式。</li>
<li>Bulk：批量模式。</li>
   */
  RestoreTier?: string
}

/**
 * 智能标签结果信息
 */
export interface AiAnalysisTaskTagOutput {
  /**
   * 视频智能标签列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 TagSetFileUrl 对应的文件中获取。
   */
  TagSet: Array<MediaAiAnalysisTagItem>
  /**
   * 视频智能标签列表文件 URL。文件的内容为 JSON，数据结构与 TagSet 字段一致。 （文件不会永久存储，到达 TagSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  TagSetFileUrl: string
  /**
   * 视频智能标签列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  TagSetFileUrlExpireTime: string
}

/**
 * 视频画面马赛克检测的控制参数。
 */
export interface MosaicConfigureInfo {
  /**
   * 视频画面马赛克检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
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
 * 智能精彩片段结果信息
 */
export interface AiAnalysisTaskHighlightOutput {
  /**
   * 视频智能精彩片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 HighlightSetFileUrl 对应的文件中获取。
   */
  HighlightSet: Array<MediaAiAnalysisHighlightItem>
  /**
   * 视频智能精彩片段列表文件 URL。文件的内容为 JSON，数据结构与 HighlightSet 字段一致。 （文件不会永久存储，到达 HighlightSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  HighlightSetFileUrl: string
  /**
   * 视频智能精彩片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  HighlightSetFileUrlExpireTime: string
}

/**
 * DescribeRebuildMediaTemplates请求参数结构体
 */
export interface DescribeRebuildMediaTemplatesRequest {
  /**
   * 视频重生模板列表。
   */
  Definitions?: Array<number | bigint>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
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
 * 图片审核片段。
 */
export interface ReviewImageSegmentItem {
  /**
   * 嫌疑片段涉及令人反感的信息的分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段鉴别涉及违规信息的结果建议，取值范围：
<li>review：疑似违规，建议复审；</li>
<li>block：确认违规，建议封禁。</li>
   */
  Suggestion?: string
  /**
   * 嫌疑片段最可能的违规的标签，取值范围：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Ad：广告；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂。</li>
   */
  Label?: string
  /**
   * 违规子标签。
   */
  SubLabel?: string
  /**
   * 嫌疑片段违禁的形式，取值范围：
<li>Image：画面上的人物或图标；</li>
<li>OCR：画面上的文字。</li>
   */
  Form?: string
  /**
   * 嫌疑人物、图标或文字出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 当 Form 为 OCR 时有效，表示识别出来的 OCR 文本内容。
   */
  Text?: string
  /**
   * 当 Form 为 OCR 时有效，表示嫌疑片段命中的违规关键词列表。
   */
  KeywordSet?: Array<string>
}

/**
 * CreateCLSTopic返回参数结构体
 */
export interface CreateCLSTopicResponse {
  /**
   * 日志主题 ID。
   */
  TopicId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VideoDepthEstimation请求参数结构体
 */
export interface VideoDepthEstimationRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * 输入视频地址，必填。支持三种形态，按前缀自动识别：
vod://{FileId} —— 引用当前账号下的 VOD 媒资。要求媒资存在且未处于禁用状态，否则将报参数错误。源文件不受影响。
http(s)://... —— 公网可下载的视频地址，长度不超过 8182 字符。
data:{mime};base64,{payload} —— Base64 内联媒体，适合小体积素材。解码后大小上限 20 MB，mime 须为视频容器类型（如 video/mp4、video/quicktime）。
   */
  Url?: string
  /**
   * 输出存储配置。不传时为临时存储。
   */
  OutputConfig?: VideoDepthEstimationOutputConfig
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * CreateRoundPlay返回参数结构体
 */
export interface CreateRoundPlayResponse {
  /**
   * 轮播播单唯一标识。
   */
  RoundPlayId?: string
  /**
   * 轮播播放地址。
   */
  Url?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕信息输入参数。
 */
export interface MediaSubtitleInput {
  /**
   * 字幕名字，长度限制：64 个字符。
   */
  Name: string
  /**
   * 字幕语言。常见的取值如下：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>vi：越南语；</li>
<li>ms：马来语；</li>
<li>th：泰语；</li>
<li>pt：葡萄牙语；</li>
<li>tr：土耳其语；</li>
<li>ar：阿拉伯语；</li>
<li>es：西班牙语；</li>
<li>hi：印地语；</li>
<li>fr：法语。</li>
其他取值参考 [RFC5646](https://tools.ietf.org/html/rfc5646)
   */
  Language: string
  /**
   * 字幕格式。取值范围如下：
<li>vtt</li>
   */
  Format: string
  /**
   * 字幕内容，进行 [Base64](https://tools.ietf.org/html/rfc4648) 编码后的字符串。
   */
  Content: string
  /**
   * 字幕的唯一标识。长度不能超过16个字符，可以使用大小写字母、数字、下划线（_）或横杠（-）。不能与媒体文件中现有字幕的唯一标识重复。
   */
  Id?: string
}

/**
 * 文件验证信息
 */
export interface FileVerifyInfo {
  /**
   * 文件验证 URL 指引。
   */
  FileVerifyUrl?: string
  /**
   * 文件校验域名列表。
   */
  FileVerifyDomains?: Array<string>
  /**
   * 文件校验文件名。
   */
  FileVerifyName?: string
}

/**
 * 人脸增强控制
 */
export interface FaceEnhanceInfo {
  /**
   * 人脸增强控制开关，可选值：
<li>ON：开启人脸增强；</li>
<li>OFF：关闭人脸增强。</li>
   */
  Switch: string
  /**
   * 人脸增强强度，仅当人脸增强控制开关为 ON 时有效，取值范围：0.0~1.0。
默认：0.0。
   */
  Intensity?: number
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
   * <p>边缘采样步数</p><p>取值范围：[1, 10]</p><p>默认值：5</p>
   */
  EdgeSamplingStep?: number
  /**
   * <p>边缘扩展步数</p><p>默认值：5</p>
   */
  EdgeExpansionStep?: number
  /**
   * <p>边缘融合强度</p><p>取值范围：[0.0, 1.0]</p><p>默认值：0.5</p>
   */
  EdgeBlendingIntensity?: number
}

/**
 * 图片画面审核涉及令人反感的信息的任务结果类型
 */
export interface PornImageResult {
  /**
   * 鉴别涉及令人反感的信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 鉴别涉及令人反感的信息的结果建议，取值范围：
<li>pass；</li>
<li>review；</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 鉴别涉及令人反感的信息的结果标签，取值范围：
<li>porn：色情；</li>
<li>sexy：性感；</li>
<li>vulgar：低俗；</li>
<li>intimacy：亲密行为。</li>
   */
  Label?: string
}

/**
 * ProcessImage返回参数结构体
 */
export interface ProcessImageResponse {
  /**
   * 图片内容智能识别任务结果。
   */
  ContentReviewResultSet?: Array<ContentReviewResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ProcessImage请求参数结构体
 */
export interface ProcessImageRequest {
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符。本接口要求媒体文件必须是图片格式。
   */
  FileId: string
  /**
   * 操作类型。现在仅支持填 ContentReview，表示内容智能识别。
   */
  Operation: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片内容智能识别参数，当 Operation 为 ContentReview 时该字段有效。
   */
  ContentReviewInput?: ImageContentReviewInput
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
export interface MPSEraseArea {
  /**
   * <p>区域左上角X坐标。 如当Unit取1即使用百分比单位时，0.05表示区域左上角离整个画面左上角的横向距离为画面宽度的5%。</p>
   */
  LeftTopX: number
  /**
   * <p>区域左上角Y坐标。 如当Unit取1即使用百分比单位时，0.1表示区域左上角离整个画面左上角的纵向距离为画面高度的10%。</p>
   */
  LeftTopY: number
  /**
   * <p>区域右下角X坐标。 如当Unit取1即使用百分比单位时，0.75表示区域右下角离整个画面左上角的横向距离为画面宽度的75%。</p>
   */
  RightBottomX: number
  /**
   * <p>区域右下角Y坐标。 如当Unit取1即使用百分比单位时，0.9表示区域右下角离整个画面左上角的纵向距离为画面高度的90%。</p>
   */
  RightBottomY: number
  /**
   * <p>坐标单位 - 1 百分比 - 2 像素值</p>
   */
  Unit: number
}

/**
 * 自适应码流任务信息。
 */
export interface ComplexAdaptiveDynamicStreamingTask {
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
   * 自适应码流任务的执行状态与结果，每个元素对应一个自适应码流模板。
   */
  ComplexAdaptiveDynamicStreamingTaskResultSet?: Array<ComplexAdaptiveDynamicStreamingTaskResult>
}

/**
 * ModifyMediaInfo返回参数结构体
 */
export interface ModifyMediaInfoResponse {
  /**
   * <p>新的视频封面 URL。</p><ul><li>注意：仅当请求携带 CoverData 时此返回值有效。 *</li></ul>
   */
  CoverUrl?: string
  /**
   * <p>新增的字幕信息。</p>
   */
  AddedSubtitleSet?: Array<MediaSubtitleItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLLMComprehendTemplates返回参数结构体
 */
export interface DescribeLLMComprehendTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>大模型解析模板详情列表。</p>
   */
  LLMComprehendTemplateSet?: Array<LLMComprehendTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyReviewTemplate请求参数结构体
 */
export interface ModifyReviewTemplateRequest {
  /**
   * 审核模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 需要返回的违规标签列表，可选值为：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂；</li>
<li>Ad：广告；</li>
<li>Moan：娇喘。</li>

注意：不填表示不更新。
   */
  Labels?: Array<string>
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiRecognitionTaskOcrFullTextResultOutput
  /**
   * 文本全文识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 文本全文识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 文本全文识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeCLSTopics返回参数结构体
 */
export interface DescribeCLSTopicsResponse {
  /**
   * 日志主题总数量。
   */
  TotalCount?: number
  /**
   * 日志主题列表。
   */
  Topics?: Array<CLSTopicInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频拆条的结果文件输出。
 */
export interface SplitMediaOutputConfig {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 输出文件格式，可选值：mp4、hls。默认是 mp4。
   */
  Type?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * ModifyProcessImageAsyncTemplate返回参数结构体
 */
export interface ModifyProcessImageAsyncTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MPS 具体子任务查询结果类型。
 */
export interface MPSSubTaskResult {
  /**
   * 任务类型。MPS 的 WorkflowTask 结构中的具体子任务类型。取值：
<li>MediaProcess.Transcode：音视频转码任务。</li>
<li>AiAnalysis.DeLogo：智能擦除任务。</li>
<li>AiAnalysis.ClassificationTask：智能分类任务。</li>
<li>AiAnalysis.CoverTask：智能封面任务。</li>
<li>AiAnalysis.TagTask：智能标签任务。</li>
<li>AiAnalysis.FrameTagTask：智能按帧标签任务。</li>
<li>AiAnalysis.HighlightTask：智能高光任务。</li>
<li>AiAnalysis.SegmentTask：智能拆条任务。</li>
<li>AiAnalysis.HeadTailTask：智能片头片尾任务。</li>
<li>AiAnalysis.DescriptionTask：智能摘要任务。</li>
<li>AiAnalysis.HorizontalToVerticalTask：智能横转竖任务。</li>
<li>AiAnalysis.DubbingTask：智能译制任务。</li>
<li>AiAnalysis.VideoRemakeTask：智能去重任务。</li>
<li>AiAnalysis.VideoComprehensionTask：视频理解任务。</li>
<li>SmartSubtitle.AsrFullTextTask：智能语音全文识别任务。</li>
<li>SmartSubtitle.TransTextTask：	翻译结果。</li>
<li>SmartSubtitle.PureSubtitleTransTask：返回纯字幕文件翻译结果。</li>
<li>SmartSubtitle.OcrFullTextTask：智能文字提取字幕任务。</li>
<li>SmartErase：智能擦除任务。</li>

   */
  TaskType?: string
  /**
   * 任务状态。有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码。返回0时成功，其他值为失败。
   */
  ErrCode?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * MPS 视频处理任务输入。该字段对应 MPS 任务返回中的 Input 结果，以 JSON 格式返回。
   */
  Input?: string
  /**
   * MPS 视频处理任务输出。
   */
  Output?: MPSTaskOutput
}

/**
 * CloneVoiceSync返回参数结构体
 */
export interface CloneVoiceSyncResponse {
  /**
   * <p>克隆得到的音色</p>
   */
  VoiceId?: string
  /**
   * <p>试听音频</p>
   */
  DemoAudio?: string
  /**
   * <p>拓展信息</p>
   */
  ExtInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频拆条任务输入信息
 */
export interface SplitMediaTaskInput {
  /**
   * 视频的 ID。
   */
  FileId?: string
  /**
   * 视频拆条起始的偏移时间，单位：秒。
<li>不填或填0，表示转码后的视频从原始视频的起始位置开始；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频从原始视频的第 n 秒位置开始；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频从原始视频结束 n 秒前的位置开始。</li>
   */
  StartTimeOffset?: number
  /**
   * 视频拆条结束的偏移时间，单位：秒。
<li>不填或填0，表示转码后的视频持续到原始视频的末尾终止；</li>
<li>当数值大于0时（假设为 n），表示转码后的视频持续到原始视频第 n 秒时终止；</li>
<li>当数值小于0时（假设为 -n），表示转码后的视频持续到原始视频结束 n 秒前终止。</li>
   */
  EndTimeOffset?: number
  /**
   * [任务流](https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E6.B5.81)名称，如果要对生成的新视频执行任务流时填写。
   */
  ProcedureName?: string
  /**
   * 视频拆条输出信息。
   */
  OutputConfig?: SplitMediaOutputConfig
}

/**
 * ImportMediaKnowledge返回参数结构体
 */
export interface ImportMediaKnowledgeResponse {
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
 * RestoreMedia返回参数结构体
 */
export interface RestoreMediaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片理解信息项。
 */
export interface ImageUnderstandingItem {
  /**
   * 模板id。
   */
  Definition?: number
  /**
   * 任务输出文件。
   */
  OutputFile?: Array<MPSOutputFileInfo>
}

/**
 * AIGC 混元 3D 任务的输出文件信息。
 */
export interface AigcHunyuan3DTaskOutputFileInfo {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li> 默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 OBJ、GLB、FBX 等。</p>
   */
  FileType?: string
  /**
   * <p>输出文件地址。</p>
   */
  FileUrl?: string
  /**
   * <p>输出文件预览地址。</p><p>无文件预览地址时为空。</p>
   */
  PreviewFileUrl?: string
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
   * <p>模型名，不填默认为MiniMax模型。</p> 枚举值： <ul><li>MiniMax </li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 创建 AIGC 声音复刻输出信息。
 */
export interface CreateAigcAudioCloneOutput {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * <p>处理状态。</p>
   */
  State?: string
  /**
   * <p>用户自定义的 voice_id，如果任务失败则不返回。</p>
   */
  VoiceId?: string
  /**
   * <p>如果请求体中传入了试听文本 text，那么本参数将以链接形式返回试听音频，否则本参数为空值。</p>
   */
  DemoAudio?: string
  /**
   * <p>本次调用时传入的透传参数。</p>
   */
  Payload?: string
  /**
   * <p>任务创建时间。</p>
   */
  CreatedAt?: string
}

/**
 * ModifyEnhanceMediaTemplate返回参数结构体
 */
export interface ModifyEnhanceMediaTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 知识库媒体分析信息。
 */
export interface KnowledgeAnalysisInfo {
  /**
   * <p>大模型解析模板号</p>
   */
  Definition?: number
  /**
   * <p>大模型解析结果</p>
   */
  AnalysisResults?: Array<KnowledgeAnalysisResult>
}

/**
 * ModifyWatermarkTemplate返回参数结构体
 */
export interface ModifyWatermarkTemplateResponse {
  /**
   * 图片水印地址，仅当 ImageTemplate.ImageContent 非空，该字段有值。
   */
  ImageUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnhanceMediaByTemplate返回参数结构体
 */
export interface EnhanceMediaByTemplateResponse {
  /**
   * 音画质重生的任务 ID，可以通过该 ID 查询音画质重生任务的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateJustInTimeTranscodeTemplate请求参数结构体
 */
export interface CreateJustInTimeTranscodeTemplateRequest {
  /**
   * 模板名字，长度限制64个字符。
   */
  Name: string
  /**
   * 视频参数配置。
   */
  VideoConfigure: VideoConfigureInfo
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 水印参数配置。
   */
  WatermarkConfigure?: WatermarkConfigureInfo
  /**
   * 模板描述，长度限制256个字符。
   */
  Comment?: string
}

/**
 * CreateAigcVideoTask请求参数结构体
 */
export interface CreateAigcVideoTaskRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>模型名称。取值：<br>Kling：可灵；<br>Vidu；<br>Hailuo：海螺；<br>Hunyuan：混元；<br>Mingmou：明眸；<br>GV；<br>OS；<br>PixVerse;</p>
   */
  ModelName: string
  /**
   * <p>模型版本。取值：<br>当 ModelName 是 Hailuo，可选值为 02、2.3、2.3-fast、H3、H3_regen、H3-Max；<br>当 ModelName 是 Kling，可选值为 1.6、2.0、2.1、2.5、2.6、O1、3.0、3.0-Omni、3.0-turbo、scene；<br>当 ModelName 是 Vidu，可选值为 q2、q2-pro、q2-turbo、q3、q3-pro、q3-turbo、q3-mix、q3-drama、q3-ad、scene、avatar-q2-pro、avatar-q2-turbo、lip-sync；<br>当 ModelName 是 GV，可选值为 3.1、3.1-fast、3.1-lite、omni；<br>当 ModelName 是 OS，可选值为 2.0；<br>当 ModelName 是 Hunyuan，可选值为 1.5、3d_2.0；<br>当 ModelName 是 Mingmou，可选值为 1.0；<br>当 ModelName 是 PixVerse，可选值为 v5.6、v6、c1；</p>
   */
  ModelVersion: string
  /**
   * <p>用于描述模型在生成视频时要使用的资源文件，分为<strong>首尾帧模式、参考图片/视频/声音生成、视频编辑等模式</strong>。</p><p><strong>首尾帧视频生成</strong>：<strong>首帧图片的Usage字段为FirstFrame，尾帧图片的Usage字段为LastFrame</strong>，支持各一张，可以单独传首帧，不能单独传尾帧。<strong>首尾帧生成会参考图片比例</strong>。<br><strong>参考图片/视频/声音生成</strong>：可传入单个或者多个图片/视频/声音作为参考，<strong>Usage字段为Reference</strong>；<strong>参考模式，可以调整生成视频的宽高比例</strong>。<br><strong>视频编辑</strong>：Vidu、Kling可输入视频进行编辑。传入视频的同时也可以传入图片，<strong>图片的Usage字段为Reference</strong>。</p><p>注意：</p><ol><li>图片大小不超过10M。</li><li>支持的图片格式：jpeg、jpg、png。</li><li>关于模型某个版本是否支持参考图片/视频/声音、首尾帧、视频编辑等功能，可向我们索取文档或者参考原厂文档信息。</li></ol>
   */
  FileInfos?: Array<AigcVideoTaskInputFileInfo>
  /**
   * <p>主体输入信息。</p>
   */
  SubjectInfos?: Array<AigcVideoTaskInputSubjectInfo>
  /**
   * <p>用于作为尾帧画面来生成视频的媒体文件 ID。该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。</p><ol><li>指定该参数时，须同时通过 FileInfos 指定首帧画面。</li><li>图片大小需小于10M。</li><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol>
   */
  LastFrameFileId?: string
  /**
   * <p>用于作为尾帧画面来生成视频的媒体文件 URL。说明：</p><ol><li>指定该参数时，须同时通过 FileInfos 指定首帧画面。</li><li>图片大小需小于5M。</li><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol>
   */
  LastFrameUrl?: string
  /**
   * <p>生成视频的提示词。<br>当未传入参考文件，没有使用场景类型，ExtInfo不为空，Prompt 为必填。</p>
   */
  Prompt?: string
  /**
   * <p>要阻止模型生成视频的提示词。</p>
   */
  NegativePrompt?: string
  /**
   * <p>是否自动优化提示词。开启时将自动优化传入的 Prompt，以提升生成质量。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  EnhancePrompt?: string
  /**
   * <p>生视频任务的输出媒体文件配置。</p>
   */
  OutputConfig?: AigcVideoOutputConfig
  /**
   * <p>输入文件的区域信息。取值如下：</p><ul><li>当输入文件存储在海外时：Oversea；</li><li>当输入文件存储在美西时：OverseaUSWest；</li><li>当输入文件存储在国内时：Mainland。</li></ul><p>默认值：Mainland</p>
   */
  InputRegion?: string
  /**
   * <p>场景类型。取值如下：</p><li>当 ModelName 为 Kling 时：    motion_control 表示动作控制；    avatar_i2v 表示数字人；    lip_sync 表示对口型；</li><li>当 ModelName 为 Vidu 时：    template_effect 表示特效模板；</li><li>其他 ModelName 暂不支持。</li>
   */
  SceneType?: string
  /**
   * <p><a href="https://cloud.tencent.com/document/product/266/33475#.E4.BB.BB.E5.8A.A1.E6.B5.81">任务流名称</a>，在需要对生成的新视频执行任务流时填写。</p>
   */
  Procedure?: string
  /**
   * <p>模型随机种子。</p>
   */
  Seed?: number
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。<br>可用于传入模型特殊参数、分镜prompt等</p>
   */
  ExtInfo?: string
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
 * 轮播节目播放信息
 */
export interface RoundPlayFilePlayInfo {
  /**
   * 播单节目的 ID，由系统分配。
   */
  ItemId?: string
  /**
   * 媒体文件标识。
   */
  FileId?: string
  /**
   * 启播时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartPlayTime?: string
  /**
   * 播放时长，单位为秒。
   */
  Duration?: number
  /**
   * 播放进度，单位为秒。
   */
  Progress?: number
}

/**
 * 自适应码流任务多语言音频流输入参数。
 */
export interface ComplexAdaptiveDynamicStreamingTaskAudioInput {
  /**
   * <p>音频源的媒体 ID。固定取该媒体源文件中的首个音频流，视频流和其它音频流（如有）将被忽略。</p>
   */
  FileId: string
  /**
   * <p>输出的自适应码流中的音频流名称，长度限制为16个字符。</p>
   */
  Name: string
  /**
   * <p>输出的自适应码流中的音频流语言，长度限制为16个字符。要求符合 RFC5646 规范。</p>
   */
  Language: string
  /**
   * <p>是否设置为自适应码流的默认音频。取值：</p><li>YES：设置为默认音频；</li><li>NO：不设置为默认音频（默认值）。</li>
   */
  Default?: string
  /**
   * <p>音轨序号，表示选择音频源中的第几个音轨，从0开始计数。默认值为0，表示选择最靠前的音轨。</p>
   */
  AudioTrackIdx?: number
}

/**
 * 创建自定义音色回调输出信息。
 */
export interface CreateAigcCustomVoiceOutput {
  /**
   * <p>自定义音色列表。</p>
   */
  InfoList?: Array<CustomVoiceInfo>
}

/**
 * 音量均衡配置。
 */
export interface AudioVolumeBalanceInfo {
  /**
   * 音量均衡控制开关，可选值：
<li>ON：开启音量均衡；</li>
<li>OFF：关闭音量均衡。</li>
   */
  Switch: string
  /**
   * 类型，可选值：
<li>loudNorm：响度标准化</li>
<li>gainControl：减小突变</li>
默认值：loudNorm。
   */
  Type?: string
}

/**
 * MPS压制字幕模板
 */
export interface MPSEmbedSubtitleTemplateForUpdate {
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
  SubtitleEmbedConfig?: MPSSubtitleEmbedConfig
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
   * 点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。
   */
  SubAppId?: number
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
}

/**
 * 语音关键词识别输出。
 */
export interface AiRecognitionTaskAsrWordsResultOutput {
  /**
   * <p>语音关键词识别结果集。<br><font color="red">注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 ResultSetFileUrl 对应的文件中获取。</p>
   */
  ResultSet: Array<AiRecognitionTaskAsrWordsResultItem>
  /**
   * <p>语音关键词识别结果集文件 URL。文件的内容为 JSON，数据结构与 ResultSet 字段一致。 （文件不会永久存储，到达ResultSetFileUrlExpireTime 时间点后文件将被删除）。</p>
   */
  ResultSetFileUrl: string
  /**
   * <p>语音关键词识别结果集文件 URL 失效时间，使用  <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  ResultSetFileUrlExpireTime: string
}

/**
 * CreateAigcQuota请求参数结构体
 */
export interface CreateAigcQuotaRequest {
  /**
   * <p><strong>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</strong></p>
   */
  SubAppId: number
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li><li>Text： AIGC 生文任务</li></ul>
   */
  QuotaType: string
  /**
   * <p>任务的配额数。</p><p>单位：张/秒/token数。</p><ul><li>当 QuotaType 为 Image 时，单位为张；</li><li>当 QuotaType 为 Video 时，单位为秒；</li><li>当 QuotaType 为 Text 时，单位为 token 数。</li></ul>
   */
  QuotaLimit: number
  /**
   * <p>仅当QuotaType=Text时有效，用于选择需要进行配额限制ApiToken</p>
   */
  ApiToken?: string
  /**
   * <p>配额重置周期。</p><p>枚举值：</p><ul><li>Day： 每天重置。</li><li>Month： 每月指定日期重置。</li><li>Total： 永不重置，QuotaLimit参数即为总额度。</li></ul>
   */
  QuotaPeriod?: string
  /**
   * <p>每月配额的重置日期，仅QuotaPeriod=Month时有效。</p><p>如果当月无所选日期时，顺延至次月 1 日 00:00 重置。</p>
   */
  ResetDay?: number
  /**
   * <p>是否开启按单个模型设置配额</p><p>枚举值：</p><ul><li>ON： 打开</li><li>OFF： 关闭</li></ul>
   */
  ModelQuotaSwitch?: string
  /**
   * <p>按单个模型设置的配额，仅ModelQuotaSwitch=ON时有效。</p>
   */
  ModelQuotas?: Array<AigcModelQuota>
}

/**
 * DescribeHeadTailTemplates请求参数结构体
 */
export interface DescribeHeadTailTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 片头片尾模板号，数组长度限制：100。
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
}

/**
 * CreateLLMComprehendTemplate返回参数结构体
 */
export interface CreateLLMComprehendTemplateResponse {
  /**
   * <p>大模型理解模板的唯一标识</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCdnLogs请求参数结构体
 */
export interface DescribeCdnLogsRequest {
  /**
   * <p>域名。</p>
   */
  DomainName: string
  /**
   * <p>获取日志起始时间点，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  StartTime: string
  /**
   * <p>结束时间需大于起始时间；使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p><p>参数格式：YYYY-MM-DDThh:mm:ssZ</p>
   */
  EndTime: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>分页拉取的最大返回结果数。默认值：100；最大值：1000。</p>
   */
  Limit?: number
  /**
   * <p>分页拉取的起始偏移量。默认值：0。</p>
   */
  Offset?: number
}

/**
 * 视频画面模糊检测的控制参数。
 */
export interface BlurConfigureInfoForUpdate {
  /**
   * 视频画面模糊检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * ProcessMediaByUrl返回参数结构体
 */
export interface ProcessMediaByUrlResponse {
  /**
   * 任务 ID
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频流配置信息
 */
export interface EditMediaVideoStream {
  /**
   * 视频流的编码格式，可选值：
<li>libx264：H.264 编码；</li>
<li>libx265：H.265 编码；</li>
<li>av1：AOMedia Video 1 编码；</li>
<li>H.266：H.266 编码。</li>
   */
  Codec?: string
  /**
   * 视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。
当取值为 0 或不填时，表示由云点播自动设置码率。
   */
  Bitrate?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率取基准分辨率；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按基准分辨率比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按基准分辨率比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率取基准分辨率；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按基准分辨率比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按基准分辨率比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height?: number
  /**
   * 视频帧率，取值范围：[0, 100]，单位：Hz。
当取值为0，将自动为视频设置帧率。
默认值为 0。
   */
  Fps?: number
}

/**
 * 提取溯源水印任务。
 */
export interface ExtractTraceWatermarkTask {
  /**
   * 任务 ID。
   */
  TaskId: string
  /**
   * 任务状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode: number
  /**
   * 错误信息。
   */
  Message: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt: string
  /**
   * 提取溯源水印任务输入信息。
   */
  Input: ExtractTraceWatermarkTaskInput
  /**
   * 提取溯源水印任务输出信息。
   */
  Output: ExtractTraceWatermarkTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext: string
}

/**
 * 视频拆条输出。
 */
export interface AiRecognitionTaskSegmentResultOutput {
  /**
   * 视频拆条片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet: Array<AiRecognitionTaskSegmentSegmentItem>
  /**
   * 视频拆条片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl: string
  /**
   * 视频拆条片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime: string
}

/**
 * TextToSpeechSync返回参数结构体
 */
export interface TextToSpeechSyncResponse {
  /**
   * <p>合成音频的base64编码，wav格式。</p>
   */
  AudioData?: string
  /**
   * <p>合成音频url，有效期24小时</p>
   */
  AudioUrl?: string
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
 * 对视频截雪碧图任务输入参数类型
 */
export interface ImageSpriteTaskInput {
  /**
   * 雪碧图模板 ID。
   */
  Definition: number
}

/**
 * 视频深度估计任务信息。
 */
export interface VideoDepthEstimationTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：</p><li>WAITING：等待中；</li><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li><p></p>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>视频深度估计任务的输入信息。</p>
   */
  Input?: VideoDepthEstimationInput
  /**
   * <p>视频深度估计任务的输出信息。</p>
   */
  Output?: VideoDepthEstimationOutput
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
}

/**
 * 智能字幕输入结构体
 */
export interface MPSSmartSubtitlesTaskInput {
  /**
   * <p>智能字幕模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>智能字幕自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能字幕参数。</p>
   */
  RawParameter?: MPSRawSmartSubtitleParameter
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
 * DescribeReviewTemplates请求参数结构体
 */
export interface DescribeReviewTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 审核模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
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
 * CreateSuperPlayerConfig请求参数结构体
 */
export interface CreateSuperPlayerConfigRequest {
  /**
   * 播放器配置名称，长度限制：64 个字符。只允许出现 [0-9a-zA-Z] 及 _- 字符（如 test_ABC-123），同一个用户该名称唯一。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 播放的音视频类型，可选值：
<li>AdaptiveDynamicStream：自适应码流输出；</li>
<li>Transcode：转码输出；</li>
<li>Original：原始音视频。</li>
默认为 AdaptiveDynamicStream。
   */
  AudioVideoType?: string
  /**
   * 播放 DRM 保护的自适应码流开关：
<li>ON：开启，表示仅播放 DRM  保护的自适应码流输出；</li>
<li>OFF：关闭，表示播放未加密的自适应码流输出。</li>
默认为 OFF。
当 AudioVideoType 为 AdaptiveDynamicStream 时，此参数有效。
   */
  DrmSwitch?: string
  /**
   * 允许输出的未加密的自适应码流模板 ID。

当 AudioVideoType 为 AdaptiveDynamicStream 并且 DrmSwitch 为 OFF 时，此参数为必填。
   */
  AdaptiveDynamicStreamingDefinition?: number
  /**
   * 允许输出的 DRM 自适应码流模板内容。

当 AudioVideoType 为 AdaptiveDynamicStream 并且 DrmSwitch 为 ON 时，此参数为必填。
   */
  DrmStreamingsInfo?: DrmStreamingsInfo
  /**
   * 允许输出的转码模板 ID。

当 AudioVideoType 为 Transcode 时必填。
   */
  TranscodeDefinition?: number
  /**
   * 允许输出的雪碧图模板 ID。
   */
  ImageSpriteDefinition?: number
  /**
   * 播放器对于不同分辨率的子流展示名字，不填或者填空数组则使用默认配置：
<li>MinEdgeLength：240，Name：流畅；</li>
<li>MinEdgeLength：480，Name：标清；</li>
<li>MinEdgeLength：720，Name：高清；</li>
<li>MinEdgeLength：1080，Name：全高清；</li>
<li>MinEdgeLength：1440，Name：2K；</li>
<li>MinEdgeLength：2160，Name：4K；</li>
<li>MinEdgeLength：4320，Name：8K。</li>
   */
  ResolutionNames?: Array<ResolutionNameInfo>
  /**
   * 播放时使用的域名。不填或者填 Default，表示使用[默认分发配置](https://cloud.tencent.com/document/product/266/33373)中的域名。
   */
  Domain?: string
  /**
   * 播放时使用的 Scheme。不填或者填 Default，表示使用[默认分发配置](https://cloud.tencent.com/document/product/266/33373)中的 Scheme。其他可选值：
<li>HTTP；</li>
<li>HTTPS。</li>
   */
  Scheme?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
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
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>模型名，不填默认为MiniMax模型。</p> 枚举值： <ul><li>MiniMax</li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>音色设置</p>
   */
  VoiceSettings?: VoiceSettings
  /**
   * <p>试听合成文本，最大 500 字符</p>
   */
  PreviewText?: string
  /**
   * <p><strong>ExtParam</strong> JSON 字符串字段，用于指定各模型的高级设计参数。</p><hr><h3 id="ElevenLabs">ElevenLabs</h3><ul><li>model_id（string）：TTV 模型，可选 eleven_multilingual_ttv_v2（默认）、eleven_ttv_v3</li><li>voice_name（string）：音色名称，用于设计完成后正式创建音色</li><li>labels（map&lt;string,string&gt;）：音色标签，最多 16 项，键值各不超过 256 字节</li><li>auto_generate_text（boolean）：是否自动生成与描述匹配的试听文本，默认 false</li><li>loudness（float）：音量，取值范围 [-1, 1]，默认 0.5</li><li>seed（integer）：采样种子，取值范围 [0, 2147483647]</li><li>guidance_scale（float）：提示词遵循程度，取值范围 [0, 100]，默认 5</li><li>quality（float）：输出质量，取值范围 [-1, 1]，越高质量越好但多样性越低</li><li>should_enhance（boolean）：是否用 AI 扩写音色描述，默认 false</li><li>reference_audio_base64（string）：参考音频 base64，仅 eleven_ttv_v3 支持</li><li>prompt_strength（float）：提示词与参考音频权重，取值范围 [0, 1]，仅 eleven_ttv_v3 支持</li><li>audio_setting.format（string）：音频格式，可选 mp3、opus、alaw、pcm</li><li>audio_setting.sample_rate（integer）：采样率，与 format 组合受限</li><li>audio_setting.bitrate（integer）：比特率，需与 format、sample_rate 匹配</li></ul><hr>
   */
  ExtParam?: string
  /**
   * <p>标识来源上下文，用于透传用户请求信息，在回调和任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
}

/**
 * CreateAIRecognitionTemplate请求参数结构体
 */
export interface CreateAIRecognitionTemplateRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容识别模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 音视频内容识别模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 视频片头片尾识别控制参数。
   */
  HeadTailConfigure?: HeadTailConfigureInfo
  /**
   * 视频拆条识别控制参数。
   */
  SegmentConfigure?: SegmentConfigureInfo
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
<font color=red>注意：本参数已不再维护，推荐使用 AsrTranslateConfigure 参数发起语音翻译识别（当 DstLanguage 不填或填空字符串时，则不进行翻译，计费项和语音全文识别一致）。</font> 
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfo
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfo
  /**
   * 语音翻译识别控制参数。
   */
  AsrTranslateConfigure?: AsrTranslateConfigureInfo
  /**
   * 物体识别控制参数。
   */
  ObjectConfigure?: ObjectConfigureInfo
  /**
   * 截帧间隔，单位为秒。当不填时，默认截帧间隔为 1 秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
}

/**
 * 图片水印模板
 */
export interface ImageWatermarkTemplate {
  /**
   * 水印图片地址。
   */
  ImageUrl: string
  /**
   * 水印的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>
   */
  Width: string
  /**
   * 水印的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示水印 Height 单位为像素，如 100px 表示 Height 为 100 像素；</li>
0px：表示 Height 按照 Width 对视频宽度的比例缩放。
   */
  Height: string
  /**
   * 水印重复类型。使用场景：水印为动态图像。取值范围：
<li>once：动态水印播放完后，不再出现；</li>
<li>repeat_last_frame：水印播放完后，停留在最后一帧；</li>
<li>repeat：水印循环播放，直到视频结束。</li>
   */
  RepeatType: string
  /**
   * 图片透明度，取值范围：[0, 100]
<li>0：完全不透明</li>
<li>100：完全透明。</li>
   */
  Transparency: number
}

/**
 * 自定义主体信息
 */
export interface AdvancedElementInfo {
  /**
   * <p>主体 ID。</p>
   */
  ElementId?: string
  /**
   * <p>主体信息。</p>
   */
  ElementInfo?: string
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
 * AIGC 生音效任务的输出媒体文件配置。
 */
export interface AigcAudioOutputConfig {
  /**
   * <p>存储模式</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>生成音频的时长。默认不填。  </p><p>取值范围：[0, 60]</p>
   */
  Duration?: number
  /**
   * <p>输出音频格式，默认不填</p>
   */
  OutputAudioFormat?: string
}

/**
 * 日志推送目标。
 */
export interface AreaCLSTargetInfo {
  /**
   * 日志集所属地区：
<li>ap-guangzhou：广州；</li>
<li>ap-beijing：北京；</li>
<li>ap-chengdu：成都；</li>
<li>ap-chongqing：重庆；</li>
<li>ap-nanjing：南京；</li>
<li>ap-shanghai：上海；</li>
<li>ap-singapore：新加坡。</li>
   */
  CLSRegion: string
  /**
   * <p>投递的目标日志主题 ID，可在 CLS 控制台的主题列表查看，或通过 CLS 查询日志主题接口（DescribeTopics）获取。</p>
   */
  TopicId: string
  /**
   * <p>投递的目标日志集 ID，可在 CLS 控制台的日志集列表查看，或通过 CLS 查询日志集接口（DescribeLogsets）获取。</p>
   */
  LogsetId: string
  /**
   * 日志投递状态。
 ON：启用；
 OFF：停用。
   */
  Switch?: string
}

/**
 * AIGC模型白名单
 */
export interface AigcWhitelistModel {
  /**
   * <p>模型名称</p>
   */
  ModelName: string
  /**
   * <p>模型版本</p>
   */
  ModelVersion: string
}

/**
 * DeleteRebuildMediaTemplate返回参数结构体
 */
export interface DeleteRebuildMediaTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubAppIds返回参数结构体
 */
export interface DescribeSubAppIdsResponse {
  /**
   * 应用信息集合。
   */
  SubAppIdInfoSet?: Array<SubAppIdInfo>
  /**
   * 应用总数量。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SimpleHlsClip请求参数结构体
 */
export interface SimpleHlsClipRequest {
  /**
   * <p>需要裁剪的腾讯云点播 HLS 视频 URL。</p>
   */
  Url: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>裁剪的开始偏移时间，单位秒。默认 0，即从视频开头开始裁剪。负数表示距离视频结束多少秒开始裁剪。例如 -10 表示从倒数第 10 秒开始裁剪。</p>
   */
  StartTimeOffset?: number
  /**
   * <p>裁剪的结束偏移时间，单位秒。默认 0，即裁剪到视频尾部。负数表示距离视频结束多少秒结束裁剪。例如 -10 表示到倒数第 10 秒结束裁剪。</p>
   */
  EndTimeOffset?: number
  /**
   * <p>是否固化。0 不固化，1 固化。默认不固化。</p>
   */
  IsPersistence?: number
  /**
   * <p>剪辑固化后的视频存储过期时间。格式参照 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。填“9999-12-31T23:59:59Z”表示永不过期。过期后该媒体文件及其相关资源（转码结果、雪碧图等）将被永久删除。仅 IsPersistence 为 1 时有效，默认剪辑固化的视频永不过期。</p>
   */
  ExpireTime?: string
  /**
   * <p>剪辑固化后的视频点播任务流处理，详见<a href="https://cloud.tencent.com/document/product/266/9759">上传指定任务流</a>。仅 IsPersistence 为 1 时有效。</p>
   */
  Procedure?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/31772">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>仅 IsPersistence 为 1 时有效。
   */
  ClassId?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，<a href="/document/product/266/7830">上传完成回调</a> 将返回该字段值，最长 250 个字符。仅 IsPersistence 为 1 时有效。</p>
   */
  SourceContext?: string
  /**
   * <p>会话上下文，用于透传用户请求信息，当指定 Procedure 参数后，<a href="/document/product/266/9636">任务流状态变更回调</a> 将返回该字段值，最长 1000 个字符。仅 IsPersistence 为 1 时有效。</p>
   */
  SessionContext?: string
  /**
   * <p>该字段已废弃。</p>
   * @deprecated
   */
  Precision?: string
  /**
   * <p>输出视频类型，取值有：<li>hls: 输出 hls 文件。</li>默认取值 hls。</p>
   */
  OutputMediaType?: string
  /**
   * <p>保留字段，特殊用途时使用。 示例值：&quot;&quot;</p>
   */
  ExtInfo?: string
}

/**
 * 指定删除点播视频时的删除内容
 */
export interface MediaDeleteItem {
  /**
   * <p>所指定的删除部分。如果未填写该字段则参数无效。可选值有：</p><li>OriginalFiles（删除原文件，删除后无法发起转码、微信发布等任何视频处理操作）；</li><li>TranscodeFiles（删除转码文件）；</li><li>AdaptiveDynamicStreamingFiles（删除转自适应码流文件）；</li><li>WechatPublishFiles（删除微信发布文件）；</li><li>WechatMiniProgramPublishFiles（删除微信小程序发布文件）。</li><li>MpsAiMediaAiAnalysisFiles（删除ProcessMediaByMPS产生的智能分析产物）。</li><li>MpsAiMediaSmartEraseFiles（删除ProcessMediaByMPS产生的智能擦除产物）。</li><li>MpsAiMediaSmartSubtitleFiles（删除ProcessMediaByMPS产生的智能字幕产物）。</li><font color="red">注意：</font> <li>取值为OriginalFiles时，文件上传时携带的封面文件会被删除；</li><li>取值为TranscodeFiles时，媒体处理产生的封面文件会被删除。</li>
   */
  Type: string
  /**
   * <p>删除由Type参数指定的种类下的视频模板号，模板定义参见<a href="https://cloud.tencent.com/document/product/266/33478#.3Cspan-id-.3D-.22zm.22-.3E.3C.2Fspan.3E.E8.BD.AC.E7.A0.81.E6.A8.A1.E6.9D.BF">转码模板</a>。<br>默认值为0，表示删除参数Type指定种类下所有的视频。</p>
   */
  Definition?: number
}

/**
 * 音视频增强配置
 */
export interface EnhanceConfigForUpdate {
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
 * 对视频按指定时间点截图任务结果类型
 */
export interface MediaProcessTaskSnapshotByTimeOffsetResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 对视频按指定时间点截图任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 时间点截图任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 时间点截图任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 图片画面审核涉及令人不适宜信息的任务结果类型
 */
export interface PoliticalImageResult {
  /**
   * 鉴别涉及令人不适宜信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 鉴别涉及令人不适宜信息的结果建议，取值范围：
<li>pass；</li>
<li>review；</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 涉及令人不适宜的信息、违规图标名字。
   */
  Name?: string
  /**
   * 涉及令人不适宜的信息、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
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
   * <p>创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * 转自适应码流信息
 */
export interface MediaAdaptiveDynamicStreamingInfo {
  /**
   * 转自适应码流信息数组。
   */
  AdaptiveDynamicStreamingSet: Array<AdaptiveDynamicStreamingInfoItem>
}

/**
 * AIGC 人脸输入文件信息
 */
export interface AigcFaceInputFileInfo {
  /**
   * 输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li>
   */
  Type?: string
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。当 Type 取值为 File 时，本参数有效。
   */
  FileId?: string
  /**
   * 可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。
   */
  Url?: string
}

/**
 * DescribeDailyPlayStatFileList请求参数结构体
 */
export interface DescribeDailyPlayStatFileListRequest {
  /**
   * 起始日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime: string
  /**
   * 结束日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 音视频审核涉及令人不安全的信息的任务结果类型
 */
export interface AiReviewTaskTerrorismResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核涉及令人不安全的信息的任务输入。
   */
  Input?: AiReviewTerrorismTaskInput
  /**
   * 音视频审核涉及令人不安全的信息的任务输出。
   */
  Output?: AiReviewTerrorismTaskOutput
  /**
   * 音视频审核涉及令人不安全的信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * DescribeSuperPlayerConfigs返回参数结构体
 */
export interface DescribeSuperPlayerConfigsResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 播放器配置数组。
   */
  PlayerConfigSet?: Array<PlayerConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VerifyDomainRecord请求参数结构体
 */
export interface VerifyDomainRecordRequest {
  /**
   * 需要接入点播的加速域名。
   */
  Domain: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2024年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * <p>验证方式：</p><li>dns：DNS 解析验证；</li><li>file：文件验证。</li><p>默认值：dns。</p>
   */
  VerifyType?: string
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
 * DescribeDailyMostPlayedStat请求参数结构体
 */
export interface DescribeDailyMostPlayedStatRequest {
  /**
   * 查询日期，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。该参数仅日期部分有效。
   */
  Date: string
  /**
   * 域名。查询该域名播放 Top100 的媒体文件的统计数据。默认查询所有域名的播放统计数据。
   */
  DomainName?: string
  /**
   * Top 数据的统计指标，取值有：
<li>Traffic：播放流量，按播放流量统计 Top100 的数据。</li>
<li>PlayTimes：播放次数，按播放次数统计播放 Top100 的数据。</li>
默认值为Traffic。
   */
  Metric?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 即时剪辑后媒体的片段信息。
 */
export interface LiveRealTimeClipMediaSegmentInfo {
  /**
   * 片段的起始时间。格式参照 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime?: string
  /**
   * 片段的结束时间。格式参照 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime?: string
}

/**
 * ModifyLLMComprehendTemplate请求参数结构体
 */
export interface ModifyLLMComprehendTemplateRequest {
  /**
   * <p>大模型理解模板的唯一标识</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>大模型解析模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>大模型解析模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>解析模型，可选值为：</p><ul><li>Basic: 基础模型</li><li>Pro: 优化模型</li></ul>
   */
  Model?: string
  /**
   * <p>分段摘要解析配置</p>
   */
  Summary?: LLMComprehendSummaryForUpdate
  /**
   * <p>文本转录解析配置</p>
   */
  Asr?: LLMComprehendAsrForUpdate
  /**
   * <p>人脸识别配置</p>
   */
  FaceRecognition?: LLMComprehendFaceRecognitionForUpdate
  /**
   * <p>DNA解析配置</p>
   */
  DNA?: LLMComprehendDNA
}

/**
 * ModifyKnowledgeBase请求参数结构体
 */
export interface ModifyKnowledgeBaseRequest {
  /**
   * <p>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId: number
  /**
   * <p>要修改的知识库ID。</p>
   */
  KnowledgeBaseId: string
  /**
   * <p>新的知识库名称。长度限制：1-64个字符。</p>
   */
  Name?: string
  /**
   * <p>新的知识库描述。长度限制：最多256个字符。</p>
   */
  Description?: string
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
 * 低光照增强控制
 */
export interface LowLightEnhanceInfo {
  /**
   * 低光照增强控制开关，可选值：
<li>ON：开启低光照增强；</li>
<li>OFF：关闭低光照增强。</li>
   */
  Switch: string
  /**
   * 低光照增强类型，仅当低光照增强控制开关为 ON 时有效，可选值：
<li>normal：正常低光照增强；</li>
默认值：normal。
   */
  Type?: string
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
 * AI 生商品图参数配置
 */
export interface ProductImageConfig {
  /**
   * 生成图片背景的提示词。如果此字段缺省则内部会自行生成灵感。
   */
  Prompt?: string
  /**
   * 要阻止模型生成图片的提示词。
   */
  NegativePrompt?: string
  /**
   * 关于产品的描述，详细的描述，有助于生成更符合要求的图片。
   */
  ProductDesc?: string
  /**
   * 特殊要求。如有特殊要求，可通过该字段传入。
   */
  MoreRequirement?: string
  /**
   * 期望生成的图片张数。不传默认值为1，最大合法值为10。
   */
  OutputImageCount?: number
}

/**
 * DeleteAigcQuota返回参数结构体
 */
export interface DeleteAigcQuotaResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片处理配置。
 */
export interface ProcessImageAsyncTaskInput {
  /**
   * <p>图片异步处理模板ID。</p>
   */
  Definition: number
  /**
   * <p>图片异步处理扩展参数。</p>
   */
  ExtendedParameter?: ProcessImageAsyncInputExtendedParameter
}

/**
 * 爆款复刻任务输入信息。
 */
export interface CloneViralTaskInput {
  /**
   * <p>爆款复刻输入文件信息。</p>
   */
  FileInfos?: Array<CloneViralInputFileInfo>
  /**
   * <p>生成模式。</p><p>枚举值：</p><ul><li>script： 脚本级爆款复刻。</li><li>motion： 动作级爆款复刻。</li></ul><p>默认值：script</p>
   */
  Mode?: string
  /**
   * <p>产品信息。当生成模式 为 script 和 motion 时必填。</p>
   */
  Product?: CloneViralProduct
  /**
   * <p>内容/风格相关参数。</p>
   */
  Content?: CloneViralContent
  /**
   * <p>模特形象相关参数。</p>
   */
  Persona?: CloneViralPersona
  /**
   * <p>其他参考素材（如背景、服装）。</p>
   */
  Reference?: CloneViralReference
  /**
   * <p>输出配置信息。</p>
   */
  OutputConfig?: CloneViralOutputConfig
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
   * 转动图模板描述信息。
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
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * ExtractCopyRightWatermark请求参数结构体
 */
export interface ExtractCopyRightWatermarkRequest {
  /**
   * 需要提取水印的媒体 URL。
   */
  Url: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 标识来源上下文，用于透传用户请求信息，在 ExtractCopyRightWatermarkComplete 回调和任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * 智能擦除，指定擦除区域配置。
对指定时间段内的指定区域直接进行擦除。
当BeginMs和EndMs均取0时对整个视频内的指定区域直接进行擦除。
 */
export interface MPSEraseTimeArea {
  /**
   * <p>开始时间，单位:毫秒</p>
   */
  BeginMs: number
  /**
   * <p>结束时间，单位:毫秒</p>
   */
  EndMs: number
  /**
   * <p>时间段内擦除区域列表</p>
   */
  Areas: Array<MPSEraseArea>
}

/**
 * MPS 子任务输出返回结果。
 */
export interface MPSTaskOutput {
  /**
   * 任务返回结果中的文件类型结果。如智能擦除中，擦除后的视频文件将被存入媒资，并在此字段中给出 FileId；基于画面提取的字幕文件 Url 将在此字段中给出。
   */
  OutputFiles?: Array<MPSOutputFile>
  /**
   * 任务返回的结果，该字段对应 MPS 任务返回中的Output结果，以 JSON 格式返回
不同MPS任务输出结果结构不同，具体返回内容参考MPS任务输出结构体
[智能分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskClassificationOutput)
[智能封面结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskCoverOutput)
[智能标签结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskTagOutput)
[智能按帧标签分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskFrameTagOutput)
[智能高光结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHighlightOutput)
[智能拆条结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskSegmentOutput)
[智能片头片尾结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHeadTailOutput)
[智能摘要结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDescriptionOutput)
[智能横转竖结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHorizontalToVerticalOutput)
[智能译制结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDubbingOutput)
[智能视频理解结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskVideoComprehensionOutput)
[智能字幕语音全文识别结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskAsrFullTextResultOutput)
[智能字幕翻译结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTransTextResultOutput)
[智能字幕纯字幕文件翻译结果](https://cloud.tencent.com/document/product/862/37615#PureSubtitleTransResultOutput)
[智能字幕文字提取字幕结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTextResultOutput)


   */
  OutputText?: string
}

/**
 * DescribeEnhanceMediaTemplates请求参数结构体
 */
export interface DescribeEnhanceMediaTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质重生模板列表。长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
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
 * 播放统计信息。
 */
export interface DailyPlayStatInfo {
  /**
   * <p>播放媒体文件的日期，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  Date?: string
  /**
   * <p>媒体文件ID。</p>
   */
  FileId?: string
  /**
   * <p>播放次数。</p>
   */
  PlayTimes?: number
  /**
   * <p>播放流量，单位：字节。</p>
   */
  Traffic?: number
}

/**
 * 文本鉴别涉及令人不安全的信息的任务控制参数
 */
export interface TerrorismOcrReviewTemplateInfoForUpdate {
  /**
   * 文本鉴别涉及令人不安全的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人不安全的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人不安全的信息的任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeEventsState返回参数结构体
 */
export interface DescribeEventsStateResponse {
  /**
   * <p>待进行拉取的事件通知数，为近似值，约有3分钟延迟。</p><p><strong>注意：不建议使用此字段作为是否拉取事件通知的依据。</strong></p>
   */
  CountOfEventsToPull?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 版权水印参数
 */
export interface CopyRightWatermarkInput {
  /**
   * 版权信息，最大长度为 200 个字符。
   */
  Text: string
}

/**
 * 视频片头片尾识别输出。
 */
export interface AiRecognitionTaskHeadTailResultOutput {
  /**
   * 片头识别置信度。取值：0~100。
   */
  HeadConfidence?: number
  /**
   * 视频片头的结束时间点，单位：秒。
   */
  HeadTimeOffset?: number
  /**
   * 片尾识别置信度。取值：0~100。
   */
  TailConfidence?: number
  /**
   * 视频片尾的开始时间点，单位：秒。
   */
  TailTimeOffset?: number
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
 * 音视频审核 Asr 文字的嫌疑片段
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
   * 嫌疑片段音视频审核的结果建议，取值范围：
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
 * SetVodDomainCertificate返回参数结构体
 */
export interface SetVodDomainCertificateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提取溯源水印输出信息
 */
export interface ExtractTraceWatermarkTaskOutput {
  /**
   * 播放者的 ID，以十六进制表示，共6位。
   */
  Uv?: string
  /**
   * 该字段已废弃。
   * @deprecated
   */
  Uid?: string
}

/**
 * 对视频截图做封面任务结果类型
 */
export interface MediaProcessTaskCoverBySnapshotResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 对视频截图做封面任务的输入。
   */
  Input?: CoverBySnapshotTaskInput
  /**
   * 对视频截图做封面任务的输出。
   */
  Output?: CoverBySnapshotTaskOutput
  /**
   * 对视频截图做封面任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 截图做封面任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 截图做封面任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * 图片水印模板，当 Type 为 image，该字段必填。当 Type 为 text，该字段无效。
   */
  ImageTemplate?: ImageWatermarkInput
  /**
   * 文字水印模板，当 Type 为 text，该字段必填。当 Type 为 image，该字段无效。
   */
  TextTemplate?: TextWatermarkTemplateInput
  /**
   * SVG水印模板，当 Type 为 svg，该字段必填。当 Type 为 image 或 text，该字段无效。
   */
  SvgTemplate?: SvgWatermarkInput
}

/**
 * 视频形象重建任务信息。
 */
export interface VideoFaceSwap {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中。</li><li>FINISH： 已完成。</li></ul>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>视频形象重建任务输入。</p>
   */
  Input?: VideoFaceSwapInput
  /**
   * <p>视频形象重建任务输出。</p>
   */
  Output?: VideoFaceSwapOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 视频画面黑边、白边、黑屏、白屏检测的控制参数。
 */
export interface BlackWhiteEdgeConfigureInfo {
  /**
   * 视频画面黑边、白边、黑屏、白屏检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * 排序依据
 */
export interface SortBy {
  /**
   * 排序字段
   */
  Field: string
  /**
   * 排序方式，可选值：Asc（升序）、Desc（降序）
   */
  Order: string
}

/**
 * 超分配置
 */
export interface AdvancedSuperResolutionConfig {
  /**
   * 能力配置开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
默认值：ON。
   */
  Switch?: string
  /**
   * 类型，可选值：
<li>standard：通用超分</li>
<li>super：高级超分。</li>
默认值：standard。
   */
  Type?: string
  /**
   * 输出图片模式，默认percent。
<li> aspect: 超分至指定宽高的较大矩形。</li>
<li> fixed: 超分至固定宽高，强制缩放。</li>
<li> percent: 超分倍率，可以为小数。</li>
   */
  Mode?: string
  /**
   * 超分倍率，可以为小数。
   */
  Percent?: number
  /**
   * 目标图片宽度，不能超过4096。
   */
  Width?: number
  /**
   * 目标图片高度，不能超过4096。
   */
  Height?: number
  /**
   * 目标图片长边长度，不能超过4096。
注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。
   */
  LongSide?: number
  /**
   * 目标图片短边长度，不能超过4096。
注意：当Mode等于aspect或fixed，且未配置Width和Height字段时使用此配置。
   */
  ShortSide?: number
}

/**
 * DescribeMPSTemplates请求参数结构体
 */
export interface DescribeMPSTemplatesRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>MPS 模板类型。根据需要查询的 MPS 模板的类型对结果进行过滤。取值：</p><li>AIAnalysis: 智能分析模板。</li><li>SmartSubtitle: 智能字幕模板。</li><li>SmartErase: 智能擦除模板。</li><li>EmbedSubtitle: 字幕压制模板。</li>
   */
  TemplateType: string
  /**
   * <p>MPS 查询模板参数。该参数用于透传至媒体处理服务（MPS），从云点播侧查询 MPS 任务模板列表。目前仅支持通过此方式查询以下任务类型的模板：</p><ol><li>音视频增强：仅支持填写“<a href="https://cloud.tencent.com/document/product/862/37593">获取转码模板列表</a>”接口中的 Definitions、Type、Name、Offset 和 Limit 几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能分析：仅支持填写“<a href="https://cloud.tencent.com/document/product/862/40247">获取智能分析模板列表</a>”接口中的 Definitions、Type、Name、Offset 和 Limit 几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能字幕：仅支持填写“<a href="https://cloud.tencent.com/document/product/862/117002">获取智能字幕模板列表</a>”接口中的 Definitions、Type、Name、Offset 和 Limit 几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能擦除：仅支持填写“<a href="https://cloud.tencent.com/document/product/862/123733">获取智能擦除模板列表</a>”接口中的 Definitions、Type、Name、Offset 和 Limit 几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li></ol>
   */
  MPSDescribeTemplateParams?: string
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
}

/**
 * 鉴别涉及令人不安全的信息的任务控制参数。
 */
export interface TerrorismConfigureInfoForUpdate {
  /**
   * 画面鉴别涉及令人不安全的信息的任务控制参数。
   */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfoForUpdate
  /**
   * 文本鉴别涉及令人不安全的信息的任务控制参数。
   */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfoForUpdate
}

/**
 * DescribePersonSamples请求参数结构体
 */
export interface DescribePersonSamplesRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>拉取的素材类型，可选值：</p><li>UserDefine：用户自定义素材库；</li><li>Default：系统默认素材库。</li><p>默认值：UserDefine，拉取用户自定义素材库素材。<br>说明：如果是拉取系统默认素材库，只能使用素材名字或者素材 ID + 素材名字的方式进行拉取，且五官图片只返回一张。</p>
   */
  Type?: string
  /**
   * <p>素材 ID，数组长度限制：100。</p>
   */
  PersonIds?: Array<string>
  /**
   * <p>素材名称，数组长度限制：20。</p>
   */
  Names?: Array<string>
  /**
   * <p>素材标签，数组长度限制：20。</p>
   */
  Tags?: Array<string>
  /**
   * <p>分页偏移量，默认值：0。</p>
   */
  Offset?: number
  /**
   * <p>返回记录条数，默认值：100，最大值：100。</p>
   */
  Limit?: number
}

/**
 * DescribeEventsState请求参数结构体
 */
export interface DescribeEventsStateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 微信小程序发布任务信息
 */
export interface WechatMiniProgramPublishTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：
WAITING：等待中；
PROCESSING：处理中；
FINISH：已完成。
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
   * 发布视频文件 ID。
   */
  FileId?: string
  /**
   * 发布视频所对应的转码模板 ID，为 0 代表原始视频。
   */
  SourceDefinition?: number
  /**
   * 微信小程序视频发布状态，取值：
<li>Pass：发布成功；</li>
<li>Failed：发布失败；</li>
<li>Rejected：音视频审核未通过。</li>
   */
  PublishResult?: string
}

/**
 * 图片异步处理任务信息
 */
export interface ProcessImageAsync {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 图片异步处理任务的输入信息。
   */
  Input?: ProcessImageAsyncInput
  /**
   * 图片异步处理任务的输出信息。
   */
  Output?: ProcessImageAsyncOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * DescribeDrmKeyProviderInfo请求参数结构体
 */
export interface DescribeDrmKeyProviderInfoRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * AIGC 生音效任务的输出文件信息。
 */
export interface AigcAudioTaskOutputFileInfo {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li><br>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4、flv 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出音频的元信息。</p>
   */
  MetaData?: MediaMetaData
  /**
   * <p>时长</p><p>单位：秒</p>
   */
  Duration?: number
}

/**
 * CreateImageProcessingTemplate返回参数结构体
 */
export interface CreateImageProcessingTemplateResponse {
  /**
   * 图片处理模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频人物重建任务信息。
 */
export interface VideoCharacterSwap {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中。</li><li>FINISH： 已完成。</li></ul>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>视频人物重建任务输入。</p>
   */
  Input?: VideoCharacterSwapInput
  /**
   * <p>视频人物重建任务输出。</p>
   */
  Output?: VideoCharacterSwapOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 制作媒体文件任务信息
 */
export interface ComposeMediaTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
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
   * 制作媒体文件任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 制作媒体文件任务的输入。
   */
  Input?: ComposeMediaTaskInput
  /**
   * 制作媒体文件任务的输出。
   */
  Output?: ComposeMediaTaskOutput
  /**
   * 输出视频的元信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * 视频片头片尾识别任务控制参数
 */
export interface HeadTailConfigureInfoForUpdate {
  /**
   * 视频片头片尾识别任务开关，可选值：
<li>ON：开启智能视频片头片尾识别任务；</li>
<li>OFF：关闭智能视频片头片尾识别任务。</li>
   */
  Switch?: string
}

/**
 * 图片缩放处理。
 */
export interface ImageScale {
  /**
   * 图片缩放的操作类型。可选模式有：
<li>WidthFirst : 指定图片的宽为 Width ，高度等比缩放。</li>
<li>HeightFirst : 指定图片的高为 Height ，宽度等比缩放。</li>
<li>LongEdgeFirst : 指定图片的长边为 LongEdge ，短边等比缩放。</li>
<li>ShortEdgeFirst : 指定图片的短边为 ShortEdge ，长边等比缩放。</li>
<li>Force : 忽略原图宽高比例，指定图片宽度为 Width，高度为 Height ，强行缩放图片，可能导致目标图片变形。</li>
   */
  Type: string
  /**
   * 输出图片的高度，单位为像素。当 Type 取值为 HeightFirst 或 Force 时此字段有效。
   */
  Height?: number
  /**
   * 输出图片的宽度，单位为像素。当 Type 取值为 WidthFirst 或 Force 时此字段有效。
   */
  Width?: number
  /**
   * 输出图片的长边长度，单位为像素。当 Type 取值为 LongEdgeFirst 时此字段有效。
   */
  LongEdge?: number
  /**
   * 输出图片的短边长度，单位为像素。当 Type 取值为 ShortEdgeFirst 时此字段有效。
   */
  ShortEdge?: number
}

/**
 * ModifyEventConfig请求参数结构体
 */
export interface ModifyEventConfigRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>接收事件通知的方式。</p><li>PUSH：[HTTP 回调通知](https://cloud.tencent.com/document/product/266/33779)；</li><li>PULL：[基于消息队列的可靠通知](https://cloud.tencent.com/document/product/266/33779)。</li>
   */
  Mode?: string
  /**
   * <p>采用 <a href="https://cloud.tencent.com/document/product/266/33779">HTTP 回调通知</a> 接收方式时，用于接收 3.0 格式回调的地址。<br>注意：如果带 NotificationUrl  参数且值为空字符串时将会清空 3.0 格式回调地址。</p>
   */
  NotificationUrl?: string
  /**
   * <p>是否接收 <a href="https://cloud.tencent.com/document/product/266/7830">视频上传完成</a> 事件通知， 默认 &quot;OFF&quot; 为忽略该事件通知，&quot;ON&quot; 为接收事件通知。</p>
   */
  UploadMediaCompleteEventSwitch?: string
  /**
   * <p>是否接收 <a href="https://cloud.tencent.com/document/product/266/13434">视频删除完成</a> 事件通知，  默认 &quot;OFF&quot; 为忽略该事件通知，&quot;ON&quot; 为接收事件通知。</p>
   */
  DeleteMediaCompleteEventSwitch?: string
  /**
   * <p>是否接收剪辑固化完成事件通知，  默认 &quot;OFF&quot; 为忽略该事件通知，&quot;ON&quot; 为接收事件通知。</p>
   */
  PersistenceCompleteEventSwitch?: string
  /**
   * <p>回调密钥，由大小写字母及数字组成，最长32字符。配置后将在回调中发送<code>Sign</code>与<code>T</code>字段，可用于鉴权。</p><ul><li><code>Sign</code>：string类型。事件通知安全签名 Sign = MD5（SignKey + T）。说明：腾讯云把加密 SignKey 和 T 进行字符串拼接后通过 MD5 计算得出 Sign 值，并将其放在通知消息里，您的后台服务器在收到通知消息后可以根据同样的算法确认 Sign 是否正确，进而确认消息是否确实来自腾讯云后台。</li><li><code>T</code>：int64类型。过期时间，事件通知签名过期 UNIX 时间戳。来自腾讯云的消息通知默认过期时间是10分钟，如果一条消息通知中的 t 值所指定的时间已经过期，则可以判定这条通知无效，进而可以防止网络重放攻击。T 的格式为十进制 UNIX 时间戳，即从1970年01月01日（UTC/GMT 的午夜）开始所经过的秒数。</li></ul>
   */
  SignKey?: string
}

/**
 * ModifyJustInTimeTranscodeTemplate返回参数结构体
 */
export interface ModifyJustInTimeTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片美颜效果项。
 */
export interface BeautyEffectItem {
  /**
   * <p>是否开启美颜。</p><p>枚举值：</p><ul><li>ON： 开</li><li>OFF： 关</li></ul>
   */
  Switch?: string
  /**
   * <p>美颜项。</p>
   */
  Type?: string
  /**
   * <p>美颜强度。</p>
   */
  Value?: number
  /**
   * <p>附加资源路径。</p>
   */
  ResourcePath?: string
  /**
   * <p>附加信息。</p>
   */
  ExtInfo?: string
}

/**
 * 图片智能内容识别任务输入
 */
export interface ImageContentReviewInput {
  /**
   * 图片智能内容审核模板 ID。当前只支持：
<li>10：所有审核类型均打开。</li>
   */
  Definition: number
}

/**
 * 点播文件视频流信息
 */
export interface MediaVideoStreamItem {
  /**
   * 视频流的码率，单位：bps。
   */
  Bitrate?: number
  /**
   * 视频流的高度，单位：px。
   */
  Height?: number
  /**
   * 视频流的宽度，单位：px。
   */
  Width?: number
  /**
   * 视频流的编码格式，例如 h264。
   */
  Codec?: string
  /**
   * 帧率，单位：hz。
   */
  Fps?: number
  /**
   * 编码标签，仅当 Codec 为 hevc 时有效。
   */
  CodecTag?: string
  /**
   * 画面动态范围信息。
<li><font color=red>注意</font>：在 2023-01-10T00:00:00Z 后处理的转码文件，此字段有效。</li>
   */
  DynamicRangeInfo?: DynamicRangeInfo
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
 * 视频转码播放信息（2017 版）
 */
export interface TranscodePlayInfo2017 {
  /**
   * 播放地址。
   */
  Url?: string
  /**
   * 转码规格 ID，参见[转码参数模板](https://cloud.tencent.com/document/product/266/33476)。
   */
  Definition?: number
  /**
   * 视频流码率平均值与音频流码率平均值之和， 单位：bps。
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
}

/**
 * 视频拆条任务信息，仅当 TaskType 为 SplitMedia，该字段有值。
 */
export interface SplitMediaTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 视频拆条任务详细信息列表。
   */
  FileInfoSet?: Array<SplitMediaTaskSegmentInfo>
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 视频拆条任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * 制作媒体文件任务的输入。
 */
export interface ComposeMediaTaskInput {
  /**
   * 输入的媒体轨道列表，包括视频、音频、图片等素材组成的多个轨道信息。
   */
  Tracks: Array<MediaTrack>
  /**
   * 制作视频文件时使用的画布。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Canvas: Canvas
  /**
   * 输出的媒体文件信息。
   */
  Output: ComposeMediaOutput
}

/**
 * 视频人物重建任务输入。
 */
export interface VideoCharacterSwapInput {
  /**
   * <p>需编辑的输入视频 URL。</p>
   */
  Url?: string
  /**
   * <p>新角色图片 URL。</p>
   */
  CharacterUrl?: string
  /**
   * <p>视频任务重建任务输出配置。</p>
   */
  OutputConfig?: VideoCharacterSwapOutputConfig
}

/**
 * ModifyQualityInspectTemplate请求参数结构体
 */
export interface ModifyQualityInspectTemplateRequest {
  /**
   * <p>模板 ID。</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>音画质检测的配置参数。</p>
   */
  Configs?: Array<QualityInspectConfig>
  /**
   * <p>音画质检测的抽检策略。</p>
   */
  Strategy?: QualityInspectStrategy
  /**
   * <p>（不推荐，使用 Configs 替代）截帧间隔，单位为秒，最小值为 1。</p>
   */
  ScreenshotInterval?: number
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面抖动重影检测的控制参数。</p>
   */
  JitterConfigure?: JitterConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面模糊检测的控制参数。</p>
   */
  BlurConfigure?: BlurConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面低光、过曝检测的控制参数。</p>
   */
  AbnormalLightingConfigure?: AbnormalLightingConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面花屏检测的控制参数。</p>
   */
  CrashScreenConfigure?: CrashScreenConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面黑边、白边、黑屏、白屏检测的控制参数。</p>
   */
  BlackWhiteEdgeConfigure?: BlackWhiteEdgeConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面噪点检测的控制参数。</p>
   */
  NoiseConfigure?: NoiseConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面马赛克检测的控制参数。</p>
   */
  MosaicConfigure?: MosaicConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面二维码检测的控制参数。</p>
   */
  QRCodeConfigure?: QRCodeConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）音频（静音、低音、爆音）检测的控制参数。</p>
   */
  VoiceConfigure?: VoiceConfigureInfoForUpdate
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面质量评价的控制参数。</p>
   */
  QualityEvaluationConfigure?: QualityEvaluationConfigureInfoForUpdate
}

/**
 * DesignVoiceAsync返回参数结构体
 */
export interface DesignVoiceAsyncResponse {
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
 * 场景化 AIGC 生视频任务信息
 */
export interface SceneAigcVideoTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * AIGC 生视频任务的输入信息。
   */
  Input?: SceneAigcVideoTaskInput
  /**
   * AIGC 生视频任务的输出信息。
   */
  Output?: SceneAigcVideoTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * 图片异步处理扩展参数。
 */
export interface ProcessImageAsyncInputExtendedParameter {
  /**
   * <p>输入模型的提示词。</p>
   */
  Prompts?: Array<string>
  /**
   * <p>擦除蒙版。白色区域擦除，黑色区域保留。<br>仅在通用物体人物擦除模板中有效。</p>
   */
  MaskInfo?: ImageMaskInfo
}

/**
 * 转动图任务类型
 */
export interface AnimatedGraphicTaskInput {
  /**
   * 视频转动图模板 ID
   */
  Definition: number
  /**
   * 动图在视频中的起始时间偏移，单位为秒。
<li>不填或填0，表示从视频的起始位置开始；</li>
<li>当数值大于0时（假设为 n），表示从视频的第 n 秒位置开始；</li>
<li>当数值小于0时（假设为 -n），表示从视频结束 n 秒前的位置开始。</li>
   */
  StartTimeOffset: number
  /**
   * 动图在视频中的终止时间偏移，单位为秒。
<li>不填或填0，表示持续到视频的末尾终止；</li>
<li>当数值大于0时（假设为 n），表示持续到视频第 n 秒时终止；</li>
<li>当数值小于0时（假设为 -n），表示持续到视频结束 n 秒前终止。</li>
   */
  EndTimeOffset: number
}

/**
 * 视频形象重建任务输出
 */
export interface VideoFaceSwapOutput {
  /**
   * <p>视频形象重建任务输出文件信息。</p>
   */
  FileInfos?: Array<VideoFaceSwapOutputFileInfo>
}

/**
 * 视频处理任务中的马赛克参数类型
 */
export interface MosaicInput {
  /**
   * 原点位置，目前仅支持：
<li>TopLeft：表示坐标原点位于视频图像左上角，马赛克原点为图片或文字的左上角。</li>
默认值：TopLeft。
   */
  CoordinateOrigin?: string
  /**
   * 马赛克原点距离视频图像坐标原点的水平位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示马赛克 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示马赛克 XPos 为指定像素，如 100px 表示 XPos 为 100 像素。</li>
默认值：0px。
   */
  XPos?: string
  /**
   * 马赛克原点距离视频图像坐标原点的垂直位置。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示马赛克 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示马赛克 YPos 为指定像素，如 100px 表示 YPos 为 100 像素。</li>
默认值：0px。
   */
  YPos?: string
  /**
   * 马赛克的宽度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示马赛克 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
<li>当字符串以 px 结尾，表示马赛克 Width 单位为像素，如 100px 表示 Width 为 100 像素。</li>
默认值：10%。
   */
  Width?: string
  /**
   * 马赛克的高度。支持 %、px 两种格式：
<li>当字符串以 % 结尾，表示马赛克 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
<li>当字符串以 px 结尾，表示马赛克 Height 单位为像素，如 100px 表示 Height 为 100 像素。</li>
默认值：10%。
   */
  Height?: string
  /**
   * 马赛克的起始时间偏移，单位：秒。不填或填0，表示马赛克从画面出现时开始显现。
<li>不填或填0，表示马赛克从画面开始就出现；</li>
<li>当数值大于0时（假设为 n），表示马赛克从画面开始的第 n 秒出现；</li>
<li>当数值小于0时（假设为 -n），表示马赛克从离画面结束 n 秒前开始出现。</li>
   */
  StartTimeOffset?: number
  /**
   * 马赛克的结束时间偏移，单位：秒。
<li>不填或填0，表示马赛克持续到画面结束；</li>
<li>当数值大于0时（假设为 n），表示马赛克持续到第 n 秒时消失；</li>
<li>当数值小于0时（假设为 -n），表示马赛克持续到离画面结束 n 秒前消失。</li>
   */
  EndTimeOffset?: number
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
  /**
   * 智能精彩集锦任务控制参数。
   */
  HighlightConfigure?: HighlightsConfigureInfo
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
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
   * @deprecated
   */
  SegmentSet?: Array<AiRecognitionTaskObjectSeqmentItem>
  /**
   * 物体出现的片段列表。
   */
  RecognitionSegmentSet?: Array<AiRecognitionTaskObjectSegmentItem>
}

/**
 * DeleteImageProcessingTemplate返回参数结构体
 */
export interface DeleteImageProcessingTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 视频转绘任务的输出文件信息。
 */
export interface AigcVideoRedrawOutputFileInfo {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储；</li> <li>Temporary：临时存储；</li>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4、flv 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出视频的元信息。当 StorageMode 为 Permanent 时有效。</p>
   */
  MetaData?: MediaMetaData
}

/**
 * 基于签名的 Key 防盗链信息
 */
export interface UrlSignatureAuthPolicy {
  /**
   * [Key 防盗链](https://cloud.tencent.com/document/product/266/14047)设置状态，可选值：
<li>Enabled: 启用。</li>
<li>Disabled: 禁用。</li>
   */
  Status: string
  /**
   * [Key 防盗链](https://cloud.tencent.com/document/product/266/14047)中用于生成签名的密钥。
EncryptedKey 字符串的长度为8~40个字节，不能包含不可见字符。
   */
  EncryptedKey?: string
}

/**
 * ModifyVodDomainConfig返回参数结构体
 */
export interface ModifyVodDomainConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 点播文件指定时间点截图信息
 */
export interface MediaSnapshotByTimeOffsetInfo {
  /**
   * 特定规格的指定时间点截图信息集合。目前每种规格只能有一套截图。
   */
  SnapshotByTimeOffsetSet: Array<MediaSnapshotByTimeOffsetItem>
}

/**
 * 即时转码视频模板配置。
 */
export interface VideoConfigureInfo {
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 1920]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>

默认值：0。
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 1920]，单位：px。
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
   * 视频流的码率，取值范围：0 和 [128, 10000]，单位：kbps。
当取值为 0，表示由云点播自动设置码率。
   */
  Bitrate?: number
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
 * ModifyRebuildMediaTemplate返回参数结构体
 */
export interface ModifyRebuildMediaTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEnhanceMediaTemplate请求参数结构体
 */
export interface CreateEnhanceMediaTemplateRequest {
  /**
   * 输出文件封装格式，可选值：mp4、flv、hls。
   */
  Container: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质重生模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * <p>音画质重生视频控制信息。</p>
   */
  RebuildVideoInfo?: RebuildVideoInfo
  /**
   * <p>音画质重生音频控制信息。</p>
   */
  RebuildAudioInfo?: RebuildAudioInfo
  /**
   * 输出目标视频控制信息。
   */
  TargetVideoInfo?: RebuildMediaTargetVideoStream
  /**
   * 输出目标音频控制信息。
   */
  TargetAudioInfo?: RebuildMediaTargetAudioStream
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveAudio?: number
}

/**
 * 视频打点信息
 */
export interface MediaKeyFrameDescItem {
  /**
   * 打点的视频偏移时间，单位：秒。
   */
  TimeOffset: number
  /**
   * 打点的内容字符串，限制 1-128 个字符。
   */
  Content: string
}

/**
 * 语音翻译识别控制参数
 */
export interface AsrTranslateConfigureInfoForUpdate {
  /**
   * 语音翻译识别任务开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li><font color=red>注意：</font>语音翻译识别任务本身会返回 ASR 全文识别结果，为避免重复收费，因此禁止同时开启语音翻译识别和 ASR 全文识别功能项。
   */
  Switch?: string
  /**
   * 媒体源语言，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>vi：越南语；</li>
<li>ms：马来语；</li>
<li>th：泰语；</li>
<li>pt：葡萄牙语；</li>
<li>tr：土耳其语；</li>
<li>ar：阿拉伯语；</li>
<li>es：西班牙语；</li>
<li>hi：印地语；</li>
<li>fr：法语。</li>
   */
  SrcLanguage?: string
  /**
   * 翻译目标语言。
若此参数填写空字符串，则表示只进行语音全文识别，不进行翻译（计费项与 AsrFullTextConfigure 语音全文识别一致）；
否则，此参数的取值范围分为如下几种情况：
当 SrcLanguage 为 zh（中文）时，取值范围：
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语；</li>
<li>vi：越南语；</li>
<li>id：印尼语；</li>
<li>th：泰语；</li>
<li>ms：马来语。</li>
当 SrcLanguage 为 en（英文）时，取值范围：
<li>zh：中文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语；</li>
<li>vi：越南语；</li>
<li>id：印尼语；</li>
<li>th：泰语；</li>
<li>ms：马来语；</li>
<li>ar：阿拉伯语；</li>
<li>hi：印地语。</li>
当 SrcLanguage 为 ja（日文）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ko：韩文。</li>
当 SrcLanguage 为 ko（韩文）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文。</li>
当 SrcLanguage 为 vi（越南语）或 ms（马来语）或 th（泰语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文。</li>
当 SrcLanguage 为 pt（葡萄牙语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语。</li>
当 SrcLanguage 为 tr（土耳其语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
当 SrcLanguage 为 es（西班牙语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
当 SrcLanguage 为 ar（阿拉伯语）或 hi（印地语）时，取值范围：
<li>en：英文。</li>
当 SrcLanguage 为 fr（法语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
   */
  DstLanguage?: string
  /**
   * 字幕格式列表操作信息。
   */
  SubtitleFormatsOperation?: SubtitleFormatsOperation
  /**
   * 指定字幕名称，长度限制：64 个字符。该值将用于播放器展示。
   */
  SubtitleName?: string
}

/**
 * 场景化 AIGC 生图任务信息
 */
export interface SceneAigcImageTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * AIGC 生图任务的输入信息。
   */
  Input?: SceneAigcImageTaskInput
  /**
   * AIGC 生图任务的输出信息。
   */
  Output?: SceneAigcImageTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * RebuildMediaByTemplate请求参数结构体
 */
export interface RebuildMediaByTemplateRequest {
  /**
   * 媒体文件 ID。
   */
  FileId: string
  /**
   * 视频重生模板 ID。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: string
  /**
   * 起始偏移时间，单位：秒，不填表示从视频开始截取。
   */
  StartTimeOffset?: number
  /**
   * 结束偏移时间，单位：秒，不填表示截取到视频末尾。
   */
  EndTimeOffset?: number
  /**
   * 视频重生后的文件配置。
   */
  OutputConfig?: RebuildMediaOutputConfig
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * ModifyVodDomainConfig请求参数结构体
 */
export interface ModifyVodDomainConfigRequest {
  /**
   * <p>域名。</p>
   */
  Domain: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p><a href="/document/product/266/14046">Referer 防盗链</a>规则。</p>
   */
  RefererAuthPolicy?: RefererAuthPolicy
  /**
   * <p><a href="/document/product/266/14047">Key 防盗链</a>规则。</p>
   */
  UrlSignatureAuthPolicy?: UrlSignatureAuthPolicy
  /**
   * <p>QUIC 配置。</p>
   */
  QUICConfig?: DomainQUICConfig
  /**
   * <p>IP 访问限制规则。</p>
   */
  IPFilterPolicy?: IPFilterPolicy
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
 * 自适应码流任务的输出结果。
 */
export interface ComplexAdaptiveDynamicStreamingTaskOutput {
  /**
   * 自适应码流模板 ID。
   */
  Definition?: number
  /**
   * 自适应码流打包格式。可选值：
<li>HLS；</li>
<li>MPEG-DASH。</li>
   */
  Format?: string
  /**
   * DRM 方案类型。可选值：
<li>空字符串：无加密；</li>
<li>SimpleAES；</li>
<li>Widevine；</li>
<li>FairPlay。</li>
   */
  DrmType?: string
  /**
   * 自适应码流的播放地址。
   */
  Url?: string
}

/**
 * VideoCharacterSwap返回参数结构体
 */
export interface VideoCharacterSwapResponse {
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
 * MPS字幕压制模块文字阴影配置
 */
export interface MPSSubtitleShadowConfig {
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
 * 自适应码流任务信息。
 */
export interface ComplexAdaptiveDynamicStreamingTaskResult {
  /**
   * 任务状态，取值：
<li>PROCESSING：处理中；</li>
<li>SUCCESS：已完成；</li>
<li>FAIL：失败。</li>
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 转码进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 自适应码流任务的输入。
   */
  Input?: ComplexAdaptiveDynamicStreamingTaskInput
  /**
   * 自适应码流任务的输出。
   */
  Output?: ComplexAdaptiveDynamicStreamingTaskOutput
}

/**
 * ConfirmEvents请求参数结构体
 */
export interface ConfirmEventsRequest {
  /**
   * 事件句柄，即 [拉取事件通知](/document/product/266/33433) 接口输出参数中的 EventSet. EventHandle 字段。
数组长度限制：16。
   */
  EventHandles: Array<string>
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * CreateAIRecognitionTemplate返回参数结构体
 */
export interface CreateAIRecognitionTemplateResponse {
  /**
   * 音视频内容识别模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片异步处理任务信息。
 */
export interface ProcessImageAsyncInput {
  /**
   * <p>图片处理的FileId。</p>
   */
  FileId?: string
  /**
   * <p>图片URL。</p>
   */
  Url?: string
  /**
   * <p>图片处理参数。</p>
   */
  ImageTaskInput?: ProcessImageAsyncTaskInput
  /**
   * <p>图片处理任务的输出媒体文件配置。</p>
   */
  OutputConfig?: ProcessImageAsyncOutputConfig
}

/**
 * ModifySubAppIdStatus请求参数结构体
 */
export interface ModifySubAppIdStatusRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId: number
  /**
   * 应用状态，取值范围：
<li>On：启用。</li>
<li>Off：停用。</li>
<li>Destroyed：销毁。</li>
当前状态如果是 Destoying ，不能进行启用操作，需要等待销毁完成后才能重新启用。
   */
  Status: string
}

/**
 * DeleteBlindWatermarkTemplate请求参数结构体
 */
export interface DeleteBlindWatermarkTemplateRequest {
  /**
   * 数字水印模板唯一标识。
   */
  Definition: number
  /**
   * 点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。
   */
  SubAppId?: number
}

/**
 * CreateSubAppId返回参数结构体
 */
export interface CreateSubAppIdResponse {
  /**
   * <p>新创建的应用 ID。</p>
   */
  SubAppId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能抠图配置。
 */
export interface AiCutOutConfig {
  /**
   * <p>能力配置开关，可选值：  ON：开启； OFF：关闭。 默认值：ON。</p>
   */
  Switch?: string
  /**
   * <p>抠图目标类型指定：&quot;foreground&quot; / &quot;pattern&quot;</p>
   */
  Type?: string
  /**
   * <p>图案抠图配置。仅在Type为pattern时生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PatternConfig?: PatternConfig
  /**
   * <p>抠图模型选择，可不填。</p><p>枚举值：</p><ul><li>cutout-1.0-lite： 基础版，速度最快</li><li>cutout-1.0-flash： 标准版，质量-速度平衡</li></ul>
   */
  Model?: string
}

/**
 * 暴恐信息
 */
export interface AiReviewTerrorismTaskOutput {
  /**
   * 视频暴恐评分，分值为0到100。
   */
  Confidence: number
  /**
   * 暴恐结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion: string
  /**
   * 视频暴恐结果标签，取值范围：
<li>guns：武器枪支。</li>
<li>crowd：人群聚集。</li>
<li>police：警察部队。</li>
<li>bloody：血腥画面。</li>
<li>banners：暴恐旗帜。</li>
<li>militant：武装分子。</li>
<li>explosion：爆炸火灾。</li>
<li>terrorists：暴恐人物。</li>
<li>scenario：暴恐画面。</li>
   */
  Label: string
  /**
   * 有暴恐嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet: Array<MediaContentReviewSegmentItem>
  /**
   * 暴恐嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl: string
  /**
   * 暴恐嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime: string
}

/**
 * 音频分离配置。
 */
export interface AudioSeparateInfo {
  /**
   * 音频分离控制开关，可选值：
<li>ON：开启音频分离；</li>
<li>OFF：关闭音频分离。</li>
   */
  Switch: string
  /**
   * 场景类型，可选值：
<li>normal：人声背景声场景</li>
<li>music：演唱伴奏场景</li>
默认值：normal。
   */
  Type?: string
  /**
   * 输出音轨，可选值：
<li>vocal：输出人声</li>
<li>background：应用场景为normal时输出背景声，应用场景为music时输出伴奏</li>
默认值：vocal。
   */
  Track?: string
}

/**
 * 异步获取 AIGC 人脸信息输出
 */
export interface DescribeAigcFaceInfoAsyncOutput {
  /**
   * <p>人脸信息。</p>
   */
  FaceInfoSet?: Array<AigcFaceInfo>
}

/**
 * 音画质检测任务的输入。
 */
export interface QualityInspectTaskInput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 音画质检测模板 ID。
   */
  Definition?: number
}

/**
 * 违禁任务控制参数
 */
export interface ProhibitedConfigureInfo {
  /**
   * 语音违禁控制参数。
   */
  AsrReviewInfo?: ProhibitedAsrReviewTemplateInfo
  /**
   * 文本违禁控制参数。
   */
  OcrReviewInfo?: ProhibitedOcrReviewTemplateInfo
}

/**
 * DRM 自适应码流播放信息
 */
export interface DrmStreamingsInfo {
  /**
   * 保护类型为 SimpleAES 的转自适应码流模板 ID。
   */
  SimpleAesDefinition?: number
  /**
   * 保护类型为 Widevine 的转自适应码流模板 ID。
   */
  WidevineDefinition?: number
  /**
   * 保护类型为 FairPlay 的转自适应码流模板 ID。
   */
  FairPlayDefinition?: number
}

/**
 * SplitMedia请求参数结构体
 */
export interface SplitMediaRequest {
  /**
   * 视频的 ID。
   */
  FileId: string
  /**
   * 视频拆条任务信息列表，最多同时支持100个拆条信息。
   */
  Segments: Array<SplitMediaTaskConfig>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 标识来源上下文，用于透传用户请求信息，在 SplitMediaComplete 回调和任务流状态变更回调将返回该字段值，最长 1000个字符。
   */
  SessionContext?: string
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
}

/**
 * Ocr 文字涉及令人不安全的信息
 */
export interface AiReviewTerrorismOcrTaskOutput {
  /**
   * Ocr 文字有涉及令人不安全信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字有涉及令人不安全信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉及令人不安全信息嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
  /**
   * Ocr 文字有涉及令人不安全信息嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Ocr 文字有涉及令人不安全信息嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * AIGC 声音复刻输入文件信息
 */
export interface AigcAudioCloneInputFileInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：1. 推荐使用小于10M的图片；2. 图片格式的取值为：jpeg，jpg, png。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：1. 推荐使用小于10M的图片；2. 图片格式的取值为：jpeg，jpg, png。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Url?: string
}

/**
 * 智能分析结果
 */
export interface AiAnalysisResult {
  /**
   * 任务的类型，可以取的值有：
<li>Classification：智能分类</li>
<li>Cover：智能封面</li>
<li>Tag：智能标签</li>
<li>FrameTag：智能按帧标签</li>
<li>Highlight：智能精彩集锦</li>
   */
  Type?: string
  /**
   * 视频内容分析智能分类任务的查询结果，当任务类型为 Classification 时有效。
   */
  ClassificationTask?: AiAnalysisTaskClassificationResult
  /**
   * 视频内容分析智能封面任务的查询结果，当任务类型为 Cover 时有效。
   */
  CoverTask?: AiAnalysisTaskCoverResult
  /**
   * 视频内容分析智能标签任务的查询结果，当任务类型为 Tag 时有效。
   */
  TagTask?: AiAnalysisTaskTagResult
  /**
   * 视频内容分析智能按帧标签任务的查询结果，当任务类型为 FrameTag 时有效。
   */
  FrameTagTask?: AiAnalysisTaskFrameTagResult
  /**
   * 视频内容分析智能精彩集锦任务的查询结果，当任务类型为 Highlight 时有效。
   */
  HighlightTask?: AiAnalysisTaskHighlightResult
}

/**
 * 降码率任务转自适应码流结果类型
 */
export interface ReduceMediaBitrateAdaptiveDynamicStreamingResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 对视频转自适应码流任务的输入。
   */
  Input?: AdaptiveDynamicStreamingTaskInput
  /**
   * 对视频转自适应码流任务的输出。
   */
  Output?: AdaptiveDynamicStreamingInfoItem
}

/**
 * DeleteVoice返回参数结构体
 */
export interface DeleteVoiceResponse {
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
 * 用于生成混元 3D 模型的已有模型信息。
 */
export interface AigcHunyuan3DMeshInfo {
  /**
   * <p>输入的文件类型。取值有： <li>File：点播文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：图片格式的取值为：支持 glb、obj。</p>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：文件格式的取值为：支持 glb、obj。</p>
   */
  Url?: string
}

/**
 * AttachMediaSubtitles返回参数结构体
 */
export interface AttachMediaSubtitlesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TextToSpeechAsync返回参数结构体
 */
export interface TextToSpeechAsyncResponse {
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
 * CreateDomainVerifyRecord返回参数结构体
 */
export interface CreateDomainVerifyRecordResponse {
  /**
   * DNS解析信息
   */
  DNSVerifyInfo?: DNSVerifyInfo
  /**
   * 文件验证信息
   */
  FileVerifyInfo?: FileVerifyInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExtractCopyRightWatermark返回参数结构体
 */
export interface ExtractCopyRightWatermarkResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 点播文件转码信息
 */
export interface MediaTranscodeInfo {
  /**
   * 各规格的转码信息集合，每个元素代表一个规格的转码结果。
   */
  TranscodeSet: Array<MediaTranscodeItem>
}

/**
 * ListFiles请求参数结构体
 */
export interface ListFilesRequest {
  /**
   * 点播[应用](/document/product/266/14574) ID。
   */
  SubAppId: number
  /**
   * 对象键匹配前缀，限定响应中只包含指定前缀的对象键。
   */
  Prefix?: string
  /**
   * 一个字符的分隔符，用于对对象键进行分组。所有对象键中从 prefix 或从头（如未指定 prefix）到首个 delimiter 之间相同的部分将作为 CommonPrefixes 下的一个 Prefix 节点。被分组的对象键不再出现在后续对象列表中。
   */
  Delimiter?: string
  /**
   * <p>单次返回最大的条目数量，默认值为100，最小为1，最大为100。</p>
   */
  MaxKeys?: number
  /**
   * 起始对象键标记
   */
  Marker?: string
  /**
   * 文件类型。匹配集合中的任意元素： <li>Video: 视频文件</li> <li>Audio: 音频文件</li> <li>Image: 图片文件</li>
   */
  Categories?: Array<string>
}

/**
 * 播放器子流名字信息
 */
export interface ResolutionNameInfo {
  /**
   * 视频短边长度，单位：像素。
   */
  MinEdgeLength: number
  /**
   * 展示名字。
   */
  Name: string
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
 * SetAigcWhitelist请求参数结构体
 */
export interface SetAigcWhitelistRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>AIGC任务类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li></ul>
   */
  AigcType: string
  /**
   * <p>模型白名单开关</p><p>枚举值：</p><ul><li>ON： 打开，只有允许调用ModelWhitelist中列出的模型</li><li>OFF： 关闭，允许调用所有模型</li></ul>
   */
  ModelWhitelistSwitch: string
  /**
   * <p>IP白名单开关</p><p>枚举值：</p><ul><li>ON： 打开，只允许IpWhitelist中列出的IP段进行调用</li><li>OFF： 关闭，允许所有IP进行调用</li></ul>
   */
  IpWhitelistSwitch: string
  /**
   * <p>模型白名单列表</p>
   */
  ModelWhitelist?: Array<AigcWhitelistModel>
  /**
   * <p>IP白名单的CIDR列表</p>
   */
  IpWhitelist?: Array<string>
}

/**
 * ParseStreamingManifest请求参数结构体
 */
export interface ParseStreamingManifestRequest {
  /**
   * <p>待解析的索引文件内容。</p>
   */
  MediaManifestContent: string
  /**
   * <p>视频索引文件格式。默认 m3u8 格式。</p><li>m3u8</li><li>mpd</li>
   */
  ManifestType?: string
}

/**
 * 图片审核结果。
 */
export interface ReviewImageResult {
  /**
   * 图片审核的结果建议，取值范围：
<li>pass：建议通过；</li>
<li>review：建议复审；</li>
<li>block：建议封禁。</li>
   */
  Suggestion?: string
  /**
   * 当 Suggestion 为 review 或 block 时有效，表示最可能的违规的标签，取值范围：
<li>Porn：色情；</li>
<li>Terror：暴力；</li>
<li>Polity：不适宜的信息；</li>
<li>Ad：广告；</li>
<li>Illegal：违法；</li>
<li>Abuse：谩骂。</li>
   */
  Label?: string
  /**
   * 当 Suggestion 为 review 或 block 时有效，表示最可能的违禁的形式，取值范围：
<li>Image：画面上的人物或图标；</li>
<li>OCR：画面上的文字。</li>
   */
  Form?: string
  /**
   * 有违规信息的嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 10个 元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<ReviewImageSegmentItem>
  /**
   * 涉及违规信息的嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 涉及违规信息的嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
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
   * 视频智能标签模板 ID。
   */
  Definition?: number
}

/**
 * CloneVoiceAsync请求参数结构体
 */
export interface CloneVoiceAsyncRequest {
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>模型名，不填默认为MiniMax模型。</p> 枚举值： <ul><li>MiniMax</li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>克隆音频base64编码。</p>
   */
  AudioData?: string
  /**
   * <p>克隆音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>克隆文件FileID，AudioData及AudioUrl为空时有效</p>
   */
  AudioFileId?: string
  /**
   * <p>语言增强，如 "zh" "en" "auto"，默认 "auto"</p>
   */
  LanguageBoost?: string
  /**
   * <p><strong>ExtParam</strong> JSON 字符串字段，用于指定各模型的高级音色参数。</p><hr><h3 id="Clone">通用参数</h3><ul><li>text（string）：试听文本，最大 1000 字符；传入后返回试听音频 DemoAudio</li><li>tts_model（string）：试听文本合成模型，text 非空时必填；按 ModelName 模型系列白名单校验</li><li>text_lang（string）：试听文本语言，如 zh</li><li>voice_profile.name（string）：音色名称</li><li>voice_profile.description（string）：音色描述</li><li>voice_profile.gender（string）：性别，可选 male、female、unknown</li><li>voice_profile.age（string）：年龄段，可选 child、teenager、youth、middle_aged、senior、unknown</li><li>voice_profile.languages（array of string）：语言，如 ["zh"]</li><li>voice_profile.labels（array of string）：标签，如 ["磁性"]</li><li>voice_profile.scenes（array of string）：场景，如 ["解说"]</li></ul><hr><h3 id="CloneElevenLabs">ElevenLabs</h3><ul><li>voice_name（string）：音色名称；未传时回退取 voice_profile.name，两者都缺时使用默认名称</li><li>description（string）：音色描述；未传时回退取 voice_profile.description</li><li>labels（map&lt;string,string&gt;）：音色标签，官方推荐键 language、accent、gender、age；最多 16 项，键值各不超过 256 字节</li><li>remove_background_noise（boolean）：是否用音频隔离模型去除背景噪声，默认 false；样本本身无噪声时开启可能降低质量</li></ul><hr>
   */
  ExtParam?: string
  /**
   * <p>标识来源上下文，用于透传用户请求信息，在回调和任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
}

/**
 * DescribeStorageDetails返回参数结构体
 */
export interface DescribeStorageDetailsResponse {
  /**
   * 存储统计数据，每5分钟或每天一条数据。
   */
  Data?: Array<StatDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PullEvents返回参数结构体
 */
export interface PullEventsResponse {
  /**
   * 事件列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventSet?: Array<EventContent>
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 转码进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 转码任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 转码任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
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
 * CreateCLSLogset返回参数结构体
 */
export interface CreateCLSLogsetResponse {
  /**
   * 日志集 ID。
   */
  LogsetId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频处理任务类型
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
   * 对视频截图做封面任务列表。
   */
  CoverBySnapshotTaskSet?: Array<CoverBySnapshotTaskInput>
  /**
   * 对视频转自适应码流任务列表。
   */
  AdaptiveDynamicStreamingTaskSet?: Array<AdaptiveDynamicStreamingTaskInput>
}

/**
 * 输出的视频流信息
 */
export interface OutputVideoStream {
  /**
   * 视频流的编码格式，可选值：
<li>libx264：H.264 编码 </li>
默认值：libx264。
   */
  Codec?: string
  /**
   * 视频帧率，取值范围：[0, 60]，单位：Hz。
默认值：0，表示和第一个视频轨的第一个视频片段的视频帧率一致。
   */
  Fps?: number
}

/**
 * ModifyDefaultDistributionConfig请求参数结构体
 */
export interface ModifyDefaultDistributionConfigRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 分发域名，取值为点播域名列表里的域名。不填或者填空，表示不修改域名。
   */
  Domain?: string
  /**
   * 分发协议，取值为 HTTP 或者 HTTPS。
   */
  Scheme?: string
  /**
   * 播放密钥，由大小写字母（a - Z）或者数字（0 - 9）组成，长度在8 - 20个字符之间。
   */
  PlayKey?: string
}

/**
 * 任务流模板详情
 */
export interface ProcedureTemplate {
  /**
   * <p>任务流名字。</p>
   */
  Name?: string
  /**
   * <p>任务流模板类型，取值范围：</p><li>Preset：系统预置任务流模板；</li><li>Custom：用户自定义任务流模板。</li>
   */
  Type?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>视频处理类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaProcessTask?: MediaProcessTaskInput
  /**
   * <p>AI 智能审核类型任务参数 *。<br><font color="red">*：该参数用于发起旧版审核，不建议使用。推荐使用 ReviewAudioVideoTask 参数发起审核。</font></p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiContentReviewTask?: AiContentReviewTaskInput
  /**
   * <p>AI 智能内容分析类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AiAnalysisTask?: AiAnalysisTaskInput
  /**
   * <p>AI 内容识别类型任务参数。</p>
   */
  AiRecognitionTaskSet?: Array<AiRecognitionTaskInput>
  /**
   * <p>该参数已不推荐使用，建议使用 AiRecognitionTaskSet。</p>
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  AiRecognitionTask?: AiRecognitionTaskInput
  /**
   * <p>微信小程序发布任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MiniProgramPublishTask?: WechatMiniProgramPublishTaskInput
  /**
   * <p>音视频审核类型任务参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewAudioVideoTask?: ProcedureReviewAudioVideoTaskInput
  /**
   * <p>导入智能媒资知识库任务参数。</p>
   */
  ImportMediaKnowledgeTaskSet?: Array<ImportMediaKnowledgeTaskInput>
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
}

/**
 * DescribeLicenseUsageData返回参数结构体
 */
export interface DescribeLicenseUsageDataResponse {
  /**
   * License 查询次数统计数据，展示所查询 License 次数的明细数据。
   */
  LicenseUsageDataSet?: Array<LicenseUsageDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名信息
 */
export interface DomainDetailInfo {
  /**
   * <p>域名名称。</p>
   */
  Domain?: string
  /**
   * <p>加速地区信息。</p>
   */
  AccelerateAreaInfos?: Array<AccelerateAreaInfo>
  /**
   * <p>部署状态，取值有：</p><li>Online：上线；</li><li>Deploying：部署中；</li><li>Locked: 锁定中，出现该状态时，无法对该域名进行部署变更。</li>
   */
  DeployStatus?: string
  /**
   * <p>HTTPS 配置信息。</p>
   */
  HTTPSConfig?: DomainHTTPSConfig
  /**
   * <p><a href="https://cloud.tencent.com/document/product/266/14047">Key 防盗链</a>配置信息。</p>
   */
  UrlSignatureAuthPolicy?: UrlSignatureAuthPolicy
  /**
   * <p><a href="https://cloud.tencent.com/document/product/266/14046">Referer 防盗链</a>配置信息。</p>
   */
  RefererAuthPolicy?: RefererAuthPolicy
  /**
   * <p>域名添加到腾讯云点播系统中的时间。<li>格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</li></p>
   */
  CreateTime?: string
  /**
   * <p>域名 QUIC 配置信息。</p>
   */
  QUICConfig?: DomainQUICConfig
  /**
   * <p>IP 访问限制配置信息。</p>
   */
  IPFilterPolicy?: IPFilterPolicy
  /**
   * <p>域名类型，取值有： <li>VOD：使用 VOD 产品分发的域名；</li> <li>EdgeOne：使用 EdgeOne 产品分发的域名。</li></p>
   */
  Type?: string
}

/**
 * 创建主体输出信息。
 */
export interface CreateAigcSubjectOutput {
  /**
   * <p>主体ID。</p>
   */
  SubjectId?: string
  /**
   * <p>主体信息。</p>
   */
  SubjectInfo?: string
}

/**
 * 语义搜索结果。
 */
export interface SemanticsSearchResult {
  /**
   * <p>媒体文件唯一标识 ID。</p>
   */
  FileId?: string
  /**
   * <p>智能媒资为当前片段生成的标题</p>
   */
  Title?: string
  /**
   * <p>视频在本次检索中的得分，得分越高和检索值越相似，取值范围[0,1]</p>
   */
  Score?: number
  /**
   * <p>视频片段的开始时间，单位：秒</p>
   */
  StartTimeOffset?: number
  /**
   * <p>视频片段的结束时间，单位：秒</p>
   */
  EndTimeOffset?: number
}

/**
 * MPS智能任务
 */
export interface MPSAiMediaTask {
  /**
   * MPS智能任务的模板 ID
   */
  Definition?: number
  /**
   * MPS智能任务输出文件集合
   */
  OutputFile?: Array<MPSOutputFileInfo>
  /**
   * MPS智能任务返回的结果，该字段对应 MPS 任务返回中的Output结果，以 JSON 格式返回
不同MPS任务输出结果结构不同，具体返回内容参考MPS任务输出结构体
[智能分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskClassificationOutput)
[智能封面结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskCoverOutput)
[智能标签结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskTagOutput)
[智能按帧标签分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskFrameTagOutput)
[智能高光结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHighlightOutput)
[智能拆条结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskSegmentOutput)
[智能片头片尾结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHeadTailOutput)
[智能摘要结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDescriptionOutput)
[智能横转竖结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHorizontalToVerticalOutput)
[智能译制结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDubbingOutput)
[智能视频理解结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskVideoComprehensionOutput)
[智能字幕语音全文识别结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskAsrFullTextResultOutput)
[智能字幕翻译结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTransTextResultOutput)
[智能字幕纯字幕文件翻译结果](https://cloud.tencent.com/document/product/862/37615#PureSubtitleTransResultOutput)
[智能字幕文字提取字幕结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTextResultOutput)


   */
  OutputText?: string
}

/**
 * DescribeImageReviewUsageData请求参数结构体
 */
export interface DescribeImageReviewUsageDataRequest {
  /**
   * 起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 结束日期，需大于等于起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * AI 视频智能分析输入参数类型
 */
export interface MPSAiAnalysisTaskInput {
  /**
   * <p>视频内容分析模板 ID。</p>
   */
  Definition: number
  /**
   * <p>扩展参数，其值为序列化的 json字符串。注意：此参数为定制需求参数，参考如下：<a href="https://cloud.tencent.com/document/product/862/101530">智能擦除</a><a href="https://cloud.tencent.com/document/product/862/112098">智能拆条</a><a href="https://cloud.tencent.com/document/product/862/107280">高光集锦</a><a href="https://cloud.tencent.com/document/product/862/112112">智能横转竖</a></p>
   */
  ExtendedParameter?: string
}

/**
 * DescribeEventConfig返回参数结构体
 */
export interface DescribeEventConfigResponse {
  /**
   * 接收事件通知的方式。"PUSH" 为 [普通回调](https://cloud.tencent.com/document/product/266/33779#.E6.99.AE.E9.80.9A.E5.9B.9E.E8.B0.83)，"PULL" 为 [可靠回调](https://cloud.tencent.com/document/product/266/33779#.E5.8F.AF.E9.9D.A0.E5.9B.9E.E8.B0.83)。
   */
  Mode?: string
  /**
   * 采用 [普通回调](https://cloud.tencent.com/document/product/266/33779#.E6.99.AE.E9.80.9A.E5.9B.9E.E8.B0.83) 模式时，用于接收 V3 版本事件通知的地址。
   */
  NotificationUrl?: string
  /**
   * 是否接收 [视频上传完成](https://cloud.tencent.com/document/product/266/7830) 事件通知，"OFF" 为忽略该事件通知，"ON" 为接收事件通知。
   */
  UploadMediaCompleteEventSwitch?: string
  /**
   * 是否接收 [视频删除完成](https://cloud.tencent.com/document/product/266/13434) 事件通知，"OFF" 为忽略该事件通知，"ON" 为接收事件通知。
   */
  DeleteMediaCompleteEventSwitch?: string
  /**
   * 是否接收剪辑固化完成事件通知，"OFF" 为忽略该事件通知，"ON" 为接收事件通知。
   */
  PersistenceCompleteEventSwitch?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCdnLogs返回参数结构体
 */
export interface DescribeCdnLogsResponse {
  /**
   * <p>日志下载链接总数量。</p>
   */
  TotalCount?: number
  /**
   * <p>海外CDN节点的日志下载列表。如果域名没有开启海外加速，忽略该参数。</p>
   */
  OverseaCdnLogs?: Array<CdnLogInfo>
  /**
   * <p>国内CDN节点的日志下载列表。</p>
   */
  DomesticCdnLogs?: Array<CdnLogInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除模板去字幕配置
 */
export interface MPSSmartEraseSubtitleConfig {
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
   * <p>字幕语言，用于指导OCR识别，默认取zh_en；仅当OcrSwitch取"ON"时生效。</p><ul><li>zh_en 中英文</li><li>multi 其他<br>其他具体支持识别如下语言：<br>中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语</li></ul>
   */
  SubtitleLang?: string
  /**
   * <p>字幕文件格式，默认取vtt；仅当OcrSwitch取"ON"时生效。</p><ul><li>srt srt格式</li><li>vtt WebVTT格式</li><li>当填写SubtitleEmbedId时可以取值空字符串，表示不输出字幕文件</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>是否开启字幕翻译，默认取OFF；仅当OcrSwitch取"ON"时生效。</p><ul><li>ON 开启</li><li>OFF 关闭</li></ul>
   */
  TransSwitch?: string
  /**
   * <p>字幕翻译目标语言，默认取en；仅当TransSwitch取"ON"时生效。<br>当前支持以下语言：<br>zh：简体中文<br>en：英语<br>ja：日语<br>ko：韩语<br>fr：法语<br>es：西班牙语<br>it：意大利语<br>de：德语<br>tr：土耳其语<br>ru：俄语<br>pt：葡萄牙语<br>vi：越南语<br>id：印度尼西亚语<br>ms：马来语<br>th：泰语<br>ar：阿拉伯语<br>hi：印地语</p>
   */
  TransDstLang?: string
  /**
   * <p>自动擦除自定义区域。<br>对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。<br>注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  AutoAreas?: Array<MPSEraseArea>
  /**
   * <p>指定擦除自定义区域。<br>对选定区域，在选定时间段内不进行检测识别直接进行擦除。<br>注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  CustomAreas?: Array<MPSEraseTimeArea>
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
 * AIGC 生视频任务的输出信息。
 */
export interface AigcVideoTaskOutput {
  /**
   * <p>AIGC 生视频任务的输出文件信息。</p>
   */
  FileInfos?: Array<AigcVideoTaskOutputFileInfo>
  /**
   * <p>任务类型为 Procedure 的任务 ID。若发起<a href="https://cloud.tencent.com/document/product/266/126239">创建 AIGC 生视频任务</a>时指定了任务流模板(Procedure)，当该任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。</p>
   */
  ProcedureTaskIds?: Array<string>
  /**
   * <p>输入视频时长，单位：秒。</p>
   */
  TotalInputVideoDuration?: number
  /**
   * <p>AIGC 生视频任务的用量信息。</p>
   */
  Usage?: AigcVideoTaskUsage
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
 * AI 生成商品360度展示视频参数配置
 */
export interface ProductShowcaseConfig {
  /**
   * 镜头运动方式。支持的值：AutoMatch（自动匹配）、ZoomIn（推进）、ZoomOut（拉远）、GlideRight（右移）、GlideLeft（左移）、CraneDown（下降）
   */
  CameraMovement?: string
}

/**
 * CreateAigcSubject请求参数结构体
 */
export interface CreateAigcSubjectRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>主体名称。</p>
   */
  SubjectName?: string
  /**
   * <p>主体图片，至少上传 1 张主体图片。* 注1：支持传入图片URL（确保可访问）；* 注2：最多支持输入 3 张图；* 注3：图片支持 png、jpeg、jpg、webp格式；* 注4：图片比例需要小于 1:4 或者 4:1 ；* 注5：图片大小不超过 50 MB；</p>
   */
  SubjectImages?: Array<string>
  /**
   * <p>视频参考支持上传 1 个主体视频</p><ul><li>注1：仅参考生viduq2-pro模型支持使用视频主体</li><li>注2：最多支持上传 1个5秒 的视频</li><li>注3：视频支持 mp4、avi、mov格式</li><li>注4：视频像素不能小于 128*128，且比例需要小于1:4或者4:1，且大小不超过100M。</li></ul>
   */
  SubjectVideos?: Array<string>
  /**
   * <p>主体音色Id，该信息仅在创建音视频直出任务时使用</p><ul><li>注1：不传音色id 生成音视频直出任务时，系统会自动推荐音色</li><li>注2：q2-pro不支持使用音色id<br>音色 ID 可在云点播控制台的音色库页面查看，或通过查询音色列表（DescribeVoices）接口获取。</li></ul>
   */
  VoiceId?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
}

/**
 * CreateSnapshotByTimeOffsetTemplate返回参数结构体
 */
export interface CreateSnapshotByTimeOffsetTemplateResponse {
  /**
   * <p>时间点截图模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频（静音、低音、爆音）检测的控制参数。
 */
export interface VoiceConfigureInfoForUpdate {
  /**
   * 音频（静音、低音、爆音）检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 内容审核模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 内容审核模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 令人不安全的信息的控制参数。
   */
  TerrorismConfigure?: TerrorismConfigureInfoForUpdate
  /**
   * 令人反感的信息的控制参数。
   */
  PornConfigure?: PornConfigureInfoForUpdate
  /**
   * 令人不适宜的信息控制参数。
   */
  PoliticalConfigure?: PoliticalConfigureInfoForUpdate
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
   */
  ProhibitedConfigure?: ProhibitedConfigureInfoForUpdate
  /**
   * 用户自定义内容审核控制参数。
   */
  UserDefineConfigure?: UserDefineConfigureInfoForUpdate
  /**
   * 截帧间隔，单位为秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
  /**
   * 审核结果是否进入审核墙（对审核结果进行人工识别）的开关。
<li>ON：是；</li>
<li>OFF：否。</li>
   */
  ReviewWallSwitch?: string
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
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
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
 * DeleteReviewTemplate请求参数结构体
 */
export interface DeleteReviewTemplateRequest {
  /**
   * 审核模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * CreateLLMComprehendTemplate请求参数结构体
 */
export interface CreateLLMComprehendTemplateRequest {
  /**
   * <p>解析级别，可选值为：</p><ul><li>Audio: 音频级解析</li><li>Video: 视频级解析</li></ul>
   */
  Level: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>大模型解析模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>大模型解析模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>分段摘要解析配置<br>注意：当前版本必须要打开分段摘要，才可以正常进行解析</p>
   */
  Summary?: LLMComprehendSummary
  /**
   * <p>文本转录解析配置</p>
   */
  Asr?: LLMComprehendAsr
  /**
   * <p>人脸识别配置</p>
   */
  FaceRecognition?: LLMComprehendFaceRecognition
  /**
   * <p>DNA解析配置</p>
   */
  DNA?: LLMComprehendDNA
}

/**
 * 智能封面结果信息
 */
export interface AiAnalysisTaskCoverOutput {
  /**
   * 智能封面列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 CoverSetFileUrl 对应的文件中获取。
   */
  CoverSet: Array<MediaAiAnalysisCoverItem>
  /**
   * 智能封面列表文件 URL。文件的内容为 JSON，数据结构与 CoverSet 字段一致。 （文件不会永久存储，到达 CoverSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  CoverSetFileUrl: string
  /**
   * 智能封面列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CoverSetFileUrlExpireTime: string
}

/**
 * 音视频审核任务类型
 */
export interface AiContentReviewTaskInput {
  /**
   * 音视频审核模板 ID。
   */
  Definition: number
}

/**
 * DescribeAigcQuotas返回参数结构体
 */
export interface DescribeAigcQuotasResponse {
  /**
   * <p>配额列表</p>
   */
  QuotaSet?: Array<AigcQuotaItem>
  /**
   * <p>总条数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAdaptiveDynamicStreamingTemplate返回参数结构体
 */
export interface CreateAdaptiveDynamicStreamingTemplateResponse {
  /**
   * <p>自适应转码模板唯一标识。</p>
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
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * AI 视频智能分析输入参数类型
 */
export interface AiAnalysisTaskInput {
  /**
   * 视频内容分析模板 ID。
   */
  Definition: number
}

/**
 * AIGC 单配额模型。
 */
export interface AigcModelQuota {
  /**
   * <p>模型名称。</p>
   */
  ModelName: string
  /**
   * <p>任务的配额数。</p><p>单位按 QuotaType 区分：</p><ul><li>当 QuotaType 为 Image 时，单位为张；</li><li>当 QuotaType 为 Video 时，单位为秒；</li></ul>
   */
  QuotaLimit: number
  /**
   * <p>模型版本。</p>
   */
  ModelVersion?: string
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
}

/**
 * DescribeStorageData返回参数结构体
 */
export interface DescribeStorageDataResponse {
  /**
   * 当前媒体总量。
   */
  MediaCount?: number
  /**
   * 当前总存储量，单位是字节。
   */
  TotalStorage?: number
  /**
   * 当前标准存储量，单位是字节。
   */
  StandardStorage?: number
  /**
   * 当前低频存储量，单位是字节。
   */
  InfrequentStorage?: number
  /**
   * 当前归档存储量，单位是字节。
   */
  ArchiveStorage?: number
  /**
   * 当前深度归档存储量，单位是字节。
   */
  DeepArchiveStorage?: number
  /**
   * 各计费区域的存储用量。
   */
  StorageStat?: Array<StorageStatData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文本全文识别片段。
 */
export interface AiRecognitionTaskOcrFullTextSegmentTextItem {
  /**
   * 识别片段置信度。取值：0~100。
   */
  Confidence?: number
  /**
   * 识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 识别文本。
   */
  Text?: string
}

/**
 * 用于AIGC音频生成的参考图片素材。
 */
export interface AigcAudioReferenceImageInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>视频文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。</p>
   */
  FileId?: string
  /**
   * <p>参考图片URL，需要外网可访问。当 Type 取值为 Url 时，本参数有效。</p>
   */
  Url?: string
}

/**
 * 视频拆条任务识别控制参数
 */
export interface SegmentConfigureInfo {
  /**
   * 视频拆条识别任务开关，可选值：
<li>ON：开启智能视频拆条识别任务；</li>
<li>OFF：关闭智能视频拆条识别任务。</li>
   */
  Switch: string
}

/**
 * ProcessMediaByMPS请求参数结构体
 */
export interface ProcessMediaByMPSRequest {
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。</p>
   */
  FileId: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>可选参数，该参数用于透传至媒体处理服务（MPS），以便从云点播侧发起 MPS 视频处理任务。不同类型的视频处理参数详情请参考 <a href="https://cloud.tencent.com/document/product/266/131209">使用MPS 媒体 AI 能力</a>，可通过<a href="https://cloud.tencent.com/document/product/266/122580">CreateMPSTemplate</a> 接口创建自定义模板。</p>
   */
  MPSProcessMediaParams?: string
  /**
   * <p>视频内容分析类型任务参数，MPSProcessMediaParams为空时有效。</p>
   */
  AiAnalysisTask?: MPSAiAnalysisTaskInput
  /**
   * <p>智能字幕类型任务参数，MPSProcessMediaParams为空时有效。</p>
   */
  SmartSubtitlesTask?: MPSSmartSubtitlesTaskInput
  /**
   * <p>智能擦除类型任务参数，MPSProcessMediaParams为空时有效。</p>
   */
  SmartEraseTask?: MPSSmartEraseTaskInput
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * 去划痕控制信息
 */
export interface ScratchRepairInfo {
  /**
   * 去划痕控制开关，可选值：
<li>ON：开启去划痕；</li>
<li>OFF：关闭去划痕。</li>
   */
  Switch: string
  /**
   * 去划痕强度，仅当去划痕控制开关为 ON 时有效，取值范围：0.0~1.0。
默认：0.0。
   */
  Intensity?: number
  /**
   * 去划痕类型，仅当去划痕控制开关为 ON 时有效，可选值：
<li>normal：正常去划痕；</li>
默认值：normal。
   */
  Type?: string
}

/**
 * 创建自定义音色回调输入信息。
 */
export interface CreateAigcCustomVoiceInput {
  /**
   * <p>音色名称。</p>
   */
  VoiceName?: string
  /**
   * <p>音色数据文件获取链接。</p>
   */
  VoiceUrl?: string
  /**
   * <p>历史作品 ID，可通过引用历史作品提供音频素材。</p>
   */
  VideoId?: string
}

/**
 * 图片异步处理任务的输出。
 */
export interface ProcessImageAsyncOutput {
  /**
   * 图片异步处理任务的输出文件信息。
   */
  FileInfo?: ProcessImageAsyncOutputFileInfo
  /**
   * 图片理解结果。
   */
  OutputText?: string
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
   * <p>截图时间点列表，单位为<font color="red">毫秒</font>。此参数已不再建议使用，建议您使用 ExtTimeOffsetSet 参数。</p>
   */
  TimeOffsetSet?: Array<number>
  /**
   * <p>水印列表，支持多张图片或文字水印，最大可支持 10 张。</p>
   */
  WatermarkSet?: Array<WatermarkInput>
}

/**
 * Referer 防盗链配置
 */
export interface RefererAuthPolicy {
  /**
   * [Referer 防盗链](https://cloud.tencent.com/document/product/266/14046)设置状态，可选值：
<li>Enabled: 启用；</li>
<li>Disabled: 禁用。</li>
   */
  Status: string
  /**
   * Referer 校验类型，可选值：
<li>Black：黑名单方式校验。HTTP 请求携带了 Referers 列表中的某个 Referer 将被拒绝访问。</li>
<li>White：白名单方式校验。HTTP 请求携带了 Referers 列表中的 Referer 时才允许访问。</li>
当 Status 取值为 Enabled 时，AuthType 必须赋值。
   */
  AuthType?: string
  /**
   * 用于校验的 Referer 列表，最大支持  400 个 Referer。当 Status 取值为 Enabled 时， Referers 不能为空数组。Referer 的格式参考域名的格式。
   */
  Referers?: Array<string>
  /**
   * 是否允许空 Referer 访问本域名，可选值：
<li>Yes： 是。</li>
<li>No： 否。</li>
当 Status 取值为 Enabled 时，BlankRefererAllowed 必须赋值。
   */
  BlankRefererAllowed?: string
}

/**
 * ProcessMediaByMPS返回参数结构体
 */
export interface ProcessMediaByMPSResponse {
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
 * 物体识别结果片段。
 */
export interface AiRecognitionTaskObjectSegmentItem {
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
 * CreateCLSTopic请求参数结构体
 */
export interface CreateCLSTopicRequest {
  /**
   * 日志集所属的地域，取值有： <li>ap-guangzhou：广州；</li> <li>ap-beijing：北京；</li> <li>ap-chengdu：成都；</li> <li>ap-chongqing：重庆；</li> <li>ap-nanjing：南京；</li> <li>ap-shanghai：上海；</li> <li>ap-singapore：新加坡。</li>
   */
  CLSRegion: string
  /**
   * 日志主题名。
   */
  TopicName: string
  /**
   * 日志集 ID。
   */
  LogsetId: string
}

/**
 * Ocr 文字涉及令人反感的信息
 */
export interface AiReviewPornOcrTaskOutput {
  /**
   * Ocr 文字涉及令人反感的信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字涉及令人反感的信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉及令人反感的信息的嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
  /**
   * Ocr 文字有涉及令人反感的信息的嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Ocr 文字有涉及令人反感的信息的嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 物体识别任务控制参数
 */
export interface ObjectConfigureInfoForUpdate {
  /**
   * 物体识别任务开关，可选值：
<li>ON：开启智能物体识别任务；</li>
<li>OFF：关闭智能物体识别任务。</li>
   */
  Switch?: string
  /**
   * 物体库选择，可选值：
<li>Default：使用默认物体库；</li>
<li>UserDefine：使用用户自定义物体库。</li>
<li>All：同时使用默认物体库和用户自定义物体库。</li>
   */
  ObjectLibrary?: string
}

/**
 * ApplyUpload请求参数结构体
 */
export interface ApplyUploadRequest {
  /**
   * <p>媒体类型，可选值请参考 <a href="/document/product/266/9760#.E6.96.87.E4.BB.B6.E7.B1.BB.E5.9E.8B">上传能力综述</a>。</p>
   */
  MediaType: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>媒体名称。</p>
   */
  MediaName?: string
  /**
   * <p>封面类型，可选值请参考 <a href="/document/product/266/9760#.E6.96.87.E4.BB.B6.E7.B1.BB.E5.9E.8B">上传能力综述</a>。</p>
   */
  CoverType?: string
  /**
   * <p>媒体后续任务处理操作，即完成媒体上传后，可自动发起任务流操作。参数值为任务流模板名，云点播支持 <a href="/document/product/266/33819">创建任务流模板</a> 并为模板命名。</p>
   */
  Procedure?: string
  /**
   * <p>媒体文件过期时间，格式按照 ISO 8601 标准表示，详见 <a href="/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>指定上传园区，仅适用于对上传地域有特殊需求的用户。</p>
   */
  StorageRegion?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，<a href="/document/product/266/7830">上传完成回调</a> 将返回该字段值，最长 250 个字符。</p>
   */
  SourceContext?: string
  /**
   * <p>会话上下文，用于透传用户请求信息，当指定 Procedure 参数后，<a href="/document/product/266/9636">任务流状态变更回调</a> 将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
  /**
   * <p>媒体存储路径，以/开头。<br>只有<a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的子应用可以指定存储路径。</p>
   */
  MediaStoragePath?: string
}

/**
 * CreateSampleSnapshotTemplate返回参数结构体
 */
export interface CreateSampleSnapshotTemplateResponse {
  /**
   * <p>采样截图模板唯一标识。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * WeChatMiniProgramPublish返回参数结构体
 */
export interface WeChatMiniProgramPublishResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能精彩片段任务输入类型
 */
export interface AiAnalysisTaskHighlightInput {
  /**
   * 视频智能精彩片段模板 ID。
   */
  Definition?: number
}

/**
 * DeleteMedia请求参数结构体
 */
export interface DeleteMediaRequest {
  /**
   * 媒体文件的唯一标识。
   */
  FileId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 指定本次需要删除的部分。默认值为 "[]", 表示删除媒体及其对应的全部视频处理文件。
   */
  DeleteParts?: Array<MediaDeleteItem>
}

/**
 * MPS智能字幕模板输入
 */
export interface MPSSmartSubtitleTemplate {
  /**
   * <p>智能字幕模板名称<br>长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>智能字幕模板描述信息<br>长度限制：256 个字符。</p>
   */
  Comment: string
  /**
   * <p>智能字幕字幕语言类型<br>0: 源语言<br>1: 翻译语言<br>2: 源语言+翻译语言<br>当TranslateSwitch为OFF时仅支持取0<br>当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType: number
  /**
   * <p>智能字幕视频源语言<br>OCR识别仅支持以下语言：<br><code>zh_en</code>：中英<br><code>multi</code>：其他<br>ASR识别和纯字幕翻译当前支持以下语言：<br><code>auto</code>：自动识别<br><code>zh</code>：简体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>vi</code>：越南语<br><code>ms</code>：马来语<br><code>id</code>：印度尼西亚语<br><code>fil</code>：菲律宾语<br><code>th</code>：泰语<br><code>pt</code>：葡萄牙语<br><code>tr</code>：土耳其语<br><code>ar</code>：阿拉伯语<br><code>es</code>：西班牙语<br><code>hi</code>：印地语<br><code>fr</code>：法语<br><code>de</code>：德语<br><code>it</code>：意大利语<br><code>zh_dialect</code>：中文方言<br><code>zh_en</code>：中英<br><code>yue</code>：粤语<br><code>ru</code>：俄语<br><code>prime_zh</code>：中英方言<br><code>af-ZA</code>：南非荷兰语（南非）<br><code>sq-AL</code>：阿尔巴尼亚语（阿尔巴尼亚）<br><code>am-ET</code>：阿姆哈拉语（埃塞俄比亚）<br><code>ar-DZ</code>：阿拉伯语（阿尔及利亚）<br><code>ar-BH</code>：阿拉伯语（巴林）<br><code>ar-EG</code>：阿拉伯语（埃及）<br><code>ar-IQ</code>：阿拉伯语（伊拉克）<br><code>ar-IL</code>：阿拉伯语（以色列）<br><code>ar-JO</code>：阿拉伯语（约旦）<br><code>ar-KW</code>：阿拉伯语（科威特）<br><code>ar-LB</code>：阿拉伯语（黎巴嫩）<br><code>ar-MR</code>：阿拉伯语（毛里塔尼亚）<br><code>ar-MA</code>：阿拉伯语（摩洛哥）<br><code>ar-OM</code>：阿拉伯语（阿曼）<br><code>ar-QA</code>：阿拉伯语（卡塔尔）<br><code>ar-SA</code>：阿拉伯语（沙特阿拉伯）<br><code>ar-PS</code>：阿拉伯语（巴勒斯坦国）<br><code>ar-SY</code>：阿拉伯语（叙利亚）<br><code>ar-TN</code>：阿拉伯语（突尼斯）<br><code>ar-AE</code>：阿拉伯语（阿拉伯联合酋长国）<br><code>ar-YE</code>：阿拉伯语（也门）<br><code>hy-AM</code>：亚美尼亚语（亚美尼亚）<br><code>az-AZ</code>：阿塞拜疆语（阿塞拜疆）<br><code>eu-ES</code>：巴斯克语（西班牙）<br><code>bn-BD</code>：孟加拉语（孟加拉）<br><code>bn-IN</code>：孟加拉语（印度）<br><code>bs-BA</code>：波斯尼亚语（波斯尼亚和黑塞哥维那）<br><code>bg-BG</code>：保加利亚语（保加利亚）<br><code>my-MM</code>：缅甸语（缅甸）<br><code>ca-ES</code>：加泰罗尼亚语（西班牙）<br><code>hr-HR</code>：克罗地亚语（克罗地亚）<br><code>cs-CZ</code>：捷克语（捷克共和国）<br><code>da-DK</code>：丹麦语（丹麦）<br><code>nl-BE</code>：荷兰语（比利时）<br><code>nl-NL</code>：荷兰语（荷兰）<br><code>en-AU</code>：英语（澳大利亚）<br><code>en-CA</code>：英语（加拿大）<br><code>en-GH</code>：英语（加纳）<br><code>en-HK</code>：英语（中国香港）<br><code>en-IN</code>：英语（印度）<br><code>en-IE</code>：英语（爱尔兰）<br><code>en-KE</code>：英语（肯尼亚）<br><code>en-NZ</code>：英语（新西兰）<br><code>en-NG</code>：英语（尼日利亚）<br><code>en-PK</code>：英语（巴基斯坦）<br><code>en-PH</code>：英语（菲律宾）<br><code>en-SG</code>：英语（新加坡）<br><code>en-ZA</code>：英语（南非）<br><code>en-TZ</code>：英语（坦桑尼亚）<br><code>en-GB</code>：英语（英国）<br><code>en-US</code>：英语（美国）<br><code>et-EE</code>：爱沙尼亚语（爱沙尼亚）<br><code>fil-PH</code>：菲律宾语（菲律宾）<br><code>fi-FI</code>：芬兰语（芬兰）<br><code>fr-BE</code>：法语（比利时）<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fr-CH</code>：法语（瑞士）<br><code>gl-ES</code>：加利西亚语（西班牙）<br><code>ka-GE</code>：格鲁吉亚语（格鲁吉亚）<br><code>el-GR</code>：希腊语（希腊）<br><code>gu-IN</code>：古吉拉特语（印度）<br><code>iw-IL</code>：希伯来语（以色列）<br><code>hi-IN</code>：印地语（印度）<br><code>hu-HU</code>：匈牙利语（匈牙利）<br><code>is-IS</code>：冰岛语（冰岛）<br><code>id-ID</code>：印度尼西亚语（印度尼西亚）<br><code>it-IT</code>：意大利语（意大利）<br><code>it-CH</code>：意大利语（瑞士）<br><code>ja-JP</code>：日语（日本）<br><code>jv-ID</code>：爪哇语（印度尼西亚）<br><code>kn-IN</code>：卡纳达语（印度）<br><code>kk-KZ</code>：哈萨克语（哈萨克斯坦）<br><code>km-KH</code>：高棉语（柬埔寨）<br><code>rw-RW</code>：卢旺达语（卢旺达）<br><code>ko-KR</code>：韩语（韩国）<br><code>lo-LA</code>：老挝语（老挝）<br><code>lv-LV</code>：拉脱维亚语（拉脱维亚）<br><code>lt-LT</code>：立陶宛语（立陶宛）<br><code>mk-MK</code>：马其顿语（北马其顿）<br><code>ms-MY</code>：马来语（马来西亚）<br><code>ml-IN</code>：马拉雅拉姆语（印度）<br><code>mr-IN</code>：马拉地语（印度）<br><code>mn-MN</code>：蒙古语（蒙古）<br><code>ne-NP</code>：尼泊尔语（尼泊尔）<br><code>no-NO</code>：博克马尔挪威语（挪威）<br><code>fa-IR</code>：波斯语（伊朗）<br><code>pl-PL</code>：波兰语（波兰）<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>ro-RO</code>：罗马尼亚语（罗马尼亚）<br><code>ru-RU</code>：俄语（俄罗斯）<br><code>sr-RS</code>：塞尔维亚语（塞尔维亚）<br><code>si-LK</code>：僧伽罗语（斯里兰卡）<br><code>sk-SK</code>：斯洛伐克语（斯洛伐克）<br><code>sl-SI</code>：斯洛文尼亚语（斯洛文尼亚）<br><code>st-ZA</code>：南索托语（南非）<br><code>es-AR</code>：西班牙语（阿根廷）<br><code>es-BO</code>：西班牙语（玻利维亚）<br><code>es-CL</code>：西班牙语（智利）<br><code>es-CO</code>：西班牙语（哥伦比亚）<br><code>es-CR</code>：西班牙语（哥斯达黎加）<br><code>es-DO</code>：西班牙语（多米尼加共和国）<br><code>es-EC</code>：西班牙语（厄瓜多尔）<br><code>es-SV</code>：西班牙语（萨尔瓦多）<br><code>es-GT</code>：西班牙语（危地马拉）<br><code>es-HN</code>：西班牙语（洪都拉斯）<br><code>es-MX</code>：西班牙语（墨西哥）<br><code>es-NI</code>：西班牙语（尼加拉瓜）<br><code>es-PA</code>：西班牙语（巴拿马）<br><code>es-PY</code>：西班牙语（巴拉圭）<br><code>es-PE</code>：西班牙语（秘鲁）<br><code>es-PR</code>：西班牙语（波多黎各）<br><code>es-ES</code>：西班牙语（西班牙）<br><code>es-US</code>：西班牙语（美国）<br><code>es-UY</code>：西班牙语（乌拉圭）<br><code>es-VE</code>：西班牙语（委内瑞拉）<br><code>su-ID</code>：巽他语（印度尼西亚）<br><code>sw-KE</code>：斯瓦希里语（肯尼亚）<br><code>sw-TZ</code>：斯瓦希里语（坦桑尼亚）<br><code>sv-SE</code>：瑞典语（瑞典）<br><code>ta-IN</code>：泰米尔语（印度）<br><code>ta-MY</code>：泰米尔语（马来西亚）<br><code>ta-SG</code>：泰米尔语（新加坡）<br><code>ta-LK</code>：泰米尔语（斯里兰卡）<br><code>te-IN</code>：泰卢固语（印度）<br><code>th-TH</code>：泰语（泰国）<br><code>ts-ZA</code>：聪加语（南非）<br><code>tr-TR</code>：土耳其语（土耳其）<br><code>uk-UA</code>：乌克兰语（乌克兰）<br><code>ur-IN</code>：乌尔都语（印度）<br><code>ur-PK</code>：乌尔都语（巴基斯坦）<br><code>uz-UZ</code>：乌兹别克语（乌兹别克斯坦）<br><code>ve-ZA</code>：文达语（南非）<br><code>vi-VN</code>：越南语（越南）<br><code>xh-ZA</code>：科萨语（南非）<br><code>zu-ZA</code>：祖鲁语（南非）</p>
   */
  VideoSrcLanguage?: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
   */
  TranslateSwitch?: string
  /**
   * <p>字幕翻译目标语言<br>当TranslateSwitch为ON的时候生效，翻译语言列表：<br><code>ab</code>：阿布哈兹语<br><code>ace</code>：亚齐语<br><code>ach</code>：阿乔利语<br><code>af</code>：南非荷兰语<br><code>ak</code>：契维语（阿坎语）<br><code>am</code>：Amharic<br><code>ar</code>：阿拉伯语<br><code>as</code>：阿萨姆语<br><code>ay</code>：艾马拉语<br><code>az</code>：阿塞拜疆语<br><code>ba</code>：巴什基尔语<br><code>ban</code>：巴厘语<br><code>bbc</code>：巴塔克托巴语<br><code>bem</code>：Bemba<br><code>bew</code>：Betawi<br><code>bg</code>：保加利亚语<br><code>bho</code>：博杰普尔语<br><code>bik</code>：Bikol<br><code>bm</code>：班巴拉语<br><code>bn</code>：孟加拉语<br><code>br</code>：布列塔尼语<br><code>bs</code>：波斯尼亚语<br><code>btx</code>：巴塔克卡罗语<br><code>bts</code>：巴塔克西马隆贡语<br><code>bua</code>：布里亚特语<br><code>ca</code>：加泰罗尼亚语<br><code>ceb</code>：宿务语<br><code>cgg</code>：Kiga<br><code>chm</code>：草原马里语<br><code>ckb</code>：库尔德语（索拉尼语）<br><code>cnh</code>：哈卡钦语<br><code>co</code>：科西嘉语<br><code>crh</code>：克里米亚鞑靼语<br><code>crs</code>：塞舌尔克里奥尔语<br><code>cs</code>：捷克语<br><code>cv</code>：楚瓦什语<br><code>cy</code>：威尔士语<br><code>da</code>：丹麦语<br><code>de</code>：德语<br><code>din</code>：Dinka<br><code>doi</code>：多格来语<br><code>dov</code>：敦贝语<br><code>dv</code>：第维埃语<br><code>dz</code>：宗卡语<br><code>ee</code>：Ewe<br><code>el</code>：希腊语<br><code>en</code>：英语<br><code>eo</code>：世界语<br><code>es</code>：西班牙语<br><code>et</code>：爱沙尼亚语<br><code>eu</code>：巴斯克语<br><code>fa</code>：波斯语<br><code>ff</code>：富拉语<br><code>fi</code>：芬兰语<br><code>fil</code>：菲律宾语（塔加拉语）<br><code>fj</code>：斐济语<br><code>fr</code>：法语<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fy</code>：弗里斯兰语<br><code>ga</code>：爱尔兰语<br><code>gaa</code>：加 (Ga) 语<br><code>gd</code>：苏格兰盖尔语<br><code>gl</code>：加利西亚语<br><code>gn</code>：瓜拉尼语<br><code>gom</code>：贡根语<br><code>gu</code>：古吉拉特语<br><code>gv</code>：马恩岛语<br><code>ha</code>：Hausa<br><code>haw</code>：夏威夷语<br><code>he</code>：希伯来语<br><code>hi</code>：印地语<br><code>hil</code>：希利盖农语<br><code>hmn</code>：苗语<br><code>hr</code>：克罗地亚语<br><code>hrx</code>：洪斯吕克语<br><code>ht</code>：海地克里奥尔语<br><code>hu</code>：匈牙利语<br><code>hy</code>：亚美尼亚语<br><code>id</code>：印度尼西亚语<br><code>ig</code>：Igbo<br><code>ilo</code>：伊洛果语<br><code>is</code>：冰岛语<br><code>it</code>：意大利语<br><code>iw</code>：希伯来语<br><code>ja</code>：日语<br><code>jv</code>：爪哇语<br><code>ka</code>：格鲁吉亚语<br><code>kk</code>：哈萨克语<br><code>km</code>：高棉语<br><code>kn</code>：卡纳达语<br><code>ko</code>：韩语<br><code>kri</code>：Krio<br><code>ku</code>：库尔德语（库尔曼吉语）<br><code>ktu</code>：吉土巴语<br><code>ky</code>：吉尔吉斯语<br><code>la</code>：拉丁语<br><code>lb</code>：卢森堡语<br><code>lg</code>：干达语（卢干达语）<br><code>li</code>：林堡语<br><code>lij</code>：利古里亚语<br><code>lmo</code>：伦巴第语<br><code>ln</code>：林加拉语<br><code>lo</code>：老挝语<br><code>lt</code>：立陶宛语<br><code>ltg</code>：拉特加莱语<br><code>luo</code>：Luo<br><code>lus</code>：米佐语<br><code>lv</code>：拉脱维亚语<br><code>mai</code>：迈蒂利语<br><code>mak</code>：马卡萨<br><code>mg</code>：马尔加什语<br><code>mi</code>：毛利语<br><code>min</code>：米南语<br><code>mk</code>：马其顿语<br><code>ml</code>：马拉雅拉姆语<br><code>mn</code>：蒙古语<br><code>mr</code>：马拉地语<br><code>ms</code>：马来语<br><code>mt</code>：马耳他语<br><code>my</code>：缅甸语<br><code>ne</code>：尼泊尔语<br><code>new</code>：尼瓦尔语<br><code>nl</code>：荷兰语<br><code>no</code>：挪威语<br><code>nr</code>：恩德贝莱语（南部）<br><code>nso</code>：北索托语（塞佩蒂语）<br><code>nus</code>：努尔语<br><code>ny</code>：齐切瓦语（尼扬贾语）<br><code>oc</code>：奥克斯坦语<br><code>om</code>：Oromo<br><code>or</code>：奥里亚语<br><code>pa</code>：旁遮普语<br><code>pag</code>：邦阿西楠语<br><code>pam</code>：邦板牙语<br><code>pap</code>：Papiamento<br><code>pl</code>：波兰语<br><code>ps</code>：Pashto<br><code>pt</code>：葡萄牙语<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>qu</code>：克丘亚语<br><code>ro</code>：罗马尼亚语<br><code>rom</code>：罗姆语<br><code>rn</code>：Rundi<br><code>ru</code>：俄语<br><code>rw</code>：卢旺达语<br><code>sa</code>：梵语<br><code>scn</code>：西西里语<br><code>sd</code>：信德语<br><code>sg</code>：Sango<br><code>shn</code>：掸语<br><code>si</code>：僧伽罗语<br><code>sk</code>：斯洛伐克语<br><code>sl</code>：斯洛文尼亚语<br><code>sm</code>：萨摩亚语<br><code>sn</code>：修纳语<br><code>so</code>：索马里语<br><code>sq</code>：阿尔巴尼亚语<br><code>sr</code>：塞尔维亚语<br><code>ss</code>：斯瓦特语<br><code>st</code>：塞索托语<br><code>su</code>：巽他语<br><code>sv</code>：瑞典语<br><code>sw</code>：斯瓦希里语<br><code>szl</code>：西里西亚语<br><code>ta</code>：泰米尔语<br><code>te</code>：泰卢固语<br><code>tet</code>：德顿语<br><code>tg</code>：塔吉克语<br><code>th</code>：泰语<br><code>ti</code>：提格里尼亚语<br><code>tk</code>：土库曼语<br><code>tn</code>：茨瓦纳语<br><code>tr</code>：土耳其语<br><code>ts</code>：聪加语<br><code>tt</code>：鞑靼语<br><code>ug</code>：维吾尔语<br><code>uk</code>：乌克兰语<br><code>ur</code>：乌尔都语<br><code>uz</code>：乌兹别克语<br><code>vi</code>：越南语<br><code>xh</code>：科萨语<br><code>yi</code>：意第绪语<br><code>yo</code>：约鲁巴语<br><code>yua</code>：尤卡坦玛雅语<br><code>yue</code>：粤语<br><code>zh</code>：简体中文<br><code>zh-TW</code>：中文（繁体）<br><code>zu</code>：祖鲁语</p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p>
   */
  TranslateDstLanguage?: string
  /**
   * <p>字幕处理类型：</p><ul><li>0：ASR识别字幕</li><li>1：纯字幕翻译</li><li>2：OCR识别字幕</li></ul><p><strong>注意</strong>：不传的情况下默认类型为 ASR识别字幕</p>
   */
  ProcessType?: number
  /**
   * <p>字幕OCR提取框选区域配置</p>
   */
  SelectingSubtitleAreasConfig?: MPSSelectingSubtitleAreasConfig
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
 * 人脸识别输出文件信息
 */
export interface FaceRecognitionOutputFileInfo {
  /**
   * <p>人脸识别输出文件类型</p><p>枚举值：</p><ul><li>Output： 任务生成的结果输出，文件对应人脸识别任务返回中的结果，以 JSON 格式生成文件。</li></ul>
   */
  FileType?: string
  /**
   * <p>人脸识别输出文件的URL</p>
   */
  Url?: string
}

/**
 * 点播媒体文件基础信息
 */
export interface MediaBasicInfo {
  /**
   * 媒体文件名称。
   */
  Name?: string
  /**
   * 媒体文件描述。
   */
  Description?: string
  /**
   * 媒体文件的创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 媒体文件的最近更新时间（如修改视频属性、发起视频处理等会触发更新媒体文件信息的操作），使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
  /**
   * 媒体文件的过期时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。过期后该媒体文件及其相关资源（转码结果、雪碧图等）将被永久删除。“9999-12-31T23:59:59Z”表示永不过期。
   */
  ExpireTime?: string
  /**
   * 媒体文件的分类 ID。
   */
  ClassId?: number
  /**
   * 媒体文件的分类名称。
   */
  ClassName?: string
  /**
   * 媒体文件的分类路径，分类间以“-”分隔，如“新的一级分类 - 新的二级分类”。
   */
  ClassPath?: string
  /**
   * 媒体文件的封面图片地址。
   */
  CoverUrl?: string
  /**
   * 媒体文件的封装格式，例如 mp4、flv 等。
   */
  Type?: string
  /**
   * 原始媒体文件的 URL 地址。
   */
  MediaUrl?: string
  /**
   * 该媒体文件的来源信息。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SourceInfo?: MediaSourceData
  /**
   * 媒体文件存储地区，如 ap-chongqing，参见[地域列表](https://cloud.tencent.com/document/product/266/9760#.E5.B7.B2.E6.94.AF.E6.8C.81.E5.9C.B0.E5.9F.9F.E5.88.97.E8.A1.A8)。
   */
  StorageRegion?: string
  /**
   * 媒体的存储路径。
   */
  StoragePath?: string
  /**
   * 媒体文件的标签信息。
   */
  TagSet?: Array<string>
  /**
   * 直播录制文件的唯一标识。
   */
  Vid?: string
  /**
   * 文件类型：
<li>Video: 视频文件</li>
<li>Audio: 音频文件</li>
<li>Image: 图片文件</li>
   */
  Category?: string
  /**
   * 文件状态：Normal：正常，Forbidden：封禁。
   */
  Status?: string
  /**
   * 媒体文件的存储类别：
<li> STANDARD：标准存储。</li>
<li> STANDARD_IA：低频存储。</li>
<li> ARCHIVE：归档存储。</li>
<li> DEEP_ARCHIVE：深度归档存储。</li>
   */
  StorageClass?: string
}

/**
 * 音视频审核 Asr 文字涉及令人不适宜的信息、违规任务输入参数类型
 */
export interface AiReviewPoliticalAsrTaskInput {
  /**
   * 鉴别涉及令人不适宜信息的模板 ID。
   */
  Definition?: number
}

/**
 * 爆款复刻任务输出文件信息。
 */
export interface CloneViralTaskOutputFileInfo {
  /**
   * <p>存储模式。</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天。</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId。</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出媒体文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。<li>默认值：0，表示其他分类。</li></p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4、flv 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
}

/**
 * 提取盲水印输入信息
 */
export interface ExtractBlindWatermarkInputInfo {
  /**
   * 提取数字水印输入类型，可选值：<li>FILEID：文件媒资ID；</li><li>URL：文件url；</li>
   */
  Type: string
  /**
   * 需要提取的文件媒资ID
   */
  FileId?: string
  /**
   * 需要提取的视频文件url
   */
  Url?: string
}

/**
 * CreateQualityInspectTemplate请求参数结构体
 */
export interface CreateQualityInspectTemplateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>音画质检测模板名称。</p>
   */
  Name?: string
  /**
   * <p>音画质检测模板描述。</p>
   */
  Comment?: string
  /**
   * <p>音画质检测配置参数。</p>
   */
  Configs?: Array<QualityInspectConfig>
  /**
   * <p>音画质检测的抽检策略参数。</p>
   */
  Strategy?: QualityInspectStrategy
  /**
   * <p>（不推荐，使用 Configs 替代）截帧间隔，单位为秒，最小值为 1。当不填时，默认截帧间隔为 1 秒。</p>
   */
  ScreenshotInterval?: number
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面抖动重影检测的控制参数。</p>
   */
  JitterConfigure?: JitterConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面模糊检测的控制参数。</p>
   */
  BlurConfigure?: BlurConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面低光、过曝检测的控制参数。</p>
   */
  AbnormalLightingConfigure?: AbnormalLightingConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面花屏检测的控制参数。</p>
   */
  CrashScreenConfigure?: CrashScreenConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面黑边、白边、黑屏、白屏检测的控制参数。</p>
   */
  BlackWhiteEdgeConfigure?: BlackWhiteEdgeConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面噪点检测的控制参数。</p>
   */
  NoiseConfigure?: NoiseConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面马赛克检测的控制参数。</p>
   */
  MosaicConfigure?: MosaicConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面二维码检测的控制参数。</p>
   */
  QRCodeConfigure?: QRCodeConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）音频（静音、低音、爆音）检测的控制参数。</p>
   */
  VoiceConfigure?: VoiceConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面质量评价的控制参数。</p>
   */
  QualityEvaluationConfigure?: QualityEvaluationConfigureInfo
}

/**
 * MPS字幕压制模块背景配置
 */
export interface MPSSubtitleBoardConfig {
  /**
   * <p>字幕压制模块背景配置开关，0关闭，1开启，默认0</p>
   */
  SubtitleBoardConfigSwitch?: number
  /**
   * <p>字幕背景底板的x轴坐标位置，取值为整数，单位由 BoardXUnit 指定： - 当 BoardXUnit 为 0（默认，像素）时，取值即像素值，范围为 [-4096,4096]。 - 当 BoardXUnit 为 1（百分比）时，取值表示源视频宽度的百分比，范围为 [-100,100]，例如 10 表示字幕背景底板 x 坐标为源视频宽度的 10%。 默认值：0。 注意：坐标轴原点位于源视频的中轴线底部，字幕底板的基准点在其中轴线底部，参考下图： <img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  BoardX?: number
  /**
   * <p>BoardX单位, 0 像素，1百分比，默认为0，像素</p>
   */
  BoardXUnit?: number
  /**
   * <p>字幕背景底板的y轴坐标位置，取值为整数，单位由 BoardYUnit 指定： - 当 BoardYUnit 为 0（默认，像素）时，取值即像素值，范围为 [0,4096]。 - 当 BoardYUnit 为 1（百分比）时，取值表示源视频高度的百分比，范围为 [0,100]，例如 10 表示字幕背景底板 y 坐标为源视频高度的 10%。 不传表示不开启字幕背景底板。 注意：坐标轴原点位于源视频的中轴线底部，字幕底板的基准点在其中轴线底部，参考下图： <img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></p>
   */
  BoardY?: number
  /**
   * <p>BoardY单位, 0 像素，1百分比，默认为0，像素</p>
   */
  BoardYUnit?: number
  /**
   * <p>底板的宽度，正整数。 - 代表像素时，取值范围：[0,4096]。 - 代表百分数时，[0, 100]。 开启底板且不填此值时，默认源视频宽像素的90%。</p>
   */
  BoardWidth?: number
  /**
   * <p>底板的宽度单位，0 像素，1百分比，默认为0，像素</p>
   */
  BoardWidthUnit?: number
  /**
   * <p>底板的高度，正整数。 - 代表像素时，取值范围：[0,4096]。 - 代表百分数时，[0, 100]。 开启底板且不填此值时，默认为源视频高像素的15%。</p>
   */
  BoardHeight?: number
  /**
   * <p>底板的高度单位，0 像素，1百分比，默认为0，像素</p>
   */
  BoardHeightUnit?: number
  /**
   * <p>底板颜色。格式：0xRRGGBB， 默认值：0x000000（黑色）。</p>
   */
  BoardColor?: string
  /**
   * <p>字幕背景板透明度，取值范围：[0, 1] <li>0：完全透明</li> <li>1：完全不透明</li> 默认值：0.8。</p>
   */
  BoardAlpha?: number
}

/**
 * ModifySubAppIdInfo请求参数结构体
 */
export interface ModifySubAppIdInfoRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId: number
  /**
   * 应用名称，长度限制：40个字符。
   */
  Name?: string
  /**
   * 应用简介，长度限制： 300个字符。
   */
  Description?: string
}

/**
 * 画质重生输出的视频信息
 */
export interface RebuildMediaTargetVideoStream {
  /**
   * 视频流的编码格式，可选值：
<li>libx264：H.264 编码；</li>
<li>libx265：H.265 编码；</li>
<li>av1：AOMedia Video 1 编码。</li>
默认视频流的编码格式为 H.264 编码。
   */
  Codec?: string
  /**
   * 视频流的码率，取值范围：0 和 [128, 35000]，单位：kbps。
当取值为 0，表示由云点播自动设置码率。
   */
  Bitrate?: number
  /**
   * 视频帧率，取值范围：[0, 100]，单位：Hz。 当取值为 0，表示帧率和原始视频保持一致。
   */
  Fps?: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>

默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * 视频流宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>

默认值：0。
   */
  Width?: number
  /**
   * 视频流高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>

默认值：0。
   */
  Height?: number
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li>stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>

默认值：stretch 。
   */
  FillType?: string
  /**
   * 关键帧 I 帧之间的间隔，取值范围：0 和 [1, 100000]，单位：帧数。
当填 0 或不填时，系统将自动设置 gop 长度。
   */
  Gop?: number
}

/**
 * 音频（静音、低音、爆音）检测的控制参数。
 */
export interface VoiceConfigureInfo {
  /**
   * 音频（静音、低音、爆音）检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * 视频形象重建任务输出文件信息
 */
export interface VideoFaceSwapOutputFileInfo {
  /**
   * <p>存储模式。</p><p>枚举值：</p><ul><li>Permanent： 永久存储。</li><li>Temporary： 临时存储。</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。当 StorageMode 为 Permanent 时有效。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>文件类型，例如 mp4 等。</p>
   */
  FileType?: string
  /**
   * <p>媒体文件播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>媒体文件 ID。当 StorageMode 为 Permanent 时有效。</p>
   */
  FileId?: string
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
}

/**
 * SetCLSPushTarget返回参数结构体
 */
export interface SetCLSPushTargetResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 媒体轨道的片段信息
 */
export interface MediaTrackItem {
  /**
   * 片段类型。取值有：
<li>Video：视频片段。</li>
<li>Audio：音频片段。</li>
<li>Sticker：贴图片段。</li>
<li>Transition：转场。</li>
<li>Empty：空白片段。</li>
   */
  Type: string
  /**
   * 视频片段，当 Type = Video 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoItem?: VideoTrackItem
  /**
   * 音频片段，当 Type = Audio 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioItem?: AudioTrackItem
  /**
   * 贴图片段，当 Type = Sticker 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StickerItem?: StickerTrackItem
  /**
   * 转场，当 Type = Transition 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransitionItem?: MediaTransitionItem
  /**
   * 空白片段，当 Type = Empty 时有效。空片段用于时间轴的占位。<li>如需要两个音频片段之间有一段时间的静音，可以用 EmptyTrackItem 来进行占位。</li>
<li>使用 EmptyTrackItem 进行占位，来定位某个Item。</li>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EmptyItem?: EmptyTrackItem
}

/**
 * MPS智能分析模板输入
 */
export interface MPSAIAnalysisTemplateForUpdate {
  /**
   * <p>视频内容分析模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p>视频内容分析模板名称，长度限制：64 个字符。</p>
   */
  Name: string
  /**
   * <p>视频内容分析模板描述信息，长度限制：256 个字符。</p>
   */
  Comment: string
  /**
   * <p>智能分类任务控制参数。</p>
   */
  ClassificationConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能标签任务控制参数。</p>
   */
  TagConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能封面任务控制参数。</p>
   */
  CoverConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能按帧标签任务控制参数。</p>
   */
  FrameTagConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能拆条任务控制参数。</p>
   */
  SplitConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能集锦任务控制参数。</p>
   */
  HighlightConfigure?: MPSAIAnalysisConfigureInfo
  /**
   * <p>智能片头片尾任务控制参数。</p>
   */
  OpeningAndEndingConfigure?: MPSAIAnalysisConfigureInfo
}

/**
 * 视频剪辑任务信息，该结构仅用于对 2017 版[视频剪辑](https://cloud.tencent.com/document/product/266/10156)接口发起的任务。
 */
export interface ClipTask2017 {
  /**
   * 视频剪辑任务 ID。
   */
  TaskId?: string
  /**
   * 视频剪辑任务源文件 ID。
   */
  SrcFileId?: string
  /**
   * 视频剪辑输出的文件信息。
   */
  FileInfo?: ClipFileInfo2017
}

/**
 * DeletePersonSample请求参数结构体
 */
export interface DeletePersonSampleRequest {
  /**
   * 素材 ID。
   */
  PersonId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * <p>音视频增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: EnhanceConfig
  /**
   * <p>封装格式过滤条件，可选值：</p><li>Video：视频格式，可以同时包含视频流和音频流的封装格式；</li><li>PureAudio：纯音频格式，只能包含音频流的封装格式。</li>
   */
  ContainerType?: string
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>切片类型，仅当 Container 为 hls 时有效。</p>
   */
  SegmentType?: string
  /**
   * <p>扩展参数。</p>
   */
  StdExtInfo?: string
}

/**
 * DescribeCDNUsageData请求参数结构体
 */
export interface DescribeCDNUsageDataRequest {
  /**
   * <p>起始日期，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  StartTime: string
  /**
   * <p>结束日期，需大于开始日期，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  EndTime: string
  /**
   * <p>CDN 统计数据类型，有效值：</p><li>Flux：流量，单位为 byte。</li><li>Bandwidth：带宽，单位为 bps。</li>
   */
  DataType: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>用量数据的时间粒度，单位：分钟，取值有：</p><li>5：5 分钟粒度，返回指定查询时间内5分钟粒度的明细数据。</li><li>60：小时粒度，返回指定查询时间内1小时粒度的数据。</li><li>1440：天粒度，返回指定查询时间内1天粒度的数据。</li>默认值为1440，返回天粒度的数据。
   */
  DataInterval?: number
  /**
   * <p>域名列表。一次最多查询20个域名的用量数据。可以指定多个域名，查询这些域名叠加的用量数据。默认返回所有域名叠加的用量数据。</p>
   */
  DomainNames?: Array<string>
  /**
   * <p>点播子应用ID列表。</p>
   */
  SubAppIds?: Array<number | bigint>
}

/**
 * 即时转码模板详情。
 */
export interface JustInTimeTranscodeTemplate {
  /**
   * 模板类型。
   */
  Type?: string
  /**
   * 模板名。
   */
  Name?: string
  /**
   * 模板描述。
   */
  Comment?: string
  /**
   * 视频参数配置。
   */
  VideoConfigure?: VideoConfigureInfo
  /**
   * 水印参数配置。
   */
  WatermarkConfigure?: WatermarkConfigureData
}

/**
 * AIGC 场景化生图任务的输出媒体文件配置。
 */
export interface SceneAigcImageOutputConfig {
  /**
   * <p>存储模式</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。</p><li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>指定所生成图片的宽高比。输入格式为 W:H。<br>本字段在以下场景有效：</p><ul><li>生商品图场景，可选值为：1:1、3:2、2:3、3:4、4:3、4:5、5:4、16:9、9:16、21:9</li><li>AI扩图场景。可选值为：1:1、3:2、2:3、3:4、4:3、4:5、5:4、9:16、16:9、21:9，可以配合 ImageWidth 和 ImageHeight 使用，规则如下： <ol><li>仅指定 AspectRatio 时，根据原图输入进行自适应调整。</li><li>指定 AspectRatio 和 ImageWidth 时，ImageHeight  由两者计算得出，反亦是如此。</li><li>当AspectRatio、ImageWidth、ImageHeight 同时指定的时候，优先使用ImageWidth、ImageHeight。</li></ol></li></ul>
   */
  AspectRatio?: string
  /**
   * <p>输出图片编码格式参数。</p>
   */
  EncodeConfig?: ImageSceneAigcEncodeConfig
  /**
   * <p>输出图像宽度，<strong>仅 <code>outpainting (AI扩图)</code>、<code>ai_try_on (AI换装)</code> 场景有效</strong>。</p>
   */
  ImageWidth?: number
  /**
   * <p>输出图像高度，<strong>仅 <code>outpainting (AI扩图)</code>、<code>ai_try_on (AI换装)</code> 场景有效</strong>。</p>
   */
  ImageHeight?: number
  /**
   * <p>输出分辨率。仅<code>ai_try_on</code>场景有效。可选值：1K、2K、4K。</p>
   */
  Resolution?: string
}

/**
 * 任务统计数据，包括任务数和用量。
 */
export interface TaskStatDataItem {
  /**
   * 数据所在时间区间的开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。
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
 * 文本鉴别涉及令人反感的信息的任务控制参数
 */
export interface PornOcrReviewTemplateInfo {
  /**
   * 文本鉴别涉及令人反感的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人反感的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人反感的信息的任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeLLMComprehendTemplates请求参数结构体
 */
export interface DescribeLLMComprehendTemplatesRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>大模型解析模板唯一标识过滤条件，数组长度最大值：100。</p>
   */
  Definitions?: Array<number | bigint>
  /**
   * <p>排序方式。<br>Sort.Field 可选 Definition、CreateTime、UpdateTime。</p>
   */
  Sort?: SortBy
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
 * 音视频审核 Asr 文字涉及令人不适宜信息、违规任务结果类型
 */
export interface AiReviewTaskPoliticalAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Asr 文字涉及令人不适宜信息的任务输入。
   */
  Input?: AiReviewPoliticalAsrTaskInput
  /**
   * 音视频审核 Asr 文字涉及令人不适宜信息的任务输出。
   */
  Output?: AiReviewPoliticalAsrTaskOutput
  /**
   * 音视频审核 Asr 文字涉及令人不适宜信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * CreateProcessImageAsyncTemplate返回参数结构体
 */
export interface CreateProcessImageAsyncTemplateResponse {
  /**
   * 图片异步处理模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TRTC伴生录制信息。
 */
export interface TrtcRecordInfo {
  /**
   * TRTC 应用 ID。
   */
  SdkAppId?: number
  /**
   * TRTC 房间 ID。
   */
  RoomId?: string
  /**
   * 录制任务 ID。
   */
  TaskId?: string
  /**
   * 参与录制的用户 ID 列表。
   */
  UserIds?: Array<string>
}

/**
 * AI换装配置信息。
 */
export interface AiTryOnConfig {
  /**
   * <p>换装模型。</p><p>枚举值：</p><ul><li>WAND-tryon-1.0-lite： 轻量档，速度优先。</li><li>WAND-tryon-1.0-flash： 均衡档，兼顾效果与时延。</li><li>WAND-tryon-1.0-pro： 高质量档，效果优先。</li></ul>
   */
  Model: string
  /**
   * <p>输入需要更换的衣物图片列表。支持1-4张图片。</p>
   */
  ClothesFileInfos?: Array<SceneAigcImageTaskInputFileInfo>
  /**
   * <p>换装指令Prompt。</p>
   */
  Prompt?: string
}

/**
 * DescribeReviewDetails请求参数结构体
 */
export interface DescribeReviewDetailsRequest {
  /**
   * 起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime: string
  /**
   * 结束日期，需大于起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 异步按语义搜索媒体任务信息
 */
export interface SearchMediaBySemanticsAsync {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>本次查询文本（图片查询时为空）。</p>
   */
  QueryText?: string
  /**
   * <p>召回列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SearchResults?: Array<SemanticsSearchResult>
}

/**
 * ModifySubAppIdInfo返回参数结构体
 */
export interface ModifySubAppIdInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核 Asr 文字鉴违禁任务输入参数类型
 */
export interface AiReviewProhibitedAsrTaskInput {
  /**
   * 鉴违禁模板 ID。
   */
  Definition?: number
}

/**
 * DeleteCLSTopic请求参数结构体
 */
export interface DeleteCLSTopicRequest {
  /**
   * 日志集所属的地域，取值有： <li>ap-guangzhou：广州；</li> <li>ap-beijing：北京；</li> <li>ap-chengdu：成都；</li> <li>ap-chongqing：重庆；</li> <li>ap-nanjing：南京；</li> <li>ap-shanghai：上海；</li> <li>ap-singapore：新加坡。</li>
   */
  CLSRegion?: string
  /**
   * 日志主题 ID。
   */
  TopicId?: string
}

/**
 * ParseStreamingManifest返回参数结构体
 */
export interface ParseStreamingManifestResponse {
  /**
   * <p>分片文件列表。</p>
   */
  MediaSegmentSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListFiles返回参数结构体
 */
export interface ListFilesResponse {
  /**
   * 响应条目是否被截断。
   */
  IsTruncated?: boolean
  /**
   * 仅当响应条目有截断（IsTruncated 为 true）才会返回该节点，该节点的值为当前响应条目中的最后一个对象键，当需要继续请求后续条目时，将该节点的值作为下一次请求的 marker 参数传入。
   */
  NextMarker?: string
  /**
   * 从 prefix 或从头（如未指定 prefix）到首个 delimiter 之间相同的部分，定义为 Common Prefix。仅当请求中指定了 delimiter 参数才有可能返回该节点。
   */
  CommonPrefixes?: Array<string>
  /**
   * 对象条目。
   */
  Contents?: Array<FileContent>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRoundPlay请求参数结构体
 */
export interface CreateRoundPlayRequest {
  /**
   * 启播时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 轮播列表。
<li>数组长度限制：100。</li>
   */
  RoundPlaylist: Array<RoundPlayListItemInfo>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 轮播播单名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 轮播播单描述信息，长度限制：256 个字符。
   */
  Desc?: string
  /**
   * 播放模式，可选值：
<li>Loop：循环播放播单；</li>
<li>Linear：单次播放，播单播放完停止播放。</li>
默认值：Loop。
   */
  PlayBackMode?: string
  /**
   * 播单唯一标识 ID，长度限制为64个字符，只允许包含大小写英文字母（a-zA-Z）、数字（0-9）和连字符（-）。如果存在相同 RoundPlayId 的播单，返回 InvalidParameterValue.RoundPlayAlreadyExists 错误。默认取值为空，表示由系统分配。
   */
  RoundPlayId?: string
  /**
   * 过期时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。过期后的播单将停止播放，“9999-12-31T23:59:59+08:00”表示不过期。默认值：9999-12-31T23:59:59+08:00。
   */
  ExpiredTime?: string
}

/**
 * 提取视频转码数字水印任务配置
 */
export interface ExtractBlindWatermarkTaskConfig {
  /**
   * 当提取数字水印类型为blind-abseq时有效，用于指定输入视频的切片时长，单位：毫秒。
如果不填默认切片时长为5秒。
   */
  SegmentDuration: number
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
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
  /**
   * 原点位置，可选值：
<li>topLeft：表示坐标原点位于视频图像左上角，水印原点为图片或文字的左上角；</li>
<li>topRight：表示坐标原点位于视频图像的右上角，水印原点为图片或文字的右上角；</li>
<li>bottomLeft：表示坐标原点位于视频图像的左下角，水印原点为图片或文字的左下角；</li>
<li>bottomRight：表示坐标原点位于视频图像的右下角，水印原点为图片或文字的右下。；</li>
   */
  CoordinateOrigin?: string
}

/**
 * 图片编码格式参数
 */
export interface ImageEncodeConfig {
  /**
   * 图片格式，取值范围：JPEG、PNG、BMP、WebP，缺省为原图格式。不支持动画。
   */
  Format?: string
  /**
   * 图片的相对质量，取值范围：1 - 100，数值以原图质量为标准，缺省为原图质量。
   */
  Quality?: number
}

/**
 * 音视频审核涉及令人反感的信息的任务结果类型
 */
export interface AiReviewTaskPornResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核涉及令人反感的信息的任务输入。
   */
  Input?: AiReviewPornTaskInput
  /**
   * 音视频审核涉及令人反感的信息的任务输出。
   */
  Output?: AiReviewPornTaskOutput
  /**
   * 音视频审核涉及令人反感的信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * 智能物体识别输出。
 */
export interface AiRecognitionTaskObjectResultOutput {
  /**
   * 智能物体识别结果集。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 ResultSetFileUrl 对应的文件中获取。
   */
  ResultSet: Array<AiRecognitionTaskObjectResultItem>
  /**
   * 智能物体识别结果集文件 URL。文件的内容为 JSON，数据结构与 ResultSet 字段一致。 （文件不会永久存储，到达ResultSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  ResultSetFileUrl: string
  /**
   * 智能物体识别结果集文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ResultSetFileUrlExpireTime: string
}

/**
 * DescribeMediaPlayStatDetails请求参数结构体
 */
export interface DescribeMediaPlayStatDetailsRequest {
  /**
   * 媒体文件 ID。
   */
  FileId: string
  /**
   * 起始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime: string
  /**
   * 结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 统计时间粒度，有效值：
<li>Hour：以小时为粒度。</li>
<li>Day：以天为粒度。</li>
默认按时间跨度决定，小于1天以小时为粒度，大于等于1天则以天为粒度。
   */
  Interval?: string
}

/**
 * AIGC 视频转绘任务的输入。
 */
export interface AigcVideoRedrawTaskInput {
  /**
   * <p>AIGC 视频转绘任务输入文件信息。</p>
   */
  FileInfo?: AigcVideoRedrawTaskInputFileInfo
  /**
   * <p>AIGC 视频转绘任务参数信息。</p>
   */
  TaskInfo?: AigcVideoRedrawTaskInfo
  /**
   * <p>AIGC 视频转绘输出配置。</p>
   */
  OutputConfig?: AigcVideoRedrawOutputConfig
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
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
  /**
   * Asr 文字有涉违禁嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Asr 文字有涉违禁嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * CreateClass返回参数结构体
 */
export interface CreateClassResponse {
  /**
   * 分类 ID
   */
  ClassId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSuperPlayerConfig返回参数结构体
 */
export interface DeleteSuperPlayerConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频画面花屏检测的控制参数。
 */
export interface CrashScreenConfigureInfoForUpdate {
  /**
   * 视频画面花屏检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * DescribeSampleSnapshotTemplates请求参数结构体
 */
export interface DescribeSampleSnapshotTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * DeleteKnowledgeBase返回参数结构体
 */
export interface DeleteKnowledgeBaseResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 主体输入信息。
 */
export interface AigcVideoTaskInputSubjectInfo {
  /**
   * <p>固定主体Id。</p><ul><li>Kling主体<strong>必选</strong>；</li><li>Vidu主体可选。</li></ul>
   */
  Id?: string
  /**
   * <p>固定名称。</p><ul><li>Vidu主体<strong>必选</strong>，可在 prompt 中加入 [@name] 使用。如 name 为小明时，prompt 中描述为 [@小明] 。</li><li>Kling主体可选。</li></ul>
   */
  Name?: string
  /**
   * <p><strong>仅Vidu有效。</strong>音色ID用来决定视频中的声音音色，为空时系统会自动推荐。</p>
   */
  VoiceId?: string
  /**
   * <p><strong>仅Vidu有效。</strong>临时主体图片，最多3张图片<br>注1：支持传入图片URL（确保可访问）；<br>注2：图片支持 png、jpeg、jpg、webp格式；<br>注3：图片像素不能小于 128*128，且比例需要小于1:4或者4:1。</p>
   */
  ImageUrls?: Array<string>
  /**
   * <p><strong>仅Vidu有效。</strong>临时主体视频，最多1个5秒视频注1：仅参考生viduq2-pro模型支持使用视频主体；注2：最多支持上传 1个5秒 的视频；注3：视频支持 mp4、avi、mov格式；注4：视频像素不能小于 128*128，且比例需要小于1:4或者4:1；</p>
   */
  VideoUrls?: Array<string>
}

/**
 * 智能分类任务结果类型
 */
export interface AiAnalysisTaskClassificationResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 智能分类任务输入。
   */
  Input?: AiAnalysisTaskClassificationInput
  /**
   * 智能分类任务输出。
   */
  Output?: AiAnalysisTaskClassificationOutput
  /**
   * 智能分类任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 智能分类任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 智能分类任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 视频人物重建任务输出配置信息。
 */
export interface VideoCharacterSwapOutputConfig {
  /**
   * <p>存储模式。</p><p>枚举值：</p><ul><li>Temporary： 临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL，有效期 7 天。</li><li>Permanent： 永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId。</li></ul><p>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出媒体文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。<li>默认值：0，表示其他分类。</li></p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
}

/**
 * 画面鉴别涉及令人不适宜的信息的任务控制参数。
 */
export interface PoliticalImgReviewTemplateInfoForUpdate {
  /**
   * <p>画面鉴别涉及令人不适宜的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人不适宜的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人不适宜的信息的任务。</li>
   */
  Switch?: string
  /**
   * <p>画面鉴别涉及令人不适宜的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>violation_photo：违规图标；</li><li>politician：相关人物；</li><li>entertainment：娱乐人物；</li><li>sport：体育人物；</li><li>entrepreneur：商业人物；</li><li>scholar：教育学者；</li><li>celebrity：知名人物；</li><li>military：相关人物。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * AIGC生图任务输入文件信息
 */
export interface AigcImageTaskInputFileInfo {
  /**
   * <p>输入的文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li>  <li>Base64：图片或视频转换的Base64字符串；</li></p>
   */
  Type?: string
  /**
   * <p>图片文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。<br>说明：</p><ol><li>推荐使用小于7M的图片；</li><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：1. 推荐使用小于7MB的图片；2. 图片格式的取值为：jpeg，jpg, png, webp。</p>
   */
  Url?: string
  /**
   * <p>可访问的文件 Base64。当 Type 取值为 Base64 时，本参数有效。说明：</p><ol><li>所有文件的文件大小总和不能超过 7 MB，避免转为 Base64 后超出云 API 的 10 MB包大小上限；</li><li>图片格式应为：jpeg，jpg, png, webp；</li><li>不要有data:image/jpeg;base64,之类的前缀。</li></ol>
   */
  Base64?: string
  /**
   * <p>输入图片的描述信息，用于帮助模型理解图片。仅GEM 2.5、GEM 3.0 有效。</p>
   */
  Text?: string
  /**
   * <p><strong>仅当 ModelName 为 OG 时有效</strong>。图片类型。</p><p>枚举值：</p><ul><li>mask： 图片蒙版。</li></ul>
   */
  ReferenceType?: string
  /**
   * <p>自定义 Id，一般用于在 Prompt 中引用参考图片。</p>
   */
  Id?: string
}

/**
 * 用户自定义文本音视频审核任务控制参数
 */
export interface UserDefineOcrTextReviewTemplateInfo {
  /**
   * 用户自定文本音视频审核任务开关，可选值：
<li>ON：开启自定义文本音视频审核任务；</li>
<li>OFF：关闭自定义文本音视频审核任务。</li>
   */
  Switch: string
  /**
   * 用户自定义文本过滤标签，音视频审核结果包含选择的标签则返回结果，如果过滤标签为空，则音视频审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeVodDomains返回参数结构体
 */
export interface DescribeVodDomainsResponse {
  /**
   * 域名总数量。
   */
  TotalCount?: number
  /**
   * 域名信息列表。
   */
  DomainSet?: Array<DomainDetailInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自适应转码流参数模板
 */
export interface AdaptiveStreamTemplate {
  /**
   * <p>视频参数信息。</p>
   */
  Video: VideoTemplateInfo
  /**
   * <p>音频参数信息。</p>
   */
  Audio: AudioTemplateInfo
  /**
   * <p>是否移除音频流，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  RemoveAudio?: number
  /**
   * <p>是否移除视频流，取值范围：</p><li>0：否，</li><li>1：是。</li>
   */
  RemoveVideo?: number
  /**
   * <p>极速高清转码参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TEHDConfig?: TEHDConfig
  /**
   * <p>音视频增强配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnhanceConfig?: EnhanceConfig
  /**
   * <p>扩展参数。</p>
   */
  StdExtInfo?: string
}

/**
 * DeleteAigcAdvancedCustomElement返回参数结构体
 */
export interface DeleteAigcAdvancedCustomElementResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音色属性
 */
export interface VoiceSettings {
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
 * AIGC 视频转绘任务的输出媒体文件配置。
 */
export interface AigcVideoRedrawOutputConfig {
  /**
   * <p>存储模式。取值有： <li>Permanent：永久存储，生成的视频文件将存储到云点播，可在事件通知中获取到 FileId；</li> <li>Temporary：临时存储，生成的视频文件不会存储到云点播，可在事件通知中获取到临时访问的 URL；</li>默认值：Temporary</p>
   */
  StorageMode?: string
  /**
   * <p>输出媒体文件名，最长 64 个字符。缺省由系统指定生成文件名。</p>
   */
  MediaName?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过 <a href="/document/product/266/7812">创建分类</a> 接口，创建分类，获得分类 ID。<li>默认值：0，表示其他分类。</li></p>
   */
  ClassId?: number
  /**
   * <p>输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p><p>参数格式：2025-12-28T00:35:00Z</p>
   */
  ExpireTime?: string
}

/**
 * 转码任务输入参数类型
 */
export interface TranscodeTaskInput {
  /**
   * <p>视频转码模板 ID。</p>
   */
  Definition: number
  /**
   * <p>水印列表，支持多张图片或文字水印，最大可支持 10 张。</p>
   */
  WatermarkSet?: Array<WatermarkInput>
  /**
   * <p>溯源水印。</p>
   */
  TraceWatermark?: TraceWatermarkInput
  /**
   * <p>版权水印。</p>
   */
  CopyRightWatermark?: CopyRightWatermarkInput
  /**
   * <p>数字水印。</p>
   */
  BlindWatermark?: BlindWatermarkInput
  /**
   * <p>马赛克列表，最大可支持 10 张。</p>
   */
  MosaicSet?: Array<MosaicInput>
  /**
   * <p>片头片尾列表，支持多片头片尾，最大可支持 10 个。</p>
   */
  HeadTailSet?: Array<HeadTailTaskInput>
  /**
   * <p>转码后的视频的起始时间偏移，单位：秒。</p><li>不填或填0，表示转码后的视频从原始视频的起始位置开始；</li><li>当数值大于0时（假设为 n），表示转码后的视频从原始视频的第 n 秒位置开始；</li><li>当数值小于0时（假设为 -n），表示转码后的视频从原始视频结束 n 秒前的位置开始。</li>
   */
  StartTimeOffset?: number
  /**
   * <p>转码后视频的终止时间偏移，单位：秒。</p><li>不填或填0，表示转码后的视频持续到原始视频的末尾终止；</li><li>当数值大于0时（假设为 n），表示转码后的视频持续到原始视频第 n 秒时终止；</li><li>当数值小于0时（假设为 -n），表示转码后的视频持续到原始视频结束 n 秒前终止。</li>
   */
  EndTimeOffset?: number
  /**
   * <p>自定义视频转码参数。</p>
   */
  OverrideParameter?: OverrideTranscodeParameter
  /**
   * <p>字幕压制信息列表。最大可支持 2 个。</p>
   */
  SubtitleInfoSet?: Array<SubtitleInfoInput>
  /**
   * <p>输出文件的保存路径。可以使用以下变量名：</p><ul><li><code>{inputName}</code>: 源对象文件名，不含扩展名</li><li><code>{inputFormat}</code>: 源对象文件扩展名，不含 <code>.</code></li><li><code>{format}</code>: 产物扩展名，不含 <code>.</code></li><li><code>{definition}</code>:此子任务使用的处理模板 ID</li><li><code>{inputFileId}</code>: 源媒资的 FileId</li></ul><p>需要设置OutputAsIndependentMedia=ON<br>需要与 <a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的应用配合使用</p>
   */
  OutputObjectPath?: string
}

/**
 * DescribeClientUploadAccelerationUsageData请求参数结构体
 */
export interface DescribeClientUploadAccelerationUsageDataRequest {
  /**
   * 起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 结束日期，需大于等于起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 客户端上传加速类型，取值有：
<li> AccelerationWithHTTP：HTTP 传输方式的上传加速。</li>
<li> AccelerationWithQUIC：QUIC 传输方式的上传加速。</li>
默认查询所有加速类型的用量 。
   */
  Type?: string
}

/**
 * 语音合成任务。
 */
export interface TextToSpeechAsyncTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>错误码，空字符串表示成功，其他值表示失败，取值请参考 <a href="https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81">视频处理类错误码</a> 列表。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>语音合成任务输入信息。</p>
   */
  Input?: TextToSpeechAsyncInput
  /**
   * <p>语音合成任务输出信息。</p>
   */
  Output?: TextToSpeechAsyncOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>拉取上传进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
}

/**
 * AIGC 人脸信息
 */
export interface AigcFaceInfo {
  /**
   * 主体 ID。需自行记录下返回的主体 ID。
   */
  SessionId?: string
  /**
   * 人脸信息列表。
   */
  FaceInfoList?: Array<AigcFaceIdentityInfo>
}

/**
 * ModifyAIRecognitionTemplate请求参数结构体
 */
export interface ModifyAIRecognitionTemplateRequest {
  /**
   * 音视频内容识别模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容识别模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 音视频内容识别模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 视频片头片尾识别控制参数。
   */
  HeadTailConfigure?: HeadTailConfigureInfoForUpdate
  /**
   * 视频拆条识别控制参数。
   */
  SegmentConfigure?: SegmentConfigureInfoForUpdate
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
<font color=red>注意：本参数已不再维护，推荐使用 AsrTranslateConfigure 参数发起语音翻译识别（当 DstLanguage 不填或填空字符串时，则不进行翻译，计费项和语音全文识别一致）。</font>
   */
  AsrFullTextConfigure?: AsrFullTextConfigureInfoForUpdate
  /**
   * 语音关键词识别控制参数。
   */
  AsrWordsConfigure?: AsrWordsConfigureInfoForUpdate
  /**
   * 语音翻译识别控制参数。
   */
  AsrTranslateConfigure?: AsrTranslateConfigureInfoForUpdate
  /**
   * 物体识别控制参数。
   */
  ObjectConfigure?: ObjectConfigureInfoForUpdate
  /**
   * 截帧间隔，单位为秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
}

/**
 * DeleteMPSTemplate返回参数结构体
 */
export interface DeleteMPSTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频画面二维码检测的控制参数。
 */
export interface QRCodeConfigureInfo {
  /**
   * 视频画面二维码检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch: string
}

/**
 * DescribeStorageRegions请求参数结构体
 */
export interface DescribeStorageRegionsRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 图片异步处理模板详情。
 */
export interface ProcessImageAsyncTemplateItem {
  /**
   * 图片异步处理模板唯一标识。
   */
  Definition?: number
  /**
   * 模板类型。
   */
  Type?: string
  /**
   * 图片异步处理模板名称。
   */
  Name?: string
  /**
   * 图片异步处理模板描述信息。
   */
  Comment?: string
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
  /**
   * 图片异步处理模板配置。
   */
  ProcessImageConfigure?: ProcessImageAsyncTask
}

/**
 * DescribeAigcFaceInfo返回参数结构体
 */
export interface DescribeAigcFaceInfoResponse {
  /**
   * 人脸信息。
   */
  FaceInfoSet?: Array<AigcFaceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 知识库信息。
 */
export interface KnowledgeBaseInfo {
  /**
   * <p>知识库ID。</p>
   */
  KnowledgeBaseId?: string
  /**
   * <p>知识库名称。</p>
   */
  Name?: string
  /**
   * <p>知识库描述。</p>
   */
  Description?: string
  /**
   * <p>知识库的索引类型</p><p>枚举值：</p><ul><li>Semantic： 语义索引</li><li>DNA： DNA 索引</li></ul>
   */
  IndexType?: string
  /**
   * <p>允许入库的媒体类型</p><p>枚举值：</p><ul><li>Video： 视频</li><li>Image： 图片</li></ul>
   */
  MediaType?: string
  /**
   * <p>知识库状态。</p><p>枚举值：</p><ul><li>creating： 创建中</li><li>active： 正常</li><li>deleting： 删除中</li></ul>
   */
  Status?: string
  /**
   * <p>知识库创建时间。</p>
   */
  CreateTime?: string
}

/**
 * 综合增强控制
 */
export interface ImageQualityEnhanceInfo {
  /**
   * 综合增强控制开关，可选值：
<li>ON：开启综合增强；</li>
<li>OFF：关闭综合增强。</li>
   */
  Switch: string
  /**
   * 综合增强类型，仅当综合增强控制开关为 ON 时有效，可选值：
<li>weak：轻综合增强；</li>
<li>normal：正常综合增强；</li>
<li>strong：强综合增强。</li>
默认值：weak。
   */
  Type?: string
}

/**
 * CreateMPSTemplate返回参数结构体
 */
export interface CreateMPSTemplateResponse {
  /**
   * <p>MPS 任务模板唯一标识。该模板独立于直接在 MPS 服务中创建的模板。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 微信发布任务信息
 */
export interface WechatPublishTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务状态，取值：
WAITING：等待中；
PROCESSING：处理中；
FINISH：已完成。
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
   * 发布视频文件 ID。
   */
  FileId?: string
  /**
   * 微信发布模板 ID。
   */
  Definition?: number
  /**
   * 发布视频所对应的转码模板 ID，为 0 代表原始视频。
   */
  SourceDefinition?: number
  /**
   * 微信发布状态，取值：
<li>FAIL：失败；</li>
<li>SUCCESS：成功；</li>
<li>AUDITNOTPASS：审核未通过；</li>
<li>NOTTRIGGERED：尚未发起微信发布。</li>
   */
  WechatStatus?: string
  /**
   * 微信 Vid。
   */
  WechatVid?: string
  /**
   * 微信地址。
   */
  WechatUrl?: string
}

/**
 * DescribeCDNStatDetails请求参数结构体
 */
export interface DescribeCDNStatDetailsRequest {
  /**
   * <p>查询指标，取值有：</p><li>Traffic：流量，单位为 Byte。</li><li>Bandwidth：带宽，单位为 Bps。</li><li>Requests：请求数。</li><li>QUICRequests：QUIC 请求数。</li><li>IpVisit：IP 访问数。</li>
   */
  Metric: string
  /**
   * <p>起始时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  StartTime: string
  /**
   * <p>结束时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  EndTime: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>域名列表。一次最多查询20个域名的数据。默认返回所有域名叠加的用量数据。</p>
   */
  DomainNames?: Array<string>
  /**
   * <p>服务区域，取值有：</p><li>Chinese Mainland：中国大陆。 </li><li>Asia Pacific Region 1：亚太一区，包括中国香港、中国澳门、新加坡、越南、泰国。 </li><li>Asia Pacific Region 2：亚太二区，包括中国台湾、日本、马来西亚、印度尼西亚、韩国。 </li><li>Asia Pacific Region 3：亚太三区，包括菲律宾、印度、澳大利亚和亚太其它国家和地区。 </li><li>Middle East：中东。 </li><li>Europe：欧洲。</li><li>North America：北美。</li><li>South America：南美。</li><li>Africa：非洲。</li>默认为中国大陆。
   */
  Area?: string
  /**
   * <p>用户所在地区，Area 为 Chinese Mainland 时，取值为以下地区信息，当 Area 为其它值时， 忽略 Districts 参数。</p><li>Beijing：北京。</li><li>Inner Mongolia：内蒙古。</li><li>Shanxi：山西。</li><li>Hebei：河北。</li><li>Tianjin：天津。</li><li>Ningxia：宁夏。</li><li>Shaanxi：陕西。</li><li>Gansu：甘肃。</li><li>Qinghai：青海。</li><li>Xinjiang：新疆。</li><li>Heilongjiang：黑龙江。</li><li>Jilin：吉林。</li><li>Liaoning：辽宁。</li><li>Fujian：福建。</li><li>Jiangsu：江苏。</li><li>Anhui：安徽。</li><li>Shandong：山东。</li><li>Shanghai：上海。</li><li>Zhejiang：浙江。</li><li>Henan：河南。</li><li>Hubei：湖北。</li><li>Jiangxi：江西。</li><li>Hunan：湖南。</li><li>Guizhou：贵州。</li><li>Yunnan：云南。</li><li>Chongqing：重庆。</li><li>Sichuan：四川。</li><li>Xizang：西藏。</li><li>Guangdong：广东。</li><li>Guangxi：广西。</li><li>Hainan：海南。</li><li>Hong Kong, Macao and Taiwan：港澳台。</li><li>Outside Chinese Mainland：海外。</li><li>Other：其他 。</li>
   */
  Districts?: Array<string>
  /**
   * <p>用户所属运营商信息，Area 为 Chinese Mainland 时，取值为以下运营商信息。当 Area 为其它值时忽略 Isps 参数。</p><li>China Telecom：中国电信。 </li><li>China Unicom：中国联通。 </li><li>CERNET：教育网。</li><li>Great Wall Broadband Network：长城宽带。</li><li>China Mobile：中国移动。</li><li>China Mobile Tietong：中国铁通。</li><li>ISPs outside Chinese Mainland：海外运营商。</li><li>Other ISPs：其他运营商。</li>
   */
  Isps?: Array<string>
  /**
   * <p>每条数据的时间粒度，单位：分钟，取值有：</p><li>5：5 分钟粒度，返回指定查询时间内5分钟粒度的明细数据。</li><li>1440：天粒度，返回指定查询时间内1天粒度的数据。起始时间和结束时间跨度大于24小时，只支持天粒度的数据。</li>当 StartTime 和 EndTime 时间跨度大于24小时时，DataInterval 默认为 1440。
   */
  DataInterval?: number
  /**
   * <p>点播子应用ID列表。</p>
   */
  SubAppIds?: Array<number | bigint>
}

/**
 * 片尾任务输入类型。
 */
export interface HeadTailTaskInput {
  /**
   * 片头片尾模板号。
   */
  Definition: number
}

/**
 * 视频裁剪结果文件信息（2017 版）
 */
export interface ClipFileInfo2017 {
  /**
   * 错误码
<li>0：成功；</li>
<li>其他值：失败。</li>
   */
  ErrCode?: number
  /**
   * 错误描述。
   */
  Message?: string
  /**
   * 输出目标文件的文件 ID。
   */
  FileId?: string
  /**
   * 输出目标文件的文件地址。
   */
  FileUrl?: string
  /**
   * 输出目标文件的文件类型。
   */
  FileType?: string
}

/**
 * DeleteRoundPlay返回参数结构体
 */
export interface DeleteRoundPlayResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 统计数据
 */
export interface StatDataItem {
  /**
   * <p>数据所在时间区间的开始时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。</p><li>表示小时级别数据时，2019-08-22T00:00:00+08:00表示2019-08-22日0点到1点的统计数据。</li><li>表示天级别数据时，2019-08-22T00:00:00+08:00表示2019-08-22日的统计数据。</li>
   */
  Time?: string
  /**
   * <p>数据大小。</p><li>存储空间的数据，单位是字节。</li><li>转码时长的数据，单位是秒。</li><li>流量数据，单位是字节。</li><li>带宽数据，单位是比特每秒。</li><li>直播剪辑数据，单位是秒。</li><li>轮播数据，单位是秒。</li><li>子应用数量数据，单位是个。</li><li>日志服务用量数据，单位是条。</li>
   */
  Value?: number
}

/**
 * 音画质检测的LLM 大模型单个检测项的聚合结果。
 */
export interface QualityInspectLLMDetectionResultItem {
  /**
   * <p>检测分类。</p><p>枚举值：</p><ul><li>AIGCQualityCharacteristics： AIGC 质量特征。</li></ul>
   */
  Category?: string
  /**
   * <p>检测分组。</p><p>枚举值：</p><ul><li>AIGCAuthenticity： AIGC 真实性，包括人体合理性、物理合理性、跨帧一致性等。</li><li>AIGCTechQuality： AIGC 技术质量，包括画幅、黑边、强行竖屏等。</li></ul>
   */
  Group?: string
  /**
   * <p>检测类型名称。</p><p>枚举值：</p><ul><li>BodyPoseCheck： 人体姿态合理性，属于 AIGCAuthenticity。</li><li>BodyDetailCheck： 人体细节合理性，包括手指数、五官对称等，属于 AIGCAuthenticity。</li><li>PhysicRulesCheck： 物理规律合理性，包括透视、光影、重力等，属于 AIGCAuthenticity。</li><li>ObjectConsistencyCheck： 跨帧物体一致性，属于 AIGCAuthenticity。</li><li>FormatCheck： 画幅、黑边、强行竖屏等格式问题，属于 AIGCTechQuality。</li></ul>
   */
  Type?: string
  /**
   * <p>整体质量得分，范围 [0, 100]，越高表示越好。</p>
   */
  Score?: number
  /**
   * <p>判断置信度，范围 [0, 100]，越高表示越确定。</p>
   */
  Confidence?: number
  /**
   * <p>检测发现的问题列表，无问题时为空。</p>
   */
  IssueSet?: Array<QualityInspectLLMDetectionIssue>
}

/**
 * CreateStorageRegion返回参数结构体
 */
export interface CreateStorageRegionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名的地区加速信息
 */
export interface AccelerateAreaInfo {
  /**
   * 加速地区，可选值：
<li>Chinese Mainland：中国境内（不包含港澳台）。</li>
<li>Outside Chinese Mainland：中国境外。</li>
   */
  Area?: string
  /**
   * 腾讯禁用原因，可选值：
<li>ForLegalReasons：因法律原因导致关闭加速；</li>
<li>ForOverdueBills：因欠费停服导致关闭加速。</li>
   */
  TencentDisableReason?: string
  /**
   * 加速域名对应的 CNAME 域名。
   */
  TencentEdgeDomain?: string
}

/**
 * 雪碧图信息
 */
export interface MediaImageSpriteItem {
  /**
   * <p>雪碧图规格，参见<a href="https://cloud.tencent.com/document/product/266/33480#.E9.9B.AA.E7.A2.A7.E5.9B.BE.E6.A8.A1.E6.9D.BF">雪碧图参数模板</a>。</p>
   */
  Definition?: number
  /**
   * <p>雪碧图小图的高度。</p>
   */
  Height?: number
  /**
   * <p>雪碧图小图的宽度。</p>
   */
  Width?: number
  /**
   * <p>每一张雪碧图大图里小图的数量。</p>
   */
  TotalCount?: number
  /**
   * <p>每一张雪碧图大图的地址。</p>
   */
  ImageUrlSet?: Array<string>
  /**
   * <p>雪碧图子图位置与时间关系的 WebVtt 文件地址。WebVtt 文件表明了各个雪碧图小图对应的时间点，以及在雪碧大图里的坐标位置，一般被播放器用于实现预览。</p>
   */
  WebVttUrl?: string
}

/**
 * 来源文件信息
 */
export interface MediaSourceData {
  /**
   * 媒体文件的来源类别：
<li>Record：来自录制。如直播录制、直播时移录制等。</li>
<li>Upload：来自上传。如拉取上传、服务端上传、客户端 UGC 上传等。</li>
<li>VideoProcessing：来自视频处理。如视频拼接、视频剪辑等。</li>
<li>TrtcRecord：来自TRTC 伴生录制。</li>
<li>WebPageRecord：来自全景录制。</li>
<li>Unknown：未知来源。</li>
   */
  SourceType?: string
  /**
   * 用户创建文件时透传的字段。
   */
  SourceContext?: string
  /**
   * 直播录制信息，当文件来源为 Record 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LiveRecordInfo?: LiveRecordInfo
  /**
   * TRTC 伴生录制信息，当文件来源为 TrtcRecord 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrtcRecordInfo?: TrtcRecordInfo
  /**
   * 全景录制信息，当文件来源为 WebPageRecord 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WebPageRecordInfo?: WebPageRecordInfo
}

/**
 * DescribePrepaidProducts返回参数结构体
 */
export interface DescribePrepaidProductsResponse {
  /**
   * 购买的预付费商品实例列表。
   */
  ProductInstanceSet?: Array<ProductInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音色克隆任务输入。
 */
export interface CloneVoiceAsyncInput {
  /**
   * <p>克隆音频Url，AudioData为空时有效</p>
   */
  AudioUrl?: string
  /**
   * <p>输入音频fileId</p>
   */
  AudioFileId?: string
  /**
   * <p>音频语言</p>
   */
  LanguageBoost?: string
  /**
   * <p>扩展参数，json字符串</p>
   */
  ExtParam?: string
}

/**
 * 创建自定义主体任务信息。
 */
export interface CreateAigcAdvancedCustomElementTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>FINISH： 已完成</li></ul>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>创建 AIGC 自定义主体任务的输入信息。</p>
   */
  Input?: CreateAigcAdvancedCustomElementInput
  /**
   * <p>创建 AIGC 自定义主体任务输出信息。</p>
   */
  Output?: CreateAigcAdvancedCustomElementOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * HandleCurrentPlaylist返回参数结构体
 */
export interface HandleCurrentPlaylistResponse {
  /**
   * 操作成功的节目列表。
   */
  RoundPlaylist?: Array<RoundPlayListItemInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PushUrlCache请求参数结构体
 */
export interface PushUrlCacheRequest {
  /**
   * <p>预热的 URL 列表，单次最多指定20个 URL。</p>
   */
  Urls: Array<string>
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 音视频审核涉及令人不适宜信息的嫌疑片段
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
   * 嫌疑片段分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段涉及令人不适宜的信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 涉及令人不适宜的信息、违规图标名字。
   */
  Name?: string
  /**
   * 嫌疑片段涉及令人不适宜的信息的结果标签。音视频审核模板[画面涉及令人不适宜的信息的任务控制参数](https://cloud.tencent.com/document/api/266/31773#PoliticalImgReviewTemplateInfo)里 LabelSet 参数与此参数取值范围的对应关系：
violation_photo：
<li>violation_photo：违规图标。</li>
politician：
<li>nation_politician：国家领导人；</li>
<li>province_politician: 省部级领导人；</li>
<li>bureau_politician：厅局级领导人；</li>
<li>county_politician：县处级领导人；</li>
<li>rural_politician：乡科级领导人；</li>
<li>sensitive_politician：违规相关人物；</li>
<li>foreign_politician：国外领导人。</li>
entertainment：
<li>sensitive_entertainment：违规娱乐人物。</li>
sport：
<li>sensitive_sport：违规体育人物。</li>
entrepreneur：
<li>sensitive_entrepreneur：违规商业人物。</li>
scholar：
<li>sensitive_scholar：违规教育学者。</li>
celebrity：
<li>sensitive_celebrity：违规知名人物；</li>
<li>historical_celebrity：历史知名人物。</li>
military：
<li>sensitive_military：违规相关人物。</li>
   */
  Label?: string
  /**
   * 嫌疑图片 URL （图片不会永久存储，到达
 PicUrlExpireTime 时间点后图片将被删除）。
   */
  Url?: string
  /**
   * 涉及令人不适宜的信息、违规图标出现的区域坐标 (像素级)，[x1, y1, x2, y2]，即左上角坐标、右下角坐标。
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 该字段已废弃，请使用 PicUrlExpireTime。
   * @deprecated
   */
  PicUrlExpireTimeStamp?: number
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  PicUrlExpireTime?: string
}

/**
 * CreateAIAnalysisTemplate返回参数结构体
 */
export interface CreateAIAnalysisTemplateResponse {
  /**
   * 音视频内容分析模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProcessImageAsyncTemplate请求参数结构体
 */
export interface DeleteProcessImageAsyncTemplateRequest {
  /**
   * 图片异步处理模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 视频片头片尾识别任务控制参数
 */
export interface HeadTailConfigureInfo {
  /**
   * 视频片头片尾识别任务开关，可选值：
<li>ON：开启智能视频片头片尾识别任务；</li>
<li>OFF：关闭智能视频片头片尾识别任务。</li>
   */
  Switch: string
}

/**
 * 事件通知内容，其中，TranscodeCompleteEvent、ConcatCompleteEvent、ClipCompleteEvent、CreateImageSpriteCompleteEvent、SnapshotByTimeOffsetCompleteEvent 为兼容 2017 版接口发起任务的事件通知。
 */
export interface EventContent {
  /**
   * <p>事件句柄，调用方必须调用 ConfirmEvents 来确认消息已经收到，确认有效时间 30 秒。失效后，事件可重新被获取。</p>
   */
  EventHandle?: string
  /**
   * <p><b>支持事件类型：</b></p><li>NewFileUpload：视频上传完成；</li><li>ProcedureStateChanged：任务流状态变更；</li><li>FileDeleted：视频删除完成；</li><li>RestoreMediaComplete：视频取回完成；</li><li>PullComplete：视频转拉完成；</li><li>EditMediaComplete：视频编辑完成；</li><li>SplitMediaComplete：视频拆分完成；</li><li>ComposeMediaComplete：制作媒体文件完成；</li><li>WechatMiniProgramPublishComplete：微信小程序发布完成。</li><li>RemoveWatermark：智能去除水印完成。</li><li>RebuildMediaComplete：音画质重生完成事件（不推荐使用）。</li><li>ReviewAudioVideoComplete：音视频审核完成；</li><li>ExtractTraceWatermarkComplete：提取溯源水印完成；</li><li>ExtractCopyRightWatermarkComplete：提取版权水印完成；</li><li>DescribeFileAttributesComplete：获取文件属性完成；</li><li>QualityInspectComplete：音画质检测完成；</li><li>QualityEnhanceComplete：音画质重生任务完成；</li><li>PersistenceComplete：剪辑固化完成；</li><li>ComplexAdaptiveDynamicStreamingComplete：复杂自适应码流任务完成。</li><li>ProcessMediaByMPSComplete：MPS视频处理完成。</li><li>AigcImageTaskComplete：AIGC 生图任务完成。</li><li>AigcVideoTaskComplete：AIGC 生视频任务完成。</li><li>AigcHunyuan3DTaskComplete：AIGC 混元 3D 任务完成。</li><li>DescribeAigcFaceInfoAsyncComplete：异步获取 AIGC 人脸信息任务完成。</li><b>兼容 2017 版的事件类型：</b><li>TranscodeComplete：视频转码完成；</li><li>ConcatComplete：视频拼接完成；</li><li>ClipComplete：视频剪辑完成；</li><li>CreateImageSpriteComplete：视频截取雪碧图完成；</li><li>CreateSnapshotByTimeOffsetComplete：视频按时间点截图完成。</li>
   */
  EventType?: string
  /**
   * <p>视频上传完成事件，当事件类型为 NewFileUpload 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileUploadEvent?: FileUploadTask
  /**
   * <p>任务流状态变更事件，当事件类型为 ProcedureStateChanged 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcedureStateChangeEvent?: ProcedureTask
  /**
   * <p>文件删除事件，当事件类型为 FileDeleted 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileDeleteEvent?: FileDeleteTask
  /**
   * <p>视频转拉完成事件，当事件类型为 PullComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PullCompleteEvent?: PullUploadTask
  /**
   * <p>视频编辑完成事件，当事件类型为 EditMediaComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EditMediaCompleteEvent?: EditMediaTask
  /**
   * <p>视频拆分完成事件，当事件类型为 SplitMediaComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SplitMediaCompleteEvent?: SplitMediaTask
  /**
   * <p>制作媒体文件任务完成事件，当事件类型为 ComposeMediaComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComposeMediaCompleteEvent?: ComposeMediaTask
  /**
   * <p>视频剪辑完成事件，当事件类型为 ClipComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClipCompleteEvent?: ClipTask2017
  /**
   * <p>视频转码完成事件，当事件类型为 TranscodeComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeCompleteEvent?: TranscodeTask2017
  /**
   * <p>视频截取雪碧图完成事件，当事件类型为 CreateImageSpriteComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateImageSpriteCompleteEvent?: CreateImageSpriteTask2017
  /**
   * <p>视频拼接完成事件，当事件类型为 ConcatComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConcatCompleteEvent?: ConcatTask2017
  /**
   * <p>视频按时间点截图完成事件，当事件类型为 CreateSnapshotByTimeOffsetComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetCompleteEvent?: SnapshotByTimeOffsetTask2017
  /**
   * <p>微信发布完成事件，当事件类型为 WechatPublishComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatPublishCompleteEvent?: WechatPublishTask
  /**
   * <p>微信小程序发布任务完成事件，当事件类型为 WechatMiniProgramPublishComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatMiniProgramPublishCompleteEvent?: WechatMiniProgramPublishTask
  /**
   * <p>智能去除水印完成事件，当事件类型为 RemoveWatermark 有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveWatermarkCompleteEvent?: RemoveWatermarkTask
  /**
   * <p>视频取回完成事件，当事件类型为 RestoreMediaComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RestoreMediaCompleteEvent?: RestoreMediaTask
  /**
   * <p>音画质重生完成事件，当事件类型为 RebuildMediaComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RebuildMediaCompleteEvent?: RebuildMediaTask
  /**
   * <p>溯源水印提取完成事件，当事件类型为 ExtractTraceWatermarkComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractTraceWatermarkCompleteEvent?: ExtractTraceWatermarkTask
  /**
   * <p>版权水印提取完成事件，当事件类型为 ExtractCopyRightWatermarkComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractCopyRightWatermarkCompleteEvent?: ExtractCopyRightWatermarkTask
  /**
   * <p>音视频审核完成事件，当事件类型为 ReviewAudioVideoComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewAudioVideoCompleteEvent?: ReviewAudioVideoTask
  /**
   * <p>该字段已无效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReduceMediaBitrateCompleteEvent?: ReduceMediaBitrateTask
  /**
   * <p>获取文件属性完成事件，当事件类型为 DescribeFileAttributesComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescribeFileAttributesCompleteEvent?: DescribeFileAttributesTask
  /**
   * <p>音画质检测完成事件，当事件类型为 QualityInspectComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityInspectCompleteEvent?: QualityInspectTask
  /**
   * <p>音画质重生完成事件，当事件类型为 QualityEnhanceComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityEnhanceCompleteEvent?: QualityEnhanceTask
  /**
   * <p>媒体转推状态变化事件，当事件类型为 MediaCastStatusChanged 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaCastStatusChangedEvent?: MediaCastEvent
  /**
   * <p>剪辑固化完成事件，当事件类型为 PersistenceComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PersistenceCompleteEvent?: PersistenceCompleteTask
  /**
   * <p>自适应码流任务信息，仅当 EventType 为ComplexAdaptiveDynamicStreamingComplete 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComplexAdaptiveDynamicStreamingCompleteEvent?: ComplexAdaptiveDynamicStreamingTask
  /**
   * <p>MPS 视频处理任务信息，仅当 EventType 为 ProcessMediaByMPSComplete 时有效。</p>
   */
  ProcessMediaByMPSCompleteEvent?: ProcessMediaByMPS
  /**
   * <p>AIGC 生图任务信息，仅当 EventType 为 AigcImageTaskComplete 时有效。</p>
   */
  AigcImageCompleteEvent?: AigcImageTask
  /**
   * <p>AIGC 生视频任务信息，仅当 EventType 为 AigcVideoTaskComplete 时有效。</p>
   */
  AigcVideoCompleteEvent?: AigcVideoTask
  /**
   * <p>提取数字水印信息，仅当 EventType 为 ExtractBlindWatermarkComplete 时有效。</p>
   */
  ExtractBlindWatermarkComplete?: ExtractBlindWatermarkTask
  /**
   * <p>AIGC 场景化生图任务信息，仅当 EventType 为 SceneAigcImageCompleteEvent 时有效。</p>
   */
  SceneAigcImageCompleteEvent?: SceneAigcImageTask
  /**
   * <p>图片异步处理任务信息，仅当 EventType 为 ProcessImageAsyncCompleteEvent 时有效。</p>
   */
  ProcessImageAsyncCompleteEvent?: ProcessImageAsyncTask
  /**
   * <p>AIGC 自定义主体信息，仅当 EventType 为 CreateAigcAdvancedCustomElementCompleteEvent，该字段有值。</p>
   */
  CreateAigcAdvancedCustomElementCompleteEvent?: CreateAigcAdvancedCustomElementTask
  /**
   * <p>AIGC 自定义音色信息，仅当 EventType 为 CreateAigcCustomVoiceCompleteEvent，该字段有值。</p>
   */
  CreateAigcCustomVoiceCompleteEvent?: CreateAigcCustomVoiceTask
  /**
   * <p>异步获取 AIGC 人脸信息，仅当 EventType 为 DescribeAigcFaceInfoAsyncComplete，该字段有值。</p>
   */
  DescribeAigcFaceInfoAsyncCompleteEvent?: DescribeAigcFaceInfoAsyncTask
  /**
   * <p>AIGC 混元 3D 任务信息，仅当 EventType 为 AigcHunyuan3DTaskComplete，该字段有值。</p>
   */
  AigcHunyuan3DCompleteEvent?: AigcHunyuan3DTask
  /**
   * <p>爆款复刻任务信息，仅当 EventType 为CloneViralComplete，该字段有值。</p>
   */
  CloneViralCompleteEvent?: CloneViralTask
}

/**
 * CreateAigcAudioClone返回参数结构体
 */
export interface CreateAigcAudioCloneResponse {
  /**
   * <p>任务ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能精彩片段任务控制参数
 */
export interface HighlightsConfigureInfoForUpdate {
  /**
   * 智能精彩片段任务开关，可选值：
<li>ON：开启智能精彩片段任务；</li>
<li>OFF：关闭智能精彩片段任务。</li>
   */
  Switch?: string
}

/**
 * 爆款复刻输入文件信息。
 */
export interface CloneViralInputFileInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。</p>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。</p>
   */
  Url?: string
}

/**
 * IP 访问限制规则，当前支持配置 IP 黑名单和白名单。
 */
export interface IPFilterPolicy {
  /**
   * IP 访问限制状态，可选值：
<li>Enabled：启用；</li>
<li>Disabled：禁用。</li>
   */
  Status: string
  /**
   * IP 访问限制类型：  <li>Black：黑名单方式校验。只有来自 IPList 列表中的 IP 请求会被拦截。</li>
<li>White：白名单方式校验。只有来自 IPList 列表中的 IP 请求会被放行。</li>当 Status 取值为 Enabled 时，FilterType  必须赋值。
   */
  FilterType?: string
  /**
   * IP 列表，支持 X.X.X.X 格式 IPV4 地址，或 X:X:X:X:X:X:X:X 格式 IPV6 地址，或网段格式 /N（IPV4:1≤N≤32；IPV6:1≤N≤128）；最多可填充 200 个 IP 或网段。当 Status 取值为 Enabled 时，IPList 必须赋值。
   */
  IPList?: Array<string>
}

/**
 * 用户自定义音视频审核任务控制参数。
 */
export interface UserDefineConfigureInfoForUpdate {
  /**
   * 用户自定义人物音视频审核控制参数。
   */
  FaceReviewInfo?: UserDefineFaceReviewTemplateInfoForUpdate
  /**
   * 用户自定义语音音视频审核控制参数。
   */
  AsrReviewInfo?: UserDefineAsrTextReviewTemplateInfoForUpdate
  /**
   * 用户自定义文本音视频审核控制参数。
   */
  OcrReviewInfo?: UserDefineOcrTextReviewTemplateInfoForUpdate
}

/**
 * 鉴别涉及令人不安全的信息的任务控制参数
 */
export interface TerrorismConfigureInfo {
  /**
   * 画面鉴别涉及令人不安全的信息的任务控制参数。
   */
  ImgReviewInfo?: TerrorismImgReviewTemplateInfo
  /**
   * 文字鉴别涉及令人不安全的信息的任务控制参数。
   */
  OcrReviewInfo?: TerrorismOcrReviewTemplateInfo
}

/**
 * 提取溯源水印输入
 */
export interface ExtractTraceWatermarkTaskInput {
  /**
   * 需要提取水印的媒体 URL。
   */
  Url?: string
  /**
   * 媒体文件 ID。Url 对应的原始媒体文件 ID。
   */
  FileId?: string
}

/**
 * DescribeAigcUsageData返回参数结构体
 */
export interface DescribeAigcUsageDataResponse {
  /**
   * <p>AIGC统计数据。</p>
   */
  AigcUsageDataSet?: Array<AigcUsageDataItem>
  /**
   * <p>生文详细日志</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AigcTextDetails?: AigcTextDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Asr 文字涉及令人不适宜的信息
 */
export interface AiReviewPoliticalAsrTaskOutput {
  /**
   * Asr 文字涉及令人不适宜的信息、违规评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Asr 文字涉及令人不适宜的信息、违规结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Asr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewAsrTextSegmentItem>
  /**
   * Asr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Asr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 知识库媒体分析结果。
 */
export interface KnowledgeAnalysisResult {
  /**
   * <p>处理任务类型</p><p>枚举值：</p><ul><li>AiAnalysis.DescriptionTask： 智能摘要任务</li><li>AiAnalysis.VideoComprehensionTask： 视频理解任务</li><li>SmartSubtitle.AsrFullTextTask： 智能语音全文识别任务</li></ul>
   */
  TaskType?: string
  /**
   * <p>任务输出文件集合</p>
   */
  File?: MPSOutputFileInfo
}

/**
 * ModifyClass请求参数结构体
 */
export interface ModifyClassRequest {
  /**
   * 分类 ID
   */
  ClassId: number
  /**
   * 分类名称。长度限制：1-64 个字符。
   */
  ClassName: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 视频画面二维码检测的控制参数。
 */
export interface QRCodeConfigureInfoForUpdate {
  /**
   * 视频画面二维码检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * AIGC场景化生图任务输入文件信息
 */
export interface SceneAigcImageTaskInputFileInfo {
  /**
   * 输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 URL；</li>
   */
  Type?: string
  /**
   * 图片文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。当 Type 取值为 File 时，本参数有效。
说明：
1. 推荐使用小于7M的图片；
2. 图片格式的取值为：jpeg，jpg, png, webp。
   */
  FileId?: string
  /**
   * 可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。
说明：
1. 推荐使用小于7M的图片；
2. 图片格式的取值为：jpeg，jpg, png, webp。
   */
  Url?: string
}

/**
 * 指定规格任务统计数据。
 */
export interface SpecificationDataItem {
  /**
   * 任务规格。
   */
  Specification?: string
  /**
   * 统计数据。
   */
  Data?: Array<TaskStatDataItem>
}

/**
 * 极速高清参数配置。
 */
export interface TEHDConfigForUpdate {
  /**
   * 极速高清类型，可选值：<li>TEHD-100 表示极速高清-100;</li> <li>OFF 表示关闭极速高清。</li>不填表示不修改。
   */
  Type?: string
  /**
   * <p>视频码率上限，单位：kbps。不填代表不修改。</p>
   */
  MaxVideoBitrate?: number
}

/**
 * 场景化 AIGC 生图任务的输出。
 */
export interface SceneAigcImageTaskOutput {
  /**
   * AIGC 生图任务的输出文件信息。
   */
  FileInfos?: Array<SceneAigcImageTaskOutputFileInfo>
}

/**
 * 制作媒体文件任务的输出。
 */
export interface ComposeMediaTaskOutput {
  /**
   * 文件类型，例如 mp4、mp3 等。
   */
  FileType?: string
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 文件名称，最长 64 个字符。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * DescribeQualityInspectTemplates请求参数结构体
 */
export interface DescribeQualityInspectTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质检测模板列表。长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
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
 * MPS输出文件信息
 */
export interface MPSOutputFileInfo {
  /**
   * MPS输出文件类型，可取值：
<li>Video：任务生成的视频文件。</li>
<li>Cover：任务生成的封面文件。</li>
<li>Audio：任务生成的音频文件。</li>
<li>Output：任务生成的结果输出，文件对应 MPS 任务返回中的Output结果，以 JSON 格式生成文件。</li>

Output类型文件，不同MPS任务对应输出结果不同，具体返回内容参考MPS任务输出结构体，结构体经过JSON序列化后生成Output类型文件
[智能分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskClassificationOutput)
[智能封面结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskCoverOutput)
[智能标签结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskTagOutput)
[智能按帧标签分类结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskFrameTagOutput)
[智能高光结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHighlightOutput)
[智能拆条结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskSegmentOutput)
[智能片头片尾结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHeadTailOutput)
[智能摘要结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDescriptionOutput)
[智能横转竖结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskHorizontalToVerticalOutput)
[智能译制结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskDubbingOutput)
[智能视频理解结果](https://cloud.tencent.com/document/product/862/37615#AiAnalysisTaskVideoComprehensionOutput)
[智能字幕语音全文识别结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskAsrFullTextResultOutput)
[智能字幕翻译结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTransTextResultOutput)
[智能字幕纯字幕文件翻译结果](https://cloud.tencent.com/document/product/862/37615#PureSubtitleTransResultOutput)
[智能字幕文字提取字幕结果](https://cloud.tencent.com/document/product/862/37615#SmartSubtitleTaskTextResultOutput)
   */
  FileType?: string
  /**
   * MPS输出文件的URL
   */
  Url?: string
}

/**
 * ModifyKnowledgeBase返回参数结构体
 */
export interface ModifyKnowledgeBaseResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMediaInfos请求参数结构体
 */
export interface DescribeMediaInfosRequest {
  /**
   * <p>媒体文件 ID 列表，N 从 0 开始取值，最大 19。</p>
   */
  FileIds: Array<string>
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>指定所有媒体文件需要返回的信息，可同时指定多个信息，N 从 0 开始递增。如果未填写该字段，默认返回所有信息。选项有：</p><li>basicInfo（视频基础信息）。</li><li>metaData（视频元信息）。</li><li>transcodeInfo（视频转码结果信息）。</li><li>animatedGraphicsInfo（视频转动图结果信息）。</li><li>imageSpriteInfo（视频雪碧图信息）。</li><li>snapshotByTimeOffsetInfo（视频指定时间点截图信息）。</li><li>sampleSnapshotInfo（采样截图信息）。</li><li>keyFrameDescInfo（打点信息）。</li><li>adaptiveDynamicStreamingInfo（转自适应码流信息）。</li><li>miniProgramReviewInfo（小程序审核信息）。</li><li>subtitleInfo（字幕信息）。</li><li>reviewInfo（审核信息）。</li><li>mpsAiMediaInfo（mps智能媒资信息）。</li><li>knowledgeBasesInfo（智能媒资知识库信息）。</li>
   */
  Filters?: Array<string>
}

/**
 * CreateAigcApiToken请求参数结构体
 */
export interface CreateAigcApiTokenRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId: number
}

/**
 * 爆款复刻输出信息。
 */
export interface CloneViralTaskOutput {
  /**
   * <p>爆款复刻输出文件信息。</p>
   */
  FileInfos?: Array<CloneViralTaskOutputFileInfo>
}

/**
 * DescribeDrmDataKey请求参数结构体
 */
export interface DescribeDrmDataKeyRequest {
  /**
   * 加密后的数据密钥列表，最大支持10个。
   */
  EdkList: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 语音全文识别任务控制参数。
<font color=red>注意：本参数已不再维护，推荐使用 AsrTranslateConfigure 参数发起语音翻译识别（当 DstLanguage 不填或填空字符串时，则不进行翻译，计费项和语音全文识别一致）。</font>
 */
export interface AsrFullTextConfigureInfo {
  /**
   * <p>语音全文识别任务开关，可选值：</p><li>ON：开启智能语音全文识别任务；</li><li>OFF：关闭智能语音全文识别任务。</li>
   */
  Switch: string
  /**
   * <p>生成的字幕文件格式列表，不填或者填空数组表示不生成字幕文件，可选值：</p><li>vtt：生成 WebVTT 字幕文件；</li><li>srt：生成 SRT 字幕文件。</li><font color="red">注意：</font>云点播媒资信息仅支持添加 vtt 字幕，因此当且仅当 SubtitleFormats 包含 vtt 时，云点播将生成的字幕添加到媒资。
   */
  SubtitleFormats?: Array<string>
  /**
   * <p>生成的字幕文件格式，不填或者填空字符串表示不生成字幕文件，可选值：</p><li>vtt：生成 WebVTT 字幕文件；</li><li>srt：生成 SRT 字幕文件。</li><font color="red">注意：此字段已废弃，建议使用 SubtitleFormats。</font>
   * @deprecated
   */
  SubtitleFormat?: string
  /**
   * <p>媒体源语言，取值范围：</p><li>zh：中文普通话；</li><li>en：英语；</li><li>ja：日语；</li><li>zh-ca：粤语。</li><font color="red">注意：</font> 填空字符串，或者不填该参数，则自动识别（效果较难保证，推荐填写原始媒体对应的语言，以提高识别的准确率）。
   */
  SrcLanguage?: string
  /**
   * <p>指定字幕名称，长度限制：64 个字符。该值将用于播放器展示，若不填则云点播自动生成。<br><font color="red">注意：</font>仅当 SubtitleFormats 包含 vtt 时，该字段有效。</p>
   */
  SubtitleName?: string
}

/**
 * 图片画面审核涉及令人不安全的信息的任务结果类型
 */
export interface TerrorismImageResult {
  /**
   * 鉴别涉及令人不安全的信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 鉴别涉及令人不安全的信息的结果建议，取值范围：
<li>pass；</li>
<li>review；</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 鉴别涉及令人不安全的信息的结果标签，取值范围：
<li>guns：武器枪支；</li>
<li>crowd：人群聚集；</li>
<li>police：警察部队；</li>
<li>bloody：血腥画面；</li>
<li>banners：暴恐旗帜；</li>
<li>explosion：爆炸火灾；</li>
<li>scenario：暴恐画面。</li>
   */
  Label?: string
}

/**
 * CreateAigcCustomVoice返回参数结构体
 */
export interface CreateAigcCustomVoiceResponse {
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
 * 图片增强参数
 */
export interface ImageEnhanceConfig {
  /**
   * 超分配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperResolution?: SuperResolutionInfo
  /**
   * 高级超分配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdvancedSuperResolution?: AdvancedSuperResolutionConfig
  /**
   * 降噪配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: ImageDenoiseConfig
  /**
   * 综合增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageQualityEnhance?: ImageQualityEnhanceInfo
  /**
   * 色彩增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorEnhance?: ColorEnhanceInfo
  /**
   * 细节增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SharpEnhance?: SharpEnhanceInfo
  /**
   * 人脸增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FaceEnhance?: FaceEnhanceInfo
  /**
   * 低光照增强配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LowLightEnhance?: LowLightEnhanceInfo
}

/**
 * DescribeDrmKeyProviderInfo返回参数结构体
 */
export interface DescribeDrmKeyProviderInfoResponse {
  /**
   * <p>华曦达（SDMC）相关的 DRM 密钥提供商信息。</p><p>华曦达服务后续逐步下线，请使用VOD DRM加密服务。</p>
   */
  SDMCInfo?: SDMCDrmKeyProviderInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExtractTraceWatermark返回参数结构体
 */
export interface ExtractTraceWatermarkResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频拆条结果。
 */
export interface AiRecognitionTaskSegmentResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 视频拆条任务输入信息。
   */
  Input?: AiRecognitionTaskSegmentResultInput
  /**
   * 视频拆条任务输出信息。
   */
  Output?: AiRecognitionTaskSegmentResultOutput
  /**
   * 视频拆条任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 视频拆条任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 视频拆条任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DescribeTaskDetail请求参数结构体
 */
export interface DescribeTaskDetailRequest {
  /**
   * <p>视频处理任务的任务 ID。</p>
   */
  TaskId: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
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
 * 智能按帧标签结果类型
 */
export interface AiAnalysisTaskFrameTagResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 智能按帧标签任务输入。
   */
  Input?: AiAnalysisTaskFrameTagInput
  /**
   * 智能按帧标签任务输出。
   */
  Output?: AiAnalysisTaskFrameTagOutput
  /**
   * 智能按帧标签任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 智能按帧标签任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 智能按帧标签任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * 使用MPS进行处理后的智能媒体信息
 */
export interface MPSAiMediaInfo {
  /**
   * MPS处理后的智能媒体信息列表
   */
  AiMediaList?: Array<MPSAiMediaItem>
}

/**
 * 鉴别涉及令人反感的信息的结果信息
 */
export interface AiReviewPornTaskOutput {
  /**
   * 视频鉴别涉及令人反感的信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 鉴别涉及令人反感的信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 视频鉴别涉及令人反感的信息的结果标签，取值范围：
<li>porn：色情。</li>
<li>sexy：性感。</li>
<li>vulgar：低俗。</li>
<li>intimacy：亲密行为。</li>
   */
  Label?: string
  /**
   * 有涉及令人反感的信息的嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewSegmentItem>
  /**
   * 涉及令人反感的信息的嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 涉及令人反感的信息的嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 华曦达（SDMC）相关的 DRM 密钥提供商信息。
 */
export interface SDMCDrmKeyProviderInfo {
  /**
   * 华曦达分配的用户 ID。最大长度为128个字符。
   */
  Uid: string
  /**
   * 华曦达分配的用户密钥 ID。最大长度为128个字符。
   */
  SecretId: string
  /**
   * 华曦达分配的用户密钥内容。最大长度为128个字符。
   */
  SecretKey: string
  /**
   * 华曦达分配的 FairPlay 证书地址。该地址需使用 HTTPS 协议，最大长度为1024个字符。
   */
  FairPlayCertificateUrl: string
}

/**
 * PullUpload请求参数结构体
 */
export interface PullUploadRequest {
  /**
   * <p>要拉取的媒体 URL，暂不支持拉取 Dash 格式（可以支持 HLS）。<br>支持的扩展名详见<a href="https://cloud.tencent.com/document/product/266/9760#.E5.AA.92.E4.BD.93.E7.B1.BB.E5.9E.8B">媒体类型</a>。请确保媒体 URL 可以访问。</p>
   */
  MediaUrl: string
  /**
   * <p>媒体文件类型（扩展名），支持的类型详见<a href="https://cloud.tencent.com/document/product/266/9760#.E5.AA.92.E4.BD.93.E7.B1.BB.E5.9E.8B">媒体类型</a>。<br>如果 MediaType 不填或取值为空字符串，将根据 MediaUrl 自动获取文件类型。</p>
   */
  MediaType?: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>媒体名称。</p>
   */
  MediaName?: string
  /**
   * <p>要拉取的视频封面 URL。支持的文件格式：gif、jpeg（jpg）、png。</p>
   */
  CoverUrl?: string
  /**
   * <p>媒体后续任务操作，详见<a href="https://cloud.tencent.com/document/product/266/9759">上传指定任务流</a>。</p>
   */
  Procedure?: string
  /**
   * <p>媒体文件过期时间，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  ExpireTime?: string
  /**
   * <p>指定上传园区，仅适用于对上传地域有特殊需求的用户：</p><li>不填默认上传至您的[默认地域](https://cloud.tencent.com/document/product/266/14059?from=11329#.E5.AD.98.E5.82.A8.E5.9C.B0.E5.9F.9F.E6.AD.A5.E9.AA.A4)。</li><li>若指定上传园区，请先确认[上传存储设置](https://cloud.tencent.com/document/product/266/14059?from=11329#.E5.AD.98.E5.82.A8.E5.9C.B0.E5.9F.9F.E6.AD.A5.E9.AA.A4)已经开启相应的存储地域。</li>
   */
  StorageRegion?: string
  /**
   * <p>分类ID，用于对媒体进行分类管理，可通过<a href="https://cloud.tencent.com/document/product/266/31772">创建分类</a>接口，创建分类，获得分类 ID。</p>
   */
  ClassId?: number
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，当指定 Procedure 任务后，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，<a href="/document/product/266/7830">上传完成回调</a> 将返回该字段值，最长 250 个字符。</p>
   */
  SourceContext?: string
  /**
   * <p>媒体存储路径，以/开头。<br>只有<a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的子应用可以指定存储路径。</p>
   */
  MediaStoragePath?: string
  /**
   * <p>标签。</p>
   */
  Tags?: Array<string>
}

/**
 * ResetProcedureTemplate返回参数结构体
 */
export interface ResetProcedureTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSceneAigcVideoTask返回参数结构体
 */
export interface CreateSceneAigcVideoTaskResponse {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiRecognitionTaskAsrFullTextResultOutput
  /**
   * 语音全文识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 语音全文识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 语音全文识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * DeleteQualityInspectTemplate返回参数结构体
 */
export interface DeleteQualityInspectTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 播放统计信息。
 */
export interface PlayStatInfo {
  /**
   * 数据所在时间区间的开始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。如：当时间粒度为天，2018-12-01T00:00:00+08:00，表示2018年12月1日（含）到2018年12月2日（不含）区间。
<li>表示小时级别数据时，2019-08-22T00:00:00+08:00表示2019-08-22日0点到1点的统计数据。</li>
<li>表示天级别数据时，2019-08-22T00:00:00+08:00表示2019-08-22日的统计数据。</li>
   */
  Time?: string
  /**
   * 媒体文件ID。
   */
  FileId?: string
  /**
   * 播放次数。
   */
  PlayTimes?: number
  /**
   * 播放流量，单位：字节。
   */
  Traffic?: number
}

/**
 * 语音翻译结果。
 */
export interface AiRecognitionTaskAsrTranslateResultOutput {
  /**
   * 语音翻译片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<AiRecognitionTaskAsrTranslateSegmentItem>
  /**
   * 语音翻译片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 语音翻译片段列表文件 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
  /**
   * 生成的字幕列表。
   */
  SubtitleSet?: Array<AiRecognitionTaskAsrFullTextResultOutputSubtitleItem>
}

/**
 * 画面鉴别涉及令人不适宜的信息的任务控制参数
 */
export interface PoliticalImgReviewTemplateInfo {
  /**
   * <p>画面鉴别涉及令人不适宜的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人不适宜的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人不适宜的信息的任务。</li>
   */
  Switch: string
  /**
   * <p>画面鉴别涉及令人不适宜的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>violation_photo：违规图标；</li><li>politician：相关人物；</li><li>entertainment：娱乐人物；</li><li>sport：体育人物；</li><li>entrepreneur：商业人物；</li><li>scholar：教育学者；</li><li>celebrity：知名人物；</li><li>military：相关人物。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 97 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 95 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 视频形象重建任务输入
 */
export interface VideoFaceSwapInput {
  /**
   * <p>需编辑的输入视频 URL。</p>
   */
  Url?: string
  /**
   * <p>需编辑的人物。</p>
   */
  Persons?: Array<FaceSwapPerson>
  /**
   * <p>视频形象重建任务输出配置。</p>
   */
  OutputConfig?: VideoFaceSwapOutputConfig
}

/**
 * 字幕OCR提取框选区域配置
 */
export interface MPSSelectingSubtitleAreasConfig {
  /**
   * <p>自动选择自定义区域。 对选定区域，利用AI模型自动检测其中存在的选择目标并提取。</p>
   */
  AutoAreas?: Array<MPSEraseArea>
  /**
   * <p>示例视频或图片的宽，单位像素值</p>
   */
  SampleWidth?: number
  /**
   * <p>示例视频或图片的高，单位像素值</p>
   */
  SampleHeight?: number
}

/**
 * 鉴别涉及令人不适宜的信息的任务控制参数
 */
export interface PoliticalConfigureInfo {
  /**
   * 画面鉴别涉及令人不适宜的信息的控制参数。
   */
  ImgReviewInfo?: PoliticalImgReviewTemplateInfo
  /**
   * 语音鉴别涉及令人不适宜的信息的控制参数。
   */
  AsrReviewInfo?: PoliticalAsrReviewTemplateInfo
  /**
   * 文本鉴别涉及令人不适宜的信息的控制参数。
   */
  OcrReviewInfo?: PoliticalOcrReviewTemplateInfo
}

/**
 * 智能精彩片段任务控制参数
 */
export interface HighlightsConfigureInfo {
  /**
   * 智能精彩片段任务开关，可选值：
<li>ON：开启智能精彩片段任务；</li>
<li>OFF：关闭智能精彩片段任务。</li>
   */
  Switch: string
}

/**
 * CreateHeadTailTemplate返回参数结构体
 */
export interface CreateHeadTailTemplateResponse {
  /**
   * 片头片尾模板号。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   * 对视频截图做封面任务的查询结果，当任务类型为 CoverBySnapshot 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CoverBySnapshotTask?: MediaProcessTaskCoverBySnapshotResult
  /**
   * 对视频转自适应码流任务的查询结果，当任务类型为 AdaptiveDynamicStreaming 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveDynamicStreamingTask?: MediaProcessTaskAdaptiveDynamicStreamingResult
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
 * 媒体转推事件通知消息。
 */
export interface MediaCastEvent {
  /**
   * 媒体转推 ID。
   */
  CastId?: string
  /**
   * 转推状态，取值有：
<li>Working ：运行中；</li>
<li>Scheduled ：等待定时时间到达后启动；</li>
<li>Stopped ：已经停止转推；</li>
<li>Idle ：空闲。</li>
   */
  Status?: string
}

/**
 * DescribeAigcWhitelist请求参数结构体
 */
export interface DescribeAigcWhitelistRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>AIGC任务类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li></ul>
   */
  AigcType: string
}

/**
 * DescribeDefaultDistributionConfig返回参数结构体
 */
export interface DescribeDefaultDistributionConfigResponse {
  /**
   * <p>分发配置的域名(已废弃）。</p>
   * @deprecated
   */
  DomainName?: string
  /**
   * <p>分发配置的域名。</p>
   */
  Domain?: string
  /**
   * <p>分发配置的协议，为 HTTP 或 HTTPS。</p>
   */
  Scheme?: string
  /**
   * <p>播放密钥，由大小写字母（a - Z）或者数字（0 - 9）组成，长度在8 - 20个字符之间。</p>
   */
  PlayKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteProcedureTemplate请求参数结构体
 */
export interface DeleteProcedureTemplateRequest {
  /**
   * 任务流名字。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 视频处理任务中的水印参数类型
 */
export interface WatermarkInput {
  /**
   * 水印模板 ID。
   */
  Definition: number
  /**
   * 文字内容，长度不超过100个字符。仅当水印类型为文字水印时填写。
文字水印不支持截图打水印。
   */
  TextContent?: string
  /**
   * SVG 内容。长度不超过 2000000 个字符。仅当水印类型为 SVG 水印时填写。
SVG 水印不支持截图打水印。
   */
  SvgContent?: string
  /**
   * 水印的起始时间偏移，单位：秒。不填或填0，表示水印从画面出现时开始显现。
<li>不填或填0，表示水印从画面开始就出现；</li>
<li>当数值大于0时（假设为 n），表示水印从画面开始的第 n 秒出现；</li>
<li>当数值小于0时（假设为 -n），表示水印从离画面结束 n 秒前开始出现。</li>
   */
  StartTimeOffset?: number
  /**
   * 水印的结束时间偏移，单位：秒。
<li>不填或填0，表示水印持续到画面结束；</li>
<li>当数值大于0时（假设为 n），表示水印持续到第 n 秒时消失；</li>
<li>当数值小于0时（假设为 -n），表示水印持续到离画面结束 n 秒前消失。</li>
   */
  EndTimeOffset?: number
}

/**
 * SearchMediaBySemantics返回参数结构体
 */
export interface SearchMediaBySemanticsResponse {
  /**
   * <p>媒体列表。</p>
   */
  SearchResults?: Array<SemanticsSearchResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 样本管理，关键词输入信息。
 */
export interface AiSampleWordInfo {
  /**
   * <p>关键词，长度限制：20 个字符。</p>
   */
  Keyword: string
  /**
   * <p>关键词标签</p><li>数组长度限制：20 个标签；</li><li>单个标签长度限制：128 个字符。</li>
   */
  Tags?: Array<string>
}

/**
 * 转自适应码流信息
 */
export interface AdaptiveDynamicStreamingInfoItem {
  /**
   * <p>转自适应码流规格。</p>
   */
  Definition?: number
  /**
   * <p>打包格式，取值范围：</p><li>HLS；</li><li>DASH。</li>
   */
  Package?: string
  /**
   * <p>加密类型。</p>
   */
  DrmType?: string
  /**
   * <p>播放地址。</p>
   */
  Url?: string
  /**
   * <p>媒体文件大小，单位：字节。</p><li>当媒体文件为 HLS 时，大小是 m3u8 和 ts 文件大小的总和；</li><li>当媒体文件为 DASH 时，大小是 mpd 和分片文件大小的总和；</li><li><font color="red">注意</font>：在 2022-01-10T16:00:00Z 前处理生成的自适应码流文件此字段为0。</li>
   */
  Size?: number
  /**
   * <p>数字水印类型。可选值：</p><li>Trace 表示经过溯源水印处理；</li><li>CopyRight 表示经过版权水印处理；</li><li>None 表示没有经过数字水印处理。</li>
   */
  DigitalWatermarkType?: string
  /**
   * <p>子流信息列表。</p>
   */
  SubStreamSet?: Array<MediaSubStreamInfoItem>
  /**
   * <p>版权信息。</p>
   */
  CopyRightWatermarkText?: string
  /**
   * <p>数字水印模板id。</p>
   */
  BlindWatermarkDefinition?: number
  /**
   * <p>字幕信息列表。</p>
   */
  SubtitleSet?: Array<MediaSubtitleItem>
  /**
   * <p>默认字幕的唯一标识。</p>
   */
  DefaultSubtitleId?: string
  /**
   * <p>DRM加密方法。</p>
   */
  DrmEncryptType?: string
}

/**
 * CreateMPSTemplate请求参数结构体
 */
export interface CreateMPSTemplateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要创建的 MPS 模板的类型。取值：</p><li>AIAnalysis: 创建智能分析模板。</li><li>SmartSubtitle: 创建智能字幕模板。</li><li>SmartErase: 创建智能擦除模板。</li><li>EmbedSubtitle: 创建字幕压制模板。</li>
   */
  TemplateType: string
  /**
   * <p>MPS 创建模板参数。该参数用于透传至媒体处理服务（MPS），从云点播侧创建用户自定义的 MPS 任务模板。<br>目前仅支持通过此方式创建以下任务类型的模板：</p><ol><li>智能分析：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/40249">创建内容分析模板</a>”接口中的Name、Comment、ClassificationConfigure、TagConfigure、CoverConfigure、FrameTagConfigure几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能字幕：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/117004">创建智能字幕模板</a>”接口中的Name、Comment、TranslateSwitch、VideoSrcLanguage、SubtitleFormat、SubtitleType、AsrHotWordsConfigure、TranslateDstLanguage、ProcessType几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li><li>智能擦除：仅支持填写“<a href="https://cloud.tencent.com/document/api/862/123735">创建智能擦除模板</a>”接口中的Name、Comment、EraseType、EraseSubtitleConfig、EraseWatermarkConfig、ErasePrivacyConfig几个参数的内容。目前仅支持在模板中配置以上参数，其他参数无需填写，若包含其它参数，系统将自动忽略。</li></ol><p>目前模板中仅支持配置以上参数，其他参数无需填写。若包含其它参数，系统将自动忽略。以上透传参数以JSON形式表示。</p>
   */
  MPSCreateTemplateParams?: string
  /**
   * <p>智能分析模板参数，MPSCreateTemplateParams为空时有效。</p>
   */
  AIAnalysisTemplate?: MPSAIAnalysisTemplate
  /**
   * <p>智能字幕模板参数，MPSCreateTemplateParams为空时有效。</p>
   */
  SmartSubtitleTemplate?: MPSSmartSubtitleTemplate
  /**
   * <p>智能擦除模板参数，MPSCreateTemplateParams为空时有效。</p>
   */
  SmartEraseTemplate?: MPSSmartEraseTemplate
  /**
   * <p>字幕压制模板参数，MPSCreateTemplateParams为空时有效。</p>
   */
  EmbedSubtitleTemplate?: MPSEmbedSubtitleTemplate
}

/**
 * 直播即时剪辑流信息
 */
export interface LiveRealTimeClipStreamInfo {
  /**
   * 直播流类型，可选值：
<li>Original（原始流，<b>默认值</b>）。</li>
<li>Transcoding（转码流）。</li>
   */
  Type?: string
  /**
   * 直播转码模板ID。
<b>当Type值为"Transcoding"时，必须填写。</b>
   */
  TemplateId?: number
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
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DeleteClass返回参数结构体
 */
export interface DeleteClassResponse {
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
  /**
   * 媒体文件的 Md5 值。
<li><font color=red>注意</font>：如需要获取媒体文件的 Md5，调用 DescribeFileAttributes 接口，待任务执行完成后获取。</li>
   */
  Md5?: string
}

/**
 * 点播文件采样截图信息
 */
export interface MediaSampleSnapshotInfo {
  /**
   * 特定规格的采样截图信息集合，每个元素代表一套相同规格的采样截图。
   */
  SampleSnapshotSet: Array<MediaSampleSnapshotItem>
}

/**
 * InspectMediaQuality返回参数结构体
 */
export interface InspectMediaQualityResponse {
  /**
   * 音画质检测任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRebuildMediaTemplate请求参数结构体
 */
export interface DeleteRebuildMediaTemplateRequest {
  /**
   * 视频重生模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 创建自定义音色任务信息。
 */
export interface CreateAigcCustomVoiceTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>FINISH： 已完成</li></ul>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。空字符串表示成功，其它值表示失败。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>创建 AIGC 自定义音色输入信息。</p>
   */
  Input?: CreateAigcCustomVoiceInput
  /**
   * <p>创建 AIGC 自定义音色输出信息。</p>
   */
  Output?: CreateAigcCustomVoiceOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * CreateDomainVerifyRecord请求参数结构体
 */
export interface CreateDomainVerifyRecordRequest {
  /**
   * 需要接入点播的加速域名。
   */
  Domain: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2024年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 点播文件信息
 */
export interface MediaInfo {
  /**
   * <p>基础信息。包括视频名称、分类、播放地址、封面图片等。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BasicInfo?: MediaBasicInfo
  /**
   * <p>元信息。包括大小、时长、视频流信息、音频流信息等。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MetaData?: MediaMetaData
  /**
   * <p>转码结果信息。包括该视频转码生成的各种码率的视频的地址、规格、码率、分辨率等。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeInfo?: MediaTranscodeInfo
  /**
   * <p>转动图结果信息。对视频转动图（如 gif）后，动图相关信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AnimatedGraphicsInfo?: MediaAnimatedGraphicsInfo
  /**
   * <p>采样截图信息。对视频采样截图后，相关截图信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SampleSnapshotInfo?: MediaSampleSnapshotInfo
  /**
   * <p>雪碧图信息。对视频截取雪碧图之后，雪碧的相关信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageSpriteInfo?: MediaImageSpriteInfo
  /**
   * <p>指定时间点截图信息。对视频依照指定时间点截图后，各个截图的信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetInfo?: MediaSnapshotByTimeOffsetInfo
  /**
   * <p>视频打点信息。对视频设置的各个打点信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KeyFrameDescInfo?: MediaKeyFrameDescInfo
  /**
   * <p>转自适应码流信息。包括规格、加密类型、打包格式等相关信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveDynamicStreamingInfo?: MediaAdaptiveDynamicStreamingInfo
  /**
   * <p>小程序审核信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MiniProgramReviewInfo?: MediaMiniProgramReviewInfo
  /**
   * <p>字幕信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubtitleInfo?: MediaSubtitleInfo
  /**
   * <p>媒体文件唯一标识 ID。</p>
   */
  FileId?: string
  /**
   * <p>审核信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewInfo?: FileReviewInfo
  /**
   * <p>MPS智能媒资信息</p>
   */
  MPSAiMediaInfo?: MPSAiMediaInfo
  /**
   * <p>图片理解信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageUnderstandingInfo?: ImageUnderstandingInfo
  /**
   * <p>智能知识库信息。</p>
   */
  KnowledgeBasesInfo?: KnowledgeBasesInfo
  /**
   * <p>人脸识别信息。</p>
   */
  FaceRecognitionInfo?: FaceRecognitionInfo
}

/**
 * AIGC 生图任务的输入。
 */
export interface AigcImageTaskInput {
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>模型版本。</p>
   */
  ModelVersion?: string
  /**
   * <p>AIGC生图任务输入文件信息。</p>
   */
  FileInfos?: Array<AigcImageTaskInputFileInfo>
  /**
   * <p>生成图片的提示词。当 FileInfos 为空时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>要阻止模型生成图片的提示词。</p>
   */
  NegativePrompt?: string
  /**
   * <p>是否自动优化提示词。开启时将自动优化传入的Prompt，以提升生成质量。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  EnhancePrompt?: string
  /**
   * <p>生成模式。取值有： <li>Standard：标准模式；</li> <li>Professional：高品质模式；</li></p>
   */
  GenerationMode?: string
  /**
   * <p>AIGC 生图输出结果文件输出。</p>
   */
  OutputConfig?: AigcImageOutputConfig
  /**
   * <p>模型随机种子。</p>
   */
  Seed?: number
  /**
   * <p>场景类型。取值如下：<li>当 ModelName 为 Hunyuan 时：   3d_panorama 表示全景图；</li><li>其他 ModelName 暂不支持。</li></p>
   */
  SceneType?: string
  /**
   * <p>透传参数。</p>
   */
  ExtInfo?: string
}

/**
 * 视频流配置参数
 */
export interface VideoTemplateInfoForUpdate {
  /**
   * <p>视频流的编码格式，可选值：</p><li>libx264：H.264 编码；</li><li>libx265：H.265 编码；</li><li>av1：AOMedia Video 1 编码；</li><li>H.266：H.266 编码。</li><font color="red">注意：</font><li> av1，H.266 编码容器目前只支持 mp4 ；</li><li> H.266 目前只支持恒定 CRF 码率控制方式。 </li>
   */
  Codec?: string
  /**
   * <p>视频帧率，取值范围：[0, 100]，单位：Hz。<br>当取值为 0，表示帧率和原始视频保持一致。</p>
   */
  Fps?: number
  /**
   * <p>视频流的码率，取值范围：0 和 [128, 100000]，单位：kbps。<br>当取值为 0，表示由云点播自动设置码率。</p>
   */
  Bitrate?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
   */
  ResolutionAdaptive?: string
  /**
   * <p>视频流宽度（或长边）的最大值，取值范围：0 和 [128, 8192]，单位：px。</p><li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
   */
  Width?: number
  /**
   * <p>视频流高度（或短边）的最大值，取值范围：0 和 [128, 8192]，单位：px。</p>
   */
  Height?: number
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊填充。</li>
   */
  FillType?: string
  /**
   * <p>视频恒定码率控制因子，取值范围为[1, 51]，填 0 表示禁用该参数。</p><p><font color="red">注意：</font></p><li>如果指定该参数，将使用 CRF 的码率控制方式做转码（视频码率将不再生效）；</li><li>当指定视频流编码格式为 H.266 时，该字段必填，推荐值为 28；</li><li>如果没有特殊需求，不建议指定该参数。</li>
   */
  Vcrf?: number
  /**
   * <p>关键帧 I 帧之间的间隔，取值范围：0 和 [1, 100000]，单位：帧数。<br>当填 0 或不填时，系统将自动设置 gop 长度。</p>
   */
  Gop?: number
  /**
   * <p>当原始视频为 HDR（High Dynamic Range）时，转码输出是否依然保持 HDR。取值范围：</p><li>ON: 如果原始文件是 HDR，则转码输出保持 HDR；否则转码输出为 SDR （Standard Dynamic Range）。</li><li>OFF: 无论原始文件是 HDR 还是 SDR，转码输出均为 SDR。</li>
   */
  PreserveHDRSwitch?: string
  /**
   * <p>编码标签，仅当视频流的编码格式为 H.265 编码时有效，可选值：</p><li>hvc1 表示 hvc1 标签；</li><li>hev1 表示 hev1 标签。 </li>默认值：hvc1。
   */
  CodecTag?: string
  /**
   * <p>Gop数值单位。</p><p>枚举值：</p><ul><li>frame： 表示帧数。</li><li>second： 表示秒数。</li></ul><p>默认值：frame</p>
   */
  GopUnit?: string
  /**
   * <p>码率控制模式。</p><p>枚举值：</p><ul><li>VBR： Variable Bit Rate，动态比特率，根据视频画面的复杂度动态调整输出的码率，使得画面质量更高，适用于存储场景和对画面质量要求较高的应用。</li><li>ABR： Average Bit Rate，平均比特率，尽量保持输出视频的平均码率稳定，但允许短期内的码率波动，适用于需要在保持一定画质的情况下尽量减少整体码率的场景。</li><li>CBR： Constant Bit Rate，恒定比特率，指视频编码时输出的码率保持恒定不变，不考虑画面复杂度的变化，适用于对网络带宽要求较为严格的场景，如直播等。</li><li>VCRF： Constant Rate Factor，恒定质量因子，通过设定一个质量因子来控制视频质量，实现视频的恒定质量编码，码率会根据内容的复杂度自动调整，适用于希望保持一定画质的场景。</li></ul><p>默认值：VBR</p>
   */
  Mode?: string
  /**
   * <p>最大连续B帧数，默认为自动， -1 表示修改为自动值。</p><p>取值范围：[-1, 16]</p>
   */
  Bframes?: number
  /**
   * <p>分片平均时长。0或不填表示自动，将根据视频的 GOP 等特征自动选择合适的分片时长。</p><p>取值范围：[0, 10]</p><p>单位：秒</p><p>只支持转码模板，暂不支持自适应码流模板。</p>
   */
  HlsTime?: number
  /**
   * <p>视频编码标准中对允许使用哪些编码工具或特性的一组预定义组合，适用于不同场景。</p><p>枚举值：</p><ul><li>baseline： 只支持I/P帧，并只支持无交错的场景，适用于视频通话、手机视频等场景。</li><li>main： 主流 Profile，提供I帧、P帧、B帧，并支持无交错模式和交错模式。主要用在主流的音视频消费产品如视频播放器、流媒体传输设备上。</li><li>high： 最高编码等级，在Main Profile上添加了8X8的预测，并支持自定义量化。广泛应用在蓝光存储、高清电视等场景。</li><li>default： 随原视频自动填充。  </li></ul><p>默认值：default</p><p>仅 Codec 为 libx264 时该配置项有效。</p>
   */
  VideoProfile?: string
}

/**
 * CreateContentReviewTemplate请求参数结构体
 */
export interface CreateContentReviewTemplateRequest {
  /**
   * 音视频审核结果是否进入音视频审核墙（对识别结果进行人工复核）的开关。
<li>ON：是；</li>
<li>OFF：否。</li>
   */
  ReviewWallSwitch: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
  PornConfigure?: PornConfigureInfo
  /**
   * 令人不安全的信息的控制参数。
   */
  TerrorismConfigure?: TerrorismConfigureInfo
  /**
   * 令人不适宜的控制参数。
   */
  PoliticalConfigure?: PoliticalConfigureInfo
  /**
   * 违禁控制参数。违禁内容包括：
<li>谩骂；</li>
<li>涉毒违法。</li>
   */
  ProhibitedConfigure?: ProhibitedConfigureInfo
  /**
   * 用户自定义内容审核控制参数。
   */
  UserDefineConfigure?: UserDefineConfigureInfo
  /**
   * 截帧间隔，单位为秒。当不填时，默认截帧间隔为 1 秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
}

/**
 * DescribeContentReviewTemplates请求参数结构体
 */
export interface DescribeContentReviewTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 内容审核模板唯一标识过滤条件，数组长度限制：100。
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
}

/**
 * CreateComplexAdaptiveDynamicStreamingTask返回参数结构体
 */
export interface CreateComplexAdaptiveDynamicStreamingTaskResponse {
  /**
   * 任务 ID。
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
   * <p>溯源水印。</p>
   */
  TraceWatermark?: TraceWatermarkInput
  /**
   * <p>版权水印。</p>
   */
  CopyRightWatermark?: CopyRightWatermarkInput
  /**
   * <p>数字水印。</p>
   */
  BlindWatermark?: BlindWatermarkInput
  /**
   * <p>外挂字幕列表，元素为字幕 ID，支持多个字幕，最大可支持16个。</p>
   */
  SubtitleSet?: Array<string>
  /**
   * <p>字幕压制信息列表。最大可支持 2 个。</p>
   */
  SubtitleInfoSet?: Array<SubtitleInfoInput>
  /**
   * <p>第三方DRM加密信息。暂不支持任务流的方式使用第三方DRM信息发起任务。</p>
   */
  DrmInfo?: ThirdPartyDrmInfo
  /**
   * <p>输出文件的保存路径。可以使用以下变量名：</p><ul><li><code>{inputName}</code>: 源对象文件名，不含扩展名</li><li><code>{inputFormat}</code>: 源对象文件扩展名，不含 <code>.</code></li><li><code>{format}</code>: 产物扩展名，不含 <code>.</code></li><li><code>{definition}</code>:此子任务使用的处理模板 ID</li><li><code>{inputFileId}</code>: 源媒资的 FileId</li></ul><p>需要设置OutputAsIndependentMedia=ON<br>需要与 <a href="https://cloud.tencent.com/document/product/266/126825">FileID + Path 模式</a>的应用配合使用</p>
   */
  OutputObjectPath?: string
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
 * CreateSceneAigcImageTask请求参数结构体
 */
export interface CreateSceneAigcImageTaskRequest {
  /**
   * **点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。**
   */
  SubAppId: number
  /**
   * 场景化生图参数配置。
   */
  SceneInfo: AigcImageSceneInfo
  /**
   * 输入图片列表，支持的图片格式：jpg、jpeg、png、webp。不同的场景需要不同的输入数据：

- AI换衣场景：只能输入 1 张**模特**图片。
- AI生商品图场景：需输入 1～10 张**同一产品**的不同角度的图片
   */
  FileInfos?: Array<SceneAigcImageTaskInputFileInfo>
  /**
   * 场景化生图任务的输出媒体文件配置。
   */
  OutputConfig?: SceneAigcImageOutputConfig
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * InspectMediaQuality请求参数结构体
 */
export interface InspectMediaQualityRequest {
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 [视频上传完成事件通知](/document/product/266/7830) 或 [云点播控制台](https://console.cloud.tencent.com/vod/media) 获取该字段。
   */
  FileId: string
  /**
   * 音画质检测模板 ID。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 来源上下文，用于透传用户请求信息，音画质检测完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * MPS智能擦除模板输入
 */
export interface MPSSmartEraseTemplate {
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
  EraseSubtitleConfig?: MPSSmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置，EraseType取watermark时必填且仅此时生效。</p>
   */
  EraseWatermarkConfig?: MPSSmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置，EraseType取privacy时必填且仅此时生效。</p>
   */
  ErasePrivacyConfig?: MPSSmartErasePrivacyConfig
  /**
   * <p>示例视频或图片的宽，单位像素值</p>
   */
  SampleWidth?: number
  /**
   * <p>示例视频或图片的高，单位像素值</p>
   */
  SampleHeight?: number
}

/**
 * 转场操作
 */
export interface TransitionOperation {
  /**
   * 转场类型，取值有：
<ul>
<li>图像的转场操作，用于两个视频片段图像间的转场处理：
<ul>
<li>ImageFadeInFadeOut：图像淡入淡出。 </li>
<li>BowTieHorizontal：水平蝴蝶结。 </li>
<li>BowTieVertical：垂直蝴蝶结。 </li>
<li>ButterflyWaveScrawler：晃动。 </li>
<li>Cannabisleaf：枫叶。 </li>
<li>Circle：弧形收放。 </li>
<li>CircleCrop：圆环聚拢。 </li>
<li>Circleopen：椭圆聚拢。 </li>
<li>Crosswarp：横向翘曲。 </li>
<li>Cube：立方体。 </li>
<li>DoomScreenTransition：幕布。 </li>
<li>Doorway：门廊。 </li>
<li>Dreamy：波浪。 </li>
<li>DreamyZoom：水平聚拢。 </li>
<li>FilmBurn：火烧云。 </li>
<li>GlitchMemories：抖动。 </li>
<li>Heart：心形。 </li>
<li>InvertedPageCurl：翻页。 </li>
<li>Luma：腐蚀。 </li>
<li>Mosaic：九宫格。 </li>
<li>Pinwheel：风车。 </li>
<li>PolarFunction：椭圆扩散。 </li>
<li>PolkaDotsCurtain：弧形扩散。 </li>
<li>Radial：雷达扫描 </li>
<li>RotateScaleFade：上下收放。 </li>
<li>Squeeze：上下聚拢。 </li>
<li>Swap：放大切换。 </li>
<li>Swirl：螺旋。 </li>
<li>UndulatingBurnOutSwirl：水流蔓延。 </li>
<li>Windowblinds：百叶窗。 </li>
<li>WipeDown：向下收起。 </li>
<li>WipeLeft：向左收起。 </li>
<li>WipeRight：向右收起。 </li>
<li>WipeUp：向上收起。 </li>
<li>ZoomInCircles：水波纹。 </li>
</ul>
</li>
<li>音频的转场操作，用于两个音频片段间的转场处理：
<ul>
<li>AudioFadeInFadeOut：声音淡入淡出。 </li>
</ul>
</li>
</ul>
   */
  Type: string
}

/**
 * DNA查重任务输出。
 */
export interface DNATaskOutput {
  /**
   * <p>命中的参考媒资 FileId。</p>
   */
  RefFileId?: string
  /**
   * <p>查询媒资命中片段起始时间。</p><p>单位：秒</p>
   */
  QueryStartSec?: number
  /**
   * <p>查询媒资命中片段结束时间。</p><p>单位：秒</p>
   */
  QueryEndSec?: number
  /**
   * <p>参考媒资对应片段起始时间。</p><p>单位：秒</p>
   */
  RefStartSec?: number
  /**
   * <p>参考媒资对应片段结束时间。</p><p>单位：秒</p>
   */
  RefEndSec?: number
  /**
   * <p>匹配置信度。</p><p>取值范围：[0, 1]</p>
   */
  Confidence?: number
  /**
   * <p>变速比（1.0 表示原速，非 1 表示加速或者减速）。</p>
   */
  SpeedRatio?: number
}

/**
 * 视频片头片尾识别的输入。
 */
export interface AiRecognitionTaskHeadTailResultInput {
  /**
   * 视频片头片尾识别模板 ID。
   */
  Definition?: number
}

/**
 * 即时转码水印模板配置。
 */
export interface WatermarkConfigureInfo {
  /**
   * 是否启用水印。可取值：
<li>ON：表示启用水印；</li>
<li>OFF：表示关闭水印。</li>
   */
  Switch: string
  /**
   * 水印图片 Base64 编码后的字符串。支持 jpeg、png 图片格式。
   */
  ImageContent?: string
  /**
   * 水印的宽度。
<li>字符串以 % 结尾，表示水印 Width 为视频宽度的百分比大小，如 10% 表示 Width 为视频宽度的 10%；</li>
   */
  Width?: string
  /**
   * 水印的高度。
<li>字符串以 % 结尾，表示水印 Height 为视频高度的百分比大小，如 10% 表示 Height 为视频高度的 10%；</li>
   */
  Height?: string
  /**
   * 水印原点距离视频图像坐标原点的水平位置。字符串以 % 结尾，表示水印 XPos 为视频宽度指定百分比，如 10% 表示 XPos 为视频宽度的 10%；
   */
  XPos?: string
  /**
   * 水印原点距离视频图像坐标原点的垂直位置。当字符串以 % 结尾，表示水印 YPos 为视频高度指定百分比，如 10% 表示 YPos 为视频高度的 10%。
   */
  YPos?: string
}

/**
 * 智能按帧标签任务输入类型
 */
export interface AiAnalysisTaskFrameTagInput {
  /**
   * 视频智能按帧标签模板 ID。
   */
  Definition?: number
}

/**
 * 按帧标签片段列表
 */
export interface MediaAiAnalysisFrameTagSegmentItem {
  /**
   * <p>按帧标签起始的偏移时间。</p><p>单位：秒</p>
   */
  StartTimeOffset?: number
  /**
   * <p>按帧标签结束的偏移时间。</p><p>单位：秒</p>
   */
  EndTimeOffset?: number
  /**
   * <p>时间片段内的标签列表。</p>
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
 * CreateQualityInspectTemplate返回参数结构体
 */
export interface CreateQualityInspectTemplateResponse {
  /**
   * <p>音画质检测模板 ID。</p>
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音画质重生任务输出
 */
export interface RebuildMediaTaskOutput {
  /**
   * 文件类型，例如 mp4、flv 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * 音画质重生结果文件输出。
 */
export interface EnhanceMediaQualityOutputConfig {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * ModifyMediaStorageClass返回参数结构体
 */
export interface ModifyMediaStorageClassResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕信息。
 */
export interface AiRecognitionTaskAsrFullTextResultOutputSubtitleItem {
  /**
   * 媒资字幕 ID，用于媒资字幕管理，仅当 Format 为 vtt 时有效。
<font color=red>注意：</font>2024-11-01T10:00:00Z 之前的任务返回此字段无效。
   */
  Id?: string
  /**
   * 媒资字幕名字，用于播放器展示，仅当 Format 为 vtt 时有效。
<font color=red>注意：</font>2024-11-01T10:00:00Z 之前的任务返回此字段无效。
   */
  Name?: string
  /**
   * 字幕语言。
   */
  Language?: string
  /**
   * 字幕文件格式，取值范围：
<li>vtt：WebVTT 字幕文件；</li>
<li>srt：SRT 字幕文件。</li>
   */
  Format?: string
  /**
   * 字幕文件 Url。
   */
  Url?: string
}

/**
 * DescribeStorageData请求参数结构体
 */
export interface DescribeStorageDataRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * DescribeTaskDetail返回参数结构体
 */
export interface DescribeTaskDetailResponse {
  /**
   * <p>任务类型，取值：<li>Procedure：视频处理任务；</li><li>EditMedia：视频编辑任务；</li><li>SplitMedia：视频拆条任务；</li><li>ComposeMedia：制作媒体文件任务；</li><li>WechatPublish：微信发布任务；</li><li>WechatMiniProgramPublish：微信小程序视频发布任务；</li><li>PullUpload：拉取上传媒体文件任务；</li><li>FastClipMedia：快速剪辑任务；</li><li>RemoveWatermarkTask：智能去除水印任务；</li><li>DescribeFileAttributesTask：获取文件属性任务；</li><li>RebuildMedia：音画质重生任务（不推荐使用）；</li><li>ReviewAudioVideo：音视频审核任务；</li><li>ExtractTraceWatermark：提取溯源水印任务；</li><li>ExtractCopyRightWatermark：提取版权水印任务；</li><li>QualityInspect：音画质检测任务；</li><li>QualityEnhance：音画质重生任务；</li><li>ComplexAdaptiveDynamicStreaming：复杂自适应码流任务；</li><li>ProcessMediaByMPS：MPS 视频处理任务；</li><li>AigcImageTask：AIGC 生图任务；</li><li>SceneAigcImageTask：场景化 AIGC 生图任务；</li><li>AigcVideoTask：AIGC 生视频任务；</li><li>AigcAudioTask：AIGC 生音频任务；</li><li>ImportMediaKnowledge：导入媒体知识任务。</li><li>SceneAigcVideoTask：场景化 AIGC 生视频任务；</li><li> ExtractBlindWatermark：提取数字水印任务。</li><li> ExtractBlindWatermark：提取数字水印任务。</li><li> CreateAigcAdvancedCustomElement：创建自定义主体任务</li><li>CreateAigcCustomVoice：创建自定义音色任务</li><li>CreateAigcSubject：创建主体任务</li><li>AigcVideoRedrawTask：AIGC 视频转绘任务</li><li>CreateAigcAudioClone：AIGC 声音复刻任务</li><li>DescribeAigcFaceInfoAsync：异步获取 AIGC 人脸信息任务</li><li>WandAsrTask：WAND 语音识别</li><li>AigcHunyuan3DTask：AIGC 混元 3D 任务</li><li>DesignVoiceAsync：音色设计</li><li>CloneVoiceAsync：音色克隆</li><li>TextToSpeechAsync：语音生成</li><li>VideoDubbingAsync：视频翻译配音</li><li>VideoDepthEstimation: 视频深度估计任务</li><li>VideoCharacterSwap: 视频人物重建任务</li><li>VideoFaceSwap: 视频形象重建任务</li></p>
   */
  TaskType?: string
  /**
   * <p>任务状态，取值：</p><li>WAITING：等待中；</li><li>PROCESSING：处理中；</li><li>FINISH：已完成；</li><li>ABORTED：已终止。</li>
   */
  Status?: string
  /**
   * <p>任务的创建时间，采用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>任务开始执行的时间，采用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  BeginProcessTime?: string
  /**
   * <p>任务执行完毕的时间，采用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  FinishTime?: string
  /**
   * <p>视频处理任务信息，仅当 TaskType 为 Procedure，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcedureTask?: ProcedureTask
  /**
   * <p>视频编辑任务信息，仅当 TaskType 为 EditMedia，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EditMediaTask?: EditMediaTask
  /**
   * <p>微信发布任务信息，仅当 TaskType 为 WechatPublish，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatPublishTask?: WechatPublishTask
  /**
   * <p>制作媒体文件任务信息，仅当 TaskType 为 ComposeMedia，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComposeMediaTask?: ComposeMediaTask
  /**
   * <p>视频拆条任务信息，仅当 TaskType 为 SplitMedia，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SplitMediaTask?: SplitMediaTask
  /**
   * <p>微信小程序发布任务信息，仅当 TaskType 为 WechatMiniProgramPublish，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  WechatMiniProgramPublishTask?: WechatMiniProgramPublishTask
  /**
   * <p>拉取上传媒体文件任务信息，仅当 TaskType 为 PullUpload，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PullUploadTask?: PullUploadTask
  /**
   * <p>视频转码任务信息，仅当 TaskType 为 Transcode，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranscodeTask?: TranscodeTask2017
  /**
   * <p>视频拼接任务信息，仅当 TaskType 为 Concat，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConcatTask?: ConcatTask2017
  /**
   * <p>视频剪辑任务信息，仅当 TaskType 为 Clip，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClipTask?: ClipTask2017
  /**
   * <p>截取雪碧图任务信息，仅当 TaskType 为 ImageSprite，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateImageSpriteTask?: CreateImageSpriteTask2017
  /**
   * <p>视频指定时间点截图任务信息，仅当 TaskType 为 SnapshotByTimeOffset，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SnapshotByTimeOffsetTask?: SnapshotByTimeOffsetTask2017
  /**
   * <p>智能去除水印任务信息，仅当 TaskType 为 RemoveWatermark，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveWatermarkTask?: RemoveWatermarkTask
  /**
   * <p>音画质重生任务信息，仅当 TaskType 为 RebuildMedia，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RebuildMediaTask?: RebuildMediaTask
  /**
   * <p>提取溯源水印任务信息，仅当 TaskType 为 ExtractTraceWatermark，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractTraceWatermarkTask?: ExtractTraceWatermarkTask
  /**
   * <p>提取版权水印任务信息，仅当 TaskType 为 ExtractCopyRightWatermark，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtractCopyRightWatermarkTask?: ExtractCopyRightWatermarkTask
  /**
   * <p>音视频审核任务信息，仅当 TaskType 为 ReviewAudioVideo，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReviewAudioVideoTask?: ReviewAudioVideoTask
  /**
   * <p>该字段已无效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReduceMediaBitrateTask?: ReduceMediaBitrateTask
  /**
   * <p>获取文件属性任务信息，仅当 TaskType 为 DescribeFileAttributes，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DescribeFileAttributesTask?: DescribeFileAttributesTask
  /**
   * <p>音画质检测任务信息，仅当 TaskType 为 QualityInspect 时该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityInspectTask?: QualityInspectTask
  /**
   * <p>音画质重生任务信息，仅当 TaskType 为 QualityEnhance，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QualityEnhanceTask?: QualityEnhanceTask
  /**
   * <p>复杂自适应码流任务信息，仅当 TaskType 为 ComplexAdaptiveDynamicStreaming，该字段有值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComplexAdaptiveDynamicStreamingTask?: ComplexAdaptiveDynamicStreamingTask
  /**
   * <p>MPS 视频处理任务信息，仅当 TaskType 为 ProcessMediaByMPS，该字段有值。</p>
   */
  ProcessMediaByMPSTask?: ProcessMediaByMPS
  /**
   * <p>AIGC 生图任务信息，仅当 TaskType 为 AigcImageTask，该字段有值。</p>
   */
  AigcImageTask?: AigcImageTask
  /**
   * <p>AIGC 生视频任务信息，仅当 TaskType 为 AigcVideoTask，该字段有值。</p>
   */
  AigcVideoTask?: AigcVideoTask
  /**
   * <p>媒体导入知识库任务信息，仅当 TaskType 为 ImportMediaKnowledge，该字段有值。</p>
   */
  ImportMediaKnowledge?: ImportMediaKnowledgeTask
  /**
   * <p>场景化 AIGC 生图任务信息，仅当 TaskType 为 SceneAigcImageTask，该字段有值。</p>
   */
  SceneAigcImageTask?: SceneAigcImageTask
  /**
   * <p>场景化 AIGC 生视频任务信息，仅当 TaskType 为 SceneAigcVideoTask，该字段有值。</p>
   */
  SceneAigcVideoTask?: SceneAigcVideoTask
  /**
   * <p>图像异步处理任务信息，仅当 TaskType 为 ProcessImageAsync，该字段有值。</p>
   */
  ProcessImageAsyncTask?: ProcessImageAsync
  /**
   * <p>提取数字水印任务信息，仅当 TaskType 为 ExtractBlindWatermark，该字段有值。</p>
   */
  ExtractBlindWatermarkTask?: ExtractBlindWatermarkTask
  /**
   * <p>创建自定义主体信息，仅当 TaskType 为 CreateAigcAdvancedCustomElement，该字段有值。</p>
   */
  CreateAigcAdvancedCustomElementTask?: CreateAigcAdvancedCustomElementTask
  /**
   * <p>创建自定义音色信息，仅当 TaskType 为 CreateAigcCustomVoice，该字段有值。</p>
   */
  CreateAigcCustomVoiceTask?: CreateAigcCustomVoiceTask
  /**
   * <p>创建主体信息，仅当 TaskType 为 CreateAigcSubject，该字段有值。</p>
   */
  CreateAigcSubjectTask?: CreateAigcSubjectTask
  /**
   * <p>AIGC 视频转绘信息，仅当 TaskType 为 AigcVideoRedrawTask，该字段有值。</p>
   */
  AigcVideoRedrawTask?: AigcVideoRedrawTask
  /**
   * <p>AIGC音效信息，仅当 TaskType 为 AigcAudioTask，该字段有值。</p>
   */
  AigcAudioTask?: AigcAudioTask
  /**
   * <p>AIGC 声音复刻信息，仅当 TaskType 为 CreateAigcAudioClone，该字段有值。</p>
   */
  CreateAigcAudioCloneTask?: CreateAigcAudioCloneTask
  /**
   * <p>异步获取 AIGC 人脸信息，仅当 TaskType 为 DescribeAigcFaceInfoAsync，该字段有值。</p>
   */
  DescribeAigcFaceInfoAsyncTask?: DescribeAigcFaceInfoAsyncTask
  /**
   * <p>混元 3D 任务，仅当 TaskType 为 AigcHunyuan3DTask，该字段有值。</p>
   */
  AigcHunyuan3DTask?: AigcHunyuan3DTask
  /**
   * <p>音色设计，仅当 TaskType 为 DesignVoiceAsync，该字段有值。</p>
   */
  DesignVoiceAsyncTask?: DesignVoiceAsyncTask
  /**
   * <p>音色克隆，仅当 TaskType 为 CloneVoiceAsync，该字段有值。</p>
   */
  CloneVoiceAsyncTask?: CloneVoiceAsyncTask
  /**
   * <p>语音合成，仅当 TaskType 为 TextToSpeechAsync，该字段有值。</p>
   */
  TextToSpeechAsyncTask?: TextToSpeechAsyncTask
  /**
   * <p>视频翻译配音，仅当 TaskType 为VideoDubbingAsync，该字段有值。</p>
   */
  VideoDubbingAsyncTask?: VideoDubbingAsyncTask
  /**
   * <p>视频深度估算任务，仅当 TaskType 为VideoDepthEstimation，该字段有值。</p>
   */
  VideoDepthEstimationTask?: VideoDepthEstimationTask
  /**
   * <p>DNA查重任务，仅当TaskType为CreateDnaTask，该字段有值。</p>
   */
  DNATask?: DNATask
  /**
   * <p>异步按语义搜索媒体任务，仅当TaskType为SearchMediaBySemanticsAsync，该字段有值。</p>
   */
  SearchMediaBySemanticsAsync?: SearchMediaBySemanticsAsync
  /**
   * <p>爆款复刻信息，仅当 TaskType 为 CloneViral 时，该字段有值。</p>
   */
  CloneViralTask?: CloneViralTask
  /**
   * <p>视频形象重建任务信息，仅当 TaskType 为 VideoFaceSwap 时，该字段有值。</p>
   */
  VideoFaceSwapTask?: VideoFaceSwap
  /**
   * <p>视频人物重建任务信息，仅当 TaskType 为 VideoCharacterSwap 时，该字段有值。</p>
   */
  VideoCharacterSwapTask?: VideoCharacterSwap
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频打点信息
 */
export interface MediaKeyFrameDescInfo {
  /**
   * 视频打点信息数组。
   */
  KeyFrameDescSet: Array<MediaKeyFrameDescItem>
}

/**
 * DeleteImageSpriteTemplate请求参数结构体
 */
export interface DeleteImageSpriteTemplateRequest {
  /**
   * 雪碧图模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * ModifyDefaultDistributionConfig返回参数结构体
 */
export interface ModifyDefaultDistributionConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateClass请求参数结构体
 */
export interface CreateClassRequest {
  /**
   * 父类 ID，一级分类填写 -1。
   */
  ParentId: number
  /**
   * 分类名称，长度限制：1-64 个字符。
   */
  ClassName: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * 用户自定义人物音视频审核任务控制参数。
 */
export interface UserDefineFaceReviewTemplateInfoForUpdate {
  /**
   * 用户自定义人物音视频审核任务开关，可选值：
<li>ON：开启自定义人物音视频审核任务；</li>
<li>OFF：关闭自定义人物音视频审核任务。</li>
   */
  Switch?: string
  /**
   * 用户自定义人物过滤标签，音视频审核结果包含选择的标签则返回结果，如果过滤标签为空，则音视频审核结果全部返回。如果要使用标签过滤功能，添加自定义人物库的时，需要添加对应人物标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当音视频审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当音视频审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 图片异步处理任务的输出文件信息。
 */
export interface ProcessImageAsyncOutputFileInfo {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。当 StorageMode 为 Permanent 时有效。

   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
  /**
   * 文件类型，例如 mp4、flv 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 媒体文件 ID。当 StorageMode 为 Permanent 时有效。
   */
  FileId?: string
  /**
   * 输出视频的元信息。当 StorageMode 为 Permanent 时有效。
   */
  MetaData?: MediaMetaData
}

/**
 * ModifyRoundPlay返回参数结构体
 */
export interface ModifyRoundPlayResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateProcedureTemplate返回参数结构体
 */
export interface CreateProcedureTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 爆款复刻模特形象。
 */
export interface CloneViralPersona {
  /**
   * <p>模特性别</p><p>枚举值：</p><ul><li>male： 男性。</li><li>female： 女性。</li><li>any： 任何性别。</li></ul>
   */
  Gender?: string
  /**
   * <p>年龄段。</p><p>枚举值：</p><ul><li>teenager： 少年。</li><li>youth： 青年。</li><li>middle_aged： 中年。</li><li>senior： 老年。</li></ul>
   */
  Age?: string
  /**
   * <p>外观特征。</p><p>枚举值：</p><ul><li>caucasian： 高加索。</li><li>asian： 亚裔。</li><li>latino： 拉丁。</li><li>african： 非裔。</li><li>middle_eastern： 中东。</li></ul>
   */
  Ethnicity?: string
  /**
   * <p>体型。</p><p>枚举值：</p><ul><li>slim： 苗条。</li><li>standard： 标准。</li><li>athletic： 运动型。</li><li>chubby： 圆润。</li></ul>
   */
  BodyType?: string
  /**
   * <p>人物图片文件信息。</p>
   */
  Images?: Array<CloneViralInputFileInfo>
}

/**
 * DescribeCLSLogsets返回参数结构体
 */
export interface DescribeCLSLogsetsResponse {
  /**
   * 查询到的日志集列表。
   */
  Logsets?: Array<CLSLogsetInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMPSTemplates返回参数结构体
 */
export interface DescribeMPSTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>MPS 任务模板详情列表。</p>
   */
  MPSTemplateSet?: Array<MPSTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RebuildMedia返回参数结构体
 */
export interface RebuildMediaResponse {
  /**
   * 音画质重生的任务 ID，可以通过该 ID 查询音画质重生任务的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SetDrmKeyProviderInfo返回参数结构体
 */
export interface SetDrmKeyProviderInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名 HTTPS 配置信息
 */
export interface DomainHTTPSConfig {
  /**
   * <p>证书过期时间。<li>格式按照 ISO 8601标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</li></p><p>参数格式：YYYY-MM-DDThh:mm:ss+08:00</p>
   */
  CertExpireTime: string
  /**
   * <p>腾讯云 SSL 产品中的证书 ID。</p>
   */
  CloudCertId?: string
}

/**
 * DescribeMediaProcessUsageData返回参数结构体
 */
export interface DescribeMediaProcessUsageDataResponse {
  /**
   * 视频处理统计数据概览，展示所查询任务的概览以及详细数据。
   */
  MediaProcessDataSet?: Array<TaskStatData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSuperPlayerConfigs请求参数结构体
 */
export interface DescribeSuperPlayerConfigsRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 播放器配置名字过滤条件，数组长度限制：100。
   */
  Names?: Array<string>
  /**
   * 分页偏移量，默认值：0。
   */
  Offset?: number
  /**
   * 返回记录条数，默认值：10，最大值：100。
   */
  Limit?: number
  /**
   * 播放器配置类型过滤条件，可选值：
<li>Preset：系统预置配置；</li>
<li>Custom：用户自定义配置。</li>
   */
  Type?: string
}

/**
 * 音色配额
 */
export interface VoiceSlotInfo {
  /**
   * <p>音色限制数量</p>
   */
  Limit?: number
  /**
   * <p>音色限制剩余数</p>
   */
  Remaining?: number
  /**
   * <p>音色限制已用数</p>
   */
  Used?: number
}

/**
 * 降码率任务结果
 */
export interface ReduceMediaBitrateMediaProcessTaskResult {
  /**
   * 任务的类型，可以取的值有：
<li>Transcode：转码</li>
<li>AdaptiveDynamicStreaming：自适应码流</li>
   */
  Type?: string
  /**
   * 降码率任务中视频转码任务的查询结果，当任务类型为 Transcode 时有效。
   */
  TranscodeTask?: ReduceMediaBitrateTranscodeResult
  /**
   * 降码率任务中对视频转自适应码流任务的查询结果，当任务类型为 AdaptiveDynamicStreaming 时有效。
   */
  AdaptiveDynamicStreamingTask?: ReduceMediaBitrateAdaptiveDynamicStreamingResult
}

/**
 * 创建自定义主体回调输出
 */
export interface CreateAigcAdvancedCustomElementOutput {
  /**
   * <p>自定义主体列表。</p>
   */
  InfoList?: Array<AdvancedElementInfo>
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
 * DescribeCLSLogsets请求参数结构体
 */
export interface DescribeCLSLogsetsRequest {
  /**
   * 日志集所属的地域，取值有： <li>ap-guangzhou：广州；</li> <li>ap-beijing：北京；</li> <li>ap-chengdu：成都；</li> <li>ap-chongqing：重庆；</li> <li>ap-nanjing：南京；</li> <li>ap-shanghai：上海；</li> <li>ap-singapore：新加坡。</li>
   */
  CLSRegion: string
}

/**
 * DescribeAigcUsageData请求参数结构体
 */
export interface DescribeAigcUsageDataRequest {
  /**
   * <p>起始日期。使用 <a href="https://cloud.tencent.com/document/product/266/11732#52">ISO 日期格式</a>。</p>
   */
  StartTime: string
  /**
   * <p>结束日期，需大于等于起始日期。使用 <a href="https://cloud.tencent.com/document/product/266/11732#52">ISO 日期格式</a>。</p>
   */
  EndTime: string
  /**
   * <p>AIGC类型。</p><p>枚举值：</p><ul><li>Video： 视频</li><li>Image： 图片</li><li>Text： 文本</li><li>Audio： 音频</li><li>3D： 3D</li><li>SceneAigcVideo： AI视频处理</li><li>SceneAigcImage： AI图片处理</li><li>SceneAigcAudio： AI音频处理</li><li>SceneAigcTime： AI处理次数</li><li>TextDetail： 文本详细记录</li></ul>
   */
  AigcType: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>API Key</p>
   */
  APIKey?: string
  /**
   * <p>API Key</p>
   */
  APIKeys?: Array<string>
  /**
   * <p>查询游标</p>
   */
  ScrollToken?: string
  /**
   * <p>每页大小，最大 200，超出会被截断为 200</p>
   */
  PageSize?: number
  /**
   * <p>生文RequestId，当AigcType为TextDetail时有效。</p>
   */
  ReqId?: string
}

/**
 * CreateVodDomain返回参数结构体
 */
export interface CreateVodDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyVodDomainAccelerateConfig返回参数结构体
 */
export interface ModifyVodDomainAccelerateConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 配额
 */
export interface AigcQuotaItem {
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li><li>Text： AIGC 生文任务</li></ul>
   */
  QuotaType?: string
  /**
   * <p>仅当QuotaLimit=Text时有效，用于选择需要进行配额限制ApiToken</p>
   */
  ApiToken?: string
  /**
   * <p>任务的配额数</p><p>单位：</p><ul><li>当QuotaLimit=Image时，单位为张</li><li>当QuotaLimit=Video时，单位为秒</li><li>当QuotaLimit=Text时，单位为token</li></ul>
   */
  QuotaLimit?: number
  /**
   * <p>已经使用的用量数</p><p>单位：</p><ul><li>当QuotaLimit=Image时，单位为张</li><li>当QuotaLimit=Video时，单位为秒</li><li>当QuotaLimit=Text时，单位为token</li></ul>
   */
  Usage?: number
  /**
   * <p>配额重置周期。</p><p>枚举值：</p><ul><li>Day： 每天重置。</li><li>Month： 每月指定日期重置。</li><li>Total： 永不重置，QuotaLimit参数即为总额度。</li></ul>
   */
  QuotaPeriod?: string
  /**
   * <p>每月配额的重置日期，仅QuotaPeriod=Month时有效。</p><p>如果当月无所选日期时，顺延至次月 1 日 00:00 重置。</p>
   */
  ResetDay?: number
  /**
   * <p>是否开启按单个模型设置配额</p><p>枚举值：</p><ul><li>ON： 打开</li><li>OFF： 关闭</li></ul><p>默认值：OFF</p>
   */
  ModelQuotaSwitch?: string
  /**
   * <p>按单个模型设置的配额，仅ModelQuotaSwitch=ON时有效。</p>
   */
  ModelQuotas?: Array<AigcModelQuotaWithUsage>
}

/**
 * 智能擦除自定义参数
 */
export interface MPSOverrideEraseParameter {
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType?: string
  /**
   * <p>字幕擦除配置；<br>当EraseType值为：subtitle，此字段为必填参数</p>
   */
  EraseSubtitleConfig?: MPSUpdateSmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置；<br>当EraseType值为：watermark，此字段为必填参数</p>
   */
  EraseWatermarkConfig?: MPSUpdateSmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置；<br>当EraseType值为：privacy，此字段为必填参数</p>
   */
  ErasePrivacyConfig?: MPSSmartErasePrivacyConfig
  /**
   * <p>擦除压制字幕模板id。</p>
   */
  SubtitleEmbedId?: number
}

/**
 * ModifyHeadTailTemplate请求参数结构体
 */
export interface ModifyHeadTailTemplateRequest {
  /**
   * 片头片尾模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 模板名，长度限制 64 个字符。不传代表不修改。
   */
  Name?: string
  /**
   * 模板描述，长度限制 256 个字符。不传代表不修改，传空代表清空。
   */
  Comment?: string
  /**
   * 片头候选列表，填写视频的 FileId。转码时将自动选择与正片宽高比最接近的一个片头（相同宽高比时，靠前的候选项优先）。最多支持 5 个候选片头。不传代表不修改，传空数组代表清空。
   */
  HeadCandidateSet?: Array<string>
  /**
   * 片尾候选列表，填写视频的 FileId。转码时将自动选择与正片宽高比最接近的一个片尾（相同宽高比时，靠前的候选项优先）。最多支持 5 个候选片头。不传代表不修改，传空数组代表清空。
   */
  TailCandidateSet?: Array<string>
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li> gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊；</li>
<li> white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充；</li>
<li> black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
默认值为不修改。
   */
  FillType?: string
}

/**
 * DescribeTasks返回参数结构体
 */
export interface DescribeTasksResponse {
  /**
   * <p>任务概要列表。</p>
   */
  TaskSet?: Array<TaskSimpleInfo>
  /**
   * <p>翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空，说明已无更多数据。</p>
   */
  ScrollToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubAppIds请求参数结构体
 */
export interface DescribeSubAppIdsRequest {
  /**
   * 应用名称。
   */
  Name?: string
  /**
   * 标签信息，查询指定标签的应用列表。
   */
  Tags?: Array<ResourceTag>
  /**
   * 分页拉取的起始偏移量。默认值：0。
   */
  Offset?: number
  /**
   * 分页拉取的最大返回结果数。默认值：200；最大值：200。
   */
  Limit?: number
}

/**
 * ModifyMPSTemplate返回参数结构体
 */
export interface ModifyMPSTemplateResponse {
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
 * 音画质重生结果文件输出。
 */
export interface RebuildMediaOutputConfig {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * 媒资当导入的知识库列表，以及使用的解析模板等详细信息
 */
export interface KnowledgeBaseDetail {
  /**
   * <p>知识库ID</p>
   */
  KnowledgeBaseId?: string
  /**
   * <p>关联的大模型解析模板</p>
   */
  Definition?: number
  /**
   * <p>入库时间</p>
   */
  ImportTime?: string
}

/**
 * 涉及令人不适宜的信息
 */
export interface AiReviewPoliticalTaskOutput {
  /**
   * 视频涉及令人不适宜信息的评分，分值为0到100。
   */
  Confidence?: number
  /**
   * 涉及令人不适宜信息的结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * 视频涉及令人不适宜信息的结果标签。音视频审核模板[画面鉴政任务控制参数](https://cloud.tencent.com/document/api/266/31773#PoliticalImgReviewTemplateInfo)里 LabelSet 参数与此参数取值范围的对应关系：
violation_photo：
<li>violation_photo：违规图标。</li>
其他（即 politician/entertainment/sport/entrepreneur/scholar/celebrity/military）：
<li>politician：相关人物。</li>
   */
  Label?: string
  /**
   * 有涉及令人不适宜信息嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewPoliticalSegmentItem>
  /**
   * 有涉及令人不适宜的信息嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * 有涉及令人不适宜的信息嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 音视频审核涉及令人不适宜信息的任务结果类型
 */
export interface AiReviewTaskPoliticalResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核涉及令人不适宜信息的任务输入。
   */
  Input?: AiReviewPoliticalTaskInput
  /**
   * 音视频审核涉及令人不适宜信息的任务输出。
   */
  Output?: AiReviewPoliticalTaskOutput
  /**
   * 音视频审核涉及令人不适宜信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * 媒体导入知识库任务
 */
export interface ImportMediaKnowledgeTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>媒体文件 ID</p>
   */
  FileId?: string
  /**
   * <p>导入知识库任务的输入。</p>
   */
  Input?: ImportMediaKnowledgeTaskInput
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败</p>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
}

/**
 * AI 换衣参数配置
 */
export interface ChangeClothesConfig {
  /**
   * <p>输入需要更换的<strong>衣物</strong>图片列表。各类型最大支持衣物数量：</p><ul><li>change_clothes：4 张图片；</li><li>change_clothes_under：1 张图片；</li><li>change_clothes_full_wear：1 张图片；</li><li>change_clothes_top_wear：1 张图片；</li><li>change_clothes_bottom_wear：1 张图片；</li></ul>
   */
  ClothesFileInfos?: Array<SceneAigcImageTaskInputFileInfo>
  /**
   * <p>AI换衣的提示词。<strong>仅Type为change_clothes有效。</strong></p>
   */
  Prompt?: string
}

/**
 * 智能擦除任务
 */
export interface MPSSmartEraseTaskInput {
  /**
   * <p>智能擦除模板id。</p>
   */
  Definition?: number
  /**
   * <p>智能擦除自定义参数，当 Definition 填 0 时有效。 该参数用于高度定制场景，建议您优先使用 Definition 指定智能擦除参数。</p>
   */
  RawParameter?: MPSRawSmartEraseParameter
  /**
   * <p>智能擦除自定义参数，当 Definition 不填 0 时有效。 当填写了该结构中的部分擦除参数时，将使用填写的参数覆盖智能擦除模板中的参数。 该参数用于高度定制场景，建议您仅使用 Definition 指定智能擦除参数。</p>
   */
  OverrideParameter?: MPSOverrideEraseParameter
}

/**
 * ReviewImage返回参数结构体
 */
export interface ReviewImageResponse {
  /**
   * 图片审核任务结果。
<font color=red>注意：该字段已废弃，建议使用 MediaReviewResult。</font> 
   * @deprecated
   */
  ReviewResultSet?: Array<ContentReviewResult>
  /**
   * 图片审核任务结果。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaReviewResult?: ReviewImageResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStorageRegions返回参数结构体
 */
export interface DescribeStorageRegionsResponse {
  /**
   * 存储地域信息列表。
   */
  StorageRegionInfos?: Array<StorageRegionInfo>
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
  Definition: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type: string
  /**
   * 采样截图模板名称。
   */
  Name: string
  /**
   * 模板描述信息。
   */
  Comment: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive: string
  /**
   * 图片格式。
   */
  Format: string
  /**
   * 采样截图类型。
   */
  SampleType: string
  /**
   * 采样间隔。
   */
  SampleInterval: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime: string
  /**
   * 填充方式，当截图配置宽高参数与原始视频的宽高比不一致时，对截图的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType: string
}

/**
 * ModifySnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface ModifySnapshotByTimeOffsetTemplateRequest {
  /**
   * <p>指定时间点截图模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>指定时间点截图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>截图宽度（或长边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Width?: number
  /**
   * <p>截图高度（或短边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>图片格式，取值为 jpg、png 和 webp。默认为 jpg。</p>
   */
  Format?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
}

/**
 * ModifyReviewTemplate返回参数结构体
 */
export interface ModifyReviewTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateProcessImageAsyncTemplate请求参数结构体
 */
export interface CreateProcessImageAsyncTemplateRequest {
  /**
   * 图片异步处理任务配置。
   */
  ProcessImageConfigure: ProcessImageAsyncTask
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片异步处理模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 图片异步处理模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
}

/**
 * CreateCLSLogset请求参数结构体
 */
export interface CreateCLSLogsetRequest {
  /**
   * 日志集所属的地域，取值有： <li>ap-guangzhou：广州；</li> <li>ap-beijing：北京；</li> <li>ap-chengdu：成都；</li> <li>ap-chongqing：重庆；</li> <li>ap-nanjing：南京；</li> <li>ap-shanghai：上海；</li> <li>ap-singapore：新加坡。</li>
   */
  CLSRegion: string
}

/**
 * ExtractTraceWatermark请求参数结构体
 */
export interface ExtractTraceWatermarkRequest {
  /**
   * 需要提取水印的媒体 URL。
   */
  Url: string
  /**
   * 媒体文件 ID。Url 对应的原始媒体文件 ID。
<li><font color=red>注意</font>：此字段必填。</li>
   */
  FileId?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 标识来源上下文，用于透传用户请求信息，在ExtractTraceWatermarkComplete回调和任务流状态变更回调将返回该字段值，最长 1000个字符。
   */
  SessionContext?: string
  /**
   * 用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * 人脸识别任务
 */
export interface FaceRecognitionTask {
  /**
   * <p>人脸识别模板编号</p>
   */
  Definition?: number
  /**
   * <p>输出文件信息</p>
   */
  OutputFile?: Array<FaceRecognitionOutputFileInfo>
}

/**
 * 大模型解析DNA解析配置
 */
export interface LLMComprehendDNA {
  /**
   * <p>DNA解析任务开关</p><p>枚举值：</p><ul><li>ON： 开启DNA解析任务</li><li>OFF： 关闭DNA解析任务</li></ul><p>默认值：OFF</p>
   */
  Switch?: string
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
   * <p>模型名，不填默认为MiniMax模型。</p> 枚举值：<ul><li><p>MiniMax </p></li><li><p>ElevenLabs</p></li></ul>
   */
  ModelName?: string
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
}

/**
 * DeleteAigcApiToken返回参数结构体
 */
export interface DeleteAigcApiTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核任务信息。
 */
export interface ReviewAudioVideoTask {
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 音视频审核任务的输入。
   */
  Input?: ReviewAudioVideoTaskInput
  /**
   * 音视频审核任务的输出。
   */
  Output?: ReviewAudioVideoTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，音视频审核完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * TextToSpeechSync请求参数结构体
 */
export interface TextToSpeechSyncRequest {
  /**
   * <p>合成文本，语音合成时必填，文本长度不超过2000字节</p>
   */
  Text: string
  /**
   * <p>音色Id，指定音色合成时填写，支持系统音色和设计、克隆音色。</p>
   */
  VoiceId: string
  /**
   * <p>模型系列，区分大小写，默认 MiniMax。</p><p>枚举值：</p><ul><li>MiniMax</li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>模型版本，不填时使用该模型系列的默认版本。</p><p>各模型支持版本：</p><ul><li><p>MiniMax：minimax-speech-2.8-hd（默认）、minimax-speech-2.8-turbo、minimax-speech-2.6-hd、minimax-speech-2.6-turbo、minimax-speech-02-hd、minimax-speech-02-turbo</p></li><li><p>ElevenLabs：custom-model-ll-v3（默认）、custom-model-ll-mlv2、custom-model-ll-fv2.5、custom-model-ll-fv2、custom-model-ll-v4、custom-model-ll-v4tb</p></li></ul>
   */
  ModelVersion?: string
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>语言增强，如 "zh" "en" "auto"，默认 "auto"</p>
   */
  LanguageBoost?: string
  /**
   * <p>输出相关参数</p><p>可以指定输出形式等。默认输出音频URL。</p>
   */
  Output?: TextToSpeechSyncOutputOption
  /**
   * <p><strong>ExtParam</strong> 是 JSON 字符串字段，用于指定各模型的高级合成参数。字段名中的 . 表示嵌套对象，如 req_params.audio_params.speech_rate，需按层级组成本地 JSON 对象后整体转义传入。未列出的字段不生效。</p><hr><h3 id="MiniMax">MiniMax</h3><ul><li>model（string）：合成模型，可选 minimax-speech-2.8-hd、minimax-speech-2.8-turbo、minimax-speech-2.6-hd、minimax-speech-2.6-turbo、minimax-speech-02-hd、minimax-speech-02-turbo，默认 minimax-speech-2.8-hd</li><li>voice_setting.speed（float）：语速，取值范围 [0.5, 2.0]，默认 1.0</li><li>voice_setting.vol（float）：音量，取值范围 (0, 10]，默认 1.0</li><li>voice_setting.pitch（integer）：音调，取值范围 [-12, 12]，默认 0</li><li>voice_setting.emotion（string）：情绪，可选 happy、sad、angry、fearful、disgusted、surprised、calm、fluent、whisper</li><li>audio_setting.format（string）：音频格式，可选 mp3、wav，默认 wav</li><li>audio_setting.sample_rate（integer）：采样率，可选 8000、16000、22050、24000、32000、44100，默认 16000</li><li>audio_setting.duration（float）：目标时长，单位秒</li><li>audio_setting.cut_silence（boolean）：是否裁剪静音段</li></ul><hr><h3 id="ElevenLabs">ElevenLabs</h3><ul><li>language_code（string）：语言代码（ISO 639-1），用于强制语种与文本归一化</li><li>previous_text（string）：上一段文本（衔接上下文）</li><li>next_text（string）：下一段文本</li><li>seed（integer）：确定性采样种子，范围 [0, 4294967295]</li><li>apply_text_normalization（string）：文本规范化，可选 auto、on、off</li><li>apply_language_text_normalization（boolean）：是否启用语种相关的文本规范化</li><li>voice_settings.stability（float）：稳定性，默认 0.5</li><li>voice_settings.similarity_boost（float）：音色相似度，默认 0.75</li><li>voice_settings.style（float）：风格夸张度，默认 0</li><li>voice_settings.use_speaker_boost（boolean）：是否增强音色相似度，默认 true</li><li>voice_settings.speed（float）：语速，取值范围 [0.5, 2.0]，默认 1.0</li><li>audio_setting.format（string）：音频格式，可选 mp3、opus、alaw、pcm</li><li>audio_setting.sample_rate（integer）：采样率，需与 format 匹配</li><li>audio_setting.bitrate（integer）：比特率，需与 format、sample_rate 匹配</li></ul><hr>
   */
  ExtParam?: string
}

/**
 * DescribeSnapshotByTimeOffsetTemplates返回参数结构体
 */
export interface DescribeSnapshotByTimeOffsetTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 指定时间点截图模板详情列表。
   */
  SnapshotByTimeOffsetTemplateSet?: Array<SnapshotByTimeOffsetTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAigcApiToken请求参数结构体
 */
export interface DeleteAigcApiTokenRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId: number
  /**
   * API 的 Token
   */
  ApiToken: string
}

/**
 * SetDrmKeyProviderInfo请求参数结构体
 */
export interface SetDrmKeyProviderInfoRequest {
  /**
   * <p>华曦达（SDMC）相关的 DRM 密钥提供商信息。</p><p>华曦达服务后续逐步下线，请使用VOD DRM加密服务。</p>
   */
  SDMCInfo?: SDMCDrmKeyProviderInfo
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * 音画质检测的时间抽检策略。
 */
export interface QualityInspectTimeSpotCheck {
  /**
   * <p>每次循环检测的时长。</p><p>取值范围：[10, 86400]</p><p>单位：秒。</p>
   */
  CheckDuration?: number
  /**
   * <p>抽检间隔，表示在一次检测结束后，等待多长时间后，再次检测</p><p>取值范围：[10, 3600]</p><p>单位：秒。</p>
   */
  CheckInterval?: number
  /**
   * <p>片头跳过时长。</p><p>取值范围：[1, 1800]</p><p>单位：秒。</p>
   */
  SkipDuration?: number
  /**
   * <p>循环次数。</p><p>取值范围：[0, 1000]</p>
   */
  CirclesNumber?: number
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
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 动作级补充素材：服饰套装 / 背景。
 */
export interface CloneViralReference {
  /**
   * <p>服饰套装参考图文件信息，多套按视频中的分段换装。</p>
   */
  Outfits?: Array<CloneViralInputFileInfo>
  /**
   * <p>背景/场景参考图文件信息。</p>
   */
  Backgrounds?: Array<CloneViralInputFileInfo>
}

/**
 * AIGC 视频转绘人物参数信息。
 */
export interface AigcVideoRedrawTaskInfo {
  /**
   * <p>用于描述转绘风格。限制50字符。</p>
   */
  Style?: string
}

/**
 * DescribeCLSPushTargets请求参数结构体
 */
export interface DescribeCLSPushTargetsRequest {
  /**
   * 点播域名。
   */
  Domains: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * DescribeTasks请求参数结构体
 */
export interface DescribeTasksRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>过滤条件：任务状态，可选值：WAITING（等待中）、PROCESSING（处理中）、FINISH（已完成）。</p>
   */
  Status?: string
  /**
   * <p>过滤条件：文件 ID。</p>
   */
  FileId?: string
  /**
   * <p>过滤条件：任务创建时间。</p>
   */
  CreateTime?: TimeRange
  /**
   * <p>过滤条件：任务结束时间。</p>
   */
  FinishTime?: TimeRange
  /**
   * <p>排序方式。Sort.Field 可选：</p><li> CreateTime 任务创建时间。</li><li>FinishTime 任务结束时间。</li>
   */
  Sort?: SortBy
  /**
   * <p>返回记录条数，默认值：10，最大值：100。</p>
   */
  Limit?: number
  /**
   * <p>翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。</p>
   */
  ScrollToken?: string
}

/**
 * DescribeReviewDetails返回参数结构体
 */
export interface DescribeReviewDetailsResponse {
  /**
   * 发起内容智能识别次数。
   */
  TotalCount?: number
  /**
   * 内容智能识别总时长。
   */
  TotalDuration?: number
  /**
   * 内容智能识别时长统计数据，每天一个数据。
   */
  Data?: Array<StatDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 图片美颜配置。
 */
export interface ImageBeautyConfig {
  /**
   * <p>美颜效果项。</p>
   */
  BeautyEffectItems?: Array<BeautyEffectItem>
  /**
   * <p>美颜滤镜项。</p>
   */
  BeautyFilterItems?: Array<BeautyFilterItem>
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
 * 音频降噪控制信息
 */
export interface AudioDenoiseInfo {
  /**
   * 音频降噪控制开关，可选值：
<li>ON：开启音频降噪；</li>
<li>OFF：关闭音频降噪。</li>
   */
  Switch: string
  /**
   * 音频降噪类型，仅当音频降噪控制开关为 ON 时有效，可选值：
<li>normal：正常音频降噪；</li>
默认值：normal。
   */
  Type?: string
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
 * 语音鉴别涉及令人反感的信息的任务控制参数。
 */
export interface PornAsrReviewTemplateInfoForUpdate {
  /**
   * 语音鉴别涉及令人反感的信息的任务开关，可选值：
<li>ON：开启语音鉴别涉及令人反感的信息的任务；</li>
<li>OFF：关闭语音鉴别涉及令人反感的信息的任务。</li>
   */
  Switch?: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * ModifySubAppIdStatus返回参数结构体
 */
export interface ModifySubAppIdStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频配音任务输出。
 */
export interface VideoDubbingAsyncOutput {
  /**
   * <p>配音结果Url</p>
   */
  ResultUrl?: string
  /**
   * <p>配音结果FileId</p>
   */
  FileId?: string
}

/**
 * CreateAIAnalysisTemplate请求参数结构体
 */
export interface CreateAIAnalysisTemplateRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容分析模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 音视频内容分析模板描述信息，长度限制：256 个字符。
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
  /**
   * 智能精彩集锦任务控制参数。
   */
  HighlightConfigure?: HighlightsConfigureInfo
}

/**
 * UpdateAigcApiToken返回参数结构体
 */
export interface UpdateAigcApiTokenResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核涉及令人不安全的信息的任务输入参数类型
 */
export interface AiReviewTerrorismTaskInput {
  /**
   * 鉴别涉及令人不安全的信息的模板 ID。
   */
  Definition?: number
}

/**
 * 自适应码流任务的流参数。
 */
export interface ComplexAdaptiveDynamicStreamingTaskStreamPara {
  /**
   * 自适应码流模板 ID。
   */
  Definition: number
}

/**
 * 智能擦除模板去字幕配置
 */
export interface MPSUpdateSmartEraseSubtitleConfig {
  /**
   * <p>字幕擦除方式。 <strong>自动擦除：</strong>通过AI模型自动识别视频中的字幕文本内容，进行无痕化擦除，生成新的视频。但画面干扰、特殊字幕样式可能会带来一定漏擦误擦问题，可以通过指定区域擦除处理。 当使用自动擦除时，若您不指定AutoAreas，将对默认区域（画面中下部）进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。 <strong>指定区域擦除：</strong>若您的字幕位置较固定，建议您直接指定擦除区域，最大程度减少漏擦的情况。 当您选择指定区域擦除时，请在CustomAreas中至少传入一个指定区域。 </p><ul><li>auto 自动擦除 -</li><li>custom 指定区域擦除</li></ul>
   */
  SubtitleEraseMethod?: string
  /**
   * <p>字幕擦除模型。 <strong>标准版（推荐）：</strong>若您的字幕样式标准，通常建议选择该版本，细节无痕化效果更好。 <strong>区域版：</strong>若您的字幕存在花体、阴影、动效等特殊样式，建议选择区域版，擦除面积更大，但细节效果不如标准版。 - standard 标准模型 - area 区域模型</p>
   */
  SubtitleModel?: string
  /**
   * <p>是否开启OCR字幕提取，默认取OFF。 当且仅当SubtitleEraseMethod取auto时支持开启OCR字幕提取，开启后将识别自动擦除区域内出现时间最长且最稳定的文字区域为字幕区域，对字幕区域中的文字进行提取和擦除。 </p><ul><li>ON 开启</li><li>OFF 关闭</li></ul>
   */
  OcrSwitch?: string
  /**
   * <p>字幕语言，用于指导OCR识别，默认取zh_en；<br>仅当OcrSwitch取&quot;ON&quot;时生效。 </p><ul><li>zh_en 中英文 </li><li>multi 其他 其他具体支持识别如下语言： 中文、英文、日文、韩语、西班牙语、法语、德语、葡萄牙语、越南语、马来语、俄语、意大利语、荷兰语、瑞典语、芬兰语、丹麦语、挪威语、匈牙利语、泰语、印地语、阿拉伯语、印度-孟加拉语、印度-古吉拉特语、印度-卡纳达语 、印度-马拉亚拉姆语 、印度-泰米尔语、印度-泰卢固语、斯洛文尼亚语、波兰语、加泰罗尼亚语、波斯尼亚语、捷克语、爱沙尼亚语、克罗地亚语、旁遮普语、马拉地语、阿塞拜疆语、印尼语、卢森堡语 、立陶宛语、拉脱维亚语、马耳他语、斯洛伐克语、土耳其语、哈萨克语、希腊语、爱尔兰语、白俄罗斯语、高棉语、他加禄语、普什图语、波斯语、塔吉克斯坦语</li></ul>
   */
  SubtitleLang?: string
  /**
   * <p>字幕文件格式，默认取vtt；仅当OcrSwitch取&quot;ON&quot;时生效。</p><ul><li>srt srt格式 </li><li>vtt WebVTT格式</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>是否开启字幕翻译，默认取OFF；仅当OcrSwitch取&quot;ON&quot;时生效。 </p><ul><li>ON 开启 </li><li>OFF 关闭</li></ul>
   */
  TransSwitch?: string
  /**
   * <p>字幕翻译目标语言，默认取en；仅当TransSwitch取&quot;ON&quot;时生效。当前支持以下语言：<br>zh：简体中文<br>en：英语<br>ja：日语<br>ko：韩语<br>fr：法语<br>es：西班牙语<br>it：意大利语<br>de：德语<br>tr：土耳其语<br>ru：俄语<br>pt：葡萄牙语<br>vi：越南语<br>id：印度尼西亚语<br>ms：马来语<br>th：泰语<br>ar：阿拉伯语<br>hi：印地语</p>
   */
  TransDstLang?: string
  /**
   * <p>自动擦除自定义区域。 对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。<br>注意：当擦除方式选择custom时，此参数将不会生效；修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  AutoAreas?: Array<MPSEraseArea>
  /**
   * <p>指定擦除自定义区域。 对选定区域，在选定时间段内不进行检测识别直接进行擦除。 注意：修改模板时，清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  CustomAreas?: Array<MPSEraseTimeArea>
}

/**
 * 点播文件音频流信息
 */
export interface MediaAudioStreamItem {
  /**
   * <p>音频流的码率，单位：bps。</p>
   */
  Bitrate?: number
  /**
   * <p>音频流的采样率，单位：hz。</p>
   */
  SamplingRate?: number
  /**
   * <p>音频流的编码格式，例如 aac。</p>
   */
  Codec?: string
}

/**
 * 轮播播放节目信息
 */
export interface RoundPlayListItemInfo {
  /**
   * <p>媒体文件标识。</p>
   */
  FileId: string
  /**
   * <p>播放的音视频类型，Type 对应的格式必须为 HLS 格式。</p><p>枚举值：</p><ul><li>Transcode： 转码输出；转码输出会有多个模版，必须指定 Definition。 字段</li><li>Original： 原始音视频。</li><li>JustInTimeTranscode： 即时转码。</li></ul>
   */
  AudioVideoType: string
  /**
   * <p>播放节目的 ID，由系统分配。</p>
   */
  ItemId?: string
  /**
   * <p>指定播放的转码模板，当 AudioVideoType 为 Transcode 时必须指定。</p>
   */
  Definition?: number
}

/**
 * EnhanceMediaByTemplate请求参数结构体
 */
export interface EnhanceMediaByTemplateRequest {
  /**
   * 媒体文件 ID。
   */
  FileId: string
  /**
   * 音画质重生模板 ID。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 起始偏移时间，单位：秒，不填表示从视频开始截取。
   */
  StartTimeOffset?: number
  /**
   * 结束偏移时间，单位：秒，不填表示截取到视频末尾。
   */
  EndTimeOffset?: number
  /**
   * 音画质重生后的文件配置。
   */
  OutputConfig?: RebuildMediaOutputConfig
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * DeleteHeadTailTemplate返回参数结构体
 */
export interface DeleteHeadTailTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 子应用信息。
 */
export interface SubAppIdInfo {
  /**
   * <p>子应用 ID。</p>
   */
  SubAppId?: number
  /**
   * <p>子应用名称。</p>
   */
  SubAppIdName?: string
  /**
   * <p>子应用简介。</p>
   */
  Description?: string
  /**
   * <p>子应用创建时间，采用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>子应用状态，有效值：</p><li>On：启用；</li><li>Off：停用。</li><li>Destroying：销毁中。</li><li>Destroyed：销毁完成。</li>
   */
  Status?: string
  /**
   * <p>子应用名称（该字段已不推荐使用，建议使用新的子应用名称字段 SubAppIdName）。</p>
   */
  Name?: string
  /**
   * <p>此应用的模式，可选值为：</p><ul><li>fileid：仅FileID模式</li><li><ul><li>fileid+path：FileID &amp; Path模式<br>留空时默认选择仅FileID模式</li></ul></li></ul>
   */
  Mode?: string
  /**
   * <p>子应用已启用的存储地域。</p>
   */
  StorageRegions?: Array<string>
  /**
   * <p>子应用绑定的tag。</p>
   */
  Tags?: Array<ResourceTag>
}

/**
 * DescribeAllClass返回参数结构体
 */
export interface DescribeAllClassResponse {
  /**
   * 分类信息集合
   */
  ClassInfoSet?: Array<MediaClassInfo>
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
   * 雪碧图模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 雪碧图模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 雪碧图中小图的宽度，取值范围： [32, 4096]，单位：px。
   */
  Width?: number
  /**
   * 雪碧图中小图的高度，取值范围： [32, 4096]，单位：px。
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
   * 采样类型，取值：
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
   * 雪碧图中小图的行数。
   */
  RowCount?: number
  /**
   * 雪碧图中小图的列数。
   */
  ColumnCount?: number
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 图片格式，取值：
<li> jpg：jpg 格式；</li>
<li> png：png 格式；</li>
<li> webp：webp 格式。</li>
   */
  Format?: string
}

/**
 * 音视频审核 Ocr 文字鉴违禁任务输入参数类型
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
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * DeleteVodDomain返回参数结构体
 */
export interface DeleteVodDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 编辑视频流信息
 */
export interface EditMediaStreamInfo {
  /**
   * 录制的流 ID
   */
  StreamId: string
  /**
   * 流剪辑的起始时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime?: string
  /**
   * 流剪辑的结束时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime?: string
}

/**
 * DescribeWordSamples请求参数结构体
 */
export interface DescribeWordSamplesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * <b>关键词应用场景过滤条件，可选值：</b>
1. Recognition.Ocr：通过光学字符识别技术，进行内容识别；
2. Recognition.Asr：通过音频识别技术，进行内容识别；
3. Review.Ocr：通过光学字符识别技术，进行不适宜的内容识别；
4. Review.Asr：通过音频识别技术，进行不适宜的内容识别；
<b>可合并简写为：</b>
5. Recognition：通过光学字符识别技术、音频识别技术，进行内容识别，等价于 1+2；
6. Review：通过光学字符识别技术、音频识别技术，进行不适宜的内容识别，等价于 3+4；
可多选，元素间关系为 or，即关键词的应用场景包含该字段集合中任意元素的记录，均符合该条件。
   */
  Usages?: Array<string>
  /**
   * 关键词过滤条件，数组长度限制：100 个词。
   */
  Keywords?: Array<string>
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
 * 图片中心裁剪处理。
 */
export interface ImageCenterCut {
  /**
   * 图片的裁剪模式，可选 Circle 和 Rectangle。
<li>Circle ： 内切圆裁剪，输出图片半径为 Radius。</li>
<li>Rectangle ： 矩形裁剪，输出图片宽为 Width ， 高为 Height。</li>
   */
  Type: string
  /**
   * 输出图片的宽度，单位为像素，当 Type 取值为 Rectangle 时有效。
   */
  Width?: number
  /**
   * 输出图片的高度，单位为像素，当 Type 取值为 Rectangle 时有效。
   */
  Height?: number
  /**
   * 输出图片的半径，单位为像素，当 Type 取值为 Circle 时有效。
   */
  Radius?: number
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
   * <p>音色类别</p><p>枚举值：</p><ul><li>system：系统音色</li><li>clone：克隆音色</li><li>design：设计音色</li></ul>
   */
  Category?: string
  /**
   * <p>性别</p><p>枚举值：</p><ul><li>male： 男</li><li>famale： 女</li></ul>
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
}

/**
 * ModifyAIAnalysisTemplate请求参数结构体
 */
export interface ModifyAIAnalysisTemplateRequest {
  /**
   * 音视频内容分析模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容分析模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 音视频内容分析模板描述信息，长度限制：256 个字符。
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
  /**
   * 智能精彩集锦任务控制参数。
   */
  HighlightConfigure?: HighlightsConfigureInfoForUpdate
}

/**
 * CommitUpload返回参数结构体
 */
export interface CommitUploadResponse {
  /**
   * <p>媒体文件的唯一标识。</p>
   */
  FileId?: string
  /**
   * <p>媒体播放地址。</p>
   */
  MediaUrl?: string
  /**
   * <p>媒体封面地址。</p>
   */
  CoverUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除自定义参数
 */
export interface MPSRawSmartEraseParameter {
  /**
   * <p>擦除类型</p><ul><li>subtitle 去字幕</li><li>watermark 去水印</li><li>privacy 隐私保护</li></ul>
   */
  EraseType: string
  /**
   * <p>字幕擦除配置；<br>当EraseType值为：subtitle，此字段为必填参数</p>
   */
  EraseSubtitleConfig?: MPSSmartEraseSubtitleConfig
  /**
   * <p>水印擦除配置；<br>当EraseType值为：watermark，此字段为必填参数</p>
   */
  EraseWatermarkConfig?: MPSSmartEraseWatermarkConfig
  /**
   * <p>隐私保护配置；<br>当EraseType值为：privacy，此字段为必填参数</p>
   */
  ErasePrivacyConfig?: MPSSmartErasePrivacyConfig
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
 * 提取版权水印任务输入
 */
export interface ExtractCopyRightWatermarkTaskInput {
  /**
   * 需要提取水印的媒体 URL。
   */
  Url?: string
}

/**
 * 语音翻译识别任务控制参数
 */
export interface AsrTranslateConfigureInfo {
  /**
   * 语音翻译识别任务开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li><font color=red>注意：</font>语音翻译识别任务本身会返回 ASR 全文识别结果，为避免重复收费，因此禁止同时开启语音翻译识别和 ASR 全文识别功能项。

   */
  Switch: string
  /**
   * 媒体源语言，当 Switch 为 ON 时，此参数必填。取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>vi：越南语；</li>
<li>ms：马来语；</li>
<li>th：泰语；</li>
<li>pt：葡萄牙语；</li>
<li>tr：土耳其语；</li>
<li>ar：阿拉伯语；</li>
<li>es：西班牙语；</li>
<li>hi：印地语；</li>
<li>fr：法语。</li>
   */
  SrcLanguage?: string
  /**
   * 翻译目标语言，当 Switch 为 ON 时，此参数有效。
若此参数不填或者填写空字符串，则表示只进行语音全文识别，不进行翻译（计费项与 AsrFullTextConfigure 语音全文识别一致）；
否则，此参数的取值范围分为如下几种情况：
当 SrcLanguage 为 zh（中文）时，取值范围：
<li>en：英文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语；</li>
<li>vi：越南语；</li>
<li>id：印尼语；</li>
<li>th：泰语；</li>
<li>ms：马来语。</li>
当 SrcLanguage 为 en（英文）时，取值范围：
<li>zh：中文；</li>
<li>ja：日文；</li>
<li>ko：韩文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语；</li>
<li>vi：越南语；</li>
<li>id：印尼语；</li>
<li>th：泰语；</li>
<li>ms：马来语；</li>
<li>ar：阿拉伯语；</li>
<li>hi：印地语。</li>
当 SrcLanguage 为 ja（日文）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ko：韩文。</li>
当 SrcLanguage 为 ko（韩文）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>ja：日文。</li>
当 SrcLanguage 为 vi（越南语）或 ms（马来语）或 th（泰语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文。</li>
当 SrcLanguage 为 pt（葡萄牙语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语。</li>
当 SrcLanguage 为 tr（土耳其语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
当 SrcLanguage 为 es（西班牙语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>fr：法语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
当 SrcLanguage 为 ar（阿拉伯语）或 hi（印地语）时，取值范围：
<li>en：英文。</li>
当 SrcLanguage 为 fr（法语）时，取值范围：
<li>zh：中文；</li>
<li>en：英文；</li>
<li>es：西班牙语；</li>
<li>it：意大利语；</li>
<li>de：德语；</li>
<li>tr：土耳其语；</li>
<li>ru：俄语；</li>
<li>pt：葡萄牙语。</li>
   */
  DstLanguage?: string
  /**
   * 生成的字幕文件格式列表，不填或者填空数组表示不生成字幕文件，可选值：
<li>vtt：生成 WebVTT 字幕文件；</li>
<li>srt：生成 SRT 字幕文件。</li><font color=red>注意：</font> 云点播媒资信息仅支持添加 vtt 字幕，因此当且仅当 SubtitleFormats 包含 vtt 时，云点播将生成的字幕添加到媒资。
   */
  SubtitleFormats?: Array<string>
  /**
   * 指定字幕名称，长度限制：64 个字符。该值将用于播放器展示，若不填则云点播自动生成。
<font color=red>注意：</font>仅当 SubtitleFormats 包含 vtt 时，该字段有效。

   */
  SubtitleName?: string
}

/**
 * 任务流模板导入智能媒资知识库输入参数类型。
 */
export interface ImportMediaKnowledgeTaskInput {
  /**
   * <p>大模型理解模板</p>
   */
  Definition: number
  /**
   * <p>知识库ID列表，留空时将使用默认知识库</p>
   */
  KnowledgeBaseIds?: Array<string>
}

/**
 * CloneViral返回参数结构体
 */
export interface CloneViralResponse {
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
 * ModifyProcessImageAsyncTemplate请求参数结构体
 */
export interface ModifyProcessImageAsyncTemplateRequest {
  /**
   * 图片异步处理模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 图片异步处理模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 图片异步处理模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * 图片异步处理配置。
   */
  ProcessImageConfigure?: ProcessImageAsyncTask
}

/**
 * 自定义智能字幕参数
 */
export interface MPSRawSmartSubtitleParameter {
  /**
   * <p>智能字幕字幕语言类型。</p><p>枚举值：</p><ul><li>0： 源语言</li><li>1： 翻译语言</li><li>2： 源语言+翻译语言</li></ul><p>当TranslateSwitch为OFF时仅支持取0当TranslateSwitch为ON时仅支持取1或2</p>
   */
  SubtitleType: number
  /**
   * <p>智能字幕视频源语言<br>OCR识别仅支持以下语言：<br><code>zh_en</code>：中英<br><code>multi</code>：其他<br>ASR识别和纯字幕翻译当前支持以下语言：<br><code>auto</code>：自动识别<br><code>zh</code>：简体中文<br><code>en</code>：英语<br><code>ja</code>：日语<br><code>ko</code>：韩语<br><code>zh-PY</code>：中英粤<br><code>zh_medical</code>：中文医疗<br><code>vi</code>：越南语<br><code>ms</code>：马来语<br><code>id</code>：印度尼西亚语<br><code>fil</code>：菲律宾语<br><code>th</code>：泰语<br><code>pt</code>：葡萄牙语<br><code>tr</code>：土耳其语<br><code>ar</code>：阿拉伯语<br><code>es</code>：西班牙语<br><code>hi</code>：印地语<br><code>fr</code>：法语<br><code>de</code>：德语<br><code>it</code>：意大利语<br><code>zh_dialect</code>：中文方言<br><code>zh_en</code>：中英<br><code>yue</code>：粤语<br><code>ru</code>：俄语<br><code>prime_zh</code>：中英方言<br><code>af-ZA</code>：南非荷兰语（南非）<br><code>sq-AL</code>：阿尔巴尼亚语（阿尔巴尼亚）<br><code>am-ET</code>：阿姆哈拉语（埃塞俄比亚）<br><code>ar-DZ</code>：阿拉伯语（阿尔及利亚）<br><code>ar-BH</code>：阿拉伯语（巴林）<br><code>ar-EG</code>：阿拉伯语（埃及）<br><code>ar-IQ</code>：阿拉伯语（伊拉克）<br><code>ar-IL</code>：阿拉伯语（以色列）<br><code>ar-JO</code>：阿拉伯语（约旦）<br><code>ar-KW</code>：阿拉伯语（科威特）<br><code>ar-LB</code>：阿拉伯语（黎巴嫩）<br><code>ar-MR</code>：阿拉伯语（毛里塔尼亚）<br><code>ar-MA</code>：阿拉伯语（摩洛哥）<br><code>ar-OM</code>：阿拉伯语（阿曼）<br><code>ar-QA</code>：阿拉伯语（卡塔尔）<br><code>ar-SA</code>：阿拉伯语（沙特阿拉伯）<br><code>ar-PS</code>：阿拉伯语（巴勒斯坦国）<br><code>ar-SY</code>：阿拉伯语（叙利亚）<br><code>ar-TN</code>：阿拉伯语（突尼斯）<br><code>ar-AE</code>：阿拉伯语（阿拉伯联合酋长国）<br><code>ar-YE</code>：阿拉伯语（也门）<br><code>hy-AM</code>：亚美尼亚语（亚美尼亚）<br><code>az-AZ</code>：阿塞拜疆语（阿塞拜疆）<br><code>eu-ES</code>：巴斯克语（西班牙）<br><code>bn-BD</code>：孟加拉语（孟加拉）<br><code>bn-IN</code>：孟加拉语（印度）<br><code>bs-BA</code>：波斯尼亚语（波斯尼亚和黑塞哥维那）<br><code>bg-BG</code>：保加利亚语（保加利亚）<br><code>my-MM</code>：缅甸语（缅甸）<br><code>ca-ES</code>：加泰罗尼亚语（西班牙）<br><code>hr-HR</code>：克罗地亚语（克罗地亚）<br><code>cs-CZ</code>：捷克语（捷克共和国）<br><code>da-DK</code>：丹麦语（丹麦）<br><code>nl-BE</code>：荷兰语（比利时）<br><code>nl-NL</code>：荷兰语（荷兰）<br><code>en-AU</code>：英语（澳大利亚）<br><code>en-CA</code>：英语（加拿大）<br><code>en-GH</code>：英语（加纳）<br><code>en-HK</code>：英语（中国香港）<br><code>en-IN</code>：英语（印度）<br><code>en-IE</code>：英语（爱尔兰）<br><code>en-KE</code>：英语（肯尼亚）<br><code>en-NZ</code>：英语（新西兰）<br><code>en-NG</code>：英语（尼日利亚）<br><code>en-PK</code>：英语（巴基斯坦）<br><code>en-PH</code>：英语（菲律宾）<br><code>en-SG</code>：英语（新加坡）<br><code>en-ZA</code>：英语（南非）<br><code>en-TZ</code>：英语（坦桑尼亚）<br><code>en-GB</code>：英语（英国）<br><code>en-US</code>：英语（美国）<br><code>et-EE</code>：爱沙尼亚语（爱沙尼亚）<br><code>fil-PH</code>：菲律宾语（菲律宾）<br><code>fi-FI</code>：芬兰语（芬兰）<br><code>fr-BE</code>：法语（比利时）<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fr-CH</code>：法语（瑞士）<br><code>gl-ES</code>：加利西亚语（西班牙）<br><code>ka-GE</code>：格鲁吉亚语（格鲁吉亚）<br><code>el-GR</code>：希腊语（希腊）<br><code>gu-IN</code>：古吉拉特语（印度）<br><code>iw-IL</code>：希伯来语（以色列）<br><code>hi-IN</code>：印地语（印度）<br><code>hu-HU</code>：匈牙利语（匈牙利）<br><code>is-IS</code>：冰岛语（冰岛）<br><code>id-ID</code>：印度尼西亚语（印度尼西亚）<br><code>it-IT</code>：意大利语（意大利）<br><code>it-CH</code>：意大利语（瑞士）<br><code>ja-JP</code>：日语（日本）<br><code>jv-ID</code>：爪哇语（印度尼西亚）<br><code>kn-IN</code>：卡纳达语（印度）<br><code>kk-KZ</code>：哈萨克语（哈萨克斯坦）<br><code>km-KH</code>：高棉语（柬埔寨）<br><code>rw-RW</code>：卢旺达语（卢旺达）<br><code>ko-KR</code>：韩语（韩国）<br><code>lo-LA</code>：老挝语（老挝）<br><code>lv-LV</code>：拉脱维亚语（拉脱维亚）<br><code>lt-LT</code>：立陶宛语（立陶宛）<br><code>mk-MK</code>：马其顿语（北马其顿）<br><code>ms-MY</code>：马来语（马来西亚）<br><code>ml-IN</code>：马拉雅拉姆语（印度）<br><code>mr-IN</code>：马拉地语（印度）<br><code>mn-MN</code>：蒙古语（蒙古）<br><code>ne-NP</code>：尼泊尔语（尼泊尔）<br><code>no-NO</code>：博克马尔挪威语（挪威）<br><code>fa-IR</code>：波斯语（伊朗）<br><code>pl-PL</code>：波兰语（波兰）<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>ro-RO</code>：罗马尼亚语（罗马尼亚）<br><code>ru-RU</code>：俄语（俄罗斯）<br><code>sr-RS</code>：塞尔维亚语（塞尔维亚）<br><code>si-LK</code>：僧伽罗语（斯里兰卡）<br><code>sk-SK</code>：斯洛伐克语（斯洛伐克）<br><code>sl-SI</code>：斯洛文尼亚语（斯洛文尼亚）<br><code>st-ZA</code>：南索托语（南非）<br><code>es-AR</code>：西班牙语（阿根廷）<br><code>es-BO</code>：西班牙语（玻利维亚）<br><code>es-CL</code>：西班牙语（智利）<br><code>es-CO</code>：西班牙语（哥伦比亚）<br><code>es-CR</code>：西班牙语（哥斯达黎加）<br><code>es-DO</code>：西班牙语（多米尼加共和国）<br><code>es-EC</code>：西班牙语（厄瓜多尔）<br><code>es-SV</code>：西班牙语（萨尔瓦多）<br><code>es-GT</code>：西班牙语（危地马拉）<br><code>es-HN</code>：西班牙语（洪都拉斯）<br><code>es-MX</code>：西班牙语（墨西哥）<br><code>es-NI</code>：西班牙语（尼加拉瓜）<br><code>es-PA</code>：西班牙语（巴拿马）<br><code>es-PY</code>：西班牙语（巴拉圭）<br><code>es-PE</code>：西班牙语（秘鲁）<br><code>es-PR</code>：西班牙语（波多黎各）<br><code>es-ES</code>：西班牙语（西班牙）<br><code>es-US</code>：西班牙语（美国）<br><code>es-UY</code>：西班牙语（乌拉圭）<br><code>es-VE</code>：西班牙语（委内瑞拉）<br><code>su-ID</code>：巽他语（印度尼西亚）<br><code>sw-KE</code>：斯瓦希里语（肯尼亚）<br><code>sw-TZ</code>：斯瓦希里语（坦桑尼亚）<br><code>sv-SE</code>：瑞典语（瑞典）<br><code>ta-IN</code>：泰米尔语（印度）<br><code>ta-MY</code>：泰米尔语（马来西亚）<br><code>ta-SG</code>：泰米尔语（新加坡）<br><code>ta-LK</code>：泰米尔语（斯里兰卡）<br><code>te-IN</code>：泰卢固语（印度）<br><code>th-TH</code>：泰语（泰国）<br><code>ts-ZA</code>：聪加语（南非）<br><code>tr-TR</code>：土耳其语（土耳其）<br><code>uk-UA</code>：乌克兰语（乌克兰）<br><code>ur-IN</code>：乌尔都语（印度）<br><code>ur-PK</code>：乌尔都语（巴基斯坦）<br><code>uz-UZ</code>：乌兹别克语（乌兹别克斯坦）<br><code>ve-ZA</code>：文达语（南非）<br><code>vi-VN</code>：越南语（越南）<br><code>xh-ZA</code>：科萨语（南非）<br><code>zu-ZA</code>：祖鲁语（南非）</p>
   */
  VideoSrcLanguage: string
  /**
   * <p>智能字幕文件格式:</p><ul><li>ASR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li><li>不填或填空：不生成字幕文件</li></ul></li><li>纯字幕翻译处理类型下：<ul><li>original：与源文件一致</li><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li><li>OCR识别翻译处理类型下：<ul><li>vtt: WebVTT 格式字幕</li><li>srt: SRT 格式字幕</li></ul></li></ul><p><strong>注意</strong>：</p><ul><li>ASR识别方式下，翻译大于等于2种语言时不允许传空或不传；</li><li>纯字幕翻译和OCR识别翻译方式下，不允许传空或不传</li><li>OCR类型的任务，在开启压制时，允许不传或传空</li></ul>
   */
  SubtitleFormat?: string
  /**
   * <p>字幕翻译开关<br><code>ON</code>: 开启翻译<br><code>OFF</code>: 关闭翻译</p><p><strong>注意</strong>：纯字幕翻译方式下，不传默认是打开的，不允许传空或<code>OFF</code>；</p>
   */
  TranslateSwitch?: string
  /**
   * <p>字幕翻译目标语言<br>当TranslateSwitch为ON的时候生效，翻译语言列表：<br><code>ab</code>：阿布哈兹语<br><code>ace</code>：亚齐语<br><code>ach</code>：阿乔利语<br><code>af</code>：南非荷兰语<br><code>ak</code>：契维语（阿坎语）<br><code>am</code>：Amharic<br><code>ar</code>：阿拉伯语<br><code>as</code>：阿萨姆语<br><code>ay</code>：艾马拉语<br><code>az</code>：阿塞拜疆语<br><code>ba</code>：巴什基尔语<br><code>ban</code>：巴厘语<br><code>bbc</code>：巴塔克托巴语<br><code>bem</code>：Bemba<br><code>bew</code>：Betawi<br><code>bg</code>：保加利亚语<br><code>bho</code>：博杰普尔语<br><code>bik</code>：Bikol<br><code>bm</code>：班巴拉语<br><code>bn</code>：孟加拉语<br><code>br</code>：布列塔尼语<br><code>bs</code>：波斯尼亚语<br><code>btx</code>：巴塔克卡罗语<br><code>bts</code>：巴塔克西马隆贡语<br><code>bua</code>：布里亚特语<br><code>ca</code>：加泰罗尼亚语<br><code>ceb</code>：宿务语<br><code>cgg</code>：Kiga<br><code>chm</code>：草原马里语<br><code>ckb</code>：库尔德语（索拉尼语）<br><code>cnh</code>：哈卡钦语<br><code>co</code>：科西嘉语<br><code>crh</code>：克里米亚鞑靼语<br><code>crs</code>：塞舌尔克里奥尔语<br><code>cs</code>：捷克语<br><code>cv</code>：楚瓦什语<br><code>cy</code>：威尔士语<br><code>da</code>：丹麦语<br><code>de</code>：德语<br><code>din</code>：Dinka<br><code>doi</code>：多格来语<br><code>dov</code>：敦贝语<br><code>dv</code>：第维埃语<br><code>dz</code>：宗卡语<br><code>ee</code>：Ewe<br><code>el</code>：希腊语<br><code>en</code>：英语<br><code>eo</code>：世界语<br><code>es</code>：西班牙语<br><code>et</code>：爱沙尼亚语<br><code>eu</code>：巴斯克语<br><code>fa</code>：波斯语<br><code>ff</code>：富拉语<br><code>fi</code>：芬兰语<br><code>fil</code>：菲律宾语（塔加拉语）<br><code>fj</code>：斐济语<br><code>fr</code>：法语<br><code>fr-CA</code>：法语（加拿大）<br><code>fr-FR</code>：法语（法国）<br><code>fy</code>：弗里斯兰语<br><code>ga</code>：爱尔兰语<br><code>gaa</code>：加 (Ga) 语<br><code>gd</code>：苏格兰盖尔语<br><code>gl</code>：加利西亚语<br><code>gn</code>：瓜拉尼语<br><code>gom</code>：贡根语<br><code>gu</code>：古吉拉特语<br><code>gv</code>：马恩岛语<br><code>ha</code>：Hausa<br><code>haw</code>：夏威夷语<br><code>he</code>：希伯来语<br><code>hi</code>：印地语<br><code>hil</code>：希利盖农语<br><code>hmn</code>：苗语<br><code>hr</code>：克罗地亚语<br><code>hrx</code>：洪斯吕克语<br><code>ht</code>：海地克里奥尔语<br><code>hu</code>：匈牙利语<br><code>hy</code>：亚美尼亚语<br><code>id</code>：印度尼西亚语<br><code>ig</code>：Igbo<br><code>ilo</code>：伊洛果语<br><code>is</code>：冰岛语<br><code>it</code>：意大利语<br><code>iw</code>：希伯来语<br><code>ja</code>：日语<br><code>jv</code>：爪哇语<br><code>ka</code>：格鲁吉亚语<br><code>kk</code>：哈萨克语<br><code>km</code>：高棉语<br><code>kn</code>：卡纳达语<br><code>ko</code>：韩语<br><code>kri</code>：Krio<br><code>ku</code>：库尔德语（库尔曼吉语）<br><code>ktu</code>：吉土巴语<br><code>ky</code>：吉尔吉斯语<br><code>la</code>：拉丁语<br><code>lb</code>：卢森堡语<br><code>lg</code>：干达语（卢干达语）<br><code>li</code>：林堡语<br><code>lij</code>：利古里亚语<br><code>lmo</code>：伦巴第语<br><code>ln</code>：林加拉语<br><code>lo</code>：老挝语<br><code>lt</code>：立陶宛语<br><code>ltg</code>：拉特加莱语<br><code>luo</code>：Luo<br><code>lus</code>：米佐语<br><code>lv</code>：拉脱维亚语<br><code>mai</code>：迈蒂利语<br><code>mak</code>：马卡萨<br><code>mg</code>：马尔加什语<br><code>mi</code>：毛利语<br><code>min</code>：米南语<br><code>mk</code>：马其顿语<br><code>ml</code>：马拉雅拉姆语<br><code>mn</code>：蒙古语<br><code>mr</code>：马拉地语<br><code>ms</code>：马来语<br><code>mt</code>：马耳他语<br><code>my</code>：缅甸语<br><code>ne</code>：尼泊尔语<br><code>new</code>：尼瓦尔语<br><code>nl</code>：荷兰语<br><code>no</code>：挪威语<br><code>nr</code>：恩德贝莱语（南部）<br><code>nso</code>：北索托语（塞佩蒂语）<br><code>nus</code>：努尔语<br><code>ny</code>：齐切瓦语（尼扬贾语）<br><code>oc</code>：奥克斯坦语<br><code>om</code>：Oromo<br><code>or</code>：奥里亚语<br><code>pa</code>：旁遮普语<br><code>pag</code>：邦阿西楠语<br><code>pam</code>：邦板牙语<br><code>pap</code>：Papiamento<br><code>pl</code>：波兰语<br><code>ps</code>：Pashto<br><code>pt</code>：葡萄牙语<br><code>pt-BR</code>：葡萄牙语（巴西）<br><code>pt-PT</code>：葡萄牙语（葡萄牙）<br><code>qu</code>：克丘亚语<br><code>ro</code>：罗马尼亚语<br><code>rom</code>：罗姆语<br><code>rn</code>：Rundi<br><code>ru</code>：俄语<br><code>rw</code>：卢旺达语<br><code>sa</code>：梵语<br><code>scn</code>：西西里语<br><code>sd</code>：信德语<br><code>sg</code>：Sango<br><code>shn</code>：掸语<br><code>si</code>：僧伽罗语<br><code>sk</code>：斯洛伐克语<br><code>sl</code>：斯洛文尼亚语<br><code>sm</code>：萨摩亚语<br><code>sn</code>：修纳语<br><code>so</code>：索马里语<br><code>sq</code>：阿尔巴尼亚语<br><code>sr</code>：塞尔维亚语<br><code>ss</code>：斯瓦特语<br><code>st</code>：塞索托语<br><code>su</code>：巽他语<br><code>sv</code>：瑞典语<br><code>sw</code>：斯瓦希里语<br><code>szl</code>：西里西亚语<br><code>ta</code>：泰米尔语<br><code>te</code>：泰卢固语<br><code>tet</code>：德顿语<br><code>tg</code>：塔吉克语<br><code>th</code>：泰语<br><code>ti</code>：提格里尼亚语<br><code>tk</code>：土库曼语<br><code>tn</code>：茨瓦纳语<br><code>tr</code>：土耳其语<br><code>ts</code>：聪加语<br><code>tt</code>：鞑靼语<br><code>ug</code>：维吾尔语<br><code>uk</code>：乌克兰语<br><code>ur</code>：乌尔都语<br><code>uz</code>：乌兹别克语<br><code>vi</code>：越南语<br><code>xh</code>：科萨语<br><code>yi</code>：意第绪语<br><code>yo</code>：约鲁巴语<br><code>yua</code>：尤卡坦玛雅语<br><code>yue</code>：粤语<br><code>zh</code>：简体中文<br><code>zh-TW</code>：中文（繁体）<br><code>zu</code>：祖鲁语</p><p><strong>注意</strong>：多语言方式，则使用 <code>/</code> 分割，如：<code>en/ja</code>，表示英语和日语。</p>
   */
  TranslateDstLanguage?: string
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
   */
  SelectingSubtitleAreasConfig?: MPSSelectingSubtitleAreasConfig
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
 * DescribeAigcApiTokens返回参数结构体
 */
export interface DescribeAigcApiTokensResponse {
  /**
   * <p>API Token 列表</p>
   */
  ApiTokens?: Array<string>
  /**
   * <p>ExtInfo信息，和API Token列表一一对应</p>
   */
  ExtInfos?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频审核涉及令人反感的信息、涉及令人不安全的信息的嫌疑片段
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
   * 嫌疑片段涉及令人反感的信息的分数。
   */
  Confidence?: number
  /**
   * 嫌疑片段涉及令人反感的信息的结果标签。
   */
  Label?: string
  /**
   * 嫌疑片段鉴别涉及令人反感的信息的结果建议，取值范围：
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
   * 该字段已废弃，请使用 PicUrlExpireTime。
   * @deprecated
   */
  PicUrlExpireTimeStamp?: number
  /**
   * 嫌疑图片 URL 失效时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  PicUrlExpireTime?: string
}

/**
 * 音视频审核结果
 */
export interface AiContentReviewResult {
  /**
   * 任务的类型，可以取的值有：
<li>Porn：图片鉴别是否涉及令人反感的信息</li>
<li>Terrorism：图片鉴别是否涉及令人不安全的信息</li>
<li>Political：图片鉴别是否涉及令人不适宜的信息</li>
<li>Porn.Asr：Asr 文字（ 音频中的文字）鉴别是否涉及令人反感的信息</li>
<li>Porn.Ocr：Ocr 文字鉴别是否涉及令人反感的信息</li>
<li>Political.Asr：Asr 文字（ 音频中的文字）鉴别是否涉及令人不适宜的信息</li>
<li>Political.Ocr：Ocr 文字鉴别是否涉及令人不适宜的信息</li>
<li>Terrorism.Ocr：Ocr 文字鉴别是否涉及令人不安全的信息</li>
<li>Prohibited.Asr：Asr 文字（ 音频中的文字）鉴违禁</li>
<li>Prohibited.Ocr：Ocr 文字鉴违禁</li>
   */
  Type?: string
  /**
   * 视频音视频审核任务（画面涉及令人反感的信息）的查询结果，当任务类型为 Porn 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornTask?: AiReviewTaskPornResult
  /**
   * 视频音视频审核任务（画面涉及令人不安全的信息）的查询结果，当任务类型为 Terrorism 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismTask?: AiReviewTaskTerrorismResult
  /**
   * 视频音视频审核任务（画面涉及令人不适宜的信息）的查询结果，当任务类型为 Political 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalTask?: AiReviewTaskPoliticalResult
  /**
   * 视频音视频审核任务（Asr 文字涉及令人反感的信息）的查询结果，当任务类型为 Porn.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornAsrTask?: AiReviewTaskPornAsrResult
  /**
   * 视频音视频审核任务（Ocr 文字涉及令人反感的信息）的查询结果，当任务类型为 Porn.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PornOcrTask?: AiReviewTaskPornOcrResult
  /**
   * 视频音视频审核任务（Asr 文字涉及令人不适宜的信息）的查询结果，当任务类型为 Political.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalAsrTask?: AiReviewTaskPoliticalAsrResult
  /**
   * 视频音视频审核任务（Ocr 文字涉及令人不适宜的信息）的查询结果，当任务类型为 Political.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PoliticalOcrTask?: AiReviewTaskPoliticalOcrResult
  /**
   * 视频音视频审核任务（ Ocr 文字涉及令人不安全的信息）的查询结果，当任务类型为 Terrorism.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TerrorismOcrTask?: AiReviewTaskTerrorismOcrResult
  /**
   * 视频音视频审核 Ocr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Ocr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProhibitedOcrTask?: AiReviewTaskProhibitedOcrResult
  /**
   * 视频音视频审核 Asr 文字鉴违禁任务的查询结果，当任务类型为 Prohibited.Asr 时有效。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProhibitedAsrTask?: AiReviewTaskProhibitedAsrResult
}

/**
 * CreateAigcImageTask请求参数结构体
 */
export interface CreateAigcImageTaskRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>模型名称。取值：</p><li>OG</li><li>GG</li><li>Hunyuan</li><li>Vidu</li><li>Kling</li>
   */
  ModelName: string
  /**
   * <p>模型版本。取值：</p><li>当 ModelName 是 OG，可选值为 image2_low、image2_medium、image2_high；</li><li>当 ModelName 是 GG，可选值为 2.5、3.0、3.1、3.1-lite；</li><li>当 ModelName 是 Hunyuan，可选值为 3.0、3d_2.0、3.5-preview；</li><li>当 ModelName 是 Vidu，可选值为 q2；</li><li>当 ModelName 是 Kling，可选值为 2.1、3.0、3.0-Omni、O1、scene；</li><li>当 ModelName 是Mingmou，可选值为 1.0；</li>
   */
  ModelVersion: string
  /**
   * <p>AIGC 生图任务的输入图片的文件信息。各模型支持最大参考图数量：</p><ul><li>GG 2.5： 3张；</li><li>GG 3.0：14张；</li><li>GG 3.1：14张；</li><li>Kling 2.1：4张；</li><li>Kling 3.0：1张；</li><li>Kling 3.0-Omni：10张；</li><li>Kling O1：10张；</li><li>Vidu q2：7张；</li><li>Hunyuan 3.0：3张；</li></ul>
   */
  FileInfos?: Array<AigcImageTaskInputFileInfo>
  /**
   * <p>生成图片的提示词。当 FileInfos 为空时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>要阻止模型生成图片的提示词。</p>
   */
  NegativePrompt?: string
  /**
   * <p>是否自动优化提示词。开启时将自动优化传入的 Prompt，以提升生成质量。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  EnhancePrompt?: string
  /**
   * <p>生图任务的输出媒体文件配置。</p>
   */
  OutputConfig?: AigcImageOutputConfig
  /**
   * <p>输入的区域信息。可选值：</p><ul><li>Mainland：中国大陆；</li><li>Oversea：海外；</li><li>OverseaUSWest：海外-美西；</li></ul>
   */
  InputRegion?: string
  /**
   * <p>场景类型。取值如下：</p><li>当 ModelName 为 Hunyuan 时：   3d_panorama 表示全景图；</li><li>当 ModelName 为 Kling 时：   image_expand 表示扩图；</li><li>其他 ModelName 暂不支持。</li>
   */
  SceneType?: string
  /**
   * <p>模型随机种子。</p>
   */
  Seed?: number
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p><ul><li><p>Hunyuan 3.0</p><ul><li>支持自由设置分辨率宽高，宽、高均在 [512, 2048] 像素范围内，宽高乘积 ≤ 1024x1024 像素。示例：<code>{&quot;AdditionalParameters&quot;: &quot;{\&quot;size\&quot;:\&quot;728x1024\&quot;}&quot;}</code></li></ul></li><li><p>OG</p><ul><li>支持自由设置分辨率宽高：<ul><li>计算像素大小，需要被16整除</li><li>总像素数必须至少为655,360，且不得超过 8,294,400</li><li>示例：<code>{&quot;AdditionalParameters&quot;: &quot;{\&quot;size\&quot;:\&quot;728x1024\&quot;}&quot;}</code></li></ul></li><li>支持设置透明图层：<ul><li>示例：<code>{&quot;AdditionalParameters&quot;: &quot;{\&quot;background\&quot;:\&quot;transparent\&quot;}&quot;}</code></li></ul></li></ul></li><li><p>Kling</p><ul><li>支持设置扩图参数，示例：<code>{&quot;AdditionalParameters&quot;:&quot;{\&quot;down_expansion_ratio\&quot;:0.2,\&quot;left_expansion_ratio\&quot;:0.3,\&quot;right_expansion_ratio\&quot;:0.4,\&quot;up_expansion_ratio\&quot;:0.1}}</code><ul><li>通用约束：<ul><li>取值范围：[0, 2]；</li><li>新图片整体面积不得超过原图片的 3 倍；</li><li>可以通过 <code>Prompt</code> 字段传入正向提示词。</li><li>示例说明：<ul><li>up_expansion_ratio：向上扩充范围，基于原图高度的倍数计算。若原图高 20，参数值为 0.1，则原图顶边距离新图顶边为 20 × 0.1 = 2，该区域为扩图范围。</li><li>down_expansion_ratio：向下扩充范围，基于原图高度的倍数计算。若原图高 20，参数值为 0.2，则原图底边距离新图底边为 20 × 0.2 = 4，该区域为扩图范围。</li><li>left_expansion_ratio：向左扩充范围，基于原图宽度的倍数计算。若原图宽 30，参数值为 0.3，则原图左边距离新图左边为 30 × 0.3 = 9，该区域为扩图范围。</li><li>right_expansion_ratio：向右扩充范围，基于原图宽度的倍数计算。若原图宽 30，参数值为 0.4，则原图右边距离新图右边为 30 × 0.4 = 12，该区域为扩图范围。</li></ul></li></ul></li></ul></li></ul></li></ul>
   */
  ExtInfo?: string
}

/**
 * 画面鉴别涉及令人不安全的信息的任务控制参数
 */
export interface TerrorismImgReviewTemplateInfo {
  /**
   * <p>画面鉴别涉及令人不安全的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人不安全的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人不安全的信息的任务。</li>
   */
  Switch: string
  /**
   * <p>画面鉴别涉及令人不安全的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>guns：武器枪支；</li><li>crowd：人群聚集；</li><li>bloody：血腥画面；</li><li>police：警察部队；</li><li>banners：暴恐旗帜；</li><li>militant：武装分子；</li><li>explosion：爆炸火灾；</li><li>terrorists：暴恐人物；</li><li>scenario：暴恐画面。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 80 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * MPS AI媒资任务项
 */
export interface MPSAiMediaItem {
  /**
   * MPS智能处理任务类型，可取值：
<li>AiAnalysis.ClassificationTask：智能分类任务。</li>
<li>AiAnalysis.CoverTask：智能封面任务。</li>
<li>AiAnalysis.TagTask：智能标签任务。</li>
<li>AiAnalysis.FrameTagTask：智能按帧标签任务。</li>
<li>AiAnalysis.HighlightTask：智能高光任务。</li>
<li>AiAnalysis.SegmentTask：智能拆条任务。</li>
<li>AiAnalysis.HeadTailTask：智能片头片尾任务。</li>
<li>AiAnalysis.DescriptionTask：智能摘要任务。</li>
<li>AiAnalysis.HorizontalToVerticalTask：智能横转竖任务。</li>
<li>AiAnalysis.DubbingTask：智能译制任务。</li>
<li>AiAnalysis.VideoRemakeTask：智能去重任务。</li>
<li>AiAnalysis.VideoComprehensionTask：视频理解任务。</li>
<li>SmartSubtitle.AsrFullTextTask：智能语音全文识别任务。</li>
<li>SmartSubtitle.TransTextTask：	翻译结果。</li>
<li>SmartSubtitle.PureSubtitleTransTask：返回纯字幕文件翻译结果。</li>
<li>SmartSubtitle.OcrFullTextTask：智能文字提取字幕任务。</li>
   */
  TaskType?: string
  /**
   * MPS 智能处理任务结果集合
   */
  AiMediaTasks?: Array<MPSAiMediaTask>
}

/**
 * ApplyUpload返回参数结构体
 */
export interface ApplyUploadResponse {
  /**
   * <p>存储桶，用于上传接口 URL 的 bucket_name。</p>
   */
  StorageBucket?: string
  /**
   * <p>存储园区，用于上传接口 Host 的 Region。</p>
   */
  StorageRegion?: string
  /**
   * <p>点播会话，用于确认上传接口的参数 VodSessionKey。</p>
   */
  VodSessionKey?: string
  /**
   * <p>媒体存储路径，用于上传接口存储媒体的对象键（Key）。</p>
   */
  MediaStoragePath?: string
  /**
   * <p>封面存储路径，用于上传接口存储封面的对象键（Key）。</p>
   */
  CoverStoragePath?: string
  /**
   * <p>临时凭证，用于上传接口的权限验证。</p>
   */
  TempCertificate?: TempCertificate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReviewAudioVideo返回参数结构体
 */
export interface ReviewAudioVideoResponse {
  /**
   * 任务 ID
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteClass请求参数结构体
 */
export interface DeleteClassRequest {
  /**
   * 分类 ID
   */
  ClassId: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 文本鉴别涉及令人不安全的信息的任务控制参数
 */
export interface TerrorismOcrReviewTemplateInfo {
  /**
   * 文本鉴别涉及令人不安全的信息的任务开关，可选值：
<li>ON：开启文本鉴别涉及令人不安全的信息的任务；</li>
<li>OFF：关闭文本鉴别涉及令人不安全的信息的任务。</li>
   */
  Switch: string
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * DescribeTranscodeTemplates请求参数结构体
 */
export interface DescribeTranscodeTemplatesRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
   * 极速高清过滤条件，用于过滤普通转码或极速高清转码模板，可选值：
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
   * 增强类型，可选值：
<li>VideoEnhance（仅视频增强）</li>
<li>AudioEnhance（仅音频增强）</li>
<li>AudioVideoEnhance（音视频增强）</li>
<li>AnyEnhance（包括仅视频增强、仅音频增强、音视频增强）</li>
<li>None（非增强）</li>
   */
  EnhanceType?: string
  /**
   * 增强场景配置，可选值： <li>common（通用），通用增强参数，适用于各种视频类型的基础优化参数，提升整体画质。</li> <li>AIGC，整体分辨率提升，利用AI技术提升视频整体分辨率，增强画面清晰度。</li> <li>short_play（短剧），增强面部与字幕细节，突出人物面部表情细节和字幕清晰度，提升观剧体验。</li> <li>short_video（短视频），优化复杂多样的画质问题，针对短视频的复杂场景，优化画质，解决多种视觉问题。</li> <li>game（游戏视频），修复运动模糊，提升细节，重点提升游戏细节清晰度，恢复运动模糊区域，使游戏画面内容更清晰，更丰富。</li> <li>HD_movie_series（超高清影视剧），获得超高清流畅效果，针对广电/OTT超高清视频的诉求，生成4K 60fps HDR的超高清标准视频。支持广电场景格式标准要求。</li> <li>LQ_material（低清素材/老片修复），整体分辨率提升，针对老旧视频由于拍摄年代较久存在的分辨率不足、模糊失真、划痕损伤和色温等问题进行专门优化。</li> <li>lecture（秀场/电商/大会/讲座），美化提升面部效果，针对秀场/电商/大会/讲座等存在人物进行讲解的场景，进行人脸区域、噪声消除、毛刺处理的专门优化。</li>
   */
  EnhanceScenarioType?: string
}

/**
 * 图片异步处理任务的输出媒体文件配置。
 */
export interface ProcessImageAsyncOutputConfig {
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * 音画质重生任务输出
 */
export interface QualityEnhanceTaskOutput {
  /**
   * 文件类型，例如 mp4、flv 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * 审核模板详情
 */
export interface ReviewTemplate {
  /**
   * 审核模板唯一标签。
   */
  Definition?: number
  /**
   * 模板名称。
   */
  Name?: string
  /**
   * 模板描述信息。
   */
  Comment?: string
  /**
   * 模板类型，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 需要返回的违规标签列表。
   */
  Labels?: Array<string>
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * DescribeCurrentPlaylist请求参数结构体
 */
export interface DescribeCurrentPlaylistRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>轮播播单唯一标识。</p>
   */
  RoundPlayId: string
  /**
   * <p>返回的播放列表的长度。最大10，默认值为5。</p>
   */
  Limit?: number
}

/**
 * 视频深度估计任务的输入信息。
 */
export interface VideoDepthEstimationInput {
  /**
   * <p>输入视频的 URL，支持以下三种形式：</p><li>以 <code>http://</code> 或 <code>https://</code> 开头的网络地址；</li><li><code>vod://</code> 开头的点播媒体文件 ID，例如 <code>vod://5285890815916760123</code>；</li><li><code>data:video/&lt;ext&gt;;base64,</code> 开头的 base64 编码视频数据。</li>
   */
  Url?: string
  /**
   * <p>输入视频的媒体文件 ID，仅当 Url 以 <code>vod://</code> 开头时有值。</p>
   */
  FileId?: string
}

/**
 * FastEditMedia请求参数结构体
 */
export interface FastEditMediaRequest {
  /**
   * 输入的媒体文件信息。最多支持传入100个媒体。
   */
  FileInfos: Array<FastEditMediaFileInfo>
  /**
   * ClipMode 用来表示剪辑时间点落在一个 TS 分片中间时，是否包含这个分片。共有两种取值： <li>StartInclusiveEndInclusive：当剪辑起始时间点和结束时间点落在一个分片的中间时，都会包含这个分片；</li> <li>StartInclusiveEndExclusive：当起始时间点落在一个分片的中间时，会包含这个分片；而当结束时间点落在一个分片的中间时，不会包含这个分片。</li> 不填时，默认为 StartInclusiveEndInclusive。
   */
  ClipMode?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 域名 QUIC 配置信息
 */
export interface DomainQUICConfig {
  /**
   * QUIC 配置状态，可选值：
<li>Enabled: 启用；</li>
<li>Disabled: 禁用。</li>
   */
  Status: string
}

/**
 * 智能擦除模板隐私保护配置
 */
export interface MPSSmartErasePrivacyConfig {
  /**
   * <p>隐私保护擦除方式。</p><p>枚举值：</p><ul><li>blur： 模糊</li><li>mosaic： 马赛克</li></ul>
   */
  PrivacyModel: string
  /**
   * <p>隐私保护目标，（在API Explorer上使用时无需传入数组，添加相应项并填入对应值即可）。</p><p>枚举值：</p><ul><li>face： 人脸</li><li>plate： 车牌</li></ul>
   */
  PrivacyTargets: Array<string>
}

/**
 * CreateRebuildMediaTemplate请求参数结构体
 */
export interface CreateRebuildMediaTemplateRequest {
  /**
   * 输出文件封装格式，可选值：mp4、flv、hls。
   */
  Container: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质重生模板名称。
   */
  Name?: string
  /**
   * 模板描述。
   */
  Comment?: string
  /**
   * <p>音画质重生视频控制信息。</p>
   */
  RebuildVideoInfo?: RebuildVideoInfo
  /**
   * <p>音画质重生音频控制信息。</p>
   */
  RebuildAudioInfo?: RebuildAudioInfo
  /**
   * 输出目标视频控制信息。
   */
  TargetVideoInfo?: RebuildMediaTargetVideoStream
  /**
   * 输出目标音频控制信息。
   */
  TargetAudioInfo?: RebuildMediaTargetAudioStream
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveAudio?: string
}

/**
 * CloneVoiceAsync返回参数结构体
 */
export interface CloneVoiceAsyncResponse {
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
 * 单个图片处理操作。
 */
export interface ImageOperation {
  /**
   * 图片处理类型。可选类型有：
<li>Scale : 图片缩略处理；</li>
<li>CenterCut : 图片裁剪处理；</li>
<li>Blur : 图片模糊处理。</li>
   */
  Type: string
  /**
   * 图片缩略处理，仅当 Type 为 Scale 时有效。
   */
  Scale?: ImageScale
  /**
   * 图片裁剪处理，仅当 Type 为 CenterCut 时有效。
   */
  CenterCut?: ImageCenterCut
  /**
   * 图片模糊处理，仅当 Type 为 Blur 时有效。
   */
  Blur?: ImageBlur
}

/**
 * 转自适应码流子流信息。
 */
export interface MediaSubStreamInfoItem {
  /**
   * 子流类型，取值范围：
<li>audio：纯音频；</li>
<li>video：视频（可能包含音频流）。</li>
   */
  Type?: string
  /**
   * 当子流为视频流时，视频画面宽度，单位：px。
   */
  Width?: number
  /**
   * 当子流为视频流时，视频画面高度，单位：px。
   */
  Height?: number
  /**
   * 子流媒体文件大小，单位：Byte。
<font color=red>注意：</font>在 2023-02-09T16:00:00Z 前处理生成的自适应码流文件此字段为0。
   */
  Size?: number
}

/**
 * 视频画面马赛克检测的控制参数。
 */
export interface MosaicConfigureInfoForUpdate {
  /**
   * 视频画面马赛克检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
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
 * 指定时间点截图模板详情
 */
export interface SnapshotByTimeOffsetTemplate {
  /**
   * 指定时间点截图模板唯一标识。
   */
  Definition: number
  /**
   * 模板类型，取值范围：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type: string
  /**
   * 指定时间点截图模板名称。
   */
  Name: string
  /**
   * 模板描述信息。
   */
  Comment: string
  /**
   * 截图宽度（或长边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Width: number
  /**
   * 截图高度（或短边）的最大值，取值范围：0 和 [128, 4096]，单位：px。
<li>当 Width、Height 均为 0，则分辨率同源；</li>
<li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li>
<li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li>
<li>当 Width、Height 均非 0，则分辨率按用户指定。</li>
默认值：0。
   */
  Height: number
  /**
   * 分辨率自适应，可选值：
<li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li>
<li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>
默认值：open。
   */
  ResolutionAdaptive: string
  /**
   * 图片格式。
   */
  Format: string
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime: string
  /**
   * 填充方式，当截图配置宽高参数与原始视频的宽高比不一致时，对截图的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
<li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li>
<li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>
默认值：black 。
   */
  FillType: string
}

/**
 * DescribeRoundPlays返回参数结构体
 */
export interface DescribeRoundPlaysResponse {
  /**
   * <p>符合过滤条件的轮播播单总数。已经废弃，分批次查询请请使用 ScrollToken 参数。</p>
   * @deprecated
   */
  TotalCount?: number
  /**
   * <p>轮播播单详情列表。</p>
   */
  RoundPlaySet?: Array<RoundPlayInfo>
  /**
   * <p>翻页标识，当请求未返回所有数据，该字段表示下一条记录的 ID。当该字段为空，说明已无更多数据。</p>
   */
  ScrollToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 人脸识别任务控制参数
 */
export interface FaceConfigureInfo {
  /**
   * <p>人脸识别任务开关，可选值：</p><li>ON：开启智能人脸识别任务；</li><li>OFF：关闭智能人脸识别任务。</li>
   */
  Switch: string
  /**
   * <p>人脸识别过滤分数，当识别结果达到该分数以上，返回识别结果。默认 95 分。取值范围：0 - 100。</p>
   */
  Score?: number
  /**
   * <p>默认人物过滤标签，指定需要返回的默认人物的标签。如果未填或者为空，则全部默认人物结果都返回。标签可选值：</p><li>entertainment：娱乐明星；</li><li>sport：体育明星；</li><li>politician：相关人物。</li>
   */
  DefaultLibraryLabelSet?: Array<string>
  /**
   * <p>用户自定义人物过滤标签，指定需要返回的用户自定义人物的标签。如果未填或者为空，则全部自定义人物结果都返回。<br>标签个数最多 100 个，每个标签长度最多 16 个字符。</p>
   */
  UserDefineLibraryLabelSet?: Array<string>
  /**
   * <p>人物库选择，可选值：</p><li>Default：使用默认人物库；</li><li>UserDefine：使用用户自定义人物库。</li><li>All：同时使用默认人物库和用户自定义人物库。</li>默认值：All，使用系统默认人物库及用户自定义人物库。
   */
  FaceLibrary?: string
}

/**
 * 图像旋转、翻转等操作
 */
export interface ImageTransform {
  /**
   * 类型，取值有：
<li> Rotate：图像旋转。</li>
<li> Flip：图像翻转。</li>
   */
  Type: string
  /**
   * 图像以中心点为原点进行旋转的角度，取值范围0~360。当 Type = Rotate 时有效。
   */
  RotateAngle?: number
  /**
   * 图像翻转动作，取值有：
<li>Horizental：水平翻转，即左右镜像。</li>
<li>Vertical：垂直翻转，即上下镜像。</li>
当 Type = Flip 时有效。
   */
  Flip?: string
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * AIGC 视频转绘任务的输出信息。
 */
export interface AigcVideoRedrawTaskOutput {
  /**
   * <p>AIGC 视频转绘任务的输出文件信息。</p>
   */
  FileInfo?: AigcVideoRedrawOutputFileInfo
}

/**
 * 获取文件属性任务输出
 */
export interface DescribeFileAttributesTaskOutput {
  /**
   * 媒体文件的 Md5 值。
   */
  Md5?: string
  /**
   * 媒体文件的 Sha1 值。
   */
  Sha1?: string
}

/**
 * RemoveWatermark请求参数结构体
 */
export interface RemoveWatermarkRequest {
  /**
   * 媒体文件 ID 。
   */
  FileId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务流的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 该字段已无效。
   * @deprecated
   */
  TasksNotifyMode?: string
}

/**
 * 第三方DRM厂商加密信息。
 */
export interface SPEKEDrm {
  /**
   * <p>资源标记，该字段内容为用户自定义； 支持1-128个字符的数字、字母、下划线(_)、中划线(-)。 该字段对应Speke请求中的cid字段。 注：不同DRM厂商对该字段的限制有所区别（如：华曦达不支持该字段带_），具体规则请与DRM厂商进行确认。</p>
   */
  ResourceId: string
  /**
   * <p>DRM厂商访问地址，该字段内容从DRM厂商获取。注: 不同DRM厂商对子流的数量限制不一样，如 PallyCon 限制不能超过5条子流，DRMtoday厂商最多仅支持9条子流加密</p>
   */
  KeyServerUrl: string
  /**
   * <p>加密初始化向量(十六进制32字节字符串)，该字段内容为用户自定义。</p>
   */
  Vector: string
  /**
   * <p>加密方式，可选值：<br>cbcs：PlayReady，Widevine，FairPlay，Widevine+FairPlay，Widevine+PlayReady，PlayReady+FairPlay，Widevine+PlayReady+FairPlay支持；<br>cenc：PlayReady，Widevine，Widevine+PlayReady支持；<br>若不填FairPlay 默认cbcs；<br>PlayReady，Widevine 默认cenc；<br>Widevine+FairPlay，PlayReady+FairPlay，Widevine+PlayReady+FairPlay默认cbcs；<br>Widevine+PlayReady默认cenc；</p>
   */
  EncryptionMethod?: string
  /**
   * <p>子流加密规则，默认 preset0<br>preset0：全部子流使用同一个key加密；<br>preset1：每个子流使用不同的key加密；</p>
   */
  EncryptionPreset?: string
  /**
   * <p>DRM厂商请求方式。</p><p>枚举值：</p><ul><li>POST： 大多数DRM厂商使用POST方式请求。</li><li>GET： 部分DRM厂商支持GET方式请求。使用该种方式请求时，需要在KeyServerUrl字段带上各项请求信息。</li></ul><p>默认值：POST</p>
   */
  KeyAcquireMode?: string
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
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
}

/**
 * ModifyAigcQuota请求参数结构体
 */
export interface ModifyAigcQuotaRequest {
  /**
   * <p><strong>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</strong></p>
   */
  SubAppId: number
  /**
   * <p>配额类型</p><p>枚举值：</p><ul><li>Image： AIGC 生图任务</li><li>Video： AIGC 生视频任务</li><li>Text： AIGC 生文任务</li></ul>
   */
  QuotaType: string
  /**
   * <p>任务的配额数。</p><p>单位：张/秒/token数。</p><ul><li>当 QuotaType 为 Image 时，单位为张；</li><li>当 QuotaType 为 Video 时，单位为秒；</li><li>当 QuotaType 为 Text 时，单位为 token 数。</li></ul>
   */
  QuotaLimit: number
  /**
   * <p>仅当QuotaType=Text时有效，用于选择需要进行配额限制ApiToken</p>
   */
  ApiToken?: string
  /**
   * <p>配额重置周期。</p><p>枚举值：</p><ul><li>Day： 每天重置。</li><li>Month： 每月指定日期重置。</li><li>Total： 永不重置，QuotaLimit参数即为总额度。</li></ul>
   */
  QuotaPeriod?: string
  /**
   * <p>每月配额的重置日期，仅QuotaPeriod=Month时有效。</p><p>如果当月无所选日期时，顺延至次月 1 日 00:00 重置。</p>
   */
  ResetDay?: number
  /**
   * <p>是否开启按单个模型设置配额</p><p>枚举值：</p><ul><li>ON： 打开</li><li>OFF： 关闭</li></ul>
   */
  ModelQuotaSwitch?: string
  /**
   * <p>按单个模型设置的配额，仅ModelQuotaSwitch=ON时有效。</p>
   */
  ModelQuotas?: Array<AigcModelQuota>
}

/**
 * 音画质重生任务
 */
export interface RebuildMediaTask {
  /**
   * 任务 ID。
   */
  TaskId?: string
  /**
   * 任务流状态，取值：
<li>PROCESSING：处理中；</li>
<li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 音画质重生任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 音画质重生任务的输入。
   */
  Input?: RebuildMediaTaskInput
  /**
   * 音画质重生任务的输出。
   */
  Output?: RebuildMediaTaskOutput
  /**
   * 音画质重生输出视频的元信息。
   */
  MetaData?: MediaMetaData
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * DescribeVoices返回参数结构体
 */
export interface DescribeVoicesResponse {
  /**
   * <p>可用音色列表</p>
   */
  Voices?: Array<VoiceInfo>
  /**
   * <p>可用音色总数</p>
   */
  TotalCount?: number
  /**
   * <p>可用音色槽位信息</p>
   */
  VoiceSlot?: VoiceSlotInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ConfirmEvents返回参数结构体
 */
export interface ConfirmEventsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAigcApiToken返回参数结构体
 */
export interface CreateAigcApiTokenResponse {
  /**
   * API的Token
   */
  ApiToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeReviewTemplates返回参数结构体
 */
export interface DescribeReviewTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 审核模板详情列表。
   */
  ReviewTemplateSet?: Array<ReviewTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频降噪控制参数
 */
export interface VideoDenoiseInfo {
  /**
   * 视频降噪控制开关，可选值：
<li>ON：开启视频降噪；</li>
<li>OFF：关闭视频降噪。</li>
   */
  Switch: string
  /**
   * 视频降噪类型，仅当视频降噪控制开关为 ON 时有效，可选值：
<li>weak：轻视频降噪；</li>
<li>strong：强视频降噪。</li>
默认值：weak。
   */
  Type?: string
}

/**
 * DescribeLicenseUsageData请求参数结构体
 */
export interface DescribeLicenseUsageDataRequest {
  /**
   * 起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 结束日期，需大于等于起始日期。使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  EndTime: string
  /**
   * License 类型，默认为 CommercialDRMLicense 。目前支持的 License 类型包括：
<li> CommercialDRMLicense: 商业级 DRM License</li>
   */
  LicenseType?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * AIGC生文明细
 */
export interface AigcTextDetail {
  /**
   * <p>每页条数</p>
   */
  PageSize?: number
  /**
   * <p>上一页响应中返回的 scroll_token,用于翻下一页</p>
   */
  ScrollToken?: string
  /**
   * <p>生文详细数据</p>
   */
  Data?: Array<AigcTextDetailData>
}

/**
 * 音画质重生视频控制信息。
 */
export interface RebuildVideoInfo {
  /**
   * 画质修复控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RepairInfo?: RepairInfo
  /**
   * 智能插帧控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoFrameInterpolationInfo?: VideoFrameInterpolationInfo
  /**
   * 画面超分控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SuperResolutionInfo?: SuperResolutionInfo
  /**
   * 高动态范围类型控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  HDRInfo?: HDRInfo
  /**
   * 视频降噪控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoDenoiseInfo?: VideoDenoiseInfo
  /**
   * 色彩增强控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColorInfo?: ColorEnhanceInfo
  /**
   * 细节增强控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SharpInfo?: SharpEnhanceInfo
  /**
   * 人脸增强控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FaceInfo?: FaceEnhanceInfo
  /**
   * 低光照控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LowLightInfo?: LowLightEnhanceInfo
  /**
   * 去划痕控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScratchRepairInfo?: ScratchRepairInfo
  /**
   * 去伪影控制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ArtifactRepairInfo?: ArtifactRepairInfo
}

/**
 * 转码信息
 */
export interface MediaTranscodeItem {
  /**
   * <p>转码后的视频文件地址。</p>
   */
  Url?: string
  /**
   * <p>转码规格 ID，参见<a href="https://cloud.tencent.com/document/product/266/33476">转码参数模板</a>。<br><font color="red">注意：取值 0 表示原始文件。</font></p>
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
   * <p>媒体文件总大小，单位：字节。</p><li>当媒体文件为 HLS 时，大小是 m3u8 和 ts 文件大小的总和。</li>
   */
  Size?: number
  /**
   * <p>视频时长，单位：秒。</p>
   */
  Duration?: number
  /**
   * <p>视频的 md5 值。</p>
   */
  Md5?: string
  /**
   * <p>容器类型，例如 m4a，mp4 等。</p>
   */
  Container?: string
  /**
   * <p>视频流信息。</p>
   */
  VideoStreamSet?: Array<MediaVideoStreamItem>
  /**
   * <p>音频流信息。</p>
   */
  AudioStreamSet?: Array<MediaAudioStreamItem>
  /**
   * <p>数字水印类型。可选值：</p><li>Trace 表示经过溯源水印处理；</li><li>CopyRight 表示经过版权水印处理；</li><li>None 表示没有经过数字水印处理。</li>
   */
  DigitalWatermarkType?: string
  /**
   * <p>版权信息。</p>
   */
  CopyRightWatermarkText?: string
  /**
   * <p>数字水印模板id。</p>
   */
  BlindWatermarkDefinition?: number
  /**
   * <p>转码生成的新FileId，请求开启独立媒资输出时有效。</p>
   */
  FileId?: string
}

/**
 * CLS 日志集信息
 */
export interface CLSLogsetInfo {
  /**
   * 日志集 ID。
   */
  LogsetId?: string
  /**
   * 日志集名。
   */
  LogsetName?: string
}

/**
 * 爆款复刻任务信息。
 */
export interface CloneViralTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>爆款复制任务输入信息。</p>
   */
  Input?: CloneViralTaskInput
  /**
   * <p>爆款复制任务输出信息。</p>
   */
  Output?: CloneViralTaskOutput
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
}

/**
 * DescribePersonSamples返回参数结构体
 */
export interface DescribePersonSamplesResponse {
  /**
   * <p>符合条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>人物信息。</p>
   */
  PersonSet?: Array<AiSamplePerson>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提取版权水印输出信息
 */
export interface ExtractCopyRightWatermarkTaskOutput {
  /**
   * 版权信息。
   */
  Text?: string
}

/**
 * 用于AIGC音频生成的参考视频素材。
 */
export interface AigcAudioReferenceVideoInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>视频文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。</p>
   */
  FileId?: string
  /**
   * <p>参考视频URL，需要外网可访问。当 Type 取值为 Url 时，本参数有效。</p>
   */
  Url?: string
}

/**
 * 图片对象擦除蒙版配置
 */
export interface ImageMaskInfo {
  /**
   * <p>输入的文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li>  <li>Base64：图片或视频转换的Base64字符串；</li></p>
   */
  Type?: string
  /**
   * <p>图片文件的媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。<br>说明：</p><ol><li>推荐使用小于7M的图片；</li><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。<br>说明：</p><ol><li>推荐使用小于7M的图片；</li><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol>
   */
  Url?: string
  /**
   * <p>可访问的文件 Base64。当 Type 取值为 Base64 时，本参数有效。说明：</p><ol><li>所有文件的文件大小总和不能超过 7 MB，避免转为 Base64 后超出云 API 的 10 MB包大小上限；</li><li>图片格式应为：jpeg，jpg, png, webp；</li><li>不要有data:image/jpeg;base64,之类的前缀。</li></ol>
   */
  Base64?: string
}

/**
 * DescribeVodDomains请求参数结构体
 */
export interface DescribeVodDomainsRequest {
  /**
   * <p>域名列表。当该字段不填时，则默认列出所有域名信息。本字段限制如下：</p><li>域名个数最大为 20。</li>
   */
  Domains?: Array<string>
  /**
   * 分页拉取的最大返回结果数。默认值：20。
   */
  Limit?: number
  /**
   * 分页拉取的起始偏移量。默认值：0。
   */
  Offset?: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 鉴别涉及令人反感的信息的任务控制参数
 */
export interface PornConfigureInfo {
  /**
   * 画面鉴别涉及令人反感的信息的控制参数。
   */
  ImgReviewInfo?: PornImgReviewTemplateInfo
  /**
   * 语音鉴别涉及令人反感的信息的控制参数。
   */
  AsrReviewInfo?: PornAsrReviewTemplateInfo
  /**
   * 文本鉴别涉及令人反感的信息的控制参数。
   */
  OcrReviewInfo?: PornOcrReviewTemplateInfo
}

/**
 * 物体识别结果片段。
 */
export interface AiRecognitionTaskObjectSeqmentItem {
  /**
   * <p>识别片段起始的偏移时间，单位：秒。</p>
   */
  StartTimeOffset: number
  /**
   * <p>识别片段终止的偏移时间，单位：秒。</p>
   */
  EndTimeOffset: number
  /**
   * <p>识别片段置信度。取值：0~100。</p>
   */
  Confidence: number
  /**
   * <p>识别结果的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。</p>
   */
  AreaCoordSet: Array<number | bigint>
}

/**
 * SplitMedia返回参数结构体
 */
export interface SplitMediaResponse {
  /**
   * 视频拆条的任务 ID，可以通过该 ID 查询拆条任务（任务类型为 SplitMedia）的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
   */
  Type?: string
}

/**
 * RestoreMedia请求参数结构体
 */
export interface RestoreMediaRequest {
  /**
   * 媒体文件唯一标识列表，最大长度：100。
   */
  FileIds: Array<string>
  /**
   * 解冻出的临时媒体文件的可访问持续时长，必须大于0，单位为“天”。
   */
  RestoreDay: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 解冻模式。当媒体文件当前的存储类型为归档存储时，有以下取值：
<li>极速模式：Expedited，解冻任务在5分钟后完成。</li>
<li>标准模式：Standard，解冻任务在5小时后完成 。</li>
<li>批量模式：Bulk，解冻任务在12小时后完成。</li>
当媒体文件的存储类型为深度归档存储时，有以下取值：
<li>标准模式：Standard，解冻任务在24小时后完成。</li>
<li>批量模式：Bulk，解冻任务在48小时后完成。</li>
   */
  RestoreTier?: string
}

/**
 * PullEvents请求参数结构体
 */
export interface PullEventsRequest {
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>

   */
  SubAppId?: number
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 物体识别任务输入信息。
   */
  Input?: AiRecognitionTaskObjectResultInput
  /**
   * 物体识别任务输出信息。
   */
  Output?: AiRecognitionTaskObjectResultOutput
  /**
   * 物体识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 物体识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 物体识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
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
   * 音视频内容分析模板详情列表。
   */
  AIAnalysisTemplateSet?: Array<AIAnalysisTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface CreateSnapshotByTimeOffsetTemplateRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>指定时间点截图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>截图宽度（或长边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Width?: number
  /**
   * <p>截图高度（或短边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>图片格式，取值为 jpg、png 和 webp。默认为 jpg。</p>
   */
  Format?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
}

/**
 * DescribeQualityInspectTemplates返回参数结构体
 */
export interface DescribeQualityInspectTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 音画质检测模板详情列表。
   */
  QualityInspectTemplateSet?: Array<QualityInspectTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 大模型解析分段摘要解析配置
 */
export interface LLMComprehendSummaryForUpdate {
  /**
   * 分段摘要任务开关，可选值：
- ON：开启分段摘要任务；
- OFF：关闭分段摘要任
   */
  Switch?: string
  /**
   * 扩展参数，其值为序列化的 json字符串。可参考[扩展参数说明](/document/product/862/104493#note)
   */
  ExtendedParameter?: string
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
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   */
  Output?: AiRecognitionTaskAsrWordsResultOutput
  /**
   * 语音关键词识别任务进度，取值范围 [0-100] 。
   */
  Progress?: number
  /**
   * 语音关键词识别任务开始执行的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  BeginProcessTime?: string
  /**
   * 语音关键词识别任务执行完毕的时间，采用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  FinishTime?: string
}

/**
 * CreateSubAppId请求参数结构体
 */
export interface CreateSubAppIdRequest {
  /**
   * <p>应用名称，长度限制：40个字符。</p>
   */
  Name: string
  /**
   * <p>应用简介，长度限制： 300个字符。不填则应用简介默认为空。</p>
   */
  Description?: string
  /**
   * <p>应用类型， 取值有：<li>AllInOne：一体化；</li><li>Professional：专业版。</li>默认值为 AllInOne。</p>
   */
  Type?: string
  /**
   * <p>此应用的模式，可选值为：</p><ul><li>fileid：仅FileID模式</li><li>fileid+path：FileID &amp; Path模式<br>留空时默认选择仅FileID模式</li></ul>
   */
  Mode?: string
  /**
   * <p>Mode是仅fileid时，用于设置默认存储地域，可选。<br>Mode是fileid+path时，用于指定存储地域，必填。</p><p>取值参考：<a href="https://cloud.tencent.com/document/product/266/9760">已支持地域列表</a></p>
   */
  StorageRegion?: string
  /**
   * <p>此应用需要绑定的tag</p>
   */
  Tags?: Array<ResourceTag>
}

/**
 * DescribeProcedureTemplates返回参数结构体
 */
export interface DescribeProcedureTemplatesResponse {
  /**
   * <p>符合过滤条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>任务流模板详情列表。</p>
   */
  ProcedureTemplateSet?: Array<ProcedureTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SearchMedia请求参数结构体
 */
export interface SearchMediaRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>文件 ID 集合，匹配集合中的任意元素。</p><li>数组长度限制：10。</li><li>单个 ID 长度限制：40个字符。</li>
   */
  FileIds?: Array<string>
  /**
   * <p>文件名集合，模糊匹配媒体文件的文件名，匹配度越高，排序越优先。</p><li>单个文件名长度限制：100个字符。</li><li>数组长度限制：10。</li>
   */
  Names?: Array<string>
  /**
   * <p>文件名前缀，前缀匹配媒体文件的文件名。</p><li>单个文件名前缀长度限制：100个字符。</li><li>数组长度限制：10。</li>
   */
  NamePrefixes?: Array<string>
  /**
   * <p>文件描述集合，模糊匹配媒体文件的描述，匹配度越高，排序越优先。</p><li>单个描述长度限制：100个字符。</li><li>数组长度限制：10。</li>
   */
  Descriptions?: Array<string>
  /**
   * <p>分类 ID 集合，匹配集合指定 ID 的分类及其所有子类。</p><li>数组长度限制：10。</li>
   */
  ClassIds?: Array<number | bigint>
  /**
   * <p>标签集合，匹配集合中任意元素。</p><li>单个标签长度限制：32个字符。</li><li>数组长度限制：16。</li>
   */
  Tags?: Array<string>
  /**
   * <p>文件类型。匹配集合中的任意元素：</p><li>Video: 视频文件</li><li>Audio: 音频文件</li><li>Image: 图片文件</li>
   */
  Categories?: Array<string>
  /**
   * <p>媒体文件来源集合，来源取值参见 <a href="https://cloud.tencent.com/document/product/266/31773#MediaSourceData">SourceType</a>。</p><li>数组长度限制：10。</li>
   */
  SourceTypes?: Array<string>
  /**
   * <p>推流直播码集合。匹配集合中的任意元素。</p><li>数组长度限制：10。</li>
   */
  StreamIds?: Array<string>
  /**
   * <p>匹配创建时间在此时间段内的文件。</p><li>包含所指定的头尾时间点。</li>
   */
  CreateTime?: TimeRange
  /**
   * <p>匹配过期时间在此时间段内的文件，无法检索到已过期文件。</p><li>包含所指定的头尾时间点。</li>
   */
  ExpireTime?: TimeRange
  /**
   * <p>媒体文件存储地区，如 ap-chongqing，参见<a href="https://cloud.tencent.com/document/product/266/9760#.E5.B7.B2.E6.94.AF.E6.8C.81.E5.9C.B0.E5.9F.9F.E5.88.97.E8.A1.A8">地域列表</a>。</p><li>单个存储地区长度限制：20个字符。</li><li>数组长度限制：20。</li>
   */
  StorageRegions?: Array<string>
  /**
   * <p>存储类型数组。可选值有：</p><li> STANDARD：标准存储。</li><li> STANDARD_IA：低频存储。</li><li> ARCHIVE：归档存储。</li><li> DEEP_ARCHIVE：深度归档存储。</li>
   */
  StorageClasses?: Array<string>
  /**
   * <p>媒体文件封装格式集合，匹配集合中任意元素。</p><li>数组长度限制：10。</li>
   */
  MediaTypes?: Array<string>
  /**
   * <p>媒体文件状态，匹配集合中任意元素。</p><li> Normal：正常；</li><li> SystemForbidden：平台封禁；</li><li> Forbidden：主动封禁。</li>
   */
  Status?: Array<string>
  /**
   * <p>媒体文件审核结果，匹配集合中任意元素。</p><li> pass：审核通过；</li><li> review：疑似违规，建议复审；</li><li> block：确认违规，建议封禁；</li><li> notModerated：未审核。</li>
   */
  ReviewResults?: Array<string>
  /**
   * <p>TRTC 应用 ID 集合。匹配集合中的任意元素。</p><li>数组长度限制：10。</li>
   */
  TrtcSdkAppIds?: Array<number | bigint>
  /**
   * <p>TRTC 房间 ID 集合。匹配集合中的任意元素。</p><li>单个房间 ID 长度限制：64个字符；</li><li>数组长度限制：10。</li>
   */
  TrtcRoomIds?: Array<string>
  /**
   * <p>指定所有媒体文件需要返回的信息，可同时指定多个信息，N 从 0 开始递增。如果未填写该字段，默认返回所有信息。选项有：</p><li>basicInfo（视频基础信息）。</li><li>metaData（视频元信息）。</li><li>transcodeInfo（视频转码结果信息）。</li><li>animatedGraphicsInfo（视频转动图结果信息）。</li><li>imageSpriteInfo（视频雪碧图信息）。</li><li>snapshotByTimeOffsetInfo（视频指定时间点截图信息）。</li><li>sampleSnapshotInfo（采样截图信息）。</li><li>keyFrameDescInfo（打点信息）。</li><li>adaptiveDynamicStreamingInfo（转自适应码流信息）。</li><li>miniProgramReviewInfo（小程序审核信息）。</li>
   */
  Filters?: Array<string>
  /**
   * <p>排序方式。</p><li>Sort.Field 可选 CreateTime 。</li><li>当 Text、 Names 或 Descriptions 不为空时，Sort.Field 字段无效， 搜索结果将以匹配度排序。</li>
   */
  Sort?: SortBy
  /**
   * <div id="p_offset">分页返回的起始偏移量，默认值：0。将返回第 Offset 到第 Offset+Limit-1 条。<li>取值范围：Offset + Limit 不超过5000。（参见：<a href="#maxResultsDesc">接口返回结果数限制</a>）</li></div>
   */
  Offset?: number
  /**
   * <div id="p_limit">分页返回的记录条数，默认值：10。将返回第 Offset 到第 Offset+Limit-1 条。<li>取值范围：Offset + Limit 不超过5000。（参见：<a href="#maxResultsDesc">接口返回结果数限制</a>）</li></div>
   */
  Limit?: number
  /**
   * <p>（不推荐：应使用 Names、NamePrefixes 或 Descriptions 替代）<br>搜索文本，模糊匹配媒体文件名称或描述信息，匹配项越多，匹配度越高，排序越优先。长度限制：64个字符。</p>
   */
  Text?: string
  /**
   * <p>（不推荐：应使用 SourceTypes 替代）<br>媒体文件来源，来源取值参见 <a href="https://cloud.tencent.com/document/product/266/31773#MediaSourceData">SourceType</a>。</p>
   */
  SourceType?: string
  /**
   * <p>（不推荐：应使用 StreamIds 替代）<br>推流直播码。</p>
   */
  StreamId?: string
  /**
   * <p>（不推荐：应使用 CreateTime 替代）<br>创建时间的开始时间。</p><li>大于等于开始时间。</li><li>当 CreateTime.After 也存在时，将优先使用 CreateTime.After。</li><li>格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。</li>
   */
  StartTime?: string
  /**
   * <p>（不推荐：应使用 CreateTime 替代）<br>创建时间的结束时间。</p><li>小于结束时间。</li><li>当 CreateTime.Before 也存在时，将优先使用 CreateTime.Before。</li><li>格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。</li>
   */
  EndTime?: string
  /**
   * <p>该字段已无效。</p>
   */
  Vids?: Array<string>
  /**
   * <p>该字段已无效。</p>
   */
  Vid?: string
  /**
   * <p>直播推流Domain，当媒资来源是直播录制时有效。</p>
   */
  StreamDomains?: Array<string>
  /**
   * <p>直播推流Path，当媒资来源是直播录制时有效。</p>
   */
  StreamPaths?: Array<string>
  /**
   * <p>知识库ID，匹配集合中任意元素。</p>
   */
  KnowledgeBases?: Array<string>
}

/**
 * 画面动态范围信息。
 */
export interface DynamicRangeInfo {
  /**
   * <p>画面动态范围信息。</p><p>枚举值：</p><ul><li>SDR： Standard Dynamic Range 标准动态范围</li><li>HDR： High Dynamic Range 高动态范围</li><li>Unknown： 无法判定视频的动态范围，例如未探测到可识别的 HDR/SDR 属性或探测失败</li></ul>
   */
  Type?: string
  /**
   * <p>高动态范围类型，当 Type 为 HDR 时有效。目前支持的可取值：</p><li>hdr10：表示 hdr10 标准；</li><li>hlg：表示 hlg 标准。</li>
   */
  HDRType?: string
}

/**
 * CreateSampleSnapshotTemplate请求参数结构体
 */
export interface CreateSampleSnapshotTemplateRequest {
  /**
   * <p>采样截图类型，取值：</p><li>Percent：按百分比。</li><li>Time：按时间间隔。</li>
   */
  SampleType: string
  /**
   * <p>采样间隔。</p><li>当 SampleType 为 Percent 时，指定采样间隔的百分比。</li><li>当 SampleType 为 Time 时，指定采样间隔的时间，单位为秒。</li>
   */
  SampleInterval: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>采样截图模板名称，长度限制：64 个字符。</p>
   */
  Name?: string
  /**
   * <p>截图宽度（或长边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Width?: number
  /**
   * <p>截图高度（或短边）的最大值，取值范围：0 和 [32, 4096]，单位：px。<li>当 Width、Height 均为 0，则分辨率同源；</li><li>当 Width 为 0，Height 非 0，则 Width 按比例缩放；</li><li>当 Width 非 0，Height 为 0，则 Height 按比例缩放；</li><li>当 Width、Height 均非 0，则分辨率按用户指定。</li>默认值：0。</p>
   */
  Height?: number
  /**
   * <p>分辨率自适应，可选值：</p><li>open：开启，此时，Width 代表视频的长边，Height 表示视频的短边；</li><li>close：关闭，此时，Width 代表视频的宽度，Height 表示视频的高度。</li>默认值：open。
   */
  ResolutionAdaptive?: string
  /**
   * <p>图片格式，取值为 jpg、png 和 webp。默认为 jpg。</p>
   */
  Format?: string
  /**
   * <p>模板描述信息，长度限制：256 个字符。</p>
   */
  Comment?: string
  /**
   * <p>填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：</p><li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li><li>black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li><li>white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充。</li><li>gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊。</li>默认值：black 。
   */
  FillType?: string
}

/**
 * DescribeRebuildMediaTemplates返回参数结构体
 */
export interface DescribeRebuildMediaTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 视频重生模板详情列表。
   */
  RebuildMediaTemplateSet?: Array<RebuildMediaTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEnhanceMediaTemplate请求参数结构体
 */
export interface ModifyEnhanceMediaTemplateRequest {
  /**
   * 音画质重生模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音画质重生模板名称，长度限制：64 个字符。
   */
  Name?: string
  /**
   * 模板描述信息，长度限制：256 个字符。
   */
  Comment?: string
  /**
   * <p>音画质重生视频控制信息。</p>
   */
  RebuildVideoInfo?: RebuildVideoInfo
  /**
   * <p>音画质重生音频控制信息。</p>
   */
  RebuildAudioInfo?: RebuildAudioInfo
  /**
   * 输出目标视频控制信息。
   */
  TargetVideoInfo?: RebuildMediaTargetVideoStream
  /**
   * 输出目标音频控制信息。
   */
  TargetAudioInfo?: RebuildMediaTargetAudioStream
  /**
   * 输出文件封装格式，可选值：mp4、flv、hls。
   */
  Container?: string
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveAudio?: number
}

/**
 * 音频增益调节参数
 */
export interface AudioVolumeParam {
  /**
   * 是否静音，取值范围0或1。
<li>0表示不静音。</li>
<li>1表示静音。</li>
默认是0。
   */
  Mute?: number
  /**
   * 音频增益，取值范围0~10。
<li>大于1表示增加音量。</li>
<li>小于1表示降低音量。</li>
<li>0和1：表示不改变。</li>
默认是0。
   */
  Gain?: number
}

/**
 * 用于描述一个时间段的通用数据类型。
 */
export interface TimeRange {
  /**
   * <li>大于等于此时间（起始时间）。</li>
<li>格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。</li>
   */
  After?: string
  /**
   * <li>小于此时间（结束时间）。</li>
<li>格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。</li>
   */
  Before?: string
}

/**
 * 音视频审核 Asr 文字涉及令人反感的信息的任务结果类型
 */
export interface AiReviewTaskPornAsrResult {
  /**
   * 任务状态，有 PROCESSING，SUCCESS 和 FAIL 三种。
   */
  Status?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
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
   * 音视频审核 Asr 文字涉及令人反感的信息的任务输入。
   */
  Input?: AiReviewPornAsrTaskInput
  /**
   * 音视频审核 Asr 文字涉及令人反感的信息的任务输出。
   */
  Output?: AiReviewPornAsrTaskOutput
  /**
   * 音视频审核 Asr 文字涉及令人反感的信息的任务进度，取值范围 [0-100] 。
   */
  Progress?: number
}

/**
 * 资源包中包含的资源。
 */
export interface ProductInstanceResource {
  /**
   * <p>资源类型。</p><p>枚举值：</p><ul><li>Storage： 存储资源</li><li>Traffic： 流量资源</li><li>Transcode： 转码资源</li><li>TESHD： 极速高清转码资源</li><li>Review： 音视频审核资源</li><li>MediaProcess： 媒体处理资源</li><li>MLLMMediaProcess： 大模型媒体处理资源</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源包额度。</p><li>音视频存储资源包，单位为字节。</li><li>音视频转码资源包，单位为秒。</li><li>音视频审核资源包，单位为秒。</li><li>音视频极速高清资源包，单位为秒。</li><li>音视频加速资源包，单位为字节。</li><li>媒体处理时长资源包，单位为秒。</li>
   */
  Amount?: number
  /**
   * <p>资源包余量。</p><li>音视频存储资源包，单位为字节。</li><li>音视频转码资源包，单位为秒。</li><li>音视频审核资源包，单位为秒。</li><li>音视频极速高清资源包，单位为秒。</li><li>音视频加速资源包，单位为字节。</li><li>媒体处理时长资源包，单位为秒。</li>
   */
  Left?: number
}

/**
 * ModifyClass返回参数结构体
 */
export interface ModifyClassResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频画面黑边、白边、黑屏、白屏检测的控制参数。
 */
export interface BlackWhiteEdgeConfigureInfoForUpdate {
  /**
   * 视频画面黑边、白边、黑屏、白屏检测开关，可选值：
<li>ON：开启；</li>
<li>OFF：关闭。</li>
   */
  Switch?: string
}

/**
 * 编辑点播视频文件信息
 */
export interface EditMediaFileInfo {
  /**
   * 视频的 ID。
   */
  FileId: string
  /**
   * 视频剪辑起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 视频剪辑结束的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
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
  /**
   * 图片透明度，取值范围：[0, 100]
<li>0：完全不透明</li>
<li>100：完全透明。</li>
   */
  Transparency?: number
}

/**
 * ProcessMediaByProcedure返回参数结构体
 */
export interface ProcessMediaByProcedureResponse {
  /**
   * <p>任务类型为 Procedure 的任务 ID，当入参 ProcedureName 对应的任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。</p>
   */
  TaskId?: string
  /**
   * <p>任务类型为 ReviewAudioVideo 的任务 ID，当入参 ProcedureName 对应的任务流模板指定了 ReviewAudioVideoTask 时，发起该任务。</p>
   */
  ReviewAudioVideoTaskId?: string
  /**
   * <p>任务类型为 ImportMediaKnowledge 的任务 ID，当入参 ProcedureName 对应的任务流模板指定了 ImportMediaKnowledgeTaskSet 时，发起该任务。</p>
   */
  ImportMediaKnowledgeTaskIdSet?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音画质检测策略信息。
 */
export interface QualityInspectStrategy {
  /**
   * <p>策略类型。</p><p>枚举值：</p><ul><li>TimeSpotCheck： 根据时间的抽检策略。</li></ul>
   */
  StrategyType?: string
  /**
   * <p>根据时间的抽检策略参数，当 StrategyType 为 TimeSpotCheck 时有效。</p>
   */
  TimeSpotCheck?: QualityInspectTimeSpotCheck
}

/**
 * PullUpload返回参数结构体
 */
export interface PullUploadResponse {
  /**
   * <p>拉取上传视频的任务 ID，可以通过该 ID 查询拉取上传任务的状态。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能去除水印任务的输入。
 */
export interface RemoveWaterMarkTaskInput {
  /**
   * 媒体文件 ID。
   */
  FileId?: string
}

/**
 * DescribeVoices请求参数结构体
 */
export interface DescribeVoicesRequest {
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>模型名，不填默认为MiniMax模型。</p>枚举值：<ul><li><p>MiniMax</p></li><li><p>ElevenLabs</p></li></ul>
   */
  ModelName?: string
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
   * <p>扩展参数，json字符串</p><p>其他筛选条件voiceName String 音色名，模糊匹配labels Array of String 标签，匹配包含这些标签的音色</p>
   */
  ExtParam?: string
}

/**
 * 智能人脸识别输出。
 */
export interface AiRecognitionTaskFaceResultOutput {
  /**
   * 智能人脸识别结果集。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 ResultSetFileUrl 对应的文件中获取。
   */
  ResultSet: Array<AiRecognitionTaskFaceResultItem>
  /**
   * 智能人脸识别结果集文件 URL。文件的内容为 JSON，数据结构与 ResultSet 字段一致。 （文件不会永久存储，到达ResultSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  ResultSetFileUrl: string
  /**
   * 智能人脸识别结果集文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ResultSetFileUrlExpireTime: string
}

/**
 * AIGC 视频转绘任务输入文件信息。
 */
export interface AigcVideoRedrawTaskInputFileInfo {
  /**
   * <p>输入的视频文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>媒体文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：1. 推荐使用小于10M的图片；2. 图片格式的取值为：jpeg，jpg, png。</p>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：1. 推荐使用小于10M的图片；2. 图片格式的取值为：jpeg，jpg, png。</p>
   */
  Url?: string
}

/**
 * 画面鉴别涉及令人反感的信息的任务控制参数。
 */
export interface PornImgReviewTemplateInfoForUpdate {
  /**
   * <p>画面鉴别涉及令人反感的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人反感的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人反感的信息的任务。</li>
   */
  Switch?: string
  /**
   * <p>画面鉴别涉及令人反感的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>porn：色情；</li><li>vulgar：低俗；</li><li>intimacy：亲密行为；</li><li>sexy：性感。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * DescribeProcessImageAsyncTemplates返回参数结构体
 */
export interface DescribeProcessImageAsyncTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 图片异步处理模板详情列表。
   */
  ProcessImageAsyncTemplateSet?: Array<ProcessImageAsyncTemplateItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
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
 * 画面鉴别涉及令人反感的信息的任务控制参数
 */
export interface PornImgReviewTemplateInfo {
  /**
   * <p>画面鉴别涉及令人反感的信息的任务开关，可选值：</p><li>ON：开启画面鉴别涉及令人反感的信息的任务；</li><li>OFF：关闭画面鉴别涉及令人反感的信息的任务。</li>
   */
  Switch: string
  /**
   * <p>画面鉴别涉及令人反感的信息的过滤标签，审核结果包含选择的标签则返回结果，如果过滤标签为空，则审核结果全部返回，可选值为：</p><li>porn：色情；</li><li>vulgar：低俗；</li><li>intimacy：亲密行为；</li><li>sexy：性感。</li>
   */
  LabelSet?: Array<string>
  /**
   * <p>判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规，不填默认为 90 分。取值范围：0~100。</p>
   */
  BlockConfidence?: number
  /**
   * <p>判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核，不填默认为 0 分。取值范围：0~100。</p>
   */
  ReviewConfidence?: number
}

/**
 * 音画质检测模板详情。
 */
export interface QualityInspectTemplateItem {
  /**
   * <p>模板 ID。</p>
   */
  Definition?: number
  /**
   * <p>模板类型，可选值：</p><li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * <p>模板名称。</p>
   */
  Name?: string
  /**
   * <p>模板描述。</p>
   */
  Comment?: string
  /**
   * <p>音画质检测的配置参数。</p>
   */
  Configs?: Array<QualityInspectConfig>
  /**
   * <p>音画质检测的抽检策略。</p>
   */
  Strategy?: QualityInspectStrategy
  /**
   * <p>模板创建时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  CreateTime?: string
  /**
   * <p>模板最后修改时间，使用 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  UpdateTime?: string
  /**
   * <p>（不推荐，使用 Configs 替代）截帧间隔，单位为秒。</p>
   */
  ScreenshotInterval?: number
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面抖动重影检测的控制参数。</p>
   */
  JitterConfigure?: JitterConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面模糊检测的控制参数。</p>
   */
  BlurConfigure?: BlurConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面低光、过曝检测的控制参数。</p>
   */
  AbnormalLightingConfigure?: AbnormalLightingConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面花屏检测的控制参数。</p>
   */
  CrashScreenConfigure?: CrashScreenConfigureInfo
  /**
   * <p>视频画面黑边、白边、黑屏、白屏检测的控制参数。</p>
   */
  BlackWhiteEdgeConfigure?: BlackWhiteEdgeConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面噪点检测的控制参数。</p>
   */
  NoiseConfigure?: NoiseConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面马赛克检测的控制参数。</p>
   */
  MosaicConfigure?: MosaicConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面二维码检测的控制参数。</p>
   */
  QRCodeConfigure?: QRCodeConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）视频画面质量评价的控制参数。</p>
   */
  QualityEvaluationConfigure?: QualityEvaluationConfigureInfo
  /**
   * <p>（不推荐，使用 Configs 替代）音频（静音、低音、爆音）检测的控制参数。</p>
   */
  VoiceConfigure?: VoiceConfigureInfo
}

/**
 * DescribeKnowledgeBases返回参数结构体
 */
export interface DescribeKnowledgeBasesResponse {
  /**
   * <p>符合条件的知识库总数。包含隐式的默认知识库。</p>
   */
  TotalCount?: number
  /**
   * <p>知识库信息列表。</p>
   */
  KnowledgeBaseSet?: Array<KnowledgeBaseInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Ocr 文字涉及令人不适宜的信息
 */
export interface AiReviewPoliticalOcrTaskOutput {
  /**
   * Ocr 文字涉及令人不适宜的信息、违规评分，分值为0到100。
   */
  Confidence?: number
  /**
   * Ocr 文字涉及令人不适宜的信息、违规结果建议，取值范围：
<li>pass。</li>
<li>review。</li>
<li>block。</li>
   */
  Suggestion?: string
  /**
   * Ocr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表。
<font color=red>注意</font> ：该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。
   */
  SegmentSet?: Array<MediaContentReviewOcrTextSegmentItem>
  /**
   * Ocr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表文件 URL。文件的内容为 JSON，数据结构与 SegmentSet 字段一致。 （文件不会永久存储，到达 SegmentSetFileUrlExpireTime 时间点后文件将被删除）。
   */
  SegmentSetFileUrl?: string
  /**
   * Ocr 文字有涉及令人不适宜的信息、违规嫌疑的视频片段列表文件 URL 失效时间，使用  [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * Aigc生文明细数据
 */
export interface AigcTextDetailData {
  /**
   * <p>请求开始时间(RFC3339)</p>
   */
  Timestamp?: string
  /**
   * <p>网关层请求 ID</p>
   */
  ReqId?: string
  /**
   * <p>后端模型返回的对话 ID</p>
   */
  ChatId?: string
  /**
   * <p>返回给客户端的 HTTP 状态码</p>
   */
  StatusCode?: number
  /**
   * <p>模型名</p>
   */
  Model?: string
  /**
   * <p>应用ID</p>
   */
  SubAppId?: number
  /**
   * <p>脱敏后的 api_key:前 8 位 + ****(长度 ≤ 8 时原样返回)</p>
   */
  ApiKey?: string
  /**
   * <p>是否流式返回</p>
   */
  Stream?: boolean
  /**
   * <p>输入 token 数</p>
   */
  InputTokens?: number
  /**
   * <p>输出 token 数</p>
   */
  OutputTokens?: number
  /**
   * <p>命中 prompt 缓存的 token 数</p>
   */
  CacheInputTokens?: number
  /**
   * <p>总 token 数</p>
   */
  TotalTokens?: number
  /**
   * <p>生成阶段的tokens/秒</p>
   */
  TPS?: number
  /**
   * <p>首字延迟(Time To First Token)</p><p>单位：秒</p>
   */
  TTFT?: number
  /**
   * <p>端到端总耗时</p><p>单位：秒</p>
   */
  Total?: number
  /**
   * <p>入口协议:completions / responses / anthropic</p>
   */
  ApiType?: string
}

/**
 * 文件删除结果信息
 */
export interface FileDeleteResultItem {
  /**
   * 删除的文件 ID 。
   */
  FileId?: string
  /**
   * 本次删除的文件部分。
   */
  DeleteParts?: Array<MediaDeleteItem>
}

/**
 * CommitUpload请求参数结构体
 */
export interface CommitUploadRequest {
  /**
   * <p>点播会话，取申请上传接口的返回值 VodSessionKey。</p>
   */
  VodSessionKey: string
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * VideoFaceSwap返回参数结构体
 */
export interface VideoFaceSwapResponse {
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
 * 视频指定时间点截图任务信息，该结构仅用于 2017 版[指定时间点截图](https://cloud.tencent.com/document/product/266/8102)接口发起的任务。
 */
export interface SnapshotByTimeOffsetTask2017 {
  /**
   * 截图任务 ID。
   */
  TaskId?: string
  /**
   * 截图文件 ID。
   */
  FileId?: string
  /**
   * 截图规格，参见[指定时间点截图参数模板](https://cloud.tencent.com/document/product/266/33480#.E6.97.B6.E9.97.B4.E7.82.B9.E6.88.AA.E5.9B.BE.E6.A8.A1.E6.9D.BF)。
   */
  Definition?: number
  /**
   * 截图结果信息。
   */
  SnapshotInfoSet?: Array<SnapshotByTimeOffset2017>
}

/**
 * CreateAigcHunyuan3DTask返回参数结构体
 */
export interface CreateAigcHunyuan3DTaskResponse {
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
 * AIGC 混元 3D 的多视角图信息。
 */
export interface AigcHunyuan3DMultiViewImageInfo {
  /**
   * <p>输入的文件类型。取值有： <li>File：点播媒体文件；</li> <li>Url：可访问的 Url；</li></p>
   */
  Type?: string
  /**
   * <p>文件 ID，即该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。当 Type 取值为 File 时，本参数有效。说明：图片格式的取值为：支持 jpg、jpeg、png、bmp、webp。</p>
   */
  FileId?: string
  /**
   * <p>可访问的文件 URL。当 Type 取值为 Url 时，本参数有效。说明：图片格式的取值为：支持 jpg、jpeg、png、bmp、webp。</p>
   */
  Url?: string
  /**
   * <p>视角图片类型。</p><p>枚举值：</p><ul><li><p>front： 正视图 （必填）</p></li><li><p>back： 背视图</p></li><li><p>left： 左视图</p></li><li><p>right： 右视图</p></li><li><p>top： 顶视图</p></li><li><p>bottom： 底视图</p></li><li><p>left_front： 左前 45°</p></li><li><p>right_front： 右前 45°</p></li><li><p>必须包含 front 视角；</p></li><li><p>同一 ViewType 不允许重复。</p></li></ul>
   */
  ViewType?: string
}

/**
 * 分类信息描述
 */
export interface MediaClassInfo {
  /**
   * 分类 ID。
   */
  ClassId: number
  /**
   * 父类 ID，一级分类的父类 ID 为 -1。
   */
  ParentId: number
  /**
   * 分类名称。
   */
  Name: string
  /**
   * 分类级别，一级分类为 0，最大值为 3，即最多允许 4 级分类层次。
   */
  Level: number
  /**
   * 当前分类的第一级子类 ID 集合。
   */
  SubClassIdSet: Array<number | bigint>
  /**
   * 分类名称（该字段已不推荐使用，建议使用新的分类名称字段 Name）。
   */
  ClassName: string
}

/**
 * 创建主体输入信息。
 */
export interface CreateAigcSubjectInput {
  /**
   * <p>主体名称。</p>
   */
  SubjectName?: string
  /**
   * <p>主体图片。</p>
   */
  SubjectImages?: Array<string>
  /**
   * <p>主体视频。</p>
   */
  SubjectVideos?: Array<string>
  /**
   * <p>主体音色ID。</p>
   */
  VoiceId?: string
}

/**
 * DeleteAnimatedGraphicsTemplate请求参数结构体
 */
export interface DeleteAnimatedGraphicsTemplateRequest {
  /**
   * <p>转动图模板唯一标识。</p>
   */
  Definition: number
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
}

/**
 * DeleteSnapshotByTimeOffsetTemplate请求参数结构体
 */
export interface DeleteSnapshotByTimeOffsetTemplateRequest {
  /**
   * 指定时间点截图模板唯一标识。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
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
 * AIGC 生图任务的SVG用量。
 */
export interface AigcImageTaskSvgUsage {
  /**
   * <p>本次任务输入 Token 数</p>
   */
  InputTokens?: number
  /**
   * <p>本次任务使用的模型名称</p>
   */
  Model?: string
  /**
   * <p>本次任务输出 Token 数</p>
   */
  OutputTokens?: number
  /**
   * <p>本次任务思考 Token 数</p>
   */
  ReasoningTokens?: number
  /**
   * <p>本次任务总 Token 数</p>
   */
  TotalTokens?: number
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
 * DeleteKnowledgeBase请求参数结构体
 */
export interface DeleteKnowledgeBaseRequest {
  /**
   * <p>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId: number
  /**
   * <p>要删除的知识库ID。</p>
   */
  KnowledgeBaseId: string
}

/**
 * 音画质检测异常片段信息。
 */
export interface QualityInspectItem {
  /**
   * 异常片段起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 异常片段终止的偏移时间，单位：秒。
   */
  EndTimeOffset?: number
  /**
   * 检测出异常的区域坐标。数组包含 4 个元素 [x1,y1,x2,y2]，依次表示区域左上点、右下点的横纵坐标。
<font color=red>注意：</font> 仅当 Type 取值为下列之一时，本字段取值有效：
<li>BlackWhiteEdge：黑白边；</li>
<li>Mosaic：马赛克；</li>
<li>QRCode：二维码；</li>
<li>AppletCode：小程序码；</li>
<li>BarCode：条形码。</li>
   */
  AreaCoordSet?: Array<number | bigint>
  /**
   * 置信度，取值范围：[0, 100]。
<font color=red>注意：</font> 仅当 Type 取值为下列之一时，本字段取值有效：
<li>Mosaic：马赛克；</li>
<li>QRCode：二维码；</li>
<li>AppletCode：小程序码；</li>
<li>BarCode：条形码。</li>
   */
  Confidence?: number
}

/**
 * 角色场景配置
 */
export interface CharacterSceneConfig {
  /**
   * <p>模型。</p><p>枚举值：</p><ul><li>character_scene_standard： 标准。</li><li>character_scene_mini： 轻量。</li><li>character_scene_fast： 快速。</li></ul>
   */
  Model?: string
  /**
   * <p>提示词模式。</p><p>枚举值：</p><ul><li>Standard： 标准模式，自行填写提示词。</li><li>Dynamic： 动态模式，由大模型根据参考素材产生提示词。</li></ul><p>默认值：Standard</p>
   */
  PromptMode?: string
}

/**
 * DescribeCLSPushTargets返回参数结构体
 */
export interface DescribeCLSPushTargetsResponse {
  /**
   * 域名推送总数量。
   */
  TotalCount?: number
  /**
   * 域名推送 CLS 目标列表。
   */
  DomainCLSTargets?: Array<DomainCLSTargetInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 拉取上传任务信息
 */
export interface PullUploadTask {
  /**
   * <p>拉取上传任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务流状态，取值：</p><li>PROCESSING：处理中；</li><li>FINISH：已完成。</li>
   */
  Status?: string
  /**
   * <p>错误码，0 表示成功，其他值表示失败：</p><li>40000：输入参数不合法，请检查输入参数；</li><li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li><li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>拉取上传完成后生成的视频 ID。</p>
   */
  FileId?: string
  /**
   * <p>拉取上传完成后生成的媒体文件基础信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaBasicInfo?: MediaBasicInfo
  /**
   * <p>输出视频的元信息。</p>
   */
  MetaData?: MediaMetaData
  /**
   * <p>拉取上传完成后生成的播放地址。</p>
   */
  FileUrl?: string
  /**
   * <p>任务类型为 Procedure 的任务 ID。若<a href="https://cloud.tencent.com/document/api/266/35575">拉取上传</a>时指定了媒体后续任务操作(Procedure)，当该任务流模板指定了 MediaProcessTask、AiAnalysisTask、AiRecognitionTask 中的一个或多个时发起该任务。</p>
   */
  ProcedureTaskId?: string
  /**
   * <p>任务类型为 ReviewAudioVideo 的任务 ID。若<a href="https://cloud.tencent.com/document/api/266/35575">拉取上传</a>时指定了媒体后续任务操作(Procedure)，当该任务流模板指定了 ReviewAudioVideoTask 时，发起该任务。</p>
   */
  ReviewAudioVideoTaskId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，<a href="https://cloud.tencent.com/document/product/266/7831">URL 拉取视频上传完成</a>将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>拉取上传进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
}

/**
 * DescribeImageProcessingTemplates返回参数结构体
 */
export interface DescribeImageProcessingTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 图片处理模板详情列表。
   */
  ImageProcessingTemplateSet?: Array<ImageProcessingTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AIGC 视频转绘任务信息
 */
export interface AigcVideoRedrawTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 视频转绘任务的输入信息。</p>
   */
  Input?: AigcVideoRedrawTaskInput
  /**
   * <p>AIGC 视频转绘任务的输出信息。</p>
   */
  Output?: AigcVideoRedrawTaskOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
}

/**
 * 用户自定义文本音视频审核任务控制参数。
 */
export interface UserDefineOcrTextReviewTemplateInfoForUpdate {
  /**
   * 用户自定文本音视频审核任务开关，可选值：
<li>ON：开启自定义文本音视频审核任务；</li>
<li>OFF：关闭自定义文本音视频审核任务。</li>
   */
  Switch?: string
  /**
   * 用户自定义文本过滤标签，音视频审核结果包含选择的标签则返回结果，如果过滤标签为空，则音视频审核结果全部返回。如果要使用标签过滤功能，添加自定义文本关键词素材时需要添加对应标签。
标签个数最多 10 个，每个标签长度最多 16 个字符。
   */
  LabelSet?: Array<string>
  /**
   * 判定涉嫌违规的分数阈值，当审核达到该分数以上，认为涉嫌违规。取值范围：0~100。
   */
  BlockConfidence?: number
  /**
   * 判定需人工复核是否违规的分数阈值，当审核达到该分数以上，认为需人工复核。取值范围：0~100。
   */
  ReviewConfidence?: number
}

/**
 * 对视频做采样截图任务输入参数类型
 */
export interface SampleSnapshotTaskInput {
  /**
   * 采样截图模板 ID。
   */
  Definition: number
  /**
   * 水印列表，支持多张图片或文字水印，最大可支持 10 张。
   */
  WatermarkSet?: Array<WatermarkInput>
}

/**
 * ReviewImage请求参数结构体
 */
export interface ReviewImageRequest {
  /**
   * 图片审核模板 ID，取值范围：
<li>10：预置模板，支持检测的违规标签包括色情（Porn）、暴力（Terror）和不适宜的信息（Polity）。</li>
   */
  Definition: number
  /**
   * 媒体文件 ID，即该文件在云点播上的全局唯一标识符。本接口要求媒体文件必须是图片格式。
FileId和MediaStoragePath必须提供其中一个。
   */
  FileId?: string
  /**
   * 媒体的存储路径。
只有[FileID + Path 模式](https://cloud.tencent.com/document/product/266/126825)的子应用可以通过MediaStoragePath发起任务。
FileId和MediaStoragePath必须提供其中一个。
   */
  MediaStoragePath?: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 物体识别任务控制参数
 */
export interface ObjectConfigureInfo {
  /**
   * 物体识别任务开关，可选值：
<li>ON：开启智能物体识别任务；</li>
<li>OFF：关闭智能物体识别任务。</li>
   */
  Switch: string
  /**
   * 物体库选择，可选值：
<li>Default：使用默认物体库；</li>
<li>UserDefine：使用用户自定义物体库。</li>
<li>All：同时使用默认物体库和用户自定义物体库。</li>
默认值： All，同时使用默认物体库和用户自定义物体库。
   */
  ObjectLibrary?: string
}

/**
 * 音画质检测的格式诊断检出异常项。
 */
export interface QualityInspectContainerDiagnoseResultItem {
  /**
   * <p>诊断出的异常类别</p><p>枚举值：</p><ul><li>DecodeParamException： 解码参数异常。</li><li>TimeStampException： 时间戳异常。</li><li>FrameException： 帧率异常。</li><li>StreamStatusException： 流状态异常。</li><li>StreamInfo： 流信息异常。</li><li>StreamAbnormalCharacteristics： 流特征异常。</li><li>DecodeException： 解码异常。</li><li>HLSRequirements： HLS 格式异常。</li></ul>
   */
  Category?: string
  /**
   * <p>诊断出的具体异常类型。</p><p>枚举值：</p><ul><li>VideoResolutionChanged： 视频分辨率变化。</li><li>AudioSampleRateChanged： 音频采样率变化。</li><li>AudioChannelsChanged： 音频通道数变化。</li><li>ParameterSetsChanged： 流参数集信息发生变化。</li><li>DarOrSarInvalid： 视频的宽高比异常。</li><li>TimestampFallback： DTS时间戳回退。</li><li>DtsJitter： DTS抖动过大。</li><li>PtsJitter： PTS抖动过大。</li><li>AACDurationDeviation： AAC帧时间戳间隔不合理。</li><li>AudioDroppingFrames： 音频丢帧。</li><li>VideoDroppingFrames： 视频丢帧。</li><li>AVTimestampInterleave： 音视频交织不合理。</li><li>PtsLessThanDts： 媒体流的 pts 小于 dts。</li><li>ReceiveFpsJitter： 网络接收帧率抖动过大。</li><li>ReceiveFpsTooSmall： 网络接收视频帧率过小。</li><li>FpsJitter： 通过PTS计算得到的流帧率抖动过大。</li><li>StreamOpenFailed： 流打开失败。</li><li>StreamEnd： 流结束。</li><li>StreamParseFailed： 流解析失败。</li><li>VideoFirstFrameNotIdr： 首帧不是IDR帧。</li><li>StreamNALUError： NALU起始码错误。</li><li>TsStreamNoAud： mpegts 的 H26x 流缺失 AUD NALU。</li><li>AudioStreamLack： 无音频流。</li><li>VideoStreamLack： 无视频流。</li><li>LackAudioRecover： 缺失音频流恢复。</li><li>LackVideoRecover： 缺失视频流恢复。</li><li>VideoBitrateOutofRange： 视频流码率(kbps)超出范围。</li><li>AudioBitrateOutofRange： 音频流码率(kbps)超出范围。</li><li>VideoDecodeFailed： 视频解码错误。</li><li>AudioDecodeFailed： 音频解码错误。</li><li>AudioOutOfPhase： 双通道音频相位相反。</li><li>VideoDuplicatedFrame： 视频流中存在重复帧。</li><li>AudioDuplicatedFrame： 音频流中存在重复帧。</li><li>VideoRotation： 视频画面旋转。</li><li>TsMultiPrograms： MPEG2-TS流有多个program。</li><li>Mp4InvalidCodecFourcc： MP4中codec fourcc不符合Apple HLS要求。</li><li>HLSBadM3u8Format： 无效的m3u8文件。</li><li>HLSInvalidMasterM3u8： 无效的main m3u8文件。</li><li>HLSInvalidMediaM3u8： 无效的media m3u8文件。</li><li>HLSMasterM3u8Recommended： main m3u8缺少标准推荐的参数。</li><li>HLSMediaM3u8Recommended： media m3u8缺少标准推荐的参数。</li><li>HLSMediaM3u8DiscontinuityExist： media m3u8存在 EXT-X-DISCONTINUITY。</li><li>HLSMediaSegmentsStreamNumChange： 切片的流数目发生变化。</li><li>HLSMediaSegmentsPTSJitterDeviation： 切片间 PTS 跳变且没有 EXT-X-DISCONTINUITY。</li><li>HLSMediaSegmentsDTSJitterDeviation： 切片间 DTS 跳变且没有 EXT-X-DISCONTINUITY。</li><li>TimecodeTrackExist： MP4存在tmcd轨道</li></ul>
   */
  Type?: string
  /**
   * <p>诊断出的异常级别。</p><p>枚举值：</p><ul><li>Fatal： 影响后续播放和解析。</li><li>Error： 可能会影响播放。</li><li>Warning： 可能会有潜在风险，但不一定会影响播放。</li><li>Notice： 比较重要的流信息。</li><li>Info： 一般性的流信息。</li></ul>
   */
  SeverityLevel?: string
  /**
   * <p>时间戳。</p>
   */
  TimestampSet?: Array<number>
}

/**
 * 美颜滤镜项。
 */
export interface BeautyFilterItem {
  /**
   * <p>是否开启滤镜。</p><p>枚举值：</p><ul><li>ON： 开</li><li>OFF： 关</li></ul>
   */
  Switch?: string
  /**
   * <p>滤镜项。</p>
   */
  Type?: string
  /**
   * <p>滤镜强度。</p>
   */
  Value?: number
}

/**
 * DescribeHeadTailTemplates返回参数结构体
 */
export interface DescribeHeadTailTemplatesResponse {
  /**
   * 符合过滤条件的记录总数。
   */
  TotalCount?: number
  /**
   * 片头片尾模板详情列表。
   */
  HeadTailTemplateSet?: Array<HeadTailTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HandleCurrentPlaylist请求参数结构体
 */
export interface HandleCurrentPlaylistRequest {
  /**
   * <b>点播[应用](/document/product/266/14574) ID。</b>
   */
  SubAppId: number
  /**
   * 轮播播单唯一标识。
   */
  RoundPlayId: string
  /**
   * 操作类型，取值有：<li>Insert：向当前播放列表插入节目。插入的节目在后续轮播过程仍然有效。</li> <li>InsertTemporary：向当前播放列表临时插入节目。临时插入的节目只在本次轮播过程生效。</li><li>Delete：删除播放列表中的节目。不能删除正在播放的节目。</li>
   */
  Operation: string
  /**
   * 播单节目 ID。 <li>当 Operation 为 Insert 时，该字段必填，表示插入的节目列表位于该节目之后。</li> <li>当 Operation 为 InsertTemporary 时，该字段选填，不填时表示插入节目到最近的一个插入点上。当该字段填写时，如果同时填写 SegmentIndex，表示节目被插入到 ItemId 对应节目的第 SegmentIndex 分片后面，否则插入到该节目之后。</li> <li>当 Operation 为 Delete 时，该字段必填，表示删除该节目。不能删除正在播放的节目。</li>
   */
  ItemId?: string
  /**
   * M3U8 文件分片的索引号。M3U8 文件第一个分片的 SegmentIndex 为0。当 Operation 为 InsertTemporary 且 ItemId 有值时该参数有效。
   */
  SegmentIndex?: number
  /**
   * 节目列表。当 Operation 为 Insert、InsertTemporary、Delete 时必填，表示要操作的节目列表。列表长度最大为10。
   */
  RoundPlaylist?: Array<RoundPlayListItemInfo>
}

/**
 * RebuildMediaByTemplate返回参数结构体
 */
export interface RebuildMediaByTemplateResponse {
  /**
   * 视频重生的任务 ID，可以通过该 ID 查询视频重生任务的状态。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAigcCustomVoice请求参数结构体
 */
export interface CreateAigcCustomVoiceRequest {
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>音色名称，文本内容最大长度 20 个字符</p>
   */
  VoiceName?: string
  /**
   * <p>音色数据文件获取链接，支持 .mp3 / .wav / .mp4 / .mov 格式的音视频文件。音频中人声需干净无杂音，有且只能有一种人声，时长不短于 5 秒且不长于 30 秒。</p>
   */
  VoiceUrl?: string
  /**
   * <p>历史作品 ID，可通过引用历史作品提供音频素材。<br>历史作品的 VideoId 即该作品的媒体文件 ID，可在云点播控制台的媒资列表中查看。</p>
   */
  VideoId?: string
  /**
   * <p>若已开通海外自定义音色库，可传入<code>True</code>使用海外自定义音色库。</p><p>枚举值：</p><ul><li>True： 使用海外自定义音色库。</li><li>False： 不使用海外自定义音色库。</li></ul>
   */
  DisableModeration?: string
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
}

/**
 * 语音鉴别涉及令人不适宜的信息的任务控制参数
 */
export interface PoliticalAsrReviewTemplateInfo {
  /**
   * 语音鉴别涉及令人不适宜的信息的任务开关，可选值：
<li>ON：开启语音鉴别涉及令人不适宜的信息的任务；</li>
<li>OFF：关闭语音鉴别的涉及令人不适宜的信息的任务。</li>
   */
  Switch: string
  /**
   * 判定需人工复核是否违规的分数阈值，当音视频审核达到该分数以上，认为需人工复核，不填默认为 75 分。取值范围：0~100。
   */
  ReviewConfidence?: number
  /**
   * 判定涉嫌违规的分数阈值，当音视频审核达到该分数以上，认为涉嫌违规，不填默认为 100 分。取值范围：0~100。
   */
  BlockConfidence?: number
}

/**
 * 大模型解析文本转录解析配置
 */
export interface LLMComprehendAsr {
  /**
   * 文本转录任务开关，可选值：
- ON：开启文本转录任务；
- OFF：关闭文本转录任务。
   */
  Switch: string
}

/**
 * 场景化 AIGC 生图任务信息
 */
export interface SceneAigcImageTaskInput {
  /**
   * 场景化生图参数配置。
   */
  SceneInfo?: AigcImageSceneInfo
  /**
   * 输入图片列表。
   */
  FileInfos?: Array<SceneAigcImageTaskInputFileInfo>
  /**
   * 场景化生图任务的输出媒体文件配置。
   */
  OutputConfig?: SceneAigcImageOutputConfig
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
 * AIGC 生视频任务的用量。
 */
export interface AigcVideoTaskUsage {
  /**
   * <p>输入 Token 数目。</p><p>仅使用 GV 的 omni 版本时取值有效。</p>
   */
  InputTokens?: number
  /**
   * <p>思考产生的 Token 数目。</p><p>仅使用 GV 的 omni 版本时取值有效。</p>
   */
  ThoughtTokens?: number
  /**
   * <p>输入图片数目。</p><p>仅使用 Hailuo(H3/H3-Max)、wand-vega-video(1.0-lite) 时取值有效。</p>
   */
  InputImageCount?: number
  /**
   * <p>输入视频的时长。</p><p>单位：秒。</p><p> 仅使用 Hailuo(H3/H3-Max)、wand-vega-video(1.0-lite/1.0-pro/1.5-pro)、Wan(3.0/3.0-prime) 时取值有效。</p>
   */
  InputSeconds?: number
  /**
   * <p>输出视频时长。</p><p>单位：秒。</p><p>所有模型版本取值均有效。</p>
   */
  OutputSeconds?: number
  /**
   * <p>输入输出总时长，单位：秒。</p><p>默认值：秒。</p><p> 仅使用 Hailuo(H3/H3-Max)、wand-vega-video(1.0-lite/1.0-pro/1.5-pro)、Wan(3.0/3.0-prime) 时取值有效。</p>
   */
  TotalSeconds?: number
}

/**
 * AIGC 生视频任务的输入。
 */
export interface AigcVideoTaskInput {
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>模型版本。</p>
   */
  ModelVersion?: string
  /**
   * <p>AIGC 生视频任务输入文件信息。</p>
   */
  FileInfos?: Array<AigcVideoTaskInputFileInfo>
  /**
   * <p>AIGC 任务固定主体输入信息。</p>
   */
  SubjectInfos?: Array<AigcVideoTaskInputSubjectInfo>
  /**
   * <p>用于作为尾帧画面来生成视频的媒体文件 ID。该文件在云点播上的全局唯一标识符，在上传成功后由云点播后台分配。可以在 <a href="/document/product/266/7830">视频上传完成事件通知</a> 或 <a href="https://console.cloud.tencent.com/vod/media">云点播控制台</a> 获取该字段。</p>
   */
  LastFrameFileId?: string
  /**
   * <p>用于作为尾帧画面来生成视频的媒体文件 URL。说明：</p><ol><li>只支持模型 GV 、Kling、Vidu，其他模型暂不支持。当 ModelName 为 GV 时，如果指定该参数，则需同时指定 FileInfos 作为待生成视频的首帧。当 ModelName 为 Kling 、ModelVersion 为 2.1 并且指定输出分辨率 Resolution 为 1080P 时，才能指定该参数。当 ModelName 为 Vidu、ModelVersion 为 q2-pro、q2-turbo 时，才能指定该参数。</li><li>图片大小需小于5M。</li><li><ol start="3"><li>图片格式的取值为：jpeg，jpg, png, webp。</li></ol></li></ol>
   */
  LastFrameUrl?: string
  /**
   * <p>生成视频的提示词。最大支持1000字符，当 FileInfos 为空时，此参数必填。</p>
   */
  Prompt?: string
  /**
   * <p>要阻止模型生成视频的提示词。最大支持1000字符。</p>
   */
  NegativePrompt?: string
  /**
   * <p>是否自动优化提示词。开启时将自动优化传入的Prompt，以提升生成质量。取值有： <li>Enabled：开启；</li> <li>Disabled：关闭；</li></p>
   */
  EnhancePrompt?: string
  /**
   * <p>生成模式。取值有： <li>Standard：标准模式；</li> <li>Professional：高品质模式；</li></p>
   */
  GenerationMode?: string
  /**
   * <p>AIGC 生图输出结果文件输出。</p>
   */
  OutputConfig?: AigcVideoOutputConfig
  /**
   * <p>输入文件的区域信息。当文件url是国外地址时候，可选Oversea。默认Mainland。</p>
   */
  InputRegion?: string
  /**
   * <p>场景类型。取值如下：<li>当 ModelName 为 Kling 时，取值 motion_control 表示动作控制；</li><li>其他 ModelName 暂不支持。</li></p>
   */
  SceneType?: string
  /**
   * <p>模型随机种子。</p>
   */
  Seed?: number
  /**
   * <p>透传参数。</p>
   */
  ExtInfo?: string
}

/**
 * 自适应码流任务的输入参数。
 */
export interface ComplexAdaptiveDynamicStreamingTaskInput {
  /**
   * 自适应码流参数。
   */
  StreamPara: ComplexAdaptiveDynamicStreamingTaskStreamPara
}

/**
 * 音频增强配置。
 */
export interface AudioEnhanceConfig {
  /**
   * 音频降噪配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Denoise?: AudioDenoiseInfo
  /**
   * 音频分离配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Separate?: AudioSeparateInfo
  /**
   * 音量均衡配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  VolumeBalance?: AudioVolumeBalanceInfo
  /**
   * 音量美化配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Beautify?: AudioBeautifyInfo
}

/**
 * AIGC 混元 3D 任务信息。
 */
export interface AigcHunyuan3DTask {
  /**
   * <p>任务 ID。</p>
   */
  TaskId?: string
  /**
   * <p>任务状态，取值：<li>PROCESSING：处理中；</li><li>FINISH：已完成。</li></p>
   */
  Status?: string
  /**
   * <p>错误码。源异常时返回非0错误码，返回0时请使用各个具体任务的 ErrCode。</p>
   */
  ErrCode?: number
  /**
   * <p>扩展错误码。</p>
   */
  ErrCodeExt?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>任务进度，取值范围 [0-100] 。</p>
   */
  Progress?: number
  /**
   * <p>AIGC 混元 3D 任务的输入信息。</p>
   */
  Input?: AigcHunyuan3DTaskInput
  /**
   * <p>AIGC 混元 3D 任务的输出信息。</p>
   */
  Output?: AigcHunyuan3DTaskOutput
  /**
   * <p>用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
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
}

/**
 * 智能分类任务输入类型
 */
export interface AiAnalysisTaskCoverInput {
  /**
   * 视频智能封面模板 ID。
   */
  Definition?: number
}

/**
 * DeleteEnhanceMediaTemplate请求参数结构体
 */
export interface DeleteEnhanceMediaTemplateRequest {
  /**
   * 音画质重生模板号。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * ModifyDefaultStorageRegion返回参数结构体
 */
export interface ModifyDefaultStorageRegionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStorageDetails请求参数结构体
 */
export interface DescribeStorageDetailsRequest {
  /**
   * 起始时间，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  StartTime: string
  /**
   * 结束时间，需大于开始日期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#52)。
   */
  EndTime: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 统计时间粒度，有效值：
<li>Minute：以5分钟为粒度。</li>
<li>Day：以天为粒度。</li>
默认按时间跨度决定，小于等于1天以5分钟为粒度，大于1天则以天为粒度。
   */
  Interval?: string
  /**
   * 查询的存储类型，有效值：
<li>TotalStorage：存储总量，标准、低频、归档和深度归档存储量之和，不含提前删除量。</li>
<li>StandardStorage：标准存储。</li>
<li>InfrequentStorage：低频存储。</li>
<li>ArchiveStorage：归档存储。</li>
<li>DeepArchiveStorage：深度归档存储。</li>
<li>DeletedInfrequentStorage：低频存储提前删除量。</li>
<li>DeletedArchiveStorage：归档提前删除量。</li>
<li>DeletedDeepArchiveStorage：深度归档提前删除量。</li>
<li>ArchiveStandardRetrieval：归档标准取回量。</li>
<li>ArchiveExpeditedRetrieval：归档快速取回量。</li>
<li>ArchiveBulkRetrieval：归档批量取回量。</li>
<li>DeepArchiveStandardRetrieval：深度归档标准取回量。</li>
<li>DeepArchiveBulkRetrieval：深度归档批量取回量。</li>
<li>InfrequentRetrieval：低频存储取回量。</li>
默认值为 TotalStorage。
   */
  StorageType?: string
  /**
   * 查询的存储区域，有效值：
<li>Chinese Mainland：中国境内（不包含港澳台）。</li>
<li>Outside Chinese Mainland：中国境外。</li>
默认值为 Chinese Mainland。
   */
  Area?: string
}

/**
 * EnhanceMediaQuality返回参数结构体
 */
export interface EnhanceMediaQualityResponse {
  /**
   * 音画质重生任务 ID。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕格式列表操作。
 */
export interface SubtitleFormatsOperation {
  /**
   * <p>操作类型，取值范围：</p><li>add：添加 Formats 指定的格式列表；</li><li>delete：删除 Formats 指定的格式列表；</li><li>reset：将已配置的格式列表重置为  Formats 指定的格式列表。</li>
   */
  Type: string
  /**
   * 字幕格式列表，取值范围：
<li>vtt：生成 WebVTT 字幕文件；</li>
<li>srt：生成 SRT 字幕文件。</li>
   */
  Formats: Array<string>
}

/**
 * 同步语音合成输出参数设置
 */
export interface TextToSpeechSyncOutputOption {
  /**
   * <p>合成结果输出类型</p><p>枚举值：</p><ul><li>hex： 音频base64编码</li><li>url： 音频url，有效期24小时</li></ul>
   */
  Type?: string
}

/**
 * 第三方Drm 加密信息。
 */
export interface ThirdPartyDrmInfo {
  /**
   * <p>加密类型：</p><ul><li>FairPlay：只能用于HLS，切片格式只能是mp4或mp4-mp4-segment</li><li>Widevine：可以用于HLS和DASH，HLS下切片格式只能是mp4或mp4-mp4-segment，DASH下切片格式只能是mp4或mp4-mp4-byterange</li><li>PlayReady：可以用于HLS和DASH，HLS下切片格式只能是mp4或mp4-mp4-segment，DASH下切片格式只能是mp4或mp4-mp4-byterange</li><li>Widevine+FairPlay，PlayReady+FairPlay，Widevine PlayReady FairPlay组合: 只能用于HLS，切片格式只能是mp4或mp4-mp4-segment</li><li>Widevine PlayReady组合: 可用于HLS和DASH，HLS下切片格式只能是mp4或mp4-mp4-segment，DASH下切片格式只能是mp4或mp4-mp4-byterange</li></ul>
   */
  DrmTypes: Array<string>
  /**
   * <p>第三方DRM厂商信息。</p>
   */
  SPEKEDrm?: SPEKEDrm
}

/**
 * 视频拆条输入。
 */
export interface AiRecognitionTaskSegmentResultInput {
  /**
   * 视频拆条模板 ID。
   */
  Definition?: number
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
   * <p>模型系列，区分大小写，默认 MiniMax。</p><p>枚举值：</p><ul><li>MiniMax</li><li>ElevenLabs</li></ul>
   */
  ModelName?: string
  /**
   * <p>模型版本，不填时使用该模型系列的默认版本。</p><p>各模型支持版本：</p><ul><li><p>MiniMax：minimax-speech-2.8-hd（默认）、minimax-speech-2.8-turbo、minimax-speech-2.6-hd、minimax-speech-2.6-turbo、minimax-speech-02-hd、minimax-speech-02-turbo</p></li><li><p>ElevenLabs：custom-model-ll-v3（默认）、custom-model-ll-mlv2、custom-model-ll-fv2.5、custom-model-ll-fv2、custom-model-ll-v4、custom-model-ll-v4tb</p></li></ul>
   */
  ModelVersion?: string
  /**
   * <p>点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</p>
   */
  SubAppId?: string
  /**
   * <p>语言增强，如 "zh" "en" "auto"，默认 "auto"</p>
   */
  LanguageBoost?: string
  /**
   * <p><strong>ExtParam</strong> 是 JSON 字符串字段，用于指定各模型的高级合成参数。字段名中的 . 表示嵌套对象，如 req_params.audio_params.speech_rate，需按层级组成本地 JSON 对象后整体转义传入。未列出的字段不生效。</p><hr><h3 id="MiniMax">MiniMax</h3><ul><li>model（string）：合成模型，可选 minimax-speech-2.8-hd、minimax-speech-2.8-turbo、minimax-speech-2.6-hd、minimax-speech-2.6-turbo、minimax-speech-02-hd、minimax-speech-02-turbo，默认 minimax-speech-2.8-hd</li><li>voice_setting.speed（float）：语速，取值范围 [0.5, 2.0]，默认 1.0</li><li>voice_setting.vol（float）：音量，取值范围 (0, 10]，默认 1.0</li><li>voice_setting.pitch（integer）：音调，取值范围 [-12, 12]，默认 0</li><li>voice_setting.emotion（string）：情绪，可选 happy、sad、angry、fearful、disgusted、surprised、calm、fluent、whisper</li><li>audio_setting.format（string）：音频格式，可选 mp3、wav，默认 wav</li><li>audio_setting.sample_rate（integer）：采样率，可选 8000、16000、22050、24000、32000、44100，默认 16000</li><li>audio_setting.duration（float）：目标时长，单位秒</li><li>audio_setting.cut_silence（boolean）：是否裁剪静音段</li></ul><hr><h3 id="ElevenLabs">ElevenLabs</h3><ul><li>language_code（string）：语言代码（ISO 639-1），用于强制语种与文本归一化</li><li>previous_text（string）：上一段文本（衔接上下文）</li><li>next_text（string）：下一段文本</li><li>seed（integer）：确定性采样种子，范围 [0, 4294967295]</li><li>apply_text_normalization（string）：文本规范化，可选 auto、on、off</li><li>apply_language_text_normalization（boolean）：是否启用语种相关的文本规范化</li><li>voice_settings.stability（float）：稳定性，默认 0.5</li><li>voice_settings.similarity_boost（float）：音色相似度，默认 0.75</li><li>voice_settings.style（float）：风格夸张度，默认 0</li><li>voice_settings.use_speaker_boost（boolean）：是否增强音色相似度，默认 true</li><li>voice_settings.speed（float）：语速，取值范围 [0.5, 2.0]，默认 1.0</li><li>audio_setting.format（string）：音频格式，可选 mp3、opus、alaw、pcm</li><li>audio_setting.sample_rate（integer）：采样率，需与 format 匹配</li><li>audio_setting.bitrate（integer）：比特率，需与 format、sample_rate 匹配</li></ul><hr>
   */
  ExtParam?: string
  /**
   * <p>输出相关参数</p><p>可以指定输出形式等。默认输出音频url。</p>
   */
  Output?: TextToSpeechAsyncOutputOption
  /**
   * <p>标识来源上下文，用于透传用户请求信息，在回调和任务流状态变更回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>用于任务去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
}

/**
 * 轨道信息
 */
export interface MediaTrack {
  /**
   * 轨道类型，取值有：
<ul>
<li>Video ：视频轨道。视频轨道由以下 Item 组成：<ul><li>VideoTrackItem</li><li>MediaTransitionItem</li> <li>EmptyTrackItem</li></ul> </li>
<li>Audio ：音频轨道。音频轨道由以下 Item 组成：<ul><li>AudioTrackItem</li><li>MediaTransitionItem</li><li>EmptyTrackItem</li></ul></li>
<li>Sticker ：贴图轨道。贴图轨道以下 Item 组成：<ul><li> StickerTrackItem</li><li>EmptyTrackItem</li></ul></li>	
</ul>
   */
  Type: string
  /**
   * 轨道上的媒体片段列表。
   */
  TrackItems: Array<MediaTrackItem>
}

/**
 * 快速媒体编辑操作的输入媒体类型
 */
export interface FastEditMediaFileInfo {
  /**
   * 媒体的 ID。
   */
  FileId: string
  /**
   * 操作的音视频类型，可选值有：
<li>Transcode：转码输出；</li>
<li>Original：原始音视频。</li>
注意：操作的音视频，必须为 HLS 格式。
   */
  AudioVideoType: string
  /**
   * 当 AudioVideoType 为 Transcode 时有效，表示操作媒体的的转码模板 ID。
   */
  TranscodeDefinition?: number
  /**
   * 媒体剪辑起始的偏移时间，单位：秒。
   */
  StartTimeOffset?: number
  /**
   * 媒体剪辑结束的时间偏移，单位：秒。
   */
  EndTimeOffset?: number
}

/**
 * 云点播存储用量的分区统计数据
 */
export interface StorageStatData {
  /**
   * 点播存储的计费区域，可能值：
<li>Chinese Mainland：中国境内（不包含港澳台）。</li>
<li>Outside Chinese Mainland：中国境外。</li>
   */
  Area: string
  /**
   * 当前总存储量，单位是字节。
   */
  TotalStorage: number
  /**
   * 当前低频存储量，单位是字节。
   */
  InfrequentStorage: number
  /**
   * 当前标准存储量，单位是字节。
   */
  StandardStorage: number
  /**
   * 当前归档存储量，单位是字节。
   */
  ArchiveStorage: number
  /**
   * 当前深度归档存储量，单位是字节。
   */
  DeepArchiveStorage: number
}

/**
 * 音画质重生模板详情。
 */
export interface RebuildMediaTemplate {
  /**
   * 音画质重生模板号。
   */
  Definition?: number
  /**
   * 模板类型，可选值：
<li>Preset：系统预置模板；</li>
<li>Custom：用户自定义模板。</li>
   */
  Type?: string
  /**
   * 音画质重生模板名称。
   */
  Name?: string
  /**
   * 音画质重生模板描述。
   */
  Comment?: string
  /**
   * 音画质重生视频控制信息。
   */
  RebuildVideoInfo?: RebuildVideoInfo
  /**
   * 音画质重生音频控制信息。
   */
  RebuildAudioInfo?: RebuildAudioInfo
  /**
   * 输出视频控制信息。
   */
  TargetVideoInfo?: RebuildMediaTargetVideoStream
  /**
   * 输出音频控制信息。
   */
  TargetAudioInfo?: RebuildMediaTargetAudioStream
  /**
   * 封装格式。可选值：mp4、hls。默认是 mp4。
   */
  Container?: string
  /**
   * 是否去除视频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveVideo?: number
  /**
   * 是否去除音频数据，可选值：
<li>0：保留</li>
<li>1：去除</li>
默认值 0。
   */
  RemoveAudio?: number
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * DescribeFileAttributes请求参数结构体
 */
export interface DescribeFileAttributesRequest {
  /**
   * 媒体文件 ID
   */
  FileId: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务优先级，数值越大优先级越高，取值范围是-10到 10，不填代表0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
}

/**
 * 场景化 AIGC 生图配置。
 */
export interface AigcVideoSceneInfo {
  /**
   * <p>AIGC 生视频场景类型。</p><p>枚举值：</p><ul><li>product_showcase：  产品360度展示。</li><li>character_scene： 角色场景。</li></ul>
   */
  Type: string
  /**
   * <p>产品展示参数配置。</p>
   */
  ProductShowcaseConfig?: ProductShowcaseConfig
  /**
   * <p>角色场景参数配置。</p>
   */
  CharacterSceneConfig?: CharacterSceneConfig
}

/**
 * 音色设计任务输出。
 */
export interface DesignVoiceAsyncOutput {
  /**
   * <p>音色ID</p>
   */
  VoiceId?: string
  /**
   * <p>试听音频</p>
   */
  TrialAudio?: string
}

/**
 * 音画质检测异常结果信息。
 */
export interface QualityInspectResultItem {
  /**
   * <p>异常类型，取值范围：</p><li>Jitter：抖动；</li><li>Blur：模糊；</li><li>LowLighting：低光照；</li><li>HighLighting：过曝；</li><li>CrashScreen：花屏；</li><li>BlackWhiteEdge：黑白边；</li><li>SolidColorScreen：纯色屏；</li><li>Noise：噪点；</li><li>Mosaic：马赛克；</li><li>QRCode：二维码；</li><li>AppletCode：小程序码；</li><li>BarCode：条形码；</li><li>LowVoice：低音；</li><li>HighVoice：爆音；</li><li>NoVoice：静音；</li><li>LowEvaluation：无参考打分低于阈值。</li><li> LowColorfulness：色彩丰富度信息。</li><li> AudioVideoAsync：音画不同步。</li><li> AudioSubtitleAsync：音频与字幕不同步。</li><li> VideoAesthetic：视频美学评分低。</li><li> AudioDiscontinuity：音频不连续。</li><li> AudioVolume：音量信息。</li><li> AudioLoudnessJitter：音量变化剧烈。</li><li> BackgroundMusic：存在背景音乐。</li><li> AudioEvaluation：低音质。</li><li> AudioNoise：噪声。</li><li> AudioSpeechQuality：语音清晰度低。</li><li> AudioReverb：混响程度高。</li><li> AudioHighLoudness：响度失真。</li>
   */
  Type?: string
  /**
   * <p>异常片段列表。<br><font color="red">注意：</font> 该列表最多仅展示前 100 个元素。如希望获得完整结果，请从 SegmentSetFileUrl 对应的文件中获取。</p>
   */
  SegmentSet?: Array<QualityInspectItem>
  /**
   * <p>异常片段列表文件 URL。文件 内容 为  JSON，数据结构与 SegmentSet 字段一致。（文件不会永久存储，到达SegmentSetFileUrlExpireTime 时间点后文件将被删除）。</p>
   */
  SegmentSetFileUrl?: string
  /**
   * <p>异常片段列表文件 URL 失效时间，使用  <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式</a>。</p>
   */
  SegmentSetFileUrlExpireTime?: string
}

/**
 * 视频处理输出文件信息参数。
 */
export interface MediaOutputInfo {
  /**
   * 输出文件 Bucket 所属地域，如 ap-guangzhou  。
   */
  Region?: string
  /**
   * 输出文件 Bucket 。
   */
  Bucket?: string
  /**
   * 输出文件目录，目录名必须以 "/" 结尾。
   */
  Dir?: string
}

/**
 * 片头片尾模板详情
 */
export interface HeadTailTemplate {
  /**
   * 片头片尾模板号。
   */
  Definition?: number
  /**
   * 模板名，最大支持 64 个字符。
   */
  Name?: string
  /**
   * 模板描述，最大支持 256 个字符。
   */
  Comment?: string
  /**
   * 片头候选列表。使用时会选择跟正片分辨率最贴近的一个使用，当存在相同的候选时，选择第一个使用，最大支持 5 个。
   */
  HeadCandidateSet?: Array<string>
  /**
   * 片尾候选列表。使用时会选择跟正片分辨率最贴近的一个使用，当存在相同的候选时，选择第一个使用，最大支持 5 个。
   */
  TailCandidateSet?: Array<string>
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li> gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊；</li>
<li> white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充；</li>
<li> black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
默认值：stretch 。
   */
  FillType?: string
  /**
   * 模板创建时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 模板最后修改时间，使用 [ISO 日期格式](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
}

/**
 * 编辑视频任务的输出
 */
export interface EditMediaTaskOutput {
  /**
   * 文件类型，例如 mp4、flv 等。
   */
  FileType?: string
  /**
   * 媒体文件播放地址。
   */
  FileUrl?: string
  /**
   * 媒体文件 ID。
   */
  FileId?: string
  /**
   * 输出文件名，最长 64 个字符。缺省由系统指定生成文件名。
   */
  MediaName?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 [创建分类](/document/product/266/7812) 接口，创建分类，获得分类 ID。
<li>默认值：0，表示其他分类。</li>
   */
  ClassId?: number
  /**
   * 输出文件的过期时间，超过该时间文件将被删除，默认为永久不过期，格式按照 ISO 8601标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  ExpireTime?: string
}

/**
 * 智能精彩集锦片段列表。
 */
export interface HighlightSegmentItem {
  /**
   * <p>置信度。</p>
   */
  Confidence?: number
  /**
   * <p>片段起始时间偏移。</p><p>单位：秒</p>
   */
  StartTimeOffset?: number
  /**
   * <p>片段结束时间偏移。</p><p>单位：秒</p>
   */
  EndTimeOffset?: number
}

/**
 * CreateReviewTemplate返回参数结构体
 */
export interface CreateReviewTemplateResponse {
  /**
   * 审核模板唯一标识。
   */
  Definition?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 提取版权水印任务。
 */
export interface ExtractCopyRightWatermarkTask {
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
   * 错误码，0 表示成功，其他值表示失败：
<li>40000：输入参数不合法，请检查输入参数；</li>
<li>60000：源文件错误（如视频数据损坏），请确认源文件是否正常；</li>
<li>70000：内部服务错误，建议重试。</li>
   */
  ErrCode?: number
  /**
   * 错误信息。
   */
  Message?: string
  /**
   * 错误码，空字符串表示成功，其他值表示失败，取值请参考 [视频处理类错误码](https://cloud.tencent.com/document/product/266/50368#.E8.A7.86.E9.A2.91.E5.A4.84.E7.90.86.E7.B1.BB.E9.94.99.E8.AF.AF.E7.A0.81) 列表。
   */
  ErrCodeExt?: string
  /**
   * 提取版权水印任务输入信息。
   */
  Input?: ExtractCopyRightWatermarkTaskInput
  /**
   * 提取版权水印任务输出信息。
   */
  Output?: ExtractCopyRightWatermarkTaskOutput
  /**
   * 用于去重的识别码，如果七天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，任务流状态变更回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
}

/**
 * CreateSceneAigcVideoTask请求参数结构体
 */
export interface CreateSceneAigcVideoTaskRequest {
  /**
   * **点播应用 ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。**
   */
  SubAppId: number
  /**
   * 场景化生视频参数配置。
   */
  SceneInfo: AigcVideoSceneInfo
  /**
   * 场景化生视频任务的输出媒体文件配置。
   */
  OutputConfig?: SceneAigcVideoOutputConfig
  /**
   * 输入图片列表，支持的图片格式：jpg、jpeg、png、webp。


   */
  FileInfos?: Array<SceneAigcVideoTaskInputFileInfo>
  /**
   * 用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。
   */
  SessionId?: string
  /**
   * 来源上下文，用于透传用户请求信息，音画质重生完成回调将返回该字段值，最长 1000 个字符。
   */
  SessionContext?: string
  /**
   * 任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。
   */
  TasksPriority?: number
  /**
   * 保留字段，特殊用途时使用。
   */
  ExtInfo?: string
  /**
   * 用户自定义prompt
   */
  Prompt?: string
}

/**
 * VideoCharacterSwap请求参数结构体
 */
export interface VideoCharacterSwapRequest {
  /**
   * <p>需编辑的输入视频 URL。</p>
   */
  Url: string
  /**
   * <p>新角色图片 URL。</p>
   */
  CharacterUrl: string
  /**
   * <p><b>点播<a href="https://cloud.tencent.com/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId?: number
  /**
   * <p>编辑任务的输出媒体文件配置。</p>
   */
  OutputConfig?: VideoCharacterSwapOutputConfig
  /**
   * <p>用于去重的识别码，如果三天内曾有过相同的识别码的请求，则本次的请求会返回错误。最长 50 个字符，不带或者带空字符串表示不做去重。</p>
   */
  SessionId?: string
  /**
   * <p>来源上下文，用于透传用户请求信息，任务完成回调将返回该字段值，最长 1000 个字符。</p>
   */
  SessionContext?: string
  /**
   * <p>任务的优先级，数值越大优先级越高，取值范围是 -10 到 10，不填代表 0。</p>
   */
  TasksPriority?: number
  /**
   * <p>保留字段，特殊用途时使用。</p>
   */
  ExtInfo?: string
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
 * DeleteQualityInspectTemplate请求参数结构体
 */
export interface DeleteQualityInspectTemplateRequest {
  /**
   * 音画质检测模板 ID。
   */
  Definition: number
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
}

/**
 * 字幕压制输入信息
 */
export interface SubtitleInfoInput {
  /**
   * <p>字幕 ID。</p>
   */
  Id: string
  /**
   * <p>指定要压制到视频中的字幕轨道下标。取值从0开始，0表示使用源视频中的第一条字幕轨。仅当 Id 取值为SUBTITLE_ID_PLACE_HOLDER 时，该参数有效。StreamIndex 必须与源文件中的字幕轨索引一致。例如，源文件中的字幕轨为 stream#0:3，则 StreamIndex 应为3，否则可能导致任务处理失败。</p>
   */
  StreamIndex?: number
  /**
   * <p>字体类型。</p><p>枚举值：</p><ul><li>hei.ttf： 黑体</li><li>song.ttf： 宋体</li><li>kai.ttf（推荐）或 simkai.ttf： 楷体</li><li>msyh.ttf： 微软雅黑</li><li>msyhbd.ttf： 微软雅黑加粗</li><li>hkjgt.ttf： 华康金刚体</li><li>dhttx.ttf： 典黑体特细</li><li>xqgdzt.ttf： 喜鹊古字典体</li><li>qpcyt.ttf： 巧拼超圆体</li><li>arial.ttf： 仅支持英文</li><li>dinalternate.ttf： DIN Alternate Bold</li><li>helveticalt.ttf： Helvetica</li><li>helveticains.ttf： Helvetica Inserat</li><li>trajanpro.ttf： TrajanPro-Bold</li><li>korean.ttf： 韩语</li><li>japanese.ttf： 日语</li><li>thai.ttf： 泰语</li><li>roboto.ttf： Roboto</li><li>notosans.ttf： NotoSans</li><li>notosansthai.ttf： 泰语NotoSansThai</li><li>sarabun.ttf： 泰语Sarabun</li><li>kanit.ttf： 泰语Kanit</li><li>charmonman.ttf： 泰语Charmonman</li><li>notonaskharabic.ttf： 阿拉伯语NotoNaskhArabic</li><li>notosansdevanagari.ttf： 印度语NotoSansDevanagari</li><li>notosanstc.ttf： 粤语思源黑体NotoSansTC</li><li>notosanskr.ttf： 韩语NotoSansKR</li><li>gothica1.ttf： 韩语GothicA1</li><li>nanummyeongjo.ttf： 韩语NanumMyeongjo</li><li>notosansjp.ttf： 日语NotoSansJP</li><li>notoserifjp.ttf： 日语NotoSerifJP</li><li>shipporimincho.ttf： 日语ShipporiMincho</li></ul><p>默认值：hei.ttf 黑体</p>
   */
  FontType?: string
  /**
   * <p>字体大小，不指定则以字幕文件中为准。支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：(0,4096]。</li><li>百分比：N%，N范围：(0,100]；例如，10%表示字幕字体大小=10%*源视频高度。不填且字幕文件中无设置时，默认源视频高度的5%。</li></ul>
   */
  FontSize?: string
  /**
   * <p>字体颜色，格式：0xRRGGBB。</p><p>默认值：0xFFFFFF（白色）。</p>
   */
  FontColor?: string
  /**
   * <p>文字透明度。取值范围：(0, 1]。</p><ul><li>0：完全透明；</li><li>1：完全不透明</li></ul><p>默认值：1</p>
   */
  FontAlpha?: number
  /**
   * <p>字幕y轴坐标位置，指定此参数会忽略字幕文件自带坐标；支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：[0,4096]。</li><li>百分比：N%，N范围：[0,100]；例如10%表示字幕y坐标=10%<em>源视频高度。默认值：源视频高度</em>4%。<br>注意：坐标轴原点在源视频中轴线底部，字幕基准点在字幕中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></li></ul>
   */
  YPos?: string
  /**
   * <p>字幕背景底板的y轴坐标位置；支持像素和百分比格式：</p><ul><li>像素：Npx，N范围：[0,4096]。</li><li>百分比：N%，N范围：[0,100]；例如10%表示字幕背景底板y坐标=10%*源视频高度。不传表示不开启字幕背景底板。<br>注意：坐标轴原点位于源视频的中轴线底部，字幕背景底板的基准点在其中轴线底部，参考下图：<img src="https://ie-mps-1258344699.cos.ap-nanjing.tencentcos.cn/common/cloud/mps-demo/102_ai_subtitle/subtitle_style.png" alt="image"></li></ul>
   */
  BoardY?: string
  /**
   * <p>底板的宽度，正整数。</p><ul><li>像素：Npx，N 取值范围：[0,4096]。</li><li>百分比：N%，N 取值范围：[0, 100]。开启底板且不填此值时，默认源视频宽像素的90%。</li></ul>
   */
  BoardWidth?: string
  /**
   * <p>底板的高度，正整数。</p><ul><li>像素：Npx，N 取值范围：[0,4096]。</li><li>百分比：N%，N 取值范围：[0, 100]。开启底板且不填此值时，默认为源视频高像素的15%。</li></ul>
   */
  BoardHeight?: string
  /**
   * <p>底板颜色。格式：0xRRGGBB。</p><p>默认值：0x000000（黑色）。</p>
   */
  BoardColor?: string
  /**
   * <p>字幕背景板透明度，取值范围：[0, 1]。</p><ul><li>0：完全透明；</li><li>1：完全不透明。</li></ul><p>默认值：0.8。</p>
   */
  BoardAlpha?: number
  /**
   * <p>对齐方式。</p><p>枚举值：</p><ul><li>top： 顶部对齐，字幕顶部按位置固定，底部随行数变化。 </li><li>bottom： 底部对齐，字幕底部按位置固定，顶部随行数变化。 </li></ul><p>默认值：bottom</p>
   */
  Alignment?: string
  /**
   * <p>描边宽度。浮点数。</p><ul><li>像素：Npx，N 取值范围： [0, 1000]。</li><li>百分比：N%，N 取值范围：[0, 100]。</li></ul><p>不填默认源视频高度的0.3%。</p>
   */
  OutlineWidth?: string
  /**
   * <p>描边颜色。格式：0xRRGGBB。</p><p>默认值：0x000000（黑色）。</p>
   */
  OutlineColor?: string
  /**
   * <p>描边透明度。(0，1] 正浮点数。</p><ul><li>0：完全透明；</li><li>1：完全不透明。</li></ul><p>默认值：1</p>
   */
  OutlineAlpha?: number
  /**
   * <p>阴影宽度。浮点数。</p><ul><li>像素：Npx，N 取值范围： [0, 1000]。</li><li>百分比：N%，N 取值范围：[0, 100]。不填默认无阴影。</li></ul>
   */
  ShadowWidth?: string
  /**
   * <p>阴影颜色。格式：0xRRGGBB。</p><p>默认值：0x000000（黑色），有设置阴影的情况下。</p>
   */
  ShadowColor?: string
  /**
   * <p>阴影透明度。(0，1] 正浮点数。</p><ul><li>0：完全透明；</li><li>1：完全不透明。</li></ul><p>默认值：1，完全不透明，有设置阴影的情况下。</p>
   */
  ShadowAlpha?: number
  /**
   * <p>行间距。正整数。</p><ul><li>像素：Npx，N 取值范围： [0, 1000]。</li><li>百分比：N%，N 取值范围：[0, 100]。</li></ul><p>默认值：0</p>
   */
  LineSpacing?: string
}

/**
 * DeleteJustInTimeTranscodeTemplate返回参数结构体
 */
export interface DeleteJustInTimeTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 智能擦除模板去水印配置
 */
export interface MPSUpdateSmartEraseWatermarkConfig {
  /**
   * <p>水印擦除方式。<br> <strong>自动擦除：</strong>通过A模型自动识别视频中的水印，擦除后生成新的视频。适用于动态水印。 当使用自动擦除时，若您不指定AutoAreas，将对视频全屏进行自动擦除；若指定AutoAreas，将改为对您指定的区域进行自动擦除。<br><strong>指定区域擦除：</strong>针对位置较固定的静态水印，建议您直接指定擦除区域。 当您选择指定区域擦除时，请至少传入一个指定区域。 - auto 自动擦除 - custom 指定区域擦除</p>
   */
  WatermarkEraseMethod?: string
  /**
   * <p>水印擦除模型。 基础版：效果一般，性价比高，适合动画或背景较干净的视频。 高级版：效果更好，适合短剧等现实风格视频。 </p><ul><li>basic 基础版 </li><li>advanced 高级版</li></ul>
   */
  WatermarkModel?: string
  /**
   * <p>自动擦除自定义区域。 对选定区域，利用AI模型自动检测其中存在的擦除目标并擦除。 注意，当擦除方式为custom时，此参数将不会生效。清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  AutoAreas?: Array<MPSEraseArea>
  /**
   * <p>指定擦除自定义区域。 对选定区域，在选定时间段内不进行检测识别直接进行擦除。 注意：清除区域请传入[]，不传时将保持模板区域信息不变。</p>
   */
  CustomAreas?: Array<MPSEraseTimeArea>
}

/**
 * 剪辑固化任务信息。
 */
export interface PersistenceCompleteTask {
  /**
   * 固化生成的媒体 ID。
   */
  FileId?: string
  /**
   * 剪辑固化的来源，有以下三种。
<li>SimpleHlsClip：来自简单 HLS 剪辑；</li>
<li>FastEditMedia：来自快速媒体编辑；</li>
<li>LiveRealTimeClip:来自直播即时剪辑。</li>
   */
  PersistenceSource?: string
}

/**
 * DescribeJustInTimeTranscodeTemplates请求参数结构体
 */
export interface DescribeJustInTimeTranscodeTemplatesRequest {
  /**
   * 模板名过滤条件，数组长度限制：100。
   */
  Names?: Array<string>
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 模板类型过滤条件，可选值：
<li>Preset：系统预置任务流模板；</li>
<li>Custom：用户自定义任务流模板。</li>
   */
  Type?: string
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
 * SearchMediaBySemantics请求参数结构体
 */
export interface SearchMediaBySemanticsRequest {
  /**
   * <p><b>点播<a href="/document/product/266/14574">应用</a> ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b></p>
   */
  SubAppId: number
  /**
   * <p>需要进行搜索的文本内容。</p><p>入参限制：与 <code>FileId</code>、<code>Url</code> <strong>三选一且互斥</strong>。</p>
   */
  Text?: string
  /**
   * <p>需要进行搜索的图片FileId。</p><p>入参限制：必须是<strong>图片</strong>类型媒资，且与 <code>Text</code>、<code>Url</code> <strong>三选一且互斥</strong>。</p>
   */
  FileId?: string
  /**
   * <p>需要进行搜索的图片Url。 </p><p>入参限制：必须是<strong>图片</strong>Url，且与 <code>Text</code>、<code>FileId</code> <strong>三选一且互斥</strong>。</p>
   */
  Url?: string
  /**
   * <p>知识库ID，留空时将使用默认知识库。<br>当输入为图片时，必须选择MediaType=Image的知识库。</p>
   */
  KnowledgeBaseId?: string
  /**
   * <p>返回的记录条数，默认值：20。</p><p>取值范围：[1, 100]</p>
   */
  Limit?: number
  /**
   * <p>文件类型。匹配集合中的任意元素： <li>Video: 视频文件</li> <li>Audio: 音频文件</li> <li>Image: 图片文件</li></p>
   */
  Categories?: Array<string>
  /**
   * <p>分类 ID 集合，匹配集合指定 ID 的分类及其所有子类。</p><li>数组长度限制：10。</li>
   */
  ClassIds?: Array<number | bigint>
  /**
   * <p>标签集合，匹配集合中任意元素。</p><p>入参限制：单个标签长度限制：32个字符。数组长度限制：16。</p>
   */
  Tags?: Array<string>
  /**
   * <p>人物集合，匹配出现了所有传入人物的片段</p><p>入参限制：数组长度限制：16</p>
   */
  Persons?: Array<string>
  /**
   * <p>搜索的任务类型，可选值有： </p><ul><li>AiAnalysis.DescriptionTask </li><li>SmartSubtitle.AsrFullTextTask</li></ul>
   */
  TaskTypes?: Array<string>
}

/**
 * CreateHeadTailTemplate请求参数结构体
 */
export interface CreateHeadTailTemplateRequest {
  /**
   * 模板名，长度限制 64 个字符。
   */
  Name: string
  /**
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 模板描述信息，长度限制 256 个字符。
   */
  Comment?: string
  /**
   * 片头候选列表，填写视频的 FileId。转码时将自动选择与正片宽高比最接近的一个片头（相同宽高比时，靠前的候选项优先）。最多支持 5 个候选片头。
   */
  HeadCandidateSet?: Array<string>
  /**
   * 片尾候选列表，填写视频的 FileId。转码时将自动选择与正片宽高比最接近的一个片尾（相同宽高比时，靠前的候选项优先）。最多支持 5 个候选片尾。
   */
  TailCandidateSet?: Array<string>
  /**
   * 填充方式，当视频流配置宽高参数与原始视频的宽高比不一致时，对转码的处理方式，即为“填充”。可选填充方式：
<li> stretch：拉伸，对每一帧进行拉伸，填满整个画面，可能导致转码后的视频被“压扁“或者“拉长“；</li>
<li> gauss：高斯模糊，保持视频宽高比不变，边缘剩余部分使用高斯模糊；</li>
<li> white：留白，保持视频宽高比不变，边缘剩余部分使用白色填充；</li>
<li> black：留黑，保持视频宽高比不变，边缘剩余部分使用黑色填充。</li>
默认值：stretch 。
   */
  FillType?: string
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
  /**
   * 截帧间隔，单位为秒，最小值为 0.5 秒。
   */
  ScreenshotInterval?: number
}

/**
 * CreateImageSpriteTemplate返回参数结构体
 */
export interface CreateImageSpriteTemplateResponse {
  /**
   * 雪碧图模板唯一标识。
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
   * <b>点播[应用](/document/product/266/14574) ID。从2023年12月25日起开通点播的客户，如访问点播应用中的资源（无论是默认应用还是新创建的应用），必须将该字段填写为应用 ID。</b>
   */
  SubAppId?: number
  /**
   * 音视频内容识别模板唯一标识过滤条件，数组长度限制：100。
   */
  Definitions?: Array<number | bigint>
  /**
   * 模板类型过滤条件，可选值：<li>Preset：系统预置模板；</li><li>Custom：用户自定义模板。</li>不填默认为空，即不对模板类型过滤。
   */
  Type?: string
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
 * 高动态范围类型控制参数。
 */
export interface HDRInfo {
  /**
   * 高动态范围类型控制开关，可选值：
<li>ON：开启高动态范围类型转换；</li>
<li>OFF：关闭高动态范围类型转换。</li>
   */
  Switch: string
  /**
   * 高动态范围类型，可选值：
<li>hdr10：表示 hdr10 标准；</li>
<li>hlg：表示 hlg 标准。</li>

注意：
<li> 仅当高动态范围类型控制开关为 ON 时有效；</li>
<li>当目标参数中指定视频输出参数的视频流编码格式 Codec 为 libx264、libx265 时有效。</li>
   */
  Type?: string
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
<li>AsrTranslateRecognition：语音翻译识别，</li>
<li>OcrFullTextRecognition：文本全文识别，</li>
<li>HeadTailRecognition：视频片头片尾识别，</li>
<li>ObjectRecognition：物体识别。</li>
   */
  Type?: string
  /**
   * 视频片头片尾识别结果，当 Type 为
 HeadTailRecognition 时有效。
   */
  HeadTailTask?: AiRecognitionTaskHeadTailResult
  /**
   * 视频拆条识别结果，当 Type 为
 SegmentRecognition 时有效。
   */
  SegmentTask?: AiRecognitionTaskSegmentResult
  /**
   * 人脸识别结果，当 Type 为 
 FaceRecognition 时有效。
   */
  FaceTask?: AiRecognitionTaskFaceResult
  /**
   * 语音关键词识别结果，当 Type 为
 AsrWordsRecognition 时有效。
   */
  AsrWordsTask?: AiRecognitionTaskAsrWordsResult
  /**
   * 语音全文识别结果，当 Type 为
 AsrFullTextRecognition 时有效。
   */
  AsrFullTextTask?: AiRecognitionTaskAsrFullTextResult
  /**
   * 语音翻译结果，当 Type 为 AsrTranslateRecognition 时有效。
   */
  AsrTranslateTask?: AiRecognitionTaskAsrTranslateResult
  /**
   * 文本关键词识别结果，当 Type 为
 OcrWordsRecognition 时有效。
   */
  OcrWordsTask?: AiRecognitionTaskOcrWordsResult
  /**
   * 文本全文识别结果，当 Type 为
 OcrFullTextRecognition 时有效。
   */
  OcrFullTextTask?: AiRecognitionTaskOcrFullTextResult
  /**
   * 物体识别结果，当 Type 为
 ObjectRecognition 时有效。
   */
  ObjectTask?: AiRecognitionTaskObjectResult
}

/**
 * 视频编辑极速高清参数配置。
 */
export interface EditMediaTEHDConfig {
  /**
   * 极速高清类型，可选值：<li>TEHD-100 表示极速高清-100;</li> <li>OFF 表示关闭极速高清。</li>不填表示 OFF。
   */
  Type: string
  /**
   * 视频码率上限，当 Type 指定了极速高清类型时有效。
不填或填0表示由云点播自动设置码率上限。
   */
  MaxVideoBitrate?: number
}

/**
 * 爆款复刻产品信息。
 */
export interface CloneViralProduct {
  /**
   * <p>产品描述。</p>
   */
  Description?: string
  /**
   * <p>产品图的输入信息。</p>
   */
  Images?: Array<CloneViralInputFileInfo>
}
