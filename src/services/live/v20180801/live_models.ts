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
 * DescribeCasterDisplayInfo返回参数结构体
 */
export interface DescribeCasterDisplayInfoResponse {
  /**
   * 导播台状态
0：停止状态，无预监，无主监 
1：无预监，有主监 
2：有预监，无主监 
3：有预监，有主监
   */
  Status?: number
  /**
   * 预监使用的展示参数。
   */
  PvwDisplayInfo?: CasterDisplayInfo
  /**
   * 主监使用的展示参数。
   */
  PgmDisplayInfo?: CasterDisplayInfo
  /**
   * 启动直播的时间，值为unix时间戳。
   */
  StartLiveTime?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveXP2PDetailInfoList返回参数结构体
 */
export interface DescribeLiveXP2PDetailInfoListResponse {
  /**
   * P2P流统计信息。
   */
  DataInfoList?: Array<XP2PDetailInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubtitleTemplate返回参数结构体
 */
export interface DescribeSubtitleTemplateResponse {
  /**
   * <p>字幕模板。</p>
   */
  SubtitleTemplate?: SubtitleTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCustomDictTemplate返回参数结构体
 */
export interface DeleteCustomDictTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSubtitleTemplates请求参数结构体
 */
export type DescribeSubtitleTemplatesRequest = null

/**
 * 数字人形象信息。
 */
export interface AvatarImageInfo {
  /**
   * 数字人原始缩放系数。数字人展示大小=原始大小*缩放系数。
   */
  OriginZoom?: number
  /**
   * 数字人KEY。
   */
  AvatarKey?: string
  /**
   * 分辨率。
   */
  Resolution?: string
}

/**
 * DescribeOriginStreamInfo返回参数结构体
 */
export interface DescribeOriginStreamInfoResponse {
  /**
   * <p>配置状态信息：0 配置中，1 成功，2 关闭中，3 关闭成功。</p>
   */
  Status?: number
  /**
   * <p>播放类型。</p>
   */
  CdnStreamPlayType?: Array<string>
  /**
   * <p>原站配置类型：1 直播原站。<br>2 streamPackage。</p>
   */
  OriginStreamType?: number
  /**
   * <p>原站播放类型。</p>
   */
  OriginStreamPlayType?: string
  /**
   * <p>原站地址类型：1 ip，2 域名。</p>
   */
  OriginAddressType?: number
  /**
   * <p>原站地址信息，每项用分号分割域名（ip）、端口信息。<br>端口为空也要带上分号，表示取默认端口。</p>
   */
  OriginAddress?: Array<string>
  /**
   * <p>超时时间，单位 ms。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginTimeout?: number
  /**
   * <p>重试次数，单位 次。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginRetryTimes?: number
  /**
   * <p>时间戳修正，可取值：on、off。<br>当原站播放协议为 rtmp、flv 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeJitter?: string
  /**
   * <p>分片数，单位 个。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsPlayFragmentCount?: number
  /**
   * <p>分片时长，单位 ms。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsPlayFragmentDuration?: number
  /**
   * <p>是否透传 http 头信息，可取值：on、off。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PassThroughHttpHeader?: string
  /**
   * <p>是否透传响应，可取值：on、off。当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PassThroughResponse?: string
  /**
   * <p>是否透传参数，可取值：on、off。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PassThroughParam?: string
  /**
   * <p>原站 host。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OriginHost?: string
  /**
   * <p>索引缓存，单位 ms。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexerCache?: number
  /**
   * <p>分片缓存，单位 ms。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragmentCache?: number
  /**
   * <p>域名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DomainName?: string
  /**
   * <p>https 回源，可取值：on、off。<br>当原站播放协议为flv、hls时，传递此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsingHttps?: string
  /**
   * <p>是否遵循原站，可取值：on、off。<br>当原站播放协议为hls时，此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CacheFollowOrigin?: string
  /**
   * <p>状态码缓存，数组元素格式：<br>cacheKey:interval<br>cacheKey 可取值：cache_400_sec、cache_403_sec、cache_404_sec、cache_405_sec、cache_500_sec、cache_503_sec、cache_504_sec。<br>interval 单位 ms。<br>当原站播放协议为hls时，此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CacheStatusCode?: Array<string>
  /**
   * <p>url改写， 格式为： url1&lt;|&gt;url2; 其中，&lt;|&gt; 为分隔符。<br>url1、url2 长度限制100，不可包含特殊字符。<br>当原站播放协议为hls时，此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UrlReplaceRules?: Array<string>
  /**
   * <p>是否 options 支持，可取值：on、off。<br>当原站播放协议为hls时，此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OptionsRequest?: string
  /**
   * <p>是否 follow 301/302，可取值：on、off。<br>当原站播放协议为hls时，此字段才会生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FollowRedirect?: string
  /**
   * <p>源站类型 OriginStreamType 为 2 时，该字段有效。 代表源站地址 OriginAddress 对应的地区 region。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StreamPackageRegion?: Array<string>
  /**
   * <p>客户名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomerName?: string
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置索引缓存保留指定参数列表，最多支持 30 组，每个参数小于等于 20 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexerKeepParam?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置分片缓存保留指定参数列表，最多支持 30 组，每个参数小于等于 20 字符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragmentKeepParam?: Array<string>
  /**
   * <p>当 OriginStreamType = 2 时有效，表示 mediapackage 具体类型：<br>media_package =&gt; 仅配置普通频道。<br>media_package_pure_ad =&gt; 仅配置广告。<br>media_package_mix_ad =&gt; 同时配置普通频道和广告。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MediaPackageType?: string
  /**
   * <p>当 OriginStreamType = 2 且 MediaPackageType = media_package 时有效，表示 mediapackage 频道类型，可组合如下值：normal（频道）、ssai（广告）、linear_assembly（线性组装）。</p>
   */
  MediaPackageChannelTypes?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置索引自定义 header，每一组参数、取值用空格分开。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexerHeader?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置分片自定义 header，每一组参数、取值用空格分开。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragmentHeader?: Array<string>
  /**
   * <p>自定义规则列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomizationRules?: Array<OriginStreamCustomizationRule>
  /**
   * <p>缓存格式规则。<br>0：默认格式。<br>1：云直播源站格式。<br>当 OriginStreamPlayType 为 customization 时候生效。</p>
   */
  CacheFormatRule?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveWatermarkRules返回参数结构体
 */
export interface DescribeLiveWatermarkRulesResponse {
  /**
   * 水印规则列表。
   */
  Rules: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播审核标签分组数据
 */
export interface AuditGroupClassInfo {
  /**
   * <p>标签组分类中文名。</p>
   */
  GroupClassName?: string
  /**
   * <p>标签组分类英文名。</p>
   */
  GroupClassEname?: string
  /**
   * <p>标签组列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LabelGroupList?: Array<AuditLabelGroupInfo>
}

/**
 * 导播台水印信息。
 */
export interface CasterMarkPicInfo {
  /**
   * 水印图片Index。
   */
  MarkPicIndex: number
  /**
   * 注：该字段已废弃。
   */
  MarkPicId?: number
  /**
   * 水印图片在输出时的宽度。
当该值为大于1的整数值时，单位为像素，允许范围[1,1920]。 
当该值为小于1大于0的小数时，单位为百分比，表示水印在最终画面上所占的比例值。
   */
  MarkPicWidth?: number
  /**
   * 水印图片在输出时的高度。
当该值为大于1的整数值时，单位为像素，允许范围[1,1080]。 
当该值为小于1大于0的小数时，单位为百分比，表示水印在输出上所占的比例值。
   */
  MarkPicHeight?: number
  /**
   * 水印图片在输出时的X轴坐标。
当该值为大于1的整数值时，单位为像素，允许范围[1,1920]。 
当该值为小于1大于0的小数时，单位为百分比，表示水印在最终画面上x坐标所占的比例值。
   */
  MarkPicLocationX?: number
  /**
   * 水印图片在输出时的Y坐标。
当该值为大于1的整数值时，单位为像素，允许范围[1,1080]。 
当该值为小于1大于0的小数时，单位为百分比，表示水印在最终画面Y坐标上所占的比例值。
   */
  MarkPicLocationY?: number
  /**
   * 水印地址。
最大长度256字符，且url需以jpg、jpeg、png、bmp、gif后缀结尾。
   */
  MarkPicUrl?: string
  /**
   * 水印描述。
最大允许长度为256。
   */
  Description?: string
  /**
   * 是否启用了等比例缩放。
注：该字段仅做状态保存，无实际效果。
   */
  IsEqualProportion?: boolean
}

/**
 * CreateLiveAvatarCloneFigure请求参数结构体
 */
export interface CreateLiveAvatarCloneFigureRequest {
  /**
   * <p>形象克隆场景类型</p><p>枚举值：</p><ul><li>PHOTO： 图生数字人</li><li>GREEN_SCREEN： 绿幕数字人</li><li>REAL_SHOT： 实景数字人</li></ul>
   */
  SceneType: string
  /**
   * <p>克隆的形象的名字</p>
   */
  FigureName: string
  /**
   * <p>克隆的形象的url</p>
   */
  MaterialUrl: string
  /**
   * <p>克隆的形象的性别</p><p>枚举值：</p><ul><li>MALE： 男</li><li>FEMALE： 女</li><li>UNKNOWN： 不知道</li></ul>
   */
  Gender?: string
  /**
   * <p>授权pdf</p>
   */
  IdentityWrittenUrl?: string
  /**
   * <p>授权视频</p>
   */
  IdentityVideoUrl?: string
  /**
   * <p>图生视频时，动作训练幅度大小</p><p>枚举值：</p><ul><li>0： 只有头部轻微动</li><li>1： 头部跟身体均动</li></ul>
   */
  PhotoVersion?: number
}

/**
 * DescribeLiveRecordTemplates返回参数结构体
 */
export interface DescribeLiveRecordTemplatesResponse {
  /**
   * 录制模板信息列表。
   */
  Templates?: Array<RecordTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveRecordTemplate请求参数结构体
 */
export interface DeleteLiveRecordTemplateRequest {
  /**
   * DescribeRecordTemplates接口获取到的模板 ID。
   */
  TemplateId: number
}

/**
 * SendAvatarRealtimeCommand请求参数结构体
 */
export interface SendAvatarRealtimeCommandRequest {
  /**
   * <p>通道ID，通常是实时会话直播流ID</p>
   */
  ChannelId: string
  /**
   * <p>切换形象时的形象图</p>
   */
  ImageUrl: string
  /**
   * <p>实时会话切换形象命令</p><p>枚举值：</p><ul><li>switch_avatar： 切换形象</li><li>baseline_reset： 复位</li></ul>
   */
  Command?: string
  /**
   * <p>是否形象准备好就切</p><p>枚举值：</p><ul><li>false： 转场视频播完再切</li><li>true： 形象准备就绪就切</li></ul><p>默认值：false</p>
   */
  SwitchOnReady?: string
  /**
   * <p>转场视频</p><p>最大支持十个转场视频</p>
   */
  SwitchVideos?: Array<string>
}

/**
 * DescribeLiveCloudEffectConfig请求参数结构体
 */
export type DescribeLiveCloudEffectConfigRequest = null

/**
 * ModifyLiveTimeShiftTemplate返回参数结构体
 */
export interface ModifyLiveTimeShiftTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 向图库提交的图片数据类型。
 */
export interface AuditImage {
  /**
   * <p>提交的图片顺序索引。</p>
   */
  Index: string
  /**
   * <p>图片地址。</p>
   */
  Url: string
  /**
   * <p>图片 md5 值。</p>
   */
  Md5: string
  /**
   * <p>图片名称。</p>
   */
  Name: string
  /**
   * <p>违规类型。<br>可取值：Normal: 正常 ，Polity: 政治，Porn: 色情，Sexy：性感，Ad: 广告，Illegal: 违法，Abuse: 谩骂，Terror: 暴恐，Spam: 灌水，Moan:呻吟。</p>
   */
  Label: string
}

/**
 * DescribeLiveTranscodeTemplates请求参数结构体
 */
export interface DescribeLiveTranscodeTemplatesRequest {
  /**
   * 转码模板类型，默认0。
0：普通转码模板。
1：自适应码率转码模板。
   */
  TemplateType?: number
}

/**
 * CreateManagedRealtimeSession请求参数结构体
 */
export interface CreateManagedRealtimeSessionRequest {
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>各种编辑场景的参考图</p>
   */
  ImageUrl: string
  /**
   * <p>数字人的人设</p><p>只指导数字人表现，最多 5 万字</p>
   */
  Persona?: string
  /**
   * <p>待机动作：不传则沿用平台默认</p><p>枚举值：</p><ul><li>true： 开启</li><li>false： 关闭</li></ul><p>默认值：true</p>
   */
  IdleMotionEnabled?: string
  /**
   * <p>输出的分辨率</p><p>枚举值：</p><ul><li>720p： 默认</li><li>1080p： 1080p</li></ul>
   */
  Resolution?: string
  /**
   * <p>实时会话视频转推的目的地址</p><p>可以为空，最多支持五个</p>
   */
  RtmpUrls?: Array<string>
}

/**
 * DescribeLiveSnapshotTemplate请求参数结构体
 */
export interface DescribeLiveSnapshotTemplateRequest {
  /**
   * 模板 ID。
调用 [CreateLiveSnapshotTemplate](/document/product/267/32624) 时返回的模板 ID。
   */
  TemplateId: number
}

/**
 * DescribeLiveAvatarCloneFigureList返回参数结构体
 */
export interface DescribeLiveAvatarCloneFigureListResponse {
  /**
   * <p>克隆形象列表</p>
   */
  CloneFigureList?: Array<LiveAvatarCloneFigureInfo>
  /**
   * <p>克隆形象总个数</p><p>单位：个</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlayErrorCodeDetailInfoList请求参数结构体
 */
export interface DescribePlayErrorCodeDetailInfoListRequest {
  /**
   * 起始时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
注：EndTime 和 StartTime 只支持最近1天的数据查询。
   */
  EndTime: string
  /**
   * 查询粒度：
1-1分钟粒度。
   */
  Granularity: number
  /**
   * 是，可选值包括”4xx”,”5xx”，支持”4xx,5xx”等这种混合模式。
   */
  StatType: string
  /**
   * 播放域名列表。
   */
  PlayDomains?: Array<string>
  /**
   * 地域，可选值：Mainland，Oversea，China，Foreign，Global（默认值）；如果为空，查询总的数据；如果为“Mainland”，查询中国大陆的数据；如果为“Oversea”，则查询中国大陆以外的数据；如果为China，查询中国的数据（包括港澳台）；如果为Foreign，查询国外的数据（不包括港澳台）。
   */
  MainlandOrOversea?: string
}

/**
 * 推流时间。
 */
export interface PublishTime {
  /**
   * 推流时间。
UTC 格式，例如：2018-06-29T19:00:00Z。
   */
  PublishTime?: string
}

/**
 * 通用混流输出参数。
 */
export interface CommonMixOutputParams {
  /**
   * 输出流名称。
   */
  OutputStreamName: string
  /**
   * 输出流类型，取值范围[0,1]。
不填默认为0。
当输出流为输入流 list 中的一条时，填写0。
当期望生成的混流结果成为一条新流时，该值填为1。
该值为1时，output_stream_id 不能出现在 input_stram_list 中，且直播后台中，不能存在相同 ID 的流。
   */
  OutputStreamType?: number
  /**
   * 输出流比特率。取值范围[1，10000]。
不填的情况下，系统会自动判断。
   */
  OutputStreamBitRate?: number
  /**
   * 输出流GOP大小。取值范围[1,10]。
不填的情况下，系统会自动判断。
   */
  OutputStreamGop?: number
  /**
   * 输出流帧率大小。取值范围[1,60]。
不填的情况下，系统会自动判断。
   */
  OutputStreamFrameRate?: number
  /**
   * 输出流音频比特率。取值范围[1,500]
不填的情况下，系统会自动判断。
   */
  OutputAudioBitRate?: number
  /**
   * 输出流音频采样率。取值范围[96000, 88200, 64000, 48000, 44100, 32000,24000, 22050, 16000, 12000, 11025, 8000]。
不填的情况下，系统会自动判断。
   */
  OutputAudioSampleRate?: number
  /**
   * 输出流音频声道数。取值范围[1,2]。
不填的情况下，系统会自动判断。
   */
  OutputAudioChannels?: number
  /**
   * 输出流中的sei信息。如果无特殊需要，不填。
   */
  MixSei?: string
}

/**
 * DescribeAuditKeywords返回参数结构体
 */
export interface DescribeAuditKeywordsResponse {
  /**
   * 关键词总条数。
   */
  Total?: number
  /**
   * 关键词详情列表。
   */
  Infos?: Array<AuditKeywordInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopLiveSubtitle请求参数结构体
 */
export interface StopLiveSubtitleRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  PushDomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 操作人备注信息。
   */
  Operator?: string
}

/**
 * DeleteAuditKeywordLib请求参数结构体
 */
export interface DeleteAuditKeywordLibRequest {
  /**
   * <p>词库 Id。</p>
   */
  LibId: string
}

/**
 * CreateLiveAvatarCloneFigure返回参数结构体
 */
export interface CreateLiveAvatarCloneFigureResponse {
  /**
   * <p>该图克隆形象生成的任务id</p>
   */
  TaskId?: string
  /**
   * <p>该克隆形象返回的状态</p><p>枚举值：</p><ul><li>SUBMITTING： 已受理</li><li>CHECKING： 检查中</li><li>QUEUE： 排队中</li><li>MAKING： 训练中</li><li>CONFIRMING： 效果确认</li><li>SUCCESS： 成功</li><li>FAIL： 失败</li></ul>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGroupProIspPlayInfoList返回参数结构体
 */
export interface DescribeGroupProIspPlayInfoListResponse {
  /**
   * 数据内容。
   */
  DataInfoList?: Array<GroupProIspDataInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeliverBandwidthList返回参数结构体
 */
export interface DescribeDeliverBandwidthListResponse {
  /**
   * 转推计费带宽数据
   */
  DataInfoList?: Array<BandwidthInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageIngestStatistics请求参数结构体
 */
export interface DescribeStreamPackageIngestStatisticsRequest {
  /**
   * <p>查询起始时间，RFC3339 格式，如2026-08-24T00:00:00+08:00</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，RFC3339 格式，如 2026-08-24T00:00:00+08:00；必须晚于 StartTime</p>
   */
  EndTime?: string
  /**
   * <p>频道ID列表，不传则查全部频道</p>
   */
  ChannelIds?: Array<string>
  /**
   * <p>频道类型过滤，枚举值：LiveChannel、SSAI、FASTChannel</p>
   */
  Types?: Array<string>
  /**
   * <p>维度，false(默认): summary 汇总模式；true: detail 明细模式（按时间拆分），当为false时粒度不生效</p>
   */
  Dimension?: boolean
  /**
   * <p>时间粒度（分钟），支持5（默认）/ 60 / 1440</p>
   */
  Granularity?: number
}

/**
 * DescribeLiveTranscodeDetailInfo请求参数结构体
 */
export interface DescribeLiveTranscodeDetailInfoRequest {
  /**
   * <p>推流域名。</p>
   */
  PushDomain?: string
  /**
   * <p>流名称。</p>
   */
  StreamName?: string
  /**
   * <p>查询时间，北京时间，<br>格式：yyyymmdd。<br>注意：支持查询近1个月内某天的详细数据，截止到昨天。</p>
   */
  DayTime?: string
  /**
   * <p>页数，默认1，<br>不超过100页。</p>
   */
  PageNum?: number
  /**
   * <p>每页个数，默认20，<br>范围：[10,1000]。</p>
   */
  PageSize?: number
  /**
   * <p>起始天时间，北京时间，<br>格式：yyyymmdd。<br>注意：支持查询近1个月内的详细数据。</p>
   */
  StartDayTime?: string
  /**
   * <p>结束天时间，北京时间，<br>格式：yyyymmdd。<br>注意：支持查询近1个月内的详细数据，截止到昨天，注意DayTime 与（StartDayTime，EndDayTime）必须要传一个，如果都传，会以DayTime为准 。</p>
   */
  EndDayTime?: string
}

/**
 * StartLiveSubtitle请求参数结构体
 */
export interface StartLiveSubtitleRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  PushDomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 操作人备注信息。
   */
  Operator?: string
}

/**
 * DescribeLiveSnapshotTemplates请求参数结构体
 */
export type DescribeLiveSnapshotTemplatesRequest = null

/**
 * CreateLiveWatermarkRule返回参数结构体
 */
export interface CreateLiveWatermarkRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播审核标签组信息。
 */
export interface AuditLabelGroupInfo {
  /**
   * <p>标签组中文名。</p>
   */
  GroupName?: string
  /**
   * <p>标签组英文名。</p>
   */
  GroupEname?: string
  /**
   * <p>标签组描述。</p>
   */
  GroupMsg?: string
}

/**
 * CreateCasterPvw返回参数结构体
 */
export interface CreateCasterPvwResponse {
  /**
   * 预监任务的画面rtmp协议预览地址。
注：该预览地址仅供画面预览，不可分发。
   */
  PvwPlayUrl?: string
  /**
   * 预监任务的webrtc协议预览画面。
注：
1. 该预览地址仅供预览，不可分发。
2. webrtc播放地址，需配合腾讯云快直播播放sdk使用

   */
  PvwWebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDeliverBandwidthList请求参数结构体
 */
export interface DescribeDeliverBandwidthListRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近三个月的数据查询，时间跨度最大是1个月。
   */
  EndTime: string
}

/**
 * 各状态码的总次数，支持大多数的 HTTP 协议返回码。
 */
export interface PlayCodeTotalInfo {
  /**
   * HTTP code，可选值包括:
400，403，404，500，502，503，504。
   */
  Code?: string
  /**
   * 总次数。
   */
  Num?: number
}

/**
 * AddLiveWatermark请求参数结构体
 */
export interface AddLiveWatermarkRequest {
  /**
   * <p>水印图片 URL。<br>URL中禁止包含的字符：<br> ;(){}$&gt;`#&quot;'|</p>
   */
  PictureUrl: string
  /**
   * <p>水印名称。<br>最长30字节。</p>
   */
  WatermarkName: string
  /**
   * <p>显示位置，X轴偏移，单位是百分比，默认 0。</p>
   */
  XPosition?: number
  /**
   * <p>显示位置，Y轴偏移，单位是百分比，默认 0。</p>
   */
  YPosition?: number
  /**
   * <p>水印宽度，占直播原始画面宽度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始宽度。</p>
   */
  Width?: number
  /**
   * <p>水印高度，占直播原始画面高度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始高度。</p>
   */
  Height?: number
  /**
   * <p>背景水印宽度。默认宽度1920。</p><p>取值范围：[360, 4096]</p><p>单位：px</p>
   */
  BackgroundWidth?: number
  /**
   * <p>背景水印高度。默认高度1080。</p><p>取值范围：[360, 4096]</p><p>单位：px</p>
   */
  BackgroundHeight?: number
}

/**
 * CreateLiveSmartEraseRule请求参数结构体
 */
export interface CreateLiveSmartEraseRuleRequest {
  /**
   * <p>模板 ID。</p>
   */
  TemplateId: number
  /**
   * <p>推流域名。</p>
   */
  DomainName?: string
  /**
   * <p>推流路径，与推流和播放地址中的AppName保持一致，默认为 live。</p>
   */
  AppName?: string
  /**
   * <p>流名称。<br>注：如果本参数设置为非空字符串，规则将只对此推流起作用。</p>
   */
  StreamName?: string
}

/**
 * 通用混流布局参数。
 */
export interface CommonMixLayoutParams {
  /**
   * <p>输入图层。取值范围[1，16]。<br>1)背景流（即大主播画面或画布）的 image_layer 填1。<br>2)纯音频混流，该参数也需填。<br>注意：不同输入，该值不可重复</p>
   */
  ImageLayer: number
  /**
   * <p>输入类型。取值范围[0，5]。<br>不填默认为0。<br>0表示输入流为音视频。<br>2表示输入流为图片。<br>3表示输入流为画布。<br>4表示输入流为音频。<br>5表示输入流为纯视频。</p>
   */
  InputType?: number
  /**
   * <p>输入画面在输出时的高度。取值范围：<br>像素：[0，2000]<br>百分比：[0.01，0.99]<br>不填默认为输入流的高度。<br>使用百分比时，期望输出为（百分比 * 背景高）。</p>
   */
  ImageHeight?: number
  /**
   * <p>输入画面在输出时的宽度。取值范围：<br>像素：[0，2000]<br>百分比：[0.01，0.99]<br>不填默认为输入流的宽度。<br>使用百分比时，期望输出为（百分比 * 背景宽）。</p>
   */
  ImageWidth?: number
  /**
   * <p>输入在输出画面的X偏移。取值范围：<br>像素：[0，2000]<br>百分比：[0.01，0.99]<br>不填默认为0。<br>相对于大主播背景画面左上角的横向偏移。<br>使用百分比时，期望输出为（百分比 * 背景宽）。</p>
   */
  LocationX?: number
  /**
   * <p>输入在输出画面的Y偏移。取值范围：<br>像素：[0，2000]<br>百分比：[0.01，0.99]<br>不填默认为0。<br>相对于大主播背景画面左上角的纵向偏移。<br>使用百分比时，期望输出为（百分比 * 背景宽）</p>
   */
  LocationY?: number
  /**
   * <p>当InputType为3(画布)时，该值表示画布的颜色。<br>常用的颜色有：<br>红色：0xCC0033。<br>黄色：0xCC9900。<br>绿色：0xCCCC33。<br>蓝色：0x99CCFF。<br>黑色：0x000000。<br>白色：0xFFFFFF。<br>灰色：0x999999。</p>
   */
  Color?: string
  /**
   * <p>当InputType为2(图片)时，该值是水印ID。</p>
   */
  WatermarkId?: number
  /**
   * <p>当InputType为8时，该值是动效贴片的URL</p>
   */
  WebPageUrl?: string
}

/**
 * DescribeLiveDomainCert请求参数结构体
 */
export interface DescribeLiveDomainCertRequest {
  /**
   * 播放域名。
   */
  DomainName: string
}

/**
 * DescribeLiveSmartEraseTemplates请求参数结构体
 */
export type DescribeLiveSmartEraseTemplatesRequest = null

/**
 * DescribeLiveEnhanceInfoList请求参数结构体
 */
export interface DescribeLiveEnhanceInfoListRequest {
  /**
   * 起始时间点，使用ISO格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见[ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
接口支持最近三个月的查询，开始时间和结束时间查询跨度不能超过三十天。
   */
  StartTime: string
  /**
   * 结束时间点，使用ISO格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见[ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
接口支持最近三个月的查询，开始时间和结束时间查询跨度不能超过三十天。
   */
  EndTime: string
  /**
   * 查询粒度，支持5，60分钟。
   */
  Granularity?: number
  /**
   * 查询域名，如果不填则默认查全部的数据。
   */
  DomainNames?: Array<string>
  /**
   * 增强服务类型，如果不填则默认查全部的数据。
   */
  Type?: Array<string>
  /**
   * 分辨率，如果不填则默认查全部的数据。
   */
  Resolution?: Array<string>
  /**
   * 帧率，如果不填则默认查全部的数据。
   */
  Fps?: Array<string>
}

/**
 * 媒体诊断结果，包含断流信息、低帧率信息等
 */
export interface DiagnoseResult {
  /**
   * 断流信息
   */
  StreamBrokenResults?: Array<string>
  /**
   * 低帧率信息
   */
  LowFrameRateResults?: Array<string>
  /**
   * 流格式诊断信息
   */
  StreamFormatResults?: Array<string>
}

/**
 * StopRecordTask请求参数结构体
 */
export interface StopRecordTaskRequest {
  /**
   * 录制任务ID。
   */
  TaskId: string
}

/**
 * 规则信息。
 */
export interface RuleInfo {
  /**
   * 规则创建时间。
注：此字段为北京时间（UTC+8时区）。
   */
  CreateTime?: string
  /**
   * 规则更新时间。
注：此字段为北京时间（UTC+8时区）。
   */
  UpdateTime?: string
  /**
   * 模板 ID。
   */
  TemplateId?: number
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
}

/**
 * ModifyLiveDomainCertBindings请求参数结构体
 */
export interface ModifyLiveDomainCertBindingsRequest {
  /**
   * <p>要绑定证书的播放域名/状态 信息列表。<br>如果CloudCertId和证书公钥私钥对均不传，且域名列表已有绑定规则，只批量更新域名https规则的启用状态，并把未上传至腾讯云ssl的已有自有证书上传。</p>
   */
  DomainInfos: Array<LiveCertDomainInfo>
  /**
   * <p>腾讯云ssl的证书Id。<br>见 https://cloud.tencent.com/document/api/400/41665</p>
   */
  CloudCertId?: string
  /**
   * <p>证书公钥。<br>CloudCertId和公钥私钥对二选一，若CloudCertId将会舍弃公钥和私钥参数，否则将自动先把公钥私钥对上传至ssl新建证书，并使用上传成功后返回的CloudCertId。</p>
   */
  CertificatePublicKey?: string
  /**
   * <p>证书私钥。<br>CloudCertId和公钥私钥对二选一，若传CloudCertId将会舍弃公钥和私钥参数，否则将自动先把公钥私钥对上传至ssl新建证书，并使用上传成功后返回的CloudCertId。</p>
   */
  CertificatePrivateKey?: string
  /**
   * <p>上传至ssl证书中心的备注信息，只有新建证书时有效。传CloudCertId时会忽略。</p>
   */
  CertificateAlias?: string
}

/**
 * StopCasterPgm返回参数结构体
 */
export interface StopCasterPgmResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCasterPgm请求参数结构体
 */
export interface CreateCasterPgmRequest {
  /**
   * 导播台展示信息参数。
   */
  PgmDisplayInfo: CasterDisplayInfo
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * SendLiveCloudEffect请求参数结构体
 */
export interface SendLiveCloudEffectRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  PushDomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 云端特效 ID。
   */
  Id: string
  /**
   * 默认随系统配置，云端特效循环 少于5次。可自定义指定礼物循环次数，不超过100次。
   */
  LoopTimes?: number
  /**
   * 操作人备注信息。
   */
  Operator?: string
  /**
   * 缩小比例，默认0 不缩放。
可选值：0-9， 值越大，越缩小。
   */
  ZoomFactor?: number
  /**
   * 指定云端特效渲染位置百分比。默认居中显示。
原点为画面左上角，该参数指定特效渲染离原点的横向比例，可选值 0 - 100。
   */
  XPosition?: string
  /**
   * 指定云端特效渲染位置百分比。默认居中显示。
原点为画面左上角，该参数指定特效渲染离原点的纵向比例，可选值 0 - 100。
   */
  YPosition?: string
}

/**
 * 播放错误码信息
 */
export interface HttpStatusInfo {
  /**
   * 播放HTTP状态码。
   */
  HttpStatus?: string
  /**
   * 个数。
   */
  Num?: number
}

/**
 * DescribeCasterPlayUrl返回参数结构体
 */
export interface DescribeCasterPlayUrlResponse {
  /**
   * 播放url。
当导播台不存在预监或主监时，若请求预监或主监的播放地址，该字段为空。
   */
  PlayUrl?: string
  /**
   * webrtc协议播放地址。
当导播台不存在预监或主监时，若请求预监或主监的webrtc播放地址，该字段为空。
注：webrtc协议播放地址需配合腾讯云快直播播放sdk方可使用。
   */
  WebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CancelCommonMixStream返回参数结构体
 */
export interface CancelCommonMixStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditImages返回参数结构体
 */
export interface CreateAuditImagesResponse {
  /**
   * <p>创建图片结果详情。</p>
   */
  Infos?: Array<AuditImageCreateDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopAvatarRealtimeSession返回参数结构体
 */
export interface StopAvatarRealtimeSessionResponse {
  /**
   * <p>通道ID，通常是待实时会话流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时会话ID</p>
   */
  LiveId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveCerts返回参数结构体
 */
export interface DescribeLiveCertsResponse {
  /**
   * 证书信息列表。
   */
  CertInfoSet?: Array<CertInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播增强计费信息。
 */
export interface LiveEnhanceInfo {
  /**
   * 域名。
   */
  Domain?: string
  /**
   * 时间。
   */
  Time?: string
  /**
   * 计费时长，单位分钟。
   */
  Duration?: number
  /**
   * 帧率。
   */
  Fps?: string
  /**
   * 分辨率。
   */
  Resolution?: string
  /**
   * 增强服务类型。
   */
  Type?: string
}

/**
 * ResumeDelayLiveStream请求参数结构体
 */
export interface ResumeDelayLiveStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为live。
   */
  AppName: string
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 流名称。
   */
  StreamName: string
}

/**
 * 实时数字人RTC信息
 */
export interface LiveAvatarRtcInfo {
  /**
   * <p>RTC供应商</p><p>trtc / artc / agora / volcengine</p>
   */
  Provider?: string
  /**
   * <p>RTC 应用 ID</p>
   */
  AppId?: string
  /**
   * <p>RTC 频道 ID（房间号）</p>
   */
  ChannelId?: string
  /**
   * <p>结果流用户 ID</p>
   */
  UserId?: string
  /**
   * <p>与 user_id 匹配的鉴权凭证</p>
   */
  Token?: string
  /**
   * <p>秒级 Unix 过期时间</p>
   */
  TokenExpireAt?: string
}

/**
 * DescribeCallbackRecordsList请求参数结构体
 */
export interface DescribeCallbackRecordsListRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。

查询的起始和结束时间跨度不支持超过1天。仅支持查询最近14天的数据。
   */
  EndTime: string
  /**
   * 流名称，精确匹配。
   */
  StreamName: string
  /**
   * 页码。
   */
  PageNum: number
  /**
   * 每页条数。
   */
  PageSize: number
  /**
   * 事件类型。
0: "断流",
1: "推流",
100: "录制"
200: "截图回调"。
   */
  EventType?: number
  /**
   * 回调结果。
0为成功，其他为失败。
   */
  ResultCode?: number
}

/**
 * 导播台展示信息，包括使用的布局、水印、字幕、转场、音频等信息
 */
export interface CasterDisplayInfo {
  /**
   * 布局Index。
如果使用自定义布局，为自定义布局下标。
如果使用单输入布局，如使用输入1，则LayoutIndexType=1， 且LayoutIndex=1，以此类推。
   */
  LayoutIndex?: number
  /**
   * 使用的水印Index列表。
注：当作为入参使用时，列表中的水印Index需要已经存在。
   */
  MarkPicIndexList?: Array<number | bigint>
  /**
   * 使用的文字水印Index列表。
注：作为入参使用时，列表中的Index需要已经存在。
   */
  MarkWordIndexList?: Array<number | bigint>
  /**
   * 使用的转场类型。
注：支持的转场类型可通过DescribeCasterTransitionTypes接口获取。
   */
  TransitionType?: string
  /**
   * 使用的音频输入Index列表。
注：当该字段非空时，表示使用布局中对应的输入源的视频，AudioIndexList中对应的输入源的音频。且这些输入源需已存在。
   */
  AudioIndexList?: Array<number | bigint>
  /**
   * 作为入参时，表示使用点播输入源，单画面输入时，点播文件是否从头开始播放。
默认为0。
有效值，0,1。
0代表不从头播放
1代表从头播放
   */
  InputStartType?: number
  /**
   * LayoutIndex类型，
默认值:0
可选值[0,1]
0:默认类型，代表普通布局
1:单输入类型，代表单输入布局
   */
  LayoutIndexType?: number
}

/**
 * ModifyLiveRecordTemplate请求参数结构体
 */
export interface ModifyLiveRecordTemplateRequest {
  /**
   * DescribeRecordTemplates接口获取到的模板 ID。
   */
  TemplateId: number
  /**
   * 模板名称。
   */
  TemplateName?: string
  /**
   * 描述信息。
   */
  Description?: string
  /**
   * FLV 录制参数，开启 FLV 录制时设置。
   */
  FlvParam?: RecordParam
  /**
   * HLS 录制参数，开启 HLS 录制时设置。
   */
  HlsParam?: RecordParam
  /**
   * MP4 录制参数，开启 MP4 录制时设置。
   */
  Mp4Param?: RecordParam
  /**
   * AAC 录制参数，开启 AAC 录制时设置。
   */
  AacParam?: RecordParam
  /**
   * HLS 录制定制参数。
   */
  HlsSpecialParam?: HlsSpecialParam
  /**
   * MP3 录制参数，开启 MP3 录制时设置。
   */
  Mp3Param?: RecordParam
  /**
   * 是否去除水印，类型为慢直播时此参数无效。
   */
  RemoveWatermark?: boolean
  /**
   * FLV 录制定制参数。
   */
  FlvSpecialParam?: FlvSpecialParam
}

/**
 * 回调事件信息
 */
export interface CallbackEventInfo {
  /**
   * 事件时间。
接口返回支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)
2）yyyy-MM-dd HH:mm:ss：使用此格式时，默认代表北京时间。
接口返回的时间格式和查询请求传入的时间格式一致。
   */
  EventTime?: string
  /**
   * 事件类型。
   */
  EventType?: number
  /**
   * 回调请求。
   */
  Request?: string
  /**
   * 回调响应。
   */
  Response?: string
  /**
   * 客户接口响应时间。
接口返回支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)
2）yyyy-MM-dd HH:mm:ss：使用此格式时，默认代表北京时间。
接口返回的时间格式和查询请求传入的时间格式一致。
   */
  ResponseTime?: string
  /**
   * 回调结果。
   */
  ResultCode?: number
  /**
   * 流名称。
   */
  StreamId?: string
}

/**
 * DescribeOriginWhiteIpList返回参数结构体
 */
export interface DescribeOriginWhiteIpListResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopClientIpSumInfoList返回参数结构体
 */
export interface DescribeTopClientIpSumInfoListResponse {
  /**
   * 页号，范围是[1,1000]，默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围是[1,1000]，默认值是20。
   */
  PageSize?: number
  /**
   * 排序指标，可选值包括”TotalRequest”，”FailedRequest”,“TotalFlux”。
   */
  OrderParam?: string
  /**
   * 记录总数。
   */
  TotalNum?: number
  /**
   * 记录总页数。
   */
  TotalPage?: number
  /**
   * 数据内容。
   */
  DataInfoList?: Array<ClientIpPlaySumInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamState返回参数结构体
 */
export interface DescribeLiveStreamStateResponse {
  /**
   * 流状态，
active：活跃，
inactive：非活跃，
forbid：禁播。
   */
  StreamState?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveWatermarkRule请求参数结构体
 */
export interface DeleteLiveWatermarkRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径。与推流和播放地址中的 AppName 保持一致，默认为live。
   */
  AppName: string
  /**
   * 流名称。
   */
  StreamName: string
}

/**
 * DescribeLiveWatermarks请求参数结构体
 */
export interface DescribeLiveWatermarksRequest {
  /**
   * 水印名称
   */
  Name?: string
  /**
   * 分页的索引参数，从1开始
   */
  PageNo?: number
  /**
   * 分页的大小参数，默认值500
   */
  PageSize?: number
}

/**
 * StartLiveAvatarRoom请求参数结构体
 */
export interface StartLiveAvatarRoomRequest {
  /**
   * <p>数字人直播间 ID。</p>
   */
  RoomId: string
  /**
   * <p>目标地址描述。</p>
   */
  Comment: string
  /**
   * <p>推流目标地址。</p>
   */
  ToUrl: string
  /**
   * <p>操作者。</p>
   */
  Operator?: string
  /**
   * <p>房间类型。AIGC：AIGC形象房间；PRESET：预设形象房间</p><p>枚举值：</p><ul><li>AIGC： AIGC形象房间</li><li>PRESET： 预设形象房间</li></ul>
   */
  RoomType?: string
  /**
   * <p>交互模式下的协议，支持rtmp和trtc，默认是rtmp</p>
   */
  SessionProtocol?: string
  /**
   * <p>使用trtc协议时，在trtc的appid</p>
   */
  TrtcSdkAppId?: string
  /**
   * <p>进入房间时需要用UserSign来校验权限</p>
   */
  TrtcUserSig?: string
  /**
   * <p>要进入的房间</p>
   */
  TrtcRoomId?: string
}

/**
 * DeleteCustomDictTemplate请求参数结构体
 */
export interface DeleteCustomDictTemplateRequest {
  /**
   * 字幕模板 ID 。
   */
  TemplateId: number
}

/**
 * DescribeLiveWatermarkRules请求参数结构体
 */
export type DescribeLiveWatermarkRulesRequest = null

/**
 * EnableOptimalSwitching请求参数结构体
 */
export interface EnableOptimalSwitchingRequest {
  /**
   * 针对该流 ID 启用择优调度。
   */
  StreamName: string
  /**
   * 启用开关，默认为启用。
0 - 禁用。
1 - 启用。
   */
  EnableSwitch?: number
  /**
   * 要启用自动择优的流所属的域名分组名称。
   */
  HostGroupName?: string
}

/**
 * DescribeCasterInputInfos返回参数结构体
 */
export interface DescribeCasterInputInfosResponse {
  /**
   * 导播台输入源信息列表。
   */
  InputInfos?: Array<CasterInputInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCasterMarkWordInfo返回参数结构体
 */
export interface AddCasterMarkWordInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveSnapshotRule返回参数结构体
 */
export interface DeleteLiveSnapshotRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveTranscodeTemplate返回参数结构体
 */
export interface ModifyLiveTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPullStreamStatus请求参数结构体
 */
export interface ModifyPullStreamStatusRequest {
  /**
   * 配置 ID 列表。
   */
  ConfigIds: Array<string>
  /**
   * 目标状态。0无效，2正在运行，4暂停。
   */
  Status: string
}

/**
 * DescribeStreamDayPlayInfoList请求参数结构体
 */
export interface DescribeStreamDayPlayInfoListRequest {
  /**
   * 日期，格式：YYYY-mm-dd。
第二天凌晨3点出昨天的数据，建议在这个时间点之后查询最新数据。支持最近3个月的数据查询。
   */
  DayTime: string
  /**
   * 播放域名。
   */
  PlayDomain?: string
  /**
   * 页号，范围[1,1000]，默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围[100,1000]，默认值是1000。
   */
  PageSize?: number
  /**
   * 可选值：
Mainland：查询国内数据，
Oversea：则查询国外数据，
默认：查询国内+国外的数据。
   */
  MainlandOrOversea?: string
  /**
   * 服务名称，可选值包括LVB(标准直播)，LEB(快直播)，不填则查LVB+LEB总值。
   */
  ServiceName?: string
}

/**
 * DeleteCasterLayoutInfo返回参数结构体
 */
export interface DeleteCasterLayoutInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSceneVideoTask返回参数结构体
 */
export interface DescribeSceneVideoTaskResponse {
  /**
   * <p>一些特殊场景的返回信息。</p>
   */
  InfoList?: Array<SceneVideoOutputInfo>
  /**
   * <p>任务状态。</p><p>枚举值：</p><ul><li>DONE： 任务结束。</li><li>RUN： 任务运行中。</li><li>WAIT： 任务准备中。</li><li>FAIL： 任务失败。</li></ul>
   */
  Status?: string
  /**
   * <p>输出视频的分辨率。示例：720x1280。</p>
   */
  Resolution?: string
  /**
   * <p>错误信息。</p>
   */
  Message?: string
  /**
   * <p>输出的视频Url。默认过期时间:12小时，请尽快拉取并转存。也可以使用私有Cos桶长期存储。</p>
   */
  VideoUrls?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 时移流。
 */
export interface TimeShiftStreamInfo {
  /**
   * 推流域名所属组。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DomainGroup?: string
  /**
   * 推流域名。
   */
  Domain?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 流起始时间，Unix 时间戳。
   */
  StartTime?: number
  /**
   * 截止查询时流结束时间，Unix 时间戳。
   */
  EndTime?: number
  /**
   * 转码模板ID。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransCodeId?: number
  /**
   * 流类型，取值0为原始流，1为水印流，2为转码流。
   */
  StreamType?: number
  /**
   * 时移数据存储时长，单位秒。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Duration?: number
  /**
   * 时移自适应码率子流列表。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeShiftSubStreams?: Array<TimeShiftSubStream>
}

/**
 * DescribeLivePadRules返回参数结构体
 */
export interface DescribeLivePadRulesResponse {
  /**
   * 规则信息列表。
   */
  Rules?: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePullStreamConfig请求参数结构体
 */
export interface CreatePullStreamConfigRequest {
  /**
   * 源 Url ，用于拉流的地址。目前可支持直播流及点播文件。
注意：
1. 多个点播url之间使用空格拼接。
2. 目前上限支持10个url。
3. 目前不支持https协议。
4. 支持拉流文件格式：flv，rtmp，hls，mp4。
   */
  FromUrl: string
  /**
   * 目的 Url ，用于推流的地址，目前限制该目标地址为腾讯域名。
仅支持：rtmp 协议。
   */
  ToUrl: string
  /**
   * 选择完成转拉推的服务所在区域:
1-深圳，
2-上海，
3-天津，
4-中国香港。
   */
  AreaId: number
  /**
   * 选择完成转拉推服务使用的运营商网络：
1-电信，
2-移动，
3-联通，
4-其他。
注：AreaId 为4的时候，IspId 只能为其他。
   */
  IspId: number
  /**
   * 开始时间。
使用 UTC 格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime: string
  /**
   * 结束时间，注意：
1. 结束时间必须大于开始时间；
2. 结束时间和开始时间必须大于当前时间；
3. 结束时间 和 开始时间 间隔必须小于七天。
使用 UTC 格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime: string
}

/**
 * DescribeLiveCerts请求参数结构体
 */
export type DescribeLiveCertsRequest = null

/**
 * DescribeLiveCert返回参数结构体
 */
export interface DescribeLiveCertResponse {
  /**
   * 证书信息。
   */
  CertInfo?: CertInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimeShiftStreamList返回参数结构体
 */
export interface DescribeTimeShiftStreamListResponse {
  /**
   * 时间段内所有的数据量。
   */
  TotalSize?: number
  /**
   * 流列表。
   */
  StreamList?: Array<TimeShiftStreamInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播审核关键词查询信息。
 */
export interface AuditKeywordInfo {
  /**
   * 关键词 Id。
   */
  KeywordId?: string
  /**
   * 关键词内容。
   */
  Content?: string
  /**
   * 关键词标签。
可取值：Normal: 正常 ，Polity: 政治，Porn: 色情，Sexy：性感，Ad: 广告，Illegal: 违法，Abuse: 谩骂，Terror: 暴恐，Spam: 灌水，Moan:呻吟。
   */
  Label?: string
  /**
   * 创建时间。UTC 格式，例如：2018-11-29T19:00:00Z。
注意：
1. 北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示。
   */
  CreateTime?: string
}

/**
 * DescribeVisitTopSumInfoList请求参数结构体
 */
export interface DescribeVisitTopSumInfoListRequest {
  /**
   * 起始时间点，格式为yyyy-mm-dd HH:MM:SS。
   */
  StartTime: string
  /**
   * 结束时间点，格式为yyyy-mm-dd HH:MM:SS
时间跨度在(0,4小时]，支持最近1天数据查询。
   */
  EndTime: string
  /**
   * 峰值指标，可选值包括”Domain”，”StreamId”。
   */
  TopIndex: string
  /**
   * 播放域名，默认为不填，表示求总体数据。
   */
  PlayDomains?: Array<string>
  /**
   * 页号，
范围是[1,1000]，
默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围是[1,1000]，
默认值是20。
   */
  PageSize?: number
  /**
   * 排序指标，可选值包括” AvgFluxPerSecond”，”TotalRequest”（默认）,“TotalFlux”。
   */
  OrderParam?: string
}

/**
 * StopLivePadStream返回参数结构体
 */
export interface StopLivePadStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePushBandwidthAndFluxList返回参数结构体
 */
export interface DescribePushBandwidthAndFluxListResponse {
  /**
   * 峰值带宽所在时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  PeakBandwidthTime?: string
  /**
   * 峰值带宽，单位是 Mbps。
   */
  PeakBandwidth?: number
  /**
   * 95峰值带宽所在时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  P95PeakBandwidthTime?: string
  /**
   * 95峰值带宽，单位是 Mbps。
   */
  P95PeakBandwidth?: number
  /**
   * 总流量，单位是 MB。
   */
  SumFlux?: number
  /**
   * 明细数据信息。
   */
  DataInfoList?: Array<BillDataInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamOnlineList返回参数结构体
 */
export interface DescribeLiveStreamOnlineListResponse {
  /**
   * 符合条件的总个数。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 分页的页码。
   */
  PageNum?: number
  /**
   * 每页显示的条数。
   */
  PageSize?: number
  /**
   * 正在推送流的信息列表。
   */
  OnlineInfo?: Array<StreamOnlineInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveSmartEraseTemplates返回参数结构体
 */
export interface DescribeLiveSmartEraseTemplatesResponse {
  /**
   * <p>直播智能擦除模板信息。</p>
   */
  Templates?: Array<SmartEraseTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * InterruptAvatarRealtime返回参数结构体
 */
export interface InterruptAvatarRealtimeResponse {
  /**
   * <p>通道ID，通常是实时会话直播流的ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时会话ID</p>
   */
  LiveId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPushInfoList返回参数结构体
 */
export interface DescribeStreamPushInfoListResponse {
  /**
   * 返回的数据列表。
   */
  DataInfoList?: Array<PushQualityData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAvatarEditingSwitchResult请求参数结构体
 */
export interface DescribeAvatarEditingSwitchResultRequest {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>编辑ID</p><p>调用SwitchAvatarEditingScene接口返回的ID</p>
   */
  SwitchId?: string
}

/**
 * 水印信息。
 */
export interface WatermarkInfo {
  /**
   * 水印 ID。
   */
  WatermarkId?: number
  /**
   * 水印图片 URL。
   */
  PictureUrl?: string
  /**
   * 显示位置，X 轴偏移。
   */
  XPosition?: number
  /**
   * 显示位置，Y 轴偏移。
   */
  YPosition?: number
  /**
   * 水印名称。
   */
  WatermarkName?: string
  /**
   * 当前状态。0：未使用，1:使用中。
   */
  Status?: number
  /**
   * 添加时间。
注：此字段为北京时间（UTC+8时区）。
   */
  CreateTime?: string
  /**
   * 水印宽。
   */
  Width?: number
  /**
   * 水印高。
   */
  Height?: number
  /**
   * 背景水印宽。
   */
  BackgroundWidth?: number
  /**
   * 背景水印高。
   */
  BackgroundHeight?: number
}

/**
 * DeleteCasterLayoutInfo请求参数结构体
 */
export interface DeleteCasterLayoutInfoRequest {
  /**
   * <p>导播台ID。</p>
   */
  CasterId: number
  /**
   * <p>要删除的布局Index。注：待删除的Index对应的布局需存在。</p>
   */
  LayoutIndex: number
}

/**
 * 导播台输入信息参数
 */
export interface CasterInputInfo {
  /**
   * <p>输入源Index。范围[1, 24]</p>
   */
  InputIndex: number
  /**
   * <p>输入源类型。范围[0,1,2,3,4]。0：推流地址。1：点播文件地址。2：直播拉流地址。3：图片地址。4：webrtc协议推流地址。</p>
   */
  InputType?: number
  /**
   * <p>输入源的源地址。最大允许长度512。当InputType为0（推流地址），2（直播拉流地址），3（图片地址）,4（webrtc推流地址）这几种类型时，URL需填入该字段。</p>
   */
  InputUrl?: string
  /**
   * <p>输入源描述。最大允许长度256字符。</p>
   */
  Description?: string
  /**
   * <p>点播地址列表。仅当input type为1（点播地址）时，将一个或多个点播地址，填入该字段。单个地址最大允许长度512字符。最多允许同时填入5个地址。注：此时需保持InputUrl字段为空。</p>
   */
  InputUrls?: Array<string>
  /**
   * <p>是否启用点播无限循环播放。注：当前该字段未生效，默认为True。</p>
   */
  LoopEnable?: boolean
  /**
   * <p>点播循环次数。允许值-1或正整数。当值为-1时，表示无限循环。当值为其他正整数时，表示循环对应次数。注：该字段暂未生效。</p>
   */
  LoopNumber?: number
  /**
   * <p>是否启用拉取到导播台。注：该字段默认强制为true。</p>
   */
  PullPushEnable?: boolean
  /**
   * <p>输入源音量百分比。默认为100。表示音量为原始大小。允许值[0,200]。</p>
   */
  Volume?: number
}

/**
 * DeleteLiveWatermarkRule返回参数结构体
 */
export interface DeleteLiveWatermarkRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySubtitleTemplate请求参数结构体
 */
export interface ModifySubtitleTemplateRequest {
  /**
   * <p>直播字幕模板。</p>
   */
  SubtitleTemplate: SubtitleTemplate
}

/**
 * DescribeAuditRules请求参数结构体
 */
export interface DescribeAuditRulesRequest {
  /**
   * <p>域名。</p>
   */
  DomainName?: string
  /**
   * <p>审核模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * <p>AppName 。</p>
   */
  AppName?: string
  /**
   * <p>流 ID 。</p>
   */
  StreamName?: string
}

/**
 * DeleteCasterMarkWordInfo返回参数结构体
 */
export interface DeleteCasterMarkWordInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditRule请求参数结构体
 */
export interface CreateAuditRuleRequest {
  /**
   * <p>推流域名。</p>
   */
  DomainName: string
  /**
   * <p>推流路径，与推流和播放地址中的AppName 保持一致。</p>
   */
  AppName: string
  /**
   * <p>审核模板 ID。</p>
   */
  TemplateId: number
  /**
   * <p>流名称。 不传默认为空。</p>
   */
  StreamName?: string
}

/**
 * DescribeCustomDictTemplate请求参数结构体
 */
export interface DescribeCustomDictTemplateRequest {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId: number
}

/**
 * DescribeLogDownloadList返回参数结构体
 */
export interface DescribeLogDownloadListResponse {
  /**
   * 日志信息列表。
   */
  LogInfoList?: Array<LogInfo>
  /**
   * 总条数。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReleaseCaster请求参数结构体
 */
export interface ReleaseCasterRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * 转场信息
 */
export interface TransitionTypeInfo {
  /**
   * 转场名称
   */
  TransitionType?: string
  /**
   * 素材url
   */
  SourceUrl?: string
  /**
   * 转场的下标，可用来排序，从1开始递增
   */
  Index?: number
}

/**
 * DeleteLivePadTemplate返回参数结构体
 */
export interface DeleteLivePadTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名证书信息
 */
export interface DomainCertInfo {
  /**
   * <p>证书Id。</p>
   */
  CertId?: number
  /**
   * <p>证书名称。</p>
   */
  CertName?: string
  /**
   * <p>描述信息。</p>
   */
  Description?: string
  /**
   * <p>创建时间，UTC格式。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  CreateTime?: string
  /**
   * <p>证书内容。</p>
   */
  HttpsCrt?: string
  /**
   * <p>证书类型。<br>0：用户添加证书，<br>1：腾讯云托管证书。</p>
   */
  CertType?: number
  /**
   * <p>证书过期时间，UTC格式。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  CertExpireTime?: string
  /**
   * <p>使用此证书的域名名称。</p>
   */
  DomainName?: string
  /**
   * <p>证书状态。</p>
   */
  Status?: number
  /**
   * <p>证书本身标识的域名列表。<br>比如: [&quot;*.x.com&quot;]</p>
   */
  CertDomains?: Array<string>
  /**
   * <p>腾讯云ssl的证书Id</p>
   */
  CloudCertId?: string
}

/**
 * DescribeLiveAvatarTemporaryScriptList返回参数结构体
 */
export interface DescribeLiveAvatarTemporaryScriptListResponse {
  /**
   * 临时话术列表。
   */
  InfoList?: Array<AvatarTemporaryScriptInfo>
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
   * <p>用户自定义cos信息</p>
   */
  CosInfo?: VideoRedrawCosInfo
  /**
   * <p>转绘任务参数</p>
   */
  TaskInfo?: VideoRedrawTaskInfo
}

/**
 * 带宽信息
 */
export interface BandwidthInfo {
  /**
   * 返回格式：
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
根据粒度会有不同程度的缩减。
   */
  Time?: string
  /**
   * 带宽。
   */
  Bandwidth?: number
}

/**
 * 直播流监播输出流信息
 */
export interface LiveStreamMonitorOutputInfo {
  /**
   * 监播任务输出流宽度像素。范围[1,1920]。建议至少大于100像素。
   */
  OutputStreamWidth: number
  /**
   * 监播任务输出流长度像素。范围[1,1080]，建议至少大于100像素。
   */
  OutputStreamHeight: number
  /**
   * 监播任务输出流名称。
不填时，系统会自动生成。
256字节以内，只允许包含字母、数字、‘-’，‘_’，'.'字符。
   */
  OutputStreamName?: string
  /**
   * 监播任务播放域名。128字节以内，只允许填处于启用状态的播放域名。
   */
  OutputDomain?: string
  /**
   * 监播任务播放路径。32字节以内，只允许包含字母、数字、‘-’，‘_’，'.'字符。
   */
  OutputApp?: string
}

/**
 * DeleteLiveTranscodeTemplate请求参数结构体
 */
export interface DeleteLiveTranscodeTemplateRequest {
  /**
   * 模板 ID。
1. 在创建转码模板接口 [CreateLiveTranscodeTemplate](/document/product/267/32646) 调用的返回值中获取模板 ID。
2. 可以从接口 [DescribeLiveTranscodeTemplates](/document/product/267/32641) 查询已经创建过的模板列表。
   */
  TemplateId: number
}

/**
 * DescribeAuditKeywordLibs返回参数结构体
 */
export interface DescribeAuditKeywordLibsResponse {
  /**
   * <p>满足条件的关键词库数量。</p>
   */
  Total?: number
  /**
   * <p>关键词库信息列表。</p>
   */
  Infos?: Array<AuditKeywordLibInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopLiveAvatarRoom返回参数结构体
 */
export interface StopLiveAvatarRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopRecordTask返回参数结构体
 */
export interface StopRecordTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用混流控制参数
 */
export interface CommonMixControlParams {
  /**
   * 取值范围[0,1]。
填1时，当参数中图层分辨率参数与视频实际分辨率不一致时，自动从视频中按图层设置的分辨率比例进行裁剪。
   */
  UseMixCropCenter?: number
  /**
   * 取值范围[0,1]
填1时，当InputStreamList中个数为1时，且OutputParams.OutputStreamType为1时，不执行取消操作，执行拷贝流操作
   */
  AllowCopy?: number
  /**
   * 取值范围[0,1]
填1时，透传原始流的sei
   */
  PassInputSei?: number
  /**
   * 取值范围[0,1]
填1时，图片输入中的透明通道生效。
   */
  UsePictureTransparent?: number
}

/**
 * DescribeTranscodeTaskNum返回参数结构体
 */
export interface DescribeTranscodeTaskNumResponse {
  /**
   * 任务数列表。
   */
  DataInfoList: Array<TranscodeTaskNum>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPlayInfoList返回参数结构体
 */
export interface DescribeStreamPlayInfoListResponse {
  /**
   * <p>统计信息列表，时间粒度是1分钟。</p>
   */
  DataInfoList?: Array<DayStreamPlayInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePullStreamTaskStatus返回参数结构体
 */
export interface DescribeLivePullStreamTaskStatusResponse {
  /**
   * 任务状态信息。
   */
  TaskStatusInfo?: TaskStatusInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveTranscodeTemplate请求参数结构体
 */
export interface ModifyLiveTranscodeTemplateRequest {
  /**
   * <p>模板 Id。</p>
   */
  TemplateId: number
  /**
   * <p>视频编码：h264/h265/origin，默认origin。</p><p>origin: 保持原始编码格式</p>
   */
  Vcodec?: string
  /**
   * <p>音频编码。默认为自动适配</p>
   */
  Acodec?: string
  /**
   * <p>音频码率，默认0。<br>范围：0-500。</p>
   */
  AudioBitrate?: number
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>视频码率。范围：0kbps - 8000kbps。<br>0为保持原始码率。<br>注: 转码模板有码率唯一要求，最终保存的码率可能与输入码率有所差别。</p>
   */
  VideoBitrate?: number
  /**
   * <p>宽。0-3000。<br>数值必须是2的倍数，0是原始宽度</p>
   */
  Width?: number
  /**
   * <p>是否保留视频，0：否，1：是。默认1。</p>
   */
  NeedVideo?: number
  /**
   * <p>是否保留音频，0：否，1：是。默认1。</p>
   */
  NeedAudio?: number
  /**
   * <p>高。0-3000。<br>数值必须是2的倍数，0是原始宽度</p>
   */
  Height?: number
  /**
   * <p>帧率，默认0。<br>范围0-60</p>
   */
  Fps?: number
  /**
   * <p>关键帧间隔，单位：秒。<br>范围2-6</p>
   */
  Gop?: number
  /**
   * <p>旋转角度，默认0。<br>可取值：0，90，180，270</p>
   */
  Rotate?: number
  /**
   * <p>编码质量：<br>baseline/main/high。</p>
   */
  Profile?: string
  /**
   * <p>当设置的码率&gt;原始码率时，是否以原始码率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  BitrateToOrig?: number
  /**
   * <p>当设置的高度&gt;原始高度时，是否以原始高度为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  HeightToOrig?: number
  /**
   * <p>当设置的帧率&gt;原始帧率时，是否以原始帧率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  FpsToOrig?: number
  /**
   * <p>极速高清视频码率压缩比。<br>极速高清目标码率=VideoBitrate * (1-AdaptBitratePercent)</p><p>取值范围：0.0 到 0.5<br>智能降码：0.5 到 0.9</p>
   */
  AdaptBitratePercent?: number
  /**
   * <p>是否以短边作为高度，0：否，1：是。默认0。</p>
   */
  ShortEdgeAsHeight?: number
  /**
   * <p>DRM 加密类型，可选值：fairplay、normalaes、widevine。<br>不传递或者为空字符串，清空之前的DRM配置。</p>
   */
  DRMType?: string
  /**
   * <p>DRM 加密项，可选值：AUDIO、SD、HD、UHD1、UHD2，后四个为一组，同组中的内容只能选一个。<br>不传递或者为空字符串，清空之前的DRM配置。</p>
   */
  DRMTracks?: string
  /**
   * <p>是否创建自适应码率，默认值 0。<br>0：否。<br>1：是。</p>
   */
  IsAdaptiveBitRate?: number
  /**
   * <p>自适应码率，子转码模板信息，当 IsAdaptiveBitRate 为 1 时有效。</p>
   */
  AdaptiveChildren?: Array<ChildTemplateInfo>
  /**
   * <p>HLS 分片类型。<br>可选值：ts、fmp4。<br>注：编码方式为 H.265 时生效。</p>
   */
  HlsContainerFormat?: string
  /**
   * <p>编码标签。<br>可选值：hvc1、hev1。<br>注：HLS 分片类型选择 fmp4 时生效。</p>
   */
  HlsMp4VideoCodecTag?: string
  /**
   * <p>人脸模糊功能。<br>0 或不传：关闭。<br>1：开启。</p>
   */
  OpenFaceBlur?: number
  /**
   * <p>响度。</p>
   */
  Loudness?: number
  /**
   * <p>直播字幕模板 Id 。</p>
   */
  SubtitleTemplateId?: number
  /**
   * <p>是否智能降码，1 表示智能降码。</p>
   */
  AudienceDrivenTranscode?: number
  /**
   * <p>智能降码人数阈值，当 AudienceDrivenTranscode = 1 时生效。  取值范围：[100, 1000000]。</p>
   */
  AudienceThreshold?: number
  /**
   * <p>音频采样率</p><p>单位：Hz</p><p>仅支持枚举值 44100、48000，0表示不配置该项</p>
   */
  AudioSampleRate?: number
  /**
   * <p>音频声道：1/2</p><p>单位：路</p>
   */
  AudioChannels?: number
  /**
   * <p>是否透传 SEI 信息</p><p>0=否，1=是</p>
   */
  PassthroughSEI?: number
  /**
   * <p>无人观看时停止时长阈值</p><p>单位：秒</p><p>范围为15 ~ 86400，0表示不配置该项；只支持普通转码跟极速高清模版  自适应码率模版不支持转码停止时长。</p>
   */
  IdleStopTime?: number
  /**
   * <p>视频码率上限：101 ~ 2000kbps，0表示不配置该项</p><p>单位：kbps</p>
   */
  MaxVideoBitrate?: number
}

/**
 * DeleteLivePadRule返回参数结构体
 */
export interface DeleteLivePadRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveRecordTemplate请求参数结构体
 */
export interface DescribeLiveRecordTemplateRequest {
  /**
   * [DescribeLiveRecordTemplates](/document/product/267/32609)接口获取到的模板 ID。
   */
  TemplateId: number
}

/**
 * DescribeLiveSmartEraseRules请求参数结构体
 */
export type DescribeLiveSmartEraseRulesRequest = null

/**
 * CreateLiveTranscodeTemplate请求参数结构体
 */
export interface CreateLiveTranscodeTemplateRequest {
  /**
   * <p>模板名称，例： 900p 仅支持字母和数字的组合。<br>长度限制：<br>  标准转码：1-10个字符<br>  极速高清转码：3-10个字符</p>
   */
  TemplateName: string
  /**
   * <p>视频码率。范围：0kbps - 8000kbps。<br>0为保持原始码率。<br>注: 转码模板有码率唯一要求，最终保存的码率可能与输入码率有所差别。</p>
   */
  VideoBitrate: number
  /**
   * <p>音频编码。默认为自动适配</p>
   */
  Acodec?: string
  /**
   * <p>音频码率，默认0。<br>范围：0-500。</p>
   */
  AudioBitrate?: number
  /**
   * <p>视频编码：h264/h265/origin，默认origin。</p><p>origin: 保持原始编码格式</p>
   */
  Vcodec?: string
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>是否保留视频，0：否，1：是。默认1。</p>
   */
  NeedVideo?: number
  /**
   * <p>宽，默认0。<br>范围[0-3000]<br>数值必须是2的倍数，0是原始宽度</p>
   */
  Width?: number
  /**
   * <p>是否保留音频，0：否，1：是。默认1。</p>
   */
  NeedAudio?: number
  /**
   * <p>高，默认0。<br>范围[0-3000]<br>数值必须是2的倍数，0是原始高度。<br>极速高清模板（AiTransCode = 1 的时候）必须传。</p>
   */
  Height?: number
  /**
   * <p>帧率，默认0。<br>范围0-60fps</p>
   */
  Fps?: number
  /**
   * <p>关键帧间隔，单位：秒。<br>默认原始的间隔<br>范围1-6</p>
   */
  Gop?: number
  /**
   * <p>旋转角度，默认0。<br>可取值：0，90，180，270</p>
   */
  Rotate?: number
  /**
   * <p>编码质量：<br>baseline/main/high。默认baseline</p>
   */
  Profile?: string
  /**
   * <p>当设置的码率&gt;原始码率时，是否以原始码率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  BitrateToOrig?: number
  /**
   * <p>当设置的高度&gt;原始高度时，是否以原始高度为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  HeightToOrig?: number
  /**
   * <p>当设置的帧率&gt;原始帧率时，是否以原始帧率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  FpsToOrig?: number
  /**
   * <p>是否是极速高清模板，0：否，1：是。默认0。</p>
   */
  AiTransCode?: number
  /**
   * <p>极速高清视频码率压缩比。<br>极速高清目标码率=VideoBitrate * (1-AdaptBitratePercent)</p><p>取值范围：0.0 到 0.5<br>智能降码：0.5 到 0.9。</p>
   */
  AdaptBitratePercent?: number
  /**
   * <p>是否以短边作为高度，0：否，1：是。默认0。</p>
   */
  ShortEdgeAsHeight?: number
  /**
   * <p>DRM 加密类型，可选值：fairplay、normalaes、widevine。<br>不传递或者为空字符串，清空之前的DRM配置。</p>
   */
  DRMType?: string
  /**
   * <p>DRM 加密项，可选值：AUDIO、SD、HD、UHD1、UHD2，后四个为一组，同组中的内容只能选一个。<br>不传递或者为空字符串，清空之前的DRM配置。</p>
   */
  DRMTracks?: string
  /**
   * <p>是否创建自适应码率，默认值 0。<br>0：否。<br>1：是。</p>
   */
  IsAdaptiveBitRate?: number
  /**
   * <p>自适应码率，子转码模板信息，当 IsAdaptiveBitRate 为 1 时有效。</p>
   */
  AdaptiveChildren?: Array<ChildTemplateInfo>
  /**
   * <p>HLS 分片类型。<br>可选值：ts、fmp4、空字符串。<br>注：编码方式为 H.265 时生效；非 H.265 时可将该字段设置为空字符串。</p>
   */
  HlsContainerFormat?: string
  /**
   * <p>编码标签。<br>可选值：hvc1、hev1、空字符串。<br>注：HLS 分片类型选择 fmp4 时生效；非 fmp4 时可将该字段设置为空字符串。</p>
   */
  HlsMp4VideoCodecTag?: string
  /**
   * <p>人脸模糊功能。<br>0 或不传：关闭。<br>1：开启。</p>
   */
  OpenFaceBlur?: number
  /**
   * <p>响度。</p>
   */
  Loudness?: number
  /**
   * <p>直播字幕模板 Id 。</p>
   */
  SubtitleTemplateId?: number
  /**
   * <p>是否智能降码，1 表示智能降码。如果设置了智能降码，AiTransCode  = 1、Height = 0、VideoBitrate = 0、AdaptBitratePercent、AudienceThreshold 必须传递。</p>
   */
  AudienceDrivenTranscode?: number
  /**
   * <p>智能降码人数阈值，当 AudienceDrivenTranscode = 1 时需要传递。</p><p>取值范围：[100, 1000000]</p>
   */
  AudienceThreshold?: number
  /**
   * <p>音频采样率，控制音频采样频率</p><p>单位：Hz</p><p>仅支持枚举值 44100、48000，0表示不配置该项</p>
   */
  AudioSampleRate?: number
  /**
   * <p>音频声道数</p><p>单位：路</p><p>1=单声道，2=双声道</p>
   */
  AudioChannels?: number
  /**
   * <p>是否透传 SEI 信息    </p><p>0=否，1=是</p>
   */
  PassthroughSEI?: number
  /**
   * <p>无人观看时停止时长阈值</p><p>单位：秒</p><p>取之范围为15 ~ 86400，0表示不配置该项；只支持普通转码跟极速高清模版  自适应码率模版不支持转码停止时长。</p>
   */
  IdleStopTime?: number
  /**
   * <p>视频码率上限</p><p>取值范围：[101, 2000]</p><p>单位：kbps</p>
   */
  MaxVideoBitrate?: number
}

/**
 * 媒体处理结果，包含智能语音识别、智能文字识别结果
 */
export interface MPSResult {
  /**
   * 智能语音识别结果。
   */
  AiAsrResults?: Array<string>
  /**
   * 智能文字识别结果。
   */
  AiOcrResults?: Array<string>
  /**
   * 内容质检结果。
   */
  StreamQuaCtrlResults?: Array<string>
}

/**
 * DescribeLiveTimeShiftTemplates返回参数结构体
 */
export interface DescribeLiveTimeShiftTemplatesResponse {
  /**
   * 直播时移模板信息。
   */
  Templates?: Array<TimeShiftTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveAvatarRooms请求参数结构体
 */
export interface DescribeLiveAvatarRoomsRequest {
  /**
   * 数字人直播间 ID。
   */
  RoomId?: string
  /**
   * 数字人直播间名称。
   */
  Name?: string
  /**
   * 分页查询的页数。
   */
  PageIndex?: number
  /**
   * 分页查询的每页个数。
   */
  PageSize?: number
}

/**
 * 播放鉴权key信息。
 */
export interface PlayAuthKeyInfo {
  /**
   * 域名。
   */
  DomainName?: string
  /**
   * 是否启用:
0: 关闭。
1: 启用。
   */
  Enable?: number
  /**
   * 鉴权 Key。
   */
  AuthKey?: string
  /**
   * 有效时间，单位：秒。
   */
  AuthDelta?: number
  /**
   * 鉴权 BackKey。
   */
  AuthBackKey?: string
}

/**
 * ModifyLiveStreamMonitor返回参数结构体
 */
export interface ModifyLiveStreamMonitorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditTemplate请求参数结构体
 */
export interface DescribeAuditTemplateRequest {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId: number
}

/**
 * ForbidLiveDomain返回参数结构体
 */
export interface ForbidLiveDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRecordTask请求参数结构体
 */
export interface CreateRecordTaskRequest {
  /**
   * <p>流名称。</p>
   */
  StreamName: string
  /**
   * <p>推流域名。</p>
   */
  DomainName: string
  /**
   * <p>推流路径。</p>
   */
  AppName: string
  /**
   * <p>录制任务结束时间，Unix时间戳。设置时间必须大于StartTime及当前时间，且小于当前时间+7天。</p>
   */
  EndTime: number
  /**
   * <p>录制任务开始时间，Unix时间戳。如果不填表示立即启动录制。EndTime - StartTime不能超过24小时。</p>
   */
  StartTime?: number
  /**
   * <p>推流类型，默认0。取值：<br>0-直播推流。<br>1-合成流，即 A+B=C 类型混流。</p>
   */
  StreamType?: number
  /**
   * <p>录制模板ID，CreateLiveRecordTemplate 返回值。如果不填或者传入错误ID，则默认录制 HLS 格式、永久存储至 VOD 主应用下。<br>示例值：0。</p>
   */
  TemplateId?: number
  /**
   * <p>扩展字段，暂无定义。默认为空。</p>
   */
  Extension?: string
}

/**
 * ModifyAuditTemplate返回参数结构体
 */
export interface ModifyAuditTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 规则信息
 */
export interface CallBackRuleInfo {
  /**
   * 规则创建时间。
注：此字段为北京时间（UTC+8时区）。
   */
  CreateTime?: string
  /**
   * 规则更新时间。
注：此字段为北京时间（UTC+8时区）。
   */
  UpdateTime?: string
  /**
   * 模板 ID。
   */
  TemplateId?: number
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
}

/**
 * DescribeLivePadTemplate返回参数结构体
 */
export interface DescribeLivePadTemplateResponse {
  /**
   * 直播垫片模板信息。
   */
  Template?: PadTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditTemplates返回参数结构体
 */
export interface DescribeAuditTemplatesResponse {
  /**
   * <p>审核模板列表。</p>
   */
  AuditTemplates?: Array<AuditTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeLiveStream请求参数结构体
 */
export interface ResumeLiveStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  DomainName: string
  /**
   * 流名称。
   */
  StreamName: string
}

/**
 * DescribeBillBandwidthAndFluxList返回参数结构体
 */
export interface DescribeBillBandwidthAndFluxListResponse {
  /**
   * 峰值带宽所在时间点，接口返回支持两种时间格式(与接口请求传递的时间格式一致)：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  PeakBandwidthTime?: string
  /**
   * 峰值带宽，单位是Mbps。
   */
  PeakBandwidth?: number
  /**
   * 95峰值带宽所在时间点，接口返回支持两种时间格式(与接口请求传递的时间格式一致)：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  P95PeakBandwidthTime?: string
  /**
   * 95峰值带宽，单位是Mbps。
   */
  P95PeakBandwidth?: number
  /**
   * 总流量，单位是MB。
   */
  SumFlux?: number
  /**
   * 明细数据信息。
   */
  DataInfoList?: Array<BillDataInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveDomainPlayInfoList返回参数结构体
 */
export interface DescribeLiveDomainPlayInfoListResponse {
  /**
   * 数据时间，格式为yyyy-mm-dd HH:MM:SS。
   */
  Time?: string
  /**
   * 实时总带宽。
   */
  TotalBandwidth?: number
  /**
   * 实时总流量。
   */
  TotalFlux?: number
  /**
   * 总请求数。
   */
  TotalRequest?: number
  /**
   * 实时总连接数。
   */
  TotalOnline?: number
  /**
   * 分域名的数据情况。
   */
  DomainInfoList?: Array<DomainInfoList>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBackupStreamList返回参数结构体
 */
export interface DescribeBackupStreamListResponse {
  /**
   * 主备流分组信息列表。
   */
  StreamInfoList?: Array<BackupStreamGroupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePullStreamTasks请求参数结构体
 */
export interface DescribeLivePullStreamTasksRequest {
  /**
   * 任务 ID。 
来源：调用 CreateLivePullStreamTask 接口时返回。
不填默认查询所有任务，按更新时间倒序排序。
   */
  TaskId?: string
  /**
   * 取得第几页，默认值：1。
   */
  PageNum?: number
  /**
   * 分页大小，默认值：10。
取值范围：1~20 之前的任意整数。
   */
  PageSize?: number
  /**
   * 使用指定任务 ID 查询任务信息。
注意：仅供使用指定 ID 创建的任务查询。
   */
  SpecifyTaskId?: string
}

/**
 * DeleteLiveStreamMonitor返回参数结构体
 */
export interface DeleteLiveStreamMonitorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveCallbackTemplate请求参数结构体
 */
export interface DeleteLiveCallbackTemplateRequest {
  /**
   * 模板 ID。
1. 在创建回调模板接口 [CreateLiveCallbackTemplate](/document/product/267/32637) 调用的返回值中获取模板 ID。
2. 可以从接口 [DescribeLiveCallbackTemplates](/document/product/267/32632) 查询已经创建的过的模板列表。
   */
  TemplateId: number
}

/**
 * DescribeLiveAvatarCloneFigureList请求参数结构体
 */
export interface DescribeLiveAvatarCloneFigureListRequest {
  /**
   * <p>待查询的克隆形象的TaskId</p>
   */
  TaskId?: string
  /**
   * <p>根据状态查询克隆形象</p><p>枚举值：</p><ul><li>SUBMITTING： 已受理</li><li>CHECKING： 检查中</li><li>QUEUE： 排队中</li><li>MAKING： 训练中</li><li>CONFIRMING： 效果确认</li><li>SUCCESS： 成功</li><li>FAIL： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>期望返回克隆形象的个数（最多20个）</p>
   */
  Limit?: string
  /**
   * <p>期望返回克隆形象的起始偏移位置（默认为0）</p>
   */
  Offset?: string
}

/**
 * ModifyCasterInputInfo请求参数结构体
 */
export interface ModifyCasterInputInfoRequest {
  /**
   * <p>导播台ID。</p>
   */
  CasterId: number
  /**
   * <p>修改的导播台输入源信息</p>
   */
  InputInfo: CasterInputInfo
}

/**
 * DescribeCasterOutputInfos请求参数结构体
 */
export interface DescribeCasterOutputInfosRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * 拉流转推任务的时长分布信息
 */
export interface TaskDurationInfo {
  /**
   * 拉流转推任务的时间点
   */
  Time?: string
  /**
   * 拉流转推任务的时长，单位为分钟
   */
  Duration?: number
  /**
   * 拉流转推任务的时长，单位为秒
   */
  DurationSecond?: number
}

/**
 * CreateLiveCallbackTemplate返回参数结构体
 */
export interface CreateLiveCallbackTemplateResponse {
  /**
   * 模板ID。
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveCallbackTemplate请求参数结构体
 */
export interface DescribeLiveCallbackTemplateRequest {
  /**
   * 模板 ID。
1. 在创建回调模板接口 [CreateLiveCallbackTemplate](/document/product/267/32637) 调用的返回值中获取模板 ID。
2. 可以从接口 [DescribeLiveCallbackTemplates](/document/product/267/32632) 查询已经创建的过的模板列表。
   */
  TemplateId: number
}

/**
 * DescribeLiveCloudEffectConfig返回参数结构体
 */
export interface DescribeLiveCloudEffectConfigResponse {
  /**
   * <p>模板生礼物的模板信息列表。</p>
   */
  EffectTemplateList?: Array<CloudEffectTemplateInfo>
  /**
   * <p>惩罚特效模板信息列表。</p>
   */
  PunishmentEffectTemplateList?: Array<CloudEffectTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveStreamMonitor请求参数结构体
 */
export interface CreateLiveStreamMonitorRequest {
  /**
   * 监播任务的输出信息。
   */
  OutputInfo: LiveStreamMonitorOutputInfo
  /**
   * 待监播的输入流信息列表。
   */
  InputList: Array<LiveStreamMonitorInputInfo>
  /**
   * 监播任务名称。字段长度小于128字节（一个汉字两个字节）。
   */
  MonitorName?: string
  /**
   * 监播事件通知策略。
不填默认为没有任何通知。
   */
  NotifyPolicy?: LiveStreamMonitorNotifyPolicy
  /**
   * 智能语音识别语种设置：
0 关闭 1 中文 2 英文 3 日文 4 韩文。
   */
  AsrLanguage?: number
  /**
   * 智能文字识别语种设置：
0 关闭 1 中、英文。
   */
  OcrLanguage?: number
  /**
   * 智能语音识别的输入列表，若开启语音识别则必填。
（第1条输入流index为1）
   */
  AiAsrInputIndexList?: Array<number | bigint>
  /**
   * 智能文字识别的输入列表，若开启文字识别则必填。
（第1条输入流index为1）
   */
  AiOcrInputIndexList?: Array<number | bigint>
  /**
   * 是否开启断流检测。
   */
  CheckStreamBroken?: number
  /**
   * 是否开启低帧率检测。
   */
  CheckStreamLowFrameRate?: number
  /**
   * 是否存储监播事件到监播报告，以及是否允许查询监播报告。
   */
  AllowMonitorReport?: number
  /**
   * 是否开启格式诊断。
   */
  AiFormatDiagnose?: number
  /**
   * 是否开启内容质检。
   */
  AiQualityControl?: number
  /**
   * 导播台监播对应的导播台场次id。
   */
  CasterId?: string
  /**
   * 拉流转推监播任务对应的拉流转推场次id
   */
  PullPushTaskId?: string
}

/**
 * CreateLiveRecordRule返回参数结构体
 */
export interface CreateLiveRecordRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeTemplate请求参数结构体
 */
export interface DescribeLiveTranscodeTemplateRequest {
  /**
   * 模板 ID。
注意：在创建转码模板接口 [CreateLiveTranscodeTemplate](/document/product/267/32646) 调用的返回值中获取模板 ID。
   */
  TemplateId: number
}

/**
 * GenerateLiveAvatarScriptBroadcast请求参数结构体
 */
export interface GenerateLiveAvatarScriptBroadcastRequest {
  /**
   * 数字人直播间 ID。
   */
  RoomId: string
  /**
   * 话术 ID。
   */
  ScriptId: string
  /**
   * 音色 Key。如果不填，则默认使用数字人直播已经保存的音色。
   */
  TimbreKey?: string
  /**
   * 语速（1.0为正常语速，范围[0.6-2.5]，值为0.6时播报语速最慢，值为2.5时播报语速最快。不传默认使用数字人直播间已设置的语速。
   */
  SpeechSpeed?: number
  /**
   * 音量大小，范围[0，10]，对应音量大小。默认为5，代表正常音量，值越大音量越高。不传使用数字人直播已设置的音量。
   */
  SpeechVolume?: number
}

/**
 * CreateLiveWatermarkRule请求参数结构体
 */
export interface CreateLiveWatermarkRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为live。
   */
  AppName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 水印Id，即调用[AddLiveWatermark](/document/product/267/30154)接口返回的WatermarkId。
   */
  TemplateId: number
}

/**
 * DescribeAuditTemplate返回参数结构体
 */
export interface DescribeAuditTemplateResponse {
  /**
   * <p>审核模板。</p>
   */
  AuditTemplate?: AuditTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRecordTask请求参数结构体
 */
export interface DeleteRecordTaskRequest {
  /**
   * 任务ID，CreateRecordTask返回。删除TaskId指定的录制任务。
   */
  TaskId: string
}

/**
 * 数字人声音信息。
 */
export interface AvatarTimbreInfo {
  /**
   * 音色 Key。
   */
  TimbreKey?: string
  /**
   * 音色名称。
   */
  TimbreName?: string
  /**
   * 音色描述。
   */
  TimbreDesc?: string
  /**
   * 音色试听样例 URL。
   */
  TimbreSample?: string
  /**
   * 音色性别，male:男音，femal:女音。
   */
  TimbreGender?: string
}

/**
 * DescribeStreamDayPlayInfoList返回参数结构体
 */
export interface DescribeStreamDayPlayInfoListResponse {
  /**
   * 播放数据信息列表。
   */
  DataInfoList?: Array<PlayDataInfoByStream>
  /**
   * 总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 当前数据所处页码。
   */
  PageNum?: number
  /**
   * 每页个数。
   */
  PageSize?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopLiveSubtitle返回参数结构体
 */
export interface StopLiveSubtitleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSceneVideoTask请求参数结构体
 */
export interface CreateSceneVideoTaskRequest {
  /**
   * <p>模型名称。</p>
   */
  ModelName?: string
  /**
   * <p>模型版本号。</p>
   */
  ModelVersion?: string
  /**
   * <p>场景化类型。</p><p>枚举值：</p><ul><li>template_effect： 模板特效。</li></ul>
   */
  SceneType?: string
  /**
   * <p>输入的Prompt。避免出现违规词汇，审核会进行拦截。</p>
   */
  Prompt?: string
  /**
   * <p>指定输出的视频时长。</p><p>部分场景不支持指定时长。</p>
   */
  Duration?: number
  /**
   * <p>输入的首帧参考图片Url。需外网可访问。</p>
   */
  ImageUrl?: string
  /**
   * <p>输入的尾帧参考图片Url。</p>
   */
  LastImageUrl?: string
  /**
   * <p>多图参考生视频时，通过该参数指定多张参考图。</p>
   */
  ImageInfos?: Array<SceneVideoReferenceImageInfo>
  /**
   * <p>视频编辑时，指定参考视频信息。</p>
   */
  VideoInfos?: Array<SceneVideoReferenceVideoInfo>
  /**
   * <p>常规扩展参数。</p>
   */
  ExtraParameters?: SceneVideoExtraParam
  /**
   * <p>模型扩展参数，用于透传到模型侧。</p>
   */
  AdditionalParameters?: string
  /**
   * <p>输出结果存储到私有cos，需授权响应角色权限。</p>
   */
  StoreCosParam?: SceneStoreCosParam
  /**
   * <p>操作者名称。</p>
   */
  Operator?: string
}

/**
 * DeleteLivePadRule请求参数结构体
 */
export interface DeleteLivePadRuleRequest {
  /**
   * 推流域名。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  AppName: string
  /**
   * 流名称。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  StreamName: string
  /**
   * 直播垫片模板id。
   */
  TemplateId: number
}

/**
 * CreateLiveSnapshotRule返回参数结构体
 */
export interface CreateLiveSnapshotRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamEventList返回参数结构体
 */
export interface DescribeLiveStreamEventListResponse {
  /**
   * 推断流事件列表。
   */
  EventList?: Array<StreamEventInfo>
  /**
   * 分页的页码。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 符合条件的总个数。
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
 * DescribeStreamPackageRemuxStatistics返回参数结构体
 */
export interface DescribeStreamPackageRemuxStatisticsResponse {
  /**
   * <p>封装用量数据</p>
   */
  DataInfoList?: Array<RemuxStatisticsDataInfo>
  /**
   * <p>封装总用量</p>
   */
  TotalRemux?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeTotalInfo请求参数结构体
 */
export interface DescribeLiveTranscodeTotalInfoRequest {
  /**
   * <p>开始时间，支持最近三个月的数据查询，起始时间和结束时间跨度不能超过三个月。接口查询支持两种时间格式：1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 <a href="https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F">ISO 日期格式说明</a>2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。</p>
   */
  StartTime: string
  /**
   * <p>结束时间，支持最近三个月的数据查询，起始时间和结束时间跨度不能超过三个月。接口查询支持两种时间格式：1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 <a href="https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F">ISO 日期格式说明</a>2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。</p>
   */
  EndTime: string
  /**
   * <p>推流域名列表，若不填，表示查询所有域名总体数据。指定域名时返回1小时粒度数据。</p>
   */
  PushDomains?: Array<string>
  /**
   * <p>可选值：Mainland：查询中国大陆（境内）数据，Oversea：则查询国际/港澳台（境外）数据，默认：查询全球地区（境内+境外）的数据。</p>
   */
  MainlandOrOversea?: string
}

/**
 * DescribeCustomDictTemplate返回参数结构体
 */
export interface DescribeCustomDictTemplateResponse {
  /**
   * <p>字幕模板。</p>
   */
  CustomDictTemplate?: HotWordsTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 通用混流输入裁剪参数。
 */
export interface CommonMixCropParams {
  /**
   * 裁剪的宽度。取值范围[0，2000]。
   */
  CropWidth?: number
  /**
   * 裁剪的高度。取值范围[0，2000]。
   */
  CropHeight?: number
  /**
   * 裁剪的起始X坐标。取值范围[0，2000]。
   */
  CropStartLocationX?: number
  /**
   * 裁剪的起始Y坐标。取值范围[0，2000]。
   */
  CropStartLocationY?: number
}

/**
 * DescribeLivePushAuthKey请求参数结构体
 */
export interface DescribeLivePushAuthKeyRequest {
  /**
   * 推流域名。
   */
  DomainName: string
}

/**
 * DescribeLiveStreamMonitorList请求参数结构体
 */
export interface DescribeLiveStreamMonitorListRequest {
  /**
   * 查询列表时的起始偏移。
   */
  Index: number
  /**
   * 本次查询的记录个数。最小值为1。
   */
  Count: number
}

/**
 * DescribeCasterEmergencyStatus返回参数结构体
 */
export interface DescribeCasterEmergencyStatusResponse {
  /**
   * 备播状态，范围[0,1,2]
0. 正常直播状态
1. 备播状态
2. 备播切换正常直播中，在配置了延播时长时出现
   */
  EmergencyStatus?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterTransitionTypes返回参数结构体
 */
export interface DescribeCasterTransitionTypesResponse {
  /**
   * 转场信息列表
   */
  TransitionTypes?: Array<TransitionTypeInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartLiveAvatarRoom返回参数结构体
 */
export interface StartLiveAvatarRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestartLivePullStreamTask返回参数结构体
 */
export interface RestartLivePullStreamTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCaster请求参数结构体
 */
export interface CreateCasterRequest {
  /**
   * <p>导播台名称</p>
   */
  CasterName?: string
  /**
   * <p>导播台的描述<br>最大允许长度256</p>
   */
  Description?: string
  /**
   * <p>导播台的过期时间戳。值为-1或unix时间戳。<br>默认值为-1。<br>当值为-1时，表示该导播台永不过期。<br>当值为正常unix时间戳时，导播台将在该时间过期。<br>导播台过期后，预监与主监画面将自动停止，转推自动停止。<br>点播、直播url将停止转拉，推流url需自行停止推流。</p>
   */
  ExpireTime?: number
  /**
   * <p>导播台延时播放时间，单位为秒。<br>默认为0，最大支持300秒</p>
   */
  DelayTime?: number
  /**
   * <p>导播台转场类型。<br>默认为空。<br>允许使用通过DescribeCasterTransitionTypes接口中查询到的转场类型。</p>
   */
  TransitionType?: string
  /**
   * <p>导播台主监输出的宽度，单位为像素。<br>默认为1280，最大允许4096。</p>
   */
  PgmWidth?: number
  /**
   * <p>导播台主监输出的高度，单位为像素。<br>默认为720，最大允许2160。</p>
   */
  PgmHeight?: number
  /**
   * <p>导播台主监输出的帧率。<br>默认为0，表示随源输出。<br>最大支持60。</p>
   */
  PgmFps?: number
  /**
   * <p>导播台主监输出的码率，单位为kbps。<br>默认为0，表示随源的码率输出。<br>最大允许10000kbps。</p>
   */
  PgmBitRate?: number
  /**
   * <p>导播台的计费类型。<br>0 通用型<br>1 播单型。<br>注： 本参数暂无作用。</p>
   */
  FeeType?: number
  /**
   * <p>导播台主监输出的音频码率，单位为kbps。<br>可选项：[0, 128, 192, 256]<br>默认值为0，表示随源的音频码率输出。</p>
   */
  PgmAudioBitRate?: number
  /**
   * <p>导播台主监输出的编码方式</p><p>枚举值：</p><ul><li>h264： h264编码</li><li>h265： h265编码</li></ul><p>默认值：h264</p>
   */
  PgmVcodec?: string
}

/**
 * AddCasterOutputInfo请求参数结构体
 */
export interface AddCasterOutputInfoRequest {
  /**
   * 导播台ID
   */
  CasterId: number
  /**
   * 导播台推流参数信息。
   */
  OutputInfo: CasterOutputInfo
}

/**
 * DescribeUploadStreamNums返回参数结构体
 */
export interface DescribeUploadStreamNumsResponse {
  /**
   * 明细数据信息
   */
  DataInfoList?: Array<ConcurrentRecordStreamNum>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterOutputInfos返回参数结构体
 */
export interface DescribeCasterOutputInfosResponse {
  /**
   * 导播台的推流信息列表。
   */
  OutputInfos?: Array<CasterOutputInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveTranscodeTemplate返回参数结构体
 */
export interface DeleteLiveTranscodeTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartLiveStreamMonitor返回参数结构体
 */
export interface StartLiveStreamMonitorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditRule返回参数结构体
 */
export interface CreateAuditRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateScreenshotTask返回参数结构体
 */
export interface CreateScreenshotTaskResponse {
  /**
   * 任务ID，全局唯一标识截图任务。返回TaskId字段说明截图任务创建成功。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveCallbackRule返回参数结构体
 */
export interface DeleteLiveCallbackRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamPublishedList请求参数结构体
 */
export interface DescribeLiveStreamPublishedListRequest {
  /**
   * 您的推流域名。
   */
  DomainName: string
  /**
   * 结束时间。UTC 格式，例如：2016-06-30T19:00:00Z。不超过当前时间。注意：EndTime和StartTime相差不可超过1个月。
   */
  EndTime: string
  /**
   * 起始时间。 UTC 格式，例如：2016-06-29T19:00:00Z。最长支持查询2个月内数据。
   */
  StartTime: string
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。不支持模糊匹配。
   */
  AppName?: string
  /**
   * 取得第几页。
默认值：1。
   */
  PageNum?: number
  /**
   * 分页大小。
最大值：100。
取值范围：10~100 之前的任意整数。
默认值：10。
   */
  PageSize?: number
  /**
   * 流名称，支持模糊匹配。
   */
  StreamName?: string
}

/**
 * DescribeCasterDisplayInfo请求参数结构体
 */
export interface DescribeCasterDisplayInfoRequest {
  /**
   * 导播台ID
   */
  CasterId: number
}

/**
 * ModifyCustomDictTemplate请求参数结构体
 */
export interface ModifyCustomDictTemplateRequest {
  /**
   * <p>直播字幕模板。</p>
   */
  CustomDictTemplate: HotWordsTemplate
}

/**
 * ModifyOriginStreamInfo请求参数结构体
 */
export interface ModifyOriginStreamInfoRequest {
  /**
   * <p>域名。</p>
   */
  DomainName: string
  /**
   * <p>源站播放协议，可取值：rtmp、flv、hls、dash、hls|dash、customization。</p>
   */
  OriginStreamPlayType: string
  /**
   * <p>播放协议，可取值：rtmp、flv、hls、dash、hls|dash、customization。<br>自定义回源协议填写 customization。</p>
   */
  CdnStreamPlayType: Array<string>
  /**
   * <p>原站类型：<br>1 =&gt; 直播原站。<br>2 =&gt; mediaPackage。</p>
   */
  OriginStreamType: number
  /**
   * <p>原站地址信息，每项用冒号分割域名（ip）、端口信息。<br>端口为空也要带上分号，表示取默认端口。<br>自定义回源协议填写 customization。</p>
   */
  OriginAddress: Array<string>
  /**
   * <p>原站地址类型：<br>1 =&gt; IP 类型。<br>2 =&gt; 域名类型。</p>
   */
  OriginAddressType: number
  /**
   * <p>自定义名称</p>
   */
  CustomerName?: string
  /**
   * <p>原站 host。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  OriginHost?: string
  /**
   * <p>超时时间，单位 ms，取值范围：1 ～ 60000，默认值：10000。</p>
   */
  OriginTimeout?: number
  /**
   * <p>重试次数，单位 次，取值范围：1 ～ 10，默认值：10。</p>
   */
  OriginRetryTimes?: number
  /**
   * <p>是否透传 http 头信息，可取值：on、off。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  PassThroughHttpHeader?: string
  /**
   * <p>是否透传相应，可取值：on、off。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  PassThroughResponse?: string
  /**
   * <p>是否透传参数，可取值：on、off。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  PassThroughParam?: string
  /**
   * <p>索引缓存，单位 ms，取值范围：1 ～ 60000，默认值：10000。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  IndexerCache?: number
  /**
   * <p>分片缓存，单位 ms，取值范围：1 ～ 60000，默认值：10000。<br>当原站播放协议为 hls 时，传递该字段才会生效。</p>
   */
  FragmentCache?: number
  /**
   * <p>分片数，单位 个，取值范围：1 ～ 10，默认值：3。</p>
   */
  HlsPlayFragmentCount?: number
  /**
   * <p>分片时长，单位 ms，取值范围：1 ～ 10000，默认值：3000。</p>
   */
  HlsPlayFragmentDuration?: number
  /**
   * <p>时间戳修正，可取值：on、off，默认值：off。<br>当原站播放协议为 rtmp、flv 时，传递该字段才会生效。</p>
   */
  TimeJitter?: string
  /**
   * <p>https 回源，可取值：on、off，默认值：off。<br>当原站播放协议为flv、hls时，传递此字段才会生效。</p>
   */
  UsingHttps?: string
  /**
   * <p>遵循原站，可取值：on、off，默认值：off。<br>当原站播放协议为hls时，传递此字段才会生效。</p>
   */
  CacheFollowOrigin?: string
  /**
   * <p>状态码缓存，数组元素格式：<br>cacheKey:interval<br>cacheKey 可取值：cache_400_sec、cache_403_sec、cache_404_sec、cache_405_sec、cache_500_sec、cache_503_sec、cache_504_sec。<br>interval 单位 ms。<br>当原站播放协议为hls时，传递此字段才会生效。</p>
   */
  CacheStatusCode?: Array<string>
  /**
   * <p>url改写， 格式为： url1&lt;|&gt;url2; 其中，&lt;|&gt; 为分隔符。<br>url1、url2 长度限制100，不可包含特殊字符。<br>当原站播放协议为hls时，传递此字段才会生效。</p>
   */
  UrlReplaceRules?: Array<string>
  /**
   * <p>options 支持，可取值：on、off，默认值：off。<br>当原站播放协议为hls时，传递此字段才会生效。</p>
   */
  OptionsRequest?: string
  /**
   * <p>follow 301/302，可取值：on、off，默认值：off。<br>当原站播放协议为hls时，传递此字段才会生效。</p>
   */
  FollowRedirect?: string
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置索引缓存保留指定参数列表，最多支持 30 组，每个参数小于等于 20 字符。</p>
   */
  IndexerKeepParam?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置分片缓存保留指定参数列表，最多支持 30 组，每个参数小于等于 20 字符。</p>
   */
  FragmentKeepParam?: Array<string>
  /**
   * <p>当 OriginStreamType = 2 时有效，表示 mediapackage 具体类型：<br>media_package =&gt; 仅配置普通频道。<br>media_package_pure_ad =&gt; 仅配置广告。<br>media_package_mix_ad =&gt; 同时配置普通频道和广告。<br>注意：配置时候，优先使用 media_package。和 MediaPackageChannelTypes 字段配合使用。</p>
   */
  MediaPackageType?: string
  /**
   * <p>当 OriginStreamType = 2 且 MediaPackageType = media_package 时有效，表示 mediapackage 频道类型，可组合如下值：normal（频道）、ssai（广告）、linear_assembly（线性组装）。</p>
   */
  MediaPackageChannelTypes?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置索引自定义 header，最大支持 10 组，每一组参数、取值用空格分开，允许字符规则如下：<br>头部参数：由大小写字母、数字及-组成，长度支持1 ～100个字符，黑名单：Host、Connection、Content-Length、Range。<br>头部取值：不支持中文、不支持以$开头，长度支持1 ～ 100个字符，不允许有空格。</p>
   */
  IndexerHeader?: Array<string>
  /**
   * <p>当 OriginStreamPlayType 为 hls 时生效，设置分片自定义 header，最大支持 10 组，每一组参数、取值用空格分开，允许字符规则如下：<br>头部参数：由大小写字母、数字及-组成，长度支持1 ～100个字符，黑名单：Host、Connection、Content-Length、Range。<br>头部取值：不支持中文、不支持以$开头，长度支持1 ～ 100个字符，不允许有空格。</p>
   */
  FragmentHeader?: Array<string>
  /**
   * <p>自定义回源规则列表，当 OriginStreamPlayType 为 customization 时候生效。</p>
   */
  CustomizationRules?: Array<OriginStreamCustomizationRule>
  /**
   * <p>缓存格式规则。<br>0：默认格式。<br>1：云直播源站格式。<br>当 OriginStreamPlayType 为 customization 时候生效。</p>
   */
  CacheFormatRule?: number
}

/**
 * DescribeStreamPackageRemuxStatistics请求参数结构体
 */
export interface DescribeStreamPackageRemuxStatisticsRequest {
  /**
   * <p>查询起始时间，RFC3339 格式，如 2026-08-24T00:00:00+08:00</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，RFC3339 格式，如 2026-08-24T00:00:00+08:00；必须晚于 StartTime</p>
   */
  EndTime?: string
  /**
   * <p>频道ID列表，不传则查全部频道</p>
   */
  ChannelIds?: Array<string>
  /**
   * <p>维度，false(默认): summary 汇总模式；true: detail 明细模式（按时间拆分），当为false时粒度不生效</p>
   */
  Dimension?: boolean
  /**
   * <p>时间粒度（分钟），支持5（默认）/ 60 / 1440</p>
   */
  Granularity?: number
}

/**
 * 推流鉴权key信息。
 */
export interface PushAuthKeyInfo {
  /**
   * 域名。
   */
  DomainName?: string
  /**
   * 是否启用，0：关闭，1：启用。
   */
  Enable?: number
  /**
   * 主鉴权 Key。
   */
  MasterAuthKey?: string
  /**
   * 备鉴权 Key。
   */
  BackupAuthKey?: string
  /**
   * 有效时间，单位：秒。
   */
  AuthDelta?: number
}

/**
 * CreateCasterInputPushUrl返回参数结构体
 */
export interface CreateCasterInputPushUrlResponse {
  /**
   * 生成可使用的推流地址。
   */
  PushUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePlayAuthKey请求参数结构体
 */
export interface DescribeLivePlayAuthKeyRequest {
  /**
   * 域名。
   */
  DomainName: string
}

/**
 * SwitchAvatarEditingScene请求参数结构体
 */
export interface SwitchAvatarEditingSceneRequest {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>支持的编辑类型</p><p>枚举值：</p><ul><li>style_transfer： 整体风格迁移</li><li>virtual_tryon： 虚拟试穿</li><li>subject_replacement： 主体替换</li><li>background_replacement： 背景替换</li></ul>
   */
  EditingType?: string
  /**
   * <p>各种编辑场景的参考图</p>
   */
  ImageUrl?: string
  /**
   * <p>该接口支持的模型</p><p>枚举值：</p><ul><li>V-avatar-s3： avatar-s3</li><li>V-avatar-s2： avatar-s2</li></ul><p>默认值：V-avatar-s2</p>
   */
  Model?: string
  /**
   * <p>想编辑的内容提示词</p>
   */
  Prompt?: string
  /**
   * <p>编辑场景时的素材</p>
   */
  Images?: Array<string>
  /**
   * <p>表示开启提示词增强，平台先增强提示词，再开始编辑。</p><p>枚举值：</p><ul><li>true： 开启提示词增强</li><li>false： 关闭提示词增强</li></ul><p>直接使用传入的 prompt。 省略或 null 时默认为 true； 已使用增强接口返回的 prompt 时，传 false，避免重复增强</p>
   */
  Enhance?: boolean
}

/**
 * HTTP返回码数据信息
 */
export interface HttpCodeValue {
  /**
   * 时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time: string
  /**
   * 次数。
   */
  Numbers: number
  /**
   * 占比。
   */
  Percentage: number
}

/**
 * CreateLiveTimeShiftRule返回参数结构体
 */
export interface CreateLiveTimeShiftRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveTranscodeRule返回参数结构体
 */
export interface DeleteLiveTranscodeRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendTemporaryScriptToAvatarRoom返回参数结构体
 */
export interface SendTemporaryScriptToAvatarRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCasterInputPushUrl请求参数结构体
 */
export interface CreateCasterInputPushUrlRequest {
  /**
   * 导播台ID
   */
  CasterId: number
  /**
   * 请求生成推流地址的输入Index。
允许范围[1,24]。
   */
  InputIndex: number
  /**
   * 生成推流地址协议。
范围[rtmp,webrtc]。
注：获取webrtc推流地址时，需配合腾讯云快直播推流sdk才可成功推流。
   */
  Protocol?: string
}

/**
 * DescribeLiveCloudEffectList返回参数结构体
 */
export interface DescribeLiveCloudEffectListResponse {
  /**
   * 云端特效信息列表。
   */
  InfoList?: Array<CloudEffectInfo>
  /**
   * 允许创建的云端特效个数。
   */
  EnableCreateNum?: number
  /**
   * 当前已有的特效总个数。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterMarkWordInfos请求参数结构体
 */
export interface DescribeCasterMarkWordInfosRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * CreateAuditTemplate返回参数结构体
 */
export interface CreateAuditTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCasterPgmFromPvw返回参数结构体
 */
export interface CreateCasterPgmFromPvwResponse {
  /**
   * 主监任务的rtmp协议预览地址。 
注：该地址仅供预览，不可分发。
   */
  PgmPlayUrl?: string
  /**
   * 注：该字段已废弃，请结合腾讯云直播播放地址生成策略生成cdn播放地址
   */
  CdnPlayUrl?: string
  /**
   * 主监任务在腾讯云直播侧的流ID。
   */
  CdnStreamId?: string
  /**
   * 主监任务的webrtc协议播放地址。 
注：
1.该预览地址仅作为预览，不可分发。
2.webrtc播放地址需配合腾讯云快直播播放sdk使用。
   */
  PgmWebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeRules请求参数结构体
 */
export interface DescribeLiveTranscodeRulesRequest {
  /**
   * <p>要筛选的模板ID数组。</p>
   */
  TemplateIds?: Array<number | bigint>
  /**
   * <p>要筛选的域名数组。</p>
   */
  DomainNames?: Array<string>
}

/**
 * ModifyAuditKeywordLib请求参数结构体
 */
export interface ModifyAuditKeywordLibRequest {
  /**
   * <p>自定义词库名称。</p>
   */
  Name: string
  /**
   * <p>自定义词库描述。</p>
   */
  Description: string
  /**
   * <p>处理建议。<br>可取值：Review 疑似，Block 违规。</p>
   */
  Suggestion: string
  /**
   * <p>要更新的词库 Id。</p>
   */
  LibId: string
}

/**
 * 流维度的播放信息。
 */
export interface PlayDataInfoByStream {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 总流量，单位: MB。
   */
  TotalFlux?: number
}

/**
 * 直播监播功能输入流信息
 */
export interface LiveStreamMonitorInputInfo {
  /**
   * 待监播的输入流名称。256字节以内，只允许包含字母、数字、‘-’，‘_’，'.'字符。
   */
  InputStreamName: string
  /**
   * 待监播的输入流推流域名。128字节以内，只允许填处于启用状态的推流域名。
   */
  InputDomain?: string
  /**
   * 待监播的输入流推流路径。32字节以内，只允许包含字母、数字、‘-’，‘_’，'.'字符。
   */
  InputApp?: string
  /**
   * 待监播的输入流推流url。一般场景下，无需该参数。
   */
  InputUrl?: string
  /**
   * 描述。256字节以内。
   */
  Description?: string
  /**
   * 导播台输入源索引（10000 pvw， 10001 pgm， 其余代表输入下标）
   */
  CasterInputIndex?: number
  /**
   * 该输入源是否正在监播
   */
  NeedMonitor?: boolean
  /**
   * 导播台pvw pgm的cdn流id
   */
  CdnStreamId?: string
}

/**
 * DeleteLivePullStreamTask请求参数结构体
 */
export interface DeleteLivePullStreamTaskRequest {
  /**
   * 任务 Id。
   */
  TaskId: string
  /**
   * 操作人姓名。
   */
  Operator: string
  /**
   * 指定任务 ID。注意：用于删除使用自定义任务 ID 创建的任务。
   */
  SpecifyTaskId?: string
}

/**
 * DescribeCasterMarkPicInfos返回参数结构体
 */
export interface DescribeCasterMarkPicInfosResponse {
  /**
   * 导播台的水印信息列表。
   */
  MarkPicInfos?: Array<CasterMarkPicInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendAvatarRealtimeCommand返回参数结构体
 */
export interface SendAvatarRealtimeCommandResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>操作ID</p>
   */
  OperationId?: string
  /**
   * <p>命令类型</p>
   */
  Command?: string
  /**
   * <p>切换状态</p><p>枚举值：</p><ul><li>pending： 已受理</li><li>preparing： 准备中</li><li>running： 运行中</li><li>success： 成功</li><li>failed： 失败</li><li>timeout： 超时</li><li>not_found： 没找到频道</li></ul>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditKeywords请求参数结构体
 */
export interface CreateAuditKeywordsRequest {
  /**
   * <p>关键词列表。</p>
   */
  Keywords: Array<AuditKeyword>
  /**
   * <p>直播审核词库Id。</p>
   */
  LibId: string
}

/**
 * OutputStatisticsDataInfo
 */
export interface OutputStatisticsDataInfo {
  /**
   * <p>输出用量</p>
   */
  Output?: number
  /**
   * <p>时间</p>
   */
  Time?: string
  /**
   * <p>频道Id</p>
   */
  ChannelId?: string
  /**
   * <p>类型</p>
   */
  Type?: string
}

/**
 * DescribeLiveAvatarImageList返回参数结构体
 */
export interface DescribeLiveAvatarImageListResponse {
  /**
   * 数字人形象信息列表。
   */
  ImageInfoList?: Array<AvatarAnchorInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIGCTaskStatus请求参数结构体
 */
export interface DescribeAIGCTaskStatusRequest {
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * CreateAvatarEditingLive返回参数结构体
 */
export interface CreateAvatarEditingLiveResponse {
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时编辑会话的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li></ul>
   */
  Status?: string
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>转推任务ID</p>
   */
  RelayTaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSceneVideoTask请求参数结构体
 */
export interface DescribeSceneVideoTaskRequest {
  /**
   * <p>任务ID。</p>
   */
  TaskId: string
}

/**
 * StopLiveRecord返回参数结构体
 */
export interface StopLiveRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCaster返回参数结构体
 */
export interface DeleteCasterResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveAvatarBackgroundList请求参数结构体
 */
export type DescribeLiveAvatarBackgroundListRequest = null

/**
 * DeleteScreenshotTask请求参数结构体
 */
export interface DeleteScreenshotTaskRequest {
  /**
   * 任务ID，CreateScreenshotTask返回。删除TaskId指定的截图任务。
   */
  TaskId: string
}

/**
 * ModifyCasterLayoutInfo返回参数结构体
 */
export interface ModifyCasterLayoutInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 审核模板。
 */
export interface AuditTemplate {
  /**
   * <p>模板 ID 。<br>CreateAuditTemplate 时，此参数不传或传 0 。</p><p>ModifyAuditTemplate 时，此参数必传。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。<br>CreateAuditTemplate 必填。</p>
   */
  TemplateName?: string
  /**
   * <p>描述信息。<br>CreateAuditTemplate 必填。</p>
   */
  Description?: string
  /**
   * <p>Cos Bucket名称。<br>CreateAuditTemplate 必填。</p>
   */
  CosBucket?: string
  /**
   * <p>Cos 地域。<br>CreateAuditTemplate 必填。</p>
   */
  CosRegion?: string
  /**
   * <p>Cos 完整文件名（包括前缀）。CreateAuditTemplate 必填。</p>
   */
  CosFilePath?: string
  /**
   * <p>是否启用图片审核。<br>CreateAuditTemplate 必填。</p>
   */
  AuditImage?: boolean
  /**
   * <p>是否启用音频审核。<br>CreateAuditTemplate 必填。</p>
   */
  AuditAudio?: boolean
  /**
   * <p>截图间隔，1-60秒。<br>CreateAuditTemplate 必填。</p>
   */
  SnapshotInterval?: number
  /**
   * <p>音频间隔，1-60秒。<br>CreateAuditTemplate 必填。</p>
   */
  AudioInterval?: number
  /**
   * <p>是否开启 Cos 容灾。<br>CreateAuditTemplate 必填。</p>
   */
  EnableFailoverCos?: boolean
  /**
   * <p>容灾 Cos Bucket 。<br>CreateAuditTemplate 必填。</p>
   */
  FailoverCosBucket?: string
  /**
   * <p>容灾 Cos 地域。<br>CreateAuditTemplate 必填。</p>
   */
  FailoverCosRegion?: string
  /**
   * <p>场景策略配置信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SceneInfos?: Array<CMSSceneDetail>
  /**
   * <p>1：表示启用音频文本识别。0 ：不启用。默认 0 。</p>
   */
  AuditText?: number
}

/**
 * CreateLiveSmartEraseTemplate返回参数结构体
 */
export interface CreateLiveSmartEraseTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveSmartEraseTemplate请求参数结构体
 */
export interface ModifyLiveSmartEraseTemplateRequest {
  /**
   * <p>模板id。</p>
   */
  TemplateId: number
  /**
   * <p>模板名称。长度上限：100字节。</p>
   */
  TemplateName?: string
  /**
   * <p>擦除类型，如&quot;illegal audio|illegal image|logo|privacy protection 。</p>
   */
  Type?: string
  /**
   * <p>关联的审核模板id, 表audio_conf 。</p><p>取值为DescribeAuditTemplates返回的TemplateId</p>
   */
  AuditConfId?: number
  /**
   * <p>描述信息。<br>长度上限：1024字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>天御图片审核策略BizType Image 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Image&quot;的BizType值</p>
   */
  ImageBizType?: string
  /**
   * <p>天御音频审核策略BizType ShortAudio 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;ShortAudio&quot;的BizType值</p>
   */
  AudioBizType?: string
  /**
   * <p>天御音频文本审核策略BizType ShortAudio</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Text&quot;的BizType值</p>
   */
  AudioTextBizType?: string
  /**
   * <p>展示模式，取值 1:延时稳态展示; 3.实时动态展示。默认1 。</p>
   */
  DisplayMode?: number
  /**
   * <p>字幕延迟展示时间,单位毫秒。默认10000。</p>
   */
  DisplayDelayTime?: number
  /**
   * <p>擦除类型选择“隐私保护”后，该项可见</p><p>枚举值：</p><ul><li>blur face： 人脸模糊</li><li>license plate： 车牌模糊</li></ul>
   */
  PrivacyProtection?: string
  /**
   * <p>仅当擦除类型选择了违规音频，该项可见</p><p>枚举值：</p><ul><li>0： 静音</li><li>1： 哔音</li></ul><p>默认值：0</p>
   */
  AudioErasureMode?: number
}

/**
 * DeleteAuditImages返回参数结构体
 */
export interface DeleteAuditImagesResponse {
  /**
   * <p>创建图片结果详情。</p>
   */
  Infos?: Array<AuditImageDeleteDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlayErrorCodeSumInfoList请求参数结构体
 */
export interface DescribePlayErrorCodeSumInfoListRequest {
  /**
   * 起始时间点，北京时间。
格式：yyyy-mm-dd HH:MM:SS。
   */
  StartTime: string
  /**
   * 结束时间点，北京时间。
格式：yyyy-mm-dd HH:MM:SS。
注：EndTime 和 StartTime 只支持最近1天的数据查询。
   */
  EndTime: string
  /**
   * 播放域名列表，不填表示总体数据。
   */
  PlayDomains?: Array<string>
  /**
   * 页数，范围[1,1000]，默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围：[1,1000]，默认值是20。
   */
  PageSize?: number
  /**
   * 地域，可选值：Mainland，Oversea，China，Foreign，Global（默认值）；如果为空，查询总的数据；如果为“Mainland”，查询中国大陆的数据；如果为“Oversea”，则查询中国大陆以外的数据；如果为China，查询中国的数据（包括港澳台）；如果为Foreign，查询国外的数据（不包括港澳台）。
   */
  MainlandOrOversea?: string
  /**
   * 分组参数，可选值：CountryProIsp（默认值），Country（国家），默认是按照国家+省份+运营商来进行分组；目前国外的省份和运营商暂时无法识别。
   */
  GroupType?: string
  /**
   * 输出字段使用的语言，可选值：Chinese（默认值），English，目前国家，省份和运营商支持多语言。
   */
  OutLanguage?: string
}

/**
 * 转码任务数。
 */
export interface TranscodeTaskNum {
  /**
   * 时间点。
   */
  Time: string
  /**
   * 码率。
   */
  CodeRate: number
  /**
   * 任务数。
   */
  Num: number
}

/**
 * 海外分区直播带宽出参国家带宽信息
 */
export interface BillCountryInfo {
  /**
   * 国家名称
   */
  Name?: string
  /**
   * 带宽明细数据信息。
   */
  BandInfoList?: Array<BillDataInfo>
}

/**
 * 日志url信息。
 */
export interface LogInfo {
  /**
   * <p>日志名称。</p>
   */
  LogName?: string
  /**
   * <p>日志 URL。</p>
   */
  LogUrl?: string
  /**
   * <p>日志生成时间。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  LogTime?: string
  /**
   * <p>文件大小，单位字节。</p>
   */
  FileSize?: number
}

/**
 * AddDelayLiveStream请求参数结构体
 */
export interface AddDelayLiveStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。
   */
  AppName: string
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 延播时间，单位：秒，上限：600秒。
   */
  DelayTime: number
  /**
   * 延播设置的过期时间。UTC 格式，例如：2018-11-29T19:00:00Z。
注意：
1. 默认7天后过期，且最长支持7天内生效。
2. 北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#I)。
   */
  ExpireTime?: string
}

/**
 * DescribeLiveStreamEventList请求参数结构体
 */
export interface DescribeLiveStreamEventListRequest {
  /**
   * 起始时间。 UTC 格式，例如：2018-12-29T19:00:00Z。支持查询2个月内的历史记录。
   */
  StartTime: string
  /**
   * 结束时间。UTC 格式，例如：2018-12-29T20:00:00Z。不超过当前时间，且和起始时间相差不得超过1个月。
   */
  EndTime: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 流名称，不支持通配符（*）查询，默认模糊匹配。
可使用IsStrict字段改为精确查询。
   */
  StreamName?: string
  /**
   * 取得第几页。
默认值：1。
注： 目前只支持10000条内的查询。
   */
  PageNum?: number
  /**
   * 分页大小。
最大值：100。
取值范围：1~100 之间的任意整数。
默认值：10。
注： 目前只支持10000条内的查询。
   */
  PageSize?: number
  /**
   * 是否过滤，默认不过滤。
0：不进行任何过滤。
1：过滤掉开播失败的，只返回开播成功的。
   */
  IsFilter?: number
  /**
   * 是否精确查询，默认模糊匹配。
0：模糊匹配。
1：精确查询。
注：使用StreamName时该参数生效。
   */
  IsStrict?: number
  /**
   * 是否按结束时间正序显示，默认逆序。
0：逆序。
1：正序。
   */
  IsAsc?: number
}

/**
 * 回调模板信息。
 */
export interface CallBackTemplateInfo {
  /**
   * 模板 ID。
   */
  TemplateId?: number
  /**
   * 模板名称。
   */
  TemplateName?: string
  /**
   * 描述信息。
   */
  Description?: string
  /**
   * 开播回调 URL。
   */
  StreamBeginNotifyUrl?: string
  /**
   * 混流回调 URL。(参数已弃用)。
   */
  StreamMixNotifyUrl?: string
  /**
   * 断流回调 URL。
   */
  StreamEndNotifyUrl?: string
  /**
   * 录制文件回调 URL。
   */
  RecordNotifyUrl?: string
  /**
   * 截图回调 URL。
   */
  SnapshotNotifyUrl?: string
  /**
   * 鉴黄回调 URL。
   */
  PornCensorshipNotifyUrl?: string
  /**
   * 回调的鉴权 key。
   */
  CallbackKey?: string
  /**
   * 推流异常回调 URL。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PushExceptionNotifyUrl?: string
  /**
   * 音频审核回调 URL。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AudioAuditNotifyUrl?: string
  /**
   * 录制异常回调 URL。
   */
  RecordExceptionNotifyUrl?: string
  /**
   * 录制异常回调级别，可选择：error: 错误。alarm: 告警。
   */
  RecordExceptionLevels?: Array<string>
}

/**
 * StopCasterPvw请求参数结构体
 */
export interface StopCasterPvwRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * DeleteLiveRecord返回参数结构体
 */
export interface DeleteLiveRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePadStreamList请求参数结构体
 */
export interface DescribeLivePadStreamListRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 您的推流域名。
   */
  DomainName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 分页页数。
   */
  PageNum?: number
  /**
   * 每页个数。
   */
  PageSize?: number
}

/**
 * CreateAuditTemplate请求参数结构体
 */
export interface CreateAuditTemplateRequest {
  /**
   * <p>审核模板。</p>
   */
  AuditTemplate: AuditTemplate
}

/**
 * DescribeDeliverLogDownList返回参数结构体
 */
export interface DescribeDeliverLogDownListResponse {
  /**
   * <p>日志信息列表。</p>
   */
  LogInfoList?: Array<PushLogInfo>
  /**
   * <p>总条数。</p>
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播垫片模板。
 */
export interface PadTemplate {
  /**
   * <p>模板id。</p>
   */
  TemplateId: number
  /**
   * <p>模板名称。</p>
   */
  TemplateName: string
  /**
   * <p>垫片内容。</p>
   */
  Url: string
  /**
   * <p>模板创建时间。</p>
   */
  CreateTime: string
  /**
   * <p>模板修改时间。</p>
   */
  UpdateTime: string
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>断流等待时间。<br>取值范围：0-30000。<br>单位：ms。</p>
   */
  WaitDuration?: number
  /**
   * <p>最大垫片时长。<br>取值范围：0 - 正无穷。<br>单位：ms。</p>
   */
  MaxDuration?: number
  /**
   * <p>垫片内容类型： 1：图片，2：视频。 默认值：1。</p>
   */
  Type?: number
  /**
   * <p>断流垫片触发条件</p><p>枚举值：</p><ul><li>0： 主动及异常断流</li><li>1： 异常断流</li></ul><p>默认值：0</p>
   */
  TriggerCondition?: number
}

/**
 * 拉流配置。
 */
export interface PullStreamConfig {
  /**
   * 拉流配置 ID。
   */
  ConfigId?: string
  /**
   * 源 URL。
   */
  FromUrl?: string
  /**
   * 目的 URL。
   */
  ToUrl?: string
  /**
   * 区域名。
   */
  AreaName?: string
  /**
   * 运营商名。
   */
  IspName?: string
  /**
   * 开始时间。
UTC格式时间，例如: 2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime?: string
  /**
   * 结束时间。

UTC格式时间，例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime?: string
  /**
   * 状态:
0: 无效。
1: 初始状态。
2: 正在运行。
3: 拉起失败。
4: 暂停。
   */
  Status?: string
}

/**
 * DescribeBackupStreamList请求参数结构体
 */
export interface DescribeBackupStreamListRequest {
  /**
   * 流名称，用于精确查询。
   */
  StreamName?: string
}

/**
 * 天御内容安全 策略基本信息。
 */
export interface CMSBizInfo {
  /**
   * <p>策略类型，可选值：<br>Text：文本ShortAudio：音频<br>Image:<br>图片。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyType: string
  /**
   * <p>策略标识（自动生成）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BizType: string
  /**
   * <p>策略开通状态。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status: boolean
  /**
   * <p>策略配置。<br>json字符串。</p><p>具体取值方式如下：举例：色情：&quot;{"ability":{"asr_text":true,"audio":true},"asr_text_labels":{"porn":["OVR","Pornography","PornographyObscene"]},"audio_labels":{},"user_text_libs":["320fb40e-9305-4b00-a191-945c219b5cc0"]}&quot;    可选项： {     value: &#39;OVR&#39;,     text: t(&#39;低俗语音识别&#39;),     msg: t(&#39;示例：呻吟、娇喘、娇喘等性暗示相关的语音&#39;),   },   {     value: &#39;Pornography&#39;,     text: t(&#39;严重色情&#39;),     msg: t(&#39;性行为、性器官等相关描述&#39;),   },   {     value: &#39;PornographyObscene&#39;,     text: t(&#39;色情低俗&#39;),     msg: t(&#39;低俗行为、性暗示等相关描述&#39;),   }</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StrategyConfig?: string
}

/**
 * DescribeDeliverLogDownList请求参数结构体
 */
export interface DescribeDeliverLogDownListRequest {
  /**
   * <p>开始时间。UTC 格式，例如：2022-02-09T12:36:42Z。<br>注意：</p><ol><li>北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</li></ol>
   */
  StartTime: string
  /**
   * <p>结束时间。UTC 格式，例如：2022-02-09T12:36:42Z。<br>注意：</p><ol><li>结束时间 - 开始时间 &lt;=7天。</li><li>北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</li></ol>
   */
  EndTime: string
  /**
   * <p>域名列表。</p>
   */
  DeliverDomains: Array<string>
}

/**
 * 直播包信息。
 */
export interface LivePackageInfo {
  /**
   * 包 ID。
   */
  Id?: string
  /**
   * 总量。
注意：当为流量包时单位为字节。
当为转码包时单位为分钟。
   */
  Total?: number
  /**
   * 使用量。
注意：当为流量包时单位为字节。
当为转码包时单位为分钟。
当为连麦包时单位为小时。
   */
  Used?: number
  /**
   * 剩余量。
注意：当为流量包时单位为字节。
当为转码包时单位为分钟。
当为连麦包时单位为小时。
   */
  Left?: number
  /**
   * 购买时间。
注：此字段为北京时间（UTC+8时区）。
   */
  BuyTime?: string
  /**
   * 过期时间。
注：此字段为北京时间（UTC+8时区）。
   */
  ExpireTime?: string
  /**
   * 包类型，可选值:
0: 流量包。
1: 普通转码包。
2: 极速高清包。
3: 连麦包。
   */
  Type?: number
  /**
   * 包状态，可选值:
0: 未使用。
1: 使用中。
2: 已过期。
3: 已冻结。
4: 已耗尽。
5: 已退款
   */
  Status?: number
  /**
   * 是否自动续购。
注意：此字段可能返回 null，表示取不到有效值。
   */
  WillRenew?: number
  /**
   * 续购状态。
1 ：续购成功。
0 ：尚未续购。
<0  : 续购失败。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RenewalResult?: number
}

/**
 * CreateLiveTranscodeTemplate返回参数结构体
 */
export interface CreateLiveTranscodeTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播审核图库添加图片详细结果。
 */
export interface AuditImageCreateDetail {
  /**
   * 图片上传状态，0 表示成功，其他表示失败。
10101: url 解码失败。
10102: url 解析失败。
10103: url 不是 cos 地址。
10301: label 不合法。
20101: 数据入库错误。
30101: cos 下载图片连接错误。
30102: cos 下载图片响应错误。
40101: 优图接口调用错误。
   */
  Status: number
  /**
   * 上传的图片 Id。
   */
  ImageId: string
  /**
   * 图片上传顺序索引。
   */
  Index: string
}

/**
 * StopLiveStreamMonitor返回参数结构体
 */
export interface StopLiveStreamMonitorResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 流播放信息
 */
export interface DayStreamPlayInfo {
  /**
   * 数据时间点，接口返回支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见ISO日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）yyyy-MM-dd HH:mm:ss：使用此格式时，默认代表北京时间。
接口返回的时间格式和查询请求传入的时间格式一致。
   */
  Time?: string
  /**
   * 带宽（单位Mbps）。
   */
  Bandwidth?: number
  /**
   * 流量 （单位MB）。
   */
  Flux?: number
  /**
   * 请求数。
   */
  Request?: number
  /**
   * 在线人数。当前后端接口数据的统计方式与客户端侧不同，该数据仅供参考，具体数据请以业务客户端侧统计数据为准。
   */
  Online?: number
}

/**
 * ModifyLivePlayDomain返回参数结构体
 */
export interface ModifyLivePlayDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeScreenShotSheetNumList请求参数结构体
 */
export interface DescribeScreenShotSheetNumListRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近三个月的查询，查询开始和结束时间跨度不支持超过31天。
   */
  EndTime: string
  /**
   * 地域信息，可选值包括Mainland，Oversea，前者是查询中国大陆范围内的数据，后者是除中国大陆范围之外的数据，若不传该参数，则查询所有地区的数据。
   */
  Zone?: string
  /**
   * 推流域名（支持查询2019年11 月1日之后的域名维度数据）。
   */
  PushDomains?: Array<string>
  /**
   * 数据维度，数据延迟1个半小时，可选值包括：1、Minute（5分钟粒度，最大支持查询时间范围是31天），2、Day（天粒度，默认值，按照北京时间做跨天处理，最大支持查询时间范围是186天当天）。
   */
  Granularity?: string
}

/**
 * DescribeLiveDomainCertBindings返回参数结构体
 */
export interface DescribeLiveDomainCertBindingsResponse {
  /**
   * 有绑定证书的域名信息数组。
   */
  LiveDomainCertBindings?: Array<LiveDomainCertBindings>
  /**
   * 总的记录行数，便于分页。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveAvatarScript返回参数结构体
 */
export interface ModifyLiveAvatarScriptResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopScreenshotTask返回参数结构体
 */
export interface StopScreenshotTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLivePadTemplate返回参数结构体
 */
export interface CreateLivePadTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateManagedEditingLive请求参数结构体
 */
export interface CreateManagedEditingLiveRequest {
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>各种编辑场景的参考图</p>
   */
  ImageUrl?: string
  /**
   * <p>支持的编辑类型</p><p>枚举值：</p><ul><li>style_transfer： 整体风格迁移</li><li>virtual_tryon： 虚拟试穿</li><li>subject_replacement： 主体替换</li><li>background_replacement： 背景替换</li></ul><p>默认值：style_transfer</p>
   */
  EditingType?: string
  /**
   * <p>编辑后的结果转推的目的地址</p><p>可以为空，最多支持五个</p>
   */
  RtmpUrls?: Array<string>
  /**
   * <p>实时编辑模型</p><p>枚举值：</p><ul><li>V-avatar-s2： avatar-s2</li><li>V-avatar-s3： avatar-s3</li></ul><p>默认值：V-avatar-s2</p>
   */
  Model?: string
  /**
   * <p>待编辑的内容提示词</p><p>仅V-avatar-s3支持</p>
   */
  Prompt?: string
  /**
   * <p>编辑所需要的源图片</p><p>仅V-avatar-s3使用</p>
   */
  Images?: Array<string>
  /**
   * <p>表示开启提示词增强，平台先增强提示词，再开始编辑。</p><p>枚举值：</p><ul><li>true： 开启提示词增强</li><li>false： 关闭提示词增强</li></ul><p>直接使用传入的 prompt。 省略或 null 时默认为 true； 已使用增强接口返回的 prompt 时，传 false，避免重复增强</p>
   */
  Enhance?: boolean
  /**
   * <p>生成编辑视频的分辨率</p><p>枚举值：</p><ul><li>540p： 仅V-avatar-s2支持</li><li>720p： V-avatar-s2/s3均支持</li><li>1080p： V-avatar-s2/s3均支持</li></ul>
   */
  Resolution?: string
}

/**
 * DescribeScreenshotTask请求参数结构体
 */
export interface DescribeScreenshotTaskRequest {
  /**
   * 查询任务开始时间，Unix 时间戳。设置时间不早于当前时间之前90天的时间，且查询时间跨度不超过一周。
   */
  StartTime: number
  /**
   * 查询任务结束时间，Unix 时间戳。EndTime 必须大于 StartTime，设置时间不早于当前时间之前90天的时间，且查询时间跨度不超过一周。（注意：任务开始结束时间必须在查询时间范围内）。
   */
  EndTime: number
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。
   */
  ScrollToken?: string
}

/**
 * 主备流分组信息。
 */
export interface BackupStreamGroupInfo {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 主备流信息。
   */
  BackupList?: Array<BackupStreamDetailData>
  /**
   * 是否对该流开启了择优调度。
0 - 未开启。
1 - 已开启。
   */
  OptimalEnable?: number
  /**
   * 域名分组的分组名称。
   */
  HostGroupName?: string
}

/**
 * DescribeAuditKeywordLibs请求参数结构体
 */
export interface DescribeAuditKeywordLibsRequest {
  /**
   * <p>获取偏移量。</p>
   */
  Offset: number
  /**
   * <p>获取条数。</p>
   */
  Limit: number
  /**
   * <p>根据关键词库名进行模糊查询。<br>传递空字符串时，忽略。</p>
   */
  Name: string
}

/**
 * DescribeLivePadStreamList返回参数结构体
 */
export interface DescribeLivePadStreamListResponse {
  /**
   * 当前正在拉取垫片的流信息列表。
   */
  StreamInfoList?: Array<PadStreamInfo>
  /**
   * 传入的分页页数。
   */
  PageNum?: number
  /**
   * 传入的分页个数。
   */
  PageSize?: number
  /**
   * 查询到的总个数。
   */
  TotalNum?: number
  /**
   * 可以分的总页数。
   */
  TotalPage?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * IngestStatisticsDataInfo
 */
export interface IngestStatisticsDataInfo {
  /**
   * <p>输入用量</p>
   */
  Ingest?: number
  /**
   * <p>时间</p>
   */
  Time?: string
  /**
   * <p>频道Id</p>
   */
  ChannelId?: string
  /**
   * <p>频道类型</p>
   */
  Type?: string
}

/**
 * 截图任务
 */
export interface ScreenshotTask {
  /**
   * 截图任务ID。
   */
  TaskId?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 任务开始时间，Unix时间戳。
   */
  StartTime?: number
  /**
   * 任务结束时间，Unix时间戳。
   */
  EndTime?: number
  /**
   * 截图模板ID。
   */
  TemplateId?: number
  /**
   * 调用 StopScreenshotTask 停止任务时间，Unix时间戳。值为0表示未曾调用接口停止任务。
   */
  Stopped?: number
}

/**
 * DeletePullStreamConfig返回参数结构体
 */
export interface DeletePullStreamConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePlayDomain请求参数结构体
 */
export interface ModifyLivePlayDomainRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 拉流域名类型。1-国内；2-全球；3-境外
   */
  PlayType: number
}

/**
 * InsertTaskTemporaryFiles返回参数结构体
 */
export interface InsertTaskTemporaryFilesResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlayErrorCodeDetailInfoList返回参数结构体
 */
export interface DescribePlayErrorCodeDetailInfoListResponse {
  /**
   * 统计信息列表。
   */
  HttpCodeList?: Array<HttpCodeInfo>
  /**
   * 统计类型。
   */
  StatType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAuditTemplate请求参数结构体
 */
export interface ModifyAuditTemplateRequest {
  /**
   * <p>审核模板。</p>
   */
  AuditTemplate: AuditTemplate
}

/**
 * DeleteLiveTimeShiftRule返回参数结构体
 */
export interface DeleteLiveTimeShiftRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云转推水印信息。
 */
export interface PullPushWatermarkInfo {
  /**
   * 水印图片 URL。
URL中禁止包含的字符：
;(){}$>`#"'|
   */
  PictureUrl: string
  /**
   * 显示位置，X轴偏移，单位是百分比，默认 0。
   */
  XPosition: number
  /**
   * 显示位置，Y轴偏移，单位是百分比，默认 0。
   */
  YPosition: number
  /**
   * 水印宽度，占直播原始画面宽度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始宽度。
   */
  Width: number
  /**
   * 水印高度，占直播原始画面高度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始高度。
   */
  Height: number
  /**
   * 水印位置，默认 0。
0：左上角。
1：右上角。
2：右下角。
3：左下角。
   */
  Location: number
}

/**
 * DescribeGroupProIspPlayInfoList请求参数结构体
 */
export interface DescribeGroupProIspPlayInfoListRequest {
  /**
   * 起始时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
时间跨度在（0,3小时]，支持最近1个月数据查询。
   */
  EndTime: string
  /**
   * 播放域名，默认为不填，表示求总体数据。
   */
  PlayDomains?: Array<string>
  /**
   * 省份列表，默认不填，则返回各省份的数据。
   */
  ProvinceNames?: Array<string>
  /**
   * 运营商列表，默认不填，则返回整个运营商的数据。
   */
  IspNames?: Array<string>
  /**
   * 国内还是国外，如果为空，查询所有地区数据；如果为“Mainland”，查询国内数据；如果为“Oversea”，则查询国外数据。
   */
  MainlandOrOversea?: string
}

/**
 * CreateCasterPgm返回参数结构体
 */
export interface CreateCasterPgmResponse {
  /**
   * 主监任务的rtmp协议预览地址。
注：该地址仅供预览，不可分发。
   */
  PgmPlayUrl?: string
  /**
   * 注：该字段已废弃，请结合腾讯云直播播放地址生成策略生成cdn播放地址。
   */
  CdnPlayUrl?: string
  /**
   * 主监任务在腾讯云直播侧的流ID。
   */
  CdnStreamId?: string
  /**
   * 主监任务的webrtc协议播放地址。
注：
1. 该预览地址仅作为预览，不可分发。
2. webrtc播放地址需配合腾讯云快直播播放sdk使用。
   */
  PgmWebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReleaseCaster返回参数结构体
 */
export interface ReleaseCasterResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeRules返回参数结构体
 */
export interface DescribeLiveTranscodeRulesResponse {
  /**
   * <p>转码规则列表。</p>
   */
  Rules?: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuditKeywords请求参数结构体
 */
export interface DeleteAuditKeywordsRequest {
  /**
   * 要删除的关键词 Id 列表。
   */
  KeywordIds: Array<string>
  /**
   * 关键词库 Id。
   */
  LibId: string
}

/**
 * CreateCasterPvw请求参数结构体
 */
export interface CreateCasterPvwRequest {
  /**
   * 导播台预监展示信息参数
   */
  PvwDisplayInfo: CasterDisplayInfo
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * ModifyCasterLayoutInfo请求参数结构体
 */
export interface ModifyCasterLayoutInfoRequest {
  /**
   * <p>导播台ID。</p>
   */
  CasterId: number
  /**
   * <p>导播台布局参数信息。</p>
   */
  LayoutInfo: CasterLayoutInfo
}

/**
 * DeleteLiveAvatarRoom返回参数结构体
 */
export interface DeleteLiveAvatarRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCasterLayoutInfo返回参数结构体
 */
export interface AddCasterLayoutInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLivePullStreamTask返回参数结构体
 */
export interface DeleteLivePullStreamTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPushInfoList请求参数结构体
 */
export interface DescribeStreamPushInfoListRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 起始时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
支持查询最近7天数据，建议查询时间跨度在3小时之内。
   */
  EndTime: string
  /**
   * 推流域名。
   */
  PushDomain?: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName?: string
}

/**
 * DeleteLiveSmartEraseRule请求参数结构体
 */
export interface DeleteLiveSmartEraseRuleRequest {
  /**
   * <p>直播智能擦除模板id。</p>
   */
  TemplateId: number
  /**
   * <p>推流域名。<br>域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。</p>
   */
  DomainName?: string
  /**
   * <p>，与推流和播放地址中的AppName保持一致，默认为 live。域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。推流路径</p>
   */
  AppName?: string
  /**
   * <p>流名称。<br>域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。</p>
   */
  StreamName?: string
}

/**
 * ResumeLiveStream返回参数结构体
 */
export interface ResumeLiveStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeletePullStreamConfig请求参数结构体
 */
export interface DeletePullStreamConfigRequest {
  /**
   * 配置 ID。
1. 在添加拉流配置接口 [CreatePullStreamConfig](/document/api/267/30159) 调用返回值中获取配置 ID。
2. 可以从接口 [DescribePullStreamConfigs](/document/api/267/30158) 中查询已创建过的拉流配置列表。
   */
  ConfigId: string
}

/**
 * ModifyCaster返回参数结构体
 */
export interface ModifyCasterResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveWatermarks返回参数结构体
 */
export interface DescribeLiveWatermarksResponse {
  /**
   * 水印总个数。
   */
  TotalNum?: number
  /**
   * 水印信息列表。
   */
  WatermarkList?: Array<WatermarkInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePullStreamConfig返回参数结构体
 */
export interface CreatePullStreamConfigResponse {
  /**
   * 配置成功后的 ID。
   */
  ConfigId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePadTemplate返回参数结构体
 */
export interface ModifyLivePadTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeTemplates返回参数结构体
 */
export interface DescribeLiveTranscodeTemplatesResponse {
  /**
   * 转码模板列表。
   */
  Templates?: Array<TemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopClientIpSumInfoList请求参数结构体
 */
export interface DescribeTopClientIpSumInfoListRequest {
  /**
   * 起始时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
时间跨度在[0,4小时]，支持最近1天数据查询。
   */
  EndTime: string
  /**
   * 播放域名，默认为不填，表示求总体数据。
   */
  PlayDomains?: Array<string>
  /**
   * 页号，范围是[1,1000]，默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围是[1,1000]，默认值是20。
   */
  PageSize?: number
  /**
   * 排序指标，可选值包括TotalRequest（默认值），FailedRequest,TotalFlux。
   */
  OrderParam?: string
  /**
   * 地域，可选值：Mainland，Oversea，China，Foreign，Global（默认值）；如果为空，查询总的数据；如果为“Mainland”，查询中国大陆的数据；如果为“Oversea”，则查询中国大陆以外的数据；如果为China，查询中国的数据（包括港澳台）；如果为Foreign，查询国外的数据（不包括港澳台）。
   */
  MainlandOrOversea?: string
  /**
   * 输出字段使用的语言，可选值：Chinese（默认值），English；目前国家，省份和运营商支持多语言。
   */
  OutLanguage?: string
}

/**
 * CreateLiveCloudEffect返回参数结构体
 */
export interface CreateLiveCloudEffectResponse {
  /**
   * <p>云端特效 ID。</p>
   */
  Id?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCallbackRecordsList返回参数结构体
 */
export interface DescribeCallbackRecordsListResponse {
  /**
   * 回调事件列表。
   */
  DataInfoList?: Array<CallbackEventInfo>
  /**
   * 页码。
   */
  PageNum?: number
  /**
   * 每页条数。
   */
  PageSize?: number
  /**
   * 总条数。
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
 * DeleteLiveWatermark请求参数结构体
 */
export interface DeleteLiveWatermarkRequest {
  /**
   * 水印 ID。
在添加水印接口 [AddLiveWatermark](/document/product/267/30154) 调用返回值中获取水印 ID。
或DescribeLiveWatermarks接口返回的水印ID。
   */
  WatermarkId: number
}

/**
 * UpdateLiveWatermark请求参数结构体
 */
export interface UpdateLiveWatermarkRequest {
  /**
   * 水印 ID。
在添加水印接口 [AddLiveWatermark](/document/product/267/30154) 调用返回值中获取水印 ID。
   */
  WatermarkId: number
  /**
   * 水印图片 URL。
URL中禁止包含的字符：
 ;(){}$>`#"\'|
   */
  PictureUrl: string
  /**
   * 显示位置，X轴偏移，单位是百分比，默认 0。
   */
  XPosition: number
  /**
   * 显示位置，Y轴偏移，单位是百分比，默认 0。
   */
  YPosition: number
  /**
   * 水印名称。
最长30字节。
   */
  WatermarkName?: string
  /**
   * 水印宽度，占直播原始画面宽度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始宽度。
   */
  Width?: number
  /**
   * 水印高度，占直播原始画面宽度百分比，建议高宽只设置一项，另外一项会自适应缩放，避免变形。默认原始高度。
   */
  Height?: number
  /**
   * 背景水印宽度。默认宽度1920。
   */
  BackgroundWidth?: number
  /**
   * 背景水印高度。默认高度1080。
   */
  BackgroundHeight?: number
}

/**
 * ModifyAuditKeywordLib返回参数结构体
 */
export interface ModifyAuditKeywordLibResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveRecord请求参数结构体
 */
export interface CreateLiveRecordRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 推流路径，与推流和播放地址中的 AppName保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 推流域名。多域名推流必须设置。
   */
  DomainName?: string
  /**
   * 录制开始时间。中国标准时间，需要 URLEncode(rfc3986)。如 2017-01-01 10:10:01，编码为：2017-01-01+10%3a10%3a01。
定时录制模式，必须设置该字段；实时视频录制模式，忽略该字段。
   */
  StartTime?: string
  /**
   * 录制结束时间。中国标准时间，需要 URLEncode(rfc3986)。如 2017-01-01 10:30:01，编码为：2017-01-01+10%3a30%3a01。
定时录制模式，必须设置该字段；实时录制模式，为可选字段。如果通过Highlight参数，设置录制为实时视频录制模式，其设置的结束时间不应超过当前时间+30分钟，如果设置的结束时间超过当前时间+30分钟或者小于当前时间或者不设置该参数，则实际结束时间为当前时间+30分钟。
   */
  EndTime?: string
  /**
   * 录制类型。
“video” : 音视频录制【默认】。
“audio” : 纯音频录制。
在定时录制模式或实时视频录制模式下，该参数均有效，不区分大小写。
   */
  RecordType?: string
  /**
   * 录制文件格式。其值为：
“flv”【默认】,“hls”,”mp4”,“aac”,”mp3”。
在定时录制模式或实时视频录制模式下，该参数均有效，不区分大小写。
   */
  FileFormat?: string
  /**
   * 开启实时视频录制模式标志。
0：不开启实时视频录制模式，即定时录制模式【默认】。见[示例一](#.E7.A4.BA.E4.BE.8B1-.E5.88.9B.E5.BB.BA.E5.AE.9A.E6.97.B6.E5.BD.95.E5.88.B6.E4.BB.BB.E5.8A.A1)。
1：开启实时视频录制模式。见[示例二](#.E7.A4.BA.E4.BE.8B2-.E5.88.9B.E5.BB.BA.E5.AE.9E.E6.97.B6.E5.BD.95.E5.88.B6.E4.BB.BB.E5.8A.A1)。
   */
  Highlight?: number
  /**
   * 开启 A+B=C混流C流录制标志。
0：不开启 A+B=C混流C流录制【默认】。
1：开启 A+B=C混流C流录制。
在定时录制模式或实时视频录制模式下，该参数均有效。
   */
  MixStream?: number
  /**
   * 录制流参数。当前支持以下参数：
record_interval - 录制分片时长，单位 秒，1800 - 7200。
storage_time - 录制文件存储时长，单位 秒。
eg. record_interval=3600&storage_time=2592000。
注：参数需要url encode。
在定时录制模式或实时视频录制模式下，该参数均有效。
   */
  StreamParam?: string
}

/**
 * 转码模板信息。
 */
export interface TemplateInfo {
  /**
   * <p>视频编码：h264/h265/origin，默认h264。</p><p>origin: 保持原始编码格式</p>
   */
  Vcodec?: string
  /**
   * <p>视频码率。范围：0kbps - 8000kbps。<br>0为保持原始码率。<br>注: 转码模板有码率唯一要求，最终保存的码率可能与输入码率有所差别。</p>
   */
  VideoBitrate?: number
  /**
   * <p>音频编码。默认为自动适配</p>
   */
  Acodec?: string
  /**
   * <p>音频码率。取值范围：0kbps - 500kbps。<br>默认0。</p>
   */
  AudioBitrate?: number
  /**
   * <p>宽，默认0。<br>范围[0-3000]<br>数值必须是2的倍数，0是原始宽度</p>
   */
  Width?: number
  /**
   * <p>高，默认0。<br>范围[0-3000]<br>数值必须是2的倍数，0是原始高度</p>
   */
  Height?: number
  /**
   * <p>帧率，默认0。<br>范围0-60fps</p>
   */
  Fps?: number
  /**
   * <p>关键帧间隔，单位：秒。<br>默认原始的间隔<br>范围2-6</p>
   */
  Gop?: number
  /**
   * <p>旋转角度，默认0。<br>可取值：0，90，180，270</p>
   */
  Rotate?: number
  /**
   * <p>编码质量：<br>baseline/main/high。默认baseline</p>
   */
  Profile?: string
  /**
   * <p>当设置的码率&gt;原始码率时，是否以原始码率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  BitrateToOrig?: number
  /**
   * <p>当设置的高度&gt;原始高度时，是否以原始高度为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  HeightToOrig?: number
  /**
   * <p>当设置的帧率&gt;原始帧率时，是否以原始帧率为准。<br>0：否， 1：是<br>默认 0。</p>
   */
  FpsToOrig?: number
  /**
   * <p>是否保留视频。0：否，1：是。</p>
   */
  NeedVideo?: number
  /**
   * <p>是否保留音频。0：否，1：是。</p>
   */
  NeedAudio?: number
  /**
   * <p>模板 ID。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。</p>
   */
  TemplateName?: string
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>是否是极速高清模板，0：否，1：是。默认0。</p>
   */
  AiTransCode?: number
  /**
   * <p>极速高清视频码率压缩比。<br>极速高清目标码率=VideoBitrate * (1-AdaptBitratePercent)</p><p>取值范围：0.0到0.5</p>
   */
  AdaptBitratePercent?: number
  /**
   * <p>是否以短边作为高度，0：否，1：是。默认0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShortEdgeAsHeight?: number
  /**
   * <p>DRM 加密类型，可选值：fairplay、normalaes、widevine。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DRMType?: string
  /**
   * <p>DRM 加密项，多个用|分割，可选值：AUDIO、SD、HD、UHD1、UHD2，后四个为一组，同组中的内容只能选一个。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DRMTracks?: string
  /**
   * <p>是否创建自适应码率，默认值 0。<br>0：否。<br>1：是。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsAdaptiveBitRate?: number
  /**
   * <p>自适应码率，子转码模板信息，当 IsAdaptiveBitRate 为 1 时有效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AdaptiveChildren?: Array<ChildTemplateInfo>
  /**
   * <p>是否按需转码，0 否，1 是。</p>
   */
  AudienceDrivenTranscode?: number
  /**
   * <p>按需转码人数阈值。</p>
   */
  AudienceThreshold?: number
}

/**
 * DescribeLiveStreamPushInfoList返回参数结构体
 */
export interface DescribeLiveStreamPushInfoListResponse {
  /**
   * 直播流的统计信息列表。
   */
  DataInfoList?: Array<PushDataInfo>
  /**
   * 所有在线流的总数量。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 当前数据所在页码。
   */
  PageNum?: number
  /**
   * 每页的在线流的个数。
   */
  PageSize?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CancelCommonMixStream请求参数结构体
 */
export interface CancelCommonMixStreamRequest {
  /**
   * 混流会话（申请混流开始到取消混流结束）标识 ID。
该值与CreateCommonMixStream中的MixStreamSessionId保持一致。
   */
  MixStreamSessionId: string
}

/**
 * DescribeLiveAvatarImageList请求参数结构体
 */
export type DescribeLiveAvatarImageListRequest = null

/**
 * 直播时移写入量数据。
 */
export interface TimeShiftWriteSizeData {
  /**
   * 区域。
   */
  Area: string
  /**
   * 时间，格式为：yyyy-mm-ddTHH:MM:SSZ。
   */
  Time: string
  /**
   * 写入量（单位：字节）
   */
  WriteSize: number
  /**
   * 域名。
   */
  Domain: string
  /**
   * 时移天数。
   */
  StorageDays: number
}

/**
 * SwitchBackupStream请求参数结构体
 */
export interface SwitchBackupStreamRequest {
  /**
   * 推流域名。
   */
  PushDomainName: string
  /**
   * 应用名称。
   */
  AppName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 查询接口获取到该流所有在推的上行 Sequence。指定要切到的目标上行 Sequence。
   */
  UpstreamSequence: string
}

/**
 * 直播拉流当前正在拉的文件信息。
 */
export interface RecentPullInfo {
  /**
   * 当前正在拉的文件地址。
   */
  FileUrl: string
  /**
   * 当前正在拉的文件偏移，单位：秒。
   */
  OffsetTime: number
  /**
   * 最新上报偏移信息时间。UTC格式。
如：2020-07-23T03:20:39Z。
注意：与北京时间相差八小时。
   */
  ReportTime: string
  /**
   * 已经轮播的次数。
   */
  LoopedTimes: number
}

/**
 * DescribePullTransformPushInfoList请求参数结构体
 */
export interface DescribePullTransformPushInfoListRequest {
  /**
   * utc开始时间，格式为：yyyy-mm-ddTHH:MM:SSZ，参考https://cloud.tencent.com/document/product/266/11732#I，
例如：北京时间2019-01-08 10:00:00，对应utc时间为：2019-01-08T10:00:00+08:00。
支持最近一个月的查询。
   */
  StartTime: string
  /**
   * utc结束时间，格式为：yyyy-mm-ddTHH:MM:SSZ，参考https://cloud.tencent.com/document/product/266/11732#I，
例如：北京时间2019-01-08 10:00:00，对应utc时间为：2019-01-08T10:00:00+08:00。
支持最近一个月的查询，时间跨度为一个月。
   */
  EndTime: string
  /**
   * 拉流转推任务Id。
   */
  TaskId: string
}

/**
 * DeleteLiveStreamMonitor请求参数结构体
 */
export interface DeleteLiveStreamMonitorRequest {
  /**
   * 监播任务ID
   */
  MonitorId: string
}

/**
 * DescribeLiveDelayInfoList返回参数结构体
 */
export interface DescribeLiveDelayInfoListResponse {
  /**
   * 延播信息列表。
   */
  DelayInfoList?: Array<DelayInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 客户端ip播放汇总信息。
 */
export interface ClientIpPlaySumInfo {
  /**
   * 客户端 IP，点分型。
   */
  ClientIp?: string
  /**
   * 客户端所在省份。
   */
  Province?: string
  /**
   * 总流量。
   */
  TotalFlux?: number
  /**
   * 总请求数。
   */
  TotalRequest?: number
  /**
   * 总失败请求数。
   */
  TotalFailedRequest?: number
  /**
   * 客户端所在国家。
   */
  CountryArea?: string
}

/**
 * CreateLiveSnapshotTemplate返回参数结构体
 */
export interface CreateLiveSnapshotTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveSmartEraseTemplate请求参数结构体
 */
export interface CreateLiveSmartEraseTemplateRequest {
  /**
   * <p>模板名称。长度上限：100字节。</p>
   */
  TemplateName: string
  /**
   * <p>擦除类型，如&quot;illegal audio|illegal image|logo|privacy protection 。</p>
   */
  Type: string
  /**
   * <p>描述信息。<br>长度上限：1024字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>关联的审核模板id, 表audio_conf 。</p><p>取值为DescribeAuditTemplates接口返回的AuditTemplates里面的TemplateId字段</p>
   */
  AuditConfId?: number
  /**
   * <p>天御图片审核策略BizType  Image 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Image&quot;的BizType值</p>
   */
  ImageBizType?: string
  /**
   * <p>天御音频审核策略BizType  ShortAudio 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;ShortAudio&quot;的BizType值</p>
   */
  AudioBizType?: string
  /**
   * <p>天御音频文本审核策略BizType  ShortAudio 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Text&quot;的BizType值</p>
   */
  AudioTextBizType?: string
  /**
   * <p>展示模式，取值 1:延时稳态展示; 3.实时动态展示。默认1 。</p>
   */
  DisplayMode?: number
  /**
   * <p>字幕延迟展示时间,单位毫秒。默认10000。</p>
   */
  DisplayDelayTime?: number
  /**
   * <p>隐私保护可选的类型名，包括人脸模糊、车牌模糊</p><p>枚举值：</p><ul><li>blur face： 人脸模糊</li><li>blur license plate： 车牌模糊</li><li>blur face|blur license plate： 复选</li></ul>
   */
  PrivacyProtection?: string
  /**
   * <p>音频处理可选项：静音擦除、哔音擦除，默认选择静音擦除</p><p>枚举值：</p><ul><li>0： 静音</li><li>1： 哔音</li></ul><p>默认值：0</p>
   */
  AudioErasureMode?: number
}

/**
 * 场景化视频结果文件上传COS时，需传入的信息。 需创建并授权LVB_QCSRole角色。
 */
export interface SceneStoreCosParam {
  /**
   * <p>Cos桶名称。</p>
   */
  CosBucketName?: string
  /**
   * <p>Cos桶地域。</p>
   */
  CosBucketRegion?: string
  /**
   * <p>存储路径。</p>
   */
  CosBucketPath?: string
}

/**
 * ModifyCasterMarkPicInfo请求参数结构体
 */
export interface ModifyCasterMarkPicInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 新的水印信息。
   */
  MarkPicInfo: CasterMarkPicInfo
}

/**
 * DescribeProIspPlaySumInfoList请求参数结构体
 */
export interface DescribeProIspPlaySumInfoListRequest {
  /**
   * 起始时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
注：EndTime 和 StartTime 只支持最近1天的数据查询。
   */
  EndTime: string
  /**
   * 统计的类型，可选值：”Province”(省份)，”Isp”(运营商)，“CountryOrArea”(国家或地区)。
   */
  StatType: string
  /**
   * 播放域名列表，不填则为全部。
   */
  PlayDomains?: Array<string>
  /**
   * 页号，范围是[1,1000]，默认值是1。
   */
  PageNum?: number
  /**
   * 每页个数，范围是[1,1000]，默认值是20。
   */
  PageSize?: number
  /**
   * 地域，可选值：Mainland，Oversea，China，Foreign，Global（默认值）；如果为空，查询总的数据；如果为“Mainland”，查询中国大陆的数据；如果为“Oversea”，则查询中国大陆以外的数据；如果为China，查询中国的数据（包括港澳台）；如果为Foreign，查询国外的数据（不包括港澳台）。
   */
  MainlandOrOversea?: string
  /**
   * 输出字段使用的语言，可选值：Chinese（默认值），English；目前国家，省份和运营商支持多语言。
   */
  OutLanguage?: string
}

/**
 * 转码总量数据
 */
export interface TranscodeTotalInfo {
  /**
   * 时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time?: string
  /**
   * 转码时长，单位：分钟。
   */
  Duration?: number
  /**
   * 编码方式，带模块，
示例：
liveprocessor_H264 =》直播转码-H264，
liveprocessor_H265 =》 直播转码-H265，
topspeed_H264 =》极速高清-H264，
topspeed_H265 =》极速高清-H265。
   */
  ModuleCodec?: string
  /**
   * 分辨率，
示例：540*480。
   */
  Resolution?: string
}

/**
 * DeleteLiveSmartEraseTemplate请求参数结构体
 */
export interface DeleteLiveSmartEraseTemplateRequest {
  /**
   * <p>模板 ID。</p>
   */
  TemplateId: number
}

/**
 * 用于场景化视频生成的参考视频素材。
 */
export interface SceneVideoReferenceVideoInfo {
  /**
   * <p>参考视频Url，需外网可访问。</p>
   */
  VideoUrl?: string
}

/**
 * CreateLiveAvatarScript返回参数结构体
 */
export interface CreateLiveAvatarScriptResponse {
  /**
   * <p>话术 ID。</p>
   */
  ScriptId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询当前正在推流的信息
 */
export interface StreamOnlineInfo {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 推流时间列表
   */
  PublishTimeList?: Array<PublishTime>
  /**
   * 应用名称。
   */
  AppName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 流是否推送到延播。
0 - 无延播，
1 - 有延播。
   */
  PushToDelay?: number
}

/**
 * CopyLiveAvatarRoom请求参数结构体
 */
export interface CopyLiveAvatarRoomRequest {
  /**
   * 新直播间名称。
   */
  Name: string
  /**
   * 源数字人直播间 ID。
   */
  SourceRoomId: string
  /**
   * 是否复制话术列表。默认：true。
   */
  IsCopyScript?: boolean
  /**
   * 操作者。
   */
  Operator?: string
}

/**
 * 用于场景化创作视频时用到的扩展参数信息。
 */
export interface SceneVideoExtraParam {
  /**
   * <p>指定输出分辨率。选项:720P, 1080P, 2K, 4K。</p>
   */
  Resolution?: string
  /**
   * <p>指定输出视频的宽高比，示例：16:9。</p>
   */
  AspectRatio?: string
  /**
   * <p>错峰模型，仅支持的模型可使用。</p>
   */
  OffPeak?: boolean
  /**
   * <p>自动添加水印，默认左上角添加 &quot;AI生成&quot; 标识。</p>
   */
  LogoAdd?: boolean
  /**
   * <p>使用音画同出。</p>
   */
  EnableAudio?: boolean
  /**
   * <p>生成背景音乐。</p>
   */
  EnableBgm?: boolean
  /**
   * <p>对输入的Prompt进行优化。</p>
   */
  EnablePromptEnhance?: boolean
  /**
   * <p>回调URL。</p>
   */
  CallbackUrl?: string
}

/**
 * DeleteLiveRecord请求参数结构体
 */
export interface DeleteLiveRecordRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 任务ID，由CreateLiveRecord接口返回。
   */
  TaskId: number
}

/**
 * StopLiveRecord请求参数结构体
 */
export interface StopLiveRecordRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 任务ID，由CreateLiveRecord接口返回。
   */
  TaskId: number
}

/**
 * 导播台布局详细参数。
 */
export interface CasterLayoutParam {
  /**
   * 布局层ID。
在画面最终渲染时，将按ID从小到大的顺序，由下至上渲染。
   */
  LayerId: number
  /**
   * 布局层宽度。单位为百分比，范围[0.0,1.0]，表示该层在最终画面上所占的比例值。
   */
  LayerWidth: number
  /**
   * 布局层高度。单位为百分比，范围[0.0,1.0]， 表示该层在最终画面上所占的比例值。
   */
  LayerHeight: number
  /**
   * 布局层位置x坐标。单位为百分比，范围[0.0,1.0]，表示该层在最终画面上x坐标所占的比例值。
   */
  LayerLocationX: number
  /**
   * 布局层位置Y坐标。单位为百分比，范围[0.0,1.0]， 表示该层在最终画面Y坐标上所占的比例值。
   */
  LayerLocationY: number
  /**
   * 是否启用抠图。
   */
  UsePortraitSegment?: boolean
}

/**
 * DescribeStreamPackageIngestStatistics返回参数结构体
 */
export interface DescribeStreamPackageIngestStatisticsResponse {
  /**
   * <p>输入流量数据</p>
   */
  DataInfoList?: Array<IngestStatisticsDataInfo>
  /**
   * <p>总输入用量</p>
   */
  TotalIngest?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveCallbackTemplate返回参数结构体
 */
export interface DeleteLiveCallbackTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSceneVideoTask返回参数结构体
 */
export interface CreateSceneVideoTaskResponse {
  /**
   * <p>输出的任务ID。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 批量操作域名相关接口，若其中个别域名操作失败将会跳过，相应的域名错误信息将统一汇总在此类型中
 */
export interface BatchDomainOperateErrors {
  /**
   * 操作失败的域名。
   */
  DomainName?: string
  /**
   * API3.0错误码。
   */
  Code?: string
  /**
   * API3.0错误信息。
   */
  Message?: string
}

/**
 * CreateLivePadTemplate请求参数结构体
 */
export interface CreateLivePadTemplateRequest {
  /**
   * <p>模板名称。<br>长度上限：255字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  TemplateName: string
  /**
   * <p>垫片内容。</p>
   */
  Url: string
  /**
   * <p>描述信息。<br>长度上限：1024字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>断流等待时间。<br>取值范围：0-30000。<br>单位：ms。</p>
   */
  WaitDuration?: number
  /**
   * <p>最大垫片时长。<br>取值范围：0 - 正无穷。<br>单位：ms。</p>
   */
  MaxDuration?: number
  /**
   * <p>垫片内容类型：<br>1：图片，2：视频。<br>默认值：1。</p>
   */
  Type?: number
  /**
   * <p>断流垫片触发条件</p><p>枚举值：</p><ul><li>0： 主动及异常断流</li><li>1： 异常断流</li></ul><p>默认值：0</p>
   */
  TriggerCondition?: number
}

/**
 * CopyCaster请求参数结构体
 */
export interface CopyCasterRequest {
  /**
   * 源导播台的ID
   */
  CasterId: number
  /**
   * 复制产生的新导播台名称
   */
  CasterName?: string
  /**
   * 复制产生的导播台推送到云直播的流id
注意：该流id不能与云直播中的流id重复
   */
  OutputStreamId?: string
}

/**
 * CreateAuditKeywords返回参数结构体
 */
export interface CreateAuditKeywordsResponse {
  /**
   * <p>添加成功的关键词 Id 列表。</p>
   */
  KeywordIds?: Array<string>
  /**
   * <p>重复关键词列表。</p>
   */
  DupInfos?: Array<AuditKeywordInfo>
  /**
   * <p>新增成功关键词列表</p>
   */
  Keywords?: AuditKeywordInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePullStreamTasks返回参数结构体
 */
export interface DescribeLivePullStreamTasksResponse {
  /**
   * 直播拉流任务信息列表。
   */
  TaskInfos?: Array<PullStreamTaskInfo>
  /**
   * 分页的页码。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 符合条件的总个数。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 限制可创建的最大任务数。
   */
  LimitTaskNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendTemporaryScriptToAvatarRoom请求参数结构体
 */
export interface SendTemporaryScriptToAvatarRoomRequest {
  /**
   * 数字人直播间 ID。
   */
  RoomId: string
  /**
   * 临时话术，最长不超过500字。
   */
  Content: string
}

/**
 * CreateCustomDictTemplate请求参数结构体
 */
export interface CreateCustomDictTemplateRequest {
  /**
   * <p>字幕热词模板。</p>
   */
  CustomDictTemplate: HotWordsTemplate
}

/**
 * CreateAuditKeywordLib请求参数结构体
 */
export interface CreateAuditKeywordLibRequest {
  /**
   * <p>自定义词库名称。</p>
   */
  Name: string
  /**
   * <p>自定义词库名称描述。</p>
   */
  Description: string
  /**
   * <p>处理建议。<br>可取值：Review 疑似，Block 违规。</p>
   */
  Suggestion: string
  /**
   * <p>匹配模式。<br>可取值：ExactMatch 精确匹配， FuzzyMatch 模糊匹配。</p>
   */
  MatchType: string
}

/**
 * DescribeAreaBillBandwidthAndFluxList请求参数结构体
 */
export interface DescribeAreaBillBandwidthAndFluxListRequest {
  /**
   * <p>起始时间点，使用UTC格式时间，例如：2019-01-08T10:00:00+08:00。注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p><p>参数格式：2019-01-08T10:00:00+08:00</p>
   */
  StartTime: string
  /**
   * <p>结束时间点，使用UTC格式时间，例如：2019-01-08T10:00:00+08:00。注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。起始和结束时间跨度不支持超过1天。</p><p>参数格式：2019-01-08T10:00:00+08:00</p>
   */
  EndTime: string
  /**
   * <p>直播播放域名，若不填，表示总体数据。</p>
   */
  PlayDomains?: Array<string>
}

/**
 * ModifyCasterOutputInfo返回参数结构体
 */
export interface ModifyCasterOutputInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveDomainReferer返回参数结构体
 */
export interface ModifyLiveDomainRefererResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMonitorReport返回参数结构体
 */
export interface DescribeMonitorReportResponse {
  /**
   * 媒体处理结果信息。
   */
  MPSResult?: MPSResult
  /**
   * 媒体诊断结果信息。
   */
  DiagnoseResult?: DiagnoseResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamOnlineList请求参数结构体
 */
export interface DescribeLiveStreamOnlineListRequest {
  /**
   * 推流域名。多域名用户需要填写 DomainName。
   */
  DomainName?: string
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。多路径用户需要填写 AppName。
   */
  AppName?: string
  /**
   * 取得第几页，默认1。
   */
  PageNum?: number
  /**
   * 每页大小，最大300000。 
取值：10~300000之间的任意整数。
默认值：10。
注意：尽量传入比当前总流数大的PageSize, 一次性拉走全部在线流，减少访问频次，推荐1分钟拉取一次。
   */
  PageSize?: number
  /**
   * 流名称，用于精确查询。
   */
  StreamName?: string
}

/**
 * DescribeRecordTask请求参数结构体
 */
export interface DescribeRecordTaskRequest {
  /**
   * 查询任务开始时间，Unix 时间戳。设置时间不早于当前时间之前90天的时间，且查询时间跨度不超过一周。
   */
  StartTime: number
  /**
   * 查询任务结束时间，Unix 时间戳。EndTime 必须大于 StartTime，设置时间不早于当前时间之前90天的时间，且查询时间跨度不超过一周。（注意：任务开始结束时间必须在查询时间范围内）。
   */
  EndTime: number
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 翻页标识，分批拉取时使用：当单次请求无法拉取所有数据，接口将会返回 ScrollToken，下一次请求携带该 Token，将会从下一条记录开始获取。
   */
  ScrollToken?: string
}

/**
 * DescribeLiveDomainCertBindings, DescribeLiveDomainCertBindingsGray接口返回的域名证书信息
 */
export interface LiveDomainCertBindings {
  /**
   * 域名。
   */
  DomainName?: string
  /**
   * 证书备注。与CertName同义。
   */
  CertificateAlias?: string
  /**
   * 证书类型。
0：自有证书
1：腾讯云ssl托管证书
   */
  CertType?: number
  /**
   * https状态。
1：已开启。
0：已关闭。
   */
  Status?: number
  /**
   * 证书过期时间。
注：此字段为北京时间（UTC+8时区）。
   */
  CertExpireTime?: string
  /**
   * 证书Id。
   */
  CertId?: number
  /**
   * 腾讯云ssl的证书Id。
   */
  CloudCertId?: string
  /**
   * 规则最后更新时间。
注：此字段为北京时间（UTC+8时区）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdateTime?: string
}

/**
 * P2P流信息。
 */
export interface XP2PDetailInfo {
  /**
   * CDN流量。
   */
  CdnBytes?: number
  /**
   * P2P流量。
   */
  P2pBytes?: number
  /**
   * 卡播人数。
   */
  StuckPeople?: number
  /**
   * 卡播次数。
   */
  StuckTimes?: number
  /**
   * 在线人数。
   */
  OnlinePeople?: number
  /**
   * 起播请求次数
   */
  Request?: number
  /**
   * 起播成功次数
   */
  RequestSuccess?: number
  /**
   * 时间，一分钟粒度，utc格式：yyyy-mm-ddTHH:MM:SSZ，参考https://cloud.tencent.com/document/product/266/11732#I。。
   */
  Time?: string
  /**
   * 类型，分live和vod两种。
   */
  Type?: string
  /**
   * 流ID。
   */
  StreamName?: string
  /**
   * AppId。
   */
  AppId?: string
}

/**
 * DescribeCustomDictTemplates返回参数结构体
 */
export interface DescribeCustomDictTemplatesResponse {
  /**
   * <p>字幕模板列表。</p>
   */
  CustomDictTemplates?: Array<HotWordsTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveAvatarScript请求参数结构体
 */
export interface ModifyLiveAvatarScriptRequest {
  /**
   * 数字人直播间话术 ID。
   */
  ScriptId: string
  /**
   * 话术标题，限制500字节。
   */
  Title?: string
  /**
   * 话术内容，限制1000字节。
   */
  Content?: string
  /**
   * 修改已有话术的位置。
比如已有话术三条，位置分别为100，200，300。
可将第三条话术改到第一条和第二条中间，则可指定第三条话术的位置为 150。
每次指定尽量取两条话术的中间位置，如50,150等，为后面顺序调整预留位置。
   */
  SpecifyPosition?: number
  /**
   * 操作者。
   */
  Operator?: string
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
 * DescribeLiveDomain请求参数结构体
 */
export interface DescribeLiveDomainRequest {
  /**
   * 域名。
   */
  DomainName: string
}

/**
 * DescribeCasterLayoutInfos返回参数结构体
 */
export interface DescribeCasterLayoutInfosResponse {
  /**
   * 导播台的布局列表。
   */
  LayoutInfos?: Array<CasterLayoutInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnhanceAvatarEditingPrompt请求参数结构体
 */
export interface EnhanceAvatarEditingPromptRequest {
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>用户写的原始、口语化的编辑要求（自然语言），不是增强后的结果</p>
   */
  Prompt: string
  /**
   * <p>需要提示词增强的图片</p><p>最大只能支持两张</p>
   */
  ImageUrls?: Array<string>
}

/**
 * ModifyLiveCallbackTemplate返回参数结构体
 */
export interface ModifyLiveCallbackTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveCallbackTemplates返回参数结构体
 */
export interface DescribeLiveCallbackTemplatesResponse {
  /**
   * 模板信息列表。
   */
  Templates?: Array<CallBackTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePushAuthKey返回参数结构体
 */
export interface DescribeLivePushAuthKeyResponse {
  /**
   * 推流鉴权key信息。
   */
  PushAuthKeyInfo?: PushAuthKeyInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePullStreamTaskStatus请求参数结构体
 */
export interface DescribeLivePullStreamTaskStatusRequest {
  /**
   * 任务 ID。
   */
  TaskId: string
}

/**
 * 直播审核图库删除图片详细结果。
 */
export interface AuditImageDeleteDetail {
  /**
   * <p>图片 Id。</p>
   */
  ImageId?: string
  /**
   * <p>图片名称</p>
   */
  Name?: string
  /**
   * <p>删除状态。<br>0：成功。<br>10104：原图不存在。<br>40201:  图库删图失败。<br>20201:  图库记录删除失败。</p>
   */
  Status?: number
  /**
   * <p>违规类型。<br>可取值：Normal: 正常 ，Polity: 政治，Porn: 色情，Sexy：性感，Ad: 广告，Illegal: 违法，Abuse: 谩骂，Terror: 暴恐，Spam: 灌水，Moan:呻吟。</p>
   */
  Label?: string
  /**
   * <p>错误信息。</p>
   */
  ErrMsg?: string
}

/**
 * RestartLivePullStreamTask请求参数结构体
 */
export interface RestartLivePullStreamTaskRequest {
  /**
   * 任务 Id。
   */
  TaskId: string
  /**
   * 操作人备注名称。
   */
  Operator: string
}

/**
 * DescribeOriginWhiteIpList请求参数结构体
 */
export interface DescribeOriginWhiteIpListRequest {
  /**
   * <p>播放域名</p>
   */
  Domain: string
}

/**
 * DeleteSubtitleTemplate返回参数结构体
 */
export interface DeleteSubtitleTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 导播台简略信息
 */
export interface CasterBriefInfo {
  /**
   * 导播台ID
   */
  CasterId?: number
  /**
   * 导播台名称
   */
  CasterName?: string
  /**
   * 导播台的描述
   */
  Description?: string
  /**
   * 开始计费时间，值为unix时间戳
   */
  StartBillingTime?: number
  /**
   * 结束计费时间，值为unix时间戳
   */
  StopBillingTime?: number
  /**
   * 创建时间，值为unix时间戳
   */
  CreateTime?: number
  /**
   * 导播台状态
0：停止状态，无预监，无主监
1：无预监，有主监
2：有预监，无主监
3：有预监，有主监
   */
  Status?: number
  /**
   * 导播台的过期时间，值为-1或unix时间戳。
当值为-1时，代表永不过期。
当值为特定unix时间戳时，代表过期时间为对应的时间，导播台在该时间自动停止。
   */
  ExpireTime?: number
  /**
   * 计费字段，该字段暂无作用
   */
  FeeType?: number
}

/**
 * DescribeCasterTransitionTypes请求参数结构体
 */
export interface DescribeCasterTransitionTypesRequest {
  /**
   * 导播台ID
   */
  CasterId: number
}

/**
 * 延播信息。
 */
export interface DelayInfo {
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径，与推流和播放地址中的 
 AppName 保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 延播时间，单位：秒。
   */
  DelayInterval?: number
  /**
   * 创建时间，UTC 时间。
注意：UTC时间和北京时间相差8小时。
例如：2019-06-18T12:00:00Z（为北京时间 2019 年 6 月 18 日 20 点 0 分 0 秒）。
   */
  CreateTime?: string
  /**
   * 过期时间，UTC 时间。
注意：UTC时间和北京时间相差8小时。
例如：2019-06-18T12:00:00Z（为北京时间 2019 年 6 月 18 日 20 点 0 分 0 秒）。
   */
  ExpireTime?: string
  /**
   * 当前状态:
-1：已过期。
1： 生效中。
   */
  Status?: number
}

/**
 * ModifyCasterMarkWordInfo返回参数结构体
 */
export interface ModifyCasterMarkWordInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSubtitleTemplate请求参数结构体
 */
export interface DeleteSubtitleTemplateRequest {
  /**
   * <p>字幕模板 ID 。</p>
   */
  TemplateId: number
}

/**
 * EnableOptimalSwitching返回参数结构体
 */
export interface EnableOptimalSwitchingResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 时移自适应码率子流信息。
 */
export interface TimeShiftSubStream {
  /**
   * 时移自适应码率子流转码模板ID。
   */
  TransCodeId?: number
}

/**
 * DescribeLiveStreamMonitor请求参数结构体
 */
export interface DescribeLiveStreamMonitorRequest {
  /**
   * 监播任务ID。
   */
  MonitorId: string
}

/**
 * DescribeLiveSnapshotRules请求参数结构体
 */
export type DescribeLiveSnapshotRulesRequest = null

/**
 * StopAvatarEditingLive请求参数结构体
 */
export interface StopAvatarEditingLiveRequest {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId: string
}

/**
 * DescribeAvatarRealtimeSession返回参数结构体
 */
export interface DescribeAvatarRealtimeSessionResponse {
  /**
   * <p>通道ID，通常是实时会话直播流ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时会话流的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li><li>not_exist： 不存在</li></ul>
   */
  Status?: string
  /**
   * <p>输出Mode</p>
   */
  CallMode?: string
  /**
   * <p>创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>开播时刻</p>
   */
  StartTime?: string
  /**
   * <p>结束时间，如果还没结束则该值为0</p>
   */
  EndTime?: string
  /**
   * <p>跟踪ID，用于查日志</p>
   */
  TraceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕热词模板。
 */
export interface HotWordsTemplate {
  /**
   * <p>模板 ID 。 CreateHotWordsTemplate 时，此参数不传。<br>ModifyHotWordsTemplate 时，此参数必传。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。 CreateHotWordsTemplate 必填。</p>
   */
  Name?: string
  /**
   * <p>描述</p>
   */
  Description?: string
  /**
   * <p>热词|权重， 逗号分隔。</p>
   */
  WordList?: string
  /**
   * <p>创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间。</p>
   */
  UpdateTime?: string
  /**
   * <p>词库类型. hotword:热词; term:术语词库。</p>
   */
  Type?: string
  /**
   * <p>术语库id,仅当type为term时有效。</p>
   */
  TermBase?: string
  /**
   * <p>术语时有效，源语言。</p>
   */
  Source?: string
  /**
   * <p>术语时有效，目标语言。</p>
   */
  Target?: string
  /**
   * <p>术语时有效，是否双向。</p>
   */
  Reversible?: boolean
  /**
   * <p>术语时有效，术语对。</p>
   */
  TermPhrase?: Array<TermPhrase>
}

/**
 * SwitchCasterToEmergency请求参数结构体
 */
export interface SwitchCasterToEmergencyRequest {
  /**
   * <p>导播台ID。</p>
   */
  CasterId: number
  /**
   * <p>是否启用从头开始播放功能，仅对单点播输入源生效</p><p>默认值：false</p>
   */
  FromBeginning?: boolean
}

/**
 * 数字人直播间临时话术信息。
 */
export interface AvatarTemporaryScriptInfo {
  /**
   * 话术内容。
   */
  Content?: string
  /**
   * 话术创建时间，UTC时间。
注意：UTC时间和北京时间相差八小时。
   */
  CreateTime?: string
}

/**
 * DeleteLiveRecordRule返回参数结构体
 */
export interface DeleteLiveRecordRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSubtitleTemplate返回参数结构体
 */
export interface CreateSubtitleTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveRecordRule请求参数结构体
 */
export interface DeleteLiveRecordRuleRequest {
  /**
   * 推流域名。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  AppName?: string
  /**
   * 流名称。
域名+AppName+StreamName唯一标识单个转码规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  StreamName?: string
}

/**
 * StopScreenshotTask请求参数结构体
 */
export interface StopScreenshotTaskRequest {
  /**
   * 截图任务ID。
   */
  TaskId: string
}

/**
 * CreateAvatarRealtimeSession返回参数结构体
 */
export interface CreateAvatarRealtimeSessionResponse {
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时编辑会话的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li></ul>
   */
  Status?: string
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>生成的直播画面转推失败信息</p>
   */
  RelayError?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePullTransformPushInfo请求参数结构体
 */
export interface DescribePullTransformPushInfoRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近三年的查询，查询开始和结束时间跨度不支持超过31天。
   */
  EndTime: string
  /**
   * 可选值：
Mainland：查询国内数据，
Oversea：则查询国外数据，
默认：查询国内+国外的数据。
   */
  MainlandOrOversea?: string
  /**
   * 可选值：  PullLivePushLive：拉流源类型为直播  PullVodPushLive：拉流源类型为点播  PullPicPushLive：拉流源类型为图片  默认：查询全部拉流源类型
   */
  SourceType?: string
}

/**
 * 术语对
 */
export interface TermPhrase {
  /**
   * <p>源语言。</p>
   */
  Source?: string
  /**
   * <p>目标语言。</p>
   */
  Target?: string
}

/**
 * ModifyLiveSmartEraseTemplate返回参数结构体
 */
export interface ModifyLiveSmartEraseTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBillBandwidthAndFluxList请求参数结构体
 */
export interface DescribeBillBandwidthAndFluxListRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
起始和结束时间跨度不支持超过31天。支持最近3年的数据查询
   */
  EndTime: string
  /**
   * 直播播放域名，若不填，表示总体数据。
   */
  PlayDomains?: Array<string>
  /**
   * 可选值：Mainland：查询国内数据，Oversea：则查询国外数据，默认：查询国内+国外的数据。
   */
  MainlandOrOversea?: string
  /**
   * 数据粒度，支持如下粒度：
5：5分钟粒度，（跨度不支持超过1天），
60：1小时粒度（跨度不支持超过一个月），
1440：天粒度（跨度不支持超过一个月）。
默认值：5。
   */
  Granularity?: number
  /**
   * 服务名称，可选值包括LVB(标准直播)，LEB(快直播)，不填则查LVB+LEB总值。
   */
  ServiceName?: string
  /**
   * 大区，映射表如下：
China Mainland 中国大陆
Asia Pacific I 亚太一区
Asia Pacific II 亚太二区
Asia Pacific III 亚太三区
Europe 欧洲
North America 北美
South America 南美
Middle East 中东
Africa 非洲。
   */
  RegionNames?: Array<string>
}

/**
 * AddCasterLayoutInfo请求参数结构体
 */
export interface AddCasterLayoutInfoRequest {
  /**
   * <p>导播台ID</p>
   */
  CasterId: number
  /**
   * <p>导播台布局参数信息。</p>
   */
  LayoutInfo: CasterLayoutInfo
}

/**
 * SendAvatarRealtimeText返回参数结构体
 */
export interface SendAvatarRealtimeTextResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>数字人口播的音频链接</p>
   */
  AudioUrl?: string
  /**
   * <p>本次数字人口播时长</p><p>单位：ms</p>
   */
  DurationMs?: number
  /**
   * <p>选用大模型时的问题</p>
   */
  Question?: string
  /**
   * <p>选用大模型时的答案</p>
   */
  Answer?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GenerateLiveAvatarScriptBroadcast返回参数结构体
 */
export interface GenerateLiveAvatarScriptBroadcastResponse {
  /**
   * 音频播报 URL。
   */
  PreviewAudioUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * flv格式特殊配置
 */
export interface FlvSpecialParam {
  /**
   * 是否开启边录边传，仅flv格式有效。
   */
  UploadInRecording?: boolean
}

/**
 * InsertTaskTemporaryFiles请求参数结构体
 */
export interface InsertTaskTemporaryFilesRequest {
  /**
   * 直播拉流任务 ID。
   */
  TaskId: string
  /**
   * 插播文件列表，支持一次性插播多个文件，文件个数最大支持30个。可在轮播过程中追加新的插播文件。
   */
  TemporaryFiles: Array<string>
  /**
   * 操作人名称。
   */
  Operator: string
  /**
   * 将文件插在当前轮播序列的指定位置后面。索引序列从1开始。默认为：0，表示播完当前文件立即播放插入文件。注意：索引不要超过当前总文件个数，否则按播完全部文件后再处理插播文件。
   */
  InsertAfterIndex?: number
  /**
   * 用于多个文件插播在同一个轮播序号之后时，可指定队列顺序。
0 - 最高优先级队列。默认值。
1 - 中等优先级队列。
2 - 最低优先级队列。
场景示例：
比如当前播放第2个文件，多个新文件插播在第2个文件之后，播完第二个轮播文件之后，优先播放InsertPriorityType为0的插播队列中的文件，再播放InsertPriorityType为1的插播队列中的文件，最后播放InsertPriorityType为2的插播队列文件。
如果插播无队列优先级要求，则无需使用此参数。
   */
  InsertPriorityType?: number
  /**
   * 插播上下文信息。由用户自定义传入。当播放到使用本此插播请求插入的文件时，在文件播放开始和文件播放结束的回调时，将此上下文信息通过创建任务携带的回调地址回调给用户。
注意：如果有关联每个插播文件的信息需要回调时，可将需要回调的信息自行拼接到插播文件URL上，通过回调信息中的URL进行读取使用。
   */
  InsertContext?: string
}

/**
 * DescribeLiveCallbackTemplate返回参数结构体
 */
export interface DescribeLiveCallbackTemplateResponse {
  /**
   * 回调模板信息。
   */
  Template?: CallBackTemplateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLivePullStreamTask请求参数结构体
 */
export interface CreateLivePullStreamTaskRequest {
  /**
   * 拉流源的类型：
PullLivePushLive -直播，
PullVodPushLive -点播，
PullPicPushLive -图片。
   */
  SourceType: string
  /**
   * 拉流源 url 列表。
SourceType 为直播（PullLivePushLive）只可以填1个，
SourceType 为点播（PullVodPushLive）可以填多个，上限30个。
当前支持的文件格式：flv，mp4，hls。
当前支持的拉流协议：http，https，rtmp，rtmps，rtsp，srt。
注意：
1. 建议优先使用 flv 文件，对于 mp4 未交织好的文件轮播推流易产生卡顿以及因为频繁拉取导致源产生大量源出口带宽成本，可通过点播转码进行重新交织后再轮播，或提前创建任务并开启本地模式。
2. 拒绝内网域名等攻击性拉流地址，如有使用，则做账号封禁处理。
3. 源文件请保持时间戳正常交织递增，避免因源文件异常影响推流及播放。
4. 视频编码格式仅支持: H264, H265。
5. 音频编码格式仅支持: AAC。
6. 点播源请使用小文件，尽量时长保持在1小时内，较大文件打开和续播耗时较久，耗时超过15秒会有无法正常转推风险。
7. 避免使用低频存储的文件，该类文件因低频存储，拉取时容易出现慢速，影响拉转推质量。
   */
  SourceUrls: Array<string>
  /**
   * 推流域名。
将拉取过来的流推到该域名。
注意：如果目标地址为非云直播，且样式不同于云直播，请使用 ToUrl 传入完整推流地址，详细用法请参考 ToUrl 参数说明。
   */
  DomainName: string
  /**
   * 推流路径。
将拉取过来的流推到该路径。
   */
  AppName: string
  /**
   * 推流名称。
将拉取过来的流推到该流名称。
   */
  StreamName: string
  /**
   * 开始时间。
使用 UTC 格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时。
   */
  StartTime: string
  /**
   * 结束时间，注意：1. 结束时间必须大于开始时间；2. 结束时间必须大于当前时间；3. 结束时间 和 开始时间 间隔必须小于30天。使用 UTC 格式时间，例如：2019-01-08T10:00:00Z。注意：北京时间值为 UTC 时间值 + 8 小时。
   */
  EndTime: string
  /**
   * 任务操作人备注。
   */
  Operator: string
  /**
   * 推流参数。
推流时携带自定义参数。
示例：
bak=1&test=2 。
   */
  PushArgs?: string
  /**
   * 选择需要回调的事件（不填则回调全部）：
TaskStart：任务启动回调，
TaskExit：任务停止回调，
VodSourceFileStart：从点播源文件开始拉流回调，
VodSourceFileFinish：从点播源文件拉流结束回调，
ResetTaskConfig：任务更新回调。

TaskAlarm: 用于告警事件通知，AlarmType 示例:
PullFileUnstable - 文件拉取不稳定，
PushStreamUnstable - 推流不稳定，
PullFileFailed - 文件拉取出错，
PushStreamFailed - 推流出现失败，
FileEndEarly - 文件提前结束。
   */
  CallbackEvents?: Array<string>
  /**
   * 点播拉流转推循环次数。默认：-1。
-1：无限循环，直到任务结束。
0：不循环。
>0：具体循环次数。次数和时间以先结束的为准。
注意：该配置仅对拉流源为点播时生效。
   */
  VodLoopTimes?: string
  /**
   * 点播更新SourceUrls后的播放方式：
ImmediateNewSource：立即播放新的拉流源内容；
ContinueBreakPoint：播放完当前正在播放的点播 url 后再使用新的拉流源播放。（旧拉流源未播放的点播 url 不会再播放）

注意：该配置生效仅对变更前拉流源为点播时生效。
   */
  VodRefreshType?: string
  /**
   * 自定义回调地址。
拉流转推任务相关事件会回调到该地址。
回调事件使用方法请查看：
https://cloud.tencent.com/document/product/267/32744
https://cloud.tencent.com/document/product/267/56208
   */
  CallbackUrl?: string
  /**
   * 其他参数。
示例: ignore_region  用于忽略传入地域, 内部按负载分配。
   */
  ExtraCmd?: string
  /**
   * 自定义任务 ID。
注：
1. 该自定义 ID 为可选参数，如果传入，请确保该账号下传入的 ID 唯一。
2. 该自定义 ID 用于防止重复发起请求时产生重复任务。后面也可以用 SpecifyTaskId 来修改或删除任务。
   */
  SpecifyTaskId?: string
  /**
   * 任务描述，限制 512 字节。不可以使用特殊字符，如Unicode的特殊字符集。
   */
  Comment?: string
  /**
   * 完整目标 URL 地址。
用法注意：如果使用该参数来传完整目标地址，则 DomainName, AppName, StreamName 需要传入空字符串，任务将会使用该 ToUrl 参数指定的目标地址。

使用该方式传入目标地址支持的协议有：
rtmp、rtmps、rtsp、rtp、srt。

注意：签名时间需要超过任务结束时间，避免因签名过期造成任务失败。
   */
  ToUrl?: string
  /**
   * 指定播放文件索引。
注意： 1. 从1开始，不大于SourceUrls中文件个数。
2. 该偏移仅在首次轮播时有效。
3. 提前创建的任务指定的偏移最长有效期为24小时，24小时后未开始的任务偏移失效。
   */
  FileIndex?: number
  /**
   * 指定播放文件偏移。
注意：
1. 单位：秒，配合FileIndex使用。
   */
  OffsetTime?: number
  /**
   * 备源的类型：
PullLivePushLive -直播，
PullVodPushLive -点播。
注意：
1. 仅当主源类型为直播源时，备源才会生效。
2. 主直播源拉流中断时，自动使用备源进行拉流。
3. 如果备源为点播文件时，则每次轮播完点播文件就检查主源是否恢复，如果主源恢复则自动切回到主源，否则继续拉备源。
   */
  BackupSourceType?: string
  /**
   * 备源 URL。
只允许填一个备源 URL
   */
  BackupSourceUrl?: string
  /**
   * 水印信息列表。
注意：
1. 最多支持4个不同位置的水印。
2. 水印图片 URL 请使用合法外网可访问地址。
3. 支持的水印图片格式：png，jpg，gif 等。
   */
  WatermarkList?: Array<PullPushWatermarkInfo>
  /**
   * 点播源是否启用本地推流模式，默认0，不启用。
0 - 不启用。
1 - 启用。
注意：启用本地模式后，会将源列表中的 MP4 文件进行本地下载，优先使用本地已下载文件进行推流，提高点播源推流稳定性。使用本地下载文件推流时，会产生增值费用。
   */
  VodLocalMode?: number
  /**
   * 录制模板 ID。
   */
  RecordTemplateId?: string
  /**
   * 新的目标地址，用于任务同时推两路场景。
   */
  BackupToUrl?: string
  /**
   * 直播转码模板，使用云直播的转码功能进行转码后再转推出去。转码模板需在云直播控制台创建。
   */
  TranscodeTemplateName?: string
}

/**
 * DeleteLiveSnapshotTemplate请求参数结构体
 */
export interface DeleteLiveSnapshotTemplateRequest {
  /**
   * 模板 ID。
1. 在创建截图模板接口 [CreateLiveSnapshotTemplate](/document/product/267/32624) 调用的返回值中获取。
2. 可以从接口 [DescribeLiveSnapshotTemplates](/document/product/267/32619) 中查询已创建的截图模板列表。
   */
  TemplateId: number
}

/**
 * StopAvatarEditingLive返回参数结构体
 */
export interface StopAvatarEditingLiveResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多个域名信息列表
 */
export interface DomainInfoList {
  /**
   * 域名。
   */
  Domain?: string
  /**
   * 明细信息。
   */
  DetailInfoList?: Array<DomainDetailInfo>
}

/**
 * 直播审核图库图片信息。
 */
export interface AuditImageInfo {
  /**
   * 图片名称。
   */
  Name: string
}

/**
 * CreateScreenshotTask请求参数结构体
 */
export interface CreateScreenshotTaskRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径。
   */
  AppName: string
  /**
   * 截图任务结束时间，Unix时间戳。设置时间必须大于StartTime及当前时间，且小于当前时间+7天。
   */
  EndTime: number
  /**
   * 截图模板ID，CreateLiveSnapshotTemplate 返回值。如果传入错误ID，则不拉起截图。
   */
  TemplateId: number
  /**
   * 截图任务开始时间，Unix时间戳。如果不填表示立即启动截图。EndTime - StartTime不能超过24小时。
   */
  StartTime?: number
  /**
   * 推流类型，默认0。取值：
0-直播推流。
1-合成流，即 A+B=C 类型混流。
   */
  StreamType?: number
  /**
   * 扩展字段，暂无定义。默认为空。
   */
  Extension?: string
}

/**
 * UnBindLiveDomainCert返回参数结构体
 */
export interface UnBindLiveDomainCertResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCaster返回参数结构体
 */
export interface DescribeCasterResponse {
  /**
   * 导播台信息
   */
  CasterInfo?: CasterInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 录制模板信息
 */
export interface RecordTemplateInfo {
  /**
   * 模板 ID。
   */
  TemplateId?: number
  /**
   * 模板名称。
   */
  TemplateName?: string
  /**
   * 描述信息。
   */
  Description?: string
  /**
   * FLV 录制参数。
   */
  FlvParam?: RecordParam
  /**
   * HLS 录制参数。
   */
  HlsParam?: RecordParam
  /**
   * MP4 录制参数。
   */
  Mp4Param?: RecordParam
  /**
   * AAC 录制参数。
   */
  AacParam?: RecordParam
  /**
   * 0：普通直播，
1：慢直播。
   */
  IsDelayLive?: number
  /**
   * HLS 录制定制参数。
   */
  HlsSpecialParam?: HlsSpecialParam
  /**
   * MP3 录制参数。
   */
  Mp3Param?: RecordParam
  /**
   * 是否去除水印。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoveWatermark?: boolean
  /**
   * 是否存储至cos
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosStore?: number
  /**
   * FLV 录制定制参数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlvSpecialParam?: FlvSpecialParam
}

/**
 * 播放错误码信息
 */
export interface ProIspPlayCodeDataInfo {
  /**
   * 国家或地区。
   */
  CountryAreaName?: string
  /**
   * 省份。
   */
  ProvinceName?: string
  /**
   * 运营商。
   */
  IspName?: string
  /**
   * 错误码为2开头的次数。
   */
  Code2xx?: number
  /**
   * 错误码为3开头的次数。
   */
  Code3xx?: number
  /**
   * 错误码为4开头的次数。
   */
  Code4xx?: number
  /**
   * 错误码为5开头的次数。
   */
  Code5xx?: number
}

/**
 * 并发录制路数
 */
export interface ConcurrentRecordStreamNum {
  /**
   * 时间点。
   */
  Time?: string
  /**
   * 路数。
   */
  Num?: number
}

/**
 * DescribeLiveAvatarScripts返回参数结构体
 */
export interface DescribeLiveAvatarScriptsResponse {
  /**
   * <p>数字人直播间话术信息列表。</p>
   */
  InfoList?: Array<AvatarScriptInfo>
  /**
   * <p>限制可创建的数字人直播间话术总条数。</p>
   */
  LimitCreateNum?: number
  /**
   * <p>当前数字人直播间话术总条数。</p>
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeDetailInfo返回参数结构体
 */
export interface DescribeLiveTranscodeDetailInfoResponse {
  /**
   * <p>统计数据列表。</p>
   */
  DataInfoList?: Array<TranscodeDetailInfo>
  /**
   * <p>页码。</p>
   */
  PageNum?: number
  /**
   * <p>每页个数。</p>
   */
  PageSize?: number
  /**
   * <p>总个数。</p>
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
 * CreateLivePullStreamTask返回参数结构体
 */
export interface CreateLivePullStreamTaskResponse {
  /**
   * 任务 Id 。
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePushAuthKey请求参数结构体
 */
export interface ModifyLivePushAuthKeyRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 是否启用，0：关闭，1：启用。
不传表示不修改当前值。
   */
  Enable?: number
  /**
   * 主鉴权key。
不传表示不修改当前值。
   */
  MasterAuthKey?: string
  /**
   * 备鉴权key。
不传表示不修改当前值。
   */
  BackupAuthKey?: string
  /**
   * 有效时间，单位：秒。
   */
  AuthDelta?: number
}

/**
 * DescribeProIspPlaySumInfoList返回参数结构体
 */
export interface DescribeProIspPlaySumInfoListResponse {
  /**
   * 总流量。
   */
  TotalFlux?: number
  /**
   * 总请求数。
   */
  TotalRequest?: number
  /**
   * 统计的类型。
   */
  StatType?: string
  /**
   * 每页的记录数。
   */
  PageSize?: number
  /**
   * 页号。
   */
  PageNum?: number
  /**
   * 总记录数。
   */
  TotalNum?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 省份，运营商，国家或地区汇总数据列表。
   */
  DataInfoList?: Array<ProIspPlaySumInfo>
  /**
   * 下载速度，单位：MB/s，计算方式：总流量/总时长。
   */
  AvgFluxPerSecond?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePlayAuthKey返回参数结构体
 */
export interface DescribeLivePlayAuthKeyResponse {
  /**
   * 播放鉴权key信息。
   */
  PlayAuthKeyInfo?: PlayAuthKeyInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveCallbackTemplates请求参数结构体
 */
export type DescribeLiveCallbackTemplatesRequest = null

/**
 * CreateLivePadRule请求参数结构体
 */
export interface CreateLivePadRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 模板 ID。
   */
  TemplateId: number
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 流名称。
注：如果本参数设置为非空字符串，规则将只对此推流起作用。
   */
  StreamName?: string
}

/**
 * DescribeSubtitleTemplates返回参数结构体
 */
export interface DescribeSubtitleTemplatesResponse {
  /**
   * <p>字幕模板列表。</p>
   */
  SubtitleTemplates?: Array<SubtitleTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveSnapshotRule请求参数结构体
 */
export interface DeleteLiveSnapshotRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
}

/**
 * 直播审核，关键词库信息。
 */
export interface AuditKeywordLibInfo {
  /**
   * <p>词库 Id。</p>
   */
  LibId?: string
  /**
   * <p>自定义词库名称。</p>
   */
  Name?: string
  /**
   * <p>自定义词库描述。</p>
   */
  Description?: string
  /**
   * <p>创建时间。UTC 格式，例如：2018-11-29T19:00:00Z。<br>注意：</p><ol><li>北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示。</li></ol>
   */
  CreateTime?: string
  /**
   * <p>处理建议。<br>可取值：Review 疑似，Block 违规。</p>
   */
  Suggestion?: string
  /**
   * <p>匹配模式。<br>可取值：ExactMatch 精确匹配， FuzzyMatch 模糊匹配。</p>
   */
  MatchType?: string
}

/**
 * CreateLiveTimeShiftRule请求参数结构体
 */
export interface CreateLiveTimeShiftRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。注：如果需要对所有AppName生效，可填写“*”。
   */
  AppName: string
  /**
   * 流名称。注：如果本参数设置为非空字符串，规则将只对此推流起作用。如果需要对所有StreamName生效，可填写“*”。
   */
  StreamName: string
  /**
   * 模板 ID。
   */
  TemplateId: number
}

/**
 * StopCasterPvw返回参数结构体
 */
export interface StopCasterPvwResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveAvatarScript返回参数结构体
 */
export interface DeleteLiveAvatarScriptResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAvatarEditingLive请求参数结构体
 */
export interface DescribeAvatarEditingLiveRequest {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId: string
}

/**
 * SwitchCasterToEmergency返回参数结构体
 */
export interface SwitchCasterToEmergencyResponse {
  /**
   * <p>备播状态，范围[0,1,2]</p><ol start="0"><li>正常直播状态</li><li>备播状态</li><li>备播切换正常直播中，在配置了延播时长时出现</li></ol>
   */
  EmergencyStatus?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterMarkWordInfos返回参数结构体
 */
export interface DescribeCasterMarkWordInfosResponse {
  /**
   * 导播台的文本信息列表。
   */
  MarkWordInfos?: Array<CasterMarkWordInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 一些素材库，用于实时会话过程中增加参考图等
 */
export interface LiveAvatarMaterials {
  /**
   * <p>切换场景所需要的参考图</p>
   */
  ImageUri: string
  /**
   * <p>每张参考图的唯一标识，由调用方自己定义，核心作用是后续能定点移除这张图</p>
   */
  ImageId?: string
  /**
   * <p>切换场景的类型</p><p>枚举值：</p><ul><li>object： 加手持物或者道具</li><li>garment： 换装</li><li>background： 换背景</li></ul><p>默认值：为空，表示服务端自动识别</p>
   */
  Kind?: string
  /**
   * <p>切换场景，配合参考图，更好的呈现效果</p>
   */
  UserText?: string
}

/**
 * DescribePushBandwidthAndFluxList请求参数结构体
 */
export interface DescribePushBandwidthAndFluxListRequest {
  /**
   * 查询开始时间点，精确到分钟粒度，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#52)。
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近两个月的查询，查询开始和结束时间跨度不支持超过31天。
   */
  StartTime: string
  /**
   * 查询结束时间点，精确到分钟粒度，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#52)。
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近两个月的查询，查询开始和结束时间跨度不支持超过31天。
   */
  EndTime: string
  /**
   * 域名，可以填多个，若不填，表示总体数据。
   */
  PushDomains?: Array<string>
  /**
   * 可选值：
Mainland：查询中国大陆（境内）数据，
Oversea：则查询国际/港澳台（境外）数据，
不填则默认查询全球地区（境内+境外）的数据。
   */
  MainlandOrOversea?: string
  /**
   * 数据粒度，支持如下粒度：
5：5分钟粒度，（跨度不支持超过1天），
60：1小时粒度（跨度不支持超过一个月），
1440：天粒度（跨度不支持超过一个月）。
默认值：5。
   */
  Granularity?: number
  /**
   * 大区，映射表如下：
China Mainland 中国大陆
Asia Pacific I 亚太一区
Asia Pacific II 亚太二区
Asia Pacific III 亚太三区
Europe 欧洲
North America 北美
South America 南美
Middle East 中东
Africa 非洲。
   */
  RegionNames?: Array<string>
  /**
   * 国家，映射表参照如下文档：
https://cloud.tencent.com/document/product/267/34019。
   */
  CountryNames?: Array<string>
}

/**
 * CreateLiveRecordRule请求参数结构体
 */
export interface CreateLiveRecordRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 模板 ID。
   */
  TemplateId: number
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 流名称。
注：如果本参数设置为非空字符串，规则将只对此推流起作用。
   */
  StreamName?: string
}

/**
 * ModifyLiveStreamMonitor请求参数结构体
 */
export interface ModifyLiveStreamMonitorRequest {
  /**
   * 监播任务ID。
   */
  MonitorId: string
  /**
   * 监播任务的名称。长度128字节以内（一个汉字两个字节）。
   */
  MonitorName?: string
  /**
   * 监播任务输出信息。
   */
  OutputInfo?: LiveStreamMonitorOutputInfo
  /**
   * 待监播的输入流信息。
   */
  InputList?: Array<LiveStreamMonitorInputInfo>
  /**
   * 监播事件通知策略。
   */
  NotifyPolicy?: LiveStreamMonitorNotifyPolicy
  /**
   * 智能语音识别语种：
0 关闭 1 中文 2 英文 3 日文 4 韩文。
   */
  AsrLanguage?: number
  /**
   * 智能文字识别语种：
0 关闭 1 中、英文。
   */
  OcrLanguage?: number
  /**
   * 语音识别输入流列表，1代表第一条输入流。
   */
  AiAsrInputIndexList?: Array<number | bigint>
  /**
   * 文字识别输入流列表，1代表第一条输入流。
   */
  AiOcrInputIndexList?: Array<number | bigint>
  /**
   * 是否开启断流检测。
   */
  CheckStreamBroken?: number
  /**
   * 是否开启低帧率检测。
   */
  CheckStreamLowFrameRate?: number
  /**
   * 是否存储监播事件到监播报告，以及是否允许查询监播报告。
   */
  AllowMonitorReport?: number
  /**
   * 是否开启格式诊断。
   */
  AiFormatDiagnose?: number
  /**
   * 是否开启内容质检。
   */
  AiQualityControl?: number
}

/**
 * ModifyLiveSnapshotTemplate返回参数结构体
 */
export interface ModifyLiveSnapshotTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLivePadTemplate请求参数结构体
 */
export interface DeleteLivePadTemplateRequest {
  /**
   * 模板 ID。
   */
  TemplateId: number
}

/**
 * DescribeTimeShiftStreamList请求参数结构体
 */
export interface DescribeTimeShiftStreamListRequest {
  /**
   * 查询范围起始时间，Unix 时间戳。
   */
  StartTime: number
  /**
   * 查询范围结束时间，Unix 时间戳。
   */
  EndTime: number
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 推流域名。
   */
  Domain?: string
  /**
   * 推流域名所属域名组。
   */
  DomainGroup?: string
  /**
   * 用户指定要返回的最大结果数，取值范围[0,100]，不指定或者指定为0时，API 
默认值为100。指定超过100时，API 强制使用100。指定值为负数时，接口返回错误。
   */
  PageSize?: number
  /**
   * 指定拉取的页码，不传时默认为1。
   */
  PageNum?: number
}

/**
 * CreateManagedEditingLive返回参数结构体
 */
export interface CreateManagedEditingLiveResponse {
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时编辑会话的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li></ul>
   */
  Status?: string
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>当前使用的模型</p>
   */
  Model?: string
  /**
   * <p>返回的托管rtc房间信息</p>
   */
  Rtc?: LiveAvatarRtcInfo
  /**
   * <p>渲染端进入RTC 房间时用的用户 ID</p><p>编辑好的视频就是用这个身份发布出来的。要看编辑结果，订阅这个用户的流就行。</p>
   */
  RenderUid?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveSmartEraseTemplate返回参数结构体
 */
export interface DescribeLiveSmartEraseTemplateResponse {
  /**
   * <p>直播智能擦除模板信息。</p>
   */
  Template?: SmartEraseTemplate
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 导播台布局参数。
 */
export interface CasterLayoutInfo {
  /**
   * <p>布局Index。</p>取值范围：[1, 1000]
   */
  LayoutIndex: number
  /**
   * <p>布局模板Id。有效值[1，20，21，31，32，41]当使用布局模板时，无需LayoutParams参数，导播台将使用模板布局参数。</p>
   */
  LayoutTemplateId?: number
  /**
   * <p>布局绑定的输入列表。按布局LayerId从小到大，按顺序排列。已有两个画面的布局为例，输入1对应LayerId为1，输入2对应的LayerId为2，该字段应该填入"1|2"。</p>
   */
  InputIndexList?: string
  /**
   * <p>详细的布局参数列表。</p>
   */
  LayoutParams?: Array<CasterLayoutParam>
  /**
   * <p>布局输出的宽度，单位为像素。默认为1280像素。注：该值仅在画中画布局，且未设置PgmWidth时生效。</p>
   */
  LayoutWidth?: number
  /**
   * <p>布局输出的高度，单位为像素。注：该参数仅在画中画布局，且未设置PgmHeight时生效。</p>
   */
  LayoutHeight?: number
}

/**
 * DescribeLiveWatermark请求参数结构体
 */
export interface DescribeLiveWatermarkRequest {
  /**
   * DescribeLiveWatermarks接口返回的水印 ID。
   */
  WatermarkId: number
}

/**
 * DescribeLiveAvatarRooms返回参数结构体
 */
export interface DescribeLiveAvatarRoomsResponse {
  /**
   * 数字人直播间信息列表。
   */
  InfoList?: Array<AvatarRoomInfo>
  /**
   * 限制可创建的数字人直播间总数。
   */
  LimitCreateNum?: number
  /**
   * 当前数字人直播间总个数。
   */
  TotalNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCustomDictTemplate返回参数结构体
 */
export interface CreateCustomDictTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 混流抠图参数
 */
export interface MixPortraitSegmentParams {
  /**
   * 抠图背景颜色，
常用的颜色有：
红色：0xcc0033。
黄色：0xcc9900。
绿色：0xcccc33。
蓝色：0x99CCFF。
黑色：0x000000。
白色：0xFFFFFF。
灰色：0x999999。
   */
  Color?: string
}

/**
 * DescribeLiveDomains返回参数结构体
 */
export interface DescribeLiveDomainsResponse {
  /**
   * 总记录数。
   */
  AllCount?: number
  /**
   * 域名详细信息列表。
   */
  DomainList?: Array<DomainInfo>
  /**
   * 可继续添加域名数量。
   */
  CreateLimitCount?: number
  /**
   * 启用的播放域名加速区域统计，数组元素分别为：中国大陆（境内），全球地区，国际/港澳台（境外）域名数量。
   */
  PlayTypeCount?: Array<number | bigint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveTimeShiftTemplate请求参数结构体
 */
export interface ModifyLiveTimeShiftTemplateRequest {
  /**
   * 时移模板id。
   */
  TemplateId: number
  /**
   * 模板名称。
仅支持中文、英文、数字、_、-。
   */
  TemplateName?: string
  /**
   * 描述信息。
长度上限：1024字节。
仅支持中文、英文、数字、_、-。
   */
  Description?: string
  /**
   * 时移时长。
单位：s。
   */
  Duration?: number
  /**
   * 分片时长。
可取3-10。
单位：s。
默认值：5。
   */
  ItemDuration?: number
  /**
   * 是否去除水印。
传true则将录制原始流。
默认值：false。
   */
  RemoveWatermark?: boolean
  /**
   * 转码流id列表。
此参数仅在 RemoveWatermark为false时生效。
   */
  TranscodeTemplateIds?: Array<number | bigint>
  /**
   * 地域。
Mainland：中国大陆。
Overseas：海外及港澳台地区。
默认值：Mainland。
   */
  Area?: string
}

/**
 * ModifyLiveDomainCertBindings返回参数结构体
 */
export interface ModifyLiveDomainCertBindingsResponse {
  /**
   * <p>DomainNames 入参中，与证书不匹配的域名列表，将会跳过处理。</p>
   */
  MismatchedDomainNames?: Array<string>
  /**
   * <p>操作失败的域名及错误码，错误信息，包括MismatchedDomainNames中的域名。</p>
   */
  Errors?: Array<BatchDomainOperateErrors>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveRecordRules请求参数结构体
 */
export type DescribeLiveRecordRulesRequest = null

/**
 * 直播审核（内容安全）场景明细。
 */
export interface CMSSceneDetail {
  /**
   * <p>策略信息</p>
   */
  BizInfos?: Array<CMSBizInfo>
  /**
   * <p>SceneID 。</p>
   */
  SceneID?: string
}

/**
 * 每个域名的统计信息。
 */
export interface DomainDetailInfo {
  /**
   * 国内还是国外:
Mainland: 表示国内数据。
Oversea: 表示国外数据。
   */
  MainlandOrOversea?: string
  /**
   * 带宽，单位: Mbps。
   */
  Bandwidth?: number
  /**
   * 流量，单位: MB。
   */
  Flux?: number
  /**
   * 人数。
   */
  Online?: number
  /**
   * 请求数。
   */
  Request?: number
}

/**
 * DescribeCasterUserStatus请求参数结构体
 */
export type DescribeCasterUserStatusRequest = null

/**
 * DescribeLiveStreamMonitor返回参数结构体
 */
export interface DescribeLiveStreamMonitorResponse {
  /**
   * 直播监播任务相关信息。
   */
  LiveStreamMonitor?: LiveStreamMonitorInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPullStreamStatus返回参数结构体
 */
export interface ModifyPullStreamStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveTimeShiftRule请求参数结构体
 */
export interface DeleteLiveTimeShiftRuleRequest {
  /**
   * 推流域名。
域名+AppName+StreamName唯一标识单个时移规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
域名+AppName+StreamName唯一标识单个时移规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  AppName: string
  /**
   * 流名称。
域名+AppName+StreamName唯一标识单个时移规则，如需删除需要强匹配，例如AppName为空也需要传空字符串进行强匹配。
   */
  StreamName: string
}

/**
 * 场景化视频输出信息。
 */
export interface SceneVideoOutputInfo {
  /**
   * <p>输出信息。</p>
   */
  Info?: string
  /**
   * <p>输出类型。</p>
   */
  Type?: string
}

/**
 * 通用混流输入参数。
 */
export interface CommonMixInputParam {
  /**
   * 输入流名称。80字节以内，仅含字母、数字以及下划线的字符串。
当LayoutParams.InputType=0(音视频)/4(纯音频)/5(纯视频)时，该值为需要混流的流名称。
当LayoutParams.InputType=2(图片)/3(画布)时，该值仅用作标识输入，可用类似Canvas1、Pictrue1的名称。
   */
  InputStreamName: string
  /**
   * 输入流布局参数。
   */
  LayoutParams: CommonMixLayoutParams
  /**
   * 输入流裁剪参数。
   */
  CropParams?: CommonMixCropParams
  /**
   * 抠图参数。
   */
  PortraitSegmentParams?: MixPortraitSegmentParams
}

/**
 * DescribeStreamPlayInfoList请求参数结构体
 */
export interface DescribeStreamPlayInfoListRequest {
  /**
   * <p>起始时间点，接口查询支持两种时间格式：<br>1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I<br>2）yyyy-MM-dd HH:mm:ss：使用此格式时，默认代表北京时间。<br>开始时间和结束时间的格式需要保持一致。</p>
   */
  StartTime: string
  /**
   * <p>结束时间点，接口查询支持两种时间格式：<br>1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I<br>2）yyyy-MM-dd HH:mm:ss：使用此格式时，默认代表北京时间。<br>开始时间和结束时间的格式需要保持一致。结束时间和开始时间跨度不支持超过24小时，支持距当前时间一个月内的数据查询。</p>
   */
  EndTime: string
  /**
   * <p>播放域名，<br>若不填，则为查询所有播放域名的在线流数据。</p>
   */
  PlayDomain?: string
  /**
   * <p>流名称，精确匹配。<br>若不填，则为查询总体播放数据。</p>
   */
  StreamName?: string
  /**
   * <p>该参数暂不可用。</p>
   */
  AppName?: string
  /**
   * <p>服务名称，可选值包括LVB(标准直播)，LEB(快直播)，不填则查LVB+LEB总值。</p>
   */
  ServiceName?: string
}

/**
 * CreateLiveCallbackTemplate请求参数结构体
 */
export interface CreateLiveCallbackTemplateRequest {
  /**
   * 模板名称。
长度上限：255字节。
仅支持中文、英文、数字、_、-。
   */
  TemplateName: string
  /**
   * 描述信息。
长度上限：1024字节。
仅支持中文、英文、数字、_、-。
   */
  Description?: string
  /**
   * 开播回调 URL，
相关协议文档：[事件消息通知](/document/product/267/32744)。
   */
  StreamBeginNotifyUrl?: string
  /**
   * 断流回调 URL，
相关协议文档：[事件消息通知](/document/product/267/32744)。
   */
  StreamEndNotifyUrl?: string
  /**
   * 录制文件回调 URL，
相关协议文档：[事件消息通知](/document/product/267/32744)。
   */
  RecordNotifyUrl?: string
  /**
   * 录制状态回调 URL ，
相关协议文档：[事件消息通知](/document/product/267/32744)。
   */
  RecordStatusNotifyUrl?: string
  /**
   * 截图回调 URL，
相关协议文档：[事件消息通知](/document/product/267/32744)。
   */
  SnapshotNotifyUrl?: string
  /**
   * 鉴黄回调 URL ，
相关协议文档：[事件消息通知](/document/product/267/32741)。
   */
  PornCensorshipNotifyUrl?: string
  /**
   * 回调 Key，回调 URL 公用，回调签名详见事件消息通知文档。
[事件消息通知](/document/product/267/32744)。
   */
  CallbackKey?: string
  /**
   * 参数已弃用。
   */
  StreamMixNotifyUrl?: string
  /**
   * 推流异常回调 URL。
   */
  PushExceptionNotifyUrl?: string
  /**
   * 音频审核回调 URL。
   */
  AudioAuditNotifyUrl?: string
  /**
   * 录制异常回调 URL。
   */
  RecordExceptionNotifyUrl?: string
  /**
   * 录制异常回调级别，可选择：error、warning、info。
   */
  RecordExceptionLevels?: Array<string>
}

/**
 * CreateAuditKeywordLib返回参数结构体
 */
export interface CreateAuditKeywordLibResponse {
  /**
   * <p>新建的词库 Id。</p>
   */
  LibId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 推断流事件信息。
 */
export interface StreamEventInfo {
  /**
   * 应用名称。
   */
  AppName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 推流开始时间。
UTC 格式时间，例如：2019-01-07T12:00:00Z。
   */
  StreamStartTime?: string
  /**
   * 推流结束时间。
UTC 格式时间，例如：2019-01-07T15:00:00Z。
   */
  StreamEndTime?: string
  /**
   * 停止原因。
   */
  StopReason?: string
  /**
   * 推流持续时长，单位：秒。
   */
  Duration?: number
  /**
   * 主播 IP。
当客户端为内网推流时，展示为: - 。
   */
  ClientIp?: string
  /**
   * 分辨率。
   */
  Resolution?: string
}

/**
 * DeleteRecordTask返回参数结构体
 */
export interface DeleteRecordTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyCasterOutputInfo请求参数结构体
 */
export interface ModifyCasterOutputInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 导播台推流参数信息。
   */
  OutputInfo: CasterOutputInfo
}

/**
 * DeleteLiveSmartEraseTemplate返回参数结构体
 */
export interface DeleteLiveSmartEraseTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SwitchAvatarRealtimePrompt返回参数结构体
 */
export interface SwitchAvatarRealtimePromptResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>动作类型</p><p>枚举值：</p><ul><li>switch： 切换</li><li>remove： 删除</li></ul>
   */
  OpType?: string
  /**
   * <p>本次操作的个数</p><p>单位：个</p>
   */
  ImageNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveTranscodeRule请求参数结构体
 */
export interface CreateLiveTranscodeRuleRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致。如果只绑定域名，则此处填""。
   */
  AppName: string
  /**
   * 流名称。已废弃该字段，请传入空字符串。
   */
  StreamName: string
  /**
   * 指定已有的模板Id。
   */
  TemplateId: number
}

/**
 * 数字人主播信息。
 */
export interface AvatarAnchorInfo {
  /**
   * 主播昵称。同一个主播可以存在多个数字人ID。
   */
  AnchorName?: string
  /**
   * 主播 ID。用于标识主播形象。同一个主播ID可存在竖屏和横屏两种数字人。
   */
  AnchorId?: string
  /**
   * 主播性别。male-男性，femal-女性。
   */
  AnchorGender?: string
  /**
   * 形象图片。
   */
  PoseImage?: string
  /**
   * 主播形象图片的分辨率。
   */
  PoseImageResolution?: string
  /**
   * 形象预览视频段。
   */
  ReferenceVideoSegmentUrl?: string
  /**
   * 横屏数字人信息。
   */
  HorizontalAvatar?: AvatarImageInfo
  /**
   * 竖屏数字人信息。
   */
  VerticalAvatar?: AvatarImageInfo
  /**
   * 推荐音色。
   */
  SuggestTimbreKey?: string
}

/**
 * DropLiveStream请求参数结构体
 */
export interface DropLiveStreamRequest {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 您的推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
}

/**
 * 播放错误码信息
 */
export interface HttpStatusData {
  /**
   * 数据时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time: string
  /**
   * 播放状态码详细信息。
   */
  HttpStatusInfoList: Array<HttpStatusInfo>
}

/**
 * CreateCommonMixStream请求参数结构体
 */
export interface CreateCommonMixStreamRequest {
  /**
   * 混流会话（申请混流开始到取消混流结束）标识 ID。80字节以内，仅含字母、数字以及下划线的字符串。
   */
  MixStreamSessionId: string
  /**
   * 混流输入流列表。
   */
  InputStreamList: Array<CommonMixInputParam>
  /**
   * 混流输出流参数。
   */
  OutputParams: CommonMixOutputParams
  /**
   * 输入模板 ID，若设置该参数，将按默认模板布局输出，无需填入自定义位置参数。
不填默认为0。
两输入源支持10，20，30，40，50。
三输入源支持310，390，391。
四输入源支持410。
五输入源支持510，590。
六输入源支持610。
   */
  MixStreamTemplateId?: number
  /**
   * 混流的特殊控制参数。如无特殊需求，无需填写。
   */
  ControlParams?: CommonMixControlParams
}

/**
 * DeleteCasterMarkPicInfo请求参数结构体
 */
export interface DeleteCasterMarkPicInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 需要删除的水印Index。
   */
  MarkPicIndex: number
}

/**
 * DeleteLiveAvatarCloneFigure请求参数结构体
 */
export interface DeleteLiveAvatarCloneFigureRequest {
  /**
   * <p>待查的克隆形象的TaskId</p>
   */
  TaskId: string
}

/**
 * CreateCaster返回参数结构体
 */
export interface CreateCasterResponse {
  /**
   * <p>导播台ID</p>
   */
  CasterId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeStreamPackageOutputStatistics请求参数结构体
 */
export interface DescribeStreamPackageOutputStatisticsRequest {
  /**
   * <p>查询起始时间，RFC3339 格式，如 2026-08-24T00:00:00+08:00</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，RFC3339 格式，如 2026-08-24T00:00:00+08:00；必须晚于 StartTime</p>
   */
  EndTime?: string
  /**
   * <p>频道ID列表，不传则查全部频道</p>
   */
  ChannelIds?: Array<string>
  /**
   * <p>频道类型过滤，枚举值：LiveChannel</p>
   */
  Types?: Array<string>
  /**
   * <p>维度，false(默认): summary 汇总模式；true: detail 明细模式（按时间拆分），当为false时粒度不生效</p>
   */
  Dimension?: boolean
  /**
   * <p>时间粒度（分钟），支持5（默认）/ 60 / 1440</p>
   */
  Granularity?: number
}

/**
 * 推流数据信息
 */
export interface PushDataInfo {
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 推流路径。
   */
  AppName: string
  /**
   * 推流客户端 IP。
   */
  ClientIp: string
  /**
   * 接流服务器 IP。
   */
  ServerIp: string
  /**
   * 推流视频帧率，单位: Hz。
   */
  VideoFps: number
  /**
   * 推流视频码率，单位: bps。
   */
  VideoSpeed: number
  /**
   * 推流音频帧率，单位: Hz。
   */
  AudioFps: number
  /**
   * 推流音频码率，单位: bps。
   */
  AudioSpeed: number
  /**
   * 推流域名。
   */
  PushDomain: string
  /**
   * 推流开始时间。
   */
  BeginPushTime: string
  /**
   * 音频编码格式，
例："AAC"。
   */
  Acodec: string
  /**
   * 视频编码格式，
例："H264"。
   */
  Vcodec: string
  /**
   * 分辨率。
   */
  Resolution: string
  /**
   * 采样率。
   */
  AsampleRate: number
  /**
   * metadata 中的音频码率，单位: bps。
   */
  MetaAudioSpeed: number
  /**
   * metadata 中的视频码率，单位: bps。
   */
  MetaVideoSpeed: number
  /**
   * metadata 中的帧率。
   */
  MetaFps: number
}

/**
 * 直播审核删除关键词结果详情。
 */
export interface AuditKeywordDeleteDetail {
  /**
   * 关键词 Id。
   */
  KeywordId?: string
  /**
   * 关键词内容。
   */
  Content?: string
  /**
   * 是否删除成功。
   */
  Deleted?: boolean
  /**
   * 如果删除失败，错误信息。
   */
  Error?: string
}

/**
 * 导播台信息
 */
export interface CasterInfo {
  /**
   * <p>导播台ID</p>
   */
  CasterId?: number
  /**
   * <p>导播台名称</p>
   */
  CasterName?: string
  /**
   * <p>导播台上一次启动pgm的时间，值为unix时间戳。</p>
   */
  StartLiveTime?: number
  /**
   * <p>导播台的描述</p>
   */
  Description?: string
  /**
   * <p>导播台创建时间，值为unix时间戳。</p>
   */
  CreateTime?: number
  /**
   * <p>导播台状态<br>0：停止状态，无预监，无主监<br>1：无预监，有主监<br>2：有预监，无主监<br>3：有预监，有主监</p>
   */
  Status?: number
  /**
   * <p>导播台的过期时间戳。值为-1或unix时间戳。<br>默认值为-1。 当值为-1时，表示该导播台永不过期。<br>当值为正常unix时间戳时，导播台将在该时间过期。<br>导播台过期后，预监与主监画面将自动停止，转推自动停止。<br>点播、直播url将停止转拉，推流url需自行停止推流。</p>
   */
  ExpireTime?: number
  /**
   * <p>导播台延时播放时间，单位为秒。</p>
   */
  DelayTime?: number
  /**
   * <p>导播台主监输出的宽度，单位为像素。</p>
   */
  PgmWidth?: number
  /**
   * <p>导播台主监输出的高度，单位为像素。</p>
   */
  PgmHeight?: number
  /**
   * <p>导播台主监输出的帧率。</p>
   */
  PgmFps?: number
  /**
   * <p>导播台主监输出的码率，单位为kbps</p>
   */
  PgmBitRate?: number
  /**
   * <p>导播台主监输出的音频码率，单位为kbps。</p>
   */
  PgmAudioBitRate?: number
  /**
   * <p>导播台的计费类型。<br>0 通用型 1 播单型。<br>注： 本参数暂无作用。</p>
   */
  FeeType?: number
  /**
   * <p>录制模板id。</p>
   */
  RecordTemplateId?: number
  /**
   * <p>录制状态。<br>0：未录制<br>1：录制中</p>
   */
  RecordStatus?: number
  /**
   * <p>录制接口返回的taskid</p>
   */
  RecordTaskId?: string
  /**
   * <p>导播台主监输出的编码方式</p><p>枚举值：</p><ul><li>h264： h264编码</li><li>h265： h265编码</li></ul><p>默认值：h264</p>
   */
  PgmVcodec?: string
}

/**
 * DeleteAuditTemplate请求参数结构体
 */
export interface DeleteAuditTemplateRequest {
  /**
   * <p>审核模板 ID 。</p>
   */
  TemplateId: number
}

/**
 * CreateLiveSmartEraseRule返回参数结构体
 */
export interface CreateLiveSmartEraseRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveDomainReferer返回参数结构体
 */
export interface DescribeLiveDomainRefererResponse {
  /**
   * 域名 Referer 黑白名单配置。
   */
  RefererAuthConfig: RefererAuthConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePadTemplate请求参数结构体
 */
export interface DescribeLivePadTemplateRequest {
  /**
   * 模板id。
   */
  TemplateId: number
}

/**
 * DeleteLiveAvatarScript请求参数结构体
 */
export interface DeleteLiveAvatarScriptRequest {
  /**
   * 话术ID。
   */
  ScriptId: string
}

/**
 * 直播智能擦除模板。
 */
export interface SmartEraseTemplate {
  /**
   * <p>模板id。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。</p>
   */
  TemplateName?: string
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>擦除类型，如&quot;illegal audio|illegal image|logo|privacy protection 。</p>
   */
  Type?: string
  /**
   * <p>关联的审核模板id, 表audio_conf 。</p><p>取值为DescribeAuditTemplates接口返回的AuditTemplates里面的TemplateId字段</p>
   */
  AuditConfId?: number
  /**
   * <p>天御图片审核策略BizType  Image 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Image&quot;的BizType值</p>
   */
  ImageBizType?: string
  /**
   * <p>天御音频审核策略BizType  ShortAudio 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;ShortAudio&quot;的BizType值</p>
   */
  AudioBizType?: string
  /**
   * <p>天御音频文本审核策略BizType  ShortAudio 。</p><p>取值为DescribeAuditTemplates返回的SceneInfos下BizInfos里面的对应的StrategyType为&quot;Text&quot;的BizType值</p>
   */
  AudioTextBizType?: string
  /**
   * <p>模板创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>模板修改时间。</p>
   */
  UpdateTime?: string
  /**
   * <p>展示模式，取值 1:延时稳态展示; 3.实时动态展示。默认1 。</p>
   */
  DisplayMode?: number
  /**
   * <p>字幕延迟展示时间,单位毫秒。默认10000。</p>
   */
  DisplayDelayTime?: number
  /**
   * <p>仅当擦除类型选择了违规音频，该项可见</p><p>枚举值：</p><ul><li>blur face： 人脸模糊</li><li>blur license plate： 车牌模糊</li></ul>
   */
  PrivacyProtection?: string
  /**
   * <p>仅当擦除类型选择了“隐私保护”后，该项可见</p><p>枚举值：</p><ul><li>0： 静音</li><li>1： 哔音</li></ul>
   */
  AudioErasureMode?: number
}

/**
 * DescribeHttpStatusInfoList请求参数结构体
 */
export interface DescribeHttpStatusInfoListRequest {
  /**
   * 起始时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  EndTime: string
  /**
   * 播放域名列表。
   */
  PlayDomains?: Array<string>
}

/**
 * StartLiveStreamMonitor请求参数结构体
 */
export interface StartLiveStreamMonitorRequest {
  /**
   * 监播ID。
   */
  MonitorId: string
  /**
   * 监播画面声音InputIndex,支持多个输入声音。
取值范围 InputIndex必须已经存在。
不填默认无声音输出。
   */
  AudibleInputIndexList?: Array<number | bigint>
}

/**
 * DescribeCaster请求参数结构体
 */
export interface DescribeCasterRequest {
  /**
   * 需查询的导播台ID
   */
  CasterId: number
}

/**
 * DescribeAIGCTaskStatus返回参数结构体
 */
export interface DescribeAIGCTaskStatusResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>FINISHED： 1</li></ul>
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
   * <p>请求参数</p>
   */
  RequestBody?: string
  /**
   * <p>任务类型</p>
   */
  TaskType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveDomain请求参数结构体
 */
export interface DeleteLiveDomainRequest {
  /**
   * 要删除的域名
   */
  DomainName: string
  /**
   * 类型。0-推流，1-播放
   */
  DomainType: number
}

/**
 * DeleteLiveTimeShiftTemplate返回参数结构体
 */
export interface DeleteLiveTimeShiftTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePushAuthKey返回参数结构体
 */
export interface ModifyLivePushAuthKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用于场景化生视频创作的参考图片信息。
 */
export interface SceneVideoReferenceImageInfo {
  /**
   * <p>输入的参考图Url，需外网可访问。</p>
   */
  ImageUrl?: string
  /**
   * <p>针对该参考图的Prompt描述，仅部分模型是支持。</p>
   */
  Text?: string
  /**
   * <p>参考类型。</p>
   */
  ReferenceType?: string
}

/**
 * DescribeScreenshotTask返回参数结构体
 */
export interface DescribeScreenshotTaskResponse {
  /**
   * 翻页标识，当请求未返回所有数据，该字段表示下一条记录的 Token。当该字段为空，说明已无更多数据。
   */
  ScrollToken?: string
  /**
   * 截图任务列表。当该字段为空，说明已返回所有数据。
   */
  TaskList?: Array<ScreenshotTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPullStreamConfig请求参数结构体
 */
export interface ModifyPullStreamConfigRequest {
  /**
   * <p>配置 ID。<br>获取来源：</p><ol><li>创建拉流配置接口CreatePullStreamConfig返回的配置 ID。</li><li>通过查询接口DescribePullStreamConfigs获取配置 ID。</li></ol>
   */
  ConfigId: string
  /**
   * <p>源 URL，用于拉流的地址。目前可支持直播流及点播文件。<br>注意：</p><ol><li>多个点播 URL 之间使用空格拼接。</li><li>目前上限支持10个 URL。</li><li>支持拉流文件格式：FLV，RTMP，HLS，MP4。</li><li>使用标准三层样式，如：http://test.com/live/stream.flv。</li></ol>
   */
  FromUrl?: string
  /**
   * <p>目的 URL，用于推流的地址，目前限制该目标地址为腾讯域名。</p><ol><li>仅支持 RTMP 协议。</li><li>使用标准三层样式，如：http://test.com/live/stream.flv。</li></ol>
   */
  ToUrl?: string
  /**
   * <p>区域 ID：<br>1-深圳。<br>2-上海。<br>3-天津。<br>4-中国香港。<br>如有改动，需同时传入IspId。</p>
   */
  AreaId?: number
  /**
   * <p>运营商 ID，<br>1：电信。<br>2：移动。<br>3：联通。<br>4：其他。<br>AreaId为4的时候，IspId只能为其他。如有改动，需同时传入AreaId。</p>
   */
  IspId?: number
  /**
   * <p>开始时间。<br>使用UTC格式时间，<br>例如：2019-01-08T10:00:00Z。<br>注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  StartTime?: string
  /**
   * <p>结束时间，注意：</p><ol><li>结束时间必须大于开始时间；</li><li>结束时间和开始时间必须大于当前时间；</li><li>结束时间 和 开始时间 间隔必须小于七天。</li></ol><p>使用UTC格式时间，<br>例如：2019-01-08T10:00:00Z。<br>注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 <a href="https://cloud.tencent.com/document/product/266/11732#I">ISO 日期格式说明</a>。</p>
   */
  EndTime?: string
}

/**
 * DescribeAuditGroupTag返回参数结构体
 */
export interface DescribeAuditGroupTagResponse {
  /**
   * <p>标签组分类数据按类型返回。</p>
   */
  GroupTypeList?: Array<AuditGroupInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 字幕模板。
 */
export interface SubtitleTemplate {
  /**
   * <p>模板 ID 。 CreateSubtitleTemplate 时，此参数不传。<br>ModifySubtitleTemplate 时，此参数必传。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。 CreateSubtitleTemplate 必填。前缀必须为subtitle ，名称总长度为9-38字节。</p>
   */
  TemplateName?: string
  /**
   * <p>字幕描述信息。</p>
   */
  Description?: string
  /**
   * <p>字体。</p>
   */
  Font?: string
  /**
   * <p>字体颜色。</p>
   */
  FontColor?: string
  /**
   * <p>是否展示背景框。0：不展示；3：展示。</p>
   */
  DisplayBackgroundBox?: number
  /**
   * <p>水平距离。</p>
   */
  XPositionPercent?: number
  /**
   * <p>垂直距离。</p>
   */
  YPositionPercent?: number
  /**
   * <p>最大显示行数。</p>
   */
  MaxLines?: number
  /**
   * <p>每行最大字数。</p>
   */
  MaxWordsPerLine?: number
  /**
   * <p>预览内容。</p>
   */
  PreviewContent?: string
  /**
   * <p>预览窗口宽。</p>
   */
  PreviewWindowWidth?: number
  /**
   * <p>预览窗口高。</p>
   */
  PreviewWindowHeight?: number
  /**
   * <p>背景框颜色。</p>
   */
  BackgroundBoxColor?: number
  /**
   * <p>背景框不透明度：0表示完全透明，100表示完全不透明。</p>
   */
  BackgroundBoxAlpha?: number
  /**
   * <p>音视频源的语言类型。<br>zh（中文）、en（英语）、ja（日语）、ko（韩语）。</p>
   */
  SourceLanguage?: string
  /**
   * <p>目标语言。</p>
   */
  TargetLanguage?: Array<string>
  /**
   * <p>int</p><p>默认值：0</p><p>模式：0.字幕、1.字幕+同声传译。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: number
  /**
   * <p>翻译字幕字体。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TranslateSubtitleFont?: string
  /**
   * <p>翻译字体的颜色。</p>
   */
  TranslateSubtitleFontColor?: number
  /**
   * <p>字幕展示效果。1:延时稳态展示; 2.实时动态展示。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DisplayMode?: number
  /**
   * <p>字幕延迟展示时间,单位毫秒,只当display_mode为1时生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DelayTimeMS?: number
  /**
   * <p>热词 ID 。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HotWordsConfID?: number
  /**
   * <p>术语库id。</p>
   */
  TermBaseConfID?: number
  /**
   * <p>字幕背景类型, 1:预置样式, 2:自定义上传。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundType?: number
  /**
   * <p>文本框的宽度占视频总宽度的百分比，范围是0-100。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TextBoxWidthPercent?: number
  /**
   * <p>背景图片的url，图片上传到cos后的地址。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroudPicURL?: string
  /**
   * <p>背景图片距 字幕内容最左侧的距离 占视频总宽度的百分比 范围是-10000-10000。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundPicXPositionPercent?: number
  /**
   * <p>背景图片距 字幕内容最左上角的距离 占视频总高度的百分比 范围是-10000-10000。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundPicYPositionPercent?: number
  /**
   * <p>背景图片的宽度占字幕总宽度的百分比，范围是0-10000。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundPicWidthPercent?: number
  /**
   * <p>背景图片的高度占字幕总高度的百分比，范围是0-10000。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BackgroundPicHeightPercent?: number
  /**
   * <p>文本框与左侧的距离占视频总宽度的百分比，范围是0-10000</p>
   */
  TextBoxXPositionPercent?: number
  /**
   * <p>文本框与底部的距离占视频总高度的百分比，范围是0-10000</p>
   */
  TextBoxYPositionPercent?: number
  /**
   * <p>实时声译音色id,具体值需要参考腾讯云语音合成(TTS)服务支持的音色id列表。1代表同声的音色。</p>
   */
  AudioTranslationVoiceType?: number
  /**
   * <p>绑定的审核模板id</p><p>默认值：0</p><p>默认为0，代表没有绑定审核模板</p>
   */
  AuditConfId?: number
  /**
   * <p>绑定的审核模板的biztype</p>
   */
  AudioTextBizType?: string
  /**
   * <p>字幕模式</p><p>枚举值：</p><ul><li>hardsub： 压制字幕（硬字幕，默认）</li><li>softsub： 外挂字幕（HLS + WebVTT)</li></ul><p>默认值：hardsub</p>
   */
  Mode?: string
  /**
   * <p>单语或双语选项</p><p>枚举值：</p><ul><li>mono： 单语字幕</li><li>dual： 双语字幕</li></ul><p>默认值：mono</p>
   */
  SubtitleLangType?: string
}

/**
 * DescribeProvinceIspPlayInfoList返回参数结构体
 */
export interface DescribeProvinceIspPlayInfoListResponse {
  /**
   * 播放信息列表。
   */
  DataInfoList?: Array<PlayStatInfo>
  /**
   * 统计的类型，和输入参数保持一致。
   */
  StatType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLivePackageInfo返回参数结构体
 */
export interface DescribeLivePackageInfoResponse {
  /**
   * <p>套餐包信息。</p>
   */
  LivePackageInfoList?: Array<LivePackageInfo>
  /**
   * <p>套餐包当前计费方式:<br>-1: 无计费方式或获取失败<br>0: 无计费方式<br>201: 月结带宽<br>202: 月结流量<br>203: 日结带宽<br>204: 日结流量<br>205: 日结时长<br>206: 月结时长<br>304: 日结流量。</p>
   */
  PackageBillMode?: number
  /**
   * <p>总页数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalPage?: number
  /**
   * <p>数据总条数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalNum?: number
  /**
   * <p>当前页数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageNum?: number
  /**
   * <p>当前每页数量。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PageSize?: number
  /**
   * <p>当请求参数 PackageType = 0 时生效，逗号分隔，从第一个到最后一个分别表示：<br>标准直播，中国大陆（境内全地区）计费方式。<br>标准直播，国际/港澳台（境外多地区）计费方式。<br>快直播，中国大陆（境内全地区）计费方式。<br>快直播，国际/港澳台（境外多地区）计费方式。</p>
   */
  FluxPackageBillMode?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数字人直播间话术信息。
 */
export interface AvatarScriptInfo {
  /**
   * <p>数字人直播间话术 ID。</p>
   */
  ScriptId?: string
  /**
   * <p>数字人直播间产品 ID。</p>
   */
  ProductId?: string
  /**
   * <p>话术标题。</p>
   */
  Title?: string
  /**
   * <p>话术内容。</p>
   */
  Content?: string
  /**
   * <p>话术状态。PENDING --未生成。PROCESSING --生成中。READY --已生成。FAILED-失败</p><p>枚举值：</p><ul><li>FAILED： 失败</li></ul>
   */
  Status?: string
  /**
   * <p>时长。单位：毫秒。</p>
   */
  Duration?: number
  /**
   * <p>话术位置。</p>
   */
  Position?: number
  /**
   * <p>话术创建时间，UTC时间。<br>注意：UTC时间和北京时间相差八小时。</p>
   */
  CreateTime?: string
  /**
   * <p>话术最后更新时间，UTC时间。<br>注意：UTC时间和北京时间相差八小时。</p>
   */
  UpdateTime?: string
  /**
   * <p>已完成状态的视频URL</p>
   */
  MediaUrl?: string
}

/**
 * 获取省份/运营商的播放信息。
 */
export interface ProIspPlaySumInfo {
  /**
   * 省份/运营商/国家或地区。
   */
  Name?: string
  /**
   * 总流量，单位: MB。
   */
  TotalFlux?: number
  /**
   * 总请求数。
   */
  TotalRequest?: number
  /**
   * 平均下载流量，单位: MB/s。
   */
  AvgFluxPerSecond?: number
}

/**
 * CreateLiveCallbackRule请求参数结构体
 */
export interface CreateLiveCallbackRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为live。
   */
  AppName: string
  /**
   * 模板ID。
   */
  TemplateId: number
}

/**
 * 时移录制段。
 */
export interface TimeShiftRecord {
  /**
   * 时移录制会话标识。
   */
  Sid?: string
  /**
   * 录制会话开始时间，Unix 时间戳。
   */
  StartTime?: number
  /**
   * 录制会话结束时间，Unix 时间戳。
   */
  EndTime?: number
}

/**
 * DescribeAuditGroupTag请求参数结构体
 */
export interface DescribeAuditGroupTagRequest {
  /**
   * <p>标签类别。<br>Other：全量，TagText：文字，TagImage：图片，TagAudio：音频。</p>
   */
  TagType: string
}

/**
 * 数字人直播间信息。
 */
export interface AvatarRoomInfo {
  /**
   * <p>数字人直播间 ID。</p>
   */
  RoomId?: string
  /**
   * <p>数字人直播间名称。</p>
   */
  Name?: string
  /**
   * <p>数字人直播间状态，<br>CLOSE - 未开播。<br>OPEN - 直播中。</p><p>枚举值：</p><ul><li>CLOSE： 未开播</li><li>OPEN： 直播中</li></ul>
   */
  Status?: string
  /**
   * <p>数字人形象 KEY。</p>
   */
  AvatarKey?: string
  /**
   * <p>音色 KEY。</p>
   */
  TimbreKey?: string
  /**
   * <p>数字人形象图片 URL。</p>
   */
  AvatarImageUrl?: string
  /**
   * <p>背景图片 URL。</p>
   */
  BackgroundUrl?: string
  /**
   * <p>推流目标描述。</p>
   */
  Comment?: string
  /**
   * <p>目标推流地址。</p>
   */
  ToUrl?: string
  /**
   * <p>主播大小，默认1.00。 取值范围(0, 15.00]。</p>
   */
  AnchorScale?: number
  /**
   * <p>主播纵向位置。默认-1贴底部。</p>
   */
  AnchorVerticalPos?: number
  /**
   * <p>主播横向位置。默认-1居中。</p>
   */
  AnchorHorizontalPos?: number
  /**
   * <p>语速（1.0为正常语速，范围[0.5-1.5]，值为0.5时播报语速最慢，值为1.5时播报语速最快。</p>
   */
  SpeechSpeed?: number
  /**
   * <p>音量大小，范围[0，10]，对应音量大小。默认为0，代表正常音量，值越大音量越高。</p>
   */
  SpeechVolume?: number
  /**
   * <p>直播间创建时间，UTC时间。<br>注意：UTC时间和北京时间相差八小时。</p>
   */
  CreateTime?: string
  /**
   * <p>直播间最后更新时间，UTC时间。<br>注意：UTC时间和北京时间相差八小时。</p>
   */
  UpdateTime?: string
  /**
   * <p>直播间类型。</p><p>枚举值：</p><ul><li>AIGC： AIGC直播</li></ul>
   */
  RoomType?: string
  /**
   * <p>通过AIGC生成的数字人形象图片 URL。</p>
   */
  AvatarAigcImageUrl?: string
}

/**
 * 数字人背景信息。
 */
export interface AvatarBackgroundInfo {
  /**
   * 背景 ID。
   */
  BackgroundId?: string
  /**
   * 背景场景。如：带货，娱乐等。
   */
  Scene?: string
  /**
   * 竖屏背景图片 URL。
   */
  VerticalImageUrl?: string
  /**
   * 横屏背景图片 URL。
   */
  HorizontalImageUrl?: string
}

/**
 * DescribeLiveAvatarBackgroundList返回参数结构体
 */
export interface DescribeLiveAvatarBackgroundListResponse {
  /**
   * 数字人背景图片信息列表。
   */
  InfoList?: Array<AvatarBackgroundInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveDomains请求参数结构体
 */
export interface DescribeLiveDomainsRequest {
  /**
   * 域名状态过滤。0-停用，1-启用。
   */
  DomainStatus?: number
  /**
   * 域名类型过滤。0-推流，1-播放。
   */
  DomainType?: number
  /**
   * 分页大小，范围：10~100。默认10。
   */
  PageSize?: number
  /**
   * 取第几页，范围：1~100000。默认1。
   */
  PageNum?: number
  /**
   * 0 普通直播 1慢直播 默认0。
   */
  IsDelayLive?: number
  /**
   * 域名前缀。
   */
  DomainPrefix?: string
  /**
   * 播放区域，只在 DomainType=1 时该参数有意义。
1: 国内。
2: 全球。
3: 海外。
   */
  PlayType?: number
}

/**
 * StopAvatarRealtimeSession请求参数结构体
 */
export interface StopAvatarRealtimeSessionRequest {
  /**
   * <p>通道ID，通常是待发起实时会话流的源ID</p>
   */
  ChannelId: string
}

/**
 * 截图模板信息。
 */
export interface SnapshotTemplateInfo {
  /**
   * <p>模板 ID。</p>
   */
  TemplateId?: number
  /**
   * <p>模板名称。</p>
   */
  TemplateName?: string
  /**
   * <p>截图时间间隔，5-300秒。</p>
   */
  SnapshotInterval?: number
  /**
   * <p>截图宽度，范围：0-3000。<br>0：原始宽度并适配原始比例。</p>
   */
  Width?: number
  /**
   * <p>截图高度，范围：0-2000。<br>0：原始高度并适配原始比例。</p>
   */
  Height?: number
  /**
   * <p>是否开启鉴黄，0：不开启，1：开启。</p>
   */
  PornFlag?: number
  /**
   * <p>Cos 应用 ID。</p>
   */
  CosAppId?: number
  /**
   * <p>Cos Bucket名称。</p>
   */
  CosBucket?: string
  /**
   * <p>Cos 地域。</p>
   */
  CosRegion?: string
  /**
   * <p>模板描述。</p>
   */
  Description?: string
  /**
   * <p>Cos Bucket文件夹前缀。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosPrefix?: string
  /**
   * <p>Cos 文件名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosFileName?: string
  /**
   * <p>第三方存储时账号的SecretId</p>
   */
  CosSecretId?: string
  /**
   * <p>第三方存储时，账号的SecretKey</p><p>当查询时，该值返回为<code>******</code></p>
   */
  CosSecretKey?: string
}

/**
 * DescribeLiveTimeShiftBillInfoList返回参数结构体
 */
export interface DescribeLiveTimeShiftBillInfoListResponse {
  /**
   * 时移计费明细数据。
   */
  DataInfoList?: Array<TimeShiftBillData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAvatarEditingLive返回参数结构体
 */
export interface DescribeAvatarEditingLiveResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时编辑会话的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li><li>not_exist： 不存在</li></ul>
   */
  Status?: string
  /**
   * <p>内部模块会话状态</p>
   */
  Phase?: string
  /**
   * <p>输出Mode</p>
   */
  CallMode?: string
  /**
   * <p>创建时间</p>
   */
  CreatedAt?: string
  /**
   * <p>开播时刻</p>
   */
  StartTime?: string
  /**
   * <p>结束时间，如果还没结束则该值为0</p>
   */
  EndTime?: string
  /**
   * <p>跟踪ID，用于查日志</p>
   */
  TraceId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 证书信息。
 */
export interface CertInfo {
  /**
   * <p>证书 ID。</p>
   */
  CertId?: number
  /**
   * <p>证书名称。</p>
   */
  CertName?: string
  /**
   * <p>描述信息。</p>
   */
  Description?: string
  /**
   * <p>创建时间，UTC 格式。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  CreateTime?: string
  /**
   * <p>证书内容。</p>
   */
  HttpsCrt?: string
  /**
   * <p>证书类型。<br>0：用户添加证书，<br>1：腾讯云托管证书。</p>
   */
  CertType?: number
  /**
   * <p>证书过期时间，UTC 格式。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  CertExpireTime?: string
  /**
   * <p>使用此证书的域名列表。</p>
   */
  DomainList?: Array<string>
}

/**
 * DescribeLiveCallbackRules请求参数结构体
 */
export type DescribeLiveCallbackRulesRequest = null

/**
 * DescribeLiveSnapshotTemplate返回参数结构体
 */
export interface DescribeLiveSnapshotTemplateResponse {
  /**
   * 截图模板信息。
   */
  Template?: SnapshotTemplateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConcurrentRecordStreamNum请求参数结构体
 */
export interface DescribeConcurrentRecordStreamNumRequest {
  /**
   * 直播类型，SlowLive：慢直播。
NormalLive：普通直播。
   */
  LiveType: string
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
可以查询最近180天的数据。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
时间跨度最大支持31天。
   */
  EndTime: string
  /**
   * 如果为空，查询所有地区数据；如果为“Mainland”，查询国内数据；如果为“Oversea”，则查询国外数据。
   */
  MainlandOrOversea?: string
  /**
   * 推流域名列表，不填表示总体数据。
   */
  PushDomains?: Array<string>
}

/**
 * DeleteCasterInputInfo请求参数结构体
 */
export interface DeleteCasterInputInfoRequest {
  /**
   * 导播台ID
   */
  CasterId: number
  /**
   * 导播台输入Index。
范围[0,20]
注：该Index对应的输入源需存在。
   */
  InputIndex: number
}

/**
 * DeleteScreenshotTask返回参数结构体
 */
export interface DeleteScreenshotTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数字人音色信息列表。
 */
export interface AvatarTimbreList {
  /**
   * 音色 类型。
   */
  TimbreType?: string
  /**
   * 音色信息列表。
   */
  TimbreInfoList?: Array<AvatarTimbreInfo>
}

/**
 * CreateAvatarRealtimeSession请求参数结构体
 */
export interface CreateAvatarRealtimeSessionRequest {
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>各种编辑场景的参考图</p>
   */
  ImageUrl: string
  /**
   * <p>实时会话模型</p><p>枚举值：</p><ul><li>V-avatar-s2： avatar-s2</li><li>V-avatar-s3： avatar-s3</li></ul><p>默认值：V-avatar-s2</p>
   */
  Model?: string
  /**
   * <p>创建的实时会话，是否支持动作设置</p><p>枚举值：</p><ul><li>true： 支持</li><li>false： 不支持</li></ul><p>默认值：true</p><p>只V-avatar-s2支持</p>
   */
  ActionEnabled?: boolean
  /**
   * <p>动作库ID，其中0个系统自带动作库</p><p>默认值：0</p><p>只V-avatar-s2模型支持</p>
   */
  ActionLibraryId?: string
  /**
   * <p>内容安全审核</p><p>枚举值：</p><ul><li>disabled： 不审核</li><li>strict： 开启审核</li></ul><p>默认值：disabled</p><p>只V-avatar-s2模型支持</p>
   */
  Moderation?: string
  /**
   * <p>待机动作</p><p>枚举值：</p><ul><li>true： 开启</li><li>false： 关闭</li></ul>
   */
  IdleMotionEnabled?: string
  /**
   * <p>转推目标地址：把数字人画面推到客户自己直播账号的推流地址，只支持 rtmp</p>
   */
  PublishCdnUrl?: string
  /**
   * <p>实时会话数字人人设</p><p>只有V-avatar-s3模型支持</p>
   */
  Persona?: string
}

/**
 * DescribePullTransformPushInfo返回参数结构体
 */
export interface DescribePullTransformPushInfoResponse {
  /**
   * 时长统计数据列表
   */
  DataInfoList?: Array<TaskDurationInfo>
  /**
   * 拉流转推得总时长
   */
  TotalDuration?: number
  /**
   * 拉流转推得总时长（秒）
   */
  TotalDurationSecond?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveCloudEffectList请求参数结构体
 */
export interface DescribeLiveCloudEffectListRequest {
  /**
   * 云端特效ID。
   */
  Id?: string
  /**
   * 云端特效描述词。由用户原始输入的描述词。
   */
  Prompt?: string
  /**
   * 云端特效标签。对云端特效进行分类标签，可用于分类搜索。
   */
  Flag?: string
  /**
   * 云端特效类型, 默认不填，返回全部。PGC: 特效库中的特效；AICG : AI生成的特效；UGC：用户自定义上传的特效；
   */
  Type?: string
}

/**
 * StartLiveSubtitle返回参数结构体
 */
export interface StartLiveSubtitleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveStreamState请求参数结构体
 */
export interface DescribeLiveStreamStateRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  DomainName: string
  /**
   * 流名称。
   */
  StreamName: string
}

/**
 * CreateLiveTimeShiftTemplate请求参数结构体
 */
export interface CreateLiveTimeShiftTemplateRequest {
  /**
   * <p>模板名称。<br>长度上限：255字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  TemplateName: string
  /**
   * <p>时移时长。单位：s。取值范围：86400 259200 604800 1296000 2592000。</p>
   */
  Duration: number
  /**
   * <p>描述信息。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>地域。<br>Mainland：中国大陆。<br>Overseas：海外及港澳台地区。<br>EuropeFrankfurt：欧洲-法兰克福。<br>NorthAmericaSiliconValley：北美-硅谷。<br>MiddleEastRiyadh：中东-利雅得。<br>AsiaTokyo：亚太-东京。<br>AsiaSeoul：亚太-首尔。<br>默认值：Mainland。</p>
   */
  Area?: string
  /**
   * <p>分片时长。<br>可取3-10。<br>单位：s。<br>默认值：5。</p>
   */
  ItemDuration?: number
  /**
   * <p>是否去除水印。<br>传true则将录制原始流。<br>默认值：false。</p>
   */
  RemoveWatermark?: boolean
  /**
   * <p>转码流id列表。<br>此参数仅在 RemoveWatermark为false时生效。</p>
   */
  TranscodeTemplateIds?: Array<number | bigint>
}

/**
 * CreateLiveRecordTemplate返回参数结构体
 */
export interface CreateLiveRecordTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Aigc 转绘、替换等任务参数
 */
export interface VideoRedrawTaskInfo {
  /**
   * <p>转绘视频风格，如动漫、赛博朋克、水墨等</p>
   */
  Style?: string
}

/**
 * CreateAuditImages请求参数结构体
 */
export interface CreateAuditImagesRequest {
  /**
   * <p>样本图片列表。</p>
   */
  Images: Array<AuditImage>
}

/**
 * AddCasterMarkWordInfo请求参数结构体
 */
export interface AddCasterMarkWordInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 文本的详细配置。
   */
  MarkWordInfo: CasterMarkWordInfo
}

/**
 * DescribeAuditRules返回参数结构体
 */
export interface DescribeAuditRulesResponse {
  /**
   * <p>规则信息列表。</p>
   */
  Rules?: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveAvatarTimbreList请求参数结构体
 */
export interface DescribeLiveAvatarTimbreListRequest {
  /**
   * 过滤音色性别。默认不过滤。
male - 男性，
female -女性。
   */
  TimbreGender?: string
}

/**
 * ModifyLivePlayAuthKey返回参数结构体
 */
export interface ModifyLivePlayAuthKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTimeShiftRules返回参数结构体
 */
export interface DescribeLiveTimeShiftRulesResponse {
  /**
   * 规则信息列表。
   */
  Rules?: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveAvatarRoom请求参数结构体
 */
export interface CreateLiveAvatarRoomRequest {
  /**
   * <p>直播间名称。</p>
   */
  Name: string
  /**
   * <p>操作者。</p>
   */
  Operator?: string
  /**
   * <p>形象ID</p>
   */
  AvatarKey?: string
  /**
   * <p>音色ID</p>
   */
  TimbreKey?: string
  /**
   * <p>房间模式</p><p>枚举值：</p><ul><li>INTERACT： 交互模式</li><li>FREE： 自由模式</li><li>NORMAL： 普通模式</li></ul>
   */
  LiveMode?: string
}

/**
 * SwitchAvatarRealtimePrompt请求参数结构体
 */
export interface SwitchAvatarRealtimePromptRequest {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>动作类型</p><p>枚举值：</p><ul><li>switch： 切换</li><li>remove： 删除</li></ul>
   */
  OpType?: string
  /**
   * <p>切换动作的具体参数</p>
   */
  Images?: Array<LiveAvatarMaterials>
}

/**
 * DeleteLiveCallbackRule请求参数结构体
 */
export interface DeleteLiveCallbackRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。
   */
  AppName: string
}

/**
 * DescribeCasterMarkPicInfos请求参数结构体
 */
export interface DescribeCasterMarkPicInfosRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * DescribeAllStreamPlayInfoList返回参数结构体
 */
export interface DescribeAllStreamPlayInfoListResponse {
  /**
   * 查询时间点，回传的输入参数中的查询时间。
   */
  QueryTime?: string
  /**
   * 数据信息列表。
   */
  DataInfoList?: Array<MonitorStreamPlayInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播拉流任务状态信息。
 */
export interface TaskStatusInfo {
  /**
   * 当前使用的源 URL。
   */
  FileUrl: string
  /**
   * 点播源任务的轮播次数。
   */
  LoopedTimes: number
  /**
   * 点播源的播放偏移，单位：秒。
   */
  OffsetTime: number
  /**
   * 最新心跳上报时间。UTC时间，例如：
2022-02-11T10:00:00Z。
注意：UTC时间与北京时间相差八小时。
   */
  ReportTime: string
  /**
   * 实际运行状态：
active - 活跃，
inactive - 不活跃。
   */
  RunStatus: string
  /**
   * 点播源的文件时长，单位：秒。
   */
  FileDuration: number
  /**
   * 下一进度点播文件 URL。
   */
  NextFileUrl: string
}

/**
 * DescribeCasterInputInfos请求参数结构体
 */
export interface DescribeCasterInputInfosRequest {
  /**
   * 导播台ID
   */
  CasterId: number
}

/**
 * DescribeLivePadTemplates返回参数结构体
 */
export interface DescribeLivePadTemplatesResponse {
  /**
   * 直播垫片模板信息。
   */
  Templates?: Array<PadTemplate>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 监控播放数据
 */
export interface MonitorStreamPlayInfo {
  /**
   * 播放域名。
   */
  PlayDomain?: string
  /**
   * 流id。
   */
  StreamName?: string
  /**
   * 播放码率，0表示原始码率。
   */
  Rate?: number
  /**
   * 播放协议，可选值包括 Unknown，Flv，Hls，Rtmp，Huyap2p。
   */
  Protocol?: string
  /**
   * 带宽，单位是Mbps。
   */
  Bandwidth?: number
  /**
   * 在线人数，1分钟采样一个点，统计采样点的tcp链接数目。
   */
  Online?: number
  /**
   * 请求数。
   */
  Request?: number
}

/**
 * DescribeVisitTopSumInfoList返回参数结构体
 */
export interface DescribeVisitTopSumInfoListResponse {
  /**
   * 页号，
范围是[1,1000]，
默认值是1。
   */
  PageNum: number
  /**
   * 每页个数，范围是[1,1000]，
默认值是20。
   */
  PageSize: number
  /**
   * 峰值指标，可选值包括”Domain”，”StreamId”。
   */
  TopIndex: string
  /**
   * 排序指标，可选值包括” AvgFluxPerSecond”(按每秒平均流量排序)，”TotalRequest”（默认，按总请求数排序）,“TotalFlux”（按总流量排序）。
   */
  OrderParam: string
  /**
   * 记录总数。
   */
  TotalNum: number
  /**
   * 记录总页数。
   */
  TotalPage: number
  /**
   * 数据内容。
   */
  DataInfoList: Array<PlaySumStatInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 时移计费明细数据。
 */
export interface TimeShiftBillData {
  /**
   * 推流域名。
   */
  Domain: string
  /**
   * 时移文件时长，单位分钟。
   */
  Duration: number
  /**
   * 时移配置天数，单位天。
   */
  StoragePeriod: number
  /**
   * 时间点，格式: yyyy-mm-ddTHH:MM:SSZ。
   */
  Time: string
  /**
   * 时移总时长，单位分钟。
   */
  TotalDuration: number
}

/**
 * HLS专属录制参数
 */
export interface HlsSpecialParam {
  /**
   * HLS续流超时时间。
取值范围[0，1800]。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlowContinueDuration?: number
}

/**
 * DescribeLiveRecordRules返回参数结构体
 */
export interface DescribeLiveRecordRulesResponse {
  /**
   * 规则列表。
   */
  Rules: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopLiveStreamMonitor请求参数结构体
 */
export interface StopLiveStreamMonitorRequest {
  /**
   * 监播ID
   */
  MonitorId: string
}

/**
 * StopLiveAvatarRoom请求参数结构体
 */
export interface StopLiveAvatarRoomRequest {
  /**
   * 数字人直播间 ID。
   */
  RoomId: string
  /**
   * 操作者。
   */
  Operator?: string
}

/**
 * DeleteLiveSnapshotTemplate返回参数结构体
 */
export interface DeleteLiveSnapshotTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播审核关键词信息
 */
export interface AuditKeyword {
  /**
   * 关键词内容。
   */
  Content: string
  /**
   * 关键词标签。
可取值：Normal: 正常 ，Polity: 政治，Porn: 色情，Sexy：性感，Ad: 广告，Illegal: 违法，Abuse: 谩骂，Terror: 暴恐，Spam: 灌水，Moan:呻吟。
   */
  Label: string
}

/**
 * CreateCommonMixStream返回参数结构体
 */
export interface CreateCommonMixStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveDomainReferer请求参数结构体
 */
export interface ModifyLiveDomainRefererRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 是否开启当前域名的 Referer 黑白名单鉴权。
   */
  Enable: number
  /**
   * 名单类型，0：黑名单，1：白名单。
   */
  Type: number
  /**
   * 是否允许空 Referer，0：不允许，1：允许。
   */
  AllowEmpty: number
  /**
   * Referer 名单列表，以;分隔。
   */
  Rules: string
}

/**
 * 直播域名信息
 */
export interface DomainInfo {
  /**
   * <p>直播域名。</p>
   */
  Name?: string
  /**
   * <p>域名类型:<br>0: 推流。<br>1: 播放。</p>
   */
  Type?: number
  /**
   * <p>域名状态:<br>0: 停用。<br>1: 启用。</p>
   */
  Status?: number
  /**
   * <p>添加时间。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  CreateTime?: string
  /**
   * <p>是否有 CName 到固定规则域名:<br>0: 否。<br>1: 是。</p>
   */
  BCName?: number
  /**
   * <p>cname 对应的域名。</p>
   */
  TargetDomain?: string
  /**
   * <p>播放区域，只在 Type=1 时该参数有意义。<br>1: 国内。<br>2: 全球。<br>3: 海外。</p>
   */
  PlayType?: number
  /**
   * <p>是否慢直播:<br>0: 普通直播。<br>1: 慢直播。</p>
   */
  IsDelayLive?: number
  /**
   * <p>当前客户使用的 cname 信息。</p>
   */
  CurrentCName?: string
  /**
   * <p>失效参数，可忽略。</p>
   */
  RentTag?: number
  /**
   * <p>失效参数，可忽略。<br>注：此字段为北京时间（UTC+8时区）。</p>
   */
  RentExpireTime?: string
  /**
   * <p>0: 标准直播。<br>1: 小程序直播。</p>
   */
  IsMiniProgramLive?: number
}

/**
 * DescribeLiveTimeShiftWriteSizeInfoList请求参数结构体
 */
export interface DescribeLiveTimeShiftWriteSizeInfoListRequest {
  /**
   * 起始时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
支持最近六个月的查询，查询开始和结束时间跨度不支持超过31天。
   */
  StartTime: string
  /**
   * 结束时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
支持最近六个月的查询，查询开始和结束时间跨度不支持超过31天。
   */
  EndTime: string
  /**
   * 域名。
   */
  DomainNames?: Array<string>
  /**
   * 维度
Area地区、Domain 域名、StorageDays 时移天数
   */
  Dimensions?: Array<string>
  /**
   * 时移天数。
   */
  StorageDays?: Array<number | bigint>
  /**
   * 时间跨度（分钟）
默认5，可选 5、60或者1440。
   */
  Granularity?: number
  /**
   * 区域
可选Mainland、Oversea。
   */
  MainlandOrOversea?: string
}

/**
 * 按省份运营商查询的播放信息。
 */
export interface PlayStatInfo {
  /**
   * 数据时间点。
   */
  Time?: string
  /**
   * 带宽/流量/请求数/并发连接数/下载速度的值，若没数据返回时该值为0。
   */
  Value?: number
}

/**
 * DescribeCasterUserStatus返回参数结构体
 */
export interface DescribeCasterUserStatusResponse {
  /**
   * 0: 未开通导播台
1:开通了导播台，且处于正常状态
2:开通了导播台，但处于欠费状态
3:开通了导播台，但处于封禁状态
   */
  UserStatus: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePullStreamTask请求参数结构体
 */
export interface ModifyLivePullStreamTaskRequest {
  /**
   * 任务Id。
   */
  TaskId: string
  /**
   * 操作人姓名。
   */
  Operator: string
  /**
   * 拉流源url列表。
SourceType为直播（PullLivePushLive）只可以填1个，
SourceType为点播（PullVodPushLive）可以填多个，上限30个。
   */
  SourceUrls?: Array<string>
  /**
   * 开始时间。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#I)。
   */
  StartTime?: string
  /**
   * 结束时间，注意：
1. 结束时间必须大于开始时间；
2. 结束时间和开始时间必须大于当前时间；
3. 结束时间 和 开始时间 间隔必须小于30天。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#I)。
4. 只修改EndTime进行续期， 不会影响正在进行中的任务。
   */
  EndTime?: string
  /**
   * 点播拉流转推循环次数。
-1：无限循环，直到任务结束。
0：不循环。
>0：具体循环次数。次数和时间以先结束的为准。
注意：拉流源为点播，该配置生效。
   */
  VodLoopTimes?: number
  /**
   * 点播更新SourceUrls后的播放方式：
ImmediateNewSource：立即从更新的拉流源开始播放；
ContinueBreakPoint：从上次断流url源的断点处继续，结束后再使用新的拉流源。
注意：拉流源为点播，该配置生效。
   */
  VodRefreshType?: string
  /**
   * 任务状态：
enable - 启用，
pause - 暂停。
   */
  Status?: string
  /**
   * 选择需要回调的事件（不填则回调全部）：
TaskStart：任务启动回调，
TaskExit：任务停止回调，
VodSourceFileStart：从点播源文件开始拉流回调，
VodSourceFileFinish：从点播源文件拉流结束回调，
ResetTaskConfig：任务更新回调。
   */
  CallbackEvents?: Array<string>
  /**
   * 自定义回调地址。
相关事件会回调到该地址。
   */
  CallbackUrl?: string
  /**
   * 指定播放文件索引。
注意： 从1开始，不大于SourceUrls中文件个数。
   */
  FileIndex?: number
  /**
   * 指定播放文件偏移。
注意：
1. 单位：秒，配合FileIndex使用。
   */
  OffsetTime?: number
  /**
   * 指定任务 ID 修改任务。

注意：该自定义任务 ID 只有在创建任务时指定了，才可在此处修改时使用。否则请使用系统返回的任务 ID。
   */
  SpecifyTaskId?: string
  /**
   * 目标 Url。
换目标地址，会断流重推到新地址。
   */
  ToUrl?: string
  /**
   * 任务备注。
   */
  Comment?: string
  /**
   * 备源的类型：
PullLivePushLive -直播，
PullVodPushLive -点播。
注意：
1. 仅当主源类型为直播源时，备源才会生效。
2. 将该参数置为空，则可将任务去除备源信息。
3. 主直播源拉流中断时，自动使用备源进行拉流。
4. 如果备源为点播文件时，则每次轮播完点播文件就检查主源是否恢复，如果主源恢复则自动切回到主源，否则继续拉备源。
   */
  BackupSourceType?: string
  /**
   * 备源 URL。
只允许填一个备源 URL
   */
  BackupSourceUrl?: string
  /**
   * 水印信息列表。
注意：
1. 最多支持4个不同位置的水印。
2. 水印图片 URL 请使用合法外网可访问地址。
3. 支持的水印图片格式：png，jpg等。
4. 轮播任务修改水印后，轮播到下一个文件时新水印生效。
5. 直播源任务修改水印后，水印立即生效。
6. 清除水印时，需携带该水印列表参数，内容为空数组。
7. 暂不支持动图水印。
   */
  WatermarkList?: Array<PullPushWatermarkInfo>
  /**
   * 点播源是否启用本地推流模式，默认0，不启用。
0 - 不启用。
1 - 启用。
注意：启用本地模式后，会将源列表中的 MP4 文件进行本地下载，优先使用本地已下载文件进行推流，提高点播源推流稳定性。使用本地下载文件推流时，会产生增值费用。
   */
  VodLocalMode?: number
  /**
   * 新的目标地址。传空值，则取消该地址的推流。
传入新值，则替换原有地址。
   */
  BackupToUrl?: string
  /**
   * 点播垫片文件地址。注意：用于在主源拉不到时自动兜底到垫片文件，切到垫片文件后，每次播完垫片会尝试拉主源，如果主源恢复则自动切回主源。可根据需要的轮询检查时长来传入对应时长的垫片文件。
   */
  BackupVodUrl?: string
}

/**
 * 数字人直播间克隆形象信息
 */
export interface LiveAvatarCloneFigureInfo {
  /**
   * <p>克隆形象任务ID</p>
   */
  TaskId?: string
  /**
   * <p>场景模式</p><p>枚举值：</p><ul><li>PHOTO： 图生形象</li><li>GREEN_SCREEN： 绿幕形象</li><li>REAL_SHOT： 实景形象</li></ul>
   */
  SceneType?: string
  /**
   * <p>形象名称</p>
   */
  FigureName?: string
  /**
   * <p>性别：男或者女或者UNKNOWN</p>
   */
  Gender?: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>SUCCESS： 成功</li><li>FAILED： 失败</li><li>PROCESSING： 生成中</li></ul>
   */
  Status?: string
  /**
   * <p>进度条</p>
   */
  Progress?: number
  /**
   * <p>克隆好的形象在系统的key</p>
   */
  AvatarKey?: string
  /**
   * <p>形象的图像</p>
   */
  FigureImg?: string
  /**
   * <p>失败原因，成功时，该字段没值</p>
   */
  FailReason?: string
  /**
   * <p>训练视频</p>
   */
  MaterialUrl?: string
  /**
   * <p>该克隆音色创建的时间</p><p>参数格式：YYYY-MM-DD</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p><p>参数格式：YYYY-MM</p>
   */
  UpdateTime?: string
  /**
   * <p>是否有续期</p>
   */
  RenewStatus?: string
  /**
   * <p>是否过期</p>
   */
  IsExpired?: boolean
  /**
   * <p>有效期时间</p><p>参数格式：YYYY-MM</p>
   */
  ExpireTime?: string
  /**
   * <p>是否循环播放(实景克隆形象能使用)</p>
   */
  NeedPlayback?: number
  /**
   * <p>训练幅度，0：表示只有有头部动；1表示头部和手势都有训练</p><p>单位：1</p>
   */
  PhotoVersion?: number
  /**
   * <p>待确认视频</p>
   */
  ConfirmDemoUrls?: string
  /**
   * <p>形象克隆完成时间</p><p>参数格式：YYYY-MM</p>
   */
  EstimatedCompleteTime?: string
}

/**
 * DescribeLogDownloadList请求参数结构体
 */
export interface DescribeLogDownloadListRequest {
  /**
   * 开始时间，北京时间。
格式：yyyy-mm-dd HH:MM:SS。
注：此字段为北京时间（UTC+8时区）。
   */
  StartTime: string
  /**
   * 结束时间，北京时间。
格式：yyyy-mm-dd HH:MM:SS。
注意：结束时间 - 开始时间 <=7天。
注：此字段为北京时间（UTC+8时区）。
   */
  EndTime: string
  /**
   * 域名列表。
   */
  PlayDomains: Array<string>
  /**
   * 快直播还是标准直播，0：标准直播，1：快直播。默认为0。
   */
  IsFastLive?: number
}

/**
 * DeleteLiveWatermark返回参数结构体
 */
export interface DeleteLiveWatermarkResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DropLiveStream返回参数结构体
 */
export interface DropLiveStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditKeywords请求参数结构体
 */
export interface DescribeAuditKeywordsRequest {
  /**
   * 获取偏移量。
   */
  Offset: number
  /**
   * 单页条数，最大为100条，超过则按100条返回。
   */
  Limit: number
  /**
   * 关键词库 Id。
   */
  LibId: string
  /**
   * 关键词搜索字段。
为空字符串时忽略。
   */
  Content: string
  /**
   * 标签类别搜索。
   */
  Labels?: Array<number | bigint>
}

/**
 * DescribeLiveRecordTemplates请求参数结构体
 */
export interface DescribeLiveRecordTemplatesRequest {
  /**
   * 是否属于慢直播模板，默认：0。
0： 标准直播。
1：慢直播。
   */
  IsDelayLive?: number
}

/**
 * CreateLiveCallbackRule返回参数结构体
 */
export interface CreateLiveCallbackRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTimeShiftRecordDetail请求参数结构体
 */
export interface DescribeTimeShiftRecordDetailRequest {
  /**
   * 推流域名。
   */
  Domain: string
  /**
   * 推流路径。
   */
  AppName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 查询范围起始时间，Unix 时间戳。
   */
  StartTime: number
  /**
   * 查询范围终止时间，Unix 时间戳。
   */
  EndTime: number
  /**
   * 推流域名所属组，没有域名组或者域名组为空字符串可不填。
   */
  DomainGroup?: string
  /**
   * 转码模板ID，转码模板ID为0可不填。
   */
  TransCodeId?: number
}

/**
 * 直播拉流任务信息。
 */
export interface PullStreamTaskInfo {
  /**
   * 拉流任务Id。
   */
  TaskId?: string
  /**
   * 拉流源的类型：
PullLivePushLive -直播，
PullVodPushLive -点播，
PullPicPushLive -图片。
   */
  SourceType?: string
  /**
   * 拉流源url列表。
SourceType为直播（PullLiveToLive）只可以填1个，
SourceType为点播（PullVodToLive）可以填多个，上限10个。
   */
  SourceUrls?: Array<string>
  /**
   * 推流域名。
将拉到的源推到该域名。
   */
  DomainName?: string
  /**
   * 推流路径。
将拉到的源推到该路径。
   */
  AppName?: string
  /**
   * 流名称。
将拉到的源推到该流名称。
   */
  StreamName?: string
  /**
   * 推流参数。
推流携带的自定义参数。
   */
  PushArgs?: string
  /**
   * 开始时间。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  StartTime?: string
  /**
   * 结束时间，注意：
1. 结束时间必须大于开始时间；
2. 结束时间和开始时间必须大于当前时间；
3. 结束时间 和 开始时间 间隔必须小于七天。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  EndTime?: string
  /**
   * 任务创建所在地域：
ap-beijing - 华北地区(北京)，
ap-shanghai -华东地区(上海)，
ap-guangzhou -华南地区(广州)，
ap-mumbai - 印度，
ap-hongkong - 香港，
eu-frankfurt - 德国，
ap-seoul - 韩国，
ap-bangkok - 泰国，
ap-singapore - 新加坡，
na-siliconvalley - 美西，
na-ashburn - 美东，
ap-tokyo - 日本。
   */
  Region?: string
  /**
   * 点播拉流转推循环次数。
-1：无限循环，直到任务结束。
0：不循环。
>0：具体循环次数。次数和时间以先结束的为准。
注意：拉流源为点播，该配置生效。
   */
  VodLoopTimes?: number
  /**
   * 点播更新SourceUrls后的播放方式：
ImmediateNewSource：立即从更新的拉流源开始播放；
ContinueBreakPoint：从上次断流url源的断点处继续，结束后再使用新的拉流源。

注意：拉流源为点播，该配置生效。
   */
  VodRefreshType?: string
  /**
   * 任务创建时间。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  CreateTime?: string
  /**
   * 任务更新时间。
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  UpdateTime?: string
  /**
   * 创建任务的操作者。
   */
  CreateBy?: string
  /**
   * 最后更新任务的操作者。
   */
  UpdateBy?: string
  /**
   * 回调地址。
   */
  CallbackUrl?: string
  /**
   * 选择需要回调的事件：
TaskStart：任务启动回调，
TaskExit：任务停止回调，
VodSourceFileStart：从点播源文件开始拉流回调，
VodSourceFileFinish：从点播源文件拉流结束回调，
ResetTaskConfig：任务更新回调。
   */
  CallbackEvents?: Array<string>
  /**
   * 注意：该信息暂不返回。
最后一次回调信息。
   */
  CallbackInfo?: string
  /**
   * 注意：该信息暂不返回。
错误信息。
   */
  ErrorInfo?: string
  /**
   * 状态。
enable：生效中。
pause：暂停中。
   */
  Status?: string
  /**
   * 注意：该信息仅在查询单个任务时返回。
任务最新拉流信息。
包含：源 url，偏移时间，上报时间。
   */
  RecentPullInfo?: RecentPullInfo
  /**
   * 任务备注信息。
   */
  Comment?: string
  /**
   * 备源类型：
PullLivePushLive -直播，
PullVodPushLive -点播。
   */
  BackupSourceType?: string
  /**
   * 备源URL。
   */
  BackupSourceUrl?: string
  /**
   * 水印信息列表。
   */
  WatermarkList?: Array<PullPushWatermarkInfo>
  /**
   * 点播源是否启用本地推流模式，默认0，不启用。
0 - 不启用。
1 - 启用。
   */
  VodLocalMode?: number
  /**
   * 录制模板 ID。
   */
  RecordTemplateId?: string
  /**
   * 新增的推流地址。用于单任务推两路场景。
   */
  BackupToUrl?: string
  /**
   * 直播转码模板。
   */
  TranscodeTemplateName?: string
}

/**
 * CreateLiveTimeShiftTemplate返回参数结构体
 */
export interface CreateLiveTimeShiftTemplateResponse {
  /**
   * <p>模板Id。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCasterOutputInfo返回参数结构体
 */
export interface DeleteCasterOutputInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditImages请求参数结构体
 */
export interface DescribeAuditImagesRequest {
  /**
   * <p>违规类型。<br>可取值：Normal: 正常 ，Polity: 政治，Porn: 色情，Sexy：性感，Ad: 广告，Illegal: 违法，Abuse: 谩骂，Terror: 暴恐，Spam: 灌水，Moan:呻吟。</p>
   */
  Label: string
  /**
   * <p>查询页码。</p>
   */
  PageIndex: number
  /**
   * <p>查询条目数。</p>
   */
  PageSize: number
}

/**
 * 拉流转推任务流数据信息。
 */
export interface TurnPushInfo {
  /**
   * 视频帧率，单位fps。
   */
  VideoFps: number
  /**
   * 音频帧率，单位fps。
   */
  AudioFps: number
  /**
   * 视频码率，单位bps。
   */
  VideoRate: number
  /**
   * 音频码率，单位bps。
   */
  AudioRate: number
  /**
   * 流标识。
   */
  StreamFlag: string
  /**
   * 时间，utc格式：yyyy-mm-ddTHH:MM:SSZ，参考https://cloud.tencent.com/document/product/266/11732#I。
   */
  Time: string
}

/**
 * DescribeLivePadRules请求参数结构体
 */
export type DescribeLivePadRulesRequest = null

/**
 * CopyLiveAvatarRoom返回参数结构体
 */
export interface CopyLiveAvatarRoomResponse {
  /**
   * 数字人直播间 ID。
   */
  RoomId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePullStreamConfigs返回参数结构体
 */
export interface DescribePullStreamConfigsResponse {
  /**
   * 拉流配置。
   */
  PullStreamConfigs: Array<PullStreamConfig>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTranscodeTaskNum请求参数结构体
 */
export interface DescribeTranscodeTaskNumRequest {
  /**
   * 起始时间，格式：yyyy-mm-dd HH:MM:SS。
   */
  StartTime: string
  /**
   * 结束时间，格式：yyyy-mm-dd HH:MM:SS。
   */
  EndTime: string
  /**
   * 推流域名列表，不填表示总体数据。
   */
  PushDomains?: Array<string>
}

/**
 * DescribeLiveCallbackRules返回参数结构体
 */
export interface DescribeLiveCallbackRulesResponse {
  /**
   * 规则信息列表。
   */
  Rules?: Array<CallBackRuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRecordTask返回参数结构体
 */
export interface CreateRecordTaskResponse {
  /**
   * <p>任务ID，全局唯一标识录制任务。返回TaskId字段说明录制任务创建成功。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCustomDictTemplates请求参数结构体
 */
export interface DescribeCustomDictTemplatesRequest {
  /**
   * <p>页码。</p>
   */
  PageNum?: number
  /**
   * <p>某页大小。</p>
   */
  PageSize?: number
}

/**
 * DescribeLiveDomainCertBindings请求参数结构体
 */
export interface DescribeLiveDomainCertBindingsRequest {
  /**
   * 要搜索的域名字符串。
   */
  DomainSearch?: string
  /**
   * 记录行的位置，从0开始。默认0。
   */
  Offset?: number
  /**
   * 记录行的最大数目。默认50。
若不传，则最多返回50条数据。
   */
  Length?: number
  /**
   * 要查询的单个域名。
   */
  DomainName?: string
  /**
   * 可取值：
ExpireTimeAsc：证书过期时间升序。
ExpireTimeDesc：证书过期时间降序。
   */
  OrderBy?: string
}

/**
 * DescribeDomainBlackWhiteIpList返回参数结构体
 */
export interface DescribeDomainBlackWhiteIpListResponse {
  /**
   * 黑白名单标识。
1: 白名单。
2: 黑名单。
   */
  Type?: number
  /**
   * ip、ip段，逗号分隔。为空标识未配置。
   */
  Ips?: string
  /**
   * 调度状态：
open 表示打开。
stop 表示关闭。
   */
  Action?: string
  /**
   * 配置状态：
on 表示开启状态。
opening 表示正在开启。
stopping 表示正在关闭。
off 表示关闭状态。
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveRecordTemplate请求参数结构体
 */
export interface CreateLiveRecordTemplateRequest {
  /**
   * <p>模板名。仅支持中文、英文、数字、_、-。</p>
   */
  TemplateName: string
  /**
   * <p>描述信息。</p>
   */
  Description?: string
  /**
   * <p>Flv录制参数，开启Flv录制时设置。</p>
   */
  FlvParam?: RecordParam
  /**
   * <p>Hls录制参数，开启hls录制时设置。</p>
   */
  HlsParam?: RecordParam
  /**
   * <p>Mp4录制参数，开启Mp4录制时设置。</p>
   */
  Mp4Param?: RecordParam
  /**
   * <p>Aac录制参数，开启Aac录制时设置。</p>
   */
  AacParam?: RecordParam
  /**
   * <p>直播类型，默认 0。<br>0：普通直播，<br>1：慢直播。</p>
   */
  IsDelayLive?: number
  /**
   * <p>HLS专属录制参数。</p>
   */
  HlsSpecialParam?: HlsSpecialParam
  /**
   * <p>Mp3录制参数，开启Mp3录制时设置。</p>
   */
  Mp3Param?: RecordParam
  /**
   * <p>是否存储至 cos，值为 1 时表示存储至 cos。</p>
   */
  CosStore?: number
  /**
   * <p>是否去除水印，类型为慢直播时此参数无效。<br>如果为false，则录制水印流或转码流；如果为true，则录制原始流。</p>
   */
  RemoveWatermark?: boolean
  /**
   * <p>FLV 录制特殊参数。</p>
   */
  FlvSpecialParam?: FlvSpecialParam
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
 * AddCasterOutputInfo返回参数结构体
 */
export interface AddCasterOutputInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeHttpStatusInfoList返回参数结构体
 */
export interface DescribeHttpStatusInfoListResponse {
  /**
   * 播放状态码列表。
   */
  DataInfoList?: Array<HttpStatusData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUploadStreamNums请求参数结构体
 */
export interface DescribeUploadStreamNumsRequest {
  /**
   * 起始时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
   */
  StartTime: string
  /**
   * 结束时间点，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见IOS日期格式说明文档: https://cloud.tencent.com/document/product/266/11732#I
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
起始和结束时间跨度不支持超过31天。支持最近31天的数据查询
   */
  EndTime: string
  /**
   * 直播域名，若不填，表示总体数据。
   */
  Domains?: Array<string>
  /**
   * 数据粒度，支持如下粒度：
5：5分钟粒度，（跨度不支持超过1天），
1440：天粒度（跨度不支持超过一个月）。
默认值：5。
   */
  Granularity?: number
}

/**
 * CreateLiveSnapshotRule请求参数结构体
 */
export interface CreateLiveSnapshotRuleRequest {
  /**
   * 推流域名。
   */
  DomainName: string
  /**
   * 模板 ID。
   */
  TemplateId: number
  /**
   * 推流路径，与推流和播放地址中的 AppName 保持一致，默认为 live。
   */
  AppName?: string
  /**
   * 流名称。
注：如果本参数设置为非空字符串，规则将只对此推流起作用。
   */
  StreamName?: string
}

/**
 * 带宽和流量信息。
 */
export interface BillDataInfo {
  /**
   * 时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time: string
  /**
   * 带宽，单位是 Mbps。
   */
  Bandwidth: number
  /**
   * 流量，单位是 MB。
   */
  Flux: number
  /**
   * 峰值时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
原始数据为5分钟粒度，如果查询小时和天粒度数据，则返回对应粒度内的带宽峰值时间点。
   */
  PeakTime: string
}

/**
 * EnableLiveDomain返回参数结构体
 */
export interface EnableLiveDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCasterMarkPicInfo返回参数结构体
 */
export interface DeleteCasterMarkPicInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopCasterPgm请求参数结构体
 */
export interface StopCasterPgmRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * DeleteLiveAvatarRoom请求参数结构体
 */
export interface DeleteLiveAvatarRoomRequest {
  /**
   * 直播间ID。
   */
  RoomId: string
}

/**
 * CreateLiveStreamMonitor返回参数结构体
 */
export interface CreateLiveStreamMonitorResponse {
  /**
   * 监播任务ID。
   */
  MonitorId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterLayoutInfos请求参数结构体
 */
export interface DescribeCasterLayoutInfosRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * AuthenticateDomainOwner请求参数结构体
 */
export interface AuthenticateDomainOwnerRequest {
  /**
   * 要验证的域名。
   */
  DomainName: string
  /**
   * 验证类型。可取值：
dnsCheck ：立即验证配置 dns 的解析记录是否与待验证内容一致，成功则保存记录。
fileCheck ：立即验证 web 文件是否与待验证内容一致，成功则保存记录。
dbCheck :  检查是否已经验证成功过。
   */
  VerifyType: string
}

/**
 * 推流域名日志信息。
 */
export interface PushLogInfo {
  /**
   * 日志名称。
   */
  LogName: string
  /**
   * 日志下载地址。
   */
  LogUrl: string
  /**
   * 日志时间。UTC 格式，例如：2018-11-29T19:00:00Z。
注意：
1. 北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  LogTime: string
  /**
   * 文件大小，单位字节。
   */
  FileSize: number
}

/**
 * AddCasterMarkPicInfo返回参数结构体
 */
export interface AddCasterMarkPicInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CopyCaster返回参数结构体
 */
export interface CopyCasterResponse {
  /**
   * 复制生成的导播台ID
   */
  CasterId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCasterInputInfo请求参数结构体
 */
export interface AddCasterInputInfoRequest {
  /**
   * <p>导播台ID。</p>
   */
  CasterId: number
  /**
   * <p>导播台输入源详细信息。</p>
   */
  InputInfo: CasterInputInfo
}

/**
 * ModifyLivePlayAuthKey请求参数结构体
 */
export interface ModifyLivePlayAuthKeyRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 是否启用，0：关闭，1：启用。
不传表示不修改当前值。
   */
  Enable?: number
  /**
   * 鉴权key。
不传表示不修改当前值。
   */
  AuthKey?: string
  /**
   * 有效时间，单位：秒。
不传表示不修改当前值。
   */
  AuthDelta?: number
  /**
   * 鉴权备用key。
不传表示不修改当前值。
   */
  AuthBackKey?: string
}

/**
 * DescribeLiveDelayInfoList请求参数结构体
 */
export type DescribeLiveDelayInfoListRequest = null

/**
 * ModifySubtitleTemplate返回参数结构体
 */
export interface ModifySubtitleTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTranscodeTemplate返回参数结构体
 */
export interface DescribeLiveTranscodeTemplateResponse {
  /**
   * 模板信息。
   */
  Template?: TemplateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuditRule请求参数结构体
 */
export interface DeleteAuditRuleRequest {
  /**
   * <p>推流域名。</p>
   */
  DomainName: string
  /**
   * <p>推流路径，与推流和播放地址中的AppName保持一致。</p>
   */
  AppName: string
  /**
   * <p>流名称 。 不传默认为空。</p>
   */
  StreamName?: string
}

/**
 * DescribeScreenShotSheetNumList返回参数结构体
 */
export interface DescribeScreenShotSheetNumListResponse {
  /**
   * 数据信息列表。
   */
  DataInfoList?: Array<TimeValue>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveSmartEraseRules返回参数结构体
 */
export interface DescribeLiveSmartEraseRulesResponse {
  /**
   * <p>规则信息列表。</p>
   */
  Rules?: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLivePullStreamTask返回参数结构体
 */
export interface ModifyLivePullStreamTaskResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSubtitleTemplate请求参数结构体
 */
export interface CreateSubtitleTemplateRequest {
  /**
   * <p>字幕模板。</p>
   */
  SubtitleTemplate: SubtitleTemplate
}

/**
 * DescribeSubtitleTemplate请求参数结构体
 */
export interface DescribeSubtitleTemplateRequest {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId: number
}

/**
 * 导播台文字水印配置。
 */
export interface CasterMarkWordInfo {
  /**
   * 文字水印Index。
   */
  MarkWordIndex: number
  /**
   * 文字水印内容。
   */
  MarkWordText?: string
  /**
   * 文字水印的字号。
范围[16, 60]
   */
  MarkWordFontSize?: number
  /**
   * 文字水印的颜色，值为HEX颜色代码
   */
  MarkWordFontColor?: string
  /**
   * 文字水印的字体类型。
范围[1,2]。
1. 宋体
2. 黑体
   */
  MarkWordFontType?: number
  /**
   * 文字水印的x坐标位置，单位百分比。
范围[0.0, 1.0]

   */
  MarkWordLocationX?: number
  /**
   * 文字水印的Y坐标位置，单位百分比。
范围[0.0, 1.0]

   */
  MarkWordLocationY?: number
  /**
   * 是否开启文字跑马灯功能。
默认为false。
   */
  MarkWordRollEnable?: boolean
  /**
   * 跑马灯文字显示一遍的时间，单位为秒。
默认为5s。
范围[5, 600]。
   */
  MarkWordRollOnceTime?: number
  /**
   * 跑马灯文字的方向。
默认值为0。
范围[0,1]。
0 从左到右
1 从右到左
   */
  MarkWordRollDirection?: number
  /**
   * 跑马灯文字显示的起始x坐标，单位百分比。
范围[0.0, 1.0]
   */
  MarkWordRollStartLocationX?: number
  /**
   * 跑马灯文字显示的截止x坐标，单位百分比。
范围[0.0, 1.0]
   */
  MarkWordRollEndLocationX?: number
}

/**
 * DescribeLiveSnapshotRules返回参数结构体
 */
export interface DescribeLiveSnapshotRulesResponse {
  /**
   * 规则列表。
   */
  Rules: Array<RuleInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCaster请求参数结构体
 */
export interface DeleteCasterRequest {
  /**
   * 待删除的导播台ID
   */
  CasterId: number
}

/**
 * DescribeLiveDomainCert返回参数结构体
 */
export interface DescribeLiveDomainCertResponse {
  /**
   * 证书信息。
   */
  DomainCertInfo?: DomainCertInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AuthenticateDomainOwner返回参数结构体
 */
export interface AuthenticateDomainOwnerResponse {
  /**
   * 验证内容。
VerifyType 传 dnsCheck 时，为要配的 TXT 记录值。
VerifyType 传 fileCheck 时，为文件内容。
   */
  Content?: string
  /**
   * 域名验证状态。
>=0 为已验证归属。
<0 未验证归属权。
   */
  Status?: number
  /**
   * DomainName 对应的主域名。
同一主域名下的所有域名只需成功验证一次，后续均无需再验证。
   */
  MainDomain?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveTranscodeRule请求参数结构体
 */
export interface DeleteLiveTranscodeRuleRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 模板ID。
   */
  TemplateId: number
}

/**
 * AddLiveWatermark返回参数结构体
 */
export interface AddLiveWatermarkResponse {
  /**
   * <p>水印ID。</p>
   */
  WatermarkId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddCasterInputInfo返回参数结构体
 */
export interface AddCasterInputInfoResponse {
  /**
   * <p>rtmp协议输入源播放地址。注：仅可作为预览使用，不可分发。</p>
   */
  InputPlayUrl?: string
  /**
   * <p>webrtc协议播放地址。注：1. 需配合使用腾讯云快直播播放SDK使用才可正常播放。2. 仅作为预览使用，不可分发。</p>
   */
  InputWebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ForbidLiveStream请求参数结构体
 */
export interface ForbidLiveStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  DomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 恢复流的时间。UTC 格式，例如：2018-11-29T19:00:00Z。
注意：
1. 默认禁推7天，且最长支持禁推90天。
2. 北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#I)。
   */
  ResumeTime?: string
  /**
   * 禁推原因。
注明：请务必填写禁推原因，防止误操作。
长度限制：2048字节。
   */
  Reason?: string
}

/**
 * ModifyCasterMarkWordInfo请求参数结构体
 */
export interface ModifyCasterMarkWordInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 修改的文本配置。
   */
  MarkWordInfo: CasterMarkWordInfo
}

/**
 * DescribeConcurrentRecordStreamNum返回参数结构体
 */
export interface DescribeConcurrentRecordStreamNumResponse {
  /**
   * 统计信息列表。
   */
  DataInfoList?: Array<ConcurrentRecordStreamNum>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云端特效信息。
 */
export interface CloudEffectInfo {
  /**
   * <p>云端特效 ID。</p>
   */
  Id?: string
  /**
   * <p>云端特效描述词。</p>
   */
  Prompt?: string
  /**
   * <p>云端特效标签。</p>
   */
  Flag?: string
  /**
   * <p>云端特效生成状态。<br>生成中 - GENERATING。<br>处理中 - PROCESSING。<br>生成失败 - FAILED。<br>已完成 - FINISH。</p>
   */
  Status?: string
  /**
   * <p>特效信息，生成失败时，此处返回失败原因。</p>
   */
  Message?: string
  /**
   * <p>云端特效预览图片。</p>
   */
  PreviewImageUrl?: string
  /**
   * <p>云端特效类型。<br>PGC : 官方精品特效。<br>AIGC : AI生成的特效。<br>UGC : 用户上传特效。</p>
   */
  Type?: string
  /**
   * <p>云端特效创建时间。</p>
   */
  CreateTime?: string
  /**
   * <p>云端特效更新时间。</p>
   */
  UpdateTime?: string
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
 * 导播台推流信息。
当导播台主监启动后，系统将自动将主监推流到腾讯云和其他第三方平台。
 */
export interface CasterOutputInfo {
  /**
   * 推流信息Index。
当OutputType为1（表示推流到腾讯云直播）时，该值固定为0。
范围[0,10]。
   */
  OutputIndex: number
  /**
   * rtmp协议推流地址。
最大允许长度512字符。
   */
  OutputUrl?: string
  /**
   * 描述信息。
   */
  Description?: string
  /**
   * 推流到腾讯云直播源站时，使用的流ID。
仅当OutputType为1时生效。
最大允许128字符。
   */
  OutputStreamId?: string
  /**
   * 推流类型。
范围[1,2]
1. 推送到腾讯云直播源站。
2. 推送到第三方源站。
   */
  OutputType?: number
  /**
   * 推到腾讯云直播源站时，使用的域名。
最大允许128字符，且域名需属于当前账号绑定的云直播推流域名。
仅在OutputType为1时生效。
   */
  OutputDomainName?: string
  /**
   * 推到腾讯云直播源站时，使用的AppName。
最大允许64字符。
仅在OutputType为1时生效。
   */
  OutputAppName?: string
  /**
   * 推到腾讯云直播源站时需要添加的推流参数。
最大允许长度256字符。
仅在OutputType为1时生效。
   */
  OutputParam?: string
}

/**
 * DescribePullStreamConfigs请求参数结构体
 */
export interface DescribePullStreamConfigsRequest {
  /**
   * 配置 ID。
获取途径：从 CreatePullStreamConfig 接口返回值获取。
   */
  ConfigId?: string
}

/**
 * ModifyOriginStreamInfo返回参数结构体
 */
export interface ModifyOriginStreamInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlayErrorCodeSumInfoList返回参数结构体
 */
export interface DescribePlayErrorCodeSumInfoListResponse {
  /**
   * 分省份分运营商错误码为2或3或4或5开头的状态码数据信息。
   */
  ProIspInfoList?: Array<ProIspPlayCodeDataInfo>
  /**
   * 所有状态码的加和的次数。
   */
  TotalCodeAll?: number
  /**
   * 状态码为4开头的总次数。
   */
  TotalCode4xx?: number
  /**
   * 状态码为5开头的总次数。
   */
  TotalCode5xx?: number
  /**
   * 各状态码的总次数。
   */
  TotalCodeList?: Array<PlayCodeTotalInfo>
  /**
   * 页号。
   */
  PageNum?: number
  /**
   * 每页大小。
   */
  PageSize?: number
  /**
   * 总页数。
   */
  TotalPage?: number
  /**
   * 总记录数。
   */
  TotalNum?: number
  /**
   * 状态码为2开头的总次数。
   */
  TotalCode2xx?: number
  /**
   * 状态码为3开头的总次数。
   */
  TotalCode3xx?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterList请求参数结构体
 */
export type DescribeCasterListRequest = null

/**
 * UnBindLiveDomainCert请求参数结构体
 */
export interface UnBindLiveDomainCertRequest {
  /**
   * 播放域名。
   */
  DomainName: string
  /**
   * 枚举值：
gray: 解绑灰度规则
formal(默认): 解绑正式规则

不传则为formal
   */
  Type?: string
}

/**
 * 某个时间点的指标的数值是多少。
 */
export interface TimeValue {
  /**
   * UTC 时间，时间格式：yyyy-mm-ddTHH:MM:SSZ。
   */
  Time?: string
  /**
   * 数值。
   */
  Num?: number
}

/**
 * CreateLiveRecord返回参数结构体
 */
export interface CreateLiveRecordResponse {
  /**
   * 任务 ID，全局唯一标识录制任务。
   */
  TaskId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateLiveWatermark返回参数结构体
 */
export interface UpdateLiveWatermarkResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveSmartEraseRule返回参数结构体
 */
export interface DeleteLiveSmartEraseRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveSnapshotTemplate请求参数结构体
 */
export interface ModifyLiveSnapshotTemplateRequest {
  /**
   * <p>模板 ID。</p>
   */
  TemplateId: number
  /**
   * <p>Cos 应用 ID。<br><strong>注：此参数现在须必选。</strong></p>
   */
  CosAppId: number
  /**
   * <p>Cos Bucket名称。<br>注：CosBucket参数值不能包含-[appid] 部分。<br><strong>注：此参数现在须必选。</strong></p>
   */
  CosBucket: string
  /**
   * <p>Cos 地域。<br><strong>注：此参数现在须必选。</strong></p>
   */
  CosRegion: string
  /**
   * <p>模板名称。<br>长度上限：255字节。</p>
   */
  TemplateName?: string
  /**
   * <p>描述信息。<br>长度上限：1024字节。</p>
   */
  Description?: string
  /**
   * <p>截图间隔，单位s，默认10s。<br>范围： 5s ~ 300s。</p>
   */
  SnapshotInterval?: number
  /**
   * <p>截图宽度。默认：0（原始宽）。</p>
   */
  Width?: number
  /**
   * <p>截图高度。默认：0（原始高）。</p>
   */
  Height?: number
  /**
   * <p>是否开启鉴黄，默认 0 。<br>0：不开启。<br>1：开启。</p>
   */
  PornFlag?: number
  /**
   * <p>Cos Bucket文件夹前缀。</p>
   */
  CosPrefix?: string
  /**
   * <p>Cos 文件名称。</p>
   */
  CosFileName?: string
}

/**
 * DescribeLiveRecordTemplate返回参数结构体
 */
export interface DescribeLiveRecordTemplateResponse {
  /**
   * 录制模板信息。
   */
  Template?: RecordTemplateInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 海外分区直播带宽出参，分区信息
 */
export interface BillAreaInfo {
  /**
   * 大区名称。
   */
  Name: string
  /**
   * 国家或地区明细数据。
   */
  Countrys: Array<BillCountryInfo>
}

/**
 * 直播时移模板配置
 */
export interface TimeShiftTemplate {
  /**
   * 模板名称。
   */
  TemplateName: string
  /**
   * 时移时长。
单位：秒。
   */
  Duration: number
  /**
   * 分片时长。
可取3-10。
单位：s。
默认值：5。
   */
  ItemDuration: number
  /**
   * 模板id。
   */
  TemplateId?: number
  /**
   * 模板描述。
   */
  Description?: string
  /**
   * 地域：
Mainland：中国大陆；
Overseas：海外及港澳台地区；
默认值：Mainland。
   */
  Area?: string
  /**
   * 是否去除水印。
为true则将录制原始流。
默认值：false。
   */
  RemoveWatermark?: boolean
  /**
   * 转码流id列表。
此参数仅在 RemoveWatermark为false时生效。
   */
  TranscodeTemplateIds?: Array<number | bigint>
}

/**
 * 用作批量绑定域名和证书。
 */
export interface LiveCertDomainInfo {
  /**
   * 域名。
   */
  DomainName: string
  /**
   * 是否启用域名的https规则。
1：启用
0：禁用
-1：保持不变
   */
  Status: number
}

/**
 * DescribeLiveTimeShiftRules请求参数结构体
 */
export type DescribeLiveTimeShiftRulesRequest = null

/**
 * DescribeOriginStreamInfo请求参数结构体
 */
export interface DescribeOriginStreamInfoRequest {
  /**
   * <p>域名。</p>
   */
  DomainName: string
}

/**
 * DeleteAuditKeywordLib返回参数结构体
 */
export interface DeleteAuditKeywordLibResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 录制任务
 */
export interface RecordTask {
  /**
   * 录制任务ID。
   */
  TaskId?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 任务开始时间，Unix时间戳。
   */
  StartTime?: number
  /**
   * 任务结束时间，Unix时间戳。
   */
  EndTime?: number
  /**
   * 录制模板ID。
   */
  TemplateId?: number
  /**
   * 调用 StopRecordTask 停止任务时间，Unix时间戳。值为0表示未曾调用接口停止任务。
   */
  Stopped?: number
}

/**
 * ModifyCaster请求参数结构体
 */
export interface ModifyCasterRequest {
  /**
   * <p>导播台ID</p>
   */
  CasterId: number
  /**
   * <p>导播台名称</p>
   */
  CasterName?: string
  /**
   * <p>导播台的描述，最大允许长度256</p>
   */
  Description?: string
  /**
   * <p>录制模板id。默认为0。当使用直播录制功能时，可将使用的录制模板填入。该接口仅保存字段，不涉及任何录制功能。</p>
   */
  RecordTemplateId?: number
  /**
   * <p>录制状态，当调用录制接口后，可通过该字段保存录制状态。<br>0：未录制<br>1：录制中<br>该接口仅保存字段，不涉及任何录制处理。</p>
   */
  RecordStatus?: number
  /**
   * <p>导播台的过期时间戳。值为-1或unix时间戳。<br>默认值为-1。<br>当值为-1时，表示该导播台永不过期。<br>当值为正常unix时间戳时，导播台将在该时间过期。<br>导播台过期后，预监与主监画面将自动停止，转推自动停止。<br>点播、直播url将停止转拉，推流url需自行停止推流。</p>
   */
  ExpireTime?: number
  /**
   * <p>导播台延时播放时间，单位为秒。<br>默认为0，最大支持300秒</p>
   */
  DelayTime?: number
  /**
   * <p>导播台转场类型。<br>默认为空。<br>允许使用通过DescribeCasterTransitionTypes接口中查询到的转场类型。</p>
   */
  TransitionType?: string
  /**
   * <p>导播台主监输出的宽度，单位为像素。<br>默认为1280，最大允许4096。</p>
   */
  PgmWidth?: number
  /**
   * <p>导播台主监输出的高度，单位为像素。<br>默认为720，最大允许2160。</p>
   */
  PgmHeight?: number
  /**
   * <p>导播台主监输出的帧率。<br>默认为0，表示随源输出。 最大支持60。</p>
   */
  PgmFps?: number
  /**
   * <p>导播台主监输出的码率，单位为kbps。<br>默认为0，表示随源的码率输出。<br>最大允许10000kbps。</p>
   */
  PgmBitRate?: number
  /**
   * <p>导播台的计费类型。<br>0 通用型<br>1 播单型。<br>注： 本参数暂无作用。</p>
   */
  FeeType?: number
  /**
   * <p>录制接口返回的taskid<br>注：该接口只做字段保存，不涉及录制操作。</p>
   */
  RecordTaskId?: string
  /**
   * <p>导播台主监输出的音频码率，单位为kbps。<br>可选项：[0, 128, 192, 256]<br>默认值为0，表示随源的音频码率输出。</p>
   */
  PgmAudioBitRate?: number
  /**
   * <p>导播台主监输出的编码方式</p><p>枚举值：</p><ul><li>h264： h264编码</li><li>h265： h265编码</li></ul><p>默认值：h264</p>
   */
  PgmVcodec?: string
}

/**
 * DescribeCasterEmergencyStatus请求参数结构体
 */
export interface DescribeCasterEmergencyStatusRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * 某条流的推流质量详情数据。
 */
export interface PushQualityData {
  /**
   * 数据时间，使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time?: string
  /**
   * 推流域名。
   */
  PushDomain?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   * 推流客户端 IP。
   */
  ClientIp?: string
  /**
   * 开始推流时间，格式: %Y-%m-%d %H:%M:%S.%ms，精确到毫秒级。
   */
  BeginPushTime?: string
  /**
   * 分辨率信息。
   */
  Resolution?: string
  /**
   * 视频编码格式。
   */
  VCodec?: string
  /**
   * 音频编码格式。
   */
  ACodec?: string
  /**
   * 推流序列号，用来唯一的标志一次推流。
   */
  Sequence?: string
  /**
   * 视频帧率。
   */
  VideoFps?: number
  /**
   * 视频码率，单位: bps。
   */
  VideoRate?: number
  /**
   * 音频帧率。
   */
  AudioFps?: number
  /**
   * 音频码率，单位: bps。
   */
  AudioRate?: number
  /**
   * 本地流逝时间，单位: ms，音视频流逝时间与本地流逝时间的差距越大表示推流质量越差，上行卡顿越严重。
   */
  LocalTs?: number
  /**
   * 视频流逝时间，单位: ms。
   */
  VideoTs?: number
  /**
   * 音频流逝时间，单位: ms。
   */
  AudioTs?: number
  /**
   * metadata 中的视频码率，单位: kbps。
   */
  MetaVideoRate?: number
  /**
   * metadata 中的音频码率，单位: kbps。
   */
  MetaAudioRate?: number
  /**
   * metadata 中的帧率。
   */
  MateFps?: number
  /**
   * 推流参数
   */
  StreamParam?: string
  /**
   * 带宽，单位Mbps。
   */
  Bandwidth?: number
  /**
   * 流量，单位MB。
   */
  Flux?: number
  /**
   * 推流服务端 IP。
   */
  ServerIp?: string
  /**
   * 关键帧间隔 GOP ，单位：ms。
   */
  GopSize?: number
}

/**
 * InterruptAvatarRealtime请求参数结构体
 */
export interface InterruptAvatarRealtimeRequest {
  /**
   * <p>通道ID，通常是实时会话直播流的ID</p>
   */
  ChannelId: string
}

/**
 * DescribeLiveCert请求参数结构体
 */
export interface DescribeLiveCertRequest {
  /**
   * DescribeLiveCerts接口获取到的证书Id。
   */
  CertId: number
}

/**
 * DescribeLiveDomainPlayInfoList请求参数结构体
 */
export interface DescribeLiveDomainPlayInfoListRequest {
  /**
   * 播放域名列表。
   */
  PlayDomains?: Array<string>
}

/**
 * ModifyCasterMarkPicInfo返回参数结构体
 */
export interface ModifyCasterMarkPicInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 播放汇总统计信息。
 */
export interface PlaySumStatInfo {
  /**
   * 域名或流 ID。
   */
  Name?: string
  /**
   * 平均下载速度，
单位: MB/s。
计算公式: 每分钟的下载速度求平均值。
   */
  AvgFluxPerSecond?: number
  /**
   * 总流量，单位: MB。
   */
  TotalFlux?: number
  /**
   * 总请求数。
   */
  TotalRequest?: number
}

/**
 * DeleteAuditKeywords返回参数结构体
 */
export interface DeleteAuditKeywordsResponse {
  /**
   * 成功删除关键词的数量。
   */
  SuccessCount?: number
  /**
   * 关键词详情列表。
   */
  Infos?: Array<AuditKeywordDeleteDetail>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveDomain返回参数结构体
 */
export interface DescribeLiveDomainResponse {
  /**
   * 域名信息。
   */
  DomainInfo?: DomainInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveAvatarTemporaryScriptList请求参数结构体
 */
export interface DescribeLiveAvatarTemporaryScriptListRequest {
  /**
   * 数字人直播间 ID。
   */
  RoomId: string
}

/**
 * 直播域名Referer黑白名单配置
 */
export interface RefererAuthConfig {
  /**
   * 域名。
   */
  DomainName?: string
  /**
   * 是否启用，0：关闭，1：启用。
   */
  Enable?: number
  /**
   * 名单类型，0：黑名单，1：白名单。
   */
  Type?: number
  /**
   * 是否允许空Referer，0：不允许，1：允许。
   */
  AllowEmpty?: number
  /**
   * 名单列表，以分号(;)分隔。
   */
  Rules?: string
}

/**
 * 转码详细信息。
 */
export interface TranscodeDetailInfo {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 开始时间（北京时间），格式：yyyy-mm-dd HH:MM。
   */
  StartTime?: string
  /**
   * 结束时间（北京时间），格式：yyyy-mm-dd HH:MM。
   */
  EndTime?: string
  /**
   * 转码时长，单位：分钟。
注意：因推流过程中可能有中断重推情况，此处时长为真实转码时长累加值，并非结束时间和开始时间的间隔。
   */
  Duration?: number
  /**
   * 编码方式，带模块，
示例：
liveprocessor_ACC:  音频转码，
liveprocessor_H264：直播转码-H264，
liveprocessor_H265： 直播转码-H265，
topspeed_H264：极速高清-H264，
topspeed_H265：极速高清-H265。
   */
  ModuleCodec?: string
  /**
   * 码率。
   */
  Bitrate?: number
  /**
   * 类型，包含：转码（Transcode），混流（MixStream），水印（WaterMark），快直播（Webrtc）。
   */
  Type?: string
  /**
   * 推流域名。
   */
  PushDomain?: string
  /**
   * 分辨率。
   */
  Resolution?: string
  /**
   * 地域：
Mainland：国内。
Overseas：海外。
   */
  MainlandOrOversea?: string
}

/**
 * DeleteCasterMarkWordInfo请求参数结构体
 */
export interface DeleteCasterMarkWordInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 需要删除的文字水印Index。
   */
  MarkWordIndex: number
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
 * DescribeStreamPackageOutputStatistics返回参数结构体
 */
export interface DescribeStreamPackageOutputStatisticsResponse {
  /**
   * <p>输出流量统计</p>
   */
  DataInfoList?: Array<OutputStatisticsDataInfo>
  /**
   * <p>输出总用量</p>
   */
  TotalOutput?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StopLivePadStream请求参数结构体
 */
export interface StopLivePadStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  PushDomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 操作人备注信息。
   */
  Operator?: string
}

/**
 * AddLiveDomain请求参数结构体
 */
export interface AddLiveDomainRequest {
  /**
   * 域名名称。
   */
  DomainName: string
  /**
   * 域名类型，
0：推流域名，
1：播放域名。
   */
  DomainType: number
  /**
   * 拉流域名类型：
1：国内，
2：全球，
3：境外。
默认值：1。
   */
  PlayType?: number
  /**
   * 是否是慢直播：
0： 普通直播，
1 ：慢直播 。
默认值： 0。
   */
  IsDelayLive?: number
  /**
   * 是否是小程序直播：
0： 标准直播，
1 ：小程序直播 。
默认值： 0。
   */
  IsMiniProgramLive?: number
  /**
   * 域名归属校验类型。
可取值（与 AuthenticateDomainOwner 接口的 VerifyType 参数一致。）：
dnsCheck ：立即验证配置 dns 的解析记录是否与待验证内容一致，成功则保存记录。
fileCheck ：立即验证 web 文件是否与待验证内容一致，成功则保存记录。
dbCheck :  检查是否已经验证成功过。
若不传默认为 dbCheck 。
   */
  VerifyOwnerType?: string
}

/**
 * 流名称列表。
 */
export interface StreamName {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 应用名称。
   */
  AppName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流开始时间。
UTC格式时间，例如：2019-01-07T12:00:00Z。
   */
  StreamStartTime?: string
  /**
   * 推流结束时间。
UTC格式时间，例如：2019-01-07T15:00:00Z。
   */
  StreamEndTime?: string
  /**
   * 停止原因。
   */
  StopReason?: string
  /**
   * 推流持续时长，单位：秒。
   */
  Duration?: number
  /**
   * 主播 IP。
   */
  ClientIp?: string
  /**
   * 分辨率。
   */
  Resolution?: string
}

/**
 * DescribeLivePackageInfo请求参数结构体
 */
export interface DescribeLivePackageInfoRequest {
  /**
   * <p>包类型，可选值：<br>0：流量包<br>1：转码包<br>2: 连麦包。</p>
   */
  PackageType: number
  /**
   * <p>排序规则:</p><ol><li>BuyTimeDesc： 最新购买的排在最前面</li><li>BuyTimeAsc： 最老购买的排在最前面</li><li>ExpireTimeDesc： 最后过期的排在最前面</li><li>ExpireTimeAsc：最先过期的排在最前面。</li></ol><p>注意：</p><ol><li>PackageType 为 2（连麦包） 的时候，不支持 3、4 排序。</li></ol>
   */
  OrderBy?: string
  /**
   * <p>取得第几页的数据，和 PageSize 同时传递才会生效。</p>
   */
  PageNum?: number
  /**
   * <p>分页大小，和 PageNum 同时传递才会生效。<br>取值：10 ～ 100 之间的任意整数。</p>
   */
  PageSize?: number
}

/**
 * DescribeLiveStreamMonitorList返回参数结构体
 */
export interface DescribeLiveStreamMonitorListResponse {
  /**
   * 账号下的直播流监播任务个数。
   */
  TotalNum?: number
  /**
   * 直播流监播任务列表
   */
  LiveStreamMonitors?: Array<LiveStreamMonitorInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteLiveTimeShiftTemplate请求参数结构体
 */
export interface DeleteLiveTimeShiftTemplateRequest {
  /**
   * 模板 ID。
   */
  TemplateId: number
}

/**
 * SwitchBackupStream返回参数结构体
 */
export interface SwitchBackupStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 下行播放统计指标
 */
export interface CdnPlayStatData {
  /**
   * 时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/266/11732#I)。
   */
  Time: string
  /**
   * 带宽，单位: Mbps。
   */
  Bandwidth: number
  /**
   * 流量，单位: MB。
   */
  Flux: number
  /**
   * 新增请求数。
   */
  Request: number
  /**
   * 并发连接数。
   */
  Online: number
}

/**
 * AddLiveDomain返回参数结构体
 */
export interface AddLiveDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPullStreamConfig返回参数结构体
 */
export interface ModifyPullStreamConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAvatarRealtimeSession请求参数结构体
 */
export interface DescribeAvatarRealtimeSessionRequest {
  /**
   * <p>通道ID，通常是实时会话直播流ID</p>
   */
  ChannelId: string
}

/**
 * CreateLiveCloudEffect请求参数结构体
 */
export interface CreateLiveCloudEffectRequest {
  /**
   * <p>用于生成云端特效的 Prompt。示例：飞鸟。Prompt 和 ImageUrl 二选一。</p>
   */
  Prompt?: string
  /**
   * <p>模板生礼物的模板ID。目前支持的模板ID：queen_accession, wizard_of_oz，red_envelopes，fishermen，captain_america。</p>
   */
  TemplateId?: string
  /**
   * <p>输入我的图片地址，用于生成云端特效。ImageUrl 和 Prompt 二选一。</p>
   */
  ImageUrl?: string
  /**
   * <p>指定生成云端特效的方式。默认自动选取。标准方式：text2video，高品质方式：text2video_hq。</p>
   */
  Type?: string
  /**
   * <p>操作者名称。</p>
   */
  Operator?: string
}

/**
 * DescribeProvinceIspPlayInfoList请求参数结构体
 */
export interface DescribeProvinceIspPlayInfoListRequest {
  /**
   * 起始时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * 结束时间点，
使用UTC格式时间，
例如：2019-01-08T10:00:00Z。
注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
注：EndTime 和 StartTime 只支持最近1天的数据查询。
   */
  EndTime: string
  /**
   * 支持如下粒度：
1：1分钟粒度（跨度不支持超过1天）
   */
  Granularity: number
  /**
   * 统计指标类型：
“Bandwidth”：带宽
“FluxPerSecond”：平均流量
“Flux”：流量
“Request”：请求数
   */
  StatType: string
  /**
   * 播放域名列表。
   */
  PlayDomains?: Array<string>
  /**
   * 要查询的省份（地区）英文名称列表，如 Beijing。
   */
  ProvinceNames?: Array<string>
  /**
   * 要查询的运营商英文名称列表，如 China Mobile ，如果为空，查询所有运营商的数据。
   */
  IspNames?: Array<string>
  /**
   * 地域，可选值：Mainland，Oversea，China，Foreign，Global（默认值）；如果为空，查询总的数据；如果为“Mainland”，查询中国大陆的数据；如果为“Oversea”，则查询中国大陆以外的数据；如果为China，查询中国的数据（包括港澳台）；如果为Foreign，查询国外的数据（不包括港澳台）。
   */
  MainlandOrOversea?: string
  /**
   * ip类型：
“Ipv6”：Ipv6数据
如果为空，查询总的数据；
   */
  IpType?: string
}

/**
 * ModifyLiveAvatarRoom返回参数结构体
 */
export interface ModifyLiveAvatarRoomResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLivePadRule返回参数结构体
 */
export interface CreateLivePadRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveWatermark返回参数结构体
 */
export interface DescribeLiveWatermarkResponse {
  /**
   * 水印信息。
   */
  Watermark: WatermarkInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自适应码率转码模板，子模板，出入参数。
 */
export interface ChildTemplateInfo {
  /**
   * <p>自适应码率转码模板，子模板Id。<br>入参时候，填写此字段，表示更新子模板，否则是新增子模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateId?: number
  /**
   * <p>子模板名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateName?: string
  /**
   * <p>视频编码：h264/h265/origin，默认origin。</p><p>origin: 保持原始编码格式。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Vcodec?: string
  /**
   * <p>视频码率。范围：0kbps - 8000kbps。<br>0为保持原始码率。<br>注: 转码模板有码率唯一要求，最终保存的码率可能与输入码率有所差别。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VideoBitrate?: number
  /**
   * <p>宽，默认0。<br>范围[0-3000]。<br>数值必须是2的倍数，0是原始宽度。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Width?: number
  /**
   * <p>高，默认0。<br>范围[0-3000]<br>数值必须是2的倍数，0是原始高度。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Height?: number
  /**
   * <p>帧率，默认0。<br>范围0-60fps。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Fps?: number
  /**
   * <p>关键帧间隔，单位：秒。<br>默认原始的间隔。<br>范围2-6。<br>同一个父模板下面的所有子模板，gop必须相等且存在。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Gop?: number
  /**
   * <p>是否保留视频，0：否，1：是。默认1。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NeedVideo?: number
  /**
   * <p>是否保留音频，0：否，1：是。默认1。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NeedAudio?: number
  /**
   * <p>当设置的码率&gt;原始码率时，是否以原始码率为准。<br>0：否， 1：是<br>默认 0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BitrateToOrig?: number
  /**
   * <p>当设置的高度&gt;原始高度时，是否以原始高度为准。<br>0：否， 1：是<br>默认 0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HeightToOrig?: number
  /**
   * <p>当设置的帧率&gt;原始帧率时，是否以原始帧率为准。<br>0：否， 1：是<br>默认 0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FpsToOrig?: number
  /**
   * <p>是否以短边作为高度，0：否，1：是。默认0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShortEdgeAsHeight?: number
  /**
   * <p>HLS 分片类型。<br>可选值：ts、fmp4。<br>注：编码方式为 H.265 时生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsContainerFormat?: string
  /**
   * <p>编码标签。<br>可选值：hvc1、hev1。<br>注：HLS 分片类型选择 fmp4 时生效。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HlsMp4VideoCodecTag?: string
  /**
   * <p>子流音频编码类型。默认为&quot;自动适配&quot;</p>
   */
  Acodec?: string
  /**
   * <p>子流音频码率</p><p>单位：Kbps</p>
   */
  AudioBitrate?: number
}

/**
 * CloseSourceStream请求参数结构体
 */
export interface CloseSourceStreamRequest {
  /**
   * 播放域名。
   */
  DomainName: string
}

/**
 * DescribeLiveStreamPushInfoList请求参数结构体
 */
export interface DescribeLiveStreamPushInfoListRequest {
  /**
   * 推流域名。
   */
  PushDomain?: string
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为live。
   */
  AppName?: string
  /**
   * 页数，
范围[1,10000]，
默认值：1。
   */
  PageNum?: number
  /**
   * 每页个数，
范围：[1,100000]，
默认值： 200。
注意： 
1. 这里尽量PageSize填大于预估在线流数，一次性全部把在线流拉过去，减少分页查询次数。
2. 该接口用于拉取在线流，减少高频调用，推荐每分钟查询一次，结合推断流在线回调来维护在线流状态。
   */
  PageSize?: number
}

/**
 * ModifyCasterInputInfo返回参数结构体
 */
export interface ModifyCasterInputInfoResponse {
  /**
   * <p>修改输入源后的预览地址。注：该地址仅作为预览使用，不可分发。</p>
   */
  InputPlayUrl?: string
  /**
   * <p>修改后的输入源webrtc预览地址。该地址需配合腾讯云快直播播放SDK使用。注：该地址仅做预览使用，不可分发。</p>
   */
  InputWebRTCPlayUrl?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartLivePadStream返回参数结构体
 */
export interface StartLivePadStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 直播流监播通知策略
 */
export interface LiveStreamMonitorNotifyPolicy {
  /**
   * 通知策略类型：范围[0,1]
0:代表不使用任何通知策略
1:代表使用全局回调策略，所有事件通知到CallbackUrl。
   */
  NotifyPolicyType?: number
  /**
   * 回调URL：长度[0,512]
只支持http和https类型的url。
   */
  CallbackUrl?: string
}

/**
 * 直播监播任务信息。
 */
export interface LiveStreamMonitorInfo {
  /**
   * 监播任务ID。
   */
  MonitorId: string
  /**
   * 监播任务名称。128字节以内。
   */
  MonitorName?: string
  /**
   * 监播任务输出信息。
   */
  OutputInfo?: LiveStreamMonitorOutputInfo
  /**
   * 待监播的输入流信息。
   */
  InputList?: Array<LiveStreamMonitorInputInfo>
  /**
   * 监播任务状态。
0： 代表空闲
1： 代表监播中。
   */
  Status?: number
  /**
   * 上一次的启动时间，unix时间戳。
   */
  StartTime?: number
  /**
   * 上一次的停止时间，unix时间戳。
   */
  StopTime?: number
  /**
   * 监播任务创建时间，unix时间戳
   */
  CreateTime?: number
  /**
   * 监播任务更新时间，unix时间戳
   */
  UpdateTime?: number
  /**
   * 监播事件通知策略。
   */
  NotifyPolicy?: LiveStreamMonitorNotifyPolicy
  /**
   * 输出音频的输入Index列表。
   */
  AudibleInputIndexList?: Array<number | bigint>
  /**
   * 开启智能语音识别的输入Index列表
   */
  AiAsrInputIndexList?: Array<number | bigint>
  /**
   * 是否开启断流检测
   */
  CheckStreamBroken?: number
  /**
   * 是否开启低帧率检测
   */
  CheckStreamLowFrameRate?: number
  /**
   * 智能语音识别语种：
0 关闭 1 中文 2 英文 3日文 4 韩文
   */
  AsrLanguage?: number
  /**
   * 智能文字识别语种：
0 关闭 1 中、英文
   */
  OcrLanguage?: number
  /**
   * 开启智能文字识别的输入Index列表
   */
  AiOcrInputIndexList?: Array<number | bigint>
  /**
   * 是否存储监播事件到监播报告，以及是否允许查询监播报告
   */
  AllowMonitorReport?: number
  /**
   * 是否开启格式诊断
   */
  AiFormatDiagnose?: number
  /**
   * 是否开启内容质检。
   */
  AiQualityControl?: number
  /**
   * 导播台监播对应的导播台场次id
   */
  CasterId?: string
  /**
   * 拉流转推监播对应的拉流转推任务id
   */
  PullPushTaskId?: string
}

/**
 * EnhanceAvatarEditingPrompt返回参数结构体
 */
export interface EnhanceAvatarEditingPromptResponse {
  /**
   * <p>平台做一次同步「改写/扩写」，产出一段可直接用于实时编辑的完整指令。</p><p>使用该提示词，创建以及切换都不再需要提示词增强，Enhance可以置为false</p>
   */
  Prompt?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuditTemplate返回参数结构体
 */
export interface DeleteAuditTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCasterInputInfo返回参数结构体
 */
export interface DeleteCasterInputInfoResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ForbidLiveStream返回参数结构体
 */
export interface ForbidLiveStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveSnapshotTemplates返回参数结构体
 */
export interface DescribeLiveSnapshotTemplatesResponse {
  /**
   * 截图模板列表。
   */
  Templates?: Array<SnapshotTemplateInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRecordTask返回参数结构体
 */
export interface DescribeRecordTaskResponse {
  /**
   * 翻页标识，当请求未返回所有数据，该字段表示下一条记录的 Token。当该字段为空，说明已无更多数据。
   */
  ScrollToken?: string
  /**
   * 录制任务列表。当该字段为空，说明已返回所有数据。
   */
  TaskList?: Array<RecordTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveSmartEraseTemplate请求参数结构体
 */
export interface DescribeLiveSmartEraseTemplateRequest {
  /**
   * <p>模板id。</p>
   */
  TemplateId: number
}

/**
 * CreateLiveAvatarRoom返回参数结构体
 */
export interface CreateLiveAvatarRoomResponse {
  /**
   * <p>数字人直播间 ID。</p>
   */
  RoomId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ResumeDelayLiveStream返回参数结构体
 */
export interface ResumeDelayLiveStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveAvatarRoom请求参数结构体
 */
export interface ModifyLiveAvatarRoomRequest {
  /**
   * <p>数字人直播间 ID。</p>
   */
  RoomId: string
  /**
   * <p>直播间名称。</p>
   */
  Name?: string
  /**
   * <p>数字人形象KEY。</p>
   */
  AvatarKey?: string
  /**
   * <p>音色KEY。</p>
   */
  TimbreKey?: string
  /**
   * <p>背景图片URL。</p>
   */
  BackgroundUrl?: string
  /**
   * <p>主播大小，默认1.00。<br>取值范围(0, 15.00]。<br>精度：使用小数点后两位。</p>
   */
  AnchorScale?: number
  /**
   * <p>主播纵向位置。默认-1贴底部。<br>左上角为原点，形象顶部离屏幕顶部的距离，最大不能使形象底部超出屏幕。<br>即该纵向位置最大为：数字人分辨率的高 - 形象高。</p>
   */
  AnchorVerticalPos?: number
  /**
   * <p>主播横向位置。默认-1居中。<br>左上角为原点，形象左侧离左侧屏幕的距离。最大值不可使形象右侧超出右侧屏幕。<br>即最大值为：数字人分辨率的宽 - 形象宽。</p>
   */
  AnchorHorizontalPos?: number
  /**
   * <p>语速（1.0为正常语速，范围[0.6-2.5]，值为0.6时播报语速最慢，值为2.5时播报语速最快。</p>
   */
  SpeechSpeed?: number
  /**
   * <p>音量大小，范围[0，10]，对应音量大小。默认为5，代表正常音量，值越大音量越高。</p>
   */
  SpeechVolume?: number
  /**
   * <p>操作者。</p>
   */
  Operator?: string
  /**
   * <p>房间类型。AIGC：AIGC形象房间；PRESET：预设形象房间</p><p>枚举值：</p><ul><li>AIGC： AIGC形象房间</li><li>PRESET： 预设形象房间</li></ul>
   */
  RoomType?: string
}

/**
 * DescribeAvatarEditingSwitchResult返回参数结构体
 */
export interface DescribeAvatarEditingSwitchResultResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时会话流的状态</p><p>枚举值：</p><ul><li>pending： 已受理</li><li>success： 成功</li><li>failed： 失败</li><li>timeout： 超时</li><li>not_found： 无该 SwitchId</li></ul>
   */
  Status?: string
  /**
   * <p>业务失败码</p><p>为空，表示成功</p>
   */
  Code?: string
  /**
   * <p>失败原因</p><p>成功时为空</p>
   */
  Message?: string
  /**
   * <p>该连接上发出的信令ID</p>
   */
  SeqId?: string
  /**
   * <p>该连接版本号</p>
   */
  ConnId?: string
  /**
   * <p>提交时间</p>
   */
  SubmitTime?: string
  /**
   * <p>任务完成的时间</p>
   */
  FinishTime?: string
  /**
   * <p>生成的编辑 ID</p>
   */
  SwitchId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterPlayUrl请求参数结构体
 */
export interface DescribeCasterPlayUrlRequest {
  /**
   * 导播台ID
   */
  CasterId: number
  /**
   * 请求播放url的类型。
取值范围[1，2，3]
1：获取输入源的播放url
2：获取pvw的播放url
3：获取pgm的播放url
   */
  PlayUrlType: number
  /**
   * 仅在PlayUrlType为1时生效，此时该参数表示请求的输入源Index。
注：对应的输入源必须存在。
   */
  PlayUrlIndex?: number
}

/**
 * DescribeAreaBillBandwidthAndFluxList返回参数结构体
 */
export interface DescribeAreaBillBandwidthAndFluxListResponse {
  /**
   * <p>明细数据信息。</p>
   */
  DataInfoList?: Array<BillAreaInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ForbidLiveDomain请求参数结构体
 */
export interface ForbidLiveDomainRequest {
  /**
   * 待停用的直播域名。
   */
  DomainName: string
}

/**
 * DescribeLiveAvatarScripts请求参数结构体
 */
export interface DescribeLiveAvatarScriptsRequest {
  /**
   * <p>数字人直播间 ID。</p>
   */
  RoomId: string
  /**
   * <p>数字人直播间话术 ID。</p>
   */
  ScriptId?: string
  /**
   * <p>分页查询的页数。</p>
   */
  PageIndex?: number
  /**
   * <p>分页查询的每页个数。</p>
   */
  PageSize?: number
  /**
   * <p>数字人该话术所属的产品 ID。</p>
   */
  ProductId?: string
}

/**
 * DescribeLiveTimeShiftWriteSizeInfoList返回参数结构体
 */
export interface DescribeLiveTimeShiftWriteSizeInfoListResponse {
  /**
   * 直播时移写入量数据明细。
   */
  DataInfoList?: Array<TimeShiftWriteSizeData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCasterList返回参数结构体
 */
export interface DescribeCasterListResponse {
  /**
   * 用户对应的导播台简要信息列表
   */
  CasterList?: Array<CasterBriefInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 录制模板参数。
 */
export interface RecordParam {
  /**
   * <p>录制间隔。<br>单位秒，默认：1800。<br>FLV、MP4取值范围： 60-43200， AAC取值范围： 60-7200 。<br>此参数对 HLS 无效，当录制 HLS 时从推流到断流生成一个文件。</p>
   */
  RecordInterval?: number
  /**
   * <p>录制存储时长。<br>单位秒，取值范围： 0 - 1500天。<br>0：表示永久存储。<br>注：此参数只对录制到VOD有效。</p>
   */
  StorageTime?: number
  /**
   * <p>是否开启当前格式录制，默认值为0，0：否， 1：是。</p>
   */
  Enable?: number
  /**
   * <p>点播子应用 ID。</p>
   */
  VodSubAppId?: number
  /**
   * <p>录制文件名。<br>支持的特殊占位符有：<br>{StreamID}: 流ID<br>{StartYear}: 开始时间-年<br>{StartMonth}: 开始时间-月<br>{StartDay}: 开始时间-日<br>{StartHour}: 开始时间-小时<br>{StartMinute}: 开始时间-分钟<br>{StartSecond}: 开始时间-秒<br>{StartMillisecond}: 开始时间-毫秒<br>{EndYear}: 结束时间-年<br>{EndMonth}: 结束时间-月<br>{EndDay}: 结束时间-日<br>{EndHour}: 结束时间-小时<br>{EndMinute}: 结束时间-分钟<br>{EndSecond}: 结束时间-秒<br>{EndMillisecond}: 结束时间-毫秒</p><p>若未设置默认录制文件名为{StreamID}_{StartYear}-{StartMonth}-{StartDay}-{StartHour}-{StartMinute}-{StartSecond}_{EndYear}-{EndMonth}-{EndDay}-{EndHour}-{EndMinute}-{EndSecond}</p>
   */
  VodFileName?: string
  /**
   * <p>任务流</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Procedure?: string
  /**
   * <p>视频存储策略。<br>normal：标准存储。<br>cold：低频存储。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageMode?: string
  /**
   * <p>点播应用分类</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClassId?: number
  /**
   * <p>存储至 cos 的 bucket 桶名称。<br>注：CosBucketName参数值不能包含-[appid] 部分。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucketName?: string
  /**
   * <p>存储至 cos 的 bucket 区域。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucketRegion?: string
  /**
   * <p>存储至 cos 的 bucket 路径。<br>注意：若为输入参数，则该参数必填，且必须以斜杠（/）开头，建议至少包含 {StartYear}、{StartMonth}、{StartDay}、{StartHour}、{StartMinute}、{StartSecond} 或 {RandomID} 任意一种，否则可能出现录制文件名重复造成文件相互覆盖；若为返回参数，则此字段可能返回 null，表示取不到有效值。<br>示例值：/{RecordSource}/{Domain}/{AppName}/{StreamID}/{RecordId}-{RandomID}/{StartYear}-{StartMonth}-{StartDay}-{StartHour}-{StartMinute}-{StartSecond}</p><p>支持的特殊占位符有：<br>{RecordSource}：区分录制内容，若录制原始流、水印流则为“origin”，录制转码流时，代表转码模板ID<br>{StreamID}: 流ID<br>{RecordId}：录制任务ID，断流前后该值可能重复；<br>{RandomID}：随机数，断流前后该值不同；<br>{StartYear}: 开始时间-年<br>{StartMonth}: 开始时间-月<br>{StartDay}: 开始时间-日<br>{StartHour}: 开始时间-小时<br>{StartMinute}: 开始时间-分钟<br>{StartSecond}: 开始时间-秒<br>{StartMillisecond}: 开始时间-毫秒<br>{EndYear}: 结束时间-年<br>{EndMonth}: 结束时间-月<br>{EndDay}: 结束时间-日<br>{EndHour}: 结束时间-小时<br>{EndMinute}: 结束时间-分钟<br>{EndSecond}: 结束时间-秒<br>{EndMillisecond}: 结束时间-毫秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosBucketPath?: string
}

/**
 * DeleteAuditImages请求参数结构体
 */
export interface DeleteAuditImagesRequest {
  /**
   * <p>图片 Id 列表。</p>
   */
  ImageIds: Array<string>
}

/**
 * CreateManagedRealtimeSession返回参数结构体
 */
export interface CreateManagedRealtimeSessionResponse {
  /**
   * <p>实时会话ID</p>
   */
  LiveId?: string
  /**
   * <p>实时会话的状态</p><p>枚举值：</p><ul><li>waiting： 等待中</li><li>on_live： 直播中</li><li>ending： 结束中</li><li>ended： 已结束</li><li>prepared： 准备中</li></ul>
   */
  Status?: string
  /**
   * <p>频道ID，这里是实时会话的频道ID</p>
   */
  ChannelId?: string
  /**
   * <p>返回的托管rtc房间信息</p>
   */
  Rtc?: LiveAvatarRtcInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * StartLivePadStream请求参数结构体
 */
export interface StartLivePadStreamRequest {
  /**
   * 推流路径，与推流和播放地址中的AppName保持一致，默认为 live。
   */
  AppName: string
  /**
   * 您的推流域名。
   */
  PushDomainName: string
  /**
   * 流名称。
   */
  StreamName: string
  /**
   * 操作人备注信息。
   */
  Operator?: string
}

/**
 * DeleteLiveAvatarCloneFigure返回参数结构体
 */
export interface DeleteLiveAvatarCloneFigureResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveDomainReferer请求参数结构体
 */
export interface DescribeLiveDomainRefererRequest {
  /**
   * 播放域名。
   */
  DomainName: string
}

/**
 * DescribeLiveAvatarTimbreList返回参数结构体
 */
export interface DescribeLiveAvatarTimbreListResponse {
  /**
   * 数字人声音信息列表。
   */
  TimbreList?: Array<AvatarTimbreList>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTP返回码和统计数据
 */
export interface HttpCodeInfo {
  /**
   * HTTP协议返回码。
例："2xx", "3xx", "4xx", "5xx"。
   */
  HttpCode?: string
  /**
   * 统计信息，对于无数据的时间点，会补0。
   */
  ValueList?: Array<HttpCodeValue>
}

/**
 * DescribeLiveStreamPublishedList返回参数结构体
 */
export interface DescribeLiveStreamPublishedListResponse {
  /**
   * 推流记录信息。
   */
  PublishInfo?: Array<StreamName>
  /**
   * 分页的页码。
   */
  PageNum?: number
  /**
   * 每页大小
   */
  PageSize?: number
  /**
   * 符合条件的总个数。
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
 * DescribeAuditImages返回参数结构体
 */
export interface DescribeAuditImagesResponse {
  /**
   * <p>创建图片结果详情。</p>
   */
  Infos?: Array<AuditImageInfo>
  /**
   * <p>图片总数。</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuditRule返回参数结构体
 */
export interface DeleteAuditRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AddDelayLiveStream返回参数结构体
 */
export interface AddDelayLiveStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云端特效模板信息。
 */
export interface CloudEffectTemplateInfo {
  /**
   * <p>特效模板ID。</p>
   */
  TemplateId?: string
  /**
   * <p>特效模板名称。</p>
   */
  TemplateName?: string
  /**
   * <p>模板预览URL。</p>
   */
  VideoUrl?: string
  /**
   * <p>模板封面图片URL。</p>
   */
  CoverImageUrl?: string
  /**
   * <p>模板视频宽高比。</p>
   */
  VideoRatio?: string
}

/**
 * 直播审核标签分组信息
 */
export interface AuditGroupInfo {
  /**
   * <p>标签类型。<br>可取值：TagImage，TagText，TagAudio。</p>
   */
  TagType?: string
  /**
   * <p>标签组分类列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  GroupClassList?: Array<AuditGroupClassInfo>
}

/**
 * DescribeLivePadTemplates请求参数结构体
 */
export type DescribeLivePadTemplatesRequest = null

/**
 * EnableLiveDomain请求参数结构体
 */
export interface EnableLiveDomainRequest {
  /**
   * 待启用的直播域名。
   */
  DomainName: string
}

/**
 * DescribeLiveTranscodeTotalInfo返回参数结构体
 */
export interface DescribeLiveTranscodeTotalInfoResponse {
  /**
   * <p>统计数据列表。</p>
   */
  DataInfoList?: Array<TranscodeTotalInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendLiveCloudEffect返回参数结构体
 */
export interface SendLiveCloudEffectResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveEnhanceInfoList返回参数结构体
 */
export interface DescribeLiveEnhanceInfoListResponse {
  /**
   * 直播增强统计信息列表。
   */
  DataInfoList?: Array<LiveEnhanceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateLiveTranscodeRule返回参数结构体
 */
export interface CreateLiveTranscodeRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTimeShiftTemplates请求参数结构体
 */
export type DescribeLiveTimeShiftTemplatesRequest = null

/**
 * ModifyLivePadTemplate请求参数结构体
 */
export interface ModifyLivePadTemplateRequest {
  /**
   * <p>模板id。</p>
   */
  TemplateId: number
  /**
   * <p>垫片内容。</p>
   */
  Url: string
  /**
   * <p>断流等待时间。<br>取值范围：0-30000。<br>单位：ms。</p>
   */
  WaitDuration: number
  /**
   * <p>最大垫片时长。<br>取值范围：0 - 正无穷。<br>单位：ms。</p>
   */
  MaxDuration: number
  /**
   * <p>模板名称。<br>长度上限：255字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  TemplateName: string
  /**
   * <p>描述信息。<br>长度上限：1024字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>垫片内容类型： 1：图片，2：视频。 默认值：1。</p>
   */
  Type?: number
  /**
   * <p>断流垫片触发条件</p><p>枚举值：</p><ul><li>0： 主动及异常断流</li><li>1： 异常断流</li></ul><p>默认值：0</p>
   */
  TriggerCondition?: number
}

/**
 * 主备流详细信息。
 */
export interface BackupStreamDetailData {
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 推流路径。
   */
  AppName?: string
  /**
   *  UTC 格式，例如：2018-06-29T19:00:00Z。
注意：和北京时间相差8小时。
   */
  PublishTime?: string
  /**
   * 推流唯一标识。
   */
  UpstreamSequence?: string
  /**
   * 推流来源。示例：
直推流；
拉流转推(1234)；
注意：拉流转推来源括号中为拉流转推的任务 
 ID。
   */
  SourceFrom?: string
  /**
   * 主备标识。
当前流为主流：1，
当前流为备流: 0。
   */
  MasterFlag?: number
}

/**
 * CreateLiveSnapshotTemplate请求参数结构体
 */
export interface CreateLiveSnapshotTemplateRequest {
  /**
   * <p>模板名称。<br>长度上限：255字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  TemplateName: string
  /**
   * <p>Cos 应用 ID。</p>
   */
  CosAppId: number
  /**
   * <p>Cos Bucket名称。<br>注：CosBucket参数值不能包含-[appid] 部分。</p>
   */
  CosBucket: string
  /**
   * <p>Cos地区。</p>
   */
  CosRegion: string
  /**
   * <p>描述信息。<br>长度上限：1024字节。<br>仅支持中文、英文、数字、_、-。</p>
   */
  Description?: string
  /**
   * <p>截图间隔，单位s，默认10s。<br>范围： 2s ~ 300s。</p>
   */
  SnapshotInterval?: number
  /**
   * <p>截图宽度。默认：0（原始宽）。<br>范围：0-3000 。</p>
   */
  Width?: number
  /**
   * <p>截图高度。默认：0（原始高）。<br>范围：0-2000 。</p>
   */
  Height?: number
  /**
   * <p>是否开启鉴黄，0：不开启，1：开启。默认：0。</p>
   */
  PornFlag?: number
  /**
   * <p>Cos Bucket文件夹前缀。<br>如不传，实际按默认值<br>/{Year}-{Month}-{Day}<br>生效</p>
   */
  CosPrefix?: string
  /**
   * <p>Cos 文件名称。<br>如不传，实际按默认值<br>{StreamID}-screenshot-{Hour}-{Minute}-{Second}-{Width}x{Height}{Ext}<br>生效</p>
   */
  CosFileName?: string
}

/**
 * ModifyCustomDictTemplate返回参数结构体
 */
export interface ModifyCustomDictTemplateResponse {
  /**
   * <p>模板 ID 。</p>
   */
  TemplateId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyLiveCallbackTemplate请求参数结构体
 */
export interface ModifyLiveCallbackTemplateRequest {
  /**
   * DescribeLiveCallbackTemplates接口返回的模板 ID。
   */
  TemplateId: number
  /**
   * 模板名称。
   */
  TemplateName?: string
  /**
   * 描述信息。
   */
  Description?: string
  /**
   * 开播回调 URL。
   */
  StreamBeginNotifyUrl?: string
  /**
   * 断流回调 URL。
   */
  StreamEndNotifyUrl?: string
  /**
   * 录制文件回调 URL。
   */
  RecordNotifyUrl?: string
  /**
   * 录制状态回调 URL 。
   */
  RecordStatusNotifyUrl?: string
  /**
   * 截图回调 URL。
   */
  SnapshotNotifyUrl?: string
  /**
   * 鉴黄回调 URL。
   */
  PornCensorshipNotifyUrl?: string
  /**
   * 回调 Key，回调 URL 公用，回调签名详见事件消息通知文档。
[事件消息通知](/document/product/267/32744)。
   */
  CallbackKey?: string
  /**
   * 推流异常回调 URL。
   */
  PushExceptionNotifyUrl?: string
  /**
   * 音频审核回调 URL。
   */
  AudioAuditNotifyUrl?: string
  /**
   * 录制异常回调 URL。
   */
  RecordExceptionNotifyUrl?: string
  /**
   * 录制异常回调级别，可选择：error、warning、info。
   */
  RecordExceptionLevels?: Array<string>
}

/**
 * SwitchAvatarEditingScene返回参数结构体
 */
export interface SwitchAvatarEditingSceneResponse {
  /**
   * <p>通道ID，通常是待编辑的直播流的源ID</p>
   */
  ChannelId?: string
  /**
   * <p>实时编辑会话ID</p>
   */
  LiveId?: string
  /**
   * <p>本次切换编辑场景的ID</p><p>用于查询编辑结果</p>
   */
  SwitchId?: string
  /**
   * <p>编辑状态</p><p>枚举值：</p><ul><li>pending： 已受理</li><li>success： 成功</li><li>failed： 失败</li><li>timeout： 超时</li><li>not_found： 无该 SwitchId</li></ul>
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuditTemplates请求参数结构体
 */
export interface DescribeAuditTemplatesRequest {
  /**
   * <p>是否过滤出文本审核，false不过滤，true过滤。</p>
   */
  WithTextAudit?: boolean
  /**
   * <p>页码。</p>
   */
  PageNum?: number
  /**
   * <p>每页数量。</p><p>取值范围：[5, 100]</p>
   */
  PageSize?: number
}

/**
 * RemuxStatisticsDataInfo
 */
export interface RemuxStatisticsDataInfo {
  /**
   * <p>转封装用量</p>
   */
  Remux?: number
  /**
   * <p>时间</p>
   */
  Time?: string
  /**
   * <p>频道Id</p>
   */
  ChannelId?: string
}

/**
 * CreateAvatarEditingLive请求参数结构体
 */
export interface CreateAvatarEditingLiveRequest {
  /**
   * <p>通道ID，这里是待编辑的直播流的源ID</p>
   */
  ChannelId: string
  /**
   * <p>各种编辑场景的参考图</p>
   */
  ImageUrl?: string
  /**
   * <p>支持的编辑类型</p><p>枚举值：</p><ul><li>style_transfer： 整体风格迁移</li><li>virtual_tryon： 虚拟试穿</li><li>subject_replacement： 主体替换</li><li>background_replacement： 背景替换</li></ul><p>默认值：style_transfer</p>
   */
  EditingType?: string
  /**
   * <p>转推给cdn的url地址</p>
   */
  PublishCdnUrl?: string
  /**
   * <p>实时编辑模型</p><p>枚举值：</p><ul><li>V-avatar-s2： avatar-s2</li><li>V-avatar-s3： avatar-s3</li></ul><p>默认值：V-avatar-s2</p>
   */
  Model?: string
  /**
   * <p>编辑场景的原素材</p>
   */
  Images?: Array<string>
  /**
   * <p>想编辑的内容提示词</p>
   */
  Prompt?: string
  /**
   * <p>表示开启提示词增强，平台先增强提示词，再开始编辑。</p><p>枚举值：</p><ul><li>true： 开启提示词增强</li><li>false： 关闭提示词增强</li></ul><p>直接使用传入的 prompt。 省略或 null 时默认为 true； 已使用增强接口返回的 prompt 时，传 false，避免重复增强</p>
   */
  Enhance?: boolean
}

/**
 * DescribeMonitorReport请求参数结构体
 */
export interface DescribeMonitorReportRequest {
  /**
   * 监播任务ID。
   */
  MonitorId: string
}

/**
 * DescribeAllStreamPlayInfoList请求参数结构体
 */
export interface DescribeAllStreamPlayInfoListRequest {
  /**
   * 查询时间点，精确到分钟粒度，接口查询支持两种时间格式：
1）YYYY-MM-DDThh:mm:ssZ：UTC时间格式，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO%20%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F,-ISO%20%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
2）YYYY-MM-DD hh:mm:ss：使用此格式时，默认代表北京时间。
支持最近1个月的数据查询，数据延迟为5分钟左右，如果要查询实时的数据，建议传递5分钟前的整点时间点。
   */
  QueryTime: string
  /**
   * 播放域名列表，若不填，表示总体数据。
   */
  PlayDomains?: Array<string>
}

/**
 * DescribeDomainBlackWhiteIpList请求参数结构体
 */
export interface DescribeDomainBlackWhiteIpListRequest {
  /**
   * 域名
   */
  Domain: string
}

/**
 * DescribeLiveXP2PDetailInfoList请求参数结构体
 */
export interface DescribeLiveXP2PDetailInfoListRequest {
  /**
   * utc分钟粒度查询时间，查询某一分钟的用量数据，格式为：yyyy-mm-ddTHH:MM:00Z，参考https://cloud.tencent.com/document/product/266/11732#I，
例如：北京时间2019-01-08 10:00:00，对应utc时间为：2019-01-08T10:00:00+08:00。

支持最近六个月的查询。
   */
  QueryTime?: string
  /**
   * 类型数组，分直播live和点播vod，不传默认查全部。
   */
  Type?: Array<string>
  /**
   * 查询流数组，不传默认查所有流。
   */
  StreamNames?: Array<string>
  /**
   * 查询维度，不传该参数则默认查询流维度的数据，传递该参数则只查对应维度的数据，和返回值的字段相关，目前支持AppId维度查询。
   */
  Dimension?: Array<string>
}

/**
 * DescribePullTransformPushInfoList返回参数结构体
 */
export interface DescribePullTransformPushInfoListResponse {
  /**
   * 拉流任务流信息列表。
   */
  DataInfoList: Array<TurnPushInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCasterPgmFromPvw请求参数结构体
 */
export interface CreateCasterPgmFromPvwRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
}

/**
 * CreateLiveAvatarScript请求参数结构体
 */
export interface CreateLiveAvatarScriptRequest {
  /**
   * <p>话术标题。限制500字节。</p>
   */
  Title: string
  /**
   * <p>话术内容。中文最大支持150个汉字（全角标点符号算一个汉字）；英文最大支持500个字母（半角标点符号算一个字母）。</p>
   */
  Content: string
  /**
   * <p>话术所属的数字人直播间 ID。</p>
   */
  RoomId: string
  /**
   * <p>话术插入时，可根据已有话术位置，指定新话术插入位置。<br>如已有三条话术100，200，300。<br>新话术可选择150插入到第一条和第二条中间。</p>
   */
  SpecifyPosition?: number
  /**
   * <p>操作者。</p>
   */
  Operator?: string
  /**
   * <p>话术所属的数字人产品 ID。</p>
   */
  ProductId?: string
}

/**
 * 某省份某运营商在某段时间内的带宽，流量，请求数和并发数
 */
export interface GroupProIspDataInfo {
  /**
   * 省份。
   */
  ProvinceName?: string
  /**
   * 运营商。
   */
  IspName?: string
  /**
   * 分钟维度的明细数据。
   */
  DetailInfoList?: Array<CdnPlayStatData>
}

/**
 * aigc cos信息，存储用户请求时填写的cos信息，存放结果
 */
export interface VideoRedrawCosInfo {
  /**
   * <p>cos所在地域</p>
   */
  Region?: string
  /**
   * <p>cos桶信息</p>
   */
  Bucket?: string
  /**
   * <p>任务存放cos的目录</p>
   */
  Dir?: string
  /**
   * <p>临时Cos SecretId</p>
   */
  TmpSecretId?: string
  /**
   * <p>临时Cos SecretKey</p>
   */
  TmpSecretKey?: string
  /**
   * <p>临时token</p>
   */
  Token?: string
}

/**
 * DeleteCasterOutputInfo请求参数结构体
 */
export interface DeleteCasterOutputInfoRequest {
  /**
   * 导播台ID。
   */
  CasterId: number
  /**
   * 待删除的推流信息Index。
注：删除时，该Index对应的配置需要存在。
   */
  OutputIndex: number
}

/**
 * 播放域名回源自定义协议规则。
 */
export interface OriginStreamCustomizationRule {
  /**
   * <p>匹配规则，可选项如下：<br>.m3u8、.mpd、.ts、.mp4、.m4s、.m4a、.m4i、.m4v、.m4f、.aac、.webm。</p>
   */
  MatchRule: string
  /**
   * <p>原站地址类型： 1 =&gt; IP 类型。 2 =&gt; 域名类型。</p>
   */
  OriginAddressType: number
  /**
   * <p>原站 host。</p>
   */
  OriginHost: string
  /**
   * <p>原站地址信息，每项用冒号分割域名（ip）、端口信息。 端口为空也要带上分号，表示取默认端口。</p>
   */
  OriginAddress: Array<string>
  /**
   * <p>是否透传 http 头信息，可取值：on、off。</p>
   */
  PassThroughHttpHeader: string
  /**
   * <p>是否透传相应，可取值：on、off。</p>
   */
  PassThroughResponse: string
  /**
   * <p>是否透传参数，可取值：on、off。</p>
   */
  PassThroughParam: string
  /**
   * <p>url改写， 格式为： url1&lt;|&gt;url2; 其中，&lt;|&gt; 为分隔符。 url1、url2 长度限制100，不可包含特殊字符。</p>
   */
  UrlReplaceRules: Array<string>
  /**
   * <p>options 支持，可取值：on、off，默认值：off。</p>
   */
  OptionsRequest: string
  /**
   * <p>回源超时时间，单位 ms，取值范围：1 ～ 60000，默认值：10000。</p>
   */
  OriginTimeout: number
  /**
   * <p>重试次数，单位 次，取值范围：1 ～ 10。</p>
   */
  OriginRetryTimes: number
  /**
   * <p>状态码缓存，数组元素格式： cacheKey:interval cacheKey 可取值：cache_400_sec、cache_403_sec、cache_404_sec、cache_405_sec、cache_500_sec、cache_503_sec、cache_504_sec。 interval 单位 s。</p>
   */
  CacheStatusCode: Array<string>
  /**
   * <p>缓存时间，单位 s，取值范围：0 ～ 31536000。</p>
   */
  Cache: number
  /**
   * <p>缓存键。</p>
   */
  KeepParam: Array<string>
  /**
   * <p>设置索引自定义 header，最大支持 10 组，每一组参数、取值用空格分开，允许字符规则如下： 头部参数：由大小写字母、数字及-组成，长度支持1 ～100个字符，黑名单：Host、Connection、Content-Length、Range。 头部取值：不支持中文、不支持以$开头，长度支持1 ～ 100个字符，不允许有空格。</p>
   */
  HttpHeader: Array<string>
  /**
   * <p>自定义回源缓存随源配置。<br>0：不开启。<br>1：开启。</p>
   */
  CustomizationCacheFollowOrigin?: number
  /**
   * <p>缓存 Http 头部键。</p>
   */
  KeepHttpHeader?: Array<string>
}

/**
 * DescribeTimeShiftRecordDetail返回参数结构体
 */
export interface DescribeTimeShiftRecordDetailResponse {
  /**
   * 时移录制会话数组。
   */
  RecordList?: Array<TimeShiftRecord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLiveTimeShiftBillInfoList请求参数结构体
 */
export interface DescribeLiveTimeShiftBillInfoListRequest {
  /**
   * UTC开始时间，支持最近三个月的查询，查询时间最长跨度为一天。使用 UTC 格式时间，例如：2019-01-08T10:00:00Z。注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  StartTime: string
  /**
   * UTC结束时间，支持最近三个月的查询，查询时间最长跨度为一天。使用 UTC 格式时间，例如：2019-01-08T10:00:00Z。注意：北京时间值为 UTC 时间值 + 8 小时，格式按照 ISO 8601 标准表示，详见 [ISO 日期格式说明](https://cloud.tencent.com/document/product/267/38543#:~:text=I-,ISO,-%E6%97%A5%E6%9C%9F%E6%A0%BC%E5%BC%8F)。
   */
  EndTime: string
  /**
   * 推流域名列表，若不传递此参数，则表示查询总体数据。
   */
  PushDomains?: Array<string>
}

/**
 * DeleteLiveDomain返回参数结构体
 */
export interface DeleteLiveDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendAvatarRealtimeText请求参数结构体
 */
export interface SendAvatarRealtimeTextRequest {
  /**
   * <p>通道ID，通常是实时会话直播流ID</p>
   */
  ChannelId: string
  /**
   * <p>如果EnableLLm为false，则数字人会口播该文本；如果EnableLLm为true，则数字人会根据文本内容进行回复</p>
   */
  Text?: string
  /**
   * <p>语音链接，会直接驱动数字人说话；与Text只用有一个有值，如果二者都有值，AudioUrl优先</p>
   */
  AudioUrl?: string
  /**
   * <p>控制数字人的动作</p>
   */
  ActionText?: string
  /**
   * <p>是否打断前面的对话</p><p>枚举值：</p><ul><li>ture： 打断</li><li>false： 不打断</li></ul><p>默认值：false</p>
   */
  Interrupt?: boolean
  /**
   * <p>TTS 音色，必须传入 MiniMax 支持的VoiceId</p>
   */
  Voice?: string
  /**
   * <p>语速</p>
   */
  Speed?: string
  /**
   * <p>是否使用大模型，如果不使用，则数字人会口播该文本；如果使用，则数字人会根据文本内容进行回复</p>
   */
  EnableLLM?: boolean
}

/**
 * AddCasterMarkPicInfo请求参数结构体
 */
export interface AddCasterMarkPicInfoRequest {
  /**
   * 导播台ID
   */
  CasterId: number
  /**
   * 图片水印详细参数。
   */
  MarkPicInfo: CasterMarkPicInfo
}

/**
 * CloseSourceStream返回参数结构体
 */
export interface CloseSourceStreamResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询当前垫片流的信息
 */
export interface PadStreamInfo {
  /**
   * 流名称。
   */
  StreamName?: string
  /**
   * 应用名称。
   */
  AppName?: string
  /**
   * 推流域名。
   */
  DomainName?: string
  /**
   * 垫片流类型。
0-自动垫片；
1-手动切入垫片。
   */
  PadStreamType?: string
  /**
   * 垫片流开始时间。UTC时间，示例：2025-04-10T00:01:00Z。注意：该时间与北京时间相差八小时。
   */
  PublishTime?: string
}
