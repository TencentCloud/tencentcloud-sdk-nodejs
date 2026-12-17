
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.waf.v20180125.Client({
  credential: {
    secretId: process.env.secretId,
    secretKey: process.env.secretKey,
  },
  region: "ap-shanghai",
  profile: {
    signMethod: "TC3-HMAC-SHA256",
    httpProfile: {
      reqMethod: "POST",
      reqTimeout: 30,
      endpoint: "cvm.ap-shanghai.tencentcloudapi.com",
    },
  },
})
describe("waf.v20180125.test.js", function () {

it("waf.v20180125.ModifyAntiFakeUrlStatus", async function () {
    try {
       const data = await client.ModifyAntiFakeUrlStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAttackType", async function () {
    try {
       const data = await client.DescribeAttackType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteBatchCustomRule", async function () {
    try {
       const data = await client.DeleteBatchCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMContentRule", async function () {
    try {
       const data = await client.ModifyLLMContentRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePeakPoints", async function () {
    try {
       const data = await client.DescribePeakPoints({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMWafDLPRules", async function () {
    try {
       const data = await client.DescribeLLMWafDLPRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateAndUpdateBatchCCRule", async function () {
    try {
       const data = await client.CreateAndUpdateBatchCCRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainDetailsClb", async function () {
    try {
       const data = await client.DescribeDomainDetailsClb({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeExports", async function () {
    try {
       const data = await client.DescribeExports({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBatchCustomRule", async function () {
    try {
       const data = await client.ModifyBatchCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddAntiInfoLeakRules", async function () {
    try {
       const data = await client.AddAntiInfoLeakRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAccessIndex", async function () {
    try {
       const data = await client.DescribeAccessIndex({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMWafProtectRules", async function () {
    try {
       const data = await client.DescribeLLMWafProtectRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GetAttackTotalCount", async function () {
    try {
       const data = await client.GetAttackTotalCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ImportIpAccessControl", async function () {
    try {
       const data = await client.ImportIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddCustomWhiteRule", async function () {
    try {
       const data = await client.AddCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMStatus", async function () {
    try {
       const data = await client.ModifyLLMStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteIpAccessControl", async function () {
    try {
       const data = await client.DeleteIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteOwaspWhiteRule", async function () {
    try {
       const data = await client.DeleteOwaspWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyUserSignatureRule", async function () {
    try {
       const data = await client.ModifyUserSignatureRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspRuleTypeLevel", async function () {
    try {
       const data = await client.ModifyOwaspRuleTypeLevel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAreaBanAreas", async function () {
    try {
       const data = await client.DescribeAreaBanAreas({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyCustomRule", async function () {
    try {
       const data = await client.ModifyCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.QueryClientMsg", async function () {
    try {
       const data = await client.QueryClientMsg({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyHostFlowMode", async function () {
    try {
       const data = await client.ModifyHostFlowMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyInstanceQpsLimit", async function () {
    try {
       const data = await client.ModifyInstanceQpsLimit({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMWafToolCallRule", async function () {
    try {
       const data = await client.ModifyLLMWafToolCallRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiListVersionTwo", async function () {
    try {
       const data = await client.DescribeApiListVersionTwo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeSpartaProtectionInfo", async function () {
    try {
       const data = await client.DescribeSpartaProtectionInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAutoDenyIP", async function () {
    try {
       const data = await client.DescribeAutoDenyIP({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteCustomWhiteRule", async function () {
    try {
       const data = await client.DeleteCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GetAttackDownloadRecords", async function () {
    try {
       const data = await client.GetAttackDownloadRecords({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiDetail", async function () {
    try {
       const data = await client.DescribeApiDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeScanIp", async function () {
    try {
       const data = await client.DescribeScanIp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiAggregateTopN", async function () {
    try {
       const data = await client.DescribeApiAggregateTopN({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UploadSkillSecScan", async function () {
    try {
       const data = await client.UploadSkillSecScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteOwaspRuleStatus", async function () {
    try {
       const data = await client.DeleteOwaspRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreatePostCKafkaFlow", async function () {
    try {
       const data = await client.CreatePostCKafkaFlow({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteCustomRule", async function () {
    try {
       const data = await client.DeleteCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddLLMSdkAccess", async function () {
    try {
       const data = await client.AddLLMSdkAccess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddBypassAllRule", async function () {
    try {
       const data = await client.AddBypassAllRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAntiFakeUrl", async function () {
    try {
       const data = await client.ModifyAntiFakeUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifySpartaProtection", async function () {
    try {
       const data = await client.ModifySpartaProtection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyInstanceElasticMode", async function () {
    try {
       const data = await client.ModifyInstanceElasticMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeTopics", async function () {
    try {
       const data = await client.DescribeTopics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyWafAutoDenyRules", async function () {
    try {
       const data = await client.ModifyWafAutoDenyRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyObjects", async function () {
    try {
       const data = await client.ModifyObjects({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserDomainInfo", async function () {
    try {
       const data = await client.DescribeUserDomainInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteCCRule", async function () {
    try {
       const data = await client.DeleteCCRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteProtectGroupDomain", async function () {
    try {
       const data = await client.DeleteProtectGroupDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAntiInfoLeakageRules", async function () {
    try {
       const data = await client.DescribeAntiInfoLeakageRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.SearchAccessLog", async function () {
    try {
       const data = await client.SearchAccessLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBatchCustomWhiteRule", async function () {
    try {
       const data = await client.ModifyBatchCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeWafThreatenIntelligence", async function () {
    try {
       const data = await client.DescribeWafThreatenIntelligence({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddBlockPage", async function () {
    try {
       const data = await client.AddBlockPage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.RemoveBypassAllRule", async function () {
    try {
       const data = await client.RemoveBypassAllRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBotSceneUCBRule", async function () {
    try {
       const data = await client.DescribeBotSceneUCBRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeIpHitItems", async function () {
    try {
       const data = await client.DescribeIpHitItems({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyApiAnalyzeStatus", async function () {
    try {
       const data = await client.ModifyApiAnalyzeStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateExport", async function () {
    try {
       const data = await client.CreateExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeHistogram", async function () {
    try {
       const data = await client.DescribeHistogram({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeWebshellStatus", async function () {
    try {
       const data = await client.DescribeWebshellStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GenerateDealsAndPayNew", async function () {
    try {
       const data = await client.GenerateDealsAndPayNew({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteAntiInfoLeakRule", async function () {
    try {
       const data = await client.DeleteAntiInfoLeakRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateOwaspWhiteRule", async function () {
    try {
       const data = await client.CreateOwaspWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAreaBanAreas", async function () {
    try {
       const data = await client.ModifyAreaBanAreas({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspRuleStatus", async function () {
    try {
       const data = await client.ModifyOwaspRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteBlockPage", async function () {
    try {
       const data = await client.DeleteBlockPage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyIpAccessControl", async function () {
    try {
       const data = await client.ModifyIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAreaBanSupportAreas", async function () {
    try {
       const data = await client.DescribeAreaBanSupportAreas({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyInstanceAttackLogPost", async function () {
    try {
       const data = await client.ModifyInstanceAttackLogPost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeRuleLimit", async function () {
    try {
       const data = await client.DescribeRuleLimit({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteResponsePage", async function () {
    try {
       const data = await client.DeleteResponsePage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiSecEventDetail", async function () {
    try {
       const data = await client.DescribeApiSecEventDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomains", async function () {
    try {
       const data = await client.DescribeDomains({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyHostStatus", async function () {
    try {
       const data = await client.ModifyHostStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyCustomWhiteRule", async function () {
    try {
       const data = await client.ModifyCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddBatchCustomWhiteRule", async function () {
    try {
       const data = await client.AddBatchCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBotSceneUCBRule", async function () {
    try {
       const data = await client.ModifyBotSceneUCBRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMSdkAccess", async function () {
    try {
       const data = await client.DescribeLLMSdkAccess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainDetailsSaas", async function () {
    try {
       const data = await client.DescribeDomainDetailsSaas({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteBatchCustomWhiteRule", async function () {
    try {
       const data = await client.DeleteBatchCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpsertIpAccessControl", async function () {
    try {
       const data = await client.UpsertIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreatePostCLSFlow", async function () {
    try {
       const data = await client.CreatePostCLSFlow({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GetAttackHistogram", async function () {
    try {
       const data = await client.GetAttackHistogram({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAntiInfoLeakRuleStatus", async function () {
    try {
       const data = await client.ModifyAntiInfoLeakRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyDomainsCLSStatus", async function () {
    try {
       const data = await client.ModifyDomainsCLSStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserSignatureRuleV2", async function () {
    try {
       const data = await client.DescribeUserSignatureRuleV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePostCKafkaFlows", async function () {
    try {
       const data = await client.DescribePostCKafkaFlows({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeVipInfo", async function () {
    try {
       const data = await client.DescribeVipInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.EnableRateLimitsV2", async function () {
    try {
       const data = await client.EnableRateLimitsV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteBatchIpAccessControl", async function () {
    try {
       const data = await client.DeleteBatchIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteHost", async function () {
    try {
       const data = await client.DeleteHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAccessFastAnalysis", async function () {
    try {
       const data = await client.DescribeAccessFastAnalysis({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateAreaBanRule", async function () {
    try {
       const data = await client.CreateAreaBanRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyInstanceRenewFlag", async function () {
    try {
       const data = await client.ModifyInstanceRenewFlag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.EnableClientMsg", async function () {
    try {
       const data = await client.EnableClientMsg({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DestroyPostCKafkaFlow", async function () {
    try {
       const data = await client.DestroyPostCKafkaFlow({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCertificateVerifyResult", async function () {
    try {
       const data = await client.DescribeCertificateVerifyResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteIpAccessControlV2", async function () {
    try {
       const data = await client.DeleteIpAccessControlV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.SwitchElasticMode", async function () {
    try {
       const data = await client.SwitchElasticMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteLLMKeywordLibrary", async function () {
    try {
       const data = await client.DeleteLLMKeywordLibrary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCCRule", async function () {
    try {
       const data = await client.DescribeCCRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMKeywordLibrary", async function () {
    try {
       const data = await client.ModifyLLMKeywordLibrary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLogHistogram", async function () {
    try {
       const data = await client.DescribeLogHistogram({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBatchCustomRuleList", async function () {
    try {
       const data = await client.DescribeBatchCustomRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePeakValue", async function () {
    try {
       const data = await client.DescribePeakValue({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiSecSensitiveRuleList", async function () {
    try {
       const data = await client.DescribeApiSecSensitiveRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddResponsePage", async function () {
    try {
       const data = await client.AddResponsePage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeOwaspRuleTypes", async function () {
    try {
       const data = await client.DescribeOwaspRuleTypes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspDomainUpdateStatus", async function () {
    try {
       const data = await client.ModifyOwaspDomainUpdateStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteAttackDownloadRecord", async function () {
    try {
       const data = await client.DeleteAttackDownloadRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMWafProtectRule", async function () {
    try {
       const data = await client.ModifyLLMWafProtectRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddAreaBanAreas", async function () {
    try {
       const data = await client.AddAreaBanAreas({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAttackOverview", async function () {
    try {
       const data = await client.DescribeAttackOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GetOrganizationRole", async function () {
    try {
       const data = await client.GetOrganizationRole({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeObjects", async function () {
    try {
       const data = await client.DescribeObjects({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspRuleTypeAction", async function () {
    try {
       const data = await client.ModifyOwaspRuleTypeAction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspWhiteRule", async function () {
    try {
       const data = await client.ModifyOwaspWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeApiSecEventList", async function () {
    try {
       const data = await client.DescribeApiSecEventList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeHosts", async function () {
    try {
       const data = await client.DescribeHosts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddSpartaProtection", async function () {
    try {
       const data = await client.AddSpartaProtection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBatchCustomRuleStatus", async function () {
    try {
       const data = await client.ModifyBatchCustomRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePolicyStatus", async function () {
    try {
       const data = await client.DescribePolicyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ExportLLMKeywordLib", async function () {
    try {
       const data = await client.ExportLLMKeywordLib({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBotSceneList", async function () {
    try {
       const data = await client.DescribeBotSceneList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeTopAttackDomain", async function () {
    try {
       const data = await client.DescribeTopAttackDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBotSceneStatus", async function () {
    try {
       const data = await client.ModifyBotSceneStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyWafThreatenIntelligence", async function () {
    try {
       const data = await client.ModifyWafThreatenIntelligence({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyHost", async function () {
    try {
       const data = await client.ModifyHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBatchIpAccessControl", async function () {
    try {
       const data = await client.ModifyBatchIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserSignatureClass", async function () {
    try {
       const data = await client.DescribeUserSignatureClass({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBotStatus", async function () {
    try {
       const data = await client.ModifyBotStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddBatchCustomRule", async function () {
    try {
       const data = await client.AddBatchCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyProtectionStatus", async function () {
    try {
       const data = await client.ModifyProtectionStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeProtectGroup", async function () {
    try {
       const data = await client.DescribeProtectGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCiphersDetail", async function () {
    try {
       const data = await client.DescribeCiphersDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeOwaspWhiteRules", async function () {
    try {
       const data = await client.DescribeOwaspWhiteRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteLLMContentRule", async function () {
    try {
       const data = await client.DeleteLLMContentRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAreaBanStatus", async function () {
    try {
       const data = await client.ModifyAreaBanStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMKeywordLibrary", async function () {
    try {
       const data = await client.DescribeLLMKeywordLibrary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAntiFakeRules", async function () {
    try {
       const data = await client.DescribeAntiFakeRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeFindDomainList", async function () {
    try {
       const data = await client.DescribeFindDomainList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePostCLSFlows", async function () {
    try {
       const data = await client.DescribePostCLSFlows({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMHourBillDetail", async function () {
    try {
       const data = await client.DescribeLLMHourBillDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAccessHistogram", async function () {
    try {
       const data = await client.DescribeAccessHistogram({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAfterPayInstances", async function () {
    try {
       const data = await client.DescribeAfterPayInstances({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateBatchIpAccessControl", async function () {
    try {
       const data = await client.CreateBatchIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMContentRuleList", async function () {
    try {
       const data = await client.DescribeLLMContentRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeTlsVersion", async function () {
    try {
       const data = await client.DescribeTlsVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAntiInfoLeakRules", async function () {
    try {
       const data = await client.ModifyAntiInfoLeakRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateIpAccessControl", async function () {
    try {
       const data = await client.CreateIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddAntiFakeUrl", async function () {
    try {
       const data = await client.AddAntiFakeUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeFlowTrend", async function () {
    try {
       const data = await client.DescribeFlowTrend({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeProtectionModes", async function () {
    try {
       const data = await client.DescribeProtectionModes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeQClawContentSecCheck", async function () {
    try {
       const data = await client.DescribeQClawContentSecCheck({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateRateLimitV2", async function () {
    try {
       const data = await client.CreateRateLimitV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserClbWafRegions", async function () {
    try {
       const data = await client.DescribeUserClbWafRegions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateDeals", async function () {
    try {
       const data = await client.CreateDeals({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyDomainWhiteRule", async function () {
    try {
       const data = await client.ModifyDomainWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyCustomRuleStatus", async function () {
    try {
       const data = await client.ModifyCustomRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteAttackWhiteRule", async function () {
    try {
       const data = await client.DeleteAttackWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateProtectGroup", async function () {
    try {
       const data = await client.CreateProtectGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpsertCCRule", async function () {
    try {
       const data = await client.UpsertCCRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeIpAccessControl", async function () {
    try {
       const data = await client.DescribeIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBotSceneOverview", async function () {
    try {
       const data = await client.DescribeBotSceneOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddAttackWhiteRule", async function () {
    try {
       const data = await client.AddAttackWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCustomRuleList", async function () {
    try {
       const data = await client.DescribeCustomRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainCountInfo", async function () {
    try {
       const data = await client.DescribeDomainCountInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.SearchLog", async function () {
    try {
       const data = await client.SearchLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpdateProtectionModes", async function () {
    try {
       const data = await client.UpdateProtectionModes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyProtectionLevel", async function () {
    try {
       const data = await client.ModifyProtectionLevel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteSpartaProtection", async function () {
    try {
       const data = await client.DeleteSpartaProtection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.SwitchDomainRules", async function () {
    try {
       const data = await client.SwitchDomainRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpsertCCAutoStatus", async function () {
    try {
       const data = await client.UpsertCCAutoStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.QueryBypassAllStatus", async function () {
    try {
       const data = await client.QueryBypassAllStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyOwaspRuleTypeStatus", async function () {
    try {
       const data = await client.ModifyOwaspRuleTypeStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DestroyPostCLSFlow", async function () {
    try {
       const data = await client.DestroyPostCLSFlow({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBatchIpAccessControl", async function () {
    try {
       const data = await client.DescribeBatchIpAccessControl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMWafToolCallRules", async function () {
    try {
       const data = await client.DescribeLLMWafToolCallRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeWafAutoDenyRules", async function () {
    try {
       const data = await client.DescribeWafAutoDenyRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeSkillSecScanResult", async function () {
    try {
       const data = await client.DescribeSkillSecScanResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeOwaspRules", async function () {
    try {
       const data = await client.DescribeOwaspRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifySpartaProtectionMode", async function () {
    try {
       const data = await client.ModifySpartaProtectionMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteSession", async function () {
    try {
       const data = await client.DeleteSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainWhiteRules", async function () {
    try {
       const data = await client.DescribeDomainWhiteRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMSdkAccess", async function () {
    try {
       const data = await client.ModifyLLMSdkAccess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyWebshellStatus", async function () {
    try {
       const data = await client.ModifyWebshellStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCustomPageRule", async function () {
    try {
       const data = await client.DescribeCustomPageRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteLLMSdkAccess", async function () {
    try {
       const data = await client.DeleteLLMSdkAccess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteExport", async function () {
    try {
       const data = await client.DeleteExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCustomWhiteRule", async function () {
    try {
       const data = await client.DescribeCustomWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeHost", async function () {
    try {
       const data = await client.DescribeHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GenerateLLMSecAnswer", async function () {
    try {
       const data = await client.GenerateLLMSecAnswer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyUserSignatureRuleV2", async function () {
    try {
       const data = await client.ModifyUserSignatureRuleV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAccessExports", async function () {
    try {
       const data = await client.DescribeAccessExports({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeHostLimit", async function () {
    try {
       const data = await client.DescribeHostLimit({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.GetInstanceQpsLimit", async function () {
    try {
       const data = await client.GetInstanceQpsLimit({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAreaBanRule", async function () {
    try {
       const data = await client.DescribeAreaBanRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteAccessExport", async function () {
    try {
       const data = await client.DeleteAccessExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBatchCustomWhiteRules", async function () {
    try {
       const data = await client.DescribeBatchCustomWhiteRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteDomainWhiteRules", async function () {
    try {
       const data = await client.DeleteDomainWhiteRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainVerifyResult", async function () {
    try {
       const data = await client.DescribeDomainVerifyResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMContentRuleStatus", async function () {
    try {
       const data = await client.ModifyLLMContentRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAttackWhiteRule", async function () {
    try {
       const data = await client.ModifyAttackWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateAccessExport", async function () {
    try {
       const data = await client.CreateAccessExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.SearchAttackLog", async function () {
    try {
       const data = await client.SearchAttackLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeInstances", async function () {
    try {
       const data = await client.DescribeInstances({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteProtectGroup", async function () {
    try {
       const data = await client.DeleteProtectGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddCustomRule", async function () {
    try {
       const data = await client.AddCustomRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserLevel", async function () {
    try {
       const data = await client.DescribeUserLevel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyGenerateDeals", async function () {
    try {
       const data = await client.ModifyGenerateDeals({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyInstanceName", async function () {
    try {
       const data = await client.ModifyInstanceName({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyModuleStatus", async function () {
    try {
       const data = await client.ModifyModuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeLLMContentSecCheck", async function () {
    try {
       const data = await client.DescribeLLMContentSecCheck({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserCdcClbWafRegions", async function () {
    try {
       const data = await client.DescribeUserCdcClbWafRegions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyAreaBanRule", async function () {
    try {
       const data = await client.ModifyAreaBanRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteRateLimitsV2", async function () {
    try {
       const data = await client.DeleteRateLimitsV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeWafAutoDenyStatus", async function () {
    try {
       const data = await client.DescribeWafAutoDenyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeSession", async function () {
    try {
       const data = await client.DescribeSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpdateRateLimitV2", async function () {
    try {
       const data = await client.UpdateRateLimitV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyCustomWhiteRuleStatus", async function () {
    try {
       const data = await client.ModifyCustomWhiteRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeBotIdRule", async function () {
    try {
       const data = await client.DescribeBotIdRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.PostAttackDownloadTask", async function () {
    try {
       const data = await client.PostAttackDownloadTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribePorts", async function () {
    try {
       const data = await client.DescribePorts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyProtectGroup", async function () {
    try {
       const data = await client.ModifyProtectGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyHostMode", async function () {
    try {
       const data = await client.ModifyHostMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyDomainPostAction", async function () {
    try {
       const data = await client.ModifyDomainPostAction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeModuleStatus", async function () {
    try {
       const data = await client.DescribeModuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyLLMWafDLPRule", async function () {
    try {
       const data = await client.ModifyLLMWafDLPRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyObject", async function () {
    try {
       const data = await client.ModifyObject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteAntiFakeUrl", async function () {
    try {
       const data = await client.DeleteAntiFakeUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCCRuleList", async function () {
    try {
       const data = await client.DescribeCCRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCustomPage", async function () {
    try {
       const data = await client.DescribeCustomPage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.CreateHost", async function () {
    try {
       const data = await client.CreateHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DeleteBotSceneUCBRule", async function () {
    try {
       const data = await client.DeleteBotSceneUCBRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.UpsertSession", async function () {
    try {
       const data = await client.UpsertSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyApiSecSensitiveRule", async function () {
    try {
       const data = await client.ModifyApiSecSensitiveRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeCCAutoStatus", async function () {
    try {
       const data = await client.DescribeCCAutoStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeUserSignatureRule", async function () {
    try {
       const data = await client.DescribeUserSignatureRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.BatchOperateUserSignatureRules", async function () {
    try {
       const data = await client.BatchOperateUserSignatureRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.FreshAntiFakeUrl", async function () {
    try {
       const data = await client.FreshAntiFakeUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeDomainRules", async function () {
    try {
       const data = await client.DescribeDomainRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyApiSecEventChange", async function () {
    try {
       const data = await client.ModifyApiSecEventChange({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.RefreshAccessCheckResult", async function () {
    try {
       const data = await client.RefreshAccessCheckResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeRateLimitsV2", async function () {
    try {
       const data = await client.DescribeRateLimitsV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyUserSignatureClass", async function () {
    try {
       const data = await client.ModifyUserSignatureClass({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.AddDomainWhiteRule", async function () {
    try {
       const data = await client.AddDomainWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyDomainIpv6Status", async function () {
    try {
       const data = await client.ModifyDomainIpv6Status({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBatchCustomWhiteRuleStatus", async function () {
    try {
       const data = await client.ModifyBatchCustomWhiteRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.DescribeAttackWhiteRule", async function () {
    try {
       const data = await client.DescribeAttackWhiteRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyUserLevel", async function () {
    try {
       const data = await client.ModifyUserLevel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("waf.v20180125.ModifyBotIdRule", async function () {
    try {
       const data = await client.ModifyBotIdRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
