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
  UpdateAliasRequest,
  EnableWhiteBoxKeyRequest,
  AsymmetricRsaDecryptRequest,
  EnableKeyRotationRequest,
  DescribeWhiteBoxKeyDetailsResponse,
  CreateKeyRequest,
  DisableWhiteBoxKeyResponse,
  DisableKeyResponse,
  DescribeWhiteBoxServiceStatusRequest,
  UpdateDataKeyDescriptionRequest,
  DescribeDataKeyResponse,
  DisableDataKeyResponse,
  DescribeKeyRequest,
  WhiteboxKeyInfo,
  DescribeDataKeysRequest,
  ListAlgorithmsResponse,
  DisableKeysResponse,
  RegionQps,
  EnableDataKeyResponse,
  DescribeWhiteBoxKeyResponse,
  UpdateKeyDescriptionResponse,
  DescribeWhiteBoxServiceStatusResponse,
  AsymmetricRsaDecryptResponse,
  ScheduleDataKeyDeletionResponse,
  EnableKeyRequest,
  GetKeyRotationStatusRequest,
  ListAlgorithmsRequest,
  MemberAccount,
  ListKeyDetailResponse,
  GenerateDataKeyRequest,
  UpdateAliasResponse,
  ScheduleKeyDeletionResponse,
  PostQuantumCryptoVerifyRequest,
  GenerateRandomResponse,
  UpdateDataKeyNameRequest,
  ScheduleDataKeyDeletionRequest,
  DescribeKeysRequest,
  GetPublicKeyRequest,
  GetServiceStatusRequest,
  EnableWhiteBoxKeysResponse,
  ArchiveKeyResponse,
  VerifyByAsymmetricKeyResponse,
  DescribeDataKeysResponse,
  DescribeWhiteBoxKeyRequest,
  GetParametersForImportResponse,
  DecryptResponse,
  CreateKmsInstanceRequest,
  ListDataKeyDetailResponse,
  CreateWhiteBoxKeyResponse,
  ImportKeyMaterialRequest,
  DeleteImportedKeyMaterialResponse,
  EnableKeysRequest,
  EnableWhiteBoxKeysRequest,
  EncryptByWhiteBoxResponse,
  UpdateDataKeyNameResponse,
  DescribeKeysResponse,
  EnableWhiteBoxKeyResponse,
  ListDataKeysResponse,
  ReEncryptRequest,
  ListKeysResponse,
  TagFilter,
  DescribeDataKeyRequest,
  AsymmetricSm2DecryptResponse,
  DisableKeyRotationResponse,
  DataKeyMetadata,
  VerifyByAsymmetricKeyRequest,
  DisableWhiteBoxKeysRequest,
  ImportDataKeyRequest,
  ListKeyDetailRequest,
  DeleteWhiteBoxKeyRequest,
  PostQuantumCryptoSignResponse,
  AlgorithmInfo,
  GetRegionsResponse,
  UpdateDataKeyDescriptionResponse,
  ExclusiveHSM,
  GetDataKeyCiphertextBlobRequest,
  EnableDataKeysResponse,
  GenerateDataKeyResponse,
  EnableDataKeysRequest,
  CreateWhiteBoxKeyRequest,
  GetDataKeyPlaintextResponse,
  DisableDataKeyRequest,
  OverwriteWhiteBoxDeviceFingerprintsResponse,
  DisableWhiteBoxKeysResponse,
  ArchiveKeyRequest,
  GetParametersForImportRequest,
  CreateKeyResponse,
  ReEncryptResponse,
  EncryptResponse,
  GetDataKeyPlaintextRequest,
  CancelKeyDeletionRequest,
  DeleteImportedKeyMaterialRequest,
  EnableKeyResponse,
  ImportDataKeyResponse,
  GetServiceStatusResponse,
  DeviceFingerprint,
  GetKeyRotationStatusResponse,
  EncryptRequest,
  AsymmetricSm2DecryptRequest,
  ListDataKeysRequest,
  DeleteWhiteBoxKeyResponse,
  ListDataKeyDetailRequest,
  CancelDataKeyDeletionResponse,
  RotateKeyResponse,
  ListKeysRequest,
  DescribeWhiteBoxDecryptKeyRequest,
  DataKey,
  KeyMetadata,
  CancelKeyArchiveResponse,
  CreateKmsInstanceResponse,
  DecryptRequest,
  DescribeWhiteBoxKeyDetailsRequest,
  PostQuantumCryptoSignRequest,
  PostQuantumCryptoDecryptRequest,
  DestinationSyncConfig,
  CancelKeyDeletionResponse,
  DisableKeysRequest,
  DisableWhiteBoxKeyRequest,
  UnbindCloudResourceRequest,
  OverwriteWhiteBoxDeviceFingerprintsRequest,
  EnableKeyRotationResponse,
  BindCloudResourceResponse,
  EnableKeysResponse,
  SignByAsymmetricKeyRequest,
  DescribeWhiteBoxDeviceFingerprintsRequest,
  GetRegionsRequest,
  PostQuantumCryptoEncryptResponse,
  EncryptByWhiteBoxRequest,
  GenerateRandomRequest,
  Key,
  DisableDataKeysResponse,
  ScheduleKeyDeletionRequest,
  CancelDataKeyDeletionRequest,
  PostQuantumCryptoEncryptRequest,
  DisableKeyRequest,
  ImportKeyMaterialResponse,
  EnableDataKeyRequest,
  BindCloudResourceRequest,
  GetDataKeyCiphertextBlobResponse,
  GetPublicKeyResponse,
  SignByAsymmetricKeyResponse,
  PostQuantumCryptoVerifyResponse,
  DescribeWhiteBoxDecryptKeyResponse,
  DescribeWhiteBoxDeviceFingerprintsResponse,
  PostQuantumCryptoDecryptResponse,
  RotateKeyRequest,
  DisableDataKeysRequest,
  UpdateKeyDescriptionRequest,
  UnbindCloudResourceResponse,
  DescribeKeyResponse,
  InstanceChargePrepaid,
  CancelKeyArchiveRequest,
  Tag,
  DisableKeyRotationRequest,
} from "./kms_models"

/**
 * kms client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("kms.tencentcloudapi.com", "2019-01-18", clientConfig)
  }

  /**
   * 用于查询数据密钥的列表
   */
  async ListDataKeys(
    req: ListDataKeysRequest,
    cb?: (error: string, rep: ListDataKeysResponse) => void
  ): Promise<ListDataKeysResponse> {
    return this.request("ListDataKeys", req, cb)
  }

  /**
   * 基于开源PQC代码实现的Dilithium后量子密码算法签名验签密钥进行验签。基于NIST标准的密码机实现的ML-DSA签名，详见VerifyByAsymmetricKey接口
   */
  async PostQuantumCryptoVerify(
    req: PostQuantumCryptoVerifyRequest,
    cb?: (error: string, rep: PostQuantumCryptoVerifyResponse) => void
  ): Promise<PostQuantumCryptoVerifyResponse> {
    return this.request("PostQuantumCryptoVerify", req, cb)
  }

  /**
   * 本接口用于加密最多为4KB任意数据，可用于加密数据库密码，RSA Key，或其它较小的敏感信息。对于应用的数据加密，使用GenerateDataKey生成的DataKey进行本地数据的加解密操作
   */
  async Encrypt(
    req: EncryptRequest,
    cb?: (error: string, rep: EncryptResponse) => void
  ): Promise<EncryptResponse> {
    return this.request("Encrypt", req, cb)
  }

  /**
   * 本接口用于解密密文，得到明文数据。
   */
  async Decrypt(
    req: DecryptRequest,
    cb?: (error: string, rep: DecryptResponse) => void
  ): Promise<DecryptResponse> {
    return this.request("Decrypt", req, cb)
  }

  /**
   * 用于修改CMK的别名。对于处于PendingDelete状态的CMK禁止修改。
   */
  async UpdateAlias(
    req: UpdateAliasRequest,
    cb?: (error: string, rep: UpdateAliasResponse) => void
  ): Promise<UpdateAliasResponse> {
    return this.request("UpdateAlias", req, cb)
  }

  /**
   * 删除白盒密钥, 注意：必须先禁用后，才可以删除。
   */
  async DeleteWhiteBoxKey(
    req: DeleteWhiteBoxKeyRequest,
    cb?: (error: string, rep: DeleteWhiteBoxKeyResponse) => void
  ): Promise<DeleteWhiteBoxKeyResponse> {
    return this.request("DeleteWhiteBoxKey", req, cb)
  }

  /**
     * 用于导入密钥材料。只有类型为EXTERNAL 的CMK 才可以导入，导入的密钥材料使用 GetParametersForImport 获取的密钥进行加密。可以为指定的 CMK 重新导入密钥材料，并重新指定过期时间，但必须导入相同的密钥材料。CMK 密钥材料导入后不可以更换密钥材料。导入的密钥材料过期或者被删除后，指定的CMK将无法使用，需要再次导入相同的密钥材料才能正常使用。CMK是独立的，同样的密钥材料可导入不同的 CMK 中，但使用其中一个 CMK 加密的数据无法使用另一个 CMK解密。
只有Enabled 和 PendingImport状态的CMK可以导入密钥材料。
     */
  async ImportKeyMaterial(
    req: ImportKeyMaterialRequest,
    cb?: (error: string, rep: ImportKeyMaterialResponse) => void
  ): Promise<ImportKeyMaterialResponse> {
    return this.request("ImportKeyMaterial", req, cb)
  }

  /**
   * 获取数据密钥的详情
   */
  async DescribeDataKey(
    req: DescribeDataKeyRequest,
    cb?: (error: string, rep: DescribeDataKeyResponse) => void
  ): Promise<DescribeDataKeyResponse> {
    return this.request("DescribeDataKey", req, cb)
  }

  /**
   * 该接口用于获取非对称密钥的公钥信息，可用于本地数据加密或验签。只有处于Enabled状态的非对称密钥才可能获取公钥。
   */
  async GetPublicKey(
    req: GetPublicKeyRequest,
    cb?: (error: string, rep: GetPublicKeyResponse) => void
  ): Promise<GetPublicKeyResponse> {
    return this.request("GetPublicKey", req, cb)
  }

  /**
   * 该接口用于对指定的cmk修改描述信息。对于处于PendingDelete状态的CMK禁止修改。
   */
  async UpdateKeyDescription(
    req: UpdateKeyDescriptionRequest,
    cb?: (error: string, rep: UpdateKeyDescriptionResponse) => void
  ): Promise<UpdateKeyDescriptionResponse> {
    return this.request("UpdateKeyDescription", req, cb)
  }

  /**
   * 本接口用于禁用一个主密钥，处于禁用状态的Key无法用于加密、解密操作。
   */
  async DisableKey(
    req: DisableKeyRequest,
    cb?: (error: string, rep: DisableKeyResponse) => void
  ): Promise<DisableKeyResponse> {
    return this.request("DisableKey", req, cb)
  }

  /**
   * 本接口生成一个数据密钥，您可以用这个密钥进行本地数据的加密。
   */
  async GenerateDataKey(
    req: GenerateDataKeyRequest,
    cb?: (error: string, rep: GenerateDataKeyResponse) => void
  ): Promise<GenerateDataKeyResponse> {
    return this.request("GenerateDataKey", req, cb)
  }

  /**
   * 用于查询该用户是否已开通KMS服务
   */
  async GetServiceStatus(
    req?: GetServiceStatusRequest,
    cb?: (error: string, rep: GetServiceStatusResponse) => void
  ): Promise<GetServiceStatusResponse> {
    return this.request("GetServiceStatus", req, cb)
  }

  /**
   * 获取数据密钥明文
   */
  async GetDataKeyPlaintext(
    req: GetDataKeyPlaintextRequest,
    cb?: (error: string, rep: GetDataKeyPlaintextResponse) => void
  ): Promise<GetDataKeyPlaintextResponse> {
    return this.request("GetDataKeyPlaintext", req, cb)
  }

  /**
   * 使用指定的SM2非对称密钥的私钥进行数据解密，密文必须是使用对应公钥加密的。处于Enabled 状态的非对称密钥才能进行解密操作。传入的密文的长度不能超过256字节。
   */
  async AsymmetricSm2Decrypt(
    req: AsymmetricSm2DecryptRequest,
    cb?: (error: string, rep: AsymmetricSm2DecryptResponse) => void
  ): Promise<AsymmetricSm2DecryptResponse> {
    return this.request("AsymmetricSm2Decrypt", req, cb)
  }

  /**
   * 本接口使用后量子密码算法密钥，可加密最多为4KB任意数据，可用于加密数据库密码，RSA Key，或其它较小的敏感信息。对于应用的数据加密，使用GenerateDataKey生成的DataKey进行本地数据的加解密操作。
   */
  async PostQuantumCryptoEncrypt(
    req: PostQuantumCryptoEncryptRequest,
    cb?: (error: string, rep: PostQuantumCryptoEncryptResponse) => void
  ): Promise<PostQuantumCryptoEncryptResponse> {
    return this.request("PostQuantumCryptoEncrypt", req, cb)
  }

  /**
   * 取消CMK的计划删除操作
   */
  async CancelKeyDeletion(
    req: CancelKeyDeletionRequest,
    cb?: (error: string, rep: CancelKeyDeletionResponse) => void
  ): Promise<CancelKeyDeletionResponse> {
    return this.request("CancelKeyDeletion", req, cb)
  }

  /**
   * 查询指定的CMK是否开启了密钥轮换功能。
   */
  async GetKeyRotationStatus(
    req: GetKeyRotationStatusRequest,
    cb?: (error: string, rep: GetKeyRotationStatusResponse) => void
  ): Promise<GetKeyRotationStatusResponse> {
    return this.request("GetKeyRotationStatus", req, cb)
  }

  /**
   * 计划删除数据密钥
   */
  async ScheduleDataKeyDeletion(
    req: ScheduleDataKeyDeletionRequest,
    cb?: (error: string, rep: ScheduleDataKeyDeletionResponse) => void
  ): Promise<ScheduleDataKeyDeletionResponse> {
    return this.request("ScheduleDataKeyDeletion", req, cb)
  }

  /**
   * 获取白盒密钥列表
   */
  async DescribeWhiteBoxKeyDetails(
    req: DescribeWhiteBoxKeyDetailsRequest,
    cb?: (error: string, rep: DescribeWhiteBoxKeyDetailsResponse) => void
  ): Promise<DescribeWhiteBoxKeyDetailsResponse> {
    return this.request("DescribeWhiteBoxKeyDetails", req, cb)
  }

  /**
   * 记录当前key被哪个云产品的那个资源所使用。如果当前key设置了自动过期，则取消该设置，确保当前key不会自动失效。如果当前关联关系已经创建，也返回成功。
   */
  async BindCloudResource(
    req: BindCloudResourceRequest,
    cb?: (error: string, rep: BindCloudResourceResponse) => void
  ): Promise<BindCloudResourceResponse> {
    return this.request("BindCloudResource", req, cb)
  }

  /**
   * 覆盖指定密钥的设备指纹信息
   */
  async OverwriteWhiteBoxDeviceFingerprints(
    req: OverwriteWhiteBoxDeviceFingerprintsRequest,
    cb?: (error: string, rep: OverwriteWhiteBoxDeviceFingerprintsResponse) => void
  ): Promise<OverwriteWhiteBoxDeviceFingerprintsResponse> {
    return this.request("OverwriteWhiteBoxDeviceFingerprints", req, cb)
  }

  /**
   * 对密钥进行归档，被归档的密钥只能用于解密，不能加密
   */
  async ArchiveKey(
    req: ArchiveKeyRequest,
    cb?: (error: string, rep: ArchiveKeyResponse) => void
  ): Promise<ArchiveKeyResponse> {
    return this.request("ArchiveKey", req, cb)
  }

  /**
   * 修改数据密钥描述
   */
  async UpdateDataKeyDescription(
    req: UpdateDataKeyDescriptionRequest,
    cb?: (error: string, rep: UpdateDataKeyDescriptionResponse) => void
  ): Promise<UpdateDataKeyDescriptionResponse> {
    return this.request("UpdateDataKeyDescription", req, cb)
  }

  /**
   * 修改数据密钥名称
   */
  async UpdateDataKeyName(
    req: UpdateDataKeyNameRequest,
    cb?: (error: string, rep: UpdateDataKeyNameResponse) => void
  ): Promise<UpdateDataKeyNameResponse> {
    return this.request("UpdateDataKeyName", req, cb)
  }

  /**
     * 非对称密钥签名。
注意：只有 KeyUsage 为 ASYMMETRIC_SIGN_VERIFY_SM2、ASYMMETRIC_SIGN_VERIFY_ECC 或其他支持的 ASYMMETRIC_SIGN_VERIFY_${ALGORITHM} 的密钥才可以使用签名功能。
支持的算法：SM2DSA，ECC_P256_R1，ECDSA384_SHA384，RSA_PSS_SHA_256，RSA_PKCS1_SHA_256，RSA_PSS_SHA_384，RSA_PKCS1_SHA_384，RSA_PSS_SHA_512，RSA_PKCS1_SHA_512 ，ECC_SECG_P256K1，ECC_NIST_P521，ED25519，ML_DSA_SHAKE_256（用于ML-DSA的签名验签算法）等
     */
  async SignByAsymmetricKey(
    req: SignByAsymmetricKeyRequest,
    cb?: (error: string, rep: SignByAsymmetricKeyResponse) => void
  ): Promise<SignByAsymmetricKeyResponse> {
    return this.request("SignByAsymmetricKey", req, cb)
  }

  /**
   * 该接口用于批量禁止CMK的使用。
   */
  async DisableKeys(
    req: DisableKeysRequest,
    cb?: (error: string, rep: DisableKeysResponse) => void
  ): Promise<DisableKeysResponse> {
    return this.request("DisableKeys", req, cb)
  }

  /**
   * 取消计划删除数据密钥
   */
  async CancelDataKeyDeletion(
    req: CancelDataKeyDeletionRequest,
    cb?: (error: string, rep: CancelDataKeyDeletionResponse) => void
  ): Promise<CancelDataKeyDeletionResponse> {
    return this.request("CancelDataKeyDeletion", req, cb)
  }

  /**
   * 使用指定CMK对密文重新加密。
   */
  async ReEncrypt(
    req: ReEncryptRequest,
    cb?: (error: string, rep: ReEncryptResponse) => void
  ): Promise<ReEncryptResponse> {
    return this.request("ReEncrypt", req, cb)
  }

  /**
   * 批量启用白盒密钥
   */
  async EnableWhiteBoxKeys(
    req: EnableWhiteBoxKeysRequest,
    cb?: (error: string, rep: EnableWhiteBoxKeysResponse) => void
  ): Promise<EnableWhiteBoxKeysResponse> {
    return this.request("EnableWhiteBoxKeys", req, cb)
  }

  /**
   * 列出当前Region支持的加密方式
   */
  async ListAlgorithms(
    req?: ListAlgorithmsRequest,
    cb?: (error: string, rep: ListAlgorithmsResponse) => void
  ): Promise<ListAlgorithmsResponse> {
    return this.request("ListAlgorithms", req, cb)
  }

  /**
   * 用于获取指定KeyId的主密钥属性详情信息。
   */
  async DescribeKey(
    req: DescribeKeyRequest,
    cb?: (error: string, rep: DescribeKeyResponse) => void
  ): Promise<DescribeKeyResponse> {
    return this.request("DescribeKey", req, cb)
  }

  /**
   * 列出账号下面状态为Enabled， Disabled 和 PendingImport 的CMK KeyId 列表
   */
  async ListKeys(
    req: ListKeysRequest,
    cb?: (error: string, rep: ListKeysResponse) => void
  ): Promise<ListKeysResponse> {
    return this.request("ListKeys", req, cb)
  }

  /**
   * 随机数生成接口。
   */
  async GenerateRandom(
    req: GenerateRandomRequest,
    cb?: (error: string, rep: GenerateRandomResponse) => void
  ): Promise<GenerateRandomResponse> {
    return this.request("GenerateRandom", req, cb)
  }

  /**
   * 下载数据密钥密文
   */
  async GetDataKeyCiphertextBlob(
    req: GetDataKeyCiphertextBlobRequest,
    cb?: (error: string, rep: GetDataKeyCiphertextBlobResponse) => void
  ): Promise<GetDataKeyCiphertextBlobResponse> {
    return this.request("GetDataKeyCiphertextBlob", req, cb)
  }

  /**
   * 本接口使用后量子密码算法密钥，解密密文，并得到明文数据。
   */
  async PostQuantumCryptoDecrypt(
    req: PostQuantumCryptoDecryptRequest,
    cb?: (error: string, rep: PostQuantumCryptoDecryptResponse) => void
  ): Promise<PostQuantumCryptoDecryptResponse> {
    return this.request("PostQuantumCryptoDecrypt", req, cb)
  }

  /**
     * 使用非对称密钥验签
支持的算法：SM2DSA，ECC_P256_R1，ECDSA384_SHA384，RSA_PSS_SHA_256，RSA_PKCS1_SHA_256，RSA_PSS_SHA_384，RSA_PKCS1_SHA_384，RSA_PSS_SHA_512，RSA_PKCS1_SHA_512 ,ECC_SECG_P256K1，ECC_NIST_P521，ED25519，ML_DSA_SHAKE_256（ML-DSA 签名算法）等
     */
  async VerifyByAsymmetricKey(
    req: VerifyByAsymmetricKeyRequest,
    cb?: (error: string, rep: VerifyByAsymmetricKeyResponse) => void
  ): Promise<VerifyByAsymmetricKeyResponse> {
    return this.request("VerifyByAsymmetricKey", req, cb)
  }

  /**
   * 返回数据密钥属性信息列表
   */
  async DescribeDataKeys(
    req: DescribeDataKeysRequest,
    cb?: (error: string, rep: DescribeDataKeysResponse) => void
  ): Promise<DescribeDataKeysResponse> {
    return this.request("DescribeDataKeys", req, cb)
  }

  /**
   * 数据密钥导入接口，并托管到KMS
   */
  async ImportDataKey(
    req: ImportDataKeyRequest,
    cb?: (error: string, rep: ImportDataKeyResponse) => void
  ): Promise<ImportDataKeyResponse> {
    return this.request("ImportDataKey", req, cb)
  }

  /**
   * 创建用户管理数据密钥的主密钥CMK（Custom Master Key）。
   */
  async CreateKey(
    req: CreateKeyRequest,
    cb?: (error: string, rep: CreateKeyResponse) => void
  ): Promise<CreateKeyResponse> {
    return this.request("CreateKey", req, cb)
  }

  /**
   * 展示白盒密钥的信息
   */
  async DescribeWhiteBoxKey(
    req: DescribeWhiteBoxKeyRequest,
    cb?: (error: string, rep: DescribeWhiteBoxKeyResponse) => void
  ): Promise<DescribeWhiteBoxKeyResponse> {
    return this.request("DescribeWhiteBoxKey", req, cb)
  }

  /**
   * 使用白盒密钥进行加密
   */
  async EncryptByWhiteBox(
    req: EncryptByWhiteBoxRequest,
    cb?: (error: string, rep: EncryptByWhiteBoxResponse) => void
  ): Promise<EncryptByWhiteBoxResponse> {
    return this.request("EncryptByWhiteBox", req, cb)
  }

  /**
   * 获取导入主密钥（CMK）材料的参数，返回的Token作为执行ImportKeyMaterial的参数之一，返回的PublicKey用于对自主导入密钥材料进行加密。返回的Token和PublicKey 24小时后失效，失效后如需重新导入，需要再次调用该接口获取新的Token和PublicKey。
   */
  async GetParametersForImport(
    req: GetParametersForImportRequest,
    cb?: (error: string, rep: GetParametersForImportResponse) => void
  ): Promise<GetParametersForImportResponse> {
    return this.request("GetParametersForImport", req, cb)
  }

  /**
   * 批量禁用白盒密钥
   */
  async DisableWhiteBoxKeys(
    req: DisableWhiteBoxKeysRequest,
    cb?: (error: string, rep: DisableWhiteBoxKeysResponse) => void
  ): Promise<DisableWhiteBoxKeysResponse> {
    return this.request("DisableWhiteBoxKeys", req, cb)
  }

  /**
   * 禁用数据密钥
   */
  async DisableDataKey(
    req: DisableDataKeyRequest,
    cb?: (error: string, rep: DisableDataKeyResponse) => void
  ): Promise<DisableDataKeyResponse> {
    return this.request("DisableDataKey", req, cb)
  }

  /**
   * 购买开通KMS服务
   */
  async CreateKmsInstance(
    req: CreateKmsInstanceRequest,
    cb?: (error: string, rep: CreateKmsInstanceResponse) => void
  ): Promise<CreateKmsInstanceResponse> {
    return this.request("CreateKmsInstance", req, cb)
  }

  /**
   * 对指定的CMK禁止密钥轮换功能。
   */
  async DisableKeyRotation(
    req: DisableKeyRotationRequest,
    cb?: (error: string, rep: DisableKeyRotationResponse) => void
  ): Promise<DisableKeyRotationResponse> {
    return this.request("DisableKeyRotation", req, cb)
  }

  /**
   * 对指定的CMK（用户主密钥）执行立即轮转操作。可以通过调用DescribeKey，返回上次轮转时间和下次轮转时间，判断是否轮转成功。
   */
  async RotateKey(
    req: RotateKeyRequest,
    cb?: (error: string, rep: RotateKeyResponse) => void
  ): Promise<RotateKeyResponse> {
    return this.request("RotateKey", req, cb)
  }

  /**
   * 根据指定Offset和Limit获取主密钥列表详情。
   */
  async ListKeyDetail(
    req: ListKeyDetailRequest,
    cb?: (error: string, rep: ListKeyDetailResponse) => void
  ): Promise<ListKeyDetailResponse> {
    return this.request("ListKeyDetail", req, cb)
  }

  /**
   * 禁用白盒密钥
   */
  async DisableWhiteBoxKey(
    req: DisableWhiteBoxKeyRequest,
    cb?: (error: string, rep: DisableWhiteBoxKeyResponse) => void
  ): Promise<DisableWhiteBoxKeyResponse> {
    return this.request("DisableWhiteBoxKey", req, cb)
  }

  /**
   * 该接口用于批量启用CMK。
   */
  async EnableKeys(
    req: EnableKeysRequest,
    cb?: (error: string, rep: EnableKeysResponse) => void
  ): Promise<EnableKeysResponse> {
    return this.request("EnableKeys", req, cb)
  }

  /**
   * CMK计划删除接口，用于指定CMK删除的时间，可选时间区间为[7,30]天
   */
  async ScheduleKeyDeletion(
    req: ScheduleKeyDeletionRequest,
    cb?: (error: string, rep: ScheduleKeyDeletionResponse) => void
  ): Promise<ScheduleKeyDeletionResponse> {
    return this.request("ScheduleKeyDeletion", req, cb)
  }

  /**
   * 获取指定密钥的设备指纹列表
   */
  async DescribeWhiteBoxDeviceFingerprints(
    req: DescribeWhiteBoxDeviceFingerprintsRequest,
    cb?: (error: string, rep: DescribeWhiteBoxDeviceFingerprintsResponse) => void
  ): Promise<DescribeWhiteBoxDeviceFingerprintsResponse> {
    return this.request("DescribeWhiteBoxDeviceFingerprints", req, cb)
  }

  /**
   * 使用指定的RSA非对称密钥的私钥进行数据解密，密文必须是使用对应公钥加密的。处于Enabled 状态的非对称密钥才能进行解密操作。
   */
  async AsymmetricRsaDecrypt(
    req: AsymmetricRsaDecryptRequest,
    cb?: (error: string, rep: AsymmetricRsaDecryptResponse) => void
  ): Promise<AsymmetricRsaDecryptResponse> {
    return this.request("AsymmetricRsaDecrypt", req, cb)
  }

  /**
   * 删除指定（key, 资源，云产品）的记录，以表明：指定的云产品的资源已不再使用当前的key。
   */
  async UnbindCloudResource(
    req: UnbindCloudResourceRequest,
    cb?: (error: string, rep: UnbindCloudResourceResponse) => void
  ): Promise<UnbindCloudResourceResponse> {
    return this.request("UnbindCloudResource", req, cb)
  }

  /**
   * 对指定的CMK开启密钥轮换功能。
   */
  async EnableKeyRotation(
    req: EnableKeyRotationRequest,
    cb?: (error: string, rep: EnableKeyRotationResponse) => void
  ): Promise<EnableKeyRotationResponse> {
    return this.request("EnableKeyRotation", req, cb)
  }

  /**
   * 创建白盒密钥。 密钥个数的上限为 50。
   */
  async CreateWhiteBoxKey(
    req: CreateWhiteBoxKeyRequest,
    cb?: (error: string, rep: CreateWhiteBoxKeyResponse) => void
  ): Promise<CreateWhiteBoxKeyResponse> {
    return this.request("CreateWhiteBoxKey", req, cb)
  }

  /**
   * 启用数据密钥
   */
  async EnableDataKey(
    req: EnableDataKeyRequest,
    cb?: (error: string, rep: EnableDataKeyResponse) => void
  ): Promise<EnableDataKeyResponse> {
    return this.request("EnableDataKey", req, cb)
  }

  /**
   * 启用白盒密钥
   */
  async EnableWhiteBoxKey(
    req: EnableWhiteBoxKeyRequest,
    cb?: (error: string, rep: EnableWhiteBoxKeyResponse) => void
  ): Promise<EnableWhiteBoxKeyResponse> {
    return this.request("EnableWhiteBoxKey", req, cb)
  }

  /**
   * 用于启用一个指定的CMK。
   */
  async EnableKey(
    req: EnableKeyRequest,
    cb?: (error: string, rep: EnableKeyResponse) => void
  ): Promise<EnableKeyResponse> {
    return this.request("EnableKey", req, cb)
  }

  /**
   * 用于删除导入的密钥材料，仅对EXTERNAL类型的CMK有效，该接口将CMK设置为PendingImport 状态，并不会删除CMK，在重新进行密钥导入后可继续使用。彻底删除CMK请使用 ScheduleKeyDeletion 接口。
   */
  async DeleteImportedKeyMaterial(
    req: DeleteImportedKeyMaterialRequest,
    cb?: (error: string, rep: DeleteImportedKeyMaterialResponse) => void
  ): Promise<DeleteImportedKeyMaterialResponse> {
    return this.request("DeleteImportedKeyMaterial", req, cb)
  }

  /**
   * 该接口用于批量获取主密钥属性信息。
   */
  async DescribeKeys(
    req: DescribeKeysRequest,
    cb?: (error: string, rep: DescribeKeysResponse) => void
  ): Promise<DescribeKeysResponse> {
    return this.request("DescribeKeys", req, cb)
  }

  /**
   * 获取白盒密钥服务状态
   */
  async DescribeWhiteBoxServiceStatus(
    req?: DescribeWhiteBoxServiceStatusRequest,
    cb?: (error: string, rep: DescribeWhiteBoxServiceStatusResponse) => void
  ): Promise<DescribeWhiteBoxServiceStatusResponse> {
    return this.request("DescribeWhiteBoxServiceStatus", req, cb)
  }

  /**
   * 批量启用数据密钥
   */
  async EnableDataKeys(
    req: EnableDataKeysRequest,
    cb?: (error: string, rep: EnableDataKeysResponse) => void
  ): Promise<EnableDataKeysResponse> {
    return this.request("EnableDataKeys", req, cb)
  }

  /**
   * 取消密钥归档，取消后密钥的状态变为Enabled。
   */
  async CancelKeyArchive(
    req: CancelKeyArchiveRequest,
    cb?: (error: string, rep: CancelKeyArchiveResponse) => void
  ): Promise<CancelKeyArchiveResponse> {
    return this.request("CancelKeyArchive", req, cb)
  }

  /**
   * 获取白盒解密密钥
   */
  async DescribeWhiteBoxDecryptKey(
    req: DescribeWhiteBoxDecryptKeyRequest,
    cb?: (error: string, rep: DescribeWhiteBoxDecryptKeyResponse) => void
  ): Promise<DescribeWhiteBoxDecryptKeyResponse> {
    return this.request("DescribeWhiteBoxDecryptKey", req, cb)
  }

  /**
   * 基于开源PQC代码实现的Dilithium后量子密码算法签名验签密钥进行签名。基于NIST标准的密码机实现的ML-DSA验签，详见SignByAsymmetricKey接口
   */
  async PostQuantumCryptoSign(
    req: PostQuantumCryptoSignRequest,
    cb?: (error: string, rep: PostQuantumCryptoSignResponse) => void
  ): Promise<PostQuantumCryptoSignResponse> {
    return this.request("PostQuantumCryptoSign", req, cb)
  }

  /**
   * 获取可以提供KMS服务的地域列表
   */
  async GetRegions(
    req?: GetRegionsRequest,
    cb?: (error: string, rep: GetRegionsResponse) => void
  ): Promise<GetRegionsResponse> {
    return this.request("GetRegions", req, cb)
  }

  /**
   * 根据指定Offset和Limit获取数据密钥列表详情。
   */
  async ListDataKeyDetail(
    req: ListDataKeyDetailRequest,
    cb?: (error: string, rep: ListDataKeyDetailResponse) => void
  ): Promise<ListDataKeyDetailResponse> {
    return this.request("ListDataKeyDetail", req, cb)
  }

  /**
   * 批量禁用数据密钥
   */
  async DisableDataKeys(
    req: DisableDataKeysRequest,
    cb?: (error: string, rep: DisableDataKeysResponse) => void
  ): Promise<DisableDataKeysResponse> {
    return this.request("DisableDataKeys", req, cb)
  }
}
