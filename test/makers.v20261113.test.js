
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.makers.v20261113.Client({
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
describe("makers.v20261113.test.js", function () {

it("makers.v20261113.CreateZoneCustomDomain", async function () {
    try {
       const data = await client.CreateZoneCustomDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteKVNamespace", async function () {
    try {
       const data = await client.DeleteKVNamespace({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDatabaseObjects", async function () {
    try {
       const data = await client.DescribeDatabaseObjects({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeTimingL7StatusCategoryData", async function () {
    try {
       const data = await client.DescribeTimingL7StatusCategoryData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeTimingFunctionRequestCountData", async function () {
    try {
       const data = await client.DescribeTimingFunctionRequestCountData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDeployments", async function () {
    try {
       const data = await client.DescribeDeployments({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeEventSubscriptions", async function () {
    try {
       const data = await client.DescribeEventSubscriptions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeKVBindings", async function () {
    try {
       const data = await client.DescribeKVBindings({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeKVKeys", async function () {
    try {
       const data = await client.DescribeKVKeys({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribePlatformMiddlewareEnvs", async function () {
    try {
       const data = await client.DescribePlatformMiddlewareEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribePlatformMiddlewareToken", async function () {
    try {
       const data = await client.DescribePlatformMiddlewareToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeAgentMetricsByZone", async function () {
    try {
       const data = await client.DescribeAgentMetricsByZone({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateDeployment", async function () {
    try {
       const data = await client.CreateDeployment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyDomainHttpConfig", async function () {
    try {
       const data = await client.ModifyDomainHttpConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteProjectCustomDomains", async function () {
    try {
       const data = await client.DeleteProjectCustomDomains({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.RotateDatabaseCredential", async function () {
    try {
       const data = await client.RotateDatabaseCredential({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyProjectEnvs", async function () {
    try {
       const data = await client.ModifyProjectEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyDatabaseBinding", async function () {
    try {
       const data = await client.ModifyDatabaseBinding({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteKVRecord", async function () {
    try {
       const data = await client.DeleteKVRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeProjectEnvs", async function () {
    try {
       const data = await client.DescribeProjectEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeBlobStats", async function () {
    try {
       const data = await client.DescribeBlobStats({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyEnvironment", async function () {
    try {
       const data = await client.ModifyEnvironment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CancelDeployment", async function () {
    try {
       const data = await client.CancelDeployment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateKVNamespace", async function () {
    try {
       const data = await client.CreateKVNamespace({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribePlatformMiddlewareKvBinds", async function () {
    try {
       const data = await client.DescribePlatformMiddlewareKvBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeCloudFunctionProjectRequestCount", async function () {
    try {
       const data = await client.DescribeCloudFunctionProjectRequestCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeCloudFunctionMetrics", async function () {
    try {
       const data = await client.DescribeCloudFunctionMetrics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ExecuteDatabaseStatement", async function () {
    try {
       const data = await client.ExecuteDatabaseStatement({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyProject", async function () {
    try {
       const data = await client.ModifyProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.PutKVRecord", async function () {
    try {
       const data = await client.PutKVRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateTenantToken", async function () {
    try {
       const data = await client.CreateTenantToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.BindKVNamespaceToProject", async function () {
    try {
       const data = await client.BindKVNamespaceToProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateDatabase", async function () {
    try {
       const data = await client.CreateDatabase({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateEventSubscriptions", async function () {
    try {
       const data = await client.CreateEventSubscriptions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeCosTempToken", async function () {
    try {
       const data = await client.DescribeCosTempToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDatabaseQuota", async function () {
    try {
       const data = await client.DescribeDatabaseQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDeploymentLog", async function () {
    try {
       const data = await client.DescribeDeploymentLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.RevealDatabaseCredential", async function () {
    try {
       const data = await client.RevealDatabaseCredential({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteProjectEnvs", async function () {
    try {
       const data = await client.DeleteProjectEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeZoneL7AnalysisData", async function () {
    try {
       const data = await client.DescribeZoneL7AnalysisData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribePlatformMiddleware", async function () {
    try {
       const data = await client.DescribePlatformMiddleware({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeEnvironments", async function () {
    try {
       const data = await client.DescribeEnvironments({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.BindDatabase", async function () {
    try {
       const data = await client.BindDatabase({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyPlatformMiddleware", async function () {
    try {
       const data = await client.ModifyPlatformMiddleware({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDatabaseDetail", async function () {
    try {
       const data = await client.DescribeDatabaseDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeZoneCustomDomains", async function () {
    try {
       const data = await client.DescribeZoneCustomDomains({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateEnvironment", async function () {
    try {
       const data = await client.CreateEnvironment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeKVRecord", async function () {
    try {
       const data = await client.DescribeKVRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeKVNamespaces", async function () {
    try {
       const data = await client.DescribeKVNamespaces({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyEventSubscriptions", async function () {
    try {
       const data = await client.ModifyEventSubscriptions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.UnbindKVNamespaceFromProject", async function () {
    try {
       const data = await client.UnbindKVNamespaceFromProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeletePlatformMiddleware", async function () {
    try {
       const data = await client.DeletePlatformMiddleware({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteEnvironment", async function () {
    try {
       const data = await client.DeleteEnvironment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.UnbindDatabase", async function () {
    try {
       const data = await client.UnbindDatabase({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.BlockProject", async function () {
    try {
       const data = await client.BlockProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteEventSubscriptions", async function () {
    try {
       const data = await client.DeleteEventSubscriptions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteDatabase", async function () {
    try {
       const data = await client.DeleteDatabase({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDatabases", async function () {
    try {
       const data = await client.DescribeDatabases({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeProjects", async function () {
    try {
       const data = await client.DescribeProjects({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.RevertDeployment", async function () {
    try {
       const data = await client.RevertDeployment({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.CreateProject", async function () {
    try {
       const data = await client.CreateProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyZoneCustomDomainEnv", async function () {
    try {
       const data = await client.ModifyZoneCustomDomainEnv({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyPlatformMiddlewareEnvs", async function () {
    try {
       const data = await client.ModifyPlatformMiddlewareEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeProjectDatabases", async function () {
    try {
       const data = await client.DescribeProjectDatabases({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteProject", async function () {
    try {
       const data = await client.DeleteProject({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeDatabaseBindings", async function () {
    try {
       const data = await client.DescribeDatabaseBindings({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DeleteTokens", async function () {
    try {
       const data = await client.DeleteTokens({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.DescribeTimingFunctionAnalysisData", async function () {
    try {
       const data = await client.DescribeTimingFunctionAnalysisData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("makers.v20261113.ModifyPlatformMiddlewareKvBinds", async function () {
    try {
       const data = await client.ModifyPlatformMiddlewareKvBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
