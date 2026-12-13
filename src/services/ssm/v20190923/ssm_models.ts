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
 * DeleteSecretVersion返回参数结构体
 */
export interface DeleteSecretVersionResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>凭据版本号。</p>
   */
  VersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestoreSecret返回参数结构体
 */
export interface RestoreSecretResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDescription返回参数结构体
 */
export interface UpdateDescriptionResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSecret返回参数结构体
 */
export interface DescribeSecretResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>凭据描述信息。</p>
   */
  Description?: string
  /**
   * <p>用于加密的KMS CMK ID。</p>
   */
  KmsKeyId?: string
  /**
   * <p>创建者UIN。</p>
   */
  CreateUin?: number
  /**
   * <p>凭据状态：Enabled、Disabled、PendingDelete, Creating, Failed。</p>
   */
  Status?: string
  /**
   * <p>删除日期，unix 时间戳，非计划删除状态的凭据为0。</p>
   */
  DeleteTime?: number
  /**
   * <p>创建日期。</p>
   */
  CreateTime?: number
  /**
   * <p>0 --  用户自定义凭据类型；1 -- 数据库凭据类型；2 -- SSH密钥对凭据类型；3 -- 云API密钥（AKSK）凭据类型（使用此功能需要联系云助手单独开启白名单）；4 -- Redis类型凭据。</p>
   */
  SecretType?: number
  /**
   * <p>云产品名称。</p>
   */
  ProductName?: string
  /**
   * <p>云产品实例ID。</p>
   */
  ResourceID?: string
  /**
   * <p>是否开启轮转：True -- 开启轮转；False -- 关闭轮转。</p>
   */
  RotationStatus?: boolean
  /**
   * <p>轮转周期，默认以天为单位。</p>
   */
  RotationFrequency?: number
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对凭据的名称。</p>
   */
  ResourceName?: string
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所属的项目ID。</p>
   */
  ProjectID?: number
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所关联的CVM实例ID。</p>
   */
  AssociatedInstanceIDs?: Array<string>
  /**
   * <p>当凭据类型为云API密钥对凭据时，此字段有效，用于表示此云API密钥对所属的用户UIN。</p>
   */
  TargetUin?: number
  /**
   * <p>凭据额外配置</p>
   */
  AdditionalConfig?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥加密</li><li>1： 软密钥加密</li></ul><p>默认值：0</p>
   */
  EncryptType?: number
  /**
   * <p>凭据更新状态</p>
   */
  EncryptSwitching?: boolean
  /**
   * <p>创建者 uin 字符串</p>
   */
  CreateUinString?: string
  /**
   * <p>所属用户UIN 字符串</p>
   */
  TargetUinString?: string
  /**
   * <p>对应云产品的账号信息</p>
   */
  AccountInfoList?: Array<SecretAccountInfo>
  /**
   * <p>下次轮转日期。</p><p>参数格式：YYYY-MM-DD</p><p>开启轮转且可计算下次轮转日期时返回。</p>
   */
  NextRotationTime?: string
  /**
   * <p>凭据所属账号信息。</p><p>账号名称无法获取时可能为空。</p>
   */
  Owner?: SecretAccount
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSupportedProducts请求参数结构体
 */
export type DescribeSupportedProductsRequest = null

/**
 * 凭据账户信息
 */
export interface SecretAccount {
  /**
   * <p>凭据拥有者账号的主账号 UIN。</p>
   */
  AccountUin?: string
  /**
   * <p>凭据拥有者账号的名称。</p><p>拥有者为请求者本人（单账号场景）时，没有名称数据来源，返回空字符串。</p>
   */
  AccountName?: string
  /**
   * <p>凭据拥有者账号的 AppID。</p>
   */
  AccountAppID?: string
}

/**
 * GetSecretValue请求参数结构体
 */
export interface GetSecretValueRequest {
  /**
   * <p>指定凭据的名称。</p>
   */
  SecretName: string
  /**
   * <p>指定要读取的凭据版本号。仅传 VersionId 时按该版本号精确读取；云产品及 Redis/MongoDB 凭据可通过 SSM_Current 读取当前版本。</p><p>入参限制：同时指定 VersionStage 时，两者必须指向同一版本，否则返回 ResourceNotFound。</p><p>自定义、云产品及 Redis/MongoDB 凭据在 VersionId 和 VersionStage 均未指定时，默认读取 Stage_Current 标签指向的版本；未设置该标签返回 InvalidParameterValue，不回退到 SSM_Current。</p>
   */
  VersionId?: string
  /**
   * <p>用于加密返回凭据值的 PEM 格式公钥，支持 RSA 2048 和 SM2。未指定时，凭据值按原有方式返回。</p>
   */
  EncryptionPublicKey?: string
  /**
   * <p>非对称加密算法，仅在指定 EncryptionPublicKey 时生效。支持 SM2、SM2_C1C3C2_ASN1、RSAES_PKCS1_V1_5、RSAES_OAEP_SHA_1、RSAES_OAEP_SHA_256，默认值为 SM2。</p>
   */
  EncryptionAlgorithm?: string
  /**
   * <p>用于选择凭据版本的标签。支持自定义、云产品及 Redis/MongoDB 凭据。</p><p>枚举值：</p><ul><li>Stage_Current： 读取用户设置的当前版本标签所绑定的版本。标签不会自动设置，也不会跟随账号迁移。</li></ul><p>仅支持 Stage_Current，大小写敏感。仅传标签时按绑定关系取值；与 VersionId 同时传入时必须指向同一版本。两者均不传时默认解析 Stage_Current，未设置该标签返回 InvalidParameterValue。</p>
   */
  VersionStage?: string
}

/**
 * DeleteSecret请求参数结构体
 */
export interface DeleteSecretRequest {
  /**
   * <p>指定需要删除的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>指定计划删除日期，单位（天），0（默认）表示立即删除， 1-30 表示预留的天数，超出该日期之后彻底删除。<br>当凭据类型为SSH密钥对凭据时，此字段只能取值只能为0。</p>
   */
  RecoveryWindowInDays?: number
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，取值：<br>True -- 表示不仅仅清理此凭据中存储的SSH密钥信息，还会将SSH密钥对从CVM侧进行清理。注意，如果SSH密钥此时绑定了CVM实例，那么会清理失败。<br>False --  表示仅仅清理此凭据中存储的SSH密钥信息，不在CVM侧进行清理。</p>
   */
  CleanSSHKey?: boolean
  /**
   * <p>删除模式</p><p>枚举值：</p><ul><li>0： 仅删除凭据</li><li>1： 删除凭据和账号</li></ul><p>默认值为 0。值为 1 仅支持部分云产品凭据（SecretType 为 1 或 4）；PostgreSQL 和 MongoDB 不支持。对拟删除且非受保护的云账号，若被其他凭据引用会拒绝删除。</p>
   */
  DeleteMode?: number
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，删除该账号下的凭据。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * CreateSecret请求参数结构体
 */
export interface CreateSecretRequest {
  /**
   * <p>凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。一旦创建不可修改。</p>
   */
  SecretName: string
  /**
   * <p>凭据版本，查询凭据信息时需要根据SecretName 和 VersionId进行查询，最长64 字节，使用字母、数字或者 - _ . 的组合并且以字母或数字开头。若为空，则使用默认的初始凭据版本号。可选，若为空或该凭据为云产品类凭据，则该版本号默认为 SSM_Current。</p>
   */
  VersionId?: string
  /**
   * <p>描述信息，用于详细描述用途等，最大支持2048字节。</p>
   */
  Description?: string
  /**
   * <p>指定对凭据进行加密的KMS CMK。如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。您也可以指定在同region 下自行创建的KMS CMK进行加密。</p>
   */
  KmsKeyId?: string
  /**
   * <p>凭据类型，默认为0自定义凭据。</p>
   */
  SecretType?: number
  /**
   * <p>二进制凭据信息base64编码后的明文。SecretBinary 和 SecretString 必须且只能设置一个，最大支持32KB字节。</p>
   */
  SecretBinary?: string
  /**
   * <p>文本类型凭据信息明文（不需要进行base64编码）。SecretBinary 和 SecretString 必须且只能设置一个，最大支持32KB字节。</p>
   */
  SecretString?: string
  /**
   * <p>JSON 格式字符串，用于指定特定凭据类型的额外配置。</p>
   */
  AdditionalConfig?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。</p><p>取值参考：DescribeClusters</p><p>可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。</p>
   */
  KmsHsmClusterId?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥加密</li><li>1： 软密钥加密</li></ul>
   */
  EncryptType?: number
  /**
   * <p>凭据所属的目标账号 UIN。</p><p>参数格式：不含空格、无前导零的正十进制主账号 UIN。</p><p>不传或为空时，在当前账号下创建；指定其他账号时，需要满足多账号管理授权及共享套餐等条件。</p>
   */
  OwnerUin?: string
}

/**
 * RotateProductSecret请求参数结构体
 */
export interface RotateProductSecretRequest {
  /**
   * <p>需要轮转的凭据名。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。不支持跨账号轮转访问密钥凭据。</p>
   */
  OwnerUin?: string
}

/**
 * CreateProductSecret请求参数结构体
 */
export interface CreateProductSecretRequest {
  /**
   * <p>凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。</p>
   */
  SecretName: string
  /**
   * <p>创建的云产品账号名称。</p><p>入参限制：以字母开头，只能包含字母、数字和下划线；长度不能超过对应云产品账号名的最大长度，并需为轮转账号名预留 _r 后缀所占的 2 个字符。</p>
   */
  UserNamePrefix: string
  /**
   * <p>凭据所绑定的云产品名称，如Mysql，可以通过DescribeSupportedProducts接口获取所支持的云产品名称。</p>
   */
  ProductName: string
  /**
   * <p>云产品实例ID。</p><p>取值参考：</p><ul><li>DescribeInstanceInfo</li><li><a href="https://cloud.tencent.com/document/api/240/35769">DescribeDBInstances</a></li><li><a href="https://cloud.tencent.com/document/api/239/20018">DescribeInstances</a></li><li>DescribeInstances</li></ul><p>实例ID为凭据所绑定云产品的实例ID，请通过对应云产品的实例查询接口获取；PostgreSQL、TDSQL-C 等产品可在对应产品的控制台实例列表中查看。</p>
   */
  InstanceID: string
  /**
   * <p>账号的域名，IP形式，支持填入%。</p>
   */
  Domains: Array<string>
  /**
   * <p>将凭据与云产品实例绑定时，需要授予的权限列表。</p>
   */
  PrivilegesList: Array<ProductPrivilegeUnit>
  /**
   * <p>描述信息，用于详细描述用途等，最大支持2048字节。</p>
   */
  Description?: string
  /**
   * <p>指定对凭据进行加密的KMS CMK。<br>如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。<br>您也可以指定在同region 下自行创建的KMS CMK进行加密。</p>
   */
  KmsKeyId?: string
  /**
   * <p>标签列表。</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>用户自定义的开始轮转时间，格式：2006-01-02 15:04:05。<br>当EnableRotation为True时，此参数必填。</p>
   */
  RotationBeginTime?: string
  /**
   * <p>是否开启轮转<br>True -- 开启<br>False -- 不开启<br>如果不指定，默认为False。</p>
   */
  EnableRotation?: boolean
  /**
   * <p>轮转周期，以天为单位，默认为1天。</p>
   */
  RotationFrequency?: number
  /**
   * <p>KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。</p><p>取值参考：DescribeClusters</p><p>可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。</p>
   */
  KmsHsmClusterId?: string
  /**
   * <p>账户备注</p>
   */
  AccountRemark?: string
  /**
   * <p>数据库账号类型，目前仅在创建sqlserver凭据场景会使用到，仅支持L3</p><p>枚举值：</p><ul><li>L3： 普通权限账号</li></ul>
   */
  AccountType?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥</li><li>1： 软件密钥</li></ul><p>默认值：0</p>
   */
  EncryptType?: number
  /**
   * <p>创建的凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，在当前账号下创建凭据；为其他账号创建凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * GetSecretValue返回参数结构体
 */
export interface GetSecretValueResponse {
  /**
   * <p>凭据的名称。</p>
   */
  SecretName?: string
  /**
   * <p>该凭据对应的版本号。</p>
   */
  VersionId?: string
  /**
   * <p>在创建凭据(CreateSecret)时，如果指定的是二进制数据，则该字段为返回结果，并且使用base64进行编码，应用方需要进行base64解码后获取原始数据。<br>SecretBinary和SecretString只有一个不为空。</p>
   */
  SecretBinary?: string
  /**
   * <p>在创建凭据(CreateSecret)时，如果指定的是普通文本数据，则该字段为返回结果。<br>SecretBinary和SecretString只有一个不为空。</p>
   */
  SecretString?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetRegions返回参数结构体
 */
export interface GetRegionsResponse {
  /**
   * region列表。
   */
  Regions: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSupportedProducts返回参数结构体
 */
export interface DescribeSupportedProductsResponse {
  /**
   * 支持的所有云产品列表。
每种云产品与凭据类型的对应关系如下：
当SecretType为1时，支持的云产品列表包括：Mysql、Tdsql-mysql、Tdsql_C_Mysql；
当SecretType为2时，支持的产品列表为：Cvm；
当SecretType为3时，支持的产品列表为：Cam（此功能的使用需要联系云助手单独开始白名单）；
当SecretType为4时，支持的产品列表为：Redis。
   */
  Products?: Array<string>
  /**
   * 支持的产品个数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSecretVersion请求参数结构体
 */
export interface DeleteSecretVersionRequest {
  /**
   * <p>指定凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>指定该名称下需要删除的凭据的版本号。</p><p>仅支持删除自定义凭据版本。目标版本持有 Stage_Current 时返回 FailedOperation，须先通过 UpdateSecret 将标签迁移到其他已有版本。同一凭据的多个版本持有 Stage_Current 时也返回 FailedOperation，须先通过 UpdateSecret 修复重复绑定。存在并发写入或轮转等操作、未取得共享写锁时返回 OperationDenied。</p>
   */
  VersionId: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * 凭据的基础信息
 */
export interface SecretMetadata {
  /**
   * <p>凭据名称</p>
   */
  SecretName?: string
  /**
   * <p>凭据的描述信息</p>
   */
  Description?: string
  /**
   * <p>用于加密凭据的KMS KeyId</p>
   */
  KmsKeyId?: string
  /**
   * <p>创建者UIN</p>
   */
  CreateUin?: number
  /**
   * <p>凭据状态，取值如下：</p><p>枚举值：</p><ul><li>Enabled： 凭据已启用</li><li>Disabled： 凭据已禁用</li><li>PendingDelete： 计划删除中</li><li>PendingCreate： 云产品凭据创建中</li><li>CreateFailed： 云产品凭据创建失败</li><li>Deleting： 云产品凭据异步删除中</li><li>DeleteFailed： 云产品凭据异步删除失败</li></ul>
   */
  Status?: string
  /**
   * <p>凭据删除日期，对于status为PendingDelete 的有效，unix时间戳</p>
   */
  DeleteTime?: number
  /**
   * <p>凭据创建时间，unix时间戳</p>
   */
  CreateTime?: number
  /**
   * <p>用于加密凭据的KMS CMK类型，DEFAULT 表示SecretsManager 创建的默认密钥， CUSTOMER 表示用户指定的密钥</p>
   */
  KmsKeyType?: string
  /**
   * <p>1:--开启轮转；0--禁止轮转</p>
   */
  RotationStatus?: number
  /**
   * <p>下一次轮转开始时间，unix 时间戳</p>
   */
  NextRotationTime?: number
  /**
   * <p>0 -- 用户自定义凭据；<br>1 -- 云产品凭据；<br>2 -- SSH密钥对凭据；<br>3 -- 云API密钥对凭据；<br>4 -- Redis类型凭据；</p>
   */
  SecretType?: number
  /**
   * <p>云产品名称，仅在SecretType为1，即凭据类型为云产品凭据时生效</p>
   */
  ProductName?: string
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对凭据的名称。</p>
   */
  ResourceName?: string
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所属的项目ID。</p>
   */
  ProjectID?: number
  /**
   * <p>当凭据类型为SSH密钥对凭据时，此字段有效，用于表示SSH密钥对所关联的CVM实例ID。</p>
   */
  AssociatedInstanceIDs?: Array<string>
  /**
   * <p>当凭据类型为云API密钥对凭据时，此字段有效，用于表示云API密钥对所属的用户UIN。</p>
   */
  TargetUin?: number
  /**
   * <p>轮转的频率，以天作为单位，在轮转开启状态下生效。</p>
   */
  RotationFrequency?: number
  /**
   * <p>云产品凭据对应的云产品实例 ID 号。</p>
   */
  ResourceID?: string
  /**
   * <p>用户指定的轮转开始时间。</p>
   */
  RotationBeginTime?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥加密</li><li>1： 软密钥加密</li></ul><p>默认值：0</p>
   */
  EncryptType?: number
  /**
   * <p>凭据密钥加密切换中</p>
   */
  EncryptSwitching?: boolean
  /**
   * <p>创建者 UIN 字符串</p>
   */
  CreateUinString?: string
  /**
   * <p>所属者 UIN 字符串</p><p>用以兼容uint64,防止精度丢失</p>
   */
  TargetUinString?: string
  /**
   * <p>凭据归属账号信息</p>
   */
  Owner?: SecretAccount
}

/**
 * ListSecretVersionIds请求参数结构体
 */
export interface ListSecretVersionIdsRequest {
  /**
   * <p>凭据名称</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * DisableSecret返回参数结构体
 */
export interface DisableSecretResponse {
  /**
   * <p>停用的凭据名称。</p>
   */
  SecretName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSSHKeyPairSecret返回参数结构体
 */
export interface CreateSSHKeyPairSecretResponse {
  /**
   * <p>创建的凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>创建的SSH密钥ID。</p>
   */
  SSHKeyID?: string
  /**
   * <p>创建的SSH密钥名称。</p>
   */
  SSHKeyName?: string
  /**
   * <p>标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误</p>
   */
  TagCode?: number
  /**
   * <p>标签操作的返回信息。</p>
   */
  TagMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateRotationStatus返回参数结构体
 */
export interface UpdateRotationStatusResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSecret返回参数结构体
 */
export interface CreateSecretResponse {
  /**
   * <p>新创建的凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>新创建的凭据版本。</p>
   */
  VersionId?: string
  /**
   * <p>标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误</p>
   */
  TagCode?: number
  /**
   * <p>标签操作的返回信息</p>
   */
  TagMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetRegions请求参数结构体
 */
export type GetRegionsRequest = null

/**
 * UpdateSecret返回参数结构体
 */
export interface UpdateSecretResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>凭据版本号。</p>
   */
  VersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRotationDetail请求参数结构体
 */
export interface DescribeRotationDetailRequest {
  /**
   * <p>指定需要获取凭据轮转详细信息的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * 标签键和标签值
 */
export interface Tag {
  /**
   * 标签键
   */
  TagKey: string
  /**
   * 标签值
   */
  TagValue: string
}

/**
 * ListSecrets请求参数结构体
 */
export interface ListSecretsRequest {
  /**
   * <p>查询列表的起始位置，以0开始，不设置默认为0。</p>
   */
  Offset?: number
  /**
   * <p>单次查询返回的最大数量。不传或传 0 时使用默认值 10。</p><p>当 OwnerUinList 包含其他账号时，最大值为 100，超过 100 返回 InvalidParameterValue。</p>
   */
  Limit?: number
  /**
   * <p>根据创建时间的排序方式，0或者不设置则使用降序排序， 1 表示升序排序。</p>
   */
  OrderType?: number
  /**
   * <p>根据凭据状态进行过滤。<br>默认为0表示查询全部。<br>1 --  表示查询Enabled 凭据列表。<br>2 --  表示查询Disabled 凭据列表。<br>3 --  表示查询PendingDelete 凭据列表。<br>4 --  表示PendingCreate。<br>5 --  表示CreateFailed。<br>其中状态PendingCreate和CreateFailed只有在SecretType为云产品凭据时生效</p>
   */
  State?: number
  /**
   * <p>根据凭据名称进行过滤，为空表示不过滤。</p>
   */
  SearchSecretName?: string
  /**
   * <p>标签过滤条件。</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>0  -- 表示用户自定义凭据，默认为0。<br>1  -- 表示用户云产品凭据。<br>2 -- 表示SSH密钥对凭据。<br>3 -- 表示云API密钥对凭据。</p>
   */
  SecretType?: number
  /**
   * <p>此参数仅在SecretType参数值为1时生效，<br>当SecretType值为1时：<br>如果ProductName值为空，则表示查询所有类型的云产品凭据；<br>如果ProductName值为某个指定的云产品值如Mysql时，则表示查询Mysql数据库凭据；<br>如果ProductName值为多个云产品值，如：Mysql,Tdsql-mysql,Tdsql_C_Mysql（多个值以英文逗号,分隔开）则表示查询三种云产品类型的凭据；<br>支持的云产品列表请通过接口：DescribeSupportedProducts进行查询。</p>
   */
  ProductName?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥加密</li><li>1： 软密钥加密</li></ul><p>默认值：0</p>
   */
  EncryptType?: number
  /**
   * <p>云产品实例 ID</p>
   */
  InstanceID?: string
  /**
   * <p>指定需要查询的凭据所属账号主账号 UIN 列表。不传或传空列表时，仅查询当前账号的凭据。传入其他账号时，仅查询列表中指定账号的凭据；如需同时查询当前账号，须在列表中显式包含当前账号 UIN。</p><p>入参限制：每项为有效的数字 UIN 字符串，列表最多 100 项，重复项也计入数量限制。查询其他账号须具备相应的多账号管理权限。</p>
   */
  OwnerUinList?: Array<string>
}

/**
 * UpdateDescription请求参数结构体
 */
export interface UpdateDescriptionRequest {
  /**
   * <p>指定需要更新描述信息的凭据名。</p>
   */
  SecretName: string
  /**
   * <p>新的描述信息，最大长度2048个字节。</p>
   */
  Description: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，更新该账号下凭据的描述信息。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * EnableSecret返回参数结构体
 */
export interface EnableSecretResponse {
  /**
   * <p>启用的凭据名称。</p>
   */
  SecretName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSSHKeyPairSecret请求参数结构体
 */
export interface CreateSSHKeyPairSecretRequest {
  /**
   * <p>凭据名称，同一region内不可重复，最长128字节，使用字母、数字或者 - _ 的组合，第一个字符必须为字母或者数字。</p>
   */
  SecretName: string
  /**
   * <p>密钥对创建后所属的项目ID。</p>
   */
  ProjectId: number
  /**
   * <p>描述信息，用于详细描述用途等，最大支持2048字节。</p>
   */
  Description?: string
  /**
   * <p>指定对凭据进行加密的KMS CMK。<br>如果为空则表示使用Secrets Manager为您默认创建的CMK进行加密。<br>您也可以指定在同region 下自行创建的KMS CMK进行加密。</p>
   */
  KmsKeyId?: string
  /**
   * <p>标签列表。</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>用户自定义输入的SSH密钥对的名称，可由数字，字母和下划线组成，只能以数字和字母开头，长度不超过25个字符。</p>
   */
  SSHKeyName?: string
  /**
   * <p>KMS的独享集群的ID。当KmsKeyId为空,并且用户的KMS存在有效的HsmClusterId时有效。</p><p>取值参考：DescribeClusters</p><p>可通过云加密机服务的 DescribeClusters 接口查询集群列表获取。</p>
   */
  KmsHsmClusterId?: string
  /**
   * <p>凭据加密类型</p><p>枚举值：</p><ul><li>0： KMS 密钥</li><li>1： 软件密钥</li></ul><p>默认值：0</p>
   */
  EncryptType?: number
  /**
   * <p>创建凭据的目标腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，在当前账号下创建；为其他账号创建时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * UpdateRotationStatus请求参数结构体
 */
export interface UpdateRotationStatusRequest {
  /**
   * <p>云产品凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>是否开启轮转。</p><p>枚举值：</p><ul><li>true： 开启轮转</li><li>false： 禁止轮转</li></ul>
   */
  EnableRotation: boolean
  /**
   * <p>轮转周期，以天为单位。开启轮转时需传入符合该凭据类型要求的周期。</p>
   */
  Frequency?: number
  /**
   * <p>用户设置的期望开始轮转时间。开启轮转时，不填则使用当前时间。</p><p>参数格式：YYYY-MM-DD hh:mm:ss</p><p>入参限制：传入时须晚于当前时间。</p>
   */
  RotationBeginTime?: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * UpdateSecret请求参数结构体
 */
export interface UpdateSecretRequest {
  /**
   * <p>指定需要更新凭据内容的名称。</p>
   */
  SecretName: string
  /**
   * <p>指定需要更新内容或设置版本标签的已有版本号，必填。</p><p>指定 VersionStage 时，将该标签迁移到此版本。目标版本不存在返回 ResourceNotFound；凭据处于 PendingCreate 或 CreateFailed 状态时返回 FailedOperation。</p>
   */
  VersionId: string
  /**
   * <p>新的二进制凭据内容，须使用 Base64 编码，仅自定义凭据支持通过本接口更新内容。</p><p>入参限制：未指定 VersionStage 时，SecretString 和 SecretBinary 必须且只能一个非空；指定 VersionStage 时可均不传以仅迁移标签，但不能同时非空。云产品及 Redis/MongoDB 凭据须省略两项内容。</p>
   */
  SecretBinary?: string
  /**
   * <p>新的文本凭据内容，无需 Base64 编码，仅自定义凭据支持通过本接口更新内容。</p><p>入参限制：未指定 VersionStage 时，SecretString 和 SecretBinary 必须且只能一个非空；指定 VersionStage 时可均不传以仅迁移标签，但不能同时非空。云产品及 Redis/MongoDB 凭据须省略两项内容。</p>
   */
  SecretString?: string
  /**
   * <p>将 Stage_Current 标签设置或迁移到 VersionId 指定的已有版本，大小写敏感。</p><p>入参限制：支持自定义、云产品及 Redis/MongoDB 凭据；VersionId 必填。</p><p>自定义凭据可仅设置标签，也可同时更新内容；SecretString 和 SecretBinary 不能同时非空。云产品及 Redis/MongoDB 仅支持标签操作，两项内容均须省略。标签绑定版本号，原轮转流程保持不变；绑定历史版本不保证账密仍有效。</p>
   */
  VersionStage?: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；操作其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * DescribeAsyncRequestInfo返回参数结构体
 */
export interface DescribeAsyncRequestInfoResponse {
  /**
   * <p>0:处理中，1:处理成功，2:处理失败</p>
   */
  TaskStatus?: number
  /**
   * <p>任务描述信息。</p>
   */
  Description?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestoreSecret请求参数结构体
 */
export interface RestoreSecretRequest {
  /**
   * <p>指定需要恢复的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，恢复该账号下计划删除中的凭据。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * RotateProductSecret返回参数结构体
 */
export interface RotateProductSecretResponse {
  /**
   * <p>当凭据类型为云产品凭据时（即SecretType为1，如MySQL、Tdsql等托管凭据）此字段有效，返回轮转异步任务ID号。</p>
   */
  FlowID?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateService返回参数结构体
 */
export interface CreateServiceResponse {
  /**
   * <p>SSM 服务资源 ID，供调用方保存并标识该服务资源。</p><p>参数格式：一期后付费为 ssm_ 加 AppId，如 ssm_1250000000。</p><p>默认值：留空。</p><p>返回时资源可能仍在发货，不代表服务已可用。</p>
   */
  ResourceId?: string
  /**
   * <p>计费交易订单号，用于核对本次开通订单</p><p>参数格式：留空；不承诺固定长度或纯数字格式。</p><p>默认值：留空。</p><p>来自计费返回的订单号；订单形成不代表发货完成。</p>
   */
  OrderId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 凭据版本号列表信息
 */
export interface VersionInfo {
  /**
   * <p>版本号</p>
   */
  VersionId?: string
  /**
   * <p>创建时间，unix时间戳。</p>
   */
  CreateTime?: number
  /**
   * <p>该版本持有的公开版本标签列表，用于查看标签指向。</p><p>自定义、云产品及 Redis/MongoDB 凭据在版本列表中返回此字段，仅包含 Stage_Current；无标签时返回空数组 []。</p>
   */
  VersionStages?: Array<string>
}

/**
 * CreateService请求参数结构体
 */
export interface CreateServiceRequest {
  /**
   * <p>仅支持 PostPay，区分大小写</p><p>枚举值：</p><ul><li>PostPay： 后付费 按量计费模式</li></ul><p>仅支持 PostPay，区分大小写</p>
   */
  PayMode: string
  /**
   * <p>客户端生成的创建请求标识。同一次逻辑创建发生重试时，须使用相同的值。</p><p>参数格式：1～64 个可见 ASCII 字符（! 至 ~）。</p><p>入参限制：必填；不能含空格、中文或控制字符。建议使用 ssm-&lt;UUID&gt;，不要包含密钥或个人信息。</p><p>默认值：留空，由调用方生成；不要设置固定默认值。</p><p>SSM 将其透传给计费侧，不存储或返回。订单状态不明时先核单，再决定是否用原值重试。</p>
   */
  ClientToken: string
}

/**
 * 标签过滤器
 */
export interface TagFilter {
  /**
   * 标签键
   */
  TagKey: string
  /**
   * <p>标签值。</p><p>标签值</p>
   */
  TagValue?: Array<string>
}

/**
 * PutSecretValue请求参数结构体
 */
export interface PutSecretValueRequest {
  /**
   * <p>指定需要增加版本的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>指定新增凭据版本的版本号。可选，未指定时由系统生成 UUID v4，并通过响应 VersionId 返回。</p><p>参数格式：最长64字节，使用字母、数字或 - _ . 的组合，并以字母或数字开头。</p><p>省略 VersionId 的每次调用都会生成新版本。需要识别同一版本或处理重试时，由调用方生成并复用 VersionId；已有版本号返回 ResourceInUse.VersionIdExists。</p>
   */
  VersionId?: string
  /**
   * <p>二进制凭据信息，使用base64编码。<br>SecretBinary 和 SecretString 必须且只能设置一个。</p>
   */
  SecretBinary?: string
  /**
   * <p>文本类型凭据信息明文（不需要进行base64编码），SecretBinary 和 SecretString 必须且只能设置一个。</p>
   */
  SecretString?: string
  /**
   * <p>为新增版本设置版本标签，仅支持 Stage_Current，大小写敏感。本接口仅支持自定义凭据。</p><p>入参限制：SecretString 和 SecretBinary 必须且只能指定一个非空值。</p>
   */
  VersionStage?: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，向该账号下的凭据新增版本。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * PutSecretValue返回参数结构体
 */
export interface PutSecretValueResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>新增加的版本号。</p>
   */
  VersionId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRotationHistory返回参数结构体
 */
export interface DescribeRotationHistoryResponse {
  /**
   * <p>版本号列表</p>
   */
  VersionIDs?: Array<string>
  /**
   * <p>版本号个数，可以给用户展示的版本号个数上限为10个。</p>
   */
  TotalCount?: number
  /**
   * <p>凭据对应账号相关信息</p><p>云产品凭据可返回当前、上一及历史轮转版本对应的账号信息。个别版本的账号信息获取失败时可能被跳过；无账号信息时该字段可能不返回。该列表与 VersionIDs 的数量不一定相同。</p>
   */
  AccountInfoList?: Array<SecretAccountInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetSSHKeyPairValue请求参数结构体
 */
export interface GetSSHKeyPairValueRequest {
  /**
   * <p>凭据名称，此凭据只能为SSH密钥对凭据类型。</p><p>读取本人凭据时，SecretName 与 SSHKeyId 至少填写一项；读取其他账号分享的凭据时，必须填写 SecretName。两者同时填写时须对应同一凭据。</p>
   */
  SecretName?: string
  /**
   * <p>密钥对ID，是云服务器中密钥对的唯一标识。</p>
   */
  SSHKeyId?: string
  /**
   * <p>凭据所属账号的 AppId。</p><p>默认值：0</p><p>读取其他账号分享的凭据时，填写分享方的 AppId，并同时传入 SecretName；需满足分享授权及相关账号关系要求。不传、传 0 或传入当前账号 AppId 时，读取当前账号的凭据。</p>
   */
  SecretOwnerAppId?: number
}

/**
 * DescribeAsyncRequestInfo请求参数结构体
 */
export interface DescribeAsyncRequestInfoRequest {
  /**
   * <p>异步任务ID号</p>
   */
  FlowID: number
  /**
   * <p>异步任务所属凭据的腾讯云主账号 UIN。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，查询当前账号的任务；查询其他账号的任务时，需指定任务所属账号，并满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * GetServiceStatus返回参数结构体
 */
export interface GetServiceStatusResponse {
  /**
   * <p>true表示服务已开通，false 表示服务尚未开通。</p>
   */
  ServiceEnabled?: boolean
  /**
   * <p>服务不可用类型： 0-未购买，1-正常， 2-欠费停服， 3-资源释放。</p>
   */
  InvalidType?: number
  /**
   * <p>true表示用户已经可以使用密钥安全托管功能，<br>false表示用户暂时不能使用密钥安全托管功能。</p>
   */
  AccessKeyEscrowEnabled?: boolean
  /**
   * <p>过期时间</p>
   */
  ExpireTime?: string
  /**
   * <p>计算性能限制</p>
   */
  QPSLimit?: number
  /**
   * <p>凭据个数限制</p>
   */
  SecretLimit?: number
  /**
   * <p>付费模式</p>
   */
  PayModel?: string
  /**
   * <p>自动续费标识，0:手动续费 1:自动续费 2:到期不续</p>
   */
  RenewFlag?: number
  /**
   * <p>资源id</p>
   */
  ResourceId?: string
  /**
   * <p>已托管凭据个数</p>
   */
  TotalCount?: number
  /**
   * <p>预付费购买 SSM 资源的地域 ID</p>
   */
  ResourceRegion?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRotationDetail返回参数结构体
 */
export interface DescribeRotationDetailResponse {
  /**
   * <p>是否允许轮转，true表示开启轮转，false表示禁止轮转。</p>
   */
  EnableRotation?: boolean
  /**
   * <p>凭据配置的轮转周期。云产品凭据和访问密钥凭据以天为单位。</p>
   */
  Frequency?: number
  /**
   * <p>最近一次轮转的时间，显式可见的时间字符串，格式 2006-01-02 15:04:05。</p>
   */
  LatestRotateTime?: string
  /**
   * <p>下一次开始轮转的时间，显式可见的时间字符串，格式 2006-01-02 15:04:05。</p>
   */
  NextRotateBeginTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableSecret请求参数结构体
 */
export interface EnableSecretRequest {
  /**
   * <p>指定启用凭据的名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，启用该账号下的凭据。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * 凭据关联产品时被赋予的权限
 */
export interface ProductPrivilegeUnit {
  /**
   * <p>权限名称。</p><p>权限名称，当前可选：<br>GlobalPrivileges<br>DatabasePrivileges<br>TablePrivileges<br>ColumnPrivileges</p><p>当权限为DatabasePrivileges时，必须通过参数Database指定数据库名；</p><p>当权限为TablePrivileges时，必须通过参数Database和TableName指定数据库名以及数据库中的表名；</p><p>当权限为ColumnPrivileges时，必须通过参数Database、TableName和ColumnName指定数据库、数据库中的表名以及表中的列名。</p>
   */
  PrivilegeName: string
  /**
   * 权限列表。
对于Mysql产品来说，可选权限值为：

1. GlobalPrivileges 中权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "PROCESS", "DROP","REFERENCES","INDEX","ALTER","SHOW DATABASES","CREATE TEMPORARY TABLES","LOCK TABLES","EXECUTE","CREATE VIEW","SHOW VIEW","CREATE ROUTINE","ALTER ROUTINE","EVENT","TRIGGER"。
注意，不传该参数表示清除该权限。

2. DatabasePrivileges 权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "DROP","REFERENCES","INDEX","ALTER","CREATE TEMPORARY TABLES","LOCK TABLES","EXECUTE","CREATE VIEW","SHOW VIEW","CREATE ROUTINE","ALTER ROUTINE","EVENT","TRIGGER"。
注意，不传该参数表示清除该权限。

3. TablePrivileges 权限的可选值为：权限的可选值为："SELECT","INSERT","UPDATE","DELETE","CREATE", "DROP","REFERENCES","INDEX","ALTER","CREATE VIEW","SHOW VIEW", "TRIGGER"。
注意，不传该参数表示清除该权限。

4. ColumnPrivileges 权限的可选值为："SELECT","INSERT","UPDATE","REFERENCES"。
注意，不传该参数表示清除该权限。
   */
  Privileges: Array<string>
  /**
   * 仅当PrivilegeName为DatabasePrivileges时这个值才有效。
   */
  Database?: string
  /**
   * 仅当PrivilegeName为TablePrivileges时这个值才有效，并且此时需要填充Database显式指明所在的数据库实例。
   */
  TableName?: string
  /**
   * 仅当PrivilegeName为ColumnPrivileges时这个值才生效，并且此时必须填充：
Database - 显式指明所在的数据库实例。
TableName - 显式指明所在表
   */
  ColumnName?: string
  /**
   * 仅当PrivilegeName为SchemaPrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  SchemaName?: string
  /**
   * 仅当PrivilegeName为SequencePrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  SequenceName?: string
  /**
   * 仅当PrivilegeName为ProcedurePrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  ProcedureName?: string
  /**
   * 仅当PrivilegeName为TypePrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  TypeName?: string
  /**
   * 仅当PrivilegeName为FunctionPrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  FunctionName?: string
  /**
   * 仅当PrivilegeName为ViewPrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  ViewName?: string
  /**
   * 仅当PrivilegeName为MatviewPrivileges时这个值才生效，并且此时必须填充：
目前仅postgresSQL需要
   */
  MatviewName?: string
}

/**
 * DescribeRotationHistory请求参数结构体
 */
export interface DescribeRotationHistoryRequest {
  /**
   * <p>指定需要获取凭据轮转历史的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，查询当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * GetSSHKeyPairValue返回参数结构体
 */
export interface GetSSHKeyPairValueResponse {
  /**
   * <p>SSH密钥对ID。</p>
   */
  SSHKeyID?: string
  /**
   * <p>公钥明文，使用base64编码。</p>
   */
  PublicKey?: string
  /**
   * <p>私钥明文，使用base64编码</p>
   */
  PrivateKey?: string
  /**
   * <p>此密钥对所属的项目ID。</p>
   */
  ProjectID?: number
  /**
   * <p>SSH密钥对的描述信息。<br>用户可以在CVM侧控制台对密钥对的描述信息进行修改。</p>
   */
  SSHKeyDescription?: string
  /**
   * <p>SSH密钥对的名称。<br>用户可以在CVM侧控制台对密钥对的名称进行修改。</p>
   */
  SSHKeyName?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSecret返回参数结构体
 */
export interface DeleteSecretResponse {
  /**
   * <p>指定删除的凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>删除时间的 Unix 时间戳。</p><p>单位：秒</p><p>计划删除时为计划删除时间；同步立即删除时为请求处理时间；异步删除时为任务接收时间，SSM 删除任务状态可通过 FlowID 查询。</p>
   */
  DeleteTime?: number
  /**
   * <p>异步删除任务 ID</p><p>异步删除任务提交后返回，可用于调用 DescribeAsyncRequestInfo 查询 SSM 删除任务状态；同步删除和计划删除不返回此字段。云账号清理另行异步执行，SSM 任务成功不代表云账号已删除。</p>
   */
  FlowID?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableSecret请求参数结构体
 */
export interface DisableSecretRequest {
  /**
   * <p>指定停用的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。指定其他账号时，停用该账号下的凭据。</p><p>参数格式：规范的十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，操作当前账号的凭据；指定其他账号时，需满足集团账号关系、管理角色及权限校验。</p>
   */
  OwnerUin?: string
}

/**
 * CreateProductSecret返回参数结构体
 */
export interface CreateProductSecretResponse {
  /**
   * <p>创建的凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误。</p>
   */
  TagCode?: number
  /**
   * <p>标签操作的返回信息。</p>
   */
  TagMsg?: string
  /**
   * <p>创建云产品凭据异步任务ID号。</p>
   */
  FlowID?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListSecrets返回参数结构体
 */
export interface ListSecretsResponse {
  /**
   * <p>根据State和SearchSecretName 筛选的凭据总数。</p>
   */
  TotalCount?: number
  /**
   * <p>返回凭据信息列表。</p>
   */
  SecretMetadatas?: Array<SecretMetadata>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSecret请求参数结构体
 */
export interface DescribeSecretRequest {
  /**
   * <p>指定需要获取凭据详细信息的凭据名称。</p>
   */
  SecretName: string
  /**
   * <p>凭据所属腾讯云主账号 UIN。</p><p>参数格式：十进制主账号 UIN 字符串。</p><p>不传或传入当前账号 UIN 时，查询当前账号的凭据；查询其他账号的凭据时，需满足相应的账号关系、角色和权限要求。</p>
   */
  OwnerUin?: string
}

/**
 * 凭据对应的账户信息(用户名、主机、版本号、轮转时间)
 */
export interface SecretAccountInfo {
  /**
   * <p>账户名称</p>
   */
  AccountName?: string
  /**
   * <p>账户登录主机</p>
   */
  Host?: Array<string>
  /**
   * <p>账号状态（生效中/待轮转）</p>
   */
  Version?: string
  /**
   * <p>账号轮转时间</p>
   */
  RotatedTime?: string
}

/**
 * GetServiceStatus请求参数结构体
 */
export type GetServiceStatusRequest = null

/**
 * ListSecretVersionIds返回参数结构体
 */
export interface ListSecretVersionIdsResponse {
  /**
   * <p>凭据名称。</p>
   */
  SecretName?: string
  /**
   * <p>凭据版本信息列表，包含版本号、创建时间及支持类型的版本标签。</p><p>自定义、云产品及 Redis/MongoDB 凭据的每个版本返回 VersionStages，用于查看 Stage_Current 的绑定。仅返回 Stage_Current。</p>
   */
  Versions?: Array<VersionInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}
