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
 * DescribeCloudAppCosInfo请求参数结构体
 */
export interface DescribeCloudAppCosInfoRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * 服务名
   */
  ServiceName: string
  /**
   * 部署类型
   */
  DeployType: string
  /**
   * 时间戳
   */
  UnixTimestamp?: string
  /**
   * 文件后缀
   */
  Suffix?: string
  /**
   * 是否需要下载
   */
  NeedDownload?: boolean
}

/**
 * DescribePlatformHTTPServiceCachePurgeTask请求参数结构体
 */
export interface DescribePlatformHTTPServiceCachePurgeTaskRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>HTTPService域名</p>
   */
  Domain: string
  /**
   * <p>缓存类型</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul><p>默认值：EO</p>
   */
  CacheType?: string
  /**
   * <p>任务id，PurgeHTTPServiceCache返回的TaskId，可选</p>
   */
  TaskId?: string
  /**
   * <p>按刷新类型过滤</p><p>枚举值：</p><ul><li>PURGE_URL： URL 刷新</li><li>PURGE_PREFIX： 目录刷新</li><li>PURGE_HOST： Hostname 刷新</li></ul>
   */
  PurgeType?: string
  /**
   * <p>查询开始时间，TaskId为空时，默认开始时间是7天前</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，TaskId为空时，默认结束时间是当前</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  EndTime?: string
  /**
   * <p>分页偏移量。默认 0</p>
   */
  Offset?: number
  /**
   * <p>分页限制。默认20，最大值1000</p>
   */
  Limit?: number
}

/**
 * DeleteProvider返回参数结构体
 */
export interface DeleteProviderResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据库连接器实例信息
 */
export interface DbInstance {
  /**
   * 云开发环境ID
   */
  EnvId?: string
  /**
   * MySQL 连接器实例 ID；`"default"` 或为空表示使用 TCB 环境的默认连接器
   */
  InstanceId?: string
  /**
   * 数据库名；为空时使用连接器配置的默认数据库名
   */
  Schema?: string
}

/**
 * DescribeEnvLimit请求参数结构体
 */
export type DescribeEnvLimitRequest = null

/**
 * 构建步骤
 */
export interface BuildStep {
  /**
   * <p>步骤名（建议 kebab-case，如 build-image），出现在 DescribeCloudAppVersion.Steps[].Name</p>
   */
  Name?: string
  /**
   * <p>shell 脚本，支持单行或多行</p>
   */
  Command?: string
}

/**
 * 查询HTTP访问服务输出路由信息
 */
export interface HTTPServiceRoute {
  /**
   * <p>路径</p>
   */
  Path?: string
  /**
   * <p>路径重写规则</p>
   */
  PathRewrite?: HTTPServicePathRewrite
  /**
   * <p>上游资源类型</p><p>枚举值：</p><ul><li>SCF： 云函数</li><li>CBR： 云托管</li><li>STATIC_STORE： 静态托管</li><li>WEB_SCF： WEB云函数</li><li>STORAGE： 云存储</li></ul>
   */
  UpstreamResourceType?: string
  /**
   * <p>上游资源名</p>
   */
  UpstreamResourceName?: string
  /**
   * <p>上游资源版本。仅支持云函数，可填具体的版本，$DEFAULT:请求转发到资源，流量比例由资源控制；$LATEST: 请求转发到最新版本；为空默认是$DEFAULT</p>
   */
  UpstreamResourceVersion?: string
  /**
   * <p>是否开启安全域名</p>
   */
  EnableSafeDomain?: boolean
  /**
   * <p>是否开启身份认证</p>
   */
  EnableAuth?: boolean
  /**
   * <p>是否开启路径透传</p>
   */
  EnablePathTransmission?: boolean
  /**
   * <p>QPS限频策略</p>
   */
  QPSPolicy?: HTTPServiceRouteQPSPolicy
  /**
   * <p>是否开启路由</p>
   */
  Enable?: boolean
  /**
   * <p>扩展字段，内部包含headers处理等</p>
   */
  Extension?: HTTPServiceExtension
  /**
   * <p>路由创建时间，格式  YYYY-MM-DDTHH:mm:ss±HH:mm，时区为 UTC+8</p>
   */
  CreateTime?: string
  /**
   * <p>路由更新时间，格式  YYYY-MM-DDTHH:mm:ss±HH:mm，时区为 UTC+8</p>
   */
  UpdateTime?: string
}

/**
 * DeletePlatformHTTPServiceRoute请求参数结构体
 */
export interface DeletePlatformHTTPServiceRouteRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>域名</p>
   */
  Domain: string
  /**
   * <p>路径列表。为空则表示删除此域名和所有路由</p>
   */
  Paths?: Array<string>
}

/**
 * DescribeTables返回参数结构体
 */
export interface DescribeTablesResponse {
  /**
   * 表信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: Array<TableInfo>
  /**
   * 分页信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Pager?: Pager
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTPService 缓存规则条目
 */
export interface HTTPServiceCacheRule {
  /**
   * <p>自定义描述，最多 128 字节</p>
   */
  Description?: string
  /**
   * <p>规则开关：nil/true 启用，false 禁用</p>
   */
  Enable?: boolean
  /**
   * <p>HTTPService 规则匹配条件（必填）</p>
   */
  Condition?: HTTPServiceRuleCondition
  /**
   * <p>HTTPService 缓存动作列表，同一规则内相同 Type 至多一个</p>
   */
  Actions?: Array<HTTPServiceCacheAction>
}

/**
 * DescribeHTTPServiceRoute请求参数结构体
 */
export interface DescribeHTTPServiceRouteRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 过滤条件。Key的含义参考对应字段，Value精确匹配。可过滤: Domain、Path、DomainType、UpstreamResourceType。可过滤的Values单条不超过100
   */
  Filters?: Array<Filter>
  /**
   * 分页偏移量。默认 0
   */
  Offset?: number
  /**
   * 分页限制。默认20，最大值1000
   */
  Limit?: number
}

/**
 * cls日志信息
 */
export interface ClsInfo {
  /**
   * cls所属地域
   */
  ClsRegion: string
  /**
   * cls日志集ID
   */
  ClsLogsetId: string
  /**
   * cls日志主题ID
   */
  ClsTopicId: string
  /**
   * 创建时间
   */
  CreateTime: string
}

/**
 * 认证配置对象
 */
export interface AuthConfig {
  /**
   * <p>启用自定义OAuth Provider</p>
   */
  CustomOauthEnabled?: boolean
  /**
   * <p>关闭注册</p>
   */
  DisableSignup?: boolean
  /**
   * <p>允许匿名用户</p>
   */
  ExternalAnonymousUsersEnabled?: boolean
  /**
   * <p>Apple 附加client id。<br>在主 Client ID 之外，追加该 provider 可接受的其他 Client ID，用于 id_token 的 aud 校验白名单。仅 grant_type=id_token 登录（原生 SDK 登录）；授权码流程只用主 Client ID。<br>使用场景：<br>Apple 的 Web 登录用 Services ID，iOS/macOS 原生「Sign in with Apple」用 App Bundle ID，两者 ID 不同，都需被接受。</p>
   */
  ExternalAppleAdditionalClientIds?: string
  /**
   * <p>apple OAuth client id</p>
   */
  ExternalAppleClientId?: string
  /**
   * <p>apple 启用开关</p>
   */
  ExternalAppleEnabled?: boolean
  /**
   * <p>apple OAuth client secret(敏感)</p>
   */
  ExternalAppleSecret?: string
  /**
   * <p>启用邮箱登录</p>
   */
  ExternalEmailEnabled?: boolean
  /**
   * <p>启用邮箱MagicLink</p>
   */
  ExternalEmailMagicLinkEnabled?: boolean
  /**
   * <p>github OAuth client id</p>
   */
  ExternalGithubClientId?: string
  /**
   * <p>github 启用开关</p>
   */
  ExternalGithubEnabled?: boolean
  /**
   * <p>github OAuth client secret(敏感)</p>
   */
  ExternalGithubSecret?: string
  /**
   * <p>启用手机号登录</p>
   */
  ExternalPhoneEnabled?: boolean
  /**
   * <p>OAuth默认回调URL</p>
   */
  ExternalRedirectUrl?: string
  /**
   * <p>JWT过期时间(秒)</p>
   */
  JwtExp?: number
  /**
   * <p>允许未验证邮箱登录</p>
   */
  MailerAllowUnverifiedEmailSignIns?: boolean
  /**
   * <p>免邮箱验证</p>
   */
  MailerAUTOCONFIRM?: boolean
  /**
   * <p>邮件OTP过期(秒)</p>
   */
  MailerOtpExp?: number
  /**
   * <p>邮件OTP长度</p>
   */
  MailerOtpLength?: number
  /**
   * <p>安全邮箱变更</p>
   */
  MailerSecureEmailChangeEnabled?: boolean
  /**
   * <p>确认邮件主题</p>
   */
  MailerSubjectsConfirmation?: string
  /**
   * <p>邮箱变更邮件主题</p>
   */
  MailerSubjectsEmailChange?: string
  /**
   * <p>邀请邮件主题</p>
   */
  MailerSubjectsInvite?: string
  /**
   * <p>魔法链接邮件主题</p>
   */
  MailerSubjectsMagicLink?: string
  /**
   * <p>重认证邮件主题</p>
   */
  MailerSubjectsREAUTHENTICATION?: string
  /**
   * <p>密码恢复邮件主题</p>
   */
  MailerSubjectsRecovery?: string
  /**
   * <p>密码已变更通知邮件主题</p>
   */
  MailerSubjectsPasswordChangedNotification?: string
  /**
   * <p>邮箱已变更通知邮件主题</p>
   */
  MailerSubjectsEmailChangedNotification?: string
  /**
   * <p>手机号已变更通知邮件主题</p>
   */
  MailerSubjectsPhoneChangedNotification?: string
  /**
   * <p>身份已绑定通知邮件主题</p>
   */
  MailerSubjectsIdentityLinkedNotification?: string
  /**
   * <p>身份已解绑通知邮件主题</p>
   */
  MailerSubjectsIdentityUnLinkedNotification?: string
  /**
   * <p>MFA因子已绑定通知邮件主题</p>
   */
  MailerSubjectsMfaFactorEnrolledNotification?: string
  /**
   * <p>MFA因子已解绑通知邮件主题</p>
   */
  MailerSubjectsMfaFactorUnEnrolledNotification?: string
  /**
   * <p>确认邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_CONFIRMATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesConfirmationContent?: string
  /**
   * <p>邮箱变更邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_EMAIL_CHANGE_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesEmailChangeContent?: string
  /**
   * <p>邀请邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_INVITE_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesInviteContent?: string
  /**
   * <p>魔法链接邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_MAGIC_LINK_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesMagicLinkContent?: string
  /**
   * <p>重认证邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_REAUTHENTICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesREAUTHENTICATIONContent?: string
  /**
   * <p>密码恢复邮件模板正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_RECOVERY_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesRecoveryContent?: string
  /**
   * <p>密码已变更通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_PASSWORD_CHANGED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesPasswordChangedNotificationContent?: string
  /**
   * <p>邮箱已变更通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_EMAIL_CHANGED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesEmailChangedNotificationContent?: string
  /**
   * <p>手机号已变更通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_PHONE_CHANGED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesPhoneChangedNotificationContent?: string
  /**
   * <p>身份已绑定通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_IDENTITY_LINKED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesIdentityLinkedNotificationContent?: string
  /**
   * <p>身份已解绑通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_IDENTITY_UNLINKED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesIdentityUnLinkedNotificationContent?: string
  /**
   * <p>MFA因子已绑定通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_MFA_FACTOR_ENROLLED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesMfaFactorEnrolledNotificationContent?: string
  /**
   * <p>MFA因子已解绑通知邮件正文(内联HTML,对齐Supabase Management API的MAILER_TEMPLATES_MFA_FACTOR_UNENROLLED_NOTIFICATION_CONTENT;非空时直接作邮件正文)</p>
   */
  MailerTemplatesMfaFactorUnEnrolledNotificationContent?: string
  /**
   * <p>启用密码已变更通知邮件(对齐Supabase MAILER_NOTIFICATIONS_PASSWORD_CHANGED_ENABLED)</p>
   */
  MailerNotificationsPasswordChangedEnabled?: boolean
  /**
   * <p>启用邮箱已变更通知邮件(对齐Supabase MAILER_NOTIFICATIONS_EMAIL_CHANGED_ENABLED)</p>
   */
  MailerNotificationsEmailChangedEnabled?: boolean
  /**
   * <p>启用手机号已变更通知邮件(对齐Supabase MAILER_NOTIFICATIONS_PHONE_CHANGED_ENABLED)</p>
   */
  MailerNotificationsPhoneChangedEnabled?: boolean
  /**
   * <p>启用身份已绑定通知邮件(对齐Supabase MAILER_NOTIFICATIONS_IDENTITY_LINKED_ENABLED)</p>
   */
  MailerNotificationsIdentityLinkedEnabled?: boolean
  /**
   * <p>启用身份已解绑通知邮件(对齐Supabase MAILER_NOTIFICATIONS_IDENTITY_UNLINKED_ENABLED)</p>
   */
  MailerNotificationsIdentityUnLinkedEnabled?: boolean
  /**
   * <p>启用MFA因子已绑定通知邮件(对齐Supabase MAILER_NOTIFICATIONS_MFA_FACTOR_ENROLLED_ENABLED)</p>
   */
  MailerNotificationsMfaFactorEnrolledEnabled?: boolean
  /**
   * <p>启用MFA因子已解绑通知邮件(对齐Supabase MAILER_NOTIFICATIONS_MFA_FACTOR_UNENROLLED_ENABLED)</p>
   */
  MailerNotificationsMfaFactorUnEnrolledEnabled?: boolean
  /**
   * <p>确认邮件回跳URL相对路径</p>
   */
  MailerUrlPathsConfirmation?: string
  /**
   * <p>邮箱变更邮件回跳URL相对路径</p>
   */
  MailerUrlPathsEmailChange?: string
  /**
   * <p>邀请邮件回跳URL相对路径</p>
   */
  MailerUrlPathsInvite?: string
  /**
   * <p>密码恢复邮件回跳URL相对路径</p>
   */
  MailerUrlPathsRecovery?: string
  /**
   * <p>密码最短长度</p>
   */
  PasswordMinLength?: number
  /**
   * <p>密码必需字符类别</p>
   */
  PasswordRequiredCharacters?: string
  /**
   * <p>匿名用户请求上限</p>
   */
  RateLimitAnonymousUsers?: number
  /**
   * <p>每小时发信上限</p>
   */
  RateLimitEmailSent?: number
  /**
   * <p>每小时OTP上限</p>
   */
  RateLimitOtp?: number
  /**
   * <p>每小时发短信上限</p>
   */
  RateLimitSmsSent?: number
  /**
   * <p>5分钟token refresh上限</p>
   */
  RateLimitTokenRefresh?: number
  /**
   * <p>5分钟verify上限</p>
   */
  RateLimitVerify?: number
  /**
   * <p>允许加密断言</p>
   */
  SamlAllowEncryptedAssertions?: boolean
  /**
   * <p>启用SAML</p>
   */
  SamlEnabled?: boolean
  /**
   * <p>SAML对外URL</p>
   */
  SamlExternalUrl?: string
  /**
   * <p>启用CAPTCHA</p>
   */
  SecurityCaptchaEnabled?: boolean
  /**
   * <p>CAPTCHA提供商(hcaptcha/turnstile)</p>
   */
  SecurityCaptchaProvider?: string
  /**
   * <p>CAPTCHA密钥(敏感)</p>
   */
  SecurityCaptchaSecret?: string
  /**
   * <p>允许手动绑定identity</p>
   */
  SecurityManualLinkingEnabled?: boolean
  /**
   * <p>refresh token复用窗口(秒)</p>
   */
  SecurityRefreshTokenReuseInterval?: number
  /**
   * <p>SecurityUpdatePwdReAuth</p>
   */
  SecurityUpdatePwdReAuth?: boolean
  /**
   * <p>主站URL</p>
   */
  SiteUrl?: string
  /**
   * <p>是否免短信验证直接确认手机号</p>
   */
  SmsAUTOCONFIRM?: boolean
  /**
   * <p>同一手机号最短发信间隔(秒)</p>
   */
  SmsMaxFrequency?: number
  /**
   * <p>短信OTP过期时间(秒)</p>
   */
  SmsOtpExp?: number
  /**
   * <p>短信OTP长度</p>
   */
  SmsOtpLength?: number
  /**
   * <p>短信服务商(twilio/messagebird/textlocal/vonage等)</p>
   */
  SmsProvider?: string
  /**
   * <p>测试用固定OTP(手机号:验证码,多个逗号分隔)</p>
   */
  SmsTestOtp?: string
  /**
   * <p>SMTP管理员邮箱</p>
   */
  SmtpAdminEmail?: string
  /**
   * <p>自定义SMTP头(JSON)</p>
   */
  SmtpHeaders?: string
  /**
   * <p>SMTP主机</p>
   */
  SmtpHost?: string
  /**
   * <p>SMTP日志</p>
   */
  SmtpLoggingEnabled?: boolean
  /**
   * <p>最短发信间隔(秒)</p>
   */
  SmtpMaxFrequency?: number
  /**
   * <p>SMTP密码(敏感)</p>
   */
  SmtpPass?: string
  /**
   * <p>SMTP端口</p>
   */
  SmtpPort?: number
  /**
   * <p>发件人名称</p>
   */
  SmtpSenderName?: string
  /**
   * <p>SMTP用户</p>
   */
  SmtpUser?: string
  /**
   * <p>重定向白名单(CSV)</p>
   */
  UriAllowList?: string
  /**
   * <p>更新时需要输入当前密码</p>
   */
  SecurityUpdatePwdCurrentPwd?: boolean
  /**
   * <p>允许没有电子邮件地址的用户使用</p>
   */
  ExternalAppleEmailOptional?: boolean
  /**
   * <p>测试OTP有效期截止时间</p>
   */
  SmsTestOtpValidUntil?: string
  /**
   * <p>BYO短信授权方式(secret_key=自填密钥,默认;assume_role=CAM策略授权,仅腾讯云,发送时按envID取STS临时凭证,无需托管密钥)</p>
   */
  SmsBYOAuthType?: string
  /**
   * <p>BYO短信 SecretId(阿里云为AccessKey ID;auth_type=secret_key时必填,明文存储可回显)</p>
   */
  SmsBYOSecretId?: string
  /**
   * <p>BYO短信 SecretKey(阿里云为AccessKey Secret;敏感,加密落库,回读掩码)</p>
   */
  SmsBYOSecretKey?: string
  /**
   * <p>BYO短信凭据keyID(凭据管理服务托管密钥的引用,与自填密钥二选一)</p>
   */
  SmsBYOCredentialKeyId?: string
  /**
   * <p>腾讯云短信 SDK AppId(仅腾讯云;阿里云无需填写)</p>
   */
  SmsBYOSdkAppId?: string
  /**
   * <p>短信签名(腾讯云/阿里云通用)</p>
   */
  SmsBYOSignName?: string
  /**
   * <p>短信模板ID(阿里云填模板CODE;模板变量固定为${code})</p>
   */
  SmsBYOTemplateId?: string
  /**
   * <p>短信SenderId(可选,仅腾讯云国际/港澳台短信,国内必须为空)</p>
   */
  SmsBYOSenderId?: string
  /**
   * <p>当短信自定义模板含多个占位符时，平台只负责生成验证码值，其余占位符由调用方在此提供。  无需提供验证码对应的占位的值，验证码由云开发平台侧生成。 如果是命名占位的服务商的短信模板，这里的参数按照需要对应的占位的key和value，会按照对应的key和value在发送短信时，填充到模板中。 如果是序号占位的服务商的短信模板，这里的参数不需要key, 只需要填写对应的value, 会按照填写的顺序依次填充到模板中。</p><p>参数格式：必须是json类型的字符串</p>
   */
  SmsBYOTemplateExtendParam?: string
  /**
   * <p>短信验证码发送通道类型。</p><p>枚举值：</p><ul><li>template： 自定义短信模板配置，需要配置对应的短信服务商使用<br>腾讯云 · 凭据管理服务托管（keyID(云开发平台-扩展功能-授权管理界面获取， 如果不填会默认创建一个key) + ak/sk）<br>&quot;Config&quot;: {<br>  &quot;SmsBYOType&quot;: &quot;template&quot;,<br>  &quot;SmsProvider&quot;: &quot;tencent&quot;,<br>  &quot;SmsBYOAuthType&quot;: &quot;secret_key&quot;,<br>  &quot;SmsBYOSdkAppId&quot;: &quot;1400000000&quot;,<br>  &quot;SmsBYOSignName&quot;: &quot;签名&quot;,<br>  &quot;SmsBYOTemplateId&quot;: &quot;123456&quot;,<br>  &quot;SmsBYOCredentialKeyId&quot;: &quot;smsLoginKey_tencent_cn&quot;,<br>  &quot;SmsBYOSecretId&quot;: &quot;AKID-xxx&quot;,<br>  &quot;SmsBYOSecretKey&quot;: &quot;sk-xxx&quot;<br>}<br>腾讯云 · CAM 策略授权（仅限同一个uin账号下）<br>&quot;Config&quot;: {<br>  &quot;SmsBYOType&quot;: &quot;template&quot;,<br>  &quot;SmsProvider&quot;: &quot;tencent&quot;,<br>  &quot;SmsBYOAuthType&quot;: &quot;assume_role&quot;,<br>  &quot;SmsBYOSdkAppId&quot;: &quot;1400000000&quot;,<br>  &quot;SmsBYOSignName&quot;: &quot;签名&quot;,<br>  &quot;SmsBYOTemplateId&quot;: &quot;123456&quot;<br>}</li><li>function： 使用云函数作为短信发送通道，需配合 CloudFunction 参数使用</li></ul>
   */
  SmsBYOType?: string
  /**
   * <p>发送验证码的云函数名，当前仅支持 SendVerificationCode。</p><p>函数入参：</p><ul><li>Mobile：字符串（手机号，连续 E.164 格式，如 +8613800000000）</li><li>VerificationCode：字符串（验证码，如 123456）</li></ul><p>函数返回值：</p><ul><li>ErrorCode：int（0 表示成功，非 0 表示失败）</li><li>ErrorMessage：字符串（ErrorCode 非 0 时返回错误信息）</li></ul>
   */
  SmsBYOFunctionName?: string
  /**
   * <p>Google 登录总开关。默认 false。关闭后 /authorize?provider=google 与 signInWithIdToken（google issuer）均不可用</p>
   */
  ExternalGoogleEnabled?: boolean
  /**
   * <p>Google Cloud Console 创建的 OAuth Client ID（通常是 xxx.apps.googleusercontent.com）。</p>
   */
  ExternalGoogleClientId?: string
  /**
   * <p>Google Client Id对应的Client Secret（GOCSPX- 前缀）。</p>
   */
  ExternalGoogleSecret?: string
  /**
   * <p>Google附加的Client ID。<br>在主 Client ID 之外，追加该 provider 可接受的其他 Client ID，用于 id_token 的 aud 校验白名单。仅 grant_type=id_token 登录（原生 SDK 登录）；授权码流程只用主 Client ID。<br>使用场景：<br>Web / iOS / Android 在 Google Cloud Console 是三个独立 OAuth Client，client_id 各不相同。原生端用 Google SDK 登录拿到的 id_token，其 aud 是平台自己的 client_id，不是 Web 端的。不配则报 Unacceptable audience in id_token。</p>
   */
  ExternalGoogleAdditionalClientIds?: string
  /**
   * <p>Google跳过 OIDC id_token 的 nonce 校验。默认 false。仅当第三方端自身不回传 nonce 时才开，开启会削弱重放防护，生产不建议</p>
   */
  ExternalGoogleSkipNonceCheck?: boolean
}

/**
 * ModifyClsTopic请求参数结构体
 */
export interface ModifyClsTopicRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 日志生命周期，单位天，可取值范围1~3600，取值为3640时代表永久保存
   */
  Period?: number
}

/**
 * CreateHTTPServiceRoute请求参数结构体
 */
export interface CreateHTTPServiceRouteRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>域名路由信息</p>
   */
  Domain: HTTPServiceDomainParam
}

/**
 * CreatePlatformEnv请求参数结构体
 */
export interface CreatePlatformEnvRequest {
  /**
   * <p>环境别名</p><p>入参限制：可选字符： 小写字母(a~z)、数字、减号(-) </p><ul><li>不能以 减号(-) 开头或结尾 </li><li>不能有连个连续的 减号(-) </li><li>长度不超过20位</li></ul>
   */
  Alias: string
  /**
   * <p>套餐池标识</p>
   */
  PlatformId: string
  /**
   * <p>幂等键</p>
   */
  ReqKey: string
  /**
   * <p>postgresql可选参数配置，不传默认发货1c2g标准pg</p>
   */
  PGConfig?: PGConfig
}

/**
 * UnbindStorageSource返回参数结构体
 */
export interface UnbindStorageSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Agent 创建云函数镜像配置
 */
export interface AgentRuntimeCodeImageConfig {
  /**
   * 镜像仓库类型，个人版或者企业版：personal/enterprise
   */
  ImageType: string
  /**
   * {domain}/{namespace}/{imageName}:{tag}@{digest}
   */
  ImageUri: string
  /**
   * 用于企业版TCR获取镜像拉取临时凭证，ImageType为"enterprise"时必填
   */
  RegistryId?: string
  /**
   * 容器的启动命令。该参数为可选参数，如果不填写，则默认使用 Dockerfile 中的 Entrypoint。传入规范，填写可运行的指令，例如 python
   */
  Command?: string
  /**
   * 容器的启动参数。该参数为可选参数，如果不填写，则默认使用 Dockerfile 中的 CMD。传入规范，以“空格”作为参数的分割标识，例如 -u app.py
   */
  Args?: string
  /**
   * 镜像加速开关，默认False
   */
  ContainerImageAccelerate?: boolean
}

/**
 * ModifyDatabaseACL请求参数结构体
 */
export interface ModifyDatabaseACLRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 集合名称
   */
  CollectionName: string
  /**
   * 权限标签。包含以下取值：
<li> READONLY：所有用户可读，仅创建者和管理员可写</li>
<li> PRIVATE：仅创建者及管理员可读写</li>
<li> ADMINWRITE：所有用户可读，仅管理员可写</li>
<li> ADMINONLY：仅管理员可读写</li>
   */
  AclTag: string
}

/**
 * DestroyStaticStore请求参数结构体
 */
export interface DestroyStaticStoreRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * cdn域名
   */
  CdnDomain?: string
}

/**
 * 域名归属权验证指引文件验证信息
 */
export interface OwnershipVerificationFileInfo {
  /**
   * <p>归属权校验文件路径</p>
   */
  Path?: string
  /**
   * <p>归属权校验文件内容</p>
   */
  Content?: string
}

/**
 * ModifyAuthUser请求参数结构体
 */
export interface ModifyAuthUserRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>用户UUID</p>
   */
  Id: string
  /**
   * <p>邮箱(可选)</p>
   */
  Email?: string
  /**
   * <p>手机号(可选)</p>
   */
  Phone?: string
  /**
   * <p>密码(可选)</p>
   */
  Password?: string
  /**
   * <p>直接标记邮箱已确认</p>
   */
  EmailConfirm?: boolean
  /**
   * <p>直接标记手机已确认</p>
   */
  PhoneConfirm?: boolean
  /**
   * <p>用户自定义资料。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;username&quot;:&quot;alice&quot;}</p>
   */
  UserMetadata?: string
  /**
   * <p>管理员维度metadata(用户不可改)。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;role&quot;:&quot;admin&quot;}</p>
   */
  AppMetadata?: string
  /**
   * <p>封禁时长：&quot;876000h&quot;=永久封禁；&quot;none&quot;=解封。最大 32 字符。</p>
   */
  BanDuration?: string
}

/**
 * MySql 任务状态
 */
export interface MySQLTaskStatus {
  /**
   * SUCCESS | FAILED | PENDING
   */
  Status?: string
  /**
   * 状态描述
   */
  StatusDesc?: string
}

/**
 * DescribePlatformEnvUsage返回参数结构体
 */
export interface DescribePlatformEnvUsageResponse {
  /**
   * <p>资源用量信息</p>
   */
  Resources?: Array<PlatformResUsageItem>
  /**
   * <p>资源点</p>
   */
  TotalCredits?: number
  /**
   * <p>资源点取整倍数</p>
   */
  CreditsScale?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云开发新套餐详情
 */
export interface BaasPackageInfo {
  /**
   * DAU产品套餐ID
   */
  PackageName?: string
  /**
   * DAU套餐中文名称
   */
  PackageTitle?: string
  /**
   * 套餐分组
   */
  GroupName?: string
  /**
   * 套餐分组中文名
   */
  GroupTitle?: string
  /**
   * json格式化计费标签，例如：
{"pid":2, "cids":{"create": 2, "renew": 2, "modify": 2}, "productCode":"p_tcb_mp", "subProductCode":"sp_tcb_mp_cloudbase_dau"}
   */
  BillTags?: string
  /**
   * json格式化用户资源限制，例如：
{"Qps":1000,"InvokeNum":{"TimeUnit":"m", "Unit":"万次", "MaxSize": 100},"Capacity":{"TimeUnit":"m", "Unit":"GB", "MaxSize": 100}, "Cdn":{"Flux":{"TimeUnit":"m", "Unit":"GB", "MaxSize": 100}, "BackFlux":{"TimeUnit":"m", "Unit":"GB", "MaxSize": 100}},"Scf":{"Concurrency":1000,"OutFlux":{"TimeUnit":"m", "Unit":"GB", "MaxSize": 100},"MemoryUse":{"TimeUnit":"m", "Unit":"WGBS", "MaxSize": 100000}}}
   */
  ResourceLimit?: string
  /**
   * json格式化高级限制，例如：
{"CMSEnable":false,"ProvisionedConcurrencyMem":512000, "PictureProcessing":false, "SecurityAudit":false, "RealTimePush":false, "TemplateMessageBatchPush":false, "Payment":false}
   */
  AdvanceLimit?: string
  /**
   * 套餐描述
   */
  PackageDescription?: string
  /**
   * 是否对外展示
   */
  IsExternal?: boolean
}

/**
 * DescribeHTTPServiceRoute返回参数结构体
 */
export interface DescribeHTTPServiceRouteResponse {
  /**
   * 域名路由信息列表
   */
  Domains?: Array<HTTPServiceDomain>
  /**
   * 自定义接入的源站域名（HTTPService接入层域名）
   */
  OriginDomain?: string
  /**
   * 域名总数，分页查询使用总数判断是否已经拉取到所有数据
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFunction请求参数结构体
 */
export interface GetFunctionRequest {
  /**
   * <p>环境Id</p>
   */
  EnvId: string
  /**
   * <p>函数名</p>
   */
  FunctionName?: string
  /**
   * <p>函数的版本</p>
   */
  Qualifier?: string
  /**
   * <p>环境</p>
   */
  Namespace?: string
  /**
   * <p>是否返回代码</p>
   */
  ShowCode?: string
}

/**
 * ModifyPlatformEnv返回参数结构体
 */
export interface ModifyPlatformEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunCommands返回参数结构体
 */
export interface RunCommandsResponse {
  /**
   * 返回结果，返回结果为一个json字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义saml身份源配置
 */
export interface CustomSamlProvider {
  /**
   * <p>IdP 断言里的属性 → 本地用户元数据的映射规则。<br>注意：未配置时，返回里没有这个键——此时登录后用户拿不到任何属性，只有 NameID 作为标识（通常表现为没有邮箱/姓名）。</p>
   */
  AttributeMapping?: string
  /**
   * <p>从 IdP 元数据里解析出的 entityID，是 IdP 在全球唯一的身份标识，SP 用它校验收到的断言确实来自该 IdP（签发者校验），也用于标识元数据归属。<br>注意：修改 metadata 时 EntityID 必须和已注册的一致，否则会校验不通过报错。</p>
   */
  EntityId?: string
  /**
   * <p>IdP 的 SAML 元数据 XML 落库内容，里面包含 SSO 跳转地址（SingleSignOnService）、绑定方式（HTTP-POST/HTTP-Redirect）、签名证书（X509Certificate）等，是每次登录发断言验证的实际依据。</p><p>场景与注意：<br>用 MetadataUrl 创建时，服务端会拉取并存成 MetadataXml，所以返回里两个都有值；<br>只传 XML 不传 URL 的场景有过期风险：IdP 证书过期前必须人工重新上传 XML，否则登录会失败。</p>
   */
  MetadataXml?: string
  /**
   * <p>SP 发 AuthnRequest 时要求的 NameIDPolicy.Format，决定 IdP 用什么形式返回用户主体标识。<br>示例值：<br>不传，运行时按 SP 默认的 persistent 处理；<br>urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress — 主体即邮箱（会被转小写并回填 email）；<br>urn:oasis:names:tc:SAML:2.0:nameid-format:persistent — 稳定不透明 ID（如 UUID）；<br>urn:oasis:names:tc:SAML:2.0:nameid-format:transient — 每次都变（不要用于生产，无法识别用户）；<br>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified — 由 IdP 决定；</p>
   */
  NameIdFormat?: string
  /**
   * <p>IdP 元数据的 HTTPS 来源地址，是「自维护」选项。<br>场景与优势：登录时（ACS 阶段）若判定元数据已陈旧（IsSAMLMetadataStale），服务端会自动重新拉取并更新 MetadataXml——IdP 轮换证书时无需人工介入。</p>
   */
  MetadataUrl?: string
}

/**
 * RunSql返回参数结构体
 */
export interface RunSqlResponse {
  /**
   * 查询结果行，每个元素为 JSON 字符串
   */
  Items?: Array<string>
  /**
   * 列元数据信息，每个元素为 JSON 字符串，字段包含 `name/databaseType/nullable/length/precision/scale`
   */
  Infos?: Array<string>
  /**
   * 受影响的行数（INSERT/UPDATE/DELETE 等语句）
   */
  RowsAffected?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RenewEnv返回参数结构体
 */
export interface RenewEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateFunctionCode请求参数结构体
 */
export interface UpdateFunctionCodeRequest {
  /**
   * <p>创建的函数名称</p>
   */
  FunctionName: string
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>函数处理方法名称</p>
   */
  Handler?: string
  /**
   * <p>函数所属命名空间</p>
   */
  Namespace?: string
  /**
   * <p>在线依赖安装</p>
   */
  InstallDependency?: string
  /**
   * <p>在更新时是否同步发布新版本，默认为：FALSE，不发布 示例值：FALSE</p>
   */
  Publish?: string
  /**
   * <p>包含函数代码文件的zip格式文件</p>
   */
  Code?: CodeReq
  /**
   * <p>代码来源方式，支持 ZipFile, Cos, Inline 之一 示例值：Cos</p>
   */
  CodeSource?: string
}

/**
 * CreateAuthDomain返回参数结构体
 */
export interface CreateAuthDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 状态原因描述
 */
export interface StatusReason {
  /**
   * <p>错误码</p>
   */
  ErrorCode?: string
  /**
   * <p>错误描述</p>
   */
  ErrorMessage?: string
}

/**
 * 部署服务信息
 */
export interface CloudAppServiceItem {
  /**
   * <p>服务名</p>
   */
  ServiceName?: string
  /**
   * <p>框架名</p>
   */
  Framework?: string
  /**
   * <p>域名</p>
   */
  Domain?: string
  /**
   * <p>应用路径</p>
   */
  AppPath?: string
  /**
   * <p>服务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最新版本名</p>
   */
  LatestVersionName?: string
  /**
   * <p>最新版本状态</p>
   */
  LatestStatus?: string
  /**
   * <p>最新版本构建时间</p>
   */
  LatestBuildTime?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>构建配置</p>
   */
  BuildConfig?: string
  /**
   * <p>当前流量版本</p>
   */
  CurrentVersion?: string
}

/**
 * DestroyMySQL返回参数结构体
 */
export interface DestroyMySQLResponse {
  /**
   * 销毁结果
   */
  Data?: DestroyMySQLResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyProvider返回参数结构体
 */
export interface ModifyProviderResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAIModel返回参数结构体
 */
export interface CreateAIModelResponse {
  /**
   * <p>创建数量</p>
   */
  Count?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAuthConfig请求参数结构体
 */
export interface ModifyAuthConfigRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>认证配置对象(扁平PascalCase键,PATCH语义)。字段详见 AuthConfig 数据结构。</p>
   */
  Config: AuthConfig
}

/**
 * 邮件模板配置
 */
export interface EmailTemplateConfig {
  /**
   * <p>注册登录模板</p><p>入参限制：模板中必须包含{{.VerificationCode}}变量，用于邮件中验证码的展示，可选变量有{{.Usage}}、{{.ExpireMinutes}}、{{.Email}}。邮件模板中禁止包含 script、javascript、onclick、onload、iframe、link 标签及 CSS expression、CSS url() 等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegisterSignIn?: LocalizedTemplate
  /**
   * <p>默认模板</p><p>入参限制：模板中必须包含{{.VerificationCode}}变量，用于邮件中验证码的展示，可选变量有{{.Usage}}、{{.ExpireMinutes}}、{{.Email}}。邮件模板中禁止包含 script、javascript、onclick、onload、iframe、link 标签及 CSS expression、CSS url() 等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultTpl?: LocalizedTemplate
}

/**
 * DeleteUsers返回参数结构体
 */
export interface DeleteUsersResponse {
  /**
   * 删除用户结果
   */
  Data?: DeleteUsersResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLoginConfig返回参数结构体
 */
export interface DescribeLoginConfigResponse {
  /**
   * 是否开启邮箱登录方式。true 表示已开启，允许用户使用邮箱和密码进行登录；false 表示已关闭。
   */
  EmailLogin?: boolean
  /**
   * 是否开启匿名登录方式。true 表示已开启，允许用户无需注册即可以匿名身份登录；false 表示已关闭。
   */
  AnonymousLogin?: boolean
  /**
   * 是否开启用户名密码登录方式。true 表示已开启，允许用户使用用户名和密码进行登录；false 表示已关闭。
   */
  UserNameLogin?: boolean
  /**
   * 短信验证码发送配置，包含短信发送通道类型、自定义 APIs 数据源、调用方法及每日发送限额等信息。
   */
  SmsVerificationConfig?: VerificationConfig
  /**
   * 是否开启手机号短信登录方式。true 表示已开启，允许用户使用手机号和短信验证码进行登录和注册；false 表示已关闭。
   */
  PhoneNumberLogin?: boolean
  /**
   * MFA 多因子认证登录配置，包含 MFA 开关及各验证方式（短信、邮箱、TOTP、强制绑定手机号）的启用状态。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MfaConfig?: MFALoginConfig
  /**
   * 密码修改策略配置，包含首次登录强制修改密码开关及定期修改密码策略（周期和时间单位）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PwdUpdateStrategy?: PasswordUpdateLoginConfig
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteApiKey请求参数结构体
 */
export interface DeleteApiKeyRequest {
  /**
   * 环境 ID，用于标识该密钥归属的云开发环境，不同环境之间的数据相互隔离
   */
  EnvId: string
  /**
   * 密钥的唯一标识符，用于精确定位指定的 API 密钥。可通过查询密钥列表接口获取
   */
  KeyId: string
}

/**
 * ModifyProvider请求参数结构体
 */
export interface ModifyProviderRequest {
  /**
   * <p>云开发环境 ID，用于唯一标识当前操作所属的云开发环境。</p>
   */
  EnvId: string
  /**
   * <p>身份源的唯一标识符，用于指定需要修改的目标身份源。格式要求：2~32 位，仅支持小写英文字母和数字，不可包含空格或特殊字符。例如：github、google。</p>
   */
  Id: string
  /**
   * <p>身份源的显示名称，支持国际化多语言配置。用户在登录页面看到的身份源名称将使用该字段，建议根据实际业务场景填写易于识别的名称，例如：GitHub、Google 等。</p>
   */
  Name?: LocalizedMessage
  /**
   * <p>身份源图标的访问地址，将展示在登录页的身份源按钮上。建议使用 64×64 像素的 SVG 格式图片以保证清晰度，支持 HTTP/HTTPS 公网可访问的图片链接。</p>
   */
  Picture?: string
  /**
   * <p>身份源对应的官方主页地址。该信息将在用户查看自己的第三方账号绑定列表时展示，帮助用户识别已绑定的身份源来源。例如 GitHub 身份源可填写：https://github.com。</p>
   */
  Homepage?: string
  /**
   * <p>身份源协议类型，决定该身份源使用何种认证协议与第三方平台对接。可选值：<br>OAUTH：标准 OAuth 2.0 协议<br>OIDC：OpenID Connect 协议<br>SAML：SAML 2.0 协议<br>WX_MICRO_APP：微信小程序登录<br>WX_QRCODE_MICRO_APP：微信小程序扫码登录<br>WX_CLOUDBASE_MICRO_APP：云开发托管小程序登录<br>WX_MP：微信公众号网页授权登录<br>WX_OPEN：微信开放平台扫码登录<br>WX_WORK_INTERNAL：企业微信自建应用登录<br>WX_WORK_AGENT：企业微信代开发应用登录<br>WX_WORK_THIRD_PARTY：企业微信第三方应用登录<br>WX_WORK_THIRD_PARTY_ASSOCIATION：企业微信第三方应用关联登录<br>CUSTOM：自定义登录<br>EMAIL：邮箱登录</p>
   */
  ProviderType?: string
  /**
   * <p>身份认证源协议连接配置，包含与第三方平台对接所需的核心参数，如 ClientId、ClientSecret、授权端点、Token 端点、回调地址、Scope、SAML Metadata、请求和响应参数映射等。不同 ProviderType 对应不同的配置项要求。注意：CUSTOM 和 EMAIL 类型的身份源，其存储后端类型（StorageDb）不可修改。</p>
   */
  Config?: ProviderConfig
  /**
   * <p>是否开启透传登录模式。可选值：TRUE（开启）、FALSE（关闭，默认值）。开启后，平台不会持久化存储用户数据，仅将第三方身份源返回的用户信息透传给业务方，适用于不希望平台留存用户数据的场景。注意：开启透传模式时，ReuseUserId 将被强制设为 TRUE，AutoSignUpWithProviderUser 将被强制设为 FALSE。</p>
   */
  TransparentMode?: string
  /**
   * <p>身份源的启用状态。可选值：TRUE（启用，用户可通过该身份源登录）、FALSE（禁用，登录入口将被隐藏，已有绑定关系不受影响）、UNSPECIFIED（默认为 TRUE）。</p>
   */
  On?: string
  /**
   * <p>身份源的详细描述信息，支持国际化多语言配置。可用于向用户说明该身份源的用途或使用场景，例如：谷歌授权登录。</p>
   */
  Description?: LocalizedMessage
  /**
   * <p>是否直接复用第三方身份源的用户 ID 作为平台用户 ID。可选值：TRUE（开启，返回的用户 ID 将直接使用第三方身份源的用户 ID，适用于已有用户体系迁移场景）、FALSE（关闭，由平台生成独立用户 ID）、UNSPECIFIED（默认为 FALSE，但当 TransparentMode 为 TRUE 时将被强制设为 TRUE）。注意：开启后需确保第三方用户 ID 的全局唯一性，避免 ID 冲突。</p>
   */
  ReuseUserId?: string
  /**
   * <p>邮箱身份源的专项配置，包含邮件服务商、发件人地址、SMTP 配置等参数，用于支持通过邮箱验证码或邮箱密码方式进行身份认证。仅当身份源 ID 为 email 时有效。若该身份源不存在，系统将自动创建一个默认关闭的邮箱身份源。</p>
   */
  EmailConfig?: EmailProviderConfig
  /**
   * <p>是否开启邮箱自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认为 FALSE）。开启后，若第三方身份源返回的邮箱与系统中已有用户的邮箱一致，则自动将该第三方账号与已有用户关联并完成登录，无需用户手动绑定。</p>
   */
  AutoSignInWhenEmailMatch?: string
  /**
   * <p>是否开启手机号自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认行为等同 TRUE）。开启后，若第三方身份源返回的手机号与系统中已有用户的手机号一致，则自动将该第三方账号与已有用户关联并完成登录，无需用户手动绑定。注意：该字段默认行为（UNSPECIFIED）与 AutoSignInWhenEmailMatch 不同，手机号匹配在未显式关闭时默认生效。</p>
   */
  AutoSignInWhenPhoneNumberMatch?: string
}

/**
 * DescribeAuthConfig请求参数结构体
 */
export interface DescribeAuthConfigRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
}

/**
 * 环境信息
 */
export interface EnvInfo {
  /**
   * <p>账户下该环境唯一标识</p>
   */
  EnvId?: string
  /**
   * <p>环境来源。包含以下取值：</p><li>miniapp：微信小程序</li><li>qcloud ：腾讯云</li>
   */
  Source?: string
  /**
   * <p>环境别名，要以a-z开头，不能包含 a-zA-z0-9- 以外的字符</p>
   */
  Alias?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最后修改时间</p>
   */
  UpdateTime?: string
  /**
   * <p>环境状态。包含以下取值：</p><li>NORMAL：正常可用</li><li>UNAVAILABLE：服务不可用，可能是尚未初始化或者初始化过程中</li>
   */
  Status?: string
  /**
   * <p>数据库列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Databases?: Array<DatabasesInfo>
  /**
   * <p>存储列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Storages?: Array<StorageInfo>
  /**
   * <p>函数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Functions?: Array<FunctionInfo>
  /**
   * <p>tcb产品套餐ID，参考DescribePackages接口的返回值。</p>
   */
  PackageId?: string
  /**
   * <p>套餐中文名称，参考DescribePackages接口的返回值。</p>
   */
  PackageName?: string
  /**
   * <p>云日志服务列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogServices?: Array<LogServiceInfo>
  /**
   * <p>静态资源信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StaticStorages?: Array<StaticStorageInfo>
  /**
   * <p>是否到期自动降为免费版</p>
   */
  IsAutoDegrade?: boolean
  /**
   * <p>环境渠道</p>
   */
  EnvChannel?: string
  /**
   * <p>支付方式。包含以下取值：</p><li> prepayment：预付费</li><li> postpaid：后付费</li>
   */
  PayMode?: string
  /**
   * <p>是否为默认环境</p>
   */
  IsDefault?: boolean
  /**
   * <p>环境所属地域</p>
   */
  Region?: string
  /**
   * <p>环境标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>自定义日志服务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CustomLogServices?: Array<ClsInfo>
  /**
   * <p>环境类型：baas, run, hoting, weda</p>
   */
  EnvType?: string
  /**
   * <p>是否是dau新套餐</p>
   */
  IsDauPackage?: boolean
  /**
   * <p>套餐类型:空\baas\tcbr</p>
   */
  PackageType?: string
  /**
   * <p>架构类型</p>
   */
  ArchitectureType?: string
  /**
   * <p>回收标志，默认为空</p>
   */
  Recycle?: string
  /**
   * <p>环境meta信息列表</p>
   */
  Meta?: Array<KVPair>
  /**
   * <p>pg信息</p>
   */
  PostgreSQL?: Array<PostgreSQLInfo>
  /**
   * <p>平台版套餐id</p>
   */
  PlatformId?: string
}

/**
 * DescribeCloudAppVersion返回参数结构体
 */
export interface DescribeCloudAppVersionResponse {
  /**
   * <p>构建类型</p>
   */
  BuildType?: string
  /**
   * <p>构建Id</p>
   */
  BuildId?: string
  /**
   * <p>构建状态</p>
   */
  Status?: string
  /**
   * <p>框架</p>
   */
  Framework?: string
  /**
   * <p>静态托管配置信息</p>
   */
  StaticConfig?: StaticConfig
  /**
   * <p>构建时间</p>
   */
  BuildTime?: string
  /**
   * <p>[]BuildStepStatus 的 JSON 序列化</p>
   */
  Steps?: Array<BuildStepStatus>
  /**
   * <p>服务版本快照</p>
   */
  Snapshot?: string
  /**
   * <p>服务版本流量比例</p>
   */
  TrafficPercent?: number
  /**
   * <p>服务版本域名</p>
   */
  VersionDomain?: string
  /**
   * <p>服务管理资源列表</p>
   */
  Resources?: Array<CloudAppResourceItem>
  /**
   * <p>[]ArtifactInfo 的 JSON 序列化</p>
   */
  Artifacts?: Array<BuildArtifactInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteTable返回参数结构体
 */
export interface DeleteTableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 套餐信息
 */
export interface PlanInfo {
  /**
   * <p>套餐标识</p>
   */
  PackageId?: string
  /**
   * <p>套餐中文名称</p>
   */
  PackageTitle?: string
  /**
   * <p>套餐描述</p>
   */
  PackageDescription?: string
  /**
   * <p>单位原价</p>
   */
  UnitPrice?: string
  /**
   * <p>套餐类型</p>
   */
  PackageType?: string
  /**
   * <p>json格式化用户资源限制</p>
   */
  ResourceLimit?: string
}

/**
 * DescribeCustomAuthProviders请求参数结构体
 */
export interface DescribeCustomAuthProvidersRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>身份源类型。SAML / CAS 时必须带 Type。最大 256 字符。</p><p>枚举值：</p><ul><li>oauth2： 删除oauth类型的身份源</li><li>oidc： 删除oidc类型的身份源</li><li>cas： 删除cas类型的身份源</li><li>saml： 删除saml类型的身份源</li></ul>
   */
  Type?: string
}

/**
 * DestroyMySQL请求参数结构体
 */
export interface DestroyMySQLRequest {
  /**
   * 云开发环境ID
   */
  EnvId: string
}

/**
 * 云函数短信通道配置。适用于第三方短信服务商场景：用户在环境下部署名为 SendVerificationCode 的云函数，平台在发送验证码时调用该函数，函数体内由用户自行调用任意短信服务商 SDK 完成下发。
 */
export interface SMSCloudFunctionConfig {
  /**
   * <p>发送验证码的云函数名，当前仅支持 SendVerificationCode。</p><p>函数入参：</p><ul><li>Mobile：字符串（手机号，连续 E.164 格式，如 +8613800000000）</li><li>VerificationCode：字符串（验证码，如 123456）</li></ul><p>函数返回值：</p><ul><li>ErrorCode：int（0 表示成功，非 0 表示失败）</li><li>ErrorMessage：字符串（ErrorCode 非 0 时返回错误信息）</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FunctionName: string
}

/**
 * 资源用量明细结构
 */
export interface ValueDetail {
  /**
   * <p>时间</p>
   */
  CalcTime?: string
  /**
   * <p>原始资源用量</p>
   */
  RawValue?: number
  /**
   * <p>资源点用量</p>
   */
  CreditsValue?: number
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
}

/**
 * CreateAuthDomain请求参数结构体
 */
export interface CreateAuthDomainRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 安全域名
   */
  Domains: Array<string>
}

/**
 * DescribeBillingInfo请求参数结构体
 */
export interface DescribeBillingInfoRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId?: string
  /**
   * <p>环境列表，当环境列表不为空时，查询的环境以该参数为准</p>
   */
  EnvIds?: Array<string>
  /**
   * <p>每页条数（用于拉取列表时分页）</p>
   */
  Limit?: number
  /**
   * <p>偏移</p>
   */
  Offset?: number
}

/**
 * CreateHostingDomain返回参数结构体
 */
export interface CreateHostingDomainResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFunction请求参数结构体
 */
export interface CreateFunctionRequest {
  /**
   * <p>创建的函数名称</p>
   */
  FunctionName: string
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>函数处理方法名称</p>
   */
  Handler?: string
  /**
   * <p>函数运行时内存大小</p>
   */
  MemorySize?: number
  /**
   * <p>函数最长执行时间</p>
   */
  Timeout?: number
  /**
   * <p>此参数公司内部展示。是否使用GPU进行计算</p>
   */
  UseGpu?: string
  /**
   * <p>在线依赖安装</p>
   */
  InstallDependency?: string
  /**
   * <p>此参数公司内部展示。用于小程序，GPU集群，不对外</p>
   */
  Stamp?: string
  /**
   * <p>函数绑定的角色</p>
   */
  Role?: string
  /**
   * <p>函数描述</p>
   */
  Description?: string
  /**
   * <p>函数运行环境</p>
   */
  Runtime?: string
  /**
   * <p>函数日志投递到的CLS TopicID</p>
   */
  ClsTopicId?: string
  /**
   * <p>函数日志投递到的CLS LogsetID</p>
   */
  ClsLogsetId?: string
  /**
   * <p>包含函数代码文件的zip格式文件</p>
   */
  Code?: CodeReq
  /**
   * <p>云函数配置项</p>
   */
  PrivateConfig?: PrivateConfig
  /**
   * <p>函数类型，默认值为Event，创建触发器函数请填写Event，创建HTTP函数级服务请填写HTTP</p>
   */
  Type?: string
  /**
   * <p>HTTP函数支持的访问协议。当前支持WebSockets协议，值为WS</p>
   */
  ProtocolType?: string
  /**
   * <p>环境变量</p>
   */
  Environment?: FunctionEnvironment
  /**
   * <p>单实例多并发配置。只支持Web函数。</p>
   */
  InstanceConcurrencyConfig?: InstanceConcurrencyConfig
  /**
   * <p>函数初始化超时时间，默认 65s，镜像部署函数默认 90s。</p>
   */
  InitTimeout?: number
  /**
   * <p>HTTP函数配置ProtocolType访问协议，当前协议可配置的参数</p>
   */
  ProtocolParams?: ProtocolParams
  /**
   * <p>代码来源，支持ZipFile, Cos, Demo 其中之一</p>
   */
  CodeSource?: string
  /**
   * <p>函数的私有网络配置</p><p>云函数绑定 VPC 会消耗 HAVIP，每个私有网络、子网与安全组组合消耗 1 个 HAVIP，每个账号默认允许创建 10 个 HAVIP，即可绑定 10 个 VPC。详见 <a href="https://cloud.tencent.com/document/product/215/36691">HAVIP 概述</a> 与 <a href="https://cloud.tencent.com/document/product/215/36692">HAVIP 限制说明</a>。</p>
   */
  VpcConfig?: FunctionVpcConfig
  /**
   * <p>函数要关联的Layer版本列表，Layer会按照在列表中顺序依次覆盖。</p>
   */
  Layers?: Array<FunctionLayer>
  /**
   * <p>死信队列参数</p>
   */
  DeadLetterConfig?: DeadLetterConfig
  /**
   * <p>公网访问配置</p>
   */
  PublicNetConfig?: FunctionPublicNetConfig
  /**
   * <p>文件系统配置参数，用于云函数挂载文件系统</p>
   */
  CfsConfig?: CfsConfig
  /**
   * <p>是否开启异步属性，TRUE 为开启，FALSE为关闭</p>
   */
  AsyncRunEnable?: string
  /**
   * <p>是否开启事件追踪，TRUE 为开启，FALSE为关闭</p>
   */
  TraceEnable?: string
  /**
   * <p>是否自动创建cls主题，TRUE 为开启，FALSE为关闭</p>
   */
  AutoCreateClsTopic?: string
  /**
   * <p>是否自动创建cls索引，TRUE 为开启，FALSE为关闭</p>
   */
  AutoDeployClsTopicIndex?: string
  /**
   * <p>是否开启Dns缓存能力。只支持EVENT函数。默认为FALSE，TRUE 为开启，FALSE为关闭</p>
   */
  DnsCache?: string
  /**
   * <p>内网访问配置</p>
   */
  IntranetConfig?: IntranetConfigIn
  /**
   * <p>EipConfig固定ip配置</p>
   */
  EipConfig?: FunctionEipConfigFixed
}

/**
 * 环境变量字段引用配置，用于通过字段路径引用环境级 Secret。
 */
export interface VariableFieldRef {
  /**
   * <p>引用的环境级 Secret 字段路径。</p><p>参数格式：cloudbase.env.secrets.&lt;NAME&gt;，例如 cloudbase.env.secrets.DB_PASSWORD。</p><p>入参限制：Secret 名称 &lt;NAME&gt; 长度为 2~64 字节，须以大写字母开头，仅支持大写字母、数字与下划线（正则 ^[A-Z][A-Z0-9_]{1,63}$），不支持多级子路径或通配符。</p>
   */
  FieldPath?: string
  /**
   * <p>是否为可选引用。false 表示必需引用，创建或更新函数时校验目标 Secret 必须存在；true 表示可选引用，写入时不校验存在性，运行期目标 Secret 不存在时跳过注入。</p><p>默认值：false</p><p>未指定 FieldPath 时不允许将 Optional 设为 true。</p>
   */
  Optional?: boolean
}

/**
 * CreateStaticStore返回参数结构体
 */
export interface CreateStaticStoreResponse {
  /**
   * 创建静态资源结果(succ/fail)
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudApp请求参数结构体
 */
export interface DeleteCloudAppRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 部署类型
   */
  DeployType: string
  /**
   * 服务名
   */
  ServiceName: string
}

/**
 * 步骤构建执行状态
 */
export interface BuildStepStatus {
  /**
   * <p>构建步骤名称</p>
   */
  Name?: string
  /**
   * <p>构建状态</p>
   */
  Status?: string
  /**
   * <p>构建耗时</p>
   */
  Duration?: string
}

/**
 * ModifyLoginConfig请求参数结构体
 */
export interface ModifyLoginConfigRequest {
  /**
   * <p>环境 ID，用于指定需要修改登录策略的云开发环境。</p>
   */
  EnvId: string
  /**
   * <p>手机号短信登录开关。设置为 true 开启手机号短信登录，允许用户使用手机号和短信验证码进行登录和注册；设置为 false 关闭手机号短信登录。</p>
   */
  PhoneNumberLogin: boolean
  /**
   * <p>邮箱登录开关。设置为 true 开启邮箱登录，允许用户使用邮箱和密码进行登录和注册；设置为 false 关闭邮箱登录。</p>
   */
  EmailLogin: boolean
  /**
   * <p>用户名密码登录开关。设置为 true 开启用户名密码登录，允许用户使用用户名和密码进行登录和注册；设置为 false 关闭用户名密码登录。</p>
   */
  UserNameLogin: boolean
  /**
   * <p>匿名登录开关。设置为 true 开启匿名登录，允许用户无需注册即可以匿名身份访问应用；设置为 false 关闭匿名登录。</p>
   */
  AnonymousLogin: boolean
  /**
   * <p>短信验证码发送配置，用于设置短信验证码的发送通道类型和日发送限额。不传则不修改当前配置。</p>
   */
  SmsVerificationConfig?: VerificationConfig
  /**
   * <p>MFA 多因子认证登录配置，用于设置多因子认证开关及验证方式（短信、邮箱、TOTP、强制绑定手机号）。不传则不修改当前配置。</p>
   */
  MfaConfig?: MFALoginConfig
  /**
   * <p>密码更新策略配置，用于设置首次登录强制修改密码和定期强制修改密码策略。不传则不修改当前配置。</p>
   */
  PwdUpdateStrategy?: PasswordUpdateLoginConfig
}

/**
 * PushPGUserMigrations请求参数结构体
 */
export interface PushPGUserMigrationsRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>结构化 SQL migration 列表；每项包含 Query SQL 内容</p>
   */
  Migrations: Array<MigrationInput>
  /**
   * <p>等待获取数据库锁的最长时间</p><p>单位：毫秒</p><p>默认值：5000</p>
   */
  LockTimeoutMs?: number
  /**
   * <p>单条 SQL 执行最长时间，超过后由 PostgreSQL 取消该语句</p><p>单位：毫秒</p><p>默认值：300000</p>
   */
  StatementTimeoutMs?: number
  /**
   * <p>标记请求来源</p><p>deprecated</p>
   */
  Source?: string
  /**
   * <p>为true时允许 out-of-order local migrations</p><p>默认值：false</p>
   */
  IncludeAll?: boolean
}

/**
 * 安全网关自定义日志配置
 */
export interface CustomLogConfig {
  /**
   * 是否需要请求体
   */
  NeedReqBodyLog?: boolean
  /**
   * 是否需要请求头
   */
  NeedReqHeaderLog?: boolean
  /**
   * 是否需要回包体
   */
  NeedRspBodyLog?: boolean
  /**
   * 是否需要回包头部信息
   */
  NeedRspHeaderLog?: boolean
  /**
   * cls set信息
   */
  LogSetId?: string
  /**
   * cls topicId
   */
  LogTopicId?: string
}

/**
 * DescribeApiKeyList请求参数结构体
 */
export interface DescribeApiKeyListRequest {
  /**
   * 环境 ID，用于标识该密钥归属的云开发环境，不同环境之间的数据相互隔离
   */
  EnvId: string
  /**
   * 分页查询的页码，从 1 开始。与 PageSize 配合使用，不传则默认返回第 1 页
   */
  PageNumber?: number
  /**
   * 分页查询每页返回的记录条数。与 PageNumber 配合使用，不传则使用系统默认值
   */
  PageSize?: number
  /**
   * 密钥类型过滤条件。可选值：api_key（服务端调用使用的 API 密钥，具有完整权限）、publish_key（客户端使用的公开密钥，权限受限）密钥类型过滤条件。不传默认值为api_key
   */
  KeyType?: string
}

/**
 * CreateCustomAuthProvider请求参数结构体
 */
export interface CreateCustomAuthProviderRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>身份源类型，创建后不可改。最大 256 字符。</p><p>枚举值：</p><ul><li>oauth2： oauth2类型</li><li>oidc： oidc类型</li><li>saml： saml类型</li><li>cas： cas类型</li></ul>
   */
  ProviderType: string
  /**
   * <p>Provider标识，oautha2或者oidc类型必须以custom:开头。最大 128 字符。<br>SAML 创建时建议始终传 Identifier，如果不传，删除SAML类型只能拿 Id（UUID）去删，如果SAMLIdentifier这样响应有、回传可删，形成闭环。</p>
   */
  Identifier: string
  /**
   * <p>展示名。最大 128 字符。</p>
   */
  Name?: string
  /**
   * <p>OAuth client id</p>
   */
  ClientId?: string
  /**
   * <p>OAuth client secret(明文传入，服务端加密落库；响应中永不出现)。最大 512 字符。</p>
   */
  ClientSecret?: string
  /**
   * <p>OIDC多audience。最多支持 100 个。</p>
   */
  AcceptableClientIds?: Array<string>
  /**
   * <p>请求scope</p>
   */
  Scopes?: Array<string>
  /**
   * <p>用户属性映射规则。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;email&quot;:&quot;$.email&quot;}</p>
   */
  AttributeMapping?: string
  /**
   * <p>把指定 claim 透传进 JWT 的 custom_claims，供 RLS 策略使用</p>
   */
  CustomClaimsAllowList?: Array<string>
  /**
   * <p>额外授权查询参数。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;prompt&quot;:&quot;consent&quot;}</p>
   */
  AuthorizationParams?: string
  /**
   * <p>启停开关</p>
   */
  Enabled?: boolean
  /**
   * <p>允许不返回email</p>
   */
  EmailOptional?: boolean
  /**
   * <p>OIDC Issuer(仅oidc)。最大 512 字符。</p>
   */
  Issuer?: string
  /**
   * <p>OIDC Discovery URL(仅oidc)。最大 1024 字符。</p>
   */
  DiscoveryUrl?: string
  /**
   * <p>跳过nonce校验(仅oidc)</p>
   */
  SkipNonceCheck?: boolean
  /**
   * <p>授权端点(仅oauth2)。最大 1024 字符。</p>
   */
  AuthorizationUrl?: string
  /**
   * <p>Token端点(仅oauth2)</p>
   */
  TokenUrl?: string
  /**
   * <p>用户信息查询端点</p>
   */
  UserInfoUrl?: string
  /**
   * <p>JWKS URI(仅oauth2)。最大 1024 字符。</p>
   */
  JwksUri?: string
  /**
   * <p>IdP 在内网/无发布地址，管理员从 IdP 控制台导出 XML 粘贴</p>
   */
  MetadataXml?: string
  /**
   * <p>IdP 有公网可达的元数据发布地址（Okta、Entra ID、Keycloak 都有），证书轮换时无需人工更新</p>
   */
  MetadataUrl?: string
  /**
   * <p>控制 SP 发起认证请求时 AuthnRequest.NameIDPolicy.Format 的值，即「要求 IdP 用什么形式标识用户」。影响登录后拿到的用户 ID 形态。</p><p>枚举值：</p><ul><li>不传： 用户ID以SP 元数据声明 persistent，大多数 IdP，可以获取到稳定不透明 ID（如 UUID）。</li><li>urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress： 用户 ID 即邮箱（会转小写，同时回填 email），IdP 用邮箱做主体，或你希望 SAML 用户与邮箱账户打通。</li><li>urn:oasis:names:tc:SAML:2.0:nameid-format:persistent： 显式要求持久 ID，某些 IdP 要求显式声明。</li><li>urn:oasis:names:tc:SAML:2.0:nameid-format:transient： 每次断言都变的临时 ID，基本别用：无法识别同一用户（代码注释明确说它不能用于标识用户）。</li><li>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified： SP不指定，由 IdP 决定，IdP 不接受任何 format 要求时的兜底。</li></ul>
   */
  NameIdFormat?: string
  /**
   * <p>可选，CAS 专属，ProviderType=cas 时生效。CAS IdP serviceValidate 响应中用户名属性的取值键，即从认证成功报文里提取用户唯一标识的字段名。未配置时数据面按 “user”取值。支持点路径下钻嵌套结构，如 attributes.uid</p><p>默认值：user</p>
   */
  NameAttribute?: string
}

/**
 * 本类型用于UpdateTable接口中描述待创建索引信息
 */
export interface MgoIndexKeys {
  /**
   * 无
   */
  Name?: string
  /**
   * 无
   */
  Direction?: string
}

/**
 * DescribeStaticStore请求参数结构体
 */
export interface DescribeStaticStoreRequest {
  /**
   * 环境ID
   */
  EnvId: string
}

/**
 * AssumeRoleForAllocatedEnv返回参数结构体
 */
export interface AssumeRoleForAllocatedEnvResponse {
  /**
   * <p>SecretId</p>
   */
  SecretId?: string
  /**
   * <p>SecretKey</p>
   */
  SecretKey?: string
  /**
   * <p>Token值</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Token?: string
  /**
   * <p>过期时间戳</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpiredTime?: number
  /**
   * <p>是否从缓存中加载。标明该值是否实时从sts服务获取，还是从缓存中获取。调用方可不关心</p>
   */
  IsCache?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 待执行命令
 */
export interface MgoCommandParam {
  /**
   * 表名
   */
  TableName: string
  /**
   * 操作类型，可选类型为：UPDATE/QUERY/INSERT/DELETE/COMMAND，本操作必须按实际填写，监控会依赖该字段统计本次操作的类型，并实时减少用户配额，如果填写错误会误扣用户请求配额
   */
  CommandType: string
  /**
   * 待执行命令
   */
  Command: string
}

/**
 * CreateTable返回参数结构体
 */
export interface CreateTableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 三方认证入参映射。如果您的对接方不标准，则可以使用这个参数。默认情况下，该参数可以为空。比如：github,google,apple 接入，这些参数为空，但是国内的腾讯，新浪等则需要配置该参数。原因主要是：腾讯等公司在实现oauth时，未能完全遵循oauth标准。
 */
export interface ProviderRequestParametersMap {
  /**
   * OAuth 标准协议中的 client_id。不同第三方平台的字段名称可能不同，例如微信平台对应 appid、新浪微博对应 app_id。
   */
  ClientId?: string
  /**
   * OAuth 标准协议中的 client_secret，用于身份认证源的密钥鉴权。请妥善保管，避免泄露。
   */
  ClientSecret?: string
  /**
   * OAuth 标准协议中的 redirect_uri，即授权回调地址。用户完成第三方认证后将重定向至该地址。
   */
  RedirectUri?: string
  /**
   * 身份源注册用户时自动绑定的角色 ID。配置后，通过该身份源注册的新用户将自动关联指定角色。
   */
  RegisterUserRoleId?: string
  /**
   * 身份源注册用户时是否自动授予许可证。取值范围：
TRUE：自动授权许可证
FALSE：不自动授权（默认值）
   */
  RegisterUserAutoLicense?: string
  /**
   * OAuth 获取 Token 时认证信息的请求位置。取值范围：
URL：将认证信息放在请求 URL 参数中
Headers：将认证信息放在请求 Header 中
Body：将认证信息放在请求 Body 中
   */
  AuthPosition?: string
  /**
   * OAuth 授权模式匹配的参数字段名。用于指定获取 Token 请求中 grant_type 参数对应的字段名称。
   */
  GrantType?: string
  /**
   * OAuth 授权模式类型。用于指定 grant_type 的值，例如 client_credentials 表示客户端凭证模式。
   */
  ClientCredentials?: string
  /**
   * OAuth 返回中 access_token 的映射字段名。若第三方平台返回的 Token 字段名不是标准的 access_token，可通过此字段指定实际字段名。
   */
  AccessToken?: string
  /**
   * OAuth 返回中 Token 有效期的映射字段名。若第三方平台返回的有效期字段名不是标准的 expires_in，可通过此字段指定实际字段名。
   */
  ExpiresIn?: string
  /**
   * 身份源注册用户时的用户类型。取值范围：
externalUser：外部用户
internalUser：内部用户
默认值为 externalUser。
   */
  RegisterUserType?: string
}

/**
 * PreviewPGUserMigrations请求参数结构体
 */
export interface PreviewPGUserMigrationsRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>预览要执行的migration 列表</p>
   */
  Migrations: Array<MigrationInput>
  /**
   * <p>标记请求来源</p><p>deprecated</p>
   */
  Source?: string
  /**
   * <p>是否允许 out-of-order local migrations</p><p>默认值：false</p>
   */
  IncludeAll?: boolean
}

/**
 * 数据库资源信息
 */
export interface DatabasesInfo {
  /**
   * <p>数据库唯一标识</p>
   */
  InstanceId?: string
  /**
   * <p>状态。包含以下取值：</p><li>INITIALIZING：资源初始化中</li><li>RUNNING：运行中，可正常使用的状态</li><li>UNUSABLE：禁用，不可用</li><li>OVERDUE：资源过期</li>
   */
  Status?: string
  /**
   * <p>所属地域。<br>当前支持ap-shanghai</p>
   */
  Region?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
}

/**
 * DeleteAuthUser返回参数结构体
 */
export interface DeleteAuthUserResponse {
  /**
   * <p>成功删除数</p>
   */
  SuccessCount?: number
  /**
   * <p>失败数</p>
   */
  FailedCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetFunction返回参数结构体
 */
export interface GetFunctionResponse {
  /**
   * <p>函数最后修改时间</p>
   */
  ModTime?: string
  /**
   * <p>函数代码（&gt;1M 不返回）</p>
   */
  CodeInfo?: string
  /**
   * <p>函数描述</p>
   */
  Description?: string
  /**
   * <p>触发器列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Triggers?: Array<FunctionTrigger>
  /**
   * <p>入口函数</p>
   */
  Handler?: string
  /**
   * <p>代码大小（字节）</p>
   */
  CodeSize?: number
  /**
   * <p>超时时间（秒）</p>
   */
  Timeout?: number
  /**
   * <p>函数版本</p>
   */
  FunctionVersion?: string
  /**
   * <p>内存大小（MB）</p>
   */
  MemorySize?: number
  /**
   * <p>运行环境</p>
   */
  Runtime?: string
  /**
   * <p>函数名称</p>
   */
  FunctionName?: string
  /**
   * <p>VPC 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcConfig?: FunctionVpcConfig
  /**
   * <p>是否使用 GPU (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  UseGpu?: string
  /**
   * <p>环境变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Environment?: EnvironmentOut
  /**
   * <p>代码校验结果 (&quot;success&quot;/&quot;failed&quot;)</p>
   */
  CodeResult?: string
  /**
   * <p>代码错误码</p>
   */
  ErrNo?: number
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>角色</p>
   */
  Role?: string
  /**
   * <p>是否自动安装依赖 (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  InstallDependency?: string
  /**
   * <p>函数状态 (&quot;Active&quot;, &quot;Inactive&quot; 等)</p>
   */
  Status?: string
  /**
   * <p>CLS 日志集 ID</p>
   */
  ClsLogsetId?: string
  /**
   * <p>CLS Topic ID</p>
   */
  ClsTopicId?: string
  /**
   * <p>函数 ID</p>
   */
  FunctionId?: string
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>EIP 配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EipConfig?: EipOutConfig
  /**
   * <p>函数类型 (&quot;HTTP&quot; 或 &quot;Event&quot;)</p>
   */
  Type?: string
  /**
   * <p>是否启用 L5 (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  L5Enable?: string
  /**
   * <p>关联的 Layer（注意：文档字段名为 Layers）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Layers?: Array<LayerVersionInfo>
  /**
   * <p>死信队列</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeadLetterConfig?: DeadLetterConfig
  /**
   * <p>函数创建时间</p>
   */
  AddTime?: string
  /**
   * <p>公网访问配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicNetConfig?: PublicNetConfig
  /**
   * <p>对应scf.GetFunction接口的OnsEnable，是否启用 Ons (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  OnsEnable?: string
  /**
   * <p>对应scf.GetFunction接口的CfsConfig，文件系统配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CfsConfig?: CfsConfig
  /**
   * <p>计费状态 (&quot;Available&quot; 等)</p>
   */
  AvailableStatus?: string
  /**
   * <p>函数版本（查询时传入的）</p>
   */
  Qualifier?: string
  /**
   * <p>初始化超时时间（秒）</p>
   */
  InitTimeout?: number
  /**
   * <p>是否开启异步 (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  AsyncRunEnable?: string
  /**
   * <p>是否开启事件追踪 (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  TraceEnable?: string
  /**
   * <p>镜像配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ImageConfig?: AgentRuntimeCodeImageConfig
  /**
   * <p>HTTP 协议类型（如 &quot;WebSockets&quot;）</p>
   */
  ProtocolType?: string
  /**
   * <p>协议参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProtocolParams?: ProtocolParams
  /**
   * <p>单实例并发</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceConcurrencyConfig?: InstanceConcurrencyConfig
  /**
   * <p>是否开启 DNS 缓存 (&quot;TRUE&quot;/&quot;FALSE&quot;)</p>
   */
  DnsCache?: string
  /**
   * <p>内网访问配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IntranetConfig?: IntranetConfigOut
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseACL请求参数结构体
 */
export interface DescribeDatabaseACLRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 集合名称
   */
  CollectionName: string
}

/**
 * VerifyHTTPServiceRoute返回参数结构体
 */
export interface VerifyHTTPServiceRouteResponse {
  /**
   * <p>前置校验总开关。所有启用的检查项均为 PASS 或 SKIPPED 时为 true，任一检查项为 FAIL 时为 false。当为 false 时，前端应根据各 CheckItem 的 Code 精确渲染错误提示和操作指引；当为 true 时可继续调用 CreateHTTPServiceRoute 完成创建。 示例值：false</p>
   */
  Passed?: boolean
  /**
   * <p>域名归属权校验结果</p>
   */
  Ownership?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>证书校验结果；CertId 为空时 Status=SKIPPED</p>
   */
  Cert?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名/路径数量配额校验结果</p>
   */
  Quota?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>同域名下路由路径冲突校验结果</p>
   */
  RouteConflict?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名被其他环境占用校验结果</p>
   */
  DomainConflict?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>内部域名且非内部账号校验结果</p>
   */
  InternalAccount?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名黑名单校验结果</p>
   */
  Blacklist?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>AccessType=CDN 时 CDN 资源存在性 / 状态校验结果（含 ICP 未备案的提示）</p>
   */
  CDNResource?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>AccessType=EO 时的 EdgeOne 预检结果（域名冲突/备案/归属权）</p>
   */
  EO?: VerifyHTTPServiceRouteCheckItem
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AssumeRoleForAllocatedEnv请求参数结构体
 */
export interface AssumeRoleForAllocatedEnvRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
}

/**
 * DescribeTables请求参数结构体
 */
export interface DescribeTablesRequest {
  /**
   * 分页条件
   */
  MgoLimit: number
  /**
   * 实例ID
   */
  Tag?: string
  /**
   * 分页条件
   */
  MgoOffset?: number
  /**
   * 环境id
   */
  EnvId?: string
  /**
   * MongoConnector
   */
  MongoConnector?: MongoConnector
  /**
   * 指定表名过滤，为空时返回所有表
   */
  TableNames?: Array<string>
}

/**
 * DescribeCurveData请求参数结构体
 */
export interface DescribeCurveDataRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <h4>文档型数据库相关指标</h4><li> DbRead: 数据库读请求数 </li><li> DbWrite: 数据库写请求数 </li><li> DbCostTime10ms: 数据库耗时在10ms-50ms请求数 </li><li> DbCostTime50ms: 数据库耗时在50ms-100ms请求数 </li><li> DbCostTime100ms: 数据库耗时在100ms以上请求数 </li><li> DbSizepkg: 数据库容量，单位MB </li><h4>SQL型数据库相关指标</h4><li> MysqlStorageUsage: 关系型数据库容量，单位MB </li><li> MysqlCCU: CCU </li><li> MysqlCpuUsageRate:CPU利用率 </li><li> MysqlDbConnections:数据库连接数 </li><li> MysqlMemoryUse: 内存使用量，单位MB </li><li> MysqlSlowQueries:慢查询数 </li><li> MysqlTps: 提交数 </li><li> MysqlQps: QPS </li><h4>云函数相关指标</h4><li> FunctionCU: 资源用量</li><li> FunctionInvocation: 调用次数 </li><li> FunctionFlux: 外网出流量, 单位千字节(KB) </li><li> FunctionThrottle: 受限次数 </li><li> FunctionConcurrentExecutions: 并发执行个数</li><li> FunctionTimeout: 函数执行超时次数</li><li> FunctionGBs: 资源用量, 单位Mb*Ms </li><li> FunctionError: 云错误次数 </li><li> FunctionDuration: 运行时间, 单位毫秒 </li><li> FunctionConcurrencyMemoryMB: 并发执行内存量 </li><li>FunctionMemOverFlow：内存超限次数</li><li> FunctionIdleProvisioned: 预置并发闲置量 </li><li> FunctionProvisionedConcurrency: 预置并发个数 </li><h4>云托管相关指标</h4><li>TkeRspTimeService ： 响应时间，单位毫秒</li><li>TkeCpuUsedService ： CPU使用量</li><li>TkeMemUsedService ： 内存使用量</li><li>TkeQPSService ： QPS</li><li>TkePodNumService ： 实例个数</li><li>TkeHttpServiceNatPkg ： 外网出流量，单位byte</li><li>TkeCUUsedService ： 内存使用量(CU单位)</li><li>TkeInvokeNumService ： 调用量</li><li>TkeHttpErrorService ： 错误响应（404、500等）</li><h4>静态网站托管相关指标</h4><li>StaticFsFluxPkg：流量，单位byte</li><li>StaticFsSizePkg：存储容量，单位MB</li><h4>身份认证相关指标</h4><li>AuthInvocationNumPkg：调用次数</li><h4>API调用相关指标</h4><li>GwCloudDevelopmentSecureCallsInvocation：云开发API调用次数</li><li>GwWXInvocation：小程序API调用次数</li><h4>HTTP网关相关指标</h4><li>GwCloudDevelopmentStandardCallsInvocation：HTTP调用次数</li><h4>大模型相关指标</h4><li>AIPromptTokenNumPkg：输入Token</li><li>AICompletionTokenNumPkg：输出Token</li><li>AITotalTokenNumPkg：总Token</li><h4>知识库相关指标</h4><li>KnowledgeBaseCapacity：容量，单位bytes</li><h4>用户登录相关指标</h4><li>DayActiveLoginAnonymousUser：匿名用户登录日活</li><li>DayActiveLoginAllUser ： 全部用户登录日活</li><li>DayActiveLoginExternalUser ： 外部用户登录日活</li><li>DayActiveLoginInternalUser ： 内部用户登录日活</li><h4>环境QPS相关指标</h4><li>EnvQPSAll：环境总QPS</li><h4>数据库连接器相关指标</h4><li> MongoConnectorRead: 数据库连接器读请求数 </li><li> MongoConnectorWrite: 数据库连接器写请求数 </li><li> MongoConnectorCostTime10ms: 数据库连接器耗时在10ms-50ms请求数 </li><li> MongoConnectorCostTime50ms: 数据库连接器耗时在50ms-100ms请求数 </li><li> MongoConnectorCostTime100ms: 数据库连接器耗时在100ms以上请求数 </li><li> MongoConnectorInvokeNum: 数据库连接器调用次数</li><h4>PostgreSQL相关指标</h4><li>PostgreSQLCpu：CPU使用率，单位%</li><li>PostgreSQLMemory：内存使用量，独享单位MB，共享单位字节</li><li>PostgreSQLStorageCurve：存储使用量，独享单位GB，共享单位字节</li><li>PostgreSQLConnections：总连接数</li><li>PostgreSQLActiveConns：活跃连接数</li><li>PostgreSQLIdleConns：空闲连接数</li><li>PostgreSQLMemoryRate：内存使用率，单位%，仅独享</li><li>PostgreSQLStorageRate：存储使用率，单位%，仅独享</li><li>PostgreSQLQps：QPS，单位次/秒，仅独享</li><li>PostgreSQLTps：TPS，单位次/秒，仅独享</li><li>PostgreSQLReadWriteCalls：读写次数，仅独享</li><li>PostgreSQLReadCalls：读次数，仅独享</li><li>PostgreSQLWriteCalls：写次数，仅独享</li><li>PostgreSQLSqlRuntimeAvg：SQL平均执行耗时，单位毫秒，仅独享</li><li>PostgreSQLSqlRuntimeMax：SQL最大执行耗时，单位毫秒，仅独享</li><li>PostgreSQLSqlRuntimeMin：SQL最小执行耗时，单位毫秒，仅独享</li><li>PostgreSQLSlowQueryCnt：慢查询数，仅独享</li><li>PostgreSQLLongQuery：长查询数，仅独享</li><li>PostgreSQLLongXact：长事务数，仅独享</li><li>PostgreSQLLongWaiting：长等待数，仅独享</li><li>PostgreSQLDeadlocks：死锁数，仅独享</li><h4>实时推送相关指标</h4><li> RealtimeConnectionsCluster: 并发客户端数 </li><li> RealtimeChannelJoins: 频道加入次数 </li><li> RealtimeBroadcastEvents: 广播事件数 </li><li> RealtimePresenceEvents: Presence 事件数 </li><li> RealtimeDbEvents: 数据库变更（Postgres Changes）事件数 </li><li> RealtimePayloadSizeP50: 消息负载大小 P50，单位byte </li><li> RealtimeDbBroadcastLagP50: 数据库变更广播延迟 P50，单位ms </li><li> RealtimeReadRlsP50: 私有频道订阅 RLS 鉴权耗时 P50，单位ms </li><li> RealtimeWriteRlsP50: 私有频道发布 RLS 鉴权耗时 P50，单位ms</li><h4>构建 CPU 相关指标</h4><li>CiCpuCoreHoursEnv:流水线构建 CPU 用量，单位核·时</li><li>CiCpuCoreHoursCloudbaseRun: 云托管构建 CPU 用量，单位核·时</li><li>CiCpuCoreHoursStaticHosting: 静态托管构建 CPU 用量，单位核·时</li><li>CiCpuCoreHoursCustom: 多资源流水线构建 CPU 用量，单位核·时</li>
   */
  MetricName: string
  /**
   * <p>开始时间，如2018-08-24 10:50:00, 开始时间需要早于结束时间至少五分钟(原因是因为目前统计粒度最小是5分钟)</p>
   */
  StartTime: string
  /**
   * <p>结束时间，如2018-08-24 10:50:00, 结束时间需要晚于开始时间至少五分钟(原因是因为目前统计粒度最小是5分钟)</p>
   */
  EndTime: string
  /**
   * <p>资源ID, 目前仅对文档型数据库、云函数、云托管、数据库连接器相关的指标有意义。<br>如果想查询某个具体云函数/具体数据库集合的指标，则需传入对应的云函数名称/集合名称；如果只想查询整个namespace的指标, 则留空或不传。<br>云托管相关指标的查询，必须传入云托管服务名称。<br>数据库连接器相关指标的查询，必须传入数据库连接器实例id</p>
   */
  ResourceID?: string
  /**
   * <p>微信AppId，微信必传</p>
   */
  WxAppId?: string
  /**
   * <p>子资源信息。<br>查询云托管相关指标的具体版本的监控数据，需传入。</p>
   */
  SubresourceID?: string
  /**
   * <p>网关路由</p>
   */
  ThirdResource?: string
  /**
   * <p>统计周期(单位秒)，非必传，传入时仅支持传入300，3600，86400。不传采用默认以下默认规则：当时间区间为1天内, 统计周期为300；当时间区间选择为1天以上, 15天以下, 统计周期为3600； 当时间区间选择为15天以上, 180天以下, 统计周期为86400。<br>如果传入period，需遵循以下规则。EndTime-StartTime的时间范围不超过1 天，Period可以取300或3600；EndTime-StartTime的时间范围满足超过1天且不超过3 天，Period可以取300或3600或86400；EndTime-StartTime的时间范围超过3天时，Period可以取3600或86400。</p>
   */
  Period?: number
  /**
   * <p>批量查询监控数据的资源id列表，支持的指标如下：</p><h4>云函数相关指标</h4><li> FunctionCU: 资源用量</li><li> FunctionInvocation: 调用次数 </li><li> FunctionFlux: 外网出流量, 单位千字节(KB) </li><li> FunctionThrottle: 受限次数 </li><li> FunctionConcurrentExecutions: 并发执行个数</li><li> FunctionTimeout: 函数执行超时次数</li><li> FunctionGBs: 资源用量, 单位Mb*Ms </li><li> FunctionError: 云错误次数 </li><li> FunctionDuration: 运行时间, 单位毫秒 </li><li> FunctionConcurrencyMemoryMB: 并发执行内存量 </li><li>FunctionMemOverFlow：内存超限次数</li><li> FunctionIdleProvisioned: 预置并发闲置量 </li><li> FunctionProvisionedConcurrency: 预置并发个数 </li><h4>文档型数据库相关指标</h4><li> DbRead: 数据库读请求数 </li><li> DbWrite: 数据库写请求数 </li><li> DbCostTime10ms: 数据库耗时在10ms-50ms请求数 </li><li> DbCostTime50ms: 数据库耗时在50ms-100ms请求数 </li><li> DbCostTime100ms: 数据库耗时在100ms以上请求数 </li><li> DbSizepkg: 数据库容量，单位MB </li><h4>数据库连接器相关指标</h4><li> MongoConnectorRead: 数据库连接器读请求数 </li><li> MongoConnectorWrite: 数据库连接器写请求数 </li><li> MongoConnectorCostTime10ms: 数据库连接器耗时在10ms-50ms请求数 </li><li> MongoConnectorCostTime50ms: 数据库连接器耗时在50ms-100ms请求数 </li><li> MongoConnectorCostTime100ms: 数据库连接器耗时在100ms以上请求数 </li><li> MongoConnectorInvokeNum: 数据库连接器调用次数</li><h4>大模型相关指标</h4><li>AIPromptTokenNumPkg：输入Token</li><li>AICompletionTokenNumPkg：输出Token</li><li>AITotalTokenNumPkg：总Token</li><h4>知识库相关指标</h4><li>KnowledgeBaseCapacity：容量，单位bytes</li><h4>HTTP 网关展示相关指标</h4>  <li>GatewayShowHttpInvokeNum: HTTP 请求次数</li>  <li>GatewayShowHttpCostTotal: HTTP 请求累计耗时</li>  <li>GatewayShowHttpHTTP2XX: HTTP 2xx 响应次数</li>  <li>GatewayShowHttpHTTP4XX: HTTP 4xx 响应次数</li>  <li>GatewayShowHttpHTTP5XX: HTTP 5xx 响应次数</li>  <li>GatewayShowHttpHTTPError: HTTP 错误响应次数</li>  <li>GatewayShowHttpHTTP401: HTTP 401 响应次数</li>  <li>GatewayShowHttpHTTP403: HTTP 403 响应次数</li>  <li>GatewayShowHttpHTTP502: HTTP 502 响应次数</li><h4>网关资源 QPS 相关指标</h4>  <li>GatewayTraceResourceQPS: 资源在统计周期内的峰值每秒请求数</li>
   */
  Resources?: Array<CurveResource>
}

/**
 * ModifyResourcePermission返回参数结构体
 */
export interface ModifyResourcePermissionResponse {
  /**
   * 修改结果
   */
  Data?: ModifyResourcePermissionResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTPService缓存动作（Type + 具体子字段的标签联合，Type 与被设置的子字段必须一一对应）
 */
export interface HTTPServiceCacheAction {
  /**
   * <p>HTTPService 缓存动作类型</p><p>枚举值：</p><ul><li>Cache： 节点缓存 + 浏览器缓存统一动作（节点秒数 CacheTime、浏览器秒数 MaxAgeTime）</li><li>CacheKey： 仅开启EO边缘加速通道下发</li></ul>
   */
  Type?: string
  /**
   * <p>节点缓存配置。Type=Cache 时必填</p>
   */
  Cache?: HTTPServiceCacheParams
  /**
   * <p>自定义缓存键。Type=CacheKey 时必填</p>
   */
  CacheKey?: HTTPServiceCacheKeyParams
}

/**
 * DescribeEnvAccessControl请求参数结构体
 */
export interface DescribeEnvAccessControlRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
}

/**
 * 登录短信验证码发送配置。用于管理登录时使用的短信验证码发送的通道相关设置，目前提供云开发默认短信包和客户自定义短信包，自定义短信包可以通过自定义apis或者自定义短信模板的方式接入，推荐使用云开发默认短信包，方便快捷。
- 如果使用自定义APIs发送短信，方法命名规则
方法名称：发送验证码
方法标识：SendVerificationCode
入参
Mobile：字符串（手机号，如：“+86 + 手机号”）
VerificationCode：字符串（验证码，如：“123456”）
返回值
ErrorCode：int（0 表示成功，非 0 表示失败）
ErrorMessage：字符串（ErrorCode 非 0 时，返回错误信息）
- 如果使用自定义短信模板发送短信时，需要按照对应的短信服务商的要求，申请并审核通过对应的短信模板后，在云开发平台配置自定义短信模板，云开发平台对于短信模板不会做其他操作和限制，只做短信发送的逻辑，其他的操作限制都由短信服务商自身提供。
 */
export interface VerificationConfig {
  /**
   * <p>短信验证码发送通道类型。</p><p>枚举值：</p><ul><li>default： 使用默认云开发短信包发送短信</li><li>apis： 使用云开发自定义 APIs 作为短信发送通道，需配合 Name 和 Method 参数使用。不传则不修改当前配置。</li><li>template： 自定义短信模板配置，需要配置TemplateProvider</li><li>function： 使用云函数作为短信发送通道，需配合 CloudFunction 参数使用</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>自定义 APIs 数据源唯一标识，当 Type 为 apis 时必填。用于定位微搭 APIs 中对应的数据源。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>自定义 APIs 方法名，当 Type 为 apis 时必填。指定微搭 APIs 中用于发送验证码的方法。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Method?: string
  /**
   * <p>单个手机号每日短信发送上限。默认值为 30，传 -1 表示不限制，如果设置为不限制，需要注意恶意攻击，导致短信套餐用量计费问题。仅支持正整数或 -1。不传则不修改当前配置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SmsDayLimit?: number
  /**
   * <p>自定义短信服务商模板配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateProvider?: SMSProviderTemplateConfig
  /**
   * <p>云函数短信通道配置，当 Type 为 function 时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CloudFunction?: SMSCloudFunctionConfig
}

/**
 * 索引的key值
 */
export interface Indexkey {
  /**
   * 键名
   */
  Name?: string
  /**
   * 方向：specify 1 for ascending or -1 for descending
   */
  Direction?: string
}

/**
 * StorageInfo 资源信息
 */
export interface StorageInfo {
  /**
   * <p>资源所属地域。<br>当前支持ap-shanghai</p>
   */
  Region?: string
  /**
   * <p>桶名，存储资源的唯一标识</p>
   */
  Bucket?: string
  /**
   * <p>cdn 域名</p>
   */
  CdnDomain?: string
  /**
   * <p>资源所属用户的腾讯云appId</p>
   */
  AppId?: string
  /**
   * <p>外部存储介质相关信息。</p>
   */
  ExternalStorage?: ExternalStorage
}

/**
 * 修改用户返回值
 */
export interface ModifyUserResp {
  /**
   * 是否成功
   */
  Success?: boolean
}

/**
 * PurgePlatformHTTPServiceCache请求参数结构体
 */
export interface PurgePlatformHTTPServiceCacheRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>HTTPService域名</p>
   */
  Domain: string
  /**
   * <p>Targets</p><p>参数格式：Targets 刷新目标列表，语义随 PurgeType 变化</p><p>入参限制：单次请求最多传 20 个 Target，单条 URL/prefix/host 最长 2048</p>
   */
  Targets: Array<string>
  /**
   * <p>需要刷新的缓存类型：CDN 或 EO</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul><p>默认值：EO</p>
   */
  CacheType?: string
  /**
   * <p>PurgeType 刷新方式（purge 粒度），TCBCDN仅支持purge_url</p><p>枚举值：</p><ul><li>PURGE_URL： URL 列表（需含协议，如 https://a.com/b.jpg）</li><li>PURGE_PREFIX： URL 前缀列表（需含协议，如 https://a.com/dir/），仅EO支持</li><li>PURGE_HOST： Hostname 列表（可为 host 或 http(s)://host），仅EO支持</li></ul><p>默认值：PURGE_URL</p>
   */
  PurgeType?: string
}

/**
 * DescribeTable请求参数结构体
 */
export interface DescribeTableRequest {
  /**
   * 表名
   */
  TableName: string
  /**
   * FlecDB实例ID
   */
  Tag?: string
  /**
   * 云开发环境ID
   */
  EnvId?: string
  /**
   * MongoDB连接器配置
   */
  MongoConnector?: MongoConnector
}

/**
 * DescribeCloudAppCosInfo返回参数结构体
 */
export interface DescribeCloudAppCosInfoResponse {
  /**
   * 上传url
   */
  UploadUrl?: string
  /**
   * 上传header
   */
  UploadHeaders?: Array<KVPair>
  /**
   * 下载链接
   */
  DownloadUrl?: string
  /**
   * 下载Httpheader
   */
  DownloadHeaders?: Array<KVPair>
  /**
   * 时间戳
   */
  UnixTimestamp?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformCreditsUsage返回参数结构体
 */
export interface DescribePlatformCreditsUsageResponse {
  /**
   * <p>资源点套餐内用量总和</p>
   */
  DeductValueCount?: number
  /**
   * <p>资源点资源包用量总和</p>
   */
  PackageDeductValueCount?: number
  /**
   * <p>资源点按量用量总和</p>
   */
  ReportValueCount?: number
  /**
   * <p>每日消耗具体数据</p>
   */
  DailyList?: Array<PlatformCreditsUsageDaily>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 外部存储。
标识该存储介质，并非由云开发CloudBase创建，而是绑定的其他存储介质。
目前仅支持 [腾讯云-对象存储](https://cloud.tencent.com/document/product/436)。
 */
export interface ExternalStorage {
  /**
   * 桶名。
当 Provider=cos 时，表示腾讯云对象存储桶。
   */
  BucketName: string
  /**
   * Bucket所属地域。
当 Provider=cos 时，表示腾讯云对象存储桶的所属地域。
   */
  Region: string
  /**
   * 基础路径。
绑定之后，用户访问云存储内的文件，后台会自动以BasePath作为前缀，拼接到所访问的文件中。
例如：
  BasePath=my-cloudbase-path ， 当用户访问云存储内的 /tencentcloud.png 时，实际访问的完整路径是：/my-cloudbase-path/tencentcloud.png
   */
  BasePath: string
  /**
   * 是否启用外部存储
   */
  Enabled?: boolean
}

/**
 * 合法域名
 */
export interface AuthDomain {
  /**
   * 域名ID
   */
  Id?: string
  /**
   * 域名
   */
  Domain?: string
  /**
   * 域名类型。包含以下取值：
<li>SYSTEM</li>
<li>USER</li>
   */
  Type?: string
  /**
   * 状态。包含以下取值：
<li>ENABLE</li>
<li>DISABLE</li>
   */
  Status?: string
  /**
   * 创建时间
   */
  CreateTime?: string
  /**
   * 更新时间
   */
  UpdateTime?: string
}

/**
 * DescribeHTTPServiceCachePurgeTask请求参数结构体
 */
export interface DescribeHTTPServiceCachePurgeTaskRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>HTTPService域名</p>
   */
  Domain: string
  /**
   * <p>缓存类型</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul><p>默认值：EO</p>
   */
  CacheType?: string
  /**
   * <p>任务id，PurgeHTTPServiceCache返回的TaskId，可选</p>
   */
  TaskId?: string
  /**
   * <p>按刷新类型过滤</p><p>枚举值：</p><ul><li>PURGE_URL： URL 刷新</li><li>PURGE_PREFIX： 目录刷新</li><li>PURGE_HOST： Hostname 刷新</li></ul>
   */
  PurgeType?: string
  /**
   * <p>查询开始时间，TaskId为空时，默认开始时间是7天前</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  StartTime?: string
  /**
   * <p>查询结束时间，TaskId为空时，默认结束时间是当前</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  EndTime?: string
  /**
   * <p>分页偏移量。默认 0</p>
   */
  Offset?: number
  /**
   * <p>分页限制。默认20，最大值1000</p>
   */
  Limit?: number
}

/**
 * 同[DeadLetterConfig](https://document.capi.woa.com/document/product/583/17244#DeadLetterConfig)
 */
export interface DeadLetterConfig {
  /**
   * <p>类型（如 cos、cmq）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>资源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>过滤类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FilterType?: string
}

/**
 * CreateCustomLoginKey返回参数结构体
 */
export interface CreateCustomLoginKeyResponse {
  /**
   * 自定义登录的 RSA 私钥（1024 位），PEM 编码格式（PKCS#1）。调用方需使用该私钥对包含用户身份信息的 JSON 数据进行 JWS 签名，生成 JWT Token 后传入自定义登录接口完成身份认证。出于安全考虑，系统仅存储公钥，私钥仅在创建时返回一次且无法恢复，请妥善保存。创建新密钥后，该环境下原有未设置过期时间的旧密钥将被自动标记为 2 小时后过期
   */
  PrivateKey?: string
  /**
   * 密钥对的唯一标识符（UUID 格式），由系统自动生成。在自定义登录时，需将该 KeyID 拼接到 ProviderToken 参数中（格式：{KeyID}/{algorithm}/{signedJWT}），服务端通过 KeyID 查找对应的公钥以验证签名
   */
  KeyID?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyClient请求参数结构体
 */
export interface ModifyClientRequest {
  /**
   * 客户端所属的云开发环境 ID，用于标识该应用归属的云开发环境。不同环境之间的应用数据相互隔离。
   */
  EnvId: string
  /**
   * 需要修改的客户端唯一标识符（Client ID），在 OAuth/OIDC 授权流程中作为 client_id 参数使用。该字段为定位参数，仅用于指定目标客户端，不可修改。
   */
  Id: string
  /**
   * Refresh Token 的有效期，单位为秒。超过该时间后 Refresh Token 将失效，用户需重新登录。取值范围：1800~2592000（即 30 分钟至 30 天），超出上限将被截断为 2592000。默认值为 2592000（即 30 天）。注意：当该值 ≤ 7200 时，AccessTokenExpiresIn 将被自动设为该值减去 660 秒。
   */
  RefreshTokenExpiresIn?: number
  /**
   * 单个用户在该应用下允许同时登录的最大会话数量。取值范围：-1~50。特殊值说明：-1 表示不限制设备数；0 表示按客户端 User-Agent 区分设备（相同 User-Agent 视为同一设备）；1~50 为精确的最大会话数限制，超出限制后最早登录的会话将被自动踢出。不传则保持原有配置不变。
   */
  MaxDevice?: number
  /**
   * Access Token 的有效期，单位为秒。超过该时间后 Access Token 将失效，需使用 Refresh Token 重新换取。最小有效值为 1800 秒（小于 1800 将被忽略，使用默认值），默认值为 7200（即 2 小时）。该值应小于 RefreshTokenExpiresIn。
   */
  AccessTokenExpiresIn?: number
}

/**
 * DeletePlatformHTTPServiceRoute返回参数结构体
 */
export interface DeletePlatformHTTPServiceRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAIModelStatus请求参数结构体
 */
export interface ModifyAIModelStatusRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>分组名</p><p>枚举值：</p><ul><li>cloudbase： 生文系列内置模型</li><li>hunyuan-image： 生图系列内置模型</li></ul><p>系统内置分组固定标识</p>
   */
  GroupName: string
  /**
   * <p>模型设置</p><p>空数组表示无操作</p>
   */
  Models?: Array<AIModelStatus>
}

/**
 * 云函数公网访问固定ip配置
 */
export interface FunctionEipConfig {
  /**
   * Eip开启状态，取值['ENABLE','DISABLE']
注意：此字段可能返回 null，表示取不到有效值。
   */
  EipStatus?: string
}

/**
 * CheckTcbService请求参数结构体
 */
export type CheckTcbServiceRequest = null

/**
 * DescribeManagedAIModelList返回参数结构体
 */
export interface DescribeManagedAIModelListResponse {
  /**
   * <p>托管模型列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ManagedAIModelList?: Array<ManagedAIModelGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAuthConfig返回参数结构体
 */
export interface ModifyAuthConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VPC信息
 */
export interface VPCInfo {
  /**
   * <p>VPC 唯一 ID</p><p>参数格式：vpc-xxxxx</p>
   */
  UniqVpcId?: string
  /**
   * <p>VPC 所在地域</p><p>参数格式：ap-xxxx</p>
   */
  Region?: string
}

/**
 * 云函数内网访问配置
 */
export interface IntranetConfigIn {
  /**
   * <p>ENABLE 开启固定内网 IP，DISABLE 关闭</p>
   */
  IpFixed?: string
}

/**
 * DescribeHostingDomainTask返回参数结构体
 */
export interface DescribeHostingDomainTaskResponse {
  /**
   * todo/doing/done/error
   */
  Status?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PushPGUserMigrations返回参数结构体
 */
export interface PushPGUserMigrationsResponse {
  /**
   * <p>任务ID</p><p>可通过DescribeTaskResult 接口查询进度</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindStorageSource返回参数结构体
 */
export interface BindStorageSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEnv请求参数结构体
 */
export interface ModifyEnvRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>环境备注名</p><p>入参限制：最大长度为32</p>
   */
  Alias?: string
  /**
   * <p>按量计费QPS上限，大于套餐配额时生效。-1表示关闭QPS按量计费。</p>
   */
  CustomQps?: number
}

/**
 * ModifyUser请求参数结构体
 */
export interface ModifyUserRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * 用户Id, 不做修改
   */
  Uid: string
  /**
   * 用户名，用户名规则：1. 长度1-64字符 2. 只能包含大小写英文字母、数字和符号 . _ - 3. 只能以字母或数字开头 4. 不能重复，不传该字段或传空字符不修改
   */
  Name?: string
  /**
   * 用户类型：internalUser-内部用户、externalUser-外部用户，不传该字段或传空字符串不修改。
   */
  Type?: string
  /**
   * 密码，传入Uid时密码可不传。密码规则：1. 长度8-32字符（推荐12位以上） 2. 不能以特殊字符开头 3. 至少包含以下四项中的三项：小写字母a-z、大写字母A-Z、数字0-9、特殊字符()!@#$%^&*\|?><_-，不传该字段或传空字符串不修改
   */
  Password?: string
  /**
   * 用户状态：ACTIVE（激活）、BLOCKED（冻结），默认冻结，不传该字段或传空字符串不修改
   */
  UserStatus?: string
  /**
   * 用户昵称，长度2-64字符，不传该字段不修改，传空字符修改为空
   */
  NickName?: string
  /**
   * 手机号，11位数字，不传该字段不修改，传空字符串修改为空
   */
  Phone?: string
  /**
   * 邮箱地址，不传该字段不修改，传空字符修改为空
   */
  Email?: string
  /**
   * 头像链接，可访问的公网URL，不传该字段不修改，传空字符串修改为空
   */
  AvatarUrl?: string
  /**
   * 用户描述，最多200字符，不传该字段不修改，传空字符修改为空
   */
  Description?: string
}

/**
 * 创建用户返回结果
 */
export interface CreateUserResp {
  /**
   * 用户ID
   */
  Uid?: string
}

/**
 * UpdateFunctionCode返回参数结构体
 */
export interface UpdateFunctionCodeResponse {
  /**
   * <p>调用scf返回的错误码</p>
   */
  SCFErrorCode?: string
  /**
   * <p>错误码对应的描述信息</p>
   */
  SCFErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformHTTPServiceRoute请求参数结构体
 */
export interface DescribePlatformHTTPServiceRouteRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>过滤条件。Key的含义参考对应字段，Value精确匹配。可过滤: Domain、Path、DomainType、UpstreamResourceType。可过滤的Values单条不超过100</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>分页偏移量。默认 0</p>
   */
  Offset?: number
  /**
   * <p>分页限制。默认20，最大值1000</p>
   */
  Limit?: number
}

/**
 * ModifyLoginConfig返回参数结构体
 */
export interface ModifyLoginConfigResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindStorageSource请求参数结构体
 */
export interface BindStorageSourceRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 存储源
   */
  StorageConfig: ExternalStorage
}

/**
 * 托管 AI 模型计费信息
 */
export interface ManagedAIModelChargingInfo {
  /**
   * <p>计费类型</p><p>枚举值：</p><ul><li>Uniform： 固定计费</li><li>Tiered： 分段计费</li></ul>
   */
  Type?: string
  /**
   * <p>分组名称</p>
   */
  Name?: string
  /**
   * <p>输入 Token 价格</p>
   */
  InputPrice?: string
  /**
   * <p>输出 Token 价格</p>
   */
  OutputPrice?: string
  /**
   * <p>命中缓存价格</p>
   */
  CachePrice?: string
  /**
   * <p>计费单位</p>
   */
  InputOutputUnit?: string
}

/**
 * postgresql可选参数
 */
export interface PGConfig {
  /**
   * <p>规格</p><ul><li>pg.it.micro1：0.5核 1 GiB，磁盘 20～16000 GB </li><li>pg.it.small2：1 核 2 GiB，磁盘 20～32000 GB </li><li>pg.it.medium4：2 核 4 GiB，磁盘 20～32000 GB </li><li>pg.it.medium6：2 核 6 GiB，磁盘 20～32000 GB </li><li>pg.it.large8：4 核 8 GiB，磁盘 20～32000 GB </li><li>pg.it.2xlarge16：8 核 16 GiB，磁盘 20～32000 GB </li><li>pg.it.4xlarge32：16 核 32 GiB，磁盘 20～32000 GB </li><li>pg.it.8xlarge64：32 核 64 GiB，磁盘 20～32000 GB</li></ul>
   */
  PGSpec?: string
  /**
   * <p>磁盘大小；取值必须大于或等于20且为10的倍数。</p><p>单位：GB</p>
   */
  PGStorage?: number
  /**
   * <p>实例类型（微型/标准）</p><ul><li>SHARED：微型</li><li>DEDICATED：标准</li><li>仅满足要求的套餐支持标准pg；仅有标准pg支持指定pg参数（如规格、磁盘）</li></ul>
   */
  TenantType?: string
}

/**
 * CheckTcbService返回参数结构体
 */
export interface CheckTcbServiceResponse {
  /**
   * true表示已开通
   */
  Initialized?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCloudAppVersion返回参数结构体
 */
export interface DeleteCloudAppVersionResponse {
  /**
   * 是否删除成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudBaseRunServerVersion请求参数结构体
 */
export interface DescribeCloudBaseRunServerVersionRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 服务名称
   */
  ServerName: string
  /**
   * 版本名称
   */
  VersionName: string
}

/**
 * DescribeAuthUsers返回参数结构体
 */
export interface DescribeAuthUsersResponse {
  /**
   * <p>用户列表</p>
   */
  UserSet?: Array<AuthUser>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAIModelStatus返回参数结构体
 */
export interface ModifyAIModelStatusResponse {
  /**
   * <p>影响的分组数</p>
   */
  Count?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEnvPlan请求参数结构体
 */
export interface ModifyEnvPlanRequest {
  /**
   * 所需变更套餐的环境ID
   */
  EnvId: string
  /**
   * 目标套餐Id。
对于云开发环境套餐，可通过 [DescribeBaasPackageList](https://cloud.tencent.com/document/product/876/78167) 接口获取，对应其出参的PackageName
   */
  PackageId: string
  /**
   * 是否自动选择代金券支付。
   */
  AutoVoucher?: boolean
}

/**
 * HTTPService缓存规则匹配条件（必填）
 */
export interface HTTPServiceRuleCondition {
  /**
   * <p>Target 匹配对象</p><p>枚举值：</p><ul><li>URL_PATH： 请求 URI 路径（不含查询串），例：/static/logo.jpg</li><li>FILE_EXTENSION： 请求文件扩展名（EO 从 path 中解析），例：jpg</li><li>FULL_URI： 完整 URI（路径 + 查询串），例：/download?type=hd</li></ul>
   */
  Target?: string
  /**
   * <p>MatchType 字符串匹配类型</p><p>枚举值：</p><ul><li>PREFIX：  前缀匹配</li><li>SUFFIX： 后缀匹配</li><li>CONTAINS： 包含匹配</li><li>EXACT： 精确匹配</li></ul>
   */
  MatchType?: string
  /**
   * <p>Values 匹配值集合，Values 内任一命中即认为条件成立（OR 语义）</p><p>入参限制：单项 1~1024 字节，最多 100 条</p>
   */
  Values?: Array<string>
}

/**
 * DescribeCloudAppVersionList返回参数结构体
 */
export interface DescribeCloudAppVersionListResponse {
  /**
   * <p>版本列表</p>
   */
  VersionList?: Array<CloudAppVersionItem>
  /**
   * <p>总数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TDSQL-C数据库详情
 */
export interface ClusterDetail {
  /**
   * 是否开启公网访问
   */
  IsOpenPubNetAccess?: boolean
  /**
   * 最大算力
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxCpu?: number
  /**
   * 最小算力
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinCpu?: number
  /**
   * TDSQL-C集群状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 存储用量（单位：MB）
注意：此字段可能返回 null，表示取不到有效值。
   */
  UsedStorage?: number
  /**
   * 最大存储量（单位：GB）
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageLimit?: number
  /**
   * 数据库类型
   */
  DbType?: string
  /**
   * 数据库类型
   */
  DbVersion?: string
  /**
   * 公网访问状态；open开启，opening开启中，closed关闭，closing关闭中
   */
  WanStatus?: string
  /**
   * 数据库集群状态
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterStatus?: string
  /**
   * serverless状态
   */
  ServerlessStatus?: string
}

/**
 * 自定义缓存键参数。约束：FullURLCache=on 与 QueryStringSwitch=on 互斥
使用示例：
- 整 URL 参与缓存键：{FullURLCache: "on", QueryStringSwitch: "off"}
- 整 URL 不参与缓存键：{FullURLCache: "off", QueryStringSwitch: "off"}
- URL 路径 + 仅保留 x/y：{FullURLCache: "off", QueryStringSwitch: "on", QueryStringAction: "includeCustom", QueryStringValues: ["x", "y"]}
- URL 路径 + 忽略 debug：{FullURLCache: "off", QueryStringSwitch: "on", QueryStringAction: "excludeCustom", QueryStringValues: ["debug"]}
 */
export interface HTTPServiceCacheKeyParams {
  /**
   * <p>全 URL 缓存开关</p><p>枚举值：</p><ul><li>on： 开启</li><li>off： 关闭</li></ul>
   */
  FullURLCache?: string
  /**
   * <p>查询参数是否参与缓存键</p><p>枚举值：</p><ul><li>on： 开启</li><li>off： 关闭</li></ul>
   */
  QueryStringSwitch?: string
  /**
   * <p>QueryStringSwitch=on 时必填</p><p>枚举值：</p><ul><li>includeCustom： 白名单</li><li>excludeCustom： 黑名单</li></ul>
   */
  QueryStringAction?: string
  /**
   * <p>参数名列表</p><p>入参限制：最多 100 项，单项 1～128 字节，仅支持大小写字母、数字、下划线（_）和连字符（-）</p>
   */
  QueryStringValues?: Array<string>
}

/**
 * DescribeCloudBaseBuildService返回参数结构体
 */
export interface DescribeCloudBaseBuildServiceResponse {
  /**
   * 上传url
   */
  UploadUrl?: string
  /**
   * 上传header
   */
  UploadHeaders?: Array<KVPair>
  /**
   * 包名
   */
  PackageName?: string
  /**
   * 包版本
   */
  PackageVersion?: string
  /**
   * 下载链接
   */
  DownloadUrl?: string
  /**
   * 下载Httpheader
   */
  DownloadHeaders?: Array<KVPair>
  /**
   * 下载链接是否过期
   */
  OutDate?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUser返回参数结构体
 */
export interface ModifyUserResponse {
  /**
   * 修改用户返回值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: ModifyUserResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudAppList请求参数结构体
 */
export interface DescribeCloudAppListRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>部署类型</p>
   */
  DeployType: string
  /**
   * <p>搜索关键字</p>
   */
  SearchKey?: string
  /**
   * <p>页大小</p>
   */
  PageSize?: number
  /**
   * <p>页号</p>
   */
  PageNo?: number
  /**
   * <p>服务过滤</p>
   */
  Filter?: CloudAppFilter
}

/**
 * ModifyEnv返回参数结构体
 */
export interface ModifyEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云日志服务相关信息
 */
export interface LogServiceInfo {
  /**
   * <p>log名</p>
   */
  LogsetName?: string
  /**
   * <p>log-id</p>
   */
  LogsetId?: string
  /**
   * <p>topic名</p>
   */
  TopicName?: string
  /**
   * <p>topic-id</p>
   */
  TopicId?: string
  /**
   * <p>cls日志所属地域</p>
   */
  Region?: string
  /**
   * <p>topic保存时长 默认7天</p>
   */
  Period?: number
}

/**
 * DescribeCloudBaseRunBuildLog请求参数结构体
 */
export interface DescribeCloudBaseRunBuildLogRequest {
  /**
   * 环境ID
   */
  EnvId?: string
  /**
   * 服务名称
   */
  ServiceName?: string
  /**
   * 版本名称
   */
  ServiceVersion?: string
  /**
   * 构建ID
   */
  BuildId?: number
  /**
   * 偏移记录
   */
  Start?: number
}

/**
 * DescribeCurveData返回参数结构体
 */
export interface DescribeCurveDataResponse {
  /**
   * <p>开始时间, 会根据数据的统计周期进行取整</p>
   */
  StartTime?: string
  /**
   * <p>结束时间, 会根据数据的统计周期进行取整</p>
   */
  EndTime?: string
  /**
   * <p>指标名</p>
   */
  MetricName?: string
  /**
   * <p>统计周期(单位秒), 当时间区间为1天内, 统计周期为5分钟; 当时间区间选择为1天以上, 15天以下, 统计周期为1小时; 当时间区间选择为15天以上, 180天以下, 统计周期为1天</p>
   */
  Period?: number
  /**
   * <p>有效的监控数据, 每个有效监控数据的上报时间可以从时间数组中的对应位置上获取到</p>
   */
  Values?: Array<number | bigint>
  /**
   * <p>各数据点的时间戳数组（Unix 时间戳，秒级），与  Values  一一对应</p>
   */
  Time?: Array<number | bigint>
  /**
   * <p>有效的监控数据, 每个有效监控数据的上报时间可以从时间数组中的对应位置上获取到</p>
   */
  NewValues?: Array<number>
  /**
   * <p>聚合方式， &quot;last&quot;  表示取时间段内最后一个值，“max”表示取时间段内最大值，“avg”表示取时间段内的平均值</p>
   */
  Statistics?: string
  /**
   * <p>批量返回的资源的监控曲线列表</p>
   */
  CurveDataList?: Array<CurveDataItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名归属权验证指引DNS验证信息
 */
export interface OwnershipVerificationDnsInfo {
  /**
   * <p>归属权校验dns子域名</p>
   */
  Subdomain?: string
  /**
   * <p>归属权校验dns记录类型</p>
   */
  RecordType?: string
  /**
   * <p>归属权校验dns记录值</p>
   */
  RecordValue?: string
}

/**
 * 网关版本详情
 */
export interface GatewayVersionItem {
  /**
   * 版本名
   */
  VersionName: string
  /**
   * 版本流量权重
   */
  Weight: number
  /**
   * 创建状态
   */
  Status?: string
  /**
   * 创建时间
   */
  CreatedTime?: string
  /**
   * 更新时间
   */
  UpdatedTime?: string
  /**
   * 构建ID
   */
  BuildId?: number
  /**
   * 备注
   */
  Remark?: string
  /**
   * 优先级
   */
  Priority?: number
  /**
   * 是否默认版本
   */
  IsDefault?: boolean
  /**
   * 网关版本自定义配置
   */
  CustomConfig?: WxGatewayCustomConfig
}

/**
 * DescribeAuthUser请求参数结构体
 */
export interface DescribeAuthUserRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>用户UUID</p>
   */
  Id: string
}

/**
 * DescribePGUserMigration返回参数结构体
 */
export interface DescribePGUserMigrationResponse {
  /**
   * <p>版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  Version?: string
  /**
   * <p>版本名</p><p>参数格式：只允许小写字母和下划线</p>
   */
  Name?: string
  /**
   * <p>要执行的migration sql 语句</p>
   */
  Query?: string
  /**
   * <p>回滚的sql 语句</p><p>deprecated</p>
   */
  Rollback?: string
  /**
   * <p>migration query 语句的checksum值,由服务端自动生成，同版本 checksum 不一致会拒绝执行</p><p>deprecated</p>
   */
  Checksum?: string
  /**
   * <p>用于标记调用来源</p><p>deprecated</p>
   */
  Source?: string
  /**
   * <p>用于标记该条migration由谁创建，目前默认调用的用户uin</p><p>deprecated</p>
   */
  CreatedBy?: string
  /**
   * <p>该migration创建时间</p><p>deprecated</p>
   */
  CreatedAt?: string
  /**
   * <p>该migration应用时间</p><p>deprecated</p>
   */
  AppliedAt?: string
  /**
   * <p>该migration执行耗时</p><p>单位：毫秒</p><p>deprecated</p>
   */
  DurationMs?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * TDSQL-C网络信息类型
 */
export interface MySQLNetDetail {
  /**
   * 内网地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  PrivateNetAddress?: string
  /**
   * 外网地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  PubNetAddress?: string
  /**
   * 网络信息（VPCID/SubnetID）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Net?: string
  /**
   * 是否开通公网
   */
  PubNetAccessEnabled?: boolean
  /**
   * vpc id
   */
  VpcId?: string
  /**
   * vpc name
   */
  VpcName?: string
  /**
   * 子网ID
   */
  SubnetId?: string
  /**
   * 子网名
   */
  SubnetName?: string
}

/**
 * ListPGUserMigrations请求参数结构体
 */
export interface ListPGUserMigrationsRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>查询条数</p><p>取值范围：[1, 500]</p><p>默认值：100</p>
   */
  Limit?: number
  /**
   * <p>分页偏移</p><p>默认值：0</p>
   */
  Offset?: number
}

/**
 * 多语言模板
 */
export interface LocalizedTemplate {
  /**
   * <p>中文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZhCN?: string
  /**
   * <p>英文</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnUS?: string
  /**
   * <p>中文主题</p><p>入参限制：长度限制100字符以内，仅允许：{{.VerificationCode}}、{{.Usage}}、{{.Email}}、{{.ExpireMinutes}}、{{.ConfirmationURL}}，未知变量拒绝</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubjectZhCN?: string
  /**
   * <p>英文主题</p><p>入参限制：长度限制100字符以内，仅允许：{{.VerificationCode}}、{{.Usage}}、{{.Email}}、{{.ExpireMinutes}}、{{.ConfirmationURL}}，未知变量拒绝</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubjectEnUS?: string
  /**
   * <p>中文发件人</p><p>入参限制：长度限制50字符以内，静态纯文本，不支持变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SenderNameZhCN?: string
  /**
   * <p>英文发件人</p><p>默认值：长度限制50字符以内，静态纯文本，不支持变量</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SenderNameEnUS?: string
}

/**
 * 本类型用于接口中描述待创建索引结构
 */
export interface MgoKeySchema {
  /**
   * <p>索引字段</p>
   */
  MgoIndexKeys?: Array<MgoIndexKeys>
  /**
   * <p>是否唯一索引</p>
   */
  MgoIsUnique?: boolean
  /**
   * <p>是否稀疏索引</p>
   */
  MgoIsSparse?: boolean
  /**
   * <p>稀疏索引表达式</p>
   */
  PartialFilterExpression?: string
}

/**
 * DescribeSafeRule请求参数结构体
 */
export interface DescribeSafeRuleRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 集合名称
   */
  CollectionName: string
  /**
   * 微信AppId，微信必传
   */
  WxAppId?: string
}

/**
 * ModifyHTTPServiceRoute请求参数结构体
 */
export interface ModifyHTTPServiceRouteRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 域名路由信息
   */
  Domain: HTTPServiceDomainParam
}

/**
 * 身份认证源协议连接配置。包含 OAuth 2.0 / OIDC 协议端点（授权端点、令牌端点、用户信息端点、JWKS 端点等）、客户端凭证（ClientId、ClientSecret）、SAML 元数据、请求与响应参数的字段映射等配置信息。OIDC 类型的认证源字段定义参考 https://openid.net/specs/openid-connect-discovery-1_0.html 规范。
 */
export interface ProviderConfig {
  /**
   * 身份提供方的唯一标识符（Issuer URL），用于验证 ID Token 中的 iss 字段。仅当 ProviderType 为 OIDC 时需要填写，值通常为第三方 OIDC 服务的根地址，例如：https://accounts.google.com。填写后平台将自动通过 /.well-known/openid-configuration 发现并填充 AuthorizationEndpoint、TokenEndpoint、UserinfoEndpoint、JwksUri 等端点地址。详情参考 OpenID Connect Discovery 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Issuer?: string
  /**
   * 第三方身份提供方的 JSON Web Key Set 地址，用于获取公钥以验证 ID Token 签名。仅当 ProviderType 为 OIDC 时需要填写。若已填写 Issuer，该字段将通过 OpenID Connect Discovery 自动获取，无需手动填写。详情参考 OpenID Connect Discovery 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  JwksUri?: string
  /**
   * 在第三方身份提供方注册的应用客户端 ID，用于标识当前接入应用。当 ProviderType 为 OIDC 或 OAUTH 时必须填写，可在对应平台的开发者控制台中获取。详情参考 OAuth 2.0 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClientId?: string
  /**
   * 在第三方身份提供方注册的应用客户端密钥，与 ClientId 配合使用，用于在 Token 端点进行身份验证。当 ProviderType 为 OIDC 或 OAUTH 时必须填写，请妥善保管，避免泄露。详情参考 OAuth 2.0 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClientSecret?: string
  /**
   * OAuth 授权完成后第三方平台回调的地址，需与在第三方平台注册的回调地址完全一致，否则授权将失败。当 ProviderType 为 OIDC 或 OAUTH 时必须填写，并需在对应平台的开发者控制台中配置该地址为合法回调地址。详情参考 OAuth 2.0 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RedirectUri?: string
  /**
   * 向第三方身份提供方申请的权限范围，多个 scope 之间用空格分隔。当 ProviderType 为 OIDC 或 OAUTH 时必须填写，OIDC 场景下通常至少包含 openid，如需获取用户邮箱或手机号可追加 email、phone 等。若已填写 Issuer 且未指定 Scope，将自动使用 OpenID Connect Discovery 返回的 scopes_supported。详情参考 OAuth 2.0 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Scope?: string
  /**
   * 第三方身份提供方的授权端点地址，用于发起 OAuth/OIDC 授权请求，引导用户跳转至第三方登录页面。当 ProviderType 为 OIDC 或 OAUTH 时必须填写。若已填写 Issuer，该字段将通过 OpenID Connect Discovery 自动获取，无需手动填写。详情参考 OAuth 2.0 / OIDC 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthorizationEndpoint?: string
  /**
   * 第三方身份提供方的 Token 端点地址，用于通过授权码（code）换取 Access Token 和 ID Token。当 ProviderType 为 OIDC 或 OAUTH 时必须填写。若已填写 Issuer，该字段将通过 OpenID Connect Discovery 自动获取，无需手动填写。详情参考 OAuth 2.0 / OIDC 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenEndpoint?: string
  /**
   * 第三方身份提供方的用户信息端点地址，用于通过 Access Token 获取用户的基本信息（如昵称、头像、邮箱等）。当 ProviderType 为 OIDC 或 OAUTH 且需要获取用户详细信息时填写。若已填写 Issuer，该字段将通过 OpenID Connect Discovery 自动获取，无需手动填写。详情参考 OIDC 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserinfoEndpoint?: string
  /**
   * OAuth/OIDC 授权请求的响应类型，决定授权端点返回的内容。可选值：code（授权码模式，推荐）、token（隐式模式，直接返回 Access Token）、id_token（直接返回 ID Token）。当 ProviderType 为 OIDC 时默认使用 id_token，其他类型默认使用 code。当 ProviderType 为 OIDC 或 OAUTH 时可选填写。详情参考 OAuth 2.0 / OIDC 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseType?: string
  /**
   * 第三方身份提供方的单点退出端点地址。配置后，用户退出当前应用时将被跳转至该地址，使第三方 IDP 的登录态也一并失效，实现单点退出（SLO）。适用于 OIDC、OAUTH、SAML 等所有支持单点退出的身份源类型。不填则退出时仅清除本平台登录态。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SignoutEndpoint?: string
  /**
   * Token 端点的客户端身份验证方式，决定请求 Token 时如何传递 ClientId 和 ClientSecret。可选值：CLIENT_SECRET_POST（将凭证放在请求 Body 中传递）、CLIENT_SECRET_BASIC（将凭证通过 HTTP Basic Auth Header 传递）。当 ProviderType 为 OIDC 或 OAUTH 时可选填写，默认使用 CLIENT_SECRET_POST。详情参考 OIDC 标准。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TokenEndpointAuthMethod?: string
  /**
   * SAML 身份提供方的 Metadata XML 内容，包含 IDP 的实体 ID、SSO 端点地址、签名证书等关键信息，平台将据此完成 SAML 协议的对接配置。仅当 ProviderType 为 SAML 时可填写，通常可从第三方 IDP 的管理控制台中下载获取。详情参考 SAML 2.0 标准。
   */
  SamlMetadata?: string
  /**
   * 请求参数映射配置，用于处理非标准 OAuth 协议的参数转换。默认情况下平台严格遵循 OAuth 2.0 标准进行参数传递，若对接的第三方平台（如微信、企业微信等）使用了非标准的参数名称或传参方式，可通过该字段配置自定义的参数映射规则，以确保请求参数与第三方平台的要求一致。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequestParametersMap?: ProviderRequestParametersMap
  /**
   * 响应参数映射配置，用于处理非标准 OAuth 协议的响应参数转换。默认情况下平台严格遵循 OAuth 2.0 标准解析响应参数，若对接的第三方平台（如微信、企业微信等）返回了非标准的字段名称或数据结构，可通过该字段配置自定义的响应参数映射规则，将第三方返回的字段映射为平台标准字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResponseParametersMap?: ProviderResponseParametersMap
}

/**
 * 函数的信息
 */
export interface FunctionInfo {
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>所属地域。<br>当前支持ap-shanghai</p>
   */
  Region?: string
  /**
   * <p>backend</p>
   */
  Backend?: string
}

/**
 * DescribeApiKeyList返回参数结构体
 */
export interface DescribeApiKeyListResponse {
  /**
   * API Key列表
   */
  Data?: Array<ApiKeyToken>
  /**
   * 总数
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ExecutePGSql返回参数结构体
 */
export interface ExecutePGSqlResponse {
  /**
   * <p>影响行数</p>
   */
  AffectedRows?: number
  /**
   * <p>字段名列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Columns?: Array<string>
  /**
   * <p>字段类型名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnTypes?: Array<string>
  /**
   * <p>数据行。每一行数据都是一个JSON串，将JSON进行反序列化将得到了每列的值。值可能是 null 或者 字符串，如果是 null 说明该列的值为 &lt;null&gt;，如果是字符串则为该列的值的字符串表示形式。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rows?: Array<string>
  /**
   * <p>SQL执行耗时</p><p>单位：毫秒</p>
   */
  ExecutionTimeMs?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCreditsUsage请求参数结构体
 */
export interface DescribeCreditsUsageRequest {
  /**
   * <p>开始日期</p>
   */
  StartDate: string
  /**
   * <p>结束日期</p>
   */
  EndDate: string
  /**
   * <p>环境id</p>
   */
  EnvId: string
}

/**
 * DescribeMySQLClusterDetail请求参数结构体
 */
export interface DescribeMySQLClusterDetailRequest {
  /**
   * 云开发环境ID
   */
  EnvId: string
}

/**
 * ModifyEnvExtra请求参数结构体
 */
export interface ModifyEnvExtraRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>开启或关闭 <code>超限转按量</code>。<br>可取值： TRUE/FALSE （字符串类型）<br>非法制、不传、为空 则不变更该字段。</p>
   */
  EnableOverrun?: string
}

/**
 * CreateStaticStore请求参数结构体
 */
export interface CreateStaticStoreRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 是否启用统一域名
   */
  EnableUnion?: boolean
  /**
   * 外部存储源。
   */
  ExternalStorage?: ExternalStorage
}

/**
 * DescribeBillingInfo返回参数结构体
 */
export interface DescribeBillingInfoResponse {
  /**
   * <p>环境计费信息列表</p>
   */
  EnvBillingInfoList?: Array<EnvBillingInfoItem>
  /**
   * <p>总个数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvs请求参数结构体
 */
export interface DescribeEnvsRequest {
  /**
   * <p>环境ID，如果传了这个参数则只返回该环境的相关信息</p>
   */
  EnvId?: string
  /**
   * <p>指定Channels字段为可见渠道列表或不可见渠道列表<br>如只想获取渠道A的环境 就填写IsVisible= true,Channels = [&quot;A&quot;], 过滤渠道A拉取其他渠道环境时填写IsVisible= false,Channels = [&quot;A&quot;]</p>
   */
  IsVisible?: boolean
  /**
   * <p>渠道列表，代表可见或不可见渠道由IsVisible参数指定</p>
   */
  Channels?: Array<string>
  /**
   * <p>分页参数，单页限制个数</p>
   */
  Limit?: number
  /**
   * <p>分页参数，偏移量</p>
   */
  Offset?: number
}

/**
 * 标签键值对
 */
export interface Tag {
  /**
   * 标签键
   */
  Key: string
  /**
   * 标签值
   */
  Value: string
}

/**
 * 结构化 SQL migration 信息
 */
export interface MigrationInput {
  /**
   * <p>migration 版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  Version: string
  /**
   * <p>migration 版本名</p><p>入参限制：仅允许小写字母和下划线</p>
   */
  Name: string
  /**
   * <p>migration 应用 sql 语句</p>
   */
  Query: string
  /**
   * <p>migration 回滚 sql 语句</p>
   */
  Rollback?: string
}

/**
 * 查询资源权限返回结果
 */
export interface DescribeResourcePermissionResult {
  /**
   * 查询到的资源总数
   */
  TotalCount?: number
  /**
   * 资源权限列表
   */
  PermissionList?: Array<ResourcePermission>
}

/**
 * HTTPServiceSecurityRule 安全规则条目
 */
export interface HTTPServiceSecurityRule {
  /**
   * <p>前端自定义描述，最多 128 字节</p>
   */
  Description?: string
  /**
   * <p>规则开关：nil/true 启用，false 禁用</p>
   */
  Enable?: boolean
  /**
   * <p>规则类型</p><p>枚举值：</p><ul><li>BASIC： 基础防护</li><li>PRECISE： 精确匹配防护</li></ul><p>默认值：BASIC</p>
   */
  RuleType?: string
  /**
   * <p>处置动作</p><p>枚举值：</p><ul><li>DENY： 拦截</li><li>OBSERVE： 观察</li><li>ALLOW： 放行</li></ul><p>默认值：DENY</p>
   */
  Action?: string
  /**
   * <p>规则优先级，仅 PRECISE 支持 Priority，数值越小优先级越高；同优先级按动作顺序 OBSERVE&gt;ALLOW&gt;DENY</p><p>取值范围：[0, 100]</p><p>默认值：0</p>
   */
  Priority?: number
  /**
   * <p>基础防护与精确匹配统一条件结构；BASIC 仅允许 1 条，PRECISE 最多 20 条</p>
   */
  Conditions?: Array<HTTPServiceSecurityRuleCondition>
}

/**
 * ResetPGAccountPassword返回参数结构体
 */
export interface ResetPGAccountPasswordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VPC 白名单列表配置
 */
export interface VPCWhiteListConfig {
  /**
   * <p>VPC 白名单配置状态</p><p>枚举值：</p><ul><li>OPEN： 开启白名单，VPCs 必填，覆盖写入</li><li>CLOSE： 关闭白名单，VPCs 填入时，覆盖写入</li></ul>
   */
  Action?: string
  /**
   * <p>VPC 信息</p>
   */
  VPCs?: Array<VPCInfo>
}

/**
 * CreateCustomLoginKey请求参数结构体
 */
export interface CreateCustomLoginKeyRequest {
  /**
   * 环境id
   */
  EnvId: string
}

/**
 * EnablePGDocumentExt返回参数结构体
 */
export interface EnablePGDocumentExtResponse {
  /**
   * <p>是否开启成功标记</p><p>枚举值：</p><ul><li>true： 开启成功</li><li>false： 开启失败</li></ul>
   */
  Enabled?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCreateMySQLResult请求参数结构体
 */
export interface DescribeCreateMySQLResultRequest {
  /**
   * 云开发环境ID
   */
  EnvId: string
  /**
   * OpenMysql 返回任务 Id
   */
  TaskId?: string
}

/**
 * 同[CfsConfig](https://document.capi.woa.com/document/product/583/17244#CfsConfig)
 */
export interface CfsConfig {
  /**
   * <p>文件系统配置列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CfsInsList?: Array<CfsIns>
}

/**
 * 云开发路由限频策略
 */
export interface HTTPServiceRouteQPSPolicy {
  /**
   * <p>总QPS限制，0 或者-1 表示不限制</p><p>取值范围：[100, 100000]</p><p>默认值：0</p>
   */
  QPSTotal?: number
  /**
   * <p>客户端限频配置</p>
   */
  QPSPerClient?: HTTPServiceQPSPerClient
}

/**
 * BindCls返回参数结构体
 */
export interface BindClsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 静态托管的执行命令
 */
export interface StaticCmd {
  /**
   * 构建命令
   */
  BuildCmd?: string
  /**
   * 安装命令
   */
  InstallCmd?: string
  /**
   * 部署命令
   */
  DeployCmd?: string
}

/**
 * 托管型AI 模型信息
 */
export interface ManagedAIModel {
  /**
   * <p>模型名</p>
   */
  Model?: string
  /**
   * <p>是否开启MCP</p>
   */
  EnableMCP?: boolean
  /**
   * <p>模型规格</p>
   */
  ModelSpec?: ManagedAIModelSpec
  /**
   * <p>模型计费信息</p>
   */
  ModelChargingInfo?: Array<ManagedAIModelChargingInfo>
}

/**
 * DescribeUserList返回参数结构体
 */
export interface DescribeUserListResponse {
  /**
   * <p>结果返回</p>
   */
  Data?: DescribeUserListResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyResourcePermission请求参数结构体
 */
export interface ModifyResourcePermissionRequest {
  /**
   * 环境 ID
   */
  EnvId: string
  /**
   * 资源类型：`function`-云函数、`storage`-云存储、`table`-SQL型数据库表、`collection`-文档型数据库表。
   */
  ResourceType: string
  /**
   * 权限级别。可选值：- SQL型数据库表：`READONLY`-读取全部数据，修改本人数据；`PRIVATE`-读取和修改本人数据；`ADMINWRITE`-读取全部数据，不可修改数据；`ADMINONLY`-无权限 。- 文档型数据库表：`READONLY`-读取全部数据，修改本人数据；`PRIVATE`-读取和修改本人数据；`ADMINWRITE`-读取全部数据，不可修改数据；`ADMINONLY`-无权限；`CUSTOM`-自定义安全规则 。- 云函数：`CUSTOM`-自定义安全规则 。- 云存储（权限标签）：`READONLY`-所有用户可读，仅创建者和管理员可写；`PRIVATE`-仅创建者及管理员可读写；`ADMINWRITE`-所有用户可读，仅管理员可写；`ADMINONLY`-仅管理员可读写；`CUSTOM`-自定义安全规则。
   */
  Permission: string
  /**
   * 资源标识。云函数可不传、云存储传存储桶名、数据库表传表名。
   */
  Resource?: string
  /**
   * 自定义安全规则配置，当Permission为 `CUSTOM`时必传。JSON字符串格式的规则表达式。配置参考：[云函数安全规则](https://docs.cloudbase.net/cloud-function/security-rules)、[云存储安全规则](https://docs.cloudbase.net/storage/security-rules)、[文档型数据库安全规则](https://docs.cloudbase.net/database/security-rules)。
   */
  SecurityRule?: string
}

/**
 * 动态并发配置

同[MixNodeConfig](https://document.capi.woa.com/document/product/583/17244#MixNodeConfig)
 */
export interface MixNodeConfig {
  /**
   * <p>GPU机型名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeSpec?: string
  /**
   * <p>并发个数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Num?: number
}

/**
 * UpdateTable请求参数结构体
 */
export interface UpdateTableRequest {
  /**
   * <p>表名</p>
   */
  TableName: string
  /**
   * <p>FlexDB实例ID</p>
   */
  Tag?: string
  /**
   * <p>待删除索引信息</p>
   */
  DropIndexes?: Array<DropIndex>
  /**
   * <p>待创建索引信息</p>
   */
  CreateIndexes?: Array<CreateIndex>
  /**
   * <p>云开发环境ID</p>
   */
  EnvId?: string
  /**
   * <p>MongoDB连接器配置</p>
   */
  MongoConnector?: MongoConnector
}

/**
 * DeleteAuthUser请求参数结构体
 */
export interface DeleteAuthUserRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>单个用户UUID(与Ids二选一)</p>
   */
  Id?: string
  /**
   * <p>批量用户UUID(与Id二选一)。最多支持 100 个。</p>
   */
  Ids?: Array<string>
  /**
   * <p>是否软删除(保留用户行，清凭证)</p>
   */
  ShouldSoftDelete?: boolean
}

/**
 * AddProvider返回参数结构体
 */
export interface AddProviderResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTP访问服务路由headers处理
 */
export interface HTTPServiceHeadersHandler {
  /**
   * 添加请求头列表
   */
  RequestHeadersToAdd?: Array<HTTPServiceHeaderToAdd>
  /**
   * 删除请求头列表
   */
  RequestHeadersToRemove?: Array<string>
  /**
   * 添加返回头列表
   */
  ResponseHeadersToAdd?: Array<HTTPServiceHeaderToAdd>
  /**
   * 删除返回头列表
   */
  ResponseHeadersToRemove?: Array<string>
}

/**
 * 同[Environment](https://document.capi.woa.com/document/product/583/17244#Environment)
 */
export interface EnvironmentOut {
  /**
   * <p>环境变量数组</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Variables?: Array<Variable>
}

/**
 * 创建或修改HTTP访问服务输入的路由信息，修改HTTP访问服务路由信息时对应字段不传参数表示不用修改。
 */
export interface HTTPServiceRouteParam {
  /**
   * <p>路径</p>
   */
  Path: string
  /**
   * <p>上游资源类型。创建时必填，修改时可选填</p><p>枚举值：</p><ul><li>SCF： 云函数</li><li>CBR： 云托管</li><li>STATIC_STORE： 静态托管</li><li>WEB_SCF： web云函数</li><li>STORAGE： 云存储</li></ul>
   */
  UpstreamResourceType?: string
  /**
   * <p>上游资源名。创建时必填，修改时可选填。HTTPServiceRouteServiceType类型为STATIC_STORE时，可不填，默认staticstore；HTTPServiceRouteServiceType类型为STORAGE时，可不填，默认storage。其他上游类型必须填写准确的服务名</p>
   */
  UpstreamResourceName?: string
  /**
   * <p>上游资源版本。仅支持云函数，可填具体的版本，$DEFAULT:请求转发到资源，流量比例由资源控制；$LATEST: 请求转发到最新版本；为空默认是$DEFAULT</p>
   */
  UpstreamResourceVersion?: string
  /**
   * <p>路径重写</p>
   */
  PathRewrite?: HTTPServicePathRewrite
  /**
   * <p>是否开启安全域名。默认开启</p>
   */
  EnableSafeDomain?: boolean
  /**
   * <p>是否开启身份认证。默认关闭</p>
   */
  EnableAuth?: boolean
  /**
   * <p>是否开启路径透传。默认关闭</p>
   */
  EnablePathTransmission?: boolean
  /**
   * <p>QPS限频策略</p>
   */
  QPSPolicy?: HTTPServiceRouteQPSPolicy
  /**
   * <p>是否开启路由</p>
   */
  Enable?: boolean
  /**
   * <p>扩展字段，内部包含headers处理等</p>
   */
  Extension?: HTTPServiceExtension
}

/**
 * ModifyPGInstanceSpec返回参数结构体
 */
export interface ModifyPGInstanceSpecResponse {
  /**
   * <p>账单名</p>
   */
  DealName?: string
  /**
   * <p>账单标识</p>
   */
  BillId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 模块内平台版资源点用量及原始用量数据结构
 */
export interface PlatformPkgCreditsUsage {
  /**
   * <p>平台版套餐id</p>
   */
  PlatformId?: string
  /**
   * <p>模块</p>
   */
  Module?: string
  /**
   * <p>module总资源点用量</p>
   */
  CreditsValue?: number
  /**
   * <p>指标用量明细</p>
   */
  MetricUsageDetail?: Array<MetricUsage>
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
}

/**
 * 同[EipConfigOut](https://document.capi.woa.com/document/product/583/17244#EipConfigOut)
 */
export type EipConfig = null

/**
 * DescribeCreateMySQLResult返回参数结构体
 */
export interface DescribeCreateMySQLResultResponse {
  /**
   * 查询开通结果
   */
  Data?: DescribeCreateMySQLResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteUsers请求参数结构体
 */
export interface DeleteUsersRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * tcb用户id列表, 一次最多支持删除100个
   */
  Uids: Array<string>
}

/**
 * 资源监控曲线返回数据
 */
export interface CurveDataItem {
  /**
   * <p>资源id</p>
   */
  ResourceID?: string
  /**
   * <p>子资源id</p>
   */
  SubresourceID?: string
  /**
   * <p>监控曲线数值列表</p>
   */
  Values?: Array<number>
  /**
   * <p>监控曲线对应的时间戳列表</p>
   */
  Time?: Array<number | bigint>
}

/**
 * SearchClsLog返回参数结构体
 */
export interface SearchClsLogResponse {
  /**
   * 日志内容结果
   */
  LogResults?: LogResObject
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 构建运行配置
 */
export interface BuildRunner {
  /**
   * <p>构建服务所需 CPU 规格</p>
   */
  Cpus?: number
}

/**
 * DescribeAuthConfig返回参数结构体
 */
export interface DescribeAuthConfigResponse {
  /**
   * <p>认证配置对象;敏感字段回读为<strong>**</strong>。字段详见 AuthConfig 数据结构。</p>
   */
  Config?: AuthConfig
  /**
   * <p>当前配置版本号(用于乐观锁)</p>
   */
  Version?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAuthUser返回参数结构体
 */
export interface ModifyAuthUserResponse {
  /**
   * <p>更新后的用户对象</p>
   */
  User?: AuthUser
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 清除任务详情
 */
export interface HTTPServiceCachePurgeTask {
  /**
   * <p>缓存类型</p><p>枚举值：</p><ul><li>EO： EO</li><li>TCBCDN： 云开发cdn</li></ul><p>默认值：EO</p>
   */
  CacheType?: string
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>SUCCESS： 成功</li><li>FAILED： 失败</li><li>TIMEOUT： 超时</li><li>CANCELED： 取消</li></ul>
   */
  Status?: string
  /**
   * <p>刷新类型</p><p>枚举值：</p><ul><li>PURGE_URL： URL 刷新</li><li>PURGE_PREFIX： 目录刷新</li><li>PURGE_HOST： Hostname 刷新</li></ul>
   */
  PurgeType?: string
  /**
   * <p>清除缓存分为直接删除和标记过期两种方式。URL 类型默认为“直接删除”，其它清除类型默认为“标记过期”</p><p>枚举值：</p><ul><li>INVALIDATE： 标记过期：节点缓存标记为过期，用户请求时回源校验，源站 304 则复用，200 则更新</li><li>DELETE： 直接删除：从节点直接删除缓存，用户下次请求强制回源拉新</li></ul>
   */
  Method?: string
  /**
   * <p>刷新目标列表（URL / 前缀 / host）</p>
   */
  Targets?: Array<string>
  /**
   * <p>失败原因</p>
   */
  FailReason?: string
  /**
   * <p>任务创建时间</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  CreateTime?: string
  /**
   * <p>任务更新时间</p><p>参数格式：格式 YYYY-MM-DDTHH:mm:ss±HH:mmZ，时区为 UTC+0</p>
   */
  UpdateTime?: string
}

/**
 * 查询指定资源监控曲线的参数
 */
export interface CurveResource {
  /**
   * <p>资源id</p>
   */
  ResourceID?: string
  /**
   * <p>子资源id</p>
   */
  SubresourceID?: string
}

/**
 * PreviewPGUserMigrations返回参数结构体
 */
export interface PreviewPGUserMigrationsResponse {
  /**
   * <p>将要执行的migration列表</p>
   */
  Pending?: Array<MigrationPlanItem>
  /**
   * <p>已经应用的migration列表</p>
   */
  Applied?: Array<MigrationPlanItem>
  /**
   * <p>版本相同但 checksum 不一致冲突的migration列表</p>
   */
  Conflicts?: Array<MigrationConflict>
  /**
   * <p>是否可直接执行；当前仅表示没有 checksum 冲突</p>
   */
  Executable?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMySQL请求参数结构体
 */
export interface CreateMySQLRequest {
  /**
   * 云开发环境ID
   */
  EnvId: string
  /**
   * Db类型: MYSQL
   */
  DbInstanceType: string
  /**
   * mysql版本
   */
  MysqlVersion?: string
  /**
   * vpc Id
   */
  VpcId?: string
  /**
   * 子网ID
   */
  SubnetId?: string
  /**
   * 0 区分表名大小写；1 不区分表名大小写(默认)
   */
  LowerCaseTableNames?: string
}

/**
 * DescribePGRealtimeSettings返回参数结构体
 */
export interface DescribePGRealtimeSettingsResponse {
  /**
   * <p>是否挂起。<b>全局生效</b>(所有节点):设为 true 时立即断开该全部在线 WebSocket 连接,拒绝新连接(HTTP 403 <code>Realtime was disabled for this tenant</code>),并禁用服务端广播 API。设为 false 恢复。任何 suspend 值的变化都会触发一次断连(客户端需重连)。</p><p>默认值：false</p>
   */
  Suspend?: boolean
  /**
   * <p>仅允许 private 频道。设为 true 后,客户端无法 join 带 <code>public:</code> 前缀的频道(全部走 <code>private:</code> 前缀 + RLS 鉴权)。</p><p>默认值：false</p>
   */
  PrivateOnly?: boolean
  /**
   * <p>presence 总开关。设为 false 时客户端对频道的 presence join 请求被拒绝。</p><p>默认值：false</p>
   */
  PresenceEnabled?: boolean
  /**
   * <p>最大并发用户数(按用户统计,同一用户多连接合并计数)。超限时新连接被拒。压测/生产口径可调(如 50000)。</p><p>默认值：200</p>
   */
  MaxConcurrentUsers?: number
  /**
   * <p>每秒最大事件数(所有客户端 broadcast 事件计数总和)。超限返回 <code>RealtimeSubscribeConflictError</code> / 429 限流。</p><p>默认值：100</p>
   */
  MaxEventsPerSecond?: number
  /**
   * <p>每秒最大 join 数。超限新 join 被限流。容量口径:按重连风暴规模预留(如 40000 在线 / 30s 重连 ≈ 1300/s,配 3000 = 2 倍余量)。</p><p>默认值：100</p>
   */
  MaxJoinsPerSecond?: number
  /**
   * <p>每秒最大消息字节数(所有广播负载流量)。超限消息被拒。</p><p>默认值：100000</p>
   */
  MaxBytesPerSecond?: number
  /**
   * <p>单客户端最大频道数。超限时该客户端无法 join 更多频道。</p><p>默认值：100</p>
   */
  MaxChannelsPerClient?: number
  /**
   * <p>每秒最大 presence 事件数(所有客户端 track/untrack 计数总和)。超限 presence 变更被拒。</p><p>默认值：1000</p>
   */
  MaxPresenceEventsPerSecond?: number
  /**
   * <p>单条消息最大负载(KB)。超限消息被拒。</p><p>默认值：3000</p>
   */
  MaxPayloadSizeInKB?: number
  /**
   * <p>数据库连接池大小(供 RLS 鉴权查询使用)。每个客户端 join 需从池中借用一个连接执行鉴权查询,池满时 join 排队(表现为 join 延迟上升)。</p><p>默认值：1</p>
   */
  ConnectionPool?: number
  /**
   * <p>CDC(postgres_changes)专用数据库连接池大小,与广播/鉴权池隔离。影响 postgres_changes 订阅的读写与轮询吞吐。</p><p>默认值：1</p>
   */
  PostgresChangesPool?: number
  /**
   * <p>编辑更新时间</p><p>参数格式：ISO8601 格式，格式 格式  YYYY-MM-DDTHH:mm:ssZ</p>
   */
  UpdatedTime?: string
  /**
   * <p>创建时间</p><p>参数格式：ISO8601 格式，格式 格式  YYYY-MM-DDTHH:mm:ssZ</p>
   */
  CreatedTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 登录配置中密码更新配置策略，用于管理使用用户名密码登录方式时，密码的过期策略和更新策略。例如，首次登录需要更新密码、定期过期密码等策略。
 */
export interface PasswordUpdateLoginConfig {
  /**
   * 首次登录强制修改密码开关。开启后，用户首次登录时将强制要求修改密码。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FirstLoginUpdate?: boolean
  /**
   * 定期强制修改密码开关。开启后，用户需按照 PeriodValue 和 PeriodType 指定的周期定期修改密码，超过周期未修改将在登录时强制要求修改。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeriodUpdate?: boolean
  /**
   * 定期修改密码的周期数值，与 PeriodType 配合使用。例如 PeriodValue 为 6，PeriodType 为 MONTH，表示每 6 个月需修改一次密码。当 PeriodUpdate 为 true 时必填。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeriodValue?: number
  /**
   * 定期修改密码的周期时间单位，与 PeriodValue 配合使用。取值范围：
WEEK：周
MONTH：月
YEAR：年
当 PeriodUpdate 为 true 时必填。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PeriodType?: string
}

/**
 * CreateCloudApp返回参数结构体
 */
export interface CreateCloudAppResponse {
  /**
   * <p>构建Id</p>
   */
  BuildId?: string
  /**
   * <p>版本名称</p>
   */
  VersionName?: string
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostgreSQL资源信息结构体
 */
export interface PostgreSQLInfo {
  /**
   * <p>数据库名称</p>
   */
  Name?: string
  /**
   * <p>实例id</p>
   */
  InstanceName?: string
  /**
   * <p>实例状态</p>
   */
  Status?: number
  /**
   * <p>地域</p>
   */
  Region?: string
}

/**
 * DescribeMySQLTaskStatus返回参数结构体
 */
export interface DescribeMySQLTaskStatusResponse {
  /**
   * 任务状态
   */
  Data?: MySQLTaskStatus
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表信息
 */
export interface TableInfo {
  /**
   * 表名
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 表中文档数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * 表的大小（即表中文档总大小），单位：字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 索引数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexCount?: number
  /**
   * 索引占用空间，单位：字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexSize?: number
}

/**
 * ModifyPlatformHTTPServiceRoute返回参数结构体
 */
export interface ModifyPlatformHTTPServiceRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAIModel请求参数结构体
 */
export interface DeleteAIModelRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>分组名列表</p>
   */
  GroupNames: Array<string>
}

/**
 * CreateEnvResource返回参数结构体
 */
export interface CreateEnvResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AI 模型信息
 */
export interface AIModel {
  /**
   * 模型名
   */
  Model?: string
  /**
   * 是否开启MCP
   */
  EnableMCP?: boolean
  /**
   * 标签
   */
  Tags?: Array<string>
}

/**
 * DescribeUserList请求参数结构体
 */
export interface DescribeUserListRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>页码，从1开始，默认1</p>
   */
  PageNo?: number
  /**
   * <p>每页数量，默认20，最大100</p>
   */
  PageSize?: number
  /**
   * <p>用户名，模糊查询</p>
   */
  Name?: string
  /**
   * <p>用户昵称，模糊查询</p>
   */
  NickName?: string
  /**
   * <p>手机号，模糊查询</p>
   */
  Phone?: string
  /**
   * <p>邮箱，模糊查询</p>
   */
  Email?: string
  /**
   * <p>用户id列表，根据id过滤用户</p>
   */
  UidList?: Array<string>
}

/**
 * BindCls请求参数结构体
 */
export interface BindClsRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * CLS地域
   */
  ClsRegion: string
  /**
   * CLS 日志集id
   */
  ClsLogsetId: string
  /**
   * CLS 日志主题ID
   */
  ClsTopicId: string
}

/**
 * DescribeResourcePermission请求参数结构体
 */
export interface DescribeResourcePermissionRequest {
  /**
   * 环境 ID
   */
  EnvId: string
  /**
   * 资源类型：`function`-云函数、`storage`-云存储、`table`-SQL型数据库表、`collection`-文档型数据库表 `<br>`示例值：`table`。
   */
  ResourceType: string
  /**
   * 资源标识列表。云函数不传或传空数组、云存储传存储桶名、数据库表传表名，不能超过100条。
   */
  Resources?: Array<string>
}

/**
 * 资源权限
 */
export interface ResourcePermission {
  /**
   * 资源类型。
   */
  ResourceType?: string
  /**
   * 资源标识
   */
  Resource?: string
  /**
   * 权限级别。取值：READONLY、PRIVATE、ADMINWRITE、ADMINONLY、CUSTOM。
   */
  Permission?: string
  /**
   * 自定义安全规则配置，当 Permission 为 CUSTOM 时返回。
   */
  SecurityRule?: string
}

/**
 * 函数的环境变量参数
 */
export interface FunctionEnvironment {
  /**
   * 环境变量数组
   */
  Variables?: Array<Variable>
}

/**
 * 销毁 Mysql 结果
 */
export interface DestroyMySQLResult {
  /**
   * 是否成功
   */
  IsSuccess?: boolean
  /**
   * 任务ID
   */
  TaskId?: string
  /**
   * 任务名
   */
  TaskName?: string
}

/**
 * 同[InstanceConcurrencyConfig](https://document.capi.woa.com/document/product/583/17244#InstanceConcurrencyConfig)
 */
export interface InstanceConcurrencyConfig {
  /**
   * <p>是否开启智能动态并发</p>
   */
  DynamicEnabled?: string
  /**
   * <p>单实例并发数最大值</p>
   */
  MaxConcurrency?: number
  /**
   * <p>安全隔离开关</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceIsolationEnabled?: string
  /**
   * <p>基于会话：Session-Based ， 或者基于请求：Request-Based，二选一</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * <p>动态并发参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MixNodeConfig?: Array<MixNodeConfig>
  /**
   * <p>会话配置参数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionConfig?: SessionConfig
}

/**
 * ModifySafeRule返回参数结构体
 */
export interface ModifySafeRuleResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同[CfsInsInfo](https://document.capi.woa.com/document/product/583/17244#CfsInsInfo)
 */
export interface CfsIns {
  /**
   * <p>文件系统ID</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CfsId?: string
  /**
   * <p>mount id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MountInsId?: string
  /**
   * <p>本地mount路径</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LocalMountDir?: string
  /**
   * <p>远程mount地址</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RemoteMountDir?: string
  /**
   * <p>用户id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserId?: string
  /**
   * <p>用户组id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserGroupId?: string
}

/**
 * 云应用 WebHook 配置
 */
export interface CloudAppWebHook {
  /**
   * <p>开启 webhook 触发</p>
   */
  Enabled?: boolean
  /**
   * <p>触发分支</p>
   */
  Branches?: Array<string>
  /**
   * <p>触发事件</p>
   */
  Events?: Array<string>
}

/**
 * DeleteCloudAppVersion请求参数结构体
 */
export interface DeleteCloudAppVersionRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 部署类型
   */
  DeployType: string
  /**
   * 服务名
   */
  ServiceName: string
  /**
   * 版本名
   */
  VersionName: string
}

/**
 * ModifyPGRealtimeSettings请求参数结构体
 */
export interface ModifyPGRealtimeSettingsRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>挂起租户。<b>全局生效</b>(所有节点):设为 true 时立即断开该租户全部在线 WebSocket 连接,拒绝新连接(HTTP 403 <code>Realtime was disabled for this tenant</code>),并禁用服务端广播 API。设为 false 恢复。任何 suspend 值的变化都会触发一次断连(客户端需重连)。</p>
   */
  Suspend?: boolean
  /**
   * <p>仅允许 private 频道。设为 true 后,客户端无法 join 带 <code>public:</code> 前缀的频道(全部走 <code>private:</code> 前缀 + RLS 鉴权)。</p><p>默认值：false</p>
   */
  PrivateOnly?: boolean
  /**
   * <p>presence 总开关。设为 false 时客户端对频道的 presence join 请求被拒绝。</p>
   */
  PresenceEnabled?: boolean
  /**
   * <p>租户最大并发用户数(按用户统计,同一用户多连接合并计数)。超限时新连接被拒。</p>
   */
  MaxConcurrentUsers?: number
  /**
   * <p>每秒最大事件数(所有客户端 broadcast 事件计数总和)。超限返回 <code>RealtimeSubscribeConflictError</code> / 429 限流。</p>
   */
  MaxEventsPerSecond?: number
  /**
   * <p>每秒最大 join 数。超限新 join 被限流</p>
   */
  MaxJoinsPerSecond?: number
  /**
   * <p>每秒最大消息字节数(所有广播负载流量)。超限消息被拒。</p>
   */
  MaxBytesPerSecond?: number
  /**
   * <p>单客户端最大频道数。超限时该客户端无法 join 更多频道。</p>
   */
  MaxChannelsPerClient?: number
  /**
   * <p>每秒最大 presence 事件数(所有客户端 track/untrack 计数总和)。超限 presence 变更被拒。</p>
   */
  MaxPresenceEventsPerSecond?: number
  /**
   * <p>单条消息最大负载(KB)。超限消息被拒。</p>
   */
  MaxPayloadSizeInKB?: number
  /**
   * <p>户数据库连接池大小(供 RLS 鉴权查询使用)。每个客户端 join 需从池中借用一个连接执行鉴权查询,池满时 join 排队(表现为 join 延迟上升)。高并发 join(重连风暴)场景为瓶颈点,可按 join 峰值速率与鉴权耗时的乘积估算调大。</p>
   */
  ConnectionPool?: number
  /**
   * <p>CDC(postgres_changes)专用数据库连接池大小,与广播/鉴权池隔离。影响 postgres_changes 订阅的读写与轮询吞吐。</p>
   */
  PostgresChangesPool?: number
}

/**
 * 环境qps配置
 */
export interface QpsConfig {
  /**
   *
   */
  QpsQuota?: number
  /**
   *
   */
  QpsCustomLimit?: number
}

/**
 * DescribeCloudAppInfo返回参数结构体
 */
export interface DescribeCloudAppInfoResponse {
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>框架名称</p>
   */
  Framework?: string
  /**
   * <p>域名</p>
   */
  Domain?: string
  /**
   * <p>构建路径</p>
   */
  AppPath?: string
  /**
   * <p>服务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最新版本名</p>
   */
  LatestVersionName?: string
  /**
   * <p>最新版本状态</p>
   */
  LatestStatus?: string
  /**
   * <p>最新版本构建时间</p>
   */
  LatestBuildTime?: string
  /**
   * <p>部署类型</p>
   */
  DeployType?: string
  /**
   * <p>构建配置</p>
   */
  BuildConfig?: string
  /**
   * <p>当前服务流量版本</p>
   */
  CurrentVersion?: string
  /**
   * <p>版本关联默认域名</p>
   */
  PreviewDomain?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 环境计费信息
 */
export interface EnvBillingInfoItem {
  /**
   * <p>环境ID</p>
   */
  EnvId?: string
  /**
   * <p>tcb产品套餐ID，参考DescribePackages接口的返回值。</p>
   */
  PackageId?: string
  /**
   * <p>自动续费标记</p>
   */
  IsAutoRenew?: boolean
  /**
   * <p>状态。包含以下取值：</p><li> 空字符串：初始化中</li><li> NORMAL：正常</li><li> ISOLATE：隔离</li>
   */
  Status?: string
  /**
   * <p>支付方式。包含以下取值：</p><li> PREPAYMENT：预付费</li><li> POSTPAID：后付费</li>
   */
  PayMode?: string
  /**
   * <p>隔离时间，最近一次隔离的时间</p>
   */
  IsolatedTime?: string
  /**
   * <p>过期时间，套餐即将到期的时间</p>
   */
  ExpireTime?: string
  /**
   * <p>创建时间，第一次接入计费方案的时间。</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间，计费信息最近一次更新的时间。</p>
   */
  UpdateTime?: string
  /**
   * <p>true表示从未升级过付费版。</p>
   */
  IsAlwaysFree?: boolean
  /**
   * <p>付费渠道。</p><li> miniapp：小程序</li><li> qcloud：腾讯云</li>
   */
  PaymentChannel?: string
  /**
   * <p>最新的订单信息</p>
   */
  OrderInfo?: OrderInfo
  /**
   * <p>免费配额信息。</p>
   */
  FreeQuota?: string
  /**
   * <p>是否开启 <code>超过套餐额度部分转按量付费</code></p>
   */
  EnableOverrun?: boolean
  /**
   * <p>环境套餐类型</p>
   */
  ExtPackageType?: string
  /**
   * <p>是否付费期环境，可取值：yes/no。</p>
   */
  EnvCharged?: string
  /**
   * <p>是否已激活，可取值：yes/no。</p>
   */
  EnvActivated?: string
  /**
   * <p>环境QPS配置信息</p>
   */
  EnvQps?: QpsConfig
}

/**
 * CreateHTTPServiceRoute返回参数结构体
 */
export interface CreateHTTPServiceRouteResponse {
  /**
   * <p>归属权校验不通过返回信息，根据校验信息配置dns或者文件验证，可通过VerifyHTTPServiceRoute接口验证归属权是否通过</p>
   */
  OwnershipVerification?: OwnershipVerificationInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 索引信息
 */
export interface IndexInfo {
  /**
   * 索引名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 索引大小，单位: 字节
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 索引键值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Keys?: Array<Indexkey>
  /**
   * 索引使用信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Accesses?: IndexAccesses
  /**
   * 是否为唯一索引
注意：此字段可能返回 null，表示取不到有效值。
   */
  Unique?: boolean
}

/**
 * ModifyCustomAuthProvider请求参数结构体
 */
export interface ModifyCustomAuthProviderRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>Provider标识，oautha2或者oidc类型必须以custom:开头。最大 128 字符。SAML 创建时建议始终传 Identifier，如果不传，删除SAML类型只能拿 Id（UUID）去删，如果SAMLIdentifier这样响应有、回传可删，形成闭环。</p>
   */
  Identifier: string
  /**
   * <p>展示名。最大 128 字符。</p>
   */
  Name?: string
  /**
   * <p>OAuth client id</p>
   */
  ClientId?: string
  /**
   * <p>OAuth client secret(明文；响应中永不出现)。最大 512 字符。</p>
   */
  ClientSecret?: string
  /**
   * <p>OIDC多audience。最多支持 100 个。</p>
   */
  AcceptableClientIds?: Array<string>
  /**
   * <p>请求scope</p>
   */
  Scopes?: Array<string>
  /**
   * <p>PKCEEnabled</p>
   */
  PKCEEnabled?: boolean
  /**
   * <p>用户属性映射规则。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;email&quot;:&quot;$.email&quot;}</p>
   */
  AttributeMapping?: string
  /**
   * <p>把指定 claim 透传进 JWT 的 custom_claims，供 RLS 策略使用</p>
   */
  CustomClaimsAllowList?: Array<string>
  /**
   * <p>额外授权查询参数。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;prompt&quot;:&quot;consent&quot;}</p>
   */
  AuthorizationParams?: string
  /**
   * <p>启停开关</p>
   */
  Enabled?: boolean
  /**
   * <p>允许不返回email</p>
   */
  EmailOptional?: boolean
  /**
   * <p>OIDC Issuer(仅oidc)。最大 512 字符。</p>
   */
  Issuer?: string
  /**
   * <p>OIDC Discovery URL(仅oidc)。最大 1024 字符。</p>
   */
  DiscoveryUrl?: string
  /**
   * <p>跳过nonce校验(仅oidc)</p>
   */
  SkipNonceCheck?: boolean
  /**
   * <p>授权端点(仅oauth2)。最大 1024 字符。</p>
   */
  AuthorizationUrl?: string
  /**
   * <p>Token端点(仅oauth2)</p>
   */
  TokenUrl?: string
  /**
   * <p>查询用户信息端点</p>
   */
  UserInfoUrl?: string
  /**
   * <p>JWKS URI(仅oauth2)。最大 1024 字符。</p>
   */
  JwksUri?: string
  /**
   * <p>IdP 在内网/无发布地址，管理员从 IdP 控制台导出 XML 粘贴</p>
   */
  MetadataXml?: string
  /**
   * <p>IdP 有公网可达的元数据发布地址（Okta、Entra ID、Keycloak 都有），证书轮换时无需人工更新</p>
   */
  MetadataUrl?: string
  /**
   * <p>控制 SP 发起认证请求时 AuthnRequest.NameIDPolicy.Format 的值，即「要求 IdP 用什么形式标识用户」。影响登录后拿到的用户 ID 形态。</p><p>枚举值：</p><ul><li>不传： 用户ID以SP 元数据声明 persistent，大多数 IdP，可以获取到稳定不透明 ID（如 UUID）。</li><li>urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress： 用户 ID 即邮箱（会转小写，同时回填 email），IdP 用邮箱做主体，或你希望 SAML 用户与邮箱账户打通。</li><li>urn:oasis:names:tc:SAML:2.0:nameid-format:persistent： 显式要求持久 ID，某些 IdP 要求显式声明。</li><li>urn:oasis:names:tc:SAML:2.0:nameid-format:transient： 每次断言都变的临时 ID，基本别用：无法识别同一用户（代码注释明确说它不能用于标识用户）。</li><li>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified： SP不指定，由 IdP 决定，IdP 不接受任何 format 要求时的兜底。</li></ul>
   */
  NameIdFormat?: string
  /**
   * <p>身份源类型，创建后不可改。最大 256 字符。</p><p>枚举值：</p><ul><li>oauth2： oauth2类型</li><li>oidc： oidc类型</li><li>saml： saml类型</li><li>cas： cas类型</li></ul>
   */
  ProviderType?: string
  /**
   * <p>可选，CAS 专属，ProviderType=cas 时生效。CAS IdP serviceValidate 响应中用户名属性的取值键，即从认证成功报文里提取用户唯一标识的字段名。未配置时数据面按 “user”取值。支持点路径下钻嵌套结构，如 attributes.uid</p><p>默认值：user</p>
   */
  NameAttribute?: string
}

/**
 * ListFunctions返回参数结构体
 */
export interface ListFunctionsResponse {
  /**
   * <p>函数列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Functions?: Array<Function>
  /**
   * <p>总数</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateEnv请求参数结构体
 */
export interface CreateEnvRequest {
  /**
   * <p>环境别名。</p><h3 id=".E6.A0.BC.E5.BC.8F.E8.A6.81.E6.B1.82">格式要求</h3><ul><li>可选字符： 小写字母(a~z)、数字、减号(-)</li><li>不能以 减号(-) 开头或结尾</li><li>不能有连个连续的 减号(-)</li><li>长度不超过20位<br>示例值：cloud</li></ul>
   */
  Alias: string
  /**
   * <p>云开发环境套餐Id。<br>对于云开发环境套餐，可通过 <a href="https://cloud.tencent.com/document/product/876/78167">DescribeBaasPackageList</a> 接口获取，对应其出参的PackageName。</p>
   */
  PackageId: string
  /**
   * <p>资源类型。代表新购环境时需要发货哪些资源。<br>可取值以及含义：</p><ul><li>flexdb : 表示文档型数据库</li><li>storage : 表示云存储</li><li>function : 表示云函数</li><li>postgresql：表示postgresql数据库</li></ul><p><strong>该字段不可为空</strong></p>
   */
  Resources: Array<string>
  /**
   * <p>购买实例的时长，单位：月。取值范围：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24。<br>默认值为1，即1个月。</p>
   */
  Period?: number
  /**
   * <p>是否自动选择代金券支付。</p>
   */
  AutoVoucher?: boolean
  /**
   * <p>环境标签。<br>可取值通过接口 <a href="https://cloud.tencent.com/document/product/651/35316">tag:DescribeTags</a> 可获取到。<br>不传或为空则默认不打任何标签。</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>自动续费标识。取值范围：</p><ul><li>NOTIFY_AND_AUTO_RENEW：通知过期且自动续费</li><li>NOTIFY_AND_MANUAL_RENEW：通知过期不自动续费（需要手动续费，可通过接口 <a href="https://cloud.tencent.com/document/product/876/128590">RenewEnv</a> 来续费）</li></ul><p>默认取值：NOTIFY_AND_MANUAL_RENEW。<br>若该参数指定为NOTIFY_AND_AUTO_RENEW（即：自动续费），在账户余额充足的情况下，实例到期后将按月自动续费；但如果账户余额不足，将无法自动续费。请留意腾讯云短信和邮件通知。</p>
   */
  RenewFlag?: string
  /**
   * <p>云存储外部存储源。<br>表示该环境下不再自动分配云存储cos桶，而是由指定的bucket作为该环境的云存储介质。</p><p>仅当 Resources 中包含storage时有效。</p>
   */
  ExternalStorage?: ExternalStorage
  /**
   * <p>开启或关闭 超限转按量。 可取值： TRUE/FALSE （字符串类型） 非法制、不传、为空 则不变更该字段。</p>
   */
  EnableOverrun?: string
}

/**
 * ModifyAuthEmailTemplate返回参数结构体
 */
export interface ModifyAuthEmailTemplateResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformAccountCircle返回参数结构体
 */
export interface DescribePlatformAccountCircleResponse {
  /**
   * <p>套餐计费周期开始时间</p>
   */
  StartTime?: string
  /**
   * <p>套餐计费周期结束时间</p>
   */
  EndTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同[EipOutConfig](https://document.capi.woa.com/document/product/583/17244#EipOutConfig)
 */
export interface EipOutConfig {
  /**
   * <p>是否固定 EIP</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EipFixed?: string
  /**
   * <p>EIP 列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Eips?: Array<string>
}

/**
 * DescribeEnvPlans返回参数结构体
 */
export interface DescribeEnvPlansResponse {
  /**
   * <p>云开发新套餐详情</p>
   */
  PlanList?: Array<PlanInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformCreditsUsageDetail请求参数结构体
 */
export interface DescribePlatformCreditsUsageDetailRequest {
  /**
   * <p>开始日期</p><p>参数格式：YYYY-MM-DD</p>
   */
  StartDate: string
  /**
   * <p>结束日期</p><p>参数格式：YYYY-MM-DD</p>
   */
  EndDate: string
  /**
   * <p>是否需要每日用量明细</p>
   */
  NeedUsageDetails: boolean
  /**
   * <p>平台版套餐id</p>
   */
  PlatformId: string
  /**
   * <p>模块列表</p><p>枚举值：</p><ul><li>FLEXDB： 文档数据库</li><li>TDSQL： MYSQL数据库</li><li>SCF： 云函数</li><li>AI： 大模型</li><li>EKS： 云托管</li><li>COS： 云存储</li><li>HOSTING： 静态托管</li><li>Auth： 用户权限</li><li>APIInvocation： API调用</li><li>HTTPInvocation： HTTP调用</li><li>VM： 主机</li><li>Workflow： 工作流</li><li>Other： 其他</li><li>PostgreSQL： PostgreSQL</li><li>Token： Token</li><li>CBF： 云函数2.0</li></ul><p>若不传递该参数，默认返回所有可能存在的模块</p>
   */
  Modules?: Array<string>
  /**
   * <p>查询返回数据时间界别</p><p>枚举值：</p><ul><li>Daily： 按照天级别返回数据</li><li>Hourly： 按照小时级别返回数据</li></ul><p>默认值：Daily</p><p>部分数据按照天级别统计，无法按照小时级别返回</p>
   */
  QueryLevel?: string
}

/**
 * DeleteProvider请求参数结构体
 */
export interface DeleteProviderRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 认证源ID，比如：github, 格式必须为：2-32位小写英文字符串或数字
   */
  Id: string
}

/**
 * DescribeCreditsUsageDetail请求参数结构体
 */
export interface DescribeCreditsUsageDetailRequest {
  /**
   * <p>开始日期</p>
   */
  StartDate: string
  /**
   * <p>结束日期</p>
   */
  EndDate: string
  /**
   * <p>是否需要每日用量明细</p>
   */
  NeedUsageDetails: boolean
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>模块列表</p><p>枚举值：</p><ul><li>FLEXDB： 文档数据库</li><li>TDSQL： MYSQL数据库</li><li>SCF： 云函数</li><li>AI： 大模型</li><li>EKS： 云托管</li><li>COS： 云存储</li><li>HOSTING： 静态托管</li><li>Auth： 用户权限</li><li>APIInvocation： API调用</li><li>HTTPInvocation： HTTP调用</li><li>VM： 主机</li><li>Workflow： 工作流</li><li>Other： 其他</li><li>PostgreSQL： PostgreSQL</li><li>Token： Token</li><li>TCB_CI： TCB构建</li><li>StableIP： 固定IP</li><li>CBF： 云函数2.0</li></ul><p>若不传递该参数，默认返回所有可能存在的模块</p>
   */
  Modules?: Array<string>
}

/**
 * 模块内资源点用量及原始用量数据结构
 */
export interface EnvPkgCreditsUsage {
  /**
   * <p>环境id</p>
   */
  EnvId?: string
  /**
   * <p>模块</p>
   */
  Module?: string
  /**
   * <p>module总资源点用量</p>
   */
  CreditsValue?: number
  /**
   * <p>指标用量明细</p>
   */
  MetricUsageDetail?: Array<MetricUsage>
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
}

/**
 * Key-Value类型，模拟的 object 类型
 */
export interface ObjectKV {
  /**
   * object 的 key
   */
  Key?: string
  /**
   * object key 对应的 value
   */
  Value?: string
}

/**
 * DescribeCloudAppVersionList请求参数结构体
 */
export interface DescribeCloudAppVersionListRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>部署类型</p>
   */
  DeployType: string
  /**
   * <p>服务名</p>
   */
  ServiceName: string
  /**
   * <p>页大小</p>
   */
  PageSize?: number
  /**
   * <p>页号</p>
   */
  PageNo?: number
}

/**
 * DescribeResourcePermission返回参数结构体
 */
export interface DescribeResourcePermissionResponse {
  /**
   * 查询资源权限返回结果
   */
  Data?: DescribeResourcePermissionResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订单信息
 */
export interface OrderInfo {
  /**
   * 订单号
   */
  TranId?: string
  /**
   * 订单要切换的套餐ID
   */
  PackageId?: string
  /**
   * 订单类型
<li>1 购买</li>
<li>2 续费</li>
<li>3 变配</li>
   */
  TranType?: string
  /**
   * 订单状态。
<li>1未支付</li>
<li>2 支付中</li>
<li>3 发货中</li>
<li>4 发货成功</li>
<li>5 发货失败</li>
<li>6 已退款</li>
<li>7 已取消</li>
<li>100 已删除</li>
   */
  TranStatus?: string
  /**
   * 订单更新时间
   */
  UpdateTime?: string
  /**
   * 订单创建时间
   */
  CreateTime?: string
  /**
   * 付费模式.
<li>prepayment 预付费</li>
<li>postpaid 后付费</li>
   */
  PayMode?: string
  /**
   * 订单绑定的扩展ID
   */
  ExtensionId?: string
  /**
   * 资源初始化结果(仅当ExtensionId不为空时有效): successful(初始化成功), failed(初始化失败), doing(初始化进行中), init(准备初始化)
   */
  ResourceReady?: string
  /**
   * 安装标记。建议使用方统一转大小写之后再判断。
<li>QuickStart：快速启动来源</li>
<li>Activity：活动来源</li>
   */
  Flag?: string
  /**
   * 下单时的参数
   */
  ReqBody?: string
}

/**
 * 可以为每种语言配置一个字符串。比如：name，中文展示为：名字，英文展示为 name，韩文展示为：이름
 */
export interface LocalizedMessage {
  /**
   * 默认展示的文本
   */
  Message: string
  /**
   * 针对每种语言展示的文字
   */
  Localized?: Array<MessageLocalized>
}

/**
 * GetProviders请求参数结构体
 */
export interface GetProvidersRequest {
  /**
   * 环境 ID，用于指定需要查询配置第三方身份源的云开发环境。
   */
  EnvId: string
}

/**
 * ModifySafeRule请求参数结构体
 */
export interface ModifySafeRuleRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 集合名称
   */
  CollectionName: string
  /**
   * 权限标签。包含以下取值：
<li> READONLY：所有用户可读，仅创建者和管理员可写</li>
<li> PRIVATE：仅创建者及管理员可读写</li>
<li> ADMINWRITE：所有用户可读，仅管理员可写</li>
<li> ADMINONLY：仅管理员可读写</li>
<li> CUSTOM：自定义安全规则</li>
   */
  AclTag: string
  /**
   * 安全规则内容。
当 AclTag=CUSTOM 时，此参数必填。
详情参考：[文档型数据库安全规则](https://docs.cloudbase.net/database/security-rules)
   */
  Rule?: string
}

/**
 * AddProvider请求参数结构体
 */
export interface AddProviderRequest {
  /**
   * <p>云开发环境 ID，用于唯一标识当前操作所属的云开发环境。</p>
   */
  EnvId: string
  /**
   * <p>身份源的显示名称，支持国际化多语言配置。用户在登录页面看到的身份源名称将使用该字段，建议根据实际业务场景填写易于识别的名称，例如：企业微信、GitHub 等。</p>
   */
  Name: LocalizedMessage
  /**
   * <p>身份源协议类型，决定该身份源使用何种认证协议与第三方平台对接。可选值：<br>OAUTH：标准 OAuth 2.0 协议<br>OIDC：OpenID Connect 协议<br>SAML：SAML 2.0 协议<br>WX_MICRO_APP：微信小程序登录<br>WX_QRCODE_MICRO_APP：微信小程序扫码登录<br>WX_CLOUDBASE_MICRO_APP：云开发托管小程序登录<br>WX_MP：微信公众号网页授权登录<br>WX_OPEN：微信开放平台扫码登录<br>WX_WORK_INTERNAL：企业微信自建应用登录<br>WX_WORK_AGENT：企业微信代开发应用登录<br>WX_WORK_THIRD_PARTY：企业微信第三方应用登录<br>WX_WORK_THIRD_PARTY_ASSOCIATION：企业微信第三方应用关联登录<br>CUSTOM：自定义登录<br>EMAIL：邮箱登录</p>
   */
  ProviderType: string
  /**
   * <p>身份源的唯一标识符，用于在系统内区分不同的身份源。格式要求：2~32 位，仅支持小写英文字母和数字，不可包含空格或特殊字符。若不填写，系统将自动生成。例如：github、google。</p>
   */
  Id?: string
  /**
   * <p>身份源图标的访问地址，将展示在登录页的身份源按钮上。建议使用 64×64 像素的 SVG 格式图片以保证清晰度，支持 HTTP/HTTPS 公网可访问的图片链接。</p>
   */
  Picture?: string
  /**
   * <p>身份源对应的官方主页地址。该信息将在用户查看自己的第三方账号绑定列表时展示，帮助用户识别已绑定的身份源来源。例如 GitHub 身份源可填写：https://github.com。</p>
   */
  Homepage?: string
  /**
   * <p>身份认证源协议连接配置，包含与第三方平台对接所需的核心参数，如 ClientId、ClientSecret、授权端点、Token 端点、回调地址、Scope、SAML Metadata、请求和响应参数映射等。不同 ProviderType 对应不同的配置项要求。</p>
   */
  Config?: ProviderConfig
  /**
   * <p>是否开启透传登录模式。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认为 FALSE，企业微信代开发应用 WX_WORK_AGENT 类型默认为 TRUE）。开启后，平台不会持久化存储用户数据，仅将第三方身份源返回的用户信息透传给业务方，适用于不希望平台留存用户数据的场景。注意：开启透传模式时，ReuseUserId 将自动设为 TRUE，AutoSignUpWithProviderUser 将自动设为 FALSE。</p>
   */
  TransparentMode?: string
  /**
   * <p>身份源的详细描述信息，支持国际化多语言配置。可用于向用户说明该身份源的用途或使用场景，例如：谷歌授权登录。</p>
   */
  Description?: LocalizedMessage
  /**
   * <p>是否直接复用第三方身份源的用户 ID 作为平台的用户 ID。可选值：TRUE（直接复用，适用于已有用户体系迁移场景）、FALSE（不复用，由平台生成独立用户 ID）、UNSPECIFIED（默认为 FALSE，但当 TransparentMode 为 TRUE 时自动设为 TRUE）。注意：开启后需确保第三方用户 ID 的唯一性，避免 ID 冲突。</p>
   */
  ReuseUserId?: string
  /**
   * <p>身份源的启用状态。可选值：TRUE（启用，用户可通过该身份源登录）、FALSE（禁用，登录入口将被隐藏，已有绑定关系不受影响）、UNSPECIFIED（默认为 TRUE）。</p>
   */
  On?: string
  /**
   * <p>是否开启邮箱自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认为 FALSE）。开启后，若第三方身份源返回的邮箱与系统中已有用户的邮箱一致，则自动将该第三方账号与已有用户关联并完成登录，无需用户手动绑定。</p>
   */
  AutoSignInWhenEmailMatch?: string
  /**
   * <p>是否开启手机号自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认行为等同 TRUE）。开启后，若第三方身份源返回的手机号与系统中已有用户的手机号一致，则自动将该第三方账号与已有用户关联并完成登录，无需用户手动绑定。注意：该字段默认行为（UNSPECIFIED）与 AutoSignInWhenEmailMatch 不同，手机号匹配在未显式关闭时默认生效。</p>
   */
  AutoSignInWhenPhoneNumberMatch?: string
}

/**
 * DescribeEnvInfo请求参数结构体
 */
export interface DescribeEnvInfoRequest {
  /**
   * <p>环境Id</p>
   */
  EnvId: string
}

/**
 * 自定义短信服务商模板配置
 */
export interface SMSProviderTemplateConfig {
  /**
   * <p>短信服务商类型</p><p>枚举值：</p><ul><li>TENCENT_CN： 腾讯云国内短信</li><li>TENCENT_INTL： 腾讯云国际短信</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Vendor: string
  /**
   * <p>短信服务商侧申请并审核通过的模板ID。</p><ul><li>腾讯云短信模板ID可前往 <a href="https://console.cloud.tencent.com/smsv2/csms-template">腾讯云国内短信</a> 或 <a href="https://console.cloud.tencent.com/smsv2/isms-template">国际/港澳台短信</a> 的正文模板管理查看，若向境外手机号发送短信，仅支持使用国际/港澳台短信模板。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateId: string
  /**
   * <p>短信服务商侧为应用分配的ID，按照服务商文档和要求需要此参数的，填写该参数。</p><ul><li>腾讯云国内短信和国际短信此参数必填，可以在<a href="https://console.cloud.tencent.com/smsv2/app-manage">短信控制台</a>的应用列表中查看对应的应用id。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SdkAppId?: string
  /**
   * <p>短信服务商侧申请并审核通过的签名，按照服务商的文档和要求填写。</p><ul><li>腾讯云短信服务商，签名信息可前往 <a href="https://console.cloud.tencent.com/smsv2/csms-sign">国内短信</a> 或 <a href="https://console.cloud.tencent.com/smsv2/isms-sign">国际/港澳台短信</a> 的签名管理查看。<br> 注意：<ol><li>发送国内短信该参数必填，且需填写签名内容而非签名ID。</li><li>发送国际/港澳台短信该参数非必填。</li></ol></li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SignName?: string
  /**
   * <p>凭证获取方式，不传默认为 SMS_AUTH_SECRET_KEY。</p><p>枚举值：</p><ul><li>SMS_AUTH_SECRET_KEY： 密钥授权，适用于跨账号腾讯云短信 / 其它厂商短信，AK/SK 加密托管至云开发平台控制台—扩展功能—授权管理</li><li>SMS_AUTH_ASSUME_ROLE： 策略授权（角色扮演），适用于同账号腾讯云短信，需预先将短信预设策略 QcloudSMSFullAccess 授权给云开发服务角色，平台以临时凭证代发，不保存任何长期密钥。选择该方式时 SecretId / SecretKey / CredentialAuthKeyId 必须为空</li></ul><p>枚举值：</p><ul><li>SMS_AUTH_SECRET_KEY： 密钥授权，适用于跨账号腾讯云短信 / 其它厂商短信，AK/SK 加密托管至云开发平台控制台—扩展功能—授权管理</li><li>SMS_AUTH_ASSUME_ROLE： 策略授权（角色扮演），适用于同账号腾讯云短信，需预先将短信预设策略 QcloudSMSFullAccess 授权给云开发服务角色，平台以临时凭证代发，不保存任何长期密钥。选择该方式时 SecretId / SecretKey / CredentialAuthKeyId 必须为空</li></ul><p>默认值：SMS_AUTH_SECRET_KEY</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AuthType?: string
  /**
   * <p>调用短信服务商发送短信接口的调用秘钥对应的ID。</p><ul><li>调用api秘钥会保存在云开发平台控制台—扩展功能—授权管理中，如果对于短信调用的api秘钥有删除需求，可在此处进行删除，删除后，短信将无法正常发送。</li><li>腾讯云的调用api秘钥在腾讯云控制台获取，建议使用子账号的秘钥ID，并且按照最小权限配置。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretId?: string
  /**
   * <p>调用短信服务商发送短信接口的调用api秘钥对应的秘钥Key。</p><ul><li>腾讯云的调用api秘钥在腾讯云控制台获取，建议使用子账号的秘钥ID, 并且按照最小权限配置。平台对于调用api秘钥key是加密存储的，不会明文存储。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SecretKey?: string
  /**
   * <p>短信服务商侧自定义短信发送的senderID，按照服务商文档和要求传参。</p><ul><li>仅国际化场景使用。部分国家/运营商支持自定义 Sender ID替代默认主叫号码。国内站点忽略此字段。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SenderId?: string
  /**
   * <p>当短信自定义模板含多个占位符时，平台只负责生成验证码值，其余占位符由调用方在此提供。</p><ul><li>无需提供验证码对应的占位的值，验证码由云开发平台侧生成。</li><li>如果是命名占位的服务商的短信模板，这里的参数按照需要对应的占位的key和value，会按照对应的key和value在发送短信时，填充到模板中。</li><li>如果是序号占位的服务商的短信模板，这里的参数不需要key, 只需要填写对应的value, 会按照填写的顺序依次填充到模板中。</li></ul>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateExtendParam?: Array<SMSTemplateParams>
  /**
   * <p>授权管理中密钥的自定义标识（创建 / 引用二合一），与 SecretId / SecretKey 组合决定行为：</p><ul><li>非空 + 带 SecretId/SecretKey → 以该标识创建新密钥；标识已存在时报错（keyID already exists）</li><li>非空 + 不带 SecretId/SecretKey → 引用授权管理中已存在的密钥（需归属当前环境）</li><li>空 + 带 SecretId/SecretKey → 使用平台按服务商生成的固定标识，覆盖更新（存量兼容）</li><li>空 + 不带 SecretId/SecretKey → 不修改密钥，沿用既有配置</li></ul><p>AuthType 为 SMS_AUTH_ASSUME_ROLE 时此参数必须为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CredentialAuthKeyId?: string
}

/**
 * HTTP访问服务路径重写配置
 */
export interface HTTPServicePathRewrite {
  /**
   * 路径前缀重写。StaticStorePrefix、Prefix只能填一个
   */
  Prefix?: string
}

/**
 * base64编码后的代码块
 */
export interface CodeReq {
  /**
   * 包含函数代码的zip格式文件
   */
  ZipFile?: string
  /**
   * 对象存储桶名称（填写存储桶名称自定义部分，不包含-appid）

   */
  CosBucketName?: string
  /**
   * 对象存储中代码包文件路径，以/开头

   */
  CosObjectName?: string
  /**
   * 对象存储的地域，地域为北京时需要传入ap-beijing,北京一区时需要传递ap-beijing-1，其他的地域不需要传递。

   */
  CosBucketRegion?: string
  /**
   * 如果是从TempCos创建的话，需要传入TempCosObjectName
   */
  TempCosObjectName?: string
  /**
   * 如果是通过Demo创建的话，需要传入DemoId

   */
  DemoId?: string
  /**
   * 上传云开发cos后返回的时间戳
   */
  CosTimestamp?: string
}

/**
 * ModifyEnvAccessControl请求参数结构体
 */
export interface ModifyEnvAccessControlRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>本次要设置的来源集合</p><p>入参限制：SourceType = PUBLIC 时，开启/关闭公网访问；SourceType = VPC 时，通过配置 VPCWhiteList，开启/关闭 VPC 白名单</p>
   */
  Sources?: Array<AccessSourceSetting>
  /**
   * <p>本次要设置的来源网络集合</p><p>入参限制：SourceNetworkType = PUBLIC 时，开启/关闭公网访问；SourceNetworkType = VPC 时，通过配置 VPCWhiteList，开启/关闭 VPC 白名单</p>
   */
  SourceNetworks?: Array<AccessSourceSetting>
}

/**
 * 删除tcb用户返回值
 */
export interface DeleteUsersResp {
  /**
   * 成功个数
   */
  SuccessCount?: number
  /**
   * 失败个数
   */
  FailedCount?: number
}

/**
 * 构建上下文
 */
export interface BuildContext {
  /**
   * <p>构建路径</p>
   */
  Path?: string
  /**
   * <p>构建产物输出路径</p>
   */
  OutPut?: string
}

/**
 * 构建命令
 */
export interface BuildCommands {
  /**
   * <p>平台生成默认 install step 时执行</p>
   */
  InstallCmd?: string
  /**
   * <p>平台生成默认build step 时执行</p>
   */
  BuildCmd?: string
  /**
   * <p>平台生成默认deploy step 时执行</p>
   */
  DeployCmd?: string
}

/**
 * 本类型用于UpdateTable接口中描述待删除索引信息
 */
export interface DropIndex {
  /**
   * 索引名称
   */
  IndexName?: string
}

/**
 * session 源配置
 */
export interface SessionSourceInfo {
  /**
   * <p>session 来源</p><p>枚举值：</p><ul><li>HEADER： 请求头</li><li>COOKIE： 请求cookie</li><li>QUERY_STRING： 请求query</li></ul>
   */
  SessionSource?: string
  /**
   * <p>session 名称，以字母开头，非首字母可包含数字、字母、下划线、中划线，长度5-40个字符</p>
   */
  SessionName?: string
  /**
   * <p>session 对应的路径信息</p>
   */
  SessionPath?: string
}

/**
 * AllocateEnv返回参数结构体
 */
export interface AllocateEnvResponse {
  /**
   * <p>环境ID</p>
   */
  EnvId?: string
  /**
   * <p>回显    客户平台的应用标识，如果没有则不传</p>
   */
  ExternalAppId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同[LayerVersionInfo](https://document.capi.woa.com/document/product/583/17244#LayerVersionInfo)
 */
export interface LayerVersionInfo {
  /**
   * <p>适用的运行时列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompatibleRuntimes?: Array<string>
  /**
   * <p>创建时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AddTime?: string
  /**
   * <p>版本描述</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: string
  /**
   * <p>许可证信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LicenseInfo?: string
  /**
   * <p>版本号（整数）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LayerVersion?: number
  /**
   * <p>层名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LayerName?: string
  /**
   * <p>状态（如 &quot;Active&quot;）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * <p>Stamp 字段</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Stamp?: string
  /**
   * <p>标签列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
}

/**
 * 云开发内置 AI 模型信息
 */
export interface ManagedAIModelGroup {
  /**
   * <p>模型分组</p>
   */
  GroupName?: string
  /**
   * <p>模型列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<ManagedAIModel>
  /**
   * <p>备注</p>
   */
  Remark?: string
}

/**
 * UpdateFunctionConfiguration返回参数结构体
 */
export interface UpdateFunctionConfigurationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAIModel请求参数结构体
 */
export interface UpdateAIModelRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>分组名</p>
   */
  GroupName: string
  /**
   * <p>模型地址</p><p>枚举值：</p><ul><li>http://default.tcb： 默认模型地址，custom模型切换为builtin模型时使用</li></ul>
   */
  BaseUrl?: string
  /**
   * <p>模型名列表</p><p>Models 列表更新采用全量替换</p>
   */
  Models?: Array<AIModel>
  /**
   * <p>备注</p>
   */
  Remark?: string
  /**
   * <p>模型状态, 1: 开启, 2: 关闭</p>
   */
  Status?: number
  /**
   * <p>模型密钥</p>
   */
  Secret?: AIModelSecret
}

/**
 * DescribeBaasPackageList请求参数结构体
 */
export interface DescribeBaasPackageListRequest {
  /**
   * tcb产品套餐ID，不填拉取全量package信息。
   */
  PackageName?: string
  /**
   * 环境ID
   */
  EnvId?: string
  /**
   * 套餐归属方，填写后只返回对应的套餐 包含miniapp与qcloud两种 默认为miniapp
   */
  Source?: string
  /**
   * 套餐归属环境渠道
   */
  EnvChannel?: string
  /**
   * 拉取套餐用途：
1）new 新购
2）modify变配
3）renew续费
   */
  TargetAction?: string
  /**
   * 预留字段，同一商品会对应多个类型套餐，对指标有不同侧重。
计算型calculation
流量型flux
容量型capactiy
   */
  GroupName?: string
  /**
   * 类型分组过滤。默认为["default"]
   */
  PackageTypeList?: Array<string>
  /**
   * 付费渠道，与回包billTags中的计费参数相关，不填返回默认值。
   */
  PaymentChannel?: string
}

/**
 * 云应用关联服务
 */
export interface CloudAppLinkService {
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>http-function： HTTP 云函数</li><li>function： 普通云函数</li><li>static-hosting： 静态托管</li></ul>
   */
  ServiceType?: string
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>服务身份</p>
   */
  Identifier?: string
  /**
   * <p>服务动作</p>
   */
  Action?: string
  /**
   * <p>服务构建命令</p>
   */
  Command?: BuildCommands
  /**
   * <p>服务构建部署上下文</p>
   */
  BuildContext?: BuildContext
}

/**
 * DescribeEnvAccessControl返回参数结构体
 */
export interface DescribeEnvAccessControlResponse {
  /**
   * <p>修改之后，当前的生效的配置</p>
   */
  Current?: Array<AccessSourceSetting>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeLoginConfig请求参数结构体
 */
export interface DescribeLoginConfigRequest {
  /**
   * 环境id
   */
  EnvId: string
}

/**
 * 认证用户对象
 */
export interface AuthUser {
  /**
   * <p>用户UUID</p>
   */
  Id?: string
  /**
   * <p>AUD</p>
   */
  AUD?: string
  /**
   * <p>角色，默认authenticated</p>
   */
  Role?: string
  /**
   * <p>邮箱</p>
   */
  Email?: string
  /**
   * <p>邮箱确认时间(RFC3339)(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  EmailConfirmedAt?: string
  /**
   * <p>手机号</p>
   */
  Phone?: string
  /**
   * <p>手机确认时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  PhoneConfirmedAt?: string
  /**
   * <p>用户首次确认时间</p>
   */
  ConfirmedAt?: string
  /**
   * <p>上次确认邮件发送时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  ConfirmationSentAt?: string
  /**
   * <p>上次恢复邮件发送时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  RecoverySentAt?: string
  /**
   * <p>上次邮箱变更邮件发送时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  EmailChangeSentAt?: string
  /**
   * <p>管理员维度metadata(用户不可改)。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;role&quot;:&quot;admin&quot;}</p>
   */
  AppMetadata?: string
  /**
   * <p>用户自定义资料。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;username&quot;:&quot;alice&quot;}</p>
   */
  UserMetadata?: string
  /**
   * <p>封禁截止时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  BannedUntil?: string
  /**
   * <p>是否匿名用户</p>
   */
  IsAnonymous?: boolean
  /**
   * <p>是否SSO用户</p>
   */
  IsSsoUser?: boolean
  /**
   * <p>创建时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  CreatedAt?: string
  /**
   * <p>更新时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  UpdatedAt?: string
  /**
   * <p>最近登录时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  LastSignInAt?: string
  /**
   * <p>软删除时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  DeletedAt?: string
  /**
   * <p>用户的身份（登录方式）列表，一个用户可绑定多个 identity。</p>
   */
  Identities?: Array<AuthIdentity>
}

/**
 * DeleteCloudApp返回参数结构体
 */
export interface DeleteCloudAppResponse {
  /**
   * 是否删除成功
   */
  Result?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 平台版资源信息
 */
export interface PlatFormResourceInfo {
  /**
   * <p>资源类系</p><p>枚举值：</p><ul><li>log： 日志</li><li>storage： 云存储</li><li>hosting： 静态托管</li></ul>
   */
  ResType?: string
  /**
   * <p>资源唯一标识</p>
   */
  ResName?: string
  /**
   * <p>资源详细信息</p>
   */
  Detail?: string
  /**
   * <p>资源状态</p><p>枚举值：</p><ul><li>0： 正常</li><li>5： 初始化中</li></ul>
   */
  Status?: number
  /**
   * <p>资源id</p>
   */
  PlatformId?: number
  /**
   * <p>对用平台资源id</p>
   */
  Id?: number
}

/**
 * DescribeGatewayVersions返回参数结构体
 */
export interface DescribeGatewayVersionsResponse {
  /**
   * 网关id
   */
  GatewayId?: string
  /**
   * 版本总数
   */
  TotalCount?: number
  /**
   * 版本信息详情
   */
  GatewayVersionItems?: Array<GatewayVersionItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BuildLog
 */
export interface CloudBaseRunBuildLog {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total: number
  /**
   * 触达ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  Delivered: number
  /**
   * 文档
注意：此字段可能返回 null，表示取不到有效值。
   */
  Text: string
  /**
   * 是否更多
注意：此字段可能返回 null，表示取不到有效值。
   */
  More: boolean
}

/**
 * DescribeHostingDomainTask请求参数结构体
 */
export interface DescribeHostingDomainTaskRequest {
  /**
   * 环境ID
   */
  EnvId: string
}

/**
 * 云应用静态托管配置
 */
export interface StaticConfig {
  /**
   * 框架类型：vue、react、nextjs 等
注意：此字段可能返回 null，表示取不到有效值。
   */
  Framework?: string
  /**
   * Node.js 版本，默认 20
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeJsVersion?: string
  /**
   * 访问路径
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppPath?: string
  /**
   * 构建目录
注意：此字段可能返回 null，表示取不到有效值。
   */
  BuildPath?: string
  /**
   * ZIP 文件地址（BuildType=ZIP/TEMPLATE 时使用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZipFileUrl?: string
  /**
   * COS 时间戳
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosTimestamp?: string
  /**
   * COS 文件后缀
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosSuffix?: string
  /**
   * 代码源平台：github、gitlab、gitee
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeSource?: string
  /**
   * 代码仓库
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeRepo?: string
  /**
   * 代码分支
注意：此字段可能返回 null，表示取不到有效值。
   */
  CodeBranch?: string
  /**
   * 构建参数 JSON 字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  StaticCmd?: StaticCmd
  /**
   * 构建环境变量 JSON 字符串
注意：此字段可能返回 null，表示取不到有效值。
   */
  StaticEnv?: StaticEnvironment
}

/**
 * 邮箱登录配置
 */
export interface EmailProviderConfig {
  /**
   * <p>smtp配置</p>
   */
  SmtpConfig?: EmailSmtpConfig
  /**
   * <p>可选：TRUE，FALSE，如果On为TRUE，则表示采用默认代发。</p>
   */
  On?: string
  /**
   * <p>邮件模板配置</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TemplateConfig?: EmailTemplateConfig
}

/**
 * 查询用户返回结果
 */
export interface DescribeUserListResp {
  /**
   * 用户总数
   */
  Total?: number
  /**
   * 用户列表
   */
  UserList?: Array<User>
}

/**
 * DescribeQuotaData返回参数结构体
 */
export interface DescribeQuotaDataResponse {
  /**
   * 指标名
   */
  MetricName?: string
  /**
   * 指标的值
   */
  Value?: number
  /**
   * 指标的附加值信息
   */
  SubValue?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateBillDeal返回参数结构体
 */
export interface CreateBillDealResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteFunction请求参数结构体
 */
export interface DeleteFunctionRequest {
  /**
   * <p>环境 ID。可通过 DescribeEnvs 接口获取。</p>
   */
  EnvId: string
  /**
   * <p>函数名称。最大 60 字符，以字母开头，支持字母、数字、下划线和连字符。可通过 ListFunctions 或 GetFunction 获取。</p>
   */
  FunctionName: string
  /**
   * <p>函数版本。取值：$LATEST（最新版本）。不填默认 $LATEST。当前仅支持 $LATEST。</p>
   */
  Qualifier?: string
}

/**
 * AllocateEnv请求参数结构体
 */
export interface AllocateEnvRequest {
  /**
   * <p>分配请求ID，会按这个值做幂等</p><p>入参限制：长度不超过64</p>
   */
  AllocateId: string
  /**
   * <p>客户平台的应用标识，如果没有则不传</p>
   */
  ExternalAppId?: string
  /**
   * <p>自定义标签</p><p>参数格式：逗号分隔的 key=value 对，key/value 仅允许字母、数字、下划线。k1=v1,k2=v2</p>
   */
  ExternalTag?: string
  /**
   * <p>是否需要云函数</p><p>默认值：false</p>
   */
  RequireFunction?: boolean
}

/**
 * CreateEnv返回参数结构体
 */
export interface CreateEnvResponse {
  /**
   * <p>自动生成的环境ID</p>
   */
  EnvId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同[WSParams](https://document.capi.woa.com/document/product/583/17244#WSParams)
 */
export interface WSParams {
  /**
   * <p>空闲超时时间, 单位秒，默认15s。可配置范围1~1800s。</p>
   */
  IdleTimeOut?: number
}

/**
 * 三方认证出参映射。如果您的对接方不标准，则可以使用这个参数。默认情况下，该参数可以为空。比如：microsoft, github,google,apple 接入，这些参数为空，但是国内的腾讯，新浪等则需要配置该参数。原因主要是：腾讯等公司在实现oauth时，未能完全遵循oauth标准。
 */
export interface ProviderResponseParametersMap {
  /**
   * 用户唯一标识（sub）的映射字段名。对应 OIDC 标准中的 sub 字段，值为第三方平台返回的用户信息 JSON 中表示用户 ID 的字段路径。例如github平台填sub。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sub?: string
  /**
   * 用户名称（name）的映射字段名。对应 OIDC 标准中的 name 字段，值为第三方平台返回的用户信息 JSON 中表示用户昵称或姓名的字段路径。例如github平台填 name。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 用户头像（picture）的映射字段名。对应 OIDC 标准中的 picture 字段，值为第三方平台返回的用户信息 JSON 中表示用户头像 URL 的字段路径。需要公网可访问的url。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Picture?: string
  /**
   * 用户登录名（username）的映射字段名。对应 OIDC 标准中的 preferred_username 字段，值为第三方平台返回的用户信息 JSON 中表示用户唯一登录名的字段, 例如可使用sub或email等唯一值的字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Username?: string
  /**
   * 用户邮箱（email）的映射字段名。对应 OIDC 标准中的 email 字段，值为第三方平台返回的用户信息 JSON 中表示用户邮箱地址的字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Email?: string
  /**
   * 用户手机号（phone_number）的映射字段名。对应 OIDC 标准中的 phone_number 字段，值为第三方平台返回的用户信息 JSON 中表示用户手机号的字段。
注意：此字段可能返回 null，表示取不到有效值。
   */
  PhoneNumber?: string
  /**
   * 用户角色/分组（groups）的映射字段名。对应 OIDC 标准中的 groups 字段，值为第三方平台返回的用户信息 JSON 中表示用户所属角色或分组的字段路径。支持字符串数组类型的返回值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Groups?: string
}

/**
 * CreateUser返回参数结构体
 */
export interface CreateUserResponse {
  /**
   * 结果返回
   */
  Data?: CreateUserResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateFunction返回参数结构体
 */
export interface CreateFunctionResponse {
  /**
   * <p>调用scf返回的错误码</p>
   */
  SCFErrorCode?: string
  /**
   * <p>错误码对应的描述信息</p>
   */
  SCFErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多语言文字，在 Locale 中 展示的 Message
 */
export interface MessageLocalized {
  /**
   * 字符串
   */
  Message: string
  /**
   * 在该语言中
   */
  Locale: string
}

/**
 * UpdateFunctionConfiguration请求参数结构体
 */
export interface UpdateFunctionConfigurationRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>要修改的函数名称</p>
   */
  FunctionName?: string
  /**
   * <p>函数描述。最大支持 1000 个英文字母、数字、空格、逗号和英文句号，支持中文</p>
   */
  Description?: string
  /**
   * <p>函数运行时内存大小，默认为 128 M，可选范围64M、128 M-3072 M，以 128MB 为阶梯。</p>
   */
  MemorySize?: number
  /**
   * <p>函数最长执行时间，单位为秒，可选值范围 1-900 秒，默认为 3 秒</p>
   */
  Timeout?: number
  /**
   * <p>函数的环境变量</p>
   */
  Environment?: FunctionEnvironment
  /**
   * <p>函数的私有网络配置</p><p>云函数绑定 VPC 会消耗 HAVIP，每个私有网络、子网与安全组组合消耗 1 个 HAVIP，每个账号默认允许创建 10 个 HAVIP，即可绑定 10 个 VPC。详见 <a href="https://cloud.tencent.com/document/product/215/36691">HAVIP 概述</a> 与 <a href="https://cloud.tencent.com/document/product/215/36692">HAVIP 限制说明</a>。</p>
   */
  VpcConfig?: FunctionVpcConfig
  /**
   * <p>公网访问配置</p>
   */
  PublicNetConfig?: FunctionPublicNetConfig
  /**
   * <p>单实例多并发配置。只支持Web函数。</p>
   */
  InstanceConcurrencyConfig?: InstanceConcurrencyConfig
  /**
   * <p>函数运行环境，创建时指定，目前不支持修改。</p>
   */
  Runtime?: string
  /**
   * <p>函数绑定的角色</p>
   */
  Role?: string
  /**
   * <p>在线依赖安装，TRUE 表示安装，仅支持 Node.js 函数。 </p><p>默认值：FALSE</p>
   */
  InstallDependency?: string
  /**
   * <p>日志投递到的cls Topic ID</p>
   */
  ClsTopicId?: string
  /**
   * <p>日志投递到的cls日志集ID</p>
   */
  ClsLogsetId?: string
  /**
   * <p>在更新时是否同步发布新版本</p><p>默认值：FALSE</p>
   */
  Publish?: string
  /**
   * <p>是否开启L5访问能力，TRUE 为开启，FALSE为关闭</p>
   */
  L5Enable?: string
  /**
   * <p>函数要关联的层版本列表，层的版本会按照在列表中顺序依次覆盖。</p>
   */
  Layers?: Array<FunctionLayer>
  /**
   * <p>函数关联的死信队列信息</p>
   */
  DeadLetterConfig?: DeadLetterConfig
  /**
   * <p>文件系统配置入参，用于云函数绑定CFS文件系统</p>
   */
  CfsConfig?: CfsConfig
  /**
   * <p>函数初始化执行超时时间</p>
   */
  InitTimeout?: number
  /**
   * <p>HTTP函数配置ProtocolType访问协议，当前协议可配置的参数</p>
   */
  ProtocolParams?: ProtocolParams
  /**
   * <p>是否开启Dns缓存能力。只支持EVENT函数。</p><p>默认值：FALSE</p>
   */
  DnsCache?: string
  /**
   * <p>内网访问配置</p>
   */
  IntranetConfig?: IntranetConfigIn
  /**
   * <p>忽略系统日志上报</p>
   */
  IgnoreSysLog?: string
  /**
   * <p>session源配置</p>
   */
  SessionSourceConfig?: Array<SessionSourceInfo>
  /**
   * <p>请求类型</p><p>枚举值：</p><ul><li>Session-Based： 基于会话</li><li>Request-Based： 基于请求</li></ul>
   */
  RequestType?: string
}

/**
 * VerifyPlatformHTTPServiceRoute返回参数结构体
 */
export interface VerifyPlatformHTTPServiceRouteResponse {
  /**
   * <p>前置校验总开关。所有启用的检查项均为 PASS 或 SKIPPED 时为 true，任一检查项为 FAIL 时为 false。当为 false 时，前端应根据各 CheckItem 的 Code 精确渲染错误提示和操作指引；当为 true 时可继续调用 CreateHTTPServiceRoute 完成创建。 示例值：false</p>
   */
  Passed?: boolean
  /**
   * <p>域名归属权校验结果</p>
   */
  Ownership?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>证书校验结果；CertId 为空时 Status=SKIPPED</p>
   */
  Cert?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名/路径数量配额校验结果</p>
   */
  Quota?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>同域名下路由路径冲突校验结果</p>
   */
  RouteConflict?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名被其他环境占用校验结果</p>
   */
  DomainConflict?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>内部域名且非内部账号校验结果</p>
   */
  InternalAccount?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>域名黑名单校验结果</p>
   */
  Blacklist?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>AccessType=CDN 时 CDN 资源存在性 / 状态校验结果（含 ICP 未备案的提示）</p>
   */
  CDNResource?: VerifyHTTPServiceRouteCheckItem
  /**
   * <p>AccessType=EO 时的 EdgeOne 预检结果（域名冲突/备案/归属权）</p>
   */
  EO?: VerifyHTTPServiceRouteCheckItem
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAuthUser返回参数结构体
 */
export interface DescribeAuthUserResponse {
  /**
   * <p>用户对象</p>
   */
  User?: AuthUser
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 控制模型启用和停止
 */
export interface AIModelStatus {
  /**
   * <p>模型名称</p>
   */
  Model?: string
  /**
   * <p>开关状态</p><p>枚举值：</p><ul><li>ENABLE： 打开模型</li><li>DISABLE： 关闭模型</li></ul>
   */
  Status?: string
}

/**
 * ModifyStorageSource返回参数结构体
 */
export interface ModifyStorageSourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名访问来源配置
 */
export interface AccessSourceSetting {
  /**
   * <p>来源类型</p><p>枚举值：</p><ul><li>PUBLIC： 公网请求</li><li>VPC： VPC 请求</li></ul>
   */
  SourceType?: string
  /**
   * <p>来源网络类型</p><p>枚举值：</p><ul><li>PUBLIC： 公网请求</li><li>VPC： VPC请求</li></ul>
   */
  SourceNetworkType?: string
  /**
   * <p>来源请求状态</p><p>枚举值：</p><ul><li>OPEN： 放通</li><li>CLOSE： 拦截</li></ul>
   */
  Action?: string
  /**
   * <p>是否开启 WOA 鉴权</p><p>枚举值：</p><ul><li>FORCE_AUTH： 强制鉴权</li><li>NO_AUTH： 不鉴权</li></ul><p>默认值：NO_AUTH</p><p>仅 SourceType = WOA 且 Action= OPEN 时生效</p>
   */
  WOAAuth?: string
  /**
   * <p>WOA 鉴权需要的 Token</p><p>仅 Source Type=WOA 且 WOAAuth = FORCE_AUTH 时必填</p>
   */
  AuthToken?: string
  /**
   * <p>VPC 白名单信息</p><p>仅 SourceType = VPC 时有效; 不传表示不修改</p>
   */
  VPCWhiteList?: VPCWhiteListConfig
}

/**
 * 每日用量详情结构
 */
export interface DailyUsageList {
  /**
   * <p>资源点用量</p>
   */
  Credits?: number
  /**
   * <p>资源点用量日期</p><p>参数格式：YYYY-MM-DD</p>
   */
  Date?: string
  /**
   * <p>原始资源用量</p>
   */
  UsageValue?: number
}

/**
 * RenewEnv请求参数结构体
 */
export interface RenewEnvRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 续费周期，单位：月。
默认值为 1，即续费1个月。
   */
  Period?: number
  /**
   * 是否自动选择代金券支付。
   */
  AutoVoucher?: boolean
}

/**
 * DescribeClient返回参数结构体
 */
export interface DescribeClientResponse {
  /**
   * 客户端的唯一标识符（Client ID），在 OAuth/OIDC 授权流程中作为 client_id 参数使用。创建时仅可传入环境 ID 或留空：传入环境 ID 时将直接使用该值作为客户端 ID（一个环境仅允许一个）；留空时由系统自动生成与环境 ID 关联的唯一 ID。创建后不可修改。
   */
  Id?: string
  /**
   * 客户端的创建时间，格式遵循 ISO 8601 标准（如：2024-01-01T00:00:00Z），由系统自动生成，不可手动修改。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreatedAt?: string
  /**
   * 客户端信息的最后修改时间，格式遵循 ISO 8601 标准（如：2024-01-01T00:00:00Z），每次更新应用配置时由系统自动更新。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UpdatedAt?: string
  /**
   * Refresh Token 的有效期，单位为秒。超过该时间后 Refresh Token 将失效，用户需重新登录。取值范围：最小 1800 秒（30 分钟），最大 2592000 秒（30 天），超出上限将自动截断为 30 天。若不设置则默认为 30 天。当该值小于等于 7200 秒时，系统会自动将 AccessTokenExpiresIn 调整为 RefreshTokenExpiresIn - 660 秒。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RefreshTokenExpiresIn?: number
  /**
   * Access Token 的有效期，单位为秒。超过该时间后 Access Token 将失效，需通过 Refresh Token 换取新的 Access Token。若不设置则默认为 7200 秒（2 小时）。设置值小于 1800 秒时将被忽略，使用系统默认值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AccessTokenExpiresIn?: number
  /**
   * 单个用户在该客户端下允许同时登录的最大会话数量。取值范围：-1 至 50。-1 表示不限制设备数量；0 或不填默认按 User-Agent 区分设备（相同 User-Agent 共享一个会话，不同 User-Agent 各独立一个会话）；1 表示单设备登录，新登录将踢出旧会话；大于 1 时按真实设备 ID 限制，超出限制后最早登录的会话将被自动踢出。
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxDevice?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateCustomAuthProvider返回参数结构体
 */
export interface CreateCustomAuthProviderResponse {
  /**
   * <p>创建后的Provider</p>
   */
  Provider?: CustomAuthProvider
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAIModel返回参数结构体
 */
export interface UpdateAIModelResponse {
  /**
   * <p>更新数量</p>
   */
  Count?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyEnvPlan返回参数结构体
 */
export interface ModifyEnvPlanResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCreditsUsageDetail返回参数结构体
 */
export interface DescribeCreditsUsageDetailResponse {
  /**
   * <p>用量数据</p>
   */
  Usages?: Array<EnvPkgCreditsUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 会话参数

同[SessionConfig](https://document.capi.woa.com/document/product/583/17244#SessionConfig)
 */
export interface SessionConfig {
  /**
   * <p>session 来源，三选一：&#39;HEADER&#39;, &#39;COOKIE&#39;, &#39;QUERY_STRING&#39;</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionSource?: string
  /**
   * <p>session 名称，以字母开头，非首字母可包含数字、字母、下划线、中划线，长度5-40个字符</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionName?: string
  /**
   * <p>最大并发会话数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaximumConcurrencySessionPerInstance?: number
  /**
   * <p>生命周期</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaximumTTLInSeconds?: number
  /**
   * <p>空闲时长</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaximumIdleTimeInSeconds?: number
  /**
   * <p>session 对应的路径信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SessionPath?: string
  /**
   * <p>自动销毁 FATAL、自动暂停PAUSE， 只有启动安全隔离的时候才会有</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IdleTimeoutStrategy?: string
}

/**
 * ListPGUserMigrations返回参数结构体
 */
export interface ListPGUserMigrationsResponse {
  /**
   * <p>总数量</p>
   */
  Total?: number
  /**
   * <p>已应用最新版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  LatestVersion?: string
  /**
   * <p>已应用migration列表</p>
   */
  Migrations?: Array<MigrationSummary>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTPServiceSecuritySet 安全防控配置（域名维度）。仅支持自定义域名。
BASIC 支持 Referer、客户端 IP、UA 防护；PRECISE 支持 URL 路径、完整 URI、请求方法、Host、客户端 IP、Referer、UA 及自定义请求头条件。
规则优先级说明：仅 PRECISE 支持 Priority，数值越小优先级越高，未设置按 0 处理；同优先级按 OBSERVE → ALLOW → DENY 顺序评估。OBSERVE 命中后继续评估，ALLOW/DENY 命中后终止。
 */
export interface HTTPServiceSecuritySet {
  /**
   * <p>安全规则列表</p><p>入参限制：基础防护默认最多 100 条，精确匹配最多 5 条；精确匹配实际可用数量受环境套餐限制</p>
   */
  Rules?: Array<HTTPServiceSecurityRule>
}

/**
 * CreatePlatformHTTPServiceRoute请求参数结构体
 */
export interface CreatePlatformHTTPServiceRouteRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>域名路由信息</p>
   */
  Domain: HTTPServiceDomainParam
}

/**
 * CLS日志单条信息
 */
export interface LogObject {
  /**
   * 日志属于的 topic ID
   */
  TopicId?: string
  /**
   * 日志主题的名字
   */
  TopicName?: string
  /**
   * 日志时间
   */
  Timestamp?: string
  /**
   * 日志内容
   */
  Content?: string
  /**
   * 采集路径
   */
  FileName?: string
  /**
   * 日志来源设备
   */
  Source?: string
}

/**
 * DestroyStaticStore返回参数结构体
 */
export interface DestroyStaticStoreResponse {
  /**
   * 条件任务结果(succ/fail)
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAIModels请求参数结构体
 */
export interface DescribeAIModelsRequest {
  /**
   * 环境id
   */
  EnvId: string
}

/**
 * ModifyDatabaseACL返回参数结构体
 */
export interface ModifyDatabaseACLResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * migration 执行计划
 */
export interface MigrationPlanItem {
  /**
   * <p>migration 版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  Version?: string
  /**
   * <p>migration 版本名</p><p>参数格式：仅允许小写字母和下划线</p>
   */
  Name?: string
  /**
   * <p>migration query sql checksum</p><p>服务端自动生成，同版本不同checksum会拒绝执行</p>
   */
  Checksum?: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>applied： 已应用</li><li>pending： 待执行</li></ul>
   */
  Status?: string
  /**
   * <p>标记请求来源</p>
   */
  Source?: string
  /**
   * <p>被归入该分组的原因，比如not_applied、checksum_matched</p>
   */
  Reason?: string
}

/**
 * CreateMySQL返回参数结构体
 */
export interface CreateMySQLResponse {
  /**
   * 开通结果
   */
  Data?: CreateMySQLResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuthDomain返回参数结构体
 */
export interface DeleteAuthDomainResponse {
  /**
   * 删除的域名个数
   */
  Deleted?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云函数公网访问配置
 */
export interface PublicNetConfig {
  /**
   * 是否开启公网访问能力取值['DISABLE','ENABLE']
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicNetStatus?: string
  /**
   * Eip配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  EipConfig?: EipConfig
}

/**
 * DeleteTable请求参数结构体
 */
export interface DeleteTableRequest {
  /**
   * 待删除的表名
   */
  TableName: string
  /**
   * FlexDB实例ID
   */
  Tag?: string
  /**
   * 云开发环境ID
   */
  EnvId?: string
  /**
   * MongoDB连接器配置
   */
  MongoConnector?: MongoConnector
}

/**
 * DownloadFunction返回参数结构体
 */
export interface DownloadFunctionResponse {
  /**
   * <p>调用SCF报错的错误码</p>
   */
  SCFErrorCode?: string
  /**
   * <p>调用SCF报错的错误信息</p>
   */
  SCFErrorMsg?: string
  /**
   * <p>返回的不跨域url</p>
   */
  Url?: string
  /**
   * <p>函数的SHA256编码</p>
   */
  CodeSha256?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 修改资源基础权限结果
 */
export interface ModifyResourcePermissionResult {
  /**
   * 是否成功
   */
  Success?: boolean
}

/**
 * DescribeEnvs返回参数结构体
 */
export interface DescribeEnvsResponse {
  /**
   * <p>环境信息列表</p>
   */
  EnvList?: Array<EnvInfo>
  /**
   * <p>环境个数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetProviders返回参数结构体
 */
export interface GetProvidersResponse {
  /**
   * 总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
  /**
   * 三方认证源列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<Provider>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePlatformHTTPServiceRoute返回参数结构体
 */
export interface CreatePlatformHTTPServiceRouteResponse {
  /**
   * <p>归属权校验不通过返回信息，根据校验信息配置dns或者文件验证，可通过VerifyHTTPServiceRoute接口验证归属权是否通过</p>
   */
  OwnershipVerification?: OwnershipVerificationInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatforms请求参数结构体
 */
export interface DescribePlatformsRequest {
  /**
   * <p>平台版套餐id列表</p><p>默认值：若不指定，则分页返回当前账号下所有平台版资源</p>
   */
  PlatformIds?: Array<string>
  /**
   * <p>分页限制</p><p>取值范围：[10, 100]</p><p>默认值：10</p>
   */
  Limit?: number
  /**
   * <p>分页偏移量</p><p>默认值：0</p>
   */
  Offset?: number
}

/**
 * PurgeHTTPServiceCache返回参数结构体
 */
export interface PurgeHTTPServiceCacheResponse {
  /**
   * <p>需要刷新的缓存类型：TCBCDN 或 EO</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul>
   */
  CacheType?: string
  /**
   * <p>刷新任务ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RunSql请求参数结构体
 */
export interface RunSqlRequest {
  /**
   * 要执行的SQL语句
   */
  Sql: string
  /**
   * 云开发环境ID
   */
  EnvId: string
  /**
   * 数据库连接器实例信息
   */
  DbInstance?: DbInstance
  /**
   * 是否只读；当 `true` 时仅允许以 `SELECT/WITH/SHOW/DESCRIBE/DESC/EXPLAIN` 开头的 SQL
   */
  ReadOnly?: boolean
}

/**
 * ModifyPlatformEnv请求参数结构体
 */
export interface ModifyPlatformEnvRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>环境状态</p><p>枚举值：</p><ul><li>ENABLE： 启用环境</li><li>DISABLE： 禁用环境</li></ul>
   */
  Status?: string
}

/**
 * 云函数Layer版本
 */
export interface FunctionLayer {
  /**
   * <p>层名称</p>
   */
  LayerName?: string
  /**
   * <p>层版本号</p>
   */
  LayerVersion?: number
}

/**
 * tke集群信息
 */
export interface TkeClusterInfo {
  /**
   * 集群ID
   */
  ClusterId?: string
  /**
   * 集群的vpcId
   */
  VpcId?: string
  /**
   * 版本内网CLB所在子网Id
   */
  VersionClbSubnetId?: string
}

/**
 * HTTPService 缓存配置（域名维度）
 */
export interface HTTPServiceCacheSet {
  /**
   * <p>HTTPService 缓存配置列表。Rules 按数组顺序为优先级顺序，Rules[n-1] 优先级最高</p>
   */
  Rules?: Array<HTTPServiceCacheRule>
}

/**
 * ModifyEnvExtra返回参数结构体
 */
export interface ModifyEnvExtraResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 域名归属权验证指引信息
 */
export interface OwnershipVerificationInfo {
  /**
   * <p>归属权校验的域名</p>
   */
  Domain?: string
  /**
   * <p>归属权校验dns校验信息</p>
   */
  DnsVerification?: Array<OwnershipVerificationDnsInfo>
  /**
   * <p>归属权校验文件校验信息</p>
   */
  FileVerification?: Array<OwnershipVerificationFileInfo>
}

/**
 * http访问服务客户端限频
 */
export interface HTTPServiceQPSPerClient {
  /**
   * <p>客户端维度限频标识。限制当前资源被单个客户端调用的频率，客户端标识支持 用户ID（UserID） 或 客户端 IP（ClientIP）。UserID 包括 云开发用户 ID 或 微信 openid，如果请求无 UserID 信息，则不会限制。</p><p>枚举值：</p><ul><li>UserID： 云开发用户 ID 或 微信 openid</li><li>ClientIP： 客户端ip</li></ul>
   */
  LimitBy?: string
  /**
   * <p>客户端限频值，0或者-1不限制</p><p>取值范围：[0, 30]</p>
   */
  LimitValue?: number
}

/**
 * DescribeSafeRule返回参数结构体
 */
export interface DescribeSafeRuleResponse {
  /**
   * 规则内容
注意：此字段可能返回 null，表示取不到有效值。
   */
  Rule?: string
  /**
   * 权限标签。包含以下取值：
<li> READONLY：所有用户可读，仅创建者和管理员可写</li>
<li> PRIVATE：仅创建者及管理员可读写</li>
<li> ADMINWRITE：所有用户可读，仅管理员可写</li>
<li> ADMINONLY：仅管理员可读写</li>
<li> CUSTOM：自定义安全规则</li>
   */
  AclTag?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteCustomAuthProvider返回参数结构体
 */
export interface DeleteCustomAuthProviderResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvAccountCircle返回参数结构体
 */
export interface DescribeEnvAccountCircleResponse {
  /**
   * 环境计费周期开始时间
   */
  StartTime?: string
  /**
   * 环境计费周期结束时间
   */
  EndTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 多因子认证登录配置，用于管理 MFA（Multi-Factor Authentication）相关设置。包括 MFA 总开关、短信验证、邮箱验证、强制绑定手机号、TOTP 动态验证码等认证方式的独立开关配置。当 MFA 总开关（On）开启时，用户在登录后需完成额外的身份验证步骤。各子开关可独立控制具体的验证方式。不传则不修改当前配置。
 */
export interface MFALoginConfig {
  /**
   * MFA 多因子认证开关。取值范围：
TRUE：开启 MFA 多因子认证
FALSE：关闭 MFA 多因子认证
不传则不修改当前配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  On?: string
  /**
   * 短信验证开关，控制是否在 MFA 流程中启用短信验证码校验。取值范围：
TRUE：开启短信验证
FALSE：关闭短信验证
不传则不修改当前配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sms?: string
  /**
   * 邮箱验证开关，控制是否在 MFA 流程中启用邮箱验证码校验。取值范围：
TRUE：开启邮箱验证
FALSE：关闭邮箱验证
不传则不修改当前配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Email?: string
  /**
   * 强制绑定手机号开关，控制用户在完成 MFA 认证前是否必须绑定手机号。取值范围：
TRUE：要求绑定手机号
FALSE：不要求绑定手机号
不传则不修改当前配置。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RequiredBindPhone?: string
}

/**
 * PurgeHTTPServiceCache请求参数结构体
 */
export interface PurgeHTTPServiceCacheRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>HTTPService域名</p>
   */
  Domain: string
  /**
   * <p>Targets</p><p>参数格式：Targets 刷新目标列表，语义随 PurgeType 变化</p><p>入参限制：单次请求最多传 20 个 Target，单条 URL/prefix/host 最长 2048</p>
   */
  Targets: Array<string>
  /**
   * <p>需要刷新的缓存类型：CDN 或 EO</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul><p>默认值：EO</p>
   */
  CacheType?: string
  /**
   * <p>PurgeType 刷新方式（purge 粒度），TCBCDN仅支持purge_url</p><p>枚举值：</p><ul><li>PURGE_URL： URL 列表（需含协议，如 https://a.com/b.jpg）</li><li>PURGE_PREFIX： URL 前缀列表（需含协议，如 https://a.com/dir/），仅EO支持</li><li>PURGE_HOST： Hostname 列表（可为 host 或 http(s)://host），仅EO支持</li></ul><p>默认值：PURGE_URL</p>
   */
  PurgeType?: string
}

/**
 * CreateTable请求参数结构体
 */
export interface CreateTableRequest {
  /**
   * 数据表名；长度不超过96个字符，可以为英文字母、数字、下划线(_)和短横线(-)的组合，且不能以下划线开头
   */
  TableName: string
  /**
   * FlexDB实例ID，如：tnt-nl7hjzasw
   */
  Tag?: string
  /**
   * FlexDB数据库权限信息
   */
  PermissionInfo?: PermissionInfo
  /**
   * 云开发环境ID
   */
  EnvId?: string
  /**
   * MongoDB连接器配置
   */
  MongoConnector?: MongoConnector
}

/**
 * 查询HTTP访问服务输出的域名信息，每个域名内包含所有路由信息
 */
export interface HTTPServiceDomain {
  /**
   * <p>域名</p>
   */
  Domain?: string
  /**
   * <p>域名类型。 HTTPSERVICE: HTTP访问服务，CBR: 云托管服务，ANYSERVICE: 任意服务，AI_AGENT: AI agent，VM: 主机，INTEGRATION_CALLBACK: 集成回调</p>
   */
  DomainType?: string
  /**
   * <p>绑定类型。默认DIRECT。DIRECT: 直连到HTTP访问服务， CDN: 接入云开发CDN，CUSTOM: 自定义接入类型（其他CDN或者WAF）</p><p>枚举值：</p><ul><li>DIRECT： 直连到HTTP访问服务</li><li>CDN： 接入云开发CDN（即将下线）</li><li>EO： 接入云开发EdgeOne</li><li>CUSTOM： 自定义接入类型（其他CDN或者WAF）</li><li>NONE： 不接入，当使用泛域名接入时，可通过NONE来接入子域名，子域名证书及协议继承泛域名</li></ul><p>默认值：DIRECT</p>
   */
  AccessType?: string
  /**
   * <p>证书ID。当前账户下SSL平台的证书ID</p>
   */
  CertId?: string
  /**
   * <p>协议类型。默认HTTP_AND_HTTPS。HTTP_AND_HTTPS: 同时开启http和https，HTTP_TO_HTTPS: http重定向成https，HTTPS_TO_HTTP: https重定向成http。如果未配置证书无法访问https或者进行重定向</p>
   */
  Protocol?: string
  /**
   * <p>配置DNS解析的CNAME。根据AccessType返回不同的CNAME值。</p>
   */
  Cname?: string
  /**
   * <p>是否是默认域名</p>
   */
  IsDefault?: boolean
  /**
   * <p>域名开启状态</p>
   */
  Enable?: boolean
  /**
   * <p>状态。</p><p>枚举值：</p><ul><li>PROCESSING： 处理中</li><li>FAIL： 失败</li><li>EO_PENDING_VERIFICATION： 待验证edgeone归属权</li><li>SUCCESS： 成功</li></ul>
   */
  Status?: string
  /**
   * <p>DNS解析状态</p><p>枚举值：</p><ul><li>OK： 正常，命中目标 cname</li><li>EMPTY： 解析为空，域名尚未配置 CNAME 或未生效</li><li>INVALID： 异常，解析到其他非目标地址</li></ul>
   */
  DNSStatus?: string
  /**
   * <p>是否CNAME到平台任一网关入口，默认接入/CDN/EO，不含CustomCname</p><p>枚举值：</p><ul><li>EMPTY： 解析为空</li><li>OK： 命中</li><li>INVALID：  解析到其他非目标地址</li></ul>
   */
  PlatformCnameDNSStatus?: string
  /**
   * <p>HTTP访问服务路由信息</p>
   */
  Routes?: Array<HTTPServiceRoute>
  /**
   * <p>扩展字段，内部包含headers处理等</p>
   */
  Extension?: HTTPServiceExtension
  /**
   * <p>域名创建时间，格式  YYYY-MM-DDTHH:mm:ss±HH:mm，时区为 UTC+8</p>
   */
  CreateTime?: string
  /**
   * <p>域名更新时间，格式  YYYY-MM-DDTHH:mm:ss±HH:mm，时区为 UTC+8</p>
   */
  UpdateTime?: string
}

/**
 * 构建密钥
 */
export interface BuildSecret {
  /**
   * <p>标准化为 DNS Label 风格；构建时注入为 $SECRET_&lt;NAME&gt;（同时也提供原大写形式 $SECRET_&lt;NAME_UPPERCASE&gt;）</p>
   */
  Name?: string
  /**
   * <p>平台 AES 加密落库；DescribeVersion 永不回显明文</p>
   */
  Value?: string
}

/**
 * RepairPGUserMigrationHistory返回参数结构体
 */
export interface RepairPGUserMigrationHistoryResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCustomAuthProviders返回参数结构体
 */
export interface DescribeCustomAuthProvidersResponse {
  /**
   * <p>Provider列表</p>
   */
  Providers?: Array<CustomAuthProvider>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VerifyPlatformHTTPServiceRoute请求参数结构体
 */
export interface VerifyPlatformHTTPServiceRouteRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>域名路由信息</p>
   */
  Domain: HTTPServiceDomainParam
}

/**
 * CreateUser请求参数结构体
 */
export interface CreateUserRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * 用户名，用户名规则：1. 长度1-64字符 2. 只能包含大小写英文字母、数字和符号 . _ - 3. 只能以字母或数字开头 4. 不能重复
   */
  Name: string
  /**
   * 用户ID，最多64字符，如不传则系统自动生成
   */
  Uid?: string
  /**
   * 用户类型：internalUser-内部用户、externalUser-外部用户，默认internalUser（内部用户）
   */
  Type?: string
  /**
   * 密码，传入Uid时密码可不传。密码规则：1. 长度8-32字符（推荐12位以上） 2. 不能以特殊字符开头 3. 至少包含以下四项中的三项：小写字母a-z、大写字母A-Z、数字0-9、特殊字符()!@#$%^&*\|?><_-
   */
  Password?: string
  /**
   * 用户状态：ACTIVE（激活）、BLOCKED（冻结），默认激活
   */
  UserStatus?: string
  /**
   * 用户昵称，长度2-64字符
   */
  NickName?: string
  /**
   * 手机号，不能重复
   */
  Phone?: string
  /**
   * 邮箱地址，不能重复
   */
  Email?: string
  /**
   * 头像链接，可访问的公网URL
   */
  AvatarUrl?: string
  /**
   * 用户描述，最多200字符
   */
  Description?: string
}

/**
 * CreateApiKey返回参数结构体
 */
export interface CreateApiKeyResponse {
  /**
   * API Key 的唯一标识符，由系统基于 JWT Access Token Hash 自动生成。后续对该 API Key 进行查询、修改名称或删除操作时，均需使用该值作为定位参数
   */
  KeyId?: string
  /**
   * API Key 的名称，即创建时传入的 KeyName 参数值。对于 publish_key 类型，该值固定为 publish_key
   */
  Name?: string
  /**
   * API Key 的令牌值（JWT 格式），用于服务端接口调用时的身份认证。出于安全考虑，仅在创建时返回一次完整明文；后续通过列表查询接口获取时，api_key 类型将进行脱敏处理；publish_key 类型始终返回完整明文。请在创建后妥善保存
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiKey?: string
  /**
   * API Key 的过期时间。对于 api_key 类型：若创建时未指定有效期，则该字段不返回，表示永不过期；若指定了有效期，则返回具体的过期时间。对于 publish_key 类型：始终返回，固定为 2099 年
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireAt?: string
  /**
   * API Key 的创建时间。对于 api_key 类型：为实际创建该 Key 时的时间。对于 publish_key 类型：若环境下已存在 publish_key，则返回首次创建的时间而非本次调用时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateAt?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformEnvUsage请求参数结构体
 */
export interface DescribePlatformEnvUsageRequest {
  /**
   * <p>环境Id</p>
   */
  EnvId: string
  /**
   * <p>查询用量起始时间</p><p>参数格式：YYYY-MM-DD</p>
   */
  StartDate?: string
  /**
   * <p>查询用量结束时间</p><p>参数格式：YYYY-MM-DD</p>
   */
  EndDate?: string
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Storage： 云存储</li><li>Function： 云函数</li><li>Database： 数据库</li></ul>
   */
  ResourceTypes?: Array<string>
  /**
   * <p>是否展示用量明细</p>
   */
  NeedUsageDetails?: boolean
}

/**
 * CreateAIModel请求参数结构体
 */
export interface CreateAIModelRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>分组名</p><p>入参限制：不允许以 cloudbase 为前缀</p>
   */
  GroupName: string
  /**
   * <p>模型服务地址</p>
   */
  BaseUrl?: string
  /**
   * <p>模型名列表</p>
   */
  Models?: Array<AIModel>
  /**
   * <p>分组备注</p>
   */
  Remark?: string
  /**
   * <p>模型状态,  1: 开启, 2: 关闭</p>
   */
  Status?: number
  /**
   * <p>模型密钥</p>
   */
  Secret?: AIModelSecret
}

/**
 * DescribeEnvInfo返回参数结构体
 */
export interface DescribeEnvInfoResponse {
  /**
   * <p>环境资源详情</p>
   */
  EnvInfo?: EnvInfoInner
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGatewayVersions请求参数结构体
 */
export interface DescribeGatewayVersionsRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * 网关id
   */
  GatewayId: string
  /**
   * 版本名
   */
  VersionName?: string
}

/**
 * DescribeQuotaData请求参数结构体
 */
export interface DescribeQuotaDataRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * <li> 指标名: </li>
<li> StorageSizepkg: 当月存储空间容量, 单位MB </li>
<li> StorageReadpkg: 当月存储读请求次数 </li>
<li> StorageWritepkg: 当月存储写请求次数 </li>
<li> StorageCdnOriginFluxpkg: 当月CDN回源流量, 单位字节 </li>
<li> StorageCdnOriginFluxpkgDay: 当日CDN回源流量, 单位字节 </li>
<li> StorageReadpkgDay: 当日存储读请求次数 </li>
<li> StorageWritepkgDay: 当日写请求次数 </li>
<li> CDNFluxpkg: 当月CDN流量, 单位为字节 </li>
<li> CDNFluxpkgDay: 当日CDN流量, 单位为字节 </li>
<li> FunctionInvocationpkg: 当月云函数调用次数 </li>
<li> FunctionGBspkg: 当月云函数资源使用量, 单位Mb*Ms </li>
<li> FunctionFluxpkg: 当月云函数流量, 单位千字节(KB) </li>
<li> FunctionInvocationpkgDay: 当日云函数调用次数 </li>
<li> FunctionGBspkgDay: 当日云函数资源使用量, 单位Mb*Ms </li>
<li> FunctionFluxpkgDay: 当日云函数流量, 单位千字节(KB) </li>
<li> DbSizepkg: 当月数据库容量大小, 单位MB </li>
<li> DbReadpkg: 当日数据库读请求数 </li>
<li> DbWritepkg: 当日数据库写请求数 </li>
<li> StaticFsFluxPkgDay: 当日静态托管流量 </li>
<li> StaticFsFluxPkg: 当月静态托管流量</li>
<li> StaticFsSizePkg: 当月静态托管容量 </li>
<li> TkeCpuUsedPkg: 当月容器托管CPU使用量，单位核*秒 </li>
<li> TkeCpuUsedPkgDay: 当天容器托管CPU使用量，单位核*秒 </li>
<li> TkeMemUsedPkg: 当月容器托管内存使用量，单位MB*秒 </li>
<li> TkeMemUsedPkgDay: 当天容器托管内存使用量，单位MB*秒 </li>
<li> CodingBuildTimePkgDay: 当天容器托管构建时间使用量，单位毫秒 </li>
<li> TkeHttpServiceNatPkgDay: 当天容器托管流量使用量，单位B </li>
<li> CynosdbCcupkg: 当月微信云托管MySQL CCU使用量，单位个  （需要除以1000）</li>
<li> CynosdbStoragepkg: 当月微信云托管MySQL 存储使用量，单位MB  （需要除以1000）</li>
<li> CynosdbCcupkgDay: 当天微信云托管MySQL 存储使用量，单位个 （需要除以1000） </li>
<li> CynosdbStoragepkgDay: 当天微信云托管MySQL 存储使用量，单位MB （需要除以1000） </li>
   */
  MetricName: string
  /**
   * 资源ID, 目前仅对云函数、容器托管相关的指标有意义。云函数(FunctionInvocationpkg, FunctionGBspkg, FunctionFluxpkg)、容器托管（服务名称）。如果想查询某个云函数的指标则在ResourceId中传入函数名; 如果只想查询整个namespace的指标, 则留空或不传。
   */
  ResourceID?: string
}

/**
 * 查询开通Mysql结果
 */
export interface DescribeCreateMySQLResult {
  /**
   * 状态 notexist | init | doing | success | fail
   */
  Status?: string
  /**
   * 失败原因
注意：此字段可能返回 null，表示取不到有效值。
   */
  FailReason?: string
  /**
   * 是否已被冻结（只在 Status=success时有效）
   */
  FreezeStatus?: boolean
}

/**
 * ModifyPGInstanceSpec请求参数结构体
 */
export interface ModifyPGInstanceSpecRequest {
  /**
   * <p>环境 id</p>
   */
  EnvId: string
  /**
   * <p>cpu 核数</p><p>单位：核数</p>
   */
  Cpu?: number
  /**
   * <p>内存容量</p><p>单位：GB</p>
   */
  Memory?: number
  /**
   * <p>磁盘容量</p><p>单位：GB</p>
   */
  Storage?: number
  /**
   * <p>类型</p><p>枚举值：</p><ul><li>0： 立即执行</li><li>1： 指定时间执行</li><li>2： 维护时间执行</li></ul>
   */
  SwitchTag?: number
  /**
   * <p>SwitchTag=1 时，启动时间</p><p>参数格式：YYYY-MM-dd HH:mm:ss</p>
   */
  SwitchStartTime?: string
  /**
   * <p>SwitchTag=1 时结束时间</p><p>参数格式：YYYY-MM-dd HH:mm:ss</p>
   */
  SwitchEndTime?: string
  /**
   * <p>预检</p>
   */
  DryRun?: boolean
  /**
   * <p>实例Cpu 核数</p><p>取值范围：[0.1, 1024]</p><p>单位：核数</p><p>当 CpuCores 和 Cpu 共存时，优先 CpuCores 生效</p>
   */
  CpuCores?: number
}

/**
 * 触发器类型
 */
export interface FunctionTrigger {
  /**
   * <p>触发器最后修改时间</p>
   */
  ModTime: string
  /**
   * <p>触发器类型</p>
   */
  Type: string
  /**
   * <p>触发器详细配置</p>
   */
  TriggerDesc: string
  /**
   * <p>触发器名称</p>
   */
  TriggerName: string
  /**
   * <p>触发器创建时间</p>
   */
  AddTime: string
}

/**
 * CreatePlatformEnv返回参数结构体
 */
export interface CreatePlatformEnvResponse {
  /**
   * <p>环境id</p>
   */
  EnvId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FlexDB数据库权限信息
 */
export interface PermissionInfo {
  /**
   * "READONLY",   //公有读，私有写。所有用户可读，仅创建者及管理员可写  
"PRIVATE",    //私有读写，仅创建者及管理员可读写  
"ADMINWRITE", //所有用户可读，仅管理员可写  
"ADMINONLY",  //仅管理员可操作  
"CUSTOM",     // 安全规则
   */
  AclTag: string
  /**
   * 云开发环境ID
   */
  EnvId: string
  /**
   * 自定义规则
   */
  Rule?: string
}

/**
 * VerifyHTTPServiceRoute单项前置校验结果
 */
export interface VerifyHTTPServiceRouteCheckItem {
  /**
   * <p>检查状态</p><p>枚举值：</p><ul><li>PASS： 通过</li><li>SKIPPED： 跳过（无需校验，视为通过）</li><li>FAIL： 失败</li></ul><p>默认值：SKIPPED</p>
   */
  Status?: string
  /**
   * <p>前置校验子项失败原因枚举，仅在 Status=FAIL 时有值，供前端根据 Code 精确渲染提示与操作指引</p><p>枚举值：</p><ul><li>INTERNAL_CHECK_ERROR： 预检过程中依赖服务/内部资源异常</li><li>OWNERSHIP_DNS_LOOKUP_FAILED： DNS解析失败</li><li>OWNERSHIP_VERIFY_FAILED： DNS记录内容与预期dns记录值不匹配</li><li>CERT_VERIFY_FAILED： 证书校验失败：不匹配当前域名 / 已过期 / 不属于当前 uin 等</li><li>QUOTA_EXCEEDED： 域名或路径数量超出配额限制</li><li>ROUTE_CONFLICT： 存在同域名下已被占用的路径，前端应提示用户修改路径</li><li>DOMAIN_IN_USE： 域名已被其他环境占用，无法在当前环境接入</li><li>NON_INTERNAL_ACCOUNT： 使用了内部域名但当前账号不是内部账号</li><li>DOMAIN_IN_BLACKLIST： 域名被列入黑名单，禁止接入</li><li>CDN_RESOURCE_PROCESSING： CDN 资源正处于变更中，需稍后重试</li><li>CDN_RESOURCE_OFFLINE： CDN 资源已下线，需重新上线后才能绑定</li><li>EO_OWNERSHIP_VERIFY_FAILED： EdgeOne 侧归属权未通过，响应体中 OwnershipVerification 会给出，EdgeOne要求配置的 DNS/文件 verification 指引</li><li>EO_DOMAIN_NOT_ICP： EdgeOne 检测到域名未备案</li><li>EO_DOMAIN_IN_USE： EdgeOne 检测到域名已被其他账号接入 EdgeOne</li></ul>
   */
  Code?: string
  /**
   * <p>详细描述；Skipped 时给出跳过原因；Pass 时可为空</p>
   */
  Message?: string
  /**
   * <p>域名归属权验证指引信息，仅在所有权校验未通过时有值</p>
   */
  OwnershipVerification?: OwnershipVerificationInfo
}

/**
 * DownloadFunction请求参数结构体
 */
export interface DownloadFunctionRequest {
  /**
   * <p>函数的名称</p>
   */
  FunctionName: string
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>函数的版本</p>
   */
  Qualifier?: string
}

/**
 * DeleteAuthDomain请求参数结构体
 */
export interface DeleteAuthDomainRequest {
  /**
   * 开发者的环境ID
   */
  EnvId: string
  /**
   * 域名ID列表，支持批量传递
   */
  DomainIds: Array<string>
}

/**
 * CreateBillDeal请求参数结构体
 */
export interface CreateBillDealRequest {
  /**
   * 当前下单的操作类型，可取[purchase,renew,modify]三种值，分别代表新购，续费，变配。
   */
  DealType: string
  /**
   * 购买的产品类型，可取[tcb-baas,tcb-promotion,tcb-package], 分别代表baas套餐、大促包、资源包
   */
  ProductType: string
  /**
   * 目标下单产品/套餐Id。
对于云开发环境套餐，可通过 DescribeBaasPackageList 接口获取，对应其出参的PackageName
   */
  PackageId: string
  /**
   * 默认只下单不支付，为ture则下单并支付。
如果需要下单并支付，请确保账户下有足够的余额，否则会导致下单失败。
   */
  CreateAndPay?: boolean
  /**
   * 购买时长，与TimeUnit字段搭配使用。
   */
  TimeSpan?: number
  /**
   * 购买时长单位,按各产品规则可选d(天),m(月),y(年),p(一次性)。
对于 云开发环境的 新购和续费，目前仅支持 按月购买（即 TimeUnit=m）。
   */
  TimeUnit?: string
  /**
   * 资源唯一标识。
在云开发环境 续费和变配 场景下必传，取值为环境ID。
   */
  ResourceId?: string
  /**
   * 来源可选[qcloud,miniapp]，默认qcloud。
miniapp表示微信云开发，主要适用于[小程序云开发](https://developers.weixin.qq.com/miniprogram/dev/wxcloudservice/wxcloud/billing/price.html)。

   */
  Source?: string
  /**
   * 环境别名，用于新购云开发环境时，给云开发环境起别名。
仅当 新购云开发环境（DealType=purchase 并且 ProductType=tcb-baas ）时有效。

### 格式要求
- 可选字符： 小写字母(a~z)、数字、减号(-)
- 不能以 减号(-) 开头或结尾
- 不能有连个连续的 减号(-)
- 长度不超过20位
   */
  Alias?: string
  /**
   * 环境id，当购买资源包和大促包时（ProductType取值为tcb-promotion 或 tcb-package）必传，表示资源包在哪个环境下生效。
   */
  EnvId?: string
  /**
   * 开启超限按量。
开启后，当 套餐内的资源点 和 资源包 都用尽后，会自动按量计费。
详见 [计费说明](https://cloud.tencent.com/document/product/876/127357)。
   */
  EnableExcess?: boolean
  /**
   * 变配目标套餐id，对于云开发环境变配场景下必传。
对于云开发环境套餐，可通过 DescribeBaasPackageList 接口获取，对应其出参的PackageName
   */
  ModifyPackageId?: string
  /**
   * jsonstr附加信息
   */
  Extension?: string
  /**
   * 是否自动选择代金券支付。
   */
  AutoVoucher?: boolean
  /**
   * 资源类型。
代表新购环境（DealType=purchase 并且 ProductType=tcb-baas ）时需要发货哪些资源。
可取值：flexdb, cos, cdn, scf

   */
  ResourceTypes?: Array<string>
  /**
   * 环境标签。
 代表新购环境（DealType=purchase 并且 ProductType=tcb-baas ）时需要打的标签。

   */
  EnvTags?: Array<Tag>
}

/**
 * DescribeCloudBaseBuildService请求参数结构体
 */
export interface DescribeCloudBaseBuildServiceRequest {
  /**
   * 环境id
   */
  EnvId: string
  /**
   * 服务名
   */
  ServiceName: string
  /**
   * build类型,枚举值有: cloudbaserun, framework-ci
   */
  CIBusiness?: string
  /**
   * 服务版本
   */
  ServiceVersion?: string
  /**
   * 文件后缀
   */
  Suffix?: string
}

/**
 * SearchClsLog请求参数结构体
 */
export interface SearchClsLogRequest {
  /**
   * 环境唯一ID
   */
  EnvId: string
  /**
   * 查询起始时间条件
   */
  StartTime: string
  /**
   * 查询结束时间条件
   */
  EndTime: string
  /**
   * 查询语句， 例如查询云函数：(src:app OR src:system) AND log:\"START RequestId*\"，  聚合云函数请求状态：* | select request_id, max(status_code) as status  where ((request_id='44738f94-16dd-11f1-****' AND retry_num=0) AND retry_num=0)) AND status_code!=202 group by request_id, retry_num 查询云数据库[文档型]：module:database， 查询云数据库[文档型]事件：module:database AND eventType:(MongoSlowQuery)，MongoSlowQuery为文档型数据库慢查询事件 查询云数据库[SQL型]：module:rdb， 查询云数据库[SQL型]事件：module:rdb AND eventType:(MysqlFreeze OR MysqlRecover OR MysqlSlowQuery)，MysqlFreeze为mysql数据库冻结事件、MysqlRecover为mysql数据库恢复事件、MysqlSlowQuery为mysql数据库慢查询事件 查询审批流：module:workflow， 查询模型：module:model， 查询用户权限：module:auth， 查询大模型：module:llm AND logType:llm-tracelog 查询网关服务调用：logType:accesslog 查询应用发布/删除事件：module:app AND eventType:(AppProdPub OR AppProdDel)，AppProdPub为应用发布事件，AppProdDel为应用删除事件 以上仅为示例语句，实际使用时请根据具体日志内容进行调整，查询语句需严格遵循CLS（Cloud Log Service）语法规范 详细的语法规则请参考官方档：https://cloud.tencent.com/document/product/614/47044
   */
  QueryString: string
  /**
   * 单次要返回的日志条数，单次返回的最大条数为100
   */
  Limit: number
  /**
   * 加载更多使用，透传上次返回的 context 值，获取后续的日志内容，通过游标最多可获取10000条，请尽可能缩小时间范围
   */
  Context?: string
  /**
   * 按时间排序 asc（升序）或者 desc（降序），默认为 desc
   */
  Sort?: string
  /**
   * 是否使用Lucene语法，默认为false
   */
  UseLucene?: boolean
}

/**
 * DescribeAIModels返回参数结构体
 */
export interface DescribeAIModelsResponse {
  /**
   * 模型列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  AIModels?: Array<AIModelGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 云函数
 */
export interface Function {
  /**
   * <p>修改时间</p>
   */
  ModTime?: string
  /**
   * <p>创建时间</p>
   */
  AddTime?: string
  /**
   * <p>运行时</p>
   */
  Runtime?: string
  /**
   * <p>函数名称</p>
   */
  FunctionName?: string
  /**
   * <p>函数ID</p>
   */
  FunctionId?: string
  /**
   * <p>命名空间</p>
   */
  Namespace?: string
  /**
   * <p>函数状态，状态值</p>
   */
  Status?: string
  /**
   * <p>函数状态详情</p>
   */
  StatusDesc?: string
  /**
   * <p>函数描述</p>
   */
  Description?: string
  /**
   * <p>函数标签</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
  /**
   * <p>函数类型，取值为 HTTP 或者 Event</p>
   */
  Type?: string
  /**
   * <p>函数状态失败原因</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatusReasons?: Array<StatusReason>
  /**
   * <p>函数所有版本预置并发内存总和</p>
   */
  TotalProvisionedConcurrencyMem?: number
  /**
   * <p>函数并发保留内存</p>
   */
  ReservedConcurrencyMem?: number
  /**
   * <p>函数异步属性，取值 TRUE 或者 FALSE</p>
   */
  AsyncRunEnable?: string
  /**
   * <p>异步函数是否开启调用追踪，取值 TRUE 或者 FALSE</p>
   */
  TraceEnable?: string
}

/**
 * 静态托管资源信息
 */
export interface StaticStoreInfo {
  /**
   * 环境ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnvId?: string
  /**
   * 静态域名
注意：此字段可能返回 null，表示取不到有效值。
   */
  CdnDomain?: string
  /**
   * COS桶
注意：此字段可能返回 null，表示取不到有效值。
   */
  Bucket?: string
  /**
   * cos区域
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  Regoin?: string
  /**
   * 资源状态:init(初始化)/process(处理中)/online(上线)/destroying(销毁中)/offline(下线))
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: string
  /**
   * 地域
注意：此字段可能返回 null，表示取不到有效值。
   */
  Region?: string
}

/**
 * 云应用路由
 */
export interface CloudAppRoute {
  /**
   * <p>服务跟路由</p>
   */
  Source?: string
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>http-function： HTTP 云函数</li><li>function： 普通云函数</li><li>static-hosting： 静态托管</li></ul>
   */
  ServiceType?: string
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>目标路径，暂不支持</p>
   */
  TargetPath?: string
}

/**
 * DescribeCloudAppVersion请求参数结构体
 */
export interface DescribeCloudAppVersionRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>服务名</p>
   */
  ServiceName: string
  /**
   * <p>部署类型</p>
   */
  DeployType: string
  /**
   * <p>版本名</p>
   */
  VersionName?: string
  /**
   * <p>构建id</p>
   */
  BuildId?: string
}

/**
 * DestroyPlatformEnv返回参数结构体
 */
export interface DestroyPlatformEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 环境变量引用来源配置，支持通过 FieldRef 引用环境级 Secret。
 */
export interface VariableValueFrom {
  /**
   * <p>引用的字段路径配置对象，用于指定引用的环境级 Secret 路径与是否可选。</p>
   */
  FieldRef?: VariableFieldRef
}

/**
 * DescribeCustomAuthProvider请求参数结构体
 */
export interface DescribeCustomAuthProviderRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>Provider标识(custom:开头)。最大 128 字符。</p>
   */
  Identifier: string
  /**
   * <p>身份源类型。SAML / CAS 时必须带 Type。</p><p>枚举值：</p><ul><li>oauth2： 删除oauth类型的身份源</li><li>oidc： 删除oidc类型的身份源</li><li>cas： 删除cas类型的身份源</li><li>saml： 删除saml类型的身份源</li></ul>
   */
  Type?: string
}

/**
 * 云函数公网访问配置
 */
export interface FunctionPublicNetConfig {
  /**
   * 是否开启公网访问能力取值['DISABLE','ENABLE']
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicNetStatus?: string
  /**
   * Eip配置
注意：此字段可能返回 null，表示取不到有效值。
   */
  EipConfig?: FunctionEipConfig
}

/**
 * 云函数配置
 */
export interface PrivateConfig {
  /**
   * 云函数的语言
   */
  Language?: string
}

/**
 * AI模型密钥信息
 */
export interface AIModelSecret {
  /**
   * 密钥来源
   */
  SecretSource?: string
  /**
   * 密钥ID, 和SecretKey一一对应
   */
  SecretId?: string
  /**
   * 密钥Key, 和SecretId一一对应
   */
  SecretKey?: string
  /**
   * ApiKey,SecretKey和ApiKey二选一
   */
  ApiKey?: string
}

/**
 * ModifyEnvAccessControl返回参数结构体
 */
export interface ModifyEnvAccessControlResponse {
  /**
   * <p>本次请求影响的权限数量</p>
   */
  AffectedRows?: number
  /**
   * <p>修改之后，当前的生效的配置</p><p>SourceType = PUBLIC 表示公网链路访问配置 SourceType = VPC 表示 VPC 链路访问配置</p>
   */
  Current?: Array<AccessSourceSetting>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvLimit返回参数结构体
 */
export interface DescribeEnvLimitResponse {
  /**
   * 环境总数上限
   */
  MaxEnvNum?: number
  /**
   * 目前环境总数
   */
  CurrentEnvNum?: number
  /**
   * 免费环境数量上限
   */
  MaxFreeEnvNum?: number
  /**
   * 目前免费环境数量
   */
  CurrentFreeEnvNum?: number
  /**
   * 总计允许销毁环境次数上限
   */
  MaxDeleteTotal?: number
  /**
   * 目前已销毁环境次数
   */
  CurrentDeleteTotal?: number
  /**
   * 每月允许销毁环境次数上限
   */
  MaxDeleteMonthly?: number
  /**
   * 本月已销毁环境次数
   */
  CurrentDeleteMonthly?: number
  /**
   * 微信网关体验版可购买月份数
   */
  MaxFreeTrialNum?: number
  /**
   * 微信网关体验版已购买月份数
   */
  CurrentFreeTrialNum?: number
  /**
   * 转支付限额总数
   */
  ChangePayTotal?: number
  /**
   * 当前已用转支付次数
   */
  CurrentChangePayTotal?: number
  /**
   * 转支付每月限额
   */
  ChangePayMonthly?: number
  /**
   * 本月已用转支付额度
   */
  CurrentChangePayMonthly?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuthUser请求参数结构体
 */
export interface CreateAuthUserRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>邮箱。Email/Phone 至少填一个。最大 320 字符。</p>
   */
  Email?: string
  /**
   * <p>手机号。Email/Phone 至少填一个。最大 32 字符。</p>
   */
  Phone?: string
  /**
   * <p>密码(不传即不设置；显式传空串=设置空密码)。最大 128 字符。</p>
   */
  Password?: string
  /**
   * <p>免验证直接标记邮箱已确认</p>
   */
  EmailConfirm?: boolean
  /**
   * <p>免验证直接标记手机已确认</p>
   */
  PhoneConfirm?: boolean
  /**
   * <p>用户自定义资料。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;username&quot;:&quot;alice&quot;}</p>
   */
  UserMetadata?: string
  /**
   * <p>管理员维度metadata(用户不可改)。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;role&quot;:&quot;admin&quot;}</p>
   */
  AppMetadata?: string
}

/**
 * DescribeTaskResult返回参数结构体
 */
export interface DescribeTaskResultResponse {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务类型</p><p>枚举值：</p><ul><li>PGUserMigration： PG Migrate 任务</li><li>PGDump： PG 数据库整库导出任务</li></ul>
   */
  TaskType?: string
  /**
   * <p>任务状态</p><p>枚举值：</p><ul><li>Failed： 失败</li><li>Succeed： 成功</li><li>Accepted： 已接收</li><li>Running： 运行中</li><li>Pending： 已受理，等待工作流启动</li></ul>
   */
  Status?: string
  /**
   * <p>任务当前执行步骤。PGDump 任务可能为 Queued（排队）、Preparing（准备）、Dumping（导出）、Validating（校验）、Uploading（上传）、Finalizing（收尾）、Completed（完成）；其他任务的步骤由任务类型决定。</p>
   */
  Phase?: string
  /**
   * <p>失败原因。PGDump 任务返回稳定业务码：PGDumpPermissionDenied、PGDumpToolVersionMismatch、PGDumpSizeExceeded、PGDumpTimeout、PGDumpProcessFailed、PGDumpUploadFailed、PGDumpSourceChanged；成功时为空。其他任务按原有失败原因返回。</p>
   */
  Reason?: string
  /**
   * <p>创建时间</p><p>参数格式：2026-05-26T11:26:14+08:00</p>
   */
  CreatedAt?: string
  /**
   * <p>最后更新时间</p><p>参数格式：2026-05-26T11:26:14+08:00</p>
   */
  UpdatedAt?: string
  /**
   * <p>任务参数键值对列表，Value 均为字符串。PGDump 成功任务包含 file_name（文件名）、file_size_bytes（字节数）、checksum_sha256（SHA256）、source_db_version（源库版本）、dump_tool_version（工具版本）、file_expires_at（RFC3339 过期时间）。文件未过期且对象存在时返回 download_url；URL 过期后可重新查询，勿记录或持久化签名 URL。仅对象确认缺失时返回 file_missing=true；文件过期不返回下载 URL。归档查询或签名临时故障返回系统错误，任务终态不变。</p>
   */
  Params?: Array<ObjectKV>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReleaseEnv返回参数结构体
 */
export interface ReleaseEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudBaseRunServerVersion返回参数结构体
 */
export interface DescribeCloudBaseRunServerVersionResponse {
  /**
   * 版本名称
   */
  VersionName?: string
  /**
   * 备注
   */
  Remark?: string
  /**
   * Dockerfile的路径
   */
  DockerfilePath?: string
  /**
   * DockerBuild的目录
   */
  BuildDir?: string
  /**
   * 请使用CPUSize
   */
  Cpu?: number
  /**
   * 请使用MemSize
   */
  Mem?: number
  /**
   * 副本最小值
   */
  MinNum?: number
  /**
   * 副本最大值
   */
  MaxNum?: number
  /**
   * 策略类型
   */
  PolicyType?: string
  /**
   * 策略阈值
   */
  PolicyThreshold?: number
  /**
   * 环境变量
   */
  EnvParams?: string
  /**
   * 创建时间
   */
  CreatedTime?: string
  /**
   * 更新时间
   */
  UpdatedTime?: string
  /**
   * 版本的IP
   */
  VersionIP?: string
  /**
   * 版本的端口号
   */
  VersionPort?: number
  /**
   * 版本状态
   */
  Status?: string
  /**
   * 代码包的名字
   */
  PackageName?: string
  /**
   * 代码版本的名字
   */
  PackageVersion?: string
  /**
   * 枚举（package/repository/image)
   */
  UploadType?: string
  /**
   * Repo的类型(gitlab/github/coding)
   */
  RepoType?: string
  /**
   * 地址
   */
  Repo?: string
  /**
   * 分支
   */
  Branch?: string
  /**
   * 服务名字
   */
  ServerName?: string
  /**
   * 是否对于外网开放
   */
  IsPublic?: boolean
  /**
   * vpc id
   */
  VpcId?: string
  /**
   * 子网实例id
注意：此字段可能返回 null，表示取不到有效值。
   */
  SubnetIds?: Array<string>
  /**
   * 日志采集路径
   */
  CustomLogs?: string
  /**
   * 监听端口
   */
  ContainerPort?: number
  /**
   * 延迟多长时间开始健康检查（单位s）
   */
  InitialDelaySeconds?: number
  /**
   * 镜像地址
   */
  ImageUrl?: string
  /**
   * CPU 大小
   */
  CpuSize?: number
  /**
   * MEM 大小
   */
  MemSize?: number
  /**
   * 是否有Dockerfile：0-default has, 1-has, 2-has not
   */
  HasDockerfile?: number
  /**
   * 基础镜像
   */
  BaseImage?: string
  /**
   * 容器启动入口命令
   */
  EntryPoint?: string
  /**
   * 仓库语言
   */
  RepoLanguage?: string
  /**
   * 自动扩缩容策略组
注意：此字段可能返回 null，表示取不到有效值。
   */
  PolicyDetail?: Array<HpaPolicy>
  /**
   * Tke集群信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  TkeClusterInfo?: TkeClusterInfo
  /**
   * 版本工作负载类型；deployment/deamonset
   */
  TkeWorkloadType?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyClsTopic返回参数结构体
 */
export interface ModifyClsTopicResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 本类型用于UpdateTable接口中描述待创建索引信息
 */
export interface CreateIndex {
  /**
   * 索引名称
   */
  IndexName?: string
  /**
   * 索引结构
   */
  MgoKeySchema?: MgoKeySchema
}

/**
 * DescribeMySQLClusterDetail返回参数结构体
 */
export interface DescribeMySQLClusterDetailResponse {
  /**
   * 集群详情
   */
  Data?: MySQLClusterDetail
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等
 */
export interface Filter {
  /**
   * <p>需要过滤的字段。过滤条件数量限制为10。</p>
   */
  Name?: string
  /**
   * <p>字段的过滤值。</p>
   */
  Values?: Array<string>
}

/**
 * 服务版本信息
 */
export interface CloudAppVersionItem {
  /**
   * <p>版本名</p>
   */
  VersionName?: string
  /**
   * <p>构建方式</p>
   */
  BuildType?: string
  /**
   * <p>构建Id</p>
   */
  BuildId?: string
  /**
   * <p>构建状态</p>
   */
  Status?: string
  /**
   * <p>框架名</p>
   */
  Framework?: string
  /**
   * <p>构建配置</p>
   */
  StaticConfig?: StaticConfig
  /**
   * <p>构建时间</p>
   */
  BuildTime?: string
  /**
   * <p>构建步骤</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Steps?: Array<BuildStepStatus>
  /**
   * <p>服务版本部署快照</p>
   */
  Snapshot?: string
  /**
   * <p>服务版本域名</p>
   */
  VersionDomain?: string
  /**
   * <p>服务版本流量</p>
   */
  TrafficPercent?: number
  /**
   * <p>服务资源</p>
   */
  Resources?: Array<CloudAppResourceItem>
  /**
   * <p>服务产物列表</p>
   */
  Artifacts?: Array<BuildArtifactInfo>
}

/**
 * CreateHostingDomain请求参数结构体
 */
export interface CreateHostingDomainRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 域名
   */
  Domain: string
  /**
   * 证书ID
   */
  CertId: string
}

/**
 * DescribeCloudAppList返回参数结构体
 */
export interface DescribeCloudAppListResponse {
  /**
   * <p>服务列表</p>
   */
  ServiceList?: Array<CloudAppServiceItem>
  /**
   * <p>总数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 同(ProtocolParams)[https://document.capi.woa.com/document/product/583/17244#ProtocolParams]
 */
export interface ProtocolParams {
  /**
   * <p>协议参数（HTTP 函数）</p>
   */
  WSParams?: WSParams
}

/**
 * DescribeMySQLTaskStatus请求参数结构体
 */
export interface DescribeMySQLTaskStatusRequest {
  /**
   * 云开发环境ID
   */
  EnvId: string
  /**
   * 任务Id
   */
  TaskId?: string
  /**
   * 任务名
   */
  TaskName?: string
}

/**
 * 封禁配置
 */
export interface BanConfig {
  /**
   * ip白名单，支持ipv4、ipv6，支持CIDR
   */
  IpWhiteList?: Array<string>
  /**
   * ip黑名单，支持ipv4、ipv6，支持CIDR
   */
  IpBlackList?: Array<string>
  /**
   * 地域白名单（国家英文名）
   */
  CountryWhiteList?: Array<string>
  /**
   * 地域黑名单（国家英文名）
   */
  CountryBlackList?: Array<string>
}

/**
 * DescribeTable返回参数结构体
 */
export interface DescribeTableResponse {
  /**
   * 索引相关信息
   */
  Indexes?: Array<IndexInfo>
  /**
   * 索引个数
   */
  IndexNum?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RepairPGUserMigrationHistory请求参数结构体
 */
export interface RepairPGUserMigrationHistoryRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>migration版本</p><p>参数格式：14位时间格式</p><p>入参限制：纯数字</p>
   */
  MigrationVersion: string
  /**
   * <p>migration 版本名</p><p>入参限制：限制小写字母和下划线</p>
   */
  Name: string
  /**
   * <p>状态</p><p>枚举值：</p><ul><li>applied： 已应用</li><li>reverted： 表示删除 history 记录</li></ul>
   */
  Status: string
  /**
   * <p>修复原因</p>
   */
  Reason: string
  /**
   * <p>applied的时候填写，记录应用的sql语句</p>
   */
  Query?: string
}

/**
 * CLS日志结果
 */
export interface LogResObject {
  /**
   * 获取更多检索结果的游标
   */
  Context?: string
  /**
   * 搜索结果是否已经全部返回
   */
  ListOver?: boolean
  /**
   * 日志内容信息
   */
  Results?: Array<LogObject>
  /**
   * 日志聚合结果
   */
  AnalysisRecords?: Array<string>
}

/**
 * 邮箱smtp配置
 */
export interface EmailSmtpConfig {
  /**
   * 邮件发送者的邮箱地址，即收件人看到的发件人地址。需为有效的邮箱格式，且须与 SMTP 服务器的授权账号一致，否则可能被邮件服务商拒绝发送。例如：abc@example.com
   */
  SenderAddress?: string
  /**
   * SMTP 邮件服务器的域名或 IP 地址，用于建立邮件发送连接。不同邮件服务商的 SMTP 地址不同，例如 QQ 邮箱为 smtp.qq.com，Gmail 为 smtp.gmail.com，请以实际服务商提供的地址为准。
   */
  ServerHost?: string
  /**
   * SMTP 邮件服务器的端口号，需与所选安全模式（SecurityMode）匹配。常用端口：465（SSL 加密）、587（STARTTLS 加密）、25（无加密，不推荐）。建议优先使用 465 或 587 以保障传输安全。
   */
  ServerPort?: number
  /**
   * SMTP 服务器的登录账号，通常为发件人的完整邮箱地址。部分邮件服务商支持使用独立的 SMTP 授权账号，请以实际服务商的要求为准。
   */
  AccountUsername?: string
  /**
   * SMTP 服务器的登录密码。注意：部分邮件服务商（如 QQ 邮箱、163 邮箱）不支持直接使用账号登录密码，需在邮箱设置中开启 SMTP 服务并生成专用的授权码，请以实际服务商的要求为准。
   */
  AccountPassword?: string
  /**
   * SMTP 连接的加密模式，用于保障邮件传输安全。可选值：AUTO（自动选择，优先使用安全连接）、SSL（全程 SSL/TLS 加密，通常配合端口 465 使用）、STARTSSL（通过 STARTTLS 命令升级为加密连接，通常配合端口 587 使用）、NO_SSL（不使用加密，仅建议在内网或测试环境中使用）。推荐使用 AUTO 或 SSL 以确保传输安全。
   */
  SecurityMode?: string
}

/**
 * PurgePlatformHTTPServiceCache返回参数结构体
 */
export interface PurgePlatformHTTPServiceCacheResponse {
  /**
   * <p>需要刷新的缓存类型：TCBCDN 或 EO</p><p>枚举值：</p><ul><li>EO： EO缓存</li><li>CDN： CDN缓存</li></ul>
   */
  CacheType?: string
  /**
   * <p>刷新任务ID</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTP访问服务路由添加header
 */
export interface HTTPServiceHeaderToAdd {
  /**
   * 添加头部的key
   */
  Key?: string
  /**
   * 添加头部的值
   */
  Value?: string
  /**
   * 添加头部的处理行为。默认：OVERWRITE_IF_EXISTS_OR_ADD。APPEND_IF_EXISTS_OR_ADD: 已存在时追加值，不存在时添加，ADD_IF_ABSENT:  仅在 header 不存在时添加，已存在时不做任何操作，OVERWRITE_IF_EXISTS_OR_ADD: 已存在时覆盖值，不存在时添加（默认值），OVERWRITE_IF_EXISTS: 仅在 header 已存在时覆盖值，不存在时不做任何操作
   */
  Action?: string
}

/**
 * DescribeAuthDomains返回参数结构体
 */
export interface DescribeAuthDomainsResponse {
  /**
   * 安全域名列表
   */
  Domains?: Array<AuthDomain>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 自定义OAuth Provider
 */
export interface CustomAuthProvider {
  /**
   * <p>Provider主键(UUID)</p>
   */
  Id?: string
  /**
   * <p>Provider标识(以custom:开头)</p>
   */
  Identifier?: string
  /**
   * <p>身份源类型，创建后不可改。最大 256 字符。</p><p>枚举值：</p><ul><li>oauth2： oauth2类型</li><li>oidc： oidc类型</li><li>saml： saml类型</li><li>cas： cas类型</li></ul>
   */
  ProviderType?: string
  /**
   * <p>展示名</p>
   */
  Name?: string
  /**
   * <p>OAuth client id</p>
   */
  ClientId?: string
  /**
   * <p>OIDC多audience。最多支持 100 个。</p>
   */
  AcceptableClientIds?: Array<string>
  /**
   * <p>请求scope</p>
   */
  Scopes?: Array<string>
  /**
   * <p>用户属性映射规则。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;email&quot;:&quot;$.email&quot;}</p>
   */
  AttributeMapping?: string
  /**
   * <p>额外授权查询参数。因云API不支持对象类型，此处传 JSON 字符串，如 {&quot;prompt&quot;:&quot;consent&quot;}</p>
   */
  AuthorizationParams?: string
  /**
   * <p>启停开关</p>
   */
  Enabled?: boolean
  /**
   * <p>允许不返回email</p>
   */
  EmailOptional?: boolean
  /**
   * <p>OIDC Issuer(仅oidc)</p>
   */
  Issuer?: string
  /**
   * <p>OIDC Discovery URL(仅oidc)</p>
   */
  DiscoveryUrl?: string
  /**
   * <p>跳过nonce校验(仅oidc)</p>
   */
  SkipNonceCheck?: boolean
  /**
   * <p>授权端点(仅oauth2)</p>
   */
  AuthorizationUrl?: string
  /**
   * <p>Token端点(仅oauth2)</p>
   */
  TokenUrl?: string
  /**
   * <p>查询用户端点</p>
   */
  UserInfoUrl?: string
  /**
   * <p>JWKS URI(仅oauth2)</p>
   */
  JwksUri?: string
  /**
   * <p>创建时间(RFC3339)(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  CreatedAt?: string
  /**
   * <p>更新时间(RFC3339)(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  UpdatedAt?: string
  /**
   * <p>SAML 协议的专属配置对象，即该身份源对接的 IdP 元数据与断言解析规则。仅当身份源类型为 SAML（ProviderType=saml）时返回；OAuth/OIDC、CAS 身份源的响应中不含该字段</p>
   */
  Saml?: CustomSamlProvider
  /**
   * <p>可选，CAS 专属，ProviderType=cas 时生效。<br>CAS IdP serviceValidate 响应中用户名属性的取值键，即从认证成功报文里提取用户唯一标识的字段名。未配置时数据面按 “user”取值。支持点路径下钻嵌套结构，如 attributes.uid</p><p>默认值：user</p>
   */
  NameAttribute?: string
}

/**
 * UpgradePGInstanceToDedicated请求参数结构体
 */
export interface UpgradePGInstanceToDedicatedRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>切换时机</p><p>枚举值：</p><ul><li>0： 立即切换</li><li>1： 指定时间切换</li></ul>
   */
  SwitchTag: number
  /**
   * <p>切换开始时间</p><p>参数格式：15:04:05</p>
   */
  SwitchStartTime?: string
  /**
   * <p>切换结束时间</p><p>参数格式：15:04:05</p>
   */
  SwitchEndTime?: string
  /**
   * <p>PG 规格</p>
   */
  SpecCode?: string
  /**
   * <p>存储空间大小</p>
   */
  Storage?: number
}

/**
 * EnvInfo，环境详细信息（公司内部版）
 */
export interface EnvInfoInner {
  /**
   * <p>当前周期结束时间</p>
   */
  CircleEndTime?: string
}

/**
 * 构建产物信息
 */
export interface BuildArtifactInfo {
  /**
   * <p>产物类型</p>
   */
  Type?: string
  /**
   * <p>产物名称</p>
   */
  Name?: string
  /**
   * <p>产物状态</p>
   */
  Status?: string
  /**
   * <p>扩展详情 Json</p>
   */
  ContentJson?: string
}

/**
 * HTTPService 缓存参数（节点缓存 + 浏览器缓存共用行为模式）。
FollowOrigin / NoCache / (CacheTime||MaxAgeTime) 三者互斥，必须开启其一：
- FollowOrigin=true：节点与浏览器缓存均遵循源站；
- NoCache=true：节点与浏览器缓存均不缓存（Cache-Control: no-cache）；
- CacheTime>0 或 MaxAgeTime>0：至少设置其一，分别控制节点、浏览器缓存秒数，可独立设置。
 */
export interface HTTPServiceCacheParams {
  /**
   * <p>遵循源站</p>
   */
  FollowOrigin?: boolean
  /**
   * <p>不缓存</p>
   */
  NoCache?: boolean
  /**
   * <p>自定义缓存时间（秒）</p><p>取值范围：[0, 31536000]</p><p>单位：秒</p>
   */
  CacheTime?: number
  /**
   * <p>浏览器缓存秒数（对应 max-age）</p><p>取值范围：[0, 31536000]</p><p>单位：秒</p>
   */
  MaxAgeTime?: number
}

/**
 * 自定义短信模板中的自定义参数
 */
export interface SMSTemplateParams {
  /**
   * <p>短信模板的自定义参数的key。如果短信厂商的自定义参数按照命名占位的，才需要此参数；如果按照序号占位的， 不需要此参数。</p><p>腾讯云短信是按照序号占位的，不需要此参数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * <p>短信模板的自定义参数对应的value</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
}

/**
 * ModifyPGRealtimeSettings返回参数结构体
 */
export interface ModifyPGRealtimeSettingsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCloudAppInfo请求参数结构体
 */
export type DescribeCloudAppInfoRequest = null

/**
 * CreateEnvResource请求参数结构体
 */
export interface CreateEnvResourceRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>资源类型。代表本次开通哪些资源。<br>可取值以及含义：</p><ul><li>log : 表示日志资源。</li><li>function： 表示云函数资源。</li></ul><p>该数组不能为空，且每个元素必须为合法的资源类型值</p>
   */
  Resources: Array<string>
}

/**
 * DeleteCustomAuthProvider请求参数结构体
 */
export interface DeleteCustomAuthProviderRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>Provider标识(custom:开头)。最大 128 字符。</p>
   */
  Identifier: string
  /**
   * <p>身份源类型。SAML / CAS 删除时必须带 Type, 否则会按照其他类型删除，导致删除失败报错。</p><p>枚举值：</p><ul><li>oauth2： 删除oauth类型的身份源</li><li>oidc： 删除oidc类型的身份源</li><li>cas： 删除cas类型的身份源</li><li>saml： 删除saml类型的身份源</li></ul><p>默认值：oauth2</p>
   */
  Type?: string
}

/**
 * DescribePlatforms返回参数结构体
 */
export interface DescribePlatformsResponse {
  /**
   * <p>平台版资源列表</p>
   */
  PlatformList?: Array<PlatformInfo>
  /**
   * <p>总数</p>
   */
  Total?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 私有网络参数配置
 */
export interface FunctionVpcConfig {
  /**
   * <p>私有网络 的 id</p>
   */
  VpcId?: string
  /**
   * <p>子网的 id</p>
   */
  SubnetId?: string
  /**
   * <p>安全组的 id</p>
   */
  SecurityGroupId?: string
}

/**
 * 开通Mysql 结果
 */
export interface CreateMySQLResult {
  /**
   * 任务ID
   */
  TaskId?: string
}

/**
 * CreateCloudApp请求参数结构体
 */
export interface CreateCloudAppRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>服务名</p>
   */
  ServiceName: string
  /**
   * <p>部署类型</p><p>枚举值：</p><ul><li>statis-hosting： 静态托管应用</li><li>custom： 自定义流水线</li></ul>
   */
  DeployType: string
  /**
   * <p>构建类型</p>
   */
  BuildType?: string
  /**
   * <p>静态应用创建配置信息</p>
   */
  StaticConfig?: StaticConfig
  /**
   * <p>源码定义</p>
   */
  Source?: BuildSource
  /**
   * <p>Commands 与 CustomSteps 至少填一个</p>
   */
  Commands?: BuildCommands
  /**
   * <p>Commands 与 CustomSteps 至少填一个，docker 镜像构建场景强烈建议用 CustomSteps</p>
   */
  Env?: Array<Variable>
  /**
   * <p>非敏感环境变量，构建容器中以 $KEY 引用</p>
   */
  CustomSteps?: Array<BuildStep>
  /**
   * <p>敏感凭证（AES 加密落库），构建容器中以 $SECRET_NAME 引用</p>
   */
  Secrets?: Array<BuildSecret>
  /**
   * <p>选择 NodeRuntime 版本: 16,18,20,22,24 等</p>
   */
  NodeJsVersion?: string
  /**
   * <p>暂不支持：Webhook 触发器功能尚未对外开放，客户端传入的 Trigger 字段会被平台静默忽略（仅日志告警，不拒绝请求）</p>
   */
  Trigger?: CloudAppTrigger
  /**
   * <p>服务列表</p>
   */
  ServiceList?: Array<CloudAppLinkService>
  /**
   * <p>全局工作目录</p>
   */
  WorkingDir?: string
  /**
   * <p>路由列表</p>
   */
  Routes?: Array<CloudAppRoute>
  /**
   * <p>部署类型</p>
   */
  PromoteType?: string
  /**
   * <p>发布 Token 校验</p>
   */
  ClientToken?: string
  /**
   * <p>前置执行命令</p>
   */
  PreDeployCommand?: string
  /**
   * <p>后置执行命令</p>
   */
  PostDeployCommand?: string
  /**
   * <p>流水线运行配置</p>
   */
  Runner?: BuildRunner
}

/**
 * 键值对
 */
export interface KVPair {
  /**
   * 键
   */
  Key: string
  /**
   * 值
   */
  Value: string
}

/**
 * DeleteAIModel返回参数结构体
 */
export interface DeleteAIModelResponse {
  /**
   * <p>成功删除数量</p>
   */
  Count?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvAccountCircle请求参数结构体
 */
export interface DescribeEnvAccountCircleRequest {
  /**
   * 环境ID
   */
  EnvId: string
}

/**
 * DescribeAuthUsers请求参数结构体
 */
export interface DescribeAuthUsersRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>页码，从 1 开始。不传默认为 1，最小值为 1。</p>
   */
  PageNumber?: number
  /**
   * <p>每页条数。不传默认为 50，取值范围 1~1000。</p>
   */
  PageSize?: number
  /**
   * <p>模糊匹配串，命中邮箱(email LIKE '%Filter%')或用户资料中的全名(user_metadata.full_name ILIKE '%Filter%')。不传则不过滤。</p>
   */
  Filter?: string
}

/**
 * DescribePlatformHTTPServiceCachePurgeTask返回参数结构体
 */
export interface DescribePlatformHTTPServiceCachePurgeTaskResponse {
  /**
   * <p>任务列表</p>
   */
  Tasks?: Array<HTTPServiceCachePurgeTask>
  /**
   * <p>域名总数，分页查询使用总数判断是否已经拉取到所有数据</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTPService 路由扩展字段，支持自定义headers、缓存配置、安全防护配置
 */
export interface HTTPServiceExtension {
  /**
   * <p>添加请求头列表</p>
   */
  HeadersHandler?: HTTPServiceHeadersHandler
  /**
   * <p>HTTPService 缓存配置，仅限自定义域名配置。包含Cache 节点缓存 / MaxAge 浏览器缓存 / CacheKey 自定义缓存键</p>
   */
  Cache?: HTTPServiceCacheSet
  /**
   * <p>安全防护配置。BASIC 支持 Referer、客户端 IP、UA 防护；PRECISE 支持 URL 路径、完整 URI、请求方法、Host、客户端 IP、Referer、UA 及自定义请求头条件</p>
   */
  Security?: HTTPServiceSecuritySet
}

/**
 * ModifyCustomAuthProvider返回参数结构体
 */
export interface ModifyCustomAuthProviderResponse {
  /**
   * <p>修改后Provider</p>
   */
  Provider?: CustomAuthProvider
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteApiKey返回参数结构体
 */
export interface DeleteApiKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyClient返回参数结构体
 */
export interface ModifyClientResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 第三方Identity
 */
export interface AuthIdentity {
  /**
   * <p>identity 记录自身的唯一 Id</p>
   */
  IdentityId?: string
  /**
   * <p>Identity ID</p>
   */
  Id?: string
  /**
   * <p>用户UUID</p>
   */
  UserId?: string
  /**
   * <p>提供商</p>
   */
  Provider?: string
  /**
   * <p>Identity数据。因云API不支持对象类型，返回为 JSON 字符串</p>
   */
  IdentityData?: string
  /**
   * <p>邮箱</p>
   */
  Email?: string
  /**
   * <p>最近登录时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  LastSignInAt?: string
  /**
   * <p>创建时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  CreatedAt?: string
  /**
   * <p>更新时间(RFC3339, UTC+0, 格式 YYYY-MM-DDTHH:mm:ssZ)</p>
   */
  UpdatedAt?: string
}

/**
 * 平台版资源信息
 */
export interface PlatformInfo {
  /**
   * <p>平台版套餐id</p>
   */
  PlatformId?: string
  /**
   * <p>套餐别名</p>
   */
  Alias?: string
  /**
   * <p>套餐id</p>
   */
  PackageId?: string
  /**
   * <p>计费状态</p><p>枚举值：</p><ul><li>normal： 正常</li><li>isolated： 已隔离</li><li>destroyed： 已销毁</li></ul>
   */
  BillStatus?: string
  /**
   * <p>套餐资源状态</p><p>枚举值：</p><ul><li>0： 可用</li><li>5： 发货中</li></ul>
   */
  Status?: number
  /**
   * <p>资源配置</p>
   */
  Spec?: string
  /**
   * <p>购买时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  BillTime?: string
  /**
   * <p>套餐过期时间</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p>
   */
  ExpireTime?: string
  /**
   * <p>是否自动续费</p><p>枚举值：</p><ul><li>0： 未设置</li><li>1： 自动续费</li><li>2： 设置为到期不续费</li></ul>
   */
  IsAutoRenew?: number
  /**
   * <p>资源信息列表</p>
   */
  Resources?: Array<PlatFormResourceInfo>
  /**
   * <p>所属地域</p><p>枚举值：</p><ul><li>ap-shanghai： 上海</li><li>ap-singapore： 新加坡</li></ul>
   */
  Region?: string
}

/**
 * DeleteHTTPServiceRoute返回参数结构体
 */
export interface DeleteHTTPServiceRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 构建触发的源码来源: git,cos,inline
 */
export interface BuildSource {
  /**
   * <p>源码来源类型，取值：&quot;git&quot; &quot;zip&quot;</p>
   */
  Type?: string
  /**
   * <p>Git 仓库 HTTPS URL；或 COS 下载完整 URL；与 CodeUrlWithAuth / CosTimestamp 之一非空（zip 二阶段上传时可留空）</p>
   */
  Repo?: string
  /**
   * <p>分支 tag commit；Git 默认 main，zip 模式下忽略</p>
   */
  Ref?: string
  /**
   * <p>&quot;git&quot; &quot;github&quot; &quot;gitlab&quot; &quot;gitee&quot; &quot;coding&quot;；私有仓必填，平台据此走 OAuth 鉴权</p>
   */
  Channel?: string
  /**
   * <p>是否私有仓；true 时平台自动注入 CodeUrlWithAuth</p>
   */
  IsPrivate?: boolean
  /**
   * <p>调用方显式传入的带鉴权 clone URL 或带签名的 zip 下载直链（优先级最高，会覆盖平台 OAuth / 自动签名）</p>
   */
  CodeUrlWithAuth?: string
  /**
   * <p>仅 Type=zip/cos 时使用。配合 zip 二阶段上传：填 DescribeCloudAppCosInfo 返回的 UnixTimestamp，平台据此自动签名出 ZIP_FILE_URL</p>
   */
  CosTimestamp?: string
  /**
   * <p>仅 Type=zip/cos 时使用。zip 文件后缀，默认 .zip；与 CosTimestamp 配合定位 COS 对象</p>
   */
  CosSuffix?: string
  /**
   * <p>zip 包名称</p>
   */
  PackageFileName?: string
}

/**
 * UpdateTable返回参数结构体
 */
export interface UpdateTableResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCustomAuthProvider返回参数结构体
 */
export interface DescribeCustomAuthProviderResponse {
  /**
   * <p>Provider详情</p>
   */
  Provider?: CustomAuthProvider
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 扩缩容策略
 */
export interface HpaPolicy {
  /**
   * 策略类型
   */
  PolicyType?: string
  /**
   * 策略阈值
   */
  PolicyThreshold?: number
}

/**
 * UnbindStorageSource请求参数结构体
 */
export interface UnbindStorageSourceRequest {
  /**
   * 环境ID
   */
  EnvId: string
}

/**
 * ListFunctions请求参数结构体
 */
export interface ListFunctionsRequest {
  /**
   * <p>命名空间</p>
   */
  EnvId: string
  /**
   * <p>以升序还是降序的方式返回结果，可选值 ASC 和 DESC</p>
   */
  Order?: string
  /**
   * <p>根据哪个字段进行返回结果排序,支持以下字段：AddTime, ModTime, FunctionName</p>
   */
  Orderby?: string
  /**
   * <p>数据偏移量，默认值为 0</p>
   */
  Offset?: number
  /**
   * <p>返回数据长度，默认值为 20</p>
   */
  Limit?: number
  /**
   * <p>支持FunctionName模糊匹配</p>
   */
  SearchKey?: string
  /**
   * <p>函数描述，支持模糊搜索</p>
   */
  Description?: string
  /**
   * <p>过滤特定属性或者有特定标签的函数。- 传值方式key-value 进行传值 例如：&quot;Filters&quot;: [{ &quot;Name&quot;: &quot;Status&quot;, &quot;Values&quot;: [&quot;CreateFailed&quot;,&quot;Creating&quot;]}, {&quot;Name&quot;: &quot;Type&quot;,&quot;Values&quot;: [&quot;HTTP&quot;]}]上述条件的函数是，函数状态为创建失败或者创建中，且函数类型为 HTTP 函数如果通过标签进行过滤：- tag:tag-key - String - 是否必填：否 - （过滤条件）按照标签键值对进行过滤。 tag-key使用具体的标签键进行替换。示例值：&quot;Filters&quot;: [{&quot;Name&quot;:&quot;tag-dmtest&quot;,&quot;Values&quot;:[&quot;dmtest&quot;]}]入参限制：1.每次请求的Filters的上限为10，Filter.Values的上限为5。2.[VpcId&#39;, &#39;SubnetId&#39;, &#39;ClsTopicId&#39;, &#39;ClsLogsetId&#39;, &#39;Role&#39;, &#39;CfsId&#39;, &#39;CfsMountInsId&#39;, &#39;Eip&#39;] 过滤的Name 为这些属性时， values 只能传一个值3.[&#39;Status&#39;, &#39;Runtime&#39;, &#39;Type&#39;, &#39;PublicNetStatus&#39;, &#39;AsyncRunEnable&#39;, &#39;TraceEnable&#39;, &#39;Stamp&#39;] 过滤的Name 为这些属性时 ，values 可以传多个值</p>
   */
  Filters?: Array<Filter>
}

/**
 * VerifyHTTPServiceRoute请求参数结构体
 */
export interface VerifyHTTPServiceRouteRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>域名路由信息</p>
   */
  Domain: HTTPServiceDomainParam
}

/**
 * 托管 AI 模型参数规格
 */
export interface ManagedAIModelSpec {
  /**
   * <p>最大输入 Token</p>
   */
  MaxInputToken?: string
  /**
   * <p>最大输出 Token</p>
   */
  MaxOutputToken?: string
  /**
   * <p>上下文长度</p>
   */
  ContextLength?: string
}

/**
 * migration 列表
 */
export interface MigrationSummary {
  /**
   * <p>migration 版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  Version?: string
  /**
   * <p>migration 版本名</p><p>参数格式：仅允许小写字母和下划线</p>
   */
  Name?: string
  /**
   * <p>migration query sql 语句checksum，服务端自动生成，同版本不同checksum会拒绝执行</p><p>deprecated</p>
   */
  Checksum?: string
  /**
   * <p>应用时间</p><p>deprecated</p>
   */
  AppliedAt?: string
  /**
   * <p>请求来源</p><p>deprecated</p>
   */
  Source?: string
  /**
   * <p>migration 创建时间</p><p>deprecated</p>
   */
  CreatedBy?: string
}

/**
 * EnablePGDocumentExt请求参数结构体
 */
export interface EnablePGDocumentExtRequest {
  /**
   * <p>环境 id，租户级标识信息，开通环境时产生，全局唯一</p><p>参数格式：用户自定义小写英文命名 + 随机雪花字符</p>
   */
  EnvId: string
}

/**
 * DeleteFunction返回参数结构体
 */
export interface DeleteFunctionResponse {
  /**
   * <p>函数 ID，仅 CBF 云函数返回</p>
   */
  FunctionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyEnv请求参数结构体
 */
export interface DestroyEnvRequest {
  /**
   * 环境Id
   */
  EnvId: string
  /**
   * 针对预付费 删除隔离中的环境时要传true 正常环境直接跳过隔离期删除
   */
  IsForce?: boolean
  /**
   * 是否绕过资源检查，资源包等额外资源，默认为false，如果为true，则不检查资源是否有数据，直接删除。
   */
  BypassCheck?: boolean
}

/**
 * DestroyEnv返回参数结构体
 */
export interface DestroyEnvResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * HTTPService安全规则匹配条件（必填）
 */
export interface HTTPServiceSecurityRuleCondition {
  /**
   * <p>Target 匹配对象，BASIC Target：仅支持 CLIENT_IP、REFERER、UA，其他 Target 仅用于 PRECISE</p><p>枚举值：</p><ul><li>URL_PATH： 请求 URI 路径（不含查询串），例：/static/logo.jpg</li><li>FULL_URI： 完整 URI（路径 + 查询串），例：/download?type=hd</li><li>METHOD： 请求方法，仅支持 EQ、NE</li><li>HOST： 请求 Host</li><li>CLIENT_IP： 客户端 IP。仅支持 EQ、NE；Values仅支持 IPv4 单 IP 或 IPv4 CIDR，不支持 IPv6</li><li>REFERER： Referer 请求头原始值，协议参与匹配；EQ/NE 按完整字符串匹配，HTTP/HTTPS 需分别配置</li><li>UA： User-Agent 请求头</li><li>HEADER： 自定义请求头</li></ul>
   */
  Target?: string
  /**
   * <p>Key 自定义请求头名称，仅 Target=HEADER 时必填，其他 Target 不得填写。长度为 1～64 字节，仅支持大小写英文字母、数字及以下字符：!、#、%、*、+、-、.、^、_、~</p>
   */
  Key?: string
  /**
   * <p>MatchType 字符串匹配类型</p><p>枚举值：</p><ul><li>EQ： 等于</li><li>NE： 不等于</li><li>WILDCARD_MATCH： 通配符匹配</li><li>WILDCARD_NOT_MATCH： 通配符不匹配</li><li>EMPTY： 为空</li><li>NOT_EMPTY： 不为空</li><li>EXISTS： 存在</li><li>NOT_EXISTS： 不存在</li></ul>
   */
  MatchType?: string
  /**
   * <p>Values 匹配值集合，Values 内任一命中即认为条件成立（OR 语义）</p><p>入参限制：Values 内任一命中即认为条件成立（OR 语义）。单项 1～1024 字节，最多 100 条。EQ、NE、WILDCARD_MATCH、WILDCARD_NOT_MATCH 至少传 1 项；EMPTY、NOT_EMPTY、EXISTS、NOT_EXISTS 不得传 Values。</p>
   */
  Values?: Array<string>
}

/**
 * ListTables返回参数结构体
 */
export interface ListTablesResponse {
  /**
   * 表信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: Array<TableInfo>
  /**
   * 分页信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Pager?: Pager
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpgradePGInstanceToDedicated返回参数结构体
 */
export interface UpgradePGInstanceToDedicatedResponse {
  /**
   * <p>任务ID</p><p>可通过DescribeTaskResult 接口查询进度</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeEnvPlans请求参数结构体
 */
export interface DescribeEnvPlansRequest {
  /**
   * <p>套餐英文标识，不指定则返回所有可售卖套餐</p><p>枚举值：</p><ul><li>baas_integration： 集成版</li><li>baas_personal： 个人版</li><li>baas_pf_standard： 标准版</li><li>baas_pf_enterprise： 企业版</li><li>baas_pf_enterprise_senior： 企业高级版</li></ul>
   */
  PackageId?: string
}

/**
 * DescribeBaasPackageList返回参数结构体
 */
export interface DescribeBaasPackageListResponse {
  /**
   * 套餐列表
   */
  PackageList?: Array<BaasPackageInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 身份源配置信息。描述云开发环境下用户登录身份源的完整配置，定义了用户通过何种方式进入系统并完成身份认证。支持多种类型：包括标准协议身份源（OAuth 2.0、OIDC、SAML 2.0）、内置身份源（邮箱登录、自定义登录）以及通过插件机制扩展的身份源（如 CAS）。每个身份源包含认证配置、启用状态、用户自动注册策略、信息透传模式等核心属性，是登录认证流程的核心数据结构。
 */
export interface Provider {
  /**
   * 身份源的唯一标识符，用于在系统内区分不同的身份源。格式要求：2~32 位，仅支持小写英文字母和数字，不可包含空格或特殊字符。创建后不可修改
   */
  Id: string
  /**
   * 身份源的安全认证配置，包含与第三方平台对接所需的核心参数，如 ClientId、ClientSecret、授权端点、Token 端点、回调地址、Scope 等。不同 ProviderType 对应不同的配置项。CUSTOM 类型无需手动配置（系统自动填充），OIDC 类型会根据 Issuer 自动补全端点信息，SAML 类型需提供 SamlMetadata（最大 10KB）
   */
  Config: ProviderConfig
  /**
   * 身份源的显示名称，支持国际化多语言配置。用户在登录页面看到的身份源名称将使用该字段，建议根据实际业务场景填写易于识别的名称。未传入时默认使用 Id 值作为显示名称
   */
  Name?: LocalizedMessage
  /**
   * 身份源图标的访问地址，将展示在登录页的身份源按钮上。建议使用 64×64 像素的 SVG 格式图片以保证清晰度，支持 HTTP/HTTPS 公网可访问的图片链接
注意：此字段可能返回 null，表示取不到有效值。
   */
  Picture?: string
  /**
   * 身份源对应的官方主页地址。该信息将在用户查看自己的第三方账号绑定列表时展示，帮助用户识别已绑定的身份源来源。例如 GitHub 身份源可填写：https://github.com
注意：此字段可能返回 null，表示取不到有效值。
   */
  Homepage?: string
  /**
   * 身份源协议类型，决定该身份源使用何种认证协议与第三方平台对接。可选值：OAUTH（标准 OAuth 2.0 协议）、OIDC（OpenID Connect 协议）、SAML（SAML 2.0 协议）、CUSTOM（自定义登录，使用 RSA 密钥对签名验证）、EMAIL（邮箱登录，需配合 EmailConfig 使用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProviderType?: string
  /**
   * 控制第三方身份源登录时是否自动注册系统用户。可选值：TRUE（始终自动注册，无论第三方返回的用户信息是否包含手机号或邮箱）、FALSE（不自动注册，需用户手动绑定）、UNSPECIFIED（默认行为：仅当第三方身份源返回的用户信息中包含手机号或邮箱时才自动注册，否则登录完成后要求用户绑定手机号方可继续使用）。注意：企业微信类型（WX_WORK_AGENT/WX_WORK_INTERNAL/WX_WORK_THIRD_PARTY/WX_WORK_THIRD_PARTY_ASSOCIATION）和微信小程序类型（WX_MICRO_APP/WX_QRCODE_MICRO_APP/WX_OPEN）在 UNSPECIFIED 时会自动设为 TRUE。当 TransparentMode 为 TRUE 时，该字段将被强制设为 FALSE
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoSignUpWithProviderUser?: string
  /**
   * 身份源的启用状态。可选值：TRUE（启用，用户可通过该身份源登录）、FALSE（禁用，已有绑定关系不受影响）。未传入时默认为 TRUE（启用）
注意：此字段可能返回 null，表示取不到有效值。
   */
  On?: string
  /**
   * 身份源的详细描述信息，支持国际化多语言配置。可用于向用户说明该身份源的用途或使用场景。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Description?: LocalizedMessage
  /**
   * 是否开启信息透传模式。可选值：TRUE（仅登录模式：平台不持久化存储用户数据，仅将第三方身份源返回的用户信息透传给业务方，适用于不希望平台留存用户数据的场景）、FALSE（登录且注册模式：平台正常注册并存储用户信息，默认值）。注意：开启透传模式时，AutoSignUpWithProviderUser 将被强制设为 FALSE；若 ReuseUserId 为 UNSPECIFIED，将被自动设为 TRUE。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransparentMode?: string
  /**
   * 是否直接复用第三方身份源返回的用户标识（如 OpenID、UnionID 等）作为平台用户 ID。可选值：TRUE（开启，平台用户 ID 将直接使用第三方身份源返回的用户标识，适用于已有用户体系迁移场景）、FALSE（关闭，由平台生成独立用户 ID）。注意：开启后需确保第三方用户标识的全局唯一性，避免 ID 冲突。当 TransparentMode 为 TRUE 且该字段为 UNSPECIFIED 时，将被自动设为 TRUE
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReuseUserId?: string
  /**
   * 邮箱身份源的专项配置，仅当 ProviderType 为 EMAIL 时有效且必填。包含邮件服务商、发件人地址、SMTP 配置等参数，用于支持通过邮箱验证码方式进行身份认证。支持两种模式：自有 SMTP 服务器（需填写完整的 SMTP 配置）和平台代发（EmailConfig.On 设为 TRUE 时由平台随机分配 SMTP 服务器）
注意：此字段可能返回 null，表示取不到有效值。
   */
  EmailConfig?: EmailProviderConfig
  /**
   * 是否开启邮箱自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认为 FALSE）。开启后，若第三方身份源返回的邮箱与系统中已有用户的邮箱一致，则自动将该第三方账号与已有用户关联绑定并完成登录，无需用户手动绑定
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoSignInWhenEmailMatch?: string
  /**
   * 是否开启手机号自动关联登录。可选值：TRUE（开启）、FALSE（关闭）、UNSPECIFIED（默认行为等同于 TRUE，即默认开启）。开启后，若第三方身份源返回的手机号与系统中已有用户的手机号一致，则自动将该第三方账号与已有用户关联绑定并完成登录，无需用户手动绑定
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoSignInWhenPhoneNumberMatch?: string
}

/**
 * DescribePlatformCreditsUsage请求参数结构体
 */
export interface DescribePlatformCreditsUsageRequest {
  /**
   * <p>开始日期</p><p>参数格式：2025-09-22</p>
   */
  StartDate: string
  /**
   * <p>结束日期</p><p>参数格式：2025-09-22</p>
   */
  EndDate: string
  /**
   * <p>平台版套餐id</p>
   */
  PlatformId: string
}

/**
 * 云应用过滤
 */
export interface CloudAppFilter {
  /**
   * <p>云应用过滤列表</p>
   */
  ServiceNameList?: Array<string>
  /**
   * <p>同时过滤多种类型资源</p>
   */
  DeployTypes?: Array<string>
}

/**
 * 用户信息
 */
export interface User {
  /**
   * 用户ID
   */
  Uid?: string
  /**
   * 用户名
   */
  Name?: string
  /**
   * 用户类型：internalUser-内部用户、externalUser-外部用户
   */
  Type?: string
  /**
   * 用户状态：ACTIVE（激活）、BLOCKED（冻结）
   */
  UserStatus?: string
  /**
   * 用户昵称
   */
  NickName?: string
  /**
   * 手机号
   */
  Phone?: string
  /**
   * 邮箱
   */
  Email?: string
  /**
   * 头像链接
   */
  AvatarUrl?: string
  /**
   * 用户描述
   */
  Description?: string
}

/**
 * 对象变量
 */
export interface Variable {
  /**
   * <p>变量的名称</p>
   */
  Key?: string
  /**
   * <p>变量的值</p>
   */
  Value?: string
  /**
   * <p>环境变量引用来源，用于通过 FieldRef 引用环境级 Secret。仅 CBF 云函数环境支持。</p><p>入参限制：与 Value 字段互斥，指定非空 ValueFrom.FieldRef.FieldPath 时 Value 必须为空；单函数最多支持 100 条 Secret 引用，且全部环境变量（字面量与引用声明）规范化 JSON 总大小不超过 32 KiB。</p><p>查询函数（GetFunction）返回结果中，可通过 ValueFrom.FieldRef.FieldPath 是否非空判断该变量是否为引用变量。</p>
   */
  ValueFrom?: VariableValueFrom
}

/**
 * 静态CDN资源信息
 */
export interface StaticStorageInfo {
  /**
   * <p>静态CDN域名</p>
   */
  StaticDomain?: string
  /**
   * <p>静态CDN默认文件夹，当前为根目录</p>
   */
  DefaultDirName?: string
  /**
   * <p>资源状态(process/online/offline/init)</p>
   */
  Status?: string
  /**
   * <p>cos所属区域</p>
   */
  Region?: string
  /**
   * <p>bucket信息</p>
   */
  Bucket?: string
  /**
   * <p>到期时间（秒级时间戳）</p>
   */
  AccessExpire?: number
  /**
   * <p>外部存储。</p>
   */
  ExternalStorage?: ExternalStorage
}

/**
 * ReleaseEnv请求参数结构体
 */
export interface ReleaseEnvRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId?: string
  /**
   * <p>分配请求ID</p>
   */
  AllocateId?: string
}

/**
 * 固定 IP 配置
 */
export interface FunctionEipConfigFixed {
  /**
   * <p>是否固定 IP，TRUE / FALSE</p>
   */
  EipFixed?: string
}

/**
 * 云应用资源信息
 */
export interface CloudAppResourceItem {
  /**
   * <p>服务名称</p>
   */
  ServiceName?: string
  /**
   * <p>服务类型</p><p>枚举值：</p><ul><li>http-function： HTTP 云函数</li><li>function： 普通云函数</li><li>static-hosting： 静态托管</li></ul>
   */
  ServiceType?: string
  /**
   * <p>服务部署版本</p>
   */
  DeployedRef?: string
  /**
   * <p>服务动作</p>
   */
  DiffCategory?: string
  /**
   * <p>服务状态</p>
   */
  Status?: string
}

/**
 * 平台版指标用量信息
 */
export interface PlatformMetricUsageItem {
  /**
   * <p>指标名称</p>
   */
  MetricName?: string
  /**
   * <p>原始资源类型</p><p>枚举值：</p><ul><li>COS： 对象存储</li></ul>
   */
  OriginalResourceType?: string
  /**
   * <p>原始指标</p>
   */
  OriginalMetricName?: string
  /**
   * <p>资源用量</p>
   */
  UsageValue?: number
  /**
   * <p>资源用量单位</p>
   */
  UsageUnit?: string
  /**
   * <p>资源点</p>
   */
  Credits?: number
  /**
   * <p>用量按日明细列表</p>
   */
  DailyUsageList?: Array<DailyUsageList>
}

/**
 * ExecutePGSql请求参数结构体
 */
export interface ExecutePGSqlRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>要执行的SQL语句</p>
   */
  Sql: string
  /**
   * <p>指定 role 执行 SQL</p>
   */
  Role?: string
}

/**
 * DescribeStaticStore返回参数结构体
 */
export interface DescribeStaticStoreResponse {
  /**
   * 静态托管资源信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<StaticStoreInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuthUser返回参数结构体
 */
export interface CreateAuthUserResponse {
  /**
   * <p>创建后的用户对象</p>
   */
  User?: AuthUser
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyHTTPServiceRoute返回参数结构体
 */
export interface ModifyHTTPServiceRouteResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListTables请求参数结构体
 */
export interface ListTablesRequest {
  /**
   * 每页返回数量（0-1000)
   */
  MgoLimit: number
  /**
   * FlexDB实例ID
   */
  Tag?: string
  /**
   * 分页偏移量
   */
  MgoOffset?: number
  /**
   * 过滤标签数组，用于过滤表名，可选值如：HIDDEN、WEDA、WEDA_SYSTEM
   */
  Filters?: Array<string>
  /**
   * 模糊搜索查询值
   */
  SearchValue?: string
  /**
   * 是否展示隐藏表
   */
  ShowHidden?: boolean
  /**
   * 云开发环境ID
   */
  EnvId?: string
  /**
   * mongo连接器信息
   */
  MongoConnector?: MongoConnector
}

/**
 * DescribeHTTPServiceCachePurgeTask返回参数结构体
 */
export interface DescribeHTTPServiceCachePurgeTaskResponse {
  /**
   * <p>任务列表</p>
   */
  Tasks?: Array<HTTPServiceCachePurgeTask>
  /**
   * <p>域名总数，分页查询使用总数判断是否已经拉取到所有数据</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DestroyPlatformEnv请求参数结构体
 */
export interface DestroyPlatformEnvRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
}

/**
 * DescribePGUserMigration请求参数结构体
 */
export interface DescribePGUserMigrationRequest {
  /**
   * <p>云开发环境ID</p>
   */
  EnvId: string
  /**
   * <p>版本号</p><p>参数格式：14位时间格式</p><p>入参限制：纯数字</p>
   */
  MigrationVersion: string
}

/**
 * API Key 访问凭证信息。描述云开发环境下 API Key 的完整信息，包括标识符、名称、令牌值、创建时间和过期时间。支持两种类型：api_key（服务端管理员访问凭证，用于服务端接口调用的身份认证，可设置有效期，单个环境最多 5 个）和 publish_key（前端匿名访问凭证，固定有效期，每个环境仅保留一个）。注意：令牌值（ApiKey 字段）仅在创建时返回完整明文，列表查询时将进行脱敏处理。
 */
export interface ApiKeyToken {
  /**
   * API Key 的唯一标识符，由系统基于 UUID 自动生成的 Base64 URL 编码字符串。后续对该 API Key 进行删除、修改名称或精确查询操作时，均需使用该值作为定位参数
   */
  KeyId?: string
  /**
   * API Key 的名称，即创建时传入的 KeyName 参数值。对于 publish_key 类型，该值固定为 publish_key
   */
  Name?: string
  /**
   * API Key 的令牌值（JWT 格式），用于服务端接口调用时的身份认证。出于安全考虑，仅在创建时返回一次完整明文；后续通过列表查询接口获取时，api_key 类型将进行脱敏处理；publish_key 类型始终返回完整明文。请在创建后妥善保存
注意：此字段可能返回 null，表示取不到有效值。
   */
  ApiKey?: string
  /**
   * API Key 的过期时间，格式遵循 ISO 8601 标准。对于 api_key 类型：若创建时未指定有效期（ExpireIn），则该字段不返回，表示永不过期；若指定了有效期，则返回具体的过期时间。对于 publish_key 类型：始终返回，固定为约 2099 年
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireAt?: string
  /**
   * API Key 的创建时间，格式遵循 ISO 8601 标准。对于 api_key 类型：为该 Key 实际创建时的时间。对于 publish_key 类型：若环境下已存在 publish_key 记录，则返回首次创建的时间而非本次调用时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateAt?: string
}

/**
 * DescribePlatformHTTPServiceRoute返回参数结构体
 */
export interface DescribePlatformHTTPServiceRouteResponse {
  /**
   * <p>域名路由信息列表</p>
   */
  Domains?: Array<HTTPServiceDomain>
  /**
   * <p>自定义接入的源站域名（HTTPService接入层域名）</p>
   */
  OriginDomain?: string
  /**
   * <p>域名总数，分页查询使用总数判断是否已经拉取到所有数据</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAuthEmailTemplate请求参数结构体
 */
export interface ModifyAuthEmailTemplateRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
  /**
   * <p>模板枚举：invite/confirmation/recovery/email_change/magic_link/reauthentication。最大 256 字符。</p>
   */
  Template: string
}

/**
 * 平台版资源用量信息
 */
export interface PlatformResUsageItem {
  /**
   * <p>资源类型</p><p>枚举值：</p><ul><li>Storage： 云存储</li><li>Function： 云函数</li></ul>
   */
  ResourceType?: string
  /**
   * <p>资源点</p>
   */
  TotalCredits?: number
  /**
   * <p>指标用量信息</p>
   */
  Metrics?: Array<PlatformMetricUsageItem>
}

/**
 * DescribeClient请求参数结构体
 */
export interface DescribeClientRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 客户端的唯一标识符（Client ID），在 OAuth/OIDC 授权流程中作为 client_id 参数使用，创建后不可修改，一般使用环境id
   */
  Id: string
}

/**
 * migration 执行计划冲突项
 */
export interface MigrationConflict {
  /**
   * <p>migration 版本号</p><p>参数格式：纯数字，14位时间格式</p>
   */
  Version?: string
  /**
   * <p>migration 版本名</p><p>参数格式：仅允许小写字母和下划线</p>
   */
  Name?: string
  /**
   * <p>数据库已应用migration的版本名</p><p>参数格式：仅允许小写字母和下划线</p>
   */
  RemoteName?: string
  /**
   * <p>本次sql计算出来的checksum</p>
   */
  LocalChecksum?: string
  /**
   * <p>已应用的migration，数据库存储的checksum</p>
   */
  RemoteChecksum?: string
  /**
   * <p>归入该分组的原因</p>
   */
  Reason?: string
  /**
   * <p>冲突信息</p>
   */
  Message?: string
}

/**
 * 云应用触发器
 */
export interface CloudAppTrigger {
  /**
   * <p>webhook 配置</p>
   */
  Webhook?: CloudAppWebHook
}

/**
 * DescribePGRealtimeSettings请求参数结构体
 */
export interface DescribePGRealtimeSettingsRequest {
  /**
   * <p>云开发环境id</p>
   */
  EnvId: string
}

/**
 * DescribePlatformAccountCircle请求参数结构体
 */
export type DescribePlatformAccountCircleRequest = null

/**
 * MongoDB连接器配置
 */
export interface MongoConnector {
  /**
   * 连接器实例ID
   */
  InstanceId?: string
  /**
   * MongoDB数据库名
   */
  DatabaseName?: string
}

/**
 * 创建或修改HTTP访问服务输入的域名信息，修改HTTP访问服务域名时对应字段不传参数表示不需要修改。
 */
export interface HTTPServiceDomainParam {
  /**
   * <p>域名。全局唯一。如果域名在其他环境下占用或者腾讯云CDN占用，可能会导致创建失败</p>
   */
  Domain: string
  /**
   * <p>绑定类型</p><p>枚举值：</p><ul><li>DIRECT： 直连到HTTP访问服务</li><li>CDN： 接入云开发CDN（即将下线）</li><li>EO： 接入云开发EdgeOne</li><li>NONE： 不接入，当使用泛域名接入时，可通过NONE来接入子域名，子域名证书及协议继承泛域名</li></ul><p>默认值：DIRECT</p>
   */
  AccessType?: string
  /**
   * <p>证书ID。当前账户下SSL平台的证书ID，无证书无法使用https访问</p>
   */
  CertId?: string
  /**
   * <p>协议类型</p><p>枚举值：</p><ul><li>HTTP： 仅开启http</li><li>HTTPS： 仅开启https</li><li>HTTP_AND_HTTPS： 同时开启http和https，默认</li><li>HTTP_TO_HTTPS： http重定向成https，需配置证书</li><li>HTTPS_TO_HTTP： https重定向成http，需配置证书</li></ul><p>默认值：HTTP_AND_HTTPS</p>
   */
  Protocol?: string
  /**
   * <p>自定义CNAME。对应AccessType: Custom</p>
   */
  CustomCname?: string
  /**
   * <p>域名开启状态，不传默认开启</p>
   */
  Enable?: boolean
  /**
   * <p>创建/修改的HTTP访问服务路由列表。如果不传，仅创建或修改域名信息。列表最大支持传入20个</p>
   */
  Routes?: Array<HTTPServiceRouteParam>
  /**
   * <p>扩展字段，内部包含headers处理等</p>
   */
  Extension?: HTTPServiceExtension
}

/**
 * 分页信息
 */
export interface Pager {
  /**
   * 分页偏移量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Offset?: number
  /**
   * 每页返回记录数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Limit?: number
  /**
   * 文档集合总数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Total?: number
}

/**
 * 静态托管的环境变量参数
 */
export interface StaticEnvironment {
  /**
   * 环境变量数组
注意：此字段可能返回 null，表示取不到有效值。
   */
  Variables?: Array<Variable>
}

/**
 * DescribeTaskResult请求参数结构体
 */
export interface DescribeTaskResultRequest {
  /**
   * <p>云开发环境 ID。查询 PGDump 任务时，所有状态均须提供且与任务环境一致，用于验证调用方环境归属。环境隔离或销毁后，仍可在归档保留期内查询历史任务及下载文件。</p>
   */
  EnvId: string
  /**
   * <p>任务ID</p>
   */
  TaskId: string
}

/**
 * DeleteHTTPServiceRoute请求参数结构体
 */
export interface DeleteHTTPServiceRouteRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 域名
   */
  Domain: string
  /**
   * 路径列表。为空则表示删除此域名和所有路由
   */
  Paths?: Array<string>
}

/**
 * RunCommands请求参数结构体
 */
export interface RunCommandsRequest {
  /**
   * 待执行命令
   */
  MgoCommands: Array<MgoCommandParam>
  /**
   * 实例ID
   */
  Tag?: string
  /**
   * 环境id
   */
  EnvId?: string
  /**
   * Mongo连接器实例信息
   */
  MongoConnector?: MongoConnector
}

/**
 * 索引命中信息
 */
export interface IndexAccesses {
  /**
   * 索引命中次数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Ops?: number
  /**
   * 命中次数从何时开始计数
注意：此字段可能返回 null，表示取不到有效值。
   */
  Since?: string
}

/**
 * 内网配置
 */
export interface IntranetConfigOut {
  /**
   * <p>是否固定内网 IP</p>
   */
  IpFixed?: string
  /**
   * <p>若已启用固定内网IP，则该字段返回使用的IP列表</p>
   */
  IpAddress?: Array<string>
}

/**
 * MySql 集群详情
 */
export interface MySQLClusterDetail {
  /**
   * 集群ID
   */
  DbClusterId?: string
  /**
   * 网络详情
   */
  NetInfo?: MySQLNetDetail
  /**
   * 数据库详情
   */
  DbInfo?: ClusterDetail
}

/**
 * DescribeAuthDomains请求参数结构体
 */
export interface DescribeAuthDomainsRequest {
  /**
   * 环境ID
   */
  EnvId: string
}

/**
 * 平台版本消耗数据
 */
export interface PlatformCreditsUsageDaily {
  /**
   * <p>数据日期</p><p>参数格式：YYYY-MM-DD</p>
   */
  Date?: string
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
  /**
   * <p>资源点原价消耗</p>
   */
  OriginCredits?: number
}

/**
 * 安全网关自定义配置
 */
export interface WxGatewayCustomConfig {
  /**
   * 是否开启x-real-ip
   */
  IsOpenXRealIp?: boolean
  /**
   * 封禁配置
   */
  BanConfig?: BanConfig
  /**
   * 获取源ip方式，PPV1(Proxy Protocol V1)、PPV2(Proxy Protocol V2)、TOA(tcp option address)
   */
  SourceIpType?: string
  /**
   * 日志信息
   */
  LogConfig?: CustomLogConfig
  /**
   * 是否开启http1.0
   */
  IsAcceptHttpOne?: boolean
}

/**
 * ResetPGAccountPassword请求参数结构体
 */
export interface ResetPGAccountPasswordRequest {
  /**
   * <p>环境ID</p>
   */
  EnvId: string
  /**
   * <p>要设置的密码</p><p>入参限制：长度8 ~ 32位，不能以&quot; / &quot;开头; 必须包含以下四项，字符种类:  小写字母： [a ~ z] 大写字母：[A ～ Z] 数字：0 - 9 特殊字符：()~!@#$%^&amp;*-+=_|{}[]:&lt;&gt;,.?/` 示例值：A8b!C2d#E4f&amp;</p>
   */
  Password: string
}

/**
 * 指标用量明细
 */
export interface MetricUsage {
  /**
   * <p>指标名称</p>
   */
  MetricName?: string
  /**
   * <p>资源类型</p>
   */
  ResourceType?: string
  /**
   * <p>原始资源用量</p>
   */
  Value?: number
  /**
   * <p>资源点用量</p>
   */
  CreditsValue?: number
  /**
   * <p>计费周期类型，取值为hourly/daily</p>
   */
  BillingCycleType?: string
  /**
   * <p>原始资源用量单位</p>
   */
  Unit?: string
  /**
   * <p>原始资源用量明细</p>
   */
  ValueDetailList?: Array<ValueDetail>
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
}

/**
 * DescribeCloudBaseRunBuildLog返回参数结构体
 */
export interface DescribeCloudBaseRunBuildLogResponse {
  /**
   * 日志
注意：此字段可能返回 null，表示取不到有效值。
   */
  Log?: CloudBaseRunBuildLog
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCreditsUsage返回参数结构体
 */
export interface DescribeCreditsUsageResponse {
  /**
   * <p>资源点套餐内用量</p>
   */
  DeductValue?: number
  /**
   * <p>资源点资源包用量</p>
   */
  PackageDeductValue?: number
  /**
   * <p>资源点按量用量</p>
   */
  ReportValue?: number
  /**
   * <p>历史周期资源点用量</p>
   */
  HistoryDeducted?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseACL返回参数结构体
 */
export interface DescribeDatabaseACLResponse {
  /**
   * 权限标签。包含以下取值：
<li> READONLY：所有用户可读，仅创建者和管理员可写</li>
<li> PRIVATE：仅创建者及管理员可读写</li>
<li> ADMINWRITE：所有用户可读，仅管理员可写</li>
<li> ADMINONLY：仅管理员可读写</li>
   */
  AclTag?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribePlatformCreditsUsageDetail返回参数结构体
 */
export interface DescribePlatformCreditsUsageDetailResponse {
  /**
   * <p>用量数据</p>
   */
  Usages?: Array<PlatformPkgCreditsUsage>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyPlatformHTTPServiceRoute请求参数结构体
 */
export interface ModifyPlatformHTTPServiceRouteRequest {
  /**
   * <p>平台id</p>
   */
  PlatformId: string
  /**
   * <p>域名路由信息</p>
   */
  Domain: HTTPServiceDomainParam
}

/**
 * DescribeManagedAIModelList请求参数结构体
 */
export interface DescribeManagedAIModelListRequest {
  /**
   * <p>环境id</p>
   */
  EnvId: string
}

/**
 * AI 模型信息
 */
export interface AIModelGroup {
  /**
   * <p>模型分组</p><p>枚举值：</p><ul><li>hunyuan-exp： 内置 hunyuan 分组，Models 中包含混元生文模型</li><li>hunyuan-image： 内置 hunyuan 分组，Models 中包含混元生图模型</li><li>deepseek： 内置 deepseek 分组，Models 中包含Deepseek生文模型</li><li>cloudbase： 内置 cloudbase 分组，Models 中包含云开发提供的模型，支持的所有模型可从 DescribeManagedAIModelList 获取</li><li>custom-xxxx： 自定义模型分组，Models 中包含用户自行配置的模型</li></ul>
   */
  GroupName?: string
  /**
   * <p>模型列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Models?: Array<AIModel>
  /**
   * <p>模型类型</p><p>枚举值：</p><ul><li>builtin： 内置模型分组类别</li><li>custom： 用户自定义模型分组类别</li></ul>
   */
  Type?: string
  /**
   * <p>原始模型类型</p><p>枚举值：</p><ul><li>builtin： 内置模型类型</li><li>custom： 用户自定义模型类型</li></ul>
   */
  OriginType?: string
  /**
   * <p>备注</p>
   */
  Remark?: string
  /**
   * <p>模型地址</p>
   */
  BaseUrl?: string
  /**
   * <p>模型状态, 1: 开启, 2: 关闭</p>
   */
  Status?: number
  /**
   * <p>模型密钥</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Secret?: AIModelSecret
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
}

/**
 * ModifyStorageSource请求参数结构体
 */
export interface ModifyStorageSourceRequest {
  /**
   * 环境ID
   */
  EnvId: string
  /**
   * 存储源
   */
  StorageConfig: ExternalStorage
}

/**
 * CreateApiKey请求参数结构体
 */
export interface CreateApiKeyRequest {
  /**
   * 环境 ID，用于标识该密钥归属的云开发环境，不同环境之间的数据相互隔离
   */
  EnvId: string
  /**
   * 密钥类型。可选值：api_key（服务端调用使用的 API 密钥，具有完整权限，请勿暴露在客户端）、publish_key（客户端使用的公开密钥，权限受限，可安全用于前端或移动端）。
   */
  KeyType: string
  /**
   * 密钥的自定义名称，用于在管理列表中标识和区分不同的密钥，建议填写能体现用途或归属的描述性名称，例如：server-prod、mobile-test
   */
  KeyName?: string
  /**
   * 密钥的有效期，单位为秒，最短不得低于 7200 秒。超过有效期后密钥将自动失效。不设置或设置为 0 则表示永不过期，建议根据安全需求合理设置有效期
   */
  ExpireIn?: number
}
