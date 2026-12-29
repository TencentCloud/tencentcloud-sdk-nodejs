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
 * DescribeAsyncTextToSpeech请求参数结构体
 */
export interface DescribeAsyncTextToSpeechRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * ModifyCloudSliceTask返回参数结构体
 */
export interface ModifyCloudSliceTaskResponse {
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudModeration返回参数结构体
 */
export interface DescribeCloudModerationResponse {
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId?: string
  /**
   * <p>AI内容理解任务的状态信息。Idle:表示当前任务空闲中,InProgress:表示当前任务正在进行中,Exited:表示当前任务正在退出的过程中。</p><p>枚举值：</p><ul><li>InProgress： 进行中</li></ul>
   */
  Status?: string
  /**
   * <p>订阅黑白名单</p>
   */
  SubscribeStreamUserIds?: SubscribeModerationUserIds
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartStreamIngest返回参数结构体
 */
export interface StartStreamIngestResponse {
  /**
   * 输入在线媒体流的任务 ID。任务 ID 是对一次输入在线媒体流生命周期过程的唯一标识，结束任务时会失去意义。任务 ID 需要业务保存下来，作为下次针对这个任务操作的参数。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 机器人参数
 */
export interface AgentConfig {
  /**
   * 机器人的UserId，用于进房发起任务。【注意】这个UserId不能与当前房间内的主播观众[UserId](https://cloud.tencent.com/document/product/647/46351#userid)重复。如果一个房间发起多个任务时，机器人的UserId也不能相互重复，否则会中断前一个任务。需要保证机器人UserId在房间内唯一。
   */
  UserId: string
  /**
   * 机器人UserId对应的校验签名，即UserId和UserSig相当于机器人进房的登录密码，具体计算方法请参考TRTC计算[UserSig](https://cloud.tencent.com/document/product/647/45910#UserSig)的方案。
   */
  UserSig: string
  /**
   * 机器人拉流的UserId, 填写后，机器人会拉取该UserId的流进行实时处理
   */
  TargetUserId: string
  /**
   * 房间内超过MaxIdleTime 没有推流，后台自动关闭任务，默认值是60s。
   */
  MaxIdleTime?: number
  /**
   * 机器人的欢迎语
   */
  WelcomeMessage?: string
  /**
   * 智能打断模式，默认为0，0表示服务端自动打断，1表示服务端不打断，由端上发送打断信令进行打断
   */
  InterruptMode?: number
  /**
   * InterruptMode为0时使用，单位为毫秒，默认为500ms。表示服务端检测到持续InterruptSpeechDuration毫秒的人声则进行打断。
   */
  InterruptSpeechDuration?: number
  /**
   * 控制新一轮对话的触发方式，默认为0。
- 0表示当服务端语音识别检测出的完整一句话后，自动触发一轮新的对话。
- 1表示客户端在收到字幕消息后，自行决定是否手动发送聊天信令触发一轮新的对话。
   */
  TurnDetectionMode?: number
  /**
   * 是否过滤掉用户只说了一个字的句子，true表示过滤，false表示不过滤，默认值为true
   */
  FilterOneWord?: boolean
  /**
   * 欢迎消息优先级，0默认，1高优，高优不能被打断。
   */
  WelcomeMessagePriority?: number
  /**
   * 用于过滤LLM返回内容，不播放括号中的内容。
1：中文括号（）
2：英文括号()
3：中文方括号【】
4：英文方括号[]
5：英文花括号{}
默认值为空，表示不进行过滤。
   */
  FilterBracketsContent?: number
  /**
   * 环境音设置
   */
  AmbientSound?: AmbientSound
  /**
   * 声纹配置
   */
  VoicePrint?: VoicePrint
  /**
   * 语义断句检测
   */
  TurnDetection?: TurnDetection
  /**
   * 机器人字幕显示模式。
- 0表示尽快显示，不会和音频播放进行同步。此时字幕全量下发，后面的字幕会包含前面的字幕。
- 1表示句子级别的实时显示，会和音频播放进行同步，只有当前句子对应的音频播放完后，下一条字幕才会下发。此时字幕增量下发，端上需要把前后的字幕进行拼接才是完整字幕。
   */
  SubtitleMode?: number
  /**
   * 打断词列表，在AI说话期间，只有说出列表中的打断词才会打断AI说话。
注意：打断词不会触发AI回复。
   */
  InterruptWordList?: Array<string>
}

/**
 * 伴生转录术语表项
 */
export interface TerminologyItem {
  /**
   * <p>翻译目标语言。</p>
   */
  TargetLang: string
  /**
   * <p>翻译目标语言对应的翻译术语配置。</p>
   */
  Terminology: Array<TermPair>
}

/**
 * 直播流ai内容理解参数
 */
export interface LiveModerationParams {
  /**
   * <p>AI 内容理解任务类型</p><p>枚举值：</p><ul><li>1： 音频切片理解</li><li>2： 视频截帧理解</li><li>3： 音视切片+视频截帧理解 </li></ul><p>默认值：3</p>
   */
  ModerationType?: number
  /**
   * <p>持续没有上行推流的状态超过MaxIdleTime的时长，自动停止切片。</p><p>取值范围：[30, 1800]</p><p>单位：秒</p><p>默认值：30</p>
   */
  MaxIdleTime?: number
  /**
   * <p>视频截帧间隔</p><p>取值范围：[1, 60]</p><p>单位：秒</p><p>默认值：5</p>
   */
  SliceVideo?: number
  /**
   * <p>音频切片时长</p><p>取值范围：[5, 60]</p><p>单位：秒</p><p>默认值：15</p>
   */
  SliceAudio?: number
  /**
   * <p>是否保存文件</p><p>枚举值：</p><ul><li>0： 0不保存</li><li>1： 1保存所有</li><li>2： 仅命中</li></ul><p>默认值：1</p>
   */
  SaveModerationFile?: number
  /**
   * <p>是否回调所有内容理解结果</p><p>枚举值：</p><ul><li>0： 回调所有结果</li><li>1： 仅回调命中结果</li></ul><p>默认值：0</p>
   */
  CallbackAllResults?: number
}

/**
 * CreatePicture请求参数结构体
 */
export interface CreatePictureRequest {
  /**
   * 应用id
   */
  SdkAppId: number
  /**
   * 图片内容经base64编码后的string格式,最大长度为2M
   */
  Content: string
  /**
   * 图片后缀名
   */
  Suffix: string
  /**
   * 图片长度
   */
  Height: number
  /**
   * 图片宽度
   */
  Width: number
  /**
   * 显示位置x轴方向
   */
  XPosition: number
  /**
   * 显示位置y轴方向
   */
  YPosition: number
}

/**
 * 指定订阅流白名单或者黑名单，音频的白名单和音频黑名单不能同时设置，视频亦然。同时实际并发订阅的媒体流路数最大支持25路流，混流场景下视频的多画面最大支持24画面。支持通过设置".*$"通配符，来前缀匹配黑白名单的UserId，注意房间里不能有和通配符规则相同的用户，否则将视为订阅具体用户，前缀规则会失效。
 */
export interface SubscribeModerationUserIds {
  /**
   * 订阅音频流白名单，指定订阅哪几个UserId的音频流，例如["1", "2", "3"], 代表订阅UserId 1，2，3的音频流；["1.*$"], 代表订阅UserId前缀为1的音频流。默认不填订阅房间内所有的音频流，订阅列表用户数不超过32。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscribeAudioUserIds?: Array<string>
  /**
   * 订阅音频流黑名单，指定不订阅哪几个UserId的音频流，例如["1", "2", "3"], 代表不订阅UserId 1，2，3的音频流；["1.*$"], 代表不订阅UserId前缀为1的音频流。默认不填订阅房间内所有音频流，订阅列表用户数不超过32。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnSubscribeAudioUserIds?: Array<string>
  /**
   * 订阅视频流白名单，指定订阅哪几个UserId的视频流，例如["1", "2", "3"], 代表订阅UserId  1，2，3的视频流；["1.*$"], 代表订阅UserId前缀为1的视频流。默认不填订阅房间内所有视频流，订阅列表用户数不超过32。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubscribeVideoUserIds?: Array<string>
  /**
   * 订阅视频流黑名单，指定不订阅哪几个UserId的视频流，例如["1", "2", "3"], 代表不订阅UserId  1，2，3的视频流；["1.*$"], 代表不订阅UserId前缀为1的视频流。默认不填订阅房间内所有视频流，订阅列表用户数不超过32。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UnSubscribeVideoUserIds?: Array<string>
}

/**
 * 对话任务的TTS配置。
 */
export interface VoiceConversationTTSConfig {
  /**
   * <p>TTS 提供厂商，例如trtc。</p>
   */
  Provider: string
  /**
   * <p>厂商专属参数，JSON 序列化后的字符串。</p>
   */
  Params: string
}

/**
 * 音频转码参数
 */
export interface AudioEncodeParams {
  /**
   * 音频采样率，取值为[48000, 44100]，单位是Hz。
   */
  SampleRate?: number
  /**
   * 音频声道数，取值范围[1,2]，1表示音频为单声道，2表示音频为双声道。
   */
  Channel?: number
  /**
   * 音频码率，取值范围[8,500]，单位为kbps。
   */
  BitRate?: number
  /**
   * 音量，取值范围[0,300]。默认100，表示原始音量；0表示静音。
   */
  Volume?: number
}

/**
 * DeleteRecognizeVocabV3请求参数结构体
 */
export interface DeleteRecognizeVocabV3Request {
  /**
   * <p>词表 id</p>
   */
  VocabId: string
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
}

/**
 * 文本分段元素
 */
export interface AsyncTTSTextSegment {
  /**
   * <p>分段文本</p>
   */
  Text?: string
}

/**
 * 转推录制参数
 */
export interface McuRecordParams {
  /**
   * 转推录制模式， 
0/不填: 暂不支持，行为未定义；
1: 不开启录制；
2: 开启录制（使用控制台自动录制模板参数，参考：[跳转文档](https://cloud.tencent.com/document/product/647/111748#.E5.BD.95.E5.88.B6.E6.8E.A7.E5.88.B6.E6.96.B9.E6.A1.88)）；
3: 开启录制（使用API指定参数）。
   */
  UniRecord?: number
  /**
   * 录制任务标识 key，显式关联多个转推任务到一个录制任务；一般不需设置，默认录制本次转推内容。
如果有特殊需求，比如将多段转推内容分时录制到同一个文件，可以通过设置此参数来控制。举例: 时间点10:00 发起转推任务:A + RecorderKey:abc，10:05分发起转推任务B+ RecorderKey:abc，那么录制文件会包含，转推A(10:00~10:05分的内容)+转推B的内容。
【限制长度为128字节，只允许包含大小写英文字母（a-zA-Z）、数字（0-9）及下划线(_)和连词符(-)】
   */
  RecordKey?: string
  /**
   * 【仅当UniRecord=3时此参数有效】
续录等待时间，对应录制模板“续录等待时长”，单位：秒。该值需大于等于 5，且小于等于 86400(24小时)，默认值为 30。启用续录时，录制任务空闲超过RecordWaitTime的时长，自动结束。
   */
  RecordWaitTime?: number
  /**
   * 【仅当UniRecord=3时此参数有效】
录制输出文件格式列表，对应录制模板“文件格式”，支持“hls”、"mp4"、"aac"三种格式，默认值为"mp4"。其中"mp4"和"aac"格式，不能同时指定。
只录制 mp4格式，示例值：["mp4"]。同时录制mp4 和 HLS 格式，示例值：["mp4","hls"]。
   */
  RecordFormat?: Array<string>
  /**
   * 【仅当UniRecord=3时此参数有效】
单个文件录制时长，对应录制模板“单个录制文件时长”，单位：分钟。该值需大于等于 1，且小于等于 1440(24小时)，默认值为 1440。只对"mp4"或"aac"格式生效。实际单文件录制时长还受单文件大小不超过 2G 限制，超过2G则强制拆分。
   */
  MaxMediaFileDuration?: number
  /**
   * 【仅当UniRecord=3时此参数有效】
录制的音视频类型，对应录制模板“录制格式”，0:音视频，1：纯音频，2：纯视频。最终录制文件内容是录制指定类型和转推内容的交集。
   */
  StreamType?: number
  /**
   * 录制文件名前缀，不超过64字符。只有存储为vod时生效。
【限制长度为64字节，只允许包含大小写英文字母（a-zA-Z）、数字（0-9）及下划线(_)和连词符(-)】
   */
  UserDefineRecordPrefix?: string
  /**
   * 【仅当UniRecord=3时此参数有效】
录制文件存储参数，对应控制台“存储位置”及相关参数。目前支持云点播VOD和对象存储COS两种存储方式，只能填写一种。
   */
  McuStorageParams?: McuStorageParams
}

/**
 * 用户自定义混流布局参数列表。
 */
export interface MixLayout {
  /**
   * <p>画布上该画面左上角的 y 轴坐标，取值范围 [0, 1920]，不能超过画布的高。</p>
   */
  Top: number
  /**
   * <p>画布上该画面左上角的 x 轴坐标，取值范围 [0, 1920]，不能超过画布的宽。</p>
   */
  Left: number
  /**
   * <p>画布上该画面宽度的相对值，取值范围 [0, 1920]，与Left相加不应超过画布的宽。</p>
   */
  Width: number
  /**
   * <p>画布上该画面高度的相对值，取值范围 [0, 1920]，与Top相加不应超过画布的高。</p>
   */
  Height: number
  /**
   * <p>字符串内容为待显示在该画面的主播对应的UserId，如果不指定，会按照主播加入房间的顺序匹配。</p>
   */
  UserId?: string
  /**
   * <p>画布的透明度值，取值范围[0, 255]。0表示不透明，255表示全透明。默认值为0。</p>
   */
  Alpha?: number
  /**
   * <p>画布上该画面的渲染模式</p><p>枚举值：</p><ul><li>0： 拉伸模式，这个模式下整个视频内容会全部显示，并填满子画面，在源视频和目的视频宽高比不一致的时候，画面不会缺少内容，但是画面可能产生形变；</li><li>1： 剪裁模式（默认），这个模式下会严格按照目的视频的宽高比对源视频剪裁之后再拉伸，并填满子画面画布，在源视频和目的视频宽高比不一致的时候，画面保持不变形，但是会被剪裁；</li><li>2： 填黑模式，这个模式下会严格保持源视频的宽高比进行等比缩放，在源视频和目的视频宽高比不一致的时候，画面的上下侧边缘或者左右侧边缘会露出子画面画布的背景；</li><li>3： 智能拉伸模式，这个模式类似剪裁模式，区别是在源视频和目的视频宽高比不一致的时候，限制了最大剪裁比例为画面的宽度或者高度的20%；</li></ul>
   */
  RenderMode?: number
  /**
   * <p>对应订阅流的主辅路标识：<br>0：主流（默认）；<br>1：辅流；</p>
   */
  MediaId?: number
  /**
   * <p>该画布的图层顺序, 这个值越小表示图层越靠后。默认值为0。</p>
   */
  ImageLayer?: number
  /**
   * <p>图片的url地址， 只支持jpg, png, jpeg，图片分辨率限制不超过2K，图片大小限制不超过5MB。注意，url必须携带格式后缀，url内只支持特定的字符串, 范围是a-z A-Z 0-9 &#39;-&#39;, &#39;.&#39;, &#39;_&#39;, &#39;~&#39;, &#39;:&#39;, &#39;/&#39;, &#39;?&#39;, &#39;#&#39;, &#39;[&#39;, &#39;]&#39; &#39;@&#39;, &#39;!&#39;, &#39;&amp;&#39;, &#39;(&#39;, &#39;)&#39;, &#39;*&#39;, &#39;+&#39;, &#39;,&#39;, &#39;%&#39;, &#39;=&#39;</p>
   */
  SubBackgroundImage?: string
}

/**
 * CreateImageModerationSync返回参数结构体
 */
export interface CreateImageModerationSyncResponse {
  /**
   * <p>返回传入的DataId</p>
   */
  DataId?: string
  /**
   * <p>审核返回的任务id</p>
   */
  TaskId?: string
  /**
   * <p>文件名</p>
   */
  FileName?: string
  /**
   * <p>1：语音。 2：图片。</p>
   */
  MediaType?: number
  /**
   * <p>0：建议通过。 1 ：建议人工重新内容识别。 2：建议屏蔽。</p>
   */
  Suggest?: number
  /**
   * <p>置信度分数，取值范围：0（置信度最低）-100（置信度最高 ），越高代表越有可能属于当前返回的标签。 实例值：100</p>
   */
  Rate?: number
  /**
   * <p>Normal：正常文本  Ad:广告 Porn：色情 Abuse：谩骂 Illegal: 违禁 Polity: 涉政 Terror: 暴恐 Sexy: 性感 Moan: 呻吟/娇喘 QRCode: 二维码 Custom: 自定义</p>
   */
  Label?: string
  /**
   * <p>子标签</p>
   */
  SubLabel?: string
  /**
   * <p>图片链接地址</p>
   */
  Image?: string
  /**
   * <p>图片ocr识别文字</p>
   */
  ImageOcr?: string
  /**
   * <p>审核明细</p>
   */
  CheckDetail?: Array<ModerationCheckDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCRealTimeScaleData请求参数结构体
 */
export interface DescribeTRTCRealTimeScaleDataRequest {
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: string
  /**
   * 开始时间，unix时间戳，单位：秒（查询时间范围根据监控仪表盘功能版本而定，基础版可查近3小时，进阶版可查近12小时）
   */
  StartTime: number
  /**
   * 结束时间，unix时间戳，单位：秒
   */
  EndTime: number
  /**
   * 房间ID
   */
  RoomId?: string
}

/**
 * RegisterTRTCVoicePrint返回参数结构体
 */
export interface RegisterTRTCVoicePrintResponse {
  /**
   * 本次注册生成的声纹 ID，后续 Update/Delete/Verify 均以此为准
   */
  VoicePrintId?: string
  /**
   * 回显的业务方 SpeakerId
   */
  SpeakerId?: string
  /**
   * 本次注册音频中有效人声时长（秒）
   */
  EffectiveAudioDuration?: number
  /**
   * 音频信噪比（dB），由声纹服务端评估给出
   */
  SNR?: number
  /**
   * 结果描述，成功时为 voiceprint enrolled successfully
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音转文字参数
 */
export interface STTConfig {
  /**
   * <p>语音转文字支持识别的语言，默认是&quot;zh&quot; 中文</p><p>可通过购买「AI智能识别时长包」解锁或领取包月套餐体验版解锁不同语言. 详细说明参考：<a href="https://cloud.tencent.com/document/product/647/111976">AI智能识别计费说明</a></p><p>语音转文本不同套餐版本支持的语言如下：</p><p><strong>基础语言引擎</strong>：</p><ul><li> "zh": 中文（简体）</li><li>"zh-TW": 中文（繁体）</li><li>"en": 英语</li><li>"16k_zh_edu"：中文教育</li><li>"16k_zh_medical"：中文医疗</li><li>"16k_zh_court"：中文法庭</li></ul><p><strong>标准语言引擎：</strong></p><ul><li> "8k_zh_large": 普方大模型引擎. 当前模型同时支持中文等语言的识别，模型参数量极大，语言模型性能增强，针对电话音频中各类场景、各类中文方言的识别准确率极大提升.</li><li> "16k_zh_large": 普方英大模型引擎. 当前模型同时支持中文、英文、多种中文方言等语言的识别，模型参数量极大，语言模型性能增强，针对噪声大、回音大、人声小、人声远等低质量音频的识别准确率极大提升.</li><li> "16k_multi_lang": 多语种大模型引擎. 当前模型同时支持英语、日语、韩语、阿拉伯语、菲律宾语、法语、印地语、印尼语、马来语、葡萄牙语、西班牙语、泰语、土耳其语、越南语、德语的识别，可实现15个语种的自动识别(句子/段落级别).</li><li> "16k_zh_en": 中英大模型引擎. 当前模型同时支持中文、英语识别，模型参数量极大，语言模型性能增强，针对噪声大、回音大、人声小、人声远等低质量音频的识别准确率极大提升.</li></ul><p><strong>高级语言引擎：</strong></p><ul><li>"zh-dialect": 中国方言</li><li>"zh-yue": 中国粤语</li><li>"vi": 越南语</li><li>"ja": 日语</li><li>"ko": 韩语</li><li>"id": 印度尼西亚语</li><li>"th": 泰语</li><li>"pt": 葡萄牙语</li><li>"tr": 土耳其语</li><li>"ar": 阿拉伯语</li><li>"es": 西班牙语</li><li>"hi": 印地语</li><li>"fr": 法语</li><li>"ms": 马来语</li><li>"fil": 菲律宾语</li><li>"de": 德语</li><li>"it": 意大利语</li><li>"ru": 俄语</li><li>"sv": 瑞典语</li><li>"da": 丹麦语</li><li>"no": 挪威语</li><li>"pl": 波兰语</li><li>"uz": 乌兹别克语</li><li>"hu": 匈牙利语</li><li>"he": 希伯来语</li><li>"ur": 乌尔都语</li><li>"af-ZA": 南非荷兰语</li><li>"nl-BE": 比利时荷兰语</li><li>"nl-NL": 荷兰语(本土)</li></ul><p><strong>bigmodel全新大模型语音识别引擎</strong></p><ul><li>"bigmodel_auto": 多语言自动识别</li><li>"bigmodel_zh": 中文</li><li>"bigmodel_en": 英语</li><li>"bigmodel_yue": 粤语</li><li>"bigmodel_ar": 阿拉伯语</li><li>"bigmodel_de": 德语</li><li>"bigmodel_fr": 法语</li><li>"bigmodel_es": 西班牙</li><li>"bigmodel_pt": 葡萄牙语</li><li>"bigmodel_id": 印尼语</li><li>"bigmodel_it": 意大利语</li><li>"bigmodel_ko": 韩语</li><li>"bigmodel_ru": 俄语</li><li>"bigmodel_th": 泰语</li><li>"bigmodel_vi": 越南语</li><li>"bigmodel_tr": 土耳其语</li><li>"bigmodel_hi": 印地语</li><li>"bigmodel_ms": 马来语</li><li>"bigmodel_pl": 波兰语</li><li>"bigmodel_cs": 捷克语</li><li>"bigmodel_fil": 菲律宾语</li><li>"bigmodel_fa": 波斯语</li><li>"bigmodel_el": 希腊语</li><li>"bigmodel_ro": 罗马尼亚语</li><li>"bigmodel_hu": 匈牙利语</li><li>"bigmodel_mk": 马其顿语</li></ul><p><strong>注意：</strong><br>如果缺少满足您需求的语言，请联系我们技术人员。</p>
   */
  Language?: string
  /**
   * <p><strong>发起模糊识别为高级版能力,默认按照高级版收费</strong><br>注意：不支持填写&quot;zh-dialect&quot;, &quot;16k_zh_edu&quot;, &quot;16k_zh_medical&quot;, &quot;16k_zh_court&quot;, &quot;8k_zh_large&quot;, &quot;16k_zh_large&quot;,&quot;16k_multi_lang&quot;, &quot;16k_zh_en&quot;</p>
   */
  AlternativeLanguage?: Array<string>
  /**
   * <p>自定义参数，联系后台使用</p>
   */
  CustomParam?: string
  /**
   * <p>语音识别vad的时间，范围为240-2000，默认为1000，单位为ms。更小的值会让语音识别分句更快。</p>
   */
  VadSilenceTime?: number
  /**
   * <p>热词表：该参数用于提升识别准确率。 单个热词限制：&quot;热词|权重&quot;，单个热词不超过30个字符（最多10个汉字），权重[1-11]或者100，如：“腾讯云|5” 或 “ASR|11”； 热词表限制：多个热词用英文逗号分割，最多支持128个热词，如：“腾讯云|10,语音识别|5,ASR|11”；</p>
   */
  HotWordList?: string
  /**
   * <p>vad的远场人声抑制能力（不会对asr识别效果造成影响），范围为[0, 5]，默认为0，表示不开启远场人声抑制能力。推荐设置为2，有较好的远场人声抑制能力。嘈杂的办公室环境下可以设置为3，更为嘈杂的环境下可以使用4和5。注意较高的VadLevel可能会将单字当作噪声给过滤。</p>
   */
  VadLevel?: number
}

/**
 * TTS的声音参数配置
 */
export interface Voice {
  /**
   * <p>音色 ID，可从音色列表获取，或使用声音克隆生成的自定义音色 ID</p>
   */
  VoiceId: string
  /**
   * <p>语速调节，0.5 为半速慢放，2.0 为两倍速快放，1.0 为正常语速，区间：[0.5, 2.0]，默认1.0</p>
   */
  Speed?: number
  /**
   * <p>音量调节，默认1.0，10 为最大音量，建议保持默认值 1.0，区间：(0, 10]</p>
   */
  Volume?: number
  /**
   * <p>音高调节，负值声音更低沉，正值声音更尖锐，0 为原始音高，区间 [-12, 12],  默认0</p>
   */
  Pitch?: number
  /**
   * <p>情绪控制</p><p>枚举值：</p><ul><li>happy： 高兴</li><li>sad： 悲伤</li><li>angry： 愤怒</li><li>fearful： 害怕</li><li>disgusted： 厌恶</li><li>surprised： 惊讶</li><li>calm： 中性</li><li>fluent： 生动</li><li>whisper： 低语</li></ul>
   */
  Emotion?: string
}

/**
 * 腾讯云智能体开发平台（ADP）对话端专用配置。
详见 https://cloud.tencent.com/document/product/1759/129202 。
 */
export interface VoiceConversationADPConfig {
  /**
   * <p>ADP 应用密钥 AppKey。</p>
   */
  AppKey: string
  /**
   * <p>ADP 对话端请求地址。</p>
   */
  Url: string
  /**
   * <p>支持在对话的过程中传入指定模型， 同一个 ConversationId 下传入不同的模型名称可以保持上下文之间的关联。<br>空=跟随应用配置。</p>
   */
  ModelName?: string
  /**
   * <p>角色指令（提示词）, 为空时使用应用配置默认设定，填写时取当前值。</p>
   */
  SystemRole?: string
  /**
   * <p>用户 ID（外部输入，建议唯一，标识当前接入会话的用户，在应用中作为 API 参数 VisitorBizId 的值，可以在应用中被引用）。</p>
   */
  UserId?: string
  /**
   * <p>用户名（外部输入，在应用中作为 API 参数 VisitorUserAccount 的值，可以在应用中被引用）。</p>
   */
  UserName?: string
  /**
   * <p>会话 ID，用于标识一个会话（外部系统提供，建议不同的用户端会话传入不同的ConversationId，否则同一个应用下的不同用户的消息记录会串掉）。</p>
   */
  ConversationId?: string
  /**
   * <p>是否开启联网搜索。<br>取值范围：<br>空字符串：跟随应用配置<br>enable：打开联网搜索<br>disable：关闭联网搜索</p>
   */
  SearchNetwork?: string
  /**
   * <p>是否开启工作流。<br>取值范围：<br>空字符串：跟随应用配置（页面无配置工作流开关的入口，默认是开启）<br>enable：开启工作流<br>disable：关闭工作流</p>
   */
  WorkflowStatus?: string
  /**
   * <p>是否开启流式传输。<br>取值范围：<br>空字符串：跟随应用配置<br>enable：流式传输<br>disable：非流式传输</p>
   */
  Stream?: string
  /**
   * <p>流式回复频率控制：控制应用回包频率。该值表示应用每积攒多少字符向调用方回包一次，值越小回包越频繁（体验上越流畅，但流量开销也越大）。当不传值或者为 0 时以系统配置为准。<br>业务限制最大值1000，建议最大值100。<br>注意：<br>该设置项也不会加快大模型输出的时间，只是改变了向调用方回包的频率。因此如果设置很大，则会出现很长时间没有回包的现象。</p>
   */
  StreamingThrottle?: number
  /**
   * <p>是否开启多意图。默认false。</p>
   */
  EnableMultiIntent?: boolean
  /**
   * <p>自定义变量信息。<br>注意：<br>自定义变量对应的是应用配置中的 API 参数，如果应用配置中的参数名称是 API.xxx，在请求中的格式就是：&quot;xxx&quot;:&quot;value&quot;。</p>
   */
  CustomVariables?: Array<KeyValueItem>
}

/**
 * DescribeTRTCMarketScaleData请求参数结构体
 */
export interface DescribeTRTCMarketScaleDataRequest {
  /**
   * 用户SdkAppId
   */
  SdkAppId: string
  /**
   * 查询开始时间，格式为YYYY-MM-DD。（查询时间范围根据监控仪表盘功能版本而定，【基础版】可查近30天，【进阶版】可查近60天）
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
   */
  EndTime: string
  /**
   * 返回数据的粒度，支持设为以下值：
d：按天。此时返回查询时间范围内 UTC 时间为零点的数据。
h：按小时。此时返回查询时间范围内 UTC 时间为整小时的数据。
   */
  Period: string
}

/**
 * 音量布局SEI参数，可以自定义AppData和PayloadType类型。
该参数内容可以为空，表示携带默认的音量布局SEI。
 */
export interface McuLayoutVolume {
  /**
   * AppData的内容，会被写入自定义SEI中的app_data字段，长度需小于4096。
   */
  AppData?: string
  /**
   * SEI消息的payload_type，默认值100，取值范围100-254（244除外，244为我们内部自定义的时间戳SEI）
   */
  PayloadType?: number
  /**
   * SEI发送间隔，单位毫秒，默认值为1000。
   */
  Interval?: number
  /**
   * 取值范围[0,1]，填1：发送关键帧时会确保带SEI；填0：发送关键帧时不确保带SEI。默认值为0。
   */
  FollowIdr?: number
}

/**
 * VoiceClone请求参数结构体
 */
export interface VoiceCloneRequest {
  /**
   * <p>TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>声音克隆的名称, 只允许使用数字、字母、下划线，不能超过36位</p>
   */
  VoiceName: string
  /**
   * <p>声音克隆的参考音频，base64字符串，支持wav、mp3、m4a格式，长度在6秒～180秒之间</p>
   */
  PromptAudio: string
  /**
   * <p>TTS的API密钥</p>
   * @deprecated
   */
  APIKey?: string
  /**
   * <p>声音克隆的参考文本，为参考音频对应的文字。</p>
   */
  PromptText?: string
  /**
   * <p>TTS的模型，支持flow_02_turbo，flow_01_ex，默认为flow_02_turbo</p><p>枚举值：</p><ul><li>flow_02_turbo： 高性价比模型，兼顾效果和成本</li><li>flow_01_ex： 高天花板模型，能力全面，在音色克隆上表现更优</li></ul>
   */
  Model?: string
  /**
   * <p>需要合成的语言，默认为空，表示自动识别</p><p>flow_02_turbo支持以下语言：</p><ul><li>zh：中文</li><li>en：英文</li><li>ja：日语</li><li>ko：韩语</li><li>yue：粤语</li><li>ms：马来语</li><li>ar：阿拉伯语</li><li>id：印尼语</li><li>th：泰语</li><li>vi：越南语</li></ul><p>flow_01_ex支持以下语言：</p><ul><li>zh：中文（简体） (Chinese Simplified)</li><li>zh-tw：中文（繁体） (Chinese Traditional)</li><li>en：英语 (English)</li><li>ja：日语 (Japanese)</li><li>ko：韩语 (Korean)</li><li>ms：马来语 (Malay)</li><li>yue：粤语 (Cantonese)</li><li>ar：阿拉伯语 (Arabic)</li><li>ru：俄语 (Russian)</li><li>es：西班牙语 (Spanish)</li><li>fr：法语 (French)</li><li>pt：葡萄牙语 (Portuguese)</li><li>de：德语 (German)</li><li>tr：土耳其语 (Turkish)</li><li>nl：荷兰语 (Dutch)</li><li>uk：乌克兰语 (Ukrainian)</li><li>vi：越南语 (Vietnamese)</li><li>id：印尼语 (Indonesian)</li><li>it：意大利语 (Italian)</li><li>th：泰语 (Thai)</li><li>pl：波兰语 (Polish)</li><li>ro：罗马尼亚语 (Romanian)</li><li>el：希腊语 (Greek)</li><li>cs：捷克语 (Czech)</li><li>fi：芬兰语 (Finnish)</li><li>hi：印地语 (Hindi)</li><li>bg：保加利亚语 (Bulgarian)</li><li>da：丹麦语 (Danish)</li><li>he：希伯来语 (Hebrew)</li><li>fa：波斯语（法尔西语） (Persian)</li><li>sk：斯洛伐克语 (Slovak)</li><li>sv：瑞典语 (Swedish)</li><li>hr：克罗地亚语 (Croatian)</li><li>tl：菲律宾语（他加禄语） (Filipino)</li><li>hu：匈牙利语 (Hungarian)</li><li>no：挪威语 (Norwegian)</li><li>sl：斯洛文尼亚语 (Slovenian)</li><li>ca：加泰罗尼亚语 (Catalan)</li><li>nn：新挪威语 (Nynorsk)</li><li>ta：泰米尔语 (Tamil)</li><li>af：南非荷兰语 (Afrikaans)</li></ul>
   */
  Language?: string
  /**
   * <p>拓展参数</p>
   */
  ExtraParams?: string
  /**
   * <p>试听文本</p>
   */
  PreviewText?: string
}

/**
 * 调用服务端主动发起请求到TTS
 */
export interface VoiceConversationInvokeTTS {
  /**
   * <p>注入的内容。</p>
   */
  Content: string
  /**
   * <p>优先级。如果不处于对话中则将注入的内容送给TTS，否则由优先级决定。</p><p>枚举值：</p><ul><li>0： 高优先级，打断当前对话，并清空等待队列将注入的内容送给TTS。</li><li>1： 中优先级，不会打断当前对话，清空等待队列将注入的内容排队。如果不处于对话中则将注入的内容排队。</li><li>2： 低优先级，丢弃注入的内容。</li></ul><p>默认值：0</p><p>InvokeLLM和InvokeTTS的任务队列是同一队列，最多支持一个Invoke事件排队。</p>
   */
  Priority?: number
}

/**
 * StopPublishCdnStream返回参数结构体
 */
export interface StopPublishCdnStreamResponse {
  /**
   * 转推任务唯一的String Id
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VoiceDesign返回参数结构体
 */
export interface VoiceDesignResponse {
  /**
   * <p>音色预览</p>
   */
  PreviewVoices?: Array<PreviewVoiceItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云端切片的控制参数。
 */
export interface SliceParams {
  /**
   * 切片任务类型:
1:音频切片；
2:视频截帧；
3:音视切片+视频截帧
示例值：1 
   */
  SliceType?: number
  /**
   * 房间内持续没有主播的状态超过MaxIdleTime的时长，自动停止录制，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于 86400秒(24小时)。
示例值：30
   */
  MaxIdleTime?: number
  /**
   * 音频切片时长，默认15s 示例值：15
取值范围15-60s
   */
  SliceAudio?: number
  /**
   * 视频截帧间隔时长，默认5s， 示例值：5 取值范围5-60s
   */
  SliceVideo?: number
  /**
   * 指定订阅流白名单或者黑名单。
   */
  SubscribeStreamUserIds?: SubscribeStreamUserIds
  /**
   * 知道图片格式类型：
0 png, 1 jpg默认0
   */
  SliceImageType?: number
  /**
   * 已废弃，从控制台配置回调url
   */
  SliceCallbackUrl?: string
}

/**
 * DescribeUserEvent请求参数结构体
 */
export interface DescribeUserEventRequest {
  /**
   * 通话 ID（唯一标识一次通话）： SdkAppId_RoomId（房间号）_ CreateTime（房间创建时间，unix时间戳，单位为s）例：1400xxxxxx_218695_1590065777。通过 DescribeRoomInfo（查询历史房间列表）接口获取（[查询历史房间列表](https://cloud.tencent.com/document/product/647/44050)）。
   */
  CommId: string
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777）
注意：支持查询14天内的数据
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877）
注意：查询时间大于房间结束时间，以房间结束时间为准。
   */
  EndTime: number
  /**
   * 用户UserId
   */
  UserId: string
  /**
   * 房间号（如：223）
   */
  RoomId: string
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: number
}

/**
 * DeleteCloudModeration请求参数结构体
 */
export interface DeleteCloudModerationRequest {
  /**
   * <p>TRTC的SDKAppId，和TRTC的房间所对应的SDKAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId: string
}

/**
 * CreateLiveStreamModeration请求参数结构体
 */
export interface CreateLiveStreamModerationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>。</p>
   */
  SdkAppId: number
  /**
   * <p>直播流输入源</p>
   */
  Input: Input
  /**
   * <p>直播流ai理解审核参数</p>
   */
  LiveModerationParams: LiveModerationParams
  /**
   * <p>业务自定义唯一标识，原样透传到回调</p><p>入参限制：长度限制60字符</p>
   */
  DataId?: string
  /**
   * <p>额外信息透传结构体（房间/主播/业务自定义），原样回带到回调</p>
   */
  SourceInfo?: SourceInfo
  /**
   * <p>直播流ai理解转存文件存储参数</p>
   */
  LiveModerationStorageParams?: LiveModerationStorageParams
  /**
   * <p>单路任务最大的生命周期</p><p>取值范围：[1, 72]</p><p>单位：小时</p><p>默认值：48</p>
   */
  ResourceExpiredHour?: number
}

/**
 * DescribeVoiceConversation请求参数结构体
 */
export interface DescribeVoiceConversationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和对话的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>对话任务的唯一Id，在启动对话成功后会返回。</p>
   */
  TaskId: string
  /**
   * <p>查询任务状态</p><p>枚举值：</p><ul><li>0： 不查询对话上下文历史</li><li>1： 查询对话上下文历史</li></ul><p>默认值：0</p>
   */
  DescribeType?: number
}

/**
 * CreateCloudSliceTask请求参数结构体
 */
export interface CreateCloudSliceTaskRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和TRTC的房间所对应的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * TRTC的[RoomId](https://cloud.tencent.com/document/product/647/46351#roomid)，为TRTC房间所对应的RoomId。
   */
  RoomId: string
  /**
   * 机器人的UserId，用于进房发起切片任务。【*注意】这个UserId不能与当前房间内的主播观众UserId重复。如果一个房间发起多个切片任务时，机器人的userid也不能相互重复，否则会中断前一个切片任务。建议可以把房间ID作为UserId的标识的一部分，即机器人UserId在房间内唯一。
   */
  UserId: string
  /**
   * 机器人UserId对应的校验签名，即UserId和UserSig相当于机器人进房的登录密码，具体计算方法请参考TRTC计算UserSig的方案。
   */
  UserSig: string
  /**
   * 云端切片控制参数。
   */
  SliceParams: SliceParams
  /**
   * 云端切片文件上传到云存储的参数
   */
  SliceStorageParams: SliceStorageParams
  /**
   * TRTC房间号的类型。 【*注意】必须和录制的房间所对应的RoomId类型相同: 0: 字符串类型的RoomId 1: 32位整型的RoomId（默认） 示例值：1
   */
  RoomIdType?: number
  /**
   * 接口可以调用的时效性，从成功开启录制并获得任务ID后开始计算，超时后无法调用查询、更新和停止等接口，但是录制任务不会停止。 参数的单位是小时，默认72小时（3天），最大可设置720小时（30天），最小设置6小时。举例说明：如果不设置该参数，那么开始录制成功后，查询、更新和停止录制的调用时效为72个小时。 示例值：24
   */
  ResourceExpiredHour?: number
  /**
   * TRTC房间权限加密串，只有在TRTC控制台启用了高级权限控制的时候需要携带，在TRTC控制台如果开启高级权限控制后，TRTC 的后台服务系统会校验一个叫做 [PrivateMapKey] 的“权限票据”，权限票据中包含了一个加密后的 RoomId 和一个加密后的“权限位列表”。由于 PrivateMapKey 中包含 RoomId，所以只提供了 UserSig 没有提供 PrivateMapKey 时，并不能进入指定的房间。 示例值：eJw1jcEKgkAURX9FZlvY****fL9rfNX4_
   */
  PrivateMapKey?: string
}

/**
 * VerifyTRTCVoicePrint返回参数结构体
 */
export interface VerifyTRTCVoicePrintResponse {
  /**
   * 被验证的目标声纹 ID
   */
  VoicePrintId?: string
  /**
   * 注册时写入的业务方 SpeakerId（以服务端记录为准）
   */
  SpeakerId?: string
  /**
   * 相似度分值（字符串形式，保留两位小数，范围约 0~100，越大越相似）
   */
  Score?: string
  /**
   * 服务端阈值判决结果，0=不通过，1=通过（默认阈值 60 分，由服务端统一维护）
   */
  Decision?: number
  /**
   * 结果描述，成功时为 voiceprint verify success
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流自定义渲染参数
 */
export interface McuBackgroundCustomRender {
  /**
   * 自定义渲染画面的宽度，单位为像素值，需大于0，且不能超过子布局的宽。
   */
  Width: number
  /**
   * 自定义渲染画面的高度，单位为像素值，需大于0，且不能超过子布局的高。
   */
  Height: number
  /**
   * 自定义渲染画面的圆角半径，单位为像素值，不能超过渲染画面Width和Height最小值的一半，不指定默认为0，表示直角。
   */
  Radius?: number
}

/**
 * 历史对话内容。
 */
export interface VoiceConversationHistoryContent {
  /**
   * <p>对话角色。</p>
   */
  Role?: string
  /**
   * <p>对话内容。</p>
   */
  Content?: string
}

/**
 * AsyncTextToSpeech请求参数结构体
 */
export interface AsyncTextToSpeechRequest {
  /**
   * <p>需要转语音的文字内容，最大允许50000字符，注意 1汉字=2字符</p>
   */
  Text: string
  /**
   * <p>文本转语音的声音配置</p>
   */
  Voice: Voice
  /**
   * <p>TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>分段文本，优先级高于text，适用于定制长文本分句场景</p><p>入参限制：文本总长度不能超过50000字符，段数不能超过500</p>
   */
  TextSegments?: Array<AsyncTTSTextSegment>
  /**
   * <p>文本转语音的输出音频的格式</p>
   */
  AudioFormat?: AudioFormat
  /**
   * <p>TTS的模型，当前固定为：flow_02_turbo</p><p>枚举值：</p><ul><li>flow_02_turbo： flow_02_turbo</li></ul>
   */
  Model?: string
  /**
   * <p>多音字/生僻字发音纠正词典条目。指定特定词语在本次请求中使用的发音。</p>
   */
  PronunciationDict?: Array<PronunciationDict>
  /**
   * <p>默认为0，0表示不生成字幕，1表示生成字幕</p>
   */
  AlignmentMode?: number
  /**
   * <p>需要合成的语言，默认为空，表示自动识别</p><p>枚举值：</p><ul><li>zh： 中文</li><li>en： 英文</li><li>ja： 日语</li><li>ko： 韩语</li><li>yue： 粤语</li><li>ms： 马来语</li><li>ar： 阿拉伯语</li><li>id： 印尼语</li><li>th： 泰语</li><li>vi： 越南语</li></ul>
   */
  LanguageCode?: string
  /**
   * <p>文本归一化模式，0表示快速的规则归一化，1表示LLM+规则的归一化，更准确，但会增加一定的延迟</p><p>默认值：0</p>
   */
  TextNormMode?: number
}

/**
 * DescribeTrtcRoomUsage返回参数结构体
 */
export interface DescribeTrtcRoomUsageResponse {
  /**
   * 房间维度用量数据，csv文件格式，单位：秒。
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCVoicePrint返回参数结构体
 */
export interface DescribeTRTCVoicePrintResponse {
  /**
   * 当前 (AppId, SdkAppId) 下的声纹总数（仅计活跃状态）
   */
  TotalCount?: number
  /**
   * 声纹条目列表，元素为 TRTCVoicePrintItem 结构：{ VoicePrintId:string, SpeakerId:string, CreateTime:string(ISO8601), UpdateTime:string(ISO8601) }。
   */
  VoicePrintList?: Array<TRTCVoicePrintItem>
  /**
   * 结果描述，成功时为 query voiceprint list successfully
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RegisterVoicePrint请求参数结构体
 */
export interface RegisterVoicePrintRequest {
  /**
   * 整个wav音频文件的base64字符串,其中wav文件限定为16k采样率, 16bit位深, 单声道, 8到18秒音频时长,有效音频不小于6秒(不能有太多静音段),编码数据大小不超过2M
   */
  Audio: string
  /**
   * 毫秒时间戳
   */
  ReqTimestamp: number
  /**
   * 音频格式,目前只支持0,代表wav
   */
  AudioFormat: number
  /**
   * 音频名称,长度不要超过32
   */
  AudioName: string
  /**
   * 和声纹绑定的MetaInfo，长度最大不超过512
   */
  AudioMetaInfo?: string
}

/**
 * 转录用户信息
 */
export interface TranscriptionUserInfoParams {
  /**
   * <p>用户ID。</p>
   */
  UserId: string
}

/**
 * 造成异常体验可能的异常事件类型
 */
export interface AbnormalEvent {
  /**
   * 异常事件ID，具体值查看附录：异常体验ID映射表：https://cloud.tencent.com/document/product/647/44916
   */
  AbnormalEventId?: number
  /**
   * 远端用户ID,""：表示异常事件不是由远端用户产生
   */
  PeerId?: string
}

/**
 * DescribeScaleInfo返回参数结构体
 */
export interface DescribeScaleInfoResponse {
  /**
   * 返回的数据条数
   */
  Total?: number
  /**
   * 返回的数据
   */
  ScaleList?: Array<ScaleInfomation>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 历史规模信息
 */
export interface ScaleInfomation {
  /**
   * 每天开始的时间
   */
  Time?: number
  /**
   * 房间人数，用户重复进入同一个房间为1次
   */
  UserNumber?: number
  /**
   * 房间人次，用户每次进入房间为一次
   */
  UserCount?: number
  /**
   * sdkappid下一天内的房间数
   */
  RoomNumbers?: number
}

/**
 * 转推服务加入TRTC房间的机器人参数。
 */
export interface AgentParams {
  /**
   * 转推服务在TRTC房间使用的[UserId](https://cloud.tencent.com/document/product/647/46351#userid)，注意这个userId不能与其他TRTC或者转推服务等已经使用的UserId重复，建议可以把房间ID作为userId的标识的一部分。
   */
  UserId: string
  /**
   * 转推服务加入TRTC房间的用户签名，当前 UserId 对应的验证签名，相当于登录密码，具体计算方法请参考TRTC计算[UserSig](https://cloud.tencent.com/document/product/647/45910#UserSig)的方案。
   */
  UserSig?: string
  /**
   * 所有参与混流转推的主播持续离开TRTC房间或切换成观众超过MaxIdleTime的时长，自动停止转推，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于 86400秒(24小时)。
   */
  MaxIdleTime?: number
}

/**
 * ControlAIConversation返回参数结构体
 */
export interface ControlAIConversationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudTranscription请求参数结构体
 */
export interface ModifyCloudTranscriptionRequest {
  /**
   * <p>TRTC的SdkAppId，和转录的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>转录任务的唯一Id，在启动转录成功后会返回。</p>
   */
  TaskId: string
  /**
   * <p>客户保证同一个任务，每次更新请求中的SequenceNumber递增，防止请求乱序。</p>
   */
  SequenceNumber: number
  /**
   * <p>转录订阅用户信息，包括白名单和黑名单。</p>
   */
  SubscribeUserInfo?: TranscriptionSubscribeParam
  /**
   * <p>转录服务翻译使用的参数。</p>
   */
  TranslationParam?: TranslationParam
  /**
   * <p>转录服务TTS使用的参数。</p>
   */
  TTSParam?: Array<TTSParam>
}

/**
 * StopAIConversation请求参数结构体
 */
export interface StopAIConversationRequest {
  /**
   * 唯一标识任务。
   */
  TaskId: string
}

/**
 * 视频转码参数
 */
export interface VideoEncodeParams {
  /**
   * 宽。取值范围[0,1920]，单位为像素值。
   */
  Width?: number
  /**
   * 高。取值范围[0,1080]，单位为像素值。
   */
  Height?: number
  /**
   * 帧率。取值范围[1,60]，表示帧率可选范围为1到60fps。
   */
  Fps?: number
  /**
   * 码率。取值范围[1,10000]，单位为kbps。
   */
  BitRate?: number
  /**
   * gop。取值范围[1,2]，单位为秒。
   */
  Gop?: number
}

/**
 * UpdateAIConversation返回参数结构体
 */
export interface UpdateAIConversationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserEvent返回参数结构体
 */
export interface DescribeUserEventResponse {
  /**
   * 返回的事件列表，若没有数据，会返回空数组。
   */
  Data: Array<EventList>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 视频编码参数。
 */
export interface VideoEncode {
  /**
   * 输出流宽，音视频输出时必填。取值范围[0,1920]，单位为像素值。
   */
  Width: number
  /**
   * 输出流高，音视频输出时必填。取值范围[0,1920]，单位为像素值。
   */
  Height: number
  /**
   * 输出流帧率，音视频输出时必填。取值范围[1,60]，表示混流的输出帧率可选范围为1到60fps。
   */
  Fps: number
  /**
   * 输出流码率，音视频输出时必填。取值范围[1,10000]，单位为kbps。
   */
  BitRate: number
  /**
   * 输出流gop，音视频输出时必填。取值范围[1,5]，单位为秒。
   */
  Gop: number
}

/**
 * DeleteRecognizeVocabV3返回参数结构体
 */
export interface DeleteRecognizeVocabV3Response {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopMCUMixTranscodeByStrRoomId返回参数结构体
 */
export interface StopMCUMixTranscodeByStrRoomIdResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudSliceTask请求参数结构体
 */
export interface ModifyCloudSliceTaskRequest {
  /**
   * TRTC的SDKAppId，和TRTC的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId: string
  /**
   * 指定订阅流白名单或者黑名单。
   */
  SubscribeStreamUserIds?: SubscribeStreamUserIds
}

/**
 * DescribeCallDetailInfo请求参数结构体
 */
export interface DescribeCallDetailInfoRequest {
  /**
   * 通话 ID（唯一标识一次通话）： SdkAppId_RoomId（房间号）_ CreateTime（房间创建时间，unix时间戳，单位为s）例：1400xxxxxx_218695_1590065777。通过 DescribeRoomInfo（查询历史房间列表）接口获取（[查询历史房间列表](https://cloud.tencent.com/document/product/647/44050)）。
   */
  CommId: string
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777），
注意：支持查询14天内的数据。
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877）
注意：查询起止时间需小于1小时，超过则返回null，即与StartTime间隔时间不超过1小时。
   */
  EndTime: number
  /**
   * 用户SdkAppId（如：1400xxxxxx）。
   */
  SdkAppId: number
  /**
   * 需查询的用户数组，默认不填返回6个用户。
   */
  UserIds?: Array<string>
  /**
   * 需查询的指标，不填则只返回用户列表，填all则返回所有指标。
appCpu：APP CPU使用率；
sysCpu：系统 CPU使用率；
aBit：上/下行音频码率；单位：bps
aBlock：音频卡顿时长；单位：ms
bigvBit：上/下行视频码率；单位：bps
bigvCapFps：视频采集帧率；
bigvEncFps：视频发送帧率；
bigvDecFps：渲染帧率；
bigvBlock：视频卡顿时长；单位：ms
aLoss：上/下行音频丢包率；
bigvLoss：上/下行视频丢包率；
bigvWidth：上/下行分辨率宽；
bigvHeight：上/下行分辨率高；
aCapEnergy：音频采集能量；
aPlayEnergy：音频播放能量；
rtt：SDK到云端的往返延时；单位: ms
bigvRecFps: 云端送达帧率；
   */
  DataType?: Array<string>
  /**
   * 当前页数，默认为0，
注意：PageNumber和PageSize 其中一个不填均默认返回6条数据。
   */
  PageNumber?: number
  /**
   * 每页个数，默认为6，
范围：[1，100]
注意：DataType不为null，UserIds长度不能超过6，PageSize最大值不超过6；
DataType 为null，UserIds长度不超过100，PageSize最大不超过100。
   */
  PageSize?: number
}

/**
 * CreateCloudModeration返回参数结构体
 */
export interface CreateCloudModerationResponse {
  /**
   * <p>AI 内容理解服务分配的任务ID。任务ID是对一次切片任务生命周期过程的唯一标识，结束任务时会失去意义。任务ID需要业务保存下来，作为下次针对这个任务操作的参数</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCSegmentModerationUsage请求参数结构体
 */
export interface DescribeTRTCSegmentModerationUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD HH:mm:ss。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD HH:mm:ss。单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 媒体类型，枚举值：audio（音频）、picture（图片）
   */
  Type: string
  /**
   * 使用场景（业务类型），枚举值：0 = AI 内容理解（审核场景）、1 = 音视频切片（云端切片场景）
   */
  Business: number
  /**
   * 应用ID，可不传。传应用ID时返回的是该应用的用量，不传时返回多个应用的合计值。
   */
  SdkAppId?: number
}

/**
 * DescribeTRTCMarketScaleData返回参数结构体
 */
export interface DescribeTRTCMarketScaleDataResponse {
  /**
   * TRTC监控数据出参
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TRTCDataResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 翻译相关配置
 */
export interface TranslationConfig {
  /**
   * 翻译的目标语言，目标语种列表（ISO 639-1）

   */
  TargetLanguages: Array<string>
  /**
   *  1： 仅文字翻译，  2： 语音同传

   */
  Mode?: number
  /**
   * 语音同传配置，开启同传时，需要传递
   */
  TTSConfig?: TTSConfig
  /**
   * 翻译术语集合
   */
  Terminology?: Array<Terminology>
}

/**
 * Mcu转推录制，腾讯云点播相关参数。
 */
export interface McuTencentVod {
  /**
   * 媒体后续任务处理操作，即完成媒体上传后，可自动发起任务流操作。参数值为任务流模板名，云点播支持 创建任务流模板 并为模板命名。
   */
  Procedure?: string
  /**
   * 媒体文件过期时间，为当前时间的绝对过期时间；保存一天，就填"86400"，永久保存就填"0"，默认永久保存。
   */
  ExpireTime?: number
  /**
   * 指定上传园区，仅适用于对上传地域有特殊需求的用户。
   */
  StorageRegion?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 创建分类 接口，创建分类，获得分类 ID。
默认值：0，表示其他分类。
   */
  ClassId?: number
  /**
   * 点播 子应用 ID。如果要访问子应用中的资源，则将该字段填写为子应用 ID；否则无需填写该字段。
   */
  SubAppId?: number
  /**
   * 任务流上下文，任务完成回调时透传。
   */
  SessionContext?: string
  /**
   * 上传上下文，上传完成回调时透传。
   */
  SourceContext?: string
}

/**
 * RegisterVoicePrint返回参数结构体
 */
export interface RegisterVoicePrintResponse {
  /**
   * 声纹信息ID
   */
  VoicePrintId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 额外信息透传结构体（房间/主播/业务自定义），原样回带到回调
 */
export interface SourceInfo {
  /**
   * <p>直播间 ID（用于结果透传与去重；数字房间号也用 string 传）</p>
   */
  RoomId?: string
  /**
   * <p>房间号类型</p><p>枚举值：</p><ul><li>0： 字符串房间号</li><li>1： 数字房间号</li></ul>
   */
  RoomIdType?: number
  /**
   * <p>主播/被审核方 ID</p>
   */
  UserId?: string
}

/**
 * UpdateTRTCVoicePrint返回参数结构体
 */
export interface UpdateTRTCVoicePrintResponse {
  /**
   * 声纹 ID（更新前后保持不变）
   */
  VoicePrintId?: string
  /**
   * 本次更新音频中有效人声时长（秒）
   */
  EffectiveAudioDuration?: number
  /**
   * 音频信噪比（dB），由声纹服务端评估给出
   */
  SNR?: number
  /**
   * 结果描述，成功时为 voiceprint updated successfully
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPicture请求参数结构体
 */
export interface ModifyPictureRequest {
  /**
   * 图片id
   */
  PictureId: number
  /**
   * 应用id
   */
  SdkAppId: number
  /**
   * 图片长度
   */
  Height?: number
  /**
   * 图片宽度
   */
  Width?: number
  /**
   * 显示位置x轴方向
   */
  XPosition?: number
  /**
   * 显示位置y轴方向
   */
  YPosition?: number
}

/**
 * 页面录制控制参数
 */
export interface WebRecordVideoParams {
  /**
   * 录制画面宽度，默认为1280，取值范围[0, 1920]
   */
  Width?: number
  /**
   * 录制画面高度，默认为720，取值范围[0, 1080]
   */
  Height?: number
  /**
   * 指定输出格式，可选hls,mp4。存储到云点播VOD时此参数无效，存储到VOD时请通过TencentVod（https://cloud.tencent.com/document/api/647/44055#TencentVod）内的MediaType设置。

   */
  Format?: string
  /**
   * 如果是aac或者mp4文件格式，超过长度限制后，系统会自动拆分视频文件。单位：分钟。默认为1440min（24h），取值范围为1-1440。【单文件限制最大为2G，满足文件大小 >2G 或录制时长度 > 24h任意一个条件，文件都会自动切分】
Hls 格式录制此参数不生效。
示例值：1440
   */
  MaxMediaFileDuration?: number
}

/**
 * VoicePrintList 接口出参 VoicePrintSet 的元素类型
 */
export interface TRTCVoicePrintItem {
  /**
   * 声纹 ID，36 位 UUID（含连字符）。对 (AppId, SdkAppId) 维度内唯一。
示例值：59d83c76-8f4e-4a1b-9c2d-0e7f8a6b5c4d
   */
  VoicePrintId?: string
  /**
   * 业务方自定义的说话人标识，长度不超过 128 字节，由客户在注册声纹时传入。同一 SpeakerId 可对应多条声纹。
示例值：user_12345
   */
  SpeakerId?: string
  /**
   * 声纹注册时间，ISO8601 格式，UTC 时区。
示例值：2025-04-24T10:20:30Z
   */
  CreateTime?: string
  /**
   * 声纹最近一次更新时间，ISO8601 格式，UTC 时区。未被更新过时等于 CreateTime。
示例值：2025-04-24T10:20:30Z
   */
  UpdateTime?: string
}

/**
 * AI对话任务端到端语音大模型的配置参数。
 */
export interface VoiceConversationS2SConfig {
  /**
   * <p>S2S 厂商标识，例如&quot;tencent&quot;。</p>
   */
  Provider: string
  /**
   * <p>厂商专属参数，JSON 序列化后的字符串。</p>
   */
  Params: string
  /**
   * <p>主播首次进房主动播报的欢迎语，主播退房后再次进房也会播报。</p>
   */
  WelcomeMessage?: string
}

/**
 * DescribeWebRecord返回参数结构体
 */
export interface DescribeWebRecordResponse {
  /**
   * 1: 正在录制中
   */
  Status?: number
  /**
   * 在使用RecordId查询时返回
   */
  TaskId?: string
  /**
   * 在使用TaskId查询时返回
   */
  RecordId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudTranscription返回参数结构体
 */
export interface DescribeCloudTranscriptionResponse {
  /**
   * 任务开始时间。
   */
  StartTime?: number
  /**
   * 转录任务状态。Idle：表示当前转录任务空闲中 InProgress：表示当前转录任务正在进行中。 Exited：表示当前转录任务正在退出的过程中。
   */
  Status?: string
  /**
   * 转录任务的唯一Id。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 声纹查询数据
 */
export interface VoicePrintInfo {
  /**
   * 声纹ID
   */
  VoicePrintId?: string
  /**
   * 应用id
   */
  AppId?: number
  /**
   * 和声纹绑定的MetaInfo
   */
  VoicePrintMetaInfo?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
  /**
   * 音频格式,当前只有0(代表wav)
   */
  AudioFormat?: number
  /**
   * 音频名称
   */
  AudioName?: string
  /**
   * 请求毫秒时间戳
   */
  ReqTimestamp?: number
}

/**
 * DescribeUserInfo请求参数结构体
 */
export interface DescribeUserInfoRequest {
  /**
   * 通话 ID（唯一标识一次通话）， 需通过 DescribeRoomInfo（查询历史房间列表）接口获取（[查询历史房间列表](https://cloud.tencent.com/document/product/647/44050)）。
   */
  CommId: string
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777）注意：最大支持查询14天内的数据
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877）
注意：与StartTime间隔时间不超过4小时。
   */
  EndTime: number
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: number
  /**
   * 需查询的用户数组，不填默认返回6个用户
范围：[1，100]。
   */
  UserIds?: Array<string>
  /**
   * 当前页数，默认为0，
注意：PageNumber和PageSize 其中一个不填均默认返回6条数据。
   */
  PageNumber?: number
  /**
   * 每页个数，默认为6，
范围：[1，100]。
   */
  PageSize?: number
}

/**
 * AI转录参数
 */
export interface TranscriptionParams {
  /**
   * 转录机器人的UserId，用于进房发起转录任务。【注意】这个UserId不能与当前房间内的主播观众[UserId](https://cloud.tencent.com/document/product/647/46351#userid)重复。如果一个房间发起多个转录任务时，机器人的userid也不能相互重复，否则会中断前一个任务。需要保证转录机器人UserId在房间内唯一。
   */
  UserId: string
  /**
   * 转录机器人UserId对应的校验签名，即UserId和UserSig相当于转录机器人进房的登录密码，具体计算方法请参考TRTC计算[UserSig](https://cloud.tencent.com/document/product/647/45910#UserSig)的方案。
   */
  UserSig: string
  /**
   * IM[管理员账户](
https://cloud.tencent.com/document/product/269/31999#app-.E7.AE.A1.E7.90.86.E5.91.98)，如果填写，后台下发消息会使用IM通道，而不是TRTC自定义消息。
   * @deprecated
   */
  IMAdminUserId?: string
  /**
   * IM管理员账户生成的签名，用于向特定群组发送消息。如果填写，后台下发消息会使用IM通道，而不是TRTC自定义消息。必须和IM管理员的UserId一起填写。
   * @deprecated
   */
  IMAdminUserSig?: string
  /**
   * 房间内推流用户全部退出后超过MaxIdleTime秒，后台自动关闭转录任务，默认值是60s。
   */
  MaxIdleTime?: number
  /**
   * 1表示机器人只订阅单个人的流，0表示机器人订阅整个房间的流，如果不填默认订阅整个房间的流。
   */
  TranscriptionMode?: number
  /**
   * TranscriptionMode为1时必填，机器人只会拉该userid的流，忽略房间里其他用户。
   */
  TargetUserId?: string
  /**
   * 机器人订阅的用户列表
仅 TranscriptionMode 为 1或者 TranscriptionMode 为无限上麦模式支持传入多个用户列表
   */
  TargetUserIdList?: Array<string>
  /**
   * 声纹配置
   */
  VoicePrint?: VoicePrint
  /**
   * 语义断句检测
   */
  TurnDetection?: TurnDetection
}

/**
 * DeleteCloudModeration返回参数结构体
 */
export interface DeleteCloudModerationResponse {
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 声网拉流参数
 */
export interface AgoraParam {
  /**
   * <p>声网提供的应用标识</p>
   */
  AppId?: string
  /**
   * <p>声网提供的频道名</p>
   */
  Channel?: string
  /**
   * <p>声网录制的频道模式， 可选值如下：（默认值为0） 0: 通信（默认）,即常见的 1 对 1 单聊或群聊， 频道内任何用户可以自由说话； 1: 直播，有两种用户角色: 主播和观众。</p><p>枚举值：</p><ul><li>0:： 通信（默认）</li><li>1： 直播</li></ul>
   */
  ChannelProfile?: number
  /**
   * <p>绑定频道生成的临时Token</p>
   */
  Token?: string
  /**
   * <p>用户ID</p>
   */
  Uid?: number
  /**
   * <p>信任用户的列表</p>
   */
  TrustedUserIdList?: Array<number | bigint>
  /**
   * <p>非信任用户的列表</p>
   */
  UntrustedUserIdList?: Array<number | bigint>
}

/**
 * DescribeRelayUsage请求参数结构体
 */
export interface DescribeRelayUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * TRTC的SdkAppId，和房间所对应的SdkAppId相同。如果没有这个参数，返回用户下全部实时音视频应用的汇总。
   */
  SdkAppId?: number
}

/**
 * DismissRoom返回参数结构体
 */
export interface DismissRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MCU混流水印参数
 */
export interface WaterMarkParams {
  /**
   * 混流-水印图片ID。取值为实时音视频控制台上传的图片ID。
   */
  WaterMarkId: number
  /**
   * 混流-水印宽。单位为像素值。水印宽+X偏移不能超过整个画布宽。
   */
  WaterMarkWidth: number
  /**
   * 混流-水印高。单位为像素值。水印高+Y偏移不能超过整个画布高。
   */
  WaterMarkHeight: number
  /**
   * 水印在输出时的X偏移。单位为像素值。水印宽+X偏移不能超过整个画布宽。
   */
  LocationX: number
  /**
   * 水印在输出时的Y偏移。单位为像素值。水印高+Y偏移不能超过整个画布高。
   */
  LocationY: number
  /**
   * 混流-水印图片URL地址，支持png、jpg、jpeg、bmp格式，暂不支持透明通道。URL链接长度限制为512字节。WaterMarkUrl和WaterMarkId参数都填时，以WaterMarkUrl为准。图片大小限制不超过2MB。
   */
  WaterMarkUrl?: string
}

/**
 * DescribeRecordStatistic返回参数结构体
 */
export interface DescribeRecordStatisticResponse {
  /**
   * 应用的用量信息数组。
   */
  SdkAppIdUsages: Array<SdkAppIdRecordUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamModeration返回参数结构体
 */
export interface DescribeLiveStreamModerationResponse {
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId?: string
  /**
   * <p>AI内容理解任务的状态信息。Idle:表示当前任务空闲中,InProgress:表示当前任务正在进行中,Exited:表示当前任务正在退出的过程中。</p><p>枚举值：</p><ul><li>InProgress： 进行中</li></ul>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateStreamIngest请求参数结构体
 */
export interface UpdateStreamIngestRequest {
  /**
   * TRTC的SDKAppId，和任务的房间所对应的SDKAppId相同
   */
  SdkAppId: number
  /**
   * 任务的唯一Id，在启动任务成功后会返回。
   */
  TaskId: string
  /**
   * 源流URL。
   */
  StreamUrl?: string
  /**
   * 音量，取值范围[0, 200]，默认100，表示原音量。
   */
  Volume?: number
  /**
   * 是否暂停，默认false表示不暂停。暂停期间任务仍在进行中仍会计费，暂停超过12小时会自动销毁任务, 建议主动调用停止任务接口。
   */
  IsPause?: boolean
  /**
   * 是否开启播放进度回调, 默认false，当开启后，播放进度会通过trtc custom data 回调给播放端
   */
  EnableProgress?: boolean
  /**
   * 播放倍速，默认1.0，可取[0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0]
   */
  Tempo?: number
}

/**
 * DeleteVoicePrint请求参数结构体
 */
export interface DeleteVoicePrintRequest {
  /**
   * 声纹信息ID
   */
  VoicePrintId: string
}

/**
 * DescribeAsyncTextToSpeech返回参数结构体
 */
export interface DescribeAsyncTextToSpeechResponse {
  /**
   * <p>任务状态</p><ul><li>Processing，处理中</li><li>Success，任务成功</li><li>Failed，任务失败</li><li>Expired，任务过期</li></ul>
   */
  Status?: string
  /**
   * <p>音频下载url</p>
   */
  AudioDownloadUrl?: string
  /**
   * <p>字幕下载url</p>
   */
  SubtitleDownloadUrl?: string
  /**
   * <p>音频时长</p>
   */
  TotalDurationMs?: number
  /**
   * <p>分段文本对应的结果</p>
   */
  SegmentResults?: Array<AsyncTTSSegmentResult>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 翻译相关的参数
 */
export interface TranslationParam {
  /**
   * <p>翻译的目标语言，示例值[&quot;en&quot;, &quot;ja&quot;]。目标语种列表[中文 &quot;zh&quot;，英语 &quot;en&quot;，粤语&quot;yue&quot;，越南语 &quot;vi&quot;，日语 &quot;ja&quot;，韩语 &quot;ko&quot;，印度尼西亚语 &quot;id&quot;，泰语 &quot;th&quot;，葡萄牙语 &quot;pt&quot;，阿拉伯语 &quot;ar&quot;，西班牙语 &quot;es&quot;，法语 &quot;fr&quot;，马来语 &quot;ms&quot;，德语 &quot;de&quot;，意大利语 &quot;it&quot;，俄语 &quot;ru&quot;]。</p>
   */
  TargetLang?: Array<string>
  /**
   * <p>翻译术语表配置。</p>
   */
  Terminologies?: Array<TerminologyItem>
}

/**
 * 腾讯云对象存储COS以及第三方云存储的账号信息
 */
export interface CloudStorage {
  /**
   * <p>腾讯云对象存储COS以及第三方云存储账号信息<br>0：腾讯云对象存储 COS<br>1：AWS<br>【注意】目前第三方云存储仅支持AWS，更多第三方云存储陆续支持中</p>
   */
  Vendor: number
  /**
   * <p>腾讯云对象存储的[地域信息]（https://cloud.tencent.com/document/product/436/6224#.E5.9C.B0.E5.9F.9F）。<br>示例值：cn-shanghai-1</p><p>AWS S3[地域信息]（https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-regions）</p>
   */
  Region: string
  /**
   * <p>云存储桶名称。</p>
   */
  Bucket: string
  /**
   * <p>云存储的access_key账号信息。<br>若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretId值。</p>
   */
  AccessKey: string
  /**
   * <p>云存储的secret_key账号信息。<br>若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretKey值。</p>
   */
  SecretKey: string
  /**
   * <p>云存储bucket 的指定位置，由字符串数组组成。合法的字符串范围az,AZ,0~9,&#39;_&#39;和&#39;-&#39;，举个例子，录制文件xxx.m3u8在 [&quot;prefix1&quot;, &quot;prefix2&quot;]作用下，会变成prefix1/prefix2/TaskId/xxx.m3u8。</p>
   */
  FileNamePrefix?: Array<string>
}

/**
 * GetRecognizeVocabListV3返回参数结构体
 */
export interface GetRecognizeVocabListV3Response {
  /**
   * <p>词表列表</p>
   */
  VocabList?: Array<Vocab>
  /**
   * <p>词表个数</p><p>单位：个</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrtcUsage返回参数结构体
 */
export interface DescribeTrtcUsageResponse {
  /**
   * 用量类型，与UsageValue中各个位置的值对应。
   */
  UsageKey?: Array<string>
  /**
   * 各个时间点用量明细，单位:分钟
   */
  UsageList?: Array<TrtcUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopAITranscription请求参数结构体
 */
export interface StopAITranscriptionRequest {
  /**
   * 唯一标识转录任务。
   */
  TaskId: string
}

/**
 * ModifyCloudTranscription返回参数结构体
 */
export interface ModifyCloudTranscriptionResponse {
  /**
   * <p>转录服务分配的任务 ID。任务 ID 是对一次转录生命周期过程的唯一标识，结束转录时会失去意义。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回的质量数据，时间:值
 */
export interface TimeValue {
  /**
   * 时间，unix时间戳（1590065877s)
   */
  Time?: number
  /**
   * 当前时间返回参数取值，如（bigvCapFps在1590065877取值为0，则Value：0 ）
   */
  Value?: number
}

/**
 * CreateCloudRecording返回参数结构体
 */
export interface CreateCloudRecordingResponse {
  /**
   * 云录制服务分配的任务 ID。任务 ID 是对一次录制生命周期过程的唯一标识，结束录制时会失去意义。任务 ID需要业务保存下来，作为下次针对这个录制任务操作的参数。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Mcp Sever参数。
 */
export interface VoiceConversationMcpServer {
  /**
   * <p>mcp唯一标识符。</p>
   */
  Name?: string
  /**
   * <p>接入地址。</p>
   */
  Url?: string
  /**
   * <p>请求超时，单位ms，默认 5000。待确认范围。</p><p>单位：毫秒。</p>
   */
  Timeout?: number
  /**
   * <p>自定义请求header，用于填写鉴权等信息。</p>
   */
  Headers?: Array<KeyValueItem>
  /**
   * <p>工具使用白名单。</p>
   */
  ToolList?: Array<string>
}

/**
 * RemoveUser请求参数结构体
 */
export interface RemoveUserRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 房间号。
   */
  RoomId: number
  /**
   * 要移出的用户列表，最多10个。
   */
  UserIds: Array<string>
}

/**
 * DescribeWebRecord请求参数结构体
 */
export interface DescribeWebRecordRequest {
  /**
   * 开始页面录制时返回的任务id
   */
  TaskId?: string
  /**
   * 发起页面录制时传递的SdkAppId
   */
  SdkAppId?: number
  /**
   * 发起录制时传递的RecordId, 传入此值时需要传递SdkAppId
   */
  RecordId?: string
}

/**
 * 背景音设置，将在通话中添加环境音效，使体验更加逼真。目前支持以下选项：
coffee_shops: 咖啡店氛围，背景中有人聊天。
busy_office: 客服中心
street_traffic: 户外街道
evening_mountain: 户外山林
 */
export interface AmbientSound {
  /**
   * 环境场景选择
   */
  Scene: string
  /**
   * 控制环境音的音量。取值的范围是 [0,2]。值越低，环境音越小；值越高，环境音越响亮。如果未设置，则使用默认值 1。
   */
  Volume?: number
}

/**
 * CreateRecognizeVocabV3请求参数结构体
 */
export interface CreateRecognizeVocabV3Request {
  /**
   * <p>词表名称（同 SdkAppId 下唯一）</p>
   */
  Name: string
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>热词+权重数组</p>
   */
  WordWeights?: Array<HotWord>
  /**
   * <p>文本形式热词</p>
   */
  WordWeightStr?: string
}

/**
 * DescribeRecordStatistic请求参数结构体
 */
export interface DescribeRecordStatisticRequest {
  /**
   * 查询开始日期，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束日期，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 应用ID，可不传。传应用ID时返回的是该应用的用量，不传时返回多个应用的合计值。
   */
  SdkAppId?: number
}

/**
 * 混流转推的视频相关参数。
 */
export interface McuVideoParams {
  /**
   * 输出流视频编码参数。
   */
  VideoEncode?: VideoEncode
  /**
   * 混流布局参数。
   */
  LayoutParams?: McuLayoutParams
  /**
   * 整个画布背景颜色，常用的颜色有：
红色：0xcc0033。
黄色：0xcc9900。
绿色：0xcccc33。
蓝色：0x99CCFF。
黑色：0x000000。
白色：0xFFFFFF。
灰色：0x999999。
   */
  BackGroundColor?: string
  /**
   * 整个画布的背景图片url，优先级高于BackGroundColor。支持png、jpg、jpeg格式。图片分辨率限制不超过2K，图片大小限制不超过5MB。
注：
1，您需要确保图片链接的可访问性，后台单次下载超时时间为10秒，最多重试3次，若最终图片下载失败，背景图片将不会生效。
2，url可支持字符集：【'0-9','a-z','A-Z','-', '.', '_', '~', ':', '/', '?', '#', '[', ']','@', '!', '&', '(', ')', '*', '+', ',', '%', '=', ';', '|'】，您需要确保url字符在可支持字符集内，若存在可支持字符集外的字符，背景图片将不会生效。
   */
  BackgroundImageUrl?: string
  /**
   * 混流布局的水印参数。
   */
  WaterMarkList?: Array<McuWaterMarkParams>
  /**
   * 背景图在输出时的显示模式：0为裁剪，1为缩放并显示黑底，2为变比例伸缩。后台默认为变比例伸缩。
   */
  BackgroundRenderMode?: number
}

/**
 * BatchDeleteTRTCVoicePrint请求参数结构体
 */
export interface BatchDeleteTRTCVoicePrintRequest {
  /**
   * 待批量删除的声纹 ID 列表，最多 50 个；请求内自动去重；按 (AppId, SdkAppId, VoicePrintId) 做数据隔离
   */
  VoicePrintIds: Array<string>
  /**
   * SdkappId
   */
  SdkAppId: string
}

/**
 * 录制存储参数
 */
export interface StorageParams {
  /**
   * 腾讯云对象存储COS以及第三方云存储的账号信息
   */
  CloudStorage?: CloudStorage
  /**
   * 腾讯云云点播Vod的存储信息
   */
  CloudVod?: CloudVod
}

/**
 * 点播相关参数。
 */
export interface CloudVod {
  /**
   * 腾讯云点播相关参数。
   */
  TencentVod?: TencentVod
}

/**
 * 腾讯云对象存储COS以及第三方云存储的账号信息
 */
export interface CloudSliceStorage {
  /**
   * 腾讯云对象存储COS以及第三方云存储账号信息
0：腾讯云对象存储 COS
1：AWS S3
2: 阿里云 OSS
示例值：0
   */
  Vendor: number
  /**
   * 腾讯云对象存储的[地域信息]（https://cloud.tencent.com/document/product/436/6224#.E5.9C.B0.E5.9F.9F）。
示例值：cn-shanghai-1

AWS S3[地域信息]（https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-regions）
示例值：ap-southeast-3	
   */
  Region: string
  /**
   * 云存储桶名称。
   */
  Bucket: string
  /**
   * 云存储的access_key账号信息。
若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretId值。
示例值：test-accesskey
   */
  AccessKey: string
  /**
   * 云存储的secret_key账号信息。
若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretKey值。
示例值：test-secretkey
   */
  SecretKey: string
  /**
   * 云存储bucket 的指定位置，由字符串数组组成。合法的字符串范围az,AZ,0~9,'_'和'-'，举个例子，切片文件xxx.mp3在 ["prefix1", "prefix2"]作用下，音频切片文件会变成prefix1/prefix2/{taskId}/{userId}/audios/{sdkappid}_{roomId}_{userid}_{UTC时间}.ogg，视频截帧会变成prefix1/prefix2/{taskId}/{userId}/images/{sdkappid}_{roomId}_{userid}_{UTC时间}.png
   */
  FileNamePrefix?: Array<string>
}

/**
 * MCU混流输出流编码参数
 */
export interface EncodeParams {
  /**
   * 混流-输出流音频采样率。取值为[48000, 44100, 32000, 24000, 16000, 8000]，单位是Hz。混流任务发起过程中，为了保持CDN链接的稳定，不要修改音频参数（codec、采样率、码率、声道数）。
   */
  AudioSampleRate: number
  /**
   * 混流-输出流音频码率。取值范围[8,500]，单位为kbps。混流任务发起过程中，为了保持CDN链接的稳定，不要修改音频参数（codec、采样率、码率、声道数）。
   */
  AudioBitrate: number
  /**
   * 混流-输出流音频声道数，取值范围[1,2]，1表示混流输出音频为单声道，2表示混流输出音频为双声道。混流任务发起过程中，为了保持CDN链接的稳定，不要修改音频参数（codec、采样率、码率、声道数）。
   */
  AudioChannels: number
  /**
   * 混流-输出流宽，音视频输出时必填。取值范围[0,1920]，单位为像素值。
   */
  VideoWidth?: number
  /**
   * 混流-输出流高，音视频输出时必填。取值范围[0,1080]，单位为像素值。
   */
  VideoHeight?: number
  /**
   * 混流-输出流码率，音视频输出时必填。取值范围[1,10000]，单位为kbps。
   */
  VideoBitrate?: number
  /**
   * 混流-输出流帧率，音视频输出时必填。取值范围[1,60]，表示混流的输出帧率可选范围为1到60fps。
   */
  VideoFramerate?: number
  /**
   * 混流-输出流gop，音视频输出时必填。取值范围[1,5]，单位为秒。
   */
  VideoGop?: number
  /**
   * 混流-输出流背景色，取值是十进制整数。常用的颜色有：
红色：0xff0000，对应的十进制整数是16724736。
黄色：0xffff00。对应的十进制整数是16776960。
绿色：0x33cc00。对应的十进制整数是3394560。
蓝色：0x0066ff。对应的十进制整数是26367。
黑色：0x000000。对应的十进制整数是0。
白色：0xFFFFFF。对应的十进制整数是16777215。
灰色：0x999999。对应的十进制整数是10066329。
   */
  BackgroundColor?: number
  /**
   * 混流-输出流背景图片，取值为实时音视频控制台上传的图片ID。
   */
  BackgroundImageId?: number
  /**
   * 混流-输出流音频编码类型，取值范围[0,1, 2]，0为LC-AAC，1为HE-AAC，2为HE-AACv2。默认值为0。当音频编码设置为HE-AACv2时，只支持输出流音频声道数为双声道。HE-AAC和HE-AACv2支持的输出流音频采样率范围为[48000, 44100, 32000, 24000, 16000]。混流任务发起过程中，为了保持CDN链接的稳定，不要修改音频参数（codec、采样率、码率、声道数）。
   */
  AudioCodec?: number
  /**
   * 混流-输出流背景图片URL地址，支持png、jpg、jpeg、bmp格式，暂不支持透明通道。URL链接长度限制为512字节。BackgroundImageUrl和BackgroundImageId参数都填时，以BackgroundImageUrl为准。图片大小限制不超过2MB。
   */
  BackgroundImageUrl?: string
}

/**
 * 水印布局参数
 */
export interface WaterMark {
  /**
   * 水印类型，0为图片（默认），1为文字，2为时间戳。
   */
  WaterMarkType?: number
  /**
   * 水印为图片时的参数列表，水印为图片时校验必填。
   */
  WaterMarkImage?: WaterMarkImage
  /**
   * 水印为文字时的参数列表，水印为文字时校验必填。
   */
  WaterMarkChar?: WaterMarkChar
  /**
   * 水印为时间戳时的参数列表，水印为时间戳时校验必填。
   */
  WaterMarkTimestamp?: WaterMarkTimestamp
}

/**
 * 渲染移动模式参数，不渲染移动模式时，请勿设置此参数。
 */
export interface EmulateMobileParams {
  /**
   * 移动设备类型，
0: 手机
1: 平板
   */
  MobileDeviceType?: number
  /**
   * 屏幕方向，
0: 竖屏，
1: 横屏
   */
  ScreenOrientation?: number
}

/**
 * 多音字/生僻字发音纠正词典条目。指定特定词语在本次请求中使用的发音。
 */
export interface PronunciationDict {
  /**
   * <p>需要纠正发音的词语，同一请求中若有重复词语，以最后一条为准。</p>
   */
  Word: string
  /**
   * <p>目标发音，支持以下格式：</p><ul><li>带声调数字的拼音（1=阴平，2=阳平，3=上声，4=去声，5=轻声），如 (yin2)(hang2)</li><li>英文音标，如  (rɪˈzjuːm)</li><li>裸文本替换，会将原始文本替换为目标文本</li></ul><p>支持任意格式混排，注意拼音和音标需要被括号包裹</p>
   */
  Pronunciation: string
}

/**
 * DescribeCallDetailInfo返回参数结构体
 */
export interface DescribeCallDetailInfoResponse {
  /**
   * 返回的用户总条数
   */
  Total?: number
  /**
   * 用户信息列表
   */
  UserList?: Array<UserInformation>
  /**
   * 质量数据
   */
  Data?: Array<QualityData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCRealTimeQualityData返回参数结构体
 */
export interface DescribeTRTCRealTimeQualityDataResponse {
  /**
   * TRTC监控数据出参
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TRTCDataResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流自定义裁剪参数
 */
export interface McuCustomCrop {
  /**
   * 自定义裁剪起始位置的X偏移，单位为像素值，大于等于0。
   */
  LocationX: number
  /**
   * 自定义裁剪起始位置的Y偏移，单位为像素值，大于等于0。
   */
  LocationY: number
  /**
   * 自定义裁剪画面的宽度，单位为像素值，大于0，且LocationX+Width不超过10000
   */
  Width: number
  /**
   * 自定义裁剪画面的高度，单位为像素值，大于0，且LocationY+Height不超过10000
   */
  Height: number
}

/**
 * DescribeTRTCAIRecognitionUsage返回参数结构体
 */
export interface DescribeTRTCAIRecognitionUsageResponse {
  /**
   * 用量类型列表
   */
  UsageKey?: Array<string>
  /**
   * 用量列表
   */
  UsageList?: Array<UsageList>
  /**
   * 总用量列表
   */
  TotalUsage?: Array<number>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TTS相关配置
 */
export interface TTSConfig {
  /**
   * 音色ID
   */
  VoiceId: string
  /**
   * TTS 的模型，默认是：flow_01_turbo, 可选: [ flow_01_turbo, flow_01_ex]
   */
  Model?: string
  /**
   * 语速，范围 0.5-2.0，默认 1.0
   */
  Speed?: number
  /**
   * (0, 10] 默认值1.0
   */
  Volume?: number
}

/**
 * DescribeMixTranscodingUsage请求参数结构体
 */
export interface DescribeMixTranscodingUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * TRTC的SdkAppId，和房间所对应的SdkAppId相同。如果没有这个参数，返回用户下全部实时音视频应用的汇总。
   */
  SdkAppId?: number
}

/**
 * DescribeTRTCRealTimeQualityData请求参数结构体
 */
export interface DescribeTRTCRealTimeQualityDataRequest {
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: string
  /**
   * 开始时间，unix时间戳，单位：秒（查询时间范围根据监控仪表盘功能版本而定，基础版可查近3小时，进阶版可查近12小时）
   */
  StartTime: number
  /**
   * 结束时间，unix时间戳，单位：秒
   */
  EndTime: number
  /**
   * 房间ID
   */
  RoomId?: string
}

/**
 * DescribeStreamIngest返回参数结构体
 */
export interface DescribeStreamIngestResponse {
  /**
   * 任务的状态信息。
InProgress：表示当前任务正在进行中。
NotExist：表示当前任务不存在。
示例值：InProgress
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 录制的音视频转码参数。
 */
export interface MixTranscodeParams {
  /**
   * 录制视频转码参数，注意如果设置了这个参数，那么里面的字段都是必填的，没有默认值，如果不填这个参数，那么取值为默认值。
   */
  VideoParams?: VideoParams
  /**
   * 录制音频转码参数，注意如果设置了这个参数，那么里面的字段都是必填的，没有默认值，如果不填这个参数，那么取值为默认值。
   */
  AudioParams?: AudioParams
}

/**
 * CreateCloudTranscription返回参数结构体
 */
export interface CreateCloudTranscriptionResponse {
  /**
   * <p>用于唯一标识转录任务，由腾讯云服务端生成，后续查询和停止请求都需要携带TaskID参数。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCMarketQualityData返回参数结构体
 */
export interface DescribeTRTCMarketQualityDataResponse {
  /**
   * <p>TRTC监控数据出参</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TRTCDataResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 网易云信(NERTC)频道拉流参数。传入后表示从网易云信频道内拉流审核，此时可不填 Url。
 */
export interface NeteaseParam {
  /**
   * <p>网易云信应用 AppKey</p><p>登陆云信侧控制台或联系云信获取</p>
   */
  AppKey?: string
  /**
   * <p>频道名。</p><p>非空字符串,需要和生成token使用的Channel完全一致。</p>
   */
  Channel?: string
  /**
   * <p>用于拉流端进房安全签名</p><p>生成方式详见文档：https://doc.yunxin.163.com/nertc/server-apis/TcxNDAxMTI?platform=server#%E8%8E%B7%E5%8F%96-token，每次请求审核需要重新生成新的token。</p>
   */
  Token?: string
  /**
   * <p>分配进房拉流的用户ID。</p><p>和生成Token时所用 Uid 完全一致。</p>
   */
  Uid?: number
}

/**
 * DescribeVoicePrint返回参数结构体
 */
export interface DescribeVoicePrintResponse {
  /**
   * 总的条数
   */
  TotalCount?: number
  /**
   * 声纹信息
   */
  Data?: Array<VoicePrintInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 画中画模板中有效，代表小画面的布局参数
 */
export interface SmallVideoLayoutParams {
  /**
   * 代表小画面对应的用户ID。
   */
  UserId: string
  /**
   * 代表小画面对应的流类型，0为摄像头，1为屏幕分享。小画面为web用户时此值填0。
   */
  StreamType: number
  /**
   * 小画面在输出时的宽度，单位为像素值，不填默认为0。
   */
  ImageWidth?: number
  /**
   * 小画面在输出时的高度，单位为像素值，不填默认为0。
   */
  ImageHeight?: number
  /**
   * 小画面在输出时的X偏移，单位为像素值，LocationX与ImageWidth之和不能超过混流输出的总宽度，不填默认为0。
   */
  LocationX?: number
  /**
   * 小画面在输出时的Y偏移，单位为像素值，LocationY与ImageHeight之和不能超过混流输出的总高度，不填默认为0。
   */
  LocationY?: number
}

/**
 * StartWebRecord返回参数结构体
 */
export interface StartWebRecordResponse {
  /**
   * <p>录制任务的唯一Id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云端录制查询接口，录制文件的信息
 */
export interface StorageFile {
  /**
   * 录制文件对应的UserId，如果是混流的话的这里返回的是空串。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * 录制索引文件名。
   */
  FileName?: string
  /**
   * 录制文件流信息。
video：视频录制文件
audio：音频录制文件
audio_video：音视频录制文件
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrackType?: string
  /**
   * 录制文件开始Unix时间戳。
   */
  BeginTimeStamp?: number
}

/**
 * 指定订阅流白名单或者黑名单，音频的白名单和音频黑名单不能同时设置，视频亦然。同时实际并发订阅的媒体流路数最大支持25路流，混流场景下视频的多画面最大支持24画面。支持通过设置".*$"通配符，来前缀匹配黑白名单的UserId，注意房间里不能有和通配符规则相同的用户，否则将视为订阅具体用户，前缀规则会失效。
 */
export interface SubscribeStreamUserIds {
  /**
   * 订阅音频流白名单，指定订阅哪几个UserId的音频流，例如["1", "2", "3"], 代表订阅UserId 1，2，3的音频流；["1.*$"], 代表订阅UserId前缀为1的音频流。默认不填订阅房间内所有的音频流，订阅列表用户数不超过32。
   */
  SubscribeAudioUserIds?: Array<string>
  /**
   * 订阅音频流黑名单，指定不订阅哪几个UserId的音频流，例如["1", "2", "3"], 代表不订阅UserId 1，2，3的音频流；["1.*$"], 代表不订阅UserId前缀为1的音频流。默认不填订阅房间内所有音频流，订阅列表用户数不超过32。
   */
  UnSubscribeAudioUserIds?: Array<string>
  /**
   * 订阅视频流白名单，指定订阅哪几个UserId的视频流，例如["1", "2", "3"], 代表订阅UserId  1，2，3的视频流；["1.*$"], 代表订阅UserId前缀为1的视频流。默认不填订阅房间内所有视频流，订阅列表用户数不超过32。
   */
  SubscribeVideoUserIds?: Array<string>
  /**
   * 订阅视频流黑名单，指定不订阅哪几个UserId的视频流，例如["1", "2", "3"], 代表不订阅UserId  1，2，3的视频流；["1.*$"], 代表不订阅UserId前缀为1的视频流。默认不填订阅房间内所有视频流，订阅列表用户数不超过32。
   */
  UnSubscribeVideoUserIds?: Array<string>
}

/**
 * DeleteVoiceConversation请求参数结构体
 */
export interface DeleteVoiceConversationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和对话的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>对话任务的唯一Id，在启动对话成功后会返回。</p>
   */
  TaskId: string
}

/**
 * 水印类型为图片的参数列表
 */
export interface WaterMarkImage {
  /**
   * 下载的url地址， 只支持jpg, png, jpeg，大小限制不超过5M。注意，url必须携带格式后缀，url内只支持特定的字符串, 范围是a-z A-Z 0-9 '-', '.', '_', '~', ':', '/', '?', '#', '[', ']' '@', '!', '&', '(', ')', '*', '+', ',', '%', '='
   */
  WaterMarkUrl: string
  /**
   * 画布上该画面左上角的 y 轴坐标，取值范围 [0, 2560]，不能超过画布的高。
   */
  Top: number
  /**
   * 画布上该画面左上角的 x 轴坐标，取值范围 [0, 2560]，不能超过画布的宽。
   */
  Left: number
  /**
   * 画布上该画面宽度的相对值，取值范围 [0, 2560]，与Left相加不应超过画布的宽。
   */
  Width: number
  /**
   * 画布上该画面高度的相对值，取值范围 [0, 2560]，与Top相加不应超过画布的高。
   */
  Height: number
}

/**
 * 混流用户参数
 */
export interface McuUserInfoParams {
  /**
   * 用户参数。
   */
  UserInfo: MixUserInfo
  /**
   * 混音的音量调整：取值范围是0到100，100为原始上行音量，不填默认为100，值越小则音量越低。
注：该参数只在音量白名单下配置生效，其他场景配置无效。
   */
  SoundLevel?: number
}

/**
 * 用户媒体流参数。
 */
export interface UserMediaStream {
  /**
   * TRTC用户参数。
   */
  UserInfo?: MixUserInfo
  /**
   * 主辅路流类型，0为摄像头，1为屏幕分享，不填默认为0。
   */
  StreamType?: number
}

/**
 * sdk或webrtc的事件列表。
 */
export interface EventList {
  /**
   * 数据内容
   */
  Content?: Array<EventMessage>
  /**
   * 发送端的userId
   */
  PeerId?: string
}

/**
 * DescribeTrtcUsage请求参数结构体
 */
export interface DescribeTrtcUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * TRTC的SdkAppId，和房间所对应的SdkAppId相同。如果没有这个参数，返回用户下全部实时音视频应用的汇总。
   */
  SdkAppId?: number
}

/**
 * DescribeRoomInfo返回参数结构体
 */
export interface DescribeRoomInfoResponse {
  /**
   * 返回当页数据总数
   */
  Total?: number
  /**
   * 房间信息列表
   */
  RoomList?: Array<RoomState>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流布局参数。
 */
export interface McuLayoutParams {
  /**
   * <p>布局模式：动态布局（1：悬浮布局（默认），2：屏幕分享布局，3：九宫格布局），静态布局（4：自定义布局）。最多支持混入16路音视频流，如果用户只上行音频，也会被算作一路；自定义布局中，如果子画面只设置占位图，也被算作一路。</p>
   */
  MixLayoutMode?: number
  /**
   * <p>纯音频上行是否占布局位置，只在动态布局中有效。0表示纯音频不占布局位置，1表示纯音频占布局位置，不填默认为0。</p>
   */
  PureAudioHoldPlaceMode?: number
  /**
   * <p>自定义模板中有效，指定用户视频在混合画面中的位置，最多支持设置16个输入流。</p>
   */
  MixLayoutList?: Array<McuLayout>
  /**
   * <p>指定动态布局中悬浮布局和屏幕分享布局的大画面信息，只在悬浮布局和屏幕分享布局有效。</p>
   */
  MaxVideoUser?: MaxVideoUser
  /**
   * <p>屏幕分享模板、悬浮模板、九宫格模版有效，画面在输出时的显示模式：0为裁剪，1为缩放，2为缩放并显示黑底</p>
   */
  RenderMode?: number
  /**
   * <p>是否保留上行sei，1：保留 0：不保留，只对动态布局生效，自定义布局不生效</p><p>取值范围：[0, 1]</p><p>默认值：1</p>
   */
  EnableStreamSEI?: number
}

/**
 * StartWebRecord请求参数结构体
 */
export interface StartWebRecordRequest {
  /**
   * <p>【必填】需要录制的网页URL</p>
   */
  RecordUrl: string
  /**
   * <p>【必填】云存储相关的参数，目前支持腾讯云对象存储以及腾讯云云点播VOD，不支持第三方云存储；输出文件的存储格式仅支持hls或mp4</p>
   */
  StorageParams: StorageParams
  /**
   * <p>【必填】TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>录制最大时长限制， 单位 s, 合法取值范围[1800, 86400], 默认 86400s(24 小时)</p>
   */
  MaxDurationLimit?: number
  /**
   * <p>页面录制视频参数</p>
   */
  WebRecordVideoParams?: WebRecordVideoParams
  /**
   * <p>当对重复任务敏感时，请关注此值： 为了避免任务在短时间内重复发起，导致任务重复<br>传入录制RecordId来标识此次任务， 小于32字节，若携带RecordId发起两次以上的开始录制请求，任务只会启动一个，第二个报错FailedOperation.TaskExist。注意StartWebRecord调用失败时而非FailedOperation.TaskExist错误，请更换RecordId重新发起。</p>
   */
  RecordId?: string
  /**
   * <p>若您想要推流到CDN，可以使用PublishCdnParams.N参数设置，支持最多同时推流到10个CDN地址。若转推地址是腾讯云CDN时，请将IsTencentCdn明确设置为1</p>
   */
  PublishCdnParams?: Array<McuPublishCdnParam>
  /**
   * <p>录制页面资源加载的超时时间，单位：秒。默认值为 0 秒，该值需大于等于 0秒，且小于等于 60秒。录制页面未启用页面加载超时检测时，请勿设置此参数。</p>
   */
  ReadyTimeout?: number
  /**
   * <p>渲染移动模式参数；不准备渲染移动模式页面时，请勿设置此参数。</p>
   */
  EmulateMobileParams?: EmulateMobileParams
}

/**
 * 云端录制控制参数。
 */
export interface RecordParams {
  /**
   * 录制模式：
1：单流录制，分别录制房间的订阅UserId的音频和视频，将录制文件上传至云存储；
2：合流录制，将房间内订阅UserId的音视频混录成一个音视频文件，将录制文件上传至云存储；
   */
  RecordMode: number
  /**
   * 房间内持续没有主播的状态超过MaxIdleTime的时长，自动停止录制，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于 86400秒(24小时)。
   */
  MaxIdleTime?: number
  /**
   * 录制的媒体流类型：
0：录制音频+视频流（默认）;
1：仅录制音频流；
2：仅录制视频流，
   */
  StreamType?: number
  /**
   * 指定订阅流白名单或者黑名单。
   */
  SubscribeStreamUserIds?: SubscribeStreamUserIds
  /**
   * 输出文件的格式（存储至COS等第三方存储时有效）。0：(默认)输出文件为hls格式。1：输出文件格式为hls+mp4。2：输出文件格式为hls+aac 。3：输出文件格式为mp4。4：输出文件格式为aac。

存储到云点播VOD时此参数无效，存储到VOD时请通过TencentVod（https://cloud.tencent.com/document/api/647/44055#TencentVod）内的MediaType设置。
   */
  OutputFormat?: number
  /**
   * 单流录制模式下，用户的音视频是否合并，0：单流音视频不合并（默认）。1：单流音视频合并成一个ts。合流录制此参数无需设置，默认音视频合并。
   */
  AvMerge?: number
  /**
   * 如果是aac或者mp4文件格式，超过长度限制后，系统会自动拆分视频文件。单位：分钟。默认为1440min（24h），取值范围为1-1440。【单文件限制最大为2G，满足文件大小 >2G 或录制时长度 > 24h任意一个条件，文件都会自动切分】
Hls 格式录制此参数不生效。
   */
  MaxMediaFileDuration?: number
  /**
   * 指定录制主辅流，0：主流+辅流（默认）；1:主流；2:辅流。
   */
  MediaId?: number
  /**
   * 上行视频停止时，录制的补帧类型，0：补最后一帧 1：补黑帧
   */
  FillType?: number
  /**
   * 控制录制任务是否订阅混流回推机器人，1是订阅，0是不订阅，默认是0。如果是混流录制任务，建议用订阅白名单控制订阅用户，防止同时订阅混流回推机器人和上行主播，以避免混音效果。
   */
  SubscribeAbility?: number
}

/**
 * DescribeAITranscription请求参数结构体
 */
export interface DescribeAITranscriptionRequest {
  /**
   * 查询任务状态，不使用时传入空字符串。
有两种查询方式：
1、只填写TaskId，这种方式使用TaskId来查询任务
2、TaskId为空字符串，填写SdkAppId和SessionId，这种方式不需要使用TaskId查询任务
   */
  TaskId: string
  /**
   * TRTC的SdkAppId，和SessionId配合使用。
   */
  SdkAppId?: number
  /**
   * 开启转录任务时传入的SessionId，和SdkAppId配合使用。
   */
  SessionId?: string
}

/**
 * UpdateTRTCVoicePrint请求参数结构体
 */
export interface UpdateTRTCVoicePrintRequest {
  /**
   * 待更新的声纹 ID（由 RegisterTRTCVoicePrint 返回）。更新采用覆盖模式——只保留一条最新音频，VoicePrintId 保持不变。
   */
  VoicePrintId: string
  /**
   * 新的音频数据的 Base64 字符串。要求与 RegisterTRTCVoicePrint一致：16kHz/16bit/单声道 PCM 或 WAV；Base64 解码后 ≤ 2MB；PCM 裸数据 10s ≤ 时长 ≤ 45s。
   */
  Data: string
  /**
   * SdkAppId
   */
  SdkAppId: string
  /**
   * 音频格式，可选 pcm 或 wav，大小写不敏感，不传默认为 pcm
   */
  AudioFormat?: string
}

/**
 * VolcParam 火山引擎(VolcEngineRTC / ByteRTC)房间拉流参数。
 */
export interface VolcParam {
  /**
   * <p>火山引擎 AppID。</p>
   */
  AppId?: string
  /**
   * <p>房间号。</p>
   */
  RoomId?: string
  /**
   * <p>进房 Token。</p><p>需要开启鉴权，生成 Token时，注意RoomId 、UserId 需要对应上。详见：https://www.volcengine.com/docs/6348/70121</p>
   */
  Token?: string
  /**
   * <p>分配给拉流端的UserId。</p>
   */
  UserId?: string
  /**
   * <p>订阅用户名单。</p><p>当前名单列表为空时，默认为全订阅；当名单列表有用户id,则只会订阅列表中用户。</p>
   */
  TrustedUserIdList?: string
  /**
   * <p>不订阅用户名单</p>
   */
  UntrustedUserIdList?: string
}

/**
 * 查询旁路转码计费时长。
查询时间小于等于1天时，返回每5分钟粒度的数据；查询时间大于1天时，返回按天汇总的数据。
 */
export interface SdkAppIdTrtcMcuTranscodeTimeUsage {
  /**
   * 本组数据对应的时间点，格式如：2020-09-07或2020-09-07 00:05:05。
   */
  TimeKey: string
  /**
   * 语音时长，单位：秒。
   */
  AudioTime: number
  /**
   * 视频时长-标清SD，单位：秒。
   */
  VideoTimeSd: number
  /**
   * 视频时长-高清HD，单位：秒。
   */
  VideoTimeHd: number
  /**
   * 视频时长-全高清FHD，单位：秒。
   */
  VideoTimeFhd: number
  /**
   * 带宽，单位：Mbps。
   */
  Flux: number
}

/**
 * DescribeAIConversation返回参数结构体
 */
export interface DescribeAIConversationResponse {
  /**
   * 任务开始时间。
   */
  StartTime?: string
  /**
   * 任务状态。有4个值：1、Idle表示任务未开始2、Preparing表示任务准备中3、InProgress表示任务正在运行4、Stopped表示任务已停止，正在清理资源中
   */
  Status?: string
  /**
   * 任务的唯一标识，在启动任务时生成
   */
  TaskId?: string
  /**
   * 开启对话任务时填写的SessionId，如果没写则不返回。
   */
  SessionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TTS音频输出的格式
 */
export interface AudioFormat {
  /**
   * <p>生成的音频格式，注意opus格式是ogg/opus编码</p><ul><li><p>TextToSpeechSSE 流式接口</p><p>支持 pcm,mp3,opus 默认: pcm</p></li><li><p>TextToSpeech 非流式接口</p><p>支持 pcm,wav,mp3,opus  默认: pcm</p></li><li><p>AsyncTextToSpeech<br>支持pcm,mp3,opus 默认: mp3</p></li></ul>
   */
  Format?: string
  /**
   * <p>生成的音频采样率，默认24000<br>支持如下采样率</p><ul><li>8000</li><li>16000</li><li>24000</li></ul>
   */
  SampleRate?: number
  /**
   * <p>MP3 比特率 (kbps)，仅对 MP3 格式生效, 可以选： <code>64</code>, <code>128</code>, <code>192</code>, <code>256</code> ,  默认： <code>128</code></p>
   */
  Bitrate?: number
}

/**
 * DeleteCloudTranscription返回参数结构体
 */
export interface DeleteCloudTranscriptionResponse {
  /**
   * 转录服务分配的任务 ID。任务 ID 是对一次转录生命周期过程的唯一标识，结束转录时会失去意义。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流布局参数。
 */
export interface McuLayout {
  /**
   * <p>用户媒体流参数。不填时腾讯云后台按照上行主播的进房顺序自动填充。</p>
   */
  UserMediaStream?: UserMediaStream
  /**
   * <p>子画面在输出时的宽度，单位为像素值，不填默认为0。</p>
   */
  ImageWidth?: number
  /**
   * <p>子画面在输出时的高度，单位为像素值，不填默认为0。</p>
   */
  ImageHeight?: number
  /**
   * <p>子画面在输出时的X偏移，单位为像素值，LocationX与ImageWidth之和不能超过混流输出的总宽度，不填默认为0。</p>
   */
  LocationX?: number
  /**
   * <p>子画面在输出时的Y偏移，单位为像素值，LocationY与ImageHeight之和不能超过混流输出的总高度，不填默认为0。</p>
   */
  LocationY?: number
  /**
   * <p>子画面在输出时的层级，不填默认为0。</p>
   */
  ZOrder?: number
  /**
   * <p>子画面在输出时的显示模式：0为裁剪，1为缩放并显示背景，2为缩放并显示黑底。不填默认为0。</p>
   */
  RenderMode?: number
  /**
   * <p>【此参数配置无效，暂不支持】子画面的背景颜色，常用的颜色有：<br>红色：0xcc0033。<br>黄色：0xcc9900。<br>绿色：0xcccc33。<br>蓝色：0x99CCFF。<br>黑色：0x000000。<br>白色：0xFFFFFF。<br>灰色：0x999999。</p>
   */
  BackGroundColor?: string
  /**
   * <p>子画面的占位图片url，填写该参数，当用户关闭摄像头或未进入TRTC房间时，会在布局位置填充为指定图片。若指定图片与布局位置尺寸比例不一致，则会对图片进行拉伸处理，优先级高于BackGroundColor。支持png、jpg、jpeg、bmp、gif、webm格式。图片分辨率限制不超过2K，图片大小限制不超过5MB。<br>注：<br>1，您需要确保图片链接的可访问性，后台单次下载超时时间为10秒，最多重试3次，若最终图片下载失败，占位图片将不会生效。<br>2，url可支持字符集：【&#39;0-9&#39;,&#39;a-z&#39;,&#39;A-Z&#39;,&#39;-&#39;, &#39;.&#39;, &#39;_&#39;, &#39;~&#39;, &#39;:&#39;, &#39;/&#39;, &#39;?&#39;, &#39;#&#39;, &#39;[&#39;, &#39;]&#39;,&#39;@&#39;, &#39;!&#39;, &#39;&amp;&#39;, &#39;(&#39;, &#39;)&#39;, &#39;*&#39;, &#39;+&#39;, &#39;,&#39;, &#39;%&#39;, &#39;=&#39;, &#39;;&#39;, &#39;|&#39;】，您需要确保url字符在可支持字符集内，若存在可支持字符集外的字符，占位图片将不会生效。</p>
   */
  BackgroundImageUrl?: string
  /**
   * <p>客户自定义裁剪，针对原始输入流裁剪</p>
   */
  CustomCrop?: McuCustomCrop
  /**
   * <p>子背景图在输出时的显示模式：0为裁剪，1为缩放并显示背景，2为缩放并显示黑底，3为变比例伸缩，4为自定义渲染。不填默认为3。</p>
   */
  BackgroundRenderMode?: number
  /**
   * <p>子画面的透明模版url，指向一张包含透明通道的模板图片。填写该参数，后台混流时会提取该模板图片的透明通道，将其缩放作为目标画面的透明通道，再和其他画面进行混合。您可以通过透明模版实现目标画面的半透明效果和任意形状裁剪（如圆角、星形、心形等）。 支持png格式。图片分辨率限制不超过2K，图片大小限制不超过5MB。<br>注：<br>1，模板图片宽高比应接近目标画面宽高比，以避免缩放适配目标画面时出现模板效果变形；2，透明模版只有RenderMode为0（裁剪）时才生效；3，您需要确保图片链接的可访问性，后台单次下载超时时间为10秒，最多重试3次，若最终图片下载失败，透明模板将不会生效。<br>2，url可支持字符集：【&#39;0-9&#39;,&#39;a-z&#39;,&#39;A-Z&#39;,&#39;-&#39;, &#39;.&#39;, &#39;_&#39;, &#39;~&#39;, &#39;:&#39;, &#39;/&#39;, &#39;?&#39;, &#39;#&#39;, &#39;[&#39;, &#39;]&#39;,&#39;@&#39;, &#39;!&#39;, &#39;&amp;&#39;, &#39;(&#39;, &#39;)&#39;, &#39;*&#39;, &#39;+&#39;, &#39;,&#39;, &#39;%&#39;, &#39;=&#39;, &#39;;&#39;, &#39;|&#39;】，您需要确保url字符在可支持字符集内，若存在可支持字符集外的字符，透明模版将不会生效。</p>
   */
  TransparentUrl?: string
  /**
   * <p>子背景图的自定义渲染参数，当BackgroundRenderMode为4时必须配置。</p>
   */
  BackgroundCustomRender?: McuBackgroundCustomRender
  /**
   * <p>子背景色生效模式，默认值为0表示均不生效。<br>bit0:占位图缩放是否生效。<br>bit1:上行流缩放是否生效。<br>您可以将相应bit位置1启动生效，例如：<br>0(00)表示子背景色不生效。<br>1(01)表示子背景色只在占位图缩放时生效。<br>2(10)表示子背景色只在上行流缩放时生效。<br>3(11)表示子背景色在占位图缩放和上行流缩放时均生效。</p>
   */
  BackGroundColorMode?: number
  /**
   * <p>是否保留上行SEI，1：保留 0：不保留</p><p>取值范围：[0, 1]</p><p>默认值：1</p>
   */
  EnableStreamSEI?: number
}

/**
 * DescribeUserInfo返回参数结构体
 */
export interface DescribeUserInfoResponse {
  /**
   * 返回的用户总条数
   */
  Total?: number
  /**
   * 用户信息列表
   */
  UserList?: Array<UserInformation>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetRecognizeVocabV3返回参数结构体
 */
export interface GetRecognizeVocabV3Response {
  /**
   * <p>词表名称</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>词表 id</p>
   */
  VocabId?: string
  /**
   * <p>热词+权重数组</p>
   */
  WordWeights?: Array<HotWord>
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>是否设置默认词表</p><p>枚举值：</p><ul><li>0： 否</li><li>1： 是</li></ul>
   */
  State?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveUserByStrRoomId返回参数结构体
 */
export interface RemoveUserByStrRoomIdResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI对话视觉理解相关的参数配置。
 */
export interface VoiceConversationVisionConfig {
  /**
   * <p>是否启用视觉理解。</p>
   */
  Enable: boolean
  /**
   * <p>存储类型。</p><p>枚举值：</p><ul><li>0： 不存储。</li><li>1： 指定云存储，这种情况下CloudStorage参数必填。</li></ul><p>默认值：0</p>
   */
  StorageType?: number
  /**
   * <p>第三方云存储归档配置。配置后，后台将从 SDK 收到的 I 帧自动上传至指定云存储桶进行持久化保存。</p>
   */
  CloudStorage?: CloudStorage
}

/**
 * DescribeVoicePrint请求参数结构体
 */
export interface DescribeVoicePrintRequest {
  /**
   * 查询方式，0表示查询特定VoicePrintId，1表示分页查询
   */
  DescribeMode: number
  /**
   * 声纹ID
   */
  VoicePrintIdList?: Array<string>
  /**
   * 当前页码,从1开始,DescribeMode为1时填写
   */
  PageIndex?: number
  /**
   * 每页条数 最少20,DescribeMode为1时填写
   */
  PageSize?: number
}

/**
 * UpdateStreamIngest返回参数结构体
 */
export interface UpdateStreamIngestResponse {
  /**
   * 任务的状态信息。InProgress：表示当前任务正在进行中。NotExist：表示当前任务不存在。示例值：InProgress
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartMCUMixTranscode请求参数结构体
 */
export interface StartMCUMixTranscodeRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 房间号。
   */
  RoomId: number
  /**
   * 混流输出控制参数。
   */
  OutputParams: OutputParams
  /**
   * 混流输出编码参数。
   */
  EncodeParams: EncodeParams
  /**
   * 混流输出布局参数。
   */
  LayoutParams: LayoutParams
  /**
   * 第三方CDN转推参数。如需转推至腾讯云云直播，此参数无需填写，会默认转推
   */
  PublishCdnParams?: PublishCdnParams
}

/**
 * 腾讯云对象存储COS以及第三方云存储的账号信息
 */
export interface CloudModerationStorage {
  /**
   * 腾讯云对象存储COS以及第三方云存储账号信息
0：腾讯云对象存储 COS
1：AWS S3
2: 阿里云 OSS
示例值：0
   */
  Vendor: number
  /**
   * 腾讯云对象存储的[地域信息]（https://cloud.tencent.com/document/product/436/6224#.E5.9C.B0.E5.9F.9F）。
示例值：cn-shanghai-1

AWS S3[地域信息]（https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-regions）
示例值：ap-southeast-3	
   */
  Region: string
  /**
   * 云存储桶名称。
   */
  Bucket: string
  /**
   * 云存储的access_key账号信息。
若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretId值。
示例值：test-accesskey
   */
  AccessKey: string
  /**
   * 云存储的secret_key账号信息。
若存储至腾讯云对象存储COS，请前往https://console.cloud.tencent.com/cam/capi 查看或创建，对应链接中密钥字段的SecretKey值。
示例值：test-secretkey
   */
  SecretKey: string
  /**
   * 云存储bucket 的指定位置，由字符串数组组成。合法的字符串范围az,AZ,0~9,'_'和'-'，举个例子，切片文件xxx.mp3在 ["prefix1", "prefix2"]作用下，音频切片文件会变成prefix1/prefix2/{taskId}/{userId}/audios/{sdkappid}_{roomId}_{userid}_{UTC时间}.ogg，视频截帧会变成prefix1/prefix2/{taskId}/{userId}/images/{sdkappid}_{roomId}_{userid}_{UTC时间}.png
   */
  FileNamePrefix?: Array<string>
}

/**
 * 图片水印参数。
 */
export interface McuWaterMarkImage {
  /**
   * 水印图片URL地址，支持png、jpg、jpeg格式。图片分辨率限制不超过2K，图片大小限制不超过5MB。
注：
1，您需要确保图片链接的可访问性，后台单次下载超时时间为10秒，最多重试3次，若最终图片下载失败，水印图片将不会生效。
2，url可支持字符集：【'0-9','a-z','A-Z','-', '.', '_', '~', ':', '/', '?', '#', '[', ']','@', '!', '&', '(', ')', '*', '+', ',', '%', '=', ';', '|'】，您需要确保url字符在可支持字符集内，若存在可支持字符集外的字符，水印图片将不会生效。
   */
  WaterMarkUrl: string
  /**
   * 水印在输出时的宽。单位为像素值。
   */
  WaterMarkWidth: number
  /**
   * 水印在输出时的高。单位为像素值。
   */
  WaterMarkHeight: number
  /**
   * 水印在输出时的X偏移。单位为像素值。
   */
  LocationX: number
  /**
   * 水印在输出时的Y偏移。单位为像素值。
   */
  LocationY: number
  /**
   * 水印在输出时的层级，不填默认为0。
   */
  ZOrder?: number
  /**
   * 动态水印类型，默认为0。0:关闭；1:随机位置，每秒变动一次；2:边界扫描反弹，每帧变动一次。
   */
  DynamicPosType?: number
}

/**
 * StartPublishCdnStream返回参数结构体
 */
export interface StartPublishCdnStreamResponse {
  /**
   * <p>用于唯一标识转推任务，由腾讯云服务端生成，后续更新和停止请求都需要携带TaskID参数。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveStreamModeration返回参数结构体
 */
export interface DeleteLiveStreamModerationResponse {
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播流aI理解的转存文件存储参数
 */
export interface LiveModerationStorageParams {
  /**
   * <p>直播流ai理解文件转存</p>
   */
  CloudModerationStorage?: CloudModerationStorage
}

/**
 * StartMCUMixTranscodeByStrRoomId返回参数结构体
 */
export interface StartMCUMixTranscodeByStrRoomIdResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实时音视频用量在某一时间段的统计信息。
 */
export interface TrtcUsage {
  /**
   * 时间点，格式为YYYY-MM-DD HH:mm:ss。多天查询时，HH:mm:ss为00:00:00。
   */
  TimeKey?: string
  /**
   * 时间点时间戳
   */
  TimeStampKey?: number
  /**
   * 用量数组。每个数值含义与UsageKey对应。单位:分钟。
   */
  UsageValue?: Array<number>
}

/**
 * DeleteCloudSliceTask返回参数结构体
 */
export interface DeleteCloudSliceTaskResponse {
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ai对话需要透传给客户端的数据
 */
export interface TransparentData {
  /**
   * <p>透传给客户端的信息</p>
   */
  Data: string
}

/**
 * DescribeRelayUsage返回参数结构体
 */
export interface DescribeRelayUsageResponse {
  /**
   * 用量类型，与UsageValue中各个位置的值对应。
   */
  UsageKey?: Array<string>
  /**
   * 各个时间点用量明细。
   */
  UsageList?: Array<TrtcUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartStreamIngest请求参数结构体
 */
export interface StartStreamIngestRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和TRTC的房间所对应的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * TRTC的[RoomId](https://cloud.tencent.com/document/product/647/46351#roomid)，录制的TRTC房间所对应的RoomId。
   */
  RoomId: string
  /**
   * TRTC房间号的类型。
【*注意】必须和录制的房间所对应的RoomId类型相同:
0: 字符串类型的RoomId
1: 32位整型的RoomId（默认）
   */
  RoomIdType: number
  /**
   * 输入在线媒体流机器人的UserId，用于进房发起拉流转推任务。
   */
  UserId: string
  /**
   * 输入在线媒体流机器人UserId对应的校验签名，即UserId和UserSig相当于机器人进房的登录密码，具体计算方法请参考TRTC计算[UserSig](https://cloud.tencent.com/document/product/647/45910#UserSig)的方案。
   */
  UserSig: string
  /**
   * 源流URL【必填】。如果是视频流，分辨率请保持不变，视频流的最大分辨率限制1080p，最大帧率限制30fps。
   */
  StreamUrl?: string
  /**
   * TRTC房间权限加密串，只有在TRTC控制台启用了高级权限控制的时候需要携带，在TRTC控制台如果开启高级权限控制后，TRTC 的后台服务系统会校验一个叫做 [PrivateMapKey] 的“权限票据”，权限票据中包含了一个加密后的 RoomId 和一个加密后的“权限位列表”。由于 PrivateMapKey 中包含 RoomId，所以只提供了 UserSig 没有提供 PrivateMapKey 时，并不能进入指定的房间。
   */
  PrivateMapKey?: string
  /**
   * 【本字段已废弃】视频编码参数。可选，如果不填，保持原始流的参数。
   * @deprecated
   */
  VideoEncodeParams?: VideoEncodeParams
  /**
   * 【本字段已废弃】音频编码参数。可选，如果不填，保持原始流的参数。
   * @deprecated
   */
  AudioEncodeParams?: AudioEncodeParams
  /**
   * 【本字段已废弃，请使用 StreamUrl 字段】源流URL，支持一个地址。
   * @deprecated
   */
  SourceUrl?: Array<string>
  /**
   * 指定视频从某个秒时间戳播放
   */
  SeekSecond?: number
  /**
   * 开启自动旁路推流，请确认控制台已经开启该功能。
   */
  AutoPush?: boolean
  /**
   * 循环播放次数, 取值范围[-1, 1000],  默认1次。
 - 0 无效值
 - -1 循环播放, 需要主动调用停止接口或设置MaxDuration

   */
  RepeatNum?: number
  /**
   * 循环播放最大时长,仅支持RepeatNum设置-1时生效，取值范围[1, 10080]，单位分钟。
   */
  MaxDuration?: number
  /**
   * 音量，取值范围[0, 200]，默认100，表示原音量。
   */
  Volume?: number
  /**
   * 开启播放进度回调, 默认false，当开启后，播放进度会通过trtc custom data 回调给播放端
   */
  EnableProgress?: boolean
  /**
   * 播放倍速，默认1.0，可取[0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0]
   */
  Tempo?: number
  /**
   * 播放任务处于空闲状态的最大时长（秒）, 不填时任务会自适应销毁，可取[0, 600]，空闲状态超过设置的 IdleTimeout 后，该播放任务会自动销毁
   */
  IdleTimeout?: number
}

/**
 * VoiceDesign请求参数结构体
 */
export interface VoiceDesignRequest {
  /**
   * <p>TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>音色名字</p>
   */
  VoiceName: string
  /**
   * <p>音色描述</p>
   */
  Prompt: string
  /**
   * <p>试听文本</p>
   */
  PreviewText: string
  /**
   * <p>音色设计模型，目前仅支持flow_01_ex，请传入flow_01_ex</p>
   */
  Model?: string
  /**
   * <p>拓展参数</p>
   */
  ExtraParams?: string
}

/**
 * TextToSpeechSSE返回参数结构体
 */
export interface TextToSpeechSSEResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。本接口为流式响应接口，当请求成功时，RequestId 会被放在 HTTP 响应的 Header "X-TC-RequestId" 中。
   */
  RequestId?: string
}

/**
 * DescribeRecordingUsage返回参数结构体
 */
export interface DescribeRecordingUsageResponse {
  /**
   * 用量类型，与UsageValue中各个位置的值对应。
   */
  UsageKey?: Array<string>
  /**
   * 各个时间点用量明细。
   */
  UsageList?: Array<TrtcUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义透传SEI
 */
export interface McuPassThrough {
  /**
   * 透传SEI的payload内容。
   */
  PayloadContent: string
  /**
   * SEI消息的PayloadType，取值范围5、100-254（244除外，244为我们内部自定义的时间戳SEI）。
注：部分播放器可能不支持PayloadType为5带PayloadUuid的标准类型，建议优先使用其他PayloadType。
   */
  PayloadType: number
  /**
   * PayloadType为5，PayloadUuid必须填写。PayloadType不是5时，不需要填写，填写会被后台忽略。该值必须是32长度的十六进制。
   */
  PayloadUuid?: string
  /**
   * SEI发送间隔，单位毫秒，默认值为1000。
   */
  Interval?: number
  /**
   * 取值范围[0,1]，填1：发送关键帧时会确保带SEI；填0：发送关键帧时不确保带SEI。默认值为0。
   */
  FollowIdr?: number
}

/**
 * 送审到第三方审核供应商需要参数
 */
export interface ModerationSupplierParam {
  /**
   * 供应审核商账号id，数美天御不为空，易盾为空
   */
  AppID?: string
  /**
   * 供应审核商秘钥id
   */
  SecretId?: string
  /**
   * 供应审核商秘钥key
   */
  SecretKey?: string
  /**
   * 音频场景，策略id或者businessId
   */
  AudioBizType?: string
  /**
   * 图片场景，策略id或者businessId
   */
  ImageBizType?: string
}

/**
 * DescribeRecordingUsage请求参数结构体
 */
export interface DescribeRecordingUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 查询单流录制或合流录制，值为"single"或"multi"。
   */
  MixType: string
  /**
   * TRTC的SdkAppId，和房间所对应的SdkAppId相同。如果没有这个参数，返回用户下全部实时音视频应用的汇总。
   */
  SdkAppId?: number
}

/**
 * ModifyPicture返回参数结构体
 */
export interface ModifyPictureResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ControlVoiceConversation返回参数结构体
 */
export interface ControlVoiceConversationResponse {
  /**
   * <p>对话任务的唯一Id。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SeriesInfo类型的二维数组
 */
export interface RowValues {
  /**
   * 数据值
注意：此字段可能返回 null，表示取不到有效值。
   */
  RowValue?: Array<number | bigint>
  /**
   * 数据值
   */
  RowValueFloat?: Array<number>
}

/**
 * Mcu转推录制，第三方存储参数。
 */
export interface McuStorageParams {
  /**
   * 第三方云存储的账号信息（特别说明：若您选择存储至对象存储COS将会收取录制文件投递至COS的费用，详见云端录制收费说明，存储至VOD将不收取此项费用。）。
   */
  CloudStorage?: CloudStorage
  /**
   * 腾讯云云点播的账号信息。
   */
  McuCloudVod?: McuCloudVod
}

/**
 * DeleteCloudSliceTask请求参数结构体
 */
export interface DeleteCloudSliceTaskRequest {
  /**
   * TRTC的SDKAppId，和TRTC的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId: string
}

/**
 * 词级别对齐信息
 */
export interface WordItem {
  /**
   * <p>词对应的文本</p>
   */
  Word?: string
  /**
   * <p>词对应的时间起点</p>
   */
  TimeBeginMs?: number
  /**
   * <p>词对应的时间尾点</p>
   */
  TimeEndMs?: number
  /**
   * <p>词的索引起点</p>
   */
  WordBegin?: number
  /**
   * <p>词的索引尾点</p>
   */
  WordEnd?: number
}

/**
 * 录制的混流布局参数。
 */
export interface MixLayoutParams {
  /**
   * 布局模式:
1：悬浮布局；
2：屏幕分享布局；
3：九宫格布局；
4：自定义布局；

悬浮布局：默认第一个进入房间的主播（也可以指定一个主播）的视频画面会铺满整个屏幕。其他主播的视频画面从左下角开始依次按照进房顺序水平排列，显示为小画面，小画面悬浮于大画面之上。当画面数量小于等于17个时，每行4个（4 x 4排列）。当画面数量大于17个时，重新布局小画面为每行5个（5 x 5）排列。最多支持25个画面，如果用户只发送音频，仍然会占用画面位置。

屏幕分享布局：指定一个主播在屏幕左侧的大画面位置（如果不指定，那么大画面位置为背景色），其他主播自上而下依次垂直排列于右侧。当画面数量少于17个的时候，右侧每列最多8人，最多占据两列。当画面数量多于17个的时候，超过17个画面的主播从左下角开始依次水平排列。最多支持25个画面，如果主播只发送音频，仍然会占用画面位置。

九宫格布局：根据主播的数量自动调整每个画面的大小，每个主播的画面大小一致，最多支持25个画面。

自定义布局：根据需要在MixLayoutList内定制每个主播画面的布局。
   */
  MixLayoutMode: number
  /**
   * 如果MixLayoutMode 选择为4自定义布局模式的话，设置此参数为每个主播所对应的布局画面的详细信息，最大不超过25个。
   */
  MixLayoutList?: Array<MixLayout>
  /**
   * 录制背景颜色，RGB的颜色表的16进制表示，每个颜色通过8bit长度标识，默认为黑色。比如橙色对应的RGB为 R:255 G:165 B:0, 那么对应的字符串描述为#FFA500，格式规范：‘#‘开头，后面跟固定RGB的颜色值
   */
  BackGroundColor?: string
  /**
   * 在布局模式为1：悬浮布局和 2：屏幕分享布局时，设定为显示大视频画面的UserId。不填的话：悬浮布局默认是第一个进房间的主播，屏幕分享布局默认是背景色
   */
  MaxResolutionUserId?: string
  /**
   * 主辅路标识，
0：主流（默认）；
1：辅流（屏幕分享）；
这个位置的MediaId代表的是对应MaxResolutionUserId的主辅路，MixLayoutList内代表的是自定义用户的主辅路。
   */
  MediaId?: number
  /**
   * 图片的url地址，只支持jpg, png, jpeg，图片分辨率限制不超过2K，图片大小限制不超过5MB。注意，url必须携带格式后缀，url内只支持特定的字符串, 范围是a-z A-Z 0-9 '-', '.', '_', '~', ':', '/', '?', '#', '[', ']' '@', '!', '&', '(', ')', '*', '+', ',', '%', '='
   */
  BackgroundImageUrl?: string
  /**
   * 设置为1时代表启用占位图功能，0时代表不启用占位图功能，默认为0。启用占位图功能时，在预设位置的用户没有上行音视频时可显示对应的占位图。
   */
  PlaceHolderMode?: number
  /**
   * 背景画面宽高比不一致的时候处理方案，与MixLayoutList定义的RenderMode一致。
   */
  BackgroundImageRenderMode?: number
  /**
   * 子画面占位图url地址，只支持jpg, png, jpeg，图片分辨率限制不超过2K，图片大小限制不超过5MB。注意，url必须携带格式后缀，url内只支持特定的字符串, 范围是a-z A-Z 0-9 '-', '.', '_', '~', ':', '/', '?', '#', '[', ']' '@', '!', '&', '(', ')', '*', '+', ',', '%', '='
   */
  DefaultSubBackgroundImage?: string
  /**
   * 水印布局参数， 最多支持25个。
   */
  WaterMarkList?: Array<WaterMark>
  /**
   * 模板布局下，背景画面宽高比不一致的时候处理方案。自定义布局不生效，与MixLayoutList定义的RenderMode一致。
   */
  RenderMode?: number
  /**
   * 屏幕分享模板有效。设置为1时代表大画面居右，小画面居左布局。默认为0。
   */
  MaxResolutionUserAlign?: number
  /**
   * 控制房间内纯音频用户是否占据混流布局，只在混流录制，模板布局生效。true: 代表纯音频用户不占位，false: 代表纯音频用户占位（默认为false）。
   */
  PureAudioDisableLayout?: boolean
}

/**
 * DescribeRoomInfo请求参数结构体
 */
export interface DescribeRoomInfoRequest {
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: number
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777）注意：最大支持查询14天内的数据
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877）
注意：与StartTime间隔时间不超过24小时。
   */
  EndTime: number
  /**
   * 房间号（如：223)
   */
  RoomId?: string
  /**
   * 当前页数，默认为0，
注意：PageNumber和PageSize 其中一个不填均默认返回10条数据。
   */
  PageNumber?: number
  /**
   * 每页个数，默认为10，
范围：[1，100]
   */
  PageSize?: number
}

/**
 * StopMCUMixTranscode返回参数结构体
 */
export interface StopMCUMixTranscodeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 声纹配置参数
 */
export interface VoicePrint {
  /**
   * 默认为0，表示不启用声纹。1表示启用声纹，此时需要填写voiceprint id。
   */
  Mode?: number
  /**
   * VoicePrint Mode为1时需要填写，目前仅支持填写一个声纹id
   */
  IdList?: Array<string>
}

/**
 * 热词的词和权重
 */
export interface HotWord {
  /**
   * <p>热词</p>
   */
  Word: string
  /**
   * <p>权重</p>
   */
  Weight: number
}

/**
 * CreateAudioModerationSync返回参数结构体
 */
export interface CreateAudioModerationSyncResponse {
  /**
   * <p>返回传入的DataId</p>
   */
  DataId?: string
  /**
   * <p>审核返回的任务id</p>
   */
  TaskId?: string
  /**
   * <p>文件名</p>
   */
  FileName?: string
  /**
   * <p>1：语音。 2：图片。</p>
   */
  MediaType?: number
  /**
   * <p>0：建议通过。 1 ：建议人工重新内容识别。 2：建议屏蔽。</p>
   */
  Suggest?: number
  /**
   * <p>置信度分数，取值范围：0（置信度最低）-100（置信度最高 ），越高代表越有可能属于当前返回的标签。 实例值：100</p>
   */
  Rate?: number
  /**
   * <p>Normal：正常文本  Ad:广告 Porn：色情 Abuse：谩骂 Illegal: 违禁 Polity: 涉政 Terror: 暴恐 Sexy: 性感 Moan: 呻吟/娇喘 QRCode: 二维码 Custom: 自定义</p>
   */
  Label?: string
  /**
   * <p>子标签</p>
   */
  SubLabel?: string
  /**
   * <p>音频链接地址</p>
   */
  Audio?: string
  /**
   * <p>审核识别音频文本</p>
   */
  AudioText?: string
  /**
   * <p>音频时长，单位 ms</p>
   */
  Duration?: number
  /**
   * <p>审核明细</p>
   */
  CheckDetail?: Array<ModerationCheckDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMixTranscodingUsage返回参数结构体
 */
export interface DescribeMixTranscodingUsageResponse {
  /**
   * 用量类型，与UsageValue中各个位置的值对应。
   */
  UsageKey?: Array<string>
  /**
   * 各个时间点用量明细。
   */
  UsageList?: Array<TrtcUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 语音识别使用的参数
 */
export interface AsrParam {
  /**
   * <p>转录服务使用的模型类型。示例值&quot;bigmodel-zh&quot;。语音转文本不同套餐版本支持的语言如下：</p><ol><li>V2版本(优先推荐)</li></ol><p>&quot;bigmodel-xxx&quot; ：大模型引擎，推荐使用。&quot;xxx&quot;填写具体语言，例如&quot;bigmodel-zh&quot;。&quot;xxx&quot;可以填写中文 (&quot;zh&quot;)，英语 (&quot;en&quot;)，粤语 (&quot;yue&quot;)，阿拉伯语 (&quot;ar&quot;)，德语 (&quot;de&quot;)，法语 (&quot;fr&quot;)，西班牙语 (&quot;es&quot;)，葡萄牙语 (&quot;pt&quot;)，印度尼西亚语 (&quot;id&quot;)，意大利语 (&quot;it&quot;)，韩语 (&quot;ko&quot;)，俄语 (&quot;ru&quot;)，泰语 (&quot;th&quot;)，越南语 (&quot;vi&quot;)，日语 (&quot;ja&quot;)，土耳其语 (&quot;tr&quot;)，印地语 (&quot;hi&quot;)，马来语 (&quot;ms&quot;)，荷兰语 (&quot;nl&quot;)，瑞典语 (&quot;sv&quot;)，丹麦语 (&quot;da&quot;)，芬兰语 (&quot;fi&quot;)，波兰语 (&quot;pl&quot;)，捷克语 (&quot;cs&quot;)，菲律宾语 (&quot;fil&quot;)，波斯语 (&quot;fa&quot;)，希腊语 (&quot;el&quot;)，匈牙利语 (&quot;hu&quot;)，马其顿语 (&quot;mk&quot;)，罗马尼亚语 (&quot;ro&quot;)。</p><ol start="2"><li>V1版本(旧版)</li></ol><p>标准语言引擎：</p><ul><li>&quot;16k_zh_large&quot;: 16k 大模型引擎，同时支持中文、英文、多种中文方言口音等语言的识别。</li><li>&quot;16k_zh_en&quot;: 最新 16k 中英大模型引擎，同时支持中文、英语、多种中文方言口音的识别，对中英混说场景识别更优。</li></ul><p>高级语言引擎：</p><ul><li>&quot;zh-yue&quot;: 中文粤语</li><li>&quot;vi&quot;: 越南语</li><li>&quot;ja&quot;: 日语</li><li>&quot;ko&quot;: 韩语</li><li>&quot;id&quot;: 印度尼西亚语</li><li>&quot;th&quot;: 泰语</li><li>&quot;pt&quot;: 葡萄牙语</li><li>&quot;tr&quot;: 土耳其语</li><li>&quot;ar&quot;: 阿拉伯语</li><li>&quot;es&quot;: 西班牙语</li><li>&quot;hi&quot;: 印地语</li><li>&quot;fr&quot;: 法语</li><li>&quot;ms&quot;: 马来语</li><li>&quot;fil&quot;: 菲律宾语</li><li>&quot;de&quot;: 德语</li><li>&quot;it&quot;: 意大利语</li><li>&quot;ru&quot;: 俄语</li><li>&quot;sv&quot;: 瑞典语</li><li>&quot;da&quot;: 丹麦语</li><li>&quot;no&quot;: 挪威语</li></ul><p>注意：<br>如果缺少满足您需求的语言，请联系我们技术人员。</p>
   */
  Lang: string
  /**
   * <p>ASR模型类型。ASR模型高级参数，使用请联系我们技术人员。</p>
   */
  ModelType?: string
  /**
   * <p>语音识别vad的时间，范围为240-2000，默认为1000，单位为ms。更小的值会让语音识别分句更快。<br>示例值：1000</p>
   */
  VadSilenceTime?: number
  /**
   * <p>临时热词表：该参数用于提升识别准确率。</p><ul><li>单个热词限制：&quot;热词|权重&quot;，单个热词不超过30个字符（最多10个汉字），权重[1-11]或者100，如：&quot;腾讯云|5&quot; 或 &quot;ASR|11&quot;。</li><li>临时热词表限制：多个热词用英文逗号分割，最多支持128个热词，如：&quot;腾讯云|10,语音识别|5,ASR|11&quot;。<br>注意：<br>热词权重设置为11时，当前热词将升级为超级热词，建议仅将重要且必须生效的热词设置到11，设置过多权重为11的热词将影响整体字准率。<br>热词权重设置为100时，当前热词开启热词增强同音同调替换功能，举例：热词配置&quot;蜜制|100&quot;时，与&quot;蜜制&quot;同拼音（mizhi）的&quot;秘制&quot;的识别结果会被强制替换成&quot;蜜制&quot;。因此建议客户根据自己的实际情况开启该功能。建议仅将重要且必须生效的热词设置到100，设置过多权重为100的热词将影响整体字准率。<br>热词不能包含空格，如：ASR 腾讯云<br>示例值：语音助理|10</li></ul>
   */
  HotWordList?: string
  /**
   * <p>发起模糊识别为高级语言引擎能力, 仅支持填写除&quot;zh-dialect&quot;和&quot;zh-yue&quot;以外的高级语言引擎。注意：最多只能填写4种语言。</p>
   */
  AlternativeLanguage?: Array<string>
  /**
   * <p>vad的远场人声抑制能力（不会对asr识别效果造成影响），范围为[0, 1]，默认为0。推荐设置为1，有较好的远场人声抑制能力。</p>
   */
  VadLevel?: number
  /**
   * <p>是否过滤脏词（目前仅支持填写基础语言引擎和标准语言引擎），范围为[0, 2]，默认值为 0。<br>0：不过滤脏词；1：过滤脏词；2：将脏词替换为 &quot; * &quot;。</p>
   */
  FilterDirty?: number
  /**
   * <p>是否过滤语气词（目前仅支持填写基础语言引擎和标准语言引擎），范围为[0, 2]，默认值为 0。<br>0：不过滤语气词；1：部分过滤；2：严格过滤。</p>
   */
  FilterModal?: number
  /**
   * <p>是否过滤句末的句号（目前仅支持填写基础语言引擎和标准语言引擎），范围为[0, 1]，默认值为 0。<br>0：不过滤句末的句号；1：过滤句末的句号。</p>
   */
  FilterPunc?: number
  /**
   * <p>ASR模型扩展参数。</p>
   */
  AsrExtendParams?: string
}

/**
 * DeleteTRTCVoicePrint返回参数结构体
 */
export interface DeleteTRTCVoicePrintResponse {
  /**
   * 已删除的声纹 ID（回显，便于调用方核对）
   */
  VoicePrintId?: string
  /**
   * 结果描述，成功时为 voiceprint deleted successfully
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SetVocabStateV3返回参数结构体
 */
export interface SetVocabStateV3Response {
  /**
   * <p>词表 id</p>
   */
  VocabId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 调用服务端主动发起请求到LLM
 */
export interface VoiceConversationInvokeLLM {
  /**
   * <p>注入的内容。</p>
   */
  Content: string
  /**
   * <p>优先级。如果不处于对话中则将注入的内容送给LLM，否则由优先级决定。</p><p>枚举值：</p><ul><li>0： 高优先级，打断当前对话，并清空等待队列将注入的内容送给LLM。</li><li>1： 中优先级，不会打断当前对话，清空等待队列将注入的内容排队。如果不处于对话中则将注入的内容排队。</li><li>2： 低优先级，丢弃注入的内容。</li></ul><p>默认值：0</p><p>InvokeLLM和InvokeTTS的任务队列是同一队列，最多支持一个Invoke事件排队。</p>
   */
  Priority?: number
}

/**
 * 拉流输入源
 */
export interface Input {
  /**
   * <p>直播拉流地址</p><p>入参限制：字符长度小于2048</p>
   */
  Url?: string
  /**
   * <p>显式协议</p><p>枚举值：</p><ul><li>rtmp： rtmp协议</li></ul>
   */
  Format?: string
  /**
   * <p>声网拉流进房参数</p>
   */
  AgoraParam?: AgoraParam
  /**
   * <p>网易云信(NERTC)频道拉流参数</p>
   */
  NeteaseParam?: NeteaseParam
  /**
   * <p>火山(Volc)房间拉流参数</p>
   */
  VolcParam?: VolcParam
}

/**
 * DeleteVoiceConversation返回参数结构体
 */
export interface DeleteVoiceConversationResponse {
  /**
   * <p>对话任务的唯一Id。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 音频编码参数。
 */
export interface AudioEncode {
  /**
   * 输出流音频采样率。取值为[48000, 44100, 32000, 24000, 16000, 8000]，单位是Hz。
   */
  SampleRate: number
  /**
   * 输出流音频声道数，取值范围[1,2]，1表示混流输出音频为单声道，2表示混流输出音频为双声道。
   */
  Channel: number
  /**
   * 输出流音频码率。取值范围[8,500]，单位为kbps。
   */
  BitRate: number
  /**
   * 输出流音频编码类型，取值范围[0, 1, 2]，0为LC-AAC，1为HE-AAC，2为HE-AACv2。默认值为0。当音频编码设置为HE-AACv2时，只支持输出流音频声道数为双声道。HE-AAC和HE-AACv2支持的输出流音频采样率范围为[48000, 44100, 32000, 24000, 16000]。
   */
  Codec?: number
}

/**
 * DescribeCloudRecording返回参数结构体
 */
export interface DescribeCloudRecordingResponse {
  /**
   * 录制任务的唯一Id。
   */
  TaskId?: string
  /**
   * 云端录制任务的状态信息。
Idle：表示当前录制任务空闲中
InProgress：表示当前录制任务正在进行中。
Exited：表示当前录制任务正在退出的过程中。
   */
  Status?: string
  /**
   * 录制文件信息。
   */
  StorageFileList?: Array<StorageFile>
  /**
   * 转推录制任务发起时所填，标识一次录制
   */
  RecorderKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 内容理解明细
 */
export interface ModerationCheckDetail {
  /**
   * <p>该字段在内容理解回调事件中可直接忽略，仅在第三方审核时存在，检出违规的模型场景，枚举值：Ad/Porn/Abuse/Illegal/Polity/Terror/Sexy/Moan/Custom</p>
   */
  Scene?: string
  /**
   * <p>Normal：正常文本  Ad:广告 Porn：色情 Abuse：谩骂 Illegal: 违禁 Polity: 涉政 Terror: 暴恐 Sexy: 性感 Moan: 呻吟/娇喘 QRCode: 二维码 Custom: 自定义</p>
   */
  Label?: string
  /**
   * <p>子标签</p>
   */
  SubLabel?: string
  /**
   * <p>0：建议通过。 1 ：建议人工重新内容识别。 2：建议屏蔽。</p>
   */
  Suggest?: number
  /**
   * <p>自定义词库名。</p>
   */
  LibName?: string
  /**
   * <p>关键词。</p>
   */
  Keywords?: Array<string>
  /**
   * <p>中文二级标签。</p>
   */
  Desc?: string
  /**
   * <p>置信度分数，取值范围：0（置信度最低）-100（置信度最高 ），越高代表越有可能属于当前返回的标签。 实例值：100</p>
   */
  Score?: number
  /**
   * <p>违规严重程度: 0-不区分 1-轻度 2-严重</p>
   */
  Severity?: number
  /**
   * <p>违规严重程度描述 仅名单内sdkappid返回 负面表达,正面或中性表达,语义模糊</p>
   */
  SeverityDesc?: string
  /**
   * <p>音频切片位置信息。</p>
   */
  AudioSegments?: AudioSegments
  /**
   * <p>图片命中坐标信息。</p>
   */
  ImageLocation?: ImageLocation
}

/**
 * 伴生转录TTS的语音参数配置
 */
export interface TTSVoice {
  /**
   * <p>音色 ID。对于不同的语言，需要填写特定的音色ID，如下所示：</p><ul><li>中文（&quot;zh&quot;）：男生音色&quot;v-male-s5NqE0rZ&quot;、女生音色&quot;v-female-R2s4N9qJ&quot;。</li><li>英语（&quot;en&quot;）：男生音色&quot;v-male-X6h4TvP9&quot;、女生音色&quot;v-female-P6q9LmR2&quot;。</li><li>日语（&quot;ja&quot;）：男生音色&quot;v-male-J3n8DxK2&quot;、女生音色&quot;v-female-J3k7NxR2&quot;。</li><li>粤语（&quot;yue&quot;）：男生音色&quot;v-male-D7p4XcL2&quot;、女生音色&quot;v-female-C5t1QxH9&quot;。</li><li>印度尼西亚语（&quot;id&quot;）：男生音色&quot;v-male-B5f2CnS3&quot;、女生音色&quot;v-female-W5n8HgB2&quot;。</li><li>泰语（&quot;th&quot;）：男生音色&quot;v-male-B5f2CnS3&quot;、女生音色&quot;v-female-W5n8HgB2&quot;。</li><li>越南语（&quot;vi&quot;）：男生音色&quot;v-male-B5f2CnS3&quot;、女生音色&quot;v-female-W5n8HgB2&quot;。</li><li>马来语（&quot;ms&quot;）：男生音色&quot;v-male-Q6p8ZxL3&quot;、女生音色&quot;v-female-C8k4NxL6&quot;。</li></ul><p>如果缺少满足您需求的音色，请联系我们的技术人员。</p>
   */
  VoiceId: string
  /**
   * <p>语速调节，0.5 为半速慢放，2.0 为两倍速快放，1.0 为正常语速，区间：[0.5, 2.0]，默认1.0。</p>
   */
  Speed?: number
  /**
   * <p>音量调节，0 为静音，10 为最大音量，建议保持默认值 1.0，区间：[0, 10]，默认1.0。</p>
   */
  Volume?: number
  /**
   * <p>音高调节，负值声音更低沉，正值声音更尖锐，0 为原始音高，区间 [-12, 12]，默认0。</p>
   */
  Pitch?: number
}

/**
 * 自定义文字水印数据结构
 */
export interface WaterMarkChar {
  /**
   * 文字水印的起始坐标Y值，从左上角开始
   */
  Top: number
  /**
   * 文字水印的起始坐标X值，从左上角开始
   */
  Left: number
  /**
   * 文字水印的宽度，单位像素值
   */
  Width: number
  /**
   * 文字水印的高度，单位像素值
   */
  Height: number
  /**
   * 水印文字的内容
   */
  Chars: string
  /**
   * 水印文字的大小，单位像素，默认14
   */
  FontSize?: number
  /**
   * 水印文字的颜色，默认白色
   */
  FontColor?: string
  /**
   * 水印文字的背景色，为空代表背景透明，默认为空
   */
  BackGroundColor?: string
  /**
   * 文字水印的字体，支持设置以下值：
1. Tencent （默认）
2. SourceHanSans
   */
  Font?: string
}

/**
 * DismissRoom请求参数结构体
 */
export interface DismissRoomRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 数字房间号。本接口仅支持解散数字类型房间号，如需解散字符串类型房间号，请使用DismissRoomByStrRoomId。
   */
  RoomId: number
}

/**
 * DeleteLiveStreamModeration请求参数结构体
 */
export interface DeleteLiveStreamModerationRequest {
  /**
   * <p>TRTC的SDKAppId，和TRTC的房间所对应的SDKAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId: string
}

/**
 * DescribeUnusualEvent请求参数结构体
 */
export interface DescribeUnusualEventRequest {
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: number
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777）
注意：支持查询14天内的数据
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877）注意：与StartTime间隔时间不超过1小时。
   */
  EndTime: number
  /**
   * 房间号，查询房间内任意20条以内异常体验事件
   */
  RoomId?: string
}

/**
 * GetRecognizeVocabV3请求参数结构体
 */
export interface GetRecognizeVocabV3Request {
  /**
   * <p>词表 id</p>
   */
  VocabId: string
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
}

/**
 * ModifyVoiceConversation请求参数结构体
 */
export interface ModifyVoiceConversationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和对话的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>对话任务的唯一Id，在启动对话成功后会返回。</p>
   */
  TaskId: string
  /**
   * <p>需要保证同一个任务，每次更新请求中的SequenceNumber递增，防止请求乱序。</p>
   */
  SequenceNumber: number
  /**
   * <p>大模型配置。<strong>仅 <code>Cascade</code> 模式生效</strong>；<code>S2S</code> 模式报错。<br>该参数和ADPConfig互斥，只能填写一个。</p>
   */
  LLMConfig?: VoiceConversationLLMConfig
  /**
   * <p>腾讯云智能体开发平台（ADP）对话端专用配置。<strong>仅 <code>Cascade</code> 模式需要填写</strong>；<code>S2S</code> 模式报错。<br>该参数和LLMConfig互斥，只能填写一个。</p>
   */
  ADPConfig?: VoiceConversationADPConfig
  /**
   * <p>端到端语音大模型配置。仅 <strong><code>S2S</code> 模式</strong>生效；<code>Cascade</code> 报错。</p>
   */
  S2SConfig?: VoiceConversationS2SConfig
  /**
   * <p>对话控制配置。<strong>仅 <code>Cascade</code> 模式生效</strong>。</p>
   */
  DialogConfig?: VoiceConversationDialogConfig
}

/**
 * DescribeCloudRecording请求参数结构体
 */
export interface DescribeCloudRecordingRequest {
  /**
   * TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 录制任务的唯一Id，在启动录制成功后会返回。
   */
  TaskId: string
  /**
   * 转推录制任务发起时所填，标识一次录制
   */
  RecorderKey?: string
}

/**
 * 腾讯云点播相关参数。
 */
export interface TencentVod {
  /**
   * 媒体后续任务处理操作，即完成媒体上传后，可自动发起任务流操作。参数值为任务流模板名，云点播支持 创建任务流模板 并为模板命名。
   */
  Procedure?: string
  /**
   * 媒体文件过期时间，为当前时间的绝对过期时间；保存一天，就填"86400"，永久保存就填"0"，默认永久保存。
   */
  ExpireTime?: number
  /**
   * 指定上传园区，仅适用于对上传地域有特殊需求的用户。
   */
  StorageRegion?: string
  /**
   * 分类ID，用于对媒体进行分类管理，可通过 创建分类 接口，创建分类，获得分类 ID。
默认值：0，表示其他分类。
   */
  ClassId?: number
  /**
   * 点播子应用 ID。如果要访问子应用中的资源，则将该字段填写为子应用 ID；否则无需填写该字段。注意：不建议填写“托管类型”的点播子应用ID，只能填写“标准类型”的点播子应用ID，否则会导致无法通过点播域名正常播放视频。
   */
  SubAppId?: number
  /**
   * 任务流上下文，任务完成回调时透传。
   */
  SessionContext?: string
  /**
   * 上传上下文，上传完成回调时透传。
   */
  SourceContext?: string
  /**
   * 上传到vod平台的录制文件格式类型，0：mp4(默认), 1: hls, 2:aac(StreamType=1纯音频录制时有效),
3: hls+mp4, 4: hls+aac(StreamType=1纯音频录制时有效)。
   */
  MediaType?: number
  /**
   * 仅支持API录制上传vod，该参数表示用户可以自定义录制文件名前缀，【限制长度为64字节，只允许包含大小写英文字母（a-zA-Z）、数字（0-9）及下划线和连词符】。前缀与自动生成的录制文件名之间用`__UserDefine_u_` 分开。
   */
  UserDefineRecordId?: string
}

/**
 * DeleteVoicePrint返回参数结构体
 */
export interface DeleteVoicePrintResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用量列表
 */
export interface UsageList {
  /**
   * 时间
   */
  TimeKey?: string
  /**
   * 用量数值
   */
  UsageValue?: Array<number>
}

/**
 * DeleteTRTCVoicePrint请求参数结构体
 */
export interface DeleteTRTCVoicePrintRequest {
  /**
   * 待删除的声纹 ID（由 RegisterTRTCVoicePrint返回）。删除为软删，按 (AppId, SdkAppId, VoicePrintId) 做数据隔离。
   */
  VoicePrintId: string
  /**
   * SdkappId
   */
  SdkAppId: string
}

/**
 * CreateAudioModerationSync请求参数结构体
 */
export interface CreateAudioModerationSyncRequest {
  /**
   * <p>sdkappid app账号</p>
   */
  Sdkappid?: number
  /**
   * <p>BizType为策略的具体的编号, GME业务 2_2_3_sdkappid</p>
   */
  BizType?: string
  /**
   * <p>据标识，可以由英文字母、数字、下划线、-、@#组成，不超过64个字符</p>
   */
  DataId?: string
  /**
   * <p>音频格式，当FileUrl为空时，必填。音频文件资源格式，当前支持格式：wav、mp3、m4a，请按照实际文件格式填入。 示例值：mp3</p>
   */
  FileFormat?: string
  /**
   * <p>文件名称，可以由英文字母、数字、下划线、-、@#组成，不超过64个字符 示例值：file_name</p>
   */
  FileName?: string
  /**
   * <p>数据Base64编码，短音频同步接口仅传入可音频内容； 支持范围：文件大小不能超过5M，时长不可超过60s； 支持格式：wav (PCM编码)、mp3、m4a (采样率：16kHz~48kHz，位深：16bit 小端，声道数：单声道/双声道，建议格式：16kHz/16bit/单声道)。 示例值：1</p>
   */
  FileContent?: string
  /**
   * <p>音频资源访问链接，与FileContent参数必须二选一输入； 支持范围及格式：同FileContent；</p>
   */
  FileUrl?: string
}

/**
 * TRTC数据大盘/实时监控 API接口数据出参
 */
export interface TRTCDataResult {
  /**
   * StatementID值，监控仪表盘下固定为0。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatementID?: number
  /**
   * 查询结果数据，以Columns-Values形式返回。	
注意：此字段可能返回 null，表示取不到有效值。
   */
  Series?: Array<SeriesInfos>
  /**
   * Total值，监控仪表盘功能下固定为1。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
}

/**
 * AsyncTextToSpeech返回参数结构体
 */
export interface AsyncTextToSpeechResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>当前正在处理的任务数</p>
   */
  CurrentTaskCount?: number
  /**
   * <p>最大允许提交的任务数，默认1000，有提额需求请提交工单</p>
   */
  MaxTaskCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudModeration请求参数结构体
 */
export interface ModifyCloudModerationRequest {
  /**
   * <p>TRTC的SDKAppId，和TRTC的房间所对应的SDKAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId: string
  /**
   * <p>指定订阅流白名单或者黑名单。</p>
   */
  SubscribeStreamUserIds?: SubscribeStreamUserIds
}

/**
 * 录制的使用信息。
 */
export interface RecordUsage {
  /**
   * 本组数据对应的时间点，格式如:2020-09-07或2020-09-07 00:05:05。
   */
  TimeKey?: string
  /**
   * 视频时长-标清SD，单位：秒。
   */
  Class1VideoTime?: number
  /**
   * 视频时长-高清HD，单位：秒。
   */
  Class2VideoTime?: number
  /**
   * 视频时长-超清HD，单位：秒。
   */
  Class3VideoTime?: number
  /**
   * 语音时长，单位：秒。
   */
  AudioTime?: number
}

/**
 * CreateCloudRecording请求参数结构体
 */
export interface CreateCloudRecordingRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和录制的房间所对应的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * TRTC的[RoomId](https://cloud.tencent.com/document/product/647/46351#roomid)，录制的TRTC房间所对应的RoomId。
注：房间号类型默认为整型，若房间号类型为字符串，请通过RoomIdType指定。

   */
  RoomId: string
  /**
   * 录制机器人的UserId，用于进房发起录制任务。
【*注意】这个UserId不能与当前房间内的主播观众[UserId](https://cloud.tencent.com/document/product/647/46351#userid)重复。如果一个房间发起多个录制任务时，机器人的userid也不能相互重复，否则会中断前一个录制任务。建议可以把房间ID作为UserId的标识的一部分，即录制机器人UserId在房间内唯一。
   */
  UserId: string
  /**
   * 录制机器人UserId对应的校验签名，即UserId和UserSig相当于录制机器人进房的登录密码，具体计算方法请参考TRTC计算[UserSig](https://cloud.tencent.com/document/product/647/45910#UserSig)的方案。
   */
  UserSig: string
  /**
   * 云端录制控制参数。
   */
  RecordParams: RecordParams
  /**
   * 云端录制文件上传到云存储的参数（不支持同时设置云点播VOD和对象存储COS）
   */
  StorageParams: StorageParams
  /**
   * TRTC房间号的类型。
【*注意】必须和录制的房间所对应的RoomId类型相同:
0: 字符串类型的RoomId
1: 32位整型的RoomId（默认）
   */
  RoomIdType?: number
  /**
   * 合流的转码参数，录制模式为合流的时候可以设置。
   */
  MixTranscodeParams?: MixTranscodeParams
  /**
   * 合流的布局参数，录制模式为合流的时候可以设置。
   */
  MixLayoutParams?: MixLayoutParams
  /**
   * 接口可以调用的时效性，从成功开启录制并获得任务ID后开始计算，超时后无法调用查询、更新和停止等接口，但是录制任务不会停止。 参数的单位是小时，默认72小时（3天），最大可设置720小时（30天），最小设置6小时。举例说明：如果不设置该参数，那么开始录制成功后，查询、更新和停止录制的调用时效为72个小时。
   */
  ResourceExpiredHour?: number
  /**
   * TRTC房间权限加密串，只有在TRTC控制台启用了高级权限控制的时候需要携带，在TRTC控制台如果开启高级权限控制后，TRTC 的后台服务系统会校验一个叫做 [PrivateMapKey] 的“权限票据”，权限票据中包含了一个加密后的 RoomId 和一个加密后的“权限位列表”。由于 PrivateMapKey 中包含 RoomId，所以只提供了 UserSig 没有提供 PrivateMapKey 时，并不能进入指定的房间。
   */
  PrivateMapKey?: string
}

/**
 * MCU混流的输出参数
 */
export interface OutputParams {
  /**
   * 直播流 ID，由用户自定义设置，该流 ID 不能与用户旁路的流 ID 相同，限制64字节。
   */
  StreamId: string
  /**
   * 取值范围[0,1]， 填0：直播流为音视频(默认); 填1：直播流为纯音频
   */
  PureAudioStream?: number
  /**
   * 自定义录制文件名称前缀。请先在实时音视频控制台开通录制功能，https://cloud.tencent.com/document/product/647/50768。
【注意】该方式仅对旧版云端录制功能的应用生效，新版云端录制功能的应用请用接口CreateCloudRecording发起录制。新、旧云端录制类型判断方式请见：https://cloud.tencent.com/document/product/647/50768#record
   */
  RecordId?: string
  /**
   * 取值范围[0,1]，填0无实际含义; 填1：指定录制文件格式为mp3。此参数不建议使用，建议在实时音视频控制台配置纯音频录制模板。
   */
  RecordAudioOnly?: number
}

/**
 * 转录服务订阅用户参数
 */
export interface TranscriptionSubscribeParam {
  /**
   * <p>转录用户白名单，为空或不填表示转录所有主播音频，填具体值表示转录指定主播音频。 使用黑白名单时，同一个用户同时在黑白名单时，以黑名单为主。</p>
   */
  SubscribeList?: Array<TranscriptionUserInfoParams>
  /**
   * <p>转录用户黑名单，为空或不填表示无黑名单，填具体值表示不转录指定主播音频。 同一个用户同时在黑白名单时，以黑名单为主。</p>
   */
  UnSubscribeList?: Array<TranscriptionUserInfoParams>
}

/**
 * AI对话相关配置。
 */
export interface VoiceConversationDialogConfig {
  /**
   * <p>打断模式。</p><p>枚举值：</p><ul><li>0： 自动打断（ASR 出文本打断 TTS，配合InterruptSpeechDuration 使用，默认）</li><li>1： 手动打断（仅服务端/客户端接口 Interrupt 命令打断）</li><li>2： 关键词打断</li></ul>
   */
  InterruptMode?: number
  /**
   * <p>自动打断的最小用户语音持续时长（毫秒），默认 200</p><p>单位：毫秒</p>
   */
  InterruptSpeechDuration?: number
  /**
   * <p>预设的关键词，关键词打断，适用于需要用户明确表达意图才能打断的场景。最多支持128个关键词，InterruptMode 为2时生效，</p>
   */
  InterruptKeywords?: Array<string>
  /**
   * <p>用户静音多久后 Bot 主动追问，范围 0~300，0 表示关闭（默认）。</p><p>单位：秒</p>
   */
  SilenceFollowUp?: number
  /**
   * <p>主动追问的文本。</p>
   */
  SilenceFollowUpText?: string
  /**
   * <p>主播首次进房主动播报的欢迎语，主播退房后再次进房也会播报。</p>
   */
  WelcomeMessage?: string
}

/**
 * DeleteCloudRecording返回参数结构体
 */
export interface DeleteCloudRecordingResponse {
  /**
   * 云录制服务分配的任务 ID。任务 ID 是对一次录制生命周期过程的唯一标识，结束录制时会失去意义。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义模板中有效，指定用户视频在混合画面中的位置。
 */
export interface PresetLayoutConfig {
  /**
   * 指定显示在该画面上的用户ID。如果不指定用户ID，会按照用户加入房间的顺序自动匹配PresetLayoutConfig中的画面设置。
   */
  UserId?: string
  /**
   * 当该画面指定用户时，代表用户的流类型。0为摄像头，1为屏幕分享。小画面为web用户时此值填0。
   */
  StreamType?: number
  /**
   * 该画面在输出时的宽度，单位为像素值，不填默认为0。
   */
  ImageWidth?: number
  /**
   * 该画面在输出时的高度，单位为像素值，不填默认为0。
   */
  ImageHeight?: number
  /**
   * 该画面在输出时的X偏移，单位为像素值，LocationX与ImageWidth之和不能超过混流输出的总宽度，不填默认为0。
   */
  LocationX?: number
  /**
   * 该画面在输出时的Y偏移，单位为像素值，LocationY与ImageHeight之和不能超过混流输出的总高度，不填默认为0。
   */
  LocationY?: number
  /**
   * 该画面在输出时的层级，不填默认为0。
   */
  ZOrder?: number
  /**
   * 该画面在输出时的显示模式：0为裁剪，1为缩放，2为缩放并显示黑底。不填默认为0。
   */
  RenderMode?: number
  /**
   * 该当前位置用户混入的流类型：0为混入音视频，1为只混入视频，2为只混入音频。默认为0，建议配合指定用户ID使用。
   */
  MixInputType?: number
  /**
   * 占位图ID。启用占位图功能时，在当前位置的用户没有上行视频时显示占位图。占位图大小不能超过2M，在实时音视频控制台上传并生成，https://cloud.tencent.com/document/product/647/50769
   */
  PlaceImageId?: number
}

/**
 * StartAITranscription请求参数结构体
 */
export interface StartAITranscriptionRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和开启转录任务的房间使用的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * TRTC的[RoomId](https://cloud.tencent.com/document/product/647/46351#roomid)，表示开启转录任务的房间号。
   */
  RoomId: string
  /**
   * 转录机器人的参数。
   */
  TranscriptionParams: TranscriptionParams
  /**
   * 调用方传入的唯一Id，服务端用来任务去重，重复的任务会发起失败。服务端固定使用SdkAppId+RoomId+RoomIdType+RobotUserId来去重，如果传入了SessionId，也会使用SessionId去重。
注意：
TranscriptionMode为0时，需要保证一个房间内只发起一个任务，如果发起多个任务，则机器人之间会相互订阅，除非主动停止任务，否则只有10小时后任务才会超时退出，这种情况下建议填写SessionId，保证后续重复发起的任务失败。
   */
  SessionId?: string
  /**
   * TRTC房间号的类型，0代表数字房间号，1代表字符串房间号。不填默认是数字房间号。
   */
  RoomIdType?: number
  /**
   * 语音识别配置。
   */
  RecognizeConfig?: RecognizeConfig
  /**
   * 翻译相关配置
   */
  TranslationConfig?: TranslationConfig
}

/**
 * StopMCUMixTranscodeByStrRoomId请求参数结构体
 */
export interface StopMCUMixTranscodeByStrRoomIdRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 字符串房间号。
   */
  StrRoomId: string
}

/**
 * 语音识别使用的配置
 */
export interface RecognizeConfig {
  /**
   * 
语音转文字支持识别的语言，默认是"zh" 中文

可通过购买「AI智能识别时长包」解锁或领取包月套餐体验版解锁不同语言. 详细说明参考：[AI智能识别计费说明](https://cloud.tencent.com/document/product/647/111976)

语音转文本不同套餐版本支持的语言如下：

**基础语言引擎**：
- "zh": 中文（简体）

**标准语言引擎：**
- "8k_zh_large": 普方大模型引擎. 当前模型同时支持中文等语言的识别，模型参数量极大，语言模型性能增强，针对电话音频中各类场景、各类中文方言的识别准确率极大提升.
- "16k_zh_large": 普方英大模型引擎. 当前模型同时支持中文、英文、多种中文方言等语言的识别，模型参数量极大，语言模型性能增强，针对噪声大、回音大、人声小、人声远等低质量音频的识别准确率极大提升.
- "16k_zh_en": ：中英大模型引擎.当前模型同时支持中文、英语识别，模型参数量极大，语言模型性能增强，针对噪声大、回音大、人声小、人声远等低质量音频的识别准确率极大提升。

**高级语言引擎：**
- "zh-dialect": 中国方言
- "zh-yue": 中国粤语
- "vi": 越南语
- "ja": 日语
- "ko": 韩语
- "id": 印度尼西亚语
- "th": 泰语
- "pt": 葡萄牙语
- "tr": 土耳其语
- "ar": 阿拉伯语
- "es": 西班牙语
- "hi": 印地语
- "fr": 法语
- "ms": 马来语
- "fil": 菲律宾语
- "de": 德语
- "it": 意大利语
- "ru": 俄语
- "sv": 瑞典语
- "da": 丹麦语
- "no": 挪威语

**注意：**
如果缺少满足您需求的语言，请联系我们技术人员。
   */
  Language?: string
  /**
   * **发起模糊识别为高级版能力,默认按照高级版收费,仅支持填写基础版和高级版语言.**
注意：不支持填写"zh-dialect"
   */
  AlternativeLanguage?: Array<string>
  /**
   * 目前已不支持
   * @deprecated
   */
  Model?: string
  /**
   * 填写则翻译，目前支持的语言：
中文: zh
英语: en
越南语: vi
日语: ja
韩语: ko
印度尼西亚语: id
泰语: th
葡萄牙语: pt
土耳其语: tr
阿拉伯语: ar
西班牙语: es
印地语: hi
法语: fr
马来语: ms
菲律宾语: fil
德语: de
意大利语: it
俄语: ru
瑞典语: sv
挪威语: no
丹麦语: da
   * @deprecated
   */
  TranslationLanguage?: string
  /**
   * 热词表：该参数用于提升识别准确率。 单个热词限制："热词|权重"，单个热词不超过30个字符（最多10个汉字），权重[1-11]或者100，如：“腾讯云|5” 或 “ASR|11”； 热词表限制：多个热词用英文逗号分割，最多支持300个热词，如：“腾讯云|10,语音识别|5,ASR|11”；
   */
  HotWordList?: string
  /**
   * 语音识别vad的时间，范围为240-2000，默认为1000，单位为ms。更小的值会让语音识别分句更快。
   */
  VadSilenceTime?: number
  /**
   * vad的远场人声抑制能力（不会对asr识别效果造成影响），范围为[0, 3]，默认为0。推荐设置为2，有较好的远场人声抑制能力。
   */
  VadLevel?: number
}

/**
 * Es返回的质量数据
 */
export interface QualityData {
  /**
   * 数据内容
   */
  Content?: Array<TimeValue>
  /**
   * 用户ID
   */
  UserId?: string
  /**
   * 对端Id,为空时表示上行数据
   */
  PeerId?: string
  /**
   * 数据类型
   */
  DataType?: string
}

/**
 * 审核存储参数
 */
export interface ModerationStorageParams {
  /**
   * 腾讯云对象存储COS以及第三方云存储的账号信息
   */
  CloudModerationStorage?: CloudModerationStorage
}

/**
 * StartAIConversation请求参数结构体
 */
export interface StartAIConversationRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和开启转录任务的房间使用的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * TRTC的[RoomId](https://cloud.tencent.com/document/product/647/46351#roomid)，表示开启对话任务的房间号。
   */
  RoomId: string
  /**
   * 机器人参数
   */
  AgentConfig: AgentConfig
  /**
   * 调用方传入的唯一Id，可用于客户侧防止重复发起任务以及可以通过该字段查询任务状态。
   */
  SessionId?: string
  /**
   * TRTC房间号的类型，0代表数字房间号，1代表字符串房间号。不填默认是数字房间号。
   */
  RoomIdType?: number
  /**
   * 语音识别配置。
   */
  STTConfig?: STTConfig
  /**
   * 必填参数，LLM配置。需符合openai规范，为JSON字符串，示例如下：<pre> { <br> &emsp;  "LLMType": "大模型类型",  // String 必填，如："openai" <br> &emsp;  "Model": "您的模型名称", // String 必填，指定使用的模型<br>    "APIKey": "您的LLM API密钥", // String 必填 <br> &emsp;  "APIUrl": "https://api.xxx.com/chat/completions", // String 必填，LLM API访问的URL<br> &emsp;  "History": 10, // Integer 选填，设置 LLM 的上下文轮次，默认值为0，最大值50<br> &emsp;  "HistoryMode": 1, // Integer 选填，1表示LLM上下文中的内容会和播放音频做同步，没有播放的音频对应的文本不会出现在上下文中。0表示不会做同步，默认值为0<br> &emsp;  "Streaming": true // Boolean 非必填，指定是否使用流式传输<br> &emsp;} </pre>
   */
  LLMConfig?: string
  /**
   * 必填参数，TTS配置，详见 [TTS配置说明](https://cloud.tencent.com/document/product/647/115414 )， 为JSON字符串: TRTC TTS的配置如下：  

```
{  
   "TTSType": "flow",  // 【必填】固定为此值 
   "VoiceId": "v-female-R2s4N9qJ", // 【必填】精品音色 ID /克隆音色 ID, 可选择  不同音色, ID 库参考下方音色列表  
   "Model": "flow_01_turbo", // 【必填】当前默认的 TTS 模型版本（对应 Flash 版本） 
   "Speed": 1.0,    //【可选】调节语速 范围 [0.5-2.0],默认 1.0; 取值越大，语速越快
   "Volume": 1.0,   // 【可选】调节音量 [0, 10] 默认值 1.0; 取值越大，音量越高  
   "Pitch": 0,   // 【可选】调节语调 [-12,12],默认值为 0,其中 0 为原音色输出。
   "Language": "zh" //【可选】建议填写，目前支持填写中文：zh 英文：en 粤语方言：yue; 参数参考：(ISO 639-1)
}
```
   */
  TTSConfig?: string
  /**
   * 数字人配置，为JSON字符串。**数字人配置需要提工单加白后才能使用**
   */
  AvatarConfig?: string
  /**
   * 实验性参数,联系后台使用
   */
  ExperimentalParams?: string
}

/**
 * DeletePicture返回参数结构体
 */
export interface DeletePictureResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudRecording请求参数结构体
 */
export interface ModifyCloudRecordingRequest {
  /**
   * TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 录制任务的唯一Id，在启动录制成功后会返回。
   */
  TaskId: string
  /**
   * 需要更新的混流的布局参数。
   */
  MixLayoutParams?: MixLayoutParams
  /**
   * 指定订阅流白名单或者黑名单。
   */
  SubscribeStreamUserIds?: SubscribeStreamUserIds
}

/**
 * VerifyTRTCVoicePrint请求参数结构体
 */
export interface VerifyTRTCVoicePrintRequest {
  /**
   * 待验证的目标声纹 ID（由 RegisterTRTCVoicePrint 返回）。按 (AppId, SdkAppId, VoicePrintId) 做数据隔离。
   */
  VoicePrintId: string
  /**
   * 待验证音频数据的 Base64 字符串。要求：16kHz/16bit/单声道 PCM 或 WAV；Base64 解码后 ≤ 2MB；PCM 裸数据 10s ≤ 时长 ≤ 45s。
   */
  Data: string
  /**
   * SdkAppId
   */
  SdkAppId: string
  /**
   * 音频格式，可选 pcm 或 wav，大小写不敏感，不传默认为 pcm
   */
  AudioFormat?: string
}

/**
 * CreateVoiceConversation请求参数结构体
 */
export interface CreateVoiceConversationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和对话的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#roomid">RoomId</a>，对话的TRTC房间所对应的RoomId。注：房间号类型默认为整型，若房间号类型为字符串，请通过RoomIdType指定。</p>
   */
  RoomId: string
  /**
   * <p>房间信息RoomType，必须和对话的房间所对应的RoomId类型相同，0为整型房间号，1为字符串房间号。</p><p>枚举值：</p><ul><li>0： 数字房间号</li><li>1： 字符串房间号</li></ul><p>默认值：0</p>
   */
  RoomIdType: number
  /**
   * <p>对话机器人相关配置。</p>
   */
  AgentConfig: VoiceConversationConfig
  /**
   * <p>对话链路模式：<code>Cascade</code>（默认，三段式）/ <code>S2S</code>（端到端语音大模型）。</p><p>枚举值：</p><ul><li>Cascade： 默认，三段式</li><li>S2S： 端到端语音大模型</li></ul><p>默认值：Cascade</p>
   */
  ConversationMode?: string
  /**
   * <p>端到端语音大模型配置。<strong>仅 <code>S2S</code> 模式必填</strong>；<code>Cascade</code> 模式忽略。</p>
   */
  S2SConfig?: VoiceConversationS2SConfig
  /**
   * <p>语音识别配置。<strong>仅 <code>Cascade</code> 模式必填</strong>；<code>S2S</code> 模式忽略。</p>
   */
  STTConfig?: VoiceConversationSTTConfig
  /**
   * <p>大模型配置。<strong>仅 <code>Cascade</code> 模式需要填写</strong>；<code>S2S</code> 模式忽略。<br>该参数和ADPConfig互斥，只能填写一个。</p>
   */
  LLMConfig?: VoiceConversationLLMConfig
  /**
   * <p>腾讯云智能体开发平台（ADP）对话端专用配置。<strong>仅 <code>Cascade</code> 模式需要填写</strong>；<code>S2S</code> 模式忽略。<br>该参数和LLMConfig互斥，只能填写一个。</p>
   */
  ADPConfig?: VoiceConversationADPConfig
  /**
   * <p>语音合成配置。<strong>仅 <code>Cascade</code> 模式必填</strong>；<code>S2S</code> 模式忽略。</p>
   */
  TTSConfig?: VoiceConversationTTSConfig
  /**
   * <p>对话控制配置，<code>S2S</code> 模式不支持填写该参数。</p>
   */
  DialogConfig?: VoiceConversationDialogConfig
  /**
   * <p>视觉理解配置，<code>S2S</code> 模式不支持填写该参数。</p>
   */
  VisionConfig?: VoiceConversationVisionConfig
}

/**
 * CreateLiveStreamModeration返回参数结构体
 */
export interface CreateLiveStreamModerationResponse {
  /**
   * <p>AI 内容理解服务分配的任务ID。任务ID是对一次切片任务生命周期过程的唯一标识，结束任务时会失去意义。任务ID需要业务保存下来，作为下次针对这个任务操作的参数</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIConversation请求参数结构体
 */
export interface DescribeAIConversationRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和开启转录任务的房间使用的SdkAppId相同。
   */
  SdkAppId?: number
  /**
   * 唯一标识一次任务。
   */
  TaskId?: string
  /**
   * 开启任务时填写的SessionId，如果没写则不返回。
   */
  SessionId?: string
}

/**
 * 混流转推的音频相关参数。
 */
export interface McuAudioParams {
  /**
   * 音频编码参数。
   */
  AudioEncode?: AudioEncode
  /**
   * 音频用户白名单，start时，为空或不填表示混所有主播音频，填具体值表示混指定主播音频；update时，不填表示不更新，为空表示更新为混所有主播音频，填具体值表示更新为混指定主播音频。
使用黑白名单时，黑白名单必须同时填写。都不填写时表示不更新。同一个用户同时在黑白名单时，以黑名单为主。
注：如果是跨房pk时，跨房混流需要指定音频白名单，否则pk主播的音频上行会被拉到两次，产生重音。
   */
  SubscribeAudioList?: Array<McuUserInfoParams>
  /**
   * 音频用户黑名单，为空或不填表示无黑名单，填具体值表示不混指定主播音频。update时，不填表示不更新，为空表示更新为清空黑名单，填具体值表示更新为不混指定主播音频。
使用黑白名单时，黑白名单必须同时填写。都不填写时表示不更新。同一个用户同时在黑白名单时，以黑名单为主。
   */
  UnSubscribeAudioList?: Array<McuUserInfoParams>
}

/**
 * 图片列表信息
 */
export interface PictureInfo {
  /**
   * 图片长度
   */
  Height?: number
  /**
   * 图片宽度
   */
  Width?: number
  /**
   * 显示位置x轴方向
   */
  XPosition?: number
  /**
   * 显示位置y轴方向
   */
  YPosition?: number
  /**
   * 应用id
   */
  SdkAppId?: number
  /**
   * 图片id
   */
  PictureId?: number
}

/**
 * DescribeTRTCVoicePrint请求参数结构体
 */
export interface DescribeTRTCVoicePrintRequest {
  /**
   * SdkappId
   */
  SdkAppId: string
  /**
   * 分页起始偏移，0 或不传表示从第一条开始
   */
  Offset?: number
  /**
   * 每页返回数量，默认 20，最大 100；超过最大值会被截断到 100
   */
  Limit?: number
}

/**
 * 旁路转码时长的查询结果
 */
export interface OneSdkAppIdTranscodeTimeUsagesInfo {
  /**
   * 旁路转码时长查询结果数组
   */
  SdkAppIdTranscodeTimeUsages?: Array<SdkAppIdTrtcMcuTranscodeTimeUsage>
  /**
   * 查询记录数量
   */
  TotalNum?: number
  /**
   * 所查询的应用ID，可能值为:1-应用的应用ID，2-total，显示为total则表示查询的是所有应用的用量合计值。
   */
  SdkAppId?: string
}

/**
 * DismissRoomByStrRoomId请求参数结构体
 */
export interface DismissRoomByStrRoomIdRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 字符串类型房间号。
本接口仅支持解散字符串类型房间号，如需解散数字类型房间号，请使用：DismissRoom
   */
  RoomId: string
}

/**
 * DescribeCloudTranscription请求参数结构体
 */
export interface DescribeCloudTranscriptionRequest {
  /**
   * TRTC的SDKAppId，和转录的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 转录任务的唯一Id，在启动转录成功后会返回。
   */
  TaskId: string
}

/**
 * CreateCloudSliceTask返回参数结构体
 */
export interface CreateCloudSliceTaskResponse {
  /**
   * 云端切片服务分配的任务ID。任务ID是对一次切片任务生命周期过程的唯一标识，结束任务时会失去意义。任务ID需要业务保存下来，作为下次针对这个任务操作的参数
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartMCUMixTranscode返回参数结构体
 */
export interface StartMCUMixTranscodeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrtcMcuTranscodeTime返回参数结构体
 */
export interface DescribeTrtcMcuTranscodeTimeResponse {
  /**
   * 应用的用量信息数组。
   */
  Usages?: Array<OneSdkAppIdTranscodeTimeUsagesInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudRecording请求参数结构体
 */
export interface DeleteCloudRecordingRequest {
  /**
   * TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 录制任务的唯一Id，在启动录制成功后会返回。
   */
  TaskId: string
}

/**
 * DescribePicture请求参数结构体
 */
export interface DescribePictureRequest {
  /**
   * 应用ID
   */
  SdkAppId: number
  /**
   * 图片ID，不填时返回该应用下所有图片
   */
  PictureId?: number
  /**
   * 每页数量，不填时默认为10
   */
  PageSize?: number
  /**
   * 页码，不填时默认为1
   */
  PageNo?: number
}

/**
 * ControlVoiceConversation请求参数结构体
 */
export interface ControlVoiceConversationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和对话的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>对话任务的唯一Id，在启动对话成功后会返回。</p>
   */
  TaskId: string
  /**
   * <p>控制指令。</p><p>枚举值：</p><ul><li>&quot;Interrupt&quot;： 强制打断</li><li>&quot;invokellm&quot;： 文本注入 LLM：向当前对话上下文注入一段文本，触发一轮 LLM 回复。<code>S2S</code>模式不支持该指令</li><li>invoketts： 文本注入TTS：向当前TTS注入文本，触发TTS播报。<code>S2S</code>模式不支持该指令</li><li>avatarctrl： avatar控制指令</li></ul>
   */
  Command: string
  /**
   * <p>注入LLM的配置，<code>Command=invokellm</code> 时必填</p>
   */
  InvokeLLM?: VoiceConversationInvokeLLM
  /**
   * <p>注入TTS的配置，<code>Command=invoketts</code> 时必填</p>
   */
  InvokeTTS?: VoiceConversationInvokeTTS
}

/**
 * 伴生转录TTS参数
 */
export interface TTSParam {
  /**
   * <p>tts模型参数，当前支持填写&quot;flow_02_turbo&quot;。</p>
   */
  Model: string
  /**
   * <p>tts语言，必须在TranslationParam 的TargetLang列表中。</p>
   */
  Language: string
  /**
   * <p>需要TTS播报的主播用户，该主播用户必须在订阅白名单里并且不在订阅黑名单里。</p>
   */
  TargetUser: TranscriptionUserInfoParams
  /**
   * <p>TTS 音频回推到房间的机器人用户。</p>
   */
  TTSRobotUser: TranscriptionUserInfoParams
  /**
   * <p>TTS的声音配置参数。</p>
   */
  Voice: TTSVoice
  /**
   * <p>TTS高级扩展参数，使用需要联系我们支持</p><p>参数格式：{"Type":"xxx", "Data":{}}</p>
   */
  ExtraParams?: string
}

/**
 * DownloadRecognizeVocabV3请求参数结构体
 */
export interface DownloadRecognizeVocabV3Request {
  /**
   * <p>词表 id</p>
   */
  VocabId: string
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
}

/**
 * ModifyCloudModeration返回参数结构体
 */
export interface ModifyCloudModerationResponse {
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 翻译术语
 */
export interface Terminology {
  /**
   * 源术语
   */
  Source: string
  /**
   * 目标术语翻译结果
   */
  Target: string
}

/**
 * DescribeLiveStreamModeration请求参数结构体
 */
export interface DescribeLiveStreamModerationRequest {
  /**
   * <p>TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId: string
}

/**
 * 录制视频转码参数。
 */
export interface VideoParams {
  /**
   * 视频的宽度值，单位为像素，默认值360。不能超过1920，与height的乘积不能超过1920*1080。
   */
  Width: number
  /**
   * 视频的高度值，单位为像素，默认值640。不能超过1920，与width的乘积不能超过1920*1080。
   */
  Height: number
  /**
   * 视频的帧率，范围[1, 60]，默认15。
   */
  Fps: number
  /**
   * 视频的码率,单位是bps，范围[64000, 8192000]，默认550000bps。
   */
  BitRate: number
  /**
   * 视频关键帧时间间隔，单位秒，默认值10秒。
   */
  Gop: number
}

/**
 * DescribeTRTCSegmentModerationUsage返回参数结构体
 */
export interface DescribeTRTCSegmentModerationUsageResponse {
  /**
   * 用量指标名列表
   */
  UsageKey?: Array<string>
  /**
   * 用量明细列表
   */
  UsageList?: Array<UsageList>
  /**
   * 汇总用量列表
   */
  TotalUsage?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI对话的任务参数。
 */
export interface VoiceConversationConfig {
  /**
   * <p>对话服务在TRTC房间使用的<a href="https://cloud.tencent.com/document/product/647/46351#userid">UserId</a>，注意这个userId不能与其他TRTC或者对话服务等已经使用的UserId重复，建议可以把房间ID作为userId的标识的一部分。</p>
   */
  UserId: string
  /**
   * <p>对话服务加入TRTC房间的用户签名，当前 UserId 对应的验证签名，相当于登录密码，具体计算方法请参考TRTC计算<a href="https://cloud.tencent.com/document/product/647/45910#UserSig">UserSig</a>的方案。</p>
   */
  UserSig: string
  /**
   * <p>对话服务订阅的主播名，订阅指定真实用户的音频，只能填写一个订阅主播。</p>
   */
  TargetUserId: Array<string>
  /**
   * <p>回推机器人参数。</p>
   */
  TTSPushRoomParams: TranscriptionUserInfoParams
  /**
   * <p>参与对话的主播持续离开TRTC房间或切换成观众超过MaxIdleTime的时长，自动停止对话任务，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于 86400秒(24小时)。</p><p>单位：秒</p>
   */
  MaxIdleTime?: number
  /**
   * <p>用于过滤LLM返回内容，不播放括号中的内容。1：中文括号（）2：英文括号() 3：中文方括号【】4：英文方括号[] 5：英文花括号{} 。默认值为空，表示不进行过滤。 示例值：1取值范围：[1, 5]。S2S 模式不支持填写该参数。</p>
   */
  FilterBracketsContent?: Array<number | bigint>
  /**
   * <p>字幕显示模式。S2S 模式不支持填写该参数。</p><p>枚举值：</p><ul><li>0： 尽快显示</li><li>1： 句子级别实时显示</li></ul>
   */
  SubtitleMode?: number
  /**
   * <p>控制新一轮对话的触发方式，默认为&quot;auto&quot;。S2S 模式不支持填写该参数。</p><p>枚举值：</p><ul><li>&quot;auto&quot;： 后台自动识别断句触发LLM(基于静音时长)</li></ul>
   */
  TurnDetectionMode?: string
}

/**
 * AI对话的LLM参数配置
 */
export interface VoiceConversationLLMConfig {
  /**
   * <p>LLM 协议类型，如openai（OpenAI 兼容协议）。</p>
   */
  LLMType: string
  /**
   * <p>模型名，如 gpt-4o-mini</p>
   */
  Model: string
  /**
   * <p>OpenAI 协议兼容的 endpoint。</p>
   */
  APIUrl?: string
  /**
   * <p>厂商 API Key。</p>
   */
  APIKey?: string
  /**
   * <p>系统提示词。</p>
   */
  SystemPrompt?: string
  /**
   * <p>LLM 调用失败后，使用此文本生成 TTS音频。</p>
   */
  FailureMessage?: string
  /**
   * <p>单次回复最大 Token 数，0=不限制，默认值为0。注意：如果模型输出token数量大于设置的MaxTokens的值，会截断回复内容。</p>
   */
  MaxTokens?: number
  /**
   * <p>是否开启思考模式（需结合提供厂商具体使用）。注意：开启思考模式会占用输出token数。</p>
   */
  ThinkingMode?: boolean
  /**
   * <p>LLM 中缓存的对话轮次数量，范围 0~50。建议值[10, 30]。注意：指定轮次上下文的总 token 数不能超过 LLM 支持的上限。</p>
   */
  MaxHistory?: number
  /**
   * <p>MCP 工具调用最大轮次，范围 0~50，默认 10。</p>
   */
  MaxToolRound?: number
  /**
   * <p>单次请求的超时事件（毫秒），范围 1000~60000，默认 10000。</p><p>单位：毫秒</p>
   */
  Timeout?: number
  /**
   * <p>采样温度，范围 0.0~2.0，默认 1.0。</p>
   */
  Temperature?: number
  /**
   * <p>采样概率，范围 0.0~1.0，默认 1.0。</p>
   */
  TopP?: number
  /**
   * <p>Mcp Server参数。</p>
   */
  McpServer?: VoiceConversationMcpServer
  /**
   * <p>自定义 HTTP 请求头。</p>
   */
  CustomHeaders?: Array<KeyValueItem>
  /**
   * <p>各厂商独有的扩展参数（如 DeepSeek 的<code>reasoning_effort</code>、混元的 <code>enable_enhancement</code> 等）。</p>
   */
  CustomFields?: Array<KeyValueItem>
  /**
   * <p>初始历史消息，每项为 <code>{&quot;Role&quot;: &quot;user&quot;/&quot;assistant&quot;/&quot;system&quot;, &quot;Content&quot;: &quot;xxx&quot;}</code>这种格式。</p>
   */
  HistoryMessages?: Array<VoiceConversationHistoryMessage>
}

/**
 * DescribePicture返回参数结构体
 */
export interface DescribePictureResponse {
  /**
   * 返回的图片记录数
   */
  Total?: number
  /**
   * 图片信息列表
   */
  PictureInfo?: Array<PictureInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTrtcRoomUsage请求参数结构体
 */
export interface DescribeTrtcRoomUsageRequest {
  /**
   * TRTC的SdkAppId，和房间所对应的SdkAppId相同。
   */
  SdkAppid: number
  /**
   * 查询开始时间，格式为YYYY-MM-DD HH:MM，精确到分钟级。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD HH:MM，单次查询不超过24h。
   */
  EndTime: string
}

/**
 * TextToSpeech返回参数结构体
 */
export interface TextToSpeechResponse {
  /**
   * <p>Base64编码的音频数据</p>
   */
  Audio?: string
  /**
   * <p>字幕对齐数据</p>
   */
  Alignments?: Array<AlignmentItem>
  /**
   * <p>音频时长</p>
   */
  TotalDurationMs?: number
  /**
   * <p>&lt;p&gt;扩展信息&lt;p&gt;</p>
   */
  ExtraInfo?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudModeration请求参数结构体
 */
export interface CreateCloudModerationRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和TRTC的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#roomid">RoomId</a>，为TRTC房间所对应的RoomId。</p>
   */
  RoomId: string
  /**
   * <p>机器人的UserId，用于进房发起AI 内容理解任务。【*注意】这个UserId不能与当前房间内的主播观众UserId重复。如果一个房间发起多个切片任务时，机器人的userid也不能相互重复，否则会中断前一个切片任务。建议可以把房间ID作为UserId的标识的一部分，即机器人UserId在房间内唯一。</p>
   */
  UserId: string
  /**
   * <p>AI 内容理解控制参数。</p>
   */
  ModerationParams: ModerationParams
  /**
   * <p>机器人UserId对应的校验签名，即UserId和UserSig相当于机器人进房的登录密码，具体计算方法请参考TRTC计算UserSig的方案。</p>
   */
  UserSig: string
  /**
   * <p>AI 内容理解文件上传到云存储的参数。</p>
   */
  ModerationStorageParams?: ModerationStorageParams
  /**
   * <p>TRTC房间号的类型。 【*注意】必须和录制的房间所对应的RoomId类型相同: 0: 字符串类型的RoomId 1: 32位整型的RoomId（默认） 示例值：1</p>
   */
  RoomIdType?: number
  /**
   * <p>任务ID可以调用的时效性，从成功开启任务并获得TaskID后开始计算，超时后无法调用查询、更新和停止等接口，但是切片任务不会停止。 参数的单位是小时，默认24小时（1天），最大可设置72小时（3天），最小设置6小时。举例说明：如果不设置该参数，那么开始切片成功后，查询、更新和停止切片的调用时效为24个小时。</p>
   */
  ResourceExpiredHour?: number
  /**
   * <p>客户自定义扩展字段，服务端完全不解析，只做透传，在事件回调中原样返回</p><p>入参限制：总字符数≤4KB</p>
   */
  Extra?: string
}

/**
 * StopStreamIngest请求参数结构体
 */
export interface StopStreamIngestRequest {
  /**
   * TRTC的SDKAppId，和任务的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 任务的唯一Id，在启动任务成功后会返回。
   */
  TaskId: string
}

/**
 * DescribeTrtcMcuTranscodeTime请求参数结构体
 */
export interface DescribeTrtcMcuTranscodeTimeRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD。
单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 应用ID，可不传。传应用ID时返回的是该应用的用量，不传时返回多个应用的合计值。
   */
  SdkAppId?: number
}

/**
 * AI对话历史消息。
 */
export interface VoiceConversationHistoryMessage {
  /**
   * <p>对话角色，如&quot;user&quot;、&quot;assistant&quot;、&quot;system&quot;等。</p>
   */
  Role: string
  /**
   * <p>对话内容。</p>
   */
  Content: string
}

/**
 * StopStreamIngest返回参数结构体
 */
export interface StopStreamIngestResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户信息，包括用户进房时间，退房时间等
 */
export interface UserInformation {
  /**
   * 房间号
   */
  RoomStr?: string
  /**
   * 用户Id
   */
  UserId?: string
  /**
   * 用户进房时间
   */
  JoinTs?: number
  /**
   * 用户退房时间，用户没有退房则返回当前时间
   */
  LeaveTs?: number
  /**
   * 终端类型
   */
  DeviceType?: string
  /**
   * Sdk版本号
   */
  SdkVersion?: string
  /**
   * 客户端IP地址
   */
  ClientIp?: string
  /**
   * 判断用户是否已经离开房间
   */
  Finished?: boolean
}

/**
 * 音频分片时间
 */
export interface AudioSegments {
  /**
   * <p>该参数用于返回对应语种标签的片段在音频文件内的开始时间，单位为秒。 示例值：0</p>
   */
  StartTime?: number
  /**
   * <p>该参数用于返回对应语种标签的片段在音频文件内的结束时间，单位为秒。 示例值：15</p>
   */
  FinishTime?: number
}

/**
 * DescribeScaleInfo请求参数结构体
 */
export interface DescribeScaleInfoRequest {
  /**
   * 用户SdkAppId（如：1400xxxxxx）
   */
  SdkAppId: number
  /**
   * 查询开始时间，本地unix时间戳，单位为秒（如：1590065777）
注意：支持查询14天内的数据。
   */
  StartTime: number
  /**
   * 查询结束时间，本地unix时间戳，单位为秒（如：1590065877），建议与StartTime间隔时间超过24小时。
注意：按天统计，结束时间大于前一天，否则查询数据为空（如：需查询20号数据，结束时间需晚于20号0点）。
   */
  EndTime: number
}

/**
 * ControlAIConversation请求参数结构体
 */
export interface ControlAIConversationRequest {
  /**
   * <p>任务唯一标识</p>
   */
  TaskId: string
  /**
   * <p>控制命令，目前支持命令如下：- ServerPushText，服务端发送文本给AI机器人，AI机器人会播报该文本. - InvokeLLM，服务端发送文本给大模型，触发对话。- TransparentData，透传信息给客户端。</p>
   */
  Command: string
  /**
   * <p>服务端发送播报文本命令，当Command为ServerPushText时必填</p>
   */
  ServerPushText?: ServerPushText
  /**
   * <p>服务端发送命令主动请求大模型,当Command为InvokeLLM时会把content请求到大模型,头部增加X-Invoke-LLM=&quot;1&quot;</p>
   */
  InvokeLLM?: InvokeLLM
  /**
   * <p>ai对话需要透传给客户端的信息</p>
   */
  TransparentData?: TransparentData
}

/**
 * DismissRoomByStrRoomId返回参数结构体
 */
export interface DismissRoomByStrRoomIdResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单流旁路转推的用户上行信息。
 */
export interface SingleSubscribeParams {
  /**
   * 用户媒体流参数。
   */
  UserMediaStream: UserMediaStream
}

/**
 * StopPublishCdnStream请求参数结构体
 */
export interface StopPublishCdnStreamRequest {
  /**
   * TRTC的[SdkAppId](https://cloud.tencent.com/document/product/647/46351#sdkappid)，和转推的房间所对应的SdkAppId相同。
   */
  SdkAppId: number
  /**
   * 唯一标识转推任务。
   */
  TaskId: string
  /**
   * 录制任务 key，标识一个录制任务，对应转推任务发起时指定 RecordKey；
如果填写该参数，表示调用者希望立即结束该录制任务。当RecordKey 指定的录制任务正在录制当前转推任务时，录制任务立即结束，否则录制任务不受影响。
如果没有填写该参数，但是转推任务发起时填写了 RecordKey，则表示在续录等待时间结束后才结束录制任务，续录等待期间可以使用相同的 RecordKey 发起新的转推任务，和当前转推任务录制到同一文件。
   */
  RecordKey?: string
}

/**
 * DescribeUnusualEvent返回参数结构体
 */
export interface DescribeUnusualEventResponse {
  /**
   * 返回的数据总条数
范围：[0，20]
   */
  Total: number
  /**
   * 异常体验列表
   */
  AbnormalExperienceList: Array<AbnormalExperience>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCloudRecording返回参数结构体
 */
export interface ModifyCloudRecordingResponse {
  /**
   * 云录制服务分配的任务 ID。任务 ID 是对一次录制生命周期过程的唯一标识，结束录制时会失去意义。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 词表内容
 */
export interface Vocab {
  /**
   * <p>热词表名称</p>
   */
  Name?: string
  /**
   * <p>热词表描述</p>
   */
  Description?: string
  /**
   * <p>热词表ID</p>
   */
  VocabId?: string
  /**
   * <p>词权重列表</p>
   */
  WordWeights?: Array<HotWord>
  /**
   * <p>词表创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>词表更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>热词表状态，1为默认状态即在识别时默认加载该热词表进行识别，0为初始状态</p>
   */
  State?: number
}

/**
 * BatchDeleteTRTCVoicePrint返回参数结构体
 */
export interface BatchDeleteTRTCVoicePrintResponse {
  /**
   * 成功删除的声纹数量（按数据库实际删除行数统计）
   */
  SuccessCount?: number
  /**
   * 失败的声纹数量（通常是因为声纹不存在）
   */
  FailCount?: number
  /**
   * 每个 VoicePrintId 的处理结果列表，元素为 VoicePrintBatchDeleteResult结构：{ VoiceprintId:string, ErrorCode:string, ErrorMessage:string }，成功项仅返回 VoiceprintId，失败项带 ErrorCode/ErrorMessage。
   */
  Results?: Array<VoicePrintBatchDeleteResult>
  /**
   * 结果描述，成功时为 batch delete completed: X succeeded, Y failed
   */
  Message?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCloudTranscription请求参数结构体
 */
export interface CreateCloudTranscriptionRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和转录的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#roomid">RoomId</a>，转录的TRTC房间所对应的RoomId。注：房间号类型默认为整型，若房间号类型为字符串，请通过RoomIdType指定。</p>
   */
  RoomId: string
  /**
   * <p>房间信息RoomType，必须和转录的房间所对应的RoomId类型相同，0为整型房间号，1为字符串房间号。</p>
   */
  RoomIdType: number
  /**
   * <p>转录服务加入TRTC房间的参数。</p>
   */
  TranscriptionParam: TranscriptionParam
  /**
   * <p>转录服务ASR使用的参数。</p>
   */
  AsrParam: AsrParam
  /**
   * <p>转录服务翻译使用的参数。</p>
   */
  TranslationParam?: TranslationParam
  /**
   * <p>转录服务TTS使用的参数。</p>
   */
  TTSParam?: Array<TTSParam>
}

/**
 * AsyncTTSTextSegment对应的结果
 */
export interface AsyncTTSSegmentResult {
  /**
   * <p>分段文本</p>
   */
  Text?: string
  /**
   * <p>音频下载url</p>
   */
  AudioDownloadUrl?: string
  /**
   * <p>音频时长</p><p>单位：ms</p>
   */
  DurationMs?: number
}

/**
 * GetRecognizeVocabListV3请求参数结构体
 */
export interface GetRecognizeVocabListV3Request {
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
  /**
   * <p>分页偏移</p>
   */
  Offset?: number
  /**
   * <p>分页大小</p>
   */
  Limit?: number
}

/**
 * 云端审核的控制参数。
 */
export interface ModerationParams {
  /**
   * <p>AI 内容理解任务类型， 1:音频切片理解，2:视频截帧理解，3:音视切片+视频截帧理解  默认值1 </p><p>枚举值：</p><ul><li>1： 音频切片理解</li></ul>
   */
  ModerationType?: number
  /**
   * <p>房间内持续没有用户（主播）上行推流的状态超过MaxIdleTime的时长，自动停止切片，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于1800秒(0.5小时)。示例值：30</p>
   */
  MaxIdleTime?: number
  /**
   * <p>音频切片时长，默认15s 示例值：15, 范围15-60s</p>
   */
  SliceAudio?: number
  /**
   * <p>视频截帧间隔时长，默认5s, 范围1-60s</p>
   */
  SliceVideo?: number
  /**
   * <p>供应商枚举，<br>trtc : trtc内容理解</p>
   */
  ModerationSupplier?: string
  /**
   * <p>第三方内容理解供应商需要配置信息, ModerationSupplier为trtc时，这个参数可以不需要初始化</p>
   */
  ModerationSupplierParam?: ModerationSupplierParam
  /**
   * <p>是否保存文件:  0不保存文件 1保存所有文件 2仅保存命中文件</p>
   */
  SaveModerationFile?: number
  /**
   * <p>是否回调所有内容理解结果: 0 默认回调所有结果 1 仅回调命中结果</p>
   */
  CallbackAllResults?: number
  /**
   * <p>指定订阅流白名单或者黑名单。</p>
   */
  SubscribeStreamUserIds?: SubscribeModerationUserIds
}

/**
 * DescribeCloudSliceTask请求参数结构体
 */
export interface DescribeCloudSliceTaskRequest {
  /**
   * TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId: string
}

/**
 * StartMCUMixTranscodeByStrRoomId请求参数结构体
 */
export interface StartMCUMixTranscodeByStrRoomIdRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 字符串房间号。
   */
  StrRoomId: string
  /**
   * 混流输出控制参数。
   */
  OutputParams: OutputParams
  /**
   * 混流输出编码参数。
   */
  EncodeParams: EncodeParams
  /**
   * 混流输出布局参数。
   */
  LayoutParams: LayoutParams
  /**
   * 第三方CDN转推参数。如需转推至腾讯云云直播，此参数无需填写，会默认转推
   */
  PublishCdnParams?: PublishCdnParams
}

/**
 * SetVocabStateV3请求参数结构体
 */
export interface SetVocabStateV3Request {
  /**
   * <p>词表 id</p>
   */
  VocabId: string
  /**
   * <p>是否设置为默认词表</p>
   */
  State: number
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
}

/**
 * RegisterTRTCVoicePrint请求参数结构体
 */
export interface RegisterTRTCVoicePrintRequest {
  /**
   * 业务方自定义的说话人唯一标识，同一 (AppId, SdkAppId, SpeakerId) 重复调用会覆盖旧声纹（软删旧记录 + 新建一行，返回新的 VoicePrintId）
   */
  SpeakerId: string
  /**
   * 音频数据的 Base64 字符串。要求：16kHz/16bit/单声道 PCM 或 WAV；Base64 解码后大小 ≤ 2MB；PCM 裸数据时长 10s ≤ 时长 ≤ 45s（WAV 去掉 header 后按相同标准校验）
   */
  Data: string
  /**
   * SdkAppId
   */
  SdkAppId: string
  /**
   * 音频格式，可选 pcm 或 wav，大小写不敏感，不传默认为 pcm
   */
  AudioFormat?: string
}

/**
 * TRTC用户参数。
 */
export interface MixUserInfo {
  /**
   * 用户ID。
   */
  UserId: string
  /**
   * 动态布局时房间信息必须和主房间信息保持一致，自定义布局时房间信息必须和MixLayoutList中对应用户的房间信息保持一致，不填时默认与主房间信息一致。
   */
  RoomId?: string
  /**
   * 房间号类型，0为整型房间号，1为字符串房间号。
   */
  RoomIdType?: number
}

/**
 * DescribeTRTCMarketQualityData请求参数结构体
 */
export interface DescribeTRTCMarketQualityDataRequest {
  /**
   * <p>用户SdkAppId（如：1400xxxxxx）</p>
   */
  SdkAppId: string
  /**
   * <p>查询开始时间，格式为YYYY-MM-DD。（查询时间范围根据监控仪表盘功能版本而定，【基础版】可查近30天，【进阶版】可查近60天）</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间，格式为YYYY-MM-DD。</p>
   */
  EndTime: string
  /**
   * <p>返回数据的粒度，支持设为以下值：<br>d：按天。此时返回查询时间范围内 UTC 时间为零点的数据。<br>h：按小时。此时返回查询时间范围内 UTC 时间为整小时的数据。</p>
   */
  Period: string
  /**
   * <p>返回数据是否为小数</p>
   */
  IsFloat?: boolean
}

/**
 * DescribeTRTCRealTimeScaleData返回参数结构体
 */
export interface DescribeTRTCRealTimeScaleDataResponse {
  /**
   * TRTC监控数据出参
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: TRTCDataResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudTranscription请求参数结构体
 */
export interface DeleteCloudTranscriptionRequest {
  /**
   * TRTC的SDKAppId，和转录的房间所对应的SDKAppId相同。
   */
  SdkAppId: number
  /**
   * 转录任务的唯一Id，在启动转录成功后会返回。
   */
  TaskId: string
}

/**
 * UpdatePublishCdnStream请求参数结构体
 */
export interface UpdatePublishCdnStreamRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和转推的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>唯一标识转推任务。</p>
   */
  TaskId: string
  /**
   * <p>客户保证同一个任务，每次更新请求中的SequenceNumber递增，防止请求乱序。</p>
   */
  SequenceNumber: number
  /**
   * <p>是否转码，0表示无需转码，1表示需要转码。 WithTranscoding为0，表示旁路转推，默认不转码；WithTranscoding为1，表示混流转推，此时一定会转码，并收取转码费用。 注： 1，混流是必须转码的，这个参数需设置为1。 2，WithTranscoding=0时，视频输出Codec默认跟随上行视频Codec，如果上行视频Codec发生变化，CDN会断流重推。</p>
   */
  WithTranscoding: number
  /**
   * <p>更新相关参数，只支持更新参与混音的主播列表参数，不支持更新Codec、采样率、码率和声道数。不填表示不更新此参数。</p>
   */
  AudioParams?: McuAudioParams
  /**
   * <p>更新视频相关参数，转码时支持更新除编码类型之外的编码参数，视频布局参数，背景图片和背景颜色参数，水印参数。不填表示不更新此参数。</p>
   */
  VideoParams?: McuVideoParams
  /**
   * <p>更新单流转推的用户上行参数，仅在非转码时有效。不填表示不更新此参数。</p>
   */
  SingleSubscribeParams?: SingleSubscribeParams
  /**
   * <p>更新转推的CDN参数。不填表示不更新此参数。</p>
   */
  PublishCdnParams?: Array<McuPublishCdnParam>
  /**
   * <p>混流SEI参数</p>
   */
  SeiParams?: McuSeiParams
  /**
   * <p>回推房间信息</p>
   */
  FeedBackRoomParams?: Array<McuFeedBackRoomParams>
}

/**
 * 调用服务端主动发起请求到LLM
 */
export interface InvokeLLM {
  /**
   * 请求LLM的内容
   */
  Content?: string
  /**
   * 是否允许该文本打断机器人说话
   */
  Interrupt?: boolean
  /**
   * 实验性参数,联系后台使用
   */
  ExperimentalParams?: string
}

/**
 * 切片存储参数
 */
export interface SliceStorageParams {
  /**
   * 腾讯云对象存储COS以及第三方云存储的账号信息
   */
  CloudSliceStorage?: CloudSliceStorage
}

/**
 * 批量删除逐项结果（VoicePrintBatchDelete 出参 Results 元素）
 */
export interface VoicePrintBatchDeleteResult {
  /**
   * <p>本项对应的声纹 ID。成功项与失败项均会返回。<br>示例值：59d83c76-8f4e-4a1b-9c2d-0e7f8a6b5c4d</p>
   */
  VoicePrintId?: string
  /**
   * <p>本项失败时的错误码，成功项为空。常见值：FailedOperation.VoicePrintNotFound（声纹不存在或已删除）、InvalidParameterValue.InvalidVoicePrintId（ID 格式非法）。<br>示例值：FailedOperation.VoicePrintNotFound</p>
   */
  ErrorCode?: string
  /**
   * <p>本项失败时的错误描述，成功项为空。<br>示例值：voiceprint not found</p>
   */
  ErrorMessage?: string
}

/**
 * DescribeTRTCDedicatedCloudAccUsage请求参数结构体
 */
export interface DescribeTRTCDedicatedCloudAccUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD HH:mm:ss。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD HH:mm:ss。单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 应用ID，可不传。传应用ID时返回的是该应用的用量，不传时返回多个应用的合计值。
   */
  SdkAppId?: number
}

/**
 * ModifyVoiceConversation返回参数结构体
 */
export interface ModifyVoiceConversationResponse {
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
 * LLM自定义数据结构
 */
export interface KeyValueItem {
  /**
   * <p>Key</p>
   */
  Key: string
  /**
   * <p>Value</p>
   */
  Value: string
}

/**
 * VoiceClone返回参数结构体
 */
export interface VoiceCloneResponse {
  /**
   * <p>克隆出的音色ID，可以用此id进行语音合成</p>
   */
  VoiceId?: string
  /**
   * <p>试听音频url,请于24小时内尽快下载</p>
   */
  PreviewUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 断句配置
 */
export interface TurnDetection {
  /**
   * TurnDetectionMode为3时生效，语义断句的灵敏程度


功能简介：根据用户所说的话来判断其已完成发言来分割音频


可选: "low" | "medium" | "high" | "auto"


auto 是默认值，与 medium 相同。
low 将让用户有足够的时间说话。
high 将尽快对音频进行分块。


如果您希望模型在对话模式下更频繁地响应，可以将 SemanticEagerness 设置为 high
如果您希望在用户停顿时，AI能够等待片刻，可以将 SemanticEagerness 设置为 low
无论什么模式，最终都会分割送个大模型进行回复

   */
  SemanticEagerness?: string
}

/**
 * 回推房间参数。
 */
export interface McuFeedBackRoomParams {
  /**
   * <p>回推房间的RoomId。</p>
   */
  RoomId: string
  /**
   * <p>房间类型，必须和回推房间所对应的RoomId类型相同，0为整形房间号，1为字符串房间号。</p>
   */
  RoomIdType: number
  /**
   * <p>回推房间使用的UserId(https://cloud.tencent.com/document/product/647/46351#userid)，注意这个userId不能与其他TRTC或者转推服务等已经使用的UserId重复，建议可以把房间ID作为userId的标识的一部分。</p>
   */
  UserId: string
  /**
   * <p>回推房间UserId对应的用户签名，相当于登录密码，具体计算方法请参考TRTC计算<a href="https://cloud.tencent.com/document/product/647/45910#UserSig">UserSig</a>的方案。</p>
   */
  UserSig: string
}

/**
 * StartAIConversation返回参数结构体
 */
export interface StartAIConversationResponse {
  /**
   * 用于唯一标识对话任务。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopWebRecord返回参数结构体
 */
export interface StopWebRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 伴生转录术语表词组对
 */
export interface TermPair {
  /**
   * <p>源术语。</p>
   */
  Source: string
  /**
   * <p>目标术语翻译结果。</p>
   */
  Target: string
}

/**
 * DeletePicture请求参数结构体
 */
export interface DeletePictureRequest {
  /**
   * 图片id
   */
  PictureId: number
  /**
   * 应用id
   */
  SdkAppId: number
}

/**
 * StopAIConversation返回参数结构体
 */
export interface StopAIConversationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流SEI参数
 */
export interface McuSeiParams {
  /**
   * 音量布局SEI
   */
  LayoutVolume?: McuLayoutVolume
  /**
   * 透传SEI
   */
  PassThrough?: McuPassThrough
}

/**
 * CreateVoiceConversation返回参数结构体
 */
export interface CreateVoiceConversationResponse {
  /**
   * <p>用于唯一标识对话任务，由腾讯云服务端生成，后续查询、控制等请求都需要携带TaskID参数。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateVoicePrint请求参数结构体
 */
export interface UpdateVoicePrintRequest {
  /**
   * 声纹信息ID
   */
  VoicePrintId: string
  /**
   * 毫秒时间戳
   */
  ReqTimestamp: number
  /**
   * 音频格式,目前只支持0,代表wav
   */
  AudioFormat?: number
  /**
   * 整个wav音频文件的base64字符串,其中wav文件限定为16k采样率, 16bit位深, 单声道, 8到18秒音频时长,有效音频不小于6秒(不能有太多静音段),编码数据大小不超过2M
   */
  Audio?: string
  /**
   * 和声纹绑定的MetaInfo，长度最大不超过512
   */
  AudioMetaInfo?: string
}

/**
 * StartPublishCdnStream请求参数结构体
 */
export interface StartPublishCdnStreamRequest {
  /**
   * <p>TRTC的<a href="https://cloud.tencent.com/document/product/647/46351#sdkappid">SdkAppId</a>，和转推的房间所对应的SdkAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>主房间信息RoomId，转推的TRTC房间所对应的RoomId。</p>
   */
  RoomId: string
  /**
   * <p>主房间信息RoomType，必须和转推的房间所对应的RoomId类型相同，0为整型房间号，1为字符串房间号。</p>
   */
  RoomIdType: number
  /**
   * <p>转推服务加入TRTC房间的机器人参数。</p>
   */
  AgentParams: AgentParams
  /**
   * <p>是否转码，0表示无需转码，1表示需要转码。<br>WithTranscoding为0，表示旁路转推，默认不转码；WithTranscoding为1，表示混流转推，此时一定会转码，并收取转码费用。<br>注：<br>1，混流是必须转码的，这个参数需设置为1。<br>2，WithTranscoding=0时，视频输出Codec默认跟随上行视频Codec，如果上行视频Codec发生变化，CDN会断流重推。</p>
   */
  WithTranscoding: number
  /**
   * <p>转推流的音频编码参数。由于音频是必转码的（不会收取转码费用），所以启动任务的时候，必须填写。</p>
   */
  AudioParams?: McuAudioParams
  /**
   * <p>转推流的视频编码参数，不填表示纯音频转推。</p>
   */
  VideoParams?: McuVideoParams
  /**
   * <p>需要单流旁路转推的用户上行参数，单流旁路转推时，WithTranscoding需要设置为0。</p>
   */
  SingleSubscribeParams?: SingleSubscribeParams
  /**
   * <p>转推的CDN参数，一个任务最多支持10个推流URL。和回推房间参数必须要有一个。</p>
   */
  PublishCdnParams?: Array<McuPublishCdnParam>
  /**
   * <p>混流SEI参数</p>
   */
  SeiParams?: McuSeiParams
  /**
   * <p>回推房间信息，一个任务最多支持回推10个房间，和转推CDN参数必须要有一个。注：回推房间需使用10.4及以上SDK版本，如您有需求，请联系腾讯云技术支持。</p>
   */
  FeedBackRoomParams?: Array<McuFeedBackRoomParams>
  /**
   * <p>转推录制参数，<a href="https://cloud.tencent.com/document/product/647/111748">参考文档</a>。</p>
   */
  RecordParams?: McuRecordParams
}

/**
 * 事件信息，包括，事件时间戳，事件ID,
 */
export interface EventMessage {
  /**
   * 视频流类型：
0：与视频无关的事件；
2：视频为大画面；
3：视频为小画面；
7：视频为旁路画面；
   */
  Type?: number
  /**
   * 事件上报的时间戳，unix时间（1589891188801ms)
   */
  Time?: number
  /**
   * 事件Id：分为sdk的事件和webrtc的事件，详情见：附录/事件 ID 映射表：https://cloud.tencent.com/document/product/647/44916
   */
  EventId?: number
  /**
   * 事件的第一个参数，如视频分辨率宽
   */
  ParamOne?: number
  /**
   * 事件的第二个参数，如视频分辨率高
   */
  ParamTwo?: number
}

/**
 * UpdateAIConversation请求参数结构体
 */
export interface UpdateAIConversationRequest {
  /**
   * 唯一标识一个任务
   */
  TaskId: string
  /**
   * 不填写则不进行更新，机器人的欢迎语
   */
  WelcomeMessage?: string
  /**
   * 不填写则不进行更新。智能打断模式，0表示服务端自动打断，1表示服务端不打断，由端上发送打断信令进行打断
   */
  InterruptMode?: number
  /**
   * 不填写则不进行更新。InterruptMode为0时使用，单位为毫秒，默认为500ms。表示服务端检测到持续InterruptSpeechDuration毫秒的人声则进行打断
   */
  InterruptSpeechDuration?: number
  /**
   * 不填写则不进行更新，LLM配置，详情见StartAIConversation接口
   */
  LLMConfig?: string
  /**
   * 不填写则不进行更新，TTS配置，详情见StartAIConversation接口
   */
  TTSConfig?: string
}

/**
 * UpdatePublishCdnStream返回参数结构体
 */
export interface UpdatePublishCdnStreamResponse {
  /**
   * <p>转推任务唯一的String Id</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 文字水印参数。
 */
export interface McuWaterMarkText {
  /**
   * 文字水印内容。
   */
  Text: string
  /**
   * 水印在输出时的宽。单位为像素值。
   */
  WaterMarkWidth: number
  /**
   * 水印在输出时的高。单位为像素值。
   */
  WaterMarkHeight: number
  /**
   * 水印在输出时的X偏移。单位为像素值。
   */
  LocationX: number
  /**
   * 水印在输出时的Y偏移。单位为像素值。
   */
  LocationY: number
  /**
   * 字体大小
   */
  FontSize: number
  /**
   * 字体颜色，默认为白色。常用的颜色有： 红色：0xcc0033。 黄色：0xcc9900。 绿色：0xcccc33。 蓝色：0x99CCFF。 黑色：0x000000。 白色：0xFFFFFF。 灰色：0x999999。
   */
  FontColor?: string
  /**
   * 字体背景色，不配置默认为透明。常用的颜色有： 红色：0xcc0033。 黄色：0xcc9900。 绿色：0xcccc33。 蓝色：0x99CCFF。 黑色：0x000000。 白色：0xFFFFFF。 灰色：0x999999。
   */
  BackGroundColor?: string
  /**
   * 动态水印类型，默认为0。0:关闭；1:随机位置，每秒变动一次；2:边界扫描反弹，每帧变动一次。
   */
  DynamicPosType?: number
  /**
   * 水印在输出时的层级，不填默认为0。
   */
  ZOrder?: number
  /**
   * 水印字体，不填默认为Tencent。支持设置以下值： Tencent （默认） SourceHanSans
   */
  Font?: string
}

/**
 * DescribeVoiceConversation返回参数结构体
 */
export interface DescribeVoiceConversationResponse {
  /**
   * <p>任务启动时间</p><p>单位：毫秒</p>
   */
  StartTime?: number
  /**
   * <p>转录任务状态。</p><p>枚举值：</p><ul><li>Idle： 表示当前转录任务空闲中 </li><li>InProgress： 表示当前转录任务正在进行中</li><li>Exited： 表示当前转录任务正在退出的过程中</li></ul>
   */
  Status?: string
  /**
   * <p>转录任务的唯一Id。</p>
   */
  TaskId?: string
  /**
   * <p>历史对话信息。</p>
   */
  HistoryContents?: Array<VoiceConversationHistoryContent>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SeriesInfos类型
 */
export interface SeriesInfos {
  /**
   * 数据列
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<string>
  /**
   * 数据值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Values?: Array<RowValues>
}

/**
 * RemoveUserByStrRoomId请求参数结构体
 */
export interface RemoveUserByStrRoomIdRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 房间号。
   */
  RoomId: string
  /**
   * 要移出的用户列表，最多10个。
   */
  UserIds: Array<string>
}

/**
 * CreateImageModerationSync请求参数结构体
 */
export interface CreateImageModerationSyncRequest {
  /**
   * <p>sdkappid app账号</p>
   */
  Sdkappid?: number
  /**
   * <p>BizType为策略的具体的编号, GME业务 2_2_3_sdkappid</p>
   */
  BizType?: string
  /**
   * <p>数据标识，可以由英文字母、数字、下划线、-、@#组成，不超过64个字符</p>
   */
  DataId?: string
  /**
   * <p>图片格式： jpg/jpeg/png/bmp/webp/gif/tiff/heic</p>
   */
  FileFormat?: string
  /**
   * <p>文件名称，可以由英文字母、数字、下划线、-、@#组成，不超过64个字符 示例值：file_name</p>
   */
  FileName?: string
  /**
   * <p>数据Base64编码，图片内容； 支持范围：文件大小不能超过5M</p>
   */
  FileContent?: string
  /**
   * <p>图片资源访问链接，与FileContent参数必须二选一输入； 支持范围及格式：同FileContent；</p>
   */
  FileUrl?: string
}

/**
 * 时间戳水印数据结构
 */
export interface WaterMarkTimestamp {
  /**
   * 时间戳的位置，取值范围0-6，分别代表上左，上右，下左，下右，上居中，下居中，居中
   */
  Pos: number
  /**
   * 显示时间戳的时区，默认东八区
   */
  TimeZone?: number
  /**
   * 文字水印的字体，支持设置以下值：
1. Tencent （默认）
2. SourceHanSans
   */
  Font?: string
}

/**
 * UpdateRecognizeVocabV3返回参数结构体
 */
export interface UpdateRecognizeVocabV3Response {
  /**
   * <p>词表 id</p>
   */
  VocabId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 转录服务加入TRTC房间的参数。
 */
export interface TranscriptionParam {
  /**
   * <p>转录服务在TRTC房间使用的<a href="https://cloud.tencent.com/document/product/647/46351#userid">UserId</a>，注意这个userId不能与其他TRTC或者转录服务等已经使用的UserId重复，建议可以把房间ID作为userId的标识的一部分。</p>
   */
  UserId: string
  /**
   * <p>转录服务加入TRTC房间的用户签名，当前 UserId 对应的验证签名，相当于登录密码，具体计算方法请参考TRTC计算<a href="https://cloud.tencent.com/document/product/647/45910#UserSig">UserSig</a>的方案。</p>
   */
  UserSig: string
  /**
   * <p>转录用户白名单，开始服务时，为空或不填表示转录所有主播音频，填具体值表示转录指定主播音频。<br>使用黑白名单时，同一个用户同时在黑白名单时，以黑名单为主。</p>
   */
  SubscribeList?: Array<TranscriptionUserInfoParams>
  /**
   * <p>转录用户黑名单，为空或不填表示无黑名单，填具体值表示不转录指定主播音频。<br>同一个用户同时在黑白名单时，以黑名单为主。</p>
   */
  UnSubscribeList?: Array<TranscriptionUserInfoParams>
  /**
   * <p>所有参与转录的主播持续离开TRTC房间或切换成观众超过MaxIdleTime的时长，自动停止转录任务，单位：秒。默认值为 30 秒，该值需大于等于 5秒，且小于等于 86400秒(24小时)。</p>
   */
  MaxIdleTime?: number
  /**
   * <p>自定义数据模式： 0表示不开启自定义数据，1表示开启自定义数据。<br>不填默认为0，表示不开启自定义数据。</p>
   */
  SendCustomMode?: number
}

/**
 * UpdateRecognizeVocabV3请求参数结构体
 */
export interface UpdateRecognizeVocabV3Request {
  /**
   * <p>词表 id</p>
   */
  VocabId: string
  /**
   * <p>客户维度唯一标识</p>
   */
  SdkAppId: number
  /**
   * <p>词表名称</p>
   */
  Name?: string
  /**
   * <p>词表描述</p>
   */
  Description?: string
  /**
   * <p>热词数组</p>
   */
  WordWeights?: Array<HotWord>
  /**
   * <p>base64 编码的词表文本</p>
   */
  WordWeightStr?: string
}

/**
 * DescribeFinanceCloudRoomUsage返回参数结构体
 */
export interface DescribeFinanceCloudRoomUsageResponse {
  /**
   * <p>房间维度用量数据，csv 格式，单位秒。表头固定为 RoomId,Duration。</p>
   */
  Data?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 指定动态布局中悬浮布局和屏幕分享布局的大画面信息，只在悬浮布局和屏幕分享布局有效。
 */
export interface MaxVideoUser {
  /**
   * 用户媒体流参数。
   */
  UserMediaStream: UserMediaStream
}

/**
 * MCU混流布局参数
 */
export interface LayoutParams {
  /**
   * 混流布局模板ID，0为悬浮模板(默认);1为九宫格模板;2为屏幕分享模板;3为画中画模板;4为自定义模板。
   */
  Template?: number
  /**
   * 屏幕分享模板、悬浮模板、画中画模板中有效，代表大画面对应的用户ID。
   */
  MainVideoUserId?: string
  /**
   * 屏幕分享模板、悬浮模板、画中画模板中有效，代表大画面对应的流类型，0为摄像头，1为屏幕分享。左侧大画面为web用户时此值填0。
   */
  MainVideoStreamType?: number
  /**
   * 画中画模板中有效，代表小画面的布局参数。
   */
  SmallVideoLayoutParams?: SmallVideoLayoutParams
  /**
   * 屏幕分享模板有效。设置为1时代表大画面居右，小画面居左布局。默认为0。
   */
  MainVideoRightAlign?: number
  /**
   * 指定混视频的用户ID列表。设置此参数后，输出流混合此参数中包含用户的音视频，以及其他用户的纯音频。悬浮模板、九宫格、屏幕分享模板有效，最多可设置16个用户。
   */
  MixVideoUids?: Array<string>
  /**
   * 自定义模板中有效，指定用户视频在混合画面中的位置。
   */
  PresetLayoutConfig?: Array<PresetLayoutConfig>
  /**
   * 自定义模板中有效，设置为1时代表启用占位图功能，0时代表不启用占位图功能，默认为0。启用占位图功能时，在预设位置的用户没有上行视频时可显示对应的占位图。
   */
  PlaceHolderMode?: number
  /**
   * 悬浮模板、九宫格、屏幕分享模板生效，用于控制纯音频上行是否占用画面布局位置。设置为0是代表后台默认处理方式，悬浮小画面占布局位置，九宫格画面占布局位置、屏幕分享小画面不占布局位置；设置为1时代表纯音频上行占布局位置；设置为2时代表纯音频上行不占布局位置。默认为0。
   */
  PureAudioHoldPlaceMode?: number
  /**
   * 水印参数。
   */
  WaterMarkParams?: WaterMarkParams
  /**
   * 屏幕分享模板、悬浮模板、九宫格模板、画中画模版有效，画面在输出时的显示模式：0为裁剪，1为缩放，2为缩放并显示黑底，不填采用后台的默认渲染方式（屏幕分享大画面为缩放，其他为裁剪）。若此参数不生效，请提交工单寻求帮助。
   */
  RenderMode?: number
}

/**
 * TextToSpeechSSE请求参数结构体
 */
export interface TextToSpeechSSERequest {
  /**
   * <p>需要转语音的文字内容，最大支持20000字符</p>
   */
  Text: string
  /**
   * <p>文本转语音的声音配置</p>
   */
  Voice: Voice
  /**
   * <p>TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>文本转语音的输出音频的格式</p>
   */
  AudioFormat?: AudioFormat
  /**
   * <p>TTS的API密钥</p>
   * @deprecated
   */
  APIKey?: string
  /**
   * <p>TTS的模型，支持flow_02_turbo，flow_01_ex，默认为flow_02_turbo</p><p>枚举值：</p><ul><li>flow_02_turbo： 高性价比模型，兼顾效果和成本</li><li>flow_01_ex： 高天花板模型，能力全面，在音色克隆上表现更优</li></ul>
   */
  Model?: string
  /**
   * <p>需要合成的语言，默认为空，表示自动识别</p><p>flow_02_turbo支持以下语言：</p><ul><li>zh：中文</li><li>en：英文</li><li>ja：日语</li><li>ko：韩语</li><li>yue：粤语</li><li>ms：马来语</li><li>ar：阿拉伯语</li><li>id：印尼语</li><li>th：泰语</li><li>vi：越南语</li></ul><p>flow_01_ex支持以下语言：</p><ul><li>zh：中文（简体） (Chinese Simplified)</li><li>zh-tw：中文（繁体） (Chinese Traditional)</li><li>en：英语 (English)</li><li>ja：日语 (Japanese)</li><li>ko：韩语 (Korean)</li><li>ms：马来语 (Malay)</li><li>yue：粤语 (Cantonese)</li><li>ar：阿拉伯语 (Arabic)</li><li>ru：俄语 (Russian)</li><li>es：西班牙语 (Spanish)</li><li>fr：法语 (French)</li><li>pt：葡萄牙语 (Portuguese)</li><li>de：德语 (German)</li><li>tr：土耳其语 (Turkish)</li><li>nl：荷兰语 (Dutch)</li><li>uk：乌克兰语 (Ukrainian)</li><li>vi：越南语 (Vietnamese)</li><li>id：印尼语 (Indonesian)</li><li>it：意大利语 (Italian)</li><li>th：泰语 (Thai)</li><li>pl：波兰语 (Polish)</li><li>ro：罗马尼亚语 (Romanian)</li><li>el：希腊语 (Greek)</li><li>cs：捷克语 (Czech)</li><li>fi：芬兰语 (Finnish)</li><li>hi：印地语 (Hindi)</li><li>bg：保加利亚语 (Bulgarian)</li><li>da：丹麦语 (Danish)</li><li>he：希伯来语 (Hebrew)</li><li>fa：波斯语（法尔西语） (Persian)</li><li>sk：斯洛伐克语 (Slovak)</li><li>sv：瑞典语 (Swedish)</li><li>hr：克罗地亚语 (Croatian)</li><li>tl：菲律宾语（他加禄语） (Filipino)</li><li>hu：匈牙利语 (Hungarian)</li><li>no：挪威语 (Norwegian)</li><li>sl：斯洛文尼亚语 (Slovenian)</li><li>ca：加泰罗尼亚语 (Catalan)</li><li>nn：新挪威语 (Nynorsk)</li><li>ta：泰米尔语 (Tamil)</li><li>af：南非荷兰语 (Afrikaans)</li></ul>
   */
  Language?: string
  /**
   * <p>多音字/生僻字发音纠正词典条目。指定特定词语在本次请求中使用的发音。</p>
   */
  PronunciationDict?: Array<PronunciationDict>
  /**
   * <p>字幕级别</p><p>枚举值：</p><ul><li>0： 无字幕</li><li>1： 句子级别字幕</li><li>2： 词级别字幕，目前只有flow_01_ex支持</li></ul><p>默认值：0</p>
   */
  AlignmentMode?: number
  /**
   * <p>文本归一化模式，0表示快速的规则归一化，1表示LLM+规则的归一化，更准确，但会增加一定的延迟</p><p>默认值：0</p>
   */
  TextNormMode?: number
  /**
   * <p>json字符串，用于拓展用法</p>
   */
  ExtraParams?: string
}

/**
 * TextToSpeech请求参数结构体
 */
export interface TextToSpeechRequest {
  /**
   * <p>需要转语音的文字内容，最大支持2000字符</p>
   */
  Text: string
  /**
   * <p>文本转语音的声音配置</p>
   */
  Voice: Voice
  /**
   * <p>TRTC的SdkAppId</p>
   */
  SdkAppId: number
  /**
   * <p>文本转语音的输出音频的格式</p>
   */
  AudioFormat?: AudioFormat
  /**
   * <p>TTS的API密钥</p>
   * @deprecated
   */
  APIKey?: string
  /**
   * <p>TTS的模型，支持flow_02_turbo，flow_01_ex，默认为flow_02_turbo</p><p>枚举值：</p><ul><li>flow_02_turbo： 高性价比模型，兼顾效果和成本</li><li>flow_01_ex： 高天花板模型，能力全面，在音色克隆上表现更优</li></ul>
   */
  Model?: string
  /**
   * <p>需要合成的语言，默认为空，表示自动识别</p><p>flow_02_turbo支持以下语言：</p><ul><li>zh：中文</li><li>en：英文</li><li>ja：日语</li><li>ko：韩语</li><li>yue：粤语</li><li>ms：马来语</li><li>ar：阿拉伯语</li><li>id：印尼语</li><li>th：泰语</li><li>vi：越南语</li></ul><p>flow_01_ex支持以下语言：</p><ul><li>zh：中文（简体） (Chinese Simplified)</li><li>zh-tw：中文（繁体） (Chinese Traditional)</li><li>en：英语 (English)</li><li>ja：日语 (Japanese)</li><li>ko：韩语 (Korean)</li><li>ms：马来语 (Malay)</li><li>yue：粤语 (Cantonese)</li><li>ar：阿拉伯语 (Arabic)</li><li>ru：俄语 (Russian)</li><li>es：西班牙语 (Spanish)</li><li>fr：法语 (French)</li><li>pt：葡萄牙语 (Portuguese)</li><li>de：德语 (German)</li><li>tr：土耳其语 (Turkish)</li><li>nl：荷兰语 (Dutch)</li><li>uk：乌克兰语 (Ukrainian)</li><li>vi：越南语 (Vietnamese)</li><li>id：印尼语 (Indonesian)</li><li>it：意大利语 (Italian)</li><li>th：泰语 (Thai)</li><li>pl：波兰语 (Polish)</li><li>ro：罗马尼亚语 (Romanian)</li><li>el：希腊语 (Greek)</li><li>cs：捷克语 (Czech)</li><li>fi：芬兰语 (Finnish)</li><li>hi：印地语 (Hindi)</li><li>bg：保加利亚语 (Bulgarian)</li><li>da：丹麦语 (Danish)</li><li>he：希伯来语 (Hebrew)</li><li>fa：波斯语（法尔西语） (Persian)</li><li>sk：斯洛伐克语 (Slovak)</li><li>sv：瑞典语 (Swedish)</li><li>hr：克罗地亚语 (Croatian)</li><li>tl：菲律宾语（他加禄语） (Filipino)</li><li>hu：匈牙利语 (Hungarian)</li><li>no：挪威语 (Norwegian)</li><li>sl：斯洛文尼亚语 (Slovenian)</li><li>ca：加泰罗尼亚语 (Catalan)</li><li>nn：新挪威语 (Nynorsk)</li><li>ta：泰米尔语 (Tamil)</li><li>af：南非荷兰语 (Afrikaans)</li></ul>
   */
  Language?: string
  /**
   * <p>多音字/生僻字发音纠正词典条目。指定特定词语在本次请求中使用的发音。</p>
   */
  PronunciationDict?: Array<PronunciationDict>
  /**
   * <p>字幕级别</p><p>枚举值：</p><ul><li>0： 无字幕</li><li>1： 句子级别字幕</li><li>2： 词级别字幕，目前只有flow_01_ex支持词级别字幕</li></ul><p>默认值：0</p>
   */
  AlignmentMode?: number
  /**
   * <p>文本归一化模式，0表示快速的规则归一化，1表示LLM+规则的归一化，更准确，但会增加一定的延迟</p><p>默认值：0</p>
   */
  TextNormMode?: number
  /**
   * <p>json字符串，用于拓展用法</p>
   */
  ExtraParams?: string
}

/**
 * DescribeStreamIngest请求参数结构体
 */
export interface DescribeStreamIngestRequest {
  /**
   * TRTC的SDKAppId，和任务的房间所对应的SDKAppId相同
   */
  SdkAppId: number
  /**
   * 任务的唯一Id，在启动任务成功后会返回。
   */
  TaskId: string
}

/**
 * AI对话任务的STT配置参数
 */
export interface VoiceConversationSTTConfig {
  /**
   * <p>ASR 提供方：trtc（腾讯自研）或第三方厂商名称（如 azure）。</p>
   */
  Provider: string
  /**
   * <p>ASR厂商专属参数，填写JSON 序列化后的字符串。</p>
   */
  Params: string
}

/**
 * DescribeFinanceCloudRoomUsage请求参数结构体
 */
export interface DescribeFinanceCloudRoomUsageRequest {
  /**
   * <p>与房间对应的 TRTC SdkAppId，必须是金融云应用。</p>
   */
  SdkAppId: number
  /**
   * <p>查询开始时间，格式为 YYYY-MM-DD HH:MM，精确到分钟级。</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间，格式为 YYYY-MM-DD HH:MM，单次查询不超过 24 小时。</p>
   */
  EndTime: string
}

/**
 * 图片坐标
 */
export interface ImageLocation {
  /**
   * <p>该参数用于返回检测框左上角位置的横坐标（x）所在的像素位置，结合剩余参数可唯一确定检测框的大小和位置。 示例值：51</p>
   */
  X?: number
  /**
   * <p>该参数用于返回检测框左上角位置的纵坐标（y）所在的像素位置，结合剩余参数可唯一确定检测框的大小和位置。 示例值：448</p>
   */
  Y?: number
}

/**
 * UpdateVoicePrint返回参数结构体
 */
export interface UpdateVoicePrintResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopWebRecord请求参数结构体
 */
export interface StopWebRecordRequest {
  /**
   * <p>需要停止的任务Id</p>
   */
  TaskId: string
}

/**
 * SdkAppId级别录制时长数据。
 */
export interface SdkAppIdRecordUsage {
  /**
   * SdkAppId的值。
   */
  SdkAppId?: string
  /**
   * 统计的时间点数据。
   */
  Usages?: Array<RecordUsage>
}

/**
 * DownloadRecognizeVocabV3返回参数结构体
 */
export interface DownloadRecognizeVocabV3Response {
  /**
   * <p>词表 id</p>
   */
  VocabId?: string
  /**
   * <p>文本形式热词</p>
   */
  WordWeightStr?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTRTCDedicatedCloudAccUsage返回参数结构体
 */
export interface DescribeTRTCDedicatedCloudAccUsageResponse {
  /**
   * 用量指标名列表
   */
  UsageKey?: Array<string>
  /**
   * 用量明细列表
   */
  UsageList?: Array<UsageList>
  /**
   * 汇总用量列表
   */
  TotalUsage?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 转推参数。
 */
export interface McuPublishCdnParam {
  /**
   * <p>CDN转推URL，只支持RTMP链接。注：若更新转推时，URL有任何变化，都会断流重推。建议接入<a href="https://cloud.tencent.com/document/product/647/88552">推流回调</a>，及时感知推流状态。推流失败时，可以更换推流URL后重推。</p>
   */
  PublishCdnUrl: string
  /**
   * <p>是否是腾讯云CDN，0为转推非腾讯云CDN，1为转推腾讯CDN，不携带该参数默认为1。注意：1，为避免误产生转推费用，该参数建议明确填写，转推非腾讯云CDN时会产生转推费用，详情参见接口文档说明；2，国内站默认只支持转推腾讯云CDN，如您有转推第三方CDN需求，请联系腾讯云技术支持。</p>
   */
  IsTencentCdn?: number
}

/**
 * DescribeTRTCAIRecognitionUsage请求参数结构体
 */
export interface DescribeTRTCAIRecognitionUsageRequest {
  /**
   * 查询开始时间，格式为YYYY-MM-DD HH:mm:ss。
   */
  StartTime: string
  /**
   * 查询结束时间，格式为YYYY-MM-DD HH:mm:ss。单次查询统计区间最多不能超过31天。
   */
  EndTime: string
  /**
   * 用量类型列表。
- conversation AI 实时对话
- asr 语音转文本
- translation 实时翻译
- tts 实时语音合成
   */
  AuType: Array<string>
  /**
   * 应用ID，可不传。传应用ID时返回的是该应用的用量，不传时返回多个应用的合计值。
   */
  SdkAppId?: string
}

/**
 * 录制音频转码参数。
 */
export interface AudioParams {
  /**
   * <p>音频采样率枚举值:(注意1 代表48000HZ, 2 代表44100HZ, 3 代表16000HZ)<br>1：48000Hz（默认）;<br>2：44100Hz<br>3：16000Hz。</p>
   */
  SampleRate: number
  /**
   * <p>声道数枚举值:<br>1：单声道;<br>2：双声道（默认）。</p>
   */
  Channel: number
  /**
   * <p>音频码率: 取值范围[32000, 128000] ，单位bps，默认64000bps。</p>
   */
  BitRate: number
}

/**
 * StopAITranscription返回参数结构体
 */
export interface StopAITranscriptionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRecognizeVocabV3返回参数结构体
 */
export interface CreateRecognizeVocabV3Response {
  /**
   * <p>词表 id</p>
   */
  VocabId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Mcu转推录制，点播相关参数。
 */
export interface McuCloudVod {
  /**
   * 腾讯云点播相关参数。
   */
  McuTencentVod?: McuTencentVod
}

/**
 * StopMCUMixTranscode请求参数结构体
 */
export interface StopMCUMixTranscodeRequest {
  /**
   * TRTC的SDKAppId。
   */
  SdkAppId: number
  /**
   * 房间号。
   */
  RoomId: number
}

/**
 * DescribeCloudModeration请求参数结构体
 */
export interface DescribeCloudModerationRequest {
  /**
   * <p>TRTC的SDKAppId，和录制的房间所对应的SDKAppId相同。</p>
   */
  SdkAppId: number
  /**
   * <p>AI 内容理解任务的唯一Id，在启动切片任务成功后会返回。</p>
   */
  TaskId: string
}

/**
 * 第三方CDN转推参数
 */
export interface PublishCdnParams {
  /**
   * 腾讯云直播BizId。
   */
  BizId: number
  /**
   * 第三方CDN转推的目的地址，同时只支持转推一个第三方CDN地址。
   */
  PublishCdnUrls: Array<string>
}

/**
 * DescribeAITranscription返回参数结构体
 */
export interface DescribeAITranscriptionResponse {
  /**
   * 任务开始时间。
   */
  StartTime?: string
  /**
   * 转录任务状态。
有4个值：
1、Idle表示任务未开始
2、Preparing表示任务准备中
3、InProgress表示任务正在运行
4、Stopped表示任务已停止，正在清理资源中
   */
  Status?: string
  /**
   * 唯一标识一次任务。
   */
  TaskId?: string
  /**
   * 开启转录任务时填写的SessionId，如果没写则不返回。
   */
  SessionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 试听声音信息
 */
export interface PreviewVoiceItem {
  /**
   * <p>音色id</p>
   */
  VoiceId?: string
  /**
   * <p>试听音频url</p>
   */
  PreviewAudio?: string
}

/**
 * 服务端控制AI对话机器人播报指定文本
 */
export interface ServerPushText {
  /**
   * 服务端推送播报文本
   */
  Text?: string
  /**
   * 是否允许该文本打断机器人说话
   */
  Interrupt?: boolean
  /**
   * 播报完文本后，是否自动关闭对话任务
   */
  StopAfterPlay?: boolean
  /**
   * 服务端推送播报音频
    格式说明：音频必须为单声道，采样率必须跟对应TTS的采样率保持一致，编码为Base64字符串。
    输入规则：当提供Audio字段时，将不接受Text字段的输入。系统将直接播放Audio字段中的音频内容。
   */
  Audio?: string
  /**
   * 默认为0，仅在Interrupt为false时有效
- 0表示当前有交互发生时，会丢弃Interrupt为false的消息
- 1表示当前有交互发生时，不会丢弃Interrupt为false的消息，而是缓存下来，等待当前交互结束后，再去处理

注意：DropMode为1时，允许缓存多个消息，如果后续出现了打断，缓存的消息会被清空
   */
  DropMode?: number
  /**
   * ServerPushText消息的优先级，0表示可被打断，1表示不会被打断。**目前仅支持传入0，如果需要传入1，请提工单联系我们添加权限。**
注意：在接收到Priority=1的消息后，后续其他任何消息都会被忽略（包括Priority=1的消息），直到Priority=1的消息处理结束。该字段可与Interrupt、DropMode字段配合使用。
例子：
- Priority=1、Interrupt=true，会打断现有交互，立刻播报，播报过程中不会被打断
- Priority=1、Interrupt=false、DropMode=1，会等待当前交互结束，再进行播报，播报过程中不会被打断

   */
  Priority?: number
  /**
   * 是否将文本加入到llm历史上下文中
   */
  AddHistory?: boolean
  /**
   * 如果填写，会和字幕绑定发送到端上，注意确保内容为json字符串
   */
  MetaInfo?: string
}

/**
 * 水印参数。
 */
export interface McuWaterMarkParams {
  /**
   * 水印类型，0为图片（默认），1为文字。
   */
  WaterMarkType?: number
  /**
   * 图片水印参数。WaterMarkType为0指定。图片分辨率限制不超过2K，图片大小限制不超过5MB。
   */
  WaterMarkImage?: McuWaterMarkImage
  /**
   * 文字水印参数。WaterMarkType为1指定。
   */
  WaterMarkText?: McuWaterMarkText
}

/**
 * 用户的异常体验及可能的原因
 */
export interface AbnormalExperience {
  /**
   * 用户ID
   */
  UserId?: string
  /**
   * 异常体验ID
   */
  ExperienceId?: number
  /**
   * 字符串房间号
   */
  RoomId?: string
  /**
   * 异常事件数组
   */
  AbnormalEventList?: Array<AbnormalEvent>
  /**
   * 异常事件的上报时间
   */
  EventTime?: number
}

/**
 * DescribeCloudSliceTask返回参数结构体
 */
export interface DescribeCloudSliceTaskResponse {
  /**
   * 切片任务的唯一Id，在启动切片任务成功后会返回。
   */
  TaskId?: string
  /**
   * 云端切片任务的状态信息。Idle:表示当前任务空闲中,InProgress:表示当前任务正在进行中,Exited:表示当前任务正在退出的过程中。
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 房间信息列表
 */
export interface RoomState {
  /**
   * 通话ID（唯一标识一次通话）
   */
  CommId?: string
  /**
   * 房间号
   */
  RoomString?: string
  /**
   * 房间创建时间
   */
  CreateTime?: number
  /**
   * 房间销毁时间
   */
  DestroyTime?: number
  /**
   * 房间是否已经结束
   */
  IsFinished?: boolean
  /**
   * 房间创建者Id
   */
  UserId?: string
}

/**
 * CreatePicture返回参数结构体
 */
export interface CreatePictureResponse {
  /**
   * 图片id
   */
  PictureId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartAITranscription返回参数结构体
 */
export interface StartAITranscriptionResponse {
  /**
   * 用于唯一标识转录任务。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RemoveUser返回参数结构体
 */
export interface RemoveUserResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕对齐
 */
export interface AlignmentItem {
  /**
   * <p>字幕文本</p>
   */
  Text?: string
  /**
   * <p>字幕对应的时间起点</p>
   */
  TimeBeginMs?: number
  /**
   * <p>字幕对应的时间尾点</p>
   */
  TimeEndMs?: number
  /**
   * <p>字幕对应的文本索引起点</p>
   */
  TextBegin?: number
  /**
   * <p>字幕对应的文本索引尾点</p>
   */
  TextEnd?: number
  /**
   * <p>词级别时间戳</p>
   */
  Words?: Array<WordItem>
}
