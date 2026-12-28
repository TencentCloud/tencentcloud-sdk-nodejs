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
 * UpdateAlias请求参数结构体
 */
export interface UpdateAliasRequest {
  /**
   * 新的别名，1-60个字符或数字的组合
   */
  Alias: string
  /**
   * CMK的全局唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * EnableWhiteBoxKey请求参数结构体
 */
export interface EnableWhiteBoxKeyRequest {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId: string
}

/**
 * AsymmetricRsaDecrypt请求参数结构体
 */
export interface AsymmetricRsaDecryptRequest {
  /**
   * <p>CMK的唯一标识</p>
   */
  KeyId: string
  /**
   * <p>使用PublicKey加密的密文，Base64编码</p>
   */
  Ciphertext: string
  /**
   * <p>在使用公钥加密时对应的算法：当前支持RSAES_OAEP_SHA_1、RSAES_OAEP_SHA_256</p>
   */
  Algorithm: string
}

/**
 * EnableKeyRotation请求参数结构体
 */
export interface EnableKeyRotationRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 密钥轮转周期，单位天，允许范围 7 ~ 365，默认值 365。
   */
  RotateDays?: number
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * DescribeWhiteBoxKeyDetails返回参数结构体
 */
export interface DescribeWhiteBoxKeyDetailsResponse {
  /**
   * 白盒密钥信息列表。
   */
  KeyInfos?: Array<WhiteboxKeyInfo>
  /**
   * 白盒密钥总数。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKey请求参数结构体
 */
export interface CreateKeyRequest {
  /**
   * <p>作为密钥更容易辨识，更容易被人看懂的别名， 不可为空，1-60个字母数字 - _ 的组合，首字符必须为字母或者数字。以 kms- 作为前缀的用于云产品使用，Alias 不可重复。</p>
   */
  Alias: string
  /**
   * <p>CMK 的描述，最大1024字节</p>
   */
  Description?: string
  /**
   * <p>指定key的用途，默认为  &quot;ENCRYPT_DECRYPT&quot; 表示创建对称加解密密钥，其它支持用途 “ASYMMETRIC_DECRYPT_RSA_2048” 表示创建用于加解密的RSA2048非对称密钥，“ASYMMETRIC_DECRYPT_RSA_3072”表示创建用于加解密的RSA3072非对称密钥，“ASYMMETRIC_DECRYPT_RSA_4096”表示创建用于加解密的RSA4096非对称密钥，“ASYMMETRIC_DECRYPT_SM2” 表示创建用于加解密的SM2非对称密钥，“ASYMMETRIC_SIGN_VERIFY_SM2” 表示创建用于签名验签的SM2非对称密钥，“ASYMMETRIC_SIGN_VERIFY_ECC” 表示创建用于签名验签的ECC非对称密钥，“ASYMMETRIC_SIGN_VERIFY_RSA_2048” 表示创建用于签名验签的RSA_2048非对称密钥，“ASYMMETRIC_SIGN_VERIFY_RSA_3072” 表示创建用于签名验签的RSA_3072非对称密钥，“ASYMMETRIC_SIGN_VERIFY_RSA_4096” 表示创建用于签名验签的RSA_4096非对称密钥，“ASYMMETRIC_SIGN_VERIFY_ECDSA384”表示创建用于签名验签的 ECDSA384 非对称密钥，<br>“ASYMMETRIC_SIGN_VERIFY_EC_SECP256K1”表示创建用于签名验签的 ECC_SECG_P256K1 非对称密钥，<br>“ASYMMETRIC_SIGN_VERIFY_EC_P521”表示创建用于签名验签的 ECC_NIST_P521 非对称密钥，<br>“ASYMMETRIC_SIGN_VERIFY_ED25519”表示创建用于签名验签的 ED25519 非对称密钥，<br>&quot;ASYMMETRIC_SIGN_VERIFY_ML_DSA_44&quot;表示创建用户签名验签的ML_DSA_44非对称密钥，<br>&quot;ASYMMETRIC_SIGN_VERIFY_ML_DSA_65&quot;表示创建用户签名验签的ML_DSA_65非对称密钥，<br>&quot;ASYMMETRIC_SIGN_VERIFY_ML_DSA_87&quot;表示创建用户签名验签的ML_DSA_87非对称密钥。完整的密钥用途与算法支持列表可通过 ListAlgorithms 接口获取。</p>
   */
  KeyUsage?: string
  /**
   * <p>指定key类型，默认为1，1表示默认类型，由KMS创建CMK密钥，2 表示EXTERNAL 类型，该类型需要用户导入密钥材料，参考 GetParametersForImport 和 ImportKeyMaterial 接口</p>
   */
  Type?: number
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>KMS 高级版对应的 HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）。可通过查询 HSM 集群列表接口获取或在控制台查看</p>
   */
  HsmClusterId?: string
}

/**
 * DisableWhiteBoxKey返回参数结构体
 */
export interface DisableWhiteBoxKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableKey返回参数结构体
 */
export interface DisableKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxServiceStatus请求参数结构体
 */
export type DescribeWhiteBoxServiceStatusRequest = null

/**
 * UpdateDataKeyDescription请求参数结构体
 */
export interface UpdateDataKeyDescriptionRequest {
  /**
   * 数据密钥的唯一标志符
   */
  DataKeyId: string
  /**
   * 数据密钥 的描述，最大100字节
   */
  Description: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * DescribeDataKey返回参数结构体
 */
export interface DescribeDataKeyResponse {
  /**
   * 数据密钥属性信息
   */
  DataKeyMetadata?: DataKeyMetadata
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableDataKey返回参数结构体
 */
export interface DisableDataKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKey请求参数结构体
 */
export interface DescribeKeyRequest {
  /**
   * CMK全局唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息
   */
  MemberAccount?: MemberAccount
}

/**
 * 白盒密钥信息
 */
export interface WhiteboxKeyInfo {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId?: string
  /**
   * 作为密钥更容易辨识，更容易被人看懂的别名， 不可为空，1-60个字母数字 - _ 的组合，首字符必须为字母或者数字. 不可重复
   */
  Alias?: string
  /**
   * 创建者
   */
  CreatorUin?: number
  /**
   * 密钥的描述信息
   */
  Description?: string
  /**
   * 密钥创建时间，Unix时间戳
   */
  CreateTime?: number
  /**
   * 白盒密钥的状态， 取值为：Enabled | Disabled
   */
  Status?: string
  /**
   * 创建者
   */
  OwnerUin?: number
  /**
   * 密钥所用的算法类型
   */
  Algorithm?: string
  /**
   * 白盒加密密钥，base64编码
   */
  EncryptKey?: string
  /**
   * 白盒解密密钥，base64编码
   */
  DecryptKey?: string
  /**
   * 资源ID，格式：creatorUin/$creatorUin/$keyId
   */
  ResourceId?: string
  /**
   * 是否有设备指纹与当前密钥绑定
   */
  DeviceFingerprintBind?: boolean
}

/**
 * DescribeDataKeys请求参数结构体
 */
export interface DescribeDataKeysRequest {
  /**
   * <p>查询DataKey的ID列表，批量查询一次最多支持100个DataKeyId。可通过数据密钥列表接口获取或在控制台查看。</p>
   */
  DataKeyIds: Array<string>
  /**
   * <p>可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。</p>
   */
  MemberAccount?: MemberAccount
}

/**
 * ListAlgorithms返回参数结构体
 */
export interface ListAlgorithmsResponse {
  /**
   * 本地区支持的对称加密算法
   */
  SymmetricAlgorithms?: Array<AlgorithmInfo>
  /**
   * 本地区支持的非对称加密算法
   */
  AsymmetricAlgorithms?: Array<AlgorithmInfo>
  /**
   * 本地区支持的非对称签名验签算法
   */
  AsymmetricSignVerifyAlgorithms?: Array<AlgorithmInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableKeys返回参数结构体
 */
export interface DisableKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 地域的QPS扩展包
 */
export interface RegionQps {
  /**
   * <p>地域</p>
   */
  Region?: string
  /**
   * <p>qps的大小</p>
   */
  Qps?: number
}

/**
 * EnableDataKey返回参数结构体
 */
export interface EnableDataKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxKey返回参数结构体
 */
export interface DescribeWhiteBoxKeyResponse {
  /**
   * 白盒密钥信息
   */
  KeyInfo?: WhiteboxKeyInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateKeyDescription返回参数结构体
 */
export interface UpdateKeyDescriptionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxServiceStatus返回参数结构体
 */
export interface DescribeWhiteBoxServiceStatusResponse {
  /**
   * 用户的白盒密钥服务是否可用
   */
  ServiceEnabled?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AsymmetricRsaDecrypt返回参数结构体
 */
export interface AsymmetricRsaDecryptResponse {
  /**
   * <p>CMK的唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>解密后的明文，base64编码</p>
   */
  Plaintext?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScheduleDataKeyDeletion返回参数结构体
 */
export interface ScheduleDataKeyDeletionResponse {
  /**
   * 计划删除执行时间
   */
  DeletionDate?: number
  /**
   * 唯一标志被计划删除的数据密钥
   */
  DataKeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableKey请求参数结构体
 */
export interface EnableKeyRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * GetKeyRotationStatus请求参数结构体
 */
export interface GetKeyRotationStatusRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * ListAlgorithms请求参数结构体
 */
export type ListAlgorithmsRequest = null

/**
 * 共享成员账号信息
 */
export interface MemberAccount {
  /**
   * 成员账号appid

   */
  MemberAppId?: number
  /**
   * 成员账号uin
   */
  MemberUin?: number
}

/**
 * ListKeyDetail返回参数结构体
 */
export interface ListKeyDetailResponse {
  /**
   * <p>CMK的总数量</p>
   */
  TotalCount?: number
  /**
   * <p>返回的属性信息列表。</p>
   */
  KeyMetadatas?: Array<KeyMetadata>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GenerateDataKey请求参数结构体
 */
export interface GenerateDataKeyRequest {
  /**
   * <p>CMK全局唯一标识符</p>
   */
  KeyId: string
  /**
   * <p>指定生成Datakey的加密算法以及Datakey大小，AES_128或者AES_256。KeySpec 和 NumberOfBytes 必须指定一个</p>
   */
  KeySpec?: string
  /**
   * <p>生成的DataKey的长度，同时指定NumberOfBytes和KeySpec时，以NumberOfBytes为准。最小值为1， 最大值为1024。KeySpec 和 NumberOfBytes 必须指定一个</p>
   */
  NumberOfBytes?: number
  /**
   * <p>key/value对的json字符串，如果使用该字段，则返回的DataKey在解密时需要填入相同的字符串</p>
   */
  EncryptionContext?: string
  /**
   * <p>PEM 格式公钥字符串，ML-KEM 的公钥为 RFC 4648 标准 Base64格式，支持 RSA2048，RSA3072，RSA4096，ML_KEM_768，ML_KEM_1024 和 SM2 公钥，用于对返回数据中的 Plaintext 值进行加密。若为空，则不对 Plaintext 值加密。</p>
   */
  EncryptionPublicKey?: string
  /**
   * <p>非对称加密算法，配合 EncryptionPublicKey 对返回数据进行加密。目前支持：SM2（以 C1C3C2 格式返回密文），SM2_C1C3C2_ASN1 （以 C1C3C2 ASN1 格式返回密文），RSAES_OAEP_SHA_1，RSAES_OAEP_SHA_256，ML_KEM_768，ML_KEM_1024。若为空，则默认为 SM2。</p>
   */
  EncryptionAlgorithm?: string
  /**
   * <p>表示生成的数据密钥是否被KMS托管。1:表示被KMS托管保存,0:表示KMS不托管。</p>
   */
  IsHostedByKms?: number
  /**
   * <p>数据密钥的名称，当IsHostedByKms为1时,必须填写。当IsHostedByKms为0时,可以不填，KMS不托管。</p>
   */
  DataKeyName?: string
  /**
   * <p>数据密钥 的描述，最大100字节</p>
   */
  Description?: string
  /**
   * <p>KMS 独享版对应的 HSM 集群 ID。如果指定HsmClusterId，表明根密钥在此集群里，会校验KeyId是否和HsmClusterId对应。</p>
   */
  HsmClusterId?: string
  /**
   * <p>标签列表,当参数IsHostedByKms=1，数据密钥托管到kms时有效.</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 共享秘密的密钥派生算法，仅在 EncryptionAlgorithm 为 ML_KEM_768 或 ML_KEM_1024 时有效。当前仅支持 HKDF-SHA256，未指定时默认使用该算法。</p><p>客户端先使用与 KemAlgorithm 匹配的 ML-KEM 私钥解封装响应中的 KemCiphertext，得到 32 字节共享秘密：<br>shared_secret = ML-KEM-Decapsulate(<br>    private_key,<br>    Base64Decode(KemCiphertext)<br>)</p><p>再按以下固定参数派生 KEK：<br>KEK = HKDF-SHA256(<br>    IKM    = shared_secret,<br>    salt   = 未提供,<br>    info   = ASCII(&quot;tencent-kms-dek-delivery-ml-kem&quot;),<br>    length = 32 或 16<br>)</p><p>DekWrapAlgorithm=AES_256_GCM 时，KEK 长度为 32 字节。<br>DekWrapAlgorithm=SM4_GCM 时，KEK 长度为 16 字节。<br>salt目前不需要提供，Python 中 salt=None，Go 中传 nil。<br>info区分大小写，固定为&quot;tencent-kms-dek-delivery-ml-kem&quot;。<br>共享秘密和 KEK 不得持久化、传输或记录到日志中。</p>
   */
  KemKdf?: string
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 场景下保护返回数据密钥 DEK 的算法，可选 AES_256_GCM 或 SM4_GCM；未指定时默认使用 AES_256_GCM。</p><p>客户端执行 GCM 认证解密前，必须按以下字节协议计算 AAD。|| 表示字节拼接，u32be(n) 表示 4 字节无符号大端整数：</p><p>AAD = u32be(len(F1)) || F1<br>   || u32be(len(F2)) || F2<br>   || u32be(len(F3)) || F3<br>   || u32be(len(F4)) || F4</p><p>F1 = UTF8(请求中的 KeyId)<br>F2 = ASCII(响应中的 KemAlgorithm)<br>F3 = ASCII(响应中的 DekWrapAlgorithm)<br>F4 = UTF8(请求中 EncryptionContext 解码后的原始字符串值)<br>len(Fn) 是字段编码后的字节长度，不是字符数量。未传 EncryptionContext 时，F4 为零长度字节串，但仍须写入 u32be(0)。EncryptionContext 不得重新格式化或重新序列化，否则会导致 AAD 不一致和 GCM 认证失败。</p>
   */
  DekWrapAlgorithm?: string
}

/**
 * UpdateAlias返回参数结构体
 */
export interface UpdateAliasResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScheduleKeyDeletion返回参数结构体
 */
export interface ScheduleKeyDeletionResponse {
  /**
   * 计划删除执行时间
   */
  DeletionDate?: number
  /**
   * 唯一标志被计划删除的CMK
   */
  KeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostQuantumCryptoVerify请求参数结构体
 */
export interface PostQuantumCryptoVerifyRequest {
  /**
   * 密钥的唯一标识
   */
  KeyId: string
  /**
   * 签名值，通过调用KMS PostQuantumCryptoSign签名接口生成
   */
  SignatureValue: string
  /**
   * Base64 编码的消息原文，消息原文的长度（Base64编码前的长度）不超过4096字节。
   */
  Message: string
}

/**
 * GenerateRandom返回参数结构体
 */
export interface GenerateRandomResponse {
  /**
   * 生成的随机数的明文，该明文使用base64编码，用户需要使用base64解码得到明文。
   */
  Plaintext: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDataKeyName请求参数结构体
 */
export interface UpdateDataKeyNameRequest {
  /**
   * 数据密钥的唯一标志符
   */
  DataKeyId: string
  /**
   * 数据密钥的名称
   */
  DataKeyName: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * ScheduleDataKeyDeletion请求参数结构体
 */
export interface ScheduleDataKeyDeletionRequest {
  /**
   * 数据密钥的唯一标志符
   */
  DataKeyId: string
  /**
   * 计划删除时间区间[7,30]
   */
  PendingWindowInDays: number
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * DescribeKeys请求参数结构体
 */
export interface DescribeKeysRequest {
  /**
   * <p>查询CMK的ID列表，批量查询一次最多支持100个KeyId。可通过查询主密钥列表接口获取或在控制台 CMK 列表查看。</p>
   */
  KeyIds: Array<string>
  /**
   * <p>可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。</p>
   */
  MemberAccount?: MemberAccount
}

/**
 * GetPublicKey请求参数结构体
 */
export interface GetPublicKeyRequest {
  /**
   * <p>CMK的唯一标识。</p>
   */
  KeyId: string
}

/**
 * GetServiceStatus请求参数结构体
 */
export type GetServiceStatusRequest = null

/**
 * EnableWhiteBoxKeys返回参数结构体
 */
export interface EnableWhiteBoxKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ArchiveKey返回参数结构体
 */
export interface ArchiveKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * VerifyByAsymmetricKey返回参数结构体
 */
export interface VerifyByAsymmetricKeyResponse {
  /**
   * <p>签名是否有效。true：签名有效，false：签名无效。</p>
   */
  SignatureValid?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDataKeys返回参数结构体
 */
export interface DescribeDataKeysResponse {
  /**
   * <p>返回数据密钥属性信息列表</p>
   */
  DataKeyMetadatas?: Array<DataKeyMetadata>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxKey请求参数结构体
 */
export interface DescribeWhiteBoxKeyRequest {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId: string
}

/**
 * GetParametersForImport返回参数结构体
 */
export interface GetParametersForImportResponse {
  /**
   * <p>CMK的唯一标识，用于指定目标导入密钥材料的CMK。</p>
   */
  KeyId?: string
  /**
   * <p>导入密钥材料需要的token，用于作为 ImportKeyMaterial 的参数。</p>
   */
  ImportToken?: string
  /**
   * <p>用于加密密钥材料的RSA公钥，base64编码。使用PublicKey base64解码后的公钥将导入密钥进行加密后作为 ImportKeyMaterial 的参数。</p>
   */
  PublicKey?: string
  /**
   * <p>该导出token和公钥的有效期，超过该时间后无法导入，需要重新调用GetParametersForImport获取。</p>
   */
  ParametersValidTo?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Decrypt返回参数结构体
 */
export interface DecryptResponse {
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>若调用时未提供 EncryptionPublicKey，该字段值为生成的数据密钥 DataKey 的 Base64 编码的明文，需进行 Base64 解码以获取 DataKey 明文；若调用时提供了RSA或者SM2的 EncryptionPublicKey，则该字段值为使用 EncryptionPublicKey 公钥进行非对称加密后的 Base64 编码的密文。需在 Base64 解码后，使用用户上传的公钥对应的私钥进行进一步解密，以获取 DataKey 明文；如果EncryptionPublicKey 是 ML-KEM 算法公钥，客户端须先执行标准 Base64 解码，并按以下格式拆分：<br>wrapped   = Base64Decode(Plaintext)<br>wrapped   = nonce[12] || ciphertext || tag[16]<br>nonce       = wrapped[0:12]<br>ciphertext = wrapped[12:-16]<br>tag            = wrapped[-16:]</p><p>最后使用 KemKdf 派生的 KEK（派生方法详见KemKdf字段描述）和计算的 AAD （派生方法详见DekWrapAlgorithm字段描述中AAD计算方法）执行认证解密：<br>DEK = GCM-Decrypt(<br>    algorithm  = AES-256 或 SM4,<br>    key        = KEK,<br>    nonce      = nonce,<br>    ciphertext = ciphertext,<br>    tag        = tag,<br>    aad        = AAD<br>)<br>AES-GCM 和 SM4-GCM 均不使用填充。认证失败时必须终止处理，不得忽略 AAD 重试或使用未认证的输出。</p>
   */
  Plaintext?: string
  /**
   * <p>ML-KEM 封装密文的 Base64 编码，用于接收方解封装共享密钥。</p>
   */
  KemCiphertext?: string
  /**
   * <p>实际使用的 ML-KEM 算法（ML_KEM_768 或 ML_KEM_1024）。</p>
   */
  KemAlgorithm?: string
  /**
   * <p>ML-KEM 交付时实际用于加密返回数据的算法（AES_256_GCM 或 SM4_GCM）。</p>
   */
  DekWrapAlgorithm?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKmsInstance请求参数结构体
 */
export interface CreateKmsInstanceRequest {
  /**
   * <p>实例付费类型(PREPAID)</p>
   */
  InstanceChargeType: string
  /**
   * <p>版本类型</p><p>枚举值：</p><ul><li>professional： 专业版</li></ul>
   */
  ProductVersion?: string
  /**
   * <p>预付费实例信息</p>
   */
  InstanceChargePrepaid?: InstanceChargePrepaid
  /**
   * <p>可重入客户端ID</p>
   */
  ClientToken?: string
  /**
   * <p>实例标签</p>
   */
  Tags?: Array<Tag>
}

/**
 * ListDataKeyDetail返回参数结构体
 */
export interface ListDataKeyDetailResponse {
  /**
   * <p>返回的属性信息列表。</p>
   */
  DataKeyMetadatas?: Array<DataKeyMetadata>
  /**
   * <p>DataKey的总数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateWhiteBoxKey返回参数结构体
 */
export interface CreateWhiteBoxKeyResponse {
  /**
   * 用于加密的密钥，base64编码
   */
  EncryptKey?: string
  /**
   * 用于解密的密钥，base64编码
   */
  DecryptKey?: string
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId?: string
  /**
   * 标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误
   */
  TagCode?: number
  /**
   * 标签操作的返回信息
   */
  TagMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ImportKeyMaterial请求参数结构体
 */
export interface ImportKeyMaterialRequest {
  /**
   * <p>使用GetParametersForImport 返回的PublicKey加密后的密钥材料base64编码。对于国密版本region的KMS，导入的密钥材料长度要求为 128 bit，FIPS 140-2版本region的KMS， 导入的密钥材料长度要求为 256 bit。</p>
   */
  EncryptedKeyMaterial: string
  /**
   * <p>通过调用GetParametersForImport获得的导入令牌。</p>
   */
  ImportToken: string
  /**
   * <p>指定导入密钥材料的CMK，需要和GetParametersForImport 指定的CMK相同。</p>
   */
  KeyId: string
  /**
   * <p>密钥材料过期时间 unix 时间戳，不指定或者 0 表示密钥材料不会过期，若指定过期时间，需要大于当前时间点，最大支持 2147443200。</p>
   */
  ValidTo?: number
}

/**
 * DeleteImportedKeyMaterial返回参数结构体
 */
export interface DeleteImportedKeyMaterialResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableKeys请求参数结构体
 */
export interface EnableKeysRequest {
  /**
   * 需要批量启用的CMK Id 列表， CMK数量最大支持100
   */
  KeyIds: Array<string>
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * EnableWhiteBoxKeys请求参数结构体
 */
export interface EnableWhiteBoxKeysRequest {
  /**
   * <p>白盒密钥的全局唯一标识符列表。注意：要确保所有提供的KeyId是格式有效的，没有重复，个数不超过50个，并且都是有效存在的。</p>
   */
  KeyIds: Array<string>
}

/**
 * EncryptByWhiteBox返回参数结构体
 */
export interface EncryptByWhiteBoxResponse {
  /**
   * 初始化向量，加密算法会使用到, base64编码。如果由调用方在入参中传入，则原样返回。如果调用方没有传入，则后端服务随机生成，并返回
   */
  InitializationVector?: string
  /**
   * 加密后的密文，base64编码
   */
  CipherText?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDataKeyName返回参数结构体
 */
export interface UpdateDataKeyNameResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKeys返回参数结构体
 */
export interface DescribeKeysResponse {
  /**
   * <p>返回的属性信息列表</p>
   */
  KeyMetadatas?: Array<KeyMetadata>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableWhiteBoxKey返回参数结构体
 */
export interface EnableWhiteBoxKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListDataKeys返回参数结构体
 */
export interface ListDataKeysResponse {
  /**
   * <p>数据密钥Id列表数组</p>
   */
  DataKeys?: Array<DataKey>
  /**
   * <p>数据密钥的总数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReEncrypt请求参数结构体
 */
export interface ReEncryptRequest {
  /**
   * 需要重新加密的密文
   */
  CiphertextBlob: string
  /**
   * 重新加密使用的CMK，如果为空，则使用密文原有的CMK重新加密（若密钥没有轮换则密文不会刷新）
   */
  DestinationKeyId?: string
  /**
   * CiphertextBlob 密文加密时使用的key/value对的json字符串。如果加密时未使用，则为空
   */
  SourceEncryptionContext?: string
  /**
   * 重新加密使用的key/value对的json字符串，如果使用该字段，则返回的新密文在解密时需要填入相同的字符串
   */
  DestinationEncryptionContext?: string
}

/**
 * ListKeys返回参数结构体
 */
export interface ListKeysResponse {
  /**
   * <p>CMK列表数组</p>
   */
  Keys?: Array<Key>
  /**
   * <p>CMK的总数量</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签过滤器
 */
export interface TagFilter {
  /**
   * <p>标签键</p>
   */
  TagKey: string
  /**
   * <p>标签值</p>
   */
  TagValue?: Array<string>
}

/**
 * DescribeDataKey请求参数结构体
 */
export interface DescribeDataKeyRequest {
  /**
   * 数据密钥全局唯一标识符
   */
  DataKeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * AsymmetricSm2Decrypt返回参数结构体
 */
export interface AsymmetricSm2DecryptResponse {
  /**
   * CMK的唯一标识
   */
  KeyId?: string
  /**
   * 解密后的明文，base64编码
   */
  Plaintext?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableKeyRotation返回参数结构体
 */
export interface DisableKeyRotationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据密钥属性信息
 */
export interface DataKeyMetadata {
  /**
   * <p>DataKey的全局唯一标识</p>
   */
  DataKeyId?: string
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>CMK的名称</p>
   */
  KeyName?: string
  /**
   * <p>作为密钥更容易辨识，更容易被人看懂的数据密钥名称</p>
   */
  DataKeyName?: string
  /**
   * <p>数据密钥的长度,单位字节</p>
   */
  NumberOfBytes?: number
  /**
   * <p>密钥创建时间</p>
   */
  CreateTime?: number
  /**
   * <p>DataKey的描述</p>
   */
  Description?: string
  /**
   * <p>DataKey的状态， 取值为：Enabled | Disabled | PendingDelete</p>
   */
  KeyState?: string
  /**
   * <p>创建者</p>
   */
  CreatorUin?: number
  /**
   * <p>数据密钥的创建者，用户创建的为 user，授权各云产品自动创建的为对应的产品名</p>
   */
  Owner?: string
  /**
   * <p>计划删除的时间</p>
   */
  DeletionDate?: number
  /**
   * <p>DataKey 密钥材料类型，由KMS创建的为： TENCENT_KMS， 由用户导入的类型为：EXTERNAL</p>
   */
  Origin?: string
  /**
   * <p>HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）</p>
   */
  HsmClusterId?: string
  /**
   * <p>资源ID，格式：creatorUin/$creatorUin/$dataKeyId</p>
   */
  ResourceId?: string
  /**
   * <p>密钥是否是主副本。0:主本，1:同步副本。</p>
   */
  IsSyncReplica?: number
  /**
   * <p>同步的原始地域</p>
   */
  SourceRegion?: string
  /**
   * <p>密钥同步的状态，0:未同步，1:同步成功，2:同步失败，3:同步中。</p>
   */
  SyncStatus?: number
  /**
   * <p>同步的结果描述</p>
   */
  SyncMessages?: string
  /**
   * <p>同步的开始时间</p>
   */
  SyncStartTime?: number
  /**
   * <p>同步的结束时间</p>
   */
  SyncEndTime?: number
  /**
   * <p>同步的原始集群，如果为空，是公有云公共集群</p>
   */
  SourceHsmClusterId?: string
  /**
   * <p>成员账号appId</p>
   */
  AccountAppId?: number
  /**
   * <p>成员账号uin</p>
   */
  AccountUin?: number
  /**
   * <p>成员账号名称</p>
   */
  AccountName?: string
  /**
   * <p>创建者UIN</p>
   */
  CreatorUinString?: string
}

/**
 * VerifyByAsymmetricKey请求参数结构体
 */
export interface VerifyByAsymmetricKeyRequest {
  /**
   * <p>密钥的唯一标识</p>
   */
  KeyId: string
  /**
   * <p>签名值，通过调用KMS签名接口生成</p>
   */
  SignatureValue: string
  /**
   * <p>消息原文或消息摘要。如果提供的是消息原文，则消息原文的长度（Base64编码前的长度）不超过4096字节。如果提供的是消息摘要，消息摘要长度（Base64编码前的长度）必须等于32字节。如果消息类型是 EXTERNAL_MU 则为64字节（Base64编码前的长度）的外部μ 签名。</p>
   */
  Message: string
  /**
   * <p>签名算法，支持的算法：SM2DSA，ECC_P256_R1，ECDSA384_SHA384，RSA_PSS_SHA_256，RSA_PKCS1_SHA_256，RSA_PSS_SHA_384，RSA_PKCS1_SHA_384，RSA_PSS_SHA_512，RSA_PKCS1_SHA_512 ,ECC_SECG_P256K1，ECC_NIST_P521，ED25519，ML_DSA_SHAKE_256（ML-DSA 签名算法）等。更多支持的算法可通过 ListAlgorithms 接口进行查询</p>
   */
  Algorithm: string
  /**
   * <p>消息类型：RAW，DIGEST，EXTERNAL_MU；其中EXTERNAL_MU为64字节的外部μ 签名，仅对ML_DSA_SHAKE_256算法有效，ML_DSA_SHAKE_256算法支持的消息类型为RAW和EXTERNAL_MU；EXTERNAL_MU计算方式如下：<br>M′ = 0x00 || 0x00 || M<br>μ = SHAKE256(SHAKE256(pk_raw, 64) || 0x00 || 0x00 || M, 64)</p><p>两个零字节分别代表域分隔符和空 context 的长度；M 为消息字节；pk_raw：FIPS 204 的 pkEncode(ρ, t1) 输出，即完整的 32 字节 ρ 与全部 t1 多项式的规范打包编码拼接。它是从 SPKI 中提取的完整原始公钥字节 || 为字节拼接，SHAKE256(X, 64) 表示输出 64 字节。如果不传，默认为RAW，表示消息原文。</p>
   */
  MessageType?: string
}

/**
 * DisableWhiteBoxKeys请求参数结构体
 */
export interface DisableWhiteBoxKeysRequest {
  /**
   * 白盒密钥的全局唯一标识符列表。注意：要确保所有提供的KeyId是格式有效的，没有重复，个数不超过50个，并且都是有效存在的。
   */
  KeyIds: Array<string>
}

/**
 * ImportDataKey请求参数结构体
 */
export interface ImportDataKeyRequest {
  /**
   * <p>数据密钥的名称</p>
   */
  DataKeyName: string
  /**
   * <p>如果导入的是明文数据密钥，则是base64 转换后的明文数据密钥，  如果导入的是密文数据密钥，则是由KMS GenerateDataKey接口生成的密文数据密钥。</p>
   */
  ImportKeyMaterial: string
  /**
   * <p>1:密文导入(由KMS接口生成的密文数据密钥)，2:明文导入。</p>
   */
  ImportType: number
  /**
   * <p>数据密钥 的描述，最大100字节</p>
   */
  Description?: string
  /**
   * <p>当导入密文数据密钥时，无需传入根密钥,如果传入会校验此KeyId是否和密文中一致。<br>当导入明文数据密钥，KeyId 不能为空，会根据指定的根密钥加密数据密钥。</p>
   */
  KeyId?: string
  /**
   * <p>KMS 独享版对应的 HSM 集群 ID。如果指定HsmClusterId，表明根密钥在此集群里，会校验KeyId是否和HsmClusterId对应。HsmClusterId可通过查询 HSM 集群列表接口获取或在控制台查看</p>
   */
  HsmClusterId?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * ListKeyDetail请求参数结构体
 */
export interface ListKeyDetailRequest {
  /**
   * <p>含义跟 SQL 查询的 Offset 一致，表示本次获取从按一定顺序排列数组的第 Offset 个元素开始，缺省为0</p>
   */
  Offset?: number
  /**
   * <p>含义跟 SQL 查询的 Limit 一致，表示本次最多获取 Limit 个元素。缺省值为10，最大值为200</p>
   */
  Limit?: number
  /**
   * <p>根据创建者角色筛选，默认 0 表示用户自己创建的cmk， 1 表示授权其它云产品自动创建的cmk</p>
   */
  Role?: number
  /**
   * <p>根据CMK创建时间排序， 0 表示按照降序排序，1表示按照升序排序</p>
   */
  OrderType?: number
  /**
   * <p>根据CMK状态筛选， 0表示全部CMK， 1 表示仅查询Enabled CMK， 2 表示仅查询Disabled CMK，3 表示查询PendingDelete 状态的CMK(处于计划删除状态的Key)，4 表示查询 PendingImport 状态的CMK，5 表示查询 Archived 状态的 CMK</p>
   */
  KeyState?: number
  /**
   * <p>根据KeyId或者Alias进行模糊匹配查询</p>
   */
  SearchKeyAlias?: string
  /**
   * <p>根据CMK类型筛选， &quot;TENCENT_KMS&quot; 表示筛选密钥材料由KMS创建的CMK， &quot;EXTERNAL&quot; 表示筛选密钥材料需要用户导入的 EXTERNAL类型CMK，&quot;ALL&quot; 或者不设置表示两种类型都查询，大小写敏感。</p>
   */
  Origin?: string
  /**
   * <p>根据CMK的KeyUsage筛选，ALL表示筛选全部，可使用的参数为：ALL 或 ENCRYPT_DECRYPT 或 ASYMMETRIC_DECRYPT_RSA_2048 或 ASYMMETRIC_DECRYPT_SM2 或 ASYMMETRIC_SIGN_VERIFY_SM2 或 ASYMMETRIC_SIGN_VERIFY_RSA_2048 或 ASYMMETRIC_SIGN_VERIFY_ECC，为空则默认筛选ENCRYPT_DECRYPT类型</p>
   */
  KeyUsage?: string
  /**
   * <p>标签过滤条件</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>KMS 高级版对应的 HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）。当指定集群ID时查询集群的密钥列表；当指定default时,查询公有云共享版的密钥列表；当为空，默认查询所有的密钥列表包括集群和非集群。可通过查询 HSM 集群列表接口获取或在控制台集群页查看。</p>
   */
  HsmClusterId?: string
  /**
   * <p>可信服务成员账号信息数组</p>
   */
  MemberAccounts?: Array<MemberAccount>
}

/**
 * DeleteWhiteBoxKey请求参数结构体
 */
export interface DeleteWhiteBoxKeyRequest {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId: string
}

/**
 * PostQuantumCryptoSign返回参数结构体
 */
export interface PostQuantumCryptoSignResponse {
  /**
   * 签名值，Base64编码。可使用 PostQuantumCryptoVerify接口对签名值进行验证。
   */
  Signature?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 算法的名称 和 标识
 */
export interface AlgorithmInfo {
  /**
   * 算法的标识
   */
  KeyUsage?: string
  /**
   * 算法的名称
   */
  Algorithm?: string
}

/**
 * GetRegions返回参数结构体
 */
export interface GetRegionsResponse {
  /**
   * 可用region列表
   */
  Regions?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateDataKeyDescription返回参数结构体
 */
export interface UpdateDataKeyDescriptionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 独享版集群
 */
export interface ExclusiveHSM {
  /**
   * <p>独享集群Id</p>
   */
  HsmClusterId?: string
  /**
   * <p>独享集群名称</p>
   */
  HsmClusterName?: string
  /**
   * <p>根密钥的使用量</p><p>单位：个</p>
   */
  CmkUserCount?: number
  /**
   * <p>根密钥的额度</p><p>单位：个</p>
   */
  CmkLimit?: number
}

/**
 * GetDataKeyCiphertextBlob请求参数结构体
 */
export interface GetDataKeyCiphertextBlobRequest {
  /**
   * 数据密钥的唯一标志符
   */
  DataKeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * EnableDataKeys返回参数结构体
 */
export interface EnableDataKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GenerateDataKey返回参数结构体
 */
export interface GenerateDataKeyResponse {
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>若调用时未提供 EncryptionPublicKey，该字段值为生成的数据密钥 DataKey 的 Base64 编码的明文，需进行 Base64 解码以获取 DataKey 明文；若调用时提供了RSA或者SM2的 EncryptionPublicKey，则该字段值为使用 EncryptionPublicKey 公钥进行非对称加密后的 Base64 编码的密文。需在 Base64 解码后，使用用户上传的公钥对应的私钥进行进一步解密，以获取 DataKey 明文；如果EncryptionPublicKey 是 ML-KEM 算法公钥，客户端须先执行标准 Base64 解码，并按以下格式拆分：<br>wrapped   = Base64Decode(Plaintext)<br>wrapped   = nonce[12] || ciphertext || tag[16]<br>nonce       = wrapped[0:12]<br>ciphertext = wrapped[12:-16]<br>tag            = wrapped[-16:]</p><p>最后使用 KemKdf 派生的 KEK（派生方法详见KemKdf字段描述）和计算的 AAD （派生方法详见DekWrapAlgorithm字段描述中AAD计算方法）执行认证解密：<br>DEK = GCM-Decrypt(<br>    algorithm  = AES-256 或 SM4,<br>    key        = KEK,<br>    nonce      = nonce,<br>    ciphertext = ciphertext,<br>    tag        = tag,<br>    aad        = AAD<br>)<br>AES-GCM 和 SM4-GCM 均不使用填充。认证失败时必须终止处理，不得忽略 AAD 重试或使用未认证的输出。</p>
   */
  Plaintext?: string
  /**
   * <p>数据密钥DataKey加密后的密文，用户需要自行保存该密文，KMS不托管用户的数据密钥。可以通过Decrypt接口从CiphertextBlob中获取数据密钥DataKey明文</p>
   */
  CiphertextBlob?: string
  /**
   * <p>DataKey的全局唯一标识,当KMS托管数据密钥时返回。</p>
   */
  DataKeyId?: string
  /**
   * <p>标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误</p>
   */
  TagCode?: number
  /**
   * <p>标签操作的返回信息</p>
   */
  TagMsg?: string
  /**
   * <p>ML-KEM 封装密文的 Base64 编码，用于接收方解封装共享密钥。</p>
   */
  KemCiphertext?: string
  /**
   * <p>实际使用的 ML-KEM 算法（ML_KEM_768 或 ML_KEM_1024）。</p>
   */
  KemAlgorithm?: string
  /**
   * <p>实际用于加密数据密钥的算法（AES_256_GCM 或 SM4_GCM）。</p>
   */
  DekWrapAlgorithm?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableDataKeys请求参数结构体
 */
export interface EnableDataKeysRequest {
  /**
   * 需要批量启用的DataKey Id 列表， 数据密钥数量最大支持100
   */
  DataKeyIds: Array<string>
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * CreateWhiteBoxKey请求参数结构体
 */
export interface CreateWhiteBoxKeyRequest {
  /**
   * 作为密钥更容易辨识，更容易被人看懂的别名， 不可为空，1-60个字母数字 - _ 的组合，首字符必须为字母或者数字。Alias不可重复。
   */
  Alias: string
  /**
   * 创建密钥所有的算法类型，支持的取值：AES_256,SM4
   */
  Algorithm: string
  /**
   * 密钥的描述，最大1024字节
   */
  Description?: string
  /**
   * 标签列表
   */
  Tags?: Array<Tag>
}

/**
 * GetDataKeyPlaintext返回参数结构体
 */
export interface GetDataKeyPlaintextResponse {
  /**
   * <p>若调用时未提供 EncryptionPublicKey，该字段值为生成的数据密钥 DataKey 的 Base64 编码的明文，需进行 Base64 解码以获取 DataKey 明文；若调用时提供了RSA或者SM2的 EncryptionPublicKey，则该字段值为使用 EncryptionPublicKey 公钥进行非对称加密后的 Base64 编码的密文。需在 Base64 解码后，使用用户上传的公钥对应的私钥进行进一步解密，以获取 DataKey 明文；如果EncryptionPublicKey 是 ML-KEM 算法公钥，客户端须先执行标准 Base64 解码，并按以下格式拆分：<br>wrapped   = Base64Decode(Plaintext)<br>wrapped   = nonce[12] || ciphertext || tag[16]<br>nonce       = wrapped[0:12]<br>ciphertext = wrapped[12:-16]<br>tag            = wrapped[-16:]</p><p>最后使用 KemKdf 派生的 KEK（派生方法详见KemKdf字段描述）和计算的 AAD （派生方法详见DekWrapAlgorithm字段描述中AAD计算方法）执行认证解密：<br>DEK = GCM-Decrypt(<br>    algorithm  = AES-256 或 SM4,<br>    key        = KEK,<br>    nonce      = nonce,<br>    ciphertext = ciphertext,<br>    tag        = tag,<br>    aad        = AAD<br>)<br>AES-GCM 和 SM4-GCM 均不使用填充。认证失败时必须终止处理，不得忽略 AAD 重试或使用未认证的输出。</p>
   */
  Plaintext?: string
  /**
   * <p>ML-KEM 封装密文的 Base64 编码，用于接收方解封装共享密钥。</p>
   */
  KemCiphertext?: string
  /**
   * <p>实际使用的 ML-KEM 算法（ML_KEM_768 或 ML_KEM_1024）。</p>
   */
  KemAlgorithm?: string
  /**
   * <p>实际使用的 ML-KEM 算法（ML_KEM_768 或 ML_KEM_1024）。</p>
   */
  DekWrapAlgorithm?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableDataKey请求参数结构体
 */
export interface DisableDataKeyRequest {
  /**
   * 数据密钥唯一标识符
   */
  DataKeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * OverwriteWhiteBoxDeviceFingerprints返回参数结构体
 */
export interface OverwriteWhiteBoxDeviceFingerprintsResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableWhiteBoxKeys返回参数结构体
 */
export interface DisableWhiteBoxKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ArchiveKey请求参数结构体
 */
export interface ArchiveKeyRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * GetParametersForImport请求参数结构体
 */
export interface GetParametersForImportRequest {
  /**
   * <p>CMK的唯一标识，获取密钥参数的CMK必须是EXTERNAL类型，即在CreateKey时指定Type=2 类型的CMK。</p>
   */
  KeyId: string
  /**
   * <p>指定加密密钥材料的算法，目前支持RSAES_OAEP_SHA_1、RSAES_OAEP_SHA_256</p>
   */
  WrappingAlgorithm: string
  /**
   * <p>指定加密密钥材料的类型，目前只支持RSA_2048</p>
   */
  WrappingKeySpec: string
}

/**
 * CreateKey返回参数结构体
 */
export interface CreateKeyResponse {
  /**
   * <p>CMK的全局唯一标识符</p>
   */
  KeyId?: string
  /**
   * <p>作为密钥更容易辨识，更容易被人看懂的别名</p>
   */
  Alias?: string
  /**
   * <p>密钥创建时间，unix时间戳</p>
   */
  CreateTime?: number
  /**
   * <p>CMK的描述</p>
   */
  Description?: string
  /**
   * <p>CMK的状态</p>
   */
  KeyState?: string
  /**
   * <p>CMK的用途</p>
   */
  KeyUsage?: string
  /**
   * <p>标签操作的返回码. 0: 成功；1: 内部错误；2: 业务处理错误</p>
   */
  TagCode?: number
  /**
   * <p>标签操作的返回信息</p>
   */
  TagMsg?: string
  /**
   * <p>HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）</p>
   */
  HsmClusterId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ReEncrypt返回参数结构体
 */
export interface ReEncryptResponse {
  /**
   * 重新加密后的密文
   */
  CiphertextBlob?: string
  /**
   * 重新加密使用的CMK
   */
  KeyId?: string
  /**
   * 重新加密前密文使用的CMK
   */
  SourceKeyId?: string
  /**
   * true表示密文已经重新加密。同一个CMK进行重加密，在密钥没有发生轮换的情况下不会进行实际重新加密操作，返回原密文
   */
  ReEncrypted?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Encrypt返回参数结构体
 */
export interface EncryptResponse {
  /**
   * 加密后的密文，base64编码。注意：本字段中打包了密文和密钥的相关信息，不是对明文的直接加密结果，只有将该字段作为Decrypt接口的输入参数，才可以解密出原文。
   */
  CiphertextBlob?: string
  /**
   * 加密使用的CMK的全局唯一标识
   */
  KeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetDataKeyPlaintext请求参数结构体
 */
export interface GetDataKeyPlaintextRequest {
  /**
   * <p>数据密钥的唯一标志符</p>
   */
  DataKeyId: string
  /**
   * <p>PEM 格式公钥字符串，如果是ML-KEM算法的公钥则为原始 ML-KEM 公钥字节的 RFC 4648 标准 Base64，支持 RSA2048，RSA3072，RSA4096 ，ML_KEM_768，ML_KEM_1024 和 SM2 公钥，用于对返回数据中的 Plaintext 值进行加密。若为空，则不对 Plaintext 值加密。</p>
   */
  EncryptionPublicKey?: string
  /**
   * <p>非对称加密算法，配合 EncryptionPublicKey 对返回数据进行加密。目前支持：SM2（以 C1C3C2 格式返回密文），SM2_C1C3C2_ASN1 （以 C1C3C2 ASN1 格式返回密文），RSAES_OAEP_SHA_1，RSAES_OAEP_SHA_256，ML_KEM_768，ML_KEM_1024。若为空，则默认为 SM2。</p>
   */
  EncryptionAlgorithm?: string
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 共享秘密的密钥派生算法，仅在 EncryptionAlgorithm 为 ML_KEM_768 或 ML_KEM_1024 时有效。当前仅支持 HKDF-SHA256，未指定时默认使用该算法。</p><p>客户端先使用与 KemAlgorithm 匹配的 ML-KEM 私钥解封装响应中的 KemCiphertext，得到 32 字节共享秘密：<br>shared_secret = ML-KEM-Decapsulate(<br>    private_key,<br>    Base64Decode(KemCiphertext)<br>)</p><p>再按以下固定参数派生 KEK：<br>KEK = HKDF-SHA256(<br>    IKM    = shared_secret,<br>    salt   = 未提供,<br>    info   = ASCII(&quot;tencent-kms-dek-delivery-ml-kem&quot;),<br>    length = 32 或 16<br>)</p><p>DekWrapAlgorithm=AES_256_GCM 时，KEK 长度为 32 字节。<br>DekWrapAlgorithm=SM4_GCM 时，KEK 长度为 16 字节。<br>salt目前不需要提供，Python 中 salt=None，Go 中传 nil。<br>info区分大小写，固定为&quot;tencent-kms-dek-delivery-ml-kem&quot;。<br>共享秘密和 KEK 不得持久化、传输或记录到日志中。</p>
   */
  KemKdf?: string
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 场景下保护返回数据密钥 DEK 的算法，可选 AES_256_GCM 或 SM4_GCM；未指定时默认使用 AES_256_GCM。</p><p>客户端执行 GCM 认证解密前，必须按以下字节协议计算 AAD。|| 表示字节拼接，u32be(n) 表示 4 字节无符号大端整数：</p><p>AAD = u32be(len(F1)) || F1<br>   || u32be(len(F2)) || F2<br>   || u32be(len(F3)) || F3<br>   || u32be(len(F4)) || F4</p><p>F1 = UTF8(请求中的 KeyId)<br>F2 = ASCII(响应中的 KemAlgorithm)<br>F3 = ASCII(响应中的 DekWrapAlgorithm)<br>F4 = UTF8(请求中 EncryptionContext 解码后的原始字符串值)<br>len(Fn) 是字段编码后的字节长度，不是字符数量。未传 EncryptionContext 时，F4 为零长度字节串，但仍须写入 u32be(0)。EncryptionContext 不得重新格式化或重新序列化，否则会导致 AAD 不一致和 GCM 认证失败。</p>
   */
  DekWrapAlgorithm?: string
}

/**
 * CancelKeyDeletion请求参数结构体
 */
export interface CancelKeyDeletionRequest {
  /**
   * 需要被取消删除的CMK的唯一标志
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * DeleteImportedKeyMaterial请求参数结构体
 */
export interface DeleteImportedKeyMaterialRequest {
  /**
   * <p>指定需要删除密钥材料的EXTERNAL CMK。可通过查询主密钥列表接口获取或在控制台 CMK 列表查看。</p>
   */
  KeyId: string
}

/**
 * EnableKey返回参数结构体
 */
export interface EnableKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ImportDataKey返回参数结构体
 */
export interface ImportDataKeyResponse {
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>DataKey的全局唯一标识</p>
   */
  DataKeyId?: string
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
 * GetServiceStatus返回参数结构体
 */
export interface GetServiceStatusResponse {
  /**
   * <p>KMS服务是否开通， true 表示已开通</p>
   */
  ServiceEnabled?: boolean
  /**
   * <p>服务不可用类型： 0-未购买，1-正常， 2-欠费停服， 3-资源释放</p>
   */
  InvalidType?: number
  /**
   * <p>0-普通版，1-旗舰版</p>
   */
  UserLevel?: number
  /**
   * <p>旗舰版到期时间（Epoch Unix Timestamp）。</p>
   */
  ProExpireTime?: number
  /**
   * <p>旗舰版是否自动续费：0-不自动续费，1-自动续费</p>
   */
  ProRenewFlag?: number
  /**
   * <p>旗舰版购买记录的唯一性标识。如果未开通旗舰版，则返回值为空</p>
   */
  ProResourceId?: string
  /**
   * <p>是否开通 KMS 托管版</p>
   */
  ExclusiveVSMEnabled?: boolean
  /**
   * <p>是否开通 KMS 独享版</p>
   */
  ExclusiveHSMEnabled?: boolean
  /**
   * <p>KMS 订阅信息。</p>
   */
  SubscriptionInfo?: string
  /**
   * <p>返回KMS用户密钥使用数量</p>
   */
  CmkUserCount?: number
  /**
   * <p>返回KMS用户密钥规格数量</p>
   */
  CmkLimit?: number
  /**
   * <p>返回独享集群组</p>
   */
  ExclusiveHSMList?: Array<ExclusiveHSM>
  /**
   * <p>是否支持数据密钥托管。1:支持，0:不支持。</p>
   */
  IsAllowedDataKeyHosted?: boolean
  /**
   * <p>IsAllowedDataKeyHosted为1时有效，数据密钥的购买额度</p>
   */
  DataKeyLimit?: number
  /**
   * <p>IsAllowedDataKeyHosted为1时有效，数据密钥免费额度。</p>
   */
  FreeDataKeyLimit?: number
  /**
   * <p>IsAllowedDataKeyHosted为1时有效，已使用的数据密钥数量。</p>
   */
  DataKeyUsedCount?: number
  /**
   * <p>同步任务的目标地域信息</p>
   */
  SyncTaskList?: Array<DestinationSyncConfig>
  /**
   * <p>是否支持同步任务。true:支持，false:不支持。</p>
   */
  IsAllowedSync?: boolean
  /**
   * <p>地域下的QPS</p>
   */
  QpsLimit?: number
  /**
   * <p>总的QPS值</p>
   */
  QpsTotalLimit?: number
  /**
   * <p>地域下的QPS</p>
   */
  RegionsQps?: Array<RegionQps>
  /**
   * <p>资源的地域信息</p>
   */
  ResourceZone?: number
  /**
   * <p>资源的地域可用区信息</p>
   */
  ResourceRegion?: number
  /**
   * <p>多账号开通额度</p><p>单位：个数</p>
   */
  MultiAccountLimit?: number
  /**
   * <p>多账号启用个数</p><p>单位：个数</p>
   */
  MultiAccountUsedCount?: number
  /**
   * <p>根密钥的扩展包数量</p><p>单位：个</p>
   */
  CmkExtPackCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 设备指纹
 */
export interface DeviceFingerprint {
  /**
   * <p>指纹信息，由设备指纹采集工具采集获得，格式满足正则表达式：^[0-9a-f]{8}[-][0-9a-f]{14}[-][0-9a-f]{14}[-][0-9a-f]{14}[-][0-9a-f]{16}$</p>
   */
  Identity: string
  /**
   * <p>描述信息，如：IP，设备名称等，最大1024字节</p>
   */
  Description?: string
}

/**
 * GetKeyRotationStatus返回参数结构体
 */
export interface GetKeyRotationStatusResponse {
  /**
   * 密钥轮换是否开启
   */
  KeyRotationEnabled?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Encrypt请求参数结构体
 */
export interface EncryptRequest {
  /**
   * 调用CreateKey生成的CMK全局唯一标识符
   */
  KeyId: string
  /**
   * 被加密的明文数据，该字段必须使用base64编码，原文最大长度支持4K
   */
  Plaintext: string
  /**
   * key/value对的json字符串，如果指定了该参数，则在调用Decrypt API时需要提供同样的参数，最大支持1024个字符
   */
  EncryptionContext?: string
}

/**
 * AsymmetricSm2Decrypt请求参数结构体
 */
export interface AsymmetricSm2DecryptRequest {
  /**
   * CMK的唯一标识
   */
  KeyId: string
  /**
   * 使用PublicKey加密的密文，Base64编码，原始密文格式需要为C1C3C2_ASN1。原始密文长度不能超过256字节。
   */
  Ciphertext: string
}

/**
 * ListDataKeys请求参数结构体
 */
export interface ListDataKeysRequest {
  /**
   * <p>含义跟 SQL 查询的 Offset 一致，表示本次获取从按一定顺序排列数组的第 Offset 个元素开始，缺省为0</p>
   */
  Offset?: number
  /**
   * <p>含义跟 SQL 查询的 Limit 一致，表示本次最多获取 Limit 个元素。缺省值为10，最大值为200</p>
   */
  Limit?: number
  /**
   * <p>根据创建者角色筛选，默认 0 表示用户自己创建的数据密钥， 1 表示授权其它云产品自动创建的数据密钥</p>
   */
  Role?: number
  /**
   * <p>KMS 高级版对应的 HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）。可通过查询 HSM 集群列表接口获取或在控制台集群页查看。</p>
   */
  HsmClusterId?: string
}

/**
 * DeleteWhiteBoxKey返回参数结构体
 */
export interface DeleteWhiteBoxKeyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListDataKeyDetail请求参数结构体
 */
export interface ListDataKeyDetailRequest {
  /**
   * <p>含义跟 SQL 查询的 Offset 一致，表示本次获取从按一定顺序排列数组的第 Offset 个元素开始，缺省为0</p>
   */
  Offset?: number
  /**
   * <p>含义跟 SQL 查询的 Limit 一致，表示本次最多获取 Limit 个元素。缺省值为10，最大值为200</p>
   */
  Limit?: number
  /**
   * <p>根据创建者角色筛选，默认 0 表示用户自己创建的数据密钥， 1 表示授权其它云产品自动创建的数据密钥</p>
   */
  Role?: number
  /**
   * <p>根据DataKey创建时间排序， 0 表示按照降序排序，1表示按照升序排序</p>
   */
  OrderType?: number
  /**
   * <p>根据DataKey状态筛选， 0表示全部DataKey， 1 表示仅查询Enabled DataKey， 2 表示仅查询Disabled DataKey，3 表示查询PendingDelete 状态的DataKey(处于计划删除状态的Key)。</p>
   */
  KeyState?: number
  /**
   * <p>根据DataKeyId或者DataKeyName进行模糊匹配查询</p>
   */
  SearchKeyAlias?: string
  /**
   * <p>根据DateKey类型筛选， &quot;TENCENT_KMS&quot; 表示筛选密钥材料由KMS创建的数据密钥， &quot;EXTERNAL&quot; 表示筛选密钥材料需要用户导入的 EXTERNAL类型数据密钥，&quot;ALL&quot; 或者不设置表示两种类型都查询，大小写敏感。</p>
   */
  Origin?: string
  /**
   * <p>KMS 高级版对应的 HSM 集群 ID。当指定集群ID时查询集群的密钥列表；当指定default时,查询公有云共享版的密钥列表；当为空，默认查询所有的密钥列表包括集群和非集群。可通过查询 HSM 集群列表接口获取或在控制台集群页查看。</p>
   */
  HsmClusterId?: string
  /**
   * <p>根密钥全局唯一标识符</p>
   */
  KeyId?: string
  /**
   * <p>数据密钥的长度</p>
   */
  DataKeyLen?: number
  /**
   * <p>标签过滤条件</p>
   */
  TagFilters?: Array<TagFilter>
  /**
   * <p>成员账号信息数组</p>
   */
  MemberAccounts?: Array<MemberAccount>
}

/**
 * CancelDataKeyDeletion返回参数结构体
 */
export interface CancelDataKeyDeletionResponse {
  /**
   * 唯一标志被计划删除的数据密钥
   */
  DataKeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RotateKey返回参数结构体
 */
export interface RotateKeyResponse {
  /**
   * <p>轮转任务ID，用于标识本次轮转任务。可以通过调用DescribeKey，返回上次轮转时间和下次轮转时间，判断是否轮转成功。</p>
   */
  TaskId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ListKeys请求参数结构体
 */
export interface ListKeysRequest {
  /**
   * <p>含义跟 SQL 查询的 Offset 一致，表示本次获取从按一定顺序排列数组的第 Offset 个元素开始，缺省为0</p>
   */
  Offset?: number
  /**
   * <p>含义跟 SQL 查询的 Limit 一致，表示本次最多获取 Limit 个元素。缺省值为10，最大值为200</p>
   */
  Limit?: number
  /**
   * <p>根据创建者角色筛选，默认 0 表示用户自己创建的cmk， 1 表示授权其它云产品自动创建的cmk</p>
   */
  Role?: number
  /**
   * <p>KMS 高级版对应的 HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）。可通过查询 HSM 集群列表接口获取或在控制台集群页查看。</p>
   */
  HsmClusterId?: string
}

/**
 * DescribeWhiteBoxDecryptKey请求参数结构体
 */
export interface DescribeWhiteBoxDecryptKeyRequest {
  /**
   * <p>白盒密钥的全局唯一标识符</p>
   */
  KeyId: string
}

/**
 * 数据密钥属性
 */
export interface DataKey {
  /**
   * DataKey的全局唯一标识。
   */
  DataKeyId?: string
}

/**
 * CMK属性信息
 */
export interface KeyMetadata {
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>作为密钥更容易辨识，更容易被人看懂的别名</p>
   */
  Alias?: string
  /**
   * <p>密钥创建时间</p>
   */
  CreateTime?: number
  /**
   * <p>CMK的描述</p>
   */
  Description?: string
  /**
   * <p>CMK的状态， 取值为：Enabled | Disabled | PendingDelete | PendingImport | Archived</p>
   */
  KeyState?: string
  /**
   * <p>CMK用途，取值为: ENCRYPT_DECRYPT | ASYMMETRIC_DECRYPT_RSA_2048 | ASYMMETRIC_DECRYPT_SM2 | ASYMMETRIC_SIGN_VERIFY_SM2 | ASYMMETRIC_SIGN_VERIFY_RSA_2048 | ASYMMETRIC_SIGN_VERIFY_ECC</p>
   */
  KeyUsage?: string
  /**
   * <p>CMK类型，2 表示符合FIPS 140-2标准，4表示符合国密标准</p><p>枚举值：</p><ul><li>2： 表示符合FIPS 140-2标准</li><li>4： 表示符合国密标准</li></ul>
   */
  Type?: number
  /**
   * <p>创建者</p>
   */
  CreatorUin?: number
  /**
   * <p>是否开启了密钥轮换功能</p>
   */
  KeyRotationEnabled?: boolean
  /**
   * <p>CMK的创建者，用户创建的为 user，授权各云产品自动创建的为对应的产品名</p>
   */
  Owner?: string
  /**
   * <p>在密钥轮换开启状态下，下次轮换的时间</p>
   */
  NextRotateTime?: number
  /**
   * <p>计划删除的时间</p>
   */
  DeletionDate?: number
  /**
   * <p>CMK 密钥材料类型，由KMS创建的为： TENCENT_KMS， 由用户导入的类型为：EXTERNAL</p>
   */
  Origin?: string
  /**
   * <p>在Origin为  EXTERNAL 时有效，表示密钥材料的有效日期， 0 表示不过期</p>
   */
  ValidTo?: number
  /**
   * <p>资源ID，格式：creatorUin/$creatorUin/$keyId</p>
   */
  ResourceId?: string
  /**
   * <p>HSM 集群 ID（仅对 KMS 独占版/托管版服务实例有效）</p>
   */
  HsmClusterId?: string
  /**
   * <p>密钥轮转周期（天）</p>
   */
  RotateDays?: number
  /**
   * <p>上次轮转时间（Unix timestamp）</p>
   */
  LastRotateTime?: number
  /**
   * <p>密钥是否是主副本。0:主本，1:同步副本。</p>
   */
  IsSyncReplica?: number
  /**
   * <p>同步的原始地域</p>
   */
  SourceRegion?: string
  /**
   * <p>密钥同步的状态，0:未同步,1:同步成功,2:同步失败,3:同步中。</p>
   */
  SyncStatus?: number
  /**
   * <p>同步的结果描述</p>
   */
  SyncMessages?: string
  /**
   * <p>同步的开始时间</p>
   */
  SyncStartTime?: number
  /**
   * <p>同步的结束时间</p>
   */
  SyncEndTime?: number
  /**
   * <p>同步的原始集群，如果为空，是公有云公共集群</p>
   */
  SourceHsmClusterId?: string
  /**
   * <p>成员账号appId</p>
   */
  AccountAppId?: number
  /**
   * <p>成员账号uin</p>
   */
  AccountUin?: number
  /**
   * <p>成员账号名称</p>
   */
  AccountName?: string
  /**
   * <p>创建者UIN</p>
   */
  CreatorUinString?: string
}

/**
 * CancelKeyArchive返回参数结构体
 */
export interface CancelKeyArchiveResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKmsInstance返回参数结构体
 */
export interface CreateKmsInstanceResponse {
  /**
   * <p>实例ID</p>
   */
  InstanceId?: string
  /**
   * <p>计费订单号</p>
   */
  DealName?: string
  /**
   * <p>计费冻结流水号</p>
   */
  BillId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Decrypt请求参数结构体
 */
export interface DecryptRequest {
  /**
   * <p>待解密的密文数据</p>
   */
  CiphertextBlob: string
  /**
   * <p>key/value对的json字符串，如果Encrypt指定了该参数，则在调用Decrypt API时需要提供同样的参数，最大支持1024字符</p>
   */
  EncryptionContext?: string
  /**
   * <p>PEM 格式公钥字符串，如果是ML-KEM算法的公钥则为原始 ML-KEM 公钥字节的 RFC 4648 标准 Base64，支持 RSA2048，RSA3072，RSA4096 ，ML_KEM_768，ML_KEM_1024 和 SM2 公钥，用于对返回数据中的 Plaintext 值进行加密。若为空，则不对 Plaintext 值加密。</p>
   */
  EncryptionPublicKey?: string
  /**
   * <p>非对称加密算法，配合 EncryptionPublicKey 对返回数据进行加密。目前支持：SM2（以 C1C3C2 格式返回密文），SM2_C1C3C2_ASN1 （以 C1C3C2 ASN1 格式返回密文），RSAES_OAEP_SHA_1，RSAES_OAEP_SHA_256，ML_KEM_768，ML_KEM_1024。若为空，则默认为 SM2。</p>
   */
  EncryptionAlgorithm?: string
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 共享秘密的密钥派生算法，只对 ML-KEM 算法场景有效，仅在 EncryptionAlgorithm 为 ML_KEM_768 或 ML_KEM_1024 时有效。当前仅支持 HKDF-SHA256，未指定时默认使用该算法。</p><p>客户端先使用与 KemAlgorithm 匹配的 ML-KEM 私钥解封装响应中的 KemCiphertext，得到 32 字节共享秘密：<br>shared_secret = ML-KEM-Decapsulate(<br>    private_key,<br>    Base64Decode(KemCiphertext)<br>)</p><p>再按以下固定参数派生 KEK：<br>KEK = HKDF-SHA256(<br>    IKM    = shared_secret,<br>    salt   = 未提供,<br>    info   = ASCII(&quot;tencent-kms-dek-delivery-ml-kem&quot;),<br>    length = 32 或 16<br>)</p><p>DekWrapAlgorithm=AES_256_GCM 时，KEK 长度为 32 字节。<br>DekWrapAlgorithm=SM4_GCM 时，KEK 长度为 16 字节。<br>salt目前不需要提供，Python 中 salt=None，Go 中传 nil。<br>info区分大小写，固定为&quot;tencent-kms-dek-delivery-ml-kem&quot;。<br>共享秘密和 KEK 不得持久化、传输或记录到日志中。</p>
   */
  KemKdf?: string
  /**
   * <p>该字段只对ML-KEM算法场景有效，ML-KEM 场景下保护返回数据密钥 DEK 的算法，可选 AES_256_GCM 或 SM4_GCM；未指定时默认使用 AES_256_GCM。</p><p>客户端执行 GCM 认证解密前，必须按以下字节协议计算 AAD。|| 表示字节拼接，u32be(n) 表示 4 字节无符号大端整数：</p><p>AAD = u32be(len(F1)) || F1<br>   || u32be(len(F2)) || F2<br>   || u32be(len(F3)) || F3<br>   || u32be(len(F4)) || F4</p><p>F1 = UTF8(请求中的 KeyId)<br>F2 = ASCII(响应中的 KemAlgorithm)<br>F3 = ASCII(响应中的 DekWrapAlgorithm)<br>F4 = UTF8(请求中 EncryptionContext 解码后的原始字符串值)<br>len(Fn) 是字段编码后的字节长度，不是字符数量。未传 EncryptionContext 时，F4 为零长度字节串，但仍须写入 u32be(0)。EncryptionContext 不得重新格式化或重新序列化，否则会导致 AAD 不一致和 GCM 认证失败。</p>
   */
  DekWrapAlgorithm?: string
}

/**
 * DescribeWhiteBoxKeyDetails请求参数结构体
 */
export interface DescribeWhiteBoxKeyDetailsRequest {
  /**
   * 过滤条件：密钥的状态，0：disabled，1：enabled
   */
  KeyStatus?: number
  /**
   * 含义跟 SQL 查询的 Offset 一致，表示本次获取从按一定顺序排列数组的第 Offset 个元素开始，缺省为0
   */
  Offset?: number
  /**
   * 含义跟 SQL 查询的 Limit 一致，表示本次最多获取 Limit 个元素。缺省值为0, 表示不分页
   */
  Limit?: number
  /**
   * 标签过滤条件
   */
  TagFilters?: Array<TagFilter>
}

/**
 * PostQuantumCryptoSign请求参数结构体
 */
export interface PostQuantumCryptoSignRequest {
  /**
   * Base64 编码的消息原文。消息原文的长度（Base64编码前的长度）不超过4096字节。
   */
  Message: string
  /**
   * 密钥的唯一标识
   */
  KeyId: string
}

/**
 * PostQuantumCryptoDecrypt请求参数结构体
 */
export interface PostQuantumCryptoDecryptRequest {
  /**
   * <p>待解密的密文数据</p>
   */
  CiphertextBlob: string
  /**
   * <p>PEM 格式公钥字符串，支持 RSA2048 和 SM2 公钥，用于对返回数据中的 Plaintext 值进行加密。若为空，则不对 Plaintext 值加密。</p>
   */
  EncryptionPublicKey?: string
  /**
   * <p>非对称加密算法，配合 EncryptionPublicKey 对返回数据进行加密。目前支持：SM2（以 C1C3C2 格式返回密文），SM2_C1C3C2_ASN1 （以 C1C3C2 ASN1 格式返回密文），RSAES_OAEP_SHA_1，RSAES_OAEP_SHA_256。若为空，则默认为 SM2。</p>
   */
  EncryptionAlgorithm?: string
}

/**
 * 同步任务的目标地域列表，包括地域和集群信息。如果集群为空，表示公有云共享集群，如果集群不为空，表示独享集群。
 */
export interface DestinationSyncConfig {
  /**
   * 同步任务的目标地域
   */
  DestinationRegion?: string
  /**
   * HsmClusterId为空表示公有云共享版，如果不为空表示地域下独享版集群。
   */
  HsmClusterId?: string
}

/**
 * CancelKeyDeletion返回参数结构体
 */
export interface CancelKeyDeletionResponse {
  /**
   * 唯一标志被取消删除的CMK。
   */
  KeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DisableKeys请求参数结构体
 */
export interface DisableKeysRequest {
  /**
   * 需要批量禁用的CMK Id 列表，CMK数量最大支持100
   */
  KeyIds: Array<string>
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * DisableWhiteBoxKey请求参数结构体
 */
export interface DisableWhiteBoxKeyRequest {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId: string
}

/**
 * UnbindCloudResource请求参数结构体
 */
export interface UnbindCloudResourceRequest {
  /**
   * cmk的ID
   */
  KeyId: string
  /**
   * 云产品的唯一性标识符
   */
  ProductId: string
  /**
   * 资源/实例ID，由调用方根据自己的云产品特征来定义，以字符串形式做存储。
   */
  ResourceId: string
}

/**
 * OverwriteWhiteBoxDeviceFingerprints请求参数结构体
 */
export interface OverwriteWhiteBoxDeviceFingerprintsRequest {
  /**
   * 白盒密钥ID
   */
  KeyId: string
  /**
   * 设备指纹列表，如果列表为空，则表示删除该密钥对应的所有指纹信息。列表最大长度不超过200。
   */
  DeviceFingerprints?: Array<DeviceFingerprint>
}

/**
 * EnableKeyRotation返回参数结构体
 */
export interface EnableKeyRotationResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BindCloudResource返回参数结构体
 */
export interface BindCloudResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableKeys返回参数结构体
 */
export interface EnableKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SignByAsymmetricKey请求参数结构体
 */
export interface SignByAsymmetricKeyRequest {
  /**
   * <p>签名算法，支持的算法：SM2DSA，ECC_P256_R1，ECDSA384_SHA384，RSA_PSS_SHA_256，RSA_PKCS1_SHA_256，RSA_PSS_SHA_384，RSA_PKCS1_SHA_384，RSA_PSS_SHA_512，RSA_PKCS1_SHA_512 ，ECC_SECG_P256K1，ECC_NIST_P521，ED25519，ML_DSA_SHAKE_256（用于ML-DSA的签名验签算法）等。更多支持的算法可通过 ListAlgorithms 接口进行查询。</p>
   */
  Algorithm: string
  /**
   * <p>消息原文或消息摘要。如果提供的是消息原文，则消息原文的长度（Base64编码前的长度）不超过4096字节。如果提供的是消息摘要，消息摘要长度（Base64编码前的长度）必须等于32字节。如果消息类型是 EXTERNAL_MU 则为64字节（Base64编码前的长度）的外部μ 签名。</p>
   */
  Message: string
  /**
   * <p>密钥的唯一标识</p>
   */
  KeyId: string
  /**
   * <p>消息类型：RAW，DIGEST，EXTERNAL_MU；其中EXTERNAL_MU为64字节的外部μ 签名，仅对ML_DSA_SHAKE_256算法有效，ML_DSA_SHAKE_256算法支持的消息类型为RAW和EXTERNAL_MU；EXTERNAL_MU计算方式如下：<br>M′ = 0x00 || 0x00 || M<br>μ = SHAKE256(SHAKE256(pk_raw, 64) || 0x00 || 0x00 || M, 64)</p><p>两个零字节分别代表域分隔符和空 context 的长度；M 为消息字节；pk_raw：FIPS 204 的 pkEncode(ρ, t1) 输出，即完整的 32 字节 ρ 与全部 t1 多项式的规范打包编码拼接。它是从 SPKI 中提取的完整原始公钥字节 || 为字节拼接，SHAKE256(X, 64) 表示输出 64 字节。如果不传，默认为RAW，表示消息原文。</p>
   */
  MessageType?: string
}

/**
 * DescribeWhiteBoxDeviceFingerprints请求参数结构体
 */
export interface DescribeWhiteBoxDeviceFingerprintsRequest {
  /**
   * 白盒密钥ID
   */
  KeyId: string
}

/**
 * GetRegions请求参数结构体
 */
export type GetRegionsRequest = null

/**
 * PostQuantumCryptoEncrypt返回参数结构体
 */
export interface PostQuantumCryptoEncryptResponse {
  /**
   * 加密后的密文，base64编码。注意：本字段中打包了密文和密钥的相关信息，不是对明文的直接加密结果，只有将该字段作为PostQuantumCryptoDecrypt接口的输入参数，才可以解密出原文。
   */
  CiphertextBlob?: string
  /**
   * 加密使用的CMK的全局唯一标识
   */
  KeyId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EncryptByWhiteBox请求参数结构体
 */
export interface EncryptByWhiteBoxRequest {
  /**
   * 白盒密钥的全局唯一标识符
   */
  KeyId: string
  /**
   * 待加密的文本， base64编码，文本的原始长度最大不超过4KB
   */
  PlainText: string
  /**
   * 初始化向量，大小为 16 Bytes，加密算法会使用到, base64编码；如果不传，则由后端服务随机生成。用户需要自行保存该值，作为解密的参数。
   */
  InitializationVector?: string
}

/**
 * GenerateRandom请求参数结构体
 */
export interface GenerateRandomRequest {
  /**
   * 生成的随机数的长度。最小值为1， 最大值为1024。
   */
  NumberOfBytes: number
}

/**
 * 返回CMK列表信息
 */
export interface Key {
  /**
   * CMK的全局唯一标识。
   */
  KeyId?: string
}

/**
 * DisableDataKeys返回参数结构体
 */
export interface DisableDataKeysResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ScheduleKeyDeletion请求参数结构体
 */
export interface ScheduleKeyDeletionRequest {
  /**
   * CMK的唯一标志
   */
  KeyId: string
  /**
   * 计划删除时间区间[7,30]
   */
  PendingWindowInDays: number
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * CancelDataKeyDeletion请求参数结构体
 */
export interface CancelDataKeyDeletionRequest {
  /**
   * 数据密钥的唯一标志符
   */
  DataKeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * PostQuantumCryptoEncrypt请求参数结构体
 */
export interface PostQuantumCryptoEncryptRequest {
  /**
   * 调用CreateKey生成的CMK全局唯一标识符
   */
  KeyId: string
  /**
   * 被加密的明文数据，该字段必须使用base64编码，原文最大长度支持4K
   */
  PlainText: string
}

/**
 * DisableKey请求参数结构体
 */
export interface DisableKeyRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * ImportKeyMaterial返回参数结构体
 */
export interface ImportKeyMaterialResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EnableDataKey请求参数结构体
 */
export interface EnableDataKeyRequest {
  /**
   * 数据密钥唯一标识符
   */
  DataKeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * BindCloudResource请求参数结构体
 */
export interface BindCloudResourceRequest {
  /**
   * cmk的ID
   */
  KeyId: string
  /**
   * 云产品的唯一性标识符
   */
  ProductId: string
  /**
   * 资源/实例ID，由调用方根据自己的云产品特征来定义，以字符串形式做存储。
   */
  ResourceId: string
}

/**
 * GetDataKeyCiphertextBlob返回参数结构体
 */
export interface GetDataKeyCiphertextBlobResponse {
  /**
   * 数据密钥的密文
   */
  CiphertextBlob?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * GetPublicKey返回参数结构体
 */
export interface GetPublicKeyResponse {
  /**
   * <p>CMK的唯一标识。</p>
   */
  KeyId: string
  /**
   * <p>经过base64编码的公钥内容。</p>
   */
  PublicKey: string
  /**
   * <p>PEM格式的公钥内容。</p>
   */
  PublicKeyPem: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SignByAsymmetricKey返回参数结构体
 */
export interface SignByAsymmetricKeyResponse {
  /**
   * <p>签名，Base64编码</p>
   */
  Signature?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostQuantumCryptoVerify返回参数结构体
 */
export interface PostQuantumCryptoVerifyResponse {
  /**
   * 签名是否有效。true：签名有效，false：签名无效。
   */
  SignatureValid?: boolean
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxDecryptKey返回参数结构体
 */
export interface DescribeWhiteBoxDecryptKeyResponse {
  /**
   * <p>白盒解密密钥，base64编码</p>
   */
  DecryptKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeWhiteBoxDeviceFingerprints返回参数结构体
 */
export interface DescribeWhiteBoxDeviceFingerprintsResponse {
  /**
   * 设备指纹列表
   */
  DeviceFingerprints?: Array<DeviceFingerprint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostQuantumCryptoDecrypt返回参数结构体
 */
export interface PostQuantumCryptoDecryptResponse {
  /**
   * <p>CMK的全局唯一标识</p>
   */
  KeyId?: string
  /**
   * <p>若调用时未提供 EncryptionPublicKey，该字段值为 Base64 编码的明文，需进行 Base64 解码以获取明文。<br>若调用时提供了 EncryptionPublicKey，则该字段值为使用 EncryptionPublicKey 公钥进行非对称加密后的 Base64 编码的密文。需在 Base64 解码后，使用用户上传的公钥对应的私钥进行进一步解密，以获取明文。</p>
   */
  PlainText?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RotateKey请求参数结构体
 */
export interface RotateKeyRequest {
  /**
   * <p>CMK的全局唯一标识符</p>
   */
  KeyId: string
  /**
   * <p>成员账号信息，用于多账号场景</p>
   */
  MemberAccount?: MemberAccount
}

/**
 * DisableDataKeys请求参数结构体
 */
export interface DisableDataKeysRequest {
  /**
   * 需要批量禁用的DataKey Id 列表，数据密钥数量最大支持100
   */
  DataKeyIds: Array<string>
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * UpdateKeyDescription请求参数结构体
 */
export interface UpdateKeyDescriptionRequest {
  /**
   * 新的描述信息，最大支持1024字节
   */
  Description: string
  /**
   * 需要修改描述信息的CMK ID
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}

/**
 * UnbindCloudResource返回参数结构体
 */
export interface UnbindCloudResourceResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeKey返回参数结构体
 */
export interface DescribeKeyResponse {
  /**
   * 密钥属性信息。
   */
  KeyMetadata?: KeyMetadata
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预付费计费信息
 */
export interface InstanceChargePrepaid {
  /**
   * <p>按月购买时长（1～100）月</p>
   */
  Period: number
  /**
   * <p>续费标记（0:用户未设置，1:自动续费 2:不自动续费）</p>
   */
  RenewFlag: number
}

/**
 * CancelKeyArchive请求参数结构体
 */
export interface CancelKeyArchiveRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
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
 * DisableKeyRotation请求参数结构体
 */
export interface DisableKeyRotationRequest {
  /**
   * CMK唯一标识符
   */
  KeyId: string
  /**
   * 可信服务成员账号信息,当前账号时管理员或者委派管理员时有效。
   */
  MemberAccount?: MemberAccount
}
