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
 * 图片段信息
 */
export interface ImageSegments {
  /**
   * 截帧时间。
点播文件：该值为相对于视频偏移时间，单位为秒，例如：0，5，10
直播流：该值为时间戳，例如：1594650717
   */
  OffsetTime?: string
  /**
   * 画面截帧结果详情
   */
  Result?: ImageResult
  /**
   * 时间
   */
  CreatedAt?: string
  /**
   * 截帧毫秒时间
   */
  OffsetusTime?: string
}

/**
 * 文本关键词命中的位置信息
 */
export interface TextPosition {
  /**
   * 命中关键词在文本中的起始位置
   */
  Start?: number
  /**
   * 命中关键词在文本中的结束位置
   */
  End?: number
}

/**
 * 说话人结果
 */
export interface SpeakerResult {
  /**
   * 标签
   */
  Label?: string
  /**
   * 分数
   */
  Score?: number
  /**
   * 开始时间
   */
  StartTime?: number
  /**
   * 结束时间
   */
  EndTime?: number
}

/**
 * 图片输出结果的子结果
 */
export interface ImageResultResult {
  /**
   * 场景
Porn 色情
Sexy 性感
Polity 政治
Illegal 违法
Abuse 谩骂
Terror 暴恐
Ad 广告
   */
  Scene?: string
  /**
   * 是否命中
0 未命中
1 命中
   */
  HitFlag?: number
  /**
   * 审核建议，可选值：
Pass 通过，
Review 建议人审，
Block 确认违规
   */
  Suggestion?: string
  /**
   * 标签
   */
  Label?: string
  /**
   * 子标签
   */
  SubLabel?: string
  /**
   * 分数
   */
  Score?: number
  /**
   * 人物名称列表，如未识别，则为null
   */
  Names?: Array<string>
  /**
   * 图片OCR文本
   */
  Text?: string
  /**
   * 其他详情
   */
  Details?: Array<ImageResultsResultDetail>
  /**
   * 审核命中类型
   */
  HitType?: string
}

/**
 * 出行结果
 */
export interface TravelResult {
  /**
   * 一级标签
   */
  Label?: string
  /**
   * 二级标签
   */
  SubLabel?: string
  /**
   * 风险等级
   */
  RiskLevel?: string
  /**
   * 出行音频角色
   */
  AudioRole?: string
  /**
   * 出行语音文本
   */
  AudioText?: string
  /**
   * 开始时间
   */
  StartTime?: number
  /**
   * 结束时间
   */
  EndTime?: number
}

/**
 * 数据存储信息
 */
export interface StorageInfo {
  /**
   * <p>类型 可选：<br>URL 资源链接类型<br>COS 腾讯云对象存储类型</p>
   */
  Type?: string
  /**
   * <p>资源链接</p>
   */
  Url?: string
  /**
   * <p>腾讯云存储桶信息</p>
   */
  BucketInfo?: BucketInfo
  /**
   * <p>大模型审核场景下，送审的图片列表</p>
   */
  ImageUrlList?: Array<string>
  /**
   * <p>大模型审核场景下，base64编码的审核要求内容</p>
   */
  TextContent?: string
  /**
   * <p>文章标题</p>
   */
  Title?: string
  /**
   * <p>额外信息</p>
   */
  Extra?: string
}

/**
 * 文件桶信息
参考腾讯云存储相关说明 https://cloud.tencent.com/document/product/436/44352
 */
export interface BucketInfo {
  /**
   * 腾讯云对象存储，存储桶名称
   */
  Bucket: string
  /**
   * 地域
   */
  Region: string
  /**
   * 对象Key
   */
  Object: string
}

/**
 * CreateVideoModerationTask返回参数结构体
 */
export interface CreateVideoModerationTaskResponse {
  /**
   * <p>任务创建结果</p>
   */
  Results?: Array<TaskResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ASR识别结果在音频中的起止时间
 */
export interface Sentence {
  /**
   * ASR句子
   */
  Text?: string
  /**
   * 起始时间
   */
  StartTime?: string
  /**
   * 结束时间
   */
  EndTime?: string
}

/**
 * 创建任务时的返回结果
 */
export interface TaskResult {
  /**
   * 请求时传入的DataId
   */
  DataId?: string
  /**
   * TaskId，任务ID
   */
  TaskId?: string
  /**
   * 错误码。如果code为OK，则表示创建成功，其他则参考公共错误码
   */
  Code?: string
  /**
   * 如果错误，该字段表示错误详情
   */
  Message?: string
}

/**
 * 任务输出标签
 */
export interface TaskLabel {
  /**
   * 该字段用于返回检测结果所对应的恶意标签。
返回值：Porn：色情，Abuse：谩骂，Ad：广告；以及其他令人反感、不安全或不适宜的内容类型。
   */
  Label?: string
  /**
   * 审核建议，可选值：
Pass 通过，
Review 建议人审，
Block 确认违规
   */
  Suggestion?: string
  /**
   * 得分，分数是 0 ～ 100
   */
  Score?: number
  /**
   * 命中的二级标签
   */
  SubLabel?: string
}

/**
 * CancelTask请求参数结构体
 */
export interface CancelTaskRequest {
  /**
   * 任务ID
   */
  TaskId: string
}

/**
 * 视频解码参数
 */
export interface DecodeParams {
  /**
   * <p>视频截帧参数</p><p>取值范围：[0, 30]</p>
   */
  ImageFrequency?: number
}

/**
 * 单个视频切片审核详情
 */
export interface VideoSegmentResult {
  /**
   * <p>违规标志 0 未命中 1 命中</p>
   */
  HitFlag?: number
  /**
   * <p>审核建议，可选值： Pass 通过， Review 建议人审， Block 确认违规</p>
   */
  Suggestion?: string
  /**
   * <p>Asr文本内容</p>
   */
  Text?: string
  /**
   * <p>审核结果</p>
   */
  Detail?: Array<VideoLLMDetail>
  /**
   * <p>视频切片存储URL</p>
   */
  VideoUrl?: string
  /**
   * <p>音频切片存储URL</p>
   */
  AudioUrl?: string
  /**
   * <p>切片时长</p>
   */
  Duration?: string
  /**
   * <p>切片请求ID</p>
   */
  RequestId?: string
}

/**
 * DescribeTasks请求参数结构体
 */
export interface DescribeTasksRequest {
  /**
   * 该参数表示任务列表每页展示的任务条数，**默认值为10，最大值为100**（每页展示10条任务）。
   */
  Limit?: number
  /**
   * 该参数表示任务筛选器的输入参数，可根据业务类型、审核文件类型、处理建议及任务状态筛选想要查看的审核任务，具体参数内容请参见TaskFilter数据结构的详细描述。
   */
  Filter?: TaskFilter
  /**
   * 该参数表示翻页时使用的Token信息，由系统自动生成，并在翻页时向下一个生成的页面传递此参数，以方便快速翻页功能的实现。当到最后一页时，该字段为空。
   */
  PageToken?: string
  /**
   * 该参数表示任务列表的开始时间，格式为ISO8601标准的时间戳。**默认值为最近3天**，若传入该参数，则在这一时间到EndTime之间的任务将会被筛选出来。<br>备注：该参数与Filter共同起到任务筛选作用，二者作用无先后顺序。
   */
  StartTime?: string
  /**
   * 该参数表示任务列表的结束时间，格式为ISO8601标准的时间戳。**默认值为空**，若传入该参数，则在这StartTime到这一时间之间的任务将会被筛选出来。<br>备注：该参数与Filter共同起到任务筛选作用，二者作用无先后顺序。
   */
  EndTime?: string
}

/**
 * DescribeTaskDetail返回参数结构体
 */
export interface DescribeTaskDetailResponse {
  /**
   * <p>该字段用于返回创建视频审核任务后返回的任务ID（在Results参数中），用于标识需要查询任务详情的审核任务。</p>
   */
  TaskId?: string
  /**
   * <p>该字段用于返回调用视频审核接口时传入的数据ID参数，方便数据的辨别和管理。</p>
   */
  DataId?: string
  /**
   * <p>该字段用于返回调用视频审核接口时传入的BizType参数，方便数据的辨别和管理。</p>
   */
  BizType?: string
  /**
   * <p>该字段用于返回调用视频审核接口时传入的TaskInput参数中的任务名称，方便任务的识别与管理。</p>
   */
  Name?: string
  /**
   * <p>该字段用于返回所查询内容的任务状态。<br><br>取值：<strong>FINISH</strong>（任务已完成）、<strong>PENDING</strong> （任务等待中）、<strong>RUNNING</strong> （任务进行中）、<strong>ERROR</strong> （任务出错）、<strong>CANCELLED</strong> （任务已取消）。</p>
   */
  Status?: string
  /**
   * <p>该字段用于返回调用视频审核接口时输入的视频审核类型，取值为：<strong>VIDEO</strong>（点播视频）、<strong>LIVE_VIDEO</strong>（直播视频）和<strong>VIDEO_AIGC</strong>（AI生成检测），默认值为VIDEO。</p>
   */
  Type?: string
  /**
   * <p>该字段用于返回基于恶意标签的后续操作建议。当您获取到判定结果后，返回值表示系统推荐的后续操作；建议您按照业务所需，对不同违规类型与建议值进行处理。<br>返回值：<strong>Block</strong>：建议屏蔽，<strong>Review</strong> ：建议人工复审，<strong>Pass</strong>：建议通过</p>
   */
  Suggestion?: string
  /**
   * <p>该字段用于返回检测结果所对应的恶意标签。<br>返回值：<strong>Porn</strong>：色情，<strong>Abuse</strong>：谩骂，<strong>Ad</strong>：广告，<strong>Custom</strong>：自定义违规；以及其他令人反感、不安全或不适宜的内容类型。</p>
   */
  Labels?: Array<TaskLabel>
  /**
   * <p>该字段用于返回输入媒体文件的详细信息，包括编解码格式、分片时长等信息。详细内容敬请参考MediaInfo数据结构的描述。</p>
   */
  MediaInfo?: MediaInfo
  /**
   * <p>该字段用于返回审核服务的媒体内容信息，主要包括传入文件类型和访问地址。</p>
   */
  InputInfo?: InputInfo
  /**
   * <p>该字段用于返回被查询任务创建的时间，格式采用 ISO 8601标准。</p>
   */
  CreatedAt?: string
  /**
   * <p>该字段用于返回被查询任务最后更新时间，格式采用 ISO 8601标准。</p>
   */
  UpdatedAt?: string
  /**
   * <p>在秒后重试</p>
   */
  TryInSeconds?: number
  /**
   * <p>该字段用于返回视频中截帧审核的结果，详细返回内容敬请参考ImageSegments数据结构的描述。</p>
   */
  ImageSegments?: Array<ImageSegments>
  /**
   * <p>该字段用于返回视频中音频审核的结果，详细返回内容敬请参考AudioSegments数据结构的描述。</p>
   */
  AudioSegments?: Array<AudioSegments>
  /**
   * <p>当任务状态为Error时，返回对应错误的类型，取值：<br><strong>DECODE_ERROR</strong>: 解码失败。（输入资源中可能包含无法解码的视频）<br><strong>URL_ERROR</strong>：下载地址验证失败。<br><strong>TIMEOUT_ERROR</strong>：处理超时。<br><strong>CALLBACK_ERRORR</strong>：回调错误。<br><strong>MODERATION_ERROR</strong>：审核失败。<br><strong>URL_NOT_SUPPORTED</strong>：源文件太大或没有图片音频帧<br>任务状态非Error时默认返回为空。</p>
   */
  ErrorType?: string
  /**
   * <p>当任务状态为Error时，该字段用于返回对应错误的详细描述，任务状态非Error时默认返回为空。</p>
   */
  ErrorDescription?: string
  /**
   * <p>该字段用于返回检测结果所对应的标签。如果未命中恶意，返回Normal，如果命中恶意，则返回Labels中优先级最高的标签</p>
   */
  Label?: string
  /**
   * <p>该字段用于返回音频文件识别出的对应文本内容，最大支持<strong>前1000个字符</strong>。</p>
   */
  AudioText?: string
  /**
   * <p>该字段用于返回音频文件识别出的对应文本内容。</p>
   */
  Asrs?: Array<RcbAsr>
  /**
   * <p>该字段用于返回检测结果明细数据相关的cos url</p>
   */
  SegmentCosUrlList?: SegmentCosUrlList
  /**
   * <p>该字段用于返回视频中视频切片审核的结果</p>
   */
  VideoSegments?: Array<VideoSegment>
  /**
   * <p>命中信息</p>
   */
  HitSnippetInfos?: Array<HitSnippetInfo>
  /**
   * <p>业务自定义Tag</p>
   */
  BizTag?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音视频任务结构
 */
export interface TaskInput {
  /**
   * <p>数据ID</p>
   */
  DataId?: string
  /**
   * <p>任务名</p>
   */
  Name?: string
  /**
   * <p>任务输入</p>
   */
  Input?: StorageInfo
  /**
   * <p>视频解码参数</p>
   */
  DecodeParams?: DecodeParams
}

/**
 * DescribeTaskDetail请求参数结构体
 */
export interface DescribeTaskDetailRequest {
  /**
   * <p>任务ID，创建任务后返回的TaskId字段</p>
   */
  TaskId: string
  /**
   * <p>是否展示所有分片，默认只展示命中规则的分片</p>
   */
  ShowAllSegments?: boolean
}

/**
 * 用户信息
 */
export interface User {
  /**
   * 业务用户ID 如填写，会根据账号历史恶意情况，判定消息有害结果，特别是有利于可疑恶意情况下的辅助判断。账号可以填写微信uin、QQ号、微信openid、QQopenid、字符串等。该字段和账号类别确定唯一账号。
   */
  UserId?: string
  /**
   * 该字段表示业务用户ID对应的账号类型，取值：1-微信uin，2-QQ号，3-微信群uin，4-qq群号，5-微信openid，6-QQopenid，7-其它string。
该字段与账号ID参数（UserId）配合使用可确定唯一账号。
   * @deprecated
   */
  AccountType?: string
  /**
   * 用户昵称
   * @deprecated
   */
  Nickname?: string
  /**
   * 性别 默认0 未知 1 男性 2 女性
   * @deprecated
   */
  Gender?: number
  /**
   * 年龄 默认0 未知
   * @deprecated
   */
  Age?: number
  /**
   * 用户等级，默认0 未知 1 低 2 中 3 高
   * @deprecated
   */
  Level?: number
  /**
   * 手机号
   * @deprecated
   */
  Phone?: string
  /**
   * 用户简介，长度不超过5000字
   * @deprecated
   */
  Desc?: string
  /**
   * 用户头像图片链接
   * @deprecated
   */
  HeadUrl?: string
  /**
   * 群聊场景房间ID
   * @deprecated
   */
  RoomId?: string
  /**
   * 群聊场景群ID
   * @deprecated
   */
  GroupId?: string
  /**
   * 群聊场景群用户数
   * @deprecated
   */
  GroupSize?: number
  /**
   * 消息接收者ID
   * @deprecated
   */
  ReceiverId?: string
  /**
   * 消息生成时间，毫秒
   * @deprecated
   */
  SendTime?: string
}

/**
 * 歌曲识别结果
 */
export interface LabelResult {
  /**
   * 场景
   */
  Scene?: string
  /**
   * 建议
   */
  Suggestion?: number
  /**
   * 标签
   */
  Label?: string
  /**
   * 名字
   */
  Name?: string
  /**
   * 分数
   */
  Score?: number
  /**
   * 开始时间
   */
  StartTime?: number
  /**
   * 结束时间
   */
  EndTime?: number
}

/**
 * 具体场景下的图片识别结果
 */
export interface ImageResultsResultDetail {
  /**
   * 任务名称
   */
  Name?: string
  /**
   * OCR识别文本
   */
  Text?: string
  /**
   * 位置信息
   */
  Location?: ImageResultsResultDetailLocation
  /**
   * 标签
   */
  Label?: string
  /**
   * 库ID
   */
  LibId?: string
  /**
   * 库名称
   */
  LibName?: string
  /**
   * 命中的关键词
   */
  Keywords?: Array<string>
  /**
   * 建议
   */
  Suggestion?: string
  /**
   * 得分
   */
  Score?: number
  /**
   * 子标签码
   */
  SubLabelCode?: string
  /**
   * 子标签
   */
  SubLabel?: string
  /**
   * Ocr文本命中信息
   */
  OcrHitInfos?: Array<OcrHitInfo>
}

/**
 * 单个视频切片审核结果
 */
export interface VideoSegment {
  /**
   * <p>视频切片审核结果</p>
   */
  Result?: VideoSegmentResult
  /**
   * <p>视频切片的起始时间偏移</p>
   */
  OffsetTime?: string
  /**
   * <p>切片保存时间</p>
   */
  CreatedAt?: string
}

/**
 * 位置信息
 */
export interface Rect {
  /**
   * <p>X坐标</p>
   */
  X?: number
  /**
   * <p>Y坐标</p>
   */
  Y?: number
  /**
   * <p>宽</p>
   */
  Width?: number
  /**
   * <p>高</p>
   */
  Height?: number
  /**
   * <p>旋转角度</p>
   */
  Rotate?: number
}

/**
 * 输入信息详情
 */
export interface InputInfo {
  /**
   * <p>传入的类型可选：URL，COS</p>
   */
  Type?: string
  /**
   * <p>Url地址</p>
   */
  Url?: string
  /**
   * <p>桶信息。当输入当时COS时，该字段不为空</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BucketInfo?: string
  /**
   * <p>大模型审核可选输入图片列表</p>
   */
  ImageUrlList?: Array<string>
  /**
   * <p>大模型审核场景下，base64编码的审核要求内容</p>
   */
  TextContent?: string
  /**
   * <p>文章标题</p>
   */
  Title?: string
  /**
   * <p>其他信息</p>
   */
  Extra?: string
}

/**
 * Ocr命中信息
 */
export interface OcrHitInfo {
  /**
   * 关键词
   */
  Type?: string
  /**
   * 关键词内容
   */
  Keyword?: string
  /**
   * 自定义库名
   */
  LibName?: string
  /**
   * 位置信息
   */
  Positions?: Array<TextPosition>
}

/**
 * CreateVideoModerationTask请求参数结构体
 */
export interface CreateVideoModerationTaskRequest {
  /**
   * <p>该字段表示特定审核策略的编号，用于接口调度。需要提前在<a href="https://console.cloud.tencent.com/cms/clouds/manage">内容安全控制台</a>中创建策略后获取该Biztype字段，传入该字段，会根据业务场景在审核时调用相应的审核策略。 备注：Biztype仅为数字、字母与下划线的组合，长度为3-32个字符；不同Biztype关联不同的业务场景与识别能力策略，调用前请确认正确的Biztype。</p>
   */
  BizType: string
  /**
   * <p>任务类型：可选VIDEO（点播视频），LIVE_VIDEO（直播视频），VIDEO_AIGC（AI生成检测）</p>
   */
  Type: string
  /**
   * <p>输入的任务信息，最多可以同时创建10个任务</p>
   */
  Tasks: Array<TaskInput>
  /**
   * <p>可选参数，该字段表示回调签名的key信息，用于保证数据的安全性。 签名方法为在返回的HTTP头部添加 X-Signature 的字段，值为： seed + body 的 SHA256 编码和Hex字符串，在收到回调数据后，可以根据返回的body，用 <strong>sha256(seed + body)</strong>, 计算出 <code>X-Signature</code> 进行验证。<br>具体使用实例可参考 <a href="https://cloud.tencent.com/document/product/1265/104001#42dd87d2-580f-46cf-a953-639a787d1eda">回调签名示例</a>。</p>
   */
  Seed?: string
  /**
   * <p>接收审核信息回调地址。如果设置了该字段，在审核过程中发现违规音频片段和画面截帧结果将发送至该接口。更多详情请参阅<a href="https://cloud.tencent.com/document/product/1265/104001">回调配置说明</a>。</p>
   */
  CallbackUrl?: string
  /**
   * <p>审核排队优先级。当您有多个视频审核任务排队时，可以根据这个参数控制排队优先级。用于处理插队等逻辑。默认该参数为0</p>
   */
  Priority?: number
  /**
   * <p>该字段表示待检测对象对应的用户相关信息，若填入则可甄别相应违规风险用户</p>
   */
  User?: User
  /**
   * <p>业务自定义Tag</p>
   */
  BizTag?: string
}

/**
 * DescribeTasks返回参数结构体
 */
export interface DescribeTasksResponse {
  /**
   * 该字段用于返回当前查询的任务总量，格式为int字符串。
   */
  Total?: string
  /**
   * 该字段用于返回当前页的任务详细数据，具体输出内容请参见TaskData数据结构的详细描述。
   */
  Data?: Array<TaskData>
  /**
   * 该字段用于返回翻页时使用的Token信息，由系统自动生成，并在翻页时向下一个生成的页面传递此参数，以方便快速翻页功能的实现。当到最后一页时，该字段为空。
   */
  PageToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频小语种检测结果
 */
export interface AudioResultDetailLanguageResult {
  /**
   * 语种
   */
  Label?: string
  /**
   * 得分
   */
  Score?: number
  /**
   * 开始时间
   */
  StartTime?: number
  /**
   * 结束时间
   */
  EndTime?: number
  /**
   * 子标签码
   */
  SubLabelCode?: string
}

/**
 * Cos TaskFilter
 */
export interface TaskFilter {
  /**
   * 任务业务类型
   */
  BizType?: string
  /**
   * 任务类型，可选：VIDEO，AUDIO， LIVE_VIDEO, LIVE_AUDIO
   */
  Type?: string
  /**
   * 建议，可选：Pass, Review,Block
   */
  Suggestion?: string
  /**
   * 状态，可选：PENDING，RUNNING，ERROR，FINISH，CANCELLED
   */
  TaskStatus?: string
}

/**
 * 识别类标签结果信息
 */
export interface RecognitionResult {
  /**
   * 可能的取值有：Teenager 、Gender
   */
  Label?: string
  /**
   * 识别标签列表
   */
  Tags?: Array<Tag>
}

/**
 * 大模型原子能力审核明细
 */
export interface VideoLLMDetail {
  /**
   * <p>命中的标签名</p>
   */
  LabelName?: string
  /**
   * <p>命中标签的原因</p>
   */
  Reason?: string
  /**
   * <p>命中的文本内容</p>
   */
  TargetText?: Array<string>
  /**
   * <p>违规建议</p>
   */
  Suggestion?: string
  /**
   * <p>其他信息</p>
   */
  Extra?: string
}

/**
 * 命中文本偏移信息
 */
export interface Position {
  /**
   * <p>起始偏移</p>
   */
  Start?: number
  /**
   * <p>结束偏移</p>
   */
  End?: number
}

/**
 * CancelTask返回参数结构体
 */
export interface CancelTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频ASR文本审核结果
 */
export interface AudioResultDetailTextResult {
  /**
   * 该字段用于返回检测结果所对应的恶意标签。<br>返回值：**Normal**：正常，**Porn**：色情，**Abuse**：谩骂，**Ad**：广告，**Custom**：自定义违规；以及其他令人反感、不安全或不适宜的内容类型。
   */
  Label?: string
  /**
   * 该字段用于返回ASR识别出的文本内容命中的关键词信息，用于标注内容违规的具体原因（如：加我微信）。该参数可能会有多个返回值，代表命中的多个关键词；若返回值为空，Score不为空，则代表识别结果所对应的恶意标签（Label）来自于语义模型判断的返回值。
   */
  Keywords?: Array<string>
  /**
   * 该字段**仅当Label为Custom：自定义关键词时该参数有效**,用于返回自定义库的ID，以方便自定义库管理和配置。
   */
  LibId?: string
  /**
   * 该字段**仅当Label为Custom：自定义关键词时该参数有效**,用于返回自定义库的名称,以方便自定义库管理和配置。
   */
  LibName?: string
  /**
   * 该字段用于返回当前标签下的置信度，取值范围：0（**置信度最低**）-100（**置信度最高**），越高代表文本越有可能属于当前返回的标签；如：*色情 99*，则表明该文本非常有可能属于色情内容。
   */
  Score?: number
  /**
   * 该字段用于返回自定义关键词对应的词库类型，取值为**1**（黑白库）和**2**（自定义关键词库），若未配置自定义关键词库,则默认值为1（黑白库匹配）。
   */
  LibType?: number
  /**
   * 该字段用于返回后续操作建议。当您获取到判定结果后，返回值表示具体的后续建议操作。<br>
返回值：**Block**：建议屏蔽，**Review** ：建议人工复审，**Pass**：建议通过
   */
  Suggestion?: string
  /**
   * 该字段用于返回当前标签（Lable）下的二级标签。
   */
  SubLabel?: string
  /**
   * 该字段用于返回命中的关键词信息
   */
  HitInfos?: Array<OcrHitInfo>
}

/**
 * 明细数据相关的cos url
 */
export interface SegmentCosUrlList {
  /**
   * 全量图片片段的cos url
   */
  ImageAllUrl?: string
  /**
   * 全量音频片段的cos url
   */
  AudioAllUrl?: string
  /**
   * 违规图片片段的cos url
   */
  ImageBlockUrl?: string
  /**
   * 违规音频片段的cos url
   */
  AudioBlockUrl?: string
  /**
   * 全量音频识别文本的cos url
   */
  AsrUrl?: string
}

/**
 * 审核切片asr文本信息
 */
export interface RcbAsr {
  /**
   * 该字段用于返回音频文件识别出的对应文本内容，最大支持**前1000个字符**。
   */
  Text?: string
  /**
   * 该字段用于返回被查询任务创建的时间，格式采用 ISO 8601标准。
   */
  CreatedAt?: string
}

/**
 * 音频输出参数
 */
export interface AudioResult {
  /**
   * <p>该字段用于返回审核内容是否命中审核模型；取值：0（<strong>未命中</strong>）、1（<strong>命中</strong>）。</p>
   */
  HitFlag?: number
  /**
   * <p>该字段用于返回检测结果所对应的恶意标签。<br>返回值：<strong>Normal</strong>：正常，<strong>Porn</strong>：色情，<strong>Abuse</strong>：谩骂，<strong>Ad</strong>：广告，<strong>Custom</strong>：自定义违规；以及其他令人反感、不安全或不适宜的内容类型。</p>
   */
  Label?: string
  /**
   * <p>该字段用于返回后续操作建议。当您获取到判定结果后，返回值表示具体的后续建议操作。<br><br>返回值：<strong>Block</strong>：建议屏蔽，<strong>Review</strong> ：建议人工复审，<strong>Pass</strong>：建议通过</p>
   */
  Suggestion?: string
  /**
   * <p>该字段用于返回当前标签下的置信度，取值范围：0（<strong>置信度最低</strong>）-100（<strong>置信度最高</strong> ），越高代表文本越有可能属于当前返回的标签；如：<em>色情 99</em>，则表明该文本非常有可能属于色情内容。</p>
   */
  Score?: number
  /**
   * <p>该字段用于返回音频文件经ASR识别后的文本信息。最长可识别<strong>5小时</strong>的音频文件，若超出时长限制，接口将会报错。</p>
   */
  Text?: string
  /**
   * <p>该字段用于返回审核结果的访问链接（URL）。<br>备注：链接默认有效期为12小时。如果您需要更长时效的链接，请使用<a href="https://cloud.tencent.com/document/product/1265/104001">COS预签名</a>功能更新签名时效。</p>
   */
  Url?: string
  /**
   * <p>该字段用于返回音频文件的时长，单位为毫秒。</p>
   */
  Duration?: string
  /**
   * <p>该字段用于返回输入参数中的额外附加信息（Extra），如未配置则默认返回值为空。<br>备注：不同客户或Biztype下返回信息不同，如需配置该字段请提交工单咨询或联系售后专员处理。</p>
   */
  Extra?: string
  /**
   * <p>该字段用于返回音频文件经ASR识别后产生的文本的详细审核结果。具体结果内容请参见AudioResultDetailLanguageResult数据结构的细节描述。</p>
   */
  TextResults?: Array<AudioResultDetailTextResult>
  /**
   * <p>该字段用于返回音频文件呻吟检测的详细审核结果。具体结果内容请参见AudioResultDetailMoanResult数据结构的细节描述。</p>
   */
  MoanResults?: Array<AudioResultDetailMoanResult>
  /**
   * <p>该字段用于返回音频小语种检测的详细审核结果。具体结果内容请参见AudioResultDetailLanguageResult数据结构的细节描述。</p>
   */
  LanguageResults?: Array<AudioResultDetailLanguageResult>
  /**
   * <p>该字段用于返回当前标签（Lable）下的二级标签。</p>
   */
  SubLabel?: string
  /**
   * <p>识别类标签结果信息列表</p>
   */
  RecognitionResults?: Array<RecognitionResult>
  /**
   * <p>该字段用于返回音频文件说话人检测的详细审核结果</p>
   */
  SpeakerResults?: Array<SpeakerResult>
  /**
   * <p>该字段用于返回音频文件出行检测的详细审核结果</p>
   */
  TravelResults?: Array<TravelResult>
  /**
   * <p>该字段用于返回音频文件的三级标签</p>
   */
  SubTag?: string
  /**
   * <p>该字段用于返回音频文件的三级标签码</p>
   */
  SubTagCode?: string
  /**
   * <p>该字段用于返回音频文件歌曲识别的详细审核结果</p>
   */
  LabelResults?: Array<LabelResult>
  /**
   * <p>审核命中类型</p>
   */
  HitType?: string
  /**
   * <p>ASR句子的起止时间</p>
   */
  Sentences?: Array<Sentence>
  /**
   * <p>切片请求ID</p>
   */
  RequestId?: string
  /**
   * <p>命中信息</p>
   */
  HitSnippetInfos?: Array<HitSnippetInfo>
}

/**
 * 音频呻吟审核结果
 */
export interface AudioResultDetailMoanResult {
  /**
   * 该字段用于返回检测结果需要检测的内容类型，此处固定为**Moan**（呻吟）以调用呻吟检测功能。
   */
  Label?: string
  /**
   * 该字段用于返回呻吟检测的置信度，取值范围：0（**置信度最低**）-100（**置信度最高**），越高代表音频越有可能属于呻吟内容。
   */
  Score?: number
  /**
   * 该字段用于返回对应呻吟标签的片段在音频文件内的开始时间，单位为毫秒。
   */
  StartTime?: number
  /**
   * 该字段用于返回对应呻吟标签的片段在音频文件内的结束时间，单位为毫秒。
   */
  EndTime?: number
  /**
   * *内测中，敬请期待*
   */
  SubLabelCode?: string
  /**
   * 该字段用于返回当前标签（Lable）下的二级标签。
   */
  SubLabel?: string
  /**
   * 该字段用于返回基于恶意标签的后续操作建议。当您获取到判定结果后，返回值表示系统推荐的后续操作；建议您按照业务所需，对不同违规类型与建议值进行处理。<br>返回值：**Block**：建议屏蔽，**Review** ：建议人工复审，**Pass**：建议通过
   */
  Suggestion?: string
}

/**
 * 任务数据
 */
export interface TaskData {
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 输入的数据ID
   */
  DataId?: string
  /**
   * 业务类型
   */
  BizType?: string
  /**
   * 任务名称
   */
  Name?: string
  /**
   * 状态，可选：PENDING，RUNNING，ERROR，FINISH，CANCELLED
   */
  Status?: string
  /**
   * 任务类型
   */
  Type?: string
  /**
   * 处理建议
   */
  Suggestion?: string
  /**
   * 标签
   */
  Labels?: Array<TaskLabel>
  /**
   * 媒体信息
   */
  MediaInfo?: MediaInfo
  /**
   * 输入信息
   */
  InputInfo?: InputInfo
  /**
   * 创建时间
   */
  CreatedAt?: string
  /**
   * 更新时间
   */
  UpdatedAt?: string
}

/**
 * 媒体类型
 */
export interface MediaInfo {
  /**
   * 编码格式
   */
  Codecs?: string
  /**
   * 流检测时分片时长
注意：此字段可能返回 0，表示取不到有效值。
   */
  Duration?: number
  /**
   * 宽，单位为像素
   */
  Width?: number
  /**
   * 高，单位为像素
   */
  Height?: number
  /**
   * 封面
   */
  Thumbnail?: string
}

/**
 * 音频切片识别标签
 */
export interface Tag {
  /**
   * 根据Label字段确定具体名称：
当Label 为Teenager 时 Name可能取值有：Teenager 
当Label 为Gender 时 Name可能取值有：Male 、Female
   */
  Name?: string
  /**
   * 置信分：0～100，数值越大表示置信度越高
   */
  Score?: number
  /**
   * 识别开始偏移时间，单位：毫秒
   */
  StartTime?: number
  /**
   * 识别结束偏移时间，单位：毫秒
   */
  EndTime?: number
}

/**
 * 命中信息
 */
export interface HitSnippetInfo {
  /**
   * <p>命中内容</p>
   */
  Target?: string
  /**
   * <p>文本命中的文本块</p>
   */
  Snippet?: string
  /**
   * <p>命中场景</p>
   */
  Scene?: string
  /**
   * <p>命中类型</p>
   */
  AtomicCategory?: string
  /**
   * <p>命中类型库/模型名称</p>
   */
  AtomicName?: string
  /**
   * <p>命中原子能力</p>
   */
  AtomicId?: string
  /**
   * <p>命中单位</p>
   */
  UnitId?: string
  /**
   * <p>命中单位名称</p>
   */
  UnitName?: string
  /**
   * <p>命中颗粒ID</p>
   */
  ParticleId?: string
  /**
   * <p>命中文本在原文起始位置</p>
   */
  Positions?: Array<Position>
  /**
   * <p>命中图片框位置</p>
   */
  Rect?: Rect
  /**
   * <p>命中音时间位置</p>
   */
  Duration?: Duration
  /**
   * <p>分数</p>
   */
  Score?: number
}

/**
 * 声音段信息
 */
export interface AudioSegments {
  /**
   * 截帧时间。
点播文件：该值为相对于视频偏移时间，单位为秒，例如：0，5，10
直播流：该值为时间戳，例如：1594650717
   */
  OffsetTime?: string
  /**
   * 结果集
   */
  Result?: AudioResult
  /**
   * 创建时间
   */
  CreatedAt?: string
}

/**
 * 命中音时间位置
 */
export interface Duration {
  /**
   * <p>音频开始偏移</p><p>单位：s</p>
   */
  Start?: number
  /**
   * <p>音频结束偏移</p><p>单位：s</p>
   */
  End?: number
}

/**
 * 图片详情位置信息
 */
export interface ImageResultsResultDetailLocation {
  /**
   * x坐标
   */
  X?: number
  /**
   * y坐标
   */
  Y?: number
  /**
   * 宽度
   */
  Width?: number
  /**
   * 高度
   */
  Height?: number
  /**
   * 旋转角度
   */
  Rotate?: number
}

/**
 * Result结果详情
 */
export interface ImageResult {
  /**
   * <p>违规标志<br>0 未命中<br>1 命中</p>
   */
  HitFlag?: number
  /**
   * <p>命中的标签<br>Porn 色情<br>Sexy 性感<br>Polity 政治<br>Illegal 违法<br>Abuse 谩骂<br>Terror 暴恐<br>Ad 广告</p>
   */
  Label?: string
  /**
   * <p>审核建议，可选值：<br>Pass 通过，<br>Review 建议人审，<br>Block 确认违规</p>
   */
  Suggestion?: string
  /**
   * <p>得分</p>
   */
  Score?: number
  /**
   * <p>画面截帧图片结果集</p>
   */
  Results?: Array<ImageResultResult>
  /**
   * <p>该字段用于返回审核结果的访问链接（URL）。<br>备注：链接默认有效期为12小时。如果您需要更长时效的链接，请使用<a href="https://cloud.tencent.com/document/product/1265/104001">COS预签名</a>功能更新签名时效。</p>
   */
  Url?: string
  /**
   * <p>附加字段</p>
   */
  Extra?: string
  /**
   * <p>二级标签</p>
   */
  SubLabel?: string
  /**
   * <p>场景结果</p>
   */
  RecognitionResults?: Array<RecognitionResult>
  /**
   * <p>审核命中类型</p>
   */
  HitType?: string
  /**
   * <p>截帧请求ID</p>
   */
  RequestId?: string
  /**
   * <p>命中信息</p>
   */
  HitSnippetInfos?: Array<HitSnippetInfo>
}
