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
  AclRuleGroupRef,
  ModifySecurityGroupRuleSequenceResponse,
  DescribeSecurityGroupRulesRequest,
  CreateNatAclRuleGroupResponse,
  ModifyAclTemplateResponse,
  ModifyStrategySequenceRequest,
  DispatchStrategyRequest,
  DescribeStrategiesRequest,
  IgnorePolicyRiskResponse,
  DescribeRiskListResponse,
  DeleteAccountGroupRequest,
  DescribeNatAclRulesRequest,
  ModifySecurityGroupRuleSequenceRequest,
  ModifyStrategyRequest,
  DeleteStrategyRequest,
  AclTemplateInfo,
  ModifyRuleGroupRequest,
  ModifyEdgeAclRuleSequenceResponse,
  DescribeAccountGroupsRequest,
  ModifySecurityGroupRuleRequest,
  Account,
  DescribePolicyRiskAccountProductStatsResponse,
  DescribeVpcAclRulesResponse,
  OrganMemberItem,
  AclTemplateReplica,
  DescribeStrategyResponse,
  DescribeEdgeAclRulesRequest,
  DescribeAclTemplatesResponse,
  DescribeStrategiesResponse,
  DeleteAccountGroupResponse,
  CreateRuleGroupRequest,
  DescribeStrategyDispatchStatusRequest,
  CreateAclTemplateRequest,
  SecurityGroupRule,
  DeleteSecurityGroupRuleResponse,
  DescribeStrategyAccountsRequest,
  SequenceIndex,
  DescribeNatAclRulesResponse,
  CreateAccountGroupRequest,
  DescribeSecurityGroupRuleRequest,
  DescribeStrategyRequest,
  DeleteNatAclRuleResponse,
  SgDnsParseCount,
  ModifyStrategySequenceResponse,
  ModifyCfwShareRoleResponse,
  DescribeOrganSummaryResponse,
  DeleteVpcAclRuleRequest,
  DeleteStrategyResponse,
  StrategyResp,
  RuleGroupResp,
  ModifyAccountGroupRequest,
  DescribeOrganMembersResponse,
  ModifyEdgeAclRuleRequest,
  ModifyNatAclRuleSequenceResponse,
  OrganSummary,
  DeleteEdgeAclRuleRequest,
  DeleteEdgeAclRuleResponse,
  DescribeRiskCategoryStatsRequest,
  ModifyVpcAclRuleResponse,
  NatAclRuleResp,
  CreateStrategyRequest,
  DeleteAclTemplateRequest,
  ModifyMemberGroupResponse,
  VpcAclRule,
  CommonFilter,
  ModifyVpcAclRuleSequenceResponse,
  DescribeAclPriorityConfigRequest,
  ModifyCfwManagedRequest,
  CancelIgnorePolicyRiskRequest,
  DeleteRuleGroupResponse,
  DeleteVpcAclRuleResponse,
  CreateSecurityGroupRuleGroupResponse,
  ModifyMemberGroupRequest,
  ServiceTemplateSpecification,
  ModifyVpcAclRuleSequenceRequest,
  ModifyNatAclRuleRequest,
  AddressTemplateSpecification,
  CreateVpcAclRuleGroupResponse,
  CreateSecurityGroupRuleResponse,
  DispatchStrategyResponse,
  DescribeRiskListRequest,
  DescribeSecurityGroupRuleResponse,
  ModifyAclPriorityConfigResponse,
  DescribeRiskCategoryStatsResponse,
  MemberInfo,
  ModifyAccountGroupResponse,
  DescribePolicyRiskAccountProductStatsRequest,
  CreateEdgeAclRuleResponse,
  CreateStrategyResponse,
  AccountGroupInfo,
  DescribeStrategyDispatchStatusResponse,
  ModifyNatAclRuleResponse,
  ModifyStrategyResponse,
  CreateVpcAclRuleResponse,
  DescribeRuleGroupsResponse,
  AnalysisSgRuleInfoResp,
  NatAclRule,
  ModifySecurityGroupRuleResponse,
  DescribeOrganMembersRequest,
  CreateVpcAclRuleGroupRequest,
  ModifyVpcAclRuleRequest,
  DescribeEdgeAclRulesResponse,
  DescribeAccountGroupsResponse,
  ModifyCfwManagedResponse,
  ModifyNatAclRuleSequenceRequest,
  DescribeStrategyAccountsResponse,
  DescribeSecurityGroupRulesResponse,
  DescribeRiskAnalysisDetailsRequest,
  AccountGroupQuotaDetail,
  CreateNatAclRuleGroupRequest,
  StrategyReq,
  DescribeOrganSummaryRequest,
  SgRuleResp,
  DeleteNatAclRuleRequest,
  CreateRuleGroupResponse,
  ModifyEdgeAclRuleResponse,
  DescribeVpcAclRulesRequest,
  CreateAclTemplateResponse,
  VpcAclRuleResp,
  SecurityGroupRiskPolicy,
  SecGroupRuleResp,
  AclRuleRef,
  DescribeRiskAnalysisDetailsResponse,
  EdgeAclRuleResp,
  ModifyEdgeAclRuleSequenceRequest,
  CreateEdgeAclRuleRequest,
  CreateVpcAclRuleRequest,
  DescribeRuleGroupsRequest,
  CreateSecurityGroupRuleGroupRequest,
  DescribeAclPriorityConfigResponse,
  CreateNatAclRuleResponse,
  ModifyAclTemplateRequest,
  IgnorePolicyRiskRequest,
  CreateAnalyzePolicyTaskResponse,
  PolicyRisk,
  DeleteSecurityGroupRuleRequest,
  DeleteAclTemplateResponse,
  CreateEdgeAclRuleGroupResponse,
  CreateAnalyzePolicyTaskRequest,
  AccountProductDetailStats,
  ModifyAclPriorityConfigRequest,
  AccountStatsGroup,
  ModifyRuleGroupResponse,
  CreateSecurityGroupRuleRequest,
  CreateAccountGroupResponse,
  RiskCategoryItem,
  CancelIgnorePolicyRiskResponse,
  ReceiveAccount,
  AccountGroup,
  ModifyCfwShareRoleRequest,
  EdgeAclRuleInfo,
  DeleteRuleGroupRequest,
  CreateEdgeAclRuleGroupRequest,
  DescribeAclTemplatesRequest,
  CreateNatAclRuleRequest,
} from "./fwm_models"

/**
 * fwm client
 * @class
 */
export class Client extends AbstractClient {
  constructor(clientConfig: ClientConfig) {
    super("fwm.tencentcloudapi.com", "2025-06-11", clientConfig)
  }

  /**
   * 分页查询共享地址模板列表，支持按可使用范围 Scope、模板类型 TmplType、名称/ID 关键字过滤。返回列表元素包含条目数与引用统计。
   */
  async DescribeAclTemplates(
    req: DescribeAclTemplatesRequest,
    cb?: (error: string, rep: DescribeAclTemplatesResponse) => void
  ): Promise<DescribeAclTemplatesResponse> {
    return this.request("DescribeAclTemplates", req, cb)
  }

  /**
   * 创建账户组
   */
  async CreateAccountGroup(
    req: CreateAccountGroupRequest,
    cb?: (error: string, rep: CreateAccountGroupResponse) => void
  ): Promise<CreateAccountGroupResponse> {
    return this.request("CreateAccountGroup", req, cb)
  }

  /**
   * 修改规则组信息（规则组管理）
   */
  async ModifyRuleGroup(
    req: ModifyRuleGroupRequest,
    cb?: (error: string, rep: ModifyRuleGroupResponse) => void
  ): Promise<ModifyRuleGroupResponse> {
    return this.request("ModifyRuleGroup", req, cb)
  }

  /**
   * 调整NAT ACL规则优先级顺序
   */
  async ModifyNatAclRuleSequence(
    req: ModifyNatAclRuleSequenceRequest,
    cb?: (error: string, rep: ModifyNatAclRuleSequenceResponse) => void
  ): Promise<ModifyNatAclRuleSequenceResponse> {
    return this.request("ModifyNatAclRuleSequence", req, cb)
  }

  /**
   * 查看防火墙管理规则下发账号列表
   */
  async DescribeStrategyAccounts(
    req: DescribeStrategyAccountsRequest,
    cb?: (error: string, rep: DescribeStrategyAccountsResponse) => void
  ): Promise<DescribeStrategyAccountsResponse> {
    return this.request("DescribeStrategyAccounts", req, cb)
  }

  /**
   * 查询账号+产品维度风险统计，按账号分组返回各产品的体检策略数、待整改风险数、整改率、最近体检时间等信息，支持按账号名称/ID搜索以及仅看待整改、仅超时未体检筛选
   */
  async DescribePolicyRiskAccountProductStats(
    req: DescribePolicyRiskAccountProductStatsRequest,
    cb?: (error: string, rep: DescribePolicyRiskAccountProductStatsResponse) => void
  ): Promise<DescribePolicyRiskAccountProductStatsResponse> {
    return this.request("DescribePolicyRiskAccountProductStats", req, cb)
  }

  /**
   * 创建NAT ACL规则组（NAT边界防火墙规则组管理）
   */
  async CreateNatAclRuleGroup(
    req: CreateNatAclRuleGroupRequest,
    cb?: (error: string, rep: CreateNatAclRuleGroupResponse) => void
  ): Promise<CreateNatAclRuleGroupResponse> {
    return this.request("CreateNatAclRuleGroup", req, cb)
  }

  /**
   * 修改规则（规则组管理）
   */
  async ModifySecurityGroupRule(
    req: ModifySecurityGroupRuleRequest,
    cb?: (error: string, rep: ModifySecurityGroupRuleResponse) => void
  ): Promise<ModifySecurityGroupRuleResponse> {
    return this.request("ModifySecurityGroupRule", req, cb)
  }

  /**
   * 查询策略下发状态
   */
  async DescribeStrategyDispatchStatus(
    req: DescribeStrategyDispatchStatusRequest,
    cb?: (error: string, rep: DescribeStrategyDispatchStatusResponse) => void
  ): Promise<DescribeStrategyDispatchStatusResponse> {
    return this.request("DescribeStrategyDispatchStatus", req, cb)
  }

  /**
   * 获取实时分析风险详情
   */
  async DescribeRiskAnalysisDetails(
    req: DescribeRiskAnalysisDetailsRequest,
    cb?: (error: string, rep: DescribeRiskAnalysisDetailsResponse) => void
  ): Promise<DescribeRiskAnalysisDetailsResponse> {
    return this.request("DescribeRiskAnalysisDetails", req, cb)
  }

  /**
   * 规则组编辑时添加规则（规则组管理）
   */
  async CreateSecurityGroupRule(
    req: CreateSecurityGroupRuleRequest,
    cb?: (error: string, rep: CreateSecurityGroupRuleResponse) => void
  ): Promise<CreateSecurityGroupRuleResponse> {
    return this.request("CreateSecurityGroupRule", req, cb)
  }

  /**
   * 修改当前账号的规则优先级生成方式。该配置为全账号级，同时作用于互联网边界、NAT 边界、VPC 边界与企业安全组四类规则组。切换为 auto 时，若存量序号不连续，系统会异步把全部规则组的序号重排为 1..N（顺序不变、数字改变），重排期间禁止修改规则；切换为 manual 不改写任何存量数据。仅集团管理员与委派管理员可调用。
   */
  async ModifyAclPriorityConfig(
    req: ModifyAclPriorityConfigRequest,
    cb?: (error: string, rep: ModifyAclPriorityConfigResponse) => void
  ): Promise<ModifyAclPriorityConfigResponse> {
    return this.request("ModifyAclPriorityConfig", req, cb)
  }

  /**
   * 删除NAT ACL规则
   */
  async DeleteNatAclRule(
    req: DeleteNatAclRuleRequest,
    cb?: (error: string, rep: DeleteNatAclRuleResponse) => void
  ): Promise<DeleteNatAclRuleResponse> {
    return this.request("DeleteNatAclRule", req, cb)
  }

  /**
   * 修改账户组名称
   */
  async ModifyAccountGroup(
    req: ModifyAccountGroupRequest,
    cb?: (error: string, rep: ModifyAccountGroupResponse) => void
  ): Promise<ModifyAccountGroupResponse> {
    return this.request("ModifyAccountGroup", req, cb)
  }

  /**
   * 快速排序修改优先级
   */
  async ModifySecurityGroupRuleSequence(
    req: ModifySecurityGroupRuleSequenceRequest,
    cb?: (error: string, rep: ModifySecurityGroupRuleSequenceResponse) => void
  ): Promise<ModifySecurityGroupRuleSequenceResponse> {
    return this.request("ModifySecurityGroupRuleSequence", req, cb)
  }

  /**
   * 删除一条共享地址模板。删除前会校验规则引用：若还有 ACL 规则或安全组规则引用该模板则拒绝删除，需先解除引用。删除成功后会同步清理所有成员账号侧的副本(边界防火墙场景直接删 CFW 副本；企业安全组场景标记关联策略 rule_status=3 待用户下发时同步)。
   */
  async DeleteAclTemplate(
    req: DeleteAclTemplateRequest,
    cb?: (error: string, rep: DeleteAclTemplateResponse) => void
  ): Promise<DeleteAclTemplateResponse> {
    return this.request("DeleteAclTemplate", req, cb)
  }

  /**
   * 查询用户所有规则的策略问题
   */
  async DescribeRiskList(
    req: DescribeRiskListRequest,
    cb?: (error: string, rep: DescribeRiskListResponse) => void
  ): Promise<DescribeRiskListResponse> {
    return this.request("DescribeRiskList", req, cb)
  }

  /**
   * 在已有规则组中添加VPC ACL规则
   */
  async CreateVpcAclRule(
    req: CreateVpcAclRuleRequest,
    cb?: (error: string, rep: CreateVpcAclRuleResponse) => void
  ): Promise<CreateVpcAclRuleResponse> {
    return this.request("CreateVpcAclRule", req, cb)
  }

  /**
   * 创建策略风险分析任务
   */
  async CreateAnalyzePolicyTask(
    req: CreateAnalyzePolicyTaskRequest,
    cb?: (error: string, rep: CreateAnalyzePolicyTaskResponse) => void
  ): Promise<CreateAnalyzePolicyTaskResponse> {
    return this.request("CreateAnalyzePolicyTask", req, cb)
  }

  /**
   * 删除账户组，账户组下有成员时不可删除
   */
  async DeleteAccountGroup(
    req: DeleteAccountGroupRequest,
    cb?: (error: string, rep: DeleteAccountGroupResponse) => void
  ): Promise<DeleteAccountGroupResponse> {
    return this.request("DeleteAccountGroup", req, cb)
  }

  /**
   * 创建策略
   */
  async CreateStrategy(
    req: CreateStrategyRequest,
    cb?: (error: string, rep: CreateStrategyResponse) => void
  ): Promise<CreateStrategyResponse> {
    return this.request("CreateStrategy", req, cb)
  }

  /**
   * 批量调整互联网边界ACL规则的执行顺序。Sequences 参数必须包含所有受影响的规则序号映射关系。
   */
  async ModifyEdgeAclRuleSequence(
    req: ModifyEdgeAclRuleSequenceRequest,
    cb?: (error: string, rep: ModifyEdgeAclRuleSequenceResponse) => void
  ): Promise<ModifyEdgeAclRuleSequenceResponse> {
    return this.request("ModifyEdgeAclRuleSequence", req, cb)
  }

  /**
   * 查询规则组中规则列表接口
   */
  async DescribeSecurityGroupRules(
    req: DescribeSecurityGroupRulesRequest,
    cb?: (error: string, rep: DescribeSecurityGroupRulesResponse) => void
  ): Promise<DescribeSecurityGroupRulesResponse> {
    return this.request("DescribeSecurityGroupRules", req, cb)
  }

  /**
   * 修改策略信息
   */
  async ModifyStrategy(
    req: ModifyStrategyRequest,
    cb?: (error: string, rep: ModifyStrategyResponse) => void
  ): Promise<ModifyStrategyResponse> {
    return this.request("ModifyStrategy", req, cb)
  }

  /**
   * 删除策略
   */
  async DeleteStrategy(
    req: DeleteStrategyRequest,
    cb?: (error: string, rep: DeleteStrategyResponse) => void
  ): Promise<DeleteStrategyResponse> {
    return this.request("DeleteStrategy", req, cb)
  }

  /**
   * 查询VPC ACL规则列表
   */
  async DescribeVpcAclRules(
    req: DescribeVpcAclRulesRequest,
    cb?: (error: string, rep: DescribeVpcAclRulesResponse) => void
  ): Promise<DescribeVpcAclRulesResponse> {
    return this.request("DescribeVpcAclRules", req, cb)
  }

  /**
   * 查询策略体检风险分类统计数据,包含各类风险的规则数量、处置状态、整改率等信息
   */
  async DescribeRiskCategoryStats(
    req: DescribeRiskCategoryStatsRequest,
    cb?: (error: string, rep: DescribeRiskCategoryStatsResponse) => void
  ): Promise<DescribeRiskCategoryStatsResponse> {
    return this.request("DescribeRiskCategoryStats", req, cb)
  }

  /**
   * 查询集团下所有纳管成员账号列表，支持分页、排序和多条件筛选，仅管理员可调用
   */
  async DescribeOrganMembers(
    req: DescribeOrganMembersRequest,
    cb?: (error: string, rep: DescribeOrganMembersResponse) => void
  ): Promise<DescribeOrganMembersResponse> {
    return this.request("DescribeOrganMembers", req, cb)
  }

  /**
   * 设置成员所属账户组，GroupId为空字符串表示移出账户组
   */
  async ModifyMemberGroup(
    req: ModifyMemberGroupRequest,
    cb?: (error: string, rep: ModifyMemberGroupResponse) => void
  ): Promise<ModifyMemberGroupResponse> {
    return this.request("ModifyMemberGroup", req, cb)
  }

  /**
   * 快速排序修改策略优先级
   */
  async ModifyStrategySequence(
    req: ModifyStrategySequenceRequest,
    cb?: (error: string, rep: ModifyStrategySequenceResponse) => void
  ): Promise<ModifyStrategySequenceResponse> {
    return this.request("ModifyStrategySequence", req, cb)
  }

  /**
   * 忽略策略问题
   */
  async IgnorePolicyRisk(
    req: IgnorePolicyRiskRequest,
    cb?: (error: string, rep: IgnorePolicyRiskResponse) => void
  ): Promise<IgnorePolicyRiskResponse> {
    return this.request("IgnorePolicyRisk", req, cb)
  }

  /**
   * 删除VPC ACL规则
   */
  async DeleteVpcAclRule(
    req: DeleteVpcAclRuleRequest,
    cb?: (error: string, rep: DeleteVpcAclRuleResponse) => void
  ): Promise<DeleteVpcAclRuleResponse> {
    return this.request("DeleteVpcAclRule", req, cb)
  }

  /**
   * 批量删除互联网边界ACL规则。支持一次删除多条规则。
   */
  async DeleteEdgeAclRule(
    req: DeleteEdgeAclRuleRequest,
    cb?: (error: string, rep: DeleteEdgeAclRuleResponse) => void
  ): Promise<DeleteEdgeAclRuleResponse> {
    return this.request("DeleteEdgeAclRule", req, cb)
  }

  /**
   * 查询当前账号的规则优先级生成方式。该配置为全账号级，同时作用于互联网边界、NAT 边界、VPC 边界与企业安全组四类规则组。从未配置过的账号返回默认值 auto，此时不落库；只有调用修改接口才会真正写入配置。
   */
  async DescribeAclPriorityConfig(
    req?: DescribeAclPriorityConfigRequest,
    cb?: (error: string, rep: DescribeAclPriorityConfigResponse) => void
  ): Promise<DescribeAclPriorityConfigResponse> {
    return this.request("DescribeAclPriorityConfig", req, cb)
  }

  /**
   * 查询规则组列表
   */
  async DescribeRuleGroups(
    req: DescribeRuleGroupsRequest,
    cb?: (error: string, rep: DescribeRuleGroupsResponse) => void
  ): Promise<DescribeRuleGroupsResponse> {
    return this.request("DescribeRuleGroups", req, cb)
  }

  /**
   * 调整VPC ACL规则优先级顺序
   */
  async ModifyVpcAclRuleSequence(
    req: ModifyVpcAclRuleSequenceRequest,
    cb?: (error: string, rep: ModifyVpcAclRuleSequenceResponse) => void
  ): Promise<ModifyVpcAclRuleSequenceResponse> {
    return this.request("ModifyVpcAclRuleSequence", req, cb)
  }

  /**
   * 删除规则组
   */
  async DeleteRuleGroup(
    req: DeleteRuleGroupRequest,
    cb?: (error: string, rep: DeleteRuleGroupResponse) => void
  ): Promise<DeleteRuleGroupResponse> {
    return this.request("DeleteRuleGroup", req, cb)
  }

  /**
   * 在已有规则组中添加NAT ACL规则
   */
  async CreateNatAclRule(
    req: CreateNatAclRuleRequest,
    cb?: (error: string, rep: CreateNatAclRuleResponse) => void
  ): Promise<CreateNatAclRuleResponse> {
    return this.request("CreateNatAclRule", req, cb)
  }

  /**
   * 修改一条共享地址模板的名称、描述、内容等。内容变更会同步刷新所有已下发的成员账号副本(边界防火墙场景通过 CFW 内部接口 ModifyAddressTemplate；企业安全组场景标记关联策略 rule_status=3 待用户下发时同步)。修改不允许变更 TmplType 和 Scope。
   */
  async ModifyAclTemplate(
    req: ModifyAclTemplateRequest,
    cb?: (error: string, rep: ModifyAclTemplateResponse) => void
  ): Promise<ModifyAclTemplateResponse> {
    return this.request("ModifyAclTemplate", req, cb)
  }

  /**
   * 查询规则详情（规则组管理）
   */
  async DescribeSecurityGroupRule(
    req: DescribeSecurityGroupRuleRequest,
    cb?: (error: string, rep: DescribeSecurityGroupRuleResponse) => void
  ): Promise<DescribeSecurityGroupRuleResponse> {
    return this.request("DescribeSecurityGroupRule", req, cb)
  }

  /**
   * 查询策略列表
   */
  async DescribeStrategies(
    req: DescribeStrategiesRequest,
    cb?: (error: string, rep: DescribeStrategiesResponse) => void
  ): Promise<DescribeStrategiesResponse> {
    return this.request("DescribeStrategies", req, cb)
  }

  /**
   * 查询NAT ACL规则列表
   */
  async DescribeNatAclRules(
    req: DescribeNatAclRulesRequest,
    cb?: (error: string, rep: DescribeNatAclRulesResponse) => void
  ): Promise<DescribeNatAclRulesResponse> {
    return this.request("DescribeNatAclRules", req, cb)
  }

  /**
   * 获取账户组列表，支持分页和关键词搜索
   */
  async DescribeAccountGroups(
    req: DescribeAccountGroupsRequest,
    cb?: (error: string, rep: DescribeAccountGroupsResponse) => void
  ): Promise<DescribeAccountGroupsResponse> {
    return this.request("DescribeAccountGroups", req, cb)
  }

  /**
   * 创建一个不含规则的规则组，归属产品由 Product 指定。规则组是四类防火墙产品共用的资源，落库于 fwm_rule_group 并以 product 字段区分归属；规则需另行通过 CreateSecurityGroupRule / CreateVpcAclRule / CreateNatAclRule / CreateEdgeAclRule 追加。规则组的查询/修改/删除已由 DescribeRuleGroup / DescribeRuleGroups / ModifyRuleGroup / DeleteRuleGroup 统一承载，本接口补齐创建侧，供 Terraform 等需要「建组」与「建规则」分离的资源模型使用。返回新规则组 ID（fwmrg- 前缀），初始 RuleCount 为 0。注意：创建空规则组同样计入规则组配额，且三墙（VPC/NAT/Edge）受预付费写门禁约束，企业安全组不受该门禁约束。
   */
  async CreateRuleGroup(
    req: CreateRuleGroupRequest,
    cb?: (error: string, rep: CreateRuleGroupResponse) => void
  ): Promise<CreateRuleGroupResponse> {
    return this.request("CreateRuleGroup", req, cb)
  }

  /**
   * 获取集团概览信息，包括集团名称、管理员信息、成员数量等
   */
  async DescribeOrganSummary(
    req?: DescribeOrganSummaryRequest,
    cb?: (error: string, rep: DescribeOrganSummaryResponse) => void
  ): Promise<DescribeOrganSummaryResponse> {
    return this.request("DescribeOrganSummary", req, cb)
  }

  /**
   * 向已有的互联网边界ACL规则组中添加规则。需要先创建规则组，然后通过此接口添加规则。
   */
  async CreateEdgeAclRule(
    req: CreateEdgeAclRuleRequest,
    cb?: (error: string, rep: CreateEdgeAclRuleResponse) => void
  ): Promise<CreateEdgeAclRuleResponse> {
    return this.request("CreateEdgeAclRule", req, cb)
  }

  /**
   * 修改VPC ACL规则
   */
  async ModifyVpcAclRule(
    req: ModifyVpcAclRuleRequest,
    cb?: (error: string, rep: ModifyVpcAclRuleResponse) => void
  ): Promise<ModifyVpcAclRuleResponse> {
    return this.request("ModifyVpcAclRule", req, cb)
  }

  /**
   * 创建VPC ACL规则组（VPC间防火墙规则组管理）
   */
  async CreateVpcAclRuleGroup(
    req: CreateVpcAclRuleGroupRequest,
    cb?: (error: string, rep: CreateVpcAclRuleGroupResponse) => void
  ): Promise<CreateVpcAclRuleGroupResponse> {
    return this.request("CreateVpcAclRuleGroup", req, cb)
  }

  /**
   * 查询策略详情
   */
  async DescribeStrategy(
    req: DescribeStrategyRequest,
    cb?: (error: string, rep: DescribeStrategyResponse) => void
  ): Promise<DescribeStrategyResponse> {
    return this.request("DescribeStrategy", req, cb)
  }

  /**
   * 取消忽略策略风险
   */
  async CancelIgnorePolicyRisk(
    req: CancelIgnorePolicyRiskRequest,
    cb?: (error: string, rep: CancelIgnorePolicyRiskResponse) => void
  ): Promise<CancelIgnorePolicyRiskResponse> {
    return this.request("CancelIgnorePolicyRisk", req, cb)
  }

  /**
   * 查询指定规则组下的互联网边界ACL规则列表。支持分页和多种过滤条件。
   */
  async DescribeEdgeAclRules(
    req: DescribeEdgeAclRulesRequest,
    cb?: (error: string, rep: DescribeEdgeAclRulesResponse) => void
  ): Promise<DescribeEdgeAclRulesResponse> {
    return this.request("DescribeEdgeAclRules", req, cb)
  }

  /**
   * 设置成员账号的云防火墙纳管状态
   */
  async ModifyCfwManaged(
    req: ModifyCfwManagedRequest,
    cb?: (error: string, rep: ModifyCfwManagedResponse) => void
  ): Promise<ModifyCfwManagedResponse> {
    return this.request("ModifyCfwManaged", req, cb)
  }

  /**
   * 创建规则组（规则组管理）
   */
  async CreateSecurityGroupRuleGroup(
    req: CreateSecurityGroupRuleGroupRequest,
    cb?: (error: string, rep: CreateSecurityGroupRuleGroupResponse) => void
  ): Promise<CreateSecurityGroupRuleGroupResponse> {
    return this.request("CreateSecurityGroupRuleGroup", req, cb)
  }

  /**
   * 设置集团成员的云防火墙共享角色（sharer/user/none）。共享者全集团唯一；共享者→使用者禁止直接变更，需先将角色改为 none；设为使用者时必须指定共享者 SharerAppId。仅管理员可操作。
   */
  async ModifyCfwShareRole(
    req: ModifyCfwShareRoleRequest,
    cb?: (error: string, rep: ModifyCfwShareRoleResponse) => void
  ): Promise<ModifyCfwShareRoleResponse> {
    return this.request("ModifyCfwShareRole", req, cb)
  }

  /**
   * 创建互联网边界ACL规则组，支持同时创建多条规则。Product 必须为 cfw_edge_acl。规则支持 IP、域名、参数模板、实例、标签等多种源/目标类型。
   */
  async CreateEdgeAclRuleGroup(
    req: CreateEdgeAclRuleGroupRequest,
    cb?: (error: string, rep: CreateEdgeAclRuleGroupResponse) => void
  ): Promise<CreateEdgeAclRuleGroupResponse> {
    return this.request("CreateEdgeAclRuleGroup", req, cb)
  }

  /**
   * 创建一条共享地址模板。集团场景下由管理员创建，成功后模板持有于 admin_appid；创建时会同步在所有已开通 CFW 能力的成员账号(CfwCapable=1)上创建 CFW 副本用于规则引用；任一成员副本创建失败将回滚整个创建流程。类型受 Scope 约束：企业安全组(Scope=2)不支持域名模板(TmplType=5)。返回新模板 ID(fwmipt-/fwmdnt-/fwmpt- 前缀)。
   */
  async CreateAclTemplate(
    req: CreateAclTemplateRequest,
    cb?: (error: string, rep: CreateAclTemplateResponse) => void
  ): Promise<CreateAclTemplateResponse> {
    return this.request("CreateAclTemplate", req, cb)
  }

  /**
   * 修改互联网边界ACL规则。Rule 参数中必须包含 RuleId 用于指定要修改的规则。
   */
  async ModifyEdgeAclRule(
    req: ModifyEdgeAclRuleRequest,
    cb?: (error: string, rep: ModifyEdgeAclRuleResponse) => void
  ): Promise<ModifyEdgeAclRuleResponse> {
    return this.request("ModifyEdgeAclRule", req, cb)
  }

  /**
   * 删除规则（规则组管理）
   */
  async DeleteSecurityGroupRule(
    req: DeleteSecurityGroupRuleRequest,
    cb?: (error: string, rep: DeleteSecurityGroupRuleResponse) => void
  ): Promise<DeleteSecurityGroupRuleResponse> {
    return this.request("DeleteSecurityGroupRule", req, cb)
  }

  /**
   * 下发策略
   */
  async DispatchStrategy(
    req: DispatchStrategyRequest,
    cb?: (error: string, rep: DispatchStrategyResponse) => void
  ): Promise<DispatchStrategyResponse> {
    return this.request("DispatchStrategy", req, cb)
  }

  /**
   * 修改NAT ACL规则
   */
  async ModifyNatAclRule(
    req: ModifyNatAclRuleRequest,
    cb?: (error: string, rep: ModifyNatAclRuleResponse) => void
  ): Promise<ModifyNatAclRuleResponse> {
    return this.request("ModifyNatAclRule", req, cb)
  }
}
