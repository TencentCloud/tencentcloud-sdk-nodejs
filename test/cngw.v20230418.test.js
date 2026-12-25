
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.cngw.v20230418.Client({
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
describe("cngw.v20230418.test.js", function () {

it("cngw.v20230418.DeleteCloudNativeAPIGatewayConsumer", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayAIQuota", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayAIQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWLLMModelAPIIPRestriction", async function () {
    try {
       const data = await client.DescribeAIGWLLMModelAPIIPRestriction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayLLMCache", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayLLMCache({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWCustomGuardrailBindableResources", async function () {
    try {
       const data = await client.DescribeAIGWCustomGuardrailBindableResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMCacheList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMCacheList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RollbackCloudNativeAPIGatewayMCPToolVersion", async function () {
    try {
       const data = await client.RollbackCloudNativeAPIGatewayMCPToolVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayLLMModelAPI", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayLLMModelAPI({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPServerACL", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPServerACL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CheckCloudNativeAPIGatewayMCPToolVersionExist", async function () {
    try {
       const data = await client.CheckCloudNativeAPIGatewayMCPToolVersionExist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayCertificate", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayCertificate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPServerStatus", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPServerStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMModelService", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayMCPToolGroup", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayAIQuotaList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayAIQuotaList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateAIGWCustomGuardrailPolicy", async function () {
    try {
       const data = await client.CreateAIGWCustomGuardrailPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWCustomGuardrailCapabilities", async function () {
    try {
       const data = await client.DescribeAIGWCustomGuardrailCapabilities({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CheckCloudNativeAPIGatewayAIQuotaConflict", async function () {
    try {
       const data = await client.CheckCloudNativeAPIGatewayAIQuotaConflict({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayLLMModelPrice", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayLLMModelPrice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.UpdateCloudNativeAPIGatewayMCPTools", async function () {
    try {
       const data = await client.UpdateCloudNativeAPIGatewayMCPTools({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddCloudNativeAPIGatewayAuthResourceToConsumerGroup", async function () {
    try {
       const data = await client.AddCloudNativeAPIGatewayAuthResourceToConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWLLMModelBillingCatalogs", async function () {
    try {
       const data = await client.DescribeAIGWLLMModelBillingCatalogs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayCertificate", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayCertificate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWCustomGuardrailPolicy", async function () {
    try {
       const data = await client.DescribeAIGWCustomGuardrailPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.BindCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.BindCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayMCPRoute", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayMCPRoute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayConsumerList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayConsumerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteAIGWCustomGuardrailPolicy", async function () {
    try {
       const data = await client.DeleteAIGWCustomGuardrailPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMModelAPI", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMModelAPI({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayLLMModelPrice", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayLLMModelPrice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyAIGWMAG", async function () {
    try {
       const data = await client.ModifyAIGWMAG({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMParamRewritesV2", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMParamRewritesV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayConsumerGroup", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayLLMModelAPIBindModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolACLList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolACLList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayLLMModelService", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayLLMModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPServer", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMCache", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMCache({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteAIGWLLMCustomModel", async function () {
    try {
       const data = await client.DeleteAIGWLLMCustomModel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMModelAPIs", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMModelAPIs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayCertificate", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayCertificate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPRouteList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPRouteList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateAIGWLLMAutoRouteRecommendation", async function () {
    try {
       const data = await client.CreateAIGWLLMAutoRouteRecommendation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPServer", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayLLMModelAPIBindModelService", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayLLMModelAPIBindModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPServerList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPServerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayLLMModelAPI", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayLLMModelAPI({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayAIServiceSource", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayAIServiceSource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGateway", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGateway({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayMCPToolGroup", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayIPRestriction", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayIPRestriction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolGroupToolList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolGroupToolList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolVersionList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolVersionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPTool", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPTool({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMModelPriceList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMModelPriceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWMAGList", async function () {
    try {
       const data = await client.DescribeAIGWMAGList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMModelServices", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMModelServices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayConsumerGroup", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayAIServiceSourceList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayAIServiceSourceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayAIQuota", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayAIQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayMCPToolVersion", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayMCPToolVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPRouteStatus", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPRouteStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayMCPServer", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayMCPServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup", async function () {
    try {
       const data = await client.RemoveCloudNativeAPIGatewayToolsFromMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayAIServiceSource", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayAIServiceSource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolVersion", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayLLMModelAPI", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayLLMModelAPI({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayCertificates", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayCertificates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPToolACL", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPToolACL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayLLMModelPrice", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayLLMModelPrice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ApplyCloudNativeAPIGatewayLLMCache", async function () {
    try {
       const data = await client.ApplyCloudNativeAPIGatewayLLMCache({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayAIServiceSource", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayAIServiceSource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveCloudNativeAPIGatewayConsumerInGroup", async function () {
    try {
       const data = await client.RemoveCloudNativeAPIGatewayConsumerInGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWCustomGuardrailPolicyList", async function () {
    try {
       const data = await client.DescribeAIGWCustomGuardrailPolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateAIGWMAG", async function () {
    try {
       const data = await client.CreateAIGWMAG({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPServerAuth", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPServerAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayConsumerGroup", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayIPRestriction", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayIPRestriction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayMCPRoute", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayMCPRoute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWConsumerGroupAIQuotaAllocation", async function () {
    try {
       const data = await client.DescribeAIGWConsumerGroupAIQuotaAllocation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolGroup", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddCloudNativeAPIGatewayConsumerInGroup", async function () {
    try {
       const data = await client.AddCloudNativeAPIGatewayConsumerInGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPTool", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPTool({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGateway", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGateway({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewaySecretKeyValue", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewaySecretKeyValue({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayLLMParamRewritesV2", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayLLMParamRewritesV2({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayAIQuota", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayAIQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayLLMModelService", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayLLMModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayLLMModelService", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayLLMModelService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CheckCloudNativeAPIGatewayMCPRouteMatch", async function () {
    try {
       const data = await client.CheckCloudNativeAPIGatewayMCPRouteMatch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyAIGWLLMModelAPIIPRestriction", async function () {
    try {
       const data = await client.ModifyAIGWLLMModelAPIIPRestriction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayConsumer", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPRoute", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPRoute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CompareCloudNativeAPIGatewayMCPToolVersion", async function () {
    try {
       const data = await client.CompareCloudNativeAPIGatewayMCPToolVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddAIGWConsumerAuthToResource", async function () {
    try {
       const data = await client.AddAIGWConsumerAuthToResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPServerACL", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPServerACL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWCustomGuardrailHits", async function () {
    try {
       const data = await client.DescribeAIGWCustomGuardrailHits({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveCloudNativeAPIGatewayConsumerGroupAuth", async function () {
    try {
       const data = await client.RemoveCloudNativeAPIGatewayConsumerGroupAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayMCPTool", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayMCPTool({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayConsumerGroupList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayConsumerGroupList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWConsumerGroupAIQuotaList", async function () {
    try {
       const data = await client.DescribeAIGWConsumerGroupAIQuotaList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveAIGWConsumerAuthFromResource", async function () {
    try {
       const data = await client.RemoveAIGWConsumerAuthFromResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPToolStatus", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPToolStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.UnbindCloudNativeAPIGatewaySecretKey", async function () {
    try {
       const data = await client.UnbindCloudNativeAPIGatewaySecretKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ExportAIGWCustomGuardrailHits", async function () {
    try {
       const data = await client.ExportAIGWCustomGuardrailHits({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewaySecretKeyList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewaySecretKeyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGateway", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGateway({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolImportTask", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolImportTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayConsumer", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCNGWServicesWithRoutes", async function () {
    try {
       const data = await client.DescribeCNGWServicesWithRoutes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayMCPToolsFromFile", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayMCPToolsFromFile({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteAIGWMAG", async function () {
    try {
       const data = await client.DeleteAIGWMAG({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateOrModifyCloudNativeAPIGatewayIPRestriction", async function () {
    try {
       const data = await client.CreateOrModifyCloudNativeAPIGatewayIPRestriction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveAIGWAuthResourceFromConsumer", async function () {
    try {
       const data = await client.RemoveAIGWAuthResourceFromConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMCacheOverview", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMCacheOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup", async function () {
    try {
       const data = await client.RemoveCloudNativeAPIGatewayAuthResourceFromConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddAIGWAuthResourceToConsumer", async function () {
    try {
       const data = await client.AddAIGWAuthResourceToConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyAIGWCustomGuardrailPolicy", async function () {
    try {
       const data = await client.ModifyAIGWCustomGuardrailPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPToolGroup", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddCloudNativeAPIGatewayToolsToMCPToolGroup", async function () {
    try {
       const data = await client.AddCloudNativeAPIGatewayToolsToMCPToolGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayMCPTool", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayMCPTool({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGateway", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGateway({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.ModifyCloudNativeAPIGatewayMCPServerAuth", async function () {
    try {
       const data = await client.ModifyCloudNativeAPIGatewayMCPServerAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayMCPServer", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayMCPServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayLLMTokenUsageList", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayLLMTokenUsageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeAIGWMAG", async function () {
    try {
       const data = await client.DescribeAIGWMAG({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayConsumer", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.AddCloudNativeAPIGatewayConsumerGroupAuth", async function () {
    try {
       const data = await client.AddCloudNativeAPIGatewayConsumerGroupAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.CreateCloudNativeAPIGatewayAIQuota", async function () {
    try {
       const data = await client.CreateCloudNativeAPIGatewayAIQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DescribeCloudNativeAPIGatewayCertificateDetails", async function () {
    try {
       const data = await client.DescribeCloudNativeAPIGatewayCertificateDetails({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cngw.v20230418.DeleteCloudNativeAPIGatewayConsumerGroup", async function () {
    try {
       const data = await client.DeleteCloudNativeAPIGatewayConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
